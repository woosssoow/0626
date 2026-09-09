const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {chromium}=require('/Users/woosssoow/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const root=path.resolve(__dirname,'..'),out=path.join(__dirname,'artifacts');fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
 const page=await browser.newPage({viewport:{width:1512,height:982}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto('http://127.0.0.1:8766/#overview');
  assert.equal(await page.locator('.chapter-card').count(),51);
  await page.screenshot({path:path.join(out,'full-overview.png')});
  // Render every task, not just a representative sample. Each chapter is loaded
  // exactly as in the real browser; compare DOM dialogue counts to its data tree.
  const result=await page.evaluate(async()=>{
   let total=0,maxMs=0;
   function count(ns){let sum=0;for(const n of ns){if(n.kind==='dialogue')sum++;if(n.prompt)sum+=count([n.prompt]);sum+=count(n.children||[]);for(const b of n.branches||[])sum+=count(b.children);}return sum;}
   for(const c of data.chapters){
    await loadChapter(c.id);
    for(const id of c.steps){
     const t=performance.now();renderStep(id);maxMs=Math.max(maxMs,performance.now()-t);
     const s=steps.get(id),want=s.sections.reduce((n,sec)=>n+count(sec.children),0),got=document.querySelectorAll('main .dialogue').length;
     if(want!==got)throw Error('Dialogue count '+id+': '+want+' != '+got);
     if(document.querySelector('main h1').textContent!==s.title)throw Error('Title '+id);
     if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Horizontal overflow '+id);
     total++;
    }
   }
   return {total,maxMs};
  });
  console.log('ALL TASK RENDERS',result);
  assert.equal(result.total,2312);
  await page.goto('http://127.0.0.1:8766/#step/9303200');
  await page.waitForFunction(()=>document.querySelector('.step-meta')?.textContent.includes('9303200'));
  await page.screenshot({path:path.join(out,'full-late-story.png')});
  await page.goto('http://127.0.0.1:8766/#step/1602020');
  await page.waitForFunction(()=>document.querySelector('.step-meta')?.textContent.includes('1602020'));
  const event=page.locator('[data-event-source="src/app/story/event/sl_MuRenF.lua"]').first();
  await event.evaluate(el=>el.closest('details').open=true);await event.click();
  await page.waitForFunction(()=>document.querySelector('main').textContent.includes('通过了所有考验'));
  assert((await page.locator('main').textContent()).includes('剧情段 100'));
  await page.locator('[data-block="100"]').first().click();
  await page.screenshot({path:path.join(out,'full-event.png')});
  await page.goto('http://127.0.0.1:8766/#step/1101041');
  await page.waitForFunction(()=>document.querySelector('main h1')?.textContent==='将酒交给陈师傅');
  assert((await page.locator('main').textContent()).includes('成心作弄'));
  await page.locator('.section-title [data-source-index]').first().click();
  await page.locator('#source-dialog').waitFor({state:'visible'});await page.keyboard.press('Escape');
  await page.locator('[data-mode="raw"]').click();assert((await page.locator('.hint-box').textContent()).includes('#'));
  await page.locator('[data-mode="clean"]').click();
  await page.locator('#search').fill('9303260');
  await page.waitForFunction(()=>document.querySelectorAll('.search-result').length>0);
  assert((await page.locator('#directory').textContent()).includes('9303260'));
  await page.locator('#search').fill('');
  await page.goto('http://127.0.0.1:8766/#step/9303260');
  await page.waitForFunction(()=>document.querySelector('.step-meta')?.textContent.includes('9303260'));
  assert((await page.locator('main').textContent()).includes('未完待续'));
  const dl=page.waitForEvent('download');await page.locator('a[download]').first().click();assert((await dl).suggestedFilename().endsWith('.md'));
  await page.setViewportSize({width:390,height:844});
  for(const id of ['10001','1201011','1602020','4008060','9303200','9303260']){
   await page.goto('http://127.0.0.1:8766/#step/'+id);await page.waitForFunction(id=>document.querySelector('.step-meta')?.textContent.includes(id),id);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'Mobile overflow '+id);
  }
  await page.screenshot({path:path.join(out,'full-mobile.png')});
  await page.locator('#menu-button').click();assert(await page.locator('.sidebar').isVisible());
  await page.locator('[data-chapter="wyc"]').click();await page.waitForURL('**/#step/10001');
  await page.locator('.sidebar').waitFor({state:'hidden'});
  await page.goto('file://'+root+'/index.html#step/9303260');
  await page.waitForFunction(()=>document.querySelector('.step-meta')?.textContent.includes('9303260'));
  await page.goto('file://'+root+'/index.html#step/1602020');
  await page.waitForFunction(()=>document.querySelector('.step-meta')?.textContent.includes('1602020'));
  const offlineEvent=page.locator('[data-event-source="src/app/story/event/sl_MuRenF.lua"]').first();
  await offlineEvent.evaluate(el=>el.closest('details').open=true);await offlineEvent.click();
  await page.waitForFunction(()=>document.querySelector('main').textContent.includes('通过了所有考验'));
  assert.equal(await page.locator('#step-notes, [data-export-notes]').count(),0);assert.deepEqual(errors,[]);
  console.log('PASS: all 2312 pages, lazy chapter/event loading, event goto, exact dialogue DOM counts, source modal, modes, global search, latest ending, Markdown download, mobile menu/layout, offline chapter and event reading.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
