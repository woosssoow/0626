// Run with Electron: electron test/combat-action-rail-electron.cjs
// Checks the actual mobile preview DOM without reading or changing the user's saves.
'use strict';

const {app, BrowserWindow, ipcMain} = require('electron');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const sceneSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#242424"/></svg>';
const sceneAsset = {id: 'action_rail_scene', name: '测试场景', kind: 'scene', viewBox: [0, 0, 100, 100], bytes: sceneSvg.length};

app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'mud-action-rail-test-')));

app.whenReady().then(async () => {
  let window;
  try {
    ipcMain.handle('planning:load', async () => ({data: ''}));
    ipcMain.handle('planning:save', async () => ({ok: true}));
    ipcMain.handle('paperdoll2:load', async () => ({revision: 1, library: Core.defaultLibrary()}));
    ipcMain.handle('paperdoll2:assets:list', async () => ({assets: []}));
    ipcMain.handle('scene:assets:list', async () => ({assets: [sceneAsset]}));
    ipcMain.handle('scene:assets:load', async () => ({...sceneAsset, svg: sceneSvg}));
    for (const channel of ['ai:status', 'icons:save']) ipcMain.handle(channel, async () => ({ok: true}));

    window = new BrowserWindow({show: false, width: 1600, height: 1000,
      webPreferences: {preload: path.join(__dirname, '../preload.js'), contextIsolation: true,
        nodeIntegration: false, backgroundThrottling: false}});
    await window.loadFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'));
    const result = await window.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const until = async (predicate, message) => {
        for (let count = 0; count < 120; count++) {
          if (predicate()) return;
          await wait(25);
        }
        throw new Error(message);
      };
      document.querySelector('[data-app-page="combat"]').click();
      const root = document.querySelector('#combat-simulator-root');
      await until(() => root?.querySelectorAll('.combat-unit-card[data-unit-id]').length > 1,
        'battlefield did not initialize');
      const rail = root.querySelector('.combat-client-action-rail');
      const desktopHidden = getComputedStyle(rail).display === 'none';
      document.querySelector('[data-action="toggle-client-preview"]').click();
      await until(() => root.querySelectorAll('.combat-client-action-dot').length > 1,
        'mobile action rail did not render');
      const positionsToggle=root.querySelector('[data-scene-action="toggle-positions"]');
      const positionsDefaultOff=positionsToggle?.getAttribute('aria-pressed')==='false'
        &&root.querySelectorAll('.combat-scene-position-marker').length===0;
      positionsToggle.click();
      const positionsCanBeShown=root.querySelectorAll('.combat-scene-position-marker').length===18;
      positionsToggle.click();
      const mobileSpeed=root.querySelector('[data-control="client-speed"]');
      const desktopSpeed=root.querySelector('[data-control="speed"]');
      const speedOptions=[...mobileSpeed?.options||[]].map(option=>[option.value,option.textContent.trim()]);
      const requestedSpeeds=JSON.stringify(speedOptions)===JSON.stringify([
        ['0.5','0.5×'],['1','1×'],['1.5','1.5×'],['2','2×'],['3','3×'],['4','4×']]);
      const defaultSpeed=mobileSpeed?.value==='1'&&window.__mudCombatPreview.get().speed===1;
      mobileSpeed.value='1.5';mobileSpeed.dispatchEvent(new Event('change',{bubbles:true}));
      const speedsShareState=window.__mudCombatPreview.get().speed===1.5&&desktopSpeed.value==='1.5';
      desktopSpeed.value='4';desktopSpeed.dispatchEvent(new Event('change',{bubbles:true}));
      const desktopUpdatesMobile=window.__mudCombatPreview.get().speed===4&&mobileSpeed.value==='4';
      mobileSpeed.value='1';mobileSpeed.dispatchEvent(new Event('change',{bubbles:true}));
      const dots = () => [...root.querySelectorAll('.combat-client-action-dot')];
      const cards = [...root.querySelectorAll('.combat-unit-card[data-unit-id]')];
      const railRect = rail.getBoundingClientRect();
      const shellRect = root.querySelector('.combat-battlefield-shell').getBoundingClientRect();
      const battlefieldRect = root.querySelector('.combat-battlefield').getBoundingClientRect();
      const logRect = root.querySelector('.combat-client-battle-log').getBoundingClientRect();
      const dockRect = root.querySelector('.combat-client-action-dock').getBoundingClientRect();
      const placement = getComputedStyle(rail).display !== 'none'
        && getComputedStyle(rail).position === 'absolute'
        && railRect.height > 20 && Math.abs(railRect.top - battlefieldRect.top) <= 2
        && railRect.bottom < battlefieldRect.bottom
        && Math.abs(shellRect.height - battlefieldRect.height) <= 2
        && battlefieldRect.bottom <= logRect.top + 2 && logRect.bottom <= dockRect.top + 2;
      const transparent = getComputedStyle(rail).backgroundColor === 'rgba(0, 0, 0, 0)';
      const allUnits = dots().length === cards.length && new Set(dots().map(dot => dot.dataset.railUnitId)).size === cards.length;
      const names = dots().every(dot => {
        const card = cards.find(item => item.dataset.unitId === dot.dataset.railUnitId);
        const name = card?.querySelector('[data-card-name]')?.textContent?.trim();
        return name && dot.title.includes(name) && dot.getAttribute('aria-label').includes(name);
      });
      const allyDots = dots().filter(dot => dot.dataset.team === 'ally');
      const enemyDots = dots().filter(dot => dot.dataset.team === 'enemy');
      const ally = allyDots.at(-1);
      const enemy = enemyDots.at(-1);
      const colors = Boolean(ally && enemy
        && getComputedStyle(ally).backgroundColor !== getComputedStyle(enemy).backgroundColor);
      const center = dot => {
        const rect = dot.getBoundingClientRect();
        return {x: rect.left + rect.width / 2, y: rect.top + rect.height / 2};
      };
      const allyCenter = center(ally), enemyCenter = center(enemy);
      const teamLanes = allyCenter.y < enemyCenter.y
        && allyDots.every(dot => Math.abs(center(dot).y - allyCenter.y) < 1)
        && enemyDots.every(dot => Math.abs(center(dot).y - enemyCenter.y) < 1);
      const overlap = allyDots.every(dot => Math.abs(center(dot).x - allyCenter.x) < 1)
        && enemyDots.every(dot => Math.abs(center(dot).x - enemyCenter.x) < 1);
      root.querySelector('[data-scene-action="add-layer"]').click();
      await until(() => root.querySelector('[data-scene-asset-id="action_rail_scene"] [data-scene-action="choose-asset"]'),
        'scene asset was not offered for a new layer');
      root.querySelector('[data-scene-asset-id="action_rail_scene"] [data-scene-action="choose-asset"]').click();
      await until(() => root.querySelector('[data-scene-action="edit-layer"]'), 'scene layer was not added');
      await until(() => root.querySelector('.combat-scene-edit-controls'), 'scene transform controls did not open');
      const controlsRect = root.querySelector('.combat-scene-edit-controls').getBoundingClientRect();
      const controlsAvoidRail = controlsRect.top >= railRect.bottom - 2;
      root.querySelector('[data-scene-action="edit-layer"]').click();
      ally.click();
      const picked = ally.classList.contains('is-selected')
        && root.querySelector('.combat-client-action-rail-readout').textContent.includes(
          cards.find(item => item.dataset.unitId === ally.dataset.railUnitId)
            .querySelector('[data-card-name]').textContent.trim());
      root.querySelector('[data-action="toggle-client-stats"]').click();
      const statsOpen = root.querySelector('.combat-client-stats-drawer').classList.contains('open');
      const hit = (() => {
        const rect = ally.getBoundingClientRect();
        return document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2)
          ?.closest('.combat-client-action-dot') === ally;
      })();
      enemy.click();
      const pickedWithStats = enemy.classList.contains('is-selected');
      const before = new Map(dots().map(dot => [dot.dataset.railUnitId, Number(dot.dataset.progress)]));
      root.querySelector('.combat-client-preview-tools [data-action="toggle-run"]').click();
      await until(() => dots().some(dot => Number(dot.dataset.progress) > (before.get(dot.dataset.railUnitId) || 0)),
        'action rail did not advance with battle');
      const cardProgress = new Map([...root.querySelectorAll('.combat-unit-card[data-unit-id]')].map(card => [
        card.dataset.unitId, Number(card.querySelector('[data-action-progress]')?.dataset.actionProgress || 0)
      ]));
      const progressMatches = dots().every(dot => {
        const display = Number(dot.dataset.progress), actual = cardProgress.get(dot.dataset.railUnitId);
        return display === actual || (display === 100 && actual === 0);
      });
      root.querySelector('.combat-client-preview-tools [data-action="toggle-run"]').click();
      const readBattleProgress=()=>[...root.querySelectorAll('.combat-client-action-dot')]
        .reduce((sum,dot)=>sum+Number(dot.dataset.progress),0);
      const selectSpeed=speed=>{
        const speedInput=root.querySelector('[data-control="client-speed"]');
        speedInput.value=String(speed);
        speedInput.dispatchEvent(new Event('change',{bubbles:true}));
      };
      selectSpeed(.5);
      const progressStart=readBattleProgress();
      root.querySelector('.combat-client-preview-tools [data-action="toggle-run"]').click();
      await wait(220);
      const progressSlow=readBattleProgress();
      selectSpeed(2);
      await wait(220);
      const progressFast=readBattleProgress();
      root.querySelector('.combat-client-preview-tools [data-action="toggle-run"]').click();
      const slowBattleGain=progressSlow-progressStart;
      const fastBattleGain=progressFast-progressSlow;
      const combatProgressScales=slowBattleGain>0&&fastBattleGain>slowBattleGain*1.8;
      return {desktopHidden, positionsDefaultOff, positionsCanBeShown,
        requestedSpeeds, defaultSpeed, speedsShareState, desktopUpdatesMobile,combatProgressScales,
        placement, transparent, allUnits, names, colors, teamLanes, overlap,
        controlsAvoidRail,
        picked, statsOpen, hit,
        pickedWithStats, progressMatches, dotCount: dots().length,
        railHeight: railRect.height, battlefieldHeight: battlefieldRect.height,
        shellHeight: shellRect.height,slowBattleGain,fastBattleGain};
    })()`);
    for (const [name, value] of Object.entries(result)) {
      if (typeof value === 'boolean') assert.equal(value, true, `${name}: ${JSON.stringify(result)}`);
    }
    assert.ok(result.dotCount > 1, JSON.stringify(result));
    console.log('mobile basic-action rail Electron interaction passed', result);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    window?.close();
    app.exit(process.exitCode || 0);
  }
}).catch(error => {console.error(error); app.exit(1);});
