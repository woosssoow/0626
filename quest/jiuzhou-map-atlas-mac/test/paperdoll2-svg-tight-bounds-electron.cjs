// Run with Electron. Verifies:
// 1. Existing A4-padded (595.3 x 841.9) effect & weapon SVGs get TIGHT purple transform boxes
//    matching the real visible graphic instead of the huge transparent artboard (both in Timeline & Skeleton editors).
// 2. Importing a new A4-padded SVG with the default-checked auto-trim checkbox trims its saved viewBox
//    down to tight content bounds while keeping SVG sanitization valid.
'use strict';
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const {Paperdoll2Storage} = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'mud-tight-bounds-profile-'));
app.setPath('userData', profile);

// Real Illustrator-style A4 artboard (595.3 x 841.9) with only a thin 60px-tall crescent slash in the middle!
const A4_SLASH_SVG = `<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.3 841.9">
<style>.st0{fill:#C4C4C4;}</style>
<path class="st0" d="M160,400 Q300,445 430,420 Q320,415 240,385 Z"/>
</svg>`;

const A4_SWORD_SVG = `<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.3 841.9">
<style>.st0{fill:#FF0901;}</style>
<path class="st0" d="M295,120 L310,170 L308,580 L345,585 L306,605 L306,710 L290,710 L290,605 L252,585 L288,580 L286,170 Z"/>
</svg>`;

app.whenReady().then(async () => {
  let win;
  let exitCode = 0;
  const directory = await fsp.mkdtemp(path.join(os.tmpdir(), 'mud-tight-bounds-data-'));
  try {
    const storage = new Paperdoll2Storage(directory);
    // Seed existing (already-imported, untrimmed) A4 effect and weapon assets to test Scheme 1!
    const savedFx = await storage.saveAsset({kind: 'effect', name: '旧A4刀光', svg: A4_SLASH_SVG});
    const savedWp = await storage.saveAsset({kind: 'weapon', name: '旧A4长剑', svg: A4_SWORD_SVG});

    const library = Core.defaultLibrary();
    library.timeline.effects = [Core.normalizeTimelineEffectClip({
      id: 'fx_a4',
      name: '旧A4刀光',
      assetId: savedFx.asset.id,
      visible: true,
      anchor: 'target_fixed',
      layer: 'front',
      condition: {markerId: null, outcome: 'always'},
      exit: {mode: 'fade', start: 0},
      frames: [
        {u: 0, anchor: 'target_fixed', transform: {x: 0, y: -0.5, rotation: 0, scaleX: 1, scaleY: 1, pathProgress: 0}, opacity: 1, transition: 'linear'},
        {u: 6000, anchor: 'target_fixed', transform: {x: 0.3, y: -0.5, rotation: 0, scaleX: 1, scaleY: 1, pathProgress: 0}, opacity: 1, transition: 'linear'}
      ]
    })];
    library.draft.attachments = [Core.normalizeAttachment({
      id: 'wp_a4',
      kind: 'weapon',
      name: '旧A4长剑',
      assetId: savedWp.asset.id,
      transform: {x: 0, y: -50, rotation: 0, scaleX: 0.4, scaleY: 0.4}
    })];
    library.timelineActions[0].category = 'active';
    library.timelineActions[0].timeline = Core.copy(library.timeline);
    await storage.execute({
      requestId: 'seed-tight-bounds',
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
    ipcMain.handle('combat-preview:get-state', () => ({open: false, pinned: true}));
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save']) {
      ipcMain.handle(name, () => name === 'planning:load' ? {data: ''} : {ok: true});
    }

    win = new BrowserWindow({
      width: 1440,
      height: 1000,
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
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(450);
      $('sf-view-timeline').click();
      await wait(220);

      // 1. Scheme 1 in Timeline Editor: select existing A4 effect clip and measure purple box vs full A4 height!
      document.querySelector('[data-tl-effect-select="fx_a4"]').click();
      await wait(120);
      $('sf-tl-effect-go-first').click();
      await wait(160);
      const tlBoxPoly = document.querySelector('.sf-tl-effect-transform-box polygon');
      const tlBoxRect = tlBoxPoly.getBoundingClientRect();
      const tlSvgRect = $('sf-timeline-preview').getBoundingClientRect();

      return {
        tlBoxWidth: Math.round(tlBoxRect.width),
        tlBoxHeight: Math.round(tlBoxRect.height),
        tlCanvasHeight: Math.round(tlSvgRect.height)
      };
    })()`);

    const screenshotDir = process.env.TIGHT_SCREENSHOT_DIR;
    if (screenshotDir) {
      const img = await win.webContents.capturePage();
      await fsp.writeFile(path.join(screenshotDir, 'tight-bounds-timeline.png'), img.toPNG());
    }

    const res2 = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(r => setTimeout(r, ms));

      // 2. Scheme 1 in Skeleton Editor: check existing A4 sword transform box width is tight (~50px) not huge (~240px)!
      $('sf-view-skeleton').click();
      await wait(220);
      document.querySelector('[data-weapon-select="wp_a4"]').click();
      await wait(100);
      $('sf-weapon-transform').click();
      await wait(150);
      const wpBoxRect = document.querySelector('#sf-stage .sf-weapon-transform-box polygon').getBoundingClientRect();

      // 3. Scheme 2: Import a NEW A4-padded effect SVG via timeline effect library with default-checked auto-trim!
      $('sf-view-timeline').click();
      await wait(180);
      $('sf-tl-effect-library-toggle').click();
      await wait(120);
      const file = new File([${JSON.stringify(A4_SLASH_SVG)}], '新A4刀光.svg', {type: 'image/svg+xml'});
      const dt = new DataTransfer();
      dt.items.add(file);
      $('sf-tl-effect-file').files = dt.files;
      $('sf-tl-effect-file').dispatchEvent(new Event('change', {bubbles: true}));
      await wait(180);
      const trimCheckedByDefault = Boolean(document.querySelector('#sf-dialog-body input[name="trimPadding"]')?.checked);
      const trimHintText = document.querySelector('#sf-dialog-body .sf-import-trim-hint')?.textContent?.trim() || '';
      $('sf-dialog-form').requestSubmit();
      await wait(550);

      const assets = (await window.jiuzhouNative.listPaperdoll2Assets('effect')).assets;
      const imported = assets.find(a => a.name === '新A4刀光');
      return {
        wpBoxWidth: Math.round(wpBoxRect.width),
        wpBoxHeight: Math.round(wpBoxRect.height),
        trimCheckedByDefault,
        trimHintText,
        importedViewBox: imported?.viewBox || null
      };
    })()`);

    // Assert Scheme 1: Timeline A4 slash box is tight (~40-90px tall, NOT 500+ px tall!)
    assert.ok(res.tlBoxHeight > 15 && res.tlBoxHeight < 120, `expected tight slash transform box height (<120px), got ${res.tlBoxHeight}px`);
    assert.ok(res.tlBoxWidth > 80 && res.tlBoxWidth < 360, `expected tight slash transform box width, got ${res.tlBoxWidth}px`);
    // Assert Scheme 1: Skeleton A4 sword box is narrow (<100px wide, NOT ~240px wide A4 width!)
    assert.ok(res2.wpBoxWidth > 15 && res2.wpBoxWidth < 110, `expected tight sword transform box width (<110px), got ${res2.wpBoxWidth}px`);
    assert.ok(res2.wpBoxHeight > 120, `expected sword height preserved, got ${res2.wpBoxHeight}px`);
    // Assert Scheme 2: Auto-trim checked by default, detects A4 padding, and saves tightly trimmed viewBox!
    assert.equal(res2.trimCheckedByDefault, true);
    assert.ok(res2.trimHintText.includes('595×842'), `expected trim hint with original A4 dims, got: ${res2.trimHintText}`);
    assert.ok(Array.isArray(res2.importedViewBox) && res2.importedViewBox[2] < 320 && res2.importedViewBox[3] < 100,
      `expected trimmed viewBox (<320 x <100), got ${JSON.stringify(res2.importedViewBox)}`);
    assert.deepEqual(errors, []);

    process.stderr.write('paperdoll2-svg-tight-bounds-electron PASS ' + JSON.stringify({...res, ...res2}) + '\n');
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
