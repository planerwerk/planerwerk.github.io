// Bedienung mit dem Finger und in der Android-App (K46, 24.12.2026, Claude). Das Spiel hat keinen Rechtsklick; was die Maus beim Überfahren zeigt
// (title, data-tip), sieht man mit dem Finger nie. Darum: langes Drücken (0,5 s, Finger bleibt liegen) zeigt diesen Hinweis, der Knopf löst danach nicht aus.
// Dazu appZurueck() für die Zurück-Taste von Android (android/…/MainActivity.java): erst wie Escape (Szene, Auswahlliste, Fenster), sonst eine Ebene zurück,
// sonst ins Büro. 0 heißt: nichts mehr zu tun, die App geht in den Hintergrund. Und appWach(): Bildschirm bleibt an, solange ein Live-Spiel läuft.
const HANDY={lang:500,weg:10,sperre:700};
// Farbe hinter Status- und Navigationsleiste (Android): Hintergrund der Seite, nach jedem Wechsel der Darstellung (themaAnwenden)
const appFarbe=()=>{const A=typeof APP_SPEICHER==='function'&&APP_SPEICHER();if(!A||typeof A.farbe!=='function'||typeof getComputedStyle!=='function')return;
  try{const leer=c=>!c||c==='transparent'||/rgba\(.*,\s*0\)$/.test(c);let c=getComputedStyle(document.body).backgroundColor;if(leer(c))c=getComputedStyle(document.documentElement).backgroundColor;if(!leer(c))A.farbe(c);}catch(e){}};
const appWach=an=>{const A=typeof APP_SPEICHER==='function'&&APP_SPEICHER();if(A&&typeof A.wach==='function'){try{A.wach(!!an);}catch(e){}}};
// Hintergrund (Android): Die WebView meldet der Seite den Wechsel in den Hintergrund nicht (Gerätetest 24.12., API 35). MainActivity ruft appSichtbar(false)
// und appSichtbar(true); dann gilt document.hidden wie im Browser, und die vorhandenen Stellen laufen (Ton aus in klang.js, Speichern in hilfen.js).
let SICHT_GESETZT=false;
function appSichtbar(an){if(typeof document==='undefined'||typeof Event!=='function')return;
  if(!an){if(document.visibilityState==='hidden')return;const d={configurable:true};Object.defineProperty(document,'visibilityState',{...d,get:()=>'hidden'});Object.defineProperty(document,'hidden',{...d,get:()=>true});SICHT_GESETZT=true;}
  else{if(!SICHT_GESETZT)return;delete document.visibilityState;delete document.hidden;SICHT_GESETZT=false;if(document.visibilityState!=='visible')return;}
  document.dispatchEvent(new Event('visibilitychange'));}
// Hinweistext eines Elements: das nächste mit title oder data-tip (ⓘ), sonst nichts. Leere und reine Wiederholungen der Beschriftung zählen nicht.
function langHinweis(el){let e=el;for(let i=0;e&&i<8;i++,e=e.parentElement){if(!e.getAttribute)continue;const t=(e.getAttribute('data-tip')||e.getAttribute('title')||'').trim();
    if(t&&t!==(e.textContent||'').trim())return{el:e,text:t};}return null;}
function langZeigen(h){if(typeof document==='undefined')return;let t=document.getElementById('tip-lang');
  if(!t){t=document.createElement('div');t.id='tip-lang';t.setAttribute('role','tooltip');document.body.appendChild(t);}
  t.textContent=h.text;t.hidden=false;const r=h.el.getBoundingClientRect(),W=window.innerWidth,H=window.innerHeight,tw=t.offsetWidth,th=t.offsetHeight;
  let y=r.top-th-10;if(y<8)y=Math.min(H-th-8,r.bottom+10); /* über dem Finger, sonst darunter */
  t.style.left=Math.round(Math.min(Math.max(8,r.left+r.width/2-tw/2),W-tw-8))+'px';t.style.top=Math.round(y)+'px';}
const langWeg=()=>{const t=typeof document!=='undefined'&&document.getElementById('tip-lang');if(t&&!t.hidden){t.hidden=true;return true;}return false;};
(function(){if(typeof document==='undefined'||!document.addEventListener||typeof window==='undefined')return;
  let timer=null,x0=0,y0=0,bisKlick=0,ziel0=null,tDown=0,gezeigt=false; /* gezeigt: in diesem Drücken kam der Hinweis */
  const ab=()=>{if(timer){clearTimeout(timer);timer=null;}};
  const zeigeFuer=z=>{const h=z&&langHinweis(z);if(!h)return false;langZeigen(h);gezeigt=true;bisKlick=Date.now()+HANDY.sperre;if(navigator.vibrate){try{navigator.vibrate(15);}catch(x){}}return true;};
  // Jedes neue Drücken beginnt ohne Sperre: Android schickt nach langem Drücken keinen Klick, eine alte Sperre schluckte sonst das nächste Tippen (Gerätetest 24.12.)
  document.addEventListener('pointerdown',e=>{langWeg();ab();bisKlick=0;gezeigt=false;if(e.pointerType!=='touch'||!e.isPrimary)return;x0=e.clientX;y0=e.clientY;ziel0=e.target;tDown=Date.now();
    timer=setTimeout(()=>{timer=null;zeigeFuer(ziel0);},HANDY.lang);},true);
  document.addEventListener('pointermove',e=>{if(timer&&Math.hypot(e.clientX-x0,e.clientY-y0)>HANDY.weg)ab();},true);
  document.addEventListener('pointerup',e=>{ab();if(gezeigt)bisKlick=Date.now()+HANDY.sperre;gezeigt=false;},true); /* Sperre ab dem Loslassen, nur nach einem Hinweis */
  document.addEventListener('pointercancel',ab,true);document.addEventListener('scroll',ab,true);
  // Nach dem Hinweis kein Klick und kein eigenes Menü des Systems
  document.addEventListener('click',e=>{if(bisKlick&&Date.now()<bisKlick){e.preventDefault();e.stopPropagation();}bisKlick=0;},true);
  // Android meldet langes Drücken teils selbst als contextmenu (und bricht dann die Zeiger-Ereignisse ab): dann gleich den Hinweis zeigen
  document.addEventListener('contextmenu',e=>{const finger=e.pointerType==='touch'||(!!ziel0&&Date.now()-tDown<2000);
    if(finger&&!gezeigt&&!(bisKlick&&Date.now()<bisKlick)){ab();zeigeFuer(ziel0||e.target);}ziel0=finger?null:ziel0;
    if((bisKlick&&Date.now()<bisKlick)||finger||document.documentElement.hasAttribute('data-app'))e.preventDefault();},true);
  // In der Android-App: Kennzeichen fürs CSS (keine Textauswahl außer in Feldern, kein grauer Schimmer beim Tippen)
  try{const A=typeof APP_SPEICHER==='function'&&APP_SPEICHER();if(A&&typeof appArt==='function'&&appArt()==='android')document.documentElement.setAttribute('data-app','android');}catch(e){}})();
// Zurück-Taste (Android): 1 = erledigt, 0 = nichts mehr zu tun. Reihenfolge: Hinweis, dann alles, was Escape schließt, dann ein offenes Fenster ohne ✕
// (Entscheidung nötig: bleibt offen, kurzer Hinweis), dann ein „◀ Zurück“ der Ansicht, dann ins Büro.
function appZurueck(){if(typeof document==='undefined')return 0;if(langWeg())return 1;
  const ov=document.getElementById('ov'),vorher=(ov&&ov.innerHTML.length)+'|'+document.querySelectorAll('.wahl-liste:not([hidden])').length+'|'+(typeof szeneOffen==='function'&&szeneOffen());
  const ziel=document.activeElement&&document.activeElement!==document.body?document.activeElement:document;
  const k=new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true,cancelable:true});ziel.dispatchEvent(k);
  const nachher=(ov&&ov.innerHTML.length)+'|'+document.querySelectorAll('.wahl-liste:not([hidden])').length+'|'+(typeof szeneOffen==='function'&&szeneOffen());
  if(k.defaultPrevented||vorher!==nachher)return 1;
  if(ov&&ov.innerHTML.trim()){if(typeof toast==='function')toast('Erst entscheiden, dann geht es weiter.');return 1;}
  const z=[...document.querySelectorAll('main .zurueck, .ein-kopf .zurueck')].find(b=>b.offsetParent!==null&&!b.disabled);if(z){z.click();return 1;}
  if(typeof S!=='undefined'&&S&&typeof TAB!=='undefined'&&TAB!=='buero'&&typeof tab==='function'){tab('buero');if(typeof window.scrollTo==='function')window.scrollTo(0,0);return 1;}
  return 0;}
