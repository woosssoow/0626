// Run with Electron. Exercises active timeline roles (full/startup/strike/recovery),
// dark NLE multi-track ms timeline UI, real effect visibility eye switch, combo preview,
// and combat simulator 3-stage basic attack binding in an isolated temp directory.
'use strict';
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { Paperdoll2Storage } = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'mud-composed-nle-profile-'));
app.setPath('userData', profile);

app.whenReady().then(async () => {
  let win;
  let exitCode = 0;
  const directory = await fsp.mkdtemp(path.join(os.tmpdir(), 'mud-composed-nle-data-'));
  try {
    const storage = new Paperdoll2Storage(directory);
    const library = Core.defaultLibrary();
    const stanceTl = Core.defaultTimeline();
    stanceTl.name = '剑·站立';
    stanceTl.duration = 800;
    stanceTl.playback = { loop: 'loop', endPolicy: 'hold', speed: 1 };
    stanceTl.frames.push({ id: 'st_end', u: 10000, ...Core.snapshot(Core.base) });
    library.timelineActions = [
      { id: 'act_stance', name: '剑·站立', category: 'stance', parentId: null, timeline: stanceTl }
    ];
    library.activeTimelineId = 'act_stance';
    library.timeline = Core.copy(stanceTl);
    await storage.execute({
      requestId: 'seed-composed-nle',
      expectedRevision: 0,
      operations: [{ type: 'library.replace', library }]
    });

    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', async (_, body) => {
      const result = await storage.execute(body);
      if (win && !win.isDestroyed()) win.webContents.send('paperdoll2:changed', result.revision);
      return result;
    });
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({ assets: await storage.listAssets(kind) }));
    ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename', (_, payload) => storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind));
    ipcMain.handle('scene:assets:list', () => ({ assets: [] }));
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save']) {
      ipcMain.handle(name, () => (name === 'planning:load' ? { data: '' } : { ok: true }));
    }

    win = new BrowserWindow({
      width: 1500,
      height: 1050,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '../preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });
    const errors = [];
    win.webContents.on('console-message', event => {
      if (event.level === 'error') errors.push(event.message);
    });
    const html = path.join(__dirname, '../assets/jiuzhou-map-atlas.html');
    await win.loadFile(html);

    const editorResult = await win.webContents.executeJavaScript(`(async () => {
      const $ = id => document.getElementById(id);
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const check = (v, m) => { if (!v) throw new Error(m); };
      const current = async () => (await window.jiuzhouNative.loadPaperdoll2()).library;

      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(450);
      $('sf-view-timeline').click();
      await wait(180);

      async function createActive(name, role, expectedDefaultDuration) {
        $('sf-new-timeline').click();
        await wait(80);
        check($('sf-dialog').open, 'new timeline dialog opens for ' + name);
        const nameInput = document.querySelector('#sf-dialog-body [name="name"]');
        const catSelect = document.querySelector('#sf-dialog-body [name="category"]');
        const roleSelect = document.querySelector('#sf-dialog-body [name="activeRole"]');
        const durInput = document.querySelector('#sf-dialog-body [name="duration"]');
        nameInput.value = name;
        catSelect.value = 'active';
        catSelect.dispatchEvent(new Event('change', { bubbles: true }));
        await wait(30);
        roleSelect.value = role;
        roleSelect.dispatchEvent(new Event('change', { bubbles: true }));
        await wait(30);
        check(Number(durInput.value) === expectedDefaultDuration,
          role + ' default duration should be ' + expectedDefaultDuration + ', got ' + durInput.value);
        $('sf-dialog-form').requestSubmit();
        await wait(450);
      }

      // 1. Create startup (150ms), strike (500ms), recovery (150ms)
      await createActive('剑·起手', 'startup', 150);
      check($('sf-active-role').value === 'startup', 'startup role selected in toolbar');
      check($('sf-attack-point-choices').hidden === true, 'startup hides attack-point buttons');
      check(Boolean(document.querySelector('#sf-timeline-preview [data-ambient-enemy-b="true"]')),
        'startup preview shows ambient yellow Enemy B dummy');
      check(Boolean(document.querySelector('#sf-timeline-preview .sf-preview-ground-hatch')),
        'preview renders solid ground diagonal hatch');
      check(!document.querySelector('#sf-timeline-preview .sf-preview-path') &&
        !document.querySelector('#sf-timeline-preview .sf-preview-distance-line'),
        'A->B path and distance reference lines are removed');
      check(!$('sf-action-picker').hidden && $('sf-timeline-workspace').classList.contains('sf-action-sidebar-open'),
        'left action library sidebar is open by default');
      check($('sf-nle-duration-badge').textContent.trim() === '150 ms', 'NLE ruler badge shows 150 ms');
      check($('sf-nle-ruler').textContent.includes('150'), 'ms ruler shows millisecond ticks');

      await createActive('剑·收招', 'recovery', 150);
      check($('sf-active-role').value === 'recovery', 'recovery role selected in toolbar');
      check($('sf-attack-point-choices').hidden === true, 'recovery hides attack-point buttons');

      await createActive('剑·横斩', 'strike', 500);
      check($('sf-active-role').value === 'strike', 'strike role selected in toolbar');
      check($('sf-strike-anchor-field').hidden === false, 'strike exposes melee/ranged anchor selector');
      check($('sf-attack-point-choices').hidden === false, 'strike allows attack points');

      // Add a 2nd keyframe at 250ms (50%) and add a melee torso attack point
      $('sf-time').value = '250';
      $('sf-time').dispatchEvent(new Event('input', { bubbles: true }));
      $('sf-time').dispatchEvent(new Event('change', { bubbles: true }));
      await wait(100);
      $('sf-record').click();
      await wait(120);
      $('sf-attack-point-melee-torso').click();
      await wait(180);

      // 2. Import an SVG timeline effect and test NLE effect layer UX:
      //    - collapsed exit row by default
      //    - chevron expands exit row
      //    - per-layer eye toggles visible (hides on canvas & persists false)
      //    - master eye toggles all layers
      $('sf-tl-effect-library-toggle').click();
      await wait(80);
      const file = new File(
        ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#38e8cc"/></svg>'],
        'slash_arc.svg',
        { type: 'image/svg+xml' }
      );
      const dt = new DataTransfer();
      dt.items.add(file);
      $('sf-tl-effect-file').files = dt.files;
      $('sf-tl-effect-file').dispatchEvent(new Event('change', { bubbles: true }));
      await wait(120);
      document.querySelector('#sf-dialog-body [name="name"]').value = '青光斩痕';
      $('sf-dialog-form').requestSubmit();
      await wait(450);

      const assets = (await window.jiuzhouNative.listPaperdoll2Assets('timeline_effect')).assets;
      check(assets.length === 1, '1 timeline effect asset imported');
      const assetId = assets[0].id;
      document.querySelector('[data-tl-effect-use="' + assetId + '"]').click();
      await wait(350);
      $('sf-tl-effect-library-close').click();
      await wait(80);

      let lib = await current();
      const clipId = lib.timeline.effects[0]?.id;
      check(clipId, 'effect clip created on strike timeline');
      check(document.querySelector('.sf-tl-effect-exit-row').hidden === true, 'exit row collapsed by default');

      // Expand exit row via chevron
      document.querySelector('[data-tl-effect-expand="' + clipId + '"]').click();
      await wait(80);
      check(document.querySelector('.sf-tl-effect-exit-row').hidden === false, 'exit row expands on chevron click');

      // Verify effect is rendered on canvas when eye is ON
      check(Boolean(document.querySelector('#sf-timeline-preview [data-tl-effect-canvas="' + clipId + '"]')),
        'visible effect renders on preview canvas');

      // Toggle eye OFF -> hidden in editor preview AND persisted visible:false
      document.querySelector('[data-tl-effect-eye="' + clipId + '"]').click();
      await wait(450);
      check(!document.querySelector('#sf-timeline-preview [data-tl-effect-canvas="' + clipId + '"]'),
        'closed-eye effect is hidden from preview canvas');
      lib = await current();
      check(lib.timeline.effects[0].visible === false, 'closed-eye state persists as visible:false');

      // Toggle master eye -> turns all effects back ON
      $('sf-tl-effect-master-eye').click();
      await wait(450);
      lib = await current();
      check(lib.timeline.effects[0].visible === true, 'master eye restores effect visibility');
      check(Boolean(document.querySelector('#sf-timeline-preview [data-tl-effect-canvas="' + clipId + '"]')),
        'restored effect renders again on canvas');

      // Save strike timeline
      $('sf-save-timeline').click();
      await wait(500);

      // 3. Test Combo Sequence Preview (组合连播)
      $('sf-combo-toggle').click();
      await wait(80);
      check($('sf-combo-panel').hidden === false, 'combo panel opens');
      $('sf-combo-autofill').click();
      await wait(120);
      $('sf-combo-add-strike').click();
      await wait(80);
      const chips = document.querySelectorAll('#sf-combo-strip .sf-combo-chip');
      check(chips.length >= 4, 'combo strip renders stance/startup/strikes/recovery stages: ' + chips.length);
      $('sf-combo-play').click();
      await wait(150);
      $('sf-combo-play').click();
      await wait(80);

      const finalLib = await current();
      const startupId = finalLib.timelineActions.find(a => a.name === '剑·起手')?.id;
      const strikeId = finalLib.timelineActions.find(a => a.name === '剑·横斩')?.id;
      const recoveryId = finalLib.timelineActions.find(a => a.name === '剑·收招')?.id;

      // Scroll preview + NLE timeline into view for visual QA capture
      document.querySelector('#sf-timeline-preview').scrollIntoView({ block: 'start' });
      await wait(120);
      return { startupId, strikeId, recoveryId, comboChips: chips.length };
    })()`);

    await fsp.writeFile('/tmp/mud-composed-nle-ui.png', (await win.webContents.capturePage()).toPNG());

    const combatResult = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const check = (v, m) => { if (!v) throw new Error(m); };
      const ids = ${JSON.stringify(editorResult)};
      document.querySelector('[data-app-page="combat"]').click();
      for (let i = 0; i < 60; i++) {
        if (document.querySelector('.combat-unit-card[data-unit-id]') && document.querySelector('[data-paperdoll-field="attackMode"]')) break;
        await wait(60);
      }
      const card = document.querySelector('.combat-unit-card[data-unit-id]');
      check(card, 'combat simulator shows unit cards');
      card.click();
      await wait(100);
      const section = document.querySelector('[data-editor-section="paperdoll"]');
      if (section) section.open = true;
      await wait(100);

      const modeSelect = document.querySelector('[data-paperdoll-field="attackMode"]');
      check(modeSelect, 'combat simulator renders attackMode selector');
      modeSelect.value = 'composed';
      modeSelect.dispatchEvent(new Event('change', { bubbles: true }));
      for (let i = 0; i < 60; i++) {
        const opt = document.querySelector('[data-paperdoll-field="attackStartup"] option[value="' + ids.startupId + '"]');
        if (opt) break;
        await wait(60);
      }

      const startupSelect = document.querySelector('[data-paperdoll-field="attackStartup"]');
      const recoverySelect = document.querySelector('[data-paperdoll-field="attackRecovery"]');
      const segClipSelect = document.querySelector('[data-basic-segment-field="clipId"]');
      check(startupSelect && recoverySelect && segClipSelect,
        'composed mode renders startup, recovery, and per-segment strike clip selectors');

      const choose = (sel, val) => {
        const el = document.querySelector(sel);
        check(el, 'missing selector ' + sel);
        el.value = val;
        el.dispatchEvent(new Event('change', { bubbles: true }));
      };
      choose('[data-paperdoll-field="attackStartup"]', ids.startupId);
      await wait(80);
      choose('[data-paperdoll-field="attackRecovery"]', ids.recoveryId);
      await wait(80);
      choose('[data-basic-segment-field="clipId"]', ids.strikeId);
      await wait(120);

      return {
        mode: document.querySelector('[data-paperdoll-field="attackMode"]')?.value,
        startup: document.querySelector('[data-paperdoll-field="attackStartup"]')?.value,
        recovery: document.querySelector('[data-paperdoll-field="attackRecovery"]')?.value,
        segClip: document.querySelector('[data-basic-segment-field="clipId"]')?.value
      };
    })()`);

    assert.equal(combatResult.mode, 'composed');
    assert.equal(combatResult.startup, editorResult.startupId);
    assert.equal(combatResult.recovery, editorResult.recoveryId);
    assert.equal(combatResult.segClip, editorResult.strikeId);
    assert.deepEqual(errors, [], 'Electron renderer has no console errors');
    console.log(JSON.stringify({ passed: true, editorResult, combatResult, screenshot: '/tmp/mud-composed-nle-ui.png' }));
  } catch (error) {
    exitCode = 1;
    console.error(error);
    if (win) {
      await fsp.writeFile('/tmp/mud-composed-nle-failure.png', (await win.webContents.capturePage()).toPNG()).catch(() => {});
    }
  } finally {
    if (win) win.destroy();
    await fsp.rm(directory, { recursive: true, force: true }).catch(() => {});
    await fsp.rm(profile, { recursive: true, force: true }).catch(() => {});
    app.exit(exitCode);
  }
});
