// Run with Electron. Reproduces deleting the edited pose and then saving or reopening.
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll2-delete-profile-'));
app.setPath('userData', profile);

function seedLibrary() {
  const library = Core.defaultLibrary();
  const a = Core.snapshot({...Core.base, yaw: -40});
  const b = Core.snapshot({...Core.base, yaw: 20});
  const keep = Core.snapshot({...Core.base, yaw: 60});
  library.nodes = [
    {id: 'delete_group', type: 'group', name: '待删分组', parentId: null, visible: true, expanded: true},
    {id: 'pose_a', type: 'pose', name: '姿势 A', parentId: 'delete_group', visible: true, snapshot: a},
    {id: 'pose_b', type: 'pose', name: '姿势 B', parentId: 'delete_group', visible: true, snapshot: b},
    {id: 'other_group', type: 'group', name: '其他分组', parentId: null, visible: true, expanded: true},
    {id: 'pose_other', type: 'pose', name: '其他姿势', parentId: 'other_group', visible: true, snapshot: Core.copy(b)},
    {id: 'pose_keep', type: 'pose', name: '保留姿势', parentId: null, visible: true, snapshot: keep}
  ];
  library.draft = {...Core.copy(a), name: '姿势 A', parentId: 'delete_group', sourceId: 'pose_a'};
  Core.validateLibrary(library);
  return library;
}

app.whenReady().then(async () => {
  let win;
  let directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-delete-ui-'));
    await fs.writeFile(path.join(directory, 'paperdoll2-library.json'), JSON.stringify({
      schemaVersion: 1, revision: 1, library: seedLibrary(), requests: [], audit: []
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
      if (details.level === 'error' && !details.message.includes("Blocked attempt to show a 'beforeunload' confirmation panel")) errors.push(details.message);
    });
    const html = path.join(__dirname, '../assets/jiuzhou-map-atlas.html');
    await win.loadFile(html);
    const first = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check(!$('sf-save').disabled, 'PRO editor loaded');
      check($('sf-save').textContent.trim() === '保存姿势', 'initial pose clean');
      document.querySelector('[data-open="pose_a"]').click();
      const facing = $('sf-facing');
      facing.value = '-30';
      facing.dispatchEvent(new Event('input', {bubbles: true}));
      facing.dispatchEvent(new Event('change', {bubbles: true}));
      check($('sf-save').textContent.trim() === '保存姿势 *', 'current pose has an unsaved edit');
      document.querySelector('[data-open="other_group"]').click();
      $('sf-delete').click();
      check($('sf-dialog').open && $('sf-dialog-title').textContent === '删除分组', 'unrelated group asks only for deletion confirmation');
      $('sf-dialog-form').requestSubmit();
      await wait(650);
      const afterOtherDelete = await window.jiuzhouNative.loadPaperdoll2();
      check(!afterOtherDelete.library.nodes.some(node => node.id === 'other_group' || node.id === 'pose_other'), 'unrelated group removed');
      check(afterOtherDelete.library.draft.sourceId === 'pose_a', 'deleting unrelated group keeps the edited pose');
      check($('sf-save').textContent.trim() === '保存姿势 *', 'deleting unrelated group keeps unsaved changes');
      document.querySelector('[data-open="pose_a"]').click();
      $('sf-delete').click();
      check($('sf-dialog').open && $('sf-dialog-title').textContent === '删除姿势', 'only deletion confirmation appears');
      check($('sf-dialog-body').textContent.includes('未保存修改也会一并删除'), 'deletion explains draft discard');
      $('sf-dialog-form').requestSubmit();
      await wait(650);
      check(!$('sf-dialog').open, 'deletion closes without an extra save prompt');
      check(!document.querySelector('[data-open="pose_a"]'), 'deleted pose leaves the list');
      check($('sf-save').textContent.trim() === '保存姿势', 'remaining pose is clean');
      const afterDelete = await window.jiuzhouNative.loadPaperdoll2();
      check(!afterDelete.library.nodes.some(node => node.id === 'pose_a' || node.name === '姿势 A'), 'deleted pose is absent on disk');
      check(afterDelete.library.draft.sourceId === 'pose_b', 'draft moves to another saved pose');
      check(afterDelete.library.nodes.some(node => node.id === 'pose_keep'), 'unrelated pose remains');
      $('sf-save').click();
      await wait(600);
      const afterSave = await window.jiuzhouNative.loadPaperdoll2();
      check(!afterSave.library.nodes.some(node => node.id === 'pose_a' || node.name === '姿势 A'), 'Save does not resurrect deleted pose');
      check(afterSave.library.nodes.length === 3, 'Save does not create an extra pose');
      document.querySelector('[data-open="pose_keep"]').click();
      await wait(100);
      check(!$('sf-dialog').open, 'switching poses needs no unsaved prompt after delete');
      return {afterDelete: afterDelete.library.nodes.map(node => node.id), draftSource: afterDelete.library.draft.sourceId};
    })()`);

    await win.loadFile(html);
    const second = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check(!document.querySelector('[data-open="pose_a"]'), 'deleted pose stays absent after reload');
      document.querySelector('[data-open="pose_b"]').click();
      await wait(80);
      check(!$('sf-dialog').open, 'switching to saved pose has no prompt after reload');
      document.querySelector('[data-open="delete_group"]').click();
      $('sf-delete').click();
      check($('sf-dialog').open && $('sf-dialog-title').textContent === '删除分组', 'group deletion asks only for confirmation');
      $('sf-dialog-form').requestSubmit();
      await wait(650);
      check(!$('sf-dialog').open, 'group deletion closes without an extra save prompt');
      check($('sf-save').textContent.trim() === '保存姿势', 'fallback pose is clean after group deletion');
      const afterGroupDelete = await window.jiuzhouNative.loadPaperdoll2();
      check(afterGroupDelete.library.nodes.map(node => node.id).join(',') === 'pose_keep', 'group and its poses removed, unrelated pose kept');
      check(afterGroupDelete.library.draft.sourceId === 'pose_keep', 'group deletion moves draft to surviving pose');
      $('sf-save').click();
      await wait(600);
      const afterSave = await window.jiuzhouNative.loadPaperdoll2();
      check(afterSave.library.nodes.map(node => node.id).join(',') === 'pose_keep', 'Save does not resurrect deleted group');
      return {afterGroupDelete: afterGroupDelete.library.nodes.map(node => node.id), draftSource: afterGroupDelete.library.draft.sourceId};
    })()`);

    await win.loadFile(html);
    const final = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check((await window.jiuzhouNative.loadPaperdoll2()).library.nodes.map(node => node.id).join(',') === 'pose_keep', 'only the surviving pose remains after reload');
      $('sf-delete').click();
      check($('sf-dialog').open && $('sf-dialog-title').textContent === '删除姿势', 'last pose asks only for deletion confirmation');
      $('sf-dialog-form').requestSubmit();
      await wait(650);
      check(!$('sf-dialog').open && $('sf-save').textContent.trim() === '保存姿势', 'blank draft is clean after deleting last pose');
      const empty = await window.jiuzhouNative.loadPaperdoll2();
      check(empty.library.nodes.length === 0 && empty.library.draft.sourceId === null && empty.library.draft.name === '未命名姿势', 'last pose deletion leaves a neutral blank draft');
      $('sf-new').click();
      check(!$('sf-dialog').open, 'new pose after deleting last one does not ask to save');
      $('sf-save').click();
      await wait(650);
      const saved = await window.jiuzhouNative.loadPaperdoll2();
      check(saved.library.nodes.length === 1 && saved.library.nodes[0].name === '未命名姿势', 'saving after last deletion does not resurrect the old pose name');
      return {nodes: saved.library.nodes.map(node => node.name), clean: $('sf-save').textContent.trim() === '保存姿势', blankSource: empty.library.draft.sourceId};
    })()`);
    assert.deepEqual(final, {nodes: ['未命名姿势'], clean: true, blankSource: null});
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({passed: true, first, second, final}));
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
