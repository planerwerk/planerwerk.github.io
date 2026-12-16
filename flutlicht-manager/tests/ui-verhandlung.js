// Lebendigere Verhandlung mit dem Verein (K35l W5l8, Test 8 N195; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner), der Teil in der
// Seite (tests/verhandlung-seite.js) lief im Browser, grün. Gegenprobe (kein Stillstand, keine Bausteine, keine Klausel, keine Begründung): 14 Funde.
// Freiburg: Begründung im ersten Satz, Bausteine im Gespräch, Gebot mit Bonus und Weiterverkauf, gleiches Gebot kostet Geduld, Abbruch; Einigung, Vertrag, Abschluss,
// Weiterverkauf zahlt den Anteil; Ausland ohne Bausteine. Dazu echte Klicks auf „🤝 Bieten“ mit Maus. Braucht Playwright. Aufruf: node tests/ui-verhandlung.js
(async()=>{
const T=await require('./ui-start')({name:'Verhandlungstest',verein:'SCF'}),pg=T.pg,log=[];
await pg.setViewportSize({width:1280,height:720});T.ort('Verhandlung 1280×720');
log.push(...await T.seite(require('./verhandlung-seite')));
// Mit der Maus: Gespräch öffnen, Bausteine aufklappen, zweimal dasselbe Gebot, der Satz ändert sich
const id=await pg.evaluate(()=>{const p=S.pl.find(q=>q.team>=0&&q.team<AV0&&q.team!==S.my&&!q.list&&!q.wech&&q.ct>1&&!q.wvb&&!stammGeschuetzt(q)&&forderung(q)>1.5e6&&forderung(q)<transferBudget(myT())*0.6&&!trKaufHindernis(q));return p?p.id:null;});
if(id==null)T.note('Kein Spieler für das Gespräch mit der Maus');
else{await pg.evaluate(i=>{tab('transfer');trAngebot(i);},id);await pg.click('.tg-bausteine summary');
  const a=await pg.textContent('#ov .zg-sagt');const g0=await pg.inputValue('#tg-fee');await pg.click('#ov button.go');await pg.waitForTimeout(100);const b=await pg.textContent('#ov .zg-sagt');
  await pg.$eval('#tg-fee',(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'));},g0); /* der Regler steht nach dem Gebot eine Stufe höher: zurück auf das alte Gebot */
  await pg.click('#ov button.go');await pg.waitForTimeout(100);const c=await pg.textContent('#ov .zg-sagt').catch(()=>'');
  if(a===b)T.note('Mit der Maus: Nach dem Gebot sagt der Sportchef nichts Neues');if(!/bewegen sich ja gar nicht/.test(c||'')&&!(await pg.$('#ov .zg-erg')))T.note(`Mit der Maus: gleiches Gebot ohne Reaktion: „${c}“`);
  log.push(`Mit der Maus: „${(b||'').slice(0,60)}…“, dann „${(c||'').slice(0,40)}…“`);}
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
