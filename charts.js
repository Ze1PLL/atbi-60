// Progress charts. Tan is always the standard, blue is always you.
const SOUNDS=[['th','TH','think, this'],['v','V','very'],['w','W','week'],['r','R','right'],['l','L','late'],['s','S and Z','see, zoo'],['sh','SH','she'],['ch','CH and J','change'],['t','T','time'],['d','D','day'],['p','P','park'],['b','B','bag'],['k','K','keep'],['g','G','good'],['f','F','fine'],['h','H','home'],['m','M','meet'],['n','N','name'],['ng','NG','coming']];
// Consonants a spelling stands for. Good enough to compare a target word with the word that was heard.
function consOf(w){
  w=w.toLowerCase().replace(/[^a-z]/g,'');if(!w||/^(one|once|hour|hours|two|who|whose|whole)$/.test(w))return{one:['w','n'],once:['w','n','s'],hour:[],hours:['s'],two:['t'],who:['h'],whose:['h','s'],whole:['h','l']}[w]||[];
  w=w.replace(/^kn/,'n').replace(/^wr/,'r').replace(/^wh/,'w').replace(/mb$/,'m').replace(/igh|ough(?=t)|augh(?=t)/g,'i').replace(/(en|ough|augh)$/,m=>m==='en'?'en':'of').replace(/(al)(k|f|m)/g,'a$2').replace(/ould/g,'ud').replace(/sten$/,'sen').replace(/stle$/,'sl').replace(/([tcs]i|ss?i)(?=on|ou|al\b)/g,'S').replace(/tch/g,'C').replace(/ture/g,'Ce').replace(/ch/g,'C').replace(/sh/g,'S').replace(/th/g,'T').replace(/ph/g,'f').replace(/ck/g,'k').replace(/dge|ge(?=$|s$|d$)/g,'C').replace(/j/g,'C').replace(/qu/g,'kw').replace(/x/g,'ks').replace(/c(?=[eiy])/g,'s').replace(/c/g,'k').replace(/ng$/,'N').replace(/ing/g,'iN').replace(/z/g,'s').replace(/([a-z])\1/g,'$1');
  const out=[];for(let i=0;i<w.length;i++){const c=w[i],nx=w[i+1]||'';if(c==='r'&&!/[aeiouy]/.test(nx))continue;if(c==='r'&&nx==='e'&&i+2>=w.length)continue;if(c==='w'&&!/[aeiouy]/.test(nx))continue;if(c==='h'&&i)continue;const k={T:'th',S:'sh',C:'ch',N:'ng'}[c]||(/[vwrlstdpbkgfhmn]/.test(c)?c:null);if(k)out.push(k)}
  return out;
}
// For every word: which of its consonants survived in what was heard?
function consTally(L,cmp){
  const t={},add=(k,ok)=>{(t[k]??=[0,0])[1]++;if(ok)t[k][0]++},missed=new Map(cmp.miss.map(m=>[m.i,m]));
  L.words.forEach((w,i)=>{const c=consOf(w.text),m=missed.get(i);if(!m)return c.forEach(k=>add(k,1));if(!m.heard)return;
    const h=consOf(m.heard),kept=c.map(k=>{const j=h.indexOf(k);if(j<0)return 0;h.splice(j,1);return 1});
    if(c.length>1&&!kept.some(Boolean))return; // a different word altogether says nothing about single sounds
    c.forEach((k,j)=>add(k,kept[j]))});return t;
}
const RHYTHM_REF=37; // the same measurement on a British synthetic voice reading the course lines
/* ---------- drawing ---------- */
let tipEl;
function tips(root){
  tipEl??=document.body.appendChild(Object.assign(document.createElement('div'),{className:'tip'}));
  const show=(e,x,y)=>{const[a,...b]=e.dataset.tip.split('\n');tipEl.replaceChildren(Object.assign(document.createElement('b'),{textContent:a}),...b.map(t=>Object.assign(document.createElement('span'),{textContent:t})));tipEl.style.display='grid';const r=tipEl.getBoundingClientRect();tipEl.style.left=Math.max(8,Math.min(innerWidth-r.width-8,x-r.width/2))+'px';tipEl.style.top=(y-r.height-14<60?y+18:y-r.height-14)+'px'};
  const hide=()=>tipEl.style.display='none';
  root.querySelectorAll('[data-tip]').forEach(e=>{e.setAttribute('tabindex',0);e.onpointermove=v=>show(e,v.clientX,v.clientY);e.onpointerleave=hide;e.onfocus=()=>{const r=e.getBoundingClientRect();show(e,r.left+r.width/2,r.top+Math.min(40,r.height/2))};e.onblur=hide});
}
function fit(el,draw){let w=0;const go=()=>{if(!el.isConnected)return fitRo.disconnect();if(el.clientWidth&&el.clientWidth!==w){w=el.clientWidth;el.innerHTML=draw(w);tips(el)}};const fitRo=new ResizeObserver(go);fitRo.observe(el);go()}
const nice=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
function byDay(rows,val){const m=new Map;rows.forEach(r=>{const v=val(r);if(v==null||!isFinite(v))return;const k=dayKey(r.t);(m.get(k)||m.set(k,[]).get(k)).push(v)});return[...m].map(([k,a])=>({k,v:mean(a),n:a.length})).slice(-30)}
// line by practice day, with either a named reference line or a target band
function lineSvg(W,pts,o){
  const H=o.h||230,l=38,r=o.ref?16:16,t=20,b=30,iw=W-l-r,ih=H-t-b,x=i=>l+(pts.length<2?iw/2:i*iw/(pts.length-1)),y=v=>t+ih*(1-(clamp(v,o.min,o.max)-o.min)/(o.max-o.min));
  const every=Math.ceil(pts.length/Math.max(2,Math.floor(iw/74)));
  let s=`<svg width="${W}" height="${H}" role="img" aria-label="${esc(o.label)}">`;
  if(o.band)s+=`<rect class="cband" x="${l}" width="${iw}" y="${y(o.band[1])}" height="${y(o.band[0])-y(o.band[1])}"/>`;
  o.ticks.forEach(v=>s+=`<line class="grid1" x1="${l}" x2="${W-r}" y1="${y(v)}" y2="${y(v)}"/><text x="${l-8}" y="${y(v)+5}" text-anchor="end">${v}</text>`);
  if(o.ref!=null)s+=`<line class="cref" x1="${l}" x2="${W-r}" y1="${y(o.ref)}" y2="${y(o.ref)}"/>`;
  s+=`<polyline class="cyou" points="${pts.map((p,i)=>x(i).toFixed(1)+','+y(p.v).toFixed(1)).join(' ')}"/>`;
  pts.forEach((p,i)=>{if((pts.length-1-i)%every===0)s+=`<text x="${clamp(x(i),l+16,W-22)}" y="${H-8}" text-anchor="middle">${nice(p.k)}</text>`;if(pts.length<16||i===pts.length-1)s+=`<circle class="cdot" cx="${x(i)}" cy="${y(p.v)}" r="5"/>`});
  const e=pts[pts.length-1];s+=`<text class="cval" x="${Math.min(x(pts.length-1),W-24)}" y="${Math.max(14,y(e.v)-12)}" text-anchor="middle">${o.f(e.v)}</text>`;
  const cw=pts.length<2?iw:iw/(pts.length-1);pts.forEach((p,i)=>s+=`<rect class="hit" x="${Math.max(l,x(i)-cw/2)}" y="${t}" width="${Math.min(cw,W-Math.max(l,x(i)-cw/2))}" height="${ih}" data-tip="${esc(`${o.f(p.v)} ${o.unit}\n${nice(p.k)}, ${p.n} recording${p.n>1?'s':''}${o.std?'\n'+o.std:''}`)}"/>`);
  return s+'</svg>';
}
function vowelSvg(W,P){
  const H=Math.min(460,Math.max(340,W*.6)),l=8,r=8,t=34,b=12,X=v=>l+(2700-clamp(v,600,2650))/(2700-540)*(W-l-r),Y=v=>t+(clamp(v,220,900)-200)/(920-200)*(H-t-b),G=P.filter(v=>v.clear);
  let s=`<svg width="${W}" height="${H}" role="img" aria-label="Vowel map, your vowels against standard RP"><rect class="cfield" x="${l}" y="${t}" width="${W-l-r}" height="${H-t-b}"/><text x="${l}" y="20">Tongue forward</text><text x="${W-r}" y="20" text-anchor="end">Tongue back</text><text x="${W/2}" y="20" text-anchor="middle">Mouth closed</text><text x="${W/2}" y="${H-b-8}" text-anchor="middle">Mouth open</text>`;
  G.forEach(v=>s+=`<line class="clink" x1="${X(v.f[1])}" y1="${Y(v.f[0])}" x2="${X(v.p[1])}" y2="${Y(v.p[0])}"/>`);
  P.forEach(v=>{if(FAR[v.k])s+=`<line class="cfar" x1="${X(v.f[1])}" x2="${X(FAR[v.k])}" y1="${Y(v.f[0])}" y2="${Y(v.f[0])}"/>`;s+=`<circle class="cstd" cx="${X(v.f[1])}" cy="${Y(v.f[0])}" r="6"/><text class="cname" x="${X(v.f[1])}" y="${Y(v.f[0])+(v.clear&&v.d[0]<0?23:-12)}" text-anchor="middle">${v.w}</text>`});
  G.forEach(v=>s+=`<circle class="cdot" cx="${X(v.p[1])}" cy="${Y(v.p[0])}" r="6"/><circle class="hit" cx="${X(v.p[1])}" cy="${Y(v.p[0])}" r="14" data-tip="${esc(`“${v.w}”: ${v.match}% match\n${vowelTip(v)}`)}"/>`);
  return s+'</svg>';
}
// The report uses the words you said, in the order you said them.
const vowelPlaced=t=>t&&placeVowels(t.v===2?t.m:cleanOld(t.m));
const vowelHead=P=>{const g=P.filter(v=>v.clear),w=[...g].sort((a,b)=>a.match-b.match)[0],ok=g.filter(v=>v.match>=85).length;return w.match>=85?`All ${g.length} clear vowels match standard RP`:`${ok} of ${g.length} vowels match standard RP`};
function vowelBars(P,play){return `<ul class="vbars">${P.map(v=>`<li><b>${v.w}</b><div class="vb"${v.clear?` data-tip="${esc(`${v.match}% match\n“${v.w}”, ${v.hint}`)}"`:''}>${v.clear?`<i style="width:${v.match}%"></i>`:''}</div><em>${v.clear?v.match+'%':'–'}</em><p>${vowelTip(v)}</p>${play?`<span class="row"><button data-me="${v.k}">Play mine</button><button data-rp="${v.k}">Hear it</button></span>`:''}</li>`).join('')}</ul>`}
const vowelNumbers=P=>numbers(['Word','Match','Mouth opening: RP','Yours','Tongue position: RP','Yours'],P.map(x=>[x.w,x.clear?x.match+'%':'unclear',x.f[0]+' Hz',x.clear?Math.round(x.p[0])+' Hz':'–',(FAR[x.k]?x.f[1]+' to '+FAR[x.k]:x.f[1])+' Hz',x.clear?Math.round(x.p[1])+' Hz':'–']));
const vowelNote='<p class="soft small">RP figures: J. C. Wells, 1962, male speakers, with your readings shifted for the size of your mouth. “Hood” and “who’d” are allowed anywhere between his figures and where modern speakers say them, shown as a tan line on the map. 85% or more counts as a match.</p>';
const numbers=(head,rows)=>`<details><summary>Show the numbers</summary><div class="scroll"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
const keyRow=(a='Standard RP',b='You')=>`<div class="key2"><span class="k1">${a}</span><span class="k2">${b}</span></div>`;
const empty=t=>`<p class="note">${t}</p>`;
function charts(root){
  const log=store.s.log,vt=store.s.vowels||[],v=vt[vt.length-1],P=vowelPlaced(v);
  const cons={};log.forEach(r=>{for(const k in r.c||{}){const a=cons[k]??=[0,0];a[0]+=r.c[k][0];a[1]+=r.c[k][1]}});const cs=SOUNDS.filter(s=>cons[s[0]]?.[1]>=3).map(s=>({s,p:100*cons[s[0]][0]/cons[s[0]][1],n:cons[s[0]][1]})).sort((a,b)=>a.p-b.p),worst=[...cs].sort((a,b)=>a.p-b.p)[0];
  const rh=byDay(log.filter(r=>r.w),r=>r.w[0]),sp=byDay(log.filter(r=>r.w),r=>r.w[1]),pr=byDay(log.filter(r=>r.w),r=>r.w[2]);
  const T={fall:[0,0,{}],rise:[0,0,{}],'fall-rise':[0,0,{}]};log.forEach(r=>{if(r.e&&T[r.e[0]]){const a=T[r.e[0]];a[1]++;if(r.e[1]===r.e[0])a[0]++;else a[2][r.e[1]]=(a[2][r.e[1]]||0)+1}});const tn=Object.entries(T).filter(x=>x[1][1]);
  const last=a=>a[a.length-1]?.v,few='Record a few lines and this chart will fill in.';
  root.innerHTML=`
  <section class="band"><div class="stack"><h2>${P?vowelHead(P):'Standard RP and your vowels'}</h2><p>${P?`Your vowel test from ${nice(dayKey(v.t))}. Each bar shows how closely your vowel matches RP. The dashed line is a perfect match.`:'Read eleven short words, twice each, to see how closely each vowel matches RP.'}</p>${P?vowelBars(P)+`<h3>Where your vowels sit</h3><p>The same words as a map of the mouth. The shorter the link between tan and blue, the closer you are.</p>${keyRow()}<div class="chart" data-c="v"></div>`:''}${v&&v.v!==2?'<p class="note">This test was taken before the measuring was improved, so words that were misread have been left out. Take it again for a more reliable report.</p>':''}<div class="row"><a class="btn go" href="#vowels">${P?'Take the vowel test again':'Take the vowel test'}</a></div>${P?vowelNumbers(P)+vowelNote:''}</div></section>
  <section class="band sky"><div class="stack"><h2>${worst&&worst.p<95?`${worst.s[1]} is the consonant to work on`:'Your consonants against the standard'}</h2><p>How often each consonant came through when your words were recognised. The dashed line is the standard: heard correctly every time.</p>${cs.length?`<ul class="cbars">${cs.map(c=>`<li data-tip="${esc(`${c.p.toFixed(0)}% heard correctly\n${c.s[1]}, as in ${c.s[2]}\n${c.n} chances so far`)}"><b>${c.s[1]}</b><div><i style="width:${c.p}%"></i></div><em>${c.p.toFixed(0)}%</em></li>`).join('')}</ul>`+numbers(['Consonant','Heard correctly','Chances','Standard'],cs.map(c=>[c.s[1],c.p.toFixed(0)+'%',c.n,'100%'])):empty('Record some lines in Chrome or Edge. Each consonant appears after you have said it three times.')}<p class="soft small">Worked out from the words speech recognition heard, so “think” heard as “sink” counts against TH. A slightly foreign sound that is still understood will not show here.</p></div></section>
  <section class="band"><div class="stack"><h2>${rh.length?(last(rh)<RHYTHM_REF*.8?'Your beats are still too even':last(rh)>RHYTHM_REF*1.5?'Your beats are more uneven than the standard':'Your rhythm is close to the British pattern'):'Your rhythm, day by day'}</h2><p>British English alternates long and short syllables. A higher number means more contrast between neighbours.</p>${rh.length?`<div class="key2"><span class="k3">British reading of the course lines: ${RHYTHM_REF}</span><span class="k2">You</span></div><div class="chart" data-c="r"></div>`+numbers(['Day','You','Standard','Recordings'],rh.map(p=>[nice(p.k),p.v.toFixed(0),RHYTHM_REF,p.n])):empty(few)}<p class="soft small">The standard is a British computer voice, measured the same way as you.</p></div></section>
  <section class="band sky"><div class="stack"><h2>Speed and pitch range</h2><p>The tan band is the comfortable range to aim for.</p>${sp.length?`<div class="two"><div><h3>Syllables a second</h3><div class="chart" data-c="s"></div></div><div><h3>Pitch range in semitones</h3><div class="chart" data-c="p"></div></div></div>`+numbers(['Day','Speed (aim 3.6 to 5.6)','Pitch range (aim 7 to 16)'],sp.map(p=>[nice(p.k),p.v.toFixed(1),(pr.find(q=>q.k===p.k)?.v??0).toFixed(1)])):empty(few)}</div></section>
  <section class="band"><div class="stack"><h2>Do your endings land?</h2><p>How often you ended a line on the tune it asks for. The dashed line is every time.</p>${tn.length?`<ul class="cbars">${tn.map(([k,a])=>{const p=100*a[0]/a[1],o=Object.entries(a[2]).sort((x,y)=>y[1]-x[1])[0],nm={fall:'Fall',rise:'Rise','fall-rise':'Fall-rise'}[k];return`<li data-tip="${esc(`${p.toFixed(0)}% on target\n${nm}, ${a[1]} line${a[1]>1?'s':''}${o?`\nUsual slip: ${o[0]==='level'?'staying level':'a '+o[0]}`:''}`)}"><b>${nm}</b><div><i style="width:${p}%"></i></div><em>${p.toFixed(0)}%</em></li>`}).join('')}</ul>`+numbers(['Tune','On target','Lines'],tn.map(([k,a])=>[k,a[0],a[1]])):empty(few)}</div></section>
  <section class="band sky"><div class="stack"><h2>Your marks over time</h2><label for="skill" style="max-width:280px">Skill<select id="skill"><option value="">All skills together</option>${DIMS.map(d=>`<option value="${d[0]}">${d[1]}</option>`).join('')}</select></label><div id="trend"></div></div></section>`;
  const c=k=>root.querySelector(`[data-c=${k}]`);tips(root);if(P)fit(c('v'),w=>vowelSvg(w,P));
  if(rh.length)fit(c('r'),w=>lineSvg(w,rh,{min:0,max:80,ticks:[0,20,40,60,80],ref:RHYTHM_REF,f:v=>v.toFixed(0),unit:'length contrast',std:'Standard '+RHYTHM_REF,label:'Rhythm by practice day'}));
  if(sp.length){fit(c('s'),w=>lineSvg(w,sp,{min:0,max:8,ticks:[0,2,4,6,8],band:[3.6,5.6],f:v=>v.toFixed(1),unit:'a second',std:'Aim for 3.6 to 5.6',label:'Speed by practice day'}));fit(c('p'),w=>lineSvg(w,pr,{min:0,max:24,ticks:[0,6,12,18,24],band:[7,16],f:v=>v.toFixed(0),unit:'semitones',std:'Aim for 7 to 16',label:'Pitch range by practice day'}))}
  const sel=root.querySelector('#skill'),tr=()=>{const k=sel.value,pts=byDay(log.filter(r=>r.n!=null),r=>k?r.m?.[k]:r.n),box=root.querySelector('#trend');if(!pts.length){box.innerHTML=empty(few);return}box.innerHTML='<div class="chart"></div>'+numbers(['Day','Average mark','Recordings'],pts.map(p=>[nice(p.k),p.v.toFixed(0),p.n]));fit(box.firstChild,w=>lineSvg(w,pts,{min:0,max:100,ticks:[0,25,50,75,100],f:v=>v.toFixed(0),unit:'out of 100',label:'Average mark by practice day'}))};sel.onchange=tr;tr();
}
/* ---------- the vowel test ---------- */
function wavOf(x){const b=new DataView(new ArrayBuffer(44+x.length*2)),t=(o,z)=>[...z].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt(0)));t(0,'RIFF');b.setUint32(4,36+x.length*2,true);t(8,'WAVEfmt ');b.setUint32(16,16,true);b.setUint16(20,1,true);b.setUint16(22,1,true);b.setUint32(24,16000,true);b.setUint32(28,32000,true);b.setUint16(32,2,true);b.setUint16(34,16,true);t(36,'data');b.setUint32(40,x.length*2,true);let m=.05;for(const v of x)m=Math.max(m,Math.abs(v));x.forEach((v,i)=>b.setInt16(44+i*2,v/m*30000,true));return new Blob([b],{type:'audio/wav'})}
function pageVowels(){
  const N=VOWELS.length,from=(r,i)=>(r*N+i)*SLOT+.1;
  main.innerHTML=`<section class="band sky"><div class="stack"><a href="#progress">Back to progress</a><h1>Vowel test</h1><p>Eleven words appear one at a time, then all eleven again. Say each one as soon as you see it, in your normal voice, and hold the vowel slightly. It takes 50 seconds. A quiet room matters more than a good microphone.</p></div></section><section class="band"><div class="stack"><p class="vword" aria-live="assertive">heed</p><p class="soft vhint">rhymes with need</p><div class="m"><i style="width:0"></i></div><div class="row"><button class="rec">Start the test</button><button id="hearv">Hear the words first</button></div><div class="live" hidden><canvas style="color:var(--brand)" aria-hidden="true"></canvas><b>0:00</b></div><div class="out" aria-live="polite"></div></div></section>`;
  const b=$('.rec',main),w=$('.vword'),h=$('.vhint'),bar=$('.m i',main),live=$('.live',main),out=$('.out',main);let stopped=false,on=false;
  const reset=()=>{w.textContent=VOWELS[0].w;h.textContent=VOWELS[0].hint};
  $('#hearv').onclick=()=>Voice.say(VOWELS.map(v=>v.w).join('. '),.8);
  b.onclick=async()=>{if(on){stopped=true;return Mic.active?.stop()}stopped=false;out.innerHTML='';b.disabled=true;live.hidden=false;reset();const total=2*N*SLOT;let tick;
    try{await Mic.start({max:total+.5,words:false,canvas:$('canvas',live),clock:$('b',live),onEnd:async({blob})=>{clearInterval(tick);on=false;b.textContent='Start the test';live.hidden=true;bar.style.width='0';if(!b.isConnected)return;if(stopped)return reset();
      w.textContent='Measuring…';h.textContent='';await new Promise(r=>setTimeout(r,40));const m={};let x,A;try{x=await toPcm(blob);A=analyse(x);if(A.ok)VOWELS.forEach((v,i)=>{const f=mergeTakes(...[0,1].map(r=>vowelOf(x,16000,A,from(r,i),from(r,i)+SLOT+.05)));if(f)m[v.k]=f})}catch{}
      if(!b.isConnected)return;const P=placeVowels(m),n=Object.keys(m).length;
      if(!P||n<8){reset();out.innerHTML=`<p class="note warn">Only ${n} of 11 words were clear both times, which is too few for a fair report. Move closer to the microphone, say each word as it appears and hold the vowel for a moment.</p>`;return}
      store.s.vowels=[...(store.s.vowels||[]),{t:Date.now(),v:2,m}].slice(-12);store.save();
      w.textContent='';h.textContent='';b.textContent='Take it again';
      out.innerHTML=`<div class="stack"><h2>${vowelHead(P)}</h2><p>The dashed line is a perfect match. Play each word to check what was measured.${n<11?' Words marked with a dash sounded different each time, so they were not judged.':''}</p>${vowelBars(P,true)}<h3>Where your vowels sit</h3>${keyRow()}<div class="chart"></div>${vowelNumbers(P)}${vowelNote}<a class="btn" href="#progress">See all my charts</a></div>`;
      tips(out);fit($('.chart',out),q=>vowelSvg(q,P));
      $$('[data-rp]',out).forEach(e=>e.onclick=()=>Voice.say(VOWELS.find(v=>v.k===e.dataset.rp).w,.85));
      $$('[data-me]',out).forEach(e=>e.onclick=()=>{Voice.stop();const i=VOWELS.findIndex(v=>v.k===e.dataset.me),r=vowelSpan(A,from(0,i),from(0,i)+SLOT)?0:1,u=URL.createObjectURL(wavOf(x.slice(Math.round((from(r,i)+.05)*16000),Math.round((from(r,i)+SLOT)*16000)))),a=new Audio(u);a.onended=()=>URL.revokeObjectURL(u);a.play().catch(()=>toast('Playback was blocked. Press Play mine again.'))})}});
      const t0=performance.now(),step=()=>{const s=(performance.now()-t0)/1000,k=Math.min(2*N-1,Math.floor(s/SLOT)),i=k%N;if(w.dataset.k!==String(k)){w.dataset.k=k;w.textContent=VOWELS[i].w;h.textContent=VOWELS[i].hint+(k<N?'':', second time')}bar.style.width=Math.min(100,100*s/total)+'%'};step();tick=setInterval(step,50);on=true;b.textContent='Stop'}
    catch(e){live.hidden=true;out.innerHTML=`<p class="note warn">${esc(micHelp(e))}</p>`}b.disabled=false};
}
if(typeof module!=='undefined')module.exports={consOf};
