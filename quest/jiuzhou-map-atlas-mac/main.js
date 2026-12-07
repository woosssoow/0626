const {app, BrowserWindow, ipcMain, dialog, shell, clipboard, screen} = require('electron');
const fs = require('fs/promises');
const fsSync = require('fs');
const path = require('path');
const {pathToFileURL} = require('url');
const os = require('os');
const http = require('http');
const crypto = require('crypto');
const {writeAutomaticBackup, listAutomaticBackups, AUTO_BACKUP_PATTERN, AUTO_BACKUP_LIMIT, DAILY_AUTO_BACKUP_LIMIT} = require('./planning-backup');
const {storageConfigPath, saveConfiguredPlanningDirectory, resolvePlanningDirectory} = require('./planning-directory');
const {atomicWriteFile, readJsonWithFallback, sha256} = require('./planning-storage');
const {decodeIconDataUrl, externalizePlanningIcons, loadIconSourceDataUrl} = require('./planning-icons');
const {API_VERSION, SCOPES, capabilities, schema, requiredScopeForOperation} = require('./ai-api-contract');
const {compactAuditResult, compactAuditEntries, serializeAudit} = require('./ai-audit-storage');
const {Paperdoll2Storage, sceneAssetReferenced} = require('./paperdoll2-storage');

let activePlanningDirState = null;
let paperdoll2StorageInstance = null;
let paperdoll2StorageDir = '';

function currentStorageConfigPath() {
  try { return storageConfigPath(app.getPath('userData')); }
  catch (_) { return ''; }
}

function resolveActivePlanningDir(forceRefresh = false) {
  if (!activePlanningDirState || forceRefresh) {
    let userDataDir = '';
    try { userDataDir = app.getPath('userData'); } catch (_) {}
    activePlanningDirState = resolvePlanningDirectory({
      envDir: process.env.MUD_PLANNING_DIR,
      configPath: currentStorageConfigPath(),
      devRoot: app.isPackaged ? '' : __dirname,
      userDataDir
    });
  }
  return activePlanningDirState;
}

const planningDirectory = () => resolveActivePlanningDir().directory;
const planningDirectorySource = () => resolveActivePlanningDir().source;
const planningPath = () => path.join(planningDirectory(), 'jiuzhou-planning.json');
const iconDirectory = () => path.join(planningDirectory(), 'icons');
const iconBaseUrl = () => pathToFileURL(iconDirectory()).href.replace(/\/+$/, '');
const paperdoll2Directory = () => path.join(planningDirectory(), 'paperdoll2');
function getPaperdoll2Storage() {
  const dir = paperdoll2Directory();
  if (!paperdoll2StorageInstance || paperdoll2StorageDir !== dir) {
    paperdoll2StorageInstance = new Paperdoll2Storage(dir);
    paperdoll2StorageDir = dir;
  }
  return paperdoll2StorageInstance;
}
const legacyPlanningPath = () => path.join(app.getPath('appData'), 'jiuzhou-map-atlas', 'jiuzhou-planning.json');
let mainWindow = null;
let aiServer = null;
let aiAccess = null;
let aiAudit = [];
const aiResults = new Map();
const aiJobs = new Map();
let aiLanTimer = null;

function validatePlanningDocument(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('策划存档必须是 JSON 对象');
  for (const key of ['npcs', 'marks', 'routes']) if (!Array.isArray(value[key])) throw new Error(`策划存档缺少 ${key} 数组`);
  const simulation = value.itemSimulation;
  if (simulation !== undefined) {
    if (!simulation || typeof simulation !== 'object' || !Array.isArray(simulation.items)) throw new Error('物品模拟数据格式不完整');
    const ids = new Set();
    for (const item of simulation.items) {
      if (!item || typeof item !== 'object' || !String(item.id || '').trim()) throw new Error('装备缺少有效 ID');
      if (ids.has(String(item.id))) throw new Error(`装备 ID 重复：${item.id}`);
      ids.add(String(item.id));
    }
    const iconEntries = Array.isArray(simulation.icons) ? simulation.icons : [];
    const iconIds = new Set(iconEntries.map(icon => String(icon?.id || '')));
    const sourceIds = new Set((Array.isArray(simulation.iconSources) ? simulation.iconSources : []).map(source => String(source?.id || '')));
    for (const icon of iconEntries) if (icon?.sourceId && !sourceIds.has(String(icon.sourceId))) throw new Error(`图标引用了不存在的原图：${icon.id}`);
    for (const item of simulation.items) if (item.iconId && !iconIds.has(String(item.iconId))) throw new Error(`装备引用了不存在的图标：${item.id}`);
    const setEntries = Array.isArray(simulation.sets) ? simulation.sets : [];
    const setIds = new Set(setEntries.map(set => String(set?.id || '')));
    for (const item of simulation.items) if (item.setId && !setIds.has(String(item.setId))) throw new Error(`装备引用了不存在的套装：${item.id}`);
    const itemIds = new Set(ids);
    for (const set of setEntries) for (const itemId of (Array.isArray(set?.itemIds) ? set.itemIds : [])) if (!itemIds.has(String(itemId))) throw new Error(`套装引用了不存在的装备：${set.id}`);
    const instances = simulation.instances && typeof simulation.instances === 'object' ? simulation.instances : {};
    for (const [instanceId, instance] of Object.entries(instances)) if (instance?.templateId && !itemIds.has(String(instance.templateId))) throw new Error(`装备实例引用了不存在的模板：${instanceId}`);
    const equipped = simulation.equipped && typeof simulation.equipped === 'object' ? simulation.equipped : {};
    for (const [slot, itemId] of Object.entries(equipped)) if (itemId && !itemIds.has(String(itemId))) throw new Error(`装备槽 ${slot} 引用了不存在的装备`);
  }
  return true;
}

async function writePlanning(payload) {
  const target = planningPath();
  const backupDir = planningDirectory();
  let normalizedPayload = String(payload || '');
  let parsed;
  try {
    parsed = JSON.parse(normalizedPayload);
    validatePlanningDocument(parsed);
  } catch (error) { throw new Error(`拒绝保存无效策划 JSON：${error.message}`); }
  const ext = await externalizePlanningIcons(parsed, iconDirectory(), fs);
  if (ext.changed) normalizedPayload = JSON.stringify(parsed, null, 2);
  await fs.mkdir(backupDir, {recursive: true});
  const backupPath = await writeAutomaticBackup(backupDir, normalizedPayload);
  const result = await atomicWriteFile(target, normalizedPayload);
  return {fileName: path.basename(target), location: '应用专用策划存档', sha256: result.sha256, backupFile: path.basename(backupPath)};
}

async function assertSceneAssetUnreferenced(assetId) {
  let content;
  try { content = await fs.readFile(planningPath(), 'utf8'); }
  catch (error) {
    if (error.code === 'ENOENT') return;
    throw new Error('无法检查场景素材引用：' + error.message);
  }
  let planning;
  try { planning = JSON.parse(content); }
  catch (error) { throw new Error('策划存档无法解析，暂不能删除场景素材：' + error.message); }
  if (sceneAssetReferenced(planning, assetId)) {
    throw new Error('场景素材正在被图层使用，请先删除引用它的图层');
  }
}

function paperdollAssetKind(kind, allowAll = false) {
  if (kind === undefined || kind === null || kind === '') return 'weapon';
  if (kind === 'weapon' || kind === 'effect' || kind === 'timeline_effect' || (allowAll && kind === 'all')) return kind;
  throw new Error('纸娃娃系统 PRO 素材类别无效');
}

async function migratePaperdoll2Storage() {
  const targetDirectory = paperdoll2Directory();
  const target = getPaperdoll2Storage().target;
  const legacyTargets = [path.join(targetDirectory, 'stick-figure-library.json')];
  await fs.mkdir(targetDirectory, {recursive: true});
  try { await fs.access(target); }
  catch (_) {
    for (const legacyTarget of legacyTargets) {
      try {
        const payload = await fs.readFile(legacyTarget, 'utf8');
        JSON.parse(payload);
        await fs.rename(legacyTarget, target);
        break;
      } catch (error) {
        if (error.code === 'ENOENT') continue;
        break;
      }
    }
  }
  const history = getPaperdoll2Storage().historyDirectory;
  try { await fs.access(history); }
  catch (_) {
    for (const legacyHistory of [path.join(targetDirectory, 'stick-figure-history')]) {
      try { await fs.rename(legacyHistory, history); break; }
      catch (error) { if (error.code === 'ENOENT') continue; break; }
    }
  }
}

async function migratePlanningStorage() {
  await fs.mkdir(planningDirectory(), {recursive: true});
  await fs.mkdir(iconDirectory(), {recursive: true});
  try { await fs.access(planningPath()); return; }
  catch (_) {}
  try { await fs.copyFile(legacyPlanningPath(), planningPath()); }
  catch (_) {}
}

function decodeDataUrl(value) {
  const match = /^data:([^;,]+);base64,(.+)$/s.exec(String(value || ''));
  if (!match) throw new Error('图标数据格式无效');
  if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(match[1])) throw new Error('图标只支持 PNG、JPEG、WebP 或 GIF');
  const buffer = Buffer.from(match[2], 'base64');
  if (!buffer.length || buffer.length > 25 * 1024 * 1024) throw new Error('图标文件必须大于 0 且不超过 25 MB');
  return {mime: match[1], buffer};
}

function safeIconId(value) {
  const iconId = String(value || '');
  if (!/^\d+$/.test(iconId)) throw new Error('图标编号无效');
  return iconId;
}

function safeIconSourceId(value) {
  const sourceId = String(value || '');
  if (!/^[A-Za-z0-9_-]+$/.test(sourceId)) throw new Error('图标原图编号无效');
  return sourceId;
}

async function saveIconAsset(payload = {}) {
  const iconId = safeIconId(payload.id);
  const directory = iconDirectory();
  await fs.mkdir(directory, {recursive: true});
  const processed = decodeIconDataUrl(payload.dataUrl);
  await fs.writeFile(path.join(directory, `${iconId}.png`), processed.buffer);
  let sourceFileName = '';
  if (payload.sourceDataUrl && payload.sourceId) {
    const sourceId = safeIconSourceId(payload.sourceId);
    const sourceDirectory = path.join(directory, 'sources');
    await fs.mkdir(sourceDirectory, {recursive: true});
    const source = decodeIconDataUrl(payload.sourceDataUrl);
    sourceFileName = `${sourceId}.source`;
    await fs.writeFile(path.join(sourceDirectory, sourceFileName), source.buffer);
  } else if (payload.sourceId) {
    sourceFileName = `${safeIconSourceId(payload.sourceId)}.source`;
  }
  // Remove the pre-deduplication per-icon source file after the shared source
  // has been persisted. The original image is now kept under icons/sources/.
  await fs.rm(path.join(directory, `${iconId}.source`), {force: true});
  return {id: iconId, fileName: `${iconId}.png`, sourceFileName, url: `${iconBaseUrl()}/${iconId}.png`, directory};
}

async function deleteIconAsset(value) {
  const iconId = safeIconId(value);
  const directory = iconDirectory();
  await Promise.all([
    fs.rm(path.join(directory, `${iconId}.png`), {force: true}),
    fs.rm(path.join(directory, `${iconId}.source`), {force: true})
  ]);
  return {id: iconId};
}

async function deleteIconSourceAsset(value) {
  const sourceId = safeIconSourceId(value);
  const sourceDirectory = path.join(iconDirectory(), 'sources');
  await Promise.all([
    fs.rm(path.join(sourceDirectory, `${sourceId}.source`), {force: true}),
    fs.rm(path.join(sourceDirectory, `${sourceId}.png`), {force: true})
  ]);
  return {id: sourceId};
}

const auditPath = () => path.join(planningDirectory(), 'ai-audit.json');
const checkpointDirectory = () => path.join(planningDirectory(), 'checkpoints');
const checkpointIndexPath = () => path.join(checkpointDirectory(), 'index.json');

async function loadAiAudit() {
  try {
    const {payload, parsed} = await readJsonWithFallback(auditPath(), [], fs);
    aiAudit = compactAuditEntries(parsed);
    const compactedPayload = serializeAudit(aiAudit);
    // Also migrate a legacy audit file automatically when an older release is
    // opened again. The atomic replacement keeps a crash from leaving a half
    // written audit file.
    if (payload !== compactedPayload) await atomicWriteFile(auditPath(), compactedPayload);
  } catch (_) { aiAudit = []; }
}

async function appendAiAudit(entry) {
  aiAudit = compactAuditEntries([...aiAudit, {...entry, recordedAt: new Date().toISOString()}]);
  await atomicWriteFile(auditPath(), serializeAudit(aiAudit));
}

async function readCheckpointIndex() {
  try {
    const {parsed} = await readJsonWithFallback(checkpointIndexPath(), [], fs);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) { return []; }
}

async function writeCheckpointIndex(entries) {
  await fs.mkdir(checkpointDirectory(), {recursive: true});
  await atomicWriteFile(checkpointIndexPath(), JSON.stringify(entries, null, 2));
}

async function createCheckpoint(name = '', reason = 'ai-operation') {
  const state = await rendererCall('getState');
  const planning = state?.planning;
  if (!planning || typeof planning !== 'object') throw new Error('当前策划数据不可创建检查点');
  const id = `checkpoint_${Date.now().toString(36)}_${crypto.randomBytes(4).toString('hex')}`;
  const payload = JSON.stringify({formatVersion: 1, id, name: String(name || ''), reason, createdAt: new Date().toISOString(), planning}, null, 2);
  await fs.mkdir(checkpointDirectory(), {recursive: true});
  const file = path.join(checkpointDirectory(), `${id}.json`);
  const result = await atomicWriteFile(file, payload);
  const entries = await readCheckpointIndex();
  entries.push({id, name: String(name || ''), reason, createdAt: new Date().toISOString(), revision: Number(planning.revision) || 0, file: path.basename(file), sha256: result.sha256});
  await writeCheckpointIndex(entries);
  return {id, name: String(name || ''), reason, revision: Number(planning.revision) || 0, sha256: result.sha256};
}

async function listCheckpoints() {
  const entries = await readCheckpointIndex();
  const result = [];
  for (const entry of entries) {
    try { await fs.access(path.join(checkpointDirectory(), entry.file)); result.push(entry); }
    catch (_) {}
  }
  return result;
}

async function restoreCheckpoint(id, expectedRevision) {
  const entries = await readCheckpointIndex();
  const entry = entries.find(item => item.id === String(id || ''));
  if (!entry) throw new Error('检查点不存在');
  const {parsed} = await readJsonWithFallback(path.join(checkpointDirectory(), entry.file), [], fs);
  if (!parsed?.planning) throw new Error('检查点内容无效');
  const current = await rendererCall('getState');
  if (expectedRevision !== undefined && Number(expectedRevision) !== Number(current?.planning?.revision || 0)) {
    const error = new Error(`版本冲突：当前版本为 ${current?.planning?.revision || 0}`);
    error.code = 'REVISION_CONFLICT';
    throw error;
  }
  const before = await createCheckpoint('恢复前自动备份', 'before-restore');
  const restored = await rendererCall('restorePlanning', {planning: parsed.planning, expectedRevision: Number(current?.planning?.revision || 0)});
  await appendAiAudit({type: 'restore', checkpointId: entry.id, beforeCheckpointId: before.id, revision: restored?.planning?.revision || restored?.revision || 0});
  return {ok: true, restoredCheckpointId: entry.id, beforeCheckpointId: before.id, state: restored};
}

function json(response, status, body) {
  response.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length > 50 * 1024 * 1024) throw new Error('请求体过大');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

async function rendererCall(method, argument) {
  if (!mainWindow || mainWindow.isDestroyed()) throw new Error('MUD 策划工具尚未准备就绪');
  const call = argument === undefined
    ? `window.__mudAiBridge.${method}()`
    : `window.__mudAiBridge.${method}(${JSON.stringify(argument)})`;
  return mainWindow.webContents.executeJavaScript(call, true);
}

function requiredScopesForRequest(body) {
  return [...new Set((body?.operations || []).map(operation => requiredScopeForOperation(operation?.type)).filter(Boolean))];
}

function checkScopes(body, scopes) {
  const available = new Set(scopes || []);
  for (const scope of requiredScopesForRequest(body)) {
    if (!available.has(scope) && !available.has('admin')) {
      const error = new Error(`当前 AI 会话没有 ${scope} 权限`);
      error.code = 'FORBIDDEN';
      throw error;
    }
  }
}

function checkSessionScope(scope) {
  const available = new Set(aiAccess?.scopes || SCOPES);
  if (!available.has(scope) && !available.has('admin')) {
    const error = new Error(`当前 AI 会话没有 ${scope} 权限`);
    error.code = 'FORBIDDEN';
    throw error;
  }
}

async function executeV2Operations(body) {
  if (!body || !Array.isArray(body.operations) || !body.operations.length) throw new Error('operations 必须是非空数组');
  const requestId = String(body.requestId || body.operationId || `req_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`);
  const existing = aiResults.get(requestId) || aiAudit.find(entry => entry.requestId === requestId)?.result;
  if (existing) return {...existing, idempotent: true};
  checkScopes(body, aiAccess?.scopes || SCOPES);
  const current = await rendererCall('getState');
  const currentRevision = Number(current?.planning?.revision || 0);
  if (body.expectedRevision !== undefined && Number(body.expectedRevision) !== currentRevision) {
    const error = new Error(`版本冲突：当前版本为 ${currentRevision}，请求版本为 ${body.expectedRevision}`);
    error.code = 'REVISION_CONFLICT';
    error.currentRevision = currentRevision;
    throw error;
  }
  const mutating = body.operations.some(operation => requiredScopeForOperation(operation?.type) && operation.type !== 'setView');
  const checkpoint = !body.dryRun && mutating ? await createCheckpoint(String(body.checkpointName || ''), 'before-ai-operation') : null;
  const result = await rendererCall('applyOperations', {...body, requestId});
  const response = {
    ok: true,
    requestId,
    operationId: body.operationId || requestId,
    dryRun: Boolean(body.dryRun),
    atomic: body.atomic !== false,
    revision: Number(result?.revision ?? result?.planning?.revision ?? currentRevision),
    changes: result?.changes || [],
    warnings: result?.warnings || [],
    errors: result?.errors || [],
    affectedIds: result?.affectedIds || [],
    checkpointId: checkpoint?.id || null,
    undoToken: checkpoint ? `undo_${checkpoint.id}` : null,
    state: result?.state || result
  };
  // Keep the full response for this request, but only retain a compact result
  // in memory and on disk so audit history never duplicates the full planning
  // document or icon payloads.
  const auditResult = compactAuditResult(response);
  aiResults.set(requestId, auditResult);
  await appendAiAudit({
    requestId,
    operationId: response.operationId,
    dryRun: response.dryRun,
    atomic: response.atomic,
    revision: response.revision,
    checkpointId: response.checkpointId,
    affectedIds: response.affectedIds,
    operationCount: body.operations.length,
    operationTypes: [...new Set(body.operations.map(operation => String(operation?.type || '')).filter(Boolean))],
    changes: response.changes,
    warnings: response.warnings,
    errors: response.errors,
    result: auditResult
  });
  return response;
}

async function stopAiCollaboration(removeAccessFile = false) {
  if (aiLanTimer) { clearTimeout(aiLanTimer); aiLanTimer = null; }
  if (aiServer) {
    await new Promise(resolve => {
      try { aiServer.close(() => resolve()); }
      catch (_) { resolve(); }
    });
    aiServer = null;
  }
  if (removeAccessFile) {
    try { await fs.rm(path.join(app.getPath('userData'), 'ai-collaboration.json'), {force: true}); }
    catch (_) {}
  }
  aiAccess = null;
}

function aiConnectionStatus() {
  const addresses = Object.values(os.networkInterfaces()).flatMap(list => (list || []).filter(item => item.family === 'IPv4' && !item.internal).map(item => item.address));
  return {
    enabled: Boolean(aiServer && aiAccess),
    protocolVersion: API_VERSION,
    host: aiAccess?.host || '127.0.0.1',
    addresses,
    port: aiAccess?.port || null,
    lanEnabled: Boolean(aiAccess?.lanEnabled),
    lanExpiresAt: aiAccess?.lanExpiresAt || null,
    tokenMasked: aiAccess?.token ? `${aiAccess.token.slice(0, 6)}…${aiAccess.token.slice(-4)}` : '',
    scopes: aiAccess?.scopes || [],
    documentation: 'AI_COLLABORATION.md', workDocument: 'AI_WORK_CONTEXT.md'
  };
}

async function startAiCollaboration(options = {}) {
  await loadAiAudit();
  const listenHost = options.listenHost || '127.0.0.1';
  const lanEnabled = listenHost !== '127.0.0.1';
  const lanExpiresAt = lanEnabled ? Date.now() + Math.max(60_000, Number(options.ttlMs) || 15 * 60_000) : null;
  aiAccess = {token: crypto.randomBytes(32).toString('hex'), port: 0, scopes: [...SCOPES], host: lanEnabled ? '0.0.0.0' : '127.0.0.1', listenHost, lanEnabled, lanExpiresAt};
  aiServer = http.createServer(async (request, response) => {
    try {
      if (request.headers.authorization !== `Bearer ${aiAccess.token}`) return json(response, 401, {error: '未授权'});
      const url = new URL(request.url, 'http://127.0.0.1');
      if (request.method === 'GET' && url.pathname === '/v1/health') return json(response, 200, {ok: true, mode: 'enabled', protocolVersion: 1});
      if (request.method === 'GET' && url.pathname === '/v1/state') return json(response, 200, await rendererCall('getState'));
      if (request.method === 'POST' && url.pathname === '/v1/operations') {
        const body = await readJson(request);
        return json(response, 200, await rendererCall('applyOperations', body.operations));
      }
      if (request.method === 'POST' && url.pathname === '/v1/backup') return json(response, 200, await rendererCall('backupNow'));
      if (request.method === 'GET' && url.pathname === '/v2/health') return json(response, 200, {ok: true, mode: 'enabled', protocolVersion: API_VERSION, scopes: aiAccess.scopes, host: aiAccess.host, listenHost: aiAccess.listenHost, port: aiAccess.port, lanEnabled: aiAccess.lanEnabled, lanExpiresAt: aiAccess.lanExpiresAt});
      if (request.method === 'GET' && url.pathname === '/v2/capabilities') return json(response, 200, capabilities);
      if (request.method === 'GET' && url.pathname === '/v2/schema') return json(response, 200, schema);
      if (request.method === 'GET' && ['/v2/paperdoll2', '/v2/state/paperdoll2Library'].includes(url.pathname)) {
        checkSessionScope('read'); return json(response, 200, await getPaperdoll2Storage().load());
      }
      if (request.method === 'GET' && url.pathname === '/v2/paperdoll2/audit') {
        checkSessionScope('read'); const value = await getPaperdoll2Storage().read();
        return json(response, 200, {revision: value.revision, entries: (value.audit || []).slice(-100)});
      }
      if (request.method === 'POST' && url.pathname === '/v2/paperdoll2/operations') {
        checkSessionScope('paperdoll2.write');
        const body = await readJson(request);
        const result = await getPaperdoll2Storage().execute({...body, source: 'ai'});
        if (!body.dryRun) broadcastPaperdoll2Changed(result.revision);
        return json(response, 200, result);
      }
      if (request.method === 'GET' && url.pathname === '/v2/items/schema') return json(response, 200, schema.item);
      if (request.method === 'GET' && url.pathname === '/v2/items') {
        const query={};
        for (const [key,value] of url.searchParams.entries()) query[key]=['quality','slot','equipmentMode','weaponCategory'].includes(key)?value.split(',').filter(Boolean):value;
        if (query.summary === 'false') query.summary=false;
        return json(response, 200, await rendererCall('queryItems', query));
      }
      if (request.method === 'GET' && url.pathname === '/v2/instances') return json(response, 200, await rendererCall('getResourceState','instances'));
      if (request.method === 'GET' && url.pathname.startsWith('/v2/instances/')) {
        const id=decodeURIComponent(url.pathname.slice('/v2/instances/'.length));
        const state=await rendererCall('getResourceState','instances');
        const instance=state.data?.[id];
        return instance ? json(response, 200, {revision:state.revision,instance}) : json(response, 404, {ok:false,code:'NOT_FOUND',error:'装备实例不存在'});
      }
      if (request.method === 'GET' && url.pathname.startsWith('/v2/items/')) {
        const id=decodeURIComponent(url.pathname.slice('/v2/items/'.length));
        const state=await rendererCall('getResourceState','items');
        const item=(state.data||[]).find(candidate=>String(candidate.id)===id);
        return item ? json(response, 200, {revision:state.revision,item}) : json(response, 404, {ok:false,code:'NOT_FOUND',error:'装备不存在'});
      }
      if (request.method === 'GET' && url.pathname === '/v2/sets') return json(response, 200, await rendererCall('getResourceState','sets'));
      if (request.method === 'GET' && url.pathname.startsWith('/v2/sets/')) {
        const id=decodeURIComponent(url.pathname.slice('/v2/sets/'.length));
        const state=await rendererCall('getResourceState','sets');
        const set=(state.data||[]).find(candidate=>String(candidate.id)===id);
        return set ? json(response, 200, {revision:state.revision,set}) : json(response, 404, {ok:false,code:'NOT_FOUND',error:'套装不存在'});
      }
      if (request.method === 'GET' && url.pathname === '/v2/icons') return json(response, 200, await rendererCall('getResourceState','icons'));
      if (request.method === 'GET' && url.pathname === '/v2/icon-sources') return json(response, 200, await rendererCall('getResourceState','iconSources'));
      if (request.method === 'GET' && url.pathname.startsWith('/v2/icons/')) {
        const id=decodeURIComponent(url.pathname.slice('/v2/icons/'.length));
        const state=await rendererCall('getResourceState','icons');
        const icon=(state.data||[]).find(candidate=>String(candidate.id)===id);
        return icon ? json(response, 200, {revision:state.revision,icon}) : json(response, 404, {ok:false,code:'NOT_FOUND',error:'图标不存在'});
      }
      if (request.method === 'GET' && url.pathname === '/v2/character') return json(response, 200, await rendererCall('getResourceState','character'));
      if (request.method === 'GET' && url.pathname === '/v2/state') return json(response, 200, await rendererCall('getState'));
      if (request.method === 'GET' && url.pathname.startsWith('/v2/state/')) {
        const resource = decodeURIComponent(url.pathname.slice('/v2/state/'.length));
        return json(response, 200, await rendererCall('getResourceState', resource));
      }
      if (request.method === 'GET' && url.pathname === '/v2/audit') {
        checkSessionScope('backup.restore');
        const limit=Math.min(200,Math.max(1,Number(url.searchParams.get('limit'))||100));
        const offset=Math.max(0,Number(url.searchParams.get('offset'))||0);
        const type=url.searchParams.get('type')||'';
        const requestId=url.searchParams.get('requestId')||'';
        const filtered=aiAudit.filter(entry=>(!type||entry.type===type)&&(!requestId||entry.requestId===requestId));
        return json(response, 200, {entries:filtered.slice(Math.max(0,filtered.length-offset-limit),filtered.length-offset||undefined),total:filtered.length,limit,offset});
      }
      if (request.method === 'POST' && url.pathname === '/v2/operations') {
        const body = await readJson(request);
        return json(response, 200, await executeV2Operations(body));
      }
      if (request.method === 'POST' && url.pathname === '/v2/jobs') {
        const body = await readJson(request);
        const id = `job_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`;
        const total=Array.isArray(body.operations)?body.operations.length:0;
        const job = {id, status: 'queued', cancelRequested: false, createdAt: new Date().toISOString(), progress: {processed: 0, total, percent: total ? 0 : 100}, result: null, error: null};
        aiJobs.set(id, job);
        Promise.resolve().then(async()=>{
          if (job.cancelRequested) { job.status='cancelled'; job.finishedAt=new Date().toISOString(); return; }
          job.status='running'; job.startedAt=new Date().toISOString();
          try { if (job.cancelRequested) { job.status='cancelled'; return; } job.result=await executeV2Operations(body);job.progress={processed:total,total,percent:100};job.status='completed'; }
          catch (error) { job.error={code:error.code||'OPERATION_FAILED',message:error.message};job.progress={processed:0,total,percent:0};job.status='failed'; }
          job.finishedAt=new Date().toISOString();
        });
        return json(response, 202, job);
      }
      if (request.method === 'POST' && /^\/v2\/jobs\/[^/]+\/cancel$/.test(url.pathname)) {
        const id=decodeURIComponent(url.pathname.slice('/v2/jobs/'.length,-'/cancel'.length));
        const job=aiJobs.get(id); if (!job) return json(response,404,{ok:false,code:'NOT_FOUND',error:'任务不存在'});
        if (job.status==='queued'||job.status==='running') { job.cancelRequested=true; if (job.status==='queued') { job.status='cancelled'; job.finishedAt=new Date().toISOString(); } }
        return json(response,200,job);
      }
      if (request.method === 'GET' && url.pathname.startsWith('/v2/jobs/')) {
        const job=aiJobs.get(decodeURIComponent(url.pathname.slice('/v2/jobs/'.length)));
        return job ? json(response, 200, job) : json(response, 404, {error: '任务不存在'});
      }
      if (request.method === 'POST' && url.pathname === '/v2/checkpoints') {
        checkSessionScope('backup.restore');
        const body=await readJson(request);
        return json(response, 201, await createCheckpoint(body.name, body.reason || 'manual'));
      }
      if (request.method === 'GET' && url.pathname === '/v2/checkpoints') { checkSessionScope('backup.restore'); return json(response, 200, {checkpoints: await listCheckpoints()}); }
      if (request.method === 'DELETE' && /^\/v2\/checkpoints\/[^/]+$/.test(url.pathname)) {
        checkSessionScope('backup.restore');
        const id=decodeURIComponent(url.pathname.slice('/v2/checkpoints/'.length));
        const checkpoints=await listCheckpoints(); const entry=checkpoints.find(item=>item.id===id);
        if (!entry) return json(response,404,{ok:false,code:'NOT_FOUND',error:'检查点不存在'});
        await fs.rm(path.join(checkpointDirectory(),entry.file),{force:true});
        const index=await readCheckpointIndex(); await writeCheckpointIndex(index.filter(item=>item.id!==id));
        return json(response,200,{ok:true,deletedId:id});
      }
      if (request.method === 'POST' && url.pathname === '/v2/restore') {
        checkSessionScope('backup.restore');
        const body=await readJson(request);
        return json(response, 200, await restoreCheckpoint(body.checkpointId, body.expectedRevision));
      }
      return json(response, 404, {error: '接口不存在'});
    } catch (error) {
      const status = error.code === 'FORBIDDEN' ? 403 : error.code === 'REVISION_CONFLICT' ? 409 : error.code === 'PLANNING_RECOVERY_FAILED' ? 500 : 400;
      return json(response, status, {ok: false, code: error.code || 'REQUEST_FAILED', error: error.message || '操作失败', details: error.details});
    }
  });
  await new Promise((resolve, reject) => { aiServer.once('error', reject); aiServer.listen(0, listenHost, resolve); });
  aiAccess.port = aiServer.address().port;
  const accessFile = path.join(app.getPath('userData'), 'ai-collaboration.json');
  await fs.writeFile(accessFile, JSON.stringify({
    enabled: true, host: aiAccess.host, listenHost: aiAccess.listenHost, port: aiAccess.port, token: aiAccess.token,
    lanEnabled: aiAccess.lanEnabled, lanExpiresAt: aiAccess.lanExpiresAt,
    protocolVersion: API_VERSION, scopes: aiAccess.scopes, documentation: 'AI_COLLABORATION.md', workDocument: 'AI_WORK_CONTEXT.md'
  }, null, 2), {mode: 0o600});
  if (lanEnabled) aiLanTimer = setTimeout(() => stopAiCollaboration(true).catch(() => {}), Math.max(60_000, Number(options.ttlMs) || 15 * 60_000));
}

let combatPreviewWindow = null;
let combatPreviewPinned = true;
let combatPreviewLatestSnapshot = null;
let combatPreviewLatestSceneUi = null;
let appQuitting = false;
const COMBAT_PREVIEW_DESIGN_WIDTH = 414;
const COMBAT_PREVIEW_DESIGN_HEIGHT = 1018;

function broadcastPaperdoll2Changed(revision) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('paperdoll2:changed', revision);
  if (combatPreviewWindow && !combatPreviewWindow.isDestroyed()) combatPreviewWindow.webContents.send('paperdoll2:changed', revision);
}

function combatPreviewWindowState() {
  return {
    open: Boolean(combatPreviewWindow && !combatPreviewWindow.isDestroyed() && combatPreviewWindow.isVisible()),
    pinned: combatPreviewPinned
  };
}

function sendCombatPreviewWindowState() {
  const payload = combatPreviewWindowState();
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('combat-preview:window-state', payload);
  if (combatPreviewWindow && !combatPreviewWindow.isDestroyed()) combatPreviewWindow.webContents.send('combat-preview:window-state', payload);
}

function applyCombatPreviewZoom(win) {
  if (!win || win.isDestroyed()) return;
  const [contentWidth, contentHeight] = win.getContentSize();
  const scale = Math.min(1, contentWidth / COMBAT_PREVIEW_DESIGN_WIDTH, contentHeight / COMBAT_PREVIEW_DESIGN_HEIGHT);
  win.webContents.setZoomFactor(Math.max(0.55, Math.min(1, Number(scale.toFixed(3)))));
}

function createCombatPreviewWindow() {
  const anchorBounds = mainWindow && !mainWindow.isDestroyed() ? mainWindow.getBounds() : {x: 120, y: 80, width: 1480, height: 940};
  const workArea = screen.getDisplayMatching(anchorBounds).workArea;
  const scale = Math.min(1, (workArea.height - 24) / COMBAT_PREVIEW_DESIGN_HEIGHT, (workArea.width - 24) / COMBAT_PREVIEW_DESIGN_WIDTH);
  const width = Math.max(320, Math.round(COMBAT_PREVIEW_DESIGN_WIDTH * scale));
  const height = Math.max(580, Math.round(COMBAT_PREVIEW_DESIGN_HEIGHT * scale));
  const preferredX = anchorBounds.x + anchorBounds.width + 12;
  const x = preferredX + width <= workArea.x + workArea.width
    ? preferredX
    : Math.max(workArea.x, workArea.x + workArea.width - width - 16);
  const y = Math.max(workArea.y, Math.min(anchorBounds.y, workArea.y + workArea.height - height));
  combatPreviewWindow = new BrowserWindow({
    x,
    y,
    width,
    height,
    minWidth: 300,
    minHeight: 540,
    useContentSize: true,
    resizable: true,
    show: false,
    alwaysOnTop: combatPreviewPinned,
    backgroundColor: '#0e0e0e',
    title: '手机客户端预览 · 战斗模拟',
    webPreferences: {preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false}
  });
  const previewFile = app.isPackaged
    ? path.join(process.resourcesPath, 'combat-client-preview.html')
    : path.join(__dirname, 'assets', 'combat-client-preview.html');
  combatPreviewWindow.on('resize', () => applyCombatPreviewZoom(combatPreviewWindow));
  combatPreviewWindow.on('close', event => {
    if (appQuitting || !mainWindow || mainWindow.isDestroyed()) return;
    event.preventDefault();
    combatPreviewWindow.hide();
    combatPreviewWindow.webContents.send('combat-preview:visibility', false);
    sendCombatPreviewWindowState();
  });
  combatPreviewWindow.on('closed', () => {
    combatPreviewWindow = null;
    sendCombatPreviewWindowState();
  });
  combatPreviewWindow.webContents.once('did-finish-load', () => {
    if (!combatPreviewWindow || combatPreviewWindow.isDestroyed()) return;
    applyCombatPreviewZoom(combatPreviewWindow);
    if (combatPreviewLatestSnapshot) combatPreviewWindow.webContents.send('combat-preview:sync', combatPreviewLatestSnapshot);
    if (combatPreviewLatestSceneUi) combatPreviewWindow.webContents.send('combat-preview:scene-ui', combatPreviewLatestSceneUi);
    combatPreviewWindow.webContents.send('combat-preview:window-state', combatPreviewWindowState());
    if (combatPreviewPinned) combatPreviewWindow.setAlwaysOnTop(true, 'floating');
    combatPreviewWindow.show();
    combatPreviewWindow.webContents.send('combat-preview:visibility', true);
    sendCombatPreviewWindowState();
  });
  combatPreviewWindow.loadFile(previewFile).catch(console.error);
  return combatPreviewWindow;
}

function openCombatPreviewWindow(snapshot) {
  if (snapshot && typeof snapshot === 'object') combatPreviewLatestSnapshot = snapshot;
  if (!combatPreviewWindow || combatPreviewWindow.isDestroyed()) {
    createCombatPreviewWindow();
    return {open: true, pinned: combatPreviewPinned};
  }
  if (combatPreviewLatestSnapshot && !combatPreviewWindow.webContents.isLoading()) {
    combatPreviewWindow.webContents.send('combat-preview:sync', combatPreviewLatestSnapshot);
  }
  if (combatPreviewLatestSceneUi && !combatPreviewWindow.webContents.isLoading()) {
    combatPreviewWindow.webContents.send('combat-preview:scene-ui', combatPreviewLatestSceneUi);
  }
  combatPreviewWindow.setAlwaysOnTop(combatPreviewPinned, 'floating');
  combatPreviewWindow.show();
  combatPreviewWindow.focus();
  applyCombatPreviewZoom(combatPreviewWindow);
  combatPreviewWindow.webContents.send('combat-preview:visibility', true);
  sendCombatPreviewWindowState();
  return combatPreviewWindowState();
}

function hideCombatPreviewWindow() {
  if (combatPreviewWindow && !combatPreviewWindow.isDestroyed()) {
    combatPreviewWindow.hide();
    combatPreviewWindow.webContents.send('combat-preview:visibility', false);
  }
  sendCombatPreviewWindowState();
  return combatPreviewWindowState();
}

function setCombatPreviewPinned(pinned) {
  combatPreviewPinned = Boolean(pinned);
  if (combatPreviewWindow && !combatPreviewWindow.isDestroyed()) {
    combatPreviewWindow.setAlwaysOnTop(combatPreviewPinned, 'floating');
  }
  sendCombatPreviewWindowState();
  return combatPreviewWindowState();
}

const MAIN_WINDOW_DEFAULT_WIDTH = 1720;
const MAIN_WINDOW_DEFAULT_HEIGHT = 1060;
const MAIN_WINDOW_MIN_WIDTH = 1050;
const MAIN_WINDOW_MIN_HEIGHT = 720;
const mainWindowBoundsPath = () => path.join(app.getPath('userData'), 'main-window-bounds.json');

function resolveMainWindowBounds() {
  const primary = screen.getPrimaryDisplay()?.workArea || {x: 0, y: 0, width: 1920, height: 1080};
  const fallbackWidth = Math.max(MAIN_WINDOW_MIN_WIDTH, Math.min(MAIN_WINDOW_DEFAULT_WIDTH, Math.round(primary.width * 0.94)));
  const fallbackHeight = Math.max(MAIN_WINDOW_MIN_HEIGHT, Math.min(MAIN_WINDOW_DEFAULT_HEIGHT, Math.round(primary.height * 0.94)));
  const fallback = {
    x: Math.round(primary.x + (primary.width - fallbackWidth) / 2),
    y: Math.round(primary.y + (primary.height - fallbackHeight) / 2),
    width: fallbackWidth,
    height: fallbackHeight,
    maximized: false
  };
  try {
    const raw = fsSync.readFileSync(mainWindowBoundsPath(), 'utf8');
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object') return fallback;
    const rawW = Number(saved.width), rawH = Number(saved.height);
    if (!Number.isFinite(rawW) || !Number.isFinite(rawH) || rawW < MAIN_WINDOW_MIN_WIDTH || rawH < MAIN_WINDOW_MIN_HEIGHT) return fallback;
    const rawX = Number(saved.x), rawY = Number(saved.y);
    const probe = {
      x: Number.isFinite(rawX) ? Math.round(rawX) : fallback.x,
      y: Number.isFinite(rawY) ? Math.round(rawY) : fallback.y,
      width: Math.round(rawW),
      height: Math.round(rawH)
    };
    const area = screen.getDisplayMatching(probe)?.workArea || primary;
    const width = Math.max(MAIN_WINDOW_MIN_WIDTH, Math.min(probe.width, area.width));
    const height = Math.max(MAIN_WINDOW_MIN_HEIGHT, Math.min(probe.height, area.height));
    const x = Math.max(area.x, Math.min(probe.x, area.x + area.width - width));
    const y = Math.max(area.y, Math.min(probe.y, area.y + area.height - height));
    return {x, y, width, height, maximized: saved.maximized === true};
  } catch (_) {
    return fallback;
  }
}

function saveMainWindowBounds(win) {
  if (!win || win.isDestroyed()) return;
  try {
    const maximized = win.isMaximized();
    const bounds = maximized && typeof win.getNormalBounds === 'function' ? win.getNormalBounds() : win.getBounds();
    if (!bounds || !Number.isFinite(bounds.width) || !Number.isFinite(bounds.height)) return;
    fsSync.mkdirSync(path.dirname(mainWindowBoundsPath()), {recursive: true});
    fsSync.writeFileSync(mainWindowBoundsPath(), JSON.stringify({
      x: Math.round(bounds.x),
      y: Math.round(bounds.y),
      width: Math.round(bounds.width),
      height: Math.round(bounds.height),
      maximized
    }, null, 2), 'utf8');
  } catch (_) {}
}

function createWindow() {
  const initial = resolveMainWindowBounds();
  mainWindow = new BrowserWindow({
    x: initial.x,
    y: initial.y,
    width: initial.width,
    height: initial.height,
    minWidth: MAIN_WINDOW_MIN_WIDTH,
    minHeight: MAIN_WINDOW_MIN_HEIGHT,
    title: 'MUD 策划工具',
    webPreferences: {preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false}
  });
  if (initial.maximized) mainWindow.maximize();
  let saveBoundsTimer = null;
  const scheduleBoundsSave = () => {
    if (saveBoundsTimer) clearTimeout(saveBoundsTimer);
    saveBoundsTimer = setTimeout(() => { saveBoundsTimer = null; saveMainWindowBounds(mainWindow); }, 300);
  };
  mainWindow.on('resize', scheduleBoundsSave);
  mainWindow.on('move', scheduleBoundsSave);
  mainWindow.on('close', () => {
    if (saveBoundsTimer) { clearTimeout(saveBoundsTimer); saveBoundsTimer = null; }
    saveMainWindowBounds(mainWindow);
  });
  mainWindow.on('closed', () => {
    if (combatPreviewWindow && !combatPreviewWindow.isDestroyed()) combatPreviewWindow.destroy();
    combatPreviewWindow = null;
    mainWindow = null;
  });
  const rendererFile = app.isPackaged
    ? path.join(process.resourcesPath, 'jiuzhou-map-atlas.html')
    : path.join(__dirname, 'assets', 'jiuzhou-map-atlas.html');
  mainWindow.loadFile(rendererFile).catch(console.error);
}

app.whenReady().then(async () => {
  await migratePlanningStorage();
  await migratePaperdoll2Storage();
  ipcMain.handle('planning:load', async () => {
    try {
      const backups = await listAutomaticBackups(planningDirectory());
      const fallback = backups.sort((a, b) => b.mtimeMs - a.mtimeMs).map(item => item.path);
      const result = await readJsonWithFallback(planningPath(), fallback, fs, validatePlanningDocument);
      let quarantineFile = '';
      if (result.recovered) {
        quarantineFile = `${planningPath()}.corrupt-${Date.now()}.json`;
        await fs.rename(planningPath(), quarantineFile).catch(() => {});
        await atomicWriteFile(planningPath(), result.payload);
      }
      let finalPayload = result.payload;
      let externalized = null;
      try {
        const parsed = result.parsed || JSON.parse(result.payload);
        const ext = await externalizePlanningIcons(parsed, iconDirectory(), fs);
        if (ext.changed) {
          const recoveryDir = path.join(planningDirectory(), 'recovery');
          await fs.mkdir(recoveryDir, {recursive: true});
          const stamp = new Date().toISOString().replace(/[:.]/g, '-');
          const preBackupPath = path.join(recoveryDir, `pre-icon-externalize-${stamp}.json`);
          await fs.writeFile(preBackupPath, result.payload, 'utf8');
          finalPayload = JSON.stringify(parsed, null, 2);
          await atomicWriteFile(planningPath(), finalPayload);
          externalized = ext;
        }
      } catch (extError) {
        console.warn('外置图标迁移跳过：', extError.message || extError);
      }
      return {data: finalPayload, iconBaseUrl: iconBaseUrl(), recovered: result.recovered, source: result.source, quarantineFile, externalized};
    } catch (error) { return {data: '', iconBaseUrl: iconBaseUrl(), error: error.code === 'ENOENT' ? '' : error.message, code: error.code}; }
  });
  ipcMain.handle('paperdoll2:load', async () => {
    try { return await getPaperdoll2Storage().load(); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('paperdoll2:execute', async (_, body) => {
    const result = await getPaperdoll2Storage().execute({...body, source: 'editor'});
    if (!body?.dryRun) broadcastPaperdoll2Changed(result.revision);
    return result;
  });
  ipcMain.handle('combat-preview:open', (_, snapshot) => openCombatPreviewWindow(snapshot));
  ipcMain.handle('combat-preview:hide', () => hideCombatPreviewWindow());
  ipcMain.handle('combat-preview:toggle', (_, snapshot) => (
    combatPreviewWindowState().open ? hideCombatPreviewWindow() : openCombatPreviewWindow(snapshot)
  ));
  ipcMain.handle('combat-preview:set-pinned', (_, pinned) => setCombatPreviewPinned(pinned));
  ipcMain.handle('combat-preview:get-state', () => ({
    ...combatPreviewWindowState(),
    snapshot: combatPreviewLatestSnapshot,
    sceneUi: combatPreviewLatestSceneUi
  }));
  ipcMain.handle('combat-preview:sync-to-preview', (_, snapshot) => {
    if (snapshot && typeof snapshot === 'object') combatPreviewLatestSnapshot = snapshot;
    if (combatPreviewWindow && !combatPreviewWindow.isDestroyed() && !combatPreviewWindow.webContents.isLoading()) {
      combatPreviewWindow.webContents.send('combat-preview:sync', combatPreviewLatestSnapshot);
    }
    return {ok: true};
  });
  ipcMain.handle('combat-preview:scene-update', (_, scene) => {
    if (combatPreviewLatestSnapshot && typeof combatPreviewLatestSnapshot === 'object') {
      combatPreviewLatestSnapshot = {...combatPreviewLatestSnapshot, scene};
    }
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('combat-preview:scene-from-preview', scene);
    }
    return {ok: true};
  });
  ipcMain.handle('combat-preview:scene-ui', (event, payload) => {
    if (!payload || typeof payload !== 'object') return {ok: false};
    const {command, ...persisted} = payload;
    combatPreviewLatestSceneUi = {...(combatPreviewLatestSceneUi || {}), ...persisted};
    const fromPreview = Boolean(combatPreviewWindow && !combatPreviewWindow.isDestroyed() && event.sender === combatPreviewWindow.webContents);
    const target = fromPreview ? mainWindow : combatPreviewWindow;
    if (target && !target.isDestroyed() && !target.webContents.isLoading()) {
      target.webContents.send('combat-preview:scene-ui', command ? {...combatPreviewLatestSceneUi, command} : combatPreviewLatestSceneUi);
    }
    return {ok: true};
  });
  ipcMain.handle('paperdoll2:assets:list', async (_, kind) => {
    try { return {assets: await getPaperdoll2Storage().listAssets(paperdollAssetKind(kind, true))}; }
    catch (error) { return {assets: [], error: error.message}; }
  });
  ipcMain.handle('paperdoll2:assets:load', async (_, assetId, kind) => {
    try { return await getPaperdoll2Storage().loadAsset(assetId, paperdollAssetKind(kind)); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('paperdoll2:assets:save', async (_, payload) => {
    try { return await getPaperdoll2Storage().saveAsset({...payload, kind:paperdollAssetKind(payload?.kind)}); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('paperdoll2:assets:rename', async (_, payload) => {
    try { return await getPaperdoll2Storage().renameAsset({...payload, kind:paperdollAssetKind(payload?.kind)}); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('paperdoll2:assets:pivot', async (_, payload) => {
    try { return await getPaperdoll2Storage().updateAssetPivot({...payload, kind:paperdollAssetKind(payload?.kind)}); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('paperdoll2:assets:points', async (_, payload) => {
    try { return await getPaperdoll2Storage().updateAssetPoints({...payload, kind:paperdollAssetKind(payload?.kind)}); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('paperdoll2:assets:delete', async (_, assetId, kind) => {
    try { return await getPaperdoll2Storage().deleteAsset(assetId, paperdollAssetKind(kind)); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('scene:assets:list', async () => {
    try { return {assets: await getPaperdoll2Storage().listAssets('scene')}; }
    catch (error) { return {assets: [], error: error.message}; }
  });
  ipcMain.handle('scene:assets:load', async (_, assetId) => {
    try { return await getPaperdoll2Storage().loadAsset(assetId, 'scene'); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('scene:assets:save', async (_, payload) => {
    try { return await getPaperdoll2Storage().saveAsset({...payload, kind:'scene'}); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('scene:assets:rename', async (_, payload) => {
    try { return await getPaperdoll2Storage().renameAsset({...payload, kind:'scene'}); }
    catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('scene:assets:delete', async (_, assetId) => {
    try {
      await assertSceneAssetUnreferenced(assetId);
      return await getPaperdoll2Storage().deleteAsset(assetId, 'scene');
    } catch (error) { return {error: error.message}; }
  });
  ipcMain.handle('clipboard:read', () => clipboard.readText());
  ipcMain.handle('clipboard:write', (_, value) => { clipboard.writeText(String(value || '')); return {ok: true}; });
  ipcMain.handle('planning:save', (_, payload) => writePlanning(payload));
  ipcMain.handle('icons:save', (_, payload) => saveIconAsset(payload));
  ipcMain.handle('icons:base-url', () => iconBaseUrl());
  ipcMain.handle('icons:load-source', (_, payload) => loadIconSourceDataUrl(iconDirectory(), payload || {}, fs));
  ipcMain.handle('icons:delete', (_, iconId) => deleteIconAsset(iconId));
  ipcMain.handle('icons:delete-source', (_, sourceId) => deleteIconSourceAsset(sourceId));
  ipcMain.handle('icons:open-folder', async () => {
    await fs.mkdir(iconDirectory(), {recursive: true});
    return shell.openPath(iconDirectory());
  });
  ipcMain.handle('ai:status', () => aiConnectionStatus());
  ipcMain.handle('ai:work-document', async () => ({name: 'AI_WORK_CONTEXT.md', content: await fs.readFile(path.join(__dirname, 'AI_WORK_CONTEXT.md'), 'utf8')}));
  ipcMain.handle('ai:copy-connection', async () => {
    if (!aiAccess) throw new Error('AI 协作接口当前未启用');
    const addresses = Object.values(os.networkInterfaces()).flatMap(list => (list || []).filter(item => item.family === 'IPv4' && !item.internal).map(item => item.address));
    const connection = {host: aiAccess.lanEnabled ? (addresses[0] || aiAccess.host) : aiAccess.host, port: aiAccess.port, token: aiAccess.token, protocolVersion: API_VERSION, scopes: aiAccess.scopes};
    clipboard.writeText(JSON.stringify(connection, null, 2));
    return {ok: true, status: aiConnectionStatus()};
  });
  ipcMain.handle('ai:rotate-token', async () => {
    await stopAiCollaboration(true);
    await startAiCollaboration();
    return aiConnectionStatus();
  });
  ipcMain.handle('ai:enable-lan', async () => {
    await stopAiCollaboration(true);
    await startAiCollaboration({listenHost: '0.0.0.0', ttlMs: 15 * 60_000});
    return aiConnectionStatus();
  });
  ipcMain.handle('ai:disable-lan', async () => {
    await stopAiCollaboration(true);
    await startAiCollaboration();
    return aiConnectionStatus();
  });
  ipcMain.handle('ai:revoke-session', async () => {
    await stopAiCollaboration(true);
    return aiConnectionStatus();
  });
  ipcMain.handle('ai:audit', async () => ({entries: aiAudit.slice(-100)}));
  ipcMain.handle('ai:checkpoints', async () => ({checkpoints: await listCheckpoints()}));
  ipcMain.handle('ai:create-checkpoint', async (_, payload = {}) => createCheckpoint(String(payload.name || ''), String(payload.reason || 'manual')));
  ipcMain.handle('ai:restore-checkpoint', async (_, payload = {}) => restoreCheckpoint(payload.checkpointId, payload.expectedRevision));
  ipcMain.handle('ai:delete-checkpoint', async (_, id) => {
    const checkpointId=String(id || ''), checkpoints=await listCheckpoints(), entry=checkpoints.find(item=>item.id===checkpointId);
    if (!entry) throw new Error('检查点不存在');
    await fs.rm(path.join(checkpointDirectory(), entry.file), {force: true});
    const index=await readCheckpointIndex();
    await writeCheckpointIndex(index.filter(item=>item.id!==checkpointId));
    return {ok: true, deletedId: checkpointId};
  });
  ipcMain.handle('archives:list', async () => {
    const statPrimary = async filePath => {
      try {
        const st = await fs.stat(filePath);
        const d = new Date(st.mtimeMs);
        const pad2 = n => String(n).padStart(2, '0');
        return {
          exists: true,
          fileName: path.basename(filePath),
          bytes: st.size,
          mtimeMs: st.mtimeMs,
          dateText: `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`
        };
      } catch (_) {
        return {exists: false, fileName: path.basename(filePath), bytes: 0, mtimeMs: 0, dateText: '—'};
      }
    };
    const paperdoll2 = await getPaperdoll2Storage().listBackups();
    paperdoll2.primaryFile = await statPrimary(getPaperdoll2Storage().target);
    let planningItems = [];
    try {
      const autoBackups = await listAutomaticBackups(planningDirectory());
      const pad2 = n => String(n).padStart(2, '0');
      for (const item of autoBackups) {
        let bytes = 0;
        try { bytes = (await fs.stat(item.path)).size; } catch (_) {}
        const d = new Date(item.mtimeMs);
        planningItems.push({
          id: `planning_auto:${item.name}`,
          scope: 'planning_auto',
          fileName: item.name,
          category: 'planning_auto',
          categoryLabel: '策划自动备份',
          timestampMs: item.mtimeMs,
          dateText: `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`,
          dayKey: `${item.day.slice(0, 4)}-${item.day.slice(4, 6)}-${item.day.slice(6, 8)}`,
          bytes
        });
      }
      planningItems.sort((a, b) => b.timestampMs - a.timestampMs || b.fileName.localeCompare(a.fileName));
    } catch (_) {}
    const planning = {
      items: planningItems,
      totalCount: planningItems.length,
      totalBytes: planningItems.reduce((sum, item) => sum + item.bytes, 0),
      primaryFile: await statPrimary(planningPath()),
      rules: {dailyLimit: DAILY_AUTO_BACKUP_LIMIT, totalLimit: AUTO_BACKUP_LIMIT}
    };
    return {
      paperdoll2,
      planning,
      directory: planningDirectory(),
      directorySource: planningDirectorySource(),
      isEnvOverride: Boolean(String(process.env.MUD_PLANNING_DIR || '').trim())
    };
  });
  ipcMain.handle('archives:get-directory', () => ({
    directory: planningDirectory(),
    source: planningDirectorySource(),
    isEnvOverride: Boolean(String(process.env.MUD_PLANNING_DIR || '').trim())
  }));
  ipcMain.handle('archives:open-directory', async () => {
    const dir = planningDirectory();
    await fs.mkdir(dir, {recursive: true});
    return shell.openPath(dir);
  });
  ipcMain.handle('archives:choose-directory', async () => {
    if (String(process.env.MUD_PLANNING_DIR || '').trim()) {
      throw new Error('当前由环境变量 MUD_PLANNING_DIR 固定指定存档目录，无法在应用内切换');
    }
    const result = await dialog.showOpenDialog(mainWindow || undefined, {
      title: '选择策划存档目录（例如仓库内的 quest/策划编辑器存档）',
      defaultPath: planningDirectory(),
      properties: ['openDirectory', 'createDirectory']
    });
    if (result.canceled || !result.filePaths?.[0]) return {canceled: true};
    const nextDir = saveConfiguredPlanningDirectory(currentStorageConfigPath(), result.filePaths[0]);
    resolveActivePlanningDir(true);
    await fs.mkdir(planningDirectory(), {recursive: true});
    await fs.mkdir(iconDirectory(), {recursive: true});
    await migratePaperdoll2Storage();
    if (combatPreviewWindow && !combatPreviewWindow.isDestroyed()) {
      combatPreviewWindow.destroy();
      combatPreviewWindow = null;
    }
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.reload();
    }
    return {ok: true, directory: nextDir, source: planningDirectorySource()};
  });
  ipcMain.handle('archives:delete', async (_, payload = {}) => {
    const targets = Array.isArray(payload?.targets) ? payload.targets : [];
    const pdTargets = targets.filter(item => item?.scope === 'paperdoll2_history' || item?.scope === 'paperdoll2_backups');
    const planTargets = targets.filter(item => item?.scope === 'planning_auto');
    if (pdTargets.length + planTargets.length !== targets.length) {
      throw new Error('包含不支持删除的存档类型');
    }
    const deleted = [];
    let freedBytes = 0;
    if (pdTargets.length) {
      const res = await getPaperdoll2Storage().deleteBackups(pdTargets);
      deleted.push(...res.deleted);
      freedBytes += res.freedBytes;
    }
    for (const item of planTargets) {
      const fileName = String(item.fileName || '').trim();
      if (!AUTO_BACKUP_PATTERN.test(fileName)) throw new Error('策划备份文件名无效：' + fileName);
      const dir = planningDirectory();
      const fullPath = path.join(dir, fileName);
      if (path.dirname(fullPath) !== dir) throw new Error('非法备份路径');
      try {
        const st = await fs.stat(fullPath);
        await fs.rm(fullPath, {force: true});
        deleted.push({scope: 'planning_auto', fileName});
        freedBytes += st.size;
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
    }
    return {ok: true, deleted, freedBytes};
  });
  ipcMain.handle('archives:prune', async () => {
    const result = await getPaperdoll2Storage().pruneBackups();
    return {ok: true, ...result};
  });
  ipcMain.handle('planning:import', async () => {
    const result = await dialog.showOpenDialog({properties: ['openFile'], filters: [{name: '策划数据', extensions: ['json']}]});
    if (result.canceled || !result.filePaths[0]) return {canceled: true};
    return {data: await fs.readFile(result.filePaths[0], 'utf8'), fileName: path.basename(result.filePaths[0])};
  });
  createWindow();
  mainWindow.webContents.once('did-finish-load', () => startAiCollaboration().catch(console.error));
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('before-quit', () => { appQuitting = true; });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
