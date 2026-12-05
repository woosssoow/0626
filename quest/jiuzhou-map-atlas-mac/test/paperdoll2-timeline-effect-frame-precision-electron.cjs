// Run with Electron. A keyframe reached through milliseconds must stay the
// same integer effect frame when its SVG is dragged on the preview canvas.
'use strict';
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-effect-frame-precision-profile-'));
app.setPath('userData', profile);

app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-effect-frame-precision-data-'));
    const storage = new Paperdoll2Storage(directory);
    const asset = await storage.saveAsset({kind:'timeline_effect', name:'精度测试 SVG',
      svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="white"/></svg>'});
    const library = Core.defaultLibrary(), timeline = library.timeline;
    timeline.name = '特效关键帧精度测试';
    timeline.effects = [Core.normalizeTimelineEffectClip({id:'precision_clip', name:'精度测试 SVG',
      assetId:asset.asset.id, anchor:'actor', layer:'front', condition:{markerId:null,outcome:'always'},
      exit:{mode:'fade',start:0}, frames:[
        {u:3541, anchor:'actor', transform:{x:0,y:-.5,rotation:0,scaleX:1,scaleY:1,pathProgress:0},opacity:1,transition:'linear'},
        {u:4540, anchor:'actor', transform:{x:0,y:-.5,rotation:0,scaleX:1,scaleY:1,pathProgress:0},opacity:1,transition:'linear'}
      ]})];
    library.timelineActions[0].category = 'active';
    library.timelineActions[0].name = timeline.name;
    library.timelineActions[0].timeline = Core.copy(timeline);
    await storage.execute({requestId:'seed-effect-frame-precision',expectedRevision:0,
      operations:[{type:'library.replace',library}]});

    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({assets:await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename', (_, payload) => storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind));
    ipcMain.handle('scene:assets:list', () => ({assets:[]}));
    for (const name of ['planning:load','planning:save','ai:status','icons:save'])
      ipcMain.handle(name, () => name==='planning:load' ? {data:''} : {ok:true});

    win = new BrowserWindow({width:1440,height:1050,show:false,webPreferences:{
      preload:path.join(__dirname,'../preload.js'),contextIsolation:true,nodeIntegration:false}});
    const errors=[];
    win.webContents.on('console-message', details => {if(details.level==='error')errors.push(details.message);});
    await win.loadFile(path.join(__dirname,'../assets/jiuzhou-map-atlas.html'));
    const result = await win.webContents.executeJavaScript(`(async()=>{
      const q=id=>document.getElementById(id), wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const check=(value,message)=>{if(!value)throw new Error(message);};
      const pointer=(target,type,x,y)=>target.dispatchEvent(new PointerEvent(type,{
        bubbles:true,cancelable:true,pointerId:41,pointerType:'mouse',clientX:x,clientY:y,
        buttons:type==='pointerup'?0:1}));
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for(let i=0;i<40&&q('sf-save').disabled;i++)await wait(50);
      check(!q('sf-save').disabled,'editor loaded');
      q('sf-view-timeline').click();await wait(100);
      const track=q('sf-tl-effect-track'),marker=track.querySelector('[data-tl-effect-u="3541"]');
      check(marker,'35.41% effect frame is visible');
      track.setPointerCapture=()=>{};track.releasePointerCapture=()=>{};
      const markerBox=marker.getBoundingClientRect(),mx=markerBox.left+markerBox.width/2,my=markerBox.top+markerBox.height/2;
      pointer(marker,'pointerdown',mx,my);pointer(track,'pointerup',mx,my);await wait(80);
      check(q('sf-tl-effect-frame-title').textContent==='35.41% · 出现关键帧',
        'seeking to a frame retains its exact selection despite ms conversion rounding');
      const canvas=q('sf-timeline-preview'),move=canvas.querySelector('[data-tl-effect-transform="move"]');
      check(move,'existing effect frame has a canvas move handle');
      const box=move.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2;
      pointer(move,'pointerdown',x,y);pointer(canvas,'pointermove',x+32,y+16);
      pointer(canvas,'pointerup',x+32,y+16);await wait(500);
      let disk=await window.jiuzhouNative.loadPaperdoll2(),frames=disk.library.timeline.effects[0].frames;
      check(frames.length===2&&frames[0].u===3541&&frames[1].u===4540&&
        Math.abs(frames[0].transform.x)>.05,
        'canvas drag updates the existing integer frame without creating a near-duplicate or resetting it to 0%');
      const firstXBeforeNearDrag=frames[0].transform.x;
      q('sf-time').value='532';q('sf-time').dispatchEvent(new Event('input',{bubbles:true}));await wait(80);
      check(q('sf-tl-effect-frame-title').textContent==='当前时间没有此特效的关键帧',
        '532 ms lies just past the first effect keyframe');
      const nearCanvas=q('sf-timeline-preview'),nearEffect=nearCanvas.querySelector('[data-tl-effect-canvas="precision_clip"]');
      check(nearEffect,'effect remains draggable between keyframes');
      const nearBox=nearEffect.getBoundingClientRect(),nearX=nearBox.left+nearBox.width/2,nearY=nearBox.top+nearBox.height/2;
      pointer(nearEffect,'pointerdown',nearX,nearY);pointer(nearCanvas,'pointermove',nearX+24,nearY+12);
      pointer(nearCanvas,'pointerup',nearX+24,nearY+12);await wait(500);
      disk=await window.jiuzhouNative.loadPaperdoll2();frames=disk.library.timeline.effects[0].frames;
      check(frames.length===2&&frames[0].u===3541&&Math.abs(frames[0].transform.x-firstXBeforeNearDrag)>.05&&
        q('sf-tl-effect-frame-title').textContent==='35.41% · 出现关键帧',
        'canvas drag within 1 ms edits the nearby existing frame instead of inserting a hidden frame');
      check(q('sf-save-timeline').textContent.includes('*'),'effect edit marks action dirty');
      q('sf-save-timeline').click();await wait(600);
      disk=await window.jiuzhouNative.loadPaperdoll2();frames=disk.library.timeline.effects[0].frames;
      const saved=disk.library.timelineActions.find(action=>action.id===disk.library.activeTimelineId);
      check(!q('sf-save-timeline').textContent.includes('*')&&q('sf-save-state').textContent==='已保存到本机',
        'saving clears the dirty marker');
      check(frames.length===2&&frames[0].u===3541&&frames[1].u===4540&&
        JSON.stringify(saved.timeline)===JSON.stringify(disk.library.timeline),
        'disk working timeline and saved action contain the same two integer frames');
      q('sf-time').value='532';q('sf-time').dispatchEvent(new Event('input',{bubbles:true}));await wait(80);
      q('sf-tl-effect-record').click();await wait(500);
      disk=await window.jiuzhouNative.loadPaperdoll2();frames=disk.library.timeline.effects[0].frames;
      check(frames.length===3&&frames[1].u===3547,
        'explicit Set Effect Keyframe still allows a precise frame within 1 ms');
      return {revision:disk.revision,frameTimes:frames.map(frame=>frame.u),editedX:frames[0].transform.x};
    })()`);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({passed:true,...result}));
    await fs.rm(directory,{recursive:true,force:true});
    await fs.rm(profile,{recursive:true,force:true});
    app.exit(0);
  } catch (error) {
    console.error(error);
    if (directory) await fs.rm(directory,{recursive:true,force:true}).catch(()=>{});
    await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});
    app.exit(1);
  }
});
