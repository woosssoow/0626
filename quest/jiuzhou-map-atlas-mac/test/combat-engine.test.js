'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const {
  ALLY_UNIT_NAME_PRESETS,
  DEFAULT_FORMULA,
  ENEMY_UNIT_NAME_PRESETS,
  MARTIAL_LIBRARY,
  WEAPON_LIBRARY,
  WEAPON_PRESETS,
  BattleSimulation,
  actionFromMartialPreset,
  defaultScenario,
  defaultUnit,
  estimateWeaponDps,
  formationDisplayPositions,
  formationDisplayRows,
  martialPresetMatchesAction,
  normalizeAction,
  normalizeFormula,
  normalizeScenario,
  pickUniqueUnitNamePreset,
  probabilitySet,
  simulateScenario,
  summarizeBatch
} = require('../assets/combat-engine.js');

test('招式库提供32个标识、名称与专属演出均不重复的完整预设', () => {
  assert.equal(MARTIAL_LIBRARY.length, 32);
  assert.equal(new Set(MARTIAL_LIBRARY.map(item => item.id)).size, 32);
  assert.equal(new Set(MARTIAL_LIBRARY.map(item => item.name)).size, 32);
  assert.equal(new Set(MARTIAL_LIBRARY.map(item => item.presentationId)).size, 32);

  const required = [
    'id', 'revision', 'name', 'description', 'presentationId', 'presentationNote',
    'martialArtId', 'martialArtName', 'martialType', 'rootType', 'roleTags',
    'kind', 'releaseType', 'cooldown', 'mpCost', 'power', 'area', 'targetCount'
  ];
  MARTIAL_LIBRARY.forEach(item => {
    required.forEach(key => assert.ok(Object.hasOwn(item, key), `${item.name} 缺少 ${key}`));
    assert.match(item.id, /^[a-z][a-z0-9_]*$/);
    assert.equal(item.presentationId, `martial-${item.id.replace(/_/g, '-')}`);
    assert.ok(item.description.length >= 10);
    assert.ok(item.presentationNote.length >= 8);
    assert.ok(item.roleTags.length >= 2);
  });
});

test('招式库覆盖20个伤害、6个治疗与6个护盾预设', () => {
  assert.deepEqual(
    Object.fromEntries(['damage', 'heal', 'shield'].map(kind => [kind, MARTIAL_LIBRARY.filter(item => item.kind === kind).length])),
    {damage: 20, heal: 6, shield: 6}
  );
  assert.equal(MARTIAL_LIBRARY.filter(item => item.kind === 'heal' && item.rescue).length, 2);
  assert.ok(MARTIAL_LIBRARY.some(item => item.kind === 'damage' && item.area === 'single'));
  assert.ok(MARTIAL_LIBRARY.some(item => item.kind === 'damage' && item.area !== 'single'));
  assert.ok(MARTIAL_LIBRARY.some(item => item.kind === 'heal' && item.area === 'all'));
  assert.ok(MARTIAL_LIBRARY.some(item => item.kind === 'shield' && item.area === 'all'));
});

test('从只读预设复制出的招式互不污染且可拥有不同实例标识', () => {
  const preset = MARTIAL_LIBRARY.find(item => item.id === 'jinghong_sword');
  const first = actionFromMartialPreset(preset, 'skill_instance_a');
  const second = actionFromMartialPreset(preset.id, 'skill_instance_b');

  assert.equal(first.id, 'skill_instance_a');
  assert.equal(second.id, 'skill_instance_b');
  assert.equal(first.presetId, preset.id);
  assert.equal(first.presentationId, preset.presentationId);
  assert.equal(martialPresetMatchesAction(preset, first), true);
  assert.equal(martialPresetMatchesAction(preset.id, second), true);

  first.power += 9;
  first.roleTags.push('策划热改');
  assert.notEqual(first.power, preset.power);
  assert.equal(preset.roleTags.includes('策划热改'), false);
  assert.equal(second.roleTags.includes('策划热改'), false);
  assert.equal(martialPresetMatchesAction(preset, first), false);
  assert.equal(martialPresetMatchesAction(preset, second), true);
});

test('旧自定义招式与未知预设标识均可无损规范化', () => {
  const legacy = normalizeAction({id: 'legacy_action', name: '旧案招式', kind: 'heal', fixedValue: 30});
  assert.equal(legacy.presetId, '');
  assert.equal(legacy.presentationId, 'martial-custom');
  assert.equal(legacy.name, '旧案招式');
  assert.equal(legacy.kind, 'heal');

  const unknown = normalizeAction({
    id: 'unknown_action', presetId: 'retired_preset', presetRevision: 7,
    presentationId: 'martial-retired-look', martialArtName: '旧案绝学', roleTags: ['旧案', '兼容']
  });
  assert.equal(unknown.presetId, 'retired_preset');
  assert.equal(unknown.presetRevision, 7);
  assert.equal(unknown.presentationId, 'martial-retired-look');
  assert.equal(unknown.martialArtName, '旧案绝学');
  assert.deepEqual(unknown.roleTags, ['旧案', '兼容']);
});

test('武器库提供六类共48个不重复的完整预设', () => {
  assert.equal(WEAPON_LIBRARY.length, 48);
  assert.equal(new Set(WEAPON_LIBRARY.map(item => item.id)).size, 48);
  assert.equal(new Set(WEAPON_LIBRARY.map(item => item.name)).size, 48);
  for (const weaponType of Object.keys(WEAPON_PRESETS)) {
    assert.equal(WEAPON_LIBRARY.filter(item => item.weaponType === weaponType).length, 8);
  }
  const required = [
    'id', 'weaponType', 'name', 'description', 'recommendedPosition', 'interval',
    'range', 'breakLayers', 'power', 'externalPower', 'internalPower',
    'externalRatio', 'internalRatio', 'area', 'targetCount',
    'secondaryMultiplier', 'canCrit', 'canParry'
  ];
  WEAPON_LIBRARY.forEach(item => {
    required.forEach(key => assert.ok(Object.hasOwn(item, key), `${item.name} 缺少 ${key}`));
    assert.ok(item.interval > 0);
    assert.ok(item.range >= 1 && item.range <= 5);
    assert.ok(item.description.length >= 10);
  });
});

test('武器库秒伤只读推导且明确不计算会心', () => {
  const preset = WEAPON_LIBRARY.find(item => item.id === 'sword_heavy');
  const current = estimateWeaponDps(preset, DEFAULT_FORMULA);
  const exaggeratedCrit = estimateWeaponDps(preset, {...DEFAULT_FORMULA, critMultiplier: 99});
  assert.equal(current.critIncluded, false);
  assert.equal(current.dps, exaggeratedCrit.dps);
  assert.ok(current.dps > 0);
  assert.ok(current.expectedPerAttack > 0);
  assert.ok(current.attacksPerSecond > 0);
  const faster = estimateWeaponDps(preset, DEFAULT_FORMULA, {attackerConfig: {attackSpeedBonus: 1}});
  assert.ok(faster.dps > current.dps);
  assert.ok(faster.interval < current.interval);
});

test('武器库预设标识随单位配置保存，未知标识会被规范化移除', () => {
  const preset = WEAPON_LIBRARY.find(item => item.id === 'blade_horse');
  const known = normalizeScenario({
    id: 'weapon_preset_known',
    units: [
      {...defaultUnit('ally', 'front_center', 0, {isSelf: true}), id: 'ally', mainHand: {...preset, presetId: preset.id}},
      {...defaultUnit('enemy', 'front_center', 1), id: 'enemy'}
    ]
  });
  assert.equal(known.units[0].mainHand.presetId, preset.id);
  assert.equal(known.units[0].mainHand.name, preset.name);
  assert.equal(known.units[0].mainHand.interval, preset.interval);
  const unknown = normalizeScenario({...known, units: known.units.map((item, index) => index ? item : {...item, mainHand: {...item.mainHand, presetId: 'missing_weapon'}})});
  assert.equal(unknown.units[0].mainHand.presetId, '');
});

test('敌我随机称谓库各有60项、无重复并绑定合法武器', () => {
  for (const pool of [ALLY_UNIT_NAME_PRESETS, ENEMY_UNIT_NAME_PRESETS]) {
    assert.equal(pool.length, 60);
    assert.equal(new Set(pool.map(item => item.name)).size, pool.length);
    assert.ok(pool.every(item => ['fist', 'blade', 'sword', 'staff', 'whip', 'dart'].includes(item.weaponType)));
    for (const weaponType of ['fist', 'blade', 'sword', 'staff', 'whip', 'dart']) {
      assert.equal(pool.filter(item => item.weaponType === weaponType).length, 10);
    }
    assert.ok(pool.every(item => item.name.length <= 6 && !/我方单位|敌方单位|复制/.test(item.name)));
  }
  const enemyNames = new Set(ENEMY_UNIT_NAME_PRESETS.map(item => item.name));
  assert.equal(ALLY_UNIT_NAME_PRESETS.filter(item => enemyNames.has(item.name)).length, 0);
});

test('自动命名排除本方已有名称，并让称谓与默认武器一致', () => {
  const bladePresets = ALLY_UNIT_NAME_PRESETS.filter(item => item.weaponType === 'blade');
  const picked = pickUniqueUnitNamePreset('ally', [bladePresets[0].name], {weaponType: 'blade', random: () => 0});
  assert.deepEqual(picked, bladePresets[1]);

  const generated = defaultUnit('ally', 'front_center', 0, {
    usedNames: [bladePresets[0].name],
    weaponType: 'blade',
    random: () => 0
  });
  assert.equal(generated.name, bladePresets[1].name);
  assert.equal(generated.mainHand.weaponType, 'blade');
  assert.equal(generated.mainHand.name, '刀');
});

test('新建默认方案固定一个“自己”，并随机生成合理敌人', () => {
  const generated = defaultScenario({random: () => 0.5});
  assert.equal(generated.units.length, 2);
  const ally = generated.units.find(item => item.team === 'ally');
  const enemy = generated.units.find(item => item.team === 'enemy');
  assert.equal(ally.name, '自己');
  assert.equal(ally.type, 'player');
  assert.equal(ally.isSelf, true);
  assert.equal(ally.actions.length, 8);
  assert.deepEqual(ally.actions.map(action => action.presetId), [
    'jinghong_sword', 'water_dividing_stance', 'cloud_piercing_sword', 'gale_blade_sweep',
    'thunder_reverberation', 'meteor_chasing_moon', 'spring_wind_rain', 'golden_bell_guard'
  ]);
  assert.equal(ally.actions.filter(action => action.releaseType === 'cast').length, 4);
  assert.equal(ally.actions.filter(action => action.releaseType === 'instant').length, 4);
  assert.equal(ally.actions.find(action => action.presetId === 'thunder_reverberation').area, 'all');
  assert.equal(generated.units.filter(item => item.isSelf).length, 1);
  assert.ok(ENEMY_UNIT_NAME_PRESETS.some(item => item.name === enemy.name && item.weaponType === enemy.mainHand.weaponType));
  assert.equal(enemy.isSelf, false);
  assert.doesNotMatch(enemy.name, /^敌方单位\d+$/);
});

test('自动补满双方最大编队时名字不重复，非自己的显式名字保持不变', () => {
  for (const [team, count] of [['ally', 5], ['enemy', 9]]) {
    const used = [];
    for (let index = 0; index < count; index += 1) {
      const picked = pickUniqueUnitNamePreset(team, used, {random: () => 0});
      assert.ok(!used.includes(picked.name));
      used.push(picked.name);
    }
    assert.equal(new Set(used).size, count);
  }

  const explicit = normalizeScenario({
    id: 'explicit_names',
    name: '显式命名',
    units: [
      {...defaultUnit('ally', 'front_center', 0, {random: () => 0}), id: 'self_named', name: '自己', isSelf: true},
      {...defaultUnit('ally', 'front_left', 1, {random: () => 0}), id: 'ally_named', name: '策划自定义侠客'},
      {...defaultUnit('enemy', 'front_center', 1, {random: () => 0}), id: 'enemy_named', name: '策划自定义恶徒'}
    ]
  });
  assert.deepEqual(normalizeScenario(explicit), explicit);
  assert.deepEqual(explicit.units.map(item => item.name), ['自己', '策划自定义侠客', '策划自定义恶徒']);
  assert.deepEqual(explicit.units.map(item => item.isSelf), [true, false, false]);
});

test('规范化只保留一个显式自己，并把旧多玩家方案的首名友方迁移为自己', () => {
  const explicit = normalizeScenario({
    id: 'explicit_self',
    name: '显式自己',
    units: [
      {...defaultUnit('ally', 'front_left', 0, {random: () => 0}), id: 'ally_a', name: '青锋客'},
      {...defaultUnit('ally', 'front_center', 1, {random: () => 0}), id: 'ally_self', name: '错误自称', type: 'npc', isSelf: true},
      {...defaultUnit('ally', 'front_right', 2, {random: () => 0}), id: 'ally_extra_self', name: '第二候选', isSelf: true},
      {...defaultUnit('enemy', 'front_center', 3, {random: () => 0}), id: 'enemy_a'}
    ]
  });
  const explicitSelf = explicit.units.filter(item => item.isSelf);
  assert.equal(explicitSelf.length, 1);
  assert.equal(explicitSelf[0].id, 'ally_self');
  assert.equal(explicitSelf[0].name, '自己');
  assert.equal(explicitSelf[0].type, 'player');
  assert.equal(explicit.units.find(item => item.id === 'ally_extra_self').name, '第二候选');

  const legacy = normalizeScenario({
    id: 'legacy_multi_player',
    name: '旧多玩家方案',
    units: [
      {...defaultUnit('ally', 'front_left', 0, {random: () => 0}), id: 'legacy_player_a', name: '旧玩家甲', type: 'player', isSelf: undefined},
      {...defaultUnit('ally', 'front_center', 1, {random: () => 0}), id: 'legacy_player_b', name: '旧玩家乙', type: 'player', isSelf: undefined},
      {...defaultUnit('enemy', 'front_center', 2, {random: () => 0}), id: 'legacy_enemy'}
    ]
  });
  const legacyAllies = legacy.units.filter(item => item.team === 'ally');
  assert.equal(legacyAllies.filter(item => item.isSelf).length, 1);
  assert.equal(legacyAllies[0].id, 'legacy_player_a');
  assert.equal(legacyAllies[0].name, '自己');
  assert.equal(legacyAllies[0].type, 'player');
  assert.equal(legacyAllies[1].name, '旧玩家乙');
  assert.equal(legacyAllies[1].type, 'player');
  assert.equal(legacyAllies[1].isSelf, false);
});

test('旧方案初始资源字段被忽略，创建和重置统一满气血满内力零护盾', () => {
  const normalized = normalizeScenario({
    id: 'legacy_initial_resources',
    name: '旧初始资源方案',
    units: [
      unit('ally', 'ally', 'front_center', {
        maxHp: 900, maxMp: 300,
        initialHp: 1, initialMp: 20, initialShield: 500
      }),
      unit('enemy', 'enemy', 'front_center')
    ]
  });
  const config = normalized.units.find(item => item.id === 'ally');
  assert.equal(Object.hasOwn(config, 'initialHp'), false);
  assert.equal(Object.hasOwn(config, 'initialMp'), false);
  assert.equal(Object.hasOwn(config, 'initialShield'), false);

  const engine = new BattleSimulation(normalized);
  const ally = engine.getUnit('ally');
  assert.deepEqual(
    {hp: ally.runtime.hp, mp: ally.runtime.mp, shield: ally.runtime.shield, state: ally.runtime.state},
    {hp: 900, mp: 300, shield: 0, state: 'standing'}
  );
  engine.setRuntime('ally', {hp: 100, mp: 20, shield: 150, dyingHits: 2});
  ally.runtime.mainProgress = 0.75;
  ally.runtime.offProgress = 0.5;
  const reset = engine.reset().units.find(item => item.config.id === 'ally');
  assert.equal(engine.status, 'setup');
  assert.equal(engine.time, 0);
  assert.deepEqual(
    {hp: reset.runtime.hp, mp: reset.runtime.mp, shield: reset.runtime.shield, state: reset.runtime.state, dyingHits: reset.runtime.dyingHits},
    {hp: 900, mp: 300, shield: 0, state: 'standing', dyingHits: 0}
  );
  assert.equal(reset.runtime.mainProgress, 0);
  assert.equal(reset.runtime.offProgress, 0);
});

test('自己在引擎热改入口仍会兜底锁定名称、类型和身份', () => {
  const engine = new BattleSimulation(defaultScenario({random: () => 0}));
  const self = engine.units.find(item => item.config.isSelf);
  const updated = engine.updateUnit(self.config.id, {name: '被改名的剑客', type: 'npc', isSelf: false});

  assert.equal(updated.name, '自己');
  assert.equal(updated.type, 'player');
  assert.equal(updated.isSelf, true);
  assert.equal(engine.getUnit(self.config.id).config.name, '自己');
});

test('敌我九宫格视觉顺序使双方前阵都贴近交战线', () => {
  assert.deepEqual(formationDisplayRows('enemy'), ['back', 'middle', 'front']);
  assert.deepEqual(formationDisplayPositions('enemy'), [
    'back_left', 'back_center', 'back_right',
    'middle_left', 'middle_center', 'middle_right',
    'front_left', 'front_center', 'front_right'
  ]);
  assert.deepEqual(formationDisplayRows('ally'), ['front', 'middle', 'back']);
  assert.deepEqual(formationDisplayPositions('ally'), [
    'front_left', 'front_center', 'front_right',
    'middle_left', 'middle_center', 'middle_right',
    'back_left', 'back_center', 'back_right'
  ]);
});

function formula(overrides = {}) {
  return {
    ...DEFAULT_FORMULA,
    hitMin: 1,
    hitMax: 1,
    critMin: 0,
    critMax: 0,
    parryMin: 0,
    parryMax: 0,
    varianceMin: 1,
    varianceMax: 1,
    baseDamage: 100,
    baseDamagePerLevel: 0,
    fixedDamageMultiplier: 1,
    externalDefenseConstant: 100,
    internalDefenseConstant: 100,
    protectionMultipliers: [1, 0.75, 0.5],
    tickSeconds: 0.01,
    maxDuration: 30,
    energyReturnChance: 0,
    ...overrides
  };
}

function unit(id, team, position, overrides = {}) {
  return {
    id,
    name: id,
    team,
    position,
    level: 10,
    maxHp: 1000,
    maxMp: 0,
    externalAttack: 100,
    internalAttack: 100,
    externalDefense: 0,
    internalDefense: 0,
    hit: 100,
    dodge: 100,
    crit: 0,
    antiCrit: 100,
    parry: 0,
    mainHand: {
      enabled: true,
      weaponType: 'dart',
      interval: 2,
      range: 5,
      externalRatio: 50,
      internalRatio: 50
    },
    offHand: {enabled: false},
    actions: [],
    ...overrides
  };
}

function scenario(units, overrides = {}) {
  return normalizeScenario({
    id: 'test_scenario',
    name: '测试战斗',
    seed: 'fixed-seed',
    formula: formula(),
    units,
    ...overrides
  });
}

test('同一次群体招式的结果共享 executionId 并携带完整目标序号', () => {
  const engine = new BattleSimulation(scenario([
    unit('actor', 'ally', 'front_center', {maxMp: 200}),
    unit('enemy_front', 'enemy', 'front_center', {dodge: 0}),
    unit('enemy_middle', 'enemy', 'middle_center', {dodge: 0}),
    unit('enemy_back', 'enemy', 'back_center', {dodge: 0})
  ]));
  const action = actionFromMartialPreset('cloud_piercing_sword', 'cloud_piercing_instance');
  const events = [];
  engine.onEvent(event => events.push(event));

  engine.resolveBatch([{
    actor: engine.getUnit('actor'), action, targetId: 'enemy_front',
    executionId: 'execution-for-three-targets', source: 'skill'
  }]);

  const results = events.filter(event => event.type === 'damage' && event.actionId === action.id);
  assert.equal(results.length, 3);
  assert.deepEqual(results.map(event => event.executionId), Array(3).fill('execution-for-three-targets'));
  assert.deepEqual(results.map(event => event.targetIndex), [0, 1, 2]);
  assert.deepEqual(results.map(event => event.targetCount), [3, 3, 3]);
  results.forEach(event => {
    assert.equal(event.primaryTargetId, 'enemy_front');
    assert.deepEqual(event.targetIds, ['enemy_front', 'enemy_middle', 'enemy_back']);
    assert.equal(event.presetId, 'cloud_piercing_sword');
    assert.equal(event.presentationId, 'martial-cloud-piercing-sword');
  });
});

test('连续施展同一预设会生成不同而稳定的招式 executionId', () => {
  const engine = new BattleSimulation(scenario([
    unit('actor', 'ally', 'front_center', {maxMp: 200}),
    unit('enemy', 'enemy', 'front_center', {dodge: 0})
  ]));
  const actor = engine.getUnit('actor');
  const action = actionFromMartialPreset('jinghong_sword', 'same_action_instance');
  const first = engine.beginAction(actor, action);
  const second = engine.beginAction(actor, action);

  assert.equal(first.executionId, 'actor|skill|1');
  assert.equal(second.executionId, 'actor|skill|2');
  assert.notEqual(first.executionId, second.executionId);
});

test('自动选招跳过无有效需求的高优先级治疗与救治，不饿死后续攻击', () => {
  const ordinaryHeal = normalizeAction({
    id: 'ordinary_heal', name: '普通治疗', kind: 'heal', priority: 0,
    mpCost: 0, fixedValue: 20, ignoreDistance: true
  });
  const rescue = normalizeAction({
    id: 'rescue', name: '倒地救治', kind: 'heal', rescue: true, priority: 1,
    mpCost: 0, fixedValue: 20, ignoreDistance: true
  });
  const damage = normalizeAction({
    id: 'damage', name: '后续攻击', kind: 'damage', priority: 9,
    mpCost: 0, maxRange: 5
  });
  const engine = new BattleSimulation(scenario([
    unit('actor', 'ally', 'front_center', {maxMp: 200, actions: [ordinaryHeal, rescue, damage]}),
    unit('ally_target', 'ally', 'middle_center'),
    unit('enemy', 'enemy', 'front_center', {dodge: 0})
  ]));
  const actor = engine.getUnit('actor');
  const ally = engine.getUnit('ally_target');

  assert.equal(engine.chooseAutoAction(actor)?.id, 'damage', '全员满血且无人倒地时应继续选择攻击');
  ally.runtime.hp = ally.config.maxHp - 100;
  assert.equal(engine.chooseAutoAction(actor)?.id, 'ordinary_heal', '有受伤目标时普通治疗恢复优先级');
  ally.runtime.hp = 1;
  ally.runtime.state = 'downed';
  assert.equal(engine.chooseAutoAction(actor)?.id, 'rescue', '有倒地目标时救治恢复优先级');
});

function probabilityActor(config) {
  return {config: {
    level: 10,
    hit: 100,
    dodge: 100,
    crit: 100,
    antiCrit: 100,
    parry: 100,
    ...config
  }};
}

function damageResult(profile, ratios = {externalRatio: 50, internalRatio: 50}) {
  const engine = new BattleSimulation(scenario([
    unit('attacker', 'ally', 'front_center'),
    unit('defender', 'enemy', 'front_center', {dodge: 0})
  ], {formula: formula({profile})}));
  const attacker = engine.getUnit('attacker');
  const defender = engine.getUnit('defender');
  const action = normalizeAction({
    id: 'test_damage',
    name: '测试伤害',
    kind: 'damage',
    power: 1,
    maxRange: 5,
    canCrit: false,
    canParry: false,
    ...ratios
  });
  return engine.calculateDamage(
    attacker,
    defender,
    action,
    {source: 'skill'},
    1,
    `${profile}|damage`
  );
}

function runToEnd(engine) {
  if (engine.status === 'setup') engine.start();
  while (engine.status === 'running') engine.advance(engine.formula.tickSeconds);
  return engine.getSummary();
}

test('老案同级命中、会心、招架保留原始概率形状', () => {
  const attacker = probabilityActor();
  const defender = probabilityActor();
  const result = probabilitySet(attacker, defender, normalizeFormula({profile: 'legacy_exact'}));

  assert.equal(result.levelDiff, 0);
  assert.equal(result.hit.raw, 0.6);
  assert.equal(result.hit.applied, 0.6);
  assert.equal(result.crit.raw, -0.09999999999999998);
  assert.equal(result.crit.applied, result.crit.raw);
  assert.equal(result.parry.raw, 0.1);
  assert.equal(result.parry.applied, 0.1);
});

test('安全公式钳制极端概率，并在0分母时用50%中性比值', () => {
  const attacker = probabilityActor({level: 999, hit: 0, crit: 0});
  const defender = probabilityActor({level: 1, dodge: 0, antiCrit: 0, parry: 0});
  const safeFormula = normalizeFormula({
    profile: 'current_safe',
    hitMin: 0.05,
    hitMax: 0.95,
    critMin: 0,
    critMax: 0.75,
    critLevelRate: 0.01,
    parryMin: 0,
    parryMax: 0.5
  });
  const result = probabilitySet(attacker, defender, safeFormula);

  assert.equal(result.hit.applied, 0.95);
  assert.equal(result.crit.applied, 0.75);
  assert.equal(result.parry.applied, 0);
  assert.deepEqual(result.warnings, [
    '命中/闪避双方数值均为0，按中性比值50%处理',
    '会心/御心双方数值均为0，按中性比值50%处理',
    '招架/命中双方数值均为0，按中性比值50%处理'
  ]);

  const guarded = damageResult('current_safe');
  assert.ok(Number.isFinite(guarded.damage.beforeShield));
});

test('当前安全公式按50/50内外功加权，legacy_exact保留内外功全额相加', () => {
  const safe = damageResult('current_safe');
  const legacy = damageResult('legacy_exact');

  assert.equal(safe.hit.success, true);
  assert.equal(safe.damage.externalTerm, 1);
  assert.equal(safe.damage.internalTerm, 1);
  assert.equal(safe.damage.moduleValue, 1);
  assert.equal(safe.damage.beforeShield, 100);

  assert.equal(legacy.hit.success, true);
  assert.equal(legacy.damage.moduleValue, 2);
  assert.equal(legacy.damage.beforeShield, 200);
});

test('距离由双方纵深相加，保护层与破阵逐层抵消', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally_front', 'ally', 'front_center'),
    unit('attacker', 'ally', 'back_center'),
    unit('enemy_front', 'enemy', 'front_left'),
    unit('enemy_middle', 'enemy', 'middle_right'),
    unit('target', 'enemy', 'back_center')
  ]));
  const attacker = engine.getUnit('attacker');
  const target = engine.getUnit('target');

  assert.equal(engine.depthOf(attacker), 2);
  assert.equal(engine.depthOf(target), 2);
  assert.equal(engine.distance(attacker, target), 5);
  assert.deepEqual(engine.protectionContext(target, 0), {
    rawLayers: 2,
    breakLayers: 0,
    finalLayers: 2,
    multiplier: 0.5
  });
  assert.equal(engine.protectionContext(target, 1).multiplier, 0.75);
  assert.equal(engine.protectionContext(target, 2).multiplier, 1);

  engine.getUnit('enemy_front').runtime.state = 'downed';
  engine.getUnit('enemy_front').runtime.hp = 1;
  assert.equal(engine.rawProtectionLayers(target), 1, '倒地单位不再提供保护层');
});

test('同一方案与种子完全确定，分段运行也不改变结果', () => {
  const source = defaultScenario();
  source.formula.maxDuration = 120;
  const first = simulateScenario(source, {seed: 'deterministic'}).summary;
  const second = simulateScenario(source, {seed: 'deterministic'}).summary;
  assert.deepEqual(second, first);

  const segmented = new BattleSimulation(source, {seed: 'deterministic'});
  segmented.start();
  segmented.advance(1);
  segmented.pause();
  const pausedAt = segmented.time;
  segmented.advance(20);
  assert.equal(segmented.time, pausedAt, '暂停期间不推进模拟时间');
  segmented.resume();
  const segmentedSummary = runToEnd(segmented);
  assert.deepEqual(segmentedSummary, first);
});

test('同刻致命伤害先批量结算，双方同时倒地判平局', () => {
  const lethal = scenario([
    unit('ally', 'ally', 'front_center', {maxHp: 10, mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5, externalRatio: 50, internalRatio: 50}}),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10, mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5, externalRatio: 50, internalRatio: 50}})
  ]);
  const engine = new BattleSimulation(lethal);
  engine.start();
  engine.advance(1);

  assert.equal(engine.getUnit('ally').runtime.state, 'downed');
  assert.equal(engine.getUnit('enemy').runtime.state, 'downed');
  assert.equal(engine.getUnit('ally').runtime.hp, 1);
  assert.equal(engine.getUnit('enemy').runtime.hp, 1);
  assert.equal(engine.status, 'finished');
  assert.equal(engine.winner, 'draw');
  assert.match(engine.endReason, /同时/);
});

test('同刻治疗抵消伤害后不倒地，并把有效治疗记到施法者', () => {
  const engine = new BattleSimulation(scenario([
    unit('healer', 'ally', 'front_left'),
    unit('target', 'ally', 'front_center', {maxHp: 100}),
    unit('enemy', 'enemy', 'front_center')
  ]));
  const damage = normalizeAction({
    id: 'damage', kind: 'damage', power: 1, externalRatio: 100, internalRatio: 0,
    maxRange: 5, canCrit: false, canParry: false
  });
  const heal = normalizeAction({
    id: 'heal', kind: 'heal', power: 1, fixedValue: 0, percentMax: 0
  });
  const events = [];
  engine.onEvent(event => events.push(event));

  engine.resolveBatch([
    {actor: engine.getUnit('enemy'), action: damage, targetId: 'target', source: 'skill'},
    {actor: engine.getUnit('healer'), action: heal, targetId: 'target', source: 'skill'}
  ]);

  assert.equal(engine.getUnit('target').runtime.state, 'standing');
  assert.equal(engine.getUnit('target').runtime.hp, 100);
  assert.equal(engine.getUnit('target').runtime.stats.effectiveHealingReceived, 99);
  assert.equal(engine.getUnit('healer').runtime.stats.effectiveHealing, 99);
  const healEvent = events.find(event => event.type === 'heal');
  assert.equal(healEvent.effectiveAmount, 99);
  assert.match(healEvent.message, /恢复99气血/);
});

test('护盾事件与施法者统计只累计上限内实际生效的护盾', () => {
  const engine = new BattleSimulation(scenario([
    unit('provider', 'ally', 'front_left'),
    unit('target', 'ally', 'front_center', {maxHp: 600}),
    unit('enemy', 'enemy', 'front_center')
  ]));
  const target = engine.getUnit('target');
  target.runtime.shield = 1195;
  const shield = normalizeAction({
    id: 'shield', name: '测试护盾', kind: 'shield', power: 0,
    fixedValue: 98, percentMax: 0, ignoreDistance: true
  });
  const events = [];
  engine.onEvent(event => events.push(event));

  engine.resolveBatch([{
    actor: engine.getUnit('provider'), action: shield, targetId: 'target', source: 'skill'
  }]);

  const shieldEvent = events.find(event => event.type === 'shield');
  assert.equal(target.runtime.shield, 1200);
  assert.equal(shieldEvent.amount, 98, '保留理论值供策划调试');
  assert.equal(shieldEvent.effectiveAmount, 5, '事件明确实际生效值');
  assert.equal(engine.getUnit('provider').runtime.stats.shieldGiven, 5);
  assert.match(shieldEvent.message, /提供5护盾/);
});

test('倒地目标在同一批次承受三次有效打击后死亡', () => {
  const engine = new BattleSimulation(scenario([
    unit('attacker_a', 'ally', 'front_left'),
    unit('attacker_b', 'ally', 'front_center'),
    unit('attacker_c', 'ally', 'front_right'),
    unit('target', 'enemy', 'front_center'),
    unit('enemy_standing', 'enemy', 'back_center')
  ]));
  const target = engine.getUnit('target');
  target.runtime.state = 'downed';
  target.runtime.hp = 1;
  const action = normalizeAction({id: 'dying_hit', kind: 'damage', power: 1, maxRange: 5, canCrit: false, canParry: false});
  engine.resolveBatch(['attacker_a', 'attacker_b', 'attacker_c'].map(id => ({
    actor: engine.getUnit(id), action, targetId: 'target', source: 'skill'
  })));

  assert.equal(target.runtime.dyingHits, 3);
  assert.equal(target.runtime.state, 'dead');
  assert.ok(engine.events.some(event => event.type === 'death' && event.targetId === 'target'));
});

test('运行中修改攻速保留已完成进度，并按新间隔继续', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {mainHand: {enabled: true, weaponType: 'dart', interval: 2, range: 5}}),
    unit('enemy', 'enemy', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}})
  ]));
  engine.start();
  engine.advance(1);
  const ally = engine.getUnit('ally');
  assert.ok(Math.abs(ally.runtime.mainProgress - 0.5) < 1e-9);

  engine.updateUnit('ally', {attackSpeedBonus: 1});
  assert.ok(Math.abs(ally.runtime.mainProgress - 0.5) < 1e-9, '热改攻速不重置普攻进度百分比');
  assert.equal(engine.intervalFor(ally, 'main'), 1);

  engine.advance(0.49);
  assert.equal(ally.runtime.stats.attacks, 0);
  engine.advance(0.01);
  assert.equal(ally.runtime.stats.attacks, 1);
  assert.equal(ally.runtime.mainProgress, 0);
});

test('双持主副攻手按各自武器间隔独立推进与触发', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 2, range: 5},
      offHand: {enabled: true, weaponType: 'dart', interval: 4, range: 5}
    }),
    unit('enemy', 'enemy', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}})
  ]));
  engine.start();
  const ally = engine.getUnit('ally');

  engine.advance(1);
  assert.ok(Math.abs(ally.runtime.mainProgress - 0.5) < 1e-9);
  assert.ok(Math.abs(ally.runtime.offProgress - 0.25) < 1e-9);

  engine.advance(1);
  assert.equal(ally.runtime.stats.attacks, 1, '两秒时只有主攻手完成一次普攻');
  assert.equal(ally.runtime.mainProgress, 0);
  assert.ok(Math.abs(ally.runtime.offProgress - 0.5) < 1e-9);

  engine.advance(2);
  assert.equal(ally.runtime.stats.attacks, 3, '四秒时主攻手再次触发，副攻手独立完成首次普攻');
  assert.equal(ally.runtime.mainProgress, 0);
  assert.equal(ally.runtime.offProgress, 0);
});

test('主副攻手同刻命中同一目标时仍产生两条独立伤害事件', () => {
  const engine = new BattleSimulation(scenario([
    unit('self', 'ally', 'front_center', {
      isSelf: true,
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5},
      offHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5}
    }),
    unit('enemy', 'enemy', 'front_center', {
      maxHp: 1000,
      dodge: 0,
      mainHand: {enabled: false, weaponType: 'fist'}
    })
  ]));
  engine.start();
  engine.advance(1);

  const damageEvents = engine.events.filter(event => (
    event.type === 'damage' && event.actorId === 'self' && event.targetId === 'enemy'
  ));
  assert.equal(damageEvents.length, 2);
  assert.deepEqual(damageEvents.map(event => event.source).sort(), ['basic_main', 'basic_off']);
  assert.equal(new Set(damageEvents.map(event => event.id)).size, 2);
  assert.equal(engine.getUnit('self').runtime.stats.attacks, 2);
});

test('逐帧推进可跳过未使用的完整快照，同时保持默认返回兼容', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center'),
    unit('enemy', 'enemy', 'front_center')
  ]));
  assert.equal(engine.advance(0.1, {snapshot: false}), null);
  const snapshot = engine.advance(0.1);
  assert.equal(snapshot.status, 'running');
  assert.ok(Array.isArray(snapshot.events));
  assert.ok(Array.isArray(snapshot.units));
});

test('从待开始状态单步到下一事件后会停在暂停态', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5}}),
    unit('enemy', 'enemy', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}})
  ]));
  engine.stepToNextEvent();
  assert.equal(engine.status, 'paused');
  assert.ok(engine.events.some(event => event.type === 'damage'));
});

test('运行态分别记录主手、副手和技能最近实际目标，并在重置后清空', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 2, range: 5},
      offHand: {enabled: true, weaponType: 'dart', interval: 4, range: 5}
    }),
    unit('enemy_main', 'enemy', 'front_left'),
    unit('enemy_off', 'enemy', 'front_right')
  ]));
  const ally = engine.getUnit('ally');
  const mainAction = engine.basicAction(ally, 'main');
  const offAction = engine.basicAction(ally, 'off');

  engine.resolveBatch([{actor: ally, action: mainAction, targetId: 'missing_target', source: 'basic_main', hand: 'main'}]);
  assert.equal(ally.runtime.lastTargetId, '');
  assert.equal(ally.runtime.lastMainTargetId, '', '结算时失效的目标不应成为最近实际目标');

  engine.resolveBatch([
    {actor: ally, action: mainAction, targetId: 'enemy_main', source: 'basic_main', hand: 'main'},
    {actor: ally, action: offAction, targetId: 'enemy_off', source: 'basic_off', hand: 'off'}
  ]);

  assert.equal(ally.runtime.lastMainTargetId, 'enemy_main');
  assert.equal(ally.runtime.lastOffTargetId, 'enemy_off');
  assert.equal(ally.runtime.lastSkillTargetId, '');
  assert.equal(ally.runtime.lastTargetId, 'enemy_off', '旧字段继续记录最后一次实际结算目标');

  const skill = normalizeAction({id: 'test_skill_target', name: '试探招式', kind: 'damage', maxRange: 5});
  engine.resolveBatch([{actor: ally, action: skill, targetId: 'enemy_main', source: 'skill'}]);
  assert.equal(ally.runtime.lastSkillTargetId, 'enemy_main');
  assert.equal(ally.runtime.lastMainTargetId, 'enemy_main', '技能结算不覆盖主手目标');
  assert.equal(ally.runtime.lastOffTargetId, 'enemy_off', '技能结算不覆盖副手目标');

  const resetAlly = engine.reset().units.find(item => item.config.id === 'ally');
  assert.equal(resetAlly.runtime.lastTargetId, '');
  assert.equal(resetAlly.runtime.lastMainTargetId, '');
  assert.equal(resetAlly.runtime.lastOffTargetId, '');
  assert.equal(resetAlly.runtime.lastSkillTargetId, '');
});

test('热改眩晕会中断读条、返还预留内力并产生两秒收招', () => {
  const castAction = normalizeAction({
    id: 'long_cast', name: '长读条', kind: 'damage', releaseType: 'cast', castTime: 5,
    mpCost: 50, cooldown: 8, maxRange: 5
  });
  const engine = new BattleSimulation(scenario([
    unit('caster', 'ally', 'front_center', {maxMp: 100, actions: [castAction]}),
    unit('enemy', 'enemy', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}})
  ]));
  engine.start();
  engine.advance(0.01);
  const caster = engine.getUnit('caster');
  assert.ok(caster.runtime.cast);
  assert.equal(caster.runtime.reservedMp, 50);

  engine.updateUnit('caster', {stunned: true});
  assert.equal(caster.runtime.cast, null);
  assert.equal(caster.runtime.reservedMp, 0);
  assert.ok(caster.runtime.gcdEnd >= engine.time + 2);
  assert.ok(caster.runtime.recoveryEnd >= engine.time + 2);
  assert.ok(engine.events.some(event => event.type === 'action_interrupted'));
});

test('运行中直接修改气血与生命状态会立即改变倒地、复起和死亡', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center'),
    unit('enemy', 'enemy', 'front_center')
  ]));
  engine.start();
  const ally = engine.getUnit('ally');

  engine.setRuntime('ally', {hp: 1});
  assert.equal(ally.runtime.state, 'downed');
  engine.setRuntime('ally', {hp: 50});
  assert.equal(ally.runtime.state, 'standing');
  engine.setRuntime('ally', {state: 'downed', dyingHits: 3});
  assert.equal(ally.runtime.state, 'dead');
  assert.equal(ally.runtime.shield, 0);
});

test('主副攻手没有合法目标时分别发出可定位到对应进度条的事件', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally_front', 'ally', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}}),
    unit('attacker', 'ally', 'back_center', {
      targetPolicy: 'locked', lockedTargetId: 'enemy_back',
      mainHand: {enabled: true, weaponType: 'sword', interval: 0.05, range: 1},
      offHand: {enabled: true, weaponType: 'sword', interval: 0.05, range: 1}
    }),
    unit('enemy_front', 'enemy', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}}),
    unit('enemy_back', 'enemy', 'back_center', {mainHand: {enabled: false, weaponType: 'fist'}})
  ]));
  engine.start();
  engine.advance(1);

  const failures = engine.events.filter(event => event.type === 'no_target' && event.actorId === 'attacker');
  assert.deepEqual([...new Set(failures.map(event => event.hand))].sort(), ['main', 'off']);
  assert.deepEqual([...new Set(failures.map(event => event.source))].sort(), ['basic_main', 'basic_off']);
  assert.ok(failures.every(event => event.reason === 'no_legal_target'));
  assert.ok(failures.every(event => !event.targetId), '无合法目标事件不能伪装成闪避或招架结果');
});

test('战斗中可新增、换位与移除单位，移除最后一名敌人立即判胜', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center'),
    unit('enemy', 'enemy', 'front_center')
  ]));
  engine.start();

  const added = engine.addUnit(unit('reinforcement', 'ally', 'back_left'));
  assert.equal(added.position, 'back_left');
  assert.equal(engine.getUnit('reinforcement').runtime.mainProgress, 0);

  engine.moveUnit('reinforcement', 'front_center');
  assert.equal(engine.getUnit('reinforcement').config.position, 'front_center');
  assert.equal(engine.getUnit('ally').config.position, 'back_left', '占用阵位时双方交换');

  assert.throws(() => engine.addUnit(unit('duplicate_slot', 'ally', 'front_center')), /已有单位/);
  engine.removeUnit('enemy');
  assert.equal(engine.status, 'finished');
  assert.equal(engine.winner, 'ally');
  assert.match(engine.endReason, /敌方/);
});

test('空队不能开战，运行后双方都被移空则判平局', () => {
  const emptyEnemy = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center')
  ]));
  assert.equal(emptyEnemy.start(), false);
  assert.equal(emptyEnemy.status, 'setup');

  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center'),
    unit('enemy', 'enemy', 'front_center')
  ]));
  engine.start();
  // 用同一结算边界模拟双方同时离场，再统一检查胜负。
  const allyIndex = engine.units.findIndex(item => item.config.id === 'ally');
  const enemyIndex = engine.units.findIndex(item => item.config.id === 'enemy');
  engine.units.splice(Math.max(allyIndex, enemyIndex), 1);
  engine.units.splice(Math.min(allyIndex, enemyIndex), 1);
  engine.checkEnd();
  assert.equal(engine.status, 'finished');
  assert.equal(engine.winner, 'draw');
});

test('批量摘要计算胜率、时长分位数和单位均值', () => {
  const results = [
    {
      winner: 'ally', duration: 10,
      units: [{id: 'hero', name: '侠客', team: 'ally', state: 'standing', damageDealt: 100, effectiveHealing: 20, attacks: 10, hits: 8, crits: 2, parries: 1}]
    },
    {
      winner: 'enemy', duration: 20,
      units: [{id: 'hero', name: '侠客', team: 'ally', state: 'downed', damageDealt: 50, effectiveHealing: 0, attacks: 5, hits: 2, crits: 0, parries: 0}]
    },
    {
      winner: 'draw', duration: 30,
      units: [{id: 'hero', name: '侠客', team: 'ally', state: 'standing', damageDealt: 150, effectiveHealing: 10, attacks: 15, hits: 10, crits: 3, parries: 2}]
    }
  ];
  const summary = summarizeBatch(results);
  const hero = summary.units.find(item => item.id === 'hero');

  assert.deepEqual(summary.wins, {ally: 1, enemy: 1, draw: 1});
  assert.equal(summary.winRates.ally, 1 / 3);
  assert.deepEqual(summary.duration, {average: 20, p10: 10, p50: 20, p90: 20});
  assert.equal(hero.survivalRate, 2 / 3);
  assert.equal(hero.averageDamage, 100);
  assert.equal(hero.averageHealing, 10);
  assert.equal(hero.hitRate, 20 / 30);
  assert.equal(hero.critRateOnHit, 5 / 20);
  assert.equal(hero.parryRateOnHit, 3 / 20);

  assert.deepEqual(summarizeBatch([]), {
    count: 0,
    wins: {ally: 0, enemy: 0, draw: 0},
    winRates: {ally: 0, enemy: 0, draw: 0},
    duration: {average: 0, p10: 0, p50: 0, p90: 0},
    units: []
  });
});
