const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

test('旧动作的引用帧武器随姿势迁移并持久保存，独立帧不变', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-pose-weapon-migration-'));
  t.after(() => fs.rm(directory, {recursive: true, force: true}));
  const store = new Paperdoll2Storage(directory);
  const oldWeapon = Core.normalizeAttachment({
    id: 'sword', assetId: 'sword_svg', kind: 'weapon',
    transform: {x: -58, y: -6, rotation: 217, scaleX: .25, scaleY: .25}
  });
  const newWeapon = Core.normalizeAttachment({
    ...oldWeapon, transform: {x: 22, y: -82, rotation: -8, scaleX: .26, scaleY: .25}
  });
  const library = Core.applyOperations(Core.defaultLibrary(), [{
    type: 'pose.save', id: 'dodge_pose', name: '闪避姿势',
    snapshot: Core.snapshot({...Core.base, yaw: 45}, Core.defaultVisibility(), [newWeapon])
  }]);
  const linked = {u: 0, ...Core.snapshot({...Core.base, yaw: 45}, Core.defaultVisibility(), [oldWeapon]),
    poseId: 'dodge_pose', transition: Core.normalizeTransition()};
  const independent = {u: 5000, ...Core.snapshot(Core.base, Core.defaultVisibility(), [oldWeapon]),
    poseId: null, transition: Core.normalizeTransition()};
  library.timeline.frames = [Core.copy(linked), Core.copy(independent)];
  library.timelineActions[0].timeline.frames = [Core.copy(linked), Core.copy(independent)];
  await fs.writeFile(store.target, JSON.stringify({schemaVersion: 1, revision: 7, library, requests: [], audit: []}));

  const first = await store.load();
  assert.equal(first.revision, 8);
  for (const timeline of [first.library.timeline, first.library.timelineActions[0].timeline]) {
    assert.deepEqual(timeline.frames[0].attachments.filter(item => item.kind === 'weapon'), [newWeapon]);
    assert.deepEqual(timeline.frames[1].attachments.filter(item => item.kind === 'weapon'), [oldWeapon]);
  }
  const disk = JSON.parse(await fs.readFile(store.target, 'utf8'));
  assert.equal(disk.revision, 8);
  assert.deepEqual(disk.library.timelineActions[0].timeline.frames[0].attachments.filter(item => item.kind === 'weapon'), [newWeapon]);
  const files = await fs.readdir(store.historyDirectory);
  assert.equal(files.filter(name => name.startsWith('pose-weapons-v1-')).length, 1);
  assert.equal((await store.load()).revision, 8);
});
