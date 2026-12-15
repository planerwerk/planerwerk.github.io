// Spielerfenster mit Akte und Handlung (Test 6 N179, W5k7 Rest, 15.12.2026), Teil im Browser. Läuft in der Seite: await pg.evaluate(require('./spielerfenster-seite')). Liefert {log, probleme}.
// Gedacht für das Fenster der App (1280 × 860, ab 1001 px Breite). Vorher stand alles untereinander: fremder Spieler 1294 px hoch, eigener 1054 px.
// 1. Fremder Spieler aus dem Transfermarkt: Fenster höchstens 830 px hoch, Angebot ohne Klick sichtbar (Ablöse, Laufzeit, „Angebot abgeben“), Ablöse und Vertrag nebeneinander.
// 2. Akte: zuerst der Überblick, die anderen Teile verborgen, aber im Fenster. Ein Klick wechselt den Teil, ohne neu zu zeichnen: die Eingabe im Angebot bleibt.
// 3. Nach einer Aktion (openP mit demselben Spieler) bleibt der Teil, ein anderer Spieler beginnt wieder mit dem Überblick.
// 4. Eigene Spieler aus dem Büro: kein Fenster höher als 900 px (gemessen 820 px), Verleihen vor dem Vertrag.
module.exports=async()=>{
  const P=[],L=[],w=ms=>new Promise(r=>setTimeout(r,ms)),pruef=(ok,t)=>{if(!ok)P.push(t);},sicht=e=>!!e&&e.offsetParent!==null&&!e.closest('[hidden]'),kl=s=>{const b=document.querySelector(s);if(b)b.click();return!!b;},zu=k=>{const x=document.querySelector(`#ov [data-pkov="${k}"]`);return!x||x.hidden;};
  const hoehe=()=>{const o=document.querySelector('#ov .ovb');return o?Math.round(o.getBoundingClientRect().height):0;},breit=innerWidth>=1001;
  const VD0=VT_DETAIL,TAG0=S.tag; /* kommen im finally zurück (Prüfung KA6) */
  try{
    for(let i=0;i<4&&document.getElementById('ov').innerHTML;i++)closeOv();
    // 1. fremder Spieler
    const f=S.pl.filter(q=>q.team>=0&&q.team<S.teams.length&&q.team!==S.my&&!q.wech&&!q.leihe&&S.teams[q.team].lg===myT().lg&&!stammGeschuetzt(q)).sort((a,b)=>b.str-a.str)[2];
    tab('transfer');await w(20);openP(f.id);await w(40);
    const h1=hoehe(),fee=document.getElementById('fee'),yrs=document.getElementById('yrs'),knopf=[...document.querySelectorAll('#ov button.go')].find(b=>/Angebot abgeben|Vorvertrag/.test(b.textContent));
    L.push(`Fremder Spieler ${f.n}: Fenster ${h1} px bei ${innerWidth} × ${innerHeight}`);
    pruef(!!document.querySelector('#ov .pk-fenster .pk-akte')&&!!document.querySelector('#ov .pk-handlung .pk-angebot'),'Spielerfenster ohne Akte und Handlung');
    if(breit)pruef(h1>0&&h1<=830,`Spielerfenster (fremder Spieler) ${h1} px hoch, erlaubt 830`);
    pruef(sicht(fee)&&sicht(yrs)&&sicht(knopf),'Angebot nicht ohne Klick sichtbar (Ablöse, Laufzeit, Knopf)');
    const sp=document.querySelector('#ov h3.pk-spalte');
    if(breit&&sp&&fee)pruef(sp.getBoundingClientRect().left>fee.getBoundingClientRect().right,'Vertrag mit ihm steht nicht rechts neben der Ablöse');
    { /* Prüfung JY3: Ablöse und Vertrag je ein Block, der Vertrag beginnt oben rechts, nichts aus der Ablöse rutscht nach rechts */
      const ab=document.querySelector('#ov .pk-angebot .pk-ab'),vt=document.querySelector('#ov .pk-angebot .pk-vt'),en=document.querySelector('#ov .pk-angebot .pk-end'),wv=document.getElementById('tausch');
      pruef(!!ab&&!!vt&&!!en&&ab.contains(fee)&&(!wv||ab.contains(wv))&&en.contains(yrs)&&vt.contains(sp),'Angebot nicht in Ablöse, Vertrag und Abschluss geteilt');
      if(breit&&ab&&vt)pruef(vt.getBoundingClientRect().left>ab.getBoundingClientRect().right&&Math.abs(vt.getBoundingClientRect().top-ab.getBoundingClientRect().top)<4,'Vertrag steht nicht oben rechts neben der Ablöse');}
    // 2. Akte
    const teile=[...document.querySelectorAll('#ov [data-pkov]')],an=teile.filter(x=>!x.hidden).map(x=>x.dataset.pkov);
    pruef(an.length===1&&an[0]==='ueber','Akte beginnt nicht mit dem Überblick: '+an.join(','));
    pruef(['ueber','profil','scout','stat'].every(k=>teile.some(x=>x.dataset.pkov===k)),'Akte des fremden Spielers ohne Profil, Scouting oder Statistik: '+teile.map(x=>x.dataset.pkov).join(','));
    pruef(/Geboren/.test(document.getElementById('ov').textContent),'Profil (Geboren) nicht im Fenster');
    fee.value='1.23';kl('#ov [data-f="pkov-scout"]');await w(20);
    const an2=[...document.querySelectorAll('#ov [data-pkov]')].filter(x=>!x.hidden).map(x=>x.dataset.pkov);
    pruef(an2.length===1&&an2[0]==='scout','Klick auf Scouting zeigt: '+an2.join(','));
    const ap=k=>{const b=document.querySelector(`#ov [data-f="pkov-${k}"]`);return b&&b.getAttribute('aria-pressed');};pruef(ap('scout')==='true'&&ap('ueber')==='false','aria-pressed folgt dem Teil nicht');
    pruef(document.getElementById('fee')===fee&&fee.value==='1.23','Eingabe im Angebot nach dem Wechsel des Teils verloren');
    pruef(sicht([...document.querySelectorAll('#ov button')].find(b=>/Beobachten lassen/.test(b.textContent))),'Scouting: „Beobachten lassen“ nicht sichtbar');
    if(breit)pruef(hoehe()<=830,`Spielerfenster mit Scouting ${hoehe()} px hoch`);
    // 3. Aktion mit demselben Spieler, dann ein anderer
    openP(f.id);await w(30);
    pruef(!zu('scout'),'Nach openP mit demselben Spieler springt die Akte zurück');
    closeOv();await w(10);openP(f.id);await w(30);
    pruef(!zu('ueber'),'Neu geöffnet: Akte nicht beim Überblick');
    kl('#ov [data-f="pkov-profil"]');const g=S.pl.find(q=>q.team>=0&&q.team!==S.my&&q.id!==f.id);openP(g.id);await w(30);
    pruef(!zu('ueber'),'Anderer Spieler: Akte nicht beim Überblick');
    closeOv();
    // 4. eigene Spieler aus dem Büro
    tab('buero');await w(20);let max=0,wer='',reihe=0;
    for(const p of squad(S.my)){openP(p.id);await w(15);const h=hoehe();if(h>max){max=h;wer=p.n;}
      const kt=s=>[...document.querySelectorAll(`#ov .pk-handlung ${s}>.card`)].map(c=>(c.querySelector('h3')||{}).textContent||''),links=kt('.pk-hl'),rechts=kt('.pk-hr');
      if(links.some(x=>/^Vertrag/.test(x))||rechts.some(x=>/^Verleihen/.test(x))||(rechts.length&&!/^Vertrag/.test(rechts[0])))reihe++;closeOv();} /* links Wechsel und Verleihen, rechts der Vertrag (Prüfung JY9) */
    L.push(`Eigene Spieler (${squad(S.my).length}): höchstes Fenster ${max} px (${wer})`);
    if(breit)pruef(max<=900,`Spielerfenster (eigener Spieler ${wer}) ${max} px hoch, erlaubt 900`);
    pruef(reihe===0,`Verleihen oder Vertrag steht bei ${reihe} eigenen Spielern in der falschen Spalte`);
    // 5. Knöpfe mit Ziel (Prüfung JY2): „Zum Gespräch“ öffnet die Stimmung, Einzeltraining das Profil, „Zurück zur Spielerkarte“ aus dem Gespräch die Stimmung
    const e=squad(S.my)[0];openP(e.id,'stimmung');await w(20);pruef(!zu('stimmung')&&sicht(document.querySelector('#ov [data-pkov="stimmung"] .card')),'openP mit Teil Stimmung zeigt die Stimmung nicht');
    closeOv();openP(e.id,'profil');await w(20);pruef(!zu('profil'),'openP mit Teil Profil zeigt das Profil nicht');closeOv();
    openP(e.id);await w(20);pruef(!zu('ueber'),'Nach openP mit Teil beginnt das nächste Öffnen nicht beim Überblick');closeOv();
    gespraechDialog(e.id);await w(20);const zur=document.querySelector('#ov button.zurueck');
    if(zur){zur.click();await w(20);pruef(!zu('stimmung'),'Aus dem Gespräch zurück: Spielerkarte nicht bei der Stimmung');}else L.push('Gesprächsfenster ohne „Zurück zur Spielerkarte“ (Gespräch gesperrt?)');closeOv();
    // 6. Angebot mit Prämien und Klauseln, Hinweise zur Ablöse (Prüfung JZ1, JZ3)
    { /* Prüfung JZ1: „Prämien und Klauseln“ offen (bleibt für die Sitzung offen): eigene Spalte, das Fenster rollt nicht, auch beim vereinslosen Spieler; die Leistungstabelle bleibt ganz */
      const fa=S.pl.filter(q=>q.team===-1&&!q.ret&&!istJugend(q)).sort((a,b)=>b.str-a.str)[0],vd=VT_DETAIL;VT_DETAIL=1;
      for(const [nm,q] of [['fremder Spieler',f],['vereinsloser Spieler',fa]]){if(!q)continue;closeOv();openP(q.id);await w(30);
        const det=document.querySelector('#ov .pk-angebot .pk-det'),vt=document.querySelector('#ov .pk-angebot .pk-vt'),ak=document.getElementById('vt_a'),k=[...document.querySelectorAll('#ov button.go')].find(b=>/Angebot abgeben|Vorvertrag|Verpflichten/.test(b.textContent));
        L.push(`Mit Prämien und Klauseln, ${nm}: Fenster ${hoehe()} px`);
        if(!frei('praemien')){L.push('Prämien gesperrt (Lernstufe), Prüfung übersprungen');break;}
        pruef(!!det&&!!ak&&det.contains(ak)&&!!vt&&!vt.contains(ak),`Prämien und Klauseln ohne eigenen Block (${nm})`);
        if(breit){pruef(hoehe()<=830,`Spielerfenster mit Prämien und Klauseln (${nm}) ${hoehe()} px hoch, erlaubt 830`);pruef(sicht(k),`Knopf nicht sichtbar mit Prämien und Klauseln (${nm})`);
          if(det&&vt)pruef(det.getBoundingClientRect().left>vt.getBoundingClientRect().right&&Math.abs(det.getBoundingClientRect().top-vt.getBoundingClientRect().top)<4,`Prämien stehen nicht oben rechts neben dem Vertrag (${nm})`);
          const tb=document.querySelector('#ov .pk-akte table');if(tb){const kr=tb.parentElement.getBoundingClientRect(),zr=[...tb.querySelectorAll('tr')].map(r=>r.lastElementChild).filter(Boolean).map(c=>c.getBoundingClientRect().right);pruef(zr.every(x=>x<=kr.right+1),`Leistungstabelle abgeschnitten mit Prämien (${nm}): ${Math.round(Math.max(...zr))} > ${Math.round(kr.right)}`);}}}
      VT_DETAIL=vd;closeOv();openP(f.id);await w(30);}
    { /* Prüfung JZ3: Hinweise zur Ablöse bleiben links; das geschlossene Transferfenster steht sichtbar da, nicht im ⓘ an „Vertrag mit ihm“ */
      const tag0=S.tag;let d=S.tag;while(fensterOffen(d)&&d<S.tag+400)d++;S.tag=d; /* ein Tag mit geschlossenem Fenster, nur zum Zeigen */const u=S.pl.find(q=>unverkaeuflichKI(q)&&!stammGeschuetzt(q)&&!q.wech&&!q.leihe)||f;closeOv();openP(u.id);await w(30);
      const ab=document.querySelector('#ov .pk-ab'),sp2=document.querySelector('#ov h3.pk-spalte'),ip=sp2&&sp2.closest('.erkl-kopf')?sp2.closest('.erkl-kopf').querySelector('.erkl-i'):sp2&&sp2.nextElementSibling;
      L.push(`Hinweise zur Ablöse: ${u.n}${u!==f?' (unverkäuflich)':''}`);pruef(!!ab&&/Einigungen gelten ab/.test(ab.textContent),'Geschlossenes Transferfenster nicht sichtbar bei der Ablöse');
      pruef(!ip||!/Transferfenster|Schlüsselspieler/.test(ip.getAttribute('data-tip')||''),'Hinweis zur Ablöse im ⓘ an „Vertrag mit ihm“: '+(ip&&ip.getAttribute('data-tip')||'').slice(0,80));
      // Prüfung KA1: geschlossenes Fenster und Prämien offen, der längste Fall der Ablösespalte, bleibt unter 830 px
      VT_DETAIL=1;closeOv();openP(f.id);await w(30);L.push(`Fenster zu, mit Prämien: ${hoehe()} px`);if(breit)pruef(hoehe()<=830,`Spielerfenster bei geschlossenem Transferfenster mit Prämien ${hoehe()} px hoch, erlaubt 830`);VT_DETAIL=VD0;
      S.tag=tag0;closeOv();}
    { /* Prüfung KA7: Vorvertrag (nur ein kurzer Text statt Ablöse): der Text steht quer über Vertrag und Prämien, die Akte bleibt breit */
      const tag0=S.tag;let d=S.tag;while(!vorvertragZeit(d)&&d<S.tag+400)d++;S.tag=d;VT_DETAIL=1;
      const q=S.pl.find(x=>x.team>=0&&x.team<S.teams.length&&x.team!==S.my&&x.ct===1&&!x.wech&&!x.leihe&&!istAusland(x));
      if(q&&vorvertragZeit()){closeOv();openP(q.id);await w(30);const fo=document.querySelector('#ov .pk-angebot .form'),ab=document.querySelector('#ov .pk-ab'),vt=document.querySelector('#ov .pk-vt'),ak=document.querySelector('#ov .pk-akte'),pf=document.querySelector('#ov .pk-fenster');
        L.push(`Vorvertrag ${q.n}: Fenster ${hoehe()} px`);pruef(!!fo&&fo.classList.contains('ab-kurz')&&/Vorvertrag/.test(ab?ab.textContent:''),'Vorvertrag ohne kurzen Ablöse-Block');
        if(breit&&ab&&vt&&ak&&pf){pruef(ab.getBoundingClientRect().width>vt.getBoundingClientRect().width*1.6,'Vorvertrag: Text steht nicht quer über Vertrag und Prämien');pruef(ak.getBoundingClientRect().width>=pf.getBoundingClientRect().width*0.3,'Vorvertrag mit Prämien: Akte schmal wie bei drei Spalten');pruef(hoehe()<=830,`Vorvertrag mit Prämien ${hoehe()} px hoch`);}}
      else L.push('Kein Spieler mit auslaufendem Vertrag zur Vorvertragszeit, Prüfung KA7 übersprungen');
      VT_DETAIL=VD0;S.tag=tag0;closeOv();}
    { /* „Ausleihen“ beim fremden Ergänzungsspieler: links unter der Akte, nicht unter dem Angebot; das Fenster rollt auch mit Prämien nicht (Prüfung KA7, Nachtrag) */
      const q=S.pl.find(x=>x.team>=0&&x.team<S.teams.length&&x.team!==S.my&&!x.wech&&!x.leihe&&!stammGeschuetzt(x)&&/<h3>Ausleihen<\/h3>/.test(leiheKarte(x)));
      if(q&&frei('leihe')){for(const det of [0,1]){VT_DETAIL=det;closeOv();openP(q.id);await w(30);const k=[...document.querySelectorAll('#ov button')].find(b=>/^Ausleihen$/.test(b.textContent.trim()));
        L.push(`Mit „Ausleihen“ (${q.n}), Prämien ${det?'offen':'zu'}: Fenster ${hoehe()} px`);pruef(!!k&&!!k.closest('.pk-akte')&&!k.closest('.pk-handlung'),'„Ausleihen“ steht nicht links unter der Akte');
        if(breit){pruef(sicht(k),'„Ausleihen“ nicht sichtbar');pruef(hoehe()<=830,`Spielerfenster mit „Ausleihen“, Prämien ${det?'offen':'zu'}: ${hoehe()} px hoch, erlaubt 830`);}}}
      else L.push('Kein fremder Spieler zum Ausleihen, Prüfung übersprungen');
      VT_DETAIL=VD0;closeOv();}
  }finally{VT_DETAIL=VD0;S.tag=TAG0;for(let i=0;i<4&&document.getElementById('ov').innerHTML;i++)closeOv();} /* auch nach einem Fehler (Prüfung KA6) */
  return{log:L,probleme:P};};
