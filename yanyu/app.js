/* Local, dependency-free planning reader. No network or game execution. */
'use strict';
const data = window.YANYU_DATA;
const steps = new Map(data.steps.map(s => [s.id, s]));
const chapters = new Map(data.chapters.map(c => [c.id, c]));
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storage = {get(k,f=''){try{return localStorage.getItem(k) ?? f;}catch{return f;}},set(k,v){try{localStorage.setItem(k,v);return true;}catch{return false;}}};
let currentId = null;
let mode = storage.get('yanyu:mode','clean');
let showMonitors = true;
let sourceRecords = [];
let toastTimer;
let routeToken=0, searchToken=0;
window.YANYU_CHAPTERS={};window.YANYU_EVENTS={};
const loadingScripts=new Map();
function loadScript(url) {
  if(!loadingScripts.has(url))loadingScripts.set(url,new Promise((resolve,reject)=>{
    const s=document.createElement('script');s.src=url;s.onload=resolve;s.onerror=()=>{loadingScripts.delete(url);s.remove();reject(new Error('无法加载 '+url));};document.head.append(s);
  }));
  return loadingScripts.get(url);
}
async function loadChapter(id) {
  await loadScript('data/chapters/'+id+'.js');
  const payload=window.YANYU_CHAPTERS[id];
  payload.steps.forEach(s=>Object.assign(steps.get(s.id),s));
  Object.assign(window.YANYU_SOURCES,payload.raw);
}
async function loadEvent(source) {
  if(window.branchActive&&window.YANYU_BRANCH_DATA&&(window.YANYU_BRANCH_DATA.sourceIndex[source]||window.YANYU_BRANCH_DATA.stageIndex[source]))return window.branchLoadSource(source);
  const key=data.eventIndex[source];if(!key)throw new Error('未恢复该事件：'+source);
  await loadScript('data/events/'+key+'.js');const event=window.YANYU_EVENTS[key];
  window.YANYU_SOURCES[source]=event.raw;return event;
}

function clean(s) {
  return String(s ?? '').replace(/\\n/g,'\n').replace(/#[0-9a-fA-F]{6}#/g,'')
    .replace(/#(102|103|104)#/g,'〔称呼·$1〕').replace(/#([A-Za-z0-9_][^#\n]*)#/g,(_,v)=>`〔动态值：${v}〕`).replace(/#/g,'');
}
function text(s) { return esc(mode === 'raw' ? s : clean(s)); }
function sourceButton(source,path='',label='原文') {
  const index=sourceRecords.push({source,path})-1;
  return `<button class="source-link" data-source-index="${index}" aria-label="查看${esc(source)}${esc(path)}的来源">${label} ↗</button>`;
}
function toast(message) { $('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2600); }
function nextLink(id,label) {return steps.has(id)?`<a href="#step/${id}">${esc(label || steps.get(id).title)} <span aria-hidden="true">↗</span></a>`:`<span>${esc(label||id)} · 包内未找到对应主脚本</span>`;}

function renderNode(n) {
    const raw=sourceButton(n.source,n.path);
    switch(n.kind) {
      case 'dialogue': {
        return renderDialogue(n,true);
      }
      case 'message':return `<div class="message"><small>游戏提示</small>　${text(n.text)} ${raw}</div>`;
      case 'textEvent':return `<div class="message"><small>${esc(n.label)}</small><p class="source-text">${text(n.text)}</p>${raw}</div>`;
      case 'eventRef':return `<details class="event-block" ${n.unresolved?'':`data-event-source="${esc(n.targetSource)}"`}><summary>${n.auxiliary?'通用系统事件':'关联事件'} · ${esc(n.label)} <small>${n.unresolved?'路径待核':'点击展开全文'}</small></summary><div class="event-content">${n.unresolved?'<p class="scope-note">包内未找到指定目录下的事件，保留原调用名称，没有擅自替换为其他脚本。</p>':'<p class="action-note">展开后加载完整文本与分支。</p>'}${raw}</div></details>`;
      case 'choice':return `<div class="choice-panel"><div class="branch-head"><b>◇ 玩家选择</b><span>各选项分别展开，随后按跳转衔接</span>${raw}</div><div class="branch-body">${renderNodes([n.prompt])}${renderBranches(n.branches,'choice')}</div></div>`;
      case 'condition':return `<div class="condition-panel"><div class="branch-head"><b>条件</b><span class="condition-text">${text(n.text)}</span>${raw}</div><div class="branch-body">${renderBranches(n.branches,'condition')}</div></div>`;
      case 'battle':return `<div class="battle-panel"><div class="branch-head"><b>⚔ 战斗事件</b><span>${esc(n.text)}</span>${raw}</div><div class="branch-body">${renderBranches(n.branches,'battle')}</div></div>`;
      case 'next':return `<div class="flow-action" data-primary-next="${esc(n.target)}"><span>→</span><span>下一任务 · ${nextLink(n.target)} <small> ${esc(n.target)}</small></span>${raw}</div>`;
      case 'branchNext':return `<div class="flow-action">→ ${esc(n.label)} · ${window.branchLink?window.branchLink(n.quest||window.currentBranchId,n.step):esc((n.quest||'当前支线')+' / '+n.step)} ${raw}</div>`;
      case 'branchEnd':return `<div class="flow-action stop">■ ${esc(n.label)} · ${esc(n.quest||window.currentBranchId||'当前支线')} ${raw}</div>`;
      case 'goto':return `<div class="flow-action"><span>↳</span><a href="#" data-block="${esc(n.target)}" data-block-source="${esc(n.source)}">${esc(n.text)}</a>${raw}</div>`;
      case 'stop':return `<div class="flow-action stop">■ ${esc(n.text)} ${raw}</div>`;
      case 'action':return `${n.label==='金钱变化'&&Number.isFinite(n.raw)?`<p class="key-change">金钱 ${n.raw>0?'+':''}${esc(n.raw)}</p>`:''}<details class="action-note"><summary>· ${esc(n.label)}</summary><pre>${esc(typeof n.raw==='string'?n.raw:JSON.stringify(n.raw,null,2))}</pre>${raw}</details>`;
      case 'technical':return `<details class="action-note technical"><summary>${esc(n.label)}</summary><pre>${esc(JSON.stringify(n.raw,null,2))}</pre>${raw}</details>`;
      case 'event':return `<details class="event-block"><summary>${esc(n.label)}${n.auxiliary?' · 附录':''}${eventOverview(n.children)}</summary><div>${n.unresolved?'<p class="scope-note">该调用的后续内容未展开，可查看来源。</p>':''}${renderNodes(n.children)}${sourceButton(n.targetSource,'','查看事件来源')}</div></details>`;
      default:return `<p>${text(n.text || n.label || '')}</p>`;
    }
}
function speakerClass(name){let n=0;for(const ch of String(name||''))n=(n*31+ch.charCodeAt(0))%6;return 'role-'+n;}
function renderDialogue(n,showSpeaker=true){
  const narrator=n.speaker==='旁白',role=speakerClass(n.speaker),raw=sourceButton(n.source,n.path);
  return `<article class="dialogue ${narrator?'narrator ':role} ${narrator?'':'speaker-dialogue'}">${narrator?'':showSpeaker?`<div class="speaker-row"><strong>${esc(n.speaker)}</strong><small>对白</small>${raw}</div>`:raw}<p>${text(n.text)}</p></article>`;
}
function renderNodes(nodes){
  let html='';
  for(let i=0;i<nodes.length;i++){
    const n=nodes[i];
    if(n.kind==='dialogue'&&n.speaker!=='旁白'){
      const run=[];while(i<nodes.length&&nodes[i].kind==='dialogue'&&nodes[i].speaker===n.speaker){run.push(nodes[i]);i++;}i--;
      if(run.length>1)html+=`<section class="dialogue-group ${speakerClass(n.speaker)}" aria-label="${esc(n.speaker)}的连续发言"><div class="dialogue-group-head"><span class="role-dot" aria-hidden="true"></span><strong>${esc(n.speaker)}</strong><small>连续发言 · ${run.length} 段</small></div>${run.map(item=>renderDialogue(item,false)).join('')}</section>`;
      else html+=renderDialogue(run[0]);
    }else html+=renderNode(n);
  }
  return html;
}
function renderBranches(branches,kind) {
  return branches.map(b=>{
    const label=`${kind==='choice'?'↳ ':''}${text(b.label==='def'?'默认离开选项〔原值：def〕':b.label)}${b.condition?`<small>出现条件：${text(b.condition)}</small>`:''}`;
    const body=renderNodes(b.children)+(!b.children.length?'<p class="action-note">本选项没有额外文本，按所在段落继续。</p>':'');
    if(kind==='battle'&&b.label==='战斗失败')return `<details class="fold-section failure-path"><summary>${label}${eventOverview(b.children)}</summary><div class="section-content">${body}</div></details>`;
    return `<div class="branch-option"><div class="option-label">${label}</div>${body}</div>`;
  }).join('');
}
function renderSection(section,index,expanded=false) {
  const label={main:'剧情',event:'穿插事件',ambient:'其他对白',monitor:'条件检测',auxiliary:'可选回应'}[section.kind];
  const content=(section.reason?`<details class="attachment-reason"><summary>查看关联依据${section.confidence==='context'?' · 场景关联':''}</summary><p>${esc(section.reason)}</p></details>`:'')+renderNodes(section.children);
  const attrs=`data-section-source="${esc(section.source)}" data-section-block="${esc(section.block||'')}"`;
  if(expanded!==true&&['event','ambient','monitor','auxiliary'].includes(section.kind))return `<details class="fold-section" ${attrs}><summary>${esc(section.title)} <small>· ${label||'关联内容'} · 展开全文</small>${eventOverview(section.children)}</summary><div class="section-content">${sourceButton(section.source,'','来源脚本')}${content}</div></details>`;
  return `<section id="section-${index}" ${attrs}><div class="section-title"><h2>${esc(section.title)}</h2><span>${label}</span>${sourceButton(section.source,'','来源脚本')}</div>${content || '<p class="action-note">该段没有可展示的对白。</p>'}</section>`;
}
function chapterNavigation(activeChapter) {
  $('#directory-label').textContent='卷目 · CHAPTERS';$('#directory-count').textContent=String(data.chapters.length);
  $('#directory').innerHTML=data.chapters.map(c=>`<section class="chapter-nav ${c.id===activeChapter?'active':''}"><button class="chapter-button" data-chapter="${c.id}" aria-expanded="${c.id===activeChapter}"><span class="chapter-index">${c.number}</span><span><b>${esc(c.title)}</b><small>${c.steps.length} 步 · ${esc(c.scope)}</small></span><span class="chevron">${c.id===activeChapter?'⌄':'›'}</span></button>${c.id===activeChapter?`<div class="step-nav">${c.steps.map(id=>{const s=steps.get(id);return `<a href="#step/${id}" class="${id===currentId?'active':''}" ${id===currentId?'aria-current="step"':''}><span>${String(s.order).padStart(2,'0')}</span>${esc(s.title)}${s.entryStatus==='unconfirmed'?'<small>入口待核</small>':''}</a>`;}).join('')}</div>`:''}</section>`).join('');
}
function renderOverview() {
  currentId=null;sourceRecords=[];clearReadingReferences();
  $('#overview-tab').classList.add('active');$('#reader-tab').classList.remove('active');
  chapterNavigation(null);
  $('#main').innerHTML=`<div class="overview-hero"><span class="eyebrow">THE JIANGHU CHRONICLES / 全量主线文本</span><span class="hero-mark" aria-hidden="true">江湖长卷</span><h1>一段江湖，<br>从头读起。</h1><p>从忘忧村出发，读到当前版本的「未完待续」。<br>逐步查看对白、选择与穿插事件，沿原脚本追溯分支和汇合。</p></div><div class="stats"><div class="stat"><strong>${data.stats.chapters}</strong><span>剧情分卷 + 1 系统附录</span></div><div class="stat"><strong>${data.stats.steps.toLocaleString()}</strong><span>编号主脚本</span></div><div class="stat"><strong>${data.stats.texts.toLocaleString()}</strong><span>来源对白与提示</span></div></div><div class="scope-note">全文覆盖 APK ${data.apkVersion} 的全部编号主脚本。章节先后是阅读索引，不表示所有分支必经；${data.stats.unconfirmed} 个入口待核节点保留原文并单独标注。动态文本仍保留变量占位。</div><div class="section-title"><h2>选择一卷，展开故事</h2><a class="mini-link" href="#step/9303260">当前版本终点 ↗</a></div>${data.chapters.map(c=>`<a class="chapter-card" href="#step/${c.start}"><div class="row"><span class="chapter-index">${c.number}</span><span class="tag">${esc(c.scope)}</span></div><h2>${esc(c.title)}</h2><p>${esc(c.summary)}</p><footer><span>${c.steps.length} 步 · ${c.start}—${c.end}</span><span>开始阅读 ↗</span></footer></a>`).join('')}<div class="footer-small">所有文字来自离线恢复的 APK 脚本。无图片、地图、动画或音视频资源。<br>正文与来源按章节加载；可直接打开 index.html 离线阅读。</div>`;
  $('#flow-panel').innerHTML=readingFlowControls()+`<div class="flow-head"><h2>全局卷目</h2><span class="eyebrow">STORY ATLAS</span></div><p class="flow-sub">按脚本家族与原任务名分卷<br>这是阅读目录；进入章节查看实际跳转。</p><div class="global-map">${data.chapters.map(c=>`<a class="global-node" href="#step/${c.start}"><span class="eyebrow">第 ${c.number} 卷 · ${c.steps.length} 步</span><strong>${esc(c.title)}</strong><small>${esc(c.subtitle)}</small></a>`).join('')}</div><div class="download-links"><span class="eyebrow">离线文档</span><a href="exports/目录.md" download>↓ 全部章节目录 · Markdown</a><a href="data/audit.json" download>↓ 收录与衔接核验报告</a></div>`;
  mountReadingReferences();
}
function renderStep(id) {
  const step=steps.get(id);if(!step){toast('包内未找到该任务');renderOverview();return;}
  currentId=id;sourceRecords=[];clearReadingReferences();const c=chapters.get(step.chapter);
  $('#reader-tab').href=`#step/${id}`;$('#overview-tab').classList.remove('active');$('#reader-tab').classList.add('active');
  chapterNavigation(c.id);
  const out=[];const seen=new Set();
  for(const e of step.edges){const key=e.target+'|'+e.label;if(!seen.has(key)){seen.add(key);out.push(e);}}
  const prev=data.steps[data.steps.indexOf(step)-1],next=data.steps[data.steps.indexOf(step)+1];
  $('#main').innerHTML=`<div class="breadcrumb"><a href="#overview">主线总览</a><span>/</span><a href="#step/${c.start}">${c.number} ${esc(c.title)}</a><span>/</span>第 ${String(step.order).padStart(2,'0')} 步</div><div class="reader-toolbar"><span class="eyebrow">${esc(c.subtitle)}</span><div class="mode-switch" aria-label="文本显示模式"><button data-mode="clean" class="${mode==='clean'?'active':''}" aria-pressed="${mode==='clean'}">净读</button><button data-mode="raw" class="${mode==='raw'?'active':''}" aria-pressed="${mode==='raw'}">原文</button></div></div><header class="step-hero"><span class="step-number">STEP ${String(step.order).padStart(2,'0')} / ${c.steps.length}</span><h1>${esc(step.title)}</h1><div class="step-meta"><span>⌖ ${esc(step.location)}</span></div><div class="hint-box"><div class="hint-label">任务提示 · 游戏原文</div><p>${text(step.hint)}</p></div><div class="cast">${step.npcs.map(n=>`<span>${esc(n)}</span>`).join('')}</div><div class="footer-small" style="margin:12px 0 0">${step.id==='1201012'?'这是离去或战败后的重试节点；初战获胜可直接进入“从车夫处取得礼品”。':'正文与选项展开；关联事件按需查看，实际顺序以条件和跳转为准。'}</div></header>${referenceDetails([['原任务名',step.originalName],['交互原题',step.originalTitle],['来源脚本',step.source||step.id+'.lua']])}${step.entryStatus==='unconfirmed'?'<div class="scope-note">入口待核：全文已收录，但未找到非系统校验脚本的显式前序。可能涉及场景触发、旧版本或特殊路线；不将本步视为必经任务。</div>':step.entryStatus==='gate'?'<div class="scope-note">这是版本开放校验脚本，里面的跳转不是正常剧情顺序。当前版本的剧情终点是 9303260。</div>':''}${step.sections.map(renderSection).join('')}<div class="end-links"><h3>接下来，故事如何继续</h3>${out.length?out.map(e=>steps.has(e.target)?`<a href="#step/${e.target}">→ ${esc(steps.get(e.target).title)} <small>${esc(e.label)}</small></a>`:`<div class="external-link">→ ${e.target} · 包内未找到对应主脚本<small>（保留原跳转值）</small><div>${esc(e.label)}</div></div>`).join(''):'<p class="action-note">本步通过交互或完成检测继续，详见上方任务条件。</p>'}</div><nav class="step-pagination" aria-label="阅读索引翻页">${prev?`<a href="#step/${prev.id}">← 目录上一项<span>${esc(prev.title)}</span></a>`:'<a href="#overview">← 返回总览</a>'}${next?`<a href="#step/${next.id}">目录下一项 →<span>${esc(next.title)}</span></a>`:'<a href="#overview">全部案卷已读至此<span>返回主线总览 ↗</span></a>'}</nav><p class="footer-small">翻页按阅读索引前后浏览，并不表示当前分支必然进入下一编号。实际跳转请使用上方“接下来”或右侧流程图。</p>`;
  // Original task titles and source identifiers live in the collapsed task reference.
  renderFlow(c,step);
  mountReadingReferences();
  requestAnimationFrame(()=>{
    const active=$('.step-nav .active'), side=$('.sidebar');
    if(active && active.offsetTop>side.scrollTop+side.clientHeight-80)side.scrollTop=active.offsetTop-180;
  });
}
function renderFlow(c,current,showAll=false) {
  const at=c.steps.indexOf(current.id), scoped=showAll?c.steps:c.steps.slice(Math.max(0,at-10),Math.min(c.steps.length,at+11));
  const nodes=scoped.map(id=>steps.get(id));const index=new Map(nodes.map((s,i)=>[s.id,i]));
  const height=nodes.length*70+26,allEdges=[];const pairs=new Set();
  nodes.forEach(s=>s.edges.forEach(e=>{if(!index.has(e.target)||(!showMonitors&&e.kind==='monitor'))return;const key=s.id+'>'+e.target;if(pairs.has(key))return;pairs.add(key);allEdges.push({...e,from:s.id});}));
  const lines=allEdges.map((e,i)=>{
    const from=index.get(e.from),to=index.get(e.target),y1=from*70+43,y2=to*70+13;
    const backward=to<=from,active=e.from===current.id||e.target===current.id;
    let d;
    if(to===from+1)d=`M 144 ${y1} L 144 ${y2}`;
    else{const x=backward?14+(i%3)*7:265-(i%3)*7;d=`M ${backward?39:249} ${from*70+28} H ${x} V ${to*70+28} H ${backward?39:249}`;}
    const color=backward?'#949494':e.kind==='monitor'?'#ababab':active?'#242424':'#c2c2c2';
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${active?1.8:1.1}" ${e.kind==='monitor'?'stroke-dasharray="3 3"':''} marker-end="url(#arrow-${backward?'back':'next'})"><title>${esc(e.from+' → '+e.target+' · '+e.label)}</title></path>`;
  }).join('');
  const boxes=nodes.map((s,i)=>`<a href="#step/${s.id}" class="graph-node" aria-label="第${s.order}步 ${esc(s.title)}"><rect x="39" y="${i*70+13}" width="210" height="31" rx="5" fill="${s.id===current.id?'#242424':'#ffffff'}" stroke="${s.id===current.id?'#555555':'#e0e0e0'}"/><text x="51" y="${i*70+33}" font-size="9" fill="${s.id===current.id?'#c2c2c2':'#ababab'}">${String(s.order).padStart(2,'0')}</text><text x="73" y="${i*70+33}" font-size="11" fill="${s.id===current.id?'#fcfcfc':'#6b6b6b'}">${esc(s.title.length>15?s.title.slice(0,14)+'…':s.title)}</text>${s.id==='1201012'?`<text x="254" y="${i*70+32}" font-size="8" fill="#949494">支</text>`:''}</a>`).join('');
  const incoming=new Set(current.incoming.filter(e=>e.kind!=='monitor').map(e=>e.source));
  $('#flow-panel').innerHTML=readingFlowControls()+`<div class="flow-head"><h2>本章流程</h2><a class="mini-link" href="#overview">全局</a></div><p class="flow-sub">${c.number} · ${esc(c.title)} / ${c.steps.length} 个节点<br>${showAll?'完整章节流程':'当前步骤附近 '+nodes.length+' 个节点'} · 悬停连线查看条件。</p><button class="quiet" id="flow-range">${showAll?'聚焦当前步骤':'展开全章流程'}</button><div class="flow-legend"><span><i></i>推进</span><span><i class="retry"></i>返回 / 重试</span><span><i class="monitor"></i>条件检测</span></div><label class="flow-filters"><span><input type="checkbox" id="show-monitors" ${showMonitors?'checked':''}>显示完成检测连线</span></label><svg class="flow-svg" viewBox="0 0 280 ${height}" role="img" aria-label="${esc(c.title)}任务流程图"><defs><marker id="arrow-next" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6" fill="#ababab"/></marker><marker id="arrow-back" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3L0 6" fill="#949494"/></marker></defs>${lines}${boxes}</svg><div class="flow-current-card"><span class="eyebrow">当前节点 · ${current.id}</span><p>${incoming.size>1?'这是一个汇合节点，有 '+incoming.size+' 个已收录的前序节点。':'当前步骤的前置条件与分支结果，见正文。'}</p></div><div class="download-links"><a href="${c.export}" download>↓ 下载本章 Markdown 全文</a></div>`;
  $('#show-monitors').addEventListener('change',e=>{showMonitors=e.target.checked;renderFlow(c,current,showAll);});
  $('#flow-range').addEventListener('click',()=>renderFlow(c,current,!showAll));
  const cross=current.edges.filter(e=>steps.has(e.target)&&steps.get(e.target).chapter!==c.id);
  if(cross.length)$('#flow-panel').insertAdjacentHTML('beforeend',`<div class="flow-current-card"><span class="eyebrow">跨章节跳转</span>${[...new Set(cross.map(e=>e.target))].map(id=>`<p>${nextLink(id)}</p>`).join('')}</div>`);
}
async function search(query) {
  const token=++searchToken,q=query.trim();if(!q){chapterNavigation(currentId?steps.get(currentId).chapter:null);return;}
  $('#directory-label').textContent='全文搜索';$('#directory-count').textContent='…';
  if(!window.YANYU_SEARCH)$('#directory').innerHTML='<p class="empty">首次加载全文索引…</p>';
  try{await loadScript('data/search.js');}catch(e){$('#directory').innerHTML='<p class="empty">搜索索引加载失败，请重试。</p>';return;}
  if(token!==searchToken)return;
  const lower=q.toLowerCase(),results=window.YANYU_SEARCH.filter(s=>s.text.toLowerCase().includes(lower)||steps.get(s.id).source.toLowerCase().includes(lower));
  $('#directory-count').textContent=String(results.length);
  const highlight=s=>{const p=s.toLowerCase().indexOf(lower);return p<0?esc(s):esc(s.slice(0,p))+'<mark>'+esc(s.slice(p,p+q.length))+'</mark>'+esc(s.slice(p+q.length));};
  $('#directory').innerHTML=results.length?results.slice(0,100).map(r=>{const s=steps.get(r.id),at=r.text.toLowerCase().indexOf(lower),snippet=r.text.slice(Math.max(0,at-18),at+80);return `<a class="search-result" href="#step/${s.id}"><b>${highlight(s.title)}</b><small>${chapters.get(s.chapter).title} · ${s.id}</small><p>${highlight(clean(snippet))}</p></a>`;}).join('')+(results.length>100?'<p class="empty">显示前 100 个结果，请增加关键词缩小范围。</p>':''):'<p class="empty">没有找到对应文本。可搜索任务编号、人物或原文片段。</p>';
}
async function showSource(record) {
  if(!window.YANYU_SOURCES[record.source]){try{await loadEvent(record.source);}catch(e){toast(e.message);return;}}
  const root=window.YANYU_SOURCES[record.source];let value=root;
  for(const key of record.path.split('/').filter(Boolean))value=value?.[key.replace(/~1/g,'/').replace(/~0/g,'~')];
  $('#source-title').textContent=record.source.split('/').pop();$('#source-path').textContent=record.source+(record.path?' · 结构路径 '+record.path:'');
  $('#source-content').textContent=value===undefined?'未找到这一结构路径，请查看完整来源脚本。':JSON.stringify(value,null,2);
  $('#source-dialog').showModal();
}
async function route() {
  const token=++routeToken;
  beginReadingRoute();
  window.branchActive=/^#(?:branches|map\/|quest\/)/.test(location.hash);
  $('#branches-tab').classList.toggle('active',window.branchActive);
  if(window.branchActive){
    try{await loadScript('branches.js');if(token!==routeToken)return;await window.branchRoute(token);}
    catch(e){$('#main').innerHTML='<div class="scope-note">支线数据加载失败，请刷新重试。</div>';console.error(e);}
    return;
  }
  $('#search').placeholder='搜索对白、人物、任务…';$('#search').setAttribute('aria-label','搜索全部主线文本');
  const match=location.hash.match(/^#step\/(\d+)$/);
  try {
    if(match&&steps.has(match[1])){
      const s=steps.get(match[1]);
      if(!s.sections){$('#main').innerHTML='<p class="empty">正在加载章节全文…</p>';await loadChapter(s.chapter);}
      if(token!==routeToken)return;
      renderStep(match[1]);
    }else renderOverview();
    if($('#search').value)search($('#search').value);
    window.scrollTo(0,0);
  }catch(e){$('#main').innerHTML='<div class="scope-note">章节加载失败。请刷新重试，并确认 data 文件夹完整。</div>';console.error(e);}
}
document.addEventListener('click',async e=>{
  const source=e.target.closest('[data-source-index]');if(source){showSource(sourceRecords[Number(source.dataset.sourceIndex)]);return;}
  const modeButton=e.target.closest('[data-mode]');if(modeButton){const y=window.scrollY,token=routeToken,folds=captureReadingDisclosures();mode=modeButton.dataset.mode;storage.set('yanyu:mode',mode);if(window.branchActive)await window.branchRoute(token);else renderStep(currentId);await restoreReadingDisclosures(folds,token);if(token===routeToken)window.scrollTo(0,y);return;}
  const chapter=e.target.closest('[data-chapter]');if(chapter){location.hash='#step/'+chapters.get(chapter.dataset.chapter).start;return;}
  const block=e.target.closest('[data-block]');if(block){e.preventDefault();const el=[...document.querySelectorAll('[data-section-block]')].find(s=>s.dataset.sectionBlock===block.dataset.block&&s.dataset.sectionSource===block.dataset.blockSource);if(el){revealReferenceTarget(el);for(let p=el;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;el.scrollIntoView({behavior:'smooth',block:'start'});el.style.scrollMarginTop='110px';}else toast('对应段落位于穿插事件中，请查看该事件来源。');return;}
  if(e.target.closest('.close-dialog'))e.target.closest('dialog').close();
});
$('#search').addEventListener('input',e=>window.branchActive&&window.branchSearch?window.branchSearch(e.target.value):search(e.target.value));
initReading();
$('#help-button').addEventListener('click',()=>$('#help-dialog').showModal());
$('#help-content').innerHTML=data.notes.map(n=>`<p>${esc(n)}</p>`).join('')+'<p>净读：清理颜色标记，保留称呼与动态变量占位。原文：显示游戏字符串本身。人物行右侧的“原文”可以查看准确来源。关联事件默认收起，点击标题即可加载全文。</p><p>正文中的跳转按游戏任务关系连接；底部“上一 / 下一阅读节点”仅用于翻页。条件检测中的特殊等级或状态值保留原值，不把它们视为正常游玩要求。</p><p>右侧「关联资料 / 任务流程」共用一个侧栏，宽屏默认显示关联资料。长对白可展开到宽阅读面板。专注阅读隐藏两侧；固定侧栏后，切换步骤仍保留。按 / 聚焦搜索，按 Esc 关闭弹窗或侧栏。</p>';
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();if(document.body.classList.contains('catalog-view')){$('#catalog-search').focus();return;}readingLayout.focus=false;readingLayout.directory=true;readingLayout.mobileDirectory=innerWidth<=900;if(innerWidth<=900)readingLayout.flow=false;updateReadingLayout();$('#search').focus();}});
for(const dialog of document.querySelectorAll('dialog'))dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
addEventListener('hashchange',route);route();
