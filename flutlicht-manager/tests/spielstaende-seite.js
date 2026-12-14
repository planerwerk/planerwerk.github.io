// Spielstände nach Konvention, Teil im Browser (K35l W5l5, Test 8 N201). Läuft in der Seite: await pg.evaluate(require('./spielstaende-seite')). Liefert {log, probleme}.
// 1. „Speichern“ ohne eigenen Platz fragt nach dem Platz (wie „Speichern unter …“). 2. Neuer Platz: Meldung „Gespeichert“ mit Uhrzeit, Platz im Verzeichnis.
// 3. Strg+S speichert auf denselben Platz, danach ist nichts ungespeichert. 4. Überschreiben und Löschen fragen nach, „Doch nicht“ ändert nichts.
// 5. „Laden …“: „Automatisch“ oben, nicht überschreibbar; Laden bei verändertem Stand fragt nach, danach ist der Stand wie gespeichert.
// 6. Im Fenster „Spielstand“ keine Karriere, keine Fehlermeldung, kein „Neues Spiel“; die stehen in den Einstellungen. 7. Kaputte Datei: eigene Meldung.
// 8. Prüfung JH2: Strg+S über einem fremden Fenster (ohne eigenen Platz) ersetzt es nicht, während der Konferenz geschieht nichts; Laden beendet eine laufende Konferenz.
// 9. Prüfung JH7: Lässt sich das Verzeichnis nicht schreiben, gibt es kein „Gespeichert“, keinen unsichtbaren Platz und S.platz bleibt.
// 10. PLAN U2: Ein Stand der Vorversion bleibt ohne Schritt abgelehnt („ältere Version“). Mit eingetragenen Schritten wird er Schritt für Schritt umgestellt
//     (auch über zwei Versionen, in der richtigen Reihenfolge) und lässt sich als Datei laden. Ein Schritt mit Fehler lässt den Stand abgelehnt.
module.exports=async()=>{
  const P=[],L=[],w=ms=>new Promise(r=>setTimeout(r,ms)),ov=document.getElementById('ov'),note=t=>{if(!P.includes(t))P.push(t);};
  const h2=()=>(ov.querySelector('h2')||{textContent:''}).textContent.trim(),knopf=t=>[...ov.querySelectorAll('button')].find(b=>b.textContent.trim()===t);
  const toastT=()=>document.getElementById('toast').textContent,knoepfe=()=>[...ov.querySelectorAll('button')].map(b=>b.textContent.trim());
  const pruef=(ok,t)=>{if(!ok)note(t);};
  const drueck=id=>{const b=document.getElementById(id);if(b)b.click();else note(`Knopf #${id} fehlt in „${h2()}“`);}; // fehlt er, meldet der Test das und läuft weiter
  const S_START=S,TAG0=S.tag,roh0=[1,2,3].map(n=>platzRoh(platzSchluessel(n))); /* Prüfung JK5, JL1: vorhandene Plätze 1 bis 3 kommen am Ende zurück */ /* Prüfung JJ7: am Ende derselbe Stand wie vorher, auch im automatischen Speicher */
  const altVz=speicherLesen(platzVerzeichnis());platzWeg(platzVerzeichnis()); /* Prüfung JL2: auch in der Windows-App */const plAlt=S.platz;delete S.platz;PLATZ_J=null;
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
    // 8
    {const strgS=sh=>document.dispatchEvent(new KeyboardEvent('keydown',{key:'s',ctrlKey:true,shiftKey:!!sh,bubbles:true,cancelable:true})),pl0=S.platz;delete S.platz;
      try{window.ov('<div class="phead"><h2>Fremdes Fenster</h2></div><p>Probe</p>');strgS();await w(10);pruef(h2()==='Fremdes Fenster',`Strg+S ersetzt ein fremdes Fenster durch „${h2()}“`);
        strgS(1);await w(10);pruef(h2()==='Fremdes Fenster',`Strg+Umschalt+S ersetzt ein fremdes Fenster durch „${h2()}“`);closeOv();
        CONF={timer:0,probe:1};try{strgS();await w(10);pruef(!ov.querySelector('#sp-unter'),'Strg+S öffnet während der Konferenz „Speichern unter …“');}finally{CONF=null;}
        strgS();await w(10);pruef(!!ov.querySelector('#sp-unter'),'Strg+S ohne Platz und ohne Fenster öffnet „Speichern unter …“ nicht');
        const x=ov.querySelector('#sp-unter .x');pruef(x&&/closeOv/.test(x.getAttribute('onclick')||''),'„Speichern unter …“ über Strg+S führt mit ✕ nicht zurück ins Spiel');
        // Prüfung JI6: Strg+S in „Speichern unter …“ speichert mit dem eingetippten Namen
        const nm=document.getElementById('sp-name');if(nm){const n0=plaetze().length;nm.value='Probe Strg S';strgS();await w(10);const neu=plaetze().find(p=>p.name==='Probe Strg S');
          pruef(neu&&plaetze().length===n0+1,`Strg+S in „Speichern unter …“ speichert nicht mit dem eingetippten Namen (${plaetze().map(p=>p.name).join(', ')})`);
          if(neu){platzWeg(platzSchluessel(neu.n));platzSchreiben(platzVerzeichnis(),JSON.stringify(plaetze().filter(p=>p.n!==neu.n)));}delete S.platz;}
        closeOv();
        const kopie=JSON.parse(JSON.stringify(S)),tm=setInterval(()=>{},100000);CONF={timer:tm,probe:1};spielstandUebernehmen(kopie);await w(10);
        pruef(CONF===null,'Laden lässt die Konferenz des alten Stands stehen');if(CONF){clearInterval(tm);CONF=null;}}
      finally{closeOv();if(pl0)S.platz=pl0;}}
    // 9
    {const alt=platzSchreiben,vz=platzVerzeichnis(),pl0=S.platz;platzSchreiben=(k,v)=>{if(k===vz)throw new Error('voll');return alt(k,v);};
      try{const ok=aufPlatzSpeichern(3,'Probe voll');await w(10);
        pruef(!ok&&S.platz===pl0&&!speicherLesen(platzSchluessel(3))&&!plaetze().some(x=>x.n===3)&&!/Gespeichert/.test(toastT()),`Verzeichnis voll: ${ok?'meldet Erfolg':'kein Erfolg'}, S.platz ${S.platz}, Platz 3 ${speicherLesen(platzSchluessel(3))?'bleibt unsichtbar liegen':'weg'}, Meldung „${toastT()}“`);}
      finally{platzSchreiben=alt;platzWeg(platzSchluessel(3));if(pl0!=null)S.platz=pl0;else delete S.platz;}
      // Prüfung JI4: Überschreiben eines bestehenden Platzes bei vollem Verzeichnis: Der alte Inhalt bleibt
      try{const ok0=aufPlatzSpeichern(3,'Probe alt');pruef(ok0,'Platz 3 für die Probe JI4 nicht gespeichert');S.probeJI4=1;platzSchreiben=(k,v)=>{if(k===vz)throw new Error('voll');return alt(k,v);};
        const ok=aufPlatzSpeichern(3);platzSchreiben=alt;const inhalt=speicherLesen(platzSchluessel(3))||'';
        pruef(!ok&&inhalt&&!/probeJI4/.test(inhalt),`Überschreiben bei vollem Verzeichnis: ${ok?'meldet Erfolg':'kein Erfolg'}, Platz 3 hat ${/probeJI4/.test(inhalt)?'schon den neuen Stand':'den alten Stand'}`);}
      finally{platzSchreiben=alt;delete S.probeJI4;platzWeg(platzSchluessel(3));try{platzSchreiben(vz,JSON.stringify(plaetze().filter(p=>p.n!==3)));}catch(e){}if(pl0!=null)S.platz=pl0;else delete S.platz;}}
    // 10
    {const V=REGELN.spielstand.version,roh=JSON.stringify(S),vorV=n=>{const d=JSON.parse(roh);d.v=V-n;return d;},S0=S,alt1=SPIELSTAND_SCHRITTE[V-1],alt2=SPIELSTAND_SCHRITTE[V-2];
      try{delete SPIELSTAND_SCHRITTE[V-1];delete SPIELSTAND_SCHRITTE[V-2];
        const a=vorV(1);pruef(!spielstandHeben(a)&&a.v===V-1,'Vorversion ohne Schritt gilt als umgestellt');
        importSave(JSON.stringify(vorV(1)),'datei');await w(10);pruef(S===S0&&/älteren Version/.test(toastT()),`Vorversion ohne Schritt als Datei: „${toastT()}“`);closeOv();
        const folge=[];SPIELSTAND_SCHRITTE[V-2]=d=>{folge.push(d.v);d.probeU2=1;};SPIELSTAND_SCHRITTE[V-1]=d=>{folge.push(d.v);d.probeU2=(d.probeU2||0)*10+2;};
        const b=vorV(2);pruef(spielstandHeben(b)&&b.v===V&&b.probeU2===12&&folge.join()===`${V-2},${V-1}`,`Zwei Schritte: Version ${b.v}, Reihenfolge ${folge.join()}, Wert ${b.probeU2}`);
        SPIELSTAND_SCHRITTE[V-1]=()=>{throw new Error('Probe');};const c=vorV(1);pruef(!spielstandHeben(c),'Schritt mit Fehler gilt als umgestellt');
        SPIELSTAND_SCHRITTE[V-1]=d=>{d.probeU2=7;};importSave(JSON.stringify(vorV(1)),'datei');await w(10);const ja=document.getElementById('laden-ja');if(ja)ja.click();await w(30);
        pruef(S!==S0&&S.v===V&&S.probeU2===7,`Vorversion mit Schritt als Datei nicht geladen (Version ${S.v}, Meldung „${toastT()}“)`);}
      finally{if(alt1)SPIELSTAND_SCHRITTE[V-1]=alt1;else delete SPIELSTAND_SCHRITTE[V-1];if(alt2)SPIELSTAND_SCHRITTE[V-2]=alt2;else delete SPIELSTAND_SCHRITTE[V-2];if(S&&S.probeU2!=null)delete S.probeU2;closeOv();}}
    L.push(`Plätze angelegt, mit Strg+S gespeichert, überschrieben gefragt, geladen und gelöscht; ${P.length} Probleme`);
  }finally{closeOv();[1,2,3].forEach((n,i)=>{if(roh0[i]!=null&&roh0[i]!=='null')platzRohZurueck(platzSchluessel(n),roh0[i]);else platzWeg(platzSchluessel(n));});try{if(altVz)platzSchreiben(platzVerzeichnis(),altVz);else platzWeg(platzVerzeichnis());}catch(e){}if(S!==S_START){S=S_START;STAB_IX=null;reindex();}S.tag=TAG0;delete S.probeU2;if(plAlt)S.platz=plAlt;else delete S.platz;PLATZ_J=null;if(typeof TOUR_GUT!=='undefined')TOUR_GUT=null;save();try{render();}catch(e){}}
  return{log:L,probleme:P};};
