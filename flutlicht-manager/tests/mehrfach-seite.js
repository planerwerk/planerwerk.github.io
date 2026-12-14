// Mehrfachklick, Teil im Browser (K35l W5l10 Nr. 5, Test 8 N186). Läuft in der Seite: await pg.evaluate(require('./mehrfach-seite')). Liefert {log, probleme}.
// Jeder freie Knopf jeder Ansicht und der Fenster, die sie öffnen, wird einmal und (vom selben Stand aus) zweimal hintereinander gedrückt, wie ein schneller
// Doppelklick: der zweite Klick (detail 2 wie bei der Maus) trifft dieselbe Stelle des Bildschirms, also was nach dem Neuzeichnen dort liegt. Zweimal darf nicht mehr bewirken als einmal:
// keine zusätzlichen Einträge in Listen des Spielstands (Post über S.newsZ, Pläne, Angebote, Kader …), keine zweite Ausgabe aus der Kasse.
// Zwischen den Versuchen wird der Spielstand zurückgesetzt (wie beim Laden). Knöpfe, die löschen, das Spiel beenden oder Dateien öffnen, bleiben aus.
module.exports=async(o={})=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},warte=ms=>new Promise(r=>setTimeout(r,ms));
  const TABU=/Neues Spiel|Spiel beenden|Karriere beenden|Rücktritt|zurücktreten|abschalten|Spielstand (laden|löschen)|Laden|Löschen|löschen|Entlassen|Kündigen|Datei|Exportieren|Importieren|Kopieren|Tag beenden|Anpfiff/i;
  const TABU_FN=/confirmNew|saveDatei|dateiWaehlen|importSave|copyExp|neuesSpiel|location\.reload|weiter\(|kickoff|anpfiff/i;
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const name=b=>(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,40);
  const frei=b=>!b.disabled&&b.offsetParent!==null&&!TABU.test(name(b))&&!TABU_FN.test(b.getAttribute('onclick')||'')&&!b.classList.contains('x');
  const ruhig=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S&&S.auf&&S.auf.length)S.auf=[];try{if(typeof tourEnde==='function'&&S.tour)tourEnde(false);}catch(e){}};
  const setzen=txt=>{for(let i=0;i<4&&offen();i++)closeOv();S=JSON.parse(txt);delete S.stabT;if(typeof STAB_IX!=='undefined')STAB_IX=null;reindex();ruhig();};
  // Zählstand: Länge jeder Liste und Zahl der Schlüssel jedes Objekts oben im Spielstand, Post-Zähler, Kader, Kasse
  const stand=()=>{const z={};for(const [k,v] of Object.entries(S)){if(Array.isArray(v))z[k]=v.length;else if(v&&typeof v==='object'&&k!=='fin'&&k!=='teams'&&k!=='pl')z[k+'{}']=Object.keys(v).length;}
    z.newsZ=S.newsZ||0;z.kader=squad(S.my).length;return{z,kasse:myT().cash};};
  const vergleich=(ort,s0,s1,s2)=>{for(const k of Object.keys(s2.z)){const e1=(s1.z[k]||0)-(s0.z[k]||0),e2=(s2.z[k]||0)-(s0.z[k]||0);if(e2>e1&&e2>0)note(`${ort}: zweimal gedrückt ${k==='newsZ'?'Post':k} +${e2} statt +${e1}`);}
    const a1=s0.kasse-s1.kasse,a2=s0.kasse-s2.kasse;if(a2>a1+1&&a2>0)note(`${ort}: zweimal gedrückt kostet ${Math.round(a2).toLocaleString('de-DE')} statt ${Math.round(a1).toLocaleString('de-DE')}`);};
  const knoepfe=w=>[...w.querySelectorAll('button')].filter(b=>frei(b)&&!b.closest('.akopf'));
  const finde=(w,n,i)=>{const l=knoepfe(w).filter(b=>name(b)===n);return l[Math.min(i,l.length-1)]||null;};
  // drueck(weg, n, i, zweimal): weg() führt zum Ort (Ansicht, evtl. Fenster) und liefert den Behälter; n/i: Name und Nummer unter gleichnamigen Knöpfen
  // Der zweite Klick trifft wie bei einem echten Doppelklick dieselbe Stelle: was nach dem Neuzeichnen dort liegt (derselbe Knopf, der nächste in der Liste, ein Fenster)
  const drueck=async(weg,n,i,zweimal)=>{const w=weg();if(!w)return null;const b=finde(w,n,i);if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
    const s0=stand(),maus=(el,d)=>el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:d,clientX:x,clientY:y,view:window}));maus(b,1);await warte(5);let zweiter=null;
    if(zweimal){const e=document.elementFromPoint(x,y),b2=e&&e.closest&&e.closest('button');if(b2&&frei(b2)){zweiter=name(b2)+(b2===b?'':' (neu gezeichnet)');maus(b2,2);}else if(e&&!b2)maus(e,2);await warte(5);}return{s0,s1:stand(),zweiter};};
  const views=TABS.map(([k,n])=>[k,n]).filter(([k])=>typeof V[k]==='function'&&(!o.nur||o.nur.includes(k)));
  let paare=0,fenster=0;const t0=Date.now(),MAXMS=o.maxMs||150000;
  ruhig();for(let i=0;i<4&&offen();i++)closeOv();const basis=JSON.stringify(S);
  for(const [k,vn] of views){if(Date.now()-t0>MAXMS){L.push(`Zeit um nach ${vn}`);break;}
    setzen(basis);tab(k);await warte(5);const main=document.querySelector('main'),liste=[];const zahl={};
    for(const b of knoepfe(main)){const n=name(b);zahl[n]=(zahl[n]||0)+1;if(zahl[n]<=2)liste.push([n,zahl[n]-1]);}
    for(const [n,i] of liste.slice(0,o.jeAnsicht||30)){const ort=`${vn} › ${n}`,weg=()=>{setzen(basis);tab(k);return document.querySelector('main');};
      const e1=await drueck(weg,n,i,false);if(!e1)continue;const fen=offen()?ovEl.querySelector('h2,h3'):null,fenName=fen?fen.textContent.trim().slice(0,40):null;
      const e2=await drueck(weg,n,i,true);if(!e2)continue;paare++;vergleich(e2.zweiter&&e2.zweiter!==n?`${ort} (zweiter Klick trifft ${e2.zweiter})`:ort,e1.s0,e1.s1,e2.s1);
      // Fenster aus diesem Knopf: seine Knöpfe ebenso (eine Stufe tief)
      if(fenName&&o.fenster!==false){fenster++;const wegF=()=>{setzen(basis);tab(k);const b=finde(document.querySelector('main'),n,i);if(!b)return null;b.click();return offen()?ovEl:null;};
        const w=wegF();if(!w)continue;const fl=[],fz={};for(const b of knoepfe(w)){const m=name(b);fz[m]=(fz[m]||0)+1;if(fz[m]<=1)fl.push([m,0]);}
        for(const [m,j] of fl.slice(0,o.jeFenster||12)){const ortF=`${ort} › „${fenName}“ › ${m}`;const f1=await drueck(wegF,m,j,false);if(!f1)continue;const f2=await drueck(wegF,m,j,true);if(!f2)continue;paare++;vergleich(f2.zweiter&&f2.zweiter!==m?`${ortF} (zweiter Klick trifft ${f2.zweiter})`:ortF,f1.s0,f1.s1,f2.s1);}}}}
  // Prüfung JH1: Die Klick-Listener (Doppelklick-Schutz, Klick durch das Fenster auf die Schnellwahl) dürfen nicht mit jedem Fenster mehr werden.
  // Zehn Fenster öffnen, dann ein Klick auf die abgedunkelte Schnellwahl: genau einmal tab(). Danach Doppelklick auf einen anderen Knopf: der zweite Klick zählt nicht.
  {setzen(basis);tab('kader');const t0=tab;let n=0;tab=function(){n++;return t0.apply(this,arguments);};
    try{for(let i=0;i<10;i++){ov('<div class="phead"><h2>Probe</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div><p>Probe</p>');closeOv();}
      ov('<div class="phead"><h2>Probe</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div><p>Probe</p>');
      const sw=document.querySelector('.akopf .schnell button'),o=document.querySelector('#ov .ov')||document.querySelector('.ov');
      if(sw&&o){const r=sw.getBoundingClientRect();o.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:r.left+r.width/2,clientY:r.top+r.height/2}));
        if(n!==1)note(`Klick durch das Fenster auf die Schnellwahl ruft tab() ${n}-mal auf statt einmal (Listener wachsen mit jedem Fenster)`);}
      else L.push('Schnellwahl oder Fenster für die Listener-Probe nicht gefunden');}
    finally{tab=t0;closeOv();}
    setzen(basis);tab('buero');let z=0;window.__jh1=()=>{z++;};const host=document.querySelector('main');const a=document.createElement('button'),b=document.createElement('button');
    a.textContent='Probe A';b.textContent='Probe B';a.setAttribute('onclick','__jh1()');b.setAttribute('onclick','__jh1()');host.appendChild(a);host.appendChild(b);
    a.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1}));b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:2}));a.remove();b.remove();delete window.__jh1;
    if(z!==1)note(`Doppelklick-Schutz: zweiter Klick auf einen anderen Knopf zählt (${z} statt 1)`);}
  setzen(basis);tab('buero');
  L.push(`${views.length} Ansichten, ${paare} Knöpfe einmal und zweimal gedrückt, ${fenster} Fenster, ${((Date.now()-t0)/1000).toFixed(0)} s`);
  return{log:L,probleme:P};};
