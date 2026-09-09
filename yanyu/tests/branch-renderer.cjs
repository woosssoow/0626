// Pure renderer/router unit tests. No browser or visual/DOM inspection.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),slots=new Map();
const element=()=>({innerHTML:'',textContent:'',value:'',placeholder:'',dataset:{},style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},setAttribute(){},querySelectorAll(){return [];},getBoundingClientRect(){return {top:0,bottom:72,height:72};},addEventListener(){},insertAdjacentHTML(_,s){this.innerHTML+=s;},showModal(){},close(){},remove(){}});
let ctx;
const document={querySelector:s=>{if(!slots.has(s))slots.set(s,element());return slots.get(s);},querySelectorAll:()=>[],addEventListener(){},createElement:element,body:element(),head:{append(s){try{vm.runInContext(fs.readFileSync(path.join(root,s.src),'utf8'),ctx,{filename:s.src});s.onload();}catch(e){s.onerror();throw e;}}}};
const env={document,console,URLSearchParams,history:{replaceState(a,b,url){env.location.hash=url;}},location:{hash:'#overview'},innerWidth:1500,localStorage:{getItem(){return null},setItem(){}},setTimeout,clearTimeout,requestAnimationFrame(){},addEventListener(){},scrollTo(){},YANYU_DATA:JSON.parse(fs.readFileSync(path.join(root,'data/reader.json'),'utf8')),YANYU_SOURCES:{}};
env.window=env;ctx=vm.createContext(env);
vm.runInContext(fs.readFileSync(path.join(root,'reading.js'),'utf8'),ctx);
vm.runInContext(fs.readFileSync(path.join(root,'app.js'),'utf8'),ctx);
const count=ns=>ns.reduce((sum,n)=>sum+(n.kind==='dialogue')+(n.prompt?count([n.prompt]):0)+count(n.children||[])+(n.branches||[]).reduce((a,b)=>a+count(b.children),0),0);
(async()=>{
 env.location.hash='#branches';await vm.runInContext('route()',ctx);
 assert(slots.get('#main').innerHTML.includes('支线目录'));
 const index=env.YANYU_BRANCH_DATA;let checked=0;
 for(const meta of index.quests){
  await vm.runInContext(`loadBranchQuest(${JSON.stringify(meta.id)})`,ctx);
  const q=env.YANYU_BRANCH_QUESTS[meta.id];
  for(const stage of q.stages){
   vm.runInContext(`renderBranchQuest(window.YANYU_BRANCH_QUESTS[${JSON.stringify(meta.id)}],${JSON.stringify(stage.id)})`,ctx);
   const html=slots.get('#main').innerHTML;
   assert.equal((html.match(/<article class="dialogue /g)||[]).length,stage.sections.reduce((s,v)=>s+count(v.children),0),stage.source);
   assert(!html.includes('undefined'),stage.source+' undefined');checked++;
  }
 }
 assert.equal(checked,9377);
 env.location.hash='#map/wyc';await vm.runInContext('route()',ctx);assert(slots.get('#main').innerHTML.includes('支线目录'));assert(!env.location.hash.startsWith('#map/'));
 env.location.hash='#quest/wyc_Bridge/0';await vm.runInContext('route()',ctx);assert(slots.get('#main').innerHTML.includes('前几日下了好大一阵雨'));
 await vm.runInContext(`branchSearch('鲫鱼冬瓜汤')`,ctx);await vm.runInContext('route()',ctx);assert(slots.get('#catalog-results').innerHTML.includes('#quest/nyz_QiGai/'));
 const book=await vm.runInContext(`branchLoadSource('src/app/excel/task_branch.lua')`,ctx);assert(book.raw['600'].name.includes('修理木桥'));
 const event=await vm.runInContext(`loadEvent('src/app/story/event/give_30020.lua')`,ctx);assert(event.raw);
 env.location.hash='#step/10001';await vm.runInContext('route()',ctx);assert(slots.get('#main').innerHTML.includes('拜访贺庄主'));
 assert.equal(env.branchActive,false);
 // Catalogue model and template tests, including all pages and unknown origins.
 env.location.hash='#branches';await vm.runInContext('route()',ctx);
 const run=code=>vm.runInContext(code,ctx);
 const all=run('catalogMatches("","全部")');assert.equal(all.length,951);
 assert.equal(new Set(all.map(r=>r.q.id)).size,951);
 assert.equal(all.filter(r=>!r.q.originMaps.length).length,761);
 env.rowsForTest=all;run("branchCatalog.query='';branchCatalog.shown=60;catalogRows=rowsForTest;catalogBusy=false;catalogRestoring=false");
 const first=run('catalogResultsHTML(rowsForTest)');
 const idsOf=html=>[...html.matchAll(/data-catalog-quest="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(idsOf(first).length,60);assert(!first.includes('catalog-pagination'));
 const grid=document.querySelector('.catalog-grid');grid.innerHTML=first;
 while(run('catalogRendered<catalogRows.length'))run('loadMoreCatalog()');
 assert.equal(idsOf(grid.innerHTML).length,951);assert.equal(new Set(idsOf(grid.innerHTML)).size,951);
 assert.equal(run('branchCatalog.shown'),951);run('loadMoreCatalog()');assert.equal(idsOf(grid.innerHTML).length,951);
 assert(slots.get('#catalog-more').innerHTML.includes('已全部展示'));
 let observed;
 env.IntersectionObserver=class{constructor(callback){this.callback=callback;observed=this;}observe(){}disconnect(){this.disconnected=true;}};
 run('branchCatalog.shown=60');run('catalogResultsHTML(rowsForTest)');run('watchCatalogMore()');
 observed.callback([{isIntersecting:true}]);assert.equal(run('catalogRendered'),120);
 const oldObserver=observed;run('stopCatalog()');assert(oldObserver.disconnected);
 delete env.IntersectionObserver;
 run('branchCatalog.shown=120');const restored=run('catalogResultsHTML(rowsForTest)');assert.equal(idsOf(restored).length,120);
 const duplicate=all.find(r=>all.filter(s=>s.q.title===r.q.title).length>1);env.duplicate=duplicate;
 const card=run('catalogRow(duplicate)');assert(card.includes(duplicate.q.id));assert(card.includes('catalog-card-type'));assert(card.includes(' 步'));
 for(const kind of new Set(index.quests.map(q=>q.kind))){const result=run(`catalogMatches('',${JSON.stringify(kind)})`);assert(result.length);assert(result.every(r=>r.q.kind===kind));}
 const named=run(`catalogMatches('修理木桥','全部')`);assert.equal(named[0].q.id,'wyc_Bridge');
 const grouped=run(`catalogMatches('鲫鱼冬瓜汤','全部')`);assert(grouped.some(r=>r.q.id==='nyz_QiGai'));assert.equal(new Set(grouped.map(r=>r.q.id)).size,grouped.length);
 env.hitRows=grouped;run('catalogRows=hitRows;showCatalogHits("nyz_QiGai")');assert(slots.get('#catalog-hits-content').innerHTML.includes('#quest/nyz_QiGai/'));assert(slots.get('#catalog-hits-title').textContent.includes('命中阶段'));
 assert(run(`catalogMatches('陈师傅','全部')`).length>0);
 const exact=run(`catalogMatches('src/app/story/branch/wyc_Bridge_0.lua','全部')`);assert.equal(exact.length,1);assert(exact[0].hits.has('0'));
 const odd=run(`catalogMatches('src/app/story/branch/xy_shiban10.lua','全部')`);assert.equal(odd.length,1);assert(odd[0].hits.has('raw'));
 assert.equal(run(`catalogMatches('不存在的任务xyz000','全部')`).length,0);
 env.location.hash='#branches?q=%E4%BF%AE%E7%90%86&type=%E6%99%AE%E9%80%9A%E6%94%AF%E7%BA%BF&page=2';run('readCatalogURL()');assert.equal(run('branchCatalog.query'),'修理');assert.equal(run('branchCatalog.shown'),60);
 run('branchCatalog.query="";branchCatalog.kind="全部";branchCatalog.shown=180;branchCatalog.scroll=123');env.location.hash=run('catalogURL()');await run('route()');
 const retained=run('catalogURL()');env.location.hash='#quest/wyc_Bridge/0';await run('route()');assert(slots.get('#directory').innerHTML.includes('返回查找结果'));assert(slots.get('#directory').innerHTML.includes(retained));
 env.location.hash=retained;await run('route()');assert.equal(run('branchCatalog.shown'),180);assert.equal(run('branchCatalog.scroll'),123);
 assert(!slots.get('#main').innerHTML.includes('#map/'));assert(!slots.get('#directory').innerHTML.includes('#map/'));
 console.log('PASS: 951 unique catalogue entries through incremental card loading, type-only filtering, grouped task/NPC/text/script search, unusual filename, query/loaded-count/return-state preservation.');
 console.log('PASS: 9377 stage HTML renderers, exact dialogue counts, catalogue/legacy-map/quest/main routes, per-stage search links, lazy chapter and raw-source loaders.');
})().catch(e=>{console.error(e);process.exitCode=1;});
