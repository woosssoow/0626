'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Equipment = require('../assets/combat-equipment');
const { BattleSimulation, normalizeScenario } = require('../assets/combat-engine');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const Battle = require('../assets/paperdoll2/paperdoll2-battle');

test('武器攻击段数与权重配置支持固定与多段加权随机及期望计算', () => {
  const fixed = Equipment.normalizeAttackSegments({ mode: 'fixed', fixedCount: 3 });
  assert.equal(fixed.mode, 'fixed');
  assert.equal(fixed.fixedCount, 3);
  assert.equal(Equipment.expectedAttackSegments(fixed), 3);
  assert.equal(Equipment.rollAttackSegments(fixed, () => 0.1), 3);

  const weighted = Equipment.normalizeAttackSegments({
    mode: 'weighted',
    weights: [{ count: 2, weight: 100 }, { count: 3, weight: 50 }]
  });
  assert.ok(Math.abs(Equipment.expectedAttackSegments(weighted) - (2 * 100 + 3 * 50) / 150) < 1e-6);
  assert.equal(Equipment.rollAttackSegments(weighted, () => 0.0), 2);
  assert.equal(Equipment.rollAttackSegments(weighted, () => 0.66), 2);
  assert.equal(Equipment.rollAttackSegments(weighted, () => 0.67), 3);
  assert.equal(Equipment.rollAttackSegments(weighted, () => 0.99), 3);
});

test('默认四维 20 无装备时衍生增量为 0；调整四维、穿装与套装实时叠加生效', () => {
  const bareUnit = {
    id: 'ally_1', name: '玩家A', team: 'ally', position: 'front_center', level: 20,
    maxHp: 1000, maxMp: 300,
    externalAttack: 100, internalAttack: 50,
    externalDefense: 70, internalDefense: 70,
    hit: 100, dodge: 100, crit: 100, antiCrit: 100, parry: 100
  };
  const emptyStats = Equipment.computeUnitEffectiveStats(bareUnit, { items: [], sets: [] });
  assert.deepEqual(emptyStats.nativeBase, { force: 20, qi: 20, bone: 20, dex: 20 });
  assert.equal(emptyStats.bonus.externalAttack, 0);
  assert.equal(emptyStats.final.externalAttack, 100);
  assert.equal(emptyStats.final.maxHp, 1000);

  const itemStore = {
    items: [
      {
        id: 'sw_epic', name: '青霜剑', quality: '紫', equipmentMode: 'fixed',
        slot: 'weapon', handType: '单手', weaponCategory: '剑', levelReq: 30,
        setId: 'set_qs',
        nativeStats: { 力道: 20, 身法: 10 },
        stats: { 外功攻击: 50, 命中: 25 },
        statPercents: { 外功攻击: 10 },
        combatProfile: {
          weaponType: '剑', interval: 2.0, range: 2, area: 'single',
          attackSegments: { mode: 'weighted', weights: [{ count: 2, weight: 100 }, { count: 3, weight: 50 }] }
        }
      },
      {
        id: 'chest_epic', name: '青霜袍', quality: '紫', equipmentMode: 'fixed',
        slot: 'chest', levelReq: 10, setId: 'set_qs',
        stats: { 气血上限: 400, 外功防御: 30 }
      }
    ],
    sets: [
      {
        id: 'set_qs', name: '青霜套', itemIds: ['sw_epic', 'chest_epic'],
        tiers: [{ count: 2, kind: 'numeric', text: '外攻+40', fixedStats: { 外功攻击: 40 } }]
      }
    ]
  };

  const equippedUnit = {
    ...bareUnit,
    nativeStats: { force: 30, qi: 20, bone: 20, dex: 20 },
    equipped: { mainWeapon: 'sw_epic', chest: 'chest_epic' }
  };
  const eff = Equipment.computeUnitEffectiveStats(equippedUnit, itemStore);
  assert.equal(eff.equippedCount, 2);
  assert.equal(eff.nativeFinal.force, 50); // 30 base + 20 sword
  assert.equal(eff.nativeFinal.dex, 30);   // 20 base + 10 sword
  assert.equal(eff.activeSets.length, 1);
  assert.equal(eff.levelWarnings.length, 1);
  assert.equal(eff.levelWarnings[0].itemId, 'sw_epic');
  assert.ok(eff.final.externalAttack > 190, 'native delta + direct +50 + 10% + set +40');
  assert.equal(eff.final.maxHp, 1400);
  assert.ok(eff.final.hit > 125);

  // Verify combat engine consumes effective stats & rolls weighted segments dynamically per attack
  const scenario = normalizeScenario({
    id: 'sc_equip', name: '穿装测试', seed: 'equip-seed-1',
    units: [
      { ...equippedUnit, mainHand: Equipment.handPatchFromEquippedWeapon(itemStore.items[0]), basicSegments: [{ power: 1, markerId: '' }] },
      { ...bareUnit, id: 'enemy_1', name: '敌方A', team: 'enemy', maxHp: 99999, basicBlocked: true }
    ]
  });
  const sim = new BattleSimulation(scenario, { itemStoreData: itemStore });
  const ally = sim.getUnit('ally_1');
  assert.equal(ally.effective.maxHp, 1400);
  assert.equal(ally.runtime.hp, 1400);
  const segCounts = new Set();
  for (let i = 0; i < 30; i++) {
    const segs = sim.resolveBasicSegments(ally, `exec_${i}`);
    segCounts.add(segs.length);
    assert.ok(segs.length === 2 || segs.length === 3);
    assert.ok(segs.every(s => s.power === 1), '每段独立 1.0x 伤害倍率 (2B)');
  }
  assert.deepEqual([...segCounts].sort(), [2, 3], '动态权重在多次出手时同时出现 2 段和 3 段');
});

test('PRO 动作支持多选武器类别标签 weaponCategories 且暴露给战斗目录', () => {
  const lib = Core.defaultLibrary();
  const act = lib.timelineActions[0];
  act.category = 'parry';
  lib.timeline = Core.copy(act.timeline);
  const upgraded = Core.upgradeLibrary(lib);
  const tagged = Core.applyOperations(upgraded, [
    { type: 'timeline.action.weaponCategories', id: act.id, weaponCategories: ['剑', 'blade', 'sword'] }
  ]);
  assert.deepEqual(tagged.timelineActions[0].weaponCategories, ['sword', 'blade']);
  const catalog = Battle.actionCatalog(Core, tagged);
  assert.deepEqual(catalog[0].weaponCategories, ['sword', 'blade']);

  const cleared = Core.applyOperations(tagged, [
    { type: 'timeline.action.weaponCategories', id: act.id, weaponCategories: [] }
  ]);
  assert.equal(cleared.timelineActions[0].weaponCategories, undefined);
  assert.throws(() => Core.applyOperations(cleared, [
    { type: 'timeline.action.weaponCategories', id: act.id, weaponCategories: ['laser'] }
  ]), /武器类别/);
});

test('装备评分正确计算四维衍生收益，随机装备实例按品质倍率放大概率词条并分档取整', () => {
  const nativeOnlyItem = {
    id: 'ring_force', name: '巨力戒', slot: 'ring1', quality: '紫',
    nativeStats: { 力道: 20 }, stats: {}
  };
  // 力道 +20 本身 20 分，加上派生外攻(+2*1=2)与外防(+1.2*0.8=0.96) -> 约 23 分，绝不能只算 20 分
  const score = Equipment.scoreEquipmentItem(nativeOnlyItem);
  assert.ok(score > 22.5 && score < 23.5, `期望约 23 分，实际 ${score}`);

  // 随机装备：仅启用白/金两档，金品质倍率 2x 应使 baseChance=55% 达到 100% 必出，且数值落入高档位 [31, 40]
  const randTemplate = {
    id: 'rand_gold_sw', name: '天问剑', slot: 'weapon', weaponCategory: '剑', handType: '单手',
    equipmentMode: 'random',
    randomConfig: {
      qualityWeights: { 白: 0, 绿: 0, 蓝: 0, 紫: 0, 金: 100 },
      standardValue: 1000,
      maxOptional: 0,
      attributes: {
        stats: {
          外功攻击: { mode: 'chance', baseChance: 55, min: 21, max: 40 }
        }
      }
    }
  };
  for (let seed = 1; seed <= 12; seed++) {
    const inst = Equipment.generateRandomItemInstance(randTemplate, seed * 997);
    assert.equal(inst.quality, '金');
    assert.equal(inst.value.silver, 2000);
    assert.ok(inst.stats['外功攻击'] >= 21 && inst.stats['外功攻击'] <= 40, '仅启用品质金时全区间有效且必出');
    assert.ok(inst.randomInstance.optionalKeys.includes('stats:外功攻击'));
  }

  // 武器伤害结构（power / externalRatio / internalRatio / externalPower / internalPower / canCrit / canParry）完整透传战斗引擎
  const softSword = {
    id: 'soft_sw', name: '紫薇软剑', slot: 'weapon', weaponCategory: '剑', handType: '单手',
    combatProfile: {
      interval: 1.8, range: 2, power: 1.4,
      externalRatio: 30, internalRatio: 70, externalPower: 4, internalPower: 16,
      canCrit: false, canParry: false
    }
  };
  const hand = Equipment.handPatchFromEquippedWeapon(softSword);
  assert.equal(hand.power, 1.4);
  assert.equal(hand.externalRatio, 30);
  assert.equal(hand.internalRatio, 70);
  assert.equal(hand.externalPower, 4);
  assert.equal(hand.internalPower, 16);
  assert.equal(hand.canCrit, false);
  assert.equal(hand.canParry, false);
});

test('7项战斗机制词条支持装备与套装叠加、减伤上限75%、评分计权与战斗引擎实时生效', () => {
  const itemStore = {
    items: [
      {
        id: 'sw_haste', name: '疾风剑', quality: '金', slot: 'weapon', weaponCategory: '剑', handType: '单手',
        setId: 'set_wind',
        combatStats: { 攻速加成: 25, 造成伤害加成: 20, 普攻回内概率: 30, 普攻回内比例: 5 },
        combatProfile: { interval: 2.0, range: 2, power: 1.2, externalRatio: 100, internalRatio: 0 }
      },
      {
        id: 'armor_tank', name: '玄武重甲', quality: '金', slot: 'chest', setId: 'set_wind',
        combatStats: { 受到伤害减免: 50, 受到治疗加成: 20 }
      },
      {
        id: 'helm_tank', name: '不动盔', quality: '金', slot: 'head',
        combatStats: { 受到伤害减免: 40 } // 50 + 40 = 90% -> 必须被钳制在 75% (incomingDamageMultiplier = 0.25)
      }
    ],
    sets: [
      {
        id: 'set_wind', name: '疾风套', itemIds: ['sw_haste', 'armor_tank'],
        tiers: [{ count: 2, kind: 'numeric', text: '增伤+10%、治疗+15%', fixedStats: {}, percentStats: {}, combatStats: { 造成伤害加成: 10, 造成治疗加成: 15 } }]
      }
    ]
  };

  // 2a: 战斗机制词条计入装备评分
  assert.ok(Equipment.scoreEquipmentItem(itemStore.items[0]) > 200, '攻速25*4 + 增伤20*5 + 回内率30*2 + 回内量5*6 = 290分');

  // 1a: 叠加与减伤75%上限
  const unit = {
    id: 'u1', name: '侠客', team: 'ally', position: 'front_center', level: 40,
    maxHp: 2000, maxMp: 500, externalAttack: 200, internalAttack: 100,
    externalDefense: 100, internalDefense: 100, hit: 100, dodge: 100, crit: 100, antiCrit: 100, parry: 100,
    equipped: { mainWeapon: 'sw_haste', chest: 'armor_tank', head: 'helm_tank' }
  };
  const eff = Equipment.computeUnitEffectiveStats(unit, itemStore);
  assert.equal(eff.final.attackSpeedBonus, 0.25);
  assert.equal(eff.final.outgoingDamageMultiplier, 1.3); // 1 * (1 + (20 + 10)/100)
  assert.equal(eff.damageReductionCapped, true);
  assert.equal(eff.final.incomingDamageMultiplier, 0.25); // 75% max reduction cap
  assert.equal(eff.final.outgoingHealingMultiplier, 1.15);
  assert.equal(eff.final.incomingHealingMultiplier, 1.2);
  assert.equal(eff.final.energyReturnChanceBonus, 0.3);
  assert.equal(eff.final.energyReturnRatioBonus, 0.05);

  // BattleSimulation 真实读取 effective 中的攻速与增伤/减伤
  const sc = normalizeScenario({
    id: 'sc_mod', name: '机制词条测试', seed: 'mod-seed',
    units: [
      unit,
      { ...unit, id: 'e1', name: '靶子', team: 'enemy', equipped: {}, maxHp: 99999, basicBlocked: true }
    ]
  });
  const sim = new BattleSimulation(sc, { itemStoreData: itemStore });
  const ally = sim.getUnit('u1');
  assert.equal(sim.intervalFor(ally), 1.6, '2.0 / (1 + 0.25) = 1.6s');
});

test('武器理论普攻DPS独立于评分(3a)，支持随机模板必出中值估算(4a)与角色同级白板对比(5a)', () => {
  const slowWhite = {
    id: 'w_slow', name: '铁剑', slot: 'weapon', weaponCategory: '剑', handType: '单手',
    combatProfile: { interval: 3.0, range: 1, power: 1.0, externalRatio: 100, internalRatio: 0 }
  };
  const fastStrong = {
    id: 'w_fast', name: '神兵剑', slot: 'weapon', weaponCategory: '剑', handType: '单手',
    stats: { 外功攻击: 80 }, combatStats: { 攻速加成: 20, 造成伤害加成: 15 },
    combatProfile: {
      interval: 1.5, range: 2, power: 1.25, externalRatio: 100, internalRatio: 0,
      attackSegments: { mode: 'weighted', weights: [{ count: 2, weight: 100 }, { count: 3, weight: 50 }] }
    }
  };
  const dpsSlow = Equipment.estimateItemTheoreticalDps(slowWhite);
  const dpsFast = Equipment.estimateItemTheoreticalDps(fastStrong);
  assert.equal(dpsSlow.critIncluded, false);
  assert.equal(dpsSlow.isApproximate, false);
  assert.ok(dpsFast.dps > dpsSlow.dps * 4, '更短间隔+多段+高系数+增伤/攻速应显著提升理论DPS');
  assert.equal(Equipment.estimateItemTheoreticalDps({ id: 'chest1', slot: 'chest', stats: { 气血上限: 500 } }), null, '非武器不计算理论DPS');

  // 4a: 未掷骰的随机武器模板按必出词条中值估算并标记 isApproximate
  const randWeapon = {
    id: 'w_rand', name: '玄灵剑', slot: 'weapon', weaponCategory: '剑', handType: '双手',
    equipmentMode: 'random',
    combatProfile: { interval: 2.0, range: 2, power: 1.1 },
    randomConfig: {
      qualityWeights: { 白: 50, 金: 50 },
      attributes: {
        stats: { 外功攻击: { mode: 'guaranteed', min: 40, max: 100 } },
        combatStats: { 攻速加成: { mode: 'guaranteed', min: 10, max: 30 } }
      }
    }
  };
  const dpsRand = Equipment.estimateItemTheoreticalDps(randWeapon);
  assert.equal(dpsRand.isApproximate, true);
  assert.ok(dpsRand.dps > dpsSlow.dps, '随机模板应纳入必出外攻中值(70)与必出攻速中值(20%)');

  // 5a: 模拟角色实时普攻 DPS 相对同级白板拳脚给出正向提升
  const roleDps = Equipment.estimateCharacterBasicDps(
    { level: 40, force: 100, qi: 100, bone: 100, dex: 100 },
    { final: { 外功攻击: 250, 内功攻击: 80, 命中: 50 }, combatPctTotals: { 攻速加成: 20, 造成伤害加成: 15 } },
    { mainWeapon: fastStrong }
  );
  assert.equal(roleDps.sourceLabel, '主武器');
  assert.ok(roleDps.dps > roleDps.bareDps);
  assert.ok(roleDps.deltaPct > 0);
});
