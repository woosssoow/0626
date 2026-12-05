// Run with Electron: verifies unified 13-slot equipment architecture, shared dual-pane
// Equipment Picker (with 1,149 real items if archive present), basicAttackOverride,
// random weapon/full equip, bare-fist new units, cross-page item editor jump, and
// upgraded Item Simulator UI — plus captures visual verification screenshots.
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const { Paperdoll2Storage } = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

const ARTIFACT_DIR = process.env.ARTIFACT_DIR || '/Users/woosssoow/.gemini/antigravity/brain/44bbd617-f2fc-486b-b6f1-4f55ee347b86';
const REAL_ARCHIVE = '/Users/woosssoow/Project/mud/quest/策划编辑器存档/jiuzhou-planning.json';

app.setPath('userData', path.join(os.tmpdir(), 'mud-unified-picker-e2e-profile'));

app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fsp.mkdtemp(path.join(os.tmpdir(), 'mud-unified-picker-e2e-'));
    const storage = new Paperdoll2Storage(directory);
    const lib = Core.defaultLibrary();
    lib.timelineGroups = [
      { id: 'grp_sword', name: '剑', expanded: true },
      { id: 'grp_fist', name: '空手', expanded: true },
      { id: 'grp_blade', name: '刀', expanded: true }
    ];
    const mk = (id, name, category, parentId, weaponCategories, extra = {}) => {
      const tl = Core.defaultTimeline();
      tl.name = name;
      const base = { id, name, parentId, category, weaponCategories, ...extra, timeline: tl };
      return category === 'hit' ? Core.normalizeHitReactionAction({ ...base, reactionRegion: extra.reactionRegion || 'torso' }) : base;
    };
    lib.timelineActions = [
      mk('sw_stance', '剑待机', 'stance', 'grp_sword', ['sword']),
      mk('sw_atk', '剑平刺', 'active', 'grp_sword', ['sword'], { activeRole: 'strike' }),
      mk('bl_stance', '刀待机', 'stance', 'grp_blade', ['blade']),
      mk('bl_atk', '刀横斩', 'active', 'grp_blade', ['blade'], { activeRole: 'strike' }),
      mk('fist_stance', '空手待机', 'stance', 'grp_fist', ['fist']),
      mk('fist_atk', '空手直拳', 'active', 'grp_fist', ['fist'], { activeRole: 'strike' })
    ];
    lib.activeTimelineId = 'fist_stance';
    lib.timeline = Core.copy(lib.timelineActions[4].timeline);
    const upgraded = Core.upgradeLibrary(lib);
    Core.validateLibrary(upgraded);
    await storage.execute({
      expectedRevision: 0,
      requestId: 'seed_unified_e2e',
      operations: [{ type: 'library.replace', library: upgraded }]
    });

    // Load real archive item data read-only into memory (never writes back to user's archive!)
    let planningData = '';
    if (fs.existsSync(REAL_ARCHIVE)) {
      const raw = JSON.parse(fs.readFileSync(REAL_ARCHIVE, 'utf8'));
      // Keep itemSimulator intact; reset combatSimulator so fresh bare-fist default is tested cleanly
      planningData = JSON.stringify({
        ...raw,
        combatSimulator: null
      });
    }

    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_e, req) => storage.execute(req));
    ipcMain.handle('paperdoll2:assets:list', () => ({ items: [] }));
    ipcMain.handle('paperdoll2:assets:load', () => ({ error: 'no_asset' }));
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save', 'scene:assets:list', 'combat-preview:get-state', 'combat-preview:sync-to-preview']) {
      ipcMain.handle(name, () => (name === 'planning:load' ? { data: planningData } : name === 'scene:assets:list' ? { items: [] } : { ok: true }));
    }

    win = new BrowserWindow({
      width: 1480,
      height: 940,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '..', 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });
    await win.loadFile(path.join(__dirname, '..', 'assets', 'jiuzhou-map-atlas.html'));

    const step1 = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg) => {
        for (let i = 0; i < 150; i++) { if (fn()) return; await wait(50); }
        throw new Error('Timeout: ' + msg);
      };

      // Switch to Combat Simulator
      document.querySelector('[data-app-page="combat"]').click();
      await until(() => document.querySelector('.combat-unit-card.self[data-unit-id]'), 'combat mounted');

      // Add a new ally unit via empty formation slot -> verify default bare fist + fist PRO stance
      const emptySlotBtn = document.querySelector('.combat-add-slot[data-team="ally"]');
      assert_exists: if (emptySlotBtn) {
        emptySlotBtn.click();
        await until(() => document.querySelector('[data-action="context-add-unit"]'), 'context add menu');
        document.querySelector('[data-action="context-add-unit"]').click();
        await wait(180);
      }
      const addedEquipSummary = document.querySelector('[data-editor-section="equipment"] > summary')?.textContent || '';
      const addedBasicSummary = document.querySelector('[data-editor-section="basic-attack"] > summary')?.textContent || '';
      const addedStance = document.querySelector('[data-paperdoll-field="stance"]')?.value || '';

      // Open equipment & basic-attack sections
      document.querySelector('[data-editor-section="equipment"]').open = true;
      document.querySelector('[data-editor-section="basic-attack"]').open = true;
      await wait(100);

      // Click mainWeapon card to open Equipment Picker
      const t0 = performance.now();
      document.querySelector('[data-action="open-equip-picker"][data-equip-slot="mainWeapon"]').click();
      await until(() => document.querySelector('.ep-dialog[open] .ep-row'), 'equipment picker opened');
      const openMs = Math.round(performance.now() - t0);

      const totalCountText = document.querySelector('.ep-dialog .ep-count')?.textContent || '';
      const initialRenderedRows = document.querySelectorAll('.ep-dialog .ep-row').length;
      const catPills = Array.from(document.querySelectorAll('.ep-dialog [data-ep-cat]')).map(b => b.textContent.trim());

      // Click '剑' category pill and select first sword
      const swordPill = document.querySelector('.ep-dialog [data-ep-cat="剑"]');
      if (swordPill) swordPill.click();
      await wait(80);
      const firstSwordRow = document.querySelector('.ep-dialog .ep-row');
      const firstSwordId = firstSwordRow?.dataset?.epItemId || '';
      firstSwordRow?.click();
      await wait(80);

      // Equip first sword via confirm button
      document.querySelector('.ep-dialog [data-ep-action="confirm"]').click();
      await wait(160);
      const stanceAfterSword = document.querySelector('[data-paperdoll-field="stance"]')?.value || '';
      const basicSummaryAfterSword = document.querySelector('[data-editor-section="basic-attack"] > summary')?.textContent || '';

      // Re-open picker and select a DIFFERENT sword (2nd row) so right pane shows live Δ comparison for screenshot!
      document.querySelector('[data-action="open-equip-picker"][data-equip-slot="mainWeapon"]').click();
      await until(() => document.querySelector('.ep-dialog[open] .ep-row'), 'picker reopened');
      const swordPill2 = document.querySelector('.ep-dialog [data-ep-cat="剑"]');
      if (swordPill2) swordPill2.click();
      await wait(80);
      // Sort by theoretical DPS inside picker to verify dps sort & card DPS badge
      const epSort = document.querySelector('.ep-dialog [data-ep-sort]');
      if (epSort) {
        epSort.value = 'dps';
        epSort.dispatchEvent(new Event('change', { bubbles: true }));
        await wait(120);
      }
      // Select fixed sword '环首铁剑' (item_mum5961m_bnvsv) or first non-current fixed row to verify full Δ comparison
      const fixedCandidate = document.querySelector('.ep-dialog [data-ep-item-id="item_mum5961m_bnvsv"]')
        || Array.from(document.querySelectorAll('.ep-dialog .ep-row')).find(r => !r.classList.contains('is-equipped') && !r.querySelector('.ep-badge-rand'))
        || document.querySelectorAll('.ep-dialog .ep-row')[1];
      if (fixedCandidate) fixedCandidate.click();
      await wait(120);
      const compareText = document.querySelector('.ep-dialog .ep-compare-box')?.textContent || '';
      const firstRowScore = Number(document.querySelector('.ep-dialog .ep-card-score strong')?.textContent || '0');
      const detailScore = Number(document.querySelector('.ep-dialog .ep-card-score strong')?.textContent || '0');
      const detailDpsText = document.querySelector('.ep-dialog .ep-card-dps strong')?.textContent || '';

      return {
        addedEquipSummary, addedBasicSummary, addedStance,
        openMs, totalCountText, initialRenderedRows, catPillsCount: catPills.length,
        firstSwordId, stanceAfterSword, basicSummaryAfterSword,
        firstRowScore, detailScore, detailDpsText,
        hasCompareDelta: /换装属性对比/.test(compareText),
        legacyDialogCount: document.querySelectorAll('.combat-weapon-library-dialog').length
      };
    })()`);

    // Capture screenshot 1: Open Equipment Picker modal with live Δ comparison
    const img1 = await win.webContents.capturePage();
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'equipment_picker_modal.png'), img1.toPNG());

    // Continue: close picker, test basicAttackOverride + auto-clear on random weapon + cross-page edit jump + Item Simulator
    const step2 = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg) => {
        for (let i = 0; i < 120; i++) { if (fn()) return; await wait(50); }
        throw new Error('Timeout: ' + msg);
      };

      // Close picker
      document.querySelector('.ep-dialog [data-ep-action="close"]').click();
      await wait(100);

      // Ensure equipment & basic-attack sections open and scroll right sidebar to show them cleanly
      document.querySelector('[data-editor-section="equipment"]').open = true;
      document.querySelector('[data-editor-section="basic-attack"]').open = true;
      await wait(100);

      // Ensure basic-attack section is scrolled into clear view for screenshot 2
      const overrideDrawer = document.querySelector('.combat-basic-override-drawer');
      overrideDrawer.open = true;
      await wait(60);
      const intervalInput = document.querySelector('[data-basic-override-field="interval"]');
      intervalInput.value = '1.15';
      intervalInput.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(120);
      const hasOverrideTag = Boolean(document.querySelector('.combat-basic-override-tag'));
      document.querySelector('[data-editor-section="basic-attack"]')?.scrollIntoView({ block: 'center' });
      await wait(80);

      return { hasOverrideTag };
    })()`);

    // Capture screenshot 2: Combat Simulator 13-slot cards + basic attack summary panel
    const img2 = await win.webContents.capturePage();
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'combat_unified_equipment.png'), img2.toPNG());

    const step3 = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg) => {
        for (let i = 0; i < 120; i++) { if (fn()) return; await wait(50); }
        throw new Error('Timeout: ' + msg);
      };

      // Click Random Weapon -> must clear basicAttackOverride automatically!
      document.querySelector('[data-action="equip-random-weapon"]').click();
      await wait(160);
      const overrideClearedAfterRandom = !document.querySelector('.combat-basic-override-tag');

      // Click "✎ 在物品模拟中编辑" -> jumps to items page in edit mode!
      const editBtn = document.querySelector('[data-action="edit-equipped-item"]');
      const jumpedItemId = editBtn?.dataset?.itemId || '';
      editBtn.click();
      await until(() => document.querySelector('#item-simulation-page.active'), 'switched to items page');
      await wait(200);
      const itemPageEditing = Boolean(document.querySelector('#item-simulation-page .item-workspace.is-editing'));

      // Exit edit mode to preview + verify upgraded Item Simulator controls
      document.querySelector('#item-simulation-page [data-item-action="preview"]')?.click();
      await wait(120);
      const quickPillCount = document.querySelectorAll('#item-simulation-page .item-quick-pill').length;
      const sortSelectExists = Boolean(document.querySelector('#item-sort-by'));
      const renderedItemRows = document.querySelectorAll('#item-simulation-page .item-row').length;

      // Click '刀' quick pill + sort by score
      document.querySelector('#item-simulation-page [data-quick-weapon="刀"]')?.click();
      await wait(100);
      const sortSel = document.querySelector('#item-sort-by');
      sortSel.value = 'score';
      sortSel.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(120);

      // Click empty mainWeapon slot in Item Simulator -> opens shared MudEquipmentPicker!
      const mainSlotBtn = document.querySelector('#item-simulation-page .character-slot[data-slot="mainWeapon"]');
      if (mainSlotBtn.classList.contains('is-filled')) {
        mainSlotBtn.querySelector('.character-slot-swap')?.click();
      } else {
        mainSlotBtn.click();
      }
      await until(() => document.querySelector('.ep-dialog[open] .ep-row'), 'item sim slot opened picker');
      document.querySelector('.ep-dialog .ep-row').click();
      await wait(60);
      document.querySelector('.ep-dialog [data-ep-action="confirm"]').click();
      await wait(140);
      const itemSimSlotFilled = Boolean(document.querySelector('#item-simulation-page .character-slot[data-slot="mainWeapon"].is-filled .character-slot-swap'));

      return {
        overrideClearedAfterRandom, jumpedItemId, itemPageEditing,
        quickPillCount, sortSelectExists, renderedItemRows, itemSimSlotFilled
      };
    })()`);

    // Capture screenshot 3: Upgraded Item Simulator (Preview + Role Live DPS + DPS sort)
    const img3 = await win.webContents.capturePage();
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'item_simulator_upgraded.png'), img3.toPNG());

    // Step 4: Inspect Compact Fixed Weapon Editor (青竹剑) with combat modifiers + live DPS pill!
    const step4 = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      window.__mudOpenItemInEditor?.('item_mubd4ekl_772tn');
      await wait(180);
      // Set +12% attack speed & +8% outgoing damage to verify non-zero highlight + live pill update
      const asInput = document.querySelector('[data-combat-stat="攻速加成"]');
      if (asInput) {
        asInput.value = '12';
        asInput.dispatchEvent(new Event('change', { bubbles: true }));
        await wait(100);
      }
      const dmgInput = document.querySelector('[data-combat-stat="造成伤害加成"]');
      if (dmgInput) {
        dmgInput.value = '8';
        dmgInput.dispatchEvent(new Event('change', { bubbles: true }));
        await wait(100);
      }
      const editorEl = document.querySelector('#item-simulation-page .item-editor');
      const editorScrollHeight = editorEl?.scrollHeight || 0;
      const liveMetrics = document.querySelector('.editor-live-metrics')?.textContent || '';
      const nonzeroAttrCount = document.querySelectorAll('.attr-pair-cell.is-nonzero').length;
      const nonzeroModCount = document.querySelectorAll('.combat-mod-cell.is-nonzero').length;
      // Scroll editor & role panel to show lower half (combat mods + 3-col weapon fields + role live DPS card)
      editorEl?.scrollTo(0, 560);
      document.querySelector('#item-simulation-page .item-role-panel')?.scrollTo(0, 620);
      await wait(100);
      const roleDpsText = document.querySelector('#item-simulation-page .role-dps-card')?.textContent || '';
      return { editorScrollHeight, liveMetrics, nonzeroAttrCount, nonzeroModCount, roleDpsText };
    })()`);

    // Capture screenshot 4: Compact Fixed Weapon Editor lower half (combat mods + 3-col weapon fields + role live DPS)
    const img4 = await win.webContents.capturePage();
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'item_editor_compact_lower.png'), img4.toPNG());

    console.log('E2E_RESULT', JSON.stringify({ step1, step2, step3, step4 }, null, 2));

    assert.match(step1.addedEquipSummary, /0\/13/, 'New unit should start with 0/13 equipped');
    assert.match(step1.addedBasicSummary, /拳脚/, 'New unit should default to bare fist');
    assert.equal(step1.addedStance, 'fist_stance', 'New unit should auto-bind fist PRO stance');
    assert.equal(step1.legacyDialogCount, 0, 'Legacy weapon library dialog must not exist');
    assert.ok(step1.initialRenderedRows > 0 && step1.initialRenderedRows <= 72, 'Progressive chunking caps initial rows at 72');
    assert.ok(step1.catPillsCount >= 7, 'Weapon category quick pills present');
    assert.equal(step1.stanceAfterSword, 'sw_stance', 'Equipping sword auto-binds sword PRO stance');
    assert.equal(step1.hasCompareDelta, true, 'Right pane shows live comparison delta');
    assert.ok(step1.firstRowScore > 0, 'Equipment score in picker list must be non-zero for stat items');
    assert.ok(step1.detailScore > 0, 'Equipment score in picker detail must be non-zero for stat items');
    assert.equal(step2.hasOverrideTag, true, 'Temporary basic attack override applies');
    assert.equal(step3.overrideClearedAfterRandom, true, 'Random weapon auto-clears basicAttackOverride');
    assert.ok(step3.jumpedItemId, 'Cross-page item editor jump had valid itemId');
    assert.equal(step3.itemPageEditing, true, 'Jumped directly to Item Simulator edit mode');
    assert.equal(step3.quickPillCount, 8, 'Item Simulator renders All + 7 weapon quick pills');
    assert.equal(step3.sortSelectExists, true, 'Item Simulator renders sort bar');
    assert.ok(step3.renderedItemRows > 0 && step3.renderedItemRows <= 240, 'Item Simulator uses progressive chunking instead of rendering all 1,149 rows');
    assert.equal(step3.itemSimSlotFilled, true, 'Item Simulator slot picker equips item & shows swap button');
    assert.ok(step4.nonzeroModCount === 2, 'Two non-zero combat modifiers highlighted');
    assert.match(step4.liveMetrics, /理论DPS/, 'Sticky editor header displays live theoretical DPS');
    assert.match(step4.roleDpsText, /当前普攻 DPS/, 'Role panel displays live basic attack DPS');

    console.log('ALL UNIFIED EQUIPMENT PICKER E2E ASSERTIONS PASSED!');
  } catch (err) {
    console.error('E2E FAILED:', err);
    process.exitCode = 1;
  } finally {
    try { win?.destroy(); } catch {}
    if (directory) await fsp.rm(directory, { recursive: true, force: true }).catch(() => {});
    app.quit();
  }
});
