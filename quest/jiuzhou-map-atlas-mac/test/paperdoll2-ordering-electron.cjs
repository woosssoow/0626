// Run with Electron. Exercises actual pose-tree drag/drop against an isolated disk library.
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll2-ordering-profile-'));
app.setPath('userData', profile);

function seedLibrary() {
  const library = Core.defaultLibrary();
  const group = (id, parentId) => ({id, type: 'group', name: id, parentId, visible: true, expanded: true});
  const pose = (id, parentId) => ({id, type: 'pose', name: id, parentId, visible: true, snapshot: Core.snapshot()});
  library.nodes = [
    group('g_a', null), pose('p_a', 'g_a'), group('g_child', 'g_a'), pose('p_child', 'g_child'),
    pose('p_b', 'g_a'), group('g_b', null), pose('p_c', 'g_b'), pose('p_root', null)
  ];
  library.draft = {...Core.snapshot(), name: 'p_a', parentId: 'g_a', sourceId: 'p_a'};
  Core.validateLibrary(library);
  return library;
}

app.whenReady().then(async () => {
  let win;
  let directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-ordering-ui-'));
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
      if (details.level === 'error') errors.push(details.message);
    });
    const html = path.join(__dirname, '../assets/jiuzhou-map-atlas.html');
    await win.loadFile(html);
    const first = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      const siblings = (library, parentId) => library.nodes.filter(node => node.parentId === parentId).map(node => node.id);
      const row = id => document.querySelector('#sf-tree [data-node="' + id + '"]');
      const drag = async (sourceId, targetId, fraction, expectAccepted = true) => {
        const source = row(sourceId), target = row(targetId);
        check(source && target, 'drag rows exist: ' + sourceId + ' -> ' + targetId);
        const transfer = new DataTransfer();
        source.dispatchEvent(new DragEvent('dragstart', {bubbles: true, cancelable: true, dataTransfer: transfer}));
        const rect = target.getBoundingClientRect();
        check(rect.height > 0, 'target row is laid out');
        const options = {bubbles: true, cancelable: true, dataTransfer: transfer, clientY: rect.top + rect.height * fraction};
        const over = new DragEvent('dragover', options);
        target.dispatchEvent(over);
        if (expectAccepted) check(over.defaultPrevented, 'drop is accepted: ' + sourceId + ' -> ' + targetId);
        target.dispatchEvent(new DragEvent('drop', options));
        source.dispatchEvent(new DragEvent('dragend', {bubbles: true, dataTransfer: transfer}));
        await wait(550);
        return (await window.jiuzhouNative.loadPaperdoll2()).library;
      };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check(!$('sf-save').disabled, 'paperdoll PRO loaded');

      // A drop after an expanded group is shown after its last visible child.
      {
        const transfer = new DataTransfer(), source = row('p_root'), target = row('g_a');
        source.dispatchEvent(new DragEvent('dragstart', {bubbles: true, cancelable: true, dataTransfer: transfer}));
        const rect = target.getBoundingClientRect();
        target.dispatchEvent(new DragEvent('dragover', {
          bubbles: true, cancelable: true, dataTransfer: transfer, clientY: rect.top + rect.height * .9
        }));
        check(row('p_b').classList.contains('sf-drop-after'), 'expanded-group after marker follows its subtree');
        check(!target.classList.contains('sf-drop-after'), 'after marker is not drawn above group children');
        source.dispatchEvent(new DragEvent('dragend', {bubbles: true, dataTransfer: transfer}));
        check(!row('p_b').classList.contains('sf-drop-after'), 'dragend clears insertion marker');
      }

      const beforeNoop = await window.jiuzhouNative.loadPaperdoll2();
      await drag('p_a', 'g_child', .1);
      const afterNoop = await window.jiuzhouNative.loadPaperdoll2();
      check(afterNoop.revision === beforeNoop.revision, 'dropping next to existing sibling is a no-op');

      // Filtered rows omit hidden siblings, so sorting is disabled until search is cleared.
      const search = $('sf-search');
      search.value = 'p';
      search.dispatchEvent(new Event('input', {bubbles: true}));
      {
        const transfer = new DataTransfer();
        const start = new DragEvent('dragstart', {bubbles: true, cancelable: true, dataTransfer: transfer});
        row('p_a').dispatchEvent(start);
        check(start.defaultPrevented, 'dragging is rejected while a search filters the tree');
      }
      search.value = '';
      search.dispatchEvent(new Event('input', {bubbles: true}));
      check((await window.jiuzhouNative.loadPaperdoll2()).revision === beforeNoop.revision,
        'filtered drag does not write the library');

      let library = await drag('p_b', 'p_a', .1);
      check(JSON.stringify(siblings(library, 'g_a')) === JSON.stringify(['p_b', 'p_a', 'g_child']), 'pose inserted before sibling');
      library = await drag('g_child', 'p_b', .1);
      check(JSON.stringify(siblings(library, 'g_a')) === JSON.stringify(['g_child', 'p_b', 'p_a']), 'group inserted before sibling');
      check(JSON.stringify(siblings(library, 'g_child')) === JSON.stringify(['p_child']), 'group retains child');
      library = await drag('p_b', 'p_a', .9);
      check(JSON.stringify(siblings(library, 'g_a')) === JSON.stringify(['g_child', 'p_a', 'p_b']), 'pose inserted after sibling');

      library = await drag('p_a', 'p_c', .1);
      check(JSON.stringify(siblings(library, 'g_b')) === JSON.stringify(['p_a', 'p_c']), 'pose inserted into other group before target');
      check(library.draft.sourceId === 'p_a' && library.draft.parentId === 'g_b', 'active pose draft follows moved pose');

      library = await drag('g_b', 'g_a', .1);
      check(JSON.stringify(siblings(library, null)) === JSON.stringify(['g_b', 'g_a', 'p_root']), 'root groups reorder');
      check(JSON.stringify(siblings(library, 'g_b')) === JSON.stringify(['p_a', 'p_c']), 'group subtree stays attached');

      library = await drag('p_b', 'g_b', .5);
      check(JSON.stringify(siblings(library, 'g_b')) === JSON.stringify(['p_a', 'p_c', 'p_b']), 'middle of group still appends into group');

      library = await drag('p_root', 'g_b', .9);
      check(JSON.stringify(siblings(library, null)) === JSON.stringify(['g_b', 'p_root', 'g_a']),
        'dropping after expanded group places the item after its subtree');
      library = await drag('p_root', 'g_a', .9);
      check(JSON.stringify(siblings(library, null)) === JSON.stringify(['g_b', 'g_a', 'p_root']),
        'second after-group drop places the item after the other group');

      const beforeCycle = JSON.stringify(library.nodes);
      library = await drag('g_b', 'p_b', .1, false);
      check(JSON.stringify(library.nodes) === beforeCycle, 'group cannot be moved into its own subtree');

      return {root: siblings(library, null), groupB: siblings(library, 'g_b'), draftParentId: library.draft.parentId};
    })()`);
    await win.loadFile(html);
    const reloaded = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      const library = (await window.jiuzhouNative.loadPaperdoll2()).library;
      const siblings = parentId => library.nodes.filter(node => node.parentId === parentId).map(node => node.id);
      check(JSON.stringify(siblings(null)) === JSON.stringify(['g_b', 'g_a', 'p_root']), 'root order survives reload');
      check(JSON.stringify(siblings('g_b')) === JSON.stringify(['p_a', 'p_c', 'p_b']), 'child order survives reload');
      check(library.draft.parentId === 'g_b', 'draft parent survives reload');
      return {root: siblings(null), groupB: siblings('g_b')};
    })()`);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({passed: true, first, reloaded}));
    await fs.rm(directory, {recursive: true, force: true});
    await fs.rm(profile, {recursive: true, force: true});
    app.exit(0);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
    if (directory) await fs.rm(directory, {recursive: true, force: true}).catch(() => {});
    await fs.rm(profile, {recursive: true, force: true}).catch(() => {});
    app.exit(1);
  }
});
