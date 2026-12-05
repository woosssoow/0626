// Run with Electron: electron test/combat-scene-layers-electron.cjs
// Exercises the scene panel and SVG rendering without touching the saved planner.
'use strict';

const {app, BrowserWindow} = require('electron');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'mud-scene-layers-test-')));

app.whenReady().then(async () => {
  let window;
  try {
    window = new BrowserWindow({show:false, width:1000, height:800, webPreferences:{contextIsolation:false,nodeIntegration:false}});
    const positions = ['front_left','front_center','front_right','middle_left','middle_center','middle_right','back_left','back_center','back_right'];
    const grid = team => `<div class="combat-grid" data-team="${team}">${positions.map(position => `<div class="combat-slot" data-team="${team}" data-slot="${position}"></div>`).join('')}</div>`;
    const fixture = `<style>
      .combat-battlefield-center,.combat-battlefield-stage,.combat-battlefield-content{width:100%;height:100%}
      .combat-battlefield-content{display:flex;align-items:center;justify-content:space-around}
      .combat-grid{display:grid;grid-template-columns:repeat(3,48px);grid-template-rows:repeat(3,48px)}
      .combat-slot{width:48px;height:48px}
    </style><div id="jiuzhou-map-atlas"><div id="combat-simulator-root" class="client-preview-active">
      <div class="combat-client-preview-tools"><div class="combat-client-preview-control-row">controls</div></div>
      <div class="combat-battlefield" style="width:390px;height:506px;position:relative;overflow:hidden">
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
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="purple"/></svg>';
      const assets = [{id:'scene_asset_one',name:'山景',kind:'scene',viewBox:[0,0,100,100],bytes:svg.length}];
      let scene = {layers:[]};
      let saves = 0;
      let flushes = 0;
      const notices = [];
      const root = document.getElementById('combat-simulator-root');
      window.__mudCombatStore = {flush:async () => {flushes++;}};
      const native = {
        listSceneAssets:async () => ({assets:assets.map(asset => ({...asset}))}),
        loadSceneAsset:async id => ({...assets.find(asset => asset.id === id),svg}),
        saveSceneAsset:async payload => {const asset={id:'scene_asset_two',name:payload.name,kind:'scene',viewBox:[0,0,100,100],bytes:payload.svg.length};assets.push(asset);return {ok:true,asset};},
        renameSceneAsset:async payload => {assets.find(asset => asset.id === payload.id).name=payload.name;return {ok:true};},
        deleteSceneAsset:async id => {if (!flushes) return {error:'未先落盘'};assets.splice(assets.findIndex(asset => asset.id === id),1);return {ok:true};}
      };
      const controller=window.MudCombatSceneLayers.create({root,native,getScene:()=>scene,
        saveScene:(next,persist=true)=>{scene=next;if(persist)saves++;},toast:(message,error)=>notices.push({message,error})});
      await wait(30);
      const positionsDefaultOff=root.querySelectorAll('.combat-scene-position-marker').length===0
        &&root.querySelector('[data-scene-action="toggle-positions"]')?.getAttribute('aria-pressed')==='false';
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      await wait(30);
      const markersShownByToggle=root.querySelectorAll('.combat-scene-position-marker').length===18;
      const marker=root.querySelector('[data-scene-position="ally:front_left"]');
      const slot=root.querySelector('.combat-slot[data-team="ally"][data-slot="front_left"]');
      const battlefield=root.querySelector('.combat-battlefield');
      const expectedX=slot.getBoundingClientRect().left+slot.getBoundingClientRect().width/2-battlefield.getBoundingClientRect().left;
      const expectedY=slot.getBoundingClientRect().bottom-5-battlefield.getBoundingClientRect().top;
      const markerAtAnchor=Math.abs(parseFloat(marker.style.left)-expectedX)<1&&Math.abs(parseFloat(marker.style.top)-expectedY)<1;
      const markerStyle=getComputedStyle(marker);
      const diamondStyle=getComputedStyle(marker,'::before');
      const markerIsSmallDiamond=markerStyle.width==='24px'&&markerStyle.height==='24px'
        &&diamondStyle.width==='6px'&&diamondStyle.height==='6px'&&markerStyle.borderStyle==='none'
        &&markerStyle.borderRadius==='0px'&&markerStyle.boxShadow==='none';
      const markerIsStationary=markerStyle.animationName==='none'&&marker.getAnimations().length===0;
      const markerHasDragTarget=getComputedStyle(root.querySelector('.combat-scene-position-overlay')).pointerEvents==='none'
        &&markerStyle.pointerEvents==='auto'
        &&getComputedStyle(root.querySelector('[data-scene-position="enemy:front_left"]')).pointerEvents==='none';
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      const markersHidden=root.querySelectorAll('.combat-scene-position-marker').length===0;
      root.querySelector('[data-scene-action="toggle-positions"]').click();
      const markersRestored=root.querySelectorAll('.combat-scene-position-marker').length===18;
      battlefield.style.width='420px';await wait(30);
      const resizedMarkers=root.querySelectorAll('.combat-scene-position-marker').length===18;
      const resizedSlot=slot.getBoundingClientRect();
      const resizedMarker=root.querySelector('[data-scene-position="ally:front_left"]');
      const resizedMarkerFollows=Math.abs(parseFloat(resizedMarker.style.left)-(resizedSlot.left+resizedSlot.width/2-battlefield.getBoundingClientRect().left))<1;
      battlefield.innerHTML=battlefield.querySelector('.combat-battlefield-center').outerHTML;await wait(30);
      const rebuiltMarkers=root.querySelectorAll('.combat-scene-position-marker').length===18;
      root.querySelector('[data-scene-action="open-library"]').click();
      await wait(30);
      const importedBeforeLayer=scene.layers.length===0;
      const input=root.querySelector('[data-scene-file]');
      const transfer=new DataTransfer();transfer.items.add(new File([svg],'云雾.svg',{type:'image/svg+xml'}));
      input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));
      await wait(30);
      const importOnly=assets.length===2&&scene.layers.length===0;
      root.querySelector('[data-scene-action="close-library"]').click();
      root.querySelector('[data-scene-action="add-layer"]').click();
      await wait(30);
      root.querySelector('[data-scene-asset-id="scene_asset_one"] [data-scene-action="choose-asset"]').click();
      await wait(30);
      const firstLayer=scene.layers.length===1&&root.querySelectorAll('.combat-scene-item').length===1;
      const initialName=scene.layers[0].name==='山景';
      const parametersCollapsed=!root.querySelector('[data-scene-field="x"]');
      root.querySelector('[data-scene-action="toggle-panel"]').click();
      root.querySelector('[data-scene-action="toggle-panel"]').click();
      const panelToggleKeepsCollapsed=!root.querySelector('[data-scene-field="x"]');
      root.querySelector('[data-scene-action="add-layer"]').click();await wait(30);
      root.querySelector('[data-scene-asset-id="scene_asset_one"] [data-scene-action="choose-asset"]').click();await wait(30);
      const duplicateName=scene.layers.length===2&&scene.layers[0].name==='山景'&&scene.layers[1].name==='山景';
      root.querySelector('[data-scene-action="remove-layer"]').click();
      const renameButtonRemoved=!root.querySelector('[data-scene-action="rename-layer"]');
      const layerName=root.querySelector('[data-scene-action="select-layer"]');
      layerName.click();
      layerName.dispatchEvent(new MouseEvent('dblclick',{bubbles:true}));
      const renameInput=root.querySelector('[data-scene-rename]');renameInput.value='主山景';
      renameInput.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
      const renamed=scene.layers[0].name==='主山景';
      const parameterStayedCollapsed=!root.querySelector('[data-scene-field="x"]');
      root.querySelector('[data-scene-action="toggle-visible"]').click();
      const hidden=scene.layers[0].visible===false&&root.querySelectorAll('.combat-scene-item').length===0;
      root.querySelector('[data-scene-action="toggle-visible"]').click();
      root.querySelector('[data-scene-action="add-layer"]').click();
      await wait(30);
      root.querySelector('[data-scene-asset-id="scene_asset_two"] [data-scene-action="choose-asset"]').click();
      await wait(30);
      const order=[...root.querySelectorAll('.combat-scene-item')].map(node=>node.dataset.sceneLayerId);
      const ordered=order[0]===scene.layers[1].id&&order[1]===scene.layers[0].id;
      root.querySelector('[data-scene-action="move-down"]').click();
      const reordered=scene.layers[1].id===order[1];
      root.querySelector('[data-scene-action="toggle-editor"]').click();
      const parametersExpanded=Boolean(root.querySelector('[data-scene-field="x"]'));
      const position=root.querySelector('[data-scene-field="x"]');position.value='60';position.dispatchEvent(new Event('change',{bubbles:true}));
      const movedByNumber=Math.abs(scene.layers.find(layer=>layer.assetId==='scene_asset_two').x-.6)<.001;
      const handle=root.querySelector('.combat-scene-edit-controls [data-scene-handle="move"]');
      const controlsAtTopCenter=Math.abs(parseFloat(handle.parentElement.style.left)-battlefield.getBoundingClientRect().width/2)<.1
        &&parseFloat(handle.parentElement.style.top)===24;
      handle.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,button:0,clientX:100,clientY:100}));
      window.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,clientX:139,clientY:100}));
      window.dispatchEvent(new PointerEvent('pointerup',{bubbles:true,clientX:139,clientY:100}));
      const movedByDrag=scene.layers.find(layer=>layer.assetId==='scene_asset_two').x>.6;
      const linkedScaleRemoved=!root.querySelector('[data-scene-field="linkedScale"]');
      const xScaleInput=root.querySelector('[data-scene-field="scaleX"]');
      xScaleInput.value='120';xScaleInput.dispatchEvent(new Event('change',{bubbles:true}));
      const independentNumericScale=Math.abs(scene.layers.find(layer=>layer.assetId==='scene_asset_two').scaleY-1)<.001;
      const rotationInput=root.querySelector('[data-scene-field="rotation"]');
      rotationInput.value='30';rotationInput.dispatchEvent(new Event('change',{bubbles:true}));
      const editedLayer=()=>scene.layers.find(layer=>layer.assetId==='scene_asset_two');
      const opposite=layer=>{
        const area=battlefield.getBoundingClientRect(),base=Math.max(area.width,area.height),r=layer.rotation*Math.PI/180;
        return {x:area.left+layer.x*area.width+(-base*layer.scaleX/2)*Math.cos(r)-(base*layer.scaleY/2)*Math.sin(r),
          y:area.top+layer.y*area.height+(-base*layer.scaleX/2)*Math.sin(r)+(base*layer.scaleY/2)*Math.cos(r)};
      };
      const beforeFree={...editedLayer()},fixedBefore=opposite(beforeFree);
      let corner=root.querySelector('.combat-scene-edit-handle.tr'),cornerRect=corner.getBoundingClientRect();
      let pointerX=cornerRect.left+cornerRect.width/2,pointerY=cornerRect.top+cornerRect.height/2;
      corner.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,button:0,clientX:pointerX,clientY:pointerY}));
      window.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,clientX:pointerX+45*Math.cos(Math.PI/6),clientY:pointerY+45*Math.sin(Math.PI/6)}));
      window.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));
      const afterFree={...editedLayer()},fixedAfter=opposite(afterFree);
      const cornerFreeScale=afterFree.scaleX>beforeFree.scaleX+.05&&Math.abs(afterFree.scaleY-beforeFree.scaleY)<.01;
      const oppositeFixed=Math.hypot(fixedAfter.x-fixedBefore.x,fixedAfter.y-fixedBefore.y)<1;
      corner=root.querySelector('.combat-scene-edit-handle.tr');cornerRect=corner.getBoundingClientRect();
      pointerX=cornerRect.left+cornerRect.width/2;pointerY=cornerRect.top+cornerRect.height/2;
      corner.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,button:0,clientX:pointerX,clientY:pointerY}));
      window.dispatchEvent(new PointerEvent('pointermove',{bubbles:true,shiftKey:true,clientX:pointerX+40*Math.cos(Math.PI/6),clientY:pointerY+40*Math.sin(Math.PI/6)}));
      window.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));
      const afterLocked={...editedLayer()};
      const shiftKeepsRatio=Math.abs(afterLocked.scaleX/afterFree.scaleX-afterLocked.scaleY/afterFree.scaleY)<.001;
      root.querySelector('[data-scene-layer-id="'+scene.layers.find(layer=>layer.assetId==='scene_asset_two').id+'"] [data-scene-action="remove-layer"]').click();
      const referenceOnly=assets.length===2&&scene.layers.length===1;
      root.querySelector('[data-scene-action="open-library"]').click();await wait(30);
      const deleteAvailable=!root.querySelector('[data-scene-asset-id="scene_asset_two"] [data-scene-action="delete-asset"]').disabled;
      root.querySelector('[data-scene-asset-id="scene_asset_two"] [data-scene-action="delete-asset"]').click();
      root.querySelector('[data-scene-asset-id="scene_asset_two"] [data-scene-action="delete-asset"]').click();
      await wait(30);
      const deleted=assets.length===1&&flushes>0;
      root.querySelector('[data-scene-action="close-library"]').click();
      // Test scene groups: create group, rename, verify canvas clears on empty group, switch back, duplicate, delete!
      root.querySelector('[data-scene-action="add-group"]').click();
      const groupRenameInput=root.querySelector('[data-scene-group-rename]');
      const groupCreated=Array.isArray(scene.groups)&&scene.groups.length===2&&Boolean(groupRenameInput);
      if (groupRenameInput) {
        groupRenameInput.value='幽篁竹海';
        root.querySelector('[data-scene-action="save-group-rename"]').click();
      }
      const groupRenamed=scene.groups?.[1]?.name==='幽篁竹海'&&scene.layers.length===0&&root.querySelectorAll('.combat-scene-item').length===0;
      root.querySelector('[data-scene-group-id="scene_group_default"]').click();
      const groupSwitchedBack=scene.activeGroupId==='scene_group_default'&&scene.layers.length===1&&root.querySelectorAll('.combat-scene-item').length===1;
      root.querySelector('[data-scene-action="duplicate-group"]').click();
      const groupDuplicated=scene.groups.length===3&&scene.layers.length===1;
      root.querySelector('[data-scene-action="delete-group"]').click();
      root.querySelector('[data-scene-action="delete-group"]').click();
      const groupDeleted=scene.groups.length===2;
      controller.dispose();
      return {positionsDefaultOff,markersShownByToggle,markerAtAnchor,markerIsSmallDiamond,markerIsStationary,markerHasDragTarget,markersHidden,markersRestored,resizedMarkers,resizedMarkerFollows,rebuiltMarkers,
        importedBeforeLayer,importOnly,firstLayer,initialName,parametersCollapsed,panelToggleKeepsCollapsed,duplicateName,renameButtonRemoved,renamed,parameterStayedCollapsed,
        hidden,ordered,reordered,parametersExpanded,movedByNumber,controlsAtTopCenter,movedByDrag,linkedScaleRemoved,independentNumericScale,cornerFreeScale,oppositeFixed,shiftKeepsRatio,
        referenceOnly,deleteAvailable,deleted,groupCreated,groupRenamed,groupSwitchedBack,groupDuplicated,groupDeleted,saves,notices};
    })()`);
    for (const key of ['positionsDefaultOff','markersShownByToggle','markerAtAnchor','markerIsSmallDiamond','markerIsStationary','markerHasDragTarget','markersHidden','markersRestored','resizedMarkers','resizedMarkerFollows','rebuiltMarkers',
      'importedBeforeLayer','importOnly','firstLayer','initialName','parametersCollapsed','panelToggleKeepsCollapsed','duplicateName','renameButtonRemoved','renamed','parameterStayedCollapsed',
      'hidden','ordered','reordered','parametersExpanded','movedByNumber','controlsAtTopCenter','movedByDrag','linkedScaleRemoved','independentNumericScale','cornerFreeScale','oppositeFixed','shiftKeepsRatio',
      'referenceOnly','deleteAvailable','deleted','groupCreated','groupRenamed','groupSwitchedBack','groupDuplicated','groupDeleted']) {
      assert.equal(result[key], true, `${key}: ${JSON.stringify(result)}`);
    }
    assert.ok(result.saves >= 5, JSON.stringify(result));
    console.log('scene layer Electron interaction passed');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    window?.destroy();
    app.exit(process.exitCode || 0);
  }
}).catch(error => {console.error(error);app.exit(1);});
