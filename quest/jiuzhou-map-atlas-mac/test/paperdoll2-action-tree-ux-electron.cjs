// Run with Electron. Verifies:
// 1) Selecting an action in #sf-action-tree preserves scrollTop
// 2) Expanding a multi-category group in a lower category ONLY expands that category's
//    instance and keeps the clicked row anchored at the exact same visual Y (zero jump)
// 3) System category headings collapse/expand independently & "全部收起 / 全部展开" works
// 4) Space-separated multi-keyword fuzzy AND search works across all 3 search boxes:
//    - #sf-frame-pose-search (选择骨骼姿势弹窗)
//    - #sf-search (骨骼页左侧姿势与分组)
//    - #sf-action-search (时间轴左侧动作库)
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const { Paperdoll2Storage } = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-action-tree-ux-profile'));
app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-action-tree-ux-'));
    const storage = new Paperdoll2Storage(directory);

    const lib = Core.defaultLibrary();
    lib.nodes = [
      { id: 'pg_sword', type: 'group', name: '长剑姿势', parentId: null, visible: true, expanded: false },
      { id: 'pg_spear', type: 'group', name: '长枪姿势', parentId: null, visible: true, expanded: false },
      { id: 'p_sw_thrust', type: 'pose', name: '突刺_前冲', parentId: 'pg_sword', visible: true, snapshot: Core.snapshot() },
      { id: 'p_sw_block', type: 'pose', name: '格挡_上架', parentId: 'pg_sword', visible: true, snapshot: Core.snapshot() },
      { id: 'p_sp_thrust', type: 'pose', name: '突刺_前冲', parentId: 'pg_spear', visible: true, snapshot: Core.snapshot() }
    ];
    lib.timelineGroups = [
      { id: 'grp_sword', name: '剑', expanded: true },
      { id: 'grp_spear', name: '枪', expanded: true }
    ];
    const mkAction = (id, name, category, parentId = null, activeRole = undefined) => {
      const tl = Core.defaultTimeline();
      tl.name = name;
      const base = {
        id,
        name,
        parentId,
        category,
        ...(activeRole ? { activeRole } : {}),
        timeline: tl
      };
      return category === 'hit' ? Core.normalizeHitReactionAction({ ...base, reactionRegion: 'torso' }) : base;
    };

    const actions = [];
    for (let i = 1; i <= 10; i++) actions.push(mkAction(`act_sword_${i}`, `剑招_${i}`, 'active', 'grp_sword', 'full'));
    for (let i = 1; i <= 10; i++) actions.push(mkAction(`act_spear_${i}`, `枪招_${i}`, 'active', 'grp_spear', 'strike'));
    for (let i = 1; i <= 4; i++) actions.push(mkAction(`hit_spear_${i}`, `枪受击_${i}`, 'hit', 'grp_spear'));
    for (let i = 1; i <= 4; i++) actions.push(mkAction(`dodge_sword_${i}`, `剑闪避_${i}`, 'dodge', 'grp_sword'));
    for (let i = 1; i <= 4; i++) actions.push(mkAction(`parry_spear_${i}`, `枪招架_${i}`, 'parry', 'grp_spear'));
    for (let i = 1; i <= 4; i++) actions.push(mkAction(`stance_spear_${i}`, `枪站姿_${i}`, 'stance', 'grp_spear'));

    lib.timelineActions = actions;
    lib.activeTimelineId = actions[0].id;
    lib.timeline = Core.copy(actions[0].timeline);

    await storage.execute({
      requestId: 'seed-action-tree-ux',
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
    ipcMain.handle('test:append-external-action', async () => {
      const cur = await storage.load();
      const nextLib = Core.copy(cur.library);
      const tl = Core.defaultTimeline();
      tl.name = '外部热刷新新动作';
      nextLib.timelineActions.push({ id: 'ext_hot_action', name: '外部热刷新新动作', parentId: 'grp_spear', category: 'parry', timeline: tl });
      return storage.execute({ expectedRevision: cur.revision, requestId: 'ext_append_1', source: 'ai', operations: [{ type: 'library.replace', library: nextLib }] });
    });
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save']) {
      ipcMain.handle(name, () => (name === 'planning:load' ? { data: '' } : { ok: true }));
    }

    win = new BrowserWindow({
      width: 1440,
      height: 900,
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
      const setInput = (id, value) => { $(id).value = value; $(id).dispatchEvent(new Event('input', { bubbles: true })); };

      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(450);

      // A. 骨骼页左侧「姿势与分组」空格多关键词模糊 AND 搜索
      setInput('sf-search', '长剑 格挡');
      await wait(60);
      const treeRows1 = [...document.querySelectorAll('#sf-tree [data-node]')].map(n => n.dataset.node);
      check(treeRows1.includes('pg_sword') && treeRows1.includes('p_sw_block') && !treeRows1.includes('p_sw_thrust') && !treeRows1.includes('pg_spear'),
        'skeleton pose tree multi-keyword AND matches path+name: ' + JSON.stringify(treeRows1));
      setInput('sf-search', '前冲 长枪');
      await wait(60);
      const treeRows2 = [...document.querySelectorAll('#sf-tree [data-node]')].map(n => n.dataset.node);
      check(treeRows2.includes('pg_spear') && treeRows2.includes('p_sp_thrust') && !treeRows2.includes('p_sw_thrust'),
        'skeleton pose tree reversed-order multi-keyword AND works: ' + JSON.stringify(treeRows2));
      setInput('sf-search', '');

      // 切到时间轴编辑
      $('sf-view-timeline').click();
      await wait(300);

      // B. 「选择骨骼姿势」弹窗空格多关键词模糊 AND 搜索
      $('sf-frame-pose-picker-toggle').click();
      await wait(120);
      setInput('sf-frame-pose-search', '长剑 突刺');
      await wait(80);
      let modalPoses = [...document.querySelectorAll('#sf-frame-pose-tree [data-frame-pose-select]')].map(n => n.dataset.framePoseSelect);
      check(modalPoses.length === 1 && modalPoses[0] === 'p_sw_thrust', 'frame pose picker AND search "长剑 突刺": ' + JSON.stringify(modalPoses));
      setInput('sf-frame-pose-search', '前冲 长剑');
      await wait(80);
      modalPoses = [...document.querySelectorAll('#sf-frame-pose-tree [data-frame-pose-select]')].map(n => n.dataset.framePoseSelect);
      check(modalPoses.length === 1 && modalPoses[0] === 'p_sw_thrust', 'frame pose picker reversed AND search "前冲 长剑": ' + JSON.stringify(modalPoses));
      $('sf-frame-pose-close').click();
      await wait(80);

      const tree = $('sf-action-tree');

      // C. 时间轴左侧「动作库」空格多关键词模糊 AND 搜索
      setInput('sf-action-search', '枪 招架');
      await wait(80);
      let actionSearchRows = [...tree.querySelectorAll('[data-action-row]')].map(n => n.dataset.actionRow);
      check(actionSearchRows.length === 4 && actionSearchRows.every(id => id.startsWith('parry_spear_')),
        'action tree AND search "枪 招架": ' + JSON.stringify(actionSearchRows));
      setInput('sf-action-search', '招架 枪');
      await wait(80);
      actionSearchRows = [...tree.querySelectorAll('[data-action-row]')].map(n => n.dataset.actionRow);
      check(actionSearchRows.length === 4 && actionSearchRows.every(id => id.startsWith('parry_spear_')),
        'action tree reversed AND search "招架 枪": ' + JSON.stringify(actionSearchRows));
      setInput('sf-action-search', '');
      await wait(80);

      // D. 选中动作时保持 scrollTop
      tree.scrollTop = 280;
      await wait(50);
      const beforeScroll = tree.scrollTop;
      tree.querySelector('[data-action-select="dodge_sword_2"]').click();
      await wait(200);
      check(Math.abs(tree.scrollTop - beforeScroll) <= 2, 'selecting action keeps scrollTop: ' + JSON.stringify({ beforeScroll, afterScroll: tree.scrollTop }));

      // E. 跨大类同名分组独立展开 + 被点击行视觉零跳动！
      // 先收起「主动动作 -> 枪」和「招架动作 -> 枪」
      tree.querySelector('[data-action-group-cat="active"][data-action-group-toggle="grp_spear"]').click();
      await wait(60);
      tree.querySelector('[data-action-group-cat="parry"][data-action-group-toggle="grp_spear"]').click();
      await wait(60);

      // 滚动使「招架动作 -> 枪」落在可视区中段
      const parrySpearBtn = () => tree.querySelector('[data-action-group-cat="parry"][data-action-group-toggle="grp_spear"]');
      const activeSpearBtn = () => tree.querySelector('[data-action-group-cat="active"][data-action-group-toggle="grp_spear"]');
      check(activeSpearBtn().closest('[aria-expanded]')?.getAttribute('aria-expanded') === 'false', 'active->spear is collapsed');
      check(parrySpearBtn().closest('[aria-expanded]')?.getAttribute('aria-expanded') === 'false', 'parry->spear is collapsed');

      tree.scrollTop = 220;
      await wait(40);
      const beforeAnchorY = parrySpearBtn().getBoundingClientRect().top;
      parrySpearBtn().click();
      await wait(100);
      const afterAnchorY = parrySpearBtn().getBoundingClientRect().top;

      check(parrySpearBtn().closest('[aria-expanded]')?.getAttribute('aria-expanded') === 'true', 'parry->spear expanded');
      check(activeSpearBtn().closest('[aria-expanded]')?.getAttribute('aria-expanded') === 'false', 'active->spear stayed collapsed (independent per category)');
      check(Math.abs(afterAnchorY - beforeAnchorY) <= 1.5, 'expanding group keeps clicked row anchored at exact Y: ' + JSON.stringify({ beforeAnchorY, afterAnchorY }));

      // F. 大类独立收起/展开 & 「全部收起 / 全部展开」
      const toggleAll = $('sf-action-toggle-all');
      check(toggleAll.textContent === '全部收起', 'starts as 全部收起');
      toggleAll.click();
      await wait(650);
      check(toggleAll.textContent === '全部展开' && tree.querySelectorAll('[data-action-row]').length === 0, 'collapsed all categories and groups');
      toggleAll.click();
      await wait(650);
      check(toggleAll.textContent === '全部收起' && tree.querySelectorAll('[data-action-row]').length === 36, 'expanded all categories and groups');

      // G. 刷新按钮布局不溢出，且能直接热加载外部写入的新动作（无需重启应用）
      const refreshBtn = $('sf-action-refresh');
      check(refreshBtn && refreshBtn.textContent === '刷新', 'refresh button exists');
      const headRect = document.querySelector('.sf-action-sidebar-head').getBoundingClientRect();
      const groupBtnRect = $('sf-action-new-group').getBoundingClientRect();
      check(groupBtnRect.right <= headRect.right + 2, 'header buttons fit without overflowing sidebar: ' + JSON.stringify({ headRight: headRect.right, groupRight: groupBtnRect.right }));

      // 模拟外部进程写入磁盘后点击「刷新」
      check(!tree.querySelector('[data-action-row="ext_hot_action"]'), 'external action not yet loaded');
      return { anchorDelta: Math.abs(afterAnchorY - beforeAnchorY), totalActions: tree.querySelectorAll('[data-action-row]').length };
    })()`);

    // 外部直接写入一个新动作到磁盘
    const curDisk = await storage.load();
    const extLib = Core.copy(curDisk.library);
    const extTl = Core.defaultTimeline(); extTl.name = '外部热刷新新动作';
    extLib.timelineActions.push({ id: 'ext_hot_action', name: '外部热刷新新动作', parentId: 'grp_spear', category: 'parry', timeline: extTl });
    await storage.execute({ expectedRevision: curDisk.revision, requestId: 'ext_hot_write', source: 'ai', operations: [{ type: 'library.replace', library: extLib }] });

    const refreshResult = await win.webContents.executeJavaScript(`(async()=>{
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const tree = $('sf-action-tree');
      $('sf-action-refresh').click();
      await wait(350);
      return {
        hasExtAction: Boolean(tree.querySelector('[data-action-row="ext_hot_action"]')),
        totalActionsAfterRefresh: tree.querySelectorAll('[data-action-row]').length,
        countBadge: $('sf-action-sidebar-count').textContent
      };
    })()`);

    assert.equal(refreshResult.hasExtAction, true, 'refresh loads newly written external action without restart');
    assert.equal(refreshResult.totalActionsAfterRefresh, 37);
    assert.equal(refreshResult.countBadge, '37');
    assert.ok(result.anchorDelta <= 1.5);
    assert.equal(result.totalActions, 36);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ passed: true, result, refreshResult }));
    await fs.rm(directory, { recursive: true, force: true });
    win.destroy();
    app.exit(0);
  } catch (error) {
    console.error(error);
    if (directory) await fs.rm(directory, { recursive: true, force: true }).catch(() => {});
    app.exit(1);
  }
});
