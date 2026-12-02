/* ---------- Tiempos app: shared UI for both courses ---------- */
const COURSES = {es:COURSE_ES, en:COURSE_EN};

/* Interface text. Course 'es' (learn Spanish) uses the English UI; course 'en' (learn English) uses the Spanish UI. */
const STR = {
  en:{
    nav:{learn:'Learn',tables:'Verb tables',practice:'Practice'},
    jump:'Jump to a tense',
    when:'When to use it', signals:'Signal words', examples:'Examples', how:'How to build it', watch:'Watch out for',
    practiseTense:n=>`Practise the ${n}`,
    tablesTitle:'Verb tables', tablesSub:(n,k)=>`${n} common verbs, all ${k} tenses. Pick one.`,
    search:'Search in Spanish or English', noMatch:'No verb matches that search.',
    highlighted:'highlighted', breaks:'= breaks the regular pattern', practiseVerb:inf=>`Practise ${inf}`,
    modes:[['type','Conjugate','You see the tense and the person. Type the form.'],['context','In context','A signal word tells you which tense to use. The tense stays hidden until you answer.'],['recog','Recognise','You see a form. Pick the tense it belongs to.']],
    whichTense:'Which tense is this?', typeForm:'Type the verb form', yourAnswer:'Your answer', check:'Check',
    insertAccent:'Insert accented letter', ctxPrompt:'Which tense fits? Fill in the verb', showMeaning:'Show what the sentence means',
    ok:'Correct!', almost:'Almost. Check the accents:', okacc:'Correct. Spelled with accents:', no:'Not quite. The answer is',
    why:'Why', next:'Next →',
    score:(ok,n,s,b)=>`${ok}/${n} correct · streak ${s}${b>2?` · best ${b}`:''}`,
    mode:'Mode', tenses:'Tenses', verbs:'Verbs', vos:'Include vosotros (used in Spain)', accents:'Accents must be correct', sound:'Sound effects',
    accuracy:'Your accuracy per tense', missing:'Forms you keep missing', missingHelp:'These come up more often until you get them right.',
    reset:'Reset progress', resetQ:'Clear all scores and weak spots for this course?', resetYes:'Reset', cancel:'Cancel',
    only:inf=>`Only ${inf}`,
  },
  es:{
    nav:{learn:'Aprender',tables:'Tablas de verbos',practice:'Practicar'},
    jump:'Ir a un tiempo',
    when:'Cuándo se usa', signals:'Palabras clave', examples:'Ejemplos', how:'Cómo se forma', watch:'Cuidado con',
    practiseTense:n=>`Practicar: ${n}`,
    tablesTitle:'Tablas de verbos', tablesSub:(n,k)=>`${n} verbos comunes en los ${k} tiempos. Elige uno.`,
    search:'Busca en inglés o en español', noMatch:'Ningún verbo coincide con tu búsqueda.',
    highlighted:'resaltado', breaks:'= no sigue el patrón regular', practiseVerb:inf=>`Practicar ${inf}`,
    modes:[['type','Conjugar','Ves el tiempo y la persona. Escribe la forma del verbo.'],['context','En contexto','Una palabra clave te dice qué tiempo usar. El tiempo se revela cuando contestas.'],['recog','Reconocer','Ves una forma del verbo. Elige a qué tiempo pertenece.']],
    whichTense:'¿Qué tiempo es?', typeForm:'Escribe la forma del verbo', yourAnswer:'Tu respuesta', check:'Revisar',
    insertAccent:'Insertar letra', ctxPrompt:'¿Qué tiempo va aquí? Completa con el verbo', showMeaning:'Ver qué significa la oración',
    ok:'¡Correcto!', almost:'Casi. Revisa los acentos:', okacc:'Correcto. Con acentos:', no:'No exactamente. La respuesta es',
    why:'Por qué', next:'Siguiente →',
    score:(ok,n,s,b)=>`${ok}/${n} correctas · racha ${s}${b>2?` · mejor ${b}`:''}`,
    mode:'Modo', tenses:'Tiempos', verbs:'Verbos', vos:'', accents:'', sound:'Efectos de sonido',
    accuracy:'Tu precisión por tiempo', missing:'Formas que se te dificultan', missingHelp:'Te saldrán más seguido hasta que las aciertes.',
    reset:'Borrar progreso', resetQ:'¿Borrar todos los puntajes y puntos débiles de este curso?', resetYes:'Borrar', cancel:'Cancelar',
    only:inf=>`Solo ${inf}`,
  },
};

/* ---------- helpers (also used by the course files at render time) ---------- */
const $ = (s,r=document)=>r.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rand = a=>a[Math.floor(Math.random()*a.length)];
const reduceMotion = ()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let C, U, D;                       // current course, its UI strings, its saved data
function tc(id){ const t=C.tenses.find(x=>x.id===id); return `--tc:var(--t-${t?t.color:id})`; }
function k(id,text){ return `<span class="k" style="${tc(id)}">${text}</span>`; }
function kb(id,text){ return `<b style="${tc(id)};color:var(--tc)">${text}</b>`; }
function T(id){ return C.tenses.find(t=>t.id===id); }
function fmt(segs,irr){ return `<span class="f${irr?' irr':''}">${segs.map(([s,h])=>h?`<span class="en">${esc(s)}</span>`:esc(s)).join('')}</span>`; }
function cell(v,t,p){ return fmt(C.segs(v,t,p), C.irr(v,t,p)); }
function verbBy(inf){ return C.verbs.find(v=>v.inf===inf); }

/* ---------- storage: progress is saved in this browser, separately per course ---------- */
const KEY='tiempos-v2';
let S=null;
try{ S=JSON.parse(localStorage.getItem(KEY)); }catch(e){}
if(!S){
  S={course:'es',tab:'learn',sound:true};
  try{ const old=JSON.parse(localStorage.getItem('tiempos-v1')); if(old) { S.es={settings:old.settings,stats:old.stats,weak:old.weak,verb:old.verb}; S.tab=old.tab||'learn'; } }catch(e){}
}
if(S.sound===undefined) S.sound=true;
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} }
function dataFor(id){
  const c=COURSES[id], d=S[id]||(S[id]={});
  d.settings=Object.assign({},c.defaults,d.settings||{});
  d.settings.tenses=(d.settings.tenses||[]).filter(t=>c.tenses.some(x=>x.id===t));
  if(!d.settings.tenses.length) d.settings.tenses=[...c.defaults.tenses];
  d.stats=d.stats||{}; d.weak=d.weak||{};
  if(!c.verbs.some(v=>v.inf===d.verb)) d.verb=c.defaultVerb;
  return d;
}

/* ---------- sound effects (synthesised, no files) ---------- */
let actx=null, out=null;
function audio(){
  if(actx) return;
  actx=new (window.AudioContext||window.webkitAudioContext)();
  // master: gentle compressor, plus a short, soft room reverb mixed in
  const comp=actx.createDynamicsCompressor(); comp.connect(actx.destination);
  out=actx.createGain(); out.gain.value=.9; out.connect(comp);
  const len=Math.floor(actx.sampleRate*1.1), ir=actx.createBuffer(2,len,actx.sampleRate);
  for(let c=0;c<2;c++){ const d=ir.getChannelData(c); for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3); }
  const verb=actx.createConvolver(); verb.buffer=ir;
  const wet=actx.createGain(); wet.gain.value=.22;
  out.connect(verb).connect(wet).connect(comp);
}
function partial(freq,at,decay,vol,type='sine',drop=0){
  const o=actx.createOscillator(), g=actx.createGain();
  o.type=type; o.frequency.setValueAtTime(freq,at);
  if(drop) o.frequency.exponentialRampToValueAtTime(freq*drop,at+decay);
  g.gain.setValueAtTime(0.0001,at);
  g.gain.exponentialRampToValueAtTime(vol,at+0.006);
  g.gain.exponentialRampToValueAtTime(0.0001,at+decay);
  o.connect(g).connect(out);
  o.start(at); o.stop(at+decay+0.05);
}
function bell(freq,at,vol){            // soft glassy chime: fundamental + quickly fading overtones
  partial(freq,at,.9,vol);
  partial(freq*2,at,.35,vol*.28);
  partial(freq*3.01,at,.16,vol*.1);
}
function bonk(freq,at,vol){            // muted, rounded low tone that sags a little in pitch
  partial(freq,at,.32,vol,'sine',.86);
  partial(freq*2,at,.12,vol*.25,'triangle',.86);
}
function playSound(kind){
  if(!S.sound) return;
  try{
    audio();
    if(actx.state==='suspended') actx.resume();
    const t=actx.currentTime+0.02;
    if(kind==='ok'){                   // rising fifth: A5 → E6
      bell(880,t,.2); bell(1318.5,t+.085,.2);
      if(session.streak>0 && session.streak%5===0) bell(1760,t+.17,.16);   // extra note every 5 in a row
    } else if(kind==='almost'){        // one soft note: close, but not there
      bell(659.3,t,.14);
    } else {                           // gentle falling two-note "bonk"
      bonk(329.6,t,.28); bonk(246.9,t+.14,.28);
    }
  }catch(e){}
}

/* ---------- course switching ---------- */
const urlCourse = new URLSearchParams(location.search).get('learn');
if(urlCourse==='english') S.course='en'; else if(urlCourse==='spanish') S.course='es';
if(!COURSES[S.course]) S.course='es';

let Q=null, answered=false;
const session={n:0,ok:0,streak:0,best:0};

function applyCourse(){
  C=COURSES[S.course]; U=STR[C.ui]; D=dataFor(S.course);
  document.documentElement.lang=C.htmlLang;
  document.title=C.docTitle;
  $('#tagline').textContent=C.tagline;
  document.querySelectorAll('.tabs a').forEach(a=>a.textContent=U.nav[a.dataset.tab]);
  document.querySelectorAll('[data-course]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.course===S.course));
  try{ history.replaceState(null,'',`?learn=${C.param}${location.hash}`); }catch(e){}
}
function switchCourse(id){
  if(id===S.course) return;
  S.course=id; save();
  Q=null; answered=false; Object.assign(session,{n:0,ok:0,streak:0,best:0});
  for(const v of VIEWS) $('#v-'+v).innerHTML='';
  applyCourse(); demoTick(); route();
}
document.querySelector('.course').addEventListener('click',e=>{ const b=e.target.closest('[data-course]'); if(b) switchCourse(b.dataset.course); });

/* ---------- brand demo ---------- */
let demoI=0;
function demoTick(){
  const seq=C.demo, [segs,t]=seq[demoI%seq.length];
  $('#demo').innerHTML=segs.map(([s,h])=>h?`<b style="${tc(t)}">${esc(s)}</b>`:esc(s)).join('');
  demoI++;
}

/* ---------- LEARN ---------- */
function examplesTable(t){
  const L=C.learn;
  const vs=L.exampleVerbs.map(([inf,label])=>[verbBy(inf),label]);
  const rows=C.allPersons.map(i=>`<tr><td>${C.persons[i]}</td>${vs.map(([v])=>`<td>${cell(v,t,i)}</td>`).join('')}</tr>`).join('');
  return `<div class="tbl-wrap"><table class="endings"><thead><tr><th></th>${vs.map(([,l])=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
}
function compareHTML(d){
  return `<section class="compare">
    <div><p class="label">${d.label}</p><h2>${d.title}</h2></div>
    <p style="max-width:68ch">${d.intro}</p>
    <p class="story">${d.story}</p>
    <p class="muted" style="font-size:.95rem">${d.translation}</p>
    <div class="two">${d.sides.map(s=>`<div class="side" style="${tc(s.t)}"><h3>${s.title}</h3><ul>${s.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>
    <p style="max-width:68ch">${d.test}</p>
    <div class="card-actions"><button class="btn ghost" data-drill="${d.drill}" data-mode="context">${d.btn}</button></div>
  </section>`;
}
function renderLearn(){
  const L=C.learn;
  const cards=C.tenses.map(t=>{
    const c=L.cards[t.id];
    const card=`<article class="tense-card" id="tc-${t.id}" style="${tc(t.id)}">
      <header><h2>${t.name}</h2><p class="gl">${t.sub} · <b>${t.gloss}</b></p></header>
      <div class="col">
        <div><h4>${U.when}</h4><ul>${c.when.map(w=>`<li>${w}</li>`).join('')}</ul></div>
        <div><h4>${U.signals}</h4><div class="signals">${c.signals.map(s=>`<span>${s}</span>`).join('')}</div></div>
        <div><h4>${U.examples}</h4><div class="ex">${c.ex.map(([a,b])=>`<div><p class="es">${a}</p><p class="en2">${b}</p></div>`).join('')}</div></div>
      </div>
      <div class="col">
        <div><h4>${U.how}</h4><p class="how">${c.how}</p></div>
        ${examplesTable(t.id)}
        <div><h4>${U.watch}</h4><ul>${c.watch.map(w=>`<li>${w}</li>`).join('')}</ul></div>
        <div class="card-actions"><button class="btn tense" data-drill="${t.id}">${U.practiseTense(t.name)}</button></div>
      </div>
    </article>`;
    return card + (L.compares[t.id] ? compareHTML(L.compares[t.id]()) : '');
  }).join('');
  $('#v-learn').innerHTML=`
    <div class="intro"><h2>${L.title}</h2><p>${L.intro}</p></div>
    <div class="timeline">${L.timeline()}</div>
    <p class="tl-note">${L.note()}</p>
    <div class="jump" aria-label="${U.jump}">${C.tenses.map(t=>`<button class="tb" style="${tc(t.id)}" data-go="${t.id}">${t.name}</button>`).join('')}</div>
    ${cards}`;
}
$('#v-learn').addEventListener('click',e=>{
  const go=e.target.closest('[data-go]');
  if(go){ $('#tc-'+go.dataset.go)?.scrollIntoView({behavior:reduceMotion()?'auto':'smooth',block:'start'}); return; }
  const d=e.target.closest('[data-drill]');
  if(d){ D.settings.tenses=d.dataset.drill.split(','); if(d.dataset.mode) D.settings.mode=d.dataset.mode; save(); location.hash='practice'; nextQ(); }
});

/* ---------- TABLES ---------- */
function renderTables(){
  const v=verbBy(D.verb)||C.verbs[0];
  const q=($('#vsearch')?.value||'').trim().toLowerCase();
  if(!$('#vsearch')) $('#v-tables').innerHTML=`<div class="tables-head">
      <div><h2>${U.tablesTitle}</h2><p class="muted">${U.tablesSub(C.verbs.length,C.tenses.length)}</p></div>
      <input class="search" id="vsearch" type="search" placeholder="${U.search}" aria-label="${U.search}">
      <div class="verb-groups" id="vgroups"></div>
    </div>
    <div id="vbody"></div>`;
  $('#vgroups').innerHTML=C.groups.map(([g,label])=>{
    const vs=C.verbs.filter(x=>C.group(x)===g && (!q || x.inf.includes(q) || C.mean(x).toLowerCase().includes(q)));
    if(!vs.length) return '';
    return `<div class="vg"><span class="label">${label}</span>${vs.map(x=>`<button class="chip" data-verb="${x.inf}" aria-pressed="${x===v}">${x.inf}</button>`).join('')}</div>`;
  }).join('') || `<p class="muted">${U.noMatch}</p>`;
  $('#vbody').innerHTML=`
    <div class="verb-title"><h2>${v.inf}</h2><span class="muted" style="font-size:1.1rem">${esc(C.mean(v))}</span>
      <span class="label">${C.groups.find(g=>g[0]===C.group(v))[1]}</span></div>
    <div class="grid7">${C.tenses.map(t=>`<div class="tcard" style="${tc(t.id)}">
        <span class="tb">${t.name}</span>
        <table>${C.allPersons.map(i=>`<tr><td>${C.persons[i]}</td><td>${cell(v,t.id,i)}</td></tr>`).join('')}</table>
        ${C.tableNote(v,t.id)}
      </div>`).join('')}</div>
    <div class="legend">
      ${C.legend(v)}
      <span><span class="f irr" style="--tc:var(--muted)">${U.highlighted}</span> ${U.breaks}</span>
      <button class="btn ghost" data-practise-verb="${v.inf}">${U.practiseVerb(v.inf)}</button>
    </div>`;
}
$('#v-tables').addEventListener('click',e=>{
  const b=e.target.closest('[data-verb]');
  if(b){ D.verb=b.dataset.verb; save(); renderTables(); return; }
  const pv=e.target.closest('[data-practise-verb]');
  if(pv){ D.settings.set='only:'+pv.dataset.practiseVerb; save(); location.hash='practice'; nextQ(); }
});
$('#v-tables').addEventListener('input',e=>{ if(e.target.id==='vsearch') renderTables(); });

/* ---------- PRACTICE ---------- */
function verbsFor(set){
  if(set.startsWith('only:')) return [verbBy(set.slice(5))].filter(Boolean);
  return C.verbs.filter(v=>C.inSet(v,set));
}
function persons(){ return C.personIdx(D.settings); }
function pick(){
  const verbs=verbsFor(D.settings.set), ps=persons(), ts=D.settings.tenses;
  const items=[]; let total=0;
  for(const v of verbs) for(const t of ts){
    if(C.skip(v,t)) continue;
    for(const p of ps){
      let w=D.weak[`${v.inf}|${t}|${p}`]||1;
      if(Q && Q.v===v && Q.t===t) w*=0.08;
      items.push([v,t,p,w]); total+=w;
    }
  }
  if(!items.length) return null;
  let r=Math.random()*total;
  for(const it of items){ r-=it[3]; if(r<=0) return it; }
  return items[items.length-1];
}
function nextQ(){
  if(!verbsFor(D.settings.set).length) D.settings.set='top';
  let it=pick();
  if(!it){ D.settings.set='top'; it=pick(); }
  if(!it){ D.settings.tenses=[...C.defaults.tenses]; it=pick(); }
  const [v,t,p]=it;
  Q={v,t,p,pron:rand(C.pq[p]),mode:D.settings.mode};
  Q.segs=C.segs(v,t,p); Q.form=C.form(v,t,p);
  if(Q.mode==='context') Q.ctx=rand(C.ctx[t]);
  answered=false;
  renderPractice();
}
function sentenceHTML(withAnswer){
  const s=Q.ctx[0];
  const blank=withAnswer ? fmt(Q.segs) : '<span class="blank"></span>';
  const P=Q.pron.charAt(0).toUpperCase()+Q.pron.slice(1);
  return esc(s).replace('{P}',esc(P)).replace('{p}',esc(Q.pron)).replace('___',blank);
}
function questionHTML(){
  const t=T(Q.t);
  if(Q.mode==='recog'){
    const opts=D.settings.tenses.length>=2?D.settings.tenses:C.tenses.map(x=>x.id);
    return `<p class="label">${U.whichTense}</p>
      <div class="big-form">${esc(Q.form)}</div>
      <p class="inf"><b>${Q.v.inf}</b> <span class="muted">· ${esc(C.mean(Q.v))}</span></p>
      <div class="choices" id="choices">${C.tenses.filter(x=>opts.includes(x.id)).map(x=>`<button style="${tc(x.id)}" data-t="${x.id}">${x.name}</button>`).join('')}</div>`;
  }
  const dis=answered?'disabled':'';
  const input=`<form class="ansrow" id="ansForm" autocomplete="off">
      <input id="ans" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${U.typeForm}" aria-label="${U.yourAnswer}" ${dis}>
      <button class="btn" ${dis}>${U.check}</button>
    </form>
    ${C.accents?`<div class="accents" aria-label="${U.insertAccent}">${['á','é','í','ó','ú','ñ','ü'].map(c=>`<button type="button" data-ch="${c}" ${dis}>${c}</button>`).join('')}</div>`:''}
    ${C.inputTip?`<p class="mode-help">${C.inputTip}</p>`:''}`;
  if(Q.mode==='context'){
    return `<p class="label">${U.ctxPrompt}</p>
      <p class="sentence">${sentenceHTML(false)}</p>
      <p class="inf"><b>${Q.v.inf}</b> <span class="muted">· ${esc(C.mean(Q.v))}</span></p>
      <p><button class="hint-btn" id="hintBtn" type="button">${U.showMeaning}</button><span id="hint" class="muted" hidden>“${esc(Q.ctx[1])}”</span></p>
      ${input}`;
  }
  return `<div><span class="tb" style="${tc(Q.t)}">${t.name}</span> <span class="muted" style="font-size:.9rem;margin-left:4px">${t.gloss}</span></div>
    <div class="prompt" style="${tc(Q.t)}"><span>${esc(Q.pron)}</span><span class="blank"></span></div>
    <p class="inf"><b>${Q.v.inf}</b> <span class="muted">· ${esc(C.mean(Q.v))}</span></p>
    ${input}`;
}
function miniTable(v,t,hit){
  return `<table class="mini" style="${tc(t)}">${persons().map(i=>`<tr class="${i===hit?'hit':''}"><td>${C.persons[i]}</td><td>${cell(v,t,i)}</td></tr>`).join('')}</table>`;
}
function feedbackHTML(kind,extra=''){
  const ans=fmt(Q.segs,C.irr(Q.v,Q.t,Q.p)), t=T(Q.t);
  const cls=kind==='ok'||kind==='okacc'?'ok':kind==='almost'?'almost':'no';
  let ctx='';
  if(Q.mode==='context') ctx=`<p class="sentence" style="font-size:1.25rem">${sentenceHTML(true)}</p><p><span class="tb" style="${tc(Q.t)}">${t.name}</span> <span class="muted">${esc(Q.ctx[2])}</span></p>`;
  if(Q.mode==='recog') ctx=extra;
  return `<div class="fb">
    <div class="verdict ${cls}" style="${tc(Q.t)}">${U[kind]} ${ans}</div>
    ${ctx}
    <div class="fb-grid">
      <div><p class="label" style="margin-bottom:6px">${Q.v.inf} · ${t.name}</p>${miniTable(Q.v,Q.t,Q.p)}</div>
      <div><p class="label" style="margin-bottom:6px">${U.why}</p><ul class="notes">${C.notes(Q.v,Q.t,Q.p).map(x=>`<li>${x}</li>`).join('')}</ul></div>
    </div>
    <div><button class="btn" id="nextBtn">${U.next}</button></div>
  </div>`;
}
function record(correct,soft){
  const key=`${Q.v.inf}|${Q.t}|${Q.p}`;
  const st=D.stats[Q.t]||(D.stats[Q.t]={ok:0,n:0});
  st.n++; if(correct) st.ok++;
  if(correct){ D.weak[key]=(D.weak[key]||1)*0.6; if(D.weak[key]<1.05) delete D.weak[key]; }
  else D.weak[key]=Math.min((D.weak[key]||1)+(soft?1.5:3),12);
  session.n++;
  if(correct){ session.ok++; session.streak++; session.best=Math.max(session.best,session.streak); } else session.streak=0;
  save();
}
function check(raw){
  if(answered) return;
  const kind=C.check(raw,Q,D.settings);
  if(!kind) return;
  answered=true;
  record(kind==='ok'||kind==='okacc', kind==='almost');
  playSound(kind==='okacc'?'ok':kind);
  renderPractice(feedbackHTML(kind), raw);
}
function checkRecog(tid){
  if(answered) return;
  const ps=persons();
  const matches=t=>ps.some(p=>C.form(Q.v,t,p)===Q.form);
  const ok=matches(tid);
  const readings=[];
  for(const t of C.tenses) for(const p of ps) if(C.form(Q.v,t.id,p)===Q.form) readings.push(`${t.name} · ${C.persons[p]}`);
  answered=true;
  record(ok,false);
  playSound(ok?'ok':'no');
  renderPractice(feedbackHTML(ok?'ok':'no',`<p class="muted"><b>${esc(Q.form)}</b> = ${Q.v.inf}: ${readings.join(' / ')}</p>`));
  document.querySelectorAll('#choices button').forEach(b=>{
    b.disabled=true;
    if(matches(b.dataset.t)) b.classList.add('right');
    else if(b.dataset.t===tid) b.classList.add('wrong');
  });
}
function sidePanelHTML(){
  const st=D.settings;
  const setOpts=[...C.sets]; if(st.set.startsWith('only:')) setOpts.unshift([st.set,U.only(st.set.slice(5))]);
  const bars=C.tenses.map(t=>{ const s=D.stats[t.id]; const pct=s&&s.n?Math.round(100*s.ok/s.n):0;
    return `<div class="bar" style="${tc(t.id)}"><span class="nm">${t.short}</span><span class="track"><span class="fill" style="display:block;width:${pct}%"></span></span><span class="num">${s&&s.n?pct+'% · '+s.n:'–'}</span></div>`; }).join('');
  const weak=Object.entries(D.weak).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([key])=>{ const [inf,t,p]=key.split('|'); const v=verbBy(inf); if(!v||!T(t)) return '';
    return `<li><span>${fmt(C.segs(v,t,+p))}</span><span class="meta">${inf} · <span style="${tc(t)};color:var(--tc)">${T(t).short}</span> · ${C.persons[+p]}</span></li>`; }).join('');
  return `<div class="panel">
      <p class="label">${U.mode}</p>
      <div class="seg" role="group" aria-label="${U.mode}">${U.modes.map(([id,l])=>`<button data-mode="${id}" aria-pressed="${st.mode===id}">${l}</button>`).join('')}</div>
      <p class="mode-help">${U.modes.find(m=>m[0]===st.mode)[2]}</p>
      <p class="label">${U.tenses}</p>
      <div class="tchips">${C.tenses.map(t=>`<button style="${tc(t.id)}" data-tense="${t.id}" aria-pressed="${st.tenses.includes(t.id)}">${t.short}</button>`).join('')}</div>
      <label class="label" for="setSel">${U.verbs}</label>
      <select id="setSel">${setOpts.map(([id,l])=>`<option value="${esc(id)}" ${st.set===id?'selected':''}>${esc(l)}</option>`).join('')}</select>
      ${C.hasVos?`<label class="toggle"><input type="checkbox" id="vosT" ${st.vos?'checked':''}> ${U.vos}</label>`:''}
      ${C.accents?`<label class="toggle"><input type="checkbox" id="accT" ${st.accents?'checked':''}> ${U.accents}</label>`:''}
      <label class="toggle"><input type="checkbox" id="sndT" ${S.sound?'checked':''}> ${U.sound}</label>
    </div>
    <div class="panel">
      <p class="label">${U.accuracy}</p>
      <div class="bars">${bars}</div>
      ${weak?`<p class="label">${U.missing}</p><ul class="weak">${weak}</ul><p class="mode-help">${U.missingHelp}</p>`:''}
      <div id="resetZone"><button class="linkish" id="resetBtn">${U.reset}</button></div>
    </div>`;
}
function renderPractice(fb='', keep=''){
  if(!Q){ nextQ(); return; }
  const modeLabel=U.modes.find(m=>m[0]===Q.mode)[1];
  $('#v-practice').innerHTML=`<div class="practice">
    <div class="qcard" style="${tc(Q.t)}">
      <div class="qtop"><span class="label">${modeLabel}</span><span class="score">${U.score(session.ok,session.n,session.streak,session.best)}</span></div>
      ${questionHTML()}
      <div id="fb" aria-live="polite">${fb}</div>
    </div>
    <aside class="side-panel">${sidePanelHTML()}</aside>
  </div>`;
  const inp=$('#ans');
  if(inp) inp.value=keep;
  if(answered) $('#nextBtn')?.focus();
  else if(inp && location.hash==='#practice' && matchMedia('(hover:hover)').matches) inp.focus({preventScroll:true});
}
$('#v-practice').addEventListener('submit',e=>{ e.preventDefault(); check($('#ans').value); });
$('#v-practice').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.id==='nextBtn') return nextQ();
  if(b.dataset.ch){ const i=$('#ans'); i.setRangeText(b.dataset.ch,i.selectionStart,i.selectionEnd,'end'); i.focus(); return; }
  if(b.dataset.t && !answered) return checkRecog(b.dataset.t);
  if(b.id==='hintBtn'){ $('#hint').hidden=false; b.hidden=true; return; }
  if(b.dataset.mode){ D.settings.mode=b.dataset.mode; save(); return nextQ(); }
  if(b.dataset.tense){
    const ts=D.settings.tenses, id=b.dataset.tense;
    if(ts.includes(id)){ if(ts.length>1) ts.splice(ts.indexOf(id),1); } else ts.push(id);
    D.settings.tenses=C.tenses.map(t=>t.id).filter(x=>ts.includes(x));
    save(); return nextQ();
  }
  if(b.id==='resetBtn'){ $('#resetZone').innerHTML=`<div class="confirm">${U.resetQ} <button class="btn" id="resetYes">${U.resetYes}</button><button class="btn ghost" id="resetNo">${U.cancel}</button></div>`; return; }
  if(b.id==='resetYes'){ D.stats={}; D.weak={}; Object.assign(session,{n:0,ok:0,streak:0,best:0}); save(); return renderPractice(); }
  if(b.id==='resetNo'){ $('#resetZone').innerHTML=`<button class="linkish" id="resetBtn">${U.reset}</button>`; }
});
$('#v-practice').addEventListener('change',e=>{
  if(e.target.id==='setSel'){ D.settings.set=e.target.value; save(); nextQ(); }
  if(e.target.id==='vosT'){ D.settings.vos=e.target.checked; save(); nextQ(); }
  if(e.target.id==='accT'){ D.settings.accents=e.target.checked; save(); }
  if(e.target.id==='sndT'){ S.sound=e.target.checked; save(); if(S.sound) playSound('ok'); }
});

/* ---------- routing ---------- */
const VIEWS=['learn','tables','practice'];
function route(){
  let v=location.hash.slice(1);
  if(!VIEWS.includes(v)) v=VIEWS.includes(S.tab)?S.tab:'learn';
  S.tab=v; save();
  for(const id of VIEWS) $('#v-'+id).hidden = id!==v;
  document.querySelectorAll('.tabs a').forEach(a=>{ if(a.dataset.tab===v) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  if(v==='learn' && !$('#v-learn').innerHTML) renderLearn();
  if(v==='tables') renderTables();
  if(v==='practice' && !$('#v-practice').innerHTML) renderPractice();
}
addEventListener('hashchange',route);

applyCourse();
demoTick();
if(!reduceMotion()) setInterval(demoTick,1800);
route();
