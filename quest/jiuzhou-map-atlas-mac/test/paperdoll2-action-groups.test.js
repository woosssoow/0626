const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

test('旧动作升级到未分组，保留动作编号、时间轴和参考关系', () => {
  const old = Core.defaultLibrary();
  const reference = Core.defaultTimeline();
  reference.name = '参考动作';
  old.timelineActions.push({id:'action_reference', name:'参考动作', timeline:reference});
  old.timeline.previewContext.referenceActionId = 'action_reference';
  old.timeline.previewContext.guides.referenceAction = true;
  delete old.timelineGroups;
  for (const action of old.timelineActions) delete action.parentId;
  const beforeTimeline = Core.copy(old.timeline);
  const upgraded = Core.upgradeLibrary(old);
  Core.validateLibrary(upgraded);
  assert.deepEqual(upgraded.timelineGroups, []);
  assert.deepEqual(upgraded.timelineActions.map(action => [action.id, action.parentId]),
    [['timeline_default', null], ['action_reference', null]]);
  assert.deepEqual(upgraded.timeline, beforeTimeline);
  assert.equal(upgraded.timeline.previewContext.referenceActionId, 'action_reference');
});

test('动作组创建、改名、折叠、移动和删除只更改归类，存档重开保持结果', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'paperdoll2-action-groups-'));
  t.after(() => fs.rm(directory, {recursive:true, force:true}));
  const store = new Paperdoll2Storage(directory);
  const original = Core.defaultLibrary();
  const timeline = Core.copy(original.timelineActions[0].timeline);
  const grouped = Core.applyOperations(original, [
    {type:'timeline.group.create', id:'group_sword', name:'长剑'},
    {type:'timeline.group.rename', id:'group_sword', name:'长剑动作'},
    {type:'timeline.action.move', id:'timeline_default', parentId:'group_sword'},
    {type:'timeline.group.expand', id:'group_sword', expanded:false}
  ]);
  assert.equal(grouped.timelineGroups[0].expanded, false);
  assert.equal(grouped.timelineActions[0].parentId, 'group_sword');
  assert.deepEqual(grouped.timelineActions[0].timeline, timeline);
  await store.execute({expectedRevision:0, requestId:'save_grouped_actions', operations:[{type:'library.replace', library:grouped}]});
  const loaded = await store.load();
  assert.equal(loaded.library.timelineGroups[0].name, '长剑动作');
  assert.equal(loaded.library.timelineActions[0].parentId, 'group_sword');
  const ungrouped = Core.applyOperations(loaded.library, [{type:'timeline.group.delete', id:'group_sword'}]);
  assert.deepEqual(ungrouped.timelineGroups, []);
  assert.equal(ungrouped.timelineActions[0].parentId, null);
  assert.equal(ungrouped.timelineActions[0].id, 'timeline_default');
  assert.deepEqual(ungrouped.timelineActions[0].timeline, timeline);
});

test('删除动作清理其他动作的参考并保留一个可用的当前动作', () => {
  const library = Core.defaultLibrary();
  const other = Core.defaultTimeline();
  other.name = '另一个动作';
  other.previewContext.referenceActionId = 'timeline_default';
  other.previewContext.guides.referenceAction = true;
  library.timelineActions.push({id:'another_action', name:'另一个动作', parentId:null, timeline:other});
  library.activeTimelineId = 'another_action';
  library.timeline = Core.copy(other);
  const removed = Core.applyOperations(library, [{type:'timeline.action.delete', id:'timeline_default'}]);
  assert.deepEqual(removed.timelineActions.map(action => action.id), ['another_action']);
  assert.equal(removed.activeTimelineId, 'another_action');
  assert.equal(removed.timeline.previewContext.referenceActionId, null);
  assert.equal(removed.timeline.previewContext.guides.referenceAction, false);
  assert.equal(removed.timelineActions[0].timeline.previewContext.referenceActionId, null);
  assert.throws(() => Core.applyOperations(removed, [{type:'timeline.action.delete', id:'another_action'}]), /至少保留一个动作/);
});
