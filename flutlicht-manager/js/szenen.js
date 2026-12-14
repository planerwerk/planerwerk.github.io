// Szenen und Überblendungen (W5d15, K35d §8, N85; 3.12.2026, popolupo, vorläufig).
// Bilder aus ComfyUI (konzepte/comfy/szenen.jsonl, szenen2.jsonl), aufbereitet von konzepte/comfy/szenen_webp.py nach bilder/szenen/ und daten/szenen.js.
// Je Bild ein Streifen aus drei Feldern untereinander: Bild (magentafarbene Flächen durchsichtig) | Schatten | Maske. Das Spiel legt die Vereinsfarbe
// unter die Maske, wie bei den Gesichtern: Trikots, Schals und Fahnen unserer Mannschaft sind dann in unseren Farben.
// Regeln (K35d §8): höchstens eine Szene je Klick, immer überspringbar (Klick, Leertaste, Esc, Enter), jede Szene höchstens einmal je Woche als Vollbild
// (sonst nur als Kopfbild), Schalter „Szenen zeigen“ in den Einstellungen. Ohne Bilder passiert nichts. Kein Spielzufall: die Fassung kommt aus hash32.
const RSZ=()=>REGELN.darstellung.szenen;
let SZ_NR=0; // eindeutige ids der Masken (wie Prüfung IC9)
function szenenLesen(){const D=RSZ();return einstLesen(D.schluessel,v=>!!D.stufen[v],D.standard);}
function szenenSetzen(v){const D=RSZ();if(!D.stufen[v])return;try{localStorage.setItem(D.schluessel,v);}catch(e){}if(v==='aus')szeneWeg();if(S)render();}
const szenenDa=()=>typeof SZENEN!=='undefined'&&!!SZENEN&&!!SZENEN.v&&szenenLesen()==='an';
// Wetter des Tages für die Fassungen aus Runde 2 (szenen_bauen.py: erste Ziffer 1 Sonne, 2 Flutlicht, 3 Regen, 4 Schnee, 5 Dämmerung; zweite Ziffer der Blickwinkel).
// Flutlicht bei Anstoß am Abend (Pokal, Relegation und Supercup ohne Uhrzeit gelten als Abendspiel; von April bis September erst ab 20 Uhr, davor Abendsonne),
// Schnee nur von November bis Februar, Regen im Herbst und Winter öfter, Dämmerung am späten Nachmittag im Winterhalbjahr.
// Fest je Tag, damit Anpfiff, Tor und Abpfiff zusammenpassen; kein Spielzufall (hash32).
function szeneWetter(){try{if(!S)return 1;const W=RSZ().wetter||{},mo=datumVon(S.tag).getUTCMonth()+1,winter=mo>=11||mo<=2,halb=mo>=10||mo<=3,
    e0=typeof meinSpiel==='function'?meinSpiel(S.tag):null,L=!e0&&typeof LAST!=='undefined'&&LAST&&LAST.tag===S.tag&&LAST.mine&&!LAST.mine.test?LAST.mine:null, /* Spiel schon eingetragen (Prüfung IE3) */
    e=e0?{min:e0.min,liga:e0.art==='liga'}:L?{min:L.min,liga:L.lg!=null}:null,min=e?(e.min!=null?e.min:e.liga?null:20*60+45):null,r=hash32(['wetter',S.seed,S.season,S.tag].join('|'))%100;
  if(min!=null&&min>=(halb?W.flutlichtAb:W.flutlichtSommerAb))return 2;
  if(min!=null&&!halb&&min>=W.flutlichtAb)return 5; /* Sommerabend: Abendsonne statt Flutlicht */
  if(winter&&r<W.schnee)return 4;
  if(r>=100-(halb?W.regenWinter:W.regen))return 3;
  if(min!=null&&halb&&(min>=W.daemmerungAb||(winter&&min>=W.daemmerungWinterAb&&r%2)))return 5;
  return 1;}catch(e){return 1;}}
// Welche Fassung: fest je Tag und Anlass, ohne Spielzufall. Gibt es Runde 2, fällt die Grundfassung aus Runde 1 weg (dort trugen Vorstand, Presse, Kiosk und Abschied
// fälschlich magenta). Szenen mit Wetter (draußen) nehmen eine Fassung zum Wetter des Tages, der Blickwinkel wechselt.
function szeneId(name,wahl,pre){if(!szenenDa())return null;let v=SZENEN.v[name];if(!v||!v.length)return null;
  if(pre){v=v.filter(x=>x.startsWith(pre));if(!v.length)return null;} /* Paket 5: Stadion bei Tag oder Nacht (tag_a, nacht_b) */
  const r2=v.filter(x=>x);if(r2.length)v=r2;
  if(v.some(x=>+x[0]>=3)){const w=String(szeneWetter()),m=v.filter(x=>x[0]===w);if(m.length)v=m;}
  const i=hash32(['szene',S?S.seed:0,S?S.season:0,S?S.tag:0,name,wahl||''].join('|'))%v.length;return v[i]?`${name}_${v[i]}`:name;}
// Das Bild als SVG: Vereinsfarbe unter der Maske, darüber Schatten und Bild
function szeneSvg(name,id,farbe,klasse){const[w,h]=(SZENEN.gr&&SZENEN.gr[name])||[1280,720],src=`${SZENEN.pfad||'bilder/szenen/'}${id}.webp`,mid='szm-'+id+'-'+(++SZ_NR),
    bild=y=>`<image href="${src}" x="0" y="${y}" width="${w}" height="${h*3}" preserveAspectRatio="none"/>`;
  if(SZENEN.st&&!SZENEN.st[id])return`<svg class="${klasse||'sz-bild'}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>${gesichtFilter(mid,farbe)}</defs><image href="${src}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" filter="url(#${mid})"/></svg>`; /* einfaches Bild aus ComfyUI, Filter wie bei den Gesichtern */
  return`<svg class="${klasse||'sz-bild'}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><mask id="${mid}" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}">${bild(-2*h)}</mask></defs><rect width="${w}" height="${h}" fill="${farbe}" mask="url(#${mid})"/>${bild(-h)}${bild(0)}</svg>`;}
const szeneFarbe=()=>S&&S.my!=null&&S.teams&&S.teams[S.my]?S.teams[S.my].col:'#2e9e57';
// Kopfbild in einer Ansicht (Fans nach Stimmung, Pressekonferenz, Halbzeit): leer, wenn es das Bild nicht gibt
function szeneKopf(name,klasse,wahl){const id=szeneId(name,wahl);return id?szeneSvg(name,id,szeneFarbe(),klasse||'sz-kopf'):'';}
// Vollbild mit Überblendung. o: art 'zoom' | 'blitz' | 'schwenk', dauer in ms, karte (HTML rechts, etwa auf dem Bildschirm im Nachrichtenstudio), text, immer (ohne Wochenregel),
// danach (wird einmal aufgerufen, wenn die Szene zu ist, etwa der Anpfiff des Live-Spiels, Prüfung ID1). Gibt true zurück, wenn die Szene kommt.
// Nur im echten Browser (nicht im Simulator, ID10), nie eine Ausnahme nach außen (ID9), der Fokus kommt danach zurück (ID8).
let SZ_T=null,SZ_DANACH=null,SZ_FOKUS=null;
function szeneZeigen(name,o={}){try{return szeneZeigenLauf(name,o);}catch(e){if(typeof console!=='undefined')console.error(e);return false;}}
function szeneZeigenLauf(name,o){if(typeof document==='undefined'||typeof HTMLElement==='undefined'||!document.body||!document.body.appendChild)return false;
  if(typeof navigator!=='undefined'&&navigator.webdriver)return false; /* unter Testautomatik (Playwright) keine Vollbilder, die Klicks abfangen (ID10); Kopfbilder bleiben, damit die UI-Tests sie sehen (Prüfung IE7) */const id=szeneId(name,o.wahl,o.pre);if(!id||!S)return false;
  if(!o.immer&&!o.spiel&&typeof ovEl!=='undefined'&&ovEl&&ovEl.innerHTML&&ovEl.innerHTML.trim())return false; /* nie über einem offenen Fenster (K35g W5g3) */
  if(!o.immer){const W=S.szW||(S.szW={}),heute=absTag(S.tag),ab=RSZ().abstand||RSZ().proWoche;if(W[name]!=null&&heute-W[name]<ab)return false;
    if(o.spiel){if(S.szSpielTag===heute)return false;S.szSpielTag=heute;} /* höchstens ein Vollbild je Spieltag (W5g3) */W[name]=heute;}
  let el=document.getElementById('szene');if(!el||!el.appendChild){el=document.createElement('div');el.id='szene';document.body.appendChild(el);}
  const farbe=o.farbe||szeneFarbe(),vid=szeneVideo(name,o,id),still=szeneSvg(name,id,farbe,'sz-bild');
  el.className=`sz sz-${o.art||'zoom'}${vid?' sz-mit-video':''}`;el.setAttribute('role','dialog');el.setAttribute('aria-label',o.text||'Szene');
  el.innerHTML=`${vid?szeneVideoHtml(vid,farbe):still}${o.karte?`<div class="sz-karte">${o.karte}</div>`:''}${o.text?`<p class="sz-text">${esc(o.text)}</p>`:''}<button type="button" class="sz-weiter" id="sz-weiter">Weiter ▶</button>`;
  const vorher=SZ_DANACH;SZ_DANACH=null;if(vorher)vorher(); /* eine noch offene Szene ist damit zu Ende */
  if(!SZ_FOKUS||!SZ_FOKUS.isConnected)SZ_FOKUS=document.activeElement&&document.activeElement!==document.body?document.activeElement:null;
  el.hidden=false;el.onclick=szeneWeg;clearTimeout(SZ_T);SZ_T=setTimeout(szeneWeg,vid?RSZ().videoMax:o.dauer||RSZ().dauer);SZ_DANACH=typeof o.danach==='function'?o.danach:null;
  /* Clip: Szene endet mit dem Clip; lädt er nicht, kommt das Standbild mit der üblichen Dauer */
  const v=vid&&el.querySelector('video');if(v){v.onended=()=>{if(v.isConnected)szeneWeg();};v.onerror=()=>{if(!v.isConnected)return;const r=v.closest('.sz-bild');if(r)r.outerHTML=still;el.classList.remove('sz-mit-video');clearTimeout(SZ_T);SZ_T=setTimeout(szeneWeg,o.dauer||RSZ().dauer);};
    const p=v.play&&v.play();if(p&&p.catch)p.catch(()=>{if(v.onerror)v.onerror();});}
  const b=document.getElementById('sz-weiter');if(b&&b.focus)b.focus();return true;}
// Clip statt Standbild (REGELN.darstellung.szenen.videos): nur wenn der Clip da ist, zum Wetter des Tages passt, an diesem Tag dran ist (hash32, Anteil),
// nicht bei kurzen Szenen (Blitz) und nicht bei „weniger Bewegung“. Ton aus: Das Spiel hat eigene Klänge.
// Paket 5: Clip je Fassung (szene5_arzt_a, stadion5_FCB_nacht_a), sonst je Szene. Gibt den Dateinamen ohne Endung zurück oder false.
function szeneVideo(name,o,id){try{const R=RSZ(),eig=!!(id&&SZENEN.vid&&SZENEN.vid[id]),C=(R.videos||{})[name]||(eig?R.videoFassung:null);if(!C||!SZENEN.vid||!(eig||SZENEN.vid[name])||o.art==='blitz'||!S)return false;
  if(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
  if(C.wetter&&!C.wetter.includes(szeneWetter()))return false;
  return hash32(['szvid',S.seed,S.season,S.tag,name].join('|'))%100<C.anteil?(eig?id:name):false;}catch(e){return false;}}
// Vereinsfarbe auf dem Clip: derselbe SVG-Filter wie bei den Bildern, als CSS-Filter auf dem Video
function szeneVideoHtml(name,farbe){const mid='szv-'+name+'-'+(++SZ_NR);
  return`<div class="sz-bild sz-video"><svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${gesichtFilter(mid,farbe)}</defs></svg><video src="bilder/videos/${name}.webm" muted autoplay playsinline preload="auto" style="filter:url(#${mid})" aria-hidden="true"></video></div>`;}
function szeneWeg(){clearTimeout(SZ_T);SZ_T=null;const el=typeof document!=='undefined'&&document.getElementById('szene'),a=typeof document!=='undefined'?document.activeElement:null,
    drin=!a||a===document.body||!!(el&&el.contains&&el.contains(a)); /* Fokus nur zurück, wenn ihn kein Fenster inzwischen genommen hat (Prüfung IE5) */
  if(el&&!el.hidden){el.hidden=true;el.innerHTML='';}
  const f=SZ_FOKUS;SZ_FOKUS=null;if(drin&&f&&f.isConnected&&f.focus)try{f.focus();}catch(e){}
  const d=SZ_DANACH;SZ_DANACH=null;if(d)try{d();}catch(e){if(typeof console!=='undefined')console.error(e);}
  else if(typeof ereignisNachRender==='function')try{ereignisNachRender();}catch(e){}
  if(drin&&(!document.activeElement||document.activeElement===document.body)){if(typeof ovEl!=='undefined'&&ovEl&&ovEl.innerHTML){const x=ovEl.querySelector('.ovb .x')||ovEl.querySelector('.ovb');if(x)try{x.focus();}catch(e){}}else if(typeof fokusRueckfall==='function')fokusRueckfall(-1);}} /* ohne Ziel nicht auf der Seite liegen lassen: ins offene Fenster, sonst Stelle oder Überschrift der Ansicht (Prüfung JG2) */ /* ein Ereignis, das während der Szene wartete, geht jetzt auf (K35g W5g3, T40.3) */
const szeneOffen=()=>{const el=typeof document!=='undefined'&&document.getElementById&&document.getElementById('szene');return!!(el&&!el.hidden&&el.innerHTML);};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('keydown',e=>{const el=document.getElementById('szene');
  if(el&&!el.hidden&&el.innerHTML&&(e.key===' '||e.key==='Escape'||e.key==='Enter')){e.preventDefault();e.stopPropagation();szeneWeg();}
  else if(el&&!el.hidden&&el.innerHTML&&e.key==='Tab'){e.preventDefault();e.stopPropagation();const a=document.activeElement;if(a&&a!==document.body&&!el.contains(a))SZ_FOKUS=a; /* Prüfung IW2: was unter der Szene den Fokus bekam (Fenster, Live-Weiter), bekommt ihn danach zurück */const k=el.querySelector('button');if(k&&k.focus)k.focus();}},true); /* Tab bleibt in der Szene, sonst lief der Fokus unsichtbar ins Fenster darunter (Prüfung IV4) */
// Anlässe (K35d §8, Tabelle)
// Abpfiff: Sieg, Unentschieden oder Niederlage, drei Sekunden, danach das Ergebnis darunter
// Welle 5g (K35g W5g3, Lauf 40: zwei Vollbilder je Spiel, über 100 je Saison): Vollbilder zum Spiel nur zu besonderen Anlässen.
// Besonders: Pokal und Europapokal, Derby; zum Anpfiff außerdem Flutlicht und Schnee bei Heimspielen. Ergebnis: Sieg in Pokal, Europapokal oder Derby, Niederlage nur, wenn sie das Aus bedeutet.
// m: das Spiel mit h, a und den Marken des Wettbewerbs (cup, supercup, eu, rel), wie es im Ergebnis steht. Ohne m oder für das, was m nicht sagt, gilt der Termin von heute.
// Der Gegner kommt aus der Paarung: nur Europapokal-Termine tragen h und a, und nach dem Abpfiff kennt meinSpiel das Pokalspiel nicht mehr (Prüfung IJ3).
function szeneSpielArt(m){try{const e=typeof meinSpiel==='function'?meinSpiel(S.tag):null,f=m&&m.h!=null?[m.h,m.a]:e&&typeof paarung==='function'?paarung(e):null,geg=f?(f[0]===S.my?f[1]:f[0]):null;
  return{wettbewerb:!!(m&&(m.cup||m.supercup||m.eu||m.rel))||(!!e&&!!e.art&&e.art!=='liga'),derby:geg!=null&&typeof istDerby==='function'&&istDerby(S.my,geg)};}catch(x){return{};}}
function szeneAbpfiffBesonders(sieg,remis,ko,m){const a=szeneSpielArt(m);return(sieg&&(a.wettbewerb||a.derby))||(!sieg&&!remis&&ko&&a.wettbewerb)||(remis&&a.derby);}
function szeneAbpfiff(sieg,remis,ko,m){try{if(typeof jingle==='function')jingle(sieg?'sieg':remis?'unentschieden':'niederlage');}catch(e){} /* Jingle nach jedem eigenen Pflichtspiel, wenn es Dateien gibt (Klang-Paket) */
  if(!szeneAbpfiffBesonders(sieg,remis,ko,m))return false;return szeneZeigen(sieg?'szene_sieg_jubel':remis?'szene_unentschieden':'szene_niederlage',{art:'zoom',dauer:RSZ().dauer,spiel:1,text:sieg?'Sieg!':remis?'Unentschieden':'Niederlage'});}
// Live: wie abpfiffSequenz (Elfmeterschießen, im Rückspiel das Gesamtergebnis G.o.agg, Prüfung ID7)
function szeneAbpfiffLive(G){try{if(!G||!S||(G.o&&G.o.test))return false;const s=G.hid===S.my?0:1,A=G.o&&G.o.agg,d=G.pen?G.pen[s]-G.pen[1-s]:A?(G.sc[s]+A[s])-(G.sc[1-s]+A[1-s]):G.sc[s]-G.sc[1-s];const o=G.o||{};return szeneAbpfiff(d>0,d===0,!!o.ko,{h:G.hid,a:G.aid,cup:o.wb==='pokal',eu:!!o.wb&&o.wb!=='pokal'&&o.wb!=='test'});}catch(e){return false;}}
function szeneAbpfiffSpiel(m){if(!m||!S)return;try{const s=m.h===S.my?0:m.a===S.my?1:-1;if(s<0||m.test)return;
  const sc=[m.hg,m.ag],A=m.agg,d=m.pen?m.pen[s]-m.pen[1-s]:A?(sc[s]+A[s])-(sc[1-s]+A[1-s]):sc[s]-sc[1-s]; /* wie szeneAbpfiffLive: Elfmeterschießen, sonst im Rückspiel das Gesamtergebnis (Prüfung IE2) */
  szeneAbpfiff(d>0,d===0,!!(m.ko||m.cup||m.supercup||A||m.pen),m);}catch(e){}} /* K.o. steht nicht im Ergebnis: Pokal und Supercup sind immer K.o. (Prüfung IJ3) */
// Saisonende: Meister, Pokal, Aufstieg, Abstieg (die größte Nachricht zuerst)
function szeneSaison(sm,danach){if(!sm||!S||S.fired)return false;const me=S.my;
  const auf=(sm.up||[]).includes(me)||(sm.up3||[]).includes(me)||(sm.lg===2&&sm.rw===me)||(sm.lg===3&&sm.rw2===me),ab=['down','down2','down3'].some(k=>(sm[k]||[]).includes(me))||(sm.rel&&sm.rel[0]===me&&sm.rw!==me)||(sm.rel2&&sm.rel2[0]===me&&sm.rw2!==me); /* auch die verlorene Relegation (Prüfung ID7) */
  const k=sm.champ===me?['szene_meisterschale','Meister!']:sm.cup===me?['szene_pokal','Pokalsieger!']:auf?['szene_aufstieg','Aufstieg!']:ab?['szene_abstieg','Abgestiegen']:null;
  try{if(k&&typeof jingle==='function')jingle(ab&&k[0]==='szene_abstieg'?'abstieg':'aufstieg');}catch(e){}
  return k?szeneZeigen(k[0],{art:'zoom',dauer:RSZ().dauer+1500,text:k[1],immer:true,danach}):false;}
// Anpfiff im Live-Spiel (kein Testspiel): Heimspiel im Stadion bei Tag oder Nacht nach der Anstoßzeit, Auswärtsspiel mit dem Mannschaftsbus (Prüfung ID13).
// danach startet das Spiel erst, wenn die Szene zu ist (ID1).
function szeneAnpfiff(G,danach){if(!G||!S||(G.o&&G.o.test))return false;
  try{if(typeof jingle==='function'&&typeof ersterPflichttag==='function'&&S.tag===ersterPflichttag(S.my))jingle('saisonstart');}catch(e){} /* erstes Pflichtspiel der Saison (Klang-Paket) */
  const sa=szeneSpielArt({h:G.hid,a:G.aid}),wt=szeneWetter(),heim=G.hid===S.my&&!(G.o&&G.o.neutral);if(!(sa.derby||(heim&&(wt===2||wt===4))||(sa.wettbewerb&&!heim)))return false; /* nur besondere Spiele (W5g3): Derby, Flutlicht oder Schnee daheim, Auswärtsfahrt im Pokal oder Europapokal */
  const w=szeneWetter(),st=!(G.o&&G.o.neutral)?stadionSzene(G.hid,w):null; /* Paket 5: Stadion mit Wahrzeichen, daheim das eigene, auswärts das des Gegners */
  if(st&&szeneZeigen(st[0],{pre:st[1],text:G.hid===S.my?'Heimspiel':`Auswärtsspiel in ${tn(G.hid)}`,danach,spiel:1}))return true;
  if(G.hid!==S.my||(G.o&&G.o.neutral)){const b=SZENEN.v.szene5_bus&&hash32(['bus',S.seed,S.tag].join('|'))%2?'szene5_bus':'szene_mannschaftsbus';return szeneZeigen(b,{text:G.hid===S.my?'Anpfiff':'Auswärtsspiel',danach,spiel:1});}
  /* Flutlicht: Stadion bei Nacht, Schnee: Stadion im Winter (passt dann zu Tor und Abpfiff) */
  return szeneZeigen(w===2?'szene_stadion_nacht':w===4?'szene_stadion_winter':w===1?'szene_stadion_tag':'szene_fans_choreo',{text:'Heimspiel',danach,spiel:1});} /* Regen, Dämmerung: Choreo im passenden Wetter (Prüfung IE4) */
// Paket 5 (10.12.): Stadion je Verein (stadion5_<Kürzel>): bei Sonne und Dämmerung die Tagfassung, bei Flutlicht die Nachtfassung; bei Regen und Schnee nicht.
// Gibt [Name, Fassung] zurück oder null (kein Bild für den Verein, Auslandsverein, Szenen aus).
function stadionSzene(tid,w){if(!szenenDa()||tid==null||tid>=1000||!S||!S.teams[tid])return null;const n='stadion5_'+S.teams[tid].sh;if(!SZENEN.v[n])return null;
  const pre=w===2?'nacht':w===1||w===5?'tag':null;return pre&&SZENEN.v[n].some(x=>x.startsWith(pre))?[n,pre]:null;}
// Ganzes Bild (16:9) als Karte neben einer Liste (Paket 5: Arzt, Gegner-Bericht), leer ohne Bild. Kopfbilder schneiden die Mitte heraus, das passt nur bei Stadion und Fans.
function szeneBildKarte(name,klasse){const id=szeneId(name);return id?`<div class="sz-bk${klasse?' '+klasse:''}">${szeneSvg(name,id,szeneFarbe(),'sz-kopf')}</div>`:'';}
// Bild zum Ereignis im Live-Spiel (Paket 5): Tor, Rot, Verletzung, Elfmeter in den Farben der Mannschaft, die es betrifft. Leer ohne Bild.
const SZ_EREIGNIS={G:'szene5_tor_jubel',R:'szene5_rote_karte',I:'szene5_verletzung',E:'szene5_elfmeter'};
function szeneEreignis(t,team,m){const n=SZ_EREIGNIS[t],id=n&&szeneId(n,m);if(!id)return'';return szeneSvg(n,id,typeof gesichtFarbe==='function'?gesichtFarbe(team):szeneFarbe(),'lv-ek-svg');}
// Neuzugang: einmal je Woche, mit Namen
function szeneNeuzugang(p){if(!p)return false;return szeneZeigen('szene_neuzugang',{text:`Willkommen, ${p.n}!`});}
// Pressekonferenz: Saal als Kopfbild, dein Gesicht am Pult (das Bild zeigt den Trainer nie von vorn, K35d §8)
function pkKopfbild(){const k=szeneKopf('szene_presse_pk','sz-kopf');return k?`<div class="sz-kopf-rahmen sz-pk">${k}<span class="sz-pk-gesicht">${typeof trainerGesicht==='function'?trainerGesicht(64):''}</span></div>`:'';}
// Ereigniskarte als Nachricht (K35d §8): Nachrichtenstudio als Kopfbild, Sprecherin oder Sprecher links (fest je Tag), auf dem Bildschirm rechts Bild und Titel der Karte
function szeneStudio(bildHtml,titel){const w=hash32(['studio',S?S.seed:0,S?S.tag:0].join('|'))%2?'szene_news_studio_w':'szene_news_studio_m',k=szeneKopf(w,'sz-kopf');
  return k?`<div class="sz-kopf-rahmen sz-studio">${k}<div class="sz-schirm"><span class="sz-schirm-bild" aria-hidden="true">${bildHtml||''}</span><b>${esc(titel||'')}</b></div></div>`:'';}
// Winterpause: einmal, wenn der Tag über den Beginn der Winterpause springt (fenster.js weiterUI)
function szenePause(t0){if(!S||S.phase!=='play'||S.fired)return;const W=RV.vertrag.winterAb;if(t0<W&&S.tag>=W)szeneZeigen('szene_stadion_winter',{text:'Winterpause',immer:true});
  else{const A=typeof auftaktTag==='function'?auftaktTag(myT()):null;if(A!=null&&t0<A&&S.tag>=A)szeneZeigen('szene_training',{text:'Trainingsauftakt',immer:true});
    else{const l=(S.lager||[]).find(x=>x.saison===S.season&&t0<x.von&&S.tag>=x.von);if(l)szeneZeigen('szene5_trainingslager',{text:'Trainingslager',immer:true});}}} /* Paket 5: ein gebuchtes Lager beginnt */ /* Training als kurze Überblendung zum Auftakt, die Trainingsseite hat keinen Platz für ein Kopfbild */
// Intro-Video (K35d W5d1, N45; 3.12.2026, popolupo, vorläufig): einmal je Programmstart vor dem Startbildschirm, 46 Sekunden aus ComfyUI mit Intro-Song (9.12., W5i8: 11 Einstellungen, Song b_23; bleibt unter darstellung.intro.max von 60 s) (bilder/videos/intro.webm).
// Ton nach den Klang-Einstellungen (sonst stumm), überspringbar nach einer Sekunde (Klick, Leertaste, Esc, Enter, Knopf), am Zahnrad abschaltbar und dort noch einmal
// anzusehen. Nicht bei „weniger Bewegung“, nicht unter Testautomatik, nicht ohne Datei; lädt es nicht, geht es sofort weiter zum Startbildschirm.
const RIN=()=>REGELN.darstellung.intro;
function introLesen(){const D=RIN();return einstLesen(D.schluessel,v=>!!D.stufen[v],D.standard);}
function introSetzen(v){const D=RIN();if(!D.stufen[v])return;try{localStorage.setItem(D.schluessel,v);}catch(e){}}
let IN_TASTE=null,IN_T=null;
function introZeigen(jetzt){try{if(typeof document==='undefined'||typeof HTMLElement==='undefined'||!document.body||!document.body.appendChild)return false;
  if(typeof navigator!=='undefined'&&navigator.webdriver)return false;
  if(!jetzt&&(introLesen()!=='an'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)))return false;
  if(typeof SZENEN==='undefined'||!SZENEN||!SZENEN.vid||!SZENEN.vid.intro)return false;
  const D=RIN(),t0=Date.now(),fokus=document.activeElement&&document.activeElement!==document.body?document.activeElement:null;
  let el=document.getElementById('intro');if(!el||!el.appendChild){el=document.createElement('div');el.id='intro';document.body.appendChild(el);}
  el.setAttribute('role','dialog');el.setAttribute('aria-label','Intro');
  el.innerHTML=`<video src="${D.datei}" playsinline preload="auto"></video><button type="button" class="intro-weiter" hidden>Überspringen ▸</button>`;el.hidden=false;if(typeof musikStop==='function')musikStop(true); /* Intro mit eigenem Ton: Titelmusik erst danach (W5c9) */
  const v=el.querySelector('video'),b=el.querySelector('button'),darf=()=>Date.now()-t0>=D.ueberspringenAb;
  const weg=()=>{if(IN_TASTE){document.removeEventListener('keydown',IN_TASTE,true);IN_TASTE=null;}clearTimeout(IN_T);IN_T=null;try{v.pause();}catch(e){}el.hidden=true;el.innerHTML='';if(typeof musikStart==='function')musikStart(); /* nach dem Intro die Titelmusik (W5c9) */
    const z=fokus&&fokus.isConnected?fokus:document.querySelector('.start-k');if(z&&z.focus)try{z.focus();}catch(e){}};
  const e=typeof klangEinst==='function'?klangEinst():{an:false,laut:0};v.muted=!e.an||!(e.laut>0);v.volume=Math.max(0,Math.min(1,+e.laut||0));
  v.onended=weg;v.onerror=weg;el.onclick=()=>{if(darf())weg();};
  if(IN_TASTE)document.removeEventListener('keydown',IN_TASTE,true);
  IN_TASTE=k=>{if(k.key===' '||k.key==='Escape'||k.key==='Enter'){k.preventDefault();k.stopPropagation();if(darf())weg();}};document.addEventListener('keydown',IN_TASTE,true);
  setTimeout(()=>{if(b.isConnected){b.hidden=false;if(b.focus)b.focus();}},D.ueberspringenAb);clearTimeout(IN_T);IN_T=setTimeout(weg,D.max);
  const p=v.play();if(p&&p.catch)p.catch(()=>{if(!v.isConnected)return;v.muted=true;const q=v.play();if(q&&q.catch)q.catch(weg);}); /* Ton ohne Bedienung verboten: dann stumm */
  return true;}catch(x){return false;}}
