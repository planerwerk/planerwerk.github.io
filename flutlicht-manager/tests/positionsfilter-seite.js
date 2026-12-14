// Positionsfilter sichtbar, Teil im Browser (K35l W5l6, Test 8 N193). Läuft in der Seite: await pg.evaluate(require('./positionsfilter-seite')). Liefert {log, probleme}.
// 1. Erste Filterzeile über der Liste: „Alle · TW · Abwehr · Mittelfeld · Sturm“ in dieser Reihenfolge, ganz im Bild, über der ersten Karte.
// 2. „Mittelfeld“: nur Mittelfeldspieler, darunter die genauen Positionen des Mittelfelds, über der Liste das Merkmal „Mittelfeld ✕“.
// 3. Genaue Position (ZM): nur ZM, Merkmal „zentrales Mittelfeld ✕“, die Karten nennen ZM. 4. ✕ am Merkmal nimmt den Filter weg, „Alle“ ist gewählt.
// 5. Dasselbe in der Listenansicht. Klicks auf die Knöpfe selbst, wie mit der Maus.
module.exports=async()=>{
  const P=[],L=[],w=ms=>new Promise(r=>setTimeout(r,ms)),note=t=>{if(!P.includes(t))P.push(t);},pruef=(ok,t)=>{if(!ok)note(t);};
  const altTF=JSON.stringify(TF);
  const knopf=sel=>document.querySelector(sel),klick=async sel=>{const b=knopf(sel);if(!b){note(`Knopf ${sel} fehlt`);return;}b.click();await w(30);};
  const gruppen=()=>[...document.querySelectorAll('.tm-posgruppen button')].map(b=>b.textContent.trim());
  const fein=()=>[...document.querySelectorAll('.tm-posfein button')].map(b=>b.textContent.trim());
  const merkmale=()=>[...document.querySelectorAll('.tm-aktiv .tm-merkmal')].map(b=>b.textContent.replace(/\s+/g,' ').trim());
  const karten=()=>[...document.querySelectorAll('.tr-markt .tm-band')].map(b=>b.classList[1]+':'+b.firstElementChild.textContent.trim());
  try{
    Object.assign(TF,{pos:'',fp:'',lg:'',max:'',q:'',list:0,land:'',alt:'',merk:0,bez:'',ans:'karten'});tab('transfer');await w(40);
    // 1
    pruef(gruppen().join(' · ')==='Alle · TW · Abwehr · Mittelfeld · Sturm',`Positionszeile: ${gruppen().join(' · ')||'fehlt'}`);
    const zeile=knopf('.tm-posreihe'),liste=knopf('.tr-markt');
    if(zeile&&liste){const r=zeile.getBoundingClientRect(),k=liste.getBoundingClientRect();pruef(r.top>=0&&r.bottom<=innerHeight,'Positionszeile nicht ganz im Bild');pruef(r.bottom<=k.top+1,'Positionszeile steht nicht über der Liste');
      const vor=[...document.querySelectorAll('.tm-markt-sp .tm-chips[role="group"]')][0];pruef(vor&&vor.classList.contains('tm-posgruppen'),'Position ist nicht die erste Filterzeile über der Liste');}
    pruef(knopf('#tf-pos-alle')&&knopf('#tf-pos-alle').getAttribute('aria-pressed')==='true','„Alle“ ist ohne Filter nicht gewählt');
    // 2
    await klick('#tf-pos-MF');const k2=karten();
    pruef(k2.length>0&&k2.every(x=>x.startsWith('MF:')),`„Mittelfeld“ zeigt auch andere: ${[...new Set(k2.map(x=>x.split(':')[0]))].join(', ')}`);
    pruef(fein().join(' ')==='alle DM ZM SM OM LM RM',`genaue Positionen im Mittelfeld: ${fein().join(' ')}`);
    pruef(merkmale().includes('Mittelfeld ✕'),`Merkmal „Mittelfeld ✕“ fehlt (${merkmale().join(', ')||'keine'})`);
    // 3
    await klick('#tf-fp-ZM');const k3=karten();
    pruef(k3.length>0&&k3.every(x=>x==='MF:ZM'),`„ZM“ zeigt auch andere: ${[...new Set(k3)].join(', ')}`);
    pruef(merkmale().includes('zentrales Mittelfeld ✕'),`Merkmal „zentrales Mittelfeld ✕“ fehlt (${merkmale().join(', ')||'keine'})`);
    const nZM=TF.fp==='ZM'?trTreffer().L.length:-1,soll=S.pl.filter(p=>p.team!==S.my&&p.team>=-1&&(p.fp||STD_POS[p.pos])==='ZM').length;
    pruef(nZM===soll,`ZM-Treffer ${nZM}, im Spiel ${soll}`);
    // 4
    await klick('#tf-weg-pos');pruef(!TF.pos&&!TF.fp&&knopf('#tf-pos-alle').getAttribute('aria-pressed')==='true'&&!merkmale().some(x=>/Mittelfeld/.test(x)),'✕ am Merkmal nimmt die Position nicht weg');
    // 5 Liste, Sturm, Linksaußen
    await klick('#tf-ans-liste');await klick('#tf-pos-ST');await klick('#tf-fp-LA');
    const zl=[...document.querySelectorAll('.tr-tab tbody tr td:first-child .pos')].map(s=>s.textContent.trim());
    pruef(zl.length>0&&zl.every(x=>x==='LA'),`Liste mit LA zeigt: ${[...new Set(zl)].join(', ')||'nichts'}`);
    // TW: Gruppe und Position zugleich
    await klick('#tf-pos-TW');const kt=[...document.querySelectorAll('.tr-tab tbody tr td:first-child .pos')].map(s=>s.textContent.trim());
    pruef(kt.length>0&&kt.every(x=>x==='TW')&&fein().join(' ')==='TW',`TW: Liste ${[...new Set(kt)].join(', ')}, genaue Positionen ${fein().join(' ')}`);
    L.push(`Positionszeile, Mittelfeld (${k2.length} Karten), ZM (${k3.length} Karten, ${soll} im Spiel), Merkmal ✕, Liste mit LA (${zl.length}) und TW geprüft`);
  }finally{Object.assign(TF,JSON.parse(altTF));render();}
  return{log:L,probleme:P};};
