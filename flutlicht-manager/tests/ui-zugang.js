// Barrierefreiheit und Tastatur (K40 §5.1, UX1): axe-core auf Startbildschirm, allen Ansichten, Spielerkarte und Menü (WCAG 2.0 und 2.1, A und AA),
// dann Tastatur: „Tag beenden“ mit Tab erreichbar und mit Enter auslösbar, sichtbarer Fokus, Fenster bekommen den Fokus und schließen mit Escape.
// Aufruf: node tests/ui-zugang.js. Braucht Playwright, für den ersten Teil dazu axe-core (npm i axe-core). Ohne axe-core prüft es nur die Tastatur.
// ACHTUNG: Dieses Skript ist noch nie gelaufen (UX1 entstand am 20.11. ohne Node.js und Playwright). Beim ersten Lauf sind Verstöße zu erwarten (K40 §10).
const {chromium}=require('playwright');const path=require('path');
const FILE='file://'+path.resolve(__dirname,'..','index.html');
const TABS=['Büro','Kalender','Kader','Mannschaft','Aufstellung','Tabelle','Spielplan','Pokal','Statistik','Transfers','Finanzen','Sponsoren','Stadion','Training & Jugend','Vorstand','Presse','Post','Ärzte','Nachwuchs','Fans']; // Vorstand, Presse und Post als eigene Seiten seit W5h2 (30.11.)
const probleme=[],hinweise=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
let AXE=null;try{AXE=require('axe-core');}catch(e){hinweise.push('axe-core fehlt (npm i axe-core): nur die Tastatur wird geprüft.');}
(async()=>{
const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();
pg.on('pageerror',e=>probleme.push('JS: '+e.message));
// Ansicht öffnen wie ein Spieler (Kachelwand, 30.11.): zurück ins Büro, dann die Kachel; den Kalender über den Abreißkalender im Vereinsschild
const NAV={'Büro':null,'Kalender':'kal','Kader':'kader','Mannschaft':'kabine','Aufstellung':'aufstellung','Tabelle':'tabelle','Spielplan':'spielplan','Pokal':'pokal','Statistik':'statistik','Transfers':'transfers','Finanzen':'finanzen','Sponsoren':'sponsoren','Stadion':'stadion','Training & Jugend':'training','Stab':'stab','Vorstand':'vorstand','Presse':'presse','Post':'post','Ärzte':'medizin','Nachwuchs':'nachwuchs','Fans':'fans'};
const evWeg=async()=>{for(let i=0;i<20&&await pg.$('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');i++)await pg.click('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');await pg.evaluate(()=>{if(S&&S.tour)tourEnde();}); /* die Tour startet nach dem ersten Zielgespräch von selbst (W5i5) */}; /* auch das Ergebnis einer Entscheidung (K35d N59) */ /* Ereignisfenster (K35c W5c5) mit „Später“ schließen */
const tabClick=async t=>{await evWeg();if(!(t in NAV))throw new Error('Ansicht unbekannt: '+t);await pg.evaluate(()=>{if(document.querySelector('#ov .ovb .x, #ov .ag-kopf'))closeOv();}); /* auch Meldungs- und Ereignisfenster ohne ✕ (T37.1) */if(await pg.$('.akopf .zurueck')){await pg.click('.akopf .zurueck');await evWeg();} /* im Büro kann gleich ein Entscheidungsfenster aufgehen (Lauf 41) */const n=NAV[t];if(n==='kal')await pg.click('header .kal');else if(n){const s=`.bk[data-nav="${n}"]`;if(await pg.$(s+'.zu')||!(await pg.$(s)))await pg.evaluate(x=>kachelOeffnen(x),n);else await pg.click(s);}await evWeg();};
await pg.goto(FILE);await pg.evaluate(()=>localStorage.clear());await pg.reload();
// axe-core in die Seite laden und prüfen. Rückgabe: Verstöße [{id, impact, n, help}]
const axeLauf=async wo=>{if(!AXE)return;if(typeof AXE.source!=='string'){hinweise.push('axe-core ohne axe.source, Prüfung übersprungen');AXE=null;return;}
  if(!await pg.evaluate(()=>typeof axe!=='undefined'))await pg.addScriptTag({content:AXE.source});
  const v=await pg.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(x=>({id:x.id,impact:x.impact,n:x.nodes.length,help:x.help})));
  const schwer=v.filter(x=>x.impact==='serious'||x.impact==='critical'),rest=v.filter(x=>!schwer.includes(x));
  pruef(!schwer.length,`axe ${wo}: keine schweren Verstöße`,schwer.map(x=>`${x.id} (${x.impact}, ${x.n}×): ${x.help}`).join(' | ')||null);
  if(rest.length)hinweise.push(`axe ${wo}: ${rest.map(x=>`${x.id} (${x.impact}, ${x.n}×)`).join(', ')}`);};
await axeLauf('Startbildschirm');
// Eigene Anzeigeschrift (K35b §13.4, W5d1): Die eingebettete Schrift lädt ohne Fehler (sonst fiele das Spiel still auf Saira zurück) und gilt für Ziffern
const schrift=await pg.evaluate(async()=>{try{const f=await document.fonts.load('700 30px "Flutlicht Display"','0123456789:');return f.length?f.map(x=>x.status).join(','):'keine Schrift gefunden';}catch(e){return 'Fehler: '+e.message;}});
pruef(schrift==='loaded','Schrift: Flutlicht Display lädt',schrift);
// Karriere wie in tests/ui-zwei-saisons.js: Freiburg, ohne Lernstufen, fester Seed
await pg.click('#neu');await pg.fill('#mgr','Testtrainer');await pg.click('#weiter');await pg.click('#weiter');await pg.click('[data-verein="SCF"]');await pg.click('#weiter');await pg.click('#ln-0');await pg.click('summary:text-is("Mehr")');await pg.fill('#seed','4711');await pg.click('#weiter');await pg.click('#losgehts');while(await pg.$('#ag-weiter, #ag-antw-0'))await pg.click((await pg.$('#ag-nein'))?'#ag-nein':(await pg.$('#ag-antw-0'))?'#ag-antw-0':'#ag-weiter'); /* Präsident: erst antworten, dann Weiter (K35f W5f4) */await pg.evaluate(()=>{if(typeof tourEnde==='function')tourEnde();if(S&&S.auf){delete S.auf;closeOv();}}); /* „Nein danke“ statt Tour (Lauf 37, T37.1) */ /* Tour zum Mitmachen (K35d N57) hier aus */ /* Einstieg als Szene seit K35c W5c1 */
for(const t of TABS){await tabClick(t);await axeLauf('Ansicht '+t);}
// Büro als Kachelwand (Welle 5b, 30.11.): Trainerkarte, mindestens 20 Bildkacheln mit Namen, darunter die Übersicht in vier Feldern (K35c W5c3), nirgends undefined oder NaN
await tabClick('Büro');
const kb=await pg.evaluate(()=>{const k=[...document.querySelectorAll('.kacheln .kachel')],b=[...document.querySelectorAll('.bks .bk')];return{n:k.length,bk:b.length,trainer:!!document.querySelector('.oben .trainer'),
  ohneName:b.filter(x=>!x.getAttribute('aria-label')).length,kaputt:k.concat(b).filter(x=>/undefined|NaN/.test(x.textContent+(x.getAttribute('aria-label')||''))).map(x=>x.getAttribute('aria-label'))};});
pruef(kb.bk>=20&&!kb.ohneName&&kb.trainer,'Büro: Kachelwand mit mindestens 20 Bildkacheln (jede mit Namen) und Trainerkarte',`${kb.bk} Bildkacheln`);
pruef(kb.n===3&&await pg.$('header .postk'),'Büro: drei Felder unter der Wand, die Post als Umschlag im Kopf (K35d N63)',kb.n);
pruef(!kb.kaputt.length,'Büro: keine Kachel mit undefined oder NaN',kb.kaputt.join(', ')||null);
await pg.click('.kachel button.k-link:has-text("Ganze Tabelle")');pruef(await pg.evaluate(()=>TAB==='tabelle'),'Büro: Der Link „Ganze Tabelle“ öffnet die Tabelle');
// Eigene Seite: „Ärzte“ öffnet die Verletzten (W5h3); „◀ Büro“ führt zurück; der Abreißkalender öffnet den Kalender
await tabClick('Büro');await pg.click('.bk[data-nav="medizin"]');
const arzt=await pg.evaluate(()=>{const h=document.querySelector('main .card h3');return{tab:TAB,karte:h?h.textContent.trim():''};});
pruef(arzt.tab==='aerzte'&&arzt.karte.startsWith('Verletzte'),'Kachelwand: „Ärzte“ öffnet die Seite mit den Verletzten',JSON.stringify(arzt));
// Taktik und Aufstellung sind eine Kachel (Test 5 N141): „Aufstellung“ öffnet die Seite mit Formation und Taktik
await pg.click('.akopf .zurueck');await pg.click('.bk[data-nav="aufstellung"]');
const tk=await pg.evaluate(()=>{const c=document.activeElement&&document.activeElement.closest('.card,.as-spalte'),h=c&&c.querySelector('h2,h3');return{tab:TAB,karte:h?h.textContent.trim():''};});
pruef(tk.tab==='aufst'&&!(await pg.$('.bk[data-nav="taktik"]')),'Kachelwand: eine Kachel „Aufstellung“ für Aufstellung und Taktik, keine eigene „Taktik“',JSON.stringify(tk));
await pg.click('.akopf .zurueck');pruef(await pg.evaluate(()=>TAB==='buero'),'Kachelwand: „◀ Büro“ führt zurück ins Büro');
await pg.click('header .kal');pruef(await pg.evaluate(()=>TAB==='kalender'),'Vereinsschild: Der Abreißkalender öffnet den Kalender');
// Kacheln in Kader und Stab (W5c5), Aufstellung und Pokal (W5c6, 29.11., noch nie gelaufen): Kachelzeile oben, keine mit undefined oder NaN (im Pokal vor dem ersten Spiel zwei)
for(const [name,mind] of [['Pokal',2]]){ /* Stab und Aufstellung haben seit K35c W5c13 eigene Bildschirme, Prüfung darunter */await tabClick(name);
  const kk=await pg.evaluate(()=>{const k=[...document.querySelectorAll('.kacheln .kachel')];return{n:k.length,kaputt:k.filter(x=>/undefined|NaN/.test(x.textContent)).map(x=>x.getAttribute('aria-label'))};});
  pruef(kk.n>=mind&&!kk.kaputt.length,`${name}: Kachelzeile oben, keine Kachel mit undefined oder NaN`,`${kk.n} Kacheln${kk.kaputt.length?', kaputt: '+kk.kaputt.join(', '):''}`);}
// Stab und Aufstellung auf einem Bildschirm (K35c W5c13, Prüfung HO3): Platzkacheln um das Wappen, drei Spalten; nirgends undefined oder NaN
await tabClick('Stab');const skn=await pg.evaluate(()=>{const k=[...document.querySelectorAll('.stab-k')];return{n:k.length,mitte:!!document.querySelector('.stab-mitte'),kaputt:k.filter(x=>/undefined|NaN/.test(x.textContent)).length};});
pruef(skn.n>=10&&skn.mitte&&!skn.kaputt,'Stab: Platzkacheln um das Wappen, keine mit undefined oder NaN',JSON.stringify(skn));
await tabClick('Aufstellung');const asn=await pg.evaluate(()=>({n:document.querySelectorAll('.as-schirm > .as-spalte').length,kaputt:/undefined|NaN/.test(document.querySelector('main').textContent)}));
pruef(asn.n===3&&!asn.kaputt,'Aufstellung: drei Spalten, nirgends undefined oder NaN',JSON.stringify(asn));
await tabClick('Kader');if(!(await pg.$('.kd-karte .pkopf')))pruef(false,'Kader: beim Öffnen ist ein Spieler gewählt (K35d N64)');await pg.click('.kd-liste tr.click >> nth=1'); /* der erste ist schon gewählt */const kdn=await pg.evaluate(()=>({karte:!!document.querySelector('.kd-karte .pkopf'),fokus:!!document.activeElement&&!!document.activeElement.closest('.kd-karte'),ov:!!document.getElementById('ov').innerHTML,kaputt:/undefined|NaN/.test(document.querySelector('main').textContent)}));
pruef(kdn.karte&&kdn.fokus&&!kdn.ov&&!kdn.kaputt,'Kader: Klick zeigt die Karte rechts, Fokus darauf, kein Fenster (K35c W5c13)',JSON.stringify(kdn));
// Eigene Wappen (K39 §3.1, W5e2): Bild mit Dateiname = Kürzel über die Einstellungen (Zahnrad) laden, Kopfzeile zeigt es, nicht im Spielstand; Entfernen stellt das erzeugte Wappen her
const mb=await pg.$('header button.einst');
if(mb){await mb.click();const fi=await pg.$('input[type=file][onchange*="eigeneWappenLaden"]');
  if(fi){const kurz=await pg.evaluate(()=>myT().sh);
    await fi.setInputFiles({name:kurz+'.png',mimeType:'image/png',buffer:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=','base64')});
    await pg.waitForFunction(()=>!!document.querySelector('header .club img.wp'),null,{timeout:3000}).catch(()=>{});
    pruef(await pg.evaluate(()=>!!document.querySelector('header .club img.wp')&&!JSON.stringify(S).includes('data:image')),'Eigene Wappen: Bild geladen, in der Kopfzeile, nicht im Spielstand');
    await pg.evaluate(()=>eigeneWappenLoeschen());
    pruef(await pg.evaluate(()=>{const i=document.querySelector('header .club img.wp');return wappenDatei(myT().sh,myT().name)?!!i&&/bilder\/wappen\//.test(i.getAttribute('src')):!i&&!!document.querySelector('header .club svg.wp');}),'Eigene Wappen: Entfernen stellt das Wappen des Vereins wieder her (Datei oder erzeugt)');} /* REGELN ist eingefroren (T35.2) */
  else pruef(false,'Eigene Wappen: Die Einstellungen haben die Auswahl');
  await pg.evaluate(()=>closeOv());}
// Sequenzen (K39 §3.4, W5e3): Torjubel mit Konfetti bei „an“, nichts bei „aus“, Konfetti verschwindet von selbst
const seq=await pg.evaluate(async()=>{const warte=ms=>new Promise(r=>setTimeout(r,ms));sequenzSetzen('an');torSequenz(true,'#c8102e');const an=document.querySelectorAll('.konfetti i').length;
  await warte(2600);const weg=!document.querySelector('.konfetti');sequenzSetzen('aus');torSequenz(true,'#c8102e');const aus=!document.querySelector('.konfetti');sequenzSetzen('an');return{an,weg,aus};});
pruef(seq.an>=20&&seq.weg&&seq.aus,'Sequenzen: Konfetti bei „an“, verschwindet von selbst, nichts bei „aus“',JSON.stringify(seq));
// Saisonwechsel (K39 §3.3, W5e8): Bildschirm mit Tafel und Tipp bei neuer Saison, blockiert keine Klicks, verschwindet von selbst
const sw=await pg.evaluate(async()=>{const warte=ms=>new Promise(r=>setTimeout(r,ms));SAISON_GESEHEN=`${S.seed}|${S.season-1}`;saisonSequenz();const el=document.querySelector('.saisonwechsel');
  const da=!!el&&el.textContent.includes(String(S.season))&&getComputedStyle(el).pointerEvents==='none';await warte(3300);return{da,weg:!document.querySelector('.saisonwechsel')};});
pruef(sw.da&&sw.weg,'Saisonwechsel: Tafel mit neuer Saison, klickdurchlässig, verschwindet von selbst',JSON.stringify(sw));
// Klang (K41, W5f): Einstellungen (Zahnrad) und Taste M schalten um (den Stumm-Knopf im Kopf gibt es seit der Kachelwand nicht mehr), die Wahl steht im Browser,
// nicht im Spielstand; alle Klänge laufen ohne Fehler
const tonAn=()=>pg.evaluate(()=>klangEinst().an);
const ton0=await tonAn();await pg.evaluate(()=>closeOv());await pg.click('header button.einst');await pg.click('.ovb input.klang-an');const ton1=await tonAn();await pg.evaluate(()=>closeOv());
const tonAus=await pg.evaluate(()=>{try{return JSON.parse(localStorage.getItem(REGELN.klang.schluessel)).an===false&&!JSON.stringify(S).includes('flutlicht-klang');}catch(e){return false;}});
await pg.evaluate(()=>document.body.focus());await pg.keyboard.press('m');const ton2=await tonAn();
await pg.evaluate(()=>['klick','brief','pfiff','pfiff3','jubel','raunen'].forEach(a=>klang(a)));
pruef(ton0===true&&ton1===false&&tonAus&&ton2===true,'Klang: Einstellungen und Taste M schalten um, Wahl nur im Browser',`${ton0} → ${ton1} → ${ton2}`);
await tabClick('Mannschaft');const zeile=await pg.$('.kb-spieler tr.click'); /* im Kader steht die Karte seit K35c W5c13 rechts, die Kabine öffnet sie als Fenster */
if(zeile){await zeile.click();await axeLauf('Spielerkarte');
  const fokus=await pg.evaluate(()=>{const a=document.activeElement;return !!a&&!!a.closest('.ovb');});pruef(fokus,'Fenster: Beim Öffnen liegt der Fokus im Fenster');
  await pg.keyboard.press('Escape');pruef(await pg.evaluate(()=>!document.getElementById('ov').innerHTML),'Fenster: Escape schließt die Spielerkarte');}
else hinweise.push('keine Kaderzeile zum Öffnen gefunden');
// Tastatur: vom Seitenanfang mit Tab zu „Tag beenden“, jeder Fokus sichtbar und kein div ohne Rolle
await tabClick('Büro');await pg.evaluate(()=>{document.activeElement&&document.activeElement.blur&&document.activeElement.blur();window.scrollTo(0,0);const h=document.querySelector("header.top")||document.body;h.setAttribute("tabindex","-1");h.focus();h.removeAttribute("tabindex"); /* Startpunkt an den Seitenanfang: Nach blur() macht Chrome sonst an der zuletzt fokussierten Stelle weiter (T1.4) */});
let gefunden=false,schritte=0;const unsichtbar=[];
for(;schritte<80&&!gefunden;schritte++){await pg.keyboard.press('Tab');const f=await pg.evaluate(()=>{const a=document.activeElement;if(!a||a===document.body)return null;const r=a.getBoundingClientRect();
    return{text:(a.innerText||a.value||a.getAttribute('aria-label')||'').trim().slice(0,40),tag:a.tagName,rolle:a.getAttribute('role'),sichtbar:r.width>0&&r.height>0,go:!!(a.matches&&a.matches('header .go'))};});
  if(!f)continue;if(!f.sichtbar||(f.tag==='DIV'&&!f.rolle))unsichtbar.push(`${f.tag} „${f.text}“`);if(f.go)gefunden=true; /* „Weiter“ oder „Zum Anpfiff“ seit K35e R6 (W5e3), darum über header .go */}
pruef(gefunden,'Tastatur: „Weiter“ (header .go) mit Tab erreichbar',`${schritte} Schritte`);
pruef(!unsichtbar.length,'Tastatur: jeder Fokus sichtbar, kein div ohne Rolle',unsichtbar.slice(0,5).join(', ')||null);
if(gefunden){const vor=await pg.evaluate(()=>S.tag);await pg.keyboard.press('Enter');await pg.waitForTimeout(150);
  const nach=await pg.evaluate(()=>({tag:S.tag,ov:!!document.getElementById('ov').innerHTML}));
  pruef(nach.tag!==vor||nach.ov,'Tastatur: Enter auf „Tag beenden“ geht weiter (oder öffnet den Vorbericht beziehungsweise eine Erinnerung)',`Tag ${vor} → ${nach.tag}${nach.ov?', Fenster offen':''}`);}
// Spielstand (Diskette): Fokus und Escape
const menu=await pg.$('header button.menue');if(menu){await pg.evaluate(()=>closeOv());await menu.click();await axeLauf('Spielstand');await pg.keyboard.press('Escape');
  pruef(await pg.evaluate(()=>!document.getElementById('ov').innerHTML),'Fenster: Escape schließt den Spielstand');}
else pruef(false,'Vereinsschild: Diskette für den Spielstand');
// Gegner-Bericht (K44): mit der Karte „Stärken und Schwächen“, axe wie bei den übrigen Fenstern, Escape schließt (Tag danach zurück)
{const g=await pg.evaluate(()=>{closeOv();const t0=S.tag;let d=t0;for(;d<t0+90&&!naechsterGegner();d++)S.tag=d+1;if(!naechsterGegner()){S.tag=t0;return null;}gegnerBericht();
    return{t0,karte:[...document.querySelectorAll('#ov .gi h3')].some(h=>/Stärken und Schwächen/.test(h.textContent))};});
  pruef(g&&g.karte,'Gegner-Bericht: Karte „Stärken und Schwächen“ (K44 §4.4)');
  if(g){await axeLauf('Gegner-Bericht');await pg.keyboard.press('Escape');pruef(await pg.evaluate(()=>!document.getElementById('ov').innerHTML),'Fenster: Escape schließt den Gegner-Bericht');
    await pg.evaluate(t=>{closeOv();S.tag=t;render();},g.t0);}}
// Darstellung (Welle 5b, 30.11.): nur noch hell (Grund #e6f4f8), ein altes „dunkel“ im Browser gilt als hell; Schrift und Größe am Zahnrad, beide bleiben nach dem Neuladen
const grund=()=>pg.evaluate(()=>getComputedStyle(document.body).backgroundColor),attr=n=>pg.evaluate(n=>document.documentElement.getAttribute(n),n),zoom=()=>pg.evaluate(()=>document.documentElement.style.zoom);
pruef(await attr('data-thema')===null&&await grund()==='rgb(230, 244, 248)','Darstellung: hell (Kachelwand)',await grund());
const einst=await pg.$('header button.einst');
if(einst){await pg.evaluate(()=>closeOv());await einst.click();await axeLauf('Einstellungen');
  const kr=await pg.$(`.ovb .wahlreihe button[onclick^="schriftSetzen('kraeftig')"]`);
  if(kr){await kr.click();pruef(await attr('data-schrift')==='kraeftig','Einstellungen: Schrift „kräftig“ gilt sofort');}else pruef(false,'Einstellungen: Auswahl der Schrift');
  const gr=await pg.$(`.ovb .wahlreihe button[onclick^="groesseSetzen('115')"]`);
  if(gr){await gr.click();pruef(await zoom()==='1.15','Einstellungen: Größe 115 % gilt sofort',await zoom());}else pruef(false,'Einstellungen: Auswahl der Größe');
  await pg.keyboard.press('Escape');pruef(await pg.evaluate(()=>!document.getElementById('ov').innerHTML),'Fenster: Escape schließt die Einstellungen');
  for(const t of ['Büro','Kader','Aufstellung','Tabelle','Finanzen']){await tabClick(t);await axeLauf(`Ansicht ${t} (kräftig, 115 %)`);}
  // Büro als Szene (Wunsch des Nutzers 30.11.): am Zahnrad wählbar, die Dinge im Bild sind Knöpfe, darunter alle Kacheln klein
  await pg.evaluate(()=>ansichtSetzen('szene'));await tabClick('Büro');await axeLauf('Büro als Szene');
  const sz=await pg.evaluate(()=>({dinge:document.querySelectorAll('main .szene [role=button]').length,klein:document.querySelectorAll('main .wand.klein .bk').length}));
  pruef(sz.dinge===9&&sz.klein>=20,'Büro als Szene: neun Dinge zum Anklicken, darunter alle Kacheln klein',JSON.stringify(sz));
  const anrufe=await pg.evaluate(()=>S.offers.length);await pg.click(`main .szene [onclick="szeneKlick('telefon')"]`); /* Name steht im <title> (Prüfung HK10) */
  pruef(await pg.evaluate(a=>TAB===(a?'buero':'transfer'),anrufe),'Büro als Szene: Das Telefon öffnet die Transfers, mit Angeboten die Angebote im Büro');
  await pg.evaluate(()=>ansichtSetzen('kacheln'));
  await pg.reload();pruef(await attr('data-schrift')==='kraeftig'&&await zoom()==='1.15','Darstellung: Schrift und Größe bleiben nach dem Neuladen');
  await pg.evaluate(()=>{localStorage.setItem(REGELN.darstellung.schluessel,'dunkel');schriftSetzen('schlicht');groesseSetzen(100);});
  pruef(await attr('data-thema')===null&&await attr('data-schrift')===null&&await zoom()===''&&await grund()==='rgb(230, 244, 248)','Darstellung: altes „dunkel“ gilt als hell, zurück auf schlicht und 100 %');}
else pruef(false,'Vereinsschild: Zahnrad für die Einstellungen');
await b.close();
if(hinweise.length)console.log('\nHINWEISE\n'+hinweise.join('\n'));
console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
})();
