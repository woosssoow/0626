// Run with Electron. Exercise torso editing against an isolated old pose library.
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll2-torso-profile-'));
app.setPath('userData', profile);

function oldLibrary() {
  const library = Core.defaultLibrary();
  const pose = {...Core.base};
  delete pose.torsoLen;
  delete pose.torsoCurve;
  delete pose.torsoCurvePlane;
  const snapshot = Core.snapshot(pose);
  library.nodes = [{id: 'old_pose', type: 'pose', name: '旧直线姿势', parentId: null, visible: true, snapshot}];
  library.draft = {...Core.copy(snapshot), name: '旧直线姿势', parentId: null, sourceId: 'old_pose'};
  return library;
}

app.whenReady().then(async () => {
  let win;
  let directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-torso-ui-'));
    await fs.writeFile(path.join(directory, 'paperdoll2-library.json'), JSON.stringify({
      schemaVersion: 1, revision: 1, library: oldLibrary(), requests: [], audit: []
    }));
    const storage = new Paperdoll2Storage(directory);
    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({assets: await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename', (_, payload) => storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind));
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save']) {
      ipcMain.handle(name, () => name === 'planning:load' ? {data: ''} : {ok: true});
    }
    win = new BrowserWindow({
      width: 1440, height: 1050, show: false,
      webPreferences: {preload: path.join(__dirname, '../preload.js'), contextIsolation: true, nodeIntegration: false}
    });
    const errors = [];
    win.webContents.on('console-message', details => {
      if (details.level === 'error') errors.push(details.message);
    });
    const html = path.join(__dirname, '../assets/jiuzhou-map-atlas.html');
    await win.loadFile(html);
    const edited = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      const count = selector => $('sf-stage').querySelectorAll(selector).length;
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check(!$('sf-save').disabled, 'PRO editor loaded');
      check($('sf-save').textContent.trim() === '保存姿势', 'legacy pose is clean');
      check(count('line.sf-bone-line[data-render-bone="torso"]') === 3, 'old zero-curve pose keeps straight spine, shoulder and hip');
      check(count('path.sf-bone-line[data-render-bone="torso"]') === 0, 'old zero-curve spine is still a line');

      document.querySelector('[data-select-bone="torso"]').click();
      check($('sf-bone').value === 'torso', 'body layer selects torso without an exception');
      check($('sf-bend').closest('label').hidden && $('sf-bend-scale').hidden && $('sf-flip').hidden, 'joint bend controls are hidden for torso');
      check(!$('sf-length').disabled && !$('sf-curve').disabled, 'torso length and curve controls are available');
      check(count('[data-kind="stretch"][data-id="torso"]') === 1, 'torso square length handle is visible');
      check(count('[data-kind="curve"][data-id="torso"]') === 1, 'torso diamond curve handle is visible');

      $('sf-length').value = '100';
      $('sf-length').dispatchEvent(new Event('input', {bubbles: true}));
      $('sf-length').dispatchEvent(new Event('change', {bubbles: true}));
      check(Math.abs(Number($('sf-length').value) - 100) < 1, 'length control updates visible torso length');
      $('sf-curve').value = '18';
      $('sf-curve').dispatchEvent(new Event('input', {bubbles: true}));
      $('sf-curve').dispatchEvent(new Event('change', {bubbles: true}));
      check(count('path.sf-bone-line[data-render-bone="torso"]') === 1, 'edited spine renders as a curve');
      check(count('line.sf-bone-line[data-render-bone="torso"]') === 2, 'shoulder and hip crossbars remain straight');
      check($('sf-stage').querySelector('path.sf-bone-line[data-render-bone="torso"]').getAttribute('d').includes(' Q '), 'spine uses a quadratic path');
      check($('sf-save').textContent.trim() === '保存姿势 *', 'torso edit marks pose dirty');

      $('sf-save').click();
      await wait(650);
      const stored = await window.jiuzhouNative.loadPaperdoll2();
      const pose = stored.library.nodes.find(node => node.id === 'old_pose').snapshot.pose;
      check(Math.abs(pose.torsoLen - 100) < 1, 'saved torso length persists');
      check(Math.abs(pose.torsoCurve - .18) < .00001, 'saved torso curve persists');
      check(stored.library.draft.sourceId === 'old_pose', 'saved pose retains its identity');
      check($('sf-save').textContent.trim() === '保存姿势', 'pose is clean after save');
      return {torsoLen: pose.torsoLen, torsoCurve: pose.torsoCurve, torsoCurvePlane: pose.torsoCurvePlane};
    })()`);

    await win.loadFile(html);
    const reloaded = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check(!$('sf-save').disabled, 'PRO editor reloaded');
      check($('sf-save').textContent.trim() === '保存姿势', 'saved torso is clean after reload');
      check($('sf-stage').querySelectorAll('path.sf-bone-line[data-render-bone="torso"]').length === 1, 'curved torso remains after reload');
      check($('sf-stage').querySelectorAll('line.sf-bone-line[data-render-bone="torso"]').length === 2, 'crossbars remain after reload');
      document.querySelector('[data-select-bone="torso"]').click();
      check(Math.abs(Number($('sf-length').value) - 100) < 1, 'length control reloads saved value');
      check(Number($('sf-curve').value) === 18, 'curve control reloads saved value');
      return {length: Number($('sf-length').value), curve: Number($('sf-curve').value)};
    })()`);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({passed: true, edited, reloaded}));
    win.destroy();
    await fs.rm(directory, {recursive: true, force: true});
    await fs.rm(profile, {recursive: true, force: true});
    app.exit(0);
  } catch (error) {
    console.error(error);
    if (win) win.destroy();
    if (directory) await fs.rm(directory, {recursive: true, force: true}).catch(() => {});
    await fs.rm(profile, {recursive: true, force: true}).catch(() => {});
    process.exit(1);
  }
});
