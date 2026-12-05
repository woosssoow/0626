// Run with Electron. Exercises the attack-point editor against isolated disk data.
'use strict';
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll2-impact-profile-'));
app.setPath('userData', profile);

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const run = (win, source) => win.webContents.executeJavaScript(source);

app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-impact-ui-'));
    const library = Core.defaultLibrary();
    const timeline = Core.defaultTimeline();
    timeline.name = '攻击点交互测试';
    timeline.frames.push({...Core.copy(timeline.frames[0]), id:'frame_1', u:5000});
    library.timeline = timeline;
    library.activeTimelineId = 'impact_test';
    library.timelineActions = [{id:'impact_test',name:timeline.name,parentId:null,category:'active',timeline:Core.copy(timeline)}];
    Core.validateLibrary(Core.upgradeLibrary(library));
    await fs.writeFile(path.join(directory, 'paperdoll2-library.json'), JSON.stringify({schemaVersion:1,revision:1,library,requests:[],audit:[]}));
    const storage = new Paperdoll2Storage(directory);
    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({assets:await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind));
    ipcMain.handle('paperdoll2:assets:save', (_, payload) => storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename', (_, payload) => storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind));
    for (const name of ['planning:load','planning:save','ai:status','icons:save']) {
      ipcMain.handle(name, () => name==='planning:load' ? {data:''} : {ok:true});
    }
    win = new BrowserWindow({width:1440,height:1050,show:false,webPreferences:{preload:path.join(__dirname,'../preload.js'),contextIsolation:true,nodeIntegration:false}});
    const errors = [];
    win.webContents.on('console-message', details => {if (details.level==='error') errors.push(details.message);});
    await win.loadFile(path.join(__dirname, '../assets/jiuzhou-map-atlas.html'));
    const before = await run(win, `(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(400);document.getElementById('sf-view-timeline').click();await wait(120);
      document.querySelector('[data-timeline-frame="5000"]').click();await wait(100);
      const melee=document.getElementById('sf-attack-point-melee-torso'),ranged=document.getElementById('sf-attack-point-ranged');
      const choices=document.getElementById('sf-attack-point-choices');
      if(!melee||!ranged||choices.hidden||melee.disabled||ranged.disabled||melee.textContent.trim()!=='增加近战·躯干攻击点'||ranged.textContent.trim()!=='增加远程攻击点'||choices.querySelectorAll('button').length!==4)throw new Error('regional attack point controls are unavailable at active keyframe');
      const initiallyBadged=document.querySelector('[data-timeline-frame="5000"]').classList.contains('sf-has-attack-point');
      melee.click();await wait(150);
      const marker=document.querySelector('[data-attack-point-marker]');
      if(!marker||melee.textContent.trim()!=='删除近战·躯干攻击点'||melee.disabled||!ranged.disabled||melee.getAttribute('aria-pressed')!=='true'||ranged.getAttribute('aria-pressed')!=='false')throw new Error('melee torso point did not lock the other buttons');
      ranged.click();await wait(40);
      if(document.querySelector('[data-attack-point-marker]')?.dataset.attackPointMarker!==marker.dataset.attackPointMarker||!ranged.disabled)throw new Error('disabled ranged button changed a melee point');
      document.querySelector('[data-timeline-frame="0"]').click();await wait(50);
      if(melee.disabled||ranged.disabled||melee.textContent.trim()!=='增加近战·躯干攻击点'||ranged.textContent.trim()!=='增加远程攻击点')throw new Error('empty keyframe did not restore both choices');
      document.querySelector('[data-timeline-frame="5000"]').click();await wait(50);
      if(melee.textContent.trim()!=='删除近战·躯干攻击点'||!ranged.disabled)throw new Error('returning to a melee keyframe did not restore button state');
      if(!document.querySelector('.sf-target-body-reference')||!document.querySelector('.sf-attack-point-guide'))throw new Error('target body guide missing');
      const rect=marker.getBoundingClientRect();
      const frame=document.querySelector('[data-timeline-frame="5000"]'),dot=getComputedStyle(frame,'::before');
      const diamond=frame.querySelector('span').getBoundingClientRect(),frameRect=frame.getBoundingClientRect();
      return {id:marker.getAttribute('data-attack-point-marker'),x:Math.round(rect.left+rect.width/2),y:Math.round(rect.top+rect.height/2),
        initiallyBadged,badge:{visible:frame.classList.contains('sf-has-attack-point'),width:parseFloat(dot.width),
          height:parseFloat(dot.height),radius:dot.borderRadius,
          bottom:frameRect.top+parseFloat(dot.top)+parseFloat(dot.height),diamondTop:diamond.top,
          otherFrameBadged:document.querySelector('[data-timeline-frame="0"]').classList.contains('sf-has-attack-point')}};
    })()`);
    assert.equal(before.initiallyBadged,false,'a keyframe without an attack point has no timeline dot');
    assert.deepEqual({visible:before.badge.visible,width:before.badge.width,height:before.badge.height,
      otherFrameBadged:before.badge.otherFrameBadged},{visible:true,width:4,height:4,otherFrameBadged:false},
    'adding a point shows one small dot on only its keyframe');
    assert.match(before.badge.radius,/^50%/,'the attack-point timeline mark is circular');
    assert.ok(before.badge.bottom<before.badge.diamondTop,'the dot sits above the keyframe diamond');
    const rangedUi = await run(win, `(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const melee=document.getElementById('sf-attack-point-melee-torso'),ranged=document.getElementById('sf-attack-point-ranged');
      melee.click();await wait(80);
      if(melee.disabled||ranged.disabled||document.querySelector('[data-attack-point-marker]'))throw new Error('deleting melee did not unlock both choices');
      ranged.click();await wait(100);
      if(!melee.disabled||ranged.disabled||ranged.textContent.trim()!=='删除远程攻击点')throw new Error('ranged point did not lock the melee button');
      const rangedMarkerId=document.querySelector('[data-attack-point-marker]')?.dataset.attackPointMarker;
      melee.click();await wait(40);
      if(!rangedMarkerId||document.querySelector('[data-attack-point-marker]')?.dataset.attackPointMarker!==rangedMarkerId||!melee.disabled)throw new Error('disabled melee button changed a ranged point');
      const pointRect=document.querySelector('[data-attack-point-marker]').getBoundingClientRect();
      return {meleeDisabled:melee.disabled,rangedDisabled:ranged.disabled,button:ranged.textContent.trim(),
        x:Math.round(pointRect.left+pointRect.width/2),y:Math.round(pointRect.top+pointRect.height/2),
        markerId:document.querySelector('[data-attack-point-marker]')?.dataset.attackPointMarker,
        guide:!!document.querySelector('.sf-attack-point-guide'),
        badge:document.querySelector('[data-timeline-frame="5000"]').classList.contains('sf-ranged-attack-point')};
    })()`);
    assert.deepEqual(rangedUi,{meleeDisabled:true,rangedDisabled:false,button:'删除远程攻击点',x:rangedUi.x,y:rangedUi.y,markerId:rangedUi.markerId,guide:false,badge:true},
      'deleting melee and adding ranged locks the opposite choice and removes the contact guide');
    assert.notEqual(rangedUi.markerId,before.id,'replacing a point creates a new marker ID');
    await delay(750);
    const workingMarker = (await storage.load()).library.timeline.markers.find(marker => marker.id===rangedUi.markerId);
    assert.equal(workingMarker?.payload?.attackType,'ranged','ranged type reaches isolated storage');
    const initialPoint = workingMarker.payload.point;
    assert.ok(initialPoint, 'new point reaches isolated storage');
    win.webContents.sendInputEvent({type:'mouseMove',x:rangedUi.x,y:rangedUi.y});
    win.webContents.sendInputEvent({type:'mouseDown',x:rangedUi.x,y:rangedUi.y,button:'left',clickCount:1});
    win.webContents.sendInputEvent({type:'mouseMove',x:rangedUi.x+55,y:rangedUi.y-22,button:'left'});
    win.webContents.sendInputEvent({type:'mouseUp',x:rangedUi.x+55,y:rangedUi.y-22,button:'left'});
    await delay(180);
    assert.equal(await run(win, `document.getElementById('sf-save-timeline').textContent.trim()`),'保存动作 *','an edited attack point is marked unsaved');
    await run(win, `document.getElementById('sf-save-timeline').click()`);
    await delay(650);
    const savedUi = await run(win, `({button:document.getElementById('sf-save-timeline').textContent.trim(),status:document.getElementById('sf-save-state').textContent.trim()})`);
    assert.deepEqual(savedUi,{button:'保存动作',status:'已保存到本机'},'saving an attack point clears the unsaved indicator');
    const saved = (await storage.load()).library;
    const savedMarker = saved.timelineActions[0].timeline.markers.find(marker => marker.id===rangedUi.markerId);
    assert.ok(savedMarker?.frameId && savedMarker.payload.point.space==='actor_local');
    assert.equal(savedMarker.payload.attackType,'ranged');
    assert.ok(Math.abs(savedMarker.payload.point.x-initialPoint.x)>0.01 || Math.abs(savedMarker.payload.point.y-initialPoint.y)>0.01, 'drag changes local coordinates');
    await fs.writeFile('/tmp/mud-paperdoll2-impact-points.png', (await win.webContents.capturePage()).toPNG());
    await win.reload();
    const reloaded = await run(win, `(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(400);
      document.getElementById('sf-view-timeline').click();await wait(120);
      document.querySelector('[data-timeline-frame="5000"]').click();await wait(80);
      const melee=document.getElementById('sf-attack-point-melee-torso'),ranged=document.getElementById('sf-attack-point-ranged');
      return {meleeButton:melee.textContent.trim(),meleeDisabled:melee.disabled,rangedButton:ranged.textContent.trim(),rangedDisabled:ranged.disabled,
        point:!!document.querySelector('[data-attack-point-marker]'),guide:!!document.querySelector('.sf-attack-point-guide'),
        badge:document.querySelector('[data-timeline-frame="5000"]').classList.contains('sf-ranged-attack-point')};
    })()`);
    assert.deepEqual(reloaded,{meleeButton:'增加近战·躯干攻击点',meleeDisabled:true,rangedButton:'删除远程攻击点',rangedDisabled:false,point:true,guide:false,badge:true},
      'saved ranged point and its timeline dot survive relaunch');
    const switchedFrameUi = await run(win, `(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      document.querySelector('[data-timeline-frame="0"]').click();await wait(50);
      const melee=document.getElementById('sf-attack-point-melee-torso'),ranged=document.getElementById('sf-attack-point-ranged');
      const empty={melee:melee.textContent.trim(),meleeDisabled:melee.disabled,ranged:ranged.textContent.trim(),rangedDisabled:ranged.disabled};
      document.querySelector('[data-timeline-frame="5000"]').click();await wait(50);
      return {empty,ranged:{meleeDisabled:melee.disabled,ranged:ranged.textContent.trim(),rangedDisabled:ranged.disabled}};
    })()`);
    assert.deepEqual(switchedFrameUi,{empty:{melee:'增加近战·躯干攻击点',meleeDisabled:false,ranged:'增加远程攻击点',rangedDisabled:false},ranged:{meleeDisabled:true,ranged:'删除远程攻击点',rangedDisabled:false}},
      'switching frames refreshes both buttons after reopening');
    await run(win, `(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      document.querySelector('[data-frame="5000"]').dispatchEvent(new MouseEvent('dblclick',{bubbles:true}));
      await wait(50);
      if(!document.getElementById('sf-dialog').open)throw new Error('frame time dialog did not open');
      document.querySelector('#sf-dialog-body input[name="percent"]').value='60';
      document.getElementById('sf-dialog-form').requestSubmit();
      await wait(100);
      document.getElementById('sf-save-timeline').click();
    })()`);
    await delay(650);
    const movedTimeline = (await storage.load()).library.timelineActions[0].timeline;
    const movedFrame = movedTimeline.frames.find(frame => frame.id===savedMarker.frameId);
    const movedMarker = movedTimeline.markers.find(marker => marker.id===rangedUi.markerId);
    assert.equal(movedFrame?.u,6000,'frame time was edited');
    assert.equal(movedMarker?.u,6000,'attack point followed the frame');
    const movedBadge = await run(win, `({oldFrame:!!document.querySelector('[data-timeline-frame="5000"]'),
      movedFrame:document.querySelector('[data-timeline-frame="6000"]')?.classList.contains('sf-has-attack-point')})`);
    assert.deepEqual(movedBadge,{oldFrame:false,movedFrame:true},'moving a keyframe moves its attack-point dot');
    const startImpact = await run(win, `(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      document.querySelector('[data-timeline-frame="0"]').click();await wait(40);
      document.getElementById('sf-attack-point-melee-torso').click();await wait(40);
      document.getElementById('sf-play').click();await wait(120);
      const hits=window.__paperdoll2PlaybackMarkers.filter(marker=>marker.kind==='impact'&&marker.u===0).length;
      if(document.getElementById('sf-play').getAttribute('aria-label')==='暂停')document.getElementById('sf-play').click();
      return hits;
    })()`);
    assert.equal(startImpact,1,'0% attack point fires once when playback starts');
    await run(win, `document.querySelector('[data-timeline-frame="6000"]').click()`);
    await run(win, `document.getElementById('sf-attack-point-ranged').click();document.getElementById('sf-save-timeline').click()`);
    await delay(650);
    const deleted = (await storage.load()).library.timelineActions[0].timeline.markers.filter(marker => marker.id===rangedUi.markerId);
    assert.equal(deleted.length,0,'toggle removes point from saved action');
    const afterPointDelete = await run(win, `({deletedFrame:document.querySelector('[data-timeline-frame="6000"]')?.classList.contains('sf-has-attack-point'),
      otherFrame:document.querySelector('[data-timeline-frame="0"]')?.classList.contains('sf-has-attack-point')})`);
    assert.deepEqual(afterPointDelete,{deletedFrame:false,otherFrame:true},'deleting one point removes only its keyframe dot');
    await run(win, `(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      document.getElementById('sf-attack-point-melee-torso').click();await wait(80);
      if(!document.querySelector('.sf-attack-point-guide')||!document.getElementById('sf-attack-point-ranged').disabled)throw new Error('re-adding melee did not restore contact guide and exclusive buttons');
      const frame=document.querySelector('[data-timeline-frame="6000"]'),rect=frame.getBoundingClientRect();
      frame.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,clientX:rect.left+rect.width/2,clientY:rect.top+rect.height/2}));
      await wait(80);
      const remove=document.querySelector('#sf-timeline-context-menu [data-context-action="delete"]');
      if(!remove||remove.disabled)throw new Error('frame delete action unavailable');
      remove.click();await wait(80);document.getElementById('sf-save-timeline').click();
    })()`);
    await delay(650);
    const afterFrameDelete = (await storage.load()).library.timelineActions[0].timeline;
    assert.ok(!afterFrameDelete.frames.some(frame=>frame.u===6000),'frame was deleted');
    assert.ok(!afterFrameDelete.markers.some(marker=>marker.frameId===savedMarker.frameId),'deleting a frame removes its attack point');
    assert.equal(await run(win, `!!document.querySelector('[data-timeline-frame="6000"]')`),false,
      'deleted keyframes leave no orphan timeline attack-point dot');
    win.setContentSize(700,780);await delay(120);
    const narrowOverflow = await run(win, `document.getElementById('paperdoll2-root').scrollWidth>document.getElementById('paperdoll2-root').clientWidth+1`);
    assert.equal(narrowOverflow,false,'attack point controls fit a narrow window');
    await fs.writeFile('/tmp/mud-paperdoll2-impact-points-narrow.png',(await win.webContents.capturePage()).toPNG());
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({passed:true,markerId:rangedUi.markerId,initialPoint,savedPoint:savedMarker.payload.point,reloaded}));
    win.destroy();app.exit(0);
  } catch (error) {
    console.error(error);
    if (win) await fs.writeFile('/tmp/mud-paperdoll2-impact-points-failure.png',(await win.webContents.capturePage()).toPNG()).catch(()=>{});
    app.exit(1);
  } finally {
    if (directory) await fs.rm(directory,{recursive:true,force:true}).catch(()=>{});
    await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});
  }
});
