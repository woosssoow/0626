'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');

const {externalizePlanningIcons, loadIconSourceDataUrl, detectImageMime} = require('../planning-icons');
const {storageConfigPath, saveConfiguredPlanningDirectory, resolvePlanningDirectory} = require('../planning-directory');
const Equipment = require('../assets/combat-equipment');

const TINY_PNG_B64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const TINY_PNG_URL = `data:image/png;base64,${TINY_PNG_B64}`;

test('外置图标迁移将内联 dataUrl 写入磁盘并从策划 JSON 剥离，且支持按需回读原图', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-icon-ext-'));
  try {
    const planning = {
      version: 4,
      npcs: [], marks: [], routes: [],
      itemSimulation: {
        schemaVersion: 4,
        items: [{id: 'it_1', name: '青锋剑', iconId: '1001'}],
        icons: [{id: '1001', dataUrl: TINY_PNG_URL, sourceId: 'source_abc', originalName: 'sword.png'}],
        iconSources: [{id: 'source_abc', dataUrl: TINY_PNG_URL, originalName: 'sword.png'}]
      }
    };
    const first = await externalizePlanningIcons(planning, dir, fs);
    assert.equal(first.changed, true);
    assert.equal(first.externalizedIcons, 1);
    assert.equal(first.externalizedSources, 1);
    assert.equal(Object.hasOwn(planning.itemSimulation.icons[0], 'dataUrl'), false);
    assert.equal(Object.hasOwn(planning.itemSimulation.iconSources[0], 'dataUrl'), false);
    assert.equal(planning.itemSimulation.icons[0].fileName, '1001.png');
    assert.equal(planning.itemSimulation.iconSources[0].fileName, 'source_abc.source');
    assert.ok(planning.itemSimulation.iconSources[0].fingerprint);

    // Second pass is idempotent no-op
    const second = await externalizePlanningIcons(planning, dir, fs);
    assert.equal(second.changed, false);

    // Lazy load source restores valid PNG dataUrl
    const loaded = await loadIconSourceDataUrl(dir, {sourceId: 'source_abc', iconId: '1001'}, fs);
    assert.equal(loaded.mime, 'image/png');
    assert.equal(loaded.dataUrl, TINY_PNG_URL);

    // Fallback to icon PNG when sourceId missing
    const fallback = await loadIconSourceDataUrl(dir, {sourceId: 'missing_src', iconId: '1001'}, fs);
    assert.equal(fallback.dataUrl, TINY_PNG_URL);
    assert.equal(detectImageMime(Buffer.from([0xff, 0xd8, 0xff, 0xe0])), 'image/jpeg');
  } finally {
    await fs.rm(dir, {recursive: true, force: true});
  }
});

test('已穿戴装备编辑同步（方案 2A）：固定装备实时更新、随机改固定自动清旧快照、随机装备保留已摇数值并同步战斗参数与段数', () => {
  const randomTemplate = {
    id: 'w_rand',
    name: '流云剑·改',
    slot: 'weapon',
    handType: '单手',
    weaponCategory: '剑',
    equipmentMode: 'random',
    levelReq: 10,
    stats: {'外功攻击': 999},
    combatProfile: {
      weaponType: '剑',
      interval: 1.1,
      range: 2,
      power: 1.25,
      attackSegments: {mode: 'fixed', fixedCount: 3}
    }
  };
  const rolledInstance = {
    id: 'w_rand',
    templateId: 'w_rand',
    name: '旧名字',
    slot: 'weapon',
    equipmentMode: 'random',
    quality: '紫',
    stats: {'外功攻击': 42},
    combatProfile: {weaponType: '剑', interval: 1.8, range: 1, power: 1, attackSegments: {mode: 'fixed', fixedCount: 1}}
  };
  const unitConfig = {
    level: 10,
    nativeStats: {force: 20, qi: 20, bone: 20, dex: 20},
    equipped: {mainWeapon: 'w_rand'},
    equippedInstances: {mainWeapon: rolledInstance}
  };

  // 1) Still random: preserves rolled stats (42), immediately syncs edited combatProfile & attackSegments (3段, 1.1s)
  const resolvedRandom = Equipment.resolveUnitEquippedItems(unitConfig, {items: [randomTemplate], sets: []});
  assert.equal(resolvedRandom.mainWeapon.stats['外功攻击'], 42);
  assert.equal(resolvedRandom.mainWeapon.name, '流云剑·改');
  assert.equal(resolvedRandom.mainWeapon.combatProfile.interval, 1.1);
  assert.equal(resolvedRandom.mainWeapon.combatProfile.attackSegments.fixedCount, 3);

  // 2) Switched random -> fixed: ignores stale equippedInstance and uses edited fixed stats (999)
  const fixedTemplate = {...randomTemplate, equipmentMode: 'fixed'};
  const resolvedFixed = Equipment.resolveUnitEquippedItems(unitConfig, {items: [fixedTemplate], sets: []});
  assert.equal(resolvedFixed.mainWeapon.stats['外功攻击'], 999);
  assert.equal(resolvedFixed.mainWeapon.combatProfile.attackSegments.fixedCount, 3);
});

test('可配置存档目录解析优先级：环境变量 > 本地配置 > 仓库同级目录 > 用户数据目录兜底', async () => {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-dir-resolve-'));
  try {
    const userDataDir = path.join(tmp, 'userData');
    const cfgPath = storageConfigPath(userDataDir);
    const customDir = path.join(tmp, 'repo', 'quest', '策划编辑器存档');
    const envDir = path.join(tmp, 'env-save');

    // 1. UserData fallback when neither config, workspace, nor legacy exists
    const fallback = resolvePlanningDirectory({
      envDir: '', configPath: cfgPath, devRoot: path.join(tmp, 'empty-app'),
      userDataDir, legacyDir: path.join(tmp, 'nonexistent-legacy')
    });
    assert.equal(fallback.source, 'user-data');
    assert.equal(fallback.directory, path.join(userDataDir, '策划编辑器存档'));

    // 2. Config file takes precedence over workspace & fallback
    saveConfiguredPlanningDirectory(cfgPath, customDir);
    const fromCfg = resolvePlanningDirectory({
      envDir: '', configPath: cfgPath, devRoot: path.join(tmp, 'empty-app'),
      userDataDir, legacyDir: path.join(tmp, 'nonexistent-legacy')
    });
    assert.equal(fromCfg.source, 'config');
    assert.equal(fromCfg.directory, path.resolve(customDir));

    // 3. Env var overrides config
    const fromEnv = resolvePlanningDirectory({
      envDir, configPath: cfgPath, devRoot: path.join(tmp, 'empty-app'),
      userDataDir, legacyDir: path.join(tmp, 'nonexistent-legacy')
    });
    assert.equal(fromEnv.source, 'env');
    assert.equal(fromEnv.directory, path.resolve(envDir));
  } finally {
    await fs.rm(tmp, {recursive: true, force: true});
  }
});
