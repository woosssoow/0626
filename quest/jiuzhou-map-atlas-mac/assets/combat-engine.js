(function (root, factory) {
  const Equipment = typeof module === 'object' && module.exports
    ? require('./combat-equipment')
    : (root && root.MudCombatEquipment) || null;
  const MartialCore = typeof module === 'object' && module.exports
    ? require('./martial-core')
    : (root && root.MudMartialCore) || null;
  const api = factory(Equipment, MartialCore);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.MudCombatEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (Equipment, MartialCore) {
  'use strict';

  function buildUnitNamePresets(weaponType, names) {
    return names.map(name => Object.freeze({name, weaponType}));
  }

  const SCHEMA_VERSION = 1;
  const MAX_PRESENTATION_MS = 1200000;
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
    spear: {name: '枪', interval: 2.8, range: 2, breakLayers: 1},
    whip: {name: '鞭', interval: 2.8, range: 3, breakLayers: 1},
    dart: {name: '暗器', interval: 2.2, range: 5, breakLayers: 1}
  };
  const WEAPON_TYPE_LABELS = Object.freeze(Object.fromEntries(
    Object.entries(WEAPON_PRESETS).map(([key, value]) => [key, value.name])
  ));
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
    ...buildUnitNamePresets('spear', [
      '青衣枪客', '长枪侠士', '护院枪师', '行脚枪客', '白衣枪手',
      '河洛枪客', '银枪武师', '布衣枪客', '铁枪镖师', '红缨枪手'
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
    ...buildUnitNamePresets('spear', [
      '持枪山匪', '拦路枪匪', '山寨枪手', '长枪悍匪', '黑衣枪客',
      '绿林枪手', '红缨枪匪', '铁枪恶徒', '蒙面枪手', '护寨枪徒'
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
    fist: '拳脚', sword: '剑法', blade: '刀法', staff: '棍法', spear: '枪法', whip: '鞭法', dart: '暗器',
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
    return team === 'enemy' ? [...ROWS] : [...ROWS].reverse();
  }

  function formationDisplayPositions(team) {
    const depth = formationDisplayRows(team);
    return COLS.flatMap(col => depth.map(row => `${row}_${col}`));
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
    // Old off/both metadata cannot create a second attack source. Skills use
    // the current primary weapon, or none, under the single-action model.
    merged.weaponUsage = merged.weaponUsage === 'none' ? 'none' : 'main';
    merged.name = String(merged.name || `招式${index + 1}`);
    if (action.moveKey) merged.moveKey = String(action.moveKey);
    merged.enabled = merged.enabled !== false;
    merged.auto = merged.auto !== false;
    merged.priority = finite(merged.priority, 10);
    merged.kind = ['damage', 'heal', 'shield', 'utility'].includes(merged.kind) ? merged.kind : 'damage';
    merged.releaseType = merged.releaseType === 'cast' ? 'cast' : 'instant';
    merged.triggerMode = ['on_bar', 'immediate'].includes(action.triggerMode) ? action.triggerMode : '';
    merged.barRelation = ['basic_then_skill', 'skill_then_basic', 'replace_basic', 'enhance_basic'].includes(action.barRelation) ? action.barRelation : 'replace_basic';
    merged.immediateBarAction = action.immediateBarAction === 'reset' ? 'reset' : 'keep';
    merged.useGcd = action.useGcd !== false;
    merged.mpCostMode = action.mpCostMode === 'percent_max' ? 'percent_max' : 'flat';
    merged.martialLevel = Math.max(1, Math.round(finite(action.martialLevel, 1)));
    merged.sectId = String(action.sectId || 'none');
    merged.sectMultiplier = clamp(finite(action.sectMultiplier, 1), 0.1, 2);
    merged.distanceSource = ['weapon', 'custom', 'ignore'].includes(action.distanceSource) ? action.distanceSource : '';
    merged.faction = ['enemy', 'ally', 'self', 'downed_ally'].includes(action.faction) ? action.faction : '';
    merged.ignoreProtection = Boolean(action.ignoreProtection);
    merged.pierceShield = Boolean(action.pierceShield);
    merged.interrupt = Boolean(action.interrupt);
    merged.threatMultiplier = clamp(finite(action.threatMultiplier, 1), 0, 5);
    merged.segments = Array.isArray(action.segments) && action.segments.length
      ? action.segments.slice(0, 8).map(seg => {
        const markerId = String(seg?.markerId || '');
        return {
          powerRatio: Math.max(0.05, finite(seg?.powerRatio, 1)),
          label: String(seg?.label || ''),
          ...(markerId ? {markerId} : {})
        };
      })
      : null;
    merged.statusApplications = Array.isArray(action.statusApplications)
      ? action.statusApplications.filter(a => a && a.buffId).map(a => ({
        buffId: String(a.buffId),
        target: ['target', 'self', 'allies'].includes(a.target) ? a.target : 'target',
        chance: clamp(finite(a.chance, 1), 0, 1),
        stacks: Math.max(1, Math.round(finite(a.stacks, 1))),
        durationOverride: Math.max(0, finite(a.durationOverride, 0)),
        requireHit: a.requireHit !== false
      }))
      : [];
    merged.markSynergy = action.markSynergy && typeof action.markSynergy === 'object' ? clone(action.markSynergy) : null;
    merged.dispel = action.dispel && typeof action.dispel === 'object' ? clone(action.dispel) : null;
    merged.presentationMode = ['paperdoll', 'svg', 'paperdoll_plus_svg'].includes(action.presentationMode) ? action.presentationMode : 'svg';
    merged.paperdollBinding = action.paperdollBinding && typeof action.paperdollBinding === 'object' ? clone(action.paperdollBinding) : null;
    merged.combatText = String(action.combatText || '');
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
    const weaponKey = hand.weaponType && WEAPON_PRESETS[hand.weaponType] ? hand.weaponType : (defaults.weaponType || 'fist');
    const preset = WEAPON_PRESETS[weaponKey];
    return {
      enabled: hand.enabled !== false,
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
      targetCount: clamp(Math.round(finite(hand.targetCount, 1)), 1, 9),
      secondaryMultiplier: nonNegative(hand.secondaryMultiplier, 0.7),
      canCrit: hand.canCrit !== false,
      canParry: hand.canParry !== false,
      ...(hand.sourceItemId ? {sourceItemId: String(hand.sourceItemId)} : {}),
      ...(hand.weaponCategory ? {weaponCategory: String(hand.weaponCategory)} : {}),
      ...(hand.handType ? {handType: String(hand.handType)} : {}),
      ...(hand.hasOverride ? {hasOverride: true} : {}),
      ...(hand.attackSegments && Equipment?.normalizeAttackSegments
        ? {attackSegments: Equipment.normalizeAttackSegments(hand.attackSegments)}
        : {})
    };
  }

  function normalizeEquippedMap(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const keys = Equipment?.ROLE_SLOT_KEYS || ['mainWeapon', 'offWeapon', 'head', 'chest', 'inner', 'wrists', 'waist', 'legs', 'feet', 'bracelet', 'necklace', 'ring1', 'ring2'];
    const out = {};
    for (const key of keys) {
      const value = String(src[key] || '');
      if (value) out[key] = value;
    }
    return out;
  }

  function normalizeEquippedInstancesMap(raw, equipped) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const out = {};
    for (const [slot, itemId] of Object.entries(equipped || {})) {
      const inst = src[slot];
      if (inst && typeof inst === 'object' && (inst.templateId === itemId || inst.id === itemId)) {
        out[slot] = clone(inst);
      }
    }
    return out;
  }

  function effectiveConfig(unit) {
    return unit?.effective || unit?.config || {};
  }

  function normalizeUnit(unit = {}, index = 0) {
    const maxHp = Math.max(1, nonNegative(unit.maxHp, 600));
    const maxMp = Math.max(0, nonNegative(unit.maxMp, 200));
    const team = unit.team === 'enemy' ? 'enemy' : 'ally';
    const isSelf = team === 'ally' && unit.isSelf === true;
    const defaultPosition = team === 'ally' ? 'front_center' : 'front_center';
    const rawSegments = Array.isArray(unit.basicSegments) && unit.basicSegments.length
      ? unit.basicSegments.slice(0, 8) : [{power: 1, markerId: ''}];
    const paperdoll = unit.paperdoll && typeof unit.paperdoll === 'object' ? unit.paperdoll : {};
    const result = {
      id: String(unit.id || `${team}_${index + 1}`),
      name: String(unit.name || (team === 'ally' ? `我方单位${index + 1}` : `敌方单位${index + 1}`)),
      team,
      isSelf,
      position: POSITIONS.includes(unit.position) ? unit.position : defaultPosition,
      type: unit.type === 'player' ? 'player' : 'npc',
      level: clamp(Math.round(finite(unit.level, 10)), 1, 999),
      nativeStats: Equipment?.normalizeNativeStats
        ? Equipment.normalizeNativeStats(unit.nativeStats)
        : {force: 20, qi: 20, bone: 20, dex: 20},
      equipped: normalizeEquippedMap(unit.equipped),
      equippedInstances: normalizeEquippedInstancesMap(unit.equippedInstances, normalizeEquippedMap(unit.equipped)),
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
      mainHand: makeHand(unit.mainHand, {weaponType: 'fist'}),
      offHand: makeHand({...unit.offHand, enabled: unit.offHand?.enabled === true}, {weaponType: 'fist'}),
      basicAttackOverride: Equipment?.normalizeBasicAttackOverride
        ? Equipment.normalizeBasicAttackOverride(unit.basicAttackOverride)
        : null,
      basicSegments: rawSegments.map(segment => ({
        power: nonNegative(segment?.power, 1),
        markerId: String(segment?.markerId || ''),
        ...(segment?.clipId ? {clipId: String(segment.clipId)} : {})
      })),
      paperdoll: Object.fromEntries(['stance', 'attack', 'attackMode', 'attackStartup', 'attackRecovery',
        'hit', 'hitHead', 'hitTorso', 'hitLower',
        'dodge', 'dodgeHead', 'dodgeTorso', 'dodgeLower',
        'parry', 'parryHead', 'parryTorso', 'parryLower',
        'downed', 'dead', 'controlled']
        .map(key => [key, key === 'attackMode'
          ? (paperdoll.attackMode === 'composed' ? 'composed' : paperdoll.attackMode === 'full' ? 'full' : '')
          : String(key === 'hit' || key === 'dodge' || key === 'parry'
            ? ''
            : key === 'hitTorso' ? paperdoll.hitTorso || paperdoll.hit || ''
              : key === 'dodgeTorso' ? paperdoll.dodgeTorso || paperdoll.dodge || ''
                : key === 'parryTorso' ? paperdoll.parryTorso || paperdoll.parry || ''
                  : paperdoll[key] || '')])),
      actions: Array.isArray(unit.actions) ? unit.actions.map(normalizeAction) : [],
      sectId: String(unit.sectId || 'none'),
      martialDriven: Boolean(unit.martialDriven),
      martialBuildId: String(unit.martialBuildId || ''),
      martialLoadout: MartialCore?.normalizeUnitMartialLoadout
        ? MartialCore.normalizeUnitMartialLoadout(unit.martialLoadout)
        : {
          exiled: Boolean(unit.martialLoadout?.exiled),
          slots: {
            routine: {martialArtId: '', level: 100},
            internal: {martialArtId: '', level: 100},
            lightness: {martialArtId: '', level: 100},
            special: {martialArtId: '', level: 100}
          },
          moveOverrides: {}
        },
      passiveAuraBuffs: Array.isArray(unit.passiveAuraBuffs) ? clone(unit.passiveAuraBuffs) : []
    };
    return result;
  }

  function normalizeFormula(formula = {}) {
    const result = {...DEFAULT_FORMULA, ...clone(formula)};
    delete result.offhandMultiplierMax;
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
    const weaponType = WEAPON_PRESETS[options.weaponType] ? options.weaponType : 'fist';
    const weaponBase = WEAPON_PRESETS[weaponType];
    const namePreset = pickUniqueUnitNamePreset(isAlly ? 'ally' : 'enemy', options.usedNames, {
      weaponType,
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
      mainHand: {weaponType, name: weaponBase.name, interval: weaponBase.interval, range: weaponBase.range},
      offHand: {enabled: false, weaponType: 'fist', name: '拳脚'},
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
    const aStat = effectiveConfig(attacker);
    const dStat = effectiveConfig(defender);
    const levelDiff = attacker.config.level - defender.config.level;
    const hitRaw = ratioWithGuard(aStat.hit, dStat.dodge, warnings, '命中/闪避')
      * (1 + levelDiff * formula.hitLevelRate) + formula.hitOffset;
    const critRaw = ratioWithGuard(aStat.crit, dStat.antiCrit, warnings, '会心/御心')
      * (1 + levelDiff * formula.critLevelRate) - formula.critOffset;
    const parryRaw = ratioWithGuard(dStat.parry, aStat.hit, warnings, '招架/命中')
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
      // Keep the legacy profile's integer-roll semantics without introducing
      // an extra 101st outcome.  A probability of 0% must never succeed and
      // 60% must succeed on exactly 60 of the 100 equally likely outcomes.
      const roll = Math.floor(random * 100);
      const threshold = Math.trunc(probability.applied * 100);
      return {mode: 'legacy_integer', random, roll, threshold, success: roll < threshold};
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
    const parryChance = hand.canParry ? probabilities.parry.applied : 0;
    const expectedParryMultiplier = 1 + parryChance * (formula.parryDamageMultiplier - 1);
    const meanVariance = (formula.varianceMin + formula.varianceMax) / 2;
    const rawOnHit = levelBase * moduleValue * level.applied * formula.fixedDamageMultiplier
      * hand.power * expectedParryMultiplier * meanVariance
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
      cast: null,
      skillSequence: 0,
      gcdEnd: 0,
      recoveryEnd: 0,
      actionStates,
      actionOrdinal: 0,
      lastTargetId: '',
      lastMainTargetId: '',
      lastSkillTargetId: '',
      queuedBarActionId: '',
      statuses: [],
      statusSeq: 0,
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

    resolveItemStoreData() {
      if (this.options.itemStoreData) return this.options.itemStoreData;
      try { return globalThis.__mudItemStore?.peek?.() || globalThis.__mudItemStore?.get?.() || null; } catch (_) { return null; }
    }

    resolveGrowthParams() {
      if (this.options.growthParams) return this.options.growthParams;
      try { return (globalThis.__mudFormulaStore?.peek?.() || globalThis.__mudFormulaStore?.get?.())?.params || null; } catch (_) { return null; }
    }

    resolveMartialSystemData() {
      if (this.options.martialSystem) return this.options.martialSystem;
      if (this.scenario?.martialSystem) return this.scenario.martialSystem;
      try { return globalThis.__mudMartialStore?.peek?.() || globalThis.__mudMartialStore?.get?.() || null; } catch (_) { return null; }
    }

    refreshUnitEffective(unit, {syncFullResources = false, itemStoreData = undefined, growthParams = undefined, martialSystem = undefined} = {}) {
      if (!unit) return null;
      const prevMaxHp = unit.effective?.maxHp ?? unit.config.maxHp;
      const prevMaxMp = unit.effective?.maxMp ?? unit.config.maxMp;
      const resolvedItemStore = itemStoreData !== undefined ? itemStoreData : this.resolveItemStoreData();
      const resolvedGrowthParams = growthParams !== undefined ? growthParams : this.resolveGrowthParams();
      const resolvedMartialSystem = martialSystem !== undefined ? martialSystem : this.resolveMartialSystemData();
      const summary = Equipment?.computeUnitEffectiveStats
        ? Equipment.computeUnitEffectiveStats(unit.config, resolvedItemStore, resolvedGrowthParams)
        : null;
      unit.equipmentSummary = summary;
      // 存在物品库数据源时，主/副武器严格以 13 槽穿戴为准（不保留老预设残留），空槽退回拳脚；再叠加可选高级临时覆盖。
      if (resolvedItemStore && summary && Equipment?.handPatchFromEquippedWeapon && Equipment?.bareFistHand) {
        const mainItem = summary.equippedBySlot?.mainWeapon || null;
        const offItem = Equipment.isTwoHandedWeapon(mainItem) ? null : (summary.equippedBySlot?.offWeapon || null);
        const baseMain = mainItem ? makeHand(Equipment.handPatchFromEquippedWeapon(mainItem), {weaponType: 'fist'}) : makeHand(Equipment.bareFistHand(), {weaponType: 'fist'});
        const baseOff = offItem
          ? makeHand(Equipment.handPatchFromEquippedWeapon(offItem), {weaponType: 'fist'})
          : makeHand({enabled: false, weaponType: 'fist', name: '拳脚'}, {weaponType: 'fist'});
        unit.baseMainHand = clone(baseMain);
        unit.baseOffHand = clone(baseOff);
        const override = Equipment.normalizeBasicAttackOverride?.(unit.config.basicAttackOverride) || null;
        if (mainItem) {
          unit.config.mainHand = override ? makeHand(Equipment.applyBasicAttackOverride(baseMain, override), {weaponType: baseMain.weaponType}) : baseMain;
          unit.config.offHand = baseOff;
        } else if (offItem) {
          unit.config.mainHand = baseMain;
          unit.config.offHand = override ? makeHand(Equipment.applyBasicAttackOverride(baseOff, override), {weaponType: baseOff.weaponType}) : baseOff;
        } else {
          unit.config.mainHand = override ? makeHand(Equipment.applyBasicAttackOverride(baseMain, override), {weaponType: 'fist'}) : baseMain;
          unit.config.offHand = baseOff;
        }
      }
      // 四槽位武学激发实时推导：只要单位激发了任意武学，按正式公式自动推导 11 项衍生数值（含被动+装备）、常驻光环与已解锁招式
      const canResolveMartial = Boolean(MartialCore?.deriveUnitMartialLoadout && resolvedMartialSystem);
      const hasExcited = canResolveMartial && Boolean(MartialCore.hasExcitedMartialLoadout?.(unit.config.martialLoadout));
      const martialSummary = hasExcited
        ? MartialCore.deriveUnitMartialLoadout({
          martialSystem: resolvedMartialSystem,
          unitConfig: unit.config,
          equipmentSummary: summary,
          formulaParams: resolvedGrowthParams || {},
          disarmed: this.unitHasControl(unit, 'disarm')
        })
        : null;
      unit.martialSummary = martialSummary;
      if (martialSummary) {
        unit.config.martialDriven = true;
        unit.config.actions = martialSummary.actions.map(normalizeAction);
        unit.config.passiveAuraBuffs = clone(martialSummary.passiveAuraBuffIds);
        if (unit.runtime?.actionStates) {
          unit.config.actions.forEach(action => {
            if (!unit.runtime.actionStates[action.id]) unit.runtime.actionStates[action.id] = {readyAt: this.time};
          });
        }
      } else if (canResolveMartial && unit.config.martialDriven && !hasExcited && !unit.config.martialBuildId) {
        unit.config.martialDriven = false;
        unit.config.actions = [];
        unit.config.passiveAuraBuffs = [];
      }
      const computedEffective = martialSummary
        ? {...martialSummary.finalEffective}
        : summary ? {...summary.final} : {
          maxHp: unit.config.maxHp, maxMp: unit.config.maxMp,
          externalAttack: unit.config.externalAttack, internalAttack: unit.config.internalAttack,
          externalDefense: unit.config.externalDefense, internalDefense: unit.config.internalDefense,
          hit: unit.config.hit, dodge: unit.config.dodge, crit: unit.config.crit,
          antiCrit: unit.config.antiCrit, parry: unit.config.parry,
          attackSpeedBonus: unit.config.attackSpeedBonus,
          energyReturnChanceBonus: unit.config.energyReturnChanceBonus,
          energyReturnRatioBonus: unit.config.energyReturnRatioBonus,
          outgoingDamageMultiplier: unit.config.outgoingDamageMultiplier,
          incomingDamageMultiplier: unit.config.incomingDamageMultiplier,
          outgoingHealingMultiplier: unit.config.outgoingHealingMultiplier,
          incomingHealingMultiplier: unit.config.incomingHealingMultiplier
        };
      unit.baseEffective = {...computedEffective};
      unit.effective = this.computeStatusAdjustedEffective(unit, computedEffective);
      if (unit.runtime) {
        const nextMaxHp = unit.effective.maxHp;
        const nextMaxMp = unit.effective.maxMp;
        if (syncFullResources || (this.time === 0 && this.status === 'setup')) {
          unit.runtime.hp = nextMaxHp;
          unit.runtime.mp = nextMaxMp;
        } else {
          if (unit.runtime.state === 'standing' && Math.abs(unit.runtime.hp - prevMaxHp) < 0.001 && nextMaxHp > prevMaxHp) {
            unit.runtime.hp = nextMaxHp;
          } else {
            unit.runtime.hp = clamp(unit.runtime.hp, 1, nextMaxHp);
          }
          if (Math.abs(unit.runtime.mp - prevMaxMp) < 0.001 && nextMaxMp > prevMaxMp) {
            unit.runtime.mp = nextMaxMp;
          } else {
            unit.runtime.mp = clamp(unit.runtime.mp, 0, nextMaxMp);
          }
        }
        unit.runtime.shield = clamp(unit.runtime.shield, 0, nextMaxHp * this.formula.shieldMaxHpMultiplier);
      }
      return unit.effective;
    }

    refreshAllUnitEquipment(options = {}) {
      const itemStoreData = options.itemStoreData !== undefined ? options.itemStoreData : this.resolveItemStoreData();
      const growthParams = options.growthParams !== undefined ? options.growthParams : this.resolveGrowthParams();
      const martialSystem = options.martialSystem !== undefined ? options.martialSystem : this.resolveMartialSystemData();
      for (const unit of this.units) this.refreshUnitEffective(unit, {...options, itemStoreData, growthParams, martialSystem});
      if (this.scenario && Array.isArray(this.units)) {
        this.scenario.units = this.units.map(item => clone(item.config));
      }
    }

    loadScenario(scenario, seed) {
      this.scenario = normalizeScenario(scenario);
      this.formula = normalizeFormula(this.scenario.formula);
      this.seed = String(seed || this.scenario.seed);
      this.time = 0;
      this.status = 'setup';
      const itemStoreData = this.resolveItemStoreData();
      const growthParams = this.resolveGrowthParams();
      this.units = this.scenario.units.map(config => {
        const unit = {config: clone(config), runtime: createRuntime(config)};
        this.refreshUnitEffective(unit, {syncFullResources: true, itemStoreData, growthParams});
        return unit;
      });
      this.winner = '';
      this.endReason = '';
      this.eventCount = 0;
      this.events = [];
      this.commandLog = [];
      this.summaryCache = null;
      this.pendingActions = [];
      this.currentAction = null;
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
      return this.activeUnits(team).filter(unit => unit.runtime.state === 'standing'
        && (unit.runtime.hp > 1 || this.currentAction?.pendingDowned.has(unit.config.id)));
    }

    resolveBuffCatalog() {
      if (Array.isArray(this.options.buffCatalog)) return this.options.buffCatalog;
      if (this.options.buffCatalog && Array.isArray(this.options.buffCatalog.buffs)) return this.options.buffCatalog.buffs;
      if (Array.isArray(this.scenario?.buffDefs)) return this.scenario.buffDefs;
      try {
        const stored = globalThis.__mudBuffStore?.peek?.() || globalThis.__mudBuffStore?.get?.();
        if (stored && Array.isArray(stored.buffs)) return stored.buffs;
      } catch (_) {}
      try {
        const core = globalThis.MudBuffCore || (typeof require === 'function' ? require('./buff-core') : null);
        if (core?.createStarterBuffDefs) return core.createStarterBuffDefs();
      } catch (_) {}
      return [];
    }

    resolveBuffDef(buffId) {
      if (!buffId) return null;
      const list = this.resolveBuffCatalog();
      return list.find(item => item && item.id === buffId) || null;
    }

    unitHasControl(unit, controlKind) {
      const statuses = unit?.runtime?.statuses;
      if (!Array.isArray(statuses) || !statuses.length) return false;
      return statuses.some(inst => Array.isArray(inst.effects) && inst.effects.some(e => e.type === 'control' && e.controlKind === controlKind));
    }

    unitIsImmuneToStatus(unit, buffDef) {
      const statuses = unit?.runtime?.statuses;
      if (!Array.isArray(statuses) || !statuses.length || !buffDef) return false;
      const tags = Array.isArray(buffDef.tags) ? buffDef.tags : [];
      const ctrlKinds = (buffDef.effects || []).filter(e => e.type === 'control').map(e => e.controlKind);
      for (const inst of statuses) {
        for (const eff of (inst.effects || [])) {
          if (eff.type !== 'immune') continue;
          if (eff.immuneTarget === 'all') return true;
          if (eff.immuneTarget === 'debuff' && buffDef.polarity === 'debuff') return true;
          if (eff.immuneTarget === 'poison' && (tags.includes('poison') || buffDef.dispelCategory === 'poison')) return true;
          if (eff.immuneTarget === 'bleed' && (tags.includes('bleed') || buffDef.dispelCategory === 'bleed')) return true;
          if (eff.immuneTarget === 'control' && ctrlKinds.length) {
            if (!Array.isArray(eff.controlKinds) || !eff.controlKinds.length) return true;
            if (ctrlKinds.some(k => eff.controlKinds.includes(k))) return true;
          }
        }
      }
      return false;
    }

    computeStatusAdjustedEffective(unit, baseEff) {
      const base = {...(baseEff || unit.baseEffective || unit.config)};
      const statuses = unit?.runtime?.statuses;
      if (!Array.isArray(statuses) || !statuses.length) return base;
      const derivedKeys = ['externalAttack', 'internalAttack', 'externalDefense', 'internalDefense', 'maxHp', 'maxMp', 'hit', 'dodge', 'crit', 'antiCrit', 'parry'];
      const flatDelta = {};
      const pctDelta = {};
      let outDmgDelta = 0;
      let inDmgDelta = 0;
      let atkSpdDelta = 0;
      let retChanceDelta = 0;
      let retRatioDelta = 0;
      let outHealDelta = 0;
      let inHealDelta = 0;
      let ctrlDurDelta = 0;
      let ctrlResDelta = 0;
      for (const inst of statuses) {
        const stacks = Math.max(1, Math.round(finite(inst.stacks, 1)));
        const mult = clamp(finite(inst.strengthMultiplier, 1), 0.1, 2);
        for (const eff of (inst.effects || [])) {
          const s = eff.scaleWithStacks === false ? 1 : stacks;
          if (eff.type === 'attr_mod') {
            const v = finite(eff.value, 0) * s * mult;
            if (eff.mode === 'percent') pctDelta[eff.target] = (pctDelta[eff.target] || 0) + v;
            else flatDelta[eff.target] = (flatDelta[eff.target] || 0) + v;
          } else if (eff.type === 'combat_mod') {
            const v = finite(eff.value, 0) * s * mult;
            if (eff.target === 'attackSpeedBonus') atkSpdDelta += v;
            else if (eff.target === 'energyReturnChanceBonus') retChanceDelta += v;
            else if (eff.target === 'energyReturnRatioBonus') retRatioDelta += v;
            else if (eff.target === 'outgoingHealingBonus') outHealDelta += v;
            else if (eff.target === 'incomingHealingBonus') inHealDelta += v;
            else if (eff.target === 'controlDurationBonus') ctrlDurDelta += v;
            else if (eff.target === 'controlResistBonus') ctrlResDelta += v;
          } else if (eff.type === 'damage_mod') {
            const v = finite(eff.value, 0) * s * mult;
            if (eff.mode === 'outgoing_damage') outDmgDelta += v;
            else inDmgDelta += v;
          }
        }
      }
      for (const key of derivedKeys) {
        const cur = nonNegative(base[key], 0);
        base[key] = Math.max(1, Math.round((cur + (flatDelta[key] || 0)) * Math.max(0.1, 1 + (pctDelta[key] || 0))));
      }
      base.attackSpeedBonus = Math.max(-0.85, finite(base.attackSpeedBonus, 0) + atkSpdDelta);
      base.energyReturnChanceBonus = finite(base.energyReturnChanceBonus, 0) + retChanceDelta;
      base.energyReturnRatioBonus = finite(base.energyReturnRatioBonus, 0) + retRatioDelta;
      base.outgoingDamageMultiplier = Math.max(0.1, nonNegative(base.outgoingDamageMultiplier, 1) * Math.max(0.1, 1 + outDmgDelta));
      base.incomingDamageMultiplier = Math.max(0.1, nonNegative(base.incomingDamageMultiplier, 1) * Math.max(0.1, 1 + inDmgDelta));
      base.outgoingHealingMultiplier = Math.max(0.1, nonNegative(base.outgoingHealingMultiplier, 1) + outHealDelta);
      base.incomingHealingMultiplier = Math.max(0.1, nonNegative(base.incomingHealingMultiplier, 1) + inHealDelta);
      base.controlDurationBonus = ctrlDurDelta;
      base.controlResistBonus = ctrlResDelta;
      return base;
    }

    refreshUnitStatusDerived(unit) {
      if (!unit) return;
      unit.effective = this.computeStatusAdjustedEffective(unit, unit.baseEffective);
      if (unit.runtime) {
        unit.runtime.hp = clamp(unit.runtime.hp, 1, unit.effective.maxHp);
        unit.runtime.mp = clamp(unit.runtime.mp, 0, unit.effective.maxMp);
        unit.runtime.shield = clamp(unit.runtime.shield, 0, unit.effective.maxHp * this.formula.shieldMaxHpMultiplier);
      }
    }

    applyStatus(source, target, appSpec = {}, eventKey = '') {
      if (!target || target.runtime.state === 'dead' || target.runtime.state === 'escaped') return null;
      const buffDef = this.resolveBuffDef(appSpec.buffId);
      if (!buffDef) return null;
      if (this.unitIsImmuneToStatus(target, buffDef)) {
        this.emit({type: 'status_immune', actorId: source?.config.id || '', targetId: target.config.id, buffId: buffDef.id, buffName: buffDef.name,
          message: `${target.config.name}免疫了【${buffDef.name}】`});
        return null;
      }
      const sectMultiplier = clamp(finite(appSpec.sectMultiplier, 1), 0.1, 2);
      let BuffCore = globalThis.MudBuffCore;
      if (!BuffCore && typeof require === 'function') {
        try { BuffCore = require('./buff-core'); } catch (_) {}
      }
      const scaling = BuffCore?.resolveStatusApplicationScaling
        ? BuffCore.resolveStatusApplicationScaling(buffDef, {
          sectMultiplier,
          chance: appSpec.chance ?? 1,
          durationOverride: appSpec.durationOverride || 0
        })
        : { pureControl: false, chance: clamp(finite(appSpec.chance, 1), 0, 1), duration: Math.max(0, finite(appSpec.durationOverride > 0 ? appSpec.durationOverride : buffDef.duration, 0)), strengthMultiplier: sectMultiplier };

      if (scaling.chance < 1) {
        const roll = randomFromKey(this.seed, `${eventKey || this.time}|status|${buffDef.id}|${target.config.id}`);
        if (roll >= scaling.chance) return null;
      }

      const isControl = Array.isArray(buffDef.effects) && buffDef.effects.some(e => e.type === 'control');
      const ctrlBlock = isControl ? buffDef.effects.find(e => e.type === 'control') : null;
      const protMult = appSpec.protectionMultiplier !== undefined ? nonNegative(appSpec.protectionMultiplier, 1) : 1;
      let effectiveDuration = buffDef.durationType === 'timed' ? scaling.duration : Infinity;
      if (isControl && Number.isFinite(effectiveDuration)) {
        const srcDurBonus = finite(effectiveConfig(source).controlDurationBonus, 0);
        const tgtResist = clamp(finite(effectiveConfig(target).controlResistBonus, 0), -0.5, 0.85);
        effectiveDuration = round(effectiveDuration * Math.max(0.1, 1 + srcDurBonus) * Math.max(0.1, 1 - tgtResist) * protMult, 3);
        if (effectiveDuration <= 0) return null;
      }

      const sourceId = source?.config.id || 'system';
      const sourceEff = source ? effectiveConfig(source) : {externalAttack: 100, internalAttack: 100, crit: 0};
      const addStacks = Math.max(1, Math.round(finite(appSpec.stacks, buffDef.stacksPerApply || 1)));
      const statuses = target.runtime.statuses;

      // 互斥组检查
      if (buffDef.mutexGroup) {
        const mutexExisting = statuses.find(s => s.mutexGroup === buffDef.mutexGroup && s.buffId !== buffDef.id);
        if (mutexExisting) {
          if (finite(buffDef.strength, 1) < finite(mutexExisting.strength, 1)) return null;
          const idx = statuses.indexOf(mutexExisting);
          if (idx >= 0) statuses.splice(idx, 1);
        }
      }

      let existing = null;
      if (isControl && ctrlBlock) {
        existing = statuses.find(s => s.controlGroup && s.controlGroup === ctrlBlock.controlGroup) || null;
      } else if (buffDef.instanceScope === 'global_unique') {
        existing = statuses.find(s => s.buffId === buffDef.id) || null;
      } else if (buffDef.instanceScope === 'per_source') {
        existing = statuses.find(s => s.buffId === buffDef.id && s.sourceId === sourceId) || null;
      }

      const snapshotData = {
        martialLevel: Math.max(1, Math.round(finite(appSpec.martialLevel, source?.config.level || 1))),
        sourceExternalAttack: nonNegative(sourceEff.externalAttack, 0),
        sourceInternalAttack: nonNegative(sourceEff.internalAttack, 0),
        sourceCrit: nonNegative(sourceEff.crit, 0),
        sourceLevel: Math.max(1, Math.round(finite(source?.config.level, 1))),
        protectionMultiplier: protMult
      };

      let inst = null;
      if (existing) {
        if (isControl && Number.isFinite(effectiveDuration)) {
          // docs/12 §9.2：重复控制增加本次有效时长 50%，上限为最高完整有效时长的 2 倍
          existing.controlBaseDuration = Math.max(existing.controlBaseDuration || effectiveDuration, effectiveDuration);
          const curRem = Math.max(0, existing.expiresAt - this.time);
          const nextRem = Math.min(curRem + effectiveDuration * 0.5, existing.controlBaseDuration * 2);
          existing.expiresAt = round(this.time + nextRem, 3);
          inst = existing;
        } else if (buffDef.reapplyRule === 'keep') {
          return existing;
        } else if (buffDef.reapplyRule === 'replace') {
          const idx = statuses.indexOf(existing);
          if (idx >= 0) statuses.splice(idx, 1);
          existing = null;
        } else {
          if (buffDef.reapplyRule === 'stack_refresh') {
            existing.stacks = Math.min(buffDef.maxStacks || 1, existing.stacks + addStacks);
          }
          if (Number.isFinite(effectiveDuration)) {
            if (buffDef.reapplyRule === 'extend') {
              const capDur = buffDef.maxDuration > 0 ? buffDef.maxDuration : effectiveDuration * 2;
              const nextRem = Math.min(Math.max(0, existing.expiresAt - this.time) + effectiveDuration, capDur);
              existing.expiresAt = round(this.time + nextRem, 3);
            } else {
              existing.expiresAt = Math.max(existing.expiresAt, round(this.time + effectiveDuration, 3));
            }
          }
          if (buffDef.resetTickOnRefresh && existing.periodic) {
            existing.nextTickAt = round(this.time + existing.tickInterval, 3);
          }
          // 较强快照替换较弱快照
          if (scaling.strengthMultiplier >= existing.strengthMultiplier) {
            existing.strengthMultiplier = scaling.strengthMultiplier;
            existing.snapshot = snapshotData;
          }
          inst = existing;
        }
      }

      if (!existing) {
        target.runtime.statusSeq += 1;
        const tickInterval = Math.max(0.5, finite(buffDef.tickInterval, 3));
        const periodic = Boolean(buffDef.periodic);
        inst = {
          instanceId: `${target.config.id}_st_${target.runtime.statusSeq}`,
          buffId: buffDef.id,
          name: buffDef.name,
          polarity: buffDef.polarity || 'buff',
          tags: [...(buffDef.tags || [])],
          effects: clone(buffDef.effects || []),
          sourceId,
          sourceName: source?.config.name || '系统',
          appliedAt: round(this.time, 3),
          durationType: buffDef.durationType || 'timed',
          expiresAt: Number.isFinite(effectiveDuration) ? round(this.time + effectiveDuration, 3) : Infinity,
          periodic,
          tickInterval,
          nextTickAt: periodic ? round(this.time + (buffDef.firstTickMode === 'immediate' ? 0 : tickInterval), 3) : Infinity,
          stacks: Math.min(buffDef.maxStacks || 1, addStacks),
          maxStacks: buffDef.maxStacks || 1,
          mutexGroup: buffDef.mutexGroup || '',
          strength: finite(buffDef.strength, 1),
          strengthMultiplier: scaling.strengthMultiplier,
          dispelRule: buffDef.dispelRule || 'dispellable',
          dispelCategory: buffDef.dispelCategory || (buffDef.polarity === 'debuff' ? 'normal_debuff' : 'normal_buff'),
          dispelDifficulty: finite(buffDef.dispelDifficulty, 0),
          dispelUnit: buffDef.dispelUnit || 'instance',
          dispelPriority: finite(buffDef.dispelPriority, 0),
          controlKind: ctrlBlock?.controlKind || '',
          controlGroup: ctrlBlock?.controlGroup || '',
          controlBaseDuration: isControl && Number.isFinite(effectiveDuration) ? effectiveDuration : 0,
          visible: buffDef.visible !== false,
          badgeText: buffDef.badgeText || buffDef.name.slice(0, 1),
          color: buffDef.color || (buffDef.polarity === 'debuff' ? '#ef4444' : '#22c55e'),
          displayPriority: finite(buffDef.displayPriority, 10),
          snapshot: snapshotData
        };
        statuses.push(inst);
      }

      // 护盾块立即注入护盾池
      for (const eff of (inst.effects || [])) {
        if (eff.type === 'shield') {
          const targetMaxHp = effectiveConfig(target).maxHp;
          const cap = targetMaxHp * this.formula.shieldMaxHpMultiplier;
          const rawShield = (nonNegative(eff.baseValue, 0) + nonNegative(eff.perLevel, 0) * (snapshotData.martialLevel - 1)
            + targetMaxHp * nonNegative(eff.percentMaxHp, 0) + snapshotData.sourceInternalAttack * nonNegative(eff.attackRatio, 0))
            * inst.strengthMultiplier;
          const added = Math.max(0, Math.min(rawShield, cap - target.runtime.shield));
          if (added > 0) {
            target.runtime.shield = clamp(target.runtime.shield + added, 0, cap);
            if (source) source.runtime.stats.shieldGiven += added;
          }
        }
      }

      // 控制状态清零行动条与中断规则（docs/12 §9.2）
      if (isControl && ctrlBlock) {
        if (['stun', 'knockdown', 'slow_attack'].includes(ctrlBlock.controlKind)) {
          target.runtime.mainProgress = 0;
        }
        if (['stun', 'knockdown'].includes(ctrlBlock.controlKind) && target.runtime.cast) {
          const interrupted = target.runtime.cast.action;
          target.runtime.reservedMp = Math.max(0, target.runtime.reservedMp - interrupted.mpCost);
          target.runtime.cast = null;
          this.emit({type: 'action_interrupted', actorId: target.config.id, actionId: interrupted.id, actionName: interrupted.name,
            message: `${target.config.name}因【${buffDef.name}】中断了${interrupted.name}`});
        }
      }

      this.refreshUnitStatusDerived(target);
      this.emit({
        type: existing ? 'status_refreshed' : 'status_applied',
        actorId: sourceId,
        targetId: target.config.id,
        buffId: inst.buffId,
        buffName: inst.name,
        polarity: inst.polarity,
        stacks: inst.stacks,
        duration: Number.isFinite(inst.expiresAt) ? round(Math.max(0, inst.expiresAt - this.time), 2) : -1,
        message: `${target.config.name}获得【${inst.name}】${inst.stacks > 1 ? `(${inst.stacks}层)` : ''}`
      });
      return inst;
    }

    dispelStatuses(source, target, dispelSpec = {}) {
      if (!target || !Array.isArray(target.runtime.statuses) || !target.runtime.statuses.length) return [];
      const cats = Array.isArray(dispelSpec.categories) ? dispelSpec.categories : ['poison', 'normal_debuff'];
      const maxCount = Math.max(1, Math.round(finite(dispelSpec.maxCount, 1)));
      const strength = Math.max(0, Math.round(finite(dispelSpec.strength, 1)));
      const candidates = target.runtime.statuses
        .filter(s => s.dispelRule === 'dispellable' && cats.includes(s.dispelCategory) && strength >= s.dispelDifficulty)
        .sort((a, b) => b.dispelPriority - a.dispelPriority || a.appliedAt - b.appliedAt);
      const removed = [];
      for (const inst of candidates.slice(0, maxCount)) {
        if (inst.dispelUnit === 'stacks' && inst.stacks > 1) {
          inst.stacks -= 1;
          removed.push({buffId: inst.buffId, name: inst.name, stacksRemoved: 1});
        } else {
          const idx = target.runtime.statuses.indexOf(inst);
          if (idx >= 0) target.runtime.statuses.splice(idx, 1);
          removed.push({buffId: inst.buffId, name: inst.name, stacksRemoved: inst.stacks});
        }
        this.emit({type: 'status_dispelled', actorId: source?.config.id || '', targetId: target.config.id, buffId: inst.buffId, buffName: inst.name,
          message: `${source?.config.name || '系统'}驱散了${target.config.name}身上的【${inst.name}】`});
      }
      if (removed.length) this.refreshUnitStatusDerived(target);
      return removed;
    }

    nextStatusEventTime() {
      let soonest = Infinity;
      for (const unit of this.units) {
        if (unit.runtime.state === 'dead' || unit.runtime.state === 'escaped') continue;
        for (const inst of (unit.runtime.statuses || [])) {
          if (inst.periodic && inst.nextTickAt < soonest) soonest = inst.nextTickAt;
          if (Number.isFinite(inst.expiresAt) && inst.expiresAt < soonest) soonest = inst.expiresAt;
        }
      }
      return soonest;
    }

    processStatusTimers() {
      for (const unit of this.units) {
        if (unit.runtime.state === 'dead' || unit.runtime.state === 'escaped') continue;
        const statuses = unit.runtime.statuses;
        if (!Array.isArray(statuses) || !statuses.length) continue;
        let dirty = false;
        for (let i = statuses.length - 1; i >= 0; i -= 1) {
          const inst = statuses[i];
          // docs/12 §7.2：到期与最后一次跳动相同时，先完成最后一次跳动再移除
          if (inst.periodic && inst.nextTickAt <= this.time + 1e-7) {
            this.executeStatusTick(unit, inst);
            inst.nextTickAt = round(inst.nextTickAt + inst.tickInterval, 3);
          }
          if (Number.isFinite(inst.expiresAt) && inst.expiresAt <= this.time + 1e-7) {
            statuses.splice(i, 1);
            dirty = true;
            this.emit({type: 'status_expired', targetId: unit.config.id, buffId: inst.buffId, buffName: inst.name,
              message: `${unit.config.name}身上的【${inst.name}】效果结束`});
          }
        }
        if (dirty) this.refreshUnitStatusDerived(unit);
      }
    }

    executeStatusTick(target, inst) {
      if (!target || target.runtime.state === 'dead' || target.runtime.state === 'escaped') return;
      const source = this.getUnit(inst.sourceId);
      const tEff = effectiveConfig(target);
      const snap = inst.snapshot || {martialLevel: 1, sourceExternalAttack: 0, sourceInternalAttack: 0, protectionMultiplier: 1};
      const stacks = Math.max(1, inst.stacks);
      const mult = clamp(finite(inst.strengthMultiplier, 1), 0.1, 2);

      for (const eff of (inst.effects || [])) {
        const s = eff.scaleWithStacks === false ? 1 : stacks;
        if (eff.type === 'dot') {
          const srcAtk = eff.attackSource === 'external'
            ? snap.sourceExternalAttack
            : eff.attackSource === 'max'
              ? Math.max(snap.sourceExternalAttack, snap.sourceInternalAttack)
              : snap.sourceInternalAttack;
          const raw = (nonNegative(eff.baseValue, 0) + nonNegative(eff.perLevel, 0) * (snap.martialLevel - 1) + srcAtk * nonNegative(eff.attackRatio, 0)) * s * mult;
          const defVal = eff.damageType === 'true' ? 0 : (eff.damageType === 'external' || eff.damageType === 'bleed' ? tEff.externalDefense : tEff.internalDefense);
          const defConst = eff.damageType === 'external' || eff.damageType === 'bleed' ? this.formula.externalDefenseConstant : this.formula.internalDefenseConstant;
          const defFactor = eff.damageType === 'true' ? 1 : (defConst / Math.max(1, defVal + defConst));
          const protMult = eff.ignoreProtection ? 1 : nonNegative(snap.protectionMultiplier, 1);
          const beforeShield = Math.max(1, Math.round(raw * defFactor * protMult * nonNegative(tEff.incomingDamageMultiplier, 1)));
          const absorbed = eff.pierceShield ? 0 : Math.min(target.runtime.shield, beforeShield);
          const rawHpDmg = Math.max(0, beforeShield - absorbed);
          const hpDmg = Math.min(rawHpDmg, Math.max(0, target.runtime.hp - 1));
          target.runtime.shield = Math.max(0, target.runtime.shield - absorbed);
          target.runtime.hp = clamp(target.runtime.hp - hpDmg, 1, tEff.maxHp);
          if (source) source.runtime.stats.damageDealt += hpDmg;
          target.runtime.stats.damageTaken += hpDmg;
          target.runtime.stats.shieldAbsorbed += absorbed;
          // docs/12 §9.3：持续伤害永远不增加濒死打击次数
          if (target.runtime.hp <= 1 && target.runtime.state === 'standing') {
            target.runtime.state = 'downed';
            target.runtime.mainProgress = 0;
            this.emit({type: 'downed', targetId: target.config.id, message: `${target.config.name}因【${inst.name}】气血降至1，进入倒地`});
          }
          this.emit({
            type: 'damage', isDot: true, actorId: inst.sourceId, targetId: target.config.id,
            actionId: inst.buffId, actionName: inst.name, source: 'status_dot',
            hit: {success: true, applied: 1}, crit: {success: false}, parry: {success: false},
            protection: {finalLayers: 0, multiplier: protMult},
            damage: {beforeShield, shieldAbsorbed: absorbed, hpDamage: hpDmg},
            message: `${target.config.name}因【${inst.name}】受到${hpDmg}点持续伤害${absorbed ? `（护盾吸收${absorbed}）` : ''}`
          });
        } else if (eff.type === 'hot') {
          if (eff.resource === 'hp') {
            // docs/12 §9.4：持续气血恢复属普通回血，不作用于倒地目标
            if (target.runtime.state !== 'standing') continue;
            const raw = (nonNegative(eff.baseValue, 0) + nonNegative(eff.perLevel, 0) * (snap.martialLevel - 1)
              + snap.sourceInternalAttack * nonNegative(eff.attackRatio, 0) + tEff.maxHp * nonNegative(eff.percentMax, 0)) * s * mult;
            const amt = Math.max(0, Math.round(raw * nonNegative(tEff.incomingHealingMultiplier, 1)));
            const effAmt = Math.min(tEff.maxHp - target.runtime.hp, amt);
            if (effAmt > 0) {
              target.runtime.hp = clamp(target.runtime.hp + effAmt, 1, tEff.maxHp);
              if (source) { source.runtime.stats.healingDone += amt; source.runtime.stats.effectiveHealing += effAmt; }
              target.runtime.stats.healingTaken += amt;
              target.runtime.stats.effectiveHealingReceived += effAmt;
              this.emit({
                type: 'heal', isHot: true, actorId: inst.sourceId, targetId: target.config.id,
                actionId: inst.buffId, actionName: inst.name, source: 'status_hot',
                amount: amt, effectiveAmount: effAmt,
                message: `${target.config.name}因【${inst.name}】恢复${effAmt}点气血`
              });
            }
          } else {
            const raw = (nonNegative(eff.baseValue, 0) + tEff.maxMp * nonNegative(eff.percentMax, 0)) * s * mult;
            const effAmt = Math.min(tEff.maxMp - target.runtime.mp, Math.round(raw));
            if (effAmt > 0) {
              target.runtime.mp = clamp(target.runtime.mp + effAmt, 0, tEff.maxMp);
              target.runtime.stats.mpGained += effAmt;
              this.emit({type: 'energy', actorId: target.config.id, amount: effAmt, message: `${target.config.name}因【${inst.name}】恢复${effAmt}点内力`});
            }
          }
        }
      }
    }

    clearStatusesOnDeath(unit) {
      if (!unit?.runtime) return;
      unit.runtime.statuses = [];
      unit.runtime.queuedBarActionId = '';
      this.refreshUnitStatusDerived(unit);
    }

    actionMpCost(unit, action) {
      if (action.mpCostMode === 'percent_max') {
        return Math.round(effectiveConfig(unit).maxMp * clamp(action.mpCost, 0, 1));
      }
      return nonNegative(action.mpCost, 0);
    }

    actionCanBeUsedBy(unit, action) {
      if (!unit || !action || !action.enabled) return false;
      if (unit.runtime.state !== 'standing') return false;
      if (unit.config.stunned || this.unitHasControl(unit, 'stun') || this.unitHasControl(unit, 'knockdown')) return false;
      if (unit.config.silenced || this.unitHasControl(unit, 'silence')) return false;
      if (action.weaponUsage !== 'none' && this.unitHasControl(unit, 'disarm')) return false;
      return true;
    }

    queueOrTriggerSkill(unitId, actionId, lockedTargetId = '') {
      const unit = this.getUnit(unitId);
      if (!unit || unit.runtime.state !== 'standing') return {ok: false, reason: 'unit_invalid'};
      const action = unit.config.actions.find(a => a.id === actionId);
      if (!action) return {ok: false, reason: 'action_not_found'};
      if (!this.actionCanBeUsedBy(unit, action)) return {ok: false, reason: 'controlled_or_disabled'};
      if (action.triggerMode === 'on_bar') {
        unit.runtime.queuedBarActionId = unit.runtime.queuedBarActionId === action.id ? '' : action.id;
        this.emit({
          type: 'action_queued', actorId: unit.config.id, actionId: action.id, actionName: action.name,
          queued: Boolean(unit.runtime.queuedBarActionId),
          message: unit.runtime.queuedBarActionId
            ? `${unit.config.name}预选了随条招式【${action.name}】`
            : `${unit.config.name}取消了预选招式【${action.name}】`
        });
        return {ok: true, mode: 'queued', queuedActionId: unit.runtime.queuedBarActionId};
      }
      const readyAt = unit.runtime.actionStates[action.id]?.readyAt || 0;
      if (readyAt > this.time + 1e-9) return {ok: false, reason: 'cooldown'};
      if (action.useGcd !== false && unit.runtime.gcdEnd > this.time + 1e-9) return {ok: false, reason: 'gcd'};
      const mpNeed = this.actionMpCost(unit, action);
      if (this.availableMp(unit) < mpNeed) return {ok: false, reason: 'low_mp'};
      const desc = this.beginAction(unit, action, lockedTargetId);
      if (!desc) return {ok: false, reason: 'no_target'};
      if (action.triggerMode === 'immediate' && action.immediateBarAction === 'reset') {
        unit.runtime.mainProgress = 0;
      }
      this.pendingActions.push(desc);
      return {ok: true, mode: 'triggered', executionId: desc.executionId};
    }

    triggerDebugSkill(unitId, actionId, lockedTargetId = '') {
      const unit = this.getUnit(unitId);
      if (!unit) return {ok: false, reason: '未找到施法单位'};
      if (unit.runtime.state !== 'standing') return {ok: false, reason: '当前单位已倒地或死亡，请先点击“全员满血满蓝”恢复'};
      const action = unit.config.actions.find(a => a.id === actionId && a.enabled);
      if (!action) return {ok: false, reason: '未找到已启用的招式'};
      let target = this.selectTarget(unit, action, lockedTargetId);
      let usedIgnoreRangeFallback = false;
      if (!target && !action.rescue) {
        const rangeFreeAction = {...action, ignoreDistance: true, distanceSource: 'ignore'};
        target = this.selectTarget(unit, rangeFreeAction, lockedTargetId);
        usedIgnoreRangeFallback = Boolean(target);
      }
      if (!target) {
        return {ok: false, reason: action.rescue ? '当前没有可救治的倒地目标' : '当前没有可用的目标'};
      }
      const snapshot = clone(action);
      snapshot.releaseType = 'instant';
      snapshot.castTime = 0;
      if (usedIgnoreRangeFallback) {
        snapshot.ignoreDistance = true;
        snapshot.distanceSource = 'ignore';
      }
      const mpNeed = this.actionMpCost(unit, snapshot);
      const spend = Math.min(Math.max(0, unit.runtime.mp), mpNeed);
      if (spend > 0) {
        unit.runtime.mp = Math.max(0, unit.runtime.mp - spend);
        unit.runtime.stats.mpSpent += spend;
      }
      const executionId = `${unit.config.id}|skill|${unit.runtime.skillSequence + 1}`;
      unit.runtime.skillSequence += 1;
      const desc = {
        actor: unit,
        action: snapshot,
        executionId,
        targetId: target.config.id,
        source: 'skill',
        autoTargetOnStart: false,
        debugCast: true
      };
      this.pendingActions.push(desc);
      this.summaryCache = null;
      if (this.status !== 'running' && !this.currentAction) {
        this.startQueuedAction({allowDebug: true});
      }
      return {ok: true, mode: 'debug_triggered', executionId, targetId: target.config.id};
    }

    hasActiveDebugAction() {
      return Boolean(this.currentAction?.descriptor?.debugCast || this.pendingActions.some(item => item?.debugCast));
    }

    advanceDebugActions(seconds) {
      if (this.status === 'running') return false;
      let remaining = Math.max(0, finite(seconds));
      let progressed = false;
      while (this.currentAction?.descriptor?.debugCast || this.pendingActions[0]?.debugCast) {
        if (this.currentAction) {
          const consumed = this.advanceCurrentAction(remaining);
          remaining = Math.max(0, remaining - consumed);
          progressed = true;
          if (this.currentAction || remaining <= 1e-9) break;
          continue;
        }
        if (this.pendingActions[0]?.debugCast) {
          if (!this.startQueuedAction({allowDebug: true})) break;
          progressed = true;
          continue;
        }
        break;
      }
      if (progressed) this.summaryCache = null;
      return progressed;
    }

    debugRestoreAllUnits() {
      for (const unit of this.units) {
        const eff = effectiveConfig(unit);
        unit.runtime.state = 'standing';
        unit.runtime.dyingHits = 0;
        unit.runtime.hp = eff.maxHp;
        unit.runtime.mp = eff.maxMp;
        unit.runtime.shield = 0;
        unit.runtime.reservedMp = 0;
        unit.runtime.cast = null;
        unit.runtime.gcdEnd = 0;
        unit.runtime.recoveryEnd = 0;
        unit.runtime.queuedBarActionId = '';
        Object.keys(unit.runtime.actionStates || {}).forEach(id => {
          unit.runtime.actionStates[id] = {readyAt: 0};
        });
      }
      if (this.status === 'finished') {
        this.status = 'setup';
        this.winner = '';
        this.endReason = '';
      }
      this.summaryCache = null;
      this.emit({type: 'debug_restore', message: '【调试】全员气血、内力已恢复至满值，倒地/死亡单位已复位'});
      return this.getSnapshot();
    }

    debugClearAllStatuses() {
      for (const unit of this.units) {
        unit.runtime.statuses = [];
        this.refreshUnitStatusDerived(unit);
      }
      this.summaryCache = null;
      this.emit({type: 'debug_clear_statuses', message: '【调试】已清空全场所有状态与增益/减益'});
      return this.getSnapshot();
    }

    start() {
      if (this.status === 'finished') return false;
      if (!this.activeUnits('ally').length || !this.activeUnits('enemy').length) {
        this.emit({type: 'warning', message: '双方都至少需要一个单位才能开始战斗'});
        return false;
      }
      if (this.status === 'setup') {
        this.emit({type: 'battle_start', message: `战斗开始，随机种子：${this.seed}`});
        // 开战自动施加武学常驻光环/护体状态
        for (const unit of this.units) {
          if (unit.runtime.state !== 'standing') continue;
          for (const aura of (unit.config.passiveAuraBuffs || [])) {
            if (!aura?.buffId) continue;
            this.applyStatus(unit, unit, {
              buffId: aura.buffId,
              chance: 1,
              stacks: 1,
              martialLevel: aura.martialLevel || unit.config.level,
              sectMultiplier: aura.sectMultiplier ?? 1
            }, `aura|${unit.config.id}|${aura.buffId}`);
          }
        }
      }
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

    primaryBasicHand(unit) {
      if (this.unitHasControl(unit, 'disarm')) {
        return {
          hand: makeHand({weaponType: 'fist', name: '空手拳脚（缴械）'}, {weaponType: 'fist'}),
          slot: 'fist'
        };
      }
      const {mainHand, offHand} = unit.config;
      const hasMainWeapon = mainHand.enabled && (Boolean(mainHand.sourceItemId) || mainHand.weaponType !== 'fist');
      const hasOffWeapon = offHand.enabled && (Boolean(offHand.sourceItemId) || offHand.weaponType !== 'fist');
      if (hasMainWeapon) return {hand: mainHand, slot: 'main'};
      if (hasOffWeapon) return {hand: offHand, slot: 'off'};
      return {
        hand: mainHand.enabled && mainHand.weaponType === 'fist'
          ? mainHand
          : makeHand({weaponType: 'fist'}, {weaponType: 'fist'}),
        slot: 'fist'
      };
    }

    intervalFor(unit) {
      const {hand} = this.primaryBasicHand(unit);
      const base = Math.max(0.001, nonNegative(hand.interval, 2));
      return clamp(base / Math.max(0.1, 1 + finite(effectiveConfig(unit).attackSpeedBonus)), this.formula.attackIntervalMin, this.formula.attackIntervalMax);
    }

    effectiveRow(team) {
      const protectors = this.standingUnits(team).filter(unit => !this.unitHasControl(unit, 'knockdown'));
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
      const protectors = this.standingUnits(target.config.team).filter(unit => !this.unitHasControl(unit, 'knockdown'));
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
      const isSelfOnly = action.faction === 'self';
      if (isSelfOnly) return attacker.config.id === target.config.id;
      const friendly = action.faction ? (action.faction === 'ally' || action.faction === 'downed_ally') : (action.kind !== 'damage');
      if (!friendly && attacker.config.id === target.config.id) return false;
      if (friendly !== (attacker.config.team === target.config.team)) return false;
      if (action.kind === 'heal') {
        if (action.rescue && target.runtime.state !== 'downed') return false;
        if (!action.rescue && target.runtime.state !== 'standing') return false;
      }
      if (action.kind === 'shield'
        && target.runtime.shield >= effectiveConfig(target).maxHp * this.formula.shieldMaxHpMultiplier - 1e-9) return false;
      if (!friendly && !action.ignoreDistance && action.distanceSource !== 'ignore') {
        const distance = this.distance(attacker, target);
        let minR = action.minRange;
        let maxR = action.maxRange;
        if (action.distanceSource === 'weapon') {
          minR = 1;
          maxR = this.primaryBasicHand(attacker).hand.range;
        }
        if (distance < minR || distance > maxR) return false;
      }
      return true;
    }

    selectTarget(attacker, action, lockedTargetId = '') {
      if (action.faction === 'self') return attacker;
      const friendly = action.faction ? (action.faction === 'ally' || action.faction === 'downed_ally') : (action.kind !== 'damage');
      let candidates = this.activeUnits(friendly ? attacker.config.team : (attacker.config.team === 'ally' ? 'enemy' : 'ally'))
        .filter(target => this.actionCanTarget(attacker, target, action));
      if (!candidates.length) return null;
      const lockId = lockedTargetId || attacker.config.lockedTargetId;
      const locked = lockId ? candidates.find(target => target.config.id === lockId) : null;
      const policy = action.targetPolicy || attacker.config.targetPolicy;
      if (locked && (policy === 'locked' || lockedTargetId)) return locked;
      if (policy === 'locked' && !locked) return null;

      if (!friendly) {
        const downed = candidates.filter(target => target.runtime.state === 'downed');
        if (downed.length) {
          downed.sort((a, b) => b.runtime.dyingHits - a.runtime.dyingHits || stableUnitSort(a, b));
          return downed[0];
        }
      }
      if (friendly && action.kind === 'heal') {
        candidates.sort((a, b) => (a.runtime.hp / effectiveConfig(a).maxHp) - (b.runtime.hp / effectiveConfig(b).maxHp) || stableUnitSort(a, b));
        return candidates[0];
      }
      if (friendly && action.kind === 'shield') {
        candidates.sort((a, b) => (a.runtime.shield / effectiveConfig(a).maxHp) - (b.runtime.shield / effectiveConfig(b).maxHp) || stableUnitSort(a, b));
        return candidates[0];
      }
      if (policy === 'lowestHp') {
        candidates.sort((a, b) => (a.runtime.hp / effectiveConfig(a).maxHp) - (b.runtime.hp / effectiveConfig(b).maxHp) || stableUnitSort(a, b));
      } else if (policy === 'highestAttack') {
        candidates.sort((a, b) => (effectiveConfig(b).externalAttack + effectiveConfig(b).internalAttack) - (effectiveConfig(a).externalAttack + effectiveConfig(a).internalAttack) || stableUnitSort(a, b));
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

    basicAction(unit) {
      const {hand} = this.primaryBasicHand(unit);
      return normalizeAction({
        id: 'basic_main',
        name: `${hand.name}普攻`,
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
      return unit.runtime.state === 'standing'
        && !unit.config.stunned && !unit.config.silenced
        && !this.unitHasControl(unit, 'stun') && !this.unitHasControl(unit, 'knockdown') && !this.unitHasControl(unit, 'silence');
    }

    canBasicAttack(unit) {
      return unit.runtime.state === 'standing'
        && !unit.config.stunned && !unit.config.basicBlocked
        && !this.unitHasControl(unit, 'stun') && !this.unitHasControl(unit, 'knockdown') && !this.unitHasControl(unit, 'slow_attack');
    }

    availableMp(unit) {
      return Math.max(0, unit.runtime.mp - unit.runtime.reservedMp);
    }

    autoActionHasTarget(unit, action) {
      if (action.kind === 'heal' && !action.rescue) {
        const injured = this.activeUnits(unit.config.team).some(target =>
          this.actionCanTarget(unit, target, action)
          && target.runtime.hp < effectiveConfig(target).maxHp - 1e-9);
        if (!injured) return false;
      }
      return Boolean(this.selectTarget(unit, action));
    }

    chooseAutoAction(unit) {
      if (!this.canUseSkills(unit) || unit.runtime.cast || this.time + 1e-9 < unit.runtime.recoveryEnd) return null;
      return unit.config.actions
        .filter(action => action.triggerMode !== 'on_bar')
        .filter(action => this.actionCanBeUsedBy(unit, action) && action.auto)
        .filter(action => (action.useGcd === false || this.time + 1e-9 >= unit.runtime.gcdEnd))
        .filter(action => (unit.runtime.actionStates[action.id]?.readyAt || 0) <= this.time + 1e-9 && this.availableMp(unit) >= this.actionMpCost(unit, action))
        .filter(action => this.autoActionHasTarget(unit, action))
        .sort((a, b) => a.priority - b.priority || a.id.localeCompare(b.id))[0] || null;
    }

    chooseOnBarAction(unit) {
      if (!this.canUseSkills(unit) || unit.runtime.cast) return null;
      const tryAction = (action) => {
        if (!action || action.triggerMode !== 'on_bar' || !this.actionCanBeUsedBy(unit, action)) return null;
        if (action.useGcd !== false && this.time + 1e-9 < unit.runtime.gcdEnd) return null;
        if ((unit.runtime.actionStates[action.id]?.readyAt || 0) > this.time + 1e-9) return null;
        if (this.availableMp(unit) < this.actionMpCost(unit, action)) return null;
        if (!this.autoActionHasTarget(unit, action)) return null;
        return action;
      };
      if (unit.runtime.queuedBarActionId) {
        const q = unit.config.actions.find(a => a.id === unit.runtime.queuedBarActionId);
        const valid = tryAction(q);
        if (valid) {
          unit.runtime.queuedBarActionId = '';
          return valid;
        }
      }
      const candidates = unit.config.actions
        .filter(action => action.triggerMode === 'on_bar' && action.auto)
        .map(tryAction)
        .filter(Boolean)
        .sort((a, b) => a.priority - b.priority || a.id.localeCompare(b.id));
      return candidates[0] || null;
    }

    beginAction(unit, action, lockedTargetId = '') {
      const target = this.selectTarget(unit, action, lockedTargetId);
      if (!target) return null;
      const snapshot = clone(action);
      const mpNeed = this.actionMpCost(unit, snapshot);
      const executionId = `${unit.config.id}|skill|${unit.runtime.skillSequence + 1}`;
      unit.runtime.skillSequence += 1;
      if (snapshot.releaseType === 'cast' && snapshot.castTime > 0 && !snapshot.triggerMode) {
        unit.runtime.reservedMp += mpNeed;
        unit.runtime.cast = {
          action: snapshot,
          executionId,
          targetId: target.config.id,
          startedAt: this.time,
          endTime: this.time + snapshot.castTime
        };
        if (snapshot.useGcd !== false) unit.runtime.gcdEnd = Math.max(unit.runtime.gcdEnd, this.time + this.formula.gcd);
        this.emit({
          type: 'cast_start', actorId: unit.config.id, targetId: target.config.id,
          actionId: snapshot.id, actionName: snapshot.name, executionId,
          presetId: snapshot.presetId, presentationId: snapshot.presentationId,
          castTime: snapshot.castTime, resolveAt: unit.runtime.cast.endTime,
          message: `${unit.config.name}开始施展${snapshot.name}`
        });
        return null;
      }
      unit.runtime.mp = Math.max(0, unit.runtime.mp - mpNeed);
      unit.runtime.stats.mpSpent += mpNeed;
      unit.runtime.actionStates[snapshot.id] = {readyAt: this.time + snapshot.cooldown};
      if (snapshot.useGcd !== false) unit.runtime.gcdEnd = Math.max(unit.runtime.gcdEnd, this.time + this.formula.gcd);
      unit.runtime.recoveryEnd = Math.max(unit.runtime.recoveryEnd, this.time + snapshot.recovery);
      return {actor: unit, action: snapshot, executionId, targetId: target.config.id,
        source: 'skill', autoTargetOnStart: snapshot.auto && snapshot.kind === 'damage'};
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

    resolveBasicSegments(actor, executionId) {
      const configured = Array.isArray(actor.config.basicSegments) && actor.config.basicSegments.length
        ? actor.config.basicSegments : [{power: 1, markerId: ''}];
      const activeHand = this.primaryBasicHand(actor)?.hand;
      const segCfg = activeHand?.attackSegments;
      if (!segCfg || !Equipment?.rollAttackSegments) return clone(configured);
      const rolledCount = Equipment.rollAttackSegments(segCfg, () => randomFromKey(this.seed, `${executionId || actor.config.id}|attack_segments`));
      return Array.from({length: rolledCount}, (_, idx) => {
        const source = configured[idx % configured.length];
        return {
          power: nonNegative(source?.power, 1),
          markerId: String(source?.markerId || ''),
          ...(source?.clipId ? {clipId: String(source.clipId)} : {})
        };
      });
    }

    presentationPlan(descriptor) {
      const basic = descriptor.source === 'basic_main';
      const segments = basic
        ? this.resolveBasicSegments(descriptor.actor, descriptor.executionId)
        : (Array.isArray(descriptor.action.segments) && descriptor.action.segments.length
          ? descriptor.action.segments.map(s => ({
            power: nonNegative(s?.powerRatio ?? s?.power, 1),
            markerId: String(s?.markerId || '')
          }))
          : [{power: 1, markerId: ''}]);
      const fallbackMs = typeof this.options.presentationPlanner === 'function' ? 600 : 0;
      const intervalMs = basic ? Math.max(1, Math.round(this.intervalFor(descriptor.actor) * 1000)) : null;
      let supplied = null;
      if (typeof this.options.presentationPlanner === 'function') {
        try {
          supplied = this.options.presentationPlanner({
            actor: descriptor.actor, action: descriptor.action, source: descriptor.source,
            hand: descriptor.hand || '', targetId: descriptor.targetId, segments: clone(segments),
            ...(intervalMs !== null ? {intervalMs} : {})
          });
        } catch (error) {
          this.emit({type: 'warning', actorId: descriptor.actor.config.id,
            message: `动作演出配置读取失败，改用${fallbackMs}毫秒保底窗口：${error.message}`});
        }
      }
      const attackDurationMs = clamp(Math.round(nonNegative(
        supplied?.attackDurationMs, nonNegative(supplied?.durationMs, fallbackMs)
      )), 0, MAX_PRESENTATION_MS);
      const suppliedImpacts = Array.isArray(supplied?.impacts) ? supplied.impacts : [];
      const impacts = segments.map((segment, index) => {
        const found = suppliedImpacts.find(item => Number(item?.segmentIndex) === index);
        return {
          segmentIndex: index,
          atMs: clamp(Math.round(nonNegative(found?.atMs, attackDurationMs * (index + 1) / (segments.length + 1))), 0, attackDurationMs),
          markerId: String(found?.markerId || segment.markerId || ''),
          clipId: String(found?.clipId || supplied?.clipId || ''),
          hitRegion: ['head', 'torso', 'lower'].includes(found?.hitRegion) ? found.hitRegion : ''
        };
      }).sort((a, b) => a.atMs - b.atMs || a.segmentIndex - b.segmentIndex);
      const reactionDurationsByTarget = {};
      for (const [id, durations] of Object.entries(supplied?.reactionDurationsByTarget || {})) {
        reactionDurationsByTarget[id] = Object.fromEntries(['hit', 'dodge', 'parry'].map(role => [role,
          clamp(Math.round(nonNegative(durations?.[role])), 0, MAX_PRESENTATION_MS)]));
      }
      const effectClips = (Array.isArray(supplied?.effectClips) ? supplied.effectClips : [])
        .filter(item => item && typeof item.id === 'string' && item.id)
        .map(item => ({
          id: item.id,
          startAtMs: clamp(Math.round(nonNegative(item.startAtMs)), 0, attackDurationMs),
          durationMs: clamp(Math.round(nonNegative(item.durationMs)), 1, MAX_PRESENTATION_MS),
          markerId: String(item.markerId || ''),
          outcome: ['hit', 'dodge', 'parry'].includes(item.outcome) ? item.outcome : 'always'
        })).sort((a, b) => a.startAtMs - b.startAtMs);
      return {attackDurationMs, impacts, segments, reactionDurationsByTarget, effectClips,
        clipId: impacts[0]?.clipId || String(supplied?.clipId || '')};
    }

    startQueuedAction({allowDebug = false} = {}) {
      while (this.pendingActions.length && (this.status === 'running' || (allowDebug && this.pendingActions[0]?.debugCast))) {
        const descriptor = this.pendingActions.shift();
        const actor = descriptor.actor;
        const blockedByControl = !descriptor.debugCast && (actor.config.stunned || this.unitHasControl(actor, 'stun') || this.unitHasControl(actor, 'knockdown'));
        if (this.getUnit(actor.config.id) !== actor || actor.runtime.state !== 'standing' || blockedByControl) {
          if (descriptor.source === 'basic_main') actor.runtime.mainProgress = 0;
          continue;
        }
        const basic = descriptor.source === 'basic_main';
        const reselectTarget = basic || descriptor.autoTargetOnStart;
        const target = reselectTarget ? this.selectTarget(actor, descriptor.action) : this.getUnit(descriptor.targetId);
        if (!target || !this.actionCanTarget(actor, target, descriptor.action)) {
          if (basic) {
            actor.runtime.mainProgress = 0;
            this.emit({type: 'no_target', actorId: actor.config.id, actionId: descriptor.action.id,
              source: descriptor.source, hand: descriptor.hand,
              reason: 'no_legal_target', message: `${actor.config.name}的普攻没有合法目标，攻击落空`});
          } else {
            this.emit({type: 'action_failed', actorId: actor.config.id, targetId: descriptor.targetId,
              actionId: descriptor.action.id, actionName: descriptor.action.name,
              executionId: descriptor.executionId, source: descriptor.source,
              reason: 'target_invalidated', message: `${actor.config.name}的${descriptor.action.name}在行动前失去合法目标`});
          }
          continue;
        }
        if (reselectTarget) descriptor.targetId = target.config.id;
        if (descriptor.source === 'basic_main') actor.runtime.mainProgress = 0;
        actor.runtime.actionOrdinal += 1;
        descriptor.ordinal = actor.runtime.actionOrdinal;
        descriptor.executionId ||= `${actor.config.id}|${descriptor.source}|${descriptor.ordinal}`;
        const plan = this.presentationPlan(descriptor);
        this.currentAction = {
          descriptor, plan, elapsedMs: 0, attackElapsedMs: 0, totalReactionMs: 0,
          reactionElapsedMs: 0, reactionDurationMs: 0, phase: 'attack', nextImpact: 0,
          effectInstances: [], effectOutcomes: new Map(),
          pendingDowned: new Set(), pendingDeaths: new Set(), dyingHitTargets: new Set()
        };
        this.emit({type: 'action_start', executionId: descriptor.executionId,
          actorId: actor.config.id, targetId: descriptor.targetId, actionId: descriptor.action.id,
          actionName: descriptor.action.name, source: descriptor.source, hand: descriptor.hand || '',
          durationMs: plan.attackDurationMs, attackDurationMs: plan.attackDurationMs,
          clipId: plan.clipId, segmentCount: plan.segments.length,
          ...(descriptor.source === 'basic_main' ? {segments: clone(plan.segments)} : {}),
          message: `${actor.config.name}开始${descriptor.action.name}`});
        this.advanceCurrentAction(0);
        return true;
      }
      return false;
    }

    resolveCurrentImpact(impact) {
      const current = this.currentAction;
      if (!current) return;
      const {descriptor, plan} = current;
      const segment = plan.segments[impact.segmentIndex];
      const segmentDescriptor = {
        ...descriptor,
        action: descriptor.source === 'basic_main'
          ? {...descriptor.action, power: descriptor.action.power * segment.power}
          : (plan.segments.length > 1 ? {
            ...descriptor.action,
            power: descriptor.action.power * segment.power,
            fixedValue: descriptor.action.fixedValue * segment.power,
            percentMax: descriptor.action.percentMax * segment.power
          } : descriptor.action),
        segmentIndex: impact.segmentIndex,
        segmentCount: plan.segments.length,
        impactAtMs: current.elapsedMs,
        clipId: impact.clipId,
        markerId: impact.markerId,
        hitRegion: impact.hitRegion,
        deferTerminal: descriptor.source === 'basic_main' || plan.segments.length > 1,
        dyingHitTargets: current.dyingHitTargets
      };
      const results = this.resolveBatch([segmentDescriptor]) || [];
      for (const result of results) {
        if (result.type !== 'damage') continue;
        const role = !result.hit.success ? 'dodge' : result.parry.success ? 'parry' : 'hit';
        if (impact.markerId) {
          const outcomes = current.effectOutcomes.get(impact.markerId) || new Map();
          outcomes.set(result.targetId, role);
          current.effectOutcomes.set(impact.markerId, outcomes);
        }
      }
    }

    activateCurrentEffects() {
      const current = this.currentAction;
      if (!current) return;
      for (const effect of current.plan.effectClips) {
        if (effect.started || effect.startAtMs > current.attackElapsedMs + 1e-7) continue;
        if (effect.outcome === 'always') {
          effect.started = true;
          current.effectInstances.push({id:effect.id, targetId:current.descriptor.targetId,
            startedElapsedMs:current.elapsedMs, durationMs:effect.durationMs});
          continue;
        }
        const outcomes = current.effectOutcomes.get(effect.markerId);
        if (!outcomes) continue;
        effect.started = true;
        for (const [targetId, role] of outcomes) if (role === effect.outcome) {
          current.effectInstances.push({id:effect.id, targetId,
            startedElapsedMs:current.elapsedMs, durationMs:effect.durationMs});
        }
      }
    }

    remainingCurrentEffectsMs() {
      const current = this.currentAction;
      if (!current) return 0;
      return current.effectInstances.reduce((remaining, effect) => Math.max(remaining,
        effect.durationMs - (current.elapsedMs - effect.startedElapsedMs)), 0);
    }

    finishCurrentAction() {
      const current = this.currentAction;
      if (!current) return;
      const {descriptor, plan} = current;
      for (const id of current.pendingDowned) {
        const unit = this.getUnit(id);
        if (!unit || unit.runtime.state !== 'standing' || unit.runtime.hp > 1) continue;
        unit.runtime.state = 'downed';
        unit.runtime.mainProgress = 0;
        if (unit.runtime.cast) {
          unit.runtime.reservedMp = Math.max(0, unit.runtime.reservedMp - unit.runtime.cast.action.mpCost);
          unit.runtime.cast = null;
        }
        this.emit({type: 'downed', targetId: id, executionId: descriptor.executionId,
          message: `${unit.config.name}气血降至1，进入倒地`});
      }
      for (const id of current.pendingDeaths) {
        const unit = this.getUnit(id);
        if (!unit || unit.runtime.state !== 'downed' || unit.runtime.dyingHits < 3) continue;
        unit.runtime.state = 'dead';
        unit.runtime.shield = 0;
        this.clearStatusesOnDeath(unit);
        this.emit({type: 'death', targetId: id, executionId: descriptor.executionId,
          message: `${unit.config.name}承受三次濒死打击，已经死亡`});
      }
      if (descriptor.source === 'basic_main' || descriptor.isEnhancedBasic) this.tryEnergyReturn(descriptor.actor, true);
      this.currentAction = null;
      this.emit({type: 'action_complete', executionId: descriptor.executionId,
        actorId: descriptor.actor.config.id, targetId: descriptor.targetId,
        actionId: descriptor.action.id, source: descriptor.source, hand: descriptor.hand || '',
        durationMs: plan.attackDurationMs,
        attackDurationMs: plan.attackDurationMs, clipId: plan.clipId,
        message: `${descriptor.actor.config.name}完成${descriptor.action.name}`});
      if (!(descriptor.debugCast && this.status !== 'running')) {
        this.checkEnd();
      }
      if (this.status === 'finished') this.pendingActions.length = 0;
    }

    advanceCurrentAction(seconds) {
      const current = this.currentAction;
      if (!current) return 0;
      let budgetMs = Math.max(0, finite(seconds)) * 1000;
      let consumedMs = 0;
      while (this.currentAction === current) {
        const impact = current.plan.impacts[current.nextImpact];
        if (impact && impact.atMs <= current.attackElapsedMs + 1e-7) {
          current.nextImpact += 1;
          this.resolveCurrentImpact(impact);
          this.activateCurrentEffects();
          continue;
        }
        this.activateCurrentEffects();
        if (current.attackElapsedMs >= current.plan.attackDurationMs - 1e-7) {
          this.finishCurrentAction();
          break;
        }
        if (budgetMs <= 1e-9) break;
        const nextEffectStart = current.plan.effectClips.reduce((next, effect) =>
          !effect.started && effect.startAtMs > current.attackElapsedMs + 1e-7
            ? Math.min(next, effect.startAtMs) : next, Infinity);
        const boundary = Math.min(current.plan.attackDurationMs, impact?.atMs ?? Infinity, nextEffectStart);
        const step = Math.min(budgetMs, boundary - current.attackElapsedMs);
        current.attackElapsedMs = round(current.attackElapsedMs + step, 6);
        current.elapsedMs = round(current.elapsedMs + step, 6);
        budgetMs -= step;
        consumedMs += step;
      }
      return consumedMs / 1000;
    }

    tick(delta) {
      if (this.status !== 'running' || this.status === 'finished') return;
      let remaining = Math.max(0, finite(delta));
      let inspectBoundary = remaining > 1e-9;
      while ((remaining > 1e-9 || this.pendingActions.length || inspectBoundary) && this.status === 'running') {
        if (this.currentAction) {
          const consumed = this.advanceCurrentAction(remaining);
          remaining = Math.max(0, remaining - consumed);
          if (this.currentAction || (remaining <= 1e-9 && !this.pendingActions.length)) break;
          inspectBoundary = true;
          continue;
        }
        if (this.pendingActions.length) {
          this.startQueuedAction();
          inspectBoundary = true;
          continue;
        }
        if (this.checkEnd()) break;
        if (inspectBoundary) {
          inspectBoundary = false;
          this.processStatusTimers();
          if (this.checkEnd()) break;
          const descriptors = [];
          for (const unit of this.units) {
            if (unit.runtime.state !== 'standing') continue;
            const completedCast = this.completeCast(unit);
            if (completedCast) descriptors.push(completedCast);
            if (!unit.runtime.cast) {
              const autoAction = this.chooseAutoAction(unit);
              if (autoAction) {
                const actionDescriptor = this.beginAction(unit, autoAction);
                if (actionDescriptor) {
                  if (autoAction.triggerMode === 'immediate' && autoAction.immediateBarAction === 'reset') {
                    unit.runtime.mainProgress = 0;
                  }
                  descriptors.push(actionDescriptor);
                }
              }
            }
            if (!this.canBasicAttack(unit) || unit.runtime.mainProgress < 1 - 1e-9) continue;
            const {slot} = this.primaryBasicHand(unit);
            const basicAct = this.basicAction(unit);
            const onBarAction = this.chooseOnBarAction(unit);
            if (onBarAction) {
              const relation = onBarAction.barRelation || 'replace_basic';
              const skillDesc = this.beginAction(unit, onBarAction);
              if (skillDesc) {
                unit.runtime.mainProgress = 0;
                if (relation === 'replace_basic') {
                  descriptors.push(skillDesc);
                } else if (relation === 'enhance_basic') {
                  skillDesc.isEnhancedBasic = true;
                  descriptors.push(skillDesc);
                } else if (relation === 'basic_then_skill') {
                  const bTarget = this.selectTarget(unit, basicAct);
                  if (bTarget) descriptors.push({actor: unit, action: basicAct, targetId: bTarget.config.id, source: 'basic_main', hand: slot, chainOrder: 0});
                  skillDesc.chainOrder = 1;
                  descriptors.push(skillDesc);
                } else if (relation === 'skill_then_basic') {
                  skillDesc.chainOrder = 0;
                  descriptors.push(skillDesc);
                  const bTarget = this.selectTarget(unit, basicAct);
                  if (bTarget) descriptors.push({actor: unit, action: basicAct, targetId: bTarget.config.id, source: 'basic_main', hand: slot, chainOrder: 1});
                }
                continue;
              }
            }
            const target = this.selectTarget(unit, basicAct);
            if (target) descriptors.push({actor: unit, action: basicAct, targetId: target.config.id, source: 'basic_main', hand: slot});
            else {
              unit.runtime.mainProgress = 0;
              this.emit({type: 'no_target', actorId: unit.config.id, actionId: basicAct.id,
                source: 'basic_main', hand: slot, reason: 'no_legal_target',
                message: `${unit.config.name}的普攻没有合法目标，攻击落空`});
            }
          }
          if (descriptors.length) {
            const instantMs = Math.round(this.time * 1000);
            descriptors.sort((a, b) => {
              if (a.actor.config.id === b.actor.config.id && a.chainOrder !== undefined && b.chainOrder !== undefined) {
                return a.chainOrder - b.chainOrder;
              }
              const phase = Number(b.source === 'skill') - Number(a.source === 'skill');
              if (phase) return phase;
              const rollA = randomFromKey(this.seed, `${instantMs}|${a.actor.config.id}|${a.source}`);
              const rollB = randomFromKey(this.seed, `${instantMs}|${b.actor.config.id}|${b.source}`);
              return rollA - rollB || a.actor.config.id.localeCompare(b.actor.config.id);
            });
            this.pendingActions.push(...descriptors);
            continue;
          }
        }
        if (remaining <= 1e-9) break;
        const activeBasics = this.units.filter(unit => this.canBasicAttack(unit));
        const untilBasic = activeBasics.reduce((soonest, unit) => Math.min(soonest,
          Math.max(0, (1 - unit.runtime.mainProgress) * this.intervalFor(unit))), Infinity);
        const untilCast = this.units.reduce((soonest, unit) => Math.min(soonest,
          unit.runtime.cast ? Math.max(0, unit.runtime.cast.endTime - this.time) : Infinity), Infinity);
        const untilStatus = Math.max(0, this.nextStatusEventTime() - this.time);
        const untilSkill = this.units.reduce((soonest, unit) => {
          if (!this.canUseSkills(unit) || unit.runtime.cast) return soonest;
          for (const action of unit.config.actions) {
            if (action.triggerMode === 'on_bar') continue;
            if (!this.actionCanBeUsedBy(unit, action) || !action.auto || this.availableMp(unit) < this.actionMpCost(unit, action)
              || !this.autoActionHasTarget(unit, action)) continue;
            const readyAt = Math.max(action.useGcd === false ? 0 : unit.runtime.gcdEnd, unit.runtime.recoveryEnd,
              unit.runtime.actionStates[action.id]?.readyAt || 0);
            if (readyAt > this.time + 1e-9) soonest = Math.min(soonest, readyAt - this.time);
          }
          return soonest;
        }, Infinity);
        const step = Math.min(remaining, untilBasic, untilCast, untilSkill, untilStatus,
          Math.max(0, this.formula.maxDuration - this.time));
        if (step <= 1e-9) break;
        this.time = round(this.time + step, 9);
        activeBasics.forEach(unit => {
          const progress = unit.runtime.mainProgress + step / this.intervalFor(unit);
          unit.runtime.mainProgress = progress >= 1 - 1e-9 ? 1 : progress;
        });
        remaining = Math.max(0, remaining - step);
        inspectBoundary = true;
        this.checkEnd();
      }
    }

    tryEnergyReturn(unit, hadTarget) {
      const eff = effectiveConfig(unit);
      const unitMaxMp = eff.maxMp;
      if (!hadTarget || unitMaxMp <= 0) return;
      const chance = clamp(this.formula.energyReturnChance + finite(eff.energyReturnChanceBonus), 0, 1);
      const ratio = Math.max(0, this.formula.energyReturnRatio + finite(eff.energyReturnRatioBonus));
      const ordinal = unit.runtime.actionOrdinal;
      const roll = randomFromKey(this.seed, `${unit.config.id}|${ordinal}|energy`);
      if (roll >= chance) return;
      const amount = Math.min(unitMaxMp - unit.runtime.mp, unitMaxMp * ratio);
      if (amount <= 0) return;
      unit.runtime.mp += amount;
      unit.runtime.stats.mpGained += amount;
      this.emit({type: 'energy', actorId: unit.config.id, amount: round(amount), roll, chance, message: `${unit.config.name}普攻运息，恢复${round(amount, 1)}内力`});
    }

    resolveBatch(descriptors) {
      // Keep the legacy entry point, but never resolve multiple actors from a
      // shared HP snapshot. Each descriptor observes the preceding outcome.
      if (descriptors.length > 1) {
        const instantMs = Math.round(this.time * 1000);
        const ordered = [...descriptors].sort((a, b) => {
          const phase = Number(b.source === 'skill') - Number(a.source === 'skill');
          if (phase) return phase;
          const rollA = randomFromKey(this.seed, `${instantMs}|${a.actor.config.id}|${a.source}`);
          const rollB = randomFromKey(this.seed, `${instantMs}|${b.actor.config.id}|${b.source}`);
          return rollA - rollB || a.actor.config.id.localeCompare(b.actor.config.id);
        });
        for (const descriptor of ordered) {
          if (!this.standingUnits('ally').length || !this.standingUnits('enemy').length) break;
          this.resolveBatch([descriptor]);
          if (this.status === 'running' && this.checkEnd()) break;
        }
        return;
      }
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
        if (!Number.isInteger(descriptor.ordinal)) actor.runtime.actionOrdinal += 1;
        const ordinal = Number.isInteger(descriptor.ordinal) ? descriptor.ordinal : actor.runtime.actionOrdinal;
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
        else actor.runtime.lastSkillTargetId = primary.config.id;
        const eventKey = `${actor.config.id}|${ordinal}|${descriptor.action.id}|${descriptor.segmentIndex ?? 0}`;
        const targets = this.areaTargets(actor, primary, descriptor.action, eventKey);
        const executionId = descriptor.executionId || eventKey;
        const targetIds = targets.map(target => target.config.id);
        const pendingStatusApps = [];
        const pendingDispels = [];
        targets.forEach((target, targetIndex) => {
          const targetMultiplier = target.config.id === primary.config.id ? 1 : descriptor.action.secondaryMultiplier;
          // 印记联动评估（如刀意/剑意/毒爆：读取或消耗层数增伤/必会心/附加状态）
          let effectiveAction = descriptor.action;
          let forceCrit = false;
          const ms = descriptor.action.markSynergy;
          if (ms && ms.enabled && ms.buffId && (descriptor.segmentIndex ?? 0) === 0) {
            const holder = ms.checkTarget === 'target' ? target : actor;
            const matched = (holder.runtime.statuses || []).filter(s => s.buffId === ms.buffId);
            const totalStacks = matched.reduce((sum, s) => sum + Math.max(1, s.stacks), 0);
            if (totalStacks > 0) {
              const usedStacks = ms.consumeStacks > 0 ? Math.min(totalStacks, ms.consumeStacks) : totalStacks;
              if (ms.consumeStacks > 0) {
                let left = usedStacks;
                for (let i = holder.runtime.statuses.length - 1; i >= 0 && left > 0; i -= 1) {
                  const st = holder.runtime.statuses[i];
                  if (st.buffId !== ms.buffId) continue;
                  if (st.stacks <= left) {
                    left -= st.stacks;
                    holder.runtime.statuses.splice(i, 1);
                  } else {
                    st.stacks -= left;
                    left = 0;
                  }
                }
                this.refreshUnitStatusDerived(holder);
              }
              effectiveAction = {
                ...descriptor.action,
                power: descriptor.action.power + finite(ms.bonusPowerPerStack, 0) * usedStacks,
                fixedValue: descriptor.action.fixedValue + finite(ms.bonusFixedPerStack, 0) * usedStacks
              };
              if (ms.guaranteeCrit) forceCrit = true;
              if (ms.extraBuffId) {
                pendingStatusApps.push({
                  source: actor, target,
                  spec: {buffId: ms.extraBuffId, chance: 1, stacks: 1, martialLevel: descriptor.action.martialLevel, sectMultiplier: descriptor.action.sectMultiplier},
                  eventKey: `${eventKey}|mark_extra|${target.config.id}`
                });
              }
            }
          }
          const resultContext = {
            executionId,
            primaryTargetId: primary.config.id,
            targetIds,
            targetIndex,
            targetCount: targets.length,
            isPrimary: target.config.id === primary.config.id,
            segmentIndex: descriptor.segmentIndex ?? 0,
            segmentCount: descriptor.segmentCount ?? 1,
            impactAtMs: descriptor.impactAtMs ?? 0,
            clipId: descriptor.clipId || '',
            markerId: descriptor.markerId || '',
            hitRegion: ['head', 'torso', 'lower'].includes(descriptor.hitRegion) ? descriptor.hitRegion : '',
            source: descriptor.source,
            hand: descriptor.hand || '',
            presetId: descriptor.action.presetId || '',
            presetRevision: descriptor.action.presetRevision || 0,
            presentationId: descriptor.action.presentationId || 'martial-custom',
            presentationMode: descriptor.action.presentationMode || 'svg',
            martialArtId: descriptor.action.martialArtId || '',
            martialArtName: descriptor.action.martialArtName || '',
            martialType: descriptor.action.martialType || 'routine',
            rootType: descriptor.action.rootType || 'fist',
            weaponUsage: descriptor.action.weaponUsage || 'main',
            roleTags: clone(descriptor.action.roleTags || [])
          };
          let hitSucceeded = true;
          let protMultiplierForStatus = 1;
          if (effectiveAction.kind === 'damage') {
            const result = this.calculateDamage(actor, target, effectiveAction, descriptor, targetMultiplier, `${eventKey}|${target.config.id}|${targetIndex}`, {forceCrit});
            Object.assign(result, resultContext);
            protMultiplierForStatus = result.protection?.multiplier ?? 1;
            actor.runtime.stats.attacks += 1;
            if (!result.hit.success) {
              hitSucceeded = false;
              actor.runtime.stats.misses += 1;
              results.push(result);
              return;
            }
            actor.runtime.stats.hits += 1;
            if (result.crit.success) actor.runtime.stats.crits += 1;
            if (result.parry.success) actor.runtime.stats.parries += 1;
            const availableShield = effectiveAction.pierceShield ? 0 : (scratchShield.get(target.config.id) || 0);
            const absorbed = Math.min(availableShield, result.damage.beforeShield);
            const rawHpDamage = Math.max(0, result.damage.beforeShield - absorbed);
            const hpDamage = Math.min(rawHpDamage,
              Math.max(0, (batchSnapshot.get(target.config.id)?.hp ?? target.runtime.hp) - 1));
            if (!effectiveAction.pierceShield) scratchShield.set(target.config.id, availableShield - absorbed);
            result.damage.shieldAbsorbed = absorbed;
            result.damage.hpDamage = hpDamage;
            aggregate.get(target.config.id).damage += hpDamage;
            if (batchSnapshot.get(target.config.id)?.state === 'downed' && result.damage.beforeShield > 0
              && (!descriptor.dyingHitTargets || !descriptor.dyingHitTargets.has(target.config.id))) {
              aggregate.get(target.config.id).dyingHits += 1;
              descriptor.dyingHitTargets?.add(target.config.id);
              result.dyingHit = true;
            }
            actor.runtime.stats.damageDealt += hpDamage;
            target.runtime.stats.damageTaken += hpDamage;
            target.runtime.stats.shieldAbsorbed += absorbed;
            actor.runtime.stats.formationPrevented += result.damage.formationPrevented;
            actor.runtime.stats.parryPrevented += result.damage.parryPrevented;
            results.push(result);
          } else if (effectiveAction.kind === 'heal') {
            const effActor = effectiveConfig(actor);
            const effTarget = effectiveConfig(target);
            const base = effectiveAction.fixedValue + effTarget.maxHp * effectiveAction.percentMax + effActor.internalAttack * effectiveAction.power;
            const amount = Math.max(0, base * nonNegative(effActor.outgoingHealingMultiplier, 1) * nonNegative(effTarget.incomingHealingMultiplier, 1) * targetMultiplier);
            aggregate.get(target.config.id).healing += amount;
            actor.runtime.stats.healingDone += amount;
            results.push({
              type: 'heal', actorId: actor.config.id, targetId: target.config.id,
              actionId: effectiveAction.id, actionName: effectiveAction.name,
              amount, effectiveAmount: 0, rescue: effectiveAction.rescue, ...resultContext
            });
          } else if (effectiveAction.kind === 'shield') {
            const cap = effectiveConfig(target).maxHp * this.formula.shieldMaxHpMultiplier;
            const base = effectiveAction.fixedValue + effectiveConfig(target).maxHp * effectiveAction.percentMax + effectiveConfig(actor).internalAttack * effectiveAction.power;
            const amount = Math.max(0, Math.min(base * targetMultiplier, cap));
            aggregate.get(target.config.id).shield += amount;
            results.push({
              type: 'shield', actorId: actor.config.id, targetId: target.config.id,
              actionId: effectiveAction.id, actionName: effectiveAction.name,
              amount, effectiveAmount: 0, ...resultContext
            });
          } else {
            results.push({
              type: 'utility', actorId: actor.config.id, targetId: target.config.id,
              actionId: effectiveAction.id, actionName: effectiveAction.name,
              ...resultContext
            });
          }
          // 收集附带状态施加与驱散
          for (const app of (effectiveAction.statusApplications || [])) {
            if (effectiveAction.kind === 'damage' && app.requireHit !== false && !hitSucceeded) continue;
            const statusTargets = app.target === 'self'
              ? (targetIndex === 0 ? [actor] : [])
              : app.target === 'allies'
                ? (targetIndex === 0 ? this.standingUnits(actor.config.team) : [])
                : [target];
            for (const stTarget of statusTargets) {
              pendingStatusApps.push({
                source: actor,
                target: stTarget,
                spec: {
                  ...app,
                  martialLevel: effectiveAction.martialLevel,
                  sectMultiplier: effectiveAction.sectMultiplier,
                  protectionMultiplier: app.target === 'target' && effectiveAction.kind === 'damage' && !effectiveAction.ignoreProtection ? protMultiplierForStatus : 1
                },
                eventKey: `${eventKey}|st|${app.buffId}|${stTarget.config.id}`
              });
            }
          }
          if (effectiveAction.dispel?.enabled && hitSucceeded) {
            const dispTarget = effectiveAction.dispel.target === 'self' ? actor : target;
            if (effectiveAction.dispel.target !== 'self' || targetIndex === 0) {
              pendingDispels.push({source: actor, target: dispTarget, spec: effectiveAction.dispel});
            }
          }
        });
        for (const item of pendingDispels) this.dispelStatuses(item.source, item.target, item.spec);
        for (const item of pendingStatusApps) this.applyStatus(item.source, item.target, item.spec, item.eventKey);
      }

      for (const unit of this.units) {
        const delta = aggregate.get(unit.config.id);
        if (!delta) continue;
        unit.runtime.shield = scratchShield.get(unit.config.id) || 0;
        const startHp = batchSnapshot.get(unit.config.id)?.hp ?? unit.runtime.hp;
        const unitMaxHp = effectiveConfig(unit).maxHp;
        if (unit.runtime.state === 'downed') {
          unit.runtime.dyingHits += delta.dyingHits;
          unit.runtime.stats.dyingHits += delta.dyingHits;
          if (delta.healing > 0) {
            const rescueResult = results.find(result => result.type === 'heal' && result.targetId === unit.config.id && result.rescue);
            if (rescueResult) {
              unit.runtime.state = 'standing';
              unit.runtime.hp = clamp(1 + delta.healing, 1, unitMaxHp);
              unit.runtime.dyingHits = 0;
              unit.runtime.stats.healingTaken += unit.runtime.hp - 1;
              unit.runtime.stats.effectiveHealingReceived += unit.runtime.hp - 1;
            }
          }
        } else {
          const beforeCap = startHp - delta.damage + delta.healing;
          unit.runtime.hp = clamp(beforeCap, 1, unitMaxHp);
          const effectiveHealing = Math.max(0, unit.runtime.hp - Math.max(1, startHp - delta.damage));
          unit.runtime.stats.healingTaken += delta.healing;
          unit.runtime.stats.effectiveHealingReceived += effectiveHealing;
          if (beforeCap <= 1 && unit.runtime.state === 'standing') {
            unit.runtime.hp = 1;
            if (descriptors[0]?.deferTerminal && this.currentAction) {
              this.currentAction.pendingDowned.add(unit.config.id);
            } else {
              unit.runtime.state = 'downed';
              unit.runtime.mainProgress = 0;
              if (unit.runtime.cast) {
                unit.runtime.reservedMp = Math.max(0, unit.runtime.reservedMp - unit.runtime.cast.action.mpCost);
                unit.runtime.cast = null;
              }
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
        const cap = unitMaxHp * this.formula.shieldMaxHpMultiplier;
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
          if (descriptors[0]?.deferTerminal && this.currentAction) {
            this.currentAction.pendingDeaths.add(unit.config.id);
          } else {
            unit.runtime.state = 'dead';
            unit.runtime.shield = 0;
            this.clearStatusesOnDeath(unit);
            this.emit({type: 'death', targetId: unit.config.id, message: `${unit.config.name}承受三次濒死打击，已经死亡`});
          }
        } else if (batchSnapshot.get(unit.config.id)?.state === 'standing' && unit.runtime.state === 'downed') {
          this.emit({type: 'downed', targetId: unit.config.id, message: `${unit.config.name}气血降至1，进入倒地`});
        }
      }
      return results;
    }

    calculateDamage(attacker, defender, action, descriptor, targetMultiplier, eventKey, opts = {}) {
      const probabilities = probabilitySet(attacker, defender, this.formula);
      const hit = {...probabilities.hit, ...rollProbability(probabilities.hit, this.formula, this.seed, `${eventKey}|hit`)};
      const crit = {...probabilities.crit, mode: this.formula.profile, random: null, roll: null, threshold: probabilities.crit.applied, success: false};
      const parry = {...probabilities.parry, mode: this.formula.profile, random: null, roll: null, threshold: probabilities.parry.applied, success: false};
      const protection = action.ignoreProtection
        ? {rawLayers: this.rawProtectionLayers(defender), breakLayers: 2, finalLayers: 0, multiplier: 1}
        : this.protectionContext(defender, action.breakLayers);
      const distance = this.distance(attacker, defender);
      const level = levelFactor(probabilities.levelDiff, this.formula);
      const ratios = normalizeRatios(action.externalRatio, action.internalRatio);
      const aStat = effectiveConfig(attacker);
      const dStat = effectiveConfig(defender);
      const externalTerm = Math.max(0, aStat.externalAttack + action.externalPower)
        / Math.max(0.000001, dStat.externalDefense + this.formula.externalDefenseConstant);
      const internalTerm = Math.max(0, aStat.internalAttack + action.internalPower)
        / Math.max(0.000001, dStat.internalDefense + this.formula.internalDefenseConstant);
      const moduleValue = this.formula.profile === 'legacy_exact'
        ? externalTerm + internalTerm
        : externalTerm * ratios.external + internalTerm * ratios.internal;
      const levelBase = this.formula.baseDamage + attacker.config.level * this.formula.baseDamagePerLevel;
      const variance = varianceRoll(this.formula, this.seed, `${eventKey}|variance`);
      let beforeCrit = levelBase * moduleValue * level.applied * this.formula.fixedDamageMultiplier
        * action.power * targetMultiplier + nonNegative(action.fixedValue, 0) + dStat.maxHp * nonNegative(action.percentMax, 0);
      const atkOutMult = nonNegative(effectiveConfig(attacker).outgoingDamageMultiplier, 1);
      const defInMult = nonNegative(effectiveConfig(defender).incomingDamageMultiplier, 1);
      if (!hit.success) {
        return {
          type: 'damage', actorId: attacker.config.id, targetId: defender.config.id,
          actionId: action.id, actionName: action.name, source: descriptor.source,
          distance, protection, probabilities, hit, crit, parry,
          warnings: [...probabilities.warnings, ...(ratios.warned ? ['内外功比例均为0，已按100%外功处理'] : [])],
          damage: {levelBase, externalTerm, internalTerm, externalRatio: ratios.external, internalRatio: ratios.internal, moduleValue, levelFactorRaw: level.raw, levelFactorApplied: level.applied, fixedMultiplier: this.formula.fixedDamageMultiplier, actionMultiplier: action.power, targetMultiplier, critMultiplier: 1, parryMultiplier: 1, varianceMultiplier: variance.multiplier, formationMultiplier: protection.multiplier, outgoingMultiplier: atkOutMult, incomingMultiplier: defInMult, beforeShield: 0, shieldAbsorbed: 0, hpDamage: 0, formationPrevented: 0, parryPrevented: 0}
        };
      }
      if (opts.forceCrit) crit.success = true;
      else if (action.canCrit) Object.assign(crit, rollProbability(probabilities.crit, this.formula, this.seed, `${eventKey}|crit`));
      if (action.canParry) Object.assign(parry, rollProbability(probabilities.parry, this.formula, this.seed, `${eventKey}|parry`));
      const critMultiplier = crit.success ? this.formula.critMultiplier : 1;
      const parryMultiplier = parry.success ? this.formula.parryDamageMultiplier : 1;
      const afterCrit = beforeCrit * critMultiplier;
      const afterParry = afterCrit * parryMultiplier;
      const parryPrevented = Math.max(0, afterCrit - afterParry);
      const afterVariance = afterParry * variance.multiplier;
      const afterFormation = afterVariance * protection.multiplier;
      const formationPrevented = Math.max(0, afterVariance - afterFormation);
      let beforeShield = afterFormation * atkOutMult * defInMult;
      if (this.formula.profile === 'legacy_exact') {
        const legacyBeforeVariance = beforeCrit * critMultiplier * parryMultiplier;
        const legacyMinimum = legacyBeforeVariance < 1 ? 1 : legacyBeforeVariance;
        beforeShield = Math.trunc(legacyMinimum * variance.multiplier * protection.multiplier * atkOutMult * defInMult);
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
          fixedMultiplier: this.formula.fixedDamageMultiplier, actionMultiplier: action.power,
          targetMultiplier, critMultiplier, parryMultiplier, varianceMultiplier: variance.multiplier,
          formationMultiplier: protection.multiplier, outgoingMultiplier: atkOutMult,
          incomingMultiplier: defInMult, beforeShield, shieldAbsorbed: 0, hpDamage: beforeShield,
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
      } else if (result.type === 'shield') {
        this.emit({...result, message: `${actor?.config.name || result.actorId}以${result.actionName}为${target?.config.name || result.targetId}提供${round(result.effectiveAmount, 1)}护盾`});
      } else if (result.type === 'utility') {
        this.emit({...result, message: `${actor?.config.name || result.actorId}施展【${result.actionName}】`});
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
        for (const team of ['ally', 'enemy']) {
          if (!(team === 'ally' ? allyDefeated : enemyDefeated)) continue;
          for (const unit of this.teamUnits(team)) {
            if (unit.runtime.state !== 'downed') continue;
            unit.runtime.state = 'dead';
            unit.runtime.shield = 0;
            this.emit({type: 'death', targetId: unit.config.id, reason: 'team_defeated',
              message: `${unit.config.name}所属阵营全员失去战斗能力，已经死亡`});
          }
        }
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
      const merged = {...unit.config, ...clone(patch)};
      if (patch.paperdoll && typeof patch.paperdoll === 'object') {
        merged.paperdoll = {...unit.config.paperdoll, ...patch.paperdoll};
      }
      if (patch.nativeStats && typeof patch.nativeStats === 'object') {
        merged.nativeStats = {...unit.config.nativeStats, ...patch.nativeStats};
      }
      if (patch.equipped && patch.basicAttackOverride === undefined) {
        const prevMain = String(unit.config.equipped?.mainWeapon || '');
        const prevOff = String(unit.config.equipped?.offWeapon || '');
        const nextMain = String(patch.equipped?.mainWeapon || '');
        const nextOff = String(patch.equipped?.offWeapon || '');
        if (prevMain !== nextMain || prevOff !== nextOff) merged.basicAttackOverride = null;
      }
      const next = normalizeUnit(merged, 0);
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
      this.refreshUnitEffective(unit, {syncFullResources: this.time === 0 && this.status === 'setup'});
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
      const unitMaxHp = effectiveConfig(unit).maxHp;
      const unitMaxMp = effectiveConfig(unit).maxMp;
      if (patch.state !== undefined && ['standing', 'downed', 'dead', 'escaped'].includes(patch.state)) {
        unit.runtime.state = patch.state;
        if (patch.state === 'standing') unit.runtime.hp = Math.min(unitMaxHp, Math.max(2, unit.runtime.hp));
        if (patch.state === 'downed') unit.runtime.hp = 1;
        if (patch.state === 'dead') {
          unit.runtime.hp = 1;
          unit.runtime.shield = 0;
        }
        if (patch.state !== 'standing') {
          unit.runtime.mainProgress = 0;
          if (unit.runtime.cast) {
            unit.runtime.reservedMp = Math.max(0, unit.runtime.reservedMp - unit.runtime.cast.action.mpCost);
            unit.runtime.cast = null;
          }
        }
      }
      if (patch.hp !== undefined) {
        unit.runtime.hp = clamp(patch.hp, 1, unitMaxHp);
        if (patch.state === undefined) {
          if (unit.runtime.hp <= 1 && unit.runtime.state === 'standing') unit.runtime.state = 'downed';
          else if (unit.runtime.hp > 1 && unit.runtime.state === 'downed') unit.runtime.state = 'standing';
        }
      }
      if (patch.mp !== undefined) unit.runtime.mp = clamp(patch.mp, 0, unitMaxMp);
      if (patch.shield !== undefined) unit.runtime.shield = clamp(patch.shield, 0, unitMaxHp * this.formula.shieldMaxHpMultiplier);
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
      this.refreshUnitEffective(unit, {syncFullResources: true});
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
        maxHp: effectiveConfig(unit).maxHp,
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

    getPresentation() {
      return this.currentAction ? {
        executionId: this.currentAction.descriptor.executionId,
        actorId: this.currentAction.descriptor.actor.config.id,
        targetId: this.currentAction.descriptor.targetId,
        actionId: this.currentAction.descriptor.action.id,
        source: this.currentAction.descriptor.source,
        clipId: this.currentAction.plan.clipId,
        durationMs: this.currentAction.plan.attackDurationMs,
        attackDurationMs: this.currentAction.plan.attackDurationMs,
        elapsedMs: this.currentAction.elapsedMs,
        attackElapsedMs: this.currentAction.attackElapsedMs,
        phase: this.currentAction.phase,
        reactionElapsedMs: this.currentAction.reactionElapsedMs,
        reactionDurationMs: this.currentAction.reactionDurationMs,
        resolvedSegments: this.currentAction.nextImpact,
        segmentCount: this.currentAction.plan.segments.length,
        ...(this.currentAction.plan.effectClips.length ? {effectInstances:this.currentAction.effectInstances.map(effect => ({...effect}))} : {})
      } : null;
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
        presentation: this.getPresentation(),
        pendingActionCount: this.pendingActions.length,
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
