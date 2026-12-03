// Tour mit dem Co-Trainer (K35d N57, Leitlinie 11 „Lernen durch Tun“, 3.12.2026, popolupo, vorläufig): Jeder Schritt zeigt mit einem Rahmen und einer Sprechblase
// auf eine Stelle und wartet, bis du dort klickst. Im Spielstand: S.tour={i} (aktueller Schritt). „Tour beenden“ geht jederzeit, am Zahnrad startet sie neu.
// Ersetzt die fünf Lesefenster der Führung aus K35c W5c2. Meldungen aus dem Spiel über tourMeldung: spieler, aufstellung, sponsor, tag.
const tourKap=()=>{const k=PIX.get(myT().kap);return k&&k.team===S.my?k:squad(S.my)[0];};
function tourSchritte(){const lz=!!(S.lizenz&&S.lizenz.an),k=tourKap(),kap=!!k&&k.id===myT().kap;return[
  {t:'Komm, wir schauen uns die Jungs an. Klick auf die Kachel Kader.',ziel:()=>TAB==='buero'?'.bk[data-nav="kader"]':'.schnell [data-nav="kader"]',fertig:()=>TAB==='kader'},
  {t:`Klick mal auf ${k?k.n:'einen Spieler'}${kap?', unseren Kapitän':''}.`,ziel:()=>k?`.kd-liste tr[data-pid="${k.id}"]`:'.kd-liste tr',vorher:()=>{if(TAB!=='kader')tab('kader');},fertig:e=>e==='spieler'},
  {t:'Jetzt die Aufstellung. Wer spielt am Samstag? Tausch einen aus: erst den Platz anklicken, dann den Spieler.',ziel:()=>TAB==='aufst'?'.as-liste':'.schnell [data-nav="aufstellung"]',fertig:e=>e==='aufstellung'},
  {t:'Der Verein braucht einen Trikotsponsor. Such dir einen aus.',ziel:'.ev-dlg .opts',vorher:()=>{if(S.sponsOffers)ereignisOeffnen('sponsor');},fertig:()=>!S.sponsOffers},
  {t:lz?'Du bist neu als Teamleiter. Um den Rest kümmere ich mich, bis du deine C-Lizenz hast. Auf deiner Trainerkarte siehst du, wie du hinkommst.':'Auf deiner Trainerkarte siehst du deine Laufbahn.',
    ziel:'.trainer',vorher:()=>{if(S.tour)S.tour.lz=0;closeOv();if(TAB!=='buero')tab('buero');},knopf:'Verstanden',fertig:()=>!!(S.tour&&S.tour.lz)&&!(typeof ovEl!=='undefined'&&ovEl&&ovEl.innerHTML&&ovEl.innerHTML.trim())} /* Hauptquest angesehen und wieder zu (Lauf 37, T37.3; Prüfung IA3) */,
  {t:'Alles erledigt? Dann ab zum Vorstand, er will mit dir über das Ziel reden.',ziel:'.ev-dlg',vorher:()=>{if(typeof zgOffen==='function'&&zgOffen())ereignisOeffnen('zielgespraech');},fertig:()=>typeof zgOffen!=='function'||!zgOffen()},
  {t:'Und jetzt: Tag beenden. Das Spiel läuft dann bis zum nächsten Termin.',ziel:'header .go',vorher:()=>{if(TAB!=='buero')tab('buero');},fertig:e=>e==='tag'}];}
function tourStarten(){if(!S)return;closeOv();S.tour={i:0};tourSchrittBeginn();}
function tourEnde(gut){tourEntfernen();if(!S||!S.tour)return;delete S.tour;save();if(gut)toast('Gut gemacht, Boss! Den Rest findest du selbst.');}
function tourEntfernen(){if(typeof document==='undefined'||!document.querySelectorAll)return;const b=document.getElementById('tour');if(b&&b.remove)b.remove();document.querySelectorAll('.tour-ziel').forEach(e=>e.classList.remove('tour-ziel'));}
function tourSchrittBeginn(){if(!S||!S.tour)return;const s=tourSchritte()[S.tour.i];if(!s){tourEnde(true);return;}if(s.fertig&&s.fertig()){tourWeiter();return;}save();if(s.vorher)s.vorher();render();tourZeichnen();}
function tourWeiter(){if(!S||!S.tour)return;S.tour.i++;tourSchrittBeginn();}
const tourBald=()=>{const i=S.tour.i;setTimeout(()=>{if(S&&S.tour&&S.tour.i===i)tourWeiter();},0);}; /* nur einmal je Schritt, auch wenn Meldung und Zeichnen zusammenfallen (Prüfung HT1) */
function tourMeldung(e){if(!S||!S.tour)return;const s=tourSchritte()[S.tour.i];if(s&&s.fertig&&s.fertig(e))tourBald();}
// Der Tag geht weiter (weiterUI): Die Tour endet, im letzten Schritt mit Lob. Sonst hielte sie die Ereignisse wochenlang zurück (Prüfung HU5).
function tourTag(){if(!S||!S.tour)return;const fertig=S.tour.i>=tourSchritte().length-1;tourEnde(fertig);if(!fertig)toast('Tour beendet. In den Einstellungen startest du sie neu.');}
// Nach jedem Zeichnen und jedem Fenster (render, ov): Rahmen um das Ziel, Sprechblase daneben. Gilt die Bedingung schon, geht es weiter.
function tourZeichnen(){if(typeof document==='undefined'||!document.body||!document.querySelectorAll)return;if(!S||!S.tour){tourEntfernen();return;}const s=tourSchritte()[S.tour.i];if(!s)return;
  if(s.fertig&&s.fertig()){tourBald();return;}
  document.querySelectorAll('.tour-ziel').forEach(e=>e.classList.remove('tour-ziel'));
  const sel=typeof s.ziel==='function'?s.ziel():s.ziel,z=sel&&document.querySelector(sel);if(z&&z.classList)z.classList.add('tour-ziel');
  {const fremd=typeof ovEl!=='undefined'&&ovEl&&ovEl.innerHTML&&ovEl.innerHTML.trim()&&!(z&&ovEl.contains&&ovEl.contains(z)),b0=document.getElementById('tour');if(fremd){if(b0)b0.style.display='none';return;}if(b0)b0.style.display='';} /* über einem fremden Fenster weicht die Blase (T37.3) */
  let b=document.getElementById('tour');if(!b||!b.isConnected){b=document.createElement('div');b.id='tour';b.setAttribute('role','dialog');b.setAttribute('aria-label','Tour mit dem Co-Trainer');document.body.appendChild(b);}
  const co=stabVon(S.my,'co')[0],n=tourSchritte().length;
  b.innerHTML=`<div class="tour-kopf">${co?gesicht({n:co.n,nat:'GER',age:co.age||45,team:S.my,w:co.w,laune:0.6},44):''}<small>Tour, Schritt ${S.tour.i+1} von ${n}</small></div><p aria-live="polite">${esc(s.t)}</p>
    <div class="row"><button type="button" onclick="tourEnde()">Tour beenden</button>${s.knopf?`<button type="button" class="go" onclick="tourWeiter()">${esc(s.knopf)}</button>`:`<button type="button" onclick="tourWeiter()">Schritt überspringen</button>`}</div>`;
  const r=z&&z.getBoundingClientRect?z.getBoundingClientRect():null,W=window.innerWidth||1280,H=window.innerHeight||720,bw=330,bh=b.offsetHeight||170,unten=!!r&&r.bottom+bh+16<H;
  b.style.left=Math.round(r?Math.min(Math.max(12,r.left),W-bw-12):W-bw-24)+'px';b.style.top=Math.round(r?(unten?r.bottom+12:Math.max(12,r.top-bh-12)):H-bh-24)+'px';b.classList.toggle('oben',!!r&&!unten);}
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
