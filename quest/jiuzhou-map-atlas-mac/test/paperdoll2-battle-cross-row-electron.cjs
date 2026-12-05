// Run with Electron. Checks visual contact across rows without changing the
// combat engine or the user's PRO library.
'use strict';

const {app, BrowserWindow} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll-cross-row-'));
app.setPath('userData', profile);

app.whenReady().then(async () => {
  let win;
  try {
    const frame = (id, u, progress, vertical = 0) => ({
      id, u, ...Core.snapshot(Core.base),
      position:{progress, lateral:0, vertical}, transition:Core.normalizeTransition()
    });
    const attack = Core.defaultTimeline();
    attack.duration = 1000;
    attack.frames = [frame('start', 0, 0), frame('approach', 3000, .9),
      frame('first', 4000, .8), frame('second', 6000, .8, .3), frame('end', 10000, 0)];
    attack.markers = [
      {id:'first_hit', name:'first hit', kind:'impact', u:4000, frameId:'first',
        payload:{attackType:'melee', point:{space:'actor_local', x:.5, y:.1}}},
      {id:'second_hit', name:'second hit', kind:'impact', u:6000, frameId:'second',
        payload:{attackType:'melee', point:{space:'actor_local', x:.6, y:.1}}}
    ];
    attack.effects = [Core.normalizeTimelineEffectClip({
      id:'actor_effect',name:'随施展者特效',assetId:'svg_effect',anchor:'actor',
      layer:'front',condition:{outcome:'always'},frames:[
        {u:0,anchor:'actor',transform:{x:0,y:0,pathProgress:0},opacity:1},
        {u:10000,anchor:'actor',transform:{x:0,y:0,pathProgress:0},opacity:1}
      ]
    })];
    const ranged = Core.copy(attack);
    ranged.markers.forEach(marker => { marker.payload.attackType = 'ranged'; });
    const rootMelee = Core.copy(attack);
    rootMelee.frames.forEach(item => { item.position = {progress:0,lateral:0,vertical:0}; });
    rootMelee.rootMotion = {mode:'target_relative',basis:'body_height',points:[
      {u:0,progress:0,lateral:0,vertical:0,transition:Core.normalizeTransition()},
      {u:3000,progress:.9,lateral:0,vertical:0,transition:Core.normalizeTransition()},
      {u:4000,progress:.8,lateral:0,vertical:0,transition:Core.normalizeTransition()},
      {u:6000,progress:.8,lateral:0,vertical:-.3,transition:Core.normalizeTransition()},
      {u:10000,progress:0,lateral:0,vertical:0,transition:Core.normalizeTransition()}
    ]};
    const stance = Core.defaultTimeline();
    stance.duration = 1000;
    stance.frames = [frame('stance_start', 0, 0), frame('stance_end', 10000, 0)];
    stance.markers = [];
    stance.playback.loop = 'loop';
    const library = Core.defaultLibrary();
    library.timelineActions = [
      {id:'melee', name:'近战', category:'active', parentId:null, timeline:attack},
      {id:'ranged', name:'远程', category:'active', parentId:null, timeline:ranged},
      {id:'root_melee', name:'根部位移近战', category:'active', parentId:null, timeline:rootMelee},
      {id:'stance', name:'站姿', category:'stance', parentId:null, timeline:stance}
    ];
    library.activeTimelineId = 'melee';
    library.timeline = Core.copy(attack);
    Core.validateLibrary(library);

    win = new BrowserWindow({show:false, width:900, height:500,
      webPreferences:{contextIsolation:true, nodeIntegration:false}});
    await win.loadURL('data:text/html,<div id="jiuzhou-map-atlas"><div class="client-preview-active"><div id="stage" style="position:relative;width:800px;height:400px"><div data-role="paperdoll-layer"></div></div></div></div>');
    await win.webContents.insertCSS(await fs.readFile(path.join(__dirname,
      '../assets/paperdoll2/paperdoll2-battle.css'), 'utf8'));
    for (const file of ['paperdoll2-core.js', 'paperdoll2-battle.js']) {
      await win.webContents.executeJavaScript(await fs.readFile(path.join(__dirname,
        '../assets/paperdoll2', file), 'utf8'));
    }
    const observed = await win.webContents.executeJavaScript(`(async () => {
      const library = ${JSON.stringify(library)};
      const native = {loadPaperdoll2:async()=>({library,revision:1}),
        loadPaperdoll2Asset:async()=>({id:'svg_effect',kind:'timeline_effect',
          svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="5"/></svg>',
          viewBox:[0,0,10,10],pivot:{x:.5,y:.5}})};
      const impacts = [];
      const player = window.Paperdoll2Battle.create({stage:document.getElementById('stage'),native,
        core:window.Paperdoll2Core,onImpact:event=>impacts.push(event)});
      await player.load();
      const units = ['a','b'].map((id,index)=>({config:{id,team:index?'enemy':'ally',
        paperdoll:{stance:'stance',attack:'melee'}},runtime:{hp:100,alive:true}}));
      const actors = new Map([['a',{x:100,y:240,bodyHeight:100,facing:1}],
        ['b',{x:500,y:160,bodyHeight:100,facing:-1}]]);
      const geometry = () => ({width:800,height:400,actors});
      const position = () => player.positions().find(item=>item.unitId==='a').root;
      const shadow = () => {
        const node=document.querySelector('[data-paperdoll-shadow-unit="a"]');
        return {x:Number(node.getAttribute('cx')),y:Number(node.getAttribute('cy'))};
      };
      const effectY = () => {
        const transform=document.querySelector('[data-effect-id="actor_effect"]')?.getAttribute('transform');
        const match=/^translate\\(([-+0-9.eE]+)[ ,]([-+0-9.eE]+)/.exec(transform||'');
        return match ? Number(match[2]) : null;
      };
      const sample = (executionId, at, attackAt=at) => {
        player.frame(at,{speed:1,status:'running',presentation:{executionId,
          elapsedMs:at,attackElapsedMs:attackAt,attackDurationMs:1000,durationMs:1000,
          effectInstances:[{id:'actor_effect',targetId:'b',startedElapsedMs:0,durationMs:1000}]}});
        return {root:position(),ground:shadow(),effectY:effectY()};
      };
      player.syncUnits(units,geometry());
      player.frame(0,{speed:1,status:'running'});
      player.playAction({actorId:'a',targetId:'b',executionId:'melee-rows',source:'basic_main'});
      const start=sample('melee-rows',0);
      const midway=sample('melee-rows',150);
      const approach=sample('melee-rows',300);
      const first=sample('melee-rows',400);
      const firstImpact=impacts.find(item=>item.markerId==='first_hit');
      const frozen=sample('melee-rows',500,400);
      const second=sample('melee-rows',600);
      const secondImpact=impacts.find(item=>item.markerId==='second_hit');
      const returned=sample('melee-rows',1000);

      player.resetPlayback();
      player.frame(1100,{speed:1,status:'running'});
      player.setBindings('a',{attack:'ranged'});
      player.playAction({actorId:'a',targetId:'b',executionId:'ranged-rows',source:'basic_main'});
      const rangedFirst=sample('ranged-rows',400);

      player.resetPlayback();
      actors.set('a',{x:100,y:160,bodyHeight:100,facing:1});
      player.syncUnits(units,geometry());
      player.setBindings('a',{attack:'melee'});
      player.frame(1200,{speed:1,status:'running'});
      player.playAction({actorId:'a',targetId:'b',executionId:'same-row',source:'basic_main'});
      const sameRow=sample('same-row',400);

      player.resetPlayback();
      units[0].config.team='enemy';units[1].config.team='ally';
      actors.set('a',{x:500,y:240,bodyHeight:100,facing:-1});
      actors.set('b',{x:100,y:160,bodyHeight:100,facing:1});
      player.syncUnits(units,geometry());
      player.frame(1300,{speed:1,status:'running'});
      impacts.length=0;
      player.playAction({actorId:'a',targetId:'b',executionId:'mirror',source:'basic_main'});
      const mirrored=sample('mirror',400);
      const mirrorImpact=impacts.find(item=>item.markerId==='first_hit');
      player.resetPlayback();
      units[0].config.team='ally';units[1].config.team='enemy';
      actors.set('a',{x:100,y:240,bodyHeight:100,facing:1});
      actors.set('b',{x:500,y:160,bodyHeight:100,facing:-1});
      player.syncUnits(units,geometry());
      player.setBindings('a',{attack:'root_melee'});
      player.frame(1400,{speed:1,status:'running'});
      player.playAction({actorId:'a',targetId:'b',executionId:'root-melee',source:'basic_main'});
      const rootMotionApproach=sample('root-melee',300);
      const rootMotionFirst=sample('root-melee',400);
      const rootMotionSecond=sample('root-melee',600);
      player.dispose();
      return {start,midway,approach,first,firstImpact,frozen,second,secondImpact,
        returned,rangedFirst,sameRow,mirrored,mirrorImpact,
        rootMotionApproach,rootMotionFirst,rootMotionSecond};
    })()`);

    const near = (actual, expected, label) => assert.ok(Math.abs(actual-expected)<.02,
      `${label}: expected ${expected}, got ${actual}`);
    near(observed.start.ground.y,240,'start ground');
    assert(observed.midway.ground.y<240 && observed.midway.ground.y>160,
      'approach eases toward the target without jumping at the first frame');
    near(observed.approach.ground.y,160,'forward peak reaches target row before the first impact');
    near(observed.first.ground.y,160,'first melee impact uses target ground row');
    near(observed.first.root.y,160,'first melee actor rests on its corrected ground row');
    near(observed.first.effectY,observed.first.root.y,'actor-follow effect uses corrected root Y');
    near(observed.firstImpact?.point?.x,observed.first.root.x+50,'first impact X uses corrected actor root');
    near(observed.firstImpact?.point?.y,observed.first.root.y+10,'first impact Y uses corrected actor root');
    near(observed.frozen.ground.y,observed.first.ground.y,'reaction wait holds ground position');
    near(observed.frozen.root.y,observed.first.root.y,'reaction wait holds actor position');
    near(observed.second.ground.y,160,'second melee impact stays in target row');
    near(observed.second.root.y,130,'author jump remains 30 pixels above aligned ground');
    near(observed.second.effectY,observed.second.root.y,'actor-follow effect keeps authored jump');
    near(observed.secondImpact?.point?.y,observed.second.root.y+10,'second impact follows jumping actor');
    near(observed.returned.ground.y,240,'recovery returns to the original row');
    near(observed.returned.root.y,240,'recovery returns actor to the original row');
    near(observed.rangedFirst.ground.y,176,'ranged impact retains authored 80 percent travel');
    near(observed.sameRow.ground.y,160,'same-row melee does not introduce Y correction');
    near(observed.mirrored.ground.y,160,'enemy-facing melee also reaches target row');
    near(observed.mirrorImpact?.point?.x,observed.mirrored.root.x-50,
      'mirrored impact X follows facing direction');
    near(observed.mirrorImpact?.point?.y,observed.mirrored.root.y+10,
      'mirrored impact Y uses corrected root');
    near(observed.rootMotionApproach.ground.y,160,
      'root-motion forward peak reaches the target row early');
    near(observed.rootMotionFirst.ground.y,160,
      'root-motion melee impact reaches the target row');
    near(observed.rootMotionSecond.ground.y,160,
      'second root-motion impact stays in the target row');
    near(observed.rootMotionSecond.root.y,130,
      'root-motion jump remains above the aligned ground');
    console.log('paperdoll cross-row contact Electron interaction passed');
    app.exit(0);
  } catch (error) {
    console.error(error);
    app.exit(1);
  } finally {
    await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});
  }
});
