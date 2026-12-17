// Finanzplan (K23 §5.5c, §10, K23a): Monatsbericht, Prognose, Lizenzprüfung mit Auflagen und Transfersperre, Insolvenz mit Punktabzug, eine Saison im Ablauf
// mit der Prüfung „Kontostand nachvollziehbar aus den Buchungen“ (K23 §10). Dazu K23b (11, 12), K23d (13) und K23c (14 bis 18, echte Größenordnungen).
// Aufruf: node tests/finanzen.js. Nur Node.js.
// ACHTUNG: Dieses Skript ist noch nie gelaufen. K23a entstand auf einem Rechner ohne Node.js. Fehler können im Spiel oder im Skript selbst liegen.
const {neueWelt,saisons}=require('./sim');
const probleme=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const VEREIN=6,SEED=4711;
function welt(){const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S;S.my=VEREIN;S.mgr='Test';F.setTarget();F.sponsOffers();if(S.sponsOffers)F.sponsorWaehlen(0);S.lineup=F.bestXI(VEREIN,W.ev('myT()').form);S.phase='play';
  return{W,F,S,ev:W.ev,t:W.ev('myT()')};}
const tagMit=(ev,mmtt)=>{for(let d=0;d<400;d++)if(ev('mmtt')(d)===mmtt)return d;return null;};

// 1. Monatsbericht: Einnahmen und Ausgaben des Monats aus den Buchungen, Zeile in der Monatsliste, Meldung
{const {F,S,ev,t}=welt(),d=tagMit(ev,'09-01');S.fin={'TV-Gelder':1e6,'Gehälter':-8e5};S.finM={s:S.season,mo:'08',fin:{'TV-Gelder':4e5,'Gehälter':-3e5},cash:t.cash};S.tag=d;F.finanzenMonat(d);
  const r=(S.finV||[])[0],n=S.news.find(x=>/Monatsbericht/.test(x.t||x));
  pruef(r&&r.ein===6e5&&r.aus===-5e5&&r.saldo===1e5&&!!n&&S.finM.mo==='09','Monatsbericht: 600.000 € ein, 500.000 € aus, Saldo 100.000 €, neue Zeile und Meldung',r?JSON.stringify(r):'keine Zeile');}

// 2. Prognose: Kontostand + Saldo je Ligaspiel × verbleibende Ligaspiele (vor dem dritten Spiel mit dem Schnitt der letzten Saison)
{const {F,S,ev,t}=welt();S.finSchnitt=100000;const rest=ev('restSpiele')(),p=F.finPrognose(false),p2=F.finPrognose(true);
  pruef(rest>0&&p===Math.round(t.cash+1e5*rest)&&p2===Math.round(p+1e5*S.fx[t.lg].length),'Prognose: Kontostand plus 100.000 € je verbleibendem Ligaspiel, für die Lizenz eine Saison mehr',`${rest} Spiele, ${p}, ${p2}`);}

// 3. Lizenz: Auflagen bei negativer Prognose (Vertrauen −5), Nachweis verfehlt: Transfersperre in der nächsten Saison, Kauf und Leihe gesperrt
{const {F,S,ev,t}=welt();S.finSchnitt=-5e5;t.cash=-1e6;S.trust=50;F.lizenzPruefung();const L=S.lzp,aufl=L.fehlt>0&&S.trust===45;F.lizenzNachweis();const sperre=L.sperre===S.season+1;
  S.season++;const gesperrt=ev('transferSperre')(),p=S.pl.find(x=>x.team===-1)||S.pl.find(x=>x.team>=0&&x.team!==VEREIN),team0=p.team;F.offer(p.id);const kauf=p.team===team0;
  const leih=String(F.ausleihen(S.pl.find(x=>x.team>=0&&x.team!==VEREIN))||'');S.season--;
  pruef(aufl&&sperre&&gesperrt&&kauf&&/Transfersperre/.test(leih),'Lizenz: Auflagen (Vertrauen −5), Nachweis verfehlt, Transfersperre in der nächsten Saison, Kauf und Leihe gesperrt',`fehlt ${L.fehlt}, Sperre ${L.sperre}`);}

// 4. Insolvenz: zweimal nacheinander unter dem negativen Kreditrahmen, 9 Punkte Abzug in der Tabelle, Vertrauen −30, Kontostand 0
{const {F,S,ev,t}=welt(),g=S.teams.find(x=>x.lg===t.lg&&x.id!==VEREIN).id;S.res[t.lg].push([VEREIN,g,2,0,0]);const vor=ev('table')(t.lg).find(r=>r.id===VEREIN).p;
  t.cash=-ev('kreditRahmen')(t)-1e6;S.trust=60;F.insolvenzPruefen();const nachEins=!(S.abzug&&S.abzug[S.season]);F.insolvenzPruefen();const nach=ev('table')(t.lg).find(r=>r.id===VEREIN).p;
  pruef(nachEins&&vor===3&&nach===-6&&S.trust===30&&t.cash===0,'Insolvenz: erst beim zweiten Monatsersten, 9 Punkte Abzug (3 → −6), Vertrauen −30, Kontostand 0',`${vor} → ${nach}, Vertrauen ${S.trust}, Konto ${t.cash}`);}

// 5. Eine Saison im Ablauf: Monatsberichte, und der Kontostand ist aus den Buchungen nachvollziehbar (Summe der Monatssalden = Änderung des Kontostands)
{let erg=null;saisons({n:1,seed:SEED,verein:VEREIN,vorher:(F,W)=>{W.ev('entlassen=function(){}');},beiSaisonende:S=>{const v=S.finV||[];if(!v.length){erg={n:0};return;}
    const start=v[0].cash-v[0].saldo-(v[0].k||0)-(v[0].inv||0),summe=v.reduce((a,r)=>a+r.saldo+(r.k||0)+(r.inv||0),0),diff=Math.abs(v[v.length-1].cash-start-summe),umsatz=v.reduce((a,r)=>a+r.ein-r.aus,0); // k: Kreditflüsse (K23e), inv: Einlage des Investors (L4, Prüfung GS4)
    erg={n:v.length,diff,umsatz,loan:S.loan||0};}});
  pruef(erg&&erg.n>=9&&erg.diff<=Math.max(1000,erg.umsatz*0.001),'Saison: mindestens 9 Monatsberichte, Kontostand gleich Startstand plus Summe der Monatssalden (K23 §10)',
    erg?`${erg.n} Berichte, Abweichung ${Math.round(erg.diff)} € bei ${Math.round(erg.umsatz)} € Umsatz${erg.loan?', Kredit '+erg.loan:''}`:'kein Saisonende');}

// ---------- K23e (§5.5d) ----------
// 6. Kredit mit Laufzeit: Tranche, Tilgung am Monatsersten, Kreditfluss im Bericht, Sondertilgung; alter Kredit ohne Tranche wird übernommen
{const {F,S,ev,t}=welt(),d=tagMit(ev,'10-01');t.cash=10e6;S.loan=0;F.kreditAufnehmen(2.4e6,2);const rate=S.kredite[0].rate;S.finM={s:S.season,mo:'09',fin:Object.assign({},S.fin),cash:t.cash,k:0};S.tag=d;
  const c0=t.cash;F.finanzenMonat(d);const row=S.finV[S.finV.length-1],nachRate=S.loan,cashNach=t.cash;F.kreditTilgen(1e6);
  const w2=welt();w2.S.loan=1e6;w2.F.kreditTilgen(0);const alt=(w2.S.kredite||[]).length===1&&w2.S.kredite[0].rest===1e6;
  pruef(rate===100000&&row.k===2.4e6&&nachRate===2.3e6&&cashNach===c0-1e5&&S.loan===1.3e6&&alt,'Kredit: 2,4 Mio. über 2 Jahre = 100.000 € im Monat, Aufnahme im Bericht, Tilgung am Monatsersten, Sondertilgung, alter Kredit wird Tranche',
    `Rate ${rate}, k ${row.k}, Kredit ${nachRate} → ${S.loan}`);}

// 7. Ablöse in Raten: Hälfte sofort, Rest mit 5 % Aufschlag in 12 Raten, Rate am Monatsersten gebucht
{const {F,S,ev,W}=welt(),d=tagMit(ev,'11-01'),doc=W.ev('document'),el=doc.getElementById('raten');el.checked=true;const f0=S.fin['Transfers']||0;F.abloeseZahlen(4e6,'Testspieler');el.checked=false;
  const sofort=f0-(S.fin['Transfers']||0),r=S.raten[0];S.finM={s:S.season,mo:'10',fin:Object.assign({},S.fin),cash:W.ev('myT()').cash,k:0};S.tag=d;F.finanzenMonat(d);
  pruef(sofort===2e6&&r&&r.rest===Math.round(2e6*1.05)-Math.ceil(2.1e6/12)&&S.fin['Transfers: Raten']===-Math.ceil(2.1e6/12),'Raten: 2 Mio. sofort, 2,1 Mio. in 12 Raten, erste Rate am Monatsersten',`sofort ${sofort}, Rest ${r&&r.rest}`);}

// 8. Gehaltsverzicht: nur in der Not, 15 % weniger Gehalt, Stimmung −10, einmal je Saison
{const {F,S,ev,t}=welt(),p=ev('squad')(VEREIN)[0];p.st=50;t.cash=1e6;F.gehaltsverzicht();const ohneNot=!S.verzicht;t.cash=-1e5;F.gehaltsverzicht();const mit=!!S.verzicht&&ev('gehaltFaktor')()===0.85&&ev('stimmung')(p)===40;
  const bis=S.verzicht.bis;S.verzicht.bis=0;F.gehaltsverzicht();const nurEinmal=S.verzicht.bis===0;S.verzicht.bis=bis;
  pruef(ohneNot&&mit&&nurEinmal,'Gehaltsverzicht: ohne Not abgelehnt, in der Not 15 % weniger Gehalt und Stimmung −10, nur einmal je Saison');}

// 9. Mäzen: nur in der Not; angenommen bringt Geld, danach mischt sich auch ein Präsident ohne Ehrgeiz ein
{const {F,S,ev,t}=welt(),A=ev('AUSLOESER');t.cash=1e6;const ohne=A.maezen();t.cash=-1e5;const mit=A.maezen();const g0=S.fin['Ereignisse']||0;F.kartenEntscheiden({id:'maezen',tag:S.tag,s:S.season,b:{},text:''},0,false);
  pruef(ohne===null&&!!mit&&(S.fin['Ereignisse']||0)-g0===ev('kartenGeld')(1500000)&&S.maezen===S.season,'Mäzen: nur in der Not, 1,5 Mio. €, danach mischt sich der Präsident ein',`Geld ${(S.fin['Ereignisse']||0)-g0}, Merker ${S.maezen}`);}

// L4. Investor (K23 §5.7, 28.11., noch nie gelaufen): ohne Schalter nicht im Mischen der Karten; Auslöser erst ab dem 5. Ligaspiel und nur ohne Investor; Preis aus der Bewertung im Text;
//     49 % bringen das Geld unter „Investor“, Entscheidungen −10, Mitsprache; mehr als 49 % gibt es nicht (50+1); das Nebenziel Finanzen zählt das Geld nicht; 20 % ohne Mitsprache
{const {F,S,ev,t}=welt(),A=ev('AUSLOESER'),I=ev('RF').investor,RVv=ev('RV'),c=ev('karteVon')('investor'),an=ev('kartenSchalterAn'),preis=ev('investorPreis'),redet=ev('investorRedetMit');
  const aus=!an(c);I.an=true;const ein=an(c),frueh=A.investor()===null,pa=RVv.platzAbSpieltag;RVv.platzAbSpieltag=0;
  const b=A.investor(),bew=!!b&&b.wert===Math.round(I.bewertung*F.erwarteteEinnahmen(t)),p49=preis(b,0.49),txt=ev('kartenText')(c.texte[0],b).includes(ev('fmt')(p49));
  t.fanD=0;S.fin={};const c0=t.cash;F.kartenEntscheiden({id:'investor',tag:S.tag,s:S.season,b,text:''},0,false);
  const geld=t.cash-c0===p49&&S.fin['Investor']===p49&&p49>0,fans=Math.abs(t.fanD-I.fans)<0.051,mit=redet(t)&&t.invA===0.49&&t.invS===S.season,nochmal=A.investor()===null;
  F.kartenWirkung({art:'investor',wert:0.2},b,c);const max=t.invA===0.49&&S.fin['Investor']===p49;
  S.fin['Gehälter']=(S.fin['Gehälter']||0)-1e6;const ziel=p49>1e6&&F.nebenzielStand({k:'finanzen'},true)==='verfehlt'; // mit dem Investor wäre der Saldo positiv
  const w2=welt(),t2=w2.t;w2.ev('RF').investor.an=true;t2.fanD=0;w2.F.kartenWirkung({art:'investor',wert:0.2},b,c);const klein=t2.invA===0.2&&!w2.ev('investorRedetMit')(t2)&&Math.abs(t2.fanD-I.fans*0.2/0.49)<0.051;
  RVv.platzAbSpieltag=pa;I.an=false;
  pruef(aus&&ein&&frueh&&bew&&txt&&geld&&fans&&mit&&nochmal&&max&&ziel&&klein,'Investor: nur mit Schalter, ab dem 5. Ligaspiel, Preis aus der Bewertung, 49 % mit Geld, Fans −10 und Mitsprache, höchstens 49 %, nicht im Nebenziel, 20 % ohne Mitsprache',
    `Schalter ${aus}/${ein}, früh ${frueh}, Bewertung ${bew}, Text ${txt}, Geld ${geld} (${p49}), Fans ${t.fanD}, Mitsprache ${mit}, einmal ${nochmal}, 50+1 ${max}, Nebenziel ${ziel}, 20 % ${klein}`);}
// L4b. Investoren bei Computer-Vereinen (K23 §5.7, 28.11., noch nie gelaufen): ohne Schalter nichts; mit Schalter (Chance hier 1) verkauft eine knappe Kasse 49 %, eine mittlere 20 %,
//      eine volle lehnt ab und hat Ruhe; Geld nach der Bewertung, Fans anteilig; nie dein Verein, keine Zweite Mannschaft; ab 25 % rechnet der Kaderplan mit mehr Niveau;
//      mit der echten Chance fest aus dem Seed (zweimal dasselbe Ergebnis)
{const {F,S,ev,t}=welt(),I=ev('RF').investor,K=I.ki,E=F.erwarteteEinnahmen,preis=ev('investorPreis'),inv=ev('kiInvestorSaison');
  const L=S.teams.filter(x=>x.id!==S.my&&x.lg<=3&&!(x.zweite>=0)),[a,b,c]=L,z=S.teams.find(x=>x.zweite>=0&&x.lg<=3);
  a.cash=Math.round(E(a)*K.knapp/2);b.cash=Math.round(E(b)*(K.knapp+K.mittel)/2);c.cash=Math.round(E(c)*K.mittel*2);t.cash=0;if(z)z.cash=0;
  const k0=[a,b,c].map(x=>x.cash),np0=ev('kaderplan')(a).niveau;
  inv();const aus=S.teams.every(x=>!x.invA&&!x.invSp);
  I.an=true;const ch=K.chance;K.chance=1;[a,b,c].forEach(x=>{x.fanD=0;});inv();K.chance=ch;
  const knapp=a.invA===I.max&&a.cash-k0[0]===preis({wert:I.bewertung*E(a)},I.max)&&Math.abs(a.fanD-I.fans)<0.051&&a.invS===S.season,
    mittel=b.invA===K.klein&&b.cash-k0[1]===preis({wert:I.bewertung*E(b)},K.klein)&&!ev('investorRedetMit')(b),
    voll=!c.invA&&c.cash===k0[2]&&c.invSp===S.season+K.sperre+1,
    nieDu=!t.invA&&!t.invSp,nieZweite=!z||(!z.invA&&!z.invSp),
    niveau=ev('kaderplan')(a).niveau-np0===K.niveau&&ev('investorNiveau')(b)===0;
  // zweimal von vorn mit Chance 0,3 (damit es sicher Angebote gibt, Prüfung GU2): dieselben Vereine, verstreut statt gebündelt (GU1)
  const lauf=()=>{const w=welt(),J=w.ev('RF').investor;J.an=true;J.ki.chance=0.3;w.ev('kiInvestorSaison')();return w.S.teams.filter(x=>x.invA||x.invSp).map(x=>x.id).join();},l1=lauf(),
    nL=w0=>w0.S.teams.filter(x=>x.id!==w0.S.my&&x.lg<=3&&!(x.zweite>=0)).length,anzahl=l1?l1.split(',').length:0,fest=l1!==''&&l1===lauf()&&anzahl<nL(welt())*0.6;
  I.an=false;
  pruef(aus&&knapp&&mittel&&voll&&nieDu&&nieZweite&&niveau&&fest,'Investoren bei Computer-Vereinen: nur mit Schalter, knappe Kasse 49 %, mittlere 20 %, volle lehnt ab, nie dein Verein oder eine Zweite, Mitsprache hebt das Niveau, fest aus dem Seed',
    `ohne Schalter ${aus}, knapp ${knapp} (${a.invA}), mittel ${mittel} (${b.invA}), voll ${voll}, dein Verein ${nieDu}, Zweite ${nieZweite}${z?'':' (keine im Spiel)'}, Niveau ${niveau}, fest ${fest} (${anzahl} Vereine mit Chance 0,3: ${l1||'kein Angebot'})`);}

// 10. Vereinswechsel (takeJob): Kredite, Raten, Lizenzprüfung und Marketing des alten Vereins gehen nicht mit, der neue Verein zahlt nichts davon
{const {F,S,ev,t}=welt(),alt=t;F.kreditAufnehmen(2e6,3);(S.raten=S.raten||[]).push({n:'Test',rest:600000,rate:50000});S.lzp={s:S.season,fehlt:1,sperre:S.season};ev('mkS')().ww=99;
  const neu=S.teams.find(x=>x.lg===1&&x.id!==S.my).id;F.takeJob(neu);const c0=ev('myT()').cash;F.monatsRaten();const c1=ev('myT()').cash;
  pruef(S.my===neu&&(S.kredite||[]).length===0&&(S.raten||[]).length===0&&!ev('transferSperre')()&&ev('mkS')().ww!==99&&c1===c0,'Vereinswechsel: keine Kredite, Raten, Sperre oder Marketingwerte vom alten Verein',`Kredite ${(S.kredite||[]).length}, Raten ${(S.raten||[]).length}, Werbewert ${ev('mkS')().ww}, Kasse ${c0} → ${c1}`);}

// 11. K23b: Computer-Verein je Ligaspiel nach dem Modell (auswärts TV + Werbung + Sonstiges − Gehälter − Betrieb − Verwaltung (K23c) − Jugend, zu Hause dazu die Zuschauer), keine Pauschale mehr
{const {F,S,ev}=welt(),RF=ev('RF'),t=S.teams.find(x=>x.lg===3&&x.id!==S.my),o=S.teams.find(x=>x.lg===3&&x.id!==S.my&&x.id!==t.id),n=S.fx[3].length;
  const soll=ev('tvGeld')(t)+ev('sponsorBasis')(t)+ev('sonstigeEinnahmen')(t)-Math.round((ev('squad')(t.id).reduce((a,p)=>a+p.sal,0)+ev('stabGehaelter')(t.id))/n)-Math.round(t.cap*RF.betrieb.jePlatz+(t.logen||0)*RF.betrieb.jeLoge)-ev('verwaltungKosten')(t)-RF.jugendKosten[ev('RS').nachwuchs.computerStufe];
  let c=t.cash;F.kiFinanzenSpiel(t,{h:o.id,a:t.id});const aus=t.cash-c;c=t.cash;F.kiFinanzenSpiel(t,{h:t.id,a:o.id});const heim=t.cash-c;
  pruef(aus===soll&&heim-aus===ev('kiHeimEinnahmen')(t,o,false)&&heim>aus,'K23b: Computer-Verein bucht Einnahmen und Ausgaben je Spiel, zu Hause mit Zuschauern',`auswärts ${aus} (Soll ${soll}), zu Hause ${heim}`);}

// 12. K23b: Insolvenz eines Computer-Vereins nach zwei Monatsersten unter dem Kreditrahmen: 9 Punkte Abzug, Konto auf 0
{const {F,S,ev}=welt(),t=S.teams.find(x=>x.lg===2&&x.id!==S.my);t.cash=-ev('kreditRahmen')(t)-1;F.kiInsolvenzPruefen();const nachEinem=(S.abzug&&S.abzug[S.season]||{})[t.id]||0;t.cash=-ev('kreditRahmen')(t)-1;F.kiInsolvenzPruefen();
  pruef(nachEinem===0&&S.abzug[S.season][t.id]===9&&t.cash===0,'K23b: Insolvenz eines Computer-Vereins mit Punktabzug und Schuldenschnitt',`Abzug ${S.abzug&&S.abzug[S.season]&&S.abzug[S.season][t.id]}, Konto ${t.cash}`);}

// Prüfung ER1, ES1: Nach dem letzten Spieltag der Liga (Relegation läuft noch) kommt die Insolvenz eines Computer-Vereins wie sonst, aber der Abzug gilt für die neue Saison:
//       nichts in der laufenden Tabelle, 9 Punkte in S.abzug der nächsten Saison, Schuldenschnitt und Zähler sofort (kein eingefrorener Zähler bei einem Abstieg in die Regionalliga)
{const {F,S,ev}=welt(),t=S.teams.find(x=>x.lg===3&&!(x.zweite>=0)&&x.id!==S.my),lg=t.lg,r0=S.res[lg].slice(),n=S.fx[lg].reduce((s,md)=>s+md.length,0),[h,a]=S.fx[lg][0][0];
  while(S.res[lg].length<n)S.res[lg].push([h,a,0,0,0]);t.cash=-ev('kreditRahmen')(t)-1;F.kiInsolvenzPruefen();t.cash=-ev('kreditRahmen')(t)-1;F.kiInsolvenzPruefen();S.res[lg]=r0;
  const jetzt=((S.abzug||{})[S.season]||{})[t.id]||0,neu=((S.abzug||{})[S.season+1]||{})[t.id]||0,sofort=t.fu===0&&t.cash===0&&t.fins===S.season+1;
  pruef(jetzt===0&&neu===9&&sofort,'Insolvenz nach dem letzten Spieltag: Abzug in der neuen Saison, Schuldenschnitt sofort (ER1, ES1)',`laufende Saison ${jetzt}, neue Saison ${neu}, Zähler ${t.fu}, Konto ${t.cash}`);}

// Prüfung ET1, ET5: derselbe Fall für deinen Verein. Der Abzug geht in die nächste Saison, die Sperre steht auch am Verein (t.fins), damit nach einem Jobwechsel
//       keine zweite Insolvenz in derselben Saison kommt.
{const {F,S,ev,t}=welt(),lg=t.lg,r0=S.res[lg].slice(),n=S.fx[lg].reduce((s,md)=>s+md.length,0),[h,a]=S.fx[lg][0][0];while(S.res[lg].length<n)S.res[lg].push([h,a,0,0,0]);
  t.cash=-ev('kreditRahmen')(t)-1e6;S.trust=60;F.insolvenzPruefen();F.insolvenzPruefen();S.res[lg]=r0;
  const jetzt=((S.abzug||{})[S.season]||{})[S.my]||0,neu=((S.abzug||{})[S.season+1]||{})[S.my]||0,sperre=S.lzp.ins===S.season+1&&t.fins===S.season+1;
  pruef(jetzt===0&&neu===9&&sperre&&S.trust===30,'Insolvenz deines Vereins nach dem letzten Spieltag: Abzug in der neuen Saison, Sperre auch am Verein (ET1)',`laufende Saison ${jetzt}, neue Saison ${neu}, ins ${S.lzp.ins}, fins ${t.fins}, Vertrauen ${S.trust}`);
  /* Prüfung EU3: Die Sperre wirkt nach einem Jobwechsel (S.lzp gelöscht) in der neuen Saison weiter: keine zweite Insolvenz, 9 statt 18 Punkte. EU2: Zähler am Verein (t.fu) */
  F.finanzenJobwechsel();S.season++;t.cash=-ev('kreditRahmen')(t)-1e6;F.insolvenzPruefen();const fu1=t.fu;F.insolvenzPruefen();const zweite=((S.abzug||{})[S.season]||{})[S.my]||0;S.season--;
  pruef(zweite===9&&fu1===1,'Insolvenz: nach Jobwechsel keine zweite in derselben Saison, Zähler am Verein (EU2, EU3)',`Abzug in der Saison ${zweite}, Zähler nach dem ersten Monatsersten ${fu1}`);}

// Prüfung EW5: alter Spielstand mit S.lzp.unter=1 und t.fu=0. Der Zähler wird übernommen, der nächste Monatserste unter dem Rahmen bringt die Insolvenz (EV1).
{const {F,S,ev,t}=welt();S.lzp={unter:1};t.fu=0;t.cash=-ev('kreditRahmen')(t)-1e6;F.insolvenzPruefen();const ab=((S.abzug||{})[S.season]||{})[S.my]||0;
  pruef(ab===9&&S.lzp.unter===undefined,'Alter Spielstand: Insolvenz-Zähler aus S.lzp.unter übernommen (EV1)',`Abzug ${ab}, unter ${S.lzp.unter}`);}

// Prüfung EW5: Ein Vereinswechsel räumt die Trainingslager der Saison, auch ein gebuchtes künftiges (EV7, EW1).
//   Prüfung EX6: auch ein schon beendetes Lager dieser Saison; ein Lager einer früheren Saison bleibt stehen.
{const {F,S,ev}=welt();S.lager=[{ort:'heimat',von:1,bis:3,saison:S.season-1,kosten:0,tag:0,koller:0}];F.lagerBuchenLauf('heimat',S.tag-10,5);F.lagerBuchenLauf('heimat',S.tag+5,5);
  const neu=S.teams.find(x=>x.lg===1&&x.id!==S.my).id;F.takeJob(neu);const L=S.lager||[];
  pruef(L.length===1&&L[0].saison===S.season-1&&ev('lagerAktiv')(S.tag+6)===null,'Vereinswechsel räumt die Trainingslager der Saison, beendete und künftige; frühere Saisons bleiben (EV7, EW1, EX6)',
    `Lager danach ${L.length}: ${L.map(l=>l.saison+'/'+l.bis).join(', ')}`);}

// 13. K23d: Gehaltsrahmen = gehaltAnteil (seit K23c 75 %) der erwarteten Einnahmen, Anteil steigt mit den Gehältern, Transferbudget = Konto über 10 % Reserve, über 110 % kauft niemand
{const {F,S,ev,t}=welt(),B=ev('RFP').budget,E=ev('erwarteteEinnahmen')(t),r0=ev('rahmenAnteil')(t);ev('squad')(S.my).forEach(p=>{p.sal*=5;});const r1=ev('rahmenAnteil')(t);t.cash=E;
  pruef(ev('gehaltsRahmen')(t)===Math.round(E*B.gehaltAnteil)&&r1>r0*4&&r1>B.sperreAb&&ev('transferBudget')(t)===E-Math.round(E*B.reserve),'K23d: Gehaltsrahmen, Anteil und Transferbudget',`Rahmen ${ev('gehaltsRahmen')(t)}, Anteil ${r0.toFixed(2)} → ${r1.toFixed(2)}, Budget ${ev('transferBudget')(t)}`);}

// 14. K23c: TV-Gelder nach dem Säulenmodell: Töpfe je Liga voll verteilt, oben mehr als unten, 3. Liga gleich, je Ligaspiel ein Teil des Saisonbetrags
{const {S,ev}=welt(),T=ev('RF').tv,b=ev('tvSaisonBetrag'),rang=ev('tvRang'),summe=lg=>S.teams.filter(x=>x.lg===lg).reduce((a,x)=>a+b(x),0);
  const l1=S.teams.filter(x=>x.lg===1).sort((x,y)=>rang(x)-rang(y)),l3=S.teams.filter(x=>x.lg===3),n1=S.fx[1].length;
  const ok=[1,2,3].every(lg=>Math.abs(summe(lg)-T.topf[lg])<=20)&&b(l1[0])>b(l1[l1.length-1])*1.5&&l3.every(x=>b(x)===b(l3[0]))&&Math.abs(ev('tvGeld')(l1[0])*n1-b(l1[0]))<=n1;
  pruef(ok,'K23c: TV-Gelder nach dem Säulenmodell',`1. Liga ${Math.round(summe(1)/1e6)} Mio. (${Math.round(b(l1[0])/1e6)} bis ${Math.round(b(l1[l1.length-1])/1e6)}), 2. Liga ${Math.round(summe(2)/1e6)} Mio., 3. Liga je ${Math.round(b(l3[0])/1e5)/10} Mio.`);}

// 15. K23c: Fünfjahreswertung: Punkte der Saison aus dem Gesamtplatz, ein Absteiger mit guter Wertung bekommt in der 2. Liga das meiste TV-Geld
{const {F,S,ev}=welt(),a=S.teams.filter(x=>x.lg===1).sort((x,y)=>y.rep-x.rep)[0],z=S.teams.find(x=>x.lg===2);
  S.teams.forEach(x=>{if(x.lg<=3)x.lastPos=1;});z.lastPos=3;F.tvWertungEintragen();
  const n=S.teams.filter(x=>x.lg<=3).length,pa=a.tvw[0],pz=z.tvw[0];a.lg=2;
  const v=ev('tvSaisonBetrag')(a),rest=S.teams.filter(x=>x.lg===2&&x.id!==a.id).map(x=>ev('tvSaisonBetrag')(x));
  pruef(pa===n&&pz===n-20&&ev('tvRang')(a)===1&&rest.every(x=>v>x),'K23c: Fünfjahreswertung, ein Absteiger bekommt in der 2. Liga das meiste TV-Geld',`Punkte ${pa} und ${pz}, Rang ${ev('tvRang')(a)}, ${Math.round(v/1e6)} gegen höchstens ${Math.round(Math.max(...rest)/1e6)} Mio.`);}

// 16. K23c: Je Ligaspiel bucht dein Verein Verwaltung und weitere Sponsoren, beide zählen in der Prognose (laufend)
{const {F,S,ev,t}=welt();let m=null;S.fx[t.lg].some(md=>md.some(([h,a])=>{if(a===S.my){m={h,a,hg:1,ag:1,lg:t.lg};return true;}return false;}));
  const v0=S.fin['Verwaltung']||0,w0=S.fin['Weitere Sponsoren']||0;F.finanzenLiga(m);const v=(S.fin['Verwaltung']||0)-v0,w=(S.fin['Weitere Sponsoren']||0)-w0,L=ev('RFP').laufend;
  pruef(v===-ev('verwaltungKosten')(t)&&v<0&&w===Math.round(ev('sponsorBasis')(t)*ev('RF').werbung.partner)&&w>0&&L.includes('Verwaltung')&&L.includes('Weitere Sponsoren'),'K23c: Verwaltung und weitere Sponsoren je Ligaspiel',`Verwaltung ${v}, weitere Sponsoren ${w}`);}

// 17. K23c: Alte Spielstände: Gehälter einmal auf die neue Kurve umgerechnet, im gleichen Verhältnis zur Kurve wie vorher, ein zweiter Aufruf ändert nichts
{const {F,S,ev}=welt(),A=ev('RP').gehaltAlt,alt=s=>A.basis*Math.exp(A.steigung*(s-A.mitte)),kurve=ev('salaryFor'),p=S.pl.find(x=>x.team>=0&&x.str>=80),q=S.pl.find(x=>x.team>=0&&x.str<=62);
  p.sal=Math.round(alt(p.str)*1.2/1000)*1000;q.sal=Math.round(alt(q.str)/1000)*1000;p.wech={nach:S.my,sal:Math.round(alt(p.str)/1000)*1000};
  const t=ev('myT()'),SA=ev('RF').sponsorAlt,brustAlt=Math.round(t.rep*t.rep*SA.liga[t.lg]*SA.anteil.brust),brustNeu=ev('sponsorBasis')(t)*ev('RF').werbung.anteil.brust;if(S.spons)S.spons.base=brustAlt;
  delete S.k23c;F.k23cUmstellen();const sp=p.sal;F.k23cUmstellen();const vertrag=!S.spons||Math.abs(S.spons.base-brustNeu)<=2000;
  pruef(S.k23c===1&&Math.abs(p.sal/kurve(p.str)-1.2)<0.01&&Math.abs(q.sal-kurve(q.str))<=2000&&p.sal===sp&&Math.abs(p.wech.sal-kurve(p.str))<=2000&&vertrag,'K23c: Gehälter, vorgemerkte Wechsel und Werbeverträge alter Spielstände einmal umgerechnet',
    `${p.n}: ${p.sal} (Kurve ${kurve(p.str)}), Wechsel ${p.wech.sal}, ${q.n}: ${q.sal} (Kurve ${kurve(q.str)}), Brust ${S.spons&&S.spons.base} (Soll ${Math.round(brustNeu)})`);}

// 18. K23c: Größenordnungen in der neuen Welt: Gehälter je Liga, Kaderwerte, Startkonto und Kreditrahmen wachsen mit dem Ansehen (Grenzen grob, Modellrechnung K23 §5.6b)
{const {S,ev}=welt(),sq=ev('squad'),val=ev('value'),kr=ev('kreditRahmen'),lg=l=>S.teams.filter(x=>x.lg===l),schnitt=(l,f)=>lg(l).reduce((a,x)=>a+sq(x.id).reduce((b,p)=>b+f(p),0),0)/lg(l).length;
  const g=[1,2,3].map(l=>schnitt(l,p=>p.sal)),w1=schnitt(1,val),w3=schnitt(3,val),reich=lg(1).sort((a,b)=>b.rep-a.rep)[0],arm=lg(3).sort((a,b)=>a.rep-b.rep)[0];
  pruef(g[0]>40e6&&g[0]<120e6&&g[1]>8e6&&g[1]<30e6&&g[2]>3e6&&g[2]<12e6&&w1>w3*8&&reich.cash>arm.cash*10&&kr(reich)>kr(arm)*3,'K23c: Größenordnungen (Gehälter, Kaderwerte, Startkonto, Kreditrahmen)',
    `Gehälter je Verein ${g.map(x=>Math.round(x/1e5)/10).join(' / ')} Mio., Kaderwert 1. Liga ${Math.round(w1/1e6)}, 3. Liga ${Math.round(w3/1e6)} Mio., Konto ${Math.round(reich.cash/1e6)} gegen ${Math.round(arm.cash/1e5)/10} Mio., Kreditrahmen ${Math.round(kr(reich)/1e6)} gegen ${Math.round(kr(arm)/1e6)} Mio.`);}

// 19. K23g: Lizenzprüfung der Computer-Vereine: am 1. März Auflagen bei negativer Liquidität, am 31. Mai noch negativ → Transfersperre für die nächste Saison;
//     ein Verein mit Geld bleibt frei, dein Verein wird hier nicht geprüft
{const {F,S,ev,t}=welt(),arm=S.teams.find(x=>x.lg===2&&x.id!==S.my),reich=S.teams.find(x=>x.lg===2&&x.id!==S.my&&x.id!==arm.id);
  arm.cash=-1e9;reich.cash=1e9;t.cash=-1e9;F.kiLizenzPruefen(false);const aufl=arm.lzA===S.season&&reich.lzA==null&&t.lzA==null;F.kiLizenzPruefen(true);
  const gesperrt=arm.lzSperre===S.season+1&&reich.lzSperre==null;S.season++;const jetzt=ev('kiTransferSperre')(arm)&&!ev('kiTransferSperre')(reich)&&!ev('kiTransferSperre')(t);S.season--;
  pruef(aufl&&gesperrt&&jetzt,'K23g: Lizenzprüfung der Computer-Vereine mit Auflagen und Transfersperre',`Auflagen ${aufl}, Sperre ${gesperrt}, nächste Saison gesperrt ${jetzt}`);}

// 20. K25d: Mitglieder aus daten/vereine.js, Beiträge in den sonstigen Einnahmen (Bayern etwa 26 Mio. € je Saison), Schnitt der 1. Liga wie vorher etwa 300.000 € je Ligaspiel,
//     Mitgliederaktion +2 %
{const {F,S,ev,t}=welt(),M=ev('RFP').mitglieder,so=ev('sonstigeEinnahmen'),fcb=S.teams.find(x=>x.sh==='FCB'||x.name==='FC Bayern München'),n1=S.fx[1].length;
  const l1=S.teams.filter(x=>x.lg===1),schnitt=l1.reduce((a,x)=>a+so(x),0)/l1.length,b=fcb?so(fcb)-ev('RFP').sonstiges[1]:0;
  const m0=t.mitglieder;t.cash=1e8;F.kampagneStarten('mitglieder');const m1=t.mitglieder;S.mk.k.mitglieder.bis=-1;F.kampagneStarten('mitglieder');const einmal=t.mitglieder===m1; // DL3
  delete fcb.mitglieder;fcb.fans=Math.round(fcb.fans*1.1);F.mitgliederUmstellen();const alt=fcb.mitglieder===Math.round(432000*1.1); // DL1: alter Spielstand
  pruef(!!fcb&&Math.abs(b-Math.round(432000*M.beitrag/n1))<=1&&schnitt>270000&&schnitt<330000&&m0>0&&m1===Math.round(m0*1.02)&&einmal&&alt,'K25d: Mitglieder, Beiträge, Schnitt der Liga, Mitgliederaktion einmal je Saison, alte Spielstände',
    `Bayern ${fcb&&fcb.mitglieder} Mitglieder nach der Umrechnung, Beiträge je Spiel ${b}, Schnitt 1. Liga ${Math.round(schnitt)}, dein Verein ${m0} → ${m1}, einmal ${einmal}`);}

// K23h. TV-Gelder in vier Raten (K23 §4), nur mit Schalter RF.tv.raten.an: aus wie bisher je Spiel und kein Geld an Ratentagen; an je Spiel nichts, am Ratentag ein Viertel
//       des Saisonbetrags an jeden aktiven Verein (deiner seit Prüfung FK3 mit Buchung „TV-Raten“), an anderen Tagen nichts. Übers Jahr gleich viel wie je Spiel.
//       FK3: „TV-Raten“ zählt nicht im Saldo je Ligaspiel; die Prognosen setzen die offenen Raten an, die heutige nur, solange sie nicht gezahlt ist; ausgeschaltet 0.
{const {F,S,ev,t}=welt(),R0=ev('RF').tv.raten,d=tagMit(ev,R0.tage[0]),k=S.teams.find(x=>x.id!==S.my&&ev('aktiv')(x)),je=ev('tvJeSpiel'),bt=ev('tvSaisonBetrag');
  const aus=!R0.an&&je(t)===ev('tvGeld')(t);let c0=k.cash;F.tvRatenTag(d);const ausTag=k.cash===c0;
  R0.an=true;const anSpiel=je(t)===0&&je(k)===0;c0=k.cash;const f0=S.fin['TV-Raten']||0;F.tvRatenTag(d);const rate=k.cash===c0+Math.round(bt(k)/R0.tage.length)&&(S.fin['TV-Raten']||0)===f0+Math.round(bt(t)/R0.tage.length);
  c0=k.cash;F.tvRatenTag(d+1);const sonst=k.cash===c0;R0.an=false;
  const summe=Math.abs(R0.tage.length*Math.round(bt(t)/R0.tage.length)-ev('tvGeld')(t)*((S.fx[t.lg]||[]).length))<=R0.tage.length+(S.fx[t.lg]||[]).length;
  const lauf=!ev('RFP').laufend.includes('TV-Raten');R0.an=true;S.tag=d;delete S.tvRT;const q=Math.round(bt(t)/R0.tage.length),offen=F.tvRatenOffen()===R0.tage.length&&ev('tvOffen')(t)===R0.tage.length*q;
  F.tvRatenTag(d);const bezahlt=F.tvRatenOffen()===R0.tage.length-1;R0.an=false;const ausOffen=ev('tvOffen')(t)===0;
  pruef(aus&&ausTag&&anSpiel&&rate&&sonst&&summe&&lauf&&offen&&bezahlt&&ausOffen,'TV-Gelder in vier Raten: nur mit Schalter, ein Viertel am Ratentag, sonst nichts, übers Jahr gleich viel, offene Raten in der Prognose',
    `aus ${aus}/${ausTag}, an ${anSpiel}/${rate}/${sonst}, Summe ${summe}, nicht laufend ${lauf}, offen ${offen}, nach der Zahlung ${bezahlt}, aus ${ausOffen}`);}

// Prüfung FL2, FL7: Die TV-Rate wird nach dem Monatsbericht gebucht (taeglichLauf), die Insolvenzprüfungen zählen die heute fällige Rate mit (tvHeute), gezahlt oder
//       mit Schalter aus nicht mehr.
{const {F,S,ev,t}=welt(),R0=ev('RF').tv.raten,d=tagMit(ev,R0.tage[0]),th=ev('tvHeute'),bt=ev('tvSaisonBetrag');
  const reihe=String(ev('taeglichLauf')).includes('finanzenTag(d);tvRatenTag(d)')&&String(ev('insolvenzPruefen')).includes('tvHeute(t)')&&String(ev('kiInsolvenzPruefen')).includes('tvHeute(t)');
  S.tag=d;delete S.tvRT;const aus=th(t)===0;R0.an=true;const heute=th(t)===Math.round(bt(t)/R0.tage.length);F.tvRatenTag(d);const gezahlt=th(t)===0;S.tag=d+1;delete S.tvRT;const morgen=th(t)===0;R0.an=false;
  pruef(reihe&&aus&&heute&&gezahlt&&morgen,'TV-Raten: Buchung nach dem Monatsbericht, die Insolvenzprüfung zählt die heute fällige Rate mit',`Reihenfolge ${reihe}, aus ${aus}, heute ${heute}, gezahlt ${gezahlt}, anderer Tag ${morgen}`);}

// Saisonwechsel (Prüfung KO1, KO4): Was am 1. Juli bucht (Kaufoption, Ausbildungsentschädigung, Weiterverkauf), steht in der neuen Saison.
// Der Juni-Bericht kommt vorher, der Juli-Stand rechnet es heraus (Monatsstart plus Buchungen gleich Kontostand), die Monatsliste beginnt neu.
{const {S,F,ev}=(()=>{const w=welt();return{S:w.S,F:w.F,ev:w.W?w.W.ev:w.ev};})();const t=ev('myT()');S.finV=[{mo:'06'}];S.fin={Transfers:5e5};t.cash+=5e5;
  F.finanzenSaisonstart();const sum=Object.values(S.fin).reduce((a,b)=>a+b,0),quelle=String(ev('newSeasonLauf'));
  pruef(Math.abs(S.finM.cash+sum-t.cash)<1&&S.fin.Transfers===5e5&&(S.finV||[]).length===0&&/^function newSeasonLauf\(\)\{finanzenMonat\(tageDerSaison\(\),true\)/.test(quelle)&&/S\.fin=d;/.test(quelle)&&!/S\.fin=\{\};/.test(quelle),
    'Saisonwechsel: Buchungen vom 1. Juli in der neuen Saison, Juli-Stand passt, Monatsliste neu (Prüfung KO1, KO4)',`Start ${S.finM.cash}, Buchungen ${sum}, Konto ${t.cash}, Monate ${(S.finV||[]).length}`);}

console.log(probleme.length?`\n${probleme.length} Problem(e).`:'\nAlles in Ordnung.');process.exitCode=probleme.length?1:0;
