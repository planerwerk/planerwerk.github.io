// Android-App (android/, 24.12.2026): Das Spiel mit der Brücke window.flutlichtApp wie in MainActivity.java (lesen, schreiben, ort, art, datei),
// nachgebaut im Browser auf Handygröße. Prüft: Speichern geht in die Brücke statt in localStorage, nach dem Neuladen ist der Spielstand wieder da,
// „Exportieren“ ruft datei() und meldet den Ort, Texte sagen „auf diesem Gerät“. Die echte WebView prüft das nicht, nur die Seite.
// Aufruf: NODE_PATH=$(npm root -g) node tests/ui-app-bruecke.js
const {chromium}=require('playwright'),path=require('path');
const FILE='file://'+path.resolve(__dirname,'..','index.html'),probleme=[],log=[];
const pruef=(ok,text,wert)=>{log.push(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text);};
// Nachbau der Brücke, Speicher in sessionStorage (überlebt das Neuladen der Seite wie die Dateien der App)
const BRUECKE=()=>{const k=n=>'app:'+n;window.flutlichtApp={lesen:n=>sessionStorage.getItem(k(n)),schreiben:(n,v)=>{try{sessionStorage.setItem(k(n),String(v));return true;}catch(e){return false;}},
  ort:()=>'/data/user/0/de.flutlicht.manager/files/spielstaende',art:()=>'android',datei:(name,inhalt)=>{sessionStorage.setItem('export:'+name,String(inhalt.length));return'Downloads/Flutlicht Manager/'+name;}};};
(async()=>{const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:1,isMobile:true,hasTouch:true}),pg=await ctx.newPage();
  const fehler=[];pg.on('pageerror',e=>fehler.push(e.message));
  await ctx.addInitScript(BRUECKE);await pg.goto(FILE);await pg.evaluate(()=>{localStorage.clear();sessionStorage.clear();});await pg.reload();
  // Neues Spiel über die Hilfen des Spiels (wie tests/ui-start.js, ohne den Einstieg zu klicken)
  await pg.waitForFunction(()=>typeof buildWorld==='function');
  await pg.evaluate(()=>{buildWorld(4711);S.my=6;S.mgr='App-Test';setTarget();sponsOffers();S.lineup=bestXI(6,myT().form);save();render();});
  const nach=await pg.evaluate(()=>({app:Object.keys(sessionStorage).filter(x=>x.startsWith('app:')),ls:Object.keys(localStorage).filter(x=>localStorage.getItem(x).length>100000),ort:speicherOrt(),art:appArt()}));
  pruef(nach.app.length>0&&!nach.ls.length,'Speichern geht in die Brücke, nicht in localStorage',nach.app.join(', '));
  pruef(nach.ort==='auf diesem Gerät'&&nach.art==='android','Texte: „auf diesem Gerät“, Art android',nach.ort);
  const vorher=await pg.evaluate(()=>({seed:S.seed,mgr:S.mgr,my:S.my}));await pg.reload();await pg.waitForFunction(()=>typeof buildWorld==='function');await pg.waitForTimeout(500);
  const weiter=await pg.$('button:has-text("Weiterspielen")');pruef(!!weiter,'Startbildschirm bietet „Weiterspielen“ an');if(weiter){await weiter.click();await pg.waitForTimeout(500);}
  const geladen=await pg.evaluate(()=>S?{seed:S.seed,mgr:S.mgr,my:S.my}:null);
  pruef(!!geladen&&geladen.seed===vorher.seed&&geladen.mgr===vorher.mgr&&geladen.my===vorher.my,'Nach dem Neuladen lädt „Weiterspielen“ den Spielstand aus der Brücke',JSON.stringify(geladen));
  await pg.evaluate(()=>{if(typeof closeOv==='function')closeOv();if(S)saveDatei();});const exp=await pg.evaluate(()=>({k:Object.keys(sessionStorage).filter(x=>x.startsWith('export:')),t:(document.getElementById('toast')||{}).innerText||''}));
  pruef(exp.k.length===1&&/Spielstand gesichert: Downloads\/Flutlicht Manager\//.test(exp.t),'Exportieren ruft datei() und nennt den Ort',exp.t);
  pruef(!fehler.length,'keine Fehler in der Seite',fehler.slice(0,3).join(' | '));
  console.log(log.join('\n'));console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));await b.close();process.exit(probleme.length?1:0);})().catch(e=>{console.error(e);process.exit(1);});
