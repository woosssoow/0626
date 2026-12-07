(() => {
  'use strict';

  const SLOT_DEFS = [
    ['weapon','武器'],['head','头部'],['chest','衣服'],['inner','内甲'],['wrists','护腕'],['waist','腰部'],['legs','裤子'],['feet','鞋子'],['bracelet','手镯'],['necklace','项链'],['ring1','戒指1'],['ring2','戒指2']
  ];
  const ROLE_SLOT_DEFS = [
    ['mainWeapon','主武器'],['offWeapon','副武器'],...SLOT_DEFS.filter(([slot])=>slot!=='weapon')
  ];
  const WEAPON_CATEGORY_OPTIONS = ['拳套','枪','棍','鞭','暗器','剑','刀'];
  const NATIVE_ATTRS = ['力道','气劲','根骨','身法'];
  const ATTRS = ['外功攻击','内功攻击','外功防御','内功防御','气血上限','内力上限','命中','闪避','会心','御心','招架'];
  const COMBAT_MOD_ATTRS = ['攻速加成','造成伤害加成','受到伤害减免','造成治疗加成','受到治疗加成','普攻回内概率','普攻回内比例'];
  const COMBAT_MOD_SHORT = {'攻速加成':'攻速','造成伤害加成':'增伤','受到伤害减免':'减伤','造成治疗加成':'治疗','受到治疗加成':'受疗','普攻回内概率':'回内率','普攻回内比例':'回内量'};
  const COLORS = {白:'#d7d7d7',绿:'#42d66b',蓝:'#4aa3ff',紫:'#c05cff',金:'#ffc928'};
  const QUALITY_VALUE_MULTIPLIERS = {白:1,绿:1.2,蓝:1.4,紫:1.6,金:2};
  const EQUIPMENT_MODES = {fixed:'固定装备',random:'随机装备'};
  const RANDOM_ATTRIBUTE_DEFS = [
    ...NATIVE_ATTRS.map(key=>({group:'nativeStats',key,label:key,kind:'四维固定值',cat:'native'})),
    ...NATIVE_ATTRS.map(key=>({group:'nativePercents',key,label:`${key}%`,kind:'四维百分比',cat:'native'})),
    ...ATTRS.map(key=>({group:'stats',key,label:key,kind:'衍生属性固定值',cat:'derived'})),
    ...ATTRS.map(key=>({group:'statPercents',key,label:`${key}%`,kind:'衍生属性百分比',cat:'derived'})),
    ...COMBAT_MOD_ATTRS.map(key=>({group:'combatStats',key,label:`${key}%`,kind:'战斗机制词条',cat:'combat'}))
  ];
  const CURRENCY_UNITS = [['gold','金','currency-gold.svg'],['silver','银','currency-silver.svg'],['copper','铜','currency-copper.svg']];
  const DEFAULT_CHARACTER = {level:1, force:13, qi:13, bone:13, dex:13, martial:{套路:0,内功:0,轻功:0}, manual:false, base:{}};
  const DEFAULT_RATING_BASELINE = {level:40, force:100, qi:100, bone:100, dex:100, martial:{套路:100,内功:100,轻功:100}, manual:false, base:{}};
  const SCORE_WEIGHTS = {'力道':1,'气劲':1,'根骨':1,'身法':1,'外功攻击':1,'内功攻击':1,'外功防御':0.8,'内功防御':0.8,'气血上限':0.04,'内力上限':0.06,'命中':1.2,'闪避':1.2,'会心':1.5,'御心':1.3,'招架':1.1,'攻速加成':4,'造成伤害加成':5,'受到伤害减免':5,'造成治疗加成':2.5,'受到治疗加成':2.5,'普攻回内概率':2,'普攻回内比例':6};
  const DAMAGE_REDUCTION_MAX_PCT = 75;
  const root = document.getElementById('item-simulator-root');
  if (!root) return;
  let data = window.__mudItemStore?.get?.() || {schemaVersion:4,items:[],icons:[],iconSources:[],sets:[],character:DEFAULT_CHARACTER,equipped:{},equippedInstances:{},instances:{},activeItemId:''};
  let selectedId = data.activeItemId || data.items[0]?.id || '';
  let filters = {text:'',quality:[],slot:[],level:[],weaponCategory:[]};
  let sortBy = 'default';
  let sortDir = 'desc';
  let quickHandType = '';
  let quickSetId = '';
  let iconStatusFilter = 'all';
  let auditFilter = 'all';
  const LIBRARY_PAGE_SIZE = 80;
  let libraryRenderedCount = LIBRARY_PAGE_SIZE;
  let lastVisibleItems = [];
  const QUALITY_ORDER = {金:5,紫:4,蓝:3,绿:2,白:1};
  let openFilterKey = '';
  let filterDismissBound = false;
  let cropSource = '';
  let cropTarget = null;
  let cropImage = null;
  let cropState = null;
  let viewMode = 'preview';
  const previewInstances = new Map();
  const sampleSimCache = new Map();
  let sampleSimSeedBump = 0;
  const iconObjectUrlCache = new Map();
  const templateQualitySelections = new Map();
  let itemClickTimer = null;
  let itemRowEventsBound = false;
  let setManagerOpen = false;
  let setManagerEditingId = '';
  let setManagerQuery = '';
  let setManagerOnlySelected = false;
  let setManagerShowAllUnselected = false;
  const SET_MANAGER_UNSELECTED_LIMIT = 120;
  const expandedSetTierKeys = new Set();
  let draggedItemId = '';
  let iconLibraryOpen = false;
  let iconLibraryQuery = '';
  let iconLibraryFilter = 'all';
  let iconChoiceOpen = false;
  let iconUploadTarget = 'item';
  let batchEditOpen = false;
  let batchDraft = null;
  let lastBatchUndoSnapshot = null;
  let setManagerSearchTimer = 0;
  let iconLibrarySearchTimer = 0;
  let editorMetaOpen = false;
  let randomAttrOnlyEnabled = false;
  let randomAttrCategory = 'all';
  const itemSearchIndexCache = new Map();

  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const id = () => `item_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`;
  const setId = () => `set_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`;
  const iconSourceId = () => `source_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`;
  const blank = () => ({id:id(),name:'新装备',desc:'',quality:'白',equipmentMode:'fixed',slot:'chest',bind:'none',levelReq:1,durability:100,maxDurability:100,enhance:0,iconId:'',value:{silver:0},stats:{},statPercents:{},nativeStats:{},nativePercents:{},combatStats:{},specialAttributes:{},scoreAdjustment:0,specialEffects:[],setId:'',equipType:'护具',handType:'',weaponCategory:'',combatProfile:null,randomConfig:null});
  function iconSourcePayload(value) {
    const text=String(value||''),comma=text.indexOf(',');
    return comma>=0?text.slice(comma+1):text;
  }
  function iconSourceFingerprint(value) {
    const payload=iconSourcePayload(value);
    let hash=2166136261;
    for(let index=0;index<payload.length;index+=1) { hash^=payload.charCodeAt(index);hash=Math.imul(hash,16777619); }
    return `${payload.length}:${(hash>>>0).toString(16)}`;
  }
  function normalizeIconSource(entry) {
    if (!entry || typeof entry !== 'object') return null;
    const sourceId=String(entry.id||'');
    const dataUrl=typeof entry.dataUrl==='string'?entry.dataUrl:'';
    const fileName=typeof entry.fileName==='string'?entry.fileName:'';
    if (!/^[A-Za-z0-9_-]+$/.test(sourceId)||(!dataUrl&&!fileName)) return null;
    const normalized={id:sourceId,fingerprint:String(entry.fingerprint||(dataUrl?iconSourceFingerprint(dataUrl):'')),originalName:String(entry.originalName||''),createdAt:String(entry.createdAt||new Date().toISOString()),updatedAt:String(entry.updatedAt||entry.createdAt||new Date().toISOString())};
    if (dataUrl) normalized.dataUrl=dataUrl;
    if (fileName) normalized.fileName=fileName;
    if (typeof entry.mime==='string'&&entry.mime) normalized.mime=entry.mime;
    return normalized;
  }
  function normalizeIconEntry(entry) {
    if (!entry || typeof entry !== 'object') return null;
    const iconId = String(entry.id || '');
    if (!/^\d+$/.test(iconId)) return null;
    const dataUrl = typeof entry.dataUrl === 'string' ? entry.dataUrl : '';
    const fileName = typeof entry.fileName === 'string' ? entry.fileName : '';
    const normalized = {
      id: iconId,
      ...(dataUrl ? {dataUrl} : (!fileName ? {dataUrl: ''} : {})),
      ...(fileName ? {fileName} : {}),
      sourceId: String(entry.sourceId || ''),
      cropTransform: normalizeCropTransform(entry.cropTransform),
      originalName: String(entry.originalName || ''),
      createdAt: String(entry.createdAt || new Date().toISOString()),
      updatedAt: String(entry.updatedAt || entry.createdAt || new Date().toISOString())
    };
    // Kept only long enough for migrateIcons() to move old per-icon source
    // data into the shared iconSources collection. Do not create an empty
    // legacy field for new entries, otherwise every startup looks migrated.
    if (typeof entry.sourceDataUrl === 'string' && entry.sourceDataUrl) normalized.sourceDataUrl=entry.sourceDataUrl;
    return normalized;
  }
  function nextIconId() {
    const max = (data.icons || []).reduce((highest, entry) => Math.max(highest, Number(entry?.id) || 0), 999);
    return String(max + 1);
  }
  function nextIconSourceId() {
    let sourceId=iconSourceId();
    while ((data.iconSources||[]).some(source=>source.id===sourceId)) sourceId=iconSourceId();
    return sourceId;
  }
  function iconEntry(iconId) { return (data.icons || []).find(entry => entry.id === String(iconId)) || null; }
  function iconSourceEntry(sourceId) { return (data.iconSources || []).find(source => source.id === String(sourceId)) || null; }
  function iconObjectUrl(cacheKey, dataUrl) {
    const source=String(dataUrl||'');
    if (!source) return '';
    if (!/^data:image\//i.test(source)) return source;
    const urlApi=globalThis.URL;
    if (!urlApi?.createObjectURL || typeof globalThis.Blob!=='function' || typeof globalThis.atob!=='function') return source;
    const cached=iconObjectUrlCache.get(cacheKey);
    if (cached?.dataUrl===source) return cached.url;
    if (cached?.url) urlApi.revokeObjectURL?.(cached.url);
    try {
      const comma=source.indexOf(',');
      if (comma<0) return source;
      const header=source.slice(0,comma),payload=source.slice(comma+1);
      const mime=/^data:([^;,]+)/i.exec(header)?.[1]||'image/png';
      const binary=globalThis.atob(payload),bytes=new Uint8Array(binary.length);
      for(let index=0;index<binary.length;index+=1) bytes[index]=binary.charCodeAt(index);
      const url=urlApi.createObjectURL(new globalThis.Blob([bytes],{type:mime}));
      iconObjectUrlCache.set(cacheKey,{dataUrl:source,url});
      return url;
    } catch (_) { return source; }
  }
  function releaseIconObjectUrl(iconId) {
    const key=String(iconId||'');
    const cached=iconObjectUrlCache.get(key);
    if (cached?.url) globalThis.URL?.revokeObjectURL?.(cached.url);
    iconObjectUrlCache.delete(key);
  }
  function clearIconObjectUrlCache() {
    iconObjectUrlCache.forEach(entry=>{if(entry?.url)globalThis.URL?.revokeObjectURL?.(entry.url);});
    iconObjectUrlCache.clear();
  }
  function iconEntryUrl(entry) {
    if (!entry) return '';
    if (entry.dataUrl) return iconObjectUrl(String(entry.id),entry.dataUrl);
    if (entry.id && window.__mudItemStore?.iconUrl) return window.__mudItemStore.iconUrl(entry);
    return '';
  }
  function iconUrl(item) {
    const entry=iconEntry(item?.iconId);
    const resolved=iconEntryUrl(entry);
    if (resolved) return resolved;
    return item?.icon ? iconObjectUrl(`legacy:${item.id}`,item.icon) : '';
  }
  function iconSource(entry) { return iconSourceEntry(entry?.sourceId)?.dataUrl || entry?.sourceDataUrl || entry?.dataUrl || ''; }
  function findIconSource(dataUrl) {
    if (!dataUrl) return null;
    const fingerprint=iconSourceFingerprint(dataUrl),payload=iconSourcePayload(dataUrl);
    return (data.iconSources||[]).find(source=>source.fingerprint===fingerprint&&(!source.dataUrl||iconSourcePayload(source.dataUrl)===payload))||null;
  }
  function ensureIconSource(dataUrl,originalName='') {
    if (!dataUrl) return '';
    let source=findIconSource(dataUrl);
    if (!source) {
      const now=new Date().toISOString();
      source={id:nextIconSourceId(),dataUrl,fingerprint:iconSourceFingerprint(dataUrl),originalName:String(originalName||''),createdAt:now,updatedAt:now};
      data.iconSources.push(source);
    } else if (!source.originalName&&originalName) source.originalName=String(originalName);
    return source.id;
  }
  function pruneUnusedIconSources() {
    const used=new Set((data.icons||[]).map(entry=>entry.sourceId).filter(Boolean));
    const removed=(data.iconSources||[]).filter(source=>!used.has(source.id));
    if (removed.length) data.iconSources=data.iconSources.filter(source=>used.has(source.id));
    return removed;
  }
  function normalizeCropTransform(value) {
    if (!value || !['rotation','scale','centerX','centerY'].every(key=>Number.isFinite(value[key])) || value.scale<=0) return null;
    return {rotation:value.rotation,scale:value.scale,centerX:value.centerX,centerY:value.centerY,flipX:value.flipX===true,flipY:value.flipY===true,mirrorPoseVersion:Number.isFinite(value.mirrorPoseVersion)?value.mirrorPoseVersion:1};
  }
  function iconUsage(iconId) { return data.items.filter(item => item.iconId === String(iconId)); }
  function valueCopper(item) {
    const value = item?.value;
    const raw = typeof value === 'number' ? value : value?.silver ?? value?.silverCopper ?? item?.valueCopper ?? 0;
    return Math.max(0, Math.floor(Number(raw) || 0));
  }
  function currencyParts(copper) {
    const total = Math.max(0, Math.floor(Number(copper) || 0));
    return {gold:Math.floor(total / 10000), silver:Math.floor((total % 10000) / 100), copper:total % 100};
  }
  function currencyMarkup(item) {
    const parts = currencyParts(valueCopper(item));
    const units = CURRENCY_UNITS.map(([key,label,icon]) => parts[key] > 0 ? `<span class="item-currency-unit currency-${key}" title="${label}${parts[key]}"><b>${parts[key]}</b><img src="${icon}" alt="${label}"></span>` : '').join('');
    return `<div class="item-value">${units ? `<span class="item-currency-list">${units}</span>` : '<span class="item-value-empty">无价值</span>'}</div>`;
  }
  async function persistIcon(entry) {
    if (!entry || !window.jiuzhouNative?.saveIcon || !entry.dataUrl) return;
    let source=iconSourceEntry(entry.sourceId);
    if (!source) {
      const sourceId=ensureIconSource(entry.sourceDataUrl||entry.dataUrl,entry.originalName);
      entry.sourceId=sourceId;
      source=iconSourceEntry(sourceId);
    }
    try {
      const saved=await window.jiuzhouNative.saveIcon({id:entry.id,dataUrl:entry.dataUrl,sourceId:source?.id||'',sourceDataUrl:source?.dataUrl||''});
      if (saved?.fileName && typeof window.jiuzhouNative?.loadIconSource === 'function') {
        entry.fileName=saved.fileName;
        delete entry.dataUrl;
        delete entry.sourceDataUrl;
        if (source) {
          source.fileName=saved.sourceFileName||source.fileName||`${source.id}.source`;
          if (source.dataUrl) delete source.dataUrl;
        }
      }
    }
    catch (error) { console.warn(`图标 ${entry.id} 保存失败：${error.message || error}`); }
  }
  function migrateIcons() {
    let changed = false;
    if (!Array.isArray(data.icons)) { data.icons = []; changed = true; }
    const rawSources=Array.isArray(data.iconSources)?data.iconSources:[];
    const normalizedSources=rawSources.map(normalizeIconSource).filter(Boolean);
    if (normalizedSources.length!==rawSources.length) changed=true;
    data.iconSources=normalizedSources;
    const normalized = data.icons.map(normalizeIconEntry).filter(Boolean);
    if (normalized.length !== data.icons.length) changed = true;
    data.icons = normalized;
    data.items.forEach(item => {
      let entry = item.iconId ? iconEntry(item.iconId) : null;
      if (!entry && item.icon) {
        entry = data.icons.find(candidate => candidate.dataUrl === item.icon) || null;
        if (!entry) {
          const now = new Date().toISOString();
          entry = {id:nextIconId(),dataUrl:item.icon,sourceDataUrl:item.iconOriginal || item.icon,originalName:'',createdAt:now,updatedAt:now};
          data.icons.push(entry);
        }
        item.iconId = entry.id;
        changed = true;
      }
      if (item.iconId && !iconEntry(item.iconId)) { item.iconId = ''; changed = true; }
      if (Object.prototype.hasOwnProperty.call(item, 'icon')) { delete item.icon; changed = true; }
      if (Object.prototype.hasOwnProperty.call(item, 'iconOriginal')) { delete item.iconOriginal; changed = true; }
    });
    data.icons.forEach(entry=>{
      const previousSourceId=entry.sourceId;
      const source=iconSourceEntry(previousSourceId);
      const sourceId=source?.id||ensureIconSource(entry.sourceDataUrl||entry.dataUrl,entry.originalName);
      if (entry.sourceId!==sourceId) { entry.sourceId=sourceId; changed=true; }
      if (Object.prototype.hasOwnProperty.call(entry,'sourceDataUrl')) { delete entry.sourceDataUrl; changed=true; }
    });
    return changed;
  }
  const weaponTypeLabels = {fist:'拳脚',blade:'刀',sword:'剑',staff:'棍',spear:'枪',whip:'鞭',dart:'暗器'};
  const handTypeForPreset = preset => {
    if (['staff', 'spear'].includes(preset.weaponType) || ['sword_heavy','blade_horse','blade_mountain'].includes(preset.id)) return '双手';
    if (preset.id === 'dart_sleeve') return '副手';
    return '单手';
  };
  function seedWeaponPresets() {
    // 战斗模拟武器库不再自动迁移到物品模拟；物品库只保留用户主动录入的装备。
    return false;
  }
  function removeMigratedWeaponPresets() {
    const migratedIds = new Set(data.items.filter(item => item.sourcePresetId).map(item => item.id));
    if (!migratedIds.size) return false;
    data.items = data.items.filter(item => !migratedIds.has(item.id));
    Object.keys(data.equipped || {}).forEach(slot => {
      if (migratedIds.has(data.equipped[slot])) delete data.equipped[slot];
    });
    if (migratedIds.has(selectedId)) selectedId = data.items[0]?.id || '';
    return true;
  }
  function cleanMigratedCombatFields() {
    let changed = false;
    data.items.forEach(item => {
      const cp = item.combatProfile;
      if (!cp || !item.sourcePresetId) return;
      ['power','externalPower','internalPower','externalRatio','internalRatio'].forEach(key => {
        if (Object.prototype.hasOwnProperty.call(cp, key)) { delete cp[key]; changed = true; }
      });
      if (!Number.isFinite(Number(cp.range))) { cp.range = 1; changed = true; }
      if (cp.attackRange !== 1) { cp.attackRange = 1; changed = true; }
    });
    return changed;
  }
  function inferWeaponCategory(item) {
    const name=String(item?.name||'');
    if (name.includes('暗器')||name.includes('飞刀')||name.includes('袖箭')||name.includes('梅花镖')||name.includes('银针')||name.includes('飞蝗石')||name.includes('甩手箭')||name.includes('铁蒺藜')) return '暗器';
    if (name.includes('拳套')||name.includes('手套')) return '拳套';
    if (name.includes('枪')) return '枪';
    if (name.includes('棍')||name.includes('棒')) return '棍';
    if (name.includes('鞭')) return '鞭';
    if (name.includes('剑')) return '剑';
    if (name.includes('刀')) return '刀';
    if (name.includes('拳')) return '拳套';
    return '';
  }
  function isWeaponSlot(slot) { return slot==='weapon'; }
  function migrateWeaponSlots() {
    let changed=false;
    data.items.forEach(item=>{
      if (item.slot==='mainWeapon'||item.slot==='offWeapon') { item.slot='weapon'; changed=true; }
    });
    const equipped=data.equipped&&typeof data.equipped==='object'?data.equipped:{};
    if (Object.prototype.hasOwnProperty.call(equipped,'weapon')) {
      const item=data.items.find(candidate=>candidate.id===equipped.weapon);
      const target=item?.handType==='副手'?'offWeapon':'mainWeapon';
      if (!equipped[target]) equipped[target]=equipped.weapon;
      delete equipped.weapon;
      changed=true;
    }
    data.equipped=equipped;
    const instances=data.equippedInstances&&typeof data.equippedInstances==='object'?data.equippedInstances:{};
    if (Object.prototype.hasOwnProperty.call(instances,'weapon')) {
      const item=data.items.find(candidate=>candidate.id===instances.weapon.templateId||candidate.id===instances.weapon.id);
      const target=item?.handType==='副手'?'offWeapon':'mainWeapon';
      if (!instances[target]) instances[target]=instances.weapon;
      delete instances.weapon;
      changed=true;
    }
    data.equippedInstances=instances;
    return changed;
  }
  function migrateWeaponCategories() {
    let changed=false;
    const aliases={'拳':'拳套','套':'拳套','拳脚':'拳套','拳法':'拳套','手套':'拳套','剑法':'剑','刀法':'刀','棍法':'棍','枪法':'枪','鞭法':'鞭',fist:'拳套',spear:'枪',staff:'棍',whip:'鞭',dart:'暗器',sword:'剑',blade:'刀'};
    data.items.forEach(item=>{
      const current=String(item.weaponCategory||'').trim();
      const known=WEAPON_CATEGORY_OPTIONS.includes(current);
      const mapped=Object.prototype.hasOwnProperty.call(aliases,current)?aliases[current]:'';
      const next=isWeaponSlot(item.slot)?(known?current:mapped||inferWeaponCategory(item)):'';
      if (String(item.weaponCategory||'')===next) return;
      if (current&&!known&&!mapped&&current!=='自定义') item.legacyWeaponCategory=current;
      item.weaponCategory=next;
      changed=true;
    });
    return changed;
  }
  function migrateSets() {
    let changed = false;
    if (!Array.isArray(data.sets)) { data.sets = []; changed = true; }
    data.sets = data.sets.map(set => ({
      id: String(set?.id || setId()),
      name: String(set?.name || '未命名套装'),
      itemIds: Array.isArray(set?.itemIds) ? [...new Set(set.itemIds.filter(Boolean))] : [],
      tiers: Array.isArray(set?.tiers) ? set.tiers.map(tier => ({...tier, count: Math.max(1, Number(tier?.count) || 1), text: String(tier?.text || '')})) : []
    }));
    data.items.forEach(item => {
      const legacy = item.set;
      if (!item.setId && legacy?.name) {
        let set = data.sets.find(candidate => candidate.name === legacy.name);
        if (!set) {
          set = {id:setId(), name:String(legacy.name), itemIds:[], tiers:Array.isArray(legacy.tiers) ? legacy.tiers.map(tier => ({count:Math.max(1,Number(tier?.count)||1),text:String(tier?.text||'')})) : []};
          data.sets.push(set);
        }
        item.setId = set.id;
        set.itemIds.push(item.id);
        (legacy.parts || []).forEach(partName => {
          const member = data.items.find(candidate => candidate.name === partName);
          if (member) { member.setId = set.id; set.itemIds.push(member.id); }
        });
        changed = true;
      }
      if (item.set && !item.setId) { delete item.set; changed = true; }
      if (item.set) { delete item.set; changed = true; }
      if (item.setId && !data.sets.some(set => set.id === item.setId)) { item.setId = ''; changed = true; }
    });
    data.sets.forEach(set => {
      const members = data.items.filter(item => item.setId === set.id).map(item => item.id);
      const valid = set.itemIds.filter(itemId => data.items.some(item => item.id === itemId));
      const next = [...new Set([...valid, ...members])];
      if (next.length !== set.itemIds.length || next.some((itemId, index) => itemId !== set.itemIds[index])) changed = true;
      set.itemIds = next;
    });
    return changed;
  }
  function migrateValueData() {
    let changed = false;
    data.items.forEach(item => {
      if (typeof item.value === 'number') {
        const silver = Math.max(0, Math.floor(Number(item.value) || 0));
        item.value = silver > 0 ? {silver} : {};
        changed = true;
      } else if (item.value && typeof item.value === 'object' && Object.prototype.hasOwnProperty.call(item.value, 'silver')) {
        const silver = Math.max(0, Math.floor(Number(item.value.silver) || 0));
        if (item.value.silver !== silver) { item.value.silver = silver; changed = true; }
      }
      if (item.valueCopper !== undefined && Number.isFinite(Number(item.valueCopper)) && Number(item.valueCopper) > 0) {
        item.value = {...(item.value || {}), silver:Math.floor(Number(item.valueCopper))};
        delete item.valueCopper;
        changed = true;
      }
    });
    return changed;
  }
  function migrateScoringData() {
    let changed = false;
    if (!data.ratingBaseline || typeof data.ratingBaseline !== 'object') { data.ratingBaseline = {...DEFAULT_RATING_BASELINE, martial:{...DEFAULT_RATING_BASELINE.martial}}; changed = true; }
    data.ratingBaseline = {...DEFAULT_RATING_BASELINE,...data.ratingBaseline,martial:{...DEFAULT_RATING_BASELINE.martial,...(data.ratingBaseline.martial||{})}};
    data.items.forEach(item => {
      if (!item.stats || typeof item.stats !== 'object') { item.stats = {}; changed = true; }
      if (!item.statPercents || typeof item.statPercents !== 'object') { item.statPercents = {}; changed = true; }
      if (!item.nativeStats || typeof item.nativeStats !== 'object') { item.nativeStats = {}; changed = true; }
      if (!item.nativePercents || typeof item.nativePercents !== 'object') { item.nativePercents = {}; changed = true; }
      if (!item.combatStats || typeof item.combatStats !== 'object') { item.combatStats = {}; changed = true; }
      if (!item.specialAttributes || typeof item.specialAttributes !== 'object' || Array.isArray(item.specialAttributes)) { item.specialAttributes = {}; changed = true; }
      Object.keys(item.specialAttributes).forEach(key=>{const next=item.specialAttributes[key]===true;if(item.specialAttributes[key]!==next){item.specialAttributes[key]=next;changed=true;}});
      if (!Array.isArray(item.specialEffects)) { item.specialEffects = []; changed = true; }
      if (!Number.isFinite(Number(item.scoreAdjustment))) { item.scoreAdjustment = 0; changed = true; }
    });
    data.sets.forEach(set => set.tiers = (set.tiers||[]).map(tier => ({count:Math.max(1,Number(tier?.count)||1),text:String(tier?.text||''),kind:tier?.kind==='numeric'?'numeric':'text',fixedStats:{...(tier?.fixedStats||{})},percentStats:{...(tier?.percentStats||{})},combatStats:{...(tier?.combatStats||{})},scoreAdjustment:Number.isFinite(Number(tier?.scoreAdjustment))?Number(tier.scoreAdjustment):0})));
    return changed;
  }
  function migrateRandomData() {
    let changed=false;
    if (!data.equippedInstances || typeof data.equippedInstances!=='object') { data.equippedInstances={}; changed=true; }
    data.items.forEach(item=>{
      const mode=item.equipmentMode==='random'?'random':'fixed';
      if (item.equipmentMode!==mode) { item.equipmentMode=mode; changed=true; }
      if (mode==='random') {
        const before=JSON.stringify(item.randomConfig||null);
        ensureRandomConfig(item);
        if (JSON.stringify(item.randomConfig)!==before) changed=true;
      }
    });
    Object.keys(data.equippedInstances).forEach(slot=>{
      const instance=data.equippedInstances[slot];
      if (!instance||typeof instance!=='object'||!data.items.some(item=>item.id===instance.templateId||item.id===instance.id)) { delete data.equippedInstances[slot]; changed=true; }
    });
    return changed;
  }
  let itemMetricsCache = new WeakMap();
  let itemMetricsEpoch = 0;
  let lastFormulaParamsRef = null;
  let filterSearchTimer = 0;
  let itemsPageDirty = false;
  function invalidateItemMetricsCache() { itemMetricsEpoch += 1; sampleSimCache.clear(); }
  function isItemsPageActive() {
    const page = document.getElementById('item-simulation-page');
    return !page || page.classList.contains('active');
  }
  const active = () => data.items.find(item => item.id === selectedId) || null;
  const save = () => { invalidateItemMetricsCache(); data.activeItemId=selectedId; window.__mudItemStore?.save?.(data); };
  const num = value => Number.isFinite(Number(value)) ? Number(value) : 0;
  const clamp = (value,min,max) => Math.min(max,Math.max(min,value));
  const isRandomEquipment = item => item?.equipmentMode === 'random';
  const isUntouchedNewEquipment = item => item?.name === '新装备';
  const specialAttributeKey = (group,key) => `${group}:${key}`;
  function pairedSpecialAttributeKey(rawKey) {
    const sep=String(rawKey||'').indexOf(':');
    if (sep<0) return '';
    const group=rawKey.slice(0,sep), key=rawKey.slice(sep+1);
    if (group==='stats') return `statPercents:${key}`;
    if (group==='statPercents') return `stats:${key}`;
    if (group==='nativeStats') return `nativePercents:${key}`;
    if (group==='nativePercents') return `nativeStats:${key}`;
    return '';
  }
  const isSpecialAttribute = (item,group,key) => item?.specialAttributes?.[specialAttributeKey(group,key)] === true;
  const isSpecialAttributeOrPair = (item,group,key) => {
    const primary=specialAttributeKey(group,key);
    if (item?.specialAttributes?.[primary] === true) return true;
    const pair=pairedSpecialAttributeKey(primary);
    return Boolean(pair && item?.specialAttributes?.[pair] === true);
  };
  function specialAttributeToggle(item,group,key) {
    const active=isSpecialAttribute(item,group,key);
    return `<button type="button" class="special-attribute-toggle ${active?'active':''}" data-special-attribute="${esc(specialAttributeKey(group,key))}" aria-pressed="${active}" title="${active?'取消附加属性':'标记为附加属性'}">特</button>`;
  }
  function attributeEditorField(item,label,group,key,dataKey) {
    return `<label class="attribute-editor-field">${label}<span class="attribute-editor-control"><input ${dataKey}="${esc(key)}" type="number" step="0.01" value="${num(item[group]?.[key])}">${specialAttributeToggle(item,group,key)}</span></label>`;
  }
  const randomAttributeDefaults = () => Object.fromEntries(RANDOM_ATTRIBUTE_DEFS.map(def => [def.group, {}]));
  function normalizedRandomConfig(item) {
    const source=item?.randomConfig&&typeof item.randomConfig==='object'?item.randomConfig:{};
    const config={
      qualityWeights:{白:100,绿:0,蓝:0,紫:0,金:0,...(source.qualityWeights||{})},
      standardValue:Number.isFinite(Number(source.standardValue))?Math.max(0,Math.floor(Number(source.standardValue))):valueCopper(item),
      maxOptional:Math.max(0,Math.floor(Number(source.maxOptional)||0)),
      attributes:randomAttributeDefaults()
    };
    RANDOM_ATTRIBUTE_DEFS.forEach(def=>{
      const raw=source.attributes?.[def.group]?.[def.key];
      if (!raw || typeof raw!=='object') return;
      config.attributes[def.group][def.key]={
        mode:raw.mode==='chance'||raw.mode==='guaranteed' ? raw.mode : 'none',
        baseChance:clamp(num(raw.baseChance),0,100),
        min:num(raw.min),
        max:num(raw.max)
      };
    });
    return config;
  }
  function ensureRandomConfig(item) {
    const hadConfig=Boolean(item.randomConfig&&typeof item.randomConfig==='object');
    const config=normalizedRandomConfig(item);
    // Editors must mutate the attached config, not a temporary normalized copy.
    item.randomConfig=config;
    if (hadConfig) return config;
    RANDOM_ATTRIBUTE_DEFS.forEach(def=>{
      const value=num(item?.[def.group]?.[def.key]);
      if (!value) return;
      config.attributes[def.group][def.key]={mode:'guaranteed',baseChance:0,min:value,max:value};
    });
    return config;
  }
  function qualityWeightEntries(config) {
    return Object.keys(COLORS).map(quality=>({quality,weight:Math.max(0,num(config.qualityWeights?.[quality]))}));
  }
  function chooseQuality(config,rng) {
    const entries=qualityWeightEntries(config).filter(entry=>entry.weight>0);
    if (!entries.length) return '白';
    const total=entries.reduce((sum,entry)=>sum+entry.weight,0);
    let cursor=rng()*total;
    for (const entry of entries) { cursor-=entry.weight; if (cursor<=0) return entry.quality; }
    return entries[entries.length-1].quality;
  }
  function seededRandom(seedValue) {
    let seed=Number.isFinite(Number(seedValue))?Number(seedValue)>>>0:(Date.now() ^ Math.floor(Math.random()*0x7fffffff))>>>0;
    return () => { seed=(seed*1664525+1013904223)>>>0; return seed/0x100000000; };
  }
  function randomRange(min,max,rng) {
    const low=Math.min(num(min),num(max)), high=Math.max(num(min),num(max));
    const raw=low+(high-low)*rng();
    // 随机实例的属性统一使用整数，保证卡片、评分和角色属性使用同一份值。
    // 配置范围仍允许录入小数，但生成结果会按普通四舍五入处理，并限制在
    // 四舍五入后的范围内，避免出现超出模板范围的结果。
    const lower=Math.min(Math.round(low),Math.round(high));
    const upper=Math.max(Math.round(low),Math.round(high));
    return clamp(Math.round(raw),lower,upper);
  }
  function qualityRange(min,max,quality,enabledQualities) {
    const low=Math.round(Math.min(num(min),num(max))), high=Math.round(Math.max(num(min),num(max)));
    const qualities=(Array.isArray(enabledQualities)&&enabledQualities.length?enabledQualities:Object.keys(COLORS)).filter((candidate,index,array)=>Object.prototype.hasOwnProperty.call(COLORS,candidate)&&array.indexOf(candidate)===index);
    const ordered=qualities.length?qualities:Object.keys(COLORS);
    const index=Math.max(0,ordered.indexOf(quality));
    if (ordered.length===1) return {min:low,max:high};
    if (high-low+1<ordered.length) {
      const value=Math.round(low+(high-low)*(index/(ordered.length-1)));
      return {min:value,max:value};
    }
    const size=Math.floor((high-low+1)/ordered.length), remainder=(high-low+1)%ordered.length;
    const start=low+index*size+Math.min(index,remainder);
    const bandSize=size+(index<remainder?1:0);
    return {min:start,max:start+bandSize-1};
  }
  function actualOptionalChance(baseChance,quality) {
    return clamp(num(baseChance)*(QUALITY_VALUE_MULTIPLIERS[quality]||1),0,100);
  }
  function randomInstance(template,seedValue) {
    const config=normalizedRandomConfig(template);
    const seed=Number.isFinite(Number(seedValue))?Number(seedValue):((Date.now() ^ Math.floor(Math.random()*0x7fffffff))>>>0);
    const rng=seededRandom(seed);
    const quality=chooseQuality(config,rng);
    const instance=JSON.parse(JSON.stringify(template));
    instance.instanceId=`instance_${template.id}_${Math.abs(seed)}`;
    instance.templateId=template.id;
    instance.quality=quality;
    instance.value={silver:Math.round(config.standardValue*(QUALITY_VALUE_MULTIPLIERS[quality]||1))};
    instance.stats={}; instance.statPercents={}; instance.nativeStats={}; instance.nativePercents={}; instance.combatStats={};
    const optional=[];
    RANDOM_ATTRIBUTE_DEFS.forEach(def=>{
      const rule=config.attributes[def.group]?.[def.key];
      if (!rule||rule.mode==='none') return;
      const chance=rule.mode==='guaranteed'?100:actualOptionalChance(rule.baseChance,quality);
      if (rule.mode==='chance'&&rng()*100>=chance) return;
      optional.push({def,rule,chance});
    });
    const optionalRules=optional.filter(entry=>entry.rule.mode==='chance');
    const maxOptional=config.maxOptional>0?config.maxOptional:optionalRules.length;
    if (optionalRules.length>maxOptional) {
      for (let i=optionalRules.length-1;i>0;i--) { const j=Math.floor(rng()*(i+1)); [optionalRules[i],optionalRules[j]]=[optionalRules[j],optionalRules[i]]; }
      const keep=new Set(optionalRules.slice(0,maxOptional).map(entry=>entry.def.group+':'+entry.def.key));
      optional.splice(0,optional.length,...optional.filter(entry=>entry.rule.mode==='guaranteed'||keep.has(entry.def.group+':'+entry.def.key)));
    }
    const optionalKeys=[];
    const enabledQualities=qualityWeightEntries(config).filter(entry=>entry.weight>0).map(entry=>entry.quality);
    optional.forEach(({def,rule})=>{
      const target=instance[def.group]||(instance[def.group]={});
      const range=qualityRange(rule.min,rule.max,quality,enabledQualities);
      target[def.key]=randomRange(range.min,range.max,rng);
      if (rule.mode==='chance') optionalKeys.push(`${def.group}:${def.key}`);
    });
    instance.randomInstance={quality,seed,optionalKeys,generatedAt:new Date().toISOString()};
    return instance;
  }
  function invalidatePreview(itemId) {
    if (itemId) {
      previewInstances.delete(itemId);
      for (const k of sampleSimCache.keys()) {
        if (k.startsWith(`${itemId}:`)) sampleSimCache.delete(k);
      }
    }
  }
  function previewItem(item,force=false) {
    if (!item) return null;
    if (!isRandomEquipment(item)) return item;
    if (force||!previewInstances.has(item.id)) previewInstances.set(item.id,randomInstance(item,force?undefined:item.randomConfig?.previewSeed));
    return previewInstances.get(item.id);
  }
  function currentDisplayItem(item=active()) { return isRandomEquipment(item)?previewItem(item):item; }
  function derivedCharacter(character=data.character) {
    const c = {...DEFAULT_CHARACTER,...(character||{}),base:{...(character?.base||{})},martial:{...(DEFAULT_CHARACTER.martial||{}),...(character?.martial||{})}};
    if (c.manual) return ATTRS.reduce((out,a)=>{out[a]=num(c.base[a]);return out;},{});
    const lv=Math.max(1, num(c.level) || 1), f=num(c.force), q=num(c.qi), b=num(c.bone), d=num(c.dex);
    const stdRate = 0.1 * lv / (lv + 85);
    const qiRate = 0.4 * lv / (lv + 15);
    const r2 = v => Math.round(v * 100) / 100;
    const rtLv = Math.max(0, num(c.martial['套路']));
    const inLv = Math.max(0, num(c.martial['内功']));
    const lgLv = Math.max(0, num(c.martial['轻功']));
    const baseCoeffs = window.__mudMartialStore?.peek?.()?.ratingBaselineCoeffs
      || window.MudMartialCore?.DEFAULT_RATING_BASELINE_COEFFS
      || {routine:{wai:90,nei:40,hit:32,crit:22,parry:24},internal:{wai_def:70,nei_def:70,qi:220,neili:140,non_crit:32},lightness:{dodge:55,hit:35,crit:20,parry:28},sectMultiplier:1};
    const sm = num(baseCoeffs.sectMultiplier, 1) || 1;
    const rc = baseCoeffs.routine || {}, ic = baseCoeffs.internal || {}, lc = baseCoeffs.lightness || {};
    return {
      '外功攻击': r2((20 + num(rc.wai) * rtLv / 100 * sm) * (1 + f * 0.005 + 0.1 + stdRate)),
      '内功攻击': r2((20 + num(rc.nei) * rtLv / 100 * sm) * (1 + q * 0.006 + 0.1 + stdRate)),
      '外功防御': r2((20 + num(ic.wai_def ?? ic.wai) * inLv / 100 * sm) * (1 + f * 0.003 + b * 0.006 + 0.1 + stdRate)),
      '内功防御': r2((20 + num(ic.nei_def ?? ic.nei) * inLv / 100 * sm) * (1 + b * 0.006 + q * 0.003 + 0.1 + stdRate)),
      '气血上限': r2((300 + num(ic.qi) * inLv / 100 * sm) * (1 + b * 0.01 + 0.1 + qiRate) + lv * 50),
      '内力上限': r2((100 + num(ic.neili) * inLv / 100 * sm) * (1 + q * 0.016 + 0.8 + stdRate)),
      '命中': r2((10 + (num(lc.hit) * lgLv / 100 + num(rc.hit) * rtLv / 100) * sm) * (1 + d * 0.007 + 0.05 + stdRate)),
      '闪避': r2((10 + num(lc.dodge) * lgLv / 100 * sm) * (1 + d * 0.006 - 0.1 + stdRate)),
      '会心': r2((10 + (num(lc.crit) * lgLv / 100 + num(rc.crit) * rtLv / 100) * sm) * (1 + d * 0.005 - 0.05 + stdRate)),
      '御心': r2((10 + num(ic.non_crit) * inLv / 100 * sm) * (1 + b * 0.005 + 0.2 + stdRate)),
      '招架': r2((10 + (num(lc.parry) * lgLv / 100 + num(rc.parry) * rtLv / 100) * sm) * (1 + d * 0.006 + 0.05 + stdRate))
    };
  }
  const nativeField = {'力道':'force','气劲':'qi','根骨':'bone','身法':'dex'};
  function nativeValues(character) { return {'力道':num(character?.force),'气劲':num(character?.qi),'根骨':num(character?.bone),'身法':num(character?.dex)}; }
  function characterWithItem(character,item) {
    const next = {...DEFAULT_RATING_BASELINE,...(character||{}),base:{...(character?.base||{})}};
    const native = nativeValues(next);
    NATIVE_ATTRS.forEach(attr=>{const field=nativeField[attr];native[attr]=(native[attr]+num(item?.nativeStats?.[attr]))*(1+num(item?.nativePercents?.[attr])/100);next[field]=native[attr];});
    return next;
  }
  function scoreItem(item,{includeAdjustment=true}={}) {
    if (!item) return {automatic:0,adjustment:0,total:0,breakdown:[]};
    const baseline = {...DEFAULT_RATING_BASELINE,martial:{...DEFAULT_RATING_BASELINE.martial}};
    const baseNative = nativeValues(baseline);
    const baseDerived = derivedCharacter(baseline);
    const changedCharacter = characterWithItem(baseline,item);
    const changedDerived = derivedCharacter(changedCharacter);
    const breakdown = [];
    let automatic = 0;
    NATIVE_ATTRS.forEach(attr=>{const delta=num(changedCharacter[nativeField[attr]])-num(baseNative[attr]); const points=delta*SCORE_WEIGHTS[attr]; if(Math.abs(points)>0.0001){automatic+=points;breakdown.push({label:attr,value:delta,points});}});
    ATTRS.forEach(attr=>{
      const direct=num(item.stats?.[attr]);
      const percent=num(item.statPercents?.[attr]);
      const delta=(num(changedDerived[attr])-num(baseDerived[attr]))+direct+num(baseDerived[attr])*percent/100;
      const points=delta*SCORE_WEIGHTS[attr];
      if(Math.abs(points)>0.0001){automatic+=points;breakdown.push({label:attr,value:delta,points});}
    });
    COMBAT_MOD_ATTRS.forEach(attr=>{
      const val=num(item.combatStats?.[attr]);
      const points=val*SCORE_WEIGHTS[attr];
      if(Math.abs(points)>0.0001){automatic+=points;breakdown.push({label:`${attr}%`,value:val,points});}
    });
    const adjustment=includeAdjustment?num(item.scoreAdjustment):0;
    return {automatic,adjustment,total:automatic+adjustment,breakdown};
  }
  function scoreSetTier(tier) {
    if (!tier || tier.kind!=='numeric') return 0;
    const baseline = {...DEFAULT_RATING_BASELINE, martial:{...DEFAULT_RATING_BASELINE.martial}};
    const baseNative = nativeValues(baseline);
    const baseDerived = derivedCharacter(baseline);
    const changed = {...baseline};
    let score = 0;
    NATIVE_ATTRS.forEach(attr=>{
      const field = nativeField[attr];
      const nextVal = (num(baseNative[attr]) + num(tier.fixedStats?.[attr])) * (1 + num(tier.percentStats?.[attr]) / 100);
      changed[field] = nextVal;
      score += (nextVal - num(baseNative[attr])) * SCORE_WEIGHTS[attr];
    });
    const changedDerived = derivedCharacter(changed);
    ATTRS.forEach(attr=>{
      const delta = (num(changedDerived[attr]) - num(baseDerived[attr])) + num(tier.fixedStats?.[attr]) + num(baseDerived[attr]) * num(tier.percentStats?.[attr]) / 100;
      score += delta * SCORE_WEIGHTS[attr];
    });
    COMBAT_MOD_ATTRS.forEach(attr=>{
      score += num(tier.combatStats?.[attr]) * SCORE_WEIGHTS[attr];
    });
    return score + num(tier.scoreAdjustment);
  }
  function activeSetScore(item) {
    const set=itemSet(item); if (!set) return 0;
    const count=setStatus(item).count;
    return (set.tiers||[]).filter(tier=>tier.kind==='numeric'&&count>=num(tier.count)).reduce((sum,tier)=>sum+scoreSetTier(tier),0);
  }
  function activeNumericSetTiers() {
    const equippedList = equippedItemsList();
    const counts = new Map();
    equippedList.forEach(item => { if (item.setId) counts.set(item.setId, (counts.get(item.setId) || 0) + 1); });
    const unlocked = [];
    counts.forEach((count, setId) => {
      const set = data.sets.find(candidate => candidate.id === setId);
      if (!set) return;
      (set.tiers || []).forEach(tier => {
        if (tier.kind === 'numeric' && count >= num(tier.count)) unlocked.push(tier);
      });
    });
    return unlocked;
  }
  function equippedScore() {
    const equippedItems=equippedItemsList();
    const total=equippedItems.reduce((sum,item)=>sum+scoreItem(item).total,0);
    const setBonus=activeNumericSetTiers().reduce((sum,tier)=>sum+scoreSetTier(tier),0);
    return total+setBonus;
  }
  function resolvedEquippedItem(slot, itemId = data.equipped?.[slot]) {
    if (!itemId) return null;
    const template = data.items.find(x => x.id === itemId) || null;
    const inst = data.equippedInstances?.[slot];
    const useInst = Boolean(inst && typeof inst === 'object' && (inst.templateId === itemId || inst.id === itemId) && (!template || isRandomEquipment(template)));
    if (useInst) {
      return template ? {
        ...inst,
        name: template.name || inst.name,
        iconId: template.iconId ?? inst.iconId,
        equipmentMode: template.equipmentMode,
        slot: template.slot ?? inst.slot,
        setId: template.setId ?? inst.setId,
        levelReq: template.levelReq ?? inst.levelReq,
        handType: template.handType ?? inst.handType,
        equipType: template.equipType ?? inst.equipType,
        weaponCategory: template.weaponCategory ?? inst.weaponCategory,
        combatProfile: template.combatProfile ?? inst.combatProfile
      } : inst;
    }
    return template;
  }
  function equippedItemsList() {
    return Object.entries(data.equipped||{}).map(([slot,itemId])=>resolvedEquippedItem(slot,itemId)).filter(Boolean);
  }
  function equippedItems() { return equippedItemsList(); }
  function finalStats() {
    const baseCharacter={...DEFAULT_CHARACTER,...(data.character||{}),base:{...(data.character?.base||{})}};
    const rawBase=derivedCharacter(baseCharacter);
    const nativeBase=nativeValues(baseCharacter);
    const nativeFixed={},nativePct={};
    equippedItems().forEach(item=>{NATIVE_ATTRS.forEach(attr=>{nativeFixed[attr]=(nativeFixed[attr]||0)+num(item.nativeStats?.[attr]);nativePct[attr]=(nativePct[attr]||0)+num(item.nativePercents?.[attr]);});});
    const setTiers=activeNumericSetTiers();
    setTiers.forEach(tier=>{NATIVE_ATTRS.forEach(attr=>{nativeFixed[attr]=(nativeFixed[attr]||0)+num(tier.fixedStats?.[attr]);nativePct[attr]=(nativePct[attr]||0)+num(tier.percentStats?.[attr]);});});
    const character={...baseCharacter};
    const nativeFinal={},nativeAdd={};
    NATIVE_ATTRS.forEach(attr=>{
      const field=nativeField[attr];
      const nextVal=Math.round((num(character[field])+num(nativeFixed[attr]))*(1+num(nativePct[attr])/100)*100)/100;
      character[field]=nextVal;
      nativeFinal[attr]=nextVal;
      nativeAdd[attr]=Math.round((nextVal-num(nativeBase[attr]))*100)/100;
    });
    const withNative=derivedCharacter(character); const add={};
    const combatPctTotals=Object.fromEntries(COMBAT_MOD_ATTRS.map(a=>[a,0]));
    equippedItems().forEach(item=>{
      ATTRS.forEach(attr=>{add[attr]=(add[attr]||0)+num(item.stats?.[attr])+num(withNative[attr])*num(item.statPercents?.[attr])/100;});
      COMBAT_MOD_ATTRS.forEach(attr=>{combatPctTotals[attr]+=num(item.combatStats?.[attr]);});
    });
    setTiers.forEach(tier=>{
      ATTRS.forEach(attr=>{add[attr]=(add[attr]||0)+num(tier.fixedStats?.[attr])+num(withNative[attr])*num(tier.percentStats?.[attr])/100;});
      COMBAT_MOD_ATTRS.forEach(attr=>{combatPctTotals[attr]+=num(tier.combatStats?.[attr]);});
    });
    COMBAT_MOD_ATTRS.forEach(attr=>{combatPctTotals[attr]=Math.round(combatPctTotals[attr]*100)/100;});
    const damageReductionCapped=combatPctTotals['受到伤害减免']>DAMAGE_REDUCTION_MAX_PCT;
    return {
      nativeBase,
      nativeAdd,
      nativeFinal,
      combatPctTotals,
      damageReductionCapped,
      base:rawBase,
      add:ATTRS.reduce((o,a)=>{o[a]=Math.round((num(withNative[a])-num(rawBase[a])+num(add[a]||0))*100)/100;return o;},{}),
      final:ATTRS.reduce((o,a)=>{o[a]=Math.round((num(withNative[a])+num(add[a]||0))*100)/100;return o;},{})
    };
  }
  function currentFormulaParams() {
    try { return window.__mudFormulaStore?.peek?.() || window.__mudFormulaStore?.get?.() || null; } catch (_) { return null; }
  }
  function cachedItemRowMetrics(item) {
    if (!item || typeof item !== 'object') return {score: null, dps: null};
    const fp = currentFormulaParams();
    if (fp !== lastFormulaParamsRef) {
      lastFormulaParamsRef = fp;
      itemMetricsEpoch += 1;
    }
    const existing = itemMetricsCache.get(item);
    if (existing && existing.epoch === itemMetricsEpoch) return existing;
    const score = isRandomEquipment(item) ? null : scoreItem(item).total;
    const dps = isWeaponSlot(item.slot) && window.MudCombatEquipment?.estimateItemTheoreticalDps
      ? window.MudCombatEquipment.estimateItemTheoreticalDps(item, fp)
      : null;
    const entry = {epoch: itemMetricsEpoch, score, dps};
    itemMetricsCache.set(item, entry);
    return entry;
  }
  function itemTheoreticalDps(item) {
    if (!item || !isWeaponSlot(item.slot)) return null;
    return cachedItemRowMetrics(item).dps;
  }
  function roleBasicDps(stats) {
    if (!window.MudCombatEquipment?.estimateCharacterBasicDps) return null;
    const equippedBySlot = {};
    Object.entries(data.equipped || {}).forEach(([slot, itemId]) => {
      const resolved = resolvedEquippedItem(slot, itemId);
      if (resolved) equippedBySlot[slot] = resolved;
    });
    return window.MudCombatEquipment.estimateCharacterBasicDps(
      {...DEFAULT_CHARACTER, ...(data.character || {})},
      stats,
      equippedBySlot,
      currentFormulaParams()
    );
  }
  function itemLevelBucket(item) { const level=Math.max(0,num(item.levelReq)); if(level===0)return '0'; const start=Math.floor((level-1)/10)*10+1; return `${start}-${start+9}`; }
  function levelFilterOptions() { const maxLevel=Math.max(10,...data.items.map(item=>num(item.levelReq))); const maxBucket=Math.floor((maxLevel-1)/10)*10+1; return ['0',...Array.from({length:Math.max(1,(maxBucket-1)/10+1)},(_,index)=>{const start=index*10+1;return `${start}-${start+9}`}),`${maxBucket+10}+`].filter((value,index,all)=>all.indexOf(value)===index); }
  function filterValues(key) {
    const value=filters[key];
    return Array.isArray(value)?value:(value?[value]:[]);
  }
  function normalizedSearchText(value) { return String(value||'').toLocaleLowerCase(); }
  function compactSearchText(value) { return normalizedSearchText(value).replace(/\s+/g,''); }
  function itemSearchIndex(item) {
    const name=String(item?.name||''), idText=String(item?.id||''), desc=String(item?.desc||'');
    const cacheKey=`${name}\u0000${idText}\u0000${desc}`;
    const cached=itemSearchIndexCache.get(item?.id);
    if (cached?.key===cacheKey) return cached;
    let pinyin='', initials='';
    const converter=window.pinyinPro?.pinyin;
    if (typeof converter==='function'&&name) {
      try {
        pinyin=converter(name,{pattern:'pinyin',toneType:'none'});
        initials=converter(name,{pattern:'first',toneType:'none'});
      } catch (_) {}
    }
    const source=normalizedSearchText(`${name} ${idText} ${desc} ${pinyin} ${initials}`);
    const result={key:cacheKey,source,compact:compactSearchText(source)};
    if (item?.id) itemSearchIndexCache.set(item.id,result);
    return result;
  }
  function matchesItemSearch(item, query) {
    if (!query) return true;
    const index=itemSearchIndex(item);
    const normalized=normalizedSearchText(query);
    return index.source.includes(normalized)||index.compact.includes(compactSearchText(query));
  }
  function duplicateNameSet() {
    const counts=new Map();
    data.items.forEach(item=>{
      const key=String(item?.name||'').trim();
      if (!key) return;
      counts.set(key,(counts.get(key)||0)+1);
    });
    const dups=new Set();
    counts.forEach((count,key)=>{ if (count>1) dups.add(key); });
    return dups;
  }
  function itemHasValidIcon(item) { return Boolean(item?.iconId && iconEntry(item.iconId)); }
  function itemMissingCombatProfile(item) { return isWeaponSlot(item?.slot) && (!item.combatProfile || typeof item.combatProfile !== 'object'); }
  function filteredItems() {
    const dupNames=auditFilter==='duplicate-name'?duplicateNameSet():null;
    const matchesLevel=(item,value)=>value==='0'?Math.max(0,num(item.levelReq))===0:(itemLevelBucket(item)===value||(value.endsWith('+')&&num(item.levelReq)>=num(value.slice(0,-1))));
    const matchesFilters=item=>matchesItemSearch(item,filters.text);
    const qualityMatches=item=>{const selected=filterValues('quality');return !selected.length||selected.some(value=>value==='random'?isRandomEquipment(item):value===item.quality);};
    const iconMatches=item=>iconStatusFilter==='all'||(iconStatusFilter==='missing'?!itemHasValidIcon(item):itemHasValidIcon(item));
    const auditMatches=item=>auditFilter==='all'||(auditFilter==='duplicate-name'?dupNames.has(String(item?.name||'').trim()):itemMissingCombatProfile(item));
    const hasInspectFilter=iconStatusFilter!=='all'||auditFilter!=='all';
    const matches=item=>(!hasInspectFilter&&isUntouchedNewEquipment(item))||(
      matchesFilters(item)
      && qualityMatches(item)
      && (!filterValues('slot').length||filterValues('slot').includes(item.slot))
      && (!filterValues('level').length||filterValues('level').some(value=>matchesLevel(item,value)))
      && (!hasWeaponSlotSelection()||!filterValues('weaponCategory').length||(isWeaponSlot(item.slot)&&filterValues('weaponCategory').includes(item.weaponCategory)))
      && (!quickHandType||item.handType===quickHandType)
      && (!quickSetId||item.setId===quickSetId)
      && iconMatches(item)
      && auditMatches(item)
    );
    const list=data.items.filter(matches);
    const dir=sortDir==='asc'?1:-1;
    const scoreCache=new Map();
    const dpsCache=new Map();
    const cachedScore=it=>{if(!scoreCache.has(it.id)){const m=cachedItemRowMetrics(it);scoreCache.set(it.id,m.score===null?-1:m.score);}return scoreCache.get(it.id);};
    const cachedDps=it=>{if(!dpsCache.has(it.id))dpsCache.set(it.id,num(cachedItemRowMetrics(it).dps?.dps,-1));return dpsCache.get(it.id);};
    return list.sort((a,b)=>{
      const newDiff=Number(isUntouchedNewEquipment(b))-Number(isUntouchedNewEquipment(a));
      if (newDiff) return newDiff;
      if (sortBy==='default') return 0;
      let diff=0;
      if (sortBy==='quality') {
        diff=(QUALITY_ORDER[a.quality]||0)-(QUALITY_ORDER[b.quality]||0);
        if (!diff) diff=num(a.levelReq)-num(b.levelReq);
      } else if (sortBy==='level') {
        diff=num(a.levelReq)-num(b.levelReq);
        if (!diff) diff=(QUALITY_ORDER[a.quality]||0)-(QUALITY_ORDER[b.quality]||0);
      } else if (sortBy==='score') {
        diff=cachedScore(a)-cachedScore(b);
      } else if (sortBy==='dps') {
        diff=cachedDps(a)-cachedDps(b);
      } else if (sortBy==='name') {
        return String(a.name||'').localeCompare(String(b.name||''),'zh-CN')*dir;
      }
      return diff?diff*dir:String(a.name||'').localeCompare(String(b.name||''),'zh-CN');
    });
  }
  function hasWeaponSlotSelection() { return filterValues('slot').includes('weapon'); }
  function filterDefinitions() {
    const definitions=[
      {key:'quality',label:'品质',options:[...Object.keys(COLORS).map(value=>[value,value]),['random','随机装备']]},
      {key:'slot',label:'部位',options:SLOT_DEFS},
      {key:'level',label:'等级区间',options:levelFilterOptions().map(value=>[value,`LV ${value}`])}
    ];
    if (hasWeaponSlotSelection()) definitions.push({key:'weaponCategory',label:'兵器类别',options:WEAPON_CATEGORY_OPTIONS.map(value=>[value,value])});
    return definitions;
  }
  function itemRowMarkup(x) {
    const catLabel=x.weaponCategory?`${x.weaponCategory}${x.handType?`·${x.handType}`:''}`:(x.handType?`${x.handType}武器`:SLOT_DEFS.find(s=>s[0]===x.slot)?.[1]||'未分类');
    const cp=x.combatProfile;
    const metrics=cachedItemRowMetrics(x);
    const dpsInfo=metrics.dps;
    const dpsText=dpsInfo?`${dpsInfo.isApproximate?'≈':''}${fmt(Math.round(dpsInfo.dps*10)/10)}/s`:'';
    const combatBrief=isWeaponSlot(x.slot)&&cp?` · ${fmt(cp.interval??1.5)}s·距${fmt(cp.range??1)}`:'';
    const scoreVal=metrics.score===null?'':fmt(Math.round(metrics.score));
    const rightBadge=sortBy==='dps'&&dpsText
      ? `<span class="item-row-dps" title="LV40基准理论普攻DPS（单体·不含会心）">${dpsText}</span>`
      : (isRandomEquipment(x)?`<span class="item-row-random-badge" title="随机装备模板${dpsText?` · 参考DPS ${dpsText}`:''}">${dpsText?`随机·${dpsText}`:'随机'}</span>`:`<span class="item-row-score" title="装备评分${dpsText?` · 理论DPS ${dpsText}`:''}">${scoreVal}</span>`);
    return `<button class="item-row ${x.id===selectedId?'active':''}" draggable="true" data-item-id="${x.id}"><span class="item-thumb" style="background-image:url('${esc(iconUrl(x))}')"></span><span class="item-row-info"><b style="color:${COLORS[x.quality]||COLORS.白}">${esc(displayName(x))}</b><small>LV ${num(x.levelReq)} · ${esc(catLabel)}${esc(combatBrief)}</small></span>${rightBadge}</button>`;
  }
  function libraryToolsMarkup(resultCount) {
    const definitions=filterDefinitions();
    const dupNames=duplicateNameSet();
    const missingIconCount=data.items.reduce((s,it)=>s+(itemHasValidIcon(it)?0:1),0);
    const hasIconCount=data.items.length-missingIconCount;
    const dupItemCount=data.items.reduce((s,it)=>s+(dupNames.has(String(it?.name||'').trim())?1:0),0);
    const missingCombatCount=data.items.reduce((s,it)=>s+(itemMissingCombatProfile(it)?1:0),0);
    const activeFilters=[
      {key:'text',label:'搜索',value:filters.text},
      ...definitions.flatMap(({key,label,options})=>filterValues(key).map(value=>({key,label,value:options.find(([candidate])=>candidate===value)?.[1]||value,rawValue:value}))),
      ...(quickHandType?[{key:'handType',label:'手型',value:quickHandType,rawValue:quickHandType}]:[]),
      ...(quickSetId?[{key:'setId',label:'套装',value:data.sets.find(s=>s.id===quickSetId)?.name||quickSetId,rawValue:quickSetId}]:[]),
      ...(iconStatusFilter!=='all'?[{key:'iconStatus',label:'图标',value:iconStatusFilter==='missing'?'无图标':'有图标',rawValue:iconStatusFilter}]:[]),
      ...(auditFilter!=='all'?[{key:'audit',label:'巡检',value:auditFilter==='duplicate-name'?'重名装备':'缺战斗参数武器',rawValue:auditFilter}]:[])
    ].filter(({value})=>value);
    const hasAnyWeapon=data.items.some(it=>isWeaponSlot(it.slot));
    const selectedWeaponCats=filterValues('weaponCategory');
    const quickWeaponBar=hasAnyWeapon?`<div class="item-quick-weapon-bar" role="group" aria-label="快捷兵器筛选">
      <button type="button" class="item-quick-pill ${!selectedWeaponCats.length&&!hasWeaponSlotSelection()?'active':''}" data-quick-weapon="all">全部</button>
      ${['剑','刀','枪','棍','鞭','暗器','拳套'].map(cat=>`<button type="button" class="item-quick-pill ${hasWeaponSlotSelection()&&selectedWeaponCats.length===1&&selectedWeaponCats[0]===cat?'active':''}" data-quick-weapon="${esc(cat)}">${esc(cat)}</button>`).join('')}
    </div>`:'';
    const sortBar=`<div class="item-sort-bar">
      <select id="item-sort-by" aria-label="装备排序">
        <option value="default" ${sortBy==='default'?'selected':''}>默认顺序</option>
        <option value="quality" ${sortBy==='quality'?'selected':''}>按品质</option>
        <option value="level" ${sortBy==='level'?'selected':''}>按等级</option>
        <option value="score" ${sortBy==='score'?'selected':''}>按评分</option>
        <option value="dps" ${sortBy==='dps'?'selected':''}>按理论DPS</option>
        <option value="name" ${sortBy==='name'?'selected':''}>按名称</option>
      </select>
      <button type="button" class="item-sort-dir" data-item-action="toggle-sort-dir" title="切换升降序"${sortBy==='default'?' disabled':''}>${sortDir==='asc'?'▲':'▼'}</button>
      <select id="item-quick-hand" aria-label="手型筛选">
        <option value="" ${!quickHandType?'selected':''}>全部手型</option>
        ${['主手','单手','双手','副手'].map(h=>`<option value="${h}" ${quickHandType===h?'selected':''}>${h}</option>`).join('')}
      </select>
      ${data.sets.length?`<select id="item-quick-set" aria-label="套装筛选"><option value="" ${!quickSetId?'selected':''}>全部套装</option>${data.sets.map(st=>`<option value="${esc(st.id)}" ${quickSetId===st.id?'selected':''}>${esc(st.name)}</option>`).join('')}</select>`:''}
    </div>`;
    const inspectBar=`<div class="item-inspect-bar">
      <select id="item-icon-status-filter" aria-label="图标状态筛选" class="${iconStatusFilter!=='all'?'is-filtered':''}">
        <option value="all" ${iconStatusFilter==='all'?'selected':''}>图标：全部</option>
        <option value="missing" ${iconStatusFilter==='missing'?'selected':''}>无图标 (${missingIconCount})</option>
        <option value="has" ${iconStatusFilter==='has'?'selected':''}>有图标 (${hasIconCount})</option>
      </select>
      <select id="item-audit-filter" aria-label="数据巡检筛选" class="${auditFilter!=='all'?'is-filtered':''}">
        <option value="all" ${auditFilter==='all'?'selected':''}>巡检：全部</option>
        <option value="duplicate-name" ${auditFilter==='duplicate-name'?'selected':''}>重名装备 (${dupItemCount})</option>
        <option value="missing-combat" ${auditFilter==='missing-combat'?'selected':''}>缺战斗参数武器 (${missingCombatCount})</option>
      </select>
    </div>`;
    return `<div class="item-library-tools">
      <input id="item-filter-text" aria-label="搜索装备名称、ID或拼音首字母" placeholder="搜索名称、ID或拼音首字母" value="${esc(filters.text)}">
      ${quickWeaponBar}
      ${sortBar}
      ${inspectBar}
      <div class="item-filter-row ${hasWeaponSlotSelection()?'has-weapon-category':''}" role="group" aria-label="装备筛选">${definitions.map(({key,label,options})=>{const selected=filterValues(key);return `<div class="item-filter-dropdown ${key==='weaponCategory'?'item-filter-weapon-category':''}"><button id="item-filter-${key}" type="button" class="item-filter-trigger ${selected.length?'is-filtered':''}" data-filter-toggle="${key}" aria-controls="item-filter-menu-${key}" aria-expanded="${openFilterKey===key}" aria-label="${label}${selected.length?`，已选 ${selected.length} 项`:""}">${label}${selected.length?`（${selected.length}）`:''}<span class="item-filter-chevron" aria-hidden="true">⌄</span></button><div id="item-filter-menu-${key}" class="item-filter-menu" ${openFilterKey===key?'':'hidden'}><div class="item-filter-menu-title">${label}（可多选）</div>${options.map(([value,text])=>`<label class="item-filter-option"><input id="item-filter-option-${key}-${esc(value)}" type="checkbox" data-filter-option="${key}" value="${esc(value)}" ${selected.includes(value)?'checked':''}><span>${esc(text)}</span></label>`).join('')}</div></div>`;}).join('')}</div>
      ${activeFilters.length?`<div class="item-active-filters" aria-label="已选筛选条件">${activeFilters.map(({key,label,value,rawValue})=>`<button type="button" class="item-filter-chip" data-filter-clear="${key}" ${rawValue?`data-filter-value="${esc(rawValue)}"`:''} aria-label="取消${label}筛选：${esc(value)}" title="取消${label}筛选：${esc(value)}"><span>${label}：${esc(value)}</span><span class="item-filter-cross" aria-hidden="true">×</span></button>`).join('')}</div><div class="item-filter-summary"><span role="status">找到 ${resultCount} / ${data.items.length} 件装备</span><button type="button" class="item-filter-reset" data-filter-clear="all">清空筛选</button></div>`:''}
    </div>`;
  }
  function iconLibraryMarkup() {
    if (!iconLibraryOpen) return '';
    const total=data.icons.length;
    const usageMap=new Map();
    data.icons.forEach(entry=>{usageMap.set(entry.id,iconUsage(entry.id));});
    const assigned=data.icons.filter(entry=>(usageMap.get(entry.id)||[]).length>0).length;
    const unassigned=total-assigned;
    const q=normalizedSearchText(iconLibraryQuery).trim();
    const filteredIcons=data.icons.filter(entry=>{
      const users=usageMap.get(entry.id)||[];
      if (iconLibraryFilter==='unassigned'&&users.length>0) return false;
      if (iconLibraryFilter==='assigned'&&users.length===0) return false;
      if (!q) return true;
      if (normalizedSearchText(entry.id).includes(q)||normalizedSearchText(entry.originalName).includes(q)) return true;
      return users.some(u=>matchesItemSearch(u,iconLibraryQuery));
    });
    const cards=filteredIcons.map(entry=>{
      const users=usageMap.get(entry.id)||[];
      const thumbnail=iconEntryUrl(entry);
      const userPreview=users.length?`已分配 ${users.length} 件：${users.slice(0,2).map(u=>displayName(u)).join('、')}${users.length>2?'…':''}`:'未分配';
      return `<article class="icon-library-card"><span class="icon-library-thumb" style="background-image:url('${esc(thumbnail)}')"></span><div class="icon-library-card-info"><b>${esc(entry.id)}</b><small title="${esc(users.map(u=>displayName(u)).join('、'))}">${esc(userPreview)}</small></div><div class="icon-library-card-actions"><button data-item-action="use-icon" data-icon-id="${esc(entry.id)}" ${active()?'':'disabled'}>使用</button><button data-item-action="recrop-icon" data-icon-id="${esc(entry.id)}">重新裁剪</button><button data-item-action="delete-icon" data-icon-id="${esc(entry.id)}" class="danger">删除</button></div></article>`;
    }).join('') || `<p class="item-empty">${total?'没有符合当前筛选条件的图标。':'暂无图标，点击“新增图标”开始建立图标库。'}</p>`;
    return `<dialog id="item-icon-library-dialog" class="item-icon-library-dialog" open><div class="icon-library-box"><div class="icon-library-head"><div><h2>图标库</h2><div class="icon-library-stats"><span>图标总数 <b>${total}</b></span><span>已分配 <b>${assigned}</b></span><span>未分配 <b>${unassigned}</b></span></div></div><div class="icon-library-head-actions"><button class="item-create-button" data-item-action="new-icon">＋ 新增图标</button><button data-item-action="open-icon-folder">打开文件夹</button><button data-item-action="close-icon-library">关闭</button></div></div><div class="icon-library-tools"><input id="icon-library-search" type="search" placeholder="搜索图标 ID 或已分配装备名称…" value="${esc(iconLibraryQuery)}"><div class="icon-library-filter-pills"><button type="button" class="editor-mini-pill ${iconLibraryFilter==='all'?'active':''}" data-icon-lib-filter="all">全部 (${total})</button><button type="button" class="editor-mini-pill ${iconLibraryFilter==='unassigned'?'active':''}" data-icon-lib-filter="unassigned">未分配 (${unassigned})</button><button type="button" class="editor-mini-pill ${iconLibraryFilter==='assigned'?'active':''}" data-icon-lib-filter="assigned">已分配 (${assigned})</button></div></div><div class="icon-library-grid">${cards}</div></div></dialog>`;
  }
  function iconChoiceMarkup() {
    if (!iconChoiceOpen) return '';
    return `<dialog id="item-icon-choice-dialog" class="item-icon-choice-dialog" open><div class="icon-choice-box"><h3>选择图标</h3><p>请选择图标来源</p><div class="icon-choice-actions"><button data-item-action="choose-library">从图标库选择</button><button data-item-action="choose-new-icon">上传新图标</button></div><button data-item-action="close-icon-choice">取消</button></div></dialog>`;
  }
  function iconDialogsMarkup() {
    return `${iconChoiceMarkup()}${iconLibraryMarkup()}<input id="item-icon-file" type="file" accept="image/*" hidden><dialog id="item-crop-dialog"><div class="crop-box"><h3>裁剪图标（1:1）</h3><p class="crop-help">左键拖动图片移动 · 按住⌥/Alt拖动（或右键拖动）以裁剪框中心旋转 · 滚轮缩放 · 拖动四角调整裁剪框</p><div class="crop-mirror-controls" aria-label="图标镜像"><button type="button" class="crop-mirror-button" data-item-action="crop-mirror-horizontal" aria-label="左右镜像" title="左右镜像">↔</button><button type="button" class="crop-mirror-button" data-item-action="crop-mirror-vertical" aria-label="上下镜像" title="上下镜像">↕</button></div><div class="crop-stage"><canvas id="item-crop-canvas" width="640" height="460" tabindex="0" aria-label="图标裁剪区域"></canvas></div><div class="crop-legend"><span class="crop-legend-swatch"></span>白框内为最终图标区域（始终保持 1:1）</div><div class="item-dialog-actions"><button type="button" data-item-action="crop-cancel">取消</button><button type="button" data-item-action="crop-save">确认裁剪</button></div></div></dialog>`;
  }
  function defaultBatchDraft() {
    const src=active();
    const srcCp=src?.combatProfile||{};
    const srcSeg=normalizeItemAttackSegments(srcCp.attackSegments);
    return {
      enableLevelReq:false, levelReq:num(src?.levelReq,1),
      enableHandType:false, handType:src?.handType||'主手',
      enableWeaponCategory:false, weaponCategory:src?.weaponCategory||'剑',
      enableSetId:false, setId:src?.setId||'',
      enableInterval:false, interval:srcCp.interval??1.5,
      enableRange:false, range:srcCp.range??1,
      enablePower:false, power:srcCp.power??1,
      enableBreakLayers:false, breakLayers:srcCp.breakLayers??0,
      enableAttackSegments:false, attackSegmentsMode:'fixed', fixedSegments:srcSeg.fixedCount||1,
      enableCloneQualityWeights:false,
      enableCloneRandomConfig:false
    };
  }
  function batchEditMarkup(visibleItems) {
    if (!batchEditOpen) return '';
    const d=batchDraft||(batchDraft=defaultBatchDraft());
    const src=active();
    const total=visibleItems.length;
    const weapons=visibleItems.filter(it=>isWeaponSlot(it.slot));
    const randoms=visibleItems.filter(it=>isRandomEquipment(it));
    const previewNames=visibleItems.slice(0,6).map(displayName).join('、')+(total>6?` 等共 ${total} 件`:'');
    const srcIsRandom=Boolean(src&&isRandomEquipment(src));
    const srcSegSummary=src?.combatProfile?.attackSegments&&window.MudCombatEquipment?.formatAttackSegmentsSummary
      ? window.MudCombatEquipment.formatAttackSegmentsSummary(src.combatProfile.attackSegments)
      : '';
    return `<dialog id="item-batch-edit-dialog" class="item-batch-edit-dialog" open><div class="batch-edit-box"><div class="batch-edit-head"><div><h2>批量修改装备</h2><p class="batch-edit-scope">作用于当前筛选结果 <b>${total}</b> 件（其中武器 <b>${weapons.length}</b> 件、随机模板 <b>${randoms.length}</b> 件）</p></div><button type="button" data-item-action="close-batch-edit">关闭</button></div><div class="batch-edit-preview">目标预览：${esc(previewNames||'无')}</div><div class="batch-edit-body"><div class="batch-edit-section"><h3>基础字段（勾选需要修改的项）</h3><div class="batch-edit-grid"><label class="batch-field-row"><span class="batch-check"><input type="checkbox" data-batch-enable="enableLevelReq" ${d.enableLevelReq?'checked':''}><span>等级要求</span></span><input type="number" min="0" step="1" data-batch-value="levelReq" value="${num(d.levelReq)}" ${d.enableLevelReq?'':'disabled'}></label><label class="batch-field-row"><span class="batch-check"><input type="checkbox" data-batch-enable="enableHandType" ${d.enableHandType?'checked':''}><span>武器手型（仅武器）</span></span><select data-batch-value="handType" ${d.enableHandType?'':'disabled'}><option value="" ${!d.handType?'selected':''}>未指定</option>${['主手','单手','双手','副手'].map(h=>`<option value="${h}" ${d.handType===h?'selected':''}>${h}</option>`).join('')}</select></label><label class="batch-field-row"><span class="batch-check"><input type="checkbox" data-batch-enable="enableWeaponCategory" ${d.enableWeaponCategory?'checked':''}><span>兵器类别（仅武器）</span></span><select data-batch-value="weaponCategory" ${d.enableWeaponCategory?'':'disabled'}><option value="">清空类别</option>${WEAPON_CATEGORY_OPTIONS.map(c=>`<option value="${c}" ${d.weaponCategory===c?'selected':''}>${c}</option>`).join('')}</select></label><label class="batch-field-row"><span class="batch-check"><input type="checkbox" data-batch-enable="enableSetId" ${d.enableSetId?'checked':''}><span>所属套装</span></span><select data-batch-value="setId" ${d.enableSetId?'':'disabled'}><option value="" ${!d.setId?'selected':''}>清空套装</option>${data.sets.map(st=>`<option value="${esc(st.id)}" ${d.setId===st.id?'selected':''}>${esc(st.name)}</option>`).join('')}</select></label></div></div><div class="batch-edit-section"><h3>武器战斗参数（仅作用于筛选中的 ${weapons.length} 件武器）</h3><div class="batch-edit-grid"><label class="batch-field-row"><span class="batch-check"><input type="checkbox" data-batch-enable="enableInterval" ${d.enableInterval?'checked':''} ${weapons.length?'':'disabled'}><span>攻击速度（秒）</span></span><input type="number" min="0.2" step="0.05" data-batch-value="interval" value="${num(d.interval,1.5)}" ${d.enableInterval?'':'disabled'}></label><label class="batch-field-row"><span class="batch-check"><input type="checkbox" data-batch-enable="enableRange" ${d.enableRange?'checked':''} ${weapons.length?'':'disabled'}><span>攻击距离（格）</span></span><input type="number" min="1" max="5" step="1" data-batch-value="range" value="${num(d.range,1)}" ${d.enableRange?'':'disabled'}></label><label class="batch-field-row"><span class="batch-check"><input type="checkbox" data-batch-enable="enablePower" ${d.enablePower?'checked':''} ${weapons.length?'':'disabled'}><span>伤害系数</span></span><input type="number" min="0" step="0.05" data-batch-value="power" value="${num(d.power,1)}" ${d.enablePower?'':'disabled'}></label><label class="batch-field-row"><span class="batch-check"><input type="checkbox" data-batch-enable="enableBreakLayers" ${d.enableBreakLayers?'checked':''} ${weapons.length?'':'disabled'}><span>破阵层数</span></span><input type="number" min="0" max="2" step="1" data-batch-value="breakLayers" value="${num(d.breakLayers,0)}" ${d.enableBreakLayers?'':'disabled'}></label><div class="batch-field-row batch-field-wide"><span class="batch-check"><input type="checkbox" data-batch-enable="enableAttackSegments" ${d.enableAttackSegments?'checked':''} ${weapons.length?'':'disabled'}><span>攻击段数配置</span></span><div class="batch-seg-controls"><select data-batch-value="attackSegmentsMode" ${d.enableAttackSegments?'':'disabled'}><option value="fixed" ${d.attackSegmentsMode!=='clone-current'?'selected':''}>设为固定段数</option>${src?.combatProfile?.attackSegments?`<option value="clone-current" ${d.attackSegmentsMode==='clone-current'?'selected':''}>复制当前装备段数（${esc(srcSegSummary||'当前配置')}）</option>`:''}</select>${d.attackSegmentsMode!=='clone-current'?`<input type="number" min="1" max="8" step="1" data-batch-value="fixedSegments" value="${clamp(Math.round(num(d.fixedSegments,1)),1,8)}" ${d.enableAttackSegments?'':'disabled'} aria-label="批量固定攻击段数">`:''}</div></div></div></div><div class="batch-edit-section"><h3>复制随机模板规则（仅作用于筛选中的 ${randoms.length} 件随机装备）</h3>${srcIsRandom?`<p class="field-hint">来源模板：<b>${esc(displayName(src))}</b></p><div class="batch-random-options"><label class="batch-check"><input type="checkbox" data-batch-enable="enableCloneQualityWeights" ${d.enableCloneQualityWeights?'checked':''} ${randoms.length?'':'disabled'}><span>仅复制品质权重（白/绿/蓝/紫/金权重）</span></label><label class="batch-check"><input type="checkbox" data-batch-enable="enableCloneRandomConfig" ${d.enableCloneRandomConfig?'checked':''} ${randoms.length?'':'disabled'}><span>复制完整随机规则（品质权重 + 标准价值 + 最多概率词条 + 全部属性规则）</span></label></div>`:'<p class="field-hint">请先在左侧选中一件随机装备，即可将其品质权重或完整随机规则复制到筛选结果。</p>'}</div></div><div class="batch-edit-foot"><span class="field-hint">应用后可在顶部工具栏一键撤销最近一次批量修改。</span><div class="batch-edit-actions"><button type="button" data-item-action="close-batch-edit">取消</button><button type="button" class="save-button" data-item-action="apply-batch-edit" ${total?'':'disabled'}>应用到 ${total} 件装备</button></div></div></div></dialog>`;
  }
  function applyBatchEdit() {
    const d=batchDraft;
    if (!d) return;
    const targets=filteredItems();
    if (!targets.length) return;
    const anyEnabled=d.enableLevelReq||d.enableHandType||d.enableWeaponCategory||d.enableSetId||d.enableInterval||d.enableRange||d.enablePower||d.enableBreakLayers||d.enableAttackSegments||d.enableCloneQualityWeights||d.enableCloneRandomConfig;
    if (!anyEnabled) return;
    const src=active();
    const srcRandomCfg=src&&isRandomEquipment(src)?normalizedRandomConfig(src):null;
    const srcSeg=src?.combatProfile?.attackSegments?normalizeItemAttackSegments(src.combatProfile.attackSegments):null;
    const changedFields=[];
    if (d.enableLevelReq) changedFields.push(`等级=${num(d.levelReq)}`);
    if (d.enableHandType) changedFields.push(`手型=${d.handType||'未指定'}`);
    if (d.enableWeaponCategory) changedFields.push(`类别=${d.weaponCategory||'清空'}`);
    if (d.enableSetId) changedFields.push(`套装=${data.sets.find(s=>s.id===d.setId)?.name||'清空'}`);
    if (d.enableInterval) changedFields.push(`攻速=${num(d.interval,1.5)}s`);
    if (d.enableRange) changedFields.push(`距离=${num(d.range,1)}`);
    if (d.enablePower) changedFields.push(`系数=${num(d.power,1)}`);
    if (d.enableBreakLayers) changedFields.push(`破阵=${num(d.breakLayers,0)}`);
    if (d.enableAttackSegments) changedFields.push(d.attackSegmentsMode==='clone-current'?'复制段数':`固定${clamp(Math.round(num(d.fixedSegments,1)),1,8)}段`);
    if (d.enableCloneRandomConfig&&srcRandomCfg) changedFields.push('复制完整随机规则');
    else if (d.enableCloneQualityWeights&&srcRandomCfg) changedFields.push('复制品质权重');
    if (typeof confirm==='function'&&!confirm(`确认将以下修改应用到当前筛选的 ${targets.length} 件装备？\n\n${changedFields.join(' · ')}`)) return;
    lastBatchUndoSnapshot={
      label:changedFields.join('、'),
      count:targets.length,
      items:JSON.parse(JSON.stringify(data.items)),
      sets:JSON.parse(JSON.stringify(data.sets))
    };
    const ensureCp=it=>{
      it.combatProfile=it.combatProfile&&typeof it.combatProfile==='object'?it.combatProfile:{weaponType:it.weaponCategory||'custom',area:'single',range:1,interval:1.5};
      it.combatProfile.weaponType=it.combatProfile.weaponType||it.weaponCategory||'custom';
      return it.combatProfile;
    };
    targets.forEach(it=>{
      if (d.enableLevelReq) it.levelReq=Math.max(0,Math.floor(num(d.levelReq)));
      if (d.enableHandType&&isWeaponSlot(it.slot)) {
        it.handType=d.handType||'';
        it.equipType=it.handType==='双手'?'双手':'普通';
      }
      if (d.enableWeaponCategory&&isWeaponSlot(it.slot)) {
        it.weaponCategory=WEAPON_CATEGORY_OPTIONS.includes(d.weaponCategory)?d.weaponCategory:'';
        delete it.legacyWeaponCategory;
        if (it.combatProfile&&typeof it.combatProfile==='object') it.combatProfile.weaponType=it.weaponCategory||'custom';
      }
      if (d.enableSetId) {
        data.sets.forEach(set=>{set.itemIds=set.itemIds.filter(itemId=>itemId!==it.id);});
        it.setId=d.setId||'';
        const targetSet=data.sets.find(set=>set.id===it.setId);
        if (targetSet&&!targetSet.itemIds.includes(it.id)) targetSet.itemIds.push(it.id);
      }
      if (isWeaponSlot(it.slot)&&(d.enableInterval||d.enableRange||d.enablePower||d.enableBreakLayers||d.enableAttackSegments)) {
        const cp=ensureCp(it);
        if (d.enableInterval) cp.interval=Math.max(0.2,num(d.interval,1.5));
        if (d.enableRange) cp.range=clamp(Math.round(num(d.range,1)),1,5);
        if (d.enablePower) cp.power=Math.max(0,num(d.power,1));
        if (d.enableBreakLayers) cp.breakLayers=clamp(Math.round(num(d.breakLayers,0)),0,2);
        if (d.enableAttackSegments) {
          if (d.attackSegmentsMode==='clone-current'&&srcSeg) cp.attackSegments=JSON.parse(JSON.stringify(srcSeg));
          else {
            const fc=clamp(Math.round(num(d.fixedSegments,1)),1,8);
            cp.attackSegments={mode:'fixed',fixedCount:fc,weights:[{count:fc,weight:100}]};
          }
        }
      }
      if (isRandomEquipment(it)&&srcRandomCfg) {
        if (d.enableCloneRandomConfig) {
          it.randomConfig=JSON.parse(JSON.stringify(srcRandomCfg));
        } else if (d.enableCloneQualityWeights) {
          const cfg=ensureRandomConfig(it);
          cfg.qualityWeights=JSON.parse(JSON.stringify(srcRandomCfg.qualityWeights));
        }
      }
      invalidatePreview(it.id);
    });
    batchEditOpen=false;
    save();
    render();
  }
  function undoLastBatchEdit() {
    if (!lastBatchUndoSnapshot) return;
    data.items=JSON.parse(JSON.stringify(lastBatchUndoSnapshot.items));
    data.sets=JSON.parse(JSON.stringify(lastBatchUndoSnapshot.sets));
    lastBatchUndoSnapshot=null;
    previewInstances.clear();
    sampleSimCache.clear();
    if (!data.items.some(x=>x.id===selectedId)) selectedId=data.items[0]?.id||'';
    save();
    render();
  }
  function render(options={}) {
    rememberExpandedSetTiers();
    if (!hasWeaponSlotSelection()) { filters.weaponCategory=[]; if (openFilterKey==='weaponCategory') openFilterKey=''; }
    if (Object.prototype.hasOwnProperty.call(options,'filterOpen')) openFilterKey=options.filterOpen;
    const scrollState = {
      library: root.querySelector('.item-library')?.scrollTop || 0,
      middle: root.querySelector('.item-middle-panel')?.scrollTop || 0,
      role: root.querySelector('.item-role-panel')?.scrollTop || 0
    };
    if (options.resetMiddle) scrollState.middle=0;
    if (options.resetLibrary) { scrollState.library=0; libraryRenderedCount=LIBRARY_PAGE_SIZE; }
    const menuScroll=root.querySelector('.item-filter-menu:not([hidden])')?.scrollTop||0;
    const focused = document.activeElement;
    if (focused && root.contains(focused) && typeof focused.blur==='function') focused.blur();
    const item=active(), displayItem=currentDisplayItem(item), stats=finalStats(), visibleItems=filteredItems();
    lastVisibleItems=visibleItems;
    const selectedIdx=visibleItems.findIndex(x=>x.id===selectedId);
    if (selectedIdx>=libraryRenderedCount) libraryRenderedCount=Math.min(visibleItems.length,selectedIdx+LIBRARY_PAGE_SIZE);
    const slice=visibleItems.slice(0,libraryRenderedCount);
    const loadMoreHtml=libraryRenderedCount<visibleItems.length?`<div class="item-load-more" data-item-load-more>已显示 ${libraryRenderedCount} / ${visibleItems.length} 件 · 向下滚动加载更多</div>`:'';
    const undoBtnHtml=lastBatchUndoSnapshot?`<button class="item-batch-undo-button" data-item-action="undo-batch-edit" title="撤销上次批量修改（${esc(lastBatchUndoSnapshot.label)}）">↺ 撤销批量 (${lastBatchUndoSnapshot.count})</button>`:'';
    root.innerHTML=`<div class="item-toolbar"><div class="item-library-heading"><b>装备资料库</b><button class="item-create-button" data-item-action="new">＋ 新增装备</button><button class="item-set-manager-button" data-item-action="manage-sets">套装管理器</button><button class="item-icon-library-button" data-item-action="manage-icons">图标库</button><button class="item-batch-edit-button" data-item-action="open-batch-edit" ${visibleItems.length?'':'disabled'} title="对当前左侧筛选结果执行批量修改">批量修改 (${visibleItems.length})</button>${undoBtnHtml}<span class="item-count">${data.items.length} 件装备</span></div></div><div class="item-workspace ${viewMode==='edit'?'is-editing':''}"><aside class="item-library">${libraryToolsMarkup(visibleItems.length)}<div class="item-library-rows" data-item-rows>${slice.map(itemRowMarkup).join('')+loadMoreHtml||`<p class="item-empty">${data.items.length?'没有符合筛选条件的装备，请调整或清空筛选。':'暂无装备，点击“新增装备”。'}</p>`}</div></aside><section class="item-editor item-middle-panel">${viewMode==='edit'&&item?editor(item):viewMode==='template'&&item?templateView(item):(displayItem?`<div class="middle-preview-head"><h2>物品预览</h2><div class="preview-head-actions">${isRandomEquipment(item)?'<button data-item-action="regenerate">重新生成</button>':''}<button data-item-action="duplicate">复制装备</button><button data-item-action="edit">编辑装备</button><button data-item-action="template">查看模板</button></div></div>${card(displayItem)}`:'<div class="item-empty">选择左侧装备查看物品卡片</div>')}</section><aside class="item-preview item-role-panel"><h2>模拟角色</h2>${rolePanel(stats)}</aside></div><div id="item-context-menu" class="item-context-menu" hidden><button data-item-action="edit">编辑装备</button><button data-item-action="duplicate">复制装备</button><button data-item-action="preview">查看预览</button><button data-item-action="template">查看模板</button>${isRandomEquipment(item)?'<button data-item-action="regenerate">重新生成实例</button>':''}</div><dialog id="item-confirm-dialog"><form method="dialog"><h3>确认替换装备</h3><p id="item-confirm-text"></p><div class="item-dialog-actions"><button value="cancel">取消</button><button id="item-confirm-ok" value="ok">确认替换</button></div></form></dialog>${setManagerMarkup()}${iconDialogsMarkup()}${batchEditMarkup(visibleItems)}`;
    bind();
    if (options.filterOptionId) {
      document.getElementById(options.filterOptionId)?.focus({preventScroll:true});
      root.querySelector('.item-filter-menu:not([hidden])')?.scrollTo(0,menuScroll);
    }
    if (options.filterFocus) {
      const control=root.querySelector(`#item-filter-${options.filterFocus}`);
      control?.focus({preventScroll:true});
      if (options.selection) control?.setSelectionRange(...options.selection);
    }
    if (options.modalFocus) {
      const control=root.querySelector(`#${options.modalFocus}`);
      control?.focus({preventScroll:true});
      if (options.selection) control?.setSelectionRange(...options.selection);
    }
    root.querySelector('.item-library')?.scrollTo(0, scrollState.library);
    root.querySelector('.item-middle-panel')?.scrollTo(0, scrollState.middle);
    root.querySelector('.item-role-panel')?.scrollTo(0, scrollState.role);
    requestAnimationFrame(()=>{
      root.querySelector('.item-library')?.scrollTo(0, scrollState.library);
      root.querySelector('.item-middle-panel')?.scrollTo(0, scrollState.middle);
      root.querySelector('.item-role-panel')?.scrollTo(0, scrollState.role);
    });
  }
  const fmt = n => Number.isInteger(n)?String(n):Number(n).toFixed(2).replace(/0+$/,'').replace(/\.$/,'');
  const displayName = item => `${item.name}${num(item.enhance)?` +${num(item.enhance)}`:''}`;
  const AREA_LABELS = {single:'单体',row:'同排',column:'同列',cross:'十字',around:'周围',frontline:'前排',random:'随机多目标',all:'全体'};
  const itemSet = item => data.sets.find(set => set.id === item?.setId) || null;
  function setStatus(item) {
    const set=itemSet(item);
    if (!set) return {set:null,parts:[],count:0};
    const equippedIds=new Set(Object.values(data.equipped||{}));
    const parts=set.itemIds.map(itemId => data.items.find(candidate => candidate.id === itemId)).filter(Boolean).map(member => ({name:displayName(member),active:equippedIds.has(member.id)}));
    return {set,parts,count:parts.filter(part=>part.active).length};
  }
  function currentManagedSet() { return data.sets.find(set => set.id === setManagerEditingId) || data.sets[0] || null; }
  function setTierKey(index) { return `${setManagerEditingId}:${index}`; }
  function rememberExpandedSetTiers() {
    root.querySelectorAll('.set-tier-numeric').forEach(details => {
      const field = details.querySelector('[data-set-tier-fixed], [data-set-tier-pct]');
      const index = field?.dataset.setTierFixed ?? field?.dataset.setTierPct;
      if (index === undefined) return;
      const key = setTierKey(index);
      if (details.open) expandedSetTierKeys.add(key);
      else expandedSetTierKeys.delete(key);
    });
  }
  function setManagerMarkup() {
    if (!setManagerOpen) return '';
    const set=currentManagedSet();
    if (set && set.id !== setManagerEditingId) {
      setManagerEditingId=set.id;
      setManagerShowAllUnselected=false;
    }
    const selectedSet=new Set(set?.itemIds||[]);
    const matchingItems=set?data.items.filter(item=>matchesItemSearch(item,setManagerQuery)):[];
    const selectedItems=matchingItems.filter(item=>selectedSet.has(item.id));
    const unselectedItems=setManagerOnlySelected?[]:matchingItems.filter(item=>!selectedSet.has(item.id));
    const visibleUnselected=setManagerShowAllUnselected?unselectedItems:unselectedItems.slice(0,SET_MANAGER_UNSELECTED_LIMIT);
    const hiddenUnselectedCount=unselectedItems.length-visibleUnselected.length;
    const displayedMembers=[...selectedItems,...visibleUnselected];
    const renderMember=item=>`<label class="set-member-option ${selectedSet.has(item.id)?'is-selected':''}"><input type="checkbox" data-set-member="${esc(item.id)}" ${selectedSet.has(item.id)?'checked':''}> <span style="color:${COLORS[item.quality]||COLORS.白}">${esc(displayName(item))}</span><small>LV ${num(item.levelReq)} · ${esc(item.handType?`${item.handType}武器`:SLOT_DEFS.find(slot=>slot[0]===item.slot)?.[1]||'未分类')}</small></label>`;
    return `<dialog class="item-set-manager-dialog" open><div class="set-manager-box"><div class="set-manager-head"><h2>套装管理器</h2><button data-item-action="close-set-manager">关闭</button></div><div class="set-manager-layout"><aside class="set-manager-list"><button class="item-create-button" data-item-action="new-set">＋ 新增套装</button>${data.sets.map(candidate=>`<button class="set-manager-list-row ${candidate.id===set?.id?'active':''}" data-set-manager-id="${esc(candidate.id)}">${esc(candidate.name)} <small>(${candidate.itemIds.length})</small></button>`).join('')||'<p class="item-empty">暂无套装</p>'}</aside><section class="set-manager-editor">${set?`<label>套装名称<input data-set-manager-field="name" value="${esc(set.name)}"></label><div class="set-manager-section"><h3>套装部位 <small class="set-member-count">已选 ${set.itemIds.length} 件</small></h3><p class="set-manager-hint">勾选属于这个套装的装备，装备编辑页只需选择所属套装。</p><div class="set-member-toolbar"><input id="set-manager-member-search" type="search" placeholder="搜索装备名称、ID或拼音…" value="${esc(setManagerQuery)}"><button type="button" class="editor-mini-pill ${setManagerOnlySelected?'active':''}" data-item-action="toggle-set-only-selected">仅看已选 (${selectedItems.length})</button></div><div class="set-member-list">${displayedMembers.map(renderMember).join('')||'<p class="item-empty">没有符合条件的装备</p>'}</div>${hiddenUnselectedCount>0?`<div class="set-member-more"><button type="button" data-item-action="show-more-set-members">展开剩余 ${hiddenUnselectedCount} 件未选装备（建议用上方搜索定位）</button></div>`:''}</div><div class="set-manager-section"><h3>套装奖励</h3><div class="set-manager-tiers">${set.tiers.map(setTierEditor).join('')}</div><button data-item-action="add-set-tier">添加套装奖励</button></div><div class="set-manager-actions"><button data-item-action="delete-set" class="danger">删除套装</button></div>`:'<div class="item-empty">点击“新增套装”开始管理。</div>'}</section></div></div></dialog>`;
  }
  function randomQualityEditor(item) {
    const config=ensureRandomConfig(item);
    return `<div class="random-quality-grid">${Object.keys(COLORS).map(quality=>`<div class="random-quality-option"><label class="random-quality-label"><input type="checkbox" data-random-quality="${quality}" ${num(config.qualityWeights?.[quality])>0?'checked':''}><span style="color:${COLORS[quality]}">${quality}</span></label><input type="number" min="0" step="0.1" data-random-quality-weight="${quality}" value="${num(config.qualityWeights?.[quality])}" aria-label="${quality}品质权重"></div>`).join('')}</div>`;
  }
  function randomAttributeEditor(item) {
    const config=ensureRandomConfig(item);
    const enabledCount=RANDOM_ATTRIBUTE_DEFS.filter(def=>{
      const r=config.attributes[def.group]?.[def.key];
      return r&&(r.mode==='guaranteed'||r.mode==='chance');
    }).length;
    const rowsHtml=RANDOM_ATTRIBUTE_DEFS.map(def=>{
      const rule=config.attributes[def.group]?.[def.key]||{};
      const isEnabled=rule.mode==='guaranteed'||rule.mode==='chance';
      const modeClass=rule.mode==='guaranteed'?'is-guaranteed':rule.mode==='chance'?'is-chance':'is-none';
      const hiddenByOnly=randomAttrOnlyEnabled&&!isEnabled;
      const hiddenByCat=randomAttrCategory!=='all'&&def.cat!==randomAttrCategory;
      const hiddenAttr=hiddenByOnly||hiddenByCat?' hidden':'';
      return `<div class="random-attribute-row ${modeClass}" data-random-attribute-row="${def.group}:${esc(def.key)}"${hiddenAttr}><label>${def.label}<small>${def.kind}</small></label><select data-random-attr-mode="${def.group}:${esc(def.key)}"><option value="none" ${rule.mode!=='guaranteed'&&rule.mode!=='chance'?'selected':''}>不生成</option><option value="guaranteed" ${rule.mode==='guaranteed'?'selected':''}>必出</option><option value="chance" ${rule.mode==='chance'?'selected':''}>概率</option></select><input type="number" min="0" max="100" step="0.1" data-random-attr-chance="${def.group}:${esc(def.key)}" value="${num(rule.baseChance)}" ${rule.mode==='chance'?'':'disabled'} aria-label="${def.label}基准概率"><input type="number" step="0.01" data-random-attr-min="${def.group}:${esc(def.key)}" value="${num(rule.min)}" aria-label="${def.label}最小值"><input type="number" step="0.01" data-random-attr-max="${def.group}:${esc(def.key)}" value="${num(rule.max)}" aria-label="${def.label}最大值"></div>`;
    }).join('');
    return `<div class="random-attr-toolbar"><div class="random-attribute-legend" aria-label="随机属性状态图例"><span class="random-attribute-legend-item is-guaranteed"><i aria-hidden="true"></i>必出</span><span class="random-attribute-legend-item is-chance"><i aria-hidden="true"></i>概率出现</span><span class="random-attribute-legend-item is-none"><i aria-hidden="true"></i>不生成</span></div><div class="random-attr-filters"><button type="button" class="editor-mini-pill ${randomAttrOnlyEnabled?'active':''}" data-random-attr-only-enabled>仅看已启用 (${enabledCount})</button>${[['all','全部'],['native','四维'],['derived','衍生'],['combat','战斗机制']].map(([cat,label])=>`<button type="button" class="editor-mini-pill ${randomAttrCategory===cat?'active':''}" data-random-attr-cat="${cat}">${label}</button>`).join('')}</div></div><div class="random-attribute-table"><div class="random-attribute-row random-attribute-head"><span>属性</span><span>出现规则</span><span>基准概率</span><span>最小值</span><span>最大值</span></div>${rowsHtml}</div>`;
  }
  function statPairRow(item,label,fixedGroup,pctGroup,fixedAttr,pctAttr) {
    const fv=num(item[fixedGroup]?.[label]);
    const pv=num(item[pctGroup]?.[label]);
    const activeClass=fv!==0||pv!==0?' is-nonzero':'';
    const fixedSpec=isSpecialAttributeOrPair(item,fixedGroup,label);
    return `<div class="attr-pair-cell${activeClass}"><span class="attr-pair-name">${esc(label)}</span><input ${fixedAttr}="${esc(label)}" type="number" step="0.01" value="${fv}" placeholder="固定" aria-label="${esc(label)}固定值" title="${esc(label)}固定值"><span class="attr-pair-pct"><input ${pctAttr}="${esc(label)}" type="number" step="0.01" value="${pv}" placeholder="%" aria-label="${esc(label)}百分比" title="${esc(label)}百分比"><em>%</em></span><button type="button" class="special-attribute-toggle ${fixedSpec?'active':''}" data-special-attribute="${esc(specialAttributeKey(fixedGroup,label))}" aria-pressed="${fixedSpec}" title="${fixedSpec?'取消附加属性':'标记为附加属性（固定值与百分比同步生效）'}">特</button></div>`;
  }
  function combatModCell(item,attr) {
    const val=num(item.combatStats?.[attr]);
    const activeClass=val!==0?' is-nonzero':'';
    const spec=isSpecialAttribute(item,'combatStats',attr);
    return `<div class="combat-mod-cell${activeClass}"><div class="combat-mod-cell-head"><span title="${esc(attr)}（单位 %）">${esc(attr)}</span><button type="button" class="special-attribute-toggle ${spec?'active':''}" data-special-attribute="${esc(specialAttributeKey('combatStats',attr))}" aria-pressed="${spec}" title="${spec?'取消附加属性':'标记为附加属性'}">特</button></div><div class="combat-mod-input"><input data-combat-stat="${esc(attr)}" type="number" step="0.5" value="${val}" aria-label="${esc(attr)}百分比"><em>%</em></div></div>`;
  }
  function statEditor(item) {
    if (isRandomEquipment(item)) return `<div class="random-rule-editor"><div class="editor-section-card"><h4>品质与价值</h4><p class="field-hint">勾选可生成的品质并设置权重；标准价值与概率词条几率按品质倍率自动换算。</p>${randomQualityEditor(item)}<div class="form-grid random-rule-summary"><label>标准价值（铜币）<input data-random-standard-value type="number" min="0" step="1" value="${num(ensureRandomConfig(item).standardValue)}"></label><label>最多概率词条<input data-random-max-optional type="number" min="0" step="1" value="${num(ensureRandomConfig(item).maxOptional)}"><small class="field-hint">0 表示不限制；必出属性不计入上限。</small></label></div></div><div class="editor-section-card"><h4>随机属性与战斗机制规则</h4><p class="field-hint">支持四维、衍生属性与 7 项战斗机制词条（%）；当前启用品质会把区间自动分档。</p>${randomAttributeEditor(item)}</div></div>`;
    return `<div class="score-fields"><div class="editor-section-card"><div class="editor-card-subhead"><h4>四维属性</h4><span class="field-hint">左列固定值 · 中列百分比 · 点「特」移入卡片附加属性区</span></div><div class="attr-pair-grid">${NATIVE_ATTRS.map(attr=>statPairRow(item,attr,'nativeStats','nativePercents','data-native-stat','data-native-pct')).join('')}</div></div><div class="editor-section-card"><div class="editor-card-subhead"><h4>11 项衍生属性</h4><span class="field-hint">非零词条自动高亮显示</span></div><div class="attr-pair-grid">${ATTRS.map(attr=>statPairRow(item,attr,'stats','statPercents','data-stat','data-stat-pct')).join('')}</div></div><div class="editor-section-card"><div class="editor-card-subhead"><h4>战斗机制词条（%）</h4><span class="field-hint">实时叠加到战斗模拟与 DPS · 受到伤害减免上限 75%</span></div><div class="combat-mod-grid">${COMBAT_MOD_ATTRS.map(attr=>combatModCell(item,attr)).join('')}</div></div></div>`;
  }
  function setTierEditor(tier,index) {
    const targets=[...NATIVE_ATTRS,...ATTRS];
    return `<div class="set-manager-tier"><input data-set-manager-tier-count="${index}" type="number" min="1" value="${num(tier.count)}" aria-label="需要件数"><select data-set-manager-tier-kind="${index}"><option value="text" ${tier.kind!=='numeric'?'selected':''}>文字效果</option><option value="numeric" ${tier.kind==='numeric'?'selected':''}>数值奖励</option></select><input data-set-manager-tier-text="${index}" value="${esc(tier.text)}" placeholder="奖励效果"><input data-set-manager-tier-adjustment="${index}" type="number" step="1" value="${num(tier.scoreAdjustment)}" placeholder="评分修正" title="评分修正值"><button data-item-action="remove-set-tier" data-set-tier-index="${index}">×</button></div>${tier.kind==='numeric'?`<details class="set-tier-numeric" ${expandedSetTierKeys.has(setTierKey(index))?'open':''}><summary>编辑数值奖励（四维 / 衍生 / 战斗机制%）</summary><div class="tier-stat-grid">${targets.map(attr=>`<label>${attr}<input data-set-tier-fixed="${index}" data-set-tier-attr="${esc(attr)}" type="number" step="0.01" value="${num(tier.fixedStats?.[attr])}" placeholder="固定"><input data-set-tier-pct="${index}" data-set-tier-attr="${esc(attr)}" type="number" step="0.01" value="${num(tier.percentStats?.[attr])}" placeholder="%"></label>`).join('')}</div><div class="tier-combat-grid">${COMBAT_MOD_ATTRS.map(attr=>`<label>${esc(attr)}%<input data-set-tier-combat="${index}" data-set-tier-attr="${esc(attr)}" type="number" step="0.5" value="${num(tier.combatStats?.[attr])}" placeholder="%"></label>`).join('')}</div></details>`:''}`;
  }
  function weaponCategoryEditor(item) {
    if (!isWeaponSlot(item.slot)) return '';
    return `<label>兵器类别<select data-field="weaponCategory" aria-label="兵器类别"><option value="">请选择兵器类别</option>${WEAPON_CATEGORY_OPTIONS.map(category=>`<option value="${category}" ${item.weaponCategory===category?'selected':''}>${category}</option>`).join('')}</select>${item.legacyWeaponCategory?`<small class="field-hint">原类别：${esc(item.legacyWeaponCategory)}，请确认固定类别。</small>`:''}</label>`;
  }
  function normalizeItemAttackSegments(raw) {
    if (window.MudCombatEquipment?.normalizeAttackSegments) return window.MudCombatEquipment.normalizeAttackSegments(raw);
    const mode = raw?.mode === 'weighted' ? 'weighted' : 'fixed';
    const fixedCount = Math.max(1, Math.min(8, Math.round(num(raw?.fixedCount, 1))));
    const weights = Array.isArray(raw?.weights) && raw.weights.length
      ? raw.weights.map(w => ({ count: Math.max(1, Math.min(8, Math.round(num(w?.count, 1)))), weight: Math.max(0, num(w?.weight, 0)) }))
      : (mode === 'weighted' ? [{ count: 2, weight: 100 }, { count: 3, weight: 50 }] : [{ count: fixedCount, weight: 100 }]);
    return { mode, fixedCount, weights };
  }
  function attackSegmentsEditor(item) {
    const cp = item.combatProfile || {};
    const seg = normalizeItemAttackSegments(cp.attackSegments);
    const totalWeight = seg.weights.reduce((s, e) => s + Math.max(0, num(e.weight)), 0);
    const expected = window.MudCombatEquipment?.expectedAttackSegments
      ? window.MudCombatEquipment.expectedAttackSegments(seg)
      : (seg.mode === 'weighted' && totalWeight > 0
        ? seg.weights.reduce((s, e) => s + e.count * e.weight, 0) / totalWeight
        : seg.fixedCount);
    const rows = seg.weights.map((entry, idx) => {
      const pct = totalWeight > 0 ? `${(entry.weight / totalWeight * 100).toFixed(1)}%` : '0%';
      return `<div class="attack-segment-weight-row" style="display:grid;grid-template-columns:1fr 1fr auto auto;gap:6px;align-items:center;margin-top:4px">
        <label style="margin:0"><small>段数</small><input data-combat-seg-count="${idx}" type="number" min="1" max="8" step="1" value="${entry.count}"></label>
        <label style="margin:0"><small>权重</small><input data-combat-seg-weight="${idx}" type="number" min="0" step="1" value="${entry.weight}"></label>
        <span style="font-size:11px;color:#8fa8b5;min-width:44px;text-align:right">${pct}</span>
        <button type="button" data-combat-seg-remove="${idx}" ${seg.weights.length <= 1 ? 'disabled' : ''} title="删除该段数档位">×</button>
      </div>`;
    }).join('');
    return `<div class="attack-segments-editor" style="margin-top:8px;padding:8px 10px;border:1px solid rgba(255,255,255,0.12);border-radius:6px;background:rgba(232,178,76,0.06)">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
        <strong style="font-size:12px;color:#f0cf88">攻击段数配置</strong>
        <span style="font-size:11px;color:#9eb2bd">每次普攻按此配置决定连击段数 · 期望 <b>${expected.toFixed(2)}</b> 段</span>
      </div>
      <div class="form-grid" style="margin-bottom:4px">
        <label>段数模式<select data-combat-seg-mode><option value="fixed" ${seg.mode==='fixed'?'selected':''}>固定段数</option><option value="weighted" ${seg.mode==='weighted'?'selected':''}>多段权重随机</option></select></label>
        ${seg.mode === 'fixed'
          ? `<label>固定攻击段数<input data-combat-seg-fixed type="number" min="1" max="8" step="1" value="${seg.fixedCount}"></label>`
          : `<div style="display:flex;align-items:flex-end"><button type="button" data-combat-seg-add style="height:30px">＋ 添加段数档位</button></div>`}
      </div>
      ${seg.mode === 'weighted' ? `<div class="attack-segment-weight-list">${rows}</div><small class="field-hint">例：2 段权重 100、3 段权重 50 → 每次普攻 66.7% 打 2 段、33.3% 打 3 段，每段独立结算。</small>` : ''}
    </div>`;
  }
  function specialEffectsEditor(item) {
    const effects=Array.isArray(item.specialEffects)?item.specialEffects:[];
    const rows=effects.map((effect,idx)=>`<div class="special-effect-row"><input data-special-effect-index="${idx}" value="${esc(effect?.text||'')}" placeholder="输入特殊效果展示文案（不参与战斗结算）"><button type="button" data-item-action="remove-special-effect" data-effect-index="${idx}" title="删除该特殊效果">×</button></div>`).join('');
    return `<div class="editor-section-card special-effects-card"><div class="editor-card-subhead"><h4>特殊效果（展示文案）</h4><span class="field-hint">展示在装备卡片金色特殊效果区，不绑定战斗脚本</span></div><div class="special-effect-list">${rows||'<div class="field-hint">暂无特殊效果</div>'}</div><button type="button" class="special-effect-add-btn" data-item-action="add-special-effect">＋ 添加特殊效果</button></div>`;
  }
  function editor(item) {
    const cp=item.combatProfile||{};
    const currentSet=itemSet(item);
    const isWeapon=isWeaponSlot(item.slot);
    const random=isRandomEquipment(item);
    const areaOptions=Object.entries(AREA_LABELS).map(([value,label])=>`<option value="${value}" ${cp.area===value?'selected':''}>${label}</option>`).join('');
    const currentIcon=iconEntry(item.iconId);
    const scoreInfo=scoreItem(item);
    const dpsInfo=isWeapon?itemTheoreticalDps(item):null;
    const liveMetricsHtml=`<div class="editor-live-metrics">${!random?`<span class="editor-metric-pill is-score" title="装备自动评分（LV40基准）">评分 <b>${fmt(scoreInfo.total)}</b></span>`:'<span class="editor-metric-pill is-rand">随机模板</span>'}${dpsInfo?`<span class="editor-metric-pill is-dps" title="LV40基准理论普攻DPS（单体·不含会心）">理论DPS <b>${dpsInfo.isApproximate?'≈':''}${fmt(dpsInfo.dps)}/s</b></span>`:''}</div>`;
    const qualityField=random?`<div class="random-quality-note is-compact"><b>随机品质</b><small>下方设权重</small></div>`:`<label>品质<select data-field="quality">${Object.keys(COLORS).map(x=>`<option ${item.quality===x?'selected':''}>${x}</option>`).join('')}</select></label>`;
    const valueField=random?'':`<label>价值（铜币）<input data-value="silver" type="number" min="0" step="1" value="${valueCopper(item)}" title="按整数铜币录入，例如 120 显示为 1 两 20 铜"></label>`;
    const metaSummary=[currentSet?`套装：${currentSet.name}`:'无套装',bindLabel(item.bind),`耐久 ${num(item.maxDurability)}`,num(item.enhance)?`强化 +${num(item.enhance)}`:'',!random&&valueCopper(item)?`${valueCopper(item)}铜`:'',num(item.scoreAdjustment)?`修正 ${num(item.scoreAdjustment)>0?'+':''}${num(item.scoreAdjustment)}`:''].filter(Boolean).join(' · ');
    return `<div class="editor-head is-sticky"><div class="editor-head-title"><h2>编辑装备模板</h2>${liveMetricsHtml}</div><div class="editor-actions"><button data-item-action="duplicate" title="复制为新装备模板">复制</button><button data-item-action="preview">预览</button><button data-item-action="save" class="save-button">保存</button><button data-item-action="delete" class="danger">删除</button></div></div><div class="editor-hero-card"><div class="editor-hero-icon"><span class="large-thumb" style="background-image:url('${esc(iconUrl(item))}')"></span><div class="editor-hero-icon-btns"><button type="button" data-item-action="choose-icon">选图</button><button type="button" data-item-action="recrop" ${currentIcon?'':'disabled'}>裁剪</button></div></div><div class="editor-hero-fields"><div class="editor-hero-row1"><div class="editor-paste-field"><label>名称<input data-field="name" value="${esc(item.name)}"></label><button type="button" data-item-action="paste-name">粘贴</button></div><label>模式<select data-field="equipmentMode"><option value="fixed" ${!random?'selected':''}>固定装备</option><option value="random" ${random?'selected':''}>随机装备</option></select></label>${qualityField}</div><div class="editor-hero-row2"><label>目标槽位<select data-field="slot">${SLOT_DEFS.map(([v,n])=>`<option value="${v}" ${item.slot===v?'selected':''}>${n}</option>`).join('')}</select></label><label>武器手型<select data-field="handType"><option value="" ${!item.handType?'selected':''}>未指定</option><option ${item.handType==='主手'?'selected':''}>主手</option><option ${item.handType==='单手'?'selected':''}>单手</option><option ${item.handType==='双手'?'selected':''}>双手</option><option ${item.handType==='副手'?'selected':''}>副手</option></select></label>${isWeapon?weaponCategoryEditor(item):'<div class="editor-slot-placeholder"><small>兵器类别</small><span>非武器槽</span></div>'}<label>等级要求<input data-field="levelReq" type="number" min="0" value="${num(item.levelReq)}"></label></div></div></div><div class="editor-paste-field editor-description-field"><label>描述<textarea data-field="desc" rows="2">${esc(item.desc)}</textarea></label><button type="button" data-item-action="paste-desc">粘贴</button></div><h3>属性加成</h3>${statEditor(item)}${isWeapon?`<div class="editor-section-card"><h3>武器战斗参数</h3><div class="combat-fields-3col"><label>攻击速度（秒）<input data-combat="interval" type="number" min="0.2" step="0.05" value="${cp.interval??1.5}"></label><label>攻击距离（格）<input data-combat="range" type="number" min="1" max="5" step="1" value="${cp.range??1}"></label><label>伤害系数<input data-combat="power" type="number" min="0" step="0.05" value="${cp.power??1}"></label><label>外功构成 %<input data-combat="externalRatio" type="number" min="0" step="1" value="${cp.externalRatio??100}"></label><label>内功构成 %<input data-combat="internalRatio" type="number" min="0" step="1" value="${cp.internalRatio??0}"></label><label>破阵层数<input data-combat="breakLayers" type="number" min="0" max="2" step="1" value="${cp.breakLayers??0}"></label><label>额外外攻<input data-combat="externalPower" type="number" step="1" value="${cp.externalPower??0}"></label><label>额外内攻<input data-combat="internalPower" type="number" step="1" value="${cp.internalPower??0}"></label><label>攻击形态<select data-combat="area">${areaOptions}</select></label><label>目标数量<input data-combat="targetCount" type="number" min="1" max="9" step="1" value="${cp.targetCount??1}"></label><label>次目标倍率<input data-combat="secondaryMultiplier" type="number" min="0" step="0.05" value="${cp.secondaryMultiplier??0.7}"></label><div class="combat-bool-row"><label class="combat-bool-toggle"><input type="checkbox" data-combat-bool="canCrit" ${cp.canCrit!==false?'checked':''}><span>可以会心</span></label><label class="combat-bool-toggle"><input type="checkbox" data-combat-bool="canParry" ${cp.canParry!==false?'checked':''}><span>可以招架</span></label></div></div>${attackSegmentsEditor(item)}</div>`:''}${specialEffectsEditor(item)}<details class="editor-meta-drawer"${editorMetaOpen?' open':''}><summary><strong>套装与元数据</strong><span>${esc(metaSummary)}</span></summary><div class="editor-meta-grid"><label>所属套装<select data-field="setId"><option value="">不属于套装</option>${data.sets.map(set=>`<option value="${esc(set.id)}" ${item.setId===set.id?'selected':''}>${esc(set.name)}</option>`).join('')}</select></label><label>绑定<select data-field="bind"><option value="none" ${item.bind==='none'?'selected':''}>不绑定</option><option value="pickup" ${item.bind==='pickup'?'selected':''}>拾取绑定</option><option value="equip" ${item.bind==='equip'?'selected':''}>装备绑定</option></select></label><label>最大耐久<input data-field="maxDurability" type="number" min="1" value="${num(item.maxDurability)}"></label><label>强化等级<input data-field="enhance" type="number" min="0" value="${num(item.enhance)}"></label><label>评分修正值<input data-field="scoreAdjustment" type="number" step="1" value="${num(item.scoreAdjustment)}"></label>${valueField}<label class="editor-meta-id">物品 ID<input data-field="id" value="${esc(item.id)}" disabled></label></div><p class="set-manager-hint">套装部位与奖励请在顶栏“套装管理器”中统一维护。</p></details>`;
  }
  function itemAttributeMarkup(item) {
    const entries=[
      ...NATIVE_ATTRS.flatMap(attr=>[{group:'nativeStats',key:attr,label:attr,value:num(item.nativeStats?.[attr]),suffix:''},{group:'nativePercents',key:attr,label:`${attr}%`,value:num(item.nativePercents?.[attr]),suffix:'%'}]),
      ...ATTRS.flatMap(attr=>[{group:'stats',key:attr,label:attr,value:num(item.stats?.[attr]),suffix:''},{group:'statPercents',key:attr,label:`${attr}%`,value:num(item.statPercents?.[attr]),suffix:'%'}]),
      ...COMBAT_MOD_ATTRS.map(attr=>({group:'combatStats',key:attr,label:attr,value:num(item.combatStats?.[attr]),suffix:'%',isMod:true}))
    ].filter(entry=>entry.value!==0);
    const optionalKeys=new Set(item.randomInstance?.optionalKeys||[]);
    const isAdditional=entry=>isRandomEquipment(item)?optionalKeys.has(specialAttributeKey(entry.group,entry.key)):isSpecialAttributeOrPair(item,entry.group,entry.key);
    const renderEntry=entry=>`<div class="item-stat${entry.isMod?' is-mod':''}">◆${esc(entry.label)}：<b>${entry.value>0?'+':''}${fmt(entry.value)}${entry.suffix}</b></div>`;
    const base=entries.filter(entry=>!isAdditional(entry));
    const additional=entries.filter(entry=>isAdditional(entry));
    return `${base.map(renderEntry).join('')}${additional.length?`<div class="item-additional-group"><div class="item-additional-title">附加属性</div>${additional.map(renderEntry).join('')}</div>`:''}`||'<div class="item-muted">暂无属性</div>';
  }
  function templateAttributeRows(item,quality) {
    const config=normalizedRandomConfig(item);
    const enabledQualities=qualityWeightEntries(config).filter(entry=>entry.weight>0).map(entry=>entry.quality);
    return RANDOM_ATTRIBUTE_DEFS.map(def=>{
      const rule=config.attributes[def.group]?.[def.key];
      if (!rule||rule.mode==='none') return '';
      const chance=rule.mode==='guaranteed'?100:actualOptionalChance(rule.baseChance,quality);
      const ruleLabel=rule.mode==='guaranteed'?'必出':'概率词条';
      const range=qualityRange(rule.min,rule.max,quality,enabledQualities);
      return `<div class="template-attribute-row"><span>${esc(def.label)}<small>${esc(def.kind)}</small></span><b class="template-attribute-rule ${rule.mode==='guaranteed'?'guaranteed':'chance'}">${ruleLabel}</b><span>${rule.mode==='guaranteed'?'—':`${fmt(chance)}%`}</span><span>${fmt(Math.round(range.min))} ～ ${fmt(Math.round(range.max))}</span></div>`;
    }).join('')||'<div class="item-muted">尚未配置随机属性。</div>';
  }
  function simulateRandomDistribution(item, count = 500) {
    const cacheKey=`${item.id}:${itemMetricsEpoch}:${sampleSimSeedBump}:${count}`;
    if (sampleSimCache.has(cacheKey)) return sampleSimCache.get(cacheKey);
    const config=normalizedRandomConfig(item);
    const weightEntries=qualityWeightEntries(config);
    const totalWeight=weightEntries.reduce((sum,e)=>sum+e.weight,0);
    const qualityCounts=Object.fromEntries(Object.keys(COLORS).map(q=>[q,0]));
    const activeDefs=RANDOM_ATTRIBUTE_DEFS.filter(def=>{
      const r=config.attributes[def.group]?.[def.key];
      return r&&(r.mode==='guaranteed'||r.mode==='chance');
    });
    const attrStats=new Map(activeDefs.map(def=>[`${def.group}:${def.key}`,{def,mode:config.attributes[def.group][def.key].mode,hits:0,sum:0,min:Infinity,max:-Infinity}]));
    const scores=[];
    const dpsValues=[];
    const isWeapon=isWeaponSlot(item.slot);
    const estimateDps=isWeapon?window.MudCombatEquipment?.estimateItemTheoreticalDps:null;
    const fp=estimateDps?currentFormulaParams():null;
    const baseSeed=((Date.now() ^ (sampleSimSeedBump*2654435761))>>>0)||1234567;
    for (let i=0;i<count;i+=1) {
      const inst=randomInstance(item,(baseSeed+i*7919)>>>0);
      qualityCounts[inst.quality]=(qualityCounts[inst.quality]||0)+1;
      scores.push(scoreItem(inst).total);
      if (estimateDps) {
        const d=estimateDps(inst,fp);
        if (d&&Number.isFinite(d.dps)) dpsValues.push(d.dps);
      }
      activeDefs.forEach(def=>{
        const val=num(inst[def.group]?.[def.key]);
        if (val!==0) {
          const st=attrStats.get(`${def.group}:${def.key}`);
          st.hits+=1; st.sum+=val;
          if (val<st.min) st.min=val;
          if (val>st.max) st.max=val;
        }
      });
    }
    const summarize=arr=>{
      if (!arr.length) return null;
      const sorted=[...arr].sort((a,b)=>a-b);
      const sum=sorted.reduce((s,v)=>s+v,0);
      const p90Idx=Math.min(sorted.length-1,Math.floor(sorted.length*0.9));
      return {
        min:Math.round(sorted[0]*10)/10,
        avg:Math.round((sum/sorted.length)*10)/10,
        p90:Math.round(sorted[p90Idx]*10)/10,
        max:Math.round(sorted[sorted.length-1]*10)/10
      };
    };
    const qualities=weightEntries.filter(e=>e.weight>0||qualityCounts[e.quality]>0).map(e=>({
      quality:e.quality,
      count:qualityCounts[e.quality]||0,
      actualPct:Math.round((qualityCounts[e.quality]||0)/count*1000)/10,
      theoreticalPct:totalWeight>0?Math.round(e.weight/totalWeight*1000)/10:0
    }));
    const attributes=[...attrStats.values()].map(st=>({
      label:st.def.label,
      kind:st.def.kind,
      mode:st.mode,
      hitRate:Math.round(st.hits/count*1000)/10,
      avg:st.hits?Math.round(st.sum/st.hits*10)/10:0,
      min:st.hits?st.min:0,
      max:st.hits?st.max:0
    }));
    const result={count,qualities,score:summarize(scores),dps:summarize(dpsValues),attributes};
    sampleSimCache.set(cacheKey,result);
    return result;
  }
  function templateWeaponCombatMarkup(item) {
    if (!isWeaponSlot(item.slot)) return '';
    const cp=item.combatProfile;
    if (!cp||typeof cp!=='object') {
      return `<section class="template-section template-combat-missing"><h3>武器战斗参数与攻击段数</h3><p class="field-hint">该武器尚未配置战斗参数（将按默认拳脚/基础参数兜底），建议进入编辑页补充。</p></section>`;
    }
    const seg=normalizeItemAttackSegments(cp.attackSegments);
    const totalWeight=seg.weights.reduce((s,e)=>s+Math.max(0,num(e.weight)),0);
    const expected=window.MudCombatEquipment?.expectedAttackSegments
      ? window.MudCombatEquipment.expectedAttackSegments(seg)
      : (seg.mode==='weighted'&&totalWeight>0?seg.weights.reduce((s,e)=>s+e.count*e.weight,0)/totalWeight:seg.fixedCount);
    const segDesc=seg.mode==='weighted'
      ? `${seg.weights.map(w=>`${w.count}段(${totalWeight>0?Math.round(w.weight/totalWeight*1000)/10:0}%)`).join(' / ')} · 期望 ${expected.toFixed(2)} 段`
      : `固定 ${seg.fixedCount} 段`;
    const pwr=cp.power===undefined||cp.power===null||cp.power===''?1:num(cp.power);
    const extR=cp.externalRatio===undefined||cp.externalRatio===null||cp.externalRatio===''?100:num(cp.externalRatio);
    const intR=cp.internalRatio===undefined||cp.internalRatio===null||cp.internalRatio===''?0:num(cp.internalRatio);
    const areaText=cp.area&&cp.area!=='single'?`${AREA_LABELS[cp.area]||cp.area}×${num(cp.targetCount)||1}`:'单体';
    const fields=[
      ['攻击速度',`${fmt(cp.interval??1.5)} 秒`],
      ['攻击距离',`${fmt(cp.range??1)} 格`],
      ['伤害系数',`${fmt(pwr)}x`],
      ['内外构成',`外 ${fmt(extR)}% / 内 ${fmt(intR)}%`],
      ['破阵层数',`${fmt(num(cp.breakLayers))} 层`],
      ['攻击形态',areaText],
      ['会心 / 招架',`${cp.canCrit!==false?'可会心':'禁会心'} · ${cp.canParry!==false?'可招架':'禁招架'}`],
      ['攻击段数',segDesc]
    ];
    if (num(cp.externalPower)||num(cp.internalPower)) {
      fields.push(['额外攻强',`外 ${num(cp.externalPower)>=0?'+':''}${fmt(num(cp.externalPower))} / 内 ${num(cp.internalPower)>=0?'+':''}${fmt(num(cp.internalPower))}`]);
    }
    return `<section class="template-section"><h3>武器战斗参数与攻击段数</h3><div class="template-fixed-fields">${fields.map(([label,value])=>`<span><small>${label}</small><b>${esc(value)}</b></span>`).join('')}</div></section>`;
  }
  function templateDistributionMarkup(item) {
    const sim=simulateRandomDistribution(item,500);
    const qualityBars=sim.qualities.map(q=>`<div class="sim-quality-row"><span class="sim-quality-name" style="color:${COLORS[q.quality]}">${q.quality}</span><div class="sim-quality-bar-track"><span class="sim-quality-bar-fill" style="width:${Math.min(100,q.actualPct)}%;background:${COLORS[q.quality]}"></span></div><span class="sim-quality-stat">实测 <b>${fmt(q.actualPct)}%</b> (${q.count}) · 理论 ${fmt(q.theoreticalPct)}%</span></div>`).join('');
    const attrRows=sim.attributes.map(a=>`<div class="sim-attr-row"><span>${esc(a.label)}</span><b class="template-attribute-rule ${a.mode==='guaranteed'?'guaranteed':'chance'}">${a.mode==='guaranteed'?'必出':'概率'}</b><span>${fmt(a.hitRate)}%</span><span>${a.hitRate>0?`均 ${fmt(a.avg)}（${fmt(a.min)}～${fmt(a.max)}）`:'未出现'}</span></div>`).join('')||'<div class="item-muted">未启用随机属性。</div>';
    return `<section class="template-section template-sim-section"><div class="template-sim-head"><h3>${sim.count} 次模拟抽样分布</h3><button type="button" class="editor-mini-pill" data-item-action="resimulate-template">🎲 重新抽样 500 次</button></div><div class="sim-kpi-grid">${sim.score?`<div class="sim-kpi-card"><small>装备评分分布（LV40基准）</small><div class="sim-kpi-nums"><span>最低 <b>${fmt(sim.score.min)}</b></span><span>均值 <b>${fmt(sim.score.avg)}</b></span><span>P90 <b>${fmt(sim.score.p90)}</b></span><span>最高 <b>${fmt(sim.score.max)}</b></span></div></div>`:''}${sim.dps?`<div class="sim-kpi-card is-dps"><small>理论普攻 DPS 分布（单体·不含会心）</small><div class="sim-kpi-nums"><span>最低 <b>${fmt(sim.dps.min)}/s</b></span><span>均值 <b>${fmt(sim.dps.avg)}/s</b></span><span>P90 <b>${fmt(sim.dps.p90)}/s</b></span><span>最高 <b>${fmt(sim.dps.max)}/s</b></span></div></div>`:''}</div><div class="sim-quality-list">${qualityBars}</div><div class="sim-attr-table"><div class="sim-attr-row sim-attr-head"><span>属性</span><span>规则</span><span>实测出现率</span><span>实测数值（均值 / 区间）</span></div>${attrRows}</div></section>`;
  }
  function templateView(item) {
    if (!item) return '<div class="item-empty">请选择装备模板。</div>';
    if (!isRandomEquipment(item)) return `<div class="middle-preview-head"><h2>装备模板</h2><button data-item-action="preview">查看预览</button></div><div class="template-fixed-note">固定装备的属性与品质全部预设，不会重新生成。</div>${card(item)}`;
    const config=normalizedRandomConfig(item);
    const current=previewItem(item);
    const requested=templateQualitySelections.get(item.id)||current?.quality;
    const selected=(requested&&num(config.qualityWeights?.[requested])>0?requested:qualityWeightEntries(config).find(entry=>entry.weight>0)?.quality)||'白';
    const qualityOptions=Object.keys(COLORS).map(quality=>{const weight=Math.max(0,num(config.qualityWeights?.[quality]));const enabled=weight>0;return `<button type="button" class="template-quality-button ${selected===quality?'active':''} ${enabled?'':'is-disabled'}" data-template-quality="${quality}" style="--quality-color:${COLORS[quality]}" ${enabled?'':'disabled'} aria-pressed="${selected===quality}" title="${enabled?'查看'+quality+'品质下的属性概率':'该品质权重为 0，无法查看'}"><b>${quality}</b><small>权重 ${fmt(weight)}</small></button>`;}).join('');
    const fixedSummary=[['目标槽位',SLOT_DEFS.find(([value])=>value===item.slot)?.[1]||'未分类'],['武器类型',item.handType||'未指定'],['兵器类别',item.weaponCategory||'—'],['等级要求',`LV ${num(item.levelReq)}`],['绑定',item.bind==='equip'?'装备绑定':item.bind==='pickup'?'拾取绑定':'不绑定'],['耐久',`${num(item.maxDurability)}/${num(item.maxDurability)}`]].map(([label,value])=>`<span><small>${label}</small><b>${esc(value)}</b></span>`).join('');
    const enabledQualityCount=qualityWeightEntries(config).filter(entry=>entry.weight>0).length||1;
    return `<div class="template-view"><div class="middle-preview-head"><h2>装备模板</h2><button data-item-action="preview">查看实例预览</button></div><div class="template-mode-badge">随机装备模板</div><div class="template-fixed-fields">${fixedSummary}</div>${templateWeaponCombatMarkup(item)}<section class="template-section"><h3>品质与价值</h3><div class="template-quality-controls"><div class="template-quality-picker"><span>查看品质</span><div class="template-quality-buttons" role="group" aria-label="查看品质">${qualityOptions}</div></div><span>标准价值 <b>${fmt(config.standardValue)}</b> 铜币</span><span>当前品质价值 <b>${fmt(Math.round(config.standardValue*(QUALITY_VALUE_MULTIPLIERS[selected]||1)))}</b> 铜币</span></div><p class="field-hint">品质权重决定生成概率；当前启用 ${enabledQualityCount} 档品质，属性范围会按品质顺序自动分档。</p></section><section class="template-section"><h3>随机属性规则</h3><div class="template-attribute-table"><div class="template-attribute-row template-attribute-head"><span>属性</span><span>出现规则</span><span>当前概率</span><span>当前数值范围</span></div>${templateAttributeRows(item,selected)}</div><p class="field-hint">最多概率词条：${config.maxOptional>0?config.maxOptional:'不限制'} 条。必出属性不计入上限。</p></section>${templateDistributionMarkup(item)}</div>`;
  }
  const bindLabel = bind => bind==='equip'?'装备后绑定':bind==='pickup'?'拾取后绑定':'不绑定';
  function resolveRoleSlotForItem(item) {
    if (!item) return '';
    return isWeaponSlot(item.slot)?(item.handType==='副手'?'offWeapon':'mainWeapon'):item.slot;
  }
  function cardCompareMarkup(item) {
    const targetSlot=resolveRoleSlotForItem(item);
    const equippedId=targetSlot?data.equipped?.[targetSlot]:'';
    const currentTemplateId=item?.templateId||item?.id;
    if (!equippedId||equippedId===currentTemplateId) return '';
    const equippedItem=resolvedEquippedItem(targetSlot,equippedId);
    if (!equippedItem) return '';
    const slotLabel=ROLE_SLOT_DEFS.find(([k])=>k===targetSlot)?.[1]||targetSlot;
    const scoreDelta=Math.round((scoreItem(item).total-scoreItem(equippedItem).total)*10)/10;
    const candDps=isWeaponSlot(item.slot)?itemTheoreticalDps(item):null;
    const eqDps=isWeaponSlot(equippedItem.slot)?itemTheoreticalDps(equippedItem):null;
    const dpsDelta=candDps&&eqDps?Math.round((candDps.dps-eqDps.dps)*10)/10:null;
    const diffs=[];
    NATIVE_ATTRS.forEach(a=>{
      const d=Math.round((num(item.nativeStats?.[a])-num(equippedItem.nativeStats?.[a]))*100)/100;
      if (d) diffs.push({label:a,delta:d,suffix:'',good:d>0});
      const dp=Math.round((num(item.nativePercents?.[a])-num(equippedItem.nativePercents?.[a]))*100)/100;
      if (dp) diffs.push({label:`${a}%`,delta:dp,suffix:'%',good:dp>0});
    });
    ATTRS.forEach(a=>{
      const d=Math.round((num(item.stats?.[a])-num(equippedItem.stats?.[a]))*100)/100;
      if (d) diffs.push({label:a,delta:d,suffix:'',good:d>0});
      const dp=Math.round((num(item.statPercents?.[a])-num(equippedItem.statPercents?.[a]))*100)/100;
      if (dp) diffs.push({label:`${a}%`,delta:dp,suffix:'%',good:dp>0});
    });
    COMBAT_MOD_ATTRS.forEach(a=>{
      const d=Math.round((num(item.combatStats?.[a])-num(equippedItem.combatStats?.[a]))*100)/100;
      if (d) diffs.push({label:COMBAT_MOD_SHORT[a]||a,delta:d,suffix:'%',good:d>0});
    });
    if (isWeaponSlot(item.slot)&&item.combatProfile&&equippedItem.combatProfile) {
      const dInt=Math.round((num(item.combatProfile.interval,1.5)-num(equippedItem.combatProfile.interval,1.5))*100)/100;
      if (dInt) diffs.push({label:'攻速',delta:dInt,suffix:'s',good:dInt<0});
      const dRng=Math.round((num(item.combatProfile.range,1)-num(equippedItem.combatProfile.range,1))*100)/100;
      if (dRng) diffs.push({label:'射程',delta:dRng,suffix:'格',good:dRng>0});
      const dPwr=Math.round((num(item.combatProfile.power,1)-num(equippedItem.combatProfile.power,1))*100)/100;
      if (dPwr) diffs.push({label:'系数',delta:dPwr,suffix:'x',good:dPwr>0});
    }
    const diffPills=diffs.slice(0,10).map(d=>`<span class="compare-diff-pill ${d.good?'is-up':'is-down'}">${esc(d.label)} ${d.delta>0?'+':''}${fmt(d.delta)}${d.suffix}</span>`).join('');
    return `<div class="item-compare-card"><div class="item-compare-head"><span>对比已装备·${esc(slotLabel)}：<b style="color:${COLORS[equippedItem.quality]||COLORS.白}">${esc(displayName(equippedItem))}</b></span><span class="item-compare-kpis"><em class="${scoreDelta>0?'positive':scoreDelta<0?'negative':''}">评分 ${scoreDelta>0?'+':''}${fmt(scoreDelta)}</em>${dpsDelta!==null?`<em class="${dpsDelta>0?'positive':dpsDelta<0?'negative':''}">DPS ${dpsDelta>0?'+':''}${fmt(dpsDelta)}/s</em>`:''}</span></div>${diffPills?`<div class="item-compare-diffs">${diffPills}</div>`:'<div class="item-compare-same">核心属性与当前已穿装备持平</div>'}</div>`;
  }
  function card(item) {
    const cp=item.combatProfile;
    const isWeapon=isWeaponSlot(item.slot);
    const slotLabel=item.handType?`${item.handType}武器`:SLOT_DEFS.find(s=>s[0]===item.slot)?.[1]||'装备';
    const segBadge=cp?.attackSegments&&window.MudCombatEquipment?.formatAttackSegmentsSummary?` · ${window.MudCombatEquipment.formatAttackSegmentsSummary(cp.attackSegments)}`:'';
    const weaponSummary=isWeapon&&cp?`<div class="weapon-summary"><span>${esc(slotLabel)}</span><small>${fmt(cp.interval??1.5)}s · 距${fmt(cp.range??1)}${esc(segBadge)}</small></div>`:`<span>${esc(slotLabel)}</span>`;
    const weaponCombatTags = isWeapon && cp ? (() => {
      const tags = [];
      const pwr = cp.power === undefined || cp.power === null || cp.power === '' ? 1 : num(cp.power);
      const extR = cp.externalRatio === undefined || cp.externalRatio === null || cp.externalRatio === '' ? 100 : num(cp.externalRatio);
      const intR = cp.internalRatio === undefined || cp.internalRatio === null || cp.internalRatio === '' ? 0 : num(cp.internalRatio);
      const extP = num(cp.externalPower);
      const intP = num(cp.internalPower);
      tags.push(`系数 ${fmt(pwr)}x`);
      tags.push(`外${fmt(extR)}%/内${fmt(intR)}%`);
      if (extP) tags.push(`额外外攻 ${extP>0?'+':''}${fmt(extP)}`);
      if (intP) tags.push(`额外内攻 ${intP>0?'+':''}${fmt(intP)}`);
      if (num(cp.breakLayers)) tags.push(`破阵 ${fmt(cp.breakLayers)}`);
      if (cp.area && cp.area !== 'single') tags.push(`${AREA_LABELS[cp.area]||cp.area}×${num(cp.targetCount)||1}`);
      if (cp.canCrit === false) tags.push('不可会心');
      if (cp.canParry === false) tags.push('不可招架');
      return `<div class="item-weapon-profile-box">${tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;
    })() : '';
    const {set,parts,count}=setStatus(item);
    const setBlock=set?.name?`<div class="item-set"><div class="item-set-title">${esc(set.name)}${parts.length?`（${count}/${parts.length}）`:''}</div>${parts.length?`<div class="item-set-parts">${parts.map(part=>`<div class="item-set-part ${part.active?'active':''}">${esc(part.name)}</div>`).join('')}</div>`:''}${set.tiers.length?`<div class="item-set-rewards-title">套装奖励</div><div class="item-set-rewards">${set.tiers.map(tier=>`<div class="item-set-reward ${count>=num(tier.count)?'active':''}">(${num(tier.count)}) ${esc(tier.text)}</div>`).join('')}</div>`:''}</div>`:'';
    const score=scoreItem(item); const setScore=activeSetScore(item);
    const dpsInfo=isWeapon?itemTheoreticalDps(item):null;
    const cardIcon=iconUrl(item);
    const cardIconMarkup=cardIcon?`<div class="item-card-icon" style="background-image:url('${esc(cardIcon)}')" role="img" aria-label="${esc(displayName(item))}图标"></div>`:'';
    const adjustmentMarkup = score.adjustment || item.scoreAdjustment ? `<small>修正 ${score.adjustment>=0?'+':''}${fmt(score.adjustment)}</small>` : '';
    const dpsCardMarkup = dpsInfo ? `<div class="item-card-dps-pill" title="LV${dpsInfo.baselineLevel}基准角色·单体·不含会心${dpsInfo.isApproximate?'（按必出词条中值估算）':''}"><span>理论普攻DPS</span><b>${dpsInfo.isApproximate?'≈':''}${fmt(dpsInfo.dps)}/s</b><small>LV${dpsInfo.baselineLevel}基准·不含会心</small></div>` : '';
    return `<div class="item-card ${cardIcon?'has-icon':''}" style="--quality:${COLORS[item.quality]||COLORS.白}"><div class="item-card-head"><div class="item-card-intro">${cardIconMarkup}<div class="item-card-primary"><h2>${esc(displayName(item))}</h2><div class="item-meta"><div>${esc(bindLabel(item.bind))}</div><div class="item-level-require">需要${num(item.levelReq)}级</div><div>耐久度：${num(item.durability||item.maxDurability)}/${num(item.maxDurability)}</div></div></div></div>${weaponSummary}</div><p>${esc(item.desc||'暂无描述')}</p><hr>${itemAttributeMarkup(item)}${weaponCombatTags}${item.specialEffects?.length?`<div class="item-special-group"><div class="item-special-stat-title">特殊效果</div>${item.specialEffects.map(effect=>`<div class="item-special-stat">◆${esc(effect.text||'未命名效果')}</div>`).join('')}</div>`:''}${setBlock}${cardCompareMarkup(item)}<div class="item-score"><div class="item-score-main"><span>装备评分</span><b>${fmt(score.total+setScore)}</b>${adjustmentMarkup}</div>${dpsCardMarkup}${currencyMarkup(item)}</div><div class="item-actions"><button data-item-action="equip">装备</button><button data-item-action="duplicate" title="复制为新装备模板">复制</button></div></div>`;
  }
  function ratingBaselineMarkup() { const base=DEFAULT_RATING_BASELINE; return `<details class="rating-baseline"><summary>评分基准角色（固定尺子）</summary><p>所有装备的自动评分都放在同一套虚拟角色上计算，不受当前模拟角色影响。</p><div class="baseline-grid"><span>等级 LV ${base.level}</span><span>力道 ${base.force}</span><span>气劲 ${base.qi}</span><span>根骨 ${base.bone}</span><span>身法 ${base.dex}</span></div></details>`; }
  const ROLE_LEFT_SLOTS = [['head','头部'],['chest','衣服'],['inner','内甲'],['waist','腰部'],['legs','裤子'],['feet','鞋子']];
  const ROLE_RIGHT_SLOTS = [['wrists','护腕'],['necklace','项链'],['bracelet','手镯'],['ring1','戒指1'],['ring2','戒指2']];
  const ROLE_WEAPON_SLOTS = [['mainWeapon','主武器'],['offWeapon','副武器']];
  const ROLE_SLOT_MONOGRAM = {mainWeapon:'主',offWeapon:'副',head:'头',chest:'衣',inner:'甲',wrists:'腕',waist:'腰',legs:'裤',feet:'鞋',bracelet:'镯',necklace:'链',ring1:'戒',ring2:'戒'};
  function characterSlotMarkup(slot,name,{isWeapon=false,blockedByTwoHand=false}={}) {
    const equippedId=data.equipped?.[slot];
    const template=equippedId?data.items.find(x=>x.id===equippedId)||null:null;
    const item=resolvedEquippedItem(slot,equippedId);
    const isRandomEquipped=Boolean(template&&isRandomEquipment(template));
    const icon=item?iconUrl(item):'';
    const qualityColor=COLORS[item?.quality]||COLORS.白;
    const itemLabel=item?displayName(item):(blockedByTwoHand?'双手占用':'空槽');
    const mono=ROLE_SLOT_MONOGRAM[slot]||name.slice(0,1);
    const thumb=icon
      ? `<span class="character-slot-icon" style="background-image:url('${esc(icon)}')" role="img" aria-label="${esc(itemLabel)}图标"></span>`
      : `<span class="character-slot-mono">${esc(mono)}</span>`;
    const subMeta=item&&isWeapon&&item.combatProfile?`<small class="character-slot-sub">${fmt(item.combatProfile.interval??1.5)}s·距${fmt(item.combatProfile.range??1)}</small>`:'';
    const content=item
      ? `<span class="character-slot-item">${thumb}<span class="character-slot-text"><span class="character-slot-label">${esc(name)}</span><b class="character-slot-name" style="color:${qualityColor}">${esc(itemLabel)}</b>${subMeta}</span></span>`
      : `<span class="character-slot-item">${thumb}<span class="character-slot-text"><span class="character-slot-label">${esc(name)}</span><b class="character-slot-name">${esc(itemLabel)}</b></span></span>`;
    const actions=item
      ? `<span class="character-slot-actions">${isRandomEquipped?`<span class="character-slot-reroll" role="button" tabindex="0" data-item-action="reroll-equipped" data-slot="${slot}" aria-label="重随${esc(itemLabel)}词条" title="重随该槽随机词条">🎲</span>`:''}<span class="character-slot-swap" role="button" tabindex="0" data-item-action="pick-slot" data-slot="${slot}" aria-label="更换${esc(name)}" title="更换装备">换</span><span class="character-slot-remove" role="button" tabindex="0" data-item-action="unequip" data-slot="${slot}" aria-label="卸下${esc(itemLabel)}" title="卸下">×</span></span>`
      : '';
    return `<button class="character-slot slot-${slot} ${isWeapon?'is-weapon':''} ${item?'is-filled':'is-empty'} ${blockedByTwoHand?'is-locked':''} ${icon?'has-icon':'no-icon'}" data-slot="${slot}"${item?` style="--slot-q:${qualityColor}"`:''} title="${esc(name)}${item?`：${esc(itemLabel)}（点击查看，点「换」换装）`:(blockedByTwoHand?'（当前主武器为双手武器）':'（点击打开装备选择器）')}"><span class="character-slot-content">${content}</span>${actions}</button>`;
  }
  function roleActiveSetsSummary() {
    const equippedList=equippedItemsList();
    const counts=new Map();
    equippedList.forEach(item=>{if(item.setId)counts.set(item.setId,(counts.get(item.setId)||0)+1);});
    const active=[];
    counts.forEach((count,id)=>{
      const set=data.sets.find(s=>s.id===id);
      if(!set)return;
      const unlocked=(set.tiers||[]).filter(t=>count>=num(t.count)).length;
      if(unlocked>0||count>=2) active.push({name:set.name,count,total:set.itemIds?.length||count,unlocked});
    });
    return active;
  }
  function rolePanel(stats) {
    const equippedCount=equippedItemsList().length;
    const mainItem=resolvedEquippedItem('mainWeapon',data.equipped?.mainWeapon);
    const offBlocked=Boolean(mainItem&&(mainItem.handType==='双手'||mainItem.equipType==='双手'));
    const leftSlots=ROLE_LEFT_SLOTS.map(([slot,name])=>characterSlotMarkup(slot,name)).join('');
    const rightSlots=ROLE_RIGHT_SLOTS.map(([slot,name])=>characterSlotMarkup(slot,name)).join('');
    const weaponSlots=ROLE_WEAPON_SLOTS.map(([slot,name])=>characterSlotMarkup(slot,name,{isWeapon:true,blockedByTwoHand:slot==='offWeapon'&&offBlocked})).join('');
    const activeSets=roleActiveSetsSummary();
    const setTile=activeSets.length
      ? `<div class="role-set-tile is-active" title="${esc(activeSets.map(s=>`${s.name} ${s.count}/${s.total}`).join(' · '))}"><span class="role-set-mono">套</span><span class="role-set-text"><small>激活套装</small><b>${esc(activeSets[0].name)} ${activeSets[0].count}/${activeSets[0].total}${activeSets.length>1?` +${activeSets.length-1}`:''}</b></span></div>`
      : `<div class="role-set-tile"><span class="role-set-mono">套</span><span class="role-set-text"><small>套装效果</small><b>未激活</b></span></div>`;
    const nativeRows=NATIVE_ATTRS.map(a=>{
      const d=stats.nativeAdd?.[a]||0;
      return `<div class="stat-row is-native"><span>${a}</span><span>${fmt(stats.nativeBase?.[a]||0)}</span><span class="${d>0?'positive':d<0?'negative':''}">${d>=0?'+':''}${fmt(d)}</span><b>${fmt(stats.nativeFinal?.[a]||0)}</b></div>`;
    }).join('');
    const activeMods=COMBAT_MOD_ATTRS.filter(a=>num(stats.combatPctTotals?.[a])!==0);
    const modBlock=activeMods.length?`<div class="stat-head is-mod-head"><span>战斗机制修正</span><span>裸装</span><span>装备/套装</span><span>生效</span></div><div class="combat-mod-role-group">${activeMods.map(a=>{
      const v=num(stats.combatPctTotals?.[a]);
      const capped=a==='受到伤害减免'&&stats.damageReductionCapped;
      const effVal=capped?DAMAGE_REDUCTION_MAX_PCT:v;
      return `<div class="stat-row is-mod"><span>${esc(a)}</span><span>0%</span><span class="${v>=0?'positive':'negative'}">${v>=0?'+':''}${fmt(v)}%</span><b>${effVal>=0?'+':''}${fmt(effVal)}%${capped?' (上限)':''}</b></div>`;
    }).join('')}</div>`:'';
    const liveDps=roleBasicDps(stats);
    const dpsBanner=liveDps?`<div class="role-dps-card" title="对同级同四维白板标靶的单体非会心普攻秒伤"><div class="role-dps-main"><span>当前普攻 DPS</span><b>${fmt(liveDps.dps)}/s</b>${liveDps.deltaPct!==0?`<em class="${liveDps.deltaPct>0?'positive':'negative'}">${liveDps.deltaPct>0?'+':''}${fmt(liveDps.deltaPct)}%</em>`:''}</div><div class="role-dps-sub">${esc(liveDps.sourceLabel)}：${esc(liveDps.weaponName)} · ${fmt(liveDps.interval)}s · ${fmt(liveDps.expectedSegments)}段 · 对同级白板</div></div>`:'';
    const kpiStrip=`<div class="role-kpi-strip"><div class="score-total role-kpi-score">当前装备评分 <b>${fmt(equippedScore())}</b></div>${dpsBanner}</div>`;
    return `<div class="slot-overview character-equipment-panel">${kpiStrip}<div class="slot-overview-head"><h3>13 槽装备总览 <em class="role-slot-count">${equippedCount}/13</em></h3><div class="slot-overview-actions"><button type="button" class="role-sync-combat-btn" data-item-action="sync-to-combat-self" title="将当前 13 槽穿搭同步到战斗模拟「自己」（保留其等级与四维），并切换到战斗模拟页">⚔ 同步战斗·自己</button>${equippedCount?`<button type="button" class="role-clear-btn" data-item-action="unequip-all" title="卸下全部已穿装备">全卸</button>`:''}</div></div><div class="character-stage" aria-label="模拟角色装备槽位"><div class="role-paperdoll-body"><div class="role-slot-col is-left">${leftSlots}</div><div class="role-avatar-lane"><div class="character-avatar" aria-hidden="true"></div></div><div class="role-slot-col is-right">${rightSlots}${setTile}</div></div><div class="role-weapon-row">${weaponSlots}</div></div></div><div class="stats-panel">${characterEditor()}<div class="stat-head"><span>四维属性</span><span>基础</span><span>装备/套装</span><span>最终</span></div><div class="native-stat-group">${nativeRows}</div><div class="stat-head"><span>衍生属性</span><span>基础</span><span>装备/套装</span><span>最终</span></div><div class="derived-stat-group">${ATTRS.map(a=>`<div class="stat-row"><span>${a}</span><span>${fmt(stats.base[a])}</span><span class="${(stats.add[a]||0)>=0?'positive':'negative'}">${(stats.add[a]||0)>=0?'+':''}${fmt(stats.add[a]||0)}</span><b>${fmt(stats.final[a])}</b></div>`).join('')}</div>${modBlock}${ratingBaselineMarkup()}</div>`;
  }
  function characterEditor(){const c={...DEFAULT_CHARACTER,...(data.character||{})};return `<div class="role-stats-head"><h3>角色属性</h3><label class="manual-toggle"><input data-char="manual" type="checkbox" ${c.manual?'checked':''}><span>手动基础值模式</span></label></div><div class="character-grid"><label>等级<input data-char="level" type="number" value="${num(c.level)}"></label><label>力道<input data-char="force" type="number" value="${num(c.force)}"></label><label>气劲<input data-char="qi" type="number" value="${num(c.qi)}"></label><label>根骨<input data-char="bone" type="number" value="${num(c.bone)}"></label><label>身法<input data-char="dex" type="number" value="${num(c.dex)}"></label></div>${c.manual?`<div class="role-manual-grid">${ATTRS.map(a=>`<label>${a}<input data-char-base="${a}" type="number" value="${num(c.base?.[a])}"></label>`).join('')}</div>`:''}`;}
  function middlePreviewMarkup(item, displayItem) {
    return displayItem
      ? `<div class="middle-preview-head"><h2>物品预览</h2><div class="preview-head-actions">${isRandomEquipment(item)?'<button data-item-action="regenerate">重新生成</button>':''}<button data-item-action="duplicate">复制装备</button><button data-item-action="edit">编辑装备</button><button data-item-action="template">查看模板</button></div></div>${card(displayItem)}`
      : '<div class="item-empty">选择左侧装备查看物品卡片</div>';
  }
  function selectItemPreview(itemId,{force=true,menuPoint=null}={}) {
    const hadOpenFilter=Boolean(openFilterKey);
    openFilterKey=''; selectedId=itemId; viewMode='preview';
    const item=active();
    if (isRandomEquipment(item)) previewItem(item,force);
    const middle=root.querySelector?.('.item-middle-panel');
    const workspace=root.querySelector?.('.item-workspace');
    if (!hadOpenFilter && !setManagerOpen && !iconLibraryOpen && !iconChoiceOpen && !batchEditOpen && middle && workspace) {
      workspace.classList.remove('is-editing');
      root.querySelectorAll('.item-row.active').forEach(el=>el.classList.remove('active'));
      const escapedId=typeof CSS!=='undefined'&&CSS.escape?CSS.escape(String(itemId)):String(itemId).replace(/"/g,'\\"');
      root.querySelector(`.item-row[data-item-id="${escapedId}"]`)?.classList.add('active');
      const displayItem=currentDisplayItem(item);
      middle.innerHTML=middlePreviewMarkup(item,displayItem);
      middle.scrollTop=0;
      middle.querySelectorAll('[data-item-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.itemAction,b)));
      const menu=root.querySelector('#item-context-menu');
      if (menu) {
        menu.hidden=true;
        menu.innerHTML=`<button data-item-action="edit">编辑装备</button><button data-item-action="duplicate">复制装备</button><button data-item-action="preview">查看预览</button><button data-item-action="template">查看模板</button>${isRandomEquipment(item)?'<button data-item-action="regenerate">重新生成实例</button>':''}`;
        menu.querySelectorAll('[data-item-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.itemAction,b)));
      }
      if (menuPoint) requestAnimationFrame(()=>showItemMenu(menuPoint.x,menuPoint.y));
      return;
    }
    render({resetMiddle:true});
    if (menuPoint) requestAnimationFrame(()=>showItemMenu(menuPoint.x,menuPoint.y));
  }
  function bindItemRowInteractions() {
    if (itemRowEventsBound) return;
    itemRowEventsBound=true;
    // The data-only test harness uses a minimal root stub without DOM event
    // methods; normal browser roots always support delegation.
    if (typeof root.addEventListener!=='function') return;
    const rowFromEvent=event=>{
      const row=event.target?.closest?.('.item-row[data-item-id]');
      return row&&root.contains(row)?row:null;
    };
    root.addEventListener('click',event=>{
      const row=rowFromEvent(event);
      if (!row) return;
      clearTimeout(itemClickTimer);
      itemClickTimer=setTimeout(()=>selectItemPreview(row.dataset.itemId),120);
    });
    root.addEventListener('dblclick',event=>{
      const row=rowFromEvent(event);
      if (!row) return;
      clearTimeout(itemClickTimer);
      openFilterKey='';
      selectedId=row.dataset.itemId;
      viewMode='edit';
      render({resetMiddle:true});
    });
    root.addEventListener('contextmenu',event=>{
      const row=rowFromEvent(event);
      if (!row) return;
      event.preventDefault();
      clearTimeout(itemClickTimer);
      selectItemPreview(row.dataset.itemId,{menuPoint:{x:event.clientX,y:event.clientY}});
    });
    root.addEventListener('dragstart',event=>{
      const row=rowFromEvent(event);
      if (!row) return;
      draggedItemId=row.dataset.itemId;
      row.classList.add('dragging');
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed='move';
        event.dataTransfer.setData('text/plain',draggedItemId);
      }
    });
    root.addEventListener('dragend',event=>{
      if (!draggedItemId&&!event.target?.closest?.('.item-row[data-item-id]')) return;
      draggedItemId='';
      root.querySelectorAll('.item-row').forEach(row=>row.classList.remove('dragging','drag-over'));
    });
    root.addEventListener('dragover',event=>{
      const row=rowFromEvent(event);
      if (!row||!draggedItemId||draggedItemId===row.dataset.itemId) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect='move';
      root.querySelectorAll('.item-row.drag-over').forEach(other=>{if(other!==row)other.classList.remove('drag-over');});
      row.classList.add('drag-over');
    });
    root.addEventListener('dragleave',event=>{
      const row=rowFromEvent(event);
      if (row&&!row.contains(event.relatedTarget)) row.classList.remove('drag-over');
    });
    root.addEventListener('drop',event=>{
      const row=rowFromEvent(event);
      if (!row||!draggedItemId) return;
      event.preventDefault();
      event.stopPropagation();
      const from=data.items.findIndex(item=>item.id===draggedItemId);
      const to=data.items.findIndex(item=>item.id===row.dataset.itemId);
      if (from<0||to<0||from===to) return;
      const [moved]=data.items.splice(from,1);
      data.items.splice(to,0,moved);
      draggedItemId='';
      save();
      render();
    });
  }
  function bind(){
    bindItemRowInteractions();
    if (!filterDismissBound) {
      const dismissFilters=()=>{
        const key=openFilterKey;
        openFilterKey='';
        root.querySelectorAll('.item-filter-menu').forEach(menu=>{menu.hidden=true;});
        root.querySelectorAll('[data-filter-toggle]').forEach(button=>button.setAttribute('aria-expanded','false'));
        return key;
      };
      document.addEventListener('pointerdown',event=>{
        if (openFilterKey&&!event.target.closest?.('.item-filter-dropdown')) dismissFilters();
      },true);
      document.addEventListener('keydown',event=>{
        if (event.key==='Escape'&&openFilterKey) {
          const key=dismissFilters();
          root.querySelector(`#item-filter-${key}`)?.focus({preventScroll:true});
          event.preventDefault();
        }
      });
      filterDismissBound=true;
    }
    root.querySelector('#item-filter-text')?.addEventListener('input',event=>{
      const value=event.target.value;
      const selStart=event.target.selectionStart, selEnd=event.target.selectionEnd;
      filters.text=value;
      clearTimeout(filterSearchTimer);
      filterSearchTimer=setTimeout(()=>{
        render({resetLibrary:true,filterFocus:'text',selection:[selStart,selEnd]});
      },120);
    });
    root.querySelectorAll('[data-filter-toggle]').forEach(button=>button.addEventListener('click',()=>render({filterOpen:openFilterKey===button.dataset.filterToggle?'':button.dataset.filterToggle,filterFocus:button.dataset.filterToggle})));
    root.querySelectorAll('[data-filter-option]').forEach(input=>input.addEventListener('change',event=>{
      const key=event.target.dataset.filterOption;
      const selected=filterValues(key).filter(value=>value!==event.target.value);
      if(event.target.checked)selected.push(event.target.value);
      filters[key]=selected;
      render({resetLibrary:true,filterOpen:key,filterOptionId:event.target.id});
    }));
    root.querySelectorAll('[data-filter-clear]').forEach(button=>button.addEventListener('click',()=>{
      const key=button.dataset.filterClear;
      if (key==='all') { filters={text:'',quality:[],slot:[],level:[],weaponCategory:[]}; quickHandType=''; quickSetId=''; iconStatusFilter='all'; auditFilter='all'; openFilterKey=''; }
      else if (key==='text') filters.text='';
      else if (key==='handType') quickHandType='';
      else if (key==='setId') quickSetId='';
      else if (key==='iconStatus') iconStatusFilter='all';
      else if (key==='audit') auditFilter='all';
      else filters[key]=filterValues(key).filter(value=>value!==button.dataset.filterValue);
      render({resetLibrary:true,filterOpen:key==='all'?'':openFilterKey});
    }));
    root.querySelectorAll('[data-quick-weapon]').forEach(button=>button.addEventListener('click',()=>{
      const cat=button.dataset.quickWeapon;
      if (cat==='all') {
        filters.slot=filterValues('slot').filter(v=>v!=='weapon');
        filters.weaponCategory=[];
      } else {
        filters.slot=['weapon'];
        filters.weaponCategory=[cat];
      }
      render({resetLibrary:true});
    }));
    root.querySelector('#item-sort-by')?.addEventListener('change',event=>{
      sortBy=event.target.value;
      if (sortBy==='name') sortDir='asc';
      else if (sortBy!=='default') sortDir='desc';
      render({resetLibrary:true});
    });
    root.querySelector('#item-quick-hand')?.addEventListener('change',event=>{
      quickHandType=event.target.value;
      render({resetLibrary:true});
    });
    root.querySelector('#item-quick-set')?.addEventListener('change',event=>{
      quickSetId=event.target.value;
      render({resetLibrary:true});
    });
    root.querySelector('#item-icon-status-filter')?.addEventListener('change',event=>{
      iconStatusFilter=event.target.value||'all';
      render({resetLibrary:true});
    });
    root.querySelector('#item-audit-filter')?.addEventListener('change',event=>{
      auditFilter=event.target.value||'all';
      render({resetLibrary:true});
    });
    root.querySelector('#set-manager-member-search')?.addEventListener('input',event=>{
      const value=event.target.value;
      const selStart=event.target.selectionStart, selEnd=event.target.selectionEnd;
      setManagerQuery=value;
      setManagerShowAllUnselected=false;
      clearTimeout(setManagerSearchTimer);
      setManagerSearchTimer=setTimeout(()=>{
        render({modalFocus:'set-manager-member-search',selection:[selStart,selEnd]});
      },120);
    });
    root.querySelector('#icon-library-search')?.addEventListener('input',event=>{
      const value=event.target.value;
      const selStart=event.target.selectionStart, selEnd=event.target.selectionEnd;
      iconLibraryQuery=value;
      clearTimeout(iconLibrarySearchTimer);
      iconLibrarySearchTimer=setTimeout(()=>{
        render({modalFocus:'icon-library-search',selection:[selStart,selEnd]});
      },120);
    });
    root.querySelectorAll('[data-icon-lib-filter]').forEach(btn=>btn.addEventListener('click',()=>{
      iconLibraryFilter=btn.dataset.iconLibFilter||'all';
      render();
    }));
    root.querySelectorAll('[data-batch-enable]').forEach(input=>input.addEventListener('change',()=>{
      batchDraft=batchDraft||defaultBatchDraft();
      const k=input.dataset.batchEnable;
      batchDraft[k]=input.checked;
      if (k==='enableCloneRandomConfig'&&input.checked) batchDraft.enableCloneQualityWeights=false;
      if (k==='enableCloneQualityWeights'&&input.checked) batchDraft.enableCloneRandomConfig=false;
      render();
    }));
    root.querySelectorAll('[data-batch-value]').forEach(input=>{
      const update=()=>{
        batchDraft=batchDraft||defaultBatchDraft();
        const k=input.dataset.batchValue;
        batchDraft[k]=input.type==='number'?num(input.value):input.value;
      };
      if (input.type==='number') input.addEventListener('input',update);
      input.addEventListener('change',()=>{
        update();
        if (input.dataset.batchValue==='attackSegmentsMode') render();
      });
    });
    const libPane=root.querySelector('.item-library');
    libPane?.addEventListener('scroll',()=>{
      if (libraryRenderedCount>=lastVisibleItems.length) return;
      if (libPane.scrollTop+libPane.clientHeight>=libPane.scrollHeight-180) {
        const rowsBox=libPane.querySelector('[data-item-rows]');
        if (!rowsBox) return;
        const prev=libraryRenderedCount;
        libraryRenderedCount=Math.min(lastVisibleItems.length,prev+LIBRARY_PAGE_SIZE);
        rowsBox.querySelector('[data-item-load-more]')?.remove();
        const tmp=document.createElement('div');
        tmp.innerHTML=lastVisibleItems.slice(prev,libraryRenderedCount).map(itemRowMarkup).join('');
        while (tmp.firstElementChild) rowsBox.appendChild(tmp.firstElementChild);
        if (libraryRenderedCount<lastVisibleItems.length) {
          const more=document.createElement('div');
          more.className='item-load-more';
          more.dataset.itemLoadMore='';
          more.textContent=`已显示 ${libraryRenderedCount} / ${lastVisibleItems.length} 件 · 向下滚动加载更多`;
          rowsBox.appendChild(more);
        }
      }
    });
    root.querySelectorAll('[data-item-view]').forEach(b=>b.addEventListener('click',()=>{root.querySelectorAll('[data-item-view]').forEach(x=>x.classList.toggle('active',x===b));root.querySelector('.item-card')?.classList.toggle('view-hidden',b.dataset.itemView!=='card');root.querySelector('.slot-overview')?.classList.toggle('view-hidden',b.dataset.itemView!=='slots');}));
    root.querySelectorAll('.character-slot[data-slot]').forEach(slotButton=>slotButton.addEventListener('click',event=>{
      if(event.target.closest('[data-item-action]'))return;
      const slotKey=slotButton.dataset.slot;
      const equippedId=data.equipped?.[slotKey];
      if(!equippedId) { openItemSlotPicker(slotKey); return; }
      selectedId=equippedId;viewMode='preview';render({resetMiddle:true});
    }));
    root.querySelectorAll('[data-template-quality]').forEach(button=>button.addEventListener('click',()=>{if(button.disabled)return;templateQualitySelections.set(selectedId,button.dataset.templateQuality);render();}));
    root.querySelectorAll('[data-random-quality]').forEach(input=>input.addEventListener('change',()=>{
      const item=active(); if(!item)return;
      const config=ensureRandomConfig(item), quality=input.dataset.randomQuality;
      config.qualityWeights[quality]=input.checked?(num(config.qualityWeights[quality])||100):0;
      const weight=root.querySelector(`[data-random-quality-weight="${quality}"]`);
      if(weight)weight.value=config.qualityWeights[quality];
      invalidatePreview(item.id); save();
    }));
    // Keep numeric quality controls live while typing.  This avoids losing a value
    // when the editor is re-rendered or saved before the browser emits blur/change.
    root.querySelectorAll('[data-random-quality-weight]').forEach(input=>{
      const update=()=>{
        const item=active(); if(!item)return;
        const config=ensureRandomConfig(item), quality=input.dataset.randomQualityWeight;
        config.qualityWeights[quality]=Math.max(0,num(input.value));
        input.value=config.qualityWeights[quality];
        const checkbox=root.querySelector(`[data-random-quality="${quality}"]`);
        if(checkbox)checkbox.checked=config.qualityWeights[quality]>0;
        invalidatePreview(item.id); save();
      };
      input.addEventListener('input',update);
      input.addEventListener('change',update);
    });
    const standardValueInput=root.querySelector('[data-random-standard-value]');
    if (standardValueInput) {
      const update=event=>{
        const item=active(); if(!item)return;
        event.target.value=ensureRandomConfig(item).standardValue=Math.max(0,Math.floor(num(event.target.value)));
        invalidatePreview(item.id); save();
      };
      standardValueInput.addEventListener('input',update);
      standardValueInput.addEventListener('change',update);
    }
    const maxOptionalInput=root.querySelector('[data-random-max-optional]');
    if (maxOptionalInput) {
      const update=event=>{
        const item=active(); if(!item)return;
        event.target.value=ensureRandomConfig(item).maxOptional=Math.max(0,Math.floor(num(event.target.value)));
        invalidatePreview(item.id); save();
      };
      maxOptionalInput.addEventListener('input',update);
      maxOptionalInput.addEventListener('change',update);
    }
    root.querySelectorAll('[data-random-attr-mode]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;const [group,key]=input.dataset.randomAttrMode.split(':');const config=ensureRandomConfig(item);const previous=config.attributes[group]?.[key]||{};config.attributes[group][key]={mode:input.value,baseChance:num(previous.baseChance),min:num(previous.min),max:num(previous.max)};invalidatePreview(item.id);save();render();}));
    root.querySelectorAll('[data-random-attr-chance],[data-random-attr-min],[data-random-attr-max]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;const source=input.dataset.randomAttrChance||input.dataset.randomAttrMin||input.dataset.randomAttrMax;const [group,key]=source.split(':');const config=ensureRandomConfig(item);const rule=config.attributes[group][key]||{mode:'none',baseChance:0,min:0,max:0};if(input.dataset.randomAttrChance!==undefined)rule.baseChance=clamp(num(input.value),0,100);if(input.dataset.randomAttrMin!==undefined)rule.min=num(input.value);if(input.dataset.randomAttrMax!==undefined)rule.max=num(input.value);config.attributes[group][key]=rule;invalidatePreview(item.id);save();render();}));
    root.querySelectorAll('[data-field]').forEach(input=>input.addEventListener('change',()=>{const item=active();const field=input.dataset.field;const value=input.type==='number'?num(input.value):input.value;if(field==='setId'){data.sets.forEach(set=>{set.itemIds=set.itemIds.filter(itemId=>itemId!==item.id);});item.setId=value;const target=data.sets.find(set=>set.id===value);if(target&&!target.itemIds.includes(item.id))target.itemIds.push(item.id);}else item[field]=value;if(field==='equipmentMode'){item.equipmentMode=value==='random'?'random':'fixed';if(item.equipmentMode==='random'){ensureRandomConfig(item);}else if(data.equippedInstances){Object.keys(data.equippedInstances).forEach(slot=>{const inst=data.equippedInstances[slot];if(inst&&(inst.templateId===item.id||inst.id===item.id))delete data.equippedInstances[slot];});}}if(field==='weaponCategory'){item.weaponCategory=WEAPON_CATEGORY_OPTIONS.includes(value)?value:'';delete item.legacyWeaponCategory;if(item.combatProfile&&typeof item.combatProfile==='object')item.combatProfile.weaponType=item.weaponCategory||'custom';}if(field==='slot'&&!isWeaponSlot(value))item.weaponCategory='';if(field==='maxDurability')item.durability=item.maxDurability;if(field==='handType'){item.equipType=input.value==='双手'?'双手':'普通';}invalidatePreview(item.id);save();render();}));
    root.querySelectorAll('[data-special-attribute]').forEach(button=>button.addEventListener('click',()=>{const item=active();if(!item||isRandomEquipment(item))return;item.specialAttributes=item.specialAttributes||{};const key=button.dataset.specialAttribute;const pairKey=pairedSpecialAttributeKey(key);const isActive=Boolean(item.specialAttributes[key]||(pairKey&&item.specialAttributes[pairKey]));if(isActive){delete item.specialAttributes[key];if(pairKey)delete item.specialAttributes[pairKey];}else{item.specialAttributes[key]=true;if(pairKey)item.specialAttributes[pairKey]=true;}save();render();}));
    root.querySelectorAll('[data-special-effect-index]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;item.specialEffects=Array.isArray(item.specialEffects)?item.specialEffects:[];const idx=num(input.dataset.specialEffectIndex);if(item.specialEffects[idx])item.specialEffects[idx]={...item.specialEffects[idx],text:input.value};save();render();}));
    root.querySelectorAll('[data-value]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;const amount=Math.max(0,Math.floor(num(input.value)));const value={...(item.value&&typeof item.value==='object'?item.value:{})};if(amount>0)value.silver=amount;else delete value.silver;if(Object.keys(value).length)item.value=value;else delete item.value;save();render();}));
    root.querySelectorAll('[data-stat]').forEach(input=>input.addEventListener('change',()=>{const item=active();item.stats[input.dataset.stat]=num(input.value);save();render();}));
    root.querySelectorAll('[data-native-stat]').forEach(input=>input.addEventListener('change',()=>{const item=active();item.nativeStats=item.nativeStats||{};item.nativeStats[input.dataset.nativeStat]=num(input.value);save();render();}));
    root.querySelectorAll('[data-native-pct]').forEach(input=>input.addEventListener('change',()=>{const item=active();item.nativePercents=item.nativePercents||{};item.nativePercents[input.dataset.nativePct]=num(input.value);save();render();}));
    root.querySelectorAll('[data-stat-pct]').forEach(input=>input.addEventListener('change',()=>{const item=active();item.statPercents=item.statPercents||{};item.statPercents[input.dataset.statPct]=num(input.value);save();render();}));
    root.querySelectorAll('[data-combat-stat]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;item.combatStats=item.combatStats||{};item.combatStats[input.dataset.combatStat]=num(input.value);save();render();}));
    root.querySelector('[data-random-attr-only-enabled]')?.addEventListener('click',()=>{randomAttrOnlyEnabled=!randomAttrOnlyEnabled;render();});
    root.querySelectorAll('[data-random-attr-cat]').forEach(btn=>btn.addEventListener('click',()=>{randomAttrCategory=btn.dataset.randomAttrCat||'all';render();}));
    root.querySelector('.editor-meta-drawer')?.addEventListener('toggle',e=>{editorMetaOpen=Boolean(e.currentTarget?.open);});
    const ensureCombatProfile=item=>{item.combatProfile=item.combatProfile||{weaponType:item.weaponCategory||'custom',area:'single',range:1,interval:1.5};item.combatProfile.weaponType=item.combatProfile.weaponType||item.weaponCategory||'custom';return item.combatProfile;};
    root.querySelectorAll('[data-combat]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;const cp=ensureCombatProfile(item);cp[input.dataset.combat]=input.type==='number'?num(input.value):input.value;save();render();}));
    root.querySelectorAll('[data-combat-bool]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;const cp=ensureCombatProfile(item);cp[input.dataset.combatBool]=input.checked;save();render();}));
    root.querySelector('[data-combat-seg-mode]')?.addEventListener('change',event=>{const item=active();if(!item)return;const cp=ensureCombatProfile(item);const prev=normalizeItemAttackSegments(cp.attackSegments);const nextMode=event.target.value==='weighted'?'weighted':'fixed';cp.attackSegments={...prev,mode:nextMode,weights:nextMode==='weighted'&&prev.weights.length<2?[{count:2,weight:100},{count:3,weight:50}]:prev.weights};save();render();});
    root.querySelector('[data-combat-seg-fixed]')?.addEventListener('change',event=>{const item=active();if(!item)return;const cp=ensureCombatProfile(item);const prev=normalizeItemAttackSegments(cp.attackSegments);const fixedCount=Math.max(1,Math.min(8,Math.round(num(event.target.value,1))));cp.attackSegments={...prev,mode:'fixed',fixedCount};save();render();});
    root.querySelector('[data-combat-seg-add]')?.addEventListener('click',()=>{const item=active();if(!item)return;const cp=ensureCombatProfile(item);const prev=normalizeItemAttackSegments(cp.attackSegments);const used=new Set(prev.weights.map(w=>w.count));let nextCount=1;for(let c=1;c<=8;c++)if(!used.has(c)){nextCount=c;break;}cp.attackSegments={...prev,mode:'weighted',weights:[...prev.weights,{count:nextCount,weight:50}]};save();render();});
    root.querySelectorAll('[data-combat-seg-count]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;const cp=ensureCombatProfile(item);const prev=normalizeItemAttackSegments(cp.attackSegments);const idx=num(input.dataset.combatSegCount);if(prev.weights[idx]){prev.weights[idx].count=Math.max(1,Math.min(8,Math.round(num(input.value,1))));cp.attackSegments=normalizeItemAttackSegments({...prev,mode:'weighted'});save();render();}}));
    root.querySelectorAll('[data-combat-seg-weight]').forEach(input=>input.addEventListener('change',()=>{const item=active();if(!item)return;const cp=ensureCombatProfile(item);const prev=normalizeItemAttackSegments(cp.attackSegments);const idx=num(input.dataset.combatSegCount??input.dataset.combatSegWeight);if(prev.weights[idx]){prev.weights[idx].weight=Math.max(0,num(input.value,0));cp.attackSegments={...prev,mode:'weighted'};save();render();}}));
    root.querySelectorAll('[data-combat-seg-remove]').forEach(button=>button.addEventListener('click',()=>{const item=active();if(!item)return;const cp=ensureCombatProfile(item);const prev=normalizeItemAttackSegments(cp.attackSegments);const idx=num(button.dataset.combatSegRemove);if(prev.weights.length>1){prev.weights.splice(idx,1);cp.attackSegments={...prev,mode:'weighted'};save();render();}}));
    root.querySelectorAll('[data-set-manager-id]').forEach(button=>button.addEventListener('click',()=>{setManagerEditingId=button.dataset.setManagerId;render();}));
    root.querySelector('[data-set-manager-field="name"]')?.addEventListener('change',event=>{const set=currentManagedSet();if(set){set.name=event.target.value.trim()||'未命名套装';save();render();}});
    root.querySelectorAll('[data-set-member]').forEach(input=>input.addEventListener('change',()=>{const set=currentManagedSet();const item=data.items.find(candidate=>candidate.id===input.dataset.setMember);if(!set||!item)return;if(input.checked){data.sets.forEach(other=>{if(other.id!==set.id)other.itemIds=other.itemIds.filter(itemId=>itemId!==item.id);});item.setId=set.id;if(!set.itemIds.includes(item.id))set.itemIds.push(item.id);}else{item.setId='';set.itemIds=set.itemIds.filter(itemId=>itemId!==item.id);}save();render();}));
    root.querySelectorAll('[data-set-manager-tier-count]').forEach(input=>input.addEventListener('change',()=>{const set=currentManagedSet();if(set){set.tiers[num(input.dataset.setManagerTierCount)].count=Math.max(1,num(input.value));save();render();}}));
    root.querySelectorAll('[data-set-manager-tier-text]').forEach(input=>input.addEventListener('change',()=>{const set=currentManagedSet();if(set){set.tiers[num(input.dataset.setManagerTierText)].text=input.value;save();render();}}));
    root.querySelectorAll('[data-set-manager-tier-kind]').forEach(input=>input.addEventListener('change',()=>{const set=currentManagedSet();if(set){set.tiers[num(input.dataset.setManagerTierKind)].kind=input.value;save();render();}}));
    root.querySelectorAll('[data-set-manager-tier-adjustment]').forEach(input=>input.addEventListener('change',()=>{const set=currentManagedSet();if(set){set.tiers[num(input.dataset.setManagerTierAdjustment)].scoreAdjustment=num(input.value);save();render();}}));
    root.querySelectorAll('.set-tier-numeric').forEach(details=>details.addEventListener('toggle',()=>{const field=details.querySelector('[data-set-tier-fixed], [data-set-tier-pct]');const index=field?.dataset.setTierFixed??field?.dataset.setTierPct;if(index===undefined)return;const key=setTierKey(index);if(details.open)expandedSetTierKeys.add(key);else expandedSetTierKeys.delete(key);}));
    root.querySelectorAll('[data-set-tier-fixed]').forEach(input=>input.addEventListener('change',()=>{const set=currentManagedSet();if(set){const tier=set.tiers[num(input.dataset.setTierFixed)];tier.fixedStats=tier.fixedStats||{};tier.fixedStats[input.dataset.setTierAttr]=num(input.value);save();render();}}));
    root.querySelectorAll('[data-set-tier-pct]').forEach(input=>input.addEventListener('change',()=>{const set=currentManagedSet();if(set){const tier=set.tiers[num(input.dataset.setTierPct)];tier.percentStats=tier.percentStats||{};tier.percentStats[input.dataset.setTierAttr]=num(input.value);save();render();}}));
    root.querySelectorAll('[data-set-tier-combat]').forEach(input=>input.addEventListener('change',()=>{const set=currentManagedSet();if(set){const tier=set.tiers[num(input.dataset.setTierCombat)];tier.combatStats=tier.combatStats||{};tier.combatStats[input.dataset.setTierAttr]=num(input.value);save();render();}}));
    root.querySelectorAll('[data-char]').forEach(i=>i.addEventListener('change',()=>{data.character={...DEFAULT_CHARACTER,...data.character,[i.dataset.char]:i.type==='checkbox'?i.checked:num(i.value)};save();render();}));
    root.querySelectorAll('[data-char-base]').forEach(i=>i.addEventListener('change',()=>{data.character={...DEFAULT_CHARACTER,...data.character,base:{...(data.character?.base||{}),[i.dataset.charBase]:num(i.value)}};save();render();}));
    root.querySelectorAll('[data-item-action]').forEach(b=>b.addEventListener('click',()=>action(b.dataset.itemAction,b)));
    root.querySelectorAll('.item-editor label').forEach(label=>label.addEventListener('mousedown',event=>{if(event.target===label)event.preventDefault();}));
    root.querySelector('#item-context-menu')?.addEventListener('mouseleave', e=>{ if (!e.relatedTarget?.closest?.('#item-context-menu')) e.currentTarget.hidden=true; });
    root.querySelector('#item-icon-file')?.addEventListener('change',e=>{const file=e.target.files?.[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{cropSource=reader.result;cropTarget={type:'new',assignTo:iconUploadTarget==='item'?selectedId:'' ,originalName:file.name};openCrop();};reader.readAsDataURL(file);e.target.value='';});
    const cropCanvas=root.querySelector('#item-crop-canvas');
    if(cropCanvas&&!cropCanvas.dataset.bound){
      cropCanvas.dataset.bound='true';
      cropCanvas.addEventListener('pointerdown',event=>{
        if(!cropState)return;
        const point=cropPoint(event,cropCanvas),handle=cropHandleAt(point),rect=cropState.rect;
        const rotateGesture=event.altKey||event.button===2;
        if(rotateGesture){
          const center={x:rect.x+rect.size/2,y:rect.y+rect.size/2};
          cropState.drag={type:'rotate',center,startAngle:Math.atan2(point.y-center.y,point.x-center.x),rotation:cropState.rotation};
        } else {
          cropState.drag=handle?{type:'resize',handle,start:point,rect:{...rect}}:{type:'pan',start:point,offsetX:cropState.offsetX,offsetY:cropState.offsetY};
        }
        cropCanvas.setPointerCapture?.(event.pointerId);
        event.preventDefault();
      });
      cropCanvas.addEventListener('pointermove',event=>{
        if(!cropState?.drag)return;
        const point=cropPoint(event,cropCanvas),drag=cropState.drag;
        if(drag.type==='rotate'){
          const currentAngle=Math.atan2(point.y-drag.center.y,point.x-drag.center.x);
          let delta=(currentAngle-drag.startAngle)*180/Math.PI;
          if(delta>180)delta-=360;
          if(delta<-180)delta+=360;
          rotateCrop(drag.rotation+delta,true);
        } else if(drag.type==='pan'){
          cropState.offsetX=drag.offsetX+point.x-drag.start.x;
          cropState.offsetY=drag.offsetY+point.y-drag.start.y;
          // 平移不再强制把图片拉回白框。允许图片完全移出裁剪区域，
          // 这样镜像后的姿态也不会因为边缘钳制而突然跳动。
          drawCrop();
        } else resizeCrop(drag.handle,point);
        if(drag.type==='resize'){drawCrop();}
        event.preventDefault();
      });
      const stopCropDrag=event=>{if(cropState?.drag){cropState.drag=null;cropCanvas.releasePointerCapture?.(event.pointerId);drawCrop();}};
      cropCanvas.addEventListener('pointerup',stopCropDrag);
      cropCanvas.addEventListener('pointercancel',stopCropDrag);
      cropCanvas.addEventListener('contextmenu',event=>event.preventDefault());
      cropCanvas.addEventListener('wheel',event=>{
        if(!cropState||!cropImage)return;
        const point=cropPoint(event,cropCanvas),factor=event.deltaY<0?1.1:.9;
        zoomCrop(factor,point);drawCrop();event.preventDefault();
      },{passive:false});
      cropCanvas.addEventListener('pointermove',event=>{if(cropState&&!cropState.drag){const point=cropPoint(event,cropCanvas);cropCanvas.style.cursor=event.altKey||event.buttons===2?'crosshair':cropHandleAt(point)?'nwse-resize':insideCrop(point)?'grab':'move';}});
    }
  }
  function showItemMenu(x,y){const menu=root.querySelector('#item-context-menu');if(!menu)return;menu.hidden=false;menu.style.left=`${Math.min(x,window.innerWidth-170)}px`;menu.style.top=`${Math.min(y,window.innerHeight-90)}px`;}
  async function pasteEditorField(field,button) {
    let text='';
    try { text=await window.jiuzhouNative?.readClipboard?.() || ''; } catch (_) {}
    if (!text) {
      try { text=await navigator.clipboard?.readText?.() || ''; } catch (_) {}
    }
    const input=root.querySelector(`[data-field="${field}"]`);
    if (!input) return;
    if (!text) { button.title='剪贴板为空或暂时无法读取'; return; }
    input.value=text;
    input.dispatchEvent(new Event('change',{bubbles:true}));
    input.focus();
  }
  function action(type,button){
    const item=active();
    if(type==='new'){const x=blank();data.items.unshift(x);selectedId=x.id;viewMode='edit';save();render({resetMiddle:true});return;}
    if(type==='manage-sets'){setManagerOpen=true;setManagerEditingId=data.sets[0]?.id||'';render();return;}
    if(type==='manage-icons'){iconLibraryOpen=true;iconChoiceOpen=false;render();return;}
    if(type==='close-icon-library'){iconLibraryOpen=false;render();return;}
    if(type==='open-icon-folder'){window.jiuzhouNative?.openIconFolder?.();return;}
    if(type==='choose-icon'){iconChoiceOpen=true;render();return;}
    if(type==='close-icon-choice'){iconChoiceOpen=false;render();return;}
    if(type==='choose-library'){iconChoiceOpen=false;iconLibraryOpen=true;render();return;}
    if(type==='choose-new-icon'){startIconUpload('item');return;}
    if(type==='new-icon'){startIconUpload('library');return;}
    if(type==='use-icon'){if(item&&button.dataset.iconId){item.iconId=button.dataset.iconId;iconChoiceOpen=false;iconLibraryOpen=false;save();render();}return;}
    if(type==='recrop-icon'){const entry=iconEntry(button.dataset.iconId);if(entry){openCropForIcon(entry);}return;}
    if(type==='delete-icon'){const entry=iconEntry(button.dataset.iconId);if(entry){const users=iconUsage(entry.id);const detail=users.length?`\n\n${users.map(user=>`· ${displayName(user)}`).join('\n')}\n\n删除后这些装备将不再显示图标。`:'';if(confirm(`确认删除图标 ${entry.id}？${detail}`)){users.forEach(user=>{user.iconId='';});releaseIconObjectUrl(entry.id);data.icons=data.icons.filter(candidate=>candidate.id!==entry.id);const removedSources=pruneUnusedIconSources();window.jiuzhouNative?.deleteIcon?.(entry.id);removedSources.forEach(source=>window.jiuzhouNative?.deleteIconSource?.(source.id));save();render();}}return;}
    if(type==='close-set-manager'){setManagerOpen=false;render();return;}
    if(type==='new-set'){const set={id:setId(),name:'新套装',itemIds:[],tiers:[]};data.sets.push(set);setManagerEditingId=set.id;setManagerOpen=true;save();render();return;}
    if(type==='add-set-tier'){const set=currentManagedSet();if(set){set.tiers.push({count:2,text:'新增效果',kind:'text',fixedStats:{},percentStats:{},scoreAdjustment:0});save();render();}return;}
    if(type==='remove-set-tier'){const set=currentManagedSet();if(set){set.tiers.splice(num(button.dataset.setTierIndex),1);save();render();}return;}
    if(type==='delete-set'){const set=currentManagedSet();if(set&&confirm(`确认删除套装“${set.name}”？装备不会被删除。`)){data.items.forEach(candidate=>{if(candidate.setId===set.id)candidate.setId='';});data.sets=data.sets.filter(candidate=>candidate.id!==set.id);setManagerEditingId=data.sets[0]?.id||'';save();render();}return;}
    if(type==='edit'){viewMode='edit';root.querySelector('#item-context-menu')?.setAttribute('hidden','');render({resetMiddle:true});return;}
    if(type==='paste-name'){pasteEditorField('name',button);return;}
    if(type==='paste-desc'){pasteEditorField('desc',button);return;}
    if(type==='save'){save();viewMode='preview';render({resetMiddle:true});return;}
    if(type==='preview'){viewMode='preview';if(isRandomEquipment(item))previewItem(item);root.querySelector('#item-context-menu')?.setAttribute('hidden','');render({resetMiddle:true});return;}
    if(type==='template'){viewMode='template';root.querySelector('#item-context-menu')?.setAttribute('hidden','');render({resetMiddle:true});return;}
    if(type==='regenerate'){if(item&&isRandomEquipment(item)){previewItem(item,true);viewMode='preview';root.querySelector('#item-context-menu')?.setAttribute('hidden','');render({resetMiddle:true});}return;}
    if(type==='duplicate'){if(!item)return;const copy=JSON.parse(JSON.stringify(item));copy.id=id();copy.name=`${item.name||'未命名装备'} · 副本`;delete copy.instanceId;delete copy.templateId;delete copy.randomInstance;const srcIdx=data.items.findIndex(x=>x.id===item.id);if(srcIdx>=0)data.items.splice(srcIdx+1,0,copy);else data.items.unshift(copy);if(copy.setId){const targetSet=data.sets.find(s=>s.id===copy.setId);if(targetSet&&!targetSet.itemIds.includes(copy.id))targetSet.itemIds.push(copy.id);}selectedId=copy.id;viewMode='edit';root.querySelector('#item-context-menu')?.setAttribute('hidden','');save();render({resetMiddle:true});return;}
    if(type==='delete'){if(!item)return;if(confirm(`确认删除“${displayName(item)}”？`)){data.items=data.items.filter(x=>x.id!==item.id);data.sets.forEach(set=>{set.itemIds=set.itemIds.filter(itemId=>itemId!==item.id);});Object.keys(data.equipped||{}).forEach(k=>{if(data.equipped[k]===item.id){delete data.equipped[k];if(data.equippedInstances)delete data.equippedInstances[k];}});if(data.equippedInstances){Object.keys(data.equippedInstances).forEach(k=>{const inst=data.equippedInstances[k];if(inst&&(inst.templateId===item.id||inst.id===item.id))delete data.equippedInstances[k];});}invalidatePreview(item.id);selectedId=data.items[0]?.id||'';save();render({resetMiddle:true});}return;}
    if(type==='reroll-equipped'){const slot=button?.dataset?.slot;const eqId=slot?data.equipped?.[slot]:'';const tmpl=eqId?data.items.find(x=>x.id===eqId):null;if(tmpl&&isRandomEquipment(tmpl)){data.equippedInstances=data.equippedInstances||{};data.equippedInstances[slot]=JSON.parse(JSON.stringify(randomInstance(tmpl)));save();render();}return;}
    if(type==='resimulate-template'){sampleSimSeedBump+=1;render();return;}
    if(type==='add-special-effect'){if(!item)return;item.specialEffects=Array.isArray(item.specialEffects)?item.specialEffects:[];item.specialEffects.push({text:''});save();render();return;}
    if(type==='remove-special-effect'){if(!item)return;item.specialEffects=Array.isArray(item.specialEffects)?item.specialEffects:[];const idx=num(button?.dataset?.effectIndex);if(idx>=0&&idx<item.specialEffects.length)item.specialEffects.splice(idx,1);save();render();return;}
    if(type==='toggle-set-only-selected'){setManagerOnlySelected=!setManagerOnlySelected;render();return;}
    if(type==='show-more-set-members'){setManagerShowAllUnselected=true;render();return;}
    if(type==='open-batch-edit'){batchDraft=defaultBatchDraft();batchEditOpen=true;render();return;}
    if(type==='close-batch-edit'){batchEditOpen=false;render();return;}
    if(type==='apply-batch-edit'){applyBatchEdit();return;}
    if(type==='undo-batch-edit'){undoLastBatchEdit();return;}
    if(type==='sync-to-combat-self'){save();if(typeof window.__mudCombatApplyItemSimEquipmentToSelf==='function'){window.__mudCombatApplyItemSimEquipmentToSelf();}return;}
    if(type==='equip'){equip(item);return;}
    if(type==='pick-slot'){openItemSlotPicker(button.dataset.slot);return;}
    if(type==='toggle-sort-dir'){sortDir=sortDir==='asc'?'desc':'asc';render({resetLibrary:true});return;}
    if(type==='unequip'){delete data.equipped[button.dataset.slot];if(data.equippedInstances)delete data.equippedInstances[button.dataset.slot];save();render();return;}
    if(type==='unequip-all'){data.equipped={};data.equippedInstances={};save();render();return;}
    if(type==='crop-cancel'){root.querySelector('#item-crop-dialog')?.close();cropState=null;cropImage=null;return;}
    if(type==='crop-save'){saveCrop();return;}
    if(type==='crop-mirror-horizontal'){toggleCropMirror('horizontal');return;}
    if(type==='crop-mirror-vertical'){toggleCropMirror('vertical');return;}
    if(type==='recrop'){const entry=iconEntry(item?.iconId);if(entry){openCropForIcon(entry);}}
  }
  function equip(item){
    const isWeapon=isWeaponSlot(item.slot);
    const roleSlot=isWeapon?(item.handType==='副手'?'offWeapon':'mainWeapon'):item.slot;
    const isTwoHand=isWeapon&&(item.handType==='双手'||item.equipType==='双手');
    const conflicts=[];
    if(data.equipped[roleSlot]&&data.equipped[roleSlot]!==item.id) conflicts.push(data.items.find(x=>x.id===data.equipped[roleSlot])?.name||'已有装备');
    if(isTwoHand&&data.equipped.offWeapon&&data.equipped.offWeapon!==item.id) conflicts.push(data.items.find(x=>x.id===data.equipped.offWeapon)?.name||'副武器');
    if(conflicts.length&&!confirm(`目标槽位已有${conflicts.join('、')}，确认替换吗？`))return;
    const instance=isRandomEquipment(item)?previewItem(item):item;
    data.equippedInstances=data.equippedInstances||{};
    if(isTwoHand){delete data.equipped.offWeapon;delete data.equippedInstances.offWeapon;}
    data.equipped[roleSlot]=item.id;
    if(isRandomEquipment(item))data.equippedInstances[roleSlot]=JSON.parse(JSON.stringify(instance));else delete data.equippedInstances[roleSlot];
    save();render();
  }
  function startIconUpload(target){iconUploadTarget=target;iconChoiceOpen=false;iconLibraryOpen=false;render();requestAnimationFrame(()=>root.querySelector('#item-icon-file')?.click());}
  async function openCropForIcon(entry){
    if(!entry)return;
    cropTarget={type:'existing',iconId:entry.id};
    let source=iconSource(entry);
    if(!source&&window.jiuzhouNative?.loadIconSource){
      try {
        const loaded=await window.jiuzhouNative.loadIconSource({sourceId:entry.sourceId||'',iconId:entry.id});
        source=loaded?.dataUrl||'';
      } catch (error) {
        console.warn(`读取图标原图失败：${error.message||error}`);
      }
    }
    if(!source){cropTarget=null;return;}
    cropSource=source;
    openCrop();
  }
  function openCrop(){
    const dialog=root.querySelector('#item-crop-dialog');
    if(!dialog)return;
    cropState=null;
    dialog.showModal();
    cropImage=new Image();
    cropImage.onload=()=>{initCropState();drawCrop();};
    cropImage.onerror=()=>{cropImage=null;cropState=null;};
    cropImage.src=cropSource;
  }
  function initCropState(){
    const canvas=root.querySelector('#item-crop-canvas');
    if(!canvas||!cropImage)return;
    const width=canvas.width,height=canvas.height,margin=26;
    const baseScale=Math.min((width-margin*2)/cropImage.width,(height-margin*2)/cropImage.height);
    const size=Math.min(320,height-margin*2,width-margin*2);
    cropState={width,height,baseScale,scale:1,rotation:0,flipX:false,flipY:false,offsetX:(width-cropImage.width*baseScale)/2,offsetY:(height-cropImage.height*baseScale)/2,rect:{x:(width-size)/2,y:(height-size)/2,size},drag:null};
    const saved=cropTarget?.type==='existing'?normalizeCropTransform(iconEntry(cropTarget.iconId)?.cropTransform):null;
    if(saved){
      cropState.rotation=saved.rotation;
      cropState.flipX=saved.flipX;
      cropState.flipY=saved.flipY;
      // Legacy versions applied the mirror before the rotation in canvas
      // space. Re-express a single-axis mirror in the current rotation-then-
      // mirror pose so reopening an old icon does not change its appearance.
      if(saved.mirrorPoseVersion<3&&saved.flipX!==saved.flipY)cropState.rotation=((-(cropState.rotation||0)+180)%360+360)%360-180;
      cropState.scale=saved.scale*size/baseScale;
      cropState.offsetX=cropState.rect.x+saved.centerX*size-cropImage.width*saved.scale*size/2;
      cropState.offsetY=cropState.rect.y+saved.centerY*size-cropImage.height*saved.scale*size/2;
    }
  }
  function cropPoint(event,canvas){const rect=canvas.getBoundingClientRect();return {x:(event.clientX-rect.left)*canvas.width/rect.width,y:(event.clientY-rect.top)*canvas.height/rect.height};}
  function insideCrop(point){const r=cropState?.rect;return Boolean(r&&point.x>=r.x&&point.x<=r.x+r.size&&point.y>=r.y&&point.y<=r.y+r.size);}
  function cropHandleAt(point){const r=cropState?.rect;if(!r)return '';const radius=18;const corners={nw:[r.x,r.y],ne:[r.x+r.size,r.y],sw:[r.x,r.y+r.size],se:[r.x+r.size,r.y+r.size]};return Object.entries(corners).find(([,p])=>Math.hypot(point.x-p[0],point.y-p[1])<=radius)?.[0]||'';}
  function zoomCrop(factor,anchor){
    if(!cropState)return;
    const oldScale=cropState.baseScale*cropState.scale,newScale=Math.max(.25,Math.min(8,cropState.scale*factor)),nextScale=cropState.baseScale*newScale;
    const local=imagePointAtCanvas(anchor,oldScale),angle=cropState.rotation*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
    const localX=(local.x-cropImage.width/2)*nextScale,localY=(local.y-cropImage.height/2)*nextScale;
    const mirroredX=cropState.flipX?-localX:localX,mirroredY=cropState.flipY?-localY:localY;
    const rotatedX=cos*mirroredX-sin*mirroredY,rotatedY=sin*mirroredX+cos*mirroredY;
    cropState.scale=newScale;cropState.offsetX=anchor.x-rotatedX-cropImage.width*nextScale/2;cropState.offsetY=anchor.y-rotatedY-cropImage.height*nextScale/2;
  }
  function imagePointAtCanvas(point,scale){
    const width=cropImage.width*scale,height=cropImage.height*scale,centerX=cropState.offsetX+width/2,centerY=cropState.offsetY+height/2;
    const angle=cropState.rotation*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle),dx=point.x-centerX,dy=point.y-centerY;
    const rotatedX=cos*dx+sin*dy,rotatedY=-sin*dx+cos*dy;
    return {x:(cropState.flipX?-rotatedX:rotatedX)/scale+cropImage.width/2,y:(cropState.flipY?-rotatedY:rotatedY)/scale+cropImage.height/2};
  }
  function rotateCrop(degrees,keepDrag=false){
    if(!cropState||!cropImage)return;
    const rotation=((degrees+180)%360+360)%360-180;
    const previousRotation=cropState.rotation||0;
    const scale=cropState.baseScale*cropState.scale;
    const imageWidth=cropImage.width*scale,imageHeight=cropImage.height*scale;
    const imageCenter={x:cropState.offsetX+imageWidth/2,y:cropState.offsetY+imageHeight/2};
    const frame=cropState.rect,frameCenter={x:frame.x+frame.size/2,y:frame.y+frame.size/2};
    let delta=rotation-previousRotation;
    if(delta>180)delta-=360;
    if(delta<-180)delta+=360;
    const radians=delta*Math.PI/180,cos=Math.cos(radians),sin=Math.sin(radians),dx=imageCenter.x-frameCenter.x,dy=imageCenter.y-frameCenter.y;
    // Keep the image itself rotating around the white crop frame's center. The
    // image is still drawn around its own center, so move that center along the
    // frame-centered orbit before changing its angle.
    const nextCenter={x:frameCenter.x+cos*dx-sin*dy,y:frameCenter.y+sin*dx+cos*dy};
    cropState.offsetX=nextCenter.x-imageWidth/2;cropState.offsetY=nextCenter.y-imageHeight/2;
    cropState.rotation=rotation;if(!keepDrag)cropState.drag=null;
    drawCrop();
  }
  function toggleCropMirror(axis){
    if(!cropState||!cropImage)return;
    const scale=cropState.baseScale*cropState.scale;
    const width=cropImage.width*scale,height=cropImage.height*scale;
    const frame=cropState.rect,frameCenter={x:frame.x+frame.size/2,y:frame.y+frame.size/2};
    const imageCenter={x:cropState.offsetX+width/2,y:cropState.offsetY+height/2};
    // Mirror the complete image pose around the white crop frame. Flipping
    // only the pixels around their own center would make the next rotation
    // appear to use a different pivot and can make the preview jump.
    const nextCenter={x:axis==='horizontal'?2*frameCenter.x-imageCenter.x:imageCenter.x,y:axis==='vertical'?2*frameCenter.y-imageCenter.y:imageCenter.y};
    cropState.offsetX=nextCenter.x-width/2;cropState.offsetY=nextCenter.y-height/2;
    // A screen-space mirror reverses the handedness of the image pose. Keep
    // the saved rotation mathematically consistent with the mirrored pose so
    // the next rotate gesture still orbits around the white crop frame.
    cropState.rotation=((-(cropState.rotation||0)+180)%360+360)%360-180;
    if(axis==='horizontal')cropState.flipX=!cropState.flipX;
    if(axis==='vertical')cropState.flipY=!cropState.flipY;
    drawCrop();
  }
  function drawCropImage(ctx){
    const scale=cropState.baseScale*cropState.scale,width=cropImage.width*scale,height=cropImage.height*scale;
    ctx.save();ctx.translate(cropState.offsetX+width/2,cropState.offsetY+height/2);
    ctx.rotate(cropState.rotation*Math.PI/180);
    ctx.scale(cropState.flipX?-1:1,cropState.flipY?-1:1);
    ctx.drawImage(cropImage,-width/2,-height/2,width,height);ctx.restore();
  }
  function resizeCrop(handle,point){
    if(!cropState?.drag||!handle)return;
    const start=cropState.drag.rect,signX=handle.includes('w')?-1:1,signY=handle.includes('n')?-1:1;
    const oppositeX=signX<0?start.x+start.size:start.x,oppositeY=signY<0?start.y+start.size:start.y;
    const raw=Math.max(Math.abs(point.x-oppositeX),Math.abs(point.y-oppositeY)),maxSize=Math.min(signX<0?oppositeX:cropState.width-oppositeX,signY<0?oppositeY:cropState.height-oppositeY);
    const minSize=Math.min(120,maxSize),size=Math.max(minSize,Math.min(maxSize,raw));
    cropState.rect={x:signX<0?oppositeX-size:oppositeX,y:signY<0?oppositeY-size:oppositeY,size};
  }
  function drawCrop(){
    const canvas=root.querySelector('#item-crop-canvas'),ctx=canvas?.getContext('2d');
    if(!canvas||!ctx||!cropImage||!cropState)return;
    const r=cropState.rect;
    ctx.clearRect(0,0,cropState.width,cropState.height);ctx.fillStyle='#171717';ctx.fillRect(0,0,cropState.width,cropState.height);
    ctx.globalAlpha=.42;drawCropImage(ctx);ctx.globalAlpha=1;
    ctx.save();ctx.beginPath();ctx.rect(r.x,r.y,r.size,r.size);ctx.clip();drawCropImage(ctx);ctx.restore();
    ctx.fillStyle='rgba(0,0,0,.44)';ctx.fillRect(0,0,cropState.width,r.y);ctx.fillRect(0,r.y+r.size,cropState.width,cropState.height-r.y-r.size);ctx.fillRect(0,r.y,r.x,r.size);ctx.fillRect(r.x+r.size,r.y,cropState.width-r.x-r.size,r.size);
    ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.strokeRect(r.x+.5,r.y+.5,r.size-1,r.size-1);ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=1;for(let i=1;i<3;i++){const offset=r.size*i/3;ctx.beginPath();ctx.moveTo(r.x+offset,r.y);ctx.lineTo(r.x+offset,r.y+r.size);ctx.moveTo(r.x,r.y+offset);ctx.lineTo(r.x+r.size,r.y+offset);ctx.stroke();}
    const handleSize=18;ctx.fillStyle='#fff';[['nw',r.x,r.y],['ne',r.x+r.size,r.y],['sw',r.x,r.y+r.size],['se',r.x+r.size,r.y+r.size]].forEach(([,x,y])=>{ctx.fillRect(x-handleSize/2,y-2,handleSize,4);ctx.fillRect(x-2,y-handleSize/2,4,handleSize);});
  }
  async function saveCrop(){
    const canvas=root.querySelector('#item-crop-canvas');
    if(!canvas||!cropTarget||!cropImage||!cropState)return;
    const output=document.createElement('canvas');output.width=256;output.height=256;const outputCtx=output.getContext('2d'),r=cropState.rect,scale=cropState.baseScale*cropState.scale;
    outputCtx.clearRect(0,0,256,256);outputCtx.save();outputCtx.scale(256/r.size,256/r.size);outputCtx.translate(-r.x,-r.y);drawCropImage(outputCtx);outputCtx.restore();
    const cropTransform={rotation:cropState.rotation,scale:scale/r.size,centerX:(cropState.offsetX+cropImage.width*scale/2-r.x)/r.size,centerY:(cropState.offsetY+cropImage.height*scale/2-r.y)/r.size,flipX:cropState.flipX===true,flipY:cropState.flipY===true,mirrorPoseVersion:3};
    const dataUrl=output.toDataURL('image/png'),now=new Date().toISOString(),sourceId=ensureIconSource(cropSource,cropTarget.originalName||'');let entry=null;
    if(!sourceId)return;
    if(cropTarget.type==='existing'){entry=iconEntry(cropTarget.iconId);if(!entry)return;releaseIconObjectUrl(entry.id);entry.dataUrl=dataUrl;entry.sourceId=sourceId;delete entry.sourceDataUrl;entry.updatedAt=now;}
    else{entry={id:nextIconId(),dataUrl,sourceId,originalName:cropTarget.originalName||'',createdAt:now,updatedAt:now};data.icons.push(entry);if(cropTarget.assignTo){const item=data.items.find(candidate=>candidate.id===cropTarget.assignTo);if(item)item.iconId=entry.id;}}
    entry.cropTransform=cropTransform;
    await persistIcon(entry);save();cropTarget=null;cropSource='';cropState=null;cropImage=null;root.querySelector('#item-crop-dialog')?.close();render();
  }
  function runMigrations() {
    // Random templates need the numeric helpers to be initialized before migration.
    return [migrateIcons(),migrateSets(),removeMigratedWeaponPresets(),seedWeaponPresets(),cleanMigratedCombatFields(),migrateWeaponSlots(),migrateWeaponCategories(),migrateValueData(),migrateScoringData(),migrateRandomData()].some(Boolean);
  }
  function renderItemsIfActive() {
    if (isItemsPageActive()) {
      itemsPageDirty = false;
      render();
    } else {
      itemsPageDirty = true;
    }
  }
  window.addEventListener('mud:planning-loaded',()=>{const latest=window.__mudItemStore?.get?.();if(!latest)return;clearIconObjectUrlCache();invalidateItemMetricsCache();data=latest;selectedId=data.activeItemId||data.items[0]?.id||'';const migrated=runMigrations();if(migrated)save();data.icons.forEach(entry=>{persistIcon(entry);});renderItemsIfActive();});
  window.__mudOnItemsPageActivated = () => {
    if (itemsPageDirty || !root.firstElementChild) {
      itemsPageDirty = false;
      render();
    }
  };
  const migrated = runMigrations();
  if (migrated) window.__mudItemStore?.save?.(data);
  data.icons.forEach(entry => { persistIcon(entry); });
  function equipItemToSlot(item, roleSlot) {
    if (!item || !roleSlot) return;
    const isWeapon=isWeaponSlot(item.slot);
    const isTwoHand=isWeapon&&(item.handType==='双手'||item.equipType==='双手');
    const instance=isRandomEquipment(item)?previewItem(item):item;
    data.equipped=data.equipped||{};
    data.equippedInstances=data.equippedInstances||{};
    if (roleSlot==='mainWeapon'&&isTwoHand) { delete data.equipped.offWeapon; delete data.equippedInstances.offWeapon; }
    data.equipped[roleSlot]=item.id;
    if (isRandomEquipment(item)) data.equippedInstances[roleSlot]=JSON.parse(JSON.stringify(instance));
    else delete data.equippedInstances[roleSlot];
    selectedId=item.id;
    viewMode='preview';
    save();
    render({resetMiddle:true});
  }
  function openItemSlotPicker(slotKey) {
    const Picker=window.MudEquipmentPicker;
    const Equipment=window.MudCombatEquipment;
    if (!Picker) return;
    const currentId=data.equipped?.[slotKey]||'';
    const currentItem=resolvedEquippedItem(slotKey,currentId);
    const charLv=num(data.character?.level,1);
    if (slotKey==='offWeapon') {
      const mainItem=data.items.find(x=>x.id===data.equipped?.mainWeapon);
      if (Equipment?.isTwoHandedWeapon?.(mainItem)) return;
    }
    Picker.open({
      slotKey,
      slotLabel: ROLE_SLOT_DEFS.find(([k])=>k===slotKey)?.[1]||slotKey,
      items: data.items,
      icons: data.icons,
      sets: data.sets,
      itemStoreData: data,
      characterLevel: charLv,
      characterLabel: `模拟角色 (LV${charLv})`,
      currentItemId: currentId,
      currentItem,
      onEquip: chosen => equipItemToSlot(chosen, slotKey),
      onUnequip: () => {
        delete data.equipped[slotKey];
        if (data.equippedInstances) delete data.equippedInstances[slotKey];
        save();
        render();
      }
    });
  }
  window.__mudFlushItemEditor = () => {
    const focused = document.activeElement;
    if (focused && root.contains(focused)) {
      if (focused.matches?.('input, select, textarea')) {
        focused.dispatchEvent(new Event('change', {bubbles: true}));
      }
      if (typeof focused.blur === 'function') focused.blur();
    }
  };
  window.__mudOpenItemInEditor = itemId => {
    const target=data.items.find(x=>x.id===String(itemId||''));
    if (!target) return false;
    itemsPageDirty=false;
    selectedId=target.id;
    viewMode='edit';
    if (!filteredItems().some(x=>x.id===target.id)) {
      filters={text:'',quality:[],slot:[],level:[],weaponCategory:[]};
      quickHandType='';
      quickSetId='';
      iconStatusFilter='all';
      auditFilter='all';
    }
    render({resetMiddle:true});
    requestAnimationFrame(()=>{
      root.querySelector(`.item-row[data-item-id="${CSS.escape(target.id)}"]`)?.scrollIntoView({block:'center'});
    });
    return true;
  };
  window.addEventListener('beforeunload',clearIconObjectUrlCache);
  renderItemsIfActive();
})();
