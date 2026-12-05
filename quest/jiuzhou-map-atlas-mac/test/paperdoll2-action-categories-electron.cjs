// Run with Electron. Verifies action categories through the real editor and an isolated disk library.
const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-action-categories-electron-profile'));
app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-action-categories-ui-'));
    const library = Core.defaultLibrary();
    const attack = Core.defaultTimeline(); attack.name = '剑_攻击';
    const idle = Core.defaultTimeline(); idle.name = '剑_待机';
    const oldReaction = Core.defaultTimeline(); oldReaction.name = '旧_受动';
    library.timeline = attack;
    library.activeTimelineId = 'legacy_attack';
    // Neither a Chinese name nor an action group is a system category.
    library.timelineActions = [
      {id:'legacy_attack', name:attack.name, parentId:null, timeline:Core.copy(attack)},
      {id:'legacy_idle', name:idle.name, parentId:null, timeline:Core.copy(idle)},
      {id:'legacy_reaction', name:oldReaction.name, category:'reaction', parentId:null, timeline:Core.copy(oldReaction)}
    ];
    await fs.writeFile(path.join(directory, 'paperdoll2-library.json'), JSON.stringify({schemaVersion:1,revision:3,library,requests:[],audit:[]}));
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
    const initial = await win.webContents.executeJavaScript(`(async()=>{
      const $=id=>document.getElementById(id),wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const check=(condition,message)=>{if(!condition)throw new Error(message)};
      const stored=async()=>{await wait(550);return (await window.jiuzhouNative.loadPaperdoll2()).library;};
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(500);$('sf-view-timeline').click();await wait(120);
      const legacy=await stored();
      check(legacy.timelineActions.length===3&&legacy.timelineActions.filter(action=>action.category===null).length===2&&legacy.timelineActions.find(action=>action.id==='legacy_reaction')?.category==='reaction','old actions retain their exact stored categories despite their names');
      const category=$('sf-action-category');
      check(category&&category.value==='','legacy action selector shows required pending classification');
      check(['active','hit','dodge','parry','downed','dead','controlled','stance'].every(value=>[...category.options].some(option=>option.value===value))&&![...category.options].some(option=>option.value==='reaction'),'all eight system categories are selectable');
      const oldRow=document.querySelector('[data-action-row="legacy_attack"]');
      check(oldRow?.dataset.category==='unclassified','old action is visibly pending classification');
      $('sf-save-timeline').click();await wait(80);
      check((await window.jiuzhouNative.loadPaperdoll2()).library.timelineActions.find(action=>action.id==='legacy_attack').category===null,'saving old action cannot silently guess category');
      category.value='hit';category.dispatchEvent(new Event('change',{bubbles:true}));
      const classified=await stored();
      check(classified.timelineActions.find(action=>action.id==='legacy_attack').category==='hit','editing category persists by stable action ID');
      check(classified.timelineActions.find(action=>action.id==='legacy_idle').category===null,'other legacy action remains unclassified');
      check(document.querySelector('[data-action-row="legacy_attack"]')?.dataset.category==='hit','tree updates action category');
      $('sf-rename-timeline').click();
      check($('sf-dialog').open&&$('sf-dialog-title').textContent==='重命名动作','rename dialog opens');
      document.querySelector('#sf-dialog-body input[name="name"]').value='剑_待机改名';$('sf-dialog-form').requestSubmit();
      const renamed=await stored();
      check(renamed.timelineActions.find(action=>action.id==='legacy_attack')?.category==='hit','renaming does not infer a category from the name');
      $('sf-new-timeline').click();
      check($('sf-dialog').open&&$('sf-dialog-title').textContent==='确认新建动作','new action category dialog opens');
      const newCategory=document.querySelector('#sf-dialog-body select[name="category"]');
      check(newCategory?.required&&newCategory.value==='','new action requires an explicit category');
      $('sf-dialog-form').requestSubmit();await wait(30);
      check($('sf-dialog').open,'new action cannot be submitted without category');
      const newName=document.querySelector('#sf-dialog-body input[name="name"]');
      if(newName)newName.value='长剑准备';
      newCategory.value='stance';newCategory.dispatchEvent(new Event('change',{bubbles:true}));
      $('sf-dialog-form').requestSubmit();
      const created=await stored(),newAction=created.timelineActions.find(action=>action.id===created.activeTimelineId);
      check(newAction&&newAction.category==='stance'&&newAction.timeline.playback.loop==='loop','new stance action persists with looping playback');
      check($('sf-action-category').value==='stance','current editor reflects new stance category');
      $('sf-save-timeline-as').click();
      check($('sf-dialog').open&&$('sf-dialog-title').textContent==='另存为新动作','save-as dialog opens');
      const copyCategory=document.querySelector('#sf-dialog-body select[name="category"]');
      check(copyCategory?.required&&copyCategory.value==='stance','save-as preselects source category');
      copyCategory.value='active';copyCategory.dispatchEvent(new Event('change',{bubbles:true}));
      document.querySelector('#sf-dialog-body input[name="name"]').value='连斩';$('sf-dialog-form').requestSubmit();
      const copied=await stored(),copy=copied.timelineActions.find(action=>action.id===copied.activeTimelineId);
      check(copy&&copy.name==='连斩'&&copy.category==='active'&&copy.timeline.playback.loop==='loop','save-as changes category without silently changing copied playback');
      check(copied.timelineActions.find(action=>action.id===newAction.id)?.category==='stance','save-as leaves source category intact');
      $('sf-action-category').value='dodge';$('sf-action-category').dispatchEvent(new Event('change',{bubbles:true}));
      const recategorized=await stored();
      check(recategorized.timelineActions.find(action=>action.id===copy.id)?.category==='dodge'&&recategorized.timelineActions.find(action=>action.id===copy.id)?.timeline.playback.loop==='loop','recategorizing preserves explicit playback settings');
      for(const nextCategory of ['downed','dead','controlled']){
        $('sf-action-category').value=nextCategory;
        $('sf-action-category').dispatchEvent(new Event('change',{bubbles:true}));
        const updated=await stored();
        check(updated.timelineActions.find(action=>action.id===copy.id)?.category===nextCategory,
          'the '+nextCategory+' category persists on the same action ID');
        check(document.querySelector('[data-action-row="'+copy.id+'"]')?.dataset.category===nextCategory,
          'the action picker reflects '+nextCategory);
      }
      $('sf-action-category').value='dodge';$('sf-action-category').dispatchEvent(new Event('change',{bubbles:true}));
      await stored();
      $('sf-action-picker-toggle').click();
      const tree=$('sf-action-tree');
      check(['主动动作','受击动作','闪避动作','招架动作','被击倒动作','已死亡动作','被控制动作','持续姿态','旧受动动作·待细分'].every(label=>tree.textContent.includes(label)),'picker exposes eight system sections and the legacy reaction section');
      check(document.querySelector('[data-action-row="'+copy.id+'"]')?.dataset.category==='dodge','tree reflects changed category');
      const search=$('sf-action-search');search.value='连斩';search.dispatchEvent(new Event('input',{bubbles:true}));
      check(document.querySelector('[data-action-select="'+copy.id+'"]'),'name search still finds action after category change');
      search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));
      $('sf-new-timeline').click();
      check($('sf-dialog').open&&$('sf-dialog-title').textContent==='确认新建动作','active action creation opens category dialog');
      document.querySelector('#sf-dialog-body input[name="name"]').value='普通攻击测试';
      document.querySelector('#sf-dialog-body select[name="category"]').value='active';
      $('sf-dialog-form').requestSubmit();
      const activeCreated=await stored(),activeAction=activeCreated.timelineActions.find(action=>action.id===activeCreated.activeTimelineId);
      check(activeAction?.category==='active'&&activeAction.timeline.playback.loop==='none','new active action defaults to one-shot playback');
      if($('sf-action-picker').hidden)$('sf-action-picker-toggle').click();
      document.querySelector('[data-action-select="legacy_reaction"]').click();await stored();
      check($('sf-action-category').value===''&&$('sf-action-category').options[0].textContent.includes('旧受动动作'),'legacy reaction remains readable and clearly asks for a new category');
      check(document.querySelector('[data-action-row="legacy_reaction"]')?.dataset.category==='reaction','legacy reaction has its own visible tree section');
      $('sf-rename-timeline').click();
      check($('sf-dialog').open&&document.querySelector('#sf-dialog-body .sf-warning')?.textContent.includes('旧「受动反应」')&&document.querySelector('#sf-dialog-body select[name="category"]')?.value==='','renaming a legacy reaction explains its required manual classification');
      $('sf-dialog-form').requestSubmit();await wait(30);
      check($('sf-dialog').open,'legacy reaction cannot be renamed into a new unspecific reaction');
      document.querySelector('#sf-dialog-buttons [data-result="cancel"]').click();
      $('sf-save-timeline').click();await wait(80);
      check((await window.jiuzhouNative.loadPaperdoll2()).library.timelineActions.find(action=>action.id==='legacy_reaction')?.category==='reaction','saving legacy reaction cannot silently choose a new category');
      $('sf-action-category').value='parry';$('sf-action-category').dispatchEvent(new Event('change',{bubbles:true}));
      check((await stored()).timelineActions.find(action=>action.id==='legacy_reaction')?.category==='parry','legacy reaction explicitly migrates to parry');
      if($('sf-action-picker').hidden)$('sf-action-picker-toggle').click();
      document.querySelector('[data-action-select="'+copy.id+'"]').click();await stored();
      return {newActionId:newAction.id,copyId:copy.id,activeActionId:activeAction.id,actions:activeCreated.timelineActions.map(action=>({id:action.id,name:action.name,category:action.category}))};
    })()`);
    await win.reload();
    const reloaded = await win.webContents.executeJavaScript(`(async()=>{
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      document.querySelector('[data-app-page="paperdoll2"]').click();await wait(500);document.getElementById('sf-view-timeline').click();await wait(120);
      const library=(await window.jiuzhouNative.loadPaperdoll2()).library;
      const active=library.timelineActions.find(action=>action.id===library.activeTimelineId);
      return {activeId:active?.id,category:active?.category,selector:document.getElementById('sf-action-category')?.value,actionCount:library.timelineActions.length,pending:library.timelineActions.find(action=>action.id==='legacy_idle')?.category};
    })()`);
    assert.equal(reloaded.activeId,initial.copyId);
    assert.equal(reloaded.category,'dodge');
    assert.equal(reloaded.selector,'dodge');
    assert.equal(reloaded.actionCount,6);
    assert.equal(reloaded.pending,null);
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({passed:true,initial,reloaded}));
    await fs.rm(directory,{recursive:true,force:true});win.destroy();app.exit(0);
  } catch (error) {
    console.error(error);
    if(win)await fs.writeFile('/tmp/mud-paperdoll2-action-categories-failure.png',(await win.webContents.capturePage()).toPNG()).catch(()=>{});
    if(directory)await fs.rm(directory,{recursive:true,force:true}).catch(()=>{});
    app.exit(1);
  }
});
