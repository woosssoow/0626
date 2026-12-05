// Run with Electron. Exercises the timeline-only SVG effect library and axis in
// an isolated temporary profile; no real planner data is read or modified.
'use strict';
const {app,BrowserWindow,ipcMain} = require('electron');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const {Paperdoll2Storage} = require('../paperdoll2-storage');
const Core = require('../assets/paperdoll2/paperdoll2-core');

const profile = fs.mkdtempSync(path.join(os.tmpdir(),'mud-timeline-effect-editor-profile-'));
app.setPath('userData',profile);

app.whenReady().then(async () => {
  let win;
  let exitCode=0;
  const directory = await fsp.mkdtemp(path.join(os.tmpdir(),'mud-timeline-effect-editor-data-'));
  try {
    const storage = new Paperdoll2Storage(directory);
    const library = Core.defaultLibrary();
    const timeline = library.timeline;
    timeline.frames.push({id:'impact_frame',u:5000,...Core.snapshot(Core.base)});
    timeline.frames.push({id:'moving_end',u:10000,...Core.snapshot(Core.base),
      position:{progress:.55,lateral:0,vertical:0}});
    timeline.markers.push({id:'impact_point',name:'测试攻击点',kind:'impact',u:5000,
      frameId:'impact_frame',payload:{attackType:'ranged',point:{space:'actor_local',x:.4,y:-.5}}});
    library.timelineActions[0].category = 'active';
    library.timelineActions[0].timeline = Core.copy(timeline);
    const targetStance = Core.defaultTimeline();
    targetStance.frames.push({id:'target_stance_end',u:10000,...Core.snapshot(Core.base)});
    library.timelineActions.push({id:'target_stance',name:'B 参考站姿',category:'stance',
      parentId:null,timeline:targetStance});
    await storage.execute({requestId:'seed-timeline-effect-editor',expectedRevision:0,
      operations:[{type:'library.replace',library}]});

    ipcMain.handle('paperdoll2:load',()=>storage.load());
    ipcMain.handle('paperdoll2:execute',(_,body)=>storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list',async(_,kind)=>({assets:await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load',(_,id,kind)=>storage.loadAsset(id,kind));
    ipcMain.handle('paperdoll2:assets:save',(_,payload)=>storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename',(_,payload)=>storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete',(_,id,kind)=>storage.deleteAsset(id,kind));
    ipcMain.handle('scene:assets:list',()=>({assets:[]}));
    for (const name of ['planning:load','planning:save','ai:status','icons:save'])
      ipcMain.handle(name,()=>name==='planning:load'?{data:''}:{ok:true});

    win = new BrowserWindow({width:1500,height:1100,show:false,webPreferences:{
      preload:path.join(__dirname,'../preload.js'),contextIsolation:true,nodeIntegration:false}});
    const errors=[];
    win.webContents.on('console-message',event=>{if(event.level==='error')errors.push(event.message);});
    const html=path.join(__dirname,'../assets/jiuzhou-map-atlas.html');
    await win.loadFile(html);

    const first = await win.webContents.executeJavaScript(`(async()=>{
      const $=id=>document.getElementById(id), wait=ms=>new Promise(r=>setTimeout(r,ms));
      const check=(v,m)=>{if(!v)throw new Error(m)};
      const click=id=>$(id).click();
      const submit=(name,value)=>{const input=document.querySelector('#sf-dialog-body [name="'+name+'"]');
        if(input&&value!==undefined)input.value=value;$('sf-dialog-form').requestSubmit();};
      const pointer=(target,type,x,y,pid,shiftKey=false)=>target.dispatchEvent(new PointerEvent(type,
        {bubbles:true,cancelable:true,pointerId:pid,pointerType:'mouse',clientX:x,clientY:y,
          buttons:type==='pointerup'?0:1,shiftKey}));
      const current=async()=> (await window.jiuzhouNative.loadPaperdoll2()).library;
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(450);
      click('sf-view-timeline');await wait(180);
      click('sf-tl-effect-library-toggle');
      const upload=async(name,fill)=>{
        const file=new File(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="'+fill+'"/></svg>'],name+'.svg',{type:'image/svg+xml'});
        const transfer=new DataTransfer();transfer.items.add(file);$('sf-tl-effect-file').files=transfer.files;
        $('sf-tl-effect-file').dispatchEvent(new Event('change',{bubbles:true}));await wait(130);
        check($('sf-dialog').open,'SVG import dialog opens');submit('name',name);await wait(500);
      };
      await upload('轴效果甲','#c30');await upload('轴效果乙','#39c');
      let assets=(await window.jiuzhouNative.listPaperdoll2Assets('timeline_effect')).assets;
      check(assets.length===2,'two timeline SVG assets imported');
      check($('sf-undo').disabled,'external SVG import does not create a misleading undo entry');
      $('sf-undo').click();await wait(80);
      check((await window.jiuzhouNative.listPaperdoll2Assets('timeline_effect')).assets.length===2,
        'undo cannot discard an imported SVG catalog entry while leaving its file');
      check((await window.jiuzhouNative.listPaperdoll2Assets('weapon')).assets.length===0,
        'effect SVG assets are excluded from weapon library');
      check((await window.jiuzhouNative.listPaperdoll2Assets('effect')).assets.length===2,
        'timeline and skeleton share unified effect library');
      const firstId=assets.find(a=>a.name==='轴效果甲').id,secondId=assets.find(a=>a.name==='轴效果乙').id;
      const newGroup=async name=>{click('sf-tl-effect-new-group');await wait(70);check($('sf-dialog').open,'group dialog opens');submit('name',name);await wait(440);};
      await newGroup('第一组');await newGroup('第二组');
      let lib=await current();check(lib.timelineEffectCatalog.groups.length===2,'groups persist');
      const g1=lib.timelineEffectCatalog.groups[0].id,g2=lib.timelineEffectCatalog.groups[1].id;
      const drag=(source,target,xRatio=.5,yRatio=.5)=>{
        const dataTransfer=new DataTransfer(),a=source.getBoundingClientRect(),b=target.getBoundingClientRect();
        source.dispatchEvent(new DragEvent('dragstart',{bubbles:true,dataTransfer,clientX:a.left+10,clientY:a.top+10}));
        target.dispatchEvent(new DragEvent('dragover',{bubbles:true,cancelable:true,dataTransfer,clientX:b.left+b.width*xRatio,clientY:b.top+b.height*yRatio}));
        target.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer,clientX:b.left+b.width*xRatio,clientY:b.top+b.height*yRatio}));
        source.dispatchEvent(new DragEvent('dragend',{bubbles:true,dataTransfer}));
      };
      const openMenu=(el)=>{
        const r=el.getBoundingClientRect();
        el.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2,clientX:r.left+12,clientY:r.top+12}));
      };
      drag(document.querySelector('[data-tl-effect-asset-row="'+firstId+'"]'),
        document.querySelector('[data-tl-effect-group-row="'+g1+'"]'));await wait(500);
      drag(document.querySelector('[data-tl-effect-asset-row="'+secondId+'"]'),
        document.querySelector('[data-tl-effect-group-row="'+g2+'"]'));await wait(500);
      lib=await current();
      check(lib.timelineEffectCatalog.items.find(i=>i.assetId===firstId)?.groupId===g1&&
        lib.timelineEffectCatalog.items.find(i=>i.assetId===secondId)?.groupId===g2,
        'cross-group asset drag persists');
      // Verify 2x2 mosaic preview on folder card, then enter g1 and move firstId into g2 via right-click context menu.
      check(document.querySelector('[data-tl-effect-group-row="'+g1+'"] .sf-tl-effect-mosaic'),
        'folder card renders 2x2 mosaic preview');
      document.querySelector('[data-tl-effect-folder="'+g1+'"]').click();await wait(120);
      openMenu(document.querySelector('[data-tl-effect-asset-row="'+firstId+'"]'));await wait(70);
      document.querySelector('#sf-tl-effect-context-menu [data-tl-effect-menu-action="asset-move"]').click();await wait(70);
      check($('sf-dialog').open,'asset move dialog opens');submit('groupId',g2);await wait(500);
      // Navigate to root, enter g2, reorder firstId before secondId, and rename via right-click context menu.
      document.querySelector('#sf-tl-effect-breadcrumb [data-tl-effect-folder=""]').click();await wait(100);
      document.querySelector('[data-tl-effect-folder="'+g2+'"]').click();await wait(120);
      drag(document.querySelector('[data-tl-effect-asset-row="'+firstId+'"]'),
        document.querySelector('[data-tl-effect-asset-row="'+secondId+'"]'),.1,.5);await wait(500);
      lib=await current();
      const ordered=lib.timelineEffectCatalog.items.filter(i=>i.groupId===g2).map(i=>i.assetId);
      check(ordered[0]===firstId&&ordered[1]===secondId,'asset order within group persists');

      openMenu(document.querySelector('[data-tl-effect-asset-row="'+firstId+'"]'));await wait(70);
      document.querySelector('#sf-tl-effect-context-menu [data-tl-effect-menu-action="asset-rename"]').click();await wait(70);
      check($('sf-dialog').open,'asset rename dialog opens');submit('name','轴效果甲改名');await wait(450);
      assets=(await window.jiuzhouNative.listPaperdoll2Assets('timeline_effect')).assets;
      check(assets.find(a=>a.id===firstId)?.name==='轴效果甲改名','asset rename persists on disk');

      // Also verify nested subfolder creation inside g2 via folder right-click menu.
      document.querySelector('#sf-tl-effect-breadcrumb [data-tl-effect-folder=""]').click();await wait(100);
      openMenu(document.querySelector('[data-tl-effect-group-row="'+g1+'"]'));await wait(70);
      document.querySelector('#sf-tl-effect-context-menu [data-tl-effect-menu-action="group-new-child"]').click();await wait(70);
      check($('sf-dialog').open,'nested child group dialog opens');submit('name','子分组甲');await wait(450);
      lib=await current();
      const childGroup=lib.timelineEffectCatalog.groups.find(g=>g.name==='子分组甲');
      check(childGroup&&childGroup.parentId===g1,'nested child group persists under parent');
      // Delete the empty nested child group via context menu after navigating into g1 so group count stays 2.
      document.querySelector('[data-tl-effect-folder="'+g1+'"]').click();await wait(100);
      openMenu(document.querySelector('[data-tl-effect-group-row="'+childGroup.id+'"]'));await wait(70);
      document.querySelector('#sf-tl-effect-context-menu [data-tl-effect-menu-action="group-delete"]').click();await wait(70);
      check($('sf-dialog').open,'child group delete confirmation opens');$('sf-dialog-form').requestSubmit();await wait(450);
      document.querySelector('#sf-tl-effect-breadcrumb [data-tl-effect-folder=""]').click();await wait(100);
      document.querySelector('[data-tl-effect-folder="'+g2+'"]').click();await wait(100);

      $('sf-time').value='900';$('sf-time').dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-time').dispatchEvent(new Event('change',{bubbles:true}));await wait(120);
      document.querySelector('[data-tl-effect-use="'+firstId+'"]').click();await wait(500);
      let clip=(await current()).timeline.effects[0];
      check(clip&&clip.assetId===firstId&&clip.frames[0].u===6000,'asset click creates clip at cursor');
      check($('sf-tl-effect-library').hidden,'gallery modal closes after clicking asset');
      // Test inspector SVG asset picker opens gallery in replace mode with active badge and swaps asset & back.
      $('sf-tl-effect-asset-toggle').click();await wait(120);
      check(!$('sf-tl-effect-library').hidden&&$('sf-tl-effect-library-title').textContent.includes('更换'),'inspector opens gallery in replace mode');
      check(document.querySelector('[data-tl-effect-use="'+firstId+'"].sf-selected'),'current asset card highlighted in replace mode');
      document.querySelector('[data-tl-effect-use="'+secondId+'"]').click();await wait(450);
      check((await current()).timeline.effects[0].assetId===secondId,'replace mode updates clip asset');
      $('sf-tl-effect-asset-toggle').click();await wait(120);
      document.querySelector('[data-tl-effect-use="'+firstId+'"]').click();await wait(450);
      check((await current()).timeline.effects[0].assetId===firstId,'replace mode restores clip asset');
      $('sf-tl-effect-name').value='挥剑光尾';$('sf-tl-effect-name').dispatchEvent(new Event('change',{bubbles:true}));await wait(120);
      $('sf-tl-effect-outcome').value='hit';$('sf-tl-effect-outcome').dispatchEvent(new Event('change',{bubbles:true}));await wait(500);
      clip=(await current()).timeline.effects[0];
      check(clip.name==='挥剑光尾'&&clip.condition.markerId==='impact_point'&&clip.condition.outcome==='hit',
        'instance rename and conditional marker binding persist');

      const canvas=$('sf-timeline-preview'),move=canvas.querySelector('[data-tl-effect-transform="move"]');
      check(move,'selected effect exposes canvas transform box');
      let box=move.getBoundingClientRect(),sx=box.left+box.width/2,sy=box.top+box.height/2;
      pointer(move,'pointerdown',sx,sy,101);pointer(canvas,'pointermove',sx+32,sy+18,101);
      pointer(canvas,'pointerup',sx+32,sy+18,101);await wait(500);
      clip=(await current()).timeline.effects[0];
      check(Math.abs(clip.frames[0].transform.x)>.1&&Math.abs(clip.frames[0].transform.y)>.05,
        'canvas drag writes selected effect keyframe');
      const corner=canvas.querySelector('[data-tl-effect-transform="scale"]');check(corner,'scale corner exists');
      box=corner.getBoundingClientRect();sx=box.left+box.width/2;sy=box.top+box.height/2;
      pointer(corner,'pointerdown',sx,sy,102,true);pointer(canvas,'pointermove',sx+24,sy+28,102,true);
      pointer(canvas,'pointerup',sx+24,sy+28,102,true);await wait(500);
      clip=(await current()).timeline.effects[0];
      check(Math.abs(clip.frames[0].transform.scaleX-clip.frames[0].transform.scaleY)<.001&&
        clip.frames[0].transform.scaleX!==1,'Shift drag scales proportionally');
      const endpoint=document.querySelector('[data-tl-effect-u="7000"]');
      check(endpoint,'end keyframe is shown on effect axis');endpoint.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}));
      await wait(80);check($('sf-dialog').open,'keyframe position dialog opens');submit('percent','80');await wait(500);
      clip=(await current()).timeline.effects[0];check(clip.frames.at(-1).u===8000,'end keyframe moves independently');
      check(clip.frames[0].anchor==='actor'&&clip.frames.at(-1).anchor==='actor',
        'new effect stores an explicit position reference on each endpoint');
      check($('sf-tl-effect-frame-fields').contains($('sf-tl-effect-anchor')),
        'position reference belongs to the selected effect frame');
      $('sf-time').value='900';$('sf-time').dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-time').dispatchEvent(new Event('change',{bubbles:true}));await wait(100);
      const startCenter=()=>{const r=canvas.querySelector('.sf-tl-effect-canvas-item')?.getBoundingClientRect();return r?{x:r.left+r.width/2,y:r.top+r.height/2}:null;};
      const actorCenter=startCenter();check(actorCenter,'first frame SVG appears near the actor');
      const firstFrameReference=()=>{const group=canvas.querySelector('[data-tl-effect-first-frame="'+clip.id+'"]'),marker=group?.querySelector('.sf-tl-effect-first-frame-origin'),r=marker?.getBoundingClientRect();return r?{group,x:r.left+r.width/2,y:r.top+r.height/2}:null;};
      const firstReference=firstFrameReference();
      const firstActorX=Number(canvas.dataset.attackOriginX);
      check(firstReference&&Math.hypot(firstReference.x-actorCenter.x,firstReference.y-actorCenter.y)<2&&
        getComputedStyle(firstReference.group).pointerEvents==='none',
        'selected effect shows a non-interactive first-frame SVG position reference');
      $('sf-time').value='1200';$('sf-time').dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-time').dispatchEvent(new Event('change',{bubbles:true}));await wait(130);
      const endpointReference=firstFrameReference();
      check(!$('sf-preview-previous').checked&&Math.abs(Number(canvas.dataset.attackOriginX)-firstActorX)>20&&endpointReference&&
        Math.hypot(endpointReference.x-firstReference.x,endpointReference.y-firstReference.y)<2,
        'first-frame reference stays at its original position while the actor moves, without the previous-keyframe guide');
      const endpointOffset={...clip.frames.at(-1).transform};
      check($('sf-tl-effect-anchor').value==='actor','endpoint initially follows actor');
      const endpointActorCenter=startCenter();
      check(!canvas.querySelector('[data-reference-target="true"]'),
        'target reference is absent while editing a non-target effect frame without an impact point');
      $('sf-tl-effect-anchor').value='target';$('sf-tl-effect-anchor').dispatchEvent(new Event('change',{bubbles:true}));await wait(450);
      clip=(await current()).timeline.effects[0];const targetCenter=startCenter();
      check(clip.frames[0].anchor==='actor'&&clip.frames.at(-1).anchor==='target'&&
        JSON.stringify(clip.frames.at(-1).transform)!==JSON.stringify(endpointOffset),
        'changing the end reference only affects that frame and converts its local offsets');
      check(targetCenter&&endpointActorCenter&&
        Math.hypot(targetCenter.x-endpointActorCenter.x,targetCenter.y-endpointActorCenter.y)<2&&
        document.querySelector('[data-tl-effect-u="8000"]').dataset.tlEffectAnchor==='target',
        'switching reference preserves the SVG world position and updates the axis marker');
      const targetReference=canvas.querySelector('[data-reference-target="true"]'),
        targetHead=targetReference?.querySelector('.sf-target-body-head'),
        targetRoot=canvas.querySelector('[data-anchor="target_b"]');
      check(targetReference&&targetHead&&targetRoot&&
        !targetReference.querySelector('.sf-target-body-label'),
        'editing a target effect frame shows B stance without an overlapping impact-reference label');
      const headBox=targetHead.getBoundingClientRect(),effectBox=canvas.querySelector('[data-tl-effect-transform="move"]').getBoundingClientRect(),
        headCenter={x:headBox.left+headBox.width/2,y:headBox.top+headBox.height/2},
        effectCenter={x:effectBox.left+effectBox.width/2,y:effectBox.top+effectBox.height/2},
        targetMove=canvas.querySelector('[data-tl-effect-transform="move"]');
      pointer(targetMove,'pointerdown',effectCenter.x,effectCenter.y,103);
      pointer(canvas,'pointermove',headCenter.x,headCenter.y,103);
      pointer(canvas,'pointerup',headCenter.x,headCenter.y,103);await wait(450);
      const movedReference=firstFrameReference();
      check(movedReference&&Math.hypot(movedReference.x-firstReference.x,movedReference.y-firstReference.y)<2,
        'editing a later target-relative frame does not move the first-frame reference');
      clip=(await current()).timeline.effects[0];
      const bodyHeight=165*Math.min(canvas.viewBox.baseVal.width/760,1),
        expectedX=(Number(targetHead.getAttribute('cx'))-Number(targetRoot.getAttribute('cx')))/(-bodyHeight),
        expectedY=(Number(targetHead.getAttribute('cy'))-Number(targetRoot.getAttribute('cy')))/bodyHeight;
      check(Math.abs(clip.frames.at(-1).transform.x-expectedX)<.03&&
        Math.abs(clip.frames.at(-1).transform.y-expectedY)<.03,
        'dragging the effect over B head saves target-relative X/Y in B body-height and facing coordinates');
      $('sf-time').value='900';$('sf-time').dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-time').dispatchEvent(new Event('change',{bubbles:true}));await wait(100);
      check($('sf-tl-effect-anchor').value==='actor'&&
        document.querySelector('[data-tl-effect-u="6000"]').dataset.tlEffectAnchor==='actor',
        'returning to the first frame restores its independent actor reference');
      const firstClipId=clip.id;
      document.querySelector('[data-tl-effect-expand="'+firstClipId+'"]')?.click();await wait(60);
      const firstExit=document.querySelector('[data-tl-effect-exit-start="'+firstClipId+'"]');
      check(clip.exit?.mode==='fade'&&clip.exit.start===0&&clip.frames.at(-1).opacity===1,
        'new clip stores a separate fade exit while its base end frame stays visible');
      firstExit.value='40';firstExit.dispatchEvent(new Event('input',{bubbles:true}));
      firstExit.dispatchEvent(new Event('change',{bubbles:true}));await wait(450);
      clip=(await current()).timeline.effects[0];check(clip.exit.start===.4,'first effect fade timing persists');

      $('sf-time').value='975';$('sf-time').dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-time').dispatchEvent(new Event('change',{bubbles:true}));await wait(100);
      $('sf-tl-effect-library-toggle').click();await wait(80);
      document.querySelector('[data-tl-effect-use="'+secondId+'"]').click();await wait(450);
      const effects=(await current()).timeline.effects,second=effects[1],secondIdClip=second?.id;
      check(effects.length===2&&second.frames[0].u===6500&&second.frames.at(-1).u===7500,
        'second SVG overlaps the first effect on the same action');
      document.querySelector('[data-tl-effect-expand="'+secondIdClip+'"]')?.click();await wait(60);
      const secondMode=document.querySelector('[data-tl-effect-exit-mode="'+secondIdClip+'"]');
      secondMode.value='shrink';secondMode.dispatchEvent(new Event('change',{bubbles:true}));await wait(350);
      const secondExit=document.querySelector('[data-tl-effect-exit-start="'+secondIdClip+'"]');
      secondExit.value='60';secondExit.dispatchEvent(new Event('input',{bubbles:true}));
      secondExit.dispatchEvent(new Event('change',{bubbles:true}));await wait(450);
      const edited=(await current()).timeline.effects;
      check(edited[0].exit.mode==='fade'&&edited[0].exit.start===.4&&
        edited[1].exit.mode==='shrink'&&edited[1].exit.start===.6,
        'each overlapping effect retains its own disappearance mode and slider');
      const pairs=[...document.querySelectorAll('.sf-tl-effect-pair')],axis=$('sf-tl-effect-axis'),
        cursor=axis.querySelector('.sf-tl-effect-cursor'),toolbar=axis.querySelector('.sf-tl-effect-toolbar');
      check(pairs.length===2&&pairs.every(pair=>pair.querySelector('.sf-tl-effect-exit-input')&&
        pair.style.getPropertyValue('--sf-effect-link-left')&&pair.querySelector('.sf-tl-effect-lane')),
        'both effect lanes have visible control rows and vertical guides');
      const cursorRect=cursor.getBoundingClientRect(),lastRowBottom=pairs.at(-1).querySelector('.sf-tl-effect-exit-row').getBoundingClientRect().bottom;
      check(Math.abs(cursorRect.bottom-lastRowBottom)<2&&cursorRect.top>=toolbar.getBoundingClientRect().bottom-1,
        'red playhead crosses all expanded effect rows beneath the header toolbar');
      $('sf-time').value='1125';$('sf-time').dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-time').dispatchEvent(new Event('change',{bubbles:true}));await wait(120);
      const ghost=canvas.querySelector('.sf-tl-effect-edit-ghost[data-tl-effect-canvas="'+secondIdClip+'"]'),
        shrinkBox=canvas.querySelector('[data-tl-effect-selected="'+secondIdClip+'"] [data-tl-effect-transform="move"]');
      check(ghost&&Number(ghost.getAttribute('opacity'))>.3&&shrinkBox&&shrinkBox.getBoundingClientRect().width>10&&
        $('sf-tl-effect-frame-hint').textContent.includes('仅供编辑'),
        'shrink end shows editable SVG reference and full-size transform box');
      $('sf-time').value='1050';$('sf-time').dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-time').dispatchEvent(new Event('change',{bubbles:true}));await wait(90);
      const beforeInsert=(await current()).timeline.effects.map(effect=>effect.frames.map(frame=>frame.transform));
      document.querySelector('[data-tl-effect-clip="'+firstClipId+'"]').click();await wait(80);
      const beforeCenter=()=>{const r=canvas.querySelector('.sf-tl-effect-canvas-item[data-tl-effect-canvas="'+firstClipId+'"]')?.getBoundingClientRect();return r?{x:r.left+r.width/2,y:r.top+r.height/2}:null;};
      const firstBefore=beforeCenter();check(firstBefore,'mixed-anchor effect is visible before inserting a frame');
      click('sf-tl-effect-record');await wait(550);
      const firstAfter=beforeCenter();
      check(firstAfter&&Math.hypot(firstAfter.x-firstBefore.x,firstAfter.y-firstBefore.y)<1,
        'inserting a frame between different references preserves its current canvas position');
      document.querySelector('[data-tl-effect-clip="'+secondIdClip+'"]').click();await wait(80);
      click('sf-tl-effect-record');await wait(550);
      const baseFrames=(await current()).timeline.effects.map(effect=>effect.frames.find(frame=>frame.u===7000));
      check(baseFrames.every((frame,index)=>frame?.opacity===1&&
        ['actor','target','path'].includes(frame.anchor)&&
        Math.abs(frame.transform.scaleX-(beforeInsert[index][0].scaleX+beforeInsert[index].at(-1).scaleX)/2)<.001&&
        Math.abs(frame.transform.scaleY-(beforeInsert[index][0].scaleY+beforeInsert[index].at(-1).scaleY)/2)<.001),
        'recording a keyframe after the exit starts preserves interpolated base opacity and scale '+JSON.stringify(baseFrames));
      click('sf-save-timeline');await wait(700);
      check(!$('sf-save-timeline').textContent.includes('*'),'action save clears dirty star');
      lib=await current();check(lib.timelineActions[0].timeline.effects.length===2&&
        lib.timelineActions[0].timeline.effects[0].frames.at(-1).u===8000&&
        lib.timelineActions[0].timeline.effects[0].frames[0].anchor==='actor'&&
        lib.timelineActions[0].timeline.effects[0].frames.at(-1).anchor==='target',
        'saved action carries both independent effect lanes and per-frame references');
      return {firstId,secondId,g1,g2,clipId:firstClipId,secondClipId:secondIdClip,errors:[]};
    })()`);

    const savedEffects=(await storage.load()).library.timeline.effects;
    assert.equal(Core.sampleTimelineEffect(savedEffects[0],savedEffects[0].frames.at(-1).u).opacity,0,
      'real fade playback hides the SVG at its endpoint');
    const shrinkFinal=Core.sampleTimelineEffect(savedEffects[1],savedEffects[1].frames.at(-1).u);
    assert.equal(shrinkFinal.transform.scaleX,0,'real shrink playback ends at zero width');
    assert.equal(shrinkFinal.transform.scaleY,0,'real shrink playback ends at zero height');

    await win.webContents.executeJavaScript(`(async()=>{
      const time=document.getElementById('sf-time');time.value='975';
      time.dispatchEvent(new Event('input',{bubbles:true}));
      time.dispatchEvent(new Event('change',{bubbles:true}));
      await new Promise(resolve=>setTimeout(resolve,120));
      document.getElementById('sf-tl-effect-library-toggle').click();
      await new Promise(resolve=>setTimeout(resolve,180));
      if(document.getElementById('sf-tl-effect-library').hidden||
         !document.querySelector('[data-tl-effect-canvas]')||
         !document.getElementById('sf-tl-effect-inspector').offsetWidth)
        throw new Error('visual acceptance state lacks library, effect selection, or inspector');
    })()`);
    const screenshot='/tmp/mud-paperdoll2-timeline-effect-axis-qa.png';
    await fsp.writeFile(screenshot,(await win.webContents.capturePage()).toPNG());
    win.setBounds({x:40,y:40,width:1366,height:900});
    const narrow = await win.webContents.executeJavaScript(`(async()=>{
      const wait=ms=>new Promise(r=>setTimeout(r,ms));
      const axis=document.getElementById('sf-tl-effect-axis');
      axis.scrollIntoView({block:'center'});await wait(250);
      const box=selector=>{const r=document.querySelector(selector).getBoundingClientRect();
        return {left:r.left,top:r.top,right:r.right,bottom:r.bottom,width:r.width,height:r.height};};
      const library=box('#sf-tl-effect-library .sf-tl-effect-modal'),preview=box('#sf-timeline-preview'),axisBox=box('#sf-tl-effect-axis');
      const inspector=document.getElementById('sf-tl-effect-inspector');
      const fields=inspector.querySelector('.sf-tl-effect-fields');
      if(innerWidth<1280||innerWidth>1440||
        document.documentElement.scrollWidth>innerWidth+2||
        fields.scrollWidth>fields.clientWidth+2||
        inspector.scrollWidth>inspector.clientWidth+2||
        library.left<0||library.right>innerWidth+2||library.top<0||library.bottom>innerHeight+2)
        throw new Error('narrow timeline layout overflow or modal exceeds viewport');
      return {viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,
        inspectorWidth:inspector.clientWidth,inspectorScrollWidth:inspector.scrollWidth,
        fieldsWidth:fields.clientWidth,fieldsScrollWidth:fields.scrollWidth,library,preview};
    })()`);
    const narrowScreenshot='/tmp/mud-paperdoll2-timeline-effect-axis-1366-qa.png';
    await fsp.writeFile(narrowScreenshot,(await win.webContents.capturePage()).toPNG());

    const anchorVisual = await win.webContents.executeJavaScript(`(async()=>{
      const $=id=>document.getElementById(id),wait=ms=>new Promise(r=>setTimeout(r,ms));
      $('sf-tl-effect-library-close').click();
      $('sf-time').value='1200';$('sf-time').dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-time').dispatchEvent(new Event('change',{bubbles:true}));await wait(100);
      document.querySelector('[data-tl-effect-clip="${first.clipId}"]').click();await wait(100);
      $('sf-tl-effect-axis').scrollIntoView({block:'start'});await wait(180);
      const field=$('sf-tl-effect-anchor'),frameFields=$('sf-tl-effect-frame-fields');
      if(field.value!=='target'||field.disabled||!frameFields.contains(field)||
        document.documentElement.scrollWidth>innerWidth+2)
        throw new Error('selected end frame reference is not visible and editable at 1366px');
      return {selectedReference:field.value,visible:field.getBoundingClientRect().width>0,
        firstReference:document.querySelector('[data-tl-effect-u="6000"]').dataset.tlEffectAnchor,
        endReference:document.querySelector('[data-tl-effect-u="8000"]').dataset.tlEffectAnchor};
    })()`);
    const anchorScreenshot='/tmp/mud-paperdoll2-effect-frame-anchor-1366-qa.png';
    await fsp.writeFile(anchorScreenshot,(await win.webContents.capturePage()).toPNG());
    const targetPreviewVisual = await win.webContents.executeJavaScript(`(async()=>{
      const preview=document.getElementById('sf-timeline-preview');
      preview.scrollIntoView({block:'center'});
      await new Promise(resolve=>setTimeout(resolve,220));
      const body=preview.querySelector('[data-reference-target="true"]'),
        effect=preview.querySelector('[data-tl-effect-canvas="${first.clipId}"]');
      if(!body||!effect||preview.getBoundingClientRect().bottom<=0)
        throw new Error('target stance and effect are not visible together in the preview');
      return {bodyVisible:true,effectVisible:true};
    })()`);
    const targetPreviewScreenshot='/tmp/mud-paperdoll2-target-effect-b-preview-1366-qa.png';
    await fsp.writeFile(targetPreviewScreenshot,(await win.webContents.capturePage()).toPNG());

    await win.loadFile(html);
    const reopened = await win.webContents.executeJavaScript(`(async()=>{
      const wait=ms=>new Promise(r=>setTimeout(r,ms));
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(430);
      document.getElementById('sf-view-timeline').click();await wait(160);
      const saved=(await window.jiuzhouNative.loadPaperdoll2()).library,
        clip=saved.timelineActions[0].timeline.effects[0];
      if(!clip||clip.name!=='挥剑光尾'||clip.frames.at(-1).u!==8000||
        clip.frames[0].anchor!=='actor'||clip.frames.at(-1).anchor!=='target'||
        !clip.frames.find(frame=>frame.u===7000)?.anchor||
        clip.condition.markerId!=='impact_point'||
        saved.timelineActions[0].timeline.effects[1]?.exit?.mode!=='shrink'||
        saved.timelineEffectCatalog.items.filter(i=>i.groupId==='${first.g2}').length!==2||
        !document.querySelector('[data-tl-effect-frame="${first.clipId}"]'))
        throw new Error('effect axis, grouping, or condition missing after reopen');
      if(document.getElementById('sf-save-timeline').textContent.includes('*'))
        throw new Error('reopened action incorrectly marked dirty');
      document.getElementById('sf-view-skeleton').click();await wait(100);
      if(document.querySelector('#sf-weapon-library [value="${first.firstId}"]'))
        throw new Error('effect SVG leaked into weapon picker');
      if(!document.getElementById('sf-effect-body').hidden)
        throw new Error('skeleton effect layer should default to collapsed');
      if(!document.querySelector('#sf-effect-library [value="${first.firstId}"]'))
        throw new Error('unified effect SVG missing from skeleton effect library');
      return {frames:clip.frames.map(f=>f.u),anchors:clip.frames.map(f=>f.anchor),condition:clip.condition,groups:saved.timelineEffectCatalog.groups.length};
    })()`);

    const deletion = await win.webContents.executeJavaScript(`(async()=>{
      const $=id=>document.getElementById(id),wait=ms=>new Promise(r=>setTimeout(r,ms));
      const check=(v,m)=>{if(!v)throw new Error(m)};
      $('sf-view-timeline').click();await wait(120);$('sf-tl-effect-library-toggle').click();await wait(100);
      const openMenu=(el)=>{const r=el.getBoundingClientRect();el.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,button:2,clientX:r.left+12,clientY:r.top+12}));};
      document.querySelector('[data-tl-effect-folder="${first.g2}"]').click();await wait(100);
      openMenu(document.querySelector('[data-tl-effect-asset-row="${first.firstId}"]'));await wait(80);
      document.querySelector('#sf-tl-effect-context-menu [data-tl-effect-menu-action="asset-delete"]').click();await wait(100);
      check(!$('sf-dialog').open&&$('sf-status').textContent.includes('仍被动作特效'),
        'referenced SVG cannot be deleted through editor');
      $('sf-tl-effect-library-close').click();await wait(80);
      document.querySelector('[data-tl-effect-clip="${first.secondClipId}"]').click();await wait(90);
      $('sf-tl-effect-remove').click();await wait(320);
      $('sf-save-timeline').click();await wait(600);
      $('sf-tl-effect-library-toggle').click();await wait(100);
      openMenu(document.querySelector('[data-tl-effect-asset-row="${first.secondId}"]'));await wait(80);
      document.querySelector('#sf-tl-effect-context-menu [data-tl-effect-menu-action="asset-delete"]').click();await wait(100);
      check($('sf-dialog').open,'unreferenced SVG deletion asks confirmation');
      $('sf-dialog-form').requestSubmit();await wait(600);
      check($('sf-undo').disabled,'external SVG deletion clears stale undo history');
      $('sf-undo').click();await wait(100);
      const assets=(await window.jiuzhouNative.listPaperdoll2Assets('timeline_effect')).assets;
      const catalog=(await window.jiuzhouNative.loadPaperdoll2()).library.timelineEffectCatalog;
      check(assets.some(a=>a.id==='${first.firstId}')&&!assets.some(a=>a.id==='${first.secondId}')&&
        !catalog.items.some(i=>i.assetId==='${first.secondId}'),
        'undo cannot resurrect deleted SVG catalog entry');
      return {remainingAssets:assets.length,catalogItems:catalog.items.length};
    })()`);
    await assert.rejects(()=>storage.deleteAsset(first.firstId,'timeline_effect'),
      /正在被动作使用/,'storage rejects deletion of a saved action SVG reference');

    assert.equal(errors.length,0,'Electron renderer has no console errors');
    console.log(JSON.stringify({passed:true,screenshot,narrowScreenshot,anchorScreenshot,
      targetPreviewScreenshot,targetPreviewVisual,narrow,anchorVisual,first,reopened,deletion}));
  } catch(error) {
    console.error(error);
    exitCode=1;
  } finally {
    win?.destroy();
    app.exit(exitCode);
  }
});
