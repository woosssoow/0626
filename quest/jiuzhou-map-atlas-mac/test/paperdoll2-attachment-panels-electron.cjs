// Run with Electron. Checks the weapon/effect inspector order, folding and Chinese socket labels.
const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('fs/promises'),path=require('path'),os=require('os'),assert=require('assert/strict');
const {Paperdoll2Storage}=require('../paperdoll2-storage');
const Core=require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData',path.join(os.tmpdir(),'mud-paperdoll2-attachment-panels-profile'));
app.whenReady().then(async()=>{
  let win,directory;
  try{
    directory=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-attachment-panels-'));
    const storage=new Paperdoll2Storage(directory);
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/></svg>';
    await storage.saveAsset({id:'panel_weapon_asset',kind:'weapon',name:'测试武器',svg});
    await storage.saveAsset({id:'panel_effect_asset',kind:'effect',name:'测试特效',svg});
    const library=Core.defaultLibrary();
    library.draft.attachments=[
      Core.normalizeAttachment({id:'panel_weapon',kind:'weapon',assetId:'panel_weapon_asset',name:'测试武器',binding:{mode:'free'},zIndex:20}),
      Core.normalizeAttachment({id:'panel_effect',kind:'effect',assetId:'panel_effect_asset',name:'测试特效',binding:{mode:'free'},zIndex:25})
    ];
    await storage.execute({requestId:'seed-attachment-panels',expectedRevision:0,operations:[{type:'library.replace',library}]});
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
    const result=await win.webContents.executeJavaScript(`(async()=>{
      const $=id=>document.getElementById(id),wait=ms=>new Promise(resolve=>setTimeout(resolve,ms)),check=(value,message)=>{if(!value)throw new Error(message)};
      const change=(id,value)=>{$(id).value=value;$(id).dispatchEvent(new Event('change',{bubbles:true}));};
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(500);
      const inspector=document.querySelector('.sf-inspector'),weaponTitle=inspector.querySelector('.sf-weapon-title'),effectTitle=inspector.querySelector('.sf-effect-title');
      check(weaponTitle&&effectTitle&&!!(weaponTitle.compareDocumentPosition(effectTitle)&Node.DOCUMENT_POSITION_FOLLOWING),'weapon layer appears above effect layer');
      const weaponToggle=$('sf-weapon-collapse'),effectToggle=$('sf-effect-collapse'),weaponBody=$('sf-weapon-body'),effectBody=$('sf-effect-body');
      check(weaponToggle&&effectToggle&&weaponBody&&effectBody,'both layers have fold controls and bodies');
      check(!weaponBody.hidden&&!effectBody.hidden&&weaponToggle.getAttribute('aria-expanded')==='true'&&effectToggle.getAttribute('aria-expanded')==='true','both layers start expanded');
      check(document.querySelectorAll('#sf-weapons [data-weapon-select]').length===1&&document.querySelectorAll('#sf-effects [data-effect-select]').length===1,'both layer instance lists are visible');
      weaponToggle.click();check(weaponBody.hidden&&weaponToggle.getAttribute('aria-expanded')==='false'&&!effectBody.hidden,'weapon folds without folding effect');
      check(!$('sf-weapon-eye').hidden,'weapon visibility control remains in the title');
      effectToggle.click();check(effectBody.hidden&&effectToggle.getAttribute('aria-expanded')==='false','effect folds independently');
      weaponToggle.click();effectToggle.click();check(!weaponBody.hidden&&!effectBody.hidden,'both layers reopen');
      const expected=${JSON.stringify(Core.attachmentSocketIds)};
      for(const id of ['sf-weapon-socket','sf-effect-socket']){
        const options=[...$(id).options];
        check(JSON.stringify(options.map(option=>option.value))===JSON.stringify(expected),id+' preserves every internal socket ID');
        check(options.every(option=>/[\u4e00-\u9fff]/.test(option.textContent)&&!/[A-Za-z]/.test(option.textContent)),id+' shows Chinese for every socket');
      }
      document.querySelector('#sf-weapons [data-weapon-select="panel_weapon"]').click();
      change('sf-weapon-binding','bone');change('sf-weapon-socket','rw');
      check(!$('sf-weapon-socket-field').hidden&&$('sf-weapon-socket').selectedOptions[0].textContent.includes('右'),'weapon socket selection displays Chinese');
      check(!/\brw\b/.test(document.querySelector('#sf-weapons [data-weapon-select="panel_weapon"] small').textContent),'weapon row displays a translated socket name');
      check(!/\brw\b/.test($('sf-weapon-hint').textContent),'weapon hint displays a translated socket name');
      document.querySelector('#sf-effects [data-effect-select="panel_effect"]').click();
      change('sf-effect-binding','bone');change('sf-effect-socket','la');
      check(!$('sf-effect-socket-field').hidden&&$('sf-effect-socket').selectedOptions[0].textContent.includes('左'),'effect socket selection displays Chinese');
      check(!/\bla\b/.test(document.querySelector('#sf-effects [data-effect-select="panel_effect"] small').textContent),'effect row displays a translated socket name');
      await wait(700);
      const saved=await window.jiuzhouNative.loadPaperdoll2(),weapon=saved.library.draft.attachments.find(item=>item.id==='panel_weapon'),effect=saved.library.draft.attachments.find(item=>item.id==='panel_effect');
      check(weapon.binding.mode==='bone'&&weapon.binding.socketId==='rw'&&effect.binding.mode==='bone'&&effect.binding.socketId==='la','Chinese choices preserve original binding IDs in storage');
      return {order:['weapon','effect'],socketCount:expected.length,weaponSocket:weapon.binding.socketId,effectSocket:effect.binding.socketId};
    })()`);
    assert.deepEqual(errors,[]);
    await win.webContents.executeJavaScript(`document.querySelector('.sf-inspector').scrollTop=0`);
    const expandedScreenshot='/tmp/mud-paperdoll2-attachment-panels-expanded.png';
    await fs.writeFile(expandedScreenshot,(await win.webContents.capturePage()).toPNG());
    await win.webContents.executeJavaScript(`document.getElementById('sf-weapon-collapse').click()`);
    const collapsedScreenshot='/tmp/mud-paperdoll2-attachment-panels-collapsed.png';
    await fs.writeFile(collapsedScreenshot,(await win.webContents.capturePage()).toPNG());
    console.log(JSON.stringify({passed:true,result,expandedScreenshot,collapsedScreenshot}));
    await fs.rm(directory,{recursive:true,force:true});win.destroy();app.exit(0);
  }catch(error){console.error(error);if(win)await fs.writeFile('/tmp/mud-paperdoll2-attachment-panels-failure.png',(await win.webContents.capturePage()).toPNG()).catch(()=>{});if(directory)await fs.rm(directory,{recursive:true,force:true}).catch(()=>{});app.exit(1);}
});
