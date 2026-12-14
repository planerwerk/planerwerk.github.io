// Gemeinsamer Start der Browser-Tests aus K35l W5l10 (popolupo, 14.12.2026): Browser, Seite, neues Spiel über den Einstieg wie ein Spieler
// (ohne Lernstufen, Seed fest), Aufgehen-Fenster beantwortet, Tour aus. Kein eigener Test.
// Aufruf: const T=await require('./ui-start')({name:'Wegetest',verein:'SCF',breite:1280,hoehe:720}); dann T.pg, T.note, T.ort(…), T.ruhe(), T.ende(log).
const {chromium}=require('playwright');const path=require('path');
module.exports=async(o={})=>{
  const FILE='file://'+path.resolve(__dirname,'..','index.html'),probleme=[];let ort='Start';
  const note=t=>{if(!probleme.includes(t)){probleme.push(t);console.log('PROBLEM',t);}};
  const b=await chromium.launch();const pg=await (await b.newContext({viewport:{width:o.breite||1280,height:o.hoehe||720}})).newPage();
  pg.on('pageerror',e=>note(`${ort}: Skriptfehler ${e.message}`));
  pg.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FILE_NOT_FOUND|Failed to load resource/.test(m.text()))note(`${ort}: Konsole ${m.text().slice(0,160)}`);});
  await pg.goto(FILE);await pg.evaluate(()=>localStorage.clear());await pg.reload();
  await pg.click('#neu');await pg.fill('#mgr',o.name||'Test');await pg.click('#weiter');await pg.click('#weiter');await pg.click(`[data-verein="${o.verein||'SCF'}"]`);await pg.click('#weiter');
  if(o.lern){if(await pg.$('#ln-1'))await pg.click('#ln-1');}else if(await pg.$('#ln-0'))await pg.click('#ln-0');
  await pg.click('summary:text-is("Mehr")');await pg.fill('#seed',String(o.seed||4711));await pg.click('#weiter');await pg.click('#losgehts');
  const aufgehen=[];
  while(await pg.$('#ag-weiter, #ag-antw-0')){if(o.beimAufgehen)await o.beimAufgehen(pg,aufgehen);aufgehen.push(await pg.evaluate(()=>(document.querySelector('#ov h2')||{textContent:''}).textContent.trim()));
    await pg.click((await pg.$('#ag-nein'))?'#ag-nein':(await pg.$('#ag-antw-0'))?'#ag-antw-0':'#ag-weiter');}
  const ruhe=async()=>{await pg.evaluate(()=>{if(typeof tourEnde==='function'&&S&&S.tour)tourEnde(false);if(S&&S.auf&&S.auf.length){S.auf=[];}if(typeof closeOv==='function')closeOv();});};
  await ruhe();
  const ende=async(log)=>{console.log(log.join('\n'));console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));await b.close();process.exit(probleme.length?1:0);};
  // Seitenmodul ausführen (tests/*-seite.js): Protokoll übernehmen, Probleme melden
  const seite=async(modul,arg)=>{const r=await pg.evaluate(modul,arg);r.probleme.forEach(note);return r.log;};
  return{pg,b,note,probleme,aufgehen,ruhe,ende,seite,ort:t=>{ort=t;}};};
