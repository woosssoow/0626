/* Presentation only. No changes to archived text, source data or quest links. */
'use strict';
const readingLayout={directory:true,flow:false,pinned:false,focus:false,mobileDirectory:false,panel:'references',sideClosed:false};
let beforeFocus=null;
let readingReferences=[],wideReference=null;
function referenceSideVisible(){return readingLayout.flow||(!readingLayout.focus&&!readingLayout.sideClosed&&innerWidth>=1360&&readingReferences.length>0);}
function readingAnchor(){
  const top=$('.app-header').getBoundingClientRect().bottom+12;
  const candidates=[...document.querySelectorAll('#main .dialogue, #main summary, #main .section-title, #main .end-links')];
  const element=candidates.find(el=>el.getClientRects().length&&el.getBoundingClientRect().bottom>top);
  return element?{element,offset:element.getBoundingClientRect().top}:null;
}
function restoreReadingAnchor(anchor){
  if(anchor?.element.isConnected)window.scrollBy(0,anchor.element.getBoundingClientRect().top-anchor.offset);
}
function updateReadingLayout(){
  const narrow=innerWidth<=900;
  document.body.style.setProperty('--header-height',$('.app-header').getBoundingClientRect().height+'px');
  document.body.classList.toggle('directory-hidden',!readingLayout.directory||readingLayout.focus);
  document.body.classList.toggle('menu-open',narrow&&readingLayout.mobileDirectory);
  const sideVisible=referenceSideVisible();
  document.body.classList.toggle('flow-open',sideVisible);
  const dirOpen=narrow?readingLayout.mobileDirectory:readingLayout.directory&&!readingLayout.focus;
  $('#menu-button').textContent=dirOpen?'收起目录':'目录';
  $('#menu-button').setAttribute('aria-expanded',String(dirOpen));
  $('#flow-button').textContent=sideVisible?'收起侧栏':'资料与流程';
  $('#flow-button').setAttribute('aria-controls','context-panel');
  $('#flow-button').setAttribute('aria-expanded',String(sideVisible));
  for(const [name,id,panel] of [['references','#references-tab','#reference-panel'],['flow','#context-flow-tab','#flow-panel']]){
    const active=readingLayout.panel===name;$(id).setAttribute('aria-selected',String(active));$(id).tabIndex=active?0:-1;$(panel).hidden=!active;
  }
  $('#focus-button').textContent=readingLayout.focus?'退出专注':'专注阅读';
  $('#focus-button').setAttribute('aria-pressed',String(readingLayout.focus));
  const pin=$('[data-flow-pin]');if(pin){pin.setAttribute('aria-pressed',String(readingLayout.pinned));pin.textContent=readingLayout.pinned?'已固定':'固定侧栏';}
}
function changeReadingLayout(change){
  const anchor=readingAnchor();change();updateReadingLayout();requestAnimationFrame(()=>restoreReadingAnchor(anchor));
}
function readingFlowControls(){
  return '';
}
function beginReadingRoute(){
  window.stopCatalog?.();document.body.classList.remove('catalog-view');
  closeReferenceReader();
  readingLayout.mobileDirectory=false;
  if(!readingLayout.pinned){readingLayout.flow=false;readingLayout.panel='references';}
  updateReadingLayout();
}
function clearReadingReferences(){
  document.body.classList.remove('catalog-view');
  closeReferenceReader();readingReferences=[];$('#reference-panel').innerHTML='';$('#reference-count').textContent='0';
}
function mountReadingReferences(){
  const main=$('#main'),panel=$('#reference-panel');
  const finalTargets=new Set([...main.querySelectorAll('.end-links a[href]')].map(a=>a.getAttribute('href')));
  for(const link of main.querySelectorAll('[data-primary-next]')){
    // Only redundant, unconditional in-body jumps. Conditional routes stay visible.
    if(!link.closest('details, .choice-panel, .condition-panel, .battle-panel')&&finalTargets.has(link.querySelector('a')?.getAttribute('href')))link.hidden=true;
  }
  // Relocate original elements rather than copying/re-rendering their source bindings.
  const candidates=[...main.querySelectorAll('details.fold-section, details.event-block, details.action-note')].filter(el=>
    !el.parentElement.closest('details')&&!el.closest('.choice-panel, .condition-panel, .battle-panel'));
  for(const detail of candidates){
    const section=detail.closest('section'),heading=section?.querySelector('h2');
    const origin=heading?.textContent||(detail.dataset.sectionSource?detail.querySelector('summary')?.childNodes[0]?.textContent:main.querySelector('h1')?.textContent)||'当前任务';
    const source=detail.dataset.sectionSource||section?.dataset.sectionSource||'';
    const card=document.createElement('div');card.className='reference-card';
    const meta=document.createElement('p');meta.className='reference-origin';meta.textContent='来自：'+origin;meta.title=source;card.append(meta);
    const index=readingReferences.length;
    readingReferences.push({detail,origin,source,card});
    card.append(detail);detail.open=false;
    const wide=document.createElement('button');wide.className='reference-wide quiet';wide.dataset.referenceWide=String(index);wide.textContent='展开阅读 ↗';card.append(wide);
    panel.append(card);
  }
  $('#reference-count').textContent=String(readingReferences.length);
  if(!readingReferences.length)panel.innerHTML='<p class="empty">当前页面没有附加资料。可切换到任务流程。</p>';
  if(!readingReferences.length&&readingLayout.panel==='references')readingLayout.panel='flow';
  updateReadingLayout();
}
function openReferenceReader(index){
  const ref=readingReferences[index];if(!ref)return;
  closeReferenceReader();
  const placeholder=document.createElement('span');ref.detail.before(placeholder);
  wideReference={...ref,placeholder,wasOpen:ref.detail.open};
  $('#reference-reader-title').textContent=ref.detail.querySelector('summary')?.childNodes[0]?.textContent?.trim()||'关联资料全文';
  $('#reference-reader-origin').textContent='来自：'+ref.origin;
  $('#reference-reader-body').append(ref.detail);ref.detail.open=true;
  $('#reference-dialog').showModal();
  if(ref.detail.dataset.eventSource)expandReadingEvent(ref.detail);
}
function restoreReferenceReader(){
  if(!wideReference)return;
  const {detail,placeholder,wasOpen}=wideReference;wideReference=null;
  if(placeholder.isConnected){placeholder.replaceWith(detail);detail.open=wasOpen;}
}
function closeReferenceReader(){
  restoreReferenceReader();
  if($('#reference-dialog').open)$('#reference-dialog').close();
}
function revealReferenceTarget(el){
  const inSidebar=el.closest('#reference-panel');
  if(inSidebar){readingLayout.panel='references';readingLayout.flow=true;readingLayout.mobileDirectory=false;updateReadingLayout();}
}
function referenceDetails(rows){
  return `<details class="fold-section task-reference"><summary>任务资料 <small>原任务名与脚本来源</small></summary><div class="section-content"><dl class="quest-facts-grid">${rows.filter(([,v])=>v).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${text(v)}</dd>`).join('')}</dl></div></details>`;
}
function disclosureKey(detail){
  if(detail.dataset.eventSource)return 'event:'+detail.dataset.eventSource;
  if(detail.dataset.sectionSource)return 'section:'+detail.dataset.sectionSource+':'+detail.dataset.sectionBlock;
  return 'label:'+detail.querySelector('summary')?.textContent;
}
function captureReadingDisclosures(){
  const counts=new Map();
  return [...document.querySelectorAll('#main details, #reference-panel details')].map(detail=>{
    const key=disclosureKey(detail),occurrence=counts.get(key)||0;counts.set(key,occurrence+1);
    return {key,occurrence,open:detail.open};
  }).filter(d=>d.open);
}
async function restoreReadingDisclosures(saved,token){
  // Restore in document order so a lazy parent is ready before its nested folds.
  for(const item of saved){
    if(token!==routeToken)return;
    const detail=[...document.querySelectorAll('#main details, #reference-panel details')].filter(d=>disclosureKey(d)===item.key)[item.occurrence];
    if(!detail)continue;
    detail.open=true;
    if(detail.dataset.eventSource)await expandReadingEvent(detail);
  }
}
function eventOverview(nodes){
  let texts=0,choices=0,battles=0;const targets=new Set();
  const walk=items=>{for(const n of items||[]){
    if(['dialogue','message','textEvent'].includes(n.kind))texts++;
    if(n.kind==='choice')choices++;
    if(n.kind==='battle')battles++;
    if(n.kind==='next')targets.add(steps.get(n.target)?.title||n.target);
    if(n.kind==='branchNext')targets.add((n.quest?'支线 '+n.quest+' · ':'')+'阶段 '+n.step);
    if(n.prompt)walk([n.prompt]);walk(n.children);for(const b of n.branches||[])walk(b.children);
  }};walk(nodes);
  const parts=[];if(texts)parts.push(texts+' 段文本');if(choices)parts.push(choices+' 处选择');if(battles)parts.push(battles+' 处战斗');
  if(targets.size)parts.push('含条件跳转：'+[...targets].slice(0,2).join(' / ')+(targets.size>2?' 等':''));
  return parts.length?`<small class="event-overview">${esc(parts.join(' · '))}</small>`:'';
}
function renderEventSections(payload){
  // The event itself was explicitly opened: its direct sections need no second click.
  return `<p class="scope-note">以下为事件全文。分支是否发生，以调用处和事件内的条件为准。</p>`+payload.sections.map((section,index)=>renderSection(section,index,true)).join('');
}
async function expandReadingEvent(details){
  if(!details.open||details.dataset.loaded||details.dataset.loading)return;
  const host=details.querySelector('.event-content'),source=details.dataset.eventSource;
  if(!host||!source)return;
  details.dataset.loading='true';host.innerHTML='<p class="action-note" role="status">正在加载事件全文…</p>';
  try{
    const payload=await loadEvent(source);
    if(!details.isConnected)return;
    host.innerHTML=renderEventSections(payload);details.dataset.loaded='true';
    const summary=details.querySelector('summary');summary.insertAdjacentHTML('beforeend',eventOverview(payload.sections.flatMap(s=>s.children)));
  }catch(err){if(details.isConnected)host.innerHTML='<p class="scope-note">事件加载失败，原文没有删除。请重试。</p><button data-event-retry>重新加载</button>';}
  finally{delete details.dataset.loading;}
}
function initReading(){
  $('#menu-button').addEventListener('click',()=>changeReadingLayout(()=>{
    if(readingLayout.focus){
      if(beforeFocus)Object.assign(readingLayout,beforeFocus);
      readingLayout.focus=false;readingLayout.directory=true;readingLayout.mobileDirectory=innerWidth<=900;
      if(innerWidth<=900)readingLayout.flow=false;
      return;
    }
    if(innerWidth<=900){readingLayout.mobileDirectory=!readingLayout.mobileDirectory;if(readingLayout.mobileDirectory)readingLayout.flow=false;}
    else readingLayout.directory=!readingLayout.directory;
  }));
  $('#flow-button').addEventListener('click',()=>changeReadingLayout(()=>{const show=!referenceSideVisible();readingLayout.flow=show;readingLayout.sideClosed=!show;readingLayout.mobileDirectory=false;}));
  $('#focus-button').addEventListener('click',()=>changeReadingLayout(()=>{
    if(readingLayout.focus){Object.assign(readingLayout,beforeFocus||{directory:true,flow:false,pinned:false});readingLayout.focus=false;}
    else{beforeFocus={...readingLayout};readingLayout.focus=true;readingLayout.flow=false;readingLayout.mobileDirectory=false;}
  }));
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-flow-close]')){changeReadingLayout(()=>{readingLayout.flow=false;readingLayout.sideClosed=true;});$('#flow-button').focus();}
    if(e.target.closest('[data-flow-pin]')){readingLayout.pinned=!readingLayout.pinned;if(readingLayout.pinned)readingLayout.flow=true;updateReadingLayout();}
    const tab=e.target.closest('[data-context-tab]');if(tab){readingLayout.panel=tab.dataset.contextTab;readingLayout.flow=true;updateReadingLayout();}
    const wide=e.target.closest('[data-reference-wide]');if(wide)openReferenceReader(Number(wide.dataset.referenceWide));
    if(e.target.closest('[data-reference-close]'))closeReferenceReader();
    const retry=e.target.closest('[data-event-retry]');if(retry)expandReadingEvent(retry.closest('details[data-event-source]'));
  });
  // Toggle does not bubble; capture handles native mouse and keyboard disclosure.
  document.addEventListener('toggle',e=>{
    const details=e.target;if(details.tagName!=='DETAILS')return;
    if(details.open&&details.dataset.eventSource)expandReadingEvent(details);
    if(!details.open&&details.closest('#main')){
      const summary=details.querySelector('summary'),top=$('.app-header').getBoundingClientRect().bottom+12;
      if(summary.getBoundingClientRect().top<top)window.scrollBy(0,summary.getBoundingClientRect().top-top);
    }
  },true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!document.querySelector('dialog[open]')){
      const flowWasOpen=referenceSideVisible();
      changeReadingLayout(()=>{readingLayout.flow=false;readingLayout.sideClosed=true;readingLayout.mobileDirectory=false;});
      if(flowWasOpen)$('#flow-button').focus();
    }
  });
  $('#reference-dialog').addEventListener('close',restoreReferenceReader);
  document.addEventListener('keydown',e=>{
    const tab=e.target?.closest?.('[data-context-tab]');
    if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
      e.preventDefault();readingLayout.panel=e.key==='Home'?'references':e.key==='End'?'flow':readingLayout.panel==='flow'?'references':'flow';updateReadingLayout();
      $(readingLayout.panel==='references'?'#references-tab':'#context-flow-tab').focus();
    }
  });
  addEventListener('resize',updateReadingLayout);
  updateReadingLayout();
}
