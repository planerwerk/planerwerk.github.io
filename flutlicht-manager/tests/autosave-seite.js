// Autosave nach jeder Aktion, Teil im Browser (29.12.2026, popolupo; zum Wunsch des Nutzers vom 28.12., gebaut in js/hilfen.js autoSpeichern/autoJetzt).
// Läuft in der Seite: await pg.evaluate(require('./autosave-seite')). Liefert {log, probleme}. Zählt, was speicherSchreiben schreibt (der Speicher selbst bleibt unberührt).
// 1. Eine Änderung, die keine Aktion selbst speichert, steht nach einem Klick spätestens nach Autosave-Wartezeit plus Packpause (1,5 s im Browser) im Speicher.
// 2. Viele Klicks kurz hintereinander: höchstens ein Schreiben (nicht bei jedem Klick 3 MB umwandeln).
// 3. Wechsel in den Hintergrund (visibilitychange hidden, Android-App beim Home-Knopf) schreibt sofort, ohne zu warten.
// 4. Während ein Live-Spiel läuft (LIVE.lauf), schreibt der Autosave nicht (das Spiel sichert sich selbst).
// 5. Eine Änderung über ein Formularfeld (change) zählt wie ein Klick.
module.exports=async(o={})=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},warte=ms=>new Promise(r=>setTimeout(r,ms));
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const ruhig=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S.auf&&S.auf.length)S.auf=[];try{if(S.tour&&typeof tourEnde==='function')tourEnde(false);}catch(e){}for(let i=0;i<4&&offen();i++)closeOv();};
  if(typeof autoSpeichern!=='function'||typeof speicherSchreiben!=='function'){note('Autosave fehlt (autoSpeichern oder speicherSchreiben nicht da)');return{log:L,probleme:P};}
  ruhig();speicherJetzt();await warte(50);
  const orig=speicherSchreiben,geschrieben=[];window.speicherSchreiben=(k,j)=>{geschrieben.push(j);return orig(k,j);};
  const nach=(REGELN.spielstand&&REGELN.spielstand.autoNachMs)||1000,pack=1500,frist=nach+pack+600; /* im Browser packt save() erst nach 1,5 s, in der App sofort */
  const klick=()=>{const z=document.querySelector('main h1, main h2, header .cn')||document.body;z.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));};
  const enthaelt=m=>geschrieben.some(j=>j.includes(m));
  try{
    // 1. Änderung ohne eigenes Speichern, dann ein Klick
    S.autosaveMarke1=Date.now();klick();await warte(frist);
    if(!enthaelt('autosaveMarke1'))note(`Autosave: nach einem Klick ist die Änderung nach ${frist} ms nicht gespeichert (${geschrieben.length} Schreibvorgänge)`);
    L.push(`1. nach einem Klick gespeichert: ${enthaelt('autosaveMarke1')}`);
    // 2. Zehn Klicks in 300 ms: ein Schreiben
    geschrieben.length=0;S.autosaveMarke2=Date.now();for(let i=0;i<10;i++){klick();await warte(30);}await warte(frist);
    if(!enthaelt('autosaveMarke2'))note('Autosave: nach zehn schnellen Klicks nicht gespeichert');
    if(geschrieben.length>2)note(`Autosave: zehn schnelle Klicks schreiben ${geschrieben.length}-mal statt einmal`);
    L.push(`2. zehn Klicks, Schreibvorgänge: ${geschrieben.length}`);
    // 3. Hintergrund: sofort
    geschrieben.length=0;S.autosaveMarke3=Date.now();klick();
    const vs=Object.getOwnPropertyDescriptor(Document.prototype,'visibilityState');Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});
    try{document.dispatchEvent(new Event('visibilitychange'));}finally{delete document.visibilityState;if(!vs)L.push('(visibilityState ohne Beschreibung)');}
    await warte(30);if(!enthaelt('autosaveMarke3'))note('Autosave: beim Wechsel in den Hintergrund nicht sofort gespeichert');
    L.push(`3. Hintergrund sofort gespeichert: ${enthaelt('autosaveMarke3')}`);await warte(frist); /* ausstehendes Schreiben abwarten */
    // 4. Live-Spiel läuft: kein Autosave
    const liveAlt=typeof LIVE!=='undefined'?LIVE:null;geschrieben.length=0;S.autosaveMarke4=Date.now();
    LIVE={lauf:1,G:null,s:0};try{klick();await warte(nach+200);}finally{LIVE=liveAlt;}
    if(enthaelt('autosaveMarke4'))note('Autosave: schreibt, während ein Live-Spiel läuft');
    L.push(`4. während Live: ${enthaelt('autosaveMarke4')?'geschrieben (falsch)':'nicht geschrieben'}`);
    await warte(pack+300);geschrieben.length=0;
    // 5. Formularfeld (change)
    S.autosaveMarke5=Date.now();const f=document.createElement('input');f.type='checkbox';(document.querySelector('main')||document.body).appendChild(f);
    try{f.dispatchEvent(new Event('change',{bubbles:true}));await warte(frist);}finally{f.remove();}
    if(!enthaelt('autosaveMarke5'))note('Autosave: eine Änderung in einem Formularfeld wird nicht gespeichert');
    L.push(`5. nach change gespeichert: ${enthaelt('autosaveMarke5')}`);
  }finally{window.speicherSchreiben=orig;for(let i=1;i<=5;i++)delete S['autosaveMarke'+i];speicherJetzt();}
  L.push(`Autosave: 5 Fälle geprüft, Wartezeit ${nach} ms`);
  return{log:L,probleme:P};};
