// Werbeflächen (K24 §3.1, Teilschritt K24a, 21.11.2026): Neben der Trikotbrust (S.spons, js/welt.js) gibt es Ausrüster und Ärmel mit eigenen Angeboten.
// Jede Fläche hat höchstens einen Vertrag. Angebote in derselben Form wie bei der Brust (festes Geld, Fixum mit Siegprämie, drei Jahre).
// Vorläufig geldneutral: Brust, Ausrüster und Ärmel teilen sich den bisherigen Brustbetrag nach RF.werbung.anteil (Abstimmung auf K24 §5.1 erst mit K23).
// Im Spielstand: S.werbung = {ausruester:{name, base, win, yrs, info}, aermel:{…}} laufende Verträge, S.werbOffers = {Fläche: [Angebote]} solange eine Fläche frei ist.
// Lizenz: Bereich sponsor (ab der A-Lizenz, Automatik nimmt je Fläche das höchste feste Angebot). Ohne Wahl unterschreibt vor dem ersten Pflichtspiel der Vorstand das erste Angebot, den Stadionnamen verkauft niemand ohne dich.
// Seit K24b (21.11.): je Fläche ein viertes Angebot eines umstrittenen Geldgebers (im: 'umstritten', Fans, Skandal, Kündigung nach Skandal), Sponsorentag (S.sponsorTag = Saison),
// Werbewert aus K25 als Faktor auf neue Angebote. Ohne deine Wahl bleibt alles geldneutral: Der Vorstand nimmt das erste Angebot, die Automatik meidet umstrittene Geldgeber.

const werbFlaechen=()=>Object.keys(RF.werbung.anteil).filter(f=>f!=='brust');
const werbTitel=f=>RF.werbung.titel[f]||f;
const werbFlaechenAlle=()=>['brust',...werbFlaechen()];
const werbVertrag=f=>f==='brust'?S.spons:(S.werbung||{})[f];
const istUmstritten=o=>!!o&&o.im==='umstritten';
// Stadionname (K24d): erstes Wort der Firma und ein Wort aus RF.werbung.stadion.worte, ohne Zufall aus dem Namen (Kesselberg-Arena)
const stadionName=c=>{if(!c)return'';const W=RF.werbung.stadion.worte,n=String(c.name),h=[...n].reduce((a,ch)=>a+ch.charCodeAt(0),0);return`${n.split(' ')[0]}-${W[h%W.length]}`;};
// Fanstimmung beim Verkauf des Namens: −3 − 3 × Fankultur (−3 bis −6). Ohne Fankultur (ältere Stände) nur der Grundwert.
const stadionFans=(t=myT())=>{const P=RF.werbung.stadion;return P.fans+P.fansKultur*(typeof fankulturWirkung==='function'?fankulturWirkung(t):0);};
// Faktor aus dem Werbewert (K25, S.mk.ww): über dem Startwert (Ansehen × startJeAnsehen) mehr, darunter weniger, höchstens ±max. Ohne Marketing-Stand neutral.
function werbFaktor(t=myT()){const W=RF.werbung.werbewert,M=S.mk;if(!W||!M||M.ww==null||typeof RMK==='undefined')return 1;return 1+clamp((M.ww-t.rep*RMK.werbewert.startJeAnsehen)*W.jePunkt,-W.max,W.max);}
// Das vierte Angebot einer Fläche: umstrittener Geldgeber über dem besten festen Angebot. Der Name kommt ohne Zufall aus Saison und Fläche (kein Strom wird berührt).
function werbUmstritten(f,b){const U=RF.werbung.umstritten,best=Math.max(...RF.sponsor.angebote.map(a=>a.fix)),k=werbFlaechenAlle().indexOf(f);
  return{name:U.namen[(S.season+k+(S.my||0))%U.namen.length], /* je Fläche ein anderer Name (Prüfung GL4: mit 2 × k hatten Brust und Stadion bei sechs Namen denselben) */base:Math.round(b*best*U.faktor/1000)*1000,win:0,yrs:U.jahre,info:U.info,im:'umstritten'};}
// Grundbetrag je Spieltag für eine Fläche: wie bei der Brust Ansehen² × Ligawert, davon der Anteil der Fläche
const werbBasis=(f,t=myT())=>sponsorBasis(t)*RF.werbung.anteil[f]; // Grundbetrag der Werbung (K23c) mal Anteil der Fläche
// Angebote für eine freie Fläche, eigener Zufallsstrom (die Namen sind das einzige Zufällige)
function werbAngebote(f){const b=werbBasis(f)*werbFaktor()*(stufe().sponsor||1),r=v=>Math.round(v/1000)*1000,J=f==='stadion'?RF.werbung.stadion.jahre:null; // Schwierigkeit (K43) wie bei der Brust; Namensrechte länger (Prüfung GL1)
  return mitStrom(strom('werbung',S.season,f),()=>{const weg=(S.werbWeg||{})[f],ns=shuffle(RF.werbung.namen[f].slice()).filter(n=>n!==weg); /* GM4: wer ausstieg, bietet nicht gleich wieder an; mischt wie vorher, kein Zufall mehr */return [...RF.sponsor.angebote.map((a,i)=>{const y=J&&J[i]?J[i]:a.jahre;
    return{name:ns[i%ns.length],base:r(b*a.fix),win:a.sieg?r(b*a.sieg):0,yrs:y,info:y===a.jahre?a.info:a.info.replace(/\d+ Saisons?/,`${y} Saisons`)};}),werbUmstritten(f,b)];});}
// Für jede freie Fläche Angebote bereitstellen (aufgerufen aus sponsOffers, also beim Start, nach einem Jobwechsel und wenn ein Vertrag ausläuft)
function werbungOffen(){S.werbung=S.werbung||{};S.werbOffers=S.werbOffers||{};werbFlaechen().forEach(f=>{if(f==='stadion'&&S.stadionBehalten===S.season)return; /* Traditionsname in dieser Saison (K24d) */if(!S.werbung[f]&&!S.werbOffers[f]){S.werbOffers[f]=werbAngebote(f);werbVerlaengerung(f,S.werbOffers[f]);}});} /* kein sofortiges Unterschreiben mehr (K35d N56) */
// Verlängerungsangebot (K24c): Ein zufriedener Partner (ab verlaengernAb), dessen Vertrag gerade ausgelaufen ist, steht mit 10 % mehr in der Liste (aus S.werbAlt, siehe werbungSaison)
function werbVerlaengerung(f,l){const a=(S.werbAlt||{})[f];if(!a||!l)return;const Z=RF.werbung.zufriedenheit,r=v=>Math.round(v*(1+Z.plus)/1000)*1000;
  l.push({name:a.name,base:r(a.base),win:a.win?r(a.win):0,yrs:Z.jahre,info:`Verlängerung: ${a.name} ist zufrieden und bietet 10 % mehr, ${Z.jahre} Jahre`,ver:1,im:a.im});delete S.werbAlt[f];}
function werbungAusstehend(){return !!S.werbOffers&&Object.keys(S.werbOffers).length>0;}
function werbungWaehlen(f,i){const l=(S.werbOffers||{})[f];if(!l||!l[i])return;S.werbung=S.werbung||{};S.werbung[f]={...l[i]};delete S.werbOffers[f];
  news(`Werbevertrag (${werbTitel(f)}) unterschrieben: ${S.werbung[f].name}.`,'good');werbUnterschrieben(f);}
// Nach jeder Unterschrift (auch der Brust, welt.js): Ein umstrittener Geldgeber kostet Fanstimmung (K27 Baustein Entscheidungen)
function werbUnterschrieben(f){const c=werbVertrag(f);
  if(f==='stadion'&&c&&!c.ver&&stadionName(c)!==S.stadionZuletzt){const v=Math.round(stadionFans()*10)/10;fanAnlass(myT(),'fanD',v);news(`Das Stadion heißt jetzt ${stadionName(c)}. Viele Fans hängen am alten Namen.`,'bad');} // K24d, nicht bei Verlängerung und nicht, wenn der Name gleich bleibt (Prüfung GL1)
  if(f==='stadion'&&c)S.stadionZuletzt=stadionName(c);
  if(!istUmstritten(c))return;fanAnlass(myT(),'fanD',RF.werbung.umstritten.fans);news(`Die Fans murren über den neuen Geldgeber ${c.name} (${werbTitel(f)}).`,'bad');}
// Traditionsnamen behalten (K24d, Aktion): Die Angebote für den Stadionnamen verfallen bis zur nächsten Saison. Keine Fanstrafe, aber 12 % der Werbung fehlen.
function stadionBehalten(){if(!darf('sponsor','sponsorOderPreis'))return;if(!(S.werbOffers||{}).stadion)return;delete S.werbOffers.stadion;S.stadionBehalten=S.season;S.stadionZuletzt=null; /* wieder der Traditionsname: ein späterer Verkauf kostet Fanstimmung (GM3) */
  news('Das Stadion behält in dieser Saison seinen Namen. Die Fans freuen sich, das Geld eines Namenssponsors fehlt.','good');save();render();}
// Aktion des Spielers
function pickWerbung(f,i){if(!darf('sponsor','sponsorOderPreis'))return;werbungWaehlen(f,i);save();render();}
// Automatik (K36): je Fläche das Angebot mit dem höchsten festen Betrag, wie bei der Brust (sponsorAuto)
// Beim Stadionnamen nimmt der Verein eine Verlängerung, wenn es eine gibt: Der Name bleibt, die Fans bleiben ruhig (Prüfung GL1). Ebenso der Vorstand (werbungVorSpiel).
const stadionVerl=(f,l)=>f==='stadion'?l.findIndex(o=>o.ver&&!istUmstritten(o)):-1;
// Der Vorstand nimmt nie den umstrittenen Geldgeber (K24 §7, Prüfung GM1): das erste Angebot, das nicht umstritten ist. Nach dem Nachverhandeln kann
// der umstrittene vorne stehen, wenn nur er und eine Verlängerung übrig sind. Auch für die Brust (ablauf.js).
const ersteNormale=l=>{const k=(l||[]).findIndex(o=>!istUmstritten(o));return k>=0?k:0;};
function werbungAuto(){if(!autoB('sponsor'))return;werbungVorSpiel();} // Automatik wie vor dem ersten Spiel (K35d N56)
// Vor dem ersten Pflichtspiel: Was noch frei ist, bekommt das erste Angebot (wie die Brust, ablauf.js)
// Vor dem ersten eigenen Spiel ohne Wahl (K24a, K35d N56): der Trainerstab nimmt je Fläche das höchste feste Angebot, sonst der Vorstand das erste, nie den umstrittenen.
// Den Stadionnamen verkauft niemand automatisch: Ohne Verlängerung bleibt der Traditionsname. Alles zusammen als eine Meldung.
function stadionNameBleibt(){if(S.werbOffers)delete S.werbOffers.stadion;S.stadionBehalten=S.season;S.stadionZuletzt=null;}
function werbungVorDemSpiel(){const z0=S.newsZ||0;if(S.sponsOffers){if(autoB('sponsor'))sponsorAuto();else sponsorWaehlen(ersteNormale(S.sponsOffers));}werbungVorSpiel(z0);} /* Trikot und Flächen in einer Meldung (Prüfung HT5) */
function werbungVorSpiel(z0){z0=z0!=null?z0:(S.newsZ||0);const auto=autoB('sponsor');let trad=false;
  Object.keys(S.werbOffers||{}).forEach(f=>{const l=S.werbOffers[f],v=stadionVerl(f,l);if(v>=0){werbungWaehlen(f,v);return;}if(f==='stadion'){stadionNameBleibt();trad=true;return;}
    let k=ersteNormale(l);if(auto)l.forEach((o,j)=>{if(!istUmstritten(o)&&o.base>l[k].base)k=j;});werbungWaehlen(f,k);});
  const neu=Math.min(S.news.length,(S.newsZ||0)-z0);if(neu>1||(trad&&neu)){const l=S.news.splice(0,neu).map(x=>x.t).reverse();S.newsZ=Math.max(0,(S.newsZ||0)-neu);news(`${auto?'Der Trainerstab':'Der Vorstand'} hat vor dem Spiel die Werbeverträge unterschrieben. ${l.join(' ')}${trad?' Das Stadion behält seinen Namen.':''}`,'good');}
  else if(trad&&!neu)news('Das Stadion behält seinen Namen. Ein Namenssponsor kommt nur mit deiner Unterschrift.','good');}
// Saisonwechsel: Laufzeiten zählen herunter, ausgelaufene Flächen bekommen neue Angebote
// Seit K24c zählt hier auch die Brust herunter (vorher saison.js). Ausgelaufene Verträge zufriedener Partner merkt sich S.werbAlt für das Verlängerungsangebot.
// Offene Angebote der alten Saison verfallen (Prüfung GM5): Spielraum und Absprung hängen an der Saison, Preise an der Liga (GL3). Wer über die Ausstiegsklausel
// ging (K24f), merkt sich S.werbWeg und bietet in dieser Saison nicht neu an (GM4, K24 §5.3 „unter 30: kein Angebot“).
function werbungSaison(){werbSkandale();const Z=RF.werbung.zufriedenheit;S.werbAlt={};S.werbOffers={};S.werbWeg={};
  werbFlaechenAlle().forEach(f=>{const c=werbVertrag(f);if(!c)return;c.yrs--;if(c.yrs>0)return;if(c.ausstieg)S.werbWeg[f]=c.name;if(f==='stadion')S.stadionZuletzt=stadionName(c); /* alter Name, auch für ältere Stände (Prüfung GL1) */if(!c.skandal&&(c.z!=null?c.z:Z.start)>=Z.verlaengernAb)S.werbAlt[f]=c;if(f==='brust')S.spons=null;else delete S.werbung[f];});
  werbungOffen();}
// Saisonende (K24c, saison.js): Zufriedenheit aller laufenden Verträge, Abstiegsklausel
function werbungSaisonende(sm){const Z=RF.werbung.zufriedenheit,t=myT(),me=S.my;
  const ab=sm.down.includes(me)||sm.down2.includes(me)||(sm.down3||[]).includes(me)||(!!sm.rel&&sm.rel[0]===me&&sm.rw!==me)||(!!sm.rel2&&sm.rel2[0]===me&&sm.rw2!==me);
  const ww=S.mk&&S.mk.ww!=null&&typeof RMK!=='undefined'?S.mk.ww-t.rep*RMK.werbewert.startJeAnsehen:0;
  const d=clamp(Z.jePlatz*(sm.target-sm.pos),-Z.erfolgMax,Z.erfolgMax)+clamp((fanst(t)-RFS.start)*Z.fans,-Z.fansMax,Z.fansMax)+clamp(ww*Z.werbewert,-Z.werbewertMax,Z.werbewertMax)+(ab?Z.abstieg:0);
  werbFlaechenAlle().forEach(f=>{const c=werbVertrag(f);if(!c)return;c.z=clamp(Math.round((c.z!=null?c.z:Z.start)+d),0,100);
    if(!ab&&c.z<Z.ausstiegUnter&&c.yrs>1){ /* im Abstiegsjahr gilt die Abstiegsklausel statt des Ausstiegs */c.yrs=1;c.ausstieg=1;news(`${c.name} (${werbTitel(f)}) ist unzufrieden (Zufriedenheit ${c.z}) und steigt zum Saisonwechsel über die Ausstiegsklausel aus.`,'bad');return;} // K24f
    if(ab&&c.yrs>1){const r=v=>Math.round(v*(1-Z.klausel)/1000)*1000;c.base=r(c.base);if(c.win)c.win=r(c.win);news(`Abstiegsklausel: ${c.name} (${werbTitel(f)}) zahlt ab der neuen Saison ${Math.round(Z.klausel*100)} % weniger.`,'bad');}});}
// Skandal (K24 §5.4, K24b): zum Saisonwechsel je umstrittenem Vertrag mit 5 %, eigener Strom. Fans −10, danach darfst du kostenlos kündigen.
function werbSkandale(){const U=RF.werbung.umstritten;werbFlaechenAlle().forEach(f=>{const c=werbVertrag(f);if(!istUmstritten(c)||c.skandal)return;
  if(!mitStrom(strom('werbSkandal',S.season,f),()=>R()<U.skandal))return;c.skandal=1;fanAnlass(myT(),'fanD',U.skandalFans);
  news(`Skandal um ${c.name}: Die Presse berichtet, dass dein Geldgeber unehrliche Geschäfte macht (${werbTitel(f)}). Du darfst den Vertrag ohne Kosten kündigen (Finanzen).`,'bad');});}
// Kündigung nach einem Skandal (Aktion): Die Fläche wird frei und bekommt neue Angebote
function werbungKuendigen(f){if(!darf('sponsor','sponsorOderPreis'))return;const c=werbVertrag(f);if(!c||!c.skandal)return;news(`Vertrag mit ${c.name} (${werbTitel(f)}) nach dem Skandal gekündigt.`);
  if(f==='brust'){S.spons=null;sponsOffers();}else{delete S.werbung[f];werbungOffen();}save();render();}
// Monatserster (ablauf.js): Laufende umstrittene Verträge kosten jeden Monat etwas Fanstimmung
function werbungTag(d){if(S.werbung&&!S.werbung.stadion&&!(S.werbOffers||{}).stadion&&S.stadionBehalten!==S.season)werbungOffen(); /* ältere Stände ohne Stadionname (K24d): Angebote nachreichen, am nächsten eigenen Spieltag nimmt der Vorstand das erste */
  if(S.phase!=='play'||mmtt(d).slice(3)!=='01')return;const n=werbFlaechenAlle().filter(f=>istUmstritten(werbVertrag(f))).length;if(n)fanAnlass(myT(),'fanD',RF.werbung.umstritten.fansMonat*n);}
// Sponsorentag (K24 §4.3, Aktion): einmal je Saison, solange Angebote offen sind, kostet Geld, danach sind alle offenen Angebote besser
// Seit 22.11. in drei Größen (klein, mittel, groß): Kosten nach Liga, Zuschlag gewürfelt im eigenen Strom, als Rückmeldung nur ein Text nach der Lage des Wurfs in der Spanne.
const sponsorTagKosten=k=>{const T=RF.werbung.sponsorentag;return Math.round(T.stufen[k].kosten*(T.liga[myT().lg]||T.liga[3])/1000)*1000;};
function sponsorenTag(k='gross'){if(!darf('sponsor','sponsorOderPreis'))return;const T=RF.werbung.sponsorentag,St=T.stufen[k];if(!St)return;if(S.sponsorTag===S.season){toast('Der Sponsorentag war in dieser Saison schon.');return;}
  if(!S.sponsOffers&&!werbungAusstehend()){toast('Es sind keine Angebote offen.');return;}const kosten=sponsorTagKosten(k);money('Marketing',-kosten);
  const u=mitStrom(strom('sponsorentag',S.season),()=>R()),plus=St.plus[0]+u*(St.plus[1]-St.plus[0]),text=T.texte[Math.min(T.texte.length-1,Math.floor(u*T.texte.length))];
  const hoch=o=>{o.base=Math.round(o.base*(1+plus)/1000)*1000;if(o.win)o.win=Math.round(o.win*(1+plus)/1000)*1000;};(S.sponsOffers||[]).forEach(hoch);Object.values(S.werbOffers||{}).forEach(l=>l.forEach(hoch));
  S.sponsorTag=S.season;S.sponsorTagErg={s:S.season,k,stufe:Math.min(T.texte.length-1,Math.floor(u*T.texte.length))};news(`${text} (${St.adj} Sponsorentag, ${fmt(kosten)})`,'good');questEreignis('sponsortag');save();render();}
// Nachverhandeln (K24e, 26.11.): Forderung +5 bis +20 % auf ein offenes, normales Angebot (nicht umstritten, keine Verlängerung). Verdeckter Spielraum je Saison,
// Fläche und Firma im eigenen Strom, Rückzug je Runde ebenso: Neuladen bringt keinen neuen Wurf. Zusage heißt sofort unterschrieben.
const werbListe=f=>f==='brust'?S.sponsOffers:(S.werbOffers||{})[f];
const werbSpielraum=(f,o)=>{const V=RF.werbung.verhandeln;return mitStrom(strom('werbVerh',S.season,f,o.name),()=>V.spielraum[0]+R()*(V.spielraum[1]-V.spielraum[0]));};
const werbVerhandelbar=o=>!!o&&!istUmstritten(o)&&!o.ver&&!o.fest;
function werbVerhandeln(f,i,k){if(!darf('sponsor','sponsorOderPreis'))return null;const V=RF.werbung.verhandeln,l=werbListe(f),o=l&&l[i],p=V.stufen[k];
  if(!werbVerhandelbar(o)||p==null)return null;const sp=werbSpielraum(f,o),pz=Math.round(p*100);
  if(p<=sp+1e-9){const r=v=>Math.round(v*(1+p)/1000)*1000;o.base=r(o.base);if(o.win)o.win=r(o.win);o.info=`nachverhandelt (+${pz} %): ${o.info}`;const name=o.name;
    if(f==='brust')sponsorWaehlen(i);else werbungWaehlen(f,i);return{ok:true,text:`${name} sagt zu: ${pz} % mehr. Der Vertrag (${werbTitel(f)}) ist unterschrieben.`};}
  o.vh=(o.vh||0)+1;const A=V.absprung,weg=o.vh>=V.runden||mitStrom(strom('werbVerhWeg',S.season,f,o.name,o.vh),()=>R()<(p-sp<=A.grenze?A.nah:A.weit));
  if(weg){const andere=l.some((x,j)=>j!==i&&!istUmstritten(x));
    if(andere){l.splice(i,1);news(`${o.name} zieht das Angebot (${werbTitel(f)}) zurück und sucht sich einen anderen Verein.`,'bad');return{weg:true,text:`${o.name} zieht das Angebot zurück.`};}
    o.fest=1;return{text:`${o.name} lehnt ab und bleibt beim ursprünglichen Angebot. Weiter verhandeln lässt sich nicht.`};}
  return{text:`${o.name} lehnt ${pz} % mehr ab (Runde ${o.vh} von ${V.runden}). So viel ist nicht drin.`};}
// Fenster zum Nachverhandeln: alle offenen Flächen samt Brust, je normales Angebot die Stufen als Knöpfe
let WERB_VERH_TEXT='';
function werbungVerhandlungsFenster(){const V=RF.werbung.verhandeln,fl=werbFlaechenAlle().filter(f=>(werbListe(f)||[]).length);
  ov(`<div class="phead"><h2>Sponsoren nachverhandeln</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>
  <p class="dim">Fordere mehr als angeboten. Liegt die Forderung im Spielraum der Firma, unterschreibt sie sofort zum höheren Betrag. Sonst lehnt sie ab, und je dreister die Forderung, desto eher zieht sie ihr Angebot zurück. Nach ${V.runden} Absagen ist Schluss. Umstrittene Geldgeber und Verlängerungen verhandeln nicht.</p>
  <p role="status" aria-live="polite"${WERB_VERH_TEXT?'':' class="dim"'}>${esc(WERB_VERH_TEXT||'Noch keine Forderung gestellt.')}</p>
  ${fl.length?fl.map(f=>`<h3>${esc(werbTitel(f))}</h3>${werbListe(f).map((o,i)=>werbVerhandelbar(o)?`<div class="row" style="flex-wrap:wrap;gap:6px;margin:4px 0"><span><b>${esc(o.name)}</b>${f==='stadion'?` (${esc(stadionName(o))})`:''}: ${fmt(o.base)} pro Spieltag${o.win?` + ${fmt(o.win)} pro Sieg`:''}${o.vh?` · Absagen ${o.vh} von ${V.runden}`:''}</span>${V.stufen.map((p,k)=>`<button onclick="werbVerhandelnKlick('${f}',${i},${k})" aria-label="${esc(o.name)}: ${Math.round(p*100)} Prozent mehr fordern"${lzAus('sponsor')}>+${Math.round(p*100)} %</button>`).join('')}</div>`:'').join('')}`).join(''):'<p>Keine offenen Angebote.</p>'}`);}
function werbVerhandelnKlick(f,i,k){const r=werbVerhandeln(f,i,k);if(!r)return;WERB_VERH_TEXT=r.text;save();render();werbungVerhandlungsFenster();}
function werbungVerhandlungOeffnen(){WERB_VERH_TEXT='';werbungVerhandlungsFenster();}
// Jobwechsel: Die Verträge gehören dem alten Verein
function werbungNeuerVerein(){S.werbung={};S.werbOffers={};S.werbAlt={};delete S.stadionBehalten;delete S.stadionZuletzt;} // Traditionsname und alter Name galten für den alten Verein (Prüfung GL2)
// Geld je eigenem Spiel (finanzenLiga): Fixum und Siegprämie wie bei der Brust
function werbungSpieltag(m){Object.entries(S.werbung||{}).forEach(([f,w])=>{const k=f==='stadion'?'Stadionname':'Sponsor'; /* eigener Posten im Finanzbericht (K24d) */money(k,w.base);if(w.win&&winner(m)===S.my&&m.hg!==m.ag)money(k,w.win);});}
// Summe der festen Beträge aller Flächen je Spieltag (Anzeige)
const werbungSumme=()=>(S.spons?S.spons.base:0)+Object.values(S.werbung||{}).reduce((a,w)=>a+w.base,0);

// Büro: Angebote für freie Flächen (die Brust zeigt ansichten.js wie bisher)
function werbungAngebotsKarte(){if(!werbungAusstehend()&&!S.sponsOffers)return'';const T=RF.werbung.sponsorentag,tag=S.sponsorTag===S.season;
  return`<div class="card"><h3>Werbeflächen vergeben</h3><p class="dim">Neben der Trikotbrust: Ausrüster, Ärmel und Stadionname. Ohne Wahl unterschreibt vor dem ersten Pflichtspiel der Vorstand das erste Angebot, den Stadionnamen verkauft niemand ohne dich. Umstrittene Geldgeber zahlen mehr, kosten aber Fanstimmung und können in einen Skandal geraten.</p><div class="row" style="margin:6px 0;flex-wrap:wrap;gap:6px">${Object.keys(T.stufen).map(k=>`<button onclick="sponsorenTag('${k}')"${tag?' disabled':''}${lzAus('sponsor')}>Sponsorentag ${esc(T.stufen[k].name)} (${fmt(sponsorTagKosten(k))})</button>`).join('')}<button onclick="werbungVerhandlungOeffnen()"${lzAus('sponsor')}>Nachverhandeln</button><span class="dim">${tag?'In dieser Saison schon veranstaltet.':'Einmal je Saison: Du lädst Partner ins Stadion, danach werden die offenen Angebote besser. Je größer der Tag, desto mehr ist drin.'}</span></div>${Object.keys(S.werbOffers||{}).map(f=>`<h4 style="margin:10px 0 4px">${esc(werbTitel(f))}</h4><div class="opts">${f==='stadion'?`<p class="dim">Ein verkaufter Name kostet Fanstimmung (bei deinem Verein ${String(Math.round(stadionFans()*10)/10).replace('.',',')}, je stärker die Fankultur, desto mehr). Behältst du den Traditionsnamen, fehlt das Geld des Namenssponsors bis zur nächsten Saison. <button onclick="stadionBehalten()"${lzAus('sponsor')}>Traditionsnamen behalten</button></p>`:''}${S.werbOffers[f].map((o,i)=>`<button class="opt" onclick="pickWerbung('${f}',${i})"${lzAus('sponsor')}><b>${esc(o.name)}</b>${f==='stadion'?` (${esc(stadionName(o))})`:''}${istUmstritten(o)?' <span class="tag warn">umstritten</span>':''}${o.ver?' <span class="tag good">Verlängerung</span>':''}<span>${fmt(o.base)} pro Spieltag${o.win?` + ${fmt(o.win)} pro Sieg`:''} · ${esc(o.info)}</span></button>`).join('')}</div>`).join('')}</div>`;}
// Finanzen: alle laufenden Werbeverträge
function werbungVertraege(){const z=(f,w)=>`<p><b>${esc(werbTitel(f))}:</b> ${!w&&f==='stadion'&&S.stadionBehalten===S.season?'Traditionsname, in dieser Saison nicht verkauft':w?`${f==='stadion'?`${esc(stadionName(w))}, `:''}${esc(w.name)}${istUmstritten(w)?` <span class="tag warn">${w.skandal?'Skandal':'umstritten'}</span>`:''}, ${fmt(w.base)} pro Spieltag${w.win?` + ${fmt(w.win)} pro Sieg`:''}, Laufzeit noch ${w.yrs} Saison(s), Zufriedenheit ${w.z!=null?w.z:RF.werbung.zufriedenheit.start}${w.skandal?` <button onclick="werbungKuendigen('${f}')"${lzAus('sponsor')}>Kostenlos kündigen</button>`:''}`:'frei'}</p>`;
  return werbFlaechenAlle().map(f=>z(f,werbVertrag(f))).join('')+`<p class="dim">Zusammen fest: ${fmt(werbungSumme())} pro Spieltag.</p>`;}
