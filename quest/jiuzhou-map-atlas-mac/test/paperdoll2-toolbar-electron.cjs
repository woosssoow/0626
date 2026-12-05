// Run with Electron. Covers the real paperdoll PRO toolbar and action library.
const {app,BrowserWindow,ipcMain}=require('electron');
const fs=require('fs/promises'),path=require('path'),os=require('os'),assert=require('assert/strict');
const {Paperdoll2Storage}=require('../paperdoll2-storage');

app.setPath('userData',path.join(os.tmpdir(),'mud-paperdoll2-toolbar-electron-profile'));
app.whenReady().then(async()=>{
  let win,directory;
  try{
    directory=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-toolbar-ui-'));
    const storage=new Paperdoll2Storage(directory);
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
      const visible=id=>Boolean($(id)?.getClientRects().length),click=id=>{check($(id),'missing '+id);$(id).click();};
      const stored=async()=>{await wait(550);return (await window.jiuzhouNative.loadPaperdoll2()).library;};
      const setDuration=value=>{const input=$('sf-duration');input.blur();input.focus();input.value=String(value);input.dispatchEvent(new Event('change',{bubbles:true}));};
      const submitName=value=>{const input=document.querySelector('#sf-dialog-body input[name="name"]');check(input,'name dialog input');input.value=value;const category=document.querySelector('#sf-dialog-body select[name="category"]');if(category)category.value='active';$('sf-dialog-form').requestSubmit();};
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(500);
      const toolbar=document.querySelector('#paperdoll2-root .sf-toolbar');
      for(const id of ['sf-save','sf-save-as','sf-new','sf-save-timeline','sf-save-timeline-as','sf-new-timeline','sf-rename-timeline','sf-undo','sf-redo'])check(toolbar.contains($(id)),id+' belongs in the top toolbar');
      check(!document.querySelector('#sf-timeline-view #sf-save-timeline, #sf-timeline-view #sf-new-timeline'),'duplicate action buttons removed from the lower timeline toolbar');
      for(const id of ['sf-undo','sf-redo']){const button=$(id);check(button.querySelector('svg'),id+' has an icon');check(button.textContent.trim()==='',id+' has no visible text');check(button.getAttribute('aria-label'),id+' keeps an accessible label');}
      for(const id of ['sf-save','sf-save-as','sf-new'])check(visible(id),id+' visible in skeleton mode');
      for(const id of ['sf-save-timeline','sf-save-timeline-as','sf-new-timeline','sf-rename-timeline'])check(!visible(id),id+' hidden in skeleton mode');
      click('sf-view-timeline');await wait(100);
      for(const id of ['sf-save','sf-save-as','sf-new'])check(!visible(id),id+' hidden in timeline mode');
      for(const id of ['sf-save-timeline','sf-save-timeline-as','sf-new-timeline','sf-rename-timeline'])check(visible(id),id+' visible in timeline mode');
      check($('sf-action-picker-toggle').closest('.sf-clip-name-field').nextElementSibling?.contains($('sf-action-category'))&&$('sf-action-category').closest('.sf-action-category-field').nextElementSibling===$('sf-rename-current-action')&&visible('sf-rename-current-action')&&$('sf-rename-current-action').textContent.includes('修改动作名'),'category and rename controls follow the action picker');
      const initial=await stored(),initialId=initial.activeTimelineId,initialAction=initial.timelineActions.find(item=>item.id===initialId);
      check(initialAction,'default action is selected');
      click('sf-rename-current-action');check($('sf-dialog').open&&/(改名|重命名)/.test($('sf-dialog-title').textContent),'rename beside action selector opens a dialog');submitName('测试挥剑');
      let library=await stored();check(library.activeTimelineId===initialId&&library.timeline.name==='测试挥剑'&&library.timelineActions.find(item=>item.id===initialId)?.name==='测试挥剑','rename updates the active action without creating another');
      click('sf-save-timeline-as');check($('sf-dialog').open,'save as opens a name dialog');submitName('测试挥剑副本');
      library=await stored();const copyId=library.activeTimelineId;
      check(copyId!==initialId&&library.timelineActions.length===initial.timelineActions.length+1,'save as creates and selects an independent action');
      check(library.timelineActions.find(item=>item.id===initialId)?.name==='测试挥剑','save as preserves the source action');
      check(library.timelineActions.find(item=>item.id===copyId)?.name==='测试挥剑副本'&&library.timeline.name==='测试挥剑副本','copy uses the entered name');
      setDuration(1800);click('sf-save-timeline');library=await stored();
      check(library.timeline.duration===1800&&library.timelineActions.find(item=>item.id===copyId)?.timeline.duration===1800,'toolbar save updates the selected action');
      setDuration(1900);const shortcut=new KeyboardEvent('keydown',{key:'s',metaKey:true,bubbles:true,cancelable:true});document.body.dispatchEvent(shortcut);
      check(shortcut.defaultPrevented,'Command+S is handled in timeline mode');library=await stored();
      check(library.timelineActions.find(item=>item.id===copyId)?.timeline.duration===1900,'Command+S saves the action in timeline mode');
      check(library.nodes.length===initial.nodes.length,'timeline shortcut does not save a pose');
      setDuration(2000);$('sf-duration').blur();await wait(80);click('sf-undo');check(Number($('sf-duration').value)===1900,'undo works in timeline mode: '+$('sf-duration').value);
      click('sf-redo');check(Number($('sf-duration').value)===2000,'redo works in timeline mode');
      click('sf-new-timeline');check($('sf-dialog').open&&$('sf-dialog-title').textContent.includes('未保存'),'new action warns about unsaved changes');
      $('sf-dialog-buttons').querySelector('[data-result="cancel"]').click();await wait(60);check(!$('sf-dialog').open,'cancel keeps the editor open');
      library=await stored();check(library.timelineActions.length===initial.timelineActions.length+1,'cancel does not create an action');
      click('sf-new-timeline');$('sf-dialog-buttons').querySelector('[data-result="discard"]').click();await wait(80);check($('sf-dialog-title').textContent==='确认新建动作','discard opens the new action form');submitName('新动作测试');library=await stored();
      check(library.timelineActions.length===initial.timelineActions.length+2&&library.activeTimelineId!==copyId,'confirmed new action creates and selects a new entry');
      click('sf-view-skeleton');await wait(70);check(visible('sf-save')&&!visible('sf-save-timeline'),'switching back restores pose toolbar');
      return {actions:library.timelineActions.length,renamed:library.timelineActions.some(item=>item.name==='测试挥剑'),copied:library.timelineActions.some(item=>item.name==='测试挥剑副本')};
    })()`);
    assert.equal(result.actions,3);assert.equal(result.renamed,true);assert.equal(result.copied,true);assert.deepEqual(errors,[]);
    console.log(JSON.stringify({passed:true,result}));
    await fs.rm(directory,{recursive:true,force:true});win.destroy();app.exit(0);
  }catch(error){console.error(error);if(win)await fs.writeFile('/tmp/mud-paperdoll2-toolbar-failure.png',(await win.webContents.capturePage()).toPNG()).catch(()=>{});if(directory)await fs.rm(directory,{recursive:true,force:true}).catch(()=>{});app.exit(1);}
});
