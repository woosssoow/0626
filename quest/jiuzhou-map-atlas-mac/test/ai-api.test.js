const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const {atomicWriteFile, readJsonWithFallback, sha256} = require('../planning-storage');
const {API_VERSION, capabilities, schema, requiredScopeForOperation} = require('../ai-api-contract');
const {AUDIT_MAX_ENTRIES, compactAuditEntry, compactAuditEntries, serializeAudit} = require('../ai-audit-storage');

test('v2 AI 协作契约覆盖资源、权限、检查点和批量保证', () => {
  assert.equal(API_VERSION, 2);
  assert.ok(capabilities.resources.includes('items'));
  assert.ok(capabilities.endpoints.includes('POST /v2/operations'));
  assert.ok(capabilities.guarantees.includes('revisionConflict'));
  assert.equal(requiredScopeForOperation('item.bulkUpsert'), 'item.write');
  assert.equal(requiredScopeForOperation('icon.create'), 'item.write');
  assert.equal(requiredScopeForOperation('icon.delete'), 'item.write');
  assert.equal(requiredScopeForOperation('item.reorder'), 'item.write');
  assert.equal(requiredScopeForOperation('setCombatPlaybackSpeed'), 'combat.write');
  assert.equal(requiredScopeForOperation('setCombatPerspective'), null);
  assert.equal(requiredScopeForOperation('upsertNpc'), 'quest.write');
  assert.equal(schema.item.fields.equipmentMode.enum.includes('random'), true);
  assert.equal(schema.resources.instances, 'instance');
  assert.equal(schema.resources.iconSources, 'iconSource');
  assert.ok(capabilities.endpoints.includes('GET /v2/icon-sources'));
  assert.ok(capabilities.resources.includes('paperdoll2Library'));
  assert.ok(capabilities.endpoints.includes('POST /v2/paperdoll2/operations'));
  assert.equal(schema.paperdoll2.scope, 'paperdoll2.write');
});

test('原子写入完成后内容可完整读取并生成稳定摘要', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-ai-storage-'));
  t.after(() => fs.rm(directory, {recursive: true, force: true}));
  const target = path.join(directory, 'planning.json');
  const payload = JSON.stringify({revision: 12, itemSimulation: {items: []}});
  const result = await atomicWriteFile(target, payload);
  assert.equal(result.sha256, sha256(payload));
  const loaded = await readJsonWithFallback(target);
  assert.deepEqual(loaded.parsed, {revision: 12, itemSimulation: {items: []}});
  assert.equal(loaded.recovered, false);
});

test('正式存档损坏时可以从有效备份恢复', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-ai-recovery-'));
  t.after(() => fs.rm(directory, {recursive: true, force: true}));
  const target = path.join(directory, 'planning.json');
  const backup = path.join(directory, 'backup.json');
  await fs.writeFile(target, '{broken', 'utf8');
  await fs.writeFile(backup, JSON.stringify({revision: 7}), 'utf8');
  const loaded = await readJsonWithFallback(target, [backup]);
  assert.equal(loaded.recovered, true);
  assert.equal(loaded.parsed.revision, 7);
});

test('审计记录只保留摘要，不复制完整状态或图片数据', () => {
  const entry = compactAuditEntry({
    requestId: 'req_1',
    revision: 9,
    affectedIds: ['item_1'],
    result: {
      ok: true,
      state: {itemSimulation: {items: [{id: 'item_1'}]}},
      dataUrl: 'data:image/png;base64,' + 'a'.repeat(100000),
      changes: [{type: 'item.update', id: 'item_1'}]
    }
  });
  assert.equal(entry.revision, 9);
  assert.deepEqual(entry.affectedIds, ['item_1']);
  assert.equal(Object.hasOwn(entry.result, 'state'), false);
  assert.equal(Object.hasOwn(entry.result, 'dataUrl'), false);
  assert.deepEqual(entry.result.changes, [{type: 'item.update', id: 'item_1'}]);
  assert.ok(serializeAudit([entry]).length < 5000);
});

test('审计记录最多保留最近 500 条', () => {
  const entries = compactAuditEntries(Array.from({length: AUDIT_MAX_ENTRIES + 3}, (_, index) => ({revision: index})));
  assert.equal(entries.length, AUDIT_MAX_ENTRIES);
  assert.equal(entries[0].revision, 3);
  assert.equal(entries.at(-1).revision, AUDIT_MAX_ENTRIES + 2);
});

test('JSON 回退读取支持结构校验并跳过结构损坏的候选文件', async t => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-ai-schema-recovery-'));
  t.after(() => fs.rm(directory, {recursive: true, force: true}));
  const target = path.join(directory, 'planning.json');
  const backup = path.join(directory, 'backup.json');
  await fs.writeFile(target, JSON.stringify({npcs: 'broken'}), 'utf8');
  await fs.writeFile(backup, JSON.stringify({npcs: [], marks: [], routes: [], revision: 3}), 'utf8');
  const loaded = await readJsonWithFallback(target, [backup], undefined, value => {
    if (!Array.isArray(value.npcs) || !Array.isArray(value.marks) || !Array.isArray(value.routes)) throw new Error('结构不完整');
  });
  assert.equal(loaded.recovered, true);
  assert.equal(loaded.parsed.revision, 3);
});

test('AI 协作文档声明物品批量、检查点和恢复接口', async () => {
  const docs = await fs.readFile(path.join(__dirname, '..', 'AI_COLLABORATION.md'), 'utf8');
  for (const phrase of ['/v2/capabilities', '/v2/operations', '/v2/checkpoints', 'item.bulkUpsert', 'item.reorder', 'icon.create', 'expectedRevision', 'sourceId']) assert.match(docs, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});

test('AI 协作中心资源随应用页面打包并提供会话控制入口', async () => {
  const html = await fs.readFile(path.join(__dirname, '..', 'assets', 'jiuzhou-map-atlas.html'), 'utf8');
  const css = await fs.readFile(path.join(__dirname, '..', 'assets', 'ai-collaboration.css'), 'utf8');
  const script = await fs.readFile(path.join(__dirname, '..', 'assets', 'ai-collaboration.js'), 'utf8');
  assert.match(html, /id="ai-collaboration-button"/);
  assert.match(html, /ai-collaboration\.js/);
  assert.match(css, /ai-collaboration-button/);
  assert.match(script, /rotateAiToken/);
  assert.match(script, /enableAiLan/);
  assert.match(html, /id="ai-work-document"/);
  assert.match(html, /id="ai-work-document-dialog"/);
  assert.match(html, /payload\.type==='setCombatPlaybackSpeed'/);
  assert.doesNotMatch(html, /payload\.type==='setCombatPerspective'/);
  assert.match(script, /getAiWorkDocument/);
  assert.match(script, /copy-work-document/);
  const packageJson = JSON.parse(await fs.readFile(path.join(__dirname, '..', 'package.json'), 'utf8'));
  assert.ok(packageJson.build.files.includes('AI_WORK_CONTEXT.md'));
});
