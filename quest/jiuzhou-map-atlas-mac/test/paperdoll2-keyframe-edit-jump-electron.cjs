// Run with Electron. Verifies jumping from a selected timeline keyframe to the
// skeleton editor via "编辑姿势", temporary previous-keyframe reference ghost,
// saving & returning for both pose-linked and independent keyframes, and canceling.
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const { Paperdoll2Storage } = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-kf-jump-electron-profile'));
app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-kf-jump-ui-'));
    const storage = new Paperdoll2Storage(directory);

    // Seed a library with a collapsed group containing a pose, plus a 3-keyframe timeline:
    // u=0 (pose_start), u=5000 (pose_mid inside collapsed group), u=10000 (independent frame)
    const lib = Core.defaultLibrary();
    const poseStart = { ...Core.base, yaw: -20, ru: -80 };
    const poseMid = { ...Core.base, yaw: 15, ru: -110 };
    const poseEnd = { ...Core.base, yaw: 35, ru: 25 };
    lib.nodes = [
      { id: 'grp_sword', type: 'group', name: '剑招', parentId: null, visible: true, expanded: false },
      { id: 'pose_start', type: 'pose', name: '起手式', parentId: null, visible: true, snapshot: Core.snapshot(poseStart) },
      { id: 'pose_mid', type: 'pose', name: '劈斩', parentId: 'grp_sword', visible: true, snapshot: Core.snapshot(poseMid) }
    ];
    lib.timeline.name = '长剑劈砍';
    lib.timeline.duration = 1500;
    lib.timeline.frames = [
      { id: 'f0', u: 0, ...Core.snapshot(poseStart), poseId: 'pose_start', position: { progress: 0, lateral: 0, vertical: 0 }, transition: Core.normalizeTransition() },
      { id: 'f1', u: 5000, ...Core.snapshot(poseMid), poseId: 'pose_mid', position: { progress: 0.3, lateral: 0, vertical: 0 }, transition: Core.normalizeTransition() },
      { id: 'f2', u: 10000, ...Core.snapshot(poseEnd), poseId: null, position: { progress: 0.6, lateral: 0, vertical: 0 }, transition: Core.normalizeTransition() }
    ];
    lib.timelineActions[0].name = '长剑劈砍';
    lib.timelineActions[0].timeline = Core.copy(lib.timeline);
    lib.editor.showReference = false;

    await storage.execute({
      requestId: 'seed-kf-jump',
      expectedRevision: 0,
      operations: [{ type: 'library.replace', library: lib }]
    });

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

      // 切到时间轴编辑
      $('sf-view-timeline').click();
      await wait(250);

      const pickerWrap = $('sf-frame-pose-picker-wrap');
      const editBtn = $('sf-edit-frame-pose');
      check(pickerWrap && editBtn, 'edit-frame-pose button exists');
      check((pickerWrap.compareDocumentPosition(editBtn) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0, 'edit button is to the right of pose picker');

      // 停在非关键帧时间（例如 300ms）时按钮禁用
      input('sf-time', 300, 'input');
      await wait(120);
      check(editBtn.disabled === true, 'edit button disabled between keyframes');

      // 1. 定位到 50% 关联关键帧（750ms，关联折叠分组里的「劈斩」）
      input('sf-time', 750, 'input');
      await wait(120);
      check(editBtn.disabled === false, 'edit button enabled on exact keyframe');
      check($('sf-frame-pose-picker-label').textContent.includes('劈斩'), 'picker displays 劈斩');

      // 点击「编辑姿势」跳转骨骼编辑
      editBtn.click();
      await wait(250);
      check(!$('sf-skeleton-view').hidden && $('sf-timeline-view').hidden, 'switched to skeleton view');
      check(!$('sf-keyframe-edit-banner').hidden, 'keyframe edit banner is visible');
      check($('sf-kf-banner-text').textContent.includes('劈斩') && $('sf-kf-banner-text').textContent.includes('50%'), 'banner shows pose name and percentage');
      check($('sf-name').value === '劈斩', 'loaded pose_mid into skeleton draft');
      check(Boolean(document.querySelector('#sf-tree [data-node="pose_mid"].sf-selected')), 'pose_mid expanded and selected in pose tree');
      check(!$('sf-kf-prev-ref-wrap').hidden, 'previous keyframe reference toggle is visible');

      // 开启「显示上一关键帧作参考」：渲染临时残影，且不污染 editor.showReference
      $('sf-kf-prev-ref').checked = true;
      $('sf-kf-prev-ref').dispatchEvent(new Event('change', { bubbles: true }));
      await wait(120);
      check(Boolean(document.querySelector('#sf-stage .sf-reference[data-reference="keyframe_prev"]')), 'previous keyframe ghost renders on stage');

      // 修改转向角度到 42° 并点击「保存并返回时间轴」
      input('sf-facing', 42, 'input');
      input('sf-facing', 42, 'change');
      await wait(150);
      $('sf-kf-save-return').click();
      await wait(700);

      check($('sf-skeleton-view').hidden && !$('sf-timeline-view').hidden, 'returned to timeline view');
      check(Math.abs(Number($('sf-time').value) - 750) <= 2, 'returned playhead stays at 750ms');
      let saved = await window.jiuzhouNative.loadPaperdoll2();
      const updatedPoseNode = saved.library.nodes.find(n => n.id === 'pose_mid');
      const updatedMidFrame = saved.library.timeline.frames.find(f => f.u === 5000);
      check(updatedPoseNode.snapshot.pose.yaw === 42, 'pose_mid saved with yaw=42');
      check(updatedMidFrame.pose.yaw === 42 && updatedMidFrame.poseId === 'pose_mid', 'linked keyframe synced to yaw=42');
      check(saved.library.editor.showReference === false, 'temporary previous-frame reference did not pollute saved editor settings');

      // 2. 定位到 100% 独立关键帧（1500ms，poseId: null）并跳转修改后直接写回
      const poseCountBefore = saved.library.nodes.filter(n => n.type === 'pose').length;
      input('sf-time', 1500, 'input');
      await wait(150);
      check(editBtn.disabled === false, 'edit button enabled on independent keyframe');
      editBtn.click();
      await wait(250);
      check(!$('sf-skeleton-view').hidden && !$('sf-keyframe-edit-banner').hidden, 'jumped to edit independent keyframe');
      check($('sf-kf-banner-text').textContent.includes('独立关键帧') && $('sf-kf-banner-text').textContent.includes('100%'), 'banner shows independent frame info');

      input('sf-facing', -55, 'input');
      input('sf-facing', -55, 'change');
      await wait(150);
      $('sf-kf-save-return').click();
      await wait(700);

      check(!$('sf-timeline-view').hidden && Math.abs(Number($('sf-time').value) - 1500) <= 2, 'returned to 1500ms after editing independent frame');
      saved = await window.jiuzhouNative.loadPaperdoll2();
      const updatedIndepFrame = saved.library.timeline.frames.find(f => f.u === 10000);
      const poseCountAfter = saved.library.nodes.filter(n => n.type === 'pose').length;
      check(updatedIndepFrame.pose.yaw === -55 && updatedIndepFrame.poseId === null, 'independent keyframe updated in place without linking');
      check(poseCountAfter === poseCountBefore, 'editing independent keyframe did not pollute pose library');

      // 3. 测试「放弃并返回」：修改后点放弃，不改动原帧与原姿势
      input('sf-time', 750, 'input');
      await wait(120);
      editBtn.click();
      await wait(200);
      input('sf-facing', -80, 'input');
      input('sf-facing', -80, 'change');
      await wait(120);
      $('sf-kf-cancel-return').click();
      await wait(300);

      check(!$('sf-timeline-view').hidden && Math.abs(Number($('sf-time').value) - 750) <= 2, 'cancel returned to 750ms');
      saved = await window.jiuzhouNative.loadPaperdoll2();
      check(saved.library.nodes.find(n => n.id === 'pose_mid').snapshot.pose.yaw === 42, 'cancel preserved pose_mid yaw=42');
      check(saved.library.timeline.frames.find(f => f.u === 5000).pose.yaw === 42, 'cancel preserved keyframe yaw=42');

      return { linkedYaw: updatedMidFrame.pose.yaw, indepYaw: updatedIndepFrame.pose.yaw, poseCountAfter };
    })()`);

    assert.equal(result.linkedYaw, 42);
    assert.equal(result.indepYaw, -55);
    assert.equal(result.poseCountAfter, 2);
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
