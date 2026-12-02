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
    clickHear:'Click a form to hear it.',
    modes:{
      type:['Conjugate','You see the tense and the person. Type the form.'],
      context:['In context','A real sentence. Work out which tense fits and type the verb. The tense stays hidden until you answer.'],
      listen:['Listen','Hear a verb form and type what you heard. The tense is revealed after you answer.'],
      recog:['Recognise','You see a form. Pick the tense it belongs to.'],
      story:['Stories','Fill in every verb in a short story, then check them all at once.'],
      qn:['Questions & negatives','Turn the sentence into a negative or a question.'],
      test:['Test','20 questions, no hints until the end.'],
    },
    whichTense:'Which tense is this?', typeForm:'Type the verb form', yourAnswer:'Your answer', check:'Check',
    insertAccent:'Insert accented letter', ctxPrompt:'Which tense fits? Fill in the verb', showMeaning:'Show what the sentence means',
    ok:'Correct!', almost:'Almost. Check the accents:', okacc:'Correct. Spelled with accents:', no:'Not quite. The answer is',
    why:'Why', next:'Next →', alsoCorrect:'Also correct here:',
    score:(ok,n,s,b)=>`${ok}/${n} correct · streak ${s}${b>2?` · best ${b}`:''}`,
    mode:'Mode', tenses:'Tenses', verbs:'Verbs', vos:'Include vosotros (used in Spain)', accents:'Accents must be correct',
    sound:'Sound effects', readAloud:'Read answers aloud', voice:'Voice',
    accuracy:'Your accuracy per tense', missing:'Forms you keep missing', missingHelp:'These come up more often until you get them right.',
    reset:'Reset progress', resetQ:'Clear all scores and weak spots for this course?', resetYes:'Reset', cancel:'Cancel',
    only:inf=>`Only ${inf}`,
    hear:'Listen', play:'Play again', slower:'Slower', listenPrompt:'Type what you hear',
    noVoice:'Your browser has no Spanish voice, so this mode can\'t play anything. Chrome and Edge include one; on other browsers you can add a Spanish voice in your system\'s language settings.',
    switchToType:'Switch to Conjugate',
    dRegular:inf=>`That's what the regular pattern would give, but <b>${inf}</b> is irregular here.`,
    dPerson:(had,need)=>`That's the <b>${had}</b> form. You need the <b>${need}</b> form.`,
    dTense:(had,need)=>`That's the <b>${had}</b>. Here you need the <b>${need}</b>.`,
    dOther:(t1,p1,t2,p2)=>`That's the <b>${t1}</b> (${p1}). Here you need the <b>${t2}</b> (${p2}).`,
    storyOf:(i,n)=>`Story ${i} of ${n}`, pickStory:'Story', showTenses:'Show which tense each verb needs',
    storyHelp:'Fill in each verb in brackets. Press Enter to jump to the next one.',
    checkStory:'Check the story', storyScore:(a,n)=>`${a} of ${n} verbs correct`,
    showTr:'Show translation', listenStory:'Listen to the story', retry:'Try again', nextStory:'Next story',
    testTitle:'Test yourself', testIntro:n=>`${n} questions mixed from the tenses and verbs you've selected: half with the tense given, half in real sentences. No hints until the end, then you'll see your score and every mistake.`,
    start:'Start the test', qOf:(i,n)=>`Question ${i} of ${n}`, skipHint:'Not sure? Leave it empty and press Enter to skip.',
    result:'Your result',
    band:pct=>pct>=90?'Excellent!':pct>=70?'Good work.':pct>=50?'Getting there. Go through your mistakes below.':'Keep practising. These are the forms to work on:',
    mistakes:'Your mistakes', noMistakes:'No mistakes. Perfect score!', yours:'You wrote', empty:'(empty)', correctIs:'Correct',
    newTest:'New test', backPractice:'Back to practice',
    makeNeg:'Make it negative', makeQ:'Make it a question', qnPlaceholder:'Type the whole sentence',
  },
  es:{
    nav:{learn:'Aprender',tables:'Tablas de verbos',practice:'Practicar'},
    jump:'Ir a un tiempo',
    when:'Cuándo se usa', signals:'Palabras clave', examples:'Ejemplos', how:'Cómo se forma', watch:'Cuidado con',
    practiseTense:n=>`Practicar: ${n}`,
    tablesTitle:'Tablas de verbos', tablesSub:(n,k)=>`${n} verbos comunes en los ${k} tiempos. Elige uno.`,
    search:'Busca en inglés o en español', noMatch:'Ningún verbo coincide con tu búsqueda.',
    highlighted:'resaltado', breaks:'= no sigue el patrón regular', practiseVerb:inf=>`Practicar ${inf}`,
    clickHear:'Haz clic en una forma para escucharla.',
    modes:{
      type:['Conjugar','Ves el tiempo y la persona. Escribe la forma del verbo.'],
      context:['En contexto','Una oración real. Decide qué tiempo va y escribe el verbo. El tiempo se revela cuando contestas.'],
      listen:['Escuchar','Escucha una forma del verbo y escribe lo que oíste. El tiempo se revela cuando contestas.'],
      recog:['Reconocer','Ves una forma del verbo. Elige a qué tiempo pertenece.'],
      story:['Historias','Completa todos los verbos de una historia corta y revísalos al final.'],
      qn:['Preguntas y negativos','Convierte la oración en negativa o en pregunta.'],
      test:['Examen','20 preguntas, sin pistas hasta el final.'],
    },
    whichTense:'¿Qué tiempo es?', typeForm:'Escribe la forma del verbo', yourAnswer:'Tu respuesta', check:'Revisar',
    insertAccent:'Insertar letra', ctxPrompt:'¿Qué tiempo va aquí? Completa con el verbo', showMeaning:'Ver qué significa la oración',
    ok:'¡Correcto!', almost:'Casi. Revisa los acentos:', okacc:'Correcto. Con acentos:', no:'No exactamente. La respuesta es',
    why:'Por qué', next:'Siguiente →', alsoCorrect:'También vale aquí:',
    score:(ok,n,s,b)=>`${ok}/${n} correctas · racha ${s}${b>2?` · mejor ${b}`:''}`,
    mode:'Modo', tenses:'Tiempos', verbs:'Verbos', vos:'', accents:'',
    sound:'Efectos de sonido', readAloud:'Leer las respuestas en voz alta', voice:'Voz',
    accuracy:'Tu precisión por tiempo', missing:'Formas que se te dificultan', missingHelp:'Te saldrán más seguido hasta que las aciertes.',
    reset:'Borrar progreso', resetQ:'¿Borrar todos los puntajes y puntos débiles de este curso?', resetYes:'Borrar', cancel:'Cancelar',
    only:inf=>`Solo ${inf}`,
    hear:'Escuchar', play:'Escuchar otra vez', slower:'Más despacio', listenPrompt:'Escribe lo que oyes',
    noVoice:'Tu navegador no tiene una voz en inglés, así que este modo no puede reproducir nada. Chrome y Edge ya traen una; en otros navegadores puedes agregar una voz en inglés en la configuración de idioma de tu sistema.',
    switchToType:'Cambiar a Conjugar',
    dRegular:inf=>`Así sería si fuera regular, pero <b>${inf}</b> es irregular aquí.`,
    dPerson:(had,need)=>`Esa es la forma de <b>${had}</b>. Aquí necesitas la de <b>${need}</b>.`,
    dTense:(had,need)=>`Eso es el <b>${had}</b>. Aquí va el <b>${need}</b>.`,
    dOther:(t1,p1,t2,p2)=>`Eso es el <b>${t1}</b> (${p1}). Aquí va el <b>${t2}</b> (${p2}).`,
    storyOf:(i,n)=>`Historia ${i} de ${n}`, pickStory:'Historia', showTenses:'Mostrar qué tiempo necesita cada verbo',
    storyHelp:'Completa cada verbo entre paréntesis. Con Enter pasas al siguiente.',
    checkStory:'Revisar la historia', storyScore:(a,n)=>`${a} de ${n} verbos correctos`,
    showTr:'Ver traducción', listenStory:'Escuchar la historia', retry:'Intentar de nuevo', nextStory:'Siguiente historia',
    testTitle:'Ponte a prueba', testIntro:n=>`${n} preguntas con los tiempos y verbos que elegiste: la mitad con el tiempo indicado y la otra mitad en oraciones reales. Sin pistas hasta el final; luego verás tu puntaje y todos tus errores.`,
    start:'Empezar el examen', qOf:(i,n)=>`Pregunta ${i} de ${n}`, skipHint:'¿No sabes? Déjala vacía y presiona Enter para saltarla.',
    result:'Tu resultado',
    band:pct=>pct>=90?'¡Excelente!':pct>=70?'Buen trabajo.':pct>=50?'Vas bien. Revisa tus errores abajo.':'Sigue practicando. Estas son las formas que debes repasar:',
    mistakes:'Tus errores', noMistakes:'Sin errores. ¡Puntuación perfecta!', yours:'Escribiste', empty:'(vacío)', correctIs:'Correcto',
    newTest:'Nuevo examen', backPractice:'Volver a practicar',
    makeNeg:'Hazla negativa', makeQ:'Conviértela en pregunta', qnPlaceholder:'Escribe la oración completa',
  },
};

/* ---------- helpers (also used by the course files at render time) ---------- */
const $ = (s,r=document)=>r.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rand = a=>a[Math.floor(Math.random()*a.length)];
const reduceMotion = ()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPK = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
let C, U, D;                       // current course, its UI strings, its saved data
function tc(id){ const t=C.tenses.find(x=>x.id===id); return `--tc:var(--t-${t?t.color:id})`; }
function k(id,text){ return `<span class="k" style="${tc(id)}">${text}</span>`; }
function kb(id,text){ return `<b style="${tc(id)};color:var(--tc)">${text}</b>`; }
function T(id){ return C.tenses.find(t=>t.id===id); }
function fmt(segs,irr){ if(!segs) return '<span class="f muted">—</span>'; return `<span class="f${irr?' irr':''}">${segs.map(([s,h])=>h?`<span class="en">${esc(s)}</span>`:esc(s)).join('')}</span>`; }
function verbBy(inf){ return C.verbs.find(v=>v.inf===inf); }

/* forms are pure, so cache them per course */
const memo=new Map();
function segsOf(v,t,p){ const key=`${C.id}|${v.inf}|${t}|${p}`; if(!memo.has(key)) memo.set(key,C.segs(v,t,p)||null); return memo.get(key); }
function formOf(v,t,p){ const s=segsOf(v,t,p); return s?s.map(x=>x[0]).join(''):''; }
const irrMemo=new Map();
function irrOf(v,t,p){ const key=`${C.id}|${v.inf}|${t}|${p}`; if(!irrMemo.has(key)) irrMemo.set(key,!!C.irr(v,t,p)); return irrMemo.get(key); }
function cell(v,t,p){ return fmt(segsOf(v,t,p), irrOf(v,t,p)); }

/* ---------- storage: progress is saved in this browser, separately per course ---------- */
const KEY='tiempos-v2';
let S=null;
try{ S=JSON.parse(localStorage.getItem(KEY)); }catch(e){}
if(!S){
  S={course:'es',tab:'learn',sound:true};
  try{ const old=JSON.parse(localStorage.getItem('tiempos-v1')); if(old) { S.es={settings:old.settings,stats:old.stats,weak:old.weak,verb:old.verb}; S.tab=old.tab||'learn'; } }catch(e){}
}
if(S.sound===undefined) S.sound=true;
if(S.speakAnswers===undefined) S.speakAnswers=true;
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} }
function dataFor(id){
  const c=COURSES[id], d=S[id]||(S[id]={});
  d.settings=Object.assign({},c.defaults,d.settings||{});
  d.settings.tenses=(d.settings.tenses||[]).filter(t=>c.tenses.some(x=>x.id===t));
  if(!d.settings.tenses.length) d.settings.tenses=[...c.defaults.tenses];
  if(!c.modes.includes(d.settings.mode)) d.settings.mode='type';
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

/* ---------- speech (browser voices, no files) ---------- */
const SPEECH = typeof window.speechSynthesis!=='undefined' && typeof window.SpeechSynthesisUtterance!=='undefined';
let voices=[];
function loadVoices(){ try{ voices=speechSynthesis.getVoices()||[]; }catch(e){ voices=[]; } }
function courseVoices(){ return voices.filter(v=>(v.lang||'').toLowerCase().replace('_','-').startsWith(C.speech.lang)); }
function pickVoice(){
  const list=courseVoices(); if(!list.length) return null;
  const saved=list.find(v=>v.name===D.voice); if(saved) return saved;
  for(const pref of C.speech.prefer){ const m=list.find(v=>(v.lang||'').replace('_','-').toLowerCase()===pref.toLowerCase()); if(m) return m; }
  return list[0];
}
function canSpeak(){ return SPEECH && courseVoices().length>0; }
function speak(text,rate=1){
  if(!SPEECH || !text) return;
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text), v=pickVoice();
    if(v){ u.voice=v; u.lang=v.lang; } else u.lang=C.speech.prefer[0];
    u.rate=rate*(C.speech.rate||1);
    speechSynthesis.speak(u);
  }catch(e){}
}
function sayBtn(text){ return SPEECH&&text ? `<button type="button" class="say" data-say="${esc(text)}" aria-label="${U.hear}" title="${U.hear}">${SPK}</button>` : ''; }
function voiceSelectHTML(){
  const list=SPEECH?courseVoices():[];
  if(list.length<2) return '';
  const cur=pickVoice();
  return `<label class="label" for="voiceSel">${U.voice}</label>
    <select id="voiceSel">${list.map(v=>`<option value="${esc(v.name)}" ${cur&&cur.name===v.name?'selected':''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>`;
}
if(SPEECH){
  loadVoices();
  const onVoices=()=>{
    loadVoices();
    const z=$('#voiceZone'); if(z) z.innerHTML=voiceSelectHTML();
    if($('#noVoice') && canSpeak()) renderPractice();
  };
  try{ speechSynthesis.addEventListener('voiceschanged',onVoices); }catch(e){ try{ speechSynthesis.onvoiceschanged=onVoices; }catch(_){} }
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-say]'); if(b) speak(b.dataset.say); });

/* ---------- accent shortcuts and accent buttons ---------- */
const ACC={"a'":'á',"e'":'é',"i'":'í',"o'":'ó',"u'":'ú',"A'":'Á',"E'":'É',"I'":'Í',"O'":'Ó',"U'":'Ú','n~':'ñ','N~':'Ñ','u"':'ü','U"':'Ü'};
let lastAns=null;
document.addEventListener('focusin',e=>{ if(e.target.matches && e.target.matches('input.ans')) lastAns=e.target; });
document.addEventListener('input',e=>{
  const el=e.target;
  if(!el.matches || !el.matches('input.ans')) return;
  if(C.accents){
    const pos=el.selectionStart??el.value.length, before=el.value.slice(0,pos), two=before.slice(-2);
    if(ACC[two]){ el.value=before.slice(0,-2)+ACC[two]+el.value.slice(pos); try{ el.setSelectionRange(pos-1,pos-1); }catch(_){} }
  }
  if(el.dataset.b!==undefined && ST) ST.vals[el.dataset.b]=el.value;
});
function accentBar(dis=''){
  if(!C.accents) return '';
  return `<div class="accents" aria-label="${U.insertAccent}">${['á','é','í','ó','ú','ñ','ü'].map(c=>`<button type="button" data-ch="${c}" ${dis}>${c}</button>`).join('')}</div>`;
}
function insertAccent(ch){
  let i=(lastAns && document.contains(lastAns) && !lastAns.disabled) ? lastAns : $('#ans');
  if(!i || i.disabled) return;
  const s=i.selectionStart??i.value.length, e=i.selectionEnd??s;
  i.setRangeText(ch,s,e,'end'); i.focus();
  i.dispatchEvent(new Event('input',{bubbles:true}));
}

/* ---------- course switching ---------- */
const urlCourse = new URLSearchParams(location.search).get('learn');
if(urlCourse==='english') S.course='en'; else if(urlCourse==='spanish') S.course='es';
if(!COURSES[S.course]) S.course='es';

let Q=null, answered=false, ST=null, TS=null, ctxRecent=[];
const session={n:0,ok:0,streak:0,best:0};

/* ---------- background words: endings and irregular forms of the current course, in their tense colours ---------- */
const BG_WORDS={
  es:[['-aba','imperf'],['-ía','imperf'],['-é','indef'],['-ó','indef'],['fui','indef'],['tuve','indef'],['hablo','pres'],['soy','pres'],
      ['he ido','perf'],['-ado','perf'],['había','plus'],['voy a','irA'],['-ré','fut'],['-ría','cond'],['haya','subj'],['-emos','subj'],
      ['fuera','impsubj'],['-ara','impsubj'],['¡ven!','imper'],['¡no digas!','imperNeg'],['me levanto','pres'],['-ieron','indef'],
      ['estaba','imperf'],['dijo','indef'],['hice','indef'],['diría','cond'],['tendré','fut'],['sea','subj'],['-ando','pres'],['puse','indef']],
  en:[['-s','ps'],['works','ps'],['-ing','pc'],['is working','pc'],['-ed','past'],['went','past'],['saw','past'],['was','pastc'],
      ['were','pastc'],['used to','usedto'],['have','pp'],['been','pp'],['gone','pp'],['has been','ppc'],['had','pastp'],['will','will'],
      ["'ll",'will'],['going to','goingto'],['would','would'],["I'd",'would'],['did','past'],["doesn't",'ps'],['taught','past'],
      ['-ied','past'],['bought','past'],['written','pp'],['thought','past'],['am','ps'],['spoke','past'],['done','pp']],
};
let bgCols=0;
function paintBg(force){
  const el=$('#bgWords'); if(!el) return;
  const narrow=innerWidth<640, cols=narrow?3:6, rows=narrow?8:5;
  if(!force && cols===bgCols) return;
  bgCols=cols;
  const words=[...BG_WORDS[C.id]].sort(()=>Math.random()-.5);
  const r=(a,b)=>a+Math.random()*(b-a);
  let html='';
  for(let i=0;i<cols*rows && i<words.length;i++){
    const [w,t]=words[i], c=i%cols, row=Math.floor(i/cols);
    const x=(c+r(.2,.8))/cols*100, y=(row+r(.2,.8))/rows*100;      // one word per grid cell, jittered: spread out, never clumped
    const size=narrow?r(1.3,2.6):r(1.8,4.6);
    html+=`<span style="${tc(t)};left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;font-size:${size.toFixed(2)}rem;--r:${r(-14,14).toFixed(1)}deg;--d:${r(9,17).toFixed(1)}s;--dl:${(-r(0,17)).toFixed(1)}s">${esc(w)}</span>`;
  }
  el.innerHTML=html;
}
let bgTimer; addEventListener('resize',()=>{ clearTimeout(bgTimer); bgTimer=setTimeout(()=>paintBg(false),200); });

function applyCourse(){
  C=COURSES[S.course]; U=STR[C.ui]; D=dataFor(S.course);
  document.documentElement.lang=C.htmlLang;
  document.title=C.docTitle;
  $('#tagline').textContent=C.tagline;
  document.querySelectorAll('.tabs a').forEach(a=>a.textContent=U.nav[a.dataset.tab]);
  document.querySelectorAll('[data-course]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.course===S.course));
  try{ history.replaceState(null,'',`?learn=${C.param}${location.hash}`); }catch(e){}
  paintBg(true);
}
function switchCourse(id){
  if(id===S.course) return;
  S.course=id; save();
  Q=null; answered=false; ST=null; TS=null; ctxRecent=[]; Object.assign(session,{n:0,ok:0,streak:0,best:0});
  if(SPEECH) try{ speechSynthesis.cancel(); }catch(e){}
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
  const vs=C.learn.exampleVerbs.map(([inf,label])=>[verbBy(inf),label]);
  const rows=C.allPersons.map(i=>`<tr><td>${C.personLabel(t,i)||C.persons[i]}</td>${vs.map(([v])=>`<td>${cell(v,t,i)}</td>`).join('')}</tr>`).join('');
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
    <div class="card-actions"><button class="btn ghost" data-drill="${d.drill}" data-mode="${d.mode||'context'}"${d.set?` data-set="${d.set}"`:''}>${d.btn}</button></div>
  </section>`;
}
const plainText=html=>html.replace(/<[^>]+>/g,'');
function renderLearn(){
  const L=C.learn;
  const cards=C.tenses.map(t=>{
    const c=L.cards[t.id];
    if(!c) return '';
    const card=`<article class="tense-card" id="tc-${t.id}" style="${tc(t.id)}">
      <header><h2>${t.name}</h2><p class="gl">${t.sub} · <b>${t.gloss}</b></p></header>
      <div class="col">
        <div><h4>${U.when}</h4><ul>${c.when.map(w=>`<li>${w}</li>`).join('')}</ul></div>
        <div><h4>${U.signals}</h4><div class="signals">${c.signals.map(s=>`<span>${s}</span>`).join('')}</div></div>
        <div><h4>${U.examples}</h4><div class="ex">${c.ex.map(([a,b])=>`<div><p class="es">${a} ${sayBtn(plainText(a))}</p><p class="en2">${b}</p></div>`).join('')}</div></div>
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
  if(e.target.closest('[data-say]')) return;
  const go=e.target.closest('[data-go]');
  if(go){ $('#tc-'+go.dataset.go)?.scrollIntoView({behavior:reduceMotion()?'auto':'smooth',block:'start'}); return; }
  const d=e.target.closest('[data-drill]');
  if(d){
    D.settings.tenses=d.dataset.drill.split(',').filter(t=>T(t));
    if(d.dataset.mode && C.modes.includes(d.dataset.mode)) D.settings.mode=d.dataset.mode;
    else if(['story','test'].includes(D.settings.mode)) D.settings.mode='type';
    if(d.dataset.set) D.settings.set=d.dataset.set;
    save(); Q=null; TS=null; location.hash='practice'; nextQ();
  }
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
  const td=(t,i)=>{ const f=formOf(v,t,i); return SPEECH&&f ? `<td class="sayable" data-say="${esc(f)}" title="${U.hear}">${cell(v,t,i)}</td>` : `<td>${cell(v,t,i)}</td>`; };
  $('#vbody').innerHTML=`
    <div class="verb-title"><h2>${v.inf}</h2>${sayBtn(v.inf)}<span class="muted" style="font-size:1.1rem">${esc(C.mean(v))}</span>
      <span class="label">${C.groups.find(g=>g[0]===C.group(v))[1]}</span></div>
    <div class="grid7">${C.tenses.map(t=>`<div class="tcard" style="${tc(t.id)}">
        <span class="tb">${t.name}</span>
        <table>${C.allPersons.map(i=>`<tr><td>${C.personLabel(t.id,i)||C.persons[i]}</td>${td(t.id,i)}</tr>`).join('')}</table>
        ${C.tableNote(v,t.id)}
      </div>`).join('')}</div>
    <div class="legend">
      ${C.legend(v)}
      <span><span class="f irr" style="--tc:var(--muted)">${U.highlighted}</span> ${U.breaks}</span>
      ${SPEECH?`<span>${U.clickHear}</span>`:''}
      <button class="btn ghost" data-practise-verb="${v.inf}">${U.practiseVerb(v.inf)}</button>
    </div>`;
}
$('#v-tables').addEventListener('click',e=>{
  const b=e.target.closest('[data-verb]');
  if(b){ D.verb=b.dataset.verb; save(); renderTables(); return; }
  const pv=e.target.closest('[data-practise-verb]');
  if(pv){
    D.settings.set='only:'+pv.dataset.practiseVerb;
    if(['story','test','context'].includes(D.settings.mode)) D.settings.mode='type';
    save(); Q=null; location.hash='practice'; nextQ();
  }
});
$('#v-tables').addEventListener('input',e=>{ if(e.target.id==='vsearch') renderTables(); });

/* ---------- PRACTICE: building questions ---------- */
function verbsFor(set){
  if(set.startsWith('only:')) return [verbBy(set.slice(5))].filter(Boolean);
  return C.verbs.filter(v=>C.inSet(v,set));
}
function pick(exclude){          // exclude: optional Set of "inf|tense|person" keys to avoid (used by the test)
  const verbs=verbsFor(D.settings.set), ts=D.settings.tenses;
  const items=[]; let total=0;
  for(const v of verbs) for(const t of ts){
    if(C.skip(v,t)) continue;
    for(const p of C.personsFor(t,D.settings)){
      if(!formOf(v,t,p)) continue;
      let w=D.weak[`${v.inf}|${t}|${p}`]||1;
      if(Q && Q.v===v && Q.t===t) w*=0.08;
      if(exclude && exclude.has(`${v.inf}|${t}|${p}`)) continue;
      items.push([v,t,p,w]); total+=w;
    }
  }
  if(!items.length) return null;
  let r=Math.random()*total;
  for(const it of items){ r-=it[3]; if(r<=0) return it; }
  return items[items.length-1];
}
function finishQ(q){
  q.segs=segsOf(q.v,q.t,q.p); q.form=formOf(q.v,q.t,q.p);
  q.alt=(q.alt||[]).filter(tt=>T(tt) && formOf(q.v,tt,q.p));
  q.accept=[...new Set([q.t,...q.alt].flatMap(tt=>C.accepts(q.v,tt,q.p,q.pron)))];
  return q;
}
function poolSize(){              // how many different verb/tense/person questions the current selection allows
  let n=0; for(const v of verbsFor(D.settings.set)) for(const t of D.settings.tenses){ if(C.skip(v,t)) continue; for(const p of C.personsFor(t,D.settings)) if(formOf(v,t,p)) n++; }
  return n;
}
function testLength(){ return Math.max(1,Math.min(TEST_N,poolSize())); }
function newConjQ(mode,exclude){
  let it=pick(exclude);
  if(!it && exclude) return null;                       // test: every different question has been used
  if(!it){ D.settings.set='top'; it=pick(); }
  if(!it){ D.settings.tenses=[...C.defaults.tenses]; it=pick(); }
  if(!it) return null;
  const [v,t,p]=it;
  return finishQ({v,t,p,pron:C.pron(t,p),mode,alt:[]});
}
function bankEntries(){
  const ts=D.settings.tenses;
  return (C.bank||[]).map((b,i)=>({b,i})).filter(({b})=>{ const v=verbBy(b[1]); return ts.includes(b[0]) && v && formOf(v,b[0],b[2]); });
}
/* strictUsed (test only): a Set of bank indices already used in this test. Then only unused sentences with
   verbs from the chosen set are allowed, and null means "none left" so the test asks a conjugation question instead. */
function newCtxQ(mode,strictUsed){
  const all=bankEntries(); if(!all.length) return null;
  const set=D.settings.set;
  const inSetOf=({b})=>{ const v=verbBy(b[1]); return set.startsWith('only:') ? v.inf===set.slice(5) : C.inSet(v,set); };
  const inSet=all.filter(inSetOf);
  let list;
  if(strictUsed){
    list=inSet.filter(({i})=>!strictUsed.has(i));
    if(!list.length) return null;
  } else {
    const recent=ctxRecent.slice(-Math.min(10,all.length-1));       // never more than "all but one", so something is always fresh
    const fresh=e=>!recent.includes(e.i);
    // prefer: chosen verbs not seen recently → other verbs not seen recently → chosen verbs → anything
    list=[inSet.filter(fresh), all.filter(fresh), all].find(l=>l.length);
  }
  const {b,i}=rand(list);
  if(strictUsed) strictUsed.add(i);
  ctxRecent.push(i); if(ctxRecent.length>10) ctxRecent.shift();
  const [t,inf,p,s,tr,why,alt]=b;
  return finishQ({v:verbBy(inf),t,p,pron:C.pron(t,p),mode,ctx:{s,tr,why},alt:alt||[]});
}
function ensureMode(){
  if(!C.modes.includes(D.settings.mode) || (D.settings.mode==='qn' && !C.qn)) D.settings.mode='type';
}
function nextQ(){
  ensureMode();
  const mode=D.settings.mode;
  if(mode==='story'){ if(!ST) ST=parseStory(0); renderPractice(); return; }
  if(mode==='test'){ if(!TS) TS={phase:'intro'}; renderPractice(); return; }
  if(!verbsFor(D.settings.set).length) D.settings.set='top';
  let q = mode==='context' ? newCtxQ('context') : null;
  if(!q) q=newConjQ(mode==='context'?'type':mode);
  if(!q) return;
  if(mode==='qn'){ q.kind=Math.random()<.5?'neg':'q'; q.qn=C.qn(q.v,q.t,q.p,q.pron,q.kind); }
  q.forMode=mode;
  Q=q; answered=false;
  renderPractice();
  if(mode==='listen' && canSpeak()) setTimeout(()=>{ if(Q===q && !answered) speak(q.form); },250);
}

/* ---------- PRACTICE: rendering ---------- */
function sentenceHTML(q,withAnswer){
  const s=q.ctx.s;
  const i=s.indexOf('___');
  const blank=withAnswer ? fmt(q.segs) : '<span class="blank"></span>';
  return esc(s.slice(0,i))+blank+esc(s.slice(i+3));
}
function filledSentence(q){
  const s=q.ctx.s, i=s.indexOf('___');
  let f=q.form; if(i===0) f=f.charAt(0).toUpperCase()+f.slice(1);
  return s.slice(0,i)+f+s.slice(i+3);
}
function infLine(q){ return `<p class="inf"><b>${q.v.inf}</b> <span class="muted">· ${esc(C.mean(q.v))}</span></p>`; }
function answerForm(placeholder){
  const dis=answered?'disabled':'';
  return `<form class="ansrow" id="ansForm" autocomplete="off">
      <input id="ans" class="ans" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${placeholder||U.typeForm}" aria-label="${U.yourAnswer}" ${dis}>
      <button class="btn" ${dis}>${U.check}</button>
    </form>
    ${accentBar(dis)}
    ${C.inputTip&&!answered?`<p class="mode-help">${C.inputTip}</p>`:''}`;
}
function questionHTML(){
  const t=T(Q.t);
  if(Q.mode==='recog'){
    const opts=D.settings.tenses.length>=2?D.settings.tenses:C.tenses.map(x=>x.id);
    return `<p class="label">${U.whichTense}</p>
      <div class="big-form">${esc(Q.form)} ${sayBtn(Q.form)}</div>
      ${infLine(Q)}
      <div class="choices" id="choices">${C.tenses.filter(x=>opts.includes(x.id)).map(x=>`<button style="${tc(x.id)}" data-t="${x.id}">${x.name}</button>`).join('')}</div>`;
  }
  if(Q.mode==='listen'){
    if(!canSpeak()) return `<p class="label">${U.modes.listen[0]}</p>
      <p class="diag" id="noVoice">${U.noVoice}</p>
      <div><button class="btn ghost" data-mode="type">${U.switchToType}</button></div>`;
    return `<p class="label">${U.listenPrompt}</p>
      <div class="listen-row"><button type="button" class="btn big-play" id="playBtn">${SPK} ${U.play}</button>
        <button type="button" class="btn ghost" id="slowBtn">${U.slower}</button></div>
      ${answerForm()}`;
  }
  if(Q.mode==='qn'){
    return `<p class="label">${Q.kind==='neg'?U.makeNeg:U.makeQ}</p>
      <p class="qn-sentence">${esc(Q.qn.affirm)} ${sayBtn(Q.qn.affirm)}</p>
      <div><span class="tb" style="${tc(Q.t)}">${t.name}</span></div>
      ${answerForm(U.qnPlaceholder)}`;
  }
  if(Q.mode==='context'){
    return `<p class="label">${U.ctxPrompt}</p>
      <p class="sentence">${sentenceHTML(Q,false)}</p>
      <p class="inf"><b>(${Q.v.inf} · ${esc(C.personLabel(Q.t,Q.p))})</b> <span class="muted">${esc(C.mean(Q.v))}</span></p>
      <p><button class="hint-btn" id="hintBtn" type="button">${U.showMeaning}</button><span id="hint" class="muted" hidden>“${esc(Q.ctx.tr)}”</span></p>
      ${answerForm()}`;
  }
  return `<div><span class="tb" style="${tc(Q.t)}">${t.name}</span> <span class="muted" style="font-size:.9rem;margin-left:4px">${t.gloss}</span></div>
    <div class="prompt" style="${tc(Q.t)}"><span>${esc(Q.pron)}</span><span class="blank"></span></div>
    ${infLine(Q)}
    ${answerForm()}`;
}
function miniTable(v,t,hit){
  return `<table class="mini" style="${tc(t)}">${C.personsFor(t,D.settings).map(i=>`<tr class="${i===hit?'hit':''}"><td>${esc(C.personLabel(t,i))}</td><td>${cell(v,t,i)}</td></tr>`).join('')}</table>`;
}
function feedbackHTML(kind,diag='',extra=''){
  const t=T(Q.t);
  const cls=kind==='ok'||kind==='okacc'?'ok':kind==='almost'?'almost':'no';
  const isQn=Q.mode==='qn';
  const ans=isQn ? `<span class="qn-ans">${esc(Q.qn.show)}</span>` : fmt(Q.segs,irrOf(Q.v,Q.t,Q.p));
  const sayText=isQn?Q.qn.show:(Q.ctx?filledSentence(Q):Q.form);
  let ctx='';
  if(Q.mode==='context'){
    const alts=Q.alt.map(tt=>`<span class="f">${esc(formOf(Q.v,tt,Q.p))}</span> <span class="tb" style="${tc(tt)}">${T(tt).name}</span>`).join(' ');
    ctx=`<p class="sentence small">${sentenceHTML(Q,true)}</p>
      <p><span class="tb" style="${tc(Q.t)}">${t.name}</span> <span class="muted">${esc(Q.ctx.why)}</span></p>
      ${alts?`<p class="muted">${U.alsoCorrect} ${alts}</p>`:''}
      <p class="muted">“${esc(Q.ctx.tr)}”</p>`;
  }
  if(Q.mode==='listen') ctx=`<p><span class="tb" style="${tc(Q.t)}">${t.name}</span> <span class="muted">· ${esc(C.personLabel(Q.t,Q.p))} · ${Q.v.inf} (${esc(C.mean(Q.v))})</span></p>`;
  if(Q.mode==='recog') ctx=extra;
  const lower = isQn
    ? `<div><p class="label" style="margin-bottom:6px">${U.why}</p><ul class="notes">${(C.qnNotes?C.qnNotes(Q):[]).map(x=>`<li>${x}</li>`).join('')}</ul></div>`
    : `<div class="fb-grid">
      <div><p class="label" style="margin-bottom:6px">${Q.v.inf} · ${t.name}</p>${miniTable(Q.v,Q.t,Q.p)}</div>
      <div><p class="label" style="margin-bottom:6px">${U.why}</p><ul class="notes">${C.notes(Q.v,Q.t,Q.p).map(x=>`<li>${x}</li>`).join('')}</ul></div>
    </div>`;
  return `<div class="fb">
    <div class="verdict ${cls}" style="${tc(Q.t)}">${U[kind]} ${ans} ${sayBtn(sayText)}</div>
    ${diag?`<p class="diag">${diag}</p>`:''}
    ${ctx}
    ${lower}
    <div><button class="btn" id="nextBtn">${U.next}</button></div>
  </div>`;
}

/* ---------- mistake diagnosis ---------- */
function diagnose(raw){
  const cands=(C.diagInputs(raw)||[]).filter(Boolean);
  if(!cands.length) return '';
  const extra=C.diagExtra?C.diagExtra(cands,Q):'';
  if(extra) return extra;
  const v=Q.v, target=Q.form.toLowerCase();
  const eq=(a,b)=>C.eqLoose(a,b.toLowerCase());
  const reg=C.regularForm(v,Q.t,Q.p);
  if(reg && reg.toLowerCase()!==target && cands.some(c=>eq(c,reg))) return U.dRegular(v.inf);
  const hits=[];
  for(const t of C.tenses) for(const p of C.allPersons){
    if(t.id===Q.t && p===Q.p) continue;
    const f=formOf(v,t.id,p);
    if(f && f.toLowerCase()!==target && cands.some(c=>eq(c,f))) hits.push({t:t.id,p});
  }
  if(!hits.length) return '';
  const same=hits.find(h=>h.t===Q.t);
  if(same) return U.dPerson(esc(C.personLabel(Q.t,same.p)), esc(C.personLabel(Q.t,Q.p)));
  const sp=hits.find(h=>h.p===Q.p);
  if(sp) return U.dTense(T(sp.t).name, T(Q.t).name);
  const h=hits[0];
  return U.dOther(T(h.t).name, esc(C.personLabel(h.t,h.p)), T(Q.t).name, esc(C.personLabel(Q.t,Q.p)));
}

/* ---------- answering ---------- */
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
function speakAnswer(){
  if(!S.speakAnswers || !canSpeak()) return;
  if(Q.mode==='listen') return;   // you just heard it; repeating it after answering is confusing
  const q=Q, text=q.mode==='qn'?q.qn.show:(q.ctx?filledSentence(q):q.form);
  setTimeout(()=>{ if(Q===q) speak(text); },450);
}
function check(raw){
  if(answered) return;
  let kind, diag='';
  if(Q.mode==='qn'){
    if(!raw.trim()) return;
    kind=C.qnMatch(raw,Q);
    if(kind==='no') diag=(C.qnDiag&&C.qnDiag(raw,Q))||'';
  } else {
    kind=C.match(raw,Q.accept,D.settings);
    if(!kind) return;
    if(kind==='no') diag=diagnose(raw);
  }
  answered=true;
  record(kind==='ok'||kind==='okacc', kind==='almost');
  playSound(kind==='okacc'?'ok':kind);
  renderPractice(feedbackHTML(kind,diag), raw);
  speakAnswer();
}
function checkRecog(tid){
  if(answered) return;
  const matches=t=>C.personsFor(t,D.settings).some(p=>formOf(Q.v,t,p)===Q.form);
  const ok=matches(tid);
  const readings=[];
  for(const t of C.tenses) for(const p of C.personsFor(t.id,D.settings)) if(formOf(Q.v,t.id,p)===Q.form) readings.push(`${t.name} · ${esc(C.personLabel(t.id,p))}`);
  answered=true;
  record(ok,false);
  playSound(ok?'ok':'no');
  renderPractice(feedbackHTML(ok?'ok':'no','',`<p class="muted"><b>${esc(Q.form)}</b> = ${Q.v.inf}: ${readings.join(' / ')}</p>`));
  document.querySelectorAll('#choices button').forEach(b=>{
    b.disabled=true;
    if(matches(b.dataset.t)) b.classList.add('right');
    else if(b.dataset.t===tid) b.classList.add('wrong');
  });
  speakAnswer();
}

/* ---------- STORIES ---------- */
function parseStory(i){
  const s=C.stories[i], parts=[], blanks=[];
  const re=/\{([^}]+)\}/g; let m, last=0;
  while((m=re.exec(s.text))){
    parts.push(s.text.slice(last,m.index));
    const [inf,p,ts]=m[1].split(':'), [t,...alt]=ts.split('|'), pp=+p;
    const q=finishQ({v:verbBy(inf),t,p:pp,pron:C.pron(t,pp),alt,mode:'story'});
    if(/(^|[\s¡¿])no $/i.test(s.text.slice(0,m.index)) && q.form.startsWith('no ')){
      q.form=q.form.slice(3); q.segs=q.segs.slice(1);
      q.accept=q.accept.map(a=>a.replace(/^no /,''));
    }
    blanks.push(q); parts.push({b:blanks.length-1});
    last=m.index+m[0].length;
  }
  parts.push(s.text.slice(last));
  return {i,parts,blanks,vals:{},res:null,showT:ST?ST.showT:false,showTr:false};
}
function storyText(withAnswers){
  let out='';
  for(const x of ST.parts){
    if(typeof x==='string'){ out+=x; continue; }
    let f=withAnswers?ST.blanks[x.b].form:'…';
    if(/(^|[.!?]\s+|[¡¿])$/.test(out)) f=f.charAt(0).toUpperCase()+f.slice(1);   // blank starts a sentence
    out+=f;
  }
  return out;
}
function storyHTML(){
  const n=C.stories.length, s=C.stories[ST.i], checked=!!ST.res;
  const body=ST.parts.map(x=>{
    if(typeof x==='string') return esc(x);
    const q=ST.blanks[x.b], r=ST.res&&ST.res[x.b];
    const w=Math.max(5,q.form.length+2);
    const cls=r?(r.ok?'right':r.kind==='almost'?'almost':'wrong'):'';
    const hint=q.v.inf+(ST.showT?' · '+T(q.t).short:'');
    return `<span class="sb" style="${tc(q.t)}"><input class="ans sblank ${cls}" data-b="${x.b}" style="width:${w}ch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${esc(q.v.inf)}" value="${esc(ST.vals[x.b]||'')}" ${checked?'disabled':''}>${r&&!r.ok?`<span class="corr">${fmt(q.segs)}</span>`:''}<span class="bhint">(${esc(hint)})</span></span>`;
  }).join('');
  const okN=ST.res?ST.res.filter(r=>r.ok).length:0;
  return `<div class="qtop"><span class="label">${U.storyOf(ST.i+1,n)}</span>
      <label class="story-pick"><span class="sr">${U.pickStory}</span><select id="storySel" aria-label="${U.pickStory}">${C.stories.map((st,i)=>`<option value="${i}" ${i===ST.i?'selected':''}>${esc(st.title)} · ${esc(st.sub)}</option>`).join('')}</select></label></div>
    <h2 class="story-title">${esc(s.title)}</h2>
    ${checked?'':`<p class="mode-help">${U.storyHelp}</p>`}
    <label class="toggle"><input type="checkbox" id="showT" ${ST.showT?'checked':''}> ${U.showTenses}</label>
    <div class="stext">${body}</div>
    ${checked?'':accentBar()}
    ${checked?'':(C.inputTip?`<p class="mode-help">${C.inputTip}</p>`:'')}
    ${checked
      ? `<div class="verdict ${okN===ST.blanks.length?'ok':okN>=ST.blanks.length/2?'almost':'no'}">${U.storyScore(okN,ST.blanks.length)}</div>
         ${ST.showTr?`<p class="muted story-tr">“${esc(s.tr)}”</p>`:''}
         <div class="card-actions">
           ${ST.showTr?'':`<button class="btn ghost" id="trBtn">${U.showTr}</button>`}
           ${SPEECH?`<button class="btn ghost" id="sayStory">${SPK} ${U.listenStory}</button>`:''}
           <button class="btn ghost" id="retryStory">${U.retry}</button>
           <button class="btn" id="nextStory">${U.nextStory}</button>
         </div>`
      : `<div><button class="btn" id="checkStory">${U.checkStory}</button></div>`}`;
}
function checkStory(){
  document.querySelectorAll('input.sblank').forEach(el=>{ ST.vals[el.dataset.b]=el.value; });
  ST.res=ST.blanks.map((q,b)=>{
    const raw=ST.vals[b]||'';
    const kind=C.match(raw,q.accept,D.settings)||'no';
    return {raw,kind,ok:kind==='ok'||kind==='okacc'};
  });
  ST.res.forEach((r,b)=>{ Q=ST.blanks[b]; record(r.ok,r.kind==='almost'); });
  Q=null;
  const okN=ST.res.filter(r=>r.ok).length, n=ST.blanks.length;
  playSound(okN===n?'ok':okN>=n/2?'almost':'no');
  renderPractice();
}

/* ---------- TEST ---------- */
const TEST_N=20;
function startTest(){
  if(!poolSize()) newConjQ('type');   // nothing fits the selection: let the usual fallback pick a valid one first
  const items=[], usedBank=new Set(), usedKeys=new Set();
  const n=testLength();
  for(let i=0;i<n;i++){
    let q=(i%2===1)?newCtxQ('context',usedBank):null;
    if(q && usedKeys.has(`${q.v.inf}|${q.t}|${q.p}`)) q=null;      // a sentence asking a form already asked
    if(!q) q=newConjQ('type',usedKeys);
    if(!q && !items.length) q=newConjQ('type');                  // nothing fits the selection: fall back like other modes
    if(!q) break;
    usedKeys.add(`${q.v.inf}|${q.t}|${q.p}`);
    Q=q; items.push(q);
  }
  Q=null;
  TS={phase:'run',items,i:0,res:[]};
  renderPractice();
}
function testPrompt(q,html=true){
  if(q.ctx) return html ? `<p class="sentence">${sentenceHTML(q,false)}</p><p class="inf"><b>(${q.v.inf} · ${esc(C.personLabel(q.t,q.p))})</b></p>`
                        : `${esc(q.ctx.s)} <span class="muted">(${q.v.inf} · ${esc(C.personLabel(q.t,q.p))})</span>`;
  const t=T(q.t);
  return html ? `<div><span class="tb" style="${tc(q.t)}">${t.name}</span></div><div class="prompt" style="${tc(q.t)}"><span>${esc(q.pron)}</span><span class="blank"></span></div>${infLine(q)}`
              : `${esc(q.pron)} · <b>${q.v.inf}</b> · ${t.name}`;
}
function testHTML(){
  if(TS.phase==='intro') return `<p class="label">${U.modes.test[0]}</p>
    <h2>${U.testTitle}</h2>
    <p style="max-width:60ch">${U.testIntro(testLength())}</p>
    <div class="tchips">${D.settings.tenses.map(t=>`<span class="tb" style="${tc(t)}">${T(t).name}</span>`).join('')}</div>
    <div><button class="btn" id="startTest">${U.start}</button></div>`;
  if(TS.phase==='run'){
    const q=TS.items[TS.i], n=TS.items.length;
    return `<div class="qtop"><span class="label">${U.qOf(TS.i+1,n)}</span></div>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${TS.i}"><span style="width:${100*TS.i/n}%"></span></div>
      ${testPrompt(q)}
      <form class="ansrow" id="testForm" autocomplete="off">
        <input id="ans" class="ans" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${U.typeForm}" aria-label="${U.yourAnswer}">
        <button class="btn">${U.next}</button>
      </form>
      ${accentBar()}
      <p class="mode-help">${U.skipHint}</p>`;
  }
  const n=TS.res.length, okN=TS.res.filter(r=>r.ok).length, pct=n?Math.round(100*okN/n):0;
  const wrong=TS.res.filter(r=>!r.ok);
  return `<p class="label">${U.result}</p>
    <div class="test-score"><span class="big">${okN}/${n}</span><span class="pct">${pct}%</span></div>
    <p class="test-msg">${U.band(pct)}</p>
    <h3>${U.mistakes}</h3>
    ${wrong.length?`<ul class="test-list">${wrong.map(r=>`<li style="${tc(r.q.t)}">
        <div class="tl-prompt">${testPrompt(r.q,false)}</div>
        <div class="tl-ans"><span class="muted">${U.yours}:</span> <span class="f wrongtxt">${r.raw.trim()?esc(r.raw):U.empty}</span>
          <span class="muted">${U.correctIs}:</span> ${fmt(r.q.segs,irrOf(r.q.v,r.q.t,r.q.p))} <span class="tb">${T(r.q.t).name}</span> ${sayBtn(r.q.form)}</div>
      </li>`).join('')}</ul>`:`<p>${U.noMistakes}</p>`}
    <div class="card-actions"><button class="btn" id="startTest">${U.newTest}</button><button class="btn ghost" data-mode="type">${U.backPractice}</button></div>`;
}
function testAnswer(raw){
  const q=TS.items[TS.i];
  const kind=C.match(raw,q.accept,D.settings)||'no';
  const ok=kind==='ok'||kind==='okacc';
  Q=q; record(ok,kind==='almost'); Q=null;
  TS.res.push({q,raw,kind,ok});
  TS.i++;
  if(TS.i>=TS.items.length){
    TS.phase='done';
    const pct=100*TS.res.filter(r=>r.ok).length/TS.res.length;
    playSound(pct>=70?'ok':'no');
  }
  renderPractice();
}

/* ---------- side panel and layout ---------- */
function sidePanelHTML(){
  const st=D.settings;
  const setOpts=[...C.sets]; if(st.set.startsWith('only:')) setOpts.unshift([st.set,U.only(st.set.slice(5))]);
  const bars=C.tenses.map(t=>{ const s=D.stats[t.id]; const pct=s&&s.n?Math.round(100*s.ok/s.n):0;
    return `<div class="bar" style="${tc(t.id)}"><span class="nm">${t.short}</span><span class="track"><span class="fill" style="display:block;width:${pct}%"></span></span><span class="num">${s&&s.n?pct+'% · '+s.n:'–'}</span></div>`; }).join('');
  const weak=Object.entries(D.weak).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([key])=>{ const [inf,t,p]=key.split('|'); const v=verbBy(inf); if(!v||!T(t)||!segsOf(v,t,+p)) return '';
    return `<li><span>${fmt(segsOf(v,t,+p))}</span><span class="meta">${inf} · <span style="${tc(t)};color:var(--tc)">${T(t).short}</span> · ${esc(C.personLabel(t,+p))}</span></li>`; }).join('');
  const modes=C.modes.filter(m=>m!=='qn'||C.qn);
  return `<div class="panel">
      <p class="label">${U.mode}</p>
      <div class="seg" role="group" aria-label="${U.mode}">${modes.map(id=>`<button data-mode="${id}" aria-pressed="${st.mode===id}">${U.modes[id][0]}</button>`).join('')}</div>
      <p class="mode-help">${U.modes[st.mode][1]}</p>
      <p class="label">${U.tenses}</p>
      <div class="tchips">${C.tenses.map(t=>`<button style="${tc(t.id)}" data-tense="${t.id}" aria-pressed="${st.tenses.includes(t.id)}">${t.short}</button>`).join('')}</div>
      <label class="label" for="setSel">${U.verbs}</label>
      <select id="setSel">${setOpts.map(([id,l])=>`<option value="${esc(id)}" ${st.set===id?'selected':''}>${esc(l)}</option>`).join('')}</select>
      ${C.hasVos?`<label class="toggle"><input type="checkbox" id="vosT" ${st.vos?'checked':''}> ${U.vos}</label>`:''}
      ${C.accents?`<label class="toggle"><input type="checkbox" id="accT" ${st.accents?'checked':''}> ${U.accents}</label>`:''}
      <label class="toggle"><input type="checkbox" id="sndT" ${S.sound?'checked':''}> ${U.sound}</label>
      ${SPEECH?`<label class="toggle"><input type="checkbox" id="spkT" ${S.speakAnswers?'checked':''}> ${U.readAloud}</label>`:''}
      <div id="voiceZone" class="voice-zone">${voiceSelectHTML()}</div>
    </div>
    <div class="panel">
      <p class="label">${U.accuracy}</p>
      <div class="bars">${bars}</div>
      ${weak?`<p class="label">${U.missing}</p><ul class="weak">${weak}</ul><p class="mode-help">${U.missingHelp}</p>`:''}
      <div id="resetZone"><button class="linkish" id="resetBtn">${U.reset}</button></div>
    </div>`;
}
function renderPractice(fb='', keep=''){
  ensureMode();
  const mode=D.settings.mode;
  let main;
  if(mode==='story'){ if(!ST) ST=parseStory(0); main=storyHTML(); }
  else if(mode==='test'){ if(!TS) TS={phase:'intro'}; main=testHTML(); }
  else {
    if(!Q || Q.forMode!==mode){ nextQ(); return; }
    main=`<div class="qtop"><span class="label">${U.modes[Q.mode]?U.modes[Q.mode][0]:''}</span><span class="score">${U.score(session.ok,session.n,session.streak,session.best)}</span></div>
      ${questionHTML()}
      <div id="fb" aria-live="polite">${fb}</div>`;
  }
  // only colour the card when the tense is meant to be visible before answering
  const qt=(Q && (answered || Q.mode==='type' || Q.mode==='qn') && mode!=='story' && mode!=='test') ? ` style="${tc(Q.t)}"` : '';
  $('#v-practice').innerHTML=`<div class="practice">
    <div class="qcard"${qt}>${main}</div>
    <aside class="side-panel">${sidePanelHTML()}</aside>
  </div>`;
  const hover=matchMedia('(hover:hover)').matches && location.hash==='#practice';
  if(mode==='story'){ if(!ST.res && hover) $('input.sblank')?.focus({preventScroll:true}); return; }
  if(mode==='test'){ if(TS.phase==='run') $('#ans')?.focus({preventScroll:true}); return; }
  const inp=$('#ans');
  if(inp) inp.value=keep;
  if(answered) $('#nextBtn')?.focus({preventScroll:true});
  else if(inp && hover) inp.focus({preventScroll:true});
}

/* ---------- practice events ---------- */
$('#v-practice').addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.id==='testForm') return testAnswer($('#ans').value);
  check($('#ans').value);
});
$('#v-practice').addEventListener('keydown',e=>{
  if(e.key!=='Enter' || !e.target.matches('input.sblank')) return;
  e.preventDefault();
  const all=[...document.querySelectorAll('input.sblank')], i=all.indexOf(e.target);
  if(i<all.length-1) all[i+1].focus(); else checkStory();
});
$('#v-practice').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b || b.dataset.say!==undefined) return;
  if(b.id==='nextBtn') return nextQ();
  if(b.dataset.ch) return insertAccent(b.dataset.ch);
  if(b.dataset.t && !answered) return checkRecog(b.dataset.t);
  if(b.id==='hintBtn'){ $('#hint').hidden=false; b.hidden=true; return; }
  if(b.id==='playBtn') return speak(Q.form);
  if(b.id==='slowBtn') return speak(Q.form,.7);
  if(b.id==='checkStory') return checkStory();
  if(b.id==='trBtn'){ ST.showTr=true; return renderPractice(); }
  if(b.id==='sayStory') return speak(storyText(true));
  if(b.id==='retryStory'){ ST=parseStory(ST.i); return renderPractice(); }
  if(b.id==='nextStory'){ ST=parseStory((ST.i+1)%C.stories.length); return renderPractice(); }
  if(b.id==='startTest') return startTest();
  if(b.dataset.mode){
    D.settings.mode=b.dataset.mode; save();
    Q=null; answered=false;
    if(b.dataset.mode==='test') TS={phase:'intro'};
    if(SPEECH) try{ speechSynthesis.cancel(); }catch(_){}
    return nextQ();
  }
  if(b.dataset.tense){
    const ts=D.settings.tenses, id=b.dataset.tense;
    if(ts.includes(id)){ if(ts.length>1) ts.splice(ts.indexOf(id),1); } else ts.push(id);
    D.settings.tenses=C.tenses.map(t=>t.id).filter(x=>ts.includes(x));
    if(D.settings.mode==='test') TS={phase:'intro'};
    save(); Q=null; return nextQ();
  }
  if(b.id==='resetBtn'){ $('#resetZone').innerHTML=`<div class="confirm">${U.resetQ} <button class="btn" id="resetYes">${U.resetYes}</button><button class="btn ghost" id="resetNo">${U.cancel}</button></div>`; return; }
  if(b.id==='resetYes'){ D.stats={}; D.weak={}; Object.assign(session,{n:0,ok:0,streak:0,best:0}); save(); return renderPractice(Q&&answered?$('#fb')?.innerHTML||'':''); }
  if(b.id==='resetNo'){ $('#resetZone').innerHTML=`<button class="linkish" id="resetBtn">${U.reset}</button>`; }
});
$('#v-practice').addEventListener('change',e=>{
  const id=e.target.id;
  if(id==='setSel'){ D.settings.set=e.target.value; if(D.settings.mode==='test') TS={phase:'intro'}; save(); Q=null; nextQ(); }
  if(id==='vosT'){ D.settings.vos=e.target.checked; save(); Q=null; nextQ(); }
  if(id==='accT'){ D.settings.accents=e.target.checked; save(); }
  if(id==='sndT'){ S.sound=e.target.checked; save(); if(S.sound) playSound('ok'); }
  if(id==='spkT'){ S.speakAnswers=e.target.checked; save(); }
  if(id==='voiceSel'){ D.voice=e.target.value; save(); speak(C.learn.exampleVerbs[0][0]); }
  if(id==='storySel'){ ST=parseStory(+e.target.value); renderPractice(); }
  if(id==='showT'){ document.querySelectorAll('input.sblank').forEach(el=>{ ST.vals[el.dataset.b]=el.value; }); ST.showT=e.target.checked; renderPractice(); }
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
