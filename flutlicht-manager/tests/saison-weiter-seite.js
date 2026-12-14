// Eine Saison nur mit „Weiter“, Teil im Browser (K35l W5l10 Nr. 13). Läuft in der Seite: await pg.evaluate(require('./saison-weiter-seite')). Liefert {log, probleme}.
// Gespielt wird wie von jemandem, der nichts selbst entscheidet: im Büro „Weiter“ im Kopf, in jedem Fenster der Knopf, mit dem es weitergeht
// (Szene „Weiter ▶“, „Trotzdem“, „Später“, „OK“, sonst der Hauptknopf rechts, sonst ✕), im Live-Spiel „Zum Abpfiff“ und „Weiter“. Klicks auf die Knöpfe selbst.
// Geprüft: 1. kein Skriptfehler und keine Meldung „Etwas ist schiefgegangen“. 2. kein Fenster ohne Ausweg und keines, das nach fünf Klicks auf seinen Knopf
// noch offen ist. 3. die Saison kommt bis zur Sommerpause (oder zur Entlassung, die dann im Protokoll steht). 4. Kasse und Kader plausibel: Kasse und Kredit
// endliche Zahlen, Kasse nicht unter o.kasseMin (Standard −30 Mio €), Kader zwischen 18 und REGELN.markt.kaderMax, mindestens 11 Gesunde, alle Ligaspiele
// gespielt, Vertrauen zwischen 0 und 100, keine NaN in den Finanzen.
module.exports=async(o={})=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},warte=ms=>new Promise(r=>setTimeout(r,ms)),t0=Date.now();
  const TABU=/Neues Spiel|Spiel beenden|Karriere beenden|Rücktritt|zurücktreten|abschalten|Spielstand (laden|löschen)|Laden|Löschen|löschen|Entlassen|Kündigen|Datei|Exportieren|Importieren|Kopieren/i;
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const sicht=b=>!!b&&!b.disabled&&b.getClientRects().length>0;
  const text=b=>(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,40);
  const titel=()=>{const h=ovEl.querySelector('h2, h3');return h?h.textContent.replace(/\s+/g,' ').replace(/\d+/g,'#').trim().slice(0,40):'(ohne Überschrift)';};
  const datum=()=>`${datumKurz(S.tag)} ${S.season}`;
  // Fehler mitschreiben
  const fehler=[],onErr=e=>fehler.push(`${datum()}: ${String(e&&(e.message||(e.reason&&e.reason.message)||e.reason)||e).slice(0,160)}`);
  addEventListener('error',onErr);addEventListener('unhandledrejection',onErr);
  const altToast=toast;toast=function(m){if(/schiefgegangen/.test(String(m)))fehler.push(`${datum()}: ${String(m).slice(0,160)}`);return altToast.apply(this,arguments);};
  const me=()=>S.teams[S.my],start={season:S.season,cash:me().cash,kader:squad(S.my).length,team:me().name,lg:me().lg};
  const fenster=new Map();let klicks=0,weiterKlicks=0,live=0,szenen=0,gleich=0,letzt='',grund='';
  // Was jemand drückt, der nur weiter will
  const ausweg=()=>{
    if(typeof szeneOffen==='function'&&szeneOffen()){szenen++;return['Szene',document.getElementById('sz-weiter')];}
    if(typeof LIVE!=='undefined'&&LIVE){const w=document.getElementById('lv-weiter');if(sicht(w))return['Live-Spiel',w];
      return['Live-Spiel',[...document.querySelectorAll('button')].find(b=>sicht(b)&&/^(Zum Abpfiff|Alle Elfmeter)$/.test(b.textContent.trim()))];}
    if(!offen())return null;
    const ov=ovEl.querySelector('.ovb')||ovEl,t=titel();
    const fest=['#trotzdem','#ev-spaeter','#ev-ok','#cf-next','#lv-weiter','#sz-weiter'].map(s=>ov.querySelector(s)).find(sicht);if(fest)return[t,fest];
    const go=[...ov.querySelectorAll('button.go')].filter(b=>sicht(b)&&!TABU.test(text(b)));if(go.length)return[t,go[go.length-1]];
    const x=ov.querySelector('.x');if(sicht(x))return[t,x];
    const rest=[...ov.querySelectorAll('button')].filter(b=>sicht(b)&&!TABU.test(text(b)));return[t,rest[rest.length-1]||null];};
  try{
    for(let i=0;i<(o.max||5000);i++){
      if(S.fired){grund=`entlassen am ${datum()}`;break;}
      if(S.season!==start.season||S.phase==='sommer'){grund=`Sommerpause erreicht am ${datum()}`;break;}
      if((Date.now()-t0)/1000>(o.zeit||240)){note(`nach ${o.zeit||240} s erst am ${datum()}, abgebrochen`);break;}
      const a=ausweg();
      if(!a){const go=document.querySelector('header .go');
        if(!sicht(go)){const z=document.querySelector('.akopf .zurueck');if(sicht(z)&&TAB!=='buero'){z.click();klicks++;await warte(10);continue;}note(`${datum()}: kein Fenster offen und kein „Weiter“ im Kopf (Ansicht ${TAB})`);break;}
        go.click();weiterKlicks++;await warte(o.pause||15);continue;}
      const [was,b]=a;
      if(!b){note(`${datum()}: „${was}“ ohne Ausweg`);if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();else closeOv();await warte(10);continue;}
      const k=`${S.tag}|${was}|${text(b)}`;gleich=k===letzt?gleich+1:0;letzt=k;
      if(gleich>=5){note(`${datum()}: „${was}“ bleibt nach fünf Klicks auf „${text(b)}“ offen`);gleich=0;if(typeof LIVE!=='undefined'&&LIVE){try{liveBisEnde();liveWeiter();}catch(e){}}else closeOv();await warte(10);continue;}
      if(was==='Live-Spiel'&&b.id==='lv-weiter')live++;
      fenster.set(was,(fenster.get(was)||0)+1);b.click();klicks++;await warte(o.pause||15);}
  }finally{removeEventListener('error',onErr);removeEventListener('unhandledrejection',onErr);toast=altToast;}
  if(!grund)note(`Saison nicht zu Ende gespielt (am ${datum()}, Phase ${S.phase})`);
  fehler.slice(0,6).forEach(f=>note(`Fehler: ${f}`));if(fehler.length>6)note(`… und ${fehler.length-6} weitere Fehler`);
  // Kasse und Kader
  const t=me(),kader=squad(S.my),gesund=kader.filter(p=>!(p.inj>0)).length,kmax=(typeof RM!=='undefined'&&RM.kaderMax)||36,kasseMin=o.kasseMin!=null?o.kasseMin:-30e6;
  if(!Number.isFinite(t.cash))note(`Kasse ist keine Zahl (${t.cash})`);else if(t.cash<kasseMin)note(`Kasse am Ende ${fmt(t.cash)} (unter ${fmt(kasseMin)}), am Anfang ${fmt(start.cash)}`);
  if(!Number.isFinite(+S.loan||0))note(`Kredit ist keine Zahl (${S.loan})`);
  if(kader.length<18||kader.length>kmax)note(`Kader am Ende ${kader.length} Spieler (erlaubt 18 bis ${kmax}), am Anfang ${start.kader}`);
  if(gesund<11)note(`nur ${gesund} gesunde Spieler im Kader`);
  if(!(S.trust>=0&&S.trust<=100))note(`Vertrauen ${S.trust}`);
  const nanFin=Object.entries(S.fin||{}).filter(([,v])=>!Number.isFinite(+v)).map(([k])=>k);if(nanFin.length)note(`Finanzen ohne Zahl: ${nanFin.join(', ')}`);
  if(!S.fired){const lg=start.lg,n=S.teams.filter(x=>x.lg===lg).length,soll=2*(n-1),ist=(S.res[lg]||[]).filter(r=>r[0]===S.my||r[1]===S.my).length;
    if(S.phase!=='play'&&ist!==soll)note(`${ist} statt ${soll} Ligaspiele gespielt`);}
  const oft=[...fenster].sort((a,b)=>b[1]-a[1]).slice(0,12).map(([k,v])=>`${k} ${v}×`).join(', ');
  L.push(`${start.team}: ${grund||'nicht fertig'}. ${weiterKlicks}× „Weiter“, ${klicks} Klicks in Fenstern, ${live} Live-Spiele, ${szenen} Szenen, ${Math.round((Date.now()-t0)/1000)} s`);
  L.push(`Kasse ${fmt(start.cash)} → ${fmt(t.cash)}, Kredit ${fmt(+S.loan||0)}, Kader ${start.kader} → ${kader.length} (${gesund} gesund), Vertrauen ${Math.round(S.trust)}`);
  L.push(`Fenster: ${oft}`);
  return{log:L,probleme:P};};
