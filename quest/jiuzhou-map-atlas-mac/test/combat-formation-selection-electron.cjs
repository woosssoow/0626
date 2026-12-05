// Run with Electron: electron test/combat-formation-selection-electron.cjs
'use strict';

const {app, BrowserWindow} = require('electron');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'mud-formation-selection-')));

app.whenReady().then(async () => {
  let window;
  try {
    window = new BrowserWindow({show: false, width: 900, height: 700,
      webPreferences: {contextIsolation: false, nodeIntegration: false}});
    const positions = ['front_left', 'front_center', 'front_right', 'middle_left', 'middle_center', 'middle_right', 'back_left', 'back_center', 'back_right'];
    const grid = team => `<div class="combat-grid" data-team="${team}">${positions.map(id => `<div class="combat-slot" data-team="${team}" data-slot="${id}"><button class="combat-unit-card">${id}</button></div>`).join('')}</div>`;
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
      const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
      const ids=${JSON.stringify(positions)};
      const initial={
        front_left:{x:.35,y:.25},front_center:{x:.37,y:.5},front_right:{x:.39,y:.75},
        middle_left:{x:.25,y:.25},middle_center:{x:.27,y:.5},middle_right:{x:.29,y:.75},
        back_left:{x:.12,y:.25},back_center:{x:.14,y:.5},back_right:{x:.16,y:.75}
      };
      const clone=value=>JSON.parse(JSON.stringify(value));
      const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100"/></svg>';
      let scene={layers:[{id:'one',assetId:'scene_one',name:'地面',visible:true,x:.5,y:.5,scaleX:1,scaleY:1,rotation:0,fit:'cover'}],formationAnchors:clone(initial)};
      let saves=0;
      const root=document.getElementById('combat-simulator-root');
      const battlefield=root.querySelector('.combat-battlefield');
      const rect=()=>battlefield.getBoundingClientRect();
      const marker=id=>root.querySelector('[data-scene-position="ally:'+id+'"]');
      const enemy=id=>root.querySelector('[data-scene-position="enemy:'+id+'"]');
      const center=node=>{const r=node.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}};
      const pointer=(type,x,y)=>new PointerEvent(type,{bubbles:true,button:0,pointerId:17,clientX:x,clientY:y});
      const selected=()=>[...root.querySelectorAll('.combat-scene-position-marker.is-selected')].map(node=>node.dataset.scenePosition).sort();
      const selectedIds=['back_center','back_left','middle_center','middle_left'];
      const approx=(a,b,t=.002)=>Math.abs(a-b)<t;
      const native={listSceneAssets:async()=>({assets:[{id:'scene_one',name:'地面',viewBox:[0,0,100,100]}]}),
        loadSceneAsset:async()=>({id:'scene_one',name:'地面',viewBox:[0,0,100,100],svg})};
      const controller=window.MudCombatSceneLayers.create({root,native,getScene:()=>scene,
        saveScene:(next,persist)=>{scene=next;if(persist)saves++;}});
      await wait(30);
      const positionsToggle=root.querySelector('[data-scene-action="toggle-positions"]');
      const positionsDefaultOff=positionsToggle?.getAttribute('aria-pressed')==='false'
        &&root.querySelectorAll('.combat-scene-position-marker').length===0;
      positionsToggle.click();
      const boxSelect=()=>{
        const b=rect(),from={x:b.left+10,y:b.top+10},to={x:b.left+b.width*.30,y:b.top+b.height*.56};
        const target=document.elementFromPoint(from.x,from.y);
        target.dispatchEvent(pointer('pointerdown',from.x,from.y));
        window.dispatchEvent(pointer('pointermove',to.x,to.y));
        const visible=Boolean(root.querySelector('.combat-scene-selection-box'));
        window.dispatchEvent(pointer('pointerup',to.x,to.y));
        return {visible,target:target.className||target.tagName};
      };
      const box=boxSelect();
      const marqueeSelectsFour=box.visible&&selected().join(',')===selectedIds.map(id=>'ally:'+id).sort().join(',');
      const toolbarVisible=Boolean(root.querySelector('[data-scene-action="align-top"]'));
      const beforeGroup=clone(scene.formationAnchors),start=center(marker('back_left'));
      marker('back_left').dispatchEvent(pointer('pointerdown',start.x,start.y));
      window.dispatchEvent(pointer('pointermove',start.x+12,start.y+15));
      window.dispatchEvent(pointer('pointerup',start.x+12,start.y+15));
      const afterGroup=scene.formationAnchors;
      const groupMovesTogether=selectedIds.every(id=>approx(afterGroup[id].x-beforeGroup[id].x,12/rect().width)
        &&approx(afterGroup[id].y-beforeGroup[id].y,15/rect().height));
      const unselectedStays=ids.filter(id=>!selectedIds.includes(id)).every(id=>approx(afterGroup[id].x,beforeGroup[id].x,.00001)
        &&approx(afterGroup[id].y,beforeGroup[id].y,.00001));
      const mirrors=selectedIds.every(id=>{const a=center(marker(id)),e=center(enemy(id)),b=rect();
        return Math.abs(a.x+e.x-(2*b.left+b.width))<.6&&Math.abs(a.y-e.y)<.6});
      const restore=()=>{scene={...scene,formationAnchors:clone(initial)};controller.refresh()};
      const apply=action=>{restore();root.querySelector('[data-scene-action="'+action+'"]').click();return clone(scene.formationAnchors)};
      const top=apply('align-top');
      const topAligns=selectedIds.every(id=>approx(top[id].y,.25,.00001));
      const horizontal=apply('align-horizontal');
      const horizontalAligns=selectedIds.every(id=>approx(horizontal[id].y,.375,.00001));
      const vertical=apply('align-vertical');
      const verticalAligns=selectedIds.every(id=>approx(vertical[id].x,.195,.00001));
      const centered=apply('center-selection');
      const centerKeepsShape=selectedIds.every(id=>approx(centered[id].x-initial[id].x,.055,.00001)
        &&approx(centered[id].y-initial[id].y,.125,.00001));
      const distributedX=apply('distribute-horizontal');
      const xValues=selectedIds.map(id=>distributedX[id].x).sort((a,b)=>a-b);
      const horizontalDistribution=xValues.every((x,index)=>approx(x,.12+index*.05,.00001));
      const distributedY=apply('distribute-vertical');
      const yValues=selectedIds.map(id=>distributedY[id].y).sort((a,b)=>a-b);
      const verticalDistribution=yValues.every((y,index)=>approx(y,.25+index*(.25/3),.00001));
      restore();
      root.querySelector('[data-scene-action="edit-layer"]').click();
      const layerBefore=JSON.stringify(scene.layers[0]);
      const boxWithLayerEdit=boxSelect();
      const marqueeBeatsLayerFrame=boxWithLayerEdit.visible&&JSON.stringify(scene.layers[0])===layerBefore
        &&selected().length===4;
      const area=rect(),fromX=area.left+10,fromY=area.top+10;
      document.elementFromPoint(fromX,fromY).dispatchEvent(pointer('pointerdown',fromX,fromY));
      window.dispatchEvent(pointer('pointermove',fromX+80,fromY+90));
      const interruptedBoxWasVisible=Boolean(root.querySelector('.combat-scene-selection-box'));
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      const interruptedMarqueeCleared=interruptedBoxWasVisible
        &&!root.querySelector('.combat-scene-selection-box')&&selected().length===0;
      window.dispatchEvent(pointer('pointerup',fromX+80,fromY+90));
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      const reopenedState={pointerEvents:getComputedStyle(marker('back_left')).pointerEvents,
        classActive:root.classList.contains('combat-position-editing'),
        toolbarVisible:Boolean(root.querySelector('[data-scene-action="align-top"]'))};
      const reopenedEditable=reopenedState.pointerEvents==='auto'&&reopenedState.classActive&&!reopenedState.toolbarVisible;
      const selectedPoint=center(marker('back_left'));
      marker('back_left').dispatchEvent(pointer('pointerdown',selectedPoint.x,selectedPoint.y));
      window.dispatchEvent(pointer('pointerup',selectedPoint.x,selectedPoint.y));
      const selectedBeforeHide=selected().length===1;
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      const hideClearsSelection=selectedBeforeHide&&!root.querySelector('.combat-scene-position-marker')
        &&!root.querySelector('[data-scene-action="align-top"]')
        &&!root.classList.contains('combat-position-editing');
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      const restoreHasNoSelection=selected().length===0;
      controller.dispose();
      return {positionsDefaultOff,marqueeSelectsFour,toolbarVisible,groupMovesTogether,unselectedStays,mirrors,
        topAligns,horizontalAligns,verticalAligns,centerKeepsShape,horizontalDistribution,
        verticalDistribution,marqueeBeatsLayerFrame,interruptedMarqueeCleared,reopenedEditable,hideClearsSelection,
        restoreHasNoSelection,saves,box,boxWithLayerEdit,reopenedState};
    })()`);
    for (const [name, value] of Object.entries(result)) {
      if (typeof value === 'boolean') assert.equal(value, true, `${name}: ${JSON.stringify(result)}`);
    }
    assert.ok(result.saves >= 7, JSON.stringify(result));
    console.log('combat formation selection Electron interaction passed');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    window?.destroy();
    app.exit(process.exitCode || 0);
  }
}).catch(error => {console.error(error);app.exit(1)});
