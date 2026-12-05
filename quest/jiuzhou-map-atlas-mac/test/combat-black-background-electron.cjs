// Run with Electron. Verify the actual pixels of an empty mobile battlefield.
'use strict';

const {app, BrowserWindow, ipcMain} = require('electron');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'mud-black-background-test-')));

app.whenReady().then(async () => {
  let window;
  try {
    ipcMain.handle('planning:load', async () => ({data:''}));
    ipcMain.handle('planning:save', async () => ({ok:true}));
    ipcMain.handle('paperdoll2:load', async () => ({revision:1, library:Core.defaultLibrary()}));
    ipcMain.handle('paperdoll2:assets:list', async () => ({assets:[]}));
    ipcMain.handle('scene:assets:list', async () => ({assets:[]}));
    for (const channel of ['ai:status', 'icons:save']) ipcMain.handle(channel, async () => ({ok:true}));

    window = new BrowserWindow({show:false, width:1600, height:1000,
      webPreferences:{preload:path.join(__dirname, '../preload.js'), contextIsolation:true,
        nodeIntegration:false, backgroundThrottling:false}});
    await window.loadFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'));
    const point = await window.webContents.executeJavaScript(`(async () => {
      document.querySelector('[data-app-page="combat"]').click();
      document.querySelector('[data-action="toggle-client-preview"]').click();
      await new Promise(resolve => setTimeout(resolve, 300));
      const battlefield = document.querySelector('.combat-battlefield');
      const rect = battlefield.getBoundingClientRect();
      return {x:Math.round(rect.left + 24), y:Math.round(rect.top + 24),
        dpr:devicePixelRatio, background:getComputedStyle(battlefield).backgroundColor,
        paperdollBackground:getComputedStyle(document.querySelector('.paperdoll-battle-canvas')).backgroundColor,
        sceneLayers:document.querySelectorAll('.combat-scene-item').length};
    })()`);
    assert.equal(point.sceneLayers, 0);
    assert.equal(point.background, 'rgb(0, 0, 0)');
    assert.equal(point.paperdollBackground, 'rgba(0, 0, 0, 0)');

    const image = await window.webContents.capturePage();
    const {width, height} = image.getSize();
    const x = Math.round(point.x * point.dpr);
    const y = Math.round(point.y * point.dpr);
    assert(x >= 0 && x < width && y >= 0 && y < height);
    const bitmap = image.toBitmap();
    const pixel = [...bitmap.subarray((y * width + x) * 4, (y * width + x) * 4 + 4)];
    assert.deepEqual(pixel.slice(0, 3), [0, 0, 0], `battlefield pixel at ${x},${y}: ${pixel}`);
    console.log('mobile battlefield empty-scene pixel is pure black', point, pixel);
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    window?.close();
    app.exit(process.exitCode || 0);
  }
}).catch(error => { console.error(error); app.exit(1); });
