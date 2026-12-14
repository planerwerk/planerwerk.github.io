// Wiederholbarkeit in einer Seite, Teil im Browser (K33, Prüfungen JM und JN). Läuft in der Seite: await pg.evaluate(require('./seed-seite'),{bis:70,halt:33}).
// Liefert {log, probleme}. Ergänzt tests/seed.js (dort mit Neuladen der Seite): Hier bleibt die Seite stehen, also zählt auch, was Module zwischen zwei Spielen
// behalten. Gleicher Seed und gleiche Eingaben müssen denselben Verlauf ergeben:
// - nach „Neues Spiel“ ohne Neuladen (Lauf B),
// - nach Speichern und Laden mit loadLocal (Lauf D, wie „Weiterspielen“),
// - nach Übernehmen einer Kopie mit spielstandUebernehmen (Lauf E, wie Datei, Platz oder Text-Code).
// Ein anderer Seed muss einen anderen Verlauf ergeben (Lauf C). Der bisherige Spielstand der Seite kommt am Ende zurück.
module.exports=async(o={})=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},t0=Date.now(),BIS=o.bis||70,HALT=o.halt||33; /* wie tests/seed.js; in Edge etwa 75 s */
  const k=REGELN.spielstand.schluessel,altS=S,altRoh=platzRoh(k),altTab=TAB,altPlatz=PLATZ_J; /* roh, auch gepackt */
  const exp=()=>{if(typeof experimenteAnwenden==='function')experimenteAnwenden();}; /* Schalter „Neue Regeln ausprobieren“ gehören zum Spielstand (Prüfung JP3) */
  // Feste Abfolge wie tests/seed.js
  const LAUF=({seed,bis,von})=>{if(!von){buildWorld(seed);S.my=6;S.mgr='Seed';exp();setTarget();sponsOffers();S.lineup=bestXI(6,myT().form);vertragNeu(6);S.__halt=0;}
    while(S.__halt<bis){const h=S.__halt++;
      if(h===2&&S.sponsOffers)pickSponsor(1);
      if(h===4){setForm('4-3-3');setTac('O');setVorlage('aufbau');loan(5);startBuild('cap');}
      if(h===9){const fa=S.pl.filter(p=>p.team===-1).sort((a,b)=>b.str-a.str||a.id-b.id)[0];if(fa){openP(fa.id);offer(fa.id);closeOv();}}
      if(h===14&&S.offers.length)acceptOffer(0);
      if(S.phase==='end'){if(S.fired)takeJob(S.jobs[0]);sommerpause();continue;}
      if(S.fired)takeJob(S.jobs[0]);
      if(heuteMeinSpiel())tagesSpiele(S.tag);
      weiter();}
    const c=JSON.parse(JSON.stringify(S));delete c.evGes;delete c.lpEr;return JSON.stringify(c);};
  const info=s=>{const x=JSON.parse(s);return `Saison ${x.season}, Tag ${x.tag}, Konto ${Math.round(x.teams[x.my].cash)}, Zufall ${x.zufall.join('/')}`;};
  const unterschied=(a,b)=>{const x=JSON.parse(a),y=JSON.parse(b),l=[];for(const n of new Set([...Object.keys(x),...Object.keys(y)]))if(JSON.stringify(x[n])!==JSON.stringify(y[n]))l.push(n);return l.slice(0,8).join(', ');};
  const gleich=(a,b,text)=>{if(a===b)L.push('gleich: '+text);else note(`${text}: anderer Verlauf (anders in ${unterschied(a,b)})`);};
  try{
    const A=LAUF({seed:777,bis:BIS});L.push('Lauf A, Seed 777: '+info(A));
    gleich(A,LAUF({seed:777,bis:BIS}),'Lauf B, neues Spiel ohne Neuladen');
    if(LAUF({seed:778,bis:BIS})===A)note('Lauf C: Seed 778 ergibt denselben Verlauf wie 777');else L.push('anders: Lauf C, Seed 778');
    LAUF({seed:777,bis:HALT});save();if(SPEICHER_TIMER)speicherJetzt();S=null;loadLocal();closeOv();
    if(!S)note('Lauf D: loadLocal lädt den eben gespeicherten Stand nicht');else gleich(A,LAUF({seed:0,bis:BIS,von:1}),`Lauf D, Speichern und loadLocal nach Halt ${HALT}`);
    LAUF({seed:777,bis:HALT});spielstandUebernehmen(JSON.parse(JSON.stringify(S)));closeOv();
    gleich(A,LAUF({seed:0,bis:BIS,von:1}),`Lauf E, spielstandUebernehmen nach Halt ${HALT}`);
  }catch(e){note('Fehler: '+e.message);}
  finally{try{clearTimeout(SPEICHER_TIMER);SPEICHER_TIMER=null;}catch(e){} /* Prüfung JP5: kein verspätetes Speichern der Testwelt */
    try{if(altRoh!=null&&altRoh!=='null')platzRohZurueck(k,altRoh);else platzWeg(k);}catch(e){}
    try{closeOv();if(altS){S=altS;if(typeof standGewechselt==='function')standGewechselt();STAB_IX=null;reindex();exp();TAB=altTab;PLATZ_J=altPlatz;render();}
      else{S=null;if(typeof standGewechselt==='function')standGewechselt();PIX=new Map();renderStart();} /* Prüfung JP4: vom Startbildschirm aus kein Testspiel stehen lassen */}catch(e){note('Der bisherige Spielstand kommt nicht zurück: '+e.message);}}
  L.push(`${((Date.now()-t0)/1000).toFixed(0)} s`);
  return{log:L,probleme:P};};
