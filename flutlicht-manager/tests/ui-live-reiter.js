// Live-Spiel aus jedem Reiter (K35l W5l10 Nr. 6, Test 7 N187; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner),
// der Teil in der Seite (tests/live-seite.js) lief im Browser bei 1256 × 720, 1366 × 774 und 1113 × 626: grün. Gegenprobe mit zu hoher Kabine: 12 Meldungen.
// Je Fenstergröße und Reiter (Spiel, Wechsel, Taktik, Zurufe, Statistik, Konferenz) ein K.-o.-Spiel mit Gleichstand: Halbzeit, Verlängerung, Elfmeterschießen.
// Reiter Spiel vorn, Kabine oder Schützenwahl da, Eingriffe möglich, nichts rollt. Größen 1280 × 720, 1366 × 768, 1920 × 1080; das Handy (390 × 844 in K35l)
// fehlt, weil Flutlicht nur als Windows-App erscheint. Braucht Playwright. Aufruf: node tests/ui-live-reiter.js
(async()=>{
const T=await require('./ui-start')({name:'Livetest',verein:'SCF'}),pg=T.pg,log=[];
for(const [w,h] of [[1280,720],[1366,768],[1920,1080]]){await pg.setViewportSize({width:w,height:h});await pg.waitForTimeout(100);T.ort(`Live ${w}×${h}`);
  log.push(...await T.seite(require('./live-seite'),{groesse:`${w}×${h}`}));}
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
