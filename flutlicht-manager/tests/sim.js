// Simulator ohne Browser (Konzept K02 §10.2): lädt Daten und Spiellogik in Node, mit kleinen Attrappen für Oberfläche und Speicher.
// Als Modul: const {neueWelt,saisons}=require('./sim'). Direkt: node tests/sim.js [Saisons] [Seed] [Vereinsindex]
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..');

function skripte(){const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
  return [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]).filter(f=>f!=='js/start.js');}

// Eine frische Spielwelt im eigenen Kontext. Funktionen über F, Spielstand über W.S, Konstanten und Pfeilfunktionen über W.ev('name').
function neueWelt(){
  const el=()=>({innerHTML:'',textContent:'',hidden:true,value:'',style:{},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false;}},
    addEventListener(){},removeEventListener(){},setAttribute(){},removeAttribute(){},remove(){},querySelector(){return null;}, /* setAttribute, remove: Sequenzen (Hinweis aus Prüfung GE) */querySelectorAll(){return [];},appendChild(){},focus(){},blur(){},scrollIntoView(){},getBoundingClientRect(){return{left:0,top:0,width:0,height:0};}});
  const els={},store={};
  const document={getElementById:id=>els[id]||(els[id]=el()),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:()=>el(),body:el(),documentElement:el()};
  const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v);},removeItem:k=>{delete store[k];},clear:()=>{for(const k in store)delete store[k];}};
  // __REGELN_OFFEN: REGELN bleibt im Test beschreibbar (daten/regeln.js), damit Tests einen Regelwert für einen Fall verstellen können (Testlauf 10)
  const ctx={console,document,localStorage,crypto:require('crypto').webcrypto,setTimeout,clearTimeout,requestAnimationFrame:f=>setTimeout(f,0),navigator:{},scrollTo:()=>{},__REGELN_OFFEN:true};ctx.window=ctx; /* scrollTo: nach dem Anpfiff zeichnet das Büro neu (Prüfung JQ1 lief sonst auf einen Fehler) */
  vm.createContext(ctx);
  const code=skripte().map(f=>fs.readFileSync(path.join(ROOT,f),'utf8')).join('\n;\n')
    +'\n;render=function(){};closeOv=function(){};showSummary=function(){};toast=function(){};'
    +'\nthis.__W={get S(){return S;},set S(v){S=v;},ev:c=>eval(c)};';
  vm.runInContext(code,ctx,{filename:'flutlicht-manager.js'});
  return {W:ctx.__W,F:ctx};}

// Spielt N Saisons mit einem Verein, der alles automatisch macht (Aufstellung, Sponsor, Sommerpause, Jobwechsel).
// beiSaisonende(S,F) wird am Ende jeder Saison aufgerufen, solange Tabellen und Ergebnisse noch vollständig sind.
// beiSaisonstart(S,F) direkt nach dem Welt-Aufbau und nach jedem Saisonwechsel (1. Juli).
// beiSpielen(liste,S) bekommt nach jedem Spieltag alle Ergebnisse mit Ereignissen und Statistik.
// vorher(F,W) läuft vor dem Welt-Aufbau, zum Beispiel um eine Funktion abzuschalten (tests/statistik.js).
// stufe: Schwierigkeit wie beim Spielstart (stufeAnwenden vor den Sponsorangeboten, K43), ohne Angabe wie bisher (Normal ohne Aufruf).
function saisons({n=1,seed=1,verein=6,stufe=null,beiSaisonende=null,beiSaisonstart=null,beiSpielen=null,vorher=null}={}){
  const {W,F}=neueWelt();if(vorher)vorher(F,W);
  if(beiSpielen){const orig=F.tagesSpiele;F.tagesSpiele=function(d){const o=orig(d);if(o&&o.list.length)beiSpielen(o.list,W.S,o);return o;};}
  F.buildWorld(seed);let S=W.S;S.my=verein;S.mgr='Simulator';F.setTarget();if(stufe)F.stufeAnwenden(stufe);F.sponsOffers();S.lineup=F.bestXI(verein,W.ev('myT()').form);
  const job=()=>{const S=W.S;if(!S.fired)return;if(!S.jobs||!S.jobs.length)F.mkJobs();const id=S.jobs[0],alt=S.teams[S.my];
    if(F.bauAbgeben)F.bauAbgeben();if(F.finanzenJobwechsel)F.finanzenJobwechsel();if(F.marketingJobwechsel)F.marketingJobwechsel(); // wie takeJob (K23e, K25a, K26a)
    if(F.statStation)F.statStation(id);S.my=id;if(F.finanzenStart)F.finanzenStart();if(F.vertragNeu)F.vertragNeu(id);if(F.glaubNeu)W.ev('myT()').glaub=F.glaubNeu();if(F.neubeginnStart)F.neubeginnStart(id);if(F.altenVereinAuffuellen)F.altenVereinAuffuellen(alt); /* wie takeJob: der alte Verein füllt seinen Kader auf (T22.1, vorher fehlte das hier) */S.fired=0; /* Station, Trainervertrag, Glaubwürdigkeit und Neubeginn (K14f) wie takeJob (U12g, U12h, Prüfung DN5) */S.trust=W.ev('RV').neuerJob;S.offers=[];S.constr=null;S.loan=0;S.fin={};S.att=[0,0];F.setTarget();S.spons=null;F.sponsOffers();S.lineup=F.bestXI(id,W.ev('myT()').form);};
  let fertig=0,schritte=0,saison=null;
  while(fertig<n&&schritte<5000){schritte++;S=W.S;
    // Der Simulator spielt den Trainer: Ohne Lernstufen rückt niemand von allein auf. Darum holt er jeden Sommer die zwei Besten ab 17 aus der Jugend, wie die Automatik und die Computer-Vereine (K08).
    if(S.season!==saison&&S.phase==='play'){if(saison!=null&&!S.lizenz)W.ev('jugendKader()').filter(p=>p.age>=17).sort((a,b)=>b.str-a.str).slice(0,2).forEach(p=>F.jugendHoch(p));
      saison=S.season;if(beiSaisonstart)beiSaisonstart(S,F);}
    if(S.sponsOffers)F.sponsorWaehlen(0);
    if(S.phase==='end'){if(beiSaisonende)beiSaisonende(S,F);fertig++;job();if(fertig>=n)break;F.sommerpause();continue;}
    job();
    if(W.ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);
    F.weiter();}
  return {W,F,S:W.S};}

// Kennzahlen einer Saison je Liga: Tore pro Spiel, Heimsieg, Remis, Auswärtssieg
function kennzahlen(S){const out={};
  for(const lg of [1,2,3]){const r=S.res[lg];if(!r||!r.length)continue;let t=0,h=0,u=0,a=0;
    r.forEach(([,,hg,ag])=>{t+=hg+ag;if(hg>ag)h++;else if(hg<ag)a++;else u++;});
    out[lg]={spiele:r.length,tore:t/r.length,heim:h/r.length,remis:u/r.length,auswaerts:a/r.length};}
  return out;}

module.exports={neueWelt,saisons,kennzahlen,ROOT};

if(require.main===module){
  const n=+(process.argv[2]||1),seed=+(process.argv[3]||1),verein=+(process.argv[4]||6),t0=Date.now();
  saisons({n,seed,verein,beiSaisonende:(S)=>{const k=kennzahlen(S);
    console.log(`Saison ${S.season}/${(S.season+1)%100}: `+Object.entries(k).map(([lg,x])=>`${lg}. Liga ${x.tore.toFixed(2)} Tore, H/U/A ${(x.heim*100).toFixed(0)}/${(x.remis*100).toFixed(0)}/${(x.auswaerts*100).toFixed(0)} %`).join(' · '));}});
  console.log(`${n} Saison(s) in ${((Date.now()-t0)/1000).toFixed(1)} s`);
}
