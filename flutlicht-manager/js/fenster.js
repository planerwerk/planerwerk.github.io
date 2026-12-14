// Fenster über der Arbeitsfläche: Spielerkarte, Vorbericht, Konferenz, Saisonbilanz, Entlassung, Menü.
// Fokus beim Öffnen (K40 §5.2, UX1): auf den Schließen-Knopf, sonst auf das Fenster selbst, damit ein versehentliches Enter keine Option wählt
// Fokus zurück nach dem Schließen (10.12.2026): ov merkt sich, was den Fokus hatte, als das erste Fenster aufging; closeOv setzt ihn danach dorthin zurück
// (oder auf den gleichen Knopf nach dem Neuzeichnen), aber nur, wenn kein anderer ihn inzwischen gesetzt hat (ereignisFokus, Tour) und kein neues Fenster offen ist. Vorher landete er auf body.
let OV_VON=null,OV_ALT=null; /* OV_ALT: Ursprung eines eben geschlossenen Fensters, wenn gleich das nächste aufgeht (closeOv();ov(…), Prüfung IV5) */
// Dieselbe Aktion mehrmals auf der Seite (Statistik: ein Spieler in zwei Listen): der Fokus kehrt auf dasselbe Element zurück, nicht auf das erste (Prüfung IX5)
function aktionsListe(oc,w){const r=w||(typeof document!=='undefined'?document:null);return oc&&r&&r.querySelectorAll?[...r.querySelectorAll('[onclick]')].filter(x=>x.getAttribute('onclick')===oc):[];}
function aktionsNr(el,w){const oc=el&&el.getAttribute?el.getAttribute('onclick'):'';return oc?Math.max(0,aktionsListe(oc,w).indexOf(el)):0;}
// Kam der Klick von der Tastatur (Enter oder Leertaste) aus einer Tabellenzeile? Dann bleibt der Fokus in der Liste (Prüfung IX4)
function perTaste(){const e=typeof window!=='undefined'&&window.event,a=typeof document!=='undefined'&&document.activeElement,z=e&&e.type==='click'&&e.detail===0&&a&&a.closest?a.closest('tr.click'):null;return!!(z&&e.target&&e.target.closest&&e.target.closest('tr.click')===z);} /* nur wenn der Klick die Zeile mit dem Fokus traf (Prüfung IY2) */
function ovVonMerken(){if(typeof document==='undefined')return;const a=document.activeElement;if(a&&a!==document.body&&ovEl.contains&&!ovEl.contains(a))OV_VON={el:a,id:a.id||'',oc:(a.getAttribute&&a.getAttribute('onclick'))||'',on:aktionsNr(a),fn:fokusNr(a)};else if(!ovEl.innerHTML)OV_VON=OV_ALT;}
function fokusZiel(v){if(!v||typeof document==='undefined')return null;const el=v.el&&v.el.isConnected?v.el:(v.id&&document.getElementById(v.id))||(v.oc?(l=>l[v.on||0]||l[0])(aktionsListe(v.oc)):null);
  return el&&el.focus&&!el.disabled&&el.getClientRects&&el.getClientRects().length?el:null;}
function fokusZurueck(v){if(!v||ovEl.innerHTML||typeof document==='undefined')return;const a=document.activeElement;
  if(typeof szeneOffen==='function'&&szeneOffen()){if(!SZ_FOKUS||!SZ_FOKUS.isConnected)SZ_FOKUS=fokusZiel(v);return;} /* Szene liegt vorn: sie gibt den Fokus nach dem Ende dorthin (Prüfung JG2) */
  if(a&&a!==document.body)return;const el=fokusZiel(v);if(el){try{el.focus({preventScroll:true});}catch(e){}return;}fokusRueckfall(v.fn);}
// Auslöser weg (Vertrag aufgelöst, Verhandlung unterschrieben, Prüfung JG1): das Element an seiner Stelle in der Tab-Reihenfolge, sonst die Überschrift der Ansicht
function fokusNr(a){try{const m=a&&a.closest&&a.closest('main');return m?[...m.querySelectorAll(FOKUSBAR)].filter(fokusbar).indexOf(a):-1;}catch(e){return-1;}}
function fokusRueckfall(fn){if(typeof document==='undefined'||!document.querySelector)return;const a=document.activeElement;if(a&&a!==document.body)return;
  const m=document.querySelector('main');if(m&&fn>=0){const l=[...m.querySelectorAll(FOKUSBAR)].filter(fokusbar),z=l[Math.min(fn,l.length-1)];if(z){try{z.focus({preventScroll:true});}catch(e){}return;}}
  if(typeof ansichtKopfFokus==='function')ansichtKopfFokus();}
function ov(h){ovVonMerken();if(typeof ereignisVerdraengt==='function')ereignisVerdraengt(h);const tt=document.getElementById('toast');if(tt&&!tt.hidden&&!toast.neu){tt.hidden=true;clearTimeout(toast.h);} /* AC8: alter Hinweis nicht über dem neuen Fenster */ovEl.innerHTML=`<div class="ov" role="dialog" aria-modal="true"><div class="ovb" tabindex="-1">${h}</div></div>`;
// Test 8 N197 (13.12.2026): Bei offenem Fenster liegt der Kopf mit „◀ Büro“ und der Schnellwahl abgedunkelt darunter. Ein Klick dorthin tat nichts, man blieb im Fenster
// und kam nur mit „Zurück“ heraus. Jetzt schließt ein Klick auf diese Knöpfe ein schließbares Fenster (mit ✕) und führt dorthin. Pflichtfenster ohne ✕ bleiben.
const OV_DURCH='.akopf .zurueck, .akopf .schnell button';
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const o=e.target;if(!o||!o.classList||!o.classList.contains('ov')||!o.querySelector('.phead .x'))return;
  const u=document.elementsFromPoint?document.elementsFromPoint(e.clientX,e.clientY):[],z=u.map(x=>x.closest&&x.closest(OV_DURCH)).find(Boolean);if(!z)return;closeOv();z.click();});
// Doppelklick-Schutz (K35l W5l10 Nr. 5, Test tests/ui-mehrfach.js, 14.12.2026): Der erste Klick zeichnet meist neu, der zweite Klick eines Doppelklicks
// traf dann, was jetzt an derselben Stelle liegt: den nächsten Jugendspieler („Aufrücken“), die nächste Antwort im Zielgespräch, den Ausflug ein zweites Mal.
// Jetzt zählt der zweite Klick (e.detail ab 2, nur echte Maus) nur auf demselben Knopf oder einem neu gezeichneten mit gleicher Beschriftung und Aktion
// (Monat ◀, Plus und Minus). Knöpfe mit data-einmal (Geld, zum Beispiel Kredit) zählen beim Doppelklick nur einmal, auch wenn sie gleich wiederkommen.
// Tastatur und Klicks aus dem Code haben detail 0 und sind nie betroffen.
let KLICK_ERSTER=null;
const klickZiel=t=>t&&t.closest?t.closest('button, a, input, select, textarea, label, [role="button"], [onclick]')||t:null;
const klickGleich=(a,b)=>!!a&&!!b&&a.tagName===b.tagName&&(a.getAttribute('onclick')||'')===(b.getAttribute('onclick')||'')&&(a.getAttribute('aria-label')||a.textContent||'').trim()===(b.getAttribute('aria-label')||b.textContent||'').trim();
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const z=klickZiel(e.target);if(!(e.detail>=2)){KLICK_ERSTER=z;return;}
  if(z===KLICK_ERSTER||(klickGleich(z,KLICK_ERSTER)&&!(z.closest&&z.closest('[data-einmal]'))))return;e.stopImmediatePropagation();e.preventDefault();},true);
  erklaerungenFalten(ovEl);begriffeMarkieren(ovEl);wahlAufbauen(ovEl);zeilenFokussierbar(ovEl);dialogBenennen();const f=ovEl.querySelector('.ovb .x')||ovEl.querySelector('.ovb');if(f&&f.focus)f.focus();if(typeof tourZeichnen==='function')tourZeichnen();}
function closeOv(){const v=OV_VON;OV_VON=null;ovEl.innerHTML='';if(typeof tourZeichnen==='function'&&S&&S.tour)tourZeichnen();OV_ALT=v;if(v&&typeof queueMicrotask==='function')queueMicrotask(()=>{if(OV_ALT===v)OV_ALT=null;fokusZurueck(v);});else{OV_ALT=null;if(S&&typeof queueMicrotask==='function')queueMicrotask(()=>{if(!ovEl.innerHTML)fokusRueckfall(-1);});}} /* ohne Auslöser (Fenster von selbst geöffnet): Überschrift der Ansicht statt Seite (13.12.2026) */ /* Blase der Tour nach dem Schließen wieder zeigen (Prüfung IA4) */
// Inhalt eines offenen Fensters nach dem Zeichnen erneuern (Ereignisse, Aufstellung): nur bei Änderung, der Fokus bleibt an derselben Stelle (Prüfung HO9).
// el.__h hält den zuletzt gesetzten Quelltext, denn innerHTML liest sich anders zurück (aus disabled wird disabled="").
// Text ist die Ausnahme (K35d Leitlinie 12, W5d12): Erklärende Absätze (p.dim mit ganzen Sätzen) wandern in ein ⓘ an der Überschrift ihrer Karte, Spalte oder ihres Fensters.
// Der Text steht dann im Hinweis beim Überfahren oder mit der Tastatur (data-tip, aria-label). Ausgenommen: Nachrichten, Tabellen, Zeitung, Absätze mit Bedienelementen oder data-bleibt.
function erklaerungenFalten(wurzel){if(!wurzel||!wurzel.querySelectorAll||typeof Node==='undefined')return;
  wurzel.querySelectorAll('p.dim').forEach(p=>{if(p.closest('.news,[data-bleibt],td,.zeitung'))return;const x=(p.textContent||'').trim().replace(/\s+/g,' '),n=(x.match(/[a-zäöüß)][.!?](?=\s|$)/g)||[]).length;
    if(!n||(n<2&&x.length<80&&!p.hasAttribute('data-falten'))||p.querySelector('button,select,input,a,label'))return; /* nur Erklärungen: ein Satz mit einem Buchstaben vor dem Punkt, dazu zwei Sätze oder lang. Kurze Statuszeilen bleiben stehen (Prüfung HU1) */
    let box=p.parentElement;while(box&&box!==wurzel&&!(box.querySelector('h2,h3,h4')&&box.closest('.card,.as-spalte,.kachel,.nw-sp,.ovb,.aufgehen')))box=box.parentElement;
    const imBox=!!box&&box!==wurzel,hs=imBox?[...box.querySelectorAll('h2,h3,h4')].filter(e=>e.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_FOLLOWING):[],h=hs.pop()||(imBox&&box.querySelector('h2,h3,h4'));
    const neu=()=>{const s=document.createElement('span');s.className='erkl-i';s.tabIndex=0;s.setAttribute('role','note');s.textContent='ⓘ';return s;}; /* eigene Klasse, .info ist schon ein Chip (Prüfung HU6) */
    if(!h){const s=neu();s.setAttribute('data-tip',x);s.setAttribute('aria-label',x);const q=document.createElement('p');q.className='erkl-zeile';q.appendChild(s);p.replaceWith(q);return;} /* ohne Überschrift: das ⓘ an Ort und Stelle */
    let i=h.nextElementSibling;if(!i||!i.classList||!i.classList.contains('erkl-i')){i=neu();h.after(i);erklKopf(h);} /* neben der Überschrift, nicht darin: ihr Name bleibt (Prüfung HU7) */
    const alt=i.getAttribute('data-tip');i.setAttribute('data-tip',alt?alt+' '+x:x);i.setAttribute('aria-label',i.getAttribute('data-tip'));p.remove();});}
// Steht die Überschrift in einem Raster oder einer Spalte (grid, flex nach unten), käme das ⓘ in eine eigene Zeile: dann beide in eine Kopfzeile (div.erkl-kopf)
function erklKopf(h){const par=h.parentElement;if(!par||typeof getComputedStyle!=='function'||par.classList.contains('erkl-kopf'))return;const cs=getComputedStyle(par),d=cs.display||'';
  if(!(/grid/.test(d)||(/flex/.test(d)&&/column/.test(cs.flexDirection||''))))return;const w=document.createElement('div');w.className='erkl-kopf';const i=h.nextElementSibling;h.before(w);w.appendChild(h);if(i)w.appendChild(i);}
// Fachwörter (daten/begriffe.js): beim ersten Auftreten im Bereich ein ⓘ dahinter, als ganzes Wort; nicht in Überschriften, Knöpfen, Feldern, Bildern oder schon gesetzten Hinweisen
function begriffeMarkieren(wurzel){if(!wurzel||!wurzel.querySelectorAll||typeof BEGRIFFE==='undefined'||typeof document==='undefined'||!document.createTreeWalker||typeof NodeFilter==='undefined')return;
  const aus='h1,h2,h3,h4,button,a,label,select,option,textarea,input,svg,script,style,.erkl-i,#tip,[data-keinbegriff]'+(typeof matchMedia==='function'&&matchMedia('(forced-colors: active)').matches?',.ohne-hk':',.nur-hk'); /* nicht im gerade versteckten Teil, sonst fehlt das ⓘ im Kontrastmodus (Tabellenlegende, 13.12.2026) */
  BEGRIFFE.forEach(([w,satz])=>{const re=new RegExp('(^|[^0-9A-Za-zÄÖÜäöüß])('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![0-9A-Za-zÄÖÜäöüß-])');
    const tw=document.createTreeWalker(wurzel,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.nodeValue&&n.nodeValue.includes(w)&&!(n.parentElement&&n.parentElement.closest(aus))?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP});
    let n;while((n=tw.nextNode())){const m=re.exec(n.nodeValue);if(!m)continue;const vor=n.nodeValue.slice(0,m.index+m[1].length);if((vor.match(/„/g)||[]).length>(vor.match(/“/g)||[]).length)continue; /* nicht in wörtlicher Rede: „Ich halt das Transferfenster ⓘ kaum aus“ (6.12.2026, popolupo) */const ende=m.index+m[1].length+m[2].length,rest=n.splitText(ende),s=document.createElement('span');
      s.className='erkl-i begriff';s.tabIndex=0;s.setAttribute('role','note');s.setAttribute('data-tip',`${w}: ${satz}`);s.setAttribute('aria-label',`${w}: ${satz}`);s.textContent='ⓘ';rest.parentNode.insertBefore(s,rest);break;}});}
// Kontrastmodus umgeschaltet: neu zeichnen, damit das ⓘ im jetzt sichtbaren Teil der Tabellenlegende steht (Prüfung JC2)
if(typeof matchMedia==='function'){const hkMq=matchMedia('(forced-colors: active)');if(hkMq&&hkMq.addEventListener)hkMq.addEventListener('change',()=>{if(typeof S!=='undefined'&&S&&typeof render==='function')render();});}
// Hinweis des ⓘ als schwebendes Feld über allem (Spalten mit eigenem Scrollen würden ein ::after abschneiden), beim Überfahren und mit der Tastatur
(function(){if(typeof document==='undefined'||!document.addEventListener||!document.createElement)return;let tip=null;
  const zeigen=e=>{const i=e.target&&e.target.closest&&e.target.closest('.erkl-i');if(!i)return;if(!tip){tip=document.createElement('div');tip.id='tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);}
    tip.textContent=i.getAttribute('data-tip')||'';tip.style.display='block';const r=i.getBoundingClientRect(),W=window.innerWidth,H=window.innerHeight,tw=tip.offsetWidth,th=tip.offsetHeight;
    let y=r.bottom+6;if(y+th>H-8)y=Math.max(8,r.top-th-6);tip.style.left=Math.round(Math.min(Math.max(12,r.left-8),W-tw-12))+'px';tip.style.top=Math.round(y)+'px';};
  const weg=e=>{if(tip&&e.target&&e.target.closest&&e.target.closest('.erkl-i'))tip.style.display='none';};
  document.addEventListener('mouseover',zeigen);document.addEventListener('focusin',zeigen);document.addEventListener('mouseout',weg);document.addEventListener('focusout',weg);})();
// Wahl als Knöpfe statt Auswahlliste (Lauf 37, T37.7, K35c N21): [Wert, Text, gewählt, Hinweis]; gewählt ist gelb
const kartenWahl=(label,kz,items,klick)=>`<div class="pk-wahl"><small>${esc(label)}</small><div class="tm-chips" role="group" aria-label="${esc(label)}">${items.map(([v,txt,an,tip])=>`<button type="button" class="tm-chip" id="pk-${kz}-${v||'x'}" aria-pressed="${!!an}" onclick="${an?'':klick(v)}"${tip?` title="${esc(tip)}"`:''}>${esc(txt)}</button>`).join('')}</div></div>`;
// Gleicher Inhalt trotz neuer Masken-ids (gm-, gk-, gf-, szm- mit Zähler, Prüfung ID5)
const htmlOhneNr=h=>String(h).replace(/((?:gm|gk|gf|szm)-[^"#)\s]*?)-\d+(?=["\)])/g,'$1');
function fensterInhaltSetzen(el,h){if(el.__h!=null&&htmlOhneNr(el.__h)===htmlOhneNr(h))return;const a=document.activeElement,drin=!!a&&el.contains(a),id=drin?a.id:'';el.innerHTML=h;el.__h=h;erklaerungenFalten(el);begriffeMarkieren(el);wahlAufbauen(el);zeilenFokussierbar(el);dialogBenennen();if(!drin)return;
  const n=(id&&document.getElementById(id))||el.querySelector('#ev-ok');if(n&&n.focus)n.focus();else if /* neues Ergebnis im selben Fenster: Fokus auf „Weiter ▶“ (Prüfung IL6, Zielgespräch) */(!(document.activeElement&&document.activeElement!==el&&el.contains(document.activeElement))){const o=ovEl.querySelector('.ovb');if(o&&o.focus)o.focus();}} /* schon im Fenster (Auswahl als Knöpfe): bleibt (Prüfung IF4) */
// Meldungen, die aufgehen (K35c W5c2, Wunsch des Nutzers 1.12.): S.auf ist eine Liste {von, titel, t oder liste}. Jede geht als Fenster auf und wird mit „Weiter“ weggeklickt.
// Danach gelten sie als gelesen. Am ersten Tag: Vorstand, Co-Trainer, gesammelt der Trainerstab (js/start.js newGame). Das Fenster hat kein Kreuz: Jede Meldung wird mit „Weiter“ weggeklickt, die Führung lässt sich beenden.
const vorstandLaune=()=>clamp((S.trust-50)/35,-1,1);
function aufgehenBild(von,laune){if(von==='vorstand'&&typeof praesidentName==='function')return gesicht({n:praesidentName(myT()),nat:'GER',age:58,team:S.my,anzug:1,laune:laune!=null?laune:vorstandLaune()},84);
  if(von==='co'){const x=stabVon(S.my,'co')[0];if(x)return gesicht({n:x.n,nat:'GER',age:x.age||45,team:S.my,w:x.w,laune:0.6},84);}
  return`<span class="ag-bild" aria-hidden="true">${bild('stab')}</span>`;}
function aufgehenZeigen(){const q=S&&S.auf||[];if(!q.length){if(S&&S.auf){delete S.auf;delete S.aufN;postGelesen();save();closeOv();render();}return;}
  const m=q[0],n=Math.max(S.aufN||0,q.length),i=n-q.length+1,nT=q.filter(x=>x.tut).length;
  if(m.hl){const z0=document.querySelector(m.hl),r0=z0&&z0.getBoundingClientRect&&z0.getBoundingClientRect();if(r0&&(r0.top<70||r0.bottom>(window.innerHeight||900)-240))window.scrollTo(0,Math.max(0,r0.top+(window.scrollY||0)-90));} // nur rücken, wenn es nicht schon zu sehen ist, dann das Fenster
  const zaehler=m.tut?`Führung, Schritt ${m.tut} von ${m.tut+nT-1}`:m.frage?'Führung':`Nachricht ${i} von ${n-q.filter(x=>x.tut||x.frage).length}`;
  let knoepfe=m.frage?`<button type="button" id="ag-nein" onclick="aufgehenUeberspringen()">Nein danke</button><button type="button" class="go" id="ag-weiter" onclick="aufgehenTour()">Ja, zeig’s mir</button>`
    :`${m.tut?'<button type="button" onclick="aufgehenUeberspringen()">Führung beenden</button>':''}<button type="button" class="go" id="ag-weiter" onclick="aufgehenWeiter()">${q.length>1?'Weiter ▶':'Los geht’s'}</button>`;
  let inhalt=m.liste?`<ul class="ag-liste">${m.liste.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p class="ag-text">${esc(m.t||'')}</p>`;
  if(m.dialog){const st=m.dialog[m.s||0],a=m.antw!=null?st.antworten[m.antw]:null; /* Gespräch mit dem Präsidenten (K35d N53) */
    /* Pflichtgespräch ohne Aufschub (K35f W5f4, N106, 5.12.2026, popolupo, vorläufig): erst eine Antwort, dann „Weiter ▶“ unten rechts; „Auf gute Zusammenarbeit!“ sagt der Präsident zum Schluss selbst */
    const letzte=(m.s||0)+1>=m.dialog.length;
    inhalt=`<p class="ag-text ag-sagt">„${esc(st.sagt)}“</p>${a?`<p class="ag-du">Du: „${esc(a[0])}“</p><p class="ag-text ag-sagt">„${esc(a[2])}${letzte?' Auf gute Zusammenarbeit!':''}“</p>`:`<div class="ag-antw" role="group" aria-label="Deine Antwort">${st.antworten.map((x,k)=>`<button type="button" id="ag-antw-${k}" onclick="begruessungAntwort(${k})">${esc(x[0])}</button>`).join('')}</div>`}`;
    knoepfe=a?'<button type="button" class="go" id="ag-weiter" onclick="begruessungWeiter()">Weiter ▶</button>':'';}
  if(m.co){const x=stabVon(S.my,'co')[0];inhalt=`<p class="ag-text">${esc(m.t||'')}</p>${x?coWerte(x):''}`;} /* Co-Trainer stellt sich vor (K35d N54) */
  ov(`<div class="aufgehen"><div class="ag-kopf">${aufgehenBild(m.von,m.laune)}<div><small>${zaehler}</small><h2>${esc(m.titel)}</h2></div></div>${inhalt}<div class="row ag-nav">${knoepfe}</div></div>`);
  // Führung (K35c W5c2, N2): das gezeigte Element hell hervorheben, der Rest abgedunkelt, das Fenster unten
  const ovd=ovEl.querySelector&&ovEl.querySelector('.ov'),z=m.hl&&document.querySelector(m.hl);
  if(ovd&&z&&z.getBoundingClientRect){const r=z.getBoundingClientRect();ovd.classList.add('tut');
    ovd.insertAdjacentHTML('afterbegin',`<div class="tut-spot" aria-hidden="true" style="left:${Math.round(r.left-6)}px;top:${Math.round(r.top-6)}px;width:${Math.round(r.width+12)}px;height:${Math.round(r.height+12)}px"></div>`);}
  const b=document.getElementById('ag-weiter')||document.getElementById('ag-antw-0');if(b)b.focus();} /* ohne Antwort: Fokus auf die erste Antwort (W5f4) */
function aufgehenWeiter(){if(S&&S.auf){S.auf.shift();save();}aufgehenZeigen();} // gleich speichern, sonst beginnt die Reihe nach dem Neuladen von vorn (Prüfung HN7)
function aufgehenUeberspringen(){if(S&&S.auf)S.auf=S.auf.filter(x=>!x.tut&&!x.frage);aufgehenZeigen();} // Führung überspringen oder beenden, Meldungen bleiben
// Führung durchs Büro (K35c W5c2, N2): nach den Meldungen des ersten Tages als Frage, später am Zahnrad noch einmal. Fünf Schritte mit Hervorhebung.
function fuehrungSchritte(){const lz=S.lizenz&&S.lizenz.an,s=[
  {hl:'.wand .bks',titel:'Deine Kachelwand',t:'Jede Kachel führt zu einem Bereich deines Vereins. Blasse Kacheln kommen mit einer höheren Lizenz, bis dahin erledigt das der Trainerstab. Kleine Zahlen an einer Kachel zeigen, dass dort etwas auf dich wartet.'},
  {hl:'header .go',titel:'Weiter',t:'Hier geht es weiter bis zum nächsten Termin, zum Beispiel einem Spiel oder einer Entscheidung. Darunter steht, bis wann. Am Spieltag heißt der Knopf „Zum Anpfiff“.'},
  {hl:'.bk[data-nav="aufstellung"]',titel:'Deine Elf',t:'Hier stellst du die Mannschaft auf. Das ist von Anfang an deine Aufgabe, ebenso Grundordnung und Ausrichtung.'},
  {hl:'.trainer',titel:'Deine Trainerkarte',t:lz?'Hier stehen deine Lizenz und die Aufgaben für die nächste. Ein Klick auf die Karte zeigt den ganzen Weg und was jede Lizenz freischaltet.':'Hier steht deine Trainerkarte. Ein Klick zeigt deine Laufbahn.'},
  {hl:'header .ecke',titel:'Speichern und Einstellungen',t:'Mit der Diskette speicherst und lädst du, am Zahnrad stellst du Schrift, Größe, Klang und die Ansicht ein. Dort kannst du diese Führung auch noch einmal starten.'}];
  return s.map((x,k)=>Object.assign({von:'co',tut:k+1},x));}
function fuehrungStarten(){if(!S)return;closeOv();TAB='buero';render();window.scrollTo(0,0);S.auf=fuehrungSchritte();S.aufN=S.auf.length;aufgehenZeigen();}
// Escape schließt ein Fenster mit Schließen-Knopf. Fenster ohne Knopf verlangen eine Entscheidung und bleiben offen (K40 §5.2, UX1).
// Escape tut dasselbe wie ✕ (10.12.2026): Ereignisfenster zeichnen dann neu und setzen den Fokus aufs nächste Ereignis, das Gespräch führt zurück zur Spielerkarte, „Spielstand ersetzen?“ vergisst den Kandidaten. Vorher schloss Escape nur.
document.addEventListener('keydown',e=>{const x=e.key==='Escape'&&!e.defaultPrevented&&ovEl.querySelector('.ovb .x');if(x&&!(S&&S.zgGruss&&ovEl.querySelector('.ev-dlg[data-ev="zielgespraech"]'))){e.preventDefault();if(x.getAttribute('onclick'))x.click();else closeOv();}}); /* das erste Zielgespräch muss man führen (W5i2, N119) */
// Tab bleibt im offenen Fenster (aria-modal, 10.12.2026): vom letzten Element zum ersten und mit Umschalt zurück; die Blase der Tour gehört dazu. Vorher lief Tab auf die Seite dahinter.
// Fenster nach ihrer ersten Überschrift benennen: Bildschirmleser sagen beim Öffnen „Dialog Spielersuche“ statt nur „Dialog“ (10.12.2026)
function dialogBenennen(){const d=ovEl.querySelector&&ovEl.querySelector('.ov[role="dialog"]'),h=d&&d.querySelector('.ovb h1,.ovb h2,.ovb h3');if(!d)return;const t=h?(h.textContent||'').replace(/ⓘ/g,'').replace(/\s+/g,' ').trim().slice(0,90):'';if(t)d.setAttribute('aria-label',t);else d.removeAttribute('aria-label');}
// Anklickbare Tabellenzeilen ohne eigenen Knopf für dieselbe Aktion (Kaderliste, Kabine, Statistik …): per Tab erreichbar, Enter und Leertaste klicken. Vorher nur mit der Maus (10.12.2026)
function zeilenFokussierbar(w){if(!w||!w.querySelectorAll)return;const ohne=s=>String(s||'').replace(/^event\.stopPropagation\(\);\s*/,''); /* Namensknopf mit stopPropagation ist dieselbe Aktion (Prüfung IX1) */
  w.querySelectorAll('tr.click[onclick]:not([tabindex])').forEach(r=>{const a=ohne(r.getAttribute('onclick'));if(![...r.querySelectorAll('button,a[href],input,select')].some(x=>ohne(x.getAttribute('onclick'))===a))r.tabIndex=0;});}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('keydown',e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&!e.defaultPrevented&&!e.repeat&&t&&t.matches&&t.matches('tr.click[tabindex="0"][onclick]')){e.preventDefault();t.click();}});
const FOKUSBAR='button,a[href],input,select,textarea,summary,[tabindex]:not([tabindex="-1"])';
const fokusbar=x=>!x.disabled&&x.tabIndex>=0&&!x.closest('[hidden],[inert]')&&(x.checkVisibility?x.checkVisibility({checkVisibilityCSS:true}):x.getClientRects().length>0); /* zugeklappte details: Maße ja, Fokus nein */
document.addEventListener('keydown',e=>{if(e.key!=='Tab'||e.defaultPrevented||!ovEl.innerHTML)return;const b=ovEl.querySelector('.ovb');if(!b)return;const t=document.getElementById('tour');
  const f=[...b.querySelectorAll(FOKUSBAR),...(t?t.querySelectorAll(FOKUSBAR):[])].filter(fokusbar);if(!f.length){e.preventDefault();b.focus();return;}
  const a=document.activeElement,i=f.indexOf(a),drin=i>=0||b.contains(a);
  if(e.shiftKey?(i<=0&&(i===0||a===b||!drin)):(i===f.length-1||!drin)){e.preventDefault();(e.shiftKey?f[f.length-1]:f[0]).focus();}});
// Spielerprofil neu (K35c W5c6, N14 bis N20, N24): Kopf in einer Zeile, Leistungsdaten je Wettbewerb mit Symbolen, schmale farbige Balken, Zustand als farbige Marken.
// Erklärungen stehen im Hinweis beim Überfahren (title) als ganzer Satz, nicht als Untertitel. Reine Anzeige, ohne Zufall und ohne Wirkung.
const PK_IC={sp:'<path d="M7 4l-4 3 2 3 2-1v11h10V9l2 1 2-3-4-3h-3q-1 2-3 0z"/>',t:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4z"/>',v:'<path d="M4 17h9l7-7M15 10h5v5"/>',
  ge:'<rect x="7" y="4" width="10" height="16" rx="1.5" style="fill:#f5c400;stroke:#8a6d00"/>',ro:'<rect x="7" y="4" width="10" height="16" rx="1.5" style="fill:#d23a3a;stroke:#7a1d1d"/>',min:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>'};
const pkIc=(k,titel)=>`<svg class="pk-ic" viewBox="0 0 24 24" role="img" aria-label="${titel}"><title>${titel}</title>${PK_IC[k]}</svg>`;
// Sprachstand als Stufe des Europäischen Referenzrahmens statt Zahl bis 100 (Test 5 N149)
// Muttersprache mit Flagge (Test 5 N149): Name und Land für die Flagge je Sprachkürzel aus daten/nationen.js
const SPRACHE={es:['Spanisch','ES'],fr:['Französisch','FR'],en:['Englisch','GB'],pt:['Portugiesisch','PT'],ar:['Arabisch','SA'],nl:['Niederländisch','NL'],de:['Deutsch','DE'],bks:['Bosnisch, Kroatisch, Serbisch','HR'],it:['Italienisch','IT'],ja:['Japanisch','JP'],no:['Norwegisch','NO'],da:['Dänisch','DK'],fa:['Persisch','IR'],tr:['Türkisch','TR'],ko:['Koreanisch','KR'],sv:['Schwedisch','SE'],ru:['Russisch','RU'],uk:['Ukrainisch','UA'],pl:['Polnisch','PL'],hu:['Ungarisch','HU'],el:['Griechisch','GR'],sk:['Slowakisch','SK'],cs:['Tschechisch','CZ'],sl:['Slowenisch','SI'],ro:['Rumänisch','RO'],uz:['Usbekisch','UZ'],sq:['Albanisch','AL'],mk:['Mazedonisch','MK'],is:['Isländisch','IS'],ka:['Georgisch','GE'],fi:['Finnisch','FI'],he:['Hebräisch','IL'],bg:['Bulgarisch','BG'],th:['Thai','TH'],zh:['Chinesisch','CN'],vi:['Vietnamesisch','VN'],tg:['Tadschikisch','TJ'],ky:['Kirgisisch','KG'],hy:['Armenisch','AM'],et:['Estnisch','EE'],az:['Aserbaidschanisch','AZ'],lv:['Lettisch','LV'],am:['Amharisch','ET'],lt:['Litauisch','LT'],id:['Indonesisch','ID']};
const flaggeLand=cc=>cc&&cc.length===2?String.fromCodePoint(...[...cc].map(c=>0x1F1E6+c.charCodeAt(0)-65)):'';
const mutterSprache=p=>{const n=nation(p.nat),x=n&&SPRACHE[n.sprache];return x?{name:x[0],flagge:flaggeLand(x[1])}:null;};
const gerStufe=w=>w<15?'kaum':w<30?'A1':w<45?'A2':w<60?'B1':w<75?'B2':w<90?'C1':'C2';
function zustandChips(p,mine){const c=(txt,art,titel)=>`<span class="pk-chip${art?' '+art:''}"${titel?` title="${esc(titel)}"`:''}>${esc(txt)}</span>`,l=[],kt=p.kt||{},G=RD.gelbsperre||{};
  if(p.inj>0)l.push(c(`${p.vl&&p.vl.art==='krankheit'?'Krank':'Verletzt'}: ${verletzungText(p)||nWort(p.inj,'Tag','Tage')}`,'bad'));
  const sp=sperrText(p);if(sp)l.push(c(sp.replace(/^gesperrt \(/,'Gesperrt: ').replace(/\)$/,''),'bad'));
  ['liga','pokal'].forEach(k=>{if(!sperreIn(p,k)&&(G[k]||[]).includes((kt[k]||0)+1))l.push(c(`Noch 1 Gelbe ${k==='liga'?'in der Liga':'im Pokal'} bis zur Sperre`,'warn','Mit der nächsten Gelben Karte ist er für ein Spiel gesperrt.'));});
  if(beiNationalteam(p))l.push(c('bei der Nationalmannschaft','info'));
  const f=p.form,fm=RP.form.mitte;l.push(c(f>=fm+2?'gute Form':f<=fm-2?'schwache Form':'normale Form',f>=fm+2?'good':f<=fm-2?'bad':'',`Form ${String(f.toFixed(1)).replace('.',',')} von 20: ${f>=fm+2?'Er spielt besser, als man von ihm erwartet.':f<=fm-2?'Er bleibt unter dem, was man von ihm erwartet.':'Er spielt so, wie man es von ihm erwartet.'} Gute Form beschleunigt seine Entwicklung.`));
  l.push(c(`Selbstvertrauen ${svWort(p.sv)}`,p.sv>=1?'good':p.sv<=-1?'warn':'','Selbstvertrauen wächst mit guten Spielen und sinkt mit Fehlern und Pfiffen.'));
  if(!mine&&p.ww>=3)l.push(c('will weg','warn','Er hat offiziell um seinen Wechsel gebeten.'));
  if(p.int!=null)l.push(c(`Integration ${Math.round(p.int)} %`,p.int<50?'warn':'','Wie gut er sich im Verein eingelebt hat.'));
  {const m=mutterSprache(p);if(m)l.push(c(`${m.flagge} ${m.name}`,'',`Muttersprache: ${m.name}`));}
  if(deutschVon(p)<100)l.push(c(`Deutsch ${gerStufe(deutschVon(p))}`,'','Seine Deutschkenntnisse nach dem Europäischen Referenzrahmen (A1 Anfänger bis C2 fast wie Muttersprache). Sie helfen beim Einleben.')); /* Stufe statt Zahl (Test 5 N149) */
  l.push(c(`Berater: ${beraterText(p)}`));if(p.lastG)l.push(c(`Letzte Note ${p.lastG.toFixed(1).replace('.',',')}`));
  if((p.vh||[]).length){const n=p.vh.filter(x=>x.art!=='krankheit').length;if(n)l.push(c(`${n} ${n===1?'Verletzung':'Verletzungen'} in 2 Jahren`,n>=3?'warn':''));}
  return l.join('');}
function spielerKopf(p,mine,aus,t,v,jung,inline){const pos=RP.positionsNamen[p.fp]||p.pos,fuss=hatMk(p,'beidfuessig')&&RP.merkmaleWirksam.includes('beidfuessig')?'beidfüßig':p.fuss==='L'?'Linksfuß':'Rechtsfuß';
  const zeile=[esc(natName(p)),`${p.age} Jahre`,p.cm?(p.cm/100).toFixed(2).replace('.',',')+' m':'',fuss].filter(Boolean).join(' · '),seit=p.imV&&p.team>=0&&p.team===p.imVT&&p.seit==null?` · seit ${String(p.imV).slice(0,4)}`:'';
  return`<div class="pkopf"><div class="pk-bild">${gesicht(p,96)}</div>
    <div class="pk-mitte"><div class="pk-name"><span class="pos ${p.pos}" title="${esc(pos)}">${p.pos}</span><h2>${esc(p.n)}</h2>${p.team>=0&&S.teams[p.team]&&S.teams[p.team].kap===p.id?'<span class="pk-kap" title="Kapitän der Mannschaft">Ⓒ Kapitän</span>':''}</div>
      <p class="pk-zeile">${esc(pos)} · ${zeile}${jung?` · ${sterneHtml(p,'Geschätztes Talent: so weit kann er sich noch entwickeln')}`:''}</p>
      <div class="pk-chips">${zustandChips(p,mine)}</div></div>
    <div class="pk-verein">${t&&!aus?wappen(p.team,40):''}<div><b>${t?esc(t.name)+(aus?` (${esc(gruppenName(avGruppe(t)))})`:''):'vereinslos'}</b>${p.team>=0?`<small>Vertrag bis Juni ${S.season+p.ct}${seit}</small>`:''}
      <span class="pk-mw" title="${mine?'Marktwert: so viel ist er heute auf dem Markt wert.':'Marktwert, geschätzt von deinem Trainerstab.'}">${fmt(v)}</span><small>${mine?'Marktwert':'Marktwert (geschätzt)'} · Gehalt ${fmt(p.sal)}</small></div></div>
    ${inline?'':'<button class="x" onclick="closeOv()" aria-label="Schließen">✕</button>'}</div>`;}
// Leistungsdaten dieser Saison je Wettbewerb (N15, N17): Spiele, Tore, Vorlagen, Gelb, Rot, Minuten; nur was das Spiel zählt, sonst „–“
function leistungKarte(p,aus){if(aus)return'';const x=p.sst||{},kt=p.kt||{},z=(n,w)=>`<tr><th scope="row">${n}</th>${w.map(v=>`<td class="num">${v==null?'–':v}</td>`).join('')}</tr>`;
  const liga=[x.sp||0,x.t||0,x.v||0,x.ge!=null?x.ge:(kt.liga||0),x.ro||0,x.min||0],pok=[x.ps||0,x.pt||0,x.pv||0,kt.pokal||0,null,null],sum=[liga[0]+pok[0],liga[1]+pok[1],liga[2]+pok[2],liga[3]+pok[3],liga[4],null];
  return`<div class="card band g-spiel"><h3>Leistung ${stSaison(S.season)}</h3><div class="tw"><table class="pk-leist"><thead><tr><th scope="col">Wettbewerb</th><th class="num" scope="col">${pkIc('sp','Spiele')}</th><th class="num" scope="col">${pkIc('t','Tore')}</th><th class="num" scope="col">${pkIc('v','Vorlagen')}</th><th class="num" scope="col">${pkIc('ge','Gelbe Karten')}</th><th class="num" scope="col">${pkIc('ro','Rote Karten')}</th><th class="num" scope="col">${pkIc('min','Minuten')}</th></tr></thead>
    <tbody>${z('Liga',liga)}${pok[0]||pok[3]?z('DFB-Pokal',pok):''}</tbody><tfoot>${z('Gesamt',sum)}</tfoot></table></div>
    </div>`;} /* „Seit Spielbeginn …“ steht nur noch unter Statistik, vorher doppelt in derselben Karte (10.12.2026) */
// Fähigkeiten und Fitness eigener Spieler (N14): schmale Balken dicht untereinander, Farbe nach Höhe, der Satz dazu im Hinweis
function faehigkeitenKarte(p,kad){const s=Math.round(p.str),zeile=(lbl,w,max,art,titel,anz)=>`<div class="mb" title="${esc(titel)}"><span class="mb-l">${lbl}</span><span class="mb-bar"><i class="${art}" style="width:${Math.max(3,Math.min(100,w/max*100)).toFixed(0)}%"></i></span><b>${anz}</b></div>`;
  const fit=Math.round(p.fit),ko=Math.round(p.ko),sp=Math.round(p.sp),lq=p.team>=0?Math.round(lastQuote(p)*100)/100:null,kd=kad?Math.round(kad):null;
  return`<div class="card band g-mannschaft"><h3>Fähigkeiten und Fitness</h3><div class="mbs">
    ${zeile('Stärke',s,99,kd==null?'':s>=kd?'good':s>=kd-5?'warn':'bad',`Stärke ${s} von 99${kd!=null?`, der Schnitt der besten 14 im Kader liegt bei ${kd}`:''}.`,s)}
    ${zeile('Form',p.form,20,p.form>=RP.form.mitte+2?'good':p.form<=RP.form.mitte-2?'bad':'warn','Form: Leistung gegenüber der Erwartung, Mitte ist 10. Gute Form beschleunigt die Entwicklung.',String(Math.round(p.form)))}
    ${zeile('Frische',fit,100,fit>=85?'good':fit>=70?'warn':'bad','Frische wirkt direkt auf die Stärke im Spiel. Unter 70 % fehlt spürbar Kraft.',fit+' %')}
    ${zeile('Kondition',ko,100,ko>=75?'good':ko>=55?'warn':'bad','Kondition ist der Trainingszustand: wie schnell die Frische sinkt und wiederkommt.',ko)}
    ${zeile('Spielpraxis',sp,100,sp>=70?'good':sp>=40?'warn':'bad','Spielpraxis kommt aus den Einsatzminuten der letzten Wochen.',sp+' %')}
    ${lq!=null&&!belastungRegler(p)?zeile('Belastung',lq,2,lq<1.3?'good':lq<1.5?'warn':'bad',lq<1.3?'Die Belastung der letzten Tage ist im Rahmen.':lq<1.5?'Er hat zuletzt mehr gemacht als gewohnt: erhöhtes Verletzungsrisiko.':'Deutlich mehr Belastung als gewohnt: hohes Verletzungsrisiko.',String(lq.toFixed(2)).replace('.',',')):''}</div>${belastungRegler(p)}</div>`;}
// Spielerkarte als Fenster (openP) oder eingebettet (spielerHtml mit inline, Transfermarkt auf einem Bildschirm, K35c W5c13). Jugend und Zweite haben eigene Karten.
function openP(id){const p=PIX.get(id);if(!p)return;if(istJugend(p))return openJ(p);if(istZweite(p))return openZ(p);
  if(TAB==='kader'&&p.team!==S.my&&typeof document!=='undefined'&&document.querySelector&&document.querySelector('.kd-schirm')){const kt=kwKacheln().find(k=>k.id==='transfers');if(!kt||!kwSperre(kt)){closeOv();tab('transfer');trWahl(id);return;}} /* fremder Spieler aus dem Kader: auf dem Transfermarkt zeigen (Prüfung HR1) */
  const sch=TAB==='kader'?'.kd-schirm':''; /* der Transfermarkt zeigt seit K35d W5d9 eine Akte ohne Felder, die Karte geht dort als Fenster auf */
  if(TAB==='transfer'&&p.team!==S.my){TF.sel=id;TF.selW=S;}
  if(sch&&typeof document!=='undefined'&&document.querySelector&&document.querySelector(sch)){closeOv();(TAB==='kader'?kaderWahl:trWahl)(id);return;} /* auf Transfermarkt und Kader nur eine Karte, sonst lesen Angebot und Vertrag die Felder der falschen (Prüfung HP1) */
  ov(spielerHtml(id));}
function spielerHtml(id,inline){const p=PIX.get(id);if(!p)return'';const mine=p.team===S.my,aus=istAusland(p),t=aus?avVon(p.team):p.team>=0?S.teams[p.team]:null,v=mine?value(p):wertSicht(p);let act=''; // aus: Spieler eines Auslandsvereins (K32)
  if(p.leihe)act=leiheKarte(p); // U10d
  else if(p.wech)act=`<div class="card"><h3>Vereinbarter Wechsel</h3><p>${mine||p.wech.von===S.my?'Verkauft':'Er'} ${p.wech.nach===S.my?`kommt zu dir`:`wechselt ${esc(wechselZu(p.wech))}`}, mit dem Transferfenster am ${esc(datumKurz(p.wech.ab))}${p.wech.preis?` (Ablöse ${fmt(p.wech.preis)})`:''}.</p><p class="dim">Bis dahin bleibt er ${esc(mitVerein('bei',vereinName(p)))}.</p></div>`; // K19 §5.6, U10a
  else if(mine)act=(frei('transfers')?`<div class="card band g-verein"><h3>Transferliste</h3>${lzHinweis('transfers')}${p.list?`<p>Steht für ${fmt(p.ask)} auf der Liste.</p><button onclick="setListed(${id},0)"${lzAus('transfers')}>Von der Liste nehmen</button>`:`<div class="form"><label>Ablöseforderung (Mio €) <input id="ask" type="number" step="0.1" min="0" value="${(v/1e6).toFixed(1)}" data-vorschlag="${(v/1e6).toFixed(1)}" data-spanne="${spanneUm(v/1e6,0.5,3)}"></label><button onclick="setListed(${id},1)"${lzAus('transfers')}>Auf die Transferliste setzen</button></div>`}${unverkaeuflichDu(p)?`<p>Unverkäuflich: Angebote gibt es nur noch zum Höchstpreis.</p><button onclick="setUnverkaeuflich(${id},0)"${lzAus('transfers')}>Nicht mehr unverkäuflich</button>`:`<button onclick="setUnverkaeuflich(${id},1)"${lzAus('transfers')}>Unverkäuflich</button>`}</div>`:'')+`
    ${interesseKarte(p)}`+(frei('vertraege')?`<div class="card band g-verein"><h3>Vertrag</h3><p>Läuft bis Juni ${S.season+p.ct} · ${fmt(p.sal)} pro Jahr</p>${vertragText(p)}<div class="form">${verlaengertNicht(p)?'<p class="dim">Will bei dieser Stimmung nicht verlängern.</p>':`${vertragFormular(p,gehaltForderung(p,false),S.my,false)}${vertragsAufschlag(p)>1?'<p class="dim">Er ist unzufrieden, deshalb teurer.</p>':''}${vtVon(p)&&vtVon(p).pause>S.tag?`<p class="dim">Vertagt bis ${esc(datumKurz(vtVon(p).pause))}</p>`:''}`}<div class="row"><select id="ext" aria-label="Laufzeit" data-vorschlag="${vtLaufzeitVorschlag(p)}">${[1,2,3,4,5].filter(y=>p.age>=18||y<=RVT.laufzeit.maxU18).map(y=>`<option value="${y}"${y===vtLaufzeitVorschlag(p)?' selected':''}>${y} ${y===1?'Jahr':'Jahre'}</option>`).join('')}</select><button onclick="extend(${id})"${lzAus('vertraege')}>Verlängern</button></div></div>${lzHinweis('vertraege')}<hr><button onclick="release(${id})"${lzAus('vertraege')}>Vertrag auflösen (Abfindung ${fmt(abfindung(p))})</button></div>`:`<div class="card band g-verein"><h3>Vertrag${lzSchloss('vertraege','Verträge')}</h3><p>Läuft bis Juni ${S.season+p.ct} · ${fmt(p.sal)} pro Jahr</p></div>`); /* gesperrte Bereiche ohne graue Formulare (K35c W5c7, N21) */
  else{const Fv=gehaltMitInteresse(p,wechselInteresse(p))||gehaltForderung(p,true),vorv=!!t&&p.ct===1&&vorvertragZeit(),ein=verhandlungVon(p)&&verhandlungVon(p).einig&&verhandlungVon(p).einig.bis>=S.tag?verhandlungVon(p).einig:null; // U10b: Vertrag mit dem Spieler, Vorvertrag
  act=`<div class="card"><h3>${t?'Transferangebot':'Vereinsloser Spieler'}</h3><div class="form">${t&&vorv?`<p>Sein Vertrag ${esc(mitVerein('bei',t.name))} endet im Sommer: Er kann einen Vorvertrag unterschreiben und kommt am 1. Juli ohne Ablöse.</p>`:t&&ein?`<p>Mit ${esc(t.name)} einig über ${fmt(ein.fee)}${ein.bonus?`, dazu ein Bonus von ${esc(bonusText(ein.bonus))}`:''}${ein.tausch&&PIX.get(ein.tausch.pid)?`, im Tausch geht ${esc(PIX.get(ein.tausch.pid).n)} zu ihnen`:''} (bis ${esc(datumKurz(ein.bis))}). Jetzt fehlt nur der Vertrag mit ihm.</p>${ein.fee?`<label class="pick"><input type="checkbox" id="raten"${ein.raten?' checked':''}> Ablöse in Raten: die Hälfte jetzt, der Rest mit ${Math.round(RFP.raten.aufschlag*100)} % Aufschlag in ${RFP.raten.monate} Monatsraten</label>`:''}`:t?`<p>${esc(t.name)} verlangt ${gegenGilt(verhandlungVon(p))?`jetzt ${fmt(askPrice(p))} (Gegenangebot nach Runde ${verhandlungVon(p).r} von ${RTR.runden.kauf})`:`etwa ${fmt(askPrice(p))}${p.list?' (Transferliste)':''}`}.${verhandlungVon(p)&&verhandlungVon(p).pause>S.tag?` Verhandlung abgebrochen bis ${esc(datumKurz(verhandlungVon(p).pause))}`:''}</p>${unverkaeuflichKI(p)?'<p class="dim">Schlüsselspieler mit langem Vertrag: unverkäuflich, gesprochen wird nur über den Höchstpreis.</p>':''}<p class="dim">${esc(fensterText())}</p><label>Dein Angebot (Mio €) <input id="fee" type="number" step="0.01" min="0" value="${mioAuf(askPrice(p))}" data-vorschlag="${mioAuf(askPrice(p))}" data-spanne="${spanneUm(askPrice(p)/1e6,0.5,2)}"></label><label class="pick"><input type="checkbox" id="raten"> Ablöse in Raten: die Hälfte jetzt, der Rest mit ${Math.round(RFP.raten.aufschlag*100)} % Aufschlag in ${RFP.raten.monate} Monatsraten</label>${aus?'':`<label><span>Dazu ein Bonus (Mio €) <span class="erkl-halt" onclick="event.preventDefault()">${lvI(`${t.name} rechnet ihn zur Hälfte an, einen Aufstiegsbonus außerhalb der ersten ${RTR.boni.arten.aufstieg.platz} Plätze nur zu ${Math.round(RTR.boni.wert*RTR.boni.arten.aufstieg.sonst*100)} %. Höchstens ${Math.round(RTR.boni.maxAnteil*100)} % der festen Ablöse.`)}</span></span> <input id="bonus" type="number" step="0.1" min="0" value="0" data-spanne="${spanneUm(askPrice(p)/1e6*RTR.boni.maxAnteil,0,1)}"></label><label>Bonus fällig <select id="bonusArt">${Object.entries(RTR.boni.arten).filter(([k])=>k!=='aufstieg'||myT().lg>1).map(([k,x])=>`<option value="${k}">${esc(x.name)}</option>`).join('')}</select></label>
      <label>Dazu im Tausch <select id="tausch"><option value="">– kein Tausch –</option>${squad(S.my).filter(tauschMoeglich).sort((a,b)=>b.str-a.str).map(q=>`<option value="${q.id}">${esc(q.n)} · ${q.fp||q.pos} · ${Math.round(q.str)} · zählt etwa ${fmt(tauschWert(q,t.id))}</option>`).join('')}</select></label>`}`:''}
    <h3>Vertrag mit ihm</h3>${vertragFormular(p,Fv,S.my,!t)}
    <label>Vertragslaufzeit <select id="yrs" data-vorschlag="${vtLaufzeitVorschlag(p)}">${[1,2,3,4,5].filter(y=>p.age>=18||y<=RVT.laufzeit.maxU18).map(y=>`<option value="${y}" ${y===vtLaufzeitVorschlag(p)?'selected':''}>${y} ${y===1?'Jahr':'Jahre'}</option>`).join('')}</select></label><button class="go" onclick="offer(${id})"${aus?lzAusAlle('transfers','ausland'):lzAus('transfers')}>${t?(vorv?'Vorvertrag anbieten':'Angebot abgeben'):'Verpflichten'}</button></div>${aus?lzHinweisAlle('transfers','ausland'):lzHinweis('transfers')}<p id="msg" class="msg" aria-live="polite"></p></div>`;}
  if(!mine&&!p.leihe&&!p.wech&&!frei(aus?'ausland':'transfers'))act=''; /* gesperrt: keine Karte, das Schloss steht an der Kachel (K35c W5c11) */ /* keine grauen Formulare (K35c W5c7, N21) */
  if(!p.leihe&&!p.wech&&!istAusland(p)&&frei('leihe'))act+=leiheKarte(p); /* Verleihen und Ausleihen erst, wenn die Lizenz es erlaubt (W5c7) */ // Verleihen, Ausleihen, in die Zweite (U10d)
  if(!mine&&!aus&&t)act+=bezKarte(p.team)+abwKarte(p); // Beziehung zu seinem Verein (K17, U12c), heimlich treffen (K20, U15)
  if(!mine)act+=scoutKarte(p);
  const kad=aus?avStaerke(t):p.team>=0?teamLevel(p.team):null,jung=p.age<=23;
  const werte=!mine?scoutWerte(p,kad):faehigkeitenKarte(p,kad); // schmale Balken statt der großen Regler (K35c W5c6, N14)
  const eig=bekannteEigenschaften(p),mks=mine?sichtbareMerkmale(p):merkmaleSicht(p).liste,RPm=RP.merkmale,RPe=RP.eigenschaften,opts=mine?lernOptionen(p):[],mkListe=l=>l.map(k=>`<span title="${esc(RPm[k].text||'')}">${esc(RPm[k].name)}</span>`).join(', ');
  const profil=`<div class="card band g-verein"><h3>Profil${mine&&!frei('lernziel')?lzSchloss('lernziel','Das Lernziel'):''}</h3><div class="facts">${p.geb?fact('Geboren',esc(datumAusIso(p.geb))):''}${p.imV&&p.team>=0&&p.team===p.imVT&&p.seit==null?fact('Im Verein seit',esc(datumAusIso(p.imV))):''}${mine?fact('Pflichtspiele',String(p.ppk||0)+(unerfahren(p)?' (unerfahren)':'')):''}</div>
    <p><b>Eigenschaften:</b> ${eig.length?eig.map(k=>`<span title="${esc(RPe[k].text||'')}">${esc(RPe[k].name)}</span>`).join(', '):mine?(p.wiv<p.ekw?'<span title="Der Co-Trainer kennt ihn noch nicht gut genug.">noch unbekannt</span>':'nichts Auffälliges'):'unbekannt'}</p>
    <p><b>Stärken:</b> ${mkListe(mks.filter(k=>!RPm[k].schwaeche))||'keine bekannten'}${!mine&&merkmaleSicht(p).hinweis?` <span class="dim">(${esc(merkmaleSicht(p).hinweis)})</span>`:''}</p>${mks.some(k=>RPm[k].schwaeche)?`<p><b>Schwächen:</b> ${mkListe(mks.filter(k=>RPm[k].schwaeche))}</p>`:''}
    ${mine&&p.lf&&Object.values(p.lf).some(v=>v>=10)?`<p class="dim">Aus den Spielen auf dem Weg zu: ${Object.entries(p.lf).filter(([k,v])=>v>=10&&RP.merkmaleWirksam.includes(k)).sort((x,y)=>y[1]-x[1]).map(([k,v])=>`${esc(RPm[k].name)} ${Math.round(v)} %`).join(', ')}</p>`:''}
    ${mine?`${frei('lernziel')?kartenWahl('Lernziel','lz',[['','Co-Trainer',!p.ls,'Der Co-Trainer wählt das Lernziel'],...(p.ls&&!opts.includes(p.ls.k)&&RPm[p.ls.k]?[[p.ls.k,RPm[p.ls.k].name,true,'aktuelles Lernziel']]:[]),...opts.map(k=>[k,RPm[k].name,!!(p.ls&&p.ls.k===k),`${RPm[k].text||''} (${RPm[k].s})`])],v=>`setLernziel(${id},'${v}')`):''}
      ${frei('umschulung')?kartenWahl('Umschulung','um',[['','keine',!p.um,'Keine Umschulung'],...Object.keys(RP.positionsNamen).filter(x=>p.um===x||!umschulungGrund(p,x)).map(x=>[x,x,p.um===x,`${RP.positionsNamen[x]}: jetzt ${Math.round(eignung(p,x)*100)} %, bis ${umschulungMax(p,x)} %`])],v=>`setUmschulung(${id},'${v}')`)+`
      <p class="dim">${esc(umschulungHinweis(p))}</p>`:''}
      <div class="pk-chips">${p.ls?`<span class="pk-chip good" title="Er lernt gerade ${esc(RPm[p.ls.k].name)}.">lernt ${esc(RPm[p.ls.k].name)} ${Math.round(p.ls.f)} %</span>`:''}<span class="pk-chip" title="So viele Spieler deines Vereins lernen gleichzeitig etwas, mehr Plätze gibt es mit besseren Trainern.">Einzeltraining ${squad(S.my).filter(x=>x.ls).length}/${lernPlaetze(S.my)}</span></div>`:''}</div>`;
  if(inline){ /* In der Kader-Ansicht als Untermenü statt einer langen Spalte (Test 6, 11.12.2026: „sonst lieber ein Untermenü“, vorher 1300 px zu scrollen) */
    const teile=[['ueber','Überblick',`<div class="grid pk-oben">${werte}</div>`],['profil','Profil',`<div class="grid">${profil}</div>`],['stimmung','Stimmung',mine?`<div class="grid">${stimmungKarte(p)}</div>`:''],
      ...(()=>{const i=mine?act.search(/<div class="card[^"]*"><h3>Vertrag/):-1; /* eigener Spieler: Wechsel (Transferliste, Interesse) und Vertrag getrennt, das Vertragsformular ist lang */
        const lk=mine&&typeof leiheKarte==='function'?leiheKarte(p):'',vt=act.slice(i),mit=i>0&&lk&&vt.includes(lk); /* Verleihen ist ein Wechsel, kein Vertrag (Test 8: eine Seite, eine Sache) */
        return i>0?[['wechsel','Wechsel',`<div class="grid">${act.slice(0,i)}${mit?lk:''}</div>`],['vertrag','Vertrag',`<div class="grid">${mit?vt.replace(lk,''):vt}</div>`]]:[['vertrag',mine?'Vertrag':'Wechsel',act?`<div class="grid">${act}</div>`:'']];})(),['stat','Statistik',`<div class="grid">${leistungKarte(p,aus)}${statKarte(p)}</div>`]].filter(x=>x[2]);
    const an=teile.find(x=>x[0]===PK_TEIL.t)||teile[0];
    return`${spielerKopf(p,mine,aus,t,v,jung,inline)}<div class="pk-teile wahlreihe" role="group" aria-label="Teil der Spielerkarte">${teile.map(([k,n])=>`<button type="button" aria-pressed="${k===an[0]}" data-f="pk-${k}" onclick="pkTeil('${k}')">${n}</button>`).join('')}</div>${an[2]}`;}
  return`${spielerKopf(p,mine,aus,t,v,jung,inline)}
  <div class="grid pk-oben">${leistungKarte(p,aus)}${werte}</div><div class="grid">${profil}${mine?stimmungKarte(p):''}${act}${statKarte(p)}</div>`;}
const PK_TEIL={t:'ueber'}; // gewählter Teil der Spielerkarte in der Kader-Ansicht, bleibt beim Wechsel des Spielers
function pkTeil(k){PK_TEIL.t=k;render();const b=typeof document!=='undefined'&&document.querySelector&&document.querySelector(`[data-f="pk-${k}"]`);if(b)b.focus();} // Kopf, Leistung, Fähigkeiten (K35c W5c6); Statistik und Vergleichen (K34 §5.9, U13)
// „Tag beenden“ (K01): erst Erinnerungen, dann dein Spiel (Vorbericht, Anpfiff, Konferenz), dann weiter bis zum nächsten Halt.
function tagBeenden(ohneErinnerung){if(LIVE){liveFrame();liveRender();return;}if(S.live){liveFortsetzen();if(LIVE)return;}if(CONF){confFrame();renderConf();return;}if(BUSY)return;
  if(S.karriereEnde){karriereAbschluss(true);return;} /* Karriere beendet: „Weiter“ zeigt den Abschluss, nicht wieder Saisonbilanz und Jobangebote (Lauf 40, T40.1, W5g1) */
  if(S.phase==='end'){showSummary();return;}if(S.fired){showFired();return;}
  if(!ohneErinnerung){const e=erinnerungenHart();if(e.length){zeigeErinnerungen(e);return;}}
  if(heuteMeinSpiel()){showPre(meinSpiel(S.tag));return;}
  if(heuteTestLive()){showPreTest();return;} /* Testspiel live ansehen (K11) */
  weiterUI();}
// Brief-Ton (K41, W5f3): nach „Weiter“ ein kurzer Ton, wenn eine neue Ereigniskarte oder ein neues Angebot für einen deiner Spieler wartet. Nur Klang.
// Verglichen werden die Objekte, nicht die Anzahl: fällt eine alte Karte weg und kommt eine neue dazu, klingt er trotzdem (Prüfung GE4).
const briefStand=()=>[...((S.karten&&S.karten.offen)||[]),...(S.offers||[]),...(typeof offeneEreignisse==='function'?offeneEreignisse().map(e=>e[0]):[])]; /* auch neue Entscheidungen in der Post klingeln (W5i1) */
function weiterUI(){erinnerungen(); /* der Tag geht weiter: die Hinweise von heute gelten als gesehen, die nächsten kommen frühestens in einer Woche (Prüfung IJ1). Hier statt in tagBeenden, damit „Aufstellung ändern“ im Vorbericht sie nicht verbraucht (IK3) */if(typeof tourTag==='function')tourTag(); /* erst, wenn der Tag wirklich weitergeht (Prüfung HT7); die Tour endet dann (HU5) */const vor=new Set(briefStand()),t0=S.tag;BUSY=true;let n=0;try{n=weiter();}catch(e){fehlerToast(e);}finally{BUSY=false;}
  closeOv();TAB='buero';if(typeof ereignisWeiter==='function')ereignisWeiter();if(typeof szenePause==='function')szenePause(t0); /* Szene vor dem Zeichnen, damit kein Ereignisfenster darunter aufgeht (W5g3, T40.3) */render();window.scrollTo(0,0);if(S.phase==='end')showSummary();else if(S.fired)showFired();else if(n>1)toast(`${n} Tage weiter: ${datumMittel(S.tag)}`);
  const evAuf=typeof ovEl!=='undefined'&&ovEl&&ovEl.querySelector&&ovEl.querySelector('.ev-dlg'); /* ging ein Ereignis von selbst auf, klingt schon Gong oder Alarm, kein Brief dazu (Prüfung IP5) */
  if(!S.fired&&S.phase!=='end'&&!evAuf&&briefStand().some(x=>!vor.has(x)))klang('brief');} /* Winterpause als Szene (W5d15): steht seit W5g3 vor render() */
function zeigeErinnerungen(E,nurAnsehen){ov(`${nurAnsehen?'<div class="phead"><h2>💡 Hinweise</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>':'<h2>Sicher? Du kannst noch …</h2>'}<div class="opts">${E.map(e=>`<div class="card"><p>${e.text}</p><div class="row between"><button onclick="closeOv();${e.ev?`ereignisOeffnen('${e.ev}')`:`tab('${e.tab}')`}">${e.knopf}</button><label class="pick"><input type="checkbox" onchange="erinnerungAus('${e.art}',this.checked)"> nicht mehr erinnern</label></div></div>`).join('')}</div>
  <div class="row zg-knoepfe" style="margin-top:12px"><button onclick="closeOv()">${nurAnsehen?'Schließen':'Doch nicht'}</button><button class="go" id="trotzdem" onclick="closeOv();tagBeenden(${nurAnsehen?'':1})">${nurAnsehen?'Weiter ▶':'Trotzdem weiter ▶'}</button></div>`);} /* aus 💡 heraus fragt „Weiter“ noch nach echten Folgen (Prüfung IJ2) */
function erinnerungAus(art,aus){S.einst=S.einst||{aus:{}};S.einst.aus=S.einst.aus||{};if(aus)S.einst.aus[art]=1;else delete S.einst.aus[art];save();}
function showPre(e){const t=myT(),f=paarung(e),out=squad(S.my).filter(p=>!avail(p));
  ov(`<h2>${esc(spielName(e))} · ${spielZeit(e)} Uhr</h2>${f?`<div class="board"><div class="t">${esc(tn(f[0]))}</div><div class="score">–:–</div><div class="t">${esc(tn(f[1]))}</div></div>${tauziehenNaechstes()}`:'<p>Der Gegner wird jetzt ausgelost.</p>'}
    <p>Deine Elf: ${t.form}, ${STIL_NAME[t.stil]||STIL_NAME.ausgewogen}, ${AUSRICHTUNG[t.tac]||AUSRICHTUNG.N}, Einsatz ${EINSATZ[t.ein]}${(t.einstellung||'normal')!=='normal'?`, <b>${EINSTELLUNG_NAME[t.einstellung]}</b>`:''}.${f?` Schiedsrichter: ${esc(schiriText(schiriFuer(f[0],f[1],hash32(['spiel',S.season,S.tag,f[0],f[1]].join('|')))))}.`:''}${f?gegnerStile(f[0]===S.my?f[1]:f[0])+(typeof gegnerStaerkenText==='function'?gegnerStaerkenText(f[0]===S.my?f[1]:f[0],e):'')+gegnerBeobachtenText():''}${out.length?` <span class="dim">Fehlen: ${out.map(p=>esc(p.n)).join(', ')} – werden automatisch ersetzt.</span>`:''}</p>
    <div class="row zg-knoepfe"><button onclick="closeOv();tab('aufst')">Aufstellung ändern</button><button id="sofort" onclick="kickoff()" title="Der Co-Trainer entscheidet im Spiel">Sofort berechnen</button><button class="go" id="kick" onclick="kickoffLive()">Live anpfeifen ▶</button></div>`);} /* R1: Hauptknopf rechts mit Symbol */
// Gegneranalyse (K06 §4): die zuletzt gespielten Stile, ohne Gewähr (Scout und Co-Trainer machen es mit K16, K18 genauer)
function gegnerStile(id){if(id>=1000)return'';const t=S.teams[id];if(!t||!t.stile||!t.stile.length)return'';const ch=trainerVon(id);return` <span class="dim">${esc(t.name)}${ch?` (Trainer ${esc(ch.n)}, Lieblingsstil ${esc(STIL_NAME[ch.stil]||ch.stil)}, vor Mikrofonen ${esc((PRESSE.profile[medienProfil(ch)]||{name:'?'}).name)})`:''} spielte zuletzt: ${t.stile.slice().reverse().map(k=>STIL_NAME[k]).join(', ')} (${t.form}).</span>`;}
function kickoff(){if(BUSY||CONF)return;BUSY=true;let out=null;try{out=tagesSpiele(S.tag);LAST=out;save();}catch(e){fehlerToast(e);}finally{BUSY=false;}if(out&&out.list.length)showConf(out);else weiterUI();}
function showConf(out){const maxM=out.list.some(r=>r.ev.some(e=>e.m>90))?120:90;CONF={out,min:0,speed:1,maxM,done:false};confFrame();renderConf();CONF.timer=setInterval(tickConf,110);}
function confFrame(){const g=CONF.out.gruppen,mg=g.find(x=>x.list.includes(CONF.out.mine))||g[0];CONF.btn=0;ov(`<div class="row between"><h2 style="margin:0">${esc(mg.titel)}${mg.art==='liga'?' · Konferenz':''}</h2><span class="clock" id="cf-clock"></span></div><div class="conf" id="cf-body"></div><div class="row" id="cf-btns"><button id="cf-speed" onclick="confSpeed()">Schneller</button><button onclick="confEnd()">Zum Abpfiff</button></div>`);}
function confSpeed(){if(!CONF)return;CONF.speed=CONF.speed===1?4:1;const b=document.getElementById('cf-speed');if(b)b.textContent=CONF.speed===1?'Schneller':'Normal';}
function confEnd(){if(!CONF)return;CONF.min=CONF.maxM;tickConf();}
function tickConf(){if(!CONF)return;CONF.min=Math.min(CONF.maxM,CONF.min+CONF.speed);if(CONF.min>=CONF.maxM&&!CONF.done){CONF.done=true;clearInterval(CONF.timer);if(typeof szeneAbpfiffSpiel==='function')szeneAbpfiffSpiel(CONF.out.mine);}renderConf();} /* Szene zum Abpfiff (W5d15) */
function scoreAt(r,mn){const s=[0,0];r.ev.forEach(e=>{if(e.t==='G'&&e.m<=mn)s[e.s]++;});return s;}
function evText(e,r){const tm=esc(tn(e.s?r.a:r.h)),k=e.m*7+e.s*3;
  if(e.t==='G'){const L=(e.art&&TICKER_ARTEN[e.art])||TICKER_TOR;return`<b>${esc(L[k%L.length].replace('{n}',e.n).replace('{sc}',e.sc.join(':')))}</b>${e.vn?` (Vorlage ${esc(e.vn)})`:''} <span class="dim">${tm}</span>`;} // Vorlage seit U13 (K34 §5.4)
  if(e.t==='C')return esc(e.x||TICKER_CHANCE[k%TICKER_CHANCE.length].replace('{n}',e.n).replace('{gk}',e.gk));
  if(e.t==='Y')return`Gelbe Karte für ${esc(e.n)} <span class="dim">${tm}</span>`;
  if(e.t==='R')return`<b>${e.gy?'Gelb-Rot':'Rote Karte'}</b> für ${esc(e.n)} <span class="dim">${tm}</span>`;
  if(e.t==='I')return`${esc(e.n)} verletzt sich. <span class="dim">${tm}</span>`;
  if(e.t==='S')return`Wechsel: ${esc(e.n)} kommt für ${esc(e.aus)}. <span class="dim">${tm}</span>`;
  if(e.t==='E')return`Elfmeter ${e.nr}: ${esc(e.n)} ${e.tor?'trifft':'<b>verschießt</b>'} (${e.st.join(':')}) <span class="dim">${tm}</span>`;
  if(e.t==='P')return`<b>Elfmeterschießen: ${e.pen[0]}:${e.pen[1]}</b>`;return esc(e.x||'');}
// Konferenz nach Anstoßzeit (K05 §4.1): live nur Spiele mit derselben Anstoßzeit, frühere schon beendet, spätere noch nicht angepfiffen
function omKonf(r,meinAnstoss,mn,fertig){if(fertig||r.min==null||meinAnstoss==null||r.min===meinAnstoss)return om(r,fertig?999:mn,fertig,r.min!==meinAnstoss);
  if(r.min<meinAnstoss)return om(r,999,true,true);return`<div class="om"><span><small class="dim">${uhr(r.min)}</small> ${esc(tn(r.h))}</span><span class="s">–:–</span><span>${esc(tn(r.a))}</span></div>`;}
function om(r,mn,done,zeit){const s=scoreAt(r,mn),hot=r.ev.some(e=>e.t==='G'&&e.m<=mn&&e.m>mn-4);return`<div class="om ${hot&&!done?'hot':''}"><span>${zeit&&r.min!=null?`<small class="dim">${uhr(r.min)}</small> `:''}${esc(tn(r.h))}</span><span class="s">${s[0]}:${s[1]}${done&&r.pen?'<small> i.E.</small>':''}</span><span>${esc(tn(r.a))}</span></div>`;}
function renderConf(){const c=CONF;if(!c)return;if(!document.getElementById('cf-body'))confFrame();const o=c.out,mn=Math.floor(c.min);let mine='';
  if(o.mine){const r=o.mine,sc=scoreAt(r,mn);const et=!!r.pen||r.ev.some(e=>e.m>90),end=et?120:90;
    const L=r.ev.filter(e=>e.m<=mn&&(e.t!=='P'||c.done)&&(e.t!=='E'||c.done)).map((e,i)=>({m:e.m,h:evText(e,r),t:e.t,o:e.t==='P'?2:0,i}));
    L.push({m:0,h:'Anpfiff.',t:'K',o:1});if(mn>=45)L.push({m:45,h:'Halbzeit.',t:'K',o:1});if(et&&mn>=90)L.push({m:90,h:'Verlängerung.',t:'K',o:1});if(mn>=end)L.push({m:end,h:r.pen?'Ende der Verlängerung.':'Abpfiff.',t:'K',o:1});
    L.sort((a,b)=>b.m-a.m||b.o-a.o||(b.i||0)-(a.i||0));
    mine=`<div><div class="board"><div class="t">${esc(tn(r.h))}</div><div class="score">${sc[0]}:${sc[1]}</div><div class="t">${esc(tn(r.a))}</div></div>${c.done&&r.pen?`<p class="dim" style="margin-top:6px;text-align:center">Elfmeterschießen ${r.pen[0]}:${r.pen[1]}</p>`:''}<div class="tick">${L.map(e=>`<div><span>${e.m}'</span><i class="ic ${e.t}"></i><span>${e.h}</span></div>`).join('')}</div></div>`;}
  const ma=o.mine?o.mine.min:null,grp=o.gruppen.map(g=>{const oth=g.list.filter(r=>r!==o.mine).sort((a,b)=>(a.min||0)-(b.min||0));return oth.length?`<h3>${g.list.includes(o.mine)?(g.art==='pokal'?'Weitere Pokalspiele':g.art==='liga'?`${ligaName(g.e.lg)}, weitere Spiele des Tages`:esc(g.titel)):esc(g.titel)}</h3><div class="others">${oth.map(r=>omKonf(r,ma,mn,c.done)).join('')}</div>`:'';}).join('');
  document.getElementById('cf-body').innerHTML=`${mine||'<div><p class="dim">Dein Verein spielt heute nicht.</p></div>'}<div>${grp}</div>`;
  document.getElementById('cf-clock').textContent=c.done?'Ende':mn+"'";
  if(c.done&&!c.btn){c.btn=1;document.getElementById('cf-btns').innerHTML='<button class="go" id="cf-next" onclick="closeConf()">Weiter ▶</button>';const n=document.getElementById('cf-next');if(n)n.focus();}}
// Nach der Konferenz endet der Spieltag: weiter bis zum nächsten Halt
function closeConf(){if(CONF)clearInterval(CONF.timer);CONF=null;BUSY=false;weiterUI();}
function showSummary(){const sm=S.summary;if(!sm)return;let szT=false;if(!sm.szene&&typeof szeneSaison==='function'){sm.szene=1;szT=szeneSaison(sm,()=>titelFeier(sm));} /* Meister, Pokal, Auf- oder Abstieg als Szene, einmal (W5d15) */const L=ids=>ids.map(id=>esc(tn(id))).join(', ');
  ov(`<h2 class="sb-titel">Saisonbilanz ${sm.season}/${(sm.season+1)%100}</h2>
  <div class="facts">${fact('Dein Platz',sm.pos+'. ('+sm.lg+'. Liga)')}${fact('Ziel',sm.ok?'erreicht':'verfehlt')}${fact('Finanzsaldo',fmt(sm.fin))}${fact('Vorstand',Math.round(S.trust)+' %')}${S.privat?fact('Privatkonto',fmt(S.privat.konto)):''}${(v=>{const i=v.indexOf(', ');return`<div class="fact-breit"><span class="lbl">Verletzungen</span><b>${i>0?v.slice(0,i):v}</b>${i>0?`<span class="dim fact-sub">${v.slice(i+2)}</span>`:''}</div>`;})(String(sm.verl!=null?sm.verl:verletzungsBilanzText(S.my)))}</div>
  <p>Deutscher Meister: <b>${esc(tn(sm.champ))}</b> · Meister 2. Liga: <b>${esc(tn(sm.champ2))}</b> · Meister 3. Liga: <b>${esc(tn(sm.champ3))}</b></p>
  <p><b>1./2. Liga:</b> Absteiger ${L(sm.down)} · Aufsteiger ${L(sm.up)} · Relegation: ${esc(sm.relRes)} → <b>${esc(tn(sm.rw))}</b> spielt in der 1. Liga.</p>
  <p><b>2./3. Liga:</b> Absteiger ${L(sm.down2)} · Aufsteiger ${L(sm.up3)} · Relegation: ${esc(sm.rel2Res)} → <b>${esc(tn(sm.rw2))}</b> spielt in der 2. Liga.</p>
  <p><b>3. Liga/Regionalliga:</b> Absteiger ${L(sm.down3)} · Aufsteiger ${L(sm.up4)}${sm.rlText?` <span class="dim">(${esc(sm.rlText)})</span>`:''}</p>
  <p>DFB-Pokalsieger: <b>${sm.cup!=null?esc(tn(sm.cup)):'–'}</b> · Torschützenkönig: ${esc(sm.ts)}</p>${sm.zw?`
  <p><b>Zweite Mannschaft:</b> ${esc(sm.zw)}</p>`:''}
  ${S.fired?"":sommerKarte()} <!-- Sommerpause nach den Ergebnissen, direkt über den Knöpfen (10.12.2026) -->
  ${S.fired?'<p class="neg"><b>Du musst gehen: Der Verein trennt sich von dir.</b></p><div class="row"><button class="go" onclick="showFired()">Jobangebote ansehen ▶</button></div>':`<p class="dim">Jetzt beginnt die Sommerpause: Urlaub bis zum Trainingsauftakt, am 1. Juli der Saisonwechsel mit neuen Verträgen und Sponsorangeboten.</p><div class="row zg-knoepfe"><button onclick="closeOv()">Später</button><button class="go" onclick="sommerpause();closeOv();TAB='buero';render();if(typeof szeneZeigen==='function')szeneZeigen('szene_sommerpause',{text:'Sommerpause',immer:true})">Weiter in die Sommerpause ▶</button></div>`}`);if(!szT)titelFeier(sm);} /* Konfetti nach der Szene (Prüfung ID6) */
function showFired(){if(!S.jobs)mkJobs();{const k=S.season+'|'+S.tag;let sz=false;if(S.szFired!==k&&typeof szeneZeigen==='function'){S.szFired=k;sz=szeneZeigen(S.ruecktritt?'szene_abschied_karton':'szene_vorstand_entlassung',{immer:true,text:S.ruecktritt?'Zurückgetreten':'Entlassen',danach:entlassungSequenz});}if(!sz)entlassungSequenz();} /* Szene einmal je Tag, danach die Lampe (Prüfung ID2, ID6) */ov(`${S.ruecktritt?`<h2>Zurückgetreten</h2><p>Du hast ${esc(myT().name)} verlassen.`:`<h2>Entlassen!</h2><p>Der Vorstand ${esc(mitVerein('von',myT().name))} hat dir das Vertrauen entzogen.`} Diese Vereine bieten dir einen Job an:</p>${mitnehmenText()}
  <div class="opts">${S.jobs.map(id=>{const t=S.teams[id];return`<button class="opt" onclick="takeJob(${id})"><b>${chip(id)}${esc(t.name)}</b><span>${t.lg}. Liga · Platz ${rank(t.lg,id)} · Kontostand ${fmt(t.cash)} · dein Gehalt etwa ${fmt(trainerGehalt(id))} je Saison</span></button>`;}).join('')}</div>
  <div class="row"><button onclick="confirmNew()">Stattdessen neues Spiel</button><button type="button" onclick="karriereAbschluss(false)">Karriere beenden …</button></div>`);} /* Trainerteam mitnehmen (K16 §5, K16b) über den Jobangeboten (Prüfung DU6) */
// Was außer dem Spielstand im Browser-Speicher dieser Seite liegt (eigene Wappen, Einstellungen), in Zeichen wie die Grenze (Prüfung GK6)
function speicherUebrig(){let n=0;try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k==null||k===REGELN.spielstand.schluessel)continue;n+=k.length+(localStorage.getItem(k)||'').length;}}catch(e){}return n;}
// Spielstand (Diskette oben rechts) und Einstellungen (Zahnrad), seit 30.11.2026 getrennt (Wunsch des Nutzers: beides als Bild in der Ecke, nicht als Kachel).
// menu() oder menu('stand'): Sichern, Laden, Karriere, Fehlermeldung, Neues Spiel. menu('einst'): Schrift, Größe, Animationen, Wappen, Klang, Erinnerungen, Meldungen, neue Regeln.
function menu(teil){if(teil==='einst'){einstellungen();return;}let j='',size='';try{j=JSON.stringify(S);let g=j.length,pk=false;try{const r=localStorage.getItem(REGELN.spielstand.schluessel);if(r){g=r.length;pk=istGepackt(r);}}catch(e){} /* was wirklich im Speicher liegt, gepackt oder nicht (hilfen.js) */
  size=Math.round(j.length/1024)+' KB'+(APP_SPEICHER()?', als Datei auf diesem Rechner':(pk?', im Browser gepackt':'')+', mit Wappen und Einstellungen etwa '+Math.round(100*(g+speicherUebrig())/REGELN.spielstand.browserGrenze)+' % des Browser-Speichers');}catch(e){}
  ov(`<div class="phead"><h2>Spielstand</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>
  <p>${APP_SPEICHER()?'Der Spielstand wird nach jedem Spieltag automatisch als Datei auf diesem Rechner gespeichert. Mit „Als Datei sichern“ legst du eine Kopie an, zum Beispiel für einen anderen Rechner.':'Der Spielstand wird nach jedem Spieltag automatisch in diesem Browser gespeichert. Der Browser kann ihn aber verlieren, wenn sein Speicher voll ist oder Seitendaten gelöscht werden (Safari löscht sie nach sieben Tagen ohne Besuch). Sichere ihn deshalb ab und zu als Datei. Mit der Datei kannst du auch auf einem anderen Gerät weiterspielen.'}</p>
  <div class="card"><h3>Spielstand sichern (${size})</h3><div class="row" style="margin-bottom:8px"><button onclick="saveDatei()">Als Datei sichern</button><button onclick="dateiWaehlen()">Datei laden</button>${dateiFeld()}</div><p class="dim">Oder als Text-Code zum Kopieren:</p><textarea id="exp" readonly aria-label="Spielstand als Text zum Kopieren">${esc(j)}</textarea><div class="row" style="margin-top:8px"><button onclick="copyExp()">Code kopieren</button></div></div>
  <div class="card"><h3>Spielstand-Code laden</h3><textarea id="imp" placeholder="Code hier einfügen" aria-label="Spielstand-Code zum Laden"></textarea><div class="row" style="margin-top:8px"><button onclick="importSave()">Laden</button></div></div>
  ${S.hist.length?`<div class="card mn-karriere"><h3>Deine Karriere</h3>${S.hist.map(h=>`<p>${h.s}/${(h.s+1)%100}: ${esc(h.team)}, ${h.lg}. Liga, Platz ${h.pos} ${h.ok?'✓':''}</p>`).join('')}</div>`:''}
  <p class="dim">Flutlicht Manager ${esc(REGELN.spielversion||'')} · Schwierigkeit: ${stufe().name}${S.mitw?' (mitwachsend)':''} · Startwert für den Zufall (Seed): ${S.seed} · Spielstand-Version ${S.v}</p>
  <div class="row"><button onclick="fehlerberichtKopieren()" title="Version, Seed, Datum und Ansicht zum Einfügen in eine Fehlermeldung">Angaben für eine Fehlermeldung kopieren</button><button onclick="confirmNew()">Neues Spiel beginnen</button></div>
  <textarea id="fehlerbericht" readonly hidden aria-label="Angaben für eine Fehlermeldung">${esc(fehlerberichtText())}</textarea>`);}
// Einstellungen (Zahnrad oben rechts): Schrift, Größe und Animationen gelten je Gerät; Erinnerungen, Meldungsdichte und neue Regeln gehören zum Spielstand
const einstWahl=(name,stufen,an,setzen)=>`<div class="wahlreihe" role="group" aria-label="${esc(name)}">${stufen.map(([k,l])=>`<button type="button" aria-pressed="${an===k}" data-f="${setzen}:${k}" onclick="${setzen}('${k}');einstellungen('${setzen}:${k}')">${esc(l)}</button>`).join('')}</div>`;
// fokus: nach einer Wahl liegt der Fokus wieder auf demselben Knopf, nicht auf dem Schließen-Knopf (Prüfung HJ9)
// Über das Spiel (N44): Datenquellen, vorher auf dem Startbildschirm
function ueberDasSpiel(){return`<div class="card"><h3>Über das Spiel</h3><p>Fußballmanager für die Saison 2026/27: 1. bis 3. Liga, DFB-Pokal, Transfers, Stadion, Finanzen, Vorstand.</p>
  <details><summary>Datenquellen</summary><p class="dim" data-bleibt>Kader aller 36 Vereine: deutsche Wikipedia, Stand Ende August bis Ende Oktober 2026. Die Stärkewerte sind geschätzt. Korrekturen gehören in die Datei daten/spieler.js, nicht ins Spiel. Nachwuchsspieler, Vereinslose, die Kader der 3. Liga und die Amateurklubs im Pokal sind erfunden. Die 208 Auslandsvereine tragen echte Namen (höchste Ligen 2026/27), ihre Spieler sind erfunden. Die 3. Liga erreichst du per Abstieg oder Jobwechsel.</p></details></div>`;} /* Tabelle der Lernstufen hier statt in der Hauptquest (K35d N60) */
function einstellungen(fokus){const D=REGELN.darstellung;
  ov(`<div class="phead einst-kopf"><h2>Einstellungen</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>
  <div class="card"><h3>Darstellung</h3><p class="dim" data-falten>Gilt für dieses Gerät, nicht für den Spielstand.</p>
    <p style="margin:10px 0 6px"><b>Ansicht des Büros</b> <span class="dim">(beide führen zu denselben Seiten)</span></p>${einstWahl('Ansicht des Büros',Object.entries(D.ansicht.stufen),ansichtLesen(),'ansichtSetzen')}
    <p style="margin:12px 0 6px"><b>Kacheln</b> <span class="dim">(${KACHELBILDER.length} von ${kwKacheln().length} Kacheln haben schon ein Bild, die übrigen zeigen die Zeichnung)</span></p>${einstWahl('Kacheln',Object.entries(D.kachelbild.stufen),kachelbildLesen(),'kachelbildSetzen')}
    <p style="margin:12px 0 6px"><b>Szenen</b> <span class="dim">(Bild zum Abpfiff, zu Titeln und mehr, überspringbar)</span></p>${einstWahl('Szenen',Object.entries(D.szenen.stufen),szenenLesen(),'szenenSetzen')}
    <p style="margin:12px 0 6px"><b>Intro</b> <span class="dim">(Video beim Programmstart, überspringbar)</span></p>${einstWahl('Intro',Object.entries(D.intro.stufen),introLesen(),'introSetzen')}${typeof SZENEN!=='undefined'&&SZENEN&&SZENEN.vid&&SZENEN.vid.intro?'<div class="row" style="margin-top:6px"><button type="button" onclick="introZeigen(true)">Intro ansehen</button></div>':''}
    <p style="margin:12px 0 6px"><b>Schrift der Überschriften</b></p>${einstWahl('Schrift der Überschriften',Object.entries(D.schrift.stufen),schriftLesen(),'schriftSetzen')}
    <p style="margin:12px 0 6px"><b>Größe</b> <span class="dim">(gilt für alles im Spiel, auch ohne Strg und Plus)</span></p>${einstWahl('Größe',D.groesse.stufen.map(g=>[String(g),g+' %']),String(groesseLesen()),'groesseSetzen')}${groesseHinweis()}
    <p class="dim" style="margin-top:12px">Kurze Animationen bei Toren und großen Momenten (aus, wenn dein Gerät „weniger Bewegung“ will):</p><div class="form">${Object.entries(D.sequenzen.stufen).map(([k,l])=>`<label class="pick"><input type="radio" name="sequenzen" ${sequenzStufe()===k?'checked':''} onchange="sequenzSetzen('${k}')"> ${esc(l)}</label>`).join('')}</div></div>
  ${S?`<div class="card"><h3>Tour mit dem Co-Trainer</h3><p class="dim">Er zeigt dir Kader, Aufstellung, Sponsor und „Weiter“. Du klickst selbst.</p><button type="button" onclick="tourStarten()">Tour starten</button></div>`:''}
  ${klangKarte()}${S?liveAnhaltenKarte():''}${S?eigeneWappenKarte():''}
  ${S?`<div class="card"><h3>Erinnerungen vor „Weiter“</h3><p class="dim" data-falten>Sie erscheinen nur, wenn wirklich etwas offen ist.</p><div class="form">${Object.entries(RK.erinnerungen).map(([k,l])=>`<label class="pick"><input type="checkbox" ${erinnerungAn(k)?'checked':''} onchange="erinnerungAus('${k}',!this.checked)"> ${l}</label>`).join('')}</div></div>
  <div class="card"><h3>Meldungsdichte</h3><p class="dim">Wie oft dich Ereigniskarten mit einer Entscheidung anhalten. Was darüber hinausgeht, entscheidet der Co-Trainer, die Karten selbst kommen gleich oft.</p><div class="form">${Object.entries(RKT.dichte.stufen).map(([k,o])=>`<label class="pick"><input type="radio" name="dichte" ${kartenDichteStufe()===k?'checked':''} onchange="kartenDichteSetzen('${k}')"> ${esc(o.name)}</label>`).join('')}</div></div>
  <div class="card"><h3>Neue Regeln ausprobieren</h3><p class="dim">Diese Regeln sind fertig, aber noch nicht vermessen. Sie gelten für alle Vereine und nur in diesem Spielstand. Du kannst sie jederzeit wieder ausschalten.</p><div class="form">${(REGELN.experimente||[]).map(x=>`<label class="pick"><input type="checkbox" ${experimentAn(x.k)?'checked':''} onchange="experimentSetzen('${x.k}',this.checked)"> <b>${esc(x.name)}</b> <span class="dim">${esc(x.text)}</span></label>`).join('')}</div></div>
  <div class="row"><button onclick="showLizenz()">Lizenz und Lernstufen</button>${S&&S.lizenz?'<button type="button" onclick="lizenzWerWas()">Wer was macht ›</button>':''}</div>`:''}${ueberDasSpiel()}<div class="card"><h3>Karriere</h3><div class="row"><button type="button" id="ka-ende" onclick="karriereAbschluss(false)">Karriere beenden …</button></div></div>`); /* „Wer was macht“ jetzt als eigenes Fenster (Test 6) */ /* Über das Spiel (K35d N44); die Lernstufen-Tabelle als letzte Karte (Prüfung IS4) */
  if(fokus&&typeof document!=='undefined'){const b=[...document.querySelectorAll('.ovb [data-f]')].find(x=>x.getAttribute('data-f')===fokus);if(b)b.focus();}}
// Fehlermeldung für die Alpha (29.11., popolupo): kurze Angaben zum Kopieren, damit sich ein Fehler nachstellen lässt. Der Spielstand selbst kommt über „Als Datei sichern“.
function fehlerberichtText(){const t=S&&S.teams?S.teams[S.my]:null,lz=S&&S.lizenz&&S.lizenz.an?`, Lizenz ${lizenzName(S.lizenz.stufe)}`:'';
  return[`Flutlicht Manager ${REGELN.spielversion||''}`,`Seed ${S.seed}, Spielstand-Version ${S.v}`,`Saison ${S.season}/${(S.season+1)%100}, ${datumLang(S.tag)}, Phase ${S.phase}${S.fired?', entlassen':''}`,
    t?`Verein ${t.name} (${t.lg}. Liga)`:'ohne Verein',`Ansicht ${TAB}, Schwierigkeit ${stufe().name}${lz}`,`${APP_SPEICHER()?'Windows-App':'Browser'}`,'Was ist passiert? (bitte ergänzen)'].join('\n');}
function fehlerberichtKopieren(){const ta=document.getElementById('fehlerbericht'),text=ta?ta.value:fehlerberichtText(),fertig=()=>toast('Angaben kopiert. Bitte mit einer kurzen Beschreibung weitergeben, dazu wenn möglich den Spielstand als Datei.');
  const markieren=()=>{if(ta){ta.hidden=false;ta.select();}toast('Text ist markiert – bitte manuell kopieren.');};
  try{navigator.clipboard.writeText(text).then(fertig,markieren);}catch(e){markieren();}}
function copyExp(){const ta=document.getElementById('exp');const done=()=>toast('Code kopiert.');try{navigator.clipboard.writeText(ta.value).then(done,()=>{ta.select();toast('Text ist markiert – bitte manuell kopieren.');});}catch(e){ta.select();toast('Text ist markiert – bitte manuell kopieren.');}}
// Laden aus Datei oder Text-Code (L1, Prüfung GK): erst gründlich prüfen (GK2), bei einer laufenden oder im Browser gespeicherten Karriere nachfragen (GK1),
// dann übernehmen. Der Browser-Speicher wird erst überschrieben, wenn sich der neue Stand zeichnen ließ. Sonst bleibt der alte Stand, im Fenster und im Browser.
let LADE_KANDIDAT=null;
function spielstandFehler(d){const V=REGELN.spielstand.version;if(!d||typeof d!=='object'||!Array.isArray(d.teams)||!Array.isArray(d.pl))return'Der Code ist ungültig.';
  if(d.v!==V)return typeof d.v==='number'&&d.v>V?'Dieser Spielstand stammt aus einer neueren Version des Spiels. '+(APP_SPEICHER()?'Installiere die neueste Version des Spiels.':'Lade die Seite neu, vielleicht gibt es ein Update.'):'Dieser Spielstand stammt aus einer älteren Version und passt nicht mehr.'; // GK5
  if(d.teams.length<20||d.pl.length<300||typeof d.my!=='number'||!Number.isInteger(d.season)||typeof d.tag!=='number'||!Array.isArray(d.news)||!d.teams.every(t=>t&&typeof t.name==='string'))
    return'Die Datei enthält keinen vollständigen Spielstand.';
  return'';}
const saisonText=s=>`${s}/${String((s+1)%100).padStart(2,'0')}`;
function importSave(txt){let d=null;try{d=JSON.parse(txt!=null?txt:document.getElementById('imp').value);}catch(e){}
  const f=spielstandFehler(d);if(f){toast(f);return;}
  if(S||hasSave()){LADE_KANDIDAT=d;ladenFragen(d);return;}
  spielstandUebernehmen(d);}
function ladenFragen(d){const t=d.teams[d.my],jetzt=S?myT():null,ab=()=>`LADE_KANDIDAT=null;closeOv()`;
  ov(`<div class="phead"><h2>Spielstand ersetzen?</h2><button class="x" onclick="${ab()}" aria-label="Schließen">✕</button></div>
  <p>Geladen wird: <b>${esc(d.mgr||'Trainer')}</b>${t?` ${esc(mitVerein('bei',t.name))}`:''}, Saison ${saisonText(d.season)}.</p>
  <p>Er ersetzt ${jetzt?`deinen laufenden Spielstand: <b>${esc(S.mgr||'Trainer')}</b> ${esc(mitVerein('bei',jetzt.name))}, Saison ${saisonText(S.season)}`:'die Karriere, die '+speicherOrt()+' gespeichert ist'}. Das lässt sich nicht rückgängig machen.</p>
  <div class="row zg-knoepfe"><button id="laden-nein" onclick="${ab()}">Doch nicht</button>${S?'<button onclick="saveDatei()">Erst den aktuellen Stand als Datei sichern</button>':''}<button class="go" id="laden-ja" onclick="ladenBestaetigt()">Laden und ersetzen</button></div>`);} /* R1 (K35e): Nebenknöpfe links, Hauptknopf rechts und gelb */
function ladenBestaetigt(){const d=LADE_KANDIDAT;LADE_KANDIDAT=null;if(d)spielstandUebernehmen(d);}
function spielstandUebernehmen(d){const alt=S;
  try{if(LIVE){clearInterval(LIVE.timer);LIVE=null;atmoStop(true);fansStop();}S=d;delete S.stabT;STAB_IX=null; /* GK10: Stab-Index des alten Stands verwerfen */
    reindex();verhUmstellen();k23cUmstellen();mitgliederUmstellen();vertragUmstellen();experimenteAnwenden();closeOv();TAB='buero';render();window.scrollTo(0,0);if(typeof TOUR_GUT!=='undefined')TOUR_GUT=null;if(S.tour&&typeof tourNachLaden==='function')tourNachLaden();} /* oben anfangen (AC4); eine laufende Tour beginnt ihren Schritt neu (Prüfung IH3) */
  catch(e){S=alt;STAB_IX=null;try{if(S){reindex();render();if(S.live)liveFortsetzen();}else{PIX=new Map();renderStart();}}catch(e2){}toast('Die Datei ließ sich nicht laden. Der bisherige Spielstand bleibt.');return;}
  save();toast('Spielstand geladen.');if(S.live)liveFortsetzen();}
// Spielstand als Datei (Lücke L1 in konzepte/_luecken.md, 26.11.): Sicherung gegen vollen oder gelöschten Browserspeicher und zum Umziehen auf ein
// anderes Gerät. Inhalt wie der Text-Code (JSON des Spielstands), geladen wird über importSave mit denselben Prüfungen. Der Text-Code bleibt als Ausweg.
const dateiFeld=()=>`<input type="file" id="datei-laden" accept=".json,application/json" hidden aria-label="Spielstand-Datei wählen" onchange="ladeDatei(this.files[0]);this.value=''">`;
function dateiWaehlen(){const f=document.getElementById('datei-laden');if(f)f.click();}
function saveDatei(){if(!S)return;let j;try{j=JSON.stringify(S);}catch(e){toast('Der Spielstand ließ sich nicht schreiben.');return;}
  let tag='';try{tag=datumVon(S.tag).toISOString().slice(0,10);}catch(e){tag=S.season+'-'+S.tag;}
  const name=`${REGELN.spielstand.dateiName}-${String((myT()||{}).sh||'spiel').toLowerCase()}-${tag}.json`;
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([j],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();
    /* Adresse erst nach einer Minute freigeben: Mobile Browser holen die Datei teils später ab (Prüfung GK3). Ob die Datei ankam, sieht das Spiel nicht, deshalb der Hinweis im Text. */
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},60000);sicherungMerken();toast('Spielstand als Datei bereitgestellt: '+name+'. Prüfe, ob sie bei deinen Downloads liegt.');}catch(e){toast('Der Browser hat das Sichern als Datei abgelehnt. Nimm den Text-Code.');}}
// Erinnerung zum Saisonende (L1): Wer in dieser Saison in dieser Karriere keine Datei gesichert hat, bekommt eine Nachricht. Gemerkt wird je Gerät im Browser
// (REGELN.spielstand.sicherungSchluessel), nicht im Spielstand, mit Seed und Trainername, damit eine alte Karriere eine neue nicht stumm schaltet (Prüfung GK4).
// Wirft der Browser-Speicher einen Fehler, kommt die Erinnerung erst recht (GK7). In der Simulation (Ersatz-Speicher, leer) kommt sie jede Saison, ohne Zufall.
function sicherungErinnern(){if(APP_SPEICHER())return; /* in der Windows-App liegt der Spielstand ohnehin als Datei */let z=null;try{z=JSON.parse(localStorage.getItem(REGELN.spielstand.sicherungSchluessel)||'null');}catch(e){z=null;}
  if(z&&z.s>=S.season&&z.seed===S.seed&&z.mgr===S.mgr)return;news(`Saisonende: Sichere deinen Spielstand als Datei (Diskette oben rechts, „Als Datei sichern“).${typeof APP_SPEICHER==='function'&&APP_SPEICHER()?'':' Im Browser kann er verloren gehen.'}`); /* in der Windows-App ohne den Browser-Satz (K35d-texte §4) */}
function sicherungMerken(){try{localStorage.setItem(REGELN.spielstand.sicherungSchluessel,JSON.stringify({s:S.season,tag:S.tag,seed:S.seed,mgr:S.mgr}));}catch(e){}}
function ladeDatei(f){if(!f)return;const r=new FileReader();r.onerror=()=>toast('Die Datei ließ sich nicht lesen.');r.onload=()=>importSave(String(r.result||''));r.readAsText(f);}
// ---------- Darstellung (K35b §13.3, Welle 5b): je Gerät im Browser, nicht im Spielstand ----------
// Seit 30.11.2026 nur noch hell (Entscheidung des Nutzers für die Kachelwand), ein altes „dunkel“ im Browser gilt als hell. Am Zahnrad einstellbar: Schrift der
// Überschriften (data-schrift="kraeftig" am html-Element, Farben und Schriften in css/spiel.css) und Größe (CSS zoom am html-Element). Ohne Zufall, ohne Wirkung aufs Spiel.
const einstLesen=(k,ok,std)=>{try{const v=localStorage.getItem(k);return v!=null&&ok(v)?v:std;}catch(e){return std;}};
function themaLesen(){const D=REGELN.darstellung;return einstLesen(D.schluessel,v=>!!D.themen[v],D.standard);}
function schriftLesen(){const D=REGELN.darstellung.schrift;return einstLesen(D.schluessel,v=>!!D.stufen[v],D.standard);}
// Welche Größen passen in diesem Fenster nicht mehr auf eine Seite? Nur in der Windows-App, dort ändert der Zoom die Breite, nach der sich die Anordnung richtet (10.12.2026)
// Gerechnet wird mit dem wirklich gesetzten Zoom (auch Strg+Plus) und erst nach dem Zoomwechsel: der kommt mit einem resize, vorher sind innerWidth und Stufe nicht zueinander passend (Prüfung IY1)
function groesseHinweis(){const D=REGELN.darstellung.groesse,P=D.passt,A=typeof window!=='undefined'&&window.flutlichtApp,leer='<p id="gr-hinweis" data-bleibt hidden></p>';if(!P||!A||typeof A.zoom!=='function'||typeof innerWidth==='undefined'||groesseHinweis.warte)return leer;
  const f=zoomEcht(),b=innerWidth*f,h=innerHeight*f,zu=g=>b*100/g<P.breite||h*100/g<P.hoehe;if(zu(100))return leer;const l=D.stufen.filter(zu);
  return l.length?`<p id="gr-hinweis" class="dim" data-bleibt style="margin:4px 0 0">Mit ${l.map(g=>g+' %').join(' und ')} passt in diesem Fenster nicht mehr alles auf eine Seite, dann wird gerollt.</p>`:leer;}
function groesseHinweisNeu(){groesseHinweis.warte=false;const p=typeof document!=='undefined'&&document.getElementById&&document.getElementById('gr-hinweis');if(p)p.outerHTML=groesseHinweis();}
if(typeof addEventListener==='function')addEventListener('resize',groesseHinweisNeu); /* Zoomwechsel und Fenstergröße */
function zoomEcht(){let f=groesseLesen()/100;const A=typeof window!=='undefined'&&window.flutlichtApp;try{if(A&&typeof A.zoomJetzt==='function'){const z=+A.zoomJetzt();if(z>0)f=z;}}catch(e){}return f;} /* der wirklich gesetzte Zoom, auch nach Strg+Plus oder Strg+0 */
function groesseLesen(){const D=REGELN.darstellung.groesse;return +einstLesen(D.schluessel,v=>D.stufen.includes(+v),D.standard);}
function themaAnwenden(){if(typeof document==='undefined')return;const r=document.documentElement,g=groesseLesen();r.removeAttribute('data-thema');
  if(schriftLesen()==='kraeftig')r.setAttribute('data-schrift','kraeftig');else r.removeAttribute('data-schrift');const A=typeof window!=='undefined'&&window.flutlichtApp; /* in der Windows-App echter Seitenzoom, dann gelten auch die Umbrüche für schmale Fenster (Prüfung HJ10) */
  if(A&&typeof A.zoom==='function'){r.style.zoom='';try{A.zoom(g/100);}catch(e){}}else r.style.zoom=g===100?'':String(g/100);}
function themaSetzen(t){if(!REGELN.darstellung.themen[t])return;try{localStorage.setItem(REGELN.darstellung.schluessel,t);}catch(e){}themaAnwenden();}
function schriftSetzen(v){if(!REGELN.darstellung.schrift.stufen[v])return;try{localStorage.setItem(REGELN.darstellung.schrift.schluessel,v);}catch(e){}themaAnwenden();}
function ansichtLesen(){const D=REGELN.darstellung.ansicht;return einstLesen(D.schluessel,v=>!!D.stufen[v],D.standard);} // Büro als Kachelwand oder als Szene (30.11.)
function ansichtSetzen(v){if(!REGELN.darstellung.ansicht.stufen[v])return;try{localStorage.setItem(REGELN.darstellung.ansicht.schluessel,v);}catch(e){}if(S)render();}
function kachelbildLesen(){const D=REGELN.darstellung.kachelbild;return einstLesen(D.schluessel,v=>!!D.stufen[v],D.standard);} // Kacheln mit Bild oder Zeichnung (W5e13)
function kachelbildSetzen(v){if(!REGELN.darstellung.kachelbild.stufen[v])return;try{localStorage.setItem(REGELN.darstellung.kachelbild.schluessel,v);}catch(e){}if(S)render();}
function groesseSetzen(v){if(!REGELN.darstellung.groesse.stufen.includes(+v))return;if(Math.abs(zoomEcht()-v/100)>0.001){groesseHinweis.warte=true; /* gewartet wird nur, wenn sich der echte Zoom ändert, sonst kommt kein resize (Prüfung IZ1, IZ2) */setTimeout(()=>{if(groesseHinweis.warte)groesseHinweisNeu();},800);}try{localStorage.setItem(REGELN.darstellung.groesse.schluessel,String(+v));}catch(e){}themaAnwenden();}

// ---------- Eigene Wappen (K39 §3.1, W5e2): Echte Wappen liefert das Spiel nicht mit (Urheber- und Markenrecht). Wer sie will, lädt Bilder selbst. ----------
// Dateiname ohne Endung = Kürzel des Vereins (etwa FCK.png, Groß- und Kleinschreibung egal). Die Bilder werden auf REGELN.darstellung.wappenPx verkleinert
// und nur in diesem Browser gespeichert (REGELN.darstellung.wappenSchluessel), nie im Spielstand und nie weitergegeben. Ohne Zufall, ohne Wirkung aufs Spiel.
let EIGENE_WAPPEN=null;
function eigeneWappen(){if(EIGENE_WAPPEN)return EIGENE_WAPPEN;try{const m=JSON.parse(localStorage.getItem(REGELN.darstellung.wappenSchluessel)||'{}');EIGENE_WAPPEN=m&&typeof m==='object'?m:{};}catch(e){EIGENE_WAPPEN={};}return EIGENE_WAPPEN;}
const eigenesWappen=sh=>{const u=sh&&eigeneWappen()[sh];return typeof u==='string'&&/^data:image\/(png|jpeg|gif|webp|svg\+xml);base64,[A-Za-z0-9+\/=]+$/.test(u)?u:null;};
// Höchstens REGELN.darstellung.wappenMaxKB, damit der Spielstand im selben Browser-Speicher immer Platz behält (Hinweis aus Prüfung GB)
function eigeneWappenSpeichern(m){const j=JSON.stringify(m);if(j.length>REGELN.darstellung.wappenMaxKB*1024)return'grenze';try{localStorage.setItem(REGELN.darstellung.wappenSchluessel,j);EIGENE_WAPPEN=m;return'ok';}catch(e){return'fehler';}}
function eigeneWappenLaden(dateien){const l=[...(dateien||[])];if(!l.length||!S)return;const D=REGELN.darstellung,[bw,bh]=D.wappenPx,m=Object.assign({},eigeneWappen());let n=0,offen=l.length;const fremd=[];
  const fertig=()=>{if(--offen>0)return;const r=eigeneWappenSpeichern(m);toast(r==='ok'?`${n} Wappen geladen${fremd.length?`, ohne passenden Verein: ${fremd.slice(0,5).join(', ')}${fremd.length>5?' …':''}`:''}.`:r==='grenze'?`Zu viele oder zu große Bilder: Eigene Wappen dürfen zusammen ${REGELN.darstellung.wappenMaxKB} KB belegen, damit der Spielstand Platz behält. Nichts gespeichert.`:'Der Speicher für Wappen ist voll, sie sind nicht gespeichert.');render();menu('einst');} /* zurück in die Einstellungen (Prüfung HJ1) */;
  l.forEach(f=>{const k=f.name.replace(/\.[^.]+$/,'').trim().toUpperCase(),t=S.teams.find(x=>x.sh&&x.sh.toUpperCase()===k);if(!t||!String(f.type||'').startsWith('image/')){fremd.push(f.name);fertig();return;}
    const r=new FileReader();r.onerror=()=>{fremd.push(f.name);fertig();};
    r.onload=()=>{const img=new Image();img.onerror=()=>{fremd.push(f.name);fertig();};
      img.onload=()=>{try{const c=document.createElement('canvas');c.width=bw;c.height=bh;const iw=img.naturalWidth||img.width||bw,ih=img.naturalHeight||img.height||bh,s=Math.min(bw/iw,bh/ih),w=iw*s,h=ih*s; /* SVG ohne Größe: ganze Fläche (Prüfung FX6) */c.getContext('2d').drawImage(img,(bw-w)/2,(bh-h)/2,w,h);m[t.sh]=c.toDataURL('image/png');n++;}catch(e){fremd.push(f.name);}fertig();};
      img.src=r.result;};
    r.readAsDataURL(f);});}
function eigeneWappenLoeschen(){EIGENE_WAPPEN={};try{localStorage.removeItem(REGELN.darstellung.wappenSchluessel);}catch(e){}render();menu('einst');}
function eigeneWappenKarte(){const n=Object.keys(eigeneWappen()).length,l=S?S.teams.filter(t=>t.sh&&t.lg<=3).sort((a,b)=>a.lg-b.lg||a.name.localeCompare(b.name)):[];
  return`<div class="card"><h3>Eigene Wappen</h3><p class="dim">Echte Wappen liefert das Spiel nicht mit (Urheber- und Markenrecht). Du kannst eigene Bilder laden: Dateiname = Kürzel des Vereins, etwa FCK.png. Sie bleiben nur ${speicherOrt()} und kommen nicht in den Spielstand.</p>
  <div class="form"><label>Bilder wählen <input type="file" accept="image/*" multiple onchange="eigeneWappenLaden(this.files)"></label></div><p class="dim">${n?`${n} eigene Wappen geladen`:'Noch keine eigenen Wappen'}</p>${n?'<div class="row"><button onclick="eigeneWappenLoeschen()">Alle eigenen Wappen entfernen</button></div>':''}
  <details><summary>Kürzel der Vereine</summary><p class="dim">${l.map(t=>`${esc(t.sh)} ${esc(t.name)}`).join(' · ')}</p></details></div>`;}

// ---------- Neue Regeln ausprobieren (K02 §4.4, K02a; seit Prüfung FN1 hier statt in start.js, das der Test-Simulator nicht lädt) ----------
// Regeln hinter einem Schalter (REGELN.experimente: k, pfad zum Objekt mit dem Feld an, name, text) kannst du im Menü für deinen Spielstand einschalten
// (S.einst.exp = {k: true}). experimenteAnwenden setzt sie nach dem Laden, beim neuen Spiel und beim Umschalten: an, was der Spielstand will; aus nur, was es
// selbst eingeschaltet hat (EXP_AN). So bleiben Tests unberührt, die einen Schalter vor dem Aufbau der Welt setzen. Ohne Zufall.
// FN2: Wer die TV-Raten mitten in der Saison umschaltet, behält für diese Saison die bisherige Art (S.tvModus, welt.js tvRatenAn), sonst gäbe es Geld doppelt oder zu wenig.
// FN5: Werden die Länderspiele ausgeschaltet, sind alle Abgestellten sofort zurück, ohne Folgen.
let EXP_AN=new Set();
const expObjekt=pfad=>String(pfad).split('.').reduce((o,k)=>o&&o[k],REGELN);
function experimenteAnwenden(){const w=(S&&S.einst&&S.einst.exp)||{};(REGELN.experimente||[]).forEach(x=>{const o=expObjekt(x.pfad);if(!o)return;
  if(w[x.k]){o.an=true;EXP_AN.add(x.k);}else if(EXP_AN.has(x.k)){o.an=false;EXP_AN.delete(x.k);}});}
function experimentSetzen(k,an){if(!S||!(REGELN.experimente||[]).some(x=>x.k===k))return;S.einst=S.einst||{aus:{}};const e=Object.assign({},S.einst.exp);
  if(k==='tvRaten'&&!(S.tvModus&&S.tvModus.s===S.season))S.tvModus={s:S.season,raten:tvRatenAn()};
  if(an)e[k]=true;else delete e[k];S.einst.exp=e;experimenteAnwenden();if(k==='laenderspiele'&&!an)S.pl.forEach(p=>{delete p.lsp;});save();}
const experimentAn=k=>!!(S&&S.einst&&S.einst.exp&&S.einst.exp[k]);
function confirmNew(){ov(`<h2>Neues Spiel?</h2><p>Der aktuelle Spielstand wird überschrieben, wenn du im neuen Spiel den ersten Schritt machst. Sichere ihn vorher über die Diskette oben rechts („Als Datei sichern“), falls du ihn behalten willst.</p><div class="row zg-knoepfe"><button onclick="closeOv()">Doch nicht</button><button class="go" onclick="closeOv();S=null;render()">Ja, neues Spiel</button></div>`);}
// Saisonbilanz neu zeichnen, ohne nach oben zu springen; der gedrückte Knopf behält den Fokus (Prüfung IR4)
function bilanzNeu(){const a=ovEl.querySelector&&ovEl.querySelector('.ov'),y=a?a.scrollTop:0,ae=typeof document!=='undefined'&&document.activeElement,oc=ae&&ae.getAttribute&&ae.getAttribute('onclick');showSummary();const b=ovEl.querySelector&&ovEl.querySelector('.ov');if(b)b.scrollTop=y;
  if(oc&&ovEl.querySelectorAll){const k=[...ovEl.querySelectorAll('button')].find(x=>x.getAttribute('onclick')===oc);if(k)try{k.focus({preventScroll:true});}catch(e){k.focus();}}}
