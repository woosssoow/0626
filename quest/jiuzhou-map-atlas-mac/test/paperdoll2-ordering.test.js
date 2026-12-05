const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

function libraryWithTree() {
  const library = Core.defaultLibrary();
  const pose = (id, parentId) => ({id, type: 'pose', name: id, parentId, visible: true, snapshot: Core.snapshot()});
  const group = (id, parentId) => ({id, type: 'group', name: id, parentId, visible: true, expanded: true});
  library.nodes = [
    group('g_a', null), pose('p_a', 'g_a'), group('g_child', 'g_a'), pose('p_child', 'g_child'),
    pose('p_b', 'g_a'), group('g_b', null), pose('p_c', 'g_b'), pose('p_root', null)
  ];
  library.draft = {...Core.snapshot(), name: 'p_a', parentId: 'g_a', sourceId: 'p_a'};
  Core.validateLibrary(library);
  return library;
}

const siblings = (library, parentId) => library.nodes.filter(node => node.parentId === parentId).map(node => node.id);

test('姿势和分组能插入同层两个项目之间，整组移动保留子层级', () => {
  const original = libraryWithTree();
  const withPoseFirst = Core.applyOperations(original, [{type: 'node.reorder', id: 'p_b', targetId: 'p_a', placement: 'before'}]);
  assert.deepEqual(siblings(withPoseFirst, 'g_a'), ['p_b', 'p_a', 'g_child']);
  assert.deepEqual(siblings(original, 'g_a'), ['p_a', 'g_child', 'p_b'], 'reorder leaves the input unchanged');

  const withGroupFirst = Core.applyOperations(withPoseFirst, [{type: 'node.reorder', id: 'g_child', targetId: 'p_b', placement: 'before'}]);
  assert.deepEqual(siblings(withGroupFirst, 'g_a'), ['g_child', 'p_b', 'p_a']);
  assert.deepEqual(siblings(withGroupFirst, 'g_child'), ['p_child'], 'moving a group retains its children');

  const rootOrder = Core.applyOperations(withGroupFirst, [{type: 'node.reorder', id: 'g_b', targetId: 'g_a', placement: 'before'}]);
  assert.deepEqual(siblings(rootOrder, null), ['g_b', 'g_a', 'p_root']);
  assert.deepEqual(siblings(rootOrder, 'g_b'), ['p_c']);
  Core.validateLibrary(rootOrder);
});

test('跨组插入继承目标分组并同步当前姿势草稿，循环移动原子拒绝', () => {
  const original = libraryWithTree();
  const moved = Core.applyOperations(original, [{type: 'node.reorder', id: 'p_a', targetId: 'p_c', placement: 'before'}]);
  assert.deepEqual(siblings(moved, 'g_a'), ['g_child', 'p_b']);
  assert.deepEqual(siblings(moved, 'g_b'), ['p_a', 'p_c']);
  assert.equal(moved.draft.sourceId, 'p_a');
  assert.equal(moved.draft.parentId, 'g_b');

  const liftedGroup = Core.applyOperations(moved, [{type: 'node.reorder', id: 'g_child', targetId: 'p_root', placement: 'before'}]);
  assert.deepEqual(siblings(liftedGroup, null), ['g_a', 'g_b', 'g_child', 'p_root']);
  assert.deepEqual(siblings(liftedGroup, 'g_child'), ['p_child']);
  assert.throws(() => Core.applyOperations(original, [{type: 'node.reorder', id: 'g_a', targetId: 'p_child', placement: 'before'}]), /自身|子组/);
  assert.throws(() => Core.applyOperations(original, [{type: 'node.reorder', id: 'p_a', targetId: 'p_a', placement: 'after'}]), /自身|子组/);
  assert.deepEqual(siblings(original, null), ['g_a', 'g_b', 'p_root'], 'invalid moves do not alter the original');
});

test('组内拖放继续追加到该组末尾，排序经原子存储重载仍保留', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-ordering-'));
  t.after(() => fs.rm(directory, {recursive: true, force: true}));
  const storage = new Paperdoll2Storage(directory);
  const seeded = await storage.execute({requestId: 'ordering_seed', expectedRevision: 0, operations: [{type: 'library.replace', library: libraryWithTree()}]});
  const appended = await storage.execute({requestId: 'ordering_append', expectedRevision: seeded.revision, operations: [{type: 'node.move', id: 'p_root', parentId: 'g_a'}]});
  assert.deepEqual(siblings(appended.library, 'g_a'), ['p_a', 'g_child', 'p_b', 'p_root']);
  const sorted = await storage.execute({requestId: 'ordering_between', expectedRevision: appended.revision, operations: [{type: 'node.reorder', id: 'p_root', targetId: 'p_b', placement: 'before'}]});
  assert.deepEqual(siblings(sorted.library, 'g_a'), ['p_a', 'g_child', 'p_root', 'p_b']);
  const reopened = await new Paperdoll2Storage(directory).load();
  assert.equal(reopened.revision, sorted.revision);
  assert.deepEqual(siblings(reopened.library, 'g_a'), ['p_a', 'g_child', 'p_root', 'p_b']);
  assert.deepEqual(siblings(reopened.library, null), ['g_a', 'g_b']);
});
