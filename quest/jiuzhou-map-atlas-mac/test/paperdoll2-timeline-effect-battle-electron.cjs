// Run with Electron. Checks the actual battle SVG renderer with a synthetic action.
'use strict';
const {app,BrowserWindow} = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData',path.join(os.tmpdir(),'mud-paperdoll2-timeline-effect-battle-test'));

app.whenReady().then(async () => {
  let win;
  try {
    const attack = Core.defaultTimeline();
    attack.duration = 1000;
    attack.frames.push({id:'impact_frame',u:5000,...Core.snapshot(Core.base)});
    attack.frames.push({id:'end_frame',u:10000,...Core.snapshot(Core.base)});
    attack.markers = [{id:'hit_point',name:'攻击点',kind:'impact',u:5000,
      frameId:'impact_frame',payload:{attackType:'ranged',point:{space:'actor_local',x:.5,y:-.5}}}];
    const effect = (id,start,end,condition,anchor='path') => Core.normalizeTimelineEffectClip({
      id,name:id,assetId:`svg_${id}`,anchor,layer:'front',condition,
      frames:[
        {u:start,transform:{pathProgress:0,x:0,y:-.5},opacity:1},
        {u:end,transform:{pathProgress:1,x:0,y:-.5},opacity:0}
      ]
    });
    attack.effects = [
      effect('before',2000,7000,{outcome:'always'}),
      effect('same',5000,7000,{markerId:'hit_point',outcome:'hit'},'target'),
      effect('future',7500,9500,{outcome:'always'}),
      Core.normalizeTimelineEffectClip({id:'handoff',name:'handoff',assetId:'svg_handoff',
        anchor:'actor',layer:'front',condition:{outcome:'always'},frames:[
          {u:2000,anchor:'actor',transform:{x:0,y:0,pathProgress:0},opacity:1},
          {u:8000,anchor:'target',transform:{x:0,y:0,pathProgress:0},opacity:1}
        ]}),
      Core.normalizeTimelineEffectClip({id:'target-local',name:'target-local',assetId:'svg_target-local',
        anchor:'target',layer:'front',condition:{outcome:'always'},frames:[
          {u:2000,anchor:'target',transform:{x:.25,y:-.5,pathProgress:0},opacity:1},
          {u:8000,anchor:'target',transform:{x:.25,y:-.5,pathProgress:0},opacity:1}
        ]})
    ];
    const stance = Core.defaultTimeline();
    stance.frames.push({id:'stance_end',u:10000,...Core.snapshot(Core.base)});
    const dodge = Core.defaultTimeline();
    dodge.duration = 200;
    dodge.frames.push({id:'dodge_end',u:10000,...Core.snapshot(Core.base),
      position:{progress:-.2,lateral:0,vertical:0}});
    const library = Core.defaultLibrary();
    library.timelineActions = [
      {id:'attack',name:'attack',category:'active',parentId:null,timeline:attack},
      {id:'stance',name:'stance',category:'stance',parentId:null,timeline:stance},
      {id:'dodge',name:'dodge',category:'dodge',parentId:null,timeline:dodge}
    ];
    library.activeTimelineId = 'attack';
    library.timeline = Core.copy(attack);
    Core.validateLibrary(library);

    win = new BrowserWindow({show:false,width:820,height:430,
      webPreferences:{contextIsolation:true,nodeIntegration:false}});
    await win.loadURL('data:text/html,<div id="stage" style="position:relative;width:800px;height:400px"><div data-role="paperdoll-layer"></div></div>');
    await win.webContents.insertCSS(await fs.readFile(path.join(__dirname,
      '../assets/paperdoll2/paperdoll2-battle.css'),'utf8'));
    for (const file of ['paperdoll2-core.js','paperdoll2-battle.js'])
      await win.webContents.executeJavaScript(await fs.readFile(path.join(__dirname,'../assets/paperdoll2',file),'utf8'));
    const result = await win.webContents.executeJavaScript(`(async () => {
      const library=${JSON.stringify(library)};
      const native={
        loadPaperdoll2:async()=>({library,revision:1}),
        loadPaperdoll2Asset:async(id,kind)=>({id,kind,
          svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="0" y="0" width="100" height="100" fill="red"/></svg>',
          viewBox:[0,0,100,100],pivot:{x:.5,y:.5}})
      };
      const player=window.Paperdoll2Battle.create({stage:document.getElementById('stage'),native,
        core:window.Paperdoll2Core});
      await player.load();
      const units=[
        {config:{id:'a',team:'ally',paperdoll:{attack:'attack',stance:'stance'}},runtime:{hp:100,alive:true}},
        {config:{id:'b',team:'enemy',paperdoll:{stance:'stance',dodge:'dodge'}},runtime:{hp:100,alive:true}}
      ];
      const actors=new Map([['a',{x:100,y:300,bodyHeight:100,facing:1}],
        ['b',{x:550,y:300,bodyHeight:160,facing:-1}]]);
      player.syncUnits(units,{width:800,height:400,actors});
      player.playAction({actorId:'a',targetId:'b',executionId:'effect-test',source:'basic_main'});
      const present=(elapsedMs,attackElapsedMs,effectInstances)=>player.frame(elapsedMs,{speed:1,status:'running',
        presentation:{executionId:'effect-test',elapsedMs,attackElapsedMs,
          attackDurationMs:1000,durationMs:1500,effectInstances}});
      const active=[
        {id:'before',targetId:'b',startedElapsedMs:200,durationMs:500},
        {id:'same',targetId:'b',startedElapsedMs:500,durationMs:200}
      ];
      present(500,500,active);
      const boneAtImpact=document.querySelector('[data-paperdoll-unit="a"]').innerHTML;
      const beforeAtImpact=document.querySelector('[data-effect-id="before"]').getAttribute('transform');
      const atImpact=[...document.querySelectorAll('[data-effect-id]')].map(node=>node.getAttribute('data-effect-id'));
      present(600,500,active);
      const boneFrozen=boneAtImpact===document.querySelector('[data-paperdoll-unit="a"]').innerHTML;
      const beforeAt600=document.querySelector('[data-effect-id="before"]').getAttribute('transform');
      present(750,500,active);
      const duringWait=[...document.querySelectorAll('[data-effect-id]')].map(node=>node.getAttribute('data-effect-id'));
      const resumed=[...active,{id:'future',targetId:'b',startedElapsedMs:1000,durationMs:200}];
      present(1050,800,resumed);
      const afterResume=[...document.querySelectorAll('[data-effect-id]')].map(node=>node.getAttribute('data-effect-id'));
      const frontLayer=document.querySelector('.paperdoll-battle-timeline-effects-front');
      const layersAboveActors=frontLayer?.previousElementSibling?.hasAttribute('data-paperdoll-unit');
      player.resetPlayback();
      player.playAction({actorId:'a',targetId:'b',executionId:'handoff-test',source:'basic_main'});
      const handoffInstances=[
        {id:'handoff',targetId:'b',startedElapsedMs:200,durationMs:600},
        {id:'before',targetId:'b',startedElapsedMs:200,durationMs:500},
        {id:'target-local',targetId:'b',startedElapsedMs:200,durationMs:600}
      ];
      const at=(elapsedMs)=>player.frame(elapsedMs,{speed:1,status:'running',
        presentation:{executionId:'handoff-test',elapsedMs,attackElapsedMs:elapsedMs,
          attackDurationMs:1000,durationMs:1500,effectInstances:handoffInstances}});
      const xOf=id=>{
        const transform=document.querySelector('[data-effect-id="'+id+'"]')?.getAttribute('transform');
        const x=/^translate\\(([-+0-9.eE]+)/.exec(transform||'');
        if(!x)throw new Error(id+' effect transform missing: '+transform);
        return Number(x[1]);
      };
      at(200);
      const actorStart=xOf('handoff'),targetLocalStart=xOf('target-local');
      at(500);
      const oldMid=xOf('handoff'),legacyPathBeforeMove=xOf('before');
      const actorMoved=new Map([['a',{x:120,y:300,bodyHeight:100,facing:1}],
        ['b',{x:550,y:300,bodyHeight:160,facing:-1}]]);
      player.syncUnits(units,{width:800,height:400,actors:actorMoved});
      at(500);
      const actorMid=xOf('handoff');
      const targetMoved=new Map([['a',{x:120,y:300,bodyHeight:100,facing:1}],
        ['b',{x:650,y:300,bodyHeight:200,facing:1}]]);
      player.syncUnits(units,{width:800,height:400,actors:targetMoved});
      at(500);
      const targetMid=xOf('handoff'),targetLocalAfterMove=xOf('target-local'),
        legacyPathAfterMove=xOf('before');
      at(800);
      const targetEnd=xOf('handoff');
      player.resetPlayback();
      player.syncUnits(units,{width:800,height:400,actors});
      player.playAction({actorId:'a',targetId:'b',executionId:'dodge-handoff',source:'basic_main'});
      const duringDodge=(elapsedMs,attackElapsedMs)=>player.frame(elapsedMs,{speed:1,status:'running',
        presentation:{executionId:'dodge-handoff',elapsedMs,attackElapsedMs,
          attackDurationMs:1000,durationMs:1500,effectInstances:handoffInstances}});
      duringDodge(600,500);
      const noDodgeX=xOf('handoff');
      const reactionStarted=player.playReaction({actorId:'a',targetId:'b',
        executionId:'dodge-handoff',impactAtMs:500,hit:{success:false}});
      duringDodge(600,500);
      const dodgeTargetX=player.positions().find(item=>item.unitId==='b').root.x;
      const dodgeEffectX=xOf('handoff');
      player.resetPlayback();
      player.syncUnits(units,{width:800,height:400,actors});
      player.playAction({actorId:'a',targetId:'b',executionId:'impact-snapshot',source:'basic_main'});
      const atSameFrame=(elapsedMs,effectInstances)=>player.frame(elapsedMs,{speed:1,status:'running',
        presentation:{executionId:'impact-snapshot',elapsedMs,attackElapsedMs:500,
          attackDurationMs:1000,durationMs:1500,effectInstances}});
      atSameFrame(500,[]);
      const targetBeforeImpact=player.positions().find(item=>item.unitId==='b').root.x;
      const sameFrameReaction=player.playReaction({actorId:'a',targetId:'b',
        executionId:'impact-snapshot',impactAtMs:500,hit:{success:false}});
      atSameFrame(600,[{id:'same',targetId:'b',startedElapsedMs:500,durationMs:200}]);
      const targetAfterImpact=player.positions().find(item=>item.unitId==='b').root.x,
        sameFrameEffectX=xOf('same');
      player.dispose();
      return {atImpact,boneFrozen,moved:beforeAtImpact!==beforeAt600,duringWait,afterResume,layersAboveActors,
        actorStart,oldMid,actorMid,targetMid,targetEnd,targetLocalStart,targetLocalAfterMove,
        legacyPathBeforeMove,legacyPathAfterMove,
        reactionStarted,noDodgeX,dodgeTargetX,dodgeEffectX,
        sameFrameReaction,targetBeforeImpact,targetAfterImpact,sameFrameEffectX};
    })()`);
    assert.deepEqual(result.atImpact,['before','same']);
    assert.equal(result.boneFrozen,true);
    assert.equal(result.moved,true);
    assert.deepEqual(result.duringWait,[]);
    assert.deepEqual(result.afterResume,['future']);
    assert.equal(result.layersAboveActors,true);
    const near=(actual,expected,label)=>assert.ok(Math.abs(actual-expected)<.01,
      `${label}: ${actual} != ${expected}`);
    near(result.actorStart,100,'first effect frame follows actor');
    near(result.oldMid,325,'different frame anchors interpolate without a jump');
    near(result.actorMid,335,'moving actor changes the in-flight position');
    near(result.targetMid,335,'the started effect keeps its original target position');
    near(result.targetEnd,550,'last effect frame uses the target snapshot');
    near(result.targetLocalStart,510,'target-local offset uses target facing and body height');
    near(result.targetLocalAfterMove,510,'moving and resizing target leaves started effect in place');
    near(result.legacyPathAfterMove,result.legacyPathBeforeMove,
      'old clip anchor keeps its fixed A-to-B path while target moves');
    assert.equal(result.reactionStarted,true,'target starts its dodge reaction');
    assert.ok(result.dodgeTargetX>550,'dodge animation moves the target visual root');
    near(result.dodgeEffectX,result.noDodgeX,
      'started target effect stays in place during the dodge reaction');
    assert.equal(result.sameFrameReaction,true,'same-frame dodge reaction starts');
    assert.ok(result.targetAfterImpact>result.targetBeforeImpact,
      'target moves before the same-frame result effect first renders');
    near(result.sameFrameEffectX,result.targetBeforeImpact,
      'same-frame result effect uses the target root from before its dodge');
    console.log(JSON.stringify({passed:true,...result}));
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    win?.destroy();
    app.quit();
  }
});
