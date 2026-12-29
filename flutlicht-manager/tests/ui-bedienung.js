// Bedien-Test (Test 7 N187, 12.12.2026): Grundbedienung aller Ansichten über die echte Oberfläche, wie ein Spieler.
// 1. Neues Spiel ohne Lernstufen über den Einstieg. 2. Jede Ansicht öffnen: keine Skriptfehler, die Seite rollt nicht als Ganzes,
// kein waagerechter Überlauf, keine kaputten Texte. 3. In jeder Ansicht jeden freien Knopf einmal drücken (ohne Spielende, Abschalten und Löschen):
// keine Skriptfehler, jedes Fenster hat einen Ausweg (✕, Später, Abbrechen …). 4. Mehrfachklick: dieselbe Taktik dreimal plant sie einmal.
// 5. Live-Spiel: im Reiter Wechsel bis zur Halbzeit → Kabine vorn, Ansprache, Wechsel nur nach „Sicher?“, Taktik dreimal, bis zum Abpfiff.
// 6. Post ohne „Verhandeln“, Lizenzfenster. Braucht Playwright. Aufruf: node tests/ui-bedienung.js
const {chromium}=require('playwright');const path=require('path');const PRUEFUNGEN=require('./pruefungen');
const FILE='file://'+path.resolve(__dirname,'..','index.html'),probleme=[],log=[];
const note=t=>{if(!probleme.includes(t)){probleme.push(t);console.log('PROBLEM',t);}};
// Knöpfe, die das Spiel beenden, die Lernstufen abschalten oder Daten löschen, drückt der Test nicht
const TABU=/^Weiter:|^Zum Anpfiff:|^Saisonbilanz:|^Jobangebote:|^Karriere-Abschluss:|Neues Spiel|Spiel beenden|Karriere beenden|Rücktritt|zurücktreten|abschalten|Spielstand (laden|löschen)|Laden|Löschen|löschen|Entlassen|Kündigen|Datei/i;
const AUSWEG='#ov .x, #ov #ev-spaeter, #ov #ev-ok, #ov button:text-is("Abbrechen"), #ov button:text-is("Schließen"), #ov button:text-is("Später"), #ov button:text-is("Zurück"), #ov button:text-is("Alles klar"), #ov button:text-is("Nein"), #ov button:text-is("OK"), #ov button:text-is("Fertig")';
(async()=>{
const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:1280,height:900}})).newPage();let ort='Start';
pg.on('pageerror',e=>note(`${ort}: Skriptfehler ${e.message}`));pg.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FILE_NOT_FOUND|Failed to load resource/.test(m.text()))note(`${ort}: Konsole ${m.text().slice(0,160)}`);});
await pg.goto(FILE);await pg.evaluate(()=>localStorage.clear());await pg.reload();
await pg.click('#neu');await pg.fill('#mgr','Bedientest');await pg.click('#weiter');await pg.click('#weiter');await pg.click('[data-verein="SCF"]');await pg.click('#weiter');
if(await pg.$('#ln-0'))await pg.click('#ln-0');await pg.click('summary:text-is("Mehr")');await pg.fill('#seed','4711');await pg.click('#weiter');await pg.click('#losgehts');
while(await pg.$('#ag-weiter, #ag-antw-0'))await pg.click((await pg.$('#ag-nein'))?'#ag-nein':(await pg.$('#ag-antw-0'))?'#ag-antw-0':'#ag-weiter');
const ruhe=async()=>{await pg.evaluate(()=>{if(typeof tourEnde==='function'&&S&&S.tour)tourEnde(false);if(S&&S.auf&&S.auf.length){S.auf=[];}if(typeof closeOv==='function')closeOv();});};
await ruhe();await pg.evaluate(PRUEFUNGEN);
const ansichten=await pg.evaluate(()=>TABS.map(([k,n])=>[k,n]).filter(([k])=>typeof V[k]==='function'));
log.push(`${ansichten.length} Ansichten`);
// 2. und 3. Jede Ansicht und jeder freie Knopf
let gedrueckt=0;
for(const [k,name] of ansichten){ort=name;await ruhe();await pg.evaluate(k=>tab(k),k);await pg.waitForTimeout(60);
  const z=await pg.evaluate(()=>({seite:document.scrollingElement.scrollHeight-window.innerHeight,quer:document.documentElement.scrollWidth-window.innerWidth}));
  if(z.seite>8)note(`${name}: die Seite rollt als Ganzes (+${z.seite} px)`);if(z.quer>1)note(`${name}: waagerechter Überlauf +${z.quer} px`);
  const s=await pg.evaluate(()=>__scan());if(s)note(`${name}: ${s}`);
  const n=await pg.evaluate(()=>document.querySelectorAll('main button:not([disabled])').length);
  for(let i=0;i<Math.min(n,40);i++){await ruhe();if(await pg.evaluate(k=>TAB!==k,k))await pg.evaluate(k=>tab(k),k);
    const info=await pg.evaluate(i=>{const l=[...document.querySelectorAll('main button:not([disabled])')];const x=l[i];if(!x)return null;return{t:(x.getAttribute('aria-label')||x.textContent||'').trim().slice(0,50)};},i);
    if(!info||TABU.test(info.t))continue;ort=`${name} › ${info.t}`;
    await pg.evaluate(i=>{const x=[...document.querySelectorAll('main button:not([disabled])')][i];if(x)x.click();},i);gedrueckt++;await pg.waitForTimeout(40);
    const offen=await pg.evaluate(()=>{const o=document.getElementById('ov');return!!(o&&o.innerHTML.trim()&&getComputedStyle(o).display!=='none');});
    if(offen&&!(await pg.$(AUSWEG))&&!(await pg.$('#ov button')))note(`${ort}: Fenster ohne Knopf zum Schließen`);
    const q=await pg.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(q>1)note(`${ort}: waagerechter Überlauf +${q} px`);}
  ort=name;}
log.push(`${gedrueckt} Knöpfe gedrückt`);
// 4. Mehrfachklick in der Aufstellung: Ausrichtung dreimal, danach genau einmal gesetzt
ort='Aufstellung Mehrfachklick';await ruhe();await pg.evaluate(()=>tab('aufst'));for(let i=0;i<3;i++)await pg.click('[data-tac="O"]');
if(await pg.evaluate(()=>myT().tac!=='O'))note('Aufstellung: Ausrichtung Offensiv nach drei Klicks nicht gesetzt');
// 5. Live-Spiel
ort='Weg zum Spiel';await ruhe();await pg.evaluate(()=>tab('buero'));
for(let i=0;i<80&&!(await pg.$('#kick'));i++){await require('./vor-tag-ende')(pg);await pg.click('header .go');await pg.waitForTimeout(40);if(await pg.$('#trotzdem'))await pg.click('#trotzdem');
  if(await pg.$('#ov .ev-dlg, #ov .ev-erg'))await pg.evaluate(()=>closeOv());}
if(!(await pg.$('#kick')))note('Kein Spiel erreicht (80 Tage)');else{
  ort='Live-Spiel';await pg.click('#kick');await pg.evaluate(()=>{liveStop();});
  // Taktik dreimal Offensiv → eine geplante Umstellung
  await pg.evaluate(()=>{LIVE.G.Ss[LIVE.s].tac='B';LIVE.tab='taktik';liveRender();});
  for(let i=0;i<3;i++)await pg.click('.lv-taktik button:text-is("Offensiv")');
  const pl=await pg.evaluate(()=>LIVE.G.plan[LIVE.s].filter(x=>x.art==='tac').length);if(pl!==1)note(`Live: dreimal Offensiv plant ${pl} Umstellungen statt einer`);
  // Zuruf am Spielfeld (K35l W5l2): im Reiter Spiel unter dem Zeitstrahl, wirkt und zeigt sich als aktiv
  await pg.evaluate(()=>{LIVE.ereignis=null;LIVE.tab='spiel';liveRender();});const r0=await pg.evaluate(()=>LIVE.G.rufe[LIVE.s].length);
  const fr=await pg.$('.lv-feldrufe button[onclick^="liveZuruf"]:not([disabled])');if(!fr)note('Live: keine Zurufe am Spielfeld im Reiter Spiel');
  else{await fr.click();if(await pg.evaluate(()=>LIVE.G.rufe[LIVE.s].length)!==r0+1)note('Live: Zuruf am Spielfeld wirkt nicht');else if(!(await pg.$('.lv-feldrufe button.on')))note('Live: Zuruf am Spielfeld nicht als aktiv markiert');}
  // im Reiter Wechsel bis zur Halbzeit
  await pg.evaluate(()=>{while(LIVE.G.m<44)LIVE.G.minute();LIVE.ereignis=null;LIVE.tab='elf';liveRender();});
  for(let i=0;i<12&&!(await pg.evaluate(()=>LIVE.hz));i++)await pg.evaluate(()=>liveTick());
  const hz=await pg.evaluate(()=>({tab:LIVE.tab,kabine:!!document.querySelector('.lv-hz')}));
  if(hz.tab!=='spiel'||!hz.kabine)note(`Live: Halbzeit aus dem Reiter Wechsel zeigt keine Kabine (Reiter ${hz.tab})`);
  const ansp=await pg.$('.lv-ansp-k:not([disabled])');if(!ansp)note('Live: in der Halbzeit keine Ansprache möglich');else{await ansp.click();if(!(await pg.evaluate(()=>!!LIVE.ansprache)))note('Live: Ansprache wirkt nicht');}
  // Halbzeit prägnant (K35l W5l2): Stand im Titel, Wechsel in der Kabine mit Rückfrage, Wege zu allen Wechseln und zur Taktik
  if(!(await pg.$('.lv-hz .lv-hz-stand')))note('Live: Halbzeit ohne Spielstand im Titel');
  if(!(await pg.$('.lv-hz-wechsel button[onclick="liveTab(\'elf\')"]'))||!(await pg.$('.lv-hz-wechsel button[onclick="liveTab(\'taktik\')"]')))note('Live: Halbzeit ohne Weg zu Wechseln und Taktik');
  const hzv=await pg.$('.lv-hz-wechsel button[onclick^="liveHzWechseln"]');
  if(hzv){const k0=await pg.evaluate(()=>LIVE.G.wz[LIVE.s]);await hzv.click();if(await pg.evaluate(()=>LIVE.G.wz[LIVE.s])!==k0)note('Live: Wechsel in der Kabine ohne Rückfrage');
    if(!(await pg.$('.lv-hz .lv-sicher #lv-ja')))note('Live: Wechsel in der Kabine ohne „Sicher?“');else{await pg.click('#lv-ja');if(await pg.evaluate(()=>LIVE.G.wz[LIVE.s])!==k0+1)note('Live: Wechsel in der Kabine wirkt nicht');}}
  // Wechsel nur nach Rückfrage
  await pg.click('#lv-tab-elf');const w0=await pg.evaluate(()=>LIVE.G.wz[LIVE.s]);
  await (await pg.$$('.lv-wechsel2 > div:first-child button.lv-sp2:not([disabled]):not([data-nur-akte])'))[5].click();await (await pg.$$('.lv-wechsel2 > div:last-child button.lv-sp2:not([disabled])'))[0].click();
  if(await pg.evaluate(()=>LIVE.G.wz[LIVE.s])!==w0)note('Live: Wechsel ohne Rückfrage ausgeführt');
  if(!(await pg.$('.lv-sicher #lv-ja')))note('Live: keine Rückfrage „Sicher?“ beim Wechsel');else{await pg.click('#lv-ja');if(await pg.evaluate(()=>LIVE.G.wz[LIVE.s])!==w0+1)note('Live: „Wechseln“ wechselt nicht');}
  // bis zum Abpfiff
  await pg.click('#lv-tab-spiel');await pg.evaluate(()=>liveSpulen('ende'));await pg.waitForTimeout(300);
  for(let i=0;i<6&&(await pg.$('#ov .lv, #lv-inhalt'));i++){const w=await pg.$('#lv-weiter, #ov button.go:text-matches("Weiter|Zum Büro|Schließen")');if(!w)break;await w.click();await pg.waitForTimeout(100);}
  if(await pg.evaluate(()=>!!LIVE))note('Live: nach dem Abpfiff hängt das Spiel');log.push(`Live-Spiel geprüft: Taktik ${pl}×, Halbzeit im Reiter ${hz.tab}, Zuruf am Spielfeld, Wechsel in der Kabine ${hzv?'mit Rückfrage':'ohne Vorschlag (niemand platt)'}, Wechsel mit Rückfrage`);}
// 5b. „◀ Büro“ bei offenem Fenster (Test 8 N197): Klick auf den abgedunkelten Knopf schließt das Fenster und führt ins Büro
ort='Büro durch ein Fenster';await ruhe();await pg.evaluate(()=>{tab('kader');gespraechDialog(squad(S.my)[3].id);});
const bz=await pg.evaluate(()=>{const z=document.querySelector('.akopf .zurueck').getBoundingClientRect();return[z.x+z.width/2,z.y+z.height/2];});await pg.mouse.click(bz[0],bz[1]);
if(await pg.evaluate(()=>TAB!=='buero'||!!document.querySelector('#ov .ov')))note('„◀ Büro“ bei offenem Fenster führt nicht ins Büro');
// 6. Post und Lizenz
ort='Post';await ruhe();await pg.evaluate(()=>{tab('post');seiteTeil('post','offen');}); /* das Offene steht seit UX2 unter „Zu erledigen“ (Prüfung KU3) */if(await pg.$('main .nw-sp button:text-is("Verhandeln")')||await pg.$('main .nw-sp .card button:not(.ev-zeile)'))note('Post: Verhandlungen oder Entscheidungen direkt in der Post (gehören auf ihre Seite)');await pg.evaluate(()=>seiteTeil('post','nachrichten'));
const pz=await pg.evaluate(()=>({sichtbar:document.querySelectorAll('#nachrichten .nw-z').length,medien:S.news.filter(n=>n.m).length,alle:S.news.length}));log.push(`Post: ${pz.sichtbar} Nachrichten sichtbar, ${pz.medien} nur unter Medien, ${pz.alle} gesamt`);
ort='Lizenz';await pg.evaluate(()=>showLizenz());if(!(await pg.$(AUSWEG)))note('Lizenzfenster ohne Knopf zum Schließen');await pg.evaluate(()=>closeOv());
const e=await pg.evaluate(()=>__check());if(e.length)note('Daten: '+e.slice(0,3).join(' | '));
console.log(log.join('\n'));console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));await b.close();process.exit(probleme.length?1:0);
})().catch(e=>{console.error('TESTFEHLER',e);process.exit(1);});
