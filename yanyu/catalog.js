/* Search-first side-story catalogue. No map filters and no data mutations. */
'use strict';
let branchCatalog={query:'',kind:'全部',shown:60,scroll:0};
try{const saved=JSON.parse(storage.get('yanyu:branch-catalog','{}'));for(const k of ['query','kind'])if(typeof saved[k]==='string')branchCatalog[k]=saved[k];if(Number.isSafeInteger(saved.shown)&&saved.shown>0)branchCatalog.shown=Math.max(60,saved.shown);else if(Number.isSafeInteger(saved.page)&&saved.page>0)branchCatalog.shown=Math.max(60,saved.page*30);if(Number.isFinite(saved.scroll))branchCatalog.scroll=Math.max(0,saved.scroll);}catch{}
const catalogBatchSize=60;
let catalogObserver=null,catalogRendered=0,catalogBusy=false;
const catalogTitleCounts=new Map();for(const q of branchData.quests)catalogTitleCounts.set(q.title,(catalogTitleCounts.get(q.title)||0)+1);
let catalogVersion=0,catalogTimer,catalogRows=[],catalogCache=null,catalogRestoring=false;
function catalogURL(){const p=new URLSearchParams();if(branchCatalog.query)p.set('q',branchCatalog.query);if(branchCatalog.kind!=='全部')p.set('type',branchCatalog.kind);if(branchCatalog.shown>catalogBatchSize)p.set('shown',branchCatalog.shown);return '#branches'+(p.size?'?'+p:'');}
function saveCatalog(updateURL=false){
  storage.set('yanyu:branch-catalog',JSON.stringify(branchCatalog));
  if(updateURL&&/^#branches(?:\?|$)/.test(location.hash))history.replaceState(null,'',catalogURL());
}
function readCatalogURL(){
  if(location.hash.startsWith('#branches?')){
    const p=new URLSearchParams(location.hash.split('?')[1]);branchCatalog.query=p.get('q')||'';branchCatalog.kind=p.get('type')||'全部';branchCatalog.shown=Math.max(catalogBatchSize,Number.parseInt(p.get('shown')||'',10)||(Number.parseInt(p.get('page')||'1',10)||1)*30);
  }
  if(!branchKinds().includes(branchCatalog.kind))branchCatalog.kind='全部';
}
const catalogNormal=s=>clean(s).toLocaleLowerCase();
function catalogMatches(query,kind,records=window.YANYU_BRANCH_SEARCH||[]){
  const key=catalogNormal(query.trim()),groups=new Map();
  for(const q of branchData.quests){
    if(kind!=='全部'&&q.kind!==kind)continue;
    const title=catalogNormal(q.title),id=q.id.toLowerCase(),names=catalogNormal((q.names||[]).join('\n'));
    const rank=!key?4:title===key||id===key?0:title.startsWith(key)||id.startsWith(key)?1:title.includes(key)||id.includes(key)||names.includes(key)?2:9;
    groups.set(q.id,{q,rank,hits:new Map()});
  }
  if(key)for(const r of records){
    const group=groups.get(r.id);if(!group)continue;
    const hay=catalogNormal(r.text),at=hay.indexOf(key),source=('src/app/story/branch/'+r.id+(String(r.stage)==='raw'?'':'_'+r.stage)+'.lua').toLowerCase();
    if(at<0&&!source.includes(key))continue;
    group.rank=Math.min(group.rank,3);
    const stage=String(r.stage),old=group.hits.get(stage);
    if(!old||old.journal&&!r.journal)group.hits.set(stage,{stage,journal:!!r.journal,snippet:at<0?source:clean(r.text).slice(Math.max(0,at-20),at+100)});
  }
  return [...groups.values()].filter(g=>!key||g.rank<9).sort((a,b)=>a.rank-b.rank||a.q.title.localeCompare(b.q.title,'zh-Hans',{numeric:true})||a.q.id.localeCompare(b.q.id));
}
function catalogHighlight(s){
  const value=String(s),key=branchCatalog.query.trim(),at=value.toLocaleLowerCase().indexOf(key.toLocaleLowerCase());
  return !key||at<0?esc(value):esc(value.slice(0,at))+'<mark>'+esc(value.slice(at,at+key.length))+'</mark>'+esc(value.slice(at+key.length));
}
function catalogRow(row){
  const q=row.q,hits=[...row.hits.values()].sort((a,b)=>a.stage.localeCompare(b.stage,undefined,{numeric:true}));
  return `<article class="catalog-card" data-catalog-quest="${esc(q.id)}"><a class="catalog-card-link" href="${branchURL(q.id,hits[0]?.stage)}" title="${esc(q.title+' · '+q.id)}"><h2>${catalogHighlight(q.title)}</h2>${catalogTitleCounts.get(q.title)>1?`<small class="catalog-card-id">${esc(q.id)}</small>`:''}<div class="catalog-card-meta"><span class="catalog-card-type">${esc(q.kind)}</span><span class="catalog-card-steps"><b>${q.stepCount}</b> 步</span></div></a>${hits.length?`<button class="catalog-card-hits" data-catalog-hits="${esc(q.id)}">${hits.length} 个命中阶段 · 查看</button>`:''}</article>`;
}
function catalogLimit(rows){return Math.min(rows.length,Math.max(catalogBatchSize,branchCatalog.shown));}
function catalogMoreHTML(){
  return `<p>已展示 ${catalogRendered} / ${catalogRows.length} 个任务</p>${catalogRendered<catalogRows.length?'<button data-catalog-more>继续加载</button>':'<p>已全部展示</p>'}`;
}
function catalogResultsHTML(rows){
  const shown=catalogLimit(rows);branchCatalog.shown=Math.max(catalogBatchSize,shown);catalogRendered=shown;
  return `<div class="catalog-result-meta" role="status">${rows.length} 个任务脚本组</div>${shown?`<div class="catalog-grid">${rows.slice(0,shown).map(catalogRow).join('')}</div>`:'<p class="empty">没有找到匹配任务。可以缩短关键词、换一个人物名，或选择全部类型。</p>'}<div id="catalog-more" class="catalog-load-status" role="status">${catalogMoreHTML()}</div>`;
}
function stopCatalog(){
  catalogObserver?.disconnect();catalogObserver=null;
  if($('#catalog-hits-dialog')?.open)$('#catalog-hits-dialog').close();
}
function watchCatalogMore(){
  catalogObserver?.disconnect();catalogObserver=null;
  if(catalogRendered>=catalogRows.length||!window.IntersectionObserver)return;
  const token=routeToken,version=catalogVersion;
  catalogObserver=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)&&token===routeToken&&version===catalogVersion)loadMoreCatalog();
  },{rootMargin:'360px 0px'});
  const marker=$('#catalog-more');if(marker)catalogObserver.observe(marker);
}
function loadMoreCatalog(){
  if(catalogBusy||catalogRestoring||!window.branchActive||window.currentBranchId||!/^#branches/.test(location.hash)||catalogRendered>=catalogRows.length)return;
  const grid=$('.catalog-grid');if(!grid)return;
  const next=Math.min(catalogRows.length,catalogRendered+catalogBatchSize);
  grid.insertAdjacentHTML('beforeend',catalogRows.slice(catalogRendered,next).map(catalogRow).join(''));
  catalogRendered=next;branchCatalog.shown=Math.max(catalogBatchSize,next);saveCatalog(true);
  $('#catalog-more').innerHTML=catalogMoreHTML();watchCatalogMore();
}
function showCatalogHits(id){
  const row=catalogRows.find(r=>r.q.id===id);if(!row)return;
  $('#catalog-hits-title').textContent=row.q.title+' · 命中阶段';
  $('#catalog-hits-content').innerHTML=[...row.hits.values()].sort((a,b)=>a.stage.localeCompare(b.stage,undefined,{numeric:true})).map(h=>`<section class="catalog-hit-record"><a href="${branchURL(id,h.stage)}">阶段 ${esc(h.stage)}${h.journal?' · 图鉴':''} · 阅读全文 ↗</a><p>${catalogHighlight(h.snippet)}</p></section>`).join('');
  $('#catalog-hits-dialog').showModal();
}
function catalogNav(){
  $('#directory-label').textContent='任务类型';$('#directory-count').textContent=branchData.quests.length;
  $('#directory').innerHTML=branchKinds().map(kind=>`<button class="catalog-type ${branchCatalog.kind===kind?'active':''}" data-catalog-kind="${esc(kind)}"><span>${esc(kind)}</span><small>${kind==='全部'?branchData.quests.length:branchData.quests.filter(q=>q.kind===kind).length}</small></button>`).join('');
}
async function updateCatalogResults(restoreScroll=false){
  stopCatalog();catalogBusy=true;
  const token=++catalogVersion,routeAtStart=routeToken;
  const query=branchCatalog.query.trim(),kind=branchCatalog.kind,cacheKey=query+'\u0000'+kind;
  $('#catalog-results').setAttribute('aria-busy','true');
  if(query&&!window.YANYU_BRANCH_SEARCH)$('#catalog-results').innerHTML='<p class="empty" role="status">首次加载全文索引…</p>';
  try{if(query)await loadScript('data/branches/search.js');}
  catch(error){if(token===catalogVersion&&routeAtStart===routeToken){$('#catalog-results').innerHTML='<p class="empty">全文索引加载失败。</p><button data-catalog-retry>重新加载</button>';$('#catalog-results').setAttribute('aria-busy','false');catalogBusy=false;}return;}
  if(token!==catalogVersion||routeAtStart!==routeToken||!window.branchActive||window.currentBranchId)return;
  catalogRows=catalogCache?.key===cacheKey?catalogCache.rows:catalogMatches(query,kind);catalogCache={key:cacheKey,rows:catalogRows};
  $('#catalog-results').innerHTML=catalogResultsHTML(catalogRows);$('#catalog-results').setAttribute('aria-busy','false');catalogBusy=false;saveCatalog(true);if(!catalogRestoring)watchCatalogMore();
  if(restoreScroll)window.scrollTo(0,branchCatalog.scroll);
}
async function renderCatalog(){
  const restoreY=branchCatalog.scroll,token=routeToken;catalogRestoring=true;
  window.currentBranchId=null;sourceRecords=[];clearReadingReferences();document.body.classList.add('catalog-view');catalogNav();
  $('#search').value=branchCatalog.query;
  $('#main').innerHTML=`<header class="catalog-header"><h1>支线目录</h1><p>搜索任务名、人物、对白、物品关键词或脚本编号。</p></header><div class="catalog-controls"><label class="catalog-search-label" for="catalog-search">查找支线</label><div class="catalog-search-row"><input id="catalog-search" type="search" placeholder="例如：修理木桥、陈师傅、鲫鱼冬瓜汤…" value="${esc(branchCatalog.query)}" autocomplete="off"><button data-catalog-clear>清空</button></div><label class="catalog-kind-select">任务类型 <select id="catalog-kind">${branchKinds().map(k=>`<option value="${esc(k)}" ${branchCatalog.kind===k?'selected':''}>${esc(k)}</option>`).join('')}</select></label></div><section id="catalog-results" aria-label="支线搜索结果"></section>`;
  $('#flow-panel').innerHTML='<div class="flow-head"><h2>支线阅读</h2></div><p class="flow-sub">同一任务的命中内容合并显示。点击阶段可直接阅读对应文本，返回目录后保留关键词、类型、已加载数量和位置。</p><div class="download-links"><a href="exports/branches/目录.md" download>下载全部支线目录</a></div>';
  mountReadingReferences();await updateCatalogResults();
  if(token===routeToken){branchCatalog.scroll=restoreY;window.scrollTo(0,restoreY);saveCatalog();}
  catalogRestoring=false;if(token===routeToken)watchCatalogMore();
}
window.branchSearch=async query=>{
  branchCatalog.query=query;branchCatalog.shown=catalogBatchSize;branchCatalog.scroll=0;saveCatalog();
  if(window.currentBranchId){location.hash=catalogURL();return;}
  const input=$('#catalog-search');if(input)input.value=query;$('#search').value=query;
  await updateCatalogResults(true);
};
function setCatalogKind(kind){branchCatalog.kind=branchKinds().includes(kind)?kind:'全部';branchCatalog.shown=catalogBatchSize;branchCatalog.scroll=0;saveCatalog();if(window.currentBranchId){location.hash=catalogURL();return;}catalogNav();$('#catalog-kind').value=branchCatalog.kind;updateCatalogResults(true);}
document.addEventListener('input',e=>{
  if(e.target.id!=='catalog-search')return;
  clearTimeout(catalogTimer);++catalogVersion;stopCatalog();catalogBusy=true;
  const value=e.target.value,token=routeToken;branchCatalog.query=value;branchCatalog.shown=catalogBatchSize;branchCatalog.scroll=0;saveCatalog(true);$('#search').value=value;
  catalogTimer=setTimeout(()=>{if(token===routeToken)updateCatalogResults(true);},180);
});
document.addEventListener('change',e=>{if(e.target.id==='catalog-kind')setCatalogKind(e.target.value);});
document.addEventListener('click',e=>{
  const kind=e.target.closest('[data-catalog-kind]');if(kind)setCatalogKind(kind.dataset.catalogKind);
  if(e.target.closest('[data-catalog-more]'))loadMoreCatalog();
  const hits=e.target.closest('[data-catalog-hits]');if(hits)showCatalogHits(hits.dataset.catalogHits);
  if(e.target.closest('[data-catalog-clear]')){clearTimeout(catalogTimer);window.branchSearch('');$('#catalog-search').focus();}
  if(e.target.closest('[data-catalog-retry]'))updateCatalogResults();
  const link=e.target.closest('a[href^="#quest/"]');if(link&&!window.currentBranchId&&window.branchActive){branchCatalog.scroll=window.scrollY;saveCatalog(true);}
});
addEventListener('scroll',()=>{if(!catalogRestoring&&window.branchActive&&!window.currentBranchId&&/^#branches/.test(location.hash)){branchCatalog.scroll=window.scrollY;saveCatalog();}},{passive:true});
