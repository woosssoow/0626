'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const PaperdollBattle = require('../assets/paperdoll2/paperdoll2-battle');
const {BattleSimulation, DEFAULT_FORMULA, defaultUnit, normalizeScenario} = require('../assets/combat-engine');

function clip(id, category, duration, markers = []) {
  const timeline = Core.defaultTimeline();
  timeline.duration = duration;
  timeline.frames.push({id:`${id}_end`, u:10000, ...Core.snapshot(Core.base)});
  timeline.markers = markers.map(([markerId, u]) => ({
    id:markerId, name:markerId, kind:'impact', u, payload:{}
  }));
  const action = {id, name:id, category, parentId:null, timeline};
  return category === 'hit' ? Core.normalizeHitReactionAction(action) : action;
}

test('PRO 受击使用固定时间轴，但不会冻结攻击时间轴', () => {
  const actions = [
    clip('attack', 'active', 1000, [['first',2500],['second',7500]]),
    clip('hit', 'hit', 300), clip('dodge', 'dodge', 300), clip('parry', 'parry', 300)
  ];
  const byId = new Map(actions.map(action => [action.id, action]));
  const unit = (id, team, overrides = {}) => ({
    ...defaultUnit(team, 'front_center', team === 'ally' ? 0 : 1, {isSelf:team === 'ally'}),
    id, name:id, team, position:'front_center', maxHp:100000, maxMp:0,
    mainHand:{enabled:true,weaponType:'dart',interval:1,range:5},
    offHand:{enabled:false}, actions:[], ...overrides
  });
  const scenario = normalizeScenario({
    id:'paperdoll_reaction_contract', name:'逐段受动契约', seed:'reaction-contract',
    formula:{...DEFAULT_FORMULA,tickSeconds:.05,maxDuration:30,energyReturnChance:0},
    units:[
      unit('attacker','ally',{basicSegments:[
        {power:.4,markerId:'first'}, {power:.6,markerId:'second'}
      ]}),
      unit('target','enemy',{basicBlocked:true,dodge:0,parry:0})
    ]
  });
  const engine = new BattleSimulation(scenario, {presentationPlanner(input) {
    return PaperdollBattle.planAction(Core, byId, {attack:'attack'},
      {hit:'hit',dodge:'dodge',parry:'parry'}, input.segments, [], input.targetId);
  }});
  engine.start();
  engine.advance(1);
  assert.equal(engine.getPresentation()?.attackDurationMs, 1000);

  engine.advance(.25);
  assert.equal(engine.getPresentation()?.phase, 'attack');
  assert.equal(engine.getPresentation()?.attackElapsedMs, 250);
  assert.equal(engine.getPresentation()?.elapsedMs, 250);
  assert.deepEqual(engine.events.filter(event => event.type === 'damage').map(event => event.impactAtMs), [250]);

  engine.advance(.3);
  assert.equal(engine.getPresentation()?.phase, 'attack');
  assert.equal(engine.getPresentation()?.attackElapsedMs, 550);
  engine.advance(.2);
  assert.equal(engine.getPresentation()?.phase, 'attack');
  assert.equal(engine.getPresentation()?.attackElapsedMs, 750);
  assert.deepEqual(engine.events.filter(event => event.type === 'damage').map(event => event.impactAtMs), [250,750]);

  engine.advance(.25);
  const completed = engine.events.find(event => event.type === 'action_complete');
  assert.equal(completed?.durationMs, 1000);
  assert.equal(engine.time, 1, 'battle time and all other action bars stay frozen');
});

test('方案 A：武器攻速短于普攻动画时长时自动压缩播完，且编辑器 0.25x 预览倍速不影响战斗', () => {
  const slowPreviewAttack = clip('attack', 'active', 1200, [['first',2500],['second',7500]]);
  slowPreviewAttack.timeline.playback.speed = 0.25;
  const actions = [
    slowPreviewAttack,
    clip('hit', 'hit', 300), clip('dodge', 'dodge', 300), clip('parry', 'parry', 300)
  ];
  const byId = new Map(actions.map(action => [action.id, action]));
  const makeEngine = interval => {
    const unit = (id, team, overrides = {}) => ({
      ...defaultUnit(team, 'front_center', team === 'ally' ? 0 : 1, {isSelf:team === 'ally'}),
      id, name:id, team, position:'front_center', maxHp:100000, maxMp:0,
      mainHand:{enabled:true,weaponType:'dart',interval,range:5},
      offHand:{enabled:false}, actions:[], ...overrides
    });
    const scenario = normalizeScenario({
      id:'paperdoll_plan_a', name:'方案A攻速压缩', seed:'plan-a-contract',
      formula:{...DEFAULT_FORMULA,tickSeconds:.05,maxDuration:30,energyReturnChance:0},
      units:[
        unit('attacker','ally',{basicSegments:[
          {power:.5,markerId:'first'}, {power:.5,markerId:'second'}
        ]}),
        unit('target','enemy',{basicBlocked:true,dodge:0,parry:0})
      ]
    });
    return new BattleSimulation(scenario, {presentationPlanner(input) {
      return PaperdollBattle.planAction(Core, byId, {attack:'attack'},
        {hit:'hit',dodge:'dodge',parry:'parry'}, input.segments, [], input.targetId,
        {intervalMs:input.intervalMs});
    }});
  };

  // Fast weapon (0.6s) triggers attack at 0.6s while playing 1200ms clip at pure 1.0x (impacts at 300ms & 900ms),
  // with battle time frozen at 0.6s throughout the animation.
  const fastEngine = makeEngine(0.6);
  fastEngine.start();
  fastEngine.advance(0.6);
  assert.equal(fastEngine.getPresentation()?.attackDurationMs, 1200);
  fastEngine.advance(0.3);
  assert.deepEqual(fastEngine.events.filter(event => event.type === 'damage').map(event => event.impactAtMs), [300]);
  fastEngine.advance(0.6);
  assert.deepEqual(fastEngine.events.filter(event => event.type === 'damage').map(event => event.impactAtMs), [300, 900]);
  fastEngine.advance(0.3);
  assert.equal(fastEngine.events.find(event => event.type === 'action_complete')?.durationMs, 1200);
  assert.equal(fastEngine.time, 0.6);

  // Slow weapon (2.5s >= 1.2s) plays at pure 1x (1200ms), unaffected by 0.25x editor preview speed.
  const slowEngine = makeEngine(2.5);
  slowEngine.start();
  slowEngine.advance(2.5);
  assert.equal(slowEngine.getPresentation()?.attackDurationMs, 1200);
  slowEngine.advance(1.2);
  assert.deepEqual(slowEngine.events.filter(event => event.type === 'damage').map(event => event.impactAtMs), [300, 900]);
  assert.equal(slowEngine.events.find(event => event.type === 'action_complete')?.durationMs, 1200);
});
