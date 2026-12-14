// Speichern und Laden, Teil im Browser (K35l W5l10 Nr. 8). Läuft in der Seite: await pg.evaluate(require('./speichern-seite'),{saison:true}). Liefert {log, probleme}.
// Rundreise in jeder Phase: speichern, neu laden (wie beim Start der App) und als Datei laden (wie „Datei laden“ mit Rückfrage); danach muss der Spielstand
// genau derselbe sein und jede Ansicht ohne Fehler zeichnen. Phasen: Vorbereitung, Saison, unterbrochenes Live-Spiel (es geht nach dem Laden an derselben
// Minute weiter), Winter-Transferfenster, Saisonende, Sommerpause. Dazu kaputte und fremde Dateien: kein JSON, ältere und neuere Version, unvollständig,
// kaputter Speicher. Jedes Mal eine verständliche Meldung und der bisherige Spielstand bleibt. Plätze, Überschreiben und Löschen kommen mit W5l5 dazu.
// o.saison:false prüft nur die Phasen bis zum Live-Spiel (schneller).
module.exports=async(o={})=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},warte=ms=>new Promise(r=>setTimeout(r,ms)),t0=Date.now();
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const ruhig=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S.auf&&S.auf.length)S.auf=[];try{if(S.tour&&typeof tourEnde==='function')tourEnde(false);}catch(e){}for(let i=0;i<4&&offen();i++)closeOv();};
  const toastText=()=>{const t=document.getElementById('toast');return t&&!t.hidden?t.textContent.trim():'';};
  const unterschied=(a,b)=>{const x=JSON.parse(a),y=JSON.parse(b),l=[];for(const k of new Set([...Object.keys(x),...Object.keys(y)]))if(JSON.stringify(x[k])!==JSON.stringify(y[k]))l.push(k);return l.slice(0,6).join(', ');};
  const ansichten=ort=>{for(const [k] of TABS){if(typeof V[k]!=='function')continue;try{tab(k);}catch(e){note(`${ort}: Ansicht ${k} nach dem Laden: ${e.message}`);}}tab('buero');};
  let runden=0;
  // S.evGes merkt nur, welches Ereignisfenster schon aufging; nach dem Laden geht ein offenes Ereignis wieder auf (gewollt), deshalb ohne evGes verglichen
  const ohneUi=j=>{const x=JSON.parse(j);delete x.evGes;return JSON.stringify(x);};
  const rund=async ort=>{ruhig();speicherJetzt();const a=JSON.stringify(S),a0=ohneUi(a);
    // 1. neu laden wie beim Start
    S=null;loadLocal();await warte(20);if(!S){note(`${ort}: Neuladen bringt keinen Spielstand`);return;}ruhig();
    const b=JSON.stringify(S),b0=ohneUi(b);if(a0!==b0)note(`${ort}: nach dem Neuladen anders (${unterschied(a0,b0)})`);ansichten(ort);
    // 2. als Datei laden: Rückfrage, dann ersetzen
    importSave(a);await warte(10);if(!document.getElementById('laden-ja'))note(`${ort}: „Datei laden“ fragt nicht vor dem Ersetzen`);else{document.getElementById('laden-ja').click();await warte(20);}ruhig();
    const c=JSON.stringify(S),c0=ohneUi(c);if(a0!==c0)note(`${ort}: nach „Datei laden“ anders (${unterschied(a0,c0)})`);runden++;L.push(`${ort}: Tag ${S.tag} (${datumKurz(S.tag)}), Phase ${S.phase}, ${Math.round(a.length/1024)} KB, Rundreise ${a0===b0&&a0===c0?'gleich':'ANDERS'}`);};
  const tag=()=>{ruhig();weiter();ruhig();};
  const bis=(bed,max,was)=>{for(let i=0;i<max&&!bed()&&!S.fired;i++){try{tag();}catch(e){note(`weiter (${was}): ${e.message}`);return false;}}if(!bed()){if(S.fired)L.push(`${was}: vorher entlassen (${datumKurz(S.tag)}), nicht geprüft`);else note(`${was} nicht erreicht (${max} Tage)`);return false;}return true;};
  // Vorbereitung
  ruhig();await rund(`Vorbereitung`);
  // unterbrochenes Live-Spiel
  if(bis(()=>meinSpiel(S.tag)&&S.phase==='play',60,'eigenes Spiel')){kickoffLive();ruhig();if(!LIVE)note('Live-Spiel startet nicht');else{liveStop();const G=LIVE.G;while(G.m<30&&!G.ende)G.minute();liveSichern();speicherJetzt();
      const m=G.m,ev=G.ev.length,sc=G.sc.join(':');clearInterval(LIVE.timer);LIVE=null;S=null;loadLocal();await warte(50);ruhig();
      if(!LIVE)note('Unterbrochenes Live-Spiel: nach dem Neuladen kein Live-Spiel');else{if(LIVE.G.m!==m)note(`Unterbrochenes Live-Spiel: geht in Minute ${LIVE.G.m} statt ${m} weiter`);if(LIVE.G.sc.join(':')!==sc)note(`Unterbrochenes Live-Spiel: Stand ${LIVE.G.sc.join(':')} statt ${sc}`);
        L.push(`Live-Spiel: unterbrochen in Minute ${m} (${sc}, ${ev} Ereignisse), nach dem Neuladen Minute ${LIVE.G.m} (${LIVE.G.sc.join(':')})`);
        liveSpulen('ende');await warte(50);if(LIVE&&LIVE.ende)liveWeiter();await warte(50);ruhig();}runden++;}}
  // Saison mit geschlossenem Fenster
  if(bis(()=>S.phase==='play'&&!fensterOffen()&&!LIVE,60,'Saison ohne Transferfenster'))await rund('Saison');
  if(o.saison!==false){
    if(bis(()=>S.phase==='play'&&fensterOffen()&&S.tag>120,260,'Winter-Transferfenster'))await rund('Winter-Transferfenster');
    if(bis(()=>S.phase==='end',220,'Saisonende'))await rund('Saisonende');
    if(S.phase==='end'&&typeof sommerpause==='function')sommerpause(); // der Knopf „Sommerpause“ im Saisonabschluss
    if(bis(()=>S.phase==='sommer',5,'Sommerpause'))await rund('Sommerpause');}
  // kaputte und fremde Dateien: Meldung, alter Stand bleibt
  ruhig();speicherJetzt();const vorher=JSON.stringify(S),V0=REGELN.spielstand.version;
  const faelle=[['kein JSON','{kaputt'],['ältere Version',JSON.stringify(Object.assign(JSON.parse(vorher),{v:V0-1}))],['neuere Version',JSON.stringify(Object.assign(JSON.parse(vorher),{v:V0+1}))],
    ['unvollständig',JSON.stringify(Object.assign(JSON.parse(vorher),{pl:[]}))],['leer','']];
  for(const [art,txt] of faelle){const t=document.getElementById('toast');if(t)t.hidden=true;importSave(txt);await warte(10);const m=toastText();ruhig();
    if(!m)note(`Datei „${art}“: keine Meldung`);else if(/undefined|NaN|Error|Exception|JSON/.test(m))note(`Datei „${art}“: Meldung nicht verständlich („${m}“)`);
    if(JSON.stringify(S)!==vorher)note(`Datei „${art}“: der bisherige Spielstand hat sich geändert`);L.push(`Datei „${art}“: „${m}“`);}
  {const k=REGELN.spielstand.schluessel,alt=speicherLesen(k);speicherSchreiben(k,'{kaputt');const t=document.getElementById('toast');if(t)t.hidden=true;S=null;loadLocal();await warte(10);const m=toastText();
    if(!m)note('Kaputter Speicher beim Start: keine Meldung');L.push(`Kaputter Speicher beim Start: „${m}“`);speicherSchreiben(k,alt);S=null;loadLocal();ruhig();if(JSON.stringify(S)!==vorher)note('Nach kaputtem Speicher: alter Stand kommt nicht zurück');}
  // Prüfung JJ2, JK1, JK2: Scheitert bei „Weiterspielen“ der Aufbau, bleibt S leer und ein Speichern ohne Stand schreibt nichts.
  // Scheitert erst das Zeichnen nach vollständigem Aufbau, bleibt der Stand.
  {const k=REGELN.spielstand.schluessel,alt=speicherLesen(k),t=document.getElementById('toast'),ersatz=(n,f)=>{const o=window[n];window[n]=f;return()=>{window[n]=o;};};
    let zurueck=ersatz('experimenteAnwenden',()=>{throw new Error('Probe');});if(t)t.hidden=true;S=null;try{loadLocal();}finally{zurueck();}await warte(10);
    const leer=S===null,m1=toastText();if(!leer)note('Aufbau scheitert beim Weiterspielen: ein halber Stand bleibt in S (Prüfung JJ2)');if(!m1)note('Aufbau scheitert beim Weiterspielen: keine Meldung');
    S=null;speicherJetzt();if(speicherLesen(k)!==alt)note('Ohne Spielstand hat das Speichern den automatischen Stand überschrieben (Prüfung JK2)');
    zurueck=ersatz('render',()=>{throw new Error('Probe');});if(t)t.hidden=true;S=null;try{loadLocal();}finally{zurueck();}await warte(10);const m2=toastText();
    if(!S||JSON.stringify(S)!==vorher)note('Zeichnen scheitert nach vollständigem Aufbau: der Stand ist weg (Prüfung JK1)');if(!m2)note('Zeichnen scheitert: keine Meldung');
    L.push(`Aufbau scheitert: S ${leer?'leer':'nicht leer'}, „${m1}“; Zeichnen scheitert: Stand ${S?'bleibt':'weg'}, „${m2}“`);
    if(!S){speicherSchreiben(k,alt);loadLocal();}if(S){ruhig();render();}else note('Nach der Probe kommt der Stand nicht zurück');}
  tab('buero');L.push(`${runden} Rundreisen, ${((Date.now()-t0)/1000).toFixed(0)} s`);
  return{log:L,probleme:P};};
