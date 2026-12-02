/* ---------- Course: learn Spanish (interface in English) ---------- */
/* Uses the engine in spanish-engine.js. Helpers tc(), k(), kb() come from app.js and are only called at render time. */

const ES_LEARN = {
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

const ES_CTX = {
  pres:[['Normalmente, {p} ___.','Normally, usually','A routine in the present → presente.'],['Cada día {p} ___.','Every day','Something that happens regularly now → presente.'],['Casi siempre {p} ___.','Almost always','A present habit → presente.']],
  perf:[['Hoy {p} ___.','Today','A period that isn\'t over yet (today) → pretérito perfecto.'],['Esta semana {p} ___.','This week','This week is still going on → pretérito perfecto.'],['Este año {p} ___.','This year','The year isn\'t finished → pretérito perfecto.']],
  indef:[['Ayer {p} ___.','Yesterday','A finished moment in the past → indefinido.'],['El año pasado {p} ___.','Last year','A completed time period → indefinido.'],['Anoche {p} ___.','Last night','A specific, finished moment → indefinido.'],['En 2015 {p} ___.','In 2015','A specific date in the past → indefinido.']],
  imperf:[['De pequeños, {p} siempre ___.','When we were little… always','A repeated habit in the past → imperfecto.'],['Antes, {p} ___ todos los días.','Before / in the past… every day','What used to happen → imperfecto.'],['En aquella época, {p} ___ a menudo.','Back then… often','A past habit → imperfecto.']],
  fut:[['Mañana {p} ___.','Tomorrow','A future action → futuro.'],['El año que viene {p} ___.','Next year','A future action → futuro.'],['Dentro de unos días {p} ___.','In a few days','A future action → futuro.']],
  cond:[['Con más tiempo, {p} ___.','With more time','A hypothetical situation → condicional.'],['En un mundo ideal, {p} ___.','In an ideal world','Something imagined, not real → condicional.'],['Con más dinero, {p} ___.','With more money','A hypothetical situation → condicional.']],
  subj:[['Es importante que {p} ___.','It\'s important that','An impersonal opinion + que → subjuntivo.'],['Ojalá {p} ___.','Hopefully / I wish','Ojalá always takes the subjuntivo.'],['Es posible que {p} ___.','It\'s possible that','Doubt / possibility + que → subjuntivo.'],['Es mejor que {p} ___.','It\'s better that','An impersonal opinion + que → subjuntivo.']],
};

function esTimeline(){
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

function esCompareIndefImperf(){
  return {
    label:'The classic headache',
    title:'Indefinido or imperfecto?',
    intro:`Both are past tenses. Think of a film: the ${kb('imperf','imperfecto')} is the background scene that keeps rolling, the ${kb('indef','indefinido')} is the event that happens in it.`,
    story:`${k('imperf','Llovía')} y ${k('imperf','hacía')} frío. Yo ${k('imperf','estaba')} en casa y ${k('imperf','leía')} un libro cuando de repente ${k('indef','sonó')} el teléfono. ${k('indef','Me levanté')} y ${k('indef','contesté')}.`,
    translation:'It was raining and it was cold. I was at home reading a book when suddenly the phone rang. I got up and answered.',
    sides:[
      {t:'indef',title:'Indefinido · the event',items:['Happened once, finished','Has a clear moment or limit: <i>ayer, en 2010, dos horas</i>','Moves the story forward: then… then…','Interrupts something']},
      {t:'imperf',title:'Imperfecto · the scene',items:['Was going on, no end in view','Used to happen: <i>siempre, cada día, de niño</i>','Describes: weather, time, age, feelings','Is the thing being interrupted']},
    ],
    test:'Quick test: could you say it in English with <i>"was …ing"</i> or <i>"used to"</i>? Then it\'s almost always imperfecto.',
    drill:'indef,imperf', btn:'Practise choosing between them',
  };
}

function esNotes(v,t,p){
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
      else if(v.pret) n.push(`Strong stem <b>${v.pret}-</b> with the endings -e, -iste, -o, -imos, -isteis, ${v.pret.endsWith('j')?'<b>-eron</b> (no i after j)':'-ieron'}. No written accents.`+(v.pret3?' Él form: <b>hizo</b> (z keeps the sound).':''));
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
        if(!v.yo && !v.pres && v.sc && (p===3||p===4)) n.push(type==='ir'?`In nosotros/vosotros the stem goes back to ${baseOf(v)}-, but -ir boot verbs still shift ${v.sc[0]} → ${v.sc[0]==='o'?'u':'i'}.`:'In nosotros/vosotros there\'s no stem change.');
        if(type==='ar' && /[cgz]ar$/.test(v.inf)) n.push('Spelling change before e: c → qu, g → gu, z → c.');
      }
      break;
  }
  return n;
}

const esPlain = s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
function esNorm(s){
  return s.toLowerCase().trim().replace(/\s+/g,' ').replace(/[.!]+$/,'')
    .replace(/^(yo|tú|tu|él|el|ella|usted|ud\.?|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes|uds\.?)\s+/,'');
}

const COURSE_ES = {
  id:'es', ui:'en', htmlLang:'en', param:'spanish',
  docTitle:'Tiempos · Spanish verb tenses',
  tagline:'Spanish verb tenses: what they mean, how they\'re built, and lots of practice.',
  tenses: TENSES.map(t=>({id:t.id, name:t.es, sub:t.en, short:t.short, gloss:t.gloss, color:t.id})),
  verbs: VERBS,
  mean: v=>v.en,
  persons: PSHORT,
  pq: PQ,
  personIdx: st=>st.vos?[0,1,2,3,4,5]:[0,1,2,3,5],
  allPersons:[0,1,2,3,4,5],
  segs:(v,t,p)=>{ const [s,e]=conj(v,t)[p]; return [[s,0],[e,1]]; },
  form, irr:isIrr,
  groups:[['irr','Irregular'],['stem','Stem-changing'],['reg','Regular']],
  group,
  sets:[['top','Top 15 essentials'],['all','All '+VERBS.length+' verbs'],['reg','Regular verbs'],['stem','Stem-changing verbs'],['irr','Irregular verbs']],
  inSet:(v,set)=>set==='all' || (set==='top'&&v.top) || group(v)===set,
  skip:()=>false,
  hasVos:true, accents:true,
  defaults:{tenses:['pres','perf','indef','imperf'],set:'top',mode:'type',vos:true,accents:true},
  defaultVerb:'tener',
  demo:[[[['habl',0],['o',1]],'pres'],[[['he habl',0],['ado',1]],'perf'],[[['habl',0],['é',1]],'indef'],[[['habl',0],['aba',1]],'imperf'],[[['hablar',0],['é',1]],'fut'],[[['hablar',0],['ía',1]],'cond'],[[['habl',0],['e',1]],'subj']],
  learn:{
    title:'Seven tenses, one map',
    intro:'Every Spanish verb form tells you two things: <b>who</b> is doing it (the ending changes for yo, tú, él…) and <b>when or how</b> it happens (the tense). Start with where each tense sits in time. Click a label to jump to its explanation.',
    timeline:esTimeline,
    note:()=>`The ${kb('subj','subjuntivo')} is not on the line: it's a <i>mood</i>, used for wishes, doubts and feelings, and it can point to the present or the future.`,
    cards:ES_LEARN,
    compares:{imperf:esCompareIndefImperf},
    exampleVerbs:[['hablar','-ar · hablar'],['comer','-er · comer'],['vivir','-ir · vivir']],
  },
  ctx:ES_CTX,
  notes:esNotes,
  legend:v=>`<span>Participle: <span class="f">${participle(v).join('')}</span></span>`,
  tableNote:()=> '',
  inputTip:'',
  check(raw,Q,st){
    const a=esNorm(raw); if(!a) return null;
    const target=Q.form.toLowerCase();
    if(a===target) return 'ok';
    if(esPlain(a)===esPlain(target)) return st.accents?'almost':'okacc';
    return 'no';
  },
};
