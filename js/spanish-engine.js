/* ---------- Spanish conjugation engine ---------- */
const PERSONS = ['yo','tú','él / ella / usted','nosotros','vosotros','ellos / ellas / ustedes'];
const PSHORT = ['yo','tú','él/ella/ud.','nosotros','vosotros','ellos/ellas/uds.'];
const PQ = [['yo'],['tú'],['él','ella','usted'],['nosotros','nosotras'],['vosotros','vosotras'],['ellos','ellas','ustedes']];

const TENSES = [
  {id:'pres',    es:'Presente',                 short:'presente',     en:'Present',                 gloss:'I speak · I am speaking',            color:'pres'},
  {id:'perf',    es:'Pretérito perfecto',       short:'perfecto',     en:'Present perfect',         gloss:'I have spoken',                      color:'perf'},
  {id:'indef',   es:'Pretérito indefinido',     short:'indefinido',   en:'Preterite (simple past)', gloss:'I spoke',                            color:'indef'},
  {id:'imperf',  es:'Pretérito imperfecto',     short:'imperfecto',   en:'Imperfect',               gloss:'I was speaking · I used to speak',   color:'imperf'},
  {id:'plus',    es:'Pluscuamperfecto',         short:'pluscuamp.',   en:'Past perfect',            gloss:'I had spoken',                       color:'pastp'},
  {id:'irA',     es:'Futuro próximo (ir a)',    short:'ir a',         en:'Near future',             gloss:'I\'m going to speak',                color:'near'},
  {id:'fut',     es:'Futuro simple',            short:'futuro',       en:'Future',                  gloss:'I will speak',                       color:'fut'},
  {id:'cond',    es:'Condicional',              short:'condicional',  en:'Conditional',             gloss:'I would speak',                      color:'cond'},
  {id:'subj',    es:'Presente de subjuntivo',   short:'subjuntivo',   en:'Present subjunctive',     gloss:'(that) I speak',                     color:'subj'},
  {id:'impsubj', es:'Imperfecto de subjuntivo', short:'subj. imperf.',en:'Imperfect subjunctive',   gloss:'(if) I spoke · (that) I spoke',      color:'subj2'},
  {id:'imper',   es:'Imperativo',               short:'imperativo',   en:'Imperative',              gloss:'speak!',                             color:'imp'},
  {id:'imperNeg',es:'Imperativo negativo',      short:'imp. negativo',en:'Negative imperative',     gloss:'don\'t speak!',                      color:'neg'},
];

const END = {
  pres:{ar:['o','as','a','amos','áis','an'], er:['o','es','e','emos','éis','en'], ir:['o','es','e','imos','ís','en']},
  indef:{ar:['é','aste','ó','amos','asteis','aron'], er:['í','iste','ió','imos','isteis','ieron'], ir:['í','iste','ió','imos','isteis','ieron']},
  imperf:{ar:['aba','abas','aba','ábamos','abais','aban'], er:['ía','ías','ía','íamos','íais','ían'], ir:['ía','ías','ía','íamos','íais','ían']},
  fut:['é','ás','á','emos','éis','án'],
  cond:['ía','ías','ía','íamos','íais','ían'],
  subj:{ar:['e','es','e','emos','éis','en'], er:['a','as','a','amos','áis','an'], ir:['a','as','a','amos','áis','an']},
};
const HABER = ['he','has','ha','hemos','habéis','han'];
const STRONG = ['e','iste','o','imos','isteis','ieron'];

/* impTu = short tú command; impNos = nosotros command; refl = reflexive (from = base verb to copy)
   sc = stem change [from,to]; yo = irregular present yo; pres/pret/imperf/subj = full overrides;
   pret (string) = strong preterite stem; fut = irregular future stem; part = participle; yPret = leer-type preterite */
const VERBS = [
  {inf:'ser', impTu:'sé', en:'to be (identity, traits)', base:'s', top:1,
    pres:['soy','eres','es','somos','sois','son'],
    pret:['fui','fuiste','fue','fuimos','fuisteis','fueron'],
    imperf:['er|a','er|as','er|a','ér|amos','er|ais','er|an'],
    subj:['se|a','se|as','se|a','se|amos','se|áis','se|an']},
  {inf:'estar', en:'to be (states, location)', top:1,
    pres:['est|oy','est|ás','est|á','est|amos','est|áis','est|án'], pret:'estuv',
    subj:['est|é','est|és','est|é','est|emos','est|éis','est|én']},
  {inf:'tener', impTu:'ten', en:'to have', top:1, sc:['e','ie'], yo:'teng|o', pret:'tuv', fut:'tendr'},
  {inf:'hacer', impTu:'haz', en:'to do, to make', top:1, yo:'hag|o', pret:'hic', pret3:'hiz|o', fut:'har', part:'hecho'},
  {inf:'ir', impTu:'ve', impNos:'vamos', en:'to go', top:1,
    pres:['voy','vas','va','vamos','vais','van'],
    pret:['fui','fuiste','fue','fuimos','fuisteis','fueron'],
    imperf:['ib|a','ib|as','ib|a','íb|amos','ib|ais','ib|an'],
    subj:['vay|a','vay|as','vay|a','vay|amos','vay|áis','vay|an']},
  {inf:'poder', en:'to be able to, can', top:1, sc:['o','ue'], pret:'pud', fut:'podr'},
  {inf:'decir', impTu:'di', en:'to say, to tell', top:1, sc:['e','i'], yo:'dig|o', pret:'dij', fut:'dir', part:'dicho'},
  {inf:'ver', en:'to see', top:1, base:'v',
    pres:['ve|o','v|es','v|e','v|emos','v|eis','v|en'],
    pret:['v|i','v|iste','v|io','v|imos','v|isteis','v|ieron'],
    imperf:['ve|ía','ve|ías','ve|ía','ve|íamos','ve|íais','ve|ían'], part:'visto'},
  {inf:'dar', en:'to give', top:1,
    pres:['d|oy','d|as','d|a','d|amos','d|ais','d|an'],
    pret:['d|i','d|iste','d|io','d|imos','d|isteis','d|ieron'],
    subj:['d|é','d|es','d|é','d|emos','d|eis','d|en']},
  {inf:'saber', en:'to know (facts, how to)', top:1, yo:'sé', pret:'sup', fut:'sabr',
    subj:['sep|a','sep|as','sep|a','sep|amos','sep|áis','sep|an']},
  {inf:'querer', en:'to want, to love', top:1, sc:['e','ie'], pret:'quis', fut:'querr'},
  {inf:'venir', impTu:'ven', en:'to come', top:1, sc:['e','ie'], yo:'veng|o', pret:'vin', fut:'vendr'},
  {inf:'poner', impTu:'pon', en:'to put', yo:'pong|o', pret:'pus', fut:'pondr', part:'puesto'},
  {inf:'salir', impTu:'sal', en:'to go out, to leave', yo:'salg|o', fut:'saldr'},
  {inf:'traer', en:'to bring', yo:'traig|o', pret:'traj', part:'tra|ído'},
  {inf:'conocer', en:'to know (people, places)', yo:'conozc|o'},
  {inf:'parecer', en:'to seem', yo:'parezc|o'},
  {inf:'seguir', en:'to follow, to continue', sc:['e','i'], yo:'sig|o'},
  {inf:'oír', en:'to hear', base:'o', yPret:1, part:'o|ído',
    pres:['oig|o','oy|es','oy|e','o|ímos','o|ís','oy|en']},
  {inf:'leer', en:'to read', yPret:1, part:'le|ído'},
  {inf:'creer', en:'to believe', yPret:1, part:'cre|ído'},
  {inf:'escribir', en:'to write', part:'escrito'},
  {inf:'abrir', en:'to open', part:'abierto'},
  {inf:'pensar', en:'to think', sc:['e','ie']},
  {inf:'empezar', en:'to begin', sc:['e','ie']},
  {inf:'entender', en:'to understand', sc:['e','ie']},
  {inf:'sentir', en:'to feel', sc:['e','ie']},
  {inf:'encontrar', en:'to find', sc:['o','ue']},
  {inf:'volver', en:'to return, to come back', sc:['o','ue'], part:'vuelto'},
  {inf:'dormir', en:'to sleep', sc:['o','ue']},
  {inf:'jugar', en:'to play (a game)', sc:['u','ue']},
  {inf:'pedir', en:'to ask for, to order', sc:['e','i']},
  {inf:'hablar', en:'to speak, to talk', top:1},
  {inf:'comer', en:'to eat', top:1},
  {inf:'vivir', en:'to live', top:1},
  {inf:'trabajar', en:'to work'},
  {inf:'llegar', en:'to arrive'},
  {inf:'buscar', en:'to look for'},
  {inf:'pasar', en:'to pass, to happen, to spend (time)'},
  {inf:'llevar', en:'to carry, to wear'},
  {inf:'dejar', en:'to leave, to let'},
  {inf:'llamar', en:'to call'},
  {inf:'tomar', en:'to take, to drink'},
  {inf:'quedar', en:'to stay, to remain, to meet up'},
  {inf:'deber', en:'should, must, to owe'},
  {inf:'aprender', en:'to learn'},
  {inf:'beber', en:'to drink'},
  {inf:'escuchar', en:'to listen'},
  /* reflexive verbs: conjugated like the base verb (or the one named in 'from') plus me/te/se/nos/os/se */
  {inf:'levantarse', en:'to get up', refl:1, top:1},
  {inf:'despertarse', en:'to wake up', refl:1, sc:['e','ie']},
  {inf:'acostarse', en:'to go to bed', refl:1, sc:['o','ue']},
  {inf:'ducharse', en:'to have a shower', refl:1},
  {inf:'vestirse', en:'to get dressed', refl:1, sc:['e','i']},
  {inf:'llamarse', en:'to be called', refl:1},
  {inf:'sentirse', en:'to feel (well, tired…)', refl:1, from:'sentir'},
  {inf:'irse', en:'to leave, to go away', refl:1, from:'ir'},
  {inf:'quedarse', en:'to stay', refl:1},
];

function split(s){ return s.includes('|') ? s.split('|') : [s,'']; }
function typeOf(v){ return v.inf.replace('í','i').slice(-2); }
function baseOf(v){ return v.base ?? v.inf.replace('í','i').slice(0,-2); }
function changeStem(stem,[from,to]){ const i=stem.lastIndexOf(from); return i<0?stem:stem.slice(0,i)+to+stem.slice(i+from.length); }
function irShift(stem,sc){ return sc[0]==='o' ? changeStem(stem,['o','u']) : changeStem(stem,['e','i']); }
function soften(stem){ // -car/-gar/-zar before e
  if(stem.endsWith('c')) return stem.slice(0,-1)+'qu';
  if(stem.endsWith('g')) return stem.slice(0,-1)+'gu';
  if(stem.endsWith('z')) return stem.slice(0,-1)+'c';
  return stem;
}
function participle(v){
  if(v.part) return split(v.part);
  return [baseOf(v), typeOf(v)==='ar'?'ado':'ido'];
}
function conj(v,t){
  const type=typeOf(v), base=baseOf(v), sc=v.sc, inf=v.inf.replace('í','i');
  switch(t){
    case 'pres':
      if(v.pres) return v.pres.map(split);
      return END.pres[type].map((e,i)=>{
        if(i===0 && v.yo) return split(v.yo);
        return [sc && [0,1,2,5].includes(i) ? changeStem(base,sc) : base, e];
      });
    case 'indef':
      if(Array.isArray(v.pret)) return v.pret.map(split);
      if(v.pret){
        const j=v.pret.endsWith('j');
        return STRONG.map((e,i)=>{
          if(i===2 && v.pret3) return split(v.pret3);
          if(i===5 && j) return [v.pret,'eron'];
          return [v.pret,e];
        });
      }
      if(v.yPret) return [[base,'í'],[base,'íste'],[base,'yó'],[base,'ímos'],[base,'ísteis'],[base,'yeron']];
      return END.indef[type].map((e,i)=>{
        let s=base;
        if(i===0 && type==='ar') s=soften(s);
        if(type==='ir' && sc && (i===2||i===5)) s=irShift(s,sc);
        return [s,e];
      });
    case 'imperf':
      if(v.imperf) return v.imperf.map(split);
      return END.imperf[type].map(e=>[base,e]);
    case 'fut':  return END.fut.map(e=>[v.fut??inf,e]);
    case 'cond': return END.cond.map(e=>[v.fut??inf,e]);
    case 'perf': { const p=participle(v); return HABER.map(h=>[h+' '+p[0],p[1]]); }
    case 'subj': {
      if(v.subj) return v.subj.map(split);
      const yo=conj(v,'pres')[0].join('');
      const stem=yo.slice(0,-1);
      const fixed=v.yo||v.pres;
      return END.subj[type].map((e,i)=>{
        let s=stem;
        if(!fixed && sc && (i===3||i===4)){ s=base; if(type==='ir') s=irShift(s,sc); }
        if(type==='ar') s=soften(s);
        return [s,e];
      });
    }
  }
}
/* ---------- tenses built on top of conj(), returned as segments [[text, highlighted], …] ---------- */
const IR_PRES=['voy','vas','va','vamos','vais','van'];
const HABIA=['había','habías','había','habíamos','habíais','habían'];
const RP=['me','te','se','nos','os','se'];
const IMP_PERSONS=['','tú','usted','nosotros','vosotros','ustedes'];
const VBY_ES=Object.fromEntries(VERBS.map(v=>[v.inf,v]));
const isImper=t=>t==='imper'||t==='imperNeg';
function baseVerb(v){
  if(!v.refl) return v;
  if(!v._b) v._b = v.from ? VBY_ES[v.from] : Object.assign({},v,{inf:v.inf.slice(0,-2),refl:0,_b:null});
  return v._b;
}
function accentLast(s){ const m={a:'á',e:'é',i:'í',o:'ó'}, c=s.slice(-1); return m[c]?s.slice(0,-1)+m[c]:s; }
const pairSegs=x=>[[x[0],0],[x[1],1]];
function esSegsAll(v,t){
  if(v.refl){
    if(isImper(t)) return [null,null,null,null,null,null];       // not drilled for reflexives
    const stem=v.inf.slice(0,-2);
    if(t==='irA') return IR_PRES.map((ir,p)=>[[ir+' a ',1],[stem+RP[p],0]]);
    return esSegsAll(baseVerb(v),t).map((sg,p)=>sg?[[RP[p]+' ',0],...sg]:null);
  }
  switch(t){
    case 'irA': return IR_PRES.map(ir=>[[ir+' a ',1],[v.inf,0]]);
    case 'perf': case 'plus': {
      const pp=participle(v);
      return (t==='perf'?HABER:HABIA).map(h=>[[h+' ',1],[pp[0],0],[pp[1],1]]);
    }
    case 'impsubj': {
      const st=conj(v,'indef')[5].join('').slice(0,-3);          // hablaron → habla-
      return ['ra','ras','ra','ramos','rais','ran'].map((e,i)=>[[i===3?accentLast(st):st,0],[e,1]]);
    }
    case 'imper': {
      const sj=conj(v,'subj'), pr=conj(v,'pres');
      const tu=v.impTu?split(v.impTu):pr[2];
      const nos=v.impNos?split(v.impNos):sj[3];
      return [null,tu,sj[2],nos,[v.inf.slice(0,-1),'d'],sj[5]].map(x=>x?pairSegs(x):null);
    }
    case 'imperNeg': {
      const sj=conj(v,'subj');
      return [null,...[1,2,3,4,5].map(i=>[['no ',1],...pairSegs(sj[i])])];
    }
    default: return conj(v,t).map(pairSegs);
  }
}
function esSegs(v,t,p){ return esSegsAll(v,t)[p]; }
function esForm(v,t,p){ const s=esSegs(v,t,p); return s?s.map(x=>x[0]).join(''):''; }
function regularOf(v){ return {inf:v.inf, base:v.base, refl:v.refl}; }
function esIrr(v,t,p){ const f=esForm(v,t,p); return !!f && f!==esForm(regularOf(v),t,p); }
function group(v){
  if(v.refl) return 'refl';
  if(v.yo||v.pres||v.pret||v.imperf||v.fut||v.subj||v.part||v.yPret) return 'irr';
  if(v.sc) return 'stem';
  return 'reg';
}
