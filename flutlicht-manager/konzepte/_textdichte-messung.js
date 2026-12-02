// Textdichte je Ansicht: sichtbare Wörter im Hauptbereich (ohne Kopf), bei 1280×720, Stand popolupo-alpha. Ziel K35d Leitlinie 12.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(),pg=await b.newPage({viewport:{width:1280,height:720}});
await pg.goto('file://'+path.resolve(process.argv[2],'index.html'));await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForTimeout(400);
await pg.evaluate(()=>{buildWorld(2911);S.my=S.teams.find(t=>t.name==='Holstein Kiel').id;S.mgr='Robert Brandt';setTarget();sponsOffers();S.lineup=bestXI(S.my,myT().form);if(typeof lizenzStart==='function')lizenzStart(false);save();TAB='buero';render();});
await pg.waitForTimeout(300);await pg.evaluate(()=>{for(let i=0;i<10;i++){try{closeOv();}catch(e){}}});
const zaehl=()=>{const m=document.querySelector('main');if(!m)return{w:0,s:0};const t=m.innerText||'';const w=(t.match(/[A-Za-zÄÖÜäöüß]{2,}/g)||[]).length;const saetze=(t.match(/[a-zäöüß][.!?](\s|$)/g)||[]).length;return{w,s:saetze};};
const navs=await pg.$$eval('.bk[data-nav]',b=>b.map(x=>[x.dataset.nav,x.innerText.trim().split('\n')[0]]));const erg=[['Büro',await pg.evaluate(zaehl)]];
for(const [n,l] of navs){await pg.evaluate(()=>{try{closeOv();}catch(e){}tab('buero');});await pg.evaluate(x=>kachelOeffnen(x),n);await pg.waitForTimeout(150);await pg.evaluate(()=>{try{closeOv();}catch(e){}});erg.push([l||n,await pg.evaluate(zaehl)]);}
erg.sort((a,b)=>b[1].w-a[1].w);console.log(erg.map(([l,z])=>`${l}: ${z.w} Wörter, ${z.s} Sätze`).join('\n'));await b.close();})();
