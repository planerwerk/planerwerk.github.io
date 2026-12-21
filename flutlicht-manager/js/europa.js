// Europapokal (K37, U19a): Champions League, Europa League, Conference League mit Ligaphase und K.-o.-Runden nach dem Modus seit 2024/25.
// Teilnehmer: deutsche Vereine nach Tabelle und Pokal der Vorsaison (erste Saison: daten/termine.js), Auslandsvereine aus dem Pool (K32) nach Kontingent, Ansehen und Zufall.
// Spiele mit deutscher Beteiligung laufen durch die Engine. Der Auslandsverein spielt dort als Block mit seiner Teamstärke (wie die Amateure im Pokal), die Torschützen kommen aus seinen Kernspielern.
// Ausland gegen Ausland: Kurzrechnung im eigenen Strom. Seit U19b: Prämien und Wertsäule für deutsche Vereine, Ansehen zum Saisonwechsel, Vertrauen des Vorstands, Titel in der Vitrine.
// Im Spielstand: S.eu = {s, v (Zähler für den Terminindex), vor {cl, el, ecl} Titelverteidiger, titel {cl, el, ecl} Sieger dieser Saison, geld {Verein: Prämien der Saison}, cl/el/ecl: {t Teilnehmer, q, lp, ko}}
//   lp: [heim, gast, spieltag, tag, heimtore, gasttore]. q und ko.po bis ko.hf: [x (Rückspiel zu Hause), y, hinspiel [tore y, tore x] | null, rückspiel [tore x, tore y, elfmeter | null] | null].
//   ko.fin: [x, y, ergebnis [tore x, tore y, elfmeter | null] | null] auf neutralem Platz.
const EU_WB=['cl','el','ecl'],EU_KO=['po','af','vf','hf','fin'];
const EU_RUNDE={q:'Play-off-Runde der Qualifikation',lp:'Ligaphase',po:'K.-o.-Play-offs',af:'Achtelfinale',vf:'Viertelfinale',hf:'Halbfinale',fin:'Finale'};
const euName=wb=>REU.wb[wb].name;
const euRep=id=>id>=AV0?avVon(id).rep:S.teams[id].rep;
const euLand=id=>id>=AV0?avVon(id).land:'GER';
const euDe=id=>id<AV0;
const euAktiv=()=>!!S.eu&&S.eu.s===S.season;

// ---------- Termine ----------
// Absolute Tage der Saison, verschoben wie alle Rahmentermine (K01). Ein Finale nach dem letzten Spieltag rückt auf den Tag vor dem Saisonende (K37 §4.4).
function euPlanFuer(saison,ende){const T=TERMINE_2026.europa,sh=schiebung(saison),t=iso=>tagAusDatum(iso,saison,sh),zw=x=>Array.isArray(x)?[t(x[0]),t(x[1])]:[t(x),t(x)],P={};
  EU_WB.forEach(wb=>{const W=T[wb];P[wb]={min:minute(W.zeit),los:t(W.los),liga:W.liga.map(zw),losPo:t(W.losPo),losAf:t(W.losAf),fin:Math.min(t(W.fin),ende-1)};
    ['po','af','vf','hf'].forEach(r=>{P[wb][r]=W[r].map(zw);});if(W.quali)P[wb].quali=W.quali.map(zw);});return P;}
const euPlan=()=>S.plan.eu||(S.plan.eu=euPlanFuer(S.season,S.plan.ende));

// ---------- Teamstärke der Auslandsvereine ----------
// Mittel der elf Besten aus Kernspielern (K32 §3.1) und Ergänzung mit der Grundstärke aus dem Ansehen, mal Faktor (Kalibrierung, AW13). Je Tag zwischengespeichert.
let EUST={k:null,m:null};
function euStaerke(id){const k=STAND_NR+'/'+S.seed+'/'+S.season+'/'+S.tag+'/'+(S.ausland?S.ausland.pl.length:0);if(EUST.k!==k)EUST={k,m:new Map()};if(EUST.m.has(id))return EUST.m.get(id);
  const v=avVon(id),g=avStaerke(v),l=avKader(id).map(p=>p.str).sort((a,b)=>b-a).slice(0,11);while(l.length<11)l.push(g);
  const x=REU.staerke.faktor*l.reduce((s,y)=>s+y,0)/11;EUST.m.set(id,x);return x;}
// Torschützen eines Auslandsvereins: Stürmer doppelt, übrige Feldspieler einfach
const euTorschuetzen=id=>avKader(id).filter(p=>p.pos!=='TW').flatMap(p=>p.pos==='ST'?[p.n,p.n]:[p.n]);
// Ausland gegen Ausland ohne Engine (K37 §5.2): erwartete Tore aus dem Verhältnis der Stärken, im K.-o.-Spiel Verlängerung und Elfmeterschießen
// Stärke für die Kurzrechnung: Auslandsverein wie oben, deutscher Verein (nur beim Nachholen) mit seiner Kaderstärke
const euSt=id=>euDe(id)?teamLevel(id)*REU.staerke.faktor:euStaerke(id);
function euKurz(h,a,o){const K=REU.kurz,q=euSt(h)*(o.neutral?1:K.heim)/euSt(a),xh=clamp(K.tore*Math.pow(q,K.exp),0.2,5),xa=clamp(K.tore*Math.pow(1/q,K.exp),0.1,5);
  let hg=poisson(xh),ag=poisson(xa),pen=null;const agg=o.agg||[0,0],gleich=()=>hg+agg[0]===ag+agg[1];
  if(o.ko&&gleich()){hg+=poisson(xh*K.verl);ag+=poisson(xa*K.verl);if(gleich())pen=shootout();}
  return{h,a,hg,ag,pen};}

// ---------- Geld und Ansehen (K37 §5.3, §5.4, U19b) ----------
// Betrag aus REGELN.europa.geld mal Faktor (bis K23c 0,2), auf 1.000 gerundet
const euGeldWert=(wb,k,n=1)=>Math.round((REU.geld[wb][k]||0)*n*REU.geld.faktor/1000)*1000;
// Zahlung an einen deutschen Verein: dein Verein bucht „Europapokal“, Computer-Vereine aufs Konto. S.eu.geld zählt je Verein mit (Finanzseite, Tests).
function euZahlen(tid,betrag,grund){if(!betrag||!euDe(tid))return;S.eu.geld=S.eu.geld||{};S.eu.geld[tid]=(S.eu.geld[tid]||0)+betrag;
  if(tid===S.my){money('Europapokal',betrag);if(grund)news(`Europapokal: ${grund}, ${fmt(betrag)}.`,'good');}else S.teams[tid].cash+=betrag;}
// Mit der Auslosung der Ligaphase: Startgeld und Wertsäule (Schnitt × 2 × (37 − Rang des Ansehens) / 37)
function euStartgeld(wb){const W=S.eu[wb],rang=W.t.slice().sort((a,b)=>euRep(b)-euRep(a));
  W.t.filter(euDe).forEach(id=>euZahlen(id,euGeldWert(wb,'start')+euGeldWert(wb,'wert',2*(37-(rang.indexOf(id)+1))/37),`Startgeld und Wertsäule der ${euName(wb)}`));}
// Nach der Ligaphase: Rangprämie (Platz 1 bekommt 36 Anteile, Platz 36 einen), dazu wo recherchiert ein Bonus für Platz 1–8 und 9–16
function euRangpraemie(wb){const G=REU.geld[wb];if(!G.rang&&!G.top8&&!G.top16)return;
  euTabelle(wb).forEach((r,i)=>euZahlen(r.id,euGeldWert(wb,'rang',36-i)+(i<8?euGeldWert(wb,'top8'):i<16?euGeldWert(wb,'top16'):0),`Rangprämie für Platz ${i+1} der Ligaphase`));}
// Beim Erreichen einer K.-o.-Runde
function euRundenGeld(wb,r){(S.eu[wb].ko[r]||[]).forEach(k=>[k[0],k[1]].forEach(id=>euZahlen(id,euGeldWert(wb,r),`${EU_RUNDE[r]} der ${euName(wb)} erreicht`)));}
// Ansehen zum Saisonwechsel (saison.js, vor dem neuen Europapokal): erreichte Runde mal Anteil des Wettbewerbs
function euAnsehen(tid){if(!S.eu||tid>=AV0)return 0;const A=REU.ansehen;let x=0;
  EU_WB.forEach(wb=>{const W=S.eu[wb];if(!W||!W.t.includes(tid))return;const drin=r=>(W.ko[r]||[]).some(k=>k[0]===tid||k[1]===tid);
    x+=(S.eu.titel[wb]===tid?A.titel:drin('fin')||drin('hf')?A.hf:drin('vf')?A.vf:drin('af')?A.af:0)*A.anteil[wb];});return Math.round(x);}

// ---------- Länderwertung, Interesse, Nebenziel (U19c) ----------
// Länderwertung einer Saison: Punkte für Siege und Remis (nach 90 oder 120 Minuten), je Land geteilt durch die Zahl seiner Vereine (mit der Qualifikation)
function euLaenderwertung(E){if(!E)return[];const W=REU.wertung,m=new Map(),gesehen=new Set(),zeile=l=>{if(!m.has(l))m.set(l,{land:l,p:0,n:0});return m.get(l);},
    pkt=(id,gf,ga)=>{zeile(euLand(id)).p+=gf>ga?W.sieg:gf===ga?W.remis:0;};
  EU_WB.forEach(wb=>{const X=E[wb];[...X.t,...(X.q?[X.q[0],X.q[1]]:[])].forEach(id=>{if(gesehen.has(id))return;gesehen.add(id);zeile(euLand(id)).n++;});
    (X.lp||[]).forEach(([h,a,,,hg,ag])=>{if(hg!=null){pkt(h,hg,ag);pkt(a,ag,hg);}});
    const duell=k=>{if(k.length===3){if(k[2]){pkt(k[0],k[2][0],k[2][1]);pkt(k[1],k[2][1],k[2][0]);}return;}
      if(k[2]){pkt(k[1],k[2][0],k[2][1]);pkt(k[0],k[2][1],k[2][0]);}if(k[3]){pkt(k[0],k[3][0],k[3][1]);pkt(k[1],k[3][1],k[3][0]);}};
    if(X.q)duell(X.q);EU_KO.forEach(r=>(X.ko[r]||[]).forEach(duell));});
  return[...m.values()].filter(x=>x.n>0).map(x=>Object.assign(x,{w:Math.round(x.p/x.n*100)/100})).sort((a,b)=>b.w-a.w||b.p-a.p);}
const euLandName=l=>(nation(l)||{name:l}).name;
// Wechselinteresse (vertraege.js wechselInteresse): Spieler wollen eher zu einem Verein im Europapokal
const euInteresse=tid=>{if(!euAktiv()||tid==null||tid<0)return 0;const wb=EU_WB.find(w=>S.eu[w].t.includes(tid));return wb?REU.interesse[wb]:0;};
// Nebenziel des Vorstands (vorstand.js): K.-o.-Play-offs erreichen, in der Champions League ab REU.ziel.afAbAnsehen das Achtelfinale
function euZielMoeglich(){const wb=euMeinWb();if(!wb||!S.eu[wb].t.includes(S.my))return null;return{wb,min:wb==='cl'&&myT().rep>=REU.ziel.afAbAnsehen?'af':'po'};}
function euZielStand(z,ende){const W=euAktiv()&&S.eu[z.wb];if(!W||!W.t.includes(S.my))return ende?'verfehlt':'offen';
  const mit=k=>k[0]===S.my||k[1]===S.my,tb=euLigaFertig(z.wb)?euTabelle(z.wb).findIndex(r=>r.id===S.my):-1;
  if(z.min==='po'&&tb>=0)return tb<24?'erfuellt':'verfehlt';
  if(z.min==='af'){if((W.ko.af||[]).some(mit)||(tb>=0&&tb<8))return'erfuellt';if(tb>=24)return'verfehlt';const k=(W.ko.po||[]).find(mit),s=k?euSieger(k):null;if(s!=null)return s===S.my?'erfuellt':'verfehlt';}
  return ende?'verfehlt':'offen';}

// ---------- Teilnehmer (K37 §5.1) ----------
// Deutsche Vereine nach Abschlusstabelle und Pokalsieger der Vorsaison. sm fehlt in der ersten Saison: dann die echten Starter.
// fuenf: Deutschland hat über die Länderwertung einen Platz mehr in der Champions League (U19c), dann rücken alle Plätze danach um eins nach.
function euDeutsche(sm,fuenf){const out={cl:[],el:[],ecl:[]};
  if(!sm){const ix={};S.teams.forEach(t=>{ix[t.sh]=t.id;});EU_WB.forEach(wb=>(TERMINE_2026.europaStart[wb]||[]).forEach(k=>{if(ix[k]!=null)out[wb].push(ix[k]);}));return out;}
  const P0=REU.plaetze,o=fuenf?1:0,P={cl:fuenf?[...P0.cl,P0.cl[P0.cl.length-1]+1]:P0.cl,el:P0.el.map(p=>p+o),ecl:P0.ecl.map(p=>p+o),nachruecken:{el:P0.nachruecken.el+o,ecl:P0.nachruecken.ecl+o}};
  // Ein Amateurverein als Pokalsieger (Kennung ab 1000) spielt nicht mit: sein Platz geht wie bei einem schon qualifizierten Pokalsieger an die Liga (cp 0)
  const an=p=>{const t=S.teams.find(x=>x.lastLg===1&&x.lastPos===p);return t?t.id:null;},cw=sm.cup,cp=cw==null?99:cw>=1000?0:S.teams[cw].lastLg===1?S.teams[cw].lastPos:99;
  P.cl.forEach(p=>out.cl.push(an(p)));P.el.forEach(p=>out.el.push(an(p)));
  if(cw!=null)out.el.push(cp<=P.el[P.el.length-1]?an(P.nachruecken.el):cw); // Pokalsieger schon über die Liga dabei: der Nächste rückt nach
  out.ecl.push(an(cw!=null&&cp<=P.ecl[0]?P.nachruecken.ecl:P.ecl[0]));
  EU_WB.forEach(wb=>{out[wb]=out[wb].filter((x,i,l)=>x!=null&&l.indexOf(x)===i);});return out;}
// Titelverteidiger (K37 §5.1): Champions League und Europa League in die Champions League, Conference League in die Europa League. Ein deutscher nimmt keinen Bundesliga-Platz weg.
function euTitelDeutsch(de,vor){if(!vor)return;const rang=w=>EU_WB.indexOf(w);
  EU_WB.forEach(wb=>{const id=vor[wb];if(id==null||!euDe(id))return;const ziel=REU.wb[wb].titel,jetzt=EU_WB.find(w=>de[w].includes(id));
    if(jetzt&&rang(jetzt)<=rang(ziel))return;if(jetzt)de[jetzt]=de[jetzt].filter(x=>x!==id);de[ziel].push(id);});}
// Schwierigkeit (K43, 26.11., vorläufig): Auf „Leicht“ spielt dein Verein nicht in der Champions League. Sein Platz geht an den ersten deutschen Verein aus der Europa League,
// dein Verein spielt dafür Europa League. Die Zahl der Plätze bleibt gleich, nur die Zuordnung tauscht. Ohne Zufall.
function euOhneClAufLeicht(dt){if(typeof S==='undefined'||!S||!stufe().ohneCL||!dt.cl.includes(S.my))return;const e=dt.el.find(x=>x!==S.my);dt.cl=dt.cl.filter(x=>x!==S.my);
  if(e!=null){dt.el=dt.el.filter(x=>x!==e);dt.cl.push(e);}dt.el=[S.my,...dt.el.filter(x=>x!==S.my)];euOhneClMeldung(e);}
// Meldung mit Grund (Prüfung GD4)
function euOhneClMeldung(e){if(S.news)news(`Schwierigkeit „Leicht“: Die Champions League gibt es erst ab „Normal“. Dein Verein spielt diese Saison Europa League${e!=null?`, sein Platz in der Champions League geht ${mitVerein('an',tn(e))}`:''}.`,'');}
// Erste Saison (echte Starter 2026/27): Die Welt steht schon, bevor du einen Verein wählst. stufeAnwenden tauscht deshalb hier, solange noch nicht ausgelost ist.
// Ebenso beim Jobwechsel zu einem Verein in der Champions League vor der Auslosung (takeJob, Prüfung GD2).
function euOhneClStart(){if(!euAktiv()||!stufe().ohneCL||S.eu.cl.lp||S.eu.el.lp)return;const cl=S.eu.cl.t,el=S.eu.el.t;if(!cl.includes(S.my))return;
  const e=el.find(x=>x!==S.my&&euDe(x))??el.find(x=>x!==S.my);S.eu.cl.t=cl.filter(x=>x!==S.my);S.eu.el.t=[S.my,...el.filter(x=>x!==S.my&&x!==e)];
  if(e!=null)S.eu.cl.t=[...S.eu.cl.t.filter(euDe),e,...S.eu.cl.t.filter(x=>!euDe(x))];euOhneClMeldung(e);}
// Nach der Auslosung lässt sich nicht mehr tauschen: Auf Leicht bietet dann kein Verein aus der Champions League dir einen Job an (mkJobs, Jobangebot, Rettung; Prüfung GD2)
const euClFest=id=>!!stufe().ohneCL&&S.phase==='play'&&euAktiv()&&S.eu.cl.t.includes(id)&&!!(S.eu.cl.lp||S.eu.el.lp); // nach dem Saisonende und in der Sommerpause entscheidet europaAnlegen neu (Hinweis aus Prüfung GF)
// Auslandsvereine: je Land nach Ansehen plus Zufall, zuerst die Champions League. Fehlen Plätze, die Nächsten aus allen Ländern. Titelverteidiger sind fest dabei.
function euAuslandWaehlen(bedarf,vor,plus=[]){const Z=REU.zufall,sc=(S.ausland?S.ausland.v:[]).map((v,i)=>({id:AV0+i,land:v.land,w:v.rep+(R()*2-1)*Z,fest:false}));
  const used=new Set(),out={cl:[],el:[],ecl:[]},nimm=(wb,x)=>{used.add(x.id);out[wb].push(x);};
  if(vor)EU_WB.forEach(wb=>{const id=vor[wb],x=id!=null&&!euDe(id)?sc[id-AV0]:null;if(x&&!used.has(x.id)){x.fest=true;nimm(REU.wb[wb].titel,x);}});
  EU_WB.forEach(wb=>{const K=Object.assign({},REU.laender[wb]);if(wb==='cl')plus.forEach(l=>{if(l!=='GER')K[l]=(K[l]||0)+1;}); // Länderwertung: ein Platz mehr (U19c)
    for(const land in K)sc.filter(x=>x.land===land&&!used.has(x.id)).sort((a,b)=>b.w-a.w).slice(0,K[land]).forEach(x=>nimm(wb,x));
    sc.filter(x=>!used.has(x.id)).sort((a,b)=>b.w-a.w).slice(0,Math.max(0,bedarf[wb]-out[wb].length)).forEach(x=>nimm(wb,x));
    out[wb].sort((a,b)=>b.w-a.w);while(out[wb].length>bedarf[wb]){const i=out[wb].map(x=>!x.fest).lastIndexOf(true);if(i<0)break;used.delete(out[wb][i].id);out[wb].splice(i,1);}});
  return{cl:out.cl.map(x=>x.id),el:out.el.map(x=>x.id),ecl:out.ecl.map(x=>x.id),quali:sc.filter(x=>!used.has(x.id)).sort((a,b)=>b.w-a.w).slice(0,REU.quali).map(x=>x.id)};}
// Saisonwechsel (saison.js newSeasonLauf) und neue Welt (welt.js buildWorld, ohne sm): Teilnehmer aller drei Wettbewerbe, eigener Strom 'europa'
function europaAnlegen(sm){const vor=S.eu&&S.eu.titel?S.eu.titel:null,wv=sm&&S.eu?euLaenderwertung(S.eu).map(x=>({land:x.land,w:x.w})):[],plus=wv.slice(0,REU.wertung.plaetze).map(x=>x.land);
  S.eu=null;if(!S.ausland||!S.ausland.v.length)return;
  mitStrom(strom('europa',S.season),()=>{const dt=euDeutsche(sm,plus.includes('GER'));euTitelDeutsch(dt,vor);euOhneClAufLeicht(dt);
    const a=euAuslandWaehlen({cl:36-dt.cl.length,el:36-dt.el.length,ecl:36-dt.ecl.length},vor,plus);
    S.eu={s:S.season,v:1,vor,wv,plus,titel:{cl:null,el:null,ecl:null},cl:{t:[...dt.cl,...a.cl],lp:null,ko:{}},el:{t:[...dt.el,...a.el],lp:null,ko:{}},ecl:{t:a.ecl.slice(),lp:null,ko:{},q:null}};
    // Der deutsche Starter der Conference League spielt die Play-off-Runde der Qualifikation gegen einen der besten übrigen Auslandsvereine (K37 §4.2)
    dt.ecl.forEach(id=>{const g=a.quali.length?a.quali[Math.floor(R()*a.quali.length)]:null;if(g!=null&&!S.eu.ecl.q)S.eu.ecl.q=[id,g,null,null];else S.eu.ecl.t.push(id);});});
  if(S.eu.ecl.q)euVerlegen('ecl','q');
  if(sm&&plus.length)news(`Länderwertung ${S.season-1}/${S.season%100}: ${plus.map(euLandName).join(' und ')} ${plus.length>1?'bekommen':'bekommt'} diese Saison einen Platz mehr in der Champions League.${plus.includes('GER')?' Damit spielt auch der Fünfte der Bundesliga dort.':''}`,plus.includes('GER')?'good':'');
  if(sm){const m=euMeinWb();if(m)news(m==='ecl'&&S.eu.ecl.q&&S.eu.ecl.q[0]===S.my?`Europapokal: Dein Verein spielt die Play-off-Runde der Qualifikation zur Conference League gegen ${tn(S.eu.ecl.q[1])} (${datumKurz(euPlan().ecl.quali[0][0])} und ${datumKurz(euPlan().ecl.quali[1][0])}).`
    :`Europapokal: Dein Verein spielt in der ${euName(m)}. Die Ligaphase wird am ${datumKurz(euPlan()[m].los)} ausgelost.`,'good');}}
const euMeinWb=()=>euAktiv()?EU_WB.find(wb=>S.eu[wb].t.includes(S.my)||(S.eu[wb].q&&S.eu[wb].q.includes(S.my)&&euSieger(S.eu[wb].q)==null))||null:null; // Qualifikation nur, solange sie offen ist

// ---------- Auslosung der Ligaphase (K37 §4.3) ----------
// Vier Töpfe zu neun: Tage 0 bis 2 je zwei Spiele im eigenen Topf (Kreis k gegen k+1, k hat Heimrecht) und ein Spiel gegen den Partnertopf (0-1, 2-3),
// Tag 3 das zweite gegen den Partnertopf mit anderem Gegner, Tage 4 bis 7 je zwei gegen die Töpfe der Paarungen 0-2/1-3 und 0-3/1-2.
// So spielt jeder Verein an jedem Spieltag genau einmal, je Topf zwei Gegner, einmal zu Hause und einmal auswärts.
function euPlan4(P){const M=[],N=9,add=(h,a,d)=>M.push([h,a,d]);
  for(let p=0;p<4;p++){[0,2,4,6].forEach(k=>add(P[p][k],P[p][k+1],0));[1,3,5,7].forEach(k=>add(P[p][k],P[p][k+1],1));add(P[p][8],P[p][0],2);}
  [[0,1],[2,3]].forEach(([a,b])=>{const m=[0,...shuffle([1,2,3,4,5,6,7]),8];add(P[a][8],P[b][8],0);add(P[a][0],P[b][0],1);for(let k=1;k<=7;k++)add(P[a][k],P[b][m[k]],2);
    let g;do g=shuffle([...Array(N).keys()]);while(g.some((x,k)=>x===m[k]));for(let k=0;k<N;k++)add(P[b][g[k]],P[a][k],3);});
  [[[0,2],[1,3]],[[0,3],[1,2]]].forEach((paare,j)=>paare.forEach(([a,b])=>{const h=shuffle([...Array(N).keys()]),s=1+Math.floor(R()*(N-1));
    for(let k=0;k<N;k++){add(P[a][k],P[b][h[k]],4+2*j);add(P[b][h[(k+s)%N]],P[a][k],5+2*j);}}));
  return M;}
// Sechs Töpfe zu sechs (Conference League): Tag 0 im eigenen Topf, Tage 1 bis 5 gegen die übrigen Töpfe (Rundenplan für sechs), danach drei Heim- und drei Auswärtsspiele je Verein
function euPlan6(P){const M=[],N=6;for(let p=0;p<6;p++)for(let k=0;k<N;k+=2)M.push([P[p][k],P[p][k+1],0]);
  for(let r=0;r<5;r++)[[5,r],[(r+1)%5,(r+4)%5],[(r+2)%5,(r+3)%5]].forEach(([a,b])=>{const h=shuffle([...Array(N).keys()]);for(let k=0;k<N;k++)M.push(R()<0.5?[P[a][k],P[b][h[k]],r+1]:[P[b][h[k]],P[a][k],r+1]);});
  euHeimAusgleich(M,3);return M;}
// Heimrecht ausgleichen: von einem Verein mit zu vielen Heimspielen über eine Kette getauschter Heimrechte zu einem mit zu wenigen
function euHeimAusgleich(M,soll){const H=new Map();M.forEach(m=>{H.set(m[0],(H.get(m[0])||0)+1);if(!H.has(m[1]))H.set(m[1],0);});
  for(let it=0;it<M.length;it++){const u=[...H.keys()].find(x=>H.get(x)>soll);if(u==null)return;const prev=new Map([[u,null]]),q=[u];let ziel=null;
    while(q.length&&ziel==null){const x=q.shift();for(const m of M){if(m[0]!==x||prev.has(m[1]))continue;prev.set(m[1],m);if(H.get(m[1])<soll){ziel=m[1];break;}q.push(m[1]);}}
    if(ziel==null)return;let y=ziel;while(y!==u){const m=prev.get(y),x=m[0];m[0]=y;m[1]=x;H.set(x,H.get(x)-1);H.set(y,H.get(y)+1);y=x;}}}
// Kein Gegner aus dem eigenen Land, höchstens max aus demselben Land
// Kosten einer Auslosung: 10 je Spiel zweier Vereine aus demselben Land, 1 je Gegner über der Höchstzahl aus einem Land. M: Spiele zwischen Plätzen, A: Verein je Platz.
function euLosKosten(M,A,max){const c=new Map();let k=0;
  for(const[h,a]of M){const th=A[h],ta=A[a],lh=euLand(th),la=euLand(ta);if(lh===la)k+=10;
    [[th,la],[ta,lh]].forEach(([t,l])=>{let m=c.get(t);if(!m){m={};c.set(t,m);}m[l]=(m[l]||0)+1;if(m[l]>max)k++;});}return k;}
// Der Bauplan legt fest, welcher Platz gegen welchen spielt. Gezogen wird, wer auf welchem Platz im Topf steht. Danach tauscht die Auslosung Vereine innerhalb eines Topfs,
// solange das die Kosten nicht erhöht (ein Tausch im Topf erhält Spieltage, Heimspiele und Gegner je Topf), bis kein Konflikt bleibt. Sonst neuer Bauplan, zuletzt ohne Höchstzahl.
function euLigaphaseLosen(wb){const W=S.eu[wb],A0=REU.auslosung,vor=S.eu.vor&&S.eu.vor[wb],n=REU.wb[wb].toepfe,T=W.t.slice().sort((a,b)=>(b===vor)-(a===vor)||euRep(b)-euRep(a));
  if(T.length!==REU.wb[wb].teams){W.lp=[];return;}const g=T.length/n,platz=Array.from({length:n},(_,p)=>Array.from({length:g},(_,k)=>p*g+k));let M=null,A=null,best=Infinity;
  for(let v=0;v<A0.versuche&&best>0;v++){const m=n===4?euPlan4(platz):euPlan6(platz),a=[],max=v<A0.ohneHoechstzahl?A0.hoechstzahl:99;
    for(let p=0;p<n;p++)shuffle(T.slice(p*g,p*g+g)).forEach((id,k)=>{a[p*g+k]=id;});let k=euLosKosten(m,a,max);
    for(let it=0;it<A0.tausch&&k>0;it++){const p=Math.floor(R()*n),i=p*g+Math.floor(R()*g),j=p*g+Math.floor(R()*g);if(i===j)continue;[a[i],a[j]]=[a[j],a[i]];const k2=euLosKosten(m,a,max);if(k2<=k)k=k2;else[a[i],a[j]]=[a[j],a[i]];}
    if(k<best){best=k;M=m;A=a;}}
  M=M.map(([h,a,d])=>[A[h],A[a],d]);
  const tage=euPlan()[wb].liga,reihe=shuffle([...Array(tage.length).keys()]),je={};M.forEach(m=>{const md=reihe[m[2]];(je[md]=je[md]||[]).push(m);});
  W.lp=[];Object.keys(je).forEach(md=>shuffle(je[md]).forEach((m,i)=>W.lp.push([m[0],m[1],+md,tage[md][i%2],null,null])));W.lp.sort((x,y)=>x[2]-y[2]||x[3]-y[3]);S.eu.v++;
  euVerlegen(wb,'lp');euStartgeld(wb);const mein=W.lp.filter(m=>m[0]===S.my||m[1]===S.my);
  if(mein.length)news(`Auslosung ${euName(wb)}: Deine Gegner in der Ligaphase sind ${mein.map(m=>`${tn(m[0]===S.my?m[1]:m[0])} (${m[0]===S.my?'H':'A'})`).join(', ')}.`,'good');}

// ---------- Tabelle und K.-o.-Runden (K37 §4.4) ----------
// Punkte, Tordifferenz, Tore, Auswärtstore, Siege, zuletzt Ansehen (statt des UEFA-Koeffizienten)
function euTabelle(wb){const W=euAktiv()&&S.eu[wb];if(!W||!W.lp)return[];const m=new Map();W.t.forEach(id=>m.set(id,{id,sp:0,s:0,u:0,n:0,t:0,g:0,aw:0,p:0}));
  W.lp.forEach(([h,a,,,hg,ag])=>{const H=m.get(h),A=m.get(a);if(hg==null||!H||!A)return;H.sp++;A.sp++;H.t+=hg;H.g+=ag;A.t+=ag;A.g+=hg;A.aw+=ag;
    if(hg>ag){H.s++;H.p+=3;A.n++;}else if(hg<ag){A.s++;A.p+=3;H.n++;}else{H.u++;A.u++;H.p++;A.p++;}});
  return[...m.values()].sort((x,y)=>y.p-x.p||(y.t-y.g)-(x.t-x.g)||y.t-x.t||y.aw-x.aw||y.s-x.s||euRep(y.id)-euRep(x.id));}
const euLigaFertig=wb=>{const W=S.eu[wb];return!!W.lp&&W.lp.length>0&&W.lp.every(m=>m[4]!=null);};
// Sieger eines Duells (Hin- und Rückspiel) oder des Finales, null solange offen
function euSieger(k){if(k.length===3){const e=k[2];return e?winner({h:k[0],a:k[1],hg:e[0],ag:e[1],pen:e[2]}):null;}
  const[x,y,l1,l2]=k;if(!l1||!l2)return null;const gx=l1[1]+l2[0],gy=l1[0]+l2[1];return gx>gy?x:gy>gx?y:(l2[2]&&l2[2][0]>l2[2][1]?x:y);}
// Wie weit dein Verein in seinem Wettbewerb kam (9.12.2026): 'sieger', die Runde, in der er ausschied, oder null, solange er dabei ist.
// Vorher hieß es nach dem Aus weiter „Dein Verein spielt in der Champions League“.
function euMeinAus(wb){const W=S.eu[wb],me=S.my;if(!W)return null;
  for(const r of EU_KO.slice().reverse()){const k=(W.ko[r]||[]).find(x=>x[0]===me||x[1]===me);if(k){const s=euSieger(k);return s==null?null:s!==me?EU_RUNDE[r]:r==='fin'?'sieger':null;}}
  const i=euTabelle(wb).findIndex(x=>x.id===me);if(i>=24&&euLigaFertig(wb))return`${EU_RUNDE.lp}, Platz ${i+1}`;
  if(W.q&&W.q.includes(me)){const s=euSieger(W.q);if(s!=null&&s!==me)return EU_RUNDE.q;} /* Aus in der Qualifikation (Prüfung IN1) */
  return null;}
// Play-offs: 9/10 gegen 23/24, 11/12 gegen 21/22, 13/14 gegen 19/20, 15/16 gegen 17/18, gelost nur innerhalb der Platzpaare, der besser Platzierte hat das Rückspiel zu Hause
function euPlayoffsLosen(wb){const W=S.eu[wb],tb=euTabelle(wb).map(r=>r.id),T=[];
  for(let j=0;j<4;j++){const u=shuffle([tb[23-2*j],tb[22-2*j]]);T.push([tb[8+2*j],u[0],null,null],[tb[9+2*j],u[1],null,null]);}
  W.ko.po=T;S.eu.v++;euVerlegen(wb,'po');euLosMeldung(wb,'po');euRangpraemie(wb);euRundenGeld(wb,'po');}
// Achtelfinale: Platz 1/2 gegen die Sieger aus 15/16 – 17/18, 3/4 aus 13/14 – 19/20, 5/6 aus 11/12 – 21/22, 7/8 aus 9/10 – 23/24.
// Turnierbaum in der Reihenfolge 1, 8, 4, 5, 2, 7, 3, 6 (Platz 1 und 2 treffen sich erst im Finale). Wer von einem Platzpaar oben steht, wird gelost.
function euAchtelfinaleLosen(wb){const W=S.eu[wb],tb=euTabelle(wb).map(r=>r.id),sg=W.ko.po.map(euSieger);
  const s=[0,1,2,3].map(j=>shuffle([tb[2*j],tb[2*j+1]])),g=[0,1,2,3].map(j=>shuffle([sg[2*(3-j)],sg[2*(3-j)+1]])),T=(o,j)=>[s[j][o],g[j][o],null,null];
  W.ko.af=[T(0,0),T(0,3),T(0,1),T(0,2),T(1,0),T(1,3),T(1,1),T(1,2)];S.eu.v++;euVerlegen(wb,'af');euLosMeldung(wb,'af');euRundenGeld(wb,'af');}
// Viertelfinale bis Finale aus dem Baum: Nachbarn treffen sich, Heimrecht im Rückspiel für den in der Ligaphase besser Platzierten
function euNaechsteRunde(wb,r){const W=S.eu[wb],sg=W.ko[EU_KO[EU_KO.indexOf(r)-1]].map(euSieger),rang=new Map(euTabelle(wb).map((x,i)=>[x.id,i])),T=[];
  for(let i=0;i<sg.length;i+=2){const[a,b]=[sg[i],sg[i+1]].sort((p,q)=>rang.get(p)-rang.get(q));T.push(r==='fin'?[a,b,null]:[a,b,null,null]);}
  W.ko[r]=T;S.eu.v++;euVerlegen(wb,r);euLosMeldung(wb,r);euRundenGeld(wb,r);}
function euLosMeldung(wb,r){const k=(S.eu[wb].ko[r]||[]).find(x=>x[0]===S.my||x[1]===S.my);if(!k)return;const o=k[0]===S.my?k[1]:k[0],P=euPlan()[wb];
  news(r==='fin'?`${euName(wb)}: Dein Verein steht im Finale gegen ${tn(o)}, am ${datumKurz(P.fin)} auf neutralem Platz.`:`Auslosung ${euName(wb)}, ${EU_RUNDE[r]}: gegen ${tn(o)}, Rückspiel ${k[0]===S.my?'zu Hause':'auswärts'}.`,'good');}

// ---------- Kalender ----------
// Termine eines Tages je Wettbewerb, Runde und Spiel (Hinspiel leg 0, Rückspiel leg 1). Index je Saison und Stand der Auslosungen.
let EUINDEX={eu:null,v:null,m:null};
function euTermineAm(d){if(!euAktiv()||S.phase!=='play')return[];
  if(EUINDEX.eu!==S.eu||EUINDEX.v!==S.eu.v){const m=new Map(),P=euPlan(),add=(tag,x)=>{if(!m.has(tag))m.set(tag,[]);const l=m.get(tag);if(!l.some(y=>y.wb===x.wb&&y.runde===x.runde&&y.leg===x.leg&&y.md===x.md))l.push(Object.assign({art:'eu',tag},x));};
    EU_WB.forEach(wb=>{const W=S.eu[wb],p=P[wb],min=p.min;if(W.q)[0,1].forEach(leg=>add(p.quali[leg][0],{wb,runde:'q',leg,min}));
      (W.lp||[]).forEach(x=>add(x[3],{wb,runde:'lp',md:x[2],leg:0,min}));
      EU_KO.forEach(r=>{const L=W.ko[r];if(!L)return;if(r==='fin'){add(p.fin,{wb,runde:r,leg:0,min});return;}L.forEach((x,i)=>[0,1].forEach(leg=>add(p[r][leg][i%2],{wb,runde:r,leg,min})));});});
    EUINDEX={eu:S.eu,v:S.eu.v,m};}
  return EUINDEX.m.get(d)||[];}
// Offene Spiele eines Termins mit den Optionen für die Engine
function euSpieleAm(e){const W=euAktiv()&&S.eu[e.wb];if(!W)return[];const P=euPlan()[e.wb],out=[];
  if(e.runde==='lp'){(W.lp||[]).forEach((m,i)=>{if(m[2]===e.md&&m[3]===e.tag&&m[4]==null)out.push({h:m[0],a:m[1],i,o:{wb:'eu'}});});return out;}
  if(e.runde==='fin'){(W.ko.fin||[]).forEach((k,i)=>{if(!k[2]&&P.fin===e.tag)out.push({h:k[0],a:k[1],i,o:{wb:'eu',ko:1,neutral:1,wichtig:1}});});return out;}
  const L=e.runde==='q'?(W.q?[W.q]:[]):(W.ko[e.runde]||[]),tage=e.runde==='q'?P.quali:P[e.runde];
  L.forEach((k,i)=>{if(tage[e.leg][i%2]!==e.tag)return;if(e.leg===0&&!k[2])out.push({h:k[1],a:k[0],i,o:{wb:'eu',wichtig:1}});
    else if(e.leg===1&&!k[3])out.push({h:k[0],a:k[1],i,o:{wb:'eu',ko:1,agg:k[2]?[k[2][1],k[2][0]]:[0,0],wichtig:1}});}); // Rückspiel schon vor dem Hinspiel sichtbar (Planung), gespielt wird es erst danach
  return out;}
const euMeinSpiel=e=>euSpieleAm(e).find(m=>m.h===S.my||m.a===S.my)||null;
const euSpielName=e=>`${euName(e.wb)}, ${e.runde==='lp'?`${e.md+1}. Spieltag`:EU_RUNDE[e.runde]+(e.runde==='fin'?'':e.leg?', Rückspiel':', Hinspiel')}`;
// Alle Spiele deines Vereins in dieser Saison (gespielt und offen), für Kalender und Ansicht
function euMeineSpiele(){const out=[];if(!euAktiv())return out;const P=euPlan(),me=S.my;
  EU_WB.forEach(wb=>{const W=S.eu[wb],p=P[wb],min=p.min;
    const duell=(runde,k,i)=>{if(k[0]!==me&&k[1]!==me)return;if(runde==='fin'){const e=k[2];out.push({wb,runde,leg:0,tag:p.fin,min,h:k[0],a:k[1],hg:e?e[0]:null,ag:e?e[1]:null,pen:e?e[2]:null});return;}
      const tage=runde==='q'?p.quali:p[runde];out.push({wb,runde,leg:0,tag:tage[0][i%2],min,h:k[1],a:k[0],hg:k[2]?k[2][0]:null,ag:k[2]?k[2][1]:null,pen:null});
      out.push({wb,runde,leg:1,tag:tage[1][i%2],min,h:k[0],a:k[1],hg:k[3]?k[3][0]:null,ag:k[3]?k[3][1]:null,pen:k[3]?k[3][2]:null});};
    if(W.q)duell('q',W.q,0);(W.lp||[]).forEach(x=>{if(x[0]===me||x[1]===me)out.push({wb,runde:'lp',md:x[2],leg:0,tag:x[3],min,h:x[0],a:x[1],hg:x[4],ag:x[5],pen:null});});
    EU_KO.forEach(r=>(W.ko[r]||[]).forEach((k,i)=>duell(r,k,i)));});
  return out.sort((a,b)=>a.tag-b.tag);}
// Auslosung mit deinem Verein heute: Halt wie beim Pokal (K13)
function euLosHeute(d){if(!euAktiv()||S.phase!=='play')return false;const P=euPlan();
  return EU_WB.some(wb=>{const W=S.eu[wb],p=P[wb];if(d===p.los)return W.t.includes(S.my)||(!!W.q&&W.q[0]===S.my&&euSieger(W.q)===S.my);
    if(d!==p.losPo&&d!==p.losAf)return false;const rang=W.lp?euTabelle(wb).findIndex(r=>r.id===S.my):-1;if(d===p.losPo)return rang>=8&&rang<24;if(d===p.losAf)return(rang>=0&&rang<8)||(W.ko.po||[]).some(k=>euSieger(k)===S.my);return false;});}
// Alle Europapokal-Tage eines Vereins in dieser Saison (wettbewerbe.js spieltageVon, damit eine Verlegung nicht neben einem anderen Spiel landet, T5.2)
function euTageVon(tid){const out=[];if(!euAktiv())return out;const P=euPlan();
  EU_WB.forEach(wb=>{const W=S.eu[wb],p=P[wb],duell=(k,i,tage)=>{if(k[0]===tid||k[1]===tid)out.push(tage[0][i%2],tage[1][i%2]);};
    if(W.q)duell(W.q,0,p.quali);(W.lp||[]).forEach(m=>{if(m[0]===tid||m[1]===tid)out.push(m[3]);});
    ['po','af','vf','hf'].forEach(r=>(W.ko[r]||[]).forEach((k,i)=>duell(k,i,p[r])));(W.ko.fin||[]).forEach(k=>{if(k[0]===tid||k[1]===tid)out.push(p.fin);});});
  return out;}
// Sicherheitsnetz für die 72 Stunden (Lauf 12): Jeden Tag die Europapokal-Termine der deutschen Vereine in 5 bis 12 Tagen prüfen und ein zu nahes Ligaspiel noch
// rechtzeitig verlegen (ligaVerlegen ist idempotent). Nötig, weil Pokal, Nachziehen und Auslosungen in wechselnder Reihenfolge verlegen: Lauf 12 fand Liga am Sonntag
// vor Europapokal am Dienstag. Ohne Zufall. Nur auf einen freien Tag, frühestens übermorgen, ohne Notregel (Prüfung GI1, GI2): Spielt ein Verein dienstags Champions League
// und sein Ligagegner donnerstags davor und danach Europapokal, gibt es keinen Tag mit 72 Stunden für beide. Dann bleibt der Termin, wie ihn die erste Verlegung gesetzt hat.
function euPlanPruefen(d){if(!euAktiv()||!S.teams)return;const M=RWB.spielplan.mindestTage,von=d+M+2,bis=d+12;
  S.teams.forEach(t=>{if(!t||t.lg>3||!aktiv(t))return;euTageVon(t.id).filter(x=>x>=von&&x<=bis).forEach(x=>ligaVerlegen(x,new Set([t.id]),'des Europapokals',{nurFrei:true,ab:d+2}));});}
// 72 Stunden (K13 §3.5): Ligaspiele deutscher Teilnehmer neben einem Europapokalspiel verlegen
function euVerlegen(wb,runde){const W=S.eu[wb],P=euPlan()[wb],plan=[];
  if(runde==='lp')(W.lp||[]).forEach(m=>plan.push([m[3],[m[0],m[1]]]));
  else if(runde==='fin')(W.ko.fin||[]).forEach(k=>plan.push([P.fin,[k[0],k[1]]]));
  else(runde==='q'?(W.q?[W.q]:[]):(W.ko[runde]||[])).forEach((k,i)=>{const t=runde==='q'?P.quali:P[runde];[0,1].forEach(leg=>plan.push([t[leg][i%2],[k[0],k[1]]]));});
  plan.forEach(([d,ids])=>{const dt=ids.filter(euDe);if(dt.length)ligaVerlegen(d,new Set(dt),'des Europapokals');});}

// ---------- Ablauf ----------
// Täglich (ablauf.js taeglichLauf): Auslosungen, je mit eigenem Strom
function euTag(d){if(!euAktiv()||S.phase!=='play')return;const P=euPlan();
  EU_WB.forEach(wb=>{const W=S.eu[wb],p=P[wb];
    mitStrom(strom('eunach',S.season,d,wb),()=>euNachholen(wb,d)); // Sicherheitsnetz: nichts bleibt ungespielt liegen
    if(wb==='cl')euListeTag(d); // Kaderliste der UEFA (U19d1), einmal für alle drei Wettbewerbe
    if(d>=p.los&&!W.lp)mitStrom(strom('eulos',S.season,wb,'lp'),()=>{if(W.q){euDuellErgaenzen(W.q);const s=euSieger(W.q);if(s!=null&&!W.t.includes(s))W.t.push(s);}euLigaphaseLosen(wb);});
    if(d>=p.losPo&&W.lp&&W.lp.length&&!W.ko.po&&euLigaFertig(wb))mitStrom(strom('eulos',S.season,wb,'po'),()=>euPlayoffsLosen(wb));
    if(d>=p.losAf&&W.ko.po&&!W.ko.af&&W.ko.po.every(k=>euSieger(k)!=null))mitStrom(strom('eulos',S.season,wb,'af'),()=>euAchtelfinaleLosen(wb));});}
// Fehlende Spiele eines Duells nachrechnen (alte Spielstände, übersprungene Tage): Kurzrechnung mit der Kaderstärke deutscher Vereine
function euDuellErgaenzen(k){if(!k[2]){const r=euKurz(k[1],k[0],{});k[2]=[r.hg,r.ag];}if(!k[3]){const r=euKurz(k[0],k[1],{ko:1,agg:[k[2][1],k[2][0]]});k[3]=[r.hg,r.ag,r.pen];}}
// Sicherheitsnetz (euTag, eigener Strom): Spiele vor Tag d, die nicht eingetragen sind, per Kurzrechnung nachholen und die Runde abschließen.
// Im normalen Ablauf ist nichts offen, weil jeder Tag seine Spiele am Tagesende einträgt (auch reine Auslandstage, ablauf.js).
function euNachholen(wb,d){const W=S.eu[wb],P=euPlan()[wb],runden=new Set();
  (W.lp||[]).forEach((m,i)=>{if(m[3]<d&&m[4]==null){const r=euKurz(m[0],m[1],{});euLpEintragen(wb,i,r.hg,r.ag);}});
  const duelle=(r,L,tage)=>L.forEach((k,i)=>{if(tage[1][i%2]<d&&(!k[2]||!k[3])){euDuellErgaenzen(k);runden.add(r);}else if(tage[0][i%2]<d&&!k[2]){const x=euKurz(k[1],k[0],{});k[2]=[x.hg,x.ag];}});
  if(W.q)duelle('q',[W.q],P.quali);['po','af','vf','hf'].forEach(r=>{if(W.ko[r])duelle(r,W.ko[r],P[r]);});
  (W.ko.fin||[]).forEach(k=>{if(P.fin<d&&!k[2]){const x=euKurz(k[0],k[1],{ko:1,neutral:1});k[2]=[x.hg,x.ag,x.pen];runden.add('fin');}});
  runden.forEach(r=>euRundeFertig({wb,runde:r,leg:1}));}
// Ergebnis der Ligaphase eintragen, mit Sieg- und Remisprämie für deutsche Vereine (U19b)
function euLpEintragen(wb,i,hg,ag){const m=S.eu[wb].lp[i];m[4]=hg;m[5]=ag;[[m[0],hg-ag],[m[1],ag-hg]].forEach(([id,dd])=>euZahlen(id,euGeldWert(wb,dd>0?'sieg':dd===0?'remis':'-')));}
// Nach den Spielen eines Termins (ablauf.js tagesSpieleAbschliessenLauf): Ergebnisse eintragen, Runde abschließen, Meldungen
function euNachSpielen(g,mg){const e=g.e,W=S.eu[e.wb];
  [...g.list.map(r=>({i:r.euI,hg:r.hg,ag:r.ag,pen:r.pen||null})),...g.kurz].forEach(x=>{
    if(e.runde==='lp'){euLpEintragen(e.wb,x.i,x.hg,x.ag);return;}
    const k=e.runde==='q'?W.q:W.ko[e.runde][x.i];if(e.runde==='fin')k[2]=[x.hg,x.ag,x.pen];else if(e.leg===0)k[2]=[x.hg,x.ag];else k[3]=[x.hg,x.ag,x.pen];});
  if(mg){const mein=mg.h===S.my,gf=mein?mg.hg:mg.ag,ga=mein?mg.ag:mg.hg,k=e.runde==='lp'?null:e.runde==='q'?W.q:W.ko[e.runde].find(x=>x[0]===S.my||x[1]===S.my),s=k?euSieger(k):null;
    const zusatz=e.runde==='lp'||(e.runde!=='fin'&&e.leg===0)?'':s===S.my?(e.runde==='fin'?` – ${euName(e.wb).toUpperCase()}-SIEGER!`:' – weiter!'):' – ausgeschieden.';
    news(`${euSpielName(e)}: ${tn(mg.h)} – ${tn(mg.a)} ${mg.hg}:${mg.ag}${elfText(mg.pen)}${zusatz}`,s!=null&&e.runde!=='lp'?(s===S.my?'good':'bad'):gf>ga?'good':gf<ga?'bad':'');
    if(mein&&e.runde!=='fin')heimspielEinnahmen(mg,true);if(s===S.my&&e.runde!=='lp')S.trust+=REU.vertrauen.weiter;} // Vorstand: jedes gewonnene Duell (U19b)
  euRundeFertig(e);}
// Runde abgeschlossen: Qualifikation, nächste Runde aus dem Baum, Sieger
function euRundeFertig(e){const W=S.eu[e.wb];
  if(e.runde==='q'&&e.leg===1&&W.q){const s=euSieger(W.q);if(s!=null&&!W.t.includes(s))W.t.push(s);return;}
  if(e.runde==='lp'||e.runde==='po'||e.runde==='q')return;
  const L=W.ko[e.runde];if(!L||!L.every(k=>euSieger(k)!=null))return;
  if(e.runde==='fin'){const s=euSieger(L[0]);S.eu.titel[e.wb]=s;news(`${tn(s)} gewinnt die ${euName(e.wb)}!`,s===S.my||euDe(s)?'good':'');euZahlen(s,euGeldWert(e.wb,'titel'),`Siegprämie der ${euName(e.wb)}`);if(s===S.my)S.trust+=REU.vertrauen.titel;return;}
  const n=EU_KO[EU_KO.indexOf(e.runde)+1];if(!W.ko[n])euNaechsteRunde(e.wb,n);}

// ---------- Kaderliste der UEFA (K37 §5.6, U19d1) ----------
// S.eu.liste[Verein] = Spieler-Nummern auf Liste A, S.eu.listeLp[Verein] = Stand zur Frist der Ligaphase (Grundlage der Nachmeldung).
// Lokal ausgebildet als Näherung: vereinsausgebildet = aus der eigenen Jugend (p.ej), verbandsausgebildet = übrige Spieler mit deutscher Nationalität.
// Spieler der Startkader ohne Wechsel (kein p.seit), mit deutscher Nationalität und zum Spielstart höchstens 21 Jahre alt, gelten als vereinsausgebildet (Näherung, sonst hätte
// kein Verein in den ersten Jahren mehr als 21 Spieler auf Liste A, Konsistenzprüfung CM6)
const euVereinsAus=(p,tid)=>p.ej===tid||(p.team===tid&&p.seit==null&&p.nat===RW.nation.heimat&&p.age-(S.season-RW.startSaison)<=21);
const euVerbandsAus=(p,tid)=>!euVereinsAus(p,tid)&&p.nat===RW.nation.heimat;
const euListeB=p=>p.age<=REU.liste.bBis&&(p.ej===p.team||(p.seit!=null&&absTag(S.tag)-p.seit>=REU.liste.bTage));
function euListeStand(ids,tid){const L=REU.liste,ps=ids.map(id=>PIX.get(id)).filter(p=>p&&p.team===tid),c=ps.filter(p=>euVereinsAus(p,tid)).length,a=ps.filter(p=>euVerbandsAus(p,tid)).length,
    lokal=Math.min(L.lokal,c+Math.min(a,L.verband)),tw=ps.filter(p=>p.pos==='TW').length,twMoeglich=Math.min(L.tw,squad(tid).filter(p=>p.pos==='TW').length);
  return{n:ps.length,lokal,tw,c,a,max:L.max-L.lokal+lokal,ok:ps.length<=L.max&&ps.length-lokal<=L.max-L.lokal&&tw>=twMoeglich};}
// Automatische Meldung: zuerst zwei Torhüter, dann die Stärksten, solange die Regeln halten (Liste B zählt nicht mit)
function euListeAuto(tid){const L=REU.liste,sq=squad(tid).filter(p=>!euListeB(p)).sort((x,y)=>y.str-x.str),A=[];
  const passt=id=>{const r=euListeStand([...A,id],tid);return r.n<=L.max&&r.n-r.lokal<=L.max-L.lokal;};
  sq.filter(p=>p.pos==='TW').slice(0,L.tw).forEach(p=>A.push(p.id));
  if(A.length<L.tw)squad(tid).filter(p=>p.pos==='TW'&&euListeB(p)).sort((x,y)=>y.str-x.str).slice(0,L.tw-A.length).forEach(p=>A.push(p.id)); // Torhüter von Liste B, wenn sonst keine zwei da sind
  sq.forEach(p=>{if(!A.includes(p.id)&&passt(p.id))A.push(p.id);});return A;}
// Fristen: Meldung bis zum Tag vor dem 1. Spieltag, Nachmeldung nach dem letzten Spieltag der Ligaphase bis zum Tag vor den K.-o.-Play-offs
const euFristen=wb=>{const p=euPlan()[wb];return{lp:p.liga[0][0]-1,ab:p.liga[p.liga.length-1][1]+1,ko:p.po[0][0]-1};};
function euListePhase(wb){const F=euFristen(wb),d=S.tag;return d<=F.lp?'frei':d>=F.ab&&d<=F.ko?'nach':d>F.ko?'ko':'zu';} // zu: Ligaphase, ko: nach der Nachmeldung
// Spielberechtigt im Europapokal (disziplin.js gesperrt): ohne Liste alle (Qualifikation, vor der Frist), sonst Liste A oder Liste B
function euSpielberechtigt(p){if(!euAktiv()||!S.eu.liste)return true;const l=S.eu.liste[p.team];return!l||l.includes(p.id)||euListeB(p);}
// Täglich (euTag): Zur Frist melden alle deutschen Teilnehmer ohne gültige Liste automatisch, dein Verein mit Automatik immer (gleicher Tag, Gleichschritt).
// Zur Nachmeldung behalten Computer-Vereine ihre Liste und nehmen bis zu drei neue Spieler aus der automatischen Meldung dazu.
function euListeTag(d){EU_WB.forEach(wb=>{const W=S.eu[wb],F=euFristen(wb),de=W.t.filter(euDe);if(!de.length||(d!==F.lp&&d!==F.ko))return;const Li=S.eu.liste||(S.eu.liste={});
  if(d===F.lp)de.forEach(id=>{const mein=id===S.my,auto=mein&&autoB('aufstellung');if(!Li[id]||auto||!euListeStand(Li[id],id).ok){Li[id]=euListeAuto(id);
      if(mein)news(`Kaderliste ${euName(wb)}: ${auto?'Der Co-Trainer':'Der Verein'} meldet ${Li[id].length} Spieler für Liste A.`,'');}
    (S.eu.listeLp||(S.eu.listeLp={}))[id]=Li[id].slice();});
  if(d===F.ko)de.forEach(id=>{if(id===S.my&&!autoB('aufstellung'))return;if(!Li[id]){Li[id]=euListeAuto(id);return;}const alt=Li[id];let neu=0;Li[id]=euListeAuto(id).filter(x=>alt.includes(x)||(neu<REU.liste.nach&&++neu));});});}
// Melden und Streichen (Karte im Kader). Beim ersten Mal beginnt die Liste mit dem Vorschlag der automatischen Meldung.
function euListeUmschalten(id){if(!darf('aufstellung'))return;const wb=euMeinWb();if(!wb||!S.eu[wb].t.includes(S.my))return;const ph=euListePhase(wb),L=REU.liste;
  if(ph==='zu'||ph==='ko'){toast(ph==='zu'?'Die Kaderliste ist fest, bis zur Nachmeldung vor den K.-o.-Play-offs.':'Die Kaderliste ist fest bis zum Ende des Wettbewerbs.');return;}
  const Li=S.eu.liste||(S.eu.liste={}),l=Li[S.my]||(Li[S.my]=euListeAuto(S.my)),i=l.indexOf(id);
  if(i>=0)l.splice(i,1);else{const p=PIX.get(id);if(!p||p.team!==S.my)return;if(euListeB(p)){toast(`${p.n} steht auf Liste B und braucht keine Meldung.`);return;}
    if(ph==='nach'){const lp=(S.eu.listeLp||{})[S.my]||[];if(l.filter(x=>!lp.includes(x)).length>=L.nach){toast(`Zur K.-o.-Phase gehen höchstens ${L.nach} neue Spieler.`);return;}}
    const r=euListeStand([...l,id],S.my);if(r.n>L.max||r.n-r.lokal>L.max-L.lokal){toast(`Kein Platz: höchstens ${L.max} Spieler, davon ${L.lokal} Plätze für lokal Ausgebildete.`);return;}l.push(id);}
  save();render();}
// Karte im Kader
function euListeKarte(){const wb=euMeinWb();if(!wb||!S.eu[wb].t.includes(S.my)||euMeinAus(wb))return''; /* nach dem Aus keine Meldeliste mehr (9.12.2026) */ const ph=euListePhase(wb),F=euFristen(wb),l=S.eu.liste&&S.eu.liste[S.my],ids=l||euListeAuto(S.my),r=euListeStand(ids,S.my),sq=squad(S.my).sort((a,b)=>b.str-a.str);
  const knopf=p=>euListeB(p)?'<span class="tag">Liste B</span>':`<button onclick="euListeUmschalten(${p.id})"${lzAus('aufstellung')}${ph==='zu'||ph==='ko'?' disabled':''}>${ids.includes(p.id)?'gemeldet, streichen':'melden'}</button>`;
  const frist=ph==='frei'?`Meldung bis ${datumKurz(F.lp)}`:ph==='nach'?`Nachmeldung bis ${datumKurz(F.ko)}, höchstens ${REU.liste.nach} neue Spieler.`:ph==='ko'?'Fest bis zum Ende des Wettbewerbs.':`Fest, Nachmeldung ab ${datumKurz(F.ab)}`;
  return`<div class="card"><h3>Kaderliste ${esc(euName(wb))}</h3>${lzHinweis('aufstellung')}<p>${l?'Gemeldet':'Vorschlag'}: <b>${r.n}</b> von höchstens ${r.max} auf Liste A, davon ${r.tw} ${r.tw===1?'Torwart':'Torwarte'}, ${r.lokal} ${r.lokal===1?'lokal Ausgebildeter':'lokal Ausgebildete'} angerechnet (${r.c} aus der eigenen Jugend, ${r.a} aus Deutschland, davon höchstens ${REU.liste.verband}). ${frist}</p>
    <div class="tw"><table><tbody>${sq.map(p=>`<tr><td><span class="pos ${p.pos}">${p.pos}</span></td><td>${esc(p.n)}${euVereinsAus(p,S.my)?' <span class="dim">(eigene Jugend)</span>':euVerbandsAus(p,S.my)?' <span class="dim">(Deutschland)</span>':''}</td><td class="num">${Math.round(p.str)}</td><td>${knopf(p)}</td></tr>`).join('')}</tbody></table></div>
    <p class="dim">Wer nicht gemeldet ist, darf im Europapokal nicht spielen. Liste B (bis ${REU.liste.bBis} Jahre, aus der eigenen Jugend oder seit zwei Jahren im Verein) braucht keine Meldung. Ohne deine Meldung meldet der Verein zur Frist.</p></div>`;}

// ---------- Ansicht ----------
// Karte für dein nächstes Europapokalspiel (ansichten.js spielKarte)
function euSpielKarte(e,f,wann){const home=f[0]===S.my,oid=home?f[1]:f[0],v=avVon(oid),land=v?(nation(v.land)||{name:v.land}).name:null;
  return`<div class="vs"><span>${wann} · ${esc(euSpielName(e))} · ${e.runde==='fin'?'Finale auf neutralem Platz':home?'Heimspiel':'Auswärtsspiel'}</span><b>${esc(tn(oid))}</b><span>${v?`${esc(land)} · Kaderstärke ${Math.round(euStaerke(oid)/REU.staerke.faktor)}`:`${S.teams[oid].lg}. Liga · Kaderstärke ${Math.round(teamLevel(oid))}`} (deine: ${Math.round(teamLevel(S.my))})${e.runde!=='lp'&&(e.leg===1||e.runde==='fin')?' · mit Verlängerung und Elfmeterschießen':''}</span></div>`;}
// Kalendertag (ansichten.js kalTermin)
function euKalTermin(d){const x=euMeineSpiele().find(y=>y.tag===d);if(!x)return null;const home=x.h===S.my,o=home?x.a:x.h,r={kurz:`${REU.wb[x.wb].kurz} ${o>=AV0?(avVon(o).name.split(' ').pop()).slice(0,6):S.teams[o].sh}`,cls:'sp pk',titel:euSpielName(x)+`: ${home?'gegen '+tn(o):mitVerein('bei',tn(o))}`};
  if(x.hg!=null){const gf=home?x.hg:x.ag,ga=home?x.ag:x.hg;r.erg=`${x.hg}:${x.ag}${x.pen?' i.E.':''}`;const a=x.pen?((x.pen[0]>x.pen[1])===home?'win':'loss'):gf>ga?'win':gf<ga?'loss':'draw';r.cls+=' '+a;if(typeof RES_WORT!=='undefined')r.wort=RES_WORT[a];} /* Ergebnis nie nur als Farbe (Prüfung KU4); Elfmeterschießen entscheidet wie im DFB-Pokal (Prüfung KV1) */return r;}
// Länderwertung dieser Saison (die ersten fünf und Deutschland) und wer diese Saison einen Platz mehr hat
function euWertungText(){const l=euLaenderwertung(S.eu),i=l.findIndex(x=>x.land==='GER'),zeig=l.slice(0,5).concat(i>=5?[l[i]]:[]);if(!l.length)return'';
  return`<p class="dim">Länderwertung dieser Saison: ${zeig.map(x=>`${l.indexOf(x)+1}. ${esc(euLandName(x.land))} ${de(x.w,2)}`).join(' · ')}. Die besten ${REU.wertung.plaetze} bekommen nächste Saison einen Platz mehr in der Champions League.${S.eu.plus&&S.eu.plus.length?` Diese Saison: ${S.eu.plus.map(x=>esc(euLandName(x))).join(' und ')}.`:''}</p>`;}
// Karte im Reiter Pokal: deutsche Starter, dein Wettbewerb mit Tabelle der Ligaphase, K.-o.-Runden und deinen Spielen
// K.-o.-Paarung wie im Pokal (6.12.2026): Heim, Ergebnis (zwei Spiele: Hinspiel · Rückspiel, beide aus Sicht des ersten Vereins), Gast; wer weiterkommt, steht fett
function europaKarte(){if(!euAktiv())return'';const mein=euMeinWb(),qw=mein?null:EU_WB.find(w=>S.eu[w].q&&S.eu[w].q.includes(S.my))||null,dabei=mein||qw,wb=dabei||'cl',W=S.eu[wb] /* qw: in der Qualifikation ausgeschieden, die Karte bleibt bei diesem Wettbewerb (Prüfung IN1) */,tb=euTabelle(wb),zeile=k=>{const s=euSieger(k),f=(a,b)=>`${a}:${b}`,ie=x=>elfText(x,1);
    const erg=k.length===3?(k[2]?`<b>${f(k[2][0],k[2][1])}</b>${ie(k[2][2])}`:'–:–'):`${k[2]?f(k[2][1],k[2][0]):'–:–'} · ${k[3]?`<b>${f(k[3][0],k[3][1])}</b>${ie(k[3][2])}`:'–:–'}`,n=i=>s===k[i]?`<b>${esc(tn(k[i]))}</b><span class="sr"> (weiter)</span>`:esc(tn(k[i])); /* fett allein liest kein Screenreader vor (Prüfung IM2) */
    return`<div class="rd-sp${k[0]===S.my||k[1]===S.my?' me':''}"><span class="rd-h" title="${esc(tn(k[0]))}">${n(0)}</span><span class="rd-e">${erg}</span><span class="rd-a" title="${esc(tn(k[1]))}">${n(1)}</span></div>`;};
  const starter=EU_WB.map(w=>`${euName(w)}: ${S.eu[w].t.filter(euDe).concat(S.eu[w].q&&!S.eu[w].t.includes(S.eu[w].q[0])?[S.eu[w].q[0]]:[]).map(id=>esc(tn(id))).join(', ')||'–'}`).join(' · ');
  const koR=EU_KO.filter(r=>W.ko[r]),ko=koR.slice().reverse().map((r,j)=>rundeKlappe(`eu${wb}${r}`,!!mein&&j===0,`<b>${EU_RUNDE[r]}</b>`,`<div class="rd-spiele">${W.ko[r].map(zeile).join('')}</div>`)).join(''); /* Runden zum Aufklappen, die jüngste offen (6.12.2026) */
  const lp=tb.length?rundeKlappe(`eu${wb}lp`,!!mein&&!koR.length,`<b>Ligaphase</b>${tb.findIndex(r=>r.id===S.my)>=0?`<span class="dim"> · Platz ${tb.findIndex(r=>r.id===S.my)+1}</span>`:''}`,`<div class="tw"><table><thead><tr><th>#</th><th>Verein</th><th class="num">Sp</th><th class="num">Tore</th><th class="num">Pkt</th></tr></thead><tbody>${tb.map((r,i)=>`<tr class="${r.id===S.my?'me':''}${i===7||i===23?' strich':''}"><td>${i+1}</td><td>${esc(tn(r.id))}</td><td class="num">${r.sp}</td><td class="num">${r.t}:${r.g}</td><td class="num"><b>${r.p}</b></td></tr>`).join('')}</tbody></table></div><p class="dim">Platz 1 bis 8 direkt im Achtelfinale, 9 bis 24 in den K.-o.-Play-offs, ab 25 ausgeschieden.</p>`):'';
  /* Deine Spiele in Zeilen wie die Runden, offen, solange noch eins aussteht (6.12.2026; vorher eine Aufzählung in ganzen Sätzen) */
  const rund=x=>euSpielName(x).slice(euName(x.wb).length+2); /* „3. Spieltag“, „Achtelfinale, Hinspiel“: sichtbar, nicht nur im Tooltip (Prüfung IM3) */
  const sl=euMeineSpiele().filter(x=>x.wb===wb),sp=sl.map(x=>`<div class="rd-sp mit-tag"><small class="rd-t" title="${esc(rund(x))}">${esc(datumKurz(x.tag))} · ${esc(rund(x))}</small><span class="rd-h" title="${esc(tn(x.h))}">${esc(tn(x.h))}</span><span class="rd-e">${x.hg!=null?`<b>${x.hg}:${x.ag}</b>${elfText(x.pen,1)}`:'–:–'}</span><span class="rd-a" title="${esc(tn(x.a))}">${esc(tn(x.a))}</span></div>`).join('');
  const aus=dabei&&euMeinAus(dabei);
  const q=W.q&&(W.q[0]===S.my||W.q[1]===S.my)?rundeKlappe(`eu${wb}q`,!koR.length&&!tb.length,`<b>${EU_RUNDE.q}</b>`,`<div class="rd-spiele">${zeile(W.q)}</div>`):'';
  return`<div class="card"><h2>Europapokal ${S.season}/${(S.season+1)%100}</h2><p>${!dabei?'Dein Verein ist diese Saison nicht im Europapokal.':aus==='sieger'?`Dein Verein hat die <b>${euName(dabei)}</b> gewonnen.`:aus?`Dein Verein ist in der <b>${euName(dabei)}</b> ausgeschieden (${aus}).`:`Dein Verein spielt in der <b>${euName(dabei)}</b>.`}</p><p class="dim">Deutsche Starter: ${starter}.</p>
    ${dabei&&sp?rundeKlappe(`eu${wb}mein`,sl.some(x=>x.hg==null),`<b>Deine Spiele</b><span class="dim"> · ${sl.length}</span>`,`<div class="rd-spiele">${sp}</div>`):''}${dabei?'':`<p class="dim">Hier: ${euName(wb)}.</p>`}${ko}${q}${lp}
    ${euWertungText()}
    ${dabei?`<p>Prämien dieser Saison: <b>${fmt((S.eu.geld&&S.eu.geld[S.my])||0)}</b> <span class="dim">(Startgeld, Wertsäule, Siege, Runden, gebucht als „Europapokal“)</span></p>`:''}
    <p class="dim">Modus seit 2024/25: 36 Vereine in einer Ligaphase (Conference League 6, sonst 8 Spiele), danach Hin- und Rückspiel bis zum Halbfinale und ein Finale. Prämien nach den echten Beträgen 2025/26${REU.geld.faktor!==1?`, im Spielgeld mal ${de(REU.geld.faktor,1)}`:''}.</p></div>`;}
