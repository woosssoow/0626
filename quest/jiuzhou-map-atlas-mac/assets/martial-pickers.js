(() => {
  'use strict';

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let activeBackdrop = null;
  let activeCleanup = null;

  function closePicker() {
    if (activeCleanup) {
      const fn = activeCleanup;
      activeCleanup = null;
      fn();
    }
    if (activeBackdrop) {
      activeBackdrop.remove();
      activeBackdrop = null;
    }
  }

  function buildSearchHaystack(parts) {
    const joined = parts.filter(Boolean).join(' ');
    let py = '';
    let ini = '';
    try {
      if (window.pinyinPro?.pinyin && joined) {
        py = window.pinyinPro.pinyin(joined, { toneType: 'none', type: 'array' }).join('');
        ini = window.pinyinPro.pinyin(joined, { toneType: 'none', pattern: 'first', type: 'array' }).join('');
      }
    } catch (_) {}
    return `${joined} ${py} ${ini}`.toLowerCase();
  }

  function matchesMultiKeyword(haystack, query) {
    const tokens = String(query || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    return tokens.every(tk => haystack.includes(tk));
  }

  function mountModal({ title, subtitle = '', onMount }) {
    closePicker();
    const backdrop = document.createElement('div');
    backdrop.className = 'mp-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', title);

    const modal = document.createElement('div');
    modal.className = 'mp-modal';
    modal.innerHTML = `
      <div class="mp-head">
        <div class="mp-title-row">
          <div style="display:flex;align-items:baseline;min-width:0">
            <strong>${esc(title)}</strong>
            ${subtitle ? `<span class="mp-title-sub">${esc(subtitle)}</span>` : ''}
          </div>
          <button type="button" class="mp-close" aria-label="关闭" title="关闭（Esc）">✕</button>
        </div>
        <div class="mp-tools" data-mp-tools></div>
      </div>
      <div class="mp-body">
        <aside class="mp-sidebar" data-mp-sidebar></aside>
        <div class="mp-grid-wrap" data-mp-grid-wrap></div>
      </div>
      <div class="mp-foot" data-mp-foot style="display:none"></div>
    `;
    backdrop.appendChild(modal);
    document.body.appendChild(backdrop);
    activeBackdrop = backdrop;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePicker();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    activeCleanup = () => window.removeEventListener('keydown', onKeyDown, true);

    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) closePicker();
    });
    modal.querySelector('.mp-close')?.addEventListener('click', closePicker);

    onMount({
      backdrop,
      modal,
      toolsEl: modal.querySelector('[data-mp-tools]'),
      sidebarEl: modal.querySelector('[data-mp-sidebar]'),
      gridWrapEl: modal.querySelector('[data-mp-grid-wrap]'),
      footEl: modal.querySelector('[data-mp-foot]')
    });
  }

  // =========================================================================
  // 1. 状态 Buff 卡片选择器（支持单选 & 多选）
  // =========================================================================
  function openBuffPicker({
    buffs = [],
    selectedId = '',
    selectedIds = [],
    multiple = false,
    title = '选择状态 Buff',
    subtitle = '',
    defaultTag = '',
    defaultGroup = 'all',
    allowEmpty = false,
    emptyLabel = '不选择',
    onSelect = null,
    onConfirmMulti = null,
    onOpenBuffLibrary = null
  } = {}) {
    const BuffCore = window.MudBuffCore;
    const list = Array.isArray(buffs) ? buffs : [];
    const groups = BuffCore?.BUFF_GROUPS || [{ id: 'common', label: '通用状态' }];
    const groupLabelMap = Object.fromEntries(groups.map(g => [g.id, g.label]));
    const hayById = new Map(list.map(b => [
      b.id,
      buildSearchHaystack([
        b.name, b.id, b.description, groupLabelMap[b.group || 'common'] || '',
        ...(b.tags || []).map(t => BuffCore?.TAG_MAP?.[t]?.label || t),
        ...(b.effects || []).map(e => BuffCore?.summarizeEffectBlock?.(e, 1, 1) || '')
      ])
    ]));

    let activeGroup = defaultGroup || 'all';
    let activePolarity = 'all';
    let activeTag = defaultTag || '';
    let query = '';
    let composing = false;
    const multiSet = new Set(Array.isArray(selectedIds) ? selectedIds : []);

    mountModal({
      title,
      subtitle: subtitle || (multiple ? '点击卡片可多选勾选，完成后点击右下角确认' : '点击卡片即可选中，支持拼音与多关键词搜索'),
      onMount({ toolsEl, sidebarEl, gridWrapEl, footEl }) {
        toolsEl.innerHTML = `
          <input type="search" class="mp-search" data-mp-search placeholder="搜索状态名、ID、效果关键词、拼音首字母…">
          <div class="mp-pill-group">
            ${[['all', '全部'], ['buff', '增益'], ['debuff', '减益'], ['neutral', '中性']].map(([id, l]) => `
              <button type="button" class="mp-pill ${activePolarity === id ? 'active' : ''}" data-mp-pol="${id}">${l}</button>
            `).join('')}
          </div>
          <select class="mp-filter-select" data-mp-tag>
            <option value="">全部标签</option>
            ${(BuffCore?.TAG_DEFS || []).map(t => `<option value="${esc(t.id)}" ${activeTag === t.id ? 'selected' : ''}>${esc(t.label)}</option>`).join('')}
          </select>
          ${allowEmpty && !multiple ? `<button type="button" class="mp-tool-btn ${!selectedId ? 'active' : ''}" data-mp-clear>${esc(emptyLabel)}</button>` : ''}
          ${typeof onOpenBuffLibrary === 'function' ? `<button type="button" class="mp-tool-btn" data-mp-goto-lib>去 Buff 库 ↗</button>` : ''}
        `;

        const renderBody = () => {
          const baseFiltered = list.filter(b => {
            if (activePolarity !== 'all' && b.polarity !== activePolarity) return false;
            if (activeTag && !(b.tags || []).includes(activeTag)) return false;
            if (!matchesMultiKeyword(hayById.get(b.id) || '', query)) return false;
            return true;
          });

          // Sidebar groups with counts
          const groupCounts = new Map();
          for (const b of baseFiltered) {
            const g = b.group || 'common';
            groupCounts.set(g, (groupCounts.get(g) || 0) + 1);
          }
          sidebarEl.innerHTML = `
            <button type="button" class="mp-side-btn ${activeGroup === 'all' ? 'active' : ''}" data-mp-group="all">
              <span>全部归属</span><span class="mp-side-count">${baseFiltered.length}</span>
            </button>
            ${groups.map(g => {
              const cnt = groupCounts.get(g.id) || 0;
              return `
                <button type="button" class="mp-side-btn ${activeGroup === g.id ? 'active' : ''}" data-mp-group="${esc(g.id)}">
                  <span>${esc(g.label)}</span><span class="mp-side-count">${cnt}</span>
                </button>
              `;
            }).join('')}
          `;
          sidebarEl.querySelectorAll('[data-mp-group]').forEach(btn => {
            btn.addEventListener('click', () => { activeGroup = btn.dataset.mpGroup; renderBody(); });
          });

          const visible = activeGroup === 'all'
            ? baseFiltered
            : baseFiltered.filter(b => (b.group || 'common') === activeGroup);

          if (!visible.length) {
            gridWrapEl.innerHTML = `<div class="mp-empty">没有符合条件的状态 Buff${activeTag ? '（可尝试切换「全部标签」）' : ''}</div>`;
          } else {
            gridWrapEl.innerHTML = `<div class="mp-grid">${visible.map(b => {
              const isSelected = multiple ? multiSet.has(b.id) : (b.id === selectedId);
              const polLabel = BuffCore?.POLARITY_MAP?.[b.polarity]?.label || b.polarity;
              const grpLabel = groupLabelMap[b.group || 'common'] || '通用';
              const durText = b.durationType === 'permanent' ? '永久' : (b.durationType === 'conditional' ? '条件' : `${b.duration}s`);
              const summary = (b.effects || []).map(e => BuffCore?.summarizeEffectBlock?.(e, 1, 1) || e.type).join(' · ') || '无效果块';
              return `
                <button type="button" class="mp-card ${isSelected ? 'selected' : ''}" data-mp-pick="${esc(b.id)}">
                  ${isSelected ? `<span class="mp-selected-tag">${multiple ? '✓ 已勾选' : '当前选中'}</span>` : ''}
                  <div class="mp-card-top">
                    <div class="mp-card-icon" style="background:${esc(b.color || '#3b82f6')}">${esc(b.badgeText || b.name.slice(0, 1))}</div>
                    <div class="mp-card-title-col">
                      <div class="mp-card-name">${esc(b.name)}</div>
                      <div class="mp-card-id">${esc(b.id)}</div>
                    </div>
                  </div>
                  <div class="mp-card-badges">
                    <span class="mp-badge ${esc(b.polarity)}">${esc(polLabel)}</span>
                    <span class="mp-badge">${esc(grpLabel)}</span>
                    <span class="mp-badge">${durText} · ${b.maxStacks}层</span>
                    ${b.periodic ? `<span class="mp-badge info">每${b.tickInterval}s跳</span>` : ''}
                  </div>
                  <div class="mp-card-summary">${esc(summary)}</div>
                </button>
              `;
            }).join('')}</div>`;

            gridWrapEl.querySelectorAll('[data-mp-pick]').forEach(card => {
              card.addEventListener('click', () => {
                const id = card.dataset.mpPick;
                if (multiple) {
                  if (multiSet.has(id)) multiSet.delete(id);
                  else multiSet.add(id);
                  renderBody();
                  renderFoot();
                } else {
                  closePicker();
                  onSelect?.(id);
                }
              });
            });
          }
        };

        const renderFoot = () => {
          if (!multiple) return;
          footEl.style.display = 'flex';
          footEl.innerHTML = `
            <span class="mp-foot-hint">已勾选 <strong>${multiSet.size}</strong> 个常驻光环 / 护体状态</span>
            <div style="display:flex;gap:8px">
              <button type="button" class="mp-tool-btn" data-mp-multi-clear>清空已选</button>
              <button type="button" class="mp-tool-btn primary" data-mp-multi-ok>确认选择 (${multiSet.size})</button>
            </div>
          `;
          footEl.querySelector('[data-mp-multi-clear]')?.addEventListener('click', () => {
            multiSet.clear();
            renderBody();
            renderFoot();
          });
          footEl.querySelector('[data-mp-multi-ok]')?.addEventListener('click', () => {
            const ids = [...multiSet];
            closePicker();
            onConfirmMulti?.(ids);
          });
        };

        const searchEl = toolsEl.querySelector('[data-mp-search]');
        searchEl?.addEventListener('compositionstart', () => { composing = true; });
        searchEl?.addEventListener('compositionend', e => { composing = false; query = e.target.value; renderBody(); });
        searchEl?.addEventListener('input', e => { query = e.target.value; if (!composing) renderBody(); });
        toolsEl.querySelectorAll('[data-mp-pol]').forEach(btn => {
          btn.addEventListener('click', () => {
            activePolarity = btn.dataset.mpPol;
            toolsEl.querySelectorAll('[data-mp-pol]').forEach(b => b.classList.toggle('active', b === btn));
            renderBody();
          });
        });
        toolsEl.querySelector('[data-mp-tag]')?.addEventListener('change', e => {
          activeTag = e.target.value;
          renderBody();
        });
        toolsEl.querySelector('[data-mp-clear]')?.addEventListener('click', () => {
          closePicker();
          onSelect?.('');
        });
        toolsEl.querySelector('[data-mp-goto-lib]')?.addEventListener('click', () => {
          closePicker();
          onOpenBuffLibrary?.();
        });

        renderBody();
        renderFoot();
        requestAnimationFrame(() => searchEl?.focus());
      }
    });
  }

  // =========================================================================
  // 2. 纸娃娃 PRO 动作卡片选择器（直接复用纸娃娃系统带小人骨架缩略图的官方弹窗！）
  // =========================================================================
  function openPaperdollActionPicker({
    role = 'full', // 'full' | 'startup' | 'strike' | 'recovery' | 'all'
    preferredWeapons = [],
    selectedId = '',
    title = '选择纸娃娃 PRO 动作',
    emptyLabel = '自动按兵器匹配（不指定）',
    allowEmpty = true,
    onSelect = null
  } = {}) {
    const battleApi = window.Paperdoll2Battle;
    const core = window.Paperdoll2Core;
    const pdData = window.__mudPaperdollLibrary?.pickerData?.() || {};
    const library = pdData.library;
    const assets = pdData.assets;

    if (battleApi?.openActionPicker && core && library && Array.isArray(library.timelineActions)) {
      const allActive = library.timelineActions.filter(a => a && a.category === 'active');
      const roleOf = a => core.activeTimelineRole ? core.activeTimelineRole(a) : (a.activeRole || 'full');
      let candidates = allActive;
      if (role === 'startup' || role === 'strike' || role === 'recovery') {
        const strict = allActive.filter(a => roleOf(a) === role);
        candidates = strict.length ? strict : allActive;
      } else if (role === 'full') {
        const strict = allActive.filter(a => roleOf(a) === 'full' || roleOf(a) === 'strike');
        candidates = strict.length ? strict : allActive;
      }

      // Auto-select preferred weapon group if current martial art restricts weapons
      let preferGroupId = '';
      if (!selectedId && Array.isArray(preferredWeapons) && preferredWeapons.length && Array.isArray(library.timelineGroups)) {
        const matchedGrp = library.timelineGroups.find(g =>
          preferredWeapons.some(w => String(g.name || '').includes(w))
        );
        if (matchedGrp) preferGroupId = matchedGrp.id;
      }

      battleApi.openActionPicker({
        core,
        library,
        assets,
        actions: candidates,
        selectedId: selectedId || '',
        title,
        emptyLabel,
        allowEmpty,
        preferGroupId,
        splitStrikeAndFull: role === 'full',
        onSelect: id => onSelect?.(id || '')
      });
      return;
    }

    // Fallback card modal when Paperdoll2Battle library hasn't mounted yet
    const clips = (window.__mudPaperdollLibrary?.peek?.()?.timelineActions || [])
      .filter(a => a && a.category === 'active');
    const roleLabelMap = { full: '完整动作', startup: '起手', strike: '攻击', recovery: '收招' };
    let activeRole = (role && role !== 'all') ? role : 'all';
    let query = '';
    let composing = false;

    mountModal({
      title,
      subtitle: `共 ${clips.length} 条可用纸娃娃主动动作`,
      onMount({ toolsEl, sidebarEl, gridWrapEl }) {
        toolsEl.innerHTML = `
          <input type="search" class="mp-search" data-mp-search placeholder="搜索动作名称、兵器类别、拼音…">
          ${allowEmpty ? `<button type="button" class="mp-tool-btn ${!selectedId ? 'active' : ''}" data-mp-clear>${esc(emptyLabel)}</button>` : ''}
        `;
        const renderBody = () => {
          const roles = [['all', '全部动作'], ['full', '完整动作'], ['startup', '起手'], ['strike', '攻击'], ['recovery', '收招']];
          sidebarEl.innerHTML = roles.map(([rid, lbl]) => {
            const cnt = rid === 'all' ? clips.length : clips.filter(c => (c.activeRole || 'full') === rid).length;
            return `<button type="button" class="mp-side-btn ${activeRole === rid ? 'active' : ''}" data-mp-role="${rid}"><span>${lbl}</span><span class="mp-side-count">${cnt}</span></button>`;
          }).join('');
          sidebarEl.querySelectorAll('[data-mp-role]').forEach(btn => {
            btn.addEventListener('click', () => { activeRole = btn.dataset.mpRole; renderBody(); });
          });

          const visible = clips.filter(c => {
            if (activeRole !== 'all' && (c.activeRole || 'full') !== activeRole) return false;
            const hay = buildSearchHaystack([c.name, c.id, ...(c.weaponCategories || [])]);
            return matchesMultiKeyword(hay, query);
          });
          if (!visible.length) {
            gridWrapEl.innerHTML = `<div class="mp-empty">暂无匹配的纸娃娃动作</div>`;
            return;
          }
          gridWrapEl.innerHTML = `<div class="mp-grid">${visible.map(c => {
            const sel = c.id === selectedId;
            return `
              <button type="button" class="mp-card ${sel ? 'selected' : ''}" data-mp-pick="${esc(c.id)}">
                ${sel ? `<span class="mp-selected-tag">当前选中</span>` : ''}
                <div class="mp-card-name">${esc(c.name)}</div>
                <div class="mp-card-badges">
                  <span class="mp-badge info">${esc(roleLabelMap[c.activeRole || 'full'] || '完整')}</span>
                  ${(c.weaponCategories || []).map(w => `<span class="mp-badge">${esc(w)}</span>`).join('')}
                </div>
                <div class="mp-card-meta"><span>时长 ${c.durationMs || 600}ms</span><span>${(c.markers || []).length} 打击点</span></div>
              </button>
            `;
          }).join('')}</div>`;
          gridWrapEl.querySelectorAll('[data-mp-pick]').forEach(card => {
            card.addEventListener('click', () => {
              const id = card.dataset.mpPick;
              closePicker();
              onSelect?.(id);
            });
          });
        };
        const searchEl = toolsEl.querySelector('[data-mp-search]');
        searchEl?.addEventListener('compositionstart', () => { composing = true; });
        searchEl?.addEventListener('compositionend', e => { composing = false; query = e.target.value; renderBody(); });
        searchEl?.addEventListener('input', e => { query = e.target.value; if (!composing) renderBody(); });
        toolsEl.querySelector('[data-mp-clear]')?.addEventListener('click', () => { closePicker(); onSelect?.(''); });
        renderBody();
        requestAnimationFrame(() => searchEl?.focus());
      }
    });
  }

  // =========================================================================
  // 3. 武学图鉴卡片选择器（沙盒 & 战斗模拟四激发槽位共享，含右侧招式/被动预览）
  // =========================================================================
  const COEFF_SHORT_LABELS = Object.freeze({
    wai: '外攻', nei: '内攻', wai_def: '外防', nei_def: '内防',
    qi: '气血', neili: '内力', non_crit: '御心', dodge: '闪避',
    hit: '命中', crit: '会心', parry: '招架'
  });
  const MOVE_KIND_LABELS = Object.freeze({
    damage: '伤害', heal: '治疗', rescue: '救治', shield: '护盾', utility: '功能'
  });
  const ATTR_TARGET_LABELS = Object.freeze({
    force: '力道', qi: '气劲', bone: '根骨', dex: '身法',
    maxHp: '气血上限', maxMp: '内力上限',
    externalAttack: '外攻', internalAttack: '内攻',
    externalDefense: '外防', internalDefense: '内防',
    hit: '命中', dodge: '闪避', crit: '会心', antiCrit: '御心', parry: '招架'
  });
  const COMBAT_MOD_LABELS = Object.freeze({
    attackSpeedBonus: '攻速', energyReturnChanceBonus: '回内概率', energyReturnRatioBonus: '回内比例',
    threatMultiplierBonus: '仇恨倍率', outgoingHealingBonus: '治疗输出', incomingHealingBonus: '受疗加成',
    skillCooldownBonus: '冷却修正', segmentDamageBonus: '多段伤害', controlDurationBonus: '控制时长', controlResistBonus: '控制抗性'
  });

  function openMartialPicker({
    martialArts = [],
    category = 'routine',
    selectedId = '',
    playerSectId = 'none',
    exiled = false,
    mainWeaponCategory = '拳套',
    learnedLevels = null,
    effectiveLevel = null,
    buffCatalog = null,
    title = '选择激发武学',
    emptyLabel = '清空此槽位',
    confirmLabel = '激发到此槽位',
    allowEmpty = true,
    showPreview = true,
    allowEditMartial = true,
    onEditMartial = null,
    onSelect = null
  } = {}) {
    const Core = window.MudMartialCore;
    const list = (Array.isArray(martialArts) ? martialArts : []).filter(m => m && m.category === category);
    const sects = Core?.SECTS || [];
    const tiers = Core?.TIERS || [];
    const buffList = Array.isArray(buffCatalog)
      ? buffCatalog
      : (window.__mudBuffStore?.peek?.()?.buffs || window.__mudBuffStore?.get?.()?.buffs || []);
    const buffMap = new Map(buffList.map(b => [b.id, b]));
    const hayById = new Map(list.map(m => [
      m.id,
      buildSearchHaystack([
        m.name, m.id, m.description,
        Core?.SECT_MAP?.[m.sectId]?.name || '',
        Core?.FOUNDATION_MAP?.[m.rootId]?.name || '',
        ...(m.allowedWeapons || []),
        ...(m.roleTags || []),
        ...(m.moves || []).map(mv => mv.name)
      ])
    ]));

    let activeSect = 'all';
    let activeTier = 'all';
    let onlyCompatibleWeapon = false;
    let query = '';
    let composing = false;
    let previewId = selectedId && list.some(m => m.id === selectedId) ? selectedId : '';

    const primaryWeaponKey = Core?.WEAPON_CATEGORY_TO_ENGINE?.[mainWeaponCategory] || (mainWeaponCategory ? mainWeaponCategory : 'fist');
    const isWeaponCompatible = (ma) => {
      if (category !== 'routine' || !Core?.isRoutineCompatibleWithWeapon) return true;
      return Core.isRoutineCompatibleWithWeapon(ma, primaryWeaponKey);
    };
    const isExiledMartial = (ma) => {
      if (!ma || !ma.sectId || ma.sectId === 'none') return false;
      if (exiled) return true;
      if (playerSectId === 'auto') return false;
      return ma.sectId !== playerSectId;
    };

    mountModal({
      title,
      subtitle: category === 'routine'
        ? `当前主手兵器：${mainWeaponCategory} · 适配兵器已自动置顶${exiled ? ' · 当前处于叛门 75%' : ''}`
        : (exiled ? '当前单位处于叛门状态（门派武学 ×75%）' : '点击左侧卡片预览招式与被动，双击或点确认激发'),
      onMount({ modal, toolsEl, sidebarEl, gridWrapEl, footEl }) {
        if (showPreview) modal.classList.add('mp-modal-with-preview');
        const bodyEl = modal.querySelector('.mp-body');
        let previewEl = null;
        if (showPreview && bodyEl) {
          previewEl = document.createElement('aside');
          previewEl.className = 'mp-preview-pane';
          previewEl.setAttribute('data-mp-preview', '1');
          bodyEl.appendChild(previewEl);
        }

        toolsEl.innerHTML = `
          <input type="search" class="mp-search" data-mp-search placeholder="搜索武学名、招式名、门派、标签、拼音…">
          <div class="mp-pill-group">
            <button type="button" class="mp-pill active" data-mp-tier="all">全部品阶</button>
            ${tiers.map(t => `<button type="button" class="mp-pill" data-mp-tier="${esc(t.id)}">${esc(t.short)}</button>`).join('')}
          </div>
          ${category === 'routine' ? `
            <label class="mp-check-inline">
              <input type="checkbox" data-mp-compat> 仅看适配「${esc(mainWeaponCategory)}」
            </label>
          ` : ''}
          ${allowEmpty ? `<button type="button" class="mp-tool-btn ${!selectedId ? 'active' : ''}" data-mp-clear>${esc(emptyLabel)}</button>` : ''}
        `;

        const confirmPick = (id) => {
          closePicker();
          onSelect?.(id);
        };

        const renderPreview = () => {
          if (!previewEl) return;
          const m = list.find(item => item.id === previewId) || null;
          if (!m) {
            previewEl.innerHTML = `<div class="mp-preview-empty">请从左侧选择一门${esc(Core?.EQUIP_CATEGORY_MAP?.[category]?.label || '')}武学查看招式与被动明细。</div>`;
            return;
          }
          const tier = Core?.TIER_MAP?.[m.tier] || { label: '', short: '', color: '#94a3b8' };
          const sectName = Core?.SECT_MAP?.[m.sectId]?.name || '通用 / 无门派';
          const rootName = Core?.FOUNDATION_MAP?.[m.rootId]?.name || m.rootId;
          const compat = isWeaponCompatible(m);
          const isExiled = isExiledMartial(m);
          const previewLv = Number.isFinite(Number(effectiveLevel)) && Number(effectiveLevel) > 0
            ? Math.round(Number(effectiveLevel))
            : (learnedLevels && Number(learnedLevels[m.id]) > 0 ? Math.round(Number(learnedLevels[m.id])) : null);

          const coeffChips = Object.entries(m.coeffs || {})
            .filter(([, v]) => Number(v) > 0)
            .map(([k, v]) => `<span class="mp-prev-chip">${esc(COEFF_SHORT_LABELS[k] || k)} <strong>${v}</strong></span>`)
            .join('');

          const attrMods = (m.passive?.attrMods || []).map(mod => {
            const label = ATTR_TARGET_LABELS[mod.target] || mod.target;
            const unit = mod.mode === 'percent' ? '%' : '';
            const baseV = mod.mode === 'percent' ? Number((Number(mod.baseValue || 0) * 100).toFixed(1)) : Number(mod.baseValue || 0);
            const perV = mod.mode === 'percent' ? Number((Number(mod.per100Lv || 0) * 100).toFixed(1)) : Number(mod.per100Lv || 0);
            return `<li>${esc(label)} +${baseV}${unit}${perV ? `（每百级 +${perV}${unit}）` : ''}</li>`;
          });
          const combatMods = (m.passive?.combatMods || []).map(mod => {
            const label = COMBAT_MOD_LABELS[mod.target] || mod.target;
            const baseV = Number((Number(mod.baseValue || 0) * 100).toFixed(1));
            const perV = Number((Number(mod.per100Lv || 0) * 100).toFixed(1));
            return `<li>${esc(label)} ${baseV >= 0 ? '+' : ''}${baseV}%${perV ? `（每百级 ${perV >= 0 ? '+' : ''}${perV}%）` : ''}</li>`;
          });
          const auraChips = (m.passive?.auraBuffIds || []).map(bid => {
            const b = buffMap.get(bid);
            return `<span class="mp-badge info">${esc(b?.name || bid)}</span>`;
          }).join('');

          const moves = m.moves || [];
          const movesHtml = moves.length ? moves.map(mv => {
            const unlocked = previewLv === null ? true : (previewLv >= (mv.unlockLevel || 1));
            const kindLabel = MOVE_KIND_LABELS[mv.kind] || mv.kind;
            const statusNames = (mv.statusApplications || []).map(app => buffMap.get(app.buffId)?.name || app.buffId);
            const metaParts = [
              `Lv.${mv.unlockLevel || 1}解锁`,
              mv.kind === 'damage' ? `倍率 ${mv.basePower}` : `系数 ${mv.basePower}`,
              `${mv.mpCost || 0}${mv.mpCostMode === 'percent_max' ? '%内力' : '内力'}`,
              `CD ${mv.cooldown || 0}s`
            ];
            return `
              <div class="mp-prev-move ${unlocked ? '' : 'is-locked'}">
                <div class="mp-prev-move-head">
                  <strong>${esc(mv.name)}</strong>
                  <span class="mp-badge ${mv.kind === 'heal' || mv.kind === 'rescue' ? 'heal' : mv.kind === 'shield' ? 'shield' : 'damage'}">${esc(kindLabel)}</span>
                </div>
                <div class="mp-prev-move-meta">${esc(metaParts.join(' · '))}${previewLv !== null ? (unlocked ? ' · <b class="mp-ok">已解锁</b>' : ' · <b class="mp-lock">未解锁</b>') : ''}</div>
                ${statusNames.length ? `<div class="mp-prev-move-tags">附带状态：${statusNames.map(n => `<span>${esc(n)}</span>`).join('')}</div>` : ''}
              </div>
            `;
          }).join('') : '<div class="mp-prev-empty-sub">该武学暂无主动招式（以公式系数/被动光环生效）</div>';

          previewEl.innerHTML = `
            <div class="mp-preview-scroll">
              <div class="mp-preview-head" style="border-left:3px solid ${tier.color}">
                <div class="mp-preview-title">${esc(m.name)}</div>
                <div class="mp-preview-sub">${esc(tier.label || tier.short)} · ${esc(sectName)} · ${esc(rootName)}</div>
              </div>
              <div class="mp-card-badges" style="margin-bottom:8px">
                ${category === 'routine' ? (compat ? `<span class="mp-badge buff">适配「${esc(mainWeaponCategory)}」</span>` : `<span class="mp-badge danger">兵器不匹配（仅限${esc((m.allowedWeapons || []).join('/') || '拳套')}）</span>`) : ''}
                ${isExiled ? `<span class="mp-badge warn">${exiled ? '叛门 ×75%' : '离派 ×75%'}</span>` : ''}
                ${(m.roleTags || []).map(tag => `<span class="mp-badge neutral">${esc(tag)}</span>`).join('')}
              </div>
              ${m.description ? `<p class="mp-preview-desc">${esc(m.description)}</p>` : ''}
              ${coeffChips ? `<div class="mp-prev-section"><h5>公式系数（每百级 1 份）</h5><div class="mp-prev-chips">${coeffChips}</div></div>` : ''}
              <div class="mp-prev-section">
                <h5>所含招式（${moves.length}）${previewLv !== null ? `<span>按当前 Lv.${previewLv} 预览</span>` : ''}</h5>
                <div class="mp-prev-moves">${movesHtml}</div>
              </div>
              ${(attrMods.length || combatMods.length || auraChips) ? `
                <div class="mp-prev-section">
                  <h5>常驻被动与开战光环</h5>
                  ${(attrMods.length || combatMods.length) ? `<ul class="mp-prev-list">${attrMods.join('')}${combatMods.join('')}</ul>` : ''}
                  ${auraChips ? `<div class="mp-card-badges" style="margin-top:6px">${auraChips}</div>` : ''}
                </div>
              ` : ''}
            </div>
            <div class="mp-preview-foot">
              ${allowEditMartial && (typeof onEditMartial === 'function' || typeof window.__mudOpenMartialById === 'function')
                ? `<button type="button" class="mp-tool-btn mp-preview-edit" data-mp-edit-martial="${esc(m.id)}" title="跳转到「武学系统」页直接编辑此武学">✎ 去武学页编辑</button>`
                : ''}
              <button type="button" class="mp-tool-btn active mp-preview-confirm" data-mp-confirm>${esc(confirmLabel)}</button>
            </div>
          `;
          previewEl.querySelector('[data-mp-confirm]')?.addEventListener('click', () => confirmPick(m.id));
          previewEl.querySelector('[data-mp-edit-martial]')?.addEventListener('click', () => {
            const targetId = m.id;
            closePicker();
            if (typeof onEditMartial === 'function') onEditMartial(targetId);
            else window.__mudOpenMartialById?.(targetId);
          });
        };

        const renderBody = () => {
          const baseFiltered = list.filter(m => {
            if (activeTier !== 'all' && m.tier !== activeTier) return false;
            if (onlyCompatibleWeapon && !isWeaponCompatible(m)) return false;
            if (!matchesMultiKeyword(hayById.get(m.id) || '', query)) return false;
            return true;
          });

          const sectCounts = new Map();
          for (const m of baseFiltered) {
            sectCounts.set(m.sectId || 'none', (sectCounts.get(m.sectId || 'none') || 0) + 1);
          }

          sidebarEl.innerHTML = `
            <button type="button" class="mp-side-btn ${activeSect === 'all' ? 'active' : ''}" data-mp-sect="all">
              <span>全部门派</span><span class="mp-side-count">${baseFiltered.length}</span>
            </button>
            ${sects.map(s => `
              <button type="button" class="mp-side-btn ${activeSect === s.id ? 'active' : ''}" data-mp-sect="${esc(s.id)}">
                <span>${esc(s.name.replace(' / 无门派', ''))}</span><span class="mp-side-count">${sectCounts.get(s.id) || 0}</span>
              </button>
            `).join('')}
          `;
          sidebarEl.querySelectorAll('[data-mp-sect]').forEach(btn => {
            btn.addEventListener('click', () => { activeSect = btn.dataset.mpSect; renderBody(); });
          });

          const visible = (activeSect === 'all'
            ? [...baseFiltered]
            : baseFiltered.filter(m => (m.sectId || 'none') === activeSect));

          // 套路槽位：适配当前装备兵器的武学自动置顶，已激发的优先靠前
          if (category === 'routine') {
            visible.sort((a, b) => {
              const ca = isWeaponCompatible(a) ? 1 : 0;
              const cb = isWeaponCompatible(b) ? 1 : 0;
              if (cb !== ca) return cb - ca;
              const sa = a.id === selectedId ? 1 : 0;
              const sb = b.id === selectedId ? 1 : 0;
              return sb - sa;
            });
          }

          if (showPreview && (!previewId || !visible.some(m => m.id === previewId))) {
            previewId = visible[0]?.id || '';
          }

          if (!visible.length) {
            gridWrapEl.innerHTML = `<div class="mp-empty">暂无符合条件的${esc(Core?.EQUIP_CATEGORY_MAP?.[category]?.label || '')}武学</div>`;
            renderPreview();
            return;
          }

          gridWrapEl.innerHTML = `<div class="mp-grid">${visible.map(m => {
            const sel = m.id === selectedId;
            const focused = showPreview && m.id === previewId;
            const tier = Core?.TIER_MAP?.[m.tier] || { short: '', color: '#94a3b8' };
            const sectName = Core?.SECT_MAP?.[m.sectId]?.name || '通用';
            const rootName = Core?.FOUNDATION_MAP?.[m.rootId]?.name || m.rootId;
            const lv = learnedLevels ? Math.max(0, Number(learnedLevels[m.id] || 0)) : null;
            const isExiled = isExiledMartial(m);
            const compat = isWeaponCompatible(m);
            const unlockBrief = (m.moves || []).map(mv => `Lv.${mv.unlockLevel || 1}`).slice(0, 4).join(' / ');
            const moveCount = (m.moves || []).length;

            return `
              <button type="button" class="mp-card ${sel ? 'selected' : ''} ${focused ? 'previewing' : ''} ${category === 'routine' && !compat ? 'mp-card-incompat' : ''}" data-mp-pick="${esc(m.id)}" style="border-left:3px solid ${tier.color}">
                ${sel ? `<span class="mp-selected-tag">当前已激发</span>` : ''}
                <div class="mp-card-title-col">
                  <div class="mp-card-name">${esc(m.name)}</div>
                  <div class="mp-card-id">${esc(sectName)} · ${esc(rootName)}${category === 'routine' && m.allowedWeapons?.length ? ` · ${esc(m.allowedWeapons.join('/'))}` : ''}</div>
                </div>
                <div class="mp-card-badges">
                  <span class="mp-badge" style="color:${tier.color};border-color:${tier.color}55">${esc(tier.short)}</span>
                  ${lv !== null ? `<span class="mp-badge info">已修 Lv.${lv}</span>` : ''}
                  <span class="mp-badge neutral">${moveCount} 式${unlockBrief ? ` · ${esc(unlockBrief)}` : ''}</span>
                  ${category === 'routine' ? (compat ? `<span class="mp-badge buff">适配兵器</span>` : `<span class="mp-badge danger">兵器不匹配</span>`) : ''}
                  ${isExiled ? `<span class="mp-badge warn">${exiled ? '叛门 75%' : '离派 75%'}</span>` : ''}
                </div>
                ${(m.roleTags || []).length ? `<div class="mp-card-summary">定位：${esc(m.roleTags.join(' / '))}${m.description ? ` · ${esc(m.description)}` : ''}</div>` : `<div class="mp-card-summary">${esc(m.description || '无说明')}</div>`}
              </button>
            `;
          }).join('')}</div>`;

          gridWrapEl.querySelectorAll('[data-mp-pick]').forEach(card => {
            card.addEventListener('click', () => {
              const id = card.dataset.mpPick;
              if (!showPreview) {
                confirmPick(id);
                return;
              }
              previewId = id;
              gridWrapEl.querySelectorAll('[data-mp-pick]').forEach(el => {
                el.classList.toggle('previewing', el.dataset.mpPick === previewId);
              });
              renderPreview();
            });
            if (showPreview) {
              card.addEventListener('dblclick', () => confirmPick(card.dataset.mpPick));
            }
          });

          renderPreview();
        };

        const searchEl = toolsEl.querySelector('[data-mp-search]');
        searchEl?.addEventListener('compositionstart', () => { composing = true; });
        searchEl?.addEventListener('compositionend', e => { composing = false; query = e.target.value; renderBody(); });
        searchEl?.addEventListener('input', e => { query = e.target.value; if (!composing) renderBody(); });
        toolsEl.querySelectorAll('[data-mp-tier]').forEach(btn => {
          btn.addEventListener('click', () => {
            activeTier = btn.dataset.mpTier;
            toolsEl.querySelectorAll('[data-mp-tier]').forEach(b => b.classList.toggle('active', b === btn));
            renderBody();
          });
        });
        toolsEl.querySelector('[data-mp-compat]')?.addEventListener('change', e => {
          onlyCompatibleWeapon = e.target.checked;
          renderBody();
        });
        toolsEl.querySelector('[data-mp-clear]')?.addEventListener('click', () => confirmPick(''));

        renderBody();
        requestAnimationFrame(() => searchEl?.focus());
      }
    });
  }

  // =========================================================================
  // 4. SVG 武学特效预设卡片选择器（32 条专属预设按伤害 / 治疗 / 护盾分组）
  // =========================================================================
  function openSvgEffectPicker({
    presets = [],
    selectedId = '',
    title = '选择 SVG 武学特效预设',
    onSelect = null
  } = {}) {
    const list = Array.isArray(presets) ? presets : [];
    const kindLabels = { damage: '伤害特效', heal: '治疗特效', shield: '护盾特效' };
    const areaLabels = { single: '单体', row: '横排', column: '纵列', cross: '十字', around: '周围', frontline: '前排', random: '随机', all: '全体' };
    const hayById = new Map(list.map(p => [
      p.presentationId,
      buildSearchHaystack([p.name, p.martialArtName, p.presentationId, kindLabels[p.kind] || '', p.rootType || ''])
    ]));

    let activeKind = 'all';
    let query = '';
    let composing = false;

    mountModal({
      title,
      subtitle: `共 ${list.length} 套独立视觉母题特效`,
      onMount({ toolsEl, sidebarEl, gridWrapEl }) {
        toolsEl.innerHTML = `
          <input type="search" class="mp-search" data-mp-search placeholder="搜索特效招式名、武学名、拼音…">
          <button type="button" class="mp-tool-btn ${!selectedId || selectedId === 'martial-custom' ? 'active' : ''}" data-mp-clear>默认通用武学特效</button>
        `;

        const renderBody = () => {
          const baseFiltered = list.filter(p => matchesMultiKeyword(hayById.get(p.presentationId) || '', query));
          const counts = {
            all: baseFiltered.length,
            damage: baseFiltered.filter(p => p.kind === 'damage').length,
            heal: baseFiltered.filter(p => p.kind === 'heal').length,
            shield: baseFiltered.filter(p => p.kind === 'shield').length
          };
          sidebarEl.innerHTML = [
            ['all', '全部预设'],
            ['damage', '伤害特效'],
            ['heal', '治疗特效'],
            ['shield', '护盾特效']
          ].map(([k, lbl]) => `
            <button type="button" class="mp-side-btn ${activeKind === k ? 'active' : ''}" data-mp-kind="${k}">
              <span>${lbl}</span><span class="mp-side-count">${counts[k]}</span>
            </button>
          `).join('');
          sidebarEl.querySelectorAll('[data-mp-kind]').forEach(btn => {
            btn.addEventListener('click', () => { activeKind = btn.dataset.mpKind; renderBody(); });
          });

          const visible = activeKind === 'all' ? baseFiltered : baseFiltered.filter(p => p.kind === activeKind);
          if (!visible.length) {
            gridWrapEl.innerHTML = `<div class="mp-empty">没有匹配的 SVG 特效预设</div>`;
            return;
          }

          gridWrapEl.innerHTML = `<div class="mp-grid">${visible.map(p => {
            const sel = p.presentationId === selectedId;
            return `
              <button type="button" class="mp-card ${sel ? 'selected' : ''}" data-mp-pick="${esc(p.presentationId)}">
                ${sel ? `<span class="mp-selected-tag">当前选中</span>` : ''}
                <div class="mp-card-title-col">
                  <div class="mp-card-name">${esc(p.name)}</div>
                  <div class="mp-card-id">${esc(p.martialArtName || '')} · ${esc(p.presentationId)}</div>
                </div>
                <div class="mp-card-badges">
                  <span class="mp-badge ${esc(p.kind || 'damage')}">${esc(kindLabels[p.kind] || p.kind)}</span>
                  <span class="mp-badge">${esc(areaLabels[p.area] || p.area || '单体')}</span>
                  <span class="mp-badge">${p.releaseType === 'cast' ? `读条 ${p.castTime || 1}s` : '瞬发'}</span>
                </div>
              </button>
            `;
          }).join('')}</div>`;

          gridWrapEl.querySelectorAll('[data-mp-pick]').forEach(card => {
            card.addEventListener('click', () => {
              const id = card.dataset.mpPick;
              closePicker();
              onSelect?.(id);
            });
          });
        };

        const searchEl = toolsEl.querySelector('[data-mp-search]');
        searchEl?.addEventListener('compositionstart', () => { composing = true; });
        searchEl?.addEventListener('compositionend', e => { composing = false; query = e.target.value; renderBody(); });
        searchEl?.addEventListener('input', e => { query = e.target.value; if (!composing) renderBody(); });
        toolsEl.querySelector('[data-mp-clear]')?.addEventListener('click', () => {
          closePicker();
          onSelect?.('martial-custom');
        });

        renderBody();
        requestAnimationFrame(() => searchEl?.focus());
      }
    });
  }

  window.MudMartialPickers = {
    openBuffPicker,
    openPaperdollActionPicker,
    openMartialPicker,
    openSvgEffectPicker,
    closePicker
  };
})();
