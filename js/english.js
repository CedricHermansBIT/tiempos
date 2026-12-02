/* ---------- Course: learn English (interface in Mexican Spanish) ---------- */
/* Helpers tc(), k(), kb() come from app.js and are only called at render time. */

const EN_PERSONS = ['I','you','he / she / it','we','they'];
const EN_PQ = [['I'],['you'],['he','she'],['we'],['they']];

const EN_TENSES = [
  {id:'ps',    name:'Present simple',      sub:'Presente simple',  short:'pres. simple',  gloss:'I work · trabajo',                    color:'pres'},
  {id:'pc',    name:'Present continuous',  sub:'Presente continuo',short:'pres. cont.',   gloss:'I am working · estoy trabajando',     color:'subj'},
  {id:'past',  name:'Past simple',         sub:'Pasado simple',    short:'past simple',   gloss:'I worked · trabajé / trabajaba',      color:'indef'},
  {id:'pastc', name:'Past continuous',     sub:'Pasado continuo',  short:'past cont.',    gloss:'I was working · estaba trabajando',   color:'imperf'},
  {id:'pp',    name:'Present perfect',     sub:'Presente perfecto',short:'pres. perfect', gloss:'I have worked · he trabajado',        color:'perf'},
  {id:'pastp', name:'Past perfect',        sub:'Pasado perfecto',  short:'past perfect',  gloss:'I had worked · había trabajado',      color:'pastp'},
  {id:'will',  name:'Future (will)',       sub:'Futuro con will',  short:'will',          gloss:'I will work · trabajaré',             color:'fut'},
  {id:'would', name:'Conditional (would)', sub:'Condicional',      short:'would',         gloss:'I would work · trabajaría',           color:'cond'},
];

/* past/pp = irregular forms; s = irregular he/she form; dbl = double the last consonant (stop → stopping);
   stative = verb of state, not normally used in continuous tenses */
const EN_VERBS = [
  {inf:'be', mean:'ser / estar', top:1, stative:1},
  {inf:'have', mean:'tener / haber', top:1, s:'has', past:'had', pp:'had'},
  {inf:'do', mean:'hacer', top:1, past:'did', pp:'done'},
  {inf:'go', mean:'ir', top:1, past:'went', pp:'gone'},
  {inf:'get', mean:'conseguir, obtener, llegar', top:1, past:'got', pp:'gotten', ppAlt:'got', dbl:1},
  {inf:'make', mean:'hacer, fabricar', top:1, past:'made', pp:'made'},
  {inf:'say', mean:'decir', top:1, past:'said', pp:'said'},
  {inf:'see', mean:'ver', top:1, past:'saw', pp:'seen'},
  {inf:'know', mean:'saber, conocer', top:1, past:'knew', pp:'known', stative:1},
  {inf:'take', mean:'tomar, llevar', top:1, past:'took', pp:'taken'},
  {inf:'come', mean:'venir', top:1, past:'came', pp:'come'},
  {inf:'think', mean:'pensar, creer', top:1, past:'thought', pp:'thought'},
  {inf:'eat', mean:'comer', top:1, past:'ate', pp:'eaten'},
  {inf:'give', mean:'dar', past:'gave', pp:'given'},
  {inf:'find', mean:'encontrar', past:'found', pp:'found'},
  {inf:'tell', mean:'decir, contar', past:'told', pp:'told'},
  {inf:'leave', mean:'irse, salir, dejar', past:'left', pp:'left'},
  {inf:'feel', mean:'sentir', past:'felt', pp:'felt'},
  {inf:'bring', mean:'traer', past:'brought', pp:'brought'},
  {inf:'begin', mean:'empezar', past:'began', pp:'begun', dbl:1},
  {inf:'keep', mean:'guardar, mantener', past:'kept', pp:'kept'},
  {inf:'write', mean:'escribir', past:'wrote', pp:'written'},
  {inf:'run', mean:'correr', past:'ran', pp:'run', dbl:1},
  {inf:'read', mean:'leer', past:'read', pp:'read'},
  {inf:'speak', mean:'hablar', past:'spoke', pp:'spoken'},
  {inf:'drink', mean:'beber, tomar', past:'drank', pp:'drunk'},
  {inf:'buy', mean:'comprar', past:'bought', pp:'bought'},
  {inf:'pay', mean:'pagar', past:'paid', pp:'paid'},
  {inf:'meet', mean:'conocer a alguien, reunirse', past:'met', pp:'met'},
  {inf:'sleep', mean:'dormir', past:'slept', pp:'slept'},
  {inf:'sit', mean:'sentarse', past:'sat', pp:'sat', dbl:1},
  {inf:'lose', mean:'perder', past:'lost', pp:'lost'},
  {inf:'understand', mean:'entender', past:'understood', pp:'understood', stative:1},
  {inf:'put', mean:'poner', past:'put', pp:'put', dbl:1},
  {inf:'choose', mean:'elegir', past:'chose', pp:'chosen'},
  {inf:'forget', mean:'olvidar', past:'forgot', pp:'forgotten', dbl:1},
  {inf:'win', mean:'ganar', past:'won', pp:'won', dbl:1},
  {inf:'teach', mean:'enseñar', past:'taught', pp:'taught'},
  {inf:'swim', mean:'nadar', past:'swam', pp:'swum', dbl:1},
  {inf:'drive', mean:'manejar', past:'drove', pp:'driven'},
  {inf:'fly', mean:'volar', past:'flew', pp:'flown'},
  {inf:'send', mean:'enviar, mandar', past:'sent', pp:'sent'},
  {inf:'spend', mean:'gastar, pasar (tiempo)', past:'spent', pp:'spent'},
  {inf:'work', mean:'trabajar', top:1},
  {inf:'live', mean:'vivir', top:1},
  {inf:'want', mean:'querer', stative:1},
  {inf:'like', mean:'gustar', stative:1},
  {inf:'need', mean:'necesitar', stative:1},
  {inf:'play', mean:'jugar, tocar (música)'},
  {inf:'study', mean:'estudiar'},
  {inf:'try', mean:'intentar, probar'},
  {inf:'stop', mean:'parar, dejar de', dbl:1},
  {inf:'watch', mean:'ver (la tele), mirar'},
  {inf:'use', mean:'usar'},
  {inf:'help', mean:'ayudar'},
  {inf:'ask', mean:'preguntar, pedir'},
  {inf:'call', mean:'llamar'},
  {inf:'listen', mean:'escuchar'},
  {inf:'travel', mean:'viajar'},
  {inf:'plan', mean:'planear', dbl:1},
  {inf:'cook', mean:'cocinar'},
  {inf:'arrive', mean:'llegar'},
  {inf:'finish', mean:'terminar'},
  {inf:'clean', mean:'limpiar'},
];
const EN_VBY = Object.fromEntries(EN_VERBS.map(v=>[v.inf,v]));

/* ---------- English engine ---------- */
const BE_PRES=['am','are','is','are','are'], BE_PAST=['was','were','was','were','were'];
function enS(b){
  if(/[^aeiou]y$/.test(b)) return [[b.slice(0,-1)+'i',0],['es',1]];
  if(/(s|x|z|ch|sh|o)$/.test(b)) return [[b,0],['es',1]];
  return [[b,0],['s',1]];
}
function enIng(v){
  const b=v.inf;
  if(b.endsWith('ie')) return [[b.slice(0,-2)+'y',0],['ing',1]];
  if(b.endsWith('e') && b!=='be' && !/(ee|ye|oe)$/.test(b)) return [[b.slice(0,-1),0],['ing',1]];
  if(v.dbl) return [[b+b.slice(-1),0],['ing',1]];
  return [[b,0],['ing',1]];
}
function enEd(v){
  const b=v.inf;
  if(b.endsWith('e')) return [[b,0],['d',1]];
  if(/[^aeiou]y$/.test(b)) return [[b.slice(0,-1)+'i',0],['ed',1]];
  if(v.dbl) return [[b+b.slice(-1),0],['ed',1]];
  return [[b,0],['ed',1]];
}
function enPart(v){ return v.inf==='be' ? [['been',0]] : v.pp ? [[v.pp,0]] : enEd(v); }
function enSegs(v,t,p){
  const aux=w=>[w+' ',1];
  switch(t){
    case 'ps':
      if(v.inf==='be') return [[BE_PRES[p],0]];
      if(p!==2) return [[v.inf,0]];
      return v.s ? [[v.s,0]] : enS(v.inf);
    case 'pc':    return [aux(BE_PRES[p]),...enIng(v)];
    case 'past':
      if(v.inf==='be') return [[BE_PAST[p],0]];
      return v.past ? [[v.past,0]] : enEd(v);
    case 'pastc': return [aux(BE_PAST[p]),...enIng(v)];
    case 'pp':    return [aux(p===2?'has':'have'),...enPart(v)];
    case 'pastp': return [aux('had'),...enPart(v)];
    case 'will':  return [aux('will'),[v.inf,0]];
    case 'would': return [aux('would'),[v.inf,0]];
  }
}
function enForm(v,t,p){ return enSegs(v,t,p).map(s=>s[0]).join(''); }
function enIrr(v,t,p){
  if(v.inf==='be') return t==='ps'||t==='past'||t==='pp'||t==='pastp';
  return enForm(v,t,p)!==enForm({inf:v.inf,dbl:v.dbl},t,p);
}
const EN_CONTR={am:"'m",are:"'re",is:"'s",will:"'ll",would:"'d",have:"'ve",has:"'s",had:"'d"};
function enAccepts(v,t,p,pron){
  const forms=[enForm(v,t,p)];
  if(v.ppAlt && (t==='pp'||t==='pastp')) forms.push(forms[0].replace(v.pp,v.ppAlt));
  const out=new Set();
  for(const f of forms){
    out.add(f); out.add(pron+' '+f);
    const [first,...rest]=f.split(' ');
    if(EN_CONTR[first]) out.add((pron+EN_CONTR[first]+' '+rest.join(' ')).trim());
  }
  return [...out].map(s=>s.toLowerCase());
}

/* ---------- content (in Spanish) ---------- */
const EN_LEARN = {
  ps:{
    when:['Rutinas y hábitos: <i>I work every day.</i> (Trabajo todos los días.)','Hechos y verdades generales: <i>Water boils at 100 degrees.</i>','Horarios: <i>The bus leaves at six.</i>','Con verbos de estado (know, like, want, need): <i>I know the answer.</i>'],
    signals:['always','usually','every day','often','sometimes','never','on Mondays'],
    how:'Usa el verbo tal cual. Solo con <b>he / she / it</b> se agrega <b>-s</b> (o -es).',
    watch:['¡No olvides la -s! <i>She work<b>s</b></i>, <i>he go<b>es</b></i>, <i>it stud<b>ies</b></i>. Es el error más común.','Preguntas y negativos usan <b>do / does</b>, y el verbo regresa a su forma base: <i>Does she work? She doesn\'t work.</i> (nunca <i>she doesn\'t works</i>).','En español "trabajo" sirve para todo. En inglés, lo que pasa justo ahora va en present continuous.'],
    ex:[['She lives in Monterrey.','Vive en Monterrey.'],['We usually eat at two.','Normalmente comemos a las dos.']]
  },
  pc:{
    when:['Lo que está pasando en este momento: <i>I\'m cooking right now.</i>','Situaciones temporales: <i>She\'s living with her parents this month.</i>','Planes ya acordados: <i>We\'re meeting Ana tomorrow.</i>'],
    signals:['now','right now','at the moment','today','Look!','Listen!'],
    how:'<b>am / is / are</b> + verbo con <b>-ing</b>.',
    watch:['Ortografía del -ing: make → making (se va la e), run → running (se duplica la consonante), study → studying.','Los <b>verbos de estado</b> casi nunca van en continuo: know, like, want, need, understand. Se dice <i>I know</i>, no <i>I\'m knowing</i>.','Al hablar se usan contracciones: I\'m, you\'re, she\'s, we\'re, they\'re.'],
    ex:[['What are you doing? — I\'m reading.','¿Qué haces? — Estoy leyendo.'],['They\'re traveling this week.','Están de viaje esta semana.']]
  },
  past:{
    when:['Acciones terminadas en un momento concreto: <i>I called her yesterday.</i>','Una serie de acciones: <i>I got up, had breakfast and left.</i>','Hábitos y situaciones del pasado: <i>We lived in Puebla for ten years.</i>'],
    signals:['yesterday','last night','last year','two days ago','in 2019','when I was a kid'],
    how:'Verbos regulares: + <b>-ed</b> (worked, lived, studied). Los irregulares tienen su propia forma: go → <b>went</b>, see → <b>saw</b>. Es la misma forma para todas las personas.',
    watch:['Los irregulares hay que memorizarlos: went, saw, ate, took, made, got, said… En Tablas de verbos están los más comunes.','Preguntas y negativos con <b>did</b> + verbo base: <i>Did you go? I didn\'t go.</i> (nunca <i>I didn\'t went</i>).','El past simple cubre el pretérito y gran parte del copretérito: <i>trabajé</i> y <i>trabajaba</i> pueden ser <i>I worked</i>.'],
    ex:[['We went to Cancún last summer.','Fuimos a Cancún el verano pasado.'],['She didn\'t see the message.','No vio el mensaje.']]
  },
  pastc:{
    when:['Una acción en progreso en un momento del pasado: <i>At 8 pm I was watching TV.</i>','La acción de fondo que otra interrumpe: <i>I was cooking when you called.</i>','Dos acciones al mismo tiempo: <i>While she was studying, he was sleeping.</i>'],
    signals:['while','when','at 8 pm yesterday','all day','at that moment'],
    how:'<b>was / were</b> + verbo con <b>-ing</b>. <b>was</b> con I / he / she / it, <b>were</b> con you / we / they.',
    watch:['Es casi igual que "estaba + gerundio" en español: <i>estaba cocinando = I was cooking</i>.','Pero los hábitos del pasado ("de niña jugaba…") no van aquí: se dice <i>I played</i> o <i>I used to play</i>.','Los verbos de estado tampoco: <i>I knew</i>, no <i>I was knowing</i>.'],
    ex:[['It was raining when we left.','Estaba lloviendo cuando salimos.'],['What were you doing at midnight?','¿Qué estabas haciendo a medianoche?']]
  },
  pp:{
    when:['Experiencias de vida, sin decir cuándo: <i>Have you ever been to New York?</i>','Algo que empezó en el pasado y sigue (con for / since): <i>I have lived here for five years.</i> (= Vivo aquí desde hace cinco años.)','Un resultado que importa ahora: <i>I\'ve lost my keys.</i>'],
    signals:['ever','never','already','yet','just','for','since','so far'],
    how:'<b>have / has</b> + <b>participio</b> (worked, gone, seen…). <b>has</b> solo con he / she / it.',
    watch:['¡Trampa clásica! Si dices <b>cuándo</b> (yesterday, in 2019, last week), va en past simple: <i>I saw it yesterday</i>, no <i>I have seen it yesterday</i>.','<b>for</b> = durante un periodo (for two years); <b>since</b> = desde un punto (since 2020).','"Vivo aquí desde 2020" en inglés no va en presente: <i>I have lived here since 2020.</i>','Participios irregulares: been, gone, done, seen, eaten, written, taken, given…'],
    ex:[['I\'ve never eaten sushi.','Nunca he comido sushi.'],['She has worked here since 2021.','Trabaja aquí desde 2021.']]
  },
  pastp:{
    when:['Algo que pasó antes de otro momento del pasado: <i>When I arrived, the movie had started.</i>','Para explicar causas al contar algo: <i>She was tired because she hadn\'t slept.</i>'],
    signals:['already','before','by the time','after','never … before'],
    how:'<b>had</b> + <b>participio</b>. Es igual para todas las personas.',
    watch:['Funciona casi igual que el antecopretérito en español: <i>había comido = I had eaten</i>.','<i>I\'d</i> puede ser <i>I had</i> o <i>I would</i>: fíjate en lo que sigue (I\'d gone = had; I\'d go = would).'],
    ex:[['By the time we got there, they had left.','Para cuando llegamos, ya se habían ido.'],['I had never seen snow before.','Nunca había visto la nieve.']]
  },
  will:{
    when:['Decisiones del momento: <i>I\'ll have a coffee, please.</i>','Predicciones y opiniones: <i>I think it will rain.</i>','Promesas y ofrecimientos: <i>I\'ll call you tonight.</i>'],
    signals:['tomorrow','next week','soon','in ten years','I think','probably'],
    how:'<b>will</b> + verbo base. Es igual para todas las personas, sin -s.',
    watch:['Para planes ya decididos se usa más <b>going to</b>: <i>I\'m going to visit my mom on Sunday.</i>','Nunca agregues -s ni "to": <i>she will go</i>, no <i>she will goes</i> ni <i>will to go</i>.','Contracción: I\'ll, you\'ll, she\'ll… Negativo: <b>won\'t</b> (= will not).'],
    ex:[['Don\'t worry, I\'ll help you.','No te preocupes, yo te ayudo.'],['It will be cold tomorrow.','Mañana va a hacer frío.']]
  },
  would:{
    when:['Situaciones hipotéticas: <i>With more money, I would travel more.</i>','Peticiones amables: <i>Would you help me? I\'d like a coffee.</i>','Consejos: <i>If I were you, I would call her.</i>'],
    signals:['If I were you','I\'d like','in a perfect world','if + past simple'],
    how:'<b>would</b> + verbo base. Es igual para todas las personas.',
    watch:['En la parte del "if" no va would: <i>If I had time, I would go</i> (no <i>if I would have time</i>).','<i>I\'d like</i> es la forma educada de pedir algo; suena mucho mejor que <i>I want</i>.'],
    ex:[['I would buy a house by the beach.','Me compraría una casa en la playa.'],['Would you like some tea?','¿Te gustaría un té?']]
  },
};

const EN_CTX = {
  ps:[['Every day, {p} ___.','Todos los días','Una rutina → present simple.'],['On Sundays, {p} ___.','Los domingos','Algo que se repite → present simple.'],['{P} ___ every week.','… cada semana','Un hábito → present simple.']],
  pc:[['Right now, {p} ___.','Ahora mismo','Algo que pasa en este momento → present continuous.'],['Look! {P} ___.','¡Mira!','Algo que está pasando frente a ti → present continuous.'],['At the moment, {p} ___.','En este momento','Algo que pasa ahora → present continuous.']],
  past:[['Yesterday, {p} ___.','Ayer','Un momento terminado del pasado → past simple.'],['Last year, {p} ___.','El año pasado','Un periodo que ya terminó → past simple.'],['{P} ___ two days ago.','… hace dos días','"ago" marca un momento terminado → past simple.']],
  pastc:[['At 8 pm last night, {p} ___.','Anoche a las 8','Algo en progreso en un momento del pasado → past continuous.'],['When the phone rang, {p} ___.','Cuando sonó el teléfono','La acción de fondo que fue interrumpida → past continuous.'],['While it was raining, {p} ___.','Mientras llovía','Dos cosas al mismo tiempo en el pasado → past continuous.']],
  pp:[['{P} ___ many times.','… muchas veces','Una experiencia, sin decir cuándo → present perfect.'],['So far this week, {p} ___ a lot.','En lo que va de la semana… mucho','Un periodo que sigue abierto → present perfect.'],['Since 2020, {p} ___ a lot.','Desde 2020… mucho','"since" une el pasado con el presente → present perfect.']],
  pastp:[['By the time I called, {p} ___.','Para cuando llamé','Pasó antes de otro momento del pasado → past perfect.'],['When we got home, {p} ___ already.','Cuando llegamos a casa… ya','Pasó antes de que llegáramos → past perfect.'],['Before that day, {p} ___ only once.','Antes de ese día… solo una vez','Antes de un momento del pasado → past perfect.']],
  will:[['Tomorrow, {p} ___.','Mañana','Una acción futura → will.'],['Next year, {p} ___.','El próximo año','Una acción futura → will.'],['In ten years, {p} ___.','Dentro de diez años','Una predicción → will.']],
  would:[['With more money, {p} ___.','Con más dinero','Una situación hipotética → would.'],['In a perfect world, {p} ___.','En un mundo perfecto','Algo imaginado → would.'],['With more time, {p} ___.','Con más tiempo','Una situación hipotética → would.']],
};

function enTimeline(){
  return `<svg viewBox="0 0 760 230" role="img" aria-label="Línea del tiempo de los tiempos verbales en inglés">
  <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--muted)"/></marker></defs>
  <line x1="20" y1="112" x2="742" y2="112" style="stroke:var(--muted)" stroke-width="2" marker-end="url(#arr)"/>
  <text x="22" y="102" class="sm">past</text><text x="738" y="102" class="sm" text-anchor="end">future</text>
  <line x1="480" y1="64" x2="480" y2="140" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="488" y="76" class="sm" style="font-weight:700;letter-spacing:.08em">NOW</text>
  <g data-go="pastp" style="${tc('pastp')}">
    <circle cx="90" cy="112" r="7" style="fill:var(--tc)"/>
    <text x="90" y="66" text-anchor="middle" class="nm" style="fill:var(--tc)">past perfect</text>
    <text x="90" y="84" text-anchor="middle" class="fm">had worked · before</text>
  </g>
  <g data-go="pastc" style="${tc('pastc')}">
    <path d="M172 132 q12 -10 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" style="fill:none;stroke:var(--tc)" stroke-width="3"/>
    <text x="260" y="166" text-anchor="middle" class="nm" style="fill:var(--tc)">past continuous</text>
    <text x="260" y="184" text-anchor="middle" class="fm">was working · in progress</text>
  </g>
  <g data-go="past" style="${tc('past')}">
    <circle cx="260" cy="112" r="8" style="fill:var(--tc)"/>
    <text x="260" y="66" text-anchor="middle" class="nm" style="fill:var(--tc)">past simple</text>
    <text x="260" y="84" text-anchor="middle" class="fm">worked · finished</text>
  </g>
  <g data-go="pp" style="${tc('pp')}">
    <path d="M392 112 Q434 66 474 106" style="fill:none;stroke:var(--tc)" stroke-width="3"/>
    <circle cx="392" cy="112" r="5" style="fill:var(--tc)"/>
    <text x="400" y="30" text-anchor="middle" class="nm" style="fill:var(--tc)">present perfect</text>
    <text x="400" y="48" text-anchor="middle" class="fm">have worked · up to now</text>
  </g>
  <g data-go="ps" style="${tc('ps')}">
    <circle cx="430" cy="112" r="3.5" style="fill:var(--tc)"/><circle cx="455" cy="112" r="3.5" style="fill:var(--tc)"/>
    <circle cx="505" cy="112" r="3.5" style="fill:var(--tc)"/><circle cx="530" cy="112" r="3.5" style="fill:var(--tc)"/>
    <text x="480" y="162" text-anchor="middle" class="nm" style="fill:var(--tc)">present simple</text>
    <text x="480" y="178" text-anchor="middle" class="fm">works · always, habits</text>
  </g>
  <g data-go="pc" style="${tc('pc')}">
    <circle cx="480" cy="112" r="9" style="fill:var(--tc)"/>
    <text x="480" y="202" text-anchor="middle" class="nm" style="fill:var(--tc)">present continuous</text>
    <text x="480" y="218" text-anchor="middle" class="fm">is working · right now</text>
  </g>
  <g data-go="will" style="${tc('will')}">
    <circle cx="650" cy="112" r="8" style="fill:var(--tc)"/>
    <text x="650" y="162" text-anchor="middle" class="nm" style="fill:var(--tc)">will</text>
    <text x="650" y="178" text-anchor="middle" class="fm">will work · later</text>
  </g>
  <g data-go="would" style="${tc('would')}">
    <circle cx="610" cy="52" r="8" style="fill:none;stroke:var(--tc)" stroke-width="2.5" stroke-dasharray="3 3"/>
    <text x="626" y="48" class="nm" style="fill:var(--tc)">would</text>
    <text x="626" y="66" class="fm">would work · if…</text>
  </g>
</svg>`;
}

function enComparePsPc(){
  return {
    label:'Confusión muy común',
    title:'¿Present simple o present continuous?',
    intro:`En español "trabajo" puede ser siempre o ahora mismo. En inglés hay que elegir: lo habitual va en ${kb('ps','present simple')}, lo que pasa en este momento va en ${kb('pc','present continuous')}.`,
    story:`I ${k('ps','work')} in a bank, but this week I ${k('pc','am working')} from home. Right now my sister ${k('pc','is cooking')} and the kids ${k('pc','are watching')} TV. They ${k('ps','watch')} TV every afternoon.`,
    translation:'Trabajo en un banco, pero esta semana estoy trabajando desde casa. Ahora mismo mi hermana está cocinando y los niños están viendo la tele. Ven la tele todas las tardes.',
    sides:[
      {t:'ps',title:'Present simple · siempre',items:['Rutinas: <i>every day, usually, always</i>','Hechos y horarios','Verbos de estado: <i>know, like, want, need</i>']},
      {t:'pc',title:'Present continuous · ahora',items:['Lo que pasa en este momento: <i>now, right now, Look!</i>','Algo temporal: <i>this week, these days</i>','Planes acordados: <i>I\'m seeing her tomorrow</i>']},
    ],
    test:'Prueba rápida: ¿en español podrías decir "estoy …ando / …iendo"? Entonces casi siempre es present continuous.',
    drill:'ps,pc', btn:'Practicar cómo elegir entre los dos',
  };
}
function enComparePastPp(){
  return {
    label:'La trampa clásica',
    title:'¿Past simple o present perfect?',
    intro:`En México casi siempre se usa el pretérito ("comí"), y en inglés a veces va el ${kb('pp','present perfect')} ("I have eaten"). La regla: si dices <b>cuándo</b> pasó, va en ${kb('past','past simple')}.`,
    story:`I ${k('pp','have visited')} New York three times. The first time, I ${k('past','went')} in 2015 and I ${k('past','loved')} it. I ${k('pp','have never tried')} a real bagel, but last year I ${k('past','ate')} a famous hot dog!`,
    translation:'He visitado Nueva York tres veces. La primera vez fui en 2015 y me encantó. Nunca he probado un bagel de verdad, ¡pero el año pasado me comí un hot dog famoso!',
    sides:[
      {t:'past',title:'Past simple · cuándo está claro',items:['Tiempo terminado: <i>yesterday, last week, in 2019, ago</i>','Preguntas con <i>when</i>: <i>When did you arrive?</i>','Historias: primero esto, luego aquello']},
      {t:'pp',title:'Present perfect · conectado con ahora',items:['Sin tiempo concreto: <i>ever, never, already, yet</i>','Periodos abiertos: <i>today, this week, so far</i>','Del pasado hasta hoy: <i>for, since</i>']},
    ],
    test:'Prueba rápida: ¿puedes agregar "yesterday" o "in 2019" a la oración? Entonces es past simple.',
    drill:'past,pp', btn:'Practicar cómo elegir entre los dos',
  };
}

function enIngNote(v){
  const b=v.inf, ing=enIng(v).map(s=>s[0]).join('');
  if(b==='be') return '';
  if(b.endsWith('ie')) return `ie → y antes de -ing: ${b} → <b>${ing}</b>.`;
  if(b.endsWith('e') && !/(ee|ye|oe)$/.test(b)) return `Se quita la e final: ${b} → <b>${ing}</b>.`;
  if(v.dbl) return `Se duplica la última consonante: ${b} → <b>${ing}</b>.`;
  return '';
}
function enEdNote(v){
  const b=v.inf, ed=enEd(v).map(s=>s[0]).join('');
  if(b.endsWith('e')) return `Termina en e, así que solo se agrega -d: <b>${ed}</b>.`;
  if(/[^aeiou]y$/.test(b)) return `Consonante + y: y → i + ed: <b>${ed}</b>.`;
  if(v.dbl) return `Se duplica la última consonante: <b>${ed}</b>.`;
  return '';
}
function enNotes(v,t,p){
  const n=[], f=enForm(v,t,p), pp=enPart(v).map(s=>s[0]).join('');
  const ppNote=()=>{ if(v.pp||v.inf==='be') n.push(`Participio irregular: ${v.inf} → <b>${pp}</b>.`); else { const x=enEdNote(v); if(x) n.push(x);} if(v.ppAlt) n.push('En inglés británico también se dice <b>got</b>.'); };
  const stative=()=>{ if(v.stative) n.push('Ojo: es un verbo de estado y casi nunca se usa en continuo.'); };
  switch(t){
    case 'ps':
      if(v.inf==='be') n.push('<b>be</b> es irregular: I <b>am</b>, you / we / they <b>are</b>, he / she / it <b>is</b>.');
      else if(p===2){
        if(v.s) n.push('Con he / she / it, <b>have</b> se convierte en <b>has</b>.');
        else if(/[^aeiou]y$/.test(v.inf)) n.push(`Con he / she / it se agrega -s. Si termina en consonante + y: y → <b>ies</b> (${f}).`);
        else if(/(s|x|z|ch|sh|o)$/.test(v.inf)) n.push(`Con he / she / it se agrega -s. Después de s, x, z, ch, sh y o se escribe <b>-es</b> (${f}).`);
        else n.push(`Con he / she / it siempre se agrega <b>-s</b>: ${f}. ¡No la olvides!`);
      } else n.push(`Solo he / she / it llevan -s. Con <b>${EN_PERSONS[p]}</b> se usa el verbo base: <b>${f}</b>.`);
      break;
    case 'pc':
      n.push(`<b>${BE_PRES[p]}</b> + verbo con -ing.`);
      { const x=enIngNote(v); if(x) n.push(x); } stative();
      break;
    case 'past':
      if(v.inf==='be') n.push('<b>was</b> con I / he / she / it; <b>were</b> con you / we / they.');
      else{
        if(v.past) n.push(`<b>${v.inf}</b> es irregular: el pasado es <b>${v.past}</b>. Hay que memorizarlo.`);
        else { n.push('Verbo regular: + <b>-ed</b>.'); const x=enEdNote(v); if(x) n.push(x); }
        n.push(`Es igual para todas las personas: I / you / she / we / they <b>${f}</b>.`);
      }
      break;
    case 'pastc':
      n.push(`<b>${BE_PAST[p]}</b> + verbo con -ing (was con I / he / she / it; were con you / we / they).`);
      { const x=enIngNote(v); if(x) n.push(x); } stative();
      break;
    case 'pp':
      n.push(`<b>${p===2?'has':'have'}</b> + participio <b>${pp}</b>.${p===2?' Con he / she / it se usa has.':''}`);
      ppNote();
      break;
    case 'pastp':
      n.push(`<b>had</b> + participio <b>${pp}</b>. had es igual para todas las personas.`);
      ppNote();
      break;
    case 'will': n.push('<b>will</b> + verbo base, igual para todas las personas. Sin -s y sin "to".'); break;
    case 'would': n.push('<b>would</b> + verbo base, igual para todas las personas.'); break;
  }
  return n;
}

const COURSE_EN = {
  id:'en', ui:'es', htmlLang:'es', param:'english',
  docTitle:'Tiempos · Tiempos verbales en inglés',
  tagline:'Los tiempos verbales en inglés: qué significan, cómo se forman y mucha práctica.',
  tenses:EN_TENSES,
  verbs:EN_VERBS,
  mean:v=>v.mean,
  persons:EN_PERSONS,
  pq:EN_PQ,
  personIdx:()=>[0,1,2,3,4],
  allPersons:[0,1,2,3,4],
  segs:enSegs, form:enForm, irr:enIrr,
  groups:[['irr','Irregulares'],['reg','Regulares']],
  group:v=>(v.past||v.inf==='be')?'irr':'reg',
  sets:[['top','Los 15 esenciales'],['all','Los '+EN_VERBS.length+' verbos'],['irr','Verbos irregulares'],['reg','Verbos regulares']],
  inSet(v,set){ return set==='all' || (set==='top'&&v.top) || this.group(v)===set; },
  skip:(v,t)=>!!v.stative && (t==='pc'||t==='pastc'),
  hasVos:false, accents:false,
  defaults:{tenses:['ps','pc','past','pp'],set:'top',mode:'type'},
  defaultVerb:'go',
  demo:[[[['work',0],['s',1]],'ps'],[[['is ',1],['work',0],['ing',1]],'pc'],[[['work',0],['ed',1]],'past'],[[['was ',1],['work',0],['ing',1]],'pastc'],[[['has ',1],['work',0],['ed',1]],'pp'],[[['had ',1],['work',0],['ed',1]],'pastp'],[[['will ',1],['work',0]],'will'],[[['would ',1],['work',0]],'would']],
  learn:{
    title:'Ocho tiempos, un mapa',
    intro:'En inglés el verbo casi no cambia según la persona (solo la -s de he / she / it). Lo difícil es otra cosa: <b>elegir el tiempo correcto</b> y aprenderse los <b>verbos irregulares</b>. Empieza por ver dónde queda cada tiempo en la línea del tiempo. Haz clic en un nombre para ir a su explicación.',
    timeline:enTimeline,
    note:()=>'Los tiempos <b>continuous</b> (con -ing) son acciones en progreso. Los <b>perfect</b> (con have / had) miran hacia atrás desde un momento. Con <b>you</b> el verbo es igual en singular y en plural.',
    cards:EN_LEARN,
    compares:{pc:enComparePsPc, pp:enComparePastPp},
    exampleVerbs:[['work','work · regular'],['study','study · regular'],['go','go · irregular']],
  },
  ctx:EN_CTX,
  notes:enNotes,
  legend:v=>`<span>Pasado · participio: <span class="f">${enForm(v,'past',0)}</span> · <span class="f">${enPart(v).map(s=>s[0]).join('')}</span></span>`,
  tableNote:(v,t)=> (v.stative && (t==='pc'||t==='pastc')) ? '<p class="tnote">Verbo de estado: casi nunca se usa en continuo.</p>' : '',
  inputTip:'Puedes escribirlo completo (<i>has worked</i>) o con contracción (<i>she\'s worked</i>).',
  check(raw,Q){
    const a=raw.toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g,' ').trim().replace(/[.!]+$/,'');
    if(!a) return null;
    return enAccepts(Q.v,Q.t,Q.p,Q.pron).includes(a) ? 'ok' : 'no';
  },
};
