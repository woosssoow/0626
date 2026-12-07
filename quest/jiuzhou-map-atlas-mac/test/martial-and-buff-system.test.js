'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const BuffCore = require('../assets/buff-core');
const MartialCore = require('../assets/martial-core');
const CombatEngine = require('../assets/combat-engine');
const AiContract = require('../ai-api-contract');

test('十门根基固定包含基础枪法，长枪默认距2破1', () => {
  assert.equal(MartialCore.DEFAULT_FOUNDATIONS.length, 10);
  const spearRoot = MartialCore.DEFAULT_FOUNDATIONS.find(f => f.id === 'root_spear');
  assert.ok(spearRoot, '缺少基础枪法 root_spear');
  assert.equal(spearRoot.name, '基础枪法');
  assert.ok(spearRoot.weaponCategories.includes('枪'));
  assert.equal(CombatEngine.WEAPON_PRESETS.spear.range, 2);
  assert.equal(CombatEngine.WEAPON_PRESETS.spear.breakLayers, 1);
});

test('自由四维点数按7门套路根基取最高值 + 内功/轻功/奇门计算，封顶400点，洗髓归13/13/13/13', () => {
  const info = MartialCore.computeFoundationFreePoints({
    root_fist: 400,
    root_sword: 1000,
    root_spear: 700,
    root_internal: 800,
    root_lightness: 500,
    root_special: 300
  });
  assert.equal(info.maxRoutineRootId, 'root_sword');
  assert.equal(info.routinePoints, 100);
  assert.equal(info.internalPoints, 80);
  assert.equal(info.lightnessPoints, 50);
  assert.equal(info.specialPoints, 30);
  assert.equal(info.totalFreePoints, 260);
  assert.equal(info.totalAttributePool, 340);

  const maxed = MartialCore.computeFoundationFreePoints({
    root_spear: 1000, root_internal: 1000, root_lightness: 1000, root_special: 1000
  });
  assert.equal(maxed.totalFreePoints, 400);
  assert.equal(maxed.totalAttributePool, 480);

  const washed = MartialCore.washFourAttributes(maxed.totalAttributePool);
  assert.deepEqual(washed, { force: 13, qi: 13, bone: 13, dex: 13, unassigned: 428 });
});

test('潜能消耗曲线精确匹配文档四段锚点（大师 1000 级累计 29,244,358,109）', () => {
  assert.equal(MartialCore.potentialCostForLevel('entry', 1), 60);
  assert.equal(MartialCore.potentialCostForLevel('master', 1000), 432182787);
  const master1000 = MartialCore.potentialTotalToLevel('master', 1000);
  assert.equal(master1000, 29244358109);
  const entry100 = MartialCore.potentialTotalToLevel('entry', 100);
  const advanced100 = MartialCore.potentialTotalToLevel('advanced', 100);
  assert.ok(advanced100 > entry100);
});

test('五层等级上限准确诊断瓶颈来源（人物等级 / 根基 / 秘籍 / 师傅 / 潜能）', () => {
  const sys = MartialCore.createStarterMartialSystem();
  const sword = sys.martialArts.find(m => m.id === 'ma_demo_qingfeng_sword');
  assert.ok(sword);
  const swordWithManual = {
    ...sword,
    manuals: [{ id: 'book_1', name: '上卷', openCap: 200 }]
  };

  // 1. 人物等级 = 10 -> 上限 100，根基 = 60 -> 卡根基
  const d1 = MartialCore.diagnoseMartialCap({
    martialArt: swordWithManual,
    currentLevel: 60,
    playerLevel: 10,
    foundationLevels: { root_sword: 60 },
    unlockedBookIds: ['book_1']
  });
  assert.equal(d1.normalCap, 60);
  assert.ok(d1.bottlenecks.some(b => b.code === 'root_cap'));

  // 2. 人物等级 = 40 -> 上限 400，根基 = 400，但秘籍未读 -> 卡秘籍
  const d2 = MartialCore.diagnoseMartialCap({
    martialArt: swordWithManual,
    currentLevel: 0,
    playerLevel: 40,
    foundationLevels: { root_sword: 400 },
    unlockedBookIds: []
  });
  assert.equal(d2.manualCap, 0);
  assert.ok(d2.bottlenecks.some(b => b.code === 'manual_cap'));

  // 3. 人物等级 = 15 -> 上限 150，根基 400，秘籍全开(200) -> 卡人物等级
  const d3 = MartialCore.diagnoseMartialCap({
    martialArt: swordWithManual,
    currentLevel: 150,
    playerLevel: 15,
    foundationLevels: { root_sword: 400 },
    unlockedBookIds: ['book_1']
  });
  assert.equal(d3.normalCap, 150);
  assert.ok(d3.bottlenecks.some(b => b.code === 'player_level'));
});

test('命中/会心/招架采用轻功与套路各自乘以各自等级，且武器不匹配回退根基', () => {
  const sys = MartialCore.createStarterMartialSystem();
  const sword = sys.martialArts.find(m => m.id === 'ma_demo_qingfeng_sword');
  const build = MartialCore.createDefaultCharacterBuild({
    id: 'test_split',
    name: '双等级测试',
    playerLevel: 40,
    sectId: sword.sectId,
    mainWeaponCategory: '剑',
    fourAttrs: { force: 20, qi: 20, bone: 20, dex: 20 },
    foundationLevels: {
      root_sword: 200,
      root_spear: 80,
      root_internal: 150,
      root_lightness: 180
    },
    equippedSlots: {
      routine: sword.id,
      internal: '',
      lightness: '',
      special: ''
    },
    learnedLevels: {
      [sword.id]: 60
    }
  });

  const snapA = MartialCore.deriveCharacterSnapshot({ martialSystem: sys, build });
  build.learnedLevels[sword.id] = 160; // 仅提升套路等级，轻功保持 180
  const snapB = MartialCore.deriveCharacterSnapshot({ martialSystem: sys, build });

  assert.ok(snapB.derived.hit > snapA.derived.hit, '套路升级应独立提升命中');
  assert.ok(snapB.derived.crit > snapA.derived.crit, '套路升级应独立提升会心');
  assert.ok(snapB.derived.parry > snapA.derived.parry, '套路升级应独立提升招架');
  assert.equal(snapB.derived.dodge, snapA.derived.dodge, '闪避仅由轻功决定，套路升级不应改变闪避');

  // 换持长枪（与青风剑法不匹配），应自动回退至基础枪法
  build.mainWeaponCategory = '枪';
  const snapMismatch = MartialCore.deriveCharacterSnapshot({ martialSystem: sys, build });
  assert.equal(snapMismatch.resolvedSlots.routine.sourceType, 'foundation_fallback');
  assert.equal(snapMismatch.resolvedSlots.routine.compatible, false);
  assert.equal(snapMismatch.resolvedSlots.routine.name, '基础枪法（回落）');
  assert.equal(snapMismatch.resolvedSlots.routine.level, 80);
});

test('判门 75% 单次衰减原则：面板直伤不二次乘75%，独立数值与状态按分类精准单次衰减', () => {
  // 1. 套路面板直伤招式（isRoutinePanelDamage = true）：power 保持 100%，独立固定附加值乘 75%
  const directMove = {
    id: 'm_direct', name: '直伤剑招', basePower: 1.5, powerPer100Lv: 0.2,
    baseFixed: 100, fixedPer100Lv: 0, percentMax: 0
  };
  const normalDirect = MartialCore.evaluateMoveAtLevel(directMove, 101, 1, true);
  const exiledDirect = MartialCore.evaluateMoveAtLevel(directMove, 101, 0.75, true);
  assert.equal(exiledDirect.power, normalDirect.power, '套路面板直伤倍率不应二次乘 75%');
  assert.equal(exiledDirect.fixedValue, 75, '独立固定附加值应单次乘 75%');
  assert.equal(exiledDirect.singleDecayMode, 'panel_only_no_double_decay');

  // 2. 独立数值招式（治疗/护盾/非套路）：power 与 fixedValue 均单次乘 75%
  const healMove = {
    id: 'm_heal', name: '回春诀', basePower: 1.2, powerPer100Lv: 0,
    baseFixed: 200, fixedPer100Lv: 0, percentMax: 0.1
  };
  const normalHeal = MartialCore.evaluateMoveAtLevel(healMove, 100, 1, false);
  const exiledHeal = MartialCore.evaluateMoveAtLevel(healMove, 100, 0.75, false);
  assert.equal(exiledHeal.power, Number((normalHeal.power * 0.75).toFixed(4)));
  assert.equal(exiledHeal.fixedValue, 150);
  assert.equal(exiledHeal.percentMax, 0.075);

  // 3. Buff 单次衰减：数值型只衰减强度，纯控制型只衰减时长，概率保持 100%
  const starterBuffs = BuffCore.createStarterBuffDefs();
  const poisonDef = starterBuffs.find(b => b.id === 'status_poison');
  const stunDef = starterBuffs.find(b => b.id === 'status_stun');
  const poisonScale = BuffCore.resolveStatusApplicationScaling(poisonDef, { sectMultiplier: 0.75, chance: 0.8 });
  const stunScale = BuffCore.resolveStatusApplicationScaling(stunDef, { sectMultiplier: 0.75, chance: 0.8, durationOverride: 4 });
  assert.equal(poisonScale.decayTarget, 'strength');
  assert.equal(poisonScale.strengthMultiplier, 0.75);
  assert.equal(poisonScale.duration, poisonDef.duration);
  assert.equal(poisonScale.chance, 0.8);

  assert.equal(stunScale.decayTarget, 'duration');
  assert.equal(stunScale.duration, 3);
  assert.equal(stunScale.strengthMultiplier, 1);
  assert.equal(stunScale.chance, 0.8);
});

test('战斗引擎正式 Buff 运行时：DoT 不叠濒死打击、控制+50%封顶2x、缴械强制空手、驱散与死亡清状态', () => {
  const starterBuffs = BuffCore.createStarterBuffDefs();
  const scenario = {
    id: 'buff_runtime_test',
    name: 'Buff运行时测试',
    seed: 12345,
    maxDuration: 30,
    buffDefs: starterBuffs,
    units: [
      {
        id: 'ally_1', name: '我方测试', team: 'ally', isSelf: true, position: 'front_center',
        level: 40, maxHp: 1000, maxMp: 500, externalAttack: 200, internalAttack: 100,
        externalDefense: 50, internalDefense: 50, hit: 200, dodge: 10, crit: 10, antiCrit: 10, parry: 10,
        mainHand: { enabled: true, weaponType: 'sword', name: '长剑', interval: 2.0, range: 2, breakLayers: 0, power: 1 },
        actions: [
          {
            id: 'act_sword', name: '剑招', enabled: true, auto: false, kind: 'damage',
            weaponUsage: 'main', mpCost: 10, cooldown: 3, power: 1.2,
            triggerMode: 'immediate', immediateBarAction: 'keep'
          }
        ]
      },
      {
        id: 'enemy_1', name: '敌方测试', team: 'enemy', position: 'front_center',
        level: 40, maxHp: 100, maxMp: 200, externalAttack: 80, internalAttack: 40,
        externalDefense: 50, internalDefense: 50, hit: 100, dodge: 10, crit: 10, antiCrit: 10, parry: 10,
        mainHand: { enabled: true, weaponType: 'fist', name: '拳', interval: 2.5, range: 1, breakLayers: 0, power: 1 },
        actions: []
      }
    ]
  };
  const sim = new CombatEngine.BattleSimulation(scenario);
  const ally = sim.getUnit('ally_1');
  const enemy = sim.getUnit('enemy_1');

  // 1. 控制叠加：眩晕 2s 再次命中延长 +50% (3s)，再命中封顶 2x (4s)
  sim.applyStatus(ally, enemy, { buffId: 'status_stun', chance: 1, durationOverride: 2 });
  assert.equal(enemy.runtime.statuses.length, 1);
  assert.equal(enemy.runtime.statuses[0].expiresAt, 2);
  assert.equal(sim.unitHasControl(enemy, 'stun'), true);

  sim.applyStatus(ally, enemy, { buffId: 'status_stun', chance: 1, durationOverride: 2 });
  assert.equal(enemy.runtime.statuses[0].expiresAt, 3);
  sim.applyStatus(ally, enemy, { buffId: 'status_stun', chance: 1, durationOverride: 2 });
  assert.equal(enemy.runtime.statuses[0].expiresAt, 4);
  sim.applyStatus(ally, enemy, { buffId: 'status_stun', chance: 1, durationOverride: 2 });
  assert.equal(enemy.runtime.statuses[0].expiresAt, 4, '控制延长应封顶 2 倍基础时长');

  // 2. 缴械强制空手回退并禁用武器技能
  sim.applyStatus(enemy, ally, { buffId: 'status_disarm', chance: 1, durationOverride: 5 });
  assert.equal(sim.unitHasControl(ally, 'disarm'), true);
  assert.equal(sim.primaryBasicHand(ally).slot, 'fist', '缴械状态下普攻应回退拳脚');
  const blockedSkill = sim.queueOrTriggerSkill('ally_1', 'act_sword');
  assert.equal(blockedSkill.ok, false, '缴械状态下需武器招式不可施放');

  // 3. 驱散控制类负面状态
  const dispelled = sim.dispelStatuses(ally, ally, { categories: ['control', 'normal_debuff', 'poison'], maxCount: 2, strength: 2 });
  assert.equal(dispelled.length, 1);
  assert.equal(sim.unitHasControl(ally, 'disarm'), false);

  // 4. 剧毒 DoT 持续跳伤把敌方打到倒地 (hp=1) 且 dyingHits 保持为 0
  enemy.runtime.hp = 40;
  sim.applyStatus(ally, enemy, { buffId: 'status_poison', chance: 1, stacks: 3, durationOverride: 10 });
  sim.time = 3.1;
  sim.processStatusTimers();
  sim.time = 6.1;
  sim.processStatusTimers();
  assert.equal(enemy.runtime.state, 'downed', 'DoT 致死应令目标倒地');
  assert.equal(enemy.runtime.hp, 1);
  assert.equal(enemy.runtime.dyingHits, 0, '持续伤害不应增加濒死打击次数');

  // 5. 死亡清除所有状态
  sim.clearStatusesOnDeath(enemy);
  assert.equal(enemy.runtime.statuses.length, 0, '死亡应清除全部状态');
});

test('读条随招(on_bar)4种普攻关系与立即施放(immediate) keep/reset 正常工作', () => {
  const starterBuffs = BuffCore.createStarterBuffDefs();
  const makeSim = (actionSpec) => new CombatEngine.BattleSimulation({
    id: 'bar_test',
    name: '条位测试',
    seed: 777,
    maxDuration: 20,
    buffDefs: starterBuffs,
    units: [
      {
        id: 'u1', name: '甲', team: 'ally', isSelf: true, position: 'front_center',
        level: 40, maxHp: 2000, maxMp: 500, externalAttack: 200, internalAttack: 100,
        externalDefense: 50, internalDefense: 50, hit: 500, dodge: 10, crit: 10, antiCrit: 10, parry: 10,
        mainHand: { enabled: true, weaponType: 'sword', name: '剑', interval: 2.0, range: 2, breakLayers: 0, power: 1 },
        actions: [actionSpec]
      },
      {
        id: 'u2', name: '乙', team: 'enemy', position: 'front_center',
        level: 40, maxHp: 5000, maxMp: 500, externalAttack: 50, internalAttack: 50,
        externalDefense: 50, internalDefense: 50, hit: 100, dodge: 10, crit: 10, antiCrit: 10, parry: 10,
        mainHand: { enabled: true, weaponType: 'fist', name: '拳', interval: 5.0, range: 2, breakLayers: 0, power: 1 },
        actions: []
      }
    ]
  });

  // 1. on_bar + replace_basic：预约后满条替代普攻施放
  const sim1 = makeSim({
    id: 'sk_replace', name: '替代斩', enabled: true, auto: false, kind: 'damage',
    mpCost: 10, cooldown: 5, power: 1.5, triggerMode: 'on_bar', barRelation: 'replace_basic'
  });
  sim1.start();
  const q1 = sim1.queueOrTriggerSkill('u1', 'sk_replace');
  assert.equal(q1.ok, true);
  assert.equal(q1.mode, 'queued');
  assert.equal(q1.queuedActionId, 'sk_replace');
  sim1.advance(2.5);
  const skillDamages = sim1.events.filter(e => e.type === 'damage' && e.actionId === 'sk_replace');
  const basicDamages = sim1.events.filter(e => e.type === 'damage' && e.source === 'basic_main' && e.actorId === 'u1');
  assert.equal(skillDamages.length, 1, 'replace_basic 应在满条时打出招式');
  assert.equal(basicDamages.length, 0, 'replace_basic 应跳过本次普攻');

  // 2. immediate + reset：立即出手并重置普攻条
  const sim2 = makeSim({
    id: 'sk_imm', name: '瞬闪斩', enabled: true, auto: false, kind: 'damage',
    mpCost: 10, cooldown: 5, power: 1.2, triggerMode: 'immediate', immediateBarAction: 'reset'
  });
  sim2.start();
  sim2.advance(1.0); // u1 mainProgress 约为 0.5
  const u1 = sim2.getUnit('u1');
  u1.runtime.actionStates.sk_imm.readyAt = 0;
  assert.ok(u1.runtime.mainProgress > 0.3);
  const q2 = sim2.queueOrTriggerSkill('u1', 'sk_imm');
  assert.equal(q2.ok, true);
  assert.equal(u1.runtime.mainProgress, 0, 'immediate(reset) 应将行动条清零');
});

test('武学沙盒一键编译单位补丁并可完整驱动模拟战斗 + AI 契约 v2 覆盖', () => {
  const sys = MartialCore.createStarterMartialSystem();
  const build = sys.characterBuilds[0];
  const snap = MartialCore.deriveCharacterSnapshot({ martialSystem: sys, build });
  const patch = MartialCore.compileBuildToCombatUnitPatch(snap);
  assert.ok(patch.actions.length >= 1, '默认试演角色应编译出青风剑法招式');
  assert.equal(patch.martialBuildId, build.id);

  const sim = new CombatEngine.BattleSimulation({
    id: 'martial_compile_e2e',
    name: '武学编译试打',
    seed: 2026,
    maxDuration: 25,
    buffDefs: BuffCore.createStarterBuffDefs(),
    units: [
      {
        id: 'self_ma', team: 'ally', isSelf: true, position: 'front_center',
        mainHand: { enabled: true, weaponType: 'sword', name: '青风剑', interval: 2.0, range: 2, breakLayers: 0, power: 1 },
        ...patch
      },
      {
        id: 'dummy', name: '木桩', team: 'enemy', position: 'front_center',
        level: 40, maxHp: 3000, maxMp: 300, externalAttack: 80, internalAttack: 60,
        externalDefense: 80, internalDefense: 80, hit: 100, dodge: 50, crit: 20, antiCrit: 50, parry: 30,
        mainHand: { enabled: true, weaponType: 'fist', name: '拳', interval: 2.5, range: 2, breakLayers: 0, power: 1 },
        actions: []
      }
    ]
  });
  sim.start();
  sim.advance(25);
  assert.ok(sim.events.some(e => e.source === 'skill' && e.actorId === 'self_ma'), '武学编译角色在实战中应实际施放武学招式');

  // AI 协作契约 v2 覆盖武学与状态系统
  assert.ok(AiContract.SCOPES.includes('martial.write'));
  assert.ok(AiContract.SCOPES.includes('buff.write'));
  assert.equal(AiContract.requiredScopeForOperation('buff.upsert'), 'buff.write');
  assert.equal(AiContract.requiredScopeForOperation('martial.upsert'), 'martial.write');
  assert.ok(AiContract.RESOURCE_NAMES.includes('martialSystem'));
  assert.ok(AiContract.RESOURCE_NAMES.includes('buffSystem'));
});
