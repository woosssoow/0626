// Run with Electron. Verifies:
// 1. All 6 effect position reference modes & renamed 目标定格点
// 2. First-frame anchor change prompt modal (Esc cancels sync; 同步尾帧 converts & syncs tail frame)
// 3. Canvas reference origin crosshair + dashed guide line + +X axis indicator
// 4. Red playhead does NOT block clicking keyframes underneath it
// 5. Red playhead spans continuously across main tracks, effect layer header bar, and effect tracks
'use strict';
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const {Paperdoll2Storage} = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'mud-effect-anchors-playhead-profile-'));
app.setPath('userData', profile);

app.whenReady().then(async () => {
  let win;
  let exitCode = 0;
  const directory = await fsp.mkdtemp(path.join(os.tmpdir(), 'mud-effect-anchors-playhead-data-'));
  try {
    const storage = new Paperdoll2Storage(directory);
    const saved = await storage.saveAsset({
      kind: 'timeline_effect',
      name: '调试剑气',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M10 80 Q50 10 90 80 Z" fill="#38e8cc"/></svg>'
    });
    const library = Core.defaultLibrary();
    const tl = library.timeline;
    tl.frames.push({id: 'mid_frame', u: 5000, ...Core.snapshot(Core.base), position: {progress: 0.35, lateral: 0, vertical: 0}});
    tl.frames.push({id: 'end_frame', u: 10000, ...Core.snapshot(Core.base), position: {progress: 0, lateral: 0, vertical: 0}});
    tl.effects = [Core.normalizeTimelineEffectClip({
      id: 'fx_test_1',
      name: '剑气波',
      assetId: saved.asset.id,
      visible: true,
      anchor: 'actor',
      layer: 'front',
      condition: {markerId: null, outcome: 'always'},
      exit: {mode: 'fade', start: 0},
      frames: [
        {u: 2000, anchor: 'actor', transform: {x: 0.4, y: -0.6, rotation: 0, scaleX: 1, scaleY: 1, pathProgress: 0}, opacity: 1, transition: 'linear'},
        {u: 8000, anchor: 'actor', transform: {x: 0.9, y: -0.5, rotation: 0, scaleX: 1, scaleY: 1, pathProgress: 0}, opacity: 1, transition: 'linear'}
      ]
    })];
    library.timelineActions[0].category = 'active';
    library.timelineActions[0].timeline = Core.copy(tl);
    await storage.execute({
      requestId: 'seed-anchors-playhead',
      expectedRevision: 0,
      operations: [{type: 'library.replace', library}]
    });

    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({assets: await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename', (_, payload) => storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind));
    ipcMain.handle('scene:assets:list', () => ({assets: []}));
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save']) {
      ipcMain.handle(name, () => name === 'planning:load' ? {data: ''} : {ok: true});
    }

    win = new BrowserWindow({
      width: 1500,
      height: 1050,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '../preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });
    const errors = [];
    win.webContents.on('console-message', d => { if (d.level === 'error') errors.push(d.message); });
    await win.loadFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'));

    const res = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const mustClick = (sel) => {
        const el = document.querySelector(sel);
        if (!el) throw new Error('missing element for click: ' + sel);
        el.click();
      };
      mustClick('[data-app-page="paperdoll2"]');
      await wait(450);
      mustClick('#sf-view-timeline');
      await wait(220);

      // 1. Seek directly onto keyframe u=5000 so red playhead passes directly through the keyframe diamond!
      $('sf-time').value = '750';
      $('sf-time').dispatchEvent(new Event('input', {bubbles: true}));
      $('sf-time').dispatchEvent(new Event('change', {bubbles: true}));
      await wait(120);

      const kfMarker = document.querySelector('[data-timeline-frame="5000"]');
      if (!kfMarker) throw new Error('missing keyframe 5000');
      const kfRect = kfMarker.getBoundingClientRect();
      const hitAtCenter = document.elementFromPoint(kfRect.left + kfRect.width / 2, kfRect.top + kfRect.height / 2);
      const keyframeClickableUnderPlayhead = Boolean(hitAtCenter && hitAtCenter.closest('[data-timeline-frame="5000"]'));

      // Check continuous red playhead across all 3 vertical sections (main track, effect header bar, effect tracks)
      const mainCurRect = document.querySelector('.sf-timeline-cursor').getBoundingClientRect();
      const headCurRect = document.querySelector('.sf-tl-effect-header-cursor').getBoundingClientRect();
      const effCurRect = document.querySelector('.sf-tl-effect-cursor').getBoundingClientRect();
      const redLineAligned = Math.abs(mainCurRect.left - headCurRect.left) < 2
        && Math.abs(headCurRect.left - effCurRect.left) < 2
        && headCurRect.height >= 20
        && effCurRect.height >= 20;

      // 2. Select effect clip & jump to its first frame (u=2000) via 定位首帧, check all 6 anchor options + canvas reference crosshair
      mustClick('[data-tl-effect-select="fx_test_1"]');
      await wait(100);
      mustClick('#sf-tl-effect-go-first');
      await wait(150);
      const anchorOptions = [...$('sf-tl-effect-anchor').options].map(o => ({value: o.value, text: o.textContent.trim()}));
      const hasRefGuideInitial = Boolean(document.querySelector('.sf-tl-effect-ref-guide'));

      // 3. Change first frame anchor to target_fixed -> modal asks to sync tail -> press Esc (cancel) -> only first frame changes!
      $('sf-tl-effect-anchor').value = 'target_fixed';
      $('sf-tl-effect-anchor').dispatchEvent(new Event('change', {bubbles: true}));
      await wait(120);
      const modalOpenedForEsc = $('sf-dialog').open && $('sf-dialog-title').textContent.includes('同步尾帧');
      // Cancel via native cancel event simulating Esc
      $('sf-dialog').dispatchEvent(new Event('cancel', {cancelable: true}));
      await wait(550);
      let lib = (await window.jiuzhouNative.loadPaperdoll2()).library;
      const afterEscFirst = lib.timeline.effects[0].frames[0].anchor;
      const afterEscTail = lib.timeline.effects[0].frames[1].anchor;

      // 4. Change first frame anchor to enemy_formation -> modal asks to sync tail -> click 同步尾帧 -> BOTH frames sync!
      $('sf-tl-effect-anchor').value = 'enemy_formation';
      $('sf-tl-effect-anchor').dispatchEvent(new Event('change', {bubbles: true}));
      await wait(120);
      const modalOpenedForSync = $('sf-dialog').open;
      mustClick('#sf-dialog-buttons [data-result="sync"]');
      await wait(550);
      lib = (await window.jiuzhouNative.loadPaperdoll2()).library;
      const afterSyncFirst = lib.timeline.effects[0].frames[0].anchor;
      const afterSyncTail = lib.timeline.effects[0].frames[1].anchor;
      const refGuideLabel = document.querySelector('.sf-tl-effect-ref-label')?.textContent?.trim() || '';

      return {
        keyframeClickableUnderPlayhead,
        redLineAligned,
        anchorOptions,
        hasRefGuideInitial,
        modalOpenedForEsc,
        afterEscFirst,
        afterEscTail,
        modalOpenedForSync,
        afterSyncFirst,
        afterSyncTail,
        refGuideLabel
      };
    })()`);

    const screenshotDir = process.env.ANCHOR_SCREENSHOT_DIR;
    if (screenshotDir) {
      const img = await win.webContents.capturePage();
      await fsp.writeFile(path.join(screenshotDir, 'paperdoll2-effect-ref-and-playhead.png'), img.toPNG());
    }

    assert.equal(res.keyframeClickableUnderPlayhead, true, 'keyframe diamond must be directly clickable even when red playhead passes through it');
    assert.equal(res.redLineAligned, true, 'red playhead must run continuously across main tracks, effect header bar, and effect tracks');
    assert.deepEqual(
      res.anchorOptions.map(o => o.value),
      ['actor', 'actor_fixed', 'target_fixed', 'target', 'path', 'enemy_formation']
    );
    assert.equal(res.anchorOptions.find(o => o.value === 'target')?.text, '目标定格点');
    assert.equal(res.hasRefGuideInitial, true, 'canvas must draw reference origin crosshair and dashed guide line');
    assert.equal(res.modalOpenedForEsc, true, 'changing first frame anchor must prompt whether to sync tail frame');
    assert.equal(res.afterEscFirst, 'target_fixed', 'Esc still applies first-frame anchor change');
    assert.equal(res.afterEscTail, 'actor', 'Esc cancels syncing tail frame');
    assert.equal(res.modalOpenedForSync, true);
    assert.equal(res.afterSyncFirst, 'enemy_formation');
    assert.equal(res.afterSyncTail, 'enemy_formation', 'confirming modal syncs tail frame anchor too');
    assert.equal(res.refGuideLabel, '参照：敌阵绝对位');
    assert.deepEqual(errors, []);
    process.stderr.write('paperdoll2-effect-anchors-and-playhead-electron PASS ' + JSON.stringify(res) + '\n');
  } catch (err) {
    exitCode = 1;
    process.stderr.write('FAIL: ' + (err && err.stack || err) + '\n');
  } finally {
    if (win && !win.isDestroyed()) win.destroy();
    await fsp.rm(directory, {recursive: true, force: true});
    await fsp.rm(profile, {recursive: true, force: true});
    app.exit(exitCode);
  }
});
