// Run with Electron. Reaction retreat keeps the defender's ground row while
// authored vertical motion and target-anchored effects keep their own meaning.
'use strict';

const {app, BrowserWindow} = require('electron');
const fs = require('node:fs/promises');
const fsSync = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const Core = require('../assets/paperdoll2/paperdoll2-core');

const profile = fsSync.mkdtempSync(path.join(os.tmpdir(), 'mud-paperdoll-reaction-row-'));
app.setPath('userData', profile);

app.whenReady().then(async () => {
  let win;
  try {
    const frame = (id, u, progress, vertical = 0) => ({
      id, u, ...Core.snapshot(Core.base),
      position:{progress, lateral:0, vertical}, transition:Core.normalizeTransition()
    });
    const reaction = (id, vertical = 0) => {
      const timeline = Core.defaultTimeline();
      timeline.duration = 100;
      timeline.frames = [frame(`${id}_start`, 0, 0),
        frame(`${id}_middle`, 5000, -.1, vertical),
        frame(`${id}_end`, 10000, 0)];
      return timeline;
    };
    const stance = Core.defaultTimeline();
    stance.duration = 100;
    stance.frames = [frame('stance_start', 0, 0), frame('stance_end', 10000, 0)];
    const hit = reaction('hit', .2);
    hit.effects = [Core.normalizeTimelineEffectClip({
      id:'reaction_fx', name:'目标参照特效', assetId:'svg_effect', anchor:'target',
      layer:'front', condition:{outcome:'always'}, frames:[
        {u:0, anchor:'target', transform:{x:0,y:0,pathProgress:0}, opacity:1},
        {u:10000, anchor:'target', transform:{x:0,y:0,pathProgress:0}, opacity:1}
      ]
    })];
    const dodge = reaction('dodge');
    const parry = reaction('parry', -.1);
    const rootDodge = reaction('root_dodge');
    rootDodge.frames.forEach(item => {item.position = {progress:0,lateral:0,vertical:0};});
    rootDodge.rootMotion = {mode:'target_relative', basis:'body_height', points:[
      {u:0, progress:0, lateral:0, vertical:0, transition:Core.normalizeTransition()},
      {u:5000, progress:-.1, lateral:0, vertical:0, transition:Core.normalizeTransition()},
      {u:10000, progress:0, lateral:0, vertical:0, transition:Core.normalizeTransition()}
    ]};
    const library = Core.defaultLibrary();
    library.timelineActions = [
      {id:'stance', name:'站姿', category:'stance', parentId:null, timeline:stance},
      Core.normalizeHitReactionAction({id:'hit', name:'受击', category:'hit', parentId:null, timeline:hit}),
      {id:'dodge', name:'闪避', category:'dodge', parentId:null, timeline:dodge},
      {id:'parry', name:'招架', category:'parry', parentId:null, timeline:parry},
      {id:'root_dodge', name:'根部位移闪避', category:'dodge', parentId:null, timeline:rootDodge}
    ];
    library.activeTimelineId = 'hit';
    library.timeline = Core.copy(library.timelineActions.find(action=>action.id==='hit').timeline);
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
    const actual = await win.webContents.executeJavaScript(`(async () => {
      const library = ${JSON.stringify(library)};
      const native = {loadPaperdoll2:async()=>({library,revision:1}),
        loadPaperdoll2Asset:async()=>({id:'svg_effect',kind:'timeline_effect',
          svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="5"/></svg>',
          viewBox:[0,0,10,10],pivot:{x:.5,y:.5}})};
      const player = window.Paperdoll2Battle.create({stage:document.getElementById('stage'),native});
      await player.load();
      const units = [
        {config:{id:'a',team:'ally',paperdoll:{stance:'stance'}},runtime:{hp:100,alive:true}},
        {config:{id:'b',team:'enemy',paperdoll:{stance:'stance',hit:'hit',dodge:'dodge',parry:'parry'}},
          runtime:{hp:100,alive:true}}
      ];
      const anchors = new Map();
      const geometry = () => ({width:800,height:400,actors:anchors});
      const shadow = id => {
        const node=document.querySelector('[data-paperdoll-shadow-unit="'+id+'"]');
        return {x:Number(node.getAttribute('cx')),y:Number(node.getAttribute('cy'))};
      };
      const effectAnchor = () => {
        const transform=document.querySelector('[data-effect-id="reaction_fx"]')?.getAttribute('transform');
        const match=/^translate\\(([-+0-9.eE]+)[ ,]([-+0-9.eE]+)/.exec(transform||'');
        return match ? {x:Number(match[1]),y:Number(match[2])} : null;
      };
      const run = (role, attackerX, attackerY, defenderX, defenderY, dodgeClip='dodge') => {
        player.resetPlayback();
        anchors.set('a',{x:attackerX,y:attackerY,bodyHeight:100,facing:attackerX<defenderX?1:-1});
        anchors.set('b',{x:defenderX,y:defenderY,bodyHeight:100,facing:attackerX<defenderX?-1:1});
        units[1].config.paperdoll.dodge=dodgeClip;
        player.syncUnits(units,geometry());
        player.frame(0,{speed:1,status:'running'});
        const result={actorId:'a',targetId:'b',hit:{success:role!=='dodge'},
          parry:{success:role==='parry'}};
        if (!player.playReaction(result)) throw new Error('reaction did not start: '+role);
        player.frame(0,{speed:1,status:'running'});
        player.frame(role==='hit'?65:50,{speed:1,status:'running'});
        return {root:player.positions().find(item=>item.unitId==='b').root,
          ground:shadow('b'),effect:effectAnchor()};
      };
      const above = {
        hit:run('hit',100,200,500,300),
        dodge:run('dodge',100,200,500,300),
        parry:run('parry',100,200,500,300),
        rootDodge:run('dodge',100,200,500,300,'root_dodge')
      };
      const below = run('hit',100,380,500,300);
      const sameRow = run('hit',100,300,500,300);
      const mirrored = run('dodge',700,200,300,300);
      player.dispose();
      return {above,below,sameRow,mirrored};
    })()`);

    const near = (value, expected, label) => assert.ok(Math.abs(value-expected)<.02,
      `${label}: expected ${expected}, got ${value}`);
    for (const [name, item] of Object.entries(actual.above)) {
      near(item.root.x,540,`${name} horizontal retreat`);
      near(item.ground.x,540,`${name} shadow horizontal retreat`);
      near(item.ground.y,300,`${name} ground stays on defender row`);
    }
    near(actual.above.hit.root.y,280,'upward hit keeps its authored lift');
    near(actual.above.dodge.root.y,300,'dodge has no un-authored Y displacement');
    near(actual.above.parry.root.y,310,'explicit downward parry still moves down');
    near(actual.above.rootDodge.root.y,300,'target-relative root motion retreats horizontally');
    near(actual.above.hit.effect?.x,100,'target effect still refers to real attacker X');
    near(actual.above.hit.effect?.y,200,'target effect still refers to real attacker Y');
    near(actual.below.ground.y,300,'attacker below does not pull defender upward');
    near(actual.below.root.y,280,'attacker below keeps authored lift');
    near(actual.sameRow.ground.y,300,'same-row ground unchanged');
    near(actual.sameRow.root.y,280,'same-row authored lift unchanged');
    near(actual.mirrored.ground.x,260,'mirrored retreat moves away from attacker');
    near(actual.mirrored.ground.y,300,'mirrored retreat keeps defender row');
    console.log('paperdoll reaction-row Electron interaction passed');
    app.exit(0);
  } catch (error) {
    console.error(error);
    app.exit(1);
  } finally {
    await fs.rm(profile,{recursive:true,force:true}).catch(()=>{});
  }
});
