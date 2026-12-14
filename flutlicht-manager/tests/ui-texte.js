// Texte (K35l W5l10 Nr. 11; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner), der Teil in der Seite
// (tests/texte-seite.js) lief im Browser (Freiburg, am ersten Tag und am Tag 60): 22 Ansichten, rund 30 Fenster, 186 bis 189 Zustände, grün.
// Gegenprobe mit einem Absatz voller Fehler im Kader: alle fünf Arten gefunden.
// Jede Ansicht, jeder Unterreiter, jedes Fenster aus Ansichten und Kopf und die Teile darin, zweimal: am ersten Tag und nach acht Wochen Saison (dann gibt es
// Tabellen, Verletzte, Angebote). Kein „undefined“, „NaN“, „Infinity“, „[object“, kein doppeltes Leerzeichen, keine englischen Reste, Geld immer mit Einheit.
// Ergänzt tests/ansichten-rauch.js (ohne Browser, nur „undefined“ und „NaN“ im HTML). Braucht Playwright. Aufruf: node tests/ui-texte.js [Verein=SCF]
(async()=>{
const verein=process.argv[2]||'SCF',T=await require('./ui-start')({name:'Texttest',verein}),pg=T.pg,log=[];
T.ort('Texte am ersten Tag');log.push(...await T.seite(require('./texte-seite')));
await pg.evaluate(()=>{for(let i=0;i<80&&S.tag<60&&S.phase==='play'&&!S.fired;i++){if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();S.auf=[];weiter();}closeOv();render();});
T.ort('Texte nach acht Wochen');log.push(...await T.seite(require('./texte-seite')));
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
