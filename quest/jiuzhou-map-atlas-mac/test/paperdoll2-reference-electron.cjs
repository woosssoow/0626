// Run with Electron, not node --test. Exercises reference-action preview in the real renderer.
const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('fs/promises'),path=require('path'),os=require('os'),assert=require('assert/strict');
const {Paperdoll2Storage}=require('../paperdoll2-storage');
const Core=require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData',path.join(os.tmpdir(),'mud-paperdoll2-reference-electron-profile'));
app.whenReady().then(async()=>{
  let win,directory;
  try{
    directory=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-reference-ui-'));
    const storage=new Paperdoll2Storage(directory),library=Core.defaultLibrary();
    const frame=(u,progress)=>({u,...Core.snapshot(),poseId:null,position:{progress,lateral:0,vertical:0},transition:Core.normalizeTransition({type:'linear'})});
    const current=Core.defaultTimeline();current.name='当前动作';current.duration=2000;current.frames=[frame(0,.1),frame(5000,.5)];
    current.previewContext.referenceActionId='timeline_current';current.previewContext.guides.referenceAction=true;
    const position=Core.defaultTimeline();position.name='参考位置';position.duration=3000;position.frames=[frame(0,.7),frame(8000,.9)];
    const sword=Core.normalizeAttachment({id:'reference_sword',assetId:'test_sword',name:'参考剑',binding:{mode:'free'},transform:{x:0,y:-30,rotation:0,scaleX:1,scaleY:1},zIndex:1});
    position.frames[0].attachments=[Core.copy(sword)];
    position.frames[1].attachments=[{...Core.copy(sword),transform:{...sword.transform,x:20,rotation:30}}];
    position.markers=[{id:'reference_only_marker',name:'参考事件',kind:'impact',u:4000,socket:null,payload:{}}];
    const root=Core.defaultTimeline();root.name='参考根部位移';root.duration=3000;root.frames=[frame(0,.05),frame(8000,.1)];
    root.rootMotion={mode:'target_relative',basis:'body_height',points:[{u:0,progress:.6,lateral:0,vertical:0,transition:Core.normalizeTransition({type:'linear'})},{u:8000,progress:.8,lateral:0,vertical:0,transition:Core.normalizeTransition({type:'linear'})}]};
    library.timeline=current;library.activeTimelineId='timeline_current';library.timelineActions=[
      {id:'timeline_current',name:current.name,timeline:Core.copy(current)},
      {id:'timeline_position',name:position.name,timeline:Core.copy(position)},
      {id:'timeline_root',name:root.name,timeline:Core.copy(root)}
    ];
    await storage.saveAsset({id:'test_sword',name:'参考剑',svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 80"><path fill="#aaa" d="M8 0h4v60H8z"/></svg>'});
    const seed=await storage.execute({requestId:'seed-reference-test',expectedRevision:0,operations:[{type:'library.replace',library}]});
    assert.equal(seed.revision,1);
    ipcMain.handle('paperdoll2:load',()=>storage.load());
    ipcMain.handle('paperdoll2:execute',(_,body)=>storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list',async()=>({assets:await storage.listAssets()}));
    ipcMain.handle('paperdoll2:assets:load',(_,id)=>storage.loadAsset(id));
    ipcMain.handle('paperdoll2:assets:save',(_,payload)=>storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete',(_,id)=>storage.deleteAsset(id));
    for(const name of ['planning:load','planning:save','ai:status','icons:save'])
      ipcMain.handle(name,()=>name==='planning:load'?{data:''}:{ok:true});
    win=new BrowserWindow({width:1440,height:1050,show:false,webPreferences:{preload:path.join(__dirname,'../preload.js'),contextIsolation:true,nodeIntegration:false}});
    const errors=[];win.webContents.on('console-message',details=>{if(details.level==='error')errors.push(details.message);});
    await win.loadFile(path.join(__dirname,'../assets/jiuzhou-map-atlas.html'));
    const result=await win.webContents.executeJavaScript(`(async()=>{
      const $=id=>document.getElementById(id),wait=ms=>new Promise(resolve=>setTimeout(resolve,ms)),check=(value,message)=>{if(!value)throw new Error(message)};
      const input=(id,value)=>{$(id).value=String(value);$(id).dispatchEvent(new Event('input',{bubbles:true}));};
      const select=(id,value)=>{$(id).value=value;$(id).dispatchEvent(new Event('change',{bubbles:true}));};
      const probe=()=>{
        const svg=$('sf-timeline-preview'),ghost=svg.querySelector('.sf-reference-action-pose'),current=svg.querySelector('.sf-keyframe-pose-preview');
        const weapon=ghost?.querySelector('.sf-reference-action-weapon');
        return {ghost,id:ghost?.dataset.referenceActionId,time:Number(ghost?.dataset.referenceTimeMs),progress:Number(ghost?.dataset.referenceProgress),x:Number(ghost?.dataset.referenceX),currentX:Number(svg.querySelector('.sf-keyframe-position')?.getAttribute('cx')),width:Number(svg.getAttribute('width')),previous:Boolean(svg.querySelector('.sf-previous-keyframe-pose')),headRadius:Number(ghost?.querySelector('.sf-reference-action-head')?.getAttribute('r')),currentHeadRadius:Number(current?.querySelector('.sf-keyframe-pose-head')?.getAttribute('r')),stroke:ghost?.querySelector('.sf-reference-action-bone')?getComputedStyle(ghost.querySelector('.sf-reference-action-bone')).strokeWidth:null,currentStroke:current?.querySelector('.sf-keyframe-pose-bone')?getComputedStyle(current.querySelector('.sf-keyframe-pose-bone')).strokeWidth:null,pointerEvents:ghost?getComputedStyle(ghost).pointerEvents:null,weaponSvg:Boolean(weapon?.querySelector('svg')),weaponTransform:weapon?.getAttribute('transform'),weaponPointerEvents:weapon?getComputedStyle(weapon).pointerEvents:null};
      };
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(500);$('sf-view-timeline').click();await wait(100);
      check($('sf-time-value').textContent.includes('关键帧结束 1000 ms'),'loaded action uses its saved keyframes before any edit');
      check($('sf-preview-reference-action')&&!$('sf-preview-reference-action').disabled,'reference toggle available');
      check(Array.from($('sf-reference-action').options).map(option=>option.value).join(',')===',timeline_position,timeline_root','selector lists other saved actions and excludes current');
      check(!probe().ghost&&!$('sf-preview-reference-action').checked&&$('sf-reference-action').value==='','self-reference is cleared and never rendered');
      $('sf-preview-reference-action').click();await wait(80);
      check($('sf-reference-action').value==='timeline_position','enabling picks first saved action');
      input('sf-time',500);await wait(100);
      const middle=probe(),actorX=middle.width*.12,targetX=middle.width*.88;
      check(middle.id==='timeline_position'&&Math.abs(middle.time-1200)<.001,'500 ms of current 1000 ms maps to 1200 ms of reference 2400 ms');
      check(Math.abs(middle.progress-.5)<.001,'reference progress follows current playable range');
      check(Math.abs(middle.x-(actorX+(targetX-actorX)*.8))<.01,'reference uses its own interpolated keyframe position');
      check(Math.abs(middle.currentX-(actorX+(targetX-actorX)*.3))<.01,'current motion remains independent');
      check(middle.pointerEvents==='none'&&!middle.ghost.querySelector('[data-keyframe-pose], [data-keyframe-point]'),'reference cannot be dragged');
      check(middle.headRadius===middle.currentHeadRadius&&middle.stroke===middle.currentStroke,'reference keeps current figure geometry and stroke width');
      check(middle.weaponSvg&&middle.weaponPointerEvents==='none','reference draws its own SVG weapon without pointer events');
      $('sf-preview-previous').click();await wait(60);check(probe().previous&&probe().ghost,'previous keyframe and reference can display together');
      const previousBone=$('sf-timeline-preview').querySelector('.sf-previous-keyframe-bone'),currentBone=$('sf-timeline-preview').querySelector('.sf-keyframe-pose-bone'),previousHead=$('sf-timeline-preview').querySelector('.sf-previous-keyframe-head');
      check(getComputedStyle(previousBone).strokeWidth===getComputedStyle(currentBone).strokeWidth&&getComputedStyle(previousBone).strokeDasharray==='none','previous keyframe uses same-width solid lines');
      check(Number(previousHead.getAttribute('r'))===middle.currentHeadRadius,'previous keyframe keeps original head size');
      $('sf-preview-reference-action').click();await wait(60);check(!probe().ghost&&probe().previous,'reference can be hidden independently');
      $('sf-preview-reference-action').click();$('sf-preview-previous').click();await wait(70);check(probe().ghost&&!probe().previous,'previous keyframe can be hidden independently');
      select('sf-reference-action','timeline_root');await wait(70);
      const root=probe();check(root.id==='timeline_root'&&Math.abs(root.x-(actorX+(targetX-actorX)*.7))<.01,'reference root motion uses its own trajectory');
      select('sf-reference-action','timeline_position');await wait(70);
      input('sf-time',250);await wait(70);const scrubbed=probe();check(Math.abs(scrubbed.time-600)<.001,'scrubbing resamples reference proportionally');
      check(scrubbed.weaponSvg&&scrubbed.weaponTransform!==middle.weaponTransform,'reference weapon follows its own sampled transform');
      let markerEvents=0;window.addEventListener('paperdoll2:timeline-markers',()=>markerEvents++);
      $('sf-play').click();await wait(180);const playing=probe(),playhead=Number($('sf-time').value);
      check(playhead>250&&playhead<1000&&Math.abs(playing.time-playhead*2.4)<3,'reference advances with playback');
      $('sf-play').click();await wait(50);const paused=probe(),pausedTime=Number($('sf-time').value);await wait(120);
      check(Math.abs(probe().time-paused.time)<.001&&Number($('sf-time').value)===pausedTime,'reference pauses with current action');
      input('sf-time',930);await wait(60);$('sf-loop').click();await wait(180);
      const loopTime=Number($('sf-time').value),loopReference=probe();
      check(loopTime<930&&Math.abs(loopReference.time-loopTime*2.4)<3,'reference wraps with the current action at the loop seam');
      $('sf-loop').click();await wait(40);
      check(markerEvents===0&&window.__paperdoll2PlaybackMarkers.length===0,'reference markers do not fire playback events');
      $('sf-save-timeline-as').click();check($('sf-dialog').open,'save as dialog opens');
      document.querySelector('#sf-dialog-body input[name="name"]').value='带参考的副本';
      document.querySelector('#sf-dialog-body select[name="category"]').value='active';$('sf-dialog-form').requestSubmit();await wait(500);
      check($('sf-preview-reference-action').checked&&$('sf-reference-action').value==='timeline_position'&&probe().ghost,'save as keeps reference');
      const copyId=(await window.jiuzhouNative.loadPaperdoll2()).library.activeTimelineId;
      $('sf-new-timeline').click();check($('sf-dialog').open,'new action confirmation opens');
      document.querySelector('#sf-dialog-body select[name="category"]').value='active';$('sf-dialog-form').requestSubmit();await wait(120);
      check(!$('sf-preview-reference-action').checked&&$('sf-reference-action').value===''&&!probe().ghost,'new action clears reference');
      return {middleReferenceTime:middle.time,middleReferenceX:middle.x,rootReferenceX:root.x,playingReferenceTime:playing.time,loopReferenceTime:loopReference.time,markerEvents,copyId};
    })()`);
    await win.webContents.executeJavaScript(`(async()=>{
      document.getElementById('sf-action-picker-toggle').click();
      const item=document.querySelector('[data-action-select="'+${JSON.stringify(result.copyId)}+'"]');if(!item)throw new Error('saved copy is not in the action picker');item.click();
      await new Promise(resolve=>setTimeout(resolve,600));
      if(document.getElementById('sf-dialog').open||(await window.jiuzhouNative.loadPaperdoll2()).library.activeTimelineId!==${JSON.stringify(result.copyId)}||!document.getElementById('sf-action-picker').hidden)throw new Error('saved copy did not reopen');
    })()`);
    await win.loadFile(path.join(__dirname,'../assets/jiuzhou-map-atlas.html'));
    const restored=await win.webContents.executeJavaScript(`(async()=>{
      document.querySelector('[data-app-page="paperdoll2"]').click();await new Promise(resolve=>setTimeout(resolve,500));document.getElementById('sf-view-timeline').click();await new Promise(resolve=>setTimeout(resolve,80));
      return {id:(await window.jiuzhouNative.loadPaperdoll2()).library.activeTimelineId,reference:document.getElementById('sf-reference-action').value,checked:document.getElementById('sf-preview-reference-action').checked,drawn:document.querySelector('#sf-timeline-preview .sf-reference-action-pose')?.dataset.referenceActionId,end:document.getElementById('sf-time-value').textContent.includes('关键帧结束 1000 ms')};
    })()`);
    assert.deepEqual(restored,{id:result.copyId,reference:'timeline_position',checked:true,drawn:'timeline_position',end:true},'saved reference selection and playback end survive disk reload');
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({passed:true,result}));
    await fs.rm(directory,{recursive:true,force:true});win.destroy();app.exit(0);
  }catch(error){console.error(error);if(win)await fs.writeFile('/tmp/mud-paperdoll2-reference-failure.png',(await win.webContents.capturePage()).toPNG()).catch(()=>{});if(directory)await fs.rm(directory,{recursive:true,force:true}).catch(()=>{});app.exit(1);}
});
