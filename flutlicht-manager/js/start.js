// Startbildschirm, Laden, neues Spiel und Programmstart.
// Stadion bei Nacht (K39 §3.3, W5e4): eigene Illustration für den Startbildschirm, als SVG im Code (keine Datei, kein fremdes Bild)
function stadionBild(){const masten=[[70,50],[200,70],[420,70],[550,50]],kegel=['M50 50L90 50L430 240L150 240Z','M180 70L220 70L470 240L170 240Z','M400 70L440 70L450 240L150 240Z','M530 50L570 50L470 240L190 240Z'];
  // Intro (K39 §3.4, W5e10): die Masten gehen nacheinander an (Verzögerung je Mast), still bei Sequenzen „aus“ oder „weniger Bewegung“
  const an=i=>`class="st-an" style="animation-delay:${(0.3+0.4*i).toFixed(1)}s"`,still=typeof sequenzAn==='function'&&!sequenzAn();
  const lampen=([x,y],i)=>{let h=`<rect x="${x-22}" y="${y-10}" width="44" height="20" rx="3" fill="#2a3b5a"/>`;for(let r=0;r<2;r++)for(let c=0;c<4;c++)h+=`<circle ${an(i)} cx="${x-15+c*10}" cy="${y-4+r*8}" r="3" fill="#fff3cf"/>`;return h;};
  return`<svg class="stadion${still?' still':''}" viewBox="0 0 620 240" role="img" aria-label="Stadion bei Nacht unter Flutlicht (eigene Illustration)"><defs>
  <linearGradient id="st-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a12"/><stop offset="1" stop-color="#1b2a45"/></linearGradient>
  <radialGradient id="st-schein"><stop offset="0" stop-color="#ffe7a3" stop-opacity=".55"/><stop offset="1" stop-color="#ffc83d" stop-opacity="0"/></radialGradient>
  <linearGradient id="st-kegel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe7a3" stop-opacity=".16"/><stop offset="1" stop-color="#ffe7a3" stop-opacity="0"/></linearGradient>
  <linearGradient id="st-rasen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8a52"/><stop offset="1" stop-color="#16492c"/></linearGradient></defs>
  <rect width="620" height="240" fill="url(#st-himmel)"/><path d="M0 150H620V162H0Z" fill="#16233a"/><path d="M0 162H620V196H0Z" fill="#0c1524"/><path d="M0 172H620M0 184H620" stroke="#15223a" stroke-width="1.5"/>
  ${kegel.map((d,i)=>`<path ${an(i)} d="${d}" fill="url(#st-kegel)"/>`).join('')}
  <path d="M-60 240L95 196H525L680 240Z" fill="url(#st-rasen)"/><path d="M28 217L95 196H150L114 217ZM200 217L204 196H259L288 217ZM374 217L368 196H423L460 217ZM546 217L476 196H525L600 217Z" fill="#ffffff" opacity=".05"/>
  <path d="M310 196V240M95 196H525M-60 240L95 196M525 196L680 240" fill="none" stroke="#e9f5ec" stroke-width="1.5" opacity=".55"/><ellipse cx="310" cy="222" rx="60" ry="12" fill="none" stroke="#e9f5ec" stroke-width="1.5" opacity=".55"/>
  ${masten.map(([x,y],i)=>`<path d="M${x} ${y+10}L${x<310?x+12:x-12} 150" stroke="#24324d" stroke-width="3"/><circle ${an(i)} cx="${x}" cy="${y}" r="60" fill="url(#st-schein)"/>${lampen([x,y],i)}`).join('')}</svg>`;}
// Einstieg als Szene (K35c W5c1, 1.12.2026, popolupo, vorläufig): kein Formular mehr, je Schritt ein Bildschirm mit Weiter und Zurück.
// Schritte: 0 Start, 1 Name, 2 Gesicht (◀ ▶ würfelt), 3 Verein (Wappen nach Liga, Karte mit Lage und Erwartung), 4 Spielweise (Schwierigkeit, Lernstufen, Seed unter „Mehr“).
// Danach baut newGame die Welt und zeigt die Zeitung mit Schlagzeile und Saisonziel in Worten (geschichteZeigen), erst dann das Büro.
const EIN={s:0,name:'',vor:'',nach:'',gs:0,aus:null,club:null,stufe:null,lern:null,seed:''};
// Aussehen des Trainers (K35f W5f1, N97 bis N101, 5.12.2026, popolupo, vorläufig; vorher K35d W5d2 mit Haarfarbe, Frisur und Bart): Es gibt nur Wahlen, zu denen es ein Bild gibt.
// Mann oder Frau, Alter mit Pfeilen (es zählt für das Spiel, das Bild folgt der Altersstufe: bis 39 das Bild mit 35, bis 49 mit 45, bis 59 mit 55, ab 60 mit 65),
// Hautton als 5 Farbfelder ohne Text (die 5 Hautstufen der Bilder), darunter alle passenden Bilder zum Anklicken. Haarfarbe, Frisur und Bart stecken im Bild, Frauen haben keinen Bart.
// Gespeichert: S.mgrBild (das Bild), S.mgrAlter, S.mgrW und S.mgrAus (Aussehen im Format von daten/spieler-tm.js mit Haar und Bart des Bildes, für die gezeichnete Figur ohne Bilder).
// EIN_HAAR, EIN_FRISUR und EIN_BART bleiben als Übersetzung für dieses Format (einAus).
const EIN_HAAR=['schwarz','dunkelbraun','braun','hellbraun','dunkelblond','blond','rot','grau'];
const EIN_FRISUR=[['Glatze',{l:0}],['Stoppeln',{l:1}],['Geheimratsecken',{l:1,g:1}],['kurz',{l:2,s:3}],['Locken',{l:2,s:2}],['Tolle',{l:3,s:1}],['Undercut',{l:2,x:1}],['Afro',{l:3,s:3}],['lang',{l:4,s:0}],['Dutt',{l:3,x:2}]];
const EIN_BART=[['ohne',0],['Stoppeln',1],['Schnauzer',2],['Ziegenbart',3],['Vollbart',6]];
const EIN_HAUT=[0,2,3,5,6],EIN_ALTER=[30,65,5]; // Hautstufe 1 bis 5 der Bilder als Farbton aus AUSSEHEN.haut (umgekehrt zu GS_HAUT in gesichter.js); Alter von, bis, Schritt
const einStufe=a=>a<40?35:a<50?45:a<60?55:65;
const einAusStart=()=>EIN.aus&&EIN.aus.h!=null?EIN.aus:(EIN.aus={alter:40,h:1});
const einAus=a=>{const f=(EIN_FRISUR[a.fr]||EIN_FRISUR[3])[1];return[a.haut,a.haar,f.l,f.s!=null?f.s:0,f.x||0,f.g?1:0,(EIN_BART[a.bart]||EIN_BART[0])[1],0,null,null,null,null,0];};
// Bilder zu Geschlecht, Altersstufe und Haut: erst Jacke, dann Anzug, je in beiden Fassungen, danach die Bilder aus dem Nachtrag. Die Nummer der Wahl (EIN.bildNr) bleibt beim Wechsel von Alter oder Haut.
function einBilder(){if(!gesichtBilderDa()||!GESICHTER.tr)return[];const a=einAusStart(),g=EIN.w?'w':'m',st=einStufe(a.alter),r=e=>(e[4]?4:0)+(e[5]==='anzug'?2:0);
  return GESICHTER.tr.filter(e=>e[1]===g&&e[2]===st&&e[3]===a.h+1).sort((x,y)=>r(x)-r(y)||(x[0]<y[0]?-1:x[0]>y[0]?1:0)).map(e=>e[0]);}
const einBild=()=>{const L=einBilder();return L.length?L[Math.min(EIN.bildNr||0,L.length-1)]:null;};
// Haar und Bart des Bildes im Format von einAus (gesichter.js gesichtTrHaar), damit die gezeichnete Figur ohne Bilder dazu passt
const EIN_TR_FARBE=[0,1,3,4,5,6,7],EIN_TR_FRISUR={glatze:0,rasiert:1,kurz:3,lockenkurz:4,locken:4,mittel:5,iro:6,afro:7,lang:8,zoepfe:8,tuch:8,dutt:9},EIN_TR_BART=[0,1,2,4];
function einMerkmale(){const a=einAusStart(),id=einBild(),H=id?gesichtTrHaar(id):null;
  return{alter:a.alter,haut:EIN_HAUT[a.h],haar:H?EIN_TR_FARBE[H.f]:a.alter>=55?7:1,fr:H&&EIN_TR_FRISUR[H.s]!=null?EIN_TR_FRISUR[H.s]:3,bart:H&&!EIN.w?EIN_TR_BART[H.b]||0:0};}
// Nur Wahlen mit eigenem Bild (K35h W5i3, N113): Alter springt zwischen den Altersstufen, zu denen es Bilder gibt; Hauttöne ohne Bild sind gesperrt
const EIN_STUFEN=[35,45,55,65],einTr=()=>gesichtBilderDa()&&GESICHTER.tr?GESICHTER.tr:null;
const einStufenDa=(g,h)=>{const L=einTr();return L?EIN_STUFEN.filter(st=>L.some(e=>e[1]===g&&e[2]===st&&e[3]===h+1)):[];};
const einHautDa=(g,st)=>{const L=einTr();return L?EIN_HAUT.map((_,i)=>i).filter(i=>L.some(e=>e[1]===g&&e[2]===st&&e[3]===i+1)):[];};
function einPassen(){const a=einAusStart(),g=EIN.w?'w':'m';if(!einTr())return;let B=einStufenDa(g,a.h);
  if(!B.length){const h=EIN_HAUT.map((_,i)=>i).find(i=>einStufenDa(g,i).length);if(h==null)return;a.h=h;B=einStufenDa(g,h);}
  const st=einStufe(a.alter);a.alter=B.includes(st)?st:B.reduce((x,y)=>Math.abs(y-st)<Math.abs(x-st)?y:x);}
function einMerkmal(k,d){const a=einAusStart();if(k==='alter'&&einTr()){einPassen();const B=einStufenDa(EIN.w?'w':'m',a.h),i=B.indexOf(a.alter);a.alter=B[(i+d+B.length)%B.length];einstiegZeigen(`mk-alter-${d<0?'z':'v'}`);return;}
  if(k==='alter'){const[lo,hi,st]=EIN_ALTER;let v=a.alter+d*st;if(v>hi)v=lo;if(v<lo)v=hi;a.alter=v;einstiegZeigen(`mk-alter-${d<0?'z':'v'}`);return;}
  if(k==='h'){a.h=clamp(d,0,EIN_HAUT.length-1);einPassen();einstiegZeigen(`ein-h-${a.h}`);}}
function einBildWahl(j){EIN.bildNr=j;einstiegZeigen(`ein-b-${j}`);}
// Würfel: ein zufälliges Bild des gewählten Geschlechts, Alter und Haut folgen dem Bild
function einMerkmalWurf(){const z=n=>Math.floor(Math.random()*n),a=einAusStart(),g=EIN.w?'w':'m',L=gesichtBilderDa()&&GESICHTER.tr?GESICHTER.tr.filter(e=>e[1]===g):[];EIN.gs=z(1000);
  if(L.length){const e=L[z(L.length)];a.h=clamp(e[3]-1,0,EIN_HAUT.length-1);a.alter=e[2];EIN.bildNr=Math.max(0,einBilder().indexOf(e[0]));}
  else{a.alter=EIN_ALTER[0]+EIN_ALTER[2]*z((EIN_ALTER[1]-EIN_ALTER[0])/EIN_ALTER[2]+1);a.h=z(EIN_HAUT.length);}
  einstiegZeigen('gs-wurf');}
// Name (N46): zwei leere Felder mit Beispiel als Platzhalter; ohne Nachnamen geht es nicht weiter, der Würfel schlägt einen Namen vor
const einListe=x=>Array.isArray(x)?x:String(x||'').split(' ').filter(Boolean);
function einNameGeaendert(){const v=document.getElementById('mgr-vor'),n=document.getElementById('mgr');EIN.vor=v?v.value:'';EIN.nach=n?n.value:'';const w=document.getElementById('weiter');if(w)w.disabled=!EIN.nach.trim();}
function einNameWurf(){const V=einListe(EIN.w?VORNAMEN_W:VORNAMEN),N=einListe(NACHNAMEN).filter(x=>!Object.values(NACHNAMEN_HERKUNFT).some(s=>(' '+s+' ').includes(' '+x+' ')));
  const v=document.getElementById('mgr-vor'),n=document.getElementById('mgr');if(v)v.value=V[Math.floor(Math.random()*V.length)]||'';if(n)n.value=N[Math.floor(Math.random()*N.length)]||'';einNameGeaendert();if(n)n.focus();}
const EIN_SCHRITTE=['Name','Gesicht','Verein','Spielweise'];
function einstieg(s){if(EIN.stufe==null)EIN.stufe=REGELN.schwierigkeit.startWahl||REGELN.schwierigkeit.standard;if(EIN.lern==null)EIN.lern=RLZ.start?1:0;EIN.s=Math.max(0,Math.min(4,s));renderStart();window.scrollTo(0,0);}
function einstiegWeiter(){const s=EIN.s;if(s===4&&typeof klang==='function')try{klang('pfiff');}catch(e){} /* Anpfiff! mit Pfiff (K35h W5i4) */
  if(s===1){einNameGeaendert();if(!EIN.nach.trim()){const n=document.getElementById('mgr');if(n)n.focus();return;}EIN.name=`${EIN.vor.trim()} ${EIN.nach.trim()}`.trim().slice(0,40);}
  if(s===3&&EIN.club==null)return;
  if(s===4){newGame();return;}
  einstieg(s+1);}
// Saisonziel in Worten (K35c W5c1): nach Liga, Ziel des Vorstands und Vorsaison (vor: auf/ab in daten/vereine.js)
function zielKurz(lg,t,vor){const sl=RV.ziel.schlechtester[lg];if(lg===1){if(vor==='auf'||t>=sl)return'Klassenerhalt';return t===1?'Meisterschaft':t<=4?'Champions League':t<=7?'Europapokal':t<=12?'gesichertes Mittelfeld':'Klassenerhalt';}
  if(vor==='ab')return t<=3?'sofortiger Wiederaufstieg':'oben mitspielen';return t<=2?'Aufstieg':t<=6?'oben mitspielen':vor==='auf'||t>=sl?'Klassenerhalt':'gesichertes Mittelfeld';} /* Platz 3 bis 6 „oben mitspielen“, sonst widersprach die Erwartung der Lage (K35d N48) */
// Was der Vorstand vor dem Zielgespräch ungefähr erwartet (K35d N58): ohne feste Platzzahl
const ERWARTUNG_GROB={'Klassenerhalt':'dass wir die Klasse halten','Meisterschaft':'dass wir um die Meisterschaft spielen','Champions League':'dass wir ganz oben dabei sind','Europapokal':'dass wir um Europa mitspielen',
  'gesichertes Mittelfeld':'eine ruhige Saison ohne Abstiegssorgen','sofortiger Wiederaufstieg':'dass wir schnell zurück nach oben kommen','oben mitspielen':'dass wir oben mitspielen','Aufstieg':'dass wir um den Aufstieg spielen'};
// Ziel als Satz mit Verb (K35d N51): „Brandt soll Holstein Kiel ins gesicherte Mittelfeld führen“, {v} ist der Verein
const ZIEL_SATZ={'Klassenerhalt':'soll mit {v} den Klassenerhalt schaffen','Meisterschaft':'soll {v} zur Meisterschaft führen','Champions League':'soll {v} in die Champions League führen','Europapokal':'soll {v} nach Europa führen',
  'gesichertes Mittelfeld':'soll {v} ins gesicherte Mittelfeld führen','sofortiger Wiederaufstieg':'soll {v} sofort zurück in die Bundesliga führen','oben mitspielen':'soll mit {v} oben mitspielen','Aufstieg':'soll {v} in die Bundesliga führen'};
// Platz nach Ansehen in der Liga und Ziel wie setTarget, aber ohne Spielstand (für die Karte beim Verein)
function einstiegZiel(i){const c=VEREINE[i],l=VEREINE.filter(x=>x.liga===c.liga).sort((a,b)=>b.ansehen-a.ansehen),r=l.indexOf(c)+1,t=targetFor(r,c.liga);return{r,n:l.length,t:c.liga>=2?Math.max(RV.ziel.unterhalbMindestens,t):t};}
// Lage des Vereins in Varianten (K35d N48): fest je Verein über den Namen, damit sich die Texte nicht gleichen
const EIN_LAGE={spitze:['Ein Spitzenverein: viel Geld, hohe Erwartungen.','Titel sind hier kein Traum, sondern Pflicht.','Große Bühne, großes Budget, wenig Geduld.'],
  favorit:['Einer der Favoriten der Liga: viel Geld, hohe Erwartungen.','Hier will niemand lange in der 2. Liga bleiben.','Eines der größten Budgets der Liga.'],
  gut:['Eine gute Mannschaft mit Luft nach oben.','Ein Kader mit Qualität, dem der letzte Schritt fehlt.','Ehrgeizig und gut aufgestellt.'],
  mitte:['Solide Mitte: Mit Geduld geht mehr.','Ein ruhiges Umfeld, in dem etwas wachsen kann.','Keine großen Sprünge, aber viel Potenzial.'],
  unten:['Eine schwere Aufgabe: Jeder Punkt zählt.','Wenig Geld, viel Kampf.','Der Klassenerhalt wäre schon ein Erfolg.']};
// Karte des Vereins (K35f W5f2, N102, N103, 5.12.2026, popolupo, vorläufig): feste Größe rechts neben der Liste, vor der Wahl ein grauer Platzhalter, damit nichts springt.
// Weniger Text, mehr Bild: Wappen groß, darunter das Gründungsjahr, ein Stadionbild mit Plätzen und Mitgliedern daneben, die Erwartung als 🎯 und ein Satz zur Lage.
function vereinStadion(c){if(typeof szenenDa!=='function'||!szenenDa())return'';const n='stadion5_'+c.kurz,e=SZENEN.v[n]&&szeneId(n,'wahl','tag');if(e)return szeneSvg(n,e,c.farbe||'#2e9e57','ein-stadion-bild'); /* Paket 5: eigenes Stadion mit Wahrzeichen */
  if(!SZENEN.v.szene_stadion_tag)return'';const v=SZENEN.v.szene_stadion_tag.filter(x=>!x||x[0]==='1'),f=v[hash32('stadion|'+c.kurz)%v.length]; /* eins je Verein fest aus den sonnigen Fassungen, später ein eigenes */
  return szeneSvg('szene_stadion_tag',f?`szene_stadion_tag_${f}`:'szene_stadion_tag',c.farbe||'#2e9e57','ein-stadion-bild');}
function vereinKarte(i){if(i==null)return`<div class="ein-info leer" aria-live="polite"><span class="ein-info-wp" aria-hidden="true"></span><div class="ein-stadion"><span class="ein-stadion-bild" aria-hidden="true"></span></div><p>Wähl einen Verein</p></div>`;
  const c=VEREINE[i],{r,n,t}=einstiegZiel(i),k=r<=3?(c.liga===1?'spitze':'favorit'):r<=8?'gut':r<=n-5?'mitte':'unten',L=EIN_LAGE[k],lage=L[hash32('lage|'+c.kurz)%L.length];
  return`<div class="ein-info" aria-live="polite"><div class="ein-info-wp">${wappenVon(c.farbe,c.kurz,i,64)}${c.gegr?`<small>gegr. ${c.gegr}</small>`:''}</div><b class="ein-info-name">${esc(c.name)}</b>
    <div class="ein-stadion">${vereinStadion(c)||'<span class="ein-stadion-bild" aria-hidden="true"></span>'}<div class="ein-zahlen"><span title="Plätze im Stadion"><span aria-hidden="true">🏟️</span> ${fmtZahl(c.plaetze)} <small>Plätze</small></span>${c.mitglieder?`<span title="Mitglieder"><span aria-hidden="true">👥</span> ${fmtZahl(c.mitglieder)} <small>Mitglieder</small></span>`:''}</div></div>
    <span class="ein-erw" title="Was der Vorstand ungefähr erwartet"><span aria-hidden="true">🎯</span> ${esc(zielKurz(c.liga,t,c.vor))}</span>
    <p>${c.vor==='ab'?'Gerade abgestiegen, der Vorstand will schnell zurück.':c.vor==='auf'?'Gerade aufgestiegen, jetzt zählt der Klassenerhalt.':lage}</p></div>`;}
// Reiter je Liga: Pfeiltasten wechseln wie bei Reitern üblich
function einLiga(l,fokus){EIN.liga=l;einstiegZeigen(fokus?`ein-lg-${l}`:undefined);}
function einLigaTaste(e){if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();einLiga(EIN.liga===2?1:2,1);}
const fmtZahl=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
function einstiegZeigen(fokus){const s=EIN.s;if(!s)return renderStart();
  const kopf=`<div class="ein-kopf"><button type="button" class="zurueck" onclick="einstieg(${s-1})">◀ Zurück</button><ol class="ein-schritte" aria-label="Schritte zur neuen Karriere">${EIN_SCHRITTE.map((n,i)=>`<li${i+1===s?' aria-current="step"':i+1<s?' class="fertig"':''}>${esc(n)}</li>`).join('')}</ol></div>`;
  let inhalt='',weiter=true;
  if(s===1){weiter=!!EIN.nach.trim();const ent=`onkeydown="if(event.key==='Enter')einstiegWeiter()" oninput="einNameGeaendert()"`;
    inhalt=`<h2 class="ein-frage" id="ein-frage" tabindex="-1">Wie heißt du?</h2><div class="ein-namen"><input id="mgr-vor" class="ein-name" value="${esc(EIN.vor)}" maxlength="18" autocomplete="off" placeholder="Vorname, etwa ${EIN.w?'Lena':'Jonas'}" aria-label="Vorname" ${ent}><input id="mgr" class="ein-name" value="${esc(EIN.nach)}" maxlength="21" autocomplete="off" placeholder="Nachname, etwa Brandt" aria-label="Nachname" ${ent}><button type="button" class="rund" id="name-wurf" onclick="einNameWurf()" aria-label="Zufälliger Name" title="Zufälliger Name">🎲</button></div>`;}
  else if(s===2){einPassen();const a=einAusStart(),L=einBilder(),id=einBild(),nH=EIN_HAUT.length;
    inhalt=`<h2 class="ein-frage" id="ein-frage" tabindex="-1">Wie siehst du aus?</h2><div class="ein-aussehen"><div class="ein-bild">${gesicht({n:EIN.name,nat:'GER',age:a.alter,team:-1,gs:EIN.gs,aus:einAus(einMerkmale()),w:EIN.w?1:0,bild:id},170)}</div><div class="ein-merkmale">
      <div class="tm-chips ein-w" role="group" aria-label="Du bist">${[[0,'Mann'],[1,'Frau']].map(([v,n])=>`<button type="button" class="tm-chip" id="ein-w-${v}" aria-pressed="${(EIN.w?1:0)===v}" onclick="EIN.w=${v};einstiegZeigen('ein-w-${v}')">${n}</button>`).join('')}</div>
      <div class="ein-mk"><span>Alter</span><button type="button" class="rund klein" id="mk-alter-z" onclick="einMerkmal('alter',-1)" aria-label="Alter: jünger">◀</button><b>${a.alter} Jahre</b><button type="button" class="rund klein" id="mk-alter-v" onclick="einMerkmal('alter',1)" aria-label="Alter: älter">▶</button></div>
      <div class="ein-mk ein-mk-frei"><span>Hautton</span><div class="ein-haut" role="group" aria-label="Hautton, links hell, rechts dunkel">${EIN_HAUT.map((x,i)=>`<button type="button" class="ein-hf" id="ein-h-${i}" style="background:${AUSSEHEN.haut[x]}" aria-pressed="${a.h===i}" aria-label="Hautton ${i+1} von ${nH}${i===0?', am hellsten':i===nH-1?', am dunkelsten':''}" onclick="einMerkmal('h',${i})"${einTr()&&!einHautDa(EIN.w?'w':'m',einStufe(a.alter)).includes(i)?' disabled':''}></button>`).join('')}</div></div>
      ${L.length>1?`<div class="ein-mk ein-mk-frei"><span>Bild</span><div class="ein-bilder" role="group" aria-label="Bild wählen">${L.map((x,j)=>`<button type="button" class="ein-b" id="ein-b-${j}" aria-pressed="${x===id}" aria-label="Bild ${j+1} von ${L.length}" onclick="einBildWahl(${j})">${gesichtBild(x,46,'#2e9e57',null)}</button>`).join('')}</div></div>`:''}
      <button type="button" id="gs-wurf" onclick="einMerkmalWurf()">🎲 Zufall</button></div></div>`;} /* kein „Ton 4“ als Text, kein Bart, keine Frisur (K35f §3.1) */
  else if(s===3){weiter=EIN.club!=null;if(EIN.liga!==1&&EIN.liga!==2)EIN.liga=EIN.club!=null&&VEREINE[EIN.club].liga===2?2:1;const lg=EIN.liga; /* Reiter je Liga, Karte rechts in fester Größe (K35f W5f2): kein Scrollen, kein Springen */
    inhalt=`<h2 class="ein-frage" id="ein-frage" tabindex="-1">Welcher Verein?</h2><div class="ein-vwahl"><div class="ein-vlinks">
      <div class="ein-reiter" role="tablist" aria-label="Liga">${[1,2].map(l=>`<button type="button" role="tab" id="ein-lg-${l}" aria-selected="${l===lg}" aria-controls="ein-vliste" tabindex="${l===lg?0:-1}" onclick="einLiga(${l},1)" onkeydown="einLigaTaste(event)">${l}. Bundesliga</button>`).join('')}</div>
      <div class="ein-vereine" id="ein-vliste" role="tabpanel" aria-labelledby="ein-lg-${lg}">${VEREINE.map((c,i)=>[c,i]).filter(([c])=>c.liga===lg).map(([c,i])=>`<button type="button" class="ein-verein${EIN.club===i?' an':''}" id="v-${c.kurz}" data-verein="${c.kurz}" aria-pressed="${EIN.club===i}" onclick="EIN.club=${i};einstiegZeigen('v-${c.kurz}')">${wappenVon(c.farbe,c.kurz,i,30)}<span>${esc(c.name).replace('Mönchengladbach','Mönchen&shy;gladbach')}</span></button>`).join('')}</div></div>
      <div class="ein-vrechts">${vereinKarte(EIN.club)}</div></div>`;}
  else if(s===4){const SW=REGELN.schwierigkeit,st=[...Object.entries(SW.stufen).map(([k,x])=>[k,x.name,x.text]),...(SW.mitwachsend?[['mitwachsend',SW.mitwachsend.name,SW.mitwachsend.text]]:[])];
    const SW_BILD={leicht:'⚽',normal:'⚽⚽',schwer:'⚽⚽⚽',mitwachsend:'📈'},SW_SATZ={leicht:'Mehr Geld, geduldiger Vorstand.',normal:'So, wie das Spiel gedacht ist.',schwer:'Weniger Geld, strengeres Ziel.',mitwachsend:'Passt sich deinem Erfolg an.'};
    const gross=(id,an,klick,n,satz,bild,tip)=>`<button type="button" class="ein-gross ein-bildk${an?' an':''}" id="${id}" aria-pressed="${an}" onclick="${klick};einstiegZeigen('${id}')" title="${esc(tip)}" aria-label="${esc(n)}: ${esc(satz)} ${esc(tip)}"><span class="ein-bk" aria-hidden="true">${bild}</span><b>${esc(n)}</b>${satz?`<small>${esc(satz)}</small>`:''}</button>`; /* Bildkarten, die Folgen im Hinweis (K35d N49) */
    inhalt=`<h2 class="ein-frage" id="ein-frage" tabindex="-1">Wie willst du spielen?</h2><h3>Schwierigkeit</h3><div class="ein-wahl" role="group" aria-label="Schwierigkeit">${st.map(([k,n,t])=>gross('st-'+k,EIN.stufe===k,`EIN.stufe='${k}'`,n,'',SW_BILD[k]||'⚽',SW_SATZ[k]||t) /* ohne Untertitel, der kurze Satz nur beim Überfahren (Test 5 N130) */).join('')}</div>
    <h3>Einstieg</h3><div class="ein-wahl" role="group" aria-label="Einstieg">${gross('ln-1',EIN.lern===1,'EIN.lern=1','Mit Lernstufen','Schritt für Schritt, empfohlen.','🪜','Du beginnst mit Aufstellung und Spiel, der Trainerstab macht den Rest. Mit jeder Lizenz kommt mehr dazu.')}${gross('ln-0',EIN.lern===0,'EIN.lern=0','Alles frei','Alles liegt sofort bei dir.','🔓','Jede Entscheidung liegt von Anfang an bei dir.')}</div>
    <details class="ein-mehr"><summary>Mehr</summary><label style="margin-top:8px">Startwert für den Zufall (Seed, leer = zufällig) <input id="seed" inputmode="numeric" placeholder="zum Beispiel 12345" value="${esc(EIN.seed)}" oninput="EIN.seed=this.value"></label></details>`;}
  app.innerHTML=`<div class="start einstieg${s===3?' ein-breit':''}">${kopf}<section class="card ein-karte">${inhalt}<div class="row ein-nav"><button type="button" class="go" id="weiter" onclick="einstiegWeiter()"${weiter?'':' disabled'}>${s===4?`<svg class="pfeife" viewBox="0 0 40 24" aria-hidden="true"><circle cx="13" cy="13" r="9" fill="#e9eef3" stroke="#23314a" stroke-width="2.5"/><path d="M20 8h17v8H20" fill="#e9eef3" stroke="#23314a" stroke-width="2.5" stroke-linejoin="round"/><circle cx="13" cy="13" r="3" fill="#23314a"/><path d="M8 4l-3-3M13 3V0M18 4l3-3" stroke="#23314a" stroke-width="2" stroke-linecap="round"/></svg> Anpfiff!`:'Weiter ▶'}</button></div></section></div>`;
  const f=document.getElementById(fokus||(s===1?'mgr-vor':'ein-frage'));if(f)f.focus();} /* nach „Weiter“ steht der Fokus auf der Frage, nicht im Leeren (Prüfung HN10) */
// Kopf einer Zeitungsseite (K35d N52 „Die Zeitung darf ruhig nach Zeitung aussehen“): Titel in Fraktur, Ausgabe, Datum und Preis zwischen Linien
function ztKopf(d,nr){return`<header class="zt-kopf"><div class="zt-ohr"><span>Sport</span><span>Ausgabe Nr. ${nr}</span></div><b class="zt-name">Flutlicht-Kurier</b>
  <div class="zt-zeile"><span>${WTL[d.getUTCDay()]}, ${d.getUTCDate()}. ${BA_MONATE[d.getUTCMonth()]} ${d.getUTCFullYear()}</span><span>Unabhängig seit 1949</span><span>2,20 €</span></div></header>`;}
// Zeitung nach dem Aufbau der Welt (K35c W5c1, N4; Look als Zeitung K35d N52): Schlagzeile mit dem Saisonziel in Worten, Pressefoto (Gesicht vor der Sponsorenwand, im Druckraster), zwei Spalten
function geschichteZeigen(){const t=myT(),c=VEREINE[S.my]||{},z=zielKurz(t.lg,S.target,c.vor),pr=typeof praesidentName==='function'?praesidentName(t):'',sp=S.teams.filter(x=>x.lg===t.lg).length;
  const lage=c.vor==='ab'?'Nach dem Abstieg soll es schnell wieder nach oben gehen.':c.vor==='auf'?'Nach dem Aufstieg zählt vor allem eins: drinbleiben.':t.expPos<=3?'Die Ansprüche sind hoch, die Fans träumen von mehr.':t.expPos>sp-5?'Es wird ein harter Kampf, aber das Umfeld steht hinter dem neuen Trainerteam.':'Ruhe, Entwicklung und eine Saison ohne Sorgen: Das ist der Auftrag.';
  const d=datumVon(S.tag),nr=Math.floor((d-Date.UTC(d.getUTCFullYear(),0,0))/864e5);
  app.innerHTML=`<div class="start einstieg"><article class="zeitung" lang="de" aria-label="Zeitungsmeldung zu deinem Antritt">${ztKopf(d,nr)}
    <p class="zt-dach">Trainerwechsel</p><h1 class="zt-titel">${esc(last(S.mgr))} ${esc((ZIEL_SATZ[z]||'soll {v} durch die Saison führen').replace('mit {v}',mitVerein('mit',t.name)).replace('{v}',mitVerein('akk',t.name)))}</h1>
    <div class="zt-lauf"><figure class="zt-foto"><div class="zt-wand" aria-hidden="true">${Array.from({length:18},()=>wappen(S.my,26)).join('')}</div><div class="zt-person">${trainerGesicht(150)}</div><div class="zt-tisch" aria-hidden="true"><span>🎤</span><span>🎤</span></div>
      <figcaption>${esc(S.mgr)} bei der Vorstellung im Stadion. Foto: Kurier</figcaption></figure>
    <div class="zt-spalten"><p class="zt-text">${vereinArtikel(t.name).art==='pl'?`Die ${esc(t.name)} haben`:`${esc(mitVerein('Nom',t.name))} hat`} ${S.mgrW?'eine neue Cheftrainerin':'einen neuen Cheftrainer'}: ${esc(S.mgr)} übernimmt zur Saison ${S.season}/${String((S.season+1)%100).padStart(2,'0')}. ${lage}${pr?` „Wir sind überzeugt, dass das passt“, sagt Präsident ${esc(pr)}.`:''}</p>
    <p class="zt-ziel">Das genaue Saisonziel will der Vorstand gleich nach der Vorstellung mit ${esc(last(S.mgr))} besprechen.</p></div></div></article>
    <button type="button" class="go" id="losgehts" onclick="TAB='buero';render();window.scrollTo(0,0);aufgehenZeigen()">Los geht’s: ab ins Büro ▶</button></div>`;
  const b=document.getElementById('losgehts');if(b)b.focus();}
// Startbildschirm (K35d W5d1, N44, N45, 3.12.2026, popolupo, vorläufig): das Stadion bei Nacht groß mit Logo darüber, leichter Nebel im Flutlicht,
// drei große Knöpfe (Weiterspielen, Neue Karriere, Spielstand laden). Der Text über die Datenquellen steht jetzt unter „Über das Spiel“ am Zahnrad.
// Davor läuft einmal je Programmstart das Intro-Video (js/szenen.js introZeigen).
function renderStart(){if(EIN.s>0)return einstiegZeigen();
  app.innerHTML=`<div class="start start-neu"><button type="button" class="rund einst" style="justify-self:end" onclick="menu('einst')" aria-label="Einstellungen, Schrift, Größe, Klang und Über das Spiel" title="Einstellungen">${bild('einstellungen','9 0 46 46')}</button>
  <div class="start-held">${stadionBild()}<span class="start-nebel" aria-hidden="true"></span><div class="start-titel"><h1 class="logo">Flutlicht<span>Manager</span></h1><p class="leitspruch">${esc(REGELN.darstellung.leitspruch)}</p></div></div>
  <div class="start-wahl">${hasSave()?`<button type="button" class="go start-k" onclick="loadLocal()"><span aria-hidden="true">▶</span>Weiterspielen</button>`:''}<button type="button" class="go start-k${hasSave()?' zweit':''}" id="neu" onclick="einstieg(1)"><span aria-hidden="true">⚽</span>Neue Karriere</button>
  <details class="start-laden"><summary class="start-k"><span aria-hidden="true">📂</span>Spielstand laden</summary><div class="card"><div class="row">${plaetze().length?'<button type="button" onclick="spLadenFenster()">Gespeicherte Spielstände …</button>':''}<button type="button" onclick="dateiWaehlen()">Datei importieren …</button>${dateiFeld()}</div><details class="sp-erweitert"><summary>Erweitert</summary><textarea id="imp" placeholder="Code hier einfügen" aria-label="Code eines Spielstands" style="margin-top:8px"></textarea><div class="row" style="margin-top:8px"><button type="button" onclick="importSave()">Code laden</button></div></details></div></details></div>
  <p class="tagline">1. bis 3. Liga · DFB-Pokal · Transfers · Stadion · Vorstand</p></div>`;}
// Spielstände älterer Testversionen passen nicht mehr und werden gelöscht
try{REGELN.spielstand.alteSchluessel.forEach(k=>localStorage.removeItem(k));}catch(e){}
themaAnwenden(themaLesen()); // Darstellung je Gerät (K35b §13.3, W5b), vor dem ersten Zeichnen
function loadLocal(){let fertig=false;
  try{const s=speicherLesen(REGELN.spielstand.schluessel);if(!s)return;const d=JSON.parse(s);spielstandHeben(d);const f=spielstandFehler(d,'auto');if(f){toast(f);return;} /* Prüfung JJ3: eigene Meldung für neuere Stände */
    S=d;standGewechselt();delete S.stabT;STAB_IX=null;reindex();verhUmstellen();k23cUmstellen();mitgliederUmstellen();vertragUmstellen();erinnerungenUmstellen();auftaktUmstellen();experimenteAnwenden();fertig=true;}
  // Prüfung JJ2, JK1: Scheitert der Aufbau, bleibt kein halber Stand in S (ein späteres save() hätte den automatischen Stand damit überschrieben)
  catch(e){S=null;STAB_IX=null;PIX=new Map();try{closeOv();renderStart();}catch(e2){}toast('Spielstand konnte nicht geladen werden.');return;}
  if(!fertig)return;
  // Der Stand ist vollständig: Scheitert erst das Anzeigen oder ein Schritt danach, bleibt er (wie beim Laden eines Platzes)
  try{TAB='buero';render();window.scrollTo(0,0);if(S.karriereEnde&&typeof karriereAbschluss==='function')karriereAbschluss(true);else if(S.live)liveFortsetzen();else if(S.auf&&S.auf.length)aufgehenZeigen();else if(S.tour&&typeof tourNachLaden==='function')tourNachLaden();} /* beendete Karriere: Abschlussseite (K35d-karriere §5) */
  catch(e){try{if(LIVE){clearInterval(LIVE.timer);LIVE=null;if(typeof atmoStop==='function')atmoStop(true);if(typeof fansStop==='function')fansStop();}closeOv();render();}catch(e2){} /* Prüfung JL3: kein halbes Live-Fenster ohne Ausweg */
    toast('Der Spielstand ist geladen, beim Anzeigen ging aber etwas schief.');}}
function newGame(){const id=EIN.club!=null?EIN.club:Math.max(0,VEREINE.findIndex(c=>c.kurz==='SCF')),name=String(EIN.name||'Trainer').trim().slice(0,40)||'Trainer'; /* gleiche Grenze wie im Einstieg, sonst fehlte das Ende des Nachnamens (Prüfung HX5) */ // Werte aus dem Einstieg (K35c W5c1)
  const se=String(EIN.seed||'').trim(),seed=/^\d+$/.test(se)?(+se)>>>0:neuerSeed();if(typeof musikStop==='function')musikStop(); /* die Zeitung kommt ohne render: Titelmusik hier ausblenden (W5c9) */
  buildWorld(seed);S.my=id;S.mgr=name;S.mgrGs=EIN.gs||0;if(EIN.aus){S.mgrAus=einAus(einMerkmale());S.mgrW=EIN.w?1:0;S.mgrAlter=EIN.aus.alter;const b=einBild();if(b)S.mgrBild=b;} /* Aussehen aus dem Einstieg (K35d N47), seit K35f W5f1 das gewählte Bild */stufeAnwenden(EIN.stufe||REGELN.schwierigkeit.standard,EIN.lern==null?RLZ.start:EIN.lern===1);statS();presseS().antritt=1; // Statistik ab Spielbeginn, erste Station des Trainers (K34, U13), Antrittspressekonferenz (K29, U17a)
  S.trust=Math.max(S.trust,RV.neuerTrainer); // „er hat dich gerade geholt“ (K35c N6)
  // Lernstufen (K36): gesperrte Bereiche führt der Trainerstab, deshalb vor den Sponsorangeboten anlegen
  lizenzStart(EIN.lern==null?RLZ.start:EIN.lern===1);sponsOffers();S.lineup=bestXI(id,myT().form);vertragNeu(id);privatS();privatMonat(); /* Privatkonto mit Erspartem (K35d-karriere §4), dazu das Juli-Gehalt (Prüfung IB1) */ /* Trainervertrag (K28 §5.5, U12g), nach der ersten Station */
  // Erster Tag (K35c W5c2, N5, Wunsch des Nutzers 1.12.): höchstens drei Meldungen, sie gehen nacheinander auf und werden weggeklickt (aufgehenZeigen in js/fenster.js).
  // Was der Trainerstab beim Start schon erledigt hat (Werbeverträge, Sponsor), kommt gesammelt als eine Meldung mit Liste; doppelte Sponsormeldungen fallen weg.
  const stabL=S.news.splice(0).map(x=>x.t).reverse(),firma=t=>(/:\s*([^:(]+?)\.?$/.exec(t)||[])[1];
  const stabListe=stabL.filter((t,i)=>{const f=firma(t);return!f||!stabL.some((u,j)=>j!==i&&u.length>t.length&&u.includes(f));});
  S.newsZ=0;const coX=stabVon(id,'co')[0]||{},co=coX.n,coR=coX.w?'Co-Trainerin':'Co-Trainer'; /* Co-Trainerin (Prüfung ID12) */
  // Seit K35d (N53, N54, N57): Der Präsident begrüßt dich im Gespräch und nennt nur ungefähr, was er erwartet; das Ziel kommt im Zielgespräch. Der Co-Trainer stellt sich vor.
  // Danach die Frage nach der Tour zum Mitmachen (js/tour.js). Vor dem Start ist nichts unterschrieben (N56).
  const pn=praesidentName(myT()),grob=ERWARTUNG_GROB[zielKurz(myT().lg,S.target,(VEREINE[id]||{}).vor)]||'eine ordentliche Saison';
  // Einstieg kürzer (K35g W5g2, Lauf 40: 19 Klicks bis ins Büro): Der Präsident begrüßt dich im Zielgespräch, das nach der Zeitung von selbst aufgeht. Kein eigenes Fenster mehr.
  S.zgGruss=`Willkommen ${mitVerein('bei',myT().name)}, ${name}! Wir erwarten${grob.startsWith('dass')?',':''} ${grob}.`; /* steht im Zielgespräch als erster Satz (W5g2): Begrüßung und Ziel in einem Fenster */
  if(stabListe.length)news(`Der Trainerstab hat zum Start schon erledigt: ${stabListe.join(' ')}`);
  news(`Präsident ${pn} begrüßt dich und bespricht mit dir das Saisonziel.`,'good');
  // Co-Trainer und Trainerstab stehen in den Meldungen, die Tour startet über ❓ oben rechts (W5g2): im Einstieg nur noch der Präsident
  news(`${coR}${co?' '+co:''}: Schön, dass du da bist, Boss! Ich hab mich schon um die Trainingspläne für die Vorbereitung gekümmert. Soll ich dir alles zeigen? Klick oben rechts auf ❓.`);
  S.einst=S.einst||{aus:{}};S.einst.testLive=1;S.leben={tote:[],start:S.season}; /* Lebensgeschichte ab Spielstart (K45) */ /* Testspiele live ab Werk (Test 7 N184: „Es fangen keine Freundschaftsspiele an?“); ausschaltbar unter Training › Testspiele */
  experimenteAnwenden();save();EIN.s=0;TAB='buero';geschichteZeigen();window.scrollTo(0,0);} /* neue Regeln nach dem Spielstand (K02a): ein neues Spiel beginnt ohne; erst die Zeitung (K35c W5c1), dann das Büro, oben anfangen (Alpha-Check AC4) */

// Neue Regeln ausprobieren (K02a): experimenteAnwenden und Co. stehen seit Prüfung FN1 in js/fenster.js, weil der Test-Simulator start.js nicht lädt.

// Test- und Fehlersuch-Zugang
window.FM={get S(){return S;},buildWorld,weiter,sommerpause,tagesSpiele,meinSpiel,heuteMeinSpiel,seasonEnd,newSeason,takeJob,render,V,tab,table};
// Start, mit Erhalt des Spielstands bei Live-Updates
try{window.claude?.hot?.snapshot?.(()=>({S,TAB}));}catch(e){}
function start(d){if(d&&d.S)spielstandHeben(d.S);if(d&&d.S&&d.S.v===REGELN.spielstand.version){S=d.S;standGewechselt();TAB=d.TAB||'buero';reindex();verhUmstellen();k23cUmstellen();mitgliederUmstellen();vertragUmstellen();erinnerungenUmstellen();auftaktUmstellen();experimenteAnwenden();}render();if(S&&S.live)liveFortsetzen();else if(S&&S.auf&&S.auf.length)aufgehenZeigen();else if(S&&S.tour&&typeof tourNachLaden==='function')tourNachLaden();else if(!S&&typeof introZeigen==='function')introZeigen();} /* Intro-Video vor dem Startbildschirm (W5d1, N45) */
try{window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});}catch(e){start({});}
