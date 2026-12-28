// Speaking (model voice) and listening (microphone + speech recognition).
const SOLO=!window.claude?.use; // hosted as an ordinary website: no Claude, no account
const clip=new Audio();
const playClip=(src,rate=1)=>{Voice.stop();clip.src=src;clip.playbackRate=clip.defaultPlaybackRate=rate;return clip.play().catch(e=>{if(e.name!=='AbortError')toast('That recording could not play. Check your connection and try again.')})};
const Voice={
  list:[],tts:null,
  load(){try{this.list=speechSynthesis.getVoices().filter(v=>/^en[-_]GB/i.test(v.lang))}catch{this.list=[]}},
  pick(){const w=this.list.find(v=>v.name===store.s.voice);return w||this.list.find(v=>/natural|google|premium|enhanced|sonia|ryan|libby|serena|daniel/i.test(v.name))||this.list[0]},
  source(){return this.list.length?'british':this.tts?'claude':'none'},
  async say(text,rate=1){
    this.stop(); text=text.replace(/[*^|]/g,'').replace(/\s+/g,' ');
    rate*=store.s.pace||1; if(!this.list.length)this.load();
    const v=this.pick();
    if(v){const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang='en-GB';u.rate=rate;this.u=u;
      return new Promise(r=>{u.onend=r;u.onerror=e=>{if(!/cancel|interrupt/.test(e.error))toast('The voice could not play. Try another one in Progress, under Settings.');r()};speechSynthesis.speak(u)})}
    if(this.tts){if(!this.told){this.told=true;toast('This device has no British voice, so you are hearing Claude. Its accent may not be British.')}try{await this.tts.speak(text,{rate:clamp(rate,.7,1.5),language:'en'})}catch(e){if(e?.code!=='stopped'&&e?.code!=='viewer_stopped')toast('The voice is not available just now.')}return}
    toast('This browser has no voice to read with. Chrome, Edge and Safari have British ones.');
  },
  stop(){clip.pause();try{speechSynthesis.cancel()}catch{}try{this.tts?.stop()}catch{}}
};
try{speechSynthesis.addEventListener('voiceschanged',()=>Voice.load())}catch{}
Voice.load();

const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const Mic={
  active:null,
  async start({max=30,onEnd,canvas,clock,words=true}){
    if(this.active) await this.active.stop();
    Voice.stop();
    if(!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error('nomic'),{name:'NotAllowedError'});
    const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    const mr=new MediaRecorder(stream), parts=[]; mr.ondataavailable=e=>e.data.size&&parts.push(e.data);
    const ear=words?Ear.start():null;
    const ctx=new (window.AudioContext||window.webkitAudioContext)(), an=ctx.createAnalyser(); an.fftSize=1024; ctx.createMediaStreamSource(stream).connect(an);
    const buf=new Float32Array(1024), hist=[]; const t0=performance.now(); let raf,done=false;
    const tick=()=>{ if(done)return; an.getFloatTimeDomainData(buf); let e=0;for(const v of buf)e+=v*v; hist.push(clamp((10*Math.log10(e/1024+1e-9)+62)/50,0,1)); const s=(performance.now()-t0)/1000;
      if(clock)clock.textContent=`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
      if(canvas?.isConnected){const w=canvas.width=canvas.clientWidth,h=canvas.height=52,g=canvas.getContext('2d');g.fillStyle=getComputedStyle(canvas).color;const n=Math.floor(w/5);hist.slice(-n).forEach((v,i)=>g.fillRect(i*5,h/2-v*h/2,3,Math.max(2,v*h)))}
      if(s>max||(canvas&&!canvas.isConnected))return rec.stop(); raf=setTimeout(tick,40)};
    const rec={stop:()=>rec.p||(rec.p=(async()=>{done=true;clearTimeout(raf);const heard=ear?ear.stop():Promise.resolve(null);
      await new Promise(r=>{mr.onstop=r;mr.state==='inactive'?r():mr.stop()});stream.getTracks().forEach(t=>t.stop());ctx.close().catch(()=>{});Mic.active=null;
      const blob=new Blob(parts,{type:mr.mimeType}); onEnd?.({blob,heard:await heard});})())};
    mr.start(250); this.active=rec; tick(); return rec;
  }
};
const Ear={
  blocked:'',
  start(){ if(!SR) return {stop:async()=>null}; let fin=[],part='',stopped=false,ended,r; const over=new Promise(x=>ended=x);
    const go=()=>{r=new SR();r.lang='en-GB';r.continuous=true;r.interimResults=true;part='';
      r.onresult=e=>{part='';for(let i=e.resultIndex;i<e.results.length;i++){const a=e.results[i][0];if(e.results[i].isFinal){fin.push([a.transcript,a.confidence]);Ear.blocked=''}else part+=a.transcript}};
      r.onerror=e=>{if(/not-allowed|service|network|audio-capture|language/.test(e.error)){Ear.blocked=e.error;stopped=true}};
      r.onend=()=>{if(part){fin.push([part,0]);part=''}if(stopped)ended();else try{go()}catch{ended()}};r.start()};
    try{go()}catch{ended()}
    return {stop:async()=>{stopped=true;try{r.stop()}catch{}await Promise.race([over,new Promise(x=>setTimeout(x,3000))]);if(part)fin.push([part,0]);const c=fin.map(f=>f[1]).filter(x=>x>0);return fin.length?{text:fin.map(f=>f[0].trim()).join(' '),conf:c.length?mean(c):0}:null}};
  }
};
async function toPcm(blob){
  const C=window.AudioContext||window.webkitAudioContext,c=new C(); let b;
  try{b=await c.decodeAudioData(await blob.arrayBuffer())}finally{c.close().catch(()=>{})}
  const o=new OfflineAudioContext(1,Math.max(1,Math.ceil(Math.min(b.duration,180)*16000)),16000),s=o.createBufferSource(); s.buffer=b;s.connect(o.destination);s.start();
  return (await o.startRendering()).getChannelData(0);
}
const micHelp=e=>e?.name==='NotFoundError'?'No microphone was found. Plug one in, or upload a recording instead.':e?.name==='NotAllowedError'?SOLO?'The microphone is blocked. Allow it for this site in your browser settings, then press Record again.':'The microphone is not available. If you have just allowed it, press Record again. The Claude phone apps cannot use it, so open this page in Chrome or Edge on a computer, or upload a recording made on your phone.':'Recording failed. Press Record to try again.';

// Checkpoint recordings, one a checkpoint, on this device only.
const Takes={
  open:()=>new Promise((ok,no)=>{const q=indexedDB.open('atbi60',1);q.onupgradeneeded=()=>q.result.createObjectStore('takes',{keyPath:'day'});q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}),
  async run(mode,fn){const d=await this.open();try{return await new Promise((ok,no)=>{const t=d.transaction('takes',mode),q=fn(t.objectStore('takes'));t.oncomplete=()=>ok(q.result);t.onabort=()=>no(t.error)})}finally{d.close()}},
  all(){return this.run('readonly',s=>s.getAll())},
  // A retake replaces the recording only on the same date, so practising day 1 again later cannot destroy your "before".
  async keep(x){const old=(await this.all()).find(r=>r.day===x.day);if(old&&dayKey(old.t)!==dayKey(x.t))return false;await this.run('readwrite',s=>s.put(x));navigator.storage?.persist?.().catch(()=>{});return true},
  drop(day){return this.run('readwrite',s=>s.delete(day))},
  clear(){return this.run('readwrite',s=>s.clear())}
};
