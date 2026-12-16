// Ereignisse als Ereignisse (K35c W5c5, N12, 2.12.2026, popolupo, vorläufig): Was eine Entscheidung braucht, geht als Fenster mit Bild auf, sobald es ansteht,
// einmal je Anlass. „Später“ schließt es, die Entscheidung liegt dann oben in der Post und als Zeile im Posteingang des Büros. Unter der Kachelwand hängt nichts mehr.
// Die Karten selbst bleiben die alten Funktionen (zielgespraechKarte, presseKarte …), sie werden nur im Fenster oder in der Post gezeigt.
// Im Spielstand: S.evGes (je offenem Ereignis der Anlass, der schon aufgegangen ist; ältere Stände haben 1). Fällt ein Ereignis weg, wird der Schlüssel frei, das nächste geht wieder auf.
// Reine Anzeige, ohne Zufall. Kein Fenster während eines Spiels (LIVE, CONF), über einem anderen Fenster oder bei offenen Meldungen (S.auf).
function sponsorWahlKarte(){return S.sponsOffers?`<div class="card sp-wahl"><h3>Trikotsponsor wählen</h3>${vhListe('brust')}</div>`:'';} /* Tabelle mit „Verhandeln“ je Firma (K35i) */
function angeboteKarte(){return S.offers.length?`<div class="card"><h3>Angebote für deine Spieler</h3>${S.offers.map((o,i)=>{const p=PIX.get(o.pid),rest=o.bis-S.tag;return`<div class="row between" style="padding:6px 0;border-bottom:1px solid var(--rule)"><span><b>${esc(mitVerein('Nom',tn(o.tid)))}</b>${o.tid>=AV0?` <span class="dim">(${esc(gruppenName(avGruppe(avVon(o.tid))))})</span>`:''} bietet ${esc(angebotBetrag(o))} für ${esc(p.n)} (Marktwert ${fmt(value(p))}) <span class="tag ${rest<=1?'warn':''}">gilt ${rest<=0?'nur noch heute':'bis '+datumKurz(o.bis)}</span>${o.r?` <span class="dim">(nach ${o.r} von ${RTR.runden.verkauf} Runden)</span>`:''}</span><span class="row"><button onclick="acceptOffer(${i})"${lzAus('transfers')}>Annehmen</button>${o.tid<AV0&&!wvbBindet(p)?`<button onclick="acceptOffer(${i},1)"${lzAus('transfers')} title="Du bekommst ${Math.round(RTR.weiterverkauf.anteil*100)} % der Ablöse, wenn er wieder verkauft wird. Dafür zahlt der Käufer jetzt etwas weniger.">Mit ${Math.round(RTR.weiterverkauf.anteil*100)} % Weiterverkauf (${fmt(Math.round(o.amt*(1-RTR.weiterverkauf.bewertung*RTR.weiterverkauf.anteil)/1000)*1000)})</button>`:''}<button onclick="declineOffer(${i})"${lzAus('transfers')}>Ablehnen</button><input id="gf${i}" type="number" step="0.1" min="0" value="${(Math.ceil(o.amt*1.2/1e5)/10).toFixed(1)}" aria-label="Gegenforderung in Mio €" style="width:76px"${lzAus('transfers')}><button onclick="gegenAngebot(${i})"${lzAus('transfers')}>Mehr fordern</button></span></div>`;}).join('')}<p class="dim">${esc(fensterText())} Mehr fordern: Liegt deine Forderung im Rahmen des Bieters, ist der Spieler verkauft, sonst erhöht er (höchstens ${RTR.runden.verkauf} Runden).</p>${bieterKnoepfe()}</div>`:'';}
function hinweiseKarte(){const t=myT(),sq=squad(S.my),w=[];if(sq.length<18)w.push(`Nur ${sq.length} Spieler im Kader – ${frei('transfers')?'verpflichte Verstärkung':'der Verein holt Verstärkung'}.`);
  const exp=sq.filter(p=>p.ct<=1);if(exp.length&&meineSpieltage()>=RK.hinweisVertraegeAbSpieltag)w.push(`${exp.length===1?'Vertrag endet':'Verträge enden'} zum Saisonende: ${exp.map(p=>esc(p.n)).join(', ')}.`);
  if(t.cash<0)w.push(`Das Konto ist im Minus. Der Vorstand verliert Vertrauen – ${frei('kredit')?'Kredit aufnehmen oder Spieler verkaufen':frei('transfers')?'Spieler verkaufen':'der Verein muss Spieler verkaufen'}.`); /* nur, was du schon darfst (Prüfung KI11) */
  return w.length?`<div class="card"><h3>Hinweise</h3>${w.map(x=>`<p>${x}</p>`).join('')}</div>`:'';}
// [Schlüssel, Titel, Bild (Kachel-ID für bild()), Karte, geht auf, Anlass]. Ohne „geht auf“ steht es nur in der Post (Listen, Hinweise und Warnungen, keine Entscheidung).
// Der Anlass unterscheidet Fälle derselben Art (Prüfung HO4): Ein neues Angebot, Verfahren oder eine neue Karte geht wieder auf, auch wenn ein älterer Fall noch offen ist.
// Das Sportgericht geht nur bei einem Antrag mit Frist auf, den du selbst beantwortest; Werbung nur bei offenen Werbeflächen (der Trikotsponsor ist ein eigenes Ereignis).
// Die Trainerkarte ist eine Warnung und steht nur in der Post.
const evSig=l=>(l||[]).filter(Boolean).map(x=>[x.id,x.pid,x.tid,x.tag,x.s].filter(v=>v!=null).join(':')).join(',');
const sgAntraege=()=>autoB('sportgericht')?[]:meineVerfahren().filter(v=>v.stand==='antrag');
const EREIGNISSE=[
  ['lizenz','Neue Lizenz','stab',()=>lizenzKarte(),1,()=>S.lizenz.karte.stufe],['karten','Ereignis','post',()=>kartenKarte(),1,()=>evSig(S.karten.offen)],
  ['presse','Presse','presse',()=>S.pk||ifrOffen()?presseKarte():'',1,()=>S.pk?evSig([S.pk]):'ifr'],
  ['zielgespraech','Zielgespräch','vorstand',()=>zielgespraechKarte(),1],['zwischenbilanz','Zwischenbilanz','vorstand',()=>zwischenbilanzKarte(),1],['ultimatum','Ultimatum','vorstand',()=>ultimatumKarte(),1],
  ['gespraechswunsch','Gesprächswunsch','kabine',()=>gespraechswunschKarte(),1,()=>evSig(S.gw)],['nebenquest','Eine Bitte','kabine',()=>nqAngebotKarte(),1,()=>S.nq&&S.nq.angebot?S.nq.angebot.k+':'+S.nq.angebot.tag:''],['sponsor','Trikotsponsor','sponsoren',()=>sponsorWahlKarte(),1],
  ['werbung','Werbeangebote','sponsoren',()=>werbungAusstehend()&&frei('sponsor')?werbungAngebotsKarte():'',1,()=>Object.keys(S.werbOffers).sort().join(',')],
  ['angebote','Angebote','transfers',()=>angeboteKarte(),1,()=>evSig(S.offers)],['abwerben','Abwerbeversuch','transfers',()=>kiAbwerbenKarte(),1,()=>evSig([kiAbwOffen()])],
  ['deadline','Transferschluss','transfers',()=>deadlineKarte(),1],['pokallos','DFB-Pokal','pokal',()=>pokalLosKarte(),1],
  ['sportgericht','Sportgericht','vertraege',()=>sgAntraege().length?sportgerichtKarte():'',1,()=>evSig(sgAntraege())],['vereinsstrafe','Vereinsstrafe','finanzen',()=>vereinsstrafeKarte(),1,()=>evSig(vereinsstrafeOffen())],
  ['verlegung','Spielverlegung','spielplan',()=>verlegungKarte(),1],
  ['vorbereitung','Vor dem Saisonstart','training',()=>vorbereitungKarte(),0],['lizenzmerk','Deine Lizenz','stab',()=>lizenzMerkKarte(),0],['trainerkarten','Trainerkarte','stab',()=>trainerKartenKarte(),0],
  ['hinweise','Hinweise','post',()=>hinweiseKarte(),0]];
const ereignisHtml=k=>{const e=EREIGNISSE.find(x=>x[0]===k);if(!e)return'';try{return e[3]()||'';}catch(x){return'';}};
const ereignisAnlass=e=>{try{return e[5]?String(e[5]()):'1';}catch(x){return'1';}};
// Neuer Fall: der Anlass hat ein Teil, das der gemerkte nicht hat. Fällt nur etwas weg (abgelehnt, abgelaufen, entschieden), geht nichts wieder auf (Prüfung HQ1).
const ereignisNeu=(alt,jetzt)=>{if(alt==null)return true;const a=new Set(String(alt).split(','));return String(jetzt).split(',').some(x=>!a.has(x));};
const offeneEreignisse=()=>S&&!S.fired?EREIGNISSE.filter(e=>ereignisHtml(e[0])):[];
// Fenster für ein Ereignis: Bild und Titel oben, die Karte darunter, „Später“ schließt. Mit dem Öffnen gilt der Anlass als gesehen.
function ereignisOeffnen(k,selbst){if(k==='sponsor'&&S.sponsOffers&&frei('sponsor')){closeOv();(S.evGes||(S.evGes={})).sponsor='1';if(TAB!=='sponsoren')tab('sponsoren');else render(); /* Trikotsponsor auf der Seite Sponsoren unter Finanzen, nicht als Fenster in der Post (Test 5 N136) */
    const c=typeof document!=='undefined'&&document.querySelector&&document.querySelector('.sp-angebot');if(c){c.scrollIntoView&&c.scrollIntoView({block:'start'});const b=c.querySelector('button');if(b)b.focus();}return;}
  if(k==='werbung'&&TAB!=='sponsoren'&&!selbst){closeOv();tab('sponsoren');} /* Werbeangebote auf der Seite Sponsoren verhandeln, nicht in der Post (N181) */
  const e=EREIGNISSE.find(x=>x[0]===k),h=ereignisHtml(k);if(!e||!h){closeOv();return;}(S.evGes||(S.evGes={}))[k]=ereignisAnlass(e);
  const studio=k==='karten'&&typeof szeneStudio==='function'?szeneStudio(bild(e[2]),e[1]):''; /* Ereigniskarte im Nachrichtenstudio (W5d15) */
  const dringend=EV_DRINGEND.has(k); /* „Aktion erforderlich“ (W5i7, Test 4 N122; 10.12.2026, popolupo, vorläufig): roter Rahmen und Marke, beim Aufgehen von selbst ein Ton */
  ov(`<div class="ev-dlg${dringend?' ev-dringend':''}" data-ev="${k}">${studio}<div class="ag-kopf"><span class="ag-bild" aria-hidden="true">${bild(e[2])}</span><div><small>${dringend?'<b class="ev-marke">❗ Aktion erforderlich</b>':'Entscheidung'}</small><h2>${esc(e[1])}</h2></div></div><div class="ev-inhalt">${h}</div>
    ${k==='zielgespraech'&&S.zgGruss?'':'<div class="row ag-nav"><button type="button" id="ev-spaeter" onclick="closeOv();render();ereignisFokus()">Später</button></div>'}</div>`); /* das erste Zielgespräch mit der Begrüßung hat kein „Später“ (W5g2, Test 3 des Nutzers) */
  evSpaeterEigen(ovEl.querySelector&&ovEl.querySelector('.ev-dlg'));const inh=ovEl.querySelector&&ovEl.querySelector('.ev-inhalt');if(inh)inh.__h=h;const d=ovEl.querySelector&&ovEl.querySelector('.ev-dlg');if(d)d.__n0=S.newsZ||0;const b=document.getElementById('ev-spaeter');if(b)try{b.focus({preventScroll:true});}catch(x){b.focus();} /* ohne Rollen: „Später“ steht unten, sonst ging ein langes Fenster unten auf (10.12.2026) */
  if(selbst&&typeof klang==='function')try{klang(dringend?'alarm':'termin');}catch(x){}} /* nur, wenn es von selbst aufgeht, nicht beim Klick in der Post */
// Antwort auf eine Entscheidung (K35d N59, Leitlinie 10, 3.12.2026, popolupo, vorläufig): Verschwindet ein Ereignis nach deinem Klick, zeigt ein kurzes Ergebnis mit dem Bild
// des Ereignisses, was daraus geworden ist: die Meldungen, die die Entscheidung erzeugt hat (höchstens drei). Ohne Meldung: „Erledigt“ als kurze Einblendung.
// Bleibt das Ereignis offen (etwa eines von mehreren Angeboten entschieden), kommt die neueste Meldung als Einblendung. Fenster mit eigenem Ergebnis (Zielgespräch) überdecken dieses.
// Nach dem Schließen: Fokus auf den Posteingang oder die Überschrift, damit die Tastatur nicht im Leeren steht (Prüfung HZ4); nicht, wenn schon das nächste Fenster offen ist
function ereignisFokus(){if(typeof document==='undefined'||!document.querySelector||(typeof ovEl!=='undefined'&&ovEl&&ovEl.innerHTML&&ovEl.innerHTML.trim()))return;
  {const r=typeof OV_ALT!=='undefined'&&OV_ALT&&typeof fokusZiel==='function'?fokusZiel(OV_ALT):null;if(r){try{r.focus({preventScroll:true});}catch(x){}return;}} /* zuerst dorthin zurück, von wo das Fenster kam (Weiter, Zeile in der Post; Prüfung JG6) */
  const z=document.querySelector('.ev-zeile')||document.querySelector('main h1:not(.sr), main h2, main h3'); /* nicht die unsichtbare Büro-Überschrift (Prüfung IX7) */if(!z)return;if(z.tagName!=='BUTTON'&&!z.hasAttribute('tabindex'))z.setAttribute('tabindex','-1');try{z.focus({preventScroll:true});}catch(x){}}
function ereignisErgebnis(e,n0){const neu=Math.max(0,Math.min(3,(S.newsZ||0)-n0)),l=(S.news||[]).slice(0,neu);if(!l.length){toast(`Erledigt: ${e[1]}`);return;}
  ov(`<div class="ev-erg"><div class="ag-kopf"><span class="ag-bild" aria-hidden="true">${bild(e[2])}</span><div><small>Ergebnis</small><h2>${esc(e[1])}</h2></div><button class="x" onclick="closeOv();render();ereignisFokus()" aria-label="Schließen">✕</button></div>
    <ul class="ev-erg-l">${l.map(n=>`<li class="${n.c||''}"><span aria-hidden="true">${n.c==='good'?'✅':n.c==='bad'?'⚠️':'📌'}</span>${esc(n.t)}</li>`).join('')}</ul>
    <div class="row ag-nav"><button type="button" class="go" id="ev-ok" onclick="closeOv();render();ereignisFokus()">Alles klar</button></div></div>`);const b=document.getElementById('ev-ok');if(b&&b.focus)b.focus();}
// Verdrängt ein anderes Fenster das Ereignis (Saisonbilanz, Vorbericht, Führung), gilt es als nicht gesehen und geht später wieder auf (Prüfung HO9). Aufruf aus ov().
function ereignisVerdraengt(h){const d=S&&S.evGes&&typeof ovEl!=='undefined'&&ovEl&&ovEl.querySelector&&ovEl.querySelector('.ev-dlg');if(!d)return;
  const ev=typeof window!=='undefined'?window.event:null;if(ev&&ev.target&&ev.target.nodeType&&d.contains(ev.target))return; /* selbst aus dem Ereignis geöffnet (Zum Gespräch, Hingehen): gilt als gesehen (HQ2); nach dem Klick, nicht nach dem Fokus, sonst zählte auch Verdrängtes (HR2) */const k=d.getAttribute('data-ev');if(!String(h).includes(`data-ev="${k}"`))delete S.evGes[k];}
// Nach jedem Zeichnen: offenes Ereignisfenster mitziehen (nach einer Entscheidung neu, der Fokus bleibt, oder zu), sonst ein neues Ereignis einmal je Anlass aufgehen lassen
function ereignisNachRender(){if(!S||typeof ovEl==='undefined'||!ovEl)return;const d=ovEl.querySelector&&ovEl.querySelector('.ev-dlg');
  const g=S.evGes||(S.evGes={});
  if(d){const k=d.getAttribute('data-ev'),e=EREIGNISSE.find(x=>x[0]===k),h=ereignisHtml(k),inh=d.querySelector('.ev-inhalt'),n0=d.__n0;if(!h){closeOv();if(e&&n0!=null&&e[0]!=='lizenz')ereignisErgebnis(e,n0);return;} /* die Lizenzkarte ist keine Entscheidung (Prüfung HZ2) */if(e)g[k]=ereignisAnlass(e);
    if(n0!=null&&(S.newsZ||0)>n0&&inh&&htmlOhneNr(inh.__h)!==htmlOhneNr(h)&&S.news&&S.news[0]){if(!h.includes('zg-ende'))toast(S.news[0].t);d.__n0=S.newsZ;} /* teilweise entschieden: kurze Antwort (N59); das Zielgespräch zeigt sein Ergebnis selbst (W5i2) */if(inh){fensterInhaltSetzen(inh,h);evSpaeterEigen(d);}return;}
  const offen=offeneEreignisse(),keys=new Set(offen.map(e=>e[0]));Object.keys(g).forEach(k=>{if(!keys.has(k))delete g[k];});
  offen.forEach(e=>{const k=e[0],an=ereignisAnlass(e);if(g[k]!=null&&!ereignisNeu(g[k],an))g[k]=an;}); /* nur Weggefallenes: den kleineren Anlass merken */
  if(TAB!=='buero')EV_WEITER=0; /* wer weggeklickt hat, bekommt beim Zurückkommen kein Fenster (N121) */
  if(TAB!=='buero'||LIVE||CONF||BUSY||S.tour||(S.auf&&S.auf.length)||(ovEl.innerHTML&&ovEl.innerHTML.trim())||(typeof szeneOffen==='function'&&szeneOffen()))return; /* nicht unter einer Szene (W5g3): szeneWeg holt es nach */
  const nachWeiter=EV_WEITER; /* nur direkt nach „Weiter“, nie beim Wechsel der Ansicht (K35h W5i1, N121). Bleibt, bis kein dringendes mehr neu ist: zwei am selben Tag gehen nacheinander auf (Prüfung IL5) */
  const neu=offen.find(e=>e[4]&&ereignisNeu(g[e[0]],ereignisAnlass(e))&&((e[0]==='zielgespraech'&&S.zgGruss)||(nachWeiter&&EV_SELBST.has(e[0]))));if(neu)ereignisOeffnen(neu[0],1);else EV_WEITER=0;}
// Von selbst gehen nur geplante oder dringende Entscheidungen auf (K35h §2). Der Rest liegt in der Post, mit Zahl am Umschlag und an der Kachel.
// Karten mit eigenem „Später“ (.ev-spaeter-eigen, die Lizenzkarte): Im Ereignisfenster übernimmt dieser Knopf Verschieben und id, die zweite Leiste mit „Später“ fällt weg.
// Vorher standen zwei „Später“ untereinander, eins schloss die Karte, eins verschob sie (10.12.2026). In der Post-Ansicht bleibt der Knopf, wie er ist.
function evSpaeterEigen(d){if(!d||!d.querySelector)return;const s=d.querySelector('.ev-inhalt .ev-spaeter-eigen');if(!s)return;const n=d.querySelector('.ag-nav');if(n&&n.querySelector('#ev-spaeter'))n.remove();s.id='ev-spaeter';s.setAttribute('onclick','closeOv();render();ereignisFokus()');}
const EV_SELBST=new Set(['lizenz','presse','zielgespraech','zwischenbilanz','ultimatum']);
const EV_DRINGEND=new Set(['ultimatum']); // „Aktion erforderlich“ (W5i7): etwas Schlimmes, nicht nur geplant (N122); die anderen gehen als Termin auf
var EV_WEITER=0;function ereignisWeiter(){EV_WEITER=1;if(S&&S.zgErg)delete S.zgErg;}
// Für den Posteingang im Büro und die Post: offene Entscheidungen als Zeilen (Büro) oder Karten (Post)
const ereignisZeilen=()=>offeneEreignisse().map(e=>`<button type="button" class="ev-zeile" data-ev="${e[0]}" onclick="ereignisOeffnen('${e[0]}')"><span class="ag-bild" aria-hidden="true">${bild(e[2])}</span><b>${esc(e[1])}</b><span class="dim">offen ›</span></button>`).join('');
// Verhandlungen gehören auf die Seite Sponsoren, nicht in die Post (Test 5 N136, Test 7 N181): In der Post steht dafür nur ein kurzer Hinweis mit Knopf dorthin.
const EV_SEITE={sponsor:'Firmen wollen auf dein Trikot. Die Angebote stehen auf der Seite Sponsoren, dort verhandelst du.',werbung:'Für freie Werbeflächen gibt es Angebote. Sie stehen auf der Seite Sponsoren, dort verhandelst du.'};
const ereignisPostKarte=e=>EV_SEITE[e[0]]&&frei('sponsor')? /* ohne Lizenz für Sponsoren das Angebot selbst, nicht der Weg zur gesperrten Seite (Prüfung KI7) */`<div class="card ev-hin" data-ev="${e[0]}"><h3>${esc(e[1])}</h3><p>${EV_SEITE[e[0]]}</p><button type="button" onclick="ereignisOeffnen('${e[0]}')">Zu den Sponsoren</button></div>`:ereignisHtml(e[0]);
const ereignisKarten=()=>offeneEreignisse().map(ereignisPostKarte).join('');
