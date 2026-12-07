const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../assets/item-simulator.js'), 'utf8');
const clone = value => JSON.parse(JSON.stringify(value));

function fixture() {
  return {items:[{id:'test', name:'测试装备', equipmentMode:'random', quality:'白', slot:'chest', maxDurability:100,
    randomConfig:{qualityWeights:{白:100,绿:0,蓝:0,紫:0,金:0},standardValue:100,maxOptional:0,attributes:{}}}],
    sets:[], icons:[], equipped:{}, character:{}, activeItemId:'test'};
}
// Drive the production event handlers and persistence boundary without a native window.
function boot(initial=fixture()) {
  let stored=clone(initial);
  const controls = new Map();
  const root={innerHTML:'',contains:()=>false,
    querySelector:selector=>controls.get(selector)||null,
    querySelectorAll:selector=>[...controls.values()].filter(control=>control.selectors.includes(selector))};
  function control(selector,dataset={},selectors=[selector]) {
    const listeners=new Map();
    const node={dataset,selectors,value:0,checked:false,focus(){},dispatchEvent:event=>listeners.get(event.type)?.({target:node}),addEventListener:(type,fn)=>listeners.set(type,fn),
      fire(type='change'){assert.ok(listeners.has(type),`Missing ${type} handler for ${selector}`);listeners.get(type)({target:node});}};
    controls.set(selector,node);return node;
  }
  const quality={},weight={};
  for(const q of ['白','绿','蓝','紫','金']) {
    quality[q]=control(`[data-random-quality="${q}"]`,{randomQuality:q},['[data-random-quality]']);
    weight[q]=control(`[data-random-quality-weight="${q}"]`,{randomQualityWeight:q},['[data-random-quality-weight]']);
  }
  const standard=control('[data-random-standard-value]');
  const limit=control('[data-random-max-optional]');
  const name=control('[data-field="name"]',{field:'name'},['[data-field]']);
  const desc=control('[data-field="desc"]',{field:'desc'},['[data-field]']);
  const attrMode=control('[mode]',{randomAttrMode:'stats:外功攻击'},['[data-random-attr-mode]']);
  const attrMin=control('[min]',{randomAttrMin:'stats:外功攻击'},['[data-random-attr-chance],[data-random-attr-min],[data-random-attr-max]']);
  const attrMax=control('[max]',{randomAttrMax:'stats:外功攻击'},['[data-random-attr-chance],[data-random-attr-min],[data-random-attr-max]']);
  const attrChance=control('[chance]',{randomAttrChance:'stats:外功攻击'},['[data-random-attr-chance],[data-random-attr-min],[data-random-attr-max]']);
  const specialAttribute=control('[special-attribute]',{specialAttribute:'stats:会心'},['[data-special-attribute]']);
  const edit=control('[edit]',{itemAction:'edit'},['[data-item-action]']);
  const template=control('[template]',{itemAction:'template'},['[data-item-action]']);
  const templateQuality={};
  for(const q of ['白','绿','蓝','紫','金']) templateQuality[q]=control(`[template-quality-${q}]`,{templateQuality:q},['[data-template-quality]']);
  const filterQuality=control('[filter-quality-random]',{filterOption:'quality',value:'random'},['[data-filter-option]']);
  filterQuality.value='random';
  const save=control('[save]',{itemAction:'save'},['[data-item-action]']);
  const pasteName=control('[paste-name]',{itemAction:'paste-name'},['[data-item-action]']);
  const pasteDesc=control('[paste-desc]',{itemAction:'paste-desc'},['[data-item-action]']);
  const context={window:{__mudItemStore:{get:()=>clone(stored),save:value=>{stored=clone(value);}},jiuzhouNative:{readClipboard:()=>Promise.resolve('剪贴板粘贴内容')},addEventListener(){}},
    document:{getElementById:id=>id==='item-simulator-root'?root:null,addEventListener(){},activeElement:null},
    requestAnimationFrame:fn=>fn(),console,setTimeout,clearTimeout,Event:class Event{constructor(type){this.type=type;}}};
  vm.runInNewContext(source,context,{filename:'item-simulator.js'});
  return {root,quality,weight,standard,limit,name,desc,attrMode,attrMin,attrMax,attrChance,specialAttribute,edit,template,templateQuality,filterQuality,save,pasteName,pasteDesc,saved:()=>clone(stored)};
}

test('已有随机模板冷启动正常，不会在数据迁移时触发初始化错误',()=>{
  const app=boot();
  assert.match(app.root.innerHTML,/物品预览/);
  assert.match(app.root.innerHTML,/测试装备/);
});

test('随机属性实例统一四舍五入为整数，并保留在取整后的配置范围内',()=>{
  const initial=fixture();
  initial.items[0].randomConfig.attributes={stats:{'外功攻击':{mode:'guaranteed',baseChance:0,min:31.81,max:31.81}}};
  const app=boot(initial);
  assert.match(app.root.innerHTML,/◆外功攻击：<b>\+32<\/b>/);
  assert.doesNotMatch(app.root.innerHTML,/31\.81/);
});

test('启用品质自动分成连续不重叠的数值区间',()=>{
  const initial=fixture();
  initial.items[0].randomConfig.qualityWeights={白:100,绿:100,蓝:100,紫:100,金:100};
  initial.items[0].randomConfig.attributes={stats:{'外功攻击':{mode:'guaranteed',baseChance:0,min:25,max:40}}};
  const app=boot(initial);
  app.template.fire('click');
  app.templateQuality.白.fire('click');
  assert.match(app.root.innerHTML,/外功攻击[\s\S]*25 ～ 28/);
  app.templateQuality.绿.fire('click');
  assert.match(app.root.innerHTML,/外功攻击[\s\S]*29 ～ 31/);
  app.templateQuality.蓝.fire('click');
  assert.match(app.root.innerHTML,/外功攻击[\s\S]*32 ～ 34/);
  app.templateQuality.紫.fire('click');
  assert.match(app.root.innerHTML,/外功攻击[\s\S]*35 ～ 37/);
  app.templateQuality.金.fire('click');
  assert.match(app.root.innerHTML,/外功攻击[\s\S]*38 ～ 40/);
});

test('品质筛选支持随机装备，未改动的新装备始终排在最前',()=>{
  const initial=fixture();
  initial.items.push({id:'new',name:'新装备',equipmentMode:'fixed',quality:'白',slot:'chest',maxDurability:100});
  const app=boot(initial);
  const initialNewIndex=app.root.innerHTML.indexOf('data-item-id="new"');
  const initialRandomIndex=app.root.innerHTML.indexOf('data-item-id="test"');
  assert.ok(initialNewIndex>=0&&initialNewIndex<initialRandomIndex);
  app.filterQuality.checked=true;
  app.filterQuality.fire('change');
  assert.match(app.root.innerHTML,/value="random"/);
  assert.match(app.root.innerHTML,/随机装备/);
  assert.ok(app.root.innerHTML.indexOf('data-item-id="new"')<app.root.innerHTML.indexOf('data-item-id="test"'));
});

test('随机属性编辑器用整行状态和图例区分必出、概率与不生成',()=>{
  const app=boot();
  app.edit.fire('click');
  assert.match(app.root.innerHTML,/random-attribute-legend/);
  assert.match(app.root.innerHTML,/random-attribute-legend-item is-guaranteed/);
  assert.match(app.root.innerHTML,/random-attribute-legend-item is-chance/);
  assert.match(app.root.innerHTML,/random-attribute-legend-item is-none/);
  assert.match(app.root.innerHTML,/class="random-attribute-row is-none" data-random-attribute-row="stats:外功攻击"/);
});

test('固定装备可用“特”按钮把属性移动到附加属性区域',()=>{
  const initial=fixture();
  initial.items[0].equipmentMode='fixed';
  initial.items[0].randomConfig=null;
  initial.items[0].stats={'外功攻击':33,'会心':5};
  const app=boot(initial);
  app.edit.fire('click');
  assert.match(app.root.innerHTML,/data-special-attribute="stats:会心"/);
  app.specialAttribute.fire('click');
  assert.equal(app.saved().items[0].specialAttributes['stats:会心'],true);
  app.save.fire('click');
  assert.match(app.root.innerHTML,/item-additional-title">附加属性[\s\S]*◆会心：<b>\+5<\/b>/);
  assert.match(app.root.innerHTML,/◆外功攻击：<b>\+33<\/b>/);
});

test('随机装备的概率属性自动显示为附加属性，必出属性保留在基础区域',()=>{
  const initial=fixture();
  initial.items[0].randomConfig.attributes={stats:{
    '外功攻击':{mode:'guaranteed',baseChance:0,min:33,max:33},
    '会心':{mode:'chance',baseChance:100,min:5,max:5}
  }};
  const app=boot(initial);
  assert.match(app.root.innerHTML,/◆外功攻击：<b>\+33<\/b>[\s\S]*item-additional-title">附加属性[\s\S]*◆会心：<b>\+5<\/b>/);
});

test('旧主武器和副武器数据迁移为统一武器槽位',()=>{
  const initial=fixture();
  initial.items.push({id:'old-main',name:'旧主手',slot:'mainWeapon',handType:'主手',equipmentMode:'fixed'});
  initial.items.push({id:'old-off',name:'旧副手',slot:'offWeapon',handType:'副手',equipmentMode:'fixed'});
  initial.equipped={mainWeapon:'old-main',offWeapon:'old-off'};
  initial.equippedInstances={mainWeapon:{id:'main-instance',templateId:'old-main'},offWeapon:{id:'off-instance',templateId:'old-off'}};
  const app=boot(initial), saved=app.saved();
  assert.deepEqual(saved.items.slice(1).map(item=>item.slot),['weapon','weapon']);
  assert.deepEqual(saved.equipped,{mainWeapon:'old-main',offWeapon:'old-off'});
  assert.deepEqual(saved.equippedInstances,{mainWeapon:{id:'main-instance',templateId:'old-main'},offWeapon:{id:'off-instance',templateId:'old-off'}});
  assert.match(app.root.innerHTML,/13 槽装备总览/);
  assert.match(app.root.innerHTML,/value="weapon"/);
  assert.doesNotMatch(app.root.innerHTML,/<option value="mainWeapon"/);
  assert.doesNotMatch(app.root.innerHTML,/<option value="offWeapon"/);
});

test('名称和描述粘贴按钮读取剪贴板并写回装备',async()=>{
  const app=boot(); app.edit.fire('click');
  app.pasteName.fire('click'); app.pasteDesc.fire('click');
  await new Promise(resolve=>setTimeout(resolve,0));
  assert.equal(app.saved().items[0].name,'剪贴板粘贴内容');
  assert.equal(app.saved().items[0].desc,'剪贴板粘贴内容');
});

test('五种品质的勾选与权重写回模板，保存再载入不会恢复旧值',()=>{
  const app=boot();app.edit.fire('click');
  for(const [index,q] of ['白','绿','蓝','紫','金'].entries()) {
    app.quality[q].checked=true; app.quality[q].fire();
    assert.equal(app.saved().items[0].randomConfig.qualityWeights[q],100);
    app.weight[q].value=(index+1)*12.5;app.weight[q].fire();
    assert.equal(app.saved().items[0].randomConfig.qualityWeights[q],(index+1)*12.5);
    assert.equal(app.quality[q].checked,true);
  }
  app.quality.紫.checked=false;app.quality.紫.fire();
  assert.equal(app.saved().items[0].randomConfig.qualityWeights.紫,0);
  assert.equal(Number(app.weight.紫.value),0);
  app.weight.蓝.value=0;app.weight.蓝.fire();assert.equal(app.quality.蓝.checked,false);
  app.weight.蓝.value=35;app.weight.蓝.fire();assert.equal(app.quality.蓝.checked,true);
  app.save.fire('click');
  const restored=boot(app.saved());restored.edit.fire('click');
  assert.deepEqual(restored.saved().items[0].randomConfig.qualityWeights,{白:12.5,绿:25,蓝:35,紫:0,金:62.5});
  assert.match(restored.root.innerHTML,/data-random-quality-weight="绿" value="25"/);
});

test('标准价值、数量上限和词条规则连续修改后均被保存',()=>{
  const app=boot();app.edit.fire('click');
  app.standard.value=1234;app.standard.fire();
  app.limit.value=3;app.limit.fire();
  app.attrMode.value='chance';app.attrMode.fire();
  app.attrMin.value=15;app.attrMin.fire();
  app.attrMax.value=40;app.attrMax.fire();
  app.attrChance.value=30;app.attrChance.fire();
  const restored=boot(app.saved()),config=restored.saved().items[0].randomConfig;
  assert.equal(config.standardValue,1234);assert.equal(config.maxOptional,3);
  assert.deepEqual(config.attributes.stats['外功攻击'],{mode:'chance',baseChance:30,min:15,max:40});
  restored.edit.fire('click');
  assert.match(restored.root.innerHTML,/<\/textarea><\/label><button type="button" data-item-action="paste-desc">粘贴<\/button><\/div><h3>属性加成/);
  assert.match(restored.root.innerHTML,/data-item-action="paste-name">粘贴/);
});

test('图标裁剪支持旋转、旋转角度保存和重新裁剪恢复',()=>{
  const source=fs.readFileSync(path.join(__dirname,'../assets/item-simulator.js'),'utf8');
  assert.doesNotMatch(source,/data-item-action="crop-rotate-left"/);
  assert.doesNotMatch(source,/data-item-action="crop-rotate-right"/);
  assert.doesNotMatch(source,/data-item-action="crop-rotate-reset"/);
  assert.match(source,/data-item-action="crop-mirror-horizontal"/);
  assert.match(source,/data-item-action="crop-mirror-vertical"/);
  assert.match(source,/flipX/);
  assert.match(source,/flipY/);
  assert.match(source,/cropState\.rotation/);
  assert.match(source,/ctx\.rotate\(cropState\.rotation\*Math\.PI\/180\);\s*ctx\.scale\(cropState\.flipX\?-1:1,cropState\.flipY\?-1:1\)/);
  assert.match(source,/entry\.cropTransform=cropTransform/);
  assert.match(source,/normalizeCropTransform\(entry\.cropTransform\)/);
  assert.match(source,/event\.altKey\|\|event\.button===2/);
  assert.match(source,/type:'rotate'/);
  assert.match(source,/Math\.atan2\(point\.y-center\.y,point\.x-center\.x\)/);
  assert.match(source,/contextmenu/);
  assert.match(source,/previousRotation/);
  assert.match(source,/frameCenter=\{x:frame\.x\+frame\.size\/2,y:frame\.y\+frame\.size\/2\}/);
  assert.match(source,/nextCenter=\{x:frameCenter\.x\+cos\*dx-sin\*dy,y:frameCenter\.y\+sin\*dx\+cos\*dy\}/);
  assert.match(source,/2\*frameCenter\.x-imageCenter\.x/);
  assert.match(source,/2\*frameCenter\.y-imageCenter\.y/);
  assert.match(source,/cropState\.rotation=\(\(-\(cropState\.rotation\|\|0\)\+180\)%360\+360\)%360-180/);
  assert.match(source,/mirrorPoseVersion:3/);
  assert.match(source,/saved\.mirrorPoseVersion<3\&\&saved\.flipX!==saved\.flipY/);
  assert.match(source,/drag\.type==='pan'\)\{[\s\S]*?cropState\.offsetY=drag\.offsetY\+point\.y-drag\.start\.y;[\s\S]*?drawCrop\(\);/);
  assert.doesNotMatch(source,/ensureCropImageCover/);
  assert.match(source,/function zoomCrop\(factor,anchor\)\{[\s\S]*?cropState\.offsetY=anchor\.y-rotatedY-cropImage\.height\*nextScale\/2;\s*\}/);
  assert.match(source,/function rotateCrop\(degrees,keepDrag=false\)\{[\s\S]*?cropState\.rotation=rotation;if\(!keepDrag\)cropState\.drag=null;\s*drawCrop\(\);/);
  assert.match(source,/function toggleCropMirror\(axis\)\{[\s\S]*?cropState\.rotation=\(\(-\(cropState\.rotation\|\|0\)\+180\)%360\+360\)%360-180;[\s\S]*?drawCrop\(\);/);
});

test('物品卡片按真实 bind 字段渲染，不再写死装备后绑定',()=>{
  const initial=fixture();
  initial.items[0].equipmentMode='fixed';
  initial.items[0].randomConfig=null;
  initial.items[0].bind='none';
  let app=boot(initial);
  assert.match(app.root.innerHTML,/<div>不绑定<\/div>/);
  assert.doesNotMatch(app.root.innerHTML,/<div>装备后绑定<\/div>/);

  initial.items[0].bind='pickup';
  app=boot(initial);
  assert.match(app.root.innerHTML,/<div>拾取后绑定<\/div>/);

  initial.items[0].bind='equip';
  app=boot(initial);
  assert.match(app.root.innerHTML,/<div>装备后绑定<\/div>/);
});

test('穿齐数值型套装后，模拟角色面板实时叠加套装四维与衍生属性及评分',()=>{
  const initial=fixture();
  initial.items=[
    {id:'w1',name:'青竹剑',equipmentMode:'fixed',quality:'蓝',slot:'weapon',handType:'单手',weaponCategory:'剑',setId:'set_qz',maxDurability:100,stats:{'外功攻击':10}},
    {id:'c1',name:'青竹衫',equipmentMode:'fixed',quality:'蓝',slot:'chest',setId:'set_qz',maxDurability:100,stats:{}}
  ];
  initial.sets=[{
    id:'set_qz',name:'青竹套',itemIds:['w1','c1'],
    tiers:[{count:2,kind:'numeric',text:'+20力道、+50外攻',fixedStats:{'力道':20,'外功攻击':50},percentStats:{},scoreAdjustment:0}]
  }];
  initial.character={level:10,force:20,qi:20,bone:20,dex:20};
  initial.equipped={mainWeapon:'w1',chest:'c1'};
  initial.activeItemId='w1';
  const app=boot(initial);
  // 四维区域必须显示 力道 20 -> +20 -> 40
  assert.match(app.root.innerHTML,/stat-row is-native"><span>力道<\/span><span>20<\/span><span class="positive">\+20<\/span><b>40<\/b>/);
  // 衍生外功攻击增量应包含武器+10、套装直接+50以及+20力道带来的衍生增量(+2)，总增量 62
  assert.match(app.root.innerHTML,/stat-row"><span>外功攻击<\/span><span>[^<]+<\/span><span class="positive">\+62<\/span>/);
  // 套装评分应包含武器+10、套装+50外攻、+20力道(20分)及 LV40 标准武学基线(套路wai=90/内功wai_def=70)下力道衍生的外攻(+11)与外防(+5.4×0.8=4.32) = 95.32
  assert.match(app.root.innerHTML,/当前装备评分 <b>95\.32<\/b>/);
});

test('武器编辑页补齐伤害系数/内外功构成/额外外内攻/会心招架，并移除无用的攻击范围(固定)',()=>{
  const initial=fixture();
  initial.items=[{
    id:'wp_1',name:'紫薇软剑',equipmentMode:'fixed',quality:'紫',slot:'weapon',handType:'单手',weaponCategory:'剑',
    bind:'equip',maxDurability:100,
    combatProfile:{weaponType:'剑',interval:2.0,range:2,power:1.35,externalRatio:40,internalRatio:60,externalPower:5,internalPower:18,canCrit:true,canParry:false}
  }];
  initial.activeItemId='wp_1';
  const app=boot(initial);
  // 预览卡片展示武器伤害结构标签
  assert.match(app.root.innerHTML,/系数 1\.35x/);
  assert.match(app.root.innerHTML,/外40%\/内60%/);
  assert.match(app.root.innerHTML,/额外外攻 \+5/);
  assert.match(app.root.innerHTML,/额外内攻 \+18/);
  assert.match(app.root.innerHTML,/不可招架/);

  app.edit.fire('click');
  assert.match(app.root.innerHTML,/data-combat="power"/);
  assert.match(app.root.innerHTML,/data-combat="externalRatio"/);
  assert.match(app.root.innerHTML,/data-combat="internalRatio"/);
  assert.match(app.root.innerHTML,/data-combat="externalPower"/);
  assert.match(app.root.innerHTML,/data-combat="internalPower"/);
  assert.match(app.root.innerHTML,/data-combat-bool="canCrit"/);
  assert.match(app.root.innerHTML,/data-combat-bool="canParry"/);
  assert.doesNotMatch(app.root.innerHTML,/攻击范围（固定）/);
});

test('固定装备编辑页提供紧凑同行合并词条、7项战斗机制词条与折叠元数据抽屉，非零词条自动高亮',()=>{
  const initial=fixture();
  initial.items=[{
    id:'wp_mod',name:'疾风剑',equipmentMode:'fixed',quality:'金',slot:'weapon',handType:'单手',weaponCategory:'剑',
    bind:'equip',maxDurability:100,
    nativeStats:{'力道':15},stats:{'外功攻击':80},combatStats:{'攻速加成':12,'造成伤害加成':8,'受到伤害减免':10},
    combatProfile:{weaponType:'剑',interval:1.8,range:2,power:1.2}
  }];
  initial.equipped={mainWeapon:'wp_mod'};
  initial.activeItemId='wp_mod';
  const app=boot(initial);
  // 预览卡片与角色面板显示战斗机制词条
  assert.match(app.root.innerHTML,/◆攻速加成：<b>\+12%<\/b>/);
  assert.match(app.root.innerHTML,/◆造成伤害加成：<b>\+8%<\/b>/);
  assert.match(app.root.innerHTML,/战斗机制修正/);
  assert.match(app.root.innerHTML,/受到伤害减免/);

  app.edit.fire('click');
  assert.match(app.root.innerHTML,/editor-head is-sticky/);
  assert.match(app.root.innerHTML,/editor-hero-card/);
  assert.match(app.root.innerHTML,/attr-pair-cell is-nonzero/);
  assert.match(app.root.innerHTML,/combat-mod-cell is-nonzero/);
  assert.match(app.root.innerHTML,/data-combat-stat="攻速加成"/);
  assert.match(app.root.innerHTML,/combat-fields-3col/);
  assert.match(app.root.innerHTML,/editor-meta-drawer/);
});
