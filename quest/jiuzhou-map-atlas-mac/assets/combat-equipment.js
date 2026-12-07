(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.MudCombatEquipment = api;
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const ROLE_SLOT_DEFS = Object.freeze([
    ['mainWeapon', '主武器'],
    ['offWeapon', '副武器'],
    ['head', '头部'],
    ['chest', '衣服'],
    ['inner', '内甲'],
    ['wrists', '护腕'],
    ['waist', '腰部'],
    ['legs', '裤子'],
    ['feet', '鞋子'],
    ['bracelet', '手镯'],
    ['necklace', '项链'],
    ['ring1', '戒指1'],
    ['ring2', '戒指2']
  ]);

  const ROLE_SLOT_KEYS = Object.freeze(ROLE_SLOT_DEFS.map(([k]) => k));
  const ROLE_SLOT_LABELS = Object.freeze(Object.fromEntries(ROLE_SLOT_DEFS));

  const WEAPON_CATEGORY_TO_ENGINE = Object.freeze({
    拳套: 'fist', 空手: 'fist', 拳脚: 'fist', fist: 'fist',
    剑: 'sword', 长剑: 'sword', sword: 'sword',
    刀: 'blade', blade: 'blade',
    枪: 'spear', 长枪: 'spear', spear: 'spear',
    棍: 'staff', 长棍: 'staff', staff: 'staff',
    鞭: 'whip', whip: 'whip',
    暗器: 'dart', dart: 'dart'
  });

  const ENGINE_TO_WEAPON_CATEGORY = Object.freeze({
    fist: '拳套', sword: '剑', blade: '刀', spear: '枪', staff: '棍', whip: '鞭', dart: '暗器'
  });

  const NATIVE_ATTR_DEFS = Object.freeze([
    ['force', '力道'],
    ['qi', '气劲'],
    ['bone', '根骨'],
    ['dex', '身法']
  ]);

  const DEFAULT_NATIVE_VALUE = 20;
  const DEFAULT_NATIVE_STATS = Object.freeze({
    force: DEFAULT_NATIVE_VALUE,
    qi: DEFAULT_NATIVE_VALUE,
    bone: DEFAULT_NATIVE_VALUE,
    dex: DEFAULT_NATIVE_VALUE
  });

  const DERIVED_ATTR_DEFS = Object.freeze([
    ['externalAttack', '外功攻击'],
    ['internalAttack', '内功攻击'],
    ['externalDefense', '外功防御'],
    ['internalDefense', '内功防御'],
    ['maxHp', '气血上限'],
    ['maxMp', '内力上限'],
    ['hit', '命中'],
    ['dodge', '闪避'],
    ['crit', '会心'],
    ['antiCrit', '御心'],
    ['parry', '招架']
  ]);

  // [engKey, zhKey, shortLabel, scoreWeightPerPct, mode]
  const COMBAT_MOD_DEFS = Object.freeze([
    ['attackSpeedBonus', '攻速加成', '攻速', 4, 'add'],
    ['outgoingDamageBonus', '造成伤害加成', '增伤', 5, 'mult_add'],
    ['damageReduction', '受到伤害减免', '减伤', 5, 'mult_sub'],
    ['outgoingHealingBonus', '造成治疗加成', '治疗', 2.5, 'mult_add'],
    ['incomingHealingBonus', '受到治疗加成', '受疗', 2.5, 'mult_add'],
    ['energyReturnChanceBonus', '普攻回内概率', '回内率', 2, 'add'],
    ['energyReturnRatioBonus', '普攻回内比例', '回内量', 6, 'add']
  ]);
  const DAMAGE_REDUCTION_MAX = 0.75;

  const DEFAULT_GROWTH_PARAMS = Object.freeze({
    standardFactor: 0.1,
    standardHalf: 85,
    qiFactor: 0.4,
    qiHalf: 15
  });

  const QUALITY_ORDER = Object.freeze(['白', '绿', '蓝', '紫', '金']);
  const QUALITY_VALUE_MULTIPLIERS = Object.freeze({ 白: 1, 绿: 1.2, 蓝: 1.4, 紫: 1.6, 金: 2 });

  function qualityRange(min, max, quality, enabledQualities) {
    const low = Math.round(Math.min(num(min), num(max)));
    const high = Math.round(Math.max(num(min), num(max)));
    const qualities = (Array.isArray(enabledQualities) && enabledQualities.length ? enabledQualities : QUALITY_ORDER)
      .filter((candidate, index, array) => QUALITY_ORDER.includes(candidate) && array.indexOf(candidate) === index);
    const ordered = qualities.length ? qualities : QUALITY_ORDER;
    const index = Math.max(0, ordered.indexOf(quality));
    if (ordered.length === 1) return { min: low, max: high };
    if (high - low + 1 < ordered.length) {
      const value = Math.round(low + (high - low) * (index / (ordered.length - 1)));
      return { min: value, max: value };
    }
    const size = Math.floor((high - low + 1) / ordered.length);
    const remainder = (high - low + 1) % ordered.length;
    const start = low + index * size + Math.min(index, remainder);
    const bandSize = size + (index < remainder ? 1 : 0);
    return { min: start, max: start + bandSize - 1 };
  }

  const num = (value, fallback = 0) => {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const round2 = value => Math.round(num(value) * 100) / 100;

  function normalizeNativeStats(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    return {
      force: Math.max(0, num(src.force, DEFAULT_NATIVE_VALUE)),
      qi: Math.max(0, num(src.qi, DEFAULT_NATIVE_VALUE)),
      bone: Math.max(0, num(src.bone, DEFAULT_NATIVE_VALUE)),
      dex: Math.max(0, num(src.dex, DEFAULT_NATIVE_VALUE))
    };
  }

  function normalizeAttackSegments(raw) {
    if (!raw || typeof raw !== 'object') {
      return { mode: 'fixed', fixedCount: 1, weights: [{ count: 1, weight: 100 }] };
    }
    const mode = raw.mode === 'weighted' ? 'weighted' : 'fixed';
    const fixedCount = clamp(Math.round(num(raw.fixedCount, 1)), 1, 8);
    const rawWeights = Array.isArray(raw.weights) ? raw.weights : [];
    const seen = new Map();
    for (const entry of rawWeights) {
      if (!entry || typeof entry !== 'object') continue;
      const count = clamp(Math.round(num(entry.count, 1)), 1, 8);
      const weight = Math.max(0, num(entry.weight, 0));
      seen.set(count, (seen.get(count) || 0) + weight);
    }
    let weights = [...seen.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([count, weight]) => ({ count, weight }));
    if (!weights.length) {
      weights = mode === 'weighted'
        ? [{ count: 2, weight: 100 }, { count: 3, weight: 50 }]
        : [{ count: fixedCount, weight: 100 }];
    }
    return { mode, fixedCount, weights };
  }

  function expectedAttackSegments(raw) {
    const cfg = normalizeAttackSegments(raw);
    if (cfg.mode !== 'weighted') return cfg.fixedCount;
    const valid = cfg.weights.filter(item => item.weight > 0);
    if (!valid.length) return cfg.fixedCount;
    const totalWeight = valid.reduce((sum, item) => sum + item.weight, 0);
    if (totalWeight <= 0) return cfg.fixedCount;
    return valid.reduce((sum, item) => sum + item.count * item.weight, 0) / totalWeight;
  }

  function rollAttackSegments(raw, rng) {
    const cfg = normalizeAttackSegments(raw);
    if (cfg.mode !== 'weighted') return cfg.fixedCount;
    const valid = cfg.weights.filter(item => item.weight > 0);
    if (!valid.length) return cfg.fixedCount;
    const totalWeight = valid.reduce((sum, item) => sum + item.weight, 0);
    if (totalWeight <= 0) return cfg.fixedCount;
    const roll = (typeof rng === 'function' ? rng() : Math.random()) * totalWeight;
    let cursor = 0;
    for (const item of valid) {
      cursor += item.weight;
      if (roll < cursor) return item.count;
    }
    return valid[valid.length - 1].count;
  }

  function formatAttackSegmentsSummary(raw) {
    const cfg = normalizeAttackSegments(raw);
    if (cfg.mode !== 'weighted') return `${cfg.fixedCount}段`;
    const valid = cfg.weights.filter(item => item.weight > 0);
    if (!valid.length) return `${cfg.fixedCount}段`;
    if (valid.length === 1) return `${valid[0].count}段`;
    const min = valid[0].count;
    const max = valid[valid.length - 1].count;
    return `${min}-${max}段(均${expectedAttackSegments(cfg).toFixed(2)})`;
  }

  function derivedFromNative(level, nativeStats, growthParams = DEFAULT_GROWTH_PARAMS, martialCtx = null) {
    const lv = Math.max(1, num(level, 1));
    const n = normalizeNativeStats(nativeStats);
    const gp = { ...DEFAULT_GROWTH_PARAMS, ...(growthParams && typeof growthParams === 'object' ? growthParams : {}) };
    const stdDenom = lv + num(gp.standardHalf, 85);
    const qiDenom = lv + num(gp.qiHalf, 15);
    const stdRate = stdDenom === 0 ? 0 : num(gp.standardFactor, 0.1) * lv / stdDenom;
    const qiRate = qiDenom === 0 ? 0 : num(gp.qiFactor, 0.4) * lv / qiDenom;
    const mc = martialCtx && typeof martialCtx === 'object' ? martialCtx : null;
    const rtLv = mc ? Math.max(0, num(mc.routineLevel, 0)) : 0;
    const inLv = mc ? Math.max(0, num(mc.internalLevel, 0)) : 0;
    const lgLv = mc ? Math.max(0, num(mc.lightnessLevel, 0)) : 0;
    const rtM = mc ? num(mc.routineMult, 1) : 1;
    const inM = mc ? num(mc.internalMult, 1) : 1;
    const lgM = mc ? num(mc.lightnessMult, 1) : 1;
    const rtC = mc?.routineCoeffs || {};
    const inC = mc?.internalCoeffs || {};
    const lgC = mc?.lightnessCoeffs || {};
    const core = (base, terms) => base + terms.reduce((sum, t) => sum + (num(t.c, 0) * t.lv / 100) * t.m, 0);
    return {
      externalAttack: core(20, [{c: rtC.wai, lv: rtLv, m: rtM}]) * (1 + n.force * 0.005 + 0.1 + stdRate),
      internalAttack: core(20, [{c: rtC.nei, lv: rtLv, m: rtM}]) * (1 + n.qi * 0.006 + 0.1 + stdRate),
      externalDefense: core(20, [{c: inC.wai_def ?? inC.wai, lv: inLv, m: inM}]) * (1 + n.force * 0.003 + n.bone * 0.006 + 0.1 + stdRate),
      internalDefense: core(20, [{c: inC.nei_def ?? inC.nei, lv: inLv, m: inM}]) * (1 + n.bone * 0.006 + n.qi * 0.003 + 0.1 + stdRate),
      maxHp: core(300, [{c: inC.qi, lv: inLv, m: inM}]) * (1 + n.bone * 0.01 + 0.1 + qiRate) + lv * 50,
      maxMp: core(100, [{c: inC.neili, lv: inLv, m: inM}]) * (1 + n.qi * 0.016 + 0.8 + stdRate),
      hit: core(10, [{c: lgC.hit, lv: lgLv, m: lgM}, {c: rtC.hit, lv: rtLv, m: rtM}]) * (1 + n.dex * 0.007 + 0.05 + stdRate),
      dodge: core(10, [{c: lgC.dodge, lv: lgLv, m: lgM}]) * (1 + n.dex * 0.006 - 0.1 + stdRate),
      crit: core(10, [{c: lgC.crit, lv: lgLv, m: lgM}, {c: rtC.crit, lv: rtLv, m: rtM}]) * (1 + n.dex * 0.005 - 0.05 + stdRate),
      antiCrit: core(10, [{c: inC.non_crit, lv: inLv, m: inM}]) * (1 + n.bone * 0.005 + 0.2 + stdRate),
      parry: core(10, [{c: lgC.parry, lv: lgLv, m: lgM}, {c: rtC.parry, lv: rtLv, m: rtM}]) * (1 + n.dex * 0.006 + 0.05 + stdRate)
    };
  }

  function itemAcceptsSlot(item, roleSlot) {
    if (!item || typeof item !== 'object') return false;
    const isWeapon = item.slot === 'weapon' || ['主手', '单手', '双手', '副手'].includes(item.handType);
    if (roleSlot === 'mainWeapon') return isWeapon && item.handType !== '副手';
    if (roleSlot === 'offWeapon') return isWeapon && item.handType !== '双手' && item.handType !== '主手';
    if (roleSlot === 'ring1' || roleSlot === 'ring2') return item.slot === 'ring1' || item.slot === 'ring2';
    return item.slot === roleSlot;
  }

  function isTwoHandedWeapon(item) {
    if (!item) return false;
    return (item.slot === 'weapon' || ['主手', '单手', '双手', '副手'].includes(item.handType))
      && (item.handType === '双手' || item.equipType === '双手');
  }

  function createRng(seed) {
    let state = (Math.floor(num(seed, Date.now())) >>> 0) || 1;
    return () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generateRandomItemInstance(item, seed = Date.now()) {
    if (!item || item.equipmentMode !== 'random' || !item.randomConfig) return null;
    const cfg = item.randomConfig;
    const rng = createRng(seed);
    const qualityEntries = QUALITY_ORDER
      .map(q => ({ quality: q, weight: Math.max(0, num(cfg.qualityWeights?.[q])) }))
      .filter(e => e.weight > 0);
    let quality = item.quality || '白';
    if (qualityEntries.length) {
      const total = qualityEntries.reduce((s, e) => s + e.weight, 0);
      let roll = rng() * total;
      quality = qualityEntries[qualityEntries.length - 1].quality;
      for (const e of qualityEntries) {
        if (roll < e.weight) { quality = e.quality; break; }
        roll -= e.weight;
      }
    }
    const enabledQualities = qualityEntries.length ? qualityEntries.map(e => e.quality) : ['白'];
    const qualityMult = QUALITY_VALUE_MULTIPLIERS[quality] || 1;
    const instance = JSON.parse(JSON.stringify(item));
    instance.templateId = item.id;
    instance.quality = quality;
    const standardValue = Math.max(0, Math.floor(num(cfg.standardValue, num(item.value?.silver, 0))));
    instance.value = { silver: Math.round(standardValue * qualityMult) };
    instance.stats = {};
    instance.statPercents = {};
    instance.nativeStats = {};
    instance.nativePercents = {};
    instance.combatStats = {};

    const groups = ['nativeStats', 'nativePercents', 'stats', 'statPercents', 'combatStats'];
    const guaranteed = [];
    const optional = [];
    for (const group of groups) {
      const attrs = cfg.attributes?.[group] || {};
      for (const [key, rule] of Object.entries(attrs)) {
        if (!rule || rule.mode === 'none') continue;
        if (rule.mode === 'guaranteed') guaranteed.push({ group, key, rule });
        else if (rule.mode === 'chance') {
          const chance = clamp(num(rule.baseChance) * qualityMult, 0, 100);
          if (rng() * 100 < chance) optional.push({ group, key, rule });
        }
      }
    }
    const maxOptional = num(cfg.maxOptional, 0);
    if (maxOptional > 0 && optional.length > maxOptional) {
      for (let i = optional.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [optional[i], optional[j]] = [optional[j], optional[i]];
      }
      optional.length = maxOptional;
    }
    const optionalKeys = [];
    for (const entry of [...guaranteed, ...optional]) {
      const r = qualityRange(entry.rule.min, entry.rule.max, quality, enabledQualities);
      const low = Math.min(r.min, r.max);
      const high = Math.max(r.min, r.max);
      const val = clamp(Math.round(low + (high - low) * rng()), Math.round(low), Math.round(high));
      instance[entry.group][entry.key] = val;
      if (entry.rule.mode === 'chance') optionalKeys.push(`${entry.group}:${entry.key}`);
    }
    instance.randomInstance = { quality, seed, optionalKeys, generatedAt: new Date().toISOString() };
    return instance;
  }

  function resolveUnitEquippedItems(unitConfig, itemStoreData) {
    const equipped = unitConfig?.equipped && typeof unitConfig.equipped === 'object' ? unitConfig.equipped : {};
    const instances = unitConfig?.equippedInstances && typeof unitConfig.equippedInstances === 'object' ? unitConfig.equippedInstances : {};
    const items = Array.isArray(itemStoreData?.items) ? itemStoreData.items : [];
    const itemMap = new Map(items.map(item => [item.id, item]));
    const resolved = {};
    for (const slot of ROLE_SLOT_KEYS) {
      const itemId = String(equipped[slot] || '');
      if (!itemId) continue;
      const inst = instances[slot];
      const template = itemMap.get(itemId);
      const useRandomInstance = Boolean(
        inst && typeof inst === 'object'
        && (inst.templateId === itemId || inst.id === itemId)
        && (!template || template.equipmentMode === 'random')
      );
      if (useRandomInstance) {
        // Keep latest template metadata & combatProfile synced while preserving rolled stats for random items
        resolved[slot] = template
          ? {
            ...inst,
            name: template.name || inst.name,
            iconId: template.iconId ?? inst.iconId,
            equipmentMode: template.equipmentMode,
            slot: template.slot ?? inst.slot,
            setId: template.setId ?? inst.setId,
            levelReq: template.levelReq ?? inst.levelReq,
            handType: template.handType ?? inst.handType,
            equipType: template.equipType ?? inst.equipType,
            weaponCategory: template.weaponCategory ?? inst.weaponCategory,
            combatProfile: template.combatProfile ?? inst.combatProfile
          }
          : inst;
      } else if (template) {
        resolved[slot] = template;
      }
    }
    return resolved;
  }

  function computeUnitEffectiveStats(unitConfig, itemStoreData, growthParams = DEFAULT_GROWTH_PARAMS) {
    const level = Math.max(1, Math.round(num(unitConfig?.level, 1)));
    const nativeBase = normalizeNativeStats(unitConfig?.nativeStats);
    const resolvedBySlot = resolveUnitEquippedItems(unitConfig, itemStoreData);
    const equippedList = Object.entries(resolvedBySlot).map(([slot, item]) => ({ slot, item }));
    const sets = Array.isArray(itemStoreData?.sets) ? itemStoreData.sets : [];

    // 1. Collect native fixed & percent, derived fixed & percent, and combat mechanic modifiers from equipped items + active numeric set tiers
    const equipNativeFixed = { force: 0, qi: 0, bone: 0, dex: 0 };
    const equipNativePct = { force: 0, qi: 0, bone: 0, dex: 0 };
    const directFixed = Object.fromEntries(DERIVED_ATTR_DEFS.map(([k]) => [k, 0]));
    const directPct = Object.fromEntries(DERIVED_ATTR_DEFS.map(([k]) => [k, 0]));
    const combatPctByEng = Object.fromEntries(COMBAT_MOD_DEFS.map(([k]) => [k, 0]));
    const combatPctTotals = Object.fromEntries(COMBAT_MOD_DEFS.map(([, zh]) => [zh, 0]));
    const levelWarnings = [];

    for (const { slot, item } of equippedList) {
      if (num(item.levelReq, 0) > level) {
        levelWarnings.push({ slot, itemId: item.id, name: item.name, levelReq: num(item.levelReq, 0) });
      }
      for (const [engKey, zhKey] of NATIVE_ATTR_DEFS) {
        equipNativeFixed[engKey] += num(item.nativeStats?.[zhKey], 0);
        equipNativePct[engKey] += num(item.nativePercents?.[zhKey], 0);
      }
      for (const [engKey, zhKey] of DERIVED_ATTR_DEFS) {
        directFixed[engKey] += num(item.stats?.[zhKey], 0);
        directPct[engKey] += num(item.statPercents?.[zhKey], 0);
      }
      for (const [engKey, zhKey] of COMBAT_MOD_DEFS) {
        const v = num(item.combatStats?.[zhKey], 0);
        combatPctByEng[engKey] += v;
        combatPctTotals[zhKey] += v;
      }
    }

    // Active set bonuses (numeric tiers)
    const setCounts = new Map();
    for (const { item } of equippedList) {
      if (item.setId) setCounts.set(item.setId, (setCounts.get(item.setId) || 0) + 1);
    }
    const activeSets = [];
    for (const [setId, count] of setCounts.entries()) {
      const set = sets.find(s => s.id === setId);
      if (!set) continue;
      const unlockedTiers = (set.tiers || []).filter(tier => count >= num(tier.count, 999));
      if (unlockedTiers.length) {
        activeSets.push({ id: set.id, name: set.name, count, unlockedTiers });
      }
      for (const tier of unlockedTiers) {
        if (tier.kind !== 'numeric') continue;
        for (const [engKey, zhKey] of NATIVE_ATTR_DEFS) {
          equipNativeFixed[engKey] += num(tier.fixedStats?.[zhKey], 0);
          equipNativePct[engKey] += num(tier.percentStats?.[zhKey], 0);
        }
        for (const [engKey, zhKey] of DERIVED_ATTR_DEFS) {
          directFixed[engKey] += num(tier.fixedStats?.[zhKey], 0);
          directPct[engKey] += num(tier.percentStats?.[zhKey], 0);
        }
        for (const [engKey, zhKey] of COMBAT_MOD_DEFS) {
          const v = num(tier.combatStats?.[zhKey], 0);
          combatPctByEng[engKey] += v;
          combatPctTotals[zhKey] += v;
        }
      }
    }

    // 2. Compute final native & native-driven derived delta relative to DEFAULT_NATIVE_VALUE (20)
    const nativeFinal = {};
    const nativeBonus = {};
    for (const [engKey] of NATIVE_ATTR_DEFS) {
      const total = round2((nativeBase[engKey] + equipNativeFixed[engKey]) * (1 + equipNativePct[engKey] / 100));
      nativeFinal[engKey] = Math.max(0, total);
      nativeBonus[engKey] = round2(nativeFinal[engKey] - nativeBase[engKey]);
    }
    const baselineDerived = derivedFromNative(level, DEFAULT_NATIVE_STATS, growthParams);
    const nativeDerived = derivedFromNative(level, nativeFinal, growthParams);

    const bare = {};
    const bonus = {};
    const final = {};
    for (const [engKey] of DERIVED_ATTR_DEFS) {
      const bareVal = num(unitConfig?.[engKey], 0);
      bare[engKey] = bareVal;
      const nativeDelta = nativeDerived[engKey] - baselineDerived[engKey];
      const afterNative = Math.max(0, bareVal + nativeDelta);
      const equipDelta = directFixed[engKey] + afterNative * (directPct[engKey] / 100);
      const totalBonus = round2(nativeDelta + equipDelta);
      const minVal = engKey === 'maxHp' ? 1 : 0;
      const finalVal = Math.max(minVal, engKey === 'maxHp' || engKey === 'maxMp'
        ? Math.round(bareVal + totalBonus)
        : round2(bareVal + totalBonus));
      bonus[engKey] = round2(finalVal - bareVal);
      final[engKey] = finalVal;
    }

    // 3. Compute final 7 combat mechanic modifiers (1a: linear sum per category, damage reduction capped at 75%)
    const round4 = v => Math.round(num(v) * 10000) / 10000;
    const rawAs = num(unitConfig?.attackSpeedBonus, 0);
    const addAs = combatPctByEng.attackSpeedBonus / 100;
    bare.attackSpeedBonus = round4(rawAs);
    bonus.attackSpeedBonus = round4(addAs);
    final.attackSpeedBonus = Math.max(-0.9, round4(rawAs + addAs));

    const rawErC = num(unitConfig?.energyReturnChanceBonus, 0);
    const addErC = combatPctByEng.energyReturnChanceBonus / 100;
    bare.energyReturnChanceBonus = round4(rawErC);
    bonus.energyReturnChanceBonus = round4(addErC);
    final.energyReturnChanceBonus = round4(rawErC + addErC);

    const rawErR = num(unitConfig?.energyReturnRatioBonus, 0);
    const addErR = combatPctByEng.energyReturnRatioBonus / 100;
    bare.energyReturnRatioBonus = round4(rawErR);
    bonus.energyReturnRatioBonus = round4(addErR);
    final.energyReturnRatioBonus = round4(rawErR + addErR);

    const rawOutDmg = Math.max(0, num(unitConfig?.outgoingDamageMultiplier, 1));
    bare.outgoingDamageMultiplier = round4(rawOutDmg);
    final.outgoingDamageMultiplier = Math.max(0, round4(rawOutDmg * Math.max(0, 1 + combatPctByEng.outgoingDamageBonus / 100)));
    bonus.outgoingDamageMultiplier = round4(final.outgoingDamageMultiplier - bare.outgoingDamageMultiplier);

    const rawInDmg = Math.max(0, num(unitConfig?.incomingDamageMultiplier, 1));
    const rawReductionRatio = combatPctByEng.damageReduction / 100;
    const damageReductionCapped = rawReductionRatio > DAMAGE_REDUCTION_MAX;
    const appliedReductionRatio = clamp(rawReductionRatio, -5, DAMAGE_REDUCTION_MAX);
    bare.incomingDamageMultiplier = round4(rawInDmg);
    final.incomingDamageMultiplier = Math.max(0, round4(rawInDmg * Math.max(1 - DAMAGE_REDUCTION_MAX, 1 - appliedReductionRatio)));
    bonus.incomingDamageMultiplier = round4(final.incomingDamageMultiplier - bare.incomingDamageMultiplier);

    const rawOutHeal = Math.max(0, num(unitConfig?.outgoingHealingMultiplier, 1));
    bare.outgoingHealingMultiplier = round4(rawOutHeal);
    final.outgoingHealingMultiplier = Math.max(0, round4(rawOutHeal * Math.max(0, 1 + combatPctByEng.outgoingHealingBonus / 100)));
    bonus.outgoingHealingMultiplier = round4(final.outgoingHealingMultiplier - bare.outgoingHealingMultiplier);

    const rawInHeal = Math.max(0, num(unitConfig?.incomingHealingMultiplier, 1));
    bare.incomingHealingMultiplier = round4(rawInHeal);
    final.incomingHealingMultiplier = Math.max(0, round4(rawInHeal * Math.max(0, 1 + combatPctByEng.incomingHealingBonus / 100)));
    bonus.incomingHealingMultiplier = round4(final.incomingHealingMultiplier - bare.incomingHealingMultiplier);

    for (const [, zh] of COMBAT_MOD_DEFS) {
      combatPctTotals[zh] = round2(combatPctTotals[zh]);
    }

    return {
      nativeBase,
      nativeBonus,
      nativeFinal,
      bare,
      bonus,
      final,
      combatPctTotals,
      damageReductionCapped,
      equippedBySlot: resolvedBySlot,
      equippedCount: equippedList.length,
      activeSets,
      levelWarnings,
      rawEquipmentLayer: {
        nativeFlat: { ...equipNativeFixed },
        nativePct: Object.fromEntries(Object.entries(equipNativePct).map(([k, v]) => [k, v / 100])),
        derivedFlat: { ...directFixed },
        derivedPct: Object.fromEntries(Object.entries(directPct).map(([k, v]) => [k, v / 100])),
        combatMods: {
          attackSpeedBonus: combatPctByEng.attackSpeedBonus / 100,
          energyReturnChanceBonus: combatPctByEng.energyReturnChanceBonus / 100,
          energyReturnRatioBonus: combatPctByEng.energyReturnRatioBonus / 100,
          outgoingDamageBonus: combatPctByEng.outgoingDamageBonus / 100,
          damageReduction: combatPctByEng.damageReduction / 100,
          outgoingHealingBonus: combatPctByEng.outgoingHealingBonus / 100,
          incomingHealingBonus: combatPctByEng.incomingHealingBonus / 100
        }
      }
    };
  }

  const QUALITY_RANK = Object.freeze({ 金: 5, 紫: 4, 蓝: 3, 绿: 2, 白: 1 });
  const QUALITY_COLORS = Object.freeze({ 白: '#d7d7d7', 绿: '#42d66b', 蓝: '#4aa3ff', 紫: '#c05cff', 金: '#ffc928' });
  const SCORE_WEIGHTS = Object.freeze({
    力道: 1, 气劲: 1, 根骨: 1, 身法: 1,
    外功攻击: 1, 内功攻击: 1, 外功防御: 0.8, 内功防御: 0.8,
    气血上限: 0.04, 内力上限: 0.06, 命中: 1.2, 闪避: 1.2, 会心: 1.5, 御心: 1.3, 招架: 1.1
  });
  const RATING_BASELINE = Object.freeze({ level: 40, force: 100, qi: 100, bone: 100, dex: 100 });
  const BASIC_ATTACK_OVERRIDE_KEYS = Object.freeze([
    'interval', 'range', 'breakLayers', 'power', 'externalPower', 'internalPower',
    'externalRatio', 'internalRatio', 'area', 'targetCount', 'secondaryMultiplier',
    'canCrit', 'canParry'
  ]);
  const VALID_AREAS = Object.freeze(['single', 'row', 'column', 'cross', 'around', 'frontline', 'random', 'all']);
  const AREA_LABELS = Object.freeze({
    single: '单体', row: '同排', column: '同列', cross: '十字',
    around: '周围', frontline: '前排', random: '随机多目标', all: '全体'
  });

  function normalizeBasicAttackOverride(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const out = {};
    let hasAny = false;
    for (const key of BASIC_ATTACK_OVERRIDE_KEYS) {
      if (raw[key] === undefined || raw[key] === null || raw[key] === '') continue;
      if (key === 'canCrit' || key === 'canParry') {
        out[key] = Boolean(raw[key]);
        hasAny = true;
      } else if (key === 'area') {
        if (VALID_AREAS.includes(raw[key])) {
          out[key] = raw[key];
          hasAny = true;
        }
      } else {
        const val = Number(raw[key]);
        if (Number.isFinite(val)) {
          out[key] = val;
          hasAny = true;
        }
      }
    }
    return hasAny ? out : null;
  }

  function applyBasicAttackOverride(hand, override) {
    if (!hand || typeof hand !== 'object') return hand;
    const clean = normalizeBasicAttackOverride(override);
    if (!clean) return hand;
    const next = { ...hand };
    if (clean.interval !== undefined) next.interval = Math.max(0.05, clean.interval);
    if (clean.range !== undefined) next.range = clamp(Math.round(clean.range), 1, 5);
    if (clean.breakLayers !== undefined) next.breakLayers = clamp(Math.round(clean.breakLayers), 0, 2);
    if (clean.power !== undefined) next.power = Math.max(0, clean.power);
    if (clean.externalPower !== undefined) next.externalPower = clean.externalPower;
    if (clean.internalPower !== undefined) next.internalPower = clean.internalPower;
    if (clean.externalRatio !== undefined) next.externalRatio = Math.max(0, clean.externalRatio);
    if (clean.internalRatio !== undefined) next.internalRatio = Math.max(0, clean.internalRatio);
    if (clean.area !== undefined) next.area = clean.area;
    if (clean.targetCount !== undefined) next.targetCount = clamp(Math.round(clean.targetCount), 1, 9);
    if (clean.secondaryMultiplier !== undefined) next.secondaryMultiplier = Math.max(0, clean.secondaryMultiplier);
    if (clean.canCrit !== undefined) next.canCrit = clean.canCrit;
    if (clean.canParry !== undefined) next.canParry = clean.canParry;
    next.hasOverride = true;
    return next;
  }

  function scoreEquipmentItem(item) {
    if (!item || typeof item !== 'object') return 0;
    const baseDerived = derivedFromNative(RATING_BASELINE.level, RATING_BASELINE);
    const nativeWithItem = { ...RATING_BASELINE };
    let score = 0;
    for (const [key, cn] of NATIVE_ATTR_DEFS) {
      const fixed = num(item.nativeStats?.[cn], 0);
      const pct = num(item.nativePercents?.[cn], 0);
      const nextVal = (RATING_BASELINE[key] + fixed) * (1 + pct / 100);
      nativeWithItem[key] = nextVal;
      score += (nextVal - RATING_BASELINE[key]) * (SCORE_WEIGHTS[cn] || 1);
    }
    const nextDerived = derivedFromNative(RATING_BASELINE.level, nativeWithItem);
    for (const [key, cn] of DERIVED_ATTR_DEFS) {
      const direct = num(item.stats?.[cn], 0);
      const pct = num(item.statPercents?.[cn], 0);
      const delta = (num(nextDerived[key]) - num(baseDerived[key])) + direct + num(baseDerived[key]) * pct / 100;
      score += delta * (SCORE_WEIGHTS[cn] || 0);
    }
    for (const [, cn, , weight] of COMBAT_MOD_DEFS) {
      score += num(item.combatStats?.[cn], 0) * weight;
    }
    score += num(item.scoreAdjustment, 0);
    return Math.round(score * 10) / 10;
  }

  const DEFAULT_DPS_FORMULA = Object.freeze({
    profile: 'current_safe',
    hitLevelRate: 0.004,
    hitOffset: 0.5,
    hitMin: 0.25,
    hitMax: 0.98,
    parryLevelRate: 0.004,
    parryScale: 0.5,
    parryMin: 0.02,
    parryMax: 0.5,
    parryDamageMultiplier: 0.2,
    baseDamage: 30,
    baseDamagePerLevel: 0.3,
    fixedDamageMultiplier: 1.5,
    externalDefenseConstant: 80,
    internalDefenseConstant: 70,
    varianceMin: 0.95,
    varianceMax: 1.05,
    minDamage: 1,
    attackIntervalMin: 0.4,
    attackIntervalMax: 8
  });

  function resolveDpsFormula(formulaInput) {
    const raw = formulaInput && typeof formulaInput === 'object'
      ? (formulaInput.params && typeof formulaInput.params === 'object' ? formulaInput.params : formulaInput)
      : {};
    const out = { ...DEFAULT_DPS_FORMULA };
    for (const key of Object.keys(DEFAULT_DPS_FORMULA)) {
      if (key === 'profile') {
        if (raw.profile === 'legacy_exact' || raw.profile === 'current_safe') out.profile = raw.profile;
      } else if (raw[key] !== undefined && Number.isFinite(Number(raw[key]))) {
        out[key] = Number(raw[key]);
      }
    }
    return out;
  }

  function computeSingleTargetNonCritDps(hand, attacker, defender, formulaInput) {
    const f = resolveDpsFormula(formulaInput);
    const safe = f.profile !== 'legacy_exact';
    const ratioGuard = (a, b) => (a + b <= 0 ? 0.5 : a / (a + b));
    const lvDiff = num(attacker.level, 40) - num(defender.level, 40);
    const hitRaw = ratioGuard(Math.max(0, num(attacker.hit)), Math.max(0, num(defender.dodge)))
      * (1 + lvDiff * f.hitLevelRate) + f.hitOffset;
    const hitChance = safe ? clamp(hitRaw, f.hitMin, f.hitMax) : hitRaw;
    const parryRaw = ratioGuard(Math.max(0, num(defender.parry)), Math.max(0, num(attacker.hit)))
      * (1 - lvDiff * f.parryLevelRate) * f.parryScale;
    const parryChance = hand.canParry === false ? 0 : (safe ? clamp(parryRaw, f.parryMin, f.parryMax) : parryRaw);
    const expectedParryMult = 1 + parryChance * (f.parryDamageMultiplier - 1);

    const extR = Math.max(0, num(hand.externalRatio, 100));
    const intR = Math.max(0, num(hand.internalRatio, 0));
    const ratioSum = extR + intR;
    const extWeight = ratioSum > 0 ? extR / ratioSum : 1;
    const intWeight = ratioSum > 0 ? intR / ratioSum : 0;

    const extTerm = Math.max(0, num(attacker.externalAttack) + num(hand.externalPower))
      / Math.max(0.000001, num(defender.externalDefense) + f.externalDefenseConstant);
    const intTerm = Math.max(0, num(attacker.internalAttack) + num(hand.internalPower))
      / Math.max(0.000001, num(defender.internalDefense) + f.internalDefenseConstant);
    const moduleVal = f.profile === 'legacy_exact'
      ? extTerm + intTerm
      : extTerm * extWeight + intTerm * intWeight;

    const levelBase = f.baseDamage + num(attacker.level, 40) * f.baseDamagePerLevel;
    const meanVariance = (f.varianceMin + f.varianceMax) / 2;
    const rawOnHit = levelBase * moduleVal * f.fixedDamageMultiplier
      * Math.max(0, num(hand.power, 1)) * expectedParryMult * meanVariance
      * Math.max(0, num(attacker.outgoingDamageMultiplier, 1))
      * Math.max(0, num(defender.incomingDamageMultiplier, 1));
    const averageOnHit = f.profile === 'legacy_exact' ? Math.max(1, rawOnHit) : Math.max(f.minDamage, rawOnHit);
    const expectedPerSegment = hitChance * averageOnHit;
    const expectedSegments = hand.attackSegments ? expectedAttackSegments(hand.attackSegments) : 1;
    const expectedPerAttack = expectedPerSegment * expectedSegments;
    const interval = clamp(
      Math.max(0.001, num(hand.interval, 1.5)) / Math.max(0.1, 1 + num(attacker.attackSpeedBonus, 0)),
      f.attackIntervalMin,
      f.attackIntervalMax
    );
    return {
      dps: Math.round((expectedPerAttack / interval) * 100) / 100,
      interval: Math.round(interval * 100) / 100,
      attacksPerSecond: Math.round((1 / interval) * 100) / 100,
      expectedSegments: Math.round(expectedSegments * 100) / 100,
      expectedPerAttack: Math.round(expectedPerAttack * 100) / 100,
      hitChance,
      parryChance,
      critIncluded: false
    };
  }

  // 4a: Median guaranteed-rule item projection for unrolled random templates
  function representativeItemForDps(item) {
    if (!item || item.equipmentMode !== 'random' || item.randomInstance) {
      return { item, isApproximate: false };
    }
    const cfg = item.randomConfig || {};
    const out = {
      ...item,
      nativeStats: {},
      nativePercents: {},
      stats: {},
      statPercents: {},
      combatStats: {}
    };
    const groups = ['nativeStats', 'nativePercents', 'stats', 'statPercents', 'combatStats'];
    for (const group of groups) {
      const rules = cfg.attributes?.[group] || {};
      for (const [key, rule] of Object.entries(rules)) {
        if (!rule || rule.mode !== 'guaranteed') continue;
        const low = Math.min(num(rule.min), num(rule.max));
        const high = Math.max(num(rule.min), num(rule.max));
        out[group][key] = (low + high) / 2;
      }
    }
    return { item: out, isApproximate: true };
  }

  // 3a + 4a: Single weapon theoretical basic-attack DPS on fixed LV40 / 100-native baseline
  function estimateItemTheoreticalDps(item, formulaInput, options = {}) {
    if (!item || typeof item !== 'object') return null;
    const isWeapon = item.slot === 'weapon' || ['主手', '单手', '双手', '副手'].includes(item.handType);
    if (!isWeapon) return null;
    const { item: evalItem, isApproximate } = representativeItemForDps(item);
    const hand = handPatchFromEquippedWeapon(evalItem);
    const growthParams = options.growthParams || (formulaInput?.params || formulaInput) || DEFAULT_GROWTH_PARAMS;
    const base = { ...RATING_BASELINE };
    const baseDerived = derivedFromNative(base.level, base, growthParams);

    const nextNative = { ...base };
    for (const [engKey, zhKey] of NATIVE_ATTR_DEFS) {
      const fixed = num(evalItem.nativeStats?.[zhKey], 0);
      const pct = num(evalItem.nativePercents?.[zhKey], 0);
      nextNative[engKey] = Math.max(0, (base[engKey] + fixed) * (1 + pct / 100));
    }
    const withNative = derivedFromNative(base.level, nextNative, growthParams);
    const attacker = {
      level: base.level,
      attackSpeedBonus: num(evalItem.combatStats?.['攻速加成'], 0) / 100,
      outgoingDamageMultiplier: Math.max(0, 1 + num(evalItem.combatStats?.['造成伤害加成'], 0) / 100)
    };
    for (const [engKey, zhKey] of DERIVED_ATTR_DEFS) {
      const direct = num(evalItem.stats?.[zhKey], 0);
      const pct = num(evalItem.statPercents?.[zhKey], 0);
      attacker[engKey] = Math.max(0, num(withNative[engKey]) + direct + num(withNative[engKey]) * pct / 100);
    }
    const defender = {
      level: base.level,
      ...baseDerived,
      incomingDamageMultiplier: 1
    };
    const res = computeSingleTargetNonCritDps(hand, attacker, defender, formulaInput);
    return { ...res, isApproximate, baselineLevel: base.level };
  }

  // 5a: Item Simulator Role Panel live basic-attack DPS vs same-level, same-native-base bare target
  function estimateCharacterBasicDps(character, statsResult, equippedBySlot, formulaInput) {
    const lv = Math.max(1, Math.round(num(character?.level, 1)));
    const baseNative = {
      force: num(character?.force, 13),
      qi: num(character?.qi, 13),
      bone: num(character?.bone, 13),
      dex: num(character?.dex, 13)
    };
    const growthParams = (formulaInput?.params || formulaInput) || DEFAULT_GROWTH_PARAMS;
    const bareDerived = derivedFromNative(lv, baseNative, growthParams);
    const defender = {
      level: lv,
      ...bareDerived,
      incomingDamageMultiplier: 1
    };
    const mainItem = equippedBySlot?.mainWeapon || null;
    const offItem = isTwoHandedWeapon(mainItem) ? null : (equippedBySlot?.offWeapon || null);
    const activeItem = mainItem || offItem || null;
    const activeHand = activeItem ? handPatchFromEquippedWeapon(activeItem) : bareFistHand();
    const sourceLabel = mainItem ? '主武器' : offItem ? '副武器接替' : '空手拳脚';

    const fin = statsResult?.final || {};
    const cPct = statsResult?.combatPctTotals || {};
    const attacker = {
      level: lv,
      externalAttack: num(fin['外功攻击'], bareDerived.externalAttack),
      internalAttack: num(fin['内功攻击'], bareDerived.internalAttack),
      hit: num(fin['命中'], bareDerived.hit),
      attackSpeedBonus: num(cPct['攻速加成'], 0) / 100,
      outgoingDamageMultiplier: Math.max(0, 1 + num(cPct['造成伤害加成'], 0) / 100)
    };
    const bareAttacker = {
      level: lv,
      ...bareDerived,
      attackSpeedBonus: 0,
      outgoingDamageMultiplier: 1
    };
    const current = computeSingleTargetNonCritDps(activeHand, attacker, defender, formulaInput);
    const bare = computeSingleTargetNonCritDps(bareFistHand(), bareAttacker, defender, formulaInput);
    const deltaPct = bare.dps > 0 ? Math.round(((current.dps - bare.dps) / bare.dps) * 1000) / 10 : 0;
    return {
      ...current,
      bareDps: bare.dps,
      deltaPct,
      weaponName: activeHand.name || '拳脚',
      sourceLabel
    };
  }

  const searchIndexCache = new Map();
  function itemSearchIndex(item) {
    const name = String(item?.name || '');
    const idText = String(item?.id || '');
    const cat = String(item?.weaponCategory || '');
    const desc = String(item?.desc || '');
    const cacheKey = `${name}\u0000${idText}\u0000${cat}\u0000${desc}`;
    const cached = item?.id ? searchIndexCache.get(item.id) : null;
    if (cached && cached.key === cacheKey) return cached;
    let pinyin = '';
    let initials = '';
    const converter = typeof window !== 'undefined' ? window.pinyinPro?.pinyin : null;
    if (typeof converter === 'function' && name) {
      try {
        pinyin = converter(name, { pattern: 'pinyin', toneType: 'none' });
        initials = converter(name, { pattern: 'first', toneType: 'none' });
      } catch (_) {}
    }
    const source = `${name} ${idText} ${cat} ${desc} ${pinyin} ${initials}`.toLocaleLowerCase();
    const result = { key: cacheKey, source, compact: source.replace(/\s+/g, '') };
    if (item?.id) searchIndexCache.set(item.id, result);
    return result;
  }

  function matchesEquipmentQuery(item, query) {
    const q = String(query || '').trim().toLocaleLowerCase();
    if (!q) return true;
    const idx = itemSearchIndex(item);
    return idx.source.includes(q) || idx.compact.includes(q.replace(/\s+/g, ''));
  }

  function pickRandomEquipmentForUnit(unitConfig, itemStoreData, mode = 'weapon', randomFn = Math.random) {
    const items = Array.isArray(itemStoreData?.items) ? itemStoreData.items : [];
    const level = Math.max(1, Math.round(num(unitConfig?.level, 10)));
    const nextEquipped = mode === 'weapon' ? { ...(unitConfig?.equipped || {}) } : {};
    const nextInstances = mode === 'weapon' ? { ...(unitConfig?.equippedInstances || {}) } : {};
    const pickForSlot = slotKey => {
      const all = items.filter(item => itemAcceptsSlot(item, slotKey));
      if (!all.length) return null;
      const eligible = all.filter(item => num(item.levelReq, 0) <= level);
      let pool = eligible;
      if (!pool.length) {
        const minLv = Math.min(...all.map(item => num(item.levelReq, 0)));
        pool = all.filter(item => num(item.levelReq, 0) <= minLv + 5);
      }
      if (!pool.length) pool = all;
      const chosen = pool[Math.floor(randomFn() * pool.length) % pool.length];
      return chosen || null;
    };

    const slotsToFill = mode === 'weapon' ? ['mainWeapon'] : ROLE_SLOT_KEYS;
    for (const slotKey of slotsToFill) {
      if (slotKey === 'offWeapon') {
        const mainItem = items.find(it => it.id === nextEquipped.mainWeapon);
        if (isTwoHandedWeapon(mainItem)) {
          delete nextEquipped.offWeapon;
          delete nextInstances.offWeapon;
          continue;
        }
      }
      const chosen = pickForSlot(slotKey);
      if (!chosen) continue;
      nextEquipped[slotKey] = chosen.id;
      if (chosen.equipmentMode === 'random') {
        nextInstances[slotKey] = generateRandomItemInstance(chosen, randomFn);
      } else {
        delete nextInstances[slotKey];
      }
      if (slotKey === 'mainWeapon' && isTwoHandedWeapon(chosen)) {
        delete nextEquipped.offWeapon;
        delete nextInstances.offWeapon;
      }
    }
    return { equipped: nextEquipped, equippedInstances: nextInstances };
  }

  function handPatchFromEquippedWeapon(item) {
    if (!item || typeof item !== 'object') return null;
    const cp = item.combatProfile && typeof item.combatProfile === 'object' ? item.combatProfile : {};
    const weaponType = WEAPON_CATEGORY_TO_ENGINE[item.weaponCategory]
      || WEAPON_CATEGORY_TO_ENGINE[cp.weaponType]
      || 'sword';
    const areaMap = {
      single: 'single', row: 'row', column: 'column', cross: 'cross',
      around: 'around', frontline: 'frontline', random: 'random', all: 'all',
      adjacent: 'row', line: 'column', cleave: 'row'
    };
    const attackSegments = normalizeAttackSegments(cp.attackSegments);
    return {
      enabled: true,
      weaponType,
      name: String(item.name || ENGINE_TO_WEAPON_CATEGORY[weaponType] || '武器'),
      sourceItemId: String(item.id || ''),
      weaponCategory: String(item.weaponCategory || ENGINE_TO_WEAPON_CATEGORY[weaponType] || ''),
      handType: String(item.handType || ''),
      interval: Math.max(0.2, num(cp.interval, 1.5)),
      range: clamp(Math.round(num(cp.range, 1)), 1, 5),
      area: areaMap[cp.area] || 'single',
      targetCount: clamp(Math.round(num(cp.targetCount, 1)), 1, 9),
      secondaryMultiplier: Math.max(0, num(cp.secondaryMultiplier, 0.7)),
      breakLayers: clamp(Math.round(num(cp.breakLayers, 0)), 0, 2),
      power: Math.max(0, num(cp.power, 1)),
      externalPower: num(cp.externalPower, 0),
      internalPower: num(cp.internalPower, 0),
      externalRatio: Math.max(0, num(cp.externalRatio, 100)),
      internalRatio: Math.max(0, num(cp.internalRatio, 0)),
      canCrit: cp.canCrit !== false,
      canParry: cp.canParry !== false,
      attackSegments
    };
  }

  function bareFistHand() {
    return {
      enabled: true,
      weaponType: 'fist',
      name: '拳脚',
      sourceItemId: '',
      weaponCategory: '拳脚',
      handType: '',
      interval: 2.0,
      range: 1,
      area: 'single',
      targetCount: 1,
      secondaryMultiplier: 0.7,
      breakLayers: 0,
      power: 1,
      externalPower: 0,
      internalPower: 0,
      externalRatio: 100,
      internalRatio: 0,
      canCrit: true,
      canParry: true,
      attackSegments: { mode: 'fixed', fixedCount: 1, weights: [{ count: 1, weight: 100 }] }
    };
  }

  return {
    ROLE_SLOT_DEFS,
    ROLE_SLOT_KEYS,
    ROLE_SLOT_LABELS,
    QUALITY_ORDER,
    QUALITY_RANK,
    QUALITY_VALUE_MULTIPLIERS,
    QUALITY_COLORS,
    qualityRange,
    AREA_LABELS,
    WEAPON_CATEGORY_TO_ENGINE,
    ENGINE_TO_WEAPON_CATEGORY,
    NATIVE_ATTR_DEFS,
    DEFAULT_NATIVE_VALUE,
    DEFAULT_NATIVE_STATS,
    DERIVED_ATTR_DEFS,
    COMBAT_MOD_DEFS,
    DAMAGE_REDUCTION_MAX,
    DEFAULT_GROWTH_PARAMS,
    BASIC_ATTACK_OVERRIDE_KEYS,
    normalizeNativeStats,
    normalizeAttackSegments,
    normalizeBasicAttackOverride,
    applyBasicAttackOverride,
    expectedAttackSegments,
    rollAttackSegments,
    formatAttackSegmentsSummary,
    derivedFromNative,
    itemAcceptsSlot,
    isTwoHandedWeapon,
    generateRandomItemInstance,
    resolveUnitEquippedItems,
    computeUnitEffectiveStats,
    scoreEquipmentItem,
    estimateItemTheoreticalDps,
    estimateCharacterBasicDps,
    matchesEquipmentQuery,
    pickRandomEquipmentForUnit,
    handPatchFromEquippedWeapon,
    bareFistHand
  };
});
