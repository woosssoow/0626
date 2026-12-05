const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

test('旧动作升级为待分类，保留稳定 ID 与时间轴内容', () => {
  const original = Core.defaultLibrary();
  original.timelineActions[0].name = '旧动作';
  original.timelineActions[0].timeline.frames.push({
    u: 5000,
    ...Core.snapshot({...Core.base, ru: 45}),
    poseId: null,
    position: {progress: 0, lateral: 0, vertical: 0},
    transition: Core.normalizeTransition()
  });
  delete original.timelineActions[0].category;
  const beforeTimeline = Core.copy(original.timelineActions[0].timeline);

  const upgraded = Core.upgradeLibrary(original);
  assert.equal(upgraded.timelineActions[0].id, 'timeline_default');
  assert.equal(upgraded.timelineActions[0].name, '旧动作');
  assert.equal(upgraded.timelineActions[0].category, null);
  assert.deepEqual(upgraded.timelineActions[0].timeline, beforeTimeline);
  assert.deepEqual(Core.upgradeLibrary(upgraded), upgraded);
  Core.validateLibrary(upgraded);
});

test('动作类别可明确修改并随分组、保存和重开保留', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'paperdoll2-action-category-'));
  t.after(() => fs.rm(directory, {recursive: true, force: true}));
  const original = Core.defaultLibrary();
  assert.deepEqual(Core.TIMELINE_ACTION_CATEGORIES,
    ['active', 'hit', 'dodge', 'parry', 'downed', 'dead', 'controlled', 'stance']);
  assert.equal(original.timelineActions[0].category, null);
  assert.throws(() => Core.applyOperations(original, [
    {type: 'timeline.action.category', id: 'timeline_default', category: null}
  ]), /动作类别/);
  assert.throws(() => Core.applyOperations(original, [
    {type: 'timeline.action.category', id: 'timeline_default', category: 'attack'}
  ]), /动作类别/);
  assert.throws(() => Core.applyOperations(original, [
    {type: 'timeline.action.category', id: 'timeline_default', category: 'reaction'}
  ]), /动作类别/);

  for(const category of Core.TIMELINE_ACTION_CATEGORIES){
    const classified=Core.applyOperations(original,[{type:'timeline.action.category',id:'timeline_default',category}]);
    assert.equal(classified.timelineActions[0].category,category);
    Core.validateLibrary(classified);
  }

  const changed = Core.applyOperations(original, [
    {type: 'timeline.action.category', id: 'timeline_default', category: 'stance'},
    {type: 'timeline.group.create', id: 'group_sword', name: '剑'},
    {type: 'timeline.action.move', id: 'timeline_default', parentId: 'group_sword'}
  ]);
  assert.equal(changed.timelineActions[0].category, 'stance');
  assert.equal(changed.timelineActions[0].parentId, 'group_sword');
  const invalid = Core.copy(changed);
  invalid.timelineActions[0].category = 'weapon_sword';
  assert.throws(() => Core.validateLibrary(invalid), /动作类别无效/);

  const storage = new Paperdoll2Storage(directory);
  await storage.execute({expectedRevision: 0, requestId: 'save_action_category', operations: [
    {type: 'library.replace', library: changed}
  ]});
  const reopened = (await new Paperdoll2Storage(directory).load()).library;
  assert.equal(reopened.timelineActions[0].category, 'stance');
  assert.equal(reopened.timelineActions[0].parentId, 'group_sword');
});

test('旧受动动作原样保留，显式归为受击时迁移到固定四帧', async t => {
  const directory=await fs.mkdtemp(path.join(os.tmpdir(),'paperdoll2-legacy-reaction-'));
  t.after(()=>fs.rm(directory,{recursive:true,force:true}));
  const legacy=Core.defaultLibrary();
  legacy.timelineActions[0].category='reaction';
  legacy.timelineActions[0].name='剑受动';
  const before=Core.copy(legacy.timelineActions[0]);
  Core.validateLibrary(Core.upgradeLibrary(legacy));
  const storage=new Paperdoll2Storage(directory);
  await storage.execute({expectedRevision:0,requestId:'save_legacy_reaction',operations:[{type:'library.replace',library:legacy}]});
  const loaded=await storage.load();
  assert.deepEqual(loaded.library.timelineActions[0],before);
  const unrelated=await storage.execute({expectedRevision:loaded.revision,requestId:'edit_other_data',operations:[{type:'timeline.group.create',id:'group_sword',name:'剑'}]});
  assert.equal(unrelated.library.timelineActions[0].category,'reaction');
  const migrated=await storage.execute({expectedRevision:unrelated.revision,requestId:'classify_legacy_reaction',operations:[{type:'timeline.action.category',id:'timeline_default',category:'hit'}]});
  const action=migrated.library.timelineActions[0];
  assert.equal(action.category,'hit');
  assert.equal(action.reactionProfile,Core.HIT_REACTION_PROFILE);
  assert.equal(action.reactionRegion,'torso');
  const head=Core.applyOperations(migrated.library,[{type:'timeline.action.hitRegion',id:action.id,region:'head'}]);
  assert.equal(head.timelineActions[0].reactionRegion,'head');
  assert.throws(()=>Core.applyOperations(head,[{type:'timeline.action.hitRegion',id:action.id,region:'arm'}]),/受击部位/);
  assert.equal(action.timeline.duration,300);
  assert.deepEqual(action.timeline.frames.map(frame=>[frame.systemKey,frame.u]),[
    ['start',0],['peak',2167],['recover',4333],['end',10000]
  ]);
  assert.throws(()=>Core.moveTimelineFrame(action.timeline,'hit_peak',3000),/系统帧时间固定/);
  assert.throws(()=>Core.removeTimelineFrame(action.timeline,'hit_recover'),/系统帧不能删除/);
});

test('storage.load 备份并持久迁移旧受击动作到 300 ms 四个系统帧', async t => {
  const directory=await fs.mkdtemp(path.join(os.tmpdir(),'paperdoll2-hit-reaction-'));
  t.after(()=>fs.rm(directory,{recursive:true,force:true}));
  const legacy=Core.defaultLibrary();
  legacy.timelineActions[0].category='hit';
  legacy.timelineActions[0].timeline.duration=1500;
  legacy.timeline=Core.copy(legacy.timelineActions[0].timeline);
  await fs.writeFile(path.join(directory,'paperdoll2-library.json'),JSON.stringify({
    schemaVersion:1,revision:4,library:legacy,requests:[],audit:[]
  }));
  const loaded=await new Paperdoll2Storage(directory).load();
  assert.equal(loaded.revision,5);
  assert.equal(loaded.library.timelineActions[0].reactionProfile,Core.HIT_REACTION_PROFILE);
  assert.equal(loaded.library.timelineActions[0].reactionRegion,'torso');
  assert.deepEqual(loaded.library.timelineActions[0].timeline.frames.map(frame=>[frame.systemKey,frame.u]),[
    ['start',0],['peak',2167],['recover',4333],['end',10000]
  ]);
  const history=await fs.readdir(path.join(directory,'history'));
  assert.ok(history.some(name=>name.startsWith('hit-reaction-v1-')));
  const persisted=JSON.parse(await fs.readFile(path.join(directory,'paperdoll2-library.json'),'utf8'));
  assert.equal(persisted.library.timelineActions[0].timeline.duration,300);
  assert.equal(persisted.library.timelineActions[0].reactionRegion,'torso');
});

test('闪避与招架支持可选部位标签（通用/头/躯干/下盘）且不锁定 300ms 时长', () => {
  const lib=Core.defaultLibrary();
  const act=lib.timelineActions[0];
  act.category='parry';
  act.timeline.duration=450;
  lib.timeline=Core.copy(act.timeline);
  const upgraded=Core.upgradeLibrary(lib);
  Core.validateLibrary(upgraded);
  assert.equal(upgraded.timelineActions[0].reactionRegion,undefined);
  assert.equal(upgraded.timelineActions[0].timeline.duration,450);

  const headParry=Core.applyOperations(upgraded,[{type:'timeline.action.reactionRegion',id:act.id,region:'head'}]);
  assert.equal(headParry.timelineActions[0].reactionRegion,'head');
  assert.equal(headParry.timelineActions[0].timeline.duration,450);

  const universalParry=Core.applyOperations(headParry,[{type:'timeline.action.reactionRegion',id:act.id,region:''}]);
  assert.equal(universalParry.timelineActions[0].reactionRegion,undefined);

  const lowerDodge=Core.applyOperations(universalParry,[
    {type:'timeline.action.category',id:act.id,category:'dodge'},
    {type:'timeline.action.reactionRegion',id:act.id,region:'lower'}
  ]);
  assert.equal(lowerDodge.timelineActions[0].category,'dodge');
  assert.equal(lowerDodge.timelineActions[0].reactionRegion,'lower');
  assert.equal(lowerDodge.timelineActions[0].timeline.duration,450);

  assert.throws(()=>Core.applyOperations(lowerDodge,[{type:'timeline.action.reactionRegion',id:act.id,region:'arm'}]),/对应部位/);

  const toStance=Core.applyOperations(lowerDodge,[{type:'timeline.action.category',id:act.id,category:'stance'}]);
  assert.equal(toStance.timelineActions[0].reactionRegion,undefined);
  assert.throws(()=>Core.applyOperations(toStance,[{type:'timeline.action.reactionRegion',id:act.id,region:'head'}]),/不支持设置部位/);
});
