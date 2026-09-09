// Pure state, template and async-loader tests. No browser or visual inspection.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),slots=new Map(),handlers=new Map();
function stub(){
  const classes=new Set(),attrs={};
  return {innerHTML:'',textContent:'',value:'',dataset:{},style:{setProperty(){}},attrs,events:{},isConnected:true,
    classList:{add:x=>classes.add(x),remove:x=>classes.delete(x),contains:x=>classes.has(x),toggle(x,on){on??=!classes.has(x);on?classes.add(x):classes.delete(x);}},
    setAttribute(k,v){attrs[k]=v;},addEventListener(k,fn){this.events[k]=fn;},focus(){this.focused=true;},querySelectorAll(){return [];},
    getBoundingClientRect(){return {top:0,bottom:72,height:72};},getClientRects(){return [];},
    insertAdjacentHTML(_,html){this.innerHTML+=html;},showModal(){},close(){},remove(){}};
}
let ctx;
const document={body:stub(),activeElement:{tagName:'BODY'},querySelector(s){if(s==='dialog[open]')return null;if(!slots.has(s))slots.set(s,stub());return slots.get(s);},querySelectorAll(){return [];},createElement:stub,
  addEventListener(k,fn){if(!handlers.has(k))handlers.set(k,[]);handlers.get(k).push(fn);},
  head:{append(s){try{vm.runInContext(fs.readFileSync(path.join(root,s.src),'utf8'),ctx);s.onload();}catch(e){s.onerror();throw e;}}}};
const env={document,console,location:{hash:'#overview'},innerWidth:1500,scrollY:0,
  localStorage:{getItem(){return null;},setItem(){}},setTimeout,clearTimeout,addEventListener(){},requestAnimationFrame:fn=>fn(),scrollTo(){},scrollBy(){},
  YANYU_DATA:JSON.parse(fs.readFileSync(path.join(root,'data/reader.json'))),YANYU_SOURCES:{}};
env.window=env;ctx=vm.createContext(env);
const run=s=>vm.runInContext(s,ctx),state=()=>run('({...readingLayout})');
for(const file of ['reading.js','app.js'])run(fs.readFileSync(path.join(root,file),'utf8'));
const click=id=>slots.get(id).events.click();
const fire=async(kind,event)=>{for(const fn of handlers.get(kind)||[])await fn(event);};
const target=entries=>({closest:s=>entries[s]||null});
const count=nodes=>nodes.reduce((sum,n)=>sum+(n.kind==='dialogue')+(n.prompt?count([n.prompt]):0)+count(n.children||[])+(n.branches||[]).reduce((a,b)=>a+count(b.children),0),0);
(async()=>{
  assert.equal(state().flow,false);assert.equal(slots.get('#flow-button').attrs['aria-expanded'],'false');
  click('#flow-button');assert.equal(state().flow,true);
  run('beginReadingRoute()');assert.equal(state().flow,false,'unfixed flow closes on navigation');
  click('#flow-button');await fire('click',{target:target({'[data-flow-pin]':{}})});
  run('beginReadingRoute()');assert.equal(state().flow,true,'fixed flow survives navigation');
  click('#focus-button');assert.equal(state().focus,true);assert.equal(state().flow,false);assert(document.body.classList.contains('directory-hidden'));
  click('#focus-button');assert.equal(state().focus,false);assert.equal(state().flow,true);
  click('#focus-button');click('#menu-button');assert.equal(state().directory,true);assert.equal(state().focus,false);
  env.innerWidth=600;run('updateReadingLayout()');assert.equal(slots.get('#menu-button').attrs['aria-expanded'],'false');
  click('#menu-button');assert.equal(state().mobileDirectory,true);assert.equal(state().flow,false);
  click('#flow-button');assert.equal(state().mobileDirectory,false);assert.equal(state().flow,true);
  await fire('keydown',{key:'Escape'});assert.equal(state().flow,false);assert(slots.get('#flow-button').focused);
  env.innerWidth=1500;

  env.fixture=[{kind:'dialogue',speaker:'测试人物',text:'正文<&>完整保留',source:'fixture',path:'/1'}];
  const folded=run('renderSection({kind:"event",title:"关联事件",source:"fixture",children:fixture},0)');
  assert(folded.startsWith('<details '));assert(!folded.slice(0,folded.indexOf('>')).includes(' open'));
  assert(folded.includes('正文&lt;&amp;&gt;完整保留'));assert(folded.includes('1 段文本'));
  const expanded=run('renderEventSections({sections:[{kind:"event",title:"关联事件",source:"fixture",children:fixture}]})');
  assert(expanded.includes('<section id='),'opened event directly reveals section text');
  const ref=run('renderNodes([{kind:"eventRef",label:"交物事件",source:"fixture",path:"/1",targetSource:"source-event"}])');
  assert(ref.includes('data-event-source="source-event"'));assert(!ref.includes('<button class="quiet" data-event-source'));
  const loss=run('renderBranches([{label:"战斗失败",children:fixture}],"battle")');assert(loss.includes('failure-path'));assert(loss.includes('正文&lt;&amp;&gt;完整保留'));
  const grouped=run('renderNodes([{kind:"dialogue",speaker:"甲",text:"第一句",source:"fixture",path:"/a"},{kind:"dialogue",speaker:"甲",text:"第二句",source:"fixture",path:"/b"},{kind:"dialogue",speaker:"乙",text:"第三句",source:"fixture",path:"/c"},{kind:"dialogue",speaker:"旁白",text:"旁白",source:"fixture",path:"/d"}])');
  assert.equal((grouped.match(/class="dialogue-group /g)||[]).length,1);assert.equal((grouped.match(/speaker-dialogue/g)||[]).length,3);assert(grouped.includes('role-'));assert((grouped.match(/<strong>甲<\/strong>/g)||[]).length===1);assert(grouped.includes('class="dialogue narrator'));

  const host=stub(),summary=stub(),detail={...stub(),tagName:'DETAILS',open:true,dataset:{eventSource:'source-event'},querySelector:s=>s==='summary'?summary:host};
  env.testDetails=detail;let attempts=0;
  const originalLoader=env.loadEvent;
  env.loadEvent=async()=>{attempts++;return {sections:[{kind:'event',title:'事件内文',source:'fixture',children:env.fixture}]};};
  await run('expandReadingEvent(testDetails)');assert(host.innerHTML.includes('正文&lt;&amp;&gt;完整保留'));assert.equal(detail.dataset.loaded,'true');
  await run('expandReadingEvent(testDetails)');assert.equal(attempts,1,'reopening reuses existing event text');
  delete detail.dataset.loaded;env.loadEvent=async()=>{throw Error('offline');};
  await run('expandReadingEvent(testDetails)');assert(host.innerHTML.includes('data-event-retry'));assert(!detail.dataset.loading);
  env.loadEvent=originalLoader;

  const fold={...stub(),open:true,dataset:{sectionSource:'fixture',sectionBlock:'1'},querySelector:()=>({textContent:'关联事件'})};
  const originalQueryAll=document.querySelectorAll;
  document.querySelectorAll=s=>s==='#main details, #reference-panel details'?[fold]:[];
  const saved=run('captureReadingDisclosures()');env.savedFolds=saved;
  fold.open=false;await run('restoreReadingDisclosures(savedFolds,routeToken)');assert.equal(fold.open,true);
  fold.open=false;await run('restoreReadingDisclosures(savedFolds,routeToken-1)');assert.equal(fold.open,false,'stale restoration cannot affect new page');
  document.querySelectorAll=originalQueryAll;

  // Controlled element doubles exercise relocation itself, without parsing HTML.
  const main=slots.get('#main'),panel=slots.get('#reference-panel'),originalMainQuery=main.querySelectorAll,originalCreate=document.createElement;
  function tree(n){n.children=[];n.append=function(child){const old=child.parentElement;if(old?.children)old.children=old.children.filter(c=>c!==child);this.children.push(child);child.parentElement=this;};n.before=function(sibling){const p=this.parentElement;p.children.splice(p.children.indexOf(this),0,sibling);sibling.parentElement=p;};n.replaceWith=function(other){const p=this.parentElement,old=other.parentElement;if(old?.children)old.children=old.children.filter(c=>c!==other);p.children[p.children.indexOf(this)]=other;other.parentElement=p;this.parentElement=null;};return n;}
  tree(main);tree(panel);tree(slots.get('#reference-reader-body')||document.querySelector('#reference-reader-body'));
  main.closest=()=>null;main.querySelector=()=>({textContent:'当前任务'});
  const fixtureHeading={textContent:'剧情段 1'},fixtureSummary={childNodes:[{textContent:'金钱变化'}]},fixtureSection={dataset:{sectionSource:'fixture.lua'},querySelector:()=>fixtureHeading};
  const moved=tree(stub());moved.innerHTML='完整资料';moved.open=false;moved.dataset={};moved.closest=s=>s==='section'?fixtureSection:null;moved.querySelector=()=>fixtureSummary;
  const conditional=tree(stub());conditional.closest=s=>s.includes('.choice-panel')?{}:null;
  const nested=tree(stub());nested.closest=()=>null;nested.parentElement={closest:()=>moved};
  main.append(moved);main.append(conditional);
  const destination='#step/1101040',rootJump={dataset:{primaryNext:'1101040'},closest:()=>null,querySelector:()=>({getAttribute:()=>destination})},branchJump={...rootJump,closest:()=>({})};
  main.querySelectorAll=s=>s.includes('details.fold-section')?[moved,conditional,nested]:s.includes('.end-links')?[{getAttribute:()=>destination}]:s==='[data-primary-next]'?[rootJump,branchJump]:[];
  document.createElement=()=>tree(stub());
  run('readingLayout.sideClosed=false;readingLayout.focus=false;readingLayout.flow=false;mountReadingReferences()');
  assert.equal(run('readingReferences.length'),1);assert.equal(run('readingReferences[0].detail'),moved);assert.equal(moved.innerHTML,'完整资料');
  assert.equal(moved.parentElement,panel.children[0]);assert.equal(conditional.parentElement,main,'conditional content stays in context');
  assert(rootJump.hidden);assert(!branchJump.hidden,'conditional jump is not deduplicated');
  assert.equal(run('referenceSideVisible()'),true,'wide layout exposes reference rail');
  env.innerWidth=900;assert.equal(run('referenceSideVisible()'),false,'small layout does not squeeze text');env.innerWidth=1500;
  await fire('click',{target:target({'[data-context-tab]':{dataset:{contextTab:'flow'}}})});assert.equal(slots.get('#reference-panel').hidden,true);assert.equal(slots.get('#flow-panel').hidden,false);
  const refDialog=slots.get('#reference-dialog');refDialog.showModal=function(){this.open=true;};refDialog.close=function(){this.open=false;};
  run('openReferenceReader(0)');assert.equal(moved.parentElement,slots.get('#reference-reader-body'));assert.equal(moved.open,true);
  run('closeReferenceReader()');assert.equal(moved.parentElement,panel.children[0]);assert.equal(moved.open,false);assert.equal(moved.innerHTML,'完整资料');
  run('clearReadingReferences()');main.querySelectorAll=originalMainQuery;document.createElement=originalCreate;

  let checked=0;
  for(const chapter of env.YANYU_DATA.chapters){
    await run(`loadChapter(${JSON.stringify(chapter.id)})`);
    for(const id of chapter.steps){
      run(`renderStep(${JSON.stringify(id)})`);
      const html=slots.get('#main').innerHTML,step=env.YANYU_DATA.steps.find(s=>s.id===id);
      assert.equal((html.match(/<article class="dialogue /g)||[]).length,step.sections.reduce((n,s)=>n+count(s.children),0),id);
      assert(html.includes('任务资料'));assert(!html.includes('undefined'));checked++;
    }
  }
  assert.equal(checked,2312);
  console.log('PASS: layout/focus/pin states, narrow-screen controls, one-click event loading/retry/cache, folded text preservation, all 2312 main-stage renderers.');
})().catch(e=>{console.error(e);process.exitCode=1;});
