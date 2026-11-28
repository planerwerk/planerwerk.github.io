// Spielermodell (K03 §10): Alterskurve, Gleichgewicht der Welt, Form, Frische, Kondition, Talentgrenze, keine Formspirale.
// Aufruf: node tests/spielermodell.js [Saisons=6] [Seed=11]. Nur Node.js nötig.
const {neueWelt,saisons}=require('./sim');
const N=+(process.argv[2]||6),SEED=+(process.argv[3]||11),probleme=[],t0=Date.now();
const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const f1=x=>x.toFixed(1),f2=x=>x.toFixed(2);

// 1. Frische und Kondition als Einzelrechnung mit den echten Funktionen (K03 §5.3, K07 §5.1): Einheiten aus den Vorlagen der Trainingswoche
{const {W,F}=neueWelt();F.buildWorld(1);const S=W.S;S.my=0;S.phase='play';S.tag=S.plan.trainingsauftakt+10;const RT=W.ev('RT');
  const p={age:26,fit:100,ko:80,sp:70,inj:0,team:5,form:10,sv:0,la:10,lc:10};
  const reiz=(u,i)=>{const E=RT.einheiten[u],I=RT.intensitaet[i];p.wk=(p.wk||0)+(E.kondition||0)*I.wirkung;p.we=(p.we||0)+(E.entwicklung||0)*I.wirkung;return E.frische>0?E.frische*I.wirkung:(E.frische||0)*I.frische;};
  const tag=e=>F.tagesWerte(p,false,e?reiz(e[0],e[1]):0),spiel=()=>{tag(null);F.nachSpiel(p,90);};
  // Standardwoche (Samstag bis Samstag): Spiel, Tag danach, zwei Tage danach, zwei mittlere Tage, zwei Tage und ein Tag vorher
  const V=RT.vorlagen.standard,woche=()=>{spiel();tag(V.p1);tag(V.p2);tag(V.mitte[0]);tag(V.mitte[1]);tag(V.m2);tag(V.m1);};
  for(let w=0;w<3;w++)woche();
  pruef(p.fit>=96,'Frische: Standardwoche mit einem Spiel, zum nächsten Spiel praktisch ausgeruht (mindestens 96 %)',f1(p.fit));
  const E=RT.vorlagen.englisch;p.fit=100;spiel();tag(E.p1);tag(E.m1);spiel();tag(E.p1);tag(E.p2);tag(E.m1);spiel();const nach3=p.fit;
  pruef(nach3>=72&&nach3<=82,'Frische: drei Spiele in acht Tagen (englische Woche), danach 72–82 %',f1(nach3));
  tag(['frei','normal']);tag(['frei','normal']);tag(['frei','normal']);pruef(p.fit>=90,'Frische: nach drei freien Tagen mindestens 90 %',f1(p.fit));
  p.ko=80;for(let i=0;i<28;i++)F.tagesWerte(p,true,0);const ab=80-p.ko;
  pruef(ab>=15&&ab<=20,'Kondition: vier Wochen Urlaub kosten 15–20',f1(ab));
  p.ko=70;p.wk=0;for(let w=0;w<8;w++){woche();F.wochenWerte(p);}pruef(p.ko>=78&&p.ko<=82,'Kondition: acht Standardwochen halten sie bei 78–82',f1(p.ko));
  const A=RT.vorlagen.aufbau;p.ko=60;p.wk=0;for(let w=0;w<5;w++){for(let i=0;i<7;i++)tag(A.mitte[i%A.mitte.length]);F.wochenWerte(p);}pruef(p.ko>=80,'Kondition: fünf Aufbauwochen heben sie über 80 (Richtung 90)',f1(p.ko));
  // Englische Wochen: Entwicklungsreiz mindestens 30 % kleiner als in der Standardwoche (K07 §10)
  p.we=0;woche();const fS=p.we;p.we=0;spiel();tag(E.p1);tag(E.m1);spiel();tag(E.p1);tag(E.p2);tag(E.m1);const fE=p.we;
  pruef(fE<=0.7*fS,'Entwicklung: Reiz in der englischen Woche mindestens 30 % kleiner als in der Standardwoche',`${fS.toFixed(2)} → ${fE.toFixed(2)}`);}

// 1b. Lernen im Spiel (K03 §5.6) mit erfundenen Szenen
{const {W,F}=neueWelt();F.buildWorld(2);const S=W.S,PIX=W.ev('PIX');S.my=0;
  const p=S.pl.find(x=>x.team>=0&&x.pos==='ST'&&x.str>=66&&x.age<30);
  if(!p)pruef(false,'Lernen im Spiel: kein passender Stürmer gefunden');else{
  p.mk={};p.ls=null;const sz=n=>Array.from({length:n},()=>[p.id,'gross',1]);
  F.lernenImSpiel({sz:sz(20)});pruef(p.lf&&Math.abs(p.lf.torjaeger-25)<0.01,'Lernen im Spiel: höchstens 25 % je Merkmal und Spiel',p.lf&&p.lf.torjaeger);
  F.lernenImSpiel({sz:sz(20)});F.lernenImSpiel({sz:sz(20)});F.lernenImSpiel({sz:sz(20)});pruef(!!p.mk.torjaeger,'Lernen im Spiel: nach vier starken Spielen ist „Torjäger“ gelernt');
  p.mk.elfmeter=1;p.fk={elfmeter:100};for(let i=0;i<4;i++)F.lernenImSpiel({sz:[[p.id,'elfmeter',0]]});pruef(!p.mk.elfmeter,'Fehlerkonto: vier verschossene Elfmeter ohne Treffer kosten das Merkmal');
  p.mk.elfmeter=1;p.fk={elfmeter:100};F.lernenImSpiel({sz:[[p.id,'elfmeter',0]]});F.lernenImSpiel({sz:[[p.id,'elfmeter',1]]});F.lernenImSpiel({sz:[[p.id,'elfmeter',0]]});F.lernenImSpiel({sz:[[p.id,'elfmeter',0]]});
  pruef(!!p.mk.elfmeter,'Fehlerkonto: ein Treffer zwischendurch rettet das Merkmal',p.fk.elfmeter);
  const q=S.pl.find(x=>x.team>=0&&x.pos==='AB'&&!x.mk.ungestuem);q.lf=null;for(let i=0;i<10;i++)F.lernenImSpiel({sz:[[q.id,'rot',0]]});pruef(!!q.mk.ungestuem,'Lernen im Spiel: zehn Platzverweise machen ungestüm');}}

// 2. Saisons simulieren: Alterskurve, Gleichgewicht, Form, Talentgrenze, Formspirale
const start=new Map(),deltas={},niveau={1:[],2:[],3:[]},formWerte=[],formStark=[],formSchwach=[];let talentVerletzt=0;
const gruppe=a=>a<=19?'bis 19':a<=22?'20–22':a<=25?'23–25':a<=28?'26–28':a<=30?'29–30':a<=32?'31–32':a<=34?'33–34':'ab 35';
const ZIEL={'bis 19':4.2,'20–22':2.6,'23–25':1.0,'26–28':0,'29–30':-0.5,'31–32':-1.4,'33–34':-2.5,'ab 35':-3.4};
function merken(S){start.clear();S.pl.forEach(p=>{if(p.team>=0)start.set(p.id,{str:p.str,age:p.age,pot:Math.max(p.pot,p.str),pos:p.pos});});}
const abbauTW=[],abbauMF=[],staerkenJeSpieler=[];
const {W,F,S:Send}=saisons({n:N,seed:SEED,verein:6,beiSaisonstart:merken,beiSaisonende:(S,FX)=>{
  // Die Alterstabelle gilt für Mittelfeldspieler (Positionsalter = Alter). Torhüter und Abwehr bauen später ab, Stürmer früher.
  {const pl=S.pl.filter(p=>p.team>=0),RP=FX.__W.ev('RP');staerkenJeSpieler.push(pl.reduce((n,p)=>n+Object.keys(p.mk||{}).filter(k=>!RP.merkmale[k].schwaeche).length,0)/pl.length);}
  S.pl.forEach(p=>{const a=start.get(p.id);if(!a||p.team<0)return;if(a.pos==='MF')(deltas[gruppe(a.age)]=deltas[gruppe(a.age)]||[]).push(p.str-a.str);
    if(a.age>=33){if(a.pos==='TW')abbauTW.push(p.str-a.str);if(a.pos==='MF')abbauMF.push(p.str-a.str);}if(p.str>Math.max(a.pot,p.pot)+0.001)talentVerletzt++;formWerte.push(p.form);});
  [1,2,3].forEach(lg=>{const ids=S.teams.filter(t=>t.lg===lg).map(t=>t.id);const m=ids.map(id=>{const s=S.pl.filter(p=>p.team===id).map(p=>p.str).sort((a,b)=>b-a).slice(0,14);return s.reduce((x,y)=>x+y,0)/Math.max(1,s.length);});niveau[lg].push(m.reduce((x,y)=>x+y,0)/m.length);});
  // Formspirale: Haben die stärksten Kader automatisch bessere Form? (Der Meister selbst ist durch Glück ausgewählt und taugt nicht als Maß.)
  const lvl=S.teams.filter(t=>t.lg===1).map(t=>{const sq=S.pl.filter(p=>p.team===t.id);const top=sq.map(p=>p.str).sort((a,b)=>b-a).slice(0,14);return{id:t.id,l:top.reduce((a,b)=>a+b,0)/top.length,f:sq.filter(p=>p.apps>=10)};}).sort((a,b)=>b.l-a.l);
  const fs=g=>{const l=g.flatMap(x=>x.f);return l.reduce((a,p)=>a+p.form,0)/Math.max(1,l.length);};formStark.push(fs(lvl.slice(0,4)));formSchwach.push(fs(lvl.slice(-4)));
  }});
console.log(`\n${N} Saisons simuliert in ${((Date.now()-t0)/1000).toFixed(1)} s`);
for(const g of Object.keys(ZIEL)){const d=deltas[g]||[];if(d.length<25){console.log(`– ${g}: zu wenige Spieler (${d.length})`);continue;}
  const m=d.reduce((a,b)=>a+b,0)/d.length;pruef(Math.abs(m-ZIEL[g])<=0.6,`Alterskurve ${g} (Ziel ${ZIEL[g]>0?'+':''}${ZIEL[g]} ±0,6, n=${d.length})`,(m>0?'+':'')+f2(m));}
const mittel=a=>a.reduce((x,y)=>x+y,0)/Math.max(1,a.length);
pruef(abbauTW.length<5||mittel(abbauTW)>mittel(abbauMF),'Torhüter ab 33 bauen langsamer ab als Mittelfeldspieler',`TW ${f2(mittel(abbauTW))}, MF ${f2(mittel(abbauMF))}`);
// 2. und 3. Liga: Startstärke, Nachwuchs und Auffüllen der Kader kalibrieren K08 und K32. Bis dahin weitere Spanne (die 2. Liga startet etwa einen Punkt unter ihrem Gleichgewicht).
// Seit Lauf 31 (T28.1): ohne die erste Saison (niveau[lg][0] ist der Stand nach Saison 1). Alle drei Ligen steigen von den Startdaten in die ersten Saisons und bleiben dann stehen (Läufe 29 bis 31), das ist Einschwingen, keine Drift.
[1,2,3].forEach(lg=>{const v0=niveau[lg],v=v0.length>2?v0.slice(1):v0;if(v.length<2)return;const span=Math.max(...v)-Math.min(...v),gr=lg===3?2.5:lg===2?2:1.5;pruef(span<=gr,`Gleichgewicht ${lg}. Liga: Schnitt der besten 14 schwankt nach der ersten Saison höchstens ${gr}`,v0.map(f1).join(' → '));});
const fIn=formWerte.filter(x=>x>=7&&x<=13).length/formWerte.length,fEx=formWerte.filter(x=>x<=4||x>=16).length/formWerte.length;
pruef(fIn>=0.6&&fIn<=0.85,'Form: 60–85 % zwischen 7 und 13',(fIn*100).toFixed(0)+' %');
pruef(fEx<=0.05,'Form: höchstens 5 % bei ≤ 4 oder ≥ 16',(fEx*100).toFixed(1)+' %');
const mS=formStark.reduce((a,b)=>a+b,0)/formStark.length,mW=formSchwach.reduce((a,b)=>a+b,0)/formSchwach.length;
pruef(Math.abs(mS-mW)<=1.5,'Keine Formspirale: die vier stärksten Kader der 1. Liga haben im Schnitt höchstens 1,5 mehr Form als die vier schwächsten',`stark ${f1(mS)}, schwach ${f1(mW)}`);
// Seit U9c kann ein Schub das Talent während der Saison heben (K08 §5.3). Verglichen wird deshalb mit dem höheren Wert aus Saisonbeginn und Saisonende.
pruef(talentVerletzt===0,'Niemand überschreitet sein Talent (ein Schub darf es heben)',talentVerletzt);
if(staerkenJeSpieler.length>=2){const sp=Math.max(...staerkenJeSpieler)-Math.min(...staerkenJeSpieler);pruef(sp<=0.4,'Merkmale stabil: Stärken je Spieler schwanken über die Saisons höchstens um 0,4',staerkenJeSpieler.map(f2).join(' → '));}
// K03d. Integration und Deutsch (K03 §5.5): Der Startkader hat keinen Wert (gilt 100). Neuzugang: deutschsprachig 70, sonst 35, ± 15 je 10 Punkte Anpassungsfähigkeit,
//       nicht nach der eigenen Leihe. Je Woche 3 bis 8 mehr, mit Einsatz mindestens basis + einsatz; bei 100 fällt der Wert weg. Deutsch steigt bei Fremdsprachigen.
//       Wirkung im Spiel nur mit Schalter: aus ist der Zustand gleich, an × (0,92 + 0,08 × Integration).
{const {W,F}=neueWelt();F.buildWorld(1);const S=W.S,ev=W.ev;S.my=0;S.phase='play';const I=ev('RP').integration,dv=ev('deutschVon');
  const leer=S.pl.filter(p=>p.team>=0).every(p=>p.int==null),dt=S.pl.find(p=>p.team>=0&&p.team<1000&&dv(p)>=100),fr=S.pl.find(p=>p.team>=0&&p.team<1000&&dv(p)<100);
  dt.ch.anp=10;fr.ch.anp=20;delete fr.de; /* wie ein Neuzugang aus dem Ausland, seit FL4 haben Startkader schon p.de */F.integrationStart(dt);F.integrationStart(fr);const start=dt.int===I.start.deutsch&&fr.int===I.start.fremd+I.start.anpassung&&fr.de===I.deutsch.start&&dt.de==null;
  const i0=fr.int,de0=fr.de;fr.apps=(fr.intA||0)+1;F.integrationWoche(fr);const plus=fr.int-i0,woche=plus>=I.woche.basis+I.woche.einsatz&&plus<=I.woche.max&&fr.de>de0;
  fr.int=98;F.integrationWoche(fr);const voll=fr.int==null;
  delete dt.int;F.neuzugang(dt,dt.team,true);const leihe=dt.int==null;
  fr.int=35;const z=ev('zustand'),Z=ev('RP').zustand,zAus=z(fr),zOhne=(()=>{const x=fr.int;delete fr.int;const r=z(fr);fr.int=x;return r;})();I.wirkung.an=true;const zAn=z(fr);I.wirkung.an=false;
  const wirkung=Math.abs(zAus-zOhne)<1e-12&&Math.abs(zAn-Math.min(Z.max,Math.max(Z.min,zOhne/1*(I.wirkung.min+(1-I.wirkung.min)*0.35))))<0.02;
  pruef(leer&&start&&woche&&voll&&leihe&&wirkung,'Integration und Deutsch: Start nach Sprache und Anpassungsfähigkeit, Anstieg je Woche, Wirkung nur mit Schalter',
    `Startkader leer ${leer}, Start ${dt.int}/${I.start.deutsch} und ${I.start.fremd+I.start.anpassung}, Woche +${plus} (Deutsch ${de0} → ${fr.de}), voll ${voll}, Leihe ${leihe}, Wirkung ${wirkung} (${zAus.toFixed(3)} / ${zAn.toFixed(3)})`);}

// Prüfung FK4, FK5, FK6: Fremdsprachige im Startkader gelten mit deutsch.kader (seit FL4 schon beim Aufbau gesetzt; ohne p.de, alter Spielstand, ebenso) und lernen
//       weiter, im Ausland (S.ausland.pl, FL7) nicht; nach einer Leihe gilt der alte Stand wieder (angekommen bleibt angekommen); Vereinslose, die kaderAuffuellen holt,
//       bekommen Integration, seit FL5 auch die dort erzeugten Spieler.
{const {W,F}=neueWelt();F.buildWorld(1);const S=W.S,ev=W.ev;S.my=0;S.phase='play';const I=ev('RP').integration,dv=ev('deutschVon'),akt=ev('aktiv');
  const fr=S.pl.find(p=>p.team>=0&&p.team<1000&&p.int==null&&dv(p)<100),gesetzt=!!fr&&fr.de===I.deutsch.kader;if(fr)delete fr.de;const kader=!!fr&&dv(fr)===I.deutsch.kader;
  if(fr)F.integrationWoche(fr);const lernt=!!fr&&fr.de>I.deutsch.kader&&fr.int==null;
  const au=((S.ausland&&S.ausland.pl)||[]).find(p=>p.de==null&&dv(p)<100);let ausl=true;if(au){F.integrationWoche(au);ausl=au.de==null&&dv(au)===I.deutsch.start;}
  const q=S.pl.find(p=>p.team>=0&&p.team<1000&&p.team!==S.my&&p.int==null&&!p.leihe),von=q.team,b=S.teams.find(t=>t.id!==von&&t.id!==S.my&&akt(t));
  q.leihe={von,anteil:1,rolle:'rotation',rueckruf:false,option:0,start:0};q.team=b.id;F.neuzugang(q,b.id);const geliehen=q.int!=null&&q.leihe.i0===null;
  F.leiheEnde();const zurueck=q.team===von&&!q.leihe&&q.int==null;
  const RS=ev('RS'),fa=S.pl.find(p=>p.team===-1&&p.pos in RS.kaderSoll);let auff=true;
  if(fa){const t=S.teams.find(x=>x.id!==S.my&&akt(x)),ks=RS.kaderSoll,ch=RS.vereinslosChance,vor=new Set(ev('squad')(t.id).map(p=>p.id));
    RS.kaderSoll={[fa.pos]:ev('squad')(t.id).filter(p=>p.pos===fa.pos).length+1};RS.vereinslosChance=1;F.kaderAuffuellen(t,99);RS.kaderSoll=ks;RS.vereinslosChance=ch;
    const neu=ev('squad')(t.id).filter(p=>!vor.has(p.id));auff=neu.length===1&&neu[0].int!=null;}
  /* FN10: auch ein erzeugter Spieler (kein Vereinsloser, Chance 0) bekommt eine Integration (FL5) */
  let erzeugt=true;{const t=S.teams.find(x=>x.id!==S.my&&akt(x)),ks=RS.kaderSoll,ch=RS.vereinslosChance,vor=new Set(ev('squad')(t.id).map(p=>p.id));
    RS.kaderSoll={ST:ev('squad')(t.id).filter(p=>p.pos==='ST').length+1};RS.vereinslosChance=0;F.kaderAuffuellen(t,70);RS.kaderSoll=ks;RS.vereinslosChance=ch;
    const neu=ev('squad')(t.id).filter(p=>!vor.has(p.id));erzeugt=neu.length===1&&neu[0].int!=null&&neu[0].team===t.id;}
  pruef(!!fr&&gesetzt&&kader&&lernt&&ausl&&!!au&&geliehen&&zurueck&&auff&&erzeugt,'Integration: Deutsch im Startkader, Rückkehr aus der Leihe, Vereinslose und erzeugte Spieler beim Auffüllen',
    `Startkader ${fr?dv(fr):'-'} (beim Aufbau gesetzt ${gesetzt}, lernt ${lernt}), Ausland ${au?ausl:'kein Spieler gefunden'}, Leihe ${geliehen}/${zurueck}, Auffüllen ${auff}, erzeugt ${erzeugt}`);}

// Prüfung FL3, FN10: Joker belegt keinen Platz für Stärken (lernbar zählt ihn nicht, er ist auch bei vollen Plätzen lernbar) und ist auf der Spielerkarte sichtbar.
{const {W,F}=neueWelt();F.buildWorld(1);const S=W.S,ev=W.ev,RP=ev('RP'),lb=ev('lernbar'),sm=ev('sichtbareMerkmale'),pl=ev('platzStaerken');
  const p=S.pl.find(x=>x.team>=0&&x.pos==='ST'&&x.age<=30),mk0=p.mk,an=m=>RP.merkmale[m]&&!RP.merkmale[m].schwaeche&&RP.merkmale[m].g.includes(p.pos)&&!(RP.merkmale[m].bis&&p.age>RP.merkmale[m].bis);
  const andere=RP.merkmaleWirksam.filter(m=>m!=='joker'&&an(m)),n=pl(p);let ok=andere.length>n,frei=false,voll=false,sicht=false;
  if(ok){p.mk={joker:1};andere.slice(0,n-1).forEach(m=>{p.mk[m]=1;});frei=lb(p,andere[n]);sicht=sm(p).includes('joker');
    p.mk={};andere.slice(0,n).forEach(m=>{p.mk[m]=1;});voll=lb(p,'joker')&&!lb(p,andere[n]);}
  p.mk=mk0;
  pruef(ok&&frei&&voll&&sicht,'Joker: belegt keinen Platz für Stärken, bei vollen Plätzen lernbar, sichtbar',`Plätze ${n}, mit Joker noch frei ${frei}, voll und Joker lernbar ${voll}, sichtbar ${sicht}`);}

// K05f. Joker lernen (K03 §5.6, K05c): Ein Eingewechselter, der trifft, bekommt Fortschritt zum Merkmal Joker (Szene joker), wer von Beginn an spielt, nicht. Nur Mittelfeld und Sturm.
{const {W,F}=neueWelt();F.buildWorld(1);const S=W.S,ev=W.ev;S.my=0;S.phase='play';const J=ev('RP').lernenSpiel.szenen.joker,mk=ev('hatMk');
  const [a,b]=S.pl.filter(p=>p.team>=0&&p.team<1000&&(p.pos==='ST'||p.pos==='MF')&&!mk(p,'joker')&&!(p.lf&&p.lf.joker)&&!(p.ls&&p.ls.k==='joker')&&ev('lernbar')(p,'joker'));
  F.lernenImSpiel({sz:[],ev:[{t:'G',s:0,p:a.id},{t:'G',s:0,p:b.id},{t:'G',s:0,p:a.id}],ein:[[a.id],[]]});
  const ok=!!a&&(a.lf&&a.lf.joker)===J.ja&&!(b.lf&&b.lf.joker);
  pruef(ok,'Joker lernen: Tor nach Einwechslung zählt einmal je Spiel, von Beginn an nicht',`eingewechselt ${a&&a.lf&&a.lf.joker}, Startelf ${b&&b.lf&&b.lf.joker}`);}

// K03g. Eigenschaft entdeckt (K03 §8): In der Woche, in der der Co-Trainer einen Spieler kennt (wiv = ekw), eine gebündelte Meldung mit seinen Eigenschaften;
//       vorher und danach nicht, ohne bekannte Eigenschaft nicht.
{const {W,F}=neueWelt();F.buildWorld(1);const S=W.S,ev=W.ev;S.my=0;S.phase='play';const sq=ev('squad')(0),[p,q]=sq,RPe=ev('RP').eigenschaften,n=()=>S.news.filter(x=>String(x.t).startsWith('Der Co-Trainer kennt jetzt')).length;
  sq.forEach(x=>{x.ekw=5;x.wiv=0;});p.eig=['hitzkopf'];q.eig=[];p.wiv=4;F.eigenschaftenEntdecktWoche();const vorher=n()===0;p.wiv=5;q.wiv=5;F.eigenschaftenEntdecktWoche();
  const t=String((S.news.find(x=>String(x.t).startsWith('Der Co-Trainer kennt jetzt'))||{}).t||''),jetzt=n()===1&&t.includes(p.n)&&t.includes(RPe.hitzkopf.name)&&!t.includes(q.n);
  p.wiv=6;q.wiv=6;F.eigenschaftenEntdecktWoche();const danach=n()===1;
  pruef(vorher&&jetzt&&danach,'Eigenschaft entdeckt: eine Meldung in der Woche, in der der Co-Trainer den Spieler kennt',`vorher ${vorher}, jetzt ${jetzt} („${t}“), danach ${danach}`);}

console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
