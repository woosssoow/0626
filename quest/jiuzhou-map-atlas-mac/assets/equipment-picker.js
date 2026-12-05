(() => {
  'use strict';

  const Equipment = window.MudCombatEquipment;
  const WEAPON_CATEGORIES = ['剑', '刀', '枪', '棍', '鞭', '暗器', '拳套'];
  const HAND_TYPES = ['主手', '单手', '双手', '副手'];
  const QUALITIES = ['金', '紫', '蓝', '绿', '白'];
  const QUALITY_COLORS = Equipment?.QUALITY_COLORS || { 白: '#d7d7d7', 绿: '#42d66b', 蓝: '#4aa3ff', 紫: '#c05cff', 金: '#ffc928' };
  const QUALITY_ORDER = Equipment?.QUALITY_RANK || { 金: 5, 紫: 4, 蓝: 3, 绿: 2, 白: 1 };
  const LEVEL_RANGES = [
    { id: 'all', label: '全等级', min: -1, max: 9999 },
    { id: '1-20', label: '1–20', min: 0, max: 20 },
    { id: '21-40', label: '21–40', min: 21, max: 40 },
    { id: '41-60', label: '41–60', min: 41, max: 60 },
    { id: '61-80', label: '61–80', min: 61, max: 80 },
    { id: '81+', label: '81+', min: 81, max: 9999 }
  ];
  const AREA_LABELS = Equipment?.AREA_LABELS || {
    single: '单体', row: '同排', column: '同列', cross: '十字',
    around: '周围', frontline: '前排', random: '随机多目标', all: '全体'
  };
  const NATIVE_ATTRS = ['力道', '气劲', '根骨', '身法'];
  const DERIVED_ATTRS = ['外功攻击', '内功攻击', '外功防御', '内功防御', '气血上限', '内力上限', '命中', '闪避', '会心', '御心', '招架'];
  const COMBAT_MOD_DEFS = Equipment?.COMBAT_MOD_DEFS || [
    ['attackSpeedBonus', '攻速加成', '攻速', 4, 'add'],
    ['outgoingDamageBonus', '造成伤害加成', '增伤', 5, 'mult_add'],
    ['damageReduction', '受到伤害减免', '减伤', 5, 'mult_sub'],
    ['outgoingHealingBonus', '造成治疗加成', '治疗', 2.5, 'mult_add'],
    ['incomingHealingBonus', '受到治疗加成', '受疗', 2.5, 'mult_add'],
    ['energyReturnChanceBonus', '普攻回内概率', '回内率', 2, 'add'],
    ['energyReturnRatioBonus', '普攻回内比例', '回内量', 6, 'add']
  ];
  const COMPARE_STATS = [
    { key: 'externalAttack', label: '外功攻击' },
    { key: 'internalAttack', label: '内功攻击' },
    { key: 'externalDefense', label: '外功防御' },
    { key: 'internalDefense', label: '内功防御' },
    { key: 'maxHp', label: '气血上限' },
    { key: 'hit', label: '命中' },
    { key: 'dodge', label: '闪避' },
    { key: 'crit', label: '会心' },
    { key: 'antiCrit', label: '御心' },
    { key: 'parry', label: '招架' }
  ];
  const PAGE_SIZE = 72;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v, fb = 0) => { const n = Number(v); return Number.isFinite(n) ? n : fb; };
  const fmt = (v, digits = 2) => {
    const n = num(v);
    if (digits <= 0) return String(Math.round(n));
    if (Number.isInteger(n)) return String(n);
    return n.toFixed(digits).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
  };

  let dialogEl = null;
  let session = null;

  function ensureDialog() {
    if (dialogEl && dialogEl.isConnected) return dialogEl;
    dialogEl = document.createElement('dialog');
    dialogEl.className = 'ep-dialog';
    dialogEl.setAttribute('aria-label', '选择装备');
    document.body.appendChild(dialogEl);
    dialogEl.addEventListener('close', () => { session = null; });
    dialogEl.addEventListener('click', event => {
      if (event.target === dialogEl) close();
    });
    return dialogEl;
  }

  function close() {
    if (dialogEl?.open) dialogEl.close();
    session = null;
  }

  function itemDisplayName(item) {
    if (!item) return '';
    return `${item.name || item.id}${num(item.enhance) ? ` +${num(item.enhance)}` : ''}`;
  }

  function itemIconUrl(item, iconMap) {
    if (!item?.iconId) return '';
    const entry = iconMap.get(String(item.iconId));
    return entry?.dataUrl || window.__mudItemStore?.iconUrl?.(entry || item.iconId) || '';
  }

  function isWeaponSlotKey(slotKey) {
    return slotKey === 'mainWeapon' || slotKey === 'offWeapon' || slotKey === 'weapon';
  }

  function summarizeItemShort(item) {
    if (!item) return '';
    const parts = [];
    if (item.slot === 'weapon' && item.combatProfile) {
      const cp = item.combatProfile;
      if (cp.interval) parts.push(`${fmt(cp.interval, 2)}s`);
      if (cp.range) parts.push(`距离${fmt(cp.range, 0)}`);
      if (cp.attackSegments && Equipment?.formatAttackSegmentsSummary) {
        parts.push(Equipment.formatAttackSegmentsSummary(cp.attackSegments));
      }
    }
    if (item.equipmentMode === 'random') {
      parts.push('随机模板');
    } else {
      const statPairs = [];
      for (const k of NATIVE_ATTRS) {
        const v = num(item.nativeStats?.[k]);
        if (v) statPairs.push(`${k}${v > 0 ? '+' : ''}${fmt(v, 0)}`);
      }
      for (const k of DERIVED_ATTRS) {
        const v = num(item.stats?.[k]);
        if (v) statPairs.push(`${k.replace('外功', '外').replace('内功', '内').replace('上限', '')}${v > 0 ? '+' : ''}${fmt(v, 0)}`);
      }
      for (const [, zh, shortLabel] of COMBAT_MOD_DEFS) {
        const v = num(item.combatStats?.[zh]);
        if (v) statPairs.push(`${shortLabel}${v > 0 ? '+' : ''}${fmt(v, 1)}%`);
      }
      if (statPairs.length) parts.push(statPairs.slice(0, 2).join(' · '));
    }
    return parts.join(' · ') || '无附加属性';
  }

  function getItemScore(item, scoreCache) {
    if (!item) return 0;
    if (scoreCache.has(item.id)) return scoreCache.get(item.id);
    const val = Equipment?.scoreEquipmentItem ? Equipment.scoreEquipmentItem(item) : 0;
    scoreCache.set(item.id, val);
    return val;
  }

  function getItemDps(item, s) {
    if (!item || !Equipment?.estimateItemTheoreticalDps) return null;
    if (s.dpsCache.has(item.id)) return s.dpsCache.get(item.id);
    const formulaSrc = s.formula || window.__mudFormulaStore?.get?.() || null;
    const val = Equipment.estimateItemTheoreticalDps(item, formulaSrc);
    s.dpsCache.set(item.id, val);
    return val;
  }

  function computeFilteredList(s) {
    const q = s.query.trim();
    const lvRange = LEVEL_RANGES.find(r => r.id === s.levelRange) || LEVEL_RANGES[0];
    const isWeapon = isWeaponSlotKey(s.slotKey);

    const list = s.slotCandidates.filter(item => {
      if (q && !(Equipment?.matchesEquipmentQuery ? Equipment.matchesEquipmentQuery(item, q) : `${item.name} ${item.id}`.toLowerCase().includes(q.toLowerCase()))) {
        return false;
      }
      if (isWeapon && s.weaponCategory !== 'all') {
        if (String(item.weaponCategory || '') !== s.weaponCategory) return false;
      }
      if (isWeapon && s.handType !== 'all') {
        if (String(item.handType || '') !== s.handType) return false;
      }
      if (s.qualities.size > 0) {
        const isRand = item.equipmentMode === 'random';
        const matchRand = isRand && s.qualities.has('random');
        const matchQ = !isRand && s.qualities.has(item.quality || '白');
        if (!matchRand && !matchQ) return false;
      }
      if (lvRange.id !== 'all') {
        const lv = num(item.levelReq, 0);
        if (lv < lvRange.min || lv > lvRange.max) return false;
      }
      if (s.onlyEquipable && s.characterLevel > 0) {
        if (num(item.levelReq, 0) > s.characterLevel) return false;
      }
      if (s.setId !== 'all') {
        if (String(item.setId || '') !== s.setId) return false;
      }
      return true;
    });

    const dir = s.sortDir === 'asc' ? 1 : -1;
    list.sort((a, b) => {
      // Pin currently equipped item to top only when sorting by default quality/score? Better: keep badge clear and pin only when no search/sort override, or always pin when matching!
      const aCur = a.id === s.currentItemId ? 1 : 0;
      const bCur = b.id === s.currentItemId ? 1 : 0;
      if (aCur !== bCur) return bCur - aCur;
      let diff = 0;
      if (s.sortBy === 'quality') {
        diff = (QUALITY_ORDER[a.quality] || 0) - (QUALITY_ORDER[b.quality] || 0);
        if (!diff) diff = num(a.levelReq) - num(b.levelReq);
        if (!diff) diff = getItemScore(a, s.scoreCache) - getItemScore(b, s.scoreCache);
      } else if (s.sortBy === 'level') {
        diff = num(a.levelReq) - num(b.levelReq);
        if (!diff) diff = (QUALITY_ORDER[a.quality] || 0) - (QUALITY_ORDER[b.quality] || 0);
      } else if (s.sortBy === 'score') {
        diff = getItemScore(a, s.scoreCache) - getItemScore(b, s.scoreCache);
      } else if (s.sortBy === 'dps') {
        diff = num(getItemDps(a, s)?.dps, 0) - num(getItemDps(b, s)?.dps, 0);
      } else if (s.sortBy === 'interval') {
        diff = num(a.combatProfile?.interval, 99) - num(b.combatProfile?.interval, 99);
      } else if (s.sortBy === 'range') {
        diff = num(a.combatProfile?.range, 0) - num(b.combatProfile?.range, 0);
      } else if (s.sortBy === 'name') {
        return String(a.name || '').localeCompare(String(b.name || ''), 'zh-CN') * dir;
      }
      if (diff !== 0) return diff * dir;
      return String(a.name || '').localeCompare(String(b.name || ''), 'zh-CN');
    });

    return list;
  }

  function renderItemRowMarkup(item, s) {
    const selected = item.id === s.selectedId;
    const equipped = item.id === s.currentItemId;
    const isRand = item.equipmentMode === 'random';
    const qColor = isRand ? '#f0c45e' : (QUALITY_COLORS[item.quality] || QUALITY_COLORS.白);
    const icon = itemIconUrl(item, s.iconMap);
    const lv = num(item.levelReq, 0);
    const overLevel = s.characterLevel > 0 && lv > s.characterLevel;
    const score = getItemScore(item, s.scoreCache);
    const dpsInfo = isWeaponSlotKey(s.slotKey) ? getItemDps(item, s) : null;
    const dpsBadgeText = dpsInfo ? `${dpsInfo.isApproximate ? '≈' : ''}${fmt(dpsInfo.dps, 1)}/s` : '';
    const rightMetricHtml = s.sortBy === 'dps' && dpsBadgeText
      ? `<span class="ep-row-score is-dps" title="LV40基准理论普攻DPS（单体·不含会心）">${dpsBadgeText}</span>`
      : `<span class="ep-row-score" title="装备评分">${isRand ? (dpsBadgeText || '模板') : fmt(score, 0)}</span>`;
    const catTag = item.weaponCategory ? `<span class="ep-row-cat">${esc(item.weaponCategory)}${item.handType ? `·${esc(item.handType)}` : ''}</span>` : (item.handType ? `<span class="ep-row-cat">${esc(item.handType)}</span>` : '');
    return `<button type="button" class="ep-row${selected ? ' is-selected' : ''}${equipped ? ' is-equipped' : ''}" data-ep-item-id="${esc(item.id)}" style="--ep-q:${qColor}">
      <span class="ep-row-thumb${icon ? ' has-img' : ''}"${icon ? ` style="background-image:url('${esc(icon)}')"` : ''}>${icon ? '' : esc((item.weaponCategory || item.name || '装').slice(0, 1))}</span>
      <span class="ep-row-main">
        <span class="ep-row-title">
          <b style="color:${qColor}">${esc(itemDisplayName(item))}</b>
          ${equipped ? '<em class="ep-badge-current">当前穿戴</em>' : ''}
          ${isRand ? '<em class="ep-badge-rand">随机</em>' : ''}
        </span>
        <span class="ep-row-sub">
          <span class="ep-row-lv${overLevel ? ' is-warn' : ''}">LV${lv}</span>
          ${catTag}
          <span class="ep-row-summary">${esc(summarizeItemShort(item))}</span>
        </span>
      </span>
      ${rightMetricHtml}
    </button>`;
  }

  function renderDetailCardMarkup(item, s) {
    if (!item) {
      return '<div class="ep-detail-empty">点击左侧任意装备查看完整属性与换装对比，双击可直接穿戴。</div>';
    }
    const isRand = item.equipmentMode === 'random';
    const qColor = isRand ? '#f0c45e' : (QUALITY_COLORS[item.quality] || QUALITY_COLORS.白);
    const icon = itemIconUrl(item, s.iconMap);
    const cp = item.combatProfile || null;
    const isWeapon = item.slot === 'weapon';
    const lv = num(item.levelReq, 0);
    const overLevel = s.characterLevel > 0 && lv > s.characterLevel;
    const score = getItemScore(item, s.scoreCache);
    const bindLabel = item.bind === 'equip' ? '装备后绑定' : item.bind === 'pickup' ? '拾取后绑定' : '不绑定';
    const setObj = item.setId ? s.sets.find(st => st.id === item.setId) : null;

    // Stat entries
    let statsHtml = '';
    if (isRand) {
      const rc = item.randomConfig || {};
      const qWeights = Object.entries(rc.qualityWeights || {}).filter(([, w]) => num(w) > 0);
      const qPills = qWeights.map(([q, w]) => `<span class="ep-rand-q" style="color:${QUALITY_COLORS[q] || '#fff'};border-color:${QUALITY_COLORS[q] || '#555'}">${esc(q)} (${fmt(w, 0)})</span>`).join('');
      const attrRules = [];
      for (const grp of ['nativeStats', 'nativePercents', 'stats', 'statPercents']) {
        const isPct = grp.includes('Percent');
        for (const [k, rule] of Object.entries(rc.attributes?.[grp] || {})) {
          if (!rule || rule.mode === 'none') continue;
          attrRules.push(`<div class="ep-stat-line"><span>${esc(k)}${isPct ? '%' : ''}</span><em>${rule.mode === 'guaranteed' ? '必出' : `${fmt(rule.baseChance, 0)}%概率`}</em><b>${fmt(rule.min, 1)} ～ ${fmt(rule.max, 1)}${isPct ? '%' : ''}</b></div>`);
        }
      }
      statsHtml = `<div class="ep-rand-block">
        <div class="ep-section-label">随机品质分布</div>
        <div class="ep-rand-qlist">${qPills || '<span class="ep-muted">未配置品质权重</span>'}</div>
        <div class="ep-section-label" style="margin-top:8px">随机属性词条规则（穿戴时自动生成实例）</div>
        <div class="ep-stat-list">${attrRules.join('') || '<div class="ep-muted">未配置属性规则</div>'}</div>
      </div>`;
    } else {
      const lines = [];
      for (const k of NATIVE_ATTRS) {
        const v = num(item.nativeStats?.[k]);
        if (v) lines.push(`<div class="ep-stat-line"><span>${esc(k)}</span><b>${v > 0 ? '+' : ''}${fmt(v, 1)}</b></div>`);
        const vp = num(item.nativePercents?.[k]);
        if (vp) lines.push(`<div class="ep-stat-line"><span>${esc(k)}百分比</span><b>${vp > 0 ? '+' : ''}${fmt(vp, 1)}%</b></div>`);
      }
      for (const k of DERIVED_ATTRS) {
        const v = num(item.stats?.[k]);
        if (v) lines.push(`<div class="ep-stat-line"><span>${esc(k)}</span><b>${v > 0 ? '+' : ''}${fmt(v, 1)}</b></div>`);
        const vp = num(item.statPercents?.[k]);
        if (vp) lines.push(`<div class="ep-stat-line"><span>${esc(k)}百分比</span><b>${vp > 0 ? '+' : ''}${fmt(vp, 1)}%</b></div>`);
      }
      for (const [, zh] of COMBAT_MOD_DEFS) {
        const v = num(item.combatStats?.[zh]);
        if (v) lines.push(`<div class="ep-stat-line is-mod"><span>${esc(zh)}</span><b>${v > 0 ? '+' : ''}${fmt(v, 1)}%</b></div>`);
      }
      statsHtml = `<div class="ep-stat-list">${lines.join('') || '<div class="ep-muted">暂无固定属性加成</div>'}</div>`;
    }

    // Weapon combat profile block
    let weaponBlock = '';
    if (isWeapon && cp) {
      const segText = cp.attackSegments && Equipment?.formatAttackSegmentsSummary
        ? Equipment.formatAttackSegmentsSummary(cp.attackSegments)
        : '1段';
      const areaText = AREA_LABELS[cp.area] || '单体';
      const powerVal = cp.power === undefined || cp.power === null || cp.power === '' ? 1 : num(cp.power, 1);
      const extRatio = cp.externalRatio === undefined || cp.externalRatio === null || cp.externalRatio === '' ? 100 : num(cp.externalRatio, 100);
      const intRatio = cp.internalRatio === undefined || cp.internalRatio === null || cp.internalRatio === '' ? 0 : num(cp.internalRatio, 0);
      const extPower = num(cp.externalPower, 0);
      const intPower = num(cp.internalPower, 0);
      const extraPwrText = [extPower ? `外${extPower > 0 ? '+' : ''}${fmt(extPower, 0)}` : '', intPower ? `内${intPower > 0 ? '+' : ''}${fmt(intPower, 0)}` : ''].filter(Boolean).join(' ');
      const flagText = `${cp.canCrit !== false ? '可会心' : '不会心'} · ${cp.canParry !== false ? '可招架' : '不可招架'}`;
      weaponBlock = `<div class="ep-weapon-specs">
        <div><small>兵器类别</small><b>${esc(item.weaponCategory || '未分类')}</b></div>
        <div><small>手部类型</small><b>${esc(item.handType || '未指定')}</b></div>
        <div><small>攻速间隔</small><b>${fmt(cp.interval ?? 1.5, 2)}s</b></div>
        <div><small>攻击距离</small><b>${fmt(cp.range ?? 1, 0)} 格</b></div>
        <div><small>攻击段数</small><b>${esc(segText)}</b></div>
        <div><small>破阵 / 形态</small><b>破${fmt(cp.breakLayers ?? 0, 0)} · ${esc(areaText)}</b></div>
        <div><small>伤害系数</small><b>${fmt(powerVal, 2)}x${extraPwrText ? ` (${esc(extraPwrText)})` : ''}</b></div>
        <div><small>外 / 内构成</small><b>外${fmt(extRatio, 0)}% / 内${fmt(intRatio, 0)}%</b></div>
        <div><small>会心 / 招架</small><b>${esc(flagText)}</b></div>
      </div>`;
    }

    // Set block
    let setHtml = '';
    if (setObj) {
      const tiers = (setObj.tiers || []).map(t => `<div>(${num(t.count)}件) ${esc(t.text || '数值奖励')}</div>`).join('');
      setHtml = `<div class="ep-set-box"><strong>套装 · ${esc(setObj.name)}</strong>${tiers}</div>`;
    }

    // Special effects
    const fxHtml = item.specialEffects?.length
      ? `<div class="ep-fx-box">${item.specialEffects.map(e => `<div>◆ ${esc(e.text || '特殊效果')}</div>`).join('')}</div>`
      : '';

    // Live Comparison Panel (Current Equipped -> Candidate)
    const compareHtml = renderComparisonMarkup(item, s);

    const dpsInfo = isWeapon ? getItemDps(item, s) : null;
    return `<div class="ep-card" style="--ep-q:${qColor}">
      <div class="ep-card-head">
        <div class="ep-card-icon${icon ? ' has-img' : ''}"${icon ? ` style="background-image:url('${esc(icon)}')"` : ''}>${icon ? '' : esc((item.weaponCategory || item.name || '装').slice(0, 1))}</div>
        <div class="ep-card-title">
          <h3 style="color:${qColor}">${esc(itemDisplayName(item))}</h3>
          <div class="ep-card-meta">
            <span class="${overLevel ? 'is-warn' : ''}">需要 ${lv} 级${overLevel ? '（可跨级试穿）' : ''}</span>
            <span>${esc(bindLabel)}</span>
            ${isRand ? '<span>随机装备模板</span>' : `<span>品质：${esc(item.quality || '白')}</span>`}
            <span>ID：${esc(item.id)}</span>
          </div>
        </div>
        <div class="ep-card-metrics">
          ${dpsInfo ? `<div class="ep-card-dps" title="LV40基准角色单体非会心普攻秒伤${dpsInfo.isApproximate ? '（按必出词条中值估算）' : ''}"><small>理论普攻DPS</small><strong>${dpsInfo.isApproximate ? '≈' : ''}${fmt(dpsInfo.dps, 1)}/s</strong></div>` : ''}
          <div class="ep-card-score">
            <small>装备评分</small>
            <strong>${isRand ? '随机' : fmt(score, 1)}</strong>
          </div>
        </div>
      </div>
      ${item.desc ? `<p class="ep-card-desc">${esc(item.desc)}</p>` : ''}
      ${weaponBlock}
      <div class="ep-card-section">${statsHtml}</div>
      ${fxHtml}
      ${setHtml}
      ${compareHtml}
    </div>`;
  }

  function renderComparisonMarkup(candidate, s) {
    if (!s.unitConfig || !Equipment?.computeUnitEffectiveStats) return '';
    if (candidate.id === s.currentItemId) {
      return '<div class="ep-compare-box is-same"><strong>换装对比</strong><span>当前已穿戴此装备</span></div>';
    }
    if (candidate.equipmentMode === 'random') {
      return '<div class="ep-compare-box is-same"><strong>换装对比</strong><span>随机装备模板将在穿戴时生成具体词条并实时叠加属性</span></div>';
    }

    const store = s.itemStoreData;
    const baseCfg = JSON.parse(JSON.stringify(s.unitConfig));
    const nextCfg = JSON.parse(JSON.stringify(s.unitConfig));
    nextCfg.equipped = { ...(nextCfg.equipped || {}), [s.slotKey]: candidate.id };
    if (nextCfg.equippedInstances) delete nextCfg.equippedInstances[s.slotKey];
    if (s.slotKey === 'mainWeapon' && Equipment.isTwoHandedWeapon(candidate)) {
      delete nextCfg.equipped.offWeapon;
      if (nextCfg.equippedInstances) delete nextCfg.equippedInstances.offWeapon;
    }

    const curSummary = Equipment.computeUnitEffectiveStats(baseCfg, store);
    const nextSummary = Equipment.computeUnitEffectiveStats(nextCfg, store);
    const diffs = [];

    // Weapon combat metric comparisons if weapon slot
    if (s.slotKey === 'mainWeapon' || s.slotKey === 'offWeapon') {
      const curItem = curSummary.equippedBySlot?.[s.slotKey] || null;
      const curHand = curItem ? Equipment.handPatchFromEquippedWeapon(curItem) : Equipment.bareFistHand();
      const nextHand = Equipment.handPatchFromEquippedWeapon(candidate);
      if (curHand && nextHand) {
        const curInt = num(curHand.interval, 1.5);
        const nextInt = num(nextHand.interval, 1.5);
        if (Math.abs(nextInt - curInt) > 1e-4) {
          diffs.push({
            label: '攻速间隔',
            detail: `${fmt(curInt, 2)}s → ${fmt(nextInt, 2)}s`,
            favorable: nextInt < curInt
          });
        }
        const curRng = num(curHand.range, 1);
        const nextRng = num(nextHand.range, 1);
        if (curRng !== nextRng) {
          diffs.push({
            label: '攻击距离',
            detail: `${curRng} → ${nextRng}格`,
            favorable: nextRng > curRng
          });
        }
        const curSeg = Equipment.expectedAttackSegments(curHand.attackSegments);
        const nextSeg = Equipment.expectedAttackSegments(nextHand.attackSegments);
        if (Math.abs(nextSeg - curSeg) > 1e-4) {
          diffs.push({
            label: '期望段数',
            detail: `${fmt(curSeg, 2)} → ${fmt(nextSeg, 2)}段`,
            favorable: nextSeg > curSeg
          });
        }
        if (s.slotKey === 'mainWeapon' && s.formula && window.MudCombatEngine?.estimateWeaponDps) {
          const curDps = window.MudCombatEngine.estimateWeaponDps(curHand, s.formula, { attackerConfig: { ...baseCfg, ...curSummary.final }, hand: 'main' }).dps * curSeg;
          const nextDps = window.MudCombatEngine.estimateWeaponDps(nextHand, s.formula, { attackerConfig: { ...nextCfg, ...nextSummary.final }, hand: 'main' }).dps * nextSeg;
          const dpsDiff = nextDps - curDps;
          if (Math.abs(dpsDiff) >= 0.1) {
            diffs.push({
              label: '预估非会心DPS',
              detail: `${dpsDiff > 0 ? '+' : ''}${fmt(dpsDiff, 1)}/s`,
              favorable: dpsDiff > 0
            });
          }
        }
      }
      if (s.slotKey === 'mainWeapon' && Equipment.isTwoHandedWeapon(candidate) && curSummary.equippedBySlot?.offWeapon) {
        diffs.push({
          label: '双手占用',
          detail: `将卸下副手「${curSummary.equippedBySlot.offWeapon.name}」`,
          favorable: false
        });
      }
    }

    for (const stat of COMPARE_STATS) {
      const before = num(curSummary.final?.[stat.key], 0);
      const after = num(nextSummary.final?.[stat.key], 0);
      const delta = after - before;
      if (Math.abs(delta) >= 0.05) {
        diffs.push({
          label: stat.label,
          detail: `${delta > 0 ? '+' : ''}${fmt(delta, 1)}`,
          favorable: delta > 0
        });
      }
    }
    for (const [, zh] of COMBAT_MOD_DEFS) {
      const before = num(curSummary.combatPctTotals?.[zh], 0);
      const after = num(nextSummary.combatPctTotals?.[zh], 0);
      const delta = after - before;
      if (Math.abs(delta) >= 0.05) {
        diffs.push({
          label: zh,
          detail: `${delta > 0 ? '+' : ''}${fmt(delta, 1)}%`,
          favorable: delta > 0
        });
      }
    }

    const curName = curSummary.equippedBySlot?.[s.slotKey]?.name || (s.slotKey === 'mainWeapon' ? '拳脚（空）' : '未穿戴');
    return `<div class="ep-compare-box">
      <div class="ep-compare-head"><strong>换装属性对比</strong><span>${esc(curName)} → ${esc(candidate.name)}</span></div>
      ${diffs.length
        ? `<div class="ep-compare-grid">${diffs.map(d => `<div class="ep-compare-item ${d.favorable ? 'is-up' : 'is-down'}"><span>${esc(d.label)}</span><b>${esc(d.detail)}</b></div>`).join('')}</div>`
        : '<div class="ep-muted" style="font-size:12px">穿戴此装备与当前属性数值无变化</div>'}
    </div>`;
  }

  function renderListRegion(s, resetScroll = true) {
    const d = dialogEl;
    if (!d) return;
    s.filtered = computeFilteredList(s);
    if (resetScroll) s.renderedCount = Math.min(PAGE_SIZE, s.filtered.length);
    if (s.selectedId && !s.filtered.some(i => i.id === s.selectedId)) {
      s.selectedId = s.filtered[0]?.id || '';
    } else if (!s.selectedId && s.filtered.length) {
      s.selectedId = s.filtered[0].id;
    }

    const countEl = d.querySelector('[data-ep-count]');
    if (countEl) countEl.textContent = `匹配 ${s.filtered.length} / ${s.slotCandidates.length} 件`;

    const listEl = d.querySelector('[data-ep-list]');
    if (listEl) {
      if (!s.filtered.length) {
        listEl.innerHTML = `<div class="ep-empty">没有符合当前筛选条件的装备。<button type="button" class="ep-btn-link" data-ep-action="reset-filters">清空筛选</button></div>`;
      } else {
        const slice = s.filtered.slice(0, s.renderedCount);
        const more = s.renderedCount < s.filtered.length
          ? `<div class="ep-load-more" data-ep-load-more>已显示 ${s.renderedCount} / ${s.filtered.length} 件 · 向下滚动自动加载更多</div>`
          : '';
        listEl.innerHTML = slice.map(it => renderItemRowMarkup(it, s)).join('') + more;
      }
      if (resetScroll) listEl.scrollTop = 0;
    }
    renderDetailRegion(s);
  }

  function appendNextPage(s) {
    if (!dialogEl || s.renderedCount >= s.filtered.length) return;
    const listEl = dialogEl.querySelector('[data-ep-list]');
    if (!listEl) return;
    const prev = s.renderedCount;
    s.renderedCount = Math.min(s.filtered.length, prev + PAGE_SIZE);
    const moreEl = listEl.querySelector('[data-ep-load-more]');
    if (moreEl) moreEl.remove();
    const frag = document.createElement('div');
    frag.innerHTML = s.filtered.slice(prev, s.renderedCount).map(it => renderItemRowMarkup(it, s)).join('');
    while (frag.firstElementChild) listEl.appendChild(frag.firstElementChild);
    if (s.renderedCount < s.filtered.length) {
      const tip = document.createElement('div');
      tip.className = 'ep-load-more';
      tip.dataset.epLoadMore = '';
      tip.textContent = `已显示 ${s.renderedCount} / ${s.filtered.length} 件 · 向下滚动自动加载更多`;
      listEl.appendChild(tip);
    }
  }

  function renderDetailRegion(s) {
    if (!dialogEl) return;
    const selectedItem = s.filtered.find(i => i.id === s.selectedId) || s.slotCandidates.find(i => i.id === s.selectedId) || null;
    const pane = dialogEl.querySelector('[data-ep-detail]');
    if (pane) pane.innerHTML = renderDetailCardMarkup(selectedItem, s);
    const confirmBtn = dialogEl.querySelector('[data-ep-action="confirm"]');
    if (confirmBtn) {
      confirmBtn.disabled = !selectedItem;
      confirmBtn.textContent = selectedItem
        ? (selectedItem.id === s.currentItemId ? '保持当前穿戴' : `确认穿戴 · ${selectedItem.name}`)
        : '请选择装备';
    }
    const editBtn = dialogEl.querySelector('[data-ep-action="edit-item"]');
    if (editBtn) editBtn.disabled = !selectedItem;
  }

  function renderFilterBarStates(s) {
    if (!dialogEl) return;
    dialogEl.querySelectorAll('[data-ep-cat]').forEach(btn => btn.classList.toggle('active', btn.dataset.epCat === s.weaponCategory));
    dialogEl.querySelectorAll('[data-ep-hand]').forEach(btn => btn.classList.toggle('active', btn.dataset.epHand === s.handType));
    dialogEl.querySelectorAll('[data-ep-quality]').forEach(btn => btn.classList.toggle('active', s.qualities.has(btn.dataset.epQuality)));
    dialogEl.querySelectorAll('[data-ep-level]').forEach(btn => btn.classList.toggle('active', btn.dataset.epLevel === s.levelRange));
    const eqBtn = dialogEl.querySelector('[data-ep-action="toggle-equipable"]');
    if (eqBtn) eqBtn.classList.toggle('active', s.onlyEquipable);
    const dirBtn = dialogEl.querySelector('[data-ep-action="toggle-sort-dir"]');
    if (dirBtn) {
      dirBtn.textContent = s.sortDir === 'asc' ? '▲ 升序' : '▼ 降序';
      dirBtn.title = s.sortDir === 'asc' ? '当前升序，点击切换降序' : '当前降序，点击切换升序';
    }
    const sortSel = dialogEl.querySelector('[data-ep-sort]');
    if (sortSel) sortSel.value = s.sortBy;
    const setSel = dialogEl.querySelector('[data-ep-set]');
    if (setSel) setSel.value = s.setId;
  }

  function open(options = {}) {
    const d = ensureDialog();
    const items = Array.isArray(options.items) ? options.items : [];
    const icons = Array.isArray(options.icons) ? options.icons : [];
    const sets = Array.isArray(options.sets) ? options.sets : [];
    const slotKey = String(options.slotKey || 'mainWeapon');
    const slotLabel = String(options.slotLabel || Equipment?.ROLE_SLOT_LABELS?.[slotKey] || '装备');
    const slotCandidates = items.filter(item => Equipment?.itemAcceptsSlot ? Equipment.itemAcceptsSlot(item, slotKey) : true);
    const iconMap = new Map(icons.map(ic => [String(ic.id), ic]));
    const isWeapon = isWeaponSlotKey(slotKey);

    // Count items per weapon category for crisp badges on category pills
    const catCounts = {};
    if (isWeapon) {
      for (const it of slotCandidates) {
        const c = String(it.weaponCategory || '');
        if (c) catCounts[c] = (catCounts[c] || 0) + 1;
      }
    }

    session = {
      slotKey,
      slotLabel,
      slotCandidates,
      iconMap,
      sets,
      itemStoreData: options.itemStoreData || { items, icons, sets },
      unitConfig: options.unitConfig || null,
      formula: options.formula || null,
      characterLevel: Math.max(0, Math.round(num(options.characterLevel, 0))),
      characterLabel: String(options.characterLabel || ''),
      currentItemId: String(options.currentItemId || ''),
      currentItem: options.currentItem || null,
      selectedId: String(options.currentItemId || ''),
      query: '',
      weaponCategory: 'all',
      handType: 'all',
      qualities: new Set(),
      levelRange: 'all',
      onlyEquipable: false,
      setId: 'all',
      sortBy: 'quality',
      sortDir: 'desc',
      filtered: [],
      renderedCount: PAGE_SIZE,
      scoreCache: new Map(),
      dpsCache: new Map(),
      onEquip: typeof options.onEquip === 'function' ? options.onEquip : null,
      onUnequip: typeof options.onUnequip === 'function' ? options.onUnequip : null,
      onEditInItemSim: typeof options.onEditInItemSim === 'function' ? options.onEditInItemSim : null
    };

    const currentName = session.currentItem?.name || (slotKey === 'mainWeapon' ? '拳脚（空）' : '未穿戴');
    const weaponCatRow = isWeapon ? `<div class="ep-filter-row">
      <div class="ep-pill-group" role="group" aria-label="兵器类别">
        <span class="ep-filter-label">兵器</span>
        <button type="button" class="ep-pill active" data-ep-cat="all">全部 <small>${slotCandidates.length}</small></button>
        ${WEAPON_CATEGORIES.map(c => `<button type="button" class="ep-pill" data-ep-cat="${esc(c)}">${esc(c)} <small>${catCounts[c] || 0}</small></button>`).join('')}
      </div>
      <div class="ep-pill-group" role="group" aria-label="单双手类型">
        <span class="ep-filter-label">手型</span>
        <button type="button" class="ep-pill active" data-ep-hand="all">全部</button>
        ${HAND_TYPES.map(h => `<button type="button" class="ep-pill" data-ep-hand="${esc(h)}">${esc(h)}</button>`).join('')}
      </div>
    </div>` : '';

    const setSelectHtml = sets.length
      ? `<select class="ep-select" data-ep-set aria-label="按套装筛选"><option value="all">全部套装</option>${sets.map(st => `<option value="${esc(st.id)}">${esc(st.name)}</option>`).join('')}</select>`
      : '';

    d.innerHTML = `<div class="ep-shell">
      <header class="ep-header">
        <div class="ep-header-title">
          <h2>选择装备 · ${esc(slotLabel)}</h2>
          <span>${session.characterLabel ? `${esc(session.characterLabel)} · ` : ''}当前：<b>${esc(currentName)}</b></span>
        </div>
        <div class="ep-header-right">
          <span class="ep-count" data-ep-count></span>
          <button type="button" class="ep-close-btn" data-ep-action="close" aria-label="关闭">✕</button>
        </div>
      </header>

      <section class="ep-filters">
        <div class="ep-filter-row is-primary">
          <div class="ep-search-wrap">
            <input type="text" class="ep-search" data-ep-search placeholder="搜索装备名称、ID 或拼音首字母..." autocomplete="off">
            <button type="button" class="ep-search-clear" data-ep-action="clear-search" title="清空搜索" hidden>✕</button>
          </div>
          <div class="ep-sort-group">
            <label><span>排序</span>
              <select class="ep-select" data-ep-sort>
                <option value="quality">按品质</option>
                <option value="level">按等级</option>
                <option value="score">按评分</option>
                ${isWeapon ? '<option value="dps">按理论DPS</option><option value="interval">按攻速间隔</option><option value="range">按攻击距离</option>' : ''}
                <option value="name">按名称</option>
              </select>
            </label>
            <button type="button" class="ep-pill" data-ep-action="toggle-sort-dir">▼ 降序</button>
          </div>
          ${session.characterLevel > 0 ? `<button type="button" class="ep-pill ep-toggle-equipable" data-ep-action="toggle-equipable">仅看可穿戴 (≤LV${session.characterLevel})</button>` : ''}
          ${setSelectHtml}
          <button type="button" class="ep-btn-ghost" data-ep-action="reset-filters">重置筛选</button>
        </div>
        ${weaponCatRow}
        <div class="ep-filter-row">
          <div class="ep-pill-group" role="group" aria-label="品质筛选">
            <span class="ep-filter-label">品质</span>
            ${QUALITIES.map(q => `<button type="button" class="ep-pill ep-q-pill" data-ep-quality="${esc(q)}" style="--ep-q:${QUALITY_COLORS[q]}"><i></i>${esc(q)}</button>`).join('')}
            <button type="button" class="ep-pill ep-q-pill" data-ep-quality="random" style="--ep-q:#f0c45e"><i></i>随机</button>
          </div>
          <div class="ep-pill-group" role="group" aria-label="等级段筛选">
            <span class="ep-filter-label">等级</span>
            ${LEVEL_RANGES.map(r => `<button type="button" class="ep-pill${r.id === 'all' ? ' active' : ''}" data-ep-level="${r.id}">${esc(r.label)}</button>`).join('')}
          </div>
        </div>
      </section>

      <div class="ep-body">
        <div class="ep-list-pane" data-ep-list tabindex="0" aria-label="候选装备列表"></div>
        <div class="ep-detail-pane" data-ep-detail></div>
      </div>

      <footer class="ep-footer">
        <div class="ep-footer-left">
          ${session.onEditInItemSim ? '<button type="button" class="ep-btn-secondary" data-ep-action="edit-item">✎ 去物品模拟编辑</button>' : ''}
          ${session.currentItemId && session.onUnequip ? '<button type="button" class="ep-btn-danger" data-ep-action="unequip">卸下当前装备</button>' : ''}
        </div>
        <div class="ep-footer-right">
          <span class="ep-kbd-hint">双击列表项或按 Enter 直接穿戴</span>
          <button type="button" class="ep-btn-ghost" data-ep-action="close">取消</button>
          <button type="button" class="ep-btn-primary" data-ep-action="confirm">确认穿戴</button>
        </div>
      </footer>
    </div>`;

    bindDialogEvents(d, session);
    renderListRegion(session, true);
    d.showModal();
    d.querySelector('[data-ep-search]')?.focus({ preventScroll: true });
  }

  function bindDialogEvents(d, s) {
    const searchInput = d.querySelector('[data-ep-search]');
    const clearSearchBtn = d.querySelector('[data-ep-action="clear-search"]');
    searchInput?.addEventListener('input', () => {
      s.query = searchInput.value;
      if (clearSearchBtn) clearSearchBtn.hidden = !s.query;
      renderListRegion(s, true);
    });
    clearSearchBtn?.addEventListener('click', () => {
      s.query = '';
      if (searchInput) { searchInput.value = ''; searchInput.focus({ preventScroll: true }); }
      clearSearchBtn.hidden = true;
      renderListRegion(s, true);
    });

    d.querySelector('[data-ep-sort]')?.addEventListener('change', e => {
      s.sortBy = e.target.value;
      s.sortDir = s.sortBy === 'interval' || s.sortBy === 'name' ? 'asc' : 'desc';
      renderFilterBarStates(s);
      renderListRegion(s, true);
    });
    d.querySelector('[data-ep-set]')?.addEventListener('change', e => {
      s.setId = e.target.value;
      renderListRegion(s, true);
    });

    const listEl = d.querySelector('[data-ep-list]');
    listEl?.addEventListener('scroll', () => {
      if (listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 160) {
        appendNextPage(s);
      }
    });

    const confirmEquip = () => {
      const item = s.filtered.find(i => i.id === s.selectedId) || s.slotCandidates.find(i => i.id === s.selectedId);
      if (!item) return;
      const cb = s.onEquip;
      close();
      cb?.(item);
    };

    d.addEventListener('click', event => {
      const catBtn = event.target.closest('[data-ep-cat]');
      if (catBtn) {
        s.weaponCategory = catBtn.dataset.epCat;
        renderFilterBarStates(s);
        renderListRegion(s, true);
        return;
      }
      const handBtn = event.target.closest('[data-ep-hand]');
      if (handBtn) {
        s.handType = handBtn.dataset.epHand;
        renderFilterBarStates(s);
        renderListRegion(s, true);
        return;
      }
      const qBtn = event.target.closest('[data-ep-quality]');
      if (qBtn) {
        const q = qBtn.dataset.epQuality;
        if (s.qualities.has(q)) s.qualities.delete(q);
        else s.qualities.add(q);
        renderFilterBarStates(s);
        renderListRegion(s, true);
        return;
      }
      const lvBtn = event.target.closest('[data-ep-level]');
      if (lvBtn) {
        s.levelRange = lvBtn.dataset.epLevel;
        renderFilterBarStates(s);
        renderListRegion(s, true);
        return;
      }
      const row = event.target.closest('[data-ep-item-id]');
      if (row) {
        s.selectedId = row.dataset.epItemId;
        d.querySelectorAll('.ep-row.is-selected').forEach(el => el.classList.remove('is-selected'));
        row.classList.add('is-selected');
        renderDetailRegion(s);
        return;
      }
      const actionBtn = event.target.closest('[data-ep-action]');
      if (!actionBtn) return;
      const act = actionBtn.dataset.epAction;
      if (act === 'close') close();
      else if (act === 'confirm') confirmEquip();
      else if (act === 'unequip') {
        const cb = s.onUnequip;
        close();
        cb?.();
      } else if (act === 'edit-item') {
        const item = s.filtered.find(i => i.id === s.selectedId) || s.slotCandidates.find(i => i.id === s.selectedId);
        const cb = s.onEditInItemSim;
        if (item && cb) {
          close();
          cb(item);
        }
      } else if (act === 'toggle-equipable') {
        s.onlyEquipable = !s.onlyEquipable;
        renderFilterBarStates(s);
        renderListRegion(s, true);
      } else if (act === 'toggle-sort-dir') {
        s.sortDir = s.sortDir === 'asc' ? 'desc' : 'asc';
        renderFilterBarStates(s);
        renderListRegion(s, true);
      } else if (act === 'reset-filters') {
        s.query = '';
        s.weaponCategory = 'all';
        s.handType = 'all';
        s.qualities.clear();
        s.levelRange = 'all';
        s.onlyEquipable = false;
        s.setId = 'all';
        s.sortBy = 'quality';
        s.sortDir = 'desc';
        if (searchInput) searchInput.value = '';
        if (clearSearchBtn) clearSearchBtn.hidden = true;
        renderFilterBarStates(s);
        renderListRegion(s, true);
      }
    });

    listEl?.addEventListener('dblclick', event => {
      const row = event.target.closest('[data-ep-item-id]');
      if (!row) return;
      s.selectedId = row.dataset.epItemId;
      confirmEquip();
    });

    d.addEventListener('keydown', event => {
      if (!session) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        if (!s.filtered.length) return;
        event.preventDefault();
        const idx = s.filtered.findIndex(i => i.id === s.selectedId);
        const nextIdx = event.key === 'ArrowDown'
          ? Math.min(s.filtered.length - 1, idx + 1)
          : Math.max(0, idx <= 0 ? 0 : idx - 1);
        if (nextIdx >= s.renderedCount) appendNextPage(s);
        s.selectedId = s.filtered[nextIdx].id;
        d.querySelectorAll('.ep-row.is-selected').forEach(el => el.classList.remove('is-selected'));
        const nextRow = d.querySelector(`.ep-row[data-ep-item-id="${CSS.escape(s.selectedId)}"]`);
        if (nextRow) {
          nextRow.classList.add('is-selected');
          nextRow.scrollIntoView({ block: 'nearest' });
        }
        renderDetailRegion(s);
      } else if (event.key === 'Enter' && event.target !== d.querySelector('[data-ep-action="close"]')) {
        if (s.selectedId) {
          event.preventDefault();
          confirmEquip();
        }
      }
    });
  }

  window.MudEquipmentPicker = Object.freeze({ open, close });
})();
