// Mehrfachklick (K35l W5l10 Nr. 5, Test 8 N186; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner),
// der Teil in der Seite (tests/mehrfach-seite.js) lief im Browser: 22 Ansichten, 399 Knöpfe, 32 Fenster. Vor dem Doppelklick-Schutz (js/fenster.js) fand er:
// Mannschaftsausflug zweimal gebucht (100.000 statt 50.000 €), Teamprämie sprang auf die nächste Stufe, im Zielgespräch die nächste Antwort mitgegeben,
// zwei Jugendspieler aufgerückt oder in die Zweite, zwei Kredite. Danach grün.
// 1. Neues Spiel über den Einstieg. 2. In der Seite: jeder freie Knopf jeder Ansicht und ihrer Fenster einmal und zweimal (zweiter Klick mit detail 2 an derselben
// Stelle), zweimal darf nicht mehr bewirken als einmal. 3. Echter Doppelklick der Maus auf „Aufrücken“ im Nachwuchs: genau ein Spieler mehr im Kader.
// Fenster 1280 × 720. Braucht Playwright. Aufruf: node tests/ui-mehrfach.js
(async()=>{
const T=await require('./ui-start')({name:'Doppelklicktest',verein:'SCF'}),pg=T.pg,log=[];
T.ort('Mehrfachklick in der Seite');log.push(...await T.seite(require('./mehrfach-seite'),{maxMs:150000}));
// 3. Echter Doppelklick
T.ort('Doppelklick Aufrücken');await T.ruhe();
const ziel=await pg.evaluate(()=>{tab('nachwuchs');const b=[...document.querySelectorAll('main button')].find(x=>!x.disabled&&x.textContent.trim()==='Aufrücken');if(!b)return null;
  b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2,kader:squad(S.my).length};});
if(!ziel)log.push('Kein Jugendspieler zum Aufrücken: echter Doppelklick nicht geprüft');
else{await pg.mouse.dblclick(ziel.x,ziel.y);await pg.waitForTimeout(150);const n=await pg.evaluate(()=>squad(S.my).length);
  if(n-ziel.kader!==1)note(`Echter Doppelklick auf „Aufrücken“: Kader +${n-ziel.kader} statt +1`);log.push(`Echter Doppelklick auf „Aufrücken“: Kader +${n-ziel.kader}`);}
function note(t){T.note(t);}
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
