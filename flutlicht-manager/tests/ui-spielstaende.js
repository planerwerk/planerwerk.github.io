// Spielstände nach Konvention (K35l W5l5, Test 8 N201; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner), der Teil in der
// Seite (tests/spielstaende-seite.js) lief im Browser, grün. Gegenprobe (Änderungen gelten nie als ungespeichert): drei Funde.
// 1. In der Seite: Speichern, Speichern unter, Strg+S, Überschreiben und Löschen mit Rückfrage, Laden mit Rückfrage, „Automatisch“ oben und nicht überschreibbar,
//    Karriere, Fehlermeldung und „Neues Spiel“ nur in den Einstellungen, eigene Meldung für eine kaputte Datei.
// 2. Mit echter Tastatur: Strg+S legt im Büro einen Platz an (ohne Platz erst „Speichern unter …“, Enter im Namensfeld speichert), ein zweites Strg+S speichert
//    ohne Fenster auf denselben Platz. Der Platz übersteht das Neuladen der Seite. Braucht Playwright. Aufruf: node tests/ui-spielstaende.js
(async()=>{
const T=await require('./ui-start')({name:'Speichertest',verein:'SCF'}),pg=T.pg,log=[];
T.ort('Spielstände in der Seite');log.push(...await T.seite(require('./spielstaende-seite')));
T.ort('Strg+S mit der Tastatur');
await pg.evaluate(()=>{closeOv();delete S.platz;PLATZ_J=null;tab('buero');});
await pg.keyboard.press('Control+s');await pg.waitForTimeout(100);
if(!(await pg.$('#sp-name')))T.note('Strg+S ohne Platz öffnet nicht „Speichern unter …“');
else{await pg.fill('#sp-name','Tastatur');await pg.press('#sp-name','Enter');await pg.waitForTimeout(100);}
const a=await pg.evaluate(()=>({platz:S.platz,n:plaetze().length,offen:!!document.querySelector('#ov .ovb'),toast:document.getElementById('toast').textContent}));
if(!a.platz||a.offen||!/^Gespeichert/.test(a.toast))T.note(`Strg+S und Enter: Platz ${a.platz}, Fenster ${a.offen?'offen':'zu'}, Meldung „${a.toast}“`);
await pg.evaluate(()=>{S.tag++;});await pg.keyboard.press('Control+s');await pg.waitForTimeout(100);
const b=await pg.evaluate(()=>({n:plaetze().length,offen:!!document.querySelector('#ov .ovb'),tag:JSON.parse(speicherLesen(platzSchluessel(S.platz))).tag===S.tag}));
if(b.n!==a.n||b.offen||!b.tag)T.note(`zweites Strg+S: ${b.n} Plätze (vorher ${a.n}), Fenster ${b.offen?'offen':'zu'}, Stand ${b.tag?'gespeichert':'nicht gespeichert'}`);
await pg.reload();await pg.waitForTimeout(300);
const c=await pg.evaluate(()=>plaetze().map(p=>p.name));if(!c.includes('Tastatur'))T.note('Platz „Tastatur“ fehlt nach dem Neuladen');
log.push(`Strg+S: Platz ${a.platz} angelegt, zweites Strg+S ohne Fenster; nach dem Neuladen: ${c.join(', ')}`);
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
