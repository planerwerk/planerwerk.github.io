// Lernstufen über die echte Oberfläche (K36 §10): Start als Teamleiter, gesperrte Bedienelemente sichtbar und aus, Hinweis „frei ab der …“,
// Aufstieg durch Nutzung (Startelf, Ordnung, Live-Spiel mit Wechsel), Aufstiegskarte als Halt, neu freie Bereiche in der Automatik,
// Übernehmen durch Eingreifen, Überspringen, Abschalten. Braucht Playwright. Aufruf: node tests/ui-lernstufen.js
const {chromium}=require('playwright');const path=require('path');const PRUEFUNGEN=require('./pruefungen');
const FILE='file://'+path.resolve(__dirname,'..','index.html'),probleme=[],log=[];
const note=(t)=>{probleme.push(t);console.log('PROBLEM',t);};
(async()=>{
const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
pg.on('pageerror',e=>note('PAGEERR '+e.message));pg.on('console',m=>{if(m.type()==='error')note('CONSOLE '+m.text());});
await pg.goto(FILE);await pg.evaluate(()=>localStorage.clear());await pg.reload();
// Voreinstellung: mit Lernstufen
/* geprüft im Einstieg bei der Spielweise (#ln-1 gedrückt), seit K35c W5c1 */
await pg.click('#neu');await pg.fill('#mgr','Lerntrainer');await pg.click('#weiter');await pg.click('#weiter');await pg.click('[data-verein="SCF"]');await pg.click('#weiter');if(!(await pg.$('#ln-1[aria-pressed="true"]')))note('Start: Lernstufen sind nicht voreingestellt');await pg.click('summary:text-is("Mehr")');await pg.fill('#seed','4711');await pg.click('#weiter');await pg.click('#losgehts');while(await pg.$('#ag-weiter, #ag-antw-0'))await pg.click((await pg.$('#ag-nein'))?'#ag-nein':(await pg.$('#ag-antw-0'))?'#ag-antw-0':'#ag-weiter'); /* Präsident: erst antworten, dann Weiter (K35f W5f4) */await pg.evaluate(()=>{if(typeof tourEnde==='function')tourEnde();if(S&&S.auf){delete S.auf;closeOv();}}); /* „Nein danke“ statt Tour (Lauf 37, T37.1) */ /* Tour zum Mitmachen (K35d N57) hier aus */ /* Einstieg als Szene seit K35c W5c1 */
await pg.evaluate(PRUEFUNGEN);
// Ansicht öffnen wie ein Spieler (Kachelwand, 30.11.): zurück ins Büro, dann die Kachel; den Kalender über den Abreißkalender im Vereinsschild
const NAV={'Büro':null,'Kalender':'kal','Kader':'kader','Mannschaft':'kabine','Aufstellung':'aufstellung','Tabelle':'tabelle','Spielplan':'spielplan','Pokal':'pokal','Statistik':'statistik','Transfers':'transfers','Finanzen':'finanzen','Sponsoren':'sponsoren','Stadion':'stadion','Training & Jugend':'training','Stab':'stab','Vorstand':'vorstand','Presse':'presse','Post':'post','Ärzte':'medizin','Nachwuchs':'nachwuchs','Fans':'fans'};
const evWeg=async()=>{for(let i=0;i<20&&await pg.$('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');i++)await pg.click('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');await pg.evaluate(()=>{if(S&&S.tour)tourEnde();}); /* die Tour startet nach dem ersten Zielgespräch von selbst (W5i5) */}; /* auch das Ergebnis einer Entscheidung (K35d N59) */ /* Ereignisfenster (K35c W5c5) mit „Später“ schließen */
const evWegLz=async()=>{for(let i=0;i<20&&await pg.$('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go')&&!(await pg.$('.lzkarte'));i++)await pg.click('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');await pg.evaluate(()=>{if(S&&S.tour)tourEnde();}); /* die Tour startet nach dem ersten Zielgespräch von selbst (W5i5) */}; /* andere Ereignisse schließen, die Lizenzkarte bleibt als Halt (Prüfung HO1) */
const tabClick=async t=>{await evWeg();if(!(t in NAV))throw new Error('Ansicht unbekannt: '+t);await pg.evaluate(()=>{if(document.querySelector('#ov .ovb .x, #ov .ag-kopf'))closeOv();}); /* auch Meldungs- und Ereignisfenster ohne ✕ (T37.1) */if(await pg.$('.akopf .zurueck')){await pg.click('.akopf .zurueck');await evWeg();} /* Lauf 41 */const n=NAV[t];if(n==='kal')await pg.click('header .kal');else if(n){const s=`.bk[data-nav="${n}"]`;if(await pg.$(s+'.zu')||!(await pg.$(s)))await pg.evaluate(x=>kachelOeffnen(x),n);else await pg.click(s);}await evWeg();}; /* gesperrte Kacheln tragen aria-disabled und melden nur die Lizenz (K35c W5c3, Prüfung HN2) */
const scan=async wo=>{const s=await pg.evaluate(()=>__scan());if(s)note(wo+': '+s);const e=await pg.evaluate(()=>__check());if(e.length)note(wo+' Daten: '+e.slice(0,3).join(' | '));};
let L=await pg.evaluate(()=>S.lizenz);if(!L||!L.an||L.stufe!==1)note('Start: keine Lizenz Teamleiter');
if(!(await pg.$('.lzchip')))note('Kopfzeile ohne Lizenz');if(!(await pg.evaluate(()=>!!S.sponsOffers&&!S.spons)))note('Beim Start ist schon ein Sponsor unterschrieben (K35d N56)');
// Gesperrtes ist sichtbar, aber aus
await tabClick('Aufstellung');
if(await pg.$('[data-stil]'))note('Spielstil ist als Teamleiter nicht gesperrt'); /* Schalter seit K35c W5c13 */
if(!(await pg.$('[data-form]')))note('Grundordnung ist gesperrt');
if(await pg.$('[data-tac="SO"]'))note('„Sehr offensiv“ ist als Teamleiter wählbar');
if(!(await pg.$('.lz-schloss[aria-label*="C-Lizenz"]')))note('Schloss mit „C-Lizenz“ fehlt in der Aufstellung'); /* Schloss mit Satz seit K35c W5c11 */
await scan('Aufstellung');
// Training ist seit Test 5 (N153) ab der ersten Stufe offen (Trainingsvorlage); die Lernziele haben ihr Schloss mit der B-Lizenz.
for(const [t,text] of [['Training & Jugend','frei ab der B-Lizenz'],['Mannschaft','frei ab der C-Lizenz'],['Finanzen','frei ab der C-Lizenz'],['Stadion','frei ab der Pro-Lizenz'],['Stab','frei ab der B-Lizenz'],['Transfers','frei ab der C-Lizenz']]){
  // Finanzen ist seit K35e R10 (W5e4) als Kachel bis zur C-Lizenz grau (vorher offen mit Schloss am Eintrittspreis ab der A-Lizenz).
  // Seit K35c W5c3 sind gesperrte Kacheln tot: Der Klick öffnet die Seite nicht, sondern meldet kurz die Lizenz. Offene Seiten zeigen weiter ihren Hinweis.
  await tabClick(t);const lz=text.replace('frei ab der ','');if(!(await pg.evaluate(([x,l])=>document.getElementById('app').innerText.includes(x)||!!document.querySelector(`main .lz-schloss[aria-label*="${l}"]`)||((document.getElementById('toast')||{}).innerText||'').includes(l),[text,lz])))note(`${t}: weder Hinweis „${text}“ noch Schloss oder Meldung zur ${lz}`); /* Schloss statt Satz seit K35c W5c13 */await scan(t);}
await tabClick('Stadion');if(await pg.evaluate(()=>TAB==='stadion'&&!!document.querySelector('button.opt:not([disabled])')))note('Stadion: Ausbau ist als Teamleiter klickbar');
// Lizenz-Ansicht
await pg.click('.lzchip');if(!(await pg.evaluate(()=>/Weg zur C-Lizenz/.test(document.getElementById('ov').innerText))))note('Lizenz-Ansicht zeigt den Weg zur C-Lizenz nicht');await scan('Lizenz-Ansicht');await pg.evaluate(()=>closeOv());
// Aufgaben: Ordnung, Startelf
await tabClick('Aufstellung');await pg.click('[data-form="4-3-3"]');await pg.click('[data-slot="5"]');const opts=await pg.$$('.as-liste button.as-p:not([disabled])');if(opts.length)await opts[0].click(); /* Platz, dann Spieler statt Auswahlliste (T35.5) */
L=await pg.evaluate(()=>S.lizenz.aufgaben);if(!L.ordnung||!L.startelf)note('Aufgaben Ordnung und Startelf nicht gezählt: '+JSON.stringify(L));
// Vier Pflichtspiele: das erste live mit Wechsel bis zum Abpfiff, die übrigen sofort berechnet
const spieltag=async live=>{for(let i=0;i<80;i++){if(await pg.$('#kick'))break;await require('./vor-tag-ende')(pg,1);if(await pg.$('.lzkarte'))return 'karte';await pg.click('header .go');await pg.waitForTimeout(30);if(await pg.$('#trotzdem'))await pg.click('#trotzdem');if(await pg.$('.lzkarte'))return 'karte';}
  if(!(await pg.$('#kick')))return 'kein Spiel';
  if(live){await pg.click('#kick');await pg.evaluate(()=>{liveStop();for(let i=0;i<30&&!LIVE.G.ende;i++)LIVE.G.minute();const x=LIVE.G.Ss[LIVE.s].xp.find(y=>y.pos!=='TW').p.id;liveRaus(x);liveRein(LIVE.G.bank[LIVE.s][1]);
      liveZuruf('druck');while(!LIVE.G.ende){if(LIVE.G.m===45&&!LIVE.hz){LIVE.hz=1;}LIVE.G.minute();}liveAbpfiff();});
    const zuruf=await pg.evaluate(()=>LIVE.G.rufe[LIVE.s].length);if(zuruf)note('Zuruf wirkt als Teamleiter');await pg.evaluate(()=>liveWeiter());}
  else{await pg.click('#sofort');await pg.waitForTimeout(50);await pg.evaluate(()=>{if(CONF){confEnd();closeConf();}});}
  await pg.waitForTimeout(50);return 'ok';};
let r=await spieltag(true);log.push('Spiel 1 live: '+r);
L=await pg.evaluate(()=>S.lizenz);if(!L.aufgaben.wechsel||!L.aufgaben.liveBisEnde)note('Aufgaben Wechsel und „live bis zum Abpfiff“ nicht gezählt: '+JSON.stringify(L.aufgaben));
for(let k=2;k<=4;k++){r=await spieltag(false);log.push(`Spiel ${k}: ${r}`);}
// Nach dem vierten Pflichtspiel kommt die C-Lizenz am nächsten Tag ohne eigenes Spiel, mit Karte als Halt
for(let i=0;i<12&&!(await pg.$('.lzkarte'));i++){await require('./vor-tag-ende')(pg,1);if(await pg.$('.lzkarte'))break;if(await pg.$('#kick')){await pg.click('#sofort');await pg.waitForTimeout(50);await pg.evaluate(()=>{if(CONF){confEnd();closeConf();}});}else await pg.click('header .go');await pg.waitForTimeout(30);if(await pg.$('#trotzdem'))await pg.click('#trotzdem');}
L=await pg.evaluate(()=>S.lizenz);
if(L.stufe!==2||L.verlauf[1].wie!=='nutzung')note('C-Lizenz nicht durch Nutzung nach vier Pflichtspielen: '+JSON.stringify(L.verlauf));
if(!(await pg.$('.lzkarte')))note('Aufstiegskarte fehlt im Büro');else{if(await pg.$('#kick'))note('Aufstiegskarte an einem Spieltag vor dem Anpfiff');await scan('Aufstiegskarte');}
log.push('C-Lizenz: '+JSON.stringify(L.verlauf[1]));
// Neu frei, aber noch Automatik. Eingreifen übernimmt.
await pg.click('.lzkarte button:text-is("Später")');if(await pg.$('.lzkarte'))note('Aufstiegskarte lässt sich nicht schließen');
await tabClick('Aufstellung');if(!(await pg.$('[data-stil]')))note('Spielstil nach der C-Lizenz noch gesperrt');
if(!(await pg.evaluate(()=>autoB('stil')&&!!document.querySelector('[data-auto="stil"][aria-pressed="true"]'))))note('Neu freier Bereich steht nicht in der Automatik (AUTO-Schalter an)'); /* Schalter seit K35c W5c13 (Prüfung HO3) */
await pg.click('[data-stil="pressing"]');if(await pg.evaluate(()=>autoB('stil')||myT().stil!=='pressing'))note('Eingreifen übernimmt den Spielstil nicht');
// Weiter gesperrt: Rollen (B), Sportgericht (A)
if(!(await pg.evaluate(()=>!frei('rollen')&&!frei('sportgericht'))))note('Rollen oder Sportgericht schon frei');
// Überspringen
await pg.click('.lzchip');await pg.evaluate(()=>lizenzHolen()); /* Knopf entfällt (K35d N61), die Funktion bleibt */L=await pg.evaluate(()=>S.lizenz);if(L.stufe!==3||L.verlauf[2].wie!=='geholt')note('Überspringen holt die B-Lizenz nicht');await scan('Lizenz-Ansicht nach dem Überspringen');
await pg.evaluate(()=>closeOv());await tabClick('Büro');await pg.evaluate(()=>ereignisOeffnen('lizenz'));if(!(await pg.$('.lzkarte')))note('Keine Karte nach dem Überspringen'); /* tabClick schließt das aufgegangene Fenster (Prüfung HO2) */else await pg.click('.lzkarte button:text-is("Ansehen")');await pg.evaluate(()=>closeOv());
await tabClick('Stab');if(await pg.evaluate(()=>!frei('stab')))note('Stab nach der B-Lizenz gesperrt');await scan('Stab');
// Abschalten
await pg.click('.lzchip');await pg.click('button:has-text("Lernstufen abschalten")');
if(!(await pg.evaluate(()=>S.lizenz.an&&/abschalten\?/.test((document.querySelector('.ovb h2')||{}).textContent||''))))note('Abschalten fragt nicht vorher nach (Test 6, N176)');await pg.click('button:has-text("Ja, abschalten")');
if(!(await pg.evaluate(()=>!S.lizenz.an&&frei('stadion')&&frei('sportgericht')&&autoB('sportgericht'))))note('Abschalten macht nicht alles frei oder nimmt die Automatik weg');
if(await pg.$('.lzchip'))note('Lizenz steht nach dem Abschalten noch in der Kopfzeile');
await pg.evaluate(()=>closeOv());await tabClick('Stadion');if(!(await pg.$('button.opt:not([disabled])')))note('Stadion nach dem Abschalten nicht bedienbar');
// Speichern und Laden behält die Lizenz, danach noch drei Wochen weiter
await pg.reload();await pg.click('button:text-is("Weiterspielen")');await pg.evaluate(PRUEFUNGEN);L=await pg.evaluate(()=>S.lizenz);if(!L||L.an||L.stufe!==3)note('Lizenz nach dem Laden verloren');
for(let i=0;i<10;i++){await require('./vor-tag-ende')(pg);if(await pg.$('#kick')){await pg.click('#sofort');await pg.waitForTimeout(50);await pg.evaluate(()=>{if(CONF){confEnd();closeConf();}});}else await pg.click('header .go');await pg.waitForTimeout(30);if(await pg.$('#trotzdem'))await pg.click('#trotzdem');}
await scan('nach drei Wochen');
// Handy-Breite: Lizenz-Ansicht ohne Überlauf
await pg.setViewportSize({width:390,height:800});await pg.evaluate(()=>showLizenz());const w=await pg.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(w>1)note('Lizenz-Ansicht läuft auf dem Handy über: +'+w);
console.log(log.join('\n'));console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));await b.close();process.exit(probleme.length?1:0);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
