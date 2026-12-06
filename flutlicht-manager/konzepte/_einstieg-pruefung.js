// Einstiegs-Prüfung (Lauf 39, Rückmeldung des Nutzers vom 4.12.2026): Gesichtswahl, Vereinsauswahl, Begrüßung, Tour.
// Aufruf: node _einstieg-pruefung.js <spielordner> <ausgabeordner>. Ändert nichts am Spiel, schreibt pruefung.json und Bildschirmfotos.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const K=path.resolve(process.argv[2]),O=process.argv[3];fs.mkdirSync(O,{recursive:true});
const b=await chromium.launch(),out={fehler:[]};
const seite=async(w,h)=>{const pg=await b.newPage({viewport:{width:w,height:h}});pg.on('pageerror',e=>out.fehler.push(String(e).slice(0,160)));
  await pg.goto('file://'+K+'/index.html');await pg.evaluate(()=>{localStorage.clear();try{localStorage.setItem('flutlicht-intro','aus');}catch(e){}});await pg.reload();await pg.waitForTimeout(500);
  await pg.keyboard.press('Escape');await pg.evaluate(()=>{try{if(typeof introSchliessen==='function')introSchliessen();}catch(e){}});return pg;};

// A. Gesichtswahl: jede Kombination der Pfeile durchrechnen und prüfen, ob das Bild dazu passt
let pg=await seite(1280,720);
out.gesicht=await pg.evaluate(()=>{const H=AUSSEHEN.haut.length,R={},info=Object.fromEntries(GESICHTER.tr.map(e=>[e[0],e]));
  const p=(w,a)=>({n:'Test',nat:'GER',age:a.alter,team:-1,gs:0,aus:einAus(a),w});
  const bild=(w,a)=>{const m=/gesichter\/([a-z0-9_]+)\.webp/.exec(gesicht(p(w,a),170));return m?m[1]:null;};
  for(const w of [0,1]){const r={kombis:0,ohneBild:0,bilder:new Set(),alterDaneben:0,hautDaneben:0,haarfarbeDaneben:0,frisurDaneben:0,bartDaneben:0,bartWaehlbar:w?1:0,lockenAb55Daneben:0,
      hautSchritte:0,hautSchrittOhneWirkung:0,bartSchritte:0,bartSchrittAnderePerson:0,bartSchrittOhneWirkung:0};
    for(let alter=30;alter<=60;alter+=5)for(let haut=0;haut<H;haut++)for(let haar=0;haar<EIN_HAAR.length;haar++)for(let fr=0;fr<EIN_FRISUR.length;fr++)for(let bart=0;bart<EIN_BART.length;bart++){
      const a={alter,haut,haar,fr,bart},id=bild(w,a);r.kombis++;if(!id){r.ohneBild++;continue;}r.bilder.add(id);
      const e=info[id],m=gesichtMerkmale(p(w,a)),hh=gesichtTrHaar(id);
      if(Math.abs(e[2]-alter)>5)r.alterDaneben++;if(e[3]!==m.h)r.hautDaneben++;
      if(hh){if(hh.f!==m.f)r.haarfarbeDaneben++;if(hh.s!==m.s)r.frisurDaneben++;if(hh.b!==m.b)r.bartDaneben++;
        if(alter>=55&&/Locken|Afro/.test(EIN_FRISUR[fr][0])&&!/locken|afro|zoepfe/.test(hh.s))r.lockenAb55Daneben++;}
      if(haut<H-1){r.hautSchritte++;if(bild(w,{...a,haut:haut+1})===id)r.hautSchrittOhneWirkung++;}
      if(bart<EIN_BART.length-1){r.bartSchritte++;const id2=bild(w,{...a,bart:bart+1});if(id2===id)r.bartSchrittOhneWirkung++;else if(info[id2][2]!==e[2]||info[id2][3]!==e[3]||true)r.bartSchrittAnderePerson++;}}
    r.bilder=r.bilder.size;R[w?'frau':'mann']=r;}
  R.optionen={alter:'30–60 in 5er-Schritten (7)',haut:H,haar:EIN_HAAR.length,frisur:EIN_FRISUR.length,bart:EIN_BART.length,trainerbilder:GESICHTER.tr.length,
    bilderJeGeschlechtUndAlter:GESICHTER.tr.filter(e=>e[1]==='m'&&e[2]===55).length,hautstufenDerBilder:[...new Set(GESICHTER.tr.map(e=>e[3]))].length};
  R.fallDesNutzers={mann60_ton4:bild(0,{alter:60,haut:3,haar:7,fr:3,bart:0}),mann60_ton5:bild(0,{alter:60,haut:4,haar:7,fr:3,bart:0})};
  return R;});
// A2 (popolupo, W5f1, 5.12.2026): Teil A misst weiter gesichtTrainerId (Gesichter der Computer-Trainer). Die Wahl im Einstieg geht seit W5f1 über einBilder:
// passen Altersstufe und Haut zum Bild, ändert jeder Schritt beim Hautton das Bild?
out.gesichtBilder=await pg.evaluate(()=>{if(typeof einBilder!=='function')return null;const info=Object.fromEntries(GESICHTER.tr.map(e=>[e[0],e])),R={};
  for(const w of [0,1]){EIN.w=w;let n=0,falsch=0,hs=0,hg=0,min=99;for(let alter=30;alter<=65;alter+=5)for(let h=0;h<5;h++){EIN.aus={alter,h};const L=einBilder();min=Math.min(min,L.length);
    for(let j=0;j<L.length;j++){EIN.bildNr=j;const id=einBild(),e=info[id];n++;if(e[1]!==(w?'w':'m')||e[2]!==einStufe(alter)||e[3]!==h+1)falsch++;if(h<4){hs++;EIN.aus={alter,h:h+1};if(einBild()===id)hg++;EIN.aus={alter,h};}}}
    R[w?'frau':'mann']={wahlen:n,bildPasstNicht:falsch,hautSchritte:hs,hautSchrittOhneWirkung:hg,mindestensBilderJeWahl:min};}EIN.aus=null;EIN.bildNr=0;EIN.w=0;return R;});
// Wahl im Einstieg: steht „Ton 4“ als Text da, bietet die Frau einen Bart an?
out.gesichtWahl=await pg.evaluate(async()=>{const r={};EIN.w=0;einstieg(2);await new Promise(f=>setTimeout(f,200));
  r.tonAlsText=/Ton \d/.test(document.body.innerText);EIN.w=1;einstiegZeigen();await new Promise(f=>setTimeout(f,200));
  r.frauBartWaehlbar=!!document.querySelector('[id^="mk-bart"]')||/Bart/.test((document.querySelector('.ein-merkmale')||{}).innerText||'');return r;});
await pg.screenshot({path:O+'/gesicht_frau.png'});await pg.close();

// B. Vereinsauswahl: muss man scrollen, springt das Bild beim Auswählen?
out.verein={};
for(const [w,h] of [[1280,720],[1366,768],[1920,1080]]){pg=await seite(w,h);
  await pg.evaluate(()=>{EIN.vor='Test';EIN.nach='Person';EIN.name='Test Person';einstieg(3);});await pg.waitForTimeout(300);
  const mess=()=>pg.evaluate(()=>{const se=document.scrollingElement,v=[...document.querySelectorAll('[data-verein]')],l=v[0]&&v[0].parentElement;
    const innen=[...document.querySelectorAll('*')].filter(e=>{const s=getComputedStyle(e);return/(auto|scroll)/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+4;}).map(e=>(e.className||e.tagName)+'');
    const q=x=>{const e=document.querySelector(x);if(!e)return null;const r=e.getBoundingClientRect();return{y:Math.round(r.y),h:Math.round(r.height)};};
    return{seiteScrollt:se.scrollHeight>innerHeight+4,seitenhoehe:se.scrollHeight,innenScroll:innen,scrollY:Math.round(scrollY),vereine:v.length,
      liste:l?q('#'+(l.id||'x-none'))||(()=>{const r=l.getBoundingClientRect();return{y:Math.round(r.y),h:Math.round(r.height)};})():null,
      knopf3:v[3]?(()=>{const r=v[3].getBoundingClientRect();return{y:Math.round(r.y)};})():null,weiter:q('#weiter')};});
  const vor=await mess();await pg.screenshot({path:O+`/verein_${w}_vorher.png`});
  await pg.evaluate(()=>{const v=document.querySelectorAll('[data-verein]')[3];if(v)v.click();});await pg.waitForTimeout(300);
  const nach=await mess();await pg.screenshot({path:O+`/verein_${w}_nachher.png`});
  out.verein[w+'x'+h]={vor,nach,sprungKnopf:vor.knopf3&&nach.knopf3?nach.knopf3.y-vor.knopf3.y:null,sprungWeiter:vor.weiter&&nach.weiter?nach.weiter.y-vor.weiter.y:null};await pg.close();}

// C. Begrüßung: „Willkommen bei“ + Vereinsname. Faustregel für den Dativ: der FC/SV/VfL … → beim, die TSG/SG/SpVgg → bei der, sonst bei
pg=await seite(1280,720);
out.begruessung=await pg.evaluate(()=>{const art=n=>{const t=n.replace(/^1\.\s*/,'');
    if(/^(TSG|SG|SpVgg|SGS)\b/.test(t))return'bei der';
    if(/^(FC|SV|SC|VfL|VfB|VfR|TSV|FSV|SSV|BV|MSV|KFC|SSC|FV|BSV|TuS|SpVg|KSV|HSV)\b/.test(t)||/[a-zäöü]er (SV|SC|FC|FV|BC|TV)\b/.test(n))return'beim';return'bei';};
  const L=VEREINE.map(c=>[c.name,art(c.name)]),falsch=L.filter(x=>x[1]!=='bei');
  return{vereine:L.length,brauchenBeimOderBeiDer:falsch.length,beispiele:falsch.slice(0,12).map(x=>`${x[1]} ${x[0]}`),code:'start.js: `Willkommen bei ${myT().name}` für alle Vereine',
    jetzt:typeof mitVerein==='function'?{abweichend:L.filter(x=>!mitVerein('bei',x[0]).startsWith(x[1]+' ')).map(x=>mitVerein('bei',x[0])),beispiele:L.slice(0,8).map(x=>mitVerein('bei',x[0]))}:null};}); /* jetzt (popolupo, W5f5): was mitVerein daraus macht */

// D. und E. Begrüßungsfenster und Tour in einem gestarteten Spiel (wie _design-audit.js: VfL Wolfsburg, erste Lizenz)
await pg.evaluate(()=>{buildWorld(2911);S.my=S.teams.find(t=>/Wolfsburg/.test(t.name)).id;S.mgr='Test Person';setTarget();sponsOffers();S.lineup=bestXI(S.my,myT().form);
  if(typeof lizenzStart==='function')lizenzStart(false);save();TAB='buero';render();for(let i=0;i<10;i++){try{closeOv();}catch(e){}}});
await pg.waitForTimeout(300);
out.tour=await pg.evaluate(async()=>{const z=ms=>new Promise(f=>setTimeout(f,ms)),blase=()=>{const e=document.getElementById('tour');return e?e.innerText.replace(/\s+/g,' ').slice(0,140):null;};
  const dlg=()=>{const d=document.querySelector('.ev-dlg');return!!(d&&d.getBoundingClientRect().height>20);},rest=()=>{const g=document.querySelector('.tut-spot,.tour-dim,.tour-schleier');return!!g;};
  const r={schritte:[]};tourStarten();await z(250);
  r.schritte.push({i:S.tour.i,blase:blase(),restAbgedunkelt:rest(),knoepfe:[...document.querySelectorAll('#tour button')].map(x=>x.innerText.trim())});
  const warte=typeof TOUR_GUT_MS==='number'?TOUR_GUT_MS+300:300; /* nach jedem Schritt steht 1 s „✓ Gut!“ (K35f §3.5, W5f3) */
  const klick=async()=>{const e=document.querySelector('.tour-ziel');if(e){e.click();}await z(warte);return!!e;};
  r.schritte[0].zielGeklickt=await klick();r.schritte.push({i:S.tour.i,tab:TAB,blase:blase()});
  r.schritte[1].zielGeklickt=await klick();r.schritte.push({i:S.tour.i,tab:TAB,blase:blase()});
  // Schritt 3: Ziel ist die Kachel Aufstellung; nach dem Klick bleibt der Text gleich?
  const vorText=blase();r.schritte[2].zielGeklickt=await klick();r.nachKlickAufstellung={i:S.tour.i,tab:TAB,blase:blase(),textGleich:blase()===vorText,zielJetzt:(document.querySelector('.tour-ziel')||{}).className||null};
  // Ein Tausch in der Aufstellung (so ruft es auch Ziehen und Ablegen auf): öffnet sich der Sponsor mitten in der Aufstellung?
  if(r.nachKlickAufstellung.i===3)r.schritt3b={blase:blase(),ziel:(document.querySelector('.tour-ziel')||{}).className||null,restAbgedunkelt:rest()}; /* seit W5f3 zwei Schritte: 3a Kachel, 3b Tausch */
  const xi=myXI(),bank=squad(S.my).find(p=>!xi.includes(p.id)&&p.pos!=='TW');setSlot(5,bank.id);await z(warte);
  r.nachTausch={i:S.tour.i,tab:TAB,sponsorFensterOffen:dlg(),blase:blase(),ziele:document.querySelectorAll('.tour-ziel').length,restAbgedunkelt:rest()};return r;});
await pg.screenshot({path:O+'/tour_nach_tausch.png'});
// Begrüßungsfenster: gibt es „Später reden“?
out.praesident=await pg.evaluate(()=>{for(let i=0;i<10;i++){try{closeOv();}catch(e){}}try{if(typeof begruessungZeigen==='function')begruessungZeigen();else if(typeof ereignisOeffnen==='function')ereignisOeffnen('begruessung');}catch(e){return{fehler:String(e).slice(0,100)};}
  return{knoepfe:[...document.querySelectorAll('#ov button')].map(x=>x.innerText.trim()).filter(Boolean)};});
await pg.screenshot({path:O+'/praesident.png'});
fs.writeFileSync(O+'/pruefung.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out,null,1));await b.close();})();
