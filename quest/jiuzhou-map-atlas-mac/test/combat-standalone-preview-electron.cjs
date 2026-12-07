// Run with Electron. Verifies standalone mobile client preview BrowserWindow,
// live IPC sync from main window, always-on-top pin, hide/reopen state & static main mode.
'use strict';

const {app, BrowserWindow, ipcMain} = require('electron');
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');
const {Paperdoll2Storage} = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', path.join(os.tmpdir(), 'mud-combat-standalone-preview-test'));

app.whenReady().then(async () => {
  let mainWin, previewWin, dir;
  try {
    dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-standalone-preview-'));
    const storage = new Paperdoll2Storage(dir);
    const lib = Core.defaultLibrary();
    await storage.execute({requestId: 'seed-standalone', expectedRevision: 0, operations: [{type: 'library.replace', library: lib}]});

    let pinned = true;
    let latestSnapshot = null;
    let latestSceneUi = null;
    let previewVisible = false;
    const previewState = () => ({open: Boolean(previewWin && !previewWin.isDestroyed() && previewVisible), pinned});
    const sendWindowState = () => {
      const payload = previewState();
      if (mainWin && !mainWin.isDestroyed()) mainWin.webContents.send('combat-preview:window-state', payload);
      if (previewWin && !previewWin.isDestroyed()) previewWin.webContents.send('combat-preview:window-state', payload);
    };

    const ensurePreviewWin = async () => {
      if (previewWin && !previewWin.isDestroyed()) return previewWin;
      previewWin = new BrowserWindow({
        width: 414, height: 988, show: false, alwaysOnTop: pinned,
        webPreferences: {preload: path.join(__dirname, '../preload.js'), contextIsolation: true, nodeIntegration: false}
      });
      await previewWin.loadFile(path.join(__dirname, '../assets/combat-client-preview.html'));
      if (latestSnapshot) previewWin.webContents.send('combat-preview:sync', latestSnapshot);
      if (latestSceneUi) previewWin.webContents.send('combat-preview:scene-ui', latestSceneUi);
      previewWin.webContents.send('combat-preview:window-state', previewState());
      return previewWin;
    };

    ipcMain.handle('planning:load', () => ({data: ''}));
    ipcMain.handle('planning:save', () => ({ok: true}));
    ipcMain.handle('ai:status', () => ({mode: 'disabled'}));
    ipcMain.handle('icons:save', () => ({ok: true}));
    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:assets:list', async () => ({assets: []}));
    ipcMain.handle('paperdoll2:assets:load', () => ({error: 'missing'}));
    ipcMain.handle('scene:assets:list', async () => ({assets: []}));
    ipcMain.handle('scene:assets:load', () => ({error: 'missing'}));

    ipcMain.handle('combat-preview:toggle', async (_, snapshot) => {
      if (snapshot) latestSnapshot = snapshot;
      if (previewVisible) {
        previewVisible = false;
        previewWin?.webContents.send('combat-preview:visibility', false);
        sendWindowState();
        return previewState();
      }
      await ensurePreviewWin();
      previewVisible = true;
      if (latestSnapshot) previewWin.webContents.send('combat-preview:sync', latestSnapshot);
      previewWin.webContents.send('combat-preview:visibility', true);
      sendWindowState();
      return previewState();
    });
    ipcMain.handle('combat-preview:hide', () => {
      previewVisible = false;
      previewWin?.webContents.send('combat-preview:visibility', false);
      sendWindowState();
      return previewState();
    });
    ipcMain.handle('combat-preview:set-pinned', (_, next) => {
      pinned = Boolean(next);
      previewWin?.setAlwaysOnTop(pinned, 'floating');
      sendWindowState();
      return previewState();
    });
    ipcMain.handle('combat-preview:open', async (_, snapshot) => {
      if (snapshot) latestSnapshot = snapshot;
      await ensurePreviewWin();
      previewVisible = true;
      if (latestSnapshot) previewWin.webContents.send('combat-preview:sync', latestSnapshot);
      if (latestSceneUi) previewWin.webContents.send('combat-preview:scene-ui', latestSceneUi);
      previewWin.webContents.send('combat-preview:visibility', true);
      sendWindowState();
      return previewState();
    });
    ipcMain.handle('combat-preview:get-state', () => ({...previewState(), snapshot: latestSnapshot, sceneUi: latestSceneUi}));
    ipcMain.handle('combat-preview:sync-to-preview', (_, snapshot) => {
      latestSnapshot = snapshot;
      if (previewWin && !previewWin.isDestroyed()) previewWin.webContents.send('combat-preview:sync', latestSnapshot);
      return {ok: true};
    });
    ipcMain.handle('combat-preview:scene-update', (_, scene) => {
      mainWin?.webContents.send('combat-preview:scene-from-preview', scene);
      return {ok: true};
    });
    ipcMain.handle('combat-preview:scene-ui', (event, payload) => {
      const {command, ...persisted} = payload || {};
      latestSceneUi = {...(latestSceneUi || {}), ...persisted};
      const fromPreview = Boolean(previewWin && !previewWin.isDestroyed() && event.sender === previewWin.webContents);
      const target = fromPreview ? mainWin : previewWin;
      if (target && !target.isDestroyed()) {
        target.webContents.send('combat-preview:scene-ui', command ? {...latestSceneUi, command} : latestSceneUi);
      }
      return {ok: true};
    });

    mainWin = new BrowserWindow({
      width: 1400, height: 900, show: false,
      webPreferences: {preload: path.join(__dirname, '../preload.js'), contextIsolation: true, nodeIntegration: false}
    });
    const errors = [];
    mainWin.webContents.on('console-message', d => { if (d.level === 'error') errors.push('main:' + d.message); });
    await mainWin.loadFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'));

    const mainCheck = await mainWin.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const navOrder = [...document.querySelectorAll('.app-shell-nav [data-app-page]')].map(el => el.dataset.appPage);
      document.querySelector('[data-app-page="combat"]').click();
      await wait(300);
      const root = document.getElementById('combat-simulator-root');
      const tabOrder = [...root.querySelectorAll('.combat-inspector-tabs [data-tab]')].map(el => el.dataset.tab);
      const staticMode = root.classList.contains('combat-planner-static-mode');
      const runDisplay = getComputedStyle(root.querySelector('.combat-controlbar [data-action="toggle-run"]')).display;
      const stepDisplay = getComputedStyle(root.querySelector('.combat-controlbar [data-action="step"]')).display;
      const speedDisplay = getComputedStyle(root.querySelector('.combat-controlbar .combat-speed-control')).display;
      const quickDisplay = getComputedStyle(root.querySelector('.combat-controlbar [data-action="run-to-end"]')).display;
      root.querySelector('.combat-inspector-tabs [data-tab="scene"]').click();
      await wait(120);
      const scenePaneVisible = !root.querySelector('.combat-inspector-scene-pane').hidden
        && Boolean(root.querySelector('.combat-inspector-scene-pane .combat-scene-panel'));
      const scenePanelDisplay = getComputedStyle(root.querySelector('.combat-inspector-scene-pane .combat-scene-panel')).display;
      root.querySelector('[data-action="toggle-client-preview"]').click();
      await wait(450);
      const toggleTextAfterOpen = root.querySelector('[data-action="toggle-client-preview"]').textContent.trim();
      const mainClientPreview = root.classList.contains('client-preview-active');
      return {navOrder, tabOrder, scenePaneVisible, scenePanelDisplay, staticMode, runDisplay, stepDisplay, speedDisplay, quickDisplay, toggleTextAfterOpen, mainClientPreview};
    })()`);

    assert.deepEqual(mainCheck.navOrder, ['combat', 'paperdoll2', 'martial', 'buffs', 'items', 'formulas', 'map'], 'top nav includes all planner pages in expected order');
    assert.deepEqual(mainCheck.tabOrder, ['scene', 'stats', 'log', 'batch'], 'scene layers tab is placed first in right inspector');
    assert.equal(mainCheck.scenePaneVisible, true, 'main inspector mounts scene layers panel');
    assert.notEqual(mainCheck.scenePanelDisplay, 'none', 'scene layers panel is visible in main inspector');
    assert.equal(mainCheck.staticMode, true, 'main window enters static planner mode');
    assert.equal(mainCheck.runDisplay, 'none', 'main window hides real-time Start button');
    assert.equal(mainCheck.stepDisplay, 'none', 'main window hides Step button');
    assert.equal(mainCheck.speedDisplay, 'none', 'main window hides desktop Speed selector');
    assert.notEqual(mainCheck.quickDisplay, 'none', 'main window keeps Quick Resolve button');
    assert.equal(mainCheck.mainClientPreview, false, 'main window stays in planner view instead of overlay');
    assert.equal(mainCheck.toggleTextAfterOpen, '隐藏手机预览');
    assert.ok(previewWin && !previewWin.isDestroyed(), 'standalone preview window was created');

    previewWin.webContents.on('console-message', d => { if (d.level === 'error') errors.push('preview:' + d.message); });
    const previewCheck = await previewWin.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      await wait(250);
      const root = document.getElementById('combat-simulator-root');
      const active = root.classList.contains('client-preview-active');
      const pinBtn = root.querySelector('[data-action="toggle-preview-pin"]');
      const exitBtn = root.querySelector('[data-action="exit-client-preview"]');
      const pinVisible = Boolean(pinBtn && !pinBtn.hidden);
      const initialPinPressed = pinBtn?.getAttribute('aria-pressed');
      const initialPinText = pinBtn?.textContent.trim();
      const exitText = exitBtn?.textContent.trim();
      const unitCount = root.querySelectorAll('.combat-unit-card').length;
      const hasScenePanelInPreview = Boolean(root.querySelector('.combat-scene-panel'));
      // Toggle off then back on to verify both states work
      pinBtn.click();
      await wait(120);
      const pinPressedAfterOff = pinBtn.getAttribute('aria-pressed');
      pinBtn.click();
      await wait(120);
      const pinPressedAfterOn = pinBtn.getAttribute('aria-pressed');
      // Start battle inside standalone window, then hide and verify it pauses.
      root.querySelector('.combat-client-preview-tools [data-action="toggle-run"]').click();
      await wait(120);
      const runLabelBeforeHide = root.querySelector('.combat-client-preview-tools [data-action="toggle-run"]').textContent.trim();
      return {active, pinVisible, initialPinPressed, initialPinText, pinPressedAfterOff, pinPressedAfterOn, exitText, unitCount, hasScenePanelInPreview, runLabelBeforeHide};
    })()`);

    assert.equal(previewCheck.active, true, 'standalone window starts in client-preview-active');
    assert.equal(previewCheck.hasScenePanelInPreview, false, 'standalone preview window omits scene layer panel UI');
    assert.equal(previewCheck.pinVisible, true, 'pin button is visible in standalone window');
    assert.equal(previewCheck.initialPinPressed, 'true', 'pin defaults to enabled');
    assert.equal(previewCheck.initialPinText, '📌 已置顶', 'pin label defaults to 已置顶');
    assert.equal(previewCheck.pinPressedAfterOff, 'false', 'pin button toggles off');
    assert.equal(previewCheck.pinPressedAfterOn, 'true', 'pin button toggles back on');
    assert.equal(previewCheck.exitText, '隐藏窗口');
    assert.ok(previewCheck.unitCount >= 2, 'standalone window synced units from main window');
    assert.equal(previewWin.isAlwaysOnTop(), true, 'Electron BrowserWindow alwaysOnTop enabled');
    assert.equal(previewCheck.runLabelBeforeHide, '暂停', 'battle runs independently inside standalone window');

    // Toggle "显示站位" from main window's Scene Layers tab and verify markers appear in standalone preview window!
    await mainWin.webContents.executeJavaScript(`(async () => {
      document.querySelector('.combat-inspector-scene-pane [data-scene-action="toggle-positions"]').click();
      await new Promise(r => setTimeout(r, 180));
    })()`);
    const previewPositionsAfterMainToggle = await previewWin.webContents.executeJavaScript(
      `document.querySelectorAll('#combat-simulator-root .combat-scene-position-marker').length`
    );
    assert.equal(previewPositionsAfterMainToggle, 18, 'toggling 显示站位 in main inspector displays 18 formation markers in standalone preview window');
    await mainWin.webContents.executeJavaScript(`(async () => {
      document.querySelector('.combat-inspector-scene-pane [data-scene-action="toggle-positions"]').click();
      await new Promise(r => setTimeout(r, 150));
    })()`);
    const previewPositionsOff = await previewWin.webContents.executeJavaScript(
      `document.querySelectorAll('#combat-simulator-root .combat-scene-position-marker').length`
    );
    assert.equal(previewPositionsOff, 0, 'turning off 显示站位 in main inspector clears markers in standalone preview window');
    // Restart battle before testing hide-pause behavior (turning on positions paused it as expected).
    await previewWin.webContents.executeJavaScript(`(async () => {
      document.querySelector('.combat-client-preview-tools [data-action="toggle-run"]').click();
      await new Promise(r => setTimeout(r, 120));
    })()`);

    // Toggle hide from main window & verify standalone window pauses and stays alive.
    await mainWin.webContents.executeJavaScript(`(async () => {
      document.querySelector('[data-action="toggle-client-preview"]').click();
      await new Promise(r => setTimeout(r, 150));
    })()`);
    const pausedAfterHide = await previewWin.webContents.executeJavaScript(
      `document.querySelector('.combat-client-preview-tools [data-action="toggle-run"]').textContent.trim()`
    );
    assert.equal(previewVisible, false, 'second toggle hides standalone window');
    assert.equal(pausedAfterHide, '继续', 'hiding standalone window pauses its running battle');

    // Verify main window quick resolve finishes cleanly without errors.
    const quickResolveStatus = await mainWin.webContents.executeJavaScript(`(async () => {
      const root = document.getElementById('combat-simulator-root');
      root.querySelector('[data-action="run-to-end"]').click();
      await new Promise(r => setTimeout(r, 350));
      return root.querySelector('.combat-status').textContent.trim();
    })()`);
    assert.match(quickResolveStatus, /已结束/, 'main window quick resolve completes battle');
    assert.deepEqual(errors, [], 'no console errors in main or standalone preview window');

    console.log(JSON.stringify({passed: true, mainCheck, previewCheck, pausedAfterHide, quickResolveStatus}));
    previewWin?.destroy();
    mainWin?.destroy();
    await fs.rm(dir, {recursive: true, force: true});
    app.exit(0);
  } catch (error) {
    console.error(error);
    previewWin?.destroy();
    mainWin?.destroy();
    if (dir) await fs.rm(dir, {recursive: true, force: true}).catch(() => {});
    app.exit(1);
  }
});
