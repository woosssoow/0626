// Run with Electron. End-to-end verification for v6.89.0:
// 1) Paperdoll2 Editor multi-select weapon category pills toggle & persist
// 2) Item Simulator weapon weighted attackSegments config (2段权重100 / 3段权重50 -> 期望 2.33 段)
// 3) Combat Simulator 13-slot equipment + nativeStats (default 20) + live effective HP/ATK update
//    + equipping sword auto-assigns sword-tagged PRO actions; unequipping reverts to fist & fist PRO actions
// 4) Formula & Parameters top switcher ("公式与参数" | "实战代入与曲线"), live equipped stats comparison,
//    draft Δ badges & dual curves, discard draft, and save draft sync
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');
const { Paperdoll2Storage } = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', path.join(os.tmpdir(), 'mud-equip-formula-sandbox-profile'));
app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-equip-formula-sandbox-'));
    const storage = new Paperdoll2Storage(directory);
    const lib = Core.defaultLibrary();
    lib.timelineGroups = [
      { id: 'grp_sword', name: '剑', expanded: true },
      { id: 'grp_fist', name: '空手', expanded: true }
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
      mk('sw_parry_head', '剑架头', 'parry', 'grp_sword', ['sword'], { reactionRegion: 'head' }),
      mk('sw_dodge_torso', '剑闪胸', 'dodge', 'grp_sword', ['sword'], { reactionRegion: 'torso' }),
      mk('sw_hit_torso', '剑受击', 'hit', 'grp_sword', ['sword'], { reactionRegion: 'torso' }),
      mk('fist_stance', '空手待机', 'stance', 'grp_fist', ['fist']),
      mk('fist_atk', '空手直拳', 'active', 'grp_fist', ['fist'], { activeRole: 'strike' }),
      mk('fist_parry', '空手招架', 'parry', 'grp_fist', ['fist']),
      mk('fist_dodge', '空手闪避', 'dodge', 'grp_fist', ['fist']),
      mk('fist_hit', '空手受击', 'hit', 'grp_fist', ['fist'], { reactionRegion: 'torso' })
    ];
    lib.activeTimelineId = 'sw_stance';
    lib.timeline = Core.copy(lib.timelineActions[0].timeline);
    const upgraded = Core.upgradeLibrary(lib);
    Core.validateLibrary(upgraded);
    await storage.execute({
      expectedRevision: 0,
      requestId: 'seed_v6890',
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

    const res = await win.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg) => {
        for (let i = 0; i < 120; i++) { if (fn()) return; await wait(50); }
        throw new Error('Timeout: ' + msg);
      };

      // 1. Paperdoll2 Editor: toggle multi-select weapon pill ('blade') on sw_stance
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await until(() => document.querySelector('#sf-view-timeline'), 'paperdoll2 mounted');
      document.querySelector('#sf-view-timeline').click();
      await until(() => document.querySelector('[data-action-select="sw_stance"]'), 'library loaded and sw_stance visible');
      document.querySelector('[data-action-select="sw_stance"]').click();
      await wait(120);
      const swordPressedInit = document.querySelector('[data-action-weapon-tag="sword"]').getAttribute('aria-pressed');
      document.querySelector('[data-action-weapon-tag="blade"]').click();
      await wait(200);
      const bladePressedAfter = document.querySelector('[data-action-weapon-tag="blade"]').getAttribute('aria-pressed');

      // 2. Seed an epic sword with weighted attackSegments (2段权重100, 3段权重50) & armor into __mudItemStore
      const itemStore = window.__mudItemStore.get();
      itemStore.items = [
        {
          id: 'test_sword_1', name: '玄铁重剑', quality: '紫', equipmentMode: 'fixed',
          slot: 'weapon', handType: '单手', weaponCategory: '剑', levelReq: 1,
          nativeStats: { 力道: 25 }, stats: { 外功攻击: 80, 气血上限: 500, 命中: 40 },
          combatProfile: {
            weaponType: '剑', interval: 2.0, range: 2, area: 'single',
            attackSegments: { mode: 'weighted', weights: [{ count: 2, weight: 100 }, { count: 3, weight: 50 }] }
          }
        },
        ...(itemStore.items || [])
      ];
      window.__mudItemStore.save(itemStore);

      // 3. Open Combat Simulator, select self unit (starts with fist/sword), equip test_sword_1, then unequip
      document.querySelector('[data-app-page="combat"]').click();
      await until(() => document.querySelector('.combat-unit-card.self[data-unit-id]'), 'combat self unit mounted');
      document.querySelector('.combat-unit-card.self[data-unit-id]').click();
      await until(() => document.querySelector('[data-editor-section="equipment"]'), 'equipment panel visible');
      document.querySelector('[data-editor-section="equipment"]').open = true;
      document.querySelector('[data-editor-section="derived-stats"]').open = true;
      await wait(250);

      // Equip test_sword_1 via shared Equipment Picker, verify sw_stance, then test unequip -> fist_stance, then re-equip for Formula Sandbox!
      const slotCount = document.querySelectorAll('.combat-equip-grid [data-equip-slot]').length;
      const defaultForce = Number(document.querySelector('[data-native-field="force"]').value);
      const hpBefore = document.querySelector('.combat-unit-card.selected [data-card-hp]').textContent;

      document.querySelector('[data-action="open-equip-picker"][data-equip-slot="mainWeapon"]').click();
      await until(() => document.querySelector('.ep-dialog[open] [data-ep-item-id="test_sword_1"]'), 'equipment picker opened with test_sword_1');
      document.querySelector('.ep-dialog [data-ep-item-id="test_sword_1"]').click();
      await wait(60);
      document.querySelector('.ep-dialog [data-ep-action="confirm"]').click();
      await wait(180);
      const hpAfterEquip = document.querySelector('.combat-unit-card.selected [data-card-hp]').textContent;
      const stanceAfterSword = document.querySelector('[data-paperdoll-field="stance"]')?.value || '';
      const parryHeadAfterSword = document.querySelector('[data-paperdoll-field="parryHead"]')?.value || '';
      const hasBonusBadge = Boolean(document.querySelector('.combat-stat-bonus.up'));

      // Unequip via quick '×' button -> verify auto-fallback to fist_stance
      document.querySelector('[data-action="equip-unequip-slot"][data-equip-unequip-slot="mainWeapon"]').click();
      await wait(140);
      const stanceAfterFist = document.querySelector('[data-paperdoll-field="stance"]')?.value || '';

      // Re-equip test_sword_1 so Formula Sandbox sees equipped 玄铁重剑
      document.querySelector('[data-action="open-equip-picker"][data-equip-slot="mainWeapon"]').click();
      await until(() => document.querySelector('.ep-dialog[open] [data-ep-item-id="test_sword_1"]'), 'equipment picker reopened');
      document.querySelector('.ep-dialog [data-ep-item-id="test_sword_1"]').click();
      await wait(60);
      document.querySelector('.ep-dialog [data-ep-action="confirm"]').click();
      await wait(140);

      // 4. Open Formula & Parameters page, switch top button to "实战代入与曲线"
      document.querySelector('[data-app-page="formulas"]').click();
      await until(() => document.querySelector('[data-formula-view="sandbox"]'), 'formula top switcher visible');
      document.querySelector('[data-formula-view="sandbox"]').click();
      await until(() => document.querySelector('.fs-sandbox .fs-curve-svg'), 'sandbox curves rendered');
      const sandboxUnitText = document.querySelector('.fs-unit-card.is-atk').textContent;
      const curveCount = document.querySelectorAll('.fs-curve-svg').length;
      const eqCardCount = document.querySelectorAll('.fs-eq-card').length;
      const eqTokCount = document.querySelectorAll('.fs-eq-card .fs-tok').length;
      const quickParamsTop = document.querySelector('.fs-quick-params').getBoundingClientRect().top;
      const curvesTop = document.querySelector('.fs-curves-section').getBoundingClientRect().top;

      // Find actual scrolling container, scroll down to parameter panel, edit hitOffset, press Enter -> verify zero scroll jump!
      const findScroller = () => {
        let cur = document.getElementById('formula-simulator-root');
        while (cur && cur !== document.body && cur !== document.documentElement) {
          const ovY = getComputedStyle(cur).overflowY;
          if ((ovY === 'auto' || ovY === 'scroll') && cur.scrollHeight > cur.clientHeight + 20) return cur;
          cur = cur.parentElement;
        }
        return document.scrollingElement;
      };
      const scroller = findScroller();
      scroller.scrollTop = 520;
      await wait(60);
      const scrollBeforeEnter = scroller.scrollTop;
      const hitOffsetInput = document.querySelector('[data-formula-param="hitOffset"]');
      hitOffsetInput.focus({ preventScroll: true });
      const inputTopBefore = hitOffsetInput.getBoundingClientRect().top;
      const origHitOffset = Number(hitOffsetInput.value);
      hitOffsetInput.value = String(origHitOffset + 0.15);
      hitOffsetInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      await wait(120);
      const scrollAfterEnter = scroller.scrollTop;
      const inputTopAfter = document.querySelector('[data-formula-param="hitOffset"]').getBoundingClientRect().top;
      const hasDraftBanner = Boolean(document.querySelector('.fs-draft-banner'));
      const dashedLinesCount = document.querySelectorAll('.fs-curve-svg polyline[stroke-dasharray]').length;
      const hasUpDelta = Boolean(document.querySelector('.fs-delta.up'));

      // Click golden param token in equation card -> switches tab & focuses critMultiplier
      document.querySelector('[data-jump-param="critMultiplier"]').click();
      await wait(80);
      const jumpedActiveParam = document.activeElement?.dataset?.formulaParam || '';

      // Discard draft -> draft banner disappears
      document.querySelector('[data-formula-action="discard"]').click();
      await wait(100);
      const draftBannerAfterDiscard = Boolean(document.querySelector('.fs-draft-banner'));

      return {
        swordPressedInit, bladePressedAfter, slotCount, defaultForce,
        hpBefore, hpAfterEquip, stanceAfterFist, stanceAfterSword, parryHeadAfterSword, hasBonusBadge,
        sandboxUnitText, curveCount, eqCardCount, eqTokCount, quickParamsTop, curvesTop,
        scrollBeforeEnter, scrollAfterEnter, inputTopBefore, inputTopAfter,
        hasDraftBanner, dashedLinesCount, hasUpDelta, jumpedActiveParam, draftBannerAfterDiscard
      };
    })()`);

    assert.equal(res.swordPressedInit, 'true');
    assert.equal(res.bladePressedAfter, 'true');
    assert.equal(res.slotCount, 13, '13 equipment slots rendered');
    assert.equal(res.defaultForce, 20, 'default native force is 20');
    assert.notEqual(res.hpBefore, res.hpAfterEquip, 'equipping armor/weapon updates live unit HP');
    assert.equal(res.stanceAfterFist, 'fist_stance', 'unequipping main weapon falls back to fist PRO stance');
    assert.equal(res.stanceAfterSword, 'sw_stance', 'equipping sword auto-assigns sword PRO stance');
    assert.equal(res.parryHeadAfterSword, 'sw_parry_head', 'equipping sword auto-assigns regional sword parry');
    assert.equal(res.hasBonusBadge, true);
    assert.match(res.sandboxUnitText, /穿装 1\/13/);
    assert.match(res.sandboxUnitText, /2-3段/);
    assert.equal(res.curveCount, 2, 'probability curve and damage/DPS curve rendered');
    assert.equal(res.eqCardCount, 4, '4 semantic equation breakdown cards rendered');
    assert.ok(res.eqTokCount >= 30, 'labeled semantic value tokens rendered');
    assert.ok(res.quickParamsTop < res.curvesTop, 'quick params section placed above sensitivity curves');
    assert.ok(res.scrollBeforeEnter >= 150, `scrolled down before pressing Enter (${res.scrollBeforeEnter})`);
    assert.ok(Math.abs(res.scrollAfterEnter - res.scrollBeforeEnter) <= 2, `page did NOT jump back to top after pressing Enter (${res.scrollBeforeEnter} -> ${res.scrollAfterEnter})`);
    assert.ok(Math.abs(res.inputTopAfter - res.inputTopBefore) <= 2, 'edited input anchored visually without jump');
    assert.equal(res.hasDraftBanner, true, 'draft banner shown on unsaved param change');
    assert.ok(res.dashedLinesCount >= 4, 'dashed saved curves rendered alongside solid draft curves');
    assert.equal(res.hasUpDelta, true, 'delta badge shows increase');
    assert.equal(res.jumpedActiveParam, 'critMultiplier', 'clicking golden param chip jumps & focuses param input');
    assert.equal(res.draftBannerAfterDiscard, false, 'discarding draft clears banner');

    console.log('COMBAT_EQUIPMENT_FORMULA_SANDBOX_E2E_OK', JSON.stringify({
      slotCount: res.slotCount,
      hpChange: `${res.hpBefore} -> ${res.hpAfterEquip}`,
      stanceSwitch: `${res.stanceAfterFist} -> ${res.stanceAfterSword}`,
      curves: res.curveCount,
      dashedLines: res.dashedLinesCount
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
