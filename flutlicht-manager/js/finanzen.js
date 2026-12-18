// Finanzplan (K23 §5.5c, K23a): Monatsbericht, Liquiditätsprognose, Lizenzprüfung im März mit Auflagen und Transfersperre, Insolvenz mit Punktabzug.
// Zuerst nur für deinen Verein, die Computer-Vereine folgen mit K23b (heute buchen sie keine Ausgaben). Die Buchungen bleiben je Spieltag (S.fin je Saison und Art).
// Im Spielstand: S.finM = {s, mo, fin, cash} (Stand am letzten Monatsersten), S.finV = [{mo, ein, aus, saldo, cash, prog}] (Monate der laufenden Saison),
// S.finSchnitt = laufender Saldo je Ligaspiel der letzten Saison, S.lzp = {s, fehlt, geprueft, sperre (Saison der Transfersperre), unter (bis Prüfung EU2: Monatserste unter dem Rahmen, jetzt t.fu am Verein), ins (Saison des Abzugs der letzten Insolvenz, nach dem letzten Spieltag die nächste, Prüfung ET4)},
// S.abzug = {Saison: {Verein: Punkte}} (saison.js table). Am Verein t.fu: Monatserste in Folge unter dem Rahmen (alle Vereine, seit EU2 auch deiner), t.fins: Saison des Abzugs der letzten Insolvenz (dein Verein und Computer-Vereine, sperrt eine zweite, ET1). Ohne Zufall.
const finLaufend=()=>Object.entries(S.fin||{}).filter(([k])=>RFP.laufend.includes(k)).reduce((a,[,v])=>a+v,0);
// Einlagen (L4, Prüfung GR2): Das Geld vom Investor ist kein Ergebnis der Saison. Es steht getrennt in Bilanz, Kachel, Monatsbericht, Saisonarchiv und Nebenziel.
const FIN_EINLAGE=['Investor'];
const finErgebnis=()=>Object.entries(S.fin||{}).filter(([k])=>!FIN_EINLAGE.includes(k)).reduce((a,[,v])=>a+v,0);
// Laufender Saldo je eigenem Ligaspiel: Schnitt dieser Saison, vor minSpiele der der letzten Saison, sonst 0
function saldoJeSpiel(){const n=finSpiele();if(n>=RFP.minSpiele)return finLaufend()/n;return S.finSchnitt!=null?S.finSchnitt:0;}
// Eigene Ligaspiele seit Beginn der Buchungen: nach einem Vereinswechsel mitten in der Saison erst ab dem Wechsel (S.finSp0 = {s, n}, finanzenStart)
const finSpiele=()=>meineSpieltage()-(S.finSp0&&S.finSp0.s===S.season?S.finSp0.n:0);
function finanzenStart(){S.finSp0={s:S.season,n:meineSpieltage()};}
const restSpiele=(bis)=>meineLigaspiele().filter(e=>(e.tag>S.tag||(e.tag===S.tag&&S.gespielt!==e.tag))&&(bis==null||e.tag<=bis)).length;
// Prognose des Kontostands: bis Saisonende, mit naechste zusätzlich eine ganze nächste Saison mit demselben Schnitt
// Seit K23e abzüglich der festen Zahlungen (Tilgung, Raten aus Ablösen) in den verbleibenden Monaten
// Seit Prüfung FK3 mit TV-Raten (Schalter): der Schnitt je Spiel ist ohne TV, dazu die offenen Raten dieser Saison und für die nächste der ganze Saisonbetrag
function finPrognose(naechste){const t=myT(),s=saldoJeSpiel(),mon=Math.max(0,Math.ceil(((S.plan?S.plan.ende:S.tag)-S.tag)/RFP.monatTage));
  let c=t.cash+s*restSpiele()+tvOffen(t)-festeZahlungen(mon);if(naechste)c+=s*((S.fx&&S.fx[t.lg]||[]).length)+(tvRatenAn()?tvSaisonBetrag(t):0)-(festeZahlungen(mon+12)-festeZahlungen(mon));return Math.round(c);}
const lzpS=()=>S.lzp||(S.lzp={});
const transferSperre=()=>!!S.lzp&&S.lzp.sperre===S.season;
// Sperre für die nächste Saison steht schon fest (ab dem Nachweis am 31. Mai): keine Käufe mehr, die erst zum Saisonwechsel vollzogen würden
const transferSperreNaechste=()=>!!S.lzp&&S.lzp.sperre===S.season+1;
const monatName=mo=>(typeof MONL!=='undefined'?MONL:MON)[(+mo+11)%12];

// Täglich (ablauf.js taeglichLauf): am Monatsersten der Bericht, am 1. März die Lizenzprüfung, am 31. Mai der Nachweis
function finanzenTag(d){const k=mmtt(d);if(k.slice(3)==='01'){finanzenMonat(d);kiInsolvenzPruefen();privatMonat();}if(S.phase==='play'&&k===RFP.lizenzTag){lizenzPruefung();kiLizenzPruefen(false);}if(k===RFP.nachweisTag){lizenzNachweis();kiLizenzPruefen(true);}} // Computer-Vereine seit K23g
// Reihenfolge: erst die Insolvenz (ein Schuldenschnitt gehört in den abgelaufenen Monat), dann der Bericht, dann der neue Stand, dann Tilgung und Raten (gehören in den neuen Monat).
// k: Kreditflüsse des Monats (Aufnahme +, Tilgung −), getrennt von Einnahmen und Ausgaben (K23e).
// ohneZahlungen: zum Saisonwechsel (am 1. Juli läuft finanzenTag nicht, Prüfung JS2), Tilgung und Raten bucht dann finanzenSaisonstart in die neue Saison.
// Ohne Stand (neues Spiel, Vereinswechsel) gilt S.fin seit dem Anfang als Grundlage, so kommt der erste Bericht schon am nächsten Monatsersten.
function finanzenMonat(d,ohneZahlungen){const t=myT();let M=S.finM||{s:S.season,mo:mmtt(d-1).slice(0,2),fin:{},cash:t.cash,k:0};const mo=mmtt(d).slice(0,2);
  if(M&&M.s!==S.season){M={s:S.season,mo:M.mo,fin:{},cash:M.cash,k:0};S.finV=[];} // neue Saison: S.fin und die Kreditflüsse beginnen bei null
  insolvenzPruefen();const fin=S.fin||{};
  if(M){let ein=0,aus=0,inv=0;for(const k of new Set([...Object.keys(fin),...Object.keys(M.fin)])){const v=(fin[k]||0)-(M.fin[k]||0);if(FIN_EINLAGE.includes(k))inv+=v;else if(v>0)ein+=v;else aus+=v;} /* Einlage getrennt (GR2) */
    const k=kreditNetto()-(M.k||0),prog=finPrognose(false),R0=-kreditRahmen(t),bald=t.cash+saldoJeSpiel()*restSpiele(S.tag+RFP.warnMonate*RFP.monatTage)+tvOffen(t,S.tag+RFP.warnMonate*RFP.monatTage)-festeZahlungen(RFP.warnMonate);
    (S.finV=S.finV||[]).push(Object.assign({mo:M.mo,ein,aus,saldo:ein+aus,k,cash:t.cash,prog},inv?{inv}:{})); // inv: Einlage des Investors im Monat (Prüfung GS4), sonst fehlt das Feld
    const warn=bald<R0?` Achtung: Voraussichtlich fällt der Kontostand in den nächsten drei Monaten unter den Kreditrahmen (${fmt(R0)}). Dann droht die Pleite.`:'';
    news(`Monatsbericht ${monatName(M.mo)}: Einnahmen ${fmt(ein)}, Ausgaben ${fmt(-aus)}, Bilanz ${ein+aus<0?'▼':'▲'} ${fmt(ein+aus)}.${k?` Kredit ${k>0?'aufgenommen':'getilgt'}: ${fmt(Math.abs(k))}.`:''}${inv?` Einlage des Investors: ${fmt(inv)}.`:''} Kontostand ${fmt(t.cash)}, zum Saisonende etwa ${fmt(prog)}.${warn}`,warn||ein+aus<0?'bad':'');}
  S.finM={s:S.season,mo,fin:Object.assign({},fin),cash:t.cash,k:kreditNetto()};if(!ohneZahlungen){monatsRaten();instandhaltung();}} // Instandhaltung der Bauten (K26 §5.1)
// Saisonwechsel (saison.js newSeasonLauf, S.fin enthält nur noch das am 1. Juli Gebuchte): Stand für den Juli, dann Tilgung, Raten und Instandhaltung des 1. Juli in der neuen Saison
function finanzenSaisonstart(){S.finV=[];S.finM={s:S.season,mo:'07',fin:{},cash:myT().cash-Object.values(S.fin||{}).reduce((a,b)=>a+b,0),k:0}; /* Monate der Saison neu (KO4); Stand ohne das am 1. Juli Gebuchte, das im Juli-Bericht steht (KO1) */monatsRaten();instandhaltung();if(typeof privatMonat==='function')privatMonat();} /* Juli-Gehalt: taeglich ruft finanzenTag am 1. Juli nicht auf (Prüfung IB1, JS2) */
// Insolvenz (K23 §5.4): an zwei Monatsersten nacheinander unter dem negativen Kreditrahmen. Punktabzug, Vertrauen, Schuldenschnitt, höchstens einmal je Saison.
function insolvenzPruefen(){const t=myT(),L=lzpS(),I=RFP.insolvenz;if(L.unter!=null){t.fu=L.unter;delete L.unter;} /* alter Spielstand: Zähler einmal übernehmen (Prüfung EV1) */if(t.cash+tvHeute(t)<-kreditRahmen(t))t.fu=(t.fu||0)+1;else t.fu=0; /* Zähler am Verein wie bei den Computer-Vereinen, überlebt einen Jobwechsel (Prüfung EU2, vorher S.lzp.unter) */
  if((t.fu||0)<I.monate||L.ins===S.season||t.fins===S.season||S.phase!=='play')return; /* t.fins: Sperre am Verein, überlebt einen Jobwechsel (Prüfung ET1) */
  /* Nach dem letzten Spieltag der eigenen Liga gilt der Abzug für die neue Saison (Prüfung ER1: sonst zwischen den Relegationsspielen; ES1: sofort gebucht statt aufgeschoben) */
  const s=insolvenzSaison(t);L.ins=s;t.fins=s;t.fu=0;
  /* Schwierigkeit (K43, 26.11., vorläufig): Auf Leicht zahlt ein Gönner die Schulden, kein Punktabzug, kleinerer Vertrauensverlust */
  if(stufe().goenner){S.trust=clamp(S.trust+(stufe().goennerVertrauen||0),0,100);money('Schuldenschnitt',-t.cash);
    news(`Ein Gönner rettet ${mitVerein('akk',t.name)}: Er übernimmt die Schulden, bevor es zur Insolvenz kommt. Kein Punktabzug, aber der Vorstand erwartet, dass das nicht wieder vorkommt.`,'bad');return;}
  const A=S.abzug||(S.abzug={}),a=A[s]||(A[s]={});a[S.my]=(a[S.my]||0)+I.punkte;S.trust=clamp(S.trust+I.vertrauen,0,100);money('Schuldenschnitt',-t.cash);
  news(`Pleite: ${mitVerein('Nom',t.name)} kann die Rechnungen nicht mehr bezahlen. ${I.punkte} Punkte Abzug${s>S.season?' in der neuen Saison':''}. Wer dem Verein Geld geliehen hat, verzichtet darauf, der Kredit bleibt. Der Vorstand ist entsetzt.`,'bad');}
// Saison des Punktabzugs: die laufende, nach dem letzten Spieltag der eigenen Liga die nächste (ER1, ES1)
const insolvenzSaison=t=>ligaFertig(t.lg)?S.season+1:S.season;
// Lizenzprüfung (1. März): Liquidität am Ende der nächsten Saison nach der Prognose. Liquidität = Kontostand + nicht genutzter Kreditrahmen.
const liquiditaet=c=>c+Math.max(0,kreditRahmen(myT())-(S.loan||0));
function lizenzPruefung(){const L=lzpS(),p=finPrognose(true),liq=liquiditaet(p);L.s=S.season;L.geprueft=0;
  if(liq>=0){L.fehlt=0;news(`Die Liga prüft das Geld für ${stSaison(S.season+1)}: alles in Ordnung. Am Ende der nächsten Saison voraussichtlich ${fmt(p)}.`,'good');return;}
  L.fehlt=Math.round(-liq);S.trust=clamp(S.trust+RFP.auflage,0,100);
  news(`Die Liga prüft das Geld für ${stSaison(S.season+1)}: Am Ende der nächsten Saison fehlen voraussichtlich ${fmt(L.fehlt)}. Bis zum 31. Mai musst du Spieler verkaufen oder sparen, sonst darfst du nächste Saison niemanden kaufen.`,'bad');}
// Nachweis (31. Mai, sonst spätestens beim Saisonwechsel): Fehlt noch Geld, Transfersperre für die nächste Saison
function lizenzNachweis(){const L=S.lzp;if(!L||L.s!==S.season||!L.fehlt||L.geprueft)return;L.geprueft=1;const liq=liquiditaet(finPrognose(true));
  if(liq>=0){L.fehlt=0;news('Die Liga ist zufrieden: Es ist genug Geld da.','good');return;}
  L.sperre=S.season+1;news(`Die Liga ist nicht zufrieden: Es fehlt Geld. Transfersperre in der Saison ${stSaison(S.season+1)}: keine Käufe, keine Leihen, keine Vereinslosen. Verkaufen geht.`,'bad');}
// Saisonende (saison.js seasonEndLauf): Schnitt je Ligaspiel für die Prognose zu Beginn der nächsten Saison
function finanzenSaisonende(){const n=finSpiele();if(n>=RFP.minSpiele)S.finSchnitt=Math.round(finLaufend()/n);}
// Karte auf der Finanzseite; kurz: ohne die Monate (die stehen seit K35c W5c13 im Fenster „Monate“)
function finanzenKarte(kurz){const t=myT(),L=S.lzp||{},v=S.finV||[],p=finPrognose(false);
  const lz=transferSperre()?'<p class="neg"><b>Transfersperre in dieser Saison</b> (Lizenzauflagen nicht erfüllt).</p>':L.s===S.season&&L.fehlt&&!L.geprueft?`<p class="neg"><b>Lizenzauflagen:</b> Es fehlen ${fmt(L.fehlt)} bis zum Ende der nächsten Saison. Nachweis bis zum 31. Mai.</p>`:L.sperre===S.season+1?`<p class="neg">Transfersperre in der nächsten Saison.</p>`:'';
  return`<div class="card"><h3>${kurz?'Prognose und Rahmen':'Monate und Prognose'}</h3>${lz}<p>Kontostand zum Saisonende (Prognose): <b class="${p<0?'neg':''}">${fmt(p)}</b> <span class="dim">(laufender Saldo je Ligaspiel ${fmt(saldoJeSpiel())}${tvRatenAn()?`, ohne TV-Raten, offen noch ${fmt(tvOffen(t))}`:''}, ${(n=>n===0?'keine Ligaspiele mehr':`noch ${nWort(n,'Ligaspiel','Ligaspiele')}`)(restSpiele())})</span></p>
    <p>Gehaltsrahmen des Vorstands: <b>${fmt(gehaltsRahmen(t))}</b>, ausgeschöpft zu <b class="${rahmenAnteil(t)>1?'neg':''}">${Math.round(rahmenAnteil(t)*100)} %</b> · Transferbudget <b>${fmt(transferBudget(t))}</b> <span class="dim">(über ${Math.round(RFP.budget.sperreAb*100)} % gibt der Vorstand keine neuen Gehälter frei, über 100 % sinkt sein Vertrauen)</span></p>
    ${kurz?'':v.length?`<div class="tw"><table><thead><tr><th>Monat</th><th class="num">Einnahmen</th><th class="num">Ausgaben</th><th class="num">Saldo</th><th class="num" title="Kredit aufgenommen (+) oder getilgt (−)">Kredit</th><th class="num">Konto</th></tr></thead><tbody>${v.map(r=>`<tr><td>${esc(monatName(r.mo))}</td><td class="num posv">${fmt(r.ein)}</td><td class="num neg">${fmt(-r.aus)}</td><td class="num ${r.saldo<0?'neg':'posv'}">${fmt(r.saldo)}</td><td class="num">${r.k?fmt(r.k):'–'}${r.inv?`<br><span class="dim" title="Einlage des Investors, nicht im Saldo">+${fmt(r.inv)} Einlage</span>`:''}</td><td class="num">${fmt(r.cash)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="dim">Der erste Monatsbericht kommt am nächsten Monatsersten.</p>'}
    ${(S.kredite||[]).length?`<p>Kredite: ${S.kredite.map(k=>`${fmt(k.rest)} (Rate ${fmt(k.rate)} im Monat)`).join(', ')}</p>`:''}${(S.raten||[]).length?`<p>Ablösen in Raten: ${S.raten.map(r=>`${esc(r.n||'')} noch ${fmt(r.rest)} (Rate ${fmt(r.rate)})`).join(', ')}</p>`:''}${(S.boni||[]).filter(x=>x&&x.my===S.my).length?`<p>Mögliche Boni aus Ablösen: ${S.boni.filter(x=>x&&x.my===S.my).map(x=>{const p=PIX.get(x.pid);return`${esc(p?p.n:'?')} ${esc(mitVerein('an',tn(x.tid)))}: ${esc(bonusText(x))}`;}).join(', ')}</p>`:''}${(S.boniEin||[]).filter(x=>x&&x.my===S.my).length?`<p>Mögliche Boni aus Verkäufen: ${S.boniEin.filter(x=>x&&x.my===S.my).map(x=>{const p=PIX.get(x.pid);return`${esc(p?p.n:'?')} ${esc(mitVerein('von',tn(x.tid)))}: ${esc(fmt(x.b)+' '+bonusKIBedingung(x,x.tid))}`;}).join(', ')}</p>`:''}
    ${verzichtAktiv()?`<p class="dim">Gehaltsverzicht läuft (${Math.round(S.verzicht.anteil*100)} %).</p>`:inNot()?`<div class="row"><button onclick="gehaltsverzicht()"${lzAus('kredit')}>Mannschaft um Gehaltsverzicht bitten</button><span class="dim">${Math.round(RFP.verzicht.anteil*100)} % für drei Monate, Stimmung ${RFP.verzicht.stimmung}, einmal je Saison</span></div>`:''}
    <p class="dim">Lizenzprüfung am 1. März für die nächste Saison. Insolvent ist, wer an zwei Monatsersten nacheinander unter dem Kreditrahmen von ${fmt(-kreditRahmen(t))} steht: ${stufe().goenner?`auf „Leicht“ zahlt ein Gönner die Schulden, kein Punktabzug, aber Vertrauen ${stufe().goennerVertrauen||0}`:`${RFP.insolvenz.punkte} Punkte Abzug`}.</p></div>`;}

// ---------- K23b (§5.2, §5.5e): Computer-Vereine nach denselben Regeln wie du ----------
// Sonstige Einnahmen (Mitglieder, Vermarktung, K23 §3.1) je Ligaspiel für alle Vereine, nach Liga (seit K23c etwa 7 % der Einnahmen)
// Seit K25d: Grundbetrag je Liga plus Mitgliedsbeiträge (Mitglieder × Jahresbeitrag ÷ Ligaspiele), gerundet. Alte Spielstände ohne t.mitglieder: Anteil der Fans.
const mitgliederVon=t=>t&&t.mitglieder!=null?t.mitglieder:Math.round(((t&&t.fans)||0)*RFP.mitglieder.ausFans);
// Alte Spielstände (vor K25d, Prüfung DL1): Mitglieder einmal aus daten/vereine.js im Verhältnis der heutigen zu den Start-Fans, sonst Anteil der Fans. Aufruf nach dem Laden.
function mitgliederUmstellen(){if(!S||!S.teams)return;S.teams.forEach(t=>{if(t.mitglieder!=null)return;const c=VEREINE[t.id];
  t.mitglieder=c&&c.mitglieder!=null&&c.fans>0?Math.round(c.mitglieder*(t.fans||c.fans)/c.fans):Math.round((t.fans||0)*RFP.mitglieder.ausFans);});}
const mitgliedsBeitraege=t=>Math.round(mitgliederVon(t)*RFP.mitglieder.beitrag/(((S.fx&&S.fx[t.lg])||[]).length||(t.lg===3?38:34)));
const sonstigeEinnahmen=t=>(RFP.sonstiges[t.lg]||0)+(t.lg<=3?mitgliedsBeitraege(t):0);
// Verwaltung und Sonstiges (K23c) je Ligaspiel für alle Vereine: Anteil nach Liga an TV, Grundbetrag der Werbung und sonstigen Einnahmen. Für dich zählt der Grundbetrag,
// nicht deine Verträge: Gut verhandeln lohnt sich also.
const verwaltungKosten=t=>Math.round((RF.verwaltung[t.lg]||RF.verwaltung[3])*(tvGeld(t)+sponsorBasis(t)+sonstigeEinnahmen(t)));
// Zuschauer im Heimspiel ohne Würfel (Mitte der Spanne) und zum Richtpreis: so verschiebt die Rechnung für Computer-Vereine keinen Zufallsstrom
// neutral (für Budgets): Form 1,4 Punkte je Spiel und Fanstimmung ohne Wirkung, damit der Rahmen nicht schwankt und im Gleichschritt für beide Läufe gleich bleibt
// frei: ohne Deckel durch die Plätze (Nachfrage, K26b)
function zuschauerErwartung(t,opp,cup,neutral,frei){const Z=RF.zuschauer,ff=Z.formBasis+Z.formJePunkt*(neutral?1.4:formPts(t.id)),of=Z.gegnerBasis+(opp?opp.rep:Z.gegnerOhne)/100*Z.gegnerFaktor,lf=t.lg===1?1:t.lg===2?Z.liga2:Z.liga3;
  return Math.round(Math.min(frei?Infinity:t.cap,t.fans*ff*of*lf*(cup?Z.pokal:1)*(Z.zufallBasis+Z.zufallSpanne/2)*(neutral?1:fanFaktor(t))));}
function kiHeimEinnahmen(t,opp,cup,neutral){const att=zuschauerErwartung(t,opp,cup,neutral);return Math.round(att*richtPreis(t)*zuschauerFaktor(t))+(t.shop?Math.round(att*RF.fanartikel[t.shop]):0)+(t.logen||0)*RF.loge;}
// Je Ligaspiel (ablauf.js): TV, Werbung (ganzer Grundbetrag, bei dir Verträge plus weitere Partner), Sonstiges, im Heimspiel Zuschauer, Fanartikel, Logen,
// minus Gehälter von Kader und Trainerstab, Stadion und Betrieb, Verwaltung (K23c), Jugendarbeit (Stufe der Computer-Vereine). Ersetzt die Pauschale fremdeEinnahmen.
function kiFinanzenSpiel(t,r){if(!t||!aktiv(t))return;const n=(S.fx[t.lg]||[]).length||34,heim=r.h===t.id,opp=heim?(S.teams[r.a]||null):null;
  const ein=tvJeSpiel(t)+sponsorBasis(t)+sonstigeEinnahmen(t)+(heim?kiHeimEinnahmen(t,opp,false):0); /* TV je Spiel, mit Raten 0 (K23h, tvRatenTag) */
  const aus=Math.round((squad(t.id).reduce((s,p)=>s+p.sal,0)+stabGehaelter(t.id))/n)+Math.round(t.cap*RF.betrieb.jePlatz+(t.logen||0)*RF.betrieb.jeLoge)+verwaltungKosten(t)+RF.jugendKosten[RS.nachwuchs.computerStufe]+Math.round((t.bausumme||0)*RB.instandhaltung/n); // Instandhaltung ihrer Bauten (K26c)
  t.cash+=ein-aus;}
// Je Pokalspiel: Rundenprämie für beide, Zuschauer für den Gastgeber (nicht im Finale), Siegprämie im Finale. Bisher bekamen alle Vereine eine Pauschale je Runde.
function kiPokalSpiel(r,runde){[r.h,r.a].forEach(id=>{if(id===S.my||id>=1000)return;const t=S.teams[id];if(!t)return;
  t.cash+=RF.pokalPraemien[runde]+(id===r.h&&runde!==5?kiHeimEinnahmen(t,r.a<1000?S.teams[r.a]:null,true):0)+(runde===5&&winner(r)===id?RF.pokalSieg:0);});}
// Insolvenz der Computer-Vereine (am Monatsersten, Regel wie insolvenzPruefen): zwei Monatserste unter dem negativen Kreditrahmen, Punktabzug, Schuldenschnitt
function kiInsolvenzPruefen(){if(S.phase!=='play')return;const I=RFP.insolvenz;
  S.teams.forEach(t=>{if(t.id===S.my||!aktiv(t))return;if(t.cash+tvHeute(t)>=-kreditRahmen(t)){if(t.fu)t.fu=0;return;}t.fu=(t.fu||0)+1;if(t.fu<I.monate||t.fins===S.season)return;
    const s=insolvenzSaison(t);t.fu=0;t.fins=s;const A=S.abzug||(S.abzug={}),a=A[s]||(A[s]={});a[t.id]=(a[t.id]||0)+I.punkte;t.cash=0; /* nach dem letzten Spieltag Abzug in der neuen Saison (ER1, ES1) */
    news(`Pleite: ${mitVerein('Nom',t.name)} kann die Rechnungen nicht mehr bezahlen. ${I.punkte} Punkte Abzug${s>S.season?' in der neuen Saison':''}. Wer dem Verein Geld geliehen hat, verzichtet darauf.`,'');});}
// Jahresabschluss der Computer-Vereine (K31 §3.3, Lauf 26, vorläufig): Was nach dem Bauen im Sommer über der Rücklage liegt (ueberschuss.ruecklage × erwartete Jahreseinnahmen),
// steckt der Vorstand zum Anteil ueberschuss.anteil in Dinge außerhalb des Kaders: Schulden, Gelände, Nachwuchszentrum, andere Abteilungen. Das Geld verlässt die Ligen.
// Grund: Verkäufe ins Ausland, Europapokal und Pokal bringen Geld, das kein Bedarf ausgibt. Auch mit den Käufen im Ausland (K32 §7) wuchsen die Konten in zehn Saisons
// auf das 3,4-Fache der Jahreseinnahmen (Lauf 26). Ohne Zufall, nicht für deinen Verein (dein Geld verwaltest du selbst).
function kiUeberschuss(){const U=RCV.finanzen.ueberschuss;if(!U||!U.an)return;
  S.teams.forEach(t=>{if(t.id===S.my||!aktiv(t))return;const r=Math.round(erwarteteEinnahmen(t)*U.ruecklage);if(t.cash>r)t.cash-=Math.round((t.cash-r)*U.anteil);});}
// Investoren bei Computer-Vereinen (L4b, 28.11., popolupo, vorläufig, nur mit dem Investor-Schalter): Zum Saisonstart, nach dem Jahresabschluss, bekommt ein Verein der 1. bis 3. Liga
// ohne Investor mit der Chance ki.chance ein Angebot, fest aus dem Seed (kein Zufallsstrom). Mit knapper Kasse (unter ki.knapp × erwartete Jahreseinnahmen) verkauft er 49 %,
// mit mittlerer (unter ki.mittel ×) ki.klein, sonst lehnt er ab und bekommt ki.sperre Saisons kein Angebot. Preis und Fans wie bei deinem Verein. Das Geld kommt nach dem
// Jahresabschluss, reicht also für Sommerfenster und Saison. Ab mitspracheAb will der Investor stärkere Neuzugänge (ki.niveau im Kaderplan, js/computer.js).
function kiInvestorSaison(){const I=RF.investor,K=I&&I.ki;if(!I||!I.an||!K)return;
  S.teams.forEach(t=>{if(t.id===S.my||!aktiv(t)||t.lg>3||t.zweite>=0||t.invA||(t.invSp||0)>S.season)return; /* keine Zweite Mannschaft, die gehört zum Verein */
    if(mix32(hash32(['investorKI',S.seed,S.season,t.id].join('|')),1)/4294967296>=K.chance)return; /* nachgemischt, sonst kamen die Angebote gebündelt (Prüfung GU1, wie FX1) */
    const e=erwarteteEinnahmen(t),a=t.cash<e*K.knapp?I.max:t.cash<e*K.mittel?K.klein:0;if(!a){t.invSp=S.season+K.sperre+1;return;} /* invSp: erste Saison mit neuem Angebot, also sperre Saisons Ruhe (GU3) */
    const geld=investorPreis({wert:I.bewertung*e},a);t.cash+=geld;t.invA=a;t.invS=S.season;fanAnlass(t,'fanD',I.fans*a/I.max);
    if(t.lg<=2)news(`Investor ${mitVerein('bei',t.name)}: ${Math.round(a*100)} % der Anteile für ${fmt(geld)}. Die Mehrheit bleibt beim Verein (50+1-Regel).`,'');});}
// Anspruch eines Computer-Vereins mit mitredendem Investor an Neuzugänge (L4b)
const investorNiveau=t=>t&&t.id!==S.my&&investorRedetMit(t)&&RF.investor.ki?RF.investor.ki.niveau:0;

// ---------- K23g (§5.4, §5.5c): Lizenzprüfung der Computer-Vereine ----------
// Erwarteter Saldo je Ligaspiel nach dem Modell von kiFinanzenSpiel: halb zu Hause, Heimspiel zum Erwartungswert mit neutraler Form
function kiSaldoJeSpiel(t){const n=(S.fx[t.lg]||[]).length||34;
  return tvGeld(t)+sponsorBasis(t)+sonstigeEinnahmen(t)+kiHeimEinnahmen(t,null,false,true)/2-(squad(t.id).reduce((s,p)=>s+p.sal,0)+stabGehaelter(t.id))/n
    -(t.cap*RF.betrieb.jePlatz+(t.logen||0)*RF.betrieb.jeLoge)-verwaltungKosten(t)-RF.jugendKosten[RS.nachwuchs.computerStufe]-(t.bausumme||0)*RB.instandhaltung/n;}
// Liquidität am Ende der nächsten Saison: Konto + Saldo × (restliche Ligaspiele dieser Saison + eine ganze Saison) + Kreditrahmen (wie liquiditaet bei dir). tab: Tabellen je Liga
// Seit Prüfung FK3 mit TV-Raten (Schalter): für die restlichen Spiele dieser Saison die offenen Raten statt TV je Spiel (das Konto hat die gezahlten schon)
function kiLiquiditaet(t,tab){const n=(S.fx[t.lg]||[]).length||34,r=(tab&&tab[t.lg]||table(t.lg)).find(x=>x.id===t.id),rest=Math.max(0,n-(r?r.sp:0));
  return t.cash+kiSaldoJeSpiel(t)*(rest+n)+(tvRatenAn()?tvOffen(t)-tvGeld(t)*rest:0)+kreditRahmen(t);}
// 1. März (nachweis false): Auflagen bei negativer Liquidität (t.lzA = Saison). 31. Mai (nachweis true): mit Auflagen und noch negativ: Transfersperre für die nächste Saison (t.lzSperre).
// Ohne Gespräch und ohne Zufall. Gilt nicht für deinen Verein, der hat seine eigene Prüfung (lizenzPruefung).
function kiLizenzPruefen(nachweis){const tab={},me=S.teams[S.my];LIGEN.forEach(lg=>tab[lg]=table(lg));
  S.teams.forEach(t=>{if(t.id===S.my||!aktiv(t))return;const neg=kiLiquiditaet(t,tab)<0;if(!nachweis){t.lzA=neg?S.season:null;return;}
    const auflage=t.lzA===S.season;t.lzA=null; /* am 31. Mai erledigt, bestanden oder nicht (Prüfung KP1) */if(auflage&&neg){t.lzSperre=S.season+1;if(me&&t.lg===me.lg)news(`Lizenz: ${mitVerein('Nom',t.name)} bekommt eine Transfersperre für die nächste Saison, weil der Verein nicht zeigen konnte, dass genug Geld da ist.`,'');}});}
// Gesperrt in dieser Saison: kein Kauf, keine Leihe, keine Angebote für deine Spieler, kein Mitbieter (computer.js kiMarkt, ablauf.js market, transfers.js konkurrenzKauf)
const kiTransferSperre=t=>!!t&&t.id!==S.my&&t.lzSperre!=null&&t.lzSperre>=S.season; // schon ab dem 31. Mai (Prüfung DF2), sonst kamen im Juni noch Angebote

// ---------- K23d (§5.3, §5.5f): Budgets vom Vorstand ----------
// Erwartete Einnahmen einer Saison ohne Transfers und Prämien: Liga-Modell wie bei den Computer-Vereinen (TV, Sponsor, Sonstiges, Heimspiele zum Erwartungswert)
function erwarteteEinnahmen(t){const n=(S.fx[t.lg]||[]).length||34;return Math.round(n*(tvGeld(t)+sponsorBasis(t)+sonstigeEinnahmen(t))+n/2*kiHeimEinnahmen(t,null,false,true));} // neutrale Form (1,4 Punkte je Spiel), damit der Rahmen nicht von Woche zu Woche schwankt
const gehaltsRahmen=t=>Math.round(erwarteteEinnahmen(t)*RFP.budget.gehaltAnteil*bgGehaltFaktor(t)); // bgGehaltFaktor: zugesagtes Budgetgespräch über den Gehaltsrahmen, nur dein Verein (K28 §5.14)
const gehaltsSumme=t=>squad(t.id).reduce((s,p)=>s+p.sal,0)+stabGehaelter(t.id);
// Anteil am Rahmen (1 = genau ausgeschöpft). Über RFP.budget.sperreAb: keine Käufe (offer, kiMarkt), über 1: Vertrauen sinkt (vorstandWoche)
const rahmenAnteil=t=>gehaltsSumme(t)/Math.max(1,gehaltsRahmen(t));
// Darf ein Verein ein neues Gehalt dazunehmen? Gleiche Regel für dich (offer, Karte „verpflichten“) und Computer-Vereine (kiMarkt): mit dem neuen Gehalt höchstens sperreAb × Rahmen
const rahmenErlaubt=(t,neu)=>gehaltsSumme(t)+(neu||0)<=gehaltsRahmen(t)*RFP.budget.sperreAb;
// Bei deinem Verein verschoben durch das Zielgespräch (K28 §5.2, U12e): hochgepokert mehr, tiefgestapelt weniger
const transferBudget=t=>Math.max(0,Math.round((t.cash-Math.round(erwarteteEinnahmen(t)*RFP.budget.reserve))*(t.id===S.my?zgBudgetFaktor():1)));

// ---------- K23e (§5.5d): Kredit mit Laufzeit, Raten aus Ablösen, Gehaltsverzicht ----------
// Kredit in Tranchen: S.kredite = [{rest, rate, bis}], S.loan bleibt die Summe der Reste (Zinsen und Anzeige wie bisher).
// Kreditflüsse stehen nicht in S.fin, sondern in S.finK = {s, auf, tilg} (Saison), damit Saisonbilanz und Nebenziel „Finanzen“ unberührt bleiben.
function kreditFluss(v){const K=S.finK&&S.finK.s===S.season?S.finK:(S.finK={s:S.season,auf:0,tilg:0});if(v>0)K.auf+=v;else K.tilg+=v;}
const kreditNetto=()=>S.finK&&S.finK.s===S.season?S.finK.auf+S.finK.tilg:0;
// Alter Spielstand oder Kredit ohne Tranche: eine Tranche mit Standardlaufzeit
function kreditAltUebernehmen(){const K=S.kredite||(S.kredite=[]),summe=K.reduce((x,k)=>x+k.rest,0);if((S.loan||0)>summe+1){const a=S.loan-summe,j=RFP.kredit.standard;K.push({rest:a,rate:Math.max(1,Math.ceil(a/(j*12))),bis:absTag(S.tag)+j*365});}}
function kreditAufnehmen(a,jahre){const t=myT(),j=RFP.kredit.jahre.includes(jahre)?jahre:RFP.kredit.standard;kreditAltUebernehmen();
  S.kredite.push({rest:a,rate:Math.max(1,Math.ceil(a/(j*12))),bis:absTag(S.tag)+j*365});S.loan=(S.loan||0)+a;t.cash+=a;kreditFluss(a);}
// Sondertilgung (und Automatik am Saisonende): älteste Tranche zuerst, nur aus dem Guthaben
function kreditTilgen(a){const t=myT();kreditAltUebernehmen();const g=Math.max(0,Math.min(a,S.loan||0,Math.max(0,t.cash)));let rest=g;
  for(const k of S.kredite){if(rest<=0)break;const x=Math.min(rest,k.rest);k.rest-=x;rest-=x;}S.kredite=S.kredite.filter(k=>k.rest>0);S.loan-=g;t.cash-=g;if(g)kreditFluss(-g);return g;}
// Am Monatsersten nach dem Bericht: Tilgung der Tranchen (auch ins Minus, es ist eine Pflicht) und fällige Raten aus Ablösen
function monatsRaten(){const t=myT();kreditAltUebernehmen();let tilg=0;S.kredite.forEach(k=>{const x=Math.min(k.rest,k.rate);k.rest-=x;tilg+=x;});S.kredite=S.kredite.filter(k=>k.rest>0);
  if(tilg){S.loan=Math.max(0,(S.loan||0)-tilg);t.cash-=tilg;kreditFluss(-tilg);}
  (S.raten||[]).forEach(r=>{const x=Math.min(r.rest,r.rate);r.rest-=x;money('Transfers: Raten',-x);});S.raten=(S.raten||[]).filter(r=>r.rest>0);}
// Vereinswechsel (saison.js takeJob): Kredite, Raten, Verzicht, Monatsberichte, Lizenzprüfung, Schnitt und Mäzen gehören dem alten Verein (wie bisher S.loan)
// Vor dem Nachweistag (31. Mai) dieser Saison? Nach Datum, nicht nach Phase: Das Saisonende verschiebt sich mit den Wochen um bis zu drei Tage (Prüfung KQ1).
function lizenzVorNachweis(){const o=k=>((+k.slice(0,2))+5)%12*100+(+k.slice(3));return o(mmtt(S.tag))<o(RFP.nachweisTag);}
function finanzenJobwechsel(){const a=myT();if(a&&S.lzp&&S.lzp.s===S.season&&S.lzp.fehlt>0&&!S.lzp.geprueft&&lizenzVorNachweis())a.lzA=S.season; /* offene Auflage: der alte Verein muss am 31. Mai nachweisen (Prüfung KO2) */if(a&&S.lzp&&S.lzp.sperre!=null&&S.lzp.sperre>=S.season)a.lzSperre=Math.max(a.lzSperre||0,S.lzp.sperre); /* Transfersperre bleibt beim alten Verein (Prüfung KN5) */S.kredite=[];S.raten=[];S.boni=[];S.boniEin=[];S.verzicht=null; /* Boni aus Ablösen (K19i) gehören dem alten Verein */S.finK=null;S.finM=null;S.finV=[];S.finSchnitt=null;S.lzp=null;S.maezen=null;}
// Feste Zahlungen der nächsten m Monate (Tilgung und Raten), für die Prognose
function festeZahlungen(m){let s=0;(S.kredite||[]).forEach(k=>s+=Math.min(k.rest,k.rate*m));(S.raten||[]).forEach(r=>s+=Math.min(r.rest,r.rate*m));return s;}
// Ablöse in Raten (Kauf, aktionen.js offer): Hälfte sofort, Rest mit Aufschlag in Monatsraten. Der Verkäufer bekommt alles sofort.
const ratenGewaehlt=()=>{const e=typeof document!=='undefined'&&document.getElementById('raten');return !!(e&&e.checked);};
const feeJetzt=fee=>ratenGewaehlt()?Math.round(fee*RFP.raten.anzahlung):fee;
function abloeseZahlen(fee,name){const R0=RFP.raten;if(!ratenGewaehlt()){money('Transfers',-fee);return;}const anz=Math.round(fee*R0.anzahlung),rest=Math.round((fee-anz)*(1+R0.aufschlag));
  money('Transfers',-anz);(S.raten=S.raten||[]).push({n:name,rest,rate:Math.ceil(rest/R0.monate)});news(`Ablöse in Raten: ${fmt(anz)} jetzt, dazu ${R0.monate} Monatsraten von ${fmt(Math.ceil(rest/R0.monate))}.`);}
// Gehaltsverzicht (Notmaßnahme): nur bei Kontostand im Minus oder offenen Lizenzauflagen, einmal je Saison
const verzichtAktiv=()=>!!S.verzicht&&S.verzicht.bis>=absTag(S.tag);
const gehaltFaktor=()=>verzichtAktiv()?1-S.verzicht.anteil:1;
const inNot=()=>myT().cash<0||(!!S.lzp&&S.lzp.s===S.season&&S.lzp.fehlt>0&&!S.lzp.geprueft);
function gehaltsverzicht(){if(!darf('kredit'))return;const V=RFP.verzicht;if(S.verzicht&&S.verzicht.s===S.season){toast('In dieser Saison gab es schon einen Gehaltsverzicht.');return;}
  if(!inNot()){toast('Die Spieler sehen keinen Grund für einen Verzicht: Der Verein steht nicht in der Not.');return;}
  S.verzicht={s:S.season,bis:absTag(S.tag)+V.tage,anteil:V.anteil};squad(S.my).forEach(p=>stimmungAendern(p,V.stimmung));
  news(`Gehaltsverzicht: Die Mannschaft verzichtet ${Math.round(V.tage/30)} Monate auf ${Math.round(V.anteil*100)} % der Gehälter. Begeistert ist niemand.`,'bad');save();render();}
