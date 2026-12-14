// Wege zurück (K35l W5l10 Nr. 1, Test 8 N197; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner),
// der Teil in der Seite (tests/wege-seite.js) lief im Browser: 21 Ansichten, 67 Unterreiter und Wahlknöpfe, 33 Fenster, 42 Teile in Fenstern, grün.
// Gegenprobe: Esc und den Klick durch das Fenster abgeschaltet, dann meldet er 81 Probleme.
// 1. Neues Spiel über den Einstieg (wie ui-bedienung). 2. In der Seite: aus jeder Ansicht, jedem Unterreiter und jedem Fenster mit höchstens zwei Klicks
// ins Büro, jedes Fenster mit ✕ schließt mit ✕ und Esc (tests/wege-seite.js). 3. Mit echter Maus und Tastatur: Esc auf der Spielerkarte, Klick auf
// „◀ Büro“ bei offener Spielerkarte. Fenster 1280 × 720. Braucht Playwright. Aufruf: node tests/ui-wege.js
const {chromium}=require('playwright');const path=require('path');
const FILE='file://'+path.resolve(__dirname,'..','index.html'),probleme=[],log=[];
const note=t=>{if(!probleme.includes(t)){probleme.push(t);console.log('PROBLEM',t);}};
(async()=>{
const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:1280,height:720}})).newPage();let ort='Start';
pg.on('pageerror',e=>note(`${ort}: Skriptfehler ${e.message}`));pg.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FILE_NOT_FOUND|Failed to load resource/.test(m.text()))note(`${ort}: Konsole ${m.text().slice(0,160)}`);});
await pg.goto(FILE);await pg.evaluate(()=>localStorage.clear());await pg.reload();
await pg.click('#neu');await pg.fill('#mgr','Wegetest');await pg.click('#weiter');await pg.click('#weiter');await pg.click('[data-verein="SCF"]');await pg.click('#weiter');
if(await pg.$('#ln-0'))await pg.click('#ln-0');await pg.click('summary:text-is("Mehr")');await pg.fill('#seed','4711');await pg.click('#weiter');await pg.click('#losgehts');
while(await pg.$('#ag-weiter, #ag-antw-0'))await pg.click((await pg.$('#ag-nein'))?'#ag-nein':(await pg.$('#ag-antw-0'))?'#ag-antw-0':'#ag-weiter');
const ruhe=async()=>{await pg.evaluate(()=>{if(typeof tourEnde==='function'&&S&&S.tour)tourEnde(false);if(S&&S.auf&&S.auf.length){S.auf=[];}if(typeof closeOv==='function')closeOv();});};
await ruhe();
// 2. In der Seite
ort='Wege in der Seite';const r=await pg.evaluate(require('./wege-seite'));log.push(...r.log);r.probleme.forEach(note);
// 3. Echte Maus und Tastatur
ort='Spielerkarte mit Esc';await ruhe();await pg.evaluate(()=>{tab('kader');openP(squad(S.my)[2].id);});await pg.keyboard.press('Escape');await pg.waitForTimeout(80);
if(await pg.evaluate(()=>!!document.querySelector('#ov .ovb')))note('Spielerkarte: Esc (echte Taste) schließt sie nicht');
ort='Spielerkarte und Büro';await ruhe();await pg.evaluate(()=>{tab('kader');openP(squad(S.my)[2].id);});
const z=await pg.evaluate(()=>{const e=document.querySelector('.akopf .zurueck').getBoundingClientRect(),x=e.x+e.width/2,y=e.y+e.height/2,u=document.elementFromPoint(x,y);return{x,y,verdeckt:!!(u&&u.closest('.ovb'))};});
if(z.verdeckt){await pg.click('#ov .ovb .x');await pg.mouse.click(z.x,z.y);}else await pg.mouse.click(z.x,z.y);await pg.waitForTimeout(80);
if(await pg.evaluate(()=>TAB!=='buero'||!!document.querySelector('#ov .ovb')))note(`Spielerkarte: ${z.verdeckt?'✕ und „◀ Büro“':'„◀ Büro“'} mit der Maus führt nicht ins Büro`);
log.push(`Echte Tasten: Esc auf der Spielerkarte, „◀ Büro“ ${z.verdeckt?'nach ✕ (Karte verdeckt den Knopf)':'durch die Karte'}`);
console.log(log.join('\n'));console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));await b.close();process.exit(probleme.length?1:0);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
