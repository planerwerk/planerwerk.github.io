// Spielstände nach Konvention, Teil im Browser (K35l W5l5, Test 8 N201). Läuft in der Seite: await pg.evaluate(require('./spielstaende-seite')). Liefert {log, probleme}.
// 1. „Speichern“ ohne eigenen Platz fragt nach dem Platz (wie „Speichern unter …“). 2. Neuer Platz: Meldung „Gespeichert“ mit Uhrzeit, Platz im Verzeichnis.
// 3. Strg+S speichert auf denselben Platz, danach ist nichts ungespeichert. 4. Überschreiben und Löschen fragen nach, „Doch nicht“ ändert nichts.
// 5. „Laden …“: „Automatisch“ oben, nicht überschreibbar; Laden bei verändertem Stand fragt nach, danach ist der Stand wie gespeichert.
// 6. Im Fenster „Spielstand“ keine Karriere, keine Fehlermeldung, kein „Neues Spiel“; die stehen in den Einstellungen. 7. Kaputte Datei: eigene Meldung.
module.exports=async()=>{
  const P=[],L=[],w=ms=>new Promise(r=>setTimeout(r,ms)),ov=document.getElementById('ov'),note=t=>{if(!P.includes(t))P.push(t);};
  const h2=()=>(ov.querySelector('h2')||{textContent:''}).textContent.trim(),knopf=t=>[...ov.querySelectorAll('button')].find(b=>b.textContent.trim()===t);
  const toastT=()=>document.getElementById('toast').textContent,knoepfe=()=>[...ov.querySelectorAll('button')].map(b=>b.textContent.trim());
  const pruef=(ok,t)=>{if(!ok)note(t);};
  const drueck=id=>{const b=document.getElementById(id);if(b)b.click();else note(`Knopf #${id} fehlt in „${h2()}“`);}; // fehlt er, meldet der Test das und läuft weiter
  const altVz=speicherLesen(platzVerzeichnis());try{localStorage.removeItem(platzVerzeichnis());}catch(e){}const plAlt=S.platz;delete S.platz;PLATZ_J=null;
  try{
    menu();await w(20);pruef(h2()==='Spielstand','Diskette öffnet nicht „Spielstand“');
    const kn=knoepfe();['Laden …','Speichern unter …','Speichern','Importieren …','Exportieren …'].forEach(k=>pruef(kn.includes(k),`„Spielstand“ ohne Knopf „${k}“`));
    pruef(/Neues Spiel|Fehlermeldung|Karriere/.test(kn.join('|'))===false&&!ov.querySelector('.mn-karriere'),'„Spielstand“ enthält noch Karriere, Fehlermeldung oder „Neues Spiel“');
    const go=[...ov.querySelectorAll('.zg-knoepfe button')];pruef(go.length&&go[go.length-1].classList.contains('go')&&go[go.length-1].textContent.trim()==='Speichern','„Speichern“ ist nicht der Hauptknopf rechts');
    pruef(!!ov.querySelector('details.sp-erweitert #exp')&&!ov.querySelector('details.sp-erweitert').open,'Text-Code steht nicht zugeklappt unter „Erweitert“');
    // 1, 2
    drueck('sp-speichern');await w(20);pruef(h2()==='Speichern unter …',`„Speichern“ ohne Platz öffnet „${h2()}“ statt „Speichern unter …“`);
    document.getElementById('sp-name').value='Testplatz';(knopf('Speichern')||{click:()=>note('Knopf „Speichern“ fehlt')}).click();await w(20);
    pruef(/^Gespeichert \d{1,2}:\d{2}$/.test(toastT()),`Meldung nach dem Speichern: „${toastT()}“`);pruef(S.platz===1&&plaetze().length===1&&plaetze()[0].name==='Testplatz','neuer Platz fehlt im Verzeichnis');
    pruef(!ungespeichert(),'nach dem Speichern gilt der Stand als ungespeichert');
    // 3
    S.tag++;pruef(ungespeichert(),'Änderung nach dem Speichern nicht bemerkt');const tag=S.tag;
    document.dispatchEvent(new KeyboardEvent('keydown',{key:'s',ctrlKey:true,bubbles:true,cancelable:true}));await w(20);
    pruef(JSON.parse(speicherLesen(platzSchluessel(1))).tag===tag&&plaetze().length===1&&!ungespeichert(),'Strg+S speichert nicht auf denselben Platz');
    // 4
    spSpeichernUnter();await w(20);(knopf('Überschreiben …')||{click:()=>note('Knopf „Überschreiben …“ fehlt')}).click();await w(20);pruef(/überschreiben\?$/.test(h2())&&!!document.getElementById('sp-nein'),'Überschreiben ohne Rückfrage');
    drueck('sp-nein');await w(20);pruef(h2()==='Speichern unter …','„Doch nicht“ führt nicht zurück');
    pruef(![...ov.querySelectorAll('tbody tr')].some(r=>/Automatisch/.test(r.textContent)),'„Automatisch“ lässt sich überschreiben');
    document.getElementById('sp-name').value='Zweiter';(knopf('Speichern')||{click:()=>note('Knopf „Speichern“ fehlt')}).click();await w(20);pruef(plaetze().length===2&&S.platz===2,'zweiter Platz nicht angelegt');
    // 5
    S.tag+=2;spLadenFenster();await w(20);const zeilen=[...ov.querySelectorAll('tbody tr')].map(r=>r.textContent);
    pruef(/^Automatisch/.test(zeilen[0]||'')&&zeilen.length===3,`„Laden …“: Automatisch nicht oben oder Plätze fehlen (${zeilen.length} Zeilen)`);
    [...ov.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Laden')[0].click();await w(20);pruef(/laden\?$/.test(h2()),'Laden bei verändertem Stand ohne Rückfrage');
    drueck('sp-ja');await w(40);pruef(S.platz===1&&S.tag===tag&&!ungespeichert()&&/geladen/.test(toastT()),`nach dem Laden: Platz ${S.platz}, Tag ${S.tag} statt ${tag}`);
    spLadenFenster();await w(20);[...ov.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Löschen …').pop().click();await w(20);pruef(/löschen\?$/.test(h2()),'Löschen ohne Rückfrage');
    drueck('sp-nein');await w(20);pruef(plaetze().length===2,'„Doch nicht“ hat gelöscht');
    [...ov.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Löschen …').pop().click();await w(20);drueck('sp-ja');await w(20);
    pruef(plaetze().length===1&&!speicherLesen(platzSchluessel(2)),'Löschen hat den Platz nicht entfernt');
    // 6
    closeOv();menu('einst');await w(20);const ek=knoepfe().join('|');pruef(/Neues Spiel beginnen/.test(ek)&&/Fehlermeldung/.test(ek),'Einstellungen ohne „Neues Spiel“ oder Fehlermeldung');closeOv();
    // 7
    importSave('{"kaputt":1}','datei');await w(10);pruef(/kein Spielstand/.test(toastT()),`kaputte Datei: „${toastT()}“`);
    L.push(`Plätze angelegt, mit Strg+S gespeichert, überschrieben gefragt, geladen und gelöscht; ${P.length} Probleme`);
  }finally{closeOv();[1,2].forEach(n=>platzWeg(platzSchluessel(n)));try{if(altVz)platzSchreiben(platzVerzeichnis(),altVz);else localStorage.removeItem(platzVerzeichnis());}catch(e){}if(plAlt)S.platz=plAlt;}
  return{log:L,probleme:P};};
