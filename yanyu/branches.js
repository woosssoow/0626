/* Side-story workspace. Shared typography/renderers, independent lazy data. */
'use strict';
window.YANYU_BRANCH_QUESTS={};window.YANYU_BRANCH_SOURCES={};
let branchData,branchQuestMap,branchMapNames,branchFlowAll=false;
const branchURL=(id,stage)=>'#quest/'+encodeURIComponent(id)+(stage===undefined?'':'/'+encodeURIComponent(stage));
const mapLabel=id=>branchMapNames.get(id)||id;
const mapLinks=ids=>ids.length?ids.map(id=>esc(mapLabel(id))).join(' / '):'待确认';
async function initBranches(){
  await loadScript('data/branches/index.js');branchData=window.YANYU_BRANCH_DATA;
  branchQuestMap=new Map(branchData.quests.map(q=>[q.id,q]));branchMapNames=new Map(branchData.maps.map(m=>[m.id,m.name]));
  await loadScript('catalog.js');
}
async function loadBranchQuest(id){
  const q=branchQuestMap.get(id);if(!q)throw new Error('未收录该支线');
  await loadScript('data/branches/quests/'+q.key+'.js');
  const result=window.YANYU_BRANCH_QUESTS[id];Object.assign(window.YANYU_SOURCES,result.raw);return result;
}
window.branchLoadSource=async source=>{
  const stage=branchData.stageIndex[source];
  if(stage){const q=await loadBranchQuest(stage[0]);return {raw:q.raw[source],source,sections:q.stages.find(s=>s.source===source).sections};}
  const key=branchData.sourceIndex[source];if(!key)throw new Error('该来源尚未恢复：'+source);
  await loadScript('data/branches/sources/'+key+'.js');const result=window.YANYU_BRANCH_SOURCES[key];window.YANYU_SOURCES[source]=result.raw;return result;
};
window.branchLink=(id,stage)=>{
  const q=branchQuestMap?.get(id);
  if(!q)return `<span>${esc(id||'当前支线')} / ${esc(stage)} · 对应案卷未找到</span>`;
  const file='src/app/story/branch/'+id+'_'+stage+'.lua';
  const exists=!!branchData.stageIndex[file]||stage==='raw';
  return `<a href="${branchURL(id,exists?stage:q.start)}">${esc(q.title)} · 阶段 ${esc(stage)}${exists?'':'（该阶段未找到，查看案卷）'} ↗</a>`;
};
function branchKinds(){return ['全部',...new Set(branchData.quests.map(q=>q.kind))];}
function branchNav(mapId,quest,stage){
  if(!quest){catalogNav();return;}
  $('#directory-label').textContent='支线阶段 · 原始编号';$('#directory-count').textContent=quest.stepCount;
  $('#directory').innerHTML=`<a class="branch-back" href="${catalogURL()}">← 返回查找结果</a><div class="side-label"><b>${esc(quest.title)}</b></div><div class="step-nav">${quest.stages.map(s=>`<a href="${branchURL(quest.id,s.id)}" ${stage===s.id?'class="active" aria-current="step"':''}><span>${esc(s.id)}</span>${esc(clean(s.title).slice(0,26))}</a>`).join('')}</div>`;
}
async function renderBranchOverview(){await renderCatalog();}
async function renderBranchMap(){await renderCatalog();}
function triggerHTML(q){
  return q.triggers.length?q.triggers.map(t=>`<div class="trigger-record"><b>${esc(t.kind)}</b><span class="tag">${t.confirmed?'起点地图有依据':'位置待核'}</span><p>${text(t.condition)}</p>${t.maps.length?`<p>位置：${mapLinks(t.maps)}</p>`:''}${t.parentQuest?`<p>来自支线：${window.branchLink(t.parentQuest,branchQuestMap.get(t.parentQuest)?.start)}</p>`:''}${t.parentMain?`<p>来自主线：${nextLink(t.parentMain)}</p>`:''}<small>${esc(t.source)}</small> ${sourceButton(t.source,t.path,'查看触发原文')}</div>`).join(''):'<p class="scope-note">没有恢复到明确的开启入口；不能据此认定该任务无法触发。</p>';
}
function renderBranchQuest(q,stageId){
  const s=q.stages.find(s=>s.id===stageId)||q.stages[0];window.currentBranchId=q.id;window.currentBranchStage=s.id;sourceRecords=[];clearReadingReferences();
  branchNav(null,q,s.id);
  const at=q.stages.indexOf(s),prev=q.stages[at-1],next=q.stages[at+1];
  $('#main').innerHTML=`<div class="breadcrumb"><a href="${catalogURL()}">返回查找结果</a><span>/</span>${esc(q.title)}</div><div class="reader-toolbar"><span class="eyebrow">${esc(q.kind)}</span><div class="mode-switch"><button data-mode="clean" class="${mode==='clean'?'active':''}">净读</button><button data-mode="raw" class="${mode==='raw'?'active':''}">原文</button></div></div><header class="step-hero branch-step-hero"><span class="step-number">阅读步骤 ${at+1} / ${q.stepCount}</span><h1>${esc(q.title)}</h1><h2>${text(s.title)}</h2><div class="step-meta"><span>当前地点：${s.maps.length?mapLinks(s.maps):'见任务提示与场景条件'}</span>${s.actor?`<span>${esc(s.actor)}</span>`:''}</div><div class="hint-box"><div class="hint-label">任务提示 · 游戏原文</div><p>${text(s.hint||'原脚本未填写提示')}</p></div><div class="cast">${s.npcs.map(n=>`<span>${esc(n)}</span>`).join('')}</div></header><details class="fold-section quest-facts task-reference"><summary>任务资料 <small>触发条件、地图归属与脚本来源</small></summary><div class="section-content"><dl class="quest-facts-grid"><dt>原任务名</dt><dd>${text(s.name)}</dd><dt>原始阶段</dt><dd>${esc(q.id)} / ${esc(s.id)}</dd><dt>来源脚本</dt><dd>${esc(s.source)}</dd><dt>归属状态</dt><dd>${esc(q.originStatus)}</dd><dt>触发地图</dt><dd>${mapLinks(q.originMaps)}</dd><dt>参考归档</dt><dd>${q.referenceMaps.length?mapLinks(q.referenceMaps):'未注明'}</dd><dt>涉及地图</dt><dd>${mapLinks(q.involvedMaps)}</dd></dl><details class="action-note"><summary>参考归档依据（不作为起点证明）</summary>${Object.entries(q.referenceReasons||{}).map(([m,reasons])=>`<p>${mapLinks([m])}：${esc(reasons.join("；"))}</p>`).join("")}</details>${triggerHTML(q)}${q.related.length?`<h3>图鉴中的关联任务</h3>${q.related.map(id=>`<p>${window.branchLink(id,branchQuestMap.get(id)?.start)}</p>`).join('')}`:''}</div></details>${q.journal.map(j=>`<details class="fold-section"><summary>游戏图鉴原文 · ${esc(j.name)}（含剧透）</summary><div class="section-content"><p class="journal-text">${text(j.desc)}</p>${j.special_reward?`<details class="action-note"><summary>图鉴奖励原字段</summary><pre>${esc(JSON.stringify(j.special_reward,null,2))}</pre></details>`:''}${sourceButton(j.source,j.path,'图鉴来源')}</div></details>`).join('')}${s.sections.map(renderSection).join('')}<div class="end-links"><h3>接下来，故事如何继续</h3>${s.edges.length?s.edges.map(e=>`<p>${e.main?nextLink(e.main):window.branchLink(e.quest,e.step)} <small class="transition-context">${esc(e.label||'发生条件见对应正文')}</small> ${sourceButton(e.source,e.path,'跳转依据')}</p>`).join(''):'<p>未提取到明确跳转；请结合状态检测、关联交互和原脚本阅读，下面的翻页仅表示索引顺序。</p>'}${s.ends.map(e=>`<p>■ 原脚本关闭支线：${esc(e.quest||q.id)} ${sourceButton(e.source,e.path,'结束依据')}</p>`).join('')}</div><nav class="step-pagination">${prev?`<a href="${branchURL(q.id,prev.id)}">← 目录上一项<span>${esc(prev.id)} · ${esc(clean(prev.title).slice(0,30))}</span></a>`:'<a href="${catalogURL()}">← 返回查找结果</a>'}${next?`<a href="${branchURL(q.id,next.id)}">目录下一项 →<span>${esc(next.id)} · ${esc(clean(next.title).slice(0,30))}</span></a>`:'<a href="${catalogURL()}">本案卷已读至此<span>返回查找结果 ↗</span></a>'}</nav><p class="footer-small">完整保留选项、失败与重试。阅读编号不等于必经路线，活动与服务器条件未做运行时验证。</p>`;
  renderBranchFlow(q,s);
  mountReadingReferences();
}
function renderBranchFlow(q,current){
  const pos=q.stages.indexOf(current),nodes=branchFlowAll?q.stages:q.stages.slice(Math.max(0,pos-8),pos+9),ix=new Map(nodes.map((s,i)=>[s.id,i]));
  const h=nodes.length*66+20,seen=new Set(),edges=[];
  for(const s of nodes)for(const e of s.edges){if(e.quest!==q.id||!ix.has(String(e.step)))continue;const key=s.id+'>'+e.step;if(seen.has(key))continue;seen.add(key);edges.push({from:s.id,to:String(e.step)});}
  const lines=edges.map((e,i)=>{const a=ix.get(e.from),b=ix.get(e.to),x=a>=b?12+i%3*6:269-i%3*6;return `<path d="M249 ${a*66+29} H${x} V${b*66+29} H249" stroke="#999" fill="none" marker-end="url(#branch-arrow)"><title>${esc(e.from+' → '+e.to)}</title></path>`;}).join('');
  $('#flow-panel').innerHTML=readingFlowControls()+`<div class="flow-head"><h2>支线脉络</h2><span>${q.stepCount} 阶段</span></div><p class="flow-sub">${esc(q.title)}<br>只画明确跳转；无连线不表示原文缺失。</p><button class="quiet" id="branch-flow-range">${branchFlowAll?'聚焦当前':'展开完整案卷'}</button><svg class="flow-svg" viewBox="0 0 280 ${h}" aria-label="支线明确跳转流程"><defs><marker id="branch-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6" fill="#999"/></marker></defs>${lines}${nodes.map((s,i)=>`<a href="${branchURL(q.id,s.id)}"><rect x="20" y="${i*66+11}" width="229" height="38" rx="5" fill="${s.id===current.id?'#242424':'#fff'}" stroke="#ddd"/><text x="30" y="${i*66+34}" font-size="12" fill="${s.id===current.id?'#fff':'#333'}">${esc(s.id+' · '+clean(s.title).slice(0,15))}</text></a>`).join('')}</svg><div class="flow-current-card"><b>跨地图仍属同一案卷</b><p>${mapLinks(q.involvedMaps)}</p></div><div class="download-links"><a href="${q.export}" download>↓ 完整支线 Markdown</a></div>`;
  $('#branch-flow-range').addEventListener('click',()=>{branchFlowAll=!branchFlowAll;renderBranchFlow(q,current);});
}
window.branchRoute=async token=>{
  await initBranches();if(token!==routeToken)return;
  currentId=null;$('#overview-tab').classList.remove('active');$('#reader-tab').classList.remove('active');$('#branches-tab').classList.add('active');
  $('#search').placeholder='搜索支线任务、人物、原文…';$('#search').setAttribute('aria-label','搜索支线任务与原文');
  const match=location.hash.match(/^#quest\/([^/]+)(?:\/([^/]+))?$/);
  if(match){
    const q=await loadBranchQuest(decodeURIComponent(match[1]));if(token!==routeToken)return;
    $('#search').value='';renderBranchQuest(q,match[2]?decodeURIComponent(match[2]):q.start);window.scrollTo(0,0);
  }else{
    if(location.hash.startsWith('#map/'))history.replaceState(null,'','#branches');
    readCatalogURL();await renderBranchOverview();
  }
};
