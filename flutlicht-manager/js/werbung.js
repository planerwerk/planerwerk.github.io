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
// Erinnerung für offene Flächen: welche, und was ohne Wahl passiert. Den Stadionnamen verkauft niemand automatisch, nur eine Verlängerung unterschreibt der Vorstand (Prüfung KJ1, KK1)
function werbungErinnerText(){const f=Object.keys(S.werbOffers||{}),T=RF.werbung.titel,n=f.filter(x=>x!=='stadion').map(x=>T[x]||x);
  return(n.length?`Für ${n.join(' und ')} ist noch kein Werbevertrag gewählt. Sonst nimmt der Vorstand das erste Angebot.`:'')+(f.includes('stadion')?`${n.length?' ':''}Für den Stadionnamen liegen Angebote vor. ${stadionVerl('stadion',S.werbOffers.stadion)>=0?'Ohne Wahl verlängert der Vorstand mit dem bisherigen Namensgeber.':'Ohne Wahl bleibt der Traditionsname.'}`:'');}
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
  const ab=abgestiegen(sm,me); /* Prüfung JX2 */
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
  const hoch=o=>{o.base=Math.round(o.base*(1+plus)/1000)*1000;if(o.win)o.win=Math.round(o.win*(1+plus)/1000)*1000;
    if(o.vq){const q=o.vq;q.b0=Math.round(q.b0*(1+plus)/1000)*1000;q.w0=Math.round(q.w0*(1+plus)/1000)*1000;q.f.base=Math.max(q.f.base,o.base);q.f.win=Math.max(q.f.win,o.win||0);}}; /* laufende Verhandlung zieht mit, sonst läge die Forderung unter dem neuen Angebot (Prüfung IL3) */(S.sponsOffers||[]).forEach(hoch);Object.values(S.werbOffers||{}).forEach(l=>l.forEach(hoch));
  S.sponsorTag=S.season;S.sponsorTagErg={s:S.season,k,stufe:Math.min(T.texte.length-1,Math.floor(u*T.texte.length))};news(`${text} (${St.adj} Sponsorentag, ${fmt(kosten)})`,'good');questEreignis('sponsortag');save();render();}
// ---------- Verhandlung (K35i, 6.12.2026): Angebot gegen Forderung in einer Tabelle, das Gesicht des Gegenübers zeigt die Laune ----------
// Jede Firma hat eine verdeckte Grenze (o.vq.max, Anteil über dem Erstangebot) und eine verdeckte Geduld (o.vq.g0 Runden über der Grenze). Beides hängt am Verein (vhVerein),
// am versteckten Verhandlungswert des Trainers (S.vhSkill) und am Glück im eigenen Strom je Saison, Fläche und Firma: Neuladen bringt keinen neuen Wurf, S.zufall bleibt unberührt.
// Liegt die Forderung unter der Grenze, sagt die Firma zu. Sonst kommt ein Gegenangebot ein Stück näher, und die Geduld sinkt (doppelt bei großer Gier).
// Ist sie aufgebraucht, bricht die Firma ab und bietet einmal ein deutlich niedrigeres Notangebot. Lehnt man ab, ist sie weg; das letzte normale Angebot einer Fläche bleibt stehen.
const VH=()=>RF.werbung.verhandlung,werbListe=f=>f==='brust'?S.sponsOffers:(S.werbOffers||{})[f],r1000=v=>Math.max(0,Math.round(v/1000)*1000);
function vhSkill(){const V=VH();if(S.vhSkill==null)S.vhSkill=Math.round(mitStrom(strom('vhSkill',S.mgr||''),()=>V.skillStart[0]+R()*(V.skillStart[1]-V.skillStart[0])));return S.vhSkill;}
function vhLernen(d){const k=vhSkill();S.vhSkill=clamp(k+(d>0?d*(1-k/100):d),0,VH().skillMax);} /* je besser schon, desto langsamer; nirgends angezeigt */
function vhVerein(t=myT()){const V=VH().verein,u=hash32('vhVerein|'+t.name)/4294967296;return clamp((t.rep-V.ab)/(V.bis-V.ab)+(u-0.5)*V.streu,0,1);} /* Ansehen plus fester Wurf je Verein */
// Siegprämie: Die Firma rechnet mit der Siegquote, die sie dem Verein nach seinem Ansehen zutraut, mindestens mit siegAnteil (Prüfung IL7, vorläufig).
// Sonst holte ein Spitzenverein über die Siegprämie fast das Doppelte der Grenze heraus.
const vhSiegQuote=(t=myT())=>Math.max(VH().siegAnteil,0.2+0.45*clamp(((t&&t.rep)||0)-40,0,50)/50);
const vhGeld=x=>x.base+(x.win||0)*vhSiegQuote();
const vhKosten=(x,q)=>vhGeld(x)*(1+VH().laufzeit*Math.abs(x.yrs-q.y0)); /* eine andere Laufzeit als ihre macht der Firma das Paket teurer */
function vhStart(f,o){if(o.vq)return o.vq;const V=VH(),G=V.geduld,sk=vhSkill()/100,vm=vhVerein(),w=k=>mitStrom(strom('vh',S.season,f,o.name,k),R);
  const max=V.raum[0]+(V.raum[1]-V.raum[0])*clamp(0.4*vm+0.25*sk+0.35*w('raum'),0,1),g0=Math.max(1,Math.round(G.basis+G.skill*sk+G.verein*vm+G.glueck*w('geduld')));
  o.vq={b0:o.base,w0:o.win||0,y0:o.yrs,max,g0,g:g0,r:0,laune:0.4,satz:'start',f:{base:o.base,win:o.win||0,yrs:o.yrs}};return o.vq;}
// Den Trikotsponsor wählst du auch mit Lernstufen selbst (K35d N56, erste Aufgabe der Tour, wie pickSponsor); die übrigen Flächen erst mit dem Bereich (Prüfung IL1)
const vhDarf=f=>f==='brust'&&!frei('sponsor')?true:darf('sponsor','sponsorOderPreis'),vhAus=f=>f==='brust'?'':lzAus('sponsor');
function vhSchritt(f,i,feld,d){const o=(werbListe(f)||[])[i];if(!o||!vhDarf(f))return;const V=VH(),q=vhStart(f,o);if(q.ab)return;
  if(feld==='yrs')q.f.yrs=clamp(q.f.yrs+d,1,Math.max(3,q.y0)); /* der Stadionname läuft auch 5 Saisons (Prüfung IL2) */else q.f[feld]=r1000(q.f[feld]+d*(feld==='base'?q.b0*V.schritt.fix:Math.max(q.w0,q.b0*0.5)*V.schritt.sieg));
  vhFenster(f,i);}
function vhBieten(f,i){const o=(werbListe(f)||[])[i];if(!o||!vhDarf(f))return;const V=VH(),q=vhStart(f,o);if(q.ab)return;
  const u=k=>mitStrom(strom('vh',S.season,f,o.name,k,q.r),R);q.r++;
  const grenze=vhGeld({base:q.b0,win:q.w0})*(1+q.max),kd=vhKosten(q.f,q),ka=vhKosten(o,q);
  if(kd<=Math.max(ka,grenze)){o.base=q.f.base;o.win=q.f.win;o.yrs=q.f.yrs;q.satz=kd<=ka?'gern':'ja';q.laune=Math.max(q.laune,kd<=ka?0.9:0.6);}
  else{q.g-=kd>grenze*(1+V.gier)?2:1;
    if(q.g<=0){const n=V.notfall[0]+(V.notfall[1]-V.notfall[0])*u('not');o.base=r1000(q.b0*n);o.win=r1000(q.w0*n);o.yrs=q.y0;q.ab=1;q.satz='ab';q.laune=-1;vhLernen(V.lernen.abbruch);}
    else{const nach=V.nachgeben[0]+(V.nachgeben[1]-V.nachgeben[0])*clamp(0.6*vhSkill()/100+0.4*u('nach'),0,1),ziel=ka+(grenze-ka)*nach;
      // Gegenangebot zu deiner Laufzeit: die Beträge rücken auf der Linie vom Angebot zur Forderung vor, bis die Kosten der Firma ihr Ziel erreichen
      const fak=1+V.laufzeit*Math.abs(q.f.yrs-q.y0),g0=vhGeld(o),g1=vhGeld(q.f),t=g1>g0?clamp((ziel/fak-g0)/(g1-g0),0,1):0;
      o.base=r1000(o.base+(q.f.base-o.base)*t);o.win=r1000((o.win||0)+(q.f.win-(o.win||0))*t);if(t>0)o.yrs=q.f.yrs; /* ohne Bewegung beim Geld bleibt auch ihre Laufzeit, sonst läge das Gegenangebot über ihrer Grenze (Prüfung IL4) */
      q.laune=clamp(2*q.g/q.g0-1+(u('laune')-0.5)*0.3,-0.95,0.8);q.satz=q.laune>0.3?'entgegen':q.laune>-0.3?'knapp':'geduld';}}
  save();render();vhFenster(f,i,1);} /* 1: Antwort der Firma, wird auch vorgelesen, wenn der Satz gleich bleibt (Prüfung IM4) */
function vhUnterschreiben(f,i){const o=(werbListe(f)||[])[i];if(!o||!vhDarf(f))return;const q=o.vq,V=VH();
  if(q&&!q.ab){const plus=vhGeld(o)/vhGeld({base:q.b0,win:q.w0})-1;if(plus>=V.lernen.gutAb)vhLernen(V.lernen.gut);else if(plus>=V.lernen.okAb)vhLernen(V.lernen.ok);} /* nur ein kluger Abschluss macht besser */
  delete o.vq;closeOv();if(f==='brust'){sponsorWaehlen(i);if(typeof tourMeldung==='function')tourMeldung('sponsor');toast(`Unterschrieben: ${S.spons.name}, ${fmt(S.spons.base)} je Spieltag.`);}else werbungWaehlen(f,i);save();render();}
function vhAblehnen(f,i){const l=werbListe(f)||[],o=l[i];if(!o||!o.vq||!vhDarf(f))return;
  if(l.some((x,j)=>j!==i&&!istUmstritten(x))){l.splice(i,1);news(`${o.name} ist raus (${werbTitel(f)}).`,'bad');}else o.vq.fest=1;closeOv();save();render();}
// Gesicht des Gegenübers: Bilder aus ComfyUI mit sechs Ausdrücken (daten/verhandlung.js, K35i §4), sonst gezeichnet. Fest je Firma (hash32), die Laune wählt den Ausdruck.
const vhAusdruck=l=>l>=0.7?1:l>=0.25?2:l>=-0.15?3:l>=-0.45?4:l>=-0.8?5:6;
function vhGesicht(name,laune,rolle='sponsor',px=150){const L=(typeof VH_GESICHTER!=='undefined'?VH_GESICHTER:[]).filter(p=>p.rolle===rolle),h=hash32('vhp|'+name);
  if(L.length){const p=L[h%L.length],q=e=>`bilder/verhandlung/${p.id}_e${e}.webp`;return`<img class="vh-bild" src="${q(vhAusdruck(laune))}" width="${px}" height="${px}" alt="">${[1,2,3,4,5,6].map(e=>`<link rel="prefetch" href="${q(e)}">`).join('')}`;}
  return gesicht({n:name+'|vh',nat:'GER',age:32+h%28,w:h%3===0?1:0,laune,zeichnen:1},px);}
const VH_SATZ={start:'Das ist unser Angebot.',gern:'Gern, so machen wir es.',ja:'Einverstanden.',entgegen:'Da kommen wir Ihnen etwas entgegen.',knapp:'Viel mehr ist nicht drin.',geduld:'Sie strapazieren meine Geduld.',ab:'Jetzt reicht es. Das ist unser letztes Angebot.'};
const vhSaisons=y=>`${y} ${y===1?'Saison':'Saisons'}`;
// Läuft die Verhandlung schon, tauscht nur der Inhalt: Gesicht, Satz und Tabelle. Der Fokus bleibt auf dem Knopf (ids), der Satz wird vorgelesen (Prüfung IL6).
function vhFenster(f,i,ansage){const o=(werbListe(f)||[])[i];if(!o){closeOv();return;}const q=vhStart(f,o),aus=vhAus(f),ab=!!q.ab;
  const zelle=(feld,txt,wert)=>ab?'':`<td class="vh-ford"><button type="button" id="vh-${feld}-m" onclick="vhSchritt('${f}',${i},'${feld}',-1)" aria-label="${txt}: weniger fordern"${aus}>−</button><b>${wert}</b><button type="button" id="vh-${feld}-p" onclick="vhSchritt('${f}',${i},'${feld}',1)" aria-label="${txt}: mehr fordern"${aus}>+</button></td>`;
  const pfeil=(a,b)=>a>b?' <span class="vh-hoch" aria-label="mehr als zuerst">▲</span>':a<b?' <span class="vh-runter" aria-label="weniger als zuerst">▼</span>':'';
  const bild=vhGesicht(o.name,q.laune),satz=`„${VH_SATZ[q.satz]||''}“`;
  const tisch=`<table class="vh-tab"><thead><tr><th></th><th>${ab?'Letztes Angebot':'Angebot'}</th>${ab?'':'<th>Deine Forderung</th>'}</tr></thead><tbody>
  <tr><th>Pro Spieltag</th><td>${fmt(o.base)}${pfeil(o.base,q.b0)}</td>${zelle('base','Pro Spieltag',fmt(q.f.base))}</tr>
  <tr><th>Pro Sieg</th><td>${o.win?fmt(o.win):'–'}${pfeil(o.win||0,q.w0)}</td>${zelle('win','Pro Sieg',q.f.win?fmt(q.f.win):'–')}</tr>
  <tr><th>Laufzeit</th><td>${vhSaisons(o.yrs)}</td>${zelle('yrs','Laufzeit',vhSaisons(q.f.yrs))}</tr></tbody></table>
  <div class="row vh-knoepfe">${ab?(q.fest?'':`<button type="button" id="vh-ab" onclick="vhAblehnen('${f}',${i})"${aus}>Ablehnen</button>`):`<button type="button" id="vh-raus" onclick="closeOv()">Aussteigen</button><button type="button" id="vh-bieten" onclick="vhBieten('${f}',${i})"${aus}>Verhandeln</button>`}<button type="button" class="go" id="vh-unter" onclick="vhUnterschreiben('${f}',${i})"${aus}>Unterschreiben</button></div>`;
  const da=typeof ovEl!=='undefined'&&ovEl&&ovEl.querySelector&&ovEl.querySelector(`.vh-tisch[data-vh="${f}:${i}"]`);
  if(da){const g=ovEl.querySelector('.vh-gesicht'),s=da.querySelector('.vh-satz'),inh=da.querySelector('.vh-inhalt');if(g)g.innerHTML=bild;if(s&&(ansage||s.textContent!==satz)){s.textContent='';setTimeout(()=>{s.textContent=satz;},60);}if(inh){fensterInhaltSetzen(inh,tisch);return;}}
  ov(`<div class="phead"><h2>Verhandlung · ${esc(werbTitel(f))}</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>
  <div class="vh"><div class="vh-person"><span class="vh-gesicht">${bild}</span><b>${esc(o.name)}</b>${f==='stadion'?`<small>${esc(stadionName(o))}</small>`:''}${istUmstritten(o)?'<span class="tag warn">umstritten</span>':''}</div>
  <div class="vh-tisch" data-vh="${f}:${i}"><p class="vh-satz" role="status" aria-live="polite">${esc(satz)}</p><div class="vh-inhalt">${tisch}</div></div></div>`);}
// Angebote einer Fläche als Tabelle (Firma, Beträge, Laufzeit), je Zeile „Verhandeln“; ersetzt die Knöpfe mit Erklärtext (K35i)
function vhListe(f){const l=werbListe(f)||[];if(!l.length)return'';const aus=vhAus(f);
  return`<div class="opts"><table class="vh-liste"><thead><tr><th>Firma</th><th>Pro Spieltag</th><th>Pro Sieg</th><th>Laufzeit</th><th></th></tr></thead><tbody>${l.map((o,i)=>`<tr><td><b>${esc(o.name)}</b>${f==='stadion'?` <span class="dim">${esc(stadionName(o))}</span>`:''}${istUmstritten(o)?' <span class="tag warn" title="Die Fans mögen diesen Geldgeber nicht.">umstritten</span>':''}${o.ver?' <span class="tag good">bisheriger Partner</span>':''}${o.vq&&o.vq.ab?' <span class="tag bad">letztes Angebot</span>':''}</td><td>${fmt(o.base)}</td><td>${o.win?fmt(o.win):'–'}</td><td>${vhSaisons(o.yrs)}</td><td><button type="button" onclick="vhFenster('${f}',${i})" aria-label="Mit ${esc(o.name)} verhandeln"${aus}>Verhandeln</button></td></tr>`).join('')}</tbody></table></div>`;}
// Jobwechsel: Die Verträge gehören dem alten Verein
function werbungNeuerVerein(){S.werbung={};S.werbOffers={};S.werbAlt={};delete S.stadionBehalten;delete S.stadionZuletzt;} // Traditionsname und alter Name galten für den alten Verein (Prüfung GL2)
// Geld je eigenem Spiel (finanzenLiga): Fixum und Siegprämie wie bei der Brust
function werbungSpieltag(m){Object.entries(S.werbung||{}).forEach(([f,w])=>{const k=f==='stadion'?'Stadionname':'Sponsor'; /* eigener Posten im Finanzbericht (K24d) */money(k,w.base);if(w.win&&winner(m)===S.my&&m.hg!==m.ag)money(k,w.win);});}
// Summe der festen Beträge aller Flächen je Spieltag (Anzeige)
const werbungSumme=()=>(S.spons?S.spons.base:0)+Object.values(S.werbung||{}).reduce((a,w)=>a+w.base,0);

// Büro: Angebote für freie Flächen (die Brust zeigt ansichten.js wie bisher)
function werbungAngebotsKarte(){if(!werbungAusstehend()&&!S.sponsOffers)return'';
  return`<div class="card"><h3>Werbeflächen vergeben</h3><div class="wb-raster">${Object.keys(S.werbOffers||{}).map(f=>`<div class="wb-flaeche"><h4>${esc(werbTitel(f))}</h4>${vhListe(f)}${f==='stadion'?`<button type="button" onclick="stadionBehalten()"${lzAus('sponsor')}>Traditionsnamen behalten</button>`:''}</div>`).join('')}</div></div>`;} /* Tabelle statt Erklärtext (K35i); die Flächen nebeneinander, sonst war das Fenster bei 1280 × 720 1100 px hoch (10.12.2026) */
// Finanzen: alle laufenden Werbeverträge
function werbungVertraege(){const z=(f,w)=>`<p><b>${esc(werbTitel(f))}:</b> ${!w&&f==='stadion'&&S.stadionBehalten===S.season?'Traditionsname, in dieser Saison nicht verkauft':w?`${f==='stadion'?`${esc(stadionName(w))}, `:''}${esc(w.name)}${istUmstritten(w)?` <span class="tag warn">${w.skandal?'Skandal':'umstritten'}</span>`:''}, ${fmt(w.base)} pro Spieltag${w.win?` + ${fmt(w.win)} pro Sieg`:''}, Laufzeit noch ${nWort(w.yrs,'Saison','Saisons')}, Zufriedenheit ${w.z!=null?w.z:RF.werbung.zufriedenheit.start}${w.skandal?` <button onclick="werbungKuendigen('${f}')"${lzAus('sponsor')}>Kostenlos kündigen</button>`:''}`:'frei'}</p>`;
  return werbFlaechenAlle().map(f=>z(f,werbVertrag(f))).join('')+`<p class="dim">Zusammen fest: ${fmt(werbungSumme())} pro Spieltag.</p>`;}
