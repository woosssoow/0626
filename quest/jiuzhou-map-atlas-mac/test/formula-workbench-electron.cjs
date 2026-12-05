// Run with Electron. Comprehensive E2E & visual verification for v6.89.3:
// Dual-column Formula Sandbox Workbench:
// 1) Sticky HUD bar with semantic colors & TTK delta
// 2) Left sticky parameter panel: sliders (60fps live scrub), % unit badges, per-param undo, hints
// 3) Right canvas: true math fractions (.fs-frac), airtight Card ④ (level divisor branch + formation multiplier), bidirectional hover/jump
// 4) 5-axis sensitivity curves with synchronized hover crosshair + floating tooltip
// 5) Relative pressure presets + override micro-badge + two-step safe reset confirmation
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');

const SHOT_TOP = process.env.FORMULA_SHOT_TOP || '';
const SHOT_HOVER = process.env.FORMULA_SHOT_HOVER || '';

app.setPath('userData', path.join(os.tmpdir(), 'mud-formula-workbench-profile'));
app.whenReady().then(async () => {
  let win;
  try {
    const scenarioPayload = {
      schemaVersion: 1,
      activeScenarioId: 'sc_fw_test',
      scenarios: [{
        id: 'sc_fw_test',
        name: '公式工作台验收方案',
        seed: 777,
        units: [
          {
            id: 'ally_hero',
            name: '自己',
            team: 'ally',
            isSelf: true,
            type: 'player',
            position: 'front_center',
            level: 35,
            maxHp: 2200,
            maxMp: 400,
            externalAttack: 260,
            internalAttack: 140,
            externalDefense: 120,
            internalDefense: 110,
            hit: 180,
            dodge: 110,
            crit: 195,
            antiCrit: 100,
            parry: 90,
            mainHand: { enabled: true, weaponType: 'sword', range: 3, interval: 1.5, attackSegments: { mode: 'weighted', weights: [{ segments: 2, weight: 100 }, { segments: 3, weight: 50 }] } }
          },
          {
            id: 'enemy_front',
            name: '前阵护卫',
            team: 'enemy',
            position: 'front_center',
            level: 32,
            maxHp: 1800,
            maxMp: 200,
            externalAttack: 120,
            internalAttack: 60,
            externalDefense: 140,
            internalDefense: 110,
            hit: 130,
            dodge: 105,
            crit: 90,
            antiCrit: 120,
            parry: 130,
            mainHand: { enabled: true, weaponType: 'sword', range: 2, interval: 1.8 }
          },
          {
            id: 'enemy_back',
            name: '后阵谋士',
            team: 'enemy',
            position: 'back_center',
            level: 30,
            maxHp: 1600,
            maxMp: 300,
            externalAttack: 110,
            internalAttack: 180,
            externalDefense: 95,
            internalDefense: 130,
            hit: 140,
            dodge: 120,
            crit: 110,
            antiCrit: 95,
            parry: 80,
            mainHand: { enabled: true, weaponType: 'dart', range: 5, interval: 1.7 }
          }
        ]
      }],
      scene: { layers: [] }
    };

    ipcMain.handle('paperdoll2:load', () => ({ revision: 0, library: null }));
    ipcMain.handle('paperdoll2:assets:list', () => ({ items: [] }));
    ipcMain.handle('paperdoll2:assets:load', () => ({ error: 'no_asset' }));
    ipcMain.handle('planning:load', () => ({
      data: JSON.stringify({
        version: 4,
        npcs: [],
        marks: [],
        routes: [],
        tasks: [],
        combatSimulation: scenarioPayload
      })
    }));
    ipcMain.handle('planning:save', () => ({ ok: true }));
    ipcMain.handle('scene:assets:list', () => ({ items: [] }));
    ipcMain.handle('ai:status', () => ({ ok: true }));
    ipcMain.handle('icons:save', () => ({ ok: true }));
    ipcMain.handle('combat-preview:get-state', () => null);
    ipcMain.handle('combat-preview:sync-to-preview', () => ({ ok: true }));

    win = new BrowserWindow({
      width: 1440,
      height: 920,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '..', 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });
    await win.loadFile(path.join(__dirname, '..', 'assets', 'jiuzhou-map-atlas.html'));

    const res = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg) => {
        for (let i = 0; i < 120; i++) { const v = fn(); if (v) return v; await wait(40); }
        throw new Error('Timeout: ' + msg);
      };

      document.querySelector('[data-app-page="formulas"]').click();
      await until(() => document.querySelector('[data-formula-view="sandbox"]'), 'sandbox switch button');
      document.querySelector('[data-formula-view="sandbox"]').click();
      await until(() => document.querySelector('.fs-workbench .fs-frac'), 'workbench & math fractions mounted');
      await wait(120);

      // 1. Verify two-column layout (left quick-params beside right canvas)
      const leftRect = document.querySelector('.fs-quick-params').getBoundingClientRect();
      const canvasRect = document.querySelector('.fs-canvas').getBoundingClientRect();
      const stickyCount = document.querySelectorAll('.fs-sticky-hud .fs-hud-chip').length;
      const fracCount = document.querySelectorAll('.fs-eq-card .fs-frac').length;
      const axisCount = document.querySelectorAll('[data-sandbox-axis]').length;
      const presetCount = document.querySelectorAll('[data-sandbox-preset]').length;

      // 2. Verify formation protection appears in Card ④ when targeting back-row enemy behind front-row enemy!
      const targetSelect = document.querySelector('[data-sandbox-target]');
      targetSelect.value = 'enemy_back';
      targetSelect.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(80);
      const card4TextBack = document.querySelector('.fs-eq-card.is-dmg').textContent;

      // Switch back to front enemy for slider & preset checks
      targetSelect.value = 'enemy_front';
      targetSelect.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(80);

      // 3. Test pressure preset ("越 10 级挑战") -> defender level increases by 10, Card ④ switches to negative level divisor, "覆" badge appears
      document.querySelector('[data-sandbox-preset="underLevel10"]').click();
      await wait(80);
      const card4TextUnder = document.querySelector('.fs-eq-card.is-dmg').textContent;
      const hasNegDivJump = Boolean(document.querySelector('.fs-eq-card.is-dmg [data-jump-param="levelNegativeDivisor"]'));
      const presetActive = document.querySelector('[data-sandbox-preset="underLevel10"]').classList.contains('active');

      // Test tank preset -> override micro-badge "覆" appears on stat pills
      document.querySelector('[data-sandbox-preset="tankDefense"]').click();
      await wait(80);
      const overrideTagsCount = document.querySelectorAll('.fs-unit-stat-pills .fs-ov-tag').length;
      document.querySelector('[data-formula-action="clear-overrides"]').click();
      await wait(60);

      // 4. Test slider live scrub (60fps in-place update without replacing slider DOM node!)
      const sliderBefore = document.querySelector('[data-formula-slider="hitOffset"]');
      const numBefore = document.querySelector('[data-formula-param="hitOffset"]');
      const unitBefore = document.querySelector('[data-param-unit="hitOffset"]').textContent;
      sliderBefore.value = '0.25';
      sliderBefore.dispatchEvent(new Event('input', { bubbles: true }));
      await wait(60);
      const sliderSameNode = document.querySelector('[data-formula-slider="hitOffset"]') === sliderBefore;
      const numSyncedAfterScrub = document.querySelector('[data-formula-param="hitOffset"]').value;
      const unitAfterScrub = document.querySelector('[data-param-unit="hitOffset"]').textContent;
      const hasUndoVisible = !document.querySelector('[data-undo-param="hitOffset"]').hidden;
      const hasStickySave = Boolean(document.querySelector('.fs-sticky-save'));

      // Verify inverse delta color: raising hitOffset lowers dodgeChance -> dodge delta is green (.up)!
      const dodgeRowDeltaCls = document.querySelectorAll('.fs-prob-row')[1].querySelector('.fs-delta').className;

      // Verify TTK delta badge exists & shows seconds
      const ttkText = document.querySelector('.fs-hud-chip.is-ttk').textContent;

      // 5. Test clicking dirty list toggle -> shows dirty item popover
      document.querySelector('[data-formula-action="toggle-dirty-list"]').click();
      await wait(60);
      const dirtyItemCount = document.querySelectorAll('.fs-dirty-item').length;

      // 6. Test switching to new "会心/御心" axis and triggering hover crosshair + tooltip
      document.querySelector('[data-sandbox-axis="critScale"]').click();
      await wait(80);
      const probSvg = document.querySelector('[data-curve-svg="prob"]');
      const svgRect = probSvg.getBoundingClientRect();
      probSvg.dispatchEvent(new MouseEvent('mousemove', {
        bubbles: true,
        clientX: svgRect.left + svgRect.width * 0.65,
        clientY: svgRect.top + svgRect.height * 0.5
      }));
      await wait(60);
      const probTooltipVisible = !document.querySelector('[data-curve-tooltip="prob"]').hidden;
      const dmgTooltipVisible = !document.querySelector('[data-curve-tooltip="dmg"]').hidden;
      const probTooltipText = document.querySelector('[data-curve-tooltip="prob"]').textContent;

      // 7. Test safe two-step reset confirmation (clicking reset does NOT immediately wipe draft!)
      document.querySelector('[data-formula-action="reset"]').click();
      await wait(60);
      const confirmShown = Boolean(document.querySelector('[data-formula-action="reset-confirm"]'));
      const hitStillDraft = document.querySelector('[data-formula-param="hitOffset"]').value;
      document.querySelector('[data-formula-action="reset-cancel"]').click();
      await wait(60);

      // 8. Test per-param undo button
      document.querySelector('[data-undo-param="hitOffset"]').click();
      await wait(60);
      const dirtyAfterUndo = Boolean(document.querySelector('.fs-draft-banner'));

      // Re-apply a clean draft change + critScale axis for visual screenshot inspection
      const sl2 = document.querySelector('[data-formula-slider="hitOffset"]');
      sl2.value = '0.22';
      sl2.dispatchEvent(new Event('input', { bubbles: true }));
      await wait(80);

      return {
        isTwoColumn: leftRect.right <= canvasRect.left + 2,
        leftWidth: Math.round(leftRect.width),
        canvasWidth: Math.round(canvasRect.width),
        stickyCount, fracCount, axisCount, presetCount,
        hasFormationInCard4: /阵线1层保护/.test(card4TextBack),
        hasNegDivJump, presetActive, overrideTagsCount,
        sliderSameNode, numSyncedAfterScrub, unitBefore, unitAfterScrub,
        hasUndoVisible, hasStickySave, dodgeRowDeltaCls, ttkText,
        dirtyItemCount, probTooltipVisible, dmgTooltipVisible, probTooltipText,
        confirmShown, hitStillDraft, dirtyAfterUndo
      };
    })()`);

    console.log('WORKBENCH_CHECK:', JSON.stringify(res, null, 2));

    if (SHOT_TOP) {
      const img1 = await win.webContents.capturePage();
      await fs.writeFile(SHOT_TOP, img1.toPNG());
      console.log('SHOT_TOP_SAVED:', SHOT_TOP);
    }

    // Scroll down to curves & trigger hover crosshair for second screenshot
    if (SHOT_HOVER) {
      await win.webContents.executeJavaScript(`(async () => {
        const page = document.getElementById('formula-simulation-page');
        page.scrollTop = page.scrollHeight;
        await new Promise(r => setTimeout(r, 120));
        const probSvg = document.querySelector('[data-curve-svg="prob"]');
        const r = probSvg.getBoundingClientRect();
        probSvg.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: r.left + r.width * 0.68, clientY: r.top + r.height * 0.5 }));
        await new Promise(r => setTimeout(r, 80));
      })()`);
      const img2 = await win.webContents.capturePage();
      await fs.writeFile(SHOT_HOVER, img2.toPNG());
      console.log('SHOT_HOVER_SAVED:', SHOT_HOVER);
    }

    assert.equal(res.isTwoColumn, true, 'dual-column layout active on 1440px');
    assert.equal(res.stickyCount, 6, '6 sticky HUD chips rendered');
    assert.ok(res.fracCount >= 5, `expected >= 5 stacked math fractions, got ${res.fracCount}`);
    assert.equal(res.axisCount, 5, '5 sensitivity axes rendered');
    assert.equal(res.presetCount, 5, '5 pressure presets rendered');
    assert.equal(res.hasFormationInCard4, true, 'Card ④ displays formation protection multiplier when target is protected');
    assert.equal(res.hasNegDivJump, true, 'Card ④ switches to negative level divisor when levelDiff < 0');
    assert.equal(res.presetActive, true);
    assert.ok(res.overrideTagsCount >= 2, 'override badge rendered on overridden stats');
    assert.equal(res.sliderSameNode, true, 'slider scrubbing preserves slider DOM node (60fps uninterrupted)');
    assert.equal(res.numSyncedAfterScrub, '0.25');
    assert.equal(res.unitAfterScrub, '= +25%');
    assert.equal(res.hasUndoVisible, true);
    assert.equal(res.hasStickySave, true);
    assert.match(res.dodgeRowDeltaCls, /\bup\b/, 'lower enemy dodge rate marked favorable (.up)');
    assert.match(res.ttkText, /s/, 'TTK chip shows seconds & delta');
    assert.equal(res.dirtyItemCount, 1);
    assert.equal(res.probTooltipVisible, true, 'hovering chart shows primary tooltip');
    assert.equal(res.dmgTooltipVisible, true, 'hovering chart syncs secondary tooltip');
    assert.equal(res.confirmShown, true, 'reset triggers inline confirmation');
    assert.equal(res.hitStillDraft, '0.25', 'reset does not wipe draft before confirmation');
    assert.equal(res.dirtyAfterUndo, false, 'per-param undo restores clean state');

    console.log('ALL FORMULA WORKBENCH CHECKS PASSED!');
    app.exit(0);
  } catch (err) {
    console.error('FAILED:', err);
    app.exit(1);
  } finally {
    win?.destroy();
  }
});
