// Klang (K41, W5f): Pfiffe, Torjubel, Raunen und Oberflächentöne, erzeugt mit der Web Audio API im Browser, ohne Dateien und ohne Lizenzfrage.
// Einstellung je Gerät im Browser (REGELN.klang.schluessel): an oder aus, Lautstärke; nie im Spielstand. Ton entsteht erst nach der ersten Bedienung
// (Regel der Browser) und nicht bei verstecktem Tab. Jede Information steht auch auf dem Bildschirm, Klang begleitet nur.
// Ohne Zufall im Spiel: Das Rauschen für Jubel und Raunen kommt aus einem eigenen festen Generator (kein R(), kein Math.random), keine Wirkung aufs Spiel.
let KLANG_CTX=null,KLANG_EINST=null;
function klangEinst(){if(KLANG_EINST)return KLANG_EINST;const K=REGELN.klang;let e={};try{e=JSON.parse(localStorage.getItem(K.schluessel)||'{}')||{};}catch(x){e={};}
  const anteil=(v,s)=>typeof v==='number'?Math.max(0,Math.min(1,v)):s; // Stadion und Oberfläche als Anteil der Gesamtlautstärke (K41 §6, W5f4)
  KLANG_EINST={an:e.an!==undefined?!!e.an:K.an,laut:anteil(e.laut,K.laut),stadion:anteil(e.stadion,1),ober:anteil(e.ober,1),musik:anteil(e.musik,1)};return KLANG_EINST;}
const KLANG_OBERFLAECHE=['klick','brief','termin','alarm']; // die übrigen Klänge gehören zum Stadion
const klangAnteil=art=>{const e=klangEinst();return KLANG_OBERFLAECHE.includes(art)?e.ober:e.stadion;};
function klangTeilSetzen(k,v){if(k!=='stadion'&&k!=='ober'&&k!=='musik')return;const e=klangEinst();e[k]=Math.max(0,Math.min(1,(+v||0)/100));klangSpeichern();if(k==='musik'){musikPegel();musikStart();return;}klang(k==='ober'?'klick':'pfiff');atmoNachziehen();}
function klangSpeichern(){try{localStorage.setItem(REGELN.klang.schluessel,JSON.stringify(klangEinst()));}catch(x){}}
function klangSetzen(an){const e=klangEinst();e.an=!!an;klangSpeichern();if(e.an){const c=klangCtx();klang('klick');if(c&&c.state!=='running'&&typeof c.resume==='function')c.resume().then(()=>{atmoNachziehen();musikStart();}).catch(()=>{});else{atmoNachziehen();musikStart();}}else{atmoStop(true);musikStop(true);} /* erster Kontext der Sitzung läuft erst nach resume (Hinweis aus Prüfung GF) */if(typeof document!=='undefined'&&document.querySelectorAll)document.querySelectorAll('input.klang-an').forEach(x=>{x.checked=e.an;});if(typeof render==='function'&&S)render();if(typeof liveSteuer==='function'&&typeof LIVE!=='undefined'&&LIVE)liveSteuer();} /* Live-Leiste mit Ton-Knopf mitziehen (13.12.2026). Ohne Spielstand nicht neu zeichnen, sonst gehen die Eingaben im Startbildschirm verloren (Prüfung HJ12) */ // Häkchen im offenen Menü mitziehen (Prüfung FX3)
function klangUmschalten(){klangSetzen(!klangEinst().an);}
function klangLautSetzen(v){const e=klangEinst();e.laut=Math.max(0,Math.min(1,(+v||0)/100));klangSpeichern();klang('klick');atmoNachziehen();musikPegel();musikStart();} /* von 0 auf laut: Titelmusik beginnt (Prüfung II3) */
function klangCtx(){if(typeof window==='undefined')return null;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  if(!KLANG_CTX){try{KLANG_CTX=new AC();}catch(x){return null;}}if(KLANG_CTX.state==='suspended')KLANG_CTX.resume().catch(()=>{});return KLANG_CTX;}
// Ein Klang: klick, brief, pfiff (einmal), pfiff3 (Abpfiff), jubel, raunen. Pegel je Art in REGELN.klang.pegel.
function klang(art){const e=klangEinst(),P=REGELN.klang.pegel;if(!e.an||e.laut<=0||!P[art]||klangAnteil(art)<=0||typeof document==='undefined'||document.hidden)return;const c=klangCtx();if(!c||c.state!=='running')return;
  const t=c.currentTime,aus=c.createGain();aus.gain.value=e.laut*klangAnteil(art)*P[art];aus.connect(c.destination);
  const ton=(f,von,dauer,typ)=>{const o=c.createOscillator(),g=c.createGain();o.type=typ||'sine';o.frequency.setValueAtTime(f,t+von);g.gain.setValueAtTime(0.0001,t+von);
    g.gain.exponentialRampToValueAtTime(1,t+von+0.01);g.gain.exponentialRampToValueAtTime(0.0001,t+von+dauer);o.connect(g);g.connect(aus);o.start(t+von);o.stop(t+von+dauer+0.02);};
  if(art==='klick')ton(1800,0,0.04,'triangle');
  else if(art==='brief'){ton(880,0,0.12);ton(1320,0.1,0.18);}
  else if(art==='termin'){ton(660,0,0.16);ton(990,0.14,0.3);} /* Fenster geht von selbst auf: geplant (W5i7) */
  else if(art==='alarm'){ton(784,0,0.16,'triangle');ton(784,0.2,0.16,'triangle');ton(523,0.4,0.42,'triangle');} /* Aktion erforderlich (W5i7) */
  else if(art==='pfiff'||art==='pfiff3'){const n=art==='pfiff3'?3:1;
    for(let i=0;i<n;i++){const v=i*0.45,d=i===n-1?0.65:0.3,o=c.createOscillator(),m=c.createOscillator(),mg=c.createGain(),bp=c.createBiquadFilter(),g=c.createGain();
      o.type='square';o.frequency.value=2900;m.frequency.value=45;mg.gain.value=180;m.connect(mg);mg.connect(o.frequency);bp.type='bandpass';bp.frequency.value=3000;bp.Q.value=4;
      g.gain.setValueAtTime(0.0001,t+v);g.gain.exponentialRampToValueAtTime(0.35,t+v+0.02);g.gain.setValueAtTime(0.35,t+v+d-0.05);g.gain.exponentialRampToValueAtTime(0.0001,t+v+d);
      o.connect(bp);bp.connect(g);g.connect(aus);o.start(t+v);m.start(t+v);o.stop(t+v+d+0.02);m.stop(t+v+d+0.02);}}
  else if(art==='jubel'||art==='raunen'){const j=art==='jubel',d=j?2.6:1.2,len=Math.floor(c.sampleRate*d),b=c.createBuffer(1,len,c.sampleRate),x=b.getChannelData(0);let s=12345;
    for(let i=0;i<len;i++){s=(Math.imul(s,1664525)+1013904223)>>>0;x[i]=s/2147483648-1;}
    const q=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();q.buffer=b;f.type='bandpass';f.frequency.value=j?900:450;f.Q.value=0.7;
    g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(j?0.9:0.5,t+(j?0.35:0.3));g.gain.exponentialRampToValueAtTime(0.0001,t+d);q.connect(f);f.connect(g);g.connect(aus);q.start(t);q.stop(t+d);}}
// Stadionatmosphäre (K41 §3, W5f2, 26.11., vorläufig erzeugt statt CC0-Aufnahme): Rauschen aus dem festen Generator als Schleife, gefiltert zu einem Gemurmel der Menge,
// mit langsamem An- und Abschwellen. Lautstärke nach Stadiongröße, Stand und Minute (atmoStaerke in js/live.js). Läuft nur im Live-Spiel, aus bei Stumm und verstecktem Tab.
let KLANG_ATMO=null;
// Pegel ab jetzt vom aktuellen Wert aus weiterführen (nicht vom Grundwert des Knotens, Prüfung GE1)
const atmoHalten=(p,t)=>{if(typeof p.cancelAndHoldAtTime==='function')p.cancelAndHoldAtTime(t);else{const v=p.value;p.cancelScheduledValues(t);p.setValueAtTime(v,t);}};
function atmoStart(){const e=klangEinst();if(KLANG_ATMO||!e.an||e.laut<=0||e.stadion<=0||typeof document==='undefined'||document.hidden||!REGELN.klang.atmo)return;const c=klangCtx();if(!c||c.state!=='running')return;
  const d=4,len=Math.floor(c.sampleRate*d),n=Math.floor(c.sampleRate*0.25),y=new Float32Array(len+n),b=c.createBuffer(1,len,c.sampleRate),x=b.getChannelData(0);let s=777,v=0;
  for(let i=0;i<len+n;i++){s=(Math.imul(s,1664525)+1013904223)>>>0;v=0.97*v+0.03*(s/2147483648-1);y[i]=v*6;} // tieferes Rauschen, damit es nach Menge klingt und nicht nach Wasser
  for(let i=0;i<len;i++)x[i]=i<n?y[i]*(i/n)+y[len+i]*(1-i/n):y[i]; // Anfang mit dem Überhang überblenden: kein Knacken an der Schleifenstelle
  const q=c.createBufferSource(),lp=c.createBiquadFilter(),bp=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain(),w=c.createGain();
  q.buffer=b;q.loop=true;lp.type='lowpass';lp.frequency.value=1400;bp.type='peaking';bp.frequency.value=520;bp.gain.value=6;bp.Q.value=0.8;
  w.gain.value=1;lfo.frequency.value=0.13;lg.gain.value=0.18;lfo.connect(lg);lg.connect(w.gain); // An- und Abschwellen
  // g: Grundpegel (atmoPegel), j: Jubel nach einem Tor (atmoTor), parallel, damit ein Halt nach dem Tor den Jubel nicht abschneidet (Prüfung GE3)
  const j=c.createGain();g.gain.value=0.0001;j.gain.value=0.0001; // Startwert direkt am Knoten, sonst setzt der erste Pegel bei 1 an (Prüfung GE1)
  q.connect(lp);lp.connect(bp);bp.connect(w);w.connect(g);w.connect(j);g.connect(c.destination);j.connect(c.destination);q.start();lfo.start();KLANG_ATMO={c,q,g,j,lfo};}
// x: Stärke 0 bis etwa 1,5 aus atmoStaerke; der Pegel folgt weich (Zeitkonstante in REGELN.klang.atmo.weich)
function atmoPegel(x){if(!KLANG_ATMO)return;const {c,g}=KLANG_ATMO,e=klangEinst(),A=REGELN.klang.atmo,v=Math.max(0.0001,e.an?e.laut*e.stadion*A.pegel*Math.max(0,x):0),t=c.currentTime;
  atmoHalten(g.gain,t);g.gain.setTargetAtTime(v,t,A.weich);}
// Jubel nach einem Tor: schnell lauter, nach torSek Sekunden wieder weg, unabhängig vom Grundpegel
function atmoTor(){if(!KLANG_ATMO)return;const {c,j}=KLANG_ATMO,e=klangEinst(),A=REGELN.klang.atmo,v=Math.max(0.0001,e.an?e.laut*e.stadion*A.pegel*A.tor:0),t=c.currentTime;
  atmoHalten(j.gain,t);j.gain.setTargetAtTime(v,t,0.25);j.gain.setTargetAtTime(0.0001,t+A.torSek,1.2);}
// sofort: bei Stumm und verstecktem Tab gleich still, sonst klingt die Menge nach dem Abpfiff aus
function atmoStop(sofort){if(!KLANG_ATMO)return;const {c,q,g,j,lfo}=KLANG_ATMO;KLANG_ATMO=null;const t=c.currentTime,tc=sofort?0.05:0.6;
  [g,j].forEach(x=>{atmoHalten(x.gain,t);x.gain.setTargetAtTime(0.0001,t,tc);});try{q.stop(t+(sofort?0.5:3));lfo.stop(t+(sofort?0.5:3));}catch(x){}}
// Nach Ton an, neuer Lautstärke oder Rückkehr in den Tab: Atmosphäre im laufenden Live-Spiel sofort nachführen, nicht erst beim nächsten Neuzeichnen (Prüfung GE3)
const atmoNachziehen=()=>{try{if(typeof atmoNachfuehren==='function')atmoNachfuehren();}catch(x){}};
// Titelmusik (K35c W5c9, N1, 5.12.2026, popolupo, vorläufig): eine eigene kleine Hymne, erzeugt mit der Web Audio API wie die übrigen Klänge, ohne Datei und ohne Lizenzfrage.
// Leise auf dem Startbildschirm und im Einstieg als Schleife, nicht unter dem Intro-Video, nicht im versteckten Tab, aus, sobald ein Spiel läuft. Regler „Musik“ in den Klang-Einstellungen.
// Melodie in G-Dur, 8 Takte zu 4 Schlägen, 92 Schläge je Minute: [Ton als MIDI-Nummer, Schläge]. Je Takt ein Akkord für Bass und Fläche: G, e, C, D, G, e, D, G.
const MUSIK_MEL=[[67,1],[71,.5],[74,.5],[79,1.5],[78,.5],[76,1],[74,1],[71,2],[72,1],[76,.5],[79,.5],[81,1.5],[79,.5],[78,1],[76,1],[74,2],
  [67,1],[71,.5],[74,.5],[79,1.5],[81,.5],[83,1],[81,1],[79,1],[76,1],[74,1.5],[71,.5],[69,1],[66,1],[67,4]];
const MUSIK_AKK=[[43,47,50],[40,43,47],[36,40,43],[38,42,45],[43,47,50],[40,43,47],[38,42,45],[43,47,50]],MUSIK_TEMPO=92;
let KLANG_MUSIK=null;
function musikStart(){const e=klangEinst(),P=REGELN.klang.pegel;if(KLANG_MUSIK||!e.an||e.laut<=0||!(e.musik>0)||!P.musik||typeof document==='undefined'||document.hidden)return;
  if(typeof S!=='undefined'&&S)return; // nur vor dem Spiel
  const iv=document.getElementById('intro');if(iv&&!iv.hidden)return; // das Intro hat eigenen Ton
  const c=klangCtx();if(!c||c.state!=='running')return; // im Browser erst nach der ersten Bedienung (siehe frei unten)
  if(musikDateiStart())return; // Titelmusik aus ComfyUI als Folge mit Überblendung, sonst die erzeugte Hymne
  const aus=c.createGain();aus.gain.value=0.0001;aus.connect(c.destination);aus.gain.setTargetAtTime(e.laut*e.musik*P.musik,c.currentTime,0.8);
  KLANG_MUSIK={c,aus,t:null,bis:c.currentTime+0.1};musikPlanen();}
// Einen Durchgang vorausplanen, kurz vor seinem Ende den nächsten
function musikPlanen(){const M=KLANG_MUSIK;if(!M||M.a)return;const {c,aus}=M,sch=60/MUSIK_TEMPO,t0=Math.max(M.bis,c.currentTime+0.05),hz=n=>440*Math.pow(2,(n-69)/12);
  const ton=(n,von,dauer,typ,g)=>{const o=c.createOscillator(),v=c.createGain();o.type=typ;o.frequency.value=hz(n);v.gain.setValueAtTime(0.0001,von);v.gain.exponentialRampToValueAtTime(g,von+0.03);
    v.gain.setTargetAtTime(g*0.6,von+0.05,0.2);v.gain.setTargetAtTime(0.0001,von+dauer*0.92,0.08);o.connect(v);v.connect(aus);o.start(von);o.stop(von+dauer+0.6);};
  let x=t0;MUSIK_MEL.forEach(([n,b])=>{ton(n,x,b*sch,'triangle',0.5);ton(n+12,x,b*sch,'sine',0.08);x+=b*sch;});
  MUSIK_AKK.forEach((a,i)=>{const v=t0+i*4*sch;ton(a[0]-12,v,4*sch,'sine',0.35);a.forEach(n=>ton(n,v,4*sch,'triangle',0.06));ton(a[0],v+2*sch,2*sch,'sine',0.12);});
  M.bis=t0+34*sch; // zwei Schläge Pause zwischen den Durchgängen
  clearTimeout(M.t);M.t=setTimeout(()=>{if(KLANG_MUSIK===M)musikPlanen();},Math.max(1000,(M.bis-c.currentTime-1.5)*1000));}
function musikStop(sofort){const M=KLANG_MUSIK;if(!M)return;KLANG_MUSIK=null;if(M.a){klangAusblenden(M.a,sofort?0:800);return;}clearTimeout(M.t);const t=M.c.currentTime;atmoHalten(M.aus.gain,t);M.aus.gain.setTargetAtTime(0.0001,t,sofort?0.05:0.5);
  setTimeout(()=>{try{M.aus.disconnect();}catch(x){}},sofort?400:3000);}
function musikPegel(){const M=KLANG_MUSIK;if(!M)return;if(M.a){const e=klangEinst();M.a.volume=klangVol(e.an?e.laut*e.musik*REGELN.klang.datei.musik:0);return;}const e=klangEinst(),t=M.c.currentTime;atmoHalten(M.aus.gain,t);M.aus.gain.setTargetAtTime(Math.max(0.0001,e.an?e.laut*e.musik*REGELN.klang.pegel.musik:0),t,0.2);}
// Karte in den Einstellungen (Zahnrad oben rechts). Der Stumm-Knopf in der Kopfzeile ist mit der Kachelwand entfallen (30.11.), stumm schaltet weiter die Taste M.
function klangKarte(){const e=klangEinst();return`<div class="card"><h3>Klang</h3><p class="dim">Pfiffe, Torjubel und Stadionatmosphäre im Live-Spiel, vom Spiel selbst erzeugt. Gilt für dieses Gerät. Stumm auch mit der Taste M.</p>
  <div class="form"><label class="pick"><input type="checkbox" class="klang-an" ${e.an?'checked':''} onchange="klangSetzen(this.checked)"> Ton an</label><label>Lautstärke <input type="range" min="0" max="100" step="5" value="${Math.round(e.laut*100)}" onchange="klangLautSetzen(this.value)" aria-label="Lautstärke"></label>
  <label>Stadion <input type="range" min="0" max="100" step="5" value="${Math.round(e.stadion*100)}" onchange="klangTeilSetzen('stadion',this.value)" aria-label="Lautstärke Stadion: Pfiffe, Jubel, Atmosphäre"></label>
  <label>Oberfläche <input type="range" min="0" max="100" step="5" value="${Math.round(e.ober*100)}" onchange="klangTeilSetzen('ober',this.value)" aria-label="Lautstärke Oberfläche: Klicks und Brief-Ton"></label>
  <label>Musik <input type="range" min="0" max="100" step="5" value="${Math.round(e.musik*100)}" onchange="klangTeilSetzen('musik',this.value)" aria-label="Lautstärke Musik: Titelmusik auf dem Startbildschirm"></label></div></div>`;}
// Ton erst nach der ersten Bedienung freischalten; Taste M schaltet stumm (nicht beim Tippen in Feldern)
if(typeof document!=='undefined'&&typeof document.addEventListener==='function'){
  const ARTEN=['click','keydown','touchend'],frei=()=>{if(!klangEinst().an)return;const c=klangCtx();if(c&&c.state==='running'){ARTEN.forEach(a=>document.removeEventListener(a,frei,true));musikStart();}else if(c&&typeof c.resume==='function')c.resume().then(()=>musikStart()).catch(()=>{});}; /* Titelmusik beginnt mit der ersten Bedienung (W5c9) */ // echte Nutzeraktivierung, auch auf Touch-Geräten (Prüfung FX2)
  ARTEN.forEach(a=>document.addEventListener(a,frei,true));
  document.addEventListener('visibilitychange',()=>{if(document.hidden){atmoStop(true);musikStop(true);fansStop();}else{atmoNachziehen();musikStart();}}); // versteckter Tab: Atmosphäre aus, zurück im Tab gleich wieder an (Prüfung GE3)
  document.addEventListener('keydown',e=>{const z=e.target||{};if((e.key==='m'||e.key==='M')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(z.tagName)&&!z.isContentEditable&&typeof S!=='undefined'&&S){e.preventDefault();klangUmschalten();}});}

// ---------- Klang aus Dateien (Klang-Paket aus ComfyUI, 9.12.2026) ----------
// Titelmusik, Jingles und Fangesänge als Opus in bilder/ton, Liste in daten/klang.js. Fehlt die Liste oder eine Art, bleibt der erzeugte Klang.
// Die Fassung wechselt der Reihe nach (Zähler, kein Zufall), keine Wirkung aufs Spiel. Abspielen über ein Audio-Element, das auch unter file:// klingt.
let KLANG_N=0,KLANG_FANS=null;
const klangVol=v=>Math.max(0,Math.min(1,+v||0));
function klangDatei(gruppe,art){const D=typeof KLANG_DATEIEN!=='undefined'?KLANG_DATEIEN:null,L=D&&D[gruppe]&&D[gruppe][art]||[];return L.length?`bilder/ton/${L[(KLANG_N++)%L.length]}.webm`:null;}
function klangAudio(src,vol,loop){if(typeof Audio==='undefined')return null;try{const a=new Audio(src);a.loop=!!loop;a.volume=klangVol(vol);const p=a.play();if(p&&p.catch)p.catch(()=>{});return a;}catch(x){return null;}}
// Menümusik als Folge (Test 5 N128, 9.12.): erst die ruhigen Titel, dann die rockigen, kein Wiederholen desselben Stücks.
// Kurz vor dem Ende blendet das nächste Stück über blende Sekunden ein und das alte aus.
let KLANG_LISTE_I=0;
function musikListe(){const D=typeof KLANG_DATEIEN!=='undefined'&&KLANG_DATEIEN.musik||{};return[...(D.ruhig||[]),...(D.titel||[])];}
const musikZiel=()=>{const e=klangEinst();return klangVol(e.an?e.laut*e.musik*REGELN.klang.datei.musik:0);};
function musikDateiStart(){const L=musikListe();if(!L.length)return false;const a=klangAudio(`bilder/ton/${L[KLANG_LISTE_I++%L.length]}.webm`,0,false);if(!a)return false;
  const M={a},bl=REGELN.klang.datei.blende;KLANG_MUSIK=M;klangEinblenden(a,bl*1000,musikZiel);
  const naechstes=()=>{if(KLANG_MUSIK!==M||M.weiter)return;M.weiter=1;klangAusblenden(a,bl*1000);musikDateiStart();};
  a.addEventListener('timeupdate',()=>{if(a.duration&&a.duration-a.currentTime<=bl)naechstes();});a.addEventListener('ended',naechstes);return true;}
function klangEinblenden(a,ms,ziel){const n=20;let i=0;const t=setInterval(()=>{i++;if(KLANG_MUSIK&&KLANG_MUSIK.a!==a){clearInterval(t);return;}a.volume=klangVol(ziel()*i/n);if(i>=n)clearInterval(t);},ms/n);}
function klangAusblenden(a,ms){if(!a)return;if(!ms){try{a.pause();}catch(x){}return;}const v0=a.volume,n=10;let i=0;const t=setInterval(()=>{i++;a.volume=klangVol(v0*(1-i/n));if(i>=n){clearInterval(t);try{a.pause();}catch(x){}}},ms/n);}
const klangDarf=teil=>{const e=klangEinst();return e.an&&e.laut>0&&e[teil]>0&&typeof document!=='undefined'&&!document.hidden;};
// Jingle nach dem Abpfiff eines eigenen Pflichtspiels und am Saisonende (sieg, niederlage, unentschieden, aufstieg, abstieg, saisonstart). Hängt am Regler „Musik“.
function jingle(art){if(!klangDarf('musik'))return;const f=klangDatei('jingle',art);if(!f)return;const e=klangEinst(),R=REGELN.klang.datei;
  setTimeout(()=>{if(klangDarf('musik'))klangAudio(f,e.laut*e.musik*R.jingle,false);},art==='sieg'||art==='niederlage'||art==='unentschieden'?R.jingleNach:0);}
// Fangesänge im Live-Spiel: alle abstand Sekunden einer, nach einem eigenen Tor sofort „tor“, bei klarem Rückstand spät „unmut“. Hängt am Regler „Stadion“.
function fansLage(L){try{const G=L&&L.G;if(!G)return'anfeuern';const d=G.sc[L.s]-G.sc[1-L.s];return d<=-2&&(G.m||0)>=REGELN.klang.datei.unmutAb?'unmut':(KLANG_N%2?'kurve':'anfeuern');}catch(x){return'anfeuern';}}
function fansSingen(art){if(!klangDarf('stadion'))return false;const f=klangDatei('fans',art);if(!f)return false;const e=klangEinst();
  if(KLANG_FANS&&KLANG_FANS.a)klangAusblenden(KLANG_FANS.a,600);const a=klangAudio(f,e.laut*e.stadion*REGELN.klang.datei.fans*(art==='tor'?REGELN.klang.datei.torMal||1:1),false);if(KLANG_FANS)KLANG_FANS.a=a;return!!a;} /* true: Aufnahme läuft, dann ohne erzeugtes Rauschen (N182) */
function fansStart(){if(KLANG_FANS||typeof KLANG_DATEIEN==='undefined'||!Object.keys(KLANG_DATEIEN.fans||{}).length)return;const R=REGELN.klang.datei;
  KLANG_FANS={a:null,t:null};const takt=()=>{if(!KLANG_FANS)return;fansSingen(fansLage(typeof LIVE!=='undefined'?LIVE:null));KLANG_FANS.t=setTimeout(takt,R.abstand*1000);};KLANG_FANS.t=setTimeout(takt,R.erster*1000);}
function fansStop(){const F=KLANG_FANS;if(!F)return;KLANG_FANS=null;clearTimeout(F.t);klangAusblenden(F.a,800);}
