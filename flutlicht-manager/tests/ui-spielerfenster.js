// Spielerfenster mit Akte und Handlung (Test 6 N179, W5k7; der Teil in der Seite tests/spielerfenster-seite.js ist von popolupo, 15.12.2026, lief bisher nur von Hand).
// Startet ein neues Spiel und prüft in der Seite: Fensterhöhe des fremden und des eigenen Spielers, Angebot ohne Klick sichtbar, Ablöse und Vertrag nebeneinander.
// Fenster 1280 × 860 (wie die App). Braucht Playwright. Aufruf: node tests/ui-spielerfenster.js [Verein=SCF]
(async()=>{
const T=await require('./ui-start')({name:'Spielerfenstertest',verein:process.argv[2]||'SCF',breite:1280,hoehe:860});
T.ort('Spielerfenster');const log=await T.seite(require('./spielerfenster-seite'));
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
