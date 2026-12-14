// Vorstand (Konzept K28, U12a): Präsident, Vertrauen mit Bausteinen und Trägheit, Ultimatum statt sofortiger Entlassung, Ruf als Trainer.
// Zahlen in daten/regeln.js unter REGELN.vorstand (Kurzform RV). Die Computer-Vereine nutzen dieselbe Formel vereinfacht (js/computer.js, kiVorstandWoche, K31 §5.10).
// ACHTUNG: U12a entstand ohne Testlauf (K28 §5.6), tests/vorstand.js ist noch nie gelaufen.
// Im Spielstand neu: S.ult = {tid, s, ab (eigene Ligaspiele bei Beginn), n (1 oder 2 = letztes)} während eines Ultimatums, S.ruf (Ruf als Trainer, fehlt = Startwert).
// Seit U12b (K28 §5.7): S.ziele (Nebenziele der Saison), S.ruecktritt (1 nach einem Rücktritt bis zum nächsten Job), Bereich ruecktritt.

// ---------- Präsident (K28 §3) ----------
// Geduld, Ehrgeiz, Sparsamkeit (je 1–20), fest aus der Vereinsnummer. Kein Zufallsstrom, alte Spielstände brauchen nichts. Bisher wirkt nur die Geduld.
function praesident(t){const P=RV.praesident,b=t.id+1+(t.prw||0)*P.versatz,w=k=>P.min+(Math.imul(b,k)>>>0)%(P.max-P.min+1);return{geduld:w(2654435761),ehrgeiz:w(2246822519),sparsam:w(3266489917)};} /* prw: Zahl der Präsidentenwechsel (U12i), ohne Wechsel wie vorher */
// Name des Präsidenten (K28, 28.11., popolupo, vorläufig): fest aus Seed, Verein und Zahl der Wechsel (prw), nach einer Abwahl also ein anderer. Nichts im Spielstand, keine Zufallszahl.
const praesidentName=t=>{const h=mix32(hash32(['praesident',S.seed,t.id,t.prw||0].join('|')),3),V=PRAESIDENT_VORNAMEN;return`${V[h%V.length]} ${NACHNAMEN[Math.floor(h/V.length)%NACHNAMEN.length]}`;};
function praesidentText(t){const g=praesident(t).geduld,F=RV.ruf;return g<=F.ungeduldig?'ungeduldig':g>=F.geduldig?'geduldig':'mittel geduldig';}
// Chance auf Entlassung nach einem gescheiterten ersten Ultimatum (K28 §5.3): basis + jeGeduld × Geduld. E: Werte (RV.ultimatum.entlassung oder RCV.vorstand.entlassung)
function entlassChance(t,E){return clamp(E.basis+E.jeGeduld*praesident(t).geduld,0,1);}

// ---------- Vertrauen (K28 §5.1) ----------
// Ziel des Vertrauens: basis + Sport (Platz gegen Soll-Platz) + Serie (Punkte je Spiel der letzten Ligaspiele) + extra (Finanzen, Umfeld). r: Zeile aus table(), pos: Tabellenplatz.
// V: Werte (RV.vertrauen für dich, RCV.vorstand für Computer-Vereine)
function vertrauenZiel(V,r,pos,soll,extra){const l=r.last.slice(-V.serieSpiele),sport=clamp((soll-pos)*V.jePlatz,V.sport[0],V.sport[1]),
    serie=l.length?clamp((l.reduce((a,b)=>a+b,0)/l.length-V.serieMitte)*V.serieFaktor,V.serie[0],V.serie[1]):0;
  return clamp(V.basis+sport+serie+(extra||0),0,100);}
// Woche (montags im Strom „woche“): Meldung bei Konto im Minus wie bisher (gleich viele Würfe), dann ab dem fünften eigenen Ligaspiel der träge Anteil:
// Vertrauen um traegheit Richtung Ziel. Finanzen: Konto im Minus, Kredit. Umfeld: Glaubwürdigkeit (K15) unter glaubUnter.
function vorstandWoche(){const t=myT(),V=RV.vertrauen;
  if(t.cash<0&&R()<RV.kontoMinusMeldung)news('Der Vorstand ist alarmiert: Das Vereinskonto ist im Minus!','bad');
  if(S.phase!=='play'||S.fired||meineSpieltage()<RV.platzAbSpieltag)return;
  const T=table(t.lg),i=T.findIndex(r=>r.id===S.my);if(i<0)return;
  const finanzen=Math.max(V.finanzMin,(t.cash<0?V.kontoMinus:0)+(S.loan>0?V.kredit:0)+(rahmenAnteil(t)>1?V.gehaltUeber:0)),g=glaub(t),umfeld=g<V.glaubUnter?V.umfeldMin*(V.glaubUnter-g)/V.glaubUnter:0;
  S.trust=clamp(S.trust+(vertrauenZiel(V,T[i],i+1,S.target,finanzen+umfeld+zieleBaustein()+fansVorstand(t))-S.trust)*V.traegheit,0,100);}

// ---------- Ultimatum und Entlassung (K28 §4 Nr. 4, §5.3) ----------
// Nach jedem Spieltag und jeden Montag. Grenze und Schonfrist aus der Schwierigkeit (K02). Unter der Grenze nach der Schonfrist: Ultimatum über RV.ultimatum.spiele Ligaspiele.
// Danach wieder an der Grenze: aufgehoben. Sonst Entlassung nach der Geduld des Präsidenten (eigener Strom), sonst ein letztes Ultimatum. Nach dem letzten: Entlassung.
function vorstandPruefen(){const St=stufe(),U=RV.ultimatum,grenze=entlassGrenze();if(S.fired||S.phase!=='play')return; // grenze: Stufe, mit „Mitwachsend“ leicht verschoben (K43 §5)
  {const H=S.trustHalt;if(H&&H.tid===S.my&&H.s===S.season&&H.bis>=absTag(S.tag))S.trust=Math.max(S.trust,H.min);} // Rückendeckung (Karte, K28 §8, K30e): einen Monat nicht unter dem Wert des Tages
  if(S.ult&&(S.ult.tid!==S.my||S.ult.s!==S.season))S.ult=null; // Verein oder Saison gewechselt
  const sp=meineSpieltage();
  if(!S.ult){if(S.trust<grenze&&sp>St.schonfrist){S.ult={tid:S.my,s:S.season,ab:sp,n:1};
      news(`Ultimatum: Der Vorstand gibt dir noch ${U.spiele} Ligaspiele. Liegt sein Vertrauen danach nicht wieder bei mindestens ${grenze}, droht die Entlassung.`,'bad');}return;}
  if(sp-S.ult.ab<U.spiele)return;
  if(S.trust>=grenze){S.ult=null;news('Der Vorstand ist vorerst zufrieden: Das Ultimatum ist aufgehoben.','good');return;}
  if(S.ult.n<2&&mitStrom(strom('ultimatum',S.season,S.tag),()=>R())>=entlassChance(myT(),U.entlassung)){S.ult={tid:S.my,s:S.season,ab:sp,n:2};
    news(`Letztes Ultimatum: Der Präsident hält noch einmal zu dir. Nach ${U.spiele} weiteren Ligaspielen entscheidet der Vorstand endgültig.`,'bad');return;}
  entlassen(`Der Vorstand hat genug: ${myT().name} trennt sich von dir.`);}
// Entlassung (während der Saison und zum Saisonende): Ruf sinkt, dann Jobangebote nach dem neuen Ruf
function entlassen(text){if(S.fired)return;trainerVertragEnde(true);S.fired=1;S.ult=null;rufAendern(RV.ruf.entlassung);if(text)news(text,'bad');mkJobs();} /* trainerVertragEnde: Gehalt bis heute und Abfindung in die Karriere (U12g) */
// Anzeige im Büro: laufendes Ultimatum (oder leer)
// Restliche Ligaspiele eines laufenden Ultimatums, sonst null (auch für die Büro-Kachel, Prüfung IO2: in der Schonfrist gibt es keins)
function ultimatumRest(){const u=S.ult;if(!u||u.tid!==S.my||u.s!==S.season||S.phase!=='play')return null;return Math.max(0,RV.ultimatum.spiele-(meineSpieltage()-u.ab));}
function ultimatumText(){const u=S.ult,rest=ultimatumRest();if(rest==null)return'';
  return`<p class="neg"><b>${u.n>1?'Letztes Ultimatum':'Ultimatum'}:</b> noch ${rest} Ligaspiel${rest===1?'':'e'}, dann muss das Vertrauen wieder bei mindestens ${entlassGrenze()} liegen.</p>`;}

// ---------- Nebenziele (K28 §3.1, §5.7, U12b) ----------
// S.ziele = {s Saison, tid Verein, l: [{k pokal|jugend|finanzen, min}]}. Gesetzt mit dem Saisonziel (setTarget), eigener Strom je Saison und Verein: mehrfaches Setzen gibt dasselbe.
// Möglich: Pokal (nur wenn du noch drin bist und die Zielrunde nicht schon erreicht hast), Jugend (nur mit Spielern bis jugendBis), Finanzen (immer).
// Anzahl nach dem Ehrgeiz des Präsidenten, das Nebenziel zum Profil deines Vereins zuerst, den Rest lost der Vorstand.
// Seit U12o (K28 §3.1, 25.11., popolupo, vorläufig): Kader (Gehälter am Saisonende im Gehaltsrahmen, K23) und Zuschauer (Heimschnitt mindestens zuschauerHalten
// des Schnitts der Vorsaison, nur nach einer ganzen Saison bei diesem Verein in derselben Liga, S.hist).
const zuschauerVorsaison=t=>{const h=(S.hist||[]).find(x=>x.s===S.season-1&&x.tid===S.my&&x.lg===t.lg);return h&&h.zus>0&&(h.zusN||0)>=zuschauerHeimSoll(t)?h.zus:0;}; /* Prüfung FR1, FS3: nur nach genug Heimspielen (zusN), nicht nach einer Teilsaison */
// Heimspiele, die eine Vorsaison mindestens haben muss: Anteil zuschauerHeimAnteil der Liga-Heimspiele einer ganzen Saison (Prüfung FS3; zusN zählt auch Pokal und Europapokal)
const zuschauerHeimSoll=t=>Math.ceil(Math.floor(((S.fx&&S.fx[t.lg])||[]).length/2)*RV.nebenziele.zuschauerHeimAnteil);
// Seit U12p getrennt: welche Nebenziele möglich sind (in fester Reihenfolge, die Auslosung bleibt gleich) und wie eines aussieht.
function nebenzieleMoeglich(){const N=RV.nebenziele,t=myT(),moegl=[],runde=N.pokalRunde[t.lg]||1,zv=zuschauerVorsaison(t);
  if(S.cup&&S.cup.alive.includes(S.my)&&S.cup.hist.length<runde)moegl.push('pokal');
  if(squad(S.my).some(p=>p.age<=N.jugendBis))moegl.push('jugend');
  moegl.push('finanzen');const eu=euZielMoeglich();if(eu)moegl.push('europa'); // Europapokal (K37, U19c)
  moegl.push('kader');if(zv)moegl.push('zuschauer'); // U12o
  return{moegl,runde,zv,eu};}
const nebenzielObjekt=(k,m)=>{const N=RV.nebenziele;return k==='europa'?{k,min:m.eu.min,wb:m.eu.wb}:{k,min:k==='pokal'?m.runde:k==='jugend'?N.jugendEinsaetze:k==='zuschauer'?Math.round(m.zv*N.zuschauerHalten/100)*100:0};};
function nebenzieleSetzen(){const N=RV.nebenziele,t=myT(),m=nebenzieleMoeglich(),moegl=m.moegl;
  const n=praesident(t).ehrgeiz>=N.ehrgeizigAb?N.anzahl[1]:N.anzahl[0],zuerst=vereinsProfile(t).map(k=>N.profil[k]).filter(k=>k&&moegl.includes(k));
  const l=mitStrom(strom('nebenziele',S.season,S.my),()=>[...new Set([...zuerst,...shuffle(moegl.filter(k=>!zuerst.includes(k)))])].slice(0,n));
  S.ziele={s:S.season,tid:S.my,l:l.map(k=>nebenzielObjekt(k,m))};}
// Deine Zeile in der Ligatabelle und die Zahl der Ligaspiele einer Saison (für die Zusatzziele Punkte und Tore)
const ligaZeile=()=>table(myT().lg).find(r=>r.id===S.my)||{p:0,tf:0,sp:0};
const ligaSpiele=()=>((S.fx&&S.fx[myT().lg])||[]).length;
const zuschauerSchnitt=()=>S.att&&S.att[1]?S.att[0]/S.att[1]:0;
// Nebenziele der laufenden Saison bei deinem Verein (nach einem Jobwechsel ohne neues setTarget: keine)
const meineZiele=()=>S.ziele&&S.ziele.s===S.season&&S.ziele.tid===S.my?S.ziele.l:[];
const jugendEinsaetze=()=>squad(S.my).filter(p=>p.age<=RV.nebenziele.jugendBis).reduce((a,p)=>a+(p.apps||0),0);
// Stand: 'erfuellt', 'verfehlt', 'gefaehrdet' oder 'offen'. ende: Saisonende, dann gibt es nur erfüllt oder verfehlt.
// Pokal: Runde r erreicht, wenn du in Runde r gespielt hast oder nach r gespielten Runden noch dabei bist.
function nebenzielStand(z,ende){
  if(z.k==='pokal'){const c=S.cup||{alive:[],hist:[]},dabei=r=>(c.hist[r]||[]).some(m=>m[0]===S.my||m[1]===S.my)||(c.alive.includes(S.my)&&c.hist.length>=r);
    return dabei(z.min)?'erfuellt':(ende||!c.alive.includes(S.my))?'verfehlt':'offen';}
  if(z.k==='jugend')return jugendEinsaetze()>=z.min?'erfuellt':ende?'verfehlt':'offen';
  if(z.k==='punkte'||z.k==='tore'){const r=ligaZeile(),n=ligaSpiele(),hat=z.k==='punkte'?r.p:r.tf,rest=Math.max(0,n-r.sp); /* Zusatzziel aus dem Zielgespräch (Test 6, N165) */
    if(hat>=z.min)return'erfuellt';if(ende||(z.k==='punkte'&&hat+3*rest<z.min))return'verfehlt';return r.sp>=RV.zielgespraech.zusatz.gefaehrdetAb&&hat/r.sp*n<z.min?'gefaehrdet':'offen';}
  if(z.k==='europa')return euZielStand(z,ende);
  if(z.k==='finanzen'){const s=Object.entries(S.fin||{}).filter(([k])=>k!=='Schuldenschnitt'&&!FIN_EINLAGE.includes(k)).reduce((a,[,v])=>a+v,0); /* Geld vom Investor (L4) ist kein Ergebnis der Saison */return ende?(s>=0?'erfuellt':'verfehlt'):(s<0?'gefaehrdet':'offen');}
  if(z.k==='kader'){const im=gehaltsSumme(myT())<=gehaltsRahmen(myT());return ende?(im?'erfuellt':'verfehlt'):(im?'offen':'gefaehrdet');} /* U12o */
  if(z.k==='zuschauer'){const ok=zuschauerSchnitt()>=z.min;return ende?(ok?'erfuellt':'verfehlt'):(!ok&&S.att&&S.att[1]>=RV.nebenziele.zuschauerAb?'gefaehrdet':'offen');} /* U12o */
  return'offen';}
// Baustein „Ziele“ im Vertrauen (montags)
function zieleBaustein(){const N=RV.nebenziele;let s=0;meineZiele().forEach(z=>{const st=nebenzielStand(z,false);s+=st==='erfuellt'?N.erfuellt:st==='verfehlt'?N.verfehlt:st==='gefaehrdet'?N.gefaehrdet:0;});
  return clamp(s,N.baustein[0],N.baustein[1]);}
// Saisonende (seasonEndLauf, vor der Prüfung auf Entlassung): Vertrauen je Nebenziel, Meldung
function nebenzieleSaison(){const N=RV.nebenziele,l=meineZiele();if(!l.length)return;let alle=true;
  const txt=l.map(z=>{const ok=nebenzielStand(z,true)==='erfuellt';if(!ok)alle=false;S.trust=clamp(S.trust+(ok?N.saisonErfuellt:N.saisonVerfehlt),0,100);return`${nebenzielName(z)}: ${ok?'erfüllt':'verfehlt'}`;});
  news(`Nebenziele des Vorstands: ${txt.join(' · ')}.`,alle?'good':'bad');}
function nebenzielName(z){return z.k==='europa'?`Europapokal: mindestens ${EU_RUNDE[z.min]} in der ${euName(z.wb)}`:z.k==='pokal'?`Pokal: mindestens ${POKAL_RUNDEN[z.min]}`:z.k==='jugend'?`Jugend: Spieler bis ${RV.nebenziele.jugendBis} zusammen ${z.min} Einsätze`:
  z.k==='kader'?'Gehälter: am Saisonende im Gehaltsrahmen':z.k==='punkte'?`Punkte: mindestens ${z.min} in der Liga`:z.k==='tore'?`Tore: mindestens ${z.min} in der Liga`:z.k==='zuschauer'?`Zuschauer: Heimschnitt mindestens ${z.min.toLocaleString('de-DE')}`:'Finanzen: kein Verlust in dieser Saison';}
// Nebenziel als Satz des Präsidenten und kurz erklärt (Test 6, 11.12.2026): „das Nebenziel verstehe ich nicht“, das Gespräch soll wie zwischen Menschen klingen
function nebenzielSatz(z){return z.k==='europa'?`dass wir in der ${euName(z.wb)} mindestens ${z.min==='lp'?'die':'ins'} ${EU_RUNDE[z.min]} kommen`:z.k==='pokal'?`dass wir im Pokal mindestens ${/Runde/.test(POKAL_RUNDEN[z.min])?'die':'das'} ${POKAL_RUNDEN[z.min]} erreichen`:
  z.k==='punkte'?`dass wir in der Liga mindestens ${z.min} Punkte holen`:z.k==='tore'?`dass wir in der Liga mindestens ${z.min} Tore schießen`:
  z.k==='jugend'?`dass unsere jungen Spieler bis ${RV.nebenziele.jugendBis} Jahre zusammen ${z.min} Einsätze bekommen`:z.k==='kader'?'dass die Gehälter am Saisonende im Rahmen bleiben':
  z.k==='zuschauer'?`dass im Schnitt mindestens ${z.min.toLocaleString('de-DE')} Zuschauer zu unseren Heimspielen kommen`:'dass wir in dieser Saison kein Geld verlieren';}
function nebenzielErkl(z){const t=myT();return z.k==='kader'?`Alle Gehälter zusammen dürfen am Saisonende nicht höher sein als der Betrag, den der Vorstand dafür vorsieht. Zurzeit nutzt du ${Math.round(rahmenAnteil(t)*100)} % davon.`:
  z.k==='finanzen'?'Am Saisonende soll mindestens so viel Geld hereingekommen sein, wie ausgegeben wurde.':z.k==='pokal'?`Im DFB-Pokal mindestens bis ${/Runde/.test(POKAL_RUNDEN[z.min])?'in die':'ins'} ${POKAL_RUNDEN[z.min]} kommen.`:z.k==='punkte'?`Am Saisonende mindestens ${z.min} Punkte in der Liga. Bisher: ${ligaZeile().p}.`:z.k==='tore'?`Am Saisonende mindestens ${z.min} Tore in der Liga. Bisher: ${ligaZeile().tf}.`:
  z.k==='europa'?`In der ${euName(z.wb)} mindestens bis ${z.min==='lp'?'in die':'ins'} ${EU_RUNDE[z.min]} kommen.`:z.k==='jugend'?`Spieler bis ${RV.nebenziele.jugendBis} Jahre sollen zusammen ${z.min} Einsätze bekommen. Bisher: ${jugendEinsaetze()}.`:
  z.k==='zuschauer'?`Im Schnitt sollen mindestens ${z.min.toLocaleString('de-DE')} Zuschauer zu deinen Heimspielen kommen.`:'';}
// Anzeige im Büro
function nebenzieleText(){const l=meineZiele();if(!l.length)return'';const W={erfuellt:'erfüllt',verfehlt:'verfehlt',gefaehrdet:'gefährdet',offen:'offen'};
  return`<p class="dim" data-bleibt>Nebenziele: ${l.map(z=>`${esc(nebenzielName(z))}${z.k==='jugend'?` (bisher ${jugendEinsaetze()})`:z.k==='zuschauer'&&S.att&&S.att[1]?` (bisher ${Math.round(zuschauerSchnitt()).toLocaleString('de-DE')})`:z.k==='kader'?` (zurzeit ${Math.round(rahmenAnteil(myT())*100)} %)`:z.k==='punkte'?` (bisher ${ligaZeile().p})`:z.k==='tore'?` (bisher ${ligaZeile().tf})`:''}: ${W[nebenzielStand(z,false)]}`).join(' · ')}</p>`;}

// ---------- Zielgespräch (K28 §5.2, U12e, Bereich zielgespraech) ----------
// S.zg = {s Saison, tid Verein, vorschlag (Platz des Vorstands), sp (eigene Ligaspiele beim Setzen), stufe (Plätze: negativ hochgepokert, positiv tiefgestapelt), fertig, ab (1 = abgelehnt)}.
// Gesetzt mit dem Saisonziel (setTarget). Offen bis zu deinem nächsten Ligaspiel. Ohne Entscheidung gilt der Vorschlag (keine Automatik nötig, kein Zufall).
function zielgespraechStart(){S.zg={s:S.season,tid:S.my,vorschlag:S.target,sp:meineSpieltage(),stufe:0};}
const meinZg=()=>S.zg&&S.zg.s===S.season&&S.zg.tid===S.my?S.zg:null;
const zgOffen=()=>{const z=meinZg();return!!z&&!z.fertig&&!S.fired&&S.phase==='play'&&meineSpieltage()===z.sp;};
// Faktor auf das Transferbudget deines Vereins (finanzen.js transferBudget)
const zgBudgetFaktor=()=>{const z=meinZg(),Z=RV.zielgespraech,b=bgFaktor(),st=z?(z.stufe||0)-(z.zs||0):0;if(!st)return b;return b*(st<0?1-Z.budgetHoch*st:Math.max(0,1-Z.budgetTief*st));}; /* zs: Zusatzziele beim höchsten Ligaziel zählen wie ein Platz mehr (Test 6, N165) */ /* mal Budgetgespräch (U12l) */
// Chance, dass der Vorstand beim Tiefstapeln um n Plätze zusagt
function zgTiefChance(n){const Z=RV.zielgespraech.tief,e=praesident(myT()).ehrgeiz;
  return clamp(Z.basis-Z.weiterer*(n-1)+Z.jeVertrauen*(S.trust-50)+Z.jeRuf*(ruf()-RV.ruf.start)+(e>=RV.nebenziele.ehrgeizigAb?-Z.ehrgeiz:e<=Z.ruhigBis?Z.ehrgeiz:0),Z.grenzen[0],Z.grenzen[1]);}
// Grenzen wie bei setTarget: in der 2. und 3. Liga höchstens Platz ziel.unterhalbMindestens (Aufstieg), nie schlechter als das schlechteste Ziel der Liga (Prüfung CX3)
const zgZielGrenze=(lg,z)=>clamp(z,lg>=2?RV.ziel.unterhalbMindestens:1,RV.ziel.schlechtester[lg]||z);
// d = 0: Vorschlag annehmen, d < 0: hochpokern um −d Plätze, d > 0: tiefstapeln um d Plätze. Gezählt werden die Plätze nach der Grenze (CX4).
function zielVerhandeln(d){if(!darf('zielgespraech')||!zgOffen())return;const z=S.zg,Z=RV.zielgespraech,t=myT();if(Math.abs(d)>Z.maxPlaetze)return;
  if(!d){z.fertig=1;news(`Zielgespräch: Du nimmst das Ziel des Vorstands an (${zielPlatz(S.target)}).`,'');save();render();return;}
  const neu=zgZielGrenze(t.lg,S.target+d),n=Math.abs(neu-S.target);if(!n){toast('Weiter geht es in diese Richtung nicht.');return;}
  if(d<0){z.stufe=neu-z.vorschlag;S.target=neu;z.fertig=1;news(`Zielgespräch: Du versprichst mehr (${zielPlatz(neu)}). Der Vorstand gibt ${Math.round((zgBudgetFaktor()/bgFaktor()-1)*100)} % mehr Transferbudget frei und erwartet, dass du lieferst.`,'good');}
  else if(mitStrom(strom('zielgespraech',S.season,S.my),()=>R())<zgTiefChance(n)){z.stufe=neu-z.vorschlag;S.target=neu;z.fertig=1;
    news(`Zielgespräch: Der Vorstand lässt sich herunterhandeln (${zielPlatz(neu)}). Dafür gibt er ${Math.round((1-zgBudgetFaktor()/bgFaktor())*100)} % weniger Transferbudget frei.`,'');}
  else{z.fertig=1;z.ab=1;S.trust=clamp(S.trust+Z.abgelehnt,0,100);news(`Zielgespräch: Der Vorstand lässt nicht mit sich handeln. Das Ziel bleibt (${zielPlatz(S.target)}), die Stimmung ist etwas abgekühlt.`,'bad');}
  save();render();}
// Kauf über dem Transferbudget (aktionen.js, vor der Zahlung): der Vorstand ist verstimmt, Vertrauen je angefangene 10 % der Ablöse über dem Budget
function zgUeberBudget(fee){const Z=RV.zielgespraech,b=transferBudget(myT());if(!(fee>b))return;const k=Math.ceil((fee-b)/fee*10);
  S.trust=clamp(S.trust+Math.max(Z.ueberMax,Z.ueberBudget*k),0,100);news(`Der Vorstand hatte für Ablösen nur ${fmt(b)} freigegeben. Dass du ${fmt(fee)} zahlst, gefällt ihm nicht.`,'bad');}
// Ruf zum Saisonende (rufSaison): Nach jeder Verhandlung zählt „übertroffen“ vom Vorschlag aus, „deutlich verfehlt“ vom verhandelten Ziel. Ein hochgepokertes und erreichtes
// Ziel bringt dazu einen Zuschlag (Prüfung CX2: vorher zählte „übertroffen“ vom höheren Ziel, Hochpokern brachte so weniger Ruf als Annehmen)
const zgRufSoll=soll=>{const z=meinZg();return z&&z.stufe?z.vorschlag:soll;};
const zgRufZuschlag=pos=>{const z=meinZg();return z&&z.stufe<0&&pos<=S.target?RV.zielgespraech.rufHoch*-z.stufe:0;};
// Nebenziel tauschen (K28 §5.2 „Nebenziele verhandeln“, U12p, 25.11., popolupo, vorläufig): solange das Zielgespräch offen ist, einmal je Saison (S.zg.nt).
// Du stellst ein Nebenziel zur Wahl, der Vorstand sagt mit tausch.basis + Vertrauen und Ruf zu und wählt ein anderes mögliches; abgelehnt: Vertrauen tausch.abgelehnt.
// Eigene Ströme, nur auf deinen Klick.
function nebenzielTauschChance(){const Z=RV.zielgespraech.tausch;return clamp(Z.basis+Z.jeVertrauen*(S.trust-50)+Z.jeRuf*(ruf()-RV.ruf.start),Z.grenzen[0],Z.grenzen[1]);}
function nebenzielTauschen(i){if(!darf('zielgespraech')||!zgOffen())return;const z=S.zg,l=meineZiele(),alt=l[i];if(!alt||z.nt)return;
  const m=nebenzieleMoeglich(),frei=m.moegl.filter(k=>!l.some(x=>x.k===k));if(!frei.length){toast('Der Vorstand hat kein anderes Nebenziel.');return;}
  z.nt=1;if(mitStrom(strom('nebenzielTausch',S.season,S.my),()=>R())<nebenzielTauschChance()){const k=mitStrom(strom('nebenzielNeu',S.season,S.my),()=>pick(frei));l[i]=nebenzielObjekt(k,m);
    news(`Zielgespräch: Der Vorstand tauscht das Nebenziel. Statt „${nebenzielName(alt)}“ gilt jetzt „${nebenzielName(l[i])}“.`,'');z.du=`Können wir über ein anderes Nebenziel reden? ${nebenzielName(alt)} passt mir nicht.`;z.satz=`In Ordnung, das verstehe ich. Dann muss es nicht sein, ${nebenzielSatz(alt)}. Dafür wünsche ich mir, ${nebenzielSatz(l[i])}.`;z.ntNeu=k;}
  else{S.trust=clamp(S.trust+RV.zielgespraech.tausch.abgelehnt,0,100);news(`Zielgespräch: Der Vorstand hält am Nebenziel „${nebenzielName(alt)}“ fest.`,'bad');z.du=`Können wir über ein anderes Nebenziel reden? ${nebenzielName(alt)} passt mir nicht.`;z.satz=`Nein, darauf bestehe ich. Mir ist wichtig, ${nebenzielSatz(alt)}.`;if(z.laune!=null)z.laune=clamp(z.laune-0.3,-1,1);}
  save();render();}
// Zielgespräch als Gespräch am Tisch (K35d N58, Leitlinien 10 und 12, 3.12.2026, popolupo, vorläufig): Der Präsident macht ein Angebot in einem Satz, du antwortest mit
// „Einverstanden“, „Ich will mehr erreichen“ oder „Das ist zu viel“, höchstens drei Runden. Seine Geduld zeigt eine Leiste, sein Gesicht die Laune, Folgen nur als Symbole.
// Am Ende ein Ergebnis mit Handschlag, Ziel, Budget vorher und nachher und dem Vertrauen. Mechanik wie zielVerhandeln: Hochpokern sagt er zu, Tiefstapeln mit zgTiefChance,
// höchstens RV.zielgespraech.maxPlaetze je Richtung, „genug verhandelt“ kostet Vertrauen wie eine Ablehnung. S.zg bekommt runde, geduld, laune, satz, t0, b0 und ziel.
// Das Angebot am Tisch steht in z.ziel und gilt erst mit dem Handschlag (zgAbschluss); läuft das Gespräch ab, gilt der Vorschlag (Prüfung HU2). Endet die Geduld mit
// einer Zusage, ist das eine Einigung ohne Strafe (HU3). t0 ist das Vertrauen bei der ersten Antwort, b0 das Budget vor dem Handschlag (HU4).
const ZG_GEDULD=3;
function zgVorbereiten(){const z=meinZg();if(!z)return null;if(z.geduld==null){z.geduld=ZG_GEDULD;z.runde=0;z.laune=vorstandLaune();}if(z.ziel==null)z.ziel=S.target;return z;}
// Transferbudget, wenn am Tisch das Ziel ziel gilt (Test 6: der Präsident nennt das Geld in Euro, statt nur „mehr“ zu sagen)
function zgBudgetBei(ziel,zs){const z=meinZg(),st=z.stufe,s0=z.zs;z.stufe=ziel-z.vorschlag;z.zs=zs||0;const b=transferBudget(myT());z.stufe=st;z.zs=s0;return b;}
const zgGeldSatz=(z,ziel,zs)=>{const b0=zgBudgetBei(z.vorschlag,0),b=zgBudgetBei(ziel,zs);return b===b0?`Für Transfers bleibt es bei ${fmt(b0)}.`:`Für Transfers gibt es dann ${b>b0?'mehr':'weniger'}: ${fmt(b)} statt ${fmt(b0)}.`;};
const zgGeht=(z,lg,d)=>{const neu=zgZielGrenze(lg,z.ziel+d);return neu!==z.ziel&&Math.abs(neu-z.vorschlag)<=RV.zielgespraech.maxPlaetze;};
// Zusatzziele (Test 6, N165, 11.12.2026, Claude, vorläufig): Ist das Ligaziel schon das höchste (Meister, in Liga 2 und 3 Aufstieg), hebt „Ich will mehr erreichen“
// ein Zusatzziel: erst Pokal eine Runde weiter (wenn du noch drin bist), dann Punkte, dann Tore, so viele wie im Schnitt der Erste der Liga. Jede Stufe zählt beim Budget
// wie ein Platz mehr, höchstens maxPlaetze Stufen zusammen mit den Plätzen. Am Tisch steht die Stufe in z.zsT, erst der Handschlag macht daraus z.zs und Nebenziele.
function zgZusatzKandidaten(){const t=myT(),Z=RV.zielgespraech.zusatz,N=RV.nebenziele,n=ligaSpiele(),l=[],alt=meineZiele().find(x=>x.k==='pokal');
  if(S.cup&&S.cup.alive.includes(S.my)){const m=(alt?alt.min:N.pokalRunde[t.lg]||1)+1;if(m<POKAL_RUNDEN.length&&m>S.cup.hist.length)l.push({k:'pokal',min:m});}
  if(n){l.push({k:'punkte',min:Math.round(n*Z.punkte[t.lg])});l.push({k:'tore',min:Math.round(n*Z.tore[t.lg])});}
  return l.map(x=>({...x,zusatz:1}));}
function zgZusatzNaechster(z,lg){if(zgZielGrenze(lg,z.ziel-1)!==z.ziel||(z.vorschlag-z.ziel)+(z.zsT||0)>=RV.zielgespraech.maxPlaetze)return null;return zgZusatzKandidaten()[z.zsT||0]||null;}
const zgZusatzListe=z=>zgZusatzKandidaten().slice(0,z.zsT||0);
const zgMehrGeht=(z,lg)=>zgGeht(z,lg,-1)||!!zgZusatzNaechster(z,lg);
function zgAntwort(art){if(!darf('zielgespraech')||!zgOffen())return;const z=zgVorbereiten(),t=myT();if(z.t0==null)z.t0=S.trust;
  if(art==='ja'){zgAbschluss('ja');return;}
  z.runde++;let nein=false;
  if(art==='mehr'){z.du='Ich will mehr erreichen.';const zn=!zgGeht(z,t.lg,-1)&&zgZusatzNaechster(z,t.lg);
    if(zn){z.zsT=(z.zsT||0)+1;z.laune=clamp(z.laune+0.3,-1,1);z.satz=`${z.zsT>1?'Noch mehr? Gern!':'Mehr als das geht in der Liga nicht. Aber gut:'} Dann wünsche ich mir außerdem, ${nebenzielSatz(zn)}. ${zgGeldSatz(z,z.ziel,z.zsT)} Das Geld nehme ich aus den Rücklagen des Vereins.`;}
    else if(!zgGeht(z,t.lg,-1))z.satz='Mehr kann ich nicht verlangen.';
    else{z.ziel=zgZielGrenze(t.lg,z.ziel-1);z.laune=clamp(z.laune+0.3,-1,1);const d=z.ziel-z.vorschlag; /* zurück zum Vorschlag: kein „mehr Geld“ (Test 6) */
      z.satz=d<0?`Das gefällt mir! Dann gilt ${targetText(t.lg,z.ziel)}. ${zgGeldSatz(z,z.ziel)} Das Geld nehme ich aus den Rücklagen des Vereins.`:d===0?`Schön, dann sind wir wieder bei meinem Vorschlag: ${targetText(t.lg,z.ziel)}. ${zgGeldSatz(z,z.ziel)}`:`Schon besser. Dann gilt ${targetText(t.lg,z.ziel)}. ${zgGeldSatz(z,z.ziel)}`;}}
  else if(art==='weniger'&&z.zsT){z.du='Das ist mir zu viel.';const weg=zgZusatzListe(z)[z.zsT-1];z.zsT--;z.geduld--;z.laune=clamp(z.laune-0.2,-1,1);
    z.satz=`Gut, dann muss es nicht sein, ${nebenzielSatz(weg)}. ${zgGeldSatz(z,z.ziel,z.zsT)}`;}
  else if(art==='weniger'){z.du='Das ist mir zu viel.';if(!zgGeht(z,t.lg,1)){z.geduld--;nein=true;z.satz='Weiter runter gehe ich nicht.';}
    else{const neu=zgZielGrenze(t.lg,z.ziel+1),n=neu-z.vorschlag;
      if(n<=0||mitStrom(strom('zielgespraech',S.season,S.my,z.runde),()=>R())<zgTiefChance(n)){z.ziel=neu;z.geduld--;z.laune=clamp(z.laune-0.2,-1,1);z.satz=n===0?`Gut, dann bleibt es bei meinem Vorschlag: ${targetText(t.lg,neu)}. ${zgGeldSatz(z,neu)}`:n<0?`Na gut, dann gilt ${targetText(t.lg,neu)}. Etwas mehr Geld als vorgeschlagen gibt es trotzdem. ${zgGeldSatz(z,neu)}`:`Na gut, dann gilt ${targetText(t.lg,neu)}. ${zgGeldSatz(z,neu)}`;} /* der Satz bezieht sich auf den Vorschlag (Lauf 37, T37.4) */
      else{z.geduld-=2;nein=true;z.laune=clamp(z.laune-0.45,-1,1);z.satz='Nein, darüber verhandle ich nicht.';}}}
  if(z.geduld<=0){zgAbschluss(nein?'genug':'ja');return;}
  if(z.runde>=3)z.satz=`${z.satz||''} Das ist mein letztes Wort.`.trim();
  save();render();}
function zgAbschluss(art){const z=meinZg(),Z=RV.zielgespraech,t=myT();if(!z)return;z.fertig=1;const erst=!!S.zgGruss;delete S.zgGruss;if(z.t0==null)z.t0=S.trust;z.b0=transferBudget(t);
  if(z.ziel!=null){S.target=z.ziel;z.stufe=z.ziel-z.vorschlag;}
  if(z.zsT&&art!=='genug'&&S.ziele&&meineZiele()===S.ziele.l){zgZusatzListe(z).forEach(x=>{const i=S.ziele.l.findIndex(y=>y.k===x.k);if(i>=0)S.ziele.l[i]=x;else S.ziele.l.push(x);});z.zs=z.zsT;} /* Zusatzziele gelten erst mit dem Handschlag */
  if(art==='genug'){z.ab=1;S.trust=clamp(S.trust+Z.abgelehnt,0,100);news(`Zielgespräch: Der Präsident hat genug verhandelt. Es gilt ${targetText(t.lg,S.target)}.`,'bad');}
  else news(`Zielgespräch: Ihr habt euch geeinigt. Es gilt ${targetText(t.lg,S.target)}.`,z.stufe<0?'good':'');
  S.zgErg={s:S.season,art,b0:z.b0,tv:S.trust-(z.t0!=null?z.t0:S.trust),laune:z.laune,erst:erst?1:0};save();render();}
function zielgespraechKarte(){if(S.zgErg&&S.zgErg.s===S.season)return zgErgebnisKarte();if(!zgOffen())return'';const z=zgVorbereiten(),t=myT(),fr=frei('zielgespraech'),letzt=z.runde>=3;
  const sagt=z.satz||`Für diese Saison wünsche ich mir: ${targetText(t.lg,z.ziel)}. Trauen Sie sich das zu?`;
  // Ein Dialog wie das Präsidentengespräch (K35h W5i2): Gesicht, sein Satz, die Antworten untereinander, die Nebenziele darunter erklärt
  const antw=fr?`<div class="zg-antw" role="group" aria-label="Deine Antwort"><button type="button" class="go" onclick="zgAntwort('ja')" title="Das Ziel gilt, wie es jetzt steht.">🤝 Einverstanden</button>${!letzt&&zgMehrGeht(z,t.lg)?`<button type="button" onclick="zgAntwort('mehr')" title="Ein höheres Ziel. Dafür mehr Geld für Transfers und mehr Ansehen, wenn du es schaffst.">⭐ Ich will mehr erreichen <span class="zg-sym" aria-hidden="true">💰▲ 🔥▲</span></button>`:''}${!letzt&&(z.zsT||zgGeht(z,t.lg,1))?`<button type="button" onclick="zgAntwort('weniger')" title="Ein niedrigeres Ziel. Dafür weniger Geld für Transfers.">😰 Das ist zu viel <span class="zg-sym" aria-hidden="true">💰▼ 🔥▼</span></button>`:''}</div>`:`<p>${lzSchloss('zielgespraech')} Ohne Entscheidung gilt der Vorschlag.</p>`;
  return`<div class="card zg"><h3 class="zg-titel">Zielgespräch</h3><div class="zg-tisch">${aufgehenBild('vorstand',z.laune)}<div>${z.du?`<p class="zg-du"><small>Du</small> „${esc(z.du)}“</p>`:''}<small>Präsident ${esc(praesidentName(t))}</small>${S.zgGruss&&!z.runde&&!z.du?`<p class="zg-sagt zg-gruss">„${esc(S.zgGruss)}“</p>`:''}<p class="zg-sagt">„${esc(sagt)}“</p>
    <div class="zg-geduld" role="img" aria-label="Geduld des Präsidenten: ${z.geduld} von ${ZG_GEDULD}"><span>Geduld</span>${[...Array(ZG_GEDULD)].map((_,i)=>`<i class="${i<z.geduld?'an':''}"></i>`).join('')}</div></div></div>
    ${antw}${nebenzielTauschText()}</div>`;}
// Ergebnis im selben Fenster (K35h W5i2, N118): sein Gesicht zeigt, wie es ausging, dazu sein letzter Satz, das Ziel und das Budget vorher und nachher
function zgErgebnisKarte(){const E=S.zgErg,t=myT(),genug=E.art==='genug',b1=transferBudget(t),z=meinZg(),zn=z&&z.ntNeu?meineZiele().find(x=>x.k===z.ntNeu):null; /* getauschtes Nebenziel bleibt sichtbar (Test 6) */
  const satz=genug?`Genug verhandelt. Es gilt ${targetText(t.lg,S.target)}.`:`Abgemacht: ${targetText(t.lg,S.target)}. Auf gute Zusammenarbeit!`;
  return`<div class="card zg zg-ende"><div class="zg-tisch">${aufgehenBild('vorstand',genug?-0.7:Math.max(0.5,E.laune||0))}<div><small>Präsident ${esc(praesidentName(t))}</small><p class="zg-sagt">${genug?'😤':'🤝'} „${esc(satz)}“</p>
    ${zn?`<p class="zg-folge">Neues Nebenziel: ${esc(nebenzielName(zn))}</p>`:''}${z&&z.zs?meineZiele().filter(x=>x.zusatz).map(x=>`<p class="zg-folge">Zusatzziel: ${esc(nebenzielName(x))}</p>`).join(''):''}${b1!==E.b0||E.tv?`<p class="zg-folge">${b1!==E.b0?`Transferbudget ${fmt(E.b0)} → <b>${fmt(b1)}</b>`:''}${b1!==E.b0&&E.tv?' · ':''}${E.tv>0?'Vertrauen ▲':E.tv<0?'Vertrauen ▼':''}</p>`:''}</div></div>
    <div class="zg-antw"><button type="button" class="go" id="ev-ok" onclick="zgErgebnisWeg()">Weiter ▶</button></div></div>`;}
function zgErgebnisWeg(){const erst=S.zgErg&&S.zgErg.erst;delete S.zgErg;save();closeOv();render();if(erst&&typeof tourStarten==='function'&&!S.tour)tourStarten();} /* nach dem ersten Gespräch beginnt die Tour von selbst (W5i5, N120) */
// Nebenziel tauschen (U12p): je Nebenziel ein Knopf, solange noch nicht getauscht und ein anderes möglich ist; ohne Prozente (Leitlinie 12)
function nebenzielTauschText(){const z=meinZg(),l=meineZiele();if(!z||!l.length)return'';const m=nebenzieleMoeglich(),geht=!z.nt&&m.moegl.some(k=>!l.some(x=>x.k===k));
  // Nebenziel erklärt (K35h W5i2, N116): was der Vorstand außer dem Platz erwartet; einmal darf man um ein anderes bitten. Ob er zustimmt, weiß man vorher nicht, deshalb kein Hinweis darauf (N117)
  return`<div class="zg-neben"><b>Außerdem erwartet der Vorstand:</b><ul>${l.map((x,i)=>`<li><span>${esc(nebenzielName(x))}${z.ntNeu===x.k?' <em class="zg-neu">neu</em>':''}<small>${esc(nebenzielErkl(x))}</small></span>${geht?`<button type="button" onclick="nebenzielTauschen(${i})" title="Du bittest ihn, dieses Ziel gegen ein anderes zu tauschen. Das geht einmal je Gespräch.">Um ein anderes bitten</button>`:''}</li>`).join('')}${z.zsT&&!z.fertig?zgZusatzListe(z).map(x=>`<li><span>${esc(nebenzielName(x))} <em class="zg-neu">Zusatz</em><small>${esc(nebenzielErkl(x))}</small></span></li>`).join(''):''}</ul></div>`;}
// ---------- Zwischenbilanz im Winter (K28 §4 Nr. 3, U12f, Bereich zielgespraech) ----------
// S.zb = {s Saison, tid Verein, sp eigene Ligaspiele bei der Bilanz, pos Platz, art 'hoch' | 'antrag' | 'fest', fertig}. Einmal je Saison und Verein, ohne Zufall (außer beim Antrag).
// Wöchentlich (ablauf.js): ab der Hälfte deiner Ligaspiele
function zwischenbilanzWoche(){const t=myT(),n=(S.fx&&S.fx[t.lg]||[]).length,sp=meineSpieltage();
  if(S.fired||S.phase!=='play'||!n||sp<Math.floor(n/2)||(S.zb&&S.zb.s===S.season&&S.zb.tid===S.my))return;zwischenbilanz(rank(t.lg,S.my),sp);}
// Bilanz mit Platz pos: anheben (der Ruf rechnet dann vom neuen Ziel, beim Zielgespräch wird der Vorschlag mit verschoben) oder Antrag ermöglichen
function zwischenbilanz(pos,sp){const t=myT(),Z=RV.zwischenbilanz,z=meinZg();S.zb={s:S.season,tid:S.my,sp,pos,art:'fest'};nebenzieleWinter();
  if(pos<=S.target-Z.abstand){const neu=zgZielGrenze(t.lg,S.target-Z.hoch);if(neu<S.target){const d=neu-S.target;S.target=neu;if(z){z.vorschlag+=d;if(z.ziel!=null&&zgOffen())z.ziel=zgZielGrenze(t.lg,z.ziel+d);}S.zb.art='hoch';
      news(`Zwischenbilanz: Der Vorstand ist begeistert (Platz ${pos}) und hebt das Ziel an: ${targetText(t.lg,neu)}.`,'good');return;}}
  // U12k: Weit hinter dem Ziel senkt ein geduldiger Präsident von sich aus, ohne Antrag und ohne Abzug beim Budget. Alles rechnet danach vom neuen Ziel (wie beim Anheben).
  if(pos>=S.target+Z.vonSichAus&&praesident(t).geduld>=RV.ruf.geduldig&&!(z&&(z.stufe<0||(zgOffen()&&z.ziel!=null&&z.ziel<z.vorschlag)))){ /* auch kein Senken, solange am Tisch mehr versprochen ist (Prüfung HV8) */ /* nicht nach Hochpokern, dann bleibt der Antrag (Prüfung DT3) */ const neu=zgZielGrenze(t.lg,S.target+Z.senken);if(neu>S.target){const d=neu-S.target;S.target=neu;if(z){z.vorschlag+=d;if(z.ziel!=null&&zgOffen())z.ziel=zgZielGrenze(t.lg,z.ziel+d);}S.zb.art='gesenkt';
      news(`Zwischenbilanz: Platz ${pos}. Der Präsident bleibt geduldig und senkt das Ziel von sich aus: ${targetText(t.lg,neu)}.`,'');return;}}
  if(pos>=S.target+Z.abstand&&zgZielGrenze(t.lg,S.target+Z.senken)>S.target){S.zb.art='antrag';
    news(`Zwischenbilanz: Platz ${pos} liegt weit hinter dem Ziel: ${targetText(t.lg,S.target)}. Bis zum nächsten Ligaspiel kannst du in der Post beantragen, das Ziel zu senken.`,'bad');return;}
  news(`Zwischenbilanz: Der Vorstand hält am Ziel fest: ${targetText(t.lg,S.target)}, aktuell Platz ${pos}.`,'');}
// Nebenziele im Winter (K28 §5.9 „Nebenziele werden nicht angepasst“, U12q, 25.11., popolupo, vorläufig): Ist ein Nebenziel bei der Zwischenbilanz schon verfehlt
// (etwa das Pokal-Aus), rechnet der Vorstand es ab (Vertrauen zwischenbilanz.nebenzielNeu) und setzt dafür ein anderes mögliches (eigener Strom). Gibt es keins, bleibt es verfehlt.
function nebenzieleWinter(){const l=meineZiele();if(!l.length)return;const m=nebenzieleMoeglich();
  l.forEach((z,i)=>{if(nebenzielStand(z,false)!=='verfehlt')return;const frei=m.moegl.filter(k=>!l.some(x=>x.k===k));if(!frei.length)return;
    const k=mitStrom(strom('nebenzielWinter',S.season,S.my,i),()=>pick(frei));l[i]=nebenzielObjekt(k,m);S.trust=clamp(S.trust+RV.zwischenbilanz.nebenzielNeu,0,100);
    news(`Zwischenbilanz: Das Nebenziel „${nebenzielName(z)}“ ist verfehlt. Der Vorstand rechnet es ab und setzt dafür „${nebenzielName(l[i])}“.`,'');});}
const zbAntragOffen=()=>!!(S.zb&&S.zb.s===S.season&&S.zb.tid===S.my&&S.zb.art==='antrag'&&!S.zb.fertig&&!S.fired&&S.phase==='play'&&meineSpieltage()===S.zb.sp);
function zbChance(){const A=RV.zwischenbilanz.antrag;return clamp(A.basis+A.jeVertrauen*(S.trust-50)+A.jeRuf*(ruf()-RV.ruf.start),A.grenzen[0],A.grenzen[1]);}
// Antrag: zugesagt wirkt wie Tiefstapeln (Zielgespräch: stufe steigt, Budget sinkt, Ruf rechnet vom Vorschlag), abgelehnt kostet Vertrauen
function zielSenkenAntrag(){if(!darf('zielgespraech')||!zbAntragOffen())return;const t=myT(),Z=RV.zwischenbilanz,neu=zgZielGrenze(t.lg,S.target+Z.senken);S.zb.fertig=1;
  if(neu>S.target&&mitStrom(strom('zwischenbilanz',S.season,S.my),()=>R())<zbChance()){const d=neu-S.target,z=meinZg();if(z){z.stufe+=d;if(z.ziel!=null&&zgOffen())z.ziel=zgZielGrenze(t.lg,z.ziel+d);}else S.zg={s:S.season,tid:S.my,vorschlag:S.target,sp:meineSpieltage(),stufe:d,fertig:1};S.target=neu; /* alter Spielstand ohne Zielgespräch: wie Tiefstapeln anlegen (DD7) */
    news(`Zwischenbilanz: Der Vorstand senkt das Ziel auf ${targetText(t.lg,neu)}. Weniger Druck, aber auch weniger Transferbudget und Ruf.`,'');}
  else{S.trust=clamp(S.trust+Z.abgelehnt,0,100);news(`Zwischenbilanz: Der Vorstand lehnt ab. Das Ziel bleibt: ${targetText(t.lg,S.target)}.`,'bad');}
  save();render();}
function zwischenbilanzKarte(){if(!zbAntragOffen())return'';const Z=RV.zwischenbilanz;
  return`<div class="card"><h3>Zwischenbilanz</h3><p>Platz ${S.zb.pos}, Ziel ${targetText(myT().lg,S.target)}. Du kannst beantragen, das Ziel um ${Z.senken} Platz zu senken, bis zum nächsten Ligaspiel.</p>
    <div class="row"><button onclick="zielSenkenAntrag()"${lzAus('zielgespraech')}>Ziel senken beantragen</button></div>${lzHinweis('zielgespraech')}</div>`;}

// ---------- Rücktritt (K28 §5.3, §5.7, U12b, Bereich ruecktritt) ----------
function ruecktrittFragen(){if(!darf('ruecktritt'))return;if(S.fired||S.phase!=='play'){toast('Zurücktreten geht nur während der Saison.');return;}
  ov(`<h2>Zurücktreten?</h2><p>Du verlässt ${esc(myT().name)} sofort. Dein Ruf als ${trainerIn('Trainer')} sinkt um ${-RV.ruf.ruecktritt} (bei einer Entlassung wären es ${-RV.ruf.entlassung}). Danach bekommst du Jobangebote nach deinem Ruf.</p>
    <div class="row zg-knoepfe"><button onclick="closeOv()">Doch nicht</button><button class="go" onclick="ruecktritt()">Ja, zurücktreten</button></div>`);}
function ruecktritt(){if(!darf('ruecktritt')||S.fired||S.phase!=='play')return;trainerVertragEnde(false);S.fired=1;S.ruecktritt=1;S.ult=null;rufAendern(RV.ruf.ruecktritt);
  news(`Du trittst ${mitVerein('bei',myT().name)} zurück.`,'bad');mkJobs();closeOv();save();render();showFired();}

// ---------- Ruf als Trainer (K28 §5.4) ----------
const ruf=()=>S.ruf==null?RV.ruf.start:S.ruf;
function rufAendern(d){S.ruf=Math.round(clamp(ruf()+d,0,100)*10)/10;}
// Saisonende (seasonEndLauf, vor einer Entlassung): erst vergessen, dann Ziel übertroffen oder deutlich verfehlt, Titel, Auf- und Abstieg. sm: Saisonbilanz.
function rufSaison(sm){const F=RV.ruf,me=S.my,soll=zgRufSoll(sm.target);let d=(F.start-ruf())*F.vergessen+zgRufZuschlag(sm.pos); // Zielgespräch (U12e)
  if(sm.pos<soll)d+=(soll-sm.pos)*F.jePlatzUeber;else if(sm.pos>sm.target+RV.saisonWeitAb)d+=F.verfehlt;
  if(sm.champ===me)d+=F.meister;if(sm.cup===me)d+=F.pokal;
  if(sm.up.includes(me)||sm.up3.includes(me)||(sm.lg===2&&sm.rw===me)||(sm.lg===3&&sm.rw2===me))d+=F.aufstieg;
  if(sm.down.includes(me)||sm.down2.includes(me)||sm.down3.includes(me)||(sm.lg===1&&sm.rel[0]===me&&sm.rw!==me)||(sm.lg===2&&sm.rel2[0]===me&&sm.rw2!==me))d+=F.abstieg;
  rufAendern(d);S.ult=null;}

// ---------- Trainervertrag (K28 §5.5, U12g) ----------
// S.tvt = {tid, bis (letzte Saison des Vertrags), geh (Gehalt je Saison), lg (Liga für die Ligaklausel), ab (Tag der Saison, bis zu dem das Gehalt schon in der Karriere steht)}.
// Nur Statistik, es fließt kein Geld (vorläufig, K28 §5.5): Das Gehalt steht je Station in statS().st (geh, verd verdient, abf Abfindung) und je Saison in S.hist (geh). Ohne Zufall.
function trainerGehalt(tid){const V=RV.vertrag,t=S.teams[tid];if(!t)return 0;
  const g=V.basis*(V.liga[t.lg]||V.liga[3])*Math.exp(V.steigung*(t.rep-V.mitte))*Math.max(0,1+V.jeRuf*(ruf()-RV.ruf.start))*lizenzGehaltFaktor();return Math.max(V.runden,Math.round(g/V.runden)*V.runden);}
// Mehr Gehalt mit jeder Lizenz (K35d-karriere §3.1), auch bei Verlängerung und neuem Vertrag (Prüfung IB5); ohne Lernstufen 1
const lizenzGehaltFaktor=()=>S&&S.lizenz&&S.lizenz.an&&typeof RKR!=='undefined'?Math.pow(1+RKR.privat.lizenzPlus,Math.max(0,(S.lizenz.stufe||1)-1)):1;
function vertragLaufzeit(tid){const L=RV.vertrag.laufzeit,F=RV.ruf,g=praesident(S.teams[tid]).geduld;return g<=F.ungeduldig?L.ungeduldig:g>=F.geduldig?L.geduldig:L.mittel;}
// Neuer Vertrag (Spielbeginn, saison.js takeJob, alter Spielstand): nach dem Saisonende oder ab dem Winter zählt die laufende Saison nicht mit
function vertragNeu(tid){const V=RV.vertrag,spiel=S.phase==='play',zaehlt=spiel&&S.tag<V.winterAb;
  S.tvt={tid,bis:S.season+vertragLaufzeit(tid)-(zaehlt?1:0),geh:trainerGehalt(tid),lg:S.teams[tid].lg,ab:spiel?S.tag:V.saisonTage};stationVertrag();return S.tvt;}
const trainerVertrag=()=>S.tvt&&S.tvt.tid===S.my?S.tvt:vertragNeu(S.my);
// offene Station des Trainers (K34 §5.7) beim aktuellen Verein, sonst null
function offeneStation(){const l=statS().st,a=l[l.length-1];return a&&a.bis==null&&a.tid===S.my?a:null;}
function stationVertrag(){const a=offeneStation();if(a)a.geh=S.tvt.geh;}
// Gehalt vom Tag v.ab bis zum Tag bis anteilig in die Station
function gehaltBuchen(bis){const v=trainerVertrag(),a=offeneStation(),d=Math.max(0,bis-v.ab);v.ab=Math.max(v.ab,bis);if(a&&d)a.verd=Math.round((a.verd||0)+v.geh*d/RV.vertrag.saisonTage);}
// Restgehalt × Anteil (entlassen: true): restliche Saisons plus der Rest der laufenden. Name mit „trainer“, abfindung gibt es für Spieler (aktionen.js, Prüfung DN1)
function trainerAbfindung(){const V=RV.vertrag,v=trainerVertrag(),rest=Math.max(0,v.bis-S.season)+(S.phase==='play'?Math.max(0,1-S.tag/V.saisonTage):0);return Math.round(v.geh*rest*V.abfindung/V.runden)*V.runden;}
// Entlassung und Rücktritt (vor S.fired): Gehalt bis heute, nach dem Saisonende bis zum Ende der Saison; bei einer Entlassung die Abfindung. vertragEnde gibt es für Spieler (vertraege.js, DN2)
function trainerVertragEnde(entlassung){gehaltBuchen(S.phase==='play'?S.tag:RV.vertrag.saisonTage);if(!entlassung)return;const b=trainerAbfindung(),a=offeneStation();
  if(a&&b){a.abf=b;news(`Abfindung laut Vertrag: ${fmt(b)}.`);}if(b&&typeof privatBuchen==='function')privatBuchen(Math.round(b*RKR.privat.netto/100)*100,'Abfindung');} /* netto aufs Privatkonto (K35d-karriere §4) */
// Saisonende (saison.js seasonEndLauf, nach der Prüfung auf Entlassung): Gehalt der Saison, dann verlängert der Vorstand einen auslaufenden Vertrag.
// Entlassen: Gehalt und Abfindung stehen schon (trainerVertragEnde), nur die Saisonzeile bekommt das Gehalt.
function vertragSaisonende(){const V=RV.vertrag,h=S.hist[S.hist.length-1],v=trainerVertrag();if(h&&h.s===S.season)h.geh=v.geh;if(S.fired)return;gehaltBuchen(V.saisonTage);if(v.bis>S.season)return;
  if(S.trust>V.verlaengernAb){v.bis=S.season+V.verlaengern;v.geh=trainerGehalt(S.my);v.lg=myT().lg;stationVertrag();news(`Der Vorstand verlängert deinen Vertrag bis Juni ${v.bis+1}, Gehalt ${fmt(v.geh)} je Saison.`,'good');}
  else{v.bis=S.season+V.bewaehrung;news(`Der Vorstand verlängert deinen Vertrag nur um ${V.bewaehrung===1?'eine Saison':V.bewaehrung+' Saisons'}, zum alten Gehalt. Du musst dich erst bewähren.`,'bad');}}
// Saisonwechsel (saison.js newSeasonLauf, nach Auf- und Abstieg): Ligaklausel, das Gehalt zählt ab dem 1. Juli
function vertragNeueSaison(){if(S.fired)return;const V=RV.vertrag,v=trainerVertrag(),lg=myT().lg;v.ab=0;if(v.lg===lg)return;
  const f=(V.liga[lg]||V.liga[3])/(V.liga[v.lg]||V.liga[3]);v.geh=Math.max(V.runden,Math.round(v.geh*f/V.runden)*V.runden);v.lg=lg;stationVertrag();
  news(`Ligaklausel in deinem Vertrag: In der ${ligaName(lg)} verdienst du ${fmt(v.geh)} je Saison.`,f>1?'good':'bad');}
// Laden eines Spielstands (start.js, fenster.js): Vertrag anlegen, wenn er fehlt (alter Spielstand), damit die Anzeige nur liest (DN4)
function vertragUmstellen(){if(!S||S.my==null||!S.teams||!S.teams[S.my]||S.fired)return;if(!S.tvt||S.tvt.tid!==S.my)vertragNeu(S.my);}
// Gehalt seit v.ab in der laufenden Saison, noch nicht in der Station (Anzeige der Karriere, DN6)
const gehaltLaufend=()=>{const v=S.tvt;return v&&v.tid===S.my&&!S.fired&&S.phase==='play'?Math.round(v.geh*Math.max(0,S.tag-v.ab)/RV.vertrag.saisonTage):0;};
// Anzeige im Büro (Karte Saisonziel), nur lesend. vertragText gibt es für Spieler (vertraege.js, DN3)
function trainerVertragText(){const v=S.tvt;if(S.fired||!v||v.tid!==S.my)return'';return`<p class="dim">Dein Vertrag läuft bis Juni ${v.bis+1}, Gehalt ${fmt(v.geh)} je Saison (nur Statistik).</p>`;}

// ---------- Präsidentenwahl (K28 §8, K25 §5.5, U12i) ----------
// Mitgliederversammlung im Sommer nach der Saison s, je Verein alle 3 oder 4 Jahre (fest aus der Vereinsnummer). t.prw zählt die Präsidentenwechsel (praesident).
const wahlJahre=t=>{const J=RV.praesident.wahl.jahre;return J[t.id%J.length];};
const wahlFaellig=(t,s)=>(s+t.id)%wahlJahre(t)===0;
function naechsteWahl(t){let s=S.season;while(!wahlFaellig(t,s))s++;return s;}
// Chance, dass der Präsident bleibt: Punkte je Spiel der Saison, Auf- oder Abstieg (sm), Fanstimmung, in Grenzen. Ohne Zufall.
// Mitglieder als Stimmen (U12m): Gewicht der Fanstimmung nach Mitgliedern je Platz (wahlFansGewicht)
const wahlFansGewicht=t=>{const W=RV.praesident.wahl,M=W.mitglieder,k=t?kapOhneBau(t):0,mp=k>0?mitgliederVon(t)/k:0; /* Plätze ohne Bau-Abzug (ES5) */return M[0]+(M[1]-M[0])*Math.min(1,mp/W.mitgliederVoll);};
function wahlChance(t,sm){const W=RV.praesident.wahl,r=table(t.lg).find(x=>x.id===t.id),ppg=r&&r.sp?r.p/r.sp:W.mitte;let c=W.bleiben+(ppg-W.mitte)*W.jePunkt+(fanst(t)-50)*W.fans*wahlFansGewicht(t);
  if(sm){const id=t.id,relAuf=(r,w)=>!!r&&w===id&&r[1]===id,relAb=(r,w)=>!!r&&w!=null&&w!==id&&r[0]===id; /* Relegation wie in rufSaison (Prüfung DQ6) */
    if([...(sm.up||[]),...(sm.up3||[]),...(sm.up4||[])].includes(id)||relAuf(sm.rel,sm.rw)||relAuf(sm.rel2,sm.rw2))c+=W.aufstieg;
    if([...(sm.down||[]),...(sm.down2||[]),...(sm.down3||[])].includes(id)||relAb(sm.rel,sm.rw)||relAb(sm.rel2,sm.rw2))c+=W.abstieg;}
  c+=wahlEmpfSchub(t); /* deine Wahlempfehlung (K28 §5.16), sonst 0 */
  return clamp(c,W.grenzen[0],W.grenzen[1]);}
// Kandidat mit Programm (K28 §5.15, 29.11., popolupo, vorläufig): Der Herausforderer ist der Präsident, der bei einer Abwahl käme (prw + 1, gleicher Name und gleiche Werte).
// Nur Anzeige, ohne Zufallszahl und ohne Wirkung. praesident und praesidentName brauchen nur id und prw.
const herausforderer=t=>({id:t.id,prw:(t.prw||0)+1});
// Widersprüche (ehrgeizig und sparsam, ruhig und ungeduldig) mit „aber“ und Komma statt „und“ (Prüfung HB1)
function kandidatProgramm(p){const K=RV.praesident.wahl.kandidat,hoch=p.ehrgeiz>=RV.nebenziele.ehrgeizigAb,ruhig=p.ehrgeiz<=RV.zielgespraech.tief.ruhigBis,
    s=[[hoch?'will um Titel und Pokale mitspielen':ruhig?'verspricht Ruhe und kleine Schritte':'will den Verein Schritt für Schritt voranbringen',0]];
  if(p.sparsam>=K.sparsamAb)s.push(hoch?['kündigt aber einen Sparkurs an',1]:['kündigt einen Sparkurs an',0]);else if(p.sparsam<=K.investiertBis)s.push(['will mehr Geld in die Mannschaft stecken',0]);
  if(p.geduld<=RV.ruf.ungeduldig)s.push(ruhig?[`verlangt aber schnelle Erfolge ${S.mgrW?'von der Trainerin':'vom Trainer'}`,1]:[`verlangt schnelle Erfolge ${S.mgrW?'von der Trainerin':'vom Trainer'}`,0]);else if(p.geduld>=RV.ruf.geduldig)s.push([`setzt auf Geduld mit ${S.mgrW?'der Trainerin':'dem Trainer'}`,0]);
  return s.map(([x,aber],i)=>i===0?x:(i===s.length-1&&!aber?' und ':', ')+x).join('');}
// Stand heute nach wahlChance: in der Saison ohne Auf- und Abstieg, nach dem Saisonende mit der Bilanz (S.summary), die auch die Wahl nimmt
function wahlLage(t){const L=RV.praesident.wahl.kandidat.lage,c=wahlChance(t,S.phase==='play'?null:S.summary);
  return c>=L[0]?'Der Präsident liegt klar vorn':c>=L[1]?'Der Präsident liegt leicht vorn':c>=L[2]?'Die Wahl ist offen':'Der Gegenkandidat liegt vorn';}
// Büro (über wahlText): nur in der Saison, an deren Ende gewählt wird, bis zum Saisonwechsel
function kandidatText(t){if(S.fired||!wahlFaellig(t,S.season))return'';const h=herausforderer(t);return` Gegenkandidat ist ${esc(praesidentName(h))}. Er ${kandidatProgramm(praesident(h))}. ${wahlLage(t)}.`;}
// Saisonwechsel (saison.js newSeasonLauf, vor Auf- und Abstieg): Wahl bei allen Vereinen, bei denen sie fällig ist, eigener Strom je Verein und Saison.
// Bei dir: Meldung, ein neuer Präsident kennt dich nicht (Vertrauen rückt Richtung 50). Rückgabe: Zahl der neuen Präsidenten.
function praesidentenWahlen(sm){const W=RV.praesident.wahl;let n=0;
  S.teams.forEach(t=>{if(!aktiv(t)||!wahlFaellig(t,S.season))return;const c=wahlChance(t,sm),bleibt=mitStrom(strom('praesidentWahl',S.season,t.id),()=>R()<c),alt=praesidentName(t);
    if(!bleibt){t.prw=(t.prw||0)+1;n++;}if(t.id!==S.my||S.fired)return; /* entlassen: keine Meldung, kein Vertrauen (DQ7) */
    const e=wahlEmpfMein(),gew=!!e&&(e.fuer==='praesident')===bleibt, /* Wahlempfehlung (K28 §5.16): hat dein Kandidat gewonnen? */
      folge=!e?'':gew?' Er weiß, dass du ihn unterstützt hast, und rechnet mit dir.':' Er weiß, dass du seinen Gegner unterstützt hast.',farbe=e?(gew?'good':'bad'):''; /* Farbe nach dem Ausgang (Prüfung HC1) */
    if(bleibt)news(`Mitgliederversammlung: Präsident ${alt} wird gegen ${praesidentName(herausforderer(t))} wiedergewählt. Er ist ${praesidentText(t)}.${folge}`,farbe); /* Herausforderer wie im Büro (K28 §5.15) */
    else{S.trust=clamp(50+(S.trust-50)*W.vertrauen,0,100);news(`Mitgliederversammlung: Präsident ${alt} wird abgewählt. Der neue Präsident ${praesidentName(t)} ist ${praesidentText(t)}${praesident(t).ehrgeiz>=RV.nebenziele.ehrgeizigAb?' und ehrgeizig':''}.${gew?'':' Er muss sich erst ein Bild von dir machen.'}${folge}`,farbe||'bad');}
    if(e)S.trust=clamp(S.trust+(gew?W.empfehlung.gewonnen:W.empfehlung.verloren),0,100);});
  return n;}
// ---------- Wahlempfehlung (K28 §5.16, 29.11., popolupo, vorläufig) ----------
// S.wahlEmpf = {s, tid, fuer ('praesident' oder 'herausforderer')}: einmal je Wahl, in der Saison der Wahl bis zum Saisonwechsel, Bereich zielgespraech.
// Wirkung nur, wenn du sie gibst: Die Computer-Läufe ändern sich nicht. Keine Zufallszahl, die Wahl würfelt wie bisher, nur die Chance verschiebt sich.
const wahlEmpfMein=()=>S.wahlEmpf&&S.wahlEmpf.s===S.season&&S.wahlEmpf.tid===S.my&&!S.fired?S.wahlEmpf:null;
const wahlEmpfOffen=()=>!S.fired&&S.my!=null&&!wahlEmpfMein()&&wahlFaellig(myT(),S.season);
const wahlEmpfStaerke=()=>{const E=RV.praesident.wahl.empfehlung;return Math.min(E.max,Math.max(0,ruf())*E.jeRuf);};
function wahlEmpfSchub(t){const e=t&&t.id===S.my?wahlEmpfMein():null;return e?(e.fuer==='praesident'?1:-1)*wahlEmpfStaerke():0;}
function wahlEmpfehlen(fuer){if(!darf('zielgespraech')||!wahlEmpfOffen())return;fuer=fuer==='herausforderer'?'herausforderer':'praesident';const E=RV.praesident.wahl.empfehlung,t=myT();
  S.wahlEmpf={s:S.season,tid:S.my,fuer};
  if(fuer==='herausforderer'){S.trust=clamp(S.trust+E.sofort,0,100);news(`Du stellst dich öffentlich hinter ${praesidentName(herausforderer(t))}, den Gegenkandidaten bei der Präsidentenwahl. Präsident ${praesidentName(t)} ist verstimmt.`,'bad');}
  else news(`Du stellst dich öffentlich hinter Präsident ${praesidentName(t)} und seine Wiederwahl.`);
  save();render();}
// Büro (Karte Saisonziel, unter dem Termin der Wahl, vor dem Trainervertrag)
function wahlEmpfText(){if(S.fired||S.my==null)return'';const t=myT(),e=wahlEmpfMein(),E=RV.praesident.wahl.empfehlung;
  if(e)return`<p class="dim">Bei der Präsidentenwahl unterstützt du ${e.fuer==='praesident'?'Präsident '+esc(praesidentName(t)):'den Gegenkandidaten '+esc(praesidentName(herausforderer(t)))}.</p>`;
  if(!wahlEmpfOffen())return'';
  return`<div class="row"><button onclick="wahlEmpfehlen('praesident')"${lzAus('zielgespraech')}>Präsident ${esc(praesidentName(t))} unterstützen</button><button onclick="wahlEmpfehlen('herausforderer')"${lzAus('zielgespraech')}>Gegenkandidat ${esc(praesidentName(herausforderer(t)))} unterstützen (Vertrauen −${Math.abs(E.sofort)} sofort)</button></div><p class="dim">Wahlempfehlung, einmal je Wahl. Wer verliert, vergisst das nicht.</p>`;}
// Anzeige im Büro (Karte Saisonziel)
function wahlText(t){const s=naechsteWahl(t),g=wahlFansGewicht(t);return`Nächste Präsidentenwahl auf der Mitgliederversammlung im Sommer ${s+1}.${Math.abs(g-1)>=RV.praesident.wahl.anzeigeAb?` Die Fanstimmung zählt dort × ${de(g,2)}, ${g>1?'viele':'wenige'} Mitglieder je Platz.`:''}${kandidatText(t)}`;}

// ---------- Budgetgespräch (K28, K15 §12 Nr. 20, U12l) ----------
// S.bg = {s, tid, ok (1 zugesagt, 0 abgelehnt), art}: einmal je Saison und Verein, nur während der Saison, Bereich zielgespraech. Zugesagt: Transferbudget × (1 + plus) bis Saisonende.
// Seit 29.11. (K28 §5.14, popolupo, vorläufig) art 'gehalt': statt dessen Gehaltsrahmen × (1 + gehaltPlus) bis Saisonende, Zusage um gehaltSchwerer seltener (Gehälter binden länger). Ohne art: Transferbudget (alte Spielstände).
const bgMein=()=>S.bg&&S.bg.s===S.season&&S.bg.tid===S.my?S.bg:null;
const bgFaktor=()=>{const b=bgMein();return b&&b.ok&&b.art!=='gehalt'?1+RV.budgetgespraech.plus:1;};
const bgGehaltFaktor=t=>{const b=bgMein();return t&&t.id===S.my&&b&&b.ok&&b.art==='gehalt'?1+RV.budgetgespraech.gehaltPlus:1;}; // nur dein Verein, in gehaltsRahmen (js/finanzen.js)
const bgOffen=()=>!bgMein()&&S.phase==='play'&&!S.fired;
function bgChance(art){const B=RV.budgetgespraech,P=praesident(myT());let c=B.basis+B.jeVertrauen*(S.trust-B.vertrauenMitte)+B.jeRuf*(ruf()-RV.ruf.start)-B.jeSparsam*(P.sparsam-B.sparsamMitte)-(art==='gehalt'?B.gehaltSchwerer:0);
  if(glaub()<B.glaubUnter)c*=B.glaubFaktor;return clamp(c,B.grenzen[0],B.grenzen[1]);}
function budgetGespraech(art){if(!darf('zielgespraech')||!bgOffen())return;art=art==='gehalt'?'gehalt':'transfer';const B=RV.budgetgespraech,ok=mitStrom(strom('budgetgespraech',S.season,S.my),()=>R())<bgChance(art);
  S.bg={s:S.season,tid:S.my,ok:ok?1:0,art};
  if(ok)news(art==='gehalt'?`Budgetgespräch: Der Vorstand erweitert den Gehaltsrahmen bis Saisonende um ${Math.round(B.gehaltPlus*100)} %.`:`Budgetgespräch: Der Vorstand gibt dir mehr Spielraum, das Transferbudget steigt bis Saisonende um ${Math.round(B.plus*100)} %.`,'good');
  else{S.trust=clamp(S.trust+B.abgelehnt,0,100);news('Budgetgespräch: Der Vorstand lehnt ab. Mehr Geld gibt es nicht, die Bitte hat ihn verstimmt.','bad');}save();render();}
function budgetGespraechText(){const b=bgMein(),B=RV.budgetgespraech;if(b)return`<p class="dim">Budgetgespräch dieser Saison: ${b.ok?(b.art==='gehalt'?'zugesagt, Gehaltsrahmen +'+Math.round(B.gehaltPlus*100)+' %':'zugesagt, Transferbudget +'+Math.round(B.plus*100)+' %'):'abgelehnt'}.</p>`;if(!bgOffen())return'';
  /* kurze Knöpfe nebeneinander, die Erklärung im ⓘ: zum Saisonstart war die Vorstand-Seite bei 1280 × 720 42 px zu hoch (10.12.2026) */
  return`<p class="bg-zeile"><b>Budgetgespräch</b> ${lvI('Ein Gespräch je Saison, für eines von beiden. Der größere Gehaltsrahmen gilt nur bis Saisonende, die Verträge bleiben. Liegen die Gehälter danach zu hoch, gibt der Vorstand keine neuen frei.')}</p><div class="row bg-knoepfe"><button onclick="budgetGespraech('transfer')"${lzAus('zielgespraech')} aria-label="Mehr Transferbudget beantragen: plus ${Math.round(B.plus*100)} %">Transferbudget +${Math.round(B.plus*100)} %</button><button onclick="budgetGespraech('gehalt')"${lzAus('zielgespraech')} aria-label="Größeren Gehaltsrahmen beantragen: plus ${Math.round(B.gehaltPlus*100)} % bis Saisonende">Gehaltsrahmen +${Math.round(B.gehaltPlus*100)} %</button></div>`;}
