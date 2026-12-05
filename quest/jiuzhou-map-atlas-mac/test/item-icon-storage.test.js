const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../assets/item-simulator.js'), 'utf8');
const clone = value => JSON.parse(JSON.stringify(value));

function boot(initial) {
  let stored=clone(initial);
  const nativeSaves=[];
  const root={innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[]};
  const context={
    window:{
      __mudItemStore:{get:()=>clone(stored),save:value=>{stored=clone(value);}},
      jiuzhouNative:{saveIcon:payload=>{nativeSaves.push(payload);return Promise.resolve(payload);}},
      addEventListener(){}
    },
    document:{getElementById:id=>id==='item-simulator-root'?root:null,addEventListener(){}},
    requestAnimationFrame:fn=>fn(),console,setTimeout,clearTimeout,
    Event:class Event{constructor(type){this.type=type;}}
  };
  vm.runInNewContext(source,context,{filename:'item-simulator.js'});
  return {saved:()=>clone(stored),nativeSaves};
}

function itemIcon(id,sourceDataUrl,dataUrl) {
  return {id,dataUrl,sourceDataUrl,originalName:'六格装备.png',createdAt:'2026-01-01T00:00:00.000Z',updatedAt:'2026-01-01T00:00:00.000Z'};
}

test('相同原图的多个裁剪图标迁移到同一个共享原图资源',()=>{
  const original='data:image/png;base64,QUJDREVGRw==';
  const app=boot({schemaVersion:3,items:[],icons:[itemIcon('1000',original,'data:image/png;base64,QQ=='),itemIcon('1001',original,'data:image/png;base64,Qg==')],sets:[],character:{},equipped:{},activeItemId:''});
  const saved=app.saved();
  assert.equal(saved.iconSources.length,1);
  assert.equal(saved.iconSources[0].dataUrl,original);
  assert.equal(saved.icons[0].sourceId,saved.icons[1].sourceId);
  assert.equal(Object.hasOwn(saved.icons[0],'sourceDataUrl'),false);
  assert.equal(Object.hasOwn(saved.icons[1],'sourceDataUrl'),false);
  assert.equal(new Set(app.nativeSaves.map(payload=>payload.sourceId)).size,1);
  const restored=boot(saved).saved();
  assert.deepEqual(restored.iconSources,saved.iconSources);
  assert.deepEqual(restored.icons,saved.icons);
});

test('相同二进制内容但数据类型头不同的原图也能复用',()=>{
  const png='data:image/png;base64,QUJDREVGRw==';
  const jpegHeader='data:image/jpeg;base64,QUJDREVGRw==';
  const app=boot({schemaVersion:3,items:[],icons:[itemIcon('1000',png,'data:image/png;base64,QQ=='),itemIcon('1001',jpegHeader,'data:image/png;base64,Qg==')],sets:[],character:{},equipped:{},activeItemId:''});
  const saved=app.saved();
  assert.equal(saved.iconSources.length,1);
  assert.equal(saved.icons[0].sourceId,saved.icons[1].sourceId);
});

test('图标源文件使用共享 sources 目录并保留旧文件清理入口',()=>{
  const main=fs.readFileSync(path.join(__dirname,'../main.js'),'utf8');
  const preload=fs.readFileSync(path.join(__dirname,'../preload.js'),'utf8');
  assert.match(main,/path\.join\(directory, 'sources'\)/);
  assert.match(main,/safeIconSourceId\(payload\.sourceId\)/);
  assert.match(main,/fs\.rm\(path\.join\(directory, `\$\{iconId\}\.source`\), \{force: true\}\)/);
  assert.match(main,/function deleteIconSourceAsset\(/);
  assert.match(preload,/deleteIconSource: \(sourceId\) => ipcRenderer\.invoke\('icons:delete-source', sourceId\)/);
});
