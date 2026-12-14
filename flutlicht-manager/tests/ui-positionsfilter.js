// Positionsfilter sichtbar (K35l W5l6, Test 8 N193; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner), der Teil in der
// Seite (tests/positionsfilter-seite.js) lief im Browser, grün. Gegenprobe (genaue Position wirkungslos, keine Merkmale): sieben Funde.
// Bei 1280 × 720 und 1366 × 768: Positionszeile „Alle · TW · Abwehr · Mittelfeld · Sturm“ als erste Filterzeile über der Liste, genaue Positionen darunter,
// aktive Wahl als Merkmal mit ✕, in Karten und Liste. Braucht Playwright. Aufruf: node tests/ui-positionsfilter.js
(async()=>{
const T=await require('./ui-start')({name:'Filtertest',verein:'SCF'}),pg=T.pg,log=[];
for(const [w,h] of [[1280,720],[1366,768]]){await pg.setViewportSize({width:w,height:h});await pg.waitForTimeout(100);T.ort(`Positionsfilter ${w}×${h}`);
  log.push(...(await T.seite(require('./positionsfilter-seite'))).map(x=>`${w}×${h}: ${x}`));}
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
