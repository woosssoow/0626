'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const Battle = require('../assets/paperdoll2/paperdoll2-battle');
const { BattleSimulation, defaultUnit, normalizeScenario, normalizeUnit } = require('../assets/combat-engine');

function makePose(yaw, ra, ru = 40) {
  return { ...Core.base, yaw, ru, ra };
}

function makeAction({
  id,
  name,
  category = 'active',
  activeRole,
  duration = 500,
  frames,
  markers = [],
  effects = [],
  loop = category === 'stance' ? 'loop' : 'none',
  anchorMode
}) {
  const tl = Core.defaultTimeline();
  tl.name = name;
  tl.duration = duration;
  tl.playback = { loop, endPolicy: 'hold', speed: 1 };
  tl.frames = frames || [
    { id: `${id}_f0`, u: 0, ...Core.snapshot(makePose(90, 20)), position: { progress: 0, lateral: 0, vertical: 0 } },
    { id: `${id}_f1`, u: 10000, ...Core.snapshot(makePose(90, -35)), position: { progress: 0.4, lateral: 0, vertical: 0 } }
  ];
  tl.markers = markers;
  tl.effects = effects;
  if (anchorMode) tl.previewContext = { ...tl.previewContext, anchorMode };
  return {
    id,
    name,
    category,
    parentId: null,
    ...(activeRole ? { activeRole } : {}),
    timeline: tl
  };
}

function makeEffectClip(id, startU, endU, overrides = {}) {
  return Core.normalizeTimelineEffectClip({
    id,
    assetId: 'asset_slash',
    name: `特效_${id}`,
    layer: 'front',
    anchor: 'actor',
    visible: true,
    frames: [
      { u: startU, anchor: 'actor', transform: { x: 0.1, y: -0.4, scaleX: 1, scaleY: 1, rotation: 0 }, opacity: 1, transition: 'linear' },
      { u: endU, anchor: 'actor', transform: { x: 0.3, y: -0.4, scaleX: 1, scaleY: 1, rotation: 0 }, opacity: 1, transition: 'linear' }
    ],
    ...overrides
  });
}

test('Core exposes active timeline roles, default durations, and 50ms minimum duration', () => {
  assert.deepEqual(Core.ACTIVE_TIMELINE_ROLES, ['full', 'startup', 'strike', 'recovery']);
  assert.equal(Core.ACTIVE_TIMELINE_DEFAULT_DURATIONS.full, 1500);
  assert.equal(Core.ACTIVE_TIMELINE_DEFAULT_DURATIONS.startup, 150);
  assert.equal(Core.ACTIVE_TIMELINE_DEFAULT_DURATIONS.strike, 500);
  assert.equal(Core.ACTIVE_TIMELINE_DEFAULT_DURATIONS.recovery, 150);
  assert.equal(Core.TIMELINE_MIN_DURATION, 50);

  assert.equal(Core.defaultDurationForAction('active', 'full'), 1500);
  assert.equal(Core.defaultDurationForAction('active', 'startup'), 150);
  assert.equal(Core.defaultDurationForAction('active', 'strike'), 500);
  assert.equal(Core.defaultDurationForAction('active', 'recovery'), 150);

  assert.equal(Core.allowsAttackPoints({ category: 'active', activeRole: 'full' }), true);
  assert.equal(Core.allowsAttackPoints({ category: 'active', activeRole: 'strike' }), true);
  assert.equal(Core.allowsAttackPoints({ category: 'active', activeRole: 'startup' }), false);
  assert.equal(Core.allowsAttackPoints({ category: 'active', activeRole: 'recovery' }), false);
  assert.equal(Core.allowsAttackPoints({ category: 'stance' }), false);

  const shortTl = Core.defaultTimeline();
  shortTl.duration = 50;
  assert.equal(Core.validateTimeline(shortTl).duration, 50);
  assert.throws(() => Core.validateTimeline({ ...shortTl, duration: 40 }), /时长|50/);
});

test('Core rejects impact markers on startup/recovery and applies timeline.action.activeRole op', () => {
  const lib = Core.defaultLibrary();
  const startup = makeAction({
    id: 'act_startup',
    name: '起手片段',
    category: 'active',
    activeRole: 'startup',
    duration: 150,
    markers: [{ id: 'm1', name: '攻击点', kind: 'impact', u: 5000, frameId: 'act_startup_f0', payload: { attackType: 'ranged', point: { space: 'actor_local', x: 0.2, y: -0.5 } } }]
  });
  lib.timelineActions = [startup];
  lib.activeTimelineId = 'act_startup';
  lib.timeline = Core.copy(startup.timeline);
  assert.throws(() => Core.validateLibrary(lib), /起手|收招|攻击点/);

  const strike = makeAction({
    id: 'act_strike',
    name: '攻击片段',
    category: 'active',
    activeRole: 'strike',
    duration: 500,
    anchorMode: 'melee',
    frames: [
      { id: 'act_strike_f0', u: 0, ...Core.snapshot(makePose(90, 20)), position: { progress: 0, lateral: 0, vertical: 0 } },
      { id: 'act_strike_f1', u: 5000, ...Core.snapshot(makePose(90, -35)), position: { progress: 0.4, lateral: 0, vertical: 0 } }
    ],
    markers: [{ id: 'm1', name: '挥砍', kind: 'impact', u: 5000, frameId: 'act_strike_f1', payload: { attackType: 'melee', hitRegion: 'torso', point: { space: 'actor_local', x: 0.35, y: -0.5 } } }]
  });
  const lib2 = Core.defaultLibrary();
  lib2.timelineActions = [strike];
  lib2.activeTimelineId = 'act_strike';
  lib2.timeline = Core.copy(strike.timeline);
  const validated = Core.validateLibrary(lib2);
  assert.equal(validated.timelineActions[0].activeRole, 'strike');
  assert.equal(validated.timelineActions[0].timeline.previewContext.anchorMode, 'melee');

  // Cannot switch to recovery while impact marker exists
  assert.throws(() => Core.applyOperations(validated, [{ type: 'timeline.action.activeRole', id: 'act_strike', activeRole: 'recovery' }]), /攻击点/);

  // Remove marker, then switch to recovery succeeds
  const cleanLib = Core.copy(validated);
  cleanLib.timelineActions[0].timeline.markers = [];
  cleanLib.timeline.markers = [];
  const switched = Core.applyOperations(cleanLib, [{ type: 'timeline.action.activeRole', id: 'act_strike', activeRole: 'recovery' }]);
  assert.equal(switched.timelineActions[0].activeRole, 'recovery');

  // Switching back to full omits redundant activeRole
  const backToFull = Core.applyOperations(switched, [{ type: 'timeline.action.activeRole', id: 'act_strike', activeRole: 'full' }]);
  assert.equal(Core.activeTimelineRole(backToFull.timelineActions[0]), 'full');
});

test('Core real effect eye toggle hides effects from timelineEffectsAt and lastKeyframeU', () => {
  const tl = Core.defaultTimeline();
  tl.duration = 500;
  tl.frames = [
    { id: 'f0', u: 0, ...Core.snapshot(Core.base) },
    { id: 'f1', u: 5000, ...Core.snapshot(Core.base) }
  ];
  const visibleClip = makeEffectClip('eff_vis', 1000, 6000, { visible: true });
  const hiddenClip = makeEffectClip('eff_hid', 2000, 9000, { visible: false });
  tl.effects = [visibleClip, hiddenClip];

  const validated = Core.validateTimeline(tl);
  assert.equal(validated.effects[0].visible, true);
  assert.equal(validated.effects[1].visible, false);

  const active = Core.timelineEffectsAt(validated, 3000);
  assert.deepEqual(active.map(item => item.id), ['eff_vis']);
  assert.equal(Core.lastKeyframeU(validated), 6000, 'hidden effect ending at 9000 must not extend playback end');
  assert.equal(Core.isTimelineEffectVisible(visibleClip), true);
  assert.equal(Core.isTimelineEffectVisible(hiddenClip), false);
});

test('Core shiftTimelineEffectClip and resizeTimelineEffectClip clamp properly', () => {
  const clip = makeEffectClip('eff_move', 2000, 5000);
  const shifted = Core.shiftTimelineEffectClip(clip, 1500, 0);
  assert.equal(shifted.frames[0].u, 3500);
  assert.equal(shifted.frames[1].u, 6500);

  // Respects minAllowedU (e.g. conditional impact marker floor at 1800)
  const clampedLeft = Core.shiftTimelineEffectClip(clip, -1000, 1800);
  assert.equal(clampedLeft.frames[0].u, 1800);
  assert.equal(clampedLeft.frames[1].u, 4800);

  // Respects right bound 10000
  const clampedRight = Core.shiftTimelineEffectClip(clip, 8000, 0);
  assert.equal(clampedRight.frames[0].u, 7000);
  assert.equal(clampedRight.frames[1].u, 10000);

  // Resize start and end
  const resizedStart = Core.resizeTimelineEffectClip(clip, 'start', 3000, 0);
  assert.equal(resizedStart.frames[0].u, 3000);
  assert.equal(resizedStart.frames[1].u, 5000);

  const resizedEnd = Core.resizeTimelineEffectClip(clip, 'end', 8500, 0);
  assert.equal(resizedEnd.frames[0].u, 2000);
  assert.equal(resizedEnd.frames[1].u, 8500);

  // Cannot invert past opposite endpoint
  const minGap = Core.resizeTimelineEffectClip(clip, 'start', 6000, 0);
  assert.ok(minGap.frames[0].u < minGap.frames[1].u);
});

function buildComposedLibrary() {
  const lib = Core.defaultLibrary();
  const stance = makeAction({ id: 'stance_sword', name: '剑·站立', category: 'stance', duration: 1000 });
  const startup = makeAction({
    id: 'act_start',
    name: '剑·起手',
    category: 'active',
    activeRole: 'startup',
    duration: 150,
    frames: [
      { id: 's0', u: 0, ...Core.snapshot(makePose(90, 20)), position: { progress: 0, lateral: 0, vertical: 0 } },
      { id: 's1', u: 10000, ...Core.snapshot(makePose(90, 60)), position: { progress: 0.75, lateral: 0, vertical: 0 } }
    ],
    effects: [
      makeEffectClip('eff_start_vis', 1000, 9000, { visible: true }),
      makeEffectClip('eff_start_hid', 1000, 9000, { visible: false })
    ]
  });
  const strike1 = makeAction({
    id: 'act_slash1',
    name: '剑·横斩',
    category: 'active',
    activeRole: 'strike',
    duration: 500,
    anchorMode: 'melee',
    frames: [
      { id: 'k1_0', u: 0, ...Core.snapshot(makePose(90, 60)), position: { progress: 0, lateral: 0, vertical: 0 } },
      { id: 'k1_1', u: 5000, ...Core.snapshot(makePose(90, -40)), position: { progress: 0.05, lateral: 0, vertical: 0 } },
      { id: 'k1_2', u: 10000, ...Core.snapshot(makePose(90, -10)), position: { progress: 0, lateral: 0, vertical: 0 } }
    ],
    markers: [
      { id: 'imp_slash1', name: '横斩命中', kind: 'impact', u: 5000, frameId: 'k1_1', payload: { attackType: 'melee', hitRegion: 'torso', point: { space: 'actor_local', x: 0.4, y: -0.5 } } }
    ],
    effects: [
      makeEffectClip('eff_slash1', 3000, 8000, { visible: true })
    ]
  });
  const strike2 = makeAction({
    id: 'act_thrust',
    name: '剑·直刺二连',
    category: 'active',
    activeRole: 'strike',
    duration: 500,
    anchorMode: 'melee',
    frames: [
      { id: 'k2_0', u: 0, ...Core.snapshot(makePose(90, 30)), position: { progress: 0, lateral: 0, vertical: 0 } },
      { id: 'k2_1', u: 4000, ...Core.snapshot(makePose(90, -50)), position: { progress: 0.04, lateral: 0, vertical: 0 } },
      { id: 'k2_2', u: 8000, ...Core.snapshot(makePose(90, -60)), position: { progress: 0.06, lateral: 0, vertical: 0 } },
      { id: 'k2_3', u: 10000, ...Core.snapshot(makePose(90, 0)), position: { progress: 0, lateral: 0, vertical: 0 } }
    ],
    markers: [
      { id: 'imp_a', name: '刺击1', kind: 'impact', u: 4000, frameId: 'k2_1', payload: { attackType: 'melee', hitRegion: 'head', point: { space: 'actor_local', x: 0.45, y: -0.75 } } },
      { id: 'imp_b', name: '刺击2', kind: 'impact', u: 8000, frameId: 'k2_2', payload: { attackType: 'melee', hitRegion: 'lower', point: { space: 'actor_local', x: 0.42, y: -0.25 } } }
    ]
  });
  const recovery = makeAction({
    id: 'act_rec',
    name: '剑·收招',
    category: 'active',
    activeRole: 'recovery',
    duration: 150,
    frames: [
      { id: 'r0', u: 0, ...Core.snapshot(makePose(90, 0)), position: { progress: 0, lateral: 0, vertical: 0 } },
      { id: 'r1', u: 10000, ...Core.snapshot(makePose(90, 20)), position: { progress: 0, lateral: 0, vertical: 0 } }
    ]
  });
  lib.timelineActions = [stance, startup, strike1, strike2, recovery];
  lib.activeTimelineId = strike1.id;
  lib.timeline = Core.copy(strike1.timeline);
  return Core.validateLibrary(lib);
}

test('Battle composed 3-stage planAction handles startup + multi-strike + recovery, hidden effects, and Plan A compression', () => {
  const lib = buildComposedLibrary();
  const byId = new Map(lib.timelineActions.map(item => [item.id, item]));
  const catalog = Battle.actionCatalog(Core, lib);
  assert.equal(catalog.find(a => a.id === 'act_start').activeRole, 'startup');
  assert.equal(catalog.find(a => a.id === 'act_slash1').activeRole, 'strike');
  assert.equal(catalog.find(a => a.id === 'act_rec').activeRole, 'recovery');

  const actorBinding = Battle.bindingFrom({
    paperdoll: {
      stance: 'stance_sword',
      attackMode: 'composed',
      attackStartup: 'act_start',
      attack: 'act_slash1',
      attackRecovery: 'act_rec'
    }
  });
  assert.equal(Battle.isComposedAttack(actorBinding), true);

  const segments = [
    { power: 0.5, clipId: 'act_slash1', markerId: '' },
    { power: 0.5, clipId: 'act_thrust', markerId: 'imp_b' }
  ];

  const sequence = Battle.buildAttackSequence(Core, byId, actorBinding, segments);
  assert.equal(sequence.composed, true);
  assert.equal(sequence.stages.length, 4, 'startup + 2 strikes + recovery');
  assert.equal(sequence.transitionMs, Battle.STAGE_TRANSITION_MS, 'default 100ms stage transition bridge');
  assert.equal(sequence.baseDurationMs, 1600, '150 + 100 + 500 + 100 + 500 + 100 + 150 = 1600ms');

  const plan = Battle.planAction(Core, byId, actorBinding, {}, segments, [], 'foe', { intervalMs: 2000 });
  assert.equal(plan.composed, true);
  assert.equal(plan.attackDurationMs, 1600, 'includes 3x100ms smooth transition bridges');
  assert.equal(plan.durationMs, 1600);
  assert.equal(plan.impacts.length, 2);
  // Stage 1 (strike1, starts at 150+100=250, 1 auto-matched marker at u=5000): 250 + 250 = 500ms
  assert.equal(plan.impacts[0].atMs, 500);
  assert.equal(plan.impacts[0].clipId, 'act_slash1');
  assert.equal(plan.impacts[0].markerId, 's1:imp_slash1');
  assert.equal(plan.impacts[0].hitRegion, 'torso');
  // Stage 2 (strike2, starts at 750+100=850, explicit marker imp_b at u=8000): 850 + 400 = 1250ms
  assert.equal(plan.impacts[1].atMs, 1250);
  assert.equal(plan.impacts[1].clipId, 'act_thrust');
  assert.equal(plan.impacts[1].markerId, 's2:imp_b');
  assert.equal(plan.impacts[1].hitRegion, 'lower');

  // Visible effects included with stage-qualified IDs; closed-eye effect strictly excluded!
  assert.ok(plan.effectClips.some(e => e.id === 's0:eff_start_vis'));
  assert.ok(!plan.effectClips.some(e => e.id.includes('eff_start_hid')), 'closed-eye effect must never enter combat plan');
  assert.ok(plan.effectClips.some(e => e.id === 's1:eff_slash1'));

  // Weapon interval shorter than authored duration (650ms < 1600ms) keeps pure 1.0x authored timing.
  const fastPlan = Battle.planAction(Core, byId, actorBinding, {}, segments, [], 'foe', { intervalMs: 650 });
  assert.equal(fastPlan.attackDurationMs, 1600);
  assert.equal(fastPlan.durationMs, 1600);
  assert.equal(fastPlan.impacts[0].atMs, 500);
  assert.equal(fastPlan.impacts[1].atMs, 1250);

  // Explicit transitionMs: 0 supports direct-cut timing (150 + 500 + 500 + 150 = 1300ms)
  const directCut = Battle.planAction(Core, byId, actorBinding, {}, segments, [], 'foe', { transitionMs: 0 });
  assert.equal(directCut.attackDurationMs, 1300);
  assert.equal(directCut.impacts[0].atMs, 400);
  assert.equal(directCut.impacts[1].atMs, 1050);

  // Omitting startup and recovery still works cleanly
  const strikeOnlySeq = Battle.buildAttackSequence(Core, byId, { attackMode: 'composed', attack: 'act_slash1' }, [{ power: 1 }]);
  assert.equal(strikeOnlySeq.stages.length, 1);
  const strikeOnly = Battle.planAction(Core, byId, { attackMode: 'composed', attack: 'act_slash1' }, {}, [{ power: 1 }], [], 'foe', { intervalMs: 2000 });
  assert.equal(strikeOnly.composed, true);
  assert.equal(strikeOnly.attackDurationMs, 500);
  assert.equal(strikeOnly.impacts[0].atMs, 250);
});

test('BattleSimulation + Battle.create runs full composed 3-stage basic attack with multi-hit impacts', async () => {
  const lib = buildComposedLibrary();
  const native = { loadPaperdoll2: async () => ({ library: lib, revision: 1 }) };
  const player = Battle.create({ stage: null, native, core: Core });
  await player.load();

  const hero = normalizeUnit({
    ...defaultUnit('ally', 'front_center', 0),
    id: 'hero',
    name: '剑客',
    maxHp: 500,
    mainHand: { enabled: true, weaponType: 'sword', name: '长剑', interval: 1.5, range: 5, damage: 40 },
    paperdoll: {
      stance: 'stance_sword',
      attackMode: 'composed',
      attackStartup: 'act_start',
      attack: 'act_slash1',
      attackRecovery: 'act_rec'
    },
    basicSegments: [
      { power: 0.5, clipId: 'act_slash1', markerId: '' },
      { power: 0.5, clipId: 'act_thrust', markerId: 'imp_b' }
    ]
  });
  const foe = normalizeUnit({
    ...defaultUnit('enemy', 'front_center', 0),
    id: 'foe',
    name: '木桩',
    maxHp: 1000,
    basicBlocked: true,
    paperdoll: { stance: 'stance_sword', attack: 'act_slash1' }
  });

  assert.equal(hero.paperdoll.attackMode, 'composed');
  assert.equal(hero.paperdoll.attackStartup, 'act_start');
  assert.equal(hero.paperdoll.attackRecovery, 'act_rec');
  assert.equal(hero.basicSegments[1].clipId, 'act_thrust');

  player.setBindings('hero', hero.paperdoll);
  player.setBindings('foe', foe.paperdoll);

  const sim = new BattleSimulation(
    normalizeScenario({ seed: 42, units: [hero, foe] }),
    { presentationPlanner: input => player.planFor(input) }
  );
  sim.start();
  for (let i = 0; i < 60; i++) sim.tick(0.05);

  const basicHits = sim.events.filter(e => (e.source === 'basic_main' || e.source === 'basic') && e.actorId === 'hero' && (e.type === 'damage' || e.type === 'dodge' || e.type === 'parry'));
  assert.ok(basicHits.length >= 2, `expected at least 2 composed strike resolutions, got ${basicHits.length} (events=${JSON.stringify(sim.events.map(e => ({t:e.type,s:e.source,a:e.actorId})))})`);
  player.dispose();
});

test('composed strike uses ground engagement baseline so air-ending startup never double-stacks vertical lift', () => {
  const actorAnchor = { x: 100, y: 240 };
  const bodyHeight = 100;
  // Startup ended mid-air at +0.883 bodyHeight above same-row ground y=240
  const engageGround = { x: 420, y: 240 };
  const engageRoot = { x: 420, y: 240 - 0.883 * bodyHeight };

  // Jumping strike authored at +0.58 bodyHeight above ground
  const authoredGround = { x: 105, y: 240 };
  const authoredRoot = { x: 105, y: 240 - 0.58 * bodyHeight };
  const sameRow = Battle.resolveComposedStrikePositions(actorAnchor, engageRoot, engageGround, authoredRoot, authoredGround);
  assert.equal(sameRow.rootPosition.x, 425);
  assert.equal(sameRow.groundPosition.x, 425);
  assert.equal(sameRow.groundPosition.y, 240);
  assert.equal(sameRow.rootPosition.y, 240 - 58, 'strike height must match authored 0.58 lift above ground, not 0.883 + 0.58');

  // Cross-row engagement on target row y=160 with air-ending startup
  const crossGround = { x: 420, y: 160 };
  const crossRoot = { x: 420, y: 160 - 0.883 * bodyHeight };
  const crossRow = Battle.resolveComposedStrikePositions(actorAnchor, crossRoot, crossGround, authoredRoot, authoredGround);
  assert.equal(crossRow.groundPosition.y, 160);
  assert.equal(crossRow.rootPosition.y, 160 - 58, 'cross-row jumping strike stays 0.58 above target ground row');

  // Ground strike (vertical=0) after air-ending startup lands cleanly on target ground
  const groundStrike = Battle.resolveComposedStrikePositions(
    actorAnchor, crossRoot, crossGround, { x: 100, y: 240 }, { x: 100, y: 240 }
  );
  assert.equal(groundStrike.rootPosition.y, 160);
  assert.equal(groundStrike.groundPosition.y, 160);
});

test('Core hitRegionTargetPoint and hitRegionTargetOffsetRatio target head/torso/lower core and ignore outstretched limbs', () => {
  // Crouch/lunge pose with one arm and one leg kicked far forward in +X
  const lungePose = {
    ...Core.base,
    yaw: 90,
    torso: -72,
    head: 5,
    ru: 90,
    rl: 0,
    lt: 165,
    ls: 10
  };
  const r = Core.rig(lungePose);
  const headPt = Core.hitRegionTargetPoint(lungePose, 'head', r);
  const torsoPt = Core.hitRegionTargetPoint(lungePose, 'torso', r);
  const lowerPt = Core.hitRegionTargetPoint(lungePose, 'lower', r);
  assert.deepEqual(headPt, { x: r.head.x, y: r.head.y });
  assert.deepEqual(torsoPt, { x: Core.curveGeometry(lungePose, 'torso', r).mid.x, y: Core.curveGeometry(lungePose, 'torso', r).mid.y });
  assert.equal(lowerPt.x, (r.hip.x + (r.lk.x + r.rk.x) / 2) / 2);

  // Ratios mirror cleanly between facing +1 and -1, and head/lower stay near core instead of extreme foot/hand
  const headRight = Core.hitRegionTargetOffsetRatio(lungePose, 'head', 1, r);
  const headLeft = Core.hitRegionTargetOffsetRatio(lungePose, 'head', -1, r);
  assert.ok(Math.abs(headRight + headLeft) < 1e-9, 'facing -1 must mirror facing +1');
  const footRatio = Math.abs((r.la.x - lungePose.x) / 215);
  const lowerRatio = Math.abs(Core.hitRegionTargetOffsetRatio(lungePose, 'lower', -1, r));
  assert.ok(lowerRatio < footRatio * 0.5, `lower core ratio (${lowerRatio}) must not be pulled out to outstretched foot (${footRatio})`);
});
