/* ---------- Course: learn English (interface in Mexican Spanish) ---------- */
/* Helpers tc(), k(), kb() come from app.js and are only called at render time. */

const EN_PERSONS = ['I','you','he / she / it','we','they'];
const EN_PQ = [['I'],['you'],['he','she'],['we'],['they']];

const EN_TENSES = [
  {id:'ps',     name:'Present simple',             sub:'Presente simple',           short:'pres. simple',  gloss:'I work · trabajo',                             color:'pres'},
  {id:'pc',     name:'Present continuous',         sub:'Presente continuo',         short:'pres. cont.',   gloss:'I am working · estoy trabajando',              color:'subj'},
  {id:'past',   name:'Past simple',                sub:'Pasado simple',             short:'past simple',   gloss:'I worked · trabajé / trabajaba',               color:'indef'},
  {id:'pastc',  name:'Past continuous',            sub:'Pasado continuo',           short:'past cont.',    gloss:'I was working · estaba trabajando',            color:'imperf'},
  {id:'usedto', name:'Used to',                    sub:'Hábitos del pasado',        short:'used to',       gloss:'I used to work · trabajaba / solía trabajar',  color:'subj2'},
  {id:'pp',     name:'Present perfect',            sub:'Presente perfecto',         short:'pres. perfect', gloss:'I have worked · he trabajado',                 color:'perf'},
  {id:'ppc',    name:'Present perfect continuous', sub:'Presente perfecto continuo',short:'perf. cont.',   gloss:'I have been working · llevo … trabajando',     color:'imp'},
  {id:'pastp',  name:'Past perfect',               sub:'Pasado perfecto',           short:'past perfect',  gloss:'I had worked · había trabajado',               color:'pastp'},
  {id:'will',   name:'Future (will)',              sub:'Futuro con will',           short:'will',          gloss:'I will work · trabajaré',                      color:'fut'},
  {id:'goingto',name:'Future (going to)',          sub:'Futuro con going to',       short:'going to',      gloss:'I\'m going to work · voy a trabajar',          color:'near'},
  {id:'would',  name:'Conditional (would)',        sub:'Condicional',               short:'would',         gloss:'I would work · trabajaría',                    color:'cond'},
];

/* past/pp = irregular forms; s = irregular he/she form; dbl = double the last consonant (stop → stopping);
   stative = verb of state, not normally used in continuous tenses; obj = a short complement for example sentences */
const EN_VERBS = [
  {inf:'be', mean:'ser / estar', top:1, stative:1, obj:'at home'},
  {inf:'have', mean:'tener / haber', top:1, s:'has', past:'had', pp:'had', obj:'a car'},
  {inf:'do', mean:'hacer', top:1, past:'did', pp:'done', obj:'the dishes'},
  {inf:'go', mean:'ir', top:1, past:'went', pp:'gone', obj:'home'},
  {inf:'get', mean:'conseguir, obtener, llegar', top:1, past:'got', pp:'gotten', ppAlt:'got', dbl:1, obj:'up early'},
  {inf:'make', mean:'hacer, fabricar', top:1, past:'made', pp:'made', obj:'dinner'},
  {inf:'say', mean:'decir', top:1, past:'said', pp:'said', obj:'yes'},
  {inf:'see', mean:'ver', top:1, past:'saw', pp:'seen', obj:'the ocean'},
  {inf:'know', mean:'saber, conocer', top:1, past:'knew', pp:'known', stative:1, obj:'the answer'},
  {inf:'take', mean:'tomar, llevar', top:1, past:'took', pp:'taken', obj:'the bus'},
  {inf:'come', mean:'venir', top:1, past:'came', pp:'come', obj:'here'},
  {inf:'think', mean:'pensar, creer', top:1, past:'thought', pp:'thought', obj:'about it'},
  {inf:'eat', mean:'comer', top:1, past:'ate', pp:'eaten', obj:'tacos'},
  {inf:'give', mean:'dar', past:'gave', pp:'given', obj:'advice'},
  {inf:'find', mean:'encontrar', past:'found', pp:'found', obj:'the keys'},
  {inf:'tell', mean:'decir, contar', past:'told', pp:'told', obj:'the truth'},
  {inf:'leave', mean:'irse, salir, dejar', past:'left', pp:'left', obj:'early'},
  {inf:'feel', mean:'sentir', past:'felt', pp:'felt', obj:'tired'},
  {inf:'bring', mean:'traer', past:'brought', pp:'brought', obj:'food'},
  {inf:'begin', mean:'empezar', past:'began', pp:'begun', dbl:1, obj:'at nine'},
  {inf:'keep', mean:'guardar, mantener', past:'kept', pp:'kept', obj:'the receipt'},
  {inf:'write', mean:'escribir', past:'wrote', pp:'written', obj:'emails'},
  {inf:'run', mean:'correr', past:'ran', pp:'run', dbl:1, obj:'every morning'},
  {inf:'read', mean:'leer', past:'read', pp:'read', obj:'the news'},
  {inf:'speak', mean:'hablar', past:'spoke', pp:'spoken', obj:'English'},
  {inf:'drink', mean:'beber, tomar', past:'drank', pp:'drunk', obj:'coffee'},
  {inf:'buy', mean:'comprar', past:'bought', pp:'bought', obj:'bread'},
  {inf:'pay', mean:'pagar', past:'paid', pp:'paid', obj:'the bill'},
  {inf:'meet', mean:'conocer a alguien, reunirse', past:'met', pp:'met', obj:'new people'},
  {inf:'sleep', mean:'dormir', past:'slept', pp:'slept', obj:'well'},
  {inf:'sit', mean:'sentarse', past:'sat', pp:'sat', dbl:1, obj:'here'},
  {inf:'lose', mean:'perder', past:'lost', pp:'lost', obj:'the game'},
  {inf:'understand', mean:'entender', past:'understood', pp:'understood', stative:1, obj:'the question'},
  {inf:'put', mean:'poner', past:'put', pp:'put', dbl:1, obj:'it away'},
  {inf:'choose', mean:'elegir', past:'chose', pp:'chosen', obj:'the red one'},
  {inf:'forget', mean:'olvidar', past:'forgot', pp:'forgotten', dbl:1, obj:'names'},
  {inf:'win', mean:'ganar', past:'won', pp:'won', dbl:1, obj:'the game'},
  {inf:'teach', mean:'enseñar', past:'taught', pp:'taught', obj:'math'},
  {inf:'swim', mean:'nadar', past:'swam', pp:'swum', dbl:1, obj:'in the sea'},
  {inf:'drive', mean:'manejar', past:'drove', pp:'driven', obj:'to work'},
  {inf:'fly', mean:'volar', past:'flew', pp:'flown', obj:'to Cancún'},
  {inf:'send', mean:'enviar, mandar', past:'sent', pp:'sent', obj:'messages'},
  {inf:'spend', mean:'gastar, pasar (tiempo)', past:'spent', pp:'spent', obj:'money'},
  {inf:'work', mean:'trabajar', top:1, obj:'from home'},
  {inf:'live', mean:'vivir', top:1, obj:'in Puebla'},
  {inf:'want', mean:'querer', stative:1, obj:'a dog'},
  {inf:'like', mean:'gustar', stative:1, obj:'jazz'},
  {inf:'need', mean:'necesitar', stative:1, obj:'help'},
  {inf:'play', mean:'jugar, tocar (música)', obj:'soccer'},
  {inf:'study', mean:'estudiar', obj:'English'},
  {inf:'try', mean:'intentar, probar', obj:'hard'},
  {inf:'stop', mean:'parar, dejar de', dbl:1, obj:'here'},
  {inf:'watch', mean:'ver (la tele), mirar', obj:'TV'},
  {inf:'use', mean:'usar', obj:'the app'},
  {inf:'help', mean:'ayudar', obj:'my mom'},
  {inf:'ask', mean:'preguntar, pedir', obj:'questions'},
  {inf:'call', mean:'llamar', obj:'my sister'},
  {inf:'listen', mean:'escuchar', obj:'to music'},
  {inf:'travel', mean:'viajar', obj:'a lot'},
  {inf:'plan', mean:'planear', dbl:1, obj:'trips'},
  {inf:'cook', mean:'cocinar', obj:'dinner'},
  {inf:'arrive', mean:'llegar', obj:'late'},
  {inf:'finish', mean:'terminar', obj:'work'},
  {inf:'clean', mean:'limpiar', obj:'the house'},
];
const EN_VBY = Object.fromEntries(EN_VERBS.map(v=>[v.inf,v]));

/* ---------- English engine ---------- */
const BE_PRES=['am','are','is','are','are'], BE_PAST=['was','were','was','were','were'];
const EN_CONT=['pc','pastc','ppc'];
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
const segText=s=>s.map(x=>x[0]).join('');
function enSegs(v,t,p){
  const aux=w=>[w+' ',1];
  switch(t){
    case 'ps':
      if(v.inf==='be') return [[BE_PRES[p],0]];
      if(p!==2) return [[v.inf,0]];
      return v.s ? [[v.s,0]] : enS(v.inf);
    case 'pc':     return [aux(BE_PRES[p]),...enIng(v)];
    case 'past':
      if(v.inf==='be') return [[BE_PAST[p],0]];
      return v.past ? [[v.past,0]] : enEd(v);
    case 'pastc':  return [aux(BE_PAST[p]),...enIng(v)];
    case 'usedto': return [aux('used to'),[v.inf,0]];
    case 'pp':     return [aux(p===2?'has':'have'),...enPart(v)];
    case 'ppc':    return [aux((p===2?'has':'have')+' been'),...enIng(v)];
    case 'pastp':  return [aux('had'),...enPart(v)];
    case 'will':   return [aux('will'),[v.inf,0]];
    case 'goingto':return [aux(BE_PRES[p]+' going to'),[v.inf,0]];
    case 'would':  return [aux('would'),[v.inf,0]];
  }
}
function enForm(v,t,p){ return segText(enSegs(v,t,p)); }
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
function enNormIn(raw){
  return raw.toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g,' ').trim().replace(/[.!?]+$/,'').trim()
    // accept contractions typed without the apostrophe (common on phones): doesnt → doesn't, im → i'm
    .replace(/\b(do|does|did|is|are|was|were|have|has|had|would|could|should)nt\b/g,"$1n't")
    .replace(/\bwont\b/g,"won't").replace(/\bim\b/g,"i'm").replace(/\bive\b/g,"i've")
    .replace(/\b(you|they)re\b/g,"$1're").replace(/\b(you|we|they)ve\b/g,"$1've");   // not "were": it's a real word
}
function enCap(s){ s=s.replace(/\bi\b/g,'I'); return s.charAt(0).toUpperCase()+s.slice(1); }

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
  usedto:{
    when:['Hábitos del pasado que ya no existen: <i>I used to play soccer.</i> (Jugaba futbol.)','Situaciones del pasado que cambiaron: <i>She used to live in Puebla.</i> (Antes vivía en Puebla.)'],
    signals:['when I was a kid','before','in the past','not … anymore'],
    how:'<b>used to</b> + verbo base. Es igual para todas las personas.',
    watch:['Es la mejor traducción del copretérito de hábito: <i>de niña comía mucho</i> = <i>I used to eat a lot</i>.','En negativo y en pregunta va con <b>did</b>, y se escribe <b>use</b> sin d: <i>I didn\'t use to…</i>, <i>Did you use to…?</i>','No lo confundas con <i>be used to</i> (estar acostumbrado): <i>I\'m used to the cold.</i>'],
    ex:[['I used to hate vegetables.','Antes odiaba las verduras.'],['We used to go to the beach every summer.','Íbamos a la playa cada verano.']]
  },
  pp:{
    when:['Experiencias de vida, sin decir cuándo: <i>Have you ever been to New York?</i>','Algo que empezó en el pasado y sigue (con for / since): <i>I have lived here for five years.</i> (= Vivo aquí desde hace cinco años.)','Un resultado que importa ahora: <i>I\'ve lost my keys.</i>'],
    signals:['ever','never','already','yet','just','for','since','so far'],
    how:'<b>have / has</b> + <b>participio</b> (worked, gone, seen…). <b>has</b> solo con he / she / it.',
    watch:['¡Trampa clásica! Si dices <b>cuándo</b> (yesterday, in 2019, last week), va en past simple: <i>I saw it yesterday</i>, no <i>I have seen it yesterday</i>.','<b>for</b> = durante un periodo (for two years); <b>since</b> = desde un punto (since 2020).','"Vivo aquí desde 2020" en inglés no va en presente: <i>I have lived here since 2020.</i>','Participios irregulares: been, gone, done, seen, eaten, written, taken, given…'],
    ex:[['I\'ve never eaten sushi.','Nunca he comido sushi.'],['She has worked here since 2021.','Trabaja aquí desde 2021.']]
  },
  ppc:{
    when:['Una actividad que empezó en el pasado y sigue ahora (con for / since): <i>I have been studying English for two years.</i> (= Llevo dos años estudiando inglés.)','Una actividad reciente que explica algo de ahora: <i>I\'m tired because I\'ve been running.</i>'],
    signals:['for','since','all day','lately','recently','How long…?'],
    how:'<b>have / has been</b> + verbo con <b>-ing</b>. <b>has</b> solo con he / she / it.',
    watch:['Es la forma natural de decir "llevo … -ando": <i>Llevo una hora esperando</i> = <i>I\'ve been waiting for an hour.</i>','"Estudio inglés desde 2022" no va en presente: <i>I have been studying English since 2022.</i>','Con verbos de estado se usa el present perfect normal: <i>I\'ve known her for years</i>, no <i>I\'ve been knowing her</i>.'],
    ex:[['How long have you been living here?','¿Cuánto tiempo llevas viviendo aquí?'],['It has been raining all day.','Ha estado lloviendo todo el día.']]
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
  goingto:{
    when:['Planes e intenciones ya decididos: <i>I\'m going to visit my mom on Sunday.</i>','Predicciones cuando ves las pruebas: <i>Look at those clouds! It\'s going to rain.</i>'],
    signals:['tonight','this weekend','next week','Look!','soon'],
    how:'<b>am / is / are</b> + <b>going to</b> + verbo base.',
    watch:['Es exactamente como "voy a + infinitivo" en español, así que es fácil.','No olvides am / is / are: <i>I\'m going to work</i>, no <i>I going to work</i>.','Al hablar se oye <i>gonna</i>: <i>I\'m gonna call you</i>. Está bien al platicar, pero no lo escribas en un examen.'],
    ex:[['We\'re going to buy a new car.','Vamos a comprar un carro nuevo.'],['Be careful, you\'re going to fall!','¡Cuidado, te vas a caer!']]
  },
  would:{
    when:['Situaciones hipotéticas: <i>With more money, I would travel more.</i>','Peticiones amables: <i>Would you help me? I\'d like a coffee.</i>','Consejos: <i>If I were you, I would call her.</i>'],
    signals:['If I were you','I\'d like','in a perfect world','if + past simple'],
    how:'<b>would</b> + verbo base. Es igual para todas las personas.',
    watch:['En la parte del "if" no va would: <i>If I had time, I would go</i> (no <i>if I would have time</i>).','<i>I\'d like</i> es la forma educada de pedir algo; suena mucho mejor que <i>I want</i>.'],
    ex:[['I would buy a house by the beach.','Me compraría una casa en la playa.'],['Would you like some tea?','¿Te gustaría un té?']]
  },
};

/* Hand-written sentences for "En contexto" and the test: [tense, verb, person, sentence, translation, why, alsoCorrectTenses] */
const EN_BANK = [
  ['ps','work',2,'My sister ___ in a hospital.','Mi hermana trabaja en un hospital.','Un hecho general → present simple (con she: -s)'],
  ['ps','go',4,'They ___ to the gym every morning.','Van al gimnasio todas las mañanas.','every morning → rutina → present simple'],
  ['ps','like',0,'I ___ spicy food a lot.','Me gusta mucho la comida picante.','like es verbo de estado → present simple'],
  ['ps','have',2,'He ___ breakfast at seven every day.','Desayuna a las siete todos los días.','every day → rutina → present simple (con he: has)'],
  ['ps','watch',3,'We usually ___ TV after dinner.','Normalmente vemos la tele después de cenar.','usually → hábito → present simple'],
  ['pc','cook',2,'Don\'t call now, she ___ dinner.','No llames ahorita, está haciendo la cena.','Está pasando en este momento → present continuous'],
  ['pc','study',0,'I can\'t go out tonight, I ___ for an exam.','No puedo salir hoy en la noche, estoy estudiando para un examen.','Algo en progreso ahora → present continuous'],
  ['pc','play',4,'Look! The kids ___ in the garden.','¡Mira! Los niños están jugando en el jardín.','Look! → está pasando ahora → present continuous'],
  ['pc','live',3,'This month we ___ with my parents.','Este mes estamos viviendo con mis papás.','Una situación temporal → present continuous'],
  ['past','go',3,'Last summer we ___ to Oaxaca.','El verano pasado fuimos a Oaxaca.','last summer → algo terminado → past simple'],
  ['past','buy',2,'Yesterday she ___ a new phone.','Ayer se compró un celular nuevo.','yesterday → past simple (irregular: bought)'],
  ['past','see',0,'I ___ that movie two weeks ago.','Vi esa película hace dos semanas.','ago → un momento terminado → past simple'],
  ['past','study',4,'They ___ in Guadalajara in 2019.','Estudiaron en Guadalajara en 2019.','in 2019 → past simple'],
  ['pastc','sleep',0,'I ___ when you called me.','Estaba dormida cuando me llamaste.','La acción de fondo que fue interrumpida → past continuous'],
  ['pastc','drive',2,'He ___ to work when the accident happened.','Iba manejando al trabajo cuando pasó el accidente.','En progreso cuando pasó otra cosa → past continuous'],
  ['pastc','watch',4,'At ten o\'clock last night, they ___ a movie.','Anoche a las diez estaban viendo una película.','En progreso en un momento del pasado → past continuous'],
  ['pastc','cook',3,'While we ___, the lights went out.','Mientras cocinábamos, se fue la luz.','while + acción en progreso → past continuous'],
  ['usedto','play',0,'When I was a kid, I ___ soccer every weekend.','De niña jugaba futbol todos los fines de semana.','Un hábito del pasado que ya no existe → used to',['past']],
  ['usedto','live',4,'My grandparents ___ in a small town.','Mis abuelos vivían en un pueblito.','Una situación pasada que cambió → used to',['past']],
  ['usedto','drink',2,'He ___ a lot of coffee, but now he drinks tea.','Antes tomaba mucho café, pero ahora toma té.','Antes sí, ahora ya no → used to'],
  ['usedto','be',2,'This street ___ very quiet.','Esta calle antes era muy tranquila.','Antes era así, ahora no → used to',['past']],
  ['pp','be',0,'I ___ to New York twice.','He ido a Nueva York dos veces.','Una experiencia sin decir cuándo → present perfect'],
  ['pp','lose',2,'She ___ her keys, so she can\'t get in.','Perdió sus llaves y no puede entrar.','Un resultado que importa ahora → present perfect'],
  ['pp','know',3,'We ___ each other since 2015.','Nos conocemos desde 2015.','since → del pasado hasta hoy → present perfect'],
  ['pp','write',2,'So far this year, he ___ three books.','En lo que va del año ha escrito tres libros.','so far this year → periodo que sigue abierto → present perfect'],
  ['ppc','study',0,'I ___ English for two years.','Llevo dos años estudiando inglés.','for + algo que sigue → present perfect continuous',['pp']],
  ['ppc','work',2,'She ___ here since January.','Trabaja aquí desde enero.','since + una actividad que sigue → present perfect continuous',['pp']],
  ['ppc','run',0,'I\'m tired because I ___.','Estoy cansada porque estuve corriendo.','Una actividad reciente que explica el ahora → present perfect continuous'],
  ['ppc','cook',4,'They ___ all morning.','Llevan toda la mañana cocinando.','all morning (y siguen) → present perfect continuous'],
  ['pastp','leave',4,'When we got to the party, everyone ___.','Cuando llegamos a la fiesta, ya todos se habían ido.','Pasó antes de que llegáramos → past perfect'],
  ['pastp','eat',2,'She wasn\'t hungry because she ___ already.','No tenía hambre porque ya había comido.','La causa, antes de otro momento del pasado → past perfect'],
  ['pastp','forget',0,'I ___ my passport, so I missed the flight.','Había olvidado el pasaporte, así que perdí el vuelo.','Pasó antes de perder el vuelo → past perfect'],
  ['pastp','begin',2,'By the time I called, the movie ___.','Para cuando llamé, la película ya había empezado.','by the time → past perfect'],
  ['will','help',0,'Don\'t worry, I ___ you.','No te preocupes, yo te ayudo.','Un ofrecimiento → will'],
  ['will','call',0,'I ___ you tonight, I promise.','Te llamo en la noche, te lo prometo.','Una promesa → will'],
  ['will','be',2,'I think it ___ cold tomorrow.','Creo que mañana va a hacer frío.','I think → una predicción → will'],
  ['will','win',4,'I\'m sure they ___ the game.','Estoy segura de que van a ganar el partido.','Una predicción → will',['goingto']],
  ['goingto','buy',3,'We ___ a new car next month. We already chose it.','Vamos a comprar un carro nuevo el próximo mes. Ya lo escogimos.','Un plan ya decidido → going to'],
  ['goingto','travel',2,'She ___ to Spain this summer. She has the tickets.','Va a viajar a España este verano. Ya tiene los boletos.','Un plan decidido (ya tiene boletos) → going to'],
  ['goingto','cook',0,'Tonight I ___ enchiladas.','Hoy en la noche voy a hacer enchiladas.','Un plan para hoy → going to',['will']],
  ['goingto','study',4,'They ___ medicine after high school.','Van a estudiar medicina después de la prepa.','Una intención → going to'],
  ['would','buy',0,'With more money, I ___ a house by the beach.','Con más dinero, me compraría una casa en la playa.','Algo hipotético → would'],
  ['would','like',0,'I ___ a coffee, please.','Quisiera un café, por favor.','Pedir algo con amabilidad → would like'],
  ['would','call',0,'If I were you, I ___ her.','Yo que tú, la llamaría.','Un consejo (If I were you) → would'],
  ['would','live',3,'In a perfect world, we ___ near the sea.','En un mundo perfecto, viviríamos cerca del mar.','Algo imaginado → would'],
];

/* Stories: {verb:person:tense|alsoCorrect|…} marks a blank. */
const EN_STORIES = [
  {title:'Mi primer trabajo', sub:'past simple, past continuous y used to',
   text:'When I {be:0:past} nineteen, I {get:0:past} my first job in a small café. Every morning I {make:0:usedto|past} coffee for the regular customers. One day, while I {clean:0:pastc} the tables, a famous singer {come:2:past} in. I {feel:0:past} so nervous that I {forget:0:past} his order twice! He {be:2:past} very nice about it and {leave:2:past} a big tip.',
   tr:'Cuando tenía diecinueve años, conseguí mi primer trabajo en una cafetería pequeña. Todas las mañanas preparaba café para los clientes de siempre. Un día, mientras limpiaba las mesas, entró un cantante famoso. ¡Me puse tan nerviosa que se me olvidó su pedido dos veces! Fue muy amable y dejó una buena propina.'},
  {title:'Una llamada con mi mamá', sub:'presente, present perfect y present perfect continuous',
   text:'Hi Mom! Yes, everything is fine. Right now I {sit:0:pc} in the park near my apartment. I {study:0:ppc|pp} English for six months now, and I think I {understand:0:ps} a lot more. My roommate {speak:2:ps} only English with me, which {help:2:ps} a lot. This week we {go:3:pp|past} to two concerts already! I {call:0:will|goingto} you again on Sunday.',
   tr:'¡Hola, mamá! Sí, todo bien. Ahorita estoy sentada en el parque cerca de mi departamento. Ya llevo seis meses estudiando inglés y creo que entiendo mucho más. Mi roomie solo me habla en inglés, y eso me ayuda mucho. ¡Esta semana ya fuimos a dos conciertos! Te vuelvo a llamar el domingo.'},
  {title:'Si me ganara la lotería', sub:'will, would, going to y past simple',
   text:'Last week my brother {buy:2:past} a lottery ticket. He says that if he wins, he {buy:2:will|goingto} a house for our parents. And me? If I won, I {travel:0:would} around the world. Yesterday we {find:3:past} out the results. Unfortunately, someone in another city {win:2:past|pastp} the prize. My brother {be:2:past} sad, but now he {say:2:ps} he {buy:2:goingto|will} another ticket next week.',
   tr:'La semana pasada mi hermano compró un boleto de lotería. Dice que si gana, les va a comprar una casa a nuestros papás. ¿Y yo? Si me ganara la lotería, viajaría por todo el mundo. Ayer nos enteramos de los resultados. Por desgracia, alguien de otra ciudad se ganó el premio. Mi hermano se puso triste, pero ahora dice que la próxima semana va a comprar otro boleto.'},
];

function enTimeline(){
  return `<svg viewBox="0 0 760 235" role="img" aria-label="Línea del tiempo de los tiempos verbales en inglés">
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
  <g data-go="usedto" style="${tc('usedto')}">
    <rect x="121" y="108" width="8" height="8" style="fill:var(--tc)"/><rect x="146" y="108" width="8" height="8" style="fill:var(--tc)"/>
    <rect x="171" y="108" width="8" height="8" style="fill:var(--tc)"/><rect x="196" y="108" width="8" height="8" style="fill:var(--tc)"/>
    <text x="110" y="206" text-anchor="middle" class="nm" style="fill:var(--tc)">used to</text>
    <text x="110" y="222" text-anchor="middle" class="fm">used to work · old habit</text>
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
  <g data-go="goingto" style="${tc('goingto')}">
    <circle cx="575" cy="112" r="7" style="fill:var(--tc)"/>
    <text x="660" y="206" text-anchor="middle" class="nm" style="fill:var(--tc)">going to</text>
    <text x="660" y="222" text-anchor="middle" class="fm">is going to work · plan</text>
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
    translation:'Trabajo en un banco, pero esta semana estoy trabajando desde casa. Ahorita mi hermana está cocinando y los niños están viendo la tele. Ven la tele todas las tardes.',
    sides:[
      {t:'ps',title:'Present simple · siempre',items:['Rutinas: <i>every day, usually, always</i>','Hechos y horarios','Verbos de estado: <i>know, like, want, need</i>']},
      {t:'pc',title:'Present continuous · ahora',items:['Lo que pasa en este momento: <i>now, right now, Look!</i>','Algo temporal: <i>this week, these days</i>','Planes acordados: <i>I\'m seeing her tomorrow</i>']},
    ],
    test:'Prueba rápida: ¿en español podrías decir "estoy …ando / …iendo"? Entonces casi siempre es present continuous.',
    drill:'ps,pc', mode:'context', btn:'Practicar cómo elegir entre los dos',
  };
}
function enCompareDoDid(){
  return {
    label:'Lo más importante',
    title:'Preguntas y negativos: do, does, did',
    intro:`En español solo agregas "no" o cambias la entonación. En inglés hace falta un <b>auxiliar</b>. Si el tiempo ya tiene uno (am, is, are, was, have, will, would…), se usa ese. Si no tiene (${kb('ps','present simple')} y ${kb('past','past simple')}), se agrega <b>do / does / did</b> y el verbo regresa a su forma base.`,
    story:`She ${k('ps','works')} here. → She ${k('ps',"doesn't work")} here. → ${k('ps','Does')} she ${k('ps','work')} here?<br>They ${k('past','went')} home. → They ${k('past',"didn't go")} home. → ${k('past','Did')} they ${k('past','go')} home?<br>He ${k('pc','is working')}. → He ${k('pc',"isn't working")}. → ${k('pc','Is')} he working?`,
    translation:'Trabaja aquí → No trabaja aquí → ¿Trabaja aquí? · Se fueron a su casa → No se fueron a su casa → ¿Se fueron a su casa? · Está trabajando → No está trabajando → ¿Está trabajando?',
    sides:[
      {t:'ps',title:'Sin auxiliar: agrega do / does / did',items:['Present simple: <b>do / does</b> + verbo base: <i>Do you like it? She doesn\'t like it.</i>','Past simple: <b>did</b> + verbo base: <i>Did you see it? I didn\'t see it.</i>','La -s y el pasado se van al auxiliar: <i>does she work</i> (no <i>does she works</i>), <i>did you go</i> (no <i>did you went</i>)']},
      {t:'pp',title:'Con auxiliar: úsalo',items:['Negativo: auxiliar + <b>not</b>: <i>isn\'t, wasn\'t, haven\'t, won\'t, wouldn\'t</i>','Pregunta: el auxiliar va antes del sujeto: <i>Are you coming? Have you eaten? Will she call?</i>','<b>be</b> nunca usa do: <i>Are you tired?</i>, no <i>Do you be tired?</i>']},
    ],
    test:'Practica esto en el modo <b>Preguntas y negativos</b>.',
    drill:'ps,past', mode:'qn', btn:'Practicar preguntas y negativos',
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
    drill:'past,pp', mode:'context', btn:'Practicar cómo elegir entre los dos',
  };
}

function enIngNote(v){
  const b=v.inf, ing=segText(enIng(v));
  if(b==='be') return '';
  if(b.endsWith('ie')) return `ie → y antes de -ing: ${b} → <b>${ing}</b>.`;
  if(b.endsWith('e') && !/(ee|ye|oe)$/.test(b)) return `Se quita la e final: ${b} → <b>${ing}</b>.`;
  if(v.dbl) return `Se duplica la última consonante: ${b} → <b>${ing}</b>.`;
  return '';
}
function enEdNote(v){
  const b=v.inf, ed=segText(enEd(v));
  if(b.endsWith('e')) return `Termina en e, así que solo se agrega -d: <b>${ed}</b>.`;
  if(/[^aeiou]y$/.test(b)) return `Consonante + y: y → i + ed: <b>${ed}</b>.`;
  if(v.dbl) return `Se duplica la última consonante: <b>${ed}</b>.`;
  return '';
}
function enNotes(v,t,p){
  const n=[], f=enForm(v,t,p), pp=segText(enPart(v));
  const ppNote=()=>{ if(v.pp||v.inf==='be') n.push(`Participio irregular: ${v.inf} → <b>${pp}</b>.`); else { const x=enEdNote(v); if(x) n.push(x);} if(v.ppAlt) n.push('En inglés británico también se dice <b>got</b>.'); };
  const stative=()=>{ if(v.stative) n.push('Ojo: es un verbo de estado y casi nunca se usa en continuo.'); };
  const ing=()=>{ const x=enIngNote(v); if(x) n.push(x); };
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
      n.push(`<b>${BE_PRES[p]}</b> + verbo con -ing.`); ing(); stative();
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
      n.push(`<b>${BE_PAST[p]}</b> + verbo con -ing (was con I / he / she / it; were con you / we / they).`); ing(); stative();
      break;
    case 'usedto':
      n.push(`<b>used to</b> + verbo base (<b>${v.inf}</b>), igual para todas las personas.`);
      break;
    case 'pp':
      n.push(`<b>${p===2?'has':'have'}</b> + participio <b>${pp}</b>.${p===2?' Con he / she / it se usa has.':''}`);
      ppNote();
      break;
    case 'ppc':
      n.push(`<b>${p===2?'has':'have'} been</b> + verbo con -ing.${p===2?' Con he / she / it se usa has.':''}`); ing(); stative();
      break;
    case 'pastp':
      n.push(`<b>had</b> + participio <b>${pp}</b>. had es igual para todas las personas.`);
      ppNote();
      break;
    case 'will': n.push('<b>will</b> + verbo base, igual para todas las personas. Sin -s y sin "to".'); break;
    case 'goingto': n.push(`<b>${BE_PRES[p]}</b> + going to + verbo base (<b>${v.inf}</b>).`); break;
    case 'would': n.push('<b>would</b> + verbo base, igual para todas las personas.'); break;
  }
  return n;
}

/* ---------- wrong-answer explanations (in Spanish) ---------- */
function enDiagInputs(raw){
  const a=enNormIn(raw), out=[a];
  const m=a.match(/^(i|you|he|she|it|we|they)('m|'re|'s|'ve|'ll|'d)?\s+(.*)$/);
  if(m){
    if(!m[2]) out.push(m[3]);
    else { const map={"'m":['am'],"'re":['are'],"'s":['is','has'],"'ve":['have'],"'ll":['will'],"'d":['would','had']}; for(const x of map[m[2]]) out.push(x+' '+m[3]); }
  }
  return out;
}
function enDiag(cands,Q){
  const {v,t,p}=Q, has=f=>cands.includes(f.toLowerCase());
  const base=v.inf, sForm=segText(enS(base)), regEd=segText(enEd(v));
  if(t==='ps' && v.inf!=='be'){
    if(v.s){ if(p===2 && has(base)) return 'Con he / she / it, have cambia a <b>has</b>.'; }
    else{
      if(p===2 && has(base)) return `Con he / she / it falta la <b>-s</b>: <b>${sForm}</b>.`;
      if(p!==2 && has(sForm)) return `La -s solo va con he / she / it. Con <b>${EN_PERSONS[p]}</b> se usa <b>${base}</b>.`;
    }
  }
  if((t==='pp'||t==='pastp') && v.past && v.pp && v.past!==v.pp){
    const aux=t==='pastp'?'had':(p===2?'has':'have');
    if(has(aux+' '+v.past)) return `Después de have / has / had va el participio (<b>${v.pp}</b>), no el pasado (<b>${v.past}</b>).`;
  }
  if(EN_CONT.includes(t)){
    const segs=enSegs(v,t,p), aux=segs[0][0].trim(), ing=segText(segs.slice(1));
    if(has(ing)) return `Falta el auxiliar: <b>${aux}</b> ${ing}.`;
  }
  if(['will','would','goingto','usedto'].includes(t)){
    const aux=enSegs(v,t,p)[0][0];
    const wrong=[sForm, regEd, v.past].filter(x=>x && x!==base);
    if(wrong.some(w=>has(aux+w))) return `Después de <b>${aux.trim()}</b> va el verbo base, sin -s ni pasado: <b>${base}</b>.`;
  }
  if(t==='past' && !v.past && v.inf!=='be' && has(base)) return `Falta el pasado: agrega <b>-ed</b> (${regEd}).`;
  return '';
}

/* ---------- questions & negatives ---------- */
const EN_NT={is:"isn't",are:"aren't",was:"wasn't",were:"weren't",have:"haven't",has:"hasn't",had:"hadn't",will:"won't",would:"wouldn't"};
const EN_DOSUP=t=>t==='ps'||t==='past';
function enQN(v,t,p,pron,kind){
  const obj=v.obj?' '+v.obj:'', f=enForm(v,t,p), pr=pron.toLowerCase(), inf=v.inf;
  const affirm=enCap(`${pr} ${f}${obj}`)+'.';
  let neg, q, best;
  if(EN_DOSUP(t) && inf!=='be'){
    const aux=t==='past'?'did':(p===2?'does':'do');
    neg=[`${pr} ${aux} not ${inf}${obj}`,`${pr} ${aux}n't ${inf}${obj}`]; best=neg[1];
    q=[`${aux} ${pr} ${inf}${obj}`];
  } else if(t==='usedto'){
    neg=[`${pr} did not use to ${inf}${obj}`,`${pr} didn't use to ${inf}${obj}`]; best=neg[1];
    q=[`did ${pr} use to ${inf}${obj}`];
  } else {
    const [aux,...rest]=f.split(' '), r=rest.length?' '+rest.join(' '):'';
    neg=[`${pr} ${aux} not${r}${obj}`]; best=neg[0];
    if(EN_NT[aux]){ const s=`${pr} ${EN_NT[aux]}${r}${obj}`; neg.push(s); best=s; }
    if(EN_CONTR[aux]){ const s=`${pr}${EN_CONTR[aux]} not${r}${obj}`; neg.push(s); if(aux==='am') best=s; }
    q=[`${aux} ${pr}${r}${obj}`];
  }
  const list=kind==='neg'?neg:q, main=kind==='neg'?best:q[0], end=kind==='neg'?'.':'?';
  const show=enCap(main)+end+(main!==list[0]?` (${enCap(list[0])}${end})`:'');
  return {kind, affirm, answers:list.map(s=>s.toLowerCase()), show};
}
function enQNDiag(raw,Q){
  const a=enNormIn(raw); if(!a) return '';
  const {v,t,p}=Q, words=a.split(' ');
  const DO=['do','does','did',"don't","doesn't","didn't"];
  const sForm=segText(enS(v.inf)), past=v.inf==='be'?'':enForm(v,'past',0);
  const di=words.findIndex(w=>DO.includes(w));
  if(di>=0){
    const bad=words.slice(di+1).find(w=>(w===sForm||w===past) && w!==v.inf);
    if(bad) return `Después de does / did el verbo va en forma base: <b>${v.inf}</b>, no <b>${bad}</b>.`;
  }
  if(Q.qn && Q.qn.kind!=='q' && words.includes('no')) return 'En inglés el negativo no se hace con "no" antes del verbo: se usa <b>not</b> con el auxiliar (<i>doesn\'t work, isn\'t working, won\'t go</i>).';
  const ownAux=!(EN_DOSUP(t)||t==='usedto') || v.inf==='be';
  if(ownAux && di>=0) return `Este tiempo ya tiene auxiliar (<b>${enForm(v,t,p).split(' ')[0]}</b>): no hace falta do.`;
  if(EN_DOSUP(t) && v.inf!=='be' && di<0) return 'El present simple y el past simple necesitan <b>do / does / did</b>.';
  return '';
}
function enQNNotes(Q){
  const {v,t,p}=Q;
  if(EN_DOSUP(t) && v.inf!=='be'){ const aux=t==='past'?'did':(p===2?'does':'do'); return [`Sin auxiliar → se agrega <b>${aux}</b> y el verbo vuelve a su forma base (<b>${v.inf}</b>).`]; }
  if(v.inf==='be' && EN_DOSUP(t)) return ['<b>be</b> nunca usa do: el negativo es be + not y en la pregunta be va antes del sujeto.'];
  if(t==='usedto') return ['used to → <b>did</b> + use to (sin d): <i>didn\'t use to</i>, <i>Did … use to…?</i>'];
  return [`Este tiempo ya tiene auxiliar (<b>${enForm(v,t,p).split(' ')[0]}</b>): negativo con not, y en la pregunta el auxiliar va antes del sujeto.`];
}

const enGroup=v=>(v.past||v.inf==='be')?'irr':'reg';

const COURSE_EN = {
  id:'en', ui:'es', htmlLang:'es', param:'english',
  docTitle:'Tiempos · Tiempos verbales en inglés',
  tagline:'Los tiempos verbales en inglés: qué significan, cómo se forman y mucha práctica.',
  tenses:EN_TENSES,
  verbs:EN_VERBS,
  mean:v=>v.mean,
  persons:EN_PERSONS,
  personLabel:(t,p)=>EN_PERSONS[p],
  pron:(t,p)=>EN_PQ[p][Math.floor(Math.random()*EN_PQ[p].length)],
  personsFor:()=>[0,1,2,3,4],
  allPersons:[0,1,2,3,4],
  segs:enSegs, form:enForm, irr:enIrr,
  regularForm:(v,t,p)=>enForm({inf:v.inf,dbl:v.dbl},t,p),
  groups:[['irr','Irregulares'],['reg','Regulares']],
  group:enGroup,
  sets:[['top','Los 15 esenciales'],['all','Los '+EN_VERBS.length+' verbos'],['irr','Verbos irregulares'],['reg','Verbos regulares']],
  inSet:(v,set)=>set==='all' || (set==='top'&&v.top) || enGroup(v)===set,
  skip:(v,t)=>!!v.stative && EN_CONT.includes(t),
  hasVos:false, accents:false,
  modes:['type','context','listen','recog','story','qn','test'],
  speech:{lang:'en', prefer:['en-US','en-GB'], rate:.95},
  defaults:{tenses:['ps','pc','past','pp'],set:'top',mode:'type'},
  defaultVerb:'go',
  demo:[[[['work',0],['s',1]],'ps'],[[['is ',1],['work',0],['ing',1]],'pc'],[[['work',0],['ed',1]],'past'],[[['was ',1],['work',0],['ing',1]],'pastc'],[[['used to ',1],['work',0]],'usedto'],[[['has ',1],['work',0],['ed',1]],'pp'],[[['has been ',1],['work',0],['ing',1]],'ppc'],[[['had ',1],['work',0],['ed',1]],'pastp'],[[['will ',1],['work',0]],'will'],[[['is going to ',1],['work',0]],'goingto'],[[['would ',1],['work',0]],'would']],
  learn:{
    title:'Once tiempos, un mapa',
    intro:'En inglés el verbo casi no cambia según la persona (solo la -s de he / she / it). Lo difícil es otra cosa: <b>elegir el tiempo correcto</b>, aprenderse los <b>verbos irregulares</b> y hacer <b>preguntas y negativos</b> con do / does / did. Empieza por ver dónde queda cada tiempo en la línea del tiempo. Haz clic en un nombre para ir a su explicación.',
    timeline:enTimeline,
    note:()=>`Los tiempos <b>continuous</b> (con -ing) son acciones en progreso. Los <b>perfect</b> (con have / had) miran hacia atrás desde un momento. El ${kb('ppc','present perfect continuous')} no está en la línea: es como el present perfect, pero para una actividad que sigue en curso ("llevo … -ando"). Con <b>you</b> el verbo es igual en singular y en plural.`,
    cards:EN_LEARN,
    compares:{pc:enComparePsPc, past:enCompareDoDid, pp:enComparePastPp},
    exampleVerbs:[['work','work · regular'],['study','study · regular'],['go','go · irregular']],
  },
  bank:EN_BANK,
  stories:EN_STORIES,
  notes:enNotes,
  legend:v=>`<span>Pasado · participio: <span class="f">${enForm(v,'past',0)}</span> · <span class="f">${segText(enPart(v))}</span></span>`,
  tableNote:(v,t)=> (v.stative && EN_CONT.includes(t)) ? '<p class="tnote">Verbo de estado: casi nunca se usa en continuo.</p>' : '',
  inputTip:'Puedes escribirlo completo (<i>has worked</i>) o con contracción (<i>she\'s worked</i>).',
  accepts:enAccepts,
  match(raw,list){
    const a=enNormIn(raw); if(!a) return null;
    return list.includes(a) ? 'ok' : 'no';
  },
  diagInputs:enDiagInputs,
  eqLoose:(a,b)=>a===b,
  diagExtra:enDiag,
  qn:enQN,
  qnMatch(raw,Q){
    const a=enNormIn(raw); if(!a) return null;
    return Q.qn.answers.includes(a) ? 'ok' : 'no';
  },
  qnDiag:enQNDiag,
  qnNotes:enQNNotes,
};
