// Run with Electron. Verifies always-visible weapon anchor marker,
// non-jumping free pivot drag, asset default pivot persistence,
// and bone socket pinning (zero-offset lock + rotate-on-drag).
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const { Paperdoll2Storage } = require('../paperdoll2-storage');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-weapon-anchor-electron-profile'));
app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-weapon-anchor-ui-'));
    const storage = new Paperdoll2Storage(directory);
    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({ assets: await storage.listAssets(kind) }));
    ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename', (_, payload) => storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:pivot', (_, payload) => storage.updateAssetPivot(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind));
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save']) {
      ipcMain.handle(name, () => (name === 'planning:load' ? { data: '' } : { ok: true }));
    }

    win = new BrowserWindow({
      width: 1440,
      height: 1050,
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

    const result = await win.webContents.executeJavaScript(`(async()=>{
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const pageErrors = [];
      window.addEventListener('error', e => pageErrors.push(String(e.error?.stack || e.message)));
      window.addEventListener('unhandledrejection', e => pageErrors.push(String(e.reason?.stack || e.reason)));
      const check = (v, msg) => { if (!v) throw new Error(msg + ' ' + JSON.stringify({ pageErrors })); };
      const input = (id, value, type = 'change') => { $(id).value = value; $(id).dispatchEvent(new Event(type, { bubbles: true })); };

      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(500);

      // 1. 导入武器并检查默认选中时即显示独立锚点圆环（非自由变换框）
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 30"><rect x="2" y="11" width="116" height="8" rx="3" fill="#f5d35b"/></svg>';
      const file = new File([svg], '锚点测试剑.svg', { type: 'image/svg+xml' });
      const dt = new DataTransfer(); dt.items.add(file);
      $('sf-weapon-file').files = dt.files;
      $('sf-weapon-file').dispatchEvent(new Event('change', { bubbles: true }));
      await wait(120);
      $('sf-dialog-form').requestSubmit();
      await wait(700);

      let saved = await window.jiuzhouNative.loadPaperdoll2();
      const weapon = saved.library.draft.attachments[0];
      const assetId = weapon.assetId;
      check(Boolean(document.querySelector('#sf-stage .sf-weapon-anchor-marker')), 'anchor marker is visible on selection without Cmd+T');
      check(!document.querySelector('#sf-stage .sf-weapon-transform-box'), 'anchor marker does not open transform box');

      // 2. 自由模式下直接拖锚点圆环：pivot 变化且武器画面位置基本不跳动
      const stage = $('sf-stage');
      stage.setPointerCapture = () => {}; stage.releasePointerCapture = () => {};
      const dispatchPointer = (target, type, x, y, pointerId) =>
        target.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId, pointerType: 'mouse', buttons: type === 'pointerup' ? 0 : 1 }));

      const weaponNode = () => document.querySelector('#sf-stage [data-weapon="' + weapon.id + '"]');
      const anchorRing = () => document.querySelector('#sf-stage [data-weapon-anchor="pivot"]');
      const beforeRect = weaponNode().getBoundingClientRect();
      const ringRect = anchorRing().getBoundingClientRect();
      const rx = ringRect.left + ringRect.width / 2;
      const ry = ringRect.top + ringRect.height / 2;

      dispatchPointer(anchorRing(), 'pointerdown', rx, ry, 31);
      dispatchPointer(stage, 'pointermove', rx - 35, ry, 31);
      dispatchPointer(stage, 'pointerup', rx - 35, ry, 31);
      await wait(650);

      const afterRect = weaponNode().getBoundingClientRect();
      saved = await window.jiuzhouNative.loadPaperdoll2();
      const afterPivotDrag = saved.library.draft.attachments[0];
      check(afterPivotDrag.pivot.x < 0.4, 'dragging anchor left moves pivot.x toward hilt: ' + afterPivotDrag.pivot.x);
      check(Math.abs(afterRect.left - beforeRect.left) < 2.5 && Math.abs(afterRect.top - beforeRect.top) < 2.5,
        'dragging anchor in free mode keeps weapon artwork stationary: ' + JSON.stringify({ beforeRect: beforeRect.toJSON(), afterRect: afterRect.toJSON() }));
      check(!document.querySelector('#sf-stage .sf-weapon-transform-box'), 'dragging anchor directly does not enter Cmd+T transform mode');

      // 3. 点击「存为素材默认锚点」并验证新建实例自动沿用该锚点
      $('sf-weapon-save-pivot').click();
      await wait(300);
      const assets = await window.jiuzhouNative.listPaperdoll2Assets('weapon');
      check(Math.abs(assets.assets[0].pivot.x - afterPivotDrag.pivot.x) < 0.002, 'saved default pivot persists in manifest');

      $('sf-weapon-add').click();
      await wait(650);
      saved = await window.jiuzhouNative.loadPaperdoll2();
      check(saved.library.draft.attachments.length === 2, 'second weapon instance added');
      const secondWeapon = saved.library.draft.attachments[1];
      check(Math.abs(secondWeapon.pivot.x - afterPivotDrag.pivot.x) < 0.002, 'newly added instance inherits asset default pivot');

      // 删除第二个实例回到主测试实例
      document.querySelector('#sf-weapons [data-weapon-delete="' + secondWeapon.id + '"]').click();
      await wait(550);
      document.querySelector('#sf-weapons [data-weapon-select="' + weapon.id + '"]').click();
      await wait(120);

      // 4. 切换 free -> bone：自动启用贴紧挂点、偏移归零、禁用 X/Y
      input('sf-weapon-binding', 'bone');
      input('sf-weapon-socket', 'rw');
      await wait(650);
      saved = await window.jiuzhouNative.loadPaperdoll2();
      const pinned = saved.library.draft.attachments[0];
      check(pinned.binding.mode === 'bone' && pinned.binding.socketId === 'rw' && pinned.binding.pinToSocket === true, 'free->bone defaults to pinToSocket=true');
      check(pinned.transform.x === 0 && pinned.transform.y === 0, 'pinToSocket zeroes local x/y');
      check($('sf-weapon-pin-socket').checked === true, 'pin checkbox is checked');
      check($('sf-weapon-x').disabled === true && $('sf-weapon-y').disabled === true, 'X/Y inputs are disabled while pinned');
      check(Boolean(document.querySelector('#sf-stage .sf-weapon-anchor-marker.sf-weapon-anchor-pinned')), 'pinned anchor uses pinned visual class');

      // 5. 贴紧状态下拖武器主体：绕挂点旋转而不是拖脱手（x/y 仍为 0）
      const pinnedNodeRect = weaponNode().getBoundingClientRect();
      const pinnedRingRect = anchorRing().getBoundingClientRect();
      const px = pinnedNodeRect.right - 8;
      const py = pinnedNodeRect.top + pinnedNodeRect.height / 2;
      const beforePinnedRot = pinned.transform.rotation;
      dispatchPointer(weaponNode(), 'pointerdown', px, py, 32);
      dispatchPointer(stage, 'pointermove', pinnedRingRect.left + pinnedRingRect.width / 2, pinnedRingRect.top - 45, 32);
      dispatchPointer(stage, 'pointerup', pinnedRingRect.left + pinnedRingRect.width / 2, pinnedRingRect.top - 45, 32);
      await wait(650);

      saved = await window.jiuzhouNative.loadPaperdoll2();
      const afterPinnedDrag = saved.library.draft.attachments[0];
      check(afterPinnedDrag.transform.x === 0 && afterPinnedDrag.transform.y === 0, 'dragging pinned weapon keeps x=0 y=0');
      check(Math.abs(afterPinnedDrag.transform.rotation - beforePinnedRot) > 15, 'dragging pinned weapon rotates around socket');

      // 6. 取消勾选贴紧挂点：解锁 X/Y 输入
      $('sf-weapon-pin-socket').checked = false;
      $('sf-weapon-pin-socket').dispatchEvent(new Event('change', { bubbles: true }));
      await wait(600);
      saved = await window.jiuzhouNative.loadPaperdoll2();
      const unpinned = saved.library.draft.attachments[0];
      check(!unpinned.binding.pinToSocket, 'unchecking clears pinToSocket');
      check($('sf-weapon-x').disabled === false && $('sf-weapon-y').disabled === false, 'unchecking re-enables X/Y inputs');

      return {
        savedPivotX: assets.assets[0].pivot.x,
        pinnedRotDelta: Math.abs(afterPinnedDrag.transform.rotation - beforePinnedRot)
      };
    })()`);

    assert.ok(result.savedPivotX < 0.4);
    assert.ok(result.pinnedRotDelta > 15);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ passed: true, result }));
    await fs.rm(directory, { recursive: true, force: true });
    win.destroy();
    app.exit(0);
  } catch (error) {
    console.error(error);
    if (directory) await fs.rm(directory, { recursive: true, force: true }).catch(() => {});
    app.exit(1);
  }
});
