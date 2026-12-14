// Wege zurück (K35l W5l10 Nr. 1, Test 8 N197; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner),
// der Teil in der Seite (tests/wege-seite.js) lief im Browser: 21 Ansichten, 67 Unterreiter und Wahlknöpfe, 33 Fenster, 42 Teile in Fenstern, grün.
// Gegenprobe: Esc und den Klick durch das Fenster abgeschaltet, dann meldet er 81 Probleme.
// 1. Neues Spiel über den Einstieg (wie ui-bedienung). 2. In der Seite: aus jeder Ansicht, jedem Unterreiter und jedem Fenster mit höchstens zwei Klicks
// ins Büro, jedes Fenster mit ✕ schließt mit ✕ und Esc (tests/wege-seite.js). 3. Mit echter Maus und Tastatur: Esc auf der Spielerkarte, Klick auf
// „◀ Büro“ bei offener Spielerkarte. Fenster 1280 × 720. Braucht Playwright. Aufruf: node tests/ui-wege.js
(async()=>{
const T=await require('./ui-start')({name:'Wegetest',verein:'SCF'}),pg=T.pg,note=T.note,ruhe=T.ruhe,log=[];
// 2. In der Seite
T.ort('Wege in der Seite');log.push(...await T.seite(require('./wege-seite')));
// 3. Echte Maus und Tastatur
const karte=async()=>{await ruhe();return pg.evaluate(()=>{tab('transfer');const p=S.pl.find(q=>q.team>=0&&q.team<S.teams.length&&q.team!==S.my);openP(p.id);return!!document.querySelector('#ov .ovb');});}; // fremde Karte: ein Fenster (die eigene öffnet im Kader selbst)
T.ort('Spielerkarte mit Esc');if(!(await karte()))note('Spielerkarte eines fremden Spielers öffnet kein Fenster');await pg.keyboard.press('Escape');await pg.waitForTimeout(80);
if(await pg.evaluate(()=>!!document.querySelector('#ov .ovb')))note('Spielerkarte: Esc (echte Taste) schließt sie nicht');
T.ort('Spielerkarte und Büro');await karte();
const z=await pg.evaluate(()=>{const e=document.querySelector('.akopf .zurueck').getBoundingClientRect(),x=e.x+e.width/2,y=e.y+e.height/2,u=document.elementFromPoint(x,y);return{x,y,verdeckt:!!(u&&u.closest('.ovb'))};});
if(z.verdeckt){await pg.click('#ov .ovb .x');await pg.mouse.click(z.x,z.y);}else await pg.mouse.click(z.x,z.y);await pg.waitForTimeout(80);
if(await pg.evaluate(()=>TAB!=='buero'||!!document.querySelector('#ov .ovb')))note(`Spielerkarte: ${z.verdeckt?'✕ und „◀ Büro“':'„◀ Büro“'} mit der Maus führt nicht ins Büro`);
log.push(`Echte Tasten: Esc auf der Spielerkarte, „◀ Büro“ ${z.verdeckt?'nach ✕ (Karte verdeckt den Knopf)':'durch die Karte'}`);
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
