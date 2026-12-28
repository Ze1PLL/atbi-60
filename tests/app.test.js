// Run: node tests/app.test.js   (needs Playwright with Chromium)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const ROOT=path.join(__dirname,'..'),TYPE={'.html':'text/html','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg'};
const E=require('../engine.js'),C=require('../course.js'),DAY=864e5;
const clip=id=>path.join(ROOT,'audio',id+'.mp3');

// Every script line must match itself, and every day and drill must be wired up.
for(const s of [...C.DAYS.flatMap(d=>d.lines),...C.DRILLS.flatMap(d=>d.lines),C.PASSAGE]){const t=E.parseLine(s).plain;assert.equal(E.compareWords(t,t).score,100,t)}
assert(C.DAYS.every(d=>C.DRILLS.some(x=>x.id===d.drill)));assert(C.DRILLS.every(x=>C.DAYS.some(d=>d.drill===x.id)));

const srv=http.createServer((q,r)=>{const f=path.join(ROOT,q.url==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>e?r.writeHead(404).end():r.writeHead(200,{'content-type':TYPE[path.extname(f)]||'text/plain'}).end(b))});
srv.listen(0,async()=>{
  const URL=`http://localhost:${srv.address().port}/`,b=await chromium.launch(),errs=[];
  const open=async(c,hash='',init)=>{const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));if(init)await p.addInitScript(init);await p.goto(URL+hash);await p.waitForFunction(()=>typeof store!=='undefined'&&document.querySelector('h1'));return p};
  const seed=(c,rows,extra='')=>c.addInitScript(`if(!localStorage.atbi60)localStorage.atbi60=JSON.stringify({epoch:0,done:{},steps:{},vowels:[],log:${JSON.stringify(rows)}${extra}})`);
  const row=(r,n,ago,k='line',m={tone:80,pauses:50})=>({t:Date.now()-ago*DAY,k,r,n,m,w:[30,4,8]});
  const T={
    async 'two tabs keep both sets of progress'(c){
      const p=await open(c),q=await open(c),mark=n=>`store.s.done[${n}]=1;store.save()`;await p.evaluate(mark(1));await q.evaluate(mark(2));
      const saved=()=>q.evaluate(()=>Object.keys(JSON.parse(localStorage.atbi60).done));assert.deepEqual(await saved(),['1','2']);
      await p.evaluate(()=>{store.s={...blank(),epoch:Date.now()};store.save()});await q.evaluate(()=>store.save());assert.deepEqual(await saved(),[],'an erase must stay erased');
    },
    async 'a failed save is reported'(c){
      const p=await open(c,'',()=>{Storage.prototype.setItem=()=>{throw new Error('full')}});await p.evaluate(()=>store.save());assert.match(await p.textContent('#toast'),/could not be saved/);
    },
    async 'a line is marked, and 70 decides the pass'(c){
      const p=await open(c);await p.setInputFiles('#line input[type=file]',clip('southern-2'));await p.waitForSelector('#line .big');
      const n=+await p.textContent('#line .big');assert(n>0);assert.match(await p.textContent('#line .res'),n>=70?/Passed/:/70 to pass/);
      const done=v=>p.evaluate(v=>{store.s.done={};store.s.steps[1]={w:1,s:75,p:1,e:1,b:50,l:{0:80,1:72,2:v}};store.save();render();return !!store.s.done[1]},v);
      assert.equal(await done(69),false);assert.equal(await done(70),true);
    },
    async 'weak spots come from older marks'(c){
      await seed(c,[row('1.0',40,2),row('1.1',90,2),row('2.0',60,1),row('2.1',30,0)]);const p=await open(c,'#day-3');
      assert.deepEqual(await p.evaluate(()=>weakSpots(3).map(x=>x.ref)),['1.0','2.0','pauses.0']);
      assert.match(await p.textContent('#vwhy'),/day 1.*40/);await p.setInputFiles('#weak input[type=file]',clip('southern-2'));await p.waitForSelector('#weak .big');assert.equal(await p.evaluate(()=>store.s.steps[3].v),1);
    },
    async 'no review before there is an older day'(c){await seed(c,[row('1.0',40,0)]);const p=await open(c,'#day-2');assert.equal(await p.locator('#weak').count(),0)},
    async 'checkpoint recordings: kept, protected, deleted'(c){
      const p=await open(c);await p.setInputFiles('#bench input[type=file]',clip('welsh-tour'));await p.waitForFunction(()=>/kept on this device/.test(document.querySelector('#toast').textContent)||/Record the line exactly/.test(document.querySelector('#bench').textContent));
      assert.equal(await p.evaluate(async d=>{const b=new Blob(['x']);await Takes.keep({day:20,t:Date.now()-2*d,n:50,blob:b});return Takes.keep({day:20,t:Date.now(),n:90,blob:b})},DAY),false);
      assert.deepEqual(await p.evaluate(async()=>(await Takes.all()).map(x=>[x.day,x.n>0])),[[1,true],[20,true]]);
      await p.evaluate(()=>location.hash='#progress');await p.waitForSelector('[data-play="1"]');await p.click('[data-play="1"]');await p.waitForFunction(()=>clip.duration>0);
      const d=p.locator('[data-del="20"]');await d.click();await p.waitForTimeout(150);assert.equal(await p.locator('[data-play]').count(),2,'one tap must not delete');await d.click();await p.waitForFunction(()=>document.querySelectorAll('[data-play]').length===1);
    },
    async 'listening: clips exist, answers score, day completes the step'(c){
      const p=await open(c);const ids=await p.evaluate(()=>[...CLIPS.map(x=>x[0]),...Object.keys(ACCENTS).map(a=>a+'-tour')]);assert.equal(ids.length,42);ids.forEach(i=>assert(fs.existsSync(clip(i)),i));
      const box=p.locator('#ear .clip');assert.equal(await box.count(),2);await box.nth(0).locator('[data-o="3"]').click();assert.match(await p.textContent('#toast'),/Press Play first/);
      for(const[i,o]of[[0,3],[1,4]]){await box.nth(i).locator('[data-p="1.25"]').click();await p.waitForFunction(()=>clip.currentTime>0);await box.nth(i).locator(`[data-o="${o}"]`).click()}
      assert.match(await box.nth(0).textContent(),/Yes\./);assert.match(await box.nth(1).textContent(),/It was/);
      assert.deepEqual(await p.evaluate(()=>[store.s.steps[1].e,store.s.log.map(r=>r.ok)]),[1,[1,0]]);
      await p.evaluate(()=>location.hash='#listen');await p.waitForSelector('#tour');assert.match(await p.textContent('#acc'),/Southern England: 1 of 6/);assert(await p.evaluate(()=>clip.paused),'leaving a page stops the clip');
      await p.evaluate(()=>location.hash='#day-52');await p.waitForFunction(()=>document.querySelectorAll('#ear [data-k]').length===6);await p.evaluate(()=>location.hash='#progress');await p.waitForSelector('#charts h2');
    },
    async 'nothing overflows a phone'(c){
      const p=await open(c);await p.setViewportSize({width:360,height:740});for(const h of ['today','day-52','listen','progress','practice','route'])assert.equal(await p.evaluate(async h=>{location.hash=h;await new Promise(r=>setTimeout(r,150));return document.documentElement.scrollWidth},h),360,h);
    },
    async 'Talk shows only where Claude does'(c){
      assert.equal(await (await open(c)).locator('nav a').count(),4);assert.equal(await (await open(c,'',()=>{window.claude={use:async()=>null}})).locator('nav a').count(),5);
    }
  };
  let bad=0;await Promise.all(Object.entries(T).map(async([name,f])=>{const c=await b.newContext();c.setDefaultTimeout(15000);try{await f(c);console.log('ok   '+name)}catch(e){bad++;console.log('FAIL '+name+'\n     '+e.message.split('\n').slice(0,6).join('\n     '))}await c.close()}));
  if(errs.length){bad++;console.log('page errors:',errs)}
  await b.close();srv.close();process.exitCode=bad?1:0;
});
