// Gerätetest der Android-App (K46, 24.12.2026, Claude): echte App im Android-Emulator (API 35, GitHub Actions), gesteuert über adb und die WebView-Fehlersuche
// (Playwright _android, nur Testfassung). Echte Eingaben mit adb: langes Drücken (input swipe an einer Stelle), Tippen, Zurück-Taste, Drehen.
// Prüft: Spiel lädt aus der APK, Ränder frei (Statusleiste, Navigationsleiste), langes Drücken zeigt den Hinweis ohne Klick und ohne Textauswahl, Tippen löst aus,
// Zurück schließt Fenster, geht ins Büro und schickt die App aus dem Büro in den Hintergrund, dabei wird gespeichert; Drehen lädt die Seite nicht neu.
// Bildschirmfotos und Ergebnis im Ordner des ersten Arguments (Artefakt des Laufs). Aufruf nur im Workflow (braucht Emulator und playwright-core).
const {_android:android}=require('playwright-core'),fs=require('fs'),path=require('path');
const aus=process.argv[2]||'geraet',probleme=[],log=[],PKG='de.flutlicht.manager';fs.mkdirSync(aus,{recursive:true});
const pruef=(ok,text,wert)=>{const z=`${ok?'✓':'✗'} ${text}${wert!=null&&wert!==''?': '+wert:''}`;log.push(z);console.log(z);if(!ok)probleme.push(text);};
const warte=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const [dev]=await android.devices({omitDriverInstall:true});if(!dev)throw new Error('kein Gerät');
  const sh=async c=>(await dev.shell(c)).toString();const foto=async n=>{try{await dev.screenshot({path:path.join(aus,n+'.png')});}catch(e){log.push('Foto '+n+' fehlt: '+e.message);}};
  log.push('Gerät: '+(await sh('getprop ro.build.version.release')).trim()+' (API '+(await sh('getprop ro.build.version.sdk')).trim()+'), '+(await sh('wm size')).trim()+', Dichte '+(await sh('wm density')).trim());
  // Fehlerdialoge des Emulators („… reagiert nicht“, oft vom Startbildschirm nach dem Hochfahren) fangen sonst die Eingaben ab: „Warten“ drücken
  const fokus=async()=>(await sh('dumpsys window')).split('\n').filter(z=>/mCurrentFocus/.test(z)).join(' ').trim();
  const dialogWeg=async()=>{for(let i=0;i<6;i++){const f=await fokus();if(!/Not Responding|isn't responding|keeps stopping|Application Error/i.test(f))return f;log.push('Dialog weg: '+f.slice(0,100));
      const ui=await sh('uiautomator dump /sdcard/ui.xml >/dev/null 2>&1; cat /sdcard/ui.xml');const b=ui.match(/text="(Wait|Warten|Close app|OK)"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
      if(b)await sh(`input tap ${(+b[2]+ +b[4])>>1} ${(+b[3]+ +b[5])>>1}`);else await sh('input keyevent KEYCODE_ENTER');await warte(1500);}return fokus();};
  const vorne=async was=>{await dialogWeg();let f=await fokus();if(!f.includes(PKG)){await sh(`am start -W -n ${PKG}/.MainActivity`);await warte(1200);f=await dialogWeg();}if(!f.includes(PKG))log.push(`(${was}: App nicht vorne: ${f.slice(0,100)})`);return f.includes(PKG);};
  await warte(20000);await dialogWeg();await sh(`am start -W -n ${PKG}/.MainActivity`);
  const wv=await dev.webView({pkg:PKG},{timeout:120000}),pg=await wv.page(),fehler=[],fehlt=[];
  pg.on('pageerror',e=>fehler.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!/^Failed to load resource/.test(m.text()))fehler.push(m.text());});
  pg.on('requestfailed',r=>fehlt.push(r.url().replace(/^https:\/\/appassets\.androidplatform\.net\/assets\/www\//,'')+' ('+(r.failure()&&r.failure().errorText)+')'));
  await pg.waitForFunction(()=>typeof buildWorld==='function'&&!!document.querySelector('button'),null,{timeout:90000});await warte(1500);
  const info=await pg.evaluate(()=>({art:typeof appArt==='function'&&appArt(),app:document.documentElement.getAttribute('data-app'),ua:navigator.userAgent.match(/Chrome\/[\d.]+/)?.[0],w:innerWidth,h:innerHeight,dpr:devicePixelRatio,bild:[...document.images].filter(i=>i.complete&&i.naturalWidth>0).length}));
  pruef(info.art==='android'&&info.app==='android','Spiel lädt aus der APK und erkennt die App',`${info.ua}, ${info.w}×${info.h} CSS-Pixel, Faktor ${info.dpr}`);
  await foto('1-start');
  // Intro-Video beim Start (im Browsertest aus, weil dort navigator.webdriver gilt): Zurück-Taste überspringt es, sobald Überspringen erlaubt ist
  const introDa=()=>pg.evaluate(()=>{const i=document.getElementById('intro');return !!(i&&!i.hidden&&i.innerHTML);});
  if(await introDa()){const ab=await pg.evaluate(()=>typeof RIN==='function'?RIN().ueberspringenAb||0:3000);await warte(ab+800);await vorne('Intro');await sh('input keyevent 4');await warte(1200);
    const noch=await introDa();pruef(!noch,'Zurück-Taste überspringt das Intro');if(noch)await pg.evaluate(()=>{const i=document.getElementById('intro');i.hidden=true;i.innerHTML='';});}
  else log.push('Intro beim Start schon vorbei');
  // Lage der WebView auf dem Bildschirm: Ränder frei
  const top=await sh('dumpsys activity top'),m=top.match(/android\.webkit\.WebView\{[^}]*?\s(-?\d+),(-?\d+)-(-?\d+),(-?\d+)/),gr=(await sh('wm size')).match(/(\d+)x(\d+)/);
  const L=m?{x1:+m[1],y1:+m[2],x2:+m[3],y2:+m[4]}:null,BW=+gr[1],BH=+gr[2];
  pruef(!!L&&L.y1>0&&L.y2<BH,'Ränder frei: Spiel beginnt unter der Statusleiste und endet über der Navigationsleiste',L?`WebView ${L.x1},${L.y1} bis ${L.x2},${L.y2} von ${BW}×${BH}`:'nicht gefunden');
  const ox=L?L.x1:0,oy=L?L.y1:0,punkt=async sel=>pg.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};},sel).then(p=>({x:Math.round(ox+p.x*info.dpr),y:Math.round(oy+p.y*info.dpr)}));
  // Neues Spiel
  await pg.evaluate(()=>{buildWorld(4711);S.my=6;S.mgr='Gerät';setTarget();sponsOffers();S.lineup=bestXI(6,myT().form);save();TAB='buero';render();closeOv();window.scrollTo(0,0);});await warte(1200);
  await foto('2-buero');
  // Langes Drücken auf einen Knopf mit Hinweis
  const kn=await pg.evaluate(()=>{const b=[...document.querySelectorAll('header button[title]')].find(b=>b.offsetParent&&b.title.trim()&&b.title.trim()!==b.textContent.trim());if(!b)return null;b.setAttribute('data-test-lang','1');return b.title;});
  if(kn){const p=await punkt('[data-test-lang]');const drauf=await pg.evaluate(()=>{const b=document.querySelector('[data-test-lang]'),r=b.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return b.contains(e)?'Knopf':(e?e.tagName+'#'+e.id+'.'+e.className:'nichts');});
    pruef(drauf==='Knopf','Unter dem Finger liegt der Knopf (nichts darüber)',drauf);log.push(`Knopf „${kn}“ bei ${p.x},${p.y}`);pruef(await vorne('langes Drücken'),'App ist vorne (kein Dialog davor)');
    await pg.evaluate(()=>{window.__ev=[];const t0=performance.now();const oH=window.langHinweis,oZ=window.langZeigen;window.langHinweis=z=>{const r=oH(z);window.__ev.push('hinweis('+(z?z.tagName+'.'+String(z.className&&z.className.baseVal!==undefined?z.className.baseVal:z.className).slice(0,20):'-')+')='+(r?'ja':'nein'));return r;};
      window.langZeigen=h=>{window.__ev.push('zeigen');try{return oZ(h);}catch(e){window.__ev.push('fehler zeigen:'+e.message);}};window.addEventListener('error',e=>window.__ev.push('fehler:'+e.message));
      ['pointerdown','pointermove','pointerup','pointercancel','touchstart','touchend','touchcancel','contextmenu','click','selectstart','dragstart'].forEach(k=>document.addEventListener(k,e=>{if(window.__ev.length<40&&!(k==='pointermove'&&window.__ev.some(x=>x.startsWith('pointermove'))))window.__ev.push(k+(e.pointerType?'/'+e.pointerType:'')+(k==='pointerdown'?'('+e.target.tagName+')':'')+'@'+Math.round(performance.now()-t0));},true));});await sh(`input swipe ${p.x} ${p.y} ${p.x} ${p.y} 1200`);await warte(700);
    const z=await pg.evaluate(()=>{const t=document.getElementById('tip-lang');return{sicht:!!t&&!t.hidden,text:t&&t.textContent,ov:!!document.querySelector('#ov .ovb'),tab:TAB,sel:String(getSelection())};});
    await foto('3-lang-gedrueckt');log.push('Ereignisse beim langen Drücken: '+(await pg.evaluate(()=>window.__ev.join(' ')+' | tip-lang: '+(document.getElementById('tip-lang')?'da':'fehlt'))));
    pruef(z.sicht&&z.text===kn,'Langes Drücken (echter Finger) zeigt den Hinweis',z.text);
    pruef(!z.ov&&z.tab==='buero','Langes Drücken löst den Knopf nicht aus');
    pruef(!z.sel,'Langes Drücken markiert keinen Text',z.sel);
    await sh('input keyevent 4');await warte(700);pruef(await pg.evaluate(()=>{const t=document.getElementById('tip-lang');return !t||t.hidden;}),'Zurück-Taste schließt den Hinweis');
    await sh(`input tap ${p.x} ${p.y}`);await warte(1200);const auf=await pg.evaluate(()=>!!document.querySelector('#ov .ovb')||TAB!=='buero');
    pruef(auf,'Tippen löst den Knopf aus');await foto('4-getippt');
    await sh('input keyevent 4');await warte(900);const zu=await pg.evaluate(()=>!document.querySelector('#ov .ovb')&&TAB==='buero');
    pruef(zu,'Zurück-Taste schließt das Fenster');}else pruef(false,'Kein Knopf mit Hinweis im Kopf gefunden');
  // Zurück aus einer Ansicht
  await pg.evaluate(()=>{closeOv();tab('kader');});await warte(800);await foto('5-kader');await vorne('Kader');await sh('input keyevent 4');await warte(900);
  pruef(await pg.evaluate(()=>TAB)==='buero','Zurück-Taste aus dem Kader ins Büro');
  // Im Büro: App in den Hintergrund, dabei speichern
  await pg.evaluate(()=>{S.mgr='Hintergrund';window.__sicht=[];document.addEventListener('visibilitychange',()=>window.__sicht.push(document.visibilityState));window.__tick=0;window.__ti=setInterval(()=>window.__tick++,100);});
  await vorne('Büro');const t1=await pg.evaluate(()=>window.__tick);await sh('input keyevent 4');await warte(3000);const t2=await pg.evaluate(()=>window.__tick);log.push('Im Hintergrund: visibilityState='+(await pg.evaluate(()=>document.visibilityState))+', Ereignisse '+(await pg.evaluate(()=>window.__sicht.join(','))));
  const f2=await fokus();pruef(!f2.includes(PKG)&&!/Not Responding/.test(f2),'Zurück-Taste im Büro schickt die App in den Hintergrund',f2.slice(0,120));
  await sh(`am start -W -n ${PKG}/.MainActivity`);await warte(2000);
  const zur=await pg.evaluate(()=>{clearInterval(window.__ti);return{mgr:S&&S.mgr,sicht:window.__sicht.join(',')};});
  pruef(zur.mgr==='Hintergrund','Zurück in der App: Spiel läuft weiter, ohne Neuladen');
  pruef(/hidden/.test(zur.sicht)&&/visible$/.test(zur.sicht),'Seite erfährt den Wechsel in den Hintergrund und zurück (dabei speichert das Spiel, der Ton geht aus)',zur.sicht);
  pruef(t2-t1<=5,'Im Hintergrund stehen die Zeitgeber (Live-Spiel hält an)',`${t2-t1} Takte in 3 s`);
  // Drehen: kein Neuladen
  await sh('settings put system accelerometer_rotation 0');await sh('settings put system user_rotation 1');await warte(2500);
  const quer=await pg.evaluate(()=>({mgr:S&&S.mgr,w:innerWidth,h:innerHeight,breit:document.documentElement.scrollWidth}));await foto('6-quer');
  pruef(quer.mgr==='Hintergrund'&&quer.w>quer.h,'Quer gedreht: Seite bleibt, ohne Neuladen',`${quer.w}×${quer.h}`);
  pruef(quer.breit<=quer.w+1,'Quer: kein seitliches Scrollen',`${quer.breit} bei ${quer.w}`);
  await sh('settings put system user_rotation 0');await warte(1500);
  pruef(!fehler.length,'keine Fehler in der Seite',fehler.slice(0,3).join(' | '));
  log.push('Nicht geladen ('+fehlt.length+'): '+[...new Set(fehlt)].slice(0,15).join(', '));
  fs.writeFileSync(path.join(aus,'ergebnis.txt'),log.join('\n')+'\n\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine')+'\n');
  console.log('\n'+log.filter(z=>!/^[✓✗]/.test(z)).join('\n'));console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));await dev.close();process.exit(probleme.length?1:0);})()
  .catch(e=>{console.error(e);console.log(log.join('\n'));fs.writeFileSync(path.join(aus,'ergebnis.txt'),log.join('\n')+'\n\nABBRUCH: '+(e&&e.stack||e)+'\n');process.exit(1);});
