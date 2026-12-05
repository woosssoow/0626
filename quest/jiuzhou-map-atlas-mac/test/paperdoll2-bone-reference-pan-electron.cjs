// Run with Electron. Uses an isolated library to verify saved-pose overlays and middle-button panning.
'use strict';

const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('node:fs/promises'),path=require('node:path'),os=require('node:os'),assert=require('node:assert/strict');
const Core=require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage}=require('../paperdoll2-storage');

app.setPath('userData',path.join(os.tmpdir(),'mud-paperdoll2-bone-reference-pan-profile'));
app.on('window-all-closed',()=>{});

app.whenReady().then(async()=>{
  let win,directory;
  try{
    directory=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-bone-reference-pan-'));
    const storage=new Paperdoll2Storage(directory);
    await storage.saveAsset({id:'reference_red_sword',kind:'weapon',name:'参考剑',svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 80"><path fill="#e52727" d="M8 0h4v80H8z"/></svg>'});
    await storage.saveAsset({id:'reference_white_effect',kind:'effect',name:'参考特效',svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path fill="#ffffff" d="M0 0h40v40H0z"/></svg>'});
    const weapon=Core.normalizeAttachment({id:'reference_weapon',assetId:'reference_red_sword',kind:'weapon',binding:{mode:'bone',socketId:'rw'},transform:{x:11,y:-4,rotation:25,scaleX:.7,scaleY:.8},zIndex:1});
    const effect=Core.normalizeAttachment({id:'reference_effect',assetId:'reference_white_effect',kind:'effect',binding:{mode:'free'},transform:{x:-75,y:-40,rotation:-15,scaleX:.65,scaleY:.65},opacity:.4,zIndex:-1});
    const hidden=Core.normalizeAttachment({id:'hidden_reference_effect',assetId:'reference_white_effect',kind:'effect',visible:false});
    const library=Core.defaultLibrary();library.draft.pose.x=-45;
    const snapshot=Core.snapshot({...Core.base,x:80,y:32,yaw:90},{...Core.defaultVisibility(),ll:false},[weapon,effect,hidden]);
    await storage.execute({requestId:'seed-bone-reference-pan',expectedRevision:0,operations:[
      {type:'library.replace',library},
      {type:'pose.save',id:'reference_pose',name:'侧面参考',snapshot},
      {type:'editor.update',patch:{showReference:true,referenceSource:'pose',referencePoseId:'reference_pose'}}
    ]});
    ipcMain.handle('paperdoll2:load',()=>storage.load());
    ipcMain.handle('paperdoll2:execute',(_,body)=>storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list',async(_,kind)=>({assets:await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load',(_,id,kind)=>storage.loadAsset(id,kind));
    ipcMain.handle('paperdoll2:assets:save',(_,body)=>storage.saveAsset(body));
    ipcMain.handle('paperdoll2:assets:rename',(_,body)=>storage.renameAsset(body));
    ipcMain.handle('paperdoll2:assets:delete',(_,id,kind)=>storage.deleteAsset(id,kind));
    for(const name of ['planning:load','planning:save','ai:status','icons:save'])ipcMain.handle(name,()=>name==='planning:load'?{data:''}:{ok:true});
    win=new BrowserWindow({show:false,width:1440,height:1050,webPreferences:{preload:path.join(__dirname,'../preload.js'),contextIsolation:true,nodeIntegration:false}});
    const errors=[];win.webContents.on('console-message',details=>{if(details.level==='error')errors.push(details.message);});
    await win.loadFile(path.join(__dirname,'../assets/jiuzhou-map-atlas.html'));
    const result=await win.webContents.executeJavaScript(`(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms)),check=(value,message)=>{if(!value)throw new Error(message)};
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(600);
      const stage=document.getElementById('sf-stage'),core=window.Paperdoll2Core,original=(await window.jiuzhouNative.loadPaperdoll2()).library;
      const group=stage.querySelector('.sf-reference[data-reference="pose"]');
      check(group?.dataset.referenceId==='reference_pose'&&group.dataset.yaw==='90','saved reference keeps its own pose and facing');
      const drawnWeapon=group.querySelector('[data-weapon="reference_weapon"]'),drawnEffect=group.querySelector('[data-effect="reference_effect"]');
      check(drawnWeapon?.querySelector('svg path')&&drawnEffect?.querySelector('svg path'),'saved reference draws both weapon and effect SVGs');
      check(!group.querySelector('[data-weapon="hidden_reference_effect"]'),'hidden source attachment stays hidden');
      check(!group.querySelector('[data-reference-bone="ll"]'),'source bone visibility is respected');
      check(getComputedStyle(drawnWeapon.querySelector('path')).fill==='rgb(229, 39, 39)'&&getComputedStyle(drawnEffect.querySelector('path')).fill==='rgb(255, 255, 255)','reference keeps each asset color');
      check(drawnEffect.getAttribute('opacity')==='0.4'&&getComputedStyle(group).pointerEvents==='none','effect opacity and noninteractive overlay are preserved');
      check([...group.children].indexOf(drawnEffect)<[...group.children].indexOf(group.querySelector('.sf-reference-head'))&&[...group.children].indexOf(drawnWeapon)>[...group.children].indexOf(group.querySelector('.sf-reference-head')),'source z order surrounds reference body');
      const reference=core.referenceSnapshot(original,original.draft.pose,Number(group.dataset.floorY)),head=group.querySelector('.sf-reference-head'),rig=core.rig(reference.pose),scale=Number(head.getAttribute('r'))/core.bodyProfile.headRadius;
      for(const [node,item] of [[drawnWeapon,reference.attachments[0]],[drawnEffect,reference.attachments[1]]]){
        const world=core.attachmentWorldTransform(reference.pose,item),match=node.getAttribute('transform').match(/^translate\\(([-\\d.]+) ([-\\d.]+)\\)/);
        check(match&&Math.abs(Number(match[1])-(Number(head.getAttribute('cx'))+(world.x-rig.head.x)*scale))<.01&&Math.abs(Number(match[2])-(Number(head.getAttribute('cy'))+(world.y-rig.head.y)*scale))<.01,'reference attachment follows its source pose transform');
      }
      document.getElementById('sf-reference').click();check(!stage.querySelector('.sf-reference'),'toggle hides complete reference');
      document.getElementById('sf-reference').click();check(stage.querySelector('.sf-reference [data-effect="reference_effect"]'),'toggle restores source effect');
      const before=(await window.jiuzhouNative.loadPaperdoll2()).library,headCurrent=()=>stage.querySelector('.sf-head');
      const originalHead={x:Number(headCurrent().getAttribute('cx')),y:Number(headCurrent().getAttribute('cy'))},rect=stage.getBoundingClientRect();
      const start={x:rect.left+originalHead.x,y:rect.top+originalHead.y};
      const pointer=(target,type,x,y)=>target.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,pointerId:71,pointerType:'mouse',button:1,buttons:type==='pointerup'||type==='pointercancel'?0:4,clientX:x,clientY:y}));
      const down=pointer(headCurrent(),'pointerdown',start.x,start.y);check(down===false,'middle pointerdown is handled by canvas');
      pointer(stage,'pointermove',start.x+64,start.y-32);
      const movedHead={x:Number(headCurrent().getAttribute('cx')),y:Number(headCurrent().getAttribute('cy'))};
      check(Math.abs(movedHead.x-originalHead.x-64)<.01&&Math.abs(movedHead.y-originalHead.y+32)<.01,'middle drag pans viewport by pointer distance');
      check(stage.classList.contains('sf-stage-panning'),'pan cursor is active during drag');
      pointer(stage,'pointerup',start.x+64,start.y-32);check(!stage.classList.contains('sf-stage-panning'),'pan cursor clears on release');
      await wait(600);
      const after=(await window.jiuzhouNative.loadPaperdoll2()).library;
      check(JSON.stringify(after.draft)===JSON.stringify(before.draft)&&JSON.stringify(after.nodes)===JSON.stringify(before.nodes)&&JSON.stringify(after.timeline)===JSON.stringify(before.timeline),'middle drag leaves pose and action data unchanged');
      check(Math.abs(after.editor.zoomOffsetX-before.editor.zoomOffsetX-64/rect.width)<.001&&Math.abs(after.editor.zoomOffsetY-before.editor.zoomOffsetY+32/rect.height)<.001,'canvas pan persists viewport offsets');
      const cancelStart={x:rect.left+movedHead.x,y:rect.top+movedHead.y};
      pointer(headCurrent(),'pointerdown',cancelStart.x,cancelStart.y);pointer(stage,'pointermove',cancelStart.x-30,cancelStart.y+20);pointer(stage,'pointercancel',cancelStart.x-30,cancelStart.y+20);
      const cancelledHead={x:Number(headCurrent().getAttribute('cx')),y:Number(headCurrent().getAttribute('cy'))};
      check(Math.abs(cancelledHead.x-movedHead.x)<.01&&Math.abs(cancelledHead.y-movedHead.y)<.01,'cancelled pan restores viewport');
      return {referenceAttachments:2,panOffsetX:after.editor.zoomOffsetX,panOffsetY:after.editor.zoomOffsetY};
    })()`);
    assert.equal(result.referenceAttachments,2);
    assert.deepEqual(errors,[]);
    console.log('paperdoll2 bone reference and middle-pan electron checks passed',result);
  }catch(error){console.error(error);process.exitCode=1;}
  finally{if(win&&!win.isDestroyed())win.destroy();if(directory)await fs.rm(directory,{recursive:true,force:true});app.quit();}
});
