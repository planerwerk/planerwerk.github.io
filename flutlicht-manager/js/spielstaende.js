// Spielstände nach Konvention (K35l W5l5, Test 8 N201; popolupo, 14.12.2026, vorläufig). Die Diskette oben rechts öffnet „Spielstand“ mit „Laden …“,
// „Speichern unter …“ und „Speichern“ (Hauptknopf rechts). Strg+S speichert, Strg+Umschalt+S fragt nach dem Platz.
// Plätze: Oben steht „Automatisch“, der Stand nach jeder Aktion (REGELN.spielstand.schluessel, seit 28.12.2026 mit Sicherheitsnetz in hilfen.js). Er lässt sich laden, aber nicht überschreiben.
// Darunter eigene Plätze mit Namen, je unter <schluessel>-platz-<n>. Das Verzeichnis <schluessel>-plaetze hält Name, Verein, Saison, Spieltag, Datum im Spiel
// und die Uhrzeit, damit die Liste ohne die großen Stände auskommt. Löschen schreibt in der Windows-App "null" (die App kennt nur Lesen und Schreiben).
// Überschreiben und Löschen fragen nach. Laden fragt, wenn der laufende Stand seit dem letzten Speichern auf einem Platz verändert ist (sonst ginge er verloren,
// weil der geladene Stand auch „Automatisch“ ersetzt). Export und Import als Datei, der Text-Code steht unter „Erweitert“.
// Karriere, Angaben für eine Fehlermeldung und „Neues Spiel“ stehen seitdem in den Einstellungen.
let PLATZ_J=null; // der Spielstand als Text beim letzten Speichern auf einem Platz oder Laden davon (für „nicht gespeichert“)
// Alte Spielstände umstellen statt ablehnen (PLAN U2, konzepte/_luecken.md L1, Prüfung GK5; popolupo, 14.12.2026, vorläufig). Wer REGELN.spielstand.version
// von v auf v+1 erhöht, trägt hier den Schritt SPIELSTAND_SCHRITTE[v] ein: eine Funktion, die den Stand der Version v umbaut (neue Felder mit Startwerten,
// umbenannte Felder, neu berechnete Werte). spielstandHeben führt alle Schritte nacheinander aus, beim automatischen Stand, bei Plätzen und bei Dateien.
// Fehlt ein Schritt, bleibt es bei der Meldung „ältere Version“. Bisher gibt es keinen: Version 4 gilt seit K03, ältere Stände lassen sich nicht umstellen.
// Kleine Ergänzungen ohne neue Version (verhUmstellen, vertragUmstellen …) laufen wie bisher nach dem Laden.
const SPIELSTAND_SCHRITTE={
  // 4: d=>{ /* Beispiel: for(const p of d.pl)if(p.neu==null)p.neu=0; */ },
};
function spielstandHeben(d){const V=REGELN.spielstand.version;if(!d||typeof d!=='object'||!Number.isInteger(d.v)||d.v>=V)return!!d&&d.v===V;
  while(d.v<V){const f=SPIELSTAND_SCHRITTE[d.v];if(typeof f!=='function')return false;const v0=d.v;try{f(d);}catch(e){return false;}if(d.v===v0)d.v=v0+1;}
  return d.v===V;}
const platzSchluessel=n=>`${REGELN.spielstand.schluessel}-platz-${n}`,platzVerzeichnis=()=>`${REGELN.spielstand.schluessel}-plaetze`;
function plaetze(){try{const t=speicherLesen(platzVerzeichnis());const l=t?JSON.parse(t):[];return Array.isArray(l)?l.filter(p=>p&&Number.isInteger(p.n)):[];}catch(e){return[];}}
// Im Browser passt ein zweiter Stand neben dem automatischen oft nur gepackt (etwa 5 Mio. Zeichen je Seite)
function platzSchreiben(k,v){const a=APP_SPEICHER();if(a){if(!a.schreiben(k,v))throw new Error('Datei nicht geschrieben');return;}
  try{localStorage.setItem(k,v);}catch(e){localStorage.setItem(k,gepacktGeprueft(v));}}
function platzWeg(k){const a=APP_SPEICHER();if(a){a.schreiben(k,'null');return;}try{localStorage.removeItem(k);}catch(e){}}
const uhrzeit=z=>{const d=new Date(z);return`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;};
// „heute 14:32“, „gestern 9:05“, sonst „12.12.2026, 18:40“
function gespeichertAm(z){if(!z)return'–';const d=new Date(z),h=new Date(),tag=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime(),diff=Math.round((tag(h)-tag(d))/864e5);
  return diff===0?`heute ${uhrzeit(z)}`:diff===1?`gestern ${uhrzeit(z)}`:`${d.getDate()}.${d.getMonth()+1}.${d.getFullYear()}, ${uhrzeit(z)}`;}
// Was ein Platz über den Stand weiß, aus dem Spielstand d (Standard: der laufende)
function platzAngaben(d){d=d||S;const t=d.teams[d.my]||{},sp=(d.res&&d.res[t.lg]||[]).filter(r=>r[0]===d.my||r[1]===d.my).length,dt=new Date(Date.UTC(d.season,6,1)+d.tag*864e5);
  const stand=d.fired?'ohne Verein':d.phase==='sommer'?'Sommerpause':d.phase==='end'?'Saisonende':sp?`nach dem ${sp}. Spieltag`:'Vorbereitung';
  return{mgr:d.mgr||'Trainer',sh:t.sh||'',col:t.col||null,verein:t.name||'',lg:t.lg||0,season:d.season,stand,datum:`${WT[dt.getUTCDay()]} ${dt.getUTCDate()}.${dt.getUTCMonth()+1}.${dt.getUTCFullYear()}`};}
function ungespeichert(){if(!S)return false;const j=JSON.stringify(S);if(PLATZ_J!=null)return j!==PLATZ_J;
  if(S.platz){try{if(speicherLesen(platzSchluessel(S.platz))===j){PLATZ_J=j;return false;}}catch(e){}}return true;}
// Speichern auf Platz n (neu oder überschreiben), name nur bei einem neuen Platz
// Prüfung JH7: S.platz erst nach dem Schreiben festhalten; ließ sich das Verzeichnis nicht schreiben, ist der Platz unsichtbar: dann wieder weg und sagen
// Prüfung JI4: Beim Überschreiben den alten Inhalt roh (gepackt, ohne Entpacken) merken und zurückschreiben, wenn das Verzeichnis scheitert
const platzRoh=k=>{const a=APP_SPEICHER();try{return a?a.lesen(k):localStorage.getItem(k);}catch(e){return null;}};
const platzRohZurueck=(k,roh)=>{const a=APP_SPEICHER();try{if(a)a.schreiben(k,roh);else localStorage.setItem(k,roh);}catch(e){}};
function aufPlatzSpeichern(n,name){if(!S)return false;const l=plaetze(),alt=l.find(p=>p.n===n),vorher=S.platz,roh=alt?platzRoh(platzSchluessel(n)):null;S.platz=n;let j;
  try{j=JSON.stringify(S);platzSchreiben(platzSchluessel(n),j);}catch(e){S.platz=vorher;toast(APP_SPEICHER()?'Der Spielstand ließ sich nicht speichern. Ist die Festplatte voll?':'Der Browser hat den Spielstand nicht gespeichert, sein Speicher ist voll. Lösche einen Platz oder nimm „Exportieren …“.');return false;}
  const z=Date.now(),e={n,name:String(name||(alt&&alt.name)||`Platz ${n}`).trim().slice(0,40)||`Platz ${n}`,zeit:z,...platzAngaben()};
  try{platzSchreiben(platzVerzeichnis(),JSON.stringify(alt?l.map(p=>p.n===n?e:p):l.concat([e])));}catch(err){S.platz=vorher;if(!alt)try{platzWeg(platzSchluessel(n));}catch(e2){}else if(roh!=null)platzRohZurueck(platzSchluessel(n),roh);
    toast(APP_SPEICHER()?'Der Spielstand ließ sich nicht speichern. Ist die Festplatte voll?':'Der Browser hat den Spielstand nicht gespeichert, sein Speicher ist voll. Lösche einen Platz oder nimm „Exportieren …“.');return false;}
  PLATZ_J=j;save();toast(`Gespeichert ${uhrzeit(z)}`);return true;}
// „Speichern“ und Strg+S: auf den Platz, von dem der Stand kommt, sonst wie „Speichern unter …“
function spSpeichern(ausMenue){if(!S)return;const p=S.platz&&plaetze().find(x=>x.n===S.platz);if(!p){spSpeichernUnter(ausMenue==null?undefined:!!ausMenue);return;}
  if(aufPlatzSpeichern(p.n)&&typeof ovEl!=='undefined'&&ovEl&&ovEl.querySelector&&ovEl.querySelector('#sp-fenster'))menu();}
const platzZeile=(p,knoepfe)=>`<tr><td class="sp-name"><b>${esc(p.name)}</b></td><td>${p.sh||p.verein?`${wappenVon(p.col,p.sh,-1,16,p.verein)} ${esc(p.verein)}`:'–'}</td><td>${p.season?`${saisonText(p.season)}, ${esc(p.stand||'')}`:'–'}</td><td>${esc(p.datum||'–')}</td><td>${esc(gespeichertAm(p.zeit))}</td><td class="sp-knoepfe">${knoepfe}</td></tr>`;
const platzTabelle=zeilen=>`<div class="tbl-wrap sp-liste"><table class="tbl"><thead><tr><th scope="col">Name</th><th scope="col">Verein</th><th scope="col">Saison</th><th scope="col">Datum im Spiel</th><th scope="col">Gespeichert</th><th scope="col"><span class="sr">Aktion</span></th></tr></thead><tbody>${zeilen}</tbody></table></div>`;
// Zeile „Automatisch“: der laufende Stand, oder auf dem Startbildschirm der Stand im Speicher
function autoZeile(laden){let d=S;if(!d){try{const t=speicherLesen(REGELN.spielstand.schluessel);d=t?JSON.parse(t):null;}catch(e){d=null;}}
  if(!d||!d.teams)return platzZeile({name:'Automatisch',verein:''},'<span class="dim">leer</span>');
  const p={name:'Automatisch',zeit:S?SPEICHER_ZEIT:null,...platzAngaben(d)};
  return platzZeile(p,S?'<span class="dim">läuft gerade</span>':laden?`<button type="button" onclick="closeOv();loadLocal()">Laden</button>`:'');}
let SP_AUS_MENUE=true; /* Prüfung JH2: „Speichern unter …“ über Strg+S schließt mit ✕ zurück ins Spiel, aus dem Spielstand-Fenster dorthin */
function spSpeichernUnter(ausMenue){if(!S)return;if(ausMenue!=null)SP_AUS_MENUE=!!ausMenue;const l=plaetze(),max=REGELN.spielstand.plaetzeMax||20,vor=`${myT().name} ${saisonText(S.season)}`;
  ov(`<div id="sp-unter"><div class="phead"><h2>Speichern unter …</h2>${SP_AUS_MENUE?'<button class="x" onclick="menu()" aria-label="Zurück zum Spielstand">✕</button>':'<button class="x" onclick="closeOv()" aria-label="Schließen">✕</button>'}</div>
  ${l.length?platzTabelle(l.map(p=>platzZeile(p,`<button type="button" onclick="spUeberschreibenFragen(${p.n})">Überschreiben …</button>`)).join('')):'<p class="dim">Noch keine eigenen Plätze. „Automatisch“ speichert nach jeder Aktion von selbst und lässt sich nicht überschreiben.</p>'}
  ${l.length<max?`<div class="card sp-neu"><label for="sp-name"><b>Neuer Platz</b></label><div class="row"><input id="sp-name" maxlength="40" value="${esc(vor)}" onkeydown="if(event.key==='Enter'){event.preventDefault();spNeu();}"><button type="button" class="go" onclick="spNeu()">Speichern</button></div></div>`:`<p class="dim">Alle ${max} Plätze sind belegt. Überschreibe einen oder lösche einen unter „Laden …“.</p>`}</div>`);
  const f=document.getElementById('sp-name');if(f){f.focus();f.select();}}
function spNeu(){const l=plaetze(),f=document.getElementById('sp-name'),n=l.reduce((m,p)=>Math.max(m,p.n),0)+1;
  if(!f||l.length>=(REGELN.spielstand.plaetzeMax||20)){toast('Alle Plätze sind belegt. Überschreibe einen oder lösche einen unter „Laden …“.');return;} /* Prüfung JJ1: Strg+S legte sonst Platz 21 an */
  if(aufPlatzSpeichern(n,f.value))closeOv();}
function spUeberschreibenFragen(n){const p=plaetze().find(x=>x.n===n);if(!p)return;
  ov(`<div class="phead"><h2>„${esc(p.name)}“ überschreiben?</h2><button class="x" onclick="spSpeichernUnter()" aria-label="Zurück">✕</button></div>
  <p>Dort liegt ${esc(p.mgr||'')} ${p.verein?esc(mitVerein('bei',p.verein)):''}, Saison ${p.season?saisonText(p.season):'–'}, ${esc(p.stand||'')}, gespeichert ${esc(gespeichertAm(p.zeit))}. Er wird durch deinen jetzigen Stand ersetzt.</p>
  <div class="row zg-knoepfe"><button type="button" id="sp-nein" onclick="spSpeichernUnter()">Doch nicht</button><button type="button" class="go" id="sp-ja" onclick="if(aufPlatzSpeichern(${n}))closeOv()">Überschreiben</button></div>`);}
function spLadenFenster(){const l=plaetze();
  ov(`<div id="sp-laden"><div class="phead"><h2>Laden …</h2><button class="x" onclick="${S?'menu()':'closeOv()'}" aria-label="${S?'Zurück zum Spielstand':'Schließen'}">✕</button></div>
  ${platzTabelle(autoZeile(true)+l.map(p=>platzZeile(p,`<button type="button" onclick="spLadenFragen(${p.n})">Laden</button><button type="button" onclick="spLoeschenFragen(${p.n})" aria-label="${esc(p.name)} löschen">Löschen …</button>`)).join(''))}
  <div class="row"><button type="button" onclick="dateiWaehlen()">Datei importieren …</button>${dateiFeld()}</div></div>`);}
function spLadenFragen(n){const p=plaetze().find(x=>x.n===n);if(!p)return;if(!ungespeichert()){spLaden(n);return;}
  ov(`<div class="phead"><h2>„${esc(p.name)}“ laden?</h2><button class="x" onclick="spLadenFenster()" aria-label="Zurück">✕</button></div>
  <p>Dein laufender Stand (${esc(myT().name)}, Saison ${saisonText(S.season)}, ${esc(datumKurz(S.tag))}) ${S.platz?'ist seit dem letzten Speichern verändert. Beim Laden gehen die Änderungen verloren.':'liegt auf keinem eigenen Platz. Beim Laden geht er verloren.'}</p>
  <div class="row zg-knoepfe"><button type="button" id="sp-nein" onclick="spLadenFenster()">Doch nicht</button><button type="button" onclick="spSpeichernUnter(true)">Erst speichern unter …</button><button type="button" class="go" id="sp-ja" onclick="spLaden(${n})">Laden</button></div>`);}
function spLaden(n){let d=null;try{const t=speicherLesen(platzSchluessel(n));d=t?JSON.parse(t):null;}catch(e){d=null;}
  if(d)spielstandHeben(d);const f=d?spielstandFehler(d,'platz'):'Dieser Platz ist leer.';if(f){toast(f);return;}d.platz=n;spielstandUebernehmen(d);if(S===d)PLATZ_J=JSON.stringify(S);}
function spLoeschenFragen(n){const p=plaetze().find(x=>x.n===n);if(!p)return;
  ov(`<div class="phead"><h2>„${esc(p.name)}“ löschen?</h2><button class="x" onclick="spLadenFenster()" aria-label="Zurück">✕</button></div>
  <p>${esc(p.mgr||'')} ${p.verein?esc(mitVerein('bei',p.verein)):''}, Saison ${p.season?saisonText(p.season):'–'}, gespeichert ${esc(gespeichertAm(p.zeit))}. Das lässt sich nicht rückgängig machen.</p>
  <div class="row zg-knoepfe"><button type="button" id="sp-nein" onclick="spLadenFenster()">Doch nicht</button><button type="button" class="go" id="sp-ja" onclick="spLoeschen(${n})">Löschen</button></div>`);}
function spLoeschen(n){platzWeg(platzSchluessel(n));try{platzSchreiben(platzVerzeichnis(),JSON.stringify(plaetze().filter(p=>p.n!==n)));}catch(e){}
  if(S&&S.platz===n){delete S.platz;PLATZ_J=null;save();}toast('Platz gelöscht.');spLadenFenster();}
// Strg+S speichert, Strg+Umschalt+S fragt nach dem Platz (wie in Programmen üblich). Nicht im Startbildschirm und nicht nach dem Ende der Karriere.
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey||String(e.key).toLowerCase()!=='s')return;
  e.preventDefault();if(!S||S.karriereEnde)return;
  // Prüfung JH2: Über Live-Spiel, Konferenz oder Szene nichts (das Spiel speichert nach dem Abpfiff selbst). Über einem fremden Fenster nur auf den eigenen Platz,
  // denn „Speichern unter …“ würde das Fenster ersetzen (Entlassung, Ereignisse ohne ✕).
  if(LIVE||CONF){toast((LIVE&&LIVE.ende)||(CONF&&CONF.done)?'Erst mit „Weiter“ das Spiel abschließen, dann speichern.':'Während des Spiels speichert das Spiel von selbst. Auf einen Platz geht es nach dem Abpfiff.');return;} /* Prüfung JI7 */
  if(BUSY){toast('Einen Moment, das Spiel rechnet noch.');return;}
  if(typeof szeneOffen==='function'&&szeneOffen()){toast('Erst diese Szene schließen, dann speichern.');return;}
  const fremd=typeof ovEl!=='undefined'&&ovEl&&ovEl.innerHTML&&ovEl.innerHTML.trim()&&!ovEl.querySelector('#sp-fenster, #sp-unter, #sp-laden');
  const platz=S.platz&&plaetze().find(x=>x.n===S.platz);
  if(fremd&&(e.shiftKey||!platz)){toast('Erst dieses Fenster schließen, dann speichern.');return;}
  // Prüfung JI6: In „Speichern unter …“ speichert Strg+S mit dem eingetippten Namen (statt das Fenster neu zu zeichnen); aus „Speichern unter …“ und „Laden …“
  // bleibt das Ziel von ✕, wie es war.
  // Prüfung JJ4, JJ6: In „Speichern unter …“ immer wie Enter (neuer Platz mit dem Namen), „Laden …“ gehört zum Spielstand-Fenster wie dieses.
  const q=s=>ovEl&&ovEl.querySelector&&ovEl.querySelector(s),aus=!!q('#sp-fenster, #sp-laden');
  if(q('#sp-unter')){if(!e.shiftKey)spNeu();return;}
  if(e.shiftKey)spSpeichernUnter(aus);else spSpeichern(aus);});
