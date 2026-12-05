'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'), 'utf8');
const simulator = fs.readFileSync(path.join(__dirname, '../assets/combat-simulator.js'), 'utf8');

function sourceBetween(start, end) {
  const from = html.indexOf(start);
  const to = html.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `宿主函数缺失：${start}`);
  return html.slice(from, to);
}

function host() {
  const context = {
    planning: {combatSimulation: {schemaVersion: 1, activeScenarioId: '', scenarios: [], scene: {layers: []}}},
    window: {dispatchEvent() {}},
    CustomEvent: class CustomEvent { constructor(type, options) { this.type = type; this.detail = options.detail; } },
    savePlanning() {},
    flushNativePlanningSave() { return Promise.resolve(); }
  };
  vm.createContext(context);
  vm.runInContext(`
    const COMBAT_SCHEMA_VERSION=1;
    const COMBAT_STORE_CHANGED_EVENT='mud:combat-store-changed';
    const clonePlanningValue=value=>JSON.parse(JSON.stringify(value));
    const sanitizeCombatConfig=value=>value;
    ${sourceBetween('function normalizeSceneNumber(', 'function announcePlanningLoaded(')}
    ${sourceBetween('window.__mudCombatStore={', 'window.__mudItemStore={')}
    globalThis.normalize=normalizeCombatSimulation;
    globalThis.hasData=planningHasData;
  `, context);
  return context;
}

const positions = ['front', 'middle', 'back'].flatMap(depth =>
  ['left', 'center', 'right'].map(column => `${depth}_${column}`));
const anchors = Object.fromEntries(positions.map((id, index) =>
  [id, {x: .08 + index * .035, y: .18 + index * .065}]));
const plain = value => JSON.parse(JSON.stringify(value));

test('全局九宫格站位经过宿主保存、重新归一化后保持镜像源坐标', () => {
  const context = host();
  const first = context.window.__mudCombatStore.save({scenarios: [], scene: {layers: [], formationAnchors: anchors}});
  assert.deepEqual(plain(first.scene.formationAnchors), anchors);
  assert.equal(context.hasData({combatSimulation: first}), true);
  const reopened = plain(context.normalize(first));
  assert.deepEqual(reopened.scene.formationAnchors, anchors);
  context.window.__mudCombatStore.save({scenarios: []});
  assert.deepEqual(plain(context.planning.combatSimulation.scene.formationAnchors), anchors);
});

test('旧存档保持默认场景，站位坐标限界且不接收敌方独立点', () => {
  const context = host();
  assert.deepEqual(plain(context.normalize({scenarios: [], scene: {layers: []}}).scene), {layers: []});
  const normalized = plain(context.normalize({scenarios: [], scene: {
    layers: [], formationAnchors: {...anchors, front_left: {x: -3, y: 5}, enemy_front_left: {x: .9, y: .9}}
  }}).scene);
  assert.deepEqual(normalized.formationAnchors.front_left, {x: .02, y: .98});
  assert.equal(normalized.formationAnchors.enemy_front_left, undefined);
  const partial = plain(context.normalize({scenarios: [], scene: {
    layers: [], formationAnchors: {front_left: {x: .2, y: .3}}
  }}).scene);
  assert.equal(partial.formationAnchors, undefined);
});

test('模拟器读取场景时保留与宿主相同的九个归一化站位', () => {
  const from = simulator.indexOf('  function normalizeCombatScene(');
  const to = simulator.indexOf('  function normalizePlanningContainer(', from);
  assert.ok(from >= 0 && to > from);
  const context = {POSITIONS: positions};
  vm.createContext(context);
  vm.runInContext(`${simulator.slice(from, to)}globalThis.normalizeScene=normalizeCombatScene;`, context);
  const scene = {layers: [], formationAnchors: anchors};
  assert.deepEqual(plain(context.normalizeScene(scene).formationAnchors), anchors);
  assert.deepEqual(plain(context.normalizeScene({layers: []})), {layers: []});
  const grouped = plain(context.normalizeScene({
    layers: [],
    activeGroupId: 'grp_b',
    groups: [
      {id: 'grp_a', name: '荒郊', layers: [{id: 'l1', assetId: 'a1', name: '地'}]},
      {id: 'grp_b', name: '竹海', layers: [{id: 'l2', assetId: 'a2', name: '竹'}]}
    ],
    formationAnchors: anchors
  }));
  assert.equal(grouped.activeGroupId, 'grp_b');
  assert.equal(grouped.groups.length, 2);
  assert.equal(grouped.layers.length, 1);
  assert.equal(grouped.layers[0].assetId, 'a2');
  assert.deepEqual(grouped.formationAnchors, anchors);
});
