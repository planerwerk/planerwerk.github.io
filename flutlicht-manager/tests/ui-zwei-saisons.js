// Zwei Saisons über die echte Oberfläche spielen: „Tag beenden“, Erinnerungen, Konferenz, Transfers, Verträge, Zweite Mannschaft (U9d),
// Speichern und Laden, Entlassung, Handy-Breite, Kabine mit Kapitän, Ansprache, Teamevent, Rolle und Gesprächen (K14, K15). Nach jedem Halt werden die Spieldaten geprüft.
const {chromium}=require('playwright');const path=require('path');const PRUEFUNGEN=require('./pruefungen.js');
const FILE='file://'+path.resolve(__dirname,'..','index.html');
const problems=[];const note=(w,m)=>{problems.push(`[${w}] ${m}`);};
const seasons=[];const actlog=[];const done=new Set();let rem=0,stops=0;const proWoche={};
const TABS=['Büro','Kalender','Kader','Kabine','Aufstellung','Tabelle','Spielplan','Pokal','Statistik','Transfers','Finanzen','Sponsoren','Stadion','Training & Jugend','Vorstand','Presse','Post','Ärzte','Nachwuchs','Fans']; // eigene Seiten seit W5h2 und W5h3 (Prüfung HK3)
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:900}});const pg=await ctx.newPage();
pg.on('pageerror',e=>note('JS','PAGEERR '+e.message+' | '+(e.stack||'').split('\n').slice(1,3).join(' ')));
pg.on('console',m=>{if(m.type()==='error')note('JS','CONSOLE '+m.text());});
// Fortschritt sofort ausgeben und Zeitgrenzen (Lauf 39, T39.10: der Lauf hing ohne Ausgabe). page.evaluate kennt keine Zeitgrenze, darum mitZeit.
let WO='Start',ZULETZT=Date.now();const T0=Date.now(),schritt=w=>{WO=w;ZULETZT=Date.now();console.error(`[ui-zwei-saisons ${Math.round((Date.now()-T0)/1000)} s] ${w}`);};
// Wächter: 4 Minuten ohne Fortschritt heißt Hänger (etwa eine Endlosschleife im Spiel, dann kehrt kein page.evaluate zurück). Dann Stelle und Befunde ausgeben und beenden.
setInterval(()=>{if(Date.now()-ZULETZT<240000)return;console.error(`HÄNGER: seit ${Math.round((Date.now()-ZULETZT)/1000)} s kein Fortschritt, zuletzt bei: ${WO}`);console.log('PROBLEME ('+problems.length+')\n'+([...new Set(problems)].slice(0,60).join('\n')||'keine'));process.exit(2);},10000).unref();
const mitZeit=(p,was,ms=60000)=>Promise.race([p,new Promise((_,f)=>setTimeout(()=>f(new Error('Zeitüberschreitung ('+ms/1000+' s): '+was)),ms))]);
pg.setDefaultTimeout(45000);
// Spielstände älterer Testversionen werden beim Start gelöscht
schritt('Start');await pg.goto(FILE);schritt('Seite geladen');await mitZeit(pg.evaluate(()=>{localStorage.clear();localStorage.setItem('flutlicht-manager-v1','{"v":1}');localStorage.setItem('flutlicht-manager-v2','{"v":2}');}),'alte Spielstände setzen');await pg.reload();schritt('neu geladen');
if(await pg.evaluate(()=>!!(localStorage.getItem('flutlicht-manager-v1')||localStorage.getItem('flutlicht-manager-v2'))))note('Start','alte Spielstände nicht gelöscht');
if(await pg.$('button:text-is("Weiterspielen")'))note('Start','alter Spielstand wird zum Weiterspielen angeboten');
// Dieser Lauf spielt „Alles frei“ (ohne Lernstufen), damit jede Funktion von Anfang an bedient werden kann. Die Lernstufen prüft tests/ui-lernstufen.js.
schritt('Einstieg');await pg.click('#neu');await pg.fill('#mgr','Testtrainer');await pg.click('#weiter');await pg.click('#weiter');await pg.click('[data-verein="SCF"]');await pg.click('#weiter');await pg.click('#ln-0');await pg.click('summary:text-is("Mehr")');await pg.fill('#seed','4711');await pg.click('#weiter');schritt('Anpfiff');await pg.click('#losgehts');schritt('Büro');
for(let i=0;i<30&&await pg.$('#ag-weiter, #ag-antw-0');i++)await pg.click((await pg.$('#ag-nein'))?'#ag-nein':(await pg.$('#ag-antw-0'))?'#ag-antw-0':'#ag-weiter'); /* Präsident: erst antworten, dann Weiter (K35f W5f4); höchstens 30 Klicks */
schritt('Meldungen weggeklickt');await mitZeit(pg.evaluate(()=>{if(typeof tourEnde==='function')tourEnde();if(S&&S.auf){delete S.auf;closeOv();}}),'Tour und Meldungen schließen'); /* „Nein danke“ statt Tour (Lauf 37, T37.1) */ /* Tour zum Mitmachen (K35d N57) hier aus */ /* Einstieg als Szene seit K35c W5c1 */
await mitZeit(pg.evaluate(PRUEFUNGEN),'Prüfungen laden');schritt('Prüfungen geladen');
if(await pg.evaluate(()=>S.seed)!==4711)note('Start','Seed aus dem Startbildschirm nicht übernommen');
const st=()=>pg.evaluate(()=>({phase:S.phase,tag:S.tag,wk:Math.floor((S.tag-S.plan.start)/7),season:S.season,fired:S.fired,team:S.teams[S.my].name,datum:datumKurz(S.tag)}));
// Ansicht öffnen wie ein Spieler (Kachelwand, 30.11.): zurück ins Büro, dann die Kachel; den Kalender über den Abreißkalender im Vereinsschild
const NAV={'Büro':null,'Kalender':'kal','Kader':'kader','Kabine':'kabine','Aufstellung':'aufstellung','Tabelle':'tabelle','Spielplan':'spielplan','Pokal':'pokal','Statistik':'statistik','Transfers':'transfers','Finanzen':'finanzen','Sponsoren':'sponsoren','Stadion':'stadion','Training & Jugend':'training','Stab':'stab','Vorstand':'vorstand','Presse':'presse','Post':'post','Ärzte':'medizin','Nachwuchs':'nachwuchs','Fans':'fans','Zuhause':'zuhause'};
const evWeg=async()=>{for(let i=0;i<20&&await pg.$('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');i++)await pg.click('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');await pg.evaluate(()=>{if(S&&S.tour)tourEnde();}); /* die Tour startet nach dem ersten Zielgespräch von selbst (W5i5) */}; /* auch das Ergebnis einer Entscheidung (K35d N59) */ /* Ereignisfenster (K35c W5c5) mit „Später“ schließen */
const tabClick=async t=>{await evWeg();if(!(t in NAV))throw new Error('Ansicht unbekannt: '+t);await pg.evaluate(()=>{if(document.querySelector('#ov .ovb .x, #ov .ag-kopf'))closeOv();}); /* auch Meldungs- und Ereignisfenster ohne ✕ (T37.1) */if(await pg.$('.akopf .zurueck')){await pg.click('.akopf .zurueck');await evWeg();} /* im Büro kann gleich ein Entscheidungsfenster aufgehen (Lauf 41) */const n=NAV[t];if(n==='kal')await pg.click('header .kal');else if(n){const s=`.bk[data-nav="${n}"]`;if(await pg.$(s+'.zu')||!(await pg.$(s)))await pg.evaluate(x=>kachelOeffnen(x),n);else await pg.click(s);}await evWeg();};
const closeModal=async()=>{const x=await pg.$('.ovb .x');if(x)await x.click();else await pg.evaluate(()=>closeOv());};
const akteTeil=async k=>{const b=await pg.$(`#ov [data-f="pkov-${k}"]`);if(b)await b.click();}; // Spielerfenster: Teil der Akte wählen (W5k7 Rest, 15.12.2026), Stimmung und Scouting sind dort sonst verborgen
const msgOrClosed=async()=>{await pg.waitForTimeout(60);const open=await pg.$('#msg');if(open){const m=(await open.innerText()).trim();if(m){await closeModal();return 'abgelehnt: '+m;}}return 'OK';}; /* ein leeres #msg der eingebetteten Karte zählt nicht (Prüfung HP4) */
const once=k=>{if(done.has(k))return false;done.add(k);return true;};

async function actions(s,tag){const wk=s.wk,yr=s.season,K=yr+':'+wk+':';
 await tabClick('Post'); /* offene Entscheidungen stehen seit K35c W5c5 oben in der Post (Prüfung HO7) */
 // Karriere (K35d-karriere §6): eine Nebenquest annehmen und einmal ein Auto kaufen, vom Privatkonto
 const nq=await pg.$('.nq-angebot button.go');if(nq&&once('nq'+yr)){await nq.click();await evWeg();const n=await pg.evaluate(()=>S.nq?S.nq.aktiv.length:0);if(!n)note(tag,'Nebenquest angenommen, aber keine aktiv');else actlog.push(tag+' Nebenquest angenommen');await tabClick('Post');}
 if(yr===2026&&wk>=2&&once('auto')){await tabClick('Zuhause');await pg.click('#zh-r-auto');const k0=await pg.evaluate(()=>S.privat.konto);await pg.click('#zh-auto-0');await pg.click('#zh-ja');await closeModal();
   const k1=await pg.evaluate(()=>S.privat.konto),a=await pg.evaluate(()=>S.privat.auto);if(!(k1<k0)||a!==0)note(tag,`Auto gekauft, aber Konto ${k0} → ${k1}, Auto ${a}`);else actlog.push(tag+' Kleinwagen gekauft');await tabClick('Post');}
 const sp=await pg.$$('.card:has(h3:text-is("Trikotsponsor wählen")) .opt');if(sp.length&&wk>=1){await sp[yr%3].click();actlog.push(tag+' Sponsor gewählt');}
 const acc=await pg.$$('button:text-is("Annehmen")');if(acc.length&&once(K+'angebot')){if(wk%3){await acc[0].click();actlog.push(tag+' Angebot angenommen');}else{await (await pg.$('button:text-is("Ablehnen")')).click();actlog.push(tag+' Angebot abgelehnt');}}
 if(yr===2026&&wk===1&&once(K+'taktik')){await tabClick('Aufstellung');await pg.click('[data-form="4-3-3"]');await pg.click('[data-tac="O"]');await pg.click('[data-ein="H"]'); /* Schalter seit K35c W5c13 */
   await pg.click('[data-slot="5"]');const opts=await pg.$$('.as-liste button.as-p:not([disabled])');if(opts.length)await opts[0].click(); /* Platz, dann Spieler statt Auswahlliste (T35.5) */
   await pg.click('button:text-is("Beste Elf")');
   // Taktik (K06): Spielstil, Rolle, Einstellung, Elfmeterschütze
   await pg.click('[data-stil="pressing"]');const rs=await pg.$$('.rollesel');if(rs.length)await rs[0].selectOption({index:1});await pg.click('[data-einst="saison"]');
   await pg.click('button:text-is("Schützen")');const el=await pg.$$('.ovb .schuetzen select');if(el.length){const v=await el[0].evaluate(x=>x.options[1]&&x.options[1].value);if(v)await el[0].selectOption(v);}else note(tag,'Schützen: keine Auswahl im Fenster');await closeModal(); /* Schützen als Fenster seit K35c W5c13 (Prüfung HO7) */
   const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Aufstellung: '+sc);actlog.push(tag+' Taktik geändert (System, Stil, Rolle, Einstellung, Schütze)');}
 if(yr===2026&&wk===2&&once(K+'verein')){await tabClick('Training & Jugend');await pg.click('.opt:has(b:text-is("Aufbau"))');await tabClick('Nachwuchs');await pg.click('.opt:has(b:text-is("Stufe 4"))'); /* Jugendarbeit auf der Seite Nachwuchs seit W5h3 */ 
   await tabClick('Finanzen');await pg.fill('#price','38');await pg.locator('#price').dispatchEvent('change');await pg.click('button:text-is("+5 Mio € leihen")');
   await tabClick('Stadion');await pg.click('button[data-bau="cap"]');{const j=await pg.$('#ba-ja:not([disabled])');if(j)await j.click();else note(tag,'Bauantrag Tribüne ohne „Bauen lassen“');await closeModal();} /* Bau nur über den Bauantrag (K35d N73) */
   actlog.push(tag+' Training hart, Jugend 4, Preis 38, Kredit, Tribüne');
   // Zweite Mannschaft (K08 §5.6, U9d): Budget, ein Jugendspieler in die Zweite, Spielerkarte eines Amateurs, Aufrücken
   await tabClick('Nachwuchs');await pg.click('button[data-f="st-nachwuchs-zweite"]'); /* Unterreiter seit UX2 (Prüfung KU3) */const zk='.card:has(h2:text-is("Zweite Mannschaft"))';
   if(!await pg.$(zk+' .opt'))note(tag,'Zweite: keine Karte mit Budget (Freiburg hat eine Zweite in der Regionalliga Südwest)');
   else{await pg.click(zk+' .opt:has(b:text-is("Stufe 5"))');const z0=await pg.evaluate(()=>zweiteKader().length);await pg.click('button[data-f="st-nachwuchs-jugend"]');const jb=await pg.$('.card:has(h2:text-is("Jugendkader")) button:text-is("In die Zweite")');
     if(jb)await jb.click();const z1=await pg.evaluate(()=>({n:zweiteKader().length,stufe:zweiteStufe(),liga:zweiteLigaName()}));if(z1.stufe!==5||(jb&&z1.n!==z0+1))note(tag,'Zweite: Stufe oder Wechsel aus der Jugend ohne Wirkung '+JSON.stringify(z1));
     await pg.click('button[data-f="st-nachwuchs-zweite"]');await pg.click(zk+' button[data-f="zw-kader"]'); /* Untermenü der Zweiten (Test 6, W5k7): der Kader steht unter „Kader“ */await pg.click(zk+' tbody tr');await pg.waitForTimeout(60);const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spielerkarte der Zweiten: '+sc);
     const k0=await pg.evaluate(()=>squad(S.my).length);const hoch=await pg.$('button:text-is("In den Profikader holen")');if(hoch){await hoch.click();if(await pg.evaluate(()=>squad(S.my).length)!==k0+1)note(tag,'Zweite: Aufrücken ohne Wirkung');}else{note(tag,'Zweite: Spielerkarte ohne Aufrücken');await closeModal();}
     actlog.push(tag+` Zweite (${z1.liga}): Stufe 5, Jugendspieler hin, einer zu den Profis`);}}
 if((wk===3||wk===18)&&once(K+'kauf')){const id=await pg.evaluate(()=>{const t=myT(),lv=teamLevel(S.my);const c=S.pl.filter(p=>p.team>=0&&p.team!==S.my&&p.list&&p.str>lv-3&&askPrice(p)<t.cash*0.7).sort((a,b)=>b.str-a.str);return c.length?c[0].id:null;});
   if(id!=null){await pg.evaluate(i=>openP(i),id);await pg.click('button:text-is("Angebot abgeben")');actlog.push(tag+' Kauf Listenspieler: '+await msgOrClosed());}else actlog.push(tag+' kein passender Listenspieler');
   const star=await pg.evaluate(()=>{const c=S.pl.filter(p=>p.team===0&&!p.list).sort((a,b)=>b.str-a.str);return c[0].id;});
   await pg.evaluate(i=>openP(i),star);
   if(await pg.evaluate(i=>stammGeschuetzt(PIX.get(i)),star)){const t=await pg.$eval('#ov',e=>e.innerText);if(!/Stammspieler/.test(t)||await pg.$('#fee'))note(tag,'Bayern-Star geschützt, aber die Karte sagt es nicht');await closeModal();actlog.push(tag+' Bayern-Star: Stammspieler, kein Angebot möglich');} /* K35l W5l7 Stammspielerschutz: kein Angebotsfeld */
   else{await pg.fill('#fee','0.5');await pg.click('button:text-is("Angebot abgeben")');actlog.push(tag+' Billigangebot für Bayern-Star: '+await msgOrClosed());}}
 if(wk===4&&yr===2026&&once(K+'menue')){await pg.click('header button.einst'); /* Erinnerungen stehen seit 30.11. in den Einstellungen (Zahnrad) */ const cb=await pg.$$('.ovb .pick input[onchange^="erinnerungAus"]'),soll=await pg.evaluate(()=>Object.keys(REGELN.kalender.erinnerungen).length);if(cb.length!==soll)note(tag,`Menü: ${cb.length} statt ${soll} Erinnerungs-Schalter`);
   await cb[1].click();const aus=await pg.evaluate(()=>!erinnerungAn('aufstellung'));await cb[1].click();const an=await pg.evaluate(()=>erinnerungAn('aufstellung'));if(!aus||!an)note(tag,'Erinnerung lässt sich nicht ab- und wieder anschalten');await closeModal();
   await tabClick('Kalender');await pg.click('button[aria-label="Monat vor"]');await pg.click('button[aria-label="Monat vor"]');const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Kalender: '+sc);await pg.click('button:text-is("Heute")');actlog.push(tag+' Menü-Schalter und Kalender geprüft');}
 if(wk===5&&once(K+'frei')){await tabClick('Transfers');await pg.click('[data-tf-lg="f"]');const row=await pg.$('.tm-k[data-pid]');if(row){await row.click();await pg.click('.tm-akte button.tm-gross');await pg.click('button:text-is("Verpflichten")');actlog.push(tag+' Vereinsloser: '+await msgOrClosed());await closeModal();} /* Markt mit Karten, Filterknöpfen und Akte seit K35d W5d9 */
   await pg.click('[data-tf-lg="f"]');await pg.fill('#tf_q','Bayern');await pg.locator('#tf_q').dispatchEvent('change');await pg.click('#tf_list');await pg.click('[data-tf-max="5"]');
   await pg.click('[data-tf-pos="ST"]');await pg.click('[data-tf-alt="jung"]');await pg.click('[data-tf-sort="preis"]');await pg.click('[data-tf-ans="liste"]');await pg.click('[data-tf-ans="karten"]');await pg.fill('#tf_q','');await pg.locator('#tf_q').dispatchEvent('change');await pg.evaluate(()=>trReset());}
 if(wk===6&&once(K+'liste')){const id=await pg.evaluate(()=>squad(S.my).sort((a,b)=>a.str-b.str)[0].id);await pg.evaluate(i=>openP(i),id);
   await pg.fill('#ask',String(await pg.evaluate(i=>(value(PIX.get(i))*0.8/1e6).toFixed(1),id)));await pg.click('button:text-is("Auf die Transferliste setzen")');await closeModal();actlog.push(tag+' Spieler auf Transferliste');}
 if(yr===2026&&wk===8&&once(K+'export')){await pg.click('header button.menue');await pg.click('summary:text-is("Erweitert")');const exp=await pg.$eval('#exp',e=>e.value); /* Text-Code unter „Erweitert“ seit K35l W5l5 */const before=await pg.evaluate(()=>JSON.stringify(S));
   if(exp!==before)note(tag,'Export-Code weicht vom Spielstand ab');await pg.fill('#imp',exp);await pg.click('button:text-is("Code laden")');if(await pg.$('#laden-ja'))await pg.click('#laden-ja'); /* seit GK (762d613) fragt das Spiel vor dem Ersetzen (T21.2) */
   const after=await pg.evaluate(()=>JSON.stringify(S));if(after!==before)note(tag,'Import ergibt anderen Spielstand');
   await pg.click('header button.menue');await pg.click('summary:text-is("Erweitert")');await pg.fill('#imp','{"v":1,"teams":[],"pl":[]}');await pg.click('button:text-is("Code laden")');if((await pg.evaluate(()=>JSON.stringify(S)))!==before)note(tag,'Code der Version 1 wurde geladen');
   await closeModal();actlog.push(tag+' Export/Import geprüft');}
 if(yr===2026&&wk===12&&once(K+'reload')){const before=await pg.evaluate(()=>JSON.stringify(S));await pg.reload();await pg.click('button:text-is("Weiterspielen")');await pg.evaluate(PRUEFUNGEN);const after=await pg.evaluate(()=>JSON.stringify(S));
   if(before!==after){const A=JSON.parse(before),B=JSON.parse(after),ks=[...new Set([...Object.keys(A),...Object.keys(B)])].filter(k=>JSON.stringify(A[k])!==JSON.stringify(B[k]));note(tag,'Nach Neuladen anderer Stand: '+ks.slice(0,5).map(k=>k+' '+String(JSON.stringify(A[k])).slice(0,80)+' → '+String(JSON.stringify(B[k])).slice(0,80)).join(' | '));}actlog.push(tag+' Neu geladen, weitergespielt');}
 // Kabine (K14, K15): Kapitän, Mannschaftsansprache, Teamevent, Kaderrolle und Gespräch mit einem Bankspieler
 if(yr===2026&&wk===7&&once(K+'kabine')){await tabClick('Kabine');const opts=await pg.$$eval('#kapsel option',o=>o.map(x=>x.value));if(opts.length>1)await pg.selectOption('#kapsel',opts[1]);
   const kap=await pg.evaluate(()=>myT().kap);if(String(kap)!==opts[1])note(tag,'Kapitän nicht gesetzt');
   const vor=await pg.evaluate(()=>(myT().mans||[]).length);await pg.click('[data-ans] >> nth=0'); /* Ansprache als Knöpfe seit K35c W5c13 */if(await pg.evaluate(()=>(myT().mans||[]).length)!==vor+1)note(tag,'Mannschaftsansprache nicht gehalten');
   const kosten=await pg.evaluate(()=>myT().cash);await pg.click('button.bkn[aria-label^="Mannschaftsausflug"]'); /* Bildknopf „Ausflug“ seit W5i10 */if(await pg.evaluate(()=>myT().cash)>=kosten)note(tag,'Mannschaftsausflug ohne Kosten');
   const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Kabine: '+sc);
   const id=await pg.evaluate(()=>squad(S.my).filter(p=>p.inj<=0).sort((a,b)=>(a.ea||0)-(b.ea||0))[0].id);await pg.evaluate(i=>openP(i),id);
   await akteTeil('stimmung');await pg.click('#pk-kr-rotation');if(await pg.evaluate(i=>PIX.get(i).kr,id)!=='rotation')note(tag,'Kaderrolle nicht gesetzt');
   await pg.click('button:text-is("Gespräch führen")');await pg.click('[data-thema="rolle"]');await pg.click('[data-haltung="v"]'); /* Gespräch als Fenster seit K35c W5c7 */const m=(await pg.$eval('#gmsg',e=>e.textContent)).trim();if(!m)note(tag,'Gespräch ohne Antwort');
   const sc2=await pg.evaluate(()=>__scan());if(sc2)note(tag,'Spielerkarte mit Gespräch: '+sc2);await closeModal();actlog.push(tag+' Kabine: Kapitän, Ansprache, Teamevent, Rolle, Gespräch („'+m.slice(0,60)+'“)');}
 // Scouting (K18): Stärke fremder Spieler als Spanne, Beobachtung über die Spielerkarte, Suchauftrag im Transfermarkt
 if(yr===2026&&wk===9&&once(K+'scout')){await tabClick('Transfers');const sp=await pg.$$eval('.tm-k[data-spanne]',x=>x.slice(0,20).map(e=>e.getAttribute('data-spanne')));if(!sp.some(t=>t.includes('–')))note(tag,'Transfermarkt zeigt keine Spannen');
   const id=await pg.evaluate(()=>S.pl.find(p=>p.team>=0&&p.team!==S.my&&S.teams[p.team].lg===2).id);await pg.evaluate(i=>openP(i),id);
   await akteTeil('scout');const b=await pg.$('button:text-is("Beobachten lassen")');if(b){await b.click();if(!(await pg.evaluate(i=>(S.auftraege||[]).some(a=>a.pid===i),id)))note(tag,'Beobachtung nicht angelegt');}else note(tag,'Kein Knopf zum Beobachten');
   const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spielerkarte fremd: '+sc);await closeModal();
   await tabClick('Transfers');const sb=await pg.$('.as-kopf button:text-is("Suchauftrag")');if(sb){await sb.click();const s2=await pg.$('.ovb button:text-is("Suchauftrag starten")');if(s2){await pg.selectOption('.ovb #su_pos','ST');await s2.click();if(!(await pg.evaluate(()=>(S.auftraege||[]).some(a=>a.art==='suche'))))note(tag,'Suchauftrag nicht angelegt');if(!(await pg.$('.ovb [data-dlg]')))note(tag,'Suchauftrag: Fenster nach dem Start weg');}await closeModal();}else note(tag,'Kein Knopf „Suchauftrag“ auf dem Transfermarkt'); /* Suchauftrag als Fenster seit K35c W5c13 (Prüfung HP4) */
   actlog.push(tag+' Scouting: Beobachtung und Suchauftrag');}
 // Ausland (K32, U9b): Filter im Transfermarkt, Länderfilter, Spielerkarte mit Nationalität und Auslandsverein, Beobachtung (wenn ein Scout frei ist), Kauf
 if(yr===2026&&wk===11&&once(K+'ausland')){await tabClick('Transfers');await pg.evaluate(()=>trReset());await pg.click('[data-tf-lg="a"]'); // Filter früherer Schritte zurücksetzen
   const marktZeilen=()=>pg.evaluate(()=>[...document.querySelectorAll('.tm-k[data-pid] .tm-verein')].slice(0,10).map(e=>e.textContent));
   if(!(await marktZeilen()).length)note(tag,'Ausland: keine Spieler im Transfermarkt');
   await pg.click('[data-tf-land="ENG"]');const z=await marktZeilen();if(!z.length||!z.every(t=>t.includes('England')))note(tag,'Ausland: Länderfilter greift nicht');
   let sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Transfermarkt Ausland: '+sc);
   const kand=await pg.evaluate(()=>{const t=myT();return S.ausland.pl.filter(p=>askPrice(p)<t.cash*0.4&&p.str<teamLevel(S.my)+2).sort((a,b)=>b.str-a.str).slice(0,6).map(p=>p.id);});let kauf='kein Kandidat';
   for(const id of kand){await pg.evaluate(i=>openP(i),id);const txt=await pg.evaluate(()=>(document.querySelector('.tr-karte .pkopf')?document.querySelector('.tr-karte'):document.getElementById('ov')).innerText); /* Karte eingebettet seit K35c W5c13 */const nn=await pg.evaluate(i=>natName(PIX.get(i)),id);if(!txt.includes(nn))note(tag,'Spielerkarte ohne Nationalität'); /* das Land steht seit W5c6 im Kopf ohne Beschriftung (Prüfung HN5) */ // Beschriftungen stehen in Großbuchstaben
     sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spielerkarte Ausland: '+sc);
     if(id===kand[0]){await akteTeil('scout');const b=await pg.$('button:text-is("Beobachten lassen")');if(b){await b.click();if(!(await pg.evaluate(i=>(S.auftraege||[]).some(a=>a.pid===i),id)))note(tag,'Ausland: Beobachtung nicht angelegt');await closeModal();continue;}}
     await pg.click('button:text-is("Angebot abgeben")');kauf=await msgOrClosed();
     if(kauf==='OK'){const ok=await pg.evaluate(i=>{const p=PIX.get(i);return (p.team===S.my&&S.pl.includes(p)&&!S.ausland.pl.includes(p)&&!!p.sperre&&p.st!=null)||(!!p.wech&&p.wech.nach===S.my&&S.ausland.pl.includes(p)&&!fensterOffen());},id);if(!ok)note(tag,'Ausland: Neuzugang nicht sauber im Kader oder nicht vorgemerkt');else if(await pg.evaluate(i=>!!PIX.get(i).wech,id))kauf='OK, Wechsel zum Winterfenster vereinbart (K19)';break;}}
   await tabClick('Transfers');await pg.evaluate(()=>trReset());actlog.push(tag+' Ausland: Markt, Karte, Kauf: '+kauf);}
 if(yr===2026&&wk===14&&once(K+'scout2')){const n=await pg.evaluate(()=>{const a=(S.auftraege||[]).find(x=>x.art==='suche');return a?a.kand.length:-1;});if(n>=0&&n<3)note(tag,`Suchauftrag hat nach fünf Wochen nur ${n} Kandidaten`);actlog.push(tag+` Suchauftrag: ${n} Kandidaten`);}
 // Gesprächswunsch (K14 §5.4): über das Büro zum Gespräch, Einsatz versprechen
 await tabClick('Post');const gw=await pg.$('button:text-is("Zum Gespräch")');if(gw&&once(K+'gw')){await gw.click();await akteTeil('stimmung');await pg.click('button:text-is("Gespräch führen")');await pg.click('[data-thema="einsatz"]');await pg.click('[data-haltung="s"]');
   const m=(await pg.$eval('#gmsg',e=>e.textContent)).trim();await closeModal();actlog.push(tag+' Gesprächswunsch: '+m.slice(0,90));}
 if(wk===10&&once(K+'logen')){await tabClick('Stadion');const l=await pg.$('button[data-bau="logen"]');if(l){await l.click();const j=await pg.$('#ba-ja:not([disabled])');if(j)await j.click();await closeModal();actlog.push(tag+' Logen gebaut (falls Geld)');}}
 if(wk===16&&once(K+'shop')){await tabClick('Stadion');const f=await pg.$('button[data-bau="shop"]');if(f){await f.click();const j=await pg.$('#ba-ja:not([disabled])');if(j)await j.click();await closeModal();actlog.push(tag+' Fanshop');}}
 if(wk===20&&once(K+'tilgen')){await tabClick('Finanzen');await pg.click('button:text-is("Alles tilgen")');}
 // Jugend (K08, U9c): Karte Jugendarbeit mit Jugendniveau, Jugendkader, Spielerkarte eines Jugendspielers, Aufrücken, Belastungsregler und Pate bei einem jungen Profi
 if(yr===2026&&wk===4&&once(K+'jugend')){await tabClick('Nachwuchs');await pg.click('button[data-f="st-nachwuchs-jugend"]'); /* der Unterreiter bleibt sonst auf „Zweite“ vom Schritt davor (UX2) */const j=await pg.evaluate(()=>({n:jugendKader().length,jn:myT().jn,alt:(jugendKader().filter(p=>p.age>=17).sort((a,b)=>b.str-a.str)[0]||{}).id,jung:(jugendKader().find(p=>p.age<17)||{}).id,kader:squad(S.my).length}));
   const zeilen=await pg.$$eval('.card:has(h2:text-is("Jugendkader")) tbody tr',x=>x.length);if(zeilen!==j.n||j.n<6)note(tag,`Jugendkader: ${zeilen} Zeilen, ${j.n} Spieler`);
   if(!(await pg.$('.card:has(h2:text-is("Jugendarbeit")) .rg')))note(tag,'Jugendarbeit ohne Regler für das Jugendniveau');
   if(j.jung!=null){await pg.evaluate(i=>openP(i),j.jung);const txt=await pg.$eval('.ovb',x=>x.innerText);if(!/Jugend\)/.test(txt)||!/Aufrücken geht ab 17/i.test(txt))note(tag,'Spielerkarte Jugend: Text fehlt');const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spielerkarte Jugend: '+sc);await closeModal();}
   if(j.alt!=null){await pg.click(`.card:has(h2:text-is("Jugendkader")) tr:has(button[onclick*="jugendAufruecken(${j.alt})"]) button`);const r=await pg.evaluate(i=>{const p=PIX.get(i);return[p.team===S.my,squad(S.my).length,jugendKader().includes(p)];},j.alt);
     if(!r[0]||r[1]!==j.kader+1||r[2])note(tag,'Aufrücken aus der Jugend hat nicht geklappt');
     await pg.evaluate(i=>openP(i),j.alt);if(!(await pg.$('#patesel')))note(tag,'Spielerkarte eines jungen Profis ohne Pate');const rg=await pg.$$eval('.ovb .rg',x=>x.length),mb=await pg.$$eval('.ovb .mb',x=>x.length);if(rg<1||mb<5||!(await pg.$('.ovb .rg:has-text("Belastung")')))note(tag,`Junger Profi: ${rg} Regler und ${mb} Balken, der Belastungsregler fehlt`); /* Belastung nur noch einmal, als Regler (T36.3) */ /* Balken seit W5c6 (Prüfung HN6) */const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spielerkarte junger Profi: '+sc);await closeModal();actlog.push(tag+' Jugendkader geprüft, ein Spieler aufgerückt');}}
 // Bankzeit nach Grund (K14 §12, U8d): Ansprache „Rotation ankündigen“, Kaderrolle „spielt im Pokal“, Tribüne, Grund des letzten Bankplatzes auf der Spielerkarte
 if(yr===2026&&wk===9&&once(K+'bank')){await tabClick('Kabine');const an=await pg.$$eval('[data-ans]',o=>o.map(x=>x.textContent));if(!an.some(x=>/Rotation ankündigen/.test(x)))note(tag,'Ansprache „Rotation ankündigen“ fehlt');
   const b=await pg.evaluate(()=>{const sq=squad(S.my),r=sq.find(p=>p.pos!=='TW'&&p.krA==='rotation'&&!p.kr),g=sq.find(p=>p.bg&&BANK_GRUND[p.bg]);return{id:r?r.id:null,pokal:imPokal(S.my),gid:g?g.id:null,grund:g?BANK_GRUND[g.bg]:''};});
   if(b.gid!=null){await pg.evaluate(i=>openP(i),b.gid);await akteTeil('stimmung');const txt=await pg.$eval('.ovb',x=>x.innerText.replace(/ⓘ/g,''));if(!txt.toLowerCase().includes(b.grund.toLowerCase()))note(tag,'Spielerkarte ohne Grund des letzten Bankplatzes: '+b.grund);await closeModal();}else note(tag,'Kein Spieler mit Grund des Bankplatzes nach neun Wochen');
   if(b.id!=null){await pg.evaluate(i=>openP(i),b.id);await akteTeil('stimmung');const opt=await pg.$$eval('.ovb [id^="pk-kr-"]',o=>o.map(x=>x.id.slice(6)));if(opt.includes('pokal')!==b.pokal)note(tag,'Rolle „spielt im Pokal“ wird falsch angeboten');
     if(b.pokal){await pg.click('#pk-kr-pokal');const r=await pg.evaluate(i=>{const p=PIX.get(i);return[p.kr,p.ea,erwartungEinsatz(p)];},b.id);if(r[0]!=='pokal'||r[1]!==r[2])note(tag,'Rolle „spielt im Pokal“ nicht gesetzt: '+r.join(' '));await pg.click('#pk-kr-x');}
     await pg.click('#tribchk');const t1=await pg.evaluate(i=>[PIX.get(i).trib,bankWaehlen({id:S.my,xi:myXI()}).includes(i)],b.id);if(t1[0]!==1||t1[1])note(tag,'Tribüne nicht gesetzt oder trotzdem auf der Bank');
     const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spielerkarte Tribüne: '+sc);await pg.click('#tribchk');if(await pg.evaluate(i=>!!PIX.get(i).trib,b.id))note(tag,'Tribüne nicht zurückgenommen');await closeModal();actlog.push(tag+' Rolle Pokal und Tribüne geprüft');}}
 if(wk===24&&once(K+'vertrag')){const ids=await pg.evaluate(()=>squad(S.my).filter(p=>p.ct<=1&&!p.wech).map(p=>p.id)); /* wer schon verkauft ist oder woanders unterschrieben hat, hat kein Vertragsformular (U10a, U10b) */for(const id of ids.slice(0,8)){await pg.evaluate(i=>openP(i),id);await pg.selectOption('#ext','2');await pg.click('button:text-is("Verlängern")');await closeModal();}actlog.push(tag+` ${Math.min(8,ids.length)} Verträge verlängert`);}
 if(wk===26&&once(K+'edit')){const id=await pg.evaluate(()=>squad(S.my)[0].id);await pg.evaluate(i=>openP(i),id);
   if(await pg.$('summary:text-is("Spielerdaten bearbeiten")')||await pg.$('#e_s'))note(tag,'Bearbeiten im Spiel ist noch vorhanden');
   if(await pg.evaluate(()=>typeof saveEdit!=='undefined'))note(tag,'saveEdit gibt es noch');
   const rg=await pg.$$eval('.ovb .rg, .ovb .mb',x=>x.length);if(rg<3)note(tag,`Spielerkarte: ${rg} statt 3 Regler oder Balken`);await closeModal();actlog.push(tag+' Spielerkarte ohne Bearbeiten, mit Reglern geprüft');
   // Umschulung (K07, Entscheidung 12.11.): Ein junger Feldspieler bekommt nur erlaubte Ziele angeboten (nie Torwart), die Wahl wird angenommen. Ein Torwart hat keine Ziele.
   const um=await pg.evaluate(()=>{const p=squad(S.my).filter(x=>x.pos!=='TW'&&!x.um&&umschulungZiele(x).length).sort((a,b)=>a.age-b.age)[0],t=squad(S.my).find(x=>x.pos==='TW');return{id:p?p.id:null,tw:t?t.id:null};});
   if(um.id!=null){await pg.evaluate(i=>openP(i),um.id);await akteTeil('profil');const opt=await pg.$$eval('.ovb [id^="pk-um-"]:not(#pk-um-x)',o=>o.map(x=>x.id.slice(6))); /* Knöpfe statt Auswahlliste seit Lauf 37, T37.7 */
     if(!opt.length||opt.includes('TW'))note(tag,'Umschulung: falsche Ziele '+opt.join(','));else{await pg.click('#pk-um-'+opt[0]);if(!(await pg.evaluate(([i,z])=>PIX.get(i).um===z,[um.id,opt[0]])))note(tag,'Umschulung nicht angenommen');}
     const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spielerkarte Umschulung: '+sc);await closeModal();actlog.push(tag+' Umschulung gewählt: '+opt[0]);}
   if(um.tw!=null){await pg.evaluate(i=>openP(i),um.tw);const n=await pg.$$eval('.ovb [id^="pk-um-"]:not(#pk-um-x)',o=>o.length);if(n)note(tag,'Torwart hat Umschulungsziele');await closeModal();}}
 if(wk===30&&once(K+'frei')){const id=await pg.evaluate(()=>squad(S.my).sort((a,b)=>a.str-b.str)[0].id);await pg.evaluate(i=>openP(i),id);await pg.click('button:has-text("Vertrag auflösen")');actlog.push(tag+' Spieler freigestellt');}
 if(yr===2027&&wk===2&&once(K+'normal')){await tabClick('Training & Jugend');await pg.click('.opt:has(b:text-is("Co-Trainer entscheidet"))');await tabClick('Aufstellung');await pg.click('[data-form="3-5-2"]');await pg.click('[data-stil="konter"]');}
 // Seit U12a gibt es vor der Entlassung ein Ultimatum (K28 §5.6). Damit die Entlassung sicher kommt: Vertrauen 0 und ein abgelaufenes letztes Ultimatum.
 if(yr===2027&&wk===9&&once(K+'vertrauen')){await pg.evaluate(()=>{S.trust=0;S.ult={tid:S.my,s:S.season,ab:meineSpieltage()-2,n:2};});actlog.push(tag+' Vertrauen künstlich auf 0 und letztes Ultimatum abgelaufen (Entlassung testen)');}
 const rid=await pg.evaluate(()=>S.pl[Math.floor(Math.random()*S.pl.length)].id);await pg.evaluate(i=>openP(i),rid);const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spielerfenster: '+sc);await closeModal();
 if(wk%5===0&&once(K+'plan')){await tabClick('Spielplan');await pg.selectOption('#daysel',String(wk%34));await tabClick('Tabelle');await pg.click('button:text-is("2. Liga")');await pg.click('button:text-is("3. Liga")');const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Tabelle 3. Liga: '+sc);}
}
async function advance(tag){await tabClick('Büro');const t0=await pg.evaluate(()=>S.tag);await require('./vor-tag-ende')(pg);await pg.click('header .go');
 for(let k=0;k<10;k++){await pg.waitForTimeout(30);const ov=(await pg.evaluate(()=>document.getElementById('ov').innerText)).trim();if(!ov)break;
  if(ov.startsWith('Sicher?')){rem++;const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Erinnerung: '+sc);await pg.click('#trotzdem');continue;}
  if(await pg.$('#kick')){const unav=await pg.evaluate(()=>S.pl.filter(p=>p.inj>0||sperreIn(p,'liga')>0||sperreIn(p,'pokal')>0||sperreIn(p,'eu')>0).map(p=>[p.id,p.inj>0,sperreIn(p,'liga')>0,sperreIn(p,'pokal')>0,sperreIn(p,'eu')>0])),z=Math.random();
   // Meist live mit Vorspulen, manchmal mit Eingriffen zur Halbzeit, manchmal „Sofort berechnen“ (alte Konferenz)
   if(z<0.15){await pg.click('#sofort');await pg.click('.ovb button:text-is("Zum Abpfiff")',{timeout:4000});}
   else{await pg.click('#kick');
     if(z<0.4){await pg.click('.ovb button:text-is("Bis zur Halbzeit")',{timeout:4000});
       await pg.click('.lv-ansp button >> nth=1'); /* Ansprache steht seit W5j15 im Reiter „Spiel“ (Halbzeitkarte), die Reiter ersetzen den Inhalt */
       await pg.click('#lv-tab-elf');const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Halbzeit: '+sc);const raus=await pg.$('.lv-akt button:text-is("raus")');if(raus){await raus.click();const rein=await pg.$('.lv-akt button:text-is("rein"):not([disabled])');if(rein)await rein.click();}
       await pg.click('#lv-tab-rufe');await pg.click('.ovb button:text-is("Ruhe bewahren!")');}
     await pg.click('.ovb button:text-is("Zum Abpfiff")',{timeout:4000});}
   await pg.waitForSelector('#cf-next, #lv-weiter',{timeout:6000});const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Spiel: '+sc);
   if(await pg.$('#lv-weiter'))await pg.click('#lv-weiter');
   const bad=await pg.evaluate(u=>{const m=new Map(u.map(x=>[x[0],x]));return LAST.list.flatMap(r=>{const w=wbVon(r);return[...r.xi.flat(),...(r.ein||[]).flat()].filter(id=>{const x=m.get(id),p=PIX.get(id);return x&&((x[1]&&!(p&&p.spritzeAm===LAST.tag))||(w==='liga'?x[2]:w==='eu'?x[4]:x[3]));}).map(id=>{const x=m.get(id),p=PIX.get(id); /* T46.1: genug für die Suche, falls es wieder vorkommt */
     return`${p?p.n:id} (${p?tn(p.team):'?'}, ${r.rel?'Relegation':r.supercup?'Supercup':w}, ${tn(r.h)}–${tn(r.a)}, ${x[1]?'verletzt '+(p?p.inj:''):'gesperrt'}${(r.ein||[]).flat().includes(id)?', eingewechselt':''}${r.h===S.my||r.a===S.my?', eigenes Spiel':''})`;});});},unav);if(bad.length)note(tag,bad.length+' gesperrte/verletzte Spieler eingesetzt: '+bad.join('; '));
   if(await pg.$('#cf-next'))await pg.click('#cf-next');continue;}
  if(ov.includes('Entlassen!')){actlog.push(tag+' ENTLASSEN – nehme Job');await pg.click('.ovb .opt');continue;}
  if(ov.includes('Saisonbilanz')){const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,'Bilanz: '+sc);
   seasons.push(await pg.evaluate(()=>{const S=FM.S,R=S.res[1].concat(S.res[2]),t1=table(1),t2=table(2),lv=S.teams.filter(t=>t.lg===1).map(t=>teamLevel(t.id)),me=myT();
    const my=squad(S.my);return{saison:S.season,team:me.name,ende:datumLang(S.tag),platz:S.summary.pos+'. ('+S.summary.lg+'. Liga), Ziel '+S.summary.target+(S.summary.ok?' erreicht':' verfehlt'),vertrauen:Math.round(S.trust),
    meister:tn(t1[0].id)+' '+t1[0].p+' Pkt',letzter:t1[17].p+' Pkt',meister2:tn(t2[0].id)+' '+t2[0].p,auf:S.summary.up.map(tn).join(', '),ab:S.summary.down.map(tn).join(', '),relegation:S.summary.relRes+' → '+tn(S.summary.rw),
    pokal:S.summary.cup!=null?tn(S.summary.cup):'-',torjaeger:S.summary.ts,toreProSpiel:+(R.reduce((a,r)=>a+r[2]+r[3],0)/R.length).toFixed(2),heimsieg:+(R.filter(r=>r[2]>r[3]).length/R.length).toFixed(2),remis:+(R.filter(r=>r[2]===r[3]).length/R.length).toFixed(2),
    niveauBL:+(lv.reduce((a,b)=>a+b,0)/18).toFixed(1)+' ('+Math.min(...lv).toFixed(1)+'–'+Math.max(...lv).toFixed(1)+')',vereinslose:S.pl.filter(p=>p.team===-1).length,spieler:S.pl.length,kader:my.length,
    konto:fmt(me.cash),kredit:fmt(S.loan),zuschauer:avgAtt()+' / '+me.cap,bilanz:Object.fromEntries(Object.entries(S.fin).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,fmt(v)]))};}));
   const j=await pg.$('.ovb button.go:text-is("Jobangebote ansehen ▶")');if(j){await j.click();continue;}await pg.click('.ovb button.go:text-is("Weiter in die Sommerpause ▶")');continue;} // ▶ nach K35e R1 (10.12.2026)
   if(await pg.$('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go')){await pg.click('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');await pg.evaluate(()=>{if(S&&S.tour)tourEnde();}); /* die Tour startet nach dem ersten Zielgespräch von selbst (W5i5) */continue;} /* erstes Zielgespräch ohne „Später“ (W5g2): Einverstanden */ /* Ereignis (K35c W5c5): später in der Post */
  note(tag,'Unbekanntes Fenster: '+ov.slice(0,80));await pg.evaluate(()=>closeOv());break;}
 const s=await pg.evaluate(()=>({tag:S.tag,start:S.plan.start,season:S.season,sp:sommerSprung()||S.phase==='end'||myT().urlaub>0||!!myT().urlaubFertig}));
 const wo=s.season+':'+Math.floor((s.tag-s.start)/7);proWoche[wo]=(proWoche[wo]||0)+1;
 if(s.tag-t0>7&&!s.sp)note(tag,`Sprung über ${s.tag-t0} Tage`);}
let guard=0;const t0=Date.now();
while(guard++<330){const s=await st();if(s.season>=2028)break;const tag=`${s.season}/${String(s.season+1).slice(2)} ${s.datum} W${s.wk}`;WO=tag;ZULETZT=Date.now();
 try{const tabs=s.wk%4===0?TABS:[TABS[s.wk%TABS.length],TABS[(s.wk*3+1)%TABS.length]];for(const t of tabs){await tabClick(t);const sc=await pg.evaluate(()=>__scan());if(sc)note(tag,`Text in ${t}: ${sc}`);}
  if(s.phase==='play'&&!s.fired)await actions(s,tag);
  (await pg.evaluate(()=>__check())).forEach(m=>note(tag,m));
  await advance(tag);stops++;if(stops%10===0)schritt(`${stops} Halte, ${tag}`);}catch(e){note(tag,'TESTFEHLER '+e.message.split('\n').filter((x,i)=>!i||/waiting for/.test(x)).slice(0,2).join(' '));await pg.evaluate(()=>{if(LIVE){liveBisEnde();liveWeiter();}else if(CONF){confEnd();closeConf();}else closeOv();}).catch(()=>{});}}
if(guard>=330)note('Ende','Zwei Saisons nicht in 330 Halten geschafft');
// Handy-Breite: Überlauf prüfen
await pg.setViewportSize({width:390,height:844});const ovf=[];
// Bei Überlauf das breiteste Element nennen, damit die Ursache ohne Nachstellen sichtbar ist
const zuBreit=()=>pg.evaluate(()=>{const W=window.innerWidth;let b=null;document.querySelectorAll('main *, .ovb *').forEach(e=>{if(e.closest('nav'))return;const r=e.getBoundingClientRect();if(r.right>W+1&&(!b||r.right>b.r))b={r:r.right,t:`${e.tagName.toLowerCase()}.${(e.className||'').toString().slice(0,20)} „${(e.textContent||'').trim().slice(0,50)}“`};});return b?b.t:'';});
for(const t of TABS){await tabClick(t);const w=await pg.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(w>1)ovf.push(t+' +'+w+'px ('+await zuBreit()+')');}
await pg.evaluate(()=>openP(squad(S.my)[0].id));let w=await pg.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(w>1)ovf.push('Spielerfenster +'+w);await closeModal();
await tabClick('Büro');for(let i=0;i<10&&!(await pg.$('#kick'));i++){await require('./vor-tag-ende')(pg);await pg.click('header .go');await pg.waitForTimeout(50);if(await pg.$('#trotzdem'))await pg.click('#trotzdem');}
if(await pg.$('#kick')){await pg.click('#kick');await pg.waitForTimeout(2600);w=await pg.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(w>1)ovf.push('Live-Spiel +'+w);
  await pg.click('#lv-tab-elf');w=await pg.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(w>1)ovf.push('Live-Spiel Aufstellung +'+w);await pg.screenshot({path:require('os').tmpdir()+'/fm-mobile-conf.png'});}
else ovf.push('kein Spiel für die Konferenz-Prüfung gefunden');
const pw=Object.values(proWoche);
console.log('DAUER',Math.round((Date.now()-t0)/1000)+'s','Halte',stops,'Erinnerungen',rem,'Halte pro Woche: Schnitt',(pw.reduce((a,b)=>a+b,0)/pw.length).toFixed(2),'höchstens',Math.max(...pw));
console.log('SAISONS',JSON.stringify(seasons,null,1));
console.log('AKTIONEN\n'+actlog.join('\n'));
console.log('HANDY-ÜBERLAUF',ovf.length?ovf.join(', '):'keiner');
const uniq=[...new Set(problems)];console.log('PROBLEME ('+problems.length+')\n'+(uniq.slice(0,60).join('\n')||'keine'));
await b.close();process.exit(problems.length?1:0);})();
