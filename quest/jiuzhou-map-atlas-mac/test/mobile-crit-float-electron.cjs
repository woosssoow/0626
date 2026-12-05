// Run with Electron. End-to-end visual & geometric verification for v6.89.2:
// Mobile Client Preview floating damage upgrade (crit 25px/960ms/1.5px shake/暴击 badge/no !,
// parry tag, zero italic glyph clipping, zero viewport edge clipping, desktop untouched).
const { app, BrowserWindow, ipcMain } = require('electron');
const fs = require('fs/promises');
const path = require('path');
const os = require('os');
const assert = require('assert/strict');

const SCREENSHOT_PATH = process.env.MOBILE_CRIT_SCREENSHOT_PATH || '';

app.setPath('userData', path.join(os.tmpdir(), 'mud-mobile-crit-float-profile'));
app.whenReady().then(async () => {
  let mobileWin, desktopWin;
  try {
    const scenarioCrit = {
      schemaVersion: 1,
      activeScenarioId: 'sc_crit_test',
      scenarios: [{
        id: 'sc_crit_test',
        name: '手机暴击防裁切测试',
        seed: 12345,
        formula: {
          profile: 'safe',
          hitMin: 1,
          hitMax: 1,
          critMin: 1,
          critMax: 1,
          parryMin: 0,
          parryMax: 0
        },
        units: [
          {
            id: 'ally_1',
            name: '自己',
            team: 'ally',
            isSelf: true,
            type: 'player',
            position: 'front_center',
            level: 30,
            maxHp: 3000,
            maxMp: 500,
            externalAttack: 2400,
            internalAttack: 2400,
            externalDefense: 100,
            internalDefense: 100,
            hit: 9999,
            dodge: 1,
            crit: 9999,
            antiCrit: 1,
            parry: 0,
            mainHand: { enabled: true, weaponType: 'dart', range: 6, interval: 0.4 }
          },
          {
            id: 'enemy_edge',
            name: '后阵边角敌',
            team: 'enemy',
            position: 'back_center',
            level: 30,
            maxHp: 999999,
            maxMp: 500,
            externalAttack: 10,
            internalAttack: 10,
            externalDefense: 10,
            internalDefense: 10,
            hit: 1,
            dodge: 1,
            crit: 1,
            antiCrit: 1,
            parry: 0,
            mainHand: { enabled: true, weaponType: 'sword', range: 1, interval: 9.9 }
          }
        ]
      }],
      scene: { layers: [] }
    };

    const scenarioParry = JSON.parse(JSON.stringify(scenarioCrit));
    scenarioParry.activeScenarioId = 'sc_parry_test';
    scenarioParry.scenarios[0].id = 'sc_parry_test';
    scenarioParry.scenarios[0].formula.critMin = 0;
    scenarioParry.scenarios[0].formula.critMax = 0;
    scenarioParry.scenarios[0].formula.parryMin = 1;
    scenarioParry.scenarios[0].formula.parryMax = 1;

    let activePayload = scenarioCrit;
    let previewBridgeMode = 'standalone';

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
        combatSimulation: activePayload
      })
    }));
    ipcMain.handle('planning:save', () => ({ ok: true }));
    ipcMain.handle('scene:assets:list', () => ({ items: [] }));
    ipcMain.handle('ai:status', () => ({ ok: true }));
    ipcMain.handle('icons:save', () => ({ ok: true }));
    ipcMain.handle('combat-preview:get-state', () => (
      previewBridgeMode === 'standalone'
        ? { open: true, pinned: false, snapshot: activePayload }
        : null
    ));
    ipcMain.handle('combat-preview:sync-to-preview', () => ({ ok: true }));

    // 1. Standalone Mobile Preview Window (390x844) - Crit + Zero Clipping
    mobileWin = new BrowserWindow({
      width: 410,
      height: 880,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '..', 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });
    await mobileWin.loadFile(path.join(__dirname, '..', 'assets', 'combat-client-preview.html'));

    // Start battle and pause animations right when crit float is at peak visibility to measure & screenshot
    const critCheck = await mobileWin.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg, tries = 160) => {
        for (let i = 0; i < tries; i++) {
          const val = fn();
          if (val) return val;
          await wait(30);
        }
        throw new Error('Timeout: ' + msg);
      };

      await until(() => document.querySelector('#combat-simulator-root.client-preview-active .combat-battlefield-stage'), 'mobile stage ready');
      await wait(120);

      // Start combat
      const playBtn = document.querySelector('[data-action="toggle-run"]');
      if (playBtn) playBtn.click();

      // Wait for a crit float to appear on the far-right enemy
      let sawShake = false;
      const critNode = await until(() => {
        const stage = document.querySelector('.combat-battlefield-stage');
        if (stage && stage.classList.contains('is-crit-shaking')) sawShake = true;
        return document.querySelector('.combat-float.crit');
      }, 'crit float spawned');

      // Give shake RAF 1 frame to activate and pop animation ~120ms to reach peak scale (1.44x)
      await wait(110);
      const stage = document.querySelector('.combat-battlefield-stage');
      if (stage && stage.classList.contains('is-crit-shaking')) sawShake = true;

      // Freeze float animations for deterministic measurement & screenshot
      critNode.getAnimations({ subtree: true }).forEach(a => a.pause());

      const clipEl = document.querySelector('.combat-battlefield');
      const clipRect = clipEl.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      const badge = critNode.querySelector('.combat-crit-badge');
      const wrap = critNode.querySelector('.combat-crit-num-wrap');
      const stroke = critNode.querySelector('.combat-crit-num-stroke');
      const fill = critNode.querySelector('.combat-crit-num-fill');
      const burst = critNode.querySelector('.combat-crit-burst');
      const motion = critNode.querySelector('.combat-float-motion');

      const badgeRect = badge.getBoundingClientRect();
      const wrapRect = wrap.getBoundingClientRect();
      const strokeRect = stroke.getBoundingClientRect();
      const fillRect = fill.getBoundingClientRect();
      const wrapStyle = getComputedStyle(wrap);
      const fillStyle = getComputedStyle(fill);
      const motionStyle = getComputedStyle(motion);
      const critStyle = getComputedStyle(critNode);

      const snapshot = {
        sawShake,
        connectedBeforePause: critNode.isConnected,
        badgeText: badge.textContent,
        fillText: fill.textContent,
        strokeText: stroke.textContent,
        hasBurst: Boolean(burst),
        fontSize: wrapStyle.fontSize,
        fontStyle: wrapStyle.fontStyle,
        zIndex: critStyle.zIndex,
        motionDuration: motionStyle.animationDuration,
        motionName: motionStyle.animationName,
        fillPaddingRight: parseFloat(fillStyle.paddingRight),
        fillPaddingLeft: parseFloat(fillStyle.paddingLeft),
        fillScrollOverflowX: fill.scrollWidth - fill.clientWidth,
        strokeFillDeltaX: Math.abs(strokeRect.left - fillRect.left),
        strokeFillDeltaW: Math.abs(strokeRect.width - fillRect.width),
        clipRect: { left: clipRect.left, right: clipRect.right, top: clipRect.top, bottom: clipRect.bottom },
        stageRect: { left: stageRect.left, right: stageRect.right, top: stageRect.top, bottom: stageRect.bottom },
        wrapRect: { left: wrapRect.left, right: wrapRect.right, top: wrapRect.top, bottom: wrapRect.bottom },
        badgeRect: { left: badgeRect.left, right: badgeRect.right, top: badgeRect.top, bottom: badgeRect.bottom }
      };

      // Pause battle so screenshot stays clean
      document.querySelector('[data-action="toggle-run"]')?.click();
      return snapshot;
    })()`);

    console.log('CRIT_CHECK:', JSON.stringify(critCheck, null, 2));

    if (SCREENSHOT_PATH) {
      const image = await mobileWin.webContents.capturePage();
      await fs.writeFile(SCREENSHOT_PATH, image.toPNG());
      console.log('SCREENSHOT_SAVED:', SCREENSHOT_PATH);
    }

    assert.equal(critCheck.badgeText, '暴击', 'crit badge text must be 暴击');
    assert.ok(critCheck.fillText.startsWith('-'), 'crit value starts with -');
    assert.ok(!critCheck.fillText.includes('!'), 'crit value must NOT contain !');
    assert.equal(critCheck.strokeText, critCheck.fillText, 'stroke and fill text match');
    assert.equal(critCheck.hasBurst, true, 'crit starburst present');
    assert.equal(critCheck.fontSize, '25px', 'crit font size is 25px');
    assert.equal(critCheck.fontStyle, 'italic', 'crit font style is italic');
    assert.equal(critCheck.zIndex, '30', 'crit z-index is 30');
    assert.equal(critCheck.motionDuration, '0.96s', 'crit duration is 960ms');
    assert.equal(critCheck.motionName, 'combat-float-rise-crit');
    assert.equal(critCheck.sawShake, true, 'stage micro-shake triggered on crit');
    assert.ok(critCheck.fillPaddingRight >= 6, `expected generous right padding >= 6px, got ${critCheck.fillPaddingRight}`);
    assert.ok(critCheck.fillScrollOverflowX <= 0.5, `fill text overflowed horizontally: ${critCheck.fillScrollOverflowX}`);
    assert.ok(critCheck.strokeFillDeltaX <= 0.5 && critCheck.strokeFillDeltaW <= 0.5, 'stroke and fill align pixel-exact');
    assert.ok(critCheck.wrapRect.left >= critCheck.clipRect.left, `crit left clipped: ${critCheck.wrapRect.left} < ${critCheck.clipRect.left}`);
    assert.ok(critCheck.wrapRect.right <= critCheck.clipRect.right, `crit right clipped: ${critCheck.wrapRect.right} > ${critCheck.clipRect.right}`);
    assert.ok(critCheck.badgeRect.top >= critCheck.clipRect.top, `crit badge top clipped: ${critCheck.badgeRect.top} < ${critCheck.clipRect.top}`);
    assert.ok(critCheck.wrapRect.bottom <= critCheck.clipRect.bottom, `crit bottom clipped: ${critCheck.wrapRect.bottom} > ${critCheck.clipRect.bottom}`);

    // 2. Verify Parry float in Mobile Preview
    activePayload = scenarioParry;
    await mobileWin.loadFile(path.join(__dirname, '..', 'assets', 'combat-client-preview.html'));
    const parryCheck = await mobileWin.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg, tries = 160) => {
        for (let i = 0; i < tries; i++) {
          const val = fn();
          if (val) return val;
          await wait(30);
        }
        throw new Error('Timeout: ' + msg);
      };
      await until(() => document.querySelector('#combat-simulator-root.client-preview-active .combat-battlefield-stage'), 'mobile stage ready');
      await wait(160);
      document.querySelector('[data-action="toggle-run"]')?.click();
      const parryNode = await until(() => document.querySelector('.combat-float.parry'), 'parry float spawned');
      const tag = parryNode.querySelector('.combat-parry-tag');
      const num = parryNode.querySelector('.combat-parry-num');
      const motionStyle = getComputedStyle(parryNode.querySelector('.combat-float-motion'));
      return {
        tagText: tag?.textContent,
        numText: num?.textContent,
        motionName: motionStyle.animationName,
        motionDuration: motionStyle.animationDuration
      };
    })()`);
    console.log('PARRY_CHECK:', JSON.stringify(parryCheck, null, 2));
    assert.equal(parryCheck.tagText, '招架');
    assert.ok(parryCheck.numText.startsWith('-'));
    assert.equal(parryCheck.motionName, 'combat-float-rise-parry');
    assert.equal(parryCheck.motionDuration, '0.58s');

    // 3. Verify Desktop mode is completely untouched
    activePayload = scenarioCrit;
    previewBridgeMode = 'desktop';
    desktopWin = new BrowserWindow({
      width: 1400,
      height: 900,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, '..', 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false
      }
    });
    await desktopWin.loadFile(path.join(__dirname, '..', 'assets', 'jiuzhou-map-atlas.html'));
    const desktopCheck = await desktopWin.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(r => setTimeout(r, ms));
      const until = async (fn, msg, tries = 160) => {
        for (let i = 0; i < tries; i++) {
          const val = fn();
          if (val) return val;
          await wait(30);
        }
        throw new Error('Timeout: ' + msg);
      };
      document.querySelector('[data-app-page="combat"]')?.click();
      await until(() => document.querySelector('#combat-simulator-root .combat-battlefield-stage'), 'desktop stage ready');
      await wait(200);
      const runBtn = document.querySelector('#combat-simulator-root .combat-primary[data-action="toggle-run"]');
      if (!runBtn) throw new Error('missing desktop toggle-run button');
      runBtn.click();
      const critNode = await until(() => document.querySelector('#combat-simulator-root .combat-float.crit'), 'desktop crit float spawned (runLabel=' + runBtn.textContent + ', cards=' + document.querySelectorAll('#combat-simulator-root .combat-unit-card').length + ', staticMode=' + document.querySelector('#combat-simulator-root').classList.contains('combat-planner-static-mode') + ')');
      const motionStyle = getComputedStyle(critNode.querySelector('.combat-float-motion'));
      return {
        hasClientPreviewClass: document.querySelector('#combat-simulator-root').classList.contains('client-preview-active'),
        hasLegacyCritIcon: Boolean(critNode.querySelector('.combat-crit-icon')),
        hasMobileCritBadge: Boolean(critNode.querySelector('.combat-crit-badge')),
        motionName: motionStyle.animationName,
        motionDuration: motionStyle.animationDuration
      };
    })()`);
    console.log('DESKTOP_CHECK:', JSON.stringify(desktopCheck, null, 2));
    assert.equal(desktopCheck.hasClientPreviewClass, false);
    assert.equal(desktopCheck.hasLegacyCritIcon, true);
    assert.equal(desktopCheck.hasMobileCritBadge, false);
    assert.equal(desktopCheck.motionName, 'combat-float-rise');
    assert.equal(desktopCheck.motionDuration, '0.62s');

    console.log('ALL MOBILE CRIT FLOAT CHECKS PASSED!');
    app.exit(0);
  } catch (err) {
    console.error('FAILED:', err);
    app.exit(1);
  } finally {
    mobileWin?.destroy();
    desktopWin?.destroy();
  }
});
