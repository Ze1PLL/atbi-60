// ATBI-60 speech engine. Runs entirely in the browser: no audio leaves this file.
// parseLine() turns a course line into syllables and a target tune.
// analyse() measures pitch, loudness, syllables and pauses. score() turns both into eight marks.
const clamp=(x,a=0,b=100)=>Math.max(a,Math.min(b,x));
const lerpPts=(x,p)=>{if(x<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(x<=p[i][0]){const[a,b]=p[i-1],[c,d]=p[i];return b+(d-b)*(x-a)/(c-a)}return p[p.length-1][1]};
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const sd=a=>{const m=mean(a);return Math.sqrt(mean(a.map(x=>(x-m)**2)))};
const pct=(a,p)=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y);return s[Math.min(s.length-1,Math.floor(p*s.length))]};

/* ---------- text ---------- */
// Syllable counts the spelling rule below gets wrong.
const SYL={the:1,every:2,everyone:3,everybody:4,everyones:3,comfortable:3,evening:2,evenings:2,business:2,different:2,differently:3,interesting:3,temperate:3,temperature:3,chocolate:2,something:2,someone:2,sometimes:2,somewhere:2,moment:2,being:2,going:2,doing:2,saying:2,idea:3,area:3,being:2,really:2,quiet:2,client:2,science:2,create:2,created:3,video:3,radio:3,rarely:2,barely:2,early:2,surely:2,sharply:2,slightly:2,completely:3,lovely:2,january:4,february:4,asked:1,helped:1,worked:1,locked:1,checked:1,learned:1,moved:1,liked:1,looked:1,talked:1,stopped:1,watched:1,turned:1,felt:1,used:1,planned:1,arrived:2,believe:2,people:2,little:2,middle:2,able:2,couple:2,simple:2,simpler:2,single:2,table:2,goose:1,evidence:3,somebody:3,nowhere:2,themselves:2,yourself:2,ourselves:2,maybe:2,safely:2,experience:4,opposite:3,visitors:3,serious:3,previous:3,curious:3,million:2,opinion:3,guildhall:2,sales:1,sale:1,serviced:2,manager:3,photographer:4,twentyfirst:3,noone:2,coming:2,having:2,leaving:2,poem:2,lion:2,quarter:2,layouts:2,o:1,oclock:2,mrs:2,mr:2,lets:1,theres:1,isnt:2,wouldnt:2,didnt:2,doesnt:2,couldnt:2,shouldnt:2,hasnt:2,hadnt:2,havent:2,wasnt:2,werent:1,dont:1,wont:1,cant:1,arent:1,hour:1,our:1,ours:1,barbecue:3,clothes:1,vowels:2,towel:2,power:2,flower:2,shower:2,tower:2,higher:2,layer:2,player:2,buyer:2,quicker:2,cheaper:2,tired:1,wired:1,fire:1,file:1,while:1,pleasure:2,measure:2,passport:2,proof:1,anything:3,anyone:3,anywhere:3,microwave:3,homework:2,someones:2,careful:2,forever:3,house:1,course:1,voice:1,wednesday:2,vegetable:3,usually:4,actually:4,meanwhile:2,nineteen:2,theyre:1,youre:1,were:1,whos:1,ive:1,youve:1,weve:1,theyve:1,itll:2,youll:1,ill:1,well:1,theyd:1,wed:1,id:1,wheres:1,whats:1,thats:1,its:1,im:1,shes:1,hes:1,says:1,said:1,league:1,queue:1,village:2,sharpen:2,priya:2,project:2,evenly:3};
function syllables(w){
  w=w.toLowerCase().replace(/[^a-z]/g,''); if(!w)return 0; if(SYL[w])return SYL[w];
  let s=w.replace(/(?:[^laeiouy]es|[^tdaeiouy]ed|[^l]e)$/,m=>m[0]).replace(/^y/,''); 
  if(/[sxzcg]es$|(sh|ch)es$/.test(w)) s=w;
  if(/[^aeiouy]le[sd]?$/.test(w)) s=w.replace(/[sd]$/,'');
  else if(/[aeiouy]le$/.test(w)) s=w.slice(0,-1);
  let n=(s.match(/[aeiouy]+/g)||[]).length;
  if(/(ia|io|iu)(?!n)/.test(w)&&!/(tia|cia|tio|sio)/.test(w)) n++;
  return Math.max(1,n);
}
function parseLine(src){
  const tone={f:'fall',r:'rise',v:'fall-rise'}[src[0]]||'fall';
  const body=/^[frv]:/.test(src)?src.slice(2).trim():src;
  const words=[],syl=[]; let chunk=0;
  for(const tok of body.split(/\s+/)){
    if(tok==='|'){ if(words.length){words[words.length-1].pause=true;chunk++;} continue; }
    const marks=[]; let clean=''; for(const ch of tok){ if(ch==='*'||ch==='^') marks.push({at:clean.length,lvl:ch==='^'?2:1}); else clean+=ch; }
    // hyphenated words are counted part by part
    const cnt=clean.split('-').reduce((n,p)=>n+syllables(p),0)||1;
    const W={text:clean,i:words.length,chunk,from:syl.length,marks,n:cnt};
    for(let k=0;k<cnt;k++) syl.push({w:W.i,k,s:0,chunk});
    for(const m of marks){
      const pre=clean.slice(0,m.at); let k=pre?Math.max(1,(pre.toLowerCase().match(/[aeiouy]+/g)||[]).length):0;
      if(/^[^a-z]*$/i.test(pre)) k=0; k=Math.min(k,cnt-1);
      syl[W.from+k].s=Math.max(syl[W.from+k].s,m.lvl);
    }
    words.push(W);
  }
  const plain=words.map(w=>w.text).join(' ');
  let tonic=-1; syl.forEach((s,i)=>{if(s.s===2)tonic=i});
  syl.forEach((s,i)=>{ s.last=i===syl.length-1||syl[i+1].chunk!==s.chunk; s.d=[.75,1.25,1.6][s.s]*(s.last?1.35:1); });
  return {src,tone,words,syl,plain,tonic,tune:targetTune(syl,tone),pauses:words.filter(w=>w.pause).length};
}
// Target pitch in semitones around the speaker's own middle, two points (start, end) per syllable.
function targetTune(syl,tone){
  const out=[]; const last=syl.length?syl[syl.length-1].chunk:0;
  for(let c=0;c<=last;c++){
    const idx=syl.map((s,i)=>i).filter(i=>syl[i].chunk===c); if(!idx.length)continue;
    let t=-1; idx.forEach(i=>{if(syl[i].s===2)t=i}); if(t<0) t=[...idx].reverse().find(i=>syl[i].s)??idx[idx.length-1];
    const shape=c===last?tone:'cont'; const end=idx[idx.length-1];
    idx.forEach((i,j)=>{
      const decl=1.2-2.2*j/Math.max(1,idx.length-1); let a,b;
      if(i<t){a=b=decl+(syl[i].s?2.2:-.4)}
      else{
        const p=(i-t)/(end-t+1), q=(i-t+1)/(end-t+1);
        const f={fall:x=>x<.25?3.5:3.5-8*(x-.25)/.75, rise:x=>-2+6.5*x, 'fall-rise':x=>x<.6?3.5-6.5*x/.6:-3+4.5*(x-.6)/.4, cont:x=>x<.4?2.6:2.6-2.6*(x-.4)/.6}[shape];
        a=f(p); b=f(q);
      }
      out[i]=[a,b];
    });
  }
  return out;
}

/* ---------- signal ---------- */
function analyse(x,sr=16000){
  const hop=sr/100, W=sr/40, N=Math.max(0,Math.floor((x.length-W)/hop));
  if(N<30) return {ok:false,why:'short'};
  const db=new Float32Array(N), hf=new Float32Array(N);
  for(let f=0;f<N;f++){let e=0,h=0;const o=f*hop;for(let i=1;i<W;i++){const v=x[o+i],d=v-.95*x[o+i-1];e+=v*v;h+=d*d}db[f]=10*Math.log10(e/W+1e-10);hf[f]=10*Math.log10(h/W+1e-10)}
  const all=Array.from(db), floor=pct(all,.08), peak=pct(all,.97);
  if(peak<-52) return {ok:false,why:'quiet',peak};
  const gate=Math.max(peak-30,Math.min(floor+8,peak-12));
  // speech mask: fill gaps under 120 ms, drop blips under 50 ms
  const sp=all.map(v=>v>gate?1:0); fillRuns(sp,0,12); fillRuns(sp,1,5);
  const a=sp.indexOf(1), b=sp.lastIndexOf(1); if(a<0||b-a<20) return {ok:false,why:'nospeech'};
  const clipped=x.reduce((n,v)=>n+(Math.abs(v)>.985?1:0),0)/x.length;
  const pitch=trackPitch(x,sr,hop,N,sp,db,gate);
  const voiced=[]; for(let f=a;f<=b;f++) if(pitch[f]) voiced.push(pitch[f]);
  const med=pct(voiced,.5)||150, st=Array.from(pitch,p=>p?12*Math.log2(p/med):null);
  // syllable nuclei: voiced loudness peaks with a dip either side (after de Jong & Wempe)
  const sm=all.map((_,i)=>{let s=0,w=0;for(let k=-3;k<=3;k++){const j=i+k;if(j>=0&&j<N){const g=4-Math.abs(k);s+=all[j]*g;w+=g}}return s/w});
  let pk=[]; for(let f=Math.max(1,a);f<Math.min(N-1,b+1);f++) if(sm[f]>=sm[f-1]&&sm[f]>sm[f+1]&&sm[f]>gate+4){let v=0;for(let k=-3;k<=3;k++)if(pitch[f+k])v++;if(v>=3)pk.push(f)}
  let changed=true; while(changed){changed=false;for(let i=1;i<pk.length;i++){let lo=Infinity;for(let f=pk[i-1];f<=pk[i];f++)lo=Math.min(lo,sm[f]);
    if(Math.min(sm[pk[i-1]],sm[pk[i]])-lo<1.8||pk[i]-pk[i-1]<7){pk.splice(sm[pk[i-1]]<sm[pk[i]]?i-1:i,1);changed=true;break}}}
  const nuclei=pk.map((f,i)=>{
    let l=i?pk[i-1]:a,r=i<pk.length-1?pk[i+1]:b,lf=l,rf=r,lo=1e9;
    for(let g=f;g>=l;g--){if(!sp[g]){lf=g;break}if(sm[g]<lo){lo=sm[g];lf=g}} lo=1e9;
    for(let g=f;g<=r;g++){if(!sp[g]){rf=g;break}if(sm[g]<lo){lo=sm[g];rf=g}}
    const ps=[];for(let g=lf;g<=rf;g++)if(st[g]!=null)ps.push(st[g]);
    return {f,t:f/100,db:sm[f],dur:(rf-lf)/100,a:lf,b:rf,st:ps.length?pct(ps,.8):null,stMid:ps.length?pct(ps,.5):null};
  });
  const pauses=[]; for(let f=a,s=-1;f<=b;f++){if(!sp[f]){if(s<0)s=f}else if(s>=0){if(f-s>=18)pauses.push({a:s/100,b:f/100,d:(f-s)/100});s=-1}}
  const zp=z(nuclei.map(n=>n.st??0)),zd=z(nuclei.map(n=>n.db)),zl=z(nuclei.map(n=>n.dur));
  nuclei.forEach((n,i)=>n.prom=.4*zp[i]+.3*zd[i]+.3*zl[i]);
  const dur=(b-a+1)/100, pt=pauses.reduce((s,p)=>s+p.d,0), talk=dur-pt;
  const vst=[]; const vdb=[]; for(let f=a;f<=b;f++) if(st[f]!=null){vst.push(st[f]);vdb.push(db[f])}
  // consonant energy: brightness of unvoiced speech frames against the vowels
  const un=[]; for(let f=a;f<=b;f++) if(sp[f]&&!pitch[f]) un.push(hf[f]);
  return {ok:true,N,a:a/100,b:b/100,dur,talk,pauses,nuclei,st,db:all,med,peak,floor,gate,clipped,noisy:peak-floor<14,
    rate:talk?nuclei.length/talk:0, range:pct(vst,.93)-pct(vst,.07), pitchSd:sd(vst), loudSd:sd(nuclei.map(n=>n.db)),
    crisp:un.length>5?pct(un,.8)-pct(vdb,.5):-40, voicedShare:vst.length/Math.max(1,talk*100)};
}
const z=a=>{const m=mean(a),s=sd(a)||1;return a.map(x=>(x-m)/s)};
function fillRuns(m,val,max){for(let i=0;i<m.length;){let j=i;while(j<m.length&&m[j]===m[i])j++;if(m[i]===val&&j-i<max&&i>0&&j<m.length)for(let k=i;k<j;k++)m[k]=1-val;i=j}}
function trackPitch(x,sr,hop,N,sp,db,gate){
  // half-rate autocorrelation, 65 to 420 Hz
  const n2=x.length>>1, y=new Float32Array(n2); let lp=0; for(let i=0;i<n2;i++){lp+=.45*((x[2*i]+x[2*i+1])/2-lp);y[i]=lp}
  const r2=sr/2,h=hop/2,W=Math.round(r2*.04),lo=Math.floor(r2/420),hi=Math.ceil(r2/65),out=new Float32Array(N),ac=new Float32Array(hi+2);
  for(let f=0;f<N;f++){ if(!sp[f])continue; const o=Math.round(f*h); if(o+W+hi+2>=n2)break;
    let best=0; for(let L=lo;L<=hi+1;L++){let c=0,e1=0,e2=0;for(let i=0;i<W;i+=2){const p=y[o+i],q=y[o+i+L];c+=p*q;e1+=p*p;e2+=q*q}ac[L]=c/Math.sqrt(e1*e2+1e-12);if(ac[L]>best)best=ac[L]}
    if(best<.55)continue;
    for(let L=lo+1;L<=hi;L++) if(ac[L]>.88*best&&ac[L]>=ac[L-1]&&ac[L]>=ac[L+1]){const d=ac[L-1]-2*ac[L]+ac[L+1];out[f]=r2/(L+(d?(ac[L-1]-ac[L+1])/(2*d):0));break}
  }
  const v=Array.from(out).filter(Boolean), m=pct(v,.5);
  for(let f=0;f<N;f++) if(out[f]){const s=12*Math.log2(out[f]/m); if(Math.abs(s)>13) out[f]=0;}
  const o2=out.slice(); for(let f=2;f<N-2;f++) if(out[f]){const w=[out[f-2],out[f-1],out[f],out[f+1],out[f+2]].filter(Boolean); if(w.length<3)o2[f]=0; else o2[f]=pct(w,.5)}
  return o2;
}

/* ---------- words ---------- */
const NUM='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const TENS={30:'thirty',40:'forty',50:'fifty',60:'sixty',70:'seventy',80:'eighty',90:'ninety'};
const HOMO={there:'their',theyre:'their',to:'to',too:'to',two:'to',four:'for',right:'write',your:'youre',its:'its',by:'by',buy:'by',bye:'by',hear:'here',week:'weak',whether:'weather',one:'won',meat:'meet',sun:'son',whos:'whose',no:'know',our:'our',hour:'our',ok:'okay',alright:'allright',gonna:'goingto',wanna:'wantto',ate:'eight',sea:'see',peace:'piece',brake:'break',wait:'weight',sale:'sail',sales:'sails'};
function normWords(t){
  t=t.toLowerCase().replace(/[’‘]/g,"'").replace(/£\s?(\d+)/g,'$1 pounds').replace(/(\d+)%/g,'$1 per cent').replace(/\bpercent\b/g,'per cent').replace(/\ball right\b/g,'alright').replace(/(\d),(\d)/g,'$1$2').replace(/(\d+):(\d+)/g,'$1 $2').replace(/-/g,' ');
  t=t.replace(/\b(i|you|we|they|he|she|it|that|there|who|what|where|let) (am|are|is|have|will|would|had|us)\b/g,(m,p,v)=>({am:p+"'m",are:p+"'re",is:p+"'s",have:p+"'ve",will:p+"'ll",would:p+"'d",had:p+"'d",us:p==='let'?"let's":m})[v]);
  t=t.replace(/\b(is|are|was|were|do|does|did|has|have|had|could|would|should) not\b/g,"$1n't").replace(/\b(cannot|can not)\b/g,"can't").replace(/\bwill not\b/g,"won't");
  return (t.match(/[a-z0-9']+/g)||[]).flatMap(w=>{w=w.replace(/'/g,'');if(/^\d+(st|nd|rd|th)?$/.test(w)){const n=parseInt(w);if(/\D/.test(w))return[{1:'first',2:'second',3:'third',4:'fourth',5:'fifth',6:'sixth'}[n]||w];return numWords(n)}return w?[w]:[]});
}
function numWords(n){if(n<=20)return[NUM[n]];if(n<100)return n%10?[TENS[n-n%10]||'twenty',NUM[n%10]]:[TENS[n]];if(n<1000)return[NUM[Math.floor(n/100)],'hundred',...(n%100?numWords(n%100):[])];if(n<1e6)return[...numWords(Math.floor(n/1000)),'thousand',...(n%1000?numWords(n%1000):[])];return[String(n)]}
const key=w=>{w=HOMO[w]||w;return w.replace(/z(e|ed|es|ing|ation)$/,'s$1').replace(/our(s|ed|ing|ite)?$/,'or$1')};
function compareWords(target,heard){
  const T=[],W=target.split(/\s+/);
  for(let i=0;i<W.length;i++){let w=W[i],n=normWords(w);const at=i,two=W[i+1]&&normWords(w+' '+W[i+1]);
    if(two&&two.length<n.length+normWords(W[i+1]).length){w+=' '+W[++i];n=two} // "it is" is compared as "it's", like the heard text
    n.forEach(k=>T.push({k:key(k),i:at,w}))}
  const H=normWords(heard).map(k=>({k:key(k),w:k})), n=T.length,m=H.length;
  const D=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>i?j?0:i:j));
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)D[i][j]=Math.min(D[i-1][j-1]+(T[i-1].k===H[j-1].k?0:1),D[i-1][j]+1,D[i][j-1]+1);
  const miss=[],extra=[]; let i=n,j=m,good=0;
  while(i||j){
    if(i&&j&&D[i][j]===D[i-1][j-1]+(T[i-1].k===H[j-1].k?0:1)){if(T[i-1].k===H[j-1].k)good++;else miss.unshift({i:T[i-1].i,w:T[i-1].w,heard:H[j-1].w});i--;j--}
    else if(i&&D[i][j]===D[i-1][j]+1){miss.unshift({i:T[i-1].i,w:T[i-1].w,heard:''});i--}
    else{extra.unshift(H[j-1].w);j--}
  }
  // small function words carry less weight, because recognisers often guess at them
  const weak=/^(a|an|the|to|of|and|for|in|on|at|is|it|as)$/i, wt=w=>weak.test(w.replace(/\W/g,''))?.4:1;
  const tot=T.reduce((s,t)=>s+wt(t.w),0)||1, lost=miss.reduce((s,t)=>s+wt(t.w),0)+extra.length*.35;
  return {score:clamp(100*(1-lost/tot)),miss,extra,good,total:n};
}

/* ---------- marks ---------- */
const DIMS=[
 ['tone','Tone','How your voice lands: falling, rising or fall-rise'],
 ['rhythm','Rhythm','Long strong beats, short weak ones, at a natural pace'],
 ['accuracy','Accuracy','Whether the words were heard as intended'],
 ['articulation','Articulation','Whether every syllable and consonant came through'],
 ['modulation','Modulation','How much your pitch and volume move'],
 ['pauses','Pauses','Breaks in the right places, for the right length'],
 ['stress','Stress','Whether the right syllables stood out'],
 ['pattern','Pattern','How closely your whole melody follows the tune']
];
// monotonic match of heard syllables to script syllables, on pause-free time
function alignSyl(A,L){
  const gone=t=>A.pauses.reduce((s,p)=>s+(t>=p.b?p.d:t>p.a?t-p.a:0),0);
  const pos=A.nuclei.map(n=>(n.t-A.a-gone(n.t))/A.talk); let c=0; const tot=L.syl.reduce((s,q)=>s+q.d,0);
  const exp=L.syl.map(q=>{const p=(c+q.d*.5)/tot;c+=q.d;return p}); const n=exp.length,m=pos.length,K=.6/n;
  const D=Array.from({length:n+1},()=>new Float64Array(m+1)); for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)if(i||j)D[i][j]=Math.min(i&&j?D[i-1][j-1]+Math.abs(exp[i-1]-pos[j-1]):Infinity,i?D[i-1][j]+K:Infinity,j?D[i][j-1]+K:Infinity);
  const map=new Array(n).fill(-1); let i=n,j=m; while(i&&j){if(Math.abs(D[i][j]-(D[i-1][j-1]+Math.abs(exp[i-1]-pos[j-1])))<1e-9){map[i-1]=j-1;i--;j--}else if(Math.abs(D[i][j]-(D[i-1][j]+K))<1e-9)i--;else j--}
  return {map,exp,pos,gone};
}
function ending(A,from){
  const end=Math.round(A.b*100); const s=[]; for(let f=Math.max(0,from);f<=end;f++) if(A.st[f]!=null) s.push(A.st[f]);
  if(s.length<8) return null; const k=Math.max(2,Math.floor(s.length*.12)), hi=pct(s.slice(0,Math.ceil(s.length*.6)),.9), e=mean(s.slice(-k)), lo=pct(s,.06), start=mean(s.slice(0,k));
  const loAt=s.findIndex(v=>v<=lo+.2)/s.length, drop=hi-Math.min(lo,e), rise=e-lo;
  const kind=rise>=1.8&&drop>=2.2&&loAt>.2&&hi-e>-1.5?'fall-rise':e-start>=1.8||(rise>=2&&loAt<=.35)?'rise':hi-e>=2?'fall':'level';
  return {kind,drop,rise,net:e-start};
}
const toneScore=(e,t)=>t==='fall'?clamp(lerpPts(e.drop,[[0,35],[2,60],[4,85],[6,97]])-lerpPts(e.rise,[[1,0],[4,50]])):t==='rise'?clamp(lerpPts(Math.max(e.net,e.rise*.8),[[-3,25],[0,42],[2,70],[4,90],[6,98]])):clamp(.5*lerpPts(e.drop,[[0,30],[2,70],[4,97]])+.5*lerpPts(e.rise,[[0,30],[1.2,70],[2.5,97]]));
function npvi(A){
  // variability of neighbouring syllable lengths, within phrases
  const v=[]; for(let i=2;i<A.nuclei.length;i++){const a=A.nuclei[i-2].t,b=A.nuclei[i-1].t,c=A.nuclei[i].t;if(A.pauses.some(p=>p.a>a&&p.b<c))continue;const x=b-a,y=c-b;v.push(200*Math.abs(x-y)/(x+y))}
  return v.length>=2?mean(v):null;
}
function score(A,L,heard){
  // heard: {text, conf} or null when nothing could be transcribed. L: parsed line, or null for free speech.
  const S={},say={}; let endKind=null; const words=heard?.text?.trim()?heard:null; let cmp=null,al=null,weak=[];
  const n=A.nuclei.length;
  const pace=lerpPts(A.rate,L?[[1.5,30],[2.8,70],[3.6,95],[5.6,97],[7,65],[8.5,40]]:[[1.5,35],[2.8,72],[3.6,95],[5.6,97],[7,62],[8.5,40]]);
  const paceSay=A.rate<2.9?'slow and careful':A.rate>6.2?'rushed':'a natural pace';
  const pv=npvi(A);
  if(n>=4&&pv!=null){S.rhythm=.6*lerpPts(pv,[[10,35],[25,62],[38,85],[50,96],[80,92],[110,65]])+.4*pace;
    say.rhythm=(pv<28?'Your syllables are all about the same length. Shorten the small words.':'Good contrast between long and short syllables.')+` Speed: ${paceSay}, ${A.rate.toFixed(1)} syllables a second.`}
  const mod=.75*lerpPts(A.range,[[1.5,30],[4,58],[6.5,82],[9,95],[16,97],[22,75]])+.25*lerpPts(A.loudSd,[[.5,40],[2,70],[4,95]]);
  S.modulation=mod; say.modulation=`Your pitch moved over ${A.range.toFixed(0)} semitones. `+(A.range<5?'That can sound flat. Aim for 7 or more.':A.range<7?'Lift the key words a little higher.':'That is lively and easy to listen to.');
  if(L){
    al=alignSyl(A,L);
    if(words){cmp=compareWords(L.plain,words.text);S.accuracy=cmp.score;
      say.accuracy=cmp.miss.length?'Not heard as written: '+cmp.miss.slice(0,4).map(m=>`“${m.w.replace(/[.,?!]/g,'')}”`+(m.heard?` (heard “${m.heard}”)`:' (missed)')).join(', ')+'.':'Every word was heard as written.'}
    // stress: does each strong syllable beat its weak neighbours?
    let win=0,tot=0; const P=L.syl.map((s,i)=>al.map[i]<0?null:A.nuclei[al.map[i]].prom);
    L.syl.forEach((s,i)=>{if(!s.s)return;let w=0,t=0;L.syl.forEach((q,j)=>{if(q.s||Math.abs(i-j)>3||q.chunk!==s.chunk)return;t++;const a=P[i]??-1.2,b=P[j]??-1.2;w+=a>b+.05?1:a<b-.05?0:.5});if(t){const wg=s.s===2?1.5:1;win+=wg*w/t;tot+=wg;if(w/t<.45)weak.push(s.w)}});
    if(tot&&n>=2){const r=win/tot;S.stress=lerpPts(r,[[.3,30],[.5,50],[.7,76],[.85,92],[1,98]]);
      weak=[...new Set(weak)];say.stress=weak.length?'Give more weight to '+weak.slice(0,3).map(i=>`“${L.words[i].text.replace(/[.,?!]/g,'')}”`).join(', ')+'.':'The right syllables stood out.'}
    const ti=L.tonic>=0?al.map[L.tonic]:-1; const from=ti>=0?A.nuclei[ti].a:Math.round((A.b-.6)*100); const e=ending(A,Math.min(from,Math.round((A.b-.35)*100)));
    const name={fall:'falling',rise:'rising','fall-rise':'fall-rise',level:'level'};
    if(e){endKind=e.kind;S.tone=toneScore(e,L.tone);say.tone=e.kind===L.tone?`You ended with a clear ${name[e.kind]} tone, as the line needs.`:S.tone>=72?`Close to the ${name[L.tone]} tone this line needs. Make it a little bigger.`:`You ended with a ${name[e.kind]} tone. This line needs a ${name[L.tone]} one.`}
    const X=[],Y=[]; L.syl.forEach((s,i)=>{const k=al.map[i];if(k>=0&&A.nuclei[k].stMid!=null){const nu=A.nuclei[k],h=[];for(let f=nu.a;f<=nu.b;f++)if(A.st[f]!=null)h.push(A.st[f]);const m=h.length>>1;if(m>1){X.push(L.tune[i][0],L.tune[i][1]);Y.push(mean(h.slice(0,m)),mean(h.slice(m)))}}});
    if(X.length>=6){const r=corr(X,Y);S.pattern=lerpPts(r,[[-.3,30],[0,46],[.3,68],[.55,86],[.8,97]])*Math.min(1,.7+.3*A.range/5);say.pattern=r>.5?'Your melody follows the target tune closely.':r>.2?'The general shape is there. Exaggerate the rise and fall.':'Your melody goes its own way. Listen again and hum it first.'}
    else if(e&&S.tone!=null&&L.syl.length<4){S.pattern=S.tone;say.pattern='On a line this short, the pattern is simply the ending tone.'}
    // pauses at the marked bars
    const spots=[];let c=0;const totd=L.syl.reduce((s,q)=>s+q.d,0);L.syl.forEach((s,i)=>{c+=s.d;if(s.last&&i<L.syl.length-1)spots.push(c/totd)});
    const got=A.pauses.map(p=>({...p,x:(p.a-A.a-al.gone(p.a))/A.talk,used:false})); let hit=0; const tol=Math.max(.09,1.6/L.syl.length);
    spots.forEach(x=>{const g=got.filter(p=>!p.used).sort((p,q)=>Math.abs(p.x-x)-Math.abs(q.x-x))[0];if(g&&Math.abs(g.x-x)<tol){g.used=true;hit++}});
    const stray=got.filter(p=>!p.used&&p.d>=.25),long=got.filter(p=>p.used&&p.d>1.3).length;
    S.pauses=clamp((spots.length?45+53*hit/spots.length:97)-stray.length*14-long*8,20);
    say.pauses=spots.length?`You paused at ${hit} of ${spots.length} marked place${spots.length>1?'s':''}`+(stray.length?`, with ${stray.length} extra break${stray.length>1?'s':''}.`:'.'):stray.length?`${stray.length} break${stray.length>1?'s':''} in a line that should flow in one breath.`:'One smooth breath, as it should be.';
    const cover=n/L.syl.length, sc=lerpPts(cover,[[.35,30],[.6,68],[.78,92],[1.12,96],[1.4,70],[1.8,45]]);
    S.articulation=blend([[sc,.5],[lerpPts(A.crisp,[[-34,45],[-24,72],[-14,95]]),.25],[words?.conf>0?lerpPts(words.conf,[[.4,40],[.75,78],[.92,97]]):null,.25]]);
    say.articulation=cover<.68?`About ${n} of ${L.syl.length} syllables were distinct. Slow down and open your mouth more.`:cover>1.35?'Extra syllables crept in. Avoid adding vowels after final consonants.':A.crisp<-26?'Syllables are clear. Make the final consonants crisper.':'Syllables and consonants came through clearly.';
  } else {
    // free speech: no script, so judge shape rather than match
    const bounds=[A.a,...A.pauses.filter(p=>p.d>=.25).flatMap(p=>[p.a,p.b]),A.b],ph=[];for(let i=0;i<bounds.length;i+=2)ph.push([bounds[i],bounds[i+1]]);
    const E=ph.filter(p=>p[1]-p[0]>.4).map(([p,q])=>{const s=[];for(let f=Math.round(p*100);f<=q*100&&f<A.N;f++)if(A.st[f]!=null)s.push(A.st[f]);if(s.length<15)return null;const t=s.slice(-Math.min(45,Math.ceil(s.length*.5))),k=Math.max(2,t.length>>2);return{move:mean(t.slice(-k))-pct(t,.85),up:mean(t.slice(-k))-pct(t,.1),range:pct(s,.93)-pct(s,.07),slope:mean(s.slice(-k))-mean(s.slice(0,Math.ceil(s.length/3)))}}).filter(Boolean);
    if(E.length){const clear=E.filter(e=>e.move<-2.2||e.up>2.2).length/E.length;S.tone=lerpPts(clear,[[0,40],[.4,68],[.75,92],[1,97]]);const falls=E.filter(e=>e.move<-2.2&&e.up<2.2).length;say.tone=`${falls} of ${E.length} phrases ended with a clear fall. `+(clear<.5?'Land your endings more firmly.':'Your endings sound decided.');
      const shaped=E.filter(e=>e.range>=4&&e.slope<1).length/E.length;S.pattern=lerpPts(shaped,[[0,42],[.4,68],[.8,93],[1,97]]);say.pattern=shaped<.5?'Start each phrase higher and let it drift down.':'Your phrases start high and settle, which is the natural English shape.'}
    if(n>=8){const pr=A.nuclei.map(x=>x.prom),c=mean([...pr].sort((a,b)=>b-a).slice(0,Math.ceil(n/3)))-mean([...pr].sort((a,b)=>a-b).slice(0,Math.ceil(n/3)));const lv=.5*lerpPts(A.loudSd,[[1,40],[2.5,75],[4.5,96]])+.5*lerpPts(sd(A.nuclei.map(x=>x.st??0)),[[.6,40],[1.5,75],[2.6,96]]);S.stress=lv;say.stress=lv<65?'Your key words are not standing out. Pick one word per phrase and lift it.':'Key words stand out from the rest.'}
    const share=1-A.talk/A.dur,run=n/Math.max(1,ph.length),longP=A.pauses.filter(p=>p.d>1.6).length;
    if(A.dur>5){S.pauses=clamp(.5*lerpPts(run,[[2,45],[5,85],[8,97],[16,92],[28,60],[45,40]])+.5*lerpPts(share,[[.02,45],[.1,85],[.18,97],[.3,88],[.45,55]])-longP*6,20);say.pauses=`${A.pauses.length} pause${A.pauses.length===1?'':'s'}, about ${run.toFixed(0)} syllables between breaks. `+(run<5?'Try to link more words before you stop.':run>20?'Give listeners more places to breathe.':'Comfortable to follow.')}
    if(words){S.articulation=blend([[lerpPts(A.crisp,[[-34,45],[-24,72],[-14,95]]),.4],[words.conf>0?lerpPts(words.conf,[[.4,40],[.75,78],[.92,97]]):null,.6]])}else S.articulation=lerpPts(A.crisp,[[-34,45],[-24,72],[-14,95]]);
    say.articulation=S.articulation<65?'Consonants are soft. Finish each word lightly but fully.':'Consonants came through clearly.';
  }
  for(const k in S){if(!isFinite(S[k]))delete S[k];else S[k]=Math.round(clamp(S[k]))}
  const wt={accuracy:1.6,stress:1.2,rhythm:1.2}; let t=0,w=0; for(const k in S){t+=S[k]*(wt[k]||1);w+=wt[k]||1}
  return {S,say,total:w?Math.round(t/w):0,cmp,weak,align:al,raw:[pv,A.rate,A.range].map(v=>v==null?null:Math.round(v*10)/10),end:endKind,offScript:!!(cmp&&cmp.score<40)};
}
const blend=a=>{let t=0,w=0;for(const[v,k]of a)if(v!=null){t+=v*k;w+=k}return w?t/w:undefined};
function corr(a,b){const x=mean(a),y=mean(b);let p=0,q=0,r=0;a.forEach((v,i)=>{p+=(v-x)*(b[i]-y);q+=(v-x)**2;r+=(b[i]-y)**2});return q&&r?p/Math.sqrt(q*r):0}
if(typeof module!=='undefined') module.exports={parseLine,analyse,score,syllables,compareWords,normWords,targetTune,DIMS,ending,npvi};
