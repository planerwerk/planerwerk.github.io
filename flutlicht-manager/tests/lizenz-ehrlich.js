// Lizenz ehrlich (K35l W5l10 Nr. 10, Test 7 N190; popolupo, 14.12.2026). Hier nicht mit Node gelaufen (kein Node.js auf dem Rechner), im Browser nachgestellt.
// Zwei Laufbahnen mit Lernstufen über zweieinhalb Saisons, jeden Tag das Lizenzfenster (showLizenz) gelesen:
//  A „fleißig“: Nach jedem Aufstieg erledigt der Trainer nach fünf Tagen alle Aufgaben der neuen Stufe (aufgabe), die Stufe hängt dann an Pflichtspielen und Saison.
//  B „nur Weiter“: keine Aufgabe, die Stufe kommt mit der Zeit.
// Geprüft: 1. Sind die Aufgaben geschafft und die Stufe noch nicht reif, sagt das Fenster, was fehlt (Pflichtspiele, frühestens ab Saison).
// 2. Sagt das Fenster „fehlen nur noch N Pflichtspiele, dann kommt die …“, kommt sie genau dann: nicht vorher (außer mit der Zeit) und am ersten Tag
//    ohne eigenes Spiel, nachdem die N Spiele gespielt sind. 3. Ohne Aufgaben kommt sie zur Zeit, die das Fenster nennt („Spätestens kommt die Lizenz …“), nicht später.
// Fand am 14.12.2026: Aufgaben geschafft, Spiele noch nicht, Saison noch nicht (B-Lizenz frühestens in der zweiten Saison) – das Fenster nannte nur die Spiele
// („dann kommt die …“), die Lizenz kam aber erst in der nächsten Saison. Behoben in js/lizenz.js.
// „Weiter“ geht hier nur einen Tag weit (haltGrund hält jeden Tag), damit jeder Tag ohne eigenes Spiel geprüft wird (REGELN ist eingefroren). Gespeichert wird nicht (save leer), das Fenster nur gelesen, wenn es etwas sagen muss.
// Aufruf: node tests/lizenz-ehrlich.js [Seed=5] [Verein=Bayern]. Nur Node.js, etwa 1 Minute (im Browser 84 s). Gegenprobe: Stufe nach Ablauf der Zeit nur jeden 7. Tag, 16 Funde.
const {neueWelt}=require('./sim');
const SEED=+(process.argv[2]||5),VEREIN_ARG=process.argv[3],probleme=[],t0=Date.now();
const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const text=h=>String(h||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
function laufbahn(fleissig){
  const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S,ev=W.ev,VEREIN=VEREIN_ARG!=null?+VEREIN_ARG:S.teams.findIndex(t=>t.sh==='FCB');S.my=VEREIN;S.mgr='Test';F.setTarget();F.lizenzStart(true);{const h=ev('haltGrund');W.ev('(f=>{haltGrund=f;})')(d=>h(d)||'Testschritt');W.ev('(f=>{save=f;})')(()=>{});}F.sponsOffers();S.lineup=F.bestXI(VEREIN,ev('myT()').form); /* Bayern: wird mit „nur Weiter“ nicht entlassen */
  const RLZ=ev('RLZ'),L=()=>S.lizenz,fehler=[],aufstiege=[];let behauptung=null,erledigtAm=null,reifTage=0,stufe=L().stufe,saisonen=0,saison=S.season;
  const fenster=()=>{F.showLizenz();const h=ev('ovEl').innerHTML;try{F.closeOv();}catch(e){}return text(h);};
  {const alt=F.lizenzAufstieg;W.ev('(f=>{lizenzAufstieg=f;})')(function(wie){aufstiege.push({von:L().stufe,spiele:L().spiele,wie,tag:S.tag,s:S.season});return alt.apply(this,arguments);});}
  for(let i=0;i<4000&&saisonen<3&&!S.fired;i++){ // höchstens drei Saisons (die letzte Stufe kommt spätestens im Januar der dritten)
    if(S.season!==saison){saison=S.season;saisonen++;}
    if(S.sponsOffers&&F.sponsorWaehlen)F.sponsorWaehlen(0);
    if(S.phase==='end'){F.sommerpause();F.weiter();continue;}
    if(ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);
    F.weiter();
    if(!L().an||L().stufe>=RLZ.namen.length)break;
    if(L().stufe!==stufe){const a=aufstiege[aufstiege.length-1];
      if(behauptung&&behauptung.stufe===stufe){if(a.wie!=='zeit'&&a.spiele<behauptung.nach)fehler.push(`Stufe ${stufe+1} kam nach ${a.spiele} Pflichtspielen, das Fenster sagte nach ${behauptung.nach}`);}
      stufe=L().stufe;behauptung=null;reifTage=0;erledigtAm=S.tag+5;continue;}
    if(fleissig&&(erledigtAm==null||S.tag>=erledigtAm)){const st=ev('aufstiegStand()');if(st)st.liste.forEach(x=>{if(!x.ok)F.aufgabe(x.k);});erledigtAm=Infinity;}
    const st=ev('aufstiegStand()');if(!st)continue;const t=st.aufgabenOk&&!st.reif?fenster():'',wann=`${ev('datumKurz')(S.tag)} ${S.season}, Stufe ${stufe}, ${st.spiele}/${st.A.spiele} Spiele`;
    // Reif (Aufgaben und Spiele, oder „Spätestens kommt die Lizenz …“ erreicht) und heute kein eigenes Spiel: lizenzTag lief im Tageswechsel, sie hätte kommen müssen.
    // Ein Tag Spielraum für den Saisonwechsel (der 1. Juli läuft ohne Tagesbeginn).
    reifTage=st.reif&&!(S.phase==='play'&&ev('meinSpiel(S.tag)'))?reifTage+1:0;
    if(reifTage>=2)fehler.push(`${wann}: Stufe ist reif${st.spaet?` (spätestens ${st.spaetText})`:''}, kam aber nicht`);
    if(st.aufgabenOk&&!st.reif){
      if(!/Aufgaben geschafft/.test(t))fehler.push(`${wann}: Aufgaben geschafft, Stufe nicht reif, Fenster sagt nicht, was fehlt`);
      if(!st.mindest&&!/Pflichtspiel/.test(t.split('Aufgaben geschafft')[1]||''))fehler.push(`${wann}: es fehlen Pflichtspiele, das Fenster nennt sie nicht`);
      if(!st.ab&&!(t.split('Aufgaben geschafft')[1]||'').includes(st.abText))fehler.push(`${wann}: es fehlt die Saison („${st.abText}“), das Fenster nennt sie nicht`);
      const m=/fehlen nur noch (\d+) Pflichtspiele?, dann kommt die/.exec(t);
      if(m){const nach=st.spiele+ +m[1];if(!behauptung||behauptung.stufe!==stufe||behauptung.nach!==nach)behauptung={stufe,nach,tag:S.tag};}
      // Spiele geschafft, kein eigenes Spiel heute, und das Fenster versprach genau das: dann hätte sie heute kommen müssen (lizenzTag läuft im Tageswechsel)
      if(behauptung&&behauptung.stufe===stufe&&st.spiele>=behauptung.nach&&!ev('meinSpiel(S.tag)'))fehler.push(`${wann}: Fenster versprach die Stufe nach ${behauptung.nach} Pflichtspielen, sie kam nicht`);}
  }
  return{fehler,aufstiege,stufe:L().stufe,tag:S.tag,season:S.season,fired:!!S.fired,datum:ev('datumKurz')(S.tag)};}
for(const [name,fl] of [['fleißig',true],['nur Weiter',false]]){const r=laufbahn(fl);
  console.log(`${name}: Stufe ${r.stufe} am ${r.datum} ${r.season}${r.fired?' (entlassen)':''}; Aufstiege: ${r.aufstiege.map(a=>`${a.von}→${a.von+1} ${a.wie} nach ${a.spiele} Spielen (${a.s})`).join(', ')}`);
  pruef(!r.fehler.length,`${name}: Lizenzfenster sagt, was fehlt, und die Stufe kommt, wann es das sagt`,r.fehler.length?`${r.fehler.length}× ${[...new Set(r.fehler)].slice(0,4).join(' | ')}`:null);
  if(r.fired)console.log(`  ${name}: entlassen, weniger Saisons geprüft`);else pruef(r.aufstiege.length>=2,`${name}: mindestens zwei Aufstiege in drei Saisons`,r.aufstiege.length);}
console.log(`\n${((Date.now()-t0)/1000).toFixed(1)} s`);
console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
