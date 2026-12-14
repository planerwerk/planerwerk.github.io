// Live-Spiel (K05 §10): Eingriffe wirken, sind aber begrenzt. Computer-Wechsel wie in der Bundesliga. Nachspielen mit denselben Eingriffen ergibt dasselbe Spiel.
// Alle Vergleiche mit denselben Zufallsströmen (gleiches Spiel, nur der Eingriff unterscheidet sich). Aufruf: node tests/live.js [Durchgänge=150] [Seed=5]. Nur Node.js.
const {neueWelt}=require('./sim');
const N=+(process.argv[2]||150),SEED=+(process.argv[3]||5),probleme=[],t0=Date.now();
const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const pc=x=>(x*100).toFixed(1)+' %',f2=x=>x.toFixed(2),vz=x=>(x>=0?'+':'')+x.toFixed(2);
const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S;S.my=-9;
const spielAnlegen=W.ev('spielAnlegen');W.__setLive=v=>W.ev('(v=>{LIVE=v;})')(v);
const kader=id=>S.pl.filter(p=>p.team===id);
const niveau=id=>{const s=kader(id).map(p=>p.str).sort((a,b)=>b-a).slice(0,14);return s.reduce((a,b)=>a+b,0)/s.length;};
const L1=S.teams.filter(t=>t.lg===1).map(t=>t.id).sort((a,b)=>niveau(b)-niveau(a));
const X=L1[8],gegner=L1.filter(id=>id!==X);
// Ein Spiel bis zum Ende, eingriff(G) wird vor jeder Minute aufgerufen. Gibt das Ergebnis aus Sicht von X zurück.
function spiel(h,a,r,eingriff,auto){S.season=7000+r;S.tag=3;const G=spielAnlegen(h,a,{auto});while(!G.ende){if(eingriff)eingriff(G);G.minute();}return G;}
const punkte=(G,s)=>{const d=G.sc[s]-G.sc[1-s];return d>0?3:d===0?1:0;};

// 1. Computer-Wechsel: im Schnitt 4–5 je Team und Spiel, die meisten zwischen der 55. und 85. Minute
{let n=0,w=0,spaet=0;for(let r=0;r<N;r++)for(const g of gegner.slice(0,6)){const G=spiel(X,g,r);n+=2;G.wechsel.forEach(x=>{w++;if(x.m>=55&&x.m<=85)spaet++;});}
  pruef(w/n>=4&&w/n<=5,'Computer-Wechsel: 4–5 je Team und Spiel',f2(w/n));pruef(spaet/w>=0.7,'Computer-Wechsel: mindestens 70 % zwischen der 55. und 85. Minute',pc(spaet/w));}

// 2. Eingriff wirkt: X liegt in der 70. Minute 0:1 (oder mit einem Tor) zurück. „Sehr offensiv“ gegenüber „nichts tun“:
//    Chance auf mindestens einen Punkt +3 bis +8 Prozentpunkte, Gefahr eines weiteren Gegentors ebenfalls höher
{let n=0,punktA=0,punktB=0,gegA=0,gegB=0;
  for(let r=0;r<N*3;r++)for(const g of gegner){
    // Stand nach 70 Minuten (dieselben Ströme wie im ganzen Spiel)
    const bis70=(()=>{S.season=7000+r;S.tag=3;const G=spielAnlegen(X,g,{auto:[false,true]});while(G.m<70)G.minute();return[G.sc[0],G.sc[1]];})();
    if(bis70[0]-bis70[1]!==-1)continue;n++;
    const A=spiel(X,g,r,null,[false,true]),B=spiel(X,g,r,G=>{if(G.m===70)G.taktik(0,{tac:'SO'});},[false,true]);
    if(punkte(A,0)>=1)punktA++;if(punkte(B,0)>=1)punktB++;if(A.sc[1]>bis70[1])gegA++;if(B.sc[1]>bis70[1])gegB++;}
  const dP=(punktB-punktA)/n,dG=(gegB-gegA)/n;
  pruef(dP>=0.03&&dP<=0.08,`Eingriff wirkt: „sehr offensiv“ bei Rückstand mit einem Tor in der 70. Minute bringt 3–8 Prozentpunkte mehr Chance auf einen Punkt (n=${n})`,`${pc(punktA/n)} → ${pc(punktB/n)}`);
  pruef(dG>0,'Eingriff hat einen Preis: die Gefahr eines weiteren Gegentors steigt',`${pc(gegA/n)} → ${pc(gegB/n)}`);}

// 3. Zurufe begrenzt: dauerndes Rufen bringt über eine Saison höchstens 1 Punkt mehr als nie zu rufen
{const muster={'alle 10 Minuten':G=>G.m%10===0&&G.m>0&&G.m<90,'alle 16 Minuten':G=>G.m%16===0&&G.m>0&&G.m<90};
  const basis=(()=>{let p=0;for(let r=0;r<N;r++)for(const g of gegner){p+=punkte(spiel(X,g,r,null,[false,true]),0);p+=punkte(spiel(g,X,r,null,[true,false]),1);}return p/N;})();
  for(const [name,wann] of Object.entries(muster)){let p=0;
    for(let r=0;r<N;r++)for(const g of gegner){p+=punkte(spiel(X,g,r,G=>{if(wann(G))G.zuruf(0,'druck');},[false,true]),0);p+=punkte(spiel(g,X,r,G=>{if(wann(G))G.zuruf(1,'druck');},[true,false]),1);}
    const d=p/N-basis;pruef(d<=1,`Zurufe begrenzt: „Druck machen“ ${name} bringt höchstens 1 Punkt pro Saison`,vz(d));}}

// 4. Ansprache begrenzt: die passende Halbzeitansprache gegenüber „schweigen“ höchstens +0,05 Punkte je Spiel
{let pA=0,pB=0,n=0;const passend=(G,s)=>{const d=G.sc[s]-G.sc[1-s];return d>0?'loben':d<0?'fordern':'motivieren';};
  for(let r=0;r<N;r++)for(const g of gegner){n++;pA+=punkte(spiel(X,g,r,G=>{if(G.m===45)G.ansprache(0,'schweigen');},[false,true]),0);
    pB+=punkte(spiel(X,g,r,G=>{if(G.m===45)G.ansprache(0,passend(G,0));},[false,true]),0);}
  const d=(pB-pA)/n;pruef(d>=0&&d<=0.05,'Ansprache begrenzt: passende Ansprache bringt 0 bis +0,05 Punkte je Spiel',vz(d));}

// 5. Nachspielen: gleiches Spiel mit denselben Eingriffen zweimal, und ohne Eingriffe gleich wie sim()
{let gleich=true;for(let r=0;r<20;r++){const g=gegner[r%gegner.length],e=G=>{if(G.m===30)G.zuruf(0,'ruhe');if(G.m===60)G.taktik(0,{tac:'O'});if(G.m===65&&G.bank[0].length)G.wechseln(0,G.Ss[0].xp[5].p.id,G.bank[0][1]);};
    const a=JSON.stringify(spiel(X,g,r,e,[false,true]).ergebnis()),b=JSON.stringify(spiel(X,g,r,e,[false,true]).ergebnis());if(a!==b)gleich=false;
    S.season=7000+r;S.tag=3;const c=JSON.stringify(F.sim(X,g)),d=JSON.stringify(spiel(X,g,r).ergebnis());if(c!==d)gleich=false;}
  pruef(gleich,'Nachspielen: dieselben Eingriffe ergeben dasselbe Spiel, ohne Eingriffe dasselbe wie sim()');}

// 6. Wechselregeln: höchstens 5 Wechsel in 3 Gelegenheiten, die Halbzeit zählt nicht
{S.season=7999;S.tag=3;const G=spielAnlegen(X,gegner[0],{auto:[false,false]});const xs=()=>G.Ss[0].xp.filter(x=>x.pos!=='TW'&&!G.raus.has(x.p.id)).map(x=>x.p.id);
  while(G.m<45)G.minute();const r1=G.wechseln(0,xs()[0],G.bank[0][1]).ok&&G.wechseln(0,xs()[1],G.bank[0][1]).ok;
  while(G.m<60)G.minute();const r2=G.wechseln(0,xs()[2],G.bank[0][1]).ok;while(G.m<70)G.minute();const r3=G.wechseln(0,xs()[3],G.bank[0][1]).ok;
  while(G.m<80)G.minute();const r4=G.wechseln(0,xs()[4],G.bank[0][1]).ok;const r5=G.wechseln(0,xs()[5],G.bank[0][1]);
  pruef(r1&&r2&&r3&&r4&&!r5.ok,'Wechselregeln: zwei in der Halbzeit plus drei Gelegenheiten erlaubt, ein sechster Wechsel nicht',r5.grund);}

// 6b. Elfmeterschießen (K05 §4.6): abwechselnd, die gewählte Reihenfolge gilt, Ende sobald entschieden
{let geprueft=0,ok=true,grund='';for(let r=0;r<400&&geprueft<20;r++){S.season=8000+r;S.tag=3;const G=spielAnlegen(X,gegner[r%gegner.length],{ko:1,auto:[false,true]});
    while(!G.ende&&!G.elf)G.minute();if(!G.elf)continue;geprueft++;const wunsch=G.elfmeterReihe[0].slice().reverse().filter(id=>G.Ss[0].xp.some(x=>x.p.id===id&&!G.off.has(id)));G.elfmeterReihe[0]=wunsch;
    while(!G.ende)G.minute();const E=G.ev.filter(e=>e.t==='E');
    if(E[0].p!==wunsch[0]){ok=false;grund='erster Schütze nicht der gewählte';}
    if(E.some((e,i)=>e.s!==i%2)){ok=false;grund='nicht abwechselnd';}
    const t=[0,0],n=[0,0];for(let i=0;i<E.length-1;i++){const e=E[i];n[e.s]++;if(e.tor)t[e.s]++;const rest=s0=>Math.max(0,5-n[s0]);if(n[0]<=5&&n[1]<=5&&(t[0]+rest(0)<t[1]||t[1]+rest(1)<t[0])){ok=false;grund='nicht abgebrochen, obwohl entschieden';}}
    if(!G.pen||G.pen[0]===G.pen[1]){ok=false;grund='ohne Sieger';}}
  pruef(ok&&geprueft>=10,`Elfmeterschießen: abwechselnd, gewählte Reihenfolge, Ende sobald entschieden (${geprueft} geprüft)`,grund||null);}

// 7. Automatische Halte (K05 §10): im Schnitt 3–6 pro Spiel bei Standardeinstellung (ohne Halbzeit), mit der Halte-Logik der Ansicht (js/live.js)
{let n=0,h=0;const halte=W.ev('liveHalte');for(let r=0;r<Math.ceil(N/3);r++)for(const g of gegner){S.season=7000+r;S.tag=3;const G=spielAnlegen(X,g,{auto:[true,true]});
    W.__setLive({G,s:0,evN:0,gewarnt:new Set()});while(!G.ende){G.minute();if(halte())h++;}n++;}
  pruef(h/n>=3&&h/n<=6,'Automatische Halte: im Schnitt 3–6 pro Spiel',f2(h/n));W.__setLive(null);}

// Prüfung EK7: Bei einer Kette von Wechseln (A raus für B, später B raus für C) haben alle drei in xpo die Position des Platzes. Vorher bekam A „ZM“.
{S.season=7100;S.tag=3;const G=spielAnlegen(X,gegner[0],{auto:[false,true]}),x=G.Ss[0].xp[5],pos=x.pos,a=x.p.id;
  while(G.m<30)G.minute();const b=G.bank[0][1],r1=G.wechseln(0,a,b).ok;while(G.m<60)G.minute();const c=G.bank[0][1],r2=r1&&G.wechseln(0,b,c).ok;while(!G.ende)G.minute();
  const xp=G.ergebnis().xpo[0],ps=id=>(xp.find(z=>z[0]===id)||[])[1];
  pruef(r1&&r2&&ps(a)===pos&&ps(b)===pos&&ps(c)===pos,'Kettenwechsel: alle drei mit der Position des Platzes',`${pos}: A ${ps(a)}, B ${ps(b)}, C ${ps(c)}`);}

// K05g. Ansprache wirkt (K05 §8): Nach „Fordern“ und einer zweiten Halbzeit, die um wirkt.ab Tore besser ist als die erste, Glaubwürdigkeit + wirkt.glaub und eine Meldung;
//       nach einer anderen Ansprache oder ohne Wende nichts.
{const {W:W2,F:F2}=neueWelt();F2.buildWorld(SEED);const S2=W2.S,ev=W2.ev,A=ev('RL').ansprache.wirkt,gl=ev('glaub'),aw=ev('anspracheWirkt');S2.my=6;
  const tore=[{t:'G',m:30,s:1},{t:'G',m:60,s:0},{t:'G',m:80,s:0}],L=(art,ev2)=>({ansprache:art,s:0,G:{ev:ev2}}),g0=gl();
  const wende=aw(L('fordern',tore))&&gl()===g0+A.glaub&&String(S2.news[0].t).startsWith('Die Ansprache hat gewirkt');const g1=gl();
  const andere=!aw(L('motivieren',tore))&&gl()===g1,ohne=!aw(L('fordern',[{t:'G',m:30,s:0},{t:'G',m:60,s:0}]))&&gl()===g1;
  const co=String(F2.liveWeiter).includes('if(!co)anspracheWirkt(L)')&&String(F2.liveWeiter).includes('S.live.anspCo'); /* FS4: nicht nach der Ansprache des Co-Trainers */
  pruef(wende&&andere&&ohne&&co,'Ansprache wirkt: nach „Fordern“ und einer Wende Glaubwürdigkeit und Meldung, sonst nichts, nicht beim Co-Trainer',`Wende ${wende}, andere Ansprache ${andere}, ohne Wende ${ohne}, Co-Trainer ausgeschlossen ${co}`);}

// Prüfung JO3: Scheitert die Vorbereitung des Spieltags (hier: Fehler beim Trainer vor dem eigenen Spiel), gilt der Tag nicht als gespielt.
// Vorher blieb S.gespielt stehen, „Weiter“ übersprang den Spieltag still, samt deinem Spiel. Eigene Welt, damit die obigen Prüfungen unberührt bleiben.
{const {W:W2,F:F2}=neueWelt();F2.buildWorld(SEED);const S2=W2.S;S2.my=0;S2.mgr='Test';const d=W2.ev('meineLigaspiele()')[0].tag;S2.tag=d;const vor=S2.gespielt;
  W2.ev('trainerVorSpiel=function(){throw new Error("Probe JO3")}');let fehler='';try{W2.ev('tagesSpieleVorbereiten')(d,true);}catch(e){fehler=e.message;}
  pruef(fehler==='Probe JO3'&&S2.gespielt===vor,'Scheitert die Vorbereitung des Spieltags, gilt er nicht als gespielt (Prüfung JO3)',`Fehler „${fehler}“, gespielt ${S2.gespielt} (vorher ${vor}, Spieltag ${d})`);
  // Prüfung JP1: Scheitert derselbe Tag ein zweites Mal, fällt er aus (sonst blockierte ein Fehler, der jedes Mal kommt, „Weiter“ für immer)
  let fehler2='',v=null;try{v=W2.ev('tagesSpieleVorbereiten')(d,true);}catch(e){fehler2=e.message;}const post=S2.news.some(n=>/fällt aus/.test(n.t||n.text||JSON.stringify(n)));
  pruef(!fehler2&&v&&!v.G&&v.out.list.length===0&&S2.gespielt===d&&post,'Zweiter Fehler am selben Spieltag: Er fällt aus, mit Meldung in der Post (Prüfung JP1)',`Fehler ${fehler2||'keiner'}, gespielt ${S2.gespielt}, Meldung ${post}`);}

// Prüfung JQ1: Ist der Spieltag schon eingetragen (Fehler im Abschluss, dann zweiter Klick auf „Sofort berechnen“ oder „Live“), wird er nicht noch einmal
// gerechnet, sondern es geht weiter wie früher. Vorher kamen Ergebnisse, Tabelle und Finanzen doppelt.
{const {W:W3,F:F3}=neueWelt();F3.buildWorld(SEED);const S3=W3.S;S3.my=0;S3.mgr='Test';const d=W3.ev('meineLigaspiele()')[0].tag;S3.tag=d;S3.phase='play';S3.gespielt=d;
  W3.ev(`__jq1=0;__jq1alt=tagesSpiele;tagesSpiele=function(x){if(x===${d})__jq1++;return __jq1alt(x);};__jq1v=tagesSpieleVorbereiten;tagesSpieleVorbereiten=function(a,b){if(a===${d})__jq1++;return __jq1v(a,b);}`);
  let fehler='',t1=0;try{F3.kickoffLive();t1=S3.tag;S3.tag=d;S3.gespielt=d;W3.ev('BUSY=false;CONF=null');F3.kickoff();}catch(e){fehler=e.message;}const n=W3.ev('__jq1'); /* nur Aufrufe für den schon eingetragenen Tag zählen */
  W3.ev('tagesSpiele=__jq1alt;tagesSpieleVorbereiten=__jq1v');
  pruef(!fehler&&n===0&&t1>d&&S3.tag>d,'Schon eingetragener Spieltag wird beim zweiten Anpfiff nicht noch einmal gerechnet (Prüfung JQ1)',`Aufrufe für Tag ${d}: ${n}, weiter nach Live ${t1}, nach Sofort ${S3.tag}${fehler?', Fehler '+fehler:''}`);}

console.log(`\nin ${((Date.now()-t0)/1000).toFixed(1)} s`);
console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
