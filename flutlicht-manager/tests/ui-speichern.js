// Speichern und Laden (K35l W5l10 Nr. 8; popolupo, 14.12.2026). Hier nicht mit Playwright gelaufen (kein Node.js auf dem Rechner), der Teil in der Seite
// (tests/speichern-seite.js) lief im Browser über eine ganze Saison: 6 Rundreisen gleich, Live-Spiel geht in Minute 30 weiter, alle Meldungen da.
// Gegenprobe (Laden verliert eine Nachricht): 3 Meldungen.
// 1. Neues Spiel über den Einstieg. 2. In der Seite: Rundreise (speichern, neu laden, als Datei laden) in Vorbereitung, Saison, unterbrochenem Live-Spiel,
// Winter-Transferfenster, Saisonende, Sommerpause; kaputte, alte, neue, unvollständige und leere Dateien, kaputter Speicher. 3. Echtes Neuladen der Seite:
// Startbildschirm, „Weiterspielen“, derselbe Spielstand. Plätze, Überschreiben und Löschen kommen mit W5l5 dazu. Braucht Playwright. Aufruf: node tests/ui-speichern.js
(async()=>{
const T=await require('./ui-start')({name:'Speichertest',verein:'SCF'}),pg=T.pg,log=[];
T.ort('Speichern in der Seite');log.push(...await T.seite(require('./speichern-seite')));
T.ort('Autosave nach jeder Aktion');log.push(...await T.seite(require('./autosave-seite'))); // 29.12.2026: Klick, viele Klicks, Hintergrund, Live-Spiel, Formularfeld
// 3. Echtes Neuladen
T.ort('Seite neu laden');await T.ruhe();
const vorher=await pg.evaluate(()=>{speicherJetzt();const x=JSON.parse(JSON.stringify(S));delete x.evGes;return JSON.stringify(x);});
await pg.reload();await pg.waitForTimeout(300);
const knopf=await pg.$('.start-k[onclick="loadLocal()"]');
if(!knopf)T.note('Nach dem Neuladen kein Knopf zum Weiterspielen');else{await knopf.click();await pg.waitForTimeout(300);await T.ruhe();
  const nachher=await pg.evaluate(()=>{if(!S)return null;const x=JSON.parse(JSON.stringify(S));delete x.evGes;return JSON.stringify(x);});
  if(nachher!==vorher)T.note('Nach echtem Neuladen und „Weiterspielen“ ist der Spielstand anders');log.push(`Echtes Neuladen: ${nachher===vorher?'derselbe Spielstand':'ANDERS'}`);}
await T.ende(log);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
