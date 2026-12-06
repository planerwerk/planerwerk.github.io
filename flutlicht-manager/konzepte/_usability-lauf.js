// Usability- und Konsistenzlauf (Wunsch des Nutzers 5.12.2026): spielt wie ein neuer Spieler nur über sichtbare Knöpfe.
// Misst Klicks je Aufgabe, Unterbrechungen bis zum ersten Spiel, Einspielungen (Szenen) mit Anlass, Textmenge je Ansicht, Begriffe und gleiche Werte in verschiedenen Ansichten.
// Aufruf: node _usability-lauf.js <spielordner> <ausgabeordner>
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const K=path.resolve(process.argv[2]),O=process.argv[3];fs.mkdirSync(O,{recursive:true});
const b=await chromium.launch(),pg=await b.newPage({viewport:{width:1280,height:720}}),R={fehler:[],klicks:{},schritte:[]};pg.setDefaultTimeout(6000);
pg.on('pageerror',e=>R.fehler.push(String(e).slice(0,160)));
if(process.env.ECHT)await pg.addInitScript(()=>{try{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false});}catch(e){}}); // ECHT=1: Szenen wirklich zeigen, damit die Regeln aus W5g3 greifen (Lauf 41)
let klicks=0;const k=async(sel,opt)=>{await pg.click(sel,opt);klicks++;await pg.waitForTimeout(120);};
const sichtbar=async sel=>{const e=await pg.$(sel);if(!e)return false;const bb=await e.boundingBox();return!!(bb&&bb.width>2&&bb.height>2&&bb.y<720&&bb.y+bb.height>0);};
await pg.goto('file://'+K+'/index.html');await pg.evaluate(()=>{localStorage.clear();try{localStorage.setItem('flutlicht-intro','aus');}catch(e){}});await pg.reload();await pg.waitForTimeout(500);
// Einspielungen mitschreiben
await pg.addInitScript(()=>{});await pg.evaluate(()=>{window.__sz=[];const log=(art,name)=>{let ctx='';try{ctx=(document.querySelector('#ov h2,#ov h3')||{}).innerText||'';}catch(e){}
  let heim=null;try{const m=typeof meinSpiel==='function'&&S?meinSpiel(S.tag):null;if(m)heim=[m.h,m.heim].includes(S.my);}catch(e){}window.__sz.push({art,name,heim,datum:typeof datumKurz==='function'&&S?datumKurz(S.tag):'',tab:typeof TAB!=='undefined'?TAB:'',ctx:ctx.slice(0,60)});};
  for(const f of ['szeneZeigen','szeneVideo'])if(typeof window[f]==='function'){const o=window[f];window[f]=function(n,...a){let ctx0='';try{ctx0=(document.querySelector('#ov h2,#ov h3')||{}).innerText||'';}catch(e){}const r=o.call(this,n,...a);if(r!==false){log(f,n);window.__sz[window.__sz.length-1].ctx=ctx0.slice(0,60);}return r;};} /* nur gezeigte Szenen zählen (Lauf 41) */
  if(typeof introZeigen==='function'){const o=introZeigen;window.introZeigen=function(...a){log('intro','intro');return o.apply(this,a);};}});

// Aufgabe 1: neues Spiel bis ins Büro
klicks=0;
await k('#neu');await pg.fill('#mgr','Test');klicks++;await k('#weiter');await k('#weiter');await k('[data-verein="SCF"]');await k('#weiter');
const vorLos=await pg.$$eval('button',x=>x.filter(e=>e.offsetParent).map(e=>e.innerText.trim()).filter(Boolean).slice(0,12));
await k('#weiter').catch(()=>{});if(await pg.$('#losgehts'))await k('#losgehts');
for(let i=0;i<15;i++){const r=await pg.evaluate(()=>{const kn=[...document.querySelectorAll('#ov button')].filter(e=>e.offsetParent&&!e.disabled);if(!kn.length)return null;
  const nein=kn.find(e=>e.id==='ag-nein'),ant=kn.find(e=>!e.id&&!/Später/.test(e.innerText)),w=nein||ant||kn.find(e=>e.id==='ag-weiter')||kn[0];const t=w.innerText.trim();w.click();return t;});if(!r)break;klicks++;R.schritte.push('Einstieg: '+r);await pg.waitForTimeout(200);}
await pg.evaluate(()=>{try{if(typeof tourEnde==='function')tourEnde();}catch(e){}});
R.klicks.einstieg=klicks;R.knoepfeVorDemStart=vorLos;await pg.screenshot({path:O+'/1_buero.png'});

// Was steht im Büro, ohne zu klicken? Erwartete Werte aus dem Spielstand
const soll=await pg.evaluate(()=>{const t=myT(),tb=table(t.liga||t.lg||1),pl=tb.findIndex(r=>(r.id??r.t??r.team)===S.my)+1,n=naechstesSpiel(S.tag);
  let geg=null;if(n){const id=[n.h,n.a,n.heim,n.gast,n.g].find(x=>typeof x==='number'&&x!==S.my);geg=id!=null&&S.teams[id]?S.teams[id].name:null;}
  const kader=squad(S.my),kap=kader.find(p=>p.id===t.kap)||kader[0];return{konto:t.cash,platz:pl,gegner:geg,datum:datumKurz(S.tag),verletzt:kader.filter(p=>p.inj>0||p.verletzt>0).length,kap:kap&&{n:kap.n,id:kap.id}};});
const bueroText=await pg.evaluate(()=>document.body.innerText);
R.buero={soll,zuSehen:{gegner:!!(soll.gegner&&bueroText.includes(soll.gegner.split(' ').slice(-1)[0])),platz:/Platz\s*\d+|\b\d+\.\s*Platz/.test(bueroText),konto:/Mio\s*€|Tsd\s*€/.test(bueroText),datum:bueroText.includes(soll.datum.split(' ').slice(-1)[0]),ziel:/🎯|Ziel/.test(bueroText)},
  woerter:bueroText.split(/\s+/).filter(w=>/[a-zäöüß]{2,}/i.test(w)).length,knoepfe:await pg.$$eval('button,[role=button],.bk',x=>x.filter(e=>e.offsetParent).length)};

// Aufgabe 2: einen Spieler in der Startelf tauschen (wie die Tour es sagt: Platz, dann Spieler)
klicks=0;const xi0=await pg.evaluate(()=>myXI().join(','));
try{const t=await pg.$('.bk[data-nav="aufstellung"]')||await pg.$('.schnell [data-nav="aufstellung"]');await t.click();klicks++;await pg.waitForTimeout(200);
  await k('[data-slot="5"]');const opt=await pg.$$('.as-liste button.as-p:not([disabled])');if(opt.length){await opt[0].click();klicks++;}await pg.waitForTimeout(200);}catch(e){R.fehler.push('Aufstellung: '+String(e).split('\n')[0].slice(0,120));}
R.klicks.spielerTauschen={klicks,getauscht:xi0!==await pg.evaluate(()=>myXI().join(',')),hinweisSichtbar:await pg.evaluate(()=>/Platz|Spieler wählen|tausch/i.test((document.querySelector('.as-liste')||{}).innerText||''))};
await pg.screenshot({path:O+'/2_aufstellung.png'});
// Formation ändern
klicks=0;try{await k('[data-form="4-3-3"]');}catch(e){R.fehler.push('Formation: kein Knopf 4-3-3');}R.klicks.formation={klicks,ok:await pg.evaluate(()=>/4-3-3/.test(document.body.innerText))};

// Ansichten: Textmenge, Knöpfe, Begriffe; gleiche Werte quer durch die Ansichten
const navs=await pg.evaluate(()=>{try{closeOv();}catch(e){}tab('buero');return[...document.querySelectorAll('.bk[data-nav]')].map(x=>[x.dataset.nav,x.innerText.trim().split('\n')[0]]);});
R.ansichten=[];const texte={};
for(const [n,l] of navs){await pg.evaluate(x=>{try{closeOv();}catch(e){}tab('buero');kachelOeffnen(x);},n);await pg.waitForTimeout(150);
  const m=await pg.evaluate(()=>{const main=document.querySelector('main')||document.body,t=main.innerText,se=document.scrollingElement;
    return{woerter:t.split(/\s+/).filter(w=>/[a-zäöüß]{2,}/i.test(w)).length,zahlen:(t.match(/\d[\d.,]*/g)||[]).length,knoepfe:[...main.querySelectorAll('button,[role=button],select,input')].filter(e=>e.offsetParent).length,
      hoehe:se.scrollHeight,titel:((main.querySelector('h1,h2')||{}).innerText||'').trim().slice(0,30),zurueck:!!document.querySelector('.zurueck,[onclick*="buero"]'),text:t};});
  texte[l||n]=m.text;delete m.text;R.ansichten.push({ansicht:l||n,...m});}
// Begriffe: verschiedene Wörter für dasselbe
const PAARE=[['Stärke','Wert ','Rating','Gesamt'],['Kontostand','Budget','Kasse','Guthaben'],['Kader','Mannschaft','Team'],['Vorstand','Präsident','Klubführung'],['Spieltag','Runde'],['Marktwert','Ablöse'],['Verletzt','verletzt','Ausfall','fällt aus'],['Trainer','Coach','Boss'],['Fitness','Frische','Kondition']];
R.begriffe=PAARE.map(p=>({gruppe:p[0],gefunden:p.map(w=>[w.trim(),Object.entries(texte).filter(([,t])=>t.includes(w)).map(([n])=>n)]).filter(x=>x[1].length)})).filter(g=>g.gefunden.length>1);
// Formate: Geldbeträge und Datumsangaben in allen Ansichten
const alle=Object.values(texte).join('\n');R.formate={geld:[...new Set((alle.match(/\d[\d.,]*\s?(Mio\.?|Tsd\.?|Mrd\.?|k|M)?\s?€|€\s?\d[\d.,]*/g)||[]).map(x=>x.replace(/\d/g,'9').replace(/9+/g,'9')))].slice(0,12),
  datum:[...new Set((alle.match(/\b(Mo|Di|Mi|Do|Fr|Sa|So)\.?,?\s\d{1,2}\.\d{1,2}\.(\d{2,4})?|\b\d{1,2}\.\d{1,2}\.\d{4}\b/g)||[]).map(x=>x.replace(/\d/g,'9').replace(/9+/g,'9')))].slice(0,8)};
// Gleiche Werte: Kapitän (Stärke in Kader, Aufstellung, Spielerkarte), Tabellenplatz in Kopf und Tabelle
R.gleich=await pg.evaluate(async(kap)=>{const z=ms=>new Promise(f=>setTimeout(f,ms)),r={};const p=S.pl.find(x=>x.id===kap.id),st=String(typeof staerke==='function'?staerke(p):p.ovr??p.st??'');
  const zeile=()=>{const e=[...document.querySelectorAll('tr,li,.as-p,button')].find(x=>x.innerText&&x.innerText.includes(kap.n.split(' ').slice(-1)[0]));return e?e.innerText.replace(/\s+/g,' ').slice(0,90):null;};
  try{closeOv();}catch(e){}tab('buero');kachelOeffnen('kader');await z(150);r.kader=zeile();kachelOeffnen('aufstellung');await z(150);r.aufstellung=zeile();
  try{trKarteGanz(kap.id);await z(200);r.karte=((document.querySelector('#ov')||{}).innerText||'').replace(/\s+/g,' ').slice(0,160);}catch(e){r.karte='Fehler '+e;}try{closeOv();}catch(e){}
  r.wert=st;r.kopf=((document.querySelector('header')||{}).innerText||'').replace(/\s+/g,' ').slice(0,200);return r;},soll.kap);

// Aufgabe 3: bis zum dritten Pflichtspiel weiter; jede Unterbrechung und jede Einspielung mitschreiben
await pg.evaluate(()=>{for(let i=0;i<5;i++){try{closeOv();}catch(e){}}tab('buero');});await pg.waitForTimeout(200);const S0=await pg.evaluate(()=>({tag:S.tag}));let spiele=0,guard=0,unterbr=[];
const spieleZaehlen=()=>pg.evaluate(()=>{const t=myT();const n=[t.p,t.w,t.d,t.l,t.sp].map(x=>+x||0);return (n[1]+n[2]+n[3])||n[0]||n[4];});
const start=await spieleZaehlen();
while(guard++<500){const offen=await pg.evaluate(()=>{const ov=document.querySelector('#ov');const live=document.querySelector('.live, #live, .lv');
    const kn=[...document.querySelectorAll('#ov button, .live button, #szene button, .ev-dlg button')].filter(e=>e.offsetParent&&!e.disabled).map(e=>({id:e.id,t:e.innerText.trim().slice(0,30),go:e.classList.contains('go')}));
    return{ov:!!(ov&&ov.innerText.trim()),titel:ov?((ov.querySelector('h2,h3,b')||{}).innerText||'').trim().slice(0,50):'',kn,live:!!live,tab:TAB,datum:datumKurz(S.tag)};});
  if(offen.ov||offen.kn.length){const w=offen.kn.find(x=>x.go)||offen.kn.find(x=>/Weiter|Anpfiff|Abpfiff|^Ende|Fertig|OK|Verstanden|Annehmen|Einverstanden|Nein danke|Überspringen|Später/i.test(x.t))||offen.kn[0];
    if(!w){await pg.evaluate(()=>{try{closeOv();}catch(e){}});continue;}unterbr.push({datum:offen.datum,titel:offen.titel||offen.tab,knopf:w.t});
    await pg.evaluate(t=>{const e=[...document.querySelectorAll('#ov button, .live button, #szene button, .ev-dlg button')].find(x=>x.offsetParent&&!x.disabled&&x.innerText.trim().slice(0,30)===t);if(e)e.click();},w.t);await pg.waitForTimeout(80);}
  else{const go=await pg.$('header .go');if(!go){R.fehler.push('kein Weiter-Knopf: '+(await pg.evaluate(()=>((document.querySelector('header')||{}).innerText||'').slice(0,80))));break;}await go.click();await pg.waitForTimeout(120);}
  spiele=(await spieleZaehlen())-start;if(unterbr.length&&/Entlassen/.test(unterbr[unterbr.length-1].titel)&&!R.entlassenAm){R.entlassenAm=guard;}if(R.entlassenAm&&guard>R.entlassenAm+14)break;}
R.bisDreiSpiele={spiele,schleifen:guard,tage:(await pg.evaluate(()=>S.tag))-S0.tag,unterbrechungen:unterbr.length,liste:unterbr,
  arten:Object.entries(unterbr.reduce((a,u)=>{a[u.titel]=(a[u.titel]||0)+1;return a;},{})).sort((x,y)=>y[1]-x[1]).slice(0,25)};
R.einspielungen=await pg.evaluate(()=>window.__sz);
await pg.screenshot({path:O+'/3_nach_spielen.png'});
fs.writeFileSync(O+'/usability.json',JSON.stringify(R,null,1));console.log(JSON.stringify(R,null,1).slice(0,9000));await b.close();})();
