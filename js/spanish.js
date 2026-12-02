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
  plus:{
    when:['Something that happened before another past event: <i>Cuando llegué, la película ya había empezado.</i>','Explaining an earlier cause in a story: <i>Estaba cansada porque no había dormido.</i>'],
    signals:['ya','antes','todavía no','nunca … antes','cuando llegué'],
    how:'<b>había, habías, había, habíamos, habíais, habían</b> + past participle. The participles are the same as in the pretérito perfecto.',
    watch:['Think "had + participle" in English: <i>había comido</i> = I had eaten.','The yo and él forms are the same (había). Add the subject if it\'s unclear.','Irregular participles stay irregular: había hecho, había dicho, había visto, había vuelto.'],
    ex:[['Nunca había visto el mar.','I had never seen the sea.'],['Cuando llamaste, ya habíamos salido.','When you called, we had already left.']]
  },
  irA:{
    when:['Plans and intentions: <i>Voy a estudiar esta noche.</i>','Something that is about to happen: <i>¡Cuidado, te vas a caer!</i>','In everyday speech it replaces the futuro most of the time, especially in Latin America.'],
    signals:['esta noche','mañana','el fin de semana','pronto','ahora mismo'],
    how:'Present of <b>ir</b> (voy, vas, va, vamos, vais, van) + <b>a</b> + <b>infinitive</b>. Only ir changes.',
    watch:['Don\'t forget the <b>a</b>: <i>voy a comer</i>, never <i>voy comer</i>.','Reflexive and object pronouns go before ir or on the end of the infinitive: <i>me voy a levantar</i> = <i>voy a levantarme</i>.','<i>Vamos a…</i> can also mean "Let\'s…": <i>¡Vamos a comer!</i>'],
    ex:[['Vamos a ver una película esta noche.','We\'re going to watch a film tonight.'],['¿Qué vas a hacer el sábado?','What are you going to do on Saturday?']]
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
  impsubj:{
    when:['After <b>si</b> in hypothetical sentences, together with the condicional: <i>Si tuviera dinero, viajaría.</i>','The past version of the subjuntivo: <i>Quería que vinieras.</i> (I wanted you to come.)','Unlikely wishes: <i>Ojalá fuera verano.</i>','Very polite requests: <i>Quisiera un café.</i>'],
    signals:['si…','quería que','me gustaría que','ojalá','como si'],
    how:'Take the <b>ellos</b> form of the indefinido, drop <b>-ron</b>, add <b>-ra, -ras, -ra, -ramos, -rais, -ran</b>. nosotros gets an accent: habl<b>á</b>ramos.',
    watch:['Every irregular indefinido carries over: tuvieron → tuviera, fueron → fuera, dijeron → dijera, pudieron → pudiera.','<i>si</i> + imperfecto de subjuntivo, then condicional: <i>Si pudiera, lo haría.</i> Never use the condicional right after si.','There is a second set of forms ending in -se (hablase, tuviese), common in Spain. They mean the same; this site practises the -ra forms.'],
    ex:[['Si tuviera más tiempo, aprendería a tocar la guitarra.','If I had more time, I would learn to play the guitar.'],['Mi madre quería que estudiara medicina.','My mother wanted me to study medicine.']]
  },
  imper:{
    when:['Telling someone to do something: <i>¡Ven aquí!</i>','Instructions and recipes: <i>Corta la cebolla y añade sal.</i>','Invitations and friendly advice: <i>Pasa, siéntate.</i>'],
    signals:['por favor','¡…!','recipes','directions'],
    how:'<b>tú</b>: the él form of the present (habla, come, vive). <b>usted, nosotros, ustedes</b>: the presente de subjuntivo (hable, hablemos, hablen). <b>vosotros</b>: the infinitive with -r → -d (hablad).',
    watch:['<b>Eight short tú forms</b>: di (decir), haz (hacer), ve (ir), pon (poner), sal (salir), sé (ser), ten (tener), ven (venir).','There is no yo form.','Pronouns are attached to the end, often with an extra accent: <i>dímelo, siéntate, levántate</i>.','<i>¡Vamos!</i> is used instead of <i>vayamos</i> for "let\'s go".'],
    ex:[['Abre la ventana, por favor.','Open the window, please.'],['Hagan los deberes antes de cenar.','Do your homework before dinner. (to several people)']]
  },
  imperNeg:{
    when:['Telling someone not to do something: <i>¡No toques eso!</i>','Warnings and reassurance: <i>No te preocupes.</i>'],
    signals:['no','nunca','¡no…!'],
    how:'<b>no</b> + the <b>presente de subjuntivo</b>, for every person: no hables, no hable, no hablemos, no habléis, no hablen.',
    watch:['The tú form changes completely: <i>habla</i> → <i>no hables</i>, <i>ven</i> → <i>no vengas</i>, <i>di</i> → <i>no digas</i>.','Pronouns move in front of the verb: <i>dímelo</i> → <i>no me lo digas</i>.'],
    ex:[['No hables tan alto.','Don\'t talk so loudly.'],['No se preocupe, señora.','Don\'t worry, madam. (usted)']]
  },
};

/* Hand-written sentences for "In context" and the test: [tense, verb, person, sentence, translation, why, alsoCorrectTenses] */
const ES_BANK = [
  ['pres','vivir',0,'Normalmente ___ en Madrid, pero este mes estoy en Lima.','I normally live in Madrid, but this month I\'m in Lima.','normalmente → a habit → presente'],
  ['pres','tener',2,'Mi hermana ___ dos gatos y un perro.','My sister has two cats and a dog.','A fact about now → presente'],
  ['pres','ir',3,'Todos los sábados ___ al mercado.','Every Saturday we go to the market.','todos los sábados → a routine → presente'],
  ['pres','levantarse',0,'Entre semana ___ a las siete.','On weekdays I get up at seven.','A routine → presente. Reflexive: me + verb.'],
  ['pres','hacer',1,'¿Qué ___ normalmente los fines de semana?','What do you usually do at weekends?','A general habit → presente'],
  ['perf','comer',3,'Hoy ___ paella en casa de mi abuela.','Today we\'ve had paella at my grandmother\'s.','hoy → a period that isn\'t over → pretérito perfecto',['indef']],
  ['perf','estar',1,'¿Alguna vez ___ en México?','Have you ever been to Mexico?','alguna vez → a life experience → pretérito perfecto'],
  ['perf','ver',0,'Nunca ___ una película tan mala.','I\'ve never seen such a bad film.','nunca (in your life so far) → pretérito perfecto'],
  ['perf','hacer',5,'Esta semana los niños no ___ los deberes.','This week the kids haven\'t done their homework.','esta semana → still going on → pretérito perfecto',['indef']],
  ['indef','ir',3,'El verano pasado ___ a la playa.','Last summer we went to the beach.','el verano pasado → a finished period → indefinido'],
  ['indef','tener',2,'Ayer Ana ___ un examen muy difícil.','Yesterday Ana had a very difficult exam.','ayer → a finished moment → indefinido'],
  ['indef','decir',5,'¿Qué te ___ tus padres cuando llegaste tarde?','What did your parents say when you got home late?','One finished event → indefinido'],
  ['indef','llegar',0,'Anoche ___ a casa a las tres.','Last night I got home at three.','anoche → a finished moment → indefinido'],
  ['indef','poner',2,'De repente, Juan se ___ muy nervioso.','Suddenly, Juan got very nervous.','de repente → a sudden event → indefinido'],
  ['imperf','jugar',0,'De niño, ___ al fútbol todas las tardes.','As a child, I played football every afternoon.','de niño + todas las tardes → a past habit → imperfecto'],
  ['imperf','ser',2,'La casa de mis abuelos ___ muy grande.','My grandparents\' house was very big.','A description in the past → imperfecto'],
  ['imperf','hacer',2,'Cuando salimos, ___ mucho calor.','When we went out, it was very hot.','The weather as background → imperfecto'],
  ['imperf','vivir',5,'Antes mis padres ___ en el campo.','My parents used to live in the countryside.','antes → used to → imperfecto'],
  ['imperf','leer',0,'___ un libro cuando sonó el teléfono.','I was reading a book when the phone rang.','The background action that got interrupted → imperfecto'],
  ['plus','empezar',2,'Cuando llegamos al cine, la película ya ___.','When we got to the cinema, the film had already started.','Before another past moment → pluscuamperfecto'],
  ['plus','ver',0,'Nunca ___ la nieve antes de ese viaje.','I had never seen snow before that trip.','Before a past event → pluscuamperfecto'],
  ['plus','salir',5,'Llamé a mis amigos, pero ya ___.','I called my friends, but they had already left.','ya + earlier than the call → pluscuamperfecto'],
  ['plus','dormir',2,'Estaba cansada porque no ___ bien.','She was tired because she hadn\'t slept well.','The earlier cause → pluscuamperfecto'],
  ['irA','comer',3,'Esta noche ___ en un restaurante italiano. Ya tenemos mesa.','Tonight we\'re going to eat at an Italian restaurant. We already have a table.','A plan for tonight → ir a + infinitivo',['fut']],
  ['irA','hacer',1,'¿Qué ___ este fin de semana?','What are you going to do this weekend?','Plans → ir a + infinitivo',['fut']],
  ['irA','salir',5,'Ya tienen los abrigos puestos: ___ ahora mismo.','They already have their coats on: they\'re going to leave right now.','Something about to happen → ir a + infinitivo'],
  ['irA','acostarse',0,'Estoy muy cansado. ___ pronto.','I\'m very tired. I\'m going to go to bed early.','An intention → ir a + infinitivo',['fut']],
  ['fut','ser',2,'Mañana ___ un día largo.','Tomorrow will be a long day.','mañana → future → futuro',['irA']],
  ['fut','tener',3,'El año que viene ___ más tiempo libre.','Next year we\'ll have more free time.','el año que viene → futuro',['irA']],
  ['fut','venir',5,'¿Crees que ___ a la fiesta?','Do you think they\'ll come to the party?','A prediction → futuro',['irA']],
  ['fut','decir',0,'Te lo ___ cuando lo sepa.','I\'ll tell you when I know.','A promise → futuro',['irA']],
  ['cond','vivir',0,'Con más dinero, ___ cerca del mar.','With more money, I would live near the sea.','A hypothetical → condicional'],
  ['cond','poder',1,'¿___ ayudarme con esta maleta?','Could you help me with this suitcase?','A polite request → condicional'],
  ['cond','hablar',0,'Yo que tú, ___ con ella.','If I were you, I\'d talk to her.','Advice (yo que tú) → condicional'],
  ['cond','deber',3,'___ dormir más, ¿no crees?','We should sleep more, don\'t you think?','Soft advice → condicional'],
  ['cond','decir',2,'Ana me prometió que ___ la verdad.','Ana promised me she would tell the truth.','The future seen from the past → condicional'],
  ['subj','venir',1,'Quiero que ___ a mi cumpleaños.','I want you to come to my birthday.','quiero que + another person → subjuntivo'],
  ['subj','tener',1,'Espero que ___ un buen viaje.','I hope you have a good trip.','espero que → subjuntivo'],
  ['subj','hacer',2,'Ojalá ___ sol mañana.','Hopefully it\'ll be sunny tomorrow.','ojalá → subjuntivo'],
  ['subj','dormir',3,'Es importante que ___ ocho horas.','It\'s important that we sleep eight hours.','es importante que → subjuntivo'],
  ['subj','llegar',5,'Dudo que ___ a tiempo.','I doubt they\'ll arrive on time.','dudo que → subjuntivo'],
  ['impsubj','tener',0,'Si ___ más tiempo, aprendería japonés.','If I had more time, I would learn Japanese.','si + something unreal → imperfecto de subjuntivo'],
  ['impsubj','ser',0,'Si yo ___ tú, no lo haría.','If I were you, I wouldn\'t do it.','si + something unreal → imperfecto de subjuntivo'],
  ['impsubj','venir',1,'Mi madre quería que ___ a cenar.','My mother wanted you to come to dinner.','quería que (a past wish) → imperfecto de subjuntivo'],
  ['impsubj','poder',3,'Ojalá ___ quedarnos más días.','I wish we could stay longer.','An unlikely wish → imperfecto de subjuntivo'],
  ['imper','abrir',1,'Hace calor. ___ la ventana, por favor.','It\'s hot. Open the window, please.','A request to tú → imperativo'],
  ['imper','venir',1,'¡___ aquí ahora mismo!','Come here right now!','A command to tú → imperativo (short form: ven)'],
  ['imper','hacer',1,'___ los deberes antes de jugar.','Do your homework before you play.','A command to tú → imperativo (short form: haz)'],
  ['imper','pasar',2,'___ usted, por favor, está abierto.','Come in, please, it\'s open. (formal)','A polite command to usted → imperativo'],
  ['imperNeg','hablar',1,'¡___ tan alto, que el bebé está durmiendo!','Don\'t talk so loud, the baby is sleeping!','A negative command → no + subjuntivo'],
  ['imperNeg','decir',1,'___ nada a nadie, es un secreto.','Don\'t tell anyone, it\'s a secret.','no + subjuntivo (no digas)'],
  ['imperNeg','salir',5,'Niños, ___ sin abrigo.','Kids, don\'t go out without a coat.','A negative command to ustedes → no + subjuntivo'],
  ['imperNeg','llegar',1,'___ tarde mañana, por favor.','Please don\'t be late tomorrow.','no + subjuntivo (no llegues)'],
];

/* Stories: {verb:person:tense|alsoCorrect|…} marks a blank. */
const ES_STORIES = [
  {title:'El verano en casa de los abuelos', sub:'indefinido or imperfecto?',
   text:'Cuando {ser:0:imperf} pequeña, {pasar:3:imperf} los veranos en casa de mis abuelos. La casa {tener:2:imperf} un jardín enorme y siempre {hacer:2:imperf} calor. Un día, mientras mi hermano y yo {jugar:3:imperf} en el jardín, {oír:3:indef} un ruido extraño. {buscar:3:indef} por todas partes y al final {encontrar:3:indef} un perro pequeño debajo de un coche. Mi abuela {decir:2:indef} que podíamos quedárnoslo. ¡{ser:2:indef} el mejor verano de mi vida!',
   tr:'When I was little, we spent the summers at my grandparents\' house. The house had a huge garden and it was always hot. One day, while my brother and I were playing in the garden, we heard a strange noise. We searched everywhere and in the end we found a little dog under a car. My grandmother said we could keep it. It was the best summer of my life!'},
  {title:'Planes para el fin de semana', sub:'future, ir a and the subjuntivo',
   text:'Este fin de semana {ir:3:irA|fut} a la sierra con unos amigos. {salir:3:fut|irA|pres} el sábado muy temprano, así que esta noche {acostarse:0:irA|fut} pronto. Mi amiga Lucía {traer:2:fut|irA|pres} la comida y yo {llevar:0:fut|irA|pres} las bebidas. Ojalá {hacer:2:subj} buen tiempo, porque si llueve no {poder:3:fut|irA} subir a la montaña. Mi madre quiere que la {llamar:0:subj} cuando {llegar:3:subj}.',
   tr:'This weekend we\'re going to the mountains with some friends. We\'ll leave very early on Saturday, so tonight I\'m going to bed early. My friend Lucía will bring the food and I\'ll take the drinks. Hopefully the weather will be good, because if it rains we won\'t be able to climb the mountain. My mother wants me to call her when we arrive.'},
  {title:'Un mensaje a Marta', sub:'perfecto, pluscuamperfecto, si…, commands',
   text:'¡Hola, Marta! Esta semana {ser:2:perf|indef} muy intensa: {trabajar:0:perf|indef} todos los días hasta tarde. Ayer, cuando llegué a casa, mi compañero de piso ya {hacer:2:plus} la cena. ¡Qué suerte! Oye, si {tener:1:impsubj} tiempo el sábado, {poder:3:cond} ir al cine. {decir:1:imper}me algo cuando lo sepas. Y no {decir:1:imperNeg} nada a Carlos: ¡es una sorpresa para su cumpleaños! Un abrazo, Sara.',
   tr:'Hi Marta! This week has been really intense: I\'ve worked late every day. Yesterday, when I got home, my flatmate had already made dinner. Lucky me! Listen, if you had time on Saturday, we could go to the cinema. Let me know when you know. And don\'t tell Carlos anything: it\'s a surprise for his birthday! Hugs, Sara.'},
];

function esTimeline(){
  return `<svg viewBox="0 0 760 240" role="img" aria-label="Timeline: where each tense sits between past, now and future">
  <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--muted)"/></marker></defs>
  <line x1="20" y1="112" x2="742" y2="112" style="stroke:var(--muted)" stroke-width="2" marker-end="url(#arr)"/>
  <text x="22" y="102" class="sm">pasado</text><text x="738" y="102" class="sm" text-anchor="end">futuro</text>
  <line x1="450" y1="22" x2="450" y2="150" style="stroke:var(--muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <text x="450" y="16" text-anchor="middle" class="sm" style="font-weight:700;letter-spacing:.08em">AHORA</text>
  <g data-go="plus" style="${tc('plus')}">
    <circle cx="95" cy="112" r="7" style="fill:var(--tc)"/>
    <text x="95" y="30" text-anchor="middle" class="nm" style="fill:var(--tc)">pluscuamperfecto</text>
    <text x="95" y="48" text-anchor="middle" class="fm">había hablado · earlier</text>
  </g>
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
    <text x="360" y="40" text-anchor="middle" class="nm" style="fill:var(--tc)">perfecto</text>
    <text x="360" y="58" text-anchor="middle" class="fm">he hablado · up to now</text>
  </g>
  <g data-go="pres" style="${tc('pres')}">
    <circle cx="450" cy="112" r="9" style="fill:var(--tc)"/>
    <text x="450" y="172" text-anchor="middle" class="nm" style="fill:var(--tc)">presente</text>
    <text x="450" y="190" text-anchor="middle" class="fm">hablo</text>
  </g>
  <g data-go="irA" style="${tc('irA')}">
    <circle cx="535" cy="112" r="7" style="fill:var(--tc)"/>
    <text x="535" y="214" text-anchor="middle" class="nm" style="fill:var(--tc)">ir a + infinitivo</text>
    <text x="535" y="232" text-anchor="middle" class="fm">voy a hablar · soon, planned</text>
  </g>
  <g data-go="fut" style="${tc('fut')}">
    <circle cx="640" cy="112" r="8" style="fill:var(--tc)"/>
    <text x="640" y="166" text-anchor="middle" class="nm" style="fill:var(--tc)">futuro</text>
    <text x="640" y="184" text-anchor="middle" class="fm">hablaré · will</text>
  </g>
  <g data-go="cond" style="${tc('cond')}">
    <circle cx="566" cy="52" r="8" style="fill:none;stroke:var(--tc)" stroke-width="2.5" stroke-dasharray="3 3"/>
    <text x="582" y="48" class="nm" style="fill:var(--tc)">condicional</text>
    <text x="582" y="66" class="fm">hablaría · would, if…</text>
  </g>
</svg>`;
}

function esReflexive(){
  return {
    label:'Good to know',
    title:'Reflexive verbs: me, te, se…',
    intro:'Verbs ending in <b>-se</b> (levantarse, llamarse, ducharse) describe something you do to yourself. They conjugate like normal verbs, with a pronoun that matches the person: <b>me, te, se, nos, os, se</b>.',
    story:`Normalmente ${k('pres','me levanto')} a las siete. Mi hermana ${k('pres','se ducha')} primero y luego nosotros ${k('pres','nos vestimos')}. Anoche ${k('indef','me acosté')} tarde, así que hoy ${k('pres','me siento')} cansado.`,
    translation:'I normally get up at seven. My sister showers first and then we get dressed. Last night I went to bed late, so today I feel tired.',
    sides:[
      {t:'pres',title:'Where the pronoun goes',items:['Before a conjugated verb: <i>me levanto, se ha ido</i>','On the end of an infinitive: <i>voy a levantarme</i> (or <i>me voy a levantar</i>)','On the end of a positive command (<i>levántate</i>), before a negative one (<i>no te levantes</i>)']},
      {t:'perf',title:'Common reflexive verbs',items:['levantarse, despertarse, acostarse, ducharse, vestirse','llamarse: <i>Me llamo Ana.</i>','irse (to leave), quedarse (to stay), sentirse (to feel)']},
    ],
    test:'Some verbs change meaning: <i>ir</i> (to go) → <i>irse</i> (to leave); <i>llamar</i> (to call) → <i>llamarse</i> (to be called); <i>quedar</i> (to meet up) → <i>quedarse</i> (to stay).',
    drill:'pres,indef,perf,irA', set:'refl', mode:'type', btn:'Practise reflexive verbs',
  };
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
    drill:'indef,imperf', mode:'context', btn:'Practise choosing between them',
  };
}

function esNotes(v,t,p){
  if(v.refl){
    if(t==='irA') return [`Reflexive: the pronoun goes on the end of the infinitive (<b>${esForm(v,t,p)}</b>) or before ir (<b>${RP[p]} ${IR_PRES[p]} a ${v.inf.slice(0,-2)}</b>). Both are correct.`];
    return [`Reflexive verb: put <b>${RP[p]}</b> before the verb.`, ...esNotes(baseVerb(v),t,p)];
  }
  const n=[], type=typeOf(v), f=esForm(v,t,p);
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
      else if(v.yPret) n.push(`Between two vowels the i becomes <b>y</b> in él/ellos (${esForm(v,t,2)}, ${esForm(v,t,5)}); the other forms put an accent on the í.`);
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
    case 'perf': case 'plus':
      n.push(`<b>${(t==='perf'?HABER:HABIA)[p]}</b> + participle <b>${participle(v).join('')}</b>.`);
      if(v.part) n.push('This participle is irregular.');
      break;
    case 'irA':
      n.push(`ir (<b>${IR_PRES[p]}</b>) + <b>a</b> + the infinitive <b>${v.inf}</b>. Only ir changes.`);
      break;
    case 'subj':
      if(v.subj) n.push(`<b>${v.inf}</b> is one of the six irregular subjunctives (ser, estar, ir, saber, dar, haber).`);
      else{
        const yo=esForm(v,'pres',0);
        n.push(`From the yo form <b>${yo}</b>: drop -o, add the ${type==='ar'?'<b>-e</b>':'<b>-a</b>'} endings.`);
        if(!v.yo && !v.pres && v.sc && (p===3||p===4)) n.push(type==='ir'?`In nosotros/vosotros the stem goes back to ${baseOf(v)}-, but -ir boot verbs still shift ${v.sc[0]} → ${v.sc[0]==='o'?'u':'i'}.`:'In nosotros/vosotros there\'s no stem change.');
        if(type==='ar' && /[cgz]ar$/.test(v.inf)) n.push('Spelling change before e: c → qu, g → gu, z → c.');
      }
      break;
    case 'impsubj': {
      const ellos=esForm(v,'indef',5), st=ellos.slice(0,-3);
      n.push(`From the ellos form of the indefinido: <b>${ellos}</b> → drop -ron → <b>${st}-</b> + -${['ra','ras','ra','ramos','rais','ran'][p]}.`);
      if(p===3) n.push(`nosotros adds an accent: <b>${accentLast(st)}ramos</b>.`);
      if(esIrr(v,'indef',5)) n.push('The irregular indefinido carries over into this tense.');
      break;
    }
    case 'imper':
      if(p===1) n.push(v.impTu ? `One of the eight short tú commands: <b>${f}</b>.` : `Positive tú commands use the él form of the present: <b>${f}</b>.`);
      if(p===2||p===5) n.push(`usted / ustedes commands use the presente de subjuntivo: <b>${f}</b>.`);
      if(p===3) n.push(v.impNos ? '<b>vamos</b> is used instead of vayamos.' : `nosotros commands ("let's…") use the presente de subjuntivo: <b>${f}</b>.`);
      if(p===4) n.push(`vosotros: the infinitive with -r → -d: <b>${f}</b>.`);
      break;
    case 'imperNeg':
      n.push(`<b>no</b> + presente de subjuntivo: <b>${f}</b>.`);
      if(p===1) n.push(`Compare the positive command: <b>${esForm(v,'imper',1)}</b> → <b>${f}</b>.`);
      break;
  }
  return n;
}

/* Extra, Spanish-specific explanations for wrong answers (in English). */
function esDiag(cands,Q){
  const {v,t,p}=Q, has=f=>!!f && cands.some(c=>esPlain(c)===esPlain(f.toLowerCase()));
  if(v.refl){
    const bare=esForm(baseVerb(v),t,p);
    if(t!=='irA' && has(bare)) return `Don't forget the reflexive pronoun: <b>${RP[p]}</b> ${bare}.`;
    if(t==='irA' && has(`${IR_PRES[p]} a ${v.inf.slice(0,-2)}`)) return `Don't forget the reflexive pronoun: <b>${esForm(v,t,p)}</b>.`;
  }
  const sc=baseVerb(v).sc;
  if(sc && (t==='pres'||t==='subj'||isImper(t))){
    const reg=esForm(regularOf(v),t,p);
    if(reg!==esForm(v,t,p) && has(reg)) return `Don't forget the stem change: <b>${sc[0]} → ${sc[1]}</b>.`;
  }
  if(t==='irA' && has(esForm(v,t,p).replace(' a ',' '))) return 'Don\'t forget the <b>a</b>: ir + a + infinitive.';
  if(t==='imper' && p===1 && has(esForm(v,'subj',1))) return `Positive tú commands don't use the subjunctive. Use the short form: <b>${esForm(v,t,p)}</b>.`;
  if(t==='imperNeg' && has('no '+esForm(v,'imper',p))) return `Negative commands use the subjunctive: <b>${esForm(v,t,p)}</b>, not no ${esForm(v,'imper',p)}.`;
  if(t==='impsubj' && has(esForm(v,'cond',p))) return 'After si, use the imperfecto de subjuntivo, never the condicional.';
  return '';
}

const esPlain = s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'');
function esNorm(s){
  return s.toLowerCase().replace(/[¡!¿?.]/g,'').trim().replace(/\s+/g,' ')
    .replace(/^(yo|tú|tu|él|el|ella|usted|ud\.?|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes|uds\.?)\s+/,'');
}

const COURSE_ES = {
  id:'es', ui:'en', htmlLang:'en', param:'spanish',
  docTitle:'Tiempos · Spanish verb tenses',
  tagline:'Spanish verb tenses: what they mean, how they\'re built, and lots of practice.',
  tenses: TENSES.map(t=>({id:t.id, name:t.es, sub:t.en, short:t.short, gloss:t.gloss, color:t.color})),
  verbs: VERBS,
  mean: v=>v.en,
  persons: PSHORT,
  personLabel:(t,p)=>isImper(t)?IMP_PERSONS[p]:PSHORT[p],
  pron:(t,p)=>isImper(t)?IMP_PERSONS[p]:PQ[p][Math.floor(Math.random()*PQ[p].length)],
  personsFor:(t,st)=>(st.vos?[0,1,2,3,4,5]:[0,1,2,3,5]).filter(p=>!(isImper(t)&&p===0)),
  allPersons:[0,1,2,3,4,5],
  segs:esSegs, form:esForm, irr:esIrr,
  regularForm:(v,t,p)=>esForm(regularOf(v),t,p),
  groups:[['irr','Irregular'],['stem','Stem-changing'],['reg','Regular'],['refl','Reflexive']],
  group,
  sets:[['top','Top 15 essentials'],['all','All '+VERBS.length+' verbs'],['reg','Regular verbs'],['stem','Stem-changing verbs'],['irr','Irregular verbs'],['refl','Reflexive verbs']],
  inSet:(v,set)=>set==='all' || (set==='top'&&v.top) || group(v)===set,
  skip:(v,t)=>!!v.refl && isImper(t),
  hasVos:true, accents:true,
  modes:['type','context','listen','recog','story','test'],
  speech:{lang:'es', prefer:['es-ES','es-MX','es-US'], rate:.95},
  defaults:{tenses:['pres','perf','indef','imperf'],set:'top',mode:'type',vos:true,accents:true},
  defaultVerb:'tener',
  demo:[[[['habl',0],['o',1]],'pres'],[[['he ',1],['habl',0],['ado',1]],'perf'],[[['habl',0],['é',1]],'indef'],[[['habl',0],['aba',1]],'imperf'],[[['voy a ',1],['hablar',0]],'irA'],[[['hablar',0],['é',1]],'fut'],[[['hablar',0],['ía',1]],'cond'],[[['habl',0],['e',1]],'subj'],[[['habla',0],['ra',1]],'impsubj'],[[['habl',0],['a',1]],'imper']],
  learn:{
    title:'Twelve tenses, one map',
    intro:'Every Spanish verb form tells you two things: <b>who</b> is doing it (the ending changes for yo, tú, él…) and <b>when or how</b> it happens (the tense). Start with where each tense sits in time. Click a label to jump to its explanation.',
    timeline:esTimeline,
    note:()=>`Four forms are not on the line because they are <i>moods</i>, not times: the ${kb('subj','subjuntivo')} and ${kb('impsubj','imperfecto de subjuntivo')} for wishes, doubts and "if…", and the ${kb('imper','imperativo')} and ${kb('imperNeg','imperativo negativo')} for commands.`,
    cards:ES_LEARN,
    compares:{pres:esReflexive, imperf:esCompareIndefImperf},
    exampleVerbs:[['hablar','-ar · hablar'],['comer','-er · comer'],['vivir','-ir · vivir']],
  },
  bank:ES_BANK,
  stories:ES_STORIES,
  notes:esNotes,
  legend:v=>`<span>Participle: <span class="f">${participle(baseVerb(v)).join('')}</span></span>`,
  tableNote:(v,t)=> (v.refl && isImper(t)) ? '<p class="tnote">Commands with reflexive verbs (levántate, no te levantes) aren\'t drilled here.</p>' : '',
  inputTip:'Shortcuts: type <b>a\'</b> for á, <b>n~</b> for ñ, <b>u"</b> for ü.',
  accepts(v,t,p){
    const out=[esForm(v,t,p)];
    if(v.refl && t==='irA') out.push(`${RP[p]} ${IR_PRES[p]} a ${v.inf.slice(0,-2)}`);
    return out.filter(Boolean).map(s=>s.toLowerCase());
  },
  match(raw,list,st){
    const a=esNorm(raw); if(!a) return null;
    if(list.includes(a)) return 'ok';
    if(list.some(f=>esPlain(f)===esPlain(a))) return st.accents?'almost':'okacc';
    return 'no';
  },
  diagInputs:raw=>[esNorm(raw)],
  eqLoose:(a,b)=>esPlain(a)===esPlain(b),
  diagExtra:esDiag,
};
