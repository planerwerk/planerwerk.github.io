// Karriere (konzepte/K35d-karriere.md, W5d5 Teil 2): Nebenquests (Angebot, Annahme, Fortschritt, geschafft und verpasst, höchstens zwei, eigener Zufallsstrom)
// und Privatkonto (Start, Monatsgehalt netto, Prämie, Gehalt mit neuer Lizenz). Aufruf: node tests/karriere.js. Nur Node.js.
// ACHTUNG: Dieses Skript ist noch nie gelaufen (3.12.2026, Rechner ohne Node.js). Fehler können im Spiel oder im Skript selbst liegen.
const {neueWelt}=require('./sim');
const probleme=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const VEREIN=6,SEED=4711;
function welt(){const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S;S.my=VEREIN;S.mgr='Test';F.setTarget();F.sponsOffers();F.sponsorWaehlen(0);S.lineup=F.bestXI(VEREIN,W.ev('myT()').form);
  F.vertragNeu(VEREIN);return{W,F,S,ev:W.ev,K:W.ev('RKR')};}

// 1. Privatkonto: Start mit dem Ersparten, am Monatsersten das Nettogehalt
{const {F,S,ev,K}=welt();const P=ev('privatS')(),k0=P.konto,netto=ev('monatNetto')();const lfd=ev('zhLaufend')();F.privatMonat(); /* mit Miete der Startwohnung (Prüfung IB6) */
  pruef(k0===K.privat.start&&netto>0&&S.privat.konto===k0+netto-lfd&&Math.abs(netto-S.tvt.geh/12*K.privat.netto)<=100,'Privatkonto: Start und Monatsgehalt netto',`${k0} + ${netto} − ${lfd} = ${S.privat.konto}`);}

// 2. Angebot im eigenen Strom: Der Grundstrom ist nach questWoche gleich weit wie ohne
{const a=welt(),b=welt();a.S.phase='play';b.S.phase='play';const d=a.W.ev('ersterPflichttag(S.my)')+a.W.ev('RKR').quests.nachStart; /* Bitten erst nach dem Saisonstart (Test 5 N158) */a.S.tag=b.S.tag=d;
  a.W.ev('nqS')().zuletzt=-999; /* sonst kommt noch kein Angebot (Prüfung IB6) */a.F.questWoche(d);const ra=a.W.ev('R')(),rb=b.W.ev('R')();
  pruef(ra===rb&&!!(a.S.nq&&a.S.nq.angebot),'Nebenquest: Angebot kommt und verschiebt den Zufall des Spiels nicht',`${ra} / ${rb}, Angebot ${a.S.nq&&a.S.nq.angebot?a.S.nq.angebot.k:'keins'}`);}

// 3. Annahme, höchstens zwei aktiv, Fortschritt im Spiel, geschafft mit Belohnung
{const {F,S,ev}=welt();S.phase='play';S.tag=40;const N=ev('nqS')();N.angebot={k:'null',tag:ev('absTag')(S.tag)};F.nqAnnehmen();
  N.angebot={k:'heim',tag:ev('absTag')(S.tag)};F.nqAnnehmen();N.zuletzt=-999;F.questWoche(S.tag);const zwei=N.aktiv.length===2&&!N.angebot;
  const k0=S.privat?S.privat.konto:null,ruf0=ev('ruf')(),sp=(h,a,hg,ag)=>({h,a,hg,ag});F.questSpiel(sp(S.my,1,1,0),'liga');F.questSpiel(sp(2,S.my,0,0),'liga');
  const nullWeg=!N.aktiv.some(q=>q.k==='null')&&N.erledigt.null===S.season,heim=N.aktiv.find(q=>q.k==='heim');
  pruef(zwei&&nullWeg&&!!heim&&heim.n===1&&ev('ruf')()>ruf0,'Nebenquest: zwei aktiv, „Die Null muss stehen“ nach zwei Spielen ohne Gegentor, Heimspiel zählt',`aktiv ${N.aktiv.map(q=>q.k+':'+q.n).join(',')}, Ruf ${ruf0} → ${ev('ruf')()}`);}

// 4. Verpasst: Heimniederlage beendet „Zeig’s denen zu Hause“, Frist beendet „Bleib im Plus“
{const {F,S,ev}=welt();S.phase='play';S.tag=40;const N=ev('nqS')();N.angebot={k:'heim',tag:ev('absTag')(S.tag)};F.nqAnnehmen();F.questSpiel({h:S.my,a:1,hg:0,ag:2},'liga');
  const weg=!N.aktiv.length&&N.erledigt.heim==null;N.angebot={k:'plus',tag:ev('absTag')(S.tag)};F.nqAnnehmen();const t=ev('myT()'),c0=t.cash;t.cash=-1;F.questWoche(S.tag+7);t.cash=c0;
  pruef(weg&&!N.aktiv.some(q=>q.k==='plus'),'Nebenquest: Heimniederlage und Konto im Minus beenden die Quest',`aktiv ${N.aktiv.map(q=>q.k).join(',')||'keine'}`);}

// 5. Neue Lizenz bessert das Gehalt um lizenzPlus nach
{const {F,S,K}=welt();F.lizenzStart(true);const g0=S.tvt.geh;F.lizenzAufstieg('nutzung');
  pruef(Math.abs(S.tvt.geh-Math.round(g0*(1+K.privat.lizenzPlus)/1000)*1000)<=1000&&S.lizenz.karte.geh&&S.lizenz.karte.geh[0]===g0,'Lizenz: Gehalt steigt mit der neuen Lizenz',`${g0} → ${S.tvt.geh}`);}

console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
