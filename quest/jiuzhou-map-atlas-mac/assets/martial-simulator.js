(() => {
  'use strict';

  const root = document.getElementById('martial-simulator-root');
  if (!root || !window.MudMartialCore) return;
  const Core = window.MudMartialCore;
  const BuffCore = window.MudBuffCore;

  let data = loadData();
  let subTab = 'catalog'; // 'catalog' | 'sandbox' | 'potential' | 'audit'
  let selectionMode = 'martial'; // 'foundations' | 'martial'
  let search = '';
  let searchComposing = false;
  let sectFilter = 'all';
  let categoryFilter = 'all';
  let tierFilter = 'all';
  let toastMsg = '';
  let toastAction = null; // { label, onClick }
  let toastTimer = null;
  const collapsedMoves = new Set(); // key: `${maId}:${moveId}`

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

  // 潜能养成模拟参数
  let potPlan = {
    rootsCount: 4,
    rootsTargetLv: 1000,
    masterCount: 1,
    masterTargetLv: 1000,
    superiorCount: 3,
    superiorTargetLv: 930,
    entryAdvancedBudget: 15000000,
    dailyManualHours: 1,
    dailyIdleHours: 12,
    idlePartyRatio: 0.33,
    endgameManualPerHour: 32500000
  };
  let calcTier = 'master';
  let calcFrom = 0;
  let calcTo = 500;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function showToast(msg, action = null) {
    toastMsg = msg;
    toastAction = action;
    clearTimeout(toastTimer);
    render();
    toastTimer = setTimeout(() => { toastMsg = ''; toastAction = null; render(); }, 4500);
  }

  function loadData() {
    try {
      const stored = window.__mudMartialStore?.get?.();
      if (stored && typeof stored === 'object') return Core.normalizeMartialSystem(stored);
    } catch (_) {}
    return Core.createStarterMartialSystem();
  }

  function persist() {
    data = Core.normalizeMartialSystem(data);
    try { window.__mudMartialStore?.save?.(data); } catch (_) {}
  }

  function getBuffCatalog() {
    try {
      const stored = window.__mudBuffStore?.peek?.() || window.__mudBuffStore?.get?.();
      if (stored && Array.isArray(stored.buffs)) return stored.buffs;
    } catch (_) {}
    return BuffCore ? BuffCore.createStarterBuffDefs() : [];
  }

  function getPaperdollActiveClips() {
    try {
      const lib = window.__mudPaperdollLibrary?.peek?.() || window.__mudPaperdollLibrary?.get?.();
      const list = Array.isArray(lib?.timelineActions) ? lib.timelineActions : [];
      return list.filter(a => a && a.category === 'active');
    } catch (_) {
      return [];
    }
  }

  function getPaperdollRawTimeline(clipId) {
    if (!clipId) return null;
    try {
      const raw = window.__mudPaperdollLibrary?.pickerData?.()?.library?.timelineActions;
      if (!Array.isArray(raw)) return null;
      return raw.find(a => a && a.id === clipId)?.timeline || null;
    } catch (_) {
      return null;
    }
  }

  function getSvgPresetOptions() {
    const lib = window.MudCombatEngine?.MARTIAL_LIBRARY || [];
    return [
      { id: 'martial-custom', label: '通用武学特效 (martial-custom)' },
      ...lib.map(p => ({ id: p.presentationId, label: `${p.name} (${p.presentationId})` }))
    ];
  }

  function activeMartial() {
    return data.martialArts.find(m => m.id === data.activeMartialId) || data.martialArts[0] || null;
  }

  function activeBuild() {
    return data.characterBuilds.find(b => b.id === data.activeBuildId) || data.characterBuilds[0];
  }

  function matchesMartialSearch(ma) {
    if (sectFilter !== 'all' && ma.sectId !== sectFilter) return false;
    if (categoryFilter !== 'all' && ma.category !== categoryFilter) return false;
    if (tierFilter !== 'all' && ma.tier !== tierFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    let py = '', ini = '';
    try {
      py = window.pinyinPro?.pinyin?.(ma.name, { toneType: 'none', type: 'array' })?.join('') || '';
      ini = window.pinyinPro?.pinyin?.(ma.name, { toneType: 'none', pattern: 'first', type: 'array' })?.join('') || '';
    } catch (_) {}
    const hay = [ma.name, ma.id, ma.description, py, ini, ...(ma.roleTags || [])].join(' ').toLowerCase();
    return hay.includes(q);
  }

  // =========================================================================
  // VIEW 1: 武学图鉴 & 招式编辑器
  // =========================================================================
  function renderFoundationsEditor() {
    const rb = data.ratingBaselineCoeffs;
    return `
      <main class="ma-col">
        <div class="ma-col-head">
          <div>
            <h2>十门根基武学（全局固定底座）</h2>
            <span class="ma-hint">不可激发 · 无招式 · 无秘籍 · 最高 1000 级 · 每 10 级奖励四维自由点（套路七选一取最高，四类合计上限 400 点）</span>
          </div>
        </div>
        <div class="ma-col-body" data-scroll-key="ma-center">
          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">1. 十门根基空位回落公式系数表（含基础枪法）</span>
              <span class="ma-hint">合法激发普通武学时不叠加根基；基础奇门无公式回落</span>
            </div>
            <table class="ma-table">
              <thead>
                <tr>
                  <th>根基武学</th>
                  <th>类别</th>
                  <th>兵器体系</th>
                  <th>空位回落系数（可直接修改）</th>
                </tr>
              </thead>
              <tbody>
                ${data.foundations.map((f, fIdx) => {
                  const keys = f.category === 'routine'
                    ? ['wai', 'nei', 'hit', 'crit', 'parry']
                    : f.category === 'internal'
                      ? ['wai_def', 'nei_def', 'qi', 'neili', 'non_crit']
                      : f.category === 'lightness'
                        ? ['dodge', 'hit', 'crit', 'parry']
                        : [];
                  return `
                    <tr>
                      <td><strong>${esc(f.name)}</strong><div class="ma-hint">${esc(f.id)}</div></td>
                      <td><span class="ma-badge info">${esc(Core.EQUIP_CATEGORY_MAP[f.category]?.label || f.category)}</span></td>
                      <td>${f.weaponCategories.length ? esc(f.weaponCategories.join(' / ')) + (f.allowsUnarmed ? ' / 空手' : '') : '—'}</td>
                      <td>
                        ${keys.length ? `
                          <div style="display:flex;flex-wrap:wrap;gap:6px">
                            ${keys.map(k => `
                              <label style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:#9ca3af">
                                <span>${k}</span>
                                <input type="number" step="1" class="ma-input" style="width:62px;padding:3px 5px" data-found-idx="${fIdx}" data-found-coeff="${k}" value="${f.coeffs?.[k] ?? 0}">
                              </label>
                            `).join('')}
                          </div>
                        ` : `<span class="ma-hint">无空位公式回落（仅限制奇门等级上限与提供四维自由点）</span>`}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </section>

          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">2. 装备评分基准武学系数（LV40 固定尺子，联动《物品模拟》）</span>
              <span class="ma-hint">用于《27-装备评分》折算四维属性收益，不随沙盒角色漂移</span>
            </div>
            <div class="ma-g3">
              <div class="ma-card" style="background:#11141a">
                <div class="ma-card-title">基准套路系数</div>
                <div class="ma-g2">
                  ${['wai', 'nei', 'hit', 'crit', 'parry'].map(k => `
                    <div class="ma-field"><label>${k}</label><input type="number" class="ma-input" data-rb-slot="routine" data-rb-key="${k}" value="${rb.routine?.[k] ?? 0}"></div>
                  `).join('')}
                </div>
              </div>
              <div class="ma-card" style="background:#11141a">
                <div class="ma-card-title">基准内功系数</div>
                <div class="ma-g2">
                  ${['wai_def', 'nei_def', 'qi', 'neili', 'non_crit'].map(k => `
                    <div class="ma-field"><label>${k}</label><input type="number" class="ma-input" data-rb-slot="internal" data-rb-key="${k}" value="${rb.internal?.[k] ?? 0}"></div>
                  `).join('')}
                </div>
              </div>
              <div class="ma-card" style="background:#11141a">
                <div class="ma-card-title">基准轻功系数</div>
                <div class="ma-g2">
                  ${['dodge', 'hit', 'crit', 'parry'].map(k => `
                    <div class="ma-field"><label>${k}</label><input type="number" class="ma-input" data-rb-slot="lightness" data-rb-key="${k}" value="${rb.lightness?.[k] ?? 0}"></div>
                  `).join('')}
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    `;
  }

  function renderMoveEditor(ma, mv, idx, buffs, pdClips, svgPresets) {
    const isRoutineDmg = ma.category === 'routine' && mv.kind === 'damage';
    const lvPreviews = [1, 100, 300, 500, 1000].map(lv => ({
      lv,
      own: Core.evaluateMoveAtLevel(mv, lv, 1, isRoutineDmg),
      exile: Core.evaluateMoveAtLevel(mv, lv, 0.75, isRoutineDmg)
    }));
    const fullClips = pdClips.filter(c => (c.activeRole || 'full') === 'full');
    const startupClips = pdClips.filter(c => c.activeRole === 'startup');
    const strikeClips = pdClips.filter(c => c.activeRole === 'strike');
    const recoveryClips = pdClips.filter(c => c.activeRole === 'recovery');

    const moveKey = `${ma.id}:${mv.id}`;
    const isCollapsed = collapsedMoves.has(moveKey);
    const boundClip = pdClips.find(c => c.id === mv.presentation?.paperdollBinding?.clipId) || null;
    const boundRawTl = boundClip ? getPaperdollRawTimeline(boundClip.id) : null;
    const segSync = Core.inspectMoveSegmentClipSync(mv, boundClip, boundRawTl);
    const segments = Array.isArray(mv.segments) && mv.segments.length
      ? mv.segments
      : [{ powerRatio: 1, label: '主段' }];
    const segTotalRatio = Math.round(segments.reduce((s, seg) => s + Number(seg?.powerRatio || 0), 0) * 100) / 100;
    const hasSegMismatch = segSync.status === 'fewer_segments' || segSync.status === 'more_segments';
    const regionText = r => ({ head: '头部', torso: '躯干', lower: '下盘' }[r] || '躯干');
    const typeText = t => t === 'ranged' ? '远程' : (t === 'melee' ? '近战' : '攻击点');

    return `
      <div class="ma-move-card ${isCollapsed ? 'collapsed' : ''}" data-move-card="${esc(moveKey)}">
        <div class="ma-move-head" data-toggle-move="${esc(moveKey)}">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap">
            <span class="ma-move-chevron">▾</span>
            <strong style="font-size:13px;color:#f8fafc">第 ${idx + 1} 式 · ${esc(mv.name)}</strong>
            <span class="ma-badge info">解锁 ${mv.unlockLevel}级</span>
            <span class="ma-badge ${mv.triggerMode === 'on_bar' ? 'ok' : 'warn'}">${mv.triggerMode === 'on_bar' ? (Core.BAR_RELATIONS.find(r => r.id === mv.barRelation)?.label || '随条') : '点击立即'}</span>
            ${segments.length > 1 ? `<span class="ma-badge info">${segments.length}段</span>` : ''}
            ${hasSegMismatch ? `<span class="ma-badge warn" title="${esc(segSync.message)}">⚠ 段数与动作不一致</span>` : ''}
            <span class="ma-hint">CD ${mv.cooldown}s · ${mv.mpCost}内 · ${mv.basePower}×</span>
          </div>
          <div style="display:flex;gap:6px" data-no-toggle="1">
            <button type="button" class="ma-btn sm" data-dup-move="${idx}">复制</button>
            <button type="button" class="ma-btn sm danger" data-del-move="${idx}">删除招式</button>
          </div>
        </div>
        <div class="ma-move-body">

        <!-- 基本 & 触发 -->
        <div class="ma-g4">
          <div class="ma-field"><label>招式名称</label><input type="text" class="ma-input" data-mv-idx="${idx}" data-mv-key="name" value="${esc(mv.name)}"></div>
          <div class="ma-field"><label>招式 ID</label><input type="text" class="ma-input" data-mv-idx="${idx}" data-mv-key="id" value="${esc(mv.id)}"></div>
          <div class="ma-field"><label>所属武学解锁等级</label><input type="number" min="1" max="1000" class="ma-input" data-mv-idx="${idx}" data-mv-key="unlockLevel" value="${mv.unlockLevel}"></div>
          <div class="ma-field">
            <label>招式类型</label>
            <select class="ma-select" data-mv-idx="${idx}" data-mv-key="kind">
              ${[['damage', '伤害'], ['heal', '普通回血'], ['rescue', '救治回血(解除倒地)'], ['shield', '护盾'], ['utility', '纯状态 / 驱散']].map(([k, l]) => `<option value="${k}" ${mv.kind === k ? 'selected' : ''}>${l}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="ma-g4">
          <div class="ma-field">
            <label>触发方式（无通用读条）</label>
            <select class="ma-select" data-mv-idx="${idx}" data-mv-key="triggerMode">
              ${Core.TRIGGER_MODES.map(t => `<option value="${t.id}" ${mv.triggerMode === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
            </select>
          </div>
          ${mv.triggerMode === 'on_bar' ? `
            <div class="ma-field">
              <label>满条与普攻关系</label>
              <select class="ma-select" data-mv-idx="${idx}" data-mv-key="barRelation">
                ${Core.BAR_RELATIONS.map(r => `<option value="${r.id}" ${mv.barRelation === r.id ? 'selected' : ''}>${esc(r.label)}</option>`).join('')}
              </select>
            </div>
          ` : `
            <div class="ma-field">
              <label>点击立即行动条处理</label>
              <select class="ma-select" data-mv-idx="${idx}" data-mv-key="immediateBarAction">
                <option value="keep" ${mv.immediateBarAction !== 'reset' ? 'selected' : ''}>保留未满进度</option>
                <option value="reset" ${mv.immediateBarAction === 'reset' ? 'selected' : ''}>重置行动条</option>
              </select>
            </div>
          `}
          <div class="ma-field"><label>独立冷却 (秒)</label><input type="number" step="0.5" min="0" class="ma-input" data-mv-idx="${idx}" data-mv-key="cooldown" value="${mv.cooldown}"></div>
          <div class="ma-field">
            <label>内力消耗</label>
            <div style="display:flex;gap:4px">
              <input type="number" step="1" min="0" class="ma-input" style="flex:1" data-mv-idx="${idx}" data-mv-key="mpCost" value="${mv.mpCost}">
              <select class="ma-select" style="width:84px;flex-shrink:0" data-mv-idx="${idx}" data-mv-key="mpCostMode">
                <option value="flat" ${mv.mpCostMode !== 'percent_max' ? 'selected' : ''}>固定</option>
                <option value="percent_max" ${mv.mpCostMode === 'percent_max' ? 'selected' : ''}>%上限</option>
              </select>
            </div>
          </div>
        </div>

        ${(() => {
          const isUtility = mv.kind === 'utility';
          const isDamage = mv.kind === 'damage';
          const noRangeEdit = mv.distanceSource !== 'custom';
          const rangeTag = mv.distanceSource === 'ignore' ? '无视距离' : '跟随武器';
          const breakDisabled = !isDamage || Boolean(mv.ignoreProtection);
          const breakTag = !isDamage ? '仅伤害生效' : '已无视保护';
          const fixedTargetCount = mv.area === 'single' || mv.area === 'all';
          const areaCountTag = mv.area === 'single' ? '固定1' : '全体';
          return `
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
          <label class="ma-check"><input type="checkbox" data-mv-idx="${idx}" data-mv-key="useGcd" ${mv.useGcd !== false ? 'checked' : ''}> 参与公共冷却</label>
          <label class="ma-check"><input type="checkbox" data-mv-idx="${idx}" data-mv-key="auto" ${mv.auto !== false ? 'checked' : ''}> 允许自动施放</label>
          <label class="ma-check ${isUtility ? 'is-disabled' : ''}"><input type="checkbox" data-mv-idx="${idx}" data-mv-key="canCrit" ${mv.canCrit !== false ? 'checked' : ''} ${isUtility ? 'disabled' : ''}> 可会心${isUtility ? `<span class="ma-lock-tag">纯状态</span>` : ''}</label>
          <label class="ma-check ${!isDamage ? 'is-disabled' : ''}"><input type="checkbox" data-mv-idx="${idx}" data-mv-key="canParry" ${mv.canParry !== false ? 'checked' : ''} ${!isDamage ? 'disabled' : ''}> 可招架${!isDamage ? `<span class="ma-lock-tag">仅伤害</span>` : ''}</label>
          <label class="ma-check ${!isDamage ? 'is-disabled' : ''}"><input type="checkbox" data-mv-idx="${idx}" data-mv-key="ignoreProtection" ${mv.ignoreProtection ? 'checked' : ''} ${!isDamage ? 'disabled' : ''}> 无视阵线保护${!isDamage ? `<span class="ma-lock-tag">仅伤害</span>` : ''}</label>
          <label class="ma-check ${!isDamage ? 'is-disabled' : ''}"><input type="checkbox" data-mv-idx="${idx}" data-mv-key="pierceShield" ${mv.pierceShield ? 'checked' : ''} ${!isDamage ? 'disabled' : ''}> 穿盾${!isDamage ? `<span class="ma-lock-tag">仅伤害</span>` : ''}</label>
          <label class="ma-check"><input type="checkbox" data-mv-idx="${idx}" data-mv-key="specialRequired" ${mv.specialUnlock?.required ? 'checked' : ''}> 需特殊解锁</label>
        </div>

        <!-- 威力成长与空间目标 -->
        <div class="ma-move-section">
          <div class="ma-move-section-title">数值成长（随所属武学等级自动缩放）& 空间范围</div>
          <div class="ma-g5">
            <div class="ma-field ${isUtility ? 'is-disabled' : ''}"><label><span>1级基础倍率</span>${isUtility ? `<span class="ma-lock-tag">纯状态</span>` : ''}</label><input type="number" step="0.05" class="ma-input" data-mv-idx="${idx}" data-mv-key="basePower" value="${mv.basePower}" ${isUtility ? 'disabled' : ''}></div>
            <div class="ma-field ${isUtility ? 'is-disabled' : ''}"><label><span>每100级+倍率</span>${isUtility ? `<span class="ma-lock-tag">纯状态</span>` : ''}</label><input type="number" step="0.02" class="ma-input" data-mv-idx="${idx}" data-mv-key="powerPer100Lv" value="${mv.powerPer100Lv}" ${isUtility ? 'disabled' : ''}></div>
            <div class="ma-field ${isUtility ? 'is-disabled' : ''}"><label><span>1级固定值</span>${isUtility ? `<span class="ma-lock-tag">纯状态</span>` : ''}</label><input type="number" step="5" class="ma-input" data-mv-idx="${idx}" data-mv-key="baseFixed" value="${mv.baseFixed}" ${isUtility ? 'disabled' : ''}></div>
            <div class="ma-field ${isUtility ? 'is-disabled' : ''}"><label><span>每100级+固定</span>${isUtility ? `<span class="ma-lock-tag">纯状态</span>` : ''}</label><input type="number" step="5" class="ma-input" data-mv-idx="${idx}" data-mv-key="fixedPer100Lv" value="${mv.fixedPer100Lv}" ${isUtility ? 'disabled' : ''}></div>
            <div class="ma-field ${!isDamage ? 'is-disabled' : ''}"><label><span>外攻/内攻 %</span>${!isDamage ? `<span class="ma-lock-tag">仅伤害</span>` : ''}</label><div style="display:flex;gap:3px"><input type="number" min="0" max="100" class="ma-input" data-mv-idx="${idx}" data-mv-key="externalRatio" value="${mv.externalRatio}" title="外功%" ${!isDamage ? 'disabled' : ''}><input type="number" min="0" max="100" class="ma-input" data-mv-idx="${idx}" data-mv-key="internalRatio" value="${mv.internalRatio}" title="内功%" ${!isDamage ? 'disabled' : ''}></div></div>
          </div>
          <div class="ma-g5">
            <div class="ma-field">
              <label>目标阵营</label>
              <select class="ma-select" data-mv-idx="${idx}" data-mv-key="faction">
                ${[['enemy', '敌方'], ['ally', '友方'], ['self', '自身'], ['downed_ally', '倒地友方']].map(([k, l]) => `<option value="${k}" ${mv.faction === k ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
            <div class="ma-field">
              <label>距离来源</label>
              <select class="ma-select" data-mv-idx="${idx}" data-mv-key="distanceSource">
                <option value="weapon" ${mv.distanceSource === 'weapon' ? 'selected' : ''}>继承武器距离</option>
                <option value="custom" ${mv.distanceSource === 'custom' ? 'selected' : ''}>招式指定(1~5)</option>
                <option value="ignore" ${mv.distanceSource === 'ignore' ? 'selected' : ''}>忽略距离</option>
              </select>
            </div>
            <div class="ma-field ${noRangeEdit ? 'is-disabled' : ''}"><label><span>最小 / 最大距离</span>${noRangeEdit ? `<span class="ma-lock-tag">${rangeTag}</span>` : ''}</label><div style="display:flex;gap:3px"><input type="number" min="1" max="5" class="ma-input" data-mv-idx="${idx}" data-mv-key="minRange" value="${mv.minRange}" ${noRangeEdit ? 'disabled' : ''}><input type="number" min="1" max="5" class="ma-input" data-mv-idx="${idx}" data-mv-key="maxRange" value="${mv.maxRange}" ${noRangeEdit ? 'disabled' : ''}></div></div>
            <div class="ma-field ${breakDisabled ? 'is-disabled' : ''}"><label><span>破阵层数(0~2)</span>${breakDisabled ? `<span class="ma-lock-tag">${breakTag}</span>` : ''}</label><input type="number" min="0" max="2" class="ma-input" data-mv-idx="${idx}" data-mv-key="breakLayers" value="${mv.breakLayers}" ${breakDisabled ? 'disabled' : ''}></div>
            <div class="ma-field">
              <label><span>范围 & 目标数</span>${fixedTargetCount ? `<span class="ma-lock-tag">${areaCountTag}</span>` : ''}</label>
              <div style="display:flex;gap:3px">
                <select class="ma-select" style="flex:1" data-mv-idx="${idx}" data-mv-key="area">
                  ${[['single', '单体'], ['row', '横排'], ['column', '纵列'], ['cross', '十字'], ['around', '周围'], ['frontline', '前排'], ['random', '随机'], ['all', '全体']].map(([k, l]) => `<option value="${k}" ${mv.area === k ? 'selected' : ''}>${l}</option>`).join('')}
                </select>
                <input type="number" min="1" max="9" class="ma-input" style="width:44px" data-mv-idx="${idx}" data-mv-key="targetCount" value="${mv.area === 'single' ? 1 : mv.targetCount}" ${fixedTargetCount ? 'disabled' : ''}>
              </div>
            </div>
          </div>
          <div class="ma-hint">
            成长速览（本派 100% / 离派 75%）：${lvPreviews.map(p => `<strong>${p.lv}级</strong> ${p.own.power}×${p.own.fixedValue ? `+${p.own.fixedValue}` : ''}${ma.sectId !== 'none' ? `<span style="color:#fbbf24">(离派 ${p.exile.power}×${p.exile.fixedValue ? `+${p.exile.fixedValue}` : ''})</span>` : ''}`).join(' ｜ ')}
          </div>
        </div>
          `;
        })()}

        <!-- 状态 Buff 挂接 & 印记联动 & 驱散 -->
        <div class="ma-move-section">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <span class="ma-move-section-title">挂接状态 Buff (${(mv.statusApplications || []).length}) / 印记联动 / 驱散</span>
            <div style="display:flex;gap:6px">
              <button type="button" class="ma-btn sm" data-goto-buffs="">去 Buff 库 ↗</button>
              <button type="button" class="ma-btn sm" data-add-mv-status="${idx}">+ 挂接状态</button>
            </div>
          </div>
          ${(mv.statusApplications || []).length ? `
            <div class="ma-inline-cols-head" style="grid-template-columns:1.5fr 0.9fr 0.7fr 0.7fr 38px">
              <span>状态 Buff</span><span>施加对象</span><span>触发概率 (0~1)</span><span>施加层数</span><span></span>
            </div>
          ` : ''}
          ${(mv.statusApplications || []).map((app, sIdx) => {
            const bObj = buffs.find(b => b.id === app.buffId) || null;
            return `
            <div style="display:grid;grid-template-columns:1.5fr 0.9fr 0.7fr 0.7fr auto;gap:6px;align-items:center">
              <button type="button" class="mp-trigger ${bObj ? '' : 'is-empty'}" data-pick-mv-status="${idx}:${sIdx}" title="点击打开状态 Buff 卡片图鉴">
                <span class="mp-trigger-main">
                  ${bObj ? `<span class="mp-trigger-chip" style="background:${esc(bObj.color || '#3b82f6')}">${esc(bObj.badgeText || bObj.name.slice(0, 1))}</span>` : ''}
                  <span class="mp-trigger-label">${esc(bObj ? bObj.name : (app.buffId || '选择状态 Buff…'))}</span>
                  ${bObj ? `<span class="mp-trigger-sub">${bObj.durationType === 'timed' ? `${bObj.duration}s` : '常驻'}</span>` : ''}
                </span>
                <span class="mp-trigger-arrow">▾</span>
              </button>
              <select class="ma-select" data-mv-idx="${idx}" data-st-idx="${sIdx}" data-st-key="target">
                <option value="target" ${app.target === 'target' ? 'selected' : ''}>施加给目标</option>
                <option value="self" ${app.target === 'self' ? 'selected' : ''}>施加给自己</option>
                <option value="allies" ${app.target === 'allies' ? 'selected' : ''}>施加给己方全体</option>
              </select>
              <input type="number" step="0.05" min="0" max="1" class="ma-input" data-mv-idx="${idx}" data-st-idx="${sIdx}" data-st-key="chance" value="${app.chance}" title="触发概率(0~1)">
              <input type="number" step="1" min="1" max="10" class="ma-input" data-mv-idx="${idx}" data-st-idx="${sIdx}" data-st-key="stacks" value="${app.stacks}" title="层数">
              <button type="button" class="ma-btn sm danger" data-del-mv-status="${idx}:${sIdx}">删</button>
            </div>
          `; }).join('')}

          <div class="ma-g2">
            <div style="border:1px solid #222731;border-radius:6px;padding:7px 9px;display:flex;flex-direction:column;gap:6px">
              <label class="ma-check"><input type="checkbox" data-mv-idx="${idx}" data-ms-key="enabled" ${mv.markSynergy?.enabled ? 'checked' : ''}> 启用印记联动（如刀意/剑意/毒爆）</label>
              ${mv.markSynergy?.enabled ? (() => {
                const mkObj = buffs.find(b => b.id === mv.markSynergy.buffId) || null;
                return `
                <div class="ma-g2">
                  <button type="button" class="mp-trigger ${mkObj ? '' : 'is-empty'}" data-pick-mv-mark="${idx}" title="点击选择印记状态">
                    <span class="mp-trigger-main">
                      ${mkObj ? `<span class="mp-trigger-chip" style="background:${esc(mkObj.color || '#fbbf24')}">${esc(mkObj.badgeText || mkObj.name.slice(0, 1))}</span>` : ''}
                      <span class="mp-trigger-label">${esc(mkObj ? mkObj.name : '选择印记状态…')}</span>
                    </span>
                    <span class="mp-trigger-arrow">▾</span>
                  </button>
                  <select class="ma-select" data-mv-idx="${idx}" data-ms-key="checkTarget">
                    <option value="self" ${mv.markSynergy.checkTarget !== 'target' ? 'selected' : ''}>检查自身层数</option>
                    <option value="target" ${mv.markSynergy.checkTarget === 'target' ? 'selected' : ''}>检查目标层数</option>
                  </select>
                </div>
                <div class="ma-g3">
                  <div class="ma-field"><label>消耗层数(0=仅读)</label><input type="number" min="0" class="ma-input" data-mv-idx="${idx}" data-ms-key="consumeStacks" value="${mv.markSynergy.consumeStacks}"></div>
                  <div class="ma-field"><label>每层+倍率</label><input type="number" step="0.05" class="ma-input" data-mv-idx="${idx}" data-ms-key="bonusPowerPerStack" value="${mv.markSynergy.bonusPowerPerStack}"></div>
                  <div class="ma-field"><label>每层+固定</label><input type="number" step="5" class="ma-input" data-mv-idx="${idx}" data-ms-key="bonusFixedPerStack" value="${mv.markSynergy.bonusFixedPerStack}"></div>
                </div>
                <label class="ma-check"><input type="checkbox" data-mv-idx="${idx}" data-ms-key="guaranteeCrit" ${mv.markSynergy.guaranteeCrit ? 'checked' : ''}> 触发印记时必会心</label>
              `; })() : ''}
            </div>
            <div style="border:1px solid #222731;border-radius:6px;padding:7px 9px;display:flex;flex-direction:column;gap:6px">
              <label class="ma-check"><input type="checkbox" data-mv-idx="${idx}" data-disp-key="enabled" ${mv.dispel?.enabled ? 'checked' : ''}> 启用驱散效果（如万花解毒/清心）</label>
              ${mv.dispel?.enabled ? `
                <div class="ma-g3">
                  <select class="ma-select" data-mv-idx="${idx}" data-disp-key="target">
                    <option value="target" ${mv.dispel.target !== 'self' ? 'selected' : ''}>驱散目标</option>
                    <option value="self" ${mv.dispel.target === 'self' ? 'selected' : ''}>驱散自身</option>
                  </select>
                  <div class="ma-field"><label>最多驱散数</label><input type="number" min="1" max="5" class="ma-input" data-mv-idx="${idx}" data-disp-key="maxCount" value="${mv.dispel.maxCount}"></div>
                  <div class="ma-field"><label>驱散强度</label><input type="number" min="0" class="ma-input" data-mv-idx="${idx}" data-disp-key="strength" value="${mv.dispel.strength}"></div>
                </div>
                <div class="ma-pills">
                  ${(BuffCore?.DISPEL_CATEGORIES || []).map(c => `<button type="button" class="ma-pill ${(mv.dispel.categories || []).includes(c.id) ? 'active' : ''}" data-toggle-disp-cat="${idx}:${c.id}">${esc(c.label)}</button>`).join('')}
                </div>
              ` : ''}
            </div>
          </div>
        </div>

        <!-- 纸娃娃 PRO 招式动作与特效绑定 -->
        <div class="ma-move-section">
          <div class="ma-move-section-title">纸娃娃 PRO 动作绑定 & 招式特效演出</div>
          <div class="ma-g3">
            <div class="ma-field">
              <label>演出模式</label>
              <select class="ma-select" data-mv-idx="${idx}" data-pres-key="mode">
                <option value="paperdoll_plus_svg" ${mv.presentation?.mode === 'paperdoll_plus_svg' ? 'selected' : ''}>纸娃娃骨骼动作 + SVG 特效叠加</option>
                <option value="paperdoll" ${mv.presentation?.mode === 'paperdoll' ? 'selected' : ''}>仅纸娃娃骨骼动作（含时间轴特效）</option>
                <option value="svg" ${mv.presentation?.mode === 'svg' ? 'selected' : ''}>仅 SVG 武学特效（不播骨骼动作）</option>
              </select>
            </div>
            <div class="ma-field ${mv.presentation?.mode === 'svg' ? 'is-disabled' : ''}">
              <label><span>纸娃娃动作编排</span>${mv.presentation?.mode === 'svg' ? `<span class="ma-lock-tag">纯SVG模式</span>` : ''}</label>
              <select class="ma-select" data-mv-idx="${idx}" data-pd-key="mode" ${mv.presentation?.mode === 'svg' ? 'disabled' : ''}>
                <option value="full" ${mv.presentation?.paperdollBinding?.mode !== 'combo' ? 'selected' : ''}>单段完整动作 (full)</option>
                <option value="combo" ${mv.presentation?.paperdollBinding?.mode === 'combo' ? 'selected' : ''}>起手 + 攻击 + 收招组合 (combo)</option>
              </select>
            </div>
            <div class="ma-field ${mv.presentation?.mode === 'paperdoll' ? 'is-disabled' : ''}">
              <label><span>SVG 特效预设</span>${mv.presentation?.mode === 'paperdoll' ? `<span class="ma-lock-tag">纯纸娃娃模式</span>` : ''}</label>
              ${(() => {
                const curPreset = svgPresets.find(p => p.id === (mv.presentation?.svgPresetId || 'martial-custom'));
                const disabled = mv.presentation?.mode === 'paperdoll';
                return `
                  <button type="button" class="mp-trigger ${!curPreset || curPreset.id === 'martial-custom' ? 'is-empty' : ''}" data-pick-mv-svg="${idx}" ${disabled ? 'disabled' : ''} title="打开 SVG 武学特效图鉴">
                    <span class="mp-trigger-main">
                      <span class="mp-trigger-label">${esc(curPreset ? curPreset.label : (mv.presentation?.svgPresetId || '通用武学特效'))}</span>
                    </span>
                    <span class="mp-trigger-arrow">▾</span>
                  </button>
                `;
              })()}
            </div>
          </div>
          ${mv.presentation?.mode !== 'svg' ? (
            mv.presentation?.paperdollBinding?.mode === 'combo' ? (() => {
              const stClip = pdClips.find(c => c.id === mv.presentation.paperdollBinding.startupClipId);
              const atkClip = pdClips.find(c => c.id === mv.presentation.paperdollBinding.clipId);
              const recClip = pdClips.find(c => c.id === mv.presentation.paperdollBinding.recoveryClipId);
              return `
              <div class="ma-g3">
                <div class="ma-field">
                  <label>起手动作 (startup)</label>
                  <button type="button" class="mp-trigger ${stClip ? '' : 'is-empty'}" data-pick-mv-pd="${idx}:startupClipId:startup" title="打开纸娃娃起手动作图鉴">
                    <span class="mp-trigger-main">
                      <span class="mp-trigger-label">${esc(stClip ? stClip.name : '自动 / 无起手')}</span>
                      ${stClip ? `<span class="mp-trigger-sub">${stClip.durationMs || 0}ms</span>` : ''}
                    </span>
                    <span class="mp-trigger-arrow">▾</span>
                  </button>
                </div>
                <div class="ma-field">
                  <label>攻击动作 (strike)</label>
                  <button type="button" class="mp-trigger ${atkClip ? '' : 'is-empty'}" data-pick-mv-pd="${idx}:clipId:strike" title="打开纸娃娃攻击动作图鉴">
                    <span class="mp-trigger-main">
                      <span class="mp-trigger-label">${esc(atkClip ? atkClip.name : '自动按兵器匹配')}</span>
                      ${atkClip ? `<span class="mp-trigger-sub">${atkClip.durationMs || 0}ms</span>` : ''}
                    </span>
                    <span class="mp-trigger-arrow">▾</span>
                  </button>
                </div>
                <div class="ma-field">
                  <label>收招动作 (recovery)</label>
                  <button type="button" class="mp-trigger ${recClip ? '' : 'is-empty'}" data-pick-mv-pd="${idx}:recoveryClipId:recovery" title="打开纸娃娃收招动作图鉴">
                    <span class="mp-trigger-main">
                      <span class="mp-trigger-label">${esc(recClip ? recClip.name : '自动 / 无收招')}</span>
                      ${recClip ? `<span class="mp-trigger-sub">${recClip.durationMs || 0}ms</span>` : ''}
                    </span>
                    <span class="mp-trigger-arrow">▾</span>
                  </button>
                </div>
              </div>
            `; })() : `
              <div class="ma-field">
                <label>绑定纸娃娃动作时间轴（点击打开带骨架缩略图的动作库 · 共 ${pdClips.length} 条主动动作）</label>
                <button type="button" class="mp-trigger ${boundClip ? '' : 'is-empty'}" data-pick-mv-pd="${idx}:clipId:full" title="打开纸娃娃 PRO 动作图鉴">
                  <span class="mp-trigger-main">
                    <span class="mp-trigger-label">${esc(boundClip ? boundClip.name : '自动按兵器类别匹配默认动作')}</span>
                    ${boundClip ? `<span class="mp-trigger-sub">${(boundClip.weaponCategories || []).join('/') || '通用'} · ${boundClip.durationMs || 600}ms · ${segSync.markerCount}打击点</span>` : ''}
                  </span>
                  <span class="mp-trigger-arrow">▾</span>
                </button>
              </div>
            `
          ) : ''}

          <!-- 招式伤害/结算段数与攻击点对齐 -->
          <div class="ma-seg-panel ${hasSegMismatch ? 'has-mismatch' : ''}">
            <div class="ma-seg-head">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="ma-seg-title">招式结算段数（多段伤害 / 受击触发）</span>
                <span class="ma-badge ${Math.abs(segTotalRatio - 1) > 0.02 ? 'warn' : 'info'}">占比合计 ${segTotalRatio.toFixed(2)}×</span>
              </div>
              <div style="display:flex;align-items:center;gap:6px">
                <select class="ma-select ma-seg-count-select" data-mv-seg-count="${idx}" title="设置招式结算段数（1~8段）">
                  ${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<option value="${n}" ${segments.length === n ? 'selected' : ''}>${n} 段${segSync.hasClip && segSync.markerCount === n ? ' (匹配动作)' : ''}</option>`).join('')}
                </select>
                <button type="button" class="ma-btn sm" data-even-mv-segs="${idx}" title="按当前段数将各段威力占比均分至合计 1.00">均分至 1.00</button>
              </div>
            </div>
            ${segSync.hasClip ? `
              <div class="ma-seg-alert ${hasSegMismatch ? 'is-warn' : (segSync.status === 'matched' ? 'is-ok' : 'is-info')}">
                <span class="ma-seg-alert-text">${hasSegMismatch ? '⚠️ ' : (segSync.status === 'matched' ? '✓ ' : 'ℹ ')}${esc(segSync.message)}</span>
                ${hasSegMismatch && segSync.markerCount > 0 ? `<button type="button" class="ma-btn sm primary" data-sync-mv-segs="${idx}:${segSync.markerCount}">一键对齐为 ${segSync.markerCount} 段</button>` : ''}
              </div>
            ` : ''}
            ${(segments.length > 1 || segSync.markerCount > 0) ? `
              <div class="ma-inline-cols-head ma-seg-grid ${segSync.markers.length ? 'with-marker' : ''}">
                <span>段序</span><span>段名称</span><span>威力占比</span>${segSync.markers.length ? '<span>对应攻击点</span>' : ''}
              </div>
              <div class="ma-seg-list">
                ${segments.map((seg, sIdx) => {
                  const autoMarker = segSync.markers[sIdx] || null;
                  const explicitMarkerId = seg.markerId || '';
                  return `
                    <div class="ma-seg-row ma-seg-grid ${segSync.markers.length ? 'with-marker' : ''}">
                      <span class="ma-seg-idx">#${sIdx + 1}</span>
                      <input type="text" class="ma-input" data-mv-idx="${idx}" data-seg-idx="${sIdx}" data-seg-key="label" value="${esc(seg.label || `第${sIdx + 1}段`)}" placeholder="第${sIdx + 1}段">
                      <input type="number" step="0.05" min="0.05" max="10" class="ma-input" data-mv-idx="${idx}" data-seg-idx="${sIdx}" data-seg-key="powerRatio" value="${seg.powerRatio}">
                      ${segSync.markers.length ? `
                        <select class="ma-select" data-mv-idx="${idx}" data-seg-idx="${sIdx}" data-seg-key="markerId">
                          <option value="" ${!explicitMarkerId ? 'selected' : ''}>按顺序自动（${autoMarker ? `${autoMarker.atMs}ms · ${typeText(autoMarker.attackType)}${autoMarker.attackType === 'melee' ? '/' + regionText(autoMarker.hitRegion) : ''}` : '无对应点·均分兜底'}）</option>
                          ${segSync.markers.map((m, mIdx) => `<option value="${esc(m.id)}" ${explicitMarkerId === m.id ? 'selected' : ''}>点${mIdx + 1} · ${m.atMs}ms · ${typeText(m.attackType)}${m.attackType === 'melee' ? '/' + regionText(m.hitRegion) : ''}</option>`).join('')}
                        </select>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            ` : ''}
          </div>

          <div class="ma-field">
            <label>MUD 出招文本模板（支持 {actor} / {target}）</label>
            <input type="text" class="ma-input" data-mv-idx="${idx}" data-pres-key="combatText" value="${esc(mv.presentation?.combatText || '')}" placeholder="例如：{actor}长剑如虹，施展【${esc(mv.name)}】直取{target}！">
          </div>
        </div>
        </div>
      </div>
    `;
  }

  function renderMartialListItemsHtml(cur) {
    const filtered = data.martialArts.filter(matchesMartialSearch);
    return filtered.length ? filtered.map(ma => {
      const tier = Core.TIER_MAP[ma.tier] || Core.TIERS[0];
      const sect = Core.SECT_MAP[ma.sectId]?.name || '通用';
      const rootName = Core.FOUNDATION_MAP[ma.rootId]?.name || ma.rootId;
      return `
        <div class="ma-list-item ${selectionMode === 'martial' && cur?.id === ma.id ? 'active' : ''}" data-select-ma="${esc(ma.id)}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
            <strong style="font-size:12.5px;color:#f3f4f6;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(ma.name)}</strong>
            <span class="ma-badge" style="color:${tier.color};border-color:${tier.color}55">${esc(tier.short)}</span>
          </div>
          <div class="ma-hint">${esc(sect)} · ${esc(Core.EQUIP_CATEGORY_MAP[ma.category]?.label || '')} · 绑定${esc(rootName)} · ${(ma.moves || []).length}招</div>
        </div>
      `;
    }).join('') : `<div class="ma-hint" style="padding:20px;text-align:center">暂无匹配武学，点右上角「+ 新建武学」开始录入</div>`;
  }

  function renderCatalogView() {
    const cur = activeMartial();
    const buffs = getBuffCatalog();
    const pdClips = getPaperdollActiveClips();
    const svgPresets = getSvgPresetOptions();

    const leftHtml = `
      <aside class="ma-col">
        <div class="ma-col-head">
          <h2>武学目录 (${data.martialArts.length})</h2>
          <button type="button" class="ma-btn primary sm" data-ma-action="create">+ 新建武学</button>
        </div>
        <div style="padding:10px 12px;border-bottom:1px solid #242933;display:flex;flex-direction:column;gap:7px;background:#13161c;flex-shrink:0">
          <div class="ma-list-item foundation-entry ${selectionMode === 'foundations' ? 'active' : ''}" data-open-foundations="1">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <strong style="font-size:12.5px;color:#fde68a">十门根基武学 & 评分基准</strong>
              <span class="ma-badge warn">固定底座</span>
            </div>
            <div class="ma-hint">含基础枪法 · 编辑空位回落系数与 LV40 装备评分基准</div>
          </div>
          <input type="search" class="ma-input" id="ma-search-input" value="${esc(search)}" placeholder="搜索武学名、ID、拼音首字母…">
          <div class="ma-g2">
            <select class="ma-select" id="ma-sect-filter">
              <option value="all">全部门派</option>
              ${Core.SECTS.map(s => `<option value="${s.id}" ${sectFilter === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
            </select>
            <select class="ma-select" id="ma-tier-filter">
              <option value="all">全部品阶</option>
              ${Core.TIERS.map(t => `<option value="${t.id}" ${tierFilter === t.id ? 'selected' : ''}>${esc(t.short)}</option>`).join('')}
            </select>
          </div>
          <div class="ma-pills">
            ${[['all', '全部'], ['routine', '套路'], ['internal', '内功'], ['lightness', '轻功'], ['special', '奇门']].map(([id, l]) => `
              <button type="button" class="ma-pill ${categoryFilter === id ? 'active' : ''}" data-cat-filter="${id}">${l}</button>
            `).join('')}
          </div>
        </div>
        <div class="ma-col-body" data-scroll-key="ma-list" style="padding:8px 10px;gap:6px">
          ${renderMartialListItemsHtml(cur)}
        </div>
      </aside>
    `;

    let centerHtml = '';
    if (selectionMode === 'foundations') {
      centerHtml = renderFoundationsEditor();
    } else if (cur) {
      const legalRoots = data.foundations.filter(f => f.category === cur.category);
      const coeffKeys = cur.category === 'routine'
        ? [['wai', '外攻系数 (wai)'], ['nei', '内攻系数 (nei)'], ['hit', '命中系数 (hit)'], ['crit', '会心系数 (crit)'], ['parry', '招架系数 (parry)']]
        : cur.category === 'internal'
          ? [['wai_def', '外防系数 (wai_def)'], ['nei_def', '内防系数 (nei_def)'], ['qi', '气血系数 (qi)'], ['neili', '内力系数 (neili)'], ['non_crit', '御心系数 (non_crit)']]
          : cur.category === 'lightness'
            ? [['dodge', '闪避系数 (dodge)'], ['hit', '命中系数 (hit)'], ['crit', '会心系数 (crit)'], ['parry', '招架系数 (parry)']]
            : [];

      centerHtml = `
        <main class="ma-col">
          <div class="ma-col-head">
            <div style="display:flex;align-items:center;gap:8px;min-width:0">
              <h2 style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(cur.name)}</h2>
              <code style="font-size:11px;color:#94a3b8">${esc(cur.id)}</code>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="ma-btn sm" data-ma-action="duplicate">复制武学</button>
              <button type="button" class="ma-btn sm danger" data-ma-action="delete">删除</button>
            </div>
          </div>
          <div class="ma-jump-bar">
            <span class="ma-hint">快捷定位：</span>
            <button type="button" class="ma-jump-btn" data-ma-jump="ma-sec-base">1. 本体定位</button>
            <button type="button" class="ma-jump-btn" data-ma-jump="ma-sec-coeff">2. 系数与被动</button>
            <button type="button" class="ma-jump-btn" data-ma-jump="ma-sec-moves">3. 主动招式 (${(cur.moves || []).length})</button>
            <button type="button" class="ma-jump-btn" data-ma-jump="ma-sec-manuals">4. 秘籍阶梯 (${(cur.manuals || []).length})</button>
          </div>
          <div class="ma-col-body" data-scroll-key="ma-center">
            <!-- 1. 基础设定 -->
            <section class="ma-card" id="ma-sec-base">
              <div class="ma-card-head">
                <span class="ma-card-title">1. 武学本体定位与根基绑定</span>
                <span class="ma-hint">每门普通武学严格绑定唯一根基，等级上限统一 1000 级</span>
              </div>
              <div class="ma-g4">
                <div class="ma-field"><label>武学名称</label><input type="text" class="ma-input" data-ma-field="name" value="${esc(cur.name)}"></div>
                <div class="ma-field"><label>武学 ID</label><input type="text" class="ma-input" data-ma-field="id" value="${esc(cur.id)}"></div>
                <div class="ma-field">
                  <label>所属门派（离派单次 75%）</label>
                  <select class="ma-select" data-ma-field="sectId">
                    ${Core.SECTS.map(s => `<option value="${s.id}" ${cur.sectId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                  </select>
                </div>
                <div class="ma-field">
                  <label>武学品阶（决定潜能曲线）</label>
                  <select class="ma-select" data-ma-field="tier">
                    ${Core.TIERS.map(t => `<option value="${t.id}" ${cur.tier === t.id ? 'selected' : ''}>${esc(t.label)} (${t.baseCost}/${(t.rate * 100).toFixed(1)}%)</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="ma-g3">
                <div class="ma-field">
                  <label>激发类别</label>
                  <select class="ma-select" data-ma-field="category">
                    ${Core.EQUIP_CATEGORIES.map(c => `<option value="${c.id}" ${cur.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
                  </select>
                </div>
                <div class="ma-field">
                  <label>唯一绑定根基武学</label>
                  <select class="ma-select" data-ma-field="rootId">
                    ${legalRoots.map(r => `<option value="${r.id}" ${cur.rootId === r.id ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}
                  </select>
                </div>
                ${cur.category === 'routine' ? `
                  <div class="ma-field">
                    <label>允许主要兵器类别</label>
                    <div class="ma-pills">
                      ${Core.WEAPON_CATEGORIES.map(w => `<button type="button" class="ma-pill ${(cur.allowedWeapons || []).includes(w) ? 'active' : ''}" data-toggle-weapon="${w}">${w}</button>`).join('')}
                      <button type="button" class="ma-pill ${cur.allowsUnarmed ? 'active' : ''}" data-toggle-unarmed="1">空手</button>
                    </div>
                  </div>
                ` : `<div class="ma-hint" style="padding-top:16px">内功 / 轻功 / 奇门默认不限制兵器类别。</div>`}
              </div>
              <div class="ma-field">
                <label>战斗作用标签</label>
                <div class="ma-pills">
                  ${Core.ROLE_TAGS.map(t => `<button type="button" class="ma-pill ${(cur.roleTags || []).includes(t) ? 'active' : ''}" data-toggle-roletag="${t}">${t}</button>`).join('')}
                </div>
              </div>
              <div class="ma-field">
                <label>武学简介</label>
                <textarea class="ma-textarea" data-ma-field="description">${esc(cur.description)}</textarea>
              </div>
            </section>

            <!-- 2. 公式系数与常驻被动 -->
            <section class="ma-card" id="ma-sec-coeff">
              <div class="ma-card-head">
                <span class="ma-card-title">2. 公式系数表 & 常驻被动（进入武学被动层与战斗修正）</span>
                <span class="ma-hint">100 级吃满 1 份系数，命中/会心/招架按轻功与套路各自等级计算</span>
              </div>
              ${coeffKeys.length ? `
                <div class="ma-g5">
                  ${coeffKeys.map(([k, lbl]) => `
                    <div class="ma-field">
                      <label>${esc(lbl)}</label>
                      <input type="number" step="1" class="ma-input" data-ma-coeff="${k}" value="${cur.coeffs?.[k] ?? 0}">
                    </div>
                  `).join('')}
                </div>
              ` : `<div class="ma-hint">奇门武学不填写 11 项基础公式系数，请通过下方「常驻被动属性 / 战斗修正 / 开战光环 / 主动招式」生效。</div>`}

              <div class="ma-move-section">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <span class="ma-move-section-title">常驻被动属性修正 (${(cur.passive?.attrMods || []).length})</span>
                  <button type="button" class="ma-btn sm" data-add-passive-attr="1">+ 添加属性被动</button>
                </div>
                ${(cur.passive?.attrMods || []).length ? `
                  <div class="ma-inline-cols-head" style="grid-template-columns:1.3fr 0.8fr 0.8fr 0.9fr 38px">
                    <span>目标属性</span><span>加成方式</span><span>1级基础值</span><span>每100级增量</span><span></span>
                  </div>
                ` : ''}
                ${(cur.passive?.attrMods || []).map((m, i) => `
                  <div style="display:grid;grid-template-columns:1.3fr 0.8fr 0.8fr 0.9fr auto;gap:6px;align-items:center">
                    <select class="ma-select" data-pa-idx="${i}" data-pa-key="target">
                      ${(BuffCore?.ATTR_TARGETS || []).map(t => `<option value="${t.id}" ${m.target === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
                    </select>
                    <select class="ma-select" data-pa-idx="${i}" data-pa-key="mode">
                      <option value="flat" ${m.mode === 'flat' ? 'selected' : ''}>固定值</option>
                      <option value="percent" ${m.mode === 'percent' ? 'selected' : ''}>百分比</option>
                    </select>
                    <input type="number" step="0.01" class="ma-input" data-pa-idx="${i}" data-pa-key="baseValue" value="${m.baseValue}" title="1级基础值">
                    <input type="number" step="0.01" class="ma-input" data-pa-idx="${i}" data-pa-key="per100Lv" value="${m.per100Lv}" title="每100级增量">
                    <button type="button" class="ma-btn sm danger" data-del-passive-attr="${i}">删</button>
                  </div>
                `).join('')}
              </div>

              <div class="ma-move-section">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <span class="ma-move-section-title">常驻战斗修正 (${(cur.passive?.combatMods || []).length})</span>
                  <button type="button" class="ma-btn sm" data-add-passive-cm="1">+ 添加战斗修正</button>
                </div>
                ${(cur.passive?.combatMods || []).length ? `
                  <div class="ma-inline-cols-head" style="grid-template-columns:1.6fr 0.9fr 0.9fr 38px">
                    <span>战斗修正项</span><span>1级基础修正</span><span>每100级增量</span><span></span>
                  </div>
                ` : ''}
                ${(cur.passive?.combatMods || []).map((m, i) => `
                  <div style="display:grid;grid-template-columns:1.6fr 0.9fr 0.9fr auto;gap:6px;align-items:center">
                    <select class="ma-select" data-pcm-idx="${i}" data-pcm-key="target">
                      ${(BuffCore?.COMBAT_MOD_TARGETS || []).map(t => `<option value="${t.id}" ${m.target === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
                    </select>
                    <input type="number" step="0.01" class="ma-input" data-pcm-idx="${i}" data-pcm-key="baseValue" value="${m.baseValue}" title="1级基础修正">
                    <input type="number" step="0.01" class="ma-input" data-pcm-idx="${i}" data-pcm-key="per100Lv" value="${m.per100Lv}" title="每100级增量">
                    <button type="button" class="ma-btn sm danger" data-del-passive-cm="${i}">删</button>
                  </div>
                `).join('')}
              </div>

              <div class="ma-move-section">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <span class="ma-move-section-title">开战常驻光环 / 护体状态 (${(cur.passive?.auraBuffIds || []).length})</span>
                  <button type="button" class="ma-btn sm" data-pick-aura-buffs="1">+ 选择光环状态…</button>
                </div>
                <div class="mp-aura-bar">
                  ${(cur.passive?.auraBuffIds || []).length ? (cur.passive.auraBuffIds).map(bid => {
                    const bObj = buffs.find(b => b.id === bid);
                    return `
                      <span class="mp-aura-chip">
                        <span class="mp-aura-chip-dot" style="background:${esc(bObj?.color || '#3b82f6')}">${esc(bObj?.badgeText || (bObj?.name || bid).slice(0, 1))}</span>
                        <span>${esc(bObj ? bObj.name : bid)}</span>
                        <button type="button" class="mp-aura-chip-x" data-remove-aura="${esc(bid)}" title="移除该光环">✕</button>
                      </span>
                    `;
                  }).join('') : `<span class="ma-hint">暂未挂载开战光环（点击右上角「+ 选择光环状态…」多选）</span>`}
                </div>
              </div>
            </section>

            <!-- 3. 所属招式 -->
            <section class="ma-card" id="ma-sec-moves">
              <div class="ma-card-head">
                <span class="ma-card-title">3. 所属主动招式 (${(cur.moves || []).length})</span>
                <div style="display:flex;gap:6px">
                  ${(cur.moves || []).length > 1 ? `
                    <button type="button" class="ma-btn sm" data-moves-fold="expand">全部展开</button>
                    <button type="button" class="ma-btn sm" data-moves-fold="collapse">全部收起</button>
                  ` : ''}
                  <button type="button" class="ma-btn primary sm" data-add-move="1">+ 新增招式</button>
                </div>
              </div>
              ${(cur.moves || []).length
                ? cur.moves.map((mv, idx) => renderMoveEditor(cur, mv, idx, buffs, pdClips, svgPresets)).join('')
                : `<div class="ma-hint">本武学暂无主动招式（纯被动内功/奇门可不配招式，或点右上角「+ 新增招式」）。</div>`}
            </section>

            <!-- 4. 秘籍开放阶梯 -->
            <section class="ma-card" id="ma-sec-manuals">
              <div class="ma-card-head">
                <span class="ma-card-title">4. 秘籍开放阶梯（${(cur.manuals || []).length ? `${cur.manuals.length} 卷` : '无秘籍限制，默认开放至 1000 级'}）</span>
                <button type="button" class="ma-btn sm" data-add-manual="1">+ 添加秘籍/残页</button>
              </div>
              ${(cur.manuals || []).length ? `
                <div class="ma-inline-cols-head" style="grid-template-columns:1.2fr 0.7fr 1fr 0.8fr 0.7fr 38px">
                  <span>秘籍 / 残页名称</span><span>开放上限级</span><span>前置秘籍</span><span>获取方式</span><span>消耗数量</span><span></span>
                </div>
              ` : ''}
              ${(cur.manuals || []).map((book, bIdx) => `
                <div style="display:grid;grid-template-columns:1.2fr 0.7fr 1fr 0.8fr 0.7fr auto;gap:6px;align-items:center">
                  <input type="text" class="ma-input" data-bk-idx="${bIdx}" data-bk-key="name" value="${esc(book.name)}" placeholder="秘籍名">
                  <input type="number" min="1" max="1000" class="ma-input" data-bk-idx="${bIdx}" data-bk-key="openCap" value="${book.openCap}" title="开放上限级数">
                  <select class="ma-select" data-bk-idx="${bIdx}" data-bk-key="prerequisiteBookId">
                    <option value="">无前置秘籍</option>
                    ${cur.manuals.filter(o => o.id !== book.id).map(o => `<option value="${esc(o.id)}" ${book.prerequisiteBookId === o.id ? 'selected' : ''}>需先读：${esc(o.name)}</option>`).join('')}
                  </select>
                  <select class="ma-select" data-bk-idx="${bIdx}" data-bk-key="costType">
                    <option value="sect_contribution" ${book.costType === 'sect_contribution' ? 'selected' : ''}>师门贡献</option>
                    <option value="silver" ${book.costType === 'silver' ? 'selected' : ''}>银两</option>
                    <option value="drop" ${book.costType === 'drop' ? 'selected' : ''}>掉落/副本</option>
                    <option value="quest" ${book.costType === 'quest' ? 'selected' : ''}>任务/奇遇</option>
                  </select>
                  <input type="number" min="0" class="ma-input" data-bk-idx="${bIdx}" data-bk-key="costAmount" value="${book.costAmount}" title="价格">
                  <button type="button" class="ma-btn sm danger" data-del-manual="${bIdx}">删</button>
                </div>
              `).join('')}
            </section>
          </div>
        </main>
      `;
    } else {
      centerHtml = `<main class="ma-col"><div class="ma-col-body"><div class="ma-hint">请选择一门武学，或点击左侧「十门根基武学」/「+ 新建武学」。</div></div></main>`;
    }

    // Right: Sect coverage matrix + Potential summary
    const rightHtml = `
      <aside class="ma-col">
        <div class="ma-col-head">
          <h3>门派体系矩阵 & 成本</h3>
        </div>
        <div class="ma-col-body" data-scroll-key="ma-right">
          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">门派 × 四激发类覆盖</span>
            </div>
            <table class="ma-table">
              <thead>
                <tr><th>门派</th><th class="num">套</th><th class="num">内</th><th class="num">轻</th><th class="num">奇</th></tr>
              </thead>
              <tbody>
                ${Core.SECTS.map(s => {
                  const list = data.martialArts.filter(m => m.sectId === s.id);
                  const cnt = cat => list.filter(m => m.category === cat).length;
                  return `
                    <tr>
                      <td>${esc(s.name.replace(' / 无门派', ''))}</td>
                      ${['routine', 'internal', 'lightness', 'special'].map(c => {
                        const n = cnt(c);
                        return `<td class="num" style="color:${n > 0 ? '#86efac' : '#4b5563'}">${n}</td>`;
                      }).join('')}
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </section>

          ${cur && selectionMode === 'martial' ? `
            <section class="ma-card">
              <div class="ma-card-head">
                <span class="ma-card-title">本武学潜能锚点（${esc(Core.TIER_MAP[cur.tier]?.short || '')}）</span>
              </div>
              <table class="ma-table">
                <thead><tr><th>目标等级</th><th class="num">本级消耗</th><th class="num">0→N 累计</th></tr></thead>
                <tbody>
                  ${[1, 100, 300, 500, 700, 1000].map(lv => `
                    <tr>
                      <td>${lv} 级</td>
                      <td class="num">${Core.formatLargeNumber(Core.potentialCostForLevel(cur.tier, lv))}</td>
                      <td class="num">${Core.formatLargeNumber(Core.potentialTotalToLevel(cur.tier, lv))}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </section>
          ` : ''}
        </div>
      </aside>
    `;

    return `<div class="ma-grid-3col">${leftHtml}${centerHtml}${rightHtml}</div>`;
  }

  // =========================================================================
  // VIEW 2: 角色修炼 & 激发配装沙盒
  // =========================================================================
  function renderSandboxView() {
    const build = activeBuild();
    const formulaParams = window.__mudFormulaStore?.peek?.()?.params || {};
    const snap = Core.deriveCharacterSnapshot({ martialSystem: data, build, formulaParams });
    const fp = snap.freePoints;
    const usedStats = build.nativeStats.force + build.nativeStats.qi + build.nativeStats.bone + build.nativeStats.dex;
    const unassigned = Math.max(0, fp.totalAttributePool - usedStats);

    const leftHtml = `
      <section class="ma-col">
        <div class="ma-col-head">
          <div style="display:flex;align-items:center;gap:6px;flex:1;min-width:0">
            <select class="ma-select" id="sb-build-select" style="max-width:190px">
              ${data.characterBuilds.map(b => `<option value="${esc(b.id)}" ${b.id === build.id ? 'selected' : ''}>${esc(b.name)} (Lv.${b.playerLevel})</option>`).join('')}
            </select>
            <button type="button" class="ma-btn sm" data-sb-action="new">+ 方案</button>
            <button type="button" class="ma-btn sm" data-sb-action="dup">复制</button>
            ${data.characterBuilds.length > 1 ? `<button type="button" class="ma-btn sm danger" data-sb-action="del">删</button>` : ''}
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0">
            <button type="button" class="ma-btn emerald sm" data-sb-action="import-combat">⚔️ 导入战斗模拟</button>
            <button type="button" class="ma-btn primary sm" data-sb-action="import-and-go">导入并试打 →</button>
          </div>
        </div>
        <div class="ma-col-body" data-scroll-key="ma-sb-left">
          <!-- 角色身份与兵器 -->
          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">1. 模拟角色身份、门派与兵器</span>
              <label class="ma-check" style="color:${build.exiledTest ? '#fbbf24' : '#9ca3af'}">
                <input type="checkbox" data-sb-field="exiledTest" ${build.exiledTest ? 'checked' : ''}> 强制模拟叛门 (75% 单次衰减)
              </label>
            </div>
            <div class="ma-g4">
              <div class="ma-field"><label>方案名称</label><input type="text" class="ma-input" data-sb-field="name" value="${esc(build.name)}"></div>
              <div class="ma-field"><label>人物等级 (1~100)</label><input type="number" min="1" max="100" class="ma-input" data-sb-field="playerLevel" value="${build.playerLevel}"></div>
              <div class="ma-field">
                <label>当前所属门派</label>
                <select class="ma-select" data-sb-field="sectId">
                  ${Core.SECTS.map(s => `<option value="${s.id}" ${build.sectId === s.id ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
                </select>
              </div>
              <div class="ma-field"><label>师傅传授上限(≤500)</label><input type="number" min="0" max="500" class="ma-input" data-sb-field="masterTeachCap" value="${build.masterTeachCap}"></div>
            </div>
            <div class="ma-g3">
              <div class="ma-field">
                <label>主手兵器类别</label>
                <select class="ma-select" data-sb-field="mainWeaponCategory">
                  <option value="">空手</option>
                  ${Core.WEAPON_CATEGORIES.map(w => `<option value="${w}" ${build.mainWeaponCategory === w ? 'selected' : ''}>${w}</option>`).join('')}
                </select>
              </div>
              <div class="ma-field">
                <label>副手兵器类别（主空时补位）</label>
                <select class="ma-select" data-sb-field="offWeaponCategory">
                  <option value="">无副武器</option>
                  ${Core.WEAPON_CATEGORIES.map(w => `<option value="${w}" ${build.offWeaponCategory === w ? 'selected' : ''}>${w}</option>`).join('')}
                </select>
              </div>
              <div class="ma-field"><label>当前潜能余额</label><input type="number" min="0" step="10000" class="ma-input" data-sb-field="potentialBalance" value="${build.potentialBalance}"></div>
            </div>
          </section>

          <!-- 十门根基 & 四维自由点 -->
          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">2. 十门根基修炼 & 四维自由点（上限 400 点）</span>
              <button type="button" class="ma-btn sm" data-sb-action="sync-roots">一键拉齐至 ${build.playerLevel * 10} 级</button>
            </div>
            <div class="ma-g5">
              ${data.foundations.map(f => `
                <div class="ma-field">
                  <label style="font-size:10.5px">${esc(f.name.replace('基础', ''))}${f.id === fp.maxRoutineRootId && fp.maxRoutineLevel > 0 ? '★' : ''}</label>
                  <input type="number" min="0" max="1000" class="ma-input" data-sb-root="${f.id}" value="${build.foundationLevels[f.id] || 0}">
                </div>
              `).join('')}
            </div>
            <div class="ma-hint">
              根基自由点：套路最高(${fp.routinePoints}) + 内功(${fp.internalPoints}) + 轻功(${fp.lightnessPoints}) + 奇门(${fp.specialPoints}) = <strong>${fp.totalFreePoints} / 400</strong>
              ｜ 四维总池：80 + ${fp.totalFreePoints} = <strong>${fp.totalAttributePool}</strong>（剩余未分配：<strong style="color:${unassigned > 0 ? '#34d399' : '#94a3b8'}">${unassigned}</strong>）
            </div>
            <div style="display:grid;grid-template-columns:repeat(4,1fr) auto;gap:8px;align-items:end">
              ${[['force', '力道'], ['qi', '气劲'], ['bone', '根骨'], ['dex', '身法']].map(([k, l]) => `
                <div class="ma-field">
                  <label>${l} (≥13)</label>
                  <input type="number" min="13" max="${fp.totalAttributePool}" class="ma-input" data-sb-stat="${k}" value="${build.nativeStats[k]}">
                </div>
              `).join('')}
              <button type="button" class="ma-btn sm" data-sb-action="wash-stats">一键洗点</button>
            </div>
          </section>

          <!-- 四激发位 & 卡点诊断 -->
          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">3. 四激发槽位装配 & 五重上限卡点诊断</span>
              <span class="ma-hint">当前主要兵器：<strong>${esc(snap.primaryWeaponCat)}</strong></span>
            </div>
            ${Core.EQUIP_CATEGORIES.map(cat => {
              const options = data.martialArts.filter(m => m.category === cat.id);
              const eqId = build.equippedSlots[cat.id] || '';
              const ma = options.find(m => m.id === eqId) || null;
              const lv = ma ? (build.learnedLevels[ma.id] || 0) : 0;
              const resolved = snap.resolvedSlots[cat.id];
              const diag = ma ? Core.diagnoseMartialCap({
                martialArt: ma,
                currentLevel: lv,
                playerLevel: build.playerLevel,
                foundationLevels: build.foundationLevels,
                unlockedBookIds: build.unlockedBooks?.[ma.id] || [],
                masterTeachCap: build.masterTeachCap,
                potentialBalance: build.potentialBalance
              }) : null;
              return `
                <div style="border:1px solid #242933;border-radius:8px;padding:9px 10px;background:#11141a;display:flex;flex-direction:column;gap:7px">
                  <div style="display:grid;grid-template-columns:64px 1.6fr 90px auto;gap:8px;align-items:center">
                    <span class="ma-badge info" style="text-align:center">${esc(cat.label)}</span>
                    <button type="button" class="mp-trigger ${ma ? '' : 'is-empty'}" data-pick-sb-slot="${cat.id}" title="点击打开${esc(cat.label)}武学卡片图鉴">
                      <span class="mp-trigger-main">
                        <span class="mp-trigger-label">${esc(ma ? ma.name : `不激发（${cat.id === 'special' ? '无回落' : '回落根基'}）`)}</span>
                        ${ma ? `<span class="mp-trigger-sub">${esc(Core.SECT_MAP[ma.sectId]?.name.replace(' / 无门派', '') || '')} · ${esc(Core.TIER_MAP[ma.tier]?.short || '')}</span>` : ''}
                      </span>
                      <span class="mp-trigger-arrow">▾</span>
                    </button>
                    <input type="number" min="0" max="1000" class="ma-input" data-sb-ma-lv="${esc(eqId)}" value="${lv}" ${!ma ? 'disabled' : ''} title="当前已学等级">
                    <div style="display:flex;gap:4px">
                      <button type="button" class="ma-btn sm" data-sb-upgrade="${esc(eqId)}:10" ${!ma ? 'disabled' : ''}>+10级</button>
                      <button type="button" class="ma-btn sm" data-sb-upgrade="${esc(eqId)}:max" ${!ma ? 'disabled' : ''}>升至上限</button>
                    </div>
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:11px">
                    <span style="color:#cbd5e1">实际生效：<strong>${esc(resolved.name)}</strong> (Lv.${resolved.level})</span>
                    ${resolved.sectMultiplier < 1 ? `<span class="ma-badge warn">离派 75%</span>` : `<span class="ma-badge ok">100%</span>`}
                    ${resolved.fallbackReason ? `<span class="ma-badge err">${esc(resolved.fallbackReason)}</span>` : ''}
                  </div>
                  ${diag ? `
                    <div class="ma-hint">
                      常规上限 <strong>${diag.normalCap}</strong>（人物×10=${diag.levelCap} / 根基=${diag.rootCap} / 秘籍=${diag.manualCap}）｜ 师傅上限 <strong>${diag.teacherCap}</strong> ｜ 升下级耗潜能 <strong>${Core.formatLargeNumber(diag.nextLevelCost)}</strong>
                      ${diag.bottlenecks.length ? `<div style="margin-top:3px;color:#fcd34d">卡点：${diag.bottlenecks.map(x => esc(x.label)).join('；')}</div>` : ''}
                    </div>
                  ` : ''}
                  ${ma && ma.manuals.length ? `
                    <div class="ma-pills">
                      <span class="ma-hint" style="margin-right:4px">已读秘籍：</span>
                      ${ma.manuals.map(bk => {
                        const on = (build.unlockedBooks?.[ma.id] || []).includes(bk.id);
                        return `<button type="button" class="ma-pill ${on ? 'active' : ''}" data-sb-toggle-book="${esc(ma.id)}:${esc(bk.id)}">${esc(bk.name)}(→${bk.openCap}级)</button>`;
                      }).join('')}
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </section>
        </div>
      </section>
    `;

    const rightHtml = `
      <section class="ma-col">
        <div class="ma-col-head">
          <h3>实时属性瀑布拆解 & 可用招式栏</h3>
          <span class="ma-hint">拆分双等级 · 单次衰减 · 透明无黑盒</span>
        </div>
        <div class="ma-col-body" data-scroll-key="ma-sb-right">
          <!-- 11 项衍生属性瀑布 -->
          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">11 项衍生属性推导明细</span>
              <span class="ma-hint">力${snap.finalNative.force} / 气${snap.finalNative.qi} / 根${snap.finalNative.bone} / 身${snap.finalNative.dex}</span>
            </div>
            <div class="ma-g2">
              ${Object.entries(snap.waterfall).map(([k, w]) => `
                <div class="ma-stat-row">
                  <div class="ma-stat-top">
                    <span style="font-size:12px;color:#cbd5e1;font-weight:500">${esc(w.label)}</span>
                    <span class="ma-stat-val">${w.finalValue}</span>
                  </div>
                  <div class="ma-stat-formula">
                    核(${w.base}${w.martialTerms.map(t => ` + ${t.coeff}×${t.level}/100${t.mult < 1 ? '×75%' : ''}`).join('')}=${w.martialCore})
                    × 乘区(${w.growthMult})
                    ${w.passiveLayer ? ` + 被动(${w.passiveLayer})` : ''}
                    ${w.extraFlat ? ` + 等级固定(${w.extraFlat})` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- 战斗修正与常驻光环 -->
          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">武学战斗修正 & 开战常驻光环</span>
            </div>
            <div class="ma-pills">
              ${Object.entries(snap.combatModifiers).filter(([, v]) => Math.abs(v) > 1e-6).map(([k, v]) => {
                const label = BuffCore?.COMBAT_MOD_TARGET_MAP?.[k]?.label || k;
                return `<span class="ma-badge info">${esc(label)} ${v >= 0 ? '+' : ''}${(v * 100).toFixed(1)}%</span>`;
              }).join('') || `<span class="ma-hint">当前激发武学无额外常驻战斗修正</span>`}
            </div>
            ${snap.passiveAuraBuffIds.length ? `
              <div class="ma-pills">
                <span class="ma-hint">开战光环：</span>
                ${snap.passiveAuraBuffIds.map(a => `<span class="ma-badge ok">${esc(a.buffId)} (${Math.round(a.sectMultiplier * 100)}%)</span>`).join('')}
              </div>
            ` : ''}
          </section>

          <!-- 16 格招式栏预览 -->
          <section class="ma-card">
            <div class="ma-card-head">
              <span class="ma-card-title">当前可用招式预览（仿移动端 4×4 = 16 格技能位）</span>
              <span class="ma-hint">已解锁 ${snap.unlockedMoves.filter(m => m.unlocked).length} / ${snap.unlockedMoves.length} 招</span>
            </div>
            <div class="ma-skill-grid">
              ${Array.from({ length: 16 }, (_, idx) => {
                const entry = snap.unlockedMoves[idx];
                if (!entry) return `<div class="ma-skill-slot empty">空位 ${idx + 1}</div>`;
                const mv = entry.move;
                return `
                  <div class="ma-skill-slot ${entry.unlocked ? '' : 'locked'}" title="${esc(entry.lockReason || mv.description)}">
                    <div class="ma-skill-slot-name">${esc(mv.name)}</div>
                    <div class="ma-skill-slot-meta">${esc(entry.martialArtName)}</div>
                    <div class="ma-skill-slot-meta" style="color:${entry.unlocked ? '#93c5fd' : '#fca5a5'}">
                      ${entry.unlocked ? `${entry.evaluated.power}× · CD${mv.cooldown}s · ${mv.mpCost}内` : esc(entry.lockReason)}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        </div>
      </section>
    `;

    return `<div class="ma-grid-2col">${leftHtml}${rightHtml}</div>`;
  }

  // =========================================================================
  // VIEW 3: 潜能消耗 & 养成周期分析器
  // =========================================================================
  function renderPotentialView() {
    const rangeCost = Core.potentialCostRange(calcTier, calcFrom, calcTo);
    const totalRoots = potPlan.rootsCount * Core.potentialTotalToLevel('entry', potPlan.rootsTargetLv);
    const totalMaster = potPlan.masterCount * Core.potentialTotalToLevel('master', potPlan.masterTargetLv);
    const totalSuperior = potPlan.superiorCount * Core.potentialTotalToLevel('superior', potPlan.superiorTargetLv);
    const grandTotal = totalRoots + totalMaster + totalSuperior + potPlan.entryAdvancedBudget;
    const post100Need = Math.max(0, grandTotal - 6000000000); // 100级累计标尺 60亿
    const dailyEqHours = potPlan.dailyManualHours + potPlan.dailyIdleHours * potPlan.idlePartyRatio;
    const dailyPot = dailyEqHours * potPlan.endgameManualPerHour;
    const daysAfter100 = dailyPot > 0 ? Math.ceil(post100Need / dailyPot) : 0;

    return `
      <div class="ma-col" style="width:100%">
        <div class="ma-col-body" data-scroll-key="ma-pot" style="max-width:1280px;margin:0 auto;width:100%;box-sizing:border-box">
          <div class="ma-g2">
            <!-- 区间计算器 -->
            <section class="ma-card">
              <div class="ma-card-head">
                <span class="ma-card-title">单门武学区间潜能精确计算器（逐级求和、无折扣）</span>
              </div>
              <div class="ma-g3">
                <div class="ma-field">
                  <label>品阶曲线</label>
                  <select class="ma-select" id="pot-calc-tier">
                    ${Core.TIERS.map(t => `<option value="${t.id}" ${calcTier === t.id ? 'selected' : ''}>${esc(t.label)} (${t.baseCost} / ${(t.rate * 100).toFixed(1)}%)</option>`).join('')}
                  </select>
                </div>
                <div class="ma-field"><label>起始等级</label><input type="number" min="0" max="999" class="ma-input" id="pot-calc-from" value="${calcFrom}"></div>
                <div class="ma-field"><label>目标等级</label><input type="number" min="1" max="1000" class="ma-input" id="pot-calc-to" value="${calcTo}"></div>
              </div>
              <div style="padding:10px 12px;border-radius:8px;background:#101319;border:1px solid #242933;display:flex;justify-content:space-between;align-items:center">
                <span class="ma-hint">从 ${calcFrom} 级升至 ${calcTo} 级总消耗（${Math.max(0, calcTo - calcFrom)} 级）</span>
                <strong style="font-size:18px;color:#fbbf24">${Core.formatLargeNumber(rangeCost)} <span style="font-size:11px;color:#94a3b8">(${rangeCost.toLocaleString('zh-CN')})</span></strong>
              </div>
              <table class="ma-table">
                <thead><tr><th>目标等级</th><th class="num">根基/入门</th><th class="num">进阶</th><th class="num">上乘</th><th class="num">镇派</th></tr></thead>
                <tbody>
                  ${[100, 300, 500, 700, 900, 1000].map(lv => `
                    <tr>
                      <td>0 → ${lv} 级</td>
                      ${Core.TIERS.map(t => `<td class="num">${Core.formatLargeNumber(Core.potentialTotalToLevel(t.id, lv))}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </section>

            <!-- 全周期养成模拟 -->
            <section class="ma-card">
              <div class="ma-card-head">
                <span class="ma-card-title">长线培养路线模拟（对照《16-成长资源》标尺）</span>
              </div>
              <div class="ma-g3">
                <div class="ma-field"><label>主修根基数 / 目标级</label><div style="display:flex;gap:4px"><input type="number" min="0" max="10" class="ma-input" data-pot-key="rootsCount" value="${potPlan.rootsCount}"><input type="number" min="0" max="1000" class="ma-input" data-pot-key="rootsTargetLv" value="${potPlan.rootsTargetLv}"></div></div>
                <div class="ma-field"><label>镇派门数 / 目标级</label><div style="display:flex;gap:4px"><input type="number" min="0" max="4" class="ma-input" data-pot-key="masterCount" value="${potPlan.masterCount}"><input type="number" min="0" max="1000" class="ma-input" data-pot-key="masterTargetLv" value="${potPlan.masterTargetLv}"></div></div>
                <div class="ma-field"><label>上乘门数 / 目标级</label><div style="display:flex;gap:4px"><input type="number" min="0" max="4" class="ma-input" data-pot-key="superiorCount" value="${potPlan.superiorCount}"><input type="number" min="0" max="1000" class="ma-input" data-pot-key="superiorTargetLv" value="${potPlan.superiorTargetLv}"></div></div>
              </div>
              <div class="ma-g3">
                <div class="ma-field"><label>每日手动小时</label><input type="number" step="0.5" min="0" class="ma-input" data-pot-key="dailyManualHours" value="${potPlan.dailyManualHours}"></div>
                <div class="ma-field"><label>每日潜能挂机小时</label><input type="number" step="1" min="0" max="24" class="ma-input" data-pot-key="dailyIdleHours" value="${potPlan.dailyIdleHours}"></div>
                <div class="ma-field"><label>挂机等效手动比(0.25~0.36)</label><input type="number" step="0.01" min="0.1" max="1" class="ma-input" data-pot-key="idlePartyRatio" value="${potPlan.idlePartyRatio}"></div>
              </div>
              <div style="padding:12px;border-radius:8px;background:#101319;border:1px solid #242933;display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
                <div><div class="ma-hint">方案总潜能需求</div><strong style="font-size:16px;color:#f8fafc">${Core.formatLargeNumber(grandTotal)}</strong></div>
                <div><div class="ma-hint">100级后缺口（扣60亿标尺）</div><strong style="font-size:16px;color:#38bdf8">${Core.formatLargeNumber(post100Need)}</strong></div>
                <div><div class="ma-hint">满级后预计养成</div><strong style="font-size:16px;color:#34d399">${daysAfter100} 天（约 ${(daysAfter100 / 30).toFixed(1)} 月）</strong></div>
              </div>
              <table class="ma-table">
                <thead><tr><th>人物阶段</th><th class="num">武学上限</th><th class="num">累计潜能中位标尺</th><th class="num">手动效率/小时</th></tr></thead>
                <tbody>
                  ${Core.POTENTIAL_STAGE_BENCHMARKS.map(s => `
                    <tr>
                      <td>${esc(s.stage)} (Lv.${s.playerLevel})</td>
                      <td class="num">${s.martialCap} 级</td>
                      <td class="num">${Core.formatLargeNumber(s.medianTotal)}</td>
                      <td class="num">${Core.formatLargeNumber(s.manualPerHour)}/h</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </section>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // VIEW 4: 全局体检 & TOML 导出预览
  // =========================================================================
  function renderAuditView() {
    const buffSys = { buffs: getBuffCatalog() };
    const pdLib = window.__mudPaperdollLibrary?.peek?.() || null;
    const maIssues = Core.validateMartialSystem(data, buffSys, pdLib);
    const bfIssues = BuffCore ? BuffCore.validateBuffSystem(buffSys) : [];
    const tomlText = Core.exportMartialTomlPreview(data, buffSys);

    return `
      <div class="ma-col" style="width:100%">
        <div class="ma-col-body" data-scroll-key="ma-audit" style="max-width:1280px;margin:0 auto;width:100%;box-sizing:border-box">
          <div class="ma-g2">
            <section class="ma-card">
              <div class="ma-card-head">
                <span class="ma-card-title">跨系统健康体检（武学 ${maIssues.length} 项 · Buff ${bfIssues.length} 项）</span>
              </div>
              ${(!maIssues.length && !bfIssues.length)
                ? `<div class="buff-issue ok">全部十门根基、普通武学、秘籍、招式、状态 Buff 及纸娃娃引用校验全部通过，零告警。</div>`
                : [...maIssues.map(i => ({ ...i, scope: '武学' })), ...bfIssues.map(i => ({ ...i, scope: 'Buff' }))].map(i => `
                  <div class="buff-issue ${i.level}">[${i.scope}] ${esc(i.message)}</div>
                `).join('')}
            </section>
            <section class="ma-card">
              <div class="ma-card-head">
                <span class="ma-card-title">TOML 配置草案预览（对接服务端 data/*.toml）</span>
                <button type="button" class="ma-btn primary sm" data-copy-toml="1">复制 TOML</button>
              </div>
              <pre class="ma-pre" id="ma-toml-preview">${esc(tomlText)}</pre>
            </section>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // Import Sandbox Build -> Combat Simulator (One Click!)
  // =========================================================================
  function importBuildToCombatSimulator(goToCombat = false) {
    const build = activeBuild();
    const formulaParams = window.__mudFormulaStore?.peek?.()?.params || {};
    const snap = Core.deriveCharacterSnapshot({ martialSystem: data, build, formulaParams });
    const unitPatch = Core.compileBuildToCombatUnitPatch(snap);
    const weaponKey = snap.primaryWeaponKey || 'fist';
    const weaponPreset = window.MudCombatEngine?.WEAPON_PRESETS?.[weaponKey] || { name: snap.primaryWeaponCat, interval: 2.2, range: 2, breakLayers: 0 };

    const combatStore = window.__mudCombatStore;
    if (!combatStore?.get || !combatStore?.save) {
      showToast('未检测到战斗模拟存储接口');
      return;
    }
    const cs = combatStore.get();
    const sc = cs?.scenarios?.find(s => s.id === cs.activeScenarioId) || cs?.scenarios?.[0];
    if (!sc) {
      showToast('当前没有可用的战斗方案');
      return;
    }

    const existingIdx = (sc.units || []).findIndex(u => u.martialBuildId === build.id);
    const mainHand = {
      enabled: true,
      weaponType: weaponKey,
      name: `${snap.primaryWeaponCat}（武学沙盒）`,
      interval: weaponPreset.interval,
      range: weaponPreset.range,
      breakLayers: weaponPreset.breakLayers,
      power: 1,
      externalRatio: 100,
      internalRatio: 0,
      area: 'single',
      targetCount: 1,
      secondaryMultiplier: 0.7,
      canCrit: true,
      canParry: true
    };

    if (existingIdx >= 0) {
      sc.units[existingIdx] = {
        ...sc.units[existingIdx],
        ...unitPatch,
        mainHand,
        name: sc.units[existingIdx].isSelf ? '自己' : unitPatch.name
      };
    } else {
      const occupied = new Set((sc.units || []).filter(u => u.team === 'ally').map(u => u.position));
      const allPos = window.MudCombatEngine?.POSITION_PRIORITY || ['front_center', 'front_left', 'front_right', 'middle_center', 'middle_left', 'middle_right', 'back_center', 'back_left', 'back_right'];
      const freePos = allPos.find(p => !occupied.has(p));
      if (!freePos || (sc.units || []).filter(u => u.team === 'ally').length >= 5) {
        // 优先更新“自己”单位以便直接试打
        const selfIdx = (sc.units || []).findIndex(u => u.isSelf || u.team === 'ally');
        if (selfIdx >= 0) {
          sc.units[selfIdx] = { ...sc.units[selfIdx], ...unitPatch, mainHand, name: sc.units[selfIdx].isSelf ? '自己' : unitPatch.name };
        }
      } else {
        sc.units.push({
          id: `ally_ma_${Date.now().toString(36)}`,
          team: 'ally',
          isSelf: false,
          type: 'player',
          position: freePos,
          mainHand,
          offHand: { enabled: false, weaponType: 'fist' },
          ...unitPatch
        });
      }
    }
    combatStore.save(cs);
    window.dispatchEvent(new CustomEvent('mud-planning-loaded', { detail: { source: 'martial-simulator', combatSimulation: cs } }));
    if (goToCombat === true) {
      window.__mudSwitchPage?.('combat');
      return;
    }
    showToast(`已将「${build.name}」（${unitPatch.actions.length} 个已解锁招式）写入战斗模拟！`, {
      label: '前往战斗模拟 →',
      onClick: () => window.__mudSwitchPage?.('combat')
    });
  }

  function render(options = {}) {
    const scrollSnap = captureScrollState();
    const contentHtml = subTab === 'catalog'
      ? renderCatalogView()
      : subTab === 'sandbox'
        ? renderSandboxView()
        : subTab === 'potential'
          ? renderPotentialView()
          : renderAuditView();

    root.innerHTML = `
      <div class="ma-shell">
        <div class="ma-subnav">
          <div class="ma-subnav-tabs">
            ${[
              ['catalog', '武学图鉴 & 招式编辑'],
              ['sandbox', '角色修炼 & 激发沙盒'],
              ['potential', '潜能曲线 & 养成周期'],
              ['audit', '全局体检 & TOML 导出']
            ].map(([id, label]) => `
              <button type="button" class="ma-subtab ${subTab === id ? 'active' : ''}" data-ma-subtab="${id}">${label}</button>
            `).join('')}
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            ${toastMsg ? `<span class="ma-toast"><span>${esc(toastMsg)}</span>${toastAction ? `<button type="button" class="ma-btn emerald sm" data-ma-toast-action="1">${esc(toastAction.label)}</button>` : ''}</span>` : ''}
            <span class="ma-hint">十门根基（含基础枪法 · 距2破1）｜ 叛门单次 75% ｜ 命中/会心/招架拆分双等级</span>
          </div>
        </div>
        <div class="ma-workspace">${contentHtml}</div>
      </div>
    `;
    restoreScrollState(scrollSnap, options.resetEditorScroll ? ['ma-center', 'ma-right'] : []);
    bindEvents();
  }

  function bindMartialListSelection() {
    root.querySelectorAll('[data-select-ma]').forEach(el => {
      el.addEventListener('click', () => {
        selectionMode = 'martial';
        data.activeMartialId = el.dataset.selectMa;
        persist();
        render({ resetEditorScroll: true });
      });
    });
  }

  function updateMartialListOnly() {
    const listEl = root.querySelector('[data-scroll-key="ma-list"]');
    if (!listEl) return;
    listEl.innerHTML = renderMartialListItemsHtml(activeMartial());
    bindMartialListSelection();
  }

  function bindEvents() {
    root.querySelector('[data-ma-toast-action]')?.addEventListener('click', () => {
      const fn = toastAction?.onClick;
      toastMsg = '';
      toastAction = null;
      if (typeof fn === 'function') fn();
    });
    root.querySelectorAll('[data-ma-subtab]').forEach(btn => {
      btn.addEventListener('click', () => { subTab = btn.dataset.maSubtab; render({ resetEditorScroll: true }); });
    });

    // Catalog filters
    root.querySelector('[data-open-foundations]')?.addEventListener('click', () => {
      selectionMode = 'foundations';
      render({ resetEditorScroll: true });
    });
    const searchInput = root.querySelector('#ma-search-input');
    if (searchInput) {
      searchInput.addEventListener('compositionstart', () => { searchComposing = true; });
      searchInput.addEventListener('compositionend', e => {
        searchComposing = false;
        search = e.target.value;
        updateMartialListOnly();
      });
      searchInput.addEventListener('input', e => {
        search = e.target.value;
        if (!searchComposing) updateMartialListOnly();
      });
    }
    root.querySelector('#ma-sect-filter')?.addEventListener('change', e => { sectFilter = e.target.value; updateMartialListOnly(); });
    root.querySelector('#ma-tier-filter')?.addEventListener('change', e => { tierFilter = e.target.value; updateMartialListOnly(); });
    root.querySelectorAll('[data-cat-filter]').forEach(btn => {
      btn.addEventListener('click', () => { categoryFilter = btn.dataset.catFilter; render(); });
    });
    bindMartialListSelection();

    // Section quick jump bar
    root.querySelectorAll('[data-ma-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const container = root.querySelector('[data-scroll-key="ma-center"]');
        const target = root.querySelector(`#${CSS.escape(btn.dataset.maJump)}`);
        if (container && target) {
          container.scrollTo({ top: Math.max(0, target.offsetTop - container.offsetTop - 10), behavior: 'smooth' });
        }
      });
    });

    // Move card collapse/expand
    root.querySelectorAll('[data-toggle-move]').forEach(head => {
      head.addEventListener('click', e => {
        if (e.target.closest('[data-no-toggle]')) return;
        const key = head.dataset.toggleMove;
        const card = head.closest('[data-move-card]');
        if (!key || !card) return;
        if (collapsedMoves.has(key)) {
          collapsedMoves.delete(key);
          card.classList.remove('collapsed');
        } else {
          collapsedMoves.add(key);
          card.classList.add('collapsed');
        }
      });
    });
    root.querySelectorAll('[data-moves-fold]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const collapse = btn.dataset.movesFold === 'collapse';
        for (const mv of (cur.moves || [])) {
          const k = `${cur.id}:${mv.id}`;
          if (collapse) collapsedMoves.add(k);
          else collapsedMoves.delete(k);
        }
        render();
      });
    });
    root.querySelectorAll('[data-goto-buffs]').forEach(btn => {
      btn.addEventListener('click', () => {
        const buffId = btn.dataset.gotoBuffs;
        if (buffId && typeof window.__mudOpenBuffById === 'function') window.__mudOpenBuffById(buffId);
        else window.__mudSwitchPage?.('buffs');
      });
    });

    // Foundations & Rating Baseline editing
    root.querySelectorAll('[data-found-idx]').forEach(inp => {
      inp.addEventListener('change', () => {
        const f = data.foundations[Number(inp.dataset.foundIdx)];
        if (!f) return;
        f.coeffs[inp.dataset.foundCoeff] = Number(inp.value) || 0;
        persist();
      });
    });
    root.querySelectorAll('[data-rb-slot]').forEach(inp => {
      inp.addEventListener('change', () => {
        const slot = inp.dataset.rbSlot;
        const key = inp.dataset.rbKey;
        if (!data.ratingBaselineCoeffs[slot]) data.ratingBaselineCoeffs[slot] = {};
        data.ratingBaselineCoeffs[slot][key] = Number(inp.value) || 0;
        persist();
      });
    });

    // Martial Art CRUD
    root.querySelector('[data-ma-action="create"]')?.addEventListener('click', () => {
      const next = Core.createDefaultMartialArt({ name: `新武学 ${data.martialArts.length + 1}` });
      data.martialArts.unshift(next);
      data.activeMartialId = next.id;
      selectionMode = 'martial';
      persist();
      render();
    });
    root.querySelector('[data-ma-action="duplicate"]')?.addEventListener('click', () => {
      const cur = activeMartial(); if (!cur) return;
      const copy = Core.createDefaultMartialArt({ ...Core.clone(cur), id: `${cur.id}_copy_${Date.now().toString(36).slice(-3)}`, name: `${cur.name} 副本` });
      data.martialArts.unshift(copy);
      data.activeMartialId = copy.id;
      persist();
      render();
    });
    root.querySelector('[data-ma-action="delete"]')?.addEventListener('click', () => {
      const cur = activeMartial(); if (!cur) return;
      if (!window.confirm(`确认删除武学「${cur.name}」吗？`)) return;
      data.martialArts = data.martialArts.filter(m => m.id !== cur.id);
      data.activeMartialId = data.martialArts[0]?.id || '';
      persist();
      render();
    });

    // Martial Art fields
    root.querySelectorAll('[data-ma-field]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const key = el.dataset.maField;
        cur[key] = el.value;
        if (key === 'category') {
          const legalRoot = data.foundations.find(f => f.category === cur.category);
          if (legalRoot) cur.rootId = legalRoot.id;
          cur.coeffs = Core.normalizeCoeffs(cur.coeffs, cur.category);
          if (cur.category === 'routine' && legalRoot) {
            cur.allowedWeapons = [...legalRoot.weaponCategories];
            cur.allowsUnarmed = legalRoot.allowsUnarmed;
          }
        }
        if (key === 'rootId' && cur.category === 'routine') {
          const rootDef = Core.FOUNDATION_MAP[cur.rootId];
          if (rootDef) {
            cur.allowedWeapons = [...rootDef.weaponCategories];
            cur.allowsUnarmed = rootDef.allowsUnarmed;
          }
        }
        if (key === 'id') {
          const clean = String(el.value || '').trim();
          if (clean && !data.martialArts.some(m => m !== cur && m.id === clean)) {
            cur.id = clean;
            data.activeMartialId = clean;
          }
        }
        persist();
        render();
      });
    });
    root.querySelectorAll('[data-toggle-weapon]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const w = btn.dataset.toggleWeapon;
        const set = new Set(cur.allowedWeapons || []);
        if (set.has(w)) set.delete(w); else set.add(w);
        cur.allowedWeapons = [...set];
        persist(); render();
      });
    });
    root.querySelector('[data-toggle-unarmed]')?.addEventListener('click', () => {
      const cur = activeMartial(); if (!cur) return;
      cur.allowsUnarmed = !cur.allowsUnarmed;
      persist(); render();
    });
    root.querySelectorAll('[data-toggle-roletag]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const t = btn.dataset.toggleRoletag;
        const set = new Set(cur.roleTags || []);
        if (set.has(t)) set.delete(t); else set.add(t);
        cur.roleTags = [...set];
        persist(); render();
      });
    });
    root.querySelectorAll('[data-ma-coeff]').forEach(inp => {
      inp.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        cur.coeffs[inp.dataset.maCoeff] = Number(inp.value) || 0;
        persist();
      });
    });

    // Passive attr & combat mods & auras
    root.querySelector('[data-add-passive-attr]')?.addEventListener('click', () => {
      const cur = activeMartial(); if (!cur) return;
      cur.passive.attrMods.push({ target: 'externalAttack', mode: 'flat', baseValue: 10, per100Lv: 8 });
      persist(); render();
    });
    root.querySelectorAll('[data-del-passive-attr]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        cur.passive.attrMods.splice(Number(btn.dataset.delPassiveAttr), 1);
        persist(); render();
      });
    });
    root.querySelectorAll('[data-pa-idx]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const m = cur.passive.attrMods[Number(el.dataset.paIdx)];
        if (!m) return;
        m[el.dataset.paKey] = el.type === 'number' ? Number(el.value) : el.value;
        persist();
      });
    });
    root.querySelector('[data-add-passive-cm]')?.addEventListener('click', () => {
      const cur = activeMartial(); if (!cur) return;
      cur.passive.combatMods.push({ target: 'attackSpeedBonus', baseValue: 0.05, per100Lv: 0.01, targetSkillId: '' });
      persist(); render();
    });
    root.querySelectorAll('[data-del-passive-cm]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        cur.passive.combatMods.splice(Number(btn.dataset.delPassiveCm), 1);
        persist(); render();
      });
    });
    root.querySelectorAll('[data-pcm-idx]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const m = cur.passive.combatMods[Number(el.dataset.pcmIdx)];
        if (!m) return;
        m[el.dataset.pcmKey] = el.type === 'number' ? Number(el.value) : el.value;
        persist();
      });
    });
    root.querySelectorAll('[data-toggle-aura]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const id = btn.dataset.toggleAura;
        const set = new Set(cur.passive.auraBuffIds || []);
        if (set.has(id)) set.delete(id); else set.add(id);
        cur.passive.auraBuffIds = [...set];
        persist(); render();
      });
    });

    // Moves CRUD & fields
    root.querySelector('[data-add-move]')?.addEventListener('click', () => {
      const cur = activeMartial(); if (!cur) return;
      cur.moves.push(Core.createDefaultMove({ name: `${cur.name}·第${cur.moves.length + 1}式`, unlockLevel: Math.max(1, cur.moves.length * 60 + 10) }));
      persist(); render();
    });
    root.querySelectorAll('[data-dup-move]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const src = cur.moves[Number(btn.dataset.dupMove)]; if (!src) return;
        cur.moves.push(Core.createDefaultMove({ ...Core.clone(src), id: '', name: `${src.name} 副本` }));
        persist(); render();
      });
    });
    root.querySelectorAll('[data-del-move]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        cur.moves.splice(Number(btn.dataset.delMove), 1);
        persist(); render();
      });
    });
    root.querySelectorAll('[data-mv-idx][data-mv-key]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(el.dataset.mvIdx)]; if (!mv) return;
        const k = el.dataset.mvKey;
        if (k === 'specialRequired') mv.specialUnlock.required = el.checked;
        else if (el.type === 'checkbox') mv[k] = el.checked;
        else if (el.type === 'number') mv[k] = Number(el.value);
        else mv[k] = el.value;
        persist(); render();
      });
    });
    root.querySelectorAll('[data-add-mv-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(btn.dataset.addMvStatus)]; if (!mv) return;
        const firstBuff = getBuffCatalog()[0]?.id || 'status_poison';
        mv.statusApplications.push({ buffId: firstBuff, target: mv.kind === 'damage' ? 'target' : 'self', chance: 1, stacks: 1, durationOverride: 0, requireHit: true });
        persist(); render();
      });
    });
    root.querySelectorAll('[data-del-mv-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const [mIdx, sIdx] = btn.dataset.delMvStatus.split(':').map(Number);
        cur.moves[mIdx]?.statusApplications?.splice(sIdx, 1);
        persist(); render();
      });
    });
    // Modal Gallery Pickers (Buff / Paperdoll PRO / SVG Effect / Martial Art)
    root.querySelector('[data-pick-aura-buffs]')?.addEventListener('click', () => {
      const cur = activeMartial(); if (!cur) return;
      window.MudMartialPickers?.openBuffPicker({
        buffs: getBuffCatalog(),
        selectedIds: cur.passive?.auraBuffIds || [],
        multiple: true,
        title: `选择开战常驻光环 / 护体状态 · ${cur.name}`,
        onOpenBuffLibrary: () => window.__mudSwitchPage?.('buffs'),
        onConfirmMulti: ids => {
          cur.passive.auraBuffIds = ids;
          persist(); render();
        }
      });
    });
    root.querySelectorAll('[data-remove-aura]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const bid = btn.dataset.removeAura;
        cur.passive.auraBuffIds = (cur.passive.auraBuffIds || []).filter(id => id !== bid);
        persist(); render();
      });
    });
    root.querySelectorAll('[data-pick-mv-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const [mIdx, sIdx] = btn.dataset.pickMvStatus.split(':').map(Number);
        const mv = cur.moves[mIdx];
        const app = mv?.statusApplications?.[sIdx];
        if (!app) return;
        window.MudMartialPickers?.openBuffPicker({
          buffs: getBuffCatalog(),
          selectedId: app.buffId || '',
          multiple: false,
          title: `选择挂接状态 Buff · ${mv.name}`,
          onOpenBuffLibrary: () => window.__mudSwitchPage?.('buffs'),
          onSelect: id => {
            if (!id) return;
            app.buffId = id;
            persist(); render();
          }
        });
      });
    });
    root.querySelectorAll('[data-pick-mv-mark]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(btn.dataset.pickMvMark)];
        if (!mv) return;
        window.MudMartialPickers?.openBuffPicker({
          buffs: getBuffCatalog(),
          selectedId: mv.markSynergy?.buffId || '',
          multiple: false,
          defaultTag: 'mark',
          allowEmpty: true,
          emptyLabel: '不绑定印记',
          title: `选择印记联动状态 · ${mv.name}`,
          subtitle: '已默认筛出带「标记」标签的状态，可随时切回「全部标签」',
          onOpenBuffLibrary: () => window.__mudSwitchPage?.('buffs'),
          onSelect: id => {
            mv.markSynergy.buffId = id || '';
            persist(); render();
          }
        });
      });
    });
    root.querySelectorAll('[data-pick-mv-svg]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(btn.dataset.pickMvSvg)];
        if (!mv) return;
        window.MudMartialPickers?.openSvgEffectPicker({
          presets: window.MudCombatEngine?.MARTIAL_LIBRARY || [],
          selectedId: mv.presentation?.svgPresetId || 'martial-custom',
          title: `选择 SVG 武学特效预设 · ${mv.name}`,
          onSelect: id => {
            mv.presentation.svgPresetId = id || 'martial-custom';
            persist(); render();
          }
        });
      });
    });
    root.querySelectorAll('[data-pick-mv-pd]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const [mIdxStr, fieldKey, role] = btn.dataset.pickMvPd.split(':');
        const mv = cur.moves[Number(mIdxStr)];
        if (!mv) return;
        const roleTitles = {
          full: '选择招式纸娃娃 PRO 动作（完整）',
          startup: '选择招式起手动作 (startup)',
          strike: '选择招式攻击动作 (strike)',
          recovery: '选择招式收招动作 (recovery)'
        };
        const emptyLabels = {
          full: '自动按兵器匹配默认动作',
          startup: '不使用起手（自动）',
          strike: '自动按兵器匹配',
          recovery: '不使用收招（自动）'
        };
        window.MudMartialPickers?.openPaperdollActionPicker({
          role: role || 'full',
          preferredWeapons: cur.allowedWeapons || [],
          selectedId: mv.presentation?.paperdollBinding?.[fieldKey] || '',
          title: `${roleTitles[role] || '选择纸娃娃动作'} · ${mv.name}`,
          emptyLabel: emptyLabels[role] || '不指定',
          allowEmpty: true,
          onSelect: id => {
            mv.presentation.paperdollBinding[fieldKey] = id || '';
            if (fieldKey === 'clipId' && (role || 'full') === 'full' && id) {
              const nextClip = getPaperdollActiveClips().find(c => c.id === id) || null;
              const rawTl = getPaperdollRawTimeline(id);
              const markers = Core.extractClipImpactMarkers(nextClip, rawTl);
              const validIds = new Set(markers.map(m => m.id));
              (mv.segments || []).forEach(seg => {
                if (seg.markerId && !validIds.has(seg.markerId)) delete seg.markerId;
              });
              const curSegCount = Array.isArray(mv.segments) && mv.segments.length ? mv.segments.length : 1;
              if (markers.length >= 2 && markers.length <= 8 && curSegCount !== markers.length) {
                mv.segments = Core.resizeMoveSegments(mv.segments, markers.length, { forceEven: true, clearMarkerIds: true });
                persist();
                showToast(`已绑定「${nextClip?.name || id}」，并自动将招式段数开放为 ${markers.length} 段（可手动调整）`);
                return;
              }
              if (markers.length === 1 && curSegCount > 1) {
                persist();
                showToast(`已绑定「${nextClip?.name || id}」（1 个攻击点），与当前 ${curSegCount} 段不一致，可点击一键对齐或手动调整`);
                return;
              }
            }
            persist(); render();
          }
        });
      });
    });
    root.querySelectorAll('[data-pick-sb-slot]').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = activeBuild();
        const slot = btn.dataset.pickSbSlot;
        const catLabel = Core.EQUIP_CATEGORY_MAP?.[slot]?.label || slot;
        window.MudMartialPickers?.openMartialPicker({
          martialArts: data.martialArts,
          category: slot,
          selectedId: b.equippedSlots[slot] || '',
          playerSectId: b.sectId,
          mainWeaponCategory: b.mainWeaponCategory,
          learnedLevels: b.learnedLevels,
          title: `选择激发${catLabel}武学`,
          emptyLabel: slot === 'special' ? '不激发（无回落）' : '不激发（空位回落根基）',
          allowEmpty: true,
          onSelect: id => {
            b.equippedSlots[slot] = id || '';
            if (id && !b.learnedLevels[id]) {
              const ma = data.martialArts.find(m => m.id === id);
              const rootLv = ma ? (b.foundationLevels[ma.rootId] || 0) : 0;
              b.learnedLevels[id] = Math.min(rootLv, b.playerLevel * 10, 100);
            }
            persist(); render();
          }
        });
      });
    });

    root.querySelectorAll('[data-st-idx]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const app = cur.moves[Number(el.dataset.mvIdx)]?.statusApplications?.[Number(el.dataset.stIdx)];
        if (!app) return;
        app[el.dataset.stKey] = el.type === 'number' ? Number(el.value) : el.value;
        persist();
      });
    });
    root.querySelectorAll('[data-ms-key]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(el.dataset.mvIdx)]; if (!mv) return;
        const k = el.dataset.msKey;
        mv.markSynergy[k] = el.type === 'checkbox' ? el.checked : (el.type === 'number' ? Number(el.value) : el.value);
        persist(); render();
      });
    });
    root.querySelectorAll('[data-disp-key]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(el.dataset.mvIdx)]; if (!mv) return;
        const k = el.dataset.dispKey;
        mv.dispel[k] = el.type === 'checkbox' ? el.checked : (el.type === 'number' ? Number(el.value) : el.value);
        persist(); render();
      });
    });
    root.querySelectorAll('[data-toggle-disp-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const [mIdx, cat] = btn.dataset.toggleDispCat.split(':');
        const mv = cur.moves[Number(mIdx)]; if (!mv) return;
        const set = new Set(mv.dispel.categories || []);
        if (set.has(cat)) set.delete(cat); else set.add(cat);
        mv.dispel.categories = [...set];
        persist(); render();
      });
    });
    root.querySelectorAll('[data-pres-key]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(el.dataset.mvIdx)]; if (!mv) return;
        mv.presentation[el.dataset.presKey] = el.value;
        persist(); render();
      });
    });
    root.querySelectorAll('[data-pd-key]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(el.dataset.mvIdx)]; if (!mv) return;
        mv.presentation.paperdollBinding[el.dataset.pdKey] = el.value;
        persist(); render();
      });
    });
    root.querySelectorAll('[data-mv-seg-count]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(el.dataset.mvSegCount)]; if (!mv) return;
        mv.segments = Core.resizeMoveSegments(mv.segments, Number(el.value));
        persist(); render();
      });
    });
    root.querySelectorAll('[data-even-mv-segs]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(btn.dataset.evenMvSegs)]; if (!mv) return;
        const existingMarkers = (mv.segments || []).map(s => s?.markerId || '');
        mv.segments = Core.buildEvenSegments(mv.segments?.length || 1, 1).map((seg, i) => ({
          ...seg,
          ...(existingMarkers[i] ? { markerId: existingMarkers[i] } : {})
        }));
        persist(); render();
      });
    });
    root.querySelectorAll('[data-sync-mv-segs]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        const [mIdxStr, countStr] = btn.dataset.syncMvSegs.split(':');
        const mv = cur.moves[Number(mIdxStr)]; if (!mv) return;
        const targetCount = Number(countStr) || 1;
        mv.segments = Core.resizeMoveSegments(mv.segments, targetCount, { forceEven: true, clearMarkerIds: true });
        persist();
        showToast(`已将「${mv.name}」段数对齐为 ${targetCount} 段并均分威力占比`);
      });
    });
    root.querySelectorAll('[data-seg-idx]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const mv = cur.moves[Number(el.dataset.mvIdx)];
        const seg = mv?.segments?.[Number(el.dataset.segIdx)];
        if (!seg) return;
        const key = el.dataset.segKey;
        if (key === 'powerRatio') {
          seg.powerRatio = Math.max(0.05, Math.round((Number(el.value) || 0.05) * 100) / 100);
        } else if (key === 'markerId') {
          if (el.value) seg.markerId = el.value;
          else delete seg.markerId;
        } else {
          seg[key] = el.value;
        }
        persist(); render();
      });
    });

    // Manuals
    root.querySelector('[data-add-manual]')?.addEventListener('click', () => {
      const cur = activeMartial(); if (!cur) return;
      const lastCap = cur.manuals.length ? cur.manuals[cur.manuals.length - 1].openCap : 0;
      const lastId = cur.manuals.length ? cur.manuals[cur.manuals.length - 1].id : '';
      cur.manuals.push({
        id: `book_${cur.id}_${cur.manuals.length + 1}`,
        name: `${cur.name}·第${cur.manuals.length + 1}卷`,
        openCap: Math.min(1000, lastCap + 200),
        prerequisiteBookId: lastId,
        costType: 'sect_contribution',
        costAmount: (cur.manuals.length + 1) * 500,
        sourceNote: ''
      });
      persist(); render();
    });
    root.querySelectorAll('[data-del-manual]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cur = activeMartial(); if (!cur) return;
        cur.manuals.splice(Number(btn.dataset.delManual), 1);
        persist(); render();
      });
    });
    root.querySelectorAll('[data-bk-idx]').forEach(el => {
      el.addEventListener('change', () => {
        const cur = activeMartial(); if (!cur) return;
        const bk = cur.manuals[Number(el.dataset.bkIdx)]; if (!bk) return;
        bk[el.dataset.bkKey] = el.type === 'number' ? Number(el.value) : el.value;
        persist();
      });
    });

    // Sandbox events
    root.querySelector('#sb-build-select')?.addEventListener('change', e => {
      data.activeBuildId = e.target.value; persist(); render();
    });
    root.querySelector('[data-sb-action="new"]')?.addEventListener('click', () => {
      const next = Core.createDefaultCharacterBuild({ name: `角色方案 ${data.characterBuilds.length + 1}` });
      data.characterBuilds.push(next);
      data.activeBuildId = next.id;
      persist(); render();
    });
    root.querySelector('[data-sb-action="dup"]')?.addEventListener('click', () => {
      const b = activeBuild();
      const copy = Core.createDefaultCharacterBuild({ ...Core.clone(b), id: '', name: `${b.name} 副本` });
      data.characterBuilds.push(copy);
      data.activeBuildId = copy.id;
      persist(); render();
    });
    root.querySelector('[data-sb-action="del"]')?.addEventListener('click', () => {
      const b = activeBuild();
      data.characterBuilds = data.characterBuilds.filter(x => x.id !== b.id);
      data.activeBuildId = data.characterBuilds[0]?.id || '';
      persist(); render();
    });
    root.querySelector('[data-sb-action="import-combat"]')?.addEventListener('click', () => importBuildToCombatSimulator(false));
    root.querySelector('[data-sb-action="import-and-go"]')?.addEventListener('click', () => importBuildToCombatSimulator(true));
    root.querySelector('[data-sb-action="sync-roots"]')?.addEventListener('click', () => {
      const b = activeBuild();
      const cap = Math.min(1000, b.playerLevel * 10);
      for (const f of data.foundations) b.foundationLevels[f.id] = cap;
      persist(); render();
    });
    root.querySelector('[data-sb-action="wash-stats"]')?.addEventListener('click', () => {
      const b = activeBuild();
      const pool = Core.computeFoundationFreePoints(b.foundationLevels).totalAttributePool;
      const washed = Core.washFourAttributes(pool);
      b.nativeStats = { force: washed.force, qi: washed.qi, bone: washed.bone, dex: washed.dex };
      persist(); render();
    });
    root.querySelectorAll('[data-sb-field]').forEach(el => {
      el.addEventListener('change', () => {
        const b = activeBuild();
        const k = el.dataset.sbField;
        b[k] = el.type === 'checkbox' ? el.checked : (el.type === 'number' ? Number(el.value) : el.value);
        persist(); render();
      });
    });
    root.querySelectorAll('[data-sb-root]').forEach(inp => {
      inp.addEventListener('change', () => {
        const b = activeBuild();
        b.foundationLevels[inp.dataset.sbRoot] = Math.max(0, Math.min(1000, Math.round(Number(inp.value) || 0)));
        persist(); render();
      });
    });
    root.querySelectorAll('[data-sb-stat]').forEach(inp => {
      inp.addEventListener('change', () => {
        const b = activeBuild();
        const k = inp.dataset.sbStat;
        const pool = Core.computeFoundationFreePoints(b.foundationLevels).totalAttributePool;
        const others = ['force', 'qi', 'bone', 'dex'].filter(x => x !== k).reduce((s, x) => s + b.nativeStats[x], 0);
        b.nativeStats[k] = Math.max(13, Math.min(pool - others, Math.round(Number(inp.value) || 13)));
        persist(); render();
      });
    });
    root.querySelectorAll('[data-sb-slot]').forEach(sel => {
      sel.addEventListener('change', () => {
        const b = activeBuild();
        const slot = sel.dataset.sbSlot;
        b.equippedSlots[slot] = sel.value;
        if (sel.value && !b.learnedLevels[sel.value]) {
          const ma = data.martialArts.find(m => m.id === sel.value);
          const rootLv = ma ? (b.foundationLevels[ma.rootId] || 0) : 0;
          b.learnedLevels[sel.value] = Math.min(rootLv, b.playerLevel * 10, 100);
        }
        persist(); render();
      });
    });
    root.querySelectorAll('[data-sb-ma-lv]').forEach(inp => {
      inp.addEventListener('change', () => {
        const b = activeBuild();
        const id = inp.dataset.sbMaLv; if (!id) return;
        b.learnedLevels[id] = Math.max(0, Math.min(1000, Math.round(Number(inp.value) || 0)));
        persist(); render();
      });
    });
    root.querySelectorAll('[data-sb-upgrade]').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = activeBuild();
        const [id, step] = btn.dataset.sbUpgrade.split(':');
        const ma = data.martialArts.find(m => m.id === id);
        if (!ma) return;
        const curLv = b.learnedLevels[id] || 0;
        const diag = Core.diagnoseMartialCap({
          martialArt: ma, currentLevel: curLv, playerLevel: b.playerLevel,
          foundationLevels: b.foundationLevels, unlockedBookIds: b.unlockedBooks?.[id] || [],
          masterTeachCap: b.masterTeachCap, potentialBalance: b.potentialBalance
        });
        const target = step === 'max' ? diag.normalCap : Math.min(diag.normalCap, curLv + Number(step));
        if (target <= curLv) {
          showToast(diag.bottlenecks[0]?.label || '已达当前常规上限');
          return;
        }
        const cost = Core.potentialCostRange(ma.tier, curLv, target);
        if (b.potentialBalance < cost) {
          showToast(`潜能不足：升至 ${target} 级需 ${Core.formatLargeNumber(cost)}`);
          return;
        }
        b.potentialBalance -= cost;
        b.learnedLevels[id] = target;
        persist();
        showToast(`「${ma.name}」${curLv}→${target}级，消耗潜能 ${Core.formatLargeNumber(cost)}`);
      });
    });
    root.querySelectorAll('[data-sb-toggle-book]').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = activeBuild();
        const [maId, bkId] = btn.dataset.sbToggleBook.split(':');
        if (!b.unlockedBooks[maId]) b.unlockedBooks[maId] = [];
        const set = new Set(b.unlockedBooks[maId]);
        if (set.has(bkId)) set.delete(bkId); else set.add(bkId);
        b.unlockedBooks[maId] = [...set];
        persist(); render();
      });
    });

    // Potential tab events
    root.querySelector('#pot-calc-tier')?.addEventListener('change', e => { calcTier = e.target.value; render(); });
    root.querySelector('#pot-calc-from')?.addEventListener('change', e => { calcFrom = Number(e.target.value) || 0; render(); });
    root.querySelector('#pot-calc-to')?.addEventListener('change', e => { calcTo = Number(e.target.value) || 1; render(); });
    root.querySelectorAll('[data-pot-key]').forEach(inp => {
      inp.addEventListener('change', () => { potPlan[inp.dataset.potKey] = Number(inp.value) || 0; render(); });
    });

    // Audit copy TOML
    root.querySelector('[data-copy-toml]')?.addEventListener('click', () => {
      const text = root.querySelector('#ma-toml-preview')?.textContent || '';
      navigator.clipboard?.writeText?.(text).then(() => showToast('已复制 TOML 配置草案到剪贴板')).catch(() => showToast('复制失败，请手动选中复制'));
    });
  }

  window.addEventListener('mud-planning-loaded', () => { data = loadData(); render(); });
  window.addEventListener('mud-martial-store-changed', e => {
    if (e?.detail?.source === 'martial-simulator') return;
    data = loadData();
    render();
  });
  window.addEventListener('mud-buff-store-changed', () => { render(); });
  window.addEventListener('mud-paperdoll-library-ready', () => { render(); });
  window.__mudOnMartialPageActivated = () => { data = loadData(); render(); };
  window.__mudOpenMartialById = (maId) => {
    data = loadData();
    subTab = 'catalog';
    selectionMode = 'martial';
    if (maId && data.martialArts.some(m => m.id === maId)) {
      data.activeMartialId = maId;
      persist();
    }
    window.__mudSwitchPage?.('martial');
    render({ resetEditorScroll: true });
  };

  render();
})();
