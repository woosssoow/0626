const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../assets/item-simulator.js'), 'utf8');
// Execute the production geometry with a drawing stub, including initialization.
function crop(saved = null) {
  const canvas = {width:720, height:480, getContext:()=>null};
  const context = {
    cropImage:{width:800,height:400}, cropState:null,
    cropTarget:saved ? {type:'existing',iconId:'1000'} : null,
    root:{querySelector:()=>canvas},
    iconEntry:()=>({cropTransform:saved}), normalizeCropTransform:value=>value
  };
  vm.createContext(context);
  vm.runInContext(source.slice(source.indexOf('  function initCropState()'), source.indexOf('  async function saveCrop()')), context);
  context.initCropState();
  return context;
}
function near(actual, expected) {
  assert.ok(Math.abs(actual-expected)<1e-8, `Expected ${expected}, received ${actual}`);
}
function center(app) {
  const s=app.cropState,scale=s.baseScale*s.scale;
  return {x:s.offsetX+app.cropImage.width*scale/2,y:s.offsetY+app.cropImage.height*scale/2};
}
function frameCenter(app) {
  const r=app.cropState.rect;
  return {x:r.x+r.size/2,y:r.y+r.size/2};
}

test('越过白框边界后镜像与完整旋转不回正、不改变缩放',()=>{
  for(const axis of ['horizontal','vertical']) {
    const app=crop(),s=app.cropState,pivot=frameCenter(app);
    s.offsetX+=650;s.offsetY-=450;
    const original=center(app),scale=s.scale;
    app.toggleCropMirror(axis);
    const mirrored=center(app);
    near(mirrored.x,axis==='horizontal'?2*pivot.x-original.x:original.x);
    near(mirrored.y,axis==='vertical'?2*pivot.y-original.y:original.y);
    const underPivot=app.imagePointAtCanvas(pivot,s.baseScale*s.scale);
    for(let degrees=15;degrees<=360;degrees+=15) {
      app.rotateCrop(degrees);
      const now=center(app),angle=degrees*Math.PI/180;
      near(now.x,pivot.x+Math.cos(angle)*(mirrored.x-pivot.x)-Math.sin(angle)*(mirrored.y-pivot.y));
      near(now.y,pivot.y+Math.sin(angle)*(mirrored.x-pivot.x)+Math.cos(angle)*(mirrored.y-pivot.y));
      near(s.scale,scale);
      const current=app.imagePointAtCanvas(pivot,s.baseScale*s.scale);
      near(current.x,underPivot.x);near(current.y,underPivot.y);
    }
    app.toggleCropMirror(axis);
    near(center(app).x,original.x);near(center(app).y,original.y);
  }
});

test('镜像旋转后的缩放保持鼠标锚点并允许图片小于白框',()=>{
  for(const axis of ['horizontal','vertical']) {
    const app=crop(),s=app.cropState;
    s.offsetX+=500;s.offsetY+=350;
    app.toggleCropMirror(axis);app.rotateCrop(73);
    const anchor={x:510,y:315},original=center(app),originalScale=s.scale;
    const before=app.imagePointAtCanvas(anchor,s.baseScale*s.scale);
    app.zoomCrop(.3,anchor);
    near(s.scale,originalScale*.3);
    const after=app.imagePointAtCanvas(anchor,s.baseScale*s.scale);
    near(after.x,before.x);near(after.y,before.y);
    assert.ok(app.cropImage.height*s.baseScale*s.scale<s.rect.size);
    app.zoomCrop(1/.3,anchor);
    near(s.scale,originalScale);near(center(app).x,original.x);near(center(app).y,original.y);
  }
});

test('重新裁剪保留白框外的位置和不足覆盖白框的缩放',()=>{
  const saved={rotation:137,scale:.0008,centerX:2.5,centerY:-1.2,flipX:true,flipY:false,mirrorPoseVersion:3};
  const app=crop(saved),s=app.cropState,c=center(app);
  near(s.baseScale*s.scale/s.rect.size,saved.scale);
  near((c.x-s.rect.x)/s.rect.size,saved.centerX);
  near((c.y-s.rect.y)/s.rect.size,saved.centerY);
  near(s.rotation,saved.rotation);
  assert.equal(s.flipX,true);
});
