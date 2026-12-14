// Menge der Post (K35l W5l10 Nr. 9, Test 7 N191, Test 8 N204; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner),
// der Teil in der Seite (tests/post-seite.js) lief im Browser: Bayern ohne Lernstufen, ganze Saison nur mit „Weiter“. Vorher 15 Briefe in der letzten Woche
// (sechs einzelne Ehrungen, Relegation und Aufsteiger fremder Ligen), danach höchstens 10 je Woche und 175 je Saison. Dortmund mit Lernstufen: bis zur
// Entlassung im Februar höchstens 10 je Woche, hochgerechnet 196 je Saison.
// Eine Saison nur mit „Weiter“: je Woche höchstens 12 Briefe, keine doppelten, nichts, das nur unter Medien gehört; Briefe je Saison höchstens Richtwert × 1,3.
// Braucht Playwright. Aufruf: node tests/ui-post.js [Verein=FCB] [Lernstufen=0]
(async()=>{
const verein=process.argv[2]||'FCB',lern=process.argv[3]==='1',RICHTWERT={FCB:175,BVB:196}[verein]||190;
const T=await require('./ui-start')({name:'Posttest',verein,lern}),log=[`${verein}${lern?' mit Lernstufen':''}, Richtwert ${RICHTWERT} Briefe je Saison`];
T.ort('Post über eine Saison');log.push(...await T.seite(require('./post-seite'),{richtwert:RICHTWERT}));
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
