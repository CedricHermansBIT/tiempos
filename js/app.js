/* ---------- content ---------- */
const T = Object.fromEntries(TENSES.map(t=>[t.id,t]));
const VBY = Object.fromEntries(VERBS.map(v=>[v.inf,v]));
const GROUPS = [['irr','Irregular'],['stem','Stem-changing'],['reg','Regular']];

const LEARN = {
  pres:{
    when:['Habits and routines: <i>Trabajo cada día.</i>','Facts and things that are generally true: <i>El agua hierve a 100 grados.</i>','What is happening right now: <i>¿Qué haces? — Leo un libro.</i>','Plans in the near future, with a time word: <i>Mañana salgo temprano.</i>'],
    signals:['siempre','normalmente','cada día','a veces','nunca','ahora'],
    how:'Drop <b>-ar / -er / -ir</b> from the infinitive and add the ending.',
    watch:['<b>Boot verbs</b> change their stem vowel everywhere except nosotros and vosotros: e→ie (<i>pienso</i>), o→ue (<i>vuelvo</i>), e→i (<i>pido</i>). Draw a boot around the four changing forms in the table and you\'ll see the name.','<b>Irregular yo forms</b>: hago, tengo, pongo, salgo, vengo, digo, traigo, conozco, sé, veo, doy, estoy.','<b>Completely irregular</b>: ser (soy, eres, es…) and ir (voy, vas, va…).'],
    ex:[['Vivo en un piso pequeño.','I live in a small flat.'],['Siempre tomamos café por la mañana.','We always drink coffee in the morning.']]
  },
  perf:{
    when:['Things done in a time period that is still going on: <i>Hoy he trabajado mucho.</i>','Life experiences, with no specific time: <i>¿Has estado en México?</i>','Recent events that still matter now: <i>He perdido las llaves.</i>'],
    signals:['hoy','esta semana','este año','alguna vez','nunca','todavía no','ya'],
    how:'Present of <b>haber</b> (he, has, ha, hemos, habéis, han) + <b>past participle</b>: -ar → <b>-ado</b>, -er/-ir → <b>-ido</b>. The participle never changes.',
    watch:['<b>Irregular participles</b>: hecho (hacer), dicho (decir), visto (ver), puesto (poner), escrito (escribir), vuelto (volver), abierto (abrir), roto (romper), muerto (morir).','Nothing goes between haber and the participle: <i>lo he visto</i>, never <i>he lo visto</i>.','Spain uses this tense for anything that happened today. Much of Latin America uses the indefinido instead.'],
    ex:[['Este año hemos viajado mucho.','This year we have travelled a lot.'],['Nunca he comido paella.','I have never eaten paella.']]
  },
  indef:{
    when:['A finished action at a specific moment: <i>Ayer comí con Ana.</i>','A series of events, one after another: <i>Llegué, cené y me acosté.</i>','Something with a clear start and end, even if long: <i>Viví tres años en Lima.</i>','An action that interrupts a background (imperfecto) scene: <i>…cuando sonó el teléfono.</i>'],
    signals:['ayer','anoche','el año pasado','la semana pasada','en 2019','hace dos días','de repente'],
    how:'Drop the ending and add the preterite ending. -er and -ir verbs share one set.',
    watch:['<b>Strong stems</b> take the endings -e, -iste, -o, -imos, -isteis, -ieron, with no accents: tuve, estuve, pude, puse, supe, quise, vine, hice (hizo), dije, traje. After j, -ieron becomes -eron: dijeron, trajeron.','<b>ser and ir share forms</b>: fui, fuiste, fue… Context tells you which one is meant.','<b>Spelling in the yo form</b>: busqué, llegué, empecé (to keep the sound).','<b>-ir boot verbs</b> change only in él and ellos: pidió, sintió, durmieron.'],
    ex:[['El sábado fuimos a la playa.','On Saturday we went to the beach.'],['¿Qué dijiste?','What did you say?']]
  },
  imperf:{
    when:['What used to happen, repeatedly: <i>De niño jugaba al fútbol.</i>','Descriptions in the past: time, weather, age, feelings, how things looked: <i>Eran las ocho y hacía frío.</i>','A background action that was in progress: <i>Leía cuando…</i>','Two things going on at the same time: <i>Mientras él cocinaba, yo estudiaba.</i>'],
    signals:['antes','siempre','de niño','cada verano','a menudo','mientras','todos los días'],
    how:'-ar verbs take <b>-aba</b>; -er and -ir verbs take <b>-ía</b>. That\'s the whole tense.',
    watch:['<b>Only three irregular verbs</b>: ser (era), ir (iba), ver (veía).','The <b>yo and él</b> forms are identical: <i>hablaba</i>. Add the pronoun if it is unclear.','The í in -ía always carries an accent; in -aba only nosotros does (hablábamos).'],
    ex:[['Cuando era pequeña, vivía en el campo.','When I was little, I lived in the countryside.'],['Hacía sol y todos estaban contentos.','It was sunny and everyone was happy.']]
  },
  fut:{
    when:['Future actions and predictions: <i>Mañana lloverá.</i>','Promises: <i>Te llamaré.</i>','Guessing about the present: <i>¿Dónde está Ana? — Estará en casa.</i> (She\'s probably at home.)'],
    signals:['mañana','el año que viene','pronto','dentro de una hora','algún día'],
    how:'Keep the <b>whole infinitive</b> and add the ending. -ar, -er and -ir all use the same endings.',
    watch:['<b>Irregular stems</b> (the endings stay regular): tendr-, pondr-, saldr-, vendr-, podr-, sabr-, querr-, har-, dir-, habr-.','Every form except nosotros carries an accent: hablaré, hablarás, hablará…','In everyday speech, <b>ir a + infinitive</b> is more common: <i>Voy a comer.</i>'],
    ex:[['El año que viene estudiaré en Madrid.','Next year I will study in Madrid.'],['¿Vendrás a la fiesta?','Will you come to the party?']]
  },
  cond:{
    when:['Hypothetical situations: <i>Con más dinero, viajaría más.</i>','Polite requests and wishes: <i>¿Podrías ayudarme? Me gustaría un café.</i>','Advice: <i>Yo que tú, hablaría con ella.</i>','The future seen from the past: <i>Dijo que vendría.</i>'],
    signals:['yo que tú','en tu lugar','me gustaría','si tuviera…','con más tiempo'],
    how:'Same stem as the future (the whole infinitive) + the <b>-ía</b> endings of the imperfect.',
    watch:['<b>Same irregular stems as the future</b>: tendría, haría, diría, podría, querría, saldría…','Don\'t mix it up with the imperfect: <i>comía</i> (I was eating) vs <i>comería</i> (I would eat). The conditional keeps the whole infinitive.'],
    ex:[['En tu lugar, yo no diría nada.','In your place, I wouldn\'t say anything.'],['¿Te gustaría venir?','Would you like to come?']]
  },
  subj:{
    when:['This is a <b>mood</b>, not a time. It usually appears after <i>que</i>, when the first part of the sentence expresses:','<b>W</b>ishes: <i>Quiero que vengas.</i>','<b>E</b>motions: <i>Me alegra que estés aquí.</i>','<b>I</b>mpersonal opinions: <i>Es importante que duermas.</i>','<b>R</b>ecommendations: <i>Te recomiendo que leas esto.</i>','<b>D</b>oubt or denial: <i>Dudo que llueva.</i>','<b>O</b>jalá: <i>Ojalá haga sol.</i>'],
    signals:['quiero que','espero que','es importante que','ojalá','dudo que','cuando (+ future meaning)'],
    how:'Take the <b>yo form of the present</b>, drop the -o, and use the "opposite" vowel: -ar verbs get <b>-e</b> endings, -er/-ir verbs get <b>-a</b> endings.',
    watch:['<b>Irregular yo forms carry over</b>: tengo → tenga, hago → haga, conozco → conozca, digo → diga.','<b>Six that don\'t follow the rule</b>: ser (sea), estar (esté), ir (vaya), saber (sepa), dar (dé), haber (haya).','<b>Spelling</b>: busque, llegue, empiece.','-ir boot verbs also change in nosotros/vosotros: durmamos, pidamos, sintamos.'],
    ex:[['Espero que tengas un buen día.','I hope you have a good day.'],['Es mejor que salgamos ya.','It\'s better that we leave now.']]
  },
};

const CTX = {
  pres:[['Normalmente, {p} ___.','Normally, usually','A routine in the present → presente.'],['Cada día {p} ___.','Every day','Something that happens regularly now → presente.'],['Casi siempre {p} ___.','Almost always','A present habit → presente.']],
  perf:[['Hoy {p} ___.','Today','A period that isn\'t over yet (today) → pretérito perfecto.'],['Esta semana {p} ___.','This week','This week is still going on → pretérito perfecto.'],['Este año {p} ___.','This year','The year isn\'t finished → pretérito perfecto.']],
  indef:[['Ayer {p} ___.','Yesterday','A finished moment in the past → indefinido.'],['El año pasado {p} ___.','Last year','A completed time period → indefinido.'],['Anoche {p} ___.','Last night','A specific, finished moment → indefinido.'],['En 2015 {p} ___.','In 2015','A specific date in the past → indefinido.']],
  imperf:[['De pequeños, {p} siempre ___.','When we were little','A repeated habit in the past → imperfecto.'],['Antes, {p} ___ todos los días.','Before / in the past… every day','What used to happen → imperfecto.'],['En aquella época, {p} ___ a menudo.','Back then… often','A past habit → imperfecto.']],
  fut:[['Mañana {p} ___.','Tomorrow','A future action → futuro.'],['El año que viene {p} ___.','Next year','A future action → futuro.'],['Dentro de unos días {p} ___.','In a few days','A future action → futuro.']],
  cond:[['Con más tiempo, {p} ___.','With more time','A hypothetical situation → condicional.'],['En un mundo ideal, {p} ___.','In an ideal world','Something imagined, not real → condicional.'],['Con más dinero, {p} ___.','With more money','A hypothetical situation → condicional.']],
  subj:[['Es importante que {p} ___.','It\'s important that','An impersonal opinion + que → subjuntivo.'],['Ojalá {p} ___.','Hopefully / I wish','Ojalá always takes the subjuntivo.'],['Es posible que {p} ___.','It\'s possible that','Doubt / possibility + que → subjuntivo.'],['Es mejor que {p} ___.','It\'s better that','An impersonal opinion + que → subjuntivo.']],
};

/* ---------- helpers ---------- */
const $ = (s,r=document)=>r.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tc = id=>`--tc:var(--t-${id})`;
const rand = a=>a[Math.floor(Math.random()*a.length)];
function fmt(pair,irr){ return `<span class="f${irr?' irr':''}"><span class="st">${esc(pair[0])}</span><span class="en">${esc(pair[1])}</span></span>`; }
function cell(v,t,p){ return fmt(conj(v,t)[p], isIrr(v,t,p)); }

/* ---------- storage (progress is saved in this browser) ---------- */
const KEY='tiempos-v1';
const DEFAULT = {settings:{tenses:['pres','perf','indef','imperf'],set:'top',mode:'type',vos:true,accents:true},stats:{},weak:{},verb:'tener',tab:'learn'};
let S;
try{ S=JSON.parse(localStorage.getItem(KEY)) }catch(e){}
S = Object.assign(JSON.parse(JSON.stringify(DEFAULT)), S||{});
S.settings = Object.assign({},DEFAULT.settings,S.settings||{});
function save(){ try{ localStorage.setItem(KEY,JSON.stringify(S)) }catch(e){} }

/* ---------- brand demo ---------- */
(function(){
  const seq=[['habl','o','pres'],['he habl','ado','perf'],['habl','é','indef'],['habl','aba','imperf'],['hablar','é','fut'],['hablar','ía','cond'],['habl','e','subj']];
  let i=0; const el=$('#demo');
  function show(){ const [s,e,t]=seq[i]; el.innerHTML=`${s}<b style="${tc(t)}">${e}</b>`; i=(i+1)%seq.length; }
  show();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(show,1800);
})();

/* ---------- LEARN ---------- */
function timelineSVG(){
  return `<svg viewBox="0 0 760 210" role="img" aria-label="Timeline: where each tense sits between past, now and future">
  <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--muted)"/></marker></defs>
  <line x1="20" y1="112" x2="742" y2="112" style="stroke:var(--muted)" stroke-width="2" marker-end="url(#arr)"/>
  <text x="22" y="102" class="sm">pasado</text><text x="738" y="102" class="sm" text-anchor="end">futuro</text>
  <line x1="450" y1="22" x2="450" y2="150" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="450" y="16" text-anchor="middle" class="sm" style="font-weight:700;letter-spacing:.08em">AHORA</text>

  <g data-go="imperf" style="${tc('imperf')}">
    <path d="M60 132 q12 -10 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" style="fill:none;stroke:var(--tc)" stroke-width="3"/>
    <text x="180" y="166" text-anchor="middle" class="nm" style="fill:var(--tc)">imperfecto</text>
    <text x="180" y="184" text-anchor="middle" class="fm">hablaba · ongoing, habitual</text>
  </g>
  <g data-go="indef" style="${tc('indef')}">
    <circle cx="220" cy="112" r="8" style="fill:var(--tc)"/>
    <text x="220" y="66" text-anchor="middle" class="nm" style="fill:var(--tc)">indefinido</text>
    <text x="220" y="84" text-anchor="middle" class="fm">hablé · one finished point</text>
  </g>
  <g data-go="perf" style="${tc('perf')}">
    <path d="M345 112 Q395 58 446 106" style="fill:none;stroke:var(--tc)" stroke-width="3"/>
    <circle cx="345" cy="112" r="5" style="fill:var(--tc)"/>
    <text x="372" y="40" text-anchor="middle" class="nm" style="fill:var(--tc)">perfecto</text>
    <text x="372" y="58" text-anchor="middle" class="fm">he hablado · up to now</text>
  </g>
  <g data-go="pres" style="${tc('pres')}">
    <circle cx="450" cy="112" r="9" style="fill:var(--tc)"/>
    <text x="450" y="172" text-anchor="middle" class="nm" style="fill:var(--tc)">presente</text>
    <text x="450" y="190" text-anchor="middle" class="fm">hablo</text>
  </g>
  <g data-go="fut" style="${tc('fut')}">
    <circle cx="620" cy="112" r="8" style="fill:var(--tc)"/>
    <text x="620" y="166" text-anchor="middle" class="nm" style="fill:var(--tc)">futuro</text>
    <text x="620" y="184" text-anchor="middle" class="fm">hablaré · will</text>
  </g>
  <g data-go="cond" style="${tc('cond')}">
    <circle cx="590" cy="52" r="8" style="fill:none;stroke:var(--tc)" stroke-width="2.5" stroke-dasharray="3 3"/>
    <text x="606" y="48" class="nm" style="fill:var(--tc)">condicional</text>
    <text x="606" y="66" class="fm">hablaría · would, if…</text>
  </g>
</svg>`;
}
function endingsTable(t){
  const vs=[VBY.hablar,VBY.comer,VBY.vivir];
  const rows=PSHORT.map((p,i)=>`<tr><td>${p}</td>${vs.map(v=>`<td>${cell(v,t,i)}</td>`).join('')}</tr>`).join('');
  return `<div class="tbl-wrap"><table class="endings"><thead><tr><th></th><th>-ar · hablar</th><th>-er · comer</th><th>-ir · vivir</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function renderLearn(){
  const cards=TENSES.map(t=>{
    const L=LEARN[t.id];
    const card=`<article class="tense-card" id="tc-${t.id}" style="${tc(t.id)}">
      <header><h2>${t.es}</h2><p class="gl">${t.en} · <b>${t.gloss}</b></p></header>
      <div class="col">
        <div><h4>When to use it</h4><ul>${L.when.map(w=>`<li>${w}</li>`).join('')}</ul></div>
        <div><h4>Signal words</h4><div class="signals">${L.signals.map(s=>`<span>${s}</span>`).join('')}</div></div>
        <div><h4>Examples</h4><div class="ex">${L.ex.map(([a,b])=>`<div><p class="es">${a}</p><p class="en2">${b}</p></div>`).join('')}</div></div>
      </div>
      <div class="col">
        <div><h4>How to build it</h4><p class="how">${L.how}</p></div>
        ${endingsTable(t.id)}
        <div><h4>Watch out for</h4><ul>${L.watch.map(w=>`<li>${w}</li>`).join('')}</ul></div>
        <div class="card-actions"><button class="btn tense" data-drill="${t.id}">Practise the ${t.short}</button></div>
      </div>
    </article>`;
    return t.id==='imperf' ? card+compareBlock() : card;
  }).join('');
  $('#v-learn').innerHTML=`
    <div class="intro">
      <h2>Seven tenses, one map</h2>
      <p>Every Spanish verb form tells you two things: <b>who</b> is doing it (the ending changes for yo, tú, él…) and <b>when or how</b> it happens (the tense). Start with where each tense sits in time. Click a label to jump to its explanation.</p>
    </div>
    <div class="timeline">${timelineSVG()}</div>
    <p class="tl-note">The <b style="${tc('subj')};color:var(--tc)">subjuntivo</b> is not on the line: it's a <i>mood</i>, used for wishes, doubts and feelings, and it can point to the present or the future.</p>
    <div class="jump" aria-label="Jump to a tense">${TENSES.map(t=>`<button class="tb" style="${tc(t.id)}" data-go="${t.id}">${t.es}</button>`).join('')}</div>
    ${cards}`;
}
function compareBlock(){
  return `<section class="compare">
    <div><p class="label">The classic headache</p><h2>Indefinido or imperfecto?</h2></div>
    <p style="max-width:68ch">Both are past tenses. Think of a film: the <b style="${tc('imperf')};color:var(--tc)">imperfecto</b> is the background scene that keeps rolling, the <b style="${tc('indef')};color:var(--tc)">indefinido</b> is the event that happens in it.</p>
    <p class="story">
      <span class="k" style="${tc('imperf')}">Llovía</span> y <span class="k" style="${tc('imperf')}">hacía</span> frío. Yo <span class="k" style="${tc('imperf')}">estaba</span> en casa y <span class="k" style="${tc('imperf')}">leía</span> un libro cuando de repente <span class="k" style="${tc('indef')}">sonó</span> el teléfono. <span class="k" style="${tc('indef')}">Me levanté</span> y <span class="k" style="${tc('indef')}">contesté</span>.
    </p>
    <p class="muted" style="font-size:.95rem">It was raining and it was cold. I was at home reading a book when suddenly the phone rang. I got up and answered.</p>
    <div class="two">
      <div class="side" style="${tc('indef')}"><h3>Indefinido · the event</h3><ul><li>Happened once, finished</li><li>Has a clear moment or limit: <i>ayer, en 2010, dos horas</i></li><li>Moves the story forward: then… then…</li><li>Interrupts something</li></ul></div>
      <div class="side" style="${tc('imperf')}"><h3>Imperfecto · the scene</h3><ul><li>Was going on, no end in view</li><li>Used to happen: <i>siempre, cada día, de niño</i></li><li>Describes: weather, time, age, feelings</li><li>Is the thing being interrupted</li></ul></div>
    </div>
    <p style="max-width:68ch">Quick test: could you say it in English with <i>"was …ing"</i> or <i>"used to"</i>? Then it's almost always imperfecto.</p>
    <div class="card-actions"><button class="btn ghost" data-drill="indef,imperf" data-mode="context">Practise choosing between them</button></div>
  </section>`;
}
$('#v-learn').addEventListener('click',e=>{
  const go=e.target.closest('[data-go]');
  if(go){ $('#tc-'+go.dataset.go)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}); return; }
  const d=e.target.closest('[data-drill]');
  if(d){ S.settings.tenses=d.dataset.drill.split(','); if(d.dataset.mode) S.settings.mode=d.dataset.mode; save(); location.hash='practice'; nextQ(); }
});

/* ---------- TABLES ---------- */
function renderTables(){
  const v=VBY[S.verb]||VBY.tener;
  const q=($('#vsearch')?.value||'').trim().toLowerCase();
  const head=`<div class="tables-head">
      <div><h2>Verb tables</h2><p class="muted">${VERBS.length} common verbs, all seven tenses. Pick one.</p></div>
      <input class="search" id="vsearch" type="search" placeholder="Search in Spanish or English" value="${esc(q)}" aria-label="Search verbs">
      <div class="verb-groups" id="vgroups"></div>
    </div>
    <div id="vbody"></div>`;
  if(!$('#vsearch')) $('#v-tables').innerHTML=head;
  $('#vgroups').innerHTML=GROUPS.map(([g,label])=>{
    const vs=VERBS.filter(x=>group(x)===g && (!q || x.inf.includes(q) || x.en.toLowerCase().includes(q)));
    if(!vs.length) return '';
    return `<div class="vg"><span class="label">${label}</span>${vs.map(x=>`<button class="chip" data-verb="${x.inf}" aria-pressed="${x===v}">${x.inf}</button>`).join('')}</div>`;
  }).join('') || '<p class="muted">No verb matches that search.</p>';
  const p=participle(v).join('');
  $('#vbody').innerHTML=`
    <div class="verb-title"><h2>${v.inf}</h2><span class="muted" style="font-size:1.1rem">${esc(v.en)}</span>
      <span class="label">${GROUPS.find(g=>g[0]===group(v))[1]}</span></div>
    <div class="grid7">${TENSES.map(t=>`<div class="tcard" style="${tc(t.id)}">
        <span class="tb">${t.es}</span>
        <table>${PSHORT.map((ps,i)=>`<tr><td>${ps}</td><td>${cell(v,t.id,i)}</td></tr>`).join('')}</table>
      </div>`).join('')}</div>
    <div class="legend">
      <span>Participle: <span class="f">${esc(p)}</span></span>
      <span><span class="f irr" style="--tc:var(--muted)">highlighted</span> = breaks the regular pattern</span>
      <button class="btn ghost" data-practise-verb="${v.inf}">Practise ${v.inf}</button>
    </div>`;
}
$('#v-tables').addEventListener('click',e=>{
  const b=e.target.closest('[data-verb]');
  if(b){ S.verb=b.dataset.verb; save(); renderTables(); return; }
  const pv=e.target.closest('[data-practise-verb]');
  if(pv){ S.settings.set='only:'+pv.dataset.practiseVerb; save(); location.hash='practice'; nextQ(); }
});
$('#v-tables').addEventListener('input',e=>{ if(e.target.id==='vsearch') renderTables(); });

/* ---------- PRACTICE ---------- */
let Q=null, answered=false;
const session={n:0,ok:0,streak:0,best:0};
const SETS=[['top','Top 15 essentials'],['all','All '+VERBS.length+' verbs'],['reg','Regular verbs'],['stem','Stem-changing verbs'],['irr','Irregular verbs']];
function verbsFor(set){
  if(set.startsWith('only:')) return [VBY[set.slice(5)]].filter(Boolean);
  if(set==='all') return VERBS;
  if(set==='top') return VERBS.filter(v=>v.top);
  return VERBS.filter(v=>group(v)===set);
}
function persons(){ return S.settings.vos?[0,1,2,3,4,5]:[0,1,2,3,5]; }
function pick(){
  const verbs=verbsFor(S.settings.set), ps=persons(), ts=S.settings.tenses;
  const items=[]; let total=0;
  for(const v of verbs) for(const t of ts) for(const p of ps){
    let w=S.weak[`${v.inf}|${t}|${p}`]||1;
    if(Q && Q.v===v && Q.t===t) w*=0.08;
    items.push([v,t,p,w]); total+=w;
  }
  let r=Math.random()*total;
  for(const it of items){ r-=it[3]; if(r<=0) return it; }
  return items[items.length-1];
}
function nextQ(){
  if(!verbsFor(S.settings.set).length) S.settings.set='top';
  const [v,t,p]=pick();
  Q={v,t,p,pron:rand(PQ[p]),pair:conj(v,t)[p],mode:S.settings.mode};
  Q.form=Q.pair.join('');
  if(Q.mode==='context') Q.ctx=rand(CTX[t]);
  answered=false;
  renderPractice();
}
function norm(s){
  return s.toLowerCase().trim().replace(/\s+/g,' ')
    .replace(/^(yo|tú|tu|él|el|ella|usted|ud\.?|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes|uds\.?)\s+/,'');
}
const plain=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');

function sentenceHTML(withAnswer){
  const [s,en]=Q.ctx;
  const blank = withAnswer ? fmt(Q.pair) : '<span class="blank"></span>';
  return s.replace('{p}',esc(Q.pron)).replace('___',blank);
}
function questionHTML(){
  const t=T[Q.t];
  if(Q.mode==='recog'){
    const opts=S.settings.tenses.length>=2?S.settings.tenses:TENSES.map(x=>x.id);
    return `<p class="label">Which tense is this?</p>
      <div class="big-form">${esc(Q.form)}</div>
      <p class="inf"><b>${Q.v.inf}</b> <span class="muted">· ${esc(Q.v.en)}</span></p>
      <div class="choices" id="choices">${TENSES.filter(x=>opts.includes(x.id)).map(x=>`<button style="${tc(x.id)}" data-t="${x.id}">${x.es}</button>`).join('')}</div>`;
  }
  const input=`<form class="ansrow" id="ansForm" autocomplete="off">
      <input id="ans" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type the verb form" aria-label="Your answer" ${answered?'disabled':''}>
      <button class="btn" ${answered?'disabled':''}>Check</button>
    </form>
    <div class="accents" aria-label="Insert accented letter">${['á','é','í','ó','ú','ñ','ü'].map(c=>`<button type="button" data-ch="${c}" ${answered?'disabled':''}>${c}</button>`).join('')}</div>`;
  if(Q.mode==='context'){
    return `<p class="label">Which tense fits? Fill in the verb</p>
      <p class="sentence">${sentenceHTML(false)}</p>
      <p class="inf"><b>${Q.v.inf}</b> <span class="muted">· ${esc(Q.v.en)}</span></p>
      <p><button class="hint-btn" id="hintBtn" type="button">Show what the sentence means</button><span id="hint" class="muted" hidden> “${esc(Q.ctx[1])}…”</span></p>
      ${input}`;
  }
  return `<div><span class="tb" style="${tc(Q.t)}">${t.es}</span> <span class="muted" style="font-size:.9rem;margin-left:4px">${t.gloss}</span></div>
    <div class="prompt" style="${tc(Q.t)}"><span>${esc(Q.pron)}</span><span class="blank"></span></div>
    <p class="inf"><b>${Q.v.inf}</b> <span class="muted">· ${esc(Q.v.en)}</span></p>
    ${input}`;
}
function miniTable(v,t,hit){
  return `<table class="mini" style="${tc(t)}">${persons().map(i=>`<tr class="${i===hit?'hit':''}"><td>${PSHORT[i]}</td><td>${cell(v,t,i)}</td></tr>`).join('')}</table>`;
}
function notes(v,t,p){
  const n=[], type=typeOf(v), f=form(v,t,p);
  switch(t){
    case 'pres':
      if(v.pres) n.push(`<b>${v.inf}</b> is irregular in the present. These forms simply need memorising.`);
      else{
        if(v.yo && p===0) n.push(`Irregular yo form: <b>${split(v.yo).join('')}</b>. The other persons follow the pattern${v.sc?' (with the stem change)':''}.`);
        if(v.sc) n.push(`Boot verb: <b>${v.sc[0]} → ${v.sc[1]}</b> in the stem, except in nosotros and vosotros.`);
        if(!v.yo && !v.sc) n.push(`Regular: stem <b>${baseOf(v)}-</b> + ending <b>-${conj(v,t)[p][1]}</b>.`);
      }
      break;
    case 'indef':
      if(Array.isArray(v.pret)) n.push(v.inf==='ser'||v.inf==='ir' ? 'ser and ir have the same preterite: fui, fuiste, fue… Context tells you which verb it is.' : `<b>${v.inf}</b> has its own preterite forms, with no written accents.`);
      else if(v.pret) n.push(`Strong stem <b>${v.pret}-</b> with the endings -e, -iste, -o, -imos, -isteis, ${v.pret.endsWith('j')?'<b>-eron</b> (no i after j)':'-ieron'}. No written accents.`+(v.pret3?` Él form: <b>hizo</b> (z keeps the sound).`:''));
      else if(v.yPret) n.push(`Between two vowels the i becomes <b>y</b> in él/ellos (${form(v,t,2)}, ${form(v,t,5)}); the other forms put an accent on the í.`);
      else{
        if(type==='ar' && p===0 && /[cgz]ar$/.test(v.inf)) n.push(`Spelling change in yo: -car → -qué, -gar → -gué, -zar → -cé, so <b>${f}</b>.`);
        if(type==='ir' && v.sc && (p===2||p===5)) n.push(`-ir boot verbs change <b>${v.sc[0]} → ${v.sc[0]==='o'?'u':'i'}</b> in the él and ellos forms.`);
        if(!n.length) n.push(`Regular: ${type==='ar'?'-ar verbs: -é, -aste, -ó, -amos, -asteis, -aron.':'-er/-ir verbs: -í, -iste, -ió, -imos, -isteis, -ieron.'}`);
      }
      break;
    case 'imperf':
      n.push(v.imperf ? 'One of only three irregular imperfects: ser (era), ir (iba), ver (veía).' : `Regular, like nearly every verb in the imperfect: ${type==='ar'?'-aba endings':'-ía endings'}.`);
      break;
    case 'fut': case 'cond':
      n.push(v.fut ? `Irregular stem <b>${v.fut}-</b>; the ending <b>-${END[t][p]}</b> is regular.` : `Whole infinitive + ending: ${v.inf.replace('í','i')} + -${END[t][p]}.`);
      if(t==='cond') n.push('Conditional = future stem + -ía endings.');
      break;
    case 'perf':
      n.push(`haber (<b>${HABER[p]}</b>) + participle <b>${participle(v).join('')}</b>.`);
      if(v.part) n.push('This participle is irregular.');
      break;
    case 'subj':
      if(v.subj) n.push(`<b>${v.inf}</b> is one of the six irregular subjunctives (ser, estar, ir, saber, dar, haber).`);
      else{
        const yo=form(v,'pres',0);
        n.push(`From the yo form <b>${yo}</b>: drop -o, add the ${type==='ar'?'<b>-e</b>':'<b>-a</b>'} endings.`);
        if(!v.yo && !v.pres && v.sc && (p===3||p===4)) n.push(type==='ir'?`In nosotros/vosotros the stem goes back to ${baseOf(v)}-, but -ir boot verbs still shift ${v.sc[0]} → ${v.sc[0]==='o'?'u':'i'}.`:`In nosotros/vosotros there's no stem change.`);
        if(type==='ar' && /[cgz]ar$/.test(v.inf)) n.push('Spelling change before e: c → qu, g → gu, z → c.');
      }
      break;
  }
  return n;
}
function feedbackHTML(kind,extra=''){
  const ans=fmt(Q.pair,isIrr(Q.v,Q.t,Q.p));
  const t=T[Q.t];
  const verdict = kind==='ok' ? `Correct! ${ans}`
    : kind==='almost' ? `Almost. Check the accents: ${ans}`
    : kind==='okacc' ? `Correct. Spelled with accents: ${ans}`
    : `Not quite. The answer is ${ans}`;
  let ctx='';
  if(Q.mode==='context') ctx=`<p class="sentence" style="font-size:1.25rem">${sentenceHTML(true)}</p><p><span class="tb" style="${tc(Q.t)}">${t.es}</span> <span class="muted">${esc(Q.ctx[2])}</span></p>`;
  if(Q.mode==='recog') ctx=extra;
  return `<div class="fb">
    <div class="verdict ${kind==='ok'||kind==='okacc'?'ok':kind==='almost'?'almost':'no'}" style="${tc(Q.t)}">${verdict}</div>
    ${ctx}
    <div class="fb-grid">
      <div><p class="label" style="margin-bottom:6px">${Q.v.inf} · ${t.short}</p>${miniTable(Q.v,Q.t,Q.p)}</div>
      <div><p class="label" style="margin-bottom:6px">Why</p><ul class="notes">${notes(Q.v,Q.t,Q.p).map(x=>`<li>${x}</li>`).join('')}</ul></div>
    </div>
    <div><button class="btn" id="nextBtn">Next →</button></div>
  </div>`;
}
function record(correct,soft){
  const k=`${Q.v.inf}|${Q.t}|${Q.p}`;
  const st=S.stats[Q.t]||(S.stats[Q.t]={ok:0,n:0});
  st.n++; if(correct) st.ok++;
  if(correct){ S.weak[k]=(S.weak[k]||1)*0.6; if(S.weak[k]<1.05) delete S.weak[k]; }
  else S.weak[k]=Math.min((S.weak[k]||1)+(soft?1.5:3),12);
  session.n++; if(correct){ session.ok++; session.streak++; session.best=Math.max(session.best,session.streak);} else session.streak=0;
  save();
}
function check(raw){
  if(answered) return;
  const a=norm(raw); if(!a) return;
  const target=Q.form.toLowerCase();
  let kind;
  if(a===target) kind='ok';
  else if(plain(a)===plain(target)) kind=S.settings.accents?'almost':'okacc';
  else kind='no';
  answered=true;
  record(kind==='ok'||kind==='okacc', kind==='almost');
  renderPractice(feedbackHTML(kind), raw);
}
function checkRecog(tid){
  if(answered) return;
  const ps=persons();
  const ok=ps.some(p=>form(Q.v,tid,p)===Q.form);
  // all valid readings of this form among offered tenses
  const readings=[];
  for(const t of TENSES) for(const p of ps) if(form(Q.v,t.id,p)===Q.form) readings.push(`${t.short} · ${PSHORT[p]}`);
  answered=true;
  record(ok,false);
  const extra=`<p class="muted"><b>${esc(Q.form)}</b> = ${Q.v.inf}, ${readings.join(' / ')}</p>`;
  renderPractice(feedbackHTML(ok?'ok':'no',extra));
  document.querySelectorAll('#choices button').forEach(b=>{
    b.disabled=true;
    if(ps.some(p=>form(Q.v,b.dataset.t,p)===Q.form)) b.classList.add('right');
    else if(b.dataset.t===tid) b.classList.add('wrong');
  });
}
function sidePanelHTML(){
  const st=S.settings;
  const setOpts=[...SETS]; if(st.set.startsWith('only:')) setOpts.unshift([st.set,'Only '+st.set.slice(5)]);
  const modes=[['type','Conjugate','You see the tense and the person. Type the form.'],['context','In context','A signal word tells you which tense to use. The tense stays hidden until you answer.'],['recog','Recognise','You see a form. Pick the tense it belongs to.']];
  const bars=TENSES.map(t=>{const s=S.stats[t.id]; const pct=s&&s.n?Math.round(100*s.ok/s.n):0;
    return `<div class="bar" style="${tc(t.id)}"><span class="nm">${t.short}</span><span class="track"><span class="fill" style="display:block;width:${pct}%"></span></span><span class="num">${s&&s.n?pct+'% · '+s.n:'–'}</span></div>`}).join('');
  const weak=Object.entries(S.weak).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k])=>{const [inf,t,p]=k.split('|'); const v=VBY[inf]; if(!v) return '';
    return `<li><span>${fmt(conj(v,t)[+p])}</span><span class="meta" style="${tc(t)}">${inf} · <span style="color:var(--tc)">${T[t].short}</span> · ${PSHORT[+p]}</span></li>`}).join('');
  return `<div class="panel">
      <p class="label">Mode</p>
      <div class="seg" role="group" aria-label="Practice mode">${modes.map(([id,l])=>`<button data-mode="${id}" aria-pressed="${st.mode===id}">${l}</button>`).join('')}</div>
      <p class="mode-help">${modes.find(m=>m[0]===st.mode)[2]}</p>
      <p class="label">Tenses</p>
      <div class="tchips">${TENSES.map(t=>`<button style="${tc(t.id)}" data-tense="${t.id}" aria-pressed="${st.tenses.includes(t.id)}">${t.short}</button>`).join('')}</div>
      <label class="label" for="setSel">Verbs</label>
      <select id="setSel">${setOpts.map(([id,l])=>`<option value="${id}" ${st.set===id?'selected':''}>${esc(l)}</option>`).join('')}</select>
      <label class="toggle"><input type="checkbox" id="vosT" ${st.vos?'checked':''}> Include vosotros (used in Spain)</label>
      <label class="toggle"><input type="checkbox" id="accT" ${st.accents?'checked':''}> Accents must be correct</label>
    </div>
    <div class="panel">
      <p class="label">Your accuracy per tense</p>
      <div class="bars">${bars}</div>
      ${weak?`<p class="label">Forms you keep missing</p><ul class="weak">${weak}</ul><p class="mode-help">These come up more often until you get them right.</p>`:''}
      <div id="resetZone"><button class="linkish" id="resetBtn">Reset progress</button></div>
    </div>`;
}
function renderPractice(fb='', keep=''){
  const root=$('#v-practice');
  if(!Q){ nextQ(); return; }
  root.innerHTML=`<div class="practice">
    <div class="qcard" style="${tc(Q.t)}">
      <div class="qtop"><span class="label">${Q.mode==='type'?'Conjugate':Q.mode==='context'?'In context':'Recognise'}</span>
        <span class="score">${session.ok}/${session.n} correct · streak ${session.streak}${session.best>2?` · best ${session.best}`:''}</span></div>
      ${questionHTML()}
      <div id="fb" aria-live="polite">${fb}</div>
    </div>
    <aside class="side-panel">${sidePanelHTML()}</aside>
  </div>`;
  const inp=$('#ans');
  if(inp){ inp.value=keep; }
  if(answered) $('#nextBtn')?.focus(); else if(inp && location.hash==='#practice' && matchMedia('(hover:hover)').matches) inp.focus({preventScroll:true});
}
$('#v-practice').addEventListener('submit',e=>{ e.preventDefault(); check($('#ans').value); });
$('#v-practice').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  if(b.id==='nextBtn') return nextQ();
  if(b.dataset.ch){ const i=$('#ans'); i.setRangeText(b.dataset.ch,i.selectionStart,i.selectionEnd,'end'); i.focus(); return; }
  if(b.dataset.t && !answered) return checkRecog(b.dataset.t);
  if(b.id==='hintBtn'){ $('#hint').hidden=false; b.hidden=true; return; }
  if(b.dataset.mode){ S.settings.mode=b.dataset.mode; save(); return nextQ(); }
  if(b.dataset.tense){
    const ts=S.settings.tenses, id=b.dataset.tense;
    if(ts.includes(id)){ if(ts.length>1) ts.splice(ts.indexOf(id),1); }
    else ts.push(id);
    S.settings.tenses=TENSES.map(t=>t.id).filter(x=>ts.includes(x));
    save(); return nextQ();
  }
  if(b.id==='resetBtn'){ $('#resetZone').innerHTML=`<div class="confirm">Clear all scores and weak spots? <button class="btn" id="resetYes">Reset</button><button class="btn ghost" id="resetNo">Cancel</button></div>`; return; }
  if(b.id==='resetYes'){ S.stats={}; S.weak={}; Object.assign(session,{n:0,ok:0,streak:0,best:0}); save(); return renderPractice(); }
  if(b.id==='resetNo'){ $('#resetZone').innerHTML=`<button class="linkish" id="resetBtn">Reset progress</button>`; }
});
$('#v-practice').addEventListener('change',e=>{
  if(e.target.id==='setSel'){ S.settings.set=e.target.value; save(); nextQ(); }
  if(e.target.id==='vosT'){ S.settings.vos=e.target.checked; save(); nextQ(); }
  if(e.target.id==='accT'){ S.settings.accents=e.target.checked; save(); }
});

/* ---------- routing ---------- */
const VIEWS=['learn','tables','practice'];
function route(){
  let v=location.hash.slice(1);
  if(!VIEWS.includes(v)) v=S.tab||'learn';
  S.tab=v; save();
  for(const id of VIEWS) $('#v-'+id).hidden = id!==v;
  document.querySelectorAll('.tabs a').forEach(a=>{ if(a.dataset.tab===v) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
  if(v==='learn' && !$('#v-learn').innerHTML) renderLearn();
  if(v==='tables') renderTables();
  if(v==='practice' && !$('#v-practice').innerHTML) renderPractice();
}
addEventListener('hashchange',route);
route();
