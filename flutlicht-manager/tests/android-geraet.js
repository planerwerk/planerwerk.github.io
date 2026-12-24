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
  await sh(`am start -W -n ${PKG}/.MainActivity`);
  const wv=await dev.webView({pkg:PKG},{timeout:120000}),pg=await wv.page(),fehler=[];
  pg.on('pageerror',e=>fehler.push(e.message));pg.on('console',m=>{if(m.type()==='error')fehler.push(m.text());});
  await pg.waitForFunction(()=>typeof buildWorld==='function'&&!!document.querySelector('button'),null,{timeout:90000});await warte(1500);
  const info=await pg.evaluate(()=>({art:typeof appArt==='function'&&appArt(),app:document.documentElement.getAttribute('data-app'),ua:navigator.userAgent.match(/Chrome\/[\d.]+/)?.[0],w:innerWidth,h:innerHeight,dpr:devicePixelRatio,bild:[...document.images].filter(i=>i.complete&&i.naturalWidth>0).length}));
  pruef(info.art==='android'&&info.app==='android','Spiel lädt aus der APK und erkennt die App',`${info.ua}, ${info.w}×${info.h} CSS-Pixel, Faktor ${info.dpr}`);
  await foto('1-start');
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
  if(kn){const p=await punkt('[data-test-lang]');await sh(`input swipe ${p.x} ${p.y} ${p.x} ${p.y} 1200`);await warte(700);
    const z=await pg.evaluate(()=>{const t=document.getElementById('tip-lang');return{sicht:!!t&&!t.hidden,text:t&&t.textContent,ov:!!document.querySelector('#ov .ovb'),tab:TAB,sel:String(getSelection())};});
    await foto('3-lang-gedrueckt');
    pruef(z.sicht&&z.text===kn,'Langes Drücken (echter Finger) zeigt den Hinweis',z.text);
    pruef(!z.ov&&z.tab==='buero','Langes Drücken löst den Knopf nicht aus');
    pruef(!z.sel,'Langes Drücken markiert keinen Text',z.sel);
    await sh('input keyevent 4');await warte(700);pruef(await pg.evaluate(()=>{const t=document.getElementById('tip-lang');return !t||t.hidden;}),'Zurück-Taste schließt den Hinweis');
    await sh(`input tap ${p.x} ${p.y}`);await warte(1200);const auf=await pg.evaluate(()=>!!document.querySelector('#ov .ovb')||TAB!=='buero');
    pruef(auf,'Tippen löst den Knopf aus');await foto('4-getippt');
    await sh('input keyevent 4');await warte(900);const zu=await pg.evaluate(()=>!document.querySelector('#ov .ovb')&&TAB==='buero');
    pruef(zu,'Zurück-Taste schließt das Fenster');}else pruef(false,'Kein Knopf mit Hinweis im Kopf gefunden');
  // Zurück aus einer Ansicht
  await pg.evaluate(()=>{closeOv();tab('kader');});await warte(800);await foto('5-kader');await sh('input keyevent 4');await warte(900);
  pruef(await pg.evaluate(()=>TAB)==='buero','Zurück-Taste aus dem Kader ins Büro');
  // Im Büro: App in den Hintergrund, dabei speichern
  await pg.evaluate(()=>{S.mgr='Hintergrund';});await sh('input keyevent 4');await warte(2000);
  const fokus=(await sh('dumpsys window')).split('\n').filter(z=>/mCurrentFocus/.test(z)).join(' ').trim();
  pruef(!fokus.includes(PKG),'Zurück-Taste im Büro schickt die App in den Hintergrund',fokus.slice(0,120));
  await sh(`am start -W -n ${PKG}/.MainActivity`);await warte(2000);
  const zur=await pg.evaluate(()=>({mgr:S&&S.mgr,gespeichert:String(window.flutlichtApp.lesen(REGELN.spielstand.schluessel)||'').includes('"mgr":"Hintergrund"')}));
  pruef(zur.mgr==='Hintergrund','Zurück in der App: Spiel läuft weiter, ohne Neuladen');
  pruef(zur.gespeichert,'Beim Wechsel in den Hintergrund wurde gespeichert');
  // Drehen: kein Neuladen
  await sh('settings put system accelerometer_rotation 0');await sh('settings put system user_rotation 1');await warte(2500);
  const quer=await pg.evaluate(()=>({mgr:S&&S.mgr,w:innerWidth,h:innerHeight,breit:document.documentElement.scrollWidth}));await foto('6-quer');
  pruef(quer.mgr==='Hintergrund'&&quer.w>quer.h,'Quer gedreht: Seite bleibt, ohne Neuladen',`${quer.w}×${quer.h}`);
  pruef(quer.breit<=quer.w+1,'Quer: kein seitliches Scrollen',`${quer.breit} bei ${quer.w}`);
  await sh('settings put system user_rotation 0');await warte(1500);
  pruef(!fehler.length,'keine Fehler in der Seite',fehler.slice(0,3).join(' | '));
  fs.writeFileSync(path.join(aus,'ergebnis.txt'),log.join('\n')+'\n\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine')+'\n');
  console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));await dev.close();process.exit(probleme.length?1:0);})()
  .catch(e=>{console.error(e);fs.writeFileSync(path.join(aus,'ergebnis.txt'),log.join('\n')+'\n\nABBRUCH: '+(e&&e.stack||e)+'\n');process.exit(1);});
