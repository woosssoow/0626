(function (globalScope) {
  'use strict';

  const SCHEMA_VERSION = 1;
  const MAX_MARTIAL_LEVEL = 1000;
  const MAX_MASTER_TEACH_LEVEL = 500;
  const MAX_PLAYER_LEVEL = 100;
  const BASE_FOUR_ATTR_SUM = 80;
  const MIN_SINGLE_ATTR = 13;
  const MAX_FOUNDATION_FREE_POINTS = 400;
  const EXILED_SECT_MULTIPLIER = 0.75;

  const SECTS = Object.freeze([
    { id: 'none', name: '通用 / 无门派', role: '通用', weapons: ['拳套', '剑', '刀', '棍', '枪', '鞭', '暗器'], genderLimit: 'any', summary: '无门派归属，不触发叛门 75% 衰减' },
    { id: 'shaolin', name: '少林寺', role: '坦克', weapons: ['拳套', '棍'], genderLimit: 'male', summary: '禅武合一，厚血减伤前排（仅收男性）' },
    { id: 'taixuan', name: '太玄教', role: '增益', weapons: ['剑'], genderLimit: 'any', summary: '道门剑修，符箓增益己方 / 削弱敌方' },
    { id: 'qinglan', name: '青岚剑宗', role: '爆发输出', weapons: ['剑'], genderLimit: 'any', summary: '快剑连击，身法高会心剑道爆发' },
    { id: 'wanhua', name: '万花谷', role: '治疗', weapons: ['鞭'], genderLimit: 'any', summary: '以鞭为兵，群体治疗、续航与驱散' },
    { id: 'tangmen', name: '唐门', role: '毒/输出', weapons: ['暗器'], genderLimit: 'any', summary: '远程暗器爆发 + 剧毒持续伤害叠加' },
    { id: 'daozong', name: '刀宗', role: '爆发输出', weapons: ['刀'], genderLimit: 'any', summary: '高暴击、刀意叠层越战越强爆发' }
  ]);
  const SECT_MAP = Object.freeze(Object.fromEntries(SECTS.map(s => [s.id, s])));

  const TIERS = Object.freeze([
    { id: 'entry', label: '入门武学', short: '入门', baseCost: 60, rate: 0.01, color: '#94a3b8' },
    { id: 'advanced', label: '进阶武学', short: '进阶', baseCost: 75, rate: 0.012, color: '#34d399' },
    { id: 'superior', label: '上乘武学', short: '上乘', baseCost: 105, rate: 0.013, color: '#38bdf8' },
    { id: 'master', label: '镇派武学', short: '镇派', baseCost: 150, rate: 0.015, color: '#f59e0b' }
  ]);
  const TIER_MAP = Object.freeze(Object.fromEntries(TIERS.map(t => [t.id, t])));

  const EQUIP_CATEGORIES = Object.freeze([
    { id: 'routine', label: '套路', desc: '主要战斗招式体系，受兵器匹配校验；驱动外攻/内攻及命中/会心/招架套路份额' },
    { id: 'internal', label: '内功', desc: '驱动外防/内防/气血/内力/御心，承载内功被动与招式' },
    { id: 'lightness', label: '轻功', desc: '驱动闪避及命中/会心/招架轻功份额，承载机动与位移招式' },
    { id: 'special', label: '奇门', desc: '护体、医术、毒术、音律、符箓；不进基础公式，通过被动层、战斗修正、状态与招式生效' }
  ]);
  const EQUIP_CATEGORY_MAP = Object.freeze(Object.fromEntries(EQUIP_CATEGORIES.map(c => [c.id, c])));

  const ROLE_TAGS = Object.freeze(['攻击', '防御', '护体', '治疗', '增益', '减益', '控制', '位移', '续航']);

  const WEAPON_CATEGORIES = Object.freeze(['拳套', '剑', '刀', '棍', '枪', '鞭', '暗器']);
  const WEAPON_CATEGORY_TO_ENGINE = Object.freeze({
    '拳套': 'fist', '空手': 'fist', '剑': 'sword', '刀': 'blade',
    '棍': 'staff', '枪': 'spear', '鞭': 'whip', '暗器': 'dart'
  });
  const ENGINE_TO_WEAPON_CATEGORY = Object.freeze({
    fist: '拳套', sword: '剑', blade: '刀', staff: '棍', spear: '枪', whip: '鞭', dart: '暗器'
  });

  // 十门固定根基武学（7 门套路根基 + 内功 + 轻功 + 奇门）
  const DEFAULT_FOUNDATIONS = Object.freeze([
    {
      id: 'root_fist', name: '基础拳脚', category: 'routine', engineKey: 'fist',
      weaponCategories: ['拳套'], allowsUnarmed: true,
      desc: '拳、掌、指、爪、腿等拳脚套路与空手格斗的修炼根基。',
      coeffs: { wai: 60, nei: 18, hit: 20, crit: 12, parry: 16 }
    },
    {
      id: 'root_sword', name: '基础剑法', category: 'routine', engineKey: 'sword',
      weaponCategories: ['剑'], allowsUnarmed: false,
      desc: '一切剑类套路的修炼根基。',
      coeffs: { wai: 62, nei: 22, hit: 24, crit: 15, parry: 16 }
    },
    {
      id: 'root_blade', name: '基础刀法', category: 'routine', engineKey: 'blade',
      weaponCategories: ['刀'], allowsUnarmed: false,
      desc: '一切刀类套路的修炼根基。',
      coeffs: { wai: 68, nei: 14, hit: 18, crit: 18, parry: 14 }
    },
    {
      id: 'root_staff', name: '基础棍法', category: 'routine', engineKey: 'staff',
      weaponCategories: ['棍'], allowsUnarmed: false,
      desc: '棍类套路（含杖类形态）的修炼根基。',
      coeffs: { wai: 62, nei: 16, hit: 20, crit: 10, parry: 22 }
    },
    {
      id: 'root_spear', name: '基础枪法', category: 'routine', engineKey: 'spear',
      weaponCategories: ['枪'], allowsUnarmed: false,
      desc: '枪类套路（距 2 破 1 突刺体系）的修炼根基。',
      coeffs: { wai: 65, nei: 16, hit: 22, crit: 14, parry: 16 }
    },
    {
      id: 'root_whip', name: '基础鞭法', category: 'routine', engineKey: 'whip',
      weaponCategories: ['鞭'], allowsUnarmed: false,
      desc: '鞭类套路（含索类形态）的修炼根基。',
      coeffs: { wai: 46, nei: 42, hit: 22, crit: 12, parry: 16 }
    },
    {
      id: 'root_dart', name: '基础暗器', category: 'routine', engineKey: 'dart',
      weaponCategories: ['暗器'], allowsUnarmed: false,
      desc: '飞镖、袖箭及其他暗器套路的修炼根基。',
      coeffs: { wai: 54, nei: 34, hit: 26, crit: 18, parry: 10 }
    },
    {
      id: 'root_internal', name: '基础内功', category: 'internal', engineKey: 'internal',
      weaponCategories: [], allowsUnarmed: false,
      desc: '吐纳调息与全部普通内功的修炼根基。',
      coeffs: { wai_def: 45, nei_def: 45, qi: 140, neili: 90, non_crit: 22 }
    },
    {
      id: 'root_lightness', name: '基础轻功', category: 'lightness', engineKey: 'lightness',
      weaponCategories: [], allowsUnarmed: false,
      desc: '提纵闪转与全部普通轻功的修炼根基。',
      coeffs: { dodge: 38, hit: 24, crit: 14, parry: 20 }
    },
    {
      id: 'root_special', name: '基础奇门', category: 'special', engineKey: 'special',
      weaponCategories: [], allowsUnarmed: false,
      desc: '护体、医术、毒术、音律、符箓等全部奇门武学的修炼根基（无空位公式回落）。',
      coeffs: {}
    }
  ]);
  const FOUNDATION_MAP = Object.freeze(Object.fromEntries(DEFAULT_FOUNDATIONS.map(f => [f.id, f])));
  const ROUTINE_FOUNDATION_IDS = Object.freeze(DEFAULT_FOUNDATIONS.filter(f => f.category === 'routine').map(f => f.id));
  const WEAPON_ENGINE_TO_ROOT_ID = Object.freeze({
    fist: 'root_fist', sword: 'root_sword', blade: 'root_blade',
    staff: 'root_staff', spear: 'root_spear', whip: 'root_whip', dart: 'root_dart'
  });

  // 11 项衍生公式系数键
  const COEFF_KEYS = Object.freeze([
    { key: 'wai', label: '外攻系数 (wai)', categories: ['routine'] },
    { key: 'nei', label: '内攻系数 (nei)', categories: ['routine'] },
    { key: 'wai_def', label: '外防系数 (wai_def)', categories: ['internal'] },
    { key: 'nei_def', label: '内防系数 (nei_def)', categories: ['internal'] },
    { key: 'qi', label: '气血系数 (qi)', categories: ['internal'] },
    { key: 'neili', label: '内力系数 (neili)', categories: ['internal'] },
    { key: 'non_crit', label: '御心系数 (non_crit)', categories: ['internal'] },
    { key: 'dodge', label: '闪避系数 (dodge)', categories: ['lightness'] },
    { key: 'hit', label: '命中系数 (hit)', categories: ['routine', 'lightness'] },
    { key: 'crit', label: '会心系数 (crit)', categories: ['routine', 'lightness'] },
    { key: 'parry', label: '招架系数 (parry)', categories: ['routine', 'lightness'] }
  ]);

  const TRIGGER_MODES = Object.freeze([
    { id: 'on_bar', label: '随行动条发动' },
    { id: 'immediate', label: '点击立即发动' }
  ]);

  const BAR_RELATIONS = Object.freeze([
    { id: 'basic_then_skill', label: '普攻后技能', desc: '先结算普攻，再按顺序结算技能效果' },
    { id: 'skill_then_basic', label: '技能后普攻', desc: '先结算技能效果，再结算普攻' },
    { id: 'replace_basic', label: '替代普攻', desc: '本次满条不产生普攻，直接施放本招式' },
    { id: 'enhance_basic', label: '强化普攻', desc: '改写并强化本次普攻（保留普攻回内判定）' }
  ]);

  // docs/16-货币与成长资源系统.md §7.4 & §7.6 潜能产出标尺
  const POTENTIAL_STAGE_BENCHMARKS = Object.freeze([
    { playerLevel: 20, martialCap: 200, medianTotal: 150000, minTotal: 100000, maxTotal: 200000, manualPerHour: 65000, stage: '1～20级' },
    { playerLevel: 40, martialCap: 400, medianTotal: 1800000, minTotal: 1500000, maxTotal: 2000000, manualPerHour: 200000, stage: '21～40级' },
    { playerLevel: 50, martialCap: 500, medianTotal: 15000000, minTotal: 12000000, maxTotal: 18000000, manualPerHour: 1250000, stage: '41～50级' },
    { playerLevel: 60, martialCap: 600, medianTotal: 60000000, minTotal: 50000000, maxTotal: 70000000, manualPerHour: 2500000, stage: '51～60级' },
    { playerLevel: 70, martialCap: 700, medianTotal: 250000000, minTotal: 200000000, maxTotal: 300000000, manualPerHour: 6500000, stage: '61～70级' },
    { playerLevel: 80, martialCap: 800, medianTotal: 1000000000, minTotal: 800000000, maxTotal: 1200000000, manualPerHour: 17500000, stage: '71～80级' },
    { playerLevel: 90, martialCap: 900, medianTotal: 3000000000, minTotal: 2500000000, maxTotal: 3500000000, manualPerHour: 30000000, stage: '81～90级' },
    { playerLevel: 100, martialCap: 1000, medianTotal: 6000000000, minTotal: 5000000000, maxTotal: 7000000000, manualPerHour: 32500000, stage: '91～100级' }
  ]);

  // 默认装备评分基准武学系数（LV40 进阶标准基准，独立可编辑，不随沙盒角色漂移）
  const DEFAULT_RATING_BASELINE_COEFFS = Object.freeze({
    routine: { wai: 90, nei: 40, hit: 32, crit: 22, parry: 24 },
    internal: { wai_def: 70, nei_def: 70, qi: 220, neili: 140, non_crit: 32 },
    lightness: { dodge: 55, hit: 35, crit: 20, parry: 28 },
    sectMultiplier: 1
  });

  function num(v, fb = 0) {
    const n = Number(v);
    return Number.isFinite(n) ? n : fb;
  }

  function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, num(v, lo)));
  }

  function str(v, fb = '') {
    return typeof v === 'string' ? v.trim() : fb;
  }

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  // =========================================================================
  // 1. Potential Cost Engine (docs/03 §5)
  // =========================================================================
  function potentialCostForLevel(tierId, targetLevel) {
    const lv = Math.round(num(targetLevel, 0));
    if (lv < 1 || lv > MAX_MARTIAL_LEVEL) return 0;
    const tier = TIER_MAP[tierId] || TIER_MAP.entry;
    return Math.floor(tier.baseCost * Math.pow(1 + tier.rate, lv - 1));
  }

  function potentialCostRange(tierId, fromLevel, toLevel) {
    const start = Math.max(0, Math.round(num(fromLevel, 0)));
    const end = clamp(Math.round(num(toLevel, 0)), 0, MAX_MARTIAL_LEVEL);
    if (end <= start) return 0;
    let sum = 0;
    for (let lv = start + 1; lv <= end; lv++) {
      sum += potentialCostForLevel(tierId, lv);
    }
    return sum;
  }

  function potentialTotalToLevel(tierId, targetLevel) {
    return potentialCostRange(tierId, 0, targetLevel);
  }

  function formatLargeNumber(n) {
    const v = Math.round(num(n, 0));
    if (v >= 1e8) return `${(v / 1e8).toFixed(2)} 亿`;
    if (v >= 1e4) return `${(v / 1e4).toFixed(2)} 万`;
    return v.toLocaleString('zh-CN');
  }

  // =========================================================================
  // 2. Foundation Free Points & Cap Diagnostics (docs/01 §3 & docs/03 §4, §6)
  // =========================================================================
  function normalizeFoundationLevels(raw) {
    const out = {};
    for (const f of DEFAULT_FOUNDATIONS) {
      out[f.id] = clamp(Math.round(num(raw?.[f.id], 0)), 0, MAX_MARTIAL_LEVEL);
    }
    return out;
  }

  function computeFoundationFreePoints(foundationLevels = {}) {
    const levels = normalizeFoundationLevels(foundationLevels);
    let maxRoutineLevel = 0;
    let maxRoutineRootId = 'root_fist';
    for (const id of ROUTINE_FOUNDATION_IDS) {
      if (levels[id] > maxRoutineLevel) {
        maxRoutineLevel = levels[id];
        maxRoutineRootId = id;
      }
    }
    const routinePoints = Math.floor(maxRoutineLevel / 10);
    const internalPoints = Math.floor(levels.root_internal / 10);
    const lightnessPoints = Math.floor(levels.root_lightness / 10);
    const specialPoints = Math.floor(levels.root_special / 10);
    const totalFreePoints = Math.min(MAX_FOUNDATION_FREE_POINTS, routinePoints + internalPoints + lightnessPoints + specialPoints);
    return {
      maxRoutineLevel,
      maxRoutineRootId,
      routinePoints,
      internalPoints,
      lightnessPoints,
      specialPoints,
      totalFreePoints,
      totalAttributePool: BASE_FOUR_ATTR_SUM + totalFreePoints
    };
  }

  function washFourAttributes(totalAttributePool) {
    const total = Math.max(BASE_FOUR_ATTR_SUM, Math.round(num(totalAttributePool, BASE_FOUR_ATTR_SUM)));
    return {
      force: MIN_SINGLE_ATTR,
      qi: MIN_SINGLE_ATTR,
      bone: MIN_SINGLE_ATTR,
      dex: MIN_SINGLE_ATTR,
      unassigned: total - MIN_SINGLE_ATTR * 4
    };
  }

  function computeManualOpenCap(martialArt, unlockedBookIds = []) {
    const books = Array.isArray(martialArt?.manuals) ? martialArt.manuals : [];
    if (!books.length) return MAX_MARTIAL_LEVEL;
    const set = new Set(Array.isArray(unlockedBookIds) ? unlockedBookIds : []);
    let cap = 0;
    for (const book of books) {
      if (set.has(book.id)) {
        cap = Math.max(cap, clamp(Math.round(num(book.openCap, 0)), 0, MAX_MARTIAL_LEVEL));
      }
    }
    return cap;
  }

  function diagnoseMartialCap({
    isFoundation = false,
    martialArt = null,
    currentLevel = 0,
    playerLevel = 1,
    foundationLevels = {},
    unlockedBookIds = [],
    masterTeachCap = MAX_MASTER_TEACH_LEVEL,
    potentialBalance = Infinity
  }) {
    const lv = clamp(Math.round(num(currentLevel, 0)), 0, MAX_MARTIAL_LEVEL);
    const pLv = clamp(Math.round(num(playerLevel, 1)), 1, MAX_PLAYER_LEVEL);
    const levelCap = Math.min(MAX_MARTIAL_LEVEL, pLv * 10);
    const tierId = isFoundation ? 'entry' : (martialArt?.tier || 'entry');

    if (isFoundation) {
      const normalCap = levelCap;
      const teacherCap = Math.min(normalCap, clamp(Math.round(num(masterTeachCap, MAX_MASTER_TEACH_LEVEL)), 0, MAX_MASTER_TEACH_LEVEL), MAX_MASTER_TEACH_LEVEL);
      const nextCost = lv < MAX_MARTIAL_LEVEL ? potentialCostForLevel('entry', lv + 1) : 0;
      const bottlenecks = [];
      if (lv >= MAX_MARTIAL_LEVEL) bottlenecks.push({ code: 'hard_cap', label: '已达 1000 级全局上限' });
      else {
        if (lv >= levelCap) bottlenecks.push({ code: 'player_level', label: `卡在人物等级上限（${pLv}×10 = ${levelCap}级）` });
        if (lv >= teacherCap && lv < normalCap) bottlenecks.push({ code: 'master_cap', label: `已达师傅传授上限（${teacherCap}级），需换更高级师傅或自修` });
        if (Number.isFinite(potentialBalance) && potentialBalance < nextCost) {
          bottlenecks.push({ code: 'potential', label: `潜能不足（升下级需 ${formatLargeNumber(nextCost)}）` });
        }
      }
      return {
        currentLevel: lv,
        levelCap,
        rootCap: MAX_MARTIAL_LEVEL,
        manualCap: MAX_MARTIAL_LEVEL,
        normalCap,
        teacherCap,
        nextLevelCost: nextCost,
        needsSelfPractice: lv >= teacherCap && lv < normalCap,
        canUpgrade: lv < normalCap && (!Number.isFinite(potentialBalance) || potentialBalance >= nextCost),
        bottlenecks
      };
    }

    const rootId = martialArt?.rootId || 'root_fist';
    const fLevels = normalizeFoundationLevels(foundationLevels);
    const rootCap = fLevels[rootId] || 0;
    const manualCap = computeManualOpenCap(martialArt, unlockedBookIds);
    const normalCap = Math.min(MAX_MARTIAL_LEVEL, levelCap, rootCap, manualCap);
    const teacherCap = Math.min(normalCap, clamp(Math.round(num(masterTeachCap, MAX_MASTER_TEACH_LEVEL)), 0, MAX_MASTER_TEACH_LEVEL), MAX_MASTER_TEACH_LEVEL);
    const nextCost = lv < MAX_MARTIAL_LEVEL ? potentialCostForLevel(tierId, lv + 1) : 0;
    const bottlenecks = [];
    if (lv >= MAX_MARTIAL_LEVEL) {
      bottlenecks.push({ code: 'hard_cap', label: '已达 1000 级全局上限' });
    } else {
      if (rootCap <= 0) {
        bottlenecks.push({ code: 'missing_root', label: `尚未学习对应根基「${FOUNDATION_MAP[rootId]?.name || rootId}」，无法入门` });
      } else if (lv >= rootCap) {
        bottlenecks.push({ code: 'root_cap', label: `卡在对应根基「${FOUNDATION_MAP[rootId]?.name || rootId}」等级（${rootCap}级）` });
      }
      if (lv >= manualCap) {
        bottlenecks.push({ code: 'manual_cap', label: `卡在秘籍开放上限（当前开放至 ${manualCap}级）` });
      }
      if (lv >= levelCap) {
        bottlenecks.push({ code: 'player_level', label: `卡在人物等级上限（${pLv}×10 = ${levelCap}级）` });
      }
      if (lv >= teacherCap && lv < normalCap) {
        bottlenecks.push({ code: 'master_cap', label: `已达师傅传授上限（${teacherCap}级），需换师或自主修炼` });
      }
      if (Number.isFinite(potentialBalance) && potentialBalance < nextCost) {
        bottlenecks.push({ code: 'potential', label: `潜能不足（升下级需 ${formatLargeNumber(nextCost)}）` });
      }
    }
    return {
      currentLevel: lv,
      levelCap,
      rootCap,
      manualCap,
      normalCap,
      teacherCap,
      nextLevelCost: nextCost,
      needsSelfPractice: lv >= teacherCap && lv < normalCap,
      canUpgrade: lv < normalCap && (!Number.isFinite(potentialBalance) || potentialBalance >= nextCost),
      bottlenecks
    };
  }

  // =========================================================================
  // 3. Normalization: Foundations, Martial Arts, Moves, Builds
  // =========================================================================
  function normalizeCoeffs(raw, category) {
    const out = {};
    const src = raw && typeof raw === 'object' ? raw : {};
    if (category === 'routine') {
      out.wai = num(src.wai, 0);
      out.nei = num(src.nei, 0);
      out.hit = num(src.hit, 0);
      out.crit = num(src.crit, 0);
      out.parry = num(src.parry, 0);
    } else if (category === 'internal') {
      // 兼容旧文档键名 wai/nei 映射到 wai_def/nei_def
      out.wai_def = num(src.wai_def !== undefined ? src.wai_def : src.wai, 0);
      out.nei_def = num(src.nei_def !== undefined ? src.nei_def : src.nei, 0);
      out.qi = num(src.qi, 0);
      out.neili = num(src.neili, 0);
      out.non_crit = num(src.non_crit, 0);
    } else if (category === 'lightness') {
      out.dodge = num(src.dodge, 0);
      out.hit = num(src.hit, 0);
      out.crit = num(src.crit, 0);
      out.parry = num(src.parry, 0);
    }
    return out;
  }

  function normalizeFoundationDef(raw, fallback) {
    const base = fallback || DEFAULT_FOUNDATIONS[0];
    return {
      id: base.id,
      name: base.name,
      category: base.category,
      engineKey: base.engineKey,
      weaponCategories: [...base.weaponCategories],
      allowsUnarmed: Boolean(base.allowsUnarmed),
      desc: str(raw?.desc, base.desc),
      coeffs: base.category === 'special' ? {} : normalizeCoeffs(raw?.coeffs || base.coeffs, base.category)
    };
  }

  function createDefaultMove(overrides = {}) {
    const id = str(overrides.id, '') || `move_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const kind = ['damage', 'heal', 'rescue', 'shield', 'utility'].includes(overrides.kind) ? overrides.kind : 'damage';
    const triggerMode = overrides.triggerMode === 'immediate' ? 'immediate' : 'on_bar';
    const barRelation = BAR_RELATIONS.some(r => r.id === overrides.barRelation) ? overrides.barRelation : 'replace_basic';
    const segmentsRaw = Array.isArray(overrides.segments) && overrides.segments.length
      ? overrides.segments
      : [{ powerRatio: 1, label: '主段' }];
    const segments = segmentsRaw.slice(0, 8).map((seg, i) => {
      const markerId = str(seg?.markerId, '');
      return {
        powerRatio: Math.max(0.05, num(seg?.powerRatio, 1)),
        label: str(seg?.label, segmentsRaw.length === 1 ? '主段' : `第${i + 1}段`),
        ...(markerId ? { markerId } : {})
      };
    });

    const statusApps = Array.isArray(overrides.statusApplications)
      ? overrides.statusApplications.map(app => ({
        buffId: str(app?.buffId, ''),
        target: ['target', 'self', 'allies'].includes(app?.target) ? app.target : (kind === 'damage' ? 'target' : 'self'),
        chance: clamp(app?.chance ?? 1, 0, 1),
        stacks: Math.max(1, Math.round(num(app?.stacks, 1))),
        durationOverride: Math.max(0, num(app?.durationOverride, 0)),
        requireHit: app?.requireHit !== false
      })).filter(a => a.buffId)
      : [];

    const ms = overrides.markSynergy && typeof overrides.markSynergy === 'object' ? overrides.markSynergy : {};
    const disp = overrides.dispel && typeof overrides.dispel === 'object' ? overrides.dispel : {};
    const pres = overrides.presentation && typeof overrides.presentation === 'object' ? overrides.presentation : {};
    const pd = pres.paperdollBinding && typeof pres.paperdollBinding === 'object' ? pres.paperdollBinding : {};

    return {
      id,
      name: str(overrides.name, '新招式'),
      description: str(overrides.description, ''),
      unlockLevel: clamp(Math.round(num(overrides.unlockLevel, 1)), 1, MAX_MARTIAL_LEVEL),
      specialUnlock: {
        required: Boolean(overrides.specialUnlock?.required),
        sourceType: str(overrides.specialUnlock?.sourceType, 'quest'),
        note: str(overrides.specialUnlock?.note, '')
      },
      enabled: overrides.enabled !== false,
      auto: overrides.auto !== false,
      priority: Math.round(num(overrides.priority, 10)),
      triggerMode,
      barRelation,
      immediateBarAction: overrides.immediateBarAction === 'reset' ? 'reset' : 'keep',
      useGcd: overrides.useGcd !== false,
      cooldown: Math.max(0, num(overrides.cooldown, 8)),
      mpCost: Math.max(0, num(overrides.mpCost, 25)),
      mpCostMode: overrides.mpCostMode === 'percent_max' ? 'percent_max' : 'flat',
      weaponUsage: overrides.weaponUsage === 'none' ? 'none' : 'main',
      kind,
      basePower: Math.max(0, num(overrides.basePower, kind === 'damage' ? 1.4 : (kind === 'heal' || kind === 'rescue' ? 1.0 : 0.8))),
      powerPer100Lv: num(overrides.powerPer100Lv, 0.12),
      baseFixed: Math.max(0, num(overrides.baseFixed, kind === 'damage' ? 0 : 40)),
      fixedPer100Lv: num(overrides.fixedPer100Lv, kind === 'damage' ? 0 : 35),
      percentMax: clamp(overrides.percentMax, 0, 1),
      externalRatio: clamp(overrides.externalRatio ?? (kind === 'damage' ? 100 : 0), 0, 100),
      internalRatio: clamp(overrides.internalRatio ?? (kind === 'damage' ? 0 : 100), 0, 100),
      segments,
      targetType: ['unit', 'position', 'none'].includes(overrides.targetType) ? overrides.targetType : 'unit',
      faction: ['enemy', 'ally', 'self', 'downed_ally'].includes(overrides.faction)
        ? overrides.faction
        : (kind === 'rescue' ? 'downed_ally' : (kind === 'heal' || kind === 'shield' ? 'ally' : 'enemy')),
      distanceSource: ['weapon', 'custom', 'ignore'].includes(overrides.distanceSource) ? overrides.distanceSource : 'weapon',
      minRange: clamp(Math.round(num(overrides.minRange, 1)), 1, 5),
      maxRange: clamp(Math.round(num(overrides.maxRange, 2)), 1, 5),
      breakLayers: clamp(Math.round(num(overrides.breakLayers, 0)), 0, 2),
      area: ['single', 'row', 'column', 'cross', 'around', 'frontline', 'random', 'all'].includes(overrides.area) ? overrides.area : 'single',
      targetCount: clamp(Math.round(num(overrides.targetCount, 1)), 1, 9),
      secondaryMultiplier: clamp(overrides.secondaryMultiplier ?? 0.7, 0.1, 1),
      targetPolicy: str(overrides.targetPolicy, ''),
      canCrit: overrides.canCrit !== false,
      canParry: kind === 'damage' ? overrides.canParry !== false : false,
      ignoreProtection: Boolean(overrides.ignoreProtection),
      pierceShield: Boolean(overrides.pierceShield),
      interrupt: Boolean(overrides.interrupt),
      threatMultiplier: clamp(overrides.threatMultiplier ?? 1, 0, 5),
      statusApplications: statusApps,
      markSynergy: {
        enabled: Boolean(ms.enabled),
        checkTarget: ms.checkTarget === 'target' ? 'target' : 'self',
        buffId: str(ms.buffId, ''),
        consumeStacks: Math.max(0, Math.round(num(ms.consumeStacks, 0))),
        bonusPowerPerStack: num(ms.bonusPowerPerStack, 0.15),
        bonusFixedPerStack: num(ms.bonusFixedPerStack, 0),
        guaranteeCrit: Boolean(ms.guaranteeCrit),
        extraBuffId: str(ms.extraBuffId, '')
      },
      dispel: {
        enabled: Boolean(disp.enabled),
        target: disp.target === 'self' ? 'self' : 'target',
        categories: Array.isArray(disp.categories) ? [...new Set(disp.categories)] : ['poison', 'normal_debuff'],
        maxCount: clamp(Math.round(num(disp.maxCount, 1)), 1, 5),
        strength: Math.max(0, Math.round(num(disp.strength, 1)))
      },
      presentation: {
        mode: ['paperdoll', 'svg', 'paperdoll_plus_svg'].includes(pres.mode) ? pres.mode : 'svg',
        paperdollBinding: {
          mode: pd.mode === 'combo' ? 'combo' : 'full',
          clipId: str(pd.clipId, ''),
          startupClipId: str(pd.startupClipId, ''),
          strikeClipIds: Array.isArray(pd.strikeClipIds) ? pd.strikeClipIds.map(x => str(x, '')).filter(Boolean) : [],
          recoveryClipId: str(pd.recoveryClipId, '')
        },
        svgPresetId: str(pres.svgPresetId, 'martial-custom'),
        combatText: str(pres.combatText, '')
      }
    };
  }

  function createDefaultMartialArt(overrides = {}) {
    const id = str(overrides.id, '') || `ma_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const category = EQUIP_CATEGORY_MAP[overrides.category] ? overrides.category : 'routine';
    const defaultRootId = category === 'internal'
      ? 'root_internal'
      : category === 'lightness'
        ? 'root_lightness'
        : category === 'special'
          ? 'root_special'
          : 'root_sword';
    const rootId = FOUNDATION_MAP[overrides.rootId] && FOUNDATION_MAP[overrides.rootId].category === category
      ? overrides.rootId
      : defaultRootId;
    const rootDef = FOUNDATION_MAP[rootId];
    const allowedWeapons = category === 'routine'
      ? (Array.isArray(overrides.allowedWeapons) && overrides.allowedWeapons.length
        ? overrides.allowedWeapons.filter(w => WEAPON_CATEGORIES.includes(w))
        : [...rootDef.weaponCategories])
      : [];

    const passive = overrides.passive && typeof overrides.passive === 'object' ? overrides.passive : {};
    const passiveAttrMods = Array.isArray(passive.attrMods)
      ? passive.attrMods.map(m => ({
        target: str(m?.target, 'externalAttack'),
        mode: m?.mode === 'percent' ? 'percent' : 'flat',
        baseValue: num(m?.baseValue, 0),
        per100Lv: num(m?.per100Lv, 0)
      }))
      : [];
    const passiveCombatMods = Array.isArray(passive.combatMods)
      ? passive.combatMods.map(m => ({
        target: str(m?.target, 'attackSpeedBonus'),
        baseValue: num(m?.baseValue, 0),
        per100Lv: num(m?.per100Lv, 0),
        targetSkillId: str(m?.targetSkillId, '')
      }))
      : [];
    const auraBuffIds = Array.isArray(passive.auraBuffIds)
      ? [...new Set(passive.auraBuffIds.map(x => str(x, '')).filter(Boolean))]
      : [];

    const manuals = Array.isArray(overrides.manuals)
      ? overrides.manuals.map((book, idx) => ({
        id: str(book?.id, '') || `book_${id}_${idx + 1}`,
        name: str(book?.name, `第${idx + 1}卷`),
        openCap: clamp(Math.round(num(book?.openCap, Math.min(1000, (idx + 1) * 200))), 1, MAX_MARTIAL_LEVEL),
        prerequisiteBookId: str(book?.prerequisiteBookId, ''),
        costType: ['sect_contribution', 'silver', 'drop', 'quest'].includes(book?.costType) ? book.costType : 'sect_contribution',
        costAmount: Math.max(0, Math.round(num(book?.costAmount, 0))),
        sourceNote: str(book?.sourceNote, '')
      }))
      : [];

    return {
      id,
      name: str(overrides.name, '新武学'),
      description: str(overrides.description, ''),
      iconId: str(overrides.iconId, ''),
      sectId: SECT_MAP[overrides.sectId] ? overrides.sectId : 'none',
      tier: TIER_MAP[overrides.tier] ? overrides.tier : 'entry',
      category,
      rootId,
      roleTags: Array.isArray(overrides.roleTags) ? [...new Set(overrides.roleTags.filter(t => ROLE_TAGS.includes(t)))] : ['攻击'],
      allowedWeapons,
      allowsUnarmed: category === 'routine' ? Boolean(overrides.allowsUnarmed ?? rootDef.allowsUnarmed) : false,
      coeffs: normalizeCoeffs(overrides.coeffs, category),
      passive: {
        attrMods: passiveAttrMods,
        combatMods: passiveCombatMods,
        auraBuffIds,
        note: str(passive.note, '')
      },
      manuals,
      moves: Array.isArray(overrides.moves) ? overrides.moves.map(createDefaultMove) : []
    };
  }

  function createDefaultCharacterBuild(overrides = {}) {
    const id = str(overrides.id, '') || `build_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const playerLevel = clamp(Math.round(num(overrides.playerLevel, 40)), 1, MAX_PLAYER_LEVEL);
    const foundationLevels = normalizeFoundationLevels(overrides.foundationLevels || {
      root_sword: 120,
      root_internal: 120,
      root_lightness: 120,
      root_special: 60
    });
    const freeInfo = computeFoundationFreePoints(foundationLevels);
    const rawStats = overrides.nativeStats || {};
    const bypassNativeCap = Boolean(overrides.bypassNativeCap);
    let force = Math.max(bypassNativeCap ? 0 : MIN_SINGLE_ATTR, Math.round(num(rawStats.force, 20)));
    let qi = Math.max(bypassNativeCap ? 0 : MIN_SINGLE_ATTR, Math.round(num(rawStats.qi, 20)));
    let bone = Math.max(bypassNativeCap ? 0 : MIN_SINGLE_ATTR, Math.round(num(rawStats.bone, 20)));
    let dex = Math.max(bypassNativeCap ? 0 : MIN_SINGLE_ATTR, Math.round(num(rawStats.dex, 20)));
    const used = force + qi + bone + dex;
    if (!bypassNativeCap && used > freeInfo.totalAttributePool) {
      // 超出总池时回退到合规均衡
      const base = washFourAttributes(freeInfo.totalAttributePool);
      force = base.force; qi = base.qi; bone = base.bone; dex = base.dex;
    }

    const learnedLevels = {};
    if (overrides.learnedLevels && typeof overrides.learnedLevels === 'object') {
      for (const [k, v] of Object.entries(overrides.learnedLevels)) {
        learnedLevels[k] = clamp(Math.round(num(v, 0)), 0, MAX_MARTIAL_LEVEL);
      }
    }

    const unlockedBooks = {};
    if (overrides.unlockedBooks && typeof overrides.unlockedBooks === 'object') {
      for (const [k, arr] of Object.entries(overrides.unlockedBooks)) {
        if (Array.isArray(arr)) unlockedBooks[k] = [...new Set(arr.map(x => str(x, '')).filter(Boolean))];
      }
    }

    const unlockedSpecialMoves = Array.isArray(overrides.unlockedSpecialMoves)
      ? [...new Set(overrides.unlockedSpecialMoves.map(x => str(x, '')).filter(Boolean))]
      : [];

    const equippedSlots = {
      routine: str(overrides.equippedSlots?.routine, ''),
      internal: str(overrides.equippedSlots?.internal, ''),
      lightness: str(overrides.equippedSlots?.lightness, ''),
      special: str(overrides.equippedSlots?.special, '')
    };

    return {
      id,
      name: str(overrides.name, '40级试演角色'),
      sectId: overrides.sectId === 'auto' ? 'auto' : (SECT_MAP[overrides.sectId] ? overrides.sectId : 'qinglan'),
      exiledTest: Boolean(overrides.exiledTest),
      bypassNativeCap,
      playerLevel,
      potentialBalance: Math.max(0, Math.round(num(overrides.potentialBalance, 1800000))),
      masterTeachCap: clamp(Math.round(num(overrides.masterTeachCap, 500)), 0, MAX_MASTER_TEACH_LEVEL),
      foundationLevels,
      nativeStats: { force, qi, bone, dex },
      learnedLevels,
      unlockedBooks,
      unlockedSpecialMoves,
      equippedSlots,
      mainWeaponId: str(overrides.mainWeaponId, ''),
      offWeaponId: str(overrides.offWeaponId, ''),
      mainWeaponCategory: WEAPON_CATEGORIES.includes(overrides.mainWeaponCategory) ? overrides.mainWeaponCategory : '剑',
      offWeaponCategory: WEAPON_CATEGORIES.includes(overrides.offWeaponCategory) ? overrides.offWeaponCategory : ''
    };
  }

  function createStarterMartialSystem() {
    // 方案 A：干净精简 —— 固定 10 门根基 + 1 门清晰标注 [示例] 且可随时删除的演示剑法 + 1 个默认沙盒角色预设
    const demoSword = createDefaultMartialArt({
      id: 'ma_demo_qingfeng_sword',
      name: '[示例] 青风剑法',
      description: '用于演示武学配置、招式成长、状态挂接与纸娃娃动作绑定的示例入门剑法（可随时修改或删除）。',
      sectId: 'qinglan',
      tier: 'entry',
      category: 'routine',
      rootId: 'root_sword',
      roleTags: ['攻击', '增益'],
      allowedWeapons: ['剑'],
      coeffs: { wai: 95, nei: 30, hit: 32, crit: 24, parry: 20 },
      passive: {
        attrMods: [{ target: 'crit', mode: 'flat', baseValue: 5, per100Lv: 4 }],
        combatMods: [{ target: 'attackSpeedBonus', baseValue: 0.03, per100Lv: 0.01 }],
        auraBuffIds: [],
        note: '演示：常驻微幅提升会心与出招速度（离派按 75% 折算）'
      },
      manuals: [],
      moves: [
        createDefaultMove({
          id: 'move_demo_qingfeng_slash',
          name: '清风拂柳',
          description: '随行动条替代普攻施展快剑直刺，并概率附加一层刀意示例标记。',
          unlockLevel: 10,
          triggerMode: 'on_bar',
          barRelation: 'replace_basic',
          cooldown: 6,
          mpCost: 22,
          kind: 'damage',
          basePower: 1.45,
          powerPer100Lv: 0.14,
          externalRatio: 85,
          internalRatio: 15,
          distanceSource: 'weapon',
          breakLayers: 0,
          area: 'single',
          targetCount: 1,
          statusApplications: [{ buffId: 'status_blade_intent', target: 'self', chance: 1, stacks: 1, durationOverride: 0, requireHit: true }],
          presentation: {
            mode: 'paperdoll_plus_svg',
            paperdollBinding: { mode: 'full', clipId: '' },
            svgPresetId: 'martial-liuyun-pierce',
            combatText: '{actor}剑锋轻颤，使出一式【清风拂柳】直取{target}！'
          }
        })
      ]
    });

    const defaultBuild = createDefaultCharacterBuild({
      id: 'build_default_1',
      name: '40级试演角色',
      sectId: 'qinglan',
      playerLevel: 40,
      foundationLevels: {
        root_sword: 120,
        root_internal: 120,
        root_lightness: 120,
        root_special: 40
      },
      learnedLevels: { ma_demo_qingfeng_sword: 100 },
      equippedSlots: { routine: 'ma_demo_qingfeng_sword', internal: '', lightness: '', special: '' },
      mainWeaponCategory: '剑'
    });

    return {
      schemaVersion: SCHEMA_VERSION,
      foundations: DEFAULT_FOUNDATIONS.map(f => normalizeFoundationDef(f, f)),
      martialArts: [demoSword],
      activeMartialId: demoSword.id,
      characterBuilds: [defaultBuild],
      activeBuildId: defaultBuild.id,
      ratingBaselineCoeffs: clone(DEFAULT_RATING_BASELINE_COEFFS)
    };
  }

  function normalizeMartialSystem(raw) {
    if (!raw || typeof raw !== 'object') {
      return createStarterMartialSystem();
    }
    const rawFoundMap = new Map(Array.isArray(raw.foundations) ? raw.foundations.map(f => [f?.id, f]) : []);
    const foundations = DEFAULT_FOUNDATIONS.map(def => normalizeFoundationDef(rawFoundMap.get(def.id), def));

    const seen = new Set();
    const martialArts = [];
    if (Array.isArray(raw.martialArts)) {
      for (const item of raw.martialArts) {
        const norm = createDefaultMartialArt(item);
        if (seen.has(norm.id)) continue;
        seen.add(norm.id);
        martialArts.push(norm);
      }
    }

    const builds = Array.isArray(raw.characterBuilds) && raw.characterBuilds.length
      ? raw.characterBuilds.map(createDefaultCharacterBuild)
      : [createDefaultCharacterBuild()];

    const rb = raw.ratingBaselineCoeffs && typeof raw.ratingBaselineCoeffs === 'object' ? raw.ratingBaselineCoeffs : {};
    const ratingBaselineCoeffs = {
      routine: normalizeCoeffs(rb.routine || DEFAULT_RATING_BASELINE_COEFFS.routine, 'routine'),
      internal: normalizeCoeffs(rb.internal || DEFAULT_RATING_BASELINE_COEFFS.internal, 'internal'),
      lightness: normalizeCoeffs(rb.lightness || DEFAULT_RATING_BASELINE_COEFFS.lightness, 'lightness'),
      sectMultiplier: clamp(rb.sectMultiplier ?? 1, 0.5, 1.5)
    };

    return {
      schemaVersion: SCHEMA_VERSION,
      foundations,
      martialArts,
      activeMartialId: martialArts.some(m => m.id === raw.activeMartialId) ? raw.activeMartialId : (martialArts[0]?.id || ''),
      characterBuilds: builds,
      activeBuildId: builds.some(b => b.id === raw.activeBuildId) ? raw.activeBuildId : (builds[0]?.id || ''),
      ratingBaselineCoeffs
    };
  }

  // =========================================================================
  // 4. Derivation Engine (docs/08 §4–§6.1 + Split Dual-Level + Single-Decay)
  // =========================================================================
  function resolveSectMultiplier(martialArt, characterSectId, exiledTest = false) {
    if (!martialArt || !martialArt.sectId || martialArt.sectId === 'none') return 1;
    if (exiledTest) return EXILED_SECT_MULTIPLIER;
    if (characterSectId === 'auto') return 1;
    return characterSectId === martialArt.sectId ? 1 : EXILED_SECT_MULTIPLIER;
  }

  function resolvePrimaryWeaponEngineKey(mainWeaponCategory, offWeaponCategory, disarmed = false) {
    if (disarmed) return 'fist';
    if (mainWeaponCategory && WEAPON_CATEGORY_TO_ENGINE[mainWeaponCategory]) {
      return WEAPON_CATEGORY_TO_ENGINE[mainWeaponCategory];
    }
    if (offWeaponCategory && WEAPON_CATEGORY_TO_ENGINE[offWeaponCategory]) {
      return WEAPON_CATEGORY_TO_ENGINE[offWeaponCategory];
    }
    return 'fist';
  }

  function isRoutineCompatibleWithWeapon(martialArt, weaponEngineKey) {
    if (!martialArt || martialArt.category !== 'routine') return true;
    if (weaponEngineKey === 'fist') {
      return Boolean(martialArt.allowsUnarmed) || martialArt.allowedWeapons.includes('拳套') || martialArt.rootId === 'root_fist';
    }
    const cat = ENGINE_TO_WEAPON_CATEGORY[weaponEngineKey];
    return Boolean(cat && martialArt.allowedWeapons.includes(cat));
  }

  function evaluateMoveAtLevel(move, martialLevel, sectMultiplier = 1, isRoutinePanelDamage = false) {
    const lv = clamp(Math.round(num(martialLevel, 1)), 1, MAX_MARTIAL_LEVEL);
    const scaleSteps = Math.max(0, lv - 1) / 100;
    const rawPower = Math.max(0, num(move.basePower, 1) + num(move.powerPer100Lv, 0) * scaleSteps);
    const rawFixed = Math.max(0, num(move.baseFixed, 0) + num(move.fixedPer100Lv, 0) * scaleSteps);
    const rawPercentMax = clamp(move.percentMax, 0, 1);

    // 叛门 75% 单次衰减原则（方案 A）：
    // - 套路面板直伤：面板攻击已由套路公式系数 ×75%，招式倍率不再二次衰减；但固定值/百分比等独立数值应用 1 次 75%
    // - 治疗/救治/护盾/非套路类攻击招式：未走该套路面板攻击，直接应用 1 次 75%
    const powerMult = isRoutinePanelDamage ? 1 : sectMultiplier;
    const independentMult = sectMultiplier;

    return {
      level: lv,
      power: Number((rawPower * powerMult).toFixed(4)),
      fixedValue: Number((rawFixed * independentMult).toFixed(2)),
      percentMax: Number((rawPercentMax * independentMult).toFixed(4)),
      rawPower: Number(rawPower.toFixed(4)),
      rawFixed: Number(rawFixed.toFixed(2)),
      sectMultiplier,
      singleDecayMode: isRoutinePanelDamage ? 'panel_only_no_double_decay' : 'independent_single_decay'
    };
  }

  function deriveCharacterSnapshot({
    martialSystem,
    build,
    formulaParams = {},
    equipmentLayer = null,
    buffLayer = null,
    disarmed = false
  }) {
    const sys = normalizeMartialSystem(martialSystem);
    const b = createDefaultCharacterBuild(build);
    const fp = {
      standardFactor: num(formulaParams.standardFactor, 0.1),
      standardHalf: num(formulaParams.standardHalf, 85),
      qiFactor: num(formulaParams.qiFactor, 0.4),
      qiHalf: num(formulaParams.qiHalf, 15)
    };
    const foundMap = Object.fromEntries(sys.foundations.map(f => [f.id, f]));
    const maMap = Object.fromEntries(sys.martialArts.map(m => [m.id, m]));

    const primaryWeaponKey = resolvePrimaryWeaponEngineKey(b.mainWeaponCategory, b.offWeaponCategory, disarmed);
    const primaryWeaponCat = ENGINE_TO_WEAPON_CATEGORY[primaryWeaponKey] || '拳套';

    // 1. 解析四激发槽与空位/不匹配回落
    const resolveSlot = (slot) => {
      const maId = b.equippedSlots[slot];
      const ma = maId ? maMap[maId] : null;
      if (slot === 'special') {
        if (ma && ma.category === 'special' && (b.learnedLevels[ma.id] || 0) > 0) {
          return {
            sourceType: 'martial',
            martialArt: ma,
            name: ma.name,
            level: b.learnedLevels[ma.id] || 0,
            coeffs: {},
            sectMultiplier: resolveSectMultiplier(ma, b.sectId, b.exiledTest),
            compatible: true,
            fallbackReason: ''
          };
        }
        return { sourceType: 'none', martialArt: null, name: '未激发（无回落）', level: 0, coeffs: {}, sectMultiplier: 1, compatible: true, fallbackReason: '' };
      }

      if (slot === 'routine') {
        const weaponRootId = WEAPON_ENGINE_TO_ROOT_ID[primaryWeaponKey] || 'root_fist';
        const weaponRoot = foundMap[weaponRootId];
        const weaponRootLv = b.foundationLevels[weaponRootId] || 0;
        if (ma && ma.category === 'routine' && (b.learnedLevels[ma.id] || 0) > 0) {
          const compat = !disarmed && isRoutineCompatibleWithWeapon(ma, primaryWeaponKey);
          if (compat) {
            return {
              sourceType: 'martial',
              martialArt: ma,
              name: ma.name,
              level: b.learnedLevels[ma.id] || 0,
              coeffs: ma.coeffs,
              sectMultiplier: resolveSectMultiplier(ma, b.sectId, b.exiledTest),
              compatible: true,
              fallbackReason: ''
            };
          }
          return {
            sourceType: weaponRootLv > 0 ? 'foundation_fallback' : 'none',
            martialArt: null,
            blockedMartialArt: ma,
            name: weaponRootLv > 0 ? `${weaponRoot.name}（回落）` : '未学对应根基（裸身）',
            level: weaponRootLv,
            coeffs: weaponRootLv > 0 ? weaponRoot.coeffs : {},
            sectMultiplier: 1,
            compatible: false,
            fallbackReason: disarmed
              ? `处于缴械状态，强制回落空手与${weaponRoot.name}`
              : `「${ma.name}」与当前主要兵器「${primaryWeaponCat}」不匹配，招式禁用并回落至${weaponRoot.name}`
          };
        }
        return {
          sourceType: weaponRootLv > 0 ? 'foundation_fallback' : 'none',
          martialArt: null,
          name: weaponRootLv > 0 ? `${weaponRoot.name}（空位回落）` : '未激发且无对应根基',
          level: weaponRootLv,
          coeffs: weaponRootLv > 0 ? weaponRoot.coeffs : {},
          sectMultiplier: 1,
          compatible: true,
          fallbackReason: weaponRootLv > 0 ? `套路未激发，已回落至${weaponRoot.name}` : ''
        };
      }

      // internal / lightness
      const rootId = slot === 'internal' ? 'root_internal' : 'root_lightness';
      const rootDef = foundMap[rootId];
      const rootLv = b.foundationLevels[rootId] || 0;
      if (ma && ma.category === slot && (b.learnedLevels[ma.id] || 0) > 0) {
        return {
          sourceType: 'martial',
          martialArt: ma,
          name: ma.name,
          level: b.learnedLevels[ma.id] || 0,
          coeffs: ma.coeffs,
          sectMultiplier: resolveSectMultiplier(ma, b.sectId, b.exiledTest),
          compatible: true,
          fallbackReason: ''
        };
      }
      return {
        sourceType: rootLv > 0 ? 'foundation_fallback' : 'none',
        martialArt: null,
        name: rootLv > 0 ? `${rootDef.name}（空位回落）` : '未激发且无对应根基',
        level: rootLv,
        coeffs: rootLv > 0 ? rootDef.coeffs : {},
        sectMultiplier: 1,
        compatible: true,
        fallbackReason: rootLv > 0 ? `${EQUIP_CATEGORY_MAP[slot].label}未激发，已回落至${rootDef.name}` : ''
      };
    };

    const resolvedSlots = {
      routine: resolveSlot('routine'),
      internal: resolveSlot('internal'),
      lightness: resolveSlot('lightness'),
      special: resolveSlot('special')
    };

    // 2. 聚合武学被动层（仅合法激发的普通武学提供被动，按各自门派倍率独立折算）
    const passiveNativeFlat = { force: 0, qi: 0, bone: 0, dex: 0 };
    const passiveNativePct = { force: 0, qi: 0, bone: 0, dex: 0 };
    const passiveDerivedFlat = {};
    const passiveDerivedPct = {};
    const passiveCombatMods = {
      attackSpeedBonus: 0,
      energyReturnChanceBonus: 0,
      energyReturnRatioBonus: 0,
      threatMultiplierBonus: 0,
      outgoingHealingBonus: 0,
      incomingHealingBonus: 0,
      skillCooldownBonus: 0,
      segmentDamageBonus: 0,
      controlDurationBonus: 0,
      controlResistBonus: 0
    };
    const passiveAuraBuffIds = [];

    for (const slot of ['routine', 'internal', 'lightness', 'special']) {
      const r = resolvedSlots[slot];
      if (r.sourceType !== 'martial' || !r.martialArt) continue;
      const ma = r.martialArt;
      const mult = r.sectMultiplier;
      const steps = Math.max(0, r.level - 1) / 100;
      for (const mod of (ma.passive?.attrMods || [])) {
        const val = (num(mod.baseValue, 0) + num(mod.per100Lv, 0) * steps) * mult;
        if (['force', 'qi', 'bone', 'dex'].includes(mod.target)) {
          if (mod.mode === 'percent') passiveNativePct[mod.target] += val;
          else passiveNativeFlat[mod.target] += val;
        } else {
          if (mod.mode === 'percent') passiveDerivedPct[mod.target] = (passiveDerivedPct[mod.target] || 0) + val;
          else passiveDerivedFlat[mod.target] = (passiveDerivedFlat[mod.target] || 0) + val;
        }
      }
      for (const mod of (ma.passive?.combatMods || [])) {
        const val = (num(mod.baseValue, 0) + num(mod.per100Lv, 0) * steps) * mult;
        if (Object.prototype.hasOwnProperty.call(passiveCombatMods, mod.target)) {
          passiveCombatMods[mod.target] += val;
        }
      }
      for (const buffId of (ma.passive?.auraBuffIds || [])) {
        passiveAuraBuffIds.push({ buffId, martialArtId: ma.id, martialLevel: r.level, sectMultiplier: mult });
      }
    }

    // 3. 合成最终原生四维（基础四维 + 武学被动层 + 装备层 + Buff层）
    const eqNatFlat = equipmentLayer?.nativeFlat || {};
    const eqNatPct = equipmentLayer?.nativePct || {};
    const bfNatFlat = buffLayer?.nativeFlat || {};
    const bfNatPct = buffLayer?.nativePct || {};
    const finalNative = {};
    for (const k of ['force', 'qi', 'bone', 'dex']) {
      const baseV = num(b.nativeStats[k], 20);
      const flatSum = baseV + passiveNativeFlat[k] + num(eqNatFlat[k], 0) + num(bfNatFlat[k], 0);
      const pctSum = passiveNativePct[k] + num(eqNatPct[k], 0) + num(bfNatPct[k], 0);
      finalNative[k] = Math.max(0, Number((flatSum * (1 + pctSum)).toFixed(2)));
    }

    // 4. 等级成长曲线
    const L = b.playerLevel;
    const stdCurve = (fp.standardFactor * L) / (L + fp.standardHalf);
    const qiCurve = (fp.qiFactor * L) / (L + fp.qiHalf);

    // 5. 11 项衍生属性（完全落实拆分双等级 + 武学被动层 + 装备层 + Buff层 + 完整瀑布明细）
    const rt = resolvedSlots.routine;
    const inS = resolvedSlots.internal;
    const lg = resolvedSlots.lightness;

    const eqDerFlat = equipmentLayer?.derivedFlat || {};
    const eqDerPct = equipmentLayer?.derivedPct || {};
    const bfDerFlat = buffLayer?.derivedFlat || {};
    const bfDerPct = buffLayer?.derivedPct || {};

    const specs = [
      {
        key: 'externalAttack', label: '外功攻击', base: 20, coreRate: 0.10, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.force * 0.005, attrFormula: `力道(${finalNative.force})×0.5%`,
        martialTerms: [{ slot: 'routine', name: rt.name, coeff: num(rt.coeffs.wai, 0), level: rt.level, mult: rt.sectMultiplier }]
      },
      {
        key: 'internalAttack', label: '内功攻击', base: 20, coreRate: 0.10, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.qi * 0.006, attrFormula: `气劲(${finalNative.qi})×0.6%`,
        martialTerms: [{ slot: 'routine', name: rt.name, coeff: num(rt.coeffs.nei, 0), level: rt.level, mult: rt.sectMultiplier }]
      },
      {
        key: 'externalDefense', label: '外功防御', base: 20, coreRate: 0.10, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.force * 0.003 + finalNative.bone * 0.006, attrFormula: `力道×0.3% + 根骨×0.6%`,
        martialTerms: [{ slot: 'internal', name: inS.name, coeff: num(inS.coeffs.wai_def, 0), level: inS.level, mult: inS.sectMultiplier }]
      },
      {
        key: 'internalDefense', label: '内功防御', base: 20, coreRate: 0.10, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.bone * 0.006 + finalNative.qi * 0.003, attrFormula: `根骨×0.6% + 气劲×0.3%`,
        martialTerms: [{ slot: 'internal', name: inS.name, coeff: num(inS.coeffs.nei_def, 0), level: inS.level, mult: inS.sectMultiplier }]
      },
      {
        key: 'maxHp', label: '气血上限', base: 300, coreRate: 0.10, curve: qiCurve, extraFlat: L * 50,
        attrBonus: finalNative.bone * 0.01, attrFormula: `根骨(${finalNative.bone})×1.0%`,
        martialTerms: [{ slot: 'internal', name: inS.name, coeff: num(inS.coeffs.qi, 0), level: inS.level, mult: inS.sectMultiplier }]
      },
      {
        key: 'maxMp', label: '内力上限', base: 100, coreRate: 0.80, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.qi * 0.016, attrFormula: `气劲(${finalNative.qi})×1.6%`,
        martialTerms: [{ slot: 'internal', name: inS.name, coeff: num(inS.coeffs.neili, 0), level: inS.level, mult: inS.sectMultiplier }]
      },
      {
        key: 'hit', label: '命中', base: 10, coreRate: 0.05, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.dex * 0.007, attrFormula: `身法(${finalNative.dex})×0.7%`,
        martialTerms: [
          { slot: 'lightness', name: lg.name, coeff: num(lg.coeffs.hit, 0), level: lg.level, mult: lg.sectMultiplier },
          { slot: 'routine', name: rt.name, coeff: num(rt.coeffs.hit, 0), level: rt.level, mult: rt.sectMultiplier }
        ]
      },
      {
        key: 'dodge', label: '闪避', base: 10, coreRate: -0.10, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.dex * 0.006, attrFormula: `身法(${finalNative.dex})×0.6%`,
        martialTerms: [{ slot: 'lightness', name: lg.name, coeff: num(lg.coeffs.dodge, 0), level: lg.level, mult: lg.sectMultiplier }]
      },
      {
        key: 'crit', label: '会心', base: 10, coreRate: -0.05, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.dex * 0.005, attrFormula: `身法(${finalNative.dex})×0.5%`,
        martialTerms: [
          { slot: 'lightness', name: lg.name, coeff: num(lg.coeffs.crit, 0), level: lg.level, mult: lg.sectMultiplier },
          { slot: 'routine', name: rt.name, coeff: num(rt.coeffs.crit, 0), level: rt.level, mult: rt.sectMultiplier }
        ]
      },
      {
        key: 'antiCrit', label: '御心', base: 10, coreRate: 0.20, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.bone * 0.005, attrFormula: `根骨(${finalNative.bone})×0.5%`,
        martialTerms: [{ slot: 'internal', name: inS.name, coeff: num(inS.coeffs.non_crit, 0), level: inS.level, mult: inS.sectMultiplier }]
      },
      {
        key: 'parry', label: '招架', base: 10, coreRate: 0.05, curve: stdCurve, extraFlat: 0,
        attrBonus: finalNative.dex * 0.006, attrFormula: `身法(${finalNative.dex})×0.6%`,
        martialTerms: [
          { slot: 'lightness', name: lg.name, coeff: num(lg.coeffs.parry, 0), level: lg.level, mult: lg.sectMultiplier },
          { slot: 'routine', name: rt.name, coeff: num(rt.coeffs.parry, 0), level: rt.level, mult: rt.sectMultiplier }
        ]
      }
    ];

    const derived = {};
    const waterfall = {};
    for (const sp of specs) {
      const termDetails = sp.martialTerms.map(t => {
        const contribution = (t.coeff * t.level / 100) * t.mult;
        return { ...t, contribution: Number(contribution.toFixed(2)) };
      });
      const martialContrib = termDetails.reduce((acc, t) => acc + t.contribution, 0);
      const martialCore = sp.base + martialContrib;
      const growthMult = 1 + sp.attrBonus + sp.coreRate + sp.curve;
      const coreResult = martialCore * growthMult;
      const passiveLayerVal = (passiveDerivedFlat[sp.key] || 0) * (1 + (passiveDerivedPct[sp.key] || 0));
      const equipLayerVal = num(eqDerFlat[sp.key], 0) * (1 + num(eqDerPct[sp.key], 0));
      const buffLayerVal = num(bfDerFlat[sp.key], 0) * (1 + num(bfDerPct[sp.key], 0));
      const total = Math.max(1, Math.round(coreResult + passiveLayerVal + equipLayerVal + buffLayerVal + sp.extraFlat));

      derived[sp.key] = total;
      waterfall[sp.key] = {
        label: sp.label,
        base: sp.base,
        martialTerms: termDetails,
        martialCore: Number(martialCore.toFixed(2)),
        attrBonus: Number(sp.attrBonus.toFixed(4)),
        attrFormula: sp.attrFormula,
        coreRate: sp.coreRate,
        levelCurve: Number(sp.curve.toFixed(4)),
        growthMult: Number(growthMult.toFixed(4)),
        coreResult: Number(coreResult.toFixed(1)),
        passiveLayer: Number(passiveLayerVal.toFixed(1)),
        equipLayer: Number(equipLayerVal.toFixed(1)),
        buffLayer: Number(buffLayerVal.toFixed(1)),
        extraFlat: sp.extraFlat,
        finalValue: total
      };
    }

    // 6. 汇总当前已激发且已解锁的全部可用招式
    const unlockedSpecialSet = new Set(b.unlockedSpecialMoves);
    const unlockedMoves = [];
    for (const slot of ['routine', 'internal', 'lightness', 'special']) {
      const r = resolvedSlots[slot];
      if (r.sourceType !== 'martial' || !r.martialArt) continue;
      const ma = r.martialArt;
      for (const mv of (ma.moves || [])) {
        const levelOk = r.level >= mv.unlockLevel;
        const specialOk = !mv.specialUnlock?.required || unlockedSpecialSet.has(mv.id);
        const weaponOk = mv.weaponUsage === 'none' || !disarmed;
        const isRoutinePanelDamage = slot === 'routine' && mv.kind === 'damage';
        const evalResult = evaluateMoveAtLevel(mv, r.level, r.sectMultiplier, isRoutinePanelDamage);
        unlockedMoves.push({
          slot,
          martialArtId: ma.id,
          martialArtName: ma.name,
          martialCategory: ma.category,
          martialLevel: r.level,
          sectId: ma.sectId,
          sectMultiplier: r.sectMultiplier,
          move: mv,
          evaluated: evalResult,
          unlocked: levelOk && specialOk,
          usable: levelOk && specialOk && weaponOk && mv.enabled,
          lockReason: !levelOk
            ? `需「${ma.name}」${mv.unlockLevel}级`
            : (!specialOk ? `需特殊解锁（${mv.specialUnlock?.note || mv.specialUnlock?.sourceType}）` : (!weaponOk ? '当前状态不可用' : ''))
        });
      }
    }

    // 7. 合并战斗修正层
    const eqCm = equipmentLayer?.combatMods || {};
    const bfCm = buffLayer?.combatMods || {};
    const combatModifiers = {};
    for (const key of Object.keys(passiveCombatMods)) {
      combatModifiers[key] = Number((passiveCombatMods[key] + num(eqCm[key], 0) + num(bfCm[key], 0)).toFixed(4));
    }

    return {
      build: b,
      primaryWeaponKey,
      primaryWeaponCat,
      resolvedSlots,
      freePoints: computeFoundationFreePoints(b.foundationLevels),
      finalNative,
      derived,
      waterfall,
      combatModifiers,
      passiveAuraBuffIds,
      unlockedMoves
    };
  }

  /**
   * 把角色沙盒配置一键编译成战斗模拟单位可用招式与属性补丁
   */
  function compileBuildToCombatUnitPatch(snapshot) {
    const actions = [];
    for (const entry of snapshot.unlockedMoves) {
      if (!entry.unlocked) continue;
      const mv = entry.move;
      const ev = entry.evaluated;
      actions.push({
        id: `ma_act_${entry.martialArtId}_${mv.id}`,
        presetId: mv.id,
        martialArtId: entry.martialArtId,
        martialArtName: entry.martialArtName,
        martialType: entry.martialCategory,
        martialLevel: entry.martialLevel,
        sectId: entry.sectId,
        sectMultiplier: entry.sectMultiplier,
        rootType: FOUNDATION_MAP[snapshot.resolvedSlots[entry.slot]?.martialArt?.rootId]?.engineKey || entry.martialCategory,
        roleTags: [...(snapshot.resolvedSlots[entry.slot]?.martialArt?.roleTags || [])],
        weaponUsage: mv.weaponUsage,
        name: mv.name,
        enabled: mv.enabled,
        auto: mv.auto,
        priority: mv.priority,
        kind: mv.kind === 'rescue' ? 'heal' : mv.kind,
        rescue: mv.kind === 'rescue',
        triggerMode: mv.triggerMode,
        barRelation: mv.barRelation,
        immediateBarAction: mv.immediateBarAction,
        releaseType: 'instant',
        castTime: 0,
        recovery: 0.4,
        useGcd: mv.useGcd,
        cooldown: mv.cooldown,
        mpCost: mv.mpCost,
        mpCostMode: mv.mpCostMode,
        power: ev.power,
        externalPower: 0,
        internalPower: 0,
        fixedValue: ev.fixedValue,
        percentMax: ev.percentMax,
        externalRatio: mv.externalRatio,
        internalRatio: mv.internalRatio,
        segments: clone(mv.segments),
        distanceSource: mv.distanceSource,
        minRange: mv.minRange,
        maxRange: mv.maxRange,
        ignoreDistance: mv.distanceSource === 'ignore',
        breakLayers: mv.breakLayers,
        area: mv.area,
        targetCount: mv.targetCount,
        secondaryMultiplier: mv.secondaryMultiplier,
        targetPolicy: mv.targetPolicy,
        faction: mv.faction,
        canCrit: mv.canCrit,
        canParry: mv.canParry,
        ignoreProtection: mv.ignoreProtection,
        pierceShield: mv.pierceShield,
        interrupt: mv.interrupt,
        threatMultiplier: mv.threatMultiplier,
        statusApplications: clone(mv.statusApplications),
        markSynergy: clone(mv.markSynergy),
        dispel: clone(mv.dispel),
        presentationId: mv.presentation?.svgPresetId || 'martial-custom',
        presentationMode: mv.presentation?.mode || 'svg',
        paperdollBinding: clone(mv.presentation?.paperdollBinding || {}),
        combatText: mv.presentation?.combatText || ''
      });
    }

    const loadoutSlots = {};
    for (const slot of ['routine', 'internal', 'lightness', 'special']) {
      const maId = str(snapshot.build.equippedSlots?.[slot], '');
      loadoutSlots[slot] = {
        martialArtId: maId,
        level: maId ? clamp(Math.round(num(snapshot.build.learnedLevels?.[maId], 100)), 1, MAX_MARTIAL_LEVEL) : 100
      };
    }

    return {
      name: snapshot.build.name,
      level: snapshot.build.playerLevel,
      sectId: snapshot.build.sectId,
      martialDriven: true,
      martialBuildId: snapshot.build.id,
      martialLoadout: {
        exiled: Boolean(snapshot.build.exiledTest),
        slots: loadoutSlots,
        moveOverrides: {}
      },
      nativeStats: clone(snapshot.build.nativeStats),
      maxHp: snapshot.derived.maxHp,
      maxMp: snapshot.derived.maxMp,
      externalAttack: snapshot.derived.externalAttack,
      internalAttack: snapshot.derived.internalAttack,
      externalDefense: snapshot.derived.externalDefense,
      internalDefense: snapshot.derived.internalDefense,
      hit: snapshot.derived.hit,
      dodge: snapshot.derived.dodge,
      crit: snapshot.derived.crit,
      antiCrit: snapshot.derived.antiCrit,
      parry: snapshot.derived.parry,
      attackSpeedBonus: snapshot.combatModifiers.attackSpeedBonus || 0,
      energyReturnChanceBonus: snapshot.combatModifiers.energyReturnChanceBonus || 0,
      energyReturnRatioBonus: snapshot.combatModifiers.energyReturnRatioBonus || 0,
      outgoingHealingMultiplier: Number((1 + (snapshot.combatModifiers.outgoingHealingBonus || 0)).toFixed(4)),
      incomingHealingMultiplier: Number((1 + (snapshot.combatModifiers.incomingHealingBonus || 0)).toFixed(4)),
      passiveAuraBuffs: clone(snapshot.passiveAuraBuffIds),
      actions
    };
  }

  function normalizeUnitMartialLoadout(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const rawSlots = src.slots && typeof src.slots === 'object' ? src.slots : {};
    const slots = {};
    for (const slot of ['routine', 'internal', 'lightness', 'special']) {
      const entry = rawSlots[slot] && typeof rawSlots[slot] === 'object' ? rawSlots[slot] : {};
      slots[slot] = {
        martialArtId: str(entry.martialArtId, ''),
        level: clamp(Math.round(num(entry.level, 100)), 1, MAX_MARTIAL_LEVEL)
      };
    }
    const moveOverrides = {};
    if (src.moveOverrides && typeof src.moveOverrides === 'object') {
      for (const [k, v] of Object.entries(src.moveOverrides)) {
        if (!k || !v || typeof v !== 'object') continue;
        moveOverrides[String(k)] = {
          ...(typeof v.enabled === 'boolean' ? { enabled: v.enabled } : {}),
          ...(typeof v.auto === 'boolean' ? { auto: v.auto } : {})
        };
      }
    }
    return {
      exiled: Boolean(src.exiled),
      slots,
      moveOverrides
    };
  }

  function hasExcitedMartialLoadout(raw) {
    const loadout = normalizeUnitMartialLoadout(raw);
    return ['routine', 'internal', 'lightness', 'special'].some(slot => Boolean(loadout.slots[slot].martialArtId));
  }

  function resolveUnitWeaponCategoriesForMartial(unitConfig = {}, equipmentSummary = null) {
    const mainItem = equipmentSummary?.equippedBySlot?.mainWeapon || null;
    const offItem = equipmentSummary?.equippedBySlot?.offWeapon || null;
    const resolveCat = (item, hand) => {
      if (item && typeof item === 'object') {
        const rawCat = str(item.weaponCategory, '');
        if (WEAPON_CATEGORY_TO_ENGINE[rawCat]) return rawCat === '空手' ? '拳套' : rawCat;
        const eng = str(item.combatProfile?.weaponType, '');
        if (ENGINE_TO_WEAPON_CATEGORY[eng]) return ENGINE_TO_WEAPON_CATEGORY[eng];
      }
      if (hand && hand.enabled !== false && ENGINE_TO_WEAPON_CATEGORY[hand.weaponType]) {
        return ENGINE_TO_WEAPON_CATEGORY[hand.weaponType];
      }
      return '';
    };
    const mainCat = resolveCat(mainItem, unitConfig?.mainHand) || '拳套';
    const offCat = resolveCat(offItem, unitConfig?.offHand?.enabled ? unitConfig.offHand : null) || '';
    return { mainWeaponCategory: mainCat, offWeaponCategory: offCat };
  }

  /**
   * 战斗模拟单位四槽位武学激发实时推导：
   * - 由策划在单位上直接激发 套路/内功/轻功/奇门 并填写有效等级（1～1000）+ 叛门开关
   * - 按正式公式实时推导 11 项衍生数值（含武学被动 + 13 槽装备叠加）、开战常驻光环与自动解锁招式
   */
  function deriveUnitMartialLoadout({
    martialSystem,
    unitConfig = {},
    equipmentSummary = null,
    formulaParams = {},
    disarmed = false
  } = {}) {
    const loadout = normalizeUnitMartialLoadout(unitConfig?.martialLoadout);
    if (!hasExcitedMartialLoadout(loadout)) return null;
    const sys = normalizeMartialSystem(martialSystem);
    const maMap = new Map(sys.martialArts.map(m => [m.id, m]));

    const equippedSlots = { routine: '', internal: '', lightness: '', special: '' };
    const learnedLevels = {};
    const allMoveIds = [];
    let activeSlotCount = 0;

    for (const slot of ['routine', 'internal', 'lightness', 'special']) {
      const entry = loadout.slots[slot];
      const ma = entry.martialArtId ? maMap.get(entry.martialArtId) : null;
      if (ma && ma.category === slot) {
        equippedSlots[slot] = ma.id;
        learnedLevels[ma.id] = entry.level;
        activeSlotCount += 1;
        for (const mv of (ma.moves || [])) allMoveIds.push(mv.id);
      }
    }
    if (!activeSlotCount) return null;

    const { mainWeaponCategory, offWeaponCategory } = resolveUnitWeaponCategoriesForMartial(unitConfig, equipmentSummary);
    const build = createDefaultCharacterBuild({
      id: unitConfig.martialBuildId || `unit_${unitConfig.id || 'combat'}`,
      name: unitConfig.name || '战斗单位',
      playerLevel: clamp(Math.round(num(unitConfig.level, 10)), 1, MAX_PLAYER_LEVEL),
      sectId: 'auto',
      exiledTest: loadout.exiled,
      bypassNativeCap: true,
      nativeStats: unitConfig.nativeStats || { force: 20, qi: 20, bone: 20, dex: 20 },
      mainWeaponCategory,
      offWeaponCategory,
      foundationLevels: {},
      learnedLevels,
      equippedSlots,
      unlockedSpecialMoves: allMoveIds
    });

    const bareSnapshot = deriveCharacterSnapshot({
      martialSystem: sys,
      build,
      formulaParams,
      equipmentLayer: null,
      disarmed
    });
    const fullSnapshot = deriveCharacterSnapshot({
      martialSystem: sys,
      build,
      formulaParams,
      equipmentLayer: equipmentSummary?.rawEquipmentLayer || null,
      disarmed
    });

    // 收集被兵器不匹配阻断的套路招式，方便 UI 明确展示禁用原因
    const allMoves = [...fullSnapshot.unlockedMoves];
    const rtResolved = fullSnapshot.resolvedSlots.routine;
    if (rtResolved && !rtResolved.compatible && rtResolved.blockedMartialArt) {
      const blockedMa = rtResolved.blockedMartialArt;
      const blockedLv = learnedLevels[blockedMa.id] || 1;
      const mult = resolveSectMultiplier(blockedMa, 'auto', loadout.exiled);
      for (const mv of (blockedMa.moves || [])) {
        const evalResult = evaluateMoveAtLevel(mv, blockedLv, mult, mv.kind === 'damage');
        allMoves.push({
          slot: 'routine',
          martialArtId: blockedMa.id,
          martialArtName: blockedMa.name,
          martialCategory: blockedMa.category,
          martialLevel: blockedLv,
          sectId: blockedMa.sectId,
          sectMultiplier: mult,
          move: mv,
          evaluated: evalResult,
          unlocked: false,
          usable: false,
          weaponBlocked: true,
          lockReason: rtResolved.fallbackReason || '当前兵器与套路不匹配，招式禁用'
        });
      }
    }

    const actions = [];
    for (const entry of fullSnapshot.unlockedMoves) {
      if (!entry.unlocked) continue;
      const mv = entry.move;
      const ev = entry.evaluated;
      const moveKey = `${entry.martialArtId}::${mv.id}`;
      const override = loadout.moveOverrides[moveKey] || {};
      const enabled = typeof override.enabled === 'boolean' ? override.enabled : mv.enabled !== false;
      const auto = typeof override.auto === 'boolean' ? override.auto : mv.auto !== false;
      actions.push({
        id: `ma_act_${entry.martialArtId}_${mv.id}`,
        moveKey,
        presetId: mv.id,
        martialArtId: entry.martialArtId,
        martialArtName: entry.martialArtName,
        martialType: entry.martialCategory,
        martialLevel: entry.martialLevel,
        sectId: entry.sectId,
        sectMultiplier: entry.sectMultiplier,
        rootType: FOUNDATION_MAP[fullSnapshot.resolvedSlots[entry.slot]?.martialArt?.rootId]?.engineKey || entry.martialCategory,
        roleTags: [...(fullSnapshot.resolvedSlots[entry.slot]?.martialArt?.roleTags || [])],
        weaponUsage: mv.weaponUsage,
        name: mv.name,
        enabled,
        auto,
        priority: mv.priority,
        kind: mv.kind === 'rescue' ? 'heal' : mv.kind,
        rescue: mv.kind === 'rescue',
        triggerMode: mv.triggerMode,
        barRelation: mv.barRelation,
        immediateBarAction: mv.immediateBarAction,
        releaseType: 'instant',
        castTime: 0,
        recovery: 0.4,
        useGcd: mv.useGcd,
        cooldown: mv.cooldown,
        mpCost: mv.mpCost,
        mpCostMode: mv.mpCostMode,
        power: ev.power,
        externalPower: 0,
        internalPower: 0,
        fixedValue: ev.fixedValue,
        percentMax: ev.percentMax,
        externalRatio: mv.externalRatio,
        internalRatio: mv.internalRatio,
        segments: clone(mv.segments),
        distanceSource: mv.distanceSource,
        minRange: mv.minRange,
        maxRange: mv.maxRange,
        ignoreDistance: mv.distanceSource === 'ignore',
        breakLayers: mv.breakLayers,
        area: mv.area,
        targetCount: mv.targetCount,
        secondaryMultiplier: mv.secondaryMultiplier,
        targetPolicy: mv.targetPolicy,
        faction: mv.faction,
        canCrit: mv.canCrit,
        canParry: mv.canParry,
        ignoreProtection: mv.ignoreProtection,
        pierceShield: mv.pierceShield,
        interrupt: mv.interrupt,
        threatMultiplier: mv.threatMultiplier,
        statusApplications: clone(mv.statusApplications),
        markSynergy: clone(mv.markSynergy),
        dispel: clone(mv.dispel),
        presentationId: mv.presentation?.svgPresetId || 'martial-custom',
        presentationMode: mv.presentation?.mode || 'svg',
        paperdollBinding: clone(mv.presentation?.paperdollBinding || {}),
        combatText: mv.presentation?.combatText || ''
      });
    }

    const round4 = v => Math.round(num(v, 0) * 10000) / 10000;
    const eqCm = equipmentSummary?.rawEquipmentLayer?.combatMods || {};
    const bareCm = bareSnapshot.combatModifiers || {};
    const rawAs = num(unitConfig.attackSpeedBonus, 0);
    const rawErC = num(unitConfig.energyReturnChanceBonus, 0);
    const rawErR = num(unitConfig.energyReturnRatioBonus, 0);
    const rawOutDmg = Math.max(0, num(unitConfig.outgoingDamageMultiplier, 1));
    const rawInDmg = Math.max(0, num(unitConfig.incomingDamageMultiplier, 1));
    const rawOutHeal = Math.max(0, num(unitConfig.outgoingHealingMultiplier, 1));
    const rawInHeal = Math.max(0, num(unitConfig.incomingHealingMultiplier, 1));

    const bareModifiers = {
      attackSpeedBonus: round4(rawAs + num(bareCm.attackSpeedBonus, 0)),
      energyReturnChanceBonus: round4(rawErC + num(bareCm.energyReturnChanceBonus, 0)),
      energyReturnRatioBonus: round4(rawErR + num(bareCm.energyReturnRatioBonus, 0)),
      outgoingDamageMultiplier: round4(rawOutDmg),
      incomingDamageMultiplier: round4(rawInDmg),
      outgoingHealingMultiplier: Math.max(0, round4(rawOutHeal * Math.max(0, 1 + num(bareCm.outgoingHealingBonus, 0)))),
      incomingHealingMultiplier: Math.max(0, round4(rawInHeal * Math.max(0, 1 + num(bareCm.incomingHealingBonus, 0))))
    };

    const appliedReduction = clamp(num(eqCm.damageReduction, 0), -5, 0.75);
    const finalEffective = {
      ...fullSnapshot.derived,
      attackSpeedBonus: Math.max(-0.9, round4(bareModifiers.attackSpeedBonus + num(eqCm.attackSpeedBonus, 0))),
      energyReturnChanceBonus: round4(bareModifiers.energyReturnChanceBonus + num(eqCm.energyReturnChanceBonus, 0)),
      energyReturnRatioBonus: round4(bareModifiers.energyReturnRatioBonus + num(eqCm.energyReturnRatioBonus, 0)),
      outgoingDamageMultiplier: Math.max(0, round4(bareModifiers.outgoingDamageMultiplier * Math.max(0, 1 + num(eqCm.outgoingDamageBonus, 0)))),
      incomingDamageMultiplier: Math.max(0, round4(bareModifiers.incomingDamageMultiplier * Math.max(0.25, 1 - appliedReduction))),
      outgoingHealingMultiplier: Math.max(0, round4(bareModifiers.outgoingHealingMultiplier * Math.max(0, 1 + num(eqCm.outgoingHealingBonus, 0)))),
      incomingHealingMultiplier: Math.max(0, round4(bareModifiers.incomingHealingMultiplier * Math.max(0, 1 + num(eqCm.incomingHealingBonus, 0))))
    };

    const bare = { ...bareSnapshot.derived, ...bareModifiers };
    const bonus = {};
    for (const k of Object.keys(finalEffective)) {
      bonus[k] = Number((num(finalEffective[k], 0) - num(bare[k], 0)).toFixed(4));
    }

    const nativeBase = {
      force: num(unitConfig.nativeStats?.force, 20),
      qi: num(unitConfig.nativeStats?.qi, 20),
      bone: num(unitConfig.nativeStats?.bone, 20),
      dex: num(unitConfig.nativeStats?.dex, 20)
    };
    const nativeBonus = {};
    for (const k of ['force', 'qi', 'bone', 'dex']) {
      nativeBonus[k] = Number((num(fullSnapshot.finalNative[k], 0) - nativeBase[k]).toFixed(2));
    }

    return {
      loadout,
      activeSlotCount,
      primaryWeaponKey: fullSnapshot.primaryWeaponKey,
      primaryWeaponCat: fullSnapshot.primaryWeaponCat,
      resolvedSlots: fullSnapshot.resolvedSlots,
      bareSnapshot,
      fullSnapshot,
      nativeBase,
      nativeBonus,
      nativeFinal: fullSnapshot.finalNative,
      bare,
      bonus,
      finalEffective,
      damageReductionCapped: num(eqCm.damageReduction, 0) > 0.75,
      passiveAuraBuffIds: clone(fullSnapshot.passiveAuraBuffIds),
      allMoves,
      actions
    };
  }

  // =========================================================================
  // 4.5. Multi-Segment & Paperdoll Impact Sync Helpers
  // =========================================================================
  function round2(v) {
    return Math.round(num(v, 0) * 100) / 100;
  }

  function extractClipImpactMarkers(clip, rawTimeline = null) {
    if (!clip && !rawTimeline) return [];
    const rawTl = rawTimeline || clip?.timeline || null;
    const rawDuration = num(rawTl?.duration, 0);
    const clipDurationMs = num(clip?.durationMs, rawDuration);
    let source = [];
    if (Array.isArray(clip?.markers)) {
      source = clip.markers;
    } else if (Array.isArray(rawTl?.markers)) {
      const frames = Array.isArray(rawTl.frames) ? rawTl.frames : [];
      const lastU = frames.length ? Math.max(...frames.map(f => num(f?.u, 0))) : 10000;
      source = rawTl.markers.filter(m => m && m.kind === 'impact' && num(m.u, 0) <= lastU);
    }
    const basisMs = rawDuration > 0 ? rawDuration : clipDurationMs;
    return source
      .filter(m => m && typeof m === 'object')
      .map((m, idx) => {
        const u = num(m.u, 0);
        const atMs = basisMs > 0 ? Math.round(basisMs * u / 10000) : 0;
        const attackType = m.attackType || m.payload?.attackType || (m.payload?.point ? 'melee' : '');
        const hitRegion = m.hitRegion || m.payload?.hitRegion || (attackType === 'melee' ? 'torso' : '');
        return {
          id: str(m.id, `marker_${idx + 1}`),
          name: str(m.name, `攻击点 ${idx + 1}`),
          u,
          atMs,
          attackType,
          hitRegion
        };
      })
      .sort((a, b) => a.u - b.u);
  }

  function buildEvenSegments(count, totalRatio = 1) {
    const n = clamp(Math.round(num(count, 1)), 1, 8);
    const total = round2(Math.max(0.05 * n, num(totalRatio, 1)));
    if (n === 1) {
      return [{ powerRatio: total, label: '主段' }];
    }
    const base = Math.max(0.05, Math.floor((total / n) * 100) / 100);
    const result = [];
    let acc = 0;
    for (let i = 0; i < n; i += 1) {
      const ratio = i === n - 1
        ? Math.max(0.05, round2(total - acc))
        : base;
      acc = round2(acc + ratio);
      result.push({
        powerRatio: ratio,
        label: `第${i + 1}段`
      });
    }
    return result;
  }

  function resizeMoveSegments(currentSegments, targetCount, options = {}) {
    const n = clamp(Math.round(num(targetCount, 1)), 1, 8);
    const existing = Array.isArray(currentSegments) && currentSegments.length
      ? currentSegments.map((seg, i) => ({
        powerRatio: Math.max(0.05, num(seg?.powerRatio, 1)),
        label: str(seg?.label, `第${i + 1}段`),
        ...(str(seg?.markerId, '') ? { markerId: str(seg.markerId, '') } : {})
      }))
      : [{ powerRatio: 1, label: '主段' }];
    const prevTotal = round2(existing.reduce((s, seg) => s + seg.powerRatio, 0)) || 1;
    const clearMarkerIds = Boolean(options.clearMarkerIds);
    const forceEven = Boolean(options.forceEven);

    if (forceEven || existing.length === 1) {
      const even = buildEvenSegments(n, prevTotal);
      if (!clearMarkerIds) {
        even.forEach((seg, i) => {
          if (existing[i]?.markerId) seg.markerId = existing[i].markerId;
        });
      }
      return even;
    }
    if (n === 1) {
      return [{
        powerRatio: prevTotal,
        label: '主段',
        ...(!clearMarkerIds && existing[0]?.markerId ? { markerId: existing[0].markerId } : {})
      }];
    }
    // Check if existing ratios are essentially uniform; if so, keep them evenly split preserving total
    const first = existing[0].powerRatio;
    const isUniform = existing.every(seg => Math.abs(seg.powerRatio - first) <= 0.02);
    if (isUniform) {
      const even = buildEvenSegments(n, prevTotal);
      return even.map((seg, i) => ({
        powerRatio: seg.powerRatio,
        label: existing[i]?.label && existing[i].label !== '主段' ? existing[i].label : seg.label,
        ...(!clearMarkerIds && existing[i]?.markerId ? { markerId: existing[i].markerId } : {})
      }));
    }
    const next = existing.slice(0, n).map((seg, i) => ({
      powerRatio: seg.powerRatio,
      label: seg.label && seg.label !== '主段' ? seg.label : `第${i + 1}段`,
      ...(!clearMarkerIds && seg.markerId ? { markerId: seg.markerId } : {})
    }));
    const fallbackRatio = existing[existing.length - 1]?.powerRatio || round2(1 / n);
    while (next.length < n) {
      next.push({
        powerRatio: Math.max(0.05, round2(fallbackRatio)),
        label: `第${next.length + 1}段`
      });
    }
    return next;
  }

  function inspectMoveSegmentClipSync(move, clip, rawTimeline = null) {
    const segments = Array.isArray(move?.segments) && move.segments.length
      ? move.segments
      : [{ powerRatio: 1, label: '主段' }];
    const segmentCount = segments.length;
    const presMode = move?.presentation?.mode || 'svg';
    const pbMode = move?.presentation?.paperdollBinding?.mode === 'combo' ? 'combo' : 'full';
    if (presMode === 'svg' || pbMode !== 'full' || !clip) {
      return {
        hasClip: false,
        clipId: '',
        clipName: '',
        segmentCount,
        markerCount: 0,
        markers: [],
        status: 'no_clip',
        message: ''
      };
    }
    const markers = extractClipImpactMarkers(clip, rawTimeline);
    const markerCount = markers.length;
    const clipName = str(clip.name, clip.id || '未命名动作');
    if (markerCount === 0) {
      return {
        hasClip: true,
        clipId: str(clip.id, ''),
        clipName,
        segmentCount,
        markerCount: 0,
        markers,
        status: 'no_markers',
        message: `已绑定动作「${clipName}」暂未标记攻击点，战斗时将按时间轴均匀分布触发 ${segmentCount} 段结算。`
      };
    }
    if (segmentCount < markerCount) {
      const skipped = markerCount - segmentCount;
      return {
        hasClip: true,
        clipId: str(clip.id, ''),
        clipName,
        segmentCount,
        markerCount,
        markers,
        status: 'fewer_segments',
        message: `动作「${clipName}」包含 ${markerCount} 个攻击点，但招式当前仅配置了 ${segmentCount} 段：后 ${skipped} 个攻击点在战斗中不会结算伤害，也不会触发受击动作。`
      };
    }
    if (segmentCount > markerCount) {
      const extra = segmentCount - markerCount;
      return {
        hasClip: true,
        clipId: str(clip.id, ''),
        clipName,
        segmentCount,
        markerCount,
        markers,
        status: 'more_segments',
        message: `招式当前配置了 ${segmentCount} 段，但动作「${clipName}」仅包含 ${markerCount} 个攻击点：多出的 ${extra} 段将按时间轴均分位置兜底结算。`
      };
    }
    const times = markers.map(m => `${m.atMs}ms`).join(' / ');
    return {
      hasClip: true,
      clipId: str(clip.id, ''),
      clipName,
      segmentCount,
      markerCount,
      markers,
      status: 'matched',
      message: `已与动作「${clipName}」的 ${markerCount} 个攻击点对齐（${times}）`
    };
  }

  // =========================================================================
  // 5. Validation & Health Check
  // =========================================================================
  function validateMartialSystem(martialSystem, buffSystem = null, paperdollLibrary = null) {
    const sys = normalizeMartialSystem(martialSystem);
    const buffIds = new Set((buffSystem?.buffs || []).map(b => b.id));
    const clipList = Array.isArray(paperdollLibrary?.timelineActions) ? paperdollLibrary.timelineActions : [];
    const clipMap = new Map(clipList.map(c => [c.id, c]));
    const clipIds = new Set(clipMap.keys());
    const issues = [];

    for (const ma of sys.martialArts) {
      const rootDef = FOUNDATION_MAP[ma.rootId];
      if (!rootDef) {
        issues.push({ level: 'error', martialId: ma.id, message: `武学「${ma.name}」未绑定合法根基` });
      } else if (rootDef.category !== ma.category) {
        issues.push({ level: 'error', martialId: ma.id, message: `武学「${ma.name}」类别(${ma.category})与根基「${rootDef.name}」不一致` });
      }
      if (ma.category === 'routine' && !ma.allowsUnarmed && (!ma.allowedWeapons || !ma.allowedWeapons.length)) {
        issues.push({ level: 'warning', martialId: ma.id, message: `套路「${ma.name}」未指定允许兵器类别且不允许空手` });
      }
      if (ma.category === 'special' && Object.values(ma.coeffs || {}).some(v => num(v, 0) !== 0)) {
        issues.push({ level: 'error', martialId: ma.id, message: `奇门「${ma.name}」不允许填写 11 项基础公式系数` });
      }
      // 秘籍上限断层与顺序检查
      let prevCap = 0;
      const bookIds = new Set(ma.manuals.map(b => b.id));
      for (const book of ma.manuals) {
        if (book.openCap > MAX_MARTIAL_LEVEL) {
          issues.push({ level: 'error', martialId: ma.id, message: `「${ma.name}」秘籍「${book.name}」开放上限超过 1000 级` });
        }
        if (book.prerequisiteBookId && !bookIds.has(book.prerequisiteBookId)) {
          issues.push({ level: 'error', martialId: ma.id, message: `「${ma.name}」秘籍「${book.name}」引用了不存在的前置秘籍` });
        }
        if (book.openCap <= prevCap) {
          issues.push({ level: 'warning', martialId: ma.id, message: `「${ma.name}」秘籍「${book.name}」开放上限(${book.openCap})未高于上一册(${prevCap})` });
        }
        prevCap = book.openCap;
      }
      // 招式引用校验
      for (const mv of ma.moves) {
        for (const app of (mv.statusApplications || [])) {
          if (buffIds.size && !buffIds.has(app.buffId)) {
            issues.push({ level: 'error', martialId: ma.id, message: `「${ma.name}·${mv.name}」引用了不存在的状态 ID：${app.buffId}` });
          }
        }
        if (mv.markSynergy?.enabled && mv.markSynergy.buffId && buffIds.size && !buffIds.has(mv.markSynergy.buffId)) {
          issues.push({ level: 'error', martialId: ma.id, message: `「${ma.name}·${mv.name}」印记联动引用了不存在的状态 ID：${mv.markSynergy.buffId}` });
        }
        const pd = mv.presentation?.paperdollBinding;
        if (clipIds.size && mv.presentation?.mode !== 'svg' && pd) {
          if (pd.mode === 'full' && pd.clipId && !clipIds.has(pd.clipId)) {
            issues.push({ level: 'warning', martialId: ma.id, message: `「${ma.name}·${mv.name}」绑定的纸娃娃时间轴不存在：${pd.clipId}` });
          } else if (pd.mode === 'full' && pd.clipId && clipMap.has(pd.clipId)) {
            const sync = inspectMoveSegmentClipSync(mv, clipMap.get(pd.clipId));
            if (sync.status === 'fewer_segments' || sync.status === 'more_segments') {
              issues.push({ level: 'warning', martialId: ma.id, message: `「${ma.name}·${mv.name}」${sync.message}` });
            }
          }
        }
      }
      // 常驻光环校验
      for (const auraId of (ma.passive?.auraBuffIds || [])) {
        if (buffIds.size && !buffIds.has(auraId)) {
          issues.push({ level: 'error', martialId: ma.id, message: `「${ma.name}」常驻光环引用了不存在的状态 ID：${auraId}` });
        }
      }
    }
    return issues;
  }

  function exportMartialTomlPreview(martialSystem, buffSystem = null) {
    const sys = normalizeMartialSystem(martialSystem);
    const lines = [
      '# 九州江湖 · 武学系统配置草案 (TOML 预览)',
      `# 十门根基武学 + ${sys.martialArts.length} 门普通武学`,
      ''
    ];
    for (const f of sys.foundations) {
      lines.push('[[foundation_martial]]');
      lines.push(`id = "${f.id}"`);
      lines.push(`name = "${f.name}"`);
      lines.push(`category = "${f.category}"`);
      if (f.weaponCategories.length) lines.push(`weapon_categories = [${f.weaponCategories.map(w => `"${w}"`).join(', ')}]`);
      if (Object.keys(f.coeffs).length) {
        const kv = Object.entries(f.coeffs).map(([k, v]) => `${k} = ${v}`).join(', ');
        lines.push(`fallback_coeffs = { ${kv} }`);
      }
      lines.push('');
    }
    for (const ma of sys.martialArts) {
      lines.push('[[martial_art]]');
      lines.push(`id = "${ma.id}"`);
      lines.push(`name = "${ma.name}"`);
      lines.push(`sect = "${ma.sectId}"`);
      lines.push(`tier = "${ma.tier}"`);
      lines.push(`category = "${ma.category}"`);
      lines.push(`root_id = "${ma.rootId}"`);
      if (ma.allowedWeapons.length) lines.push(`allowed_weapons = [${ma.allowedWeapons.map(w => `"${w}"`).join(', ')}]`);
      if (Object.keys(ma.coeffs).length) {
        const kv = Object.entries(ma.coeffs).map(([k, v]) => `${k} = ${v}`).join(', ');
        lines.push(`coeffs = { ${kv} }`);
      }
      for (const mv of ma.moves) {
        lines.push('  [[martial_art.moves]]');
        lines.push(`  id = "${mv.id}"`);
        lines.push(`  name = "${mv.name}"`);
        lines.push(`  unlock_level = ${mv.unlockLevel}`);
        lines.push(`  trigger_mode = "${mv.triggerMode}"`);
        if (mv.triggerMode === 'on_bar') lines.push(`  bar_relation = "${mv.barRelation}"`);
        lines.push(`  kind = "${mv.kind}"`);
        lines.push(`  cooldown = ${mv.cooldown}`);
        lines.push(`  mp_cost = ${mv.mpCost}`);
        lines.push(`  base_power = ${mv.basePower}`);
        lines.push(`  power_per_100lv = ${mv.powerPer100Lv}`);
      }
      lines.push('');
    }
    if (buffSystem && Array.isArray(buffSystem.buffs) && buffSystem.buffs.length) {
      lines.push(`# 关联状态 Buff 定义（共 ${buffSystem.buffs.length} 条）`);
      for (const b of buffSystem.buffs) {
        lines.push('[[status_buff]]');
        lines.push(`id = "${b.id}"`);
        lines.push(`name = "${b.name}"`);
        lines.push(`polarity = "${b.polarity}"`);
        lines.push(`duration_type = "${b.durationType}"`);
        if (b.durationType === 'timed') lines.push(`duration = ${b.duration}`);
        lines.push(`scope = "${b.instanceScope}"`);
        lines.push(`max_stacks = ${b.maxStacks}`);
        lines.push('');
      }
    }
    return lines.join('\n');
  }

  const api = {
    SCHEMA_VERSION,
    MAX_MARTIAL_LEVEL,
    MAX_MASTER_TEACH_LEVEL,
    MAX_PLAYER_LEVEL,
    BASE_FOUR_ATTR_SUM,
    MIN_SINGLE_ATTR,
    MAX_FOUNDATION_FREE_POINTS,
    EXILED_SECT_MULTIPLIER,
    SECTS,
    SECT_MAP,
    TIERS,
    TIER_MAP,
    EQUIP_CATEGORIES,
    EQUIP_CATEGORY_MAP,
    ROLE_TAGS,
    WEAPON_CATEGORIES,
    WEAPON_CATEGORY_TO_ENGINE,
    ENGINE_TO_WEAPON_CATEGORY,
    DEFAULT_FOUNDATIONS,
    FOUNDATION_MAP,
    ROUTINE_FOUNDATION_IDS,
    WEAPON_ENGINE_TO_ROOT_ID,
    COEFF_KEYS,
    TRIGGER_MODES,
    BAR_RELATIONS,
    POTENTIAL_STAGE_BENCHMARKS,
    DEFAULT_RATING_BASELINE_COEFFS,
    potentialCostForLevel,
    potentialCostRange,
    potentialTotalToLevel,
    formatLargeNumber,
    normalizeFoundationLevels,
    computeFoundationFreePoints,
    washFourAttributes,
    computeManualOpenCap,
    diagnoseMartialCap,
    normalizeCoeffs,
    createDefaultMove,
    createDefaultMartialArt,
    createDefaultCharacterBuild,
    createStarterMartialSystem,
    normalizeMartialSystem,
    resolveSectMultiplier,
    resolvePrimaryWeaponEngineKey,
    isRoutineCompatibleWithWeapon,
    evaluateMoveAtLevel,
    deriveCharacterSnapshot,
    compileBuildToCombatUnitPatch,
    normalizeUnitMartialLoadout,
    hasExcitedMartialLoadout,
    deriveUnitMartialLoadout,
    extractClipImpactMarkers,
    buildEvenSegments,
    resizeMoveSegments,
    inspectMoveSegmentClipSync,
    validateMartialSystem,
    exportMartialTomlPreview,
    clone
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (globalScope) {
    globalScope.MudMartialCore = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
