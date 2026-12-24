// Bedienung mit dem Finger (K46, 24.12.2026, Claude): js/handy.js im Browser auf Handygröße mit echten Touch-Ereignissen (Chrome DevTools, Input.dispatchTouchEvent).
// Prüft: langes Drücken zeigt den Hinweis (title) und löst den Knopf nicht aus, kurzes Tippen löst aus; Zurück-Taste (appZurueck) schließt Hinweis und Fenster,
// lässt ein Entscheidungsfenster ohne ✕ offen, geht im Einstieg einen Schritt zurück und aus einer Ansicht ins Büro, im Büro meldet sie 0 (App in den Hintergrund);
// in der App kein Kontextmenü und keine Textauswahl außer in Feldern, im Browser bleibt das Kontextmenü; Live-Spiel hält den Bildschirm wach (appWach).
// Aufruf: NODE_PATH=$(npm root -g) node tests/ui-handy.js
const {chromium}=require('playwright'),path=require('path');
const FILE='file://'+path.resolve(__dirname,'..','index.html'),probleme=[],log=[];
const pruef=(ok,text,wert)=>{log.push(`${ok?'✓':'✗'} ${text}${wert!=null&&wert!==''?': '+wert:''}`);if(!ok)probleme.push(text);};
const BRUECKE=()=>{window.__wach=[];window.flutlichtApp={lesen:()=>null,schreiben:()=>true,ort:()=>'',art:()=>'android',wach:b=>{window.__wach.push(!!b);}};};
(async()=>{const b=await chromium.launch(),fehler=[];
  const seite=async app=>{const ctx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:1,isMobile:true,hasTouch:true});if(app)await ctx.addInitScript(BRUECKE);
    const pg=await ctx.newPage();pg.on('pageerror',e=>fehler.push(e.message));await pg.goto(FILE);await pg.evaluate(()=>localStorage.clear());await pg.reload();
    const cdp=await ctx.newCDPSession(pg);return{ctx,pg,cdp};};
  const halten=async(cdp,x,y,ms)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await new Promise(r=>setTimeout(r,ms));await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});};
  const mitte=async(pg,sel)=>pg.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};},sel);

  // App: neues Spiel
  const {pg,cdp}=await seite(true);
  pruef(await pg.evaluate(()=>document.documentElement.getAttribute('data-app'))==='android','App: Kennzeichen data-app am Dokument');
  // Einstieg: Zurück geht einen Schritt zurück
  await pg.evaluate(()=>einstieg(1));const s1=await pg.evaluate(()=>document.querySelector('.ein-kopf [aria-current]')?.textContent||document.querySelector('.ein-kopf')?.textContent.slice(0,80));
  const r1=await pg.evaluate(()=>appZurueck());const s0=await pg.evaluate(()=>document.querySelector('.ein-kopf [aria-current]')?.textContent||document.querySelector('.ein-kopf')?.textContent.slice(0,80)||'Startseite');
  pruef(r1===1&&s0!==s1,'Einstieg: Zurück geht einen Schritt zurück',`${s1} → ${s0}`);
  await pg.evaluate(()=>{buildWorld(4711);S.my=6;S.mgr='Handy';setTarget();sponsOffers();S.lineup=bestXI(6,myT().form);save();TAB='buero';render();closeOv();});await pg.waitForTimeout(300);

  // Langes Drücken auf einen Knopf mit title: Hinweis, kein Klick
  const kn=await pg.evaluate(()=>{const b=[...document.querySelectorAll('header button[title]')].find(b=>b.offsetParent&&b.title.trim()&&b.title.trim()!==b.textContent.trim());if(!b)return null;b.setAttribute('data-test-lang','1');return{title:b.title,cls:b.className};});
  pruef(!!kn,'Kopf hat einen Knopf mit Hinweis (title)',kn&&kn.cls);
  if(kn){const p=await mitte(pg,'[data-test-lang]');await halten(cdp,p.x,p.y,800);await pg.waitForTimeout(150);
    const z=await pg.evaluate(()=>{const t=document.getElementById('tip-lang');return{sicht:!!t&&!t.hidden,text:t&&t.textContent,ov:!!document.querySelector('#ov .ovb')};});
    pruef(z.sicht&&z.text===kn.title,'Langes Drücken zeigt den Hinweis',z.text);
    pruef(!z.ov,'Langes Drücken löst den Knopf nicht aus (kein Fenster offen)');
    const r=await pg.evaluate(()=>appZurueck());pruef(r===1&&await pg.evaluate(()=>document.getElementById('tip-lang').hidden),'Zurück schließt zuerst den Hinweis');
    // Wie auf dem Gerät: langes Drücken ohne Klick danach, später kurz tippen. Das Tippen muss auslösen (eine alte Sperre schluckte es, Gerätetest 24.12.)
    const nachLang=await pg.evaluate(async()=>{const b=document.querySelector('[data-test-lang]'),r=b.getBoundingClientRect(),o={bubbles:true,cancelable:true,composed:true,pointerType:'touch',isPrimary:true,pointerId:7,clientX:r.left+5,clientY:r.top+5};
      const w=ms=>new Promise(x=>setTimeout(x,ms));b.dispatchEvent(new PointerEvent('pointerdown',o));await w(650);b.dispatchEvent(new PointerEvent('pointerup',o));await w(900);
      b.dispatchEvent(new PointerEvent('pointerdown',o));b.dispatchEvent(new PointerEvent('pointerup',o));b.click();await w(250);const auf=!!document.querySelector('#ov .ovb')||TAB!=='buero';closeOv();TAB='buero';render();return auf;});
    pruef(nachLang,'Nach einem langen Drücken ohne Klick löst das nächste Tippen aus');
    await pg.evaluate(()=>{const b=[...document.querySelectorAll('header button[title]')].find(b=>b.offsetParent&&b.title.trim()&&b.title.trim()!==b.textContent.trim());if(b)b.setAttribute('data-test-lang','1');});
    // Kurzes Tippen löst aus
    await pg.tap('[data-test-lang]');await pg.waitForTimeout(250);const auf=await pg.evaluate(()=>!!document.querySelector('#ov .ovb')||TAB!=='buero');
    pruef(auf,'Kurzes Tippen löst den Knopf aus');
    const r2=await pg.evaluate(()=>appZurueck());pruef(r2===1&&await pg.evaluate(()=>!document.querySelector('#ov .ovb')),'Zurück schließt ein Fenster mit ✕');
    await pg.evaluate(()=>{closeOv();TAB='buero';render();});}
  // Entscheidungsfenster ohne ✕ bleibt offen
  await pg.evaluate(()=>{ovEl.innerHTML='<div class="ovb"><h2>Entscheidung</h2><button>Ja</button><button>Nein</button></div>';});
  const r3=await pg.evaluate(()=>appZurueck()),noch=await pg.evaluate(()=>!!document.querySelector('#ov .ovb')),hinweis=await pg.evaluate(()=>(document.getElementById('toast')||{}).textContent||'');
  pruef(r3===1&&noch&&/entscheiden/.test(hinweis),'Fenster ohne ✕ bleibt offen, mit Hinweis',hinweis);
  await pg.evaluate(()=>closeOv());
  // Aus einer Ansicht ins Büro, im Büro 0
  await pg.evaluate(()=>tab('kader'));const r4=await pg.evaluate(()=>appZurueck()),t4=await pg.evaluate(()=>TAB);
  pruef(r4===1&&t4==='buero','Zurück aus dem Kader ins Büro',t4);
  pruef(await pg.evaluate(()=>appZurueck())===0,'Im Büro meldet Zurück 0 (App geht in den Hintergrund)');
  // Kontextmenü und Textauswahl in der App
  const km=await pg.evaluate(()=>{const e=new MouseEvent('contextmenu',{bubbles:true,cancelable:true});document.querySelector('main').dispatchEvent(e);return e.defaultPrevented;});
  pruef(km,'App: kein Kontextmenü des Systems');
  const us=await pg.evaluate(()=>{const i=document.createElement('input');document.body.appendChild(i);const r=[getComputedStyle(document.body).userSelect,getComputedStyle(i).userSelect];i.remove();return r;});
  pruef(us[0]==='none'&&us[1]!=='none','App: keine Textauswahl, aber in Feldern',us.join(' / '));
  // Live-Spiel hält den Bildschirm wach
  const w=await pg.evaluate(()=>{const alt=window.liveSteuer;window.liveSteuer=()=>{};LIVE={lauf:false,ende:false};try{liveStart();}catch(e){}try{liveStop();}catch(e){}clearInterval(LIVE&&LIVE.timer);LIVE=null;window.liveSteuer=alt;return window.__wach.join(',');});
  pruef(w==='true,false','Live-Spiel: Bildschirm wach beim Start, frei beim Anhalten',w);

  // Hintergrund: appSichtbar meldet je einmal hidden und visible, danach gilt wieder der echte Zustand
  const sv=await pg.evaluate(()=>{const r=[];document.addEventListener('visibilitychange',()=>r.push(document.visibilityState));appSichtbar(false);appSichtbar(false);const mitte=document.hidden;appSichtbar(true);appSichtbar(true);return{r:r.join(','),mitte,ende:document.visibilityState};});
  pruef(sv.r==='hidden,visible'&&sv.mitte===true&&sv.ende==='visible','App: Wechsel in den Hintergrund kommt als visibilitychange an (je einmal)',sv.r);
  // Browser ohne App: Kontextmenü bleibt, kein Kennzeichen
  const B=await seite(false);
  const kb=await B.pg.evaluate(()=>{const e=new MouseEvent('contextmenu',{bubbles:true,cancelable:true});document.body.dispatchEvent(e);return{p:e.defaultPrevented,a:document.documentElement.hasAttribute('data-app')};});
  pruef(!kb.p&&!kb.a,'Browser: Kontextmenü bleibt, kein App-Kennzeichen');
  pruef(!fehler.length,'keine Fehler in der Seite',fehler.slice(0,3).join(' | '));
  console.log(log.join('\n'));console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));await b.close();process.exit(probleme.length?1:0);})().catch(e=>{console.error(e);process.exit(1);});
