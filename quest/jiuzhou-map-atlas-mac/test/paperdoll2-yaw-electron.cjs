// Focused renderer regression for side-view node dragging.
const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('fs/promises'),path=require('path'),os=require('os'),assert=require('assert/strict');
const {Paperdoll2Storage}=require('../paperdoll2-storage');
const Core=require('../assets/paperdoll2/paperdoll2-core');
app.setPath('userData',path.join(os.tmpdir(),'mud-paperdoll2-yaw-profile'));
app.whenReady().then(async()=>{
  const directory=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-yaw-')),storage=new Paperdoll2Storage(directory);
  ipcMain.handle('paperdoll2:load',()=>storage.load());
  ipcMain.handle('paperdoll2:execute',(_,body)=>storage.execute(body));
  ipcMain.handle('paperdoll2:assets:list',async()=>({assets:await storage.listAssets()}));
  ipcMain.handle('paperdoll2:assets:load',(_,id)=>storage.loadAsset(id));
  ipcMain.handle('paperdoll2:assets:save',(_,payload)=>storage.saveAsset(payload));
  ipcMain.handle('paperdoll2:assets:delete',(_,id)=>storage.deleteAsset(id));
  for(const name of ['planning:load','planning:save','ai:status','icons:save'])ipcMain.handle(name,()=>name==='planning:load'?{data:''}:{ok:true});
  const win=new BrowserWindow({width:1440,height:1050,show:false,webPreferences:{preload:path.join(__dirname,'../preload.js'),contextIsolation:true,nodeIntegration:false}});
  try {
    await win.loadFile(path.join(__dirname,'../assets/jiuzhou-map-atlas.html'));
    const result=await win.webContents.executeJavaScript(`(async()=>{
      const $=id=>document.getElementById(id),wait=ms=>new Promise(r=>setTimeout(r,ms));
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(500);
      const input=(id,value,type='change')=>{$(id).value=value;$(id).dispatchEvent(new Event(type,{bubbles:true}));};
      input('sf-facing',90,'input');input('sf-facing',90);await wait(650);
      const svg=$('sf-stage'),handle=svg.querySelector('.sf-joint[data-id="rw"]'),rect=handle.getBoundingClientRect(),before=await window.jiuzhouNative.loadPaperdoll2(),beforePose=before.library.draft.pose,beforeRig=window.Paperdoll2Core.rig(beforePose),x=rect.x+rect.width/2,y=rect.y+rect.height/2;
      svg.setPointerCapture=()=>{};svg.releasePointerCapture=()=>{};
      const event=(type,target,cx,cy)=>target.dispatchEvent(new PointerEvent(type,{bubbles:true,cancelable:true,clientX:cx,clientY:cy,pointerId:7,pointerType:'mouse',buttons:type==='pointerup'?0:1}));
      event('pointerdown',handle,x,y);event('pointermove',svg,x+10,y);event('pointerup',svg,x+10,y);await wait(700);
      const after=await window.jiuzhouNative.loadPaperdoll2(),afterRig=window.Paperdoll2Core.rig(after.library.draft.pose);return {before:beforeRig.rw,after:afterRig.rw,pose:after.library.draft.pose};
    })()`);
    assert.ok(Math.abs(result.after.z-result.before.z)<1e-6,'side-view wrist drag keeps hidden depth');
    assert.ok(result.after.x>result.before.x+1,'side-view wrist drag follows horizontal pointer movement');
    assert.ok(Math.abs(result.after.y-result.before.y)<0.01,'horizontal side-view wrist drag does not introduce vertical drift');
    assert.equal(result.pose.ruLen,Core.base.ruLen,'side-view drag keeps upper-arm length');
    assert.equal(result.pose.rlLen,Core.base.rlLen,'side-view drag keeps lower-arm length');
    console.log('paperdoll2 side-view drag: ok');
  } finally { await win.destroy(); await app.quit(); }
}).catch(error=>{console.error(error);app.quit();process.exitCode=1;});
