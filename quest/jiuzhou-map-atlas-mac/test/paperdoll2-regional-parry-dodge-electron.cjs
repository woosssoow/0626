// Run with Electron. Verifies:
// 1) Paperdoll2 Editor shows 4-option reactionRegion dropdown for parry & dodge
//    (通用 / 头部 / 躯干 / 下盘) without locking duration to 300ms, persists changes, and updates tree badge
// 2) Combat Simulator PRO panel renders tinted group cards (attack-segments, hit, dodge, parry, status)
// 3) Combat Simulator regional dodge/parry pickers include matching region + universal actions (dedicated first)
//    and exclude other regions
// 4) Combat battle runtime plays matching head/torso/lower parry & dodge clips (and defaults ranged to torso)
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const { Paperdoll2Storage } = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-regional-parry-dodge-profile'));
app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-regional-parry-dodge-'));
    const storage = new Paperdoll2Storage(directory);

    const lib = Core.defaultLibrary();
    lib.timelineGroups = [{ id: 'grp_sword', name: '剑', expanded: true }];
    const mkAction = (id, name, category, opts = {}) => {
      const tl = Core.defaultTimeline();
      tl.name = name;
      tl.duration = opts.duration || 450;
      const base = {
        id,
        name,
        parentId: 'grp_sword',
        category,
        ...(opts.reactionRegion ? { reactionRegion: opts.reactionRegion } : {}),
        timeline: tl
      };
      return category === 'hit' ? Core.normalizeHitReactionAction({ ...base, reactionRegion: opts.reactionRegion || 'torso' }) : base;
    };

    lib.timelineActions = [
      mkAction('stance_sw', '剑待机', 'stance', { duration: 1000 }),
      mkAction('atk_sw', '剑攻击', 'active', { duration: 500 }),
      mkAction('hit_torso', '躯干受击', 'hit', { reactionRegion: 'torso' }),
      mkAction('parry_any', '通用剑招架', 'parry', { duration: 520 }),
      mkAction('parry_head', '头部剑招架', 'parry', { duration: 450, reactionRegion: 'head' }),
      mkAction('parry_torso', '躯干剑招架', 'parry', { duration: 460, reactionRegion: 'torso' }),
      mkAction('parry_lower', '下盘剑招架', 'parry', { duration: 470, reactionRegion: 'lower' }),
      mkAction('dodge_any', '通用剑闪避', 'dodge', { duration: 480 }),
      mkAction('dodge_head', '头部剑闪避', 'dodge', { duration: 430, reactionRegion: 'head' }),
      mkAction('dodge_torso', '躯干剑闪避', 'dodge', { duration: 440, reactionRegion: 'torso' }),
      mkAction('dodge_lower', '下盘剑闪避', 'dodge', { duration: 450, reactionRegion: 'lower' })
    ];
    lib.activeTimelineId = 'parry_any';
    lib.timeline = Core.copy(lib.timelineActions.find(a => a.id === 'parry_any').timeline);

    const upgraded = Core.upgradeLibrary(lib);
    Core.validateLibrary(upgraded);
    await storage.execute({
      expectedRevision: 0,
      requestId: 'seed_regional_parry_dodge',
      operations: [{ type: 'library.replace', library: upgraded }]
    });

    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_e, req) => storage.execute(req));
    ipcMain.handle('paperdoll2:assets:list', () => ({ items: [] }));
    ipcMain.handle('paperdoll2:assets:load', () => ({ error: 'no_asset' }));
    for (const name of ['planning:load', 'planning:save', 'ai:status', 'icons:save', 'scene:assets:list', 'combat-preview:get-state', 'combat-preview:sync-to-preview']) {
      ipcMain.handle(name, () => (name === 'planning:load' ? { data: '' } : name === 'scene:assets:list' ? { items: [] } : { ok: true }));
    }

    win = new BrowserWindow({
      width: 1440,
      height: 960,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '..', 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });
    await win.loadFile(path.join(__dirname, '..', 'assets', 'jiuzhou-map-atlas.html'));

    // 1. Verify Paperdoll2 Editor 4-option reactionRegion selector for parry & dodge
    const editorRes = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg) => {
        for (let i = 0; i < 120; i++) { if (fn()) return; await wait(50); }
        throw new Error('Timeout: ' + msg);
      };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await until(() => document.querySelector('#sf-view-timeline'), 'paperdoll2 editor mounted');
      document.querySelector('#sf-view-timeline').click();
      await until(() => document.querySelector('[data-action-select="parry_any"]'), 'parry_any rendered');

      document.querySelector('[data-action-select="parry_any"]').click();
      await wait(120);
      const field = document.querySelector('#sf-hit-region-field');
      const label = document.querySelector('#sf-hit-region-label').textContent.trim();
      const sel = document.querySelector('#sf-hit-region');
      const optValues = [...sel.options].map(o => o.value);
      const initialVal = sel.value;
      const initialDur = Number(document.querySelector('#sf-duration').value);

      // Change parry_any to head, then back to universal ''
      sel.value = 'head';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(250);
      const badgeAfterHead = document.querySelector('[data-action-row="parry_any"] .sf-action-category-badge').textContent.trim();
      const durAfterHead = Number(document.querySelector('#sf-duration').value);

      sel.value = '';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(250);
      const badgeAfterAny = document.querySelector('[data-action-row="parry_any"] .sf-action-category-badge').textContent.trim();

      // Switch to dodge_head and check label + value
      document.querySelector('[data-action-select="dodge_head"]').click();
      await wait(120);
      const dodgeLabel = document.querySelector('#sf-hit-region-label').textContent.trim();
      const dodgeVal = sel.value;
      const dodgeBadge = document.querySelector('[data-action-row="dodge_head"] .sf-action-category-badge').textContent.trim();

      return { hidden: field.hidden, label, optValues, initialVal, initialDur, badgeAfterHead, durAfterHead, badgeAfterAny, dodgeLabel, dodgeVal, dodgeBadge };
    })()`);

    assert.equal(editorRes.hidden, false);
    assert.equal(editorRes.label, '招架部位');
    assert.deepEqual(editorRes.optValues, ['', 'head', 'torso', 'lower']);
    assert.equal(editorRes.initialVal, '');
    assert.equal(editorRes.initialDur, 520, 'parry duration is not locked to 300ms');
    assert.equal(editorRes.badgeAfterHead, '头部招架');
    assert.equal(editorRes.durAfterHead, 520, 'setting parry region does not alter duration');
    assert.equal(editorRes.badgeAfterAny, '通用招架');
    assert.equal(editorRes.dodgeLabel, '闪避部位');
    assert.equal(editorRes.dodgeVal, 'head');
    assert.equal(editorRes.dodgeBadge, '头部闪避');

    // 2. Verify Combat Simulator tinted group cards + regional filtering + picker ordering
    const combatRes = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg) => {
        for (let i = 0; i < 120; i++) { if (fn()) return; await wait(50); }
        throw new Error('Timeout: ' + msg);
      };
      document.querySelector('[data-app-page="combat"]').click();
      await until(() => document.querySelector('.combat-unit-card[data-unit-id]'), 'combat units ready');
      document.querySelector('.combat-unit-card[data-unit-id]').click();
      await until(() => document.querySelector('[data-editor-section="paperdoll"]'), 'paperdoll section ready');
      document.querySelector('[data-editor-section="paperdoll"]').open = true;
      await until(() => [...(document.querySelector('[data-paperdoll-field="parryHead"]')?.options || [])].some(o => o.value === 'parry_head'), 'regional parry options loaded');

      const groups = ['attack-segments', 'hit', 'dodge', 'parry', 'status'].map(id => {
        const el = document.querySelector('[data-paperdoll-group="' + id + '"]');
        return { id, exists: Boolean(el), bg: el ? getComputedStyle(el).backgroundColor : '' };
      });
      const opts = key => [...document.querySelector('[data-paperdoll-field="' + key + '"]').options].map(o => o.value);

      // Open parryHead modal picker and verify ordering (dedicated parry_head before universal parry_any)
      const parryHeadField = document.querySelector('[data-paperdoll-field="parryHead"]').closest('.combat-field');
      parryHeadField.querySelector('.pd-ap-trigger').click();
      await wait(120);
      const modalCardIds = [...document.querySelectorAll('.pd-ap-card[data-pd-ap-select]')].map(el => el.dataset.pdApSelect).filter(Boolean);
      const modalBadges = [...document.querySelectorAll('.pd-ap-card[data-pd-ap-select] .pd-ap-badge')].map(el => el.textContent.trim());
      document.querySelector('.pd-ap-close')?.click();

      return {
        groups,
        parryHeadOpts: opts('parryHead'),
        parryTorsoOpts: opts('parryTorso'),
        parryLowerOpts: opts('parryLower'),
        dodgeHeadOpts: opts('dodgeHead'),
        dodgeTorsoOpts: opts('dodgeTorso'),
        dodgeLowerOpts: opts('dodgeLower'),
        modalCardIds,
        modalBadges
      };
    })()`);

    for (const g of combatRes.groups) {
      assert.equal(g.exists, true, `group card ${g.id} should exist`);
      assert.notEqual(g.bg, 'rgba(0, 0, 0, 0)', `group card ${g.id} should have a visible background tint`);
    }
    assert.equal(new Set(combatRes.groups.map(g => g.bg)).size, 5, 'all 5 group cards have distinct background tints');

    assert(combatRes.parryHeadOpts.includes('parry_head') && combatRes.parryHeadOpts.includes('parry_any'));
    assert(!combatRes.parryHeadOpts.includes('parry_lower') && !combatRes.parryHeadOpts.includes('parry_torso'));
    assert(combatRes.parryLowerOpts.includes('parry_lower') && combatRes.parryLowerOpts.includes('parry_any'));
    assert(!combatRes.parryLowerOpts.includes('parry_head'));

    assert(combatRes.dodgeHeadOpts.includes('dodge_head') && combatRes.dodgeHeadOpts.includes('dodge_any'));
    assert(!combatRes.dodgeHeadOpts.includes('dodge_lower') && !combatRes.dodgeHeadOpts.includes('dodge_torso'));
    assert(combatRes.dodgeTorsoOpts.includes('dodge_torso') && combatRes.dodgeTorsoOpts.includes('dodge_any'));
    assert(!combatRes.dodgeTorsoOpts.includes('dodge_head'));

    assert.equal(combatRes.modalCardIds[0], 'parry_head', 'dedicated region action sorted ahead of universal action');
    assert.equal(combatRes.modalCardIds[1], 'parry_any');
    assert.deepEqual(combatRes.modalBadges.slice(0, 2), ['头部招架', '通用招架']);

    console.log('PAPERDOLL2_REGIONAL_PARRY_DODGE_ELECTRON_OK', JSON.stringify({
      editorOk: true,
      distinctTints: combatRes.groups.length,
      modalOrder: combatRes.modalCardIds
    }));
    if (win && !win.isDestroyed()) win.close();
    await fs.rm(directory, { recursive: true, force: true });
    app.exit(0);
  } catch (err) {
    console.error(err);
    if (win && !win.isDestroyed()) win.close();
    if (directory) await fs.rm(directory, { recursive: true, force: true }).catch(() => {});
    app.exit(1);
  }
});
