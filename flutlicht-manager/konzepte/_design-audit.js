// Design-Audit (Wunsch des Nutzers 4.12.): Weiter-Knöpfe, Schließen-Kreuze, Bedienelemente, Kachelleiste, Notiz mit dem Ziel. Aufruf: node design_audit.js <spielordner> <ausgabeordner>
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const K=path.resolve(process.argv[2]),O=process.argv[3];fs.mkdirSync(O,{recursive:true});
const b=await chromium.launch(),pg=await b.newPage({viewport:{width:1280,height:720}});
await pg.goto('file://'+K+'/index.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
await pg.evaluate(()=>{buildWorld(2911);S.my=S.teams.find(t=>t.name==='SV Werder Bremen').id;S.mgr='Alpha Test';setTarget();sponsOffers();S.lineup=bestXI(S.my,myT().form);if(typeof lizenzStart==='function')lizenzStart(false);save();TAB='buero';render();});
await pg.waitForTimeout(300);await pg.evaluate(()=>{for(let i=0;i<10;i++){try{closeOv();}catch(e){}}});
const messen=()=>{const sicht=e=>{const r=e.getBoundingClientRect();const s=getComputedStyle(e);return r.width>4&&r.height>4&&s.visibility!=='hidden'&&s.display!=='none';};
  const ov=document.querySelector('#ov');const offen=ov&&ov.innerText.trim().length>0;const wurzel=offen?ov:document.querySelector('main')||document.body;
  const box=offen?([...ov.querySelectorAll('*')].find(e=>{const r=e.getBoundingClientRect();return r.width>250&&r.height>120&&getComputedStyle(e).backgroundColor!=='rgba(0, 0, 0, 0)';})||ov):null;const br=box?box.getBoundingClientRect():null;
  const kn=[...wurzel.querySelectorAll('button,.btn,[role=button]')].filter(sicht).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return{t:(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' ').slice(0,28),bg:s.backgroundColor,fg:s.color,x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)};});
  const weiter=kn.filter(k=>/weiter|▶|verstanden|annehmen|bestätig|fertig|^ok$|los|bauen lassen|bieten|abschließen|übernehmen|speichern/i.test(k.t)&&!/◀/.test(k.t));
  const zu=kn.filter(k=>/^(✕|×|x|schließen)$/i.test(k.t)||/schließen/i.test(k.t)&&k.w<60).map(k=>Object.assign(k,br?{vonRechts:Math.round(br.right-(k.x+k.w)),vonOben:Math.round(k.y-br.top)}:{}));
  const ctl=[...wurzel.querySelectorAll('select,input:not([type=hidden]),textarea')].filter(sicht).map(e=>{const s=getComputedStyle(e);return`${e.tagName.toLowerCase()}${e.type?':'+e.type:''} rand ${s.borderColor} grund ${s.backgroundColor}`;});
  return{offen,fenster:br?{x:Math.round(br.x),y:Math.round(br.y),w:Math.round(br.width),h:Math.round(br.height)}:null,weiter,zu,ctl};};
const erg=[];const notiere=async n=>{const m=await pg.evaluate(messen);erg.push([n,m]);};
// Kachelleiste und Kopf
const leiste=await pg.$$eval('.bk[data-nav]',b=>b.map(x=>(x.innerText.trim().split('\n')[0]||x.getAttribute('title')||x.dataset.nav)));
const kopf=await pg.$$eval('header button, header .btn',b=>b.map(x=>(x.innerText.trim()||x.getAttribute('title')||x.getAttribute('aria-label')||'?').replace(/\s+/g,' ').slice(0,30)));
const notiz=await pg.evaluate(()=>{const e=[...document.querySelectorAll('main *')].find(x=>x.children.length<12&&/Ziel des Vorstands/.test(x.innerText||''));return e?{text:e.innerText.replace(/\s+/g,' ').slice(0,200),font:getComputedStyle(e).fontFamily}:null;});
const post=await pg.evaluate(()=>{const e=[...document.querySelectorAll('main *')].find(x=>x.children.length<6&&/Willkommen/.test(x.innerText||''));return e?e.innerText.replace(/\s+/g,' ').slice(0,160):null;});
await pg.screenshot({path:O+'/buero.png'});
await notiere('Büro');
const navs=await pg.$$eval('.bk[data-nav]',b=>b.map(x=>[x.dataset.nav,x.innerText.trim().split('\n')[0]]));
for(const [n,l] of navs){await pg.evaluate(()=>{try{closeOv();}catch(e){}tab('buero');});await pg.evaluate(x=>kachelOeffnen(x),n);await pg.waitForTimeout(150);await notiere('Ansicht '+(l||n));}
// Fenster
const fenster=[['Lizenz',()=>showLizenz()],['Spielerkarte',()=>trKarteGanz(S.pl.find(p=>p.team===S.my).id)],['Trainervertrag',()=>trVertragZeigen(S.pl.find(p=>p.team===S.my).id)],['Sponsorentag',()=>sponsorenTagDialog()]];
for(const [n,f] of fenster){await pg.evaluate(()=>{try{closeOv();}catch(e){}tab('buero');});try{await pg.evaluate(f);await pg.waitForTimeout(250);await notiere('Fenster '+n);await pg.screenshot({path:O+'/fenster_'+n+'.png'});}catch(e){erg.push(['Fenster '+n,{fehler:String(e).slice(0,120)}]);}}
fs.writeFileSync(O+'/audit.json',JSON.stringify({leiste,kopf,notiz,post,erg},null,1));
console.log('LEISTE',leiste.join(' | '));console.log('KOPF',kopf.join(' | '));console.log('NOTIZ',JSON.stringify(notiz));console.log('POST',post);
for(const [n,m] of erg){if(m.fehler){console.log(n,'FEHLER',m.fehler);continue;}
  console.log(`${n}${m.fenster?' '+JSON.stringify(m.fenster):''}\n  weiter: ${m.weiter.map(k=>`${k.t} [${k.bg}] @${k.x},${k.y} ${k.w}×${k.h}`).join(' ; ')||'-'}\n  zu: ${m.zu.map(k=>`${k.t} [${k.bg}/${k.fg}] r${k.vonRechts} o${k.vonOben} ${k.w}×${k.h}`).join(' ; ')||'-'}\n  ctl: ${[...new Set(m.ctl)].join(' ; ')||'-'}`);}
await b.close();})();
