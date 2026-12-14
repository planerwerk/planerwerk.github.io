// Gesichter in Gesprächen, Teil im Browser (K35l W5l10 Nr. 4, Test 8 N196). Läuft in der Seite: await pg.evaluate(require('./gesichter-seite')). Liefert {log, probleme}.
// Jedes Verhandlungs- und Gesprächsfenster zeigt das Gesicht des Gegenübers: gezeichnet (.gs) oder als Bild (.vh-bild), mindestens 40 px groß und zur Hälfte im Bild (nicht weggerollt).
// Fenster, die sich im Spielstand gerade nicht öffnen lassen (kein Sponsorangebot, keine Pressekonferenz …), stehen im Protokoll, nicht als Problem.
module.exports=async()=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},warte=ms=>new Promise(r=>setTimeout(r,ms));
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const ruhe=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S&&S.auf&&S.auf.length)S.auf=[];for(let i=0;i<4&&offen();i++)closeOv();};
  const GESICHT='.gs, .vh-bild';
  // Zu sehen heißt: mindestens 40 px groß und zur Hälfte im Bild, im Fenster und in jedem rollenden Kasten darum (N196: das Gesicht stand oben, die Verhandlung weiter unten)
  const imBild=g=>{const r=g.getBoundingClientRect();if(r.width<40||r.height<40||getComputedStyle(g).visibility==='hidden')return false;let o=Math.max(0,r.top),u=Math.min(innerHeight,r.bottom);
    for(let e=g.parentElement;e&&e!==document.body;e=e.parentElement){const s=getComputedStyle(e);if(/auto|scroll|hidden/.test(s.overflowY)){const q=e.getBoundingClientRect();o=Math.max(o,q.top);u=Math.min(u,q.bottom);}}return u-o>=r.height/2;};
  const gesichter=()=>[...(offen()?ovEl:document.querySelector('main')).querySelectorAll(GESICHT)].filter(imBild);
  const sq=squad(S.my),eigen=sq.find(p=>!p.leihe&&!p.wech)||sq[0];
  const fremdWillig=S.pl.find(p=>p.team>=0&&p.team<S.teams.length&&p.team!==S.my&&!p.leihe&&!p.wech&&typeof trKaufHindernis==='function'&&!trKaufHindernis(p));
  const vereinslos=S.pl.find(p=>p.team<0&&!(typeof istJugend==='function'&&istJugend(p)));
  const sponsor=(()=>{if(typeof werbListe!=='function')return null;for(const f of ['brust',...Object.keys(S.werbOffers||{})]){const l=werbListe(f)||[];if(l.length)return{f,i:0};}return null;})();
  const presse=()=>{if(S.pk)return true;if(typeof presseAnlass!=='function'||typeof PRESSE==='undefined')return false;for(const a of Object.keys(PRESSE.anlaesse))try{if(presseAnlass(a)&&S.pk)return true;}catch(e){}return!!S.pk;};
  // [Fenster, Gegenüber, öffnen]; öffnen liefert false, wenn es im Spielstand nicht geht
  const faelle=[
    ['Spielergespräch',eigen&&eigen.n,()=>{gespraechDialog(eigen.id);}],
    ['Spielergespräch, Haltung',eigen&&eigen.n,()=>{gespraechDialog(eigen.id);const b=ovEl.querySelector('.gs-themen button:not([disabled])');if(!b)return false;b.click();}],
    ['Vertragsverlängerung (Spielerkarte › Vertrag)',eigen&&eigen.n,()=>{tab('kader');openP(eigen.id);const w=offen()?ovEl:document.querySelector('main');const b=[...w.querySelectorAll('[role="group"] button')].find(x=>x.textContent.trim().startsWith('Vertrag'));if(b)b.click();return'main';}],
    ['Verhandlung mit dem Verein (Sportchef)',fremdWillig&&tn(fremdWillig.team),()=>{if(!fremdWillig)return false;tab('transfer');trAngebot(fremdWillig.id);}],
    ['Verhandlung mit dem Spieler (Vertrag nach der Einigung)',fremdWillig&&fremdWillig.n,()=>{if(!fremdWillig)return false;tab('transfer');trVertragZeigen(fremdWillig.id);}],
    ['Vertrag mit einem Vereinslosen',vereinslos&&vereinslos.n,()=>{if(!vereinslos)return false;tab('transfer');trVertragZeigen(vereinslos.id);}],
    ['Sponsor-Verhandlung',sponsor&&'Sponsor',()=>{if(!sponsor)return false;tab('finanzen');vhFenster(sponsor.f,sponsor.i);}],
    ['Pressekonferenz','Presse',()=>{if(!presse())return false;tab('presse');pkZeigen();}],
    ['Vorstand (Zielgespräch und Mitteilungen)','Präsident',()=>{S.auf=[{von:'vorstand',titel:'Mitteilung des Vorstands',text:'Test',laune:0.4}];aufgehenZeigen();}],
  ];
  let geprueft=0;
  for(const [name,wer,oeffne] of faelle){ruhe();let ok;try{ok=oeffne();}catch(e){L.push(`${name}: lässt sich nicht öffnen (${e.message.slice(0,80)})`);continue;}await warte(40);
    if(ok===false||(ok!=='main'&&!offen())){L.push(`${name}: im Spielstand nicht möglich`);continue;}geprueft++;
    const g=gesichter();if(!g.length)note(`${name}: kein Gesicht von ${wer||'dem Gegenüber'} zu sehen (${((offen()?ovEl:document.querySelector('main')).querySelector('h2,h3')||{textContent:'?'}).textContent.trim().slice(0,40)}; Gesichter außerhalb des Bildes: ${[...(offen()?ovEl:document.querySelector('main')).querySelectorAll(GESICHT)].map(g=>Math.round(g.getBoundingClientRect().top)+' px').join(', ')||'keins'})`);}
  ruhe();
  L.push(`${geprueft} von ${faelle.length} Gesprächsfenstern geprüft`);
  return{log:L,probleme:P};};
