// Run with Electron. Verifies the Skeleton Editor "镜像" button placement,
// exact 3D pose + weapon + effect mirroring, foot pin swap, bone focus swap, and Undo.
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const {Paperdoll2Storage} = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-mirror-electron-profile'));

app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-mirror-ui-'));
    const storage = new Paperdoll2Storage(directory);
    const swordSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 30"><rect x="6" y="12" width="18" height="6" rx="2" fill="#8b5a2b"/><rect x="24" y="6" width="6" height="18" rx="1" fill="#eab308"/><polygon points="30,10 116,15 30,20" fill="#cbd5e1"/></svg>';
    const slashSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><path d="M 10 68 Q 62 4 112 24 Q 72 34 22 76 Z" fill="#38bdf8"/></svg>';
    const weaponAsset = await storage.saveAsset({kind: 'weapon', name: '青风长剑', svg: swordSvg, pivot: {x: 0.2, y: 0.5}});
    const effectAsset = await storage.saveAsset({kind: 'effect', name: '剑气弧光', svg: slashSvg, pivot: {x: 0.25, y: 0.6}});

    const initialLoaded = await storage.load();
    const lib = initialLoaded.library;
    lib.draft.pose = {
      ...Core.base,
      x: 24, y: -6, yaw: 52,
      torso: -76, torsoPlane: 72, torsoCurve: 0.12, torsoCurvePlane: 52,
      head: 14, headPlane: 88,
      lu: 205, ll: -48, ru: 108, rl: 78,
      lt: 118, ls: -42, rt: 62, rs: 26,
      leftArmPlane: -30, rightArmPlane: 55, leftLegPlane: -24, rightLegPlane: 22
    };
    lib.draft.visibility = {...Core.defaultVisibility(), lu: false};
    lib.draft.attachments = Core.normalizeAttachments([
      {
        id: 'att_sword_rw', assetId: weaponAsset.asset.id, kind: 'weapon', name: '右手长剑',
        visible: true, locked: false,
        binding: {mode: 'bone', socketId: 'rw', pinToSocket: true},
        transform: {x: 0, y: 0, rotation: 18, scaleX: 1.0, scaleY: 1.0},
        pivot: {x: 0.2, y: 0.5}, depthLayer: 'follow_socket', zIndex: 2, flipX: false, flipY: false
      },
      {
        id: 'att_fx_free', assetId: effectAsset.asset.id, kind: 'effect', name: '前斩剑气',
        visible: true, locked: true,
        binding: {mode: 'free', socketId: null},
        transform: {x: 56, y: -38, rotation: -22, scaleX: 1.15, scaleY: 1.0},
        pivot: {x: 0.25, y: 0.6}, depthLayer: 'in_front_of_body', zIndex: 8, flipX: false, flipY: false,
        opacity: 0.85, gradient: {enabled: true, start: {x: 0, y: 0.5}, end: {x: 1, y: 0.5}}
      }
    ]);
    await storage.execute({
      requestId: 'seed_mirror_test',
      expectedRevision: initialLoaded.revision,
      operations: [{type: 'library.replace', library: lib}]
    });

    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async () => ({assets: await storage.listAssets()}));
    ipcMain.handle('paperdoll2:assets:load', (_, id) => storage.loadAsset(id));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id) => storage.deleteAsset(id));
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
    win.webContents.on('console-message', details => {
      if (details.level === 'error') errors.push(details.message);
    });

    await win.loadFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'));

    const beforeState = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(450);
      if ($('sf-skeleton-view').hidden) {
        $('sf-view-skeleton').click();
        await wait(250);
      }
      const mirrorBtn = $('sf-mirror-pose');
      const fkBtn = $('sf-fk-mode');
      const pinL = $('sf-pin-left-foot');
      const pinR = $('sf-pin-right-foot');
      check(mirrorBtn, 'missing #sf-mirror-pose');
      check(mirrorBtn.textContent.trim() === '镜像', 'mirror button text should be 镜像');
      check(mirrorBtn.nextElementSibling === fkBtn, 'mirror button must sit immediately to the left of 纯 FK 旋转');
      const mRect = mirrorBtn.getBoundingClientRect();
      const fRect = fkBtn.getBoundingClientRect();
      check(mRect.width > 20 && mRect.height > 15, 'mirror button must be visible');
      check(mRect.right <= fRect.left + 1, 'mirror button must be visually left of 纯 FK 旋转');

      // Enable 钉左脚 and select right lower arm (rl)
      pinL.click();
      await wait(120);
      check(pinL.getAttribute('aria-pressed') === 'true', 'pinLeftFoot should be active');
      check(pinR.getAttribute('aria-pressed') === 'false', 'pinRightFoot should be inactive');
      return {
        yaw: Number($('sf-facing').value),
        bone: $('sf-bone').value,
        pinL: pinL.getAttribute('aria-pressed'),
        pinR: pinR.getAttribute('aria-pressed')
      };
    })()`);

    const screenshotDir = process.env.MIRROR_SCREENSHOT_DIR;
    if (screenshotDir) {
      const imgBefore = await win.webContents.capturePage();
      await fs.writeFile(path.join(screenshotDir, 'mirror-before.png'), imgBefore.toPNG());
    }

    const afterMirror = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const check = (value, message) => { if (!value) throw new Error(message); };
      $('sf-mirror-pose').click();
      await wait(550);
      const loaded = await window.jiuzhouNative.loadPaperdoll2();
      const draft = loaded.library.draft;
      check($('sf-pin-left-foot').getAttribute('aria-pressed') === 'false', 'pinLeftFoot should swap to false');
      check($('sf-pin-right-foot').getAttribute('aria-pressed') === 'true', 'pinRightFoot should swap to true');
      check($('sf-bone').value === 'll', 'selected bone rl should swap to ll, got ' + $('sf-bone').value);
      return {
        yaw: draft.pose.yaw,
        visLu: draft.visibility.lu,
        visRu: draft.visibility.ru,
        sword: draft.attachments.find(a => a.id === 'att_sword_rw'),
        fx: draft.attachments.find(a => a.id === 'att_fx_free'),
        bone: $('sf-bone').value,
        pinL: $('sf-pin-left-foot').getAttribute('aria-pressed'),
        pinR: $('sf-pin-right-foot').getAttribute('aria-pressed')
      };
    })()`);

    if (screenshotDir) {
      const imgAfter = await win.webContents.capturePage();
      await fs.writeFile(path.join(screenshotDir, 'mirror-after.png'), imgAfter.toPNG());
    }

    assert.equal(beforeState.yaw, 52);
    assert.equal(afterMirror.yaw, -52);
    assert.equal(afterMirror.visLu, true);
    assert.equal(afterMirror.visRu, false);
    assert.equal(afterMirror.sword.binding.socketId, 'lw');
    assert.equal(afterMirror.sword.binding.pinToSocket, true);
    assert.equal(afterMirror.sword.flipX, true);
    assert.equal(afterMirror.fx.flipX, true);
    assert.equal(afterMirror.fx.locked, true);
    assert.equal(afterMirror.fx.transform.x, -56);
    assert.equal(afterMirror.fx.transform.y, -38);
    assert.equal(afterMirror.fx.transform.rotation, 22);

    // Verify Undo restores pose, attachments, foot pins, and selected bone
    const afterUndo = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      $('sf-undo').click();
      await wait(550);
      const loaded = await window.jiuzhouNative.loadPaperdoll2();
      const draft = loaded.library.draft;
      return {
        yaw: draft.pose.yaw,
        visLu: draft.visibility.lu,
        visRu: draft.visibility.ru,
        swordSocket: draft.attachments.find(a => a.id === 'att_sword_rw')?.binding?.socketId,
        swordFlipX: draft.attachments.find(a => a.id === 'att_sword_rw')?.flipX,
        fxFlipX: draft.attachments.find(a => a.id === 'att_fx_free')?.flipX,
        bone: $('sf-bone').value,
        pinL: $('sf-pin-left-foot').getAttribute('aria-pressed'),
        pinR: $('sf-pin-right-foot').getAttribute('aria-pressed')
      };
    })()`);

    assert.equal(afterUndo.yaw, 52);
    assert.equal(afterUndo.visLu, false);
    assert.equal(afterUndo.visRu, true);
    assert.equal(afterUndo.swordSocket, 'rw');
    assert.equal(afterUndo.swordFlipX, false);
    assert.equal(afterUndo.fxFlipX, false);
    assert.equal(afterUndo.bone, 'rl');
    assert.equal(afterUndo.pinL, 'true');
    assert.equal(afterUndo.pinR, 'false');
    assert.deepEqual(errors, []);

    console.log('paperdoll2-mirror-electron PASS');
  } finally {
    if (win) win.destroy();
    if (directory) await fs.rm(directory, {recursive: true, force: true});
    app.quit();
  }
}).catch(err => {
  console.error(err);
  app.exit(1);
});
