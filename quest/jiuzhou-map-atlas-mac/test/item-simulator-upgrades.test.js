const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../assets/item-simulator.js'), 'utf8');
const combatEquipSource = fs.readFileSync(path.join(__dirname, '../assets/combat-equipment.js'), 'utf8');
const clone = value => JSON.parse(JSON.stringify(value));

function boot(initial, {confirmResult = true} = {}) {
  let stored = clone(initial);
  let syncToCombatCalled = 0;
  const controls = new Map();
  const root = {
    innerHTML: '',
    contains: () => false,
    querySelector: selector => controls.get(selector) || null,
    querySelectorAll: selector => [...controls.values()].filter(control => control.selectors.includes(selector))
  };
  function control(selector, dataset = {}, selectors = [selector]) {
    const listeners = new Map();
    const node = {
      dataset,
      selectors,
      value: '',
      checked: false,
      type: 'text',
      focus() {},
      dispatchEvent: event => listeners.get(event.type)?.({target: node}),
      addEventListener: (type, fn) => listeners.set(type, fn),
      fire(type = 'change') {
        assert.ok(listeners.has(type), `Missing ${type} handler for ${selector}`);
        listeners.get(type)({target: node});
      }
    };
    controls.set(selector, node);
    return node;
  }

  const actions = {};
  for (const name of [
    'edit', 'preview', 'template', 'save', 'duplicate', 'delete',
    'add-special-effect', 'remove-special-effect',
    'resimulate-template', 'reroll-equipped',
    'manage-sets', 'toggle-set-only-selected', 'show-more-set-members', 'close-set-manager',
    'manage-icons', 'close-icon-library',
    'open-batch-edit', 'apply-batch-edit', 'undo-batch-edit', 'close-batch-edit',
    'sync-to-combat-self'
  ]) {
    const dataset = {itemAction: name};
    if (name === 'reroll-equipped') dataset.slot = 'mainWeapon';
    if (name === 'remove-special-effect') dataset.effectIndex = '0';
    actions[name] = control(`[action-${name}]`, dataset, ['[data-item-action]']);
  }

  const specialPctToggle = control('[special-pct]', {specialAttribute: 'stats:外功攻击'}, ['[data-special-attribute]']);
  const weaponCatField = control('[field-weaponCategory]', {field: 'weaponCategory'}, ['[data-field]']);
  const specialEffectInput = control('[effect-0]', {specialEffectIndex: '0'}, ['[data-special-effect-index]']);
  const iconStatusSelect = control('#item-icon-status-filter');
  const auditSelect = control('#item-audit-filter');
  const iconLibFilterUnassigned = control('[icon-lib-unassigned]', {iconLibFilter: 'unassigned'}, ['[data-icon-lib-filter]']);
  const batchEnableLevel = control('[batch-en-level]', {batchEnable: 'enableLevelReq'}, ['[data-batch-enable]']);
  const batchValLevel = control('[batch-val-level]', {batchValue: 'levelReq'}, ['[data-batch-value]']);
  batchValLevel.type = 'number';
  const batchEnableWeaponCat = control('[batch-en-cat]', {batchEnable: 'enableWeaponCategory'}, ['[data-batch-enable]']);
  const batchValWeaponCat = control('[batch-val-cat]', {batchValue: 'weaponCategory'}, ['[data-batch-value]']);
  const batchEnableInterval = control('[batch-en-int]', {batchEnable: 'enableInterval'}, ['[data-batch-enable]']);
  const batchValInterval = control('[batch-val-int]', {batchValue: 'interval'}, ['[data-batch-value]']);
  batchValInterval.type = 'number';
  const batchEnableCloneWeights = control('[batch-en-weights]', {batchEnable: 'enableCloneQualityWeights'}, ['[data-batch-enable]']);

  const win = {
    __mudItemStore: {
      get: () => clone(stored),
      save: value => { stored = clone(value); }
    },
    __mudCombatApplyItemSimEquipmentToSelf: () => {
      syncToCombatCalled += 1;
      return {ok: true, unitId: 'self'};
    },
    addEventListener() {}
  };
  const context = {
    window: win,
    document: {
      getElementById: id => (id === 'item-simulator-root' ? root : null),
      addEventListener() {},
      activeElement: null
    },
    confirm: () => confirmResult,
    requestAnimationFrame: fn => fn(),
    console,
    setTimeout,
    clearTimeout,
    Event: class Event { constructor(type) { this.type = type; } }
  };
  vm.runInNewContext(combatEquipSource, context, {filename: 'combat-equipment.js'});
  win.MudCombatEquipment = context.MudCombatEquipment;
  vm.runInNewContext(source, context, {filename: 'item-simulator.js'});
  return {
    root,
    actions,
    specialPctToggle,
    weaponCatField,
    specialEffectInput,
    iconStatusSelect,
    auditSelect,
    iconLibFilterUnassigned,
    batchEnableLevel,
    batchValLevel,
    batchEnableWeaponCat,
    batchValWeaponCat,
    batchEnableInterval,
    batchValInterval,
    batchEnableCloneWeights,
    saved: () => clone(stored),
    syncCalls: () => syncToCombatCalled
  };
}

function baseFixture() {
  return {
    schemaVersion: 4,
    items: [
      {
        id: 'sword_rand',
        name: '寒铁长剑',
        equipmentMode: 'random',
        quality: '蓝',
        slot: 'weapon',
        handType: '主手',
        weaponCategory: '剑',
        levelReq: 20,
        maxDurability: 100,
        iconId: '1000',
        setId: 'set_a',
        combatProfile: {
          weaponType: '剑',
          interval: 1.5,
          range: 1,
          power: 1.1,
          externalRatio: 100,
          internalRatio: 0,
          breakLayers: 0,
          area: 'single',
          targetCount: 1,
          attackSegments: {mode: 'weighted', fixedCount: 2, weights: [{count: 2, weight: 100}, {count: 3, weight: 50}]}
        },
        randomConfig: {
          qualityWeights: {白: 0, 绿: 40, 蓝: 40, 紫: 20, 金: 0},
          standardValue: 300,
          maxOptional: 1,
          attributes: {
            stats: {
              '外功攻击': {mode: 'guaranteed', baseChance: 0, min: 30, max: 60},
              '会心': {mode: 'chance', baseChance: 50, min: 4, max: 12}
            }
          }
        }
      },
      {
        id: 'sword_fixed',
        name: '青锋剑',
        equipmentMode: 'fixed',
        quality: '紫',
        slot: 'weapon',
        handType: '主手',
        weaponCategory: '剑',
        levelReq: 25,
        maxDurability: 100,
        iconId: '',
        stats: {'外功攻击': 80},
        statPercents: {'外功攻击': 12},
        specialAttributes: {},
        specialEffects: [],
        combatProfile: {weaponType: '剑', interval: 1.2, range: 1, power: 1.25, externalRatio: 100, internalRatio: 0}
      },
      {
        id: 'dup_1',
        name: '重名刀',
        equipmentMode: 'random',
        quality: '白',
        slot: 'weapon',
        handType: '单手',
        weaponCategory: '刀',
        levelReq: 10,
        maxDurability: 100,
        iconId: '',
        combatProfile: null,
        randomConfig: {qualityWeights: {白: 100, 绿: 0, 蓝: 0, 紫: 0, 金: 0}, standardValue: 100, maxOptional: 0, attributes: {}}
      },
      {
        id: 'dup_2',
        name: '重名刀',
        equipmentMode: 'fixed',
        quality: '绿',
        slot: 'chest',
        levelReq: 10,
        maxDurability: 100,
        iconId: ''
      }
    ],
    icons: [
      {id: '1000', dataUrl: 'data:image/png;base64,QQ=='},
      {id: '1001', dataUrl: 'data:image/png;base64,Qg=='}
    ],
    iconSources: [],
    sets: [{id: 'set_a', name: '寒铁套', itemIds: ['sword_rand'], tiers: []}],
    character: {level: 40, force: 100, qi: 100, bone: 100, dex: 100},
    equipped: {mainWeapon: 'sword_rand'},
    equippedInstances: {
      mainWeapon: {
        id: 'sword_rand',
        templateId: 'sword_rand',
        instanceId: 'inst_old',
        name: '寒铁长剑',
        equipmentMode: 'random',
        quality: '绿',
        slot: 'weapon',
        handType: '主手',
        weaponCategory: '剑',
        stats: {'外功攻击': 35},
        combatProfile: {weaponType: '剑', interval: 1.5, range: 1, power: 1.1}
      }
    },
    activeItemId: 'sword_rand'
  };
}

test('Bug1：删除已穿戴随机装备时同步清理 equipped 与 equippedInstances', () => {
  const app = boot(baseFixture());
  app.actions.delete.fire('click');
  const saved = app.saved();
  assert.equal(saved.items.some(x => x.id === 'sword_rand'), false);
  assert.equal(saved.equipped.mainWeapon, undefined);
  assert.equal(saved.equippedInstances.mainWeapon, undefined);
  assert.deepEqual(saved.sets[0].itemIds, []);
});

test('Bug2：固定装备点「特」按钮同时标记固定值与百分比属性为附加属性', () => {
  const initial = baseFixture();
  initial.activeItemId = 'sword_fixed';
  initial.items[1].stats = {};
  initial.items[1].statPercents = {'外功攻击': 12};
  const app = boot(initial);
  app.actions.edit.fire('click');
  app.specialPctToggle.fire('click');
  const saved = app.saved();
  assert.equal(saved.items[1].specialAttributes['stats:外功攻击'], true);
  assert.equal(saved.items[1].specialAttributes['statPercents:外功攻击'], true);
  app.actions.save.fire('click');
  assert.match(app.root.innerHTML, /item-additional-title">附加属性[\s\S]*◆外功攻击%：<b>\+12%<\/b>/);
});

test('Bug4：修改兵器类别同步更新 combatProfile.weaponType，并支持特殊效果文案增改删与已穿随机装备重随', () => {
  const initial = baseFixture();
  initial.activeItemId = 'sword_fixed';
  const app = boot(initial);
  app.actions.edit.fire('click');
  app.weaponCatField.value = '枪';
  app.weaponCatField.fire('change');
  assert.equal(app.saved().items[1].weaponCategory, '枪');
  assert.equal(app.saved().items[1].combatProfile.weaponType, '枪');

  app.actions['add-special-effect'].fire('click');
  app.specialEffectInput.value = '命中后 20% 概率令敌方流血';
  app.specialEffectInput.fire('change');
  assert.equal(app.saved().items[1].specialEffects[0].text, '命中后 20% 概率令敌方流血');
  app.actions.save.fire('click');
  assert.match(app.root.innerHTML, /◆命中后 20% 概率令敌方流血/);

  // 重随已穿戴的随机主武器实例
  const beforeInstId = app.saved().equippedInstances.mainWeapon.instanceId;
  app.actions['reroll-equipped'].fire('click');
  const afterInst = app.saved().equippedInstances.mainWeapon;
  assert.equal(afterInst.templateId, 'sword_rand');
  assert.notEqual(afterInst.instanceId, beforeInstId);
});

test('功能1+2：复制装备创建副本并同步套装；预览卡片对比当前同槽已穿装备且替换掉禁用的丢弃按钮', () => {
  const initial = baseFixture();
  initial.activeItemId = 'sword_fixed';
  const app = boot(initial);
  // 预览 sword_fixed 时，主武器已穿 sword_rand，应展示装备对比块且底部是“复制”而非禁用“丢弃”
  assert.match(app.root.innerHTML, /item-compare-card/);
  assert.match(app.root.innerHTML, /对比已装备·主武器：[\s\S]*寒铁长剑/);
  assert.match(app.root.innerHTML, /data-item-action="duplicate"[^>]*>复制<\/button>/);
  assert.doesNotMatch(app.root.innerHTML, /<button disabled>丢弃<\/button>/);

  // 复制 sword_rand（含套装归属）
  const app2 = boot(baseFixture());
  app2.actions.duplicate.fire('click');
  const saved = app2.saved();
  assert.equal(saved.items.length, 5);
  assert.equal(saved.items[1].name, '寒铁长剑 · 副本');
  assert.notEqual(saved.items[1].id, 'sword_rand');
  assert.equal(saved.sets[0].itemIds.includes(saved.items[1].id), true);
});

test('功能3：随机装备模板页展示武器战斗参数/段数并运行 500 次模拟抽样分布', () => {
  const app = boot(baseFixture());
  app.actions.template.fire('click');
  assert.match(app.root.innerHTML, /武器战斗参数与攻击段数/);
  assert.match(app.root.innerHTML, /期望 2\.33 段/);
  assert.match(app.root.innerHTML, /500 次模拟抽样分布/);
  assert.match(app.root.innerHTML, /装备评分分布/);
  assert.match(app.root.innerHTML, /理论普攻 DPS 分布/);
  assert.match(app.root.innerHTML, /理论 40%/);
  app.actions['resimulate-template'].fire('click');
  assert.match(app.root.innerHTML, /500 次模拟抽样分布/);
});

test('功能4：按当前筛选结果批量修改（等级、类别、攻速、复制品质权重）并支持一键撤销', () => {
  const app = boot(baseFixture());
  const beforeSnapshot = app.saved().items.map(x => ({id: x.id, levelReq: x.levelReq, weaponCategory: x.weaponCategory, interval: x.combatProfile?.interval, weights: x.randomConfig?.qualityWeights}));

  app.actions['open-batch-edit'].fire('click');
  assert.match(app.root.innerHTML, /item-batch-edit-dialog/);
  assert.match(app.root.innerHTML, /作用于当前筛选结果 <b>4<\/b> 件/);

  app.batchEnableLevel.checked = true;
  app.batchEnableLevel.fire('change');
  app.batchValLevel.value = 35;
  app.batchValLevel.fire('change');

  app.batchEnableWeaponCat.checked = true;
  app.batchEnableWeaponCat.fire('change');
  app.batchValWeaponCat.value = '枪';
  app.batchValWeaponCat.fire('change');

  app.batchEnableInterval.checked = true;
  app.batchEnableInterval.fire('change');
  app.batchValInterval.value = 1.8;
  app.batchValInterval.fire('change');

  app.batchEnableCloneWeights.checked = true;
  app.batchEnableCloneWeights.fire('change');

  app.actions['apply-batch-edit'].fire('click');
  const afterApply = app.saved();
  // 所有 4 件等级改为 35
  assert.equal(afterApply.items.every(x => x.levelReq === 35), true);
  // 3 件武器类别改为 枪 且 combatProfile.weaponType 同步为 枪、interval 改为 1.8
  const weaponsAfter = afterApply.items.filter(x => x.slot === 'weapon');
  assert.equal(weaponsAfter.length, 3);
  assert.equal(weaponsAfter.every(x => x.weaponCategory === '枪' && x.combatProfile.weaponType === '枪' && x.combatProfile.interval === 1.8), true);
  // 护甲不受武器字段影响
  assert.equal(afterApply.items.find(x => x.id === 'dup_2').weaponCategory, undefined);
  // 随机装备 dup_1 复制了 sword_rand 的品质权重
  assert.deepEqual(afterApply.items.find(x => x.id === 'dup_1').randomConfig.qualityWeights, {白: 0, 绿: 40, 蓝: 40, 紫: 20, 金: 0});
  assert.match(app.root.innerHTML, /撤销批量 \(4\)/);

  // 一键撤销恢复原状
  app.actions['undo-batch-edit'].fire('click');
  const afterUndo = app.saved().items.map(x => ({id: x.id, levelReq: x.levelReq, weaponCategory: x.weaponCategory, interval: x.combatProfile?.interval, weights: x.randomConfig?.qualityWeights}));
  assert.deepEqual(afterUndo, beforeSnapshot);
});

test('功能5+Bug3+战斗同步：巡检筛选（无图标/重名/缺战斗参数武器）、图标库筛选、套装管理搜索上限与一键同步战斗·自己', () => {
  const initial = baseFixture();
  // 构造 140 件装备测试套装管理器未选上限折叠
  for (let i = 0; i < 130; i += 1) {
    initial.items.push({id: `extra_${i}`, name: `测试护甲${i}`, equipmentMode: 'fixed', quality: '白', slot: 'chest', levelReq: 1, maxDurability: 100, iconId: '1000'});
  }
  const app = boot(initial);

  // 无图标筛选：只剩 sword_fixed, dup_1, dup_2 共 3 件
  app.iconStatusSelect.value = 'missing';
  app.iconStatusSelect.fire('change');
  assert.match(app.root.innerHTML, /找到 3 \/ 134 件装备/);

  // 缺战斗参数武器筛选：只剩 dup_1
  app.iconStatusSelect.value = 'all';
  app.iconStatusSelect.fire('change');
  app.auditSelect.value = 'missing-combat';
  app.auditSelect.fire('change');
  assert.match(app.root.innerHTML, /找到 1 \/ 134 件装备/);
  assert.match(app.root.innerHTML, /data-item-id="dup_1"/);

  // 重名装备筛选：dup_1 + dup_2
  app.auditSelect.value = 'duplicate-name';
  app.auditSelect.fire('change');
  assert.match(app.root.innerHTML, /找到 2 \/ 134 件装备/);

  // 套装管理器未选超过 120 件时默认折叠，可点展开或仅看已选
  app.actions['manage-sets'].fire('click');
  assert.match(app.root.innerHTML, /set-manager-member-search/);
  assert.match(app.root.innerHTML, /展开剩余 13 件未选装备/);
  app.actions['toggle-set-only-selected'].fire('click');
  assert.doesNotMatch(app.root.innerHTML, /展开剩余/);
  app.actions['close-set-manager'].fire('click');

  // 图标库按未分配筛选：只剩 1001
  app.actions['manage-icons'].fire('click');
  app.iconLibFilterUnassigned.fire('click');
  assert.match(app.root.innerHTML, /data-icon-id="1001"/);
  assert.doesNotMatch(app.root.innerHTML, /data-icon-id="1000"/);
  app.actions['close-icon-library'].fire('click');

  // 一键同步穿搭到战斗模拟·自己
  app.actions['sync-to-combat-self'].fire('click');
  assert.equal(app.syncCalls(), 1);
});
