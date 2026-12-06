// Vor „Tag beenden“ (K35c W5c5 und N39, Testprotokoll T35.3): Der Knopf steht nur im Büro, und dort können Entscheidungsfenster offen sein.
// Wechselt ins Büro, wenn kein anderes Fenster offen ist, und schließt Entscheidungen mit „Später“. lz: die Lizenzkarte bleibt als Halt offen (ui-lernstufen).
// Aufruf: await require('./vor-tag-ende')(pg) direkt vor pg.click('header .go'). Kein eigener Test.
module.exports=async(pg,lz)=>{
  await pg.evaluate(()=>{const o=document.querySelector('#ov .ovb');if(typeof TAB!=='undefined'&&TAB!=='buero'&&(!o||document.querySelector('.ev-dlg, .ev-erg')))tab('buero');});
  for(let i=0;i<20&&await pg.$('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');i++){if(lz&&await pg.$('.lzkarte'))break;await pg.click('#ev-spaeter, #ev-ok, #ov .ev-dlg[data-ev=\"zielgespraech\"] .zg button.go');await pg.evaluate(()=>{if(S&&S.tour)tourEnde();}); /* die Tour startet nach dem ersten Zielgespräch von selbst (W5i5) */}}; /* auch das Ergebnis einer Entscheidung (K35d N59) */
