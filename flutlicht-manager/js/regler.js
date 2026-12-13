// Regler-Bausteine (K35a), übernommen aus muster/regler.html.
// Anzeigen sehen aus wie LED-Balken einer Anzeigetafel, Eingaben wie Mischpult-Regler.
// Regeln: Die Zahl steht immer daneben. Gleiche Werte haben im ganzen Spiel die gleiche Skala.
// Minimum und Maximum sind sichtbar. Farben: grün gut, gelb Achtung, rot kritisch, blau du, immer mit Text oder Zahl.
// Schätzungen sind Bänder, nie Punkte.
const rgPct=(v,min,max)=>Math.max(0,Math.min(100,(v-min)/(max-min)*100));
const rgBreite=(a,b,min,max)=>Math.max(1.2,rgPct(b,min,max)-rgPct(a,min,max));
// Anzeige-Regler: Wert zwischen min und max, optional Talent (Schraffur), Marker, Warnzonen, Verlauf
function rgAnzeige(o){const{label,sub='',min,max,wert,einheit='',talent,marker=[],zonen=[],trend,art='',dez=0,zahl=true}=o; /* zahl:false: nur die Leiste, ohne Zahl und Skala (K35h N124) */
  const z=zonen.map(q=>`<div class="rg-zone ${q.art}" style="left:${rgPct(q.von,min,max)}%;width:${rgPct(q.bis,min,max)-rgPct(q.von,min,max)}%"></div>`).join('');
  const pot=talent?`<div class="rg-pot" style="left:${rgPct(talent[0],min,max)}%;width:${rgBreite(talent[0],talent[1],min,max)}%" title="erreichbares Maximum (Talent)"></div>`:'';
  const mk=marker.map(m=>`<div class="rg-mk" style="left:calc(${rgPct(m.v,min,max)}% - 1px)" title="${esc(m.t)}"></div>`).join('');
  const mkl=marker.map(m=>`<span class="rg-mkl" style="left:${rgPct(m.v,min,max)}%">${esc(m.t)}</span>`).join('');
  const zt=zonen.filter(q=>q.text&&wert>=q.von&&wert<=q.bis).map(q=>q.text)[0],fa=art||(zonen.length?(zonen.find(q=>wert>=q.von&&wert<=q.bis)||{art:'warn'}).art:''); /* mit Zonen: die Leiste in der Farbe ihrer Zone, zwischen den Zonen gelb (Test 5 N142) */
  return`<div class="rg${zahl?'':' rg-ohne'}"><div class="rg-lbl">${label}${sub?`<small>${sub}</small>`:''}</div>
    <div class="rg-track" role="meter" aria-label="${esc(String(label).replace(/<[^>]*>[^<]*<\/span>|<[^>]*>/g,'').trim())}" aria-valuemin="${min}" aria-valuemax="${max}" aria-valuenow="${+(+wert).toFixed(dez)}">${pot}<div class="rg-fill ${fa}" style="width:${rgPct(wert,min,max)}%"></div>${z}${mk}</div>
    ${zahl?`<div class="rg-val">${de(wert,dez)}${einheit?`<small>${einheit}</small>`:''}</div>
    <div class="rg-scale"><span>${de(min)}</span>${mkl}<span>${de(max)}</span></div>`:''}${zt?`<div class="rg-note">${esc(zt)}</div>`:''}${trend&&trend.length>1?rgSpark(trend):''}</div>`;}
function rgSpark(vals){const w=160,h=22,step=w/(vals.length-1),min=Math.min(...vals)-1,max=Math.max(...vals)+1;
  const pts=vals.map((v,i)=>`${(i*step).toFixed(1)},${(h-3-(v-min)/(max-min)*(h-6)).toFixed(1)}`),l=pts[pts.length-1].split(',');
  return`<svg class="rg-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts.join(' ')}" fill="none" stroke="var(--mist)" stroke-width="1.5" vector-effect="non-scaling-stroke"/><circle cx="${l[0]}" cy="${l[1]}" r="3" fill="var(--led)"/></svg>`;}
// Unscharfer Regler: Spanne statt Punkt, unbekannt als Fragezeichen (für Scouting und Vorhersagen)
// f: Formatierung der Zahlen, zum Beispiel v=>de(v/1000,1) mit einheit ' Tsd'
function rgUnscharf(o){const{label,sub='',min,max,spanne,einheit='',f=de}=o;
  const inner=spanne?`<div class="rg-band" style="left:${rgPct(spanne[0],min,max)}%;width:${rgBreite(spanne[0],spanne[1],min,max)}%"></div>`:`<div class="rg-unknown">? ? ? ? ? ?</div>`;
  const val=spanne?(f(spanne[0])===f(spanne[1])?f(spanne[0]):`<small>ca.</small> ${f(spanne[0])}–${f(spanne[1])}`):'?';
  return`<div class="rg"><div class="rg-lbl">${label}${sub?`<small>${sub}</small>`:''}</div><div class="rg-track" role="img" aria-label="${esc(label)}">${inner}</div><div class="rg-val rg-klein">${val}${einheit?`<small>${einheit}</small>`:''}</div><div class="rg-scale"><span>${f(min)}</span><span>${f(max)}</span></div></div>`;}
// Mini-Regler für Tabellen
const rgMini=(v,min,max,art='',dez=0,zahl=true)=>`<div class="rg-mini" role="img" aria-label="${de(v,dez)} von ${de(max)}"><div class="rg-track"><div class="rg-fill ${art}" style="width:${rgPct(v,min,max)}%"></div></div>${zahl?`<span class="rg-n">${de(v,dez)}</span>`:''}</div>`; /* zahl:false nur die Leiste (K35h N124) */
// Stell-Regler (Mischpult-Fader) mit optionaler Empfehlung als Band
function rgFader(o){const{id,label,sub='',min,max,step=1,wert,einheit='',empf,unscharf=false,enden,oninput='',onchange='',vorschlag}=o; /* vorschlag: Wert für „Vorschlag“ und „geändert“ (K35e R4) */
  const rec=empf?`<div class="rg-rec${unscharf?' fuzzy':''}" style="left:${rgPct(empf[0],min,max)}%;width:${rgBreite(empf[0],empf[1],min,max)}%"></div>`:'';
  return`<div class="rg-fader"><label class="rg-lbl" for="${id}">${label}${sub?`<small>${sub}</small>`:''}</label>
    <div class="rg-fwrap">${rec}<input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${wert}"${vorschlag!=null?` data-vorschlag="${vorschlag}"`:''} oninput="${oninput}" onchange="${onchange}"></div>
    <output class="rg-val" id="${id}Out" for="${id}">${de(wert)}${einheit?`<small>${einheit}</small>`:''}</output>
    <div class="rg-fends"><span>${enden?enden[0]:de(min)+einheit}</span><span>${enden?enden[1]:de(max)+einheit}</span></div></div>`;}
// Tauziehen: zwei Seiten auf einer Achse, die Mitte ist Gleichstand
function rgTauziehen(links,rechts,zeilen){return`<div class="rg-tug"><div class="rg-tug-kopf"><span></span><span><span>${esc(links)}</span><span>${esc(rechts)}</span></span><span></span></div>
  ${zeilen.map(([n,a,b])=>`<div class="rg-tug-r"><span>${esc(n)}</span><div class="rg-tug-bar" role="img" aria-label="${esc(n)} ${de(a)} zu ${de(b)}"><div class="a" style="width:${a/(a+b)*100}%"></div><div class="b" style="width:${b/(a+b)*100}%"></div><div class="mid"></div></div><span class="rg-n">${de(a)}:${de(b)}</span></div>`).join('')}</div>`;}
// Urteil unter einem Stell-Regler: good, warn oder bad
const rgUrteil=(art,titel,text)=>`<p class="rg-verdict v-${art}"><b>${titel}</b> · ${text}</p>`;

// Kacheln (K35b §13.2, W5c): Übersicht in Kacheln statt Tabellen. Eine Kachel, ein Thema: Titel klein oben, Kennzahl groß, eine Zeile Erklärung,
// höchstens ein Link unten. Zustand als Marke mit Symbol und Wort, nie nur Farbe. Größe: gross (2 × 2), breit (2 × 1) oder klein (1 × 1).
// o = {titel, icon, groesse, wert, sub, status ('gut' | 'achtung' | 'kritisch' | 'info'), trend {art: 'good' | 'warn' | 'bad', hoch, text}, inhalt (HTML), link {text, onclick}}
// Texte in titel, wert, sub, trend.text und link.text werden hier maskiert, inhalt ist fertiges HTML.
const KACHEL_ICON={
  termin:'M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM4 10h16M9 3v4M15 3v4',
  post:'M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM3 7l9 6 9-6',
  tabelle:'M4 6h16M4 12h16M4 18h16M9 6v12',
  geld:'M12 3a9 9 0 1 0 .01 0zM15 9.2a3.5 3.5 0 1 0 0 5.6M8 11h6M8 13h6',
  vorstand:'M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4',
  ziel:'M12 3a9 9 0 1 0 .01 0zM12 7a5 5 0 1 0 .01 0zM12 11a1 1 0 1 0 .01 0z',
  stimmung:'M12 3a9 9 0 1 0 .01 0zM8.5 14.5c1 1.3 2.2 2 3.5 2s2.5-.7 3.5-2M9 9.5v.5M15 9.5v.5',
  medizin:'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM12 8v8M8 12h8',
  training:'M8 4h8v3H8zM6 5.5H5v15h14v-15h-1M9 12h6M9 16h4',
  transfer:'M4 8h14l-3-3M20 16H6l3 3',
  spiel:'M12 3a9 9 0 1 0 .01 0zM12 7.5l4 3-1.5 4.5h-5L8 10.5z',
  kredit:'M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18',
  fitness:'M3 12h4l2-5 4 10 2-5h6',
  stadion:'M3 18c0-4 4-7 9-7s9 3 9 7M3 18h18M6 11V6M18 11V6M5 6h2M17 6h2',
  shop:'M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0',
  lohn:'M4 7h16v10H4zM12 9.5a2.5 2.5 0 1 0 .01 0zM7 12h.01M17 12h.01',
  team:'M8 11a3 3 0 1 0 .01 0zM16 11a3 3 0 1 0 .01 0zM3 20c.7-3 2.7-4.5 5-4.5s4.3 1.5 5 4.5M11 20c.7-3 2.7-4.5 5-4.5s4.3 1.5 5 4.5',
  kapitaen:'M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z',
  versprechen:'M8 12l3 3 5-6M12 3a9 9 0 1 0 .01 0z'
};
const KACHEL_STATUS={gut:['✓','gut','good'],achtung:['!','Achtung','warn'],kritisch:['✕','kritisch','bad'],info:['i','Info','blue']};
function kachel(o){const{titel,icon,groesse='',wert,sub,status,trend,inhalt='',link,farbe}=o,m=KACHEL_STATUS[status]; // farbe: Gruppe der Kachelwand (g-mannschaft, g-spiel, g-verein, g-medien), Kopf in dieser Farbe (K35c W5c3)
  const ic=KACHEL_ICON[icon]?`<svg class="k-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${KACHEL_ICON[icon]}"></path></svg>`:'';
  return`<section class="kachel${groesse?' k-'+groesse:''}${farbe?' mitfarbe '+farbe:''}" aria-label="${esc(titel)}"><div class="k-kopf">${ic}<h2 title="${esc(titel)}">${esc(titel)}</h2>${m?`<span class="k-marke ${m[2]}"><b aria-hidden="true">${m[0]}</b>${m[1]}</span>`:''}</div>`
    +(wert!=null?`<div class="k-wert">${esc(String(wert))}</div>`:'')+(sub?`<div class="k-sub">${esc(sub)}</div>`:'')
    +(trend?`<div class="k-trend ${trend.art}"><span aria-hidden="true">${trend.hoch?'▲':'▼'}</span> ${esc(trend.text)}</div>`:'')
    +inhalt+(link?`<button class="k-link" onclick="${link.onclick}">${esc(link.text)} ›</button>`:'')+`</section>`;}
// Statusmarke aus Zonen eines Reglers (good, warn, bad), damit Kacheln und Regler dieselben Grenzen nutzen
const ZONEN_STATUS={good:'gut',warn:'achtung',bad:'kritisch'};
const zonenTreffer=(w,z)=>(z||[]).find(q=>w>=q.von&&w<=q.bis);
const zonenStatus=(w,z)=>{const q=zonenTreffer(w,z);return q?ZONEN_STATUS[q.art]:undefined;};
const zonenText=(w,z)=>{const q=zonenTreffer(w,z);return q&&q.text?q.text:'';};

// Auswahl als Knöpfe (K35e R4, W5e2, 4.12.2026, popolupo, vorläufig): Nach dem Zeichnen wird jede Auswahlliste zu Knöpfen (bis WAHL.knoepfe Möglichkeiten mit
// zusammen höchstens WAHL.zeichen Zeichen) oder zu einem Regler „◀ Wert ▾ ▶“ mit aufklappbarer Liste. Zahlenfelder und Schieberegler bekommen − und +.
// Die Liste bleibt unsichtbar als Quelle im Dokument: onchange, Formulare und Tests lesen sie weiter. data-vorschlag am Element: unverändert gestrichelt mit
// „Vorschlag“ darunter, geändert voll mit ● am Wert und ↺ zurück zum Vorschlag. Gesperrt (Lizenz): blass mit 🔒. data-roh: bleibt, wie es ist.
// Ziel für den Fokus nach dem Umschalten: ◀ oder ▶ sind am Ende der Liste gesperrt, dann der Wertknopf (13.12.2026, vorher fiel der Fokus auf die Seite)
const wahlFokusZiel=(w,sel)=>{const b=w.querySelector(sel);return b&&!b.disabled?b:w.querySelector('.wahl-wert:not([disabled])')||w.querySelector('[aria-pressed="true"]:not([disabled])')||b;};
const WAHL={knoepfe:6,zeichen:40};let WAHL_FOKUS=null,WAHL_NR=0;
// Klasse wahl-feld (die Klasse wahl gibt es schon in Aufstellung und Sommerpause, Prüfung IF1). Name aus dem Label ohne Möglichkeiten und Ausgaben (IF3).
function wahlName(el){const a=el.getAttribute('aria-label');if(a)return a;const L=el.labels&&el.labels[0];if(!L||!L.cloneNode)return'';const c=L.cloneNode(true);
  c.querySelectorAll('select,option,output,button,.wahl-feld,.wahl-zahl,.wahl-schiene,.erkl-i').forEach(x=>x.remove());c.querySelectorAll('small').forEach(s=>s.before(' ')); /* „Eintrittspreis Ø pro Platz“, nicht „EintrittspreisØ“ (Prüfung IQ3) */return c.textContent.replace(/\s+/g,' ').trim().slice(0,60);}
const wahlWo=x=>x&&x.closest&&x.closest('#ov')?'ov':'app'; // Fokus nur im selben Bereich zurückgeben (IF4)
function wahlAufbauen(wurzel){if(typeof document==='undefined'||!wurzel||!wurzel.querySelectorAll||typeof Event==='undefined'||typeof Node==='undefined')return; /* nicht in den Node-Tests (wie erklaerungenFalten) */
  const alle=[...wurzel.querySelectorAll('select:not([data-roh]):not([multiple])')];
  alle.forEach((s,n)=>{if(s.__wahl)return;s.__wahl=1;const w=document.createElement('span');w.className='wahl-feld';w.setAttribute('role','group');
    const lab=wahlName(s);if(lab)w.setAttribute('aria-label',lab);
    s.classList.add('wahl-quelle');s.tabIndex=-1;s.setAttribute('aria-hidden','true');s.after(w);
    s.addEventListener('change',()=>wahlZeichnen(s,w,n));wahlZeichnen(s,w,n);});
  [...wurzel.querySelectorAll('input[type=number]:not([data-roh]),input[type=range]:not([data-roh])')].forEach(e=>{if(!e.__wahl){e.__wahl=1;wahlZahl(e);}});
  const f=WAHL_FOKUS;if(f&&f.wo===wahlWo(wurzel)&&(!document.activeElement||document.activeElement===document.body)){const s=alle[f.n],w=s&&s.nextElementSibling,b=w&&w.querySelector&&wahlFokusZiel(w,f.sel);if(b)try{b.focus({preventScroll:true});WAHL_FOKUS=null;}catch(e){}}}
function wahlZeichnen(s,w,n){const o=[...s.options],v=s.dataset.vorschlag,aus=s.disabled,geaendert=v!=null&&s.value!==''&&s.value!==v,i=s.selectedIndex,cur=o[i]||o[0]; /* leer („– wählen –“) gilt nicht als geändert (IF10) */
  const kurz=s.dataset.wahl==='kurz',knoepfe=!kurz&&o.length<=WAHL.knoepfe&&o.reduce((a,x)=>a+x.text.length,0)<=WAHL.zeichen,pkt=x=>geaendert&&x===cur?'● ':''; /* kurz: nur der Wert mit Liste (enge Zeilen) */
  const pid=s.id?s.id+'-':'',ida=x=>pid?` id="${pid}${x}"`:''; /* feste ids: render() und fensterInhaltSetzen geben den Fokus über die id zurück (IF4) */
  const naechst=d=>{for(let j=i+d;j>=0&&j<o.length;j+=d)if(!o[j].disabled)return j;return -1;},vor=naechst(-1),nach=naechst(1); /* gesperrte Möglichkeiten überspringen (IF10) */
  w.className='wahl-feld'+(knoepfe?' wahl-knoepfe':' wahl-regler')+(v!=null?(geaendert?' geaendert':' vorschlag'):'')+(aus?' aus':'');
  const k=(x,j,kl,p)=>`<button type="button" class="${kl}"${ida(p+j)} data-k="${j}" aria-pressed="${x===cur}"${aus||x.disabled?' disabled':''}>${pkt(x)}${esc(x.text)}</button>`;
  w.innerHTML=(knoepfe?o.map((x,j)=>k(x,j,'wahl-k','k')).join(''):
    `${kurz?'':`<button type="button" class="wahl-vor"${ida('vor')} data-k="${vor}" aria-label="Vorige Möglichkeit"${aus||vor<0?' disabled':''}>◀</button>`}<button type="button" class="wahl-wert"${ida('wert')} aria-expanded="false"${w.getAttribute('aria-label')?` aria-label="${esc(w.getAttribute('aria-label'))}: ${cur?esc(cur.text):''}"`:''}${aus?' disabled':''}>${cur?pkt(cur)+esc(cur.text):'–'} <span aria-hidden="true">▾</span></button>${kurz?'':`<button type="button" class="wahl-nach"${ida('nach')} data-k="${nach}" aria-label="Nächste Möglichkeit"${aus||nach<0?' disabled':''}>▶</button>`}<span class="wahl-liste" hidden>${o.map((x,j)=>k(x,j,'wahl-k','l')).join('')}</span>`)
    +(geaendert&&!aus?`<button type="button" class="wahl-zurueck"${ida('zur')} title="Vorschlag wiederherstellen" aria-label="Vorschlag wiederherstellen">↺</button>`:'')
    +(v!=null&&!geaendert?'<small class="wahl-vs" aria-hidden="true">Vorschlag</small>':'')
    +(aus&&s.title?`<span class="wahl-schloss" title="${esc(s.title)}">🔒 ${esc(s.title.replace(/^frei ab der /,''))}</span>`:'');
  const setze=(wert,sel)=>{if(aus||wert==null||s.value===wert)return;s.value=wert;WAHL_FOKUS={n,sel,wo:wahlWo(s)};if(typeof setTimeout==='function')setTimeout(()=>{WAHL_FOKUS=null;},600);s.dispatchEvent(new Event('change',{bubbles:true}));};
  w.onclick=e=>{const b=e.target&&e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;const l=w.querySelector('.wahl-liste');
    if(b.classList.contains('wahl-wert')){l.hidden=!l.hidden;b.setAttribute('aria-expanded',String(!l.hidden));if(!l.hidden){listeEinpassen(l,w);const p=l.querySelector('[aria-pressed="true"]')||l.querySelector('button');if(p)p.focus();}return;}
    if(b.classList.contains('wahl-zurueck')){setze(v,knoepfe?'[aria-pressed="true"]':'.wahl-wert');return;}
    const x=o[+b.dataset.k];if(x)setze(x.value,b.classList.contains('wahl-vor')?'.wahl-vor':b.classList.contains('wahl-nach')?'.wahl-nach':knoepfe?'[aria-pressed="true"]':'.wahl-wert');};
  w.onkeydown=e=>{const l=w.querySelector('.wahl-liste');if(e.key==='Escape'&&l&&!l.hidden){l.hidden=true;e.stopPropagation();const b=w.querySelector('.wahl-wert');if(b){b.setAttribute('aria-expanded','false');b.focus();}}};
  const f=WAHL_FOKUS;if(f&&f.n===n&&f.wo===wahlWo(s)&&w.isConnected&&(!document.activeElement||document.activeElement===document.body)){const b=wahlFokusZiel(w,f.sel);if(b)try{b.focus({preventScroll:true});}catch(e){}}}
// Zahlenfeld oder Schieberegler mit − und + (Schritt aus step, beim Schieberegler sonst ein Zwanzigstel der Spanne)
function wahlZahl(e){const r=e.type==='range',st=+e.step||(r?((+e.max-+e.min)/20||1):1),z=document.createElement('span'),lab=wahlName(e),L=e.labels&&e.labels[0],
    host=e.parentElement&&e.parentElement.classList&&e.parentElement.classList.contains('rg-fwrap')?e.parentElement:e; /* Fader (rgFader): − und + außen, das Empfehlungsband bleibt am Regler */
  if(L&&!L.htmlFor){if(!e.id)e.id='wahl-z'+(++WAHL_NR);L.htmlFor=e.id;} /* das Label meint weiter das Feld, nicht den neuen Knopf „−“ davor (IF2) */
  if(lab&&!e.getAttribute('aria-label'))e.setAttribute('aria-label',lab); /* fester Name: ohne ihn hängte Chromium „weniger“, „mehr“ und den Wert des Reglers im Label an (Prüfung IP2) */
  const pid=e.id&&!/^wahl-z/.test(e.id)?e.id+'-':'';
  z.className='wahl-zahl';host.before(z);const mk=(t,d,x)=>{const b=document.createElement('button');b.type='button';b.className='wahl-mp';if(pid)b.id=pid+x;b.textContent=t;b.setAttribute('aria-label',(lab?lab+': ':'')+(d<0?'weniger':'mehr'));b.onclick=()=>schritt(d);return b;};
  const schritt=d=>{if(e.disabled||e.readOnly)return;const a=+e.value||0,min=e.min!==''?+e.min:-Infinity,max=e.max!==''?+e.max:Infinity,nv=Math.min(max,Math.max(min,Math.round((a+d*st)/st)*st));if(nv===a)return;
    e.value=String(+nv.toFixed(6));e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));zust();};
  const minus=mk('−',-1,'minus'),plus=mk('+',1,'plus'),zur=mk('↺',0,'zur');zur.className='wahl-mp wahl-zurueck';zur.title='Vorschlag wiederherstellen';zur.setAttribute('aria-label',(lab?lab+': ':'')+'Vorschlag wiederherstellen');
  zur.onclick=()=>{const v=e.dataset.vorschlag;if(v==null||e.disabled)return;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));zust();
    if(zur.hidden){const a=document.activeElement;if(!a||a===document.body||a===zur){const t=e.isConnected?e:e.id&&document.getElementById(e.id);if(t)try{t.focus({preventScroll:true});}catch(x){}}}}; /* ↺ verschwindet nach dem Zurücksetzen: Fokus aufs Feld statt auf die Seite (13.12.2026) */
  const vs=document.createElement('small');vs.className='wahl-vs';vs.textContent='Vorschlag';vs.setAttribute('aria-hidden','true');z.append(minus,host,plus,zur,vs); /* „Vorschlag“ klein darunter wie bei den Knöpfen (K35e R4) */
  const zust=()=>{const v=e.dataset.vorschlag,g=v!=null&&+e.value!==+v;z.className='wahl-zahl'+(v!=null?(g?' geaendert':' vorschlag'):'');minus.disabled=plus.disabled=e.disabled||e.readOnly;zur.hidden=!g||e.disabled;vs.hidden=v==null||g;};e.addEventListener('input',zust);zust();
  if(!r&&e.dataset.spanne)wahlSchiene(e,z,st,lab);}
// Geldfelder mit Regler (T41.5, T39.12, W5e2; 10.12.2026, popolupo, vorläufig): data-spanne="min,max" am Zahlenfeld legt einen Schieberegler mit sichtbarem
// Minimum und Maximum darunter (K35a). Beide zeigen immer denselben Wert. Das Zahlenfeld bleibt die Quelle (onchange, Formulare und Tests lesen es),
// eintippen geht auch über die Spanne hinaus. Die Spanne kommt vom Spiel aus dem Vorschlag (spanneUm), weil es bei Geld kein festes Maximum gibt.
// Wert eines Zahlenfelds vom Spiel aus setzen (Gegenangebot): mit input, damit Regler, Vorschlag-Markierung und ↺ nachziehen (Prüfung IP1)
// Aufgeklappte Liste bleibt im Fenster: ragt sie rechts hinaus (3. Spalte der Spielerkarte), steht sie rechtsbündig am Feld (Prüfung IR1)
// Rahmen ist der nächste Vorfahr, der abschneidet oder rollt (Spalte einer Seite, Fenster), sonst das Dokument; die Liste wird höchstens so breit wie er und so weit verschoben, dass sie links und rechts drin bleibt (Prüfung IS1)
function listeEinpassen(l,w){if(!l||!l.style||!l.getBoundingClientRect||typeof getComputedStyle!=='function')return;l.style.left='';l.style.right='';l.style.maxWidth='';l.style.boxSizing='';
  let box=null;for(let e=w.parentElement;e&&e!==document.body&&e!==document.documentElement;e=e.parentElement){const s=getComputedStyle(e);if(e.classList.contains('ovb')||/auto|scroll|hidden|clip/.test(s.overflowX+' '+s.overflowY)){box=e;break;}}
  const g=box?box.getBoundingClientRect():{left:0},x0=g.left+(box?box.clientLeft:0),gl=x0+8,gr=x0+(box?box.clientWidth:document.documentElement.clientWidth)-8; // Innenbereich ohne Rand und Bildlaufleiste
  if(gr-gl>120&&l.getBoundingClientRect().width>gr-gl){l.style.boxSizing='border-box';l.style.maxWidth=Math.floor(gr-gl)+'px';}
  const r=l.getBoundingClientRect(),dx=r.right>gr?Math.max(gl-r.left,gr-r.right):r.left<gl?gl-r.left:0;if(dx)l.style.left=Math.round(l.offsetLeft+dx)+'px';}
function wahlWert(e,v){if(!e)return;e.value=String(v);if(typeof Event==='function')e.dispatchEvent(new Event('input',{bubbles:true}));}
const spanneUm=(v,unten,oben,dez=1)=>{const f=10**dez,a=Math.max(0,Math.floor(v*unten*f)/f),b=Math.max(a+1/f,Math.ceil(v*oben*f)/f);return`${a},${b}`;};
function wahlSchiene(e,z,st,lab){const [a,b]=String(e.dataset.spanne).split(',').map(Number);if(!(b>a))return;
  const nk=x=>{const s=String(x);return s.includes('.')?s.split('.')[1].length:0;},d=document.createElement('span'),r=document.createElement('input'),dz=Math.min(2,Math.max(nk(a),nk(b))); /* Enden so genau wie die Spanne, sonst stand „0,5“ und links landete 0,46 (Prüfung IP4) */
  d.className='wahl-schiene';r.type='range';r.dataset.roh='1';r.min=String(a);r.max=String(b);r.step=String(st);r.setAttribute('aria-label',(lab?lab+': ':'')+'Regler');
  const ende=v=>{const s=document.createElement('span');s.className='wahl-ende';s.setAttribute('aria-hidden','true');s.textContent=de(v,dz);return s;};
  const nach=()=>{const v=+e.value;r.value=String(Math.min(b,Math.max(a,isFinite(v)&&e.value!==''?v:a)));r.disabled=e.disabled||e.readOnly;};
  r.addEventListener('input',()=>{e.value=r.value;e.dispatchEvent(new Event('input',{bubbles:true}));});
  r.addEventListener('change',()=>{e.value=r.value;e.dispatchEvent(new Event('change',{bubbles:true}));});
  e.addEventListener('input',nach);e.addEventListener('change',nach);
  d.append(ende(a),r,ende(b));z.after(d);nach();}
// Offene Liste schließt beim Klick daneben
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{for(const l of document.querySelectorAll('.wahl-liste:not([hidden])'))if(!l.parentElement.contains(e.target)){l.hidden=true;const b=l.parentElement.querySelector('.wahl-wert');if(b)b.setAttribute('aria-expanded','false');}});
