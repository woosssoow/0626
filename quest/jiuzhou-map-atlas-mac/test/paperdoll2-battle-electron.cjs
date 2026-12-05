// Run with Electron: electron test/paperdoll2-battle-electron.cjs
// Exercises the actual SVG renderer without touching the user's saved library.
'use strict';

const {app, BrowserWindow} = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');

app.setPath('userData', path.join(os.tmpdir(), 'mud-paperdoll2-battle-renderer-test'));

app.whenReady().then(async () => {
  let win;
  try {
    // Optional read-only check against the current PRO library. The synthetic
    // library below remains the deterministic default for regular test runs.
    const savedLibraryFile = process.env.MUD_PRO_LIBRARY_FILE;
    const savedLibrary = savedLibraryFile
      ? JSON.parse(await fs.readFile(savedLibraryFile,'utf8')).library : null;
    const timeline = Core.defaultTimeline();
    timeline.duration = 1000;
    timeline.frames[0].pose.y = 600;
    timeline.frames.push({id:'end',u:10000,...Core.snapshot({...Core.base,y:600})});
    timeline.markers = [{id:'impact',name:'impact',kind:'impact',u:5000,frameId:'travel',
      payload:{point:{space:'actor_local',x:.7,y:0}}}];
    const weapon = Core.normalizeAttachment({id:'blade',assetId:'blade_svg',kind:'weapon',
      binding:{mode:'free'},transform:{x:55,y:-50,rotation:15,scaleX:.3,scaleY:.3}});
    timeline.frames[0].attachments = [weapon];
    timeline.frames[1].attachments = [weapon];
    const stance = Core.copy(timeline);
    stance.markers = [];
    const reaction = Core.copy(stance);
    reaction.duration = 400;
    const dodge = Core.copy(reaction);
    dodge.frames.splice(1, 0, {id:'dodge_retreat',u:5000,
      ...Core.snapshot({...Core.base,y:600}),
      position:{progress:-.22,lateral:0,vertical:0},attachments:[weapon]});
    // The authored attack travels nearly to B and returns to A. Stance and
    // reactions stay at their own anchors.
    timeline.frames[0].position = {progress:0,lateral:0,vertical:0};
    timeline.frames[1].position = {progress:0,lateral:0,vertical:0};
    timeline.frames.splice(1,0,{id:'travel',u:5000,...Core.snapshot({...Core.base,y:600}),
      position:{progress:.9,lateral:0,vertical:.15},attachments:[weapon]});
    const noPoint = Core.copy(timeline);
    noPoint.markers = [{id:'no_point',name:'no_point',kind:'impact',u:5000,
      frameId:'travel',payload:{}}];
    const ranged = Core.copy(timeline);
    ranged.markers[0].payload.attackType = 'ranged';
    const twoPoints = Core.copy(timeline);
    twoPoints.frames.splice(2,0,{id:'second_contact',u:7000,
      ...Core.snapshot({...Core.base,y:600}),
      position:{progress:.9,lateral:0,vertical:.15},attachments:[weapon]});
    twoPoints.markers = [twoPoints.markers[0],
      {id:'second_impact',name:'second_impact',kind:'impact',u:7000,
        frameId:'second_contact',payload:{point:{space:'actor_local',x:.9,y:0}}}];
    const mixedPoints = Core.copy(twoPoints);
    mixedPoints.markers[1].payload.attackType = 'ranged';
    const library = Core.defaultLibrary();
    library.timelineActions = [
      {id:'attack',name:'attack',parentId:null,category:'active',timeline},
      {id:'attack_no_point',name:'attack_no_point',parentId:null,category:'active',timeline:noPoint},
      {id:'attack_ranged',name:'attack_ranged',parentId:null,category:'active',timeline:ranged},
      {id:'attack_two_points',name:'attack_two_points',parentId:null,category:'active',timeline:twoPoints},
      {id:'attack_mixed_points',name:'attack_mixed_points',parentId:null,category:'active',timeline:mixedPoints},
      {id:'stance',name:'stance',parentId:null,category:'stance',timeline:stance},
      Core.normalizeHitReactionAction({id:'hit',name:'hit',parentId:null,category:'hit',timeline:reaction}),
      {id:'dodge',name:'dodge',parentId:null,category:'dodge',timeline:dodge},
      {id:'parry',name:'parry',parentId:null,category:'parry',timeline:reaction},
      {id:'downed',name:'downed',parentId:null,category:'downed',timeline:reaction},
      {id:'dead',name:'dead',parentId:null,category:'dead',timeline:reaction},
      {id:'controlled',name:'controlled',parentId:null,category:'controlled',timeline:reaction},
      {id:'reaction',name:'reaction',parentId:null,category:'reaction',timeline:reaction}
    ];
    library.activeTimelineId = 'attack';
    library.timeline = Core.copy(timeline);
    Core.validateLibrary(library);

    win = new BrowserWindow({show:false,width:900,height:500,
      webPreferences:{contextIsolation:true,nodeIntegration:false}});
    await win.loadURL('data:text/html,<div id="stage" style="position:relative;width:800px;height:400px"><div data-role="paperdoll-layer"></div></div>');
    await win.webContents.insertCSS((await fs.readFile(path.join(__dirname,
      '../assets/paperdoll2/paperdoll2-battle.css'),'utf8'))
      + '\n.paperdoll-battle-actor { transition: none !important; }');
    for (const file of ['paperdoll2-core.js','paperdoll2-battle.js']) {
      const source = await fs.readFile(path.join(__dirname,'../assets/paperdoll2',file),'utf8');
      await win.webContents.executeJavaScript(source);
    }
    const actual = await win.webContents.executeJavaScript(`(async () => {
      let library = ${JSON.stringify(library)};
      const savedLibrary = ${JSON.stringify(savedLibrary)};
      const native = {
        loadPaperdoll2:async () => ({library,revision:1}),
        loadPaperdoll2Asset:async () => ({id:'blade_svg',kind:'weapon',
          svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect id="blade" x="20" y="10" width="60" height="80" fill="purple"/></svg>',
          viewBox:[0,0,100,100]})
      };
      const impacts=[];
      const player=window.Paperdoll2Battle.create({stage:document.getElementById('stage'),native,
        core:window.Paperdoll2Core,onImpact:event=>impacts.push(event)});
      await player.load();
      const catalog=window.Paperdoll2Battle.actionCatalog(window.Paperdoll2Core,library);
      const markerTypes=Object.fromEntries(['attack','attack_ranged','attack_no_point']
        .map(id=>[id,catalog.find(action=>action.id===id).markers[0].attackType]));
      const units=Array.from({length:18},(_,i)=>({config:{id:'u'+i,team:i<9?'ally':'enemy',
        paperdoll:{stance:'stance',attack:'attack',hit:'hit',dodge:'dodge',parry:'parry'}},runtime:{hp:100,alive:true}}));
      Object.assign(units[9].config.paperdoll,{downed:'downed',dead:'dead',controlled:'controlled'});
      const actors=new Map(units.map((unit,i)=>[unit.config.id,{x:40+(i%9)*86,
        y:i<9?185:370,bodyHeight:i===13?110:70,facing:i<9?1:-1}]));
      const visibleBodyBounds=id=>{
        const node=replacement.querySelector('[data-paperdoll-unit="'+id+'"]');
        const shapes=[...node.querySelectorAll('.paperdoll-battle-bone,.paperdoll-battle-head')];
        const boxes=shapes.map(shape=>{
          const box=shape.getBBox();
          const stroke=shape.classList.contains('paperdoll-battle-head')
            ? 2 : Number(shape.getAttribute('stroke-width'))||0;
          return {left:box.x-stroke/2,right:box.x+box.width+stroke/2};
        });
        return {left:Math.min(...boxes.map(box=>box.left)),
          right:Math.max(...boxes.map(box=>box.right))};
      };
      player.syncUnits(units,{width:800,height:400,actors});
      player.frame(0,{speed:1,status:'running'});
      const before={figures:document.querySelectorAll('[data-paperdoll-unit]').length,
        bones:document.querySelectorAll('.paperdoll-battle-bone').length,
        weapons:document.querySelectorAll('.paperdoll-battle-weapon svg rect').length,
        allyHeadX:Number(document.querySelector('[data-paperdoll-unit="u0"] .paperdoll-battle-head').getAttribute('cx')),
        allyHeadY:Number(document.querySelector('[data-paperdoll-unit="u0"] .paperdoll-battle-head').getAttribute('cy')),
        allyWeaponTransform:document.querySelector('[data-paperdoll-unit="u0"] .paperdoll-battle-weapon').getAttribute('transform'),
        enemyWeaponTransform:document.querySelector('[data-paperdoll-unit="u9"] .paperdoll-battle-weapon').getAttribute('transform')};
      const first=player.planFor({actor:units[0],targetId:'u9',segments:[{markerId:'impact'}]});
      player.playAction({actorId:'u0',targetId:'u9',executionId:'test'});
      for(let now=100;now<=500;now+=100)player.frame(now,{speed:1,status:'running'});
      const hitCount=impacts.length;
      const pausedHtml=document.querySelector('[data-paperdoll-unit="u0"]').innerHTML;
      player.frame(600,{speed:1,status:'paused'});
      const pauseStable=pausedHtml===document.querySelector('[data-paperdoll-unit="u0"]').innerHTML;
      const replacement=document.createElement('div');replacement.id='stage2';
      replacement.innerHTML='<div data-role="paperdoll-layer"></div>';
      document.body.append(replacement);
      player.setStage(replacement);
      player.syncUnits(units,{width:800,height:400,actors});
      player.playReaction({actorId:'u0',targetId:'u9',executionId:'test',hit:{success:true},impactAtMs:500,segmentIndex:0});
      player.playReaction({actorId:'u0',targetId:'u9',executionId:'test',hit:{success:true},impactAtMs:600,segmentIndex:1});
      player.frame(700,{speed:1,status:'running'});
      const segmentAt600=replacement.querySelector('[data-paperdoll-unit="u9"]').getAttribute('data-paperdoll-reaction-segment');
      for(let now=800;now<=1000;now+=100)player.frame(now,{speed:1,status:'running'});
      const segmentAt900=replacement.querySelector('[data-paperdoll-unit="u9"]').getAttribute('data-paperdoll-reaction-segment');
      const after={figures:replacement.querySelectorAll('[data-paperdoll-unit]').length,
        bones:replacement.querySelectorAll('.paperdoll-battle-bone').length,
        weapons:replacement.querySelectorAll('.paperdoll-battle-weapon svg rect').length};
      player.resetPlayback();
      player.frame(1100,{speed:1,status:'running'});
      player.playAction({actorId:'u0',targetId:'u9',executionId:'test2',source:'basic_main'});
      player.frame(1200,{speed:20,status:'running',
        presentation:{executionId:'test2',elapsedMs:20,durationMs:1000}});
      const hitsAt20=impacts.length;
      player.frame(1300,{speed:20,status:'running',
        presentation:{executionId:'test2',elapsedMs:600,durationMs:1000}});
      const hitsAt600=impacts.length;
      const completed=player.completeAction({actorId:'u0',executionId:'test2',durationMs:1000});
      player.playAction({actorId:'u1',targetId:'u9',executionId:'test3',source:'basic_main'});
      player.frame(1400,{speed:20,status:'running',
        presentation:{executionId:'test3',elapsedMs:25,durationMs:1000}});
      const nextAction={old:replacement.querySelector('[data-paperdoll-unit="u0"]').getAttribute('data-paperdoll-clip'),
        current:replacement.querySelector('[data-paperdoll-unit="u1"]').getAttribute('data-paperdoll-clip'),
        impacts:impacts.length};
      player.resetPlayback();
      player.setBindings('u9',{dodge:'dodge'});
      const dodgePlayed=player.playReaction({targetId:'u9',hit:{success:false}});
      player.frame(1500,{speed:1,status:'running'});
      const dodgeClip=replacement.querySelector('[data-paperdoll-unit="u9"]').getAttribute('data-paperdoll-clip');
      player.resetPlayback();
      player.setBindings('u9',{parry:'parry'});
      const parryPlayed=player.playReaction({targetId:'u9',hit:{success:true},parry:{success:true}});
      player.frame(1510,{speed:1,status:'running'});
      const parryClip=replacement.querySelector('[data-paperdoll-unit="u9"]').getAttribute('data-paperdoll-clip');
      player.resetPlayback();
      player.setBindings('u9',{dodge:'hit'});
      const wrongCategoryPlayed=player.playReaction({targetId:'u9',hit:{success:false}});
      player.frame(1520,{speed:1,status:'running'});
      const wrongCategoryClip=replacement.querySelector('[data-paperdoll-unit="u9"]').getAttribute('data-paperdoll-clip');
      player.setBindings('u9',{dodge:'reaction'});
      const legacyPlayed=player.playReaction({targetId:'u9',hit:{success:false}});
      player.frame(1530,{speed:1,status:'running'});
      const legacyClip=replacement.querySelector('[data-paperdoll-unit="u9"]').getAttribute('data-paperdoll-clip');
      player.resetPlayback();
      units[9].config.stunned=true;
      player.syncUnits(units,{width:800,height:400,actors});
      player.frame(1540,{speed:1,status:'running'});
      const controlledNode=replacement.querySelector('[data-paperdoll-unit="u9"]');
      const controlledClip=controlledNode.getAttribute('data-paperdoll-clip');
      const controlledStatus=controlledNode.getAttribute('data-paperdoll-status');
      const controlledAnimated=controlledNode.classList.contains('paperdoll-status-animated');
      units[9].config.stunned=false;
      player.syncUnits(units,{width:800,height:400,actors});
      player.frame(1545,{speed:1,status:'running'});
      const releasedNode=replacement.querySelector('[data-paperdoll-unit="u9"]');
      const releasedClip=releasedNode.getAttribute('data-paperdoll-clip');
      const releasedStatus=releasedNode.getAttribute('data-paperdoll-status');
      units[9].config.stunned=true;
      units[9].runtime.state='downed';
      player.syncUnits(units,{width:800,height:400,actors});
      player.frame(1550,{speed:1,status:'running'});
      const downedNode=replacement.querySelector('[data-paperdoll-unit="u9"]');
      const downedClip=downedNode.getAttribute('data-paperdoll-clip');
      const downedStatus=downedNode.getAttribute('data-paperdoll-status');
      const downedVisual={filter:getComputedStyle(downedNode).filter,
        className:downedNode.classList.contains('downed'),
        weaponInside:downedNode.querySelector('.paperdoll-battle-weapon')?.closest('[data-paperdoll-unit]')===downedNode,
        authoredWeaponFill:downedNode.querySelector('.paperdoll-battle-weapon rect')?.getAttribute('fill')};
      downedNode.classList.add('dying-hit-flash');
      const flashAnimation=downedNode.getAnimations().find(animation=>animation.animationName==='paperdoll-dying-hit-flash');
      const flashDuration=Number(flashAnimation?.effect?.getComputedTiming().duration)||0;
      if(flashAnimation){flashAnimation.pause();flashAnimation.currentTime=flashDuration*.45;}
      const dyingFlashVisual={animationName:getComputedStyle(downedNode).animationName,
        iterationCount:getComputedStyle(downedNode).animationIterationCount,
        midFilter:getComputedStyle(downedNode).filter,
        weaponInside:downedNode.querySelector('.paperdoll-battle-weapon')?.closest('[data-paperdoll-unit]')===downedNode};
      if(flashAnimation)flashAnimation.currentTime=flashDuration;
      const dyingFlashRestored=getComputedStyle(downedNode).filter;
      flashAnimation?.cancel();
      downedNode.classList.remove('dying-hit-flash');
      player.frame(2000,{speed:20,status:'running'});
      const downedEnd=replacement.querySelector('[data-paperdoll-unit="u9"]').innerHTML;
      player.frame(2010,{speed:20,status:'running'});
      const downedHeld=replacement.querySelector('[data-paperdoll-unit="u9"]').innerHTML===downedEnd;
      units[9].runtime.state='dead';
      player.syncUnits(units,{width:800,height:400,actors});
      player.frame(2020,{speed:1,status:'running'});
      const deadNode=replacement.querySelector('[data-paperdoll-unit="u9"]');
      const deadClip=deadNode.getAttribute('data-paperdoll-clip');
      const deadStatus=deadNode.getAttribute('data-paperdoll-status');
      const deadVisual={filter:getComputedStyle(deadNode).filter,
        className:deadNode.classList.contains('dead'),
        weaponInside:deadNode.querySelector('.paperdoll-battle-weapon')?.closest('[data-paperdoll-unit]')===deadNode};
      units[9].config.paperdoll.dead='hit';
      player.syncUnits(units,{width:800,height:400,actors});
      player.frame(2025,{speed:1,status:'running'});
      const deadFallbackNode=replacement.querySelector('[data-paperdoll-unit="u9"]');
      const deadFallback=deadFallbackNode.getAttribute('data-paperdoll-clip')==='stance'
        &&deadFallbackNode.getAttribute('transform')?.startsWith('rotate(')
        &&!deadFallbackNode.classList.contains('paperdoll-status-animated');
      units[9].runtime.state='standing';
      units[9].config.stunned=false;
      player.syncUnits(units,{width:800,height:400,actors});
      player.frame(2030,{speed:1,status:'running'});
      const revivedNode=replacement.querySelector('[data-paperdoll-unit="u9"]');
      const revivedClip=revivedNode.getAttribute('data-paperdoll-clip');
      const revivedVisual={filter:getComputedStyle(revivedNode).filter,
        downed:revivedNode.classList.contains('downed'),dead:revivedNode.classList.contains('dead')};
      player.resetPlayback();
      const atRest=player.positions().find(item=>item.unitId==='u0');
      player.playAction({actorId:'u0',targetId:'u13',executionId:'travel',source:'basic_main'});
      player.frame(1600,{speed:1,status:'running',
        presentation:{executionId:'travel',elapsedMs:500,durationMs:1000}});
      const nearB=player.positions().find(item=>item.unitId==='u0');
      const movingNode=replacement.querySelector('[data-paperdoll-unit="u0"]');
      const movingHead={x:Number(movingNode.querySelector('.paperdoll-battle-head').getAttribute('cx')),
        y:Number(movingNode.querySelector('.paperdoll-battle-head').getAttribute('cy'))};
      const foreground=[...replacement.querySelector('.paperdoll-battle-canvas').children]
        .filter(node=>node.hasAttribute('data-paperdoll-unit')).at(-1)?.getAttribute('data-paperdoll-unit');
      const impactPoint=impacts.find(item=>item.executionId==='travel')?.point;
      const contactTargetBounds=visibleBodyBounds('u13');
      player.frame(1700,{speed:1,status:'paused',
        presentation:{executionId:'travel',elapsedMs:500,durationMs:1000}});
      const pausedPosition=player.positions().find(item=>item.unitId==='u0');
      player.frame(1800,{speed:20,status:'running',
        presentation:{executionId:'travel',elapsedMs:1000,durationMs:1000}});
      const returned=player.positions().find(item=>item.unitId==='u0');
      player.completeAction({actorId:'u0',executionId:'travel',durationMs:1000});
      const afterComplete=player.positions().find(item=>item.unitId==='u0');
      player.resetPlayback();
      player.playAction({actorId:'u13',targetId:'u0',executionId:'enemy-travel',source:'basic_main'});
      player.frame(1900,{speed:1,status:'running',
        presentation:{executionId:'enemy-travel',elapsedMs:500,durationMs:1000}});
      const enemyTravel=player.positions().find(item=>item.unitId==='u13');
      const enemyImpactPoint=impacts.find(item=>item.executionId==='enemy-travel')?.point;
      const enemyTargetBounds=visibleBodyBounds('u0');
      player.resetPlayback();
      player.setBindings('u1',{attack:'attack_no_point'});
      player.playAction({actorId:'u1',targetId:'u13',executionId:'no-point',source:'basic_main'});
      player.frame(2000,{speed:1,status:'running',
        presentation:{executionId:'no-point',elapsedMs:500,durationMs:1000}});
      const noPointTravel=player.positions().find(item=>item.unitId==='u1');
      player.resetPlayback();
      player.setBindings('u1',{attack:'attack_ranged'});
      const rangedPlan=player.planFor({actor:units[1],targetId:'u13',segments:[{markerId:'impact'}]});
      player.playAction({actorId:'u1',targetId:'u13',executionId:'ranged',source:'basic_main'});
      player.frame(2050,{speed:1,status:'running',
        presentation:{executionId:'ranged',elapsedMs:500,durationMs:1000}});
      const rangedTravel=player.positions().find(item=>item.unitId==='u1');
      const rangedPoint=impacts.find(item=>item.executionId==='ranged')?.point;
      player.playReaction({actorId:'u1',targetId:'u13',executionId:'ranged',
        hit:{success:false},impactAtMs:500,segmentIndex:0});
      player.frame(2060,{speed:1,status:'running',
        presentation:{executionId:'ranged',elapsedMs:500,attackElapsedMs:500,
          attackDurationMs:1000,durationMs:1400,phase:'reaction',
          reactionElapsedMs:0,reactionDurationMs:400}});
      const rangedReaction=replacement.querySelector('[data-paperdoll-unit="u13"]')
        .getAttribute('data-paperdoll-clip');
      const rangedFrozen=player.positions().find(item=>item.unitId==='u1');
      player.resetPlayback();
      player.setBindings('u1',{attack:'attack_two_points'});
      player.playAction({actorId:'u1',targetId:'u13',executionId:'two-points',source:'basic_main'});
      player.frame(2100,{speed:1,status:'running',
        presentation:{executionId:'two-points',elapsedMs:500,durationMs:1000}});
      player.frame(2200,{speed:1,status:'running',
        presentation:{executionId:'two-points',elapsedMs:700,durationMs:1000}});
      const twoPointImpacts=impacts.filter(item=>item.executionId==='two-points').map(item=>item.point);
      const twoPointTargetBounds=visibleBodyBounds('u13');
      player.resetPlayback();
      player.setBindings('u1',{attack:'attack_mixed_points'});
      player.playAction({actorId:'u1',targetId:'u13',executionId:'mixed-points',source:'basic_main'});
      player.frame(2230,{speed:1,status:'running',
        presentation:{executionId:'mixed-points',elapsedMs:500,durationMs:1000}});
      const mixedFirst=player.positions().find(item=>item.unitId==='u1');
      player.frame(2250,{speed:1,status:'running',
        presentation:{executionId:'mixed-points',elapsedMs:700,durationMs:1000}});
      const mixedSecond=player.positions().find(item=>item.unitId==='u1');
      const mixedImpacts=impacts.filter(item=>item.executionId==='mixed-points').map(item=>item.point);
      player.resetPlayback();
      player.frame(2300,{speed:1,status:'running'});
      player.playAction({actorId:'u1',targetId:'u13',executionId:'freeze-two',source:'basic_main'});
      player.setBindings('u13',{dodge:'hit'});
      player.playReaction({actorId:'u1',targetId:'u13',executionId:'freeze-two',
        hit:{success:false},impactAtMs:500,segmentIndex:0});
      const staged=(elapsedMs,attackElapsedMs,phase,reactionElapsedMs=0)=>({
        executionId:'freeze-two',elapsedMs,attackElapsedMs,attackDurationMs:1000,
        durationMs:1400,phase,reactionElapsedMs,reactionDurationMs:400});
      player.frame(2400,{speed:1,status:'running',
        presentation:staged(500,500,'reaction',0)});
      const firstFreeze=player.positions().find(item=>item.unitId==='u1');
      const frozenActor=replacement.querySelector('[data-paperdoll-unit="u1"]');
      const firstFreezeHtml=frozenActor.innerHTML;
      const firstDodgePoint=impacts.find(item=>item.executionId==='freeze-two')?.point;
      player.frame(2500,{speed:1,status:'running',
        presentation:staged(700,500,'reaction',200)});
      const midFreeze=player.positions().find(item=>item.unitId==='u1');
      const midFreezeHtml=frozenActor.innerHTML;
      const dodgeRetreat=player.positions().find(item=>item.unitId==='u13');
      const dodgeSnapshotClip=replacement.querySelector('[data-paperdoll-unit="u13"]')
        .getAttribute('data-paperdoll-clip');
      const retreatBounds=visibleBodyBounds('u13');
      const impactsDuringDodge=impacts.filter(item=>item.executionId==='freeze-two').length;
      player.frame(2600,{speed:1,status:'running',
        presentation:staged(900,500,'attack',400)});
      player.frame(2700,{speed:1,status:'running',
        presentation:staged(1000,600,'attack')});
      const resumedAttack=player.positions().find(item=>item.unitId==='u1');
      const resumedActorHtml=frozenActor.innerHTML;
      player.frame(2800,{speed:1,status:'running',
        presentation:staged(1100,700,'reaction',0)});
      const impactsAfterResume=impacts.filter(item=>item.executionId==='freeze-two').length;
      player.frame(2900,{speed:1,status:'running',
        presentation:staged(1400,1000,'attack')});
      const freezeReturn=player.positions().find(item=>item.unitId==='u1');
      player.resetPlayback();
      player.setBindings('u0',{attack:''});
      player.setBindings('u13',{dodge:'dodge'});
      player.frame(3000,{speed:1,status:'running'});
      const invisiblePlan=player.planFor({actor:units[0],targetId:'u13',segments:[{}]});
      const invisibleAction=player.playAction({actorId:'u0',targetId:'u13',
        executionId:'invisible',source:'basic_main'});
      library=JSON.parse(JSON.stringify(library));
      library.timelineActions.find(item=>item.id==='dodge').timeline.duration=100;
      await player.load();
      const invisibleReactionQueued=player.playReaction({actorId:'u0',targetId:'u13',
        executionId:'invisible',hit:{success:false},impactAtMs:300,segmentIndex:0});
      const invisibleStage=(elapsedMs,attackElapsedMs,phase,reactionElapsedMs=0)=>({
        executionId:'invisible',elapsedMs,attackElapsedMs,attackDurationMs:600,
        durationMs:1000,phase,reactionElapsedMs,reactionDurationMs:400});
      player.frame(3100,{speed:1,status:'running',
        presentation:invisibleStage(200,200,'attack')});
      const invisibleBeforeImpact=replacement.querySelector('[data-paperdoll-unit="u13"]')
        .getAttribute('data-paperdoll-clip');
      player.frame(3200,{speed:1,status:'running',
        presentation:invisibleStage(300,300,'reaction')});
      const invisibleAtImpact=replacement.querySelector('[data-paperdoll-unit="u13"]')
        .getAttribute('data-paperdoll-clip');
      player.frame(3300,{speed:1,status:'running',
        presentation:invisibleStage(500,300,'reaction',200)});
      const invisibleMidReaction=replacement.querySelector('[data-paperdoll-unit="u13"]')
        .getAttribute('data-paperdoll-clip');
      const invisibleRetreat=player.positions().find(item=>item.unitId==='u13');
      const invisibleAttackerClip=replacement.querySelector('[data-paperdoll-unit="u0"]')
        .getAttribute('data-paperdoll-clip');
      player.frame(3400,{speed:1,status:'running',
        presentation:invisibleStage(700,300,'attack',400)});
      const invisibleAfterReaction=replacement.querySelector('[data-paperdoll-unit="u13"]')
        .getAttribute('data-paperdoll-clip');
      player.completeAction({actorId:'u0',executionId:'invisible',durationMs:1000});
      player.dispose();
      let savedContact=null;
      if(savedLibrary){
        const active=savedLibrary.timelineActions.find(item=>item.category==='active'
          && item.timeline.markers?.filter(marker=>marker.kind==='impact'
            && marker.payload?.point?.space==='actor_local').length>=2);
        const stance=savedLibrary.timelineActions.find(item=>item.category==='stance');
        if(!active||!stance)throw new Error('Saved PRO library needs a stance and two purple points');
        const savedImpacts=[];
        const savedPlayer=window.Paperdoll2Battle.create({stage:replacement,
          native:{loadPaperdoll2:async()=>({library:savedLibrary,revision:1})},
          core:window.Paperdoll2Core,onImpact:event=>savedImpacts.push(event)});
        await savedPlayer.load();
        savedPlayer.syncUnits(units,{width:800,height:400,actors});
        savedPlayer.setBindings('u0',{stance:stance.id,attack:active.id});
        savedPlayer.setBindings('u13',{stance:stance.id});
        savedPlayer.frame(0,{speed:1,status:'running'});
        savedPlayer.playAction({actorId:'u0',targetId:'u13',executionId:'saved-contact'});
        const markers=active.timeline.markers.filter(marker=>marker.kind==='impact'
          && marker.payload?.point?.space==='actor_local').slice(0,2);
        for(const [index,marker] of markers.entries()){
          const atMs=Math.ceil(active.timeline.duration*marker.u
            /window.Paperdoll2Core.TIMELINE_BASIS/(active.timeline.playback?.speed||1))+1;
          savedPlayer.frame(2300+index*100,{speed:1,status:'running',
            presentation:{executionId:'saved-contact',elapsedMs:atMs,durationMs:2000}});
        }
        savedContact={name:active.name,
          points:savedImpacts.filter(item=>item.executionId==='saved-contact').map(item=>item.point),
          targetBounds:visibleBodyBounds('u13')};
        savedPlayer.dispose();
      }
      return {before,after,first,markerTypes,hitCount,pauseStable,segmentAt600,segmentAt900,hitsAt20,hitsAt600,
        completed,nextAction,dodgePlayed,dodgeClip,parryPlayed,parryClip,
        wrongCategoryPlayed,wrongCategoryClip,legacyPlayed,legacyClip,
        controlledClip,controlledStatus,controlledAnimated,releasedClip,releasedStatus,
        downedClip,downedStatus,downedHeld,deadClip,deadStatus,deadFallback,revivedClip,
        downedVisual,dyingFlashVisual,dyingFlashRestored,deadVisual,revivedVisual,
        atRest,nearB,movingHead,foreground,impactPoint,contactTargetBounds,
        pausedPosition,returned,afterComplete,enemyTravel,enemyImpactPoint,enemyTargetBounds,
        noPointTravel,rangedPlan,rangedTravel,rangedPoint,rangedReaction,rangedFrozen,
        twoPointImpacts,twoPointTargetBounds,mixedFirst,mixedSecond,mixedImpacts,savedContact,
        firstFreeze,midFreeze,firstFreezeHtml,midFreezeHtml,firstDodgePoint,
        dodgeRetreat,dodgeSnapshotClip,retreatBounds,impactsDuringDodge,resumedAttack,resumedActorHtml,
        impactsAfterResume,freezeReturn,invisiblePlan,invisibleAction,invisibleReactionQueued,
        invisibleBeforeImpact,invisibleAtImpact,invisibleMidReaction,invisibleRetreat,
        invisibleAttackerClip,invisibleAfterReaction};
    })()`);
    assert.equal(actual.before.figures,18);
    assert.equal(actual.before.bones,180);
    assert.equal(actual.before.weapons,18);
    assert.ok(actual.before.allyHeadY>80 && actual.before.allyHeadY<185,
      'saved pose.y must not displace the whole figure below its anchor');
    assert.match(actual.before.allyWeaponTransform,/scale\([0-9.]+ [0-9.]+\)/);
    assert.match(actual.before.enemyWeaponTransform,/scale\(-[0-9.]+ [0-9.]+\)/);
    assert.deepEqual(actual.after,{figures:18,bones:180,weapons:18});
    assert.equal(actual.first.impacts[0].atMs,500);
    assert.equal(actual.hitCount,1);
    assert.equal(actual.pauseStable,true);
    assert.equal(actual.segmentAt600,'1');
    assert.equal(actual.segmentAt900,null);
    assert.equal(actual.hitsAt20,1);
    assert.equal(actual.hitsAt600,2);
    assert.equal(actual.completed,true);
    assert.deepEqual(actual.nextAction,{old:'stance',current:'attack',impacts:2});
    assert.deepEqual({dodgePlayed:actual.dodgePlayed,dodgeClip:actual.dodgeClip,
      parryPlayed:actual.parryPlayed,parryClip:actual.parryClip,
      wrongCategoryPlayed:actual.wrongCategoryPlayed,wrongCategoryClip:actual.wrongCategoryClip,
      legacyPlayed:actual.legacyPlayed,legacyClip:actual.legacyClip},
      {dodgePlayed:true,dodgeClip:'dodge',parryPlayed:true,parryClip:'parry',
        wrongCategoryPlayed:false,wrongCategoryClip:'stance',legacyPlayed:true,legacyClip:'reaction'});
    assert.deepEqual({controlledClip:actual.controlledClip,controlledStatus:actual.controlledStatus,
      controlledAnimated:actual.controlledAnimated,releasedClip:actual.releasedClip,
      releasedStatus:actual.releasedStatus,downedClip:actual.downedClip,
      downedStatus:actual.downedStatus,downedHeld:actual.downedHeld,deadClip:actual.deadClip,
      deadStatus:actual.deadStatus,deadFallback:actual.deadFallback,revivedClip:actual.revivedClip},
    {controlledClip:'controlled',controlledStatus:'controlled',controlledAnimated:true,
      releasedClip:'stance',releasedStatus:null,downedClip:'downed',downedStatus:'downed',
      downedHeld:true,deadClip:'dead',deadStatus:'dead',deadFallback:true,revivedClip:'stance'});
    assert.deepEqual(actual.downedVisual,{filter:'brightness(0) invert(0.32)',
      className:true,weaponInside:true,authoredWeaponFill:'purple'});
    assert.equal(actual.dyingFlashVisual.animationName,'paperdoll-dying-hit-flash');
    assert.equal(actual.dyingFlashVisual.iterationCount,'1');
    assert.notEqual(actual.dyingFlashVisual.midFilter,'brightness(0) invert(0.32)',
      '倒地人物与武器应一起短暂转成红色滤镜');
    assert.doesNotMatch(actual.dyingFlashVisual.midFilter,/drop-shadow|blur\(/,
      '濒死闪烁不发光');
    assert.equal(actual.dyingFlashVisual.weaponInside,true);
    assert.equal(actual.dyingFlashRestored,'brightness(0) invert(0.32)',
      '闪烁结束应恢复倒地深灰');
    assert.deepEqual(actual.deadVisual,{filter:'brightness(0) invert(0.32)',
      className:true,weaponInside:true});
    assert.deepEqual(actual.revivedVisual,{filter:'none',downed:false,dead:false});
    assert.equal(actual.atRest.dx,0);
    assert.equal(actual.atRest.dy,0);
    assert.ok(actual.nearB.root.x>actual.atRest.root.x,'ally approaches the target');
    assert.ok(actual.nearB.root.x<384,'attacker does not rush through the target center');
    assert.ok(Math.abs(actual.movingHead.x-actual.before.allyHeadX-actual.nearB.dx)<.01);
    assert.ok(Math.abs(actual.movingHead.y-actual.before.allyHeadY-actual.nearB.dy)<.01);
    assert.equal(actual.foreground,'u0');
    assert.ok(Math.abs(actual.impactPoint.x-actual.contactTargetBounds.left)<2,
      'purple point vertical line reaches the near edge of the target body, excluding its weapon');
    assert.ok(Math.abs(actual.impactPoint.x-(actual.nearB.root.x+.7*70))<.01);
    assert.ok(Math.abs(actual.impactPoint.y-actual.nearB.root.y)<.01);
    assert.deepEqual(actual.pausedPosition,actual.nearB);
    assert.ok(Math.abs(actual.returned.dx)<.01);
    assert.ok(Math.abs(actual.returned.dy)<.01);
    assert.equal(actual.afterComplete.dx,0);
    assert.equal(actual.afterComplete.dy,0);
    assert.deepEqual(actual.markerTypes,
      {attack:'melee',attack_ranged:'ranged',attack_no_point:null},
      'catalog labels old positioned impacts as melee and leaves old time-only impacts untyped');
    assert.ok(actual.enemyTravel.dx<0,'enemy action mirrors the A-to-B path');
    assert.ok(Math.abs(actual.enemyImpactPoint.x-actual.enemyTargetBounds.right)<2,
      'enemy purple point reaches the near edge of the ally body');
    assert.ok(Math.abs(actual.enemyImpactPoint.x-(actual.enemyTravel.root.x-.7*110))<.01);
    assert.ok(Math.abs(actual.noPointTravel.root.x-(126+(384-126)*.9))<.01,
      'a clip without a valid purple point keeps its authored A-to-B position');
    assert.equal(actual.rangedPlan.impacts[0].atMs,500,
      'a ranged impact keeps the same scheduled settlement time');
    assert.ok(Math.abs(actual.rangedTravel.root.x-actual.noPointTravel.root.x)<.01,
      'a ranged impact keeps the authored actor position');
    assert.ok(Math.abs(actual.rangedPoint.x-(actual.rangedTravel.root.x+.7*70))<.01,
      'a ranged impact reports the authored point without body-edge correction');
    assert.equal(actual.rangedReaction,'dodge',
      'a ranged impact still plays the result reaction');
    assert.deepEqual(actual.rangedFrozen,actual.rangedTravel,
      'the ranged attacker holds its authored frame during the reaction');
    assert.equal(actual.twoPointImpacts.length,2);
    for (const point of actual.twoPointImpacts)
      assert.ok(Math.abs(point.x-actual.twoPointTargetBounds.left)<2,
        'each purple point in a two-hit action contacts the target near edge');
    assert.equal(actual.mixedImpacts.length,2);
    assert.ok(Math.abs(actual.mixedImpacts[0].x-actual.twoPointTargetBounds.left)<2,
      'a melee point still contacts the target in a mixed action');
    assert.ok(Math.abs(actual.mixedFirst.root.x-actual.noPointTravel.root.x)>10,
      'the first melee point receives a visible contact correction');
    assert.ok(Math.abs(actual.mixedSecond.root.x-actual.noPointTravel.root.x)<.01,
      'the following ranged point clears the preceding melee correction');
    assert.ok(Math.abs(actual.mixedImpacts[1].x-(actual.mixedSecond.root.x+.9*70))<.01,
      'the mixed ranged point reports its uncorrected authored location');
    assert.deepEqual(actual.midFreeze,actual.firstFreeze,
      'attacker root and HUD anchor stay at the first impact during the dodge');
    assert.equal(actual.midFreezeHtml,actual.firstFreezeHtml,
      'attacker pose and attachments stay on the exact impact frame');
    assert.equal(actual.impactsDuringDodge,1,
      'the second attack point does not fire while the dodge plays');
    assert.ok(actual.dodgeRetreat.root.x>actual.dodgeRetreat.anchor.x+10,
      'the target can move away during its dodge');
    assert.equal(actual.dodgeSnapshotClip,'dodge',
      'the reaction clip is locked when the attack starts');
    assert.ok(actual.retreatBounds.left>actual.firstDodgePoint.x+10,
      'the frozen attack point does not chase the dodging target body');
    assert.notEqual(actual.resumedActorHtml,actual.firstFreezeHtml,
      'the attack timeline resumes after the reaction');
    assert.notDeepEqual(actual.resumedAttack,actual.firstFreeze,
      'the attacker resumes its authored movement after the reaction');
    assert.equal(actual.impactsAfterResume,2,
      'the next attack point fires only after the first reaction');
    assert.ok(Math.abs(actual.freezeReturn.dx)<.01);
    assert.ok(Math.abs(actual.freezeReturn.dy)<.01);
    assert.equal(actual.invisiblePlan.attackDurationMs,600);
    assert.equal(actual.invisiblePlan.reactionDurationsByTarget.u13.dodge,400);
    assert.equal(actual.invisibleAction,false,
      'an unbound attack still uses the simulator fallback presentation');
    assert.equal(actual.invisibleReactionQueued,true);
    assert.equal(actual.invisibleBeforeImpact,'stance',
      'the reaction waits for its actual impactAtMs even without an attack clip');
    assert.equal(actual.invisibleAtImpact,'dodge');
    assert.equal(actual.invisibleMidReaction,'dodge',
      'the action-start reaction snapshot keeps its 400 ms duration after a library edit');
    assert.ok(actual.invisibleRetreat.root.x>actual.invisibleRetreat.anchor.x+10);
    assert.equal(actual.invisibleAttackerClip,'stance');
    assert.equal(actual.invisibleAfterReaction,'stance');
    if (savedLibrary) {
      assert.equal(actual.savedContact.points.length,2);
      for (const point of actual.savedContact.points)
        assert.ok(Math.abs(point.x-actual.savedContact.targetBounds.left)<2,
          'each saved PRO purple point contacts the target body edge');
      console.log('Saved PRO action body-edge contact:',actual.savedContact.name,
        actual.savedContact.points.map(point=>({x:point.x,
          edge:actual.savedContact.targetBounds.left})));
    }
    console.log('Paperdoll PRO battle renderer: 18 actors, mirrored body-edge contact, two impact points, first-hit freeze, dodge retreat, reaction queue, engine timing and stage remount passed');
    await win.close();
    app.quit();
  } catch (error) {
    console.error(error.stack || error);
    if (win && !win.isDestroyed()) await win.close();
    app.exit(1);
  }
});
