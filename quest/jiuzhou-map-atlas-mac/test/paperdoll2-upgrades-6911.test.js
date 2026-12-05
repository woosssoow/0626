'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const Core = require('../assets/paperdoll2/paperdoll2-core');
const Battle = require('../assets/paperdoll2/paperdoll2-battle');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

test('resolveRootMotion lifts upward on positive vertical just like resolveKeyframePosition', () => {
  const ctx = {actorAnchor:{x:100,y:200}, targetAnchor:{x:300,y:200}, bodyHeight:100, actorForward:{x:1,y:0}};
  const kf = Core.resolveKeyframePosition({progress:0.5, lateral:0, vertical:0.2}, ctx);
  const rmTarget = Core.resolveRootMotion({mode:'target_relative', progress:0.5, lateral:0, vertical:0.2}, ctx);
  const rmActor = Core.resolveRootMotion({mode:'actor_relative', progress:0.5, lateral:0, vertical:0.2}, ctx);
  assert.equal(kf.y, 180);
  assert.equal(rmTarget.y, 180);
  assert.equal(rmActor.y, 180);
});

test('alignChainToView preserves bone lengths when edge-on foreshortened instead of collapsing to 0.001px', () => {
  const p = Core.copy(Core.base);
  p.yaw = 90;
  p.leftArmPlane = 0; // edge-on to yaw=90
  p.lu = 0; // horizontal -> fully foreshortened along X
  p.ll = 0;
  const origLuLen = p.luLen;
  const origLlLen = p.llLen;
  Core.alignChainToView(p, Core.chains.leftArm);
  assert.equal(p.leftArmPlane, 90);
  assert.ok(p.luLen >= 12 && p.luLen === origLuLen, `expected luLen preserved (${origLuLen}), got ${p.luLen}`);
  assert.ok(p.llLen >= 12 && p.llLen === origLlLen, `expected llLen preserved (${origLlLen}), got ${p.llLen}`);
});

test('alignTorsoToView preserves torsoLen when edge-on and keeps arms/head compensated', () => {
  const p = Core.copy(Core.base);
  p.yaw = 90;
  p.torsoPlane = 0;
  p.torso = 0; // horizontal edge-on
  const origTorsoLen = p.torsoLen;
  Core.alignTorsoToView(p);
  assert.equal(p.torsoPlane, 90);
  assert.equal(p.torsoLen, origTorsoLen);
});

test('solveIKView allows dragging a side-view Z-locked limb instead of freezing it', () => {
  const p = Core.copy(Core.base);
  p.yaw = 90;
  p.rightArmPlane = 0;
  p.ru = 0;
  p.rl = 0;
  const before = Core.rig(p);
  // Target is in the XY plane far from shoulder, while dz ~= ruLen + rlLen
  const target = {x: before.rsh.x + 40, y: before.rsh.y + 30};
  Core.solveIKView(p, Core.chains.rightArm, target, before.rw.z);
  const after = Core.rig(p);
  const movedDist = Math.hypot(after.rw.x - before.rw.x, after.rw.y - before.rw.y);
  assert.ok(movedDist > 20, `expected side-view limb to respond to drag, moved only ${movedDist}`);
});

test('timeline.action.category with preserveWorkingTimeline keeps unsaved working timeline frames', () => {
  const lib = Core.defaultLibrary();
  const actionId = lib.activeTimelineId;
  // Add an unsaved 2nd frame to working lib.timeline
  const extraFrame = {u: 5000, ...Core.snapshot(), poseId: null, position:{progress:0.5,lateral:0,vertical:0}, transition: Core.normalizeTransition()};
  lib.timeline.frames.push(extraFrame);
  const next = Core.applyOperations(lib, [{type:'timeline.action.category', id: actionId, category:'dodge', preserveWorkingTimeline: true}]);
  assert.equal(next.timeline.frames.length, 2, 'unsaved working frame must be preserved');
  assert.equal(next.timelineActions.find(a => a.id === actionId).category, 'dodge');
});

test('timeline.action.activeRole blocks startup/recovery when working timeline has unsaved impact marker', () => {
  const lib = Core.defaultLibrary();
  const actionId = lib.activeTimelineId;
  lib.timelineActions.find(a => a.id === actionId).category = 'active';
  lib.timeline.markers.push({id:'m_unsaved', name:'攻击点', kind:'impact', u:5000, socket:null, payload:{}});
  assert.throws(() => {
    Core.applyOperations(lib, [{type:'timeline.action.activeRole', id: actionId, activeRole:'startup'}]);
  }, /攻击点/);
});

test('storage deleteAsset blocks deleting a referenced weapon asset and succeeds once unreferenced', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-pd2-weapon-del-'));
  try {
    const storage = new Paperdoll2Storage(dir);
    await storage.load();
    const saved = await storage.saveAsset({
      kind: 'weapon',
      name: '测试长剑',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 20"><rect x="0" y="5" width="100" height="10" fill="#fff"/></svg>'
    });
    const assetId = saved.asset.id;
    const loaded = await storage.load();
    const lib = loaded.library;
    lib.draft.attachments = [Core.normalizeAttachment({id:'w1', kind:'weapon', assetId, name:'测试长剑'})];
    const r1 = await storage.execute({requestId:'req1', expectedRevision: loaded.revision, operations:[{type:'library.replace', library: lib}]});
    await assert.rejects(() => storage.deleteAsset(assetId, 'weapon'), /使用/);
    lib.draft.attachments = [];
    await storage.execute({requestId:'req2', expectedRevision: r1.revision, operations:[{type:'library.replace', library: lib}]});
    const del = await storage.deleteAsset(assetId, 'weapon');
    assert.equal(del.ok, true);
  } finally {
    await fs.rm(dir, {recursive: true, force: true});
  }
});

test('Battle.planAction picks max reaction duration across head/torso/lower regions', () => {
  const makeAction = (id, category, duration, reactionRegion) => {
    const tl = Core.defaultTimeline();
    tl.duration = duration;
    tl.frames.push({id:'end', u:10000, ...Core.snapshot()});
    if (category === 'active') {
      tl.markers = [{id:'m1', name:'攻击点', kind:'impact', u:5000, payload:{point:{space:'actor_local',x:0.5,y:0}, hitRegion:'head'}}];
    }
    return {id, name:id, category, parentId:null, ...(reactionRegion ? {reactionRegion} : {}), timeline: tl};
  };
  const actionsById = new Map([
    makeAction('atk', 'active', 1000),
    makeAction('dodge_torso', 'dodge', 300, 'torso'),
    makeAction('dodge_head', 'dodge', 650, 'head'),
    makeAction('hit_torso', 'hit', 300, 'torso')
  ].map(a => [a.id, a]));
  const plan = Battle.planAction(
    Core,
    actionsById,
    {attack:'atk'},
    {dodge:'dodge_torso', dodgeHead:'dodge_head', hit:'hit_torso'},
    [{markerId:'m1'}],
    [],
    'e1'
  );
  assert.equal(plan.reactionDurationsByTarget.e1.dodge, 650);
});
