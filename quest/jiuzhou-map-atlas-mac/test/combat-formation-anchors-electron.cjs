// Run with Electron: electron test/combat-formation-anchors-electron.cjs
'use strict';

const {app, BrowserWindow} = require('electron');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'mud-formation-anchors-')));

app.whenReady().then(async () => {
  let window;
  try {
    window = new BrowserWindow({show: false, width: 900, height: 700, webPreferences: {contextIsolation: false, nodeIntegration: false}});
    const positions = ['front_left', 'front_center', 'front_right', 'middle_left', 'middle_center', 'middle_right', 'back_left', 'back_center', 'back_right'];
    const grid = team => `<div class="combat-grid" data-team="${team}">${positions.map(id => `<div class="combat-slot" data-team="${team}" data-slot="${id}"><button class="combat-unit-card" data-unit-id="${team}_${id}">${id}</button></div>`).join('')}</div>`;
    const fixture = `<style>
      .combat-battlefield-center,.combat-battlefield-stage,.combat-battlefield-content{width:100%;height:100%}
      .combat-battlefield-center{position:relative;z-index:1}
      .combat-battlefield-content{display:flex;align-items:center;justify-content:space-around}
      .combat-grid{display:grid;grid-template-columns:repeat(3,44px);grid-template-rows:repeat(3,48px);gap:4px}
      .combat-slot{position:relative;width:44px;height:48px}
      .combat-unit-card{width:100%;height:100%}
    </style><div id="jiuzhou-map-atlas"><div id="combat-simulator-root" class="client-preview-active">
      <div class="combat-client-preview-tools"></div>
      <div class="combat-battlefield" style="width:390px;height:500px;position:relative;overflow:hidden">
        <div class="combat-battlefield-center"><div class="combat-battlefield-stage" data-role="battlefield-stage">
          <div class="combat-battlefield-content">${grid('ally')}${grid('enemy')}</div>
        </div></div>
      </div></div></div>`;
    await window.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(fixture)}`);
    const styles = fs.readFileSync(path.join(__dirname, '../assets/combat-scene-layers.css'), 'utf8');
    const script = fs.readFileSync(path.join(__dirname, '../assets/combat-scene-layers.js'), 'utf8');
    await window.webContents.executeJavaScript(`const style=document.createElement('style');style.textContent=${JSON.stringify(styles)};document.head.append(style);`);
    await window.webContents.executeJavaScript(script);
    const result = await window.webContents.executeJavaScript(`(async () => {
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const root = document.getElementById('combat-simulator-root');
      const battlefield = root.querySelector('.combat-battlefield');
      const bounds = () => battlefield.getBoundingClientRect();
      const slot = (team,id) => root.querySelector('.combat-slot[data-team="'+team+'"][data-slot="'+id+'"]');
      const marker = (team,id) => root.querySelector('[data-scene-position="'+team+':'+id+'"]');
      const anchor = node => {const r=node.getBoundingClientRect();return {x:r.left+r.width/2,y:r.bottom-5};};
      const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
      const event = (name,x,y) => new PointerEvent(name,{bubbles:true,button:0,pointerId:7,clientX:x,clientY:y});
      const drag = (id,dx,dy,finish='pointerup') => {
        const start=anchor(marker('ally',id));
        marker('ally',id).dispatchEvent(event('pointerdown',start.x,start.y));
        window.dispatchEvent(event('pointermove',start.x+dx,start.y+dy));
        if (finish==='Escape') window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
        else window.dispatchEvent(event(finish,start.x+dx,start.y+dy));
      };
      const doubleClick = (id,shiftKey=false) => {
        const node=marker('ally',id), point=anchor(node);
        for (let count=1;count<=2;count++) {
          node.dispatchEvent(event('pointerdown',point.x,point.y));
          window.dispatchEvent(event('pointerup',point.x,point.y));
          if (marker('ally',id)!==node) return false;
          node.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:count,shiftKey}));
        }
        node.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,detail:2,shiftKey}));
        return true;
      };
      const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100"/></svg>';
      let scene={layers:[{id:'one',assetId:'scene_one',name:'测试',visible:true,x:.5,y:.5,scaleX:1,scaleY:1,rotation:0,fit:'cover'}]};
      let saves=0, changes=0, pauses=0, status='setup', presentation=false, paperdollActive=false;
      const native={listSceneAssets:async()=>({assets:[{id:'scene_one',name:'测试',kind:'scene',viewBox:[0,0,100,100]}]}),loadSceneAsset:async()=>({id:'scene_one',name:'测试',kind:'scene',viewBox:[0,0,100,100],svg})};
      const beforeAlly=anchor(slot('ally','front_left'));
      const beforeEnemy=anchor(slot('enemy','front_left'));
      const beforeBounds=bounds();
      const originalCenter=battlefield.querySelector('.combat-battlefield-center').outerHTML;
      const controller=window.MudCombatSceneLayers.create({root,native,getScene:()=>scene,
        saveScene:(next,persist)=>{scene=next;if(persist)saves++;},
        onPositionEditStart:()=>{if(status==='running'){status='paused';pauses++;}},
        onPositionsChange:()=>{changes++;}});
      await wait(30);
      const initiallyHidden=root.querySelector('[data-scene-action="toggle-positions"]')?.getAttribute('aria-pressed')==='false'
        &&root.querySelectorAll('.combat-scene-position-marker').length===0;
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      await wait(30);
      const initialAlly=anchor(slot('ally','front_left'));
      const initialEnemy=anchor(slot('enemy','front_left'));
      const initialCard=anchor(slot('ally','front_left').querySelector('.combat-unit-card'));
      const oldLayoutUnchanged=Math.abs((initialAlly.x-bounds().left)-(beforeAlly.x-beforeBounds.left))<.2
        &&Math.abs((initialAlly.y-bounds().top)-(beforeAlly.y-beforeBounds.top))<.2
        &&Math.abs((initialEnemy.x-bounds().left)-(beforeEnemy.x-beforeBounds.left))<.2;
      const markers=root.querySelectorAll('.combat-scene-position-marker');
      const styleFront=getComputedStyle(marker('ally','front_left'),'::before');
      const styleMiddle=getComputedStyle(marker('ally','middle_left'),'::before');
      const styleBack=getComputedStyle(marker('ally','back_left'),'::before');
      const markersCorrect=markers.length===18&&styleFront.width==='6px'&&styleFront.height==='6px'
        &&styleFront.backgroundColor!==styleMiddle.backgroundColor&&styleMiddle.backgroundColor!==styleBack.backgroundColor
        &&styleFront.backgroundColor===getComputedStyle(marker('enemy','front_left'),'::before').backgroundColor
        &&getComputedStyle(marker('ally','front_left')).animationName==='none';
      const pointerStyle=getComputedStyle(marker('ally','front_left')).pointerEvents==='auto'
        &&getComputedStyle(marker('enemy','front_left')).pointerEvents==='none';
      drag('front_left',12,16);
      const ally=anchor(slot('ally','front_left'));
      const enemy=anchor(slot('enemy','front_left'));
      const mirrored=Math.abs(ally.x+enemy.x-(bounds().left*2+bounds().width))<.2&&Math.abs(ally.y-enemy.y)<.2;
      const movedCard=distance(anchor(slot('ally','front_left').querySelector('.combat-unit-card')),initialCard)>10;
      const markerAtFoot=Math.abs(parseFloat(marker('ally','front_left').style.left)-(ally.x-bounds().left))<.5
        &&Math.abs(parseFloat(marker('ally','front_left').style.top)-(ally.y-bounds().top))<.5;
      const savedOnce=saves===1&&Object.keys(scene.formationAnchors||{}).length===9&&changes>0;
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      const beforeHidden=anchor(slot('ally','front_left'));
      const hiddenKeepsPosition=!root.querySelector('.combat-scene-position-marker')&&distance(anchor(slot('ally','front_left')),beforeHidden)<.2;
      status='running';
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      const runningOpenPauses=status==='paused'&&pauses===1;
      status='running';
      controller.refreshPositionInteractivity();
      const beforeRunning=anchor(slot('ally','front_left'));
      const runningMarker=marker('ally','front_left');
      const runningHit=document.elementFromPoint(beforeRunning.x,beforeRunning.y);
      const runningInteractive=getComputedStyle(runningMarker).pointerEvents==='auto'
        &&runningMarker.getAttribute('aria-disabled')==='false'
        &&runningHit?.closest('.combat-scene-position-marker')===runningMarker;
      drag('front_left',20,15);
      const runningDragSaves=distance(anchor(slot('ally','front_left')),beforeRunning)>3
        &&saves===2&&status==='paused'&&pauses===2;
      status='paused';presentation=true;
      controller.refreshPositionInteractivity();
      const beforePresentation=anchor(slot('ally','front_left'));
      const pausedPresentationInteractive=getComputedStyle(marker('ally','front_left')).pointerEvents==='auto';
      drag('front_left',-12,10);
      const pausedPresentationDragSaves=distance(anchor(slot('ally','front_left')),beforePresentation)>3&&saves===3;
      presentation=false;paperdollActive=true;
      controller.refreshPositionInteractivity();
      const beforePaperdoll=anchor(slot('ally','front_left'));
      drag('front_left',5,-8);
      const pausedPaperdollDragSaves=distance(anchor(slot('ally','front_left')),beforePaperdoll)>3&&saves===4;
      paperdollActive=false;
      controller.refreshPositionInteractivity();
      const pausedIdleInteractive=getComputedStyle(marker('ally','front_left')).pointerEvents==='auto';
      const beforeEscape=anchor(slot('ally','front_left'));
      const changesBeforePaused=changes;
      drag('front_left',24,11,'Escape');
      const pausedEditable=changes>changesBeforePaused;
      const escapeRestores=distance(anchor(slot('ally','front_left')),beforeEscape)<.5&&saves===4;
      root.querySelector('[data-scene-action="toggle-visible"]').click();
      const layerKeepsAnchors=Object.keys(scene.formationAnchors||{}).length===9&&scene.layers[0].visible===false;
      root.querySelector('[data-scene-action="edit-layer"]').click();
      const markerPoint=anchor(marker('ally','front_left'));
      const markerAboveLayerEditor=document.elementFromPoint(markerPoint.x,markerPoint.y)
        ?.closest('.combat-scene-position-marker')===marker('ally','front_left');
      battlefield.style.width='420px';
      await wait(50);
      const normalized=scene.formationAnchors.front_left;
      const afterResize=anchor(slot('ally','front_left'));
      const resizeKeepsNormalized=Math.abs((afterResize.x-bounds().left)/bounds().width-normalized.x)<.003
        &&Math.abs((afterResize.y-bounds().top)/bounds().height-normalized.y)<.003;
      battlefield.innerHTML=originalCenter;
      await wait(50);
      const afterRebuild=anchor(slot('ally','front_left'));
      const stageRebuildKeepsPosition=Math.abs((afterRebuild.x-bounds().left)/bounds().width-normalized.x)<.003
        &&Math.abs((afterRebuild.y-bounds().top)/bounds().height-normalized.y)<.003
        &&root.querySelectorAll('.combat-scene-position-marker').length===18;
      const resetSlot=slot('ally','front_left');
      const oldTranslation=resetSlot.style.translate;
      resetSlot.style.removeProperty('translate');
      const defaultAnchor=anchor(resetSlot);
      resetSlot.style.translate=oldTranslation;
      const nativeSequenceKeptNode=doubleClick('front_left');
      const resetSingle=nativeSequenceKeptNode&&distance(anchor(slot('ally','front_left')),defaultAnchor)<.6
        &&Object.keys(scene.formationAnchors||{}).length===9;
      const shiftSequenceKeptNode=doubleClick('front_left',true);
      const resetDialog=root.querySelector('dialog[aria-label="重置全部站位"]');
      const shiftOpensConfirm=Boolean(resetDialog?.open&&scene.formationAnchors);
      root.querySelector('[data-scene-action="cancel-position-reset"]').click();
      const cancelKeepsPositions=Boolean(scene.formationAnchors)&&!resetDialog.open;
      root.querySelector('[data-scene-action="reset-positions"]').click();
      const buttonOpensConfirm=Boolean(resetDialog.open&&scene.formationAnchors);
      root.querySelector('[data-scene-action="confirm-position-reset"]').click();
      const resetAll=!scene.formationAnchors&&!slot('ally','front_left').style.translate&&!slot('enemy','front_left').style.translate;
      const nativeDefault=anchor(slot('ally','front_left'));
      drag('front_left',14,10);
      window.__formationNativeDoubleClick={
        point:()=>anchor(marker('ally','front_left')),
        result:()=>({reset:distance(anchor(slot('ally','front_left')),nativeDefault)<.6,
          saved:Boolean(scene.formationAnchors),saves}),
        dispose:()=>controller.dispose()
      };
      return {initiallyHidden,oldLayoutUnchanged,markersCorrect,pointerStyle,mirrored,movedCard,markerAtFoot,savedOnce,
        hiddenKeepsPosition,runningOpenPauses,runningInteractive,runningDragSaves,pausedPresentationInteractive,
        pausedPresentationDragSaves,pausedPaperdollDragSaves,pausedIdleInteractive,pausedEditable,
        escapeRestores,layerKeepsAnchors,markerAboveLayerEditor,
        resizeKeepsNormalized,stageRebuildKeepsPosition,nativeSequenceKeptNode,resetSingle,
        shiftSequenceKeptNode,shiftOpensConfirm,cancelKeepsPositions,buttonOpensConfirm,resetAll,saves,changes,ally,enemy};
    })()`);
    for (const [name, value] of Object.entries(result)) {
      if (typeof value === 'boolean') assert.equal(value, true, `${name}: ${JSON.stringify(result)}`);
    }
    assert.ok(result.saves >= 3, JSON.stringify(result));
    const point = await window.webContents.executeJavaScript('window.__formationNativeDoubleClick.point()');
    window.webContents.debugger.attach('1.3');
    await window.webContents.debugger.sendCommand('Input.dispatchMouseEvent', {type:'mouseMoved',x:point.x,y:point.y});
    for (let clickCount=1;clickCount<=2;clickCount++) {
      await window.webContents.debugger.sendCommand('Input.dispatchMouseEvent', {type:'mousePressed',x:point.x,y:point.y,button:'left',buttons:1,clickCount});
      await window.webContents.debugger.sendCommand('Input.dispatchMouseEvent', {type:'mouseReleased',x:point.x,y:point.y,button:'left',buttons:0,clickCount});
    }
    await new Promise(resolve => setTimeout(resolve, 40));
    const nativeDoubleClick = await window.webContents.executeJavaScript('window.__formationNativeDoubleClick.result()');
    assert.equal(nativeDoubleClick.reset, true, `native double click: ${JSON.stringify(nativeDoubleClick)}`);
    assert.equal(nativeDoubleClick.saved, true, `native double click: ${JSON.stringify(nativeDoubleClick)}`);
    await window.webContents.executeJavaScript('window.__formationNativeDoubleClick.dispose()');
    console.log('combat formation anchor Electron interaction passed');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    window?.destroy();
    app.exit(process.exitCode || 0);
  }
}).catch(error => {console.error(error);app.exit(1);});
