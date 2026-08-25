const {app, BrowserWindow, ipcMain, dialog} = require('electron');
const fs = require('fs/promises');
const path = require('path');
const http = require('http');
const crypto = require('crypto');

const planningDirectory = () => '/Users/woosssoow/Project/mud/quest/策划编辑器存档';
const planningPath = () => path.join(planningDirectory(), 'jiuzhou-planning.json');
const legacyPlanningPath = () => path.join(app.getPath('appData'), 'jiuzhou-map-atlas', 'jiuzhou-planning.json');
let mainWindow = null;
let aiServer = null;
let aiAccess = null;

function backupFileName(date = new Date()) {
  const pad = value => String(value).padStart(2, '0');
  return `dat-${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}.json`;
}

async function writePlanning(payload) {
  const target = planningPath();
  const backupDir = planningDirectory();
  await fs.mkdir(backupDir, {recursive: true});
  await fs.writeFile(target, payload, 'utf8');
  await fs.writeFile(path.join(backupDir, backupFileName()), payload, 'utf8');
  return {fileName: path.basename(target), location: '应用专用策划存档'};
}

async function migratePlanningStorage() {
  await fs.mkdir(planningDirectory(), {recursive: true});
  try { await fs.access(planningPath()); return; }
  catch (_) {}
  try { await fs.copyFile(legacyPlanningPath(), planningPath()); }
  catch (_) {}
}

function json(response, status, body) {
  response.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

async function rendererCall(method, argument) {
  if (!mainWindow || mainWindow.isDestroyed()) throw new Error('MUD 策划工具尚未准备就绪');
  const call = argument === undefined
    ? `window.__mudAiBridge.${method}()`
    : `window.__mudAiBridge.${method}(${JSON.stringify(argument)})`;
  return mainWindow.webContents.executeJavaScript(call, true);
}

async function startAiCollaboration() {
  aiAccess = {token: crypto.randomBytes(32).toString('hex'), port: 0};
  aiServer = http.createServer(async (request, response) => {
    try {
      if (request.headers.authorization !== `Bearer ${aiAccess.token}`) return json(response, 401, {error: '未授权'});
      const url = new URL(request.url, 'http://127.0.0.1');
      if (request.method === 'GET' && url.pathname === '/v1/health') return json(response, 200, {ok: true, mode: 'enabled'});
      if (request.method === 'GET' && url.pathname === '/v1/state') return json(response, 200, await rendererCall('getState'));
      if (request.method === 'POST' && url.pathname === '/v1/operations') {
        const body = await readJson(request);
        return json(response, 200, await rendererCall('applyOperations', body.operations));
      }
      if (request.method === 'POST' && url.pathname === '/v1/backup') return json(response, 200, await rendererCall('backupNow'));
      return json(response, 404, {error: '接口不存在'});
    } catch (error) { return json(response, 400, {error: error.message || '操作失败'}); }
  });
  await new Promise((resolve, reject) => { aiServer.once('error', reject); aiServer.listen(0, '127.0.0.1', resolve); });
  aiAccess.port = aiServer.address().port;
  const accessFile = path.join(app.getPath('userData'), 'ai-collaboration.json');
  await fs.writeFile(accessFile, JSON.stringify({
    enabled: true, host: '127.0.0.1', port: aiAccess.port, token: aiAccess.token,
    protocolVersion: 1, documentation: 'AI_COLLABORATION.md'
  }, null, 2), {mode: 0o600});
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1480,
    height: 940,
    minWidth: 1050,
    minHeight: 720,
    title: 'MUD 策划工具',
    webPreferences: {preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false}
  });
  const rendererFile = app.isPackaged
    ? path.join(process.resourcesPath, 'jiuzhou-map-atlas.html')
    : path.join(__dirname, 'assets', 'jiuzhou-map-atlas.html');
  mainWindow.loadFile(rendererFile).catch(console.error);
}

app.whenReady().then(async () => {
  await migratePlanningStorage();
  ipcMain.handle('planning:load', async () => {
    try { return {data: await fs.readFile(planningPath(), 'utf8')}; }
    catch (error) { return {data: '', error: error.code === 'ENOENT' ? '' : error.message}; }
  });
  ipcMain.handle('planning:save', (_, payload) => writePlanning(payload));
  ipcMain.handle('planning:import', async () => {
    const result = await dialog.showOpenDialog({properties: ['openFile'], filters: [{name: '策划数据', extensions: ['json']}]});
    if (result.canceled || !result.filePaths[0]) return {canceled: true};
    return {data: await fs.readFile(result.filePaths[0], 'utf8'), fileName: path.basename(result.filePaths[0])};
  });
  createWindow();
  mainWindow.webContents.once('did-finish-load', () => startAiCollaboration().catch(console.error));
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
