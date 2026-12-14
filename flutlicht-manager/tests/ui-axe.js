// Zugänglichkeit überall (K35l W5l10 Nr. 12; popolupo, 14.12.2026). Hier nicht gelaufen (kein Node.js, kein axe-core auf dem Rechner). Der Teil in der Seite
// (tests/axe-seite.js) lief im Browser mit einem nachgebauten axe, der in jedem Fenster einen schweren Verstoß meldet: 22 Ansichten, 110 Zustände,
// alle 23 Zustände mit Fenster gemeldet, rund 20 s ohne die Zeit von axe.
// axe-core (WCAG 2.0 und 2.1, A und AA) auf jeder Ansicht und jedem Unterreiter, auf Spielersuche, Menü, Einstellungen und Lizenz mit ihren Teilen und auf
// der eigenen und einer fremden Spielerkarte. Schwere Verstöße (serious, critical) sind Probleme, leichtere stehen als Hinweis im Protokoll.
// Ergänzt tests/ui-zugang.js (dort Auswahl der Ansichten und die Tastatur). Braucht Playwright und axe-core (npm i axe-core). Aufruf: node tests/ui-axe.js [Verein=SCF]
(async()=>{
let AXE=null;try{AXE=require('axe-core');}catch(e){}
const verein=process.argv[2]||'SCF',T=await require('./ui-start')({name:'Axetest',verein}),pg=T.pg,log=[];
if(!AXE||typeof AXE.source!=='string'){T.note('axe-core fehlt (npm i axe-core)');await T.ende(log);return;}
await pg.addScriptTag({content:AXE.source});
T.ort('axe auf allen Ansichten und Unterreitern');log.push(...await T.seite(require('./axe-seite')));
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
