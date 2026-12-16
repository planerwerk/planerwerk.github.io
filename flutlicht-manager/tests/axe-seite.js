// Zugänglichkeit überall, Teil im Browser (K35l W5l10 Nr. 12). Läuft in der Seite, nachdem tests/ui-axe.js axe-core geladen hat. Liefert {log, probleme}.
// axe-core (WCAG 2.0 und 2.1, A und AA) auf jeder Ansicht, jedem Unterreiter (Knöpfe mit aria-pressed in einer Gruppe, Reiter) und den Fenstern aus dem Kopf
// (Menü, Einstellungen, Lizenz, Kalender …) mit ihren Teilen. Schwere Verstöße (serious, critical) sind Probleme, die übrigen stehen im Protokoll.
// Je Regel eine Meldung: wie oft, wo zuerst, ein Beispiel. Vor jedem Zustand wird der Spielstand zurückgesetzt, damit Wahlknöpfe nichts verstellen.
// Gedrückt werden nur Knöpfe, die nichts löschen, kein Spiel beenden und keine Datei öffnen (wie ui-wege).
module.exports=async(o={})=>{
  const P=[],L=[],warte=ms=>new Promise(r=>setTimeout(r,ms));
  if(typeof axe==='undefined'||!axe.run)return{log:['axe-core ist nicht geladen'],probleme:['axe-core ist nicht geladen']};
  const TABU=/Neues Spiel|Spiel beenden|Karriere beenden|Rücktritt|zurücktreten|abschalten|Spielstand (laden|löschen)|Laden|Löschen|löschen|Entlassen|Kündigen|Datei|Exportieren|Importieren|Kopieren|Tag beenden|Anpfiff/i;
  const TABU_FN=/confirmNew|saveDatei|dateiWaehlen|importSave|copyExp|neuesSpiel|location\.reload|weiter\(|kickoff|anpfiff/i;
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const ruhig=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S.auf&&S.auf.length)S.auf=[];try{if(S.tour&&typeof tourEnde==='function')tourEnde(false);}catch(e){}for(let i=0;i<4&&offen();i++)closeOv();};
  ruhig();const basis=JSON.stringify(S);
  const setzen=()=>{for(let i=0;i<4&&offen();i++)closeOv();S=JSON.parse(basis);delete S.stabT;if(typeof STAB_IX!=='undefined')STAB_IX=null;reindex();ruhig();};
  const name=b=>(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,40);
  const frei=b=>!b.disabled&&b.offsetParent!==null&&!TABU.test(name(b))&&!TABU_FN.test(b.getAttribute('onclick')||'');
  const kopfFrei=b=>frei(b)||(!b.disabled&&/^menu\(/.test(b.getAttribute('onclick')||'')); // das Menü „Spielstand: speichern, laden …“ öffnet nur ein Fenster
  const regeln=new Map();let zustaende=0;
  const lauf=async ort=>{zustaende++;let r;try{r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']},resultTypes:['violations'],preload:false});}
    catch(e){P.push(`${ort}: axe bricht ab: ${e.message}`);return;}
    for(const v of r.violations){const k=v.id;if(!regeln.has(k))regeln.set(k,{impact:v.impact,help:v.help,n:0,orte:[],bsp:''});const x=regeln.get(k);x.n+=v.nodes.length;
      if(x.orte.length<4&&!x.orte.includes(ort))x.orte.push(ort);if(!x.bsp&&v.nodes[0])x.bsp=String(v.nodes[0].target&&v.nodes[0].target.join(' ')||'').slice(0,80);}};
  const unter=wurzel=>[...wurzel.querySelectorAll('[role="group"] button[aria-pressed], [role="tablist"] [role="tab"]')].filter(frei);
  const main=()=>document.querySelector('main')||document.body;
  const views=TABS.map(([k,n])=>[k,n]).filter(([k])=>typeof V[k]==='function');
  for(const [k,vn] of views){setzen();tab(k);await warte(30);if(TAB!==k)continue;await lauf(vn);
    const ul=unter(main()).map(name),gu=new Set();
    for(const u of ul.slice(0,o.jeAnsicht||16)){if(gu.has(u))continue;gu.add(u);setzen();tab(k);await warte(10);const b=unter(main()).find(x=>name(x)===u);if(!b)continue;b.click();await warte(30);
      if(offen()||TAB===k)await lauf(`${vn} › ${u}${offen()?' (Fenster)':''}`);}}
  // Fenster aus dem Kopf und ihre Teile, aus dem Kader geöffnet
  setzen();tab('kader');await warte(20);const kopf=[...new Set([...document.querySelectorAll('header button')].filter(b=>kopfFrei(b)&&!b.classList.contains('go')).map(name))];
  const kopfAuf=async bn=>{setzen();tab('kader');await warte(10);const b=[...document.querySelectorAll('header button')].filter(kopfFrei).find(z=>name(z)===bn);if(!b)return false;b.click();await warte(40);return offen();};
  let fenster=0;
  for(const bn of kopf){if(!(await kopfAuf(bn)))continue;fenster++;await lauf(`Kopf › ${bn}`);const tl=unter(ovEl).map(name);
    for(const tn of tl.slice(0,6)){if(!(await kopfAuf(bn)))break;const b=unter(ovEl).find(z=>name(z)===tn);if(!b)continue;b.click();await warte(30);if(offen())await lauf(`Kopf › ${bn} › ${tn}`);}}
  // Spielerkarte (eigener Spieler im Kader und fremder Spieler) wie in ui-zugang
  // Lizenzfenster (auch ohne Lernstufen: dann die Erklärung zum Einschalten)
  setzen();tab('kader');await warte(10);if(typeof showLizenz==='function'){showLizenz();await warte(40);if(offen()){fenster++;await lauf('Lizenz');}}
  // Die eigene Karte steht in der Ansicht, die fremde ist ein Fenster (aus den Transfers), dazu ihre Teile (Vertrag, Statistik …)
  setzen();tab('kader');await warte(20);{const z=document.querySelector('main [onclick^="openP("]');if(z){z.click();await warte(40);await lauf('Spielerkarte (eigener Spieler)');}}
  const fremd=S.pl.find(q=>q.team>=0&&q.team<S.teams.length&&q.team!==S.my),fremdAuf=async()=>{setzen();tab('transfer');await warte(10);openP(fremd.id);await warte(40);return offen();};
  if(fremd&&(await fremdAuf())){await lauf('Spielerkarte (fremder Spieler)');const tl=unter(ovEl).map(name);
    for(const tn of tl.slice(0,6)){if(!(await fremdAuf()))break;const b=unter(ovEl).find(z=>name(z)===tn);if(!b)continue;b.click();await warte(30);if(offen())await lauf(`Spielerkarte (fremder Spieler) › ${tn}`);}}
  setzen();tab('buero');
  for(const [k,x] of regeln){const t=`${k} (${x.impact}, ${x.n}×): ${x.help}. Zuerst in ${x.orte.join(', ')}${x.bsp?`, zum Beispiel ${x.bsp}`:''}`;
    if(x.impact==='serious'||x.impact==='critical')P.push(t);else L.push('Hinweis: '+t);}
  L.unshift(`${views.length} Ansichten, ${fenster} Fenster aus dem Kopf, ${zustaende} Zustände mit axe geprüft, ${regeln.size} Regeln verletzt`);
  return{log:L,probleme:P};};
