'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../assets/paperdoll2/paperdoll2-core');
const Battle = require('../assets/paperdoll2/paperdoll2-battle');

function action(id, category, duration, lastU, markers = [], speed = 1) {
  const timeline = C.defaultTimeline();
  timeline.name = id;
  timeline.duration = duration;
  timeline.playback.speed = speed;
  timeline.frames.push({id:`${id}_last`, u:lastU, ...C.snapshot(C.base)});
  timeline.markers = markers.map(([markerId, u]) => ({id:markerId, name:markerId,
    kind:'impact', u, payload:{}}));
  return {id, name:id, category, parentId:null, timeline};
}

function library() {
  const lib = C.defaultLibrary();
  lib.timelineActions = [
    action('attack', 'active', 2000, 8000, [['first',2000],['second',6000]], 2),
    action('hit', 'hit', 1000, 5000),
    action('dodge', 'dodge', 800, 5000),
    action('parry', 'parry', 600, 5000),
    action('legacy', 'reaction', 1000, 10000),
    action('stance', 'stance', 1200, 10000)
  ];
  lib.activeTimelineId = 'attack';
  lib.timeline = C.copy(lib.timelineActions[0].timeline);
  const upgraded = C.upgradeLibrary(lib);
  C.validateLibrary(upgraded);
  return upgraded;
}

test('catalog exposes authored impact markers at 1x duration, ignoring editor playback speed', () => {
  const entries = Battle.actionCatalog(C, library());
  assert.deepEqual(entries.find(item => item.id === 'attack'), {
    id:'attack', name:'attack', category:'active', durationMs:1600,
    markers:[{id:'first',name:'first',u:2000,attackType:null},
      {id:'second',name:'second',u:6000,attackType:null}]
  });
  const slowLib = library();
  slowLib.timelineActions[0].timeline.playback.speed = 0.25;
  assert.equal(Battle.actionCatalog(C, slowLib).find(item => item.id === 'attack').durationMs, 1600,
    '0.25x editor preview speed must not stretch combat duration');
  assert.deepEqual(entries.filter(item => ['hit','dodge','parry','reaction'].includes(item.category))
    .map(item => item.category), ['hit','dodge','parry','reaction']);
});

test('catalog distinguishes ranged, legacy melee and unpositioned impact markers', () => {
  const lib = library(), timeline = lib.timelineActions[0].timeline;
  for (const [id, u] of [['first_frame',2000],['second_frame',6000]])
    timeline.frames.push({id,u,...C.snapshot(C.base)});
  timeline.frames.sort((a,b) => a.u - b.u);
  timeline.markers[0].frameId = 'first_frame';
  timeline.markers[0].payload = {attackType:'ranged',point:{space:'actor_local',x:.3,y:-.4}};
  timeline.markers[1].frameId = 'second_frame';
  timeline.markers[1].payload = {point:{space:'actor_local',x:.4,y:-.5}};
  timeline.markers.push({id:'plain',name:'plain',kind:'impact',u:7000,payload:{}});
  C.validateTimeline(timeline);
  assert.deepEqual(Battle.actionCatalog(C,lib).find(item => item.id === 'attack').markers.map(item => [item.id,item.attackType]),
    [['first','ranged'],['second','melee'],['plain',null]]);
  assert.equal(Battle.actionCatalog(C,lib).find(item => item.id === 'attack').markers[1].hitRegion, 'torso');
});

test('planner keeps 1x authored attack times, compresses when weapon interval is shorter (Plan A), and reports reaction duration', () => {
  const byId = new Map(library().timelineActions.map(item => [item.id,item]));
  const plan = Battle.planAction(C, byId,
    {attack:'attack'}, {hit:'hit',dodge:'dodge'},
    [{markerId:'second'},{markerId:'first'},{markerId:'deleted'}],
    [{id:'other',binding:{parry:'parry'}}], 'target');
  assert.equal(plan.clipId, 'attack');
  assert.equal(plan.attackDurationMs, 1600);
  assert.deepEqual(plan.impacts, [
    {segmentIndex:0,atMs:1200,markerId:'second',clipId:'attack'},
    {segmentIndex:1,atMs:400,markerId:'first',clipId:'attack'},
    {segmentIndex:2,atMs:1200,markerId:'',clipId:'attack'}
  ]);
  assert.equal(plan.durationMs, 1600);
  assert.deepEqual(plan.reactionDurationsByTarget, {
    target:{hit:300,dodge:400,parry:0},
    other:{hit:0,dodge:0,parry:300}
  });
  // Weapon interval shorter than authored attack duration still plays at authored 1.0x speed.
  const fastWeapon = Battle.planAction(C, byId,
    {attack:'attack'}, {hit:'hit',dodge:'dodge'},
    [{markerId:'first'},{markerId:'second'}],
    [], 'target', {intervalMs:800});
  assert.equal(fastWeapon.attackDurationMs, 1600);
  assert.equal(fastWeapon.durationMs, 1600);
  assert.deepEqual(fastWeapon.impacts, [
    {segmentIndex:0,atMs:400,markerId:'first',clipId:'attack'},
    {segmentIndex:1,atMs:1200,markerId:'second',clipId:'attack'}
  ]);
  // Weapon interval longer than or equal to authored duration stays at 1x.
  const slowerWeapon = Battle.planAction(C, byId,
    {attack:'attack'}, {hit:'hit',dodge:'dodge'},
    [{markerId:'first'},{markerId:'second'}],
    [], 'target', {intervalMs:2900});
  assert.equal(slowerWeapon.attackDurationMs, 1600);
  assert.deepEqual(slowerWeapon.impacts.map(item => item.atMs), [400, 1200]);
});

test('planner uses effect-axis tail and loads its dedicated SVG assets', async () => {
  const lib = library();
  const timeline = lib.timelineActions[0].timeline;
  timeline.frames.push({id:'effect_hit_frame',u:2000,...C.snapshot(C.base)});
  timeline.frames.sort((a,b) => a.u - b.u);
  timeline.markers[0].frameId = 'effect_hit_frame';
  timeline.markers[0].payload = {attackType:'ranged',
    point:{space:'actor_local',x:.2,y:0}};
  timeline.effects = [C.normalizeTimelineEffectClip({
    id:'flight', name:'飞行光芒', assetId:'flight_svg', anchor:'path', layer:'front',
    condition:{markerId:'first',outcome:'hit'}, frames:[
      {u:2000,transform:{pathProgress:0},opacity:1},
      {u:9000,transform:{pathProgress:1},opacity:0}
    ]
  })];
  lib.timeline = C.copy(timeline);
  C.validateLibrary(lib);
  const calls = [];
  const native = {
    loadPaperdoll2:async () => ({library:lib,revision:2}),
    loadPaperdoll2Asset:async (id,kind) => {
      calls.push([id,kind]);
      return {id,kind,svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="5"/></svg>',viewBox:[0,0,10,10]};
    }
  };
  const player = Battle.create({stage:null,native,core:C});
  await player.load();
  player.setBindings('a',{attack:'attack'});
  const plan = player.planFor({actor:{config:{id:'a'}},targetId:'b',segments:[{markerId:'first'}]});
  assert.equal(plan.attackDurationMs,1800);
  assert.deepEqual(plan.effectClips,[{id:'flight',startAtMs:400,durationMs:1400,
    markerId:'first',outcome:'hit'}]);
  const fastPlan = player.planFor({actor:{config:{id:'a'}},targetId:'b',segments:[{markerId:'first'}],intervalMs:900});
  assert.equal(fastPlan.attackDurationMs,1800);
  assert.deepEqual(fastPlan.effectClips,[{id:'flight',startAtMs:400,durationMs:1400,
    markerId:'first',outcome:'hit'}]);
  assert.deepEqual(calls,[['flight_svg','timeline_effect']]);
  player.dispose();
});

test('missing clips keep deterministic one-segment fallback without inventing another attack', () => {
  const plan = Battle.planAction(C, new Map(), {}, {}, [{power:1}]);
  assert.deepEqual(plan, {clipId:'',attackDurationMs:600,durationMs:600,
    impacts:[{segmentIndex:0,atMs:300,markerId:'',clipId:''}],
    reactionDurationsByTarget:{}});
});

test('reaction bindings accept only their own category or a legacy reaction', () => {
  const byId = new Map(library().timelineActions.map(item => [item.id,item]));
  const mismatched = Battle.planAction(C, byId, {attack:'attack'}, {dodge:'hit'}, [{}], [], 'target');
  assert.equal(mismatched.reactionDurationsByTarget.target.dodge, 0,
    'a reclassified hit must not play as dodge');
  const legacy = Battle.planAction(C, byId, {attack:'attack'}, {dodge:'legacy'}, [{}], [], 'target');
  assert.equal(legacy.reactionDurationsByTarget.target.dodge, 1000,
    'an existing legacy reaction remains playable');
});

test('hit regions prefer their dedicated reaction and safely fall back to torso', () => {
  const lib = library(), torso = lib.timelineActions.find(item => item.id === 'hit');
  const head = C.normalizeHitReactionAction({...action('hit_head','hit',300,10000),reactionRegion:'head'});
  lib.timelineActions.push(head);
  const byId = new Map(lib.timelineActions.map(item => [item.id,item]));
  const binding = {hitHead:'hit_head',hitTorso:'hit'};
  assert.equal(Battle.boundHitClip(byId,binding,'head').id,'hit_head');
  assert.equal(Battle.boundHitClip(byId,binding,'lower').id,torso.id);
  assert.equal(Battle.hitBindingKey('lower'),'hitLower');
});

test('dodge and parry regions prefer dedicated slots, default ranged to torso, and fall back safely', () => {
  const lib = library();
  const dodgeHead = {...action('dodge_head','dodge',450,10000), reactionRegion:'head'};
  const dodgeLower = {...action('dodge_lower','dodge',450,10000), reactionRegion:'lower'};
  const parryHead = {...action('parry_head','parry',450,10000), reactionRegion:'head'};
  const parryTorso = {...action('parry_torso','parry',450,10000), reactionRegion:'torso'};
  const parryLower = {...action('parry_lower','parry',450,10000), reactionRegion:'lower'};
  lib.timelineActions.push(dodgeHead, dodgeLower, parryHead, parryTorso, parryLower);
  const byId = new Map(lib.timelineActions.map(item => [item.id, item]));

  assert.equal(Battle.dodgeBindingKey('head'), 'dodgeHead');
  assert.equal(Battle.parryBindingKey('lower'), 'parryLower');

  const fullParry = {parryHead:'parry_head', parryTorso:'parry_torso', parryLower:'parry_lower'};
  assert.equal(Battle.boundParryClip(byId, fullParry, 'head').id, 'parry_head');
  assert.equal(Battle.boundParryClip(byId, fullParry, 'torso').id, 'parry_torso');
  assert.equal(Battle.boundParryClip(byId, fullParry, 'lower').id, 'parry_lower');
  assert.equal(Battle.boundParryClip(byId, fullParry, '').id, 'parry_torso', 'ranged/missing region defaults to torso');

  const partialParry = {parryTorso:'parry_torso'};
  assert.equal(Battle.boundParryClip(byId, partialParry, 'head').id, 'parry_torso', 'missing head falls back to torso');

  const headAndLowerOnlyDodge = {dodgeHead:'dodge_head', dodgeLower:'dodge_lower'};
  assert.equal(Battle.boundDodgeClip(byId, headAndLowerOnlyDodge, 'lower').id, 'dodge_lower');
  assert.equal(Battle.boundDodgeClip(byId, headAndLowerOnlyDodge, 'torso').id, 'dodge_head', 'missing torso falls back to any assigned regional clip');

  const catalog = Battle.actionCatalog(C, lib);
  assert.equal(catalog.find(item => item.id === 'parry_head').reactionRegion, 'head');
  assert.equal(catalog.find(item => item.id === 'parry').reactionRegion, undefined, 'untagged universal parry has no fixed reactionRegion');
});

test('skill actions use the legacy window instead of the bound basic attack clip', () => {
  const player = Battle.create({stage:null,native:null,core:C});
  player.setBindings('a',{attack:'attack'});
  const plan = player.planFor({actor:{config:{id:'a'}},source:'skill',segments:[{power:1}]});
  assert.deepEqual(plan,{clipId:'',attackDurationMs:600,durationMs:600,
    impacts:[{segmentIndex:0,atMs:300,markerId:'',clipId:''}],
    reactionDurationsByTarget:{}});
  assert.equal(player.playAction({actorId:'a',source:'skill'}),false);
  player.dispose();
});

test('native library reload updates the menu and planner while manual bindings remain per unit', async () => {
  let current = library();
  let revision = 1;
  const native = {
    loadPaperdoll2:async () => ({library:current,revision})
  };
  const player = Battle.create({stage:null,native,core:C});
  await player.load();
  player.setBindings('a',{attack:'attack'});
  player.setBindings('b',{hit:'hit'});
  const actor = {config:{id:'a',paperdoll:{attack:''}}};
  assert.equal(player.planFor({actor,targetId:'b',segments:[{markerId:'first'}]}).durationMs, 1600);
  assert.equal(player.planFor({actor,targetId:'b',segments:[{markerId:'first'}]})
    .reactionDurationsByTarget.b.hit, 300);
  assert.equal(player.actions().find(item => item.id === 'attack').durationMs, 1600);
  current = library();
  current.timelineActions[0].timeline.duration = 1000;
  revision = 2;
  await player.load();
  assert.equal(player.actions().find(item => item.id === 'attack').durationMs, 800);
  assert.equal(player.planFor({actor,targetId:'b',segments:[{markerId:'first'}]}).impacts[0].atMs, 200);
  player.dispose();
});

test('library and SVG assets switch atomically after the latest load finishes', async () => {
  let current = library();
  const attachment = C.normalizeAttachment({id:'blade',assetId:'blade_svg',kind:'weapon',
    binding:{mode:'free'},transform:{x:0,y:0,scaleX:1,scaleY:1}});
  for (const action of current.timelineActions) for (const frame of action.timeline.frames)
    frame.attachments = [attachment];
  let holdAsset = false;
  let releaseAsset;
  let nextRev = 1;
  const native = {
    loadPaperdoll2:async () => ({library:current,revision:nextRev}),
    loadPaperdoll2Asset:async () => holdAsset
      ? new Promise(resolve => {releaseAsset=resolve;})
      : {id:'blade_svg',svg:'<svg/>',viewBox:[0,0,1,1]}
  };
  const player = Battle.create({stage:null,native,core:C});
  await player.load();
  assert.equal(player.actions().find(item => item.id === 'attack').durationMs,1600);
  current = C.copy(current);
  current.timelineActions[0].timeline.duration = 1000;
  nextRev = 2;
  holdAsset = true;
  const loading = player.load();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(player.actions().find(item => item.id === 'attack').durationMs,1600);
  assert.equal(typeof releaseAsset,'function');
  releaseAsset({id:'blade_svg',svg:'<svg/>',viewBox:[0,0,1,1]});
  await loading;
  assert.equal(player.actions().find(item => item.id === 'attack').durationMs,800);
  player.dispose();
});

test('目标身后关键帧（progress > 1）在窄间距实战中按身高换算且不被前序近战拉回偏移拖回重合', async () => {
  // 1. Core resolveKeyframePosition checks: physical body-height clearance behind target + cross-row ground alignment
  const mobileCrossCtx = {
    actorAnchor: {x: 140, y: 260},
    targetAnchor: {x: 250, y: 180},
    bodyHeight: 56,
    actorFacing: 1
  };
  const behindTarget = C.resolveKeyframePosition({progress: 1.078, lateral: 0, vertical: 0}, mobileCrossCtx);
  assert.ok(behindTarget.x > 250 + 17, `behind-target X should clear enemy by body-height span (>267), got ${behindTarget.x}`);
  assert.equal(behindTarget.y, 180, 'behind-target frame stays on enemy ground row instead of shooting diagonally');

  const behindActor = C.resolveKeyframePosition({progress: -0.15, lateral: 0, vertical: 0}, mobileCrossCtx);
  assert.ok(behindActor.x < 140 - 30, `behind-actor X should backstep cleanly (<110), got ${behindActor.x}`);
  assert.equal(behindActor.y, 260, 'behind-actor frame stays on own ground row');

  // 2. Full battle contact alignment check using exact 清风拂柳 frame/marker structure:
  // u=3455 melee impact (px=1.069), u=4363 & 5057 behind target (p=1.075/1.078), u=6827 ranged impact
  const snap = C.snapshot(C.base);
  const tl = C.defaultTimeline();
  tl.duration = 1500;
  tl.frames = [
    {id: 'f0', u: 0, ...C.copy(snap), position: {progress: 0, lateral: 0, vertical: 0}, transition: C.normalizeTransition()},
    {id: 'f1', u: 3455, ...C.copy(snap), position: {progress: 0.836, lateral: 0, vertical: 0}, transition: C.normalizeTransition()},
    {id: 'f2', u: 4363, ...C.copy(snap), position: {progress: 1.075, lateral: 0, vertical: 0}, transition: C.normalizeTransition()},
    {id: 'f3', u: 5057, ...C.copy(snap), position: {progress: 1.078, lateral: 0, vertical: 0}, transition: C.normalizeTransition()},
    {id: 'f4', u: 6827, ...C.copy(snap), position: {progress: 0.863, lateral: 0, vertical: 0}, transition: C.normalizeTransition()},
    {id: 'f5', u: 9000, ...C.copy(snap), position: {progress: 0, lateral: 0, vertical: 0}, transition: C.normalizeTransition()}
  ];
  tl.markers = [
    {id: 'm1', name: '第1击', kind: 'impact', frameId: 'f1', u: 3455, payload: {attackType: 'melee', hitRegion: 'torso', point: {space: 'actor_local', x: 1.069, y: -0.5}}},
    {id: 'm2', name: '第2击', kind: 'impact', frameId: 'f4', u: 6827, payload: {attackType: 'ranged', point: {space: 'actor_local', x: 0.639, y: -0.5}}}
  ];
  const lib = C.defaultLibrary();
  lib.timelineActions = [{id: 'qingfeng', name: '清风拂柳', category: 'active', timeline: C.upgradeTimeline(tl)}];

  const makeNode = (tag) => ({
    tag, attrs: {}, children: [], style: {},
    classList: {set: new Set(), add(...a){a.forEach(x=>this.set.add(x));}, remove(...a){a.forEach(x=>this.set.delete(x));}, toggle(x,v){if(v)this.set.add(x);else this.set.delete(x);}},
    setAttribute(k, v){ this.attrs[k] = String(v); },
    getAttribute(k){ return this.attrs[k] ?? null; },
    removeAttribute(k){ delete this.attrs[k]; },
    querySelector(){ return null; },
    querySelectorAll(){ return []; },
    append(...a){ this.children.push(...a); },
    insertBefore(n){ this.children.push(n); },
    replaceChildren(...a){ this.children = [...a]; },
    remove(){}
  });
  const origDoc = global.document;
  global.document = {createElementNS: (_, tag) => makeNode(tag)};
  try {
    const stage = makeNode('div');
    const layerNode = makeNode('div');
    stage.querySelector = () => layerNode;
    stage.clientWidth = 390; stage.clientHeight = 450;
    const player = Battle.create({stage, native: {loadPaperdoll2: async () => ({revision: 1, library: lib})}, core: C});
    await player.load();
    const units = [
      {config: {id: 'ally_1', team: 'ally', paperdoll: {attack: 'qingfeng'}}},
      {config: {id: 'enemy_1', team: 'enemy', paperdoll: {}}}
    ];
    const geometry = {
      width: 390, height: 450,
      actors: new Map([
        ['ally_1', {x: 140, y: 240, bodyHeight: 56, facing: 1}],
        ['enemy_1', {x: 250, y: 240, bodyHeight: 56, facing: -1}]
      ])
    };
    player.syncUnits(units, geometry);
    const played = player.playAction({
      actorId: 'ally_1', targetId: 'enemy_1', executionId: 'ex_qf',
      source: 'skill', actionId: 'qingfeng', durationMs: 1350
    }, {attack: 'qingfeng'});
    assert.equal(played, true);

    // Sample at u=5057 (~758.5ms of 1500ms) where actor authored behind target (progress=1.078)
    player.frame(1000, {status: 'running', presentation: {executionId: 'ex_qf', elapsedMs: 758.5, durationMs: 1350}});
    const posBehind = player.positions().find(p => p.unitId === 'ally_1')?.root;
    assert.ok(posBehind && posBehind.x > 250 + 16, `at u=5057 actor must be cleanly behind enemy (x > 266), got ${posBehind?.x}`);
    player.dispose();
  } finally {
    global.document = origDoc;
  }
});
