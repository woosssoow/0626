// Run with Electron. Covers live pose links through the actual PRO editor and storage.
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll2-pose-link-profile-'));
app.setPath('userData', profile);

function seedLibrary() {
  const library = Core.defaultLibrary();
  const pose = Core.snapshot({...Core.base, yaw: 0}, Core.defaultVisibility(), [{
    id: 'weapon_a', assetId: 'missing_asset', kind: 'weapon', name: '测试武器', visible: true,
    binding: {mode: 'free'}, transform: {x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1}
  }]);
  library.nodes = [
    {id: 'pose_a', type: 'pose', name: '测试姿势_长剑攻击第一段蓄力动作', parentId: null, visible: true, snapshot: pose},
    {id: 'group_unarmed', type: 'group', name: '空手动作', parentId: null, visible: true, expanded: true},
    {id: 'group_nested', type: 'group', name: '冲刺', parentId: 'group_unarmed', visible: true, expanded: false},
    {id: 'pose_empty', type: 'pose', name: '空手冲刺', parentId: 'group_nested', visible: true,
      snapshot: Core.snapshot({...Core.base, yaw: 10}, Core.defaultVisibility(), [])},
    {id: 'group_closed', type: 'group', name: '其他姿势', parentId: null, visible: true, expanded: false}
  ];
  library.draft = {...Core.copy(pose), name: '测试姿势_长剑攻击第一段蓄力动作', parentId: null, sourceId: 'pose_a'};
  const actionA = Core.defaultTimeline();
  actionA.name = '动作 A';
  actionA.frames[0] = {...actionA.frames[0], ...Core.snapshot({...Core.base, yaw: -20})};
  const actionB = Core.defaultTimeline();
  actionB.name = '动作 B';
  actionB.frames[0] = {...actionB.frames[0], ...Core.copy(pose), poseId: 'pose_a', poseLink: false};
  library.timeline = actionA;
  library.timelineActions = [
    {id: 'action_a', name: '动作 A', category: 'active', parentId: null, timeline: Core.copy(actionA)},
    {id: 'action_b', name: '动作 B', category: 'active', parentId: null, timeline: Core.copy(actionB)}
  ];
  library.activeTimelineId = 'action_a';
  Core.validateLibrary(library);
  return library;
}

app.whenReady().then(async () => {
  let win;
  let directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-pose-link-ui-'));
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
    const result = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for (let i = 0; i < 30 && $('sf-save').disabled; i++) await wait(50);
      check(!$('sf-save').disabled, 'PRO editor loaded');
      $('sf-view-timeline').click();
      const selector = $('sf-frame-pose');
      selector.value = 'pose_a';
      selector.dispatchEvent(new Event('change', {bubbles: true}));
      check(!$('sf-frame-pose-link'), 'follow-pose checkbox is removed');
      check(selector.value === 'pose_a', 'selecting a saved pose links the frame by poseId');
      const picker = $('sf-frame-pose-picker-toggle');
      check(picker.getBoundingClientRect().width >= 280, 'visible pose picker is wider than the old 160px control');
      check(picker.textContent.includes('测试姿势_长剑攻击第一段蓄力动作'), 'visible picker names the selected pose');
      picker.click();
      check(!$('sf-frame-pose-picker').hidden, 'visual folder pose gallery modal opens');
      check($('sf-frame-pose-breadcrumb').textContent.includes('全部姿势'), 'breadcrumb shows root path');
      // Selecting pose_a (root pose) opens root folder showing folder cards and pose thumbnails.
      const unarmedFolder = $('sf-frame-pose-tree').querySelector('[data-frame-pose-folder="group_unarmed"]');
      check(unarmedFolder, 'unarmed folder card appears in root view');
      unarmedFolder.click();
      check($('sf-frame-pose-breadcrumb').textContent.includes('空手动作'), 'breadcrumb shows entered folder');
      const nestedFolder = $('sf-frame-pose-tree').querySelector('[data-frame-pose-folder="group_nested"]');
      check(nestedFolder, 'nested folder appears inside parent folder');
      nestedFolder.click();
      check($('sf-frame-pose-breadcrumb').textContent.includes('冲刺'), 'breadcrumb shows nested folder path');
      check($('sf-frame-pose-tree').querySelector('[data-frame-pose-select="pose_empty"] .sf-pose-thumb-svg'), 'pose card inside nested folder renders visual SVG thumbnail');
      // Global search finds poses across folders
      const search = $('sf-frame-pose-search');
      search.value = '测试姿势_长剑攻击';
      search.dispatchEvent(new Event('input', {bubbles: true}));
      check($('sf-frame-pose-tree').querySelector('[data-frame-pose-select="pose_a"]'), 'global search finds matching pose across folders');
      // Close button closes modal
      $('sf-frame-pose-close').click();
      check($('sf-frame-pose-picker').hidden, 'close button dismisses pose gallery modal');
      check(selector.selectedOptions[0].textContent === '测试姿势_长剑攻击第一段蓄力动作', 'long pose name is present in full');
      check($('sf-frames').textContent.includes('测试姿势_长剑攻击第一段蓄力动作'), 'linked pose name is shown in timeline');
      check($('sf-weapons').textContent.includes('测试武器'), 'first selection brings the source attachment into an empty frame');

      // The action editor displays the source weapon without allowing edits.
      check($('sf-weapon-eye').disabled && $('sf-weapon-add').disabled, 'weapon controls are unavailable in timeline mode');
      $('sf-weapon-eye').dispatchEvent(new Event('click', {bubbles: true}));
      check(selector.value === 'pose_a', 'blocked weapon edit keeps the pose reference');

      // Bone edits on a single frame turn it into a standalone snapshot.
      const facing = $('sf-facing');
      facing.value = '33';
      facing.dispatchEvent(new Event('input', {bubbles: true}));
      facing.dispatchEvent(new Event('change', {bubbles: true}));
      $('sf-record').click();
      check(selector.value === '', 'single-frame bone edit clears the source pose reference');
      selector.value = 'pose_a';
      selector.dispatchEvent(new Event('change', {bubbles: true}));
      check(selector.value === 'pose_a', 'reselecting the pose restores the reference');
      check($('sf-weapons').textContent.includes('测试武器'), 'reselecting the pose restores the source weapon');
      $('sf-save-timeline').click();
      await wait(600);
      let stored = await window.jiuzhouNative.loadPaperdoll2();
      check(stored.library.timelineActions.find(a => a.id === 'action_a').timeline.frames[0].poseId === 'pose_a',
        'saved action keeps the pose reference');
      check(stored.library.timelineActions.every(a => !('poseLink' in a.timeline.frames[0])),
        'legacy poseLink flags are removed');
      check(stored.library.timeline.frames[0].attachments[0].visible === true,
        'blocked action weapon edit leaves the source attachment visible');
      const beforePreview = $('sf-timeline-preview').querySelector('[data-pose-preview]')?.outerHTML;
      check(beforePreview, 'timeline pose preview exists');

      $('sf-view-skeleton').click();
      facing.value = '55';
      facing.dispatchEvent(new Event('input', {bubbles: true}));
      facing.dispatchEvent(new Event('change', {bubbles: true}));
      document.querySelector('#sf-weapons [data-weapon-select="weapon_a"]').click();
      $('sf-weapon-x').value = '17';
      $('sf-weapon-x').dispatchEvent(new Event('change', {bubbles: true}));
      $('sf-save').click();
      await wait(650);
      stored = await window.jiuzhouNative.loadPaperdoll2();
      const work = stored.library.timeline.frames[0];
      const actionFrames = stored.library.timelineActions.map(a => a.timeline.frames[0]);
      check(stored.library.nodes.find(n => n.id === 'pose_a').snapshot.pose.yaw === 55, 'source pose saved');
      check(work.pose.yaw === 55 && actionFrames.every(frame => frame.pose.yaw === 55),
        'working timeline and all saved actions update immediately');
      check(work.attachments[0].transform.x === 17 && actionFrames.every(frame => frame.attachments[0].transform.x === 17),
        'source weapon position updates the working and saved actions immediately');
      $('sf-view-timeline').click();
      await wait(80);
      const afterPreview = $('sf-timeline-preview').querySelector('[data-pose-preview]')?.outerHTML;
      check(afterPreview && afterPreview !== beforePreview, 'timeline preview shows the updated bone');
      check(selector.value === 'pose_a', 'pose reference remains selected after source save');
      picker.click();
      search.value = '空手';
      search.dispatchEvent(new Event('input', {bubbles: true}));
      check(!$('sf-frame-pose-tree').querySelector('[data-frame-pose-select=""]'), 'search excludes the unrelated draft option');
      check($('sf-frame-pose-tree').querySelector('[data-frame-pose-select="pose_empty"]'), 'search finds a pose within its group');
      search.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', bubbles: true}));
      check(selector.value === 'pose_empty', 'the frame now references the unarmed pose');
      check(!$('sf-weapons').textContent.includes('测试武器'), 'switching to an unarmed pose clears the source weapon');
      check(!$('sf-timeline-preview').querySelector('[data-weapon="weapon_a"]'), 'the old weapon is absent from the timeline preview');
      $('sf-save-timeline').click();
      await wait(600);
      stored = await window.jiuzhouNative.loadPaperdoll2();
      const unarmed = stored.library.timelineActions.find(a => a.id === 'action_a').timeline.frames[0];
      check(unarmed.poseId === 'pose_empty' && !unarmed.attachments.some(item => item.kind === 'weapon'),
        'saved action keeps the unarmed frame free of the old weapon');
      return {yaw: work.pose.yaw, savedActions: actionFrames.length, weaponX: work.attachments[0].transform.x,
        unarmedFrameWeapons: unarmed.attachments.filter(item => item.kind === 'weapon').length};
    })()`);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({passed: true, result}));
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
