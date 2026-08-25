const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const assets = path.join(__dirname, '..', 'assets');
const runtimeSource = fs.readFileSync(path.join(assets, 'combat-effects.js'), 'utf8');
const presetSource = fs.readFileSync(path.join(assets, 'combat-effect-presets.js'), 'utf8');
const cinematicSource = fs.readFileSync(path.join(assets, 'combat-effect-cinematics.js'), 'utf8');
const martialSource = fs.readFileSync(path.join(assets, 'combat-martial-effects.js'), 'utf8');
const {MARTIAL_LIBRARY} = require('../assets/combat-engine.js');

function browserContext() {
  const storage = new Map();
  const context = {
    console,
    setTimeout,
    clearTimeout,
    performance: {now: () => Date.now()},
    localStorage: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, String(value))
    },
    document: {
      createElement: tag => ({tag, style: {}, setAttribute() {}, append() {}, remove() {}}),
      createElementNS: (_, tag) => ({tag, style: {}, setAttribute() {}, append() {}, remove() {}})
    },
    Element: function Element() {}
  };
  context.Element.prototype.animate = function animate() {};
  context.window = context;
  vm.createContext(context);
  vm.runInContext(runtimeSource, context, {filename: 'combat-effects.js'});
  return {context, storage};
}

test('两个预设模块通过公开接口提供十个稳定排序方案', () => {
  const {context} = browserContext();
  vm.runInContext(presetSource, context, {filename: 'combat-effect-presets.js'});
  vm.runInContext(cinematicSource, context, {filename: 'combat-effect-cinematics.js'});
  const manifests = context.MudCombatEffects.listCombatEffects();
  assert.deepEqual(
    Array.from(manifests, item => item.id),
    [
      'wuxia-brush', 'flying-edge', 'card-resonance', 'afterimage-dash', 'qi-channel', 'impact-mark',
      'wuxia-theater', 'ink-martial', 'impact-rhythm', 'skill-storyboard'
    ]
  );
  manifests.forEach((item, index) => {
    assert.equal(item.apiVersion, '1.0');
    assert.match(item.label, new RegExp(`^${String(index + 1).padStart(2, '0')} · `));
    assert.equal(item.order, index + 1);
    assert.ok(item.description);
    assert.ok(item.targetCue);
  });
  assert.equal(context.MudCombatEffects.getCombatEffect('cinematic-cut'), null);
  assert.equal(context.MudCombatEffects.getCombatEffect('qi-field-resonance'), null);
});

test('全部32个招式预设的专属 presentationId 均已注册且视觉母题不重复', () => {
  const {context} = browserContext();
  vm.runInContext(martialSource, context, {filename: 'combat-martial-effects.js'});
  const Effects = context.MudCombatMartialEffects;
  const performances = Effects.listPerformances();

  assert.equal(Effects.API_VERSION, '1.0');
  assert.equal(Effects.FALLBACK_ID, 'martial-custom');
  assert.equal(performances.length, MARTIAL_LIBRARY.length + 1);
  assert.equal(new Set(Array.from(performances, item => item.id)).size, performances.length);
  assert.equal(new Set(Array.from(performances, item => item.motif)).size, performances.length);
  assert.ok(Effects.getPerformance(Effects.FALLBACK_ID));
  MARTIAL_LIBRARY.forEach(preset => {
    const performance = Effects.getPerformance(preset.presentationId);
    assert.ok(performance, `${preset.name} 缺少演出 ${preset.presentationId}`);
    assert.equal(performance.id, preset.presentationId);
    assert.equal(performance.label, preset.name);
    assert.equal(performance.apiVersion, '1.0');
    assert.ok(performance.duration >= 700);
  });
});

test('武学演出被容量淘汰时兜底未命中结果且不会与延迟任务重复呈现', async () => {
  const {context} = browserContext();
  vm.runInContext(martialSource, context, {filename: 'combat-martial-effects.js'});
  const Effects = context.MudCombatMartialEffects;
  Effects.registerPerformance({
    id: 'delayed-test', label: '延迟测试', motif: 'delayed-test', duration: 1000,
    apiVersion: '1.0',
    play(performance, execution) {
      execution.outcomes.forEach(outcome => performance.result.present(outcome, 40));
    }
  });
  const presented = [];
  const runtime = Effects.createRuntime({presentResult: outcome => presented.push(outcome.id)}, {maxActive: 1});

  runtime.dispatch({
    executionId: 'first', presentationId: 'delayed-test', phase: 'resolve',
    outcomes: [{id: 'first-result', requiresResult: true}]
  });
  assert.deepEqual(presented, [], '延迟结果尚未到命中帧');
  runtime.dispatch({
    executionId: 'second', presentationId: 'delayed-test', phase: 'resolve', preview: true,
    outcomes: [{id: 'preview-result', preview: true, requiresResult: false}]
  });
  assert.deepEqual(presented, ['first-result'], '首实例被容量淘汰时立即兜底尚未呈现的结果');
  await new Promise(resolve => setTimeout(resolve, 65));
  assert.deepEqual(presented, ['first-result'], '已清理的延迟任务不能重复呈现结果');

  runtime.dispatch({
    executionId: 'cancelled', presentationId: 'delayed-test', phase: 'resolve',
    outcomes: [{id: 'cancelled-result', requiresResult: true}]
  });
  runtime.cancel('cancelled', false);
  await new Promise(resolve => setTimeout(resolve, 65));
  assert.deepEqual(presented, ['first-result'], '显式 cancel(false) 只清理，不额外结算结果');
  runtime.destroy();
});

test('运行时拒绝重复或版本不匹配方案，避免静默覆盖', () => {
  const {context} = browserContext();
  const Effects = context.MudCombatEffects;
  Effects.registerCombatEffect({id: 'valid-one', label: '有效', apiVersion: '1.0', create: () => ({})});
  assert.throws(
    () => Effects.registerCombatEffect({id: 'valid-one', label: '重复', apiVersion: '1.0', create: () => ({})}),
    /已注册/
  );
  assert.throws(
    () => Effects.registerCombatEffect({id: 'future', label: '未来', apiVersion: '2.0', create: () => ({})}),
    /需要 API 2.0/
  );
});

test('切换方案按顺序销毁实例、作用域资源和宿主表面', () => {
  const {context, storage} = browserContext();
  const Effects = context.MudCombatEffects;
  const calls = [];
  const definition = id => ({
    id, label: id, apiVersion: '1.0',
    create(ctx) {
      ctx.scope.onDispose(() => calls.push(`${id}:scope`));
      return {destroy: () => calls.push(`${id}:destroy`)};
    }
  });
  Effects.registerCombatEffect(definition('first-mode'));
  Effects.registerCombatEffect(definition('second-mode'));
  const runtime = Effects.createRuntime({
    presentResult() {},
    clearEffectSurfaces: () => calls.push('surface:clear')
  });
  runtime.activate('first-mode');
  runtime.activate('second-mode');
  assert.deepEqual(calls.slice(-3), ['first-mode:destroy', 'first-mode:scope', 'surface:clear']);
  assert.equal(runtime.activeId, 'second-mode');
  assert.equal(storage.get('mud-combat-effect-mode'), 'second-mode');
  runtime.destroy();
  assert.ok(calls.includes('second-mode:destroy'));
  assert.ok(calls.includes('second-mode:scope'));
});

test('插件未接管结果时宿主立即兜底，主动延迟时只呈现一次', async () => {
  const {context} = browserContext();
  const Effects = context.MudCombatEffects;
  const results = [];
  Effects.registerCombatEffect({
    id: 'fallback-mode', label: '兜底', apiVersion: '1.0', create: () => ({handle() {}})
  });
  Effects.registerCombatEffect({
    id: 'deferred-mode', label: '延迟', apiVersion: '1.0',
    create: ctx => ({handle(event) { ctx.result.present(event, 12); ctx.result.present(event, 1); }})
  });
  const runtime = Effects.createRuntime({presentResult: event => results.push(event.id)});
  runtime.activate('fallback-mode');
  runtime.dispatch({id: 'fallback', requiresResult: true});
  assert.deepEqual(results, ['fallback']);
  runtime.activate('deferred-mode');
  runtime.dispatch({id: 'deferred', requiresResult: true});
  assert.deepEqual(results, ['fallback']);
  await new Promise(resolve => setTimeout(resolve, 25));
  assert.deepEqual(results, ['fallback', 'deferred']);
  runtime.destroy();
});

test('暂停阻止新事件与逐帧更新，恢复后继续工作', () => {
  const {context} = browserContext();
  const Effects = context.MudCombatEffects;
  let handled = 0;
  let framed = 0;
  Effects.registerCombatEffect({
    id: 'lifecycle-mode', label: '生命周期', apiVersion: '1.0',
    create: ctx => ({handle() { handled += 1; }, frame() { framed += 1; }, pause() {}, resume() {}})
  });
  const runtime = Effects.createRuntime({presentResult() {}});
  runtime.activate('lifecycle-mode');
  runtime.pause();
  runtime.dispatch({id: 'paused'});
  runtime.frame({realNow: 1});
  assert.equal(handled, 0);
  assert.equal(framed, 0);
  runtime.resume();
  runtime.dispatch({id: 'resumed'});
  runtime.frame({realNow: 2});
  assert.equal(handled, 1);
  assert.equal(framed, 1);
  runtime.destroy();
});
