// Gesichter in Gesprächen (K35l W5l10 Nr. 4, Test 8 N196; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner),
// der Teil in der Seite (tests/gesichter-seite.js) lief im Browser: 9 Gesprächsfenster, rot wegen N196 (im Vertrag nach der Einigung steht das Gesicht
// des Spielers 134 px oberhalb des Bildes), bis W5l4 fertig ist.
// 1. Neues Spiel über den Einstieg; jedes Aufgehen-Fenster beim Start (Vorstand, Zielgespräch) zeigt ein Gesicht. 2. In der Seite: Spielergespräch, Haltung,
// Vertragsverlängerung, Sportchef, Spieler nach der Einigung, Vereinsloser, Sponsor, Pressekonferenz, Vorstand: Gesicht mindestens 40 px und zur Hälfte im Bild.
// Fenster 1280 × 720. Braucht Playwright. Aufruf: node tests/ui-gesichter.js
(async()=>{
const ohne=[];
const T=await require('./ui-start')({name:'Gesichtertest',verein:'SCF',beimAufgehen:async(pg)=>{
  const z=await pg.evaluate(()=>{const g=[...document.querySelectorAll('#ov .gs, #ov .vh-bild')].filter(x=>{const r=x.getBoundingClientRect();return r.width>=40&&r.top>=0&&r.bottom<=innerHeight;});return{n:g.length,t:(document.querySelector('#ov h2')||{textContent:''}).textContent.trim()};});
  if(!z.n)ohne.push(z.t);}});
const log=[`${T.aufgehen.length} Aufgehen-Fenster beim Start`];ohne.forEach(t=>T.note(`Aufgehen-Fenster „${t}“ ohne Gesicht im Bild`));
T.ort('Gesprächsfenster');log.push(...await T.seite(require('./gesichter-seite')));
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
