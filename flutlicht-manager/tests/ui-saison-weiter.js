// Eine Saison nur mit „Weiter“ (K35l W5l10 Nr. 13; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner), der Teil in
// der Seite (tests/saison-weiter-seite.js) lief im Browser: Freiburg ohne und mit Lernstufen je bis zur Sommerpause, rund 90 × „Weiter“, 45 Live-Spiele,
// keine Probleme, je etwa 55 s. Gegenprobe mit einem Fenster ohne Knopf, einem Fenster, dessen Knopf nichts tut, einem Skriptfehler und einer Kasse NaN:
// alle vier gefunden.
// Ohne Eingriff durch eine ganze Saison: im Büro „Weiter“, in jedem Fenster der Knopf, mit dem es weitergeht, im Live-Spiel „Zum Abpfiff“. Kein Skriptfehler,
// kein Fenster ohne Ausweg, Kasse und Kader plausibel, alle Ligaspiele gespielt. Grundlage war tests/ui-zwei-saisons.js (dort mit vielen Eingriffen).
// Braucht Playwright. Aufruf: node tests/ui-saison-weiter.js [Verein=SCF] [Lernstufen=0]
(async()=>{
const verein=process.argv[2]||'SCF',lern=process.argv[3]==='1';
const T=await require('./ui-start')({name:'Weitertest',verein,lern}),log=[`${verein}${lern?' mit Lernstufen':''}`];
T.ort('Saison nur mit Weiter');log.push(...await T.seite(require('./saison-weiter-seite'),{zeit:240}));
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
