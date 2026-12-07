const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M0 0h20v20H0z"/></svg>';
const approx = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-6, `${actual} != ${expected}`);
function clip(id = 'spark', assetId = 'spark_svg', start = 2000, end = 8000) {
  return Core.normalizeTimelineEffectClip({id, name:'剑光', assetId, anchor:'path', layer:'front',
    condition:{markerId:null, outcome:'always'}, frames:[
      {u:start, transform:{x:0,y:0,rotation:0,scaleX:1,scaleY:1,pathProgress:0}, opacity:1, transition:'linear'},
      {u:end, transform:{x:0,y:-.5,rotation:360,scaleX:2,scaleY:3,pathProgress:1}, opacity:0, transition:'linear'}
    ]});
}

test('旧动作空特效轴与旧存档兼容，双轴以较晚末帧结束并独立采样', () => {
  const legacy = Core.defaultTimeline();
  delete legacy.effects;
  const upgraded = Core.upgradeTimeline(legacy);
  assert.deepEqual(upgraded.effects, []);
  assert.equal(Core.lastKeyframeU(upgraded), 0);
  const library = Core.defaultLibrary();
  delete library.timelineEffectCatalog;
  assert.deepEqual(Core.upgradeLibrary(library).timelineEffectCatalog, {groups:[], items:[]});

  const timeline = Core.defaultTimeline();
  timeline.duration = 2000;
  timeline.frames.push({u:5000, ...Core.snapshot(), poseId:null, position:{progress:0,lateral:0,vertical:0}, transition:Core.normalizeTransition()});
  timeline.effects = [clip()];
  Core.validateTimeline(timeline);
  assert.equal(Core.lastKeyframeU(timeline), 8000);
  approx(Core.lastKeyframeTime(timeline), 1600);
  const sampled = Core.evaluateTimeline(timeline, 1400);
  assert.equal(sampled.u, 7000);
  assert.equal(sampled.from.u, 5000);
  assert.equal(sampled.endU, 8000);
  assert.equal(sampled.ended, false);
  const effects = Core.timelineEffectsAt(timeline, 5000);
  assert.equal(effects.length, 1);
  approx(effects[0].opacity, .5);
  approx(effects[0].transform.pathProgress, .5);
  approx(effects[0].transform.rotation, 180);
  assert.equal(Core.timelineEffectsAt(timeline, 8001).length, 0);
});

test('特效轴多实例重叠、独立复制和坐标镜像', () => {
  const timeline = Core.defaultTimeline();
  timeline.effects = [clip('first'), clip('second', 'second_svg', 3000, 7000)];
  assert.equal(Core.timelineEffectsAt(timeline, 4000).length, 2);
  const sampled = Core.sampleTimelineEffect(timeline.effects[0], 5000);
  const world = Core.resolveTimelineEffectPosition(sampled, {
    actorAnchor:{x:10,y:20},targetAnchor:{x:110,y:20},pathActorAnchor:{x:10,y:20},pathTargetAnchor:{x:110,y:20},
    actorVisualAnchor:{x:30,y:20},targetVisualAnchor:{x:130,y:20},actorFacing:1,bodyHeight:100
  });
  approx(world.x, 60);
  approx(world.y, -5);
  approx(world.rotation, 180);
  const mirror = Core.resolveTimelineEffectPosition(sampled, {
    actorAnchor:{x:110,y:20},targetAnchor:{x:10,y:20},actorFacing:-1,bodyHeight:100
  });
  approx(mirror.x, 60);
  approx(mirror.rotation, -180);
  approx(mirror.scaleX, -1.5);
  const actorClip = Core.copy(timeline.effects[0]);
  actorClip.anchor = 'actor';
  const actor = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(actorClip, 5000), {
    actorAnchor:{x:10,y:20},actorVisualAnchor:{x:45,y:50},targetAnchor:{x:110,y:20},actorFacing:1,bodyHeight:100
  });
  approx(actor.x, 45);
  approx(actor.y, 25);
});

test('每个特效关键帧独立选择参照，施展者到移动目标之间连续插值', () => {
  const effect = clip();
  assert.equal(Object.hasOwn(effect.frames[0], 'anchor'), false, '旧帧保持无独立参照');
  effect.frames[0].anchor = 'actor';
  effect.frames[1].anchor = 'target';
  effect.frames[0].transform.y = 0;
  effect.frames[1].transform.y = 0;
  effect.frames[1].transform.x = 0;
  const context = {
    actorAnchor:{x:10,y:20},targetAnchor:{x:110,y:20},
    actorVisualAnchor:{x:30,y:40},targetVisualAnchor:{x:130,y:60},
    pathActorAnchor:{x:10,y:20},pathTargetAnchor:{x:110,y:20},
    actorFacing:1,bodyHeight:100
  };
  const start = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 2000), context);
  const middle = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 5000), context);
  const end = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 8000), context);
  approx(start.x, 30);
  approx(start.y, 40);
  approx(middle.x, 80);
  approx(middle.y, 50);
  approx(end.x, 130);
  approx(end.y, 60);
  assert.deepEqual(Core.sampleTimelineEffect(effect, 5000).positionFrom.anchor, 'actor');
  assert.deepEqual(Core.sampleTimelineEffect(effect, 5000).positionTo.anchor, 'target');

  const before = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 4999), context);
  const after = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 5001), context);
  assert.ok(Math.abs(before.x - after.x) < .1, '参照切换处不能跳位置');
  const moved = {...context,actorVisualAnchor:{x:60,y:40},targetVisualAnchor:{x:160,y:60}};
  approx(Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 2000), moved).x, 60);
  approx(Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 5000), moved).x, 110);
  approx(Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 8000), moved).x, 160);
});

test('目标关键帧按目标自身朝向和身高定位，施展者到目标平滑过渡', () => {
  const effect = clip();
  effect.frames[0].anchor = 'actor';
  effect.frames[1].anchor = 'target';
  effect.frames[0].transform.x = .1;
  effect.frames[0].transform.y = -.2;
  effect.frames[1].transform.x = .25;
  effect.frames[1].transform.y = -.5;
  const context = {
    actorVisualAnchor:{x:10,y:400},targetVisualAnchor:{x:300,y:400},
    actorFacing:1,bodyHeight:100,targetFacing:-1,targetBodyHeight:200
  };
  const start = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 2000), context);
  const middle = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 5000), context);
  const end = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 8000), context);
  approx(start.x, 20);
  approx(start.y, 380);
  approx(middle.x, 135);
  approx(middle.y, 340);
  approx(end.x, 250);
  approx(end.y, 300);
});

test('逐帧参照在敌方朝向镜像，旧整条路径仍使用攻击开始锚点', () => {
  const effect = clip();
  effect.frames[0].anchor = 'actor';
  effect.frames[1].anchor = 'target';
  effect.frames[0].transform.x = .2;
  effect.frames[1].transform.x = .1;
  effect.frames[0].transform.y = -.3;
  effect.frames[1].transform.y = -.5;
  const context = {actorAnchor:{x:110,y:20},targetAnchor:{x:10,y:20},
    actorVisualAnchor:{x:100,y:30},targetVisualAnchor:{x:20,y:40},
    pathActorAnchor:{x:110,y:20},pathTargetAnchor:{x:10,y:20},
    actorFacing:-1,bodyHeight:100};
  const first = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 2000), context);
  const middle = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 5000), context);
  const last = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(effect, 8000), context);
  approx(first.x, 80);
  approx(first.y, 0);
  approx(middle.x, 45);
  approx(middle.y, -5);
  approx(last.x, 10);
  approx(last.y, -10);
  const legacy = clip();
  approx(Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(legacy, 5000), context).x, 60);
  const normalized = Core.normalizeTimelineEffectClip(legacy);
  assert.equal(Object.hasOwn(normalized.frames[0], 'anchor'), false);
  assert.equal(Core.sampleTimelineEffect(normalized, 5000).positionFrom.anchor, 'path');
});

test('特效退出滑块分别控制淡出和等比缩小，旧关键帧保持原样', () => {
  const legacy = clip();
  assert.equal(legacy.exit, undefined);
  approx(Core.sampleTimelineEffect(legacy, 5000).opacity, .5);
  const fade = Core.copy(legacy);
  fade.frames[1].opacity = 1;
  fade.exit = {mode:'fade',start:.5};
  const fadeBefore = Core.sampleTimelineEffect(fade, 5000);
  approx(fadeBefore.opacity, 1);
  approx(fadeBefore.baseOpacity, 1);
  const fadeDuring = Core.sampleTimelineEffect(fade, 6500);
  approx(fadeDuring.opacity, .5);
  approx(fadeDuring.transform.scaleX, fadeDuring.baseTransform.scaleX);
  approx(Core.sampleTimelineEffect(fade, 8000).opacity, 0);
  assert.equal(Core.sampleTimelineEffect(fade, 8001), null);

  const shrink = Core.copy(fade);
  shrink.exit.mode = 'shrink';
  const shrinkDuring = Core.sampleTimelineEffect(shrink, 6500);
  approx(shrinkDuring.opacity, 1);
  approx(shrinkDuring.transform.scaleX, shrinkDuring.baseTransform.scaleX * .5);
  approx(shrinkDuring.transform.scaleY, shrinkDuring.baseTransform.scaleY * .5);
  const shrinkEnd = Core.sampleTimelineEffect(shrink, 8000);
  approx(shrinkEnd.transform.scaleX, 0);
  approx(shrinkEnd.transform.scaleY, 0);
  approx(shrinkEnd.baseTransform.scaleX, 2);
  approx(shrinkEnd.baseTransform.scaleY, 3);
  approx(shrinkEnd.opacity, 1);

  const normalized = Core.normalizeTimelineEffectClip({...shrink,exit:{mode:'shrink',start:.8}});
  assert.deepEqual(normalized.exit, {mode:'shrink',start:.8});
  const timeline = Core.defaultTimeline();
  timeline.effects = [normalized];
  Core.validateTimeline(timeline);
  timeline.effects[0].exit.start = 1;
  assert.throws(() => Core.validateTimeline(timeline), /消失方式或开始位置/);
  timeline.effects[0].exit.start = .8;
  timeline.effects[0].frames[1].anchor = 'invalid';
  assert.throws(() => Core.validateTimeline(timeline), /关键帧位置参照/);
});

test('特效轴拒绝重复实例、缺失攻击点及早于结算帧的结果特效', () => {
  const timeline = Core.defaultTimeline();
  timeline.frames.push({id:'frame_hit',u:5000,...Core.snapshot(),poseId:null,position:{progress:0,lateral:0,vertical:0},transition:Core.normalizeTransition()});
  timeline.markers.push({id:'hit_marker',name:'命中',kind:'impact',frameId:'frame_hit',u:5000,
    payload:{point:{space:'actor_local',x:0,y:0},attackType:'melee'}});
  const conditioned = clip('hit_fx', 'hit_svg', 5000, 8000);
  conditioned.condition = {markerId:'hit_marker',outcome:'hit'};
  timeline.effects = [conditioned];
  Core.validateTimeline(timeline);
  assert.throws(() => Core.removeTimelineFrame(timeline, 'frame_hit'), /条件特效引用/);
  const duplicate = Core.copy(timeline);
  duplicate.effects.push(Core.copy(conditioned));
  assert.throws(() => Core.validateTimeline(duplicate), /实例编号重复/);
  const early = Core.copy(timeline);
  early.effects[0].frames[0].u = 4000;
  assert.throws(() => Core.validateTimeline(early), /不能早于/);
  const missing = Core.copy(timeline);
  missing.effects[0].condition.markerId = 'missing';
  assert.throws(() => Core.validateTimeline(missing), /攻击点不存在/);
});

test('时间轴与骨骼特效共享统一特效 SVG 素材库，双端引用时均不可删除', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'paperdoll2-timeline-effect-'));
  t.after(() => fs.rm(directory, {recursive:true,force:true}));
  const store = new Paperdoll2Storage(directory);
  const poseAsset = await store.saveAsset({kind:'effect',name:'同名火花',svg});
  const timelineAsset = await store.saveAsset({kind:'timeline_effect',name:'同名火花',svg});
  assert.equal(poseAsset.asset.id, timelineAsset.asset.id);
  assert.equal(timelineAsset.reused, true);
  assert.equal((await store.listAssets('all')).length, 1);
  assert.equal((await store.listAssets('timeline_effect')).length, 1);
  assert.equal((await store.listAssets('effect')).length, 1);
  assert.equal((await store.loadAsset(timelineAsset.asset.id, 'timeline_effect')).svg, svg);
  assert.equal((await store.loadAsset(timelineAsset.asset.id, 'effect')).svg, svg);
  const lib = Core.defaultLibrary();
  lib.timeline.effects = [clip('saved_clip', timelineAsset.asset.id)];
  lib.timeline.effects[0].exit = {mode:'shrink',start:.7};
  lib.timeline.effects[0].frames[0].anchor = 'actor';
  lib.timeline.effects[0].frames[1].anchor = 'target';
  lib.timeline.effects[0].frames[1].opacity = 1;
  lib.timelineActions[0].timeline.effects = Core.copy(lib.timeline.effects);
  lib.timelineEffectCatalog.groups.push({id:'group_fx',name:'攻击特效',expanded:true});
  lib.timelineEffectCatalog.items.push({assetId:timelineAsset.asset.id,groupId:'group_fx'});
  lib.nodes.push({
    id:'pose_with_fx', type:'pose', name:'带特效姿势', parentId:null, visible:true,
    snapshot:Core.snapshot(Core.base, Core.defaultVisibility(), [Core.normalizeAttachment({id:'att_fx', kind:'effect', assetId:timelineAsset.asset.id})])
  });
  Core.validateLibrary(lib);
  const saved = await store.execute({expectedRevision:0,requestId:'save_effect_action',operations:[{type:'library.replace',library:lib}]});
  assert.equal(saved.revision, 1);
  assert.deepEqual((await store.load()).library.timeline.effects[0].exit,{mode:'shrink',start:.7});
  assert.deepEqual((await store.load()).library.timeline.effects[0].frames.map(frame => frame.anchor), ['actor','target']);
  await assert.rejects(() => store.deleteAsset(timelineAsset.asset.id, 'timeline_effect'), /正在被动作使用/);
  const noTimelineRef = Core.copy(saved.library);
  noTimelineRef.timeline.effects = [];
  noTimelineRef.timelineActions[0].timeline.effects = [];
  await store.execute({expectedRevision:1,requestId:'remove_effect_action',operations:[{type:'library.replace',library:noTimelineRef}]});
  await assert.rejects(() => store.deleteAsset(timelineAsset.asset.id, 'effect'), /正在被骨骼姿势使用/);
  const updated = Core.copy(noTimelineRef);
  updated.nodes = [];
  updated.timelineEffectCatalog.items = [];
  await store.execute({expectedRevision:2,requestId:'remove_pose_effect',operations:[{type:'library.replace',library:updated}]});
  await store.deleteAsset(timelineAsset.asset.id, 'effect');
  assert.equal((await store.listAssets('timeline_effect')).length, 0);
  assert.equal((await store.listAssets('effect')).length, 0);
});

test('旧版 timeline-effects 与 effects 双库读取时自动无损合并到统一特效库，原骨骼特效归入根目录', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'paperdoll2-unified-effects-'));
  t.after(() => fs.rm(directory, {recursive:true,force:true}));
  const effectsDir = path.join(directory, 'assets', 'effects');
  const tlDir = path.join(directory, 'assets', 'timeline-effects');
  await fs.mkdir(effectsDir, {recursive:true});
  await fs.mkdir(tlDir, {recursive:true});
  const svgA = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/></svg>';
  const svgB = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><rect width="30" height="30"/></svg>';
  await fs.writeFile(path.join(effectsDir, 'effect_asset_old.svg'), svgA);
  await fs.writeFile(path.join(effectsDir, 'manifest.json'), JSON.stringify([{id:'effect_asset_old', kind:'effect', name:'受击特效', fileName:'effect_asset_old.svg'}]));
  await fs.writeFile(path.join(tlDir, 'timeline_effect_asset_old.svg'), svgB);
  await fs.writeFile(path.join(tlDir, 'manifest.json'), JSON.stringify([{id:'timeline_effect_asset_old', kind:'timeline_effect', name:'剑特效', fileName:'timeline_effect_asset_old.svg'}]));
  const lib = Core.defaultLibrary();
  lib.timelineEffectCatalog.groups.push({id:'g_sword', name:'剑特效组', parentId:null, expanded:true});
  lib.timelineEffectCatalog.items.push({assetId:'timeline_effect_asset_old', groupId:'g_sword'});
  lib.timeline.effects = [clip('c1', 'timeline_effect_asset_old')];
  lib.timelineActions[0].timeline.effects = Core.copy(lib.timeline.effects);
  Core.validateLibrary(lib);
  await fs.writeFile(path.join(directory, 'paperdoll2-library.json'), JSON.stringify({schemaVersion:1, revision:3, library:lib, requests:[], audit:[]}));

  const store = new Paperdoll2Storage(directory);
  const migrated = await store.load();
  assert.equal(migrated.revision, 4);
  const items = migrated.library.timelineEffectCatalog.items;
  assert.equal(items.find(i => i.assetId === 'timeline_effect_asset_old')?.groupId, 'g_sword');
  assert.equal(items.find(i => i.assetId === 'effect_asset_old')?.groupId, null);
  assert.equal((await store.listAssets('effect')).length, 2);
  assert.equal((await store.loadAsset('timeline_effect_asset_old', 'effect')).svg, svgB);
  assert.equal((await store.loadAsset('effect_asset_old', 'timeline_effect')).svg, svgA);
  const backups = (await fs.readdir(path.join(directory, 'history'))).filter(n => n.startsWith('unified-effects-v1-'));
  assert.equal(backups.length, 1);

  const again = await store.load();
  assert.equal(again.revision, 4);
  assert.equal((await fs.readdir(path.join(directory, 'history'))).filter(n => n.startsWith('unified-effects-v1-')).length, 1);
});

test('旧动作 target.facing=1 迁移为面朝我方(-1)并保持受击者参照特效在编辑器与战斗中坐标一致', () => {
  const legacy = Core.copy(Core.defaultTimeline());
  legacy.previewContext.anchors.target.facing = 1;
  const fx = clip('slash', 'timeline_effect_asset_slash', 2000, 8000);
  fx.anchor = 'actor';
  fx.frames[0].anchor = 'target';
  fx.frames[0].transform.x = -0.82;
  fx.frames[1].anchor = 'actor';
  fx.frames[1].transform.x = 0.5;
  legacy.effects = [fx];

  const upgraded = Core.upgradeTimeline(legacy);
  assert.equal(upgraded.previewContext.anchors.actor.facing, 1);
  assert.equal(upgraded.previewContext.anchors.target.facing, -1);
  approx(upgraded.effects[0].frames[0].transform.x, 0.82);
  approx(upgraded.effects[0].frames[1].transform.x, 0.5, 1e-6);

  // Re-upgrading is strictly idempotent and must not negate again.
  const upgradedAgain = Core.upgradeTimeline(Core.copy(upgraded));
  approx(upgradedAgain.effects[0].frames[0].transform.x, 0.82);

  // World position in both editor and combat simulator (targetFacing = -1) matches the original visual placement left of target B.
  const combatCtx = {
    actorVisualAnchor:{x:120,y:276}, targetVisualAnchor:{x:880,y:276},
    actorFacing:1, bodyHeight:165, targetFacing:-1, targetBodyHeight:165
  };
  const world = Core.resolveTimelineEffectPosition(Core.sampleTimelineEffect(upgraded.effects[0], 2000), combatCtx);
  approx(world.x, 880 - 0.82 * 165);
});

test('时间轴特效素材库支持多级嵌套分组并拦截循环与超深引用', () => {
  const lib = Core.defaultLibrary();
  lib.timelineEffectCatalog.groups.push(
    {id:'g_root', name:'剑系特效', expanded:true},
    {id:'g_sub', name:'重剑', parentId:'g_root', expanded:true},
    {id:'g_leaf', name:'斩击', parentId:'g_sub', expanded:true}
  );
  lib.timelineEffectCatalog.items.push({assetId:'fx_slash', groupId:'g_leaf'});
  const upgraded = Core.upgradeLibrary(Core.copy(lib));
  assert.equal(upgraded.timelineEffectCatalog.groups[0].parentId, null);
  assert.equal(upgraded.timelineEffectCatalog.groups[1].parentId, 'g_root');
  assert.equal(upgraded.timelineEffectCatalog.groups[2].parentId, 'g_sub');
  Core.validateLibrary(upgraded);

  const cycle = Core.copy(upgraded);
  cycle.timelineEffectCatalog.groups[0].parentId = 'g_leaf';
  assert.throws(() => Core.validateLibrary(cycle), /循环嵌套/);

  const missingParent = Core.copy(upgraded);
  missingParent.timelineEffectCatalog.groups[1].parentId = 'nonexistent';
  assert.throws(() => Core.validateLibrary(missingParent), /引用无效/);

  const deep = Core.defaultLibrary();
  for (let i = 0; i < 33; i++) {
    deep.timelineEffectCatalog.groups.push({id:'d_'+i, name:'层'+i, parentId:i ? 'd_'+(i-1) : null, expanded:true});
  }
  assert.throws(() => Core.validateLibrary(deep), /最多支持 32 层/);
});

test('新增施展绝对位、目标绝对位与敌阵绝对位参照正确定位并通过校验', () => {
  assert.deepEqual([...Core.TIMELINE_EFFECT_ANCHORS], ['actor','actor_fixed','target_fixed','target','path','enemy_formation']);
  assert.equal(Core.TIMELINE_EFFECT_ANCHOR_LABELS.target, '目标定格点');
  assert.equal(Core.TIMELINE_EFFECT_ANCHOR_LABELS.actor_fixed, '施展绝对位');
  assert.equal(Core.TIMELINE_EFFECT_ANCHOR_LABELS.target_fixed, '目标绝对位');
  assert.equal(Core.TIMELINE_EFFECT_ANCHOR_LABELS.enemy_formation, '敌阵绝对位');

  const ctx = {
    actorAnchor: {x: 100, y: 300},
    actorFixedAnchor: {x: 260, y: 290},
    actorVisualAnchor: {x: 140, y: 300},
    targetAnchor: {x: 620, y: 300},
    targetVisualAnchor: {x: 690, y: 280},
    enemyFormationAnchor: {x: 720, y: 310, bodyHeight: 100},
    actorFacing: 1,
    targetFacing: -1,
    bodyHeight: 100,
    targetBodyHeight: 100
  };

  // 1. actor_fixed: detached at actorFixedAnchor (not pulled back to actorVisualAnchor)
  const actorFixed = Core.resolveTimelineEffectPosition({
    anchor: 'actor_fixed',
    transform: {x: 0.5, y: -0.4, rotation: 0, scaleX: 1, scaleY: 1, pathProgress: 0},
    opacity: 1
  }, ctx);
  approx(actorFixed.x, 260 + 50);
  approx(actorFixed.y, 290 - 40);

  // 2. target_fixed: anchored to fixed targetAnchor slot, +X follows attacker facing (+1), ignores knockback
  const targetFixed = Core.resolveTimelineEffectPosition({
    anchor: 'target_fixed',
    transform: {x: 0.5, y: -0.3, rotation: 0, scaleX: 1, scaleY: 1, pathProgress: 0},
    opacity: 1
  }, ctx);
  approx(targetFixed.x, 620 + 50);
  approx(targetFixed.y, 300 - 30);

  // 3. legacy target (目标定格点): keeps targetVisualAnchor + targetFacing (-1)
  const targetSnap = Core.resolveTimelineEffectPosition({
    anchor: 'target',
    transform: {x: 0.5, y: -0.3, rotation: 0, scaleX: 1, scaleY: 1, pathProgress: 0},
    opacity: 1
  }, ctx);
  approx(targetSnap.x, 690 - 50);
  approx(targetSnap.y, 280 - 30);

  // 4. enemy_formation: anchored to enemy 3x3 grid center, +X follows attacker facing
  const enemyForm = Core.resolveTimelineEffectPosition({
    anchor: 'enemy_formation',
    transform: {x: -0.4, y: -1.0, rotation: 0, scaleX: 1, scaleY: 1, pathProgress: 0},
    opacity: 1
  }, ctx);
  approx(enemyForm.x, 720 - 40);
  approx(enemyForm.y, 310 - 100);

  // 5. Validation accepts all 6 anchors on clip and frames
  const timeline = Core.defaultTimeline();
  const c1 = clip('abs_fx', 'svg_abs', 1000, 7000);
  c1.anchor = 'target_fixed';
  c1.frames[0].anchor = 'actor_fixed';
  c1.frames[1].anchor = 'enemy_formation';
  timeline.effects = [Core.normalizeTimelineEffectClip(c1)];
  Core.validateTimeline(timeline);
});
