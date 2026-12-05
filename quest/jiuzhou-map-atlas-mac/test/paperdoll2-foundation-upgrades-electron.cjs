'use strict';
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-upgrades-profile'));
app.whenReady().then(async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-upgrades-'));
  const storage = new Paperdoll2Storage(dir);
  await fs.mkdir(storage.historyDirectory, {recursive: true});
  await fs.writeFile(path.join(storage.historyDirectory, `${Date.now()}-abcdef123456.json`), '{"snapshot":1}');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 20"><rect width="100" height="20" fill="#e11d48"/></svg>';
  await storage.saveAsset({kind: 'weapon', name: '测试长剑', svg});

  ipcMain.handle('paperdoll2:load', () => storage.load());
  ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
  ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({assets: await storage.listAssets(kind || 'weapon')}));
  ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind || 'weapon'));
  ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
  ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind || 'weapon'));
  ipcMain.handle('archives:list', async () => ({
    paperdoll2: {...(await storage.listBackups()), primaryFile: {exists: true, fileName: 'paperdoll2-library.json', bytes: 1234, dateText: '2026-12-04 12:00:00'}},
    planning: {items: [], totalCount: 0, totalBytes: 0, primaryFile: {exists: false, fileName: 'jiuzhou-planning.json', bytes: 0, dateText: '—'}, rules: {dailyLimit: 5, totalLimit: 30}}
  }));
  ipcMain.handle('archives:delete', async (_, payload) => storage.deleteBackups(payload?.targets || []));
  ipcMain.handle('archives:prune', async () => ({ok: true, ...(await storage.pruneBackups())}));
  for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save', 'scene:assets:list']) {
    ipcMain.handle(name, () => name === 'planning:load' ? {data: ''} : name === 'scene:assets:list' ? {assets: []} : {ok: true});
  }

  const win = new BrowserWindow({
    width: 1440,
    height: 1050,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, '../preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  try {
    await win.loadFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'));
    const res = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id), wait = ms => new Promise(r => setTimeout(r, ms));
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(500);

      // 1) Verify 360° yaw toggle default OFF -> ON with 5 presets (-180, -90, 0, 90, 180)
      const toggle = $('sf-allow-full-yaw');
      const slider = $('sf-facing');
      const visiblePresetsBefore = [...document.querySelectorAll('#paperdoll2-root [data-yaw]')].filter(b => !b.hidden).map(b => Number(b.dataset.yaw));
      const minBefore = slider.min, maxBefore = slider.max;
      toggle.checked = true;
      toggle.dispatchEvent(new Event('change', {bubbles: true}));
      await wait(300);
      const visiblePresetsAfter = [...document.querySelectorAll('#paperdoll2-root [data-yaw]')].filter(b => !b.hidden).map(b => Number(b.dataset.yaw));
      const minAfter = slider.min, maxAfter = slider.max;
      document.querySelector('#paperdoll2-root [data-yaw="-180"]').click();
      await wait(200);
      const yawLabelAtBack = $('sf-facing-value').textContent;

      // 2) Verify weapon depthLayer dropdown & body interleaving
      document.querySelector('#paperdoll2-root [data-yaw="90"]').click();
      await wait(150);
      $('sf-weapon-add').click();
      await wait(200);
      const depthSelect = $('sf-weapon-depth-layer');
      const followDisabledWhenFree = depthSelect.querySelector('option[value="follow_socket"]').disabled;
      depthSelect.value = 'between_torso_and_near';
      depthSelect.dispatchEvent(new Event('change', {bubbles: true}));
      await wait(200);
      const stageChildren = [...$('sf-stage').children].map(n => n.classList.contains('sf-weapon') ? 'weapon' : n.classList.contains('paperdoll-silhouette-group') ? 'body' : 'other').filter(t => t !== 'other');
      const weaponPos = stageChildren.indexOf('weapon');
      const bodyBefore = stageChildren.slice(0, weaponPos).filter(t => t === 'body').length;
      const bodyAfter = stageChildren.slice(weaponPos + 1).filter(t => t === 'body').length;

      // 3) Verify battle action picker lazy loading (100 actions -> not all SVGs rendered upfront)
      const core = window.Paperdoll2Core;
      const manyActions = [];
      for (let i = 0; i < 100; i++) {
        const tl = core.defaultTimeline();
        tl.name = '懒加载动作_' + i;
        manyActions.push({id: 'lazy_' + i, name: '懒加载动作_' + i, category: 'active', parentId: null, timeline: tl});
      }
      window.Paperdoll2Battle.openActionPicker({
        core,
        library: {timelineGroups: []},
        assets: new Map(),
        actions: manyActions,
        selectedId: '',
        title: '懒加载测试'
      });
      await wait(250);
      const totalCards = document.querySelectorAll('.pd-ap-card').length;
      const renderedSvgs = document.querySelectorAll('.pd-ap-thumb-svg').length;
      const pendingThumbs = document.querySelectorAll('[data-pd-ap-thumb-pending="true"]').length;
      window.Paperdoll2Battle.closeActionPicker();

      // 4) Verify Archive Manager button next to AI Collaboration + 2-step delete confirmation
      const archBtn = $('archive-manager-button');
      const aiBtn = $('ai-collaboration-button');
      const adjacent = archBtn && aiBtn && archBtn.nextElementSibling === aiBtn;
      archBtn.click();
      await wait(300);
      const rulesHas30 = $('archive-rules-box').textContent.includes('30') && $('archive-rules-box').textContent.includes('10');
      const rowsBefore = document.querySelectorAll('#archive-table-body tr[data-archive-id]').length;
      document.querySelector('#archive-table-body [data-archive-delete]').click();
      await wait(150);
      const confirmOpen = $('archive-delete-confirm-dialog').open;
      $('archive-confirm-proceed').click();
      await wait(300);
      const rowsAfter = document.querySelectorAll('#archive-table-body tr[data-archive-id]').length;

      return {
        minBefore, maxBefore, visiblePresetsBefore,
        minAfter, maxAfter, visiblePresetsAfter, yawLabelAtBack,
        followDisabledWhenFree, bodyBefore, bodyAfter,
        totalCards, renderedSvgs, pendingThumbs,
        adjacent, rulesHas30, rowsBefore, confirmOpen, rowsAfter
      };
    })()`);

    assert.equal(res.minBefore, '-90');
    assert.equal(res.maxBefore, '90');
    assert.deepEqual(res.visiblePresetsBefore, [-90, 0, 90]);
    assert.equal(res.minAfter, '-180');
    assert.equal(res.maxAfter, '180');
    assert.deepEqual(res.visiblePresetsAfter, [-180, -90, 0, 90, 180]);
    assert.ok(res.yawLabelAtBack.includes('背面') && res.yawLabelAtBack.includes('-180°'), `got ${res.yawLabelAtBack}`);
    assert.equal(res.followDisabledWhenFree, true);
    assert.ok(res.bodyBefore > 0 && res.bodyAfter > 0, `expected weapon interleaved between body groups, got before=${res.bodyBefore}, after=${res.bodyAfter}`);
    assert.equal(res.totalCards, 100);
    assert.ok(res.renderedSvgs > 0 && res.renderedSvgs < 100, `expected lazy loading (0 < ${res.renderedSvgs} < 100)`);
    assert.ok(res.pendingThumbs > 0, `expected offscreen thumbnails still pending, got ${res.pendingThumbs}`);
    assert.equal(res.adjacent, true, '存档管理 button should sit right next to AI 协作 button');
    assert.equal(res.rulesHas30, true, 'rules box should document 10/day & 30-day rules');
    assert.equal(res.rowsBefore, 1);
    assert.equal(res.confirmOpen, true, 'manual delete must open secondary confirmation dialog');
    assert.equal(res.rowsAfter, 0);
    console.log('paperdoll2 foundation upgrades electron test: ok', res);
  } finally {
    await win.destroy();
    await fs.rm(dir, {recursive: true, force: true}).catch(() => {});
    await app.quit();
  }
}).catch(error => {
  console.error(error);
  app.quit();
  process.exitCode = 1;
});
