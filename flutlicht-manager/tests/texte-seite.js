// Texte, Teil im Browser (K35l W5l10 Nr. 11). Läuft in der Seite: await pg.evaluate(require('./texte-seite')). Liefert {log, probleme}.
// Jede Ansicht, jeder Unterreiter, jedes Fenster aus den Knöpfen der Ansichten und des Kopfes und die Teile in den Fenstern. Geprüft im sichtbaren Text
// und in title, aria-label, data-tip, placeholder und alt:
// 1. kein „undefined“, „NaN“, „Infinity“, „[object“ („null“ ist deutsch: „zu null“). 2. kein doppeltes Leerzeichen zwischen zwei Wörtern (im Text selbst,
//    der Browser verschluckt es nur in der Anzeige; meist fehlt dann ein Wert). 3. keine englischen Reste (Liste ENGLISCH). 4. Geld mit Einheit: „Mio“ und „Tsd“
//    nur mit €, nach Gehalt, Ablöse, Kasse … keine Zahl ohne Einheit.
// Vor jedem Zustand wird der Spielstand zurückgesetzt. Gedrückt werden nur Knöpfe, die nichts löschen, kein Spiel beenden und keine Datei öffnen (wie ui-wege).
module.exports=async(o={})=>{
  const P=[],L=[],warte=ms=>new Promise(r=>setTimeout(r,ms)),funde=new Map();
  const TABU=/Neues Spiel|Spiel beenden|Karriere beenden|Rücktritt|zurücktreten|abschalten|Spielstand (laden|löschen)|Laden|Löschen|löschen|Entlassen|Kündigen|Datei|Exportieren|Importieren|Kopieren|Tag beenden|Anpfiff/i;
  const TABU_FN=/confirmNew|saveDatei|dateiWaehlen|importSave|copyExp|neuesSpiel|location\.reload|weiter\(|kickoff|anpfiff/i;
  const KAPUTT=/\bundefined\b|\bNaN\b|\[object|\bInfinity\b/;
  const ENGLISCH=/\b(the|and|with|from|true|false|Loading|Error|Warning|Cancel|Save|Delete|Settings|Click|Close|Submit|Previous|Search|Player|Players|Season|Week|TODO|FIXME|Lorem)\b/;
  const MIO=/\d[\d.,]*[\s ]?(Mio|Mrd|Tsd)\b\.?(?![\s ]*€)(?![\s ]*(Zuschauer|Fans|Einwohner|Mitglieder|Follower|Leser|Aufrufe|Klicks))/;
  const OHNE_EINHEIT=/\b(Gehalt|Ablöse|Kasse|Marktwert|Kosten|Etat|Budget|Kaufpreis|Einnahmen|Ausgaben)\b:?[\s ]+(\d[\d.,]*)(?![\d.,]*[\s ]*(€|Mio|Tsd|Mrd|%|Prozent|Jahre?|Saisons?|Spiele?|Tage?|Wochen?|Monate?|Punkte?|Stufe|×|von|bis|\+|–|-))/;
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const ruhig=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S.auf&&S.auf.length)S.auf=[];try{if(S.tour&&typeof tourEnde==='function')tourEnde(false);}catch(e){}for(let i=0;i<4&&offen();i++)closeOv();};
  ruhig();const basis=JSON.stringify(S);
  const setzen=()=>{for(let i=0;i<4&&offen();i++)closeOv();S=JSON.parse(basis);delete S.stabT;if(typeof STAB_IX!=='undefined')STAB_IX=null;reindex();ruhig();};
  const name=b=>(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,40);
  const frei=b=>!b.disabled&&b.offsetParent!==null&&!TABU.test(name(b))&&!TABU_FN.test(b.getAttribute('onclick')||'');
  const fund=(art,ort,stelle)=>{const k=`${art}: „${stelle}“`;if(!funde.has(k))funde.set(k,ort);};
  const stelle=(t,m)=>t.slice(Math.max(0,m.index-30),m.index+m[0].length+25).replace(/\s+/g,' ').trim();
  const ZAHL_DING=/Zuschauer|Fans|Besucher|Einwohner|Mitglieder|Follower/; // „Tsd“ bei Zuschauern ist kein Geld (Regler „Zuschauer“ in Finanzen: „ca. 31,4–34,7 Tsd“)
  const zeile=(t,ort,vorher='')=>{let m;if((m=KAPUTT.exec(t)))fund('kaputter Wert',ort,stelle(t,m));if((m=ENGLISCH.exec(t)))fund(`englisch „${m[1]}“`,ort,stelle(t,m));
    if((m=MIO.exec(t))&&!ZAHL_DING.test(vorher+' '+t))fund('Geld ohne €',ort,stelle(t,m));if((m=OHNE_EINHEIT.exec(t)))fund('Geld ohne Einheit',ort,stelle(t,m));};
  let zustaende=0;
  const pruefe=ort=>{zustaende++;const wurzeln=offen()?[ovEl,document.querySelector('main'),document.querySelector('header')]:[document.querySelector('main'),document.querySelector('header')];
    for(const w of wurzeln){if(!w)continue;
      {const zl=(w.innerText||'').split('\n');zl.forEach((z,i)=>zeile(z,ort,zl.slice(Math.max(0,i-2),i).join(' ')));}
      const tw=document.createTreeWalker(w,NodeFilter.SHOW_TEXT);let t;while((t=tw.nextNode())){const p=t.parentElement;if(!p||p.closest('script, style, template, pre, textarea'))continue;
        const m=/[^\s] {2,}[^\s]/.exec(t.nodeValue);if(m)fund('doppeltes Leerzeichen',ort,stelle(t.nodeValue,m));
        if(!p.getClientRects().length)zeile(t.nodeValue,ort);} // Verstecktes (zugeklappt, nur für Vorleser) auch auf Werte und Englisch
      w.querySelectorAll('[title], [aria-label], [data-tip], [placeholder], [alt]').forEach(e=>{for(const a of ['title','aria-label','data-tip','placeholder','alt']){const v=e.getAttribute(a);if(!v)continue;
        zeile(v,`${ort} (${a})`);const m=/[^\s] {2,}[^\s]/.exec(v);if(m)fund('doppeltes Leerzeichen',`${ort} (${a})`,stelle(v,m));}});}};
  const teile=()=>[...ovEl.querySelectorAll('[role="group"] button[aria-pressed], [role="tablist"] [role="tab"]')].filter(frei);
  const fensterTeile=async(ort,oeffne)=>{const tl=teile().map(name);for(const tn of tl.slice(0,6)){setzen();if(!(await oeffne()))break;const b=teile().find(z=>name(z)===tn);if(!b)continue;b.click();await warte(30);if(offen())pruefe(`${ort} › ${tn}`);}};
  const views=TABS.map(([k,n])=>[k,n]).filter(([k])=>typeof V[k]==='function');
  const unter=()=>[...document.querySelectorAll('main [role="group"] button[aria-pressed], main [role="tablist"] [role="tab"]')].filter(frei);
  const knoepfe=()=>[...document.querySelectorAll('main button')].filter(b=>frei(b)&&!b.closest('[role="group"], [role="tablist"], .akopf'));
  let fenster=0;
  for(const [k,vn] of views){setzen();tab(k);await warte(20);if(TAB!==k)continue;pruefe(vn);
    const ul=unter().map(name),gu=new Set();
    for(const u of ul.slice(0,o.jeAnsicht||16)){if(gu.has(u))continue;gu.add(u);setzen();tab(k);await warte(10);const b=unter().find(x=>name(x)===u);if(!b)continue;b.click();await warte(30);
      if(offen()){fenster++;pruefe(`${vn} › ${u} (Fenster)`);}else if(TAB===k)pruefe(`${vn} › ${u}`);}
    setzen();tab(k);await warte(10);const kn=knoepfe().map(name),gk=new Set();
    for(const bn of kn.slice(0,40)){if(gk.has(bn))continue;gk.add(bn);const ort=`${vn} › ${bn}`;
      const oeffne=async()=>{setzen();tab(k);await warte(10);const b=knoepfe().find(z=>name(z)===bn);if(!b)return false;b.click();await warte(30);return offen();};
      if(await oeffne()){fenster++;pruefe(ort);await fensterTeile(ort,oeffne);}else if(TAB!==k)pruefe(`${ort} (führt nach ${TAB})`);}}
  // Fenster aus dem Kopf (Menü, Einstellungen, Lizenz, Kalender …)
  setzen();tab('kader');await warte(20);const kopf=[...document.querySelectorAll('header button')].filter(b=>frei(b)&&!b.classList.contains('go')).map(name);
  for(const bn of [...new Set(kopf)]){const ort=`Kopf › ${bn}`,oeffne=async()=>{setzen();tab('kader');await warte(10);const b=[...document.querySelectorAll('header button')].filter(frei).find(z=>name(z)===bn);if(!b)return false;b.click();await warte(30);return offen();};
    if(await oeffne()){fenster++;pruefe(ort);await fensterTeile(ort,oeffne);}}
  setzen();tab('buero');
  for(const [k,ort] of funde)P.push(`${ort}: ${k}`);
  L.push(`${views.length} Ansichten, ${fenster} Fenster, ${zustaende} Zustände geprüft`);
  return{log:L,probleme:P};};
