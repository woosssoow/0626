// Run with Electron. A socket choice should point to the bone and flash three times.
const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('fs/promises'),path=require('path'),os=require('os'),assert=require('assert/strict');
const {Paperdoll2Storage}=require('../paperdoll2-storage');
const Core=require('../assets/paperdoll2/paperdoll2-core');

function pixels(image,viewport){
  const png=image.toPNG(),width=png.readUInt32BE(16),height=png.readUInt32BE(20),bitmap=image.toBitmap();
  assert.equal(bitmap.length,width*height*4,'screenshot bitmap covers every PNG pixel');
  return (x,y)=>{
    const column=Math.max(0,Math.min(width-1,Math.round(x*width/viewport.width)));
    const row=Math.max(0,Math.min(height-1,Math.round(y*height/viewport.height)));
    const offset=(row*width+column)*4;
    return [bitmap[offset],bitmap[offset+1],bitmap[offset+2],bitmap[offset+3]];
  };
}
function redScore(pixel){return Math.max(pixel[0],pixel[2])-pixel[1];} // NativeImage bitmap channel order is platform-dependent.
function flashRedScore(pixelAt,center){
  let brightest=0;
  for(let y=-20;y<=20;y+=2)for(let x=-20;x<=20;x+=2){
    if(x*x+y*y>400)continue;
    brightest=Math.max(brightest,redScore(pixelAt(center.x+x,center.y+y)));
  }
  return brightest;
}
function assertStageVisible(pixelAt,stage){
  for(const [x,y] of [[.16,.43],[.83,.43],[.16,.67],[.83,.67]]){
    const color=pixelAt(stage.left+stage.width*x,stage.top+stage.height*y);
    assert.ok(Math.min(...color.slice(0,3))>210,`preview has no dark overlay at (${x}, ${y}): ${color}`);
  }
}

app.setPath('userData',path.join(os.tmpdir(),'mud-paperdoll2-socket-flash-profile'));
app.whenReady().then(async()=>{
  let win,directory;
  try{
    directory=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-socket-flash-'));
    const storage=new Paperdoll2Storage(directory);
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/></svg>';
    await storage.saveAsset({id:'flash_weapon_asset',kind:'weapon',name:'测试武器',svg});
    await storage.saveAsset({id:'flash_effect_asset',kind:'effect',name:'测试特效',svg});
    const library=Core.defaultLibrary();
    library.draft.attachments=[
      Core.normalizeAttachment({id:'flash_weapon',kind:'weapon',assetId:'flash_weapon_asset',name:'测试武器',binding:{mode:'free'},zIndex:20}),
      Core.normalizeAttachment({id:'flash_effect',kind:'effect',assetId:'flash_effect_asset',name:'测试特效',binding:{mode:'free'},zIndex:25})
    ];
    await storage.execute({requestId:'seed-socket-flash',expectedRevision:0,operations:[{type:'library.replace',library}]});
    ipcMain.handle('paperdoll2:load',()=>storage.load());
    ipcMain.handle('paperdoll2:execute',(_,body)=>storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list',async(_,kind)=>({assets:await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load',(_,id,kind)=>storage.loadAsset(id,kind));
    ipcMain.handle('paperdoll2:assets:save',(_,payload)=>storage.saveAsset(payload));
    ipcMain.handle('paperdoll2:assets:rename',(_,payload)=>storage.renameAsset(payload));
    ipcMain.handle('paperdoll2:assets:delete',(_,id,kind)=>storage.deleteAsset(id,kind));
    for(const name of ['planning:load','planning:save','ai:status','icons:save'])
      ipcMain.handle(name,()=>name==='planning:load'?{data:''}:{ok:true});
    win=new BrowserWindow({width:1440,height:1050,show:false,webPreferences:{preload:path.join(__dirname,'../preload.js'),contextIsolation:true,nodeIntegration:false}});
    const errors=[];win.webContents.on('console-message',details=>{if(details.level==='error')errors.push(details.message);});
    await win.loadFile(path.join(__dirname,'../assets/jiuzhou-map-atlas.html'));
    const resultPromise=win.webContents.executeJavaScript(`(async()=>{
      const $=id=>document.getElementById(id),wait=ms=>new Promise(resolve=>setTimeout(resolve,ms)),check=(value,message)=>{if(!value)throw new Error(message)};
      const change=(id,value)=>{$(id).value=value;$(id).dispatchEvent(new Event('change',{bubbles:true}));};
      const active=()=>document.querySelector('#sf-socket-flash [data-socket-flash]');
      const inspect=(socketId,boneId)=>{
        const ring=active();check(ring?.dataset.socketId===socketId,'flash points at '+socketId);
        const animation=getComputedStyle(ring),stroke=animation.stroke,channels=stroke.match(/\\d+(?:\\.\\d+)?/g)?.map(Number)||[];
        check(animation.animationIterationCount==='3'&&animation.animationDuration!=='0s','socket flashes exactly three times');
        check(channels.length>=3&&channels[0]>channels[1]*1.4&&channels[0]>channels[2]*1.4,'socket ring is red');
        const point=boneId==='head'?$('sf-stage').querySelector('.sf-head'):$('sf-stage').querySelector('[data-render-bone="'+boneId+'"]');
        check(point,'rendered target exists for '+socketId);
        const target=boneId==='head'?{x:Number(point.getAttribute('cx')),y:Number(point.getAttribute('cy'))}:point.getPointAtLength(point.getTotalLength());
        const actual={x:Number(ring.getAttribute('cx')),y:Number(ring.getAttribute('cy'))};
        const actualScreen=new DOMPoint(actual.x,actual.y).matrixTransform(ring.getScreenCTM());
        const targetScreen=new DOMPoint(target.x,target.y).matrixTransform(point.getScreenCTM());
        check(Math.hypot(actualScreen.x-targetScreen.x,actualScreen.y-targetScreen.y)<2,'red ring is visually centered on '+socketId);
        return {socketId,actual,stroke,iterations:animation.animationIterationCount};
      };
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(500);
      document.querySelector('#sf-weapons [data-weapon-select="flash_weapon"]').click();
      change('sf-weapon-binding','bone');
      const weaponInitial=inspect('head','head');
      change('sf-weapon-socket','rw');
      const weaponSelected=inspect('rw','rl');
      window.__socketFlashScreenshotReady=true;
      await wait(1300);check(!active(),'weapon flash finishes and removes its overlay');
      document.querySelector('#sf-effects [data-effect-select="flash_effect"]').click();
      change('sf-effect-binding','bone');
      const effectInitial=inspect('head','head');
      change('sf-effect-socket','la');
      const effectSelected=inspect('la','ls');
      await wait(1300);check(!active(),'effect flash finishes and removes its overlay');
      const saved=await window.jiuzhouNative.loadPaperdoll2(),weapon=saved.library.draft.attachments.find(item=>item.id==='flash_weapon'),effect=saved.library.draft.attachments.find(item=>item.id==='flash_effect');
      check(weapon.binding.mode==='bone'&&weapon.binding.socketId==='rw'&&effect.binding.mode==='bone'&&effect.binding.socketId==='la','binding IDs persist without visual-only flash data');
      check(!('socketFlash' in saved.library)&&!('socketFlash' in saved.library.draft),'flash state is not stored');
      const revision=saved.revision;await wait(180);
      check((await window.jiuzhouNative.loadPaperdoll2()).revision===revision,'animation itself does not save extra revisions');
      return {weaponInitial,weaponSelected,effectInitial,effectSelected,revision};
    })()`);
    let ready=false;
    for(let attempt=0;attempt<50;attempt++){
      ready=await win.webContents.executeJavaScript('window.__socketFlashScreenshotReady===true');
      if(ready)break;
      await new Promise(resolve=>setTimeout(resolve,50));
    }
    assert.ok(ready,'weapon socket flash became visible for screenshot');
    const geometry=await win.webContents.executeJavaScript(`(()=>{
      const stage=document.getElementById('sf-stage').getBoundingClientRect();
      const ring=document.querySelector('#sf-socket-flash [data-socket-flash]');
      if(!ring||ring.dataset.socketId!=='rw')throw new Error('right-wrist ring available for pixel test');
      const center=new DOMPoint(Number(ring.getAttribute('cx')),Number(ring.getAttribute('cy'))).matrixTransform(ring.getScreenCTM());
      return {viewport:{width:innerWidth,height:innerHeight},stage:{left:stage.left,top:stage.top,width:stage.width,height:stage.height},center:{x:center.x,y:center.y}};
    })()`);
    await new Promise(resolve=>setTimeout(resolve,145));
    const first=await win.webContents.capturePage();
    await new Promise(resolve=>setTimeout(resolve,65));
    const second=await win.webContents.capturePage();
    const firstPixels=pixels(first,geometry.viewport),secondPixels=pixels(second,geometry.viewport);
    assertStageVisible(firstPixels,geometry.stage);
    assertStageVisible(secondPixels,geometry.stage);
    const firstRed=flashRedScore(firstPixels,geometry.center),secondRed=flashRedScore(secondPixels,geometry.center);
    const peak=Math.max(firstRed,secondRed);
    assert.ok(peak>=90,`socket visibly flashes bright red: sampled scores ${firstRed}, ${secondRed}`);
    const screenshot='/tmp/mud-paperdoll2-socket-flash.png';
    await fs.writeFile(screenshot,(firstRed>=secondRed?first:second).toPNG());
    const result=await resultPromise;
    const restored=await win.webContents.capturePage(),restoredPixels=pixels(restored,geometry.viewport);
    assertStageVisible(restoredPixels,geometry.stage);
    const recovered=flashRedScore(restoredPixels,geometry.center);
    assert.ok(recovered<60&&peak-recovered>=80,`socket glow recovers after blinking: peak ${peak}, restored ${recovered}`);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({passed:true,result,pixels:{peak,recovered},screenshot}));
    await fs.rm(directory,{recursive:true,force:true});win.destroy();app.exit(0);
  }catch(error){console.error(error);if(win)await fs.writeFile('/tmp/mud-paperdoll2-socket-flash-failure.png',(await win.webContents.capturePage()).toPNG()).catch(()=>{});if(directory)await fs.rm(directory,{recursive:true,force:true}).catch(()=>{});app.exit(1);}
});
