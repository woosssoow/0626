// Run with Electron. Uses an isolated library and planning profile.
'use strict';

const {app, BrowserWindow, ipcMain} = require('electron');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const Core = require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage} = require('../paperdoll2-storage');

app.setPath('userData', path.join(os.tmpdir(), 'mud-combat-paperdoll-integration-test'));

function clip(id, category, impactIds = [], travel = false) {
  const timeline = Core.defaultTimeline();
  timeline.name = id;
  timeline.duration = 1000;
  if (travel) timeline.frames.push({id:`${id}_approach`, u:5000,
    ...Core.snapshot(Core.base), position:{progress:.82,lateral:0,vertical:0}});
  timeline.frames.push({id:`${id}_end`, u:10000,
    ...Core.snapshot(Core.base), position:{progress:0,lateral:0,vertical:0}});
  timeline.markers = impactIds.map((markerId, index) => ({
    id:markerId, name:markerId, kind:'impact', u:(index + 1) * 3000, payload:{}
  }));
  return {id, name:id, category, parentId:null, timeline};
}

app.whenReady().then(async () => {
  let win;
  try {
    const storage = process.env.MUD_PRO_STORAGE_DIR ? new Paperdoll2Storage(process.env.MUD_PRO_STORAGE_DIR) : null;
    let library, revision = 1;
    if (storage) {
      const saved = await storage.read(); // Read only: storage.load() may migrate old data.
      library = saved.library;
      revision = saved.revision;
    } else {
      library = Core.defaultLibrary();
      library.timelineActions = [
        clip('stance_a', 'stance'), clip('attack_a', 'active', ['hit_1','hit_2'], true),
        clip('attack_b', 'active', ['hit_b']), clip('hit_a', 'hit'),
        clip('dodge_a', 'dodge'), clip('parry_a', 'parry'),
        clip('downed_a', 'downed'), clip('dead_a', 'dead'), clip('controlled_a', 'controlled'),
        clip('reaction_old', 'reaction')
      ];
      library.activeTimelineId = 'attack_a';
      library.timeline = Core.copy(library.timelineActions[1].timeline);
      Core.validateLibrary(library);
    }
    const stanceId = library.timelineActions.find(item => item.category === 'stance')?.id;
    const attack = library.timelineActions.find(item => item.category === 'active' && item.timeline.markers?.filter(marker => marker.kind === 'impact').length >= 2);
    const attackId = attack?.id;
    const otherAttackId = library.timelineActions.find(item => item.category === 'active' && item.id !== attackId)?.id;
    const hitId = library.timelineActions.find(item => item.category === 'hit')?.id || '';
    const dodgeId = library.timelineActions.find(item => item.category === 'dodge')?.id || '';
    const parryId = library.timelineActions.find(item => item.category === 'parry')?.id || '';
    const downedId = library.timelineActions.find(item => item.category === 'downed')?.id || '';
    const deadId = library.timelineActions.find(item => item.category === 'dead')?.id || '';
    const controlledId = library.timelineActions.find(item => item.category === 'controlled')?.id || '';
    const legacyReactionId = library.timelineActions.find(item => item.category === 'reaction')?.id || '';
    const markerIds = attack?.timeline.markers?.filter(marker => marker.kind === 'impact').slice(0,2).map(marker => marker.id);
    assert(stanceId && attackId && otherAttackId && markerIds?.length === 2);
    if (!storage) assert(hitId && dodgeId && parryId && downedId && deadId && controlledId && legacyReactionId);
    ipcMain.handle('paperdoll2:load', async () => ({revision, library}));
    ipcMain.handle('paperdoll2:assets:list', async (_, kind) => ({assets:storage ? await storage.listAssets(kind) : []}));
    ipcMain.handle('paperdoll2:assets:load', async (_, id, kind) => storage
      ? storage.loadAsset(id, kind) : {error:'not found'});
    ipcMain.handle('scene:assets:list', async () => ({assets:[]}));
    for (const channel of ['planning:load','planning:save','ai:status','icons:save']) {
      ipcMain.handle(channel, async () => channel === 'planning:load' ? {data:''} : {ok:true});
    }
    win = new BrowserWindow({show:false,width:1440,height:1050,
      webPreferences:{preload:path.join(__dirname,'../preload.js'),contextIsolation:true,nodeIntegration:false}});
    await win.loadFile(path.join(__dirname,'../assets/jiuzhou-map-atlas.html'));
    const result = await win.webContents.executeJavaScript(`(async () => {
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const until=async(predicate)=>{for(let i=0;i<80;i++){if(predicate())return;await wait(50);}throw new Error('UI did not initialize')};
      const choose=(selector,value)=>{
        const field=document.querySelector(selector);
        if(!field)throw new Error('Missing field '+selector);
        field.value=value;
        field.dispatchEvent(new Event('change',{bubbles:true}));
      };
      document.querySelector('[data-app-page="combat"]').click();
      const selection=${JSON.stringify({stanceId,attackId,otherAttackId,hitId,dodgeId,parryId,downedId,deadId,controlledId,legacyReactionId,markerIds})};
      await until(()=>[...document.querySelector('[data-paperdoll-field="attack"]')?.options||[]].some(option=>option.value===selection.attackId));
      const cards=[...document.querySelectorAll('.combat-unit-card[data-unit-id]')];
      if(cards.length<2)throw new Error('Expected both battle teams');
      const firstId=cards[0].dataset.unitId, secondId=cards[1].dataset.unitId;
      cards[0].click();
      document.querySelector('[data-editor-section="paperdoll"]').open=true;
      choose('[data-paperdoll-field="stance"]',selection.stanceId);
      choose('[data-paperdoll-field="attack"]',selection.attackId);
      if(selection.hitId)choose('[data-paperdoll-field="hitTorso"]',selection.hitId);
      if(selection.dodgeId)choose('[data-paperdoll-field="dodgeTorso"]',selection.dodgeId);
      if(selection.parryId)choose('[data-paperdoll-field="parryTorso"]',selection.parryId);
      if(selection.downedId)choose('[data-paperdoll-field="downed"]',selection.downedId);
      if(selection.deadId)choose('[data-paperdoll-field="dead"]',selection.deadId);
      if(selection.controlledId)choose('[data-paperdoll-field="controlled"]',selection.controlledId);
      choose('[data-basic-segment-count]','2');
      choose('[data-basic-segment-index="0"][data-basic-segment-field="markerId"]',selection.markerIds[0]);
      choose('[data-basic-segment-index="1"][data-basic-segment-field="markerId"]',selection.markerIds[1]);
      document.querySelector('.combat-unit-card[data-unit-id="'+secondId+'"]').click();
      choose('[data-paperdoll-field="attack"]',selection.otherAttackId);
      await wait(900);
      const planning=window.__mudCombatStore.get();
      const scenario=planning.scenarios.find(item=>item.id===planning.activeScenarioId);
      const first=scenario.units.find(item=>item.id===firstId);
      const second=scenario.units.find(item=>item.id===secondId);
      const stage=document.querySelector('[data-role="battlefield-stage"]');
      const options=key=>[...document.querySelector('[data-paperdoll-field="'+key+'"]').options].map(item=>item.value);
      return {firstId,secondId,first:first&&{paperdoll:first.paperdoll,basicSegments:first.basicSegments},
        second:second&&{paperdoll:second.paperdoll,basicSegments:second.basicSegments},
        actorCount:stage.querySelectorAll('[data-paperdoll-unit]').length,
        cardCount:cards.length,ready:stage.classList.contains('combat-paperdoll-ready'),
        desktopHudDisplay:getComputedStyle(document.querySelector('.combat-unit-card[data-unit-id="'+firstId+'"] .combat-card-hud')).display,
        attackChoices:options('attack'),hitChoices:options('hitTorso'),
        dodgeChoices:options('dodgeTorso'),parryChoices:options('parryTorso'),
        downedChoices:options('downed'),deadChoices:options('dead'),controlledChoices:options('controlled')};
    })()`);
    assert.equal(result.first.paperdoll.stance,stanceId);
    assert.equal(result.first.paperdoll.attack,attackId);
    assert.equal(result.first.paperdoll.hitTorso,hitId);
    assert.equal(result.first.paperdoll.dodgeTorso,dodgeId);
    assert.equal(result.first.paperdoll.parryTorso,parryId);
    assert.equal(result.first.paperdoll.downed,downedId);
    assert.equal(result.first.paperdoll.dead,deadId);
    assert.equal(result.first.paperdoll.controlled,controlledId);
    assert.deepEqual(result.first.basicSegments.map(item => item.markerId),markerIds);
    assert.equal(result.second.paperdoll.attack,otherAttackId);
    assert.equal(result.second.basicSegments.length,1);
    assert.equal(result.actorCount,result.cardCount);
    assert.equal(result.ready,true);
    assert.equal(result.desktopHudDisplay,'contents','desktop card retains its four direct grid items visually');
    assert(result.attackChoices.includes(attackId) && result.attackChoices.includes(otherAttackId));
    if (!storage) {
      assert(result.hitChoices.includes(hitId) && !result.hitChoices.includes(dodgeId));
      assert(result.dodgeChoices.includes(dodgeId) && !result.dodgeChoices.includes(hitId));
      assert(result.parryChoices.includes(parryId) && !result.parryChoices.includes(hitId));
      assert(result.downedChoices.includes(downedId) && !result.downedChoices.includes(deadId));
      assert(result.deadChoices.includes(deadId) && !result.deadChoices.includes(downedId));
      assert(result.controlledChoices.includes(controlledId) && !result.controlledChoices.includes(hitId));
      assert(!result.hitChoices.includes(legacyReactionId), 'legacy reaction is not a new binding choice');
    }
    if (!storage) {
      library.timelineActions.find(item => item.id === attackId).name = '已更新的攻击动作';
      revision += 1;
      win.webContents.send('paperdoll2:changed', revision);
      const refreshed = await win.webContents.executeJavaScript(`(async () => {
        const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
        for(let i=0;i<40;i++){
          const option=[...document.querySelector('[data-paperdoll-field="attack"]')?.options||[]]
            .find(item=>item.value===${JSON.stringify(attackId)});
          if(option?.textContent==='已更新的攻击动作')return true;
          await wait(50);
        }
        return false;
      })()`);
      assert.equal(refreshed,true,'editor save notification refreshes combat action choices');
      library.timelineActions.find(item => item.id === dodgeId).category = 'hit';
      revision += 1;
      win.webContents.send('paperdoll2:changed', revision);
      const mismatch = await win.webContents.executeJavaScript(`(async () => {
        const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
        document.querySelector('.combat-unit-card[data-unit-id="${result.firstId}"]').click();
        for(let i=0;i<40;i++){
          const selected=document.querySelector('[data-paperdoll-field="dodge"]')?.selectedOptions[0];
          if(selected?.textContent.includes('类别不匹配'))return {
            value:selected.value,label:selected.textContent,
            hitOptions:[...document.querySelector('[data-paperdoll-field="hit"]').options].map(item=>item.value)};
          await wait(50);
        }
        return null;
      })()`);
      assert.equal(mismatch?.value,dodgeId,'a reclassified action remains visible as an invalid old binding');
      assert(mismatch.label.includes('当前不会播放'));
      assert(mismatch.hitOptions.includes(dodgeId));
    }
    const defeatedVisual = await win.webContents.executeJavaScript(`(async () => {
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const until=async predicate=>{for(let i=0;i<80;i++){if(predicate())return;await wait(25);}throw new Error('Defeated visual did not update')};
      const selected=document.querySelector('.combat-unit-card.selected');
      if(!selected)throw new Error('No selected unit for defeated visual check');
      const id=selected.dataset.unitId;
      const card=()=>document.querySelector('.combat-unit-card[data-unit-id="'+id+'"]');
      const actor=()=>document.querySelector('[data-paperdoll-unit="'+id+'"]');
      const maxHp=card().querySelector('[data-meter="hp"]').getAttribute('aria-valuemax');
      document.querySelector('[data-action="toggle-client-preview"]').click();
      await until(()=>document.querySelector('.combat-battlefield-stage.combat-paperdoll-ready')&&actor()&&card()?.querySelector('.combat-card-hud'));
      const snapshot=async state=>{
        const input=document.querySelector('[data-runtime-field="state"]');
        if(!input)throw new Error('Missing live life-state input');
        input.value=state;
        input.dispatchEvent(new Event('change',{bubbles:true}));
        const defeated=state!=='standing';
        await until(()=>card()?.classList.contains('combat-defeated')===defeated
          &&(defeated?actor()?.classList.contains(state):!actor()?.classList.contains('downed')&&!actor()?.classList.contains('dead')));
        const hud=card().querySelector('.combat-card-hud');
        const parts=[...hud.children];
        getComputedStyle(actor()).filter;
        parts.forEach(part=>getComputedStyle(part).opacity);
        await wait(240);
        await until(()=>getComputedStyle(actor()).filter===(defeated?'brightness(0) invert(0.32)':'none')
          &&parts.every(part=>Math.abs(Number(getComputedStyle(part).opacity)-(defeated?.14:1))<.001));
        return {defeated:card().classList.contains('combat-defeated'),
          actorFilter:getComputedStyle(actor()).filter,
          hudOpacity:parts.map(part=>Number(getComputedStyle(part).opacity)),
          hudFilters:parts.map(part=>getComputedStyle(part).filter)};
      };
      const downed=await snapshot('downed');
      const dead=await snapshot('dead');
      const revived=await snapshot('standing');
      const hpInput=document.querySelector('[data-runtime-field="hp"]');
      hpInput.value=maxHp;
      hpInput.dispatchEvent(new Event('change',{bubbles:true}));
      await until(()=>card()?.querySelector('[data-meter="hp"]')?.getAttribute('aria-valuenow')===maxHp);
      document.querySelector('[data-action="toggle-client-preview"]').click();
      return {downed,dead,revived,restoredHp:card()?.querySelector('[data-meter="hp"]')?.getAttribute('aria-valuenow')===maxHp};
    })()`);
    for (const stateName of ['downed','dead']) {
      const state = defeatedVisual[stateName];
      assert.equal(state.defeated,true);
      assert.equal(state.actorFilter,'brightness(0) invert(0.32)');
      assert.deepEqual(state.hudOpacity,[.14,.14,.14,.14]);
      assert.deepEqual(state.hudFilters,['grayscale(1)','grayscale(1)','grayscale(1)','grayscale(1)']);
    }
    assert.equal(defeatedVisual.revived.defeated,false);
    assert.equal(defeatedVisual.revived.actorFilter,'none');
    assert.deepEqual(defeatedVisual.revived.hudOpacity,[1,1,1,1]);
    assert.deepEqual(defeatedVisual.revived.hudFilters,['none','none','none','none']);
    assert.equal(defeatedVisual.restoredHp,true);
    if (attack.timeline.frames.some(frame => Math.abs(frame.position?.progress || 0) > .3)) {
      const travel = await win.webContents.executeJavaScript(`(async () => {
        const id=${JSON.stringify(result.firstId)};
        const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
        const center=node=>{if(!node)return null;const rect=node.getBoundingClientRect();return {x:rect.left+rect.width/2,y:rect.top+rect.height/2};};
        const card=()=>document.querySelector('.combat-unit-card[data-unit-id="'+id+'"]');
        const head=()=>document.querySelector('[data-paperdoll-unit="'+id+'"] .paperdoll-battle-head');
        const hud=()=>card()?.querySelector('.combat-card-hud');
        const shift=()=>Number.parseFloat(hud()?.style.getPropertyValue('--paperdoll-hud-shift-x'))||0;
        const controlActions=[...document.querySelectorAll('.combat-controlbar > button')].map(button=>button.dataset.action);
        const previewButton=document.querySelector('.combat-client-preview-toggle');
        const previewStyle=getComputedStyle(previewButton);
        const previewButtonReady=controlActions.slice(0,3).join(',')==='toggle-run,reset,toggle-client-preview'
          &&previewStyle.backgroundColor==='rgb(124, 58, 237)'
          &&previewStyle.color==='rgb(255, 255, 255)';
        document.querySelector('[data-action="toggle-client-preview"]').click();
        await wait(180);
        if(!head()||!hud())throw new Error('Missing initial phone actor/HUD: '+JSON.stringify({
          id,card:!!card(),hud:!!hud(),head:!!head(),actors:document.querySelectorAll('[data-paperdoll-unit]').length}));
        const phoneBars=[hud().querySelector('.combat-meter.hp'),hud().querySelector('.combat-meter.mp'),hud().querySelector('.combat-meter.attack')];
        const phoneBarsSquare=phoneBars.every(bar=>bar&&getComputedStyle(bar).borderTopLeftRadius==='0px');
        const phoneBarsTouch=phoneBars.every(Boolean)&&phoneBars.slice(1).every((bar,index)=>
          Math.abs(bar.offsetTop-(phoneBars[index].offsetTop+phoneBars[index].offsetHeight))<1);
        const phoneBarGeometry=phoneBars.map(bar=>bar&&({top:bar.offsetTop,
          height:bar.offsetHeight,radius:getComputedStyle(bar).borderTopLeftRadius}));
        const target=()=>document.querySelector('.paperdoll-battle-actor.enemy .paperdoll-battle-head');
        if(!target())throw new Error('Missing enemy phone actor');
        const phoneNoFrame=[...document.querySelectorAll('.combat-slot')].every(slot=>{
          const style=getComputedStyle(slot);
          return style.borderTopWidth==='0px'&&style.backgroundImage==='none'
            &&getComputedStyle(slot,'::after').display==='none';
        })&&[...document.querySelectorAll('.combat-grid')].every(grid=>
          getComputedStyle(grid,'::before').display==='none')
          &&getComputedStyle(card()).borderTopWidth==='0px'
          &&getComputedStyle(card()).backgroundImage==='none';
        const homeSlot=card().closest('.combat-slot');
        const homeMarker=()=>document.querySelector('[data-scene-position="ally:'+homeSlot?.dataset.slot+'"]');
        const enemyMarker=()=>document.querySelector('[data-scene-position="enemy:'+homeSlot?.dataset.slot+'"]');
        const positionsToggle=document.querySelector('[data-scene-action="toggle-positions"]');
        const positionsDefaultOff=positionsToggle?.getAttribute('aria-pressed')==='false'
          &&document.querySelectorAll('.combat-scene-position-marker').length===0;
        positionsToggle?.click();
        if(homeSlot?.dataset.team!=='ally'||!homeMarker()||!enemyMarker())throw new Error('Missing mirrored phone formation markers');
        const beforePosition={head:center(head()),hud:center(hud()),marker:center(homeMarker())};
        const start=beforePosition.marker;
        const pointer=(type,x,y)=>new PointerEvent(type,{bubbles:true,button:0,pointerId:17,clientX:x,clientY:y});
        homeMarker().dispatchEvent(pointer('pointerdown',start.x,start.y));
        window.dispatchEvent(pointer('pointermove',start.x-12,start.y+8));
        window.dispatchEvent(pointer('pointerup',start.x-12,start.y+8));
        await wait(120);
        const afterPosition={head:center(head()),hud:center(hud()),marker:center(homeMarker()),enemy:center(enemyMarker())};
        const positionDelta={x:afterPosition.marker.x-beforePosition.marker.x,y:afterPosition.marker.y-beforePosition.marker.y};
        const positionFollows=Math.abs((afterPosition.head.x-beforePosition.head.x)-positionDelta.x)<4
          &&Math.abs((afterPosition.head.y-beforePosition.head.y)-positionDelta.y)<4
          &&Math.abs((afterPosition.hud.x-beforePosition.hud.x)-positionDelta.x)<4
          &&Math.abs((afterPosition.hud.y-beforePosition.hud.y)-positionDelta.y)<4;
        const battleRect=document.querySelector('.combat-battlefield').getBoundingClientRect();
        const positionMirrors=Math.abs(afterPosition.marker.x+afterPosition.enemy.x-(2*battleRect.left+battleRect.width))<1
          &&Math.abs(afterPosition.marker.y-afterPosition.enemy.y)<1;
        const positionSaved=Object.keys(window.__mudCombatStore.get().scene?.formationAnchors||{}).length===9;
        const baseHead=center(head()),baseHud=center(hud());
        const direction=Math.sign(center(target()).x-baseHead.x)||1;
        document.querySelector('[data-action="toggle-run"]').click();
        let moved=null,maxShift=0;
        for(let i=0;i<400;i++){
          await wait(20);
          maxShift=Math.max(maxShift,Math.abs(shift()));
          if(Math.abs(shift())>50&&head()&&hud()){
            moved={head:center(head()),hud:center(hud()),shift:shift()};break;
          }
        }
        if(!moved)throw new Error('No A-to-B HUD travel; max shift '+maxShift);
        document.querySelector('[data-action="toggle-run"]').click();
        await wait(160);
        const paused={head:center(head()),hud:center(hud()),shift:shift()};
        document.querySelector('[data-action="toggle-run"]').click();
        let returned=false;
        for(let i=0;i<160;i++){
          await wait(20);
          if(Math.abs(shift())<1&&document.querySelector('[data-paperdoll-unit="'+id+'"]')?.getAttribute('data-paperdoll-clip')!==${JSON.stringify(attackId)}){
            returned=true;break;
          }
        }
        document.querySelector('[data-action="toggle-run"]').click();
        return {baseHead,baseHud,moved,paused,returned,direction,phoneNoFrame,
          positionsDefaultOff,positionFollows,positionMirrors,positionSaved,positionDelta,
          previewButtonReady,phoneBarsSquare,phoneBarsTouch,phoneBarGeometry,
          finalHead:center(head()),finalHud:center(hud()),finalShift:shift()};
      })()`);
      const actorTravel=(travel.moved.head.x-travel.baseHead.x)*travel.direction;
      const hudTravel=(travel.moved.hud.x-travel.baseHud.x)*travel.direction;
      const actorTravelY=travel.moved.head.y-travel.baseHead.y;
      const hudTravelY=travel.moved.hud.y-travel.baseHud.y;
      assert(actorTravel>40&&hudTravel>40,'actor and overhead HUD both travel from A toward B: '+JSON.stringify({actorTravel,hudTravel,positionDelta:travel.positionDelta,baseHead:travel.baseHead,moved:travel.moved}));
      assert(Math.abs(actorTravel-hudTravel)<(storage?15:10),'overhead HUD follows actor horizontally across the phone preview');
      assert(Math.abs(actorTravelY-hudTravelY)<(storage?15:10),'overhead HUD follows actor vertically across the phone preview');
      assert(Math.abs(travel.paused.shift-travel.moved.shift)<3,'pause freezes HUD travel');
      assert(Math.abs(travel.paused.hud.x-travel.moved.hud.x)<8,'pause freezes overhead HUD on screen');
      assert(travel.returned&&Math.abs(travel.finalShift)<1,'action completion returns HUD to its slot');
      assert(travel.phoneNoFrame,'phone slots and unit cards have no frame or background image');
      assert(travel.positionsDefaultOff,'phone formation markers default to hidden');
      assert(travel.positionFollows&&travel.positionMirrors&&travel.positionSaved,
        'dragging a formation point moves actor/HUD and mirrors the enemy while saving: '+JSON.stringify(travel.positionDelta));
      assert(travel.previewButtonReady,'purple phone preview button follows start and reset');
      assert(travel.phoneBarsSquare&&travel.phoneBarsTouch,
        'phone HP, MP and action bars are square and touching: '+JSON.stringify(travel.phoneBarGeometry));
      console.log('Phone A-to-B travel:', JSON.stringify({actorTravel,hudTravel,
        horizontalDifference:Math.abs(actorTravel-hudTravel),verticalDifference:Math.abs(actorTravelY-hudTravelY),pausedShift:travel.paused.shift,
        returned:travel.returned,finalShift:travel.finalShift}));
    }
    if (process.env.MUD_BATTLE_SCREENSHOT) {
      await fs.writeFile(process.env.MUD_BATTLE_SCREENSHOT,(await win.webContents.capturePage()).toPNG());
    }
    if (process.env.MUD_BATTLE_PHONE_SCREENSHOT) {
      await win.webContents.executeJavaScript(`document.querySelector('[data-action="toggle-client-preview"]').click()`);
      await new Promise(resolve => setTimeout(resolve, 250));
      await fs.writeFile(process.env.MUD_BATTLE_PHONE_SCREENSHOT,(await win.webContents.capturePage()).toPNG());
    }
    console.log('Combat + Paperdoll PRO: independent bindings, segment markers and battlefield actors passed');
    win.destroy();
    app.exit(0);
  } catch (error) {
    console.error(error);
    if (win && !win.isDestroyed()) win.destroy();
    app.exit(1);
  }
});
