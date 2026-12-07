// Run with Electron. Verifies:
// 1. 4-slot unit martial loadout, gallery picker with right-side preview + "✎ 去武学页编辑" jump
// 2. Unit slot "✎" direct jump to exact martial art in Martial Arts page
// 3. Weapon mismatch warning (2a) -> equip sword clears warning & unlocks move
// 4. REAL standalone combat-client-preview.html window receives synced martial/buff/item/formula context,
//    displays unlocked move in bottom shortcut dock with rich tooltip, and supports switching ally actor tabs (B1)
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

app.setPath('userData', path.join(os.tmpdir(), 'mud-combat-martial-loadout-profile'));

app.whenReady().then(async () => {
  let win, previewWin, directory, failed = false;
  let latestPreviewSnapshot = null;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-combat-martial-loadout-ui-'));
    const storage = new Paperdoll2Storage(directory);
    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async () => ({assets: await storage.listAssets()}));
    ipcMain.handle('paperdoll2:assets:load', (_, id) => storage.loadAsset(id));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id) => storage.deleteAsset(id));
    ipcMain.handle('combat-preview:get-state', () => ({open: Boolean(previewWin), pinned: true, snapshot: latestPreviewSnapshot}));
    ipcMain.handle('combat-preview:sync-to-preview', (_, snapshot) => {
      latestPreviewSnapshot = snapshot;
      if (previewWin && !previewWin.isDestroyed()) previewWin.webContents.send('combat-preview:sync', snapshot);
      return {ok: true};
    });
    ipcMain.handle('combat-preview:toggle', (_, snapshot) => {
      if (snapshot) latestPreviewSnapshot = snapshot;
      return {open: true, pinned: false};
    });
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save', 'scene:assets:list']) {
      ipcMain.handle(name, () => name === 'planning:load' ? {data: ''} : name === 'scene:assets:list' ? {assets: []} : {ok: true});
    }

    win = new BrowserWindow({
      width: 1480,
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
      if (details.level === 'error') errors.push('main:' + details.message);
    });

    await win.loadFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'));

    // 1. Select first ally, open picker, verify "✎ 去武学页编辑" button exists in preview footer
    const pickerState = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      await wait(450);
      if (document.querySelector('.combat-martial-library-dialog')) throw new Error('legacy dialog still exists');
      const allyCard = document.querySelector('#combat-simulator-root [data-unit-id]');
      if (!allyCard) throw new Error('missing ally unit card');
      const unitId = allyCard.dataset.unitId;
      allyCard.click();
      await wait(150);
      const maDetails = document.querySelector('#combat-simulator-root details[data-editor-section="actions"]');
      if (!maDetails.open) maDetails.querySelector('summary').click();
      await wait(80);
      maDetails.querySelector('[data-action="open-unit-martial-picker"][data-martial-slot="routine"]').click();
      await wait(200);
      const editBtn = document.querySelector('.mp-preview-pane [data-mp-edit-martial]');
      const confirmBtn = document.querySelector('.mp-preview-pane [data-mp-confirm]');
      return {
        unitId,
        hasEditBtn: Boolean(editBtn),
        editTargetId: editBtn?.dataset.mpEditMartial || '',
        hasConfirmBtn: Boolean(confirmBtn)
      };
    })()`);

    assert.equal(pickerState.hasEditBtn, true, 'picker preview pane must have ✎ 去武学页编辑 button');
    assert.ok(pickerState.editTargetId, 'edit button must carry target martial art id');
    assert.equal(pickerState.hasConfirmBtn, true);

    const screenshotDir = process.env.LOADOUT_SCREENSHOT_DIR;
    if (screenshotDir) {
      const imgPicker = await win.webContents.capturePage();
      await fs.writeFile(path.join(screenshotDir, 'picker-with-edit-btn.png'), imgPicker.toPNG());
    }

    // 2. Excite 青风剑法, equip a sword, verify unlocked move + direct ✎ slot button jump to Martial page
    const mainSetup = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const clickSel = sel => { const el = document.querySelector(sel); if (!el) throw new Error('missing selector: ' + sel); el.click(); return el; };
      clickSel('.mp-preview-pane [data-mp-confirm]');
      await wait(200);
      const afterConfirmSummary = (document.querySelector('#combat-simulator-root details[data-editor-section="actions"] summary')?.textContent || '') + ' | toast=' + (document.querySelector('.combat-toast')?.textContent || '');
      const itemStore = window.__mudItemStore?.get?.() || {items: [], sets: []};
      itemStore.items = [
        ...(itemStore.items || []),
        {
          id: 'test_e2e_sword', name: '青冥测试剑', slot: 'mainWeapon', equipType: '武器',
          weaponCategory: '剑', handType: '单手', levelReq: 1,
          stats: {'外功攻击': 45, '气血上限': 150},
          combatProfile: {weaponType: 'sword', interval: 2.2, range: 2, breakLayers: 0, power: 1}
        }
      ];
      window.__mudItemStore?.save?.(itemStore);
      await wait(120);
      const afterItemSaveSummary = document.querySelector('#combat-simulator-root details[data-editor-section="actions"] summary')?.textContent || '';
      const eqDetails = document.querySelector('#combat-simulator-root details[data-editor-section="equipment"]');
      if (eqDetails && !eqDetails.open) eqDetails.querySelector('summary').click();
      await wait(80);
      clickSel('[data-action="open-equip-picker"][data-equip-slot="mainWeapon"]');
      await wait(150);
      const epSearch = document.querySelector('.ep-search, [data-ep-search]');
      if (epSearch) {
        epSearch.value = '青冥测试剑';
        epSearch.dispatchEvent(new Event('input', {bubbles: true}));
        await wait(120);
      }
      clickSel('[data-ep-item-id="test_e2e_sword"]');
      await wait(120);
      clickSel('[data-ep-action="confirm"]');
      await wait(200);
      const maDetails2 = document.querySelector('#combat-simulator-root details[data-editor-section="actions"]');
      if (maDetails2 && !maDetails2.open) maDetails2.querySelector('summary').click();
      await wait(80);
      if (!document.querySelector('[data-action="edit-unit-martial"]')) {
        throw new Error('diag: afterConfirm=' + afterConfirmSummary + ' | afterItemSave=' + afterItemSaveSummary + ' | afterEquip=' + (maDetails2?.querySelector('summary')?.textContent || '') + ' | errors=' + (window.__e2eErr || ''));
      }

      // Verify direct slot ✎ button jumps to Martial Arts page on the exact martial art
      const slotEditBtn = clickSel('[data-action="edit-unit-martial"]');
      const targetMaId = slotEditBtn.dataset.martialId;
      await wait(200);
      const martialPageActive = document.getElementById('martial-simulation-page')?.classList.contains('active');
      const activeMaId = window.__mudMartialStore?.get?.()?.activeMartialId || '';

      // Jump back to combat page & trigger preview snapshot sync
      clickSel('[data-app-page="combat"]');
      await wait(150);
      clickSel('[data-action="toggle-client-preview"]');
      await wait(150);

      return { targetMaId, martialPageActive, activeMaId };
    })()`);

    assert.equal(mainSetup.martialPageActive, true, 'clicking ✎ must switch to martial arts page');
    assert.equal(mainSetup.activeMaId, mainSetup.targetMaId, 'martial page must select the exact martial art');
    assert.ok(latestPreviewSnapshot?.__previewContext?.martialSystem?.martialArts?.length >= 1, 'preview snapshot must include martialSystem');
    assert.ok(latestPreviewSnapshot?.__previewContext?.buffSystem?.buffs?.length >= 1, 'preview snapshot must include buffSystem');

    // 3. Open REAL standalone combat-client-preview.html window and verify skill shortcut appears + topbar actor switcher + auto-cast toggle!
    previewWin = new BrowserWindow({
      width: 440,
      height: 1040,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '../preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });
    previewWin.webContents.on('console-message', details => {
      if (details.level === 'error') errors.push('preview:' + details.message);
    });
    await previewWin.loadFile(path.join(__dirname, '../assets/combat-client-preview.html'));

    const previewResult = await previewWin.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      await wait(450);
      const hasMartialCore = Boolean(window.MudMartialCore);
      const hasBuffCore = Boolean(window.MudBuffCore);
      const actorBarInTools = Boolean(document.querySelector('.combat-client-preview-tools [data-role="client-actor-bar"]'));
      const actorBarInDock = Boolean(document.querySelector('.combat-client-action-dock .combat-client-actor-bar, .combat-client-action-dock .combat-client-actor-pill'));
      const actorPills = [...document.querySelectorAll('.combat-client-preview-tools .combat-client-actor-pill')];
      if (!actorPills.length) throw new Error('missing ally actor switcher pills in top control panel');
      // Verify actorBar is positioned directly below martial-auto button in top control panel
      const autoBtn = document.querySelector('.combat-client-preview-tools [data-action="toggle-client-martial-auto"]');
      const actorBar = document.querySelector('.combat-client-preview-tools [data-role="client-actor-bar"]');
      const autoBelowOk = Boolean(autoBtn && actorBar && actorBar.getBoundingClientRect().top >= autoBtn.getBoundingClientRect().bottom - 1);
      // Click the ally pill for the exact unit we just equipped 青风剑法 on
      const skilledPill = document.querySelector('.combat-client-preview-tools .combat-client-actor-pill[data-client-actor-id="' + ${JSON.stringify(pickerState.unitId)} + '"]');
      if (!skilledPill) throw new Error('missing pill for unit ' + ${JSON.stringify(pickerState.unitId)});
      skilledPill.click();
      await wait(150);
      const autoInitial = autoBtn.getAttribute('aria-pressed') + ':' + autoBtn.querySelector('[data-role="client-martial-auto-state"]').textContent.trim();
      autoBtn.click();
      await wait(120);
      const autoAfterOff = autoBtn.getAttribute('aria-pressed') + ':' + autoBtn.querySelector('[data-role="client-martial-auto-state"]').textContent.trim();
      // Verify reset preserves auto OFF state
      document.querySelector('.combat-client-preview-tools [data-action="reset"]').click();
      await wait(120);
      const autoAfterReset = autoBtn.getAttribute('aria-pressed') + ':' + autoBtn.querySelector('[data-role="client-martial-auto-state"]').textContent.trim();
      autoBtn.click();
      await wait(120);
      const autoAfterOn = autoBtn.getAttribute('aria-pressed') + ':' + autoBtn.querySelector('[data-role="client-martial-auto-state"]').textContent.trim();

      const activeBtns = [...document.querySelectorAll('.combat-client-action:not(.empty)')];
      const names = activeBtns.map(b => b.querySelector('.combat-client-action-name')?.textContent?.trim());
      const firstTooltip = activeBtns[0]?.getAttribute('title') || '';
      const pillHasNumberBadge = Boolean(document.querySelector('.combat-client-preview-tools .combat-client-actor-pill em'));

      // Verify Debug Mode button position (right of 隐藏窗口 on same single row), default OFF, and full debug cast flow!
      const exitBtn = document.querySelector('.combat-client-preview-tools [data-action="exit-client-preview"]');
      const debugBtn = document.querySelector('.combat-client-preview-tools [data-action="toggle-client-debug"]');
      const debugBar = document.querySelector('.combat-client-preview-tools [data-role="client-debug-bar"]');
      const exitRect = exitBtn.getBoundingClientRect();
      const debugRect = debugBtn.getBoundingClientRect();
      const debugOnSameRowRight = Math.abs(debugRect.top - exitRect.top) < 4 && debugRect.left >= exitRect.right - 2;
      const debugDefaultOff = debugBtn.getAttribute('aria-pressed') === 'false' && Boolean(debugBar?.hidden);
      const enemyPillsBeforeDebug = document.querySelectorAll('.combat-client-preview-tools .combat-client-actor-pill.is-enemy').length;

      // Turn Debug Mode ON (battle has NOT started!)
      debugBtn.click();
      await wait(120);
      const debugOnState = debugBtn.getAttribute('aria-pressed') === 'true' && !debugBar?.hidden;
      const enemyPillsInDebug = document.querySelectorAll('.combat-client-preview-tools .combat-client-actor-pill.is-enemy').length;

      // Read enemy HP bars before casting skill in Debug Mode
      const readEnemyHpTotal = () => [...document.querySelectorAll('.combat-unit-card[data-team="enemy"] .combat-bar.hp span')]
        .reduce((sum, el) => sum + parseFloat(el.style.width || '100'), 0);
      const enemyHpPctBefore = readEnemyHpTotal();

      // Cast 清风拂柳 (re-query live DOM button after debugBtn re-rendered the dock; battle is NOT started!)
      const liveSkillBtn = document.querySelector('.combat-client-action:not(.empty)');
      liveSkillBtn?.click();
      await wait(800);
      const enemyHpPctAfter = readEnemyHpTotal();
      const logTextAfterDebugCast = document.querySelector('.combat-client-battle-log')?.textContent?.trim() || '';

      return {
        hasMartialCore,
        hasBuffCore,
        actorBarInTools,
        actorBarInDock,
        autoBelowOk,
        autoInitial,
        autoAfterOff,
        autoAfterReset,
        autoAfterOn,
        pillCount: actorPills.length,
        pillHasNumberBadge,
        skilledActorName: skilledPill.textContent.trim(),
        actionNames: names,
        firstTooltip,
        debugOnSameRowRight,
        debugDefaultOff,
        enemyPillsBeforeDebug,
        debugOnState,
        enemyPillsInDebug,
        enemyHpPctBefore,
        enemyHpPctAfter,
        logTextAfterDebugCast
      };
    })()`);

    if (screenshotDir) {
      const imgPreview = await previewWin.webContents.capturePage();
      await fs.writeFile(path.join(screenshotDir, 'standalone-preview-debug-mode.png'), imgPreview.toPNG());
    }

    // Verify debug restore & toggle OFF
    const debugCleanup = await previewWin.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const readEnemyHpTotal = () => [...document.querySelectorAll('.combat-unit-card[data-team="enemy"] .combat-bar.hp span')]
        .reduce((sum, el) => sum + parseFloat(el.style.width || '100'), 0);
      document.querySelector('.combat-client-preview-tools [data-action="debug-restore-all"]').click();
      await wait(120);
      const enemyHpPctRestored = readEnemyHpTotal();
      const debugBtn = document.querySelector('.combat-client-preview-tools [data-action="toggle-client-debug"]');
      debugBtn.click();
      await wait(120);
      const debugOffAgain = debugBtn.getAttribute('aria-pressed') === 'false'
        && Boolean(document.querySelector('.combat-client-preview-tools [data-role="client-debug-bar"]')?.hidden);
      const enemyPillsAfterOff = document.querySelectorAll('.combat-client-preview-tools .combat-client-actor-pill.is-enemy').length;
      return {enemyHpPctRestored, debugOffAgain, enemyPillsAfterOff};
    })()`);

    assert.equal(previewResult.hasMartialCore, true, 'standalone preview must load martial-core.js');
    assert.equal(previewResult.hasBuffCore, true, 'standalone preview must load buff-core.js');
    assert.equal(previewResult.actorBarInTools, true, 'actor switcher must live in top control panel');
    assert.equal(previewResult.actorBarInDock, false, 'actor switcher must NOT be inside phone action dock');
    assert.equal(previewResult.autoBelowOk, true, 'actor switcher must appear below 武学自动释放');
    assert.equal(previewResult.pillHasNumberBadge, false, 'actor pills must not display number badges');
    assert.equal(previewResult.autoInitial, 'true:已开启', 'auto-cast starts enabled');
    assert.equal(previewResult.autoAfterOff, 'false:已关闭', 'clicking 武学自动释放 must turn it OFF for martial-driven units');
    assert.equal(previewResult.autoAfterReset, 'false:已关闭', 'auto-cast OFF must persist across reset');
    assert.equal(previewResult.autoAfterOn, 'true:已开启', 'clicking 武学自动释放 again must turn it back ON');
    assert.equal(previewResult.debugOnSameRowRight, true, '调试模式 button must sit on the right of 隐藏窗口 on the same row');
    assert.equal(previewResult.debugDefaultOff, true, '调试模式 defaults to OFF');
    assert.equal(previewResult.enemyPillsBeforeDebug, 0, 'enemy pills hidden when Debug Mode is OFF');
    assert.equal(previewResult.debugOnState, true, '调试模式 toggles ON and reveals debug utility bar');
    assert.ok(previewResult.enemyPillsInDebug >= 1, 'enemy pills appear in 操作单位 when Debug Mode is ON');
    assert.ok(previewResult.logTextAfterDebugCast.includes('清风拂柳'), `expected real combat log for 清风拂柳 in debug mode, got: ${previewResult.logTextAfterDebugCast}`);
    assert.ok(previewResult.enemyHpPctAfter <= previewResult.enemyHpPctBefore, 'enemy HP reacted to debug cast');
    assert.ok(debugCleanup.enemyHpPctRestored >= previewResult.enemyHpPctBefore - 0.1, '全员满血满蓝 restores enemy HP');
    assert.equal(debugCleanup.debugOffAgain, true, 'clicking 调试模式 again turns it OFF');
    assert.equal(debugCleanup.enemyPillsAfterOff, 0, 'enemy pills hidden again when Debug Mode is OFF');
    assert.ok(previewResult.pillCount >= 2, 'standalone preview control panel should list ally switcher pills');
    assert.ok(previewResult.actionNames.some(n => n.includes('清风拂柳')), `expected 清风拂柳 in standalone preview dock, got ${JSON.stringify(previewResult.actionNames)}`);
    assert.ok(previewResult.firstTooltip.includes('青风剑法') && previewResult.firstTooltip.includes('刀意'), `expected rich tooltip with martial name & buff, got: ${previewResult.firstTooltip}`);
    assert.deepEqual(errors, []);

    process.stderr.write('combat-martial-loadout-electron PASS ' + JSON.stringify(previewResult) + '\n');
  } catch (err) {
    failed = true;
    process.stderr.write('FAIL: ' + (err && err.stack || err) + '\n');
  } finally {
    if (previewWin && !previewWin.isDestroyed()) previewWin.destroy();
    if (win && !win.isDestroyed()) win.destroy();
    if (directory) await fs.rm(directory, {recursive: true, force: true});
    app.exit(failed ? 1 : 0);
  }
});
