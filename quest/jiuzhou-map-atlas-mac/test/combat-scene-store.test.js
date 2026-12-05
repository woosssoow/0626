'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'assets', 'jiuzhou-map-atlas.html'), 'utf8');

function hostSource(start, end) {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `缺少宿主代码：${start}`);
  return html.slice(from, to);
}

function createHost() {
  const dispatched = [];
  const context = {
    window: {dispatchEvent: event => dispatched.push(event)},
    CustomEvent: class CustomEvent {
      constructor(type, options) { this.type = type; this.detail = options.detail; }
    },
    planning: {combatSimulation: null},
    savePlanning() { context.saves += 1; },
    flushNativePlanningSave() { context.flushes += 1; return Promise.resolve('written'); },
    saves: 0,
    flushes: 0
  };
  vm.createContext(context);
  vm.runInContext(`
    const COMBAT_SCHEMA_VERSION = 1;
    const COMBAT_TRANSIENT_KEYS = new Set(['runtime', 'events', 'status']);
    const COMBAT_OBSOLETE_KEYS = new Set(['offhandDamageMultiplier', 'offhandMultiplierMax']);
    const COMBAT_STORE_CHANGED_EVENT = 'mud:combat-store-changed';
    const clonePlanningValue = value => JSON.parse(JSON.stringify(value));
    const normalizeNpc = value => value;
    const normalizeItemSimulation = value => value;
    ${hostSource('function sanitizeCombatConfig(', 'function planningHasData(')}
    ${hostSource('function planningHasData(', 'function announcePlanningLoaded(')}
    ${hostSource('function normalizePlanning(', 'function normalizeItemSimulation(')}
    ${hostSource('window.__mudCombatStore={', 'window.__mudItemStore={')}
    globalThis.__normalize = normalizeCombatSimulation;
    globalThis.__normalizePlanning = normalizePlanning;
    globalThis.__planningHasData = planningHasData;
  `, context);
  return {context, dispatched};
}

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

test('旧战斗存档补出全局空场景，且不把场景挂在某个方案下', () => {
  const {context} = createHost();
  const normalized = plain(context.__normalize({
    activeScenarioId: 'a',
    scenarios: [{id: 'a', name: '测试'}]
  }));
  assert.deepEqual(normalized.scene, {layers: []});
  assert.equal(normalized.activeScenarioId, 'a');
  assert.equal(normalized.scenarios[0].scene, undefined);
});

test('只有场景图层的策划存档仍被识别为有效数据', () => {
  const {context} = createHost();
  assert.equal(context.__planningHasData({
    combatSimulation: {scenarios: [], scene: {layers: [{id: 'layer-1'}]}}
  }), true);
});

test('导入整份策划存档时保留战斗模拟的全局场景', () => {
  const {context} = createHost();
  const imported = plain(context.__normalizePlanning({
    npcs: [], marks: [], routes: [], tasks: [],
    combatSimulation: {scenarios: [], scene: {layers: [
      {id: 'layer-1', assetId: 'scene:tree'}
    ]}}
  }));
  assert.equal(imported.combatSimulation.scene.layers[0].assetId, 'scene:tree');
});

test('场景图层只保存素材引用、显隐、锁定、顺序和有限的变换值', () => {
  const {context} = createHost();
  const normalized = plain(context.__normalize({
    scenarios: [],
    scene: {layers: [
      {id: 'top-1', assetId: 'scene:cloud', name: '\0 云层\n', visible: false, locked: true,
        x: 1.25, y: -.25, scaleX: '2', scaleY: 0, rotation: 720, fit: 'contain', svg: '<svg/>'},
      {id: 'bottom-1', assetId: 'scene:mountain'},
      {id: 'top-1', assetId: 'scene:duplicate'},
      {id: 'bad', assetId: '../path'}
    ]}
  }));
  assert.deepEqual(normalized.scene.layers, [
    {id: 'top-1', assetId: 'scene:cloud', name: '云层', visible: false, locked: true,
      x: 1.25, y: -.25, scaleX: 2, scaleY: .05, rotation: 360, fit: 'contain'},
    {id: 'bottom-1', assetId: 'scene:mountain', name: 'scene:mountain', visible: true,
      locked: false, x: .5, y: .5, scaleX: 1, scaleY: 1, rotation: 0, fit: 'cover'}
  ]);
});

test('旧版方案保存不会抹掉全局场景，显式空场景才会清空图层', () => {
  const {context, dispatched} = createHost();
  context.planning.combatSimulation = context.__normalize({
    scenarios: [{id: 'old'}],
    scene: {layers: [{id: 'layer-1', assetId: 'scene:tree'}]}
  });
  context.window.__mudCombatStore.save({scenarios: [{id: 'new'}]});
  assert.equal(context.planning.combatSimulation.scene.layers[0].assetId, 'scene:tree');
  assert.equal(context.planning.combatSimulation.scenarios[0].id, 'new');
  assert.equal(dispatched.at(-1).detail.combatSimulation.scene.layers.length, 1);
  context.window.__mudCombatStore.save({scenarios: [{id: 'new'}], scene: {layers: []}});
  assert.deepEqual(plain(context.planning.combatSimulation.scene), {layers: []});
  assert.equal(context.saves, 2);
});

test('战斗存档接口可等待原生策划存档落盘后再删除场景素材', async () => {
  const {context} = createHost();
  assert.equal(await context.window.__mudCombatStore.flush(), 'written');
  assert.equal(context.flushes, 1);
});

test('本地存档待写入时关闭窗口会先完成原生落盘', async () => {
  const timers = new Map();
  const writes = [];
  let beforeUnload;
  let closeCount = 0;
  let nextTimer = 1;
  const context = {
    planning: {updatedAt: '2026-11-03T00:00:00.000Z', combatSimulation: {scene: {layers: [
      {id: 'layer-1', assetId: 'scene:tree'}
    ]}}},
    exportState: {},
    setTimeout(callback) { const id = nextTimer++; timers.set(id, callback); return id; },
    clearTimeout(id) { timers.delete(id); },
    saveExportState() {},
    renderPlanningSaveStatus() {},
    showPlanningSaveNotice() {},
    window: {
      jiuzhouNative: {async savePlanning(payload) {
        writes.push(JSON.parse(payload));
        return {fileName: 'planning.json', location: '本地'};
      }},
      addEventListener(type, handler) { if (type === 'beforeunload') beforeUnload = handler; },
      close() { closeCount += 1; }
    }
  };
  vm.createContext(context);
  vm.runInContext(`
    let nativeSaveTimer = 0;
    let nativeSaveTask = Promise.resolve();
    let nativeSaveInFlight = 0;
    let nativeSaveClosing = false;
    let nativeSaveCloseAllowed = false;
    ${hostSource('function queueNativePlanningSave(', 'function makeId(')}
    globalThis.__queue = queueNativePlanningSave;
  `, context);
  context.__queue();
  assert.equal(timers.size, 1);
  const event = {prevented: false, preventDefault() { this.prevented = true; }};
  beforeUnload(event);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(event.prevented, true);
  assert.equal(event.returnValue, false);
  assert.equal(timers.size, 0);
  assert.equal(writes.length, 1);
  assert.equal(writes[0].combatSimulation.scene.layers[0].assetId, 'scene:tree');
  assert.equal(closeCount, 1);
});
