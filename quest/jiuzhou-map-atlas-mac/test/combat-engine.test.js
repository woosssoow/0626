'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const CombatEngine = require('../assets/combat-engine.js');
const CombatEquipment = require('../assets/combat-equipment.js');
const {
  ALLY_UNIT_NAME_PRESETS,
  DEFAULT_FORMULA,
  ENEMY_UNIT_NAME_PRESETS,
  MARTIAL_LIBRARY,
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
} = CombatEngine;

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
  assert.equal(normalizeAction({weaponUsage: 'off'}).weaponUsage, 'main');
  assert.equal(normalizeAction({weaponUsage: 'both'}).weaponUsage, 'main');
  assert.equal(normalizeAction({weaponUsage: 'none'}).weaponUsage, 'none');
});

test('旧技能副手来源标记归一为唯一主要武器并写入结算事件', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center'),
    unit('enemy', 'enemy', 'front_center', {dodge: 0})
  ]));
  const action = normalizeAction({id: 'legacy_off_skill', weaponUsage: 'off', maxRange: 5});
  engine.resolveBatch([{actor: engine.getUnit('ally'), action, targetId: 'enemy', source: 'skill'}]);
  const result = engine.events.find(event => event.type === 'damage' && event.actionId === action.id);
  assert.equal(result?.weaponUsage, 'main');
});

test('独立武器库已移除，普攻武器统一由13槽装备推导且默认空手拳脚', () => {
  assert.equal(CombatEngine.WEAPON_LIBRARY, undefined);
  const fresh = defaultUnit('ally', 'front_center', 0, {isSelf: true});
  assert.deepEqual(fresh.equipped, {});
  assert.equal(fresh.mainHand.weaponType, 'fist');
  assert.equal(fresh.mainHand.interval, 2);
  assert.equal(fresh.mainHand.range, 1);
  assert.equal(fresh.offHand.enabled, false);

  const itemStore = {
    items: [
      {
        id: 'item_sword_1', name: '寒霜剑', slot: '主武器', weaponCategory: '剑', handType: '单手',
        quality: '紫', levelReq: 10,
        combatProfile: {interval: 2.1, range: 2, power: 1.25, externalRatio: 80, internalRatio: 20}
      },
      {
        id: 'item_fist_1', name: '铁指虎', slot: '主武器', weaponCategory: '拳套', handType: '双手',
        quality: '蓝', levelReq: 10,
        combatProfile: {interval: 1.6, range: 1, power: 1.15, externalRatio: 100, internalRatio: 0}
      }
    ],
    sets: []
  };

  // 空装备槽时，即使旧存档主手残留剑数值，传入物品库后严格回退空手拳脚
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      equipped: {},
      mainHand: {enabled: true, weaponType: 'sword', name: '残留老武器', interval: 0.5, range: 5, power: 9}
    }),
    unit('enemy', 'enemy', 'front_center')
  ]), {itemStoreData: itemStore});
  assert.equal(engine.getUnit('ally').config.mainHand.weaponType, 'fist');
  assert.equal(engine.getUnit('ally').config.mainHand.name, '拳脚');
  assert.equal(engine.getUnit('ally').config.mainHand.interval, 2);

  // 穿戴主武器剑后严格推导为剑参数
  engine.updateUnit('ally', {equipped: {mainWeapon: 'item_sword_1'}});
  assert.equal(engine.getUnit('ally').config.mainHand.weaponType, 'sword');
  assert.equal(engine.getUnit('ally').config.mainHand.name, '寒霜剑');
  assert.equal(engine.getUnit('ally').config.mainHand.interval, 2.1);

  // 穿戴拳套（weaponType === 'fist' 但带 sourceItemId）必须识别为已装备主武器
  engine.updateUnit('ally', {equipped: {mainWeapon: 'item_fist_1'}});
  const fistPrimary = engine.primaryBasicHand(engine.getUnit('ally'));
  assert.equal(fistPrimary.slot, 'main');
  assert.equal(fistPrimary.hand.sourceItemId, 'item_fist_1');
  assert.equal(fistPrimary.hand.name, '铁指虎');
  assert.equal(fistPrimary.hand.interval, 1.6);
});

test('装备武器秒伤只读推导且明确不计算会心', () => {
  const heavySword = CombatEquipment.handPatchFromEquippedWeapon({
    id: 'heavy_sword_test', name: '玄铁重剑', slot: '主武器', weaponCategory: '剑', handType: '双手',
    combatProfile: {interval: 3.6, range: 2, power: 1.82, externalPower: 12, externalRatio: 100, internalRatio: 0}
  });
  const current = estimateWeaponDps(heavySword, DEFAULT_FORMULA);
  const exaggeratedCrit = estimateWeaponDps(heavySword, {...DEFAULT_FORMULA, critMultiplier: 99});
  assert.equal(current.critIncluded, false);
  assert.equal(current.dps, exaggeratedCrit.dps);
  assert.ok(current.dps > 0);
  assert.ok(current.expectedPerAttack > 0);
  assert.ok(current.attacksPerSecond > 0);
  const faster = estimateWeaponDps(heavySword, DEFAULT_FORMULA, {attackerConfig: {attackSpeedBonus: 1}});
  assert.ok(faster.dps > current.dps);
  assert.ok(faster.interval < current.interval);
  const legacyOffhand = estimateWeaponDps(heavySword, {...DEFAULT_FORMULA, offhandMultiplierMax: 0.01}, {
    hand: 'off', attackerConfig: {offhandDamageMultiplier: 0.01}
  });
  assert.equal(legacyOffhand.dps, current.dps, '旧副手倍率不得降低唯一普攻武器的收益');
  assert.equal(Object.hasOwn(legacyOffhand, 'handMultiplier'), false);
});

test('临时覆盖普攻参数生效且更换武器后自动清除，不污染物品库', () => {
  const itemStore = {
    items: [
      {
        id: 'item_blade_a', name: '雁翎刀', slot: '主武器', weaponCategory: '刀', handType: '单手',
        combatProfile: {interval: 2.4, range: 2, power: 1.08}
      },
      {
        id: 'item_sword_b', name: '青锋剑', slot: '主武器', weaponCategory: '剑', handType: '单手',
        combatProfile: {interval: 2.0, range: 2, power: 1.0}
      }
    ],
    sets: []
  };
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {equipped: {mainWeapon: 'item_blade_a'}}),
    unit('enemy', 'enemy', 'front_center')
  ]), {itemStoreData: itemStore});

  engine.updateUnit('ally', {basicAttackOverride: {interval: 1.2, power: 1.9, range: 4}});
  const overridden = engine.getUnit('ally');
  assert.equal(overridden.config.mainHand.interval, 1.2);
  assert.equal(overridden.config.mainHand.power, 1.9);
  assert.equal(overridden.config.mainHand.range, 4);
  assert.equal(itemStore.items[0].combatProfile.interval, 2.4, '临时覆盖不得反向修改物品库数据');

  // 更换主武器后自动清除临时覆盖
  engine.updateUnit('ally', {equipped: {mainWeapon: 'item_sword_b'}});
  const swapped = engine.getUnit('ally');
  assert.equal(swapped.config.basicAttackOverride, null);
  assert.equal(swapped.config.mainHand.name, '青锋剑');
  assert.equal(swapped.config.mainHand.interval, 2.0);
  assert.equal(swapped.config.mainHand.power, 1.0);
});

test('敌我随机称谓库各有70项、无重复并绑定合法武器', () => {
  for (const pool of [ALLY_UNIT_NAME_PRESETS, ENEMY_UNIT_NAME_PRESETS]) {
    assert.equal(pool.length, 70);
    assert.equal(new Set(pool.map(item => item.name)).size, pool.length);
    assert.ok(pool.every(item => ['fist', 'blade', 'sword', 'staff', 'spear', 'whip', 'dart'].includes(item.weaponType)));
    for (const weaponType of ['fist', 'blade', 'sword', 'staff', 'spear', 'whip', 'dart']) {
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

test('长枪装备保留枪类别、三格射程和两段普攻标记', () => {
  const spearHand = CombatEquipment.handPatchFromEquippedWeapon({
    id: 'item_spear_long', name: '长枪', slot: '主武器', weaponCategory: '枪', handType: '双手',
    combatProfile: {interval: 2.8, range: 3, power: 1.2, externalRatio: 100, internalRatio: 0}
  });
  assert.equal(WEAPON_PRESETS.spear.name, '枪');
  const generated = defaultUnit('ally', 'middle_left', 0, {weaponType: 'spear', random: () => 0});
  assert.equal(generated.mainHand.weaponType, 'spear');
  assert.equal(generated.mainHand.name, '枪');
  const configured = scenario([
    unit('spear_actor', 'ally', 'front_center', {
      mainHand: {...spearHand, enabled: true},
      basicSegments: [{power: 0.5, markerId: 'thrust_one'}, {power: 0.5, markerId: 'thrust_two'}]
    }),
    unit('target', 'enemy', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}})
  ]);
  const hand = configured.units[0].mainHand;
  assert.equal(hand.weaponType, 'spear');
  assert.equal(hand.name, '长枪');
  assert.equal(hand.range, 3);
  assert.equal(hand.sourceItemId, 'item_spear_long');
  assert.deepEqual(configured.units[0].basicSegments.map(segment => segment.markerId), ['thrust_one', 'thrust_two']);
  assert.ok(estimateWeaponDps(spearHand).dps > 0);
  const engine = new BattleSimulation(configured);
  engine.start();
  engine.advance(hand.interval);
  assert.ok(engine.events.some(event => event.type === 'action_start' && event.actorId === 'spear_actor' && event.source === 'basic_main'));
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
  const reset = engine.reset().units.find(item => item.config.id === 'ally');
  assert.equal(engine.status, 'setup');
  assert.equal(engine.time, 0);
  assert.deepEqual(
    {hp: reset.runtime.hp, mp: reset.runtime.mp, shield: reset.runtime.shield, state: reset.runtime.state, dyingHits: reset.runtime.dyingHits},
    {hp: 900, mp: 300, shield: 0, state: 'standing', dyingHits: 0}
  );
  assert.equal(reset.runtime.mainProgress, 0);
  assert.equal(Object.hasOwn(reset.runtime, 'offProgress'), false);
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

test('左右镜像九宫格的前阵都贴近交战线，左右列依次显示在上中下', () => {
  assert.deepEqual(formationDisplayRows('enemy'), ['front', 'middle', 'back']);
  assert.deepEqual(formationDisplayPositions('enemy'), [
    'front_left', 'middle_left', 'back_left',
    'front_center', 'middle_center', 'back_center',
    'front_right', 'middle_right', 'back_right'
  ]);
  assert.deepEqual(formationDisplayRows('ally'), ['back', 'middle', 'front']);
  assert.deepEqual(formationDisplayPositions('ally'), [
    'back_left', 'middle_left', 'front_left',
    'back_center', 'middle_center', 'front_center',
    'back_right', 'middle_right', 'front_right'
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

test('legacy整数概率的0%不会因为第0号点位而误触发', () => {
  const engine = new BattleSimulation(scenario([
    unit('attacker', 'ally', 'front_center', {hit: 100, crit: 100}),
    unit('defender', 'enemy', 'front_center', {dodge: 0, antiCrit: 100})
  ], {formula: formula({profile: 'legacy_exact', critOffset: 0.5})}));
  const attacker = engine.getUnit('attacker');
  const defender = engine.getUnit('defender');
  const action = normalizeAction({
    id: 'legacy_zero_crit',
    name: '旧案零会心',
    kind: 'damage',
    power: 1,
    maxRange: 5,
    canCrit: true,
    canParry: false
  });

  const critResults = [];
  for (let index = 0; index < 200; index += 1) {
    engine.seed = `legacy-zero-crit-${index}`;
    critResults.push(engine.calculateDamage(
      attacker,
      defender,
      action,
      {source: 'skill'},
      1,
      `legacy-zero-crit-${index}`
    ).crit.success);
  }
  assert.equal(critResults.some(Boolean), false);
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

test('同刻致命伤害按种子先后串行结算，先手击倒并终结对方后结束战局', () => {
  const lethal = scenario([
    unit('ally', 'ally', 'front_center', {maxHp: 10, mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5, externalRatio: 50, internalRatio: 50}}),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10, mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5, externalRatio: 50, internalRatio: 50}})
  ]);
  const engine = new BattleSimulation(lethal);
  engine.start();
  engine.advance(1);

  const damageEvents = engine.events.filter(event => event.type === 'damage');
  assert.equal(damageEvents.length, 1);
  assert.deepEqual([engine.getUnit('ally').runtime.state, engine.getUnit('enemy').runtime.state].sort(), ['dead', 'standing']);
  assert.equal(engine.status, 'finished');
  assert.equal(engine.winner, damageEvents[0].actorId);
});

test('同刻排队的普攻在前手击倒后优先补刀合法倒地目标', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally_a', 'ally', 'front_left', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5}
    }),
    unit('ally_b', 'ally', 'front_right', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5}
    }),
    unit('enemy_a', 'enemy', 'front_center', {maxHp: 10, basicBlocked: true}),
    unit('enemy_b', 'enemy', 'front_right', {maxHp: 10000, basicBlocked: true})
  ]));
  engine.start();
  engine.advance(1);
  const hits = engine.events.filter(event => event.type === 'damage');
  assert.deepEqual(hits.map(event => event.targetId), ['enemy_a', 'enemy_a']);
  assert.equal(engine.getUnit('enemy_a').runtime.state, 'downed');
  assert.equal(engine.getUnit('enemy_a').runtime.dyingHits, 1);
  assert.equal(engine.getUnit('enemy_b').runtime.state, 'standing');
});

test('同刻排队的自动瞬发伤害招式在实际开始时重选倒地目标', () => {
  const action = normalizeAction({
    id: 'auto_strike', name: '试探攻击', kind: 'damage', releaseType: 'instant',
    auto: true, cooldown: 30, mpCost: 0, power: 1, maxRange: 5
  });
  const engine = new BattleSimulation(scenario([
    unit('ally_a', 'ally', 'front_left', {basicBlocked: true, actions: [action]}),
    unit('ally_b', 'ally', 'front_right', {basicBlocked: true, actions: [action]}),
    unit('enemy_downed_first', 'enemy', 'front_center', {maxHp: 10, basicBlocked: true}),
    unit('enemy_standing', 'enemy', 'front_right', {maxHp: 10000, basicBlocked: true})
  ]), {presentationPlanner() {
    return {durationMs: 100, impacts: [{segmentIndex: 0, atMs: 50}]};
  }});

  engine.start();
  engine.tick(0.01);
  assert.equal(engine.getSnapshot().pendingActionCount, 1, '两招应在同一时刻先入队');
  engine.tick(0.2);
  assert.deepEqual(engine.events.filter(event => event.type === 'damage' && event.source === 'skill')
    .map(event => event.targetId), ['enemy_downed_first', 'enemy_downed_first']);
  assert.equal(engine.getUnit('enemy_downed_first').runtime.dyingHits, 1);
  assert.equal(engine.getUnit('enemy_standing').runtime.state, 'standing');
});

test('已开始读条的招式继续攻击起手时锁定的目标', () => {
  const instant = normalizeAction({
    id: 'instant_strike', kind: 'damage', releaseType: 'instant',
    auto: true, cooldown: 30, mpCost: 0, power: 1, maxRange: 5
  });
  const cast = normalizeAction({
    id: 'cast_strike', kind: 'damage', releaseType: 'cast', castTime: 0.1,
    auto: true, cooldown: 30, mpCost: 0, power: 1, maxRange: 5
  });
  const engine = new BattleSimulation(scenario([
    unit('instant_actor', 'ally', 'front_left', {
      basicBlocked: true, targetPolicy: 'locked', lockedTargetId: 'enemy_to_down', actions: [instant]
    }),
    unit('cast_actor', 'ally', 'front_right', {basicBlocked: true, actions: [cast]}),
    unit('enemy_standing', 'enemy', 'front_center', {maxHp: 10000, basicBlocked: true}),
    unit('enemy_to_down', 'enemy', 'middle_center', {maxHp: 10, basicBlocked: true})
  ]), {presentationPlanner() {
    return {durationMs: 100, impacts: [{segmentIndex: 0, atMs: 50}]};
  }});

  engine.start();
  engine.tick(0.01);
  assert.equal(engine.events.find(event => event.type === 'cast_start')?.targetId, 'enemy_standing');
  engine.tick(0.1);
  assert.equal(engine.getUnit('enemy_to_down').runtime.state, 'downed');
  assert.equal(engine.selectTarget(engine.getUnit('cast_actor'), cast)?.config.id, 'enemy_to_down',
    '此时若重新自动选敌会选中倒地者');
  engine.tick(0.2);
  assert.equal(engine.events.find(event => event.type === 'damage' && event.actorId === 'cast_actor')?.targetId,
    'enemy_standing');
});

test('自动攻击集中选择距离内濒死次数最多的倒地者，锁定和距离仍优先', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally_a', 'ally', 'front_left'),
    unit('ally_b', 'ally', 'front_right'),
    unit('standing', 'enemy', 'front_center'),
    unit('downed_front', 'enemy', 'front_left'),
    unit('downed_back', 'enemy', 'back_center')
  ]));
  engine.setRuntime('downed_front', {state: 'downed', hp: 1, dyingHits: 1});
  engine.setRuntime('downed_back', {state: 'downed', hp: 1, dyingHits: 2});
  const first = engine.getUnit('ally_a');
  const second = engine.getUnit('ally_b');
  assert.equal(engine.selectTarget(first, engine.basicAction(first))?.config.id, 'downed_back');
  assert.equal(engine.selectTarget(second, engine.basicAction(second))?.config.id, 'downed_back',
    '两个自动单位应集中同一个可达倒地目标');

  engine.getUnit('downed_back').runtime.dyingHits = 1;
  assert.equal(engine.selectTarget(first, engine.basicAction(first))?.config.id, 'downed_front',
    '濒死次数相同时按稳定阵位顺序选择');
  first.config.targetPolicy = 'locked';
  first.config.lockedTargetId = 'standing';
  assert.equal(engine.selectTarget(first, engine.basicAction(first))?.config.id, 'standing',
    '人工锁定不被自动补刀覆盖');

  engine.getUnit('downed_front').runtime.state = 'dead';
  const closeAttack = normalizeAction({id: 'close_attack', kind: 'damage', minRange: 1, maxRange: 1});
  assert.equal(engine.selectTarget(second, closeAttack)?.config.id, 'standing',
    '够不到倒地目标时仍可正常攻击合法站立目标');
});

test('双方全倒地时各自死亡再判平局，逃跑不产生死亡', () => {
  const draw = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center'),
    unit('enemy', 'enemy', 'front_center')
  ]));
  for (const member of draw.units) {
    member.runtime.state = 'downed';
    member.runtime.hp = 1;
  }
  draw.start();
  draw.checkEnd();
  assert.equal(draw.winner, 'draw');
  assert.deepEqual(draw.units.map(member => member.runtime.state), ['dead', 'dead']);
  assert.deepEqual(draw.events.filter(event => ['death', 'battle_end'].includes(event.type))
    .map(event => event.type), ['death', 'death', 'battle_end']);

  const escape = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center'),
    unit('enemy', 'enemy', 'front_center')
  ]));
  escape.start();
  escape.setRuntime('enemy', {state: 'escaped'});
  assert.equal(escape.winner, 'ally');
  assert.equal(escape.events.some(event => event.type === 'death'), false);
});

test('单位分别保存 PRO 动作绑定和明确的普攻段配置', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      paperdoll: {stance: 'idle_sword', attack: 'slash_2', hit: 'hit_1', dodge: 'dodge_1', parry: 'parry_1'},
      basicSegments: [{power: 0.4, markerId: 'impact_a'}, {power: 0.6, markerId: 'impact_b'}]
    }),
    unit('enemy', 'enemy', 'front_center')
  ]));
  const ally = engine.getUnit('ally');
  assert.deepEqual(ally.config.basicSegments, [
    {power: 0.4, markerId: 'impact_a'}, {power: 0.6, markerId: 'impact_b'}
  ]);
  assert.equal(ally.config.paperdoll.attack, 'slash_2');
  assert.equal(ally.config.paperdoll.hit, '');
  assert.equal(ally.config.paperdoll.hitTorso, 'hit_1');
  assert.equal(ally.config.paperdoll.dodge, '');
  assert.equal(ally.config.paperdoll.dodgeTorso, 'dodge_1');
  assert.equal(ally.config.paperdoll.parry, '');
  assert.equal(ally.config.paperdoll.parryTorso, 'parry_1');
  engine.updateUnit('ally', {paperdoll: {attack: 'slash_3', parryHead: 'parry_head_1', dodgeLower: 'dodge_lower_1'}});
  assert.equal(engine.scenario.units.find(item => item.id === 'ally').paperdoll.attack, 'slash_3');
  assert.equal(engine.getUnit('ally').config.paperdoll.parryHead, 'parry_head_1');
  assert.equal(engine.getUnit('ally').config.paperdoll.dodgeLower, 'dodge_lower_1');
  assert.equal(engine.getUnit('ally').config.paperdoll.stance, 'idle_sword');
  assert.deepEqual(engine.getUnit('enemy').config.basicSegments, [{power: 1, markerId: ''}]);
});

test('PRO 演出期间战局时间与全员行动条冻结，两段在各自攻击点独立结算', () => {
  const plannerCalls = [];
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5},
      basicSegments: [{power: 0.4, markerId: 'first'}, {power: 0.6, markerId: 'second'}]
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10000, dodge: 0, basicBlocked: true})
  ]), {presentationPlanner(input) {
    plannerCalls.push(input);
    return {durationMs: 1000, impacts: [
      {segmentIndex: 0, atMs: 250, markerId: 'first', clipId: 'slash', hitRegion: 'head'},
      {segmentIndex: 1, atMs: 750, markerId: 'second', clipId: 'slash', hitRegion: 'lower'}
    ]};
  }});
  engine.start();
  engine.advance(1);
  assert.equal(engine.time, 1);
  assert.equal(plannerCalls.length, 1);
  assert.equal(plannerCalls[0].segments.length, 2);
  assert.equal(engine.events.filter(event => event.type === 'action_start').length, 1);
  assert.equal(engine.events.filter(event => event.type === 'damage').length, 0);
  engine.advance(0.25);
  assert.equal(engine.time, 1);
  assert.equal(engine.events.filter(event => event.type === 'damage').length, 1);
  engine.advance(0.5);
  assert.equal(engine.time, 1);
  const hits = engine.events.filter(event => event.type === 'damage');
  assert.deepEqual(hits.map(event => event.segmentIndex), [0, 1]);
  assert.deepEqual(hits.map(event => event.impactAtMs), [250, 750]);
  assert.deepEqual(hits.map(event => event.markerId), ['first', 'second']);
  assert.deepEqual(hits.map(event => event.hitRegion), ['head', 'lower']);
  assert.deepEqual(hits.map(event => event.damage.actionMultiplier), [0.4, 0.6]);
  assert.equal(new Set(hits.map(event => event.executionId)).size, 1);
  assert.notEqual(hits[0].hit.roll, hits[1].hit.roll);
  engine.advance(0.25);
  assert.equal(engine.time, 1);
  assert.equal(engine.events.filter(event => event.type === 'action_complete').length, 1);
  engine.advance(0.1);
  assert.ok(engine.time > 1);
});

test('攻击与受击独立推进，后续攻击点和收招不等待反应动作', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5},
      basicSegments: [{power: 0.4, markerId: 'first'}, {power: 0.6, markerId: 'second'}]
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10000, basicBlocked: true})
  ]), {presentationPlanner() {
    return {attackDurationMs: 1000, impacts: [
      {segmentIndex: 0, atMs: 250}, {segmentIndex: 1, atMs: 750}
    ], reactionDurationsByTarget: {enemy: {hit: 300, dodge: 120, parry: 180}}};
  }});
  engine.advance(1);
  engine.advance(0.25);
  assert.deepEqual(engine.events.filter(event => event.type === 'damage').map(event => event.segmentIndex), [0]);
  assert.deepEqual({...engine.getPresentation()}, {
    executionId: engine.getPresentation().executionId,
    actorId: 'ally', targetId: 'enemy', actionId: engine.getPresentation().actionId,
    source: 'basic_main', clipId: '', durationMs: 1000, attackDurationMs: 1000,
    elapsedMs: 250, attackElapsedMs: 250, phase: 'attack', reactionElapsedMs: 0,
    reactionDurationMs: 0, resolvedSegments: 1, segmentCount: 2
  });
  engine.advance(0.15);
  assert.equal(engine.getPresentation().attackElapsedMs, 400);
  assert.equal(engine.getPresentation().reactionElapsedMs, 0);
  assert.equal(engine.getPresentation().elapsedMs, 400);
  assert.equal(engine.events.filter(event => event.type === 'damage').length, 1);
  engine.pause();
  engine.advance(0.5);
  assert.equal(engine.getPresentation().attackElapsedMs, 400);
  engine.resume();
  engine.advance(0.35);
  const hits = engine.events.filter(event => event.type === 'damage');
  assert.deepEqual(hits.map(event => event.impactAtMs), [250, 750]);
  assert.equal(engine.getPresentation().attackElapsedMs, 750);
  assert.equal(engine.getPresentation().elapsedMs, 750);
  assert.equal(engine.getPresentation().durationMs, 1000);
  assert.equal(engine.time, 1);
  engine.advance(0.25);
  assert.equal(engine.events.filter(event => event.type === 'action_complete').at(-1).durationMs, 1000);
  assert.equal(engine.getPresentation(), null);
});

test('攻击点特效独立播放，不阻塞后续攻击点与收招', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand:{enabled:true,weaponType:'dart',interval:1,range:5},
      basicSegments:[{power:.5,markerId:'first'},{power:.5,markerId:'second'}]
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp:10000,basicBlocked:true})
  ]), {presentationPlanner() {
    return {attackDurationMs:1000, impacts:[
      {segmentIndex:0,atMs:250,markerId:'first'},
      {segmentIndex:1,atMs:750,markerId:'second'}
    ], effectClips:[
      {id:'before',startAtMs:100,durationMs:500},
      {id:'same',startAtMs:250,durationMs:200},
      {id:'future',startAtMs:600,durationMs:500}
    ]};
  }});
  engine.advance(1);
  engine.tick(.25);
  let current = engine.getPresentation();
  assert.equal(current.phase, 'attack');
  assert.equal(current.reactionDurationMs, 0);
  assert.deepEqual(current.effectInstances.map(effect => [effect.id,effect.startedElapsedMs]),
    [['before',100],['same',250]]);
  engine.tick(.35);
  current = engine.getPresentation();
  assert.equal(current.phase, 'attack');
  assert.equal(current.attackElapsedMs, 600);
  assert.deepEqual(current.effectInstances.map(effect => effect.id), ['before','same','future']);
  engine.tick(.15);
  current = engine.getPresentation();
  assert.equal(current.attackElapsedMs, 750);
  assert.deepEqual(current.effectInstances.map(effect => effect.id), ['before','same','future']);
  assert.equal(current.effectInstances[2].startedElapsedMs, 600);
  engine.tick(.25);
  assert.equal(engine.getPresentation(), null);
  assert.deepEqual(engine.events.filter(event => event.type === 'damage').map(event => event.impactAtMs),
    [250,750]);
  assert.equal(engine.events.filter(event => event.type === 'action_complete').at(-1).durationMs, 1000);
});

test('同帧条件特效按实际目标结果启动，群体命中各自保留目标', () => {
  for (const [role, formulaPatch] of [
    ['hit',{}], ['dodge',{hitMin:0,hitMax:0}], ['parry',{parryMin:1,parryMax:1}]
  ]) {
    const engine = new BattleSimulation(scenario([
      unit('ally', 'ally', 'front_center', {
        mainHand:{enabled:true,weaponType:'dart',interval:1,range:5,
          area:'all',targetCount:9,secondaryMultiplier:1}
      }),
      unit('enemy_a', 'enemy', 'front_left', {maxHp:10000,basicBlocked:true}),
      unit('enemy_b', 'enemy', 'front_center', {maxHp:10000,basicBlocked:true})
    ], {formula:formula(formulaPatch)}), {presentationPlanner() {
      return {attackDurationMs:500, impacts:[{segmentIndex:0,atMs:250,markerId:'impact'}],
        effectClips:['hit','dodge','parry'].map(outcome => ({id:`fx_${outcome}`,
          startAtMs:250,durationMs:150,markerId:'impact',outcome}))};
    }});
    engine.advance(1);
    engine.tick(.25);
    const current = engine.getPresentation();
    assert.equal(current.attackElapsedMs, 250, role);
    assert.equal(current.reactionDurationMs, 0, role);
    assert.deepEqual(current.effectInstances.map(effect => [effect.id,effect.targetId]).sort(),
      [[`fx_${role}`,'enemy_a'],[`fx_${role}`,'enemy_b']], role);
    engine.tick(.25);
    assert.equal(engine.events.filter(event => event.type === 'action_complete').at(-1).durationMs,500,role);
  }
});

test('同一时刻的两段攻击逐段结算，各段条件特效只在自己的结果后出现', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand:{enabled:true,weaponType:'dart',interval:1,range:5},
      basicSegments:[{power:.5,markerId:'a'},{power:.5,markerId:'b'}]
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp:10000,basicBlocked:true})
  ]), {presentationPlanner() {
    return {attackDurationMs:500,impacts:[
      {segmentIndex:0,atMs:250,markerId:'a'},
      {segmentIndex:1,atMs:250,markerId:'b'}
    ],effectClips:[
      {id:'fx_a',startAtMs:250,durationMs:100,markerId:'a',outcome:'hit'},
      {id:'fx_b',startAtMs:250,durationMs:150,markerId:'b',outcome:'hit'}
    ]};
  }});
  engine.advance(1);
  engine.tick(.25);
  assert.deepEqual(engine.getPresentation().effectInstances.map(effect => effect.id),['fx_a','fx_b']);
  assert.equal(engine.events.filter(event => event.type === 'damage').length,2);
  engine.tick(.25);
  assert.equal(engine.events.filter(event => event.type === 'action_complete').at(-1).durationMs,500);
});

test('单段致命普攻不等待受击，但仍在攻击动作完成时统一倒地并终战死亡', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5}
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10, basicBlocked: true})
  ]), {presentationPlanner() {
    return {attackDurationMs: 500, impacts: [{segmentIndex: 0, atMs: 250}],
      reactionDurationsByTarget: {enemy: {hit: 400}}};
  }});
  engine.advance(1.25);
  const target = engine.getUnit('enemy');
  assert.equal(target.runtime.hp, 1);
  assert.equal(target.runtime.state, 'standing');
  assert.equal(engine.events.filter(event => event.type === 'downed').length, 0);
  engine.advance(0.25);
  assert.equal(target.runtime.state, 'dead');
  assert.equal(engine.events.filter(event => event.type === 'downed').length, 1);
  assert.deepEqual(engine.events.filter(event => ['downed', 'death', 'battle_end'].includes(event.type))
    .map(event => event.type), ['downed', 'death', 'battle_end']);
  assert.equal(target.runtime.dyingHits, 0, '全队倒地的终战死亡不要求额外补刀');
  assert.equal(engine.events.filter(event => event.type === 'action_complete').length, 1);
  assert.equal(engine.events.filter(event => event.type === 'damage').at(-1).damage.hpDamage, 9);
  assert.equal(engine.time, 1);
});

test('闪避与招架也不阻塞攻击，同刻多段在同一攻击点结算', () => {
  for (const [role, overrides, formulaPatch] of [
    ['dodge', {}, {hitMin: 0, hitMax: 0}],
    ['parry', {}, {parryMin: 1, parryMax: 1}]
  ]) {
    const engine = new BattleSimulation(scenario([
      unit('ally', 'ally', 'front_center', {
        mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5},
        basicSegments: [{power: 0.5, markerId: 'a'}, {power: 0.5, markerId: 'b'}]
      }),
      unit('enemy', 'enemy', 'front_center', {maxHp: 10000, basicBlocked: true, ...overrides})
    ], {formula: formula(formulaPatch)}), {presentationPlanner() {
      return {attackDurationMs: 500, impacts: [
        {segmentIndex: 0, atMs: 250}, {segmentIndex: 1, atMs: 250}
      ], reactionDurationsByTarget: {enemy: {hit: 300, dodge: 120, parry: 180}}};
    }});
    engine.advance(1);
    engine.tick(0.25);
    const first = engine.events.filter(event => event.type === 'damage');
    assert.equal(first.length, 2, role);
    assert.equal(first[0].hit.success, role !== 'dodge', role);
    assert.equal(first[0].parry.success, role === 'parry', role);
    assert.equal(engine.getPresentation().reactionDurationMs, 0, role);
    assert.deepEqual(first.map(event => event.impactAtMs), [250,250], role);
    engine.tick(.25);
    assert.equal(engine.getPresentation(), null, role);
    assert.equal(engine.time, 1, role);
  }
});

test('同段多个目标并发受击，攻击者不等待任一目标的反应动作', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5,
        area: 'all', targetCount: 9, secondaryMultiplier: 1}
    }),
    unit('enemy_a', 'enemy', 'front_left', {maxHp: 10000, basicBlocked: true}),
    unit('enemy_b', 'enemy', 'front_center', {maxHp: 10000, basicBlocked: true})
  ]), {presentationPlanner() {
    return {attackDurationMs: 500, impacts: [{segmentIndex: 0, atMs: 250}],
      reactionDurationsByTarget: {enemy_a: {hit: 150}, enemy_b: {hit: 350}}};
  }});
  engine.advance(1);
  engine.advance(0.25);
  const hits = engine.events.filter(event => event.type === 'damage');
  assert.deepEqual(hits.map(event => event.targetId).sort(), ['enemy_a', 'enemy_b']);
  assert.equal(engine.getPresentation().reactionDurationMs, 0);
  assert.equal(engine.getPresentation().attackElapsedMs, 250);
  engine.advance(0.25);
  assert.equal(engine.events.filter(event => event.type === 'action_complete').at(-1).durationMs, 500);
});

test('大步进忽略旧规划中的反应时长，两段始终使用攻击时间轴', () => {
  const makeEngine = withReactions => new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5},
      basicSegments: [{power: 0.5}, {power: 0.5}]
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10000, basicBlocked: true})
  ]), {presentationPlanner() {
    return {durationMs: 1000, impacts: [
      {segmentIndex: 0, atMs: 250}, {segmentIndex: 1, atMs: 750}
    ], ...(withReactions ? {reactionDurationsByTarget: {enemy: {hit: 300}}} : {})};
  }});
  for (const withReactions of [true,false]) {
    const engine = makeEngine(withReactions);
    engine.advance(1);
    engine.tick(1);
    assert.deepEqual(engine.events.filter(event => event.type === 'damage').map(event => event.impactAtMs), [250,750]);
    assert.equal(engine.events.filter(event => event.type === 'action_complete').at(-1).durationMs, 1000);
    assert.equal(engine.time, 1);
  }
});

test('轻量演出状态准确反映单帧中途开始的动作，与完整快照一致', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5}
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10000, basicBlocked: true})
  ]), {presentationPlanner() {
    return {durationMs: 1000, impacts: [{segmentIndex: 0, atMs: 500}]};
  }});
  engine.start();
  engine.getUnit('ally').runtime.mainProgress = 0.8;
  assert.equal(engine.getPresentation(), null);
  engine.tick(0.3);

  const current = engine.getPresentation();
  assert.ok(current);
  assert.equal(engine.time, 0.2);
  assert.equal(current.elapsedMs, 100);
  assert.equal(current.durationMs, 1000);
  assert.deepEqual(engine.getSnapshot().presentation, current);
  current.elapsedMs = 900;
  assert.equal(engine.getPresentation().elapsedMs, 100, '读取结果不得修改引擎内部演出进度');
  engine.tick(0.9);
  assert.equal(engine.getPresentation(), null);
});

test('同刻行动依种子排队，前一段演出结束才开始下一段', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {maxHp: 10000,
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5}}),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10000,
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5}})
  ]), {presentationPlanner() {
    return {durationMs: 1000, impacts: [{segmentIndex: 0, atMs: 500, clipId: 'attack'}]};
  }});
  engine.start();
  engine.advance(1);
  const first = engine.getSnapshot().presentation;
  assert.ok(first);
  assert.equal(engine.time, 1);
  assert.equal(engine.getUnit(first.actorId).runtime.mainProgress, 0);
  assert.equal(engine.getUnit(first.actorId === 'ally' ? 'enemy' : 'ally').runtime.mainProgress, 1);
  assert.equal(engine.getSnapshot().pendingActionCount, 1);

  engine.advance(0.5);
  assert.equal(engine.time, 1);
  assert.equal(engine.events.filter(event => event.type === 'damage').length, 1);
  assert.equal(engine.getSnapshot().presentation.elapsedMs, 500);
  engine.advance(0.5);
  const second = engine.getSnapshot().presentation;
  assert.ok(second);
  assert.notEqual(second.actorId, first.actorId);
  assert.equal(second.elapsedMs, 0);
  assert.equal(engine.time, 1);
  assert.deepEqual(engine.events.filter(event => event.type === 'action_start').map(event => event.actorId),
    [first.actorId, second.actorId]);
  engine.advance(1);
  assert.equal(engine.time, 1);
  assert.equal(engine.events.filter(event => event.type === 'action_complete').length, 2);
});

test('多段普攻段间只更新数值，完整阶段结束才应用倒地且不追加濒死打击', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5},
      basicSegments: [{power: 1, markerId: 'first'}, {power: 1, markerId: 'second'}]
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10, basicBlocked: true}),
    unit('enemy_standing', 'enemy', 'back_center', {basicBlocked: true})
  ]), {presentationPlanner() {
    return {durationMs: 1000, impacts: [
      {segmentIndex: 0, atMs: 250}, {segmentIndex: 1, atMs: 750}
    ]};
  }});
  engine.start();
  engine.advance(1.25);
  assert.equal(engine.getUnit('enemy').runtime.state, 'standing');
  assert.equal(engine.getUnit('enemy').runtime.hp, 1);
  assert.equal(engine.getUnit('enemy').runtime.dyingHits, 0);
  assert.equal(engine.events.filter(event => event.type === 'downed').length, 0);
  engine.advance(0.5);
  assert.equal(engine.getUnit('enemy').runtime.state, 'standing');
  assert.equal(engine.getUnit('enemy').runtime.dyingHits, 0);
  const damage = engine.events.filter(event => event.type === 'damage');
  assert.deepEqual(damage.map(event => event.segmentIndex), [0, 1]);
  assert.deepEqual(damage.map(event => event.damage.hpDamage), [9, 0]);
  assert.deepEqual(damage.map(event => event.dyingHit === true), [false, false],
    '站立目标本次被击倒，不应提前出现濒死打击反馈');
  engine.advance(0.25);
  assert.equal(engine.getUnit('enemy').runtime.state, 'downed');
  assert.equal(engine.getUnit('enemy').runtime.dyingHits, 0);
  assert.equal(engine.events.filter(event => event.type === 'downed').length, 1);
  assert.equal(engine.time, 1);
});

test('原已倒地目标在同一多段普攻最多增加一次濒死打击，死亡延后到阶段末', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      targetPolicy: 'locked', lockedTargetId: 'target',
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5},
      basicSegments: [
        {power: 1, markerId: 'one'}, {power: 1, markerId: 'two'}, {power: 1, markerId: 'three'}
      ]
    }),
    unit('target', 'enemy', 'front_center', {basicBlocked: true}),
    unit('enemy_standing', 'enemy', 'back_center', {basicBlocked: true})
  ]), {presentationPlanner() {
    return {durationMs: 1000, impacts: [
      {segmentIndex: 0, atMs: 250},
      {segmentIndex: 1, atMs: 500},
      {segmentIndex: 2, atMs: 750}
    ]};
  }});
  engine.setRuntime('target', {state: 'downed', dyingHits: 2});
  engine.start();
  engine.advance(1.75);
  assert.equal(engine.getUnit('target').runtime.state, 'downed');
  assert.equal(engine.getUnit('target').runtime.dyingHits, 3);
  assert.equal(engine.events.filter(event => event.type === 'death').length, 0);
  assert.deepEqual(engine.events.filter(event => event.type === 'damage').map(event => event.damage.hpDamage), [0, 0, 0]);
  assert.deepEqual(engine.events.filter(event => event.type === 'damage').map(event => event.dyingHit === true),
    [true, false, false], '同一次多段普攻只在真正累计濒死次数的那一段闪红一次');
  engine.advance(0.25);
  assert.equal(engine.getUnit('target').runtime.state, 'dead');
  assert.equal(engine.getUnit('target').runtime.dyingHits, 3);
  assert.equal(engine.events.filter(event => event.type === 'death').length, 1);
});

test('120 万毫秒多段演出窗口边界不被一分钟旧上限截短', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 1, range: 5},
      basicSegments: Array.from({length: 8}, (_, index) => ({power: 0.125, markerId: `m${index}`}))
    }),
    unit('enemy', 'enemy', 'front_center', {maxHp: 10000, basicBlocked: true})
  ]), {presentationPlanner() {
    return {durationMs: 1200000, impacts: Array.from({length: 8}, (_, index) => ({
      segmentIndex: index, atMs: (index + 1) * 135000
    }))};
  }});
  engine.start();
  engine.tick(1);
  assert.equal(engine.getPresentation().durationMs, 1200000);
  engine.tick(61);
  assert.equal(engine.getPresentation().elapsedMs, 61000);
  assert.equal(engine.events.filter(event => event.type === 'action_complete').length, 0);
  assert.equal(engine.time, 1);
});

test('同刻伤害与治疗逐个结算，普通治疗不再抵消致命一击', () => {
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

  assert.equal(engine.getUnit('target').runtime.state, 'downed');
  assert.equal(engine.getUnit('target').runtime.hp, 1);
  assert.equal(engine.getUnit('target').runtime.stats.effectiveHealingReceived, 0);
  assert.equal(engine.getUnit('healer').runtime.stats.effectiveHealing, 0);
  const healEvent = events.find(event => event.type === 'heal');
  if (healEvent) assert.equal(healEvent.effectiveAmount, 0);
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

test('倒地目标依序承受三次有效打击后死亡', () => {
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
  assert.equal(engine.events.filter(event => event.type === 'damage' && event.dyingHit === true).length, 3,
    '三名攻击者各完成一次濒死打击，第三次死亡前的打击也应保留视觉标记');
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

test('同时装备主副武器只推进主手唯一行动条，副手不独立攻击', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: true, weaponType: 'dart', interval: 2, range: 5},
      offHand: {enabled: true, weaponType: 'dart', interval: 4, range: 5, power: 9},
      offhandDamageMultiplier: 9
    }),
    unit('enemy', 'enemy', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}})
  ]));
  engine.start();
  const ally = engine.getUnit('ally');

  engine.advance(1);
  assert.ok(Math.abs(ally.runtime.mainProgress - 0.5) < 1e-9);
  assert.equal(Object.hasOwn(ally.runtime, 'offProgress'), false);
  assert.equal(Object.hasOwn(ally.config, 'offhandDamageMultiplier'), false);
  assert.equal(engine.intervalFor(ally, 'off'), 2, '旧副手参数不再生成自己的间隔');

  engine.advance(1);
  assert.equal(ally.runtime.stats.attacks, 1, '两秒时只完成一次普攻');
  assert.equal(ally.runtime.mainProgress, 0);

  engine.advance(2);
  assert.equal(ally.runtime.stats.attacks, 2, '四秒时只完成第二次普攻');
  assert.equal(ally.runtime.mainProgress, 0);
  assert.deepEqual(engine.events.filter(event => event.type === 'damage' && event.actorId === 'ally').map(event => event.source), ['basic_main', 'basic_main']);
});

test('只有副武器时改用它作为唯一普攻武器且不套旧副手倍率', () => {
  const engine = new BattleSimulation(scenario([
    unit('self', 'ally', 'front_center', {
      isSelf: true,
      mainHand: {enabled: false, weaponType: 'sword', interval: 1, range: 1},
      offHand: {enabled: true, weaponType: 'dart', interval: 3, range: 5, power: 1.4},
      offhandDamageMultiplier: 0.01
    }),
    unit('enemy', 'enemy', 'front_center', {
      maxHp: 1000,
      dodge: 0,
      mainHand: {enabled: false, weaponType: 'fist'}
    })
  ], {formula: formula({offhandMultiplierMax: 0.01})}));
  engine.start();
  const self = engine.getUnit('self');
  assert.equal(engine.intervalFor(self, 'main'), 3);
  assert.equal(engine.basicAction(self, 'main').maxRange, 5);
  assert.equal(engine.basicAction(self, 'off').name, '暗器普攻', '旧接口也返回当前唯一普攻武器');
  engine.advance(2);
  assert.ok(Math.abs(self.runtime.mainProgress - 2 / 3) < 1e-9);
  engine.advance(1);

  const damageEvents = engine.events.filter(event => (
    event.type === 'damage' && event.actorId === 'self' && event.targetId === 'enemy'
  ));
  assert.equal(damageEvents.length, 1);
  assert.equal(damageEvents[0].source, 'basic_main');
  assert.equal(damageEvents[0].hand, 'off', '仅标记实际装备槽，不产生副手行动');
  assert.equal(Object.hasOwn(damageEvents[0].damage, 'handMultiplier'), false);
  assert.equal(self.runtime.stats.attacks, 1);
  assert.equal(Object.hasOwn(engine.formula, 'offhandMultiplierMax'), false);
});

test('主副武器都为空时使用拳脚，不继承空槽残留武器数值', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center', {
      mainHand: {enabled: false, weaponType: 'sword', interval: 0.2, range: 5, power: 9},
      offHand: {enabled: false, weaponType: 'dart', interval: 0.1, range: 5, power: 8}
    }),
    unit('enemy', 'enemy', 'front_center', {mainHand: {enabled: false, weaponType: 'fist'}})
  ]));
  const ally = engine.getUnit('ally');
  assert.equal(engine.intervalFor(ally), 2);
  assert.equal(engine.basicAction(ally).name, '拳脚普攻');
  assert.equal(engine.basicAction(ally).maxRange, 1);
  assert.equal(engine.basicAction(ally).power, 1);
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

test('运行态分别记录唯一普攻和技能最近实际目标，并在重置后清空', () => {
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
  assert.equal(engine.basicAction(ally, 'off').id, mainAction.id, '旧副手接口不再生成另一种普攻');

  engine.resolveBatch([{actor: ally, action: mainAction, targetId: 'missing_target', source: 'basic_main', hand: 'main'}]);
  assert.equal(ally.runtime.lastTargetId, '');
  assert.equal(ally.runtime.lastMainTargetId, '', '结算时失效的目标不应成为最近实际目标');

  engine.resolveBatch([{actor: ally, action: mainAction, targetId: 'enemy_main', source: 'basic_main', hand: 'main'}]);

  assert.equal(ally.runtime.lastMainTargetId, 'enemy_main');
  assert.equal(Object.hasOwn(ally.runtime, 'lastOffTargetId'), false);
  assert.equal(ally.runtime.lastSkillTargetId, '');
  assert.equal(ally.runtime.lastTargetId, 'enemy_main', '旧字段继续记录最后一次实际结算目标');

  const skill = normalizeAction({id: 'test_skill_target', name: '试探招式', kind: 'damage', maxRange: 5});
  engine.resolveBatch([{actor: ally, action: skill, targetId: 'enemy_off', source: 'skill'}]);
  assert.equal(ally.runtime.lastSkillTargetId, 'enemy_off');
  assert.equal(ally.runtime.lastMainTargetId, 'enemy_main', '技能结算不覆盖普攻目标');

  const resetAlly = engine.reset().units.find(item => item.config.id === 'ally');
  assert.equal(resetAlly.runtime.lastTargetId, '');
  assert.equal(resetAlly.runtime.lastMainTargetId, '');
  assert.equal(Object.hasOwn(resetAlly.runtime, 'lastOffTargetId'), false);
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
  assert.ok(caster.runtime.mainProgress > 0);

  engine.updateUnit('caster', {stunned: true});
  assert.equal(caster.runtime.cast, null);
  assert.equal(caster.runtime.reservedMp, 0);
  assert.equal(caster.runtime.mainProgress, 0, '控制只重置唯一行动条');
  assert.ok(caster.runtime.gcdEnd >= engine.time + 2);
  assert.ok(caster.runtime.recoveryEnd >= engine.time + 2);
  assert.ok(engine.events.some(event => event.type === 'action_interrupted'));
});

test('运行中直接修改气血与生命状态会立即改变倒地、复起和死亡', () => {
  const engine = new BattleSimulation(scenario([
    unit('ally', 'ally', 'front_center'),
    unit('ally_reserve', 'ally', 'back_center'),
    unit('enemy', 'enemy', 'front_center')
  ]));
  engine.start();
  const ally = engine.getUnit('ally');

  engine.setRuntime('ally', {hp: 1});
  assert.equal(ally.runtime.state, 'downed');
  engine.setRuntime('ally', {hp: 50});
  assert.equal(ally.runtime.state, 'standing');
  ally.runtime.mainProgress = 0.5;
  engine.setRuntime('ally', {state: 'downed', dyingHits: 3});
  assert.equal(ally.runtime.state, 'dead');
  assert.equal(ally.runtime.shield, 0);
  assert.equal(ally.runtime.mainProgress, 0);
});

test('没有合法目标时唯一行动条只发出一次来源的落空事件', () => {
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
  assert.ok(failures.length > 0);
  assert.deepEqual([...new Set(failures.map(event => event.hand))], ['main']);
  assert.deepEqual([...new Set(failures.map(event => event.source))], ['basic_main']);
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
