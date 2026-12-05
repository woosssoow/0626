// Run with Electron. Covers navigation that must not be mistaken for an edit.
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll2-dirty-profile-'));
app.setPath('userData', profile);

function cleanLibrary() {
  const library = Core.defaultLibrary();
  // The left arm is edge-on, where alignChainToView would mutate on pointerdown.
  const poseA = Core.snapshot({...Core.base, leftArmPlane: 90, rl: 40});
  const poseB = Core.snapshot({...Core.base, rl: 80});
  library.nodes = [
    {id: 'pose_a', type: 'pose', name: '姿势 A', parentId: null, visible: true, snapshot: poseA},
    {id: 'pose_b', type: 'pose', name: '姿势 B', parentId: null, visible: true, snapshot: poseB}
  ];
  library.draft = {...Core.copy(poseA), name: '姿势 A', parentId: null, sourceId: 'pose_a'};
  const makeAction = (name, duration) => {
    const timeline = Core.defaultTimeline();
    timeline.name = name;
    timeline.duration = duration;
    const framePrefix = duration === 1500 ? 'action_a' : 'action_b';
    timeline.frames = [
      {...Core.copy(timeline.frames[0]), ...Core.copy(poseA), id:framePrefix+'_first', poseId: 'pose_a'},
      {...Core.copy(timeline.frames[0]), ...Core.copy(poseB), id:framePrefix+'_last', u: 10000, poseId: 'pose_b'}
    ];
    return Core.upgradeTimeline(timeline);
  };
  library.timeline = makeAction('动作 A', 1500);
  library.timelineActions = [
    {id: 'action_a', name: '动作 A', category: 'active', parentId: null, timeline: Core.copy(library.timeline)},
    {id: 'action_b', name: '动作 B', category: 'active', parentId: null, timeline: makeAction('动作 B', 1800)}
  ];
  library.activeTimelineId = 'action_a';
  Core.validateLibrary(library);
  return library;
}

app.whenReady().then(async () => {
  let win;
  let directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-dirty-ui-'));
    await fs.writeFile(path.join(directory, 'paperdoll2-library.json'), JSON.stringify({
      schemaVersion: 1, revision: 1, library: cleanLibrary(), requests: [], audit: []
    }));
    const storage = new Paperdoll2Storage(directory);
    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({assets: await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename', (_, payload) => storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind));
    ipcMain.handle('scene:assets:list', () => ({assets:[]}));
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

    const navigated = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      const openPose = async id => {
        const button = document.querySelector('[data-open="' + id + '"]');
        check(button, 'pose ' + id + ' exists');
        button.click();
        await wait(80);
      };
      const switchAction = async id => {
        $('sf-action-picker-toggle').click();
        const button = document.querySelector('[data-action-select="' + id + '"]');
        check(button, 'action ' + id + ' exists');
        button.click();
        await wait(100);
      };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check(!$('sf-save').disabled, 'paperdoll PRO loaded');
      check($('sf-save').textContent.trim() === '保存姿势', 'initial pose is clean');

      // Selecting an edge-on bone handle without dragging changes neither content
      // nor disk revision, and must not add an undo step.
      $('sf-bone').value = 'lu';
      $('sf-bone').dispatchEvent(new Event('change', {bubbles: true}));
      const beforeHandle = await window.jiuzhouNative.loadPaperdoll2();
      const undoBefore = $('sf-undo').disabled;
      const stage = $('sf-stage');
      stage.setPointerCapture = () => {};
      stage.releasePointerCapture = () => {};
      const handle = stage.querySelector('[data-kind="stretch"][data-id="lu"]');
      check(handle, 'edge-on left arm handle exists');
      const rect = handle.getBoundingClientRect();
      const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
      const pointer = (target, type) => target.dispatchEvent(new PointerEvent(type, {
        bubbles: true, cancelable: true, clientX: x, clientY: y,
        pointerId: 37, pointerType: 'mouse', buttons: type === 'pointerup' ? 0 : 1
      }));
      pointer(handle, 'pointerdown');
      pointer(stage, 'pointerup');
      await wait(500);
      const afterHandle = await window.jiuzhouNative.loadPaperdoll2();
      check(afterHandle.revision === beforeHandle.revision, 'clicking handle without dragging does not write disk');
      check(JSON.stringify(afterHandle.library.draft.pose) === JSON.stringify(beforeHandle.library.draft.pose),
        'clicking edge-on handle without dragging does not alter pose');
      check($('sf-undo').disabled === undoBefore, 'clicking handle without dragging does not add undo');
      check($('sf-save').textContent.trim() === '保存姿势', 'clicking handle without dragging leaves pose clean');

      // Merely opening an already saved pose must not edit the active action.
      await openPose('pose_b');
      check(!$('sf-dialog').open, 'opening saved pose has no prompt');
      check($('sf-save').textContent.trim() === '保存姿势', 'saved pose remains clean');
      $('sf-view-timeline').click();
      check($('sf-save-timeline').textContent.trim() === '保存动作', 'opening a pose leaves action clean');
      await switchAction('action_b');
      check(!$('sf-dialog').open, 'switching clean action has no prompt');
      check($('sf-action-picker-toggle').textContent.includes('动作 B'), 'action B selected');

      // A timeline action's first frame is a preview, not a pose edit.
      $('sf-view-skeleton').click();
      check($('sf-save').textContent.trim() === '保存姿势', 'switching action leaves pose clean');
      await openPose('pose_a');
      check(!$('sf-dialog').open, 'switching pose after action has no prompt');
      $('sf-view-timeline').click();
      await switchAction('action_a');
      check(!$('sf-dialog').open, 'returning to action A has no prompt');

      // Scrubbing to a different sampled pose must not overwrite the named pose draft.
      const time = $('sf-time');
      time.value = time.max;
      time.dispatchEvent(new Event('input', {bubbles: true}));
      await wait(80);
      check($('sf-save-timeline').textContent.trim() === '保存动作', 'scrubbing leaves action clean');
      $('sf-view-skeleton').click();
      check($('sf-save').textContent.trim() === '保存姿势', 'scrubbing leaves pose clean');
      await wait(500);
      const stored = await window.jiuzhouNative.loadPaperdoll2();
      const source = stored.library.nodes.find(node => node.id === stored.library.draft.sourceId);
      check(source && JSON.stringify(source.snapshot) === JSON.stringify(window.Paperdoll2Core.snapshot(
        stored.library.draft.pose, stored.library.draft.visibility, stored.library.draft.attachments
      )), 'disk draft still matches its saved source');
      return {revision: stored.revision, activeAction: stored.library.activeTimelineId, draftSource: stored.library.draft.sourceId};
    })()`);

    await win.loadFile(html);
    const reloaded = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check(!$('sf-save').disabled, 'paperdoll PRO reloaded');
      check($('sf-save').textContent.trim() === '保存姿势', 'pose remains clean after reload');
      document.querySelector('[data-open="pose_b"]').click();
      await wait(80);
      check(!$('sf-dialog').open, 'switching pose after scrub and reload has no prompt');
      $('sf-view-timeline').click();
      check($('sf-save-timeline').textContent.trim() === '保存动作', 'action remains clean after reload');
      $('sf-view-skeleton').click();

      // An actual pose edit must still be protected.
      const facing = $('sf-facing');
      facing.value = '20';
      facing.dispatchEvent(new Event('input', {bubbles: true}));
      facing.dispatchEvent(new Event('change', {bubbles: true}));
      check($('sf-save').textContent.trim() === '保存姿势 *', 'real pose edit is dirty');
      document.querySelector('[data-open="pose_a"]').click();
      await wait(80);
      check($('sf-dialog').open && $('sf-dialog-title').textContent === '当前姿势尚未保存到姿势库',
        'real pose edit prompts before switching');
      document.querySelector('#sf-dialog-buttons [data-result="cancel"]').click();
      await wait(50);
      check(!$('sf-dialog').open, 'pose prompt can be cancelled');
      $('sf-save').click();
      await wait(600);
      check($('sf-save').textContent.trim() === '保存姿势', 'saving real pose edit clears dirty state');

      // An actual action edit must also remain protected.
      $('sf-view-timeline').click();
      const duration = $('sf-duration');
      duration.value = String(Number(duration.value) + 100);
      duration.dispatchEvent(new Event('change', {bubbles: true}));
      check($('sf-save-timeline').textContent.trim() === '保存动作 *', 'real action edit is dirty');
      $('sf-action-picker-toggle').click();
      document.querySelector('[data-action-select="action_b"]').click();
      await wait(80);
      check($('sf-dialog').open && $('sf-dialog-title').textContent === '当前动作尚未保存',
        'real action edit prompts before switching');
      document.querySelector('#sf-dialog-buttons [data-result="cancel"]').click();
      await wait(50);
      $('sf-save-timeline').click();
      await wait(600);
      check($('sf-save-timeline').textContent.trim() === '保存动作',
        'saving the edited action clears its dirty marker');
      const saved = await window.jiuzhouNative.loadPaperdoll2();
      const active = saved.library.timelineActions.find(action => action.id === saved.library.activeTimelineId);
      check(active?.timeline.duration === Number(duration.value) &&
        JSON.stringify(active.timeline) === JSON.stringify(saved.library.timeline),
        'saved action and working timeline match on disk');
      return {posePrompt: true, actionPrompt: true, actionSave: true};
    })()`);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({passed: true, navigated, reloaded}));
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
