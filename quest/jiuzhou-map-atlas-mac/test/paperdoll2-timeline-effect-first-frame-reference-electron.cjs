// Run with Electron. Closely spaced effect frames must keep a reachable,
// current first-frame guide and a view-only visibility preference.
'use strict';
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-effect-first-guide-profile-'));
app.setPath('userData', profile);

app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-effect-first-guide-data-'));
    const storage = new Paperdoll2Storage(directory);
    const savedAsset = await storage.saveAsset({kind:'timeline_effect',name:'首帧测试',
      svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="white"/></svg>'});
    const library = Core.defaultLibrary(), timeline = library.timeline;
    timeline.name = '首帧参考测试';
    const frame = (u,x,y,scaleX=1,scaleY=1) => ({u,anchor:'actor',
      transform:{x,y,rotation:0,scaleX,scaleY,pathProgress:0},opacity:1,transition:'linear'});
    timeline.effects = [Core.normalizeTimelineEffectClip({id:'first_guide_clip',name:'首帧测试',
      assetId:savedAsset.asset.id,anchor:'actor',layer:'front',condition:{markerId:null,outcome:'always'},
      exit:{mode:'fade',start:0},frames:[
        frame(3323,.03639,-.69349),frame(3326,.05588,-.62352,1.3745,1.4079),frame(4528,.05215,-.68127)
      ]})];
    library.timelineActions[0].category = 'active';
    library.timelineActions[0].name = timeline.name;
    library.timelineActions[0].timeline = Core.copy(timeline);
    await storage.execute({requestId:'seed-effect-first-guide',expectedRevision:0,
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
      const q=id=>document.getElementById(id),wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const check=(value,message)=>{if(!value)throw new Error(message);};
      const selectFrame=u=>{
        const track=q('sf-tl-effect-track'),marker=track.querySelector('[data-tl-effect-u="'+u+'"]');
        check(marker,'effect marker '+u+' exists');track.setPointerCapture=()=>{};track.releasePointerCapture=()=>{};
        const box=marker.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2;
        marker.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:41,pointerType:'mouse',clientX:x,clientY:y,buttons:1}));
        track.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:41,pointerType:'mouse',clientX:x,clientY:y,buttons:0}));
      };
      const guide=()=>{
        const group=q('sf-timeline-preview').querySelector('[data-tl-effect-first-frame="first_guide_clip"]');
        const box=group?.querySelector('.sf-tl-effect-first-frame-origin')?.getBoundingClientRect(),art=group?.querySelector('.sf-tl-effect-first-frame-art')?.getBoundingClientRect();
        return box&&art?{u:Number(group.dataset.firstFrameU),x:box.left+box.width/2,y:box.top+box.height/2,width:art.width,height:art.height}:null;
      };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for(let i=0;i<40&&q('sf-save').disabled;i++)await wait(50);
      q('sf-view-timeline').click();await wait(100);
      for(const u of [3323,3326]){
        const marker=q('sf-tl-effect-track').querySelector('[data-tl-effect-u="'+u+'"]'),box=marker.getBoundingClientRect();
        check(box.height===14&&document.elementFromPoint(box.left+box.width/2,box.top+box.height/2)?.closest('[data-tl-effect-frame]')?.dataset.tlEffectU===String(u),
          'the overlapping '+(u/100).toFixed(2)+'% frame is independently clickable');
      }
      check(q('sf-tl-effect-track').querySelector('[data-tl-effect-u="4528"]').getBoundingClientRect().height===28,
        'normally spaced effect frames keep the original full-height hit area');
      selectFrame(3326);await wait(100);
      check(q('sf-tl-effect-frame-title').textContent==='33.26% · 变换关键帧',
        'nearby second frame is identified as the transform frame');
      check(q('sf-tl-effect-selected-title').textContent.includes('首帧 33.23%')&&
        q('sf-tl-effect-track').querySelector('[data-tl-effect-u="3323"]').title.includes('33.23% · 出现关键帧'),
        'selected effect and marker distinguish the true first frame');
      q('sf-tl-effect-track').querySelector('[data-tl-effect-u="3326"]').dispatchEvent(new MouseEvent('dblclick',{bubbles:true}));
      await wait(80);
      check(q('sf-dialog').open&&q('sf-dialog-body').querySelector('[name="percent"]').value==='33.26',
        'time editor retains two-decimal precision for closely spaced frames');
      q('sf-dialog-buttons').querySelector('[data-result="cancel"]').click();
      check(q('sf-tl-effect-show-first').checked&&guide()?.u===3323,
        'first-frame reference defaults to visible and uses the first frame');
      q('sf-tl-effect-go-first').click();await wait(100);
      check(q('sf-tl-effect-frame-title').textContent==='33.23% · 出现关键帧',
        'dedicated button can reach the overlapping first frame');
      const before=guide();
      q('sf-tl-effect-x').value='0.30';q('sf-tl-effect-x').dispatchEvent(new Event('change',{bubbles:true}));await wait(100);
      const after=guide();
      check(after?.u===3323&&Math.abs(after.x-before.x)>20,
        'editing the real first frame immediately moves its reference');
      q('sf-tl-effect-scale-x').value='1.6';q('sf-tl-effect-scale-x').dispatchEvent(new Event('change',{bubbles:true}));
      q('sf-tl-effect-scale-y').value='1.4';q('sf-tl-effect-scale-y').dispatchEvent(new Event('change',{bubbles:true}));await wait(100);
      const scaled=guide();
      check(scaled?.width>after.width*1.5&&scaled.height>after.height*1.3,
        'changing the real first frame scale immediately enlarges its visual reference');
      const canvas=q('sf-timeline-preview'),move=canvas.querySelector('[data-tl-effect-transform="move"]');
      check(move,'first frame exposes a canvas move handle');
      canvas.setPointerCapture=()=>{};canvas.releasePointerCapture=()=>{};
      const moveBox=move.getBoundingClientRect(),mx=moveBox.left+moveBox.width/2,my=moveBox.top+moveBox.height/2;
      move.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:42,pointerType:'mouse',clientX:mx,clientY:my,buttons:1}));
      canvas.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,pointerId:42,pointerType:'mouse',clientX:mx+28,clientY:my+12,buttons:1}));
      canvas.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:42,pointerType:'mouse',clientX:mx+28,clientY:my+12,buttons:0}));
      await wait(100);
      const dragged=guide();
      check(dragged?.u===3323&&Math.hypot(dragged.x-after.x,dragged.y-after.y)>10,
        'dragging the first-frame SVG also updates its reference immediately');
      selectFrame(4528);await wait(100);
      const endGuide=guide();
      check(q('sf-tl-effect-frame-title').textContent==='45.28% · 结束关键帧'&&endGuide?.u===3323&&
        Math.hypot(endGuide.x-dragged.x,endGuide.y-dragged.y)<2&&
        Math.abs(endGuide.width-scaled.width)<2&&Math.abs(endGuide.height-scaled.height)<2,
        'end-frame editing shows the updated first-frame position and enlarged size');
      q('sf-save-timeline').click();await wait(500);
      check(!q('sf-save-timeline').textContent.includes('*'),'action save clears dirty marker');
      const actionBefore=await window.jiuzhouNative.loadPaperdoll2();
      q('sf-tl-effect-show-first').click();await wait(500);
      const hidden=await window.jiuzhouNative.loadPaperdoll2();
      check(!guide()&&!q('sf-save-timeline').textContent.includes('*')&&
        hidden.library.editor.showEffectFirstFrameReference===false&&
        JSON.stringify(actionBefore.library.timelineActions)===JSON.stringify(hidden.library.timelineActions),
        'toggle hides guide and persists only as editor preference, without dirtying action');
      return {revision:hidden.revision,firstU:hidden.library.timeline.effects[0].frames[0].u};
    })()`);
    assert.deepEqual(errors, []);
    await new Promise(resolve=>{win.webContents.once('did-finish-load',resolve);win.webContents.reload();});
    const reloaded = await win.webContents.executeJavaScript(`(async()=>{
      const q=id=>document.getElementById(id),wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      document.querySelector('[data-app-page="paperdoll2"]').click();
      for(let i=0;i<40&&q('sf-save').disabled;i++)await wait(50);
      q('sf-view-timeline').click();await wait(100);
      q('sf-tl-effect-track').querySelector('[data-tl-effect-clip="first_guide_clip"]').click();await wait(100);
      const hidden=!q('sf-tl-effect-show-first').checked&&
        !q('sf-timeline-preview').querySelector('[data-tl-effect-first-frame="first_guide_clip"]');
      q('sf-tl-effect-show-first').click();await wait(500);
      return {hidden,visible:q('sf-tl-effect-show-first').checked&&
        Boolean(q('sf-timeline-preview').querySelector('[data-tl-effect-first-frame="first_guide_clip"]')),
        clean:!q('sf-save-timeline').textContent.includes('*')};
    })()`);
    assert.equal(reloaded.hidden,true);
    assert.equal(reloaded.visible,true);
    assert.equal(reloaded.clean,true);
    assert.deepEqual(errors, []);
    win.setBounds({x:20,y:20,width:1600,height:1300});
    await win.webContents.executeJavaScript(`(async()=>{
      const track=document.getElementById('sf-tl-effect-track'),marker=track.querySelector('[data-tl-effect-u="3326"]');
      track.setPointerCapture=()=>{};track.releasePointerCapture=()=>{};
      const box=marker.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2;
      marker.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,pointerId:44,pointerType:'mouse',clientX:x,clientY:y,buttons:1}));
      track.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:44,pointerType:'mouse',clientX:x,clientY:y,buttons:0}));
      await new Promise(resolve=>setTimeout(resolve,120));
      document.getElementById('sf-tl-effect-inspector').scrollIntoView({block:'end'});
    })()`);
    const screenshot='/tmp/mud-paperdoll2-first-frame-reference-ui-qa.png';
    await fs.writeFile(screenshot,(await win.webContents.capturePage()).toPNG());
    console.log(JSON.stringify({passed:true,...result,...reloaded,screenshot}));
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
