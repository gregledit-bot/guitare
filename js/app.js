/* Logique de l'appli : état, audio, pages, Note Drop. */
/* ======================= ÉTAT (stocké sur l'appareil) ======================= */
const LS="guitare-classique-v1";
const blank=()=>({done:{},ex:{},bpm:{},sessions:[],chg:{},known:[],drops:{},songs:[JSON.parse(JSON.stringify(RIPTIDE)),JSON.parse(JSON.stringify(PERFECT))],updatedAt:0});
let S=blank();
try{const raw=localStorage.getItem(LS); if(raw) S=Object.assign(blank(),JSON.parse(raw));}catch(e){}
migrate();
function save(){
  S.updatedAt=Date.now();
  try{localStorage.setItem(LS,JSON.stringify(S));}catch(e){toast("Impossible d'enregistrer : la mémoire de l'appareil est pleine ou bloquée");}
}
/* Demande au navigateur de ne pas effacer les données de l'appli */
try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist(); }catch(e){}

function exportData(){
  const blob=new Blob([JSON.stringify({app:"carnet-guitare",version:1,exporte_le:new Date().toISOString(),data:S},null,1)],{type:"application/json"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="guitare-sauvegarde-"+dayKey()+".json";
  document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},500);
  S.lastExport=dayKey(); save(); toast("Sauvegarde téléchargée");
}
function importData(text){
  let o; try{o=JSON.parse(text);}catch(e){toast("Ce fichier n'est pas une sauvegarde valide"); return false;}
  const d=o&&o.data?o.data:o;
  if(!d||typeof d!=="object"||!d.done||!Array.isArray(d.sessions)){toast("Ce fichier n'est pas une sauvegarde du carnet"); return false;}
  S=Object.assign(blank(),d); migrate(); save(); toast("Progression restaurée"); return true;
}

/* Thème : auto, clair ou sombre */
const THEME_KEY="guitare-theme";
function applyTheme(t){ document.documentElement.dataset.theme=t; try{localStorage.setItem(THEME_KEY,t);}catch(e){}
  const meta=document.querySelector('meta[name="theme-color"]'); if(meta){const dark=t==="dark"||(t==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches); meta.content=dark?"#14100d":"#f5f1eb";} }
applyTheme((()=>{try{return localStorage.getItem(THEME_KEY)||"auto";}catch(e){return "auto";}})());

/* Installation (PWA) */
let installEvt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(); installEvt=e; if(currentView()==="reglages") renderSettings();});
window.addEventListener("appinstalled",()=>{installEvt=null; toast("Appli installée !");});
const isStandalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol)){
  window.addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").catch(()=>{});});
}

/* ======================= OUTILS DE CALCUL ======================= */
const pad=n=>String(n).padStart(2,"0");
const dayKey=(d=new Date())=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const exId=(l,i)=>l.id+"-e"+i;
const lessonIndex=id=>LESSONS.findIndex(l=>l.id===id);
function nextLesson(){return LESSONS.find(l=>!S.done[l.id])||null;}
function totalMinutes(){return S.sessions.reduce((a,s)=>a+(s.m||0),0);}
function exCount(){return Object.keys(S.ex).filter(k=>S.ex[k]).length;}
function songSteps(){return S.songs.reduce((a,s)=>a+Object.values(s.st||{}).filter(Boolean).length,0);}
function xp(){return Object.keys(S.done).length*50+exCount()*10+totalMinutes()*2+songSteps()*15+Object.values(S.drops||{}).reduce((a,r)=>a+Math.min(r.n||0,10),0)*5;}
const isSong=l=>SONG_MODS.includes(l.m);
const sameTrack=(a,b)=>isSong(a)?a.m===b.m:!isSong(b);
function nextClassic(){return LESSONS.find(l=>!isSong(l)&&!S.done[l.id])||null;}
function nextSong(mod){mod=mod||SONG_MOD; return LESSONS.find(l=>l.m===mod&&!S.done[l.id])||null;}
function numLabel(l){const list=LESSONS.filter(x=>sameTrack(l,x)); const k=list.indexOf(l)+1; return isSong(l)?(l.m==="m6"?"P":"C")+k:String(k);}
function goalSong(){return S.songs.find(s=>s.goal)||S.songs[0]||null;}
/* Alternance Riptide / Perfect : un jour l'une, un jour l'autre (Perfect s'ouvre après la leçon C2) */
function todaySong(){
  const a=nextSong("m5"), b=S.done.s2?nextSong("m6"):null;
  if(a&&b) return (Math.floor(Date.now()/864e5)%2===0)?{l:a,name:"Riptide"}:{l:b,name:"Perfect"};
  if(a) return {l:a,name:"Riptide"};
  if(b) return {l:b,name:"Perfect"};
  return null;
}
const LEVELS=[[0,"Débutant"],[100,"Cordes à vide"],[250,"Premières notes"],[500,"Apprenti"],[850,"Arpégiste"],[1300,"Musicien en herbe"],[1900,"Guitariste"],[2700,"Concertiste en devenir"]];
function level(){
  const x=xp(); let i=0; while(i<LEVELS.length-1&&x>=LEVELS[i+1][0]) i++;
  const cur=LEVELS[i][0], nxt=LEVELS[i+1]?LEVELS[i+1][0]:cur;
  return {n:i+1,name:LEVELS[i][1],x,pct:nxt>cur?Math.round((x-cur)/(nxt-cur)*100):100,toNext:nxt-x,last:i===LEVELS.length-1};
}
function activeDays(){
  const set=new Set(S.sessions.map(s=>s.d));
  Object.values(S.done).forEach(d=>set.add(d));
  return set;
}
function streak(){
  const set=activeDays(); let n=0; const d=new Date();
  if(!set.has(dayKey(d))) d.setDate(d.getDate()-1);
  while(set.has(dayKey(d))){n++; d.setDate(d.getDate()-1);}
  return n;
}
function last7(){
  const out=[]; const d=new Date(); d.setDate(d.getDate()-6);
  for(let i=0;i<7;i++){
    const k=dayKey(d);
    out.push({k,label:d.toLocaleDateString("fr-FR",{weekday:"short"}).replace(".",""),m:S.sessions.filter(s=>s.d===k).reduce((a,s)=>a+s.m,0)});
    d.setDate(d.getDate()+1);
  }
  return out;
}

/* ======================= TABLATURE ======================= */
const STR_LET={1:"e",2:"B",3:"G",4:"D",5:"A",6:"E"};
function parseTab(src){
  return src.trim().split(/\s+/).map(t=>{
    if(t==="|") return {bar:true};
    const parts=t.split("*"); const dur=parts[1]?parseFloat(parts[1]):1;
    const lp=parts[0].split("/"); const label=lp[1]||"";
    const notes=lp[0].split("+").map(n=>{const a=n.split(":");return {s:+a[0],f:+a[1]};});
    return {notes,dur,label};
  });
}
function renderTab(src){
  const toks=parseTab(src); const chunks=[[]]; let width=0;
  const tw=t=>t.bar?1:Math.max(3,...t.notes.map(n=>String(n.f).length+2),t.label.length+1);
  toks.forEach(t=>{chunks[chunks.length-1].push(t); width+=tw(t); if(t.bar&&width>56){chunks.push([]); width=0;}});
  return chunks.filter(c=>c.some(t=>!t.bar)).map(ch=>{
    const L={lab:"  ",1:"e|",2:"B|",3:"G|",4:"D|",5:"A|",6:"E|"};
    ch.forEach(t=>{
      if(t.bar){for(let s=1;s<=6;s++) L[s]+="|"; L.lab+=" "; return;}
      const w=Math.max(3,...t.notes.map(n=>String(n.f).length+2),t.label.length+1);
      for(let s=1;s<=6;s++){
        const n=t.notes.find(x=>x.s===s);
        const v=n?String(n.f):"";
        L[s]+=("-"+v).padEnd(w,"-");
      }
      L.lab+=(" "+t.label).padEnd(w," ");
    });
    const last=ch[ch.length-1]; if(!last||!last.bar){for(let s=1;s<=6;s++) L[s]+="|";}
    return '<pre class="tab"><span class="lab">'+esc(L.lab)+"</span>\n"+[1,2,3,4,5,6].map(s=>esc(L[s])).join("\n")+"</pre>";
  }).join("");
}

/* ======================= AUDIO ======================= */
let AC=null;
/* iPhone : sans ces réglages, le mode silencieux coupe le son des pages web */
function silentWav(){
  const sr=8000,n=800,b=new ArrayBuffer(44+n*2),v=new DataView(b);
  const w=(o,s)=>{for(let i=0;i<s.length;i++) v.setUint8(o+i,s.charCodeAt(i));};
  w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVE");w(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n*2,true);
  let s="";const u=new Uint8Array(b);for(let i=0;i<u.length;i++) s+=String.fromCharCode(u[i]);
  return "data:audio/wav;base64,"+btoa(s);
}
let unlocked=false, soundWarned=false;
function unlockAudio(){
  if(unlocked) return; unlocked=true;
  try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}
  try{ const a=new Audio(silentWav()); a.setAttribute("playsinline",""); a.loop=false; const p=a.play(); if(p&&p.catch) p.catch(()=>{}); }catch(e){}
  try{ const ctx=ac(); const b=ctx.createBuffer(1,1,22050); const s=ctx.createBufferSource(); s.buffer=b; s.connect(ctx.destination); s.start(0); }catch(e){}
}
function ac(){
  if(!AC){
    try{ if(navigator.audioSession) navigator.audioSession.type="playback"; }catch(e){}
    AC=new (window.AudioContext||window.webkitAudioContext)();
  }
  if(AC.state!=="running"){ const p=AC.resume(); if(p&&p.catch) p.catch(()=>{}); }
  setTimeout(checkSound,700);
  return AC;
}
function checkSound(){
  if(soundWarned||!AC||AC.state==="running") return;
  soundWarned=true;
  toast("Le son est bloqué : touche le bouton une 2e fois, et vérifie le mode silencieux et le volume");
}
["pointerdown","touchend","keydown"].forEach(ev=>document.addEventListener(ev,unlockAudio,{capture:true,passive:true}));
const OPEN={1:329.63,2:246.94,3:196.00,4:146.83,5:110.00,6:82.41};
const freqOf=(s,f)=>OPEN[s]*Math.pow(2,f/12);
const ksCache={};
function pluckBuffer(freq){
  const key=freq.toFixed(2); if(ksCache[key]) return ksCache[key];
  const ctx=ac(), sr=ctx.sampleRate, len=Math.floor(sr*2.4);
  const buf=ctx.createBuffer(1,len,sr), d=buf.getChannelData(0);
  const N=Math.max(2,Math.round(sr/freq)); const ring=new Float32Array(N);
  let mean=0; for(let i=0;i<N;i++){ring[i]=Math.random()*2-1; mean+=ring[i];} mean/=N;
  for(let i=0;i<N;i++) ring[i]-=mean;
  for(let k=0;k<3;k++) for(let i=1;i<N;i++) ring[i]=(ring[i]+ring[i-1])*0.5; /* nylon : attaque plus douce */
  const decay=0.4975+0.0022*Math.min(1,110/freq);
  let idx=0;
  for(let i=0;i<len;i++){const nx=(idx+1)%N; const v=ring[idx]; d[i]=v; ring[idx]=decay*(v+ring[nx]); idx=nx;}
  let m=0; for(let i=0;i<Math.min(len,4000);i++) m=Math.max(m,Math.abs(d[i]));
  const g=m?0.55/m:1; for(let i=0;i<len;i++) d[i]*=g;
  const fade=Math.floor(sr*0.05); for(let i=0;i<fade;i++) d[len-1-i]*=i/fade;
  ksCache[key]=buf; return buf;
}
let playing=[];
function pluck(freq,when,vol=0.5){
  const ctx=ac(); const src=ctx.createBufferSource(); src.buffer=pluckBuffer(freq);
  const g=ctx.createGain(); g.gain.value=vol; src.connect(g).connect(ctx.destination);
  src.start(when); playing.push(src); src.onended=()=>{playing=playing.filter(p=>p!==src);};
}
function stopAll(){playing.forEach(p=>{try{p.stop();}catch(e){}}); playing=[];}
let tabPlayEnd=0, tabBtn=null;
function playTab(src,bpm,btn){
  const ctx=ac();
  if(tabBtn){const was=tabBtn; stopAll(); tabBtn.textContent="▶ Écouter"; tabBtn=null; if(was===btn) return;}
  let t=ctx.currentTime+0.12; const beat=60/bpm;
  parseTab(src).forEach(tok=>{
    if(tok.bar) return;
    const ns=[...tok.notes].sort((a,b)=>b.s-a.s);
    ns.forEach((n,i)=>pluck(freqOf(n.s,n.f),t+i*(ns.length>2?0.025:0.004),ns.length>2?0.32:0.5));
    t+=tok.dur*beat;
  });
  tabBtn=btn; btn.textContent="■ Arrêter";
  const ms=(t-ctx.currentTime+1.2)*1000;
  setTimeout(()=>{if(tabBtn===btn){btn.textContent="▶ Écouter"; tabBtn=null;}},ms);
}
function strumChord(name){
  const c=CHORDS[name]; if(!c) return; const ctx=ac(); const t=ctx.currentTime+0.05; let k=0;
  c.f.forEach((f,i)=>{ if(f<0) return; const s=6-i; pluck(freqOf(s,f),t+k*0.035,0.33); k++; });
}
function strumAt(name,dir,time){
  const c=CHORDS[name]; if(!c) return;
  let ns=c.f.map((f,i)=>({s:6-i,f})).filter(n=>n.f>=0);
  if(dir==="U") ns=ns.slice(-4).reverse();
  ns.forEach((n,k)=>pluck(freqOf(n.s,n.f),time+k*0.011,dir==="U"?0.17:0.26));
}
function playStrum(st,btn){
  const ctx=ac();
  if(tabBtn){const was=tabBtn; stopAll(); tabBtn.textContent="▶ Écouter le rythme"; tabBtn=null; if(was===btn) return;}
  let t=ctx.currentTime+0.12; const n=st.pat.length; const slot=60/st.bpm*4/n;
  for(let rep=0;rep<2;rep++) st.ch.forEach(ch=>{ [...st.pat].forEach((p,i)=>{ if(p==="D"||p==="U") strumAt(ch,p,t+i*slot); }); t+=n*slot; });
  tabBtn=btn; btn.textContent="■ Arrêter";
  setTimeout(()=>{if(tabBtn===btn){btn.textContent="▶ Écouter le rythme"; tabBtn=null;}},(t-ctx.currentTime+1)*1000);
}
function patHTML(pat){
  const n=pat.length;
  const cnt=n===12?["1","2","3","2","2","3","3","2","3","4","2","3"]:["1","et","2","et","3","et","4","et"];
  return `<div class="pat" style="grid-template-columns:repeat(${n},minmax(0,1fr));max-width:${n*52}px">${[...pat].map((p,i)=>`<div class="cell ${p==="-"?"off":""}"><b>${p==="D"?"↓":p==="U"?"↑":"·"}</b><span>${cnt[i]||""}</span></div>`).join("")}</div>`;
}
function strumBlock(st,idx){
  return `<div class="ex"><div class="row" style="justify-content:space-between"><b>${esc(st.lab)}</b><span class="small muted">${st.ch.join(" | ")} · ${st.bpm} BPM</span></div>${patHTML(st.pat)}<div class="row"><button class="btn small ghost" data-strum="${idx}">▶ Écouter le rythme</button><button class="btn small ghost" data-metro="${st.bpm}">♩ Métronome ${st.bpm}</button></div></div>`;
}

/* Changements en une minute */
const CHG_PAIRS=["Am-G","G-C","C-Am","Em-D","G-D","C-Fmaj7","Am-Fmaj7","G-Em","D-A","A-E"];
const chg={pair:"Am-G",left:0,iv:null};
function chgWidget(){
  const best=Object.entries(S.chg||{}).sort();
  return `<div class="card chgbox" style="display:grid;gap:10px">
   <div class="row" style="justify-content:space-between"><h3>Changements en une minute</h3><span class="clock" id="chgclock" style="font-size:2rem">${chg.left?fmt(chg.left*1000):"01:00"}</span></div>
   <div class="row"><label for="chgp" class="small muted">Paire</label><select id="chgp">${CHG_PAIRS.map(p=>`<option ${p===chg.pair?"selected":""}>${p}</option>`).join("")}</select>
    <button class="btn small" id="chggo">${chg.left?"■ Stop":"▶ Lancer 60 s"}</button></div>
   <div class="row"><label for="chgn" class="small muted">Nombre de changements</label><input id="chgn" type="number" min="1" max="200" inputmode="numeric" style="width:80px" class="bpmrec"><button class="btn small ghost" id="chgsave">Enregistrer</button></div>
   ${best.length?`<div class="row small">${best.map(([p,n])=>`<span class="pill ${n>=30?"":"amber"}">${p} : ${n}/min</span>`).join("")}</div>`:`<p class="small muted">Objectif : 30 changements par minute pour chaque paire, puis 60.</p>`}
  </div>`;
}
function bindChg(root){
  const sel=root.querySelector("#chgp"); if(!sel) return;
  sel.onchange=()=>{chg.pair=sel.value;};
  root.querySelector("#chggo").onclick=()=>{
    if(chg.left){clearInterval(chg.iv); chg.left=0; rerender(); return;}
    chg.pair=sel.value; chg.left=60; ac();
    rerender();
    chg.iv=setInterval(()=>{
      chg.left--; const el=document.getElementById("chgclock"); if(el) el.textContent=fmt(chg.left*1000);
      if(chg.left<=0){clearInterval(chg.iv); const t=ac().currentTime; [0,0.15,0.3].forEach(d=>click(t+d,true)); rerender(); const n=document.getElementById("chgn"); if(n) n.focus(); toast("Temps écoulé ! Note ton nombre de changements");}
    },1000);
  };
  root.querySelector("#chgsave").onclick=()=>{
    const v=parseInt(root.querySelector("#chgn").value,10); if(!(v>0&&v<=200)){toast("Entre un nombre entre 1 et 200");return;}
    const p=root.querySelector("#chgp").value; const prev=S.chg[p]||0;
    if(v>prev){S.chg[p]=v; save(); toast(prev?"Nouveau record sur "+p+" !":"Premier score enregistré");} else toast("Ton record reste "+prev+"/min");
    rerender();
  };
}
function rerender(){const y=window.scrollY; route(); window.scrollTo(0,y);}

/* Métronome */
const metro={on:false,bpm:72,beats:4,next:0,beat:0,timer:null};
function click(time,accent){
  const ctx=ac(); const o=ctx.createOscillator(); const g=ctx.createGain();
  o.frequency.value=accent?1650:1050;
  g.gain.setValueAtTime(0.0001,time); g.gain.exponentialRampToValueAtTime(accent?0.55:0.32,time+0.002); g.gain.exponentialRampToValueAtTime(0.0001,time+0.05);
  o.connect(g).connect(ctx.destination); o.start(time); o.stop(time+0.06);
}
function sched(){
  const ctx=ac();
  while(metro.next<ctx.currentTime+0.12){
    click(metro.next,metro.beat===0&&metro.beats>1);
    const b=metro.beat, delay=(metro.next-ctx.currentTime)*1000;
    setTimeout(()=>flash(b),Math.max(0,delay));
    metro.beat=(metro.beat+1)%metro.beats; metro.next+=60/metro.bpm;
  }
}
function metroStart(bpm){
  if(bpm) metro.bpm=bpm;
  if(metro.on) {renderDock(); syncMetroUI(); return;}
  metro.on=true; metro.beat=0; metro.next=ac().currentTime+0.06; metro.timer=setInterval(sched,25);
  renderDock(); syncMetroUI();
}
function metroStop(){metro.on=false; clearInterval(metro.timer); renderDock(); syncMetroUI(); document.querySelectorAll(".beats i").forEach(i=>i.classList.remove("on"));}
function flash(b){
  const dots=document.querySelectorAll("#beats i");
  dots.forEach((d,i)=>d.classList.toggle("on",i===b));
}
function syncMetroUI(){
  const v=document.getElementById("bpmv"); if(!v) return;
  v.textContent=metro.bpm; document.getElementById("bpmr").value=metro.bpm;
  document.getElementById("mgo").textContent=metro.on?"■ Arrêter":"▶ Démarrer";
  const b=document.getElementById("beats"); if(b&&b.children.length!==metro.beats) b.innerHTML=Array.from({length:metro.beats},(_,i)=>'<i class="'+(i===0?"first":"")+'"></i>').join("");
}

/* Chronomètre de séance */
const timer={running:false,start:0,acc:0,iv:null,lesson:""};
const elapsed=()=>timer.acc+(timer.running?Date.now()-timer.start:0);
const fmt=ms=>{const s=Math.floor(ms/1000);return pad(Math.floor(s/60))+":"+pad(s%60);};
function timerStart(lessonId){
  if(lessonId) timer.lesson=lessonId;
  if(timer.running) return;
  timer.running=true; timer.start=Date.now();
  clearInterval(timer.iv); timer.iv=setInterval(tick,1000); tick(); renderDock();
  if(currentView()==="pratique") renderPractice();
}
function timerPause(){ if(!timer.running) return; timer.acc=elapsed(); timer.running=false; clearInterval(timer.iv); tick(); renderDock(); if(currentView()==="pratique") renderPractice(); }
function tick(){
  const t=fmt(elapsed());
  document.querySelectorAll("[data-clock]").forEach(e=>e.textContent=t);
}
function timerFinish(note){
  const min=Math.max(1,Math.round(elapsed()/60000));
  if(elapsed()<20000){toast("Séance trop courte pour être enregistrée"); return false;}
  S.sessions.push({d:dayKey(),m:min,n:(note||"").slice(0,300),l:timer.lesson||""});
  save();
  timer.running=false; timer.acc=0; clearInterval(timer.iv); tick(); renderDock();
  toast("+"+min+" min enregistrées · +"+(min*2)+" XP");
  return true;
}

/* ======================= RENDU ======================= */
const app=document.getElementById("app");
function currentView(){const h=location.hash.slice(1); return h||"accueil";}
function toast(msg){const t=document.createElement("div"); t.className="toast"; t.textContent=msg; document.body.appendChild(t); setTimeout(()=>t.remove(),2200);}

function renderDock(){
  const dock=document.getElementById("dock"); let h="";
  if(timer.running||timer.acc>0) h+='<div class="chip">Séance <span class="t" data-clock>'+fmt(elapsed())+'</span><button id="dk-t">'+(timer.running?"Pause":"Reprendre")+'</button><button id="dk-f">Terminer</button></div>';
  if(metro.on) h+='<div class="chip">♩ '+metro.bpm+'<button id="dk-m">Stop</button></div>';
  dock.innerHTML=h;
  const t=document.getElementById("dk-t"); if(t) t.onclick=()=>timer.running?timerPause():timerStart();
  const f=document.getElementById("dk-f"); if(f) f.onclick=()=>{location.hash="pratique";};
  const m=document.getElementById("dk-m"); if(m) m.onclick=metroStop;
}

function chartHTML(){
  const d=last7(); const max=Math.max(30,...d.map(x=>x.m)); const W=560,H=170,b=26,top=18; const bw=(W-20)/7;
  const today=dayKey();
  let g="";
  [0.5,1].forEach(f=>{const y=H-b-(H-b-top)*f; g+=`<line x1="10" x2="${W-10}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 4"/><text x="${W-10}" y="${y-4}" text-anchor="end" font-size="11" fill="var(--muted)">${Math.round(max*f)} min</text>`;});
  d.forEach((x,i)=>{
    const h=(H-b-top)*(x.m/max); const X=10+i*bw+bw*0.22, w=bw*0.56, y=H-b-h;
    const isT=x.k===today;
    g+=`<rect x="${X}" y="${y}" width="${w}" height="${Math.max(h,x.m?2:0)}" rx="4" fill="${isT?"var(--amber)":"var(--accent)"}" opacity="${x.m?1:0}"/>`;
    if(!x.m) g+=`<line x1="${X}" x2="${X+w}" y1="${H-b}" y2="${H-b}" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/>`;
    if(x.m) g+=`<text x="${X+w/2}" y="${y-5}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${x.m}</text>`;
    g+=`<text x="${X+w/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="${isT?"var(--amber)":"var(--muted)"}" font-weight="${isT?700:400}">${x.label}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Minutes de pratique sur les 7 derniers jours">${g}</svg>`;
}

function routine(nc){
  const i=nc?lessonIndex(nc.id):LESSONS.length;
  const songOn=!!S.done.l8; const td=todaySong(); const g=goalSong();
  const warm=i<=7?{t:"Cordes à vide en butée i-m (leçon 5) au métronome 60",l:"#lecon-l5"}:{t:"L'araignée (leçon 13), montée et descente",l:"#lecon-l13"};
  const items=[{m:5,...warm}];
  if(songOn){
    items.push({m:5,t:"Changements en une minute sur tes paires les plus lentes",l:"#chansons"});
    items.push({m:10,t:td?"Chanson du jour ("+td.name+") : "+td.l.t:(g?"Chanson : "+g.t+" en entier":"Ta chanson en cours"),l:td?"#lecon-"+td.l.id:"#chansons"});
    if(td&&S.done.s2) items.push({m:3,t:"Rejoue l'autre chanson une fois en entier, pour ne pas l'oublier",l:"#chansons"});
    items.push({m:5,t:nc?"Technique : "+nc.t:"Une pièce du répertoire classique",l:nc?"#lecon-"+nc.id:"#bibliotheque"});
  }else{
    items.push({m:15,t:nc?"Leçon en cours : "+nc.t:"Ton morceau en cours",l:nc?"#lecon-"+nc.id:"#bibliotheque"});
    items.push({m:5,t:"La piste Chansons (Riptide puis Perfect) s'ouvre après la leçon 8 : encore "+Math.max(0,8-Object.keys(S.done).filter(k=>/^l\d/.test(k)).length)+" leçon(s)",l:"#parcours"});
  }
  return items;
}

function objectiveHTML(){
  const goals=S.songs.filter(s=>s.goal).slice(0,3); if(!goals.length) return "";
  const td=todaySong(); const started=S.done.l8||LESSONS.some(l=>isSong(l)&&S.done[l.id]);
  const block=s=>{const st=s.st||{}; const n=SONG_STEPS.filter((_,k)=>st[k]).length;
    return `<div style="display:grid;gap:8px"><div class="row" style="justify-content:space-between"><h3>${esc(s.t)} <span class="muted small" style="font-family:var(--body);font-weight:500">· ${esc(s.a||"")}</span></h3><span class="pill">${n}/${SONG_STEPS.length}</span></div>
     <div class="bar" style="margin:0"><span style="width:${Math.round(n/SONG_STEPS.length*100)}%"></span></div>
     <ol class="steps mini">${SONG_STEPS.map((x,k)=>`<li class="${st[k]?"ok":""}"><span>${st[k]?"✓":k+1}</span>${esc(x)}</li>`).join("")}</ol></div>`;};
  return `<div class="card goalcard"><div style="display:grid;gap:4px"><div class="eyebrow">${goals.length>1?"Tes chansons objectif":"Ton objectif"}</div>
   <p class="small muted">${goals.length>1?"Un jour l'une, un jour l'autre : tu progresses sur les deux sans te lasser.":"Jouer le morceau en entier, puis le chanter en jouant."}</p></div>
   <div class="goalgrid">${goals.map(block).join("")}</div>
   <div class="row">${started?(td?`<a class="btn" href="#lecon-${td.l.id}">Aujourd'hui, ${esc(td.name)} : leçon ${numLabel(td.l)}</a>`:`<a class="btn" href="#bibliotheque">Choisir ta prochaine chanson</a>`):`<a class="btn ghost" href="#lecon-${(nextClassic()||{}).id||"l1"}">D'abord les bases (leçons 1 à 8)</a><a class="btn ghost" href="#lecon-s1">Voir la piste Chansons</a>`}<a class="btn ghost" href="#chansons">Cocher mes étapes</a></div></div>`;
}

function modTitle(m){return SONG_MODS.includes(m.id)?"Piste Chansons · "+m.t:"Module "+(MODULES.indexOf(m)+1)+" · "+m.t;}
function renderPath(){
  const nc=nextClassic(), ns=nextSong("m5"), ns2=nextSong("m6");
  const order=[...SONG_MODS.map(id=>MODULES.find(m=>m.id===id)),...MODULES.filter(m=>!SONG_MODS.includes(m.id))];
  app.innerHTML=`<div style="display:grid;gap:6px"><h1>Parcours</h1><p class="muted">Deux pistes à mener en parallèle. La <b>piste Chansons</b> t'emmène vers Riptide chanté. Le <b>parcours classique</b> (inspiré des méthodes de guitare classique) construit ta technique. Les prochaines leçons conseillées sont encadrées.</p></div>
  ${order.map(m=>{
    const ls=LESSONS.filter(l=>l.m===m.id); const d=ls.filter(l=>S.done[l.id]).length;
    return `<section class="module ${m.id===SONG_MOD?"songmod":""}"><div class="mhead"><h2>${esc(modTitle(m))}</h2><span class="p">${d}/${ls.length}</span></div>
    <p class="muted small">${esc(m.d)}</p><div class="bar" style="margin:0 0 4px"><span style="width:${Math.round(d/ls.length*100)}%"></span></div>
    <ul class="lessons">${ls.map(l=>{
      const i=numLabel(l); const isD=!!S.done[l.id]; const isC=(nc&&nc.id===l.id)||(ns&&ns.id===l.id)||(ns2&&ns2.id===l.id);
      const ne=l.ex.length, nd=l.ex.filter((_,k)=>S.ex[exId(l,k)]).length;
      return `<li><a href="#lecon-${l.id}" class="${isD?"done":""} ${isC?"cur":""}"><span class="num">${isD?"✓":i}</span><span><b>${esc(l.t)}</b><br><span class="muted small">${l.min} min · ${nd}/${ne} exercices</span></span>${isC?'<span class="pill">À faire</span>':(isD?'<span class="pill">Terminée</span>':"")}</a></li>`;
    }).join("")}</ul></section>`;
  }).join("")}`;
}

function chordSVG(name){
  const c=CHORDS[name]; const x0=18,dx=17,y0=30,dy=20,W=122,H=128; let g="";
  for(let i=0;i<6;i++) g+=`<line x1="${x0+i*dx}" x2="${x0+i*dx}" y1="${y0}" y2="${y0+4*dy}" stroke="var(--muted)" stroke-width="${1+(5-i)*0.25}"/>`;
  for(let j=0;j<=4;j++) g+=`<line x1="${x0}" x2="${x0+5*dx}" y1="${y0+j*dy}" y2="${y0+j*dy}" stroke="var(--ink)" stroke-width="${j===0?4:1}"/>`;
  c.f.forEach((f,i)=>{
    const x=x0+i*dx;
    if(f<0) g+=`<text x="${x}" y="${y0-9}" text-anchor="middle" font-size="13" fill="var(--muted)">×</text>`;
    else if(f===0) g+=`<circle cx="${x}" cy="${y0-13}" r="4.5" fill="none" stroke="var(--ink)" stroke-width="1.4"/>`;
    else{const y=y0+(f-0.5)*dy; g+=`<circle cx="${x}" cy="${y}" r="7.5" fill="var(--accent)"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-ink)">${c.d[i]}</text>`;}
  });
  return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${g}</svg>`;
}
function chordsGrid(names){return `<div class="chords">${names.map(n=>`<button class="chord" data-chord="${n}" aria-label="Écouter ${CHORD_FR[n]}"><b>${n}</b><div class="muted small">${CHORD_FR[n]}</div>${chordSVG(n)}<div class="small" style="color:var(--accent)">▶ Écouter</div></button>`).join("")}</div>`;}
function stringsWidget(){return `<div class="strings">${[6,5,4,3,2,1].map(s=>`<button data-str="${s}"><b>${["","Mi","Si","Sol","Ré","La","Mi"][s]}</b><span>corde ${s}${s===6?" (grave)":s===1?" (aiguë)":""}</span></button>`).join("")}</div>`;}
function bindCommon(root){
  root.querySelectorAll("[data-chord]").forEach(b=>b.onclick=()=>strumChord(b.dataset.chord));
  root.querySelectorAll("[data-str]").forEach(b=>b.onclick=()=>{const s=+b.dataset.str; const t=ac().currentTime+0.03; pluck(OPEN[s],t,0.6);});
}

function renderLesson(id){
  const l=LESSONS.find(x=>x.id===id); if(!l){location.hash="parcours";return;}
  const m=MODULES.find(x=>x.id===l.m);
  const track=LESSONS.filter(x=>sameTrack(l,x)); const ti=track.indexOf(l);
  const prev=track[ti-1], next=track[ti+1];
  app.innerHTML=`
  <a class="back" href="#parcours">← Parcours</a>
  <div style="display:grid;gap:6px"><div class="eyebrow">${esc(modTitle(m))} · Leçon ${numLabel(l)} sur ${track.length}</div><h1>${esc(l.t)}</h1>
  <div class="row"><span class="pill">${l.min} min</span>${S.done[l.id]?'<span class="pill">Terminée le '+new Date(S.done[l.id]+"T12:00").toLocaleDateString("fr-FR")+"</span>":""}<button class="btn small ghost" id="lt">⏱ Chrono sur cette leçon</button>${DROPS.filter(d=>d.lesson===l.id).map(d=>`<button class="btn small ghost" data-nd="${d.id}">▼ Note Drop : ${esc(d.t)}</button>`).join("")}</div></div>
  <div class="lesson-body">
   <div class="goal"><b>Objectif.</b> ${esc(l.goal)}</div>
   ${l.body}
   ${l.widget==="strings"?stringsWidget():""}
   ${l.chords?chordsGrid(l.chords):""}
  </div>
  ${l.strums?`<section style="display:grid;gap:10px"><h2>Rythmes à écouter</h2>${l.strums.map((s,k)=>strumBlock(s,k)).join("")}</section>`:""}
  ${l.widget==="chg"?chgWidget():""}
  <section style="display:grid;gap:10px"><h2>Exercices</h2>
  ${l.ex.map((e,k)=>{const id=exId(l,k); const ok=!!S.ex[id];
    return `<div class="ex ${ok?"ok":""}">
     <label class="excheck"><input type="checkbox" data-ex="${id}" ${ok?"checked":""}><span>${esc(e.t)}</span></label>
     ${e.tab?`<div class="tabwrap">${renderTab(e.tab)}</div>`:""}
     <div class="row">
      ${e.tab?`<button class="btn small ghost" data-play="${k}">▶ Écouter</button>`:""}
      ${e.bpm?`<button class="btn small ghost" data-metro="${e.bpm}">♩ Métronome ${e.bpm}</button>`:""}
      ${e.bpm?`<label class="bpmrec" for="bpm-${id}">Mon tempo propre <input id="bpm-${id}" type="number" min="30" max="240" inputmode="numeric" data-bpm="${id}" value="${S.bpm[id]||""}" placeholder="—"> BPM</label>`:""}
     </div></div>`;}).join("")}
  </section>
  ${l.tips&&l.tips.length?`<div class="tips"><b>Astuce</b><ul>${l.tips.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>`:""}
  <div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding-top:16px">
    ${prev?`<a class="btn ghost" href="#lecon-${prev.id}">← ${esc(prev.t)}</a>`:"<span></span>"}
    <button class="btn" id="done">${S.done[l.id]?"Marquer comme à revoir":"✓ J'ai terminé cette leçon (+50 XP)"}</button>
    ${next?`<a class="btn ghost" href="#lecon-${next.id}">${esc(next.t)} →</a>`:"<span></span>"}
  </div>`;
  bindCommon(app); bindChg(app);
  app.querySelectorAll("[data-nd]").forEach(x=>x.onclick=()=>{ndLoad(x.dataset.nd); location.hash="notedrop";});
  app.querySelectorAll("[data-strum]").forEach(b=>b.onclick=()=>playStrum(l.strums[+b.dataset.strum],b));
  app.querySelectorAll("[data-ex]").forEach(c=>c.onchange=()=>{S.ex[c.dataset.ex]=c.checked; if(!c.checked) delete S.ex[c.dataset.ex]; c.closest(".ex").classList.toggle("ok",c.checked); save(); if(c.checked) toast("+10 XP");});
  app.querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>{const e=l.ex[+b.dataset.play]; playTab(e.tab,e.bpm||70,b);});
  app.querySelectorAll("[data-metro]").forEach(b=>b.onclick=()=>{const v=+b.dataset.metro; if(metro.on&&metro.bpm===v) metroStop(); else metroStart(v);});
  app.querySelectorAll("[data-bpm]").forEach(inp=>inp.onchange=()=>{const v=parseInt(inp.value,10); if(v>=30&&v<=240) S.bpm[inp.dataset.bpm]=v; else {delete S.bpm[inp.dataset.bpm]; inp.value="";} save();});
  document.getElementById("lt").onclick=()=>{timerStart(l.id); toast("Chrono lancé sur « "+l.t+" »");};
  document.getElementById("done").onclick=()=>{
    if(S.done[l.id]){delete S.done[l.id]; save(); renderLesson(id); return;}
    S.done[l.id]=dayKey(); l.ex.forEach((_,k)=>{S.ex[exId(l,k)]=true;}); save();
    toast("Leçon terminée · +50 XP");
    if(next) location.hash="lecon-"+next.id; else location.hash="accueil";
  };
}

function renderPractice(){
  const list=[...S.sessions].map((s,idx)=>({...s,idx})).reverse().slice(0,30);
  const days=activeDays().size;
  app.innerHTML=`<div style="display:grid;gap:6px"><h1>Séances</h1><p class="muted">Lance le chrono quand tu joues, puis enregistre ta séance avec une note : ce que tu as travaillé, ce qui coince.</p></div>
  <div class="card" style="display:grid;gap:14px">
    <div class="row" style="justify-content:space-between"><div class="clock" data-clock>${fmt(elapsed())}</div>
     <div class="row"><button class="btn" id="ts">${timer.running?"Pause":(timer.acc?"Reprendre":"▶ Démarrer")}</button></div></div>
    <div class="row"><label for="tl" class="small muted">Leçon travaillée</label>
     <select id="tl"><option value="">— Libre —</option>${LESSONS.map(l=>`<option value="${l.id}" ${timer.lesson===l.id?"selected":""}>${numLabel(l)}. ${esc(l.t)}</option>`).join("")}</select></div>
    <div><label for="tn" class="small muted">Note de séance</label><textarea id="tn" placeholder="Ex. : arpèges à 72, le passage Em → Am accroche encore"></textarea></div>
    <div class="row"><button class="btn" id="tf" ${elapsed()?"":"disabled"}>Enregistrer la séance</button><button class="btn ghost" id="tr" ${elapsed()?"":"disabled"}>Remettre à zéro</button>
     <span class="small muted">ou <button class="btn small ghost" id="manual">ajouter une séance manuellement</button></span></div>
  </div>
  <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">
   <div class="stat"><div class="k">Séances</div><div class="v">${S.sessions.length}</div></div>
   <div class="stat"><div class="k">Temps total</div><div class="v">${Math.floor(totalMinutes()/60)} h ${pad(totalMinutes()%60)}</div></div>
   <div class="stat"><div class="k">Jours joués</div><div class="v">${days}</div></div>
  </div>
  <div class="card"><h3 style="margin-bottom:8px">Journal</h3>
  ${list.length?`<ul class="journal">${list.map(s=>{const l=LESSONS.find(x=>x.id===s.l);return `<li><span class="d">${new Date(s.d+"T12:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short"})}</span><span class="m">${s.m} min</span><span>${l?`<a href="#lecon-${l.id}">${esc(l.t)}</a>`:'<span class="muted">Libre</span>'}${s.n?`<br><span class="small muted">${esc(s.n)}</span>`:""}</span><button class="x" data-del="${s.idx}" aria-label="Supprimer cette séance">×</button></li>`;}).join("")}</ul>`:'<p class="muted">Aucune séance enregistrée pour l\'instant. Lance le chrono et joue !</p>'}
  </div>`;
  document.getElementById("ts").onclick=()=>timer.running?timerPause():timerStart(document.getElementById("tl").value);
  document.getElementById("tl").onchange=e=>{timer.lesson=e.target.value;};
  document.getElementById("tf").onclick=()=>{timer.lesson=document.getElementById("tl").value; if(timerFinish(document.getElementById("tn").value)) renderPractice();};
  document.getElementById("tr").onclick=()=>{timer.running=false;timer.acc=0;clearInterval(timer.iv);renderDock();renderPractice();};
  document.getElementById("manual").onclick=manualDialog;
  app.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{S.sessions.splice(+b.dataset.del,1); save(); renderPractice();});
}
function manualDialog(){
  const m=document.createElement("div"); m.className="modal";
  m.innerHTML=`<div class="card"><h3>Ajouter une séance</h3>
   <div class="row"><label for="md">Date</label><input type="text" id="md" value="${dayKey()}" style="width:130px"> <label for="mm">Minutes</label><input type="text" id="mm" inputmode="numeric" value="20" style="width:70px"></div>
   <div class="row"><label for="ml">Leçon</label><select id="ml"><option value="">— Libre —</option>${LESSONS.map(l=>`<option value="${l.id}">${numLabel(l)}. ${esc(l.t)}</option>`).join("")}</select></div>
   <textarea id="mn" placeholder="Note (facultatif)"></textarea>
   <div class="row"><button class="btn" id="mok">Ajouter</button><button class="btn ghost" id="mko">Annuler</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector("#mko").onclick=()=>m.remove();
  m.querySelector("#mok").onclick=()=>{
    const d=m.querySelector("#md").value.trim(), mi=parseInt(m.querySelector("#mm").value,10);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!(mi>0&&mi<600)){toast("Date au format AAAA-MM-JJ et minutes entre 1 et 600");return;}
    S.sessions.push({d,m:mi,n:m.querySelector("#mn").value.slice(0,300),l:m.querySelector("#ml").value});
    S.sessions.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0); save(); m.remove(); renderPractice();
  };
}

/* ---------- Mes chansons ---------- */
const ugLink=(t,a)=>"https://www.ultimate-guitar.com/search.php?search_type=title&value="+encodeURIComponent(t+" "+(a||""));
const imslpLink=(t,a)=>"https://imslp.org/index.php?title=Special:Search&search="+encodeURIComponent(t+" "+(a||""));
function chordChips(chs,known){
  return chordList(chs).map(c=>{const has=!!CHORDS[c]; const miss=known&&!known.has(c);
    return has?`<button class="chipc ${miss?"miss":""}" data-chord="${esc(c)}" title="${esc(CHORD_FR[c]||c)}${miss?" · pas encore appris":""}">${esc(c)}</button>`:`<span class="chipc ${miss?"miss":""}">${esc(c)}</span>`;}).join("");
}
function renderSongs(){
  const known=knownChords();
  app.innerHTML=`<div style="display:grid;gap:6px"><h1>Mes chansons</h1><p class="muted">Pour chaque morceau, coche les 6 étapes au fur et à mesure (+15 XP chacune). Les accords en pointillés sont ceux que tu n'as pas encore appris ; touche un accord pour l'entendre.</p></div>
  ${chgWidget()}
  ${S.songs.length?S.songs.map((s,i)=>{const st=s.st||{}; const n=SONG_STEPS.filter((_,k)=>st[k]).length;
    return `<div class="card song ${s.goal?"isgoal":""}" style="display:grid;gap:10px">
     <div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2>${esc(s.t)}</h2><span class="muted small">${esc(s.a||"")}${s.capo?" · capo "+esc(s.capo):""}${s.bpm?" · ~"+s.bpm+" BPM":""}</span></div>
      <div class="row">${s.goal?`<button class="pill amber" style="border:none;cursor:pointer" data-goal="${i}" title="Retirer des objectifs">★ Objectif</button>`:`<button class="btn small ghost" data-goal="${i}">☆ Mettre en objectif</button>`}<span class="pill">${n}/${SONG_STEPS.length}</span></div></div>
     ${s.ch?`<div class="row">${chordChips(s.ch,known)}</div>`:""}
     ${s.note?`<p class="small muted">${esc(s.note)}</p>`:""}
     <div class="stepgrid">${SONG_STEPS.map((x,k)=>`<label class="stepck"><input type="checkbox" data-song="${i}" data-step="${k}" ${st[k]?"checked":""}> ${esc(x)}</label>`).join("")}</div>
     <div class="row"><a class="btn small ghost" href="${ugLink(s.t,s.a)}" target="_blank" rel="noopener">Paroles et accords ↗</a><button class="btn small ghost" data-timer="${i}">⏱ Travailler ce morceau</button><button class="x" data-rm="${i}" aria-label="Retirer ${esc(s.t)}" style="margin-left:auto">Retirer</button></div>
    </div>`;}).join(""):`<p class="muted">Aucune chanson pour l'instant.</p>`}
  <div class="card" style="display:grid;gap:10px"><h3>Ajouter une chanson</h3>
   <div class="row"><input type="text" id="nt" placeholder="Titre" style="flex:2;min-width:160px"><input type="text" id="na" placeholder="Artiste" style="flex:1;min-width:120px"></div>
   <div class="row"><input type="text" id="nc" placeholder="Accords (ex. : G D Em C)" style="flex:2;min-width:160px"><input type="text" id="np" placeholder="Capo" style="width:80px"><button class="btn" id="nadd">Ajouter</button></div>
   <p class="small muted">Ou pioche dans la <a href="#bibliotheque">bibliothèque</a> : un clic suffit.</p></div>`;
  bindCommon(app); bindChg(app);
  app.querySelectorAll("[data-step]").forEach(c=>c.onchange=()=>{const s=S.songs[+c.dataset.song]; s.st=s.st||{}; if(c.checked) s.st[c.dataset.step]=true; else delete s.st[c.dataset.step]; save(); if(c.checked) toast("+15 XP · "+SONG_STEPS[+c.dataset.step]); rerender();});
  app.querySelectorAll("[data-goal]").forEach(b=>b.onclick=()=>{const s=S.songs[+b.dataset.goal]; s.goal=!s.goal; save(); rerender();});
  app.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{const k=+b.dataset.rm; const wasGoal=S.songs[k].goal; if(S.songs[k].id==="perfect") S.noPerfect=true; S.songs.splice(k,1); if(wasGoal&&S.songs[0]) S.songs[0].goal=true; save(); rerender();});
  app.querySelectorAll("[data-timer]").forEach(b=>b.onclick=()=>{timerStart(""); toast("Chrono lancé sur « "+S.songs[+b.dataset.timer].t+" »");});
  document.getElementById("nadd").onclick=()=>{
    const t=document.getElementById("nt").value.trim(); if(!t){toast("Donne au moins un titre");return;}
    S.songs.push({id:"c"+Date.now(),t:t.slice(0,80),a:document.getElementById("na").value.trim().slice(0,80),ch:document.getElementById("nc").value.trim().slice(0,80),capo:document.getElementById("np").value.trim().slice(0,20),st:{},goal:!S.songs.length});
    save(); toast("Chanson ajoutée"); rerender();
  };
}

/* ---------- Bibliothèque ---------- */
const lib={q:"",lvl:"",kind:"",lang:"",can:false};
function libItems(){
  const known=knownChords(); const q=lib.q.toLowerCase();
  return LIBRARY.filter(it=>{
    const classical=it.style==="Classique";
    if(q&&!(it.t+" "+it.a+" "+it.style).toLowerCase().includes(q)) return false;
    if(lib.lvl&&String(it.lvl)!==lib.lvl) return false;
    if(lib.kind==="songs"&&classical) return false;
    if(lib.kind==="classical"&&!classical) return false;
    if(lib.lang&&it.lang!==lib.lang) return false;
    if(lib.can&&(classical||chordList(it.ch).some(c=>!known.has(c)))) return false;
    return true;
  });
}
function libListHTML(){
  const known=knownChords(); const items=libItems();
  const inSongs=id=>S.songs.some(s=>s.id===id);
  if(!items.length) return `<p class="muted">Aucun morceau ne correspond. ${lib.can?"Coche plus d'accords connus ci-dessus, ou retire le filtre « jouable maintenant ».":"Essaie d'autres filtres."}</p>`;
  return [1,2,3].map(lv=>{const grp=items.filter(i=>i.lvl===lv); if(!grp.length) return "";
    return `<section style="display:grid;gap:10px"><h2>${LVL_NAME[lv]} <span class="muted" style="font-size:.95rem;font-weight:500">· ${grp.length}</span></h2><div class="libgrid">${grp.map(it=>{
      const classical=it.style==="Classique"; const missing=chordList(it.ch).filter(c=>!known.has(c));
      return `<article class="card libitem" style="display:grid;gap:8px">
       <div><h3>${esc(it.t)}</h3><span class="small muted">${esc(it.a)}</span></div>
       <div class="row small"><span class="pill">${esc(it.style)}</span>${it.lang!=="—"?`<span class="pill">${it.lang}</span>`:""}${it.capo?`<span class="pill amber">Capo ${esc(it.capo)}</span>`:""}${!classical?(missing.length?`<span class="small muted">Il te manque ${missing.length} accord${missing.length>1?"s":""}</span>`:`<span class="pill" style="background:var(--good);color:var(--accent-ink)">Jouable maintenant</span>`):""}</div>
       ${it.ch?`<div class="row">${chordChips(it.ch,known)}</div>`:""}
       ${it.pat?`<div class="small muted">Rythme de départ</div>${patHTML(it.pat)}`:""}
       <p class="small">${esc(it.tip)}</p>
       <div class="row" style="margin-top:auto">${inSongs(it.id)?`<a class="btn small ghost" href="#chansons">✓ Dans mes chansons</a>`:`<button class="btn small" data-add="${it.id}">+ Mes chansons</button>`}
        ${classical?(it.lesson?`<a class="btn small ghost" href="#lecon-${it.lesson}">Voir la leçon</a>`:"")+`<a class="btn small ghost" href="${imslpLink(it.t,it.a)}" target="_blank" rel="noopener">Partition ↗</a>`:`<a class="btn small ghost" href="${ugLink(it.t,it.a)}" target="_blank" rel="noopener">Paroles et accords ↗</a>`}</div>
      </article>`;}).join("")}</div></section>`;}).join("");
}
function renderLibrary(){
  const known=knownChords(); const all=LIBRARY.filter(i=>i.style!=="Classique");
  const can=all.filter(it=>chordList(it.ch).every(c=>known.has(c))).length;
  app.innerHTML=`<div style="display:grid;gap:6px"><h1>Bibliothèque</h1><p class="muted">${LIBRARY.length} morceaux classés par niveau : des chansons à gratter et chanter, et des pièces classiques à jouer en solo. Tu peux en jouer <b>${can}</b> avec les accords que tu connais déjà.</p></div>
  <div class="card" style="display:grid;gap:12px">
   <div class="row"><input type="text" id="lq" placeholder="Chercher un titre, un artiste, un style…" value="${esc(lib.q)}" style="flex:1;min-width:200px" aria-label="Recherche">
    <select id="lk" aria-label="Type"><option value="">Tout</option><option value="songs" ${lib.kind==="songs"?"selected":""}>Chansons</option><option value="classical" ${lib.kind==="classical"?"selected":""}>Classique</option></select>
    <select id="ll" aria-label="Niveau"><option value="">Tous niveaux</option>${[1,2,3].map(n=>`<option value="${n}" ${lib.lvl===String(n)?"selected":""}>${LVL_NAME[n]}</option>`).join("")}</select>
    <select id="lg" aria-label="Langue"><option value="">FR et EN</option><option ${lib.lang==="FR"?"selected":""}>FR</option><option ${lib.lang==="EN"?"selected":""}>EN</option></select></div>
   <label class="stepck"><input type="checkbox" id="lc" ${lib.can?"checked":""}> Seulement les chansons que je peux jouer maintenant</label>
   <div style="display:grid;gap:6px"><span class="small muted">Accords que je connais (déduits de tes leçons ; touche pour en ajouter ou en retirer) :</span>
    <div class="row">${Object.keys(CHORDS).map(c=>{const auto=Object.keys(LESSON_CHORDS).some(id=>S.done[id]&&LESSON_CHORDS[id].includes(c)); const on=known.has(c);
      return `<button class="chipc ${on?"on":"miss"}" data-known="${esc(c)}" ${auto?'disabled title="Appris dans une leçon"':""}>${on?"✓ ":""}${esc(c)}</button>`;}).join("")}</div></div>
  </div>
  <div id="liblist" style="display:grid;gap:22px">${libListHTML()}</div>`;
  const list=document.getElementById("liblist");
  const refresh=()=>{list.innerHTML=libListHTML(); bindLib(list);};
  document.getElementById("lq").oninput=e=>{lib.q=e.target.value; refresh();};
  document.getElementById("lk").onchange=e=>{lib.kind=e.target.value; refresh();};
  document.getElementById("ll").onchange=e=>{lib.lvl=e.target.value; refresh();};
  document.getElementById("lg").onchange=e=>{lib.lang=e.target.value; refresh();};
  document.getElementById("lc").onchange=e=>{lib.can=e.target.checked; refresh();};
  app.querySelectorAll("[data-known]").forEach(b=>b.onclick=()=>{const c=b.dataset.known; S.known=S.known||[]; const k=S.known.indexOf(c); if(k>=0) S.known.splice(k,1); else S.known.push(c); save(); rerender();});
  bindLib(list);
}
function bindLib(root){
  bindCommon(root);
  root.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{
    const it=LIBRARY.find(x=>x.id===b.dataset.add); if(!it) return;
    S.songs.push({id:it.id,t:it.t,a:it.a,ch:it.ch,capo:it.capo||"",note:it.tip,st:{},goal:!S.songs.length});
    save(); toast("« "+it.t+" » ajoutée à tes chansons"); root.innerHTML=libListHTML(); bindLib(root);
  });
}

/* ---------- Note Drop : les notes tombent sur le manche, à l'endroit où tu dois les jouer ---------- */
const OPEN_MIDI={1:64,2:59,3:55,4:50,5:45,6:40};
const NOTE_FR=["Do","Do#","Ré","Ré#","Mi","Fa","Fa#","Sol","Sol#","La","La#","Si"];
const noteName=(s,f)=>NOTE_FR[(OPEN_MIDI[s]+f)%12];
const STR_NAME={1:"Mi aigu",2:"Si",3:"Sol",4:"Ré",5:"La",6:"Mi grave"};
const STR_COL={1:"#f6d55c",2:"#f29e4c",3:"#f2685f",4:"#57c4e5",5:"#8fd16a",6:"#c792ea"};
const lessonTab=(id,k)=>{const l=LESSONS.find(x=>x.id===id); return (l&&l.ex[k]&&l.ex[k].tab)||"";};
const DROPS=[
 {id:"d-vide",cat:"Échauffement",t:"Cordes à vide en butée",bpm:70,tab:()=>lessonTab("l5",2),lesson:"l5"},
 {id:"d-spider",cat:"Échauffement",t:"L'araignée",bpm:60,tab:()=>lessonTab("l13",0)+" | "+lessonTab("l13",1),lesson:"l13"},
 {id:"d-gamme",cat:"Échauffement",t:"Gamme de Do majeur",bpm:66,tab:()=>lessonTab("l19",0),lesson:"l19"},
 {id:"d-arp",cat:"Échauffement",t:"Arpèges p-i-m-a",bpm:72,barChords:["Em","Am","Em","Am"],tab:()=>lessonTab("l17",0)+" | "+lessonTab("l17",1),lesson:"l17"},
 {id:"d-lune",cat:"Mélodies",t:"Au clair de la lune",bpm:84,tab:()=>lessonTab("l10",1),lesson:"l10"},
 {id:"d-jacques",cat:"Mélodies",t:"Frère Jacques",bpm:84,tab:()=>lessonTab("l11",1),lesson:"l11"},
 {id:"d-ode",cat:"Mélodies",t:"Ode à la joie",bpm:80,tab:()=>lessonTab("l15",0)+" | "+lessonTab("l15",1),lesson:"l15"},
 {id:"d-romance",cat:"Classique",t:"Romance (8 mesures)",bpm:54,tab:()=>lessonTab("l21",0)+" | "+lessonTab("l21",1),lesson:"l21"},
 {id:"d-riptide",cat:"Tes chansons",t:"Riptide · rythme du couplet",bpm:80,song:"riptide",strum:{pat:"D-D--UDU",ch:["Am","G","C","C"],reps:2},lesson:"s3"},
 {id:"d-riptide2",cat:"Tes chansons",t:"Riptide · rythme du refrain",bpm:80,song:"riptide",strum:{pat:"D-DU-UDU",ch:["Am","G","C","C"],reps:2},lesson:"s3"},
 {id:"d-perfect",cat:"Tes chansons",t:"Perfect · balancement",bpm:63,song:"perfect",strum:{pat:"D--D--D--D--",ch:["G(4)","Em7","Cadd9","D"],reps:2},lesson:"p2"},
 {id:"d-perfect-arp",cat:"Tes chansons",t:"Perfect · couplet en arpèges",bpm:60,barChords:["G(4)","Em7","Cadd9","D"],song:"perfect",tab:()=>lessonTab("p3",0)+" | "+lessonTab("p3",1),lesson:"p3"},
 {id:"d-vent",cat:"Tes chansons",t:"Le vent nous portera · grille",bpm:84,song:"vent",strum:{pat:"D-D-DUDU",ch:["Em","Em","Em","Em","D","D","Em","Em"],reps:1}}
];
/* Paroles du domaine public, découpées en syllabes (une syllabe = une note de la tablature) */
const LYRICS={
 "d-lune":{src:"Chanson traditionnelle française",lines:["Au clair de la lu-ne, mon a-mi Pier-rot,","Prê-te-moi ta plu-me pour é-crire un mot."]},
 "d-jacques":{src:"Chanson traditionnelle",lines:["Frè-re Jac-ques, Frè-re Jac-ques,","Dor-mez-vous ? Dor-mez-vous ?","Son-nez les ma-ti-nes, Son-nez les ma-ti-nes,","Ding, ding, dong ! Ding, ding, dong !"]},
 "d-ode":{src:"Texte original de Friedrich Schiller (1785), chanté en allemand dans la 9e symphonie",lines:["Freu-de, schö-ner Göt-ter-fun-ken,","Toch-ter aus E-ly-si-um,","Wir be-tre-ten feu-er-trun-ken,","Himm-li-sche, dein Hei-lig-tum !"]}
};
function sylls(line){const out=[]; line.split(" ").forEach(w=>{ if(/^[?!:;»]+$/.test(w)&&out.length){out[out.length-1].t+="\u00a0"+w; return;} const p=w.split("-"); p.forEach((s,i)=>out.push({t:s+(i<p.length-1?"-":""),end:i===p.length-1}));}); return out;}
/* Doigté de la main gauche : d'après l'accord quand on le connaît, sinon par position (un doigt par case) */
function fingerFor(list,barChords){
  let pos=1;
  list.forEach(e=>{
    if(e.f===0){e.fg=0; return;}
    const ch=barChords&&barChords[e.bar%barChords.length], c=ch&&CHORDS[ch];
    if(c&&c.f[6-e.s]===e.f&&c.d[6-e.s]){e.fg=c.d[6-e.s]; return;}
    if(e.f<pos||e.f>pos+3) pos=e.f<=4?1:Math.max(1,e.f-3);
    e.fg=e.f-pos+1;
  });
}
function buildDrop(d){
  const ev=[], shapes=[], lane=[], cols=[], bars=[]; let b=0;
  if(d.strum){
    const n=d.strum.pat.length, slot=4/n;
    for(let r=0;r<(d.strum.reps||1);r++) d.strum.ch.forEach(ch=>{
      const c=CHORDS[ch]; bars.push({b,ch}); cols.push({bar:true,b});
      c.f.forEach((f,k)=>{ if(f<0) return; shapes.push({b,s:6-k,f,fg:f?c.d[k]:0,dur:4,ch}); });
      [...d.strum.pat].forEach((p,i)=>{
        if(p!=="D"&&p!=="U") return;
        const g=b+i*slot; let ns=c.f.map((f,k)=>({s:6-k,f})).filter(x=>x.f>=0); if(p==="U") ns=ns.slice(-4).reverse();
        ns.forEach((x,k)=>ev.push({b:g+k*0.025,s:x.s,f:x.f,lab:p==="D"?"↓":"↑",dur:Math.max(slot,0.5),ch,grp:g,strum:true}));
        lane.push({b:g,txt:p==="D"?"↓":"↑",down:p==="D",ch});
        const fr={}; ns.forEach(x=>fr[x.s]=x.f); cols.push({b:g,fr,lab:p==="D"?"↓":"↑",ch});
      });
      b+=4;
    });
  }else{
    let bar=0; bars.push({b:0}); cols.push({bar:true,b:0});
    parseTab(d.tab()).forEach(tok=>{
      if(tok.bar){ if(cols.length&&!cols[cols.length-1].bar){bar++; bars.push({b}); cols.push({bar:true,b});} return; }
      const ns=[...tok.notes].sort((a,c)=>c.s-a.s); const fr={};
      ns.forEach((x,k)=>{fr[x.s]=x.f; const e={b:b+(ns.length>2?k*0.025:0),s:x.s,f:x.f,lab:tok.label.length===ns.length?tok.label[k]:tok.label,dur:tok.dur,grp:b,bar}; ev.push(e); shapes.push(e);});
      lane.push({b,txt:tok.label||"•"}); cols.push({b,fr,lab:tok.label});
      b+=tok.dur;
    });
    fingerFor(ev,d.barChords);
  }
  ev.sort((a,c)=>a.b-c.b); shapes.sort((a,c)=>a.b-c.b);
  /* changements d'accord (pour suivre les paroles collées par l'utilisateur) */
  const changes=[]; bars.forEach(x=>{ if(x.ch&&(!changes.length||changes[changes.length-1].ch!==x.ch)) changes.push(x); });
  return {ev,len:b,shapes,lane,cols,bars,changes};
}
const ND={sel:"d-ode",ev:[],len:0,bpm:80,speed:1,mode:"watch",sound:true,names:false,loop:false,playing:false,waiting:false,posB:0,t0:0,raf:0,next:0,lit:0,stepIdx:0,hits:[],cv:null,acks:0,groups:0,info:"",fmax:4,shapes:[],lane:[],cols:[],bars:[],changes:[],labelMode:"doigt",tabI:-2,lyrI:-2,chI:-2};
const ndSpb=()=>60/(ND.bpm*ND.speed);
const ndLook=()=>2.4/ndSpb();
function ndNow(){return (ND.playing&&!ND.waiting)?ND.posB+(performance.now()-ND.t0)/1000/ndSpb():ND.posB;}
function ndIndexFrom(b){const i=ND.ev.findIndex(e=>e.b>=b-1e-6); return i<0?ND.ev.length:i;}
function ndLoad(id){
  ndHalt();
  const d=DROPS.find(x=>x.id===id)||DROPS[0]; ND.sel=d.id; ND.bpm=d.bpm;
  const r=buildDrop(d); ND.ev=r.ev; ND.len=r.len; ND.shapes=r.shapes; ND.lane=r.lane; ND.cols=r.cols; ND.bars=r.bars; ND.changes=r.changes; ND.strum=!!d.strum; ND.slots=d.strum?d.strum.pat.length:0; ND.drop=d;
  ND.fmax=Math.max(4,...ND.ev.map(e=>e.f)); ND.tabI=ND.lyrI=ND.chI=-2;
  ND.groups=new Set(ND.ev.map(e=>e.grp)).size; ND.lane=ND.lane||[];
  ndReset();
}
function ndReset(){ND.posB=-ndLook()*0.85; ND.hits=[]; NDR.parts=[]; NDR.vib={}; ND.acks=0; ND.waiting=false; ND.next=0; ND.lit=0; ND.stepIdx=0; ND.info="";}
function ndHalt(){ if(ND.playing){ND.posB=ndNow();} ND.playing=false; ND.waiting=false; cancelAnimationFrame(ND.raf); stopAll(); ndButtons(); }
function ndPlay(){
  ac();
  if(ND.posB>=ND.len+0.5) ndReset();
  ND.next=ndIndexFrom(ND.posB); ND.lit=ND.next; ND.stepIdx=ND.next;
  ND.playing=true; ND.t0=performance.now();
  cancelAnimationFrame(ND.raf); ND.raf=requestAnimationFrame(ndFrame); ndButtons();
}
function ndAck(){
  if(!ND.waiting) return;
  const e0=ND.ev[ND.stepIdx]; if(!e0) return;
  const g=e0.grp; const t=ac().currentTime+0.01;
  let i=ND.stepIdx;
  while(i<ND.ev.length&&ND.ev[i].grp===g){const e=ND.ev[i]; if(ND.sound) pluck(freqOf(e.s,e.f),t+(e.b-g)*ndSpb(),e.strum?0.3:0.5); i++;}
  ND.stepIdx=i; ND.acks++; ND.waiting=false; ND.posB=g; ND.t0=performance.now();
}
function ndFinish(){
  ND.playing=false; ND.posB=ND.len+1; cancelAnimationFrame(ND.raf);
  S.drops=S.drops||{}; const r=S.drops[ND.sel]||{n:0,best:0};
  r.n++; r.best=Math.max(r.best,Math.round(ND.speed*100)); S.drops[ND.sel]=r; save();
  toast(ND.mode==="step"?"Terminé en pas à pas ! +5 XP":"Terminé à "+Math.round(ND.speed*100)+" % ! +5 XP");
  if(ND.loop){ndReset(); ndPlay(); return;}
  ndButtons(); ndPick();
}
function ndFrame(){
  if(!ND.playing) return;
  let nowB=ndNow();
  if(ND.mode==="step"&&!ND.waiting){
    const e=ND.ev[ND.stepIdx];
    if(e&&nowB>=e.grp){ND.posB=e.grp; ND.waiting=true; nowB=e.grp;}
  }
  if(ND.mode==="watch"){
    const horizon=nowB+0.15/ndSpb();
    while(ND.next<ND.ev.length&&ND.ev[ND.next].b<=horizon){
      const e=ND.ev[ND.next];
      if(ND.sound&&e.b>=nowB-0.05) pluck(freqOf(e.s,e.f),ac().currentTime+Math.max(0,(e.b-nowB)*ndSpb()),e.strum?0.3:0.5);
      ND.next++;
    }
  }
  while(ND.lit<ND.ev.length&&ND.ev[ND.lit].b<=nowB){const e=ND.ev[ND.lit]; ND.hits.push({e,t:performance.now()}); ndOnHit(e); ND.lit++;}
  if(ND.hits.length>60) ND.hits.splice(0,ND.hits.length-60);
  ndDraw(nowB); ndInfo(nowB);
  if(nowB>ND.len+0.8){ndFinish(); return;}
  ND.raf=requestAnimationFrame(ndFrame);
}
/* ---------- Rendu de Note Drop ----------
   Couche fixe (bois, frettes, incrustations, légendes) dessinée une seule fois dans un canvas hors écran,
   puis à chaque image : cordes (qui vibrent), notes qui tombent, impacts. Aucun flou en temps réel. */
const NDR={key:"",bg:null,G:null,dpr:1,W:0,H:0,r:12,sprites:{},labels:{},glow:{},trail:{},wound:null,vib:{},parts:[],last:0};
function ndSize(){
  const cv=ND.cv; if(!cv) return;
  const dpr=Math.min(window.devicePixelRatio||1,2), w=cv.parentElement.clientWidth;
  const fs=document.fullscreenElement===cv.parentElement;
  const h=fs?window.innerHeight:Math.round(Math.min(600,Math.max(430,w*0.72)));
  cv.style.height=h+"px"; cv.width=Math.round(w*dpr); cv.height=Math.round(h*dpr);
  NDR.key=""; ndDraw(ndNow());
}
function ndGeom(W,H){
  const fmax=ND.fmax, x0=W<480?30:48, right=W-8;
  const neckTop=Math.round(H*0.56), neckBot=H-30, rowH=(neckBot-neckTop)/6;
  const openW=Math.max(36,(right-x0)*0.1), nutX=x0+openW;
  /* espacement réel des frettes : chaque case est 2^(1/12) fois plus étroite que la précédente */
  const L=(right-nutX)/(1-Math.pow(2,-(fmax+0.7)/12));
  const fretX=n=>nutX+L*(1-Math.pow(2,-n/12));
  const colX=f=>f===0?x0+openW*0.45:fretX(f)-(fretX(f)-fretX(f-1))*0.34; /* le doigt se pose juste derrière la frette */
  const rowY=s=>neckTop+(s-0.5)*rowH;
  const minCol=fretX(fmax)-fretX(fmax-1);
  const r=Math.max(8,Math.min(rowH*0.42,15,minCol*0.62+4));
  const laneTop=10, laneBot=10+Math.round(Math.max(54,Math.min(74,neckTop*0.3)));
  return {fmax,x0,right,neckTop,neckBot,rowH,openW,nutX,fretX,colX,rowY,r,laneTop,laneBot};
}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function seeded(n){let s=n>>>0; return ()=>((s=(s*1664525+1013904223)>>>0)/4294967296);}
function mkCanvas(w,h){const c=document.createElement("canvas"); c.width=Math.max(1,Math.ceil(w)); c.height=Math.max(1,Math.ceil(h)); return c;}
function shade(hex,k){const n=parseInt(hex.slice(1),16); let r=n>>16,g=n>>8&255,b=n&255; const f=v=>Math.max(0,Math.min(255,Math.round(k>0?v+(255-v)*k:v*(1+k)))); return `rgb(${f(r)},${f(g)},${f(b)})`;}
/* Bille brillante d'une couleur, pré-dessinée (lumière en haut à gauche) */
function gemSprite(s){
  const k=s; if(NDR.sprites[k]) return NDR.sprites[k];
  const d=NDR.dpr, r=NDR.r*d, pad=3*d, c=mkCanvas(2*(r+pad),2*(r+pad)), x=c.getContext("2d"), cx=r+pad, cy=r+pad, col=STR_COL[s];
  const g=x.createRadialGradient(cx-r*0.35,cy-r*0.4,r*0.1,cx,cy,r);
  g.addColorStop(0,shade(col,0.55)); g.addColorStop(0.55,col); g.addColorStop(1,shade(col,-0.45));
  x.fillStyle=g; x.beginPath(); x.arc(cx,cy,r,0,7); x.fill();
  x.lineWidth=1.2*d; x.strokeStyle=shade(col,-0.6); x.stroke();
  const h=x.createRadialGradient(cx-r*0.32,cy-r*0.45,0,cx-r*0.32,cy-r*0.45,r*0.55);
  h.addColorStop(0,"rgba(255,255,255,.75)"); h.addColorStop(1,"rgba(255,255,255,0)");
  x.fillStyle=h; x.beginPath(); x.ellipse(cx-r*0.28,cy-r*0.42,r*0.55,r*0.38,-0.5,0,7); x.fill();
  return NDR.sprites[k]=c;
}
function labelSprite(s,txt){
  const k=s+"|"+txt; if(NDR.labels[k]) return NDR.labels[k];
  const d=NDR.dpr, base=gemSprite(s), c=mkCanvas(base.width,base.height), x=c.getContext("2d");
  x.drawImage(base,0,0);
  const fs=Math.round(NDR.r*(txt.length>2?0.62:0.95)*d);
  x.font=`700 ${fs}px Figtree, system-ui, sans-serif`; x.textAlign="center"; x.textBaseline="middle";
  x.fillStyle="rgba(255,255,255,.35)"; x.fillText(txt,c.width/2,c.height/2+1.5*d);
  x.fillStyle="#1a120c"; x.fillText(txt,c.width/2,c.height/2+0.5*d);
  if(Object.keys(NDR.labels).length>200) NDR.labels={};
  return NDR.labels[k]=c;
}
function glowSprite(s){
  if(NDR.glow[s]) return NDR.glow[s];
  const d=NDR.dpr, R=NDR.r*2.6*d, c=mkCanvas(2*R,2*R), x=c.getContext("2d");
  const g=x.createRadialGradient(R,R,0,R,R,R); g.addColorStop(0,STR_COL[s]+"cc"); g.addColorStop(0.35,STR_COL[s]+"55"); g.addColorStop(1,STR_COL[s]+"00");
  x.fillStyle=g; x.fillRect(0,0,2*R,2*R);
  return NDR.glow[s]=c;
}
function trailSprite(s){
  if(NDR.trail[s]) return NDR.trail[s];
  const d=NDR.dpr, c=mkCanvas(16*d,128*d), x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,c.height); g.addColorStop(0,STR_COL[s]+"00"); g.addColorStop(1,STR_COL[s]+"70");
  x.fillStyle=g; x.fillRect(0,0,c.width,c.height);
  return NDR.trail[s]=c;
}
/* Couche fixe : fond, palissandre, frettes, sillet, incrustations, légendes */
function ndStatic(W,H){
  const d=NDR.dpr, G=NDR.G, c=mkCanvas(W*d,H*d), x=c.getContext("2d"); x.scale(d,d);
  const bg=x.createLinearGradient(0,0,0,H); bg.addColorStop(0,"#0b0f0e"); bg.addColorStop(0.55,"#141b18"); bg.addColorStop(1,"#0d1210"); x.fillStyle=bg; x.fillRect(0,0,W,H);
  const spot=x.createRadialGradient(W*0.55,G.neckTop,10,W*0.55,G.neckTop,W*0.8); spot.addColorStop(0,"rgba(255,214,160,.10)"); spot.addColorStop(1,"rgba(255,214,160,0)"); x.fillStyle=spot; x.fillRect(0,0,W,H);
  /* guides de chute, un par position de doigt */
  x.strokeStyle="rgba(255,255,255,.045)"; x.lineWidth=1;
  for(let f=0;f<=G.fmax;f++){const cx=Math.round(G.colX(f))+.5; x.beginPath(); x.moveTo(cx,G.laneBot+6); x.lineTo(cx,G.neckTop-14); x.stroke();}
  const top=G.neckTop-12, bot=G.neckBot+12, nh=bot-top;
  /* tête (zone à vide) */
  const hd=x.createLinearGradient(0,top,0,bot); hd.addColorStop(0,"#1f150e"); hd.addColorStop(0.5,"#2c1d13"); hd.addColorStop(1,"#1a110b");
  x.fillStyle=hd; rr(x,G.x0-2,top,G.nutX-G.x0+4,nh,8); x.fill();
  /* touche en palissandre */
  const fb=x.createLinearGradient(0,top,0,bot); fb.addColorStop(0,"#2a170e"); fb.addColorStop(0.12,"#45291a"); fb.addColorStop(0.5,"#4d2e1d"); fb.addColorStop(0.88,"#3f2517"); fb.addColorStop(1,"#24140c");
  x.save(); x.beginPath(); x.rect(G.nutX,top,W-G.nutX,nh); x.clip();
  x.fillStyle=fb; x.fillRect(G.nutX,top,W-G.nutX,nh);
  const rnd=seeded(7);
  for(let i=0;i<Math.round(nh*1.6);i++){ /* veines du bois */
    const y=top+rnd()*nh, a=0.04+rnd()*0.10, dark=rnd()<0.7, amp=0.6+rnd()*1.8, ph=rnd()*6, len=60+rnd()*W;
    const sx=G.nutX+rnd()*(W-G.nutX)-len*0.3;
    x.strokeStyle=dark?`rgba(15,7,3,${a})`:`rgba(150,96,60,${a*0.7})`; x.lineWidth=0.6+rnd()*1.4;
    x.beginPath(); for(let k=0;k<=16;k++){const px=sx+len*k/16; const py=y+Math.sin(ph+k*0.55)*amp; k?x.lineTo(px,py):x.moveTo(px,py);} x.stroke();
  }
  for(let i=0;i<Math.round((W-G.nutX)*nh/90);i++){x.fillStyle=`rgba(10,4,2,${0.15+rnd()*0.25})`; x.fillRect(G.nutX+rnd()*(W-G.nutX),top+rnd()*nh,1+rnd()*2.5,0.8);} /* pores */
  /* incrustations nacrées */
  const pearl=(cx,cy,rad)=>{const g=x.createRadialGradient(cx-rad*0.3,cy-rad*0.3,0,cx,cy,rad); g.addColorStop(0,"#fffaf0"); g.addColorStop(0.5,"#e6e2f0"); g.addColorStop(0.8,"#cfe6e2"); g.addColorStop(1,"#9fb3ad"); x.fillStyle=g; x.beginPath(); x.arc(cx,cy,rad,0,7); x.fill();};
  const mid=(n)=>(G.fretX(n)+G.fretX(n-1))/2, rad=Math.max(3.5,Math.min(6,G.rowH*0.2));
  [3,5,7,9].forEach(n=>{if(n<=G.fmax) pearl(mid(n),(G.neckTop+G.neckBot)/2,rad);});
  if(G.fmax>=12){pearl(mid(12),G.rowY(2)+G.rowH/2,rad); pearl(mid(12),G.rowY(4)+G.rowH/2,rad);}
  /* frettes en maillechort */
  for(let n=1;n<=G.fmax+1;n++){
    const fx=G.fretX(n); if(fx>W) break;
    x.fillStyle="rgba(0,0,0,.35)"; x.fillRect(fx+1.5,top,2.5,nh);
    const fg=x.createLinearGradient(fx-1.6,0,fx+1.6,0); fg.addColorStop(0,"#6f6b64"); fg.addColorStop(0.45,"#f6f3ec"); fg.addColorStop(1,"#8a867f");
    x.fillStyle=fg; x.fillRect(fx-1.6,top,3.2,nh);
  }
  /* ombre de bord (manche arrondi) */
  const ed=x.createLinearGradient(0,top,0,bot); ed.addColorStop(0,"rgba(0,0,0,.45)"); ed.addColorStop(0.08,"rgba(0,0,0,0)"); ed.addColorStop(0.92,"rgba(0,0,0,0)"); ed.addColorStop(1,"rgba(0,0,0,.5)");
  x.fillStyle=ed; x.fillRect(G.nutX,top,W-G.nutX,nh);
  x.restore();
  /* filets de bord */
  x.fillStyle="rgba(232,214,180,.55)"; x.fillRect(G.nutX,top,W-G.nutX,1.5); x.fillRect(G.nutX,bot-1.5,W-G.nutX,1.5);
  /* sillet en os */
  const ng=x.createLinearGradient(G.nutX-6,0,G.nutX+2,0); ng.addColorStop(0,"#cfc3a8"); ng.addColorStop(0.5,"#fbf5e6"); ng.addColorStop(1,"#d8ccb2");
  x.fillStyle=ng; rr(x,G.nutX-6,top-2,8,nh+4,2); x.fill();
  /* légendes */
  x.font="600 11px Figtree, system-ui, sans-serif"; x.textBaseline="middle"; x.textAlign="right";
  for(let s=1;s<=6;s++){x.fillStyle=STR_COL[s]; x.fillText(W<480?STR_LET[s]:STR_NAME[s].replace(" aigu","").replace(" grave",""),G.x0-6,G.rowY(s));}
  x.fillStyle="#8b958f"; x.font="500 11px Figtree, system-ui, sans-serif"; x.textAlign="center"; x.textBaseline="top";
  x.fillText(W<420?"0":"à vide",G.colX(0),G.neckBot+16);
  for(let n=1;n<=G.fmax;n++) x.fillText(String(n),(G.fretX(n)+G.fretX(n-1))/2,G.neckBot+16);
  /* vignette */
  const vg=x.createRadialGradient(W/2,H*0.55,Math.min(W,H)*0.35,W/2,H*0.55,Math.max(W,H)*0.8); vg.addColorStop(0,"rgba(0,0,0,0)"); vg.addColorStop(1,"rgba(0,0,0,.45)");
  x.fillStyle=vg; x.fillRect(0,0,W,H);
  /* motif de corde filée (cordes graves) */
  const t=mkCanvas(4,4), tx=t.getContext("2d"); tx.fillStyle="#cbb98f"; tx.fillRect(0,0,4,4); tx.fillStyle="#8d7a55"; tx.fillRect(0,0,1,4); tx.fillStyle="#efe3c2"; tx.fillRect(2,0,1,4);
  NDR.wound=x.createPattern(t,"repeat");
  return c;
}
function ndEnsure(W,H){
  const key=[W,H,NDR.dpr,ND.fmax].join("|");
  if(NDR.key===key) return;
  NDR.key=key; NDR.G=ndGeom(W,H); NDR.r=NDR.G.r; NDR.sprites={}; NDR.labels={}; NDR.glow={}; NDR.trail={};
  NDR.bg=ndStatic(W,H);
}
/* Impact : la corde vibre et quelques éclats partent */
function ndOnHit(e){
  const G=NDR.G; if(!G) return;
  const now=performance.now();
  NDR.vib[e.s]={t:now,from:e.f===0?G.nutX:G.fretX(e.f),amp:Math.min(G.rowH*0.28,e.strum?3.2:4.2)};
  if(NDR.parts.length<220){const x=G.colX(e.f), y=G.rowY(e.s); for(let i=0;i<(e.strum?3:7);i++){const a=-Math.PI*(0.1+0.8*Math.random()), v=40+Math.random()*90; NDR.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:now,life:420+Math.random()*300,s:e.s});}}
}
const STRING_W={1:1.1,2:1.35,3:1.7,4:1.9,5:2.3,6:2.8};
function ndStrings(x,W,now){
  const G=NDR.G;
  for(let s=1;s<=6;s++){
    const y=G.rowY(s), w=STRING_W[s], v=NDR.vib[s]; let age=v?(now-v.t)/1000:9;
    const env=age<1.6?v.amp*Math.exp(-age*2.6):0;
    const path=(dy)=>{x.beginPath(); x.moveTo(G.x0+2,y+dy);
      if(env>0.05){const a=v.from, span=W-a; x.lineTo(a,y+dy); const ph=age*2*Math.PI*11; for(let k=1;k<=28;k++){const px=a+span*k/28; x.lineTo(px,y+dy+env*Math.sin(Math.PI*k/28)*Math.sin(ph));}}
      else x.lineTo(W,y+dy);};
    /* ombre portée sur la touche */
    x.strokeStyle="rgba(0,0,0,.38)"; x.lineWidth=w+0.8; path(2.6); x.stroke();
    /* halo de vibration (flou de mouvement simulé) */
    if(env>0.3){x.fillStyle=(s>3?"rgba(214,196,150,":"rgba(240,236,226,")+(0.18*Math.min(1,env/2))+")"; x.beginPath(); x.moveTo(v.from,y); for(let k=0;k<=28;k++){const px=v.from+(W-v.from)*k/28; x.lineTo(px,y-env*Math.sin(Math.PI*k/28));} for(let k=28;k>=0;k--){const px=v.from+(W-v.from)*k/28; x.lineTo(px,y+env*Math.sin(Math.PI*k/28));} x.fill();}
    if(s>3){x.strokeStyle=NDR.wound; x.lineWidth=w; path(0); x.stroke(); x.strokeStyle="rgba(255,250,235,.35)"; x.lineWidth=0.6; path(-w*0.25); x.stroke();}
    else{x.strokeStyle="rgba(236,232,222,.92)"; x.lineWidth=w; path(0); x.stroke(); x.strokeStyle="rgba(255,255,255,.55)"; x.lineWidth=0.5; path(-w*0.2); x.stroke();}
  }
}
function ndDraw(nowB){
  const cv=ND.cv; if(!cv||!cv.width) return;
  NDR.dpr=Math.min(window.devicePixelRatio||1,2);
  const d=NDR.dpr, W=cv.width/d, H=cv.height/d, x=cv.getContext("2d");
  ndEnsure(W,H); const G=NDR.G, r=NDR.r, now=performance.now();
  x.setTransform(1,0,0,1,0,0); x.drawImage(NDR.bg,0,0);
  x.setTransform(d,0,0,d,0,0);
  const look=ndLook(), sh=ND.shapes, lab=ndLabel;
  const pad=3, half=r+pad;
  const held=[], falling=[];
  for(const e of sh){const t=e.b-nowB; if(t>0&&t<=look) falling.push(e); else if(t<=0&&-t<Math.max(e.dur,0.6)) held.push(e);}
  /* repères d'arrivée : un anneau s'allume quand la note approche */
  for(const e of falling){const dt=e.b-nowB; if(dt>look*0.55) continue; const p=1-dt/(look*0.55);
    x.strokeStyle=STR_COL[e.s]; x.globalAlpha=0.15+0.55*p; x.lineWidth=1.5; x.beginPath(); x.arc(G.colX(e.f),G.rowY(e.s),r*(1.7-0.6*p),0,7); x.stroke();}
  x.globalAlpha=1;
  /* lueur sous les doigts posés */
  for(const e of held){const age=nowB-e.b, dur=Math.max(e.dur,0.6), gl=glowSprite(e.s); x.globalAlpha=ND.strum?0.55:1-age/dur*0.6; x.drawImage(gl,G.colX(e.f)-gl.width/d/2,G.rowY(e.s)-gl.height/d/2,gl.width/d,gl.height/d);}
  x.globalAlpha=1;
  ndStrings(x,W,now);
  /* doigts posés */
  for(const e of held){const age=nowB-e.b, sp=labelSprite(e.s,lab(e)), sq=age<0.12?1-0.18*Math.sin(age/0.12*Math.PI):1, sw=sp.width/d, shh=sp.height/d*sq;
    x.drawImage(sp,G.colX(e.f)-sw/2,G.rowY(e.s)-shh/2,sw,shh);}
  /* ondes d'impact */
  for(const h of ND.hits){const a=(now-h.t)/600; if(a>1||a<0) continue; x.strokeStyle=STR_COL[h.e.s]; x.globalAlpha=(1-a)*(h.e.strum?0.45:0.9); x.lineWidth=2*(1-a)+0.5; x.beginPath(); x.arc(G.colX(h.e.f),G.rowY(h.e.s),r+a*(h.e.strum?14:28),0,7); x.stroke();}
  x.globalAlpha=1;
  /* éclats */
  const dt=Math.min(0.05,(now-(NDR.last||now))/1000); NDR.last=now;
  for(let i=NDR.parts.length-1;i>=0;i--){const p=NDR.parts[i], age=now-p.t; if(age>p.life){NDR.parts.splice(i,1); continue;}
    p.vy+=260*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; x.globalAlpha=1-age/p.life; x.fillStyle=STR_COL[p.s]; x.fillRect(p.x-1.2,p.y-1.2,2.4,2.4);}
  x.globalAlpha=1;
  /* notes qui tombent : chute accélérée, comme un objet qu'on lâche */
  const y0=G.laneBot+4-half;
  for(let i=falling.length-1;i>=0;i--){
    const e=falling[i], t=e.b-nowB;
    const cx=G.colX(e.f), yL=G.rowY(e.s), p=1-t/look, y=y0+(yL-y0)*(p*p*0.55+p*0.45);
    if(!ND.strum){const tr=trailSprite(e.s), th=Math.min(110,Math.max(18,(e.dur/look)*(yL-y0)*1.2)); x.save(); x.beginPath(); x.rect(0,G.laneBot+2,W,H); x.clip(); x.drawImage(tr,cx-r*0.42,y-th,r*0.84,th); x.restore();}
    if(p>0.6){x.globalAlpha=(p-0.6)*0.9; x.fillStyle="#000"; x.beginPath(); x.ellipse(cx,yL+2,r*(0.5+0.5*(p-0.6)/0.4),r*0.35,0,0,7); x.fill(); x.globalAlpha=1;}
    if(y<G.laneBot-half) continue;
    const sp=labelSprite(e.s,lab(e)); x.drawImage(sp,cx-sp.width/d/2,y-sp.height/d/2,sp.width/d,sp.height/d);
  }
  ndLane(x,W,nowB);
  /* progression + messages */
  x.fillStyle="rgba(255,255,255,.08)"; x.fillRect(0,0,W,3);
  const pg=x.createLinearGradient(0,0,W,0); pg.addColorStop(0,"#ee9b5c"); pg.addColorStop(1,"#f6d55c"); x.fillStyle=pg; x.fillRect(0,0,W*Math.max(0,Math.min(1,nowB/ND.len)),3);
  x.textAlign="center"; x.textBaseline="middle";
  if(ND.waiting){x.fillStyle="rgba(10,14,12,.78)"; const my=(G.laneBot+G.neckTop)/2; rr(x,W/2-155,my-20,310,40,20); x.fill(); x.fillStyle="#f6d55c"; x.font="600 14px Figtree, system-ui, sans-serif"; x.fillText(ND.strum?"Gratte, puis touche l'écran":"Joue la note, puis touche l'écran",W/2,my);}
  else if(!ND.playing){x.fillStyle="rgba(10,14,12,.6)"; const my=(G.laneBot+G.neckTop)/2; rr(x,W/2-130,my-20,260,40,20); x.fill(); x.fillStyle="rgba(240,236,228,.95)"; x.font="600 15px Figtree, system-ui, sans-serif";
    x.fillText(nowB>ND.len?"Bravo ! Touche ▶ pour rejouer":"Touche ▶ pour lancer",W/2,my);}
  /* les vibrations et éclats continuent quelques instants après une pause */
  if(!ND.playing&&!ND.raf2&&(NDR.parts.length||Object.values(NDR.vib).some(v=>now-v.t<1600))){ND.raf2=requestAnimationFrame(()=>{ND.raf2=0; if(!ND.playing) ndDraw(ndNow());});}
}

/* Ce qu'affichent les billes : numéro de doigt (par défaut), case ou nom de note */
function ndLabel(e){ if(ND.labelMode==="case") return String(e.f); if(ND.labelMode==="note") return noteName(e.s,e.f); return String(e.fg||0); }
const RH_COL={p:"#c792ea",i:"#57c4e5",m:"#8fd16a",a:"#f6d55c"};
/* Bande « main droite » : le rythme défile vers la gauche et se joue sur la ligne */
function ndLane(x,W,nowB){
  const G=NDR.G, top=G.laneTop, bot=G.laneBot, h=bot-top, L=8, R=W-8;
  x.fillStyle="rgba(8,11,10,.72)"; rr(x,L,top,R-L,h,12); x.fill();
  x.strokeStyle="rgba(255,255,255,.08)"; x.lineWidth=1; rr(x,L+.5,top+.5,R-L-1,h-1,12); x.stroke();
  const px=Math.max(46,Math.min(120,(R-L)/7)), play=L+Math.max(100,(R-L)*0.22), X=b=>play+(b-nowB)*px, cy=top+h*0.56;
  x.save(); rr(x,L,top,R-L,h,12); x.clip();
  /* temps et mesures */
  const b0=Math.floor(nowB-(play-L)/px)-1, b1=Math.ceil(nowB+(R-play)/px)+1;
  x.textAlign="center"; x.textBaseline="middle";
  for(let k=b0;k<=b1;k++){const xx=X(k); x.fillStyle="rgba(255,255,255,.10)"; x.fillRect(xx,top+16,1,h-22);
    if(ND.strum){x.fillStyle="rgba(200,208,204,.55)"; x.font="600 10px Figtree, system-ui, sans-serif"; x.fillText(String(((k%4)+4)%4+1),xx,bot-7);
      if(ND.slots===8){x.fillStyle="rgba(200,208,204,.3)"; x.fillText("et",X(k+0.5),bot-7);}
      else if(ND.slots===12){x.fillStyle="rgba(200,208,204,.3)"; x.fillText("·",X(k+1/3),bot-7); x.fillText("·",X(k+2/3),bot-7);}}}
  for(const br of ND.bars){const xx=X(br.b); if(xx<L-60||xx>R+10) continue; x.fillStyle="rgba(255,255,255,.28)"; x.fillRect(xx-0.5,top+4,1.5,h-8);
    if(br.ch){x.fillStyle="#f4ece3"; x.font="800 13px 'Bricolage Grotesque', Figtree, sans-serif"; x.textAlign="left"; x.fillText(br.ch,xx+5,top+11); x.textAlign="center";}}
  /* coups de main droite */
  for(const it of ND.lane){const xx=X(it.b); if(xx<L-20||xx>R+20) continue;
    const dtb=it.b-nowB, near=Math.abs(dtb)<0.12, past=dtb<-0.12;
    x.globalAlpha=past?0.3:1;
    if(ND.strum){const col=it.down?"#ee9b5c":"#57c4e5", sz=near?26:20;
      if(near){x.fillStyle=col+"40"; x.beginPath(); x.arc(xx,cy,17,0,7); x.fill();}
      x.fillStyle=col; x.font=`800 ${sz}px Figtree, system-ui, sans-serif`; x.fillText(it.txt,xx,cy);}
    else{const t=it.txt||"•", col=RH_COL[t[0]]||"#e7eeea", rad=near?12:10;
      x.fillStyle=near?col:col+"33"; x.beginPath(); x.arc(xx,cy,rad,0,7); x.fill(); x.strokeStyle=col; x.lineWidth=1.5; x.stroke();
      x.fillStyle=near?"#14100d":col; x.font=`800 ${t.length>2?9:12}px Figtree, system-ui, sans-serif`; x.fillText(t,xx,cy+0.5);}
  }
  x.globalAlpha=1; x.restore();
  /* ligne de jeu */
  const pg=x.createLinearGradient(play-10,0,play+10,0); pg.addColorStop(0,"rgba(246,213,92,0)"); pg.addColorStop(0.5,"rgba(246,213,92,.35)"); pg.addColorStop(1,"rgba(246,213,92,0)");
  x.fillStyle=pg; x.fillRect(play-10,top+2,20,h-4); x.fillStyle="#f6d55c"; x.fillRect(play-1,top+3,2,h-6);
  x.fillStyle="rgba(8,11,10,.85)"; rr(x,L+4,top+3,80,16,8); x.fill();
  x.fillStyle="rgba(231,238,234,.8)"; x.font="700 10px Figtree, system-ui, sans-serif"; x.textAlign="left"; x.fillText("MAIN DROITE",L+11,top+11.5);
}
function ndInfo(nowB){
  ndPanels(nowB);
  const el=document.getElementById("ndinfo"); if(!el) return;
  let li=-1; for(let i=0;i<ND.lane.length;i++){ if(ND.lane[i].b<=nowB+1e-6) li=i; else break; }
  const cur=ND.lane[li], nxt=ND.lane[li+1];
  const fingers=b=>ND.shapes.filter(e=>Math.abs(e.b-b)<1e-6||(ND.strum&&e.b<=b+1e-6&&b<e.b+e.dur));
  const lh=list=>list.length?list.map(e=>`<span style="color:${STR_COL[e.s]}">●</span> ${e.f===0?`corde ${e.s} à vide`:`<b>doigt ${e.fg}</b> · corde ${e.s} · case ${e.f}`}${ND.strum?"":` · ${noteName(e.s,e.f)}`}`).join("<br>"):"—";
  const rh=it=>!it?"—":ND.strum?`<b style="font-size:1.3em;color:${it.down?"#ee9b5c":"#57c4e5"}">${it.txt}</b> ${it.down?"vers le bas":"vers le haut"} · accord <b>${esc(it.ch)}</b>`:`<b>${esc(it.txt)}</b>${it.txt&&it.txt!=="•"?" ("+[...it.txt].map(c=>({p:"pouce",i:"index",m:"majeur",a:"annulaire"})[c]||c).join(" + ")+")":""}`;
  const html=`<div><span class="small muted">Main droite · maintenant</span><div>${rh(cur)}</div><span class="small muted">ensuite</span><div>${rh(nxt)}</div></div>
   <div><span class="small muted">Main gauche · maintenant</span><div>${cur?lh(fingers(cur.b)):"—"}</div></div>
   ${ND.mode==="step"?`<div><span class="small muted">Coups joués</span><div><b>${ND.acks}</b> / ${ND.groups}</div></div>`:""}`;
  if(html!==ND.info){ND.info=html; el.innerHTML=html;}
}
/* Tablature qui défile + paroles synchronisées */
function ndTabHTML(){
  const cols=ND.cols; if(!cols.length) return "";
  let h=`<div class="tcol tlab"><span class="tl"> </span>${[1,2,3,4,5,6].map(s=>`<span style="color:${STR_COL[s]}">${STR_LET[s]}</span>`).join("")}</div>`;
  cols.forEach((c,i)=>{ if(c.bar){h+=`<div class="tbar"></div>`; return;}
    h+=`<div class="tcol" data-i="${i}"><span class="tl">${esc(c.lab||"")}</span>${[1,2,3,4,5,6].map(s=>`<span>${c.fr[s]!==undefined?c.fr[s]:""}</span>`).join("")}</div>`;});
  return h;
}
function ndLyricsHTML(){
  const d=ND.drop; if(!d) return "";
  const L=LYRICS[d.id];
  if(L){ let k=0; return `<div class="lyr">${L.lines.map(l=>`<p>${sylls(l).map(sy=>`<span class="sy" data-k="${k++}">${esc(sy.t)}</span>${sy.end?" ":""}`).join("")}</p>`).join("")}</div><p class="small muted">${esc(L.src)} · une syllabe par note.</p>`; }
  if(d.song){
    const txt=(S.lyrics||{})[d.song]||"", info=S.songs.find(x=>x.id===d.song)||{t:d.t,a:""};
    let k=0; const body=txt?`<div class="lyr chordpro">${txt.split("\n").map(l=>`<p>${esc(l).replace(/\[([^\]]+)\]/g,(m,c)=>`<span class="cp" data-c="${k++}">${c}</span>`)||"&nbsp;"}</p>`).join("")}</div>`:"";
    return `${body}<p class="small muted">${txt?"L'accord en cours est surligné dans tes paroles.":"Les paroles de cette chanson sont protégées par le droit d'auteur, je ne peux pas les fournir. Colle-les ici depuis ton site de paroles, avec les accords entre crochets, par exemple <code>[Am]Première ligne [G]suite</code> : l'appli surlignera l'accord en cours."}</p>
     <div class="row"><button class="btn small ghost" id="lyredit">${txt?"Modifier mes paroles":"✎ Coller mes paroles"}</button><a class="btn small ghost" href="${ugLink(info.t,info.a)}" target="_blank" rel="noopener">Paroles et accords ↗</a></div>
     <div id="lyrbox" hidden><textarea id="lyrtxt" rows="8" placeholder="[Am]Paroles... [G]suite...">${esc(txt)}</textarea><div class="row" style="margin-top:8px"><button class="btn small" id="lyrsave">Enregistrer</button></div></div>`;
  }
  return `<p class="small muted">Morceau instrumental : pas de paroles.</p>`;
}
function ndPanelsInit(){
  const t=document.getElementById("ndtab"), l=document.getElementById("ndlyr"); if(!t||!l) return;
  t.innerHTML=ndTabHTML(); l.innerHTML=ndLyricsHTML(); ND.tabI=ND.lyrI=ND.chI=-2;
  const ed=document.getElementById("lyredit"); if(ed) ed.onclick=()=>{const bx=document.getElementById("lyrbox"); bx.hidden=!bx.hidden;};
  const sv=document.getElementById("lyrsave"); if(sv) sv.onclick=()=>{S.lyrics=S.lyrics||{}; S.lyrics[ND.drop.song]=document.getElementById("lyrtxt").value.slice(0,8000); save(); toast("Paroles enregistrées sur cet appareil"); ndPanelsInit(); ndPanels(ndNow());};
}
function ndPanels(nowB){
  const t=document.getElementById("ndtab"); if(!t) return;
  let ci=-1; for(let i=0;i<ND.cols.length;i++){const c=ND.cols[i]; if(c.bar) continue; if(c.b<=nowB+1e-6) ci=i; else break;}
  if(ci!==ND.tabI){ const o=t.querySelector(".tcol.on"); if(o) o.classList.remove("on"); const n=t.querySelector(`.tcol[data-i="${ci}"]`);
    if(n){n.classList.add("on"); t.scrollTo({left:Math.max(0,n.offsetLeft-t.clientWidth*0.3),behavior:ND.playing?"smooth":"auto"});} else if(ci<0) t.scrollTo({left:0}); ND.tabI=ci; }
  const ly=document.getElementById("ndlyr"); if(!ly) return;
  const L=ND.drop&&LYRICS[ND.drop.id];
  if(L){ let k=-1, n=0; for(const c of ND.cols){ if(c.bar) continue; if(c.b<=nowB+1e-6) k=n; n++; }
    if(k!==ND.lyrI){ ly.querySelectorAll(".sy").forEach(e=>{const j=+e.dataset.k; e.classList.toggle("past",j<k); e.classList.toggle("on",j===k);});
      const on=ly.querySelector(".sy.on"); if(on) on.parentElement.scrollIntoView({block:"nearest",behavior:"smooth"}); ND.lyrI=k; } }
  else { const marks=ly.querySelectorAll(".cp"); if(!marks.length) return;
    let k=-1; ND.changes.forEach((c,i)=>{ if(c.b<=nowB+1e-6) k=i; });
    const j=k<0?-1:k%marks.length;
    if(j!==ND.chI){ marks.forEach((e,i)=>e.classList.toggle("on",i===j)); if(j>=0) marks[j].scrollIntoView({block:"nearest",behavior:"smooth"}); ND.chI=j; } }
}
function ndButtons(){
  const p=document.getElementById("ndplay"); if(!p) return;
  p.textContent=ND.playing?"⏸ Pause":"▶ Lancer";
  const st=document.getElementById("ndack"); if(st) st.hidden=ND.mode!=="step";
}
function ndPick(){
  const el=document.getElementById("ndpick"); if(!el) return;
  const cats=[...new Set(DROPS.map(d=>d.cat))]; const rec=S.drops||{};
  el.innerHTML=cats.map(c=>`<div class="ndcat"><span class="small muted">${esc(c)}</span><div class="row">${DROPS.filter(d=>d.cat===c).map(d=>`<button class="chipc ${d.id===ND.sel?"sel":""}" data-drop="${d.id}">${esc(d.t)}${rec[d.id]?` <span class="ndok">✓ ${rec[d.id].best} %</span>`:""}</button>`).join("")}</div></div>`).join("");
  el.querySelectorAll("[data-drop]").forEach(b=>b.onclick=()=>{ndLoad(b.dataset.drop); ndPick(); ndMeta(); ndPanelsInit(); ndDraw(ndNow()); ndInfo(ndNow());});
}
function ndMeta(){
  const d=DROPS.find(x=>x.id===ND.sel); const el=document.getElementById("ndmeta"); if(!el||!d) return;
  el.innerHTML=`<h2>${esc(d.t)}</h2><span class="small muted">${d.bpm} BPM à 100 %${d.lesson?` · <a href="#lecon-${d.lesson}">Voir la leçon ${numLabel(LESSONS.find(l=>l.id===d.lesson))}</a>`:""}</span>`;
}
function renderNoteDrop(){
  if(!ND.ev.length||!DROPS.some(d=>d.id===ND.sel)) ndLoad(ND.sel);
  app.innerHTML=`<div style="display:grid;gap:6px"><h1>Note Drop</h1><p class="muted">Les notes tombent et se posent sur le manche, à l'endroit exact où tu dois jouer. Regarde et écoute une fois, puis joue en même temps. En mode <b>Pas à pas</b>, chaque note attend que tu l'aies jouée.</p></div>
  <div id="ndpick" class="card" style="display:grid;gap:10px"></div>
  <div style="display:grid;gap:10px">
   <div id="ndmeta"></div>
   <div class="ndstage" id="ndstage"><canvas id="ndcv" aria-label="Manche de guitare avec les notes qui tombent"></canvas></div>
   <div class="row ndctl">
    <button class="btn" id="ndplay">▶ Lancer</button>
    <button class="btn" id="ndack" hidden>✓ J'ai joué</button>
    <button class="btn ghost" id="ndrestart">⟲ Recommencer</button>
    <label class="small muted" for="ndspeed">Vitesse</label><select id="ndspeed">${[0.5,0.75,1,1.25].map(v=>`<option value="${v}" ${v===ND.speed?"selected":""}>${v*100} %</option>`).join("")}</select>
    <div class="seg" role="group" aria-label="Mode"><button data-mode="watch" class="${ND.mode==="watch"?"on":""}">Regarder</button><button data-mode="step" class="${ND.mode==="step"?"on":""}">Pas à pas</button></div>
    <button class="btn ghost small" id="ndfs">⛶ Plein écran</button>
   </div>
   <div class="row small"><label class="stepck"><input type="checkbox" id="ndsound" ${ND.sound?"checked":""}> Son</label><label class="small muted" for="ndlab">Sur les billes</label><select id="ndlab"><option value="doigt" ${ND.labelMode==="doigt"?"selected":""}>Numéro de doigt</option><option value="case" ${ND.labelMode==="case"?"selected":""}>Numéro de case</option><option value="note" ${ND.labelMode==="note"?"selected":""}>Nom de la note</option></select><label class="stepck"><input type="checkbox" id="ndloop" ${ND.loop?"checked":""}> En boucle</label></div>
   <div class="ndinfo card" id="ndinfo"></div>
   <section class="card ndpanel"><div class="sechead"><h2>Tablature</h2><span class="small muted">Elle défile avec la musique</span></div><div class="ndtab" id="ndtab"></div></section>
   <section class="card ndpanel"><div class="sechead"><h2>Paroles</h2></div><div id="ndlyr"></div></section>
   <p class="small muted">En haut, la bande <b>main droite</b> : les flèches ↓ ↑ (gratter vers le bas ou le haut) ou les doigts p-i-m-a se jouent quand ils passent la ligne jaune. Sur le manche, la <b>main gauche</b> : chaque bille porte le numéro du doigt à poser (1 index, 2 majeur, 3 annulaire, 4 auriculaire, 0 corde à vide). Comme dans une tablature, la corde 1 (Mi aigu) est en haut. Espace : lancer / pause, ou « j'ai joué » en pas à pas.</p>
  </div>`;
  ND.cv=document.getElementById("ndcv");
  ndPick(); ndMeta(); ndPanelsInit(); ndSize(); ndInfo(ndNow()); ndButtons();
  document.getElementById("ndplay").onclick=()=>{ if(ND.playing) ndHalt(); else ndPlay(); };
  document.getElementById("ndack").onclick=ndAck;
  document.getElementById("ndrestart").onclick=()=>{const was=ND.playing; ndHalt(); ndReset(); ND.tabI=ND.lyrI=ND.chI=-2; if(was) ndPlay(); else {ndDraw(ndNow()); ndInfo(ndNow());}};
  document.getElementById("ndspeed").onchange=e=>{const b=ndNow(); ND.posB=b; ND.t0=performance.now(); stopAll(); ND.speed=parseFloat(e.target.value); ND.next=ndIndexFrom(b);};
  app.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{ND.mode=b.dataset.mode; app.querySelectorAll("[data-mode]").forEach(x=>x.classList.toggle("on",x===b)); ND.posB=ndNow(); ND.t0=performance.now(); ND.waiting=false; ND.stepIdx=ndIndexFrom(ND.posB); ND.next=ND.stepIdx; stopAll(); ND.info=""; ndButtons(); ndInfo(ndNow());});
  document.getElementById("ndsound").onchange=e=>{ND.sound=e.target.checked; if(!ND.sound) stopAll();};
  document.getElementById("ndlab").onchange=e=>{ND.labelMode=e.target.value; ndDraw(ndNow());};
  document.getElementById("ndloop").onchange=e=>{ND.loop=e.target.checked;};
  document.getElementById("ndfs").onclick=()=>{const st=document.getElementById("ndstage"); try{ if(document.fullscreenElement) document.exitFullscreen(); else { const p=st.requestFullscreen&&st.requestFullscreen(); if(p&&p.catch) p.catch(()=>toast("Plein écran indisponible ici")); } }catch(e){toast("Plein écran indisponible ici");}};
  ND.cv.onclick=()=>{ if(ND.waiting) ndAck(); else if(!ND.playing) ndPlay(); };
}
document.addEventListener("keydown",e=>{ if(currentView()!=="notedrop"||e.code!=="Space"||/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName)) return; e.preventDefault(); if(ND.waiting) ndAck(); else if(ND.playing) ndHalt(); else ndPlay(); });
window.addEventListener("resize",()=>{ if(currentView()==="notedrop") ndSize(); });
document.addEventListener("fullscreenchange",()=>{ if(currentView()==="notedrop") setTimeout(ndSize,50); });

let taps=[];
function renderTools(){
  app.innerHTML=`<div style="display:grid;gap:6px"><h1>Outils</h1><p class="muted">Métronome, sons de référence pour accorder, et dictionnaire d'accords.</p></div>
  <div class="grid2">
   <div class="card metro"><h3>Métronome</h3>
    <div class="row" style="justify-content:space-between"><div><span class="bpmbig" id="bpmv">${metro.bpm}</span> <span class="muted">BPM</span></div><div class="beats" id="beats"></div></div>
    <input type="range" id="bpmr" min="40" max="208" value="${metro.bpm}" aria-label="Tempo">
    <div class="row"><button class="btn small ghost" data-d="-5">−5</button><button class="btn small ghost" data-d="-1">−1</button><button class="btn small ghost" data-d="1">+1</button><button class="btn small ghost" data-d="5">+5</button>
     <label for="mb" class="small muted">Temps</label><select id="mb">${[2,3,4,6].map(n=>`<option ${n===metro.beats?"selected":""}>${n}</option>`).join("")}</select></div>
    <div class="row"><button class="btn" id="mgo">${metro.on?"■ Arrêter":"▶ Démarrer"}</button><button class="btn ghost" id="tap">Taper le tempo</button></div>
   </div>
   <div class="card" style="display:grid;gap:12px"><h3>Sons de référence</h3><p class="small muted">Touche une corde pour entendre la note juste, puis accorde ta corde jusqu'à ce que les deux sons se fondent. Un accordeur ou une appli reste plus précis.</p>${stringsWidget()}
    <button class="btn ghost small" id="all">▶ Les 6 cordes à la suite</button></div>
  </div>
  <div class="card" style="display:grid;gap:12px"><h3>Accords de base</h3><p class="small muted">Touche un diagramme pour l'entendre. Corde 6 à gauche ; chiffres = doigts de la main gauche ; o = à vide ; × = ne pas jouer.</p>${chordsGrid(Object.keys(CHORDS))}</div>
  <div class="card" style="display:grid;gap:12px"><h3>Pour aller plus loin</h3><ul class="links">${RESOURCES.map(r=>`<li><a href="${r[0]}" target="_blank" rel="noopener">${esc(r[1])}</a><br><span class="small muted">${esc(r[2])}</span></li>`).join("")}</ul></div>
  <div class="card row" style="justify-content:space-between"><span class="small muted">Recommencer de zéro efface les leçons, exercices, tempos et séances.</span><button class="btn danger small" id="reset">Réinitialiser la progression</button></div>`;
  bindCommon(app); syncMetroUI();
  const setB=v=>{metro.bpm=Math.max(40,Math.min(208,v)); syncMetroUI(); renderDock();};
  document.getElementById("bpmr").oninput=e=>setB(+e.target.value);
  app.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>setB(metro.bpm+(+b.dataset.d)));
  document.getElementById("mb").onchange=e=>{metro.beats=+e.target.value; metro.beat=0; syncMetroUI();};
  document.getElementById("mgo").onclick=()=>metro.on?metroStop():metroStart();
  document.getElementById("tap").onclick=()=>{const n=performance.now(); taps=taps.filter(t=>n-t<2500); taps.push(n); if(taps.length>=2){const iv=(taps[taps.length-1]-taps[0])/(taps.length-1); setB(Math.round(60000/iv));}};
  document.getElementById("all").onclick=()=>{const t=ac().currentTime+0.05; [6,5,4,3,2,1].forEach((s,i)=>pluck(OPEN[s],t+i*0.9,0.6));};
  document.getElementById("reset").onclick=confirmReset;
}

function route(){
  const v=currentView();
  if(chg.left&&v!==route.last){clearInterval(chg.iv); chg.left=0;}
  if(v!=="notedrop"&&route.last==="notedrop") ndHalt();
  route.last=v;
  const grp=v.startsWith("lecon-")?"parcours":(["bibliotheque","pratique","outils","reglages","plus"].includes(v)?"plus":v);
  document.querySelectorAll("[data-v]").forEach(a=>a.classList.toggle("on",a.dataset.v===v||(a.dataset.v==="parcours"&&v.startsWith("lecon-"))||(a.dataset.v==="plus"&&grp==="plus")));
  const titles={accueil:"Aujourd'hui",parcours:"Parcours",notedrop:"Note Drop",chansons:"Mes chansons",bibliotheque:"Bibliothèque",pratique:"Séances",outils:"Outils",reglages:"Réglages",plus:"Plus"};
  document.title=(titles[v]||"Leçon")+" · Carnet de guitare";
  if(v.startsWith("lecon-")) renderLesson(v.slice(6));
  else if(v==="parcours") renderPath();
  else if(v==="pratique") renderPractice();
  else if(v==="chansons") renderSongs();
  else if(v==="notedrop") renderNoteDrop();
  else if(v==="bibliotheque") renderLibrary();
  else if(v==="outils") renderTools();
  else if(v==="plus") renderMore();
  else if(v==="reglages") renderSettings();
  else renderHome();
  renderDock();
}
window.addEventListener("hashchange",()=>{route(); window.scrollTo(0,0);});

/* ======================= ACCUEIL ======================= */
function ring(pct,size,stroke,color,inner){
  const r=(size-stroke)/2, c=2*Math.PI*r, off=c*(1-Math.max(0,Math.min(1,pct)));
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="${stroke}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${size/2} ${size/2})"/>${inner||""}</svg>`;
}
function greet(){const h=new Date().getHours(); return h<6?"Bonne nuit":h<12?"Bonjour":h<18?"Bon après-midi":"Bonsoir";}
function songCard(s){
  const st=s.st||{}; const n=SONG_STEPS.filter((_,k)=>st[k]).length; const next=SONG_STEPS.findIndex((_,k)=>!st[k]);
  return `<a class="songcard" href="#chansons">${ring(n/SONG_STEPS.length,64,7,"var(--accent)",`<text x="32" y="37" text-anchor="middle" font-size="15" font-weight="700" fill="var(--ink)">${n}/6</text>`)}
   <div><b>${esc(s.t)}</b><div class="small muted">${esc(s.a||"")}</div><div class="small">${next<0?"✓ Objectif atteint !":"Prochaine étape : "+esc(SONG_STEPS[next])}</div>
   <div class="dots">${SONG_STEPS.map((_,k)=>`<i class="${st[k]?"on":""}"></i>`).join("")}</div></div></a>`;
}
function renderHome(){
  const nl=nextClassic(); const td=todaySong(); const r=routine(nl); const tot=r.reduce((a,x)=>a+x.m,0);
  const lv=level(), stk=streak(), wk=last7().reduce((a,d)=>a+d.m,0), dn=Object.keys(S.done).length;
  const tip=TIPS[Math.floor(Date.now()/864e5)%TIPS.length];
  const started=S.done.l8||LESSONS.some(l=>isSong(l)&&S.done[l.id]);
  const main=started&&td?td.l:(nl||td&&td.l);
  const mainMod=main?MODULES.find(m=>m.id===main.m):null;
  const other=main&&isSong(main)?nl:(started&&td?td.l:null);
  const goals=S.songs.filter(s=>s.goal).slice(0,3);
  const today=new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
  const doneToday=JSON.parse(localStorage.getItem("guitare-routine-"+dayKey())||"[]");
  app.innerHTML=`
  <section class="hero">
   <div class="heroL"><div class="eyebrow">${esc(today)}</div><h1>${greet()} 🎸</h1>
    <p class="muted">${dn?"Ta séance du jour est prête.":"Bienvenue ! Commence par la leçon 1 : 10 minutes suffisent."}</p>
    <div class="chips"><span class="chipx flame">🔥 ${stk} jour${stk>1?"s":""} de série</span><span class="chipx">⏱ ${wk} min cette semaine</span><span class="chipx">✓ ${dn}/${LESSONS.length} leçons</span></div></div>
   <div class="heroR">${ring(lv.pct/100,132,11,"var(--accent)",`<text x="66" y="62" text-anchor="middle" font-size="13" fill="var(--muted)">Niveau ${lv.n}</text><text x="66" y="84" text-anchor="middle" font-size="16" font-weight="800" fill="var(--ink)">${lv.x} XP</text>`)}
    <div class="lvname">${esc(lv.name)}</div><div class="small muted">${lv.last?"Niveau max":"encore "+lv.toNext+" XP"}</div></div>
  </section>
  ${main?`<a class="resume" href="#lecon-${main.id}"><div><div class="eyebrow">${isSong(main)?"Chanson du jour · "+esc(td?td.name:""):"Parcours classique · "+esc(mainMod.t)}</div>
     <h2>Leçon ${numLabel(main)} · ${esc(main.t)}</h2><p>${esc(main.goal)}</p></div><span class="go">Reprendre →</span></a>`:
    `<a class="resume" href="#bibliotheque"><div><div class="eyebrow">Tout le parcours est fait</div><h2>Choisis ta prochaine chanson</h2><p>La bibliothèque t'attend.</p></div><span class="go">Bibliothèque →</span></a>`}
  ${other?`<a class="minirow" href="#lecon-${other.id}"><span class="pill">${isSong(other)?"Chanson":"Technique"}</span><span>Leçon ${numLabel(other)} · ${esc(other.t)}</span><span class="muted">→</span></a>`:""}
  ${goals.length?`<section class="sec"><div class="sechead"><h2>Mes chansons objectif</h2><a href="#chansons">Tout voir</a></div><div class="songrow">${goals.map(songCard).join("")}</div>
   ${!started?`<p class="small muted">La piste Chansons s'ouvre après la leçon 8 (main gauche). <a href="#lecon-s1">Jeter un œil</a></p>`:""}</section>`:""}
  <div class="grid2">
   <section class="card"><div class="sechead"><h2>Routine du jour</h2><span class="pill">${tot} min</span></div>
    <ul class="checklist">${r.map((x,i)=>`<li class="${doneToday.includes(i)?"ok":""}"><button class="ck" data-rt="${i}" aria-label="Cocher">${doneToday.includes(i)?"✓":""}</button><span class="min">${x.m}′</span><a href="${x.l}">${esc(x.t)}</a></li>`).join("")}</ul>
    <div class="row" style="margin-top:12px"><button class="btn" id="go">${timer.running?"⏱ Séance en cours":"▶ Lancer le chrono"}</button><a class="btn ghost" href="#notedrop">▼ Note Drop</a><a class="btn ghost" href="#outils">Accorder</a></div></section>
   <section class="card chart"><div class="sechead"><h2>7 derniers jours</h2><span class="pill amber">${totalMinutes()} min au total</span></div>${chartHTML()}</section>
  </div>
  <div class="tips"><b>Conseil du jour</b><p style="margin-top:4px">${esc(tip)}</p></div>
  ${!isStandalone()?`<a class="minirow" href="#reglages"><span class="pill amber">Astuce</span><span>Installe l'appli sur ton écran d'accueil pour l'ouvrir comme une vraie appli.</span><span class="muted">→</span></a>`:""}`;
  document.getElementById("go").onclick=()=>timerStart(S.done.l8&&td?td.l.id:(nl?nl.id:""));
  app.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{const k="guitare-routine-"+dayKey(); let a=[]; try{a=JSON.parse(localStorage.getItem(k)||"[]");}catch(e){} const i=+b.dataset.rt; a=a.includes(i)?a.filter(x=>x!==i):[...a,i]; try{localStorage.setItem(k,JSON.stringify(a));}catch(e){} rerender();});
}

/* ======================= PLUS & RÉGLAGES ======================= */
function renderMore(){
  const items=[["bibliotheque","📚","Bibliothèque","27 morceaux classés par niveau"],["pratique","⏱","Séances","Chrono et journal de pratique"],["outils","🎚","Outils","Métronome, accordage, accords"],["reglages","⚙︎","Réglages","Thème, installation, sauvegarde"]];
  app.innerHTML=`<h1>Plus</h1><div class="morelist">${items.map(([v,i,t,d])=>`<a href="#${v}"><span class="mi">${i}</span><span><b>${t}</b><span class="small muted">${d}</span></span><span class="muted">›</span></a>`).join("")}</div>`;
}
function renderSettings(){
  const th=document.documentElement.dataset.theme||"auto";
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  app.innerHTML=`<h1>Réglages</h1>
  <section class="card set"><h2>Apparence</h2><div class="seg" role="group" aria-label="Thème">${[["auto","Automatique"],["light","Clair"],["dark","Sombre"]].map(([k,l])=>`<button data-th="${k}" class="${th===k?"on":""}">${l}</button>`).join("")}</div></section>
  <section class="card set"><h2>Installer l'appli</h2>
   ${isStandalone()?`<p>✓ L'appli est installée sur cet appareil.</p>`:installEvt?`<p>Ajoute le carnet à ton écran d'accueil ou à ton PC : il s'ouvrira en plein écran, même sans connexion.</p><button class="btn" id="inst">Installer le carnet</button>`:
   ios?`<p>Sur iPhone : dans <b>Safari</b>, touche le bouton <b>Partager</b> (carré avec une flèche), puis <b>Sur l'écran d'accueil</b>.</p>`:
   `<p>Sur Android : menu <b>⋮</b> de Chrome, puis <b>Installer l'application</b> (ou <b>Ajouter à l'écran d'accueil</b>).<br>Sur PC : icône d'installation à droite de la barre d'adresse de Chrome ou Edge.</p>`}
  </section>
  <section class="card set"><h2>Sauvegarde</h2>
   <p class="small muted">Ta progression est enregistrée sur cet appareil. Pour la mettre à l'abri ou la passer du PC au téléphone, télécharge une sauvegarde puis importe-la sur l'autre appareil.${S.lastExport?` Dernière sauvegarde : ${new Date(S.lastExport+"T12:00").toLocaleDateString("fr-FR")}.`:""}</p>
   <div class="row"><button class="btn" id="exp">⬇ Télécharger une sauvegarde</button><label class="btn ghost" for="imp">⬆ Importer une sauvegarde</label><input type="file" id="imp" accept="application/json,.json" hidden></div>
  </section>
  <section class="card set"><h2>Recommencer</h2><div class="row" style="justify-content:space-between"><span class="small muted">Efface leçons, exercices, tempos, chansons et séances de cet appareil.</span><button class="btn danger small" id="reset2">Réinitialiser</button></div></section>
  <p class="small muted">Carnet de guitare · version 1.0 · fonctionne hors connexion une fois ouvert.</p>`;
  app.querySelectorAll("[data-th]").forEach(b=>b.onclick=()=>{applyTheme(b.dataset.th); renderSettings();});
  const inst=document.getElementById("inst"); if(inst) inst.onclick=async()=>{ if(!installEvt) return; installEvt.prompt(); try{await installEvt.userChoice;}catch(e){} installEvt=null; renderSettings(); };
  document.getElementById("exp").onclick=exportData;
  document.getElementById("imp").onchange=e=>{const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ if(importData(r.result)) location.hash="accueil"; }; r.readAsText(f);};
  document.getElementById("reset2").onclick=confirmReset;
}
function confirmReset(){
  const m=document.createElement("div"); m.className="modal";
  m.innerHTML=`<div class="card"><h3>Tout effacer ?</h3><p>Ta progression, tes tempos, tes chansons et ton journal de séances seront supprimés de cet appareil. Pense à télécharger une sauvegarde avant.</p><div class="row"><button class="btn danger" id="rok">Oui, tout effacer</button><button class="btn ghost" id="rko">Annuler</button></div></div>`;
  document.body.appendChild(m);
  m.querySelector("#rko").onclick=()=>m.remove();
  m.querySelector("#rok").onclick=()=>{S=blank(); save(); m.remove(); toast("Progression remise à zéro"); location.hash="accueil";};
}


route();
