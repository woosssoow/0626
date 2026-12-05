// Run with Electron. Verifies that phone shadows follow the ground path while
// authored jumps lift only the actor, using an isolated synthetic action set.
'use strict';

const {app, BrowserWindow} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll-shadow-profile-'));
app.setPath('userData', profile);

app.whenReady().then(async () => {
  let win;
  try {
    const frame = (id, u, position) => ({id, u, ...Core.snapshot(Core.base), position,
      transition:Core.normalizeTransition()});
    const position = (progress, vertical = 0) => ({progress, lateral:0, vertical});
    const attack = Core.defaultTimeline();
    attack.duration = 1000;
    attack.frames = [frame('attack_start',0,position(0)),
      frame('attack_jump',5000,position(.5,.5)),frame('attack_end',10000,position(0))];
    const rootAttack = Core.copy(attack);
    rootAttack.frames.forEach(item => {item.position = position(0);});
    rootAttack.rootMotion = {mode:'target_relative',basis:'body_height',points:[
      {u:0,progress:0,lateral:0,vertical:0,transition:Core.normalizeTransition()},
      {u:5000,progress:.5,lateral:.2,vertical:-.5,transition:Core.normalizeTransition()},
      {u:10000,progress:0,lateral:0,vertical:0,transition:Core.normalizeTransition()}
    ]};
    const stance = Core.defaultTimeline();
    stance.duration = 1000;
    stance.frames = [frame('stance_start',0,position(0)),frame('stance_end',10000,position(0))];
    stance.playback.loop = 'loop';
    const library = Core.defaultLibrary();
    library.timelineActions = [
      {id:'attack_jump',name:'跳跃攻击',category:'active',parentId:null,timeline:attack},
      {id:'attack_root_jump',name:'根部跳跃攻击',category:'active',parentId:null,timeline:rootAttack},
      {id:'stance',name:'站姿',category:'stance',parentId:null,timeline:stance}
    ];
    library.activeTimelineId = 'attack_jump';
    library.timeline = Core.copy(attack);
    Core.validateLibrary(library);

    win = new BrowserWindow({show:false,width:900,height:500,
      webPreferences:{contextIsolation:true,nodeIntegration:false}});
    await win.loadURL('data:text/html,<div id="jiuzhou-map-atlas"><div id="preview" class="client-preview-active"><div id="stage" style="position:relative;width:800px;height:400px"><div class="combat-paperdoll-layer" data-role="paperdoll-layer"></div></div></div></div>');
    await win.webContents.insertCSS(await fs.readFile(path.join(__dirname,
      '../assets/paperdoll2/paperdoll2-battle.css'),'utf8'));
    for (const file of ['paperdoll2-core.js','paperdoll2-battle.js'])
      await win.webContents.executeJavaScript(await fs.readFile(path.join(__dirname,
        '../assets/paperdoll2',file),'utf8'));
    const result = await win.webContents.executeJavaScript(`(async () => {
      const library = ${JSON.stringify(library)};
      const native = {loadPaperdoll2:async () => ({library,revision:1})};
      const player = window.Paperdoll2Battle.create({stage:document.getElementById('stage'),native});
      await player.load();
      const units = [
        {config:{id:'a',team:'ally',paperdoll:{stance:'stance',attack:'attack_jump'}},runtime:{hp:100,alive:true}},
        {config:{id:'b',team:'enemy',paperdoll:{stance:'stance'}},runtime:{hp:100,alive:true}}
      ];
      const actors = new Map([['a',{x:100,y:200,bodyHeight:100,facing:1}],
        ['b',{x:500,y:300,bodyHeight:100,facing:-1}]]);
      const geometry = () => ({width:800,height:400,actors});
      const shadow = id => document.querySelector('[data-paperdoll-shadow-unit="'+id+'"]');
      const read = id => {const node=shadow(id);return node&&{
        x:Number(node.getAttribute('cx')),y:Number(node.getAttribute('cy')),
        rx:Number(node.getAttribute('rx')),ry:Number(node.getAttribute('ry'))};};
      const near = (actual,expected,label) => {if(Math.abs(actual-expected)>.02)
        throw new Error(label+': '+actual+' != '+expected);};
      const check = (value,label) => {if(!value)throw new Error(label);};
      player.syncUnits(units,geometry());
      player.frame(0,{speed:1,status:'running'});
      const canvas=document.querySelector('.paperdoll-battle-canvas');
      const layers=[...canvas.children].map(node=>node.getAttribute('class')||'');
      check(layers[0]==='paperdoll-battle-shadows'&&layers[1]==='paperdoll-battle-timeline-effects-behind'
        &&layers.indexOf('paperdoll-battle-shadows')<layers.findIndex(name=>name.includes('paperdoll-battle-actor')),
        'shadow layer is below effects and actors');
      check(canvas.querySelectorAll('.paperdoll-battle-shadow').length===2,
        'one ellipse is created for each visible actor');
      check(getComputedStyle(canvas.querySelector('.paperdoll-battle-shadows')).display==='block',
        'shadows are visible in phone preview');
      check(getComputedStyle(shadow('a')).pointerEvents==='none','shadow does not intercept editing');
      const start=read('a');near(start.x,100,'starting shadow x');near(start.y,200,'starting shadow y');
      player.playAction({actorId:'a',targetId:'b',executionId:'jump',source:'basic_main'});
      player.frame(500,{speed:1,status:'running',presentation:{executionId:'jump',elapsedMs:500,durationMs:1000}});
      const jumped=read('a'),body=player.positions().find(item=>item.unitId==='a').root;
      near(body.x,300,'jumping actor x');near(body.y,200,'jumping actor y');
      near(jumped.x,300,'shadow follows A-to-B x');near(jumped.y,250,'shadow follows ground path across rows');
      check(jumped.rx<start.rx&&jumped.ry<start.ry,'shadow shrinks as the actor rises');
      player.frame(800,{speed:1,status:'paused',presentation:{executionId:'jump',elapsedMs:500,durationMs:1000}});
      const paused=read('a');near(paused.x,jumped.x,'paused shadow x');near(paused.y,jumped.y,'paused shadow y');
      near(paused.rx,jumped.rx,'paused shadow size');
      player.resetPlayback();player.frame(900,{speed:1,status:'running'});
      const reset=read('a');near(reset.x,start.x,'reset shadow x');near(reset.y,start.y,'reset shadow y');
      near(reset.rx,start.rx,'reset shadow size');
      player.setBindings('a',{attack:'attack_root_jump'});
      player.playAction({actorId:'a',targetId:'b',executionId:'root-jump',source:'basic_main'});
      player.frame(1000,{speed:1,status:'running',presentation:{executionId:'root-jump',elapsedMs:500,durationMs:1000}});
      const rootJump=read('a'),rootBody=player.positions().find(item=>item.unitId==='a').root;
      const lateralX=300-20*100/Math.hypot(400,100),lateralGroundY=250+20*400/Math.hypot(400,100);
      near(rootBody.x,lateralX,'root-motion jumping actor x');
      near(rootBody.y,lateralGroundY-50,'root-motion jumping actor y');
      near(rootJump.x,lateralX,'root-motion shadow keeps lateral x');
      near(rootJump.y,lateralGroundY,'root-motion shadow keeps lateral ground y');
      check(rootJump.rx<start.rx,'root-motion jump also shrinks shadow');
      document.getElementById('preview').classList.remove('client-preview-active');
      check(getComputedStyle(canvas.querySelector('.paperdoll-battle-shadows')).display==='none',
        'same actor shadows are hidden outside phone preview');
      document.getElementById('preview').classList.add('client-preview-active');
      check(getComputedStyle(canvas.querySelector('.paperdoll-battle-shadows')).display==='block',
        'returning to phone preview restores shadows');
      player.resetPlayback();
      actors.set('a',{x:150,y:220,bodyHeight:100,facing:1});
      player.syncUnits(units,geometry());player.frame(1100,{speed:1,status:'running'});
      near(read('a').x,150,'edited station x');near(read('a').y,220,'edited station y');
      units[0].runtime.state='dead';
      player.syncUnits(units,geometry());player.frame(1110,{speed:1,status:'running'});
      check(document.querySelector('[data-paperdoll-unit="a"]').getAttribute('transform')?.startsWith('rotate('),
        'dead actor uses the fallback body rotation');
      near(read('a').x,150,'dead shadow x');near(read('a').y,220,'dead shadow y');
      check(getComputedStyle(shadow('a')).fill==='rgb(136, 136, 136)',
        'the dead body filter does not recolor its separate ground shadow');
      units[0].runtime.state='standing';
      player.syncUnits(units,geometry());
      const next=document.createElement('div');next.id='stage2';
      next.style.cssText='position:relative;width:800px;height:400px';
      const nextLayer=document.createElement('div');nextLayer.className='combat-paperdoll-layer';
      nextLayer.dataset.role='paperdoll-layer';next.append(nextLayer);
      document.getElementById('preview').append(next);
      player.setStage(next);player.syncUnits(units,geometry());player.frame(1200,{speed:1,status:'running'});
      check(next.querySelectorAll('.paperdoll-battle-shadow').length===2,
        'stage rebuild retains one independent shadow per actor');
      player.syncUnits([units[1]],geometry());player.frame(1300,{speed:1,status:'running'});
      check(!next.querySelector('[data-paperdoll-shadow-unit="a"]')
        &&next.querySelectorAll('.paperdoll-battle-shadow').length===1,
        'removing an actor removes its shadow');
      player.dispose();
      check(nextLayer.children.length===0,'disposal clears the shadow layer');
      return {start,jumped,paused,rootJump,reset,stageOrder:layers};
    })()`);
    assert.ok(result.jumped.rx < result.start.rx);
    console.log(JSON.stringify({passed:true,...result}));
    app.exit(0);
  } catch (error) {
    console.error(error);
    app.exit(1);
  } finally {
    await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});
  }
});
