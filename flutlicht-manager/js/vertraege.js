// Verträge (Konzept K21, U10b): Gehaltsforderung, Verhandlung über ein Paket aus Laufzeit, Gehalt, Handgeld, Prämien und Klauseln, Prämien je Spiel,
// Ligaklausel, Ausstiegsklausel, Vorvertrag im letzten halben Jahr. Dazu das Interesse des Spielers beim Wechsel (K19 §5.3) und die Bankzeit im
// Vertragsjahr und bei teuren Neuzugängen (K14 §12). Alle Zahlen stehen in daten/regeln.js unter REGELN.vertraege (Kurzform RVT).
// Gehalt und Laufzeit bleiben in p.sal und p.ct. Neu am Spieler: p.vp (Prämien je Spiel: a Auflauf, p Punkt, t Tor, z Zu-Null), p.ak (Ausstiegsklausel),
// p.lk (Kürzung bei Abstieg), p.seit (Tag des Wechsels), p.abl (Ablöse). Im Spielstand S.vt (Verhandlungen) und S.vtGespr (letztes Gespräch je Spieler).

// ---------- Forderung (K21 §5.1) ----------
const vtFrac=x=>x-Math.floor(x);
function gehaltForderung(p,neu){const F=RVT.forderung,a=(F.alter.find(x=>p.age<=x[0])||[0,1])[1];
  let f=marktGehalt(p)*a*(p.age<=F.talentBis&&sternZahl(p)>=F.talentSterne?F.talent:1)*(hatEig(p,'soeldner')?F.soeldner:hatEig(p,'vereinstreu')?F.treu:1)*(F.zufall[0]+(p.seed||0.5)*F.zufall[1]);
  f*=(neu?F.wechsel*gerGehalt(p):vertragsAufschlag(p))*beraterFaktor(p)*(1+REGELN.schwierigkeit.mitwachsend.wirkung.gehalt*mitwachsWert());return Math.round(f/1000)*1000;} // Berater: Profil und Beziehung (K22, U10c). Mitwachsend (K43 §5) macht Forderungen nach Erfolg etwas teurer, in einer Durststrecke etwas billiger
// Schwelle des Spielers: seine Forderung, je Spieler fest um bis zu ±3 % verschoben. Du siehst nur die Zone.
const vtSchwelle=(p,F)=>F*(1+(vtFrac((p.seed||0.5)*7)-0.5)*2*RVT.zone);
const vtZone=F=>[Math.round(F*(1-RVT.zone)/10000)*10000,Math.round(F*(1+RVT.zone)/10000)*10000];
// Vorschlag fürs Gehaltsfeld: die obere Kante der Zone, dann sagt er sicher zu
const vtVorschlag=F=>Math.ceil(F*(1+RVT.zone)/1000)*1000;

// ---------- Interesse beim Wechsel (K19 §5.3) ----------
// Verein (Ansehen, Liga), Perspektive (Stärke gegen deine Kaderstärke), Alter, Zufall, Ausland (wie bisher), dazu neu: Lage beim alten Verein (Stimmung, Wechselwunsch),
// Bindung (Restlaufzeit, vereinstreu) und Heimat (Landsleute in deinem Kader). Geld gleicht ein wenig fehlendes Interesse aus (gehaltMitInteresse).
// Rückkehr des verlorenen Sohns (K19 §8, K19e): mindestens so viele Pflichtspiele für deinen Verein wie ein Publikumsliebling (RFS.ident.lieblingSpiele, Prüfung EP6),
// gezählt ab Spielbeginn (Statistik K34, Prüfung EP5: eine Karriere vor dem Spielstand gibt es nicht)
const heimkehrer=p=>vereinsSpiele(p,S.my)>=RFS.ident.lieblingSpiele;
// Beim Wechsel zu dir (taktik.js neuzugang): die Fans freuen sich, Fanstimmung (Umfeld) + heimkehrFans, mit Meldung. Ohne Zufall.
function heimkehrFans(p){if(!heimkehrer(p))return;fanAnlass(myT(),'fanU',RVT.interesse.heimkehrFans);news(`${p.n} kehrt zurück! Die Fans feiern die Heimkehr eines alten Bekannten.`,'good');}
function wechselInteresse(p){const t=myT(),I=RM.interesse,IV=RVT.interesse,IA=RW.ausland.interesse,aus=istAusland(p),from=aus?avVon(p.team):p.team>=0?S.teams[p.team]:null,lvl=teamLevel(S.my);
  let x=(t.rep-(from?from.rep:t.rep-I.vereinslosAbstand))+(lvl-p.str)*I.niveauFaktor+I.basis+(t.lg===1?I.liga1:t.lg===2?I.liga2:I.liga3)+(p.age>=I.altAb?I.altPlus:0)+((p.seed||0.5)-0.5)*I.zufall
    +(aus?(p.nat===RW.nation.heimat?IA.heimkehr:IA.fremd):0);
  x+=euInteresse(S.my)-(from?euInteresse(p.team):0); // Europapokal: Spieler wollen eher zu einem Verein, der international spielt (K37, U19c)
  if(from&&!aus){if(p.st!=null)x+=(IV.lageMitte-p.st)*IV.lage;if(p.ww>=3)x+=IV.wechselwunsch;x+=Math.max(0,(p.ct||1)-1)*IV.bindung;}
  if(from&&hatEig(p,'vereinstreu'))x+=IV.treu;
  if(p.nat)x+=Math.min(IV.landsleuteMax,squad(S.my).filter(q=>q.nat===p.nat).length*IV.landsleute)*(p.nat===RW.nation.heimat?0:1);
  if(p.rkI&&p.rkI.s===S.season)x+=p.rkI.v; // Heimweh, Kontakt über eine Ereigniskarte (K32 §8, U18b)
  if(p.team!==S.my&&heimkehrer(p))x+=IV.heimkehrVerein; // Rückkehr des verlorenen Sohns (K19 §8, K19e)
  x+=(ruf()-RV.ruf.start)*IV.ruf; // dein Ruf als Trainer (K28 §5.4, U12h)
  return x+beraterInteresse(p);} // ab +60 rät sein Berater ihm zu dir (K22)
// Fehlt etwas Interesse (bis −10), will er mehr Geld: je Punkt 3 % mehr. Darunter hilft kein Geld.
function gehaltMitInteresse(p,interesse){const F=gehaltForderung(p,true),IV=RVT.interesse;if(interesse>=0)return F;if(interesse<IV.geldAb)return null;return Math.round(F*(1-interesse*IV.geldJePunkt)/1000)*1000;}

// ---------- Wert eines Pakets aus Sicht des Spielers (K21 §5.1a, §5.2) ----------
// Erwarteter Anteil der Pflichtspiele, in denen er spielt: beim eigenen Verein seine Einsatzerwartung, sonst nach seinem Rang auf der Position
function einsatzSchaetzung(p,tid){if(p.team===tid&&p.ea!=null)return p.ea;const E=RVT.einsatz,l=squad(tid).filter(q=>q.pos===p.pos&&q!==p).map(q=>q.str),k=STAMM_JE_GRUPPE[p.pos]||1,rang=l.filter(s=>s>p.str).length;
  return rang<k?E.stamm:rang<2*k?E.rotation:E.rest;}
// Erwartete Prämien je Saison (für den Spieler und für deine Kostenvorschau) und im besten Fall (alle Spiele)
function praemienErwartung(p,tid,vp){const V=RVT,lg=(S.teams[tid]||{}).lg||1,sp=V.spiele[lg]||36,e=einsatzSchaetzung(p,tid),tq=V.torquote[p.pos]||0,zn=p.pos==='TW'||p.pos==='AB'?V.zuNullQuote:0;
  const je=x=>(vp.a||0)*x+(vp.p||0)*x*V.punkteJeSpiel+(vp.t||0)*x*tq+(vp.z||0)*x*zn;return{erw:je(sp*e),max:je(sp)};}
// Wert je Jahr: Gehalt + Handgeld/Laufzeit + erwartete Prämien × Sicherheit + Klauseln − Laufzeitwunsch (alles relativ zur Forderung F)
function paketWert(p,tid,o,F){const V=RVT,sicher=V.sicher[0]+V.sicher[1]*(p.ch?p.ch.dru:10),pr=praemienErwartung(p,tid,o.vp||{});
  let w=o.sal+(o.hg||0)/Math.max(1,o.ct)+pr.erw*sicher;
  if(o.ak){const r=o.ak/Math.max(1,value(p)),A=V.ausstieg;w+=F*(r<=A.billigAb?A.bonus:r<=A.mittelAb?A.bonus/2:0);}
  if(o.lk)w-=F*V.ligaklausel.malus*(o.lk/V.ligaklausel.ref);
  {const lauf=!!p.zv&&p.team===S.my;if(o.zv&&!lauf)w+=F*V.zielvorgabe.wert;else if(!o.zv&&lauf)w-=F*V.zielvorgabe.wert;} /* Zielvorgabe (K21f); FL6: eine laufende bleibt ohne neuen Nachlass, wer sie streicht, zahlt dafür */
  const L=V.laufzeit;w-=F*(p.age<=L.jungBis?Math.max(0,o.ct-L.mitte)*L.jung:p.age>=L.altAb?Math.max(0,L.mitte-o.ct)*L.alt:0);
  return w;}

// ---------- Verhandlung (K21 §4.1, §4.2) ----------
function vtVerhandlung(p){S.vt=S.vt||{};let v=S.vt[p.id];if(!v||v.team!==p.team)v=S.vt[p.id]={team:p.team,r:0,pause:-1};return v;}
const vtVon=p=>{const v=S.vt&&S.vt[p.id];return v&&v.team===p.team?v:null;};
// Eine Runde: Paket o = {ct, sal, hg, vp, ak, lk} für den Verein tid. F: Forderung (mit Interesse). Rückgabe {ok} oder {text}
function vertragRunde(p,tid,o,F){const V=RVT,v=vtVerhandlung(p),eigen=p.team===tid;S.vtGespr=S.vtGespr||{};S.vtGespr[p.id]=S.tag;
  if(v.pause>S.tag)return{text:`${p.n} will bis ${datumKurz(v.pause)} nicht über einen Vertrag reden.`};
  const maxCt=p.age<18?V.laufzeit.maxU18:V.laufzeit.max;if(!(o.ct>=1&&o.ct<=maxCt))return{text:`Laufzeit 1 bis ${maxCt} Jahre.`};
  const w=paketWert(p,tid,o,F),sch=vtSchwelle(p,F);if(w>=sch){const runden=v.r;if(S.vt)delete S.vt[p.id];return{ok:true,runden};}
  v.r++;if(eigen)stimmungAendern(p,V.rundeStimmung);
  if(v.r>=V.runden){v.pause=S.tag+V.vertagtTage;v.r=0;beraterBeziehung(p,RBE.beziehung.hart);return{text:`${p.n} lehnt ab. Nach ${V.runden} Runden ist das Gespräch bis ${datumKurz(v.pause)} vertagt.`};}
  return{text:`${p.n} lehnt ab (Runde ${v.r} von ${V.runden}). Ihm fehlen etwa ${fmt(Math.max(10000,Math.round((sch-w)/10000)*10000))} pro Jahr.`};}
// Paket aus dem Formular der Spielerkarte. Leere Felder: Gehalt = obere Kante der Zone, Handgeld bei Vereinslosen wie bisher (halbes Jahresgehalt), sonst 0.
// Prämien und Klauseln zählen nur ab der A-Lizenz (K36, Bereich praemien).
function vtPaket(p,F,ct,vereinslos){const el=id=>(document.getElementById(id)||{}).value,zahl=(id,m)=>{const v=el(id);return v===''||v==null||isNaN(+v)?null:Math.max(0,+v*m);};
  const sal=zahl('vt_sal',1e6),o={ct,sal:sal!=null&&sal>0?Math.round(sal/1000)*1000:vtVorschlag(F)};const hg=zahl('vt_hg',1e6);o.hg=hg!=null?Math.round(hg/1000)*1000:vereinslos?Math.round(o.sal*RF.handgeld/1000)*1000:0;
  if(frei('praemien')){const vp={a:zahl('vt_a',1000),p:zahl('vt_p',1000),t:zahl('vt_t',1000),z:zahl('vt_z',1000)};Object.keys(vp).forEach(k=>{if(!vp[k])delete vp[k];else vp[k]=Math.round(vp[k]);});if(Object.keys(vp).length)o.vp=vp;
    const ak=zahl('vt_ak',1e6);if(ak)o.ak=Math.round(ak/RM.runden)*RM.runden;const lk=zahl('vt_lk',0.01);if(lk&&RVT.ligaklausel.stufen.includes(Math.round(lk*100)/100))o.lk=Math.round(lk*100)/100;
    if(el('vt_zv')==='1')o.zv={n:RVT.zielvorgabe.spiele,plus:RVT.zielvorgabe.plus};} /* Zielvorgabe (K21f) */
  if(!o.zv&&p.zv&&p.team===S.my&&el('vt_zv')==null)o.zv={n:p.zv.n,plus:p.zv.plus}; /* FN3: Felder zu (VT_DETAIL) oder ohne Bereich: eine laufende Vorgabe bleibt */
  return o;}
// Vertrag eintragen: Laufzeit, Gehalt, Prämien, Klauseln, Handgeld buchen
function vtUnterschrift(p,o,neu){p.ct=o.ct;p.sal=o.sal;delete p.lkAlt; /* neuer Vertrag: kein Rücksprung auf das Gehalt vor dem Abstieg (Prüfung GO1) */if(o.vp)p.vp=o.vp;else delete p.vp;if(o.ak)p.ak=o.ak;else delete p.ak;p.lk=o.lk||0; /* ausgehandelt, auch „keine“ (0): sonst gälte die übliche Klausel (K21 §12 Nr. 20) */zielvorgabeSetzen(p,o.zv,!neu);if(o.hg)money('Handgelder',-o.hg);if(neu)p.seit=absTag(S.tag);}
// Zielvorgabe (K21 §3.1, §8, K21f): p.zv = {n Pflichtspiele, plus Gehaltsaufschlag, st Pflichtspiele für deinen Verein bei der Unterschrift}. Gezählt ab der Unterschrift
// (bei einem Wechsel zum Fenster ab der Ankunft, transfers.js wechselVollziehen). Montags (zielvorgabenWoche, ohne Zufall): erreicht, steigt das Gehalt, die Vorgabe ist erfüllt.
function zielvorgabeSetzen(p,zv,verl){if(zv&&verl&&p.zv&&p.team===S.my)return; /* FL6, FN4: nur bei einer Verlängerung zählt eine laufende Vorgabe weiter */if(zv)p.zv={n:zv.n,plus:zv.plus,st:vereinsSpiele(p,S.my)};else delete p.zv;}
function zielvorgabenWoche(){squad(S.my).forEach(p=>{const z=p.zv;if(!z||vereinsSpiele(p,S.my)-(z.st||0)<z.n)return;p.sal=Math.round(p.sal*(1+z.plus)/1000)*1000;delete p.zv;
  news(`Zielvorgabe erreicht: ${p.n} hat ${z.n} Pflichtspiele für dich bestritten, sein Gehalt steigt um ${Math.round(z.plus*100)} % auf ${fmt(p.sal)} im Jahr.`,'');});}
// Vertrag endet (Verkauf, Auflösung): Prämien und Klauseln gelten nicht beim neuen Verein
function vertragEnde(p){delete p.vp;delete p.ak;delete p.lk;delete p.zv;p.um=null;delete p.umE; /* Prüfung FB6: wer geht, schult nicht weiter um */if(S.vt)delete S.vt[p.id];}

// ---------- Prämien je Pflichtspiel (K21 §3.1) ----------
function praemienNachSpiel(list){const P=RVT.praemie;let summe=0;
  list.forEach(r=>{[0,1].forEach(s=>{const tid=s?r.a:r.h;if(tid!==S.my)return;const xi=new Set(r.xi[s]||[]),min=new Map((r.xpo[s]||[]).map(x=>[x[0],x[3]==null?90:x[3]])),rein=new Map((r.ws||[]).filter(w=>w[0]===s).map(w=>[w[3],w[1]]));
    const gf=s?r.ag:r.hg,ga=s?r.hg:r.ag,pkt=r.lg?(gf>ga?3:gf===ga?1:0):0,tore=new Map();(r.ev||[]).forEach(e=>{if(e.t==='G'&&e.s===s)tore.set(e.p,(tore.get(e.p)||0)+1);});
    min.forEach((m,id)=>{const p=PIX.get(id);if(!p||!p.vp||p.team!==S.my)return;const v=p.vp,start=xi.has(id),ab=rein.get(id);
      if(v.a)summe+=start||(ab!=null&&ab<P.halbAbMinute)?v.a:v.a/2;
      if(v.p&&pkt&&(start||m>=P.punktAbMinuten))summe+=v.p*pkt;
      if(v.t)summe+=v.t*(tore.get(id)||0);
      if(v.z&&!ga&&(p.pos==='TW'||p.pos==='AB')&&m>=P.zuNullAbMinuten)summe+=v.z;});});});
  if(summe>0)money('Prämien',-Math.round(summe));return summe;}

// ---------- Saisonwechsel: Ligaklausel (K21 §3.1) ----------
// Gilt für alle Vereine gleich (K21 §12 Nr. 20, vorläufig, Prüfung GJ1). Was du ausgehandelt hast, gilt wie vereinbart (p.lk, auch 0 = keine Klausel).
// Verträge, die ein Verein selbst schließt (Computer-Vereine, die Automatik, der Kader beim Spielstart), haben kein p.lk und enthalten die übliche Klausel (ligaklausel.computer).
// Ohne sie trugen Absteiger die Gehälter der höheren Liga mit und drückten den Saldo der 2. und 3. Liga in der zweiten Saison um 1,5 bis 1,8 Mio. je Verein (Lauf 18).
// Wer erst heute kam (vereinbarter Wechsel zum Sommer), unterschrieb schon für die neue Liga und wird nicht gekürzt (Prüfung GJ4).
// Gehalt je Liga (Prüfung GJ2): p.lkAlt merkt Verein, Liga vor dem Abstieg, Gehalt vorher und gekürzt. Steigt der Verein in diese Liga zurück auf, gilt wieder das alte Gehalt.
// Ein zweiter Abstieg kürzt nicht noch einmal. Ein neuer Vertrag (anderer Verein oder anderes Gehalt) macht den Merker ungültig; jede Verlängerung löscht ihn,
// auch eine zum gekürzten Gehalt (Prüfung GO1: sonst sprang das Gehalt nach dem Wiederaufstieg ohne Gehaltsrahmen zurück). Die Stimmung misst das Vertragsgehalt (gehaltVertrag). Ohne Zufall.
const ligaklauselVon=p=>p.lk!=null?p.lk:(RVT.ligaklausel.computer||0);
const lkGueltig=p=>!!p.lkAlt&&p.team===p.lkAlt.t&&p.sal===p.lkAlt.neu;
const gehaltVertrag=p=>lkGueltig(p)?p.lkAlt.sal:p.sal;
function vertraegeSaison(){const heute=absTag(S.tag),gekuerzt=[],zurueck=[];
  S.pl.forEach(p=>{if(!p.lkAlt)return;if(!lkGueltig(p)){delete p.lkAlt;return;}const t=S.teams[p.team];if(t&&t.lg<=p.lkAlt.lg){p.sal=p.lkAlt.sal;delete p.lkAlt;if(p.team===S.my)zurueck.push(p);}});
  S.teams.forEach(t=>{if(!(t.lastLg&&t.lastLg<=3&&t.lg>t.lastLg))return; /* auch beim Abstieg in die Regionalliga, wie vorher bei deinem Verein */
    squad(t.id).forEach(p=>{const k=ligaklauselVon(p);if(p.lkAlt||p.zwP||p.seit===heute||!(k>0))return; /* abgestellte Profis gehören zu deinem Verein (Prüfung KR2) */const neu=Math.round(p.sal*(1-k)/1000)*1000;p.lkAlt={t:t.id,lg:t.lastLg,sal:p.sal,neu};p.sal=neu;if(t.id===S.my)gekuerzt.push(p);});});
  if(gekuerzt.length)news(`Ligaklausel: Nach dem Abstieg ${gekuerzt.length===1?'verdient 1 Spieler':`verdienen ${gekuerzt.length} Spieler`} weniger, bis der Verein wieder aufsteigt: ${gekuerzt.map(p=>`${p.n} (−${Math.round(ligaklauselVon(p)*100)} %)`).join(', ')}.`);
  if(zurueck.length)news(`Ligaklausel: Nach dem Aufstieg ${zurueck.length===1?`verdient ${zurueck[0].n} wieder sein`:`verdienen ${zurueck.map(p=>p.n).join(', ')} wieder ihr`} volles Gehalt.`);}

// ---------- Woche: Ausstiegsklausel und Vorvertrag (K21 §4.3, §4.5) ----------
const vorvertragZeit=(tag=S.tag)=>{const k=mmtt(tag),V=RVT.vorvertrag;return S.phase==='play'&&k>=V.von&&k<=V.bis;};
function vertraegeWoche(d){const V=RVT,t=myT();
  // Ausstiegsklausel: Ein größerer Verein mit Bedarf und Geld zahlt den Betrag (nur im Fenster). Der Spieler geht sofort.
  if(fensterOffen(d))squad(S.my).filter(p=>p.ak&&!p.wech).forEach(p=>{const B=S.teams.filter(b=>b.id!==S.my&&aktiv(b)&&!kiTransferSperre(b)&&b.rep>=t.rep&&b.cash>=p.ak&&hatBedarf(b,p)&&vwKauf(p,b.id)>=p.ak);
    if(!B.length||R()>=V.ausstieg.chance)return;const b=pick(B),betrag=p.ak;money('Transfers',betrag);b.cash-=betrag;bezDuAendern(b.id,RBZ.anlass.ausstieg,`Ausstiegsklausel von ${p.n} gezogen`); // K17, U12c
    kabineAbgang(p,S.my);vertragEnde(p);S.offers=S.offers.filter(o=>o.pid!==p.id);
    p.team=b.id;p.list=0;p.ct=riA(RM.neuerVertrag);p.seit=absTag(d);p.abl=betrag;neuzugang(p,b.id);statTransfer(p,betrag,S.my,b.id);news(`Ausstiegsklausel gezogen: ${mitVerein('Nom',b.name)} zahlt ${fmt(betrag)} für ${p.n}. Er wechselt sofort.`,'bad');});
  // Vorvertrag woanders: im letzten halben Jahr, wenn du seit acht Wochen nicht mit ihm über einen Vertrag geredet hast (ohne Vorwarnung, K21 §4.3)
  if(vorvertragZeit(d)&&!autoB('vertraege'))squad(S.my).filter(p=>p.ct===1&&!p.wech&&!p.leihe&&!(S.vtGespr&&S.vtGespr[p.id]>=d-V.gespraechTage)).forEach(p=>{
    const B=S.teams.filter(b=>b.id!==S.my&&aktiv(b)&&b.rep>=t.rep-V.vorvertrag.ansehenMinus&&hatBedarf(b,p));if(!B.length||R()>=V.vorvertrag.chance)return;const b=pick(B),ber=beraterVon(p);
    if(ber&&ber.bz>=RBE.beziehung.warnAb&&p.vvW!==S.season){p.vvW=S.season;news(`Berater ${ber.n} warnt dich: ${mitVerein('Nom',b.name)} will ${p.n} einen Vorvertrag geben. Rede mit ihm über eine Verlängerung.`,'offer');return;} // K22 §12 Nr. 5
    wechselVormerken(p,b.id,{ct:riA(RM.neuerVertrag),preis:0,ab:tageDerSaison()});S.offers=S.offers.filter(o=>o.pid!==p.id);news(`Vorvertrag: ${p.n} hat ${mitVerein('bei',b.name)} unterschrieben und geht im Sommer ablösefrei. Ihr hattet nicht über eine Verlängerung geredet.`,'bad');});}

// ---------- Bankzeit (K14 §12): Vertragsjahr und teurer Neuzugang ----------
// Faktor auf das Tempo, mit dem ein Bankplatz die Einsatzerwartung senkt. Wer woanders unterschrieben hat, erwartet nichts mehr (siehe bankFall).
function teuerNeu(p){const B=RVT.bank;if(p.seit==null||absTag(S.tag)-p.seit>B.neuTage)return false;const sq=squad(p.team),k=Math.max(1,Math.ceil(sq.length*B.teuerAnteil));
  const sal=sq.map(q=>q.sal).sort((a,b)=>b-a)[k-1]||Infinity,ab=sq.map(q=>q.abl||0).filter(x=>x>0).sort((a,b)=>b-a),abl=ab.length>=k?ab[k-1]:0;return p.sal>=sal||(p.abl||0)>0&&(p.abl||0)>=abl;} /* Prüfung GW3: kosteten weniger als k Spieler eine Ablöse, zählt jeder davon (vorher niemand) */
const vertragsDruck=p=>{const B=RVT.bank;return (p.ct===1&&!p.wech?(hatEig(p,'soeldner')?B.soeldner:B.vertragsjahr):1)*(teuerNeu(p)?B.neuzugang:1);};

// ---------- Anzeige ----------
// Vorschlag für die Laufzeit (K35e R4, 5.12.2026, popolupo, vorläufig): die Mitte (3 Jahre). Kürzer will kein Älterer, länger kein Junger (RVT.laufzeit), so gibt es keinen Abschlag.
const vtLaufzeitVorschlag=p=>Math.min(RVT.laufzeit.mitte,p.age<18?RVT.laufzeit.maxU18:RVT.laufzeit.max);
let VT_DETAIL=0; // Prämien und Klauseln im Formular zeigen (nur ab der A-Lizenz); gesperrt: Schloss mit Satz beim Überfahren statt einer eigenen Zeile unter dem Knopf (Prüfung KC2)
// Formular für ein Vertragsangebot (Verlängerung oder Wechsel). F: Forderung, tid: Verein, vereinslos: Handgeld vorschlagen
function vertragFormular(p,F,tid,vereinslos,laufzeitId){const z=vtZone(F),det=VT_DETAIL&&frei('praemien'),hg=vereinslos?Math.round(vtVorschlag(F)*RF.handgeld/1000)*1000:0,pr=p.vp?praemienErwartung(p,tid,p.vp):null;
  const feld=(id,label,wert,schritt='0.01',vs,sp)=>`<label>${label} <input id="${id}" type="number" step="${schritt}" min="0" value="${wert}"${vs!=null?` data-vorschlag="${vs}"`:''}${sp?` data-spanne="${sp}"`:''}></label>`; /* vs: Vorschlag (K35e R4), gestrichelt bis zur ersten Änderung, ↺ stellt ihn wieder her; sp: Spanne des Reglers darunter (T41.5) */
  const sv=(vtVorschlag(F)/1e6).toFixed(2),hv=(hg/1e6).toFixed(2);
  return`<p data-bleibt>Forderung: etwa ${fmt(z[0])} bis ${fmt(z[1])} pro Jahr</p><p class="dim">Prämien, Handgeld und Klauseln zählen mit. Junge wollen eher kurze, Ältere lange Laufzeiten.</p>
    ${feld('vt_sal','Gehalt (Mio € pro Jahr)',sv,'0.01',sv,spanneUm(+sv,0.5,2))}${feld('vt_hg','Handgeld (Mio €, einmalig)',hv,'0.01',hv,+hv>0?spanneUm(+hv,0,3):spanneUm(+sv,0,1))}
    ${det?`<div class="vt-detail">${feld('vt_a','Auflaufprämie (Tsd € je Spiel)',0,'1')}${feld('vt_p','Punktprämie (Tsd € je Punkt)',0,'1')}${feld('vt_t','Torprämie (Tsd € je Tor)',0,'1')}${p.pos==='TW'||p.pos==='AB'?feld('vt_z','Zu-Null-Prämie (Tsd € je Spiel)',0,'1'):''}
      ${feld('vt_ak','Ausstiegsklausel (Mio €, leer = keine)','')}<label>Ligaklausel <select id="vt_lk">${RVT.ligaklausel.stufen.map(x=>`<option value="${x*100}">${x?`−${x*100} % Gehalt bei Abstieg`:'keine'}</option>`).join('')}</select></label>
      <label>Zielvorgabe <select id="vt_zv"><option value="">keine</option><option value="1"${p.zv&&p.team===S.my?' selected':''}>ab ${RVT.zielvorgabe.spiele} Pflichtspielen Gehalt +${Math.round(RVT.zielvorgabe.plus*100)} %</option></select></label>
      <p class="dim">Prämien sieht er mit seinem Erwartungswert, Vorsichtige mit Abschlag. Eine Ausstiegsklausel nimmt ihm Gehalt ab, eine Ligaklausel kostet extra.</p></div>` /* eigener Block: im Spielerfenster eine eigene Spalte (Prüfung JZ1) */
      :`<div class="vt-knopf"><button onclick="vertragDetails(${p.id})"${lzAus('praemien')}>Prämien und Klauseln</button>${frei('praemien')?lzHinweis('praemien'):lzSchloss('praemien','Prämien und Klauseln')}</div>`}
    ${pr?`<p class="dim">Laufende Prämien: bei einer üblichen Saison etwa ${fmt(Math.round(pr.erw/1000)*1000)}, höchstens ${fmt(Math.round(pr.max/1000)*1000)}.</p>`:''}`;}
// Zeile in der Spielerkarte: was im Vertrag steht
function vertragText(p){const l=[],pr=[];if(p.vp){const v=p.vp;if(v.a)pr.push(`Auflauf ${fmt(v.a)}`);if(v.p)pr.push(`Punkt ${fmt(v.p)}`);if(v.t)pr.push(`Tor ${fmt(v.t)}`);if(v.z)pr.push(`Zu-Null ${fmt(v.z)}`);}
  l.push(`Prämien: ${pr.length?pr.join(', '):'keine'}`);l.push(`Ausstiegsklausel: ${p.ak?fmt(p.ak):'keine'}`); /* immer zeigen, was es gibt (Test 5 N148) */{const k=ligaklauselVon(p);if(k>0)l.push(`Ligaklausel −${Math.round(k*100)} %${p.lk==null?' (üblich)':''}`);} // ohne ausgehandelte Klausel die übliche (K21 §12 Nr. 20)
  if(lkGueltig(p))l.push(`nach dem Abstieg gekürzt, bis zum Wiederaufstieg (vorher ${fmt(p.lkAlt.sal)})`);
  if(p.zv)l.push(`Zielvorgabe: Gehalt +${Math.round(p.zv.plus*100)} % nach ${p.zv.n} Pflichtspielen (noch ${Math.max(0,p.zv.n-(vereinsSpiele(p,S.my)-(p.zv.st||0)))})`);
  return`<ul class="vt-liste">${l.map(x=>`<li>${x}</li>`).join('')}</ul>`;}

// Gesicht in der Spielerverhandlung (K35l W5l4, Test 8 N196: „unklar, dass man mit dem Spieler verhandelt, weil kein Bild von ihm da ist“).
// Kopf der Vertragsspalte mit seinem Gesicht und, wenn er einen hat, seinem Berater; Antworten als Satz mit Bild (Spieler: Gesicht, Verein: Wappen).
const beraterPerson=b=>b?{n:b.n,nat:'GER',age:38+hash32('ba|'+b.n)%25,team:-1,anzug:1,laune:0}:null;
function vtKopf(p,txt){const b=beraterVon(p);return`${gesicht(p,40)}<span class="vt-mit-t">${txt||`Vertrag mit ${esc(last(p.n))}`}</span>${b?`<small class="vt-ber" title="Sein Berater ${esc(b.n)} sitzt mit am Tisch" aria-label="mit seinem Berater ${esc(b.n)}">${gesicht(beraterPerson(b),26)}mit Berater</small>`:''}`;}
function vtSagtHtml(wer,text){const bild=!wer?'':wer.verein!=null?wappen(wer.verein,30):gesicht(wer,32);return bild?`<span class="vt-sagt">${bild}<span class="vt-blase">${esc(text)}</span></span>`:esc(text);}
function vtSagen(el,wer,text){if(!el)return;if(wer&&typeof el.insertAdjacentHTML==='function')el.innerHTML=vtSagtHtml(wer,text);else el.textContent=text;} /* in der Node-Hülle nur Text */
let VT_SAGT=null; /* letzte Antwort bei der Verlängerung: {id,tag,text}, steht in der Vertragskarte, bis du etwas anderes tust */
