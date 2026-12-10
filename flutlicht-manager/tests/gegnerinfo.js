// Gegner-Infos (K44 §8): Sicherheitswort und Ausfälle im Bericht gegen das, was der Gegner wirklich spielt; Umstell-Neigung
const {saisons,neueWelt}=require('./sim.js');
let fehler=0;const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?`: ${wert}`:''}`);if(!ok)fehler++;};
// 1. Drei Saisons: vor jedem eigenen Spiel den Bericht lesen, danach mit dem Spiel vergleichen
const st={sicher:[0,0],vermutlich:[0,0],offen:[0,0]};let besN=0,besFalsch=0,ausFalsch=0,ausN=0,um=0,spiele=0;
saisons({n:3,seed:44,verein:6,vorher:(F,W)=>{const orig=F.tagesSpiele;F.tagesSpiele=function(d){
  const g=W.ev('heuteMeinSpiel()?naechsterGegner():null'),L=g&&W.ev(`(()=>{const L=gegnerLage(${g.o});return{wort:L.wort,form:L.t.form,aus:L.aus.map(p=>p.id),bes:L.bes&&L.bes.wahr&&L.bes.art==='erkaeltet'?L.bes.p.id:null}})()`);
  const o=orig(d);const m=g&&o&&o.list.find(m=>(m.h===W.S.my||m.a===W.S.my)&&(m.h===g.o||m.a===g.o)&&m.taktik);
  if(m){const s=m.h===g.o?0:1,t=m.taktik[s];spiele++;if(t.um)um++;st[L.wort][1]++;if(!t.um)st[L.wort][0]++; /* Startformation: im Spiel darf er später noch wechseln */
    const xi=new Set(m.xi[s]);if(L.bes!=null){besN++;if(xi.has(L.bes))besFalsch++;}L.aus.forEach(id=>{ausN++;if(xi.has(id))ausFalsch++;});}
  return o;};}});
const q=k=>st[k][1]?st[k][0]/st[k][1]:null,pz=x=>x==null?'–':Math.round(x*100)+' %';
console.log(`Spiele ${spiele}, umgestellt ${um}; sicher ${st.sicher[1]} (${pz(q('sicher'))} richtig), vermutlich ${st.vermutlich[1]} (${pz(q('vermutlich'))}), offen ${st.offen[1]} (${pz(q('offen'))})`);
pruef(spiele>=60,'Genug eigene Pflichtspiele gegen Computer-Vereine',spiele);
pruef(q('sicher')>=0.8,'Bei „sicher“ stimmt die erwartete Formation in mindestens 80 % der Spiele',pz(q('sicher')));
pruef(q('vermutlich')==null||q('vermutlich')>=0.5,'Bei „vermutlich“ stimmt sie meist (Ziel 55 bis 80 %, bei wenigen Spielen ab 50 %)',pz(q('vermutlich')));
pruef(besFalsch===0,'Stimmt eine Meldung über einen Erkälteten, fehlt er im Spiel',`${besFalsch} von ${besN}`);
pruef(um>0,'Gegner stellen auch wirklich um',um);
pruef(ausN>0&&ausFalsch===0,'Gemeldete Ausfälle stehen nie in der Startelf',`${ausFalsch} von ${ausN}`);
// 2. Würfel der Neigung: Bei Neigung x stellt er in etwa x der Spiele um (400 Tage, ohne Zufallsstrom)
{const {W,F}=neueWelt();F.buildWorld(44);const S=W.S;S.my=6;const o=S.teams.find(t=>t.lg===S.teams[6].lg&&t.id!==6).id,tag0=S.tag;
  const anteil=x=>{W.ev(`umstellNeigung=()=>({n:${x},fG:()=>0})`);let k=0;for(let d=1;d<=400;d++){S.tag=d;if(W.ev(`kiUmstellen(S.teams[${o}],'liga')`))k++;}S.tag=tag0;return k/400;};
  const a15=anteil(0.15),a35=anteil(0.35),a02=anteil(0.02);
  pruef(a15>0.1&&a15<0.2,'Neigung 15 %: stellt in 10 bis 20 % der Spiele um',pz(a15));
  pruef(a35>0.27&&a35<0.43,'Neigung 35 % („vermutlich“): bleibt in 55 bis 80 % der Spiele',pz(1-a35));
  pruef(a02<=0.05,'Nach zehn Siegen in Folge (Neigung 2 %): höchstens 5 % Umstellungen',pz(a02));}
// 3. Drei fehlende Stürmer: Neigung mindestens doppelt so hoch, er stellt auf mehr Mittelfeld und defensiver
{const {W,F}=neueWelt();F.buildWorld(44);const S=W.S;S.my=6;const o=S.teams.find(t=>t.lg===S.teams[6].lg&&t.id!==6).id;
  const n0=W.ev(`umstellNeigung(${o},'liga').n`);
  W.ev(`squad(${o}).filter(p=>posGruppe(p.fp||STD_POS[p.pos])==='ST').sort((a,b)=>b.str-a.str).slice(0,3).forEach(p=>p.inj=10)`);
  const L=W.ev(`(()=>{const L=umstellNeigung(${o},'liga');return{n:L.n,st:L.fG('ST')}})()`);
  pruef(L.st===3&&L.n>=2*n0,'Drei fehlende Stürmer: Neigung mindestens doppelt so hoch',`${pz(n0)} → ${pz(L.n)}`);
  let u=null;for(let d=1;d<=60&&!u;d++){S.tag=d;u=W.ev(`kiUmstellen(S.teams[${o}],'liga')`);}
  const f0=W.ev(`S.teams[${o}].form`),mf=f=>f.split(' ')[0].split('-').map(Number).slice(1,-1).reduce((a,b)=>a+b,0);
  pruef(u&&mf(u.form)>mf(f0)&&['SD','D','N','O'].indexOf(u.tac)>=0,'Ohne Stürmer: mehr Mittelfeld, Ausrichtung defensiver',u&&`${f0} → ${u.form}, ${u.tac}`);}
// 4. Besonderes: etwa 15 % der Spiele, Zeitung 50 bis 70 % wahr, Scout 70 bis 90 %; wahr heißt, er fehlt im Spiel
{const {W,F}=neueWelt();F.buildWorld(44);const S=W.S;S.my=6;const ids=S.teams.filter(t=>t.lg===S.teams[6].lg&&t.id!==6).map(t=>t.id);
  const lauf=()=>{let n=0,b=0,w=0,st=0;ids.forEach(o=>{for(let d=1;d<=60;d++){n++;const x=W.ev(`(()=>{const b=gegnerBesonderes(${o},${d});return b&&{w:b.wahr,q:b.quelle,a:b.art}})()`);if(x){b++;if(x.w)w++;if(x.a==='streit')st++;}}});return{a:b/n,w:w/Math.max(1,b),st:st/Math.max(1,b)};};
  const sc=lauf();W.ev("S.stab=S.stab.filter(x=>!(x.team===S.my&&x.r==='scout'))");const ze=lauf();
  pruef(sc.a>0.1&&sc.a<0.2,'Besonderes in etwa 15 % der Spiele',pz(sc.a));
  pruef(sc.st>0.25&&sc.st<0.55,'Etwa 40 % der Meldungen sind Streit zweier Spieler',pz(sc.st));
  pruef(ze.w>=0.5&&ze.w<=0.7,'Zeitungsgerüchte sind in 50 bis 70 % wahr',pz(ze.w));
  pruef(sc.w>=0.7&&sc.w<=0.9,'Meldungen des Scouts sind in 70 bis 90 % wahr',pz(sc.w));}
console.log(`PROBLEME (${fehler})`);process.exitCode=fehler?1:0;
