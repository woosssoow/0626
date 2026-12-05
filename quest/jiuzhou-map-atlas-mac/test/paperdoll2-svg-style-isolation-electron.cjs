// Run with Electron. Reproduces imported SVGs that both use the class "st0".
// Uses a temporary library and never reads or writes the user's PRO save.
'use strict';

const {app, BrowserWindow, ipcMain} = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-svg-style-test-profile'));
app.on('window-all-closed', () => {});

const redSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><style>.st0{fill:#e52727}</style><path class="st0" d="M10 10h80v80H10z"/></svg>';
const whiteSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><style>.st0{fill:#ffffff}</style><path class="st0" d="M10 10h80v80H10z"/></svg>';

app.whenReady().then(async () => {
  let win, directory;
  try {
    directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mud-paperdoll2-svg-style-'));
    const storage = new Paperdoll2Storage(directory);
    const red = (await storage.saveAsset({kind:'weapon', name:'红剑', svg:redSvg})).asset;
    const white = (await storage.saveAsset({kind:'effect', name:'白色特效', svg:whiteSvg})).asset;
    const weapon = Core.normalizeAttachment({id:'red_weapon', kind:'weapon', assetId:red.id,
      name:'红剑', binding:{mode:'free'}, transform:{x:-90,y:-25,scaleX:.5,scaleY:.5}, zIndex:0});
    const effect = Core.normalizeAttachment({id:'white_effect', kind:'effect', assetId:white.id,
      name:'白色特效', binding:{mode:'free'}, transform:{x:90,y:-25,scaleX:.5,scaleY:.5}, zIndex:1});
    const attachments = [weapon, effect];
    const timeline = Core.defaultTimeline();
    timeline.duration = 1000;
    timeline.frames[0].attachments = Core.copy(attachments);
    timeline.frames.push({id:'last', u:10000, ...Core.snapshot(Core.base),
      attachments:Core.copy(attachments)});
    const library = Core.defaultLibrary();
    library.draft.attachments = Core.copy(attachments);
    library.timeline = Core.copy(timeline);
    library.timelineActions = [
      {id:'colored_stance', name:'双色站姿', parentId:null, category:'stance', timeline:Core.copy(timeline)},
      {id:'colored_attack', name:'双色攻击', parentId:null, category:'active', timeline:Core.copy(timeline)}
    ];
    library.activeTimelineId = 'colored_attack';
    await storage.execute({requestId:'seed-svg-style', expectedRevision:0,
      operations:[{type:'library.replace', library}]});

    ipcMain.handle('paperdoll2:load', () => storage.load());
    ipcMain.handle('paperdoll2:execute', (_, body) => storage.execute(body));
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({assets:await storage.listAssets(kind)}));
    ipcMain.handle('paperdoll2:assets:load', (_, id, kind) => storage.loadAsset(id, kind));
    ipcMain.handle('paperdoll2:assets:save', (_, body) => storage.saveAsset(body));
    ipcMain.handle('paperdoll2:assets:rename', (_, body) => storage.renameAsset(body));
    ipcMain.handle('paperdoll2:assets:delete', (_, id, kind) => storage.deleteAsset(id, kind));
    for (const name of ['planning:load','planning:save','ai:status','icons:save'])
      ipcMain.handle(name, () => name === 'planning:load' ? {data:''} : {ok:true});
    win = new BrowserWindow({show:false, width:1200, height:900,
      webPreferences:{preload:path.join(__dirname,'../preload.js'), contextIsolation:true, nodeIntegration:false}});
    await win.loadFile(path.join(__dirname,'../assets/jiuzhou-map-atlas.html'));

    const inspect = await win.webContents.executeJavaScript(`(async () => {
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const color=(root,kind,id)=>{
        const node=root.querySelector('[data-'+kind+'="'+id+'"] svg path');
        if(!node)throw new Error('Missing '+kind+' SVG path in '+root.id+'; attachments='+root.querySelectorAll('[data-weapon],[data-effect]').length+'; paths='+root.querySelectorAll('svg path').length);
        return getComputedStyle(node).fill;
      };
      const snapshot=root=>({weapon:color(root,'weapon','red_weapon'),
        effect:color(root,'effect','white_effect')});
      const battleSnapshot=root=>{
        const fill=kind=>{
          const node=root.querySelector('.paperdoll-battle-'+kind+' svg path');
          if(!node)throw new Error('Missing battle '+kind+' SVG path');
          return getComputedStyle(node).fill;
        };
        return {weapon:fill('weapon'),effect:fill('effect')};
      };
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await wait(350);
      const skeleton=snapshot(document.getElementById('sf-stage'));
      document.getElementById('sf-view-timeline').click();
      await wait(200);
      const preview=document.getElementById('sf-timeline-preview');
      const timeline=snapshot(preview);
      document.getElementById('sf-play').click();
      await wait(180);
      const playing=snapshot(preview);
      document.getElementById('sf-play').click();
      const stage=document.createElement('div');
      stage.id='isolated-battle-stage';stage.style.cssText='position:fixed;left:10px;top:10px;width:400px;height:300px;opacity:.01;pointer-events:none';
      stage.innerHTML='<div data-role="paperdoll-layer"></div>';
      document.body.append(stage);
      const player=window.Paperdoll2Battle.create({stage,native:window.jiuzhouNative,
        core:window.Paperdoll2Core});
      await player.load();
      const units=['u0','u1'].map((id,index)=>({config:{id,team:index?'enemy':'ally',
        paperdoll:{stance:'colored_stance',attack:'colored_attack'}},runtime:{hp:100,alive:true}}));
      player.syncUnits(units,{width:400,height:300,actors:new Map([
        ['u0',{x:60,y:240,bodyHeight:80,facing:1}],
        ['u1',{x:340,y:240,bodyHeight:80,facing:-1}]
      ])});
      player.frame(0,{speed:1,status:'running'});
      const actor=()=>stage.querySelector('[data-paperdoll-unit="u0"]');
      const battleStance=battleSnapshot(actor());
      player.playAction({actorId:'u0',targetId:'u1',executionId:'colored-test',source:'basic_main'});
      player.frame(200,{speed:1,status:'running',
        presentation:{executionId:'colored-test',elapsedMs:200,durationMs:1000}});
      const battleAttack=battleSnapshot(actor());
      player.dispose();stage.remove();
      return {skeleton,timeline,playing,battleStance,battleAttack};
    })()`);
    const expected = {weapon:'rgb(229, 39, 39)', effect:'rgb(255, 255, 255)'};
    for (const [phase, colors] of Object.entries(inspect))
      assert.deepEqual(colors, expected, phase+' must preserve independent SVG colors');
    assert.match((await storage.loadAsset(red.id,'weapon')).svg, /#e52727/);
    assert.match((await storage.loadAsset(white.id,'effect')).svg, /#ffffff/);

    await win.webContents.reload();
    const reloaded = await win.webContents.executeJavaScript(`(async()=>{
      document.querySelector('[data-app-page="paperdoll2"]').click();
      await new Promise(resolve=>setTimeout(resolve,350));
      const fill=(kind,id)=>getComputedStyle(document.querySelector('#sf-stage [data-'+kind+'="'+id+'"] svg path')).fill;
      return {weapon:fill('weapon','red_weapon'),effect:fill('effect','white_effect')};
    })()`);
    assert.deepEqual(reloaded, expected, 'reopening the saved library preserves both colors');
    console.log('Paperdoll PRO SVG style isolation:', JSON.stringify({inspect,reloaded}));
    win.destroy();
    await fs.rm(directory,{recursive:true,force:true});
    app.exit(0);
  } catch (error) {
    console.error(error.stack || error);
    process.exitCode = 1;
    if (win && !win.isDestroyed()) win.destroy();
    if (directory) await fs.rm(directory,{recursive:true,force:true}).catch(()=>{});
    app.exit(1);
  }
});
