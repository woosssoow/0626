'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {Paperdoll2Storage, sceneAssetReferenced} = require('../paperdoll2-storage');

const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200"><rect width="400" height="200" fill="#385a40"/></svg>';

test('scene SVG assets have their own durable library and stay out of PRO asset lists', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-scene-assets-'));
  t.after(() => fs.rm(directory, {recursive:true, force:true}));
  const storage = new Paperdoll2Storage(directory);
  const weapon = (await storage.saveAsset({id:'shared_asset', kind:'weapon', name:'武器', svg})).asset;
  const sceneResult = await storage.saveAsset({kind:'scene', name:'山林背景', svg});
  const scene = sceneResult.asset;
  assert.equal(sceneResult.reused, false);
  assert.match(scene.id, /^scene_asset_/);
  assert.deepEqual(scene.viewBox, [0, 0, 400, 200]);
  assert.deepEqual((await storage.listAssets('scene')).map(item => item.id), [scene.id]);
  assert.deepEqual((await storage.listAssets('all')).map(item => item.id), [weapon.id]);
  assert.equal((await fs.readFile(path.join(directory, 'assets', 'scenes', scene.id + '.svg'), 'utf8')), svg);
  assert.equal(JSON.parse(await fs.readFile(path.join(directory, 'assets', 'scenes', 'manifest.json'), 'utf8'))[0].id, scene.id);

  const reopened = new Paperdoll2Storage(directory);
  assert.equal((await reopened.loadAsset(scene.id, 'scene')).svg, svg);
  assert.equal((await reopened.saveAsset({kind:'scene', name:'重复导入', svg})).reused, true);
  assert.equal((await reopened.renameAsset({kind:'scene', id:scene.id, name:'新山林'})).asset.name, '新山林');
  assert.equal((await reopened.loadAsset(scene.id, 'scene')).name, '新山林');
  await assert.rejects(() => reopened.saveAsset({kind:'scene', id:'shared_asset', name:'撞号', svg}), /另一类别/);
  await assert.rejects(() => reopened.saveAsset({kind:'scene', name:'危险场景', svg:'<svg><script>alert(1)</script></svg>'}), /脚本/);
  await reopened.deleteAsset(scene.id, 'scene');
  assert.deepEqual(await reopened.listAssets('scene'), []);
  assert.equal((await reopened.loadAsset(weapon.id, 'weapon')).name, '武器');
});

test('scene asset reference checks use the shared combat scene and all scene groups, not scenario data', () => {
  const planning = {combatSimulation:{
    scene:{
      layers:[{id:'layer_1', assetId:'scene_1'}],
      groups:[
        {id:'scene_group_a', name:'场景A', layers:[{id:'layer_1', assetId:'scene_1'}]},
        {id:'scene_group_b', name:'场景B', layers:[{id:'layer_2', assetId:'scene_in_inactive_group'}]}
      ],
      activeGroupId:'scene_group_a'
    },
    scenarios:[{id:'battle_1', scene:{layers:[{assetId:'scenario_only'}]}}]
  }};
  assert.equal(sceneAssetReferenced(planning, 'scene_1'), true);
  assert.equal(sceneAssetReferenced(planning, 'scene_in_inactive_group'), true);
  assert.equal(sceneAssetReferenced(planning, 'scenario_only'), false);
  assert.equal(sceneAssetReferenced(planning, 'missing'), false);
  assert.equal(sceneAssetReferenced({}, 'scene_1'), false);
});
