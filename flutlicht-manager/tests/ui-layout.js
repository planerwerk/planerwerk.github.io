// Layout überall (K35l W5l10 Nr. 7; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner), der Teil in der Seite
// (tests/layout-seite.js) lief im Browser bei 1256 × 720, 1280 × 900, 1366 × 774 und 1920 × 1080: 22 Ansichten, 84 Zustände, grün.
// Gegenprobe mit gekürzten Überschriften und zu hoher Seite: 159 Meldungen.
// Jede Ansicht mal jeder Unterreiter mal vier Fenstergrößen (1280 × 720, 1280 × 900, 1366 × 768, 1920 × 1080): die Seite rollt nicht als Ganzes,
// nichts läuft quer über, kein Text abgeschnitten ohne Tooltip. Seit der Android-App (29.12.2026) auch das Handy (412 × 915): dort darf die Seite rollen, dafür keine gequetschten Spalten.
// Ergänzt ui-bedienung (dort eine Größe und alle Knöpfe). Braucht Playwright. Aufruf: node tests/ui-layout.js
(async()=>{
const T=await require('./ui-start')({name:'Layouttest',verein:'SCF'}),pg=T.pg,log=[];
for(const [w,h] of [[1280,720],[1280,900],[1366,768],[1920,1080],[412,915]]){await pg.setViewportSize({width:w,height:h});await pg.waitForTimeout(100);T.ort(`Layout ${w}×${h}`);
  log.push(...await T.seite(require('./layout-seite'),{groesse:`${w}×${h}`}));}
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
