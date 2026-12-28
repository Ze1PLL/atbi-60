// Vowel test: measures the first two resonances (formants) of eleven h-d words.
// RP reference: J. C. Wells (1962), male speakers, mean F1 and F2 in Hz.
const VOWELS=[
 {k:'i',w:'heed',hint:'rhymes with need',like:'sheep',f:[285,2373]},{k:'I',w:'hid',hint:'rhymes with lid',like:'ship',f:[356,2098]},
 {k:'e',w:'head',hint:'rhymes with bed',like:'dress',f:[569,1965]},{k:'a',w:'had',hint:'rhymes with bad',like:'trap',f:[748,1746]},
 {k:'A',w:'hard',hint:'rhymes with card',like:'car',f:[677,1083]},{k:'o',w:'hod',hint:'rhymes with rod',like:'lot',f:[599,891]},
 {k:'O',w:'hoard',hint:'rhymes with lord',like:'law',f:[449,737]},{k:'U',w:'hood',hint:'rhymes with good',like:'foot',f:[376,950]},
 {k:'u',w:'who’d',hint:'rhymes with food',like:'goose',f:[309,939]},{k:'V',w:'hud',hint:'rhymes with mud',like:'cup',f:[722,1236]},
 {k:'3',w:'heard',hint:'rhymes with bird',like:'nurse',f:[581,1381]}];
const SLOT=2.2;
function resampleTo(x,sr,to){const c=to/sr*.46,H=24,n=Math.floor(x.length*to/sr),y=new Float32Array(n);for(let i=0;i<n;i++){const p=i*sr/to,a=Math.floor(p);let s=0,w=0;for(let k=a-H+1;k<=a+H;k++){const d=p-k,h=(d?Math.sin(2*Math.PI*c*d)/(Math.PI*d):2*c)*(.54+.46*Math.cos(Math.PI*d/H));w+=h;if(k>=0&&k<x.length)s+=x[k]*h}y[i]=s/w}return y}
function formants(x,sr,order=10){
  // one frame: linear prediction, then the resonances are the roots of the predictor
  const N=x.length,w=new Float64Array(N);for(let i=0;i<N;i++)w[i]=(x[i]-.97*(i?x[i-1]:0))*(.54-.46*Math.cos(2*Math.PI*i/(N-1)));
  const r=[];for(let l=0;l<=order;l++){let s=0;for(let i=l;i<N;i++)s+=w[i]*w[i-l];r.push(s)}if(!r[0])return[];r[0]*=1.0001;
  let a=[1],E=r[0];for(let i=1;i<=order;i++){let k=r[i];for(let j=1;j<i;j++)k+=a[j]*r[i-j];k=-k/E;const b=a.slice();b[i]=k;for(let j=1;j<i;j++)b[j]=a[j]+k*a[i-j];a=b;E*=1-k*k}
  let z=Array.from({length:order},(_,i)=>[.9*Math.cos(2.399*i+.4),.9*Math.sin(2.399*i+.4)]);
  for(let it=0;it<80;it++){let mv=0;z=z.map((p,i)=>{let u=1,v=0;for(let j=1;j<=order;j++)[u,v]=[u*p[0]-v*p[1]+a[j],u*p[1]+v*p[0]];let c=1,d=0;z.forEach((q,j)=>{if(j!==i){const e=p[0]-q[0],f=p[1]-q[1];[c,d]=[c*e-d*f,c*f+d*e]}});const m=c*c+d*d||1e-12,e=(u*c+v*d)/m,f=(v*c-u*d)/m;mv+=Math.abs(e)+Math.abs(f);return[p[0]-e,p[1]-f]});if(mv<1e-7)break}
  return z.filter(p=>p[1]>0).map(p=>[Math.atan2(p[1],p[0])*sr/(2*Math.PI),-Math.log(Math.hypot(...p))*sr/Math.PI]).filter(q=>q[0]>180&&q[0]<sr/2-200&&q[1]<450).map(q=>q[0]).sort((p,q)=>p-q);
}
// Find the vowel: the loudest stretch of this word's time slot. Loudness, not pitch, because
// low or creaky voices lose their pitch at the end of a word.
function vowelSpan(A,from,to){
  const a=Math.max(0,Math.round(from*100)),b=Math.min(A.N,Math.round(to*100)),d=f=>(A.db[f-1]+A.db[f]+A.db[f+1])/3;let top=a+1;
  for(let f=a+1;f<b-1;f++)if(d(f)>d(top)&&A.st.slice(Math.max(a,f-6),f+7).some(v=>v!=null))top=f;
  const lim=d(top);if(!(lim>A.gate+3))return null;let p=top,q=top;while(p>a+1&&d(p-1)>lim-9)p--;while(q<b-2&&d(q+1)>lim-9)q++;return q-p<7?null:[p,q];
}
// Measure one vowel six ways (three bandwidths, two model orders) and keep the reading the others agree with.
// spread says how far they disagree, so that a doubtful reading can be rejected instead of shown.
function vowelOf(x,sr,A,from,to){
  const sp=vowelSpan(A,from,to);if(!sp)return null;const[s0,s1]=sp,len=s1-s0;
  const vs=A.st.slice(s0,s1).filter(v=>v!=null),f0=A.med*2**((vs.length?pct(vs,.5):0)/12),base=f0>160?11000:10000;
  const p=Math.max(0,Math.floor((s0+len*.2)*sr/100)),q=Math.min(x.length,Math.ceil((s0+len*.6)*sr/100)+Math.round(sr*.03)),R=[];
  for(const c of[.92,1,1.08]){const hi=Math.round(base*c),y=resampleTo(x.subarray(p,q),sr,hi),W=Math.round(hi*.03),h=Math.max(1,Math.round(hi*.006));
    for(const o of[10,12]){const F=[];for(let k=0;k+W<=y.length;k+=h){const f=formants(y.subarray(k,k+W),hi,o),a=f.find(v=>v>=220&&v<=1150),b=f.find(v=>v>a+120&&v>=500&&v<=(f0>160?3400:2800));if(a&&b&&!(a>600&&b>2450))F.push([a,b])}
      if(F.length>2)R.push([pct(F.map(v=>v[0]),.5),pct(F.map(v=>v[1]),.5)])}}
  if(R.length<3)return null;const gap=(u,v)=>Math.abs(Math.log(u[0]/v[0]))+Math.abs(Math.log(u[1]/v[1]));
  const m=R.map(u=>pct(R.map(v=>gap(u,v)),.5)),i=m.indexOf(Math.min(...m)),near=R.filter(v=>gap(v,R[i])<.3);
  return{f:[Math.round(mean(near.map(v=>v[0]))),Math.round(mean(near.map(v=>v[1])))],spread:1-near.length/6};
}
// Mouths differ in size, so all your vowels are shifted together by one middle ratio per resonance.
// Medians are used so that a single odd word cannot move the others.
// HOOD and WHO'D: Wells has them far back, but modern southern speakers say them further forward.
// Anywhere from his figure to "far" counts as standard.
const FAR={U:1300,u:1550},UNIT=.33;
function placeVowels(m){
  const got=VOWELS.filter(v=>m[v.k]),base=got.filter(v=>!FAR[v.k]);if(base.length<6)return null;
  const sh=[0,1].map(i=>pct(base.map(v=>Math.log(m[v.k][i]/v.f[i])),.5));
  return VOWELS.map(v=>{if(!m[v.k])return{...v,clear:false};const p=[0,1].map(i=>m[v.k][i]/Math.exp(sh[i])),d=[0,1].map(i=>Math.log(p[i]/v.f[i])/UNIT);
    if(FAR[v.k])d[1]=d[1]<0?d[1]:Math.max(0,Math.log(p[1]/FAR[v.k])/UNIT);
    const dist=Math.hypot(...d);return{...v,clear:true,p,d,dist,match:Math.round(100*Math.exp(-.5*(Math.max(0,dist-.15)/.75)**2))}});
}
// Two readings of a word: if they agree, average them. If not, neither can be trusted.
function mergeTakes(a,b){if(!a||!b)return a&&a.spread<.4?a.f:b&&b.spread<.4?b.f:null;
  const g=Math.max(...[0,1].map(i=>Math.abs(Math.log(a.f[i]/b.f[i]))));return g<.2?[0,1].map(i=>Math.round((a.f[i]+b.f[i])/2)):null}
// Tests taken before this check existed can hold misread words. Leave those out.
function cleanOld(m){const s=[0,1].map(i=>pct(VOWELS.filter(v=>m[v.k]&&!FAR[v.k]).map(v=>Math.log(m[v.k][i]/v.f[i])),.5));
  return Object.fromEntries(VOWELS.filter(v=>m[v.k]&&[0,1].every(i=>{const e=Math.log(m[v.k][i]/v.f[i])-s[i];return Math.abs(e)<(i?.35:.45)||(i&&FAR[v.k]&&e>0&&e<.6)})).map(v=>[v.k,m[v.k]]))}
function vowelTip(v){if(!v.clear)return'Not clear enough to judge.';if(v.match>=85)return'Matches the standard.';
  const[a,b]=v.d,cut=Math.max(Math.abs(a),Math.abs(b))*.6,t=[];if(a>=cut)t.push('close your mouth a little');if(a<=-cut)t.push('open your mouth more');if(b>=cut)t.push('pull your tongue back');if(b<=-cut)t.push('move your tongue forward');const s=t.join(' and ')+'.';return s[0].toUpperCase()+s.slice(1)}
if(typeof module!=='undefined')module.exports={VOWELS,formants,vowelOf,placeVowels,vowelTip,mergeTakes,cleanOld,SLOT};
