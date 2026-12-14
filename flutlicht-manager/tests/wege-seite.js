// Wege zurück, Teil im Browser (K35l W5l10 Nr. 1, Test 8 N197). Läuft in der Seite: await pg.evaluate(require('./wege-seite')). Liefert {log, probleme}.
// Aus jeder Ansicht, jedem Unterreiter und jedem Fenster kommt man mit höchstens zwei Klicks ins Büro; jedes Fenster mit ✕ schließt mit ✕ und mit Esc.
// Klicks wie mit der Maus: Klick an die Stelle von „◀ Büro“ (bei offenem Fenster trifft er den abgedunkelten Hintergrund, Prüfung W5l9).
// Fenster ohne ✕ (Pflichtfenster, zum Beispiel eine Entscheidung) brauchen eine Antwort: Antwort und „◀ Büro“ sind die zwei Klicks.
// Gedrückt werden nur Knöpfe, die nichts löschen, kein Spiel beenden und keine Datei öffnen (TABU wie in ui-bedienung, dazu Dateiknöpfe nach onclick).
module.exports=async()=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},warte=ms=>new Promise(r=>setTimeout(r,ms));
  const TABU=/Neues Spiel|Spiel beenden|Karriere beenden|Rücktritt|zurücktreten|abschalten|Spielstand (laden|löschen)|Laden|Löschen|löschen|Entlassen|Kündigen|Datei|Exportieren|Importieren|Kopieren|Tag beenden|Anpfiff/i;
  const TABU_FN=/confirmNew|saveDatei|dateiWaehlen|importSave|copyExp|neuesSpiel|location\.reload|weiter\(|kickoff|anpfiff/i;
  const ovEl=document.getElementById('ov');
  const offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const titel=()=>{const h=ovEl&&ovEl.querySelector('h2, h3');return h?h.textContent.trim().slice(0,40):'(ohne Überschrift)';};
  const ruhe=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen()&&typeof szeneWeg==='function')szeneWeg();}catch(e){}
    try{if(typeof tourEnde==='function'&&S&&S.tour)tourEnde(false);}catch(e){}if(S&&S.auf&&S.auf.length)S.auf=[];for(let i=0;i<4&&offen();i++)closeOv();};
  const name=b=>(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,40);
  const frei=b=>!b.disabled&&b.offsetParent!==null&&!TABU.test(name(b))&&!TABU_FN.test(b.getAttribute('onclick')||'');
  const klickAuf=el=>{const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,z=document.elementFromPoint(x,y);if(!z)return false;
    z.dispatchEvent(new MouseEvent('mousedown',{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}));z.dispatchEvent(new MouseEvent('mouseup',{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}));
    z.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}));return true;};
  const bueroKlick=async()=>{const z=document.querySelector('.akopf .zurueck');if(!z)return false;klickAuf(z);await warte(30);return true;};
  const imBuero=()=>TAB==='buero'&&!offen();
  const verdeckt=()=>{const z=document.querySelector('.akopf .zurueck');if(!z)return true;const r=z.getBoundingClientRect(),e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return!!(e&&e.closest&&e.closest('.ovb'));};
  let zuge=0;
  // Weg ins Büro bei offenem Fenster: liegt „◀ Büro“ frei, ein Klick darauf; verdeckt das Fenster den Knopf, ✕ und dann „◀ Büro“
  const durchsFenster=async()=>{if(verdeckt()){zuge++;const x=ovEl.querySelector('.ovb .x');if(x){x.click();await warte(30);}if(TAB!=='buero')await bueroKlick();}else await bueroKlick();return imBuero();};
  const esc=async()=>{(document.activeElement||document.body).dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));await warte(30);};
  const ANTWORT='#ev-spaeter, #ev-ok, .ev-dlg .opts button, .ovb button.go, .ovb .opts button';
  const views=TABS.map(([k,n])=>[k,n]).filter(([k])=>typeof V[k]==='function'&&k!=='buero');
  let ansichten=0,unter=0,fenster=0,pflicht=0,teile=0;
  // Prüft ein gerade geöffnetes Fenster. Die Funktion oeffne öffnet es neu: für ✕, Esc und Büro je ein frischer Versuch
  const fensterPruefen=async(ort,oeffne)=>{const t0=titel(),x=ovEl.querySelector('.ovb .x');fenster++;
    if(!x){pflicht++;const a=[...ovEl.querySelectorAll(ANTWORT)].find(b=>!b.disabled&&!TABU.test(name(b))&&!TABU_FN.test(b.getAttribute('onclick')||''));
      if(!a){note(`${ort}: Fenster „${t0}“ ohne ✕ und ohne Antwort`);ruhe();return;}
      a.click();await warte(30);let n=1;for(let i=0;i<4&&offen()&&!ovEl.querySelector('.ovb .x');i++){const b=[...ovEl.querySelectorAll(ANTWORT)].find(frei);if(!b)break;b.click();n++;await warte(30);}
      await bueroKlick();if(!imBuero())note(`${ort}: Fenster „${t0}“ ohne ✕: nach ${n} Antwort${n>1?'en':''} und „◀ Büro“ nicht im Büro`);
      else if(n>1)L.push(`Hinweis: ${ort}: „${t0}“ ohne ✕ braucht ${n} Antworten (Gespräch)`);ruhe();return;}
    // Esc
    await esc();if(offen()&&titel()===t0)note(`${ort}: Esc schließt „${t0}“ nicht`);ruhe();
    // ✕
    if(!(await oeffne()))return;{const x2=ovEl.querySelector('.ovb .x');x2.click();await warte(30);if(offen()&&titel()===t0)note(`${ort}: ✕ schließt „${t0}“ nicht`);}ruhe();
    // „◀ Büro“ durch das offene Fenster
    if(!(await oeffne()))return;if(!(await durchsFenster()))note(`${ort}: „◀ Büro“ bei offenem Fenster „${t0}“ führt nicht ins Büro (TAB ${TAB}${offen()?', Fenster „'+titel()+'“ offen':''})`);ruhe();
    // Teile im Fenster (Spielerkarte: Wechsel, Vertrag, Statistik …): jeden Teil, dann „◀ Büro“
    if(!(await oeffne()))return;const tl=[...ovEl.querySelectorAll('[role="group"] button[aria-pressed], [role="tablist"] [role="tab"]')].filter(frei).map(name);ruhe();
    for(const tn of tl.slice(0,6)){if(!(await oeffne()))break;const b=[...ovEl.querySelectorAll('[role="group"] button[aria-pressed], [role="tablist"] [role="tab"]')].find(z=>name(z)===tn);if(!b){ruhe();continue;}
      b.click();await warte(30);teile++;if(!offen()){ruhe();continue;}if(!(await durchsFenster()))note(`${ort}: „${t0}“ › ${tn}: „◀ Büro“ führt nicht ins Büro`);ruhe();}};
  const unterKnoepfe=()=>[...document.querySelectorAll('main [role="group"] button[aria-pressed], main [role="tablist"] [role="tab"]')].filter(frei);
  for(const [k,n] of views){ruhe();tab(k);await warte(20);if(TAB!==k){note(`${n}: lässt sich nicht öffnen`);continue;}ansichten++;
    // Ansicht: ein Klick
    await bueroKlick();if(!imBuero())note(`${n}: „◀ Büro“ führt nicht ins Büro`);
    // Unterreiter und Wahlknöpfe der Ansicht: je einer, dann „◀ Büro“
    ruhe();tab(k);await warte(20);const ub=unterKnoepfe().map(name);
    for(const un of ub.slice(0,16)){ruhe();tab(k);await warte(10);const b=unterKnoepfe().find(z=>name(z)===un);if(!b)continue;b.click();await warte(30);unter++;const ort=`${n} › ${un}`;
      if(offen()){await fensterPruefen(ort,async()=>{ruhe();tab(k);await warte(10);const c=unterKnoepfe().find(z=>name(z)===un);if(!c)return false;c.click();await warte(30);return offen();});continue;}
      await bueroKlick();if(!imBuero())note(`${ort}: „◀ Büro“ führt nicht ins Büro`);}
    // Fenster aus den übrigen Knöpfen der Ansicht
    ruhe();tab(k);await warte(20);const kn=[...document.querySelectorAll('main button')].filter(b=>frei(b)&&!b.closest('[role="group"], [role="tablist"], .akopf')).map(name),gesehen=new Set();
    for(const bn of kn.slice(0,40)){if(gesehen.has(bn))continue;gesehen.add(bn);const ort=`${n} › ${bn}`;
      const oeffne=async()=>{ruhe();tab(k);await warte(10);const b=[...document.querySelectorAll('main button')].filter(z=>frei(z)&&!z.closest('[role="group"], [role="tablist"], .akopf')).find(z=>name(z)===bn);if(!b)return false;b.click();await warte(30);return offen();};
      if(await oeffne())await fensterPruefen(ort,oeffne);else if(TAB!==k&&TAB!=='buero'){await bueroKlick();if(!imBuero())note(`${ort} (führt nach ${TAB}): „◀ Büro“ führt nicht ins Büro`);}}}
  // Fenster aus dem Kopf (Menü, Einstellungen, Lizenz, Kalender …), aus dem Kader geöffnet (im Büro gibt es kein „◀ Büro“, dort reicht ✕)
  ruhe();tab('kader');await warte(20);const kopf=[...document.querySelectorAll('header button')].filter(b=>frei(b)&&!b.classList.contains('go')).map(name);
  for(const bn of kopf){const ort=`Kopf › ${bn}`,oeffne=async()=>{ruhe();tab('kader');await warte(10);const b=[...document.querySelectorAll('header button')].filter(frei).find(z=>name(z)===bn);if(!b)return false;b.click();await warte(30);return offen();};
    if(await oeffne())await fensterPruefen(ort,oeffne);else if(TAB!=='kader'&&TAB!=='buero'){await bueroKlick();if(!imBuero())note(`${ort} (führt nach ${TAB}): „◀ Büro“ führt nicht ins Büro`);}}
  ruhe();tab('buero');
  L.push(`${ansichten} Ansichten, ${unter} Unterreiter und Wahlknöpfe, ${fenster} Fenster (${pflicht} ohne ✕), ${teile} Teile in Fenstern, ${zuge} Fenster verdecken „◀ Büro“ (dann ✕ und „◀ Büro“)`);
  return{log:L,probleme:P};};
