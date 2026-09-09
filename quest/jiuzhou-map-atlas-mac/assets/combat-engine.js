(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.MudCombatEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function buildUnitNamePresets(weaponType, names) {
    return names.map(name => Object.freeze({name, weaponType}));
  }

  const SCHEMA_VERSION = 1;
  const ROWS = ['front', 'middle', 'back'];
  const COLS = ['left', 'center', 'right'];
  const POSITIONS = ROWS.flatMap(row => COLS.map(col => `${row}_${col}`));
  const POSITION_LABELS = {
    front_left: '前左', front_center: '前中', front_right: '前右',
    middle_left: '中左', middle_center: '中中', middle_right: '中右',
    back_left: '后左', back_center: '后中', back_right: '后右'
  };
  const POSITION_PRIORITY = [
    'front_center', 'front_left', 'front_right',
    'middle_center', 'middle_left', 'middle_right',
    'back_center', 'back_left', 'back_right'
  ];
  const WEAPON_PRESETS = {
    fist: {name: '拳脚', interval: 2.0, range: 1, breakLayers: 0},
    blade: {name: '刀', interval: 2.6, range: 2, breakLayers: 0},
    sword: {name: '剑', interval: 2.4, range: 2, breakLayers: 0},
    staff: {name: '棍', interval: 3.0, range: 3, breakLayers: 0},
    whip: {name: '鞭', interval: 2.8, range: 3, breakLayers: 1},
    dart: {name: '暗器', interval: 2.2, range: 5, breakLayers: 1}
  };
  const WEAPON_TYPE_LABELS = Object.freeze(Object.fromEntries(
    Object.entries(WEAPON_PRESETS).map(([key, value]) => [key, value.name])
  ));

  function weaponLibraryPreset(weaponType, id, name, description, recommendedPosition, overrides = {}) {
    const base = WEAPON_PRESETS[weaponType];
    return Object.freeze({
      id,
      weaponType,
      name,
      description,
      recommendedPosition,
      interval: base.interval,
      range: base.range,
      breakLayers: base.breakLayers,
      power: 1,
      externalPower: 0,
      internalPower: 0,
      externalRatio: 100,
      internalRatio: 0,
      area: 'single',
      targetCount: 1,
      secondaryMultiplier: 0.7,
      canCrit: true,
      canParry: true,
      ...overrides
    });
  }

  const WEAPON_LIBRARY = Object.freeze([
    weaponLibraryPreset('fist', 'fist_taizu', '太祖长拳', '开合舒展的基础拳路，出手稳定，适合观察贴身普攻基线。', '有效阵线', {interval: 1.95, power: 1}),
    weaponLibraryPreset('fist', 'fist_short', '罗汉短打', '贴身快攻，单次威力较低，以更短间隔换取稳定频率。', '有效阵线', {interval: 1.55, power: 0.82}),
    weaponLibraryPreset('fist', 'fist_iron', '铁砂掌', '沉重掌力，出手稍慢，偏向较高的单次外功伤害。', '有效阵线', {interval: 2.45, power: 1.3, externalPower: 12}),
    weaponLibraryPreset('fist', 'fist_soft', '绵掌', '以内劲绵延见长的掌法测试模板，内功构成更高。', '有效阵线', {interval: 2.1, power: 1.02, externalRatio: 45, internalRatio: 55, internalPower: 10}),
    weaponLibraryPreset('fist', 'fist_longarm', '通臂拳', '动作幅度较大，兼顾力道与节奏的均衡拳路。', '有效阵线', {interval: 2.15, power: 1.12, externalPower: 5}),
    weaponLibraryPreset('fist', 'fist_tiger', '伏虎拳', '强调正面压制的重拳，攻击较慢但单击威力突出。', '有效阵线', {interval: 2.6, power: 1.42, externalPower: 8}),
    weaponLibraryPreset('fist', 'fist_bagua', '八卦掌', '步法灵活、掌势连贯，外功与内功较为均衡。', '有效阵线', {interval: 1.8, power: 0.92, externalRatio: 60, internalRatio: 40, internalPower: 5}),
    weaponLibraryPreset('fist', 'fist_tablet', '摧碑手', '以短促爆发检验高威力低频率取向的掌法模板。', '有效阵线', {interval: 2.85, power: 1.58, externalPower: 16}),

    weaponLibraryPreset('blade', 'blade_willow', '柳叶刀', '轻灵单刀，间隔较短，适合前中阵持续输出。', '前阵 / 中阵', {interval: 2.05, power: 0.9}),
    weaponLibraryPreset('blade', 'blade_goose', '雁翎刀', '速度与威力均衡的常规单刀模板。', '前阵 / 中阵', {interval: 2.4, power: 1.08, externalPower: 4}),
    weaponLibraryPreset('blade', 'blade_pu', '朴刀', '朴实厚重，偏重单次伤害，攻击节奏较慢。', '前阵 / 中阵', {interval: 2.85, power: 1.34, externalPower: 9}),
    weaponLibraryPreset('blade', 'blade_ghost', '鬼头刀', '重型刀器，单击威力明显，适合测试慢速重击。', '前阵', {interval: 3.2, power: 1.55, externalPower: 14}),
    weaponLibraryPreset('blade', 'blade_ring', '戒刀', '收放稳定，略带内功构成的均衡刀器。', '前阵 / 中阵', {interval: 2.5, power: 1.05, externalRatio: 75, internalRatio: 25, internalPower: 5}),
    weaponLibraryPreset('blade', 'blade_horse', '斩马刀', '长柄重刀，牺牲速度换取高伤害的测试预设。', '前阵', {interval: 3.55, power: 1.78, externalPower: 18}),
    weaponLibraryPreset('blade', 'blade_gale', '泼风刀', '连续横斩取向，主目标伤害适中，可波及同排目标。', '前阵 / 中阵', {interval: 2.35, power: 0.98, area: 'row', targetCount: 3, secondaryMultiplier: 0.5}),
    weaponLibraryPreset('blade', 'blade_mountain', '厚背开山刀', '厚背破阵刀，攻击较慢，可削弱一层阵线保护。', '前阵', {interval: 3.15, power: 1.42, externalPower: 10, breakLayers: 1}),

    weaponLibraryPreset('sword', 'sword_green', '青锋剑', '轻快锋锐的基础长剑，适合作为剑类速度基准。', '前阵 / 中阵', {interval: 1.95, power: 0.88}),
    weaponLibraryPreset('sword', 'sword_pine', '松纹剑', '攻速与力道均衡，适合常规剑客测试。', '前阵 / 中阵', {interval: 2.25, power: 1.03, externalPower: 3}),
    weaponLibraryPreset('sword', 'sword_dragon', '龙泉剑', '品质均衡的长剑模板，略带内功伤害构成。', '前阵 / 中阵', {interval: 2.4, power: 1.12, externalRatio: 75, internalRatio: 25, internalPower: 5}),
    weaponLibraryPreset('sword', 'sword_short', '鱼肠短剑', '短促迅捷，单击威力较低，适合高频普攻。', '前阵 / 中阵', {interval: 1.6, power: 0.72}),
    weaponLibraryPreset('sword', 'sword_long', '三尺长剑', '标准剑器，速度、伤害和距离保持中性。', '前阵 / 中阵', {interval: 2.4, power: 1}),
    weaponLibraryPreset('sword', 'sword_heavy', '玄铁重剑', '极慢重击取向，依靠高系数形成明显的单次压制。', '前阵', {interval: 3.6, power: 1.82, externalPower: 12}),
    weaponLibraryPreset('sword', 'sword_soft', '紫薇软剑', '以内劲驭使的软剑模板，内功占比较高。', '前阵 / 中阵', {interval: 2.05, power: 0.98, externalRatio: 40, internalRatio: 60, internalPower: 12}),
    weaponLibraryPreset('sword', 'sword_seven', '七星剑', '剑势连贯的均衡上位模板，兼顾速度和威力。', '前阵 / 中阵', {interval: 2.2, power: 1.15, externalPower: 5, internalPower: 5, externalRatio: 70, internalRatio: 30}),

    weaponLibraryPreset('staff', 'staff_brow', '齐眉棍', '距离三的标准长兵器，速度与威力较为均衡。', '前阵 / 中阵', {interval: 2.75, power: 1.02}),
    weaponLibraryPreset('staff', 'staff_sentry', '哨棒', '轻便短棍取向，攻击较快但单次威力偏低。', '前阵 / 中阵', {interval: 2.15, power: 0.76}),
    weaponLibraryPreset('staff', 'staff_wax', '白蜡杆', '柔韧长杆，适合用较快节奏维持中距离攻击。', '前阵 / 中阵', {interval: 2.4, power: 0.88, externalPower: 3}),
    weaponLibraryPreset('staff', 'staff_copper', '熟铜棍', '沉重铜棍，单击威力较高，攻击间隔更长。', '前阵', {interval: 3.45, power: 1.5, externalPower: 14}),
    weaponLibraryPreset('staff', 'staff_dragon', '盘龙棍', '横扫型长棍，可波及同排目标，次目标伤害降低。', '前阵 / 中阵', {interval: 3.1, power: 1.12, area: 'row', targetCount: 3, secondaryMultiplier: 0.55}),
    weaponLibraryPreset('staff', 'staff_firewater', '水火棍', '两端并用的均衡棍器，保持稳定攻击节奏。', '前阵 / 中阵', {interval: 2.65, power: 1.05, externalPower: 5}),
    weaponLibraryPreset('staff', 'staff_wolf', '狼牙棒', '极重钝器，攻击缓慢但拥有很高的正面伤害。', '前阵', {interval: 3.85, power: 1.92, externalPower: 20}),
    weaponLibraryPreset('staff', 'staff_iron', '浑铁棍', '破阵型重棍，可削弱一层保护并维持中距离。', '前阵 / 中阵', {interval: 3.5, power: 1.45, externalPower: 12, breakLayers: 1}),

    weaponLibraryPreset('whip', 'whip_soft', '牛皮软鞭', '鞭类基础模板，距离与破阵兼备，伤害较为平稳。', '中阵', {interval: 2.65, power: 0.96}),
    weaponLibraryPreset('whip', 'whip_nine', '九节鞭', '节奏较快的软兵器，适合持续绕阵攻击。', '中阵', {interval: 2.3, power: 0.82}),
    weaponLibraryPreset('whip', 'whip_chain', '链子鞭', '金属链鞭，速度稍慢但拥有更高单次威力。', '中阵', {interval: 3.0, power: 1.22, externalPower: 7}),
    weaponLibraryPreset('whip', 'whip_black', '乌梢鞭', '速度与威力均衡的常规长鞭。', '中阵', {interval: 2.7, power: 1.04}),
    weaponLibraryPreset('whip', 'whip_horse', '牧马鞭', '轻快远抽，单次威力偏低但攻击间隔较短。', '中阵 / 后阵', {interval: 2.05, power: 0.7}),
    weaponLibraryPreset('whip', 'whip_steel', '钢节鞭', '重型节鞭，偏向外功重击与稳定破阵。', '中阵', {interval: 3.35, power: 1.48, externalPower: 12}),
    weaponLibraryPreset('whip', 'whip_snake', '蛇骨鞭', '以内劲催动的软鞭模板，内功构成较高。', '中阵', {interval: 2.55, power: 1.02, externalRatio: 45, internalRatio: 55, internalPower: 11}),
    weaponLibraryPreset('whip', 'whip_shadow', '流影鞭', '横向扫击测试模板，可波及同排多个目标。', '中阵', {interval: 2.9, power: 1.02, area: 'row', targetCount: 3, secondaryMultiplier: 0.48}),

    weaponLibraryPreset('dart', 'dart_willow', '柳叶飞刀', '远距单体暗器，速度与伤害均衡。', '中阵 / 后阵', {interval: 2.05, power: 0.9}),
    weaponLibraryPreset('dart', 'dart_sleeve', '袖箭', '机关连发取向，攻击频率较高但单次威力偏低。', '中阵 / 后阵', {interval: 1.55, power: 0.62}),
    weaponLibraryPreset('dart', 'dart_plum', '梅花镖', '常规投掷暗器，适合稳定远距输出。', '中阵 / 后阵', {interval: 2.15, power: 0.96, externalPower: 3}),
    weaponLibraryPreset('dart', 'dart_needle', '银针', '以内劲催发的轻巧暗器，内功构成明显。', '中阵 / 后阵', {interval: 1.75, power: 0.7, externalRatio: 30, internalRatio: 70, internalPower: 13}),
    weaponLibraryPreset('dart', 'dart_stone', '飞蝗石', '取材简易的高速投掷物，低威力、高频率。', '中阵 / 后阵', {interval: 1.4, power: 0.52}),
    weaponLibraryPreset('dart', 'dart_caltrop', '铁蒺藜', '沉重暗器，攻击稍慢，命中时伤害较高。', '中阵 / 后阵', {interval: 2.65, power: 1.3, externalPower: 9}),
    weaponLibraryPreset('dart', 'dart_arrow', '甩手箭', '强力远射暗器，牺牲频率换取单次威力。', '中阵 / 后阵', {interval: 2.9, power: 1.48, externalPower: 10}),
    weaponLibraryPreset('dart', 'dart_scatter', '连珠弹弓', '随机多目标投射模板，主目标伤害适中，次目标递减。', '中阵 / 后阵', {interval: 2.35, power: 0.9, area: 'random', targetCount: 3, secondaryMultiplier: 0.45})
  ]);
  const WEAPON_LIBRARY_BY_ID = new Map(WEAPON_LIBRARY.map(item => [item.id, item]));
  const ALLY_UNIT_NAME_PRESETS = Object.freeze([
    ...buildUnitNamePresets('fist', [
      '青衣拳客', '行脚拳师', '铁掌武师', '短打拳手', '通臂拳客',
      '伏虎拳师', '护院拳师', '河洛拳客', '燕赵拳师', '布衣拳客'
    ]),
    ...buildUnitNamePresets('blade', [
      '青衫刀客', '朴刀侠客', '雁翎刀手', '柳叶刀客', '单刀镖师',
      '行脚刀客', '河东刀客', '关中刀客', '护院刀师', '布衣刀客'
    ]),
    ...buildUnitNamePresets('sword', [
      '青衣剑客', '负剑游侠', '长剑侠士', '短剑门客', '河洛剑客',
      '江南剑客', '白衣剑客', '布衣剑士', '行脚剑师', '护院剑手'
    ]),
    ...buildUnitNamePresets('staff', [
      '齐眉棍师', '盘龙棍客', '行脚棍师', '少壮棍手', '护院棍师',
      '短棍侠客', '哨棒镖师', '长棍武师', '布衣棍客', '赶车棍手'
    ]),
    ...buildUnitNamePresets('whip', [
      '红衣鞭客', '九节鞭客', '软鞭侠士', '长鞭镖师', '护院鞭手',
      '行脚鞭师', '河西鞭客', '牧马鞭手', '链鞭侠客', '青索鞭客'
    ]),
    ...buildUnitNamePresets('dart', [
      '飞刀侠客', '袖箭游侠', '柳叶镖客', '梅花镖师', '银针侠士',
      '飞蝗石客', '铁蒺藜客', '甩手箭客', '弹弓游侠', '暗器巧手'
    ])
  ]);
  const ENEMY_UNIT_NAME_PRESETS = Object.freeze([
    ...buildUnitNamePresets('fist', [
      '街头泼皮', '码头恶汉', '山寨拳徒', '亡命拳匪', '拦路恶徒',
      '黑市打手', '赌坊打手', '地痞头目', '凶悍拳手', '赤膊山贼'
    ]),
    ...buildUnitNamePresets('blade', [
      '持刀山匪', '拦路刀匪', '山寨刀手', '山贼', '黑风刀贼',
      '蒙面刀手', '绿林刀匪', '马帮刀手', '劫道刀客', '土匪'
    ]),
    ...buildUnitNamePresets('sword', [
      '蒙面剑匪', '绿林剑手', '黑衣剑客', '山寨剑手', '亡命剑徒',
      '劫道剑客', '冷面剑匪', '叛门剑徒', '恶名剑客', '藏锋剑贼'
    ]),
    ...buildUnitNamePresets('staff', [
      '持棍山贼', '拦道棍匪', '山寨棍手', '码头棍徒', '护寨棍手',
      '黑棍恶汉', '长棍悍匪', '哨棒山贼', '短棍打手', '蒙面棍客'
    ]),
    ...buildUnitNamePresets('whip', [
      '响马鞭手', '山寨鞭匪', '长鞭马贼', '黑索鞭手', '九节鞭匪',
      '拦路鞭客', '软鞭女贼', '链鞭悍匪', '绿林鞭手', '乌梢鞭匪'
    ]),
    ...buildUnitNamePresets('dart', [
      '飞刀毛贼', '袖箭刺客', '暗镖匪徒', '银针杀手', '飞蝗石贼',
      '梅花镖匪', '甩手箭徒', '铁蒺藜贼', '暗器伏兵', '飞钉恶徒'
    ])
  ]);

  const DEFAULT_FORMULA = Object.freeze({
    profile: 'current_safe',
    hitLevelRate: 0.007,
    hitOffset: 0.1,
    hitMin: 0.05,
    hitMax: 0.95,
    critLevelRate: 0.001,
    critOffset: 0.6,
    critMin: 0,
    critMax: 0.75,
    critMultiplier: 1.8,
    parryLevelRate: 0.05,
    parryScale: 0.2,
    parryMin: 0,
    parryMax: 0.5,
    parryDamageMultiplier: 0.2,
    baseDamage: 30,
    baseDamagePerLevel: 0.3,
    externalDefenseConstant: 80,
    internalDefenseConstant: 70,
    fixedDamageMultiplier: 1.5,
    levelPositiveDivisor: 200,
    levelNegativeDivisor: 250,
    levelFactorMin: 0.1,
    levelFactorMax: 3,
    varianceMin: 0.95,
    varianceMax: 1.05,
    varianceSteps: 11,
    protectionMultipliers: [1, 0.75, 0.5],
    minDamage: 1,
    attackIntervalMin: 0.4,
    attackIntervalMax: 8,
    offhandMultiplierMax: 0.75,
    shieldMaxHpMultiplier: 2,
    energyReturnChance: 0.05,
    energyReturnRatio: 0.02,
    gcd: 1,
    tickSeconds: 0.05,
    maxDuration: 180,
    maxEvents: 100000
  });

  const DEFAULT_ACTION = Object.freeze({
    id: '',
    presetId: '',
    presetRevision: 0,
    presentationId: 'martial-custom',
    martialArtId: '',
    martialArtName: '自定义武学',
    martialType: 'routine',
    rootType: 'fist',
    roleTags: [],
    weaponUsage: 'main',
    name: '新招式',
    enabled: true,
    auto: true,
    priority: 10,
    kind: 'damage',
    releaseType: 'instant',
    castTime: 0,
    recovery: 0.5,
    cooldown: 8,
    mpCost: 20,
    power: 1.5,
    externalPower: 0,
    internalPower: 0,
    fixedValue: 0,
    percentMax: 0,
    externalRatio: 100,
    internalRatio: 0,
    minRange: 1,
    maxRange: 2,
    ignoreDistance: false,
    breakLayers: 0,
    area: 'single',
    targetCount: 3,
    secondaryMultiplier: 0.7,
    canCrit: true,
    canParry: true,
    rescue: false,
    targetPolicy: ''
  });

  const MARTIAL_TYPE_LABELS = Object.freeze({
    routine: '套路', internal: '内功', lightness: '轻功', special: '奇门'
  });
  const MARTIAL_ROOT_LABELS = Object.freeze({
    fist: '拳脚', sword: '剑法', blade: '刀法', staff: '棍法', whip: '鞭法', dart: '暗器',
    internal: '内功', lightness: '轻功', special: '奇门'
  });

  function martialLibraryPreset(meta, overrides = {}) {
    const action = {...DEFAULT_ACTION, ...overrides};
    return Object.freeze({
      id: meta.id,
      revision: 1,
      name: meta.name,
      martialArtId: meta.martialArtId,
      martialArtName: meta.martialArtName,
      martialType: meta.martialType,
      rootType: meta.rootType,
      roleTags: Object.freeze([...(meta.roleTags || [])]),
      presentationId: `martial-${meta.id.replace(/_/g, '-')}`,
      weaponUsage: meta.weaponUsage || (['internal', 'special', 'lightness'].includes(meta.rootType) ? 'none' : 'main'),
      description: meta.description,
      presentationNote: meta.presentationNote,
      recommendedPosition: meta.recommendedPosition || '按招式距离安排',
      ...Object.fromEntries(Object.keys(DEFAULT_ACTION)
        .filter(key => !['id', 'name', 'presetId', 'presetRevision', 'presentationId', 'martialArtId', 'martialArtName', 'martialType', 'rootType', 'roleTags', 'weaponUsage'].includes(key))
        .map(key => [key, action[key]])),
      name: meta.name
    });
  }

  // 这些是战斗模拟器专用的测试预设，不代表正式世界观已经定稿的武学清单。
  // 每项只使用当前引擎真实支持的伤害、治疗、救治和护盾能力。
  const MARTIAL_LIBRARY = Object.freeze([
    martialLibraryPreset({
      id: 'jinghong_sword', name: '惊鸿一剑', martialArtId: 'sim_liuyun_sword', martialArtName: '流云剑法', martialType: 'routine', rootType: 'sword',
      roleTags: ['攻击', '单体', '突进'], description: '身形一晃错身而过，细剑痕在目标身后迟半拍裂开。', presentationNote: '短蓄势、人物残影突进、延迟剑痕。', recommendedPosition: '前阵 / 中阵'
    }, {priority: 20, cooldown: 5.5, mpCost: 16, power: 1.42, recovery: 0.35, minRange: 1, maxRange: 3}),
    martialLibraryPreset({
      id: 'cloud_piercing_sword', name: '穿云剑', martialArtId: 'sim_liuyun_sword', martialArtName: '流云剑法', martialType: 'routine', rootType: 'sword',
      roleTags: ['攻击', '群体', '直列'], description: '寒芒凝成一线，沿目标所在纵列逐段贯穿。', presentationNote: '直线剑芒分段点亮三个落点。', recommendedPosition: '中阵'
    }, {priority: 25, cooldown: 8, mpCost: 28, power: 1.12, recovery: 0.55, minRange: 1, maxRange: 4, area: 'column', targetCount: 3, secondaryMultiplier: 0.72, breakLayers: 1}),
    martialLibraryPreset({
      id: 'returning_geese_sword', name: '回风落雁', martialArtId: 'sim_liuyun_sword', martialArtName: '流云剑法', martialType: 'routine', rootType: 'sword',
      roleTags: ['攻击', '群体', '折返'], description: '三道短剑光折返飞行，从不同方向先后落向敌人。', presentationNote: '三段折线飞剑与错峰命中。', recommendedPosition: '中阵 / 后阵'
    }, {priority: 30, cooldown: 9.5, mpCost: 34, power: 1.02, recovery: 0.5, minRange: 1, maxRange: 5, area: 'random', targetCount: 3, secondaryMultiplier: 0.82}),
    martialLibraryPreset({
      id: 'water_dividing_stance', name: '断水式', martialArtId: 'sim_stillwater_sword', martialArtName: '止水剑诀', martialType: 'routine', rootType: 'sword',
      roleTags: ['攻击', '单体', '读条'], description: '凝神静气后横剑一划，极细水线横断目标。', presentationNote: '画面收暗、水平水线、半拍停顿后爆开。', recommendedPosition: '前阵 / 中阵'
    }, {priority: 18, releaseType: 'cast', castTime: 0.55, cooldown: 8.5, mpCost: 26, power: 1.78, recovery: 0.7, minRange: 1, maxRange: 3, internalRatio: 35, externalRatio: 65}),

    martialLibraryPreset({
      id: 'overlord_cleave', name: '霸王斩', martialArtId: 'sim_baisheng_blade', martialArtName: '百胜刀法', martialType: 'routine', rootType: 'blade',
      roleTags: ['攻击', '单体', '重击'], description: '沉肩蓄势后纵刀劈落，以极强单次力道压制目标。', presentationNote: '厚重下劈、地面尘浪、强停顿。', recommendedPosition: '前阵'
    }, {priority: 16, releaseType: 'cast', castTime: 0.7, cooldown: 10, mpCost: 32, power: 2.08, externalPower: 16, recovery: 0.9, minRange: 1, maxRange: 2, breakLayers: 1}),
    martialLibraryPreset({
      id: 'gale_blade_sweep', name: '狂风横斩', martialArtId: 'sim_baisheng_blade', martialArtName: '百胜刀法', martialType: 'routine', rootType: 'blade',
      roleTags: ['攻击', '群体', '横排'], description: '宽阔刀月横扫一排，目标依照方位先后受击。', presentationNote: '宽刀弧从一侧推进并逐个点亮目标。', recommendedPosition: '前阵 / 中阵'
    }, {priority: 24, cooldown: 8.5, mpCost: 30, power: 1.18, recovery: 0.7, minRange: 1, maxRange: 3, area: 'row', targetCount: 3, secondaryMultiplier: 0.72}),
    martialLibraryPreset({
      id: 'falling_sun_blade', name: '落日沉沙', martialArtId: 'sim_sand_blade', martialArtName: '朔风刀法', martialType: 'routine', rootType: 'blade',
      roleTags: ['攻击', '群体', '前阵'], description: '刀势卷起沙尘压向敌方有效阵线，适合观察前排群攻。', presentationNote: '扇形沙幕、三道沉重斜斩。', recommendedPosition: '前阵'
    }, {priority: 28, cooldown: 11, mpCost: 38, power: 1.32, recovery: 0.85, minRange: 1, maxRange: 3, area: 'frontline', targetCount: 3, secondaryMultiplier: 0.78, breakLayers: 1}),

    martialLibraryPreset({
      id: 'mountain_shaking_staff', name: '撼山棍', martialArtId: 'sim_dragon_staff', martialArtName: '盘龙棍法', martialType: 'routine', rootType: 'staff',
      roleTags: ['攻击', '群体', '震荡'], description: '长棍砸地，裂纹向敌方有效阵线横向蔓延。', presentationNote: '棍影坠地、裂纹扩散、前阵震波。', recommendedPosition: '前阵 / 中阵'
    }, {priority: 22, cooldown: 9.5, mpCost: 31, power: 1.27, externalPower: 8, recovery: 0.75, minRange: 1, maxRange: 3, area: 'frontline', targetCount: 3, secondaryMultiplier: 0.74}),
    martialLibraryPreset({
      id: 'coiling_dragon_staff', name: '盘龙棍', martialArtId: 'sim_dragon_staff', martialArtName: '盘龙棍法', martialType: 'routine', rootType: 'staff',
      roleTags: ['攻击', '群体', '十字'], description: '棍影绕目标盘旋一周，再向十字四向甩出劲风。', presentationNote: '旋棍圆环与四向爆发。', recommendedPosition: '中阵'
    }, {priority: 26, cooldown: 10.5, mpCost: 36, power: 1.12, recovery: 0.8, minRange: 1, maxRange: 4, area: 'cross', targetCount: 5, secondaryMultiplier: 0.68}),
    martialLibraryPreset({
      id: 'sky_pillar_staff', name: '擎天一柱', martialArtId: 'sim_dragon_staff', martialArtName: '盘龙棍法', martialType: 'routine', rootType: 'staff',
      roleTags: ['攻击', '单体', '破阵'], description: '棍势由下而上挑起，专门检验中距离破阵重击。', presentationNote: '竖向挑棍、上升气浪与落点震环。', recommendedPosition: '中阵'
    }, {priority: 19, cooldown: 7.5, mpCost: 24, power: 1.62, recovery: 0.65, minRange: 1, maxRange: 3, breakLayers: 2}),

    martialLibraryPreset({
      id: 'river_locking_whip', name: '锁江鞭', martialArtId: 'sim_shadow_whip', martialArtName: '流影鞭法', martialType: 'routine', rootType: 'whip',
      roleTags: ['攻击', '群体', '直列'], description: '鞭影先缠住主目标，再沿纵列绷紧抽裂。', presentationNote: '螺旋缠绕后化为一条绷直长鞭。', recommendedPosition: '中阵 / 后阵'
    }, {priority: 23, cooldown: 8.5, mpCost: 29, power: 1.14, recovery: 0.55, minRange: 1, maxRange: 4, area: 'column', targetCount: 3, secondaryMultiplier: 0.75, breakLayers: 1}),
    martialLibraryPreset({
      id: 'returning_shadow_whip', name: '流影回鞭', martialArtId: 'sim_shadow_whip', martialArtName: '流影鞭法', martialType: 'routine', rootType: 'whip',
      roleTags: ['攻击', '群体', '回旋'], description: '软鞭绕主目标回旋，扫中其周围数名敌人。', presentationNote: '双圈回旋鞭影与反向收势。', recommendedPosition: '中阵'
    }, {priority: 27, cooldown: 9.5, mpCost: 33, power: 1.06, recovery: 0.6, minRange: 1, maxRange: 4, area: 'around', targetCount: 5, secondaryMultiplier: 0.66}),

    martialLibraryPreset({
      id: 'sky_filling_rain', name: '漫天花雨', martialArtId: 'sim_hidden_rain', martialArtName: '花雨暗器诀', martialType: 'routine', rootType: 'dart',
      roleTags: ['攻击', '群体', '暗器'], description: '暗器在施展者上方展开扇面，再分别俯冲多名目标。', presentationNote: '扇面列阵、五枚暗器错峰坠落。', recommendedPosition: '后阵'
    }, {priority: 25, cooldown: 10, mpCost: 36, power: 0.94, recovery: 0.45, minRange: 1, maxRange: 5, area: 'random', targetCount: 5, secondaryMultiplier: 0.76, canParry: false}),
    martialLibraryPreset({
      id: 'soul_chasing_dart', name: '追魂镖', martialArtId: 'sim_hidden_rain', martialArtName: '花雨暗器诀', martialType: 'routine', rootType: 'dart',
      roleTags: ['攻击', '单体', '远程'], description: '一枚旋转飞镖沿弧线追索目标，命中点突然放大。', presentationNote: '旋转镖体、弯曲追踪、目标处放大。', recommendedPosition: '中阵 / 后阵'
    }, {priority: 18, cooldown: 6.5, mpCost: 20, power: 1.48, recovery: 0.3, minRange: 2, maxRange: 5, breakLayers: 1, canParry: false}),

    martialLibraryPreset({
      id: 'mountain_breaking_palm', name: '崩山掌', martialArtId: 'sim_tiger_palm', martialArtName: '伏虎掌法', martialType: 'routine', rootType: 'fist', weaponUsage: 'none',
      roleTags: ['攻击', '单体', '掌法'], description: '不画兵器轨迹，以短突进和压缩掌印正面轰击目标。', presentationNote: '人物短冲、巨大掌印、圆形气浪。', recommendedPosition: '前阵'
    }, {priority: 17, cooldown: 7, mpCost: 22, power: 1.68, externalPower: 10, recovery: 0.6, minRange: 1, maxRange: 1}),
    martialLibraryPreset({
      id: 'chain_kicks', name: '连环腿', martialArtId: 'sim_tiger_palm', martialArtName: '伏虎掌法', martialType: 'routine', rootType: 'fist', weaponUsage: 'none',
      roleTags: ['攻击', '单体', '连击'], description: '三段腿影从低到高连续迫近，最后一击结算伤害。', presentationNote: '三道不同角度腿影与末段爆点。', recommendedPosition: '前阵'
    }, {priority: 21, cooldown: 6.5, mpCost: 20, power: 1.52, recovery: 0.55, minRange: 1, maxRange: 1}),

    martialLibraryPreset({
      id: 'thunder_reverberation', name: '雷音震', martialArtId: 'sim_thunder_breath', martialArtName: '雷音内功', martialType: 'internal', rootType: 'internal',
      roleTags: ['攻击', '群体', '内功'], description: '低频气浪从施展者脚下扩散，使敌方全体依距离产生共振。', presentationNote: '多层声波扩散，全场卡片依次共振。', recommendedPosition: '中阵 / 后阵'
    }, {priority: 30, releaseType: 'cast', castTime: 0.8, cooldown: 14, mpCost: 52, power: 0.88, internalPower: 18, externalRatio: 10, internalRatio: 90, recovery: 0.85, minRange: 1, maxRange: 5, ignoreDistance: true, area: 'all', targetCount: 9, secondaryMultiplier: 0.82, canParry: false}),
    martialLibraryPreset({
      id: 'frost_meridian_finger', name: '玄冰指', martialArtId: 'sim_frost_breath', martialArtName: '寒息功', martialType: 'internal', rootType: 'internal',
      roleTags: ['攻击', '单体', '内功'], description: '寒息凝在指尖，细霜线触及目标后向外结晶。', presentationNote: '聚寒光点、细线传导、六角霜裂。', recommendedPosition: '中阵'
    }, {priority: 20, releaseType: 'cast', castTime: 0.45, cooldown: 7.5, mpCost: 26, power: 1.58, internalPower: 12, externalRatio: 15, internalRatio: 85, recovery: 0.45, minRange: 1, maxRange: 4, canParry: false}),

    martialLibraryPreset({
      id: 'meteor_chasing_moon', name: '流星赶月', martialArtId: 'sim_fleeting_step', martialArtName: '飞星步', martialType: 'lightness', rootType: 'lightness',
      roleTags: ['攻击', '单体', '轻功'], description: '身影连续跨越阵线，在目标身后留下月牙落痕。', presentationNote: '三次闪现落点、人物残影、回身月弧。', recommendedPosition: '任意阵位'
    }, {priority: 19, cooldown: 8, mpCost: 28, power: 1.45, recovery: 0.4, minRange: 1, maxRange: 5, ignoreDistance: true}),
    martialLibraryPreset({
      id: 'seven_star_steps', name: '七星错步', martialArtId: 'sim_fleeting_step', martialArtName: '飞星步', martialType: 'lightness', rootType: 'lightness',
      roleTags: ['攻击', '群体', '轻功'], description: '踏出七星方位，身影从不同方向掠过三名敌人。', presentationNote: '七个星位依次点亮，三段折跃命中。', recommendedPosition: '任意阵位'
    }, {priority: 27, cooldown: 11, mpCost: 40, power: 1.08, recovery: 0.6, minRange: 1, maxRange: 5, ignoreDistance: true, area: 'random', targetCount: 3, secondaryMultiplier: 0.9}),

    martialLibraryPreset({
      id: 'spring_return_art', name: '回春诀', martialArtId: 'sim_nourishing_breath', martialArtName: '养元功', martialType: 'internal', rootType: 'internal',
      roleTags: ['治疗', '单体', '即时'], description: '细绿气息从四周回聚目标，最后汇入气血。', presentationNote: '四向气丝回流、心口暖光。', recommendedPosition: '中阵 / 后阵'
    }, {priority: 5, kind: 'heal', cooldown: 6, mpCost: 24, power: 1.12, fixedValue: 28, externalRatio: 0, internalRatio: 100, recovery: 0.35, minRange: 1, maxRange: 5, ignoreDistance: true, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'spring_wind_rain', name: '春风化雨', martialArtId: 'sim_rain_healing', martialArtName: '沐雨心法', martialType: 'special', rootType: 'special',
      roleTags: ['治疗', '群体', '读条'], description: '叶影与露点从上方缓落，为我方全体分别绽开生机。', presentationNote: '全场落叶、露珠坠落、逐卡绽放。', recommendedPosition: '后阵'
    }, {priority: 7, kind: 'heal', releaseType: 'cast', castTime: 0.75, cooldown: 13, mpCost: 50, power: 0.58, fixedValue: 14, externalRatio: 0, internalRatio: 100, recovery: 0.7, minRange: 1, maxRange: 5, ignoreDistance: true, area: 'all', targetCount: 9, secondaryMultiplier: 0.88, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'jade_breath_restore', name: '玉息调元', martialArtId: 'sim_nourishing_breath', martialArtName: '养元功', martialType: 'internal', rootType: 'internal',
      roleTags: ['治疗', '单体', '读条'], description: '以缓慢呼吸牵引青玉色气环，集中恢复一名友军。', presentationNote: '呼吸式收缩气环、玉色脉冲灌注。', recommendedPosition: '中阵 / 后阵'
    }, {priority: 4, kind: 'heal', releaseType: 'cast', castTime: 0.6, cooldown: 9, mpCost: 34, power: 1.45, percentMax: 0.05, externalRatio: 0, internalRatio: 100, recovery: 0.5, minRange: 1, maxRange: 5, ignoreDistance: true, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'golden_needle_meridians', name: '金针渡穴', martialArtId: 'sim_golden_needle', martialArtName: '金针医术', martialType: 'special', rootType: 'special',
      roleTags: ['治疗', '群体', '医术'], description: '数枚金针落在友军周围穴位，逐点牵起恢复脉络。', presentationNote: '金针定穴、连点成脉、邻近群疗。', recommendedPosition: '后阵'
    }, {priority: 6, kind: 'heal', cooldown: 10, mpCost: 38, power: 0.76, fixedValue: 20, externalRatio: 0, internalRatio: 100, recovery: 0.55, minRange: 1, maxRange: 5, ignoreDistance: true, area: 'around', targetCount: 5, secondaryMultiplier: 0.8, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'crossing_peril_finger', name: '渡厄指', martialArtId: 'sim_golden_needle', martialArtName: '金针医术', martialType: 'special', rootType: 'special',
      roleTags: ['治疗', '救治', '单体'], description: '指光点亮倒地者心脉，使其重新恢复战斗能力。', presentationNote: '暗色脉线复亮、心口一点、卡片回明。', recommendedPosition: '后阵'
    }, {priority: 1, kind: 'heal', releaseType: 'cast', castTime: 0.5, cooldown: 14, mpCost: 45, power: 0.62, fixedValue: 55, percentMax: 0.08, externalRatio: 0, internalRatio: 100, recovery: 0.65, minRange: 1, maxRange: 5, ignoreDistance: true, rescue: true, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'renew_meridians', name: '续脉还阳', martialArtId: 'sim_returning_yang', martialArtName: '还阳秘法', martialType: 'internal', rootType: 'internal',
      roleTags: ['治疗', '救治', '强力'], description: '长时间凝聚温热内息，沿经脉逐节唤回倒地者。', presentationNote: '红金双脉逐段复燃、最终心跳震环。', recommendedPosition: '后阵'
    }, {priority: 0, kind: 'heal', releaseType: 'cast', castTime: 1.2, cooldown: 24, mpCost: 80, power: 1.05, fixedValue: 90, percentMax: 0.12, externalRatio: 0, internalRatio: 100, recovery: 1, minRange: 1, maxRange: 5, ignoreDistance: true, rescue: true, canCrit: false, canParry: false}),

    martialLibraryPreset({
      id: 'flower_guard_bell', name: '护花铃', martialArtId: 'sim_resonant_bell', martialArtName: '清音护法', martialType: 'special', rootType: 'special',
      roleTags: ['护体', '群体', '音律'], description: '铜铃轻摆，同心声波触及邻近友军后形成薄盾。', presentationNote: '悬铃摆动、声环扩散、透明薄盾。', recommendedPosition: '中阵 / 后阵'
    }, {priority: 8, kind: 'shield', cooldown: 10, mpCost: 34, power: 0.72, fixedValue: 26, externalRatio: 0, internalRatio: 100, recovery: 0.45, minRange: 1, maxRange: 5, ignoreDistance: true, area: 'around', targetCount: 5, secondaryMultiplier: 0.8, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'golden_bell_guard', name: '金钟护体', martialArtId: 'sim_golden_bell', martialArtName: '金钟功', martialType: 'internal', rootType: 'internal',
      roleTags: ['护体', '单体', '重盾'], description: '金钟轮廓从目标头顶罩落，形成厚实单体护盾。', presentationNote: '钟形光罩下落、底部封合、金色回响。', recommendedPosition: '前阵'
    }, {priority: 7, kind: 'shield', releaseType: 'cast', castTime: 0.45, cooldown: 11, mpCost: 38, power: 1.12, fixedValue: 42, externalRatio: 0, internalRatio: 100, recovery: 0.5, minRange: 1, maxRange: 5, ignoreDistance: true, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'iron_cloth_guard', name: '铁布衫', martialArtId: 'sim_iron_cloth', martialArtName: '铁衣功', martialType: 'routine', rootType: 'fist', weaponUsage: 'none',
      roleTags: ['防御', '护体', '单体'], description: '气劲沿身体轮廓迅速硬化，适合观察短冷却单体护盾。', presentationNote: '人体轮廓镀铁、火星迸落、护甲纹闭合。', recommendedPosition: '前阵'
    }, {priority: 9, kind: 'shield', cooldown: 7, mpCost: 24, power: 0.78, fixedValue: 34, externalRatio: 35, internalRatio: 65, recovery: 0.35, minRange: 1, maxRange: 5, ignoreDistance: true, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'eight_gate_formation', name: '八门护阵', martialArtId: 'sim_eight_gate', martialArtName: '八门阵图', martialType: 'special', rootType: 'special',
      roleTags: ['护体', '群体', '前阵'], description: '八枚方位印记围合，在我方有效阵线前立起共同屏障。', presentationNote: '八门印依次亮起、横向阵墙合拢。', recommendedPosition: '后阵'
    }, {priority: 6, kind: 'shield', releaseType: 'cast', castTime: 0.7, cooldown: 14, mpCost: 52, power: 0.7, fixedValue: 28, externalRatio: 0, internalRatio: 100, recovery: 0.65, minRange: 1, maxRange: 5, ignoreDistance: true, area: 'frontline', targetCount: 3, secondaryMultiplier: 1, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'flowing_cloud_screen', name: '流云障', martialArtId: 'sim_cloud_screen', martialArtName: '流云心法', martialType: 'internal', rootType: 'internal',
      roleTags: ['护体', '群体', '横排'], description: '云气沿友军横排铺开，形成柔韧而连续的护盾。', presentationNote: '云带横向流动、逐卡包裹、末端消散。', recommendedPosition: '中阵 / 后阵'
    }, {priority: 8, kind: 'shield', cooldown: 12, mpCost: 44, power: 0.68, fixedValue: 22, externalRatio: 0, internalRatio: 100, recovery: 0.5, minRange: 1, maxRange: 5, ignoreDistance: true, area: 'row', targetCount: 3, secondaryMultiplier: 0.9, canCrit: false, canParry: false}),
    martialLibraryPreset({
      id: 'shared_breath_guard', name: '同气连枝', martialArtId: 'sim_shared_breath', martialArtName: '同心诀', martialType: 'internal', rootType: 'internal',
      roleTags: ['护体', '群体', '全体'], description: '友军之间以细气脉相连，最终同时生成一层轻薄护盾。', presentationNote: '全员连脉、中心汇聚、同步展开护罩。', recommendedPosition: '后阵'
    }, {priority: 10, kind: 'shield', releaseType: 'cast', castTime: 0.8, cooldown: 16, mpCost: 60, power: 0.48, fixedValue: 16, externalRatio: 0, internalRatio: 100, recovery: 0.75, minRange: 1, maxRange: 5, ignoreDistance: true, area: 'all', targetCount: 9, secondaryMultiplier: 1, canCrit: false, canParry: false})
  ]);
  const MARTIAL_LIBRARY_BY_ID = new Map(MARTIAL_LIBRARY.map(item => [item.id, item]));

  function clone(value) {
    return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
  }

  function finite(value, fallback = 0) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }

  function nonNegative(value, fallback = 0) {
    return Math.max(0, finite(value, fallback));
  }

  function clamp(value, min, max) {
    const lo = finite(min, -Infinity);
    const hi = finite(max, Infinity);
    return Math.min(Math.max(finite(value, lo), lo), hi);
  }

  function unitNamePresets(team) {
    return team === 'enemy' ? ENEMY_UNIT_NAME_PRESETS : ALLY_UNIT_NAME_PRESETS;
  }

  function pickUniqueUnitNamePreset(team, usedNames = [], options = {}) {
    const pool = unitNamePresets(team);
    const requestedWeapon = WEAPON_PRESETS[options.weaponType] ? options.weaponType : '';
    const scopedPool = requestedWeapon ? pool.filter(item => item.weaponType === requestedWeapon) : pool;
    const used = new Set((Array.isArray(usedNames) ? usedNames : [])
      .map(name => String(name || '').trim())
      .filter(Boolean));
    const available = scopedPool.filter(item => !used.has(item.name));
    const random = typeof options.random === 'function' ? options.random : Math.random;
    if (available.length) {
      const roll = clamp(finite(random(), 0), 0, 0.9999999999999999);
      return clone(available[Math.floor(roll * available.length)]);
    }

    // 每种武器各有十个称谓，而单方九宫格最多九人。这里仍为脚本调用或
    // 未来扩容保留穷尽回退，确保自动命名不会出现重复。
    const fallback = scopedPool[0] || pool[0];
    let suffix = 2;
    let name = `${fallback.name}${suffix}`;
    while (used.has(name)) {
      suffix += 1;
      name = `${fallback.name}${suffix}`;
    }
    return {name, weaponType: fallback.weaponType};
  }

  function round(value, digits = 6) {
    const factor = 10 ** digits;
    return Math.round(finite(value) * factor) / factor;
  }

  function hash32(text) {
    let hash = 2166136261 >>> 0;
    const source = String(text);
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    hash += hash << 13;
    hash ^= hash >>> 7;
    hash += hash << 3;
    hash ^= hash >>> 17;
    hash += hash << 5;
    return hash >>> 0;
  }

  function randomFromKey(seed, key) {
    let state = hash32(`${seed}|${key}`) || 0x6d2b79f5;
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  }

  function positionParts(position) {
    const [row = 'front', col = 'center'] = String(position || '').split('_');
    return {row, col, rowIndex: ROWS.indexOf(row), colIndex: COLS.indexOf(col)};
  }

  function formationDisplayRows(team) {
    return team === 'enemy' ? [...ROWS].reverse() : [...ROWS];
  }

  function formationDisplayPositions(team) {
    return formationDisplayRows(team).flatMap(row => COLS.map(col => `${row}_${col}`));
  }

  function stableUnitSort(a, b) {
    const pa = POSITION_PRIORITY.indexOf(a.config.position);
    const pb = POSITION_PRIORITY.indexOf(b.config.position);
    return (pa - pb) || String(a.config.id).localeCompare(String(b.config.id), 'zh-CN');
  }

  function normalizeRatios(externalRatio, internalRatio) {
    const external = nonNegative(externalRatio, 100);
    const internal = nonNegative(internalRatio, 0);
    const total = external + internal;
    if (total <= 0) return {external: 1, internal: 0, warned: true};
    return {external: external / total, internal: internal / total, warned: false};
  }

  function normalizeAction(action = {}, index = 0) {
    const merged = {...DEFAULT_ACTION, ...clone(action)};
    merged.id = String(merged.id || `action_${index + 1}`);
    merged.presetId = MARTIAL_LIBRARY_BY_ID.has(String(merged.presetId || '')) ? String(merged.presetId) : String(merged.presetId || '');
    merged.presetRevision = Math.max(0, Math.round(finite(merged.presetRevision)));
    merged.presentationId = String(merged.presentationId || 'martial-custom');
    merged.martialArtId = String(merged.martialArtId || '');
    merged.martialArtName = String(merged.martialArtName || '自定义武学');
    merged.martialType = ['routine', 'internal', 'lightness', 'special'].includes(merged.martialType) ? merged.martialType : 'routine';
    merged.rootType = Object.prototype.hasOwnProperty.call(MARTIAL_ROOT_LABELS, merged.rootType) ? merged.rootType : 'fist';
    merged.roleTags = Array.isArray(merged.roleTags)
      ? [...new Set(merged.roleTags.map(value => String(value || '').trim()).filter(Boolean))].slice(0, 12)
      : [];
    merged.weaponUsage = ['main', 'off', 'both', 'none'].includes(merged.weaponUsage) ? merged.weaponUsage : 'main';
    merged.name = String(merged.name || `招式${index + 1}`);
    merged.enabled = merged.enabled !== false;
    merged.auto = merged.auto !== false;
    merged.priority = finite(merged.priority, 10);
    merged.kind = ['damage', 'heal', 'shield'].includes(merged.kind) ? merged.kind : 'damage';
    merged.releaseType = merged.releaseType === 'cast' ? 'cast' : 'instant';
    merged.castTime = nonNegative(merged.castTime);
    merged.recovery = nonNegative(merged.recovery, 0.5);
    merged.cooldown = nonNegative(merged.cooldown, 8);
    merged.mpCost = nonNegative(merged.mpCost, 20);
    merged.power = nonNegative(merged.power, 1.5);
    merged.externalPower = finite(merged.externalPower);
    merged.internalPower = finite(merged.internalPower);
    merged.fixedValue = nonNegative(merged.fixedValue);
    merged.percentMax = nonNegative(merged.percentMax);
    merged.externalRatio = nonNegative(merged.externalRatio, 100);
    merged.internalRatio = nonNegative(merged.internalRatio, 0);
    merged.minRange = clamp(Math.round(finite(merged.minRange, 1)), 1, 5);
    merged.maxRange = clamp(Math.round(finite(merged.maxRange, 2)), merged.minRange, 5);
    merged.ignoreDistance = Boolean(merged.ignoreDistance);
    merged.breakLayers = clamp(Math.round(finite(merged.breakLayers)), 0, 2);
    merged.area = ['single', 'row', 'column', 'cross', 'around', 'frontline', 'random', 'all'].includes(merged.area) ? merged.area : 'single';
    merged.targetCount = clamp(Math.round(finite(merged.targetCount, 3)), 1, 9);
    merged.secondaryMultiplier = nonNegative(merged.secondaryMultiplier, 0.7);
    merged.canCrit = merged.canCrit !== false;
    merged.canParry = merged.canParry !== false;
    merged.rescue = Boolean(merged.rescue);
    merged.targetPolicy = String(merged.targetPolicy || '');
    return merged;
  }

  function actionFromMartialPreset(presetOrId, instanceId = '') {
    const preset = typeof presetOrId === 'string' ? MARTIAL_LIBRARY_BY_ID.get(presetOrId) : presetOrId;
    if (!preset || !MARTIAL_LIBRARY_BY_ID.has(preset.id)) throw new Error('未找到招式库预设');
    const action = Object.fromEntries(Object.keys(DEFAULT_ACTION).map(key => [key, clone(preset[key])]));
    return normalizeAction({
      ...action,
      id: String(instanceId || ''),
      presetId: preset.id,
      presetRevision: preset.revision,
      presentationId: preset.presentationId,
      martialArtId: preset.martialArtId,
      martialArtName: preset.martialArtName,
      martialType: preset.martialType,
      rootType: preset.rootType,
      roleTags: [...preset.roleTags],
      weaponUsage: preset.weaponUsage,
      name: preset.name
    });
  }

  function martialPresetMatchesAction(presetOrId, action) {
    const preset = typeof presetOrId === 'string' ? MARTIAL_LIBRARY_BY_ID.get(presetOrId) : presetOrId;
    if (!preset || !action || preset.id !== action.presetId) return false;
    const comparable = Object.keys(DEFAULT_ACTION).filter(key => ![
      'id', 'enabled', 'auto', 'presetId', 'presetRevision'
    ].includes(key));
    return comparable.every(key => JSON.stringify(preset[key]) === JSON.stringify(action[key]));
  }

  function makeHand(hand = {}, defaults = {}) {
    const weaponKey = hand.weaponType && WEAPON_PRESETS[hand.weaponType] ? hand.weaponType : (defaults.weaponType || 'sword');
    const preset = WEAPON_PRESETS[weaponKey];
    return {
      enabled: hand.enabled !== false,
      presetId: WEAPON_LIBRARY_BY_ID.has(String(hand.presetId || '')) ? String(hand.presetId) : '',
      weaponType: weaponKey,
      name: String(hand.name || preset.name),
      interval: nonNegative(hand.interval, preset.interval),
      range: clamp(Math.round(finite(hand.range, preset.range)), 1, 5),
      breakLayers: clamp(Math.round(finite(hand.breakLayers, preset.breakLayers)), 0, 2),
      power: nonNegative(hand.power, 1),
      externalPower: finite(hand.externalPower),
      internalPower: finite(hand.internalPower),
      externalRatio: nonNegative(hand.externalRatio, 100),
      internalRatio: nonNegative(hand.internalRatio, 0),
      area: ['single', 'row', 'column', 'cross', 'around', 'frontline', 'random', 'all'].includes(hand.area) ? hand.area : 'single',
      targetCount: clamp(Math.round(finite(hand.targetCount, 3)), 1, 9),
      secondaryMultiplier: nonNegative(hand.secondaryMultiplier, 0.7),
      canCrit: hand.canCrit !== false,
      canParry: hand.canParry !== false
    };
  }

  function normalizeUnit(unit = {}, index = 0) {
    const maxHp = Math.max(1, nonNegative(unit.maxHp, 600));
    const maxMp = Math.max(0, nonNegative(unit.maxMp, 200));
    const team = unit.team === 'enemy' ? 'enemy' : 'ally';
    const isSelf = team === 'ally' && unit.isSelf === true;
    const defaultPosition = team === 'ally' ? 'front_center' : 'front_center';
    const result = {
      id: String(unit.id || `${team}_${index + 1}`),
      name: String(unit.name || (team === 'ally' ? `我方单位${index + 1}` : `敌方单位${index + 1}`)),
      team,
      isSelf,
      position: POSITIONS.includes(unit.position) ? unit.position : defaultPosition,
      type: unit.type === 'player' ? 'player' : 'npc',
      level: clamp(Math.round(finite(unit.level, 10)), 1, 999),
      maxHp,
      maxMp,
      externalAttack: nonNegative(unit.externalAttack, 100),
      internalAttack: nonNegative(unit.internalAttack, 50),
      externalDefense: nonNegative(unit.externalDefense, 70),
      internalDefense: nonNegative(unit.internalDefense, 70),
      hit: nonNegative(unit.hit, 100),
      dodge: nonNegative(unit.dodge, 100),
      crit: nonNegative(unit.crit, 100),
      antiCrit: nonNegative(unit.antiCrit, 100),
      parry: nonNegative(unit.parry, 100),
      attackSpeedBonus: Math.max(-0.9, finite(unit.attackSpeedBonus, 0)),
      offhandDamageMultiplier: nonNegative(unit.offhandDamageMultiplier, 0.5),
      energyReturnChanceBonus: finite(unit.energyReturnChanceBonus, 0),
      energyReturnRatioBonus: finite(unit.energyReturnRatioBonus, 0),
      outgoingDamageMultiplier: nonNegative(unit.outgoingDamageMultiplier, 1),
      incomingDamageMultiplier: nonNegative(unit.incomingDamageMultiplier, 1),
      outgoingHealingMultiplier: nonNegative(unit.outgoingHealingMultiplier, 1),
      incomingHealingMultiplier: nonNegative(unit.incomingHealingMultiplier, 1),
      targetPolicy: ['frontline', 'lowestHp', 'random', 'highestAttack', 'locked'].includes(unit.targetPolicy) ? unit.targetPolicy : 'frontline',
      lockedTargetId: String(unit.lockedTargetId || ''),
      stunned: Boolean(unit.stunned),
      silenced: Boolean(unit.silenced),
      basicBlocked: Boolean(unit.basicBlocked),
      mainHand: makeHand(unit.mainHand, {weaponType: 'sword'}),
      offHand: makeHand({...unit.offHand, enabled: unit.offHand?.enabled === true}, {weaponType: 'sword'}),
      actions: Array.isArray(unit.actions) ? unit.actions.map(normalizeAction) : []
    };
    return result;
  }

  function normalizeFormula(formula = {}) {
    const result = {...DEFAULT_FORMULA, ...clone(formula)};
    result.profile = result.profile === 'legacy_exact' ? 'legacy_exact' : 'current_safe';
    result.hitMin = clamp(result.hitMin, 0, 1);
    result.hitMax = clamp(result.hitMax, result.hitMin, 1);
    result.critMin = clamp(result.critMin, 0, 1);
    result.critMax = clamp(result.critMax, result.critMin, 1);
    result.parryMin = clamp(result.parryMin, 0, 1);
    result.parryMax = clamp(result.parryMax, result.parryMin, 1);
    result.critMultiplier = nonNegative(result.critMultiplier, 1.8);
    result.parryDamageMultiplier = nonNegative(result.parryDamageMultiplier, 0.2);
    result.externalDefenseConstant = Math.max(0.000001, nonNegative(result.externalDefenseConstant, 80));
    result.internalDefenseConstant = Math.max(0.000001, nonNegative(result.internalDefenseConstant, 70));
    result.levelPositiveDivisor = Math.max(0.000001, nonNegative(result.levelPositiveDivisor, 200));
    result.levelNegativeDivisor = Math.max(0.000001, nonNegative(result.levelNegativeDivisor, 250));
    result.levelFactorMin = finite(result.levelFactorMin, 0.1);
    result.levelFactorMax = Math.max(result.levelFactorMin, finite(result.levelFactorMax, 3));
    result.varianceMin = nonNegative(result.varianceMin, 0.95);
    result.varianceMax = Math.max(result.varianceMin, nonNegative(result.varianceMax, 1.05));
    result.varianceSteps = Math.max(2, Math.round(finite(result.varianceSteps, 11)));
    result.protectionMultipliers = [0, 1, 2].map(index => nonNegative(result.protectionMultipliers?.[index], DEFAULT_FORMULA.protectionMultipliers[index]));
    result.minDamage = Math.max(0, Math.round(nonNegative(result.minDamage, 1)));
    result.attackIntervalMin = Math.max(0.05, nonNegative(result.attackIntervalMin, 0.4));
    result.attackIntervalMax = Math.max(result.attackIntervalMin, nonNegative(result.attackIntervalMax, 8));
    result.offhandMultiplierMax = nonNegative(result.offhandMultiplierMax, 0.75);
    result.shieldMaxHpMultiplier = nonNegative(result.shieldMaxHpMultiplier, 2);
    result.energyReturnChance = finite(result.energyReturnChance, 0.05);
    result.energyReturnRatio = finite(result.energyReturnRatio, 0.02);
    result.gcd = nonNegative(result.gcd, 1);
    result.tickSeconds = clamp(result.tickSeconds, 0.01, 0.25);
    result.maxDuration = Math.max(1, nonNegative(result.maxDuration, 180));
    result.maxEvents = Math.max(100, Math.round(nonNegative(result.maxEvents, 100000)));
    return result;
  }

  function uniqueId(base, used) {
    let id = String(base || 'unit');
    let suffix = 2;
    while (used.has(id)) { id = `${base}_${suffix}`; suffix += 1; }
    used.add(id);
    return id;
  }

  function normalizeScenario(scenario = {}) {
    const usedIds = new Set();
    const occupied = {ally: new Set(), enemy: new Set()};
    const units = [];
    (Array.isArray(scenario.units) ? scenario.units : []).forEach((source, index) => {
      const unit = normalizeUnit(source, index);
      unit.id = uniqueId(unit.id, usedIds);
      if (occupied[unit.team].has(unit.position)) {
        unit.position = POSITIONS.find(position => !occupied[unit.team].has(position)) || unit.position;
      }
      if (occupied[unit.team].has(unit.position)) return;
      if (unit.team === 'ally' && units.filter(item => item.team === 'ally').length >= 5 && !scenario.allowAllyOverflow) return;
      occupied[unit.team].add(unit.position);
      units.push(unit);
    });
    const allies = units.filter(unit => unit.team === 'ally');
    const self = allies.find(unit => unit.isSelf)
      || allies.find(unit => unit.name === '自己')
      || allies[0];
    allies.forEach((unit, index) => {
      unit.isSelf = unit === self;
      if (unit.isSelf) {
        unit.name = '自己';
        unit.type = 'player';
      } else if (unit.name === '自己') {
        unit.name = `我方单位${index + 1}`;
      }
    });
    return {
      schemaVersion: SCHEMA_VERSION,
      id: String(scenario.id || `scenario_${Date.now().toString(36)}`),
      name: String(scenario.name || '未命名战斗方案'),
      seed: String(scenario.seed || 'jiuzhou-2026'),
      allowAllyOverflow: Boolean(scenario.allowAllyOverflow),
      formula: normalizeFormula(scenario.formula),
      units
    };
  }

  function defaultUnit(team, position, index = 0, options = {}) {
    const isAlly = team !== 'enemy';
    const isSelf = isAlly && options.isSelf === true;
    const namePreset = pickUniqueUnitNamePreset(isAlly ? 'ally' : 'enemy', options.usedNames, {
      weaponType: options.weaponType,
      random: options.random
    });
    return normalizeUnit({
      id: `${isAlly ? 'ally' : 'enemy'}_${Date.now().toString(36)}_${index}`,
      name: isSelf ? '自己' : namePreset.name,
      team: isAlly ? 'ally' : 'enemy',
      isSelf,
      type: isAlly ? 'player' : 'npc',
      position: POSITIONS.includes(position) ? position : 'front_center',
      level: 10,
      maxHp: 600,
      maxMp: 200,
      externalAttack: 100,
      internalAttack: 50,
      externalDefense: 70,
      internalDefense: 70,
      hit: 100,
      dodge: 100,
      crit: 100,
      antiCrit: 100,
      parry: 100,
      mainHand: {weaponType: namePreset.weaponType},
      targetPolicy: 'frontline'
    }, index);
  }

  function defaultScenario(options = {}) {
    const ally = defaultUnit('ally', 'front_center', 0, {random: options.random, isSelf: true});
    const enemy = defaultUnit('enemy', 'front_center', 1, {random: options.random});
    const selfTestPresetIds = [
      'jinghong_sword', 'water_dividing_stance', 'cloud_piercing_sword', 'gale_blade_sweep',
      'thunder_reverberation', 'meteor_chasing_moon', 'spring_wind_rain', 'golden_bell_guard'
    ];
    ally.actions = selfTestPresetIds.map((presetId, index) =>
      actionFromMartialPreset(presetId, `action_ally_default_${index + 1}_${presetId}`));
    return normalizeScenario({
      id: 'scenario_default_duel',
      name: '同级基础对战',
      seed: 'jiuzhou-2026',
      formula: DEFAULT_FORMULA,
      units: [
        {...ally, id: 'ally_default_1'},
        {...enemy, id: 'enemy_default_1'}
      ]
    });
  }

  function ratioWithGuard(numerator, opponent, warnings, label) {
    const a = nonNegative(numerator);
    const b = nonNegative(opponent);
    if (a + b === 0) {
      warnings?.push(`${label}双方数值均为0，按中性比值50%处理`);
      return 0.5;
    }
    return a / (a + b);
  }

  function probabilitySet(attacker, defender, formula) {
    const warnings = [];
    const levelDiff = attacker.config.level - defender.config.level;
    const hitRaw = ratioWithGuard(attacker.config.hit, defender.config.dodge, warnings, '命中/闪避')
      * (1 + levelDiff * formula.hitLevelRate) + formula.hitOffset;
    const critRaw = ratioWithGuard(attacker.config.crit, defender.config.antiCrit, warnings, '会心/御心')
      * (1 + levelDiff * formula.critLevelRate) - formula.critOffset;
    const parryRaw = ratioWithGuard(defender.config.parry, attacker.config.hit, warnings, '招架/命中')
      * (1 - levelDiff * formula.parryLevelRate) * formula.parryScale;
    const safe = formula.profile !== 'legacy_exact';
    return {
      levelDiff,
      warnings,
      hit: {raw: hitRaw, applied: safe ? clamp(hitRaw, formula.hitMin, formula.hitMax) : hitRaw},
      crit: {raw: critRaw, applied: safe ? clamp(critRaw, formula.critMin, formula.critMax) : critRaw},
      parry: {raw: parryRaw, applied: safe ? clamp(parryRaw, formula.parryMin, formula.parryMax) : parryRaw}
    };
  }

  function levelFactor(levelDiff, formula) {
    const raw = levelDiff >= 0
      ? 1 + (levelDiff * levelDiff) / formula.levelPositiveDivisor
      : 1 - (Math.abs(levelDiff) * Math.abs(levelDiff)) / formula.levelNegativeDivisor;
    return {raw, applied: formula.profile === 'legacy_exact' ? raw : clamp(raw, formula.levelFactorMin, formula.levelFactorMax)};
  }

  function rollProbability(probability, formula, seed, key) {
    const random = randomFromKey(seed, key);
    if (formula.profile === 'legacy_exact') {
      const roll = Math.floor(random * 101);
      const threshold = Math.trunc(probability.applied * 100);
      return {mode: 'legacy_integer', random, roll, threshold, success: roll <= threshold};
    }
    return {mode: 'continuous', random, roll: random, threshold: probability.applied, success: random < probability.applied};
  }

  function varianceRoll(formula, seed, key) {
    const random = randomFromKey(seed, key);
    if (formula.profile === 'legacy_exact') {
      const step = Math.min(formula.varianceSteps - 1, Math.floor(random * formula.varianceSteps));
      const multiplier = formula.varianceMin + (formula.varianceMax - formula.varianceMin) * (step / (formula.varianceSteps - 1));
      return {mode: 'discrete', random, step, multiplier};
    }
    return {mode: 'continuous', random, multiplier: formula.varianceMin + (formula.varianceMax - formula.varianceMin) * random};
  }

  function estimateWeaponDps(weapon = {}, formulaInput = DEFAULT_FORMULA, options = {}) {
    const formula = normalizeFormula(formulaInput);
    const hand = makeHand(weapon, {weaponType: weapon.weaponType || 'sword'});
    const attackerConfig = {
      level: 10,
      externalAttack: 100,
      internalAttack: 50,
      hit: 100,
      crit: 100,
      attackSpeedBonus: 0,
      outgoingDamageMultiplier: 1,
      offhandDamageMultiplier: 0.5,
      ...(options.attackerConfig || {})
    };
    const defenderConfig = {
      level: attackerConfig.level,
      externalDefense: 70,
      internalDefense: 70,
      dodge: 100,
      antiCrit: 100,
      parry: 100,
      incomingDamageMultiplier: 1,
      ...(options.defenderConfig || {})
    };
    const probabilities = probabilitySet({config: attackerConfig}, {config: defenderConfig}, formula);
    const ratios = normalizeRatios(hand.externalRatio, hand.internalRatio);
    const externalTerm = Math.max(0, attackerConfig.externalAttack + hand.externalPower)
      / Math.max(0.000001, defenderConfig.externalDefense + formula.externalDefenseConstant);
    const internalTerm = Math.max(0, attackerConfig.internalAttack + hand.internalPower)
      / Math.max(0.000001, defenderConfig.internalDefense + formula.internalDefenseConstant);
    const moduleValue = formula.profile === 'legacy_exact'
      ? externalTerm + internalTerm
      : externalTerm * ratios.external + internalTerm * ratios.internal;
    const level = levelFactor(attackerConfig.level - defenderConfig.level, formula);
    const levelBase = formula.baseDamage + attackerConfig.level * formula.baseDamagePerLevel;
    const handMultiplier = options.hand === 'off'
      ? Math.min(nonNegative(attackerConfig.offhandDamageMultiplier, 0.5), formula.offhandMultiplierMax)
      : 1;
    const parryChance = hand.canParry ? probabilities.parry.applied : 0;
    const expectedParryMultiplier = 1 + parryChance * (formula.parryDamageMultiplier - 1);
    const meanVariance = (formula.varianceMin + formula.varianceMax) / 2;
    const rawOnHit = levelBase * moduleValue * level.applied * formula.fixedDamageMultiplier
      * hand.power * handMultiplier * expectedParryMultiplier * meanVariance
      * nonNegative(attackerConfig.outgoingDamageMultiplier, 1)
      * nonNegative(defenderConfig.incomingDamageMultiplier, 1);
    const averageOnHit = formula.profile === 'legacy_exact'
      ? Math.max(1, rawOnHit)
      : Math.max(formula.minDamage, rawOnHit);
    const expectedPerAttack = probabilities.hit.applied * averageOnHit;
    const interval = clamp(
      Math.max(0.001, hand.interval) / Math.max(0.1, 1 + finite(attackerConfig.attackSpeedBonus)),
      formula.attackIntervalMin,
      formula.attackIntervalMax
    );
    return {
      dps: expectedPerAttack / interval,
      interval,
      attacksPerSecond: 1 / interval,
      averageOnHit,
      expectedPerAttack,
      hitChance: probabilities.hit.applied,
      parryChance,
      expectedParryMultiplier,
      meanVariance,
      handMultiplier,
      critIncluded: false
    };
  }

  function createRuntime(config) {
    const actionStates = {};
    config.actions.forEach(action => { actionStates[action.id] = {readyAt: 0}; });
    return {
      hp: config.maxHp,
      mp: config.maxMp,
      shield: 0,
      reservedMp: 0,
      state: 'standing',
      dyingHits: 0,
      mainProgress: 0,
      offProgress: 0,
      cast: null,
      skillSequence: 0,
      gcdEnd: 0,
      recoveryEnd: 0,
      actionStates,
      actionOrdinal: 0,
      lastTargetId: '',
      lastMainTargetId: '',
      lastOffTargetId: '',
      lastSkillTargetId: '',
      stats: {
        attacks: 0, hits: 0, misses: 0, crits: 0, parries: 0,
        damageDealt: 0, damageTaken: 0, healingDone: 0, healingTaken: 0,
        effectiveHealing: 0, effectiveHealingReceived: 0, shieldGiven: 0, shieldAbsorbed: 0,
        formationPrevented: 0, parryPrevented: 0, overkill: 0,
        mpSpent: 0, mpGained: 0, dyingHits: 0
      }
    };
  }

  class BattleSimulation {
    constructor(scenario, options = {}) {
      this.options = options;
      this.listeners = new Set();
      if (typeof options.onEvent === 'function') this.listeners.add(options.onEvent);
      this.loadScenario(scenario || defaultScenario(), options.seed);
    }

    loadScenario(scenario, seed) {
      this.scenario = normalizeScenario(scenario);
      this.formula = normalizeFormula(this.scenario.formula);
      this.seed = String(seed || this.scenario.seed);
      this.units = this.scenario.units.map(config => ({config: clone(config), runtime: createRuntime(config)}));
      this.time = 0;
      this.status = 'setup';
      this.winner = '';
      this.endReason = '';
      this.eventCount = 0;
      this.events = [];
      this.commandLog = [];
      this.summaryCache = null;
      return this.getSnapshot();
    }

    onEvent(listener) {
      if (typeof listener === 'function') this.listeners.add(listener);
      return () => this.listeners.delete(listener);
    }

    emit(event) {
      const next = {id: `event_${this.eventCount + 1}`, time: round(this.time, 3), ...event};
      this.eventCount += 1;
      this.events.push(next);
      if (this.events.length > 5000) this.events.splice(0, this.events.length - 5000);
      for (const listener of this.listeners) listener(next, this);
      return next;
    }

    getUnit(id) {
      return this.units.find(unit => unit.config.id === id) || null;
    }

    teamUnits(team) {
      return this.units.filter(unit => unit.config.team === team);
    }

    activeUnits(team) {
      return this.teamUnits(team).filter(unit => unit.runtime.state !== 'dead' && unit.runtime.state !== 'escaped');
    }

    standingUnits(team) {
      return this.activeUnits(team).filter(unit => unit.runtime.state === 'standing' && unit.runtime.hp > 1);
    }

    start() {
      if (this.status === 'finished') return false;
      if (!this.activeUnits('ally').length || !this.activeUnits('enemy').length) {
        this.emit({type: 'warning', message: '双方都至少需要一个单位才能开始战斗'});
        return false;
      }
      if (this.status === 'setup') this.emit({type: 'battle_start', message: `战斗开始，随机种子：${this.seed}`});
      this.status = 'running';
      return true;
    }

    pause() {
      if (this.status === 'running') this.status = 'paused';
      return this.status;
    }

    resume() {
      if (this.status === 'paused') this.status = 'running';
      return this.status;
    }

    reset() {
      return this.loadScenario(this.scenario, this.seed);
    }

    intervalFor(unit, handName) {
      const hand = handName === 'off' ? unit.config.offHand : unit.config.mainHand;
      const base = Math.max(0.001, nonNegative(hand.interval, 2));
      return clamp(base / Math.max(0.1, 1 + finite(unit.config.attackSpeedBonus)), this.formula.attackIntervalMin, this.formula.attackIntervalMax);
    }

    effectiveRow(team) {
      const protectors = this.standingUnits(team);
      for (let index = 0; index < ROWS.length; index += 1) {
        if (protectors.some(unit => positionParts(unit.config.position).rowIndex === index)) return index;
      }
      return -1;
    }

    depthOf(unit) {
      const effective = this.effectiveRow(unit.config.team);
      const ownRow = positionParts(unit.config.position).rowIndex;
      return effective < 0 ? 0 : Math.max(0, ownRow - effective);
    }

    distance(attacker, target) {
      return 1 + this.depthOf(attacker) + this.depthOf(target);
    }

    rawProtectionLayers(target) {
      const targetRow = positionParts(target.config.position).rowIndex;
      const protectors = this.standingUnits(target.config.team);
      let layers = 0;
      for (let row = 0; row < targetRow; row += 1) {
        if (protectors.some(unit => positionParts(unit.config.position).rowIndex === row)) layers += 1;
      }
      return layers;
    }

    protectionContext(target, breakLayers = 0) {
      const rawLayers = this.rawProtectionLayers(target);
      const finalLayers = clamp(rawLayers - Math.max(0, Math.round(breakLayers)), 0, 2);
      return {
        rawLayers,
        breakLayers: clamp(Math.round(breakLayers), 0, 2),
        finalLayers,
        multiplier: nonNegative(this.formula.protectionMultipliers[finalLayers], 1)
      };
    }

    actionCanTarget(attacker, target, action) {
      if (!attacker || !target) return false;
      if (target.runtime.state === 'dead' || target.runtime.state === 'escaped') return false;
      const friendly = action.kind !== 'damage';
      if (!friendly && attacker.config.id === target.config.id) return false;
      if (friendly !== (attacker.config.team === target.config.team)) return false;
      if (action.kind === 'heal') {
        if (action.rescue && target.runtime.state !== 'downed') return false;
        if (!action.rescue && target.runtime.state !== 'standing') return false;
      }
      if (action.kind === 'shield'
        && target.runtime.shield >= target.config.maxHp * this.formula.shieldMaxHpMultiplier - 1e-9) return false;
      if (!friendly && !action.ignoreDistance) {
        const distance = this.distance(attacker, target);
        if (distance < action.minRange || distance > action.maxRange) return false;
      }
      return true;
    }

    selectTarget(attacker, action, lockedTargetId = '') {
      const friendly = action.kind !== 'damage';
      let candidates = this.activeUnits(friendly ? attacker.config.team : (attacker.config.team === 'ally' ? 'enemy' : 'ally'))
        .filter(target => this.actionCanTarget(attacker, target, action));
      if (!candidates.length) return null;
      const lockId = lockedTargetId || attacker.config.lockedTargetId;
      const locked = lockId ? candidates.find(target => target.config.id === lockId) : null;
      const policy = action.targetPolicy || attacker.config.targetPolicy;
      if (locked && (policy === 'locked' || lockedTargetId)) return locked;
      if (policy === 'locked' && !locked) return null;

      if (!friendly) {
        const standing = candidates.filter(target => target.runtime.state === 'standing');
        if (standing.length) candidates = standing;
      }
      if (friendly && action.kind === 'heal') {
        candidates.sort((a, b) => (a.runtime.hp / a.config.maxHp) - (b.runtime.hp / b.config.maxHp) || stableUnitSort(a, b));
        return candidates[0];
      }
      if (friendly && action.kind === 'shield') {
        candidates.sort((a, b) => (a.runtime.shield / a.config.maxHp) - (b.runtime.shield / b.config.maxHp) || stableUnitSort(a, b));
        return candidates[0];
      }
      if (policy === 'lowestHp') {
        candidates.sort((a, b) => (a.runtime.hp / a.config.maxHp) - (b.runtime.hp / b.config.maxHp) || stableUnitSort(a, b));
      } else if (policy === 'highestAttack') {
        candidates.sort((a, b) => (b.config.externalAttack + b.config.internalAttack) - (a.config.externalAttack + a.config.internalAttack) || stableUnitSort(a, b));
      } else if (policy === 'random') {
        const ordinal = attacker.runtime.actionOrdinal + 1;
        const random = randomFromKey(this.seed, `${attacker.config.id}|${ordinal}|target`);
        candidates.sort(stableUnitSort);
        return candidates[Math.min(candidates.length - 1, Math.floor(random * candidates.length))];
      } else {
        candidates.sort((a, b) => this.depthOf(a) - this.depthOf(b) || stableUnitSort(a, b));
      }
      return candidates[0];
    }

    areaTargets(attacker, primary, action, eventKey) {
      if (!primary) return [];
      const friendly = action.kind !== 'damage';
      const team = friendly ? attacker.config.team : (attacker.config.team === 'ally' ? 'enemy' : 'ally');
      const {rowIndex, colIndex} = positionParts(primary.config.position);
      let candidates = this.activeUnits(team).filter(target => {
        const parts = positionParts(target.config.position);
        if (action.area === 'single') return target.config.id === primary.config.id;
        if (action.area === 'row') return parts.rowIndex === rowIndex;
        if (action.area === 'column') return parts.colIndex === colIndex;
        if (action.area === 'cross') return (parts.rowIndex === rowIndex && Math.abs(parts.colIndex - colIndex) <= 1)
          || (parts.colIndex === colIndex && Math.abs(parts.rowIndex - rowIndex) <= 1);
        if (action.area === 'around') return Math.abs(parts.rowIndex - rowIndex) <= 1 && Math.abs(parts.colIndex - colIndex) <= 1;
        if (action.area === 'frontline') return parts.rowIndex === this.effectiveRow(team);
        return true;
      }).filter(target => this.actionCanTarget(attacker, target, action));

      candidates.sort(stableUnitSort);
      if (action.area === 'random') {
        candidates = candidates
          .map(target => ({target, score: randomFromKey(this.seed, `${eventKey}|random-area|${target.config.id}`)}))
          .sort((a, b) => a.score - b.score || stableUnitSort(a.target, b.target))
          .slice(0, action.targetCount)
          .map(item => item.target);
        if (!candidates.some(target => target.config.id === primary.config.id)) {
          candidates[candidates.length - 1] = primary;
        }
      } else if (action.area !== 'all' && action.area !== 'single') {
        const others = candidates.filter(target => target.config.id !== primary.config.id).slice(0, Math.max(0, action.targetCount - 1));
        candidates = [primary, ...others];
      }
      return [...new Map(candidates.map(target => [target.config.id, target])).values()];
    }

    basicAction(unit, handName) {
      const hand = handName === 'off' ? unit.config.offHand : unit.config.mainHand;
      return normalizeAction({
        id: `basic_${handName}`,
        name: `${hand.name}${handName === 'off' ? '副攻手' : ''}普攻`,
        kind: 'damage',
        releaseType: 'instant',
        cooldown: 0,
        recovery: 0,
        mpCost: 0,
        power: hand.power,
        externalPower: hand.externalPower,
        internalPower: hand.internalPower,
        externalRatio: hand.externalRatio,
        internalRatio: hand.internalRatio,
        minRange: 1,
        maxRange: hand.range,
        breakLayers: hand.breakLayers,
        area: hand.area,
        targetCount: hand.targetCount,
        secondaryMultiplier: hand.secondaryMultiplier,
        canCrit: hand.canCrit,
        canParry: hand.canParry,
        targetPolicy: unit.config.targetPolicy
      });
    }

    canUseSkills(unit) {
      return unit.runtime.state === 'standing' && !unit.config.stunned && !unit.config.silenced;
    }

    canBasicAttack(unit) {
      return unit.runtime.state === 'standing' && !unit.config.stunned && !unit.config.basicBlocked;
    }

    availableMp(unit) {
      return Math.max(0, unit.runtime.mp - unit.runtime.reservedMp);
    }

    autoActionHasTarget(unit, action) {
      if (action.kind === 'heal' && !action.rescue) {
        const injured = this.activeUnits(unit.config.team).some(target =>
          this.actionCanTarget(unit, target, action)
          && target.runtime.hp < target.config.maxHp - 1e-9);
        if (!injured) return false;
      }
      return Boolean(this.selectTarget(unit, action));
    }

    chooseAutoAction(unit) {
      if (!this.canUseSkills(unit) || unit.runtime.cast || this.time + 1e-9 < unit.runtime.gcdEnd || this.time + 1e-9 < unit.runtime.recoveryEnd) return null;
      return unit.config.actions
        .filter(action => action.enabled && action.auto && (unit.runtime.actionStates[action.id]?.readyAt || 0) <= this.time + 1e-9 && this.availableMp(unit) >= action.mpCost)
        .filter(action => this.autoActionHasTarget(unit, action))
        .sort((a, b) => a.priority - b.priority || a.id.localeCompare(b.id))[0] || null;
    }

    beginAction(unit, action) {
      const target = this.selectTarget(unit, action);
      if (!target) return null;
      const snapshot = clone(action);
      const executionId = `${unit.config.id}|skill|${unit.runtime.skillSequence + 1}`;
      unit.runtime.skillSequence += 1;
      if (snapshot.releaseType === 'cast' && snapshot.castTime > 0) {
        unit.runtime.reservedMp += snapshot.mpCost;
        unit.runtime.cast = {
          action: snapshot,
          executionId,
          targetId: target.config.id,
          startedAt: this.time,
          endTime: this.time + snapshot.castTime
        };
        unit.runtime.gcdEnd = Math.max(unit.runtime.gcdEnd, this.time + this.formula.gcd);
        this.emit({
          type: 'cast_start', actorId: unit.config.id, targetId: target.config.id,
          actionId: snapshot.id, actionName: snapshot.name, executionId,
          presetId: snapshot.presetId, presentationId: snapshot.presentationId,
          castTime: snapshot.castTime, resolveAt: unit.runtime.cast.endTime,
          message: `${unit.config.name}开始施展${snapshot.name}`
        });
        return null;
      }
      unit.runtime.mp = Math.max(0, unit.runtime.mp - snapshot.mpCost);
      unit.runtime.stats.mpSpent += snapshot.mpCost;
      unit.runtime.actionStates[snapshot.id] = {readyAt: this.time + snapshot.cooldown};
      unit.runtime.gcdEnd = Math.max(unit.runtime.gcdEnd, this.time + this.formula.gcd);
      unit.runtime.recoveryEnd = Math.max(unit.runtime.recoveryEnd, this.time + snapshot.recovery);
      return {actor: unit, action: snapshot, executionId, targetId: target.config.id, source: 'skill'};
    }

    completeCast(unit) {
      const cast = unit.runtime.cast;
      if (!cast || cast.endTime > this.time + 1e-9) return null;
      unit.runtime.cast = null;
      const action = cast.action;
      const target = this.getUnit(cast.targetId);
      if (!target || !this.actionCanTarget(unit, target, action)) {
        unit.runtime.reservedMp = Math.max(0, unit.runtime.reservedMp - action.mpCost);
        this.emit({
          type: 'action_failed', actorId: unit.config.id, targetId: cast.targetId,
          actionId: action.id, actionName: action.name, executionId: cast.executionId,
          presetId: action.presetId, presentationId: action.presentationId, source: 'skill',
          reason: 'target_invalidated', message: `${unit.config.name}的${action.name}因目标失效而失败，返还预留内力`
        });
        return null;
      }
      unit.runtime.reservedMp = Math.max(0, unit.runtime.reservedMp - action.mpCost);
      unit.runtime.mp = Math.max(0, unit.runtime.mp - action.mpCost);
      unit.runtime.stats.mpSpent += action.mpCost;
      unit.runtime.actionStates[action.id] = {readyAt: this.time + action.cooldown};
      unit.runtime.recoveryEnd = Math.max(unit.runtime.recoveryEnd, this.time + action.recovery);
      return {actor: unit, action, executionId: cast.executionId, targetId: target.config.id, source: 'skill'};
    }

    tick(delta) {
      if (this.status !== 'running' || this.status === 'finished') return;
      const dt = Math.max(0, finite(delta));
      this.time = round(this.time + dt, 6);
      const descriptors = [];
      const ordered = [...this.units].sort((a, b) => a.config.team.localeCompare(b.config.team) || stableUnitSort(a, b));

      for (const unit of ordered) {
        if (unit.runtime.state !== 'standing') continue;
        const completedCast = this.completeCast(unit);
        if (completedCast) descriptors.push(completedCast);
        if (!unit.runtime.cast) {
          const autoAction = this.chooseAutoAction(unit);
          if (autoAction) {
            const descriptor = this.beginAction(unit, autoAction);
            if (descriptor) descriptors.push(descriptor);
          }
        }
        if (!this.canBasicAttack(unit)) continue;
        unit.runtime.mainProgress += dt / this.intervalFor(unit, 'main');
        if (unit.config.offHand.enabled) unit.runtime.offProgress += dt / this.intervalFor(unit, 'off');
        if (unit.runtime.mainProgress >= 1 - 1e-9) {
          unit.runtime.mainProgress = Math.max(0, unit.runtime.mainProgress - 1);
          const action = this.basicAction(unit, 'main');
          const target = this.selectTarget(unit, action);
          if (target) descriptors.push({actor: unit, action, targetId: target.config.id, source: 'basic_main', hand: 'main'});
          else this.emit({type: 'no_target', actorId: unit.config.id, actionId: action.id, source: 'basic_main', hand: 'main', reason: 'no_legal_target', message: `${unit.config.name}的主攻手普攻没有合法目标，攻击落空`});
          this.tryEnergyReturn(unit, Boolean(target));
        }
        if (unit.config.offHand.enabled && unit.runtime.offProgress >= 1 - 1e-9) {
          unit.runtime.offProgress = Math.max(0, unit.runtime.offProgress - 1);
          const action = this.basicAction(unit, 'off');
          const target = this.selectTarget(unit, action);
          if (target) descriptors.push({actor: unit, action, targetId: target.config.id, source: 'basic_off', hand: 'off'});
          else this.emit({type: 'no_target', actorId: unit.config.id, actionId: action.id, source: 'basic_off', hand: 'off', reason: 'no_legal_target', message: `${unit.config.name}的副攻手普攻没有合法目标，攻击落空`});
        }
      }
      if (descriptors.length) this.resolveBatch(descriptors);
      this.checkEnd();
    }

    tryEnergyReturn(unit, hadTarget) {
      if (!hadTarget || unit.config.maxMp <= 0) return;
      const chance = clamp(this.formula.energyReturnChance + unit.config.energyReturnChanceBonus, 0, 1);
      const ratio = Math.max(0, this.formula.energyReturnRatio + unit.config.energyReturnRatioBonus);
      const ordinal = unit.runtime.actionOrdinal + 1;
      const roll = randomFromKey(this.seed, `${unit.config.id}|${ordinal}|energy`);
      if (roll >= chance) return;
      const amount = Math.min(unit.config.maxMp - unit.runtime.mp, unit.config.maxMp * ratio);
      if (amount <= 0) return;
      unit.runtime.mp += amount;
      unit.runtime.stats.mpGained += amount;
      this.emit({type: 'energy', actorId: unit.config.id, amount: round(amount), roll, chance, message: `${unit.config.name}普攻运息，恢复${round(amount, 1)}内力`});
    }

    resolveBatch(descriptors) {
      const batchSnapshot = new Map(this.units.map(unit => [unit.config.id, {
        hp: unit.runtime.hp,
        shield: unit.runtime.shield,
        state: unit.runtime.state,
        position: unit.config.position
      }]));
      const scratchShield = new Map(this.units.map(unit => [unit.config.id, unit.runtime.shield]));
      const aggregate = new Map(this.units.map(unit => [unit.config.id, {damage: 0, healing: 0, shield: 0, dyingHits: 0}]));
      const results = [];

      descriptors.sort((a, b) => {
        const phaseA = a.source === 'skill' ? 0 : 1;
        const phaseB = b.source === 'skill' ? 0 : 1;
        return phaseA - phaseB || stableUnitSort(a.actor, b.actor) || String(a.source).localeCompare(String(b.source));
      });

      for (const descriptor of descriptors) {
        const actor = descriptor.actor;
        if (batchSnapshot.get(actor.config.id)?.state !== 'standing') continue;
        actor.runtime.actionOrdinal += 1;
        const ordinal = actor.runtime.actionOrdinal;
        const primary = this.getUnit(descriptor.targetId);
        if (!primary || !this.actionCanTarget(actor, primary, descriptor.action)) {
          this.emit({
            type: 'action_failed', actorId: actor.config.id, targetId: descriptor.targetId,
            actionId: descriptor.action.id, actionName: descriptor.action.name,
            executionId: descriptor.executionId, presetId: descriptor.action.presetId,
            presentationId: descriptor.action.presentationId,
            source: descriptor.source, hand: descriptor.hand, reason: 'target_invalidated',
            message: `${actor.config.name}的${descriptor.action.name}在结算时失去合法目标`
          });
          continue;
        }
        actor.runtime.lastTargetId = primary.config.id;
        if (descriptor.source === 'basic_main') actor.runtime.lastMainTargetId = primary.config.id;
        else if (descriptor.source === 'basic_off') actor.runtime.lastOffTargetId = primary.config.id;
        else actor.runtime.lastSkillTargetId = primary.config.id;
        const eventKey = `${actor.config.id}|${ordinal}|${descriptor.action.id}`;
        const targets = this.areaTargets(actor, primary, descriptor.action, eventKey);
        const executionId = descriptor.executionId || eventKey;
        const targetIds = targets.map(target => target.config.id);
        targets.forEach((target, targetIndex) => {
          const targetMultiplier = target.config.id === primary.config.id ? 1 : descriptor.action.secondaryMultiplier;
          const resultContext = {
            executionId,
            primaryTargetId: primary.config.id,
            targetIds,
            targetIndex,
            targetCount: targets.length,
            isPrimary: target.config.id === primary.config.id,
            source: descriptor.source,
            hand: descriptor.hand || '',
            presetId: descriptor.action.presetId || '',
            presetRevision: descriptor.action.presetRevision || 0,
            presentationId: descriptor.action.presentationId || 'martial-custom',
            martialArtId: descriptor.action.martialArtId || '',
            martialArtName: descriptor.action.martialArtName || '',
            martialType: descriptor.action.martialType || 'routine',
            rootType: descriptor.action.rootType || 'fist',
            weaponUsage: descriptor.action.weaponUsage || 'main',
            roleTags: clone(descriptor.action.roleTags || [])
          };
          if (descriptor.action.kind === 'damage') {
            const result = this.calculateDamage(actor, target, descriptor.action, descriptor, targetMultiplier, `${eventKey}|${target.config.id}|${targetIndex}`);
            Object.assign(result, resultContext);
            actor.runtime.stats.attacks += 1;
            if (!result.hit.success) {
              actor.runtime.stats.misses += 1;
              results.push(result);
              return;
            }
            actor.runtime.stats.hits += 1;
            if (result.crit.success) actor.runtime.stats.crits += 1;
            if (result.parry.success) actor.runtime.stats.parries += 1;
            const availableShield = scratchShield.get(target.config.id) || 0;
            const absorbed = Math.min(availableShield, result.damage.beforeShield);
            const hpDamage = Math.max(0, result.damage.beforeShield - absorbed);
            scratchShield.set(target.config.id, availableShield - absorbed);
            result.damage.shieldAbsorbed = absorbed;
            result.damage.hpDamage = hpDamage;
            aggregate.get(target.config.id).damage += hpDamage;
            if (batchSnapshot.get(target.config.id)?.state === 'downed') aggregate.get(target.config.id).dyingHits += 1;
            actor.runtime.stats.damageDealt += hpDamage;
            target.runtime.stats.damageTaken += hpDamage;
            target.runtime.stats.shieldAbsorbed += absorbed;
            actor.runtime.stats.formationPrevented += result.damage.formationPrevented;
            actor.runtime.stats.parryPrevented += result.damage.parryPrevented;
            results.push(result);
          } else if (descriptor.action.kind === 'heal') {
            const base = descriptor.action.fixedValue + target.config.maxHp * descriptor.action.percentMax + actor.config.internalAttack * descriptor.action.power;
            const amount = Math.max(0, base * actor.config.outgoingHealingMultiplier * target.config.incomingHealingMultiplier * targetMultiplier);
            aggregate.get(target.config.id).healing += amount;
            actor.runtime.stats.healingDone += amount;
            results.push({
              type: 'heal', actorId: actor.config.id, targetId: target.config.id,
              actionId: descriptor.action.id, actionName: descriptor.action.name,
              amount, effectiveAmount: 0, rescue: descriptor.action.rescue, ...resultContext
            });
          } else {
            const cap = target.config.maxHp * this.formula.shieldMaxHpMultiplier;
            const base = descriptor.action.fixedValue + target.config.maxHp * descriptor.action.percentMax + actor.config.internalAttack * descriptor.action.power;
            const amount = Math.max(0, Math.min(base * targetMultiplier, cap));
            aggregate.get(target.config.id).shield += amount;
            results.push({
              type: 'shield', actorId: actor.config.id, targetId: target.config.id,
              actionId: descriptor.action.id, actionName: descriptor.action.name,
              amount, effectiveAmount: 0, ...resultContext
            });
          }
        });
      }

      for (const unit of this.units) {
        const delta = aggregate.get(unit.config.id);
        if (!delta) continue;
        unit.runtime.shield = scratchShield.get(unit.config.id) || 0;
        const startHp = batchSnapshot.get(unit.config.id)?.hp ?? unit.runtime.hp;
        if (unit.runtime.state === 'downed') {
          unit.runtime.dyingHits += delta.dyingHits;
          unit.runtime.stats.dyingHits += delta.dyingHits;
          if (delta.healing > 0) {
            const rescueResult = results.find(result => result.type === 'heal' && result.targetId === unit.config.id && result.rescue);
            if (rescueResult) {
              unit.runtime.state = 'standing';
              unit.runtime.hp = clamp(1 + delta.healing, 1, unit.config.maxHp);
              unit.runtime.dyingHits = 0;
              unit.runtime.stats.healingTaken += unit.runtime.hp - 1;
              unit.runtime.stats.effectiveHealingReceived += unit.runtime.hp - 1;
            }
          }
        } else {
          const beforeCap = startHp - delta.damage + delta.healing;
          unit.runtime.hp = clamp(beforeCap, 1, unit.config.maxHp);
          const effectiveHealing = Math.max(0, unit.runtime.hp - Math.max(1, startHp - delta.damage));
          unit.runtime.stats.healingTaken += delta.healing;
          unit.runtime.stats.effectiveHealingReceived += effectiveHealing;
          if (beforeCap <= 1 && unit.runtime.state === 'standing') {
            unit.runtime.state = 'downed';
            unit.runtime.hp = 1;
            unit.runtime.mainProgress = 0;
            unit.runtime.offProgress = 0;
            if (unit.runtime.cast) {
              unit.runtime.reservedMp = Math.max(0, unit.runtime.reservedMp - unit.runtime.cast.action.mpCost);
              unit.runtime.cast = null;
            }
          }
        }
        const effectiveForTarget = unit.runtime.state === 'standing'
          ? Math.max(0, unit.runtime.hp - Math.max(1, startHp - delta.damage))
          : 0;
        if (effectiveForTarget > 0) {
          const healResults = results.filter(result => result.type === 'heal' && result.targetId === unit.config.id);
          const rawTotal = healResults.reduce((sum, result) => sum + result.amount, 0);
          if (rawTotal > 0) healResults.forEach(result => {
            result.effectiveAmount = effectiveForTarget * result.amount / rawTotal;
            const healer = this.getUnit(result.actorId);
            if (healer) healer.runtime.stats.effectiveHealing += result.effectiveAmount;
          });
        }
        const cap = unit.config.maxHp * this.formula.shieldMaxHpMultiplier;
        const shieldResults = results.filter(result => result.type === 'shield' && result.targetId === unit.config.id);
        const rawShieldTotal = shieldResults.reduce((sum, result) => sum + result.amount, 0);
        const effectiveShield = Math.max(0, Math.min(rawShieldTotal, cap - unit.runtime.shield));
        if (rawShieldTotal > 0) shieldResults.forEach(result => {
          result.effectiveAmount = effectiveShield * result.amount / rawShieldTotal;
          const provider = this.getUnit(result.actorId);
          if (provider) provider.runtime.stats.shieldGiven += result.effectiveAmount;
        });
        unit.runtime.shield = clamp(unit.runtime.shield + effectiveShield, 0, cap);
      }

      for (const result of results) this.emitResult(result);
      for (const unit of this.units) {
        if (unit.runtime.state === 'downed' && unit.runtime.dyingHits >= 3) {
          unit.runtime.state = 'dead';
          unit.runtime.shield = 0;
          this.emit({type: 'death', targetId: unit.config.id, message: `${unit.config.name}承受三次濒死打击，已经死亡`});
        } else if (batchSnapshot.get(unit.config.id)?.state === 'standing' && unit.runtime.state === 'downed') {
          this.emit({type: 'downed', targetId: unit.config.id, message: `${unit.config.name}气血降至1，进入倒地`});
        }
      }
    }

    calculateDamage(attacker, defender, action, descriptor, targetMultiplier, eventKey) {
      const probabilities = probabilitySet(attacker, defender, this.formula);
      const hit = {...probabilities.hit, ...rollProbability(probabilities.hit, this.formula, this.seed, `${eventKey}|hit`)};
      const crit = {...probabilities.crit, mode: this.formula.profile, random: null, roll: null, threshold: probabilities.crit.applied, success: false};
      const parry = {...probabilities.parry, mode: this.formula.profile, random: null, roll: null, threshold: probabilities.parry.applied, success: false};
      const protection = this.protectionContext(defender, action.breakLayers);
      const distance = this.distance(attacker, defender);
      const level = levelFactor(probabilities.levelDiff, this.formula);
      const ratios = normalizeRatios(action.externalRatio, action.internalRatio);
      const externalTerm = Math.max(0, attacker.config.externalAttack + action.externalPower)
        / Math.max(0.000001, defender.config.externalDefense + this.formula.externalDefenseConstant);
      const internalTerm = Math.max(0, attacker.config.internalAttack + action.internalPower)
        / Math.max(0.000001, defender.config.internalDefense + this.formula.internalDefenseConstant);
      const moduleValue = this.formula.profile === 'legacy_exact'
        ? externalTerm + internalTerm
        : externalTerm * ratios.external + internalTerm * ratios.internal;
      const levelBase = this.formula.baseDamage + attacker.config.level * this.formula.baseDamagePerLevel;
      const handMultiplier = descriptor.hand === 'off'
        ? Math.min(attacker.config.offhandDamageMultiplier, this.formula.offhandMultiplierMax)
        : 1;
      const variance = varianceRoll(this.formula, this.seed, `${eventKey}|variance`);
      let beforeCrit = levelBase * moduleValue * level.applied * this.formula.fixedDamageMultiplier
        * action.power * handMultiplier * targetMultiplier;
      if (!hit.success) {
        return {
          type: 'damage', actorId: attacker.config.id, targetId: defender.config.id,
          actionId: action.id, actionName: action.name, source: descriptor.source,
          distance, protection, probabilities, hit, crit, parry,
          warnings: [...probabilities.warnings, ...(ratios.warned ? ['内外功比例均为0，已按100%外功处理'] : [])],
          damage: {levelBase, externalTerm, internalTerm, externalRatio: ratios.external, internalRatio: ratios.internal, moduleValue, levelFactorRaw: level.raw, levelFactorApplied: level.applied, fixedMultiplier: this.formula.fixedDamageMultiplier, handMultiplier, actionMultiplier: action.power, targetMultiplier, critMultiplier: 1, parryMultiplier: 1, varianceMultiplier: variance.multiplier, formationMultiplier: protection.multiplier, outgoingMultiplier: attacker.config.outgoingDamageMultiplier, incomingMultiplier: defender.config.incomingDamageMultiplier, beforeShield: 0, shieldAbsorbed: 0, hpDamage: 0, formationPrevented: 0, parryPrevented: 0}
        };
      }
      if (action.canCrit) Object.assign(crit, rollProbability(probabilities.crit, this.formula, this.seed, `${eventKey}|crit`));
      if (action.canParry) Object.assign(parry, rollProbability(probabilities.parry, this.formula, this.seed, `${eventKey}|parry`));
      const critMultiplier = crit.success ? this.formula.critMultiplier : 1;
      const parryMultiplier = parry.success ? this.formula.parryDamageMultiplier : 1;
      const afterCrit = beforeCrit * critMultiplier;
      const afterParry = afterCrit * parryMultiplier;
      const parryPrevented = Math.max(0, afterCrit - afterParry);
      const afterVariance = afterParry * variance.multiplier;
      const afterFormation = afterVariance * protection.multiplier;
      const formationPrevented = Math.max(0, afterVariance - afterFormation);
      let beforeShield = afterFormation * attacker.config.outgoingDamageMultiplier * defender.config.incomingDamageMultiplier;
      if (this.formula.profile === 'legacy_exact') {
        const legacyBeforeVariance = beforeCrit * critMultiplier * parryMultiplier;
        const legacyMinimum = legacyBeforeVariance < 1 ? 1 : legacyBeforeVariance;
        beforeShield = Math.trunc(legacyMinimum * variance.multiplier * protection.multiplier * attacker.config.outgoingDamageMultiplier * defender.config.incomingDamageMultiplier);
      } else {
        beforeShield = Math.max(this.formula.minDamage, Math.round(beforeShield));
      }
      return {
        type: 'damage', actorId: attacker.config.id, targetId: defender.config.id,
        actionId: action.id, actionName: action.name, source: descriptor.source,
        distance, protection, probabilities, hit, crit, parry,
        warnings: [...probabilities.warnings, ...(ratios.warned ? ['内外功比例均为0，已按100%外功处理'] : [])],
        damage: {
          levelBase, externalTerm, internalTerm, externalRatio: ratios.external, internalRatio: ratios.internal,
          moduleValue, levelFactorRaw: level.raw, levelFactorApplied: level.applied,
          fixedMultiplier: this.formula.fixedDamageMultiplier, handMultiplier, actionMultiplier: action.power,
          targetMultiplier, critMultiplier, parryMultiplier, varianceMultiplier: variance.multiplier,
          formationMultiplier: protection.multiplier, outgoingMultiplier: attacker.config.outgoingDamageMultiplier,
          incomingMultiplier: defender.config.incomingDamageMultiplier, beforeShield, shieldAbsorbed: 0, hpDamage: beforeShield,
          formationPrevented, parryPrevented
        }
      };
    }

    emitResult(result) {
      const actor = this.getUnit(result.actorId);
      const target = this.getUnit(result.targetId);
      if (result.type === 'damage') {
        if (!result.hit.success) {
          this.emit({...result, message: `${actor?.config.name || result.actorId}的${result.actionName}被${target?.config.name || result.targetId}闪避（命中${round(result.hit.applied * 100, 2)}%）`});
          return;
        }
        const tags = [result.crit.success ? '会心' : '', result.parry.success ? '招架' : '', result.protection.finalLayers ? `${result.protection.finalLayers}层保护` : ''].filter(Boolean).join('、');
        const suffix = tags ? `（${tags}）` : '';
        this.emit({...result, message: `${actor?.config.name || result.actorId}以${result.actionName}命中${target?.config.name || result.targetId}，造成${round(result.damage.hpDamage, 1)}气血伤害${result.damage.shieldAbsorbed ? `，护盾吸收${round(result.damage.shieldAbsorbed, 1)}` : ''}${suffix}`});
      } else if (result.type === 'heal') {
        this.emit({...result, message: `${actor?.config.name || result.actorId}以${result.actionName}为${target?.config.name || result.targetId}恢复${round(result.effectiveAmount, 1)}气血`});
      } else {
        this.emit({...result, message: `${actor?.config.name || result.actorId}以${result.actionName}为${target?.config.name || result.targetId}提供${round(result.effectiveAmount, 1)}护盾`});
      }
    }

    checkEnd() {
      if (this.status === 'finished') return true;
      // 编队阶段允许策划暂时清空任意一方继续编辑；一旦开战，活跃单位被
      // 移除到0也应和全员倒地一样立即判负，不能留下永远无法结束的空队战斗。
      if (this.status === 'setup') return false;
      const allyDefeated = this.activeUnits('ally').length === 0 || this.standingUnits('ally').length === 0;
      const enemyDefeated = this.activeUnits('enemy').length === 0 || this.standingUnits('enemy').length === 0;
      if (allyDefeated || enemyDefeated) {
        if (allyDefeated && enemyDefeated) this.finish('draw', '双方同时失去战斗能力');
        else if (enemyDefeated) this.finish('ally', '敌方全员失去战斗能力');
        else this.finish('enemy', '我方全员失去战斗能力');
        return true;
      }
      if (this.time >= this.formula.maxDuration) {
        this.finish('draw', `达到最长战斗时间${this.formula.maxDuration}秒`);
        return true;
      }
      if (this.eventCount >= this.formula.maxEvents) {
        this.finish('draw', `达到最大事件数${this.formula.maxEvents}`);
        return true;
      }
      return false;
    }

    finish(winner, reason) {
      this.status = 'finished';
      this.winner = winner;
      this.endReason = reason;
      this.emit({type: 'battle_end', winner, reason, message: winner === 'ally' ? `我方胜利：${reason}` : winner === 'enemy' ? `敌方胜利：${reason}` : `战斗平局：${reason}`});
    }

    advance(seconds, options = {}) {
      if (this.status === 'setup') this.start();
      if (this.status === 'paused' && !options.force) return options.snapshot === false ? null : this.getSnapshot();
      const previousStatus = this.status;
      if (options.force && this.status === 'paused') this.status = 'running';
      let remaining = Math.max(0, finite(seconds));
      const tick = this.formula.tickSeconds;
      while (remaining > 1e-9 && this.status === 'running') {
        const step = Math.min(tick, remaining);
        this.tick(step);
        remaining -= step;
      }
      if (options.force && previousStatus === 'paused' && this.status !== 'finished') this.status = 'paused';
      return options.snapshot === false ? null : this.getSnapshot();
    }

    stepToNextEvent(maxSeconds = 30) {
      const previousStatus = this.status;
      if (this.status === 'setup') this.start();
      const previousCount = this.eventCount;
      if (this.status === 'paused') this.status = 'running';
      let advanced = 0;
      while (this.status === 'running' && this.eventCount === previousCount && advanced < maxSeconds) {
        this.tick(this.formula.tickSeconds);
        advanced += this.formula.tickSeconds;
      }
      if (this.status !== 'finished') this.status = previousStatus === 'setup' ? 'paused' : previousStatus;
      return this.getSnapshot();
    }

    updateFormula(patch = {}) {
      this.formula = normalizeFormula({...this.formula, ...clone(patch)});
      this.scenario.formula = clone(this.formula);
      this.commandLog.push({kind: 'PATCH_RULES', at: this.time, patch: clone(patch)});
      this.emit({type: 'hot_patch', patchType: 'formula', message: '公式参数已在当前时间边界更新，后续结算立即使用新值'});
      return clone(this.formula);
    }

    updateUnit(id, patch = {}) {
      const unit = this.getUnit(id);
      if (!unit) throw new Error('未找到要修改的单位');
      const wasBlocked = unit.config.stunned || unit.config.basicBlocked;
      const wasStunned = unit.config.stunned;
      const next = normalizeUnit({...unit.config, ...clone(patch)}, 0);
      next.id = unit.config.id;
      next.team = unit.config.team;
      next.isSelf = unit.config.isSelf;
      if (next.isSelf) {
        next.name = '自己';
        next.type = 'player';
      }
      const conflict = this.units.find(other => other.config.id !== id && other.config.team === next.team && other.config.position === next.position);
      if (conflict) throw new Error(`${POSITION_LABELS[next.position]}已经被${conflict.config.name}占用`);
      unit.config = next;
      const nowBlocked = next.stunned || next.basicBlocked;
      if (!wasBlocked && nowBlocked) {
        unit.runtime.mainProgress = 0;
        unit.runtime.offProgress = 0;
      }
      if (!wasStunned && next.stunned && unit.runtime.cast) {
        const interruptedCast = unit.runtime.cast;
        const interrupted = interruptedCast.action;
        unit.runtime.reservedMp = Math.max(0, unit.runtime.reservedMp - interrupted.mpCost);
        unit.runtime.cast = null;
        unit.runtime.gcdEnd = Math.max(unit.runtime.gcdEnd, this.time + 2);
        unit.runtime.recoveryEnd = Math.max(unit.runtime.recoveryEnd, this.time + 2);
        this.emit({
          type: 'action_interrupted', actorId: id, actionId: interrupted.id,
          actionName: interrupted.name, executionId: interruptedCast.executionId,
          presetId: interrupted.presetId, presentationId: interrupted.presentationId,
          message: `${next.name}因眩晕中断${interrupted.name}，返还预留内力并进入2秒收招`
        });
      }
      unit.runtime.hp = clamp(unit.runtime.hp, 1, next.maxHp);
      unit.runtime.mp = clamp(unit.runtime.mp, 0, next.maxMp);
      unit.runtime.shield = clamp(unit.runtime.shield, 0, next.maxHp * this.formula.shieldMaxHpMultiplier);
      next.actions.forEach(action => {
        if (!unit.runtime.actionStates[action.id]) unit.runtime.actionStates[action.id] = {readyAt: this.time};
      });
      this.scenario.units = this.units.map(item => clone(item.config));
      this.commandLog.push({kind: 'PATCH_UNIT', at: this.time, unitId: id, patch: clone(patch)});
      this.emit({type: 'hot_patch', patchType: 'unit', actorId: id, message: `${next.name}的策划数值已更新；已开始但未完成的行动会在结算时读取最新战斗属性`});
      return clone(next);
    }

    setRuntime(id, patch = {}) {
      const unit = this.getUnit(id);
      if (!unit) throw new Error('未找到要修改的单位');
      if (patch.state !== undefined && ['standing', 'downed', 'dead', 'escaped'].includes(patch.state)) {
        unit.runtime.state = patch.state;
        if (patch.state === 'standing') unit.runtime.hp = Math.min(unit.config.maxHp, Math.max(2, unit.runtime.hp));
        if (patch.state === 'downed') unit.runtime.hp = 1;
        if (patch.state === 'dead') {
          unit.runtime.hp = 1;
          unit.runtime.shield = 0;
        }
        if (patch.state !== 'standing') {
          unit.runtime.mainProgress = 0;
          unit.runtime.offProgress = 0;
          if (unit.runtime.cast) {
            unit.runtime.reservedMp = Math.max(0, unit.runtime.reservedMp - unit.runtime.cast.action.mpCost);
            unit.runtime.cast = null;
          }
        }
      }
      if (patch.hp !== undefined) {
        unit.runtime.hp = clamp(patch.hp, 1, unit.config.maxHp);
        if (patch.state === undefined) {
          if (unit.runtime.hp <= 1 && unit.runtime.state === 'standing') unit.runtime.state = 'downed';
          else if (unit.runtime.hp > 1 && unit.runtime.state === 'downed') unit.runtime.state = 'standing';
        }
      }
      if (patch.mp !== undefined) unit.runtime.mp = clamp(patch.mp, 0, unit.config.maxMp);
      if (patch.shield !== undefined) unit.runtime.shield = clamp(patch.shield, 0, unit.config.maxHp * this.formula.shieldMaxHpMultiplier);
      if (patch.dyingHits !== undefined) unit.runtime.dyingHits = clamp(Math.round(patch.dyingHits), 0, 3);
      if (unit.runtime.state === 'downed' && unit.runtime.dyingHits >= 3) {
        unit.runtime.state = 'dead';
        unit.runtime.shield = 0;
      }
      this.commandLog.push({kind: 'PATCH_RUNTIME', at: this.time, unitId: id, patch: clone(patch)});
      this.emit({type: 'hot_patch', patchType: 'runtime', actorId: id, message: `${unit.config.name}的本场运行数值已即时修改`});
      this.checkEnd();
      return clone(unit.runtime);
    }

    addUnit(source) {
      const config = normalizeUnit(source, this.units.length);
      if (this.getUnit(config.id)) config.id = uniqueId(config.id, new Set(this.units.map(unit => unit.config.id)));
      if (config.isSelf && this.units.some(unit => unit.config.isSelf)) throw new Error('我方已经存在“自己”单位');
      if (config.isSelf) {
        config.name = '自己';
        config.type = 'player';
      }
      if (this.units.some(unit => unit.config.team === config.team && unit.config.position === config.position)) throw new Error(`${POSITION_LABELS[config.position]}已有单位`);
      if (config.team === 'ally' && !this.scenario.allowAllyOverflow && this.teamUnits('ally').length >= 5) throw new Error('正式我方编队最多5人');
      if (this.teamUnits(config.team).length >= 9) throw new Error('九宫格最多同时容纳9个活跃单位');
      const unit = {config, runtime: createRuntime(config)};
      this.units.push(unit);
      this.scenario.units = this.units.map(item => clone(item.config));
      this.commandLog.push({kind: 'SPAWN_UNIT', at: this.time, unit: clone(config)});
      this.emit({type: 'unit_added', actorId: config.id, message: `${config.name}加入${config.team === 'ally' ? '我方' : '敌方'}${POSITION_LABELS[config.position]}，普攻从0开始计时`});
      return clone(config);
    }

    removeUnit(id) {
      const index = this.units.findIndex(unit => unit.config.id === id);
      if (index < 0) throw new Error('未找到要移除的单位');
      const [unit] = this.units.splice(index, 1);
      this.scenario.units = this.units.map(item => clone(item.config));
      this.commandLog.push({kind: 'REMOVE_UNIT', at: this.time, unitId: id});
      this.emit({type: 'unit_removed', actorId: id, message: `${unit.config.name}已从当前战斗移除`});
      this.checkEnd();
      return clone(unit.config);
    }

    moveUnit(id, position) {
      if (!POSITIONS.includes(position)) throw new Error('阵位无效');
      const unit = this.getUnit(id);
      if (!unit) throw new Error('未找到要移动的单位');
      const other = this.units.find(item => item.config.id !== id && item.config.team === unit.config.team && item.config.position === position);
      const from = unit.config.position;
      if (other) other.config.position = from;
      unit.config.position = position;
      this.scenario.units = this.units.map(item => clone(item.config));
      this.commandLog.push({kind: 'MOVE_UNIT', at: this.time, unitId: id, from, to: position, swappedUnitId: other?.config.id || ''});
      this.emit({type: 'unit_moved', actorId: id, message: `${unit.config.name}移动到${POSITION_LABELS[position]}${other ? `，与${other.config.name}交换位置` : ''}`});
      return clone(unit.config);
    }

    getSummary() {
      const units = this.units.map(unit => ({
        id: unit.config.id,
        name: unit.config.name,
        team: unit.config.team,
        position: unit.config.position,
        state: unit.runtime.state,
        hp: round(unit.runtime.hp),
        maxHp: unit.config.maxHp,
        mp: round(unit.runtime.mp),
        shield: round(unit.runtime.shield),
        dyingHits: unit.runtime.dyingHits,
        ...Object.fromEntries(Object.entries(unit.runtime.stats).map(([key, value]) => [key, round(value)]))
      }));
      const team = teamName => {
        const members = units.filter(unit => unit.team === teamName);
        return {
          hp: round(members.reduce((sum, unit) => sum + unit.hp, 0)),
          maxHp: round(members.reduce((sum, unit) => sum + unit.maxHp, 0)),
          shield: round(members.reduce((sum, unit) => sum + unit.shield, 0)),
          damage: round(members.reduce((sum, unit) => sum + unit.damageDealt, 0)),
          healing: round(members.reduce((sum, unit) => sum + unit.effectiveHealing, 0))
        };
      };
      return {
        status: this.status,
        winner: this.winner,
        endReason: this.endReason,
        duration: round(this.time, 3),
        seed: this.seed,
        eventCount: this.eventCount,
        ally: team('ally'),
        enemy: team('enemy'),
        units
      };
    }

    getSnapshot() {
      return {
        status: this.status,
        time: this.time,
        winner: this.winner,
        endReason: this.endReason,
        seed: this.seed,
        formula: clone(this.formula),
        scenario: clone(this.scenario),
        units: this.units.map(unit => ({config: clone(unit.config), runtime: clone(unit.runtime)})),
        summary: this.getSummary(),
        events: clone(this.events),
        commandLog: clone(this.commandLog)
      };
    }
  }

  function simulateScenario(scenario, options = {}) {
    const engine = new BattleSimulation(scenario, {seed: options.seed || scenario?.seed});
    engine.start();
    // `advance()` 每次都会生成完整快照。批量模拟若按单个 tick 调用，会在
    // 每个 50ms 深拷贝事件日志，样本一多就产生数量级不必要开销。一次推进
    // 到时限仍由内部逐 tick 结算，结果完全相同，但只在结尾生成一次快照。
    if (engine.status === 'running') engine.advance(engine.formula.maxDuration + engine.formula.tickSeconds);
    return {summary: engine.getSummary(), events: options.includeEvents ? clone(engine.events) : undefined};
  }

  function summarizeBatch(results) {
    const count = results.length;
    const durations = results.map(result => result.duration).sort((a, b) => a - b);
    const percentile = p => count ? durations[Math.min(count - 1, Math.max(0, Math.floor((count - 1) * p)))] : 0;
    const wins = {ally: 0, enemy: 0, draw: 0};
    const unitMap = new Map();
    results.forEach(result => {
      wins[result.winner || 'draw'] = (wins[result.winner || 'draw'] || 0) + 1;
      result.units.forEach(unit => {
        const aggregate = unitMap.get(unit.id) || {id: unit.id, name: unit.name, team: unit.team, samples: 0, survived: 0, damage: 0, healing: 0, attacks: 0, hits: 0, crits: 0, parries: 0};
        aggregate.samples += 1;
        if (unit.state === 'standing') aggregate.survived += 1;
        aggregate.damage += unit.damageDealt;
        aggregate.healing += unit.effectiveHealing;
        aggregate.attacks += unit.attacks;
        aggregate.hits += unit.hits;
        aggregate.crits += unit.crits;
        aggregate.parries += unit.parries;
        unitMap.set(unit.id, aggregate);
      });
    });
    return {
      count,
      wins,
      winRates: {
        ally: count ? wins.ally / count : 0,
        enemy: count ? wins.enemy / count : 0,
        draw: count ? wins.draw / count : 0
      },
      duration: {
        average: count ? durations.reduce((sum, value) => sum + value, 0) / count : 0,
        p10: percentile(0.1), p50: percentile(0.5), p90: percentile(0.9)
      },
      units: [...unitMap.values()].map(unit => ({
        ...unit,
        survivalRate: unit.samples ? unit.survived / unit.samples : 0,
        averageDamage: unit.samples ? unit.damage / unit.samples : 0,
        averageHealing: unit.samples ? unit.healing / unit.samples : 0,
        hitRate: unit.attacks ? unit.hits / unit.attacks : 0,
        critRateOnHit: unit.hits ? unit.crits / unit.hits : 0,
        parryRateOnHit: unit.hits ? unit.parries / unit.hits : 0
      }))
    };
  }

  return {
    SCHEMA_VERSION,
    ROWS,
    COLS,
    POSITIONS,
    POSITION_LABELS,
    POSITION_PRIORITY,
    formationDisplayRows,
    formationDisplayPositions,
    WEAPON_PRESETS,
    WEAPON_TYPE_LABELS,
    WEAPON_LIBRARY,
    MARTIAL_TYPE_LABELS,
    MARTIAL_ROOT_LABELS,
    MARTIAL_LIBRARY,
    ALLY_UNIT_NAME_PRESETS,
    ENEMY_UNIT_NAME_PRESETS,
    DEFAULT_FORMULA,
    DEFAULT_ACTION,
    clone,
    clamp,
    pickUniqueUnitNamePreset,
    normalizeRatios,
    normalizeAction,
    actionFromMartialPreset,
    martialPresetMatchesAction,
    normalizeUnit,
    normalizeFormula,
    normalizeScenario,
    defaultUnit,
    defaultScenario,
    probabilitySet,
    levelFactor,
    estimateWeaponDps,
    randomFromKey,
    BattleSimulation,
    simulateScenario,
    summarizeBatch
  };
});
