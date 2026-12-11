// Tour mit dem Co-Trainer (K35d N57, Leitlinie 11 „Lernen durch Tun“, 3.12.2026, popolupo, vorläufig): Jeder Schritt zeigt mit einem Rahmen und einer Sprechblase
// auf eine Stelle und wartet, bis du dort klickst. Im Spielstand: S.tour={i} (aktueller Schritt). „Tour beenden“ geht jederzeit, am Zahnrad startet sie neu.
// Ersetzt die fünf Lesefenster der Führung aus K35c W5c2. Meldungen aus dem Spiel über tourMeldung: spieler, aufstellung, sponsor, tag.
// Seit K35f W5f3 (N107 bis N109, 5.12.2026, popolupo, vorläufig): Scheinwerfer (alles außer dem Ziel abgedunkelt, nur das Ziel klickbar), eine Handlung je Schritt
// ohne Fingersymbol (Test 5 N132), mit Grund (N134), nur ein kleines ✕ zum Beenden, die Aufstellung in zwei Schritten, nach jedem Schritt kurz „✓ Gut!“, und kein Schritt öffnet von selbst ein Fenster.
const TOUR_GUT_MS=1000,TOUR_V=2;let TOUR_GUT=null,TOUR_GUT_AB=0; // „✓ Gut!“ so lange, dann der nächste Schritt; TOUR_GUT ist der erledigte Schritt, TOUR_GUT_AB der Beginn der sichtbaren Zeit (nicht im Spielstand, damit nichts hängen bleibt)
const tourNav=id=>TAB==='buero'?`.bk[data-nav="${id}"]`:`.schnell [data-nav="${id}"]`; // Kachel im Büro, sonst die Schnellwahl im Kopf der Ansicht
const tourSichtbar=sel=>{if(typeof document==='undefined'||!document.querySelector)return false;const e=document.querySelector(sel);return!!e&&!!e.getClientRects&&e.getClientRects().length>0;};
const tourZumBuero=id=>{if(TAB!=='buero'&&!tourSichtbar(`.schnell [data-nav="${id}"]`))tab('buero');}; // unter 900 px ist die Schnellwahl ausgeblendet: dann zur Kachel im Büro (Prüfung IG2)
const tourGesperrt=id=>{if(typeof kwKacheln!=='function'||typeof kwSperre!=='function')return false;const k=kwKacheln().find(x=>x.id===id);return!!k&&!!kwSperre(k);};
const tourFremd=()=>typeof ovEl!=='undefined'&&!!ovEl&&!!ovEl.innerHTML&&!!ovEl.innerHTML.trim();
const tourSpPost=()=>(TAB==='post'||TAB==='sponsoren')&&tourSichtbar('main .sp-wahl'); /* auch auf der Seite Sponsoren (Test 5 N136) */ // Trikotsponsor als Karte in der Post (mit Lernstufen ist die Kachel Sponsoren gesperrt)
const tourDlg=k=>typeof ovEl!=='undefined'&&!!ovEl&&!!ovEl.querySelector&&!!ovEl.querySelector(`.ev-dlg[data-ev="${k}"]`);
const tourKap=()=>{const k=PIX.get(myT().kap);return k&&k.team===S.my?k:squad(S.my)[0];};
// Die Schritte: t ist der Text der Blase (auch als Funktion, wenn er vom Stand abhängt), ziel der Selektor, vorher wechselt höchstens die Ansicht (öffnet kein Fenster),
// fertig sagt, ob die Handlung getan ist (auch mit der Meldung aus dem Spiel), knopf ist ein eigener Knopf in der Blase (nur zum Lesen).
function tourSchritte(){const lz=!!(S.lizenz&&S.lizenz.an),k=tourKap(),kap=!!k&&k.id===myT().kap;return[
  {t:'Erst mal der Kader: Da siehst du, wer fit ist und wer in Form. Klick auf Kader.',ziel:()=>tourNav('kader'),vorher:()=>tourZumBuero('kader'),fertig:()=>TAB==='kader'},
  {t:`Klick auf ${k?k.n:'einen Spieler'}${kap?', unseren Kapitän':''}. Achte auf Form und Frische: Ein Spieler in Form bringt mehr als einer, der nur stark ist.`,ziel:()=>k?`.kd-liste tr[data-pid="${k.id}"]`:'.kd-liste tr',vorher:()=>{if(TAB!=='kader')tab('kader');},fertig:e=>e==='spieler'},
  {t:'Jetzt die Aufstellung: Da legst du fest, wer am Samstag spielt. Klick auf Aufstellung.',ziel:()=>tourNav('aufstellung'),vorher:()=>tourZumBuero('aufstellung'),fertig:()=>TAB==='aufst'}, /* 3a: erst die Kachel (N108) */
  {t:'Hol einen Spieler von der Bank in die Startelf: Zieh ihn auf eine Position. Nimm am besten einen, der gerade gut spielt. Gelb oder Rot heißt, er spielt dort nicht auf seiner Position.',ziel:'.as-liste',vorher:()=>{if(TAB!=='aufst')tab('aufst');},
    fertig:e=>e==='aufstellung'||(typeof frei==='function'&&!frei('aufstellung'))}, /* 3b: das Wort „Platz“ fällt weg; ohne freie Aufstellung (Lernstufe) übersprungen */
  {t:()=>tourDlg('sponsor')||tourSpPost()?'Der Verein braucht Geld: Such dir einen Trikotsponsor aus.':tourGesperrt('sponsoren')?'Der Verein braucht einen Trikotsponsor. Das Angebot liegt in der Post: Klick drauf.':'Der Verein braucht einen Trikotsponsor. Klick auf Sponsoren.',
    ziel:()=>tourDlg('sponsor')?'.ev-dlg .opts':tourSpPost()?'main .sp-wahl':tourGesperrt('sponsoren')?'header .postk':tourNav('sponsoren'),
    vorher:()=>{if(!tourGesperrt('sponsoren'))tourZumBuero('sponsoren');},fertig:()=>!S.sponsOffers||(typeof frei==='function'&&!frei('sponsor'))}, /* auf einer Lizenz, auf der du nicht wählen darfst, fällt der Schritt weg (Test 5 N137) */ /* der Spieler öffnet das Fenster selbst (N109); mit Lernstufen ist die Kachel gesperrt, dann über die Post im Kopf (Prüfung IG1) */
  {t:lz?'Auf deiner Trainerkarte steht, wie du zur C-Lizenz kommst. Bis dahin kümmere ich mich um den Rest. Klick drauf.':'Auf deiner Trainerkarte steht deine Laufbahn. Klick drauf.',
    ziel:'.trainer',vorher:()=>{if(S.tour)S.tour.lz=0;if(TAB!=='buero')tab('buero');},knopf:'Verstanden',fertig:()=>!!(S.tour&&S.tour.lz)&&!(typeof ovEl!=='undefined'&&ovEl&&ovEl.innerHTML&&ovEl.innerHTML.trim())} /* Hauptquest angesehen und wieder zu (Lauf 37, T37.3; Prüfung IA3) */,
  {t:()=>tourDlg('zielgespraech')||TAB==='vorstand'?'Sag dem Präsidenten, was du vom Saisonziel hältst.':'Der Präsident will mit dir über das Saisonziel reden. Klick auf Vorstand.', /* das Zielgespräch steht auf der Seite des Vorstands */
    ziel:()=>tourDlg('zielgespraech')?'.ev-dlg':TAB==='vorstand'?'main .card.zg':tourNav('vorstand'),vorher:()=>{if(TAB!=='buero'&&TAB!=='vorstand')tab('buero');},fertig:()=>typeof zgOffen!=='function'||!zgOffen()},
  {t:'Das war’s fürs Erste. Klick auf Weiter: Das Spiel läuft dann bis zum nächsten Termin.',ziel:'header .go',vorher:()=>{if(TAB!=='buero')tab('buero');},fertig:e=>e==='tag'}];}
function tourStarten(){if(!S)return;closeOv();TOUR_GUT=null;S.tour={i:0,v:TOUR_V};tourSchrittBeginn();} /* v: Fassung der Schritte, eine Tour aus einem älteren Spielstand endet (Prüfung IG6) */
// Nach dem Laden: den Schritt neu beginnen, damit die Ansicht stimmt (Laden öffnet immer das Büro)
function tourNachLaden(){if(!S||!S.tour)return false;if(S.tour.v!==TOUR_V){delete S.tour;return false;}TOUR_GUT=null;tourSchrittBeginn();return true;}
function tourEnde(gut){TOUR_GUT=null;tourEntfernen();if(!S||!S.tour)return;delete S.tour;save();if(gut)toast('Gut gemacht, Boss! Den Rest findest du selbst.');}
function tourEntfernen(){if(typeof document==='undefined'||!document.querySelectorAll)return;['tour','tour-schleier'].forEach(id=>{const b=document.getElementById(id);if(b&&b.remove)b.remove();});document.querySelectorAll('.tour-ziel').forEach(e=>e.classList.remove('tour-ziel'));}
function tourSchrittBeginn(){if(!S||!S.tour)return;const s=tourSchritte()[S.tour.i];if(!s){tourEnde(true);return;}if(s.fertig&&s.fertig()){tourWeiter();return;}save();if(s.vorher)s.vorher();render();tourZeichnen();}
function tourWeiter(){if(!S||!S.tour)return;TOUR_GUT=null;S.tour.i++;tourSchrittBeginn();}
// Erledigt: kurz „✓ Gut!“, erst danach der nächste Schritt, also nach dem Ablegen und dem Neuzeichnen (N109). Nur einmal je Schritt (Prüfung HT1).
const tourBald=()=>{if(!S||!S.tour||TOUR_GUT===S.tour.i)return;const i=S.tour.i;TOUR_GUT=i;TOUR_GUT_AB=0;
  if(typeof document==='undefined'||!document.body){setTimeout(()=>{if(S&&S.tour&&S.tour.i===i&&TOUR_GUT===i)tourWeiter();},0);return;}tourZeichnen();};
// Die Zeit für „✓ Gut!“ läuft erst, wenn kein Fenster mehr darüber liegt (etwa das Ergebnis einer Entscheidung), sonst sähe man es nie (Prüfung IG5)
function tourGutUhr(){if(!S||!S.tour)return;const i=S.tour.i;if(tourFremd()){TOUR_GUT_AB=0;return;}if(TOUR_GUT_AB)return;const ab=TOUR_GUT_AB=Date.now();
  setTimeout(()=>{if(S&&S.tour&&S.tour.i===i&&TOUR_GUT===i&&TOUR_GUT_AB===ab&&!tourFremd())tourWeiter();},TOUR_GUT_MS);}
function tourMeldung(e){if(!S||!S.tour)return;const s=tourSchritte()[S.tour.i];if(s&&s.fertig&&s.fertig(e))tourBald();}
// Der Tag geht weiter (weiterUI): Die Tour endet, im letzten Schritt mit Lob. Sonst hielte sie die Ereignisse wochenlang zurück (Prüfung HU5).
function tourTag(){if(!S||!S.tour)return;const fertig=S.tour.i>=tourSchritte().length-1;tourEnde(fertig);if(!fertig)toast('Tour beendet. In den Einstellungen startest du sie neu.');}
// Nach jedem Zeichnen und jedem Fenster (render, ov): Rahmen um das Ziel, Sprechblase daneben. Gilt die Bedingung schon, geht es weiter.
function tourZeichnen(){if(typeof document==='undefined'||!document.body||!document.querySelectorAll)return;if(!S||!S.tour){tourEntfernen();return;}if(S.tour.v!==TOUR_V){delete S.tour;tourEntfernen();return;}const s=tourSchritte()[S.tour.i];if(!s)return;
  const gut=TOUR_GUT===S.tour.i;if(!gut&&s.fertig&&s.fertig()){tourBald();return;}
  document.querySelectorAll('.tour-ziel').forEach(e=>e.classList.remove('tour-ziel'));
  const sel=gut?null:typeof s.ziel==='function'?s.ziel():s.ziel;let z=sel&&document.querySelector(sel);if(z&&!(z.getClientRects&&z.getClientRects().length))z=null; /* ausgeblendet zählt nicht als Ziel (Prüfung IG2) */if(z&&z.classList)z.classList.add('tour-ziel');
  let b=document.getElementById('tour'),sch=document.getElementById('tour-schleier');
  if(!sch||!sch.isConnected){sch=document.createElement('div');sch.id='tour-schleier';sch.className='tour-schleier';sch.setAttribute('aria-hidden','true');document.body.appendChild(sch);}
  {const fremd=typeof ovEl!=='undefined'&&ovEl&&ovEl.innerHTML&&ovEl.innerHTML.trim()&&!(z&&ovEl.contains&&ovEl.contains(z));if(fremd){if(b)b.style.display='none';sch.hidden=true;if(gut)TOUR_GUT_AB=0;return;}if(b)b.style.display='';} /* über einem fremden Fenster weichen Blase und Scheinwerfer (T37.3) */
  if(!b||!b.isConnected){b=document.createElement('div');b.id='tour';b.setAttribute('role','dialog');b.setAttribute('aria-label','Tour mit dem Co-Trainer');document.body.appendChild(b);}
  const co=stabVon(S.my,'co')[0],n=tourSchritte().length,t=typeof s.t==='function'?s.t():s.t;
  b.innerHTML=`<div class="tour-kopf">${co?gesicht({n:co.n,nat:'GER',age:co.age||45,team:S.my,w:co.w,laune:0.6},44):''}<small>Tour, Schritt ${S.tour.i+1} von ${n}</small><button type="button" class="x tour-x" onclick="tourEnde()" aria-label="Tour beenden" title="Tour beenden">✕</button></div>
    <p aria-live="polite"${gut?' class="tour-gut"':''}>${gut?'✓ Gut!':esc(t)}</p>${s.knopf&&!gut?`<div class="row"><button type="button" class="go" onclick="tourWeiter()">${esc(s.knopf)}</button></div>`:''}`; /* nur ✕ zum Beenden, kein „Schritt überspringen“ (N107, K35e R2) */
  if(z&&z.getBoundingClientRect){const r=z.getBoundingClientRect(),H=window.innerHeight||720;if(r.bottom<0||r.top>H)try{z.scrollIntoView({block:'center'});}catch(e){}}
  tourLage();if(gut)tourGutUhr();}
// Blase neben dem Ziel mit Pfeil (unter, über, rechts oder links, wo sie ganz hinpasst), der Scheinwerfer liegt genau über dem Ziel. Auch beim Rollen und bei neuer Fenstergröße.
function tourLage(){if(typeof document==='undefined'||!document.getElementById)return;const b=document.getElementById('tour'),sch=document.getElementById('tour-schleier'),z=document.querySelector('.tour-ziel');if(!b||b.style.display==='none')return;
  const W=window.innerWidth||1280,H=window.innerHeight||720,bw=b.offsetWidth||330,bh=b.offsetHeight||150,r=z&&z.getBoundingClientRect?z.getBoundingClientRect():null,m=16;
  if(sch){if(r){sch.hidden=false;sch.style.left=Math.round(r.left-6)+'px';sch.style.top=Math.round(r.top-6)+'px';sch.style.width=Math.round(r.width+12)+'px';sch.style.height=Math.round(r.height+12)+'px';}else sch.hidden=true;}
  let x=W-bw-24,y=H-bh-24,p='';
  if(r){const cx=r.left+r.width/2,cy=r.top+r.height/2,hx=Math.min(Math.max(12,cx-bw/2),W-bw-12),vy=Math.min(Math.max(12,cy-bh/2),H-bh-12);
    if(r.bottom+m+bh<=H-8){x=hx;y=r.bottom+m;p='unten';}else if(r.top-m-bh>=8){x=hx;y=r.top-m-bh;p='oben';}
    else if(r.right+m+bw<=W-8){x=r.right+m;y=vy;p='rechts';}else if(r.left-m-bw>=8){x=r.left-m-bw;y=vy;p='links';}else{x=W-bw-16;y=H-bh-16;}
    b.style.setProperty('--pfeil',Math.round(p==='rechts'||p==='links'?Math.min(Math.max(20,cy-y),bh-20):Math.min(Math.max(20,cx-x),bw-20))+'px');}
  b.style.left=Math.round(x)+'px';b.style.top=Math.round(y)+'px';b.className=p?'p-'+p:'';}
// Nur das Ziel ist klickbar (N107): Klicks daneben bleiben ohne Wirkung, das Ziel winkt. Frei bleiben die Blase, offene Fenster und die Zeit für „✓ Gut!“.
function tourKlickSperre(e){if(!e||!e.isTrusted||!S||!S.tour||TOUR_GUT!=null||typeof document==='undefined')return; /* nur echte Klicks: Klicks aus dem Code (Download, Dateiwahl) laufen weiter */const z=document.querySelector('.tour-ziel'),t=e.target;if(!z||!t||!t.closest)return;
  if(z.contains(t)||t.closest('#tour')||(typeof ovEl!=='undefined'&&ovEl&&ovEl.contains&&ovEl.contains(t)))return;
  e.preventDefault();e.stopPropagation();z.classList.remove('tour-wink');void z.offsetWidth;z.classList.add('tour-wink');}
if(typeof document!=='undefined'&&document.addEventListener&&typeof window!=='undefined'&&window.addEventListener){document.addEventListener('click',tourKlickSperre,true);
  const lage=()=>{if(S&&S.tour)tourLage();};window.addEventListener('scroll',lage,{passive:true,capture:true});window.addEventListener('resize',lage);}
// Begrüßung durch den Präsidenten als kurzes Gespräch (K35d N53): Antworten zum Anklicken wirken leicht auf das Vertrauen, sein Gesicht folgt der Laune.
// Der Eintrag in S.auf hat dialog:[{sagt, antworten:[[du, Wirkung, seine Antwort]]}], s (Schritt), antw (deine Wahl), laune.
function begruessungAntwort(k){const m=S&&S.auf&&S.auf[0];if(!m||!m.dialog||m.antw!=null)return;const a=m.dialog[m.s||0].antworten[k];if(!a)return;
  m.antw=k;S.trust=clamp(S.trust+a[1],0,100);m.laune=clamp((m.laune!=null?m.laune:0.4)+a[1]*0.35,-1,1);save();aufgehenZeigen();}
function begruessungWeiter(){const m=S&&S.auf&&S.auf[0];if(!m)return;if(m.dialog&&m.antw!=null&&(m.s||0)+1<m.dialog.length){m.s=(m.s||0)+1;m.antw=null;save();aufgehenZeigen();return;}aufgehenWeiter();}
// Co-Trainer stellt sich vor (K35d N54): zwei Stärken und eine Schwäche, fest aus dem Namen, dazu seine Qualität
const CO_STAERKEN=['Taktik','Training','Gegneranalyse','Motivation','junge Spieler','Standards','Fitness'],CO_SCHWAECHEN=['Pressearbeit','Geduld','Ordnung','Fremdsprachen','Pünktlichkeit'];
function coWerte(x){const h=hash32('co|'+x.n),n=CO_STAERKEN.length,i=h%n,j=(i+1+((h>>>4)%(n-1)))%n,w=CO_SCHWAECHEN[(h>>>8)%CO_SCHWAECHEN.length];
  return`<div class="ag-werte"><span class="tag good">✓ ${esc(CO_STAERKEN[i])}</span><span class="tag good">✓ ${esc(CO_STAERKEN[j])}</span><span class="tag bad">✗ ${esc(w)}</span><span class="tag">Qualität ${stabQText(x)}</span></div>`;}
// „Ja, zeig’s mir“ bei der Frage nach der Tour: Meldungen fertig, dann die Tour
function aufgehenTour(){if(S&&S.auf){S.auf=S.auf.filter(x=>!x.frage&&!x.tut);if(!S.auf.length){delete S.auf;delete S.aufN;}}postGelesen();save();closeOv();render();tourStarten();}
