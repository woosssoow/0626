const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M0 0h20v20H0z"/></svg>';

test('武器和特效 SVG 分库存储、去重、改名和删除，旧接口默认武器', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'paperdoll2-asset-kind-'));
  t.after(() => fs.rm(directory, {recursive:true, force:true}));
  const store = new Paperdoll2Storage(directory);
  const weapon = await store.saveAsset({name:'同名素材', svg});
  const effect = await store.saveAsset({kind:'effect', name:'同名素材', svg});
  assert.match(weapon.asset.id, /^asset_[a-f0-9]{64}$/);
  assert.match(effect.asset.id, /^effect_asset_[a-f0-9]{64}$/);
  assert.notEqual(effect.asset.id, weapon.asset.id);
  assert.equal(weapon.asset.kind, 'weapon');
  assert.equal(effect.asset.kind, 'effect');
  assert.equal((await store.saveAsset({kind:'effect', name:'另一个名称', svg})).reused, true);
  assert.equal((await store.listAssets()).length, 1);
  assert.deepEqual((await store.listAssets('all')).map(asset => asset.kind), ['weapon', 'effect']);
  assert.equal((await store.loadAsset(weapon.asset.id)).kind, 'weapon');
  assert.equal((await store.loadAsset(effect.asset.id, 'effect')).kind, 'effect');
  assert.equal(await fs.readFile(path.join(directory, 'assets', weapon.asset.id + '.svg'), 'utf8'), svg);
  assert.equal(await fs.readFile(path.join(directory, 'assets', 'effects', effect.asset.id + '.svg'), 'utf8'), svg);
  assert.equal(JSON.parse(await fs.readFile(path.join(directory, 'assets', 'manifest.json'), 'utf8'))[0].id, weapon.asset.id);
  assert.equal(JSON.parse(await fs.readFile(path.join(directory, 'assets', 'effects', 'manifest.json'), 'utf8'))[0].id, effect.asset.id);

  const renamed = await store.renameAsset({kind:'effect', id:effect.asset.id, name:'剑光'});
  assert.equal(renamed.asset.name, '剑光');
  assert.equal((await store.loadAsset(weapon.asset.id)).name, '同名素材');
  await assert.rejects(() => store.saveAsset({kind:'effect', id:weapon.asset.id, name:'冲突', svg}), /另一类别/);
  await assert.rejects(() => store.loadAsset(weapon.asset.id, 'effect'), /不存在/);
  await store.deleteAsset(effect.asset.id, 'effect');
  assert.deepEqual(await store.listAssets('effect'), []);
  assert.equal((await store.loadAsset(weapon.asset.id)).svg, svg);
});

test('旧库共用 SVG 的特效引用迁入特效库，武器不变且重复读取不再迁移', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'paperdoll2-asset-migrate-'));
  t.after(() => fs.rm(directory, {recursive:true, force:true}));
  const assets = path.join(directory, 'assets');
  await fs.mkdir(assets, {recursive:true});
  await fs.writeFile(path.join(assets, 'shared.svg'), svg);
  await fs.writeFile(path.join(assets, 'manifest.json'), JSON.stringify([{id:'shared', name:'旧长剑', fileName:'shared.svg'}]));

  const weapon = Core.normalizeAttachment({id:'weapon', assetId:'shared', kind:'weapon'});
  const effect = Core.normalizeAttachment({id:'effect', assetId:'shared', kind:'effect'});
  const library = Core.defaultLibrary();
  library.draft.attachments = [weapon, effect];
  library.nodes.push({id:'pose_1', type:'pose', name:'旧姿势', parentId:null, visible:true, snapshot:Core.snapshot(Core.base, Core.defaultVisibility(), [weapon, effect])});
  library.timeline.frames[0].attachments = [weapon, effect];
  library.timelineActions[0].timeline.frames[0].attachments = [weapon, effect];
  Core.validateLibrary(library);
  const original = JSON.stringify({schemaVersion:1, revision:4, library, requests:[], audit:[]});
  const libraryFile = path.join(directory, 'paperdoll2-library.json');
  await fs.writeFile(libraryFile, original);

  const store = new Paperdoll2Storage(directory);
  const migrated = await store.load();
  assert.equal(migrated.revision, 5);
  const snapshots = [migrated.library.draft, migrated.library.nodes[0].snapshot,
    migrated.library.timeline.frames[0], migrated.library.timelineActions[0].timeline.frames[0]];
  const effectId = snapshots[0].attachments.find(item => item.kind === 'effect').assetId;
  assert.match(effectId, /^effect_asset_[a-f0-9]{64}$/);
  for (const snapshot of snapshots) {
    assert.equal(snapshot.attachments.find(item => item.kind === 'weapon').assetId, 'shared');
    assert.equal(snapshot.attachments.find(item => item.kind === 'effect').assetId, effectId);
  }
  assert.equal((await store.loadAsset('shared')).name, '旧长剑');
  assert.equal((await store.loadAsset(effectId, 'effect')).svg, svg);
  assert.equal((await store.listAssets('weapon')).length, 1);
  assert.equal((await store.listAssets('effect')).length, 1);
  const backups = (await fs.readdir(path.join(directory, 'history'))).filter(name => name.startsWith('effect-assets-v1-'));
  assert.equal(backups.length, 1);
  assert.equal(await fs.readFile(path.join(directory, 'history', backups[0]), 'utf8'), original);

  const again = await store.load();
  assert.equal(again.revision, 5);
  assert.equal((await store.listAssets('effect')).length, 1);
  assert.equal((await fs.readdir(path.join(directory, 'history'))).filter(name => name.startsWith('effect-assets-v1-')).length, 1);
});

test('迁移复用特效库同内容素材，并为异内容同名素材避让名称', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'paperdoll2-asset-migrate-edges-'));
  t.after(() => fs.rm(directory, {recursive:true, force:true}));
  const store = new Paperdoll2Storage(directory);
  const otherSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="5"/></svg>';
  const reused = await store.saveAsset({kind:'effect', id:'existing_effect', name:'已有同内容', svg});
  await store.saveAsset({kind:'effect', id:'same_name', name:'同名', svg:otherSvg});
  await store.saveAsset({id:'legacy_1', name:'旧武器', svg});
  await store.saveAsset({id:'legacy_2', name:'同名', svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><rect width="30" height="30"/></svg>'});
  const library = Core.defaultLibrary();
  library.draft.attachments = [
    Core.normalizeAttachment({id:'fx_1', kind:'effect', assetId:'legacy_1'}),
    Core.normalizeAttachment({id:'fx_2', kind:'effect', assetId:'legacy_2'})
  ];
  await fs.writeFile(path.join(directory, 'paperdoll2-library.json'), JSON.stringify({schemaVersion:1, revision:0, library, requests:[], audit:[]}));
  const migrated = await store.load();
  assert.equal(migrated.library.draft.attachments[0].assetId, reused.asset.id);
  const newId = migrated.library.draft.attachments[1].assetId;
  assert.notEqual(newId, 'same_name');
  assert.equal((await store.loadAsset(newId, 'effect')).name, '同名 (2)');
  assert.equal((await store.listAssets('effect')).length, 3);
});
