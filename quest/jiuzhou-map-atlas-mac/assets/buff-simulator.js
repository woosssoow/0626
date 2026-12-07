(() => {
  'use strict';

  const root = document.getElementById('buff-simulator-root');
  if (!root || !window.MudBuffCore) return;
  const Core = window.MudBuffCore;

  let data = loadData();
  let search = '';
  let polarityFilter = 'all';
  let groupFilter = '';
  let tagFilter = '';
  let previewStacks = 1;
  let searchComposing = false;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function captureScrollState() {
    const map = {};
    root.querySelectorAll('[data-scroll-key]').forEach(el => {
      map[el.dataset.scrollKey] = el.scrollTop;
    });
    return map;
  }

  function restoreScrollState(map, skipKeys = []) {
    if (!map) return;
    const skip = new Set(skipKeys);
    root.querySelectorAll('[data-scroll-key]').forEach(el => {
      const k = el.dataset.scrollKey;
      if (!skip.has(k) && typeof map[k] === 'number') {
        el.scrollTop = map[k];
      }
    });
  }

  function loadData() {
    try {
      const stored = window.__mudBuffStore?.get?.();
      if (stored && typeof stored === 'object') return Core.normalizeBuffSystem(stored);
    } catch (_) {}
    return Core.createDefaultBuffSystem();
  }

  function persist() {
    data = Core.normalizeBuffSystem(data);
    try {
      window.__mudBuffStore?.save?.(data);
    } catch (_) {}
  }

  function activeBuff() {
    return data.buffs.find(b => b.id === data.activeBuffId) || data.buffs[0] || null;
  }

  function matchesSearch(b) {
    if (polarityFilter !== 'all' && b.polarity !== polarityFilter) return false;
    if (groupFilter && (b.group || 'common') !== groupFilter) return false;
    if (tagFilter && !(b.tags || []).includes(tagFilter)) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    let py = '', ini = '';
    try {
      py = window.pinyinPro?.pinyin?.(b.name, { toneType: 'none', type: 'array' })?.join('') || '';
      ini = window.pinyinPro?.pinyin?.(b.name, { toneType: 'none', pattern: 'first', type: 'array' })?.join('') || '';
    } catch (_) {}
    const hay = [b.name, b.id, b.description, py, ini, ...(b.tags || [])].join(' ').toLowerCase();
    return hay.includes(q);
  }

  function findBuffReferences(buffId) {
    const refs = [];
    try {
      const ms = window.__mudMartialStore?.peek?.() || window.__mudMartialStore?.get?.();
      for (const ma of (ms?.martialArts || [])) {
        if ((ma.passive?.auraBuffIds || []).includes(buffId)) {
          refs.push({ kind: '光环', maId: ma.id, label: `${ma.name}（常驻光环）` });
        }
        for (const mv of (ma.moves || [])) {
          if ((mv.statusApplications || []).some(a => a.buffId === buffId)) {
            refs.push({ kind: '招式施加', maId: ma.id, label: `${ma.name} · ${mv.name}` });
          }
          if (mv.markSynergy?.enabled && (mv.markSynergy.buffId === buffId || mv.markSynergy.extraBuffId === buffId)) {
            refs.push({ kind: '印记联动', maId: ma.id, label: `${ma.name} · ${mv.name}` });
          }
        }
      }
    } catch (_) {}
    return refs;
  }

  function renderEffectBlockEditor(block, idx, maxStacks = 1) {
    const typeLabel = Core.EFFECT_BLOCK_TYPES.find(t => t.id === block.type)?.label || block.type;
    const singleStack = (maxStacks || 1) <= 1;
    const stackCheck = (label = '随叠层线性成长', extraStyle = '') => `
      <label class="buff-check ${singleStack ? 'is-disabled' : ''}" ${extraStyle ? `style="${extraStyle}"` : ''} title="${singleStack ? '当前最大层数为 1，无需叠层成长' : ''}">
        <input type="checkbox" data-eff-idx="${idx}" data-eff-key="scaleWithStacks" ${block.scaleWithStacks !== false ? 'checked' : ''} ${singleStack ? 'disabled' : ''}>
        ${label}${singleStack ? `<span class="buff-lock-tag">单层</span>` : ''}
      </label>
    `;
    let body = '';
    if (block.type === 'attr_mod') {
      body = `
        <div class="buff-grid-3">
          <div class="buff-field">
            <label>目标属性</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="target">
              ${Core.ATTR_TARGETS.map(t => `<option value="${t.id}" ${block.target === t.id ? 'selected' : ''}>${esc(t.label)} (${t.layer === 'native' ? '四维' : '衍生'})</option>`).join('')}
            </select>
          </div>
          <div class="buff-field">
            <label>加成方式</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="mode">
              <option value="flat" ${block.mode === 'flat' ? 'selected' : ''}>固定值</option>
              <option value="percent" ${block.mode === 'percent' ? 'selected' : ''}>百分比(0.1=10%)</option>
            </select>
          </div>
          <div class="buff-field">
            <label>每层数值（可为负）</label>
            <input type="number" step="0.01" class="buff-input" data-eff-idx="${idx}" data-eff-key="value" value="${block.value}">
          </div>
        </div>
        ${stackCheck('随叠层线性成长')}
      `;
    } else if (block.type === 'combat_mod') {
      const needsSkillId = block.target === 'skillCooldownBonus';
      body = `
        <div class="buff-grid-3">
          <div class="buff-field">
            <label>战斗修正项</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="target">
              ${Core.COMBAT_MOD_TARGETS.map(t => `<option value="${t.id}" ${block.target === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
            </select>
          </div>
          <div class="buff-field">
            <label>每层修正值</label>
            <input type="number" step="0.01" class="buff-input" data-eff-idx="${idx}" data-eff-key="value" value="${block.value}">
          </div>
          <div class="buff-field ${!needsSkillId ? 'is-disabled' : ''}">
            <label><span>指定招式 ID</span>${!needsSkillId ? `<span class="buff-lock-tag">仅冷却修正填</span>` : ''}</label>
            <input type="text" class="buff-input" data-eff-idx="${idx}" data-eff-key="targetSkillId" value="${esc(block.targetSkillId || '')}" placeholder="仅冷却修正填" ${!needsSkillId ? 'disabled' : ''}>
          </div>
        </div>
        ${stackCheck('随叠层线性成长')}
      `;
    } else if (block.type === 'dot') {
      body = `
        <div class="buff-grid-4">
          <div class="buff-field">
            <label>伤害类型</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="damageType">
              ${[['poison', '毒伤'], ['bleed', '流血'], ['internal', '内伤'], ['external', '外伤'], ['true', '真实伤害']].map(([k, l]) => `<option value="${k}" ${block.damageType === k ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>
          <div class="buff-field">
            <label>每跳基础值</label>
            <input type="number" step="1" class="buff-input" data-eff-idx="${idx}" data-eff-key="baseValue" value="${block.baseValue}">
          </div>
          <div class="buff-field">
            <label>攻击加成比例</label>
            <input type="number" step="0.05" class="buff-input" data-eff-idx="${idx}" data-eff-key="attackRatio" value="${block.attackRatio}">
          </div>
          <div class="buff-field">
            <label>每级武学成长</label>
            <input type="number" step="0.05" class="buff-input" data-eff-idx="${idx}" data-eff-key="perLevel" value="${block.perLevel}">
          </div>
        </div>
        <div class="buff-grid-2">
          <div class="buff-field">
            <label>攻击属性来源</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="attackSource">
              <option value="internal" ${block.attackSource === 'internal' ? 'selected' : ''}>内功攻击</option>
              <option value="external" ${block.attackSource === 'external' ? 'selected' : ''}>外功攻击</option>
              <option value="max" ${block.attackSource === 'max' ? 'selected' : ''}>取内外攻较高者</option>
            </select>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding-top:16px">
            <label class="buff-check"><input type="checkbox" data-eff-idx="${idx}" data-eff-key="canCrit" ${block.canCrit !== false ? 'checked' : ''}> 可会心</label>
            <label class="buff-check"><input type="checkbox" data-eff-idx="${idx}" data-eff-key="ignoreProtection" ${block.ignoreProtection ? 'checked' : ''}> 无视阵线</label>
            <label class="buff-check"><input type="checkbox" data-eff-idx="${idx}" data-eff-key="pierceShield" ${block.pierceShield ? 'checked' : ''}> 穿盾</label>
            ${stackCheck('随叠层')}
          </div>
        </div>
      `;
    } else if (block.type === 'hot') {
      body = `
        <div class="buff-grid-4">
          <div class="buff-field">
            <label>恢复资源</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="resource">
              <option value="hp" ${block.resource !== 'mp' ? 'selected' : ''}>气血（普通回血）</option>
              <option value="mp" ${block.resource === 'mp' ? 'selected' : ''}>内力</option>
            </select>
          </div>
          <div class="buff-field">
            <label>每跳基础值</label>
            <input type="number" step="1" class="buff-input" data-eff-idx="${idx}" data-eff-key="baseValue" value="${block.baseValue}">
          </div>
          <div class="buff-field">
            <label>内攻加成比例</label>
            <input type="number" step="0.05" class="buff-input" data-eff-idx="${idx}" data-eff-key="attackRatio" value="${block.attackRatio}">
          </div>
          <div class="buff-field">
            <label>上限百分比</label>
            <input type="number" step="0.01" class="buff-input" data-eff-idx="${idx}" data-eff-key="percentMax" value="${block.percentMax}">
          </div>
        </div>
        <div style="display:flex;gap:14px;align-items:center">
          <div class="buff-field" style="width:140px">
            <label>每级武学成长</label>
            <input type="number" step="0.05" class="buff-input" data-eff-idx="${idx}" data-eff-key="perLevel" value="${block.perLevel}">
          </div>
          <label class="buff-check" style="margin-top:14px"><input type="checkbox" data-eff-idx="${idx}" data-eff-key="canCrit" ${block.canCrit ? 'checked' : ''}> 可会心</label>
          ${stackCheck('随叠层', 'margin-top:14px')}
        </div>
      `;
    } else if (block.type === 'shield') {
      body = `
        <div class="buff-grid-4">
          <div class="buff-field">
            <label>基础护盾值</label>
            <input type="number" step="10" class="buff-input" data-eff-idx="${idx}" data-eff-key="baseValue" value="${block.baseValue}">
          </div>
          <div class="buff-field">
            <label>内攻加成比例</label>
            <input type="number" step="0.05" class="buff-input" data-eff-idx="${idx}" data-eff-key="attackRatio" value="${block.attackRatio}">
          </div>
          <div class="buff-field">
            <label>气血上限比例</label>
            <input type="number" step="0.01" class="buff-input" data-eff-idx="${idx}" data-eff-key="percentMaxHp" value="${block.percentMaxHp}">
          </div>
          <div class="buff-field">
            <label>每级武学成长</label>
            <input type="number" step="0.1" class="buff-input" data-eff-idx="${idx}" data-eff-key="perLevel" value="${block.perLevel}">
          </div>
        </div>
        <div class="buff-grid-3">
          <div class="buff-field">
            <label>吸收优先级</label>
            <input type="number" step="1" class="buff-input" data-eff-idx="${idx}" data-eff-key="priority" value="${block.priority}">
          </div>
          <div class="buff-field">
            <label>吸收伤害类型</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="absorbTypes">
              <option value="all" ${block.absorbTypes === 'all' ? 'selected' : ''}>全部伤害</option>
              <option value="external" ${block.absorbTypes === 'external' ? 'selected' : ''}>仅外功伤害</option>
              <option value="internal" ${block.absorbTypes === 'internal' ? 'selected' : ''}>仅内功伤害</option>
            </select>
          </div>
          <div class="buff-field">
            <label>同名护盾重复施加</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="shieldReapply">
              <option value="independent" ${block.shieldReapply === 'independent' ? 'selected' : ''}>新建独立实例</option>
              <option value="refresh" ${block.shieldReapply === 'refresh' ? 'selected' : ''}>只刷新时间</option>
              <option value="add" ${block.shieldReapply === 'add' ? 'selected' : ''}>补充剩余值</option>
              <option value="replace" ${block.shieldReapply === 'replace' ? 'selected' : ''}>重新生成完整护盾</option>
              <option value="keep_higher" ${block.shieldReapply === 'keep_higher' ? 'selected' : ''}>只保留更高者</option>
            </select>
          </div>
        </div>
      `;
    } else if (block.type === 'damage_mod') {
      body = `
        <div class="buff-grid-3">
          <div class="buff-field">
            <label>作用方向</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="mode">
              <option value="incoming_damage" ${block.mode === 'incoming_damage' ? 'selected' : ''}>承受伤害（负=减伤 / 正=易伤）</option>
              <option value="outgoing_damage" ${block.mode === 'outgoing_damage' ? 'selected' : ''}>造成伤害（正=增伤 / 负=虚弱）</option>
            </select>
          </div>
          <div class="buff-field">
            <label>每层比例（如 -0.15 = 减伤15%）</label>
            <input type="number" step="0.01" class="buff-input" data-eff-idx="${idx}" data-eff-key="value" value="${block.value}">
          </div>
          <div style="display:flex;align-items:flex-end;padding-bottom:6px">
            ${stackCheck('随叠层线性成长')}
          </div>
        </div>
      `;
    } else if (block.type === 'control') {
      const ck = Core.CONTROL_KIND_MAP[block.controlKind];
      body = `
        <div class="buff-grid-2">
          <div class="buff-field">
            <label>控制类别</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="controlKind">
              ${Core.CONTROL_KINDS.map(k => `<option value="${k.id}" ${block.controlKind === k.id ? 'selected' : ''}>${esc(k.label)}</option>`).join('')}
            </select>
          </div>
          <div class="buff-field">
            <label>控制组（同组重复延长 +50%，上限 2×基准）</label>
            <input type="text" class="buff-input" data-eff-idx="${idx}" data-eff-key="controlGroup" value="${esc(block.controlGroup || block.controlKind)}">
          </div>
        </div>
        <div class="buff-card-hint">${esc(ck?.desc || '')}</div>
      `;
    } else if (block.type === 'immune') {
      body = `
        <div class="buff-grid-2">
          <div class="buff-field">
            <label>免疫目标</label>
            <select class="buff-select" data-eff-idx="${idx}" data-eff-key="immuneTarget">
              ${[['control', '全部控制'], ['poison', '毒类状态'], ['bleed', '流血状态'], ['debuff', '全部减益'], ['external', '外功伤害'], ['internal', '内功伤害'], ['all', '全部负面状态']].map(([k, l]) => `<option value="${k}" ${block.immuneTarget === k ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>
          <div class="buff-card-hint" style="padding-top:18px">免疫仅阻止生效后新施加的对应状态，不自动净化已有状态（需净化请配招式驱散）。</div>
        </div>
      `;
    } else if (block.type === 'mark') {
      body = `
        <div class="buff-grid-2">
          <div class="buff-field">
            <label>印记标识键 (markKey)</label>
            <input type="text" class="buff-input" data-eff-idx="${idx}" data-eff-key="markKey" value="${esc(block.markKey || '')}" placeholder="例如 blade_intent / sword_intent">
          </div>
          <div class="buff-field">
            <label>联动用途说明</label>
            <input type="text" class="buff-input" data-eff-idx="${idx}" data-eff-key="note" value="${esc(block.note || '')}" placeholder="供招式印记联动块读取或消耗">
          </div>
        </div>
      `;
    }

    return `
      <div class="buff-effect-block">
        <div class="buff-effect-head">
          <span class="buff-effect-type">#${idx + 1} · ${esc(typeLabel)}</span>
          <button type="button" class="buff-btn sm danger" data-remove-eff="${idx}">移除效果块</button>
        </div>
        ${body}
      </div>
    `;
  }

  function renderBuffListItemsHtml(cur) {
    const filtered = data.buffs.filter(matchesSearch);
    return filtered.length ? filtered.map(b => {
      const summary = (b.effects || []).map(e => Core.summarizeEffectBlock(e, 1, 1)).join(' · ') || '无效果块';
      const durText = b.durationType === 'permanent' ? '永久' : (b.durationType === 'conditional' ? '条件' : `${b.duration}s`);
      return `
        <div class="buff-list-item ${cur && cur.id === b.id ? 'active' : ''}" data-select-buff="${esc(b.id)}">
          <div class="buff-badge-icon" style="background:${esc(b.color)}">${esc(b.badgeText || b.name.slice(0, 1))}</div>
          <div class="buff-item-meta">
            <div class="buff-item-title">
              <span class="buff-item-name">${esc(b.name)}</span>
              <span class="buff-pol-tag ${b.polarity}">${esc(Core.POLARITY_MAP[b.polarity]?.label || b.polarity)}</span>
            </div>
            <div class="buff-item-sub">${durText} · 上限${b.maxStacks}层${b.periodic ? ` · 每${b.tickInterval}s跳` : ''}</div>
            <div class="buff-item-sub" style="color:#cbd5e1">${esc(summary)}</div>
          </div>
        </div>
      `;
    }).join('') : `<div class="buff-card-hint" style="padding:18px;text-align:center">没有匹配的状态</div>`;
  }

  function renderCompareRowsHtml(cur, ownScale, exileScale) {
    return `
      <tr>
        <td>有效时长</td>
        <td>${cur.durationType === 'timed' ? `${ownScale.duration}s` : '永久/条件'}</td>
        <td style="color:${exileScale.decayTarget === 'duration' ? '#fbbf24' : '#94a3b8'}">${cur.durationType === 'timed' ? `${exileScale.duration}s` : '永久/条件'}</td>
      </tr>
      ${(cur.effects || []).map((e, i) => `
        <tr>
          <td>块#${i + 1}</td>
          <td>${esc(Core.summarizeEffectBlock(e, previewStacks, 1))}</td>
          <td style="color:${exileScale.decayTarget === 'strength' ? '#fbbf24' : '#94a3b8'}">${esc(Core.summarizeEffectBlock(e, previewStacks, exileScale.strengthMultiplier))}</td>
        </tr>
      `).join('')}
    `;
  }

  function render(options = {}) {
    const scrollSnap = captureScrollState();
    const cur = activeBuff();
    const allIssues = Core.validateBuffSystem(data);
    const curIssues = cur ? allIssues.filter(i => i.buffId === cur.id) : [];

    if (cur) previewStacks = Math.min(cur.maxStacks || 1, Math.max(1, previewStacks));

    const leftHtml = `
      <aside class="buff-col">
        <div class="buff-col-head">
          <h2>状态 Buff 库 (${data.buffs.length})</h2>
          <button type="button" class="buff-btn primary sm" data-buff-action="create">+ 新建状态</button>
        </div>
        <div class="buff-filters">
          <input type="search" class="buff-input" id="buff-search-input" value="${esc(search)}" placeholder="搜索名称、ID、拼音首字母…">
          <div class="buff-pill-row">
            ${[['all', '全部'], ['buff', '增益'], ['debuff', '减益'], ['neutral', '中性']].map(([id, label]) => `
              <button type="button" class="buff-pill ${polarityFilter === id ? 'active' : ''}" data-pol-filter="${id}">${label}</button>
            `).join('')}
          </div>
          <div class="buff-grid-2">
            <select class="buff-select" id="buff-group-filter">
              <option value="">全部归属分组</option>
              ${(Core.BUFF_GROUPS || []).map(g => `<option value="${g.id}" ${groupFilter === g.id ? 'selected' : ''}>${esc(g.label)}</option>`).join('')}
            </select>
            <select class="buff-select" id="buff-tag-filter">
              <option value="">全部机械标签</option>
              ${Core.TAG_DEFS.map(t => `<option value="${t.id}" ${tagFilter === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="buff-list" data-scroll-key="buff-list">
          ${renderBuffListItemsHtml(cur)}
        </div>
      </aside>
    `;

    const centerHtml = cur ? `
      <main class="buff-col">
        <div class="buff-col-head">
          <div style="display:flex;align-items:center;gap:8px;min-width:0">
            <div class="buff-badge-icon" style="width:26px;height:26px;font-size:12px;background:${esc(cur.color)}">${esc(cur.badgeText || cur.name.slice(0, 1))}</div>
            <h2 style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(cur.name)}</h2>
            <code style="font-size:11px;color:#94a3b8">${esc(cur.id)}</code>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <select class="buff-select" id="buff-scaffold-select" style="width:auto;padding:4px 8px;font-size:11px">
              <option value="">套用快捷脚手架…</option>
              <option value="dot">剧毒/流血 DoT 模板</option>
              <option value="hot">回春/持续恢复模板</option>
              <option value="control">硬控/封招/缴械模板</option>
              <option value="shield">护体护盾 + 减伤模板</option>
              <option value="mark">刀意/剑意叠层印记模板</option>
            </select>
            <button type="button" class="buff-btn sm" data-buff-action="duplicate">复制</button>
            <button type="button" class="buff-btn sm danger" data-buff-action="delete">删除</button>
          </div>
        </div>
        <div class="buff-col-body" data-scroll-key="buff-editor">
          <!-- 1. 基础信息 -->
          <section class="buff-card">
            <div class="buff-card-head">
              <span class="buff-card-title">1. 基础定义与显示</span>
              <span class="buff-card-hint">唯一 ID 供武学招式与光环引用</span>
            </div>
            <div class="buff-grid-4">
              <div class="buff-field">
                <label>状态 ID</label>
                <input type="text" class="buff-input" data-field="id" value="${esc(cur.id)}">
              </div>
              <div class="buff-field">
                <label>状态名称</label>
                <input type="text" class="buff-input" data-field="name" value="${esc(cur.name)}">
              </div>
              <div class="buff-field">
                <label>状态性质</label>
                <select class="buff-select" data-field="polarity">
                  ${Core.POLARITY_DEFS.map(p => `<option value="${p.id}" ${cur.polarity === p.id ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}
                </select>
              </div>
              <div class="buff-field">
                <label>归属分组</label>
                <select class="buff-select" data-field="group">
                  ${(Core.BUFF_GROUPS || []).map(g => `<option value="${g.id}" ${(cur.group || 'common') === g.id ? 'selected' : ''}>${esc(g.label)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="buff-grid-4">
              <div class="buff-field">
                <label>角标字 & 主题色</label>
                <div style="display:flex;gap:6px">
                  <input type="text" maxlength="2" class="buff-input" style="width:48px;text-align:center" data-field="badgeText" value="${esc(cur.badgeText)}">
                  <input type="color" class="buff-input" style="padding:2px;height:30px;flex:1" data-field="color" value="${esc(cur.color)}">
                </div>
              </div>
              <div class="buff-field" style="grid-column:span 3">
                <label>机械标签（点击切换）</label>
                <div class="buff-pill-row">
                  ${Core.TAG_DEFS.map(t => `<button type="button" class="buff-pill ${(cur.tags || []).includes(t.id) ? 'active' : ''}" data-toggle-tag="${t.id}">${esc(t.label)}</button>`).join('')}
                </div>
              </div>
            </div>
            <div class="buff-grid-2">
              <div class="buff-field">
                <label>效果说明（玩家详情面板可见）</label>
                <textarea class="buff-textarea" data-field="description">${esc(cur.description)}</textarea>
              </div>
              <div class="buff-field">
                <label>获得时 MUD 文本（支持 {target}）</label>
                <textarea class="buff-textarea" data-field="applyText" placeholder="留空使用系统通用文本">${esc(cur.applyText)}</textarea>
              </div>
            </div>
          </section>

          <!-- 2. 持续与周期 -->
          ${(() => {
            const noDuration = cur.durationType !== 'timed';
            const noPeriodic = !cur.periodic;
            const singleStack = (cur.maxStacks || 1) <= 1;
            const noMutex = !String(cur.mutexGroup || '').trim();
            const noDispel = cur.dispelRule !== 'dispellable';
            const hiddenStatus = cur.visible === false;
            return `
          <section class="buff-card">
            <div class="buff-card-head">
              <span class="buff-card-title">2. 持续时间、周期与共存叠层</span>
              <span class="buff-card-hint">战局内按逻辑毫秒推进，原子演出期间自动暂停</span>
            </div>
            <div class="buff-grid-4">
              <div class="buff-field">
                <label>持续类型</label>
                <select class="buff-select" data-field="durationType">
                  ${Core.DURATION_TYPES.map(d => `<option value="${d.id}" ${cur.durationType === d.id ? 'selected' : ''}>${esc(d.label)}</option>`).join('')}
                </select>
              </div>
              <div class="buff-field ${noDuration ? 'is-disabled' : ''}">
                <label><span>基础持续时间 (秒)</span>${noDuration ? `<span class="buff-lock-tag">无固定时长</span>` : ''}</label>
                <input type="number" step="0.5" min="0" class="buff-input" data-field="duration" value="${cur.duration}" ${noDuration ? 'disabled' : ''}>
              </div>
              <div class="buff-field ${noPeriodic ? 'is-disabled' : ''}">
                <label><span>周期间隔 (秒)</span>${noPeriodic ? `<span class="buff-lock-tag">需开周期</span>` : ''}</label>
                <input type="number" step="0.5" min="0.5" class="buff-input" data-field="tickInterval" value="${cur.tickInterval}" ${noPeriodic ? 'disabled' : ''}>
              </div>
              <div class="buff-field ${noPeriodic ? 'is-disabled' : ''}">
                <label><span>首次跳动方式</span>${noPeriodic ? `<span class="buff-lock-tag">需开周期</span>` : ''}</label>
                <select class="buff-select" data-field="firstTickMode" ${noPeriodic ? 'disabled' : ''}>
                  ${Core.FIRST_TICK_MODES.map(m => `<option value="${m.id}" ${cur.firstTickMode === m.id ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}
                </select>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center">
              <label class="buff-check"><input type="checkbox" data-field="periodic" ${cur.periodic ? 'checked' : ''}> 启用周期跳动 (DoT / HoT 必开)</label>
              <label class="buff-check ${noPeriodic ? 'is-disabled' : ''}"><input type="checkbox" data-field="resetTickOnRefresh" ${cur.resetTickOnRefresh ? 'checked' : ''} ${noPeriodic ? 'disabled' : ''}> 刷新时间时重置下次跳动${noPeriodic ? `<span class="buff-lock-tag">需开周期</span>` : ''}</label>
              <label class="buff-check"><input type="checkbox" data-field="visible" ${cur.visible !== false ? 'checked' : ''}> 状态栏可见</label>
              <label class="buff-check ${hiddenStatus ? 'is-disabled' : ''}"><input type="checkbox" data-field="mergeSameName" ${cur.mergeSameName !== false ? 'checked' : ''} ${hiddenStatus ? 'disabled' : ''}> 同名多来源合并显示${hiddenStatus ? `<span class="buff-lock-tag">状态栏隐藏</span>` : ''}</label>
            </div>
            <div class="buff-grid-4">
              <div class="buff-field">
                <label>实例范围</label>
                <select class="buff-select" data-field="instanceScope">
                  ${Core.INSTANCE_SCOPES.map(s => `<option value="${s.id}" ${cur.instanceScope === s.id ? 'selected' : ''}>${esc(s.label)}</option>`).join('')}
                </select>
              </div>
              <div class="buff-field">
                <label>重复施加规则</label>
                <select class="buff-select" data-field="reapplyRule">
                  ${Core.REAPPLY_RULES.map(r => `<option value="${r.id}" ${cur.reapplyRule === r.id ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}
                </select>
              </div>
              <div class="buff-field">
                <label>最大层数</label>
                <input type="number" step="1" min="1" max="99" class="buff-input" data-field="maxStacks" value="${cur.maxStacks}">
              </div>
              <div class="buff-field ${singleStack ? 'is-disabled' : ''}">
                <label><span>单次叠加层数</span>${singleStack ? `<span class="buff-lock-tag">单层无叠层</span>` : ''}</label>
                <input type="number" step="1" min="1" max="99" class="buff-input" data-field="stacksPerApply" value="${cur.stacksPerApply}" ${singleStack ? 'disabled' : ''}>
              </div>
            </div>
            <div class="buff-grid-4">
              <div class="buff-field">
                <label>互斥组（可选）</label>
                <input type="text" class="buff-input" data-field="mutexGroup" value="${esc(cur.mutexGroup)}" placeholder="同组按强度覆盖">
              </div>
              <div class="buff-field ${noMutex ? 'is-disabled' : ''}">
                <label><span>覆盖强度</span>${noMutex ? `<span class="buff-lock-tag">填互斥组生效</span>` : ''}</label>
                <input type="number" step="1" class="buff-input" data-field="strength" value="${cur.strength}" ${noMutex ? 'disabled' : ''}>
              </div>
              <div class="buff-field">
                <label>驱散规则</label>
                <select class="buff-select" data-field="dispelRule">
                  ${Core.DISPEL_RULES.map(r => `<option value="${r.id}" ${cur.dispelRule === r.id ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}
                </select>
              </div>
              <div class="buff-field ${noDispel ? 'is-disabled' : ''}">
                <label><span>驱散分类 & 难度</span>${noDispel ? `<span class="buff-lock-tag">不可常规驱散</span>` : ''}</label>
                <div style="display:flex;gap:5px">
                  <select class="buff-select" data-field="dispelCategory" style="flex:1" ${noDispel ? 'disabled' : ''}>
                    ${Core.DISPEL_CATEGORIES.map(c => `<option value="${c.id}" ${cur.dispelCategory === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
                  </select>
                  <input type="number" min="0" class="buff-input" style="width:52px" data-field="dispelDifficulty" value="${cur.dispelDifficulty}" title="驱散难度" ${noDispel ? 'disabled' : ''}>
                </div>
              </div>
            </div>
          </section>
            `;
          })()}

          <!-- 3. 9 类标准效果块 -->
          <section class="buff-card">
            <div class="buff-card-head">
              <span class="buff-card-title">3. 标准效果块组合 (${(cur.effects || []).length})</span>
              <span class="buff-card-hint">单状态可叠加多个效果块，共享来源、层数与生命周期</span>
            </div>
            <div class="buff-effect-add-bar">
              ${Core.EFFECT_BLOCK_TYPES.map(t => `<button type="button" class="buff-btn sm" data-add-eff="${t.id}" title="${esc(t.desc)}">+ ${esc(t.label)}</button>`).join('')}
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${(cur.effects || []).map((eff, idx) => renderEffectBlockEditor(eff, idx, cur.maxStacks || 1)).join('') || `<div class="buff-card-hint">暂无效果块，请点击上方按钮添加。</div>`}
            </div>
          </section>
        </div>
      </main>
    ` : `<main class="buff-col"><div class="buff-col-body"><div class="buff-card-hint">请从左侧选择一个状态或点击「+ 新建状态」。</div></div></main>`;

    let rightHtml = `<aside class="buff-col"><div class="buff-col-head"><h3>实时效果预览</h3></div><div class="buff-col-body"><div class="buff-card-hint">未选中状态</div></div></aside>`;
    if (cur) {
      const ownScale = Core.resolveStatusApplicationScaling(cur, { sectMultiplier: 1, chance: 1 });
      const exileScale = Core.resolveStatusApplicationScaling(cur, { sectMultiplier: 0.75, chance: 1 });
      const refs = findBuffReferences(cur.id);
      const decayNote = exileScale.decayTarget === 'duration'
        ? '本状态为纯控制：离派按单次衰减仅持续时间 ×75%（概率 100%）'
        : '本状态含数值效果：离派按单次衰减仅数值强度 ×75%（时长与概率 100%）';

      rightHtml = `
        <aside class="buff-col">
          <div class="buff-col-head">
            <h3>实时预览 & 叛门对照</h3>
            <span class="buff-card-hint">单次衰减校验</span>
          </div>
          <div class="buff-col-body" data-scroll-key="buff-right">
            <!-- In-game preview -->
            <div class="buff-preview-stage">
              <div style="display:flex;align-items:center;gap:12px">
                <div class="buff-ingame-chip" style="background:${esc(cur.color)}">
                  ${esc(cur.badgeText || cur.name.slice(0, 1))}
                  ${cur.maxStacks > 1 ? `<span class="stack-badge" data-preview-stack-badge>${previewStacks}</span>` : ''}
                </div>
                <div style="min-width:0;flex:1">
                  <div style="font-size:13px;font-weight:600;color:#f8fafc">${esc(cur.name)} ${cur.maxStacks > 1 ? `<span style="color:#fde047;font-size:11px" data-preview-stack-inline>×${previewStacks}层</span>` : ''}</div>
                  <div style="font-size:11px;color:#94a3b8;margin-top:2px">
                    ${cur.durationType === 'permanent' ? '永久持续' : (cur.durationType === 'conditional' ? '条件持续' : `${cur.duration} 秒`)}
                    ${cur.periodic ? ` · 每 ${cur.tickInterval}s 跳动` : ''}
                    · ${cur.dispelRule === 'dispellable' ? `可驱散(${Core.DISPEL_CATEGORIES.find(c => c.id === cur.dispelCategory)?.label || cur.dispelCategory})` : '不可驱散'}
                  </div>
                </div>
              </div>
              <div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">${esc(cur.description || '（未填写说明）')}</div>
              ${cur.maxStacks > 1 ? `
                <div class="buff-field">
                  <label><span>试算叠层数</span><strong data-preview-stack-label>${previewStacks} / ${cur.maxStacks} 层</strong></label>
                  <input type="range" id="buff-preview-stack-slider" min="1" max="${cur.maxStacks}" value="${previewStacks}">
                </div>
              ` : ''}
            </div>

            <!-- 100% vs 75% comparison -->
            <section class="buff-card">
              <div class="buff-card-head">
                <span class="buff-card-title">本派 100% vs 离派 75%</span>
              </div>
              <div class="buff-card-hint">${decayNote}</div>
              <table class="buff-compare-table">
                <thead>
                  <tr><th>维度</th><th>本派 (100%)</th><th>离派 (75%)</th></tr>
                </thead>
                <tbody data-preview-compare-body>
                  ${renderCompareRowsHtml(cur, ownScale, exileScale)}
                </tbody>
              </table>
            </section>

            <!-- References -->
            <section class="buff-card">
              <div class="buff-card-head">
                <span class="buff-card-title">武学引用追踪 (${refs.length})</span>
              </div>
              ${refs.length
                ? refs.map(r => `<button type="button" class="buff-ref-link" data-jump-martial="${esc(r.maId || '')}"><span>[${esc(r.kind)}] ${esc(r.label)}</span><span class="arrow">前往 ↗</span></button>`).join('')
                : `<div class="buff-card-hint">暂未被任何武学招式或光环引用，可放心修改或删除。</div>`}
            </section>

            <!-- Health check -->
            <section class="buff-card">
              <div class="buff-card-head">
                <span class="buff-card-title">配置体检 (${curIssues.length})</span>
              </div>
              ${curIssues.length
                ? curIssues.map(i => `<div class="buff-issue ${i.level}">${esc(i.message)}</div>`).join('')
                : `<div class="buff-issue ok">当前状态配置符合《12-状态Buff系统》规范，无异常。</div>`}
            </section>
          </div>
        </aside>
      `;
    }

    root.innerHTML = `<div class="buff-shell">${leftHtml}${centerHtml}${rightHtml}</div>`;
    restoreScrollState(scrollSnap, options.resetEditorScroll ? ['buff-editor', 'buff-right'] : []);
    bindEvents();
  }

  function applyScaffold(kind) {
    const cur = activeBuff();
    if (!cur) return;
    if (kind === 'dot') {
      cur.polarity = 'debuff'; cur.tags = ['poison', 'dot']; cur.durationType = 'timed'; cur.duration = 12;
      cur.periodic = true; cur.tickInterval = 3; cur.maxStacks = 5; cur.reapplyRule = 'stack_refresh';
      cur.dispelCategory = 'poison'; cur.color = '#84cc16';
      cur.effects = [Core.createDefaultEffectBlock('dot')];
    } else if (kind === 'hot') {
      cur.polarity = 'buff'; cur.tags = ['hot']; cur.durationType = 'timed'; cur.duration = 12;
      cur.periodic = true; cur.tickInterval = 3; cur.maxStacks = 3; cur.reapplyRule = 'stack_refresh';
      cur.dispelCategory = 'normal_buff'; cur.color = '#34d399';
      cur.effects = [Core.createDefaultEffectBlock('hot')];
    } else if (kind === 'control') {
      cur.polarity = 'debuff'; cur.tags = ['control']; cur.durationType = 'timed'; cur.duration = 2.5;
      cur.periodic = false; cur.maxStacks = 1; cur.instanceScope = 'global_unique'; cur.reapplyRule = 'extend';
      cur.dispelCategory = 'control'; cur.color = '#f59e0b';
      cur.effects = [Core.createDefaultEffectBlock('control')];
    } else if (kind === 'shield') {
      cur.polarity = 'buff'; cur.tags = ['shield', 'damage_reduction']; cur.durationType = 'timed'; cur.duration = 10;
      cur.periodic = false; cur.maxStacks = 1; cur.instanceScope = 'independent'; cur.reapplyRule = 'replace';
      cur.dispelCategory = 'normal_buff'; cur.color = '#38bdf8';
      cur.effects = [Core.createDefaultEffectBlock('shield'), Core.createDefaultEffectBlock('damage_mod')];
    } else if (kind === 'mark') {
      cur.polarity = 'buff'; cur.tags = ['mark', 'attr_mod']; cur.durationType = 'timed'; cur.duration = 15;
      cur.periodic = false; cur.maxStacks = 5; cur.instanceScope = 'per_source'; cur.reapplyRule = 'stack_refresh';
      cur.dispelRule = 'undispellable'; cur.color = '#fbbf24';
      cur.effects = [Core.createDefaultEffectBlock('attr_mod'), Core.createDefaultEffectBlock('mark')];
    }
    persist();
    render();
  }

  function bindBuffListSelection() {
    root.querySelectorAll('[data-select-buff]').forEach(el => {
      el.addEventListener('click', () => {
        data.activeBuffId = el.dataset.selectBuff;
        previewStacks = 1;
        persist();
        render({ resetEditorScroll: true });
      });
    });
  }

  function updateBuffListOnly() {
    const listEl = root.querySelector('[data-scroll-key="buff-list"]');
    if (!listEl) return;
    listEl.innerHTML = renderBuffListItemsHtml(activeBuff());
    bindBuffListSelection();
  }

  function updateStackPreviewOnly() {
    const cur = activeBuff();
    if (!cur) return;
    const ownScale = Core.resolveStatusApplicationScaling(cur, { sectMultiplier: 1 });
    const exileScale = Core.resolveStatusApplicationScaling(cur, { sectMultiplier: 0.75 });
    const badge = root.querySelector('[data-preview-stack-badge]');
    const inline = root.querySelector('[data-preview-stack-inline]');
    const label = root.querySelector('[data-preview-stack-label]');
    const tbody = root.querySelector('[data-preview-compare-body]');
    if (badge) badge.textContent = String(previewStacks);
    if (inline) inline.textContent = `×${previewStacks}层`;
    if (label) label.textContent = `${previewStacks} / ${cur.maxStacks} 层`;
    if (tbody) tbody.innerHTML = renderCompareRowsHtml(cur, ownScale, exileScale);
  }

  function bindEvents() {
    const searchInput = root.querySelector('#buff-search-input');
    if (searchInput) {
      searchInput.addEventListener('compositionstart', () => { searchComposing = true; });
      searchInput.addEventListener('compositionend', e => {
        searchComposing = false;
        search = e.target.value;
        updateBuffListOnly();
      });
      searchInput.addEventListener('input', e => {
        search = e.target.value;
        if (!searchComposing) updateBuffListOnly();
      });
    }
    root.querySelector('#buff-group-filter')?.addEventListener('change', e => {
      groupFilter = e.target.value;
      updateBuffListOnly();
    });
    root.querySelector('#buff-tag-filter')?.addEventListener('change', e => {
      tagFilter = e.target.value;
      updateBuffListOnly();
    });
    root.querySelectorAll('[data-pol-filter]').forEach(btn => {
      btn.addEventListener('click', () => { polarityFilter = btn.dataset.polFilter; render(); });
    });
    bindBuffListSelection();
    root.querySelectorAll('[data-jump-martial]').forEach(btn => {
      btn.addEventListener('click', () => {
        const maId = btn.dataset.jumpMartial;
        if (maId && typeof window.__mudOpenMartialById === 'function') {
          window.__mudOpenMartialById(maId);
        } else {
          window.__mudSwitchPage?.('martial');
        }
      });
    });
    root.querySelector('[data-buff-action="create"]')?.addEventListener('click', () => {
      const next = Core.createDefaultBuffDef({ name: `新状态 ${data.buffs.length + 1}` });
      data.buffs.unshift(next);
      data.activeBuffId = next.id;
      persist();
      render();
    });
    root.querySelector('[data-buff-action="duplicate"]')?.addEventListener('click', () => {
      const cur = activeBuff(); if (!cur) return;
      const copy = Core.normalizeBuffDef({ ...Core.clone(cur), id: `${cur.id}_copy_${Date.now().toString(36).slice(-3)}`, name: `${cur.name} 副本` });
      data.buffs.unshift(copy);
      data.activeBuffId = copy.id;
      persist();
      render();
    });
    root.querySelector('[data-buff-action="delete"]')?.addEventListener('click', () => {
      const cur = activeBuff(); if (!cur) return;
      const refs = findBuffReferences(cur.id);
      if (refs.length && !window.confirm(`状态「${cur.name}」正被 ${refs.length} 处武学引用，确认删除吗？`)) return;
      data.buffs = data.buffs.filter(b => b.id !== cur.id);
      data.activeBuffId = data.buffs[0]?.id || '';
      persist();
      render();
    });
    root.querySelector('#buff-scaffold-select')?.addEventListener('change', e => {
      if (e.target.value) applyScaffold(e.target.value);
    });
    root.querySelectorAll('[data-toggle-tag]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeBuff(); if (!cur) return;
        const t = btn.dataset.toggleTag;
        const set = new Set(cur.tags || []);
        if (set.has(t)) set.delete(t); else set.add(t);
        cur.tags = [...set];
        persist();
        render();
      });
    });
    root.querySelectorAll('[data-field]').forEach(el => {
      const ev = (el.type === 'checkbox' || el.tagName === 'SELECT' || el.type === 'color') ? 'change' : 'change';
      el.addEventListener(ev, () => {
        const cur = activeBuff(); if (!cur) return;
        const key = el.dataset.field;
        if (el.type === 'checkbox') cur[key] = el.checked;
        else if (el.type === 'number') cur[key] = Number(el.value);
        else cur[key] = el.value;
        if (key === 'id') {
          const cleanId = String(el.value || '').trim();
          if (cleanId && !data.buffs.some(b => b !== cur && b.id === cleanId)) {
            cur.id = cleanId;
            data.activeBuffId = cleanId;
          }
        }
        persist();
        render();
      });
    });
    root.querySelectorAll('[data-add-eff]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeBuff(); if (!cur) return;
        const type = btn.dataset.addEff;
        cur.effects.push(Core.createDefaultEffectBlock(type));
        if (type === 'dot' || type === 'hot') cur.periodic = true;
        persist();
        render();
      });
    });
    root.querySelectorAll('[data-remove-eff]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeBuff(); if (!cur) return;
        const idx = Number(btn.dataset.removeEff);
        cur.effects.splice(idx, 1);
        persist();
        render();
      });
    });
    root.querySelectorAll('[data-eff-idx]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeBuff(); if (!cur) return;
        const idx = Number(el.dataset.effIdx);
        const key = el.dataset.effKey;
        const eff = cur.effects?.[idx];
        if (!eff) return;
        if (el.type === 'checkbox') eff[key] = el.checked;
        else if (el.type === 'number') eff[key] = Number(el.value);
        else eff[key] = el.value;
        cur.effects[idx] = Core.normalizeEffectBlock(eff);
        persist();
        render();
      });
    });
    root.querySelector('#buff-preview-stack-slider')?.addEventListener('input', e => {
      previewStacks = Number(e.target.value) || 1;
      updateStackPreviewOnly();
    });
  }

  window.addEventListener('mud-planning-loaded', () => { data = loadData(); render(); });
  window.addEventListener('mud-buff-store-changed', e => {
    if (e?.detail?.source === 'buff-simulator') return;
    data = loadData();
    render();
  });
  window.addEventListener('mud-martial-store-changed', () => { render(); });
  window.__mudOnBuffsPageActivated = () => { data = loadData(); render(); };
  window.__mudOpenBuffById = (buffId) => {
    data = loadData();
    if (buffId && data.buffs.some(b => b.id === buffId)) {
      data.activeBuffId = buffId;
      previewStacks = 1;
      persist();
    }
    window.__mudSwitchPage?.('buffs');
    render({ resetEditorScroll: true });
  };

  render();
})();
