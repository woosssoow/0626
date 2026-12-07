// Run with Electron. Verifies smooth 360-degree hand/foot/FK dragging at oblique yaw (-26°, -50°).
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const {Paperdoll2Storage} = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-oblique-drag-profile'));

app.whenReady().then(async () => {
  let win, directory, failed = false;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-oblique-drag-ui-'));
    const storage = new Paperdoll2Storage(directory);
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

    const res = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(r => setTimeout(r, ms));
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(450);
      if ($('sf-skeleton-view').hidden) {
        $('sf-view-skeleton').click();
        await wait(250);
      }
      const svg = $('sf-stage');
      svg.setPointerCapture = () => {};
      svg.releasePointerCapture = () => {};
      const setYaw = async value => {
        const el = $('sf-facing');
        el.value = String(value);
        el.dispatchEvent(new Event('input', {bubbles: true}));
        el.dispatchEvent(new Event('change', {bubbles: true}));
        await wait(550);
      };
      const dragJointToOffset = async (jointId, dxPx, dyPx) => {
        const handle = svg.querySelector('.sf-joint[data-id="' + jointId + '"]');
        if (!handle) throw new Error('missing handle ' + jointId);
        const r = handle.getBoundingClientRect();
        const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
        const fire = (type, target, x, y) => target.dispatchEvent(new PointerEvent(type, {
          bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 9, pointerType: 'mouse', buttons: type === 'pointerup' ? 0 : 1
        }));
        fire('pointerdown', handle, cx, cy);
        fire('pointermove', svg, cx + dxPx / 2, cy + dyPx / 2);
        fire('pointermove', svg, cx + dxPx, cy + dyPx);
        fire('pointerup', svg, cx + dxPx, cy + dyPx);
        await wait(550);
      };

      // Test 1: yaw = -26°, drag right wrist far to the right (previously capped at 30.9px!)
      await setYaw(-26);
      const before26 = (await window.jiuzhouNative.loadPaperdoll2()).library.draft.pose;
      const beforeRig26 = window.Paperdoll2Core.rig(before26);
      await dragJointToOffset('rw', 85, -35);
      const after26 = (await window.jiuzhouNative.loadPaperdoll2()).library.draft.pose;
      const afterRig26 = window.Paperdoll2Core.rig(after26);
      const reach26X = afterRig26.rw.x - afterRig26.rsh.x;

      // Test 2: yaw = -50° (previously rightArm was exact 90deg edge-on, 0px reach!), drag rw far right
      await setYaw(-50);
      await dragJointToOffset('rw', -110, 0);
      const after50 = (await window.jiuzhouNative.loadPaperdoll2()).library.draft.pose;
      const afterRig50 = window.Paperdoll2Core.rig(after50);
      const reach50X = afterRig50.rw.x - afterRig50.rsh.x;

      // Test 3: FK mode at yaw = -26°, rotate right elbow horizontally without shrinking
      await setYaw(-26);
      if (!$('sf-all-joints').checked) { $('sf-all-joints').click(); await wait(80); }
      $('sf-fk-mode').click();
      await wait(120);
      const beforeFk = (await window.jiuzhouNative.loadPaperdoll2()).library.draft.pose;
      const beforeFkRig = window.Paperdoll2Core.rig(beforeFk);
      const beforeFkUpperLen = Math.hypot(beforeFkRig.re.x - beforeFkRig.rsh.x, beforeFkRig.re.y - beforeFkRig.rsh.y);
      const beforeFkLowerBend = beforeFk.rl;
      await dragJointToOffset('re', 60, -25);
      const afterFk = (await window.jiuzhouNative.loadPaperdoll2()).library.draft.pose;
      const afterFkRig = window.Paperdoll2Core.rig(afterFk);
      const afterFkUpperLen = Math.hypot(afterFkRig.re.x - afterFkRig.rsh.x, afterFkRig.re.y - afterFkRig.rsh.y);

      return {
        reach26X,
        reach50X,
        beforeFkUpperLen,
        afterFkUpperLen,
        beforeFkLowerBend,
        afterFkLowerBend: afterFk.rl,
        ruLen26: after26.ruLen,
        rlLen26: after26.rlLen
      };
    })()`);

    // Previously reach26X was capped at <= 30.9px; now it stretches freely > 60px!
    assert.ok(res.reach26X > 58, `expected right wrist at yaw=-26 to stretch horizontally > 58px, got ${res.reach26X}`);
    // Previously reach50X was 0px; now it swings freely across to left < -40px!
    assert.ok(res.reach50X < -30, `expected right wrist at yaw=-50 to swing freely left < -30px, got ${res.reach50X}`);
    // Bone lengths strictly preserved
    assert.equal(res.ruLen26, Core.base.ruLen);
    assert.equal(res.rlLen26, Core.base.rlLen);
    // FK mode preserves upper arm projected radius (no horizontal collapse) and lower bend
    assert.ok(Math.abs(res.afterFkUpperLen - res.beforeFkUpperLen) < 0.5, `FK upper radius must not shrink: before=${res.beforeFkUpperLen}, after=${res.afterFkUpperLen}`);
    assert.equal(res.afterFkLowerBend, res.beforeFkLowerBend, 'FK lower bend must remain unchanged');
    assert.deepEqual(errors, []);

    process.stderr.write('paperdoll2-oblique-drag-electron PASS ' + JSON.stringify(res) + '\n');
  } catch (err) {
    failed = true;
    process.stderr.write('FAIL: ' + (err && err.stack || err) + '\n');
  } finally {
    if (win) win.destroy();
    if (directory) await fs.rm(directory, {recursive: true, force: true});
    app.exit(failed ? 1 : 0);
  }
});
