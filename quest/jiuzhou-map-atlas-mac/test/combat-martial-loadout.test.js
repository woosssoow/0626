'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const MartialCore = require('../assets/martial-core');
const CombatEngine = require('../assets/combat-engine');
const BuffCore = require('../assets/buff-core');

function makeTestMartialSystem() {
  const starter = MartialCore.createStarterMartialSystem();
  // Add a 2-move sword routine (Lv.10 & Lv.150) and an internal art with aura + 1 move (Lv.50)
  const swordRoutine = MartialCore.createDefaultMartialArt({
    id: 'ma_test_sword',
    name: '青岚三叠剑',
    sectId: 'qinglan',
    tier: 'advanced',
    category: 'routine',
    rootId: 'root_sword',
    allowedWeapons: ['剑'],
    coeffs: { wai: 110, nei: 30, hit: 36, crit: 28, parry: 20 },
    moves: [
      MartialCore.createDefaultMove({
        id: 'mv_sw_1', name: '青风斩', unlockLevel: 10, kind: 'damage',
        basePower: 1.2, powerPer100Lv: 0.2, mpCost: 15, cooldown: 4,
        triggerMode: 'immediate', distanceSource: 'weapon'
      }),
      MartialCore.createDefaultMove({
        id: 'mv_sw_2', name: '叠浪绝剑', unlockLevel: 150, kind: 'damage',
        basePower: 2.1, powerPer100Lv: 0.3, mpCost: 35, cooldown: 10,
        triggerMode: 'immediate', distanceSource: 'custom', minRange: 1, maxRange: 3
      })
    ]
  });
  const internalArt = MartialCore.createDefaultMartialArt({
    id: 'ma_test_internal',
    name: '纯阳吐纳功',
    sectId: 'taixuan',
    tier: 'superior',
    category: 'internal',
    rootId: 'root_internal',
    coeffs: { wai_def: 85, nei_def: 95, qi: 260, neili: 180, non_crit: 36 },
    passive: {
      attrMods: [{ target: 'bone', mode: 'flat', baseValue: 10, per100Lv: 5 }],
      combatMods: [{ target: 'outgoingHealingBonus', baseValue: 0.1, per100Lv: 0 }],
      auraBuffIds: ['status_qi_barrier']
    },
    moves: [
      MartialCore.createDefaultMove({
        id: 'mv_in_1', name: '聚气护心', unlockLevel: 50, kind: 'shield',
        basePower: 0.8, powerPer100Lv: 0.1, baseFixed: 60, fixedPer100Lv: 20,
        mpCost: 20, cooldown: 8, triggerMode: 'immediate', distanceSource: 'ignore', faction: 'self'
      })
    ]
  });
  starter.martialArts.push(swordRoutine, internalArt);
  return starter;
}

test('单位四槽位武学激发按有效等级自动解锁招式、叠加装备并支持手动触发释放', () => {
  const martialSystem = makeTestMartialSystem();
  const buffSystem = BuffCore.createDefaultBuffSystem();
  const itemStoreData = {
    items: [
      {
        id: 'wp_sword_1', name: '精钢长剑', slot: 'mainWeapon', equipType: '武器',
        weaponCategory: '剑', handType: '单手', levelReq: 1,
        stats: { '外功攻击': 50, '气血上限': 120 },
        combatProfile: { weaponType: 'sword', interval: 2.2, range: 2, breakLayers: 0, power: 1 }
      },
      {
        id: 'wp_blade_1', name: '虎头单刀', slot: 'mainWeapon', equipType: '武器',
        weaponCategory: '刀', handType: '单手', levelReq: 1,
        stats: { '外功攻击': 50 },
        combatProfile: { weaponType: 'blade', interval: 2.5, range: 2, breakLayers: 0, power: 1 }
      }
    ],
    sets: []
  };

  const scenario = CombatEngine.defaultScenario();
  const selfUnitCfg = scenario.units.find(u => u.isSelf);
  selfUnitCfg.level = 40;
  selfUnitCfg.equipped = { mainWeapon: 'wp_sword_1' };
  selfUnitCfg.martialLoadout = {
    exiled: false,
    slots: {
      routine: { martialArtId: 'ma_test_sword', level: 80 },
      internal: { martialArtId: 'ma_test_internal', level: 60 },
      lightness: { martialArtId: '', level: 100 },
      special: { martialArtId: '', level: 100 }
    },
    moveOverrides: {}
  };

  const engine = new CombatEngine.BattleSimulation(scenario, {
    seed: 'loadout-seed',
    martialSystem,
    buffCatalog: buffSystem.buffs,
    itemStoreData
  });

  const self = engine.getUnit(selfUnitCfg.id);
  assert.ok(self.martialSummary, 'martialSummary should be computed');
  assert.equal(self.config.martialDriven, true);
  // Lv.80 sword unlocks mv_sw_1 (Lv.10) but NOT mv_sw_2 (Lv.150); Lv.60 internal unlocks mv_in_1 (Lv.50)
  const actionNames = self.config.actions.map(a => a.name);
  assert.deepEqual(actionNames, ['青风斩', '聚气护心']);
  // Equipment +50 externalAttack stacks cleanly on top of martial bare externalAttack
  assert.ok(self.effective.externalAttack > self.martialSummary.bare.externalAttack);
  assert.ok(self.effective.maxHp > self.martialSummary.bare.maxHp);
  // Opening aura buff registered from internalArt
  assert.equal(self.config.passiveAuraBuffs.length, 1);
  assert.equal(self.config.passiveAuraBuffs[0].buffId, 'status_qi_barrier');

  // Raising routine level to 200 immediately unlocks 叠浪绝剑!
  engine.updateUnit(self.config.id, {
    martialLoadout: {
      ...self.config.martialLoadout,
      slots: {
        ...self.config.martialLoadout.slots,
        routine: { martialArtId: 'ma_test_sword', level: 200 }
      }
    }
  });
  assert.deepEqual(self.config.actions.map(a => a.name), ['青风斩', '叠浪绝剑', '聚气护心']);

  // Click to trigger unlocked move during running battle
  engine.start();
  const castRes = engine.queueOrTriggerSkill(self.config.id, self.config.actions[0].id);
  assert.equal(castRes.ok, true, 'unlocked martial move should be castable immediately');

  // Toggling 叛门 (exiled: true) applies 0.75x decay to sect martial arts (externalAttack drops, independent shield fixed drops)
  const atkNormal = self.martialSummary.bare.externalAttack;
  const shieldNormal = self.config.actions.find(a => a.name === '聚气护心').fixedValue;
  engine.updateUnit(self.config.id, {
    martialLoadout: { ...self.config.martialLoadout, exiled: true }
  });
  const atkExiled = self.martialSummary.bare.externalAttack;
  const shieldExiled = self.config.actions.find(a => a.name === '聚气护心').fixedValue;
  assert.ok(atkExiled < atkNormal, `expected exiled atk ${atkExiled} < normal ${atkNormal}`);
  assert.ok(shieldExiled < shieldNormal, `expected exiled shield fixed ${shieldExiled} < normal ${shieldNormal}`);

  // Detail 2a: Switching main weapon to blade (刀) disables sword routine moves while keeping internal art moves!
  engine.updateUnit(self.config.id, {
    equipped: { mainWeapon: 'wp_blade_1' }
  });
  assert.equal(self.martialSummary.resolvedSlots.routine.compatible, false);
  assert.deepEqual(self.config.actions.map(a => a.name), ['聚气护心']);
  const blocked = self.martialSummary.allMoves.filter(m => m.weaponBlocked);
  assert.equal(blocked.length, 2, 'both sword routine moves should be reported as weaponBlocked');
});
