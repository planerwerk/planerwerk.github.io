// Fanstimmung (K27 §5.4b, U16): je Verein t.fanst (0–100), montags Richtung Ziel aus Erfolg, Preisen, Identifikation, Entscheidungen und Umfeld.
// Anlässe mit Gedächtnis am Verein: t.fanE (Erfolg), t.fanD (Entscheidungen), t.fanU (Umfeld), sie verblassen je Woche. Am Spieler p.ej = Verein, aus dessen Jugend er kommt.
// Wirkung: Zuschauer (Faktor), Baustein im Vertrauen deines Vorstands, Pfiffe bei Protest, Fan-Gespräch (S.fanG = absoluter Tag des letzten). Ohne Zufall.
const fanst=t=>t&&t.fanst!=null?t.fanst:RFS.start;
const fanZahl=x=>Math.round(x*10)/10;
// Publikumsliebling: viele Pflichtspiele für den Verein (ab Spielbeginn, K34) oder Eigengewächs mit etwas weniger
function istLiebling(p,tid){const F=RFS.ident,n=vereinsSpiele(p,tid);return n>=F.lieblingSpiele||(p.ej===tid&&n>=F.lieblingEigen);}
function fanBausteine(t){const F=RFS,E=F.erfolg,c=(x,s)=>clamp(x,s[0],s[1]);let erfolg=t.fanE||0;
  const tab=table(t.lg),i=tab.findIndex(r=>r.id===t.id),r=tab[i];
  if(r&&r.sp>=E.abSpiel){erfolg+=E.jePlatz*((t.expPos||i+1)-(i+1));const l=r.last.slice(-5);if(l.length)erfolg+=E.serie*(l.reduce((a,b)=>a+b,0)/l.length-E.serieMitte);}
  const rp=richtPreis(t),preise=(t.price&&rp>0?F.preise.faktor*(1-t.price/rp):0)+dkFans(t),lieb=squad(t.id).filter(p=>istLiebling(p,t.id)); // dazu der Dauerkartenrabatt (K27b)
  /* Fankultur (K27 §5.4c, K27e): Entscheidungen wiegen bei großer Fankultur schwerer, nur mit Anlass gerechnet */const fkF=t.fanD?1+fankulturWirkung(t)*F.entscheid.fankultur:1;
  return{erfolg:c(erfolg,E.spanne),preise:c(preise,F.preise.spanne),ident:c(F.ident.basis+F.ident.jeLiebling*lieb.length,F.ident.spanne),entscheid:c((t.fanD||0)*fkF,F.entscheid.spanne),fkF,umfeld:c(t.fanU||0,F.umfeld.spanne),lieb};}
function fanZiel(t){const b=fanBausteine(t);return clamp(RFS.start+b.erfolg+b.preise+b.ident+b.entscheid+b.umfeld,0,100);}
// Montags (ablauf.js woechentlichLauf, vor dem Vorstand): Richtung Ziel, Anlässe verblassen
function fansWoche(){const F=RFS;S.teams.forEach(t=>{if(!aktiv(t))return;const v=fanst(t);t.fanst=fanZahl(v+(fanZiel(t)-v)*F.traegheit);
  if(t.fanE)t.fanE=fanVerblasst(t.fanE,F.erfolg.verblassen);if(t.fanD)t.fanD=fanVerblasst(t.fanD,F.entscheid.verblassen);if(t.fanU)t.fanU=fanVerblasst(t.fanU,F.umfeld.verblassen);});}
// Anlass verblasst um den Anteil v; bis RFS.anlassMin ganz auf 0, sonst blieb das Runden auf eine Stelle bei ±0,4 oder 0,5 hängen (Prüfung EN4)
const fanVerblasst=(x,v)=>{const y=fanZahl(x*(1-v));return Math.abs(y)<=RFS.anlassMin?0:y;};
const fanAnlass=(t,k,v)=>{if(t)t[k]=fanZahl((t[k]||0)+v);};
// Ligaspiel (ablauf.js): Derby mit Sieger doppelt
function fansDerby(r){if(r.hg===r.ag||!istDerby(r.h,r.a))return;const w=r.hg>r.ag?r.h:r.a,l=w===r.h?r.a:r.h,D=RFS.erfolg.derby;fanAnlass(S.teams[w],'fanE',D);fanAnlass(S.teams[l],'fanE',-D);}
// Pokalrunde (ablauf.js): weiter +2, Aus gegen einen tieferklassigen Verein (oder Amateure) −4
function fansPokal(list){const E=RFS.erfolg,lg=id=>id>=1000?9:S.teams[id].lg;list.forEach(r=>{const w=winner(r),l=w===r.h?r.a:r.h;if(w<1000)fanAnlass(S.teams[w],'fanE',E.pokal);if(l<1000&&lg(w)>lg(l))fanAnlass(S.teams[l],'fanE',E.pokalAusTiefer);});}
// Abgang mit Ablöse (statistik.js statTransfer): Verkauf eines Publikumslieblings
function fansAbgang(p,von){const t=von!=null&&von>=0&&von<1000?S.teams[von]:null;if(!t||!aktiv(t)||!istLiebling(p,von))return;fanAnlass(t,'fanD',RFS.entscheid.lieblingVerkauf);
  if(von===S.my)news(`Die Fans sind enttäuscht: Mit ${p.n} geht einer ihrer Lieblinge.`,'bad');}
// Zuschauerfaktor (ablauf.js attendance, welt.js zuschauerSpanne): 0,85 bei 0, 1 bei 60, 1,10 bei 100
function fanFaktor(t){const N=RFS.nachfrage,v=fanst(t),s=RFS.start;return v<=s?N[0]+(N[1]-N[0])*v/s:N[1]+(N[2]-N[1])*(v-s)/(100-s);}
// Baustein im Vertrauen deines Vorstands (vorstand.js vorstandWoche), mit toter Zone
function fansVorstand(t){const Z=RFS.vorstand,v=fanst(t);return v<Z.zone[0]?Math.max(Z.minUnten,(v-Z.zone[0])/Z.teilerUnten):v>Z.zone[1]?Math.min(Z.maxOben,(v-Z.zone[1])/Z.teilerOben):0;}
// Nach deinem Ligaheimspiel (ablauf.js): Pfiffe bei Protest
function fansHeimspiel(m){if(!m||m.h!==S.my||fanst(myT())>=RFS.protestUnter)return;(m.xpo[0]||[]).forEach(([id])=>{const p=PIX.get(id);if(p)svAendern(p,RFS.pfiffeSv*fanarbeitFaktor());});
  news(`Pfiffe im eigenen Stadion: Die Fans sind unzufrieden (Fanstimmung ${Math.round(fanst(myT()))}). Das Selbstvertrauen der Spieler leidet.`,'bad');}
// Fan-Gespräch (K27 §5.4): einmal im Monat, Wirkung nach Glaubwürdigkeit
const fanGespraechFrei=()=>S.fanG==null||absTag(S.tag)-S.fanG>=RFS.gespraechTage;
function fanGespraech(){if(!darf('fangespraech'))return;if(!fanGespraechFrei()){toast(`Das nächste Fan-Gespräch geht erst wieder am ${datumKurz(S.fanG+RFS.gespraechTage-absTag(0))}`);return;}
  const d=fanGespraechWirkung(myT());news(fanGespraechText(d),d<0?'bad':'good');save();render();}
// Wirkung des Gesprächs, auch für die Karte „Fans wollen reden“ (K27h): zählt als Gespräch des Monats, Umfeld nach Glaubwürdigkeit
function fanGespraechWirkung(t){const U=RFS.umfeld,g=glaub(t),d=g<U.leerUnter?U.leer:U.gespraech[0]+(U.gespraech[1]-U.gespraech[0])*g/100;S.fanG=absTag(S.tag);fanAnlass(t,'fanU',d);return d;}
const fanGespraechText=d=>d<0?'Fan-Gespräch: Die Fans glauben dir nicht mehr und sprechen von leeren Versprechen.':'Fan-Gespräch: Die Fans fühlen sich ernst genommen.';
// Karte im Stadion
function fansKarte(){const t=myT(),b=fanBausteine(t),v=fanst(t),z=fanZiel(t),f=x=>`${x>0?'+':''}${de(x,1)}`;
  return`<div class="card rgs">${rgAnzeige( /* ohne Überschrift „Fans“, sie steht schon im Kopf der Ansicht (6.12.2026, popolupo) */{label:'Fanstimmung',sub:'0–100, wirkt auf Zuschauer und Vorstand',min:0,max:100,wert:Math.round(v),marker:[{v:Math.round(z),t:'Ziel '+Math.round(z)}],zonen:[{von:0,bis:RFS.protestUnter,art:'bad',text:'Protest: Pfiffe in Heimspielen'},{von:RFS.vorstand.zone[1],bis:100,art:'good',text:'Rückenwind'}]})}
    <p class="dim">Bausteine des Ziels (montags 15 % Richtung Ziel): Erfolg ${f(b.erfolg)}, Preise ${f(b.preise)}, Identifikation ${f(b.ident)}${b.lieb.length?` (Lieblinge: ${b.lieb.slice(0,5).map(p=>esc(p.n)).join(', ')}${b.lieb.length>5?' …':''})`:''}, Entscheidungen ${f(b.entscheid)}${b.fkF>1?` (× ${de(b.fkF,2)} nach der Fankultur)`:''}, Umfeld ${f(b.umfeld)}. Zuschauer × ${de(fanFaktor(t),2)}.</p>
    ${lzHinweis('fangespraech')}<div class="row"><button onclick="fanGespraech()"${lzAus('fangespraech')}${fanGespraechFrei()?'':' disabled'}>Fan-Gespräch</button><span class="dim">einmal im Monat, wirkt nach deiner Glaubwürdigkeit (${Math.round(glaub(t))})</span></div>${fanForum(t)}</div>`;}

// ---------- Fan-Stimmen im Netz (L5, K27 §5.4f, 28.11., popolupo, vorläufig) ----------
// Bis zu RFS.stimmen.anzahl Beiträge aus dem Fanforum in der Fan-Karte. Themen sind die Bausteine der Fanstimmung ab dem Betrag ab, der stärkste zuerst,
// davor Protest (unter protestUnter) und Derby (nächstes Ligaspiel). Fehlt ein Thema, füllt die Stimmung auf. Texte in daten/texte.js (FANSTIMMEN).
// Nur Anzeige: nichts im Spielstand, keine Wirkung. Auswahl über hash32 je Seed, Saison, Woche und Verein, kein Zufallsstrom, damit sich kein anderer Wurf verschiebt.
function fanStimmen(t){const St=RFS.stimmen;if(!St||!St.an||!t)return[];const T=FANSTIMMEN,b=fanBausteine(t),v=fanst(t),Z=RFS.vorstand.zone,woche=Math.floor(S.tag/7),
    h=k=>hash32(['fanstimmen',S.seed,S.season,woche,t.id,k].join('|')),th=[],auf=(k,w,ph)=>{if(w>=St.ab)th.push({k,w,ph:ph||{}});};
  if(v<RFS.protestUnter)th.push({k:'protest',w:1e3,ph:{}});
  const g=derbyNaechstes(t,St.derbyTage);if(g!=null)th.push({k:'derby',w:500,ph:{g:S.teams[g].name}});
  // L5b: das letzte Pflichtspiel mit Ergebnis, nach einem verlorenen Derby Häme von Fans des Rivalen (als Gast), dazu der wichtigste Neuzugang mit Namen
  const sp=fanLetztesSpiel(t,St.spielTage);
  if(sp){const ph={g:tn(sp.g),e:sp.e},derby=sp.g<1000&&istDerby(t.id,sp.g),d=sp.tf-sp.tg;
    if(derby&&!sp.remis&&!sp.finale)th.push( /* ein Pokalfinale geht vor (GV) */sp.sieg?{k:'derbySieg',w:600,ph}:{k:'derbyHaeme',w:600,ph:{g:ph.g,e:sp.eG},gast:S.teams[sp.g].sh||S.teams[sp.g].name}); /* Häme mit dem Ergebnis aus Sicht des Rivalen */
    else th.push({k:sp.pokal?(sp.finale?(sp.sieg?'pokalSieg':'pokalFinale'):sp.sieg?'pokalWeiter':'pokalAus'):sp.remis?'spielRemis':sp.sieg?(d>=3?'spielKantersieg':'spielSieg'):(d<=-3?'spielDebakel':'spielNiederlage'),w:400,ph});}
  const neu=S.phase==='play'?squad(t.id).filter(p=>p.seit!=null&&!p.leihe&&p.seitLeihe!==p.seit&&absTag(S.tag)-p.seit<=St.transferTage) /* nach gezogener Kaufoption kein Neuzugang (GV) */.sort((x,y)=>(y.abl||0)-(x.abl||0)||y.str-x.str)[0]:null;
  if(neu)th.push({k:(neu.abl||0)>=St.teuerAnteil*erwarteteEinnahmen(t)?'zugangTeuer':'zugang',w:300,ph:{n:neu.n}});
  auf(b.erfolg>0?'erfolgPlus':'erfolgMinus',Math.abs(b.erfolg));auf(b.preise>0?'preisePlus':'preiseMinus',Math.abs(b.preise));
  if(b.lieb.length)auf('liebling',b.ident,{n:b.lieb[h('lieb')%b.lieb.length].n});
  const gespr=t.id===S.my&&S.fanG!=null&&absTag(S.tag)-S.fanG<RFS.gespraechTage; // Texte zum Fan-Gespräch nur in den Wochen danach (Prüfung GR1)
  if(b.entscheid<0)auf('entscheidMinus',-b.entscheid);auf((gespr?'gespraech':'umfeld')+(b.umfeld>0?'Plus':'Minus'),Math.abs(b.umfeld));
  const vorSaison=S.phase!=='play'||(t.id===S.my&&!!S.plan&&S.tag<ersterPflichttermin()); // vom 1. Juli bis zum ersten Pflichtspiel auch Sommertexte (Prüfung GR4)
  const l=th.sort((x,y)=>y.w-x.w).slice(0,St.anzahl).map(x=>({text:fanText(T[x.k],h(x.k),x.ph),gast:x.gast})),
    fk=vorSaison?'sommer':v>=Z[1]?'gut':v<Z[0]?'mies':'ruhig',f0=h(fk);
  for(let i=0;l.length<St.anzahl&&i<T[fk].length;i++)l.push({text:fanText(T[fk],f0+i,{})});
  const n0=h('name'),N=T.namen;return l.map((x,i)=>({name:N[(n0+i)%N.length]+(x.gast?` (Fan von ${x.gast})`:''),text:x.text}));} // Namen der Reihe nach, verschieden, solange anzahl ≤ Zahl der Namen (GR5)
const fanText=(l,x,ph)=>l[x%l.length].replace(/\{n\}/g,ph.n||'').replace(/\{g:([\wäöüÄÖÜß]+)\}/g,(m,f)=>ph.g?mitVerein(f,ph.g):'').replace(/\{g\}/g,ph.g||'').replace(/\{e\}/g,ph.e||'');
// Letztes Pflichtspiel des Vereins in der Liga oder im Pokal, höchstens tage Tage her (L5b): Gegner g, Tore tf:tg aus Sicht des Vereins, Ergebnis e als Text.
// Nach Elfmeterschießen zählt der Sieger, e nennt beides. Nur gelesen, keine Zufallszahl.
function fanLetztesSpiel(t,tage){if(!t||!S.plan||S.phase!=='play'||!tage)return null;const heute=S.tag,lg=t.lg,Z=S.plan.zeit[lg]||[],F=S.fx[lg]||[];let b=null;
  (S.res[lg]||[]).forEach(([h,a,hg,ag,md])=>{if(h!==t.id&&a!==t.id)return;const i=(F[md]||[]).findIndex(f=>f[0]===h&&f[1]===a),z=i>=0&&Z[md]&&Z[md][i],d=z?z[0]:null;
    if(d!=null&&d<=heute&&heute-d<=tage&&(!b||d>b.d))b={d,h,a,hg,ag};});
  if(S.cup)S.cup.hist.forEach((rd,r)=>{const d=S.plan.pokal[r][0]+(pokalSpaetIst(r,t.id)?1:0),m=rd.find(y=>y[0]===t.id||y[1]===t.id);
    if(m&&d<=heute&&heute-d<=tage&&(!b||d>b.d))b={d,h:m[0],a:m[1],hg:m[2],ag:m[3],pen:m[4],pokal:true,finale:r===5};});
  const T=S.cup&&S.cup.teil; // erster Tag einer geteilten Runde: Ergebnisse stehen bis zum zweiten Tag in S.cup.teil (Prüfung GV2)
  if(T&&S.plan.pokal[T.r]){const d=S.plan.pokal[T.r][0],m=T.z.find(y=>y[0]===t.id||y[1]===t.id);if(m&&d<=heute&&heute-d<=tage&&(!b||d>b.d))b={d,h:m[0],a:m[1],hg:m[2],ag:m[3],pen:m[4],pokal:true,finale:false};}
  if(!b||euTageVon(t.id).some(x=>x>b.d&&(x<heute||(x===heute&&S.gespielt===heute))))return null; /* danach schon ein Europapokalspiel: kein veralteter Beitrag (GV) */const heim=b.h===t.id,tf=heim?b.hg:b.ag,tg=heim?b.ag:b.hg,pen=b.pen?(heim?b.pen:[b.pen[1],b.pen[0]]):null;
  return{g:heim?b.a:b.h,tf,tg,e:`${tf}:${tg}`+(pen?`, ${pen[0]}:${pen[1]} im Elfmeterschießen`:''),eG:`${tg}:${tf}`+(pen?`, ${pen[1]}:${pen[0]} im Elfmeterschießen`:''),sieg:tf>tg||(!!pen&&pen[0]>pen[1]),remis:tf===tg&&!pen,pokal:!!b.pokal,finale:!!b.finale};}
// Dein nächstes Ligaspiel in höchstens tage Tagen (ab heute, nach dem heutigen Spiel ab morgen): Nummer des Gegners, wenn es ein Derby ist, sonst null
function derbyNaechstes(t,tage){if(!t||t.id!==S.my||S.phase!=='play'||!S.plan)return null;const ab=S.gespielt===S.tag?S.tag+1:S.tag;
  for(let d=ab;d<=Math.min(S.plan.ende,ab+tage);d++){const e=meinSpiel(d);if(e&&e.art==='liga'){const f=paarung(e),g=f[0]===S.my?f[1]:f[0];return istDerby(S.my,g)?g:null;}}return null;}
function fanForum(t){const l=fanStimmen(t);return l.length?`<div style="margin-top:12px"><h3>Aus dem Fanforum</h3>${l.map(x=>`<p><b>${esc(x.name)}:</b> <span class="dim">„${esc(x.text)}“</span></p>`).join('')}</div>`:'';}

// ---------- Dauerkarten (K27 §5.2, K27b, 22.11., popolupo) ----------
// Nur dein Verein. S.dk = {s Saison, tid Verein, r Rabatt, n verkauft und p Ticketpreis beim Verkauf (beide fehlen bis zum Verkauf)}. Verkauf beim ersten Ligaheimspiel der Saison
// (ablauf.js heimspielEinnahmen), vorher wählst du den Rabatt (Bereich preise, in der Automatik der Standard). Je Ligaheimspiel zahlen alle Inhaber den Preis vom Verkauf
// (höchstens den heutigen, wenn du ihn senkst) × (1 − Rabatt), auch wenn weniger kommen. Kein Zufall. Prüfung CZ: vorher zahlten sie den Preis des Tages, ein späteres Hochsetzen lohnte sich.
const dkStand=()=>S.dk&&S.dk.s===S.season&&S.dk.tid===S.my?S.dk:null;
const dkAktuell=()=>{const d=dkStand();return d&&d.n!=null?d:null;};
// Nach dem Verkauf gilt der verkaufte Rabatt, auch wenn die Automatik danach wieder eingeschaltet wird (CZ3)
const dkRabatt=()=>{const D=RFS.dauerkarten,d=dkStand();if(d&&d.n!=null)return d.r;return autoB('preise')||!d||d.r==null?D.rabatt:d.r;};
// Preis je Dauerkarte und Ligaheimspiel: Preis beim Verkauf, höchstens der heutige, mit Catering und Anzeigetafel, abzüglich Rabatt
const dkPreis=(t,d)=>Math.min(t.price,d.p!=null?d.p:t.price)*zuschauerFaktor(t)*(1-d.r);
// Anteil der Plätze nach Fanstimmung und Rabatt, höchstens ohne Gästeblock
function dkAnteil(t,r){const D=RFS.dauerkarten;return clamp(D.basis+D.jeStimmung*fanst(t)/100+D.jeRabatt*(r-D.rabatt)+(t&&t.id===S.my?dkKampagne():0)+dkMitglieder(t),0,1-D.gaesteblock);} /* + Vorkaufsrecht der Mitglieder (K25e) */
// Vorkaufsrecht der Mitglieder (K25 §5.5, K25e): mehr Mitglieder je Platz, mehr Dauerkarten, höchstens dauerkarten.mitglieder (ab einem Mitglied je Platz)
function dkMitglieder(t){const D=RFS.dauerkarten,k=t?kapOhneBau(t):0;return k>0?D.mitglieder*Math.min(1,mitgliederVon(t)/k):0;} /* Plätze ohne Bau-Abzug (Prüfung ES5) */
// Dauerkarten-Aktion (K25c): in dieser Saison gestartet, mit der Abnutzung aus K25a
const dkKampagne=()=>{const M=S.mk,e=M&&M.s===S.season&&M.k&&M.k.dauerkarten,C=RMK.kampagnen.dauerkarten;return e&&e.n&&C?C.dauerkarten*(e.w||1):0;};
function dkVerkauf(t){const r=dkRabatt(),n=Math.round(t.cap*dkAnteil(t,r));S.dk={s:S.season,tid:S.my,r,n,p:t.price};
  news(`Dauerkarten: ${n.toLocaleString('de-DE')} verkauft (${Math.round(r*100)} % Rabatt). Das Geld kommt verteilt auf die Heimspiele, egal wie viele dann wirklich da sind.`,'');return S.dk;}
// Fanstimmung, Baustein Preise (fans.js fanBausteine): mehr Rabatt als der Standard freut die Fans, weniger ärgert sie. Nur dein Verein.
function dkFans(t){if(!t||t.id!==S.my)return 0;const D=RFS.dauerkarten;return D.fans*(dkRabatt()-D.rabatt)*10;}
function dkRabattSetzen(r){const D=RFS.dauerkarten;if(!darf('preise')||!D.stufen.includes(r)||dkAktuell())return;S.dk={s:S.season,tid:S.my,r};save();render();}
// Anzeige im Finanzen-Tab unter dem Eintrittspreis
function dauerkartenText(t){const D=RFS.dauerkarten,d=dkAktuell(),pct=x=>Math.round(x*100)+' %';
  if(d)return`<p>Dauerkarten: <b>${d.n.toLocaleString('de-DE')}</b> verkauft (${pct(d.r)} Rabatt${d.p!=null?`, Preis beim Verkauf ${d.p} €`:''}), je Ligaheimspiel ${fmt(Math.round(Math.min(d.n,t.cap)*dkPreis(t,d)))}.</p>`;
  const r=dkRabatt();
  return`<p class="dim">Dauerkarten werden beim ersten Ligaheimspiel verkauft, voraussichtlich etwa ${Math.round(t.cap*dkAnteil(t,r)).toLocaleString('de-DE')} (${pct(r)} Rabatt${(x=>x?`, Vorkaufsrecht der Mitglieder +${nWort(x,'Prozentpunkt','Prozentpunkte')}`:'')(Math.round(dkMitglieder(t)*100))}). Mehr Rabatt: mehr Dauerkarten und zufriedenere Fans, aber weniger je Platz.</p>
    <div class="seg" role="group" aria-label="Rabatt auf Dauerkarten">${D.stufen.map(x=>`<button type="button" aria-pressed="${x===r}" onclick="dkRabattSetzen(${x})"${lzAus('preise')}>${pct(x)} Rabatt</button>`).join('')}</div>`;}
// Zuschauer-Vergehen (K09 §4.4, §5.5, K09h): Vorfälle deines Vereins (Karten mit der Wirkung zuschauer: Pyrotechnik im Derby, Wurfgeschosse, Platzsturm; nicht die
// UEFA-Karte, die UEFA führt ihr eigenes Register) in S.zv = [{tid, a absoluter Tag}], nur die letzten RD.zuschauer.tage und nur die des Vereins, den du gerade trainierst.
// Ab dem zweiten Vorfall ein Zuschlag in Höhe der Strafe × zuschlag (basis: Grundwert der 3. Liga, nach Liga wie das Kartengeld), ab dem ausschlussAb-ten
// ein Teilausschluss beim nächsten Heimspiel in Liga oder Pokal (S.ausschluss, in heimspielEinnahmen). Ohne Zufall, ohne Halt.
function zuschauerVorfall(basis){const Z=RD.zuschauer,heute=absTag(S.tag),l=(S.zv||[]).filter(x=>x&&x.tid===S.my&&heute-x.a<Z.tage);l.push({tid:S.my,a:heute});S.zv=l;const n=l.length;if(n<2)return;
  const b=kartenGeld((basis||0)*Z.zuschlag);if(b>0){money('Strafen',-b);news(`Schon zum ${n}. Mal in zwölf Monaten haben Fans Ärger gemacht. Das Sportgericht erhöht die Strafe um ${fmt(b)}.`,'bad');}
  if(n>=Z.ausschlussAb){S.ausschluss={tid:S.my,anteil:Z.block};news(`Strafe für die Fans: Beim nächsten Heimspiel in Liga oder Pokal bleibt ein Block leer (${Math.round(Z.block*100)} % der Plätze).`,'bad');}}
