// Tabelle, Saisonende, neue Saison, Jobangebote.
function table(lg){const T={};S.teams.filter(t=>t.lg===lg).forEach(t=>T[t.id]={id:t.id,sp:0,s:0,u:0,n:0,tf:0,ta:0,p:0,last:[]});
  S.res[lg].forEach(([h,a,hg,ag])=>{const H=T[h],A=T[a];if(!H||!A)return;H.sp++;A.sp++;H.tf+=hg;H.ta+=ag;A.tf+=ag;A.ta+=hg;
    if(hg>ag){H.s++;A.n++;H.p+=3;H.last.push(3);A.last.push(0);}else if(hg<ag){A.s++;H.n++;A.p+=3;H.last.push(0);A.last.push(3);}else{H.u++;A.u++;H.p++;A.p++;H.last.push(1);A.last.push(1);}});
  {const A=(S.abzug||{})[S.season];if(A)Object.values(T).forEach(r=>{if(A[r.id])r.p-=A[r.id];});} // Punktabzug nach Insolvenz (K23 §5.4, K23a)
  return Object.values(T).sort((x,y)=>y.p-x.p||(y.tf-y.ta)-(x.tf-x.ta)||y.tf-x.tf||S.teams[y.id].rep-S.teams[x.id].rep);}
const rank=(lg,id)=>table(lg).findIndex(r=>r.id===id)+1;
function formPts(id){const r=table(S.teams[id].lg).find(x=>x.id===id);if(!r||!r.last.length)return 1.4;const l=r.last.slice(-5);return l.reduce((a,b)=>a+b,0)/l.length;}
const topScorers=lg=>S.pl.filter(p=>p.team>=0&&S.teams[p.team].lg===lg&&p.g>0).sort((a,b)=>b.g-a.g).slice(0,15);
// ---------- Karriereende (K32 §5.1) ----------
// Schnitt je Liga: Mittel der Kaderstärke (beste 14) aller Vereine der Liga. Vereinslose vergleichen sich mit der 3. Liga.
function karriereSchnitte(){const s={};LIGEN.forEach(lg=>{const l=S.teams.filter(t=>t.lg===lg);s[lg]=l.length?l.reduce((a,t)=>a+teamLevel(t.id),0)/l.length:null;});return s;}
// Chance je Saison: Grundwert nach Alter (Torhüter jünger gerechnet, dazwischen linear) × Niveau × Verletzung × Professionalität. sch: Schnitte je Liga oder null (Auslandspool)
function karriereChance(p,sch){const K=RS.karriereende,G=K.grund,a=p.age-(p.pos==='TW'?K.torwartPlus:0);if(a<G[0][0])return 0;
  let f=1;for(let i=0;i<G.length;i++)if(a<=G[i][0]){f=i?G[i-1][1]+(G[i][1]-G[i-1][1])*(a-G[i-1][0])/(G[i][0]-G[i-1][0]):G[0][1];break;}
  const t=p.team>=0?S.teams[p.team]:null,ls=sch?(t&&t.lg<=3?sch[t.lg]:sch[3]):null;
  if(ls!=null&&p.str<ls-K.schwachUnter)f*=K.schwach;else if(t&&K.stammRollen.includes(kaderRolle(p)))f*=K.stamm;
  const heute=absTag(S.tag);if(p.age>=K.kreuzbandAb&&((p.inj>0&&p.vl&&p.vl.art==='kreuzband')||(p.vh||[]).some(x=>x.art==='kreuzband'&&heute-x.ab<=K.kreuzbandTage)))f*=K.kreuzband;
  if(hatEig(p,'vorbildprofi'))f*=K.profi;return Math.min(1,f);}
// Hört der Spieler auf? Gewürfelt im eigenen Strom je Spieler und Saison, nur wenn die Chance zwischen 0 und 1 liegt
function karriereEnde(p,sch){const c=karriereChance(p,sch);return c>=1||(c>0&&mitStrom(strom('karriereende',S.season,p.id),()=>R())<c);}

function seasonEnd(){return mitStrom(strom('saisonende',S.season),seasonEndLauf);}
function seasonEndLauf(){
  const T={1:table(1),2:table(2),3:table(3)},me=myT(),pos=rank(me.lg,S.my),B=RV;
  S.teams.forEach(t=>{if(aktiv(t))t.lastPos=rank(t.lg,t.id);t.lastLg=t.lg;});tvWertungEintragen(); // Fünfjahreswertung der TV-Gelder (K23c), vor Auf- und Abstieg
  T[3].forEach(r=>{S.teams[r.id].ewig3=(S.teams[r.id].ewig3||0)+r.p;});
  // Relegation (K13 §3.3): fehlt ein Spiel, wird es nachgerechnet, das Rückspiel mit Verlängerung und Elfmeterschießen. Ein Los gibt es nur noch für alte Spielstände.
  const ergebnis=(sp,paar)=>{const a=sp[0]||sim(paar[1],paar[0],{wichtig:true}),b=sp[1]||sim(paar[0],paar[1],{wichtig:true,ko:1,agg:[a.ag,a.hg]}),g0=a.ag+b.hg,g1=a.hg+b.ag,s=relegationSieger([a,b],paar);
    return{sieger:s!=null?s:(R()<RS.relegationLos?paar[0]:paar[1]),text:`Hinspiel ${tn(a.h)} – ${tn(a.a)} ${a.hg}:${a.ag}, Rückspiel ${tn(b.h)} – ${tn(b.a)} ${b.hg}:${b.ag}${elfText(b.pen)}`};}; /* wie überall „1:1 (4:3 i.E.)“ (Prüfung IN3) */
  // Relegation 1./2. Liga und 2./3. Liga (Zweitmannschaften der 3. Liga dürfen nicht aufsteigen)
  const reihe=aufstiegsReihe3(),rel=[T[1][15].id,T[2][2].id],rel2=[T[2][15].id,reihe[2]],e1=ergebnis(S.relSp,rel),e2=ergebnis(S.relSp2,rel2);
  const rl=regionalligaAufsteiger(),ts=topScorers(1)[0];
  {const m=S.my,auf=[T[2][0].id,T[2][1].id,reihe[0],reihe[1]].includes(m)||(e1.sieger===m&&me.lg===2)||(e2.sieger===m&&me.lg===3), // Aufstiegs- und Klassenerhaltsprämie (K21e), vor der Summe der Finanzen
    ab=[T[1][16].id,T[1][17].id,T[2][16].id,T[2][17].id,...T[3].slice(-RS.abstieg3).map(r=>r.id)].includes(m)||(rel[0]===m&&e1.sieger!==m)||(rel2[0]===m&&e2.sieger!==m);teampraemieSaison(auf,ab);}
  const sm={season:S.season,my:S.my,lg:me.lg,pos,target:S.target,champ:T[1][0].id,vize:T[1][1].id,champ2:T[2][0].id,champ3:T[3][0].id,
    down:[T[1][16].id,T[1][17].id],up:[T[2][0].id,T[2][1].id],rel,relRes:e1.text,rw:e1.sieger,
    down2:[T[2][16].id,T[2][17].id],up3:[reihe[0],reihe[1]],rel2,rel2Res:e2.text,rw2:e2.sieger,
    down3:T[3].slice(-RS.abstieg3).map(r=>r.id),up4:rl.ids,rlText:rl.text,
    gap:T[me.lg]&&T[me.lg][1]?T[me.lg][0].p-T[me.lg][1].p:0, // Vorsprung des Meisters deiner Liga (Mitwachsend, K43 §5)
    cup:S.cup.alive.length===1?S.cup.alive[0]:null,ts:ts?`${ts.n} (${tn(ts.team)}), ${ts.g} Tore`:'–',ok:pos<=S.target,fin:finErgebnis()}; /* ohne Einlage des Investors (GR2) */
  S.trust=clamp(S.trust+(sm.ok?B.saisonErreicht:pos>S.target+B.saisonWeitAb?B.saisonWeit:B.saisonVerfehlt),0,100);
  news(`${mitVerein('Nom',tn(sm.champ))} ${vereinArtikel(tn(sm.champ)).art==='pl'?'sind':'ist'} Deutscher Meister ${S.season}/${(S.season+1)%100}!`,'good');
  news(`Relegation: ${sm.relRes}. ${mitVerein('Nom',tn(sm.rw))} spielt nächste Saison in der 1. Liga.`);
  news(`Relegation 2./3. Liga: ${sm.rel2Res}. ${mitVerein('Nom',tn(sm.rw2))} spielt nächste Saison in der 2. Liga.`);
  news(`Aus der Regionalliga steigen auf: ${sm.up4.map(tn).join(', ')}.`);
  S.hist.push({s:S.season,team:me.name,lg:me.lg,pos,ok:sm.ok});
  sm.zw=mitStrom(strom('zweiteErgebnis',S.season),()=>zweiteSaisonEnde(sm)); // zweite Mannschaft (K08 §5.6)
  ligenFolge(sm); /* wer trotz Abstiegsplatz bleibt, welche Zweitmannschaft runter muss, deine Liga danach (Prüfung JW2, JX2) */
  sm.verl=verletzungsBilanzText(S.my);S.summary=sm;S.phase='end'; /* Ausfalltage beim Saisonende festhalten (Prüfung DZ5) */
  nebenzieleSaison(); // Nebenziele des Vorstands (K28 §5.7, U12b), vor der Prüfung auf Entlassung
  rufSaison(sm);privatSaison(sm); // Prämien aufs Privatkonto (K35d-karriere §4); Ruf als Trainer (K28 §5.4, U12a), vor einer Entlassung, damit die Jobangebote schon den neuen Ruf sehen
  statistikSaison(sm);trainerSaison(sm);finanzenSaisonende();marketingSaisonende(sm);werbungSaisonende(sm);sicherungErinnern(); // Ruf der Computer-Trainer (K32 §3.3b, U18a); Ehrungen, Saisonarchiv, Vitrine, Karrierezeilen (K34, U13), nach dem Ruf (Trainer der Saison +5) und vor einer Entlassung
  if(sm.naechste>3)entlassen(sm.down3.includes(S.my)?`${mitVerein('Nom',me.name)} steigt in die Regionalliga ab. Der Verein trennt sich von dir.`:`${mitVerein('Nom',me.name)} muss in die Regionalliga, weil die erste Mannschaft (${tn(me.zweite)}) in die 3. Liga kommt. Der Verein trennt sich von dir.`); /* auch eine Zweitmannschaft, die wegen der ersten runter muss; wer dafür als Absteiger drin bleibt, bleibt auch (Prüfung JW2) */
  if(S.trust<B.entlassenSaisonUnter)entlassen();questSaisonEnde(); /* nach der Prüfung, eine verpasste Quest ist nicht der letzte Tropfen (Prüfung IC7) */vertragSaisonende();lizenzRueckblick();kreditAuto();save();} /* Trainervertrag (K28 §5.5, U12g): Gehalt der Saison, Verlängerung */
// Regionalliga (K32a): je Staffel wird ein Meister gelost, gewichtet nach Ansehen. West und Südwest steigen direkt auf,
// von Nord, Nordost und Bayern eine Staffel im Wechsel, die beiden anderen Meister spielen Aufstiegsspiele.
function poisson(l){const L=Math.exp(-l);let k=0,p=1;do{k++;p*=R();}while(p>L&&k<12);return k-1;}
function kleinesSpiel(h,a){const G=RS.regionalliga,st=id=>G.spielStaerke.basis+S.teams[id].rep*G.spielStaerke.jeAnsehen,q=st(h)/st(a);return[poisson(G.tore*G.heim*q*q),poisson(G.tore/G.heim/(q*q))];}
function regionalligaAufsteiger(){const G=RS.regionalliga,meister={},ids=[],txt=[];
  const W=G.gewicht,maxEwig=Math.max(1,...S.teams.map(t=>t.ewig3||0)),gew=t=>{const n=S.season-(t.abstieg3||-99)-1;return(W.grund+W.ewigFaktor*(t.ewig3||0)/maxEwig)*(n>=0&&n<W.absteiger.length?W.absteiger[n]:1);};
  G.staffeln.forEach(r=>{const c=S.teams.filter(t=>t.lg===4&&t.region===r&&zweiteDarfAufsteigen(t));if(!c.length)return;const w=c.map(gew);let x=R()*w.reduce((a,b)=>a+b,0),k=0;while(k<c.length-1&&(x-=w[k])>0)k++;meister[r]=c[k].id;});
  const wechsel=G.wechsel[((S.season+1-G.wechselStart)%3+3)%3];
  G.direkt.concat([wechsel]).forEach(r=>{if(meister[r]!=null){ids.push(meister[r]);txt.push(`${tn(meister[r])} (Meister ${r})`);}});
  const spiel=G.wechsel.filter(r=>r!==wechsel&&meister[r]!=null).map(r=>meister[r]);
  if(spiel.length===2){const[a,b]=spiel,h1=kleinesSpiel(a,b),h2=kleinesSpiel(b,a),ga=h1[0]+h2[1],gb=h1[1]+h2[0];let w=ga>gb?a:gb>ga?b:null,zusatz='';
    if(w==null){const e=shootout();w=e[0]>e[1]?b:a;zusatz=elfText(e);} /* e aus Sicht von b wie das zweite Spiel (Prüfung IN3) */
    ids.push(w);txt.push(`Aufstiegsspiele ${tn(a)} – ${tn(b)} ${h1[0]}:${h1[1]} und ${h2[0]}:${h2[1]}${zusatz} → ${tn(w)}`);}
  else spiel.forEach(id=>ids.push(id));
  while(ids.length<RS.abstieg3){const c=S.teams.filter(t=>t.lg===4&&!ids.includes(t.id)&&zweiteDarfAufsteigen(t)).sort((a,b)=>b.rep-a.rep)[0];if(!c)break;ids.push(c.id);}
  return{ids:ids.slice(0,RS.abstieg3),text:txt.join(' · ')};}
// Saisonwechsel am 1. Juli: Auf- und Abstieg, Alter, Verträge, Nachwuchs, neuer Spielplan
function newSeason(){return mitStrom(strom('saison',S.season),newSeasonLauf);}
function newSeasonLauf(){finanzenMonat(tageDerSaison(),true); /* Monatsbericht Juni zum 1. Juli vor allem, was am 1. Juli bucht (K23a, Prüfung JS2, KO1) */lizenzNachweis();wechselVollziehen(true);leiheEnde();verlaufKuerzen(); // Leihen enden mit der Saison (U10d), alte Verletzungen fallen aus der Akte (T2.5)
  mitStrom(strom('vorstandKI',S.season),kiVorstandSaison); // Trainerwechsel im Sommer bei Computer-Vereinen, vor Auf- und Abstieg (K31 §5.10, U11d2)
  praesidentenWahlen(S.summary); // Präsidentenwahl auf der Mitgliederversammlung (K28 §8, U12i), nach den Trainerwechseln, eigener Strom je Verein
   // vereinbarte Wechsel zum Sommerfenster, vor dem Saisonwechsel der Verträge (K19, U10a)
  S.vstat={};S.testspiele=[];S.tsKI=null;kabineSaison();const sm=S.summary,Z=RS,setze=(ids,lg)=>ids.forEach(id=>S.teams[id].lg=lg);sommerNeueSaison();if(S.stab)stabSaison();
  setze(sm.down,2);setze(sm.up,1);if(sm.rw===sm.rel[1]){S.teams[sm.rel[1]].lg=1;S.teams[sm.rel[0]].lg=2;}
  setze(sm.down2,3);setze(sm.up3,2);if(sm.rw2===sm.rel2[1]){S.teams[sm.rel2[1]].lg=2;S.teams[sm.rel2[0]].lg=3;}
  setze(sm.down3,4);setze(sm.up4,3);sm.down3.forEach(id=>S.teams[id].abstieg3=sm.season);
  zweiteRegeln(); // Zweitmannschaften nie in der Liga der ersten Mannschaft (K13 §3.7)
  vertraegeSaison(); // Ligaklausel nach einem Abstieg (K21, U10b)
  beraterSaison(); // Beziehungen zu Beratern verblassen (K22, U10c)
  S.teams.forEach(t=>{if(t.lastLg>3&&t.lg>3)return;const A=Z.ansehen;let d=t.lastLg<=3?clamp((t.expPos-t.lastPos)*A.faktor,-A.maxAenderung,A.maxAenderung):0;
    if(t.lg<t.lastLg)d+=A.aufstieg;if(t.lg>t.lastLg)d+=A.abstieg;d+=euAnsehen(t.id);t.rep=clamp(Math.round(t.rep+d),A.min,A.max);const m0=mitgliederVon(t);t.fans=Math.round(clamp(t.fans*(1+d*Z.fans.faktor),Z.fans.min,kapOhneBau(t)*Z.fans.maxJePlatz)); /* Plätze ohne Bau-Abzug (Prüfung ET3) */t.mitglieder=Math.round(m0*Math.max(0,1+d*Z.fans.faktor));}); /* Mitglieder wie die Fans, ohne deren Grenzen (K25d, Prüfung DL2) */
  zweiteAbstiegSim();zweiteSimProfis();marketingNeueSaison(); // Fans-Bonus der Kampagnen (K25 §5.4, K25a)
  // deine Zweite aus der 3. Liga abgestiegen: Spieler bis 23 bleiben als Amateurkader (K08 §5.6)
  const kSchnitt=karriereSchnitte(); // Schnitt je Liga für das Karriereende (K32 §5.1), vor dem Altern
  const vPlan=new Map();S.teams.forEach(t=>{if(aktiv(t)&&stabMacht(t.id,'vertraege'))vPlan.set(t.id,kaderplan(t));}); // Verträge nach Rang (K31 §5.8, U11c): Plan vor dem Altern, ohne Zufall
  S.pl.forEach(p=>{delete p.ld3;if(p.team<-1)return;p.age++;p.g=0;p.pg=0;if(p.eg)p.eg=0;p.apps=0;disziplinSaison(p);p.form=Z.neuForm;p.sv=0;p.ent=0;eigenschaftenNeu(p);
    if(p.team>=0&&!aktiv(S.teams[p.team])){p.team=-1;p.list=0;}
    if(karriereEnde(p,kSchnitt)){if(p.team===S.my)news(`${p.n} beendet seine Karriere.`);p.team=-2;return;} // K32 §5.1, eigener Strom je Spieler
    if(p.team>=0){p.ct--;if(p.ct<=0){const mein=p.team===S.my;if(mein&&!autoB('vertraege')){news(`Vertrag ausgelaufen: ${p.n} verlässt den Verein.`,'bad');p.team=-1;p.list=0;delete p.lk;}
      else{const g=R()<vertragChance(p,vPlan.get(p.team))?verlaengerGehalt(p):null; /* im Gehaltsrahmen des Vereins (computer.js, Lauf 22) */
        if(g!=null){p.ct=riA(Z.vertrag.jahre);p.sal=g;delete p.lk;delete p.lkAlt; /* vom Verein verlängert: übliche Ligaklausel (K21 §12 Nr. 20); ein neuer Vertrag, auch zum gekürzten Gehalt, löscht den Merker (Prüfung GO1) */if(mein)stabMeldung(`Der Verein hat den Vertrag von ${p.n} verlängert (${p.ct} Jahr${p.ct>1?'e':''}).`);}else{if(mein)news(`Vertrag ausgelaufen: ${p.n} verlässt den Verein. Der Verein hat nicht verlängert.`,'bad');p.team=-1;p.list=0;delete p.lk;}}}}
    if(p.team!==S.my)p.list=0;});
  {const weg=S.pl.filter(p=>p.team===-2);statistikAbschied(weg);trainerNeueSaison(weg);stabExSpieler(weg);} /* Ex-Spieler im Trainerstab (K32c), nach dem Trainerpool */ // Ehemalige (K34 §5.3, U13), Trainerpool mit Ex-Spielern (K32 §3.3b, U18a)
  S.pl=S.pl.filter(p=>p.team!==-2);reindex();mitStrom(strom('auslandSaison',S.season),auslandSaison); // Auslandspool: Alter, Karriereende, neue Talente (K32 §4.1)
  sm.up4.forEach(id=>{if(!squad(id).length&&!zweiteWirdVerein(id))kaderErzeugen(S.teams[id]);}); // deine Zweite nimmt ihren Amateurkader mit (K08 §5.6)
  const N=Z.nachwuchs;
  S.teams.forEach(t=>{if(!aktiv(t))return;const base=grundStaerke(t.rep),yl=t.id===S.my&&!autoB('jugend')?t.youth:N.computerStufe;
    if(t.id===S.my){mitStrom(strom('zweiteSaison',S.season),zweiteSaison);mitStrom(strom('jugendSaison',S.season),jugendSaison);mitStrom(strom('zweiteAuffuellen',S.season),zweiteAuffuellen);} // dein Verein: Zweite und Jugendkader statt fertiger Aufrücker (K08)
    else for(let k=0;k<N.anzahl;k++){const pos=pick(N.positionen);const p=mkPlayer({pos,age:N.alter,str:Math.round(base-N.abschlag+riA(N.streuung)+yl),team:t.id,ct:N.vertrag});p.ej=t.id; // Eigengewächs (K27, U16)
      p.pot=Math.round(base-N.talentAbschlag+riA(N.talentStreuung)+yl*N.talentJeStufe);p.sal=Math.round(p.sal*N.gehalt/1000)*1000;addP(p);
      if(t.id===S.my)news(`Aus der Jugend: ${p.n} (${p.pos}, ${N.alter}) rückt in den Profikader auf. Talent ${stars(p)}.`,'good');}
    if(!stabMacht(t.id,'transfers'))return; // dein Verein füllt den Kader nur auf, solange der Verein die Transfers führt (K36)
    if(t.id===S.my&&transferSperreNaechste())return; // Transfersperre der neuen Saison gilt auch für die Automatik (K23a)
    kaderAuffuellen(t,base);
    const sq=squad(t.id);if(sq.length>Z.kaderMax)sq.sort((a,b)=>a.str-b.str).slice(0,sq.length-Z.kaderMax).forEach(p=>{p.team=-1;p.list=0;});});
  const fa=S.pl.filter(p=>p.team===-1);if(fa.length>Z.vereinsloseMax){fa.sort((a,b)=>a.str-b.str).slice(0,fa.length-Z.vereinsloseMax).forEach(p=>p.team=-2);statistikAbschied(fa.filter(p=>p.team===-2));S.pl=S.pl.filter(p=>p.team!==-2);reindex();}
  S.am.forEach(a=>a.str=riA(RW.amateurStaerke));
  const tag0=absTag(0);S.season++;S.plan=planFuer(S.season);S.tag=S.plan.start;fristenSaisonwechsel(absTag(0)-tag0); /* Fristen in Saisontagen rücken mit (Prüfung FC1) */
  /* Angebote für Spieler, die zum Saisonwechsel gegangen sind, gehen still. Am 30. Juni abgelaufene behandelt die Tagesroutine des 1. Juli wie an jedem Tag (Fuzz-Lauf 14.12., Prüfung JS5) */
  S.offers=(S.offers||[]).filter(o=>PIX.get(o.pid)&&PIX.get(o.pid).team===S.my);S.gespielt=-1;S.relSp=[];S.relSp2=[];S.res={1:[],2:[],3:[]};
  const sp=spielplanFuer(S.season);S.fx=sp.fx;S.plan.zeit=sp.zeit;initCup();supercupAnlegen(sm);const euTitelAlt=S.eu&&S.eu.titel;europaAnlegen(sm); // Europapokal (K37, U19a), eigener Strom. Die Titel der alten Saison für „Mitwachsend“ vorher merken (K43 §5)
  {const M=(S.finM&&S.finM.fin)||{},d={};for(const k in S.fin||{}){const x=(S.fin[k]||0)-(M[k]||0);if(Math.abs(x)>=1)d[k]=x;}S.fin=d;} /* am 1. Juli Gebuchtes gehört in die neue Saison, statt zwischen beiden zu verschwinden (Prüfung KO1) *//* TV-Gelder der neuen Saison zu Saisonbeginn festlegen (K23c), so hängen sie nicht davon ab, wann sie zuerst gebraucht werden */tvSaison();finanzenSaisonstart();/* Computer-Vereine bauen (K26b) */kiBauenSaison();/* und legen den Überschuss über der Rücklage an (K31 §3.3, Lauf 26) */kiUeberschuss();/* Investoren bei Computer-Vereinen danach (L4b, nur mit Schalter) */kiInvestorSaison();/* Ligaklausel des Trainervertrags (U12g) */vertragNeueSaison();S.att=[0,0];S.offers=S.offers.filter(o=>PIX.get(o.pid)&&PIX.get(o.pid).team===S.my);S.phase='play';S.summary=null;TDAY=null;TLG=0;LAST=null;
  stufeMitwachsen(sm,euTitelAlt); /* Mitwachsend (K43 §5): nach finanzenSaisonstart, damit ein Zuschuss in den Finanzen der neuen Saison steht (Prüfung GH1), vor setTarget wegen des Saisonziels */
  setTarget();werbungSaison();if(S.vhSkill!=null&&typeof vhLernen==='function')vhLernen(RF.werbung.verhandlung.lernen.saison); /* jede Saison etwas Erfahrung im Verhandeln (K35i) */if(!S.spons)sponsOffers(); /* alle Werbeflächen samt Brust zählen in werbungSaison herunter (K24a, seit K24c auch die Brust) */
  turnierSommer();S.lineup=besteElfDu();kabineNachSaisonwechsel();jubilaeumJahre(); /* EM/WM im Sommer (K13k, nur mit Länderspielen) */ // 10 Jahre im Verein (K34 §8, U13); Elf ohne Tribüne (Prüfung FI4)
  news(`Neue Saison ${S.season}/${(S.season+1)%100} in der ${ligaName(myT().lg)}: ${zielPlatz(S.target)} (mehr beim Vorstand). Trainingsauftakt am ${datumMittel(auftaktIst(myT()))}`,'good');save();}
// Kader auf die Sollstärke je Position bringen: zuerst Vereinslose, sonst erzeugte Spieler. Im Sommer für alle Computer-Vereine, und wenn du einen Verein mit zu kleinem Kader verlässt.
function kaderAuffuellen(t,base){const Z=RS,need=Z.kaderSoll;
  for(const pos in need){let have=squad(t.id).filter(p=>p.pos===pos).length;while(have<need[pos]){const fa=S.pl.filter(p=>p.team===-1&&p.pos===pos&&p.str<=base+Z.vereinslosBis).sort((a,b)=>b.str-a.str)[0];
      if(fa&&R()<Z.vereinslosChance){fa.team=t.id;fa.ct=riA(Z.vertrag.jahre);fa.sal=salaryFor(fa.str);integrationStart(fa);if(typeof wlMerken==='function')wlMerken(fa,-1,t.id,0);}else{const np=mkPlayer({pos,age:riA(Z.auffuellAlter),str:Math.round(base-Z.auffuellAbschlag+riA(Z.auffuellStreuung)),team:t.id});addP(np);integrationStart(np);}have++; /* FL5: wie planAuffuellen */}}}
// Dein alter Verein nach einem Jobwechsel (Lauf 22, T22.1): erst nach Positionen auf die Sollstärke, dann jede Gruppe des Kaderplans auf ihre Planstellen
// (planAuffuellen wie am Ende des Sommerfensters). Nur nach Positionen blieb eine Gruppe leer, etwa ohne Innenverteidiger. Eigener Strom, auch für tests/sim.js.
function altenVereinAuffuellen(alt){if(!alt||!aktiv(alt))return;mitStrom(strom('auffuellen',S.season,S.tag,alt.id),()=>{kaderAuffuellen(alt,grundStaerke(alt.rep));const l=squad(alt.id);planAuffuellen(alt,kaderplan(alt,l),l);});}
function mkJobs(){const J=RV.jobs,r=myT().rep-J.ansehenAbschlag+(ruf()-RV.ruf.start)*RV.ruf.jobsJePunkt, // Ruf als Trainer (K28 §5.4, U12a)
  weg=S.summary?[...ligenNaechste(S.summary)].filter(x=>x[1]>3).map(x=>x[0]):[]; /* nächste Saison in der Regionalliga, auch Zweitmannschaften (Prüfung JW2) */const c=S.teams.filter(t=>t.id!==S.my&&aktiv(t)&&!weg.includes(t.id)&&!euClFest(t.id)).sort((a,b)=>Math.abs(a.rep-r)-Math.abs(b.rep-r)).slice(0,J.kandidaten);S.jobs=shuffle(c).slice(0,J.angebote).map(t=>t.id);}
// Was am alten Verein hängt, beim Jobwechsel vor S.my=id (Prüfung KN): Profis aus der Zweiten zurück, Weiterverkaufsanteile der Jugend verfallen,
// Leihen beim neuen Verein ohne Kaufoption und mit vollem Gehalt, offene Presse-Aussagen verfallen, Fangespräch, Sponsorentag und Verlegungen neu,
// eine Transfersperre des neuen Vereins gilt für dich (die des alten bleibt dort, finanzenJobwechsel)
function vereinsDatenJobwechsel(alt,neuId){const sim=typeof zweiteSim==='function'?zweiteSim():null,zur=[];
  const zwV=S.zwV!=null&&S.zwV!==alt.id&&S.teams[S.zwV]?S.zwV:alt.id; /* S.zw kann in alten Spielständen noch einem früheren Verein gehören (Prüfung KO3) */
  (S.zw||[]).filter(p=>p.zwP).forEach(p=>{S.zw=S.zw.filter(x=>x!==p);S.pl.push(p);p.team=zwV;zur.push(p);});if(sim)squad(sim.id).filter(p=>p.zwP).forEach(p=>{p.team=alt.id;zur.push(p);});
  zur.forEach(p=>{delete p.zwP;p.list=0;PIX.set(p.id,p);});if(zur.length){rollenBerechnen(alt.id);if(zwV!==alt.id)rollenBerechnen(zwV);if(sim)rollenBerechnen(sim.id);}
  S.jgAb=[];S.pl.forEach(p=>{if(p.leihe&&p.team===neuId&&p.leihe.von!==neuId){p.leihe.anteil=1;p.leihe.option=0;}});
  const P=presseS();P.aussagen=(P.aussagen||[]).filter(a=>a.ok);S.fanG=null;S.sponsorTag=null;if(S.verlegt)delete S.verlegt[S.season];
  const n=S.teams[neuId];if(n&&n.lzSperre!=null&&n.lzSperre>=S.season)lzpS().sperre=n.lzSperre;
  if(n&&n.lzA===S.season&&lizenzVorNachweis()){const L=lzpS();L.s=S.season;L.geprueft=0;L.fehlt=Math.max(1,Math.round(-kiLiquiditaet(n)));n.lzA=null; /* Auflage des neuen Vereins gilt für dich (Prüfung KO2) */
    news(`Lizenz: Die Liga hat ${mitVerein('dat',n.name)} eine Auflage gemacht. Bis zum 31. Mai muss genug Geld da sein, sonst darfst du nächste Saison niemanden kaufen.`,'bad');}}
function takeJob(id){TF.sel=null;KF.sel=null; /* keine Auswahl aus dem alten Verein (Prüfung HP6) */const old=myT().name,alt=myT();LAST=null;S.letztesSpiel=null;kartenJobwechsel(id);statStation(id);presseS().antritt=1;presseS().urteil=null;S.pk=null;S.ifr=null;S.unv=null;S.maulkorb=0;S.tsKI=null;S.turnier=null;S.testspiele=[];S.lager=(S.lager||[]).filter(l=>l.saison!==S.season);if(S.nq){S.nq.aktiv=[];S.nq.angebot=null;S.nq.zuletzt=absTag(S.tag);} /* Nebenquests gehören zum alten Verein (Prüfung IB2) */ /* alle Lager der Saison gehören dem alten Verein (Prüfung EV7, EW1: auch beendete, sonst sperrten sie die Pause) */trainerJobwechsel(alt,id); // Stationen des Trainers mit Grund (K34 §5.7, U13), solange S.fired und S.ruecktritt noch gelten
versprechenJobwechsel();bauAbgeben();finanzenJobwechsel();marketingJobwechsel();verhJobwechsel(); /* Einigungen über Ablösen verfallen (Prüfung FC3) */vereinsDatenJobwechsel(alt,id);S.kenntnis={};S.auftraege=[];S.my=id;euOhneClStart(); /* Leicht: Champions League tauschen, solange nicht ausgelost (K43, Prüfung GD2) */finanzenStart();vertragNeu(id);myT().glaub=glaubNeu();stabMitnehmen(alt.id);neubeginnStart(id); /* neuer Trainer: Reservisten hoffen, in den ersten 5 Pflichtspielen zählt keine Bank (K14f, FM5) */
  altenVereinAuffuellen(alt); // dein alter Verein ist jetzt ein Computer-Verein und füllt seinen Kader sofort auf
  S.kapFrei={s:S.season,bis:S.tag+14};S.fired=0;S.ult=null;S.ruecktritt=0;S.trust=RV.neuerJob;S.offers=[];S.constr=null;S.loan=0;S.fin={};S.att=[0,0];setTarget();werbungNeuerVerein();if(!S.spons||S.sponsOffers===null){S.spons=null;sponsOffers();}werbungOffen();S.lineup=bestXI(id,myT().form);
  news(`Neuer Job: ${S.mgr} übernimmt ${mitVerein('akk',myT().name)} (vorher ${old}). ${zielPlatz(S.target)}, mehr beim Vorstand.`,'good');save();closeOv();TAB='buero';if(typeof szeneZeigen==='function')szeneZeigen('szene_vorstand_vertrag',{immer:true,text:'Neuer Vertrag'});render();if(S.phase==='end')showSummary();} /* Szene zum neuen Job vor dem Zeichnen, das Zielgespräch geht danach auf (W5d15, ID9, W5g3) */
