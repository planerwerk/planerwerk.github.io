// Welt: Spieler erzeugen, Welt bauen, Spielplan, Ziele, Sponsoren, Preise.
const rname=()=>pick(VORNAMEN)+' '+pick(NACHNAMEN);
const salaryFor=s=>{const g=RP.gehalt;return Math.round(g.basis*Math.exp(g.steigung*(s-g.mitte))/g.runden)*g.runden;};
// Echte Daten (K35c D1/D2, RW.echteDaten): Faktor echt/Modell für den Marktwert, in der Startsaison voll, danach je Saison schwächer
// Marktgehalt (Prüfung HM1): Bezug für Zufriedenheit, Forderungen und Verlängerungen. Bei echten Spielern mit dem Gehaltsfaktor vom Start (p.gf), der wie der Marktwert je Saison schwächer wird.
const echtGehaltFaktor=p=>{const E=RW.echteDaten,M=E&&E.marktwert;return p.gf&&M&&E.gehalt&&E.gehalt.an&&S?Math.pow(p.gf,Math.pow(M.halbwert,Math.max(0,S.season-(p.mwS!=null?p.mwS:S.season)))):1;};
const marktGehalt=p=>{const f=echtGehaltFaktor(p),g=salaryFor(p.str);return f===1?g:Math.round(g*f/RP.gehalt.runden)*RP.gehalt.runden;};
const echtFaktor=p=>{const M=RW.echteDaten&&RW.echteDaten.marktwert;return p.mwf&&M&&M.an&&S?Math.pow(p.mwf,Math.pow(M.halbwert,Math.max(0,S.season-(p.mwS!=null?p.mwS:S.season)))):1;};
function value(p){const m=RP.marktwert,s=p.age<m.jungUnter?p.str*m.staerkeAnteil+Math.max(p.str,p.pot)*m.talentAnteil:p.str;let v=m.basis*Math.exp(m.steigung*(s-m.mitte));const a=p.age,f=m.alter.find(x=>a<=x[0]);v*=f?f[1]:m.alterSonst;if(p.ww>=3)v*=RKA.wechsel.abloese;if(p.ehj!=null&&S.season-p.ehj<=1)v*=1+RSTAT.ehrung.marktwert;if(p.lspZ!=null&&lsAn()&&absTag(S.tag)-p.lspZ<=RWB.laenderspiele.marktwert.tage)v*=1+RWB.laenderspiele.marktwert.plus; /* Nationalspieler (K13h, nur mit Länderspielen) */v*=echtFaktor(p); /* echter Marktwert als Start (K35c D1) */return Math.max(m.minimum,Math.round(v/m.runden)*m.runden);} // offizieller Wechselwunsch: Ablöse −10 % (K14 §5.4)
function sternZahl(p){const d=p.pot-p.str,st=RP.sterne;return d>=st[0]?4:d>=st[1]?3:d>=st[2]?2:1;}
// Angezeigte Sterne mit Schätzfehler (K03): Das wahre Talent kennt niemand genau
function stars(p){const n=clamp(sternZahl(p)+sternFehler(p),1,4);return '★★★★'.slice(0,n)+'☆☆☆☆'.slice(n);}
// Sterne im HTML (Tabellen, Karte) mit Namen für Bildschirmleser: „Talent 3 von 4 Sternen“ statt „schwarzer Stern, schwarzer Stern …“ (10.12.2026). In Meldungstexten bleibt stars().
function sterneHtml(p,titel){const s=stars(p),n=(s.match(/★/g)||[]).length;return`<span class="sterne" role="img" aria-label="Talent ${n} von 4 Sternen"${titel?` title="${titel}"`:''}>${s}</span>`;}
const teamLevel=tid=>{const s=squad(tid).map(p=>p.str).sort((a,b)=>b-a).slice(0,RP.niveauSpieler);return s.length?s.reduce((a,b)=>a+b,0)/s.length:RP.niveauLeer;};
function askPrice(p){return forderung(p);} // Forderung des Vereins nach dem Vereinswert (K19 §5.1, U10a), mit dem Stand der Verhandlung
const extDemand=p=>{const g=RM.gehalt;return Math.round(marktGehalt(p)*(g.basis+p.seed*g.zufall)*(p.age>=g.altAb?g.altFaktor:1)/1000)*1000;};
// Kreditrahmen, Startkonto und Werbung wachsen seit K23c mit e^(steigung × (Ansehen − mitte)), wie die Einnahmen der echten Vereine
const kreditRahmen=t=>{const K=RF.kreditRahmen;return Math.round(K.basis*Math.exp(K.steigung*(t.rep-K.mitte))/K.runden)*K.runden*(t.id===S.my?stufe().kredit:1);};
const startKonto=rep=>{const K=RW.konto;return Math.round(K.basis*Math.exp(K.steigung*(rep-K.mitte))/K.runden)*K.runden;};
// Grundbetrag der Werbung je Ligaspiel (K23c): Grundlage der Angebote für Brust, Ausrüster und Ärmel, der weiteren Partner und der Werbung der Computer-Vereine
const sponsorBasis=t=>{const P=RF.sponsor;return Math.round(P.basis*Math.exp(P.steigung*(t.rep-P.mitte))*(P.liga[t.lg]||P.liga[3]));}; // gerundet, damit Kontostände ganze Euro bleiben
// Schwierigkeit (K02 §5.4): Spielstände ohne Angabe gelten als „Normal“
const STUFE_MITW={};
const stufe=()=>{const St=REGELN.schwierigkeit.stufen,s=St[S.stufe]||St[REGELN.schwierigkeit.standard];return S.mitw&&s.ohneCL?(STUFE_MITW[S.stufe]||(STUFE_MITW[S.stufe]=Object.assign({},s,{ohneCL:false}))):s;}; // Mitwachsend auf „leicht“: mit Champions League (W5j11)
function stufeAnwenden(k,lizenzAn){const M=REGELN.schwierigkeit.mitwachsend;if(k==='mitwachsend'&&M){S.mitw={e:0,s:0,verlauf:[]};k=lizenzAn&&M.lizenz?M.lizenz[0]:M.basis;}else delete S.mitw; // K43 §5, mit Lernstufen beginnt es leicht (W5j11)
  S.stufe=REGELN.schwierigkeit.stufen[k]?k:REGELN.schwierigkeit.standard;const St=stufe(),t=myT();t.cash=Math.round(t.cash*St.konto);
  if(!St.erinnerungen){S.einst=S.einst||{aus:{}};S.einst.aus=S.einst.aus||{};Object.keys(RK.erinnerungen).forEach(e=>S.einst.aus[e]=1);S.einst.bekannt=Object.keys(RK.erinnerungen);} /* Prüfung JS7 */
  if(typeof euOhneClStart==='function')euOhneClStart(); // Leicht: keine Champions League, auch nicht in der ersten Saison (K43); vor setTarget, sonst Nebenziel „Champions League“ (Prüfung GD1)
  setTarget();}
// Mitwachsend (K43 §5, Fassung vom 26.11. abends, vorläufig): Ausschlag s von −1 (Durststrecke, etwas leichter) bis +1 (Erfolg, etwas anspruchsvoller), sonst 0.
// Wirkt nur über kleine Hebel (Gehaltsforderungen, Vorstand, Saisonziel, Glück bei Karten, Abwerbeversuche, Zuschuss eines Partners), nie über Spielstärke, Würfel oder Spielerwerte.
// Mitwachsend mit Lernstufen: jede neue Lizenz setzt die Stufe nach REGELN.schwierigkeit.mitwachsend.lizenz (W5j11). Ohne Meldung: Was schwer ist, muss der Spieler nicht wissen.
function stufeNachLizenz(){const M=REGELN.schwierigkeit.mitwachsend,k=S.mitw&&S.lizenz&&M&&M.lizenz&&M.lizenz[Math.min(M.lizenz.length,S.lizenz.stufe)-1];if(k&&REGELN.schwierigkeit.stufen[k])S.stufe=k;}
const mitwachsWert=()=>typeof S!=='undefined'&&S&&S.mitw?(S.mitw.s||0):0;
const entlassGrenze=()=>stufe().entlassenUnter+Math.round(((REGELN.schwierigkeit.mitwachsend||{}).wirkung||{vorstand:0}).vorstand*mitwachsWert()); // Vorstand (vorstand.js)
// Zonen der Vertrauensanzeige (RU.zonenVertrauen) mit der echten Grenze statt der von „Normal“: Leicht, Schwer und „Mitwachsend“ (Hinweis aus Prüfung GH)
const zonenVertrauen=()=>{const g=entlassGrenze(),n=REGELN.schwierigkeit.stufen.normal.entlassenUnter;return(RU.zonenVertrauen||[]).map(z=>({...z,von:z.von===n?g:z.von,bis:z.bis===n?g:z.bis}));};
// Bewertung der abgelaufenen Saison zu Beginn der neuen (newSeasonLauf, nach finanzenSaisonstart und vor setTarget), am eigenen Anspruch in der eigenen Liga gemessen. Ohne Zufall.
// Beispiele (Werte aus REGELN): fünfmal Vierter in der 3. Liga mit Ziel Platz 6 ergibt s ≈ 0,2 (kaum spürbar); Meister der 3. Liga mit 20 Punkten Vorsprung
// und Aufstieg ergibt s = 1; zwei Abstiege nacheinander ergeben s ≈ −0,8 und dann −1, beim ersten davon kommt ein Partner mit Geld.
// titelAlt: Europapokal-Sieger der abgelaufenen Saison (saison.js merkt sie vor europaAnlegen), ohne Angabe S.eu.titel.
function stufeMitwachsen(sm,titelAlt){const M=REGELN.schwierigkeit.mitwachsend;if(!S.mitw||!M||!sm)return;
  if(S.mitw.e==null){S.mitw={e:0,s:0,verlauf:[]};S.stufe=M.basis;} // Spielstand aus der ersten Fassung (Stufen nach Titeln): neu auf der Grundlage (Hinweis aus Prüfung GH)
  const E=M.erfolg,W=M.wirkung,m=sm.my!=null?sm.my:S.my,ti=titelAlt!==undefined?titelAlt:S.eu&&S.eu.titel,hat=l=>(l||[]).includes(m);
  let w=0;if(sm.target!=null&&sm.pos!=null)w+=clamp((sm.target-sm.pos)*E.zielJePlatz,-E.zielMax,E.zielMax);
  if([sm.champ,sm.champ2,sm.champ3][(sm.lg||1)-1]===m){w+=E.meister;if((sm.gap||0)>E.abstandAb)w+=Math.min(E.abstandMax,(sm.gap-E.abstandAb)*E.abstandJe);}
  if(hat(sm.up)||hat(sm.up3)||hat(sm.up4)||(sm.rel&&sm.rel[1]===m&&sm.rw===m)||(sm.rel2&&sm.rel2[1]===m&&sm.rw2===m))w+=E.aufstieg;
  if(sm.cup===m)w+=E.pokal;if(ti&&['cl','el','ecl'].some(x=>ti[x]===m))w+=E.europa;
  if(hat(sm.down)||hat(sm.down2)||hat(sm.down3)||(sm.rel&&sm.rel[0]===m&&sm.rw!==m)||(sm.rel2&&sm.rel2[0]===m&&sm.rw2!==m))w+=E.abstieg;
  const e=clamp(E.gedaechtnis*(S.mitw.e||0)+w,-E.grenze,E.grenze),b=Math.abs(e),s=Math.sign(e)*Math.min(1,Math.max(0,b-W.totzone)/(W.voll-W.totzone));
  S.mitw.e=Math.round(e*100)/100;S.mitw.s=Math.round(s*100)/100;S.mitw.verlauf=[...(S.mitw.verlauf||[]),{s:sm.season,w:Math.round(w*10)/10,e:S.mitw.e,a:S.mitw.s}].slice(-12);
  // Partner nur für den Verein, mit dem die Durststrecke war (nach einem Jobwechsel am Saisonende nicht für den neuen, Hinweis aus Prüfung GH)
  const P=W.partner;if(S.mitw.s<=P.ab&&m===S.my&&(S.mitw.partner==null||S.season-S.mitw.partner>=P.abstand)){const t=myT(),x=Math.round(sponsorBasis(t)*P.spiele/1000)*1000;S.mitw.partner=S.season;money('Ereignisse',x);
    news(`Ein Unternehmer aus der Region glaubt an ${t.name} und steigt als Partner ein: ${fmt(x)} für den Neuanfang.`,'good');}}
// TV-Gelder (K23 §5.1, K23c): Säulenmodell, Saisonbetrag je Verein einmal je Saison und Ligazusammensetzung berechnet (S.tvS), ohne Zufall, ausgezahlt je Ligaspiel.
// Fünfjahreswertung: t.tvw = Punkte der letzten Saisons (jüngste zuerst, saison.js), t.tv0 = Startpunkte nach Liga und Ansehen für fehlende Saisons.
function tvPunkteStart(){const off={};let n=0;LIGEN.forEach(lg=>{off[lg]=n;n+=lgIds(lg).length;});
  LIGEN.forEach(lg=>S.teams.filter(t=>t.lg===lg).sort((a,b)=>b.rep-a.rep||a.id-b.id).forEach((t,i)=>{if(t.tv0==null)t.tv0=n-off[lg]-i;}));
  S.teams.forEach(t=>{if(t.tv0==null)t.tv0=0;});}
const tvWertung=t=>RF.tv.gewichte.reduce((s,w,i)=>s+w*(t.tvw&&t.tvw[i]!=null?t.tvw[i]:t.tv0||0),0);
function tvSaison(){const T=RF.tv,c=S.tvS;if(c&&c.s===S.season&&S.teams.every(t=>!aktiv(t)||c.lg[t.id]===t.lg))return c.v;
  if(S.teams.some(t=>t.tv0==null))tvPunkteStart();
  const v={},lg={};LIGEN.forEach(l=>{const L=S.teams.filter(t=>t.lg===l),n=L.length,topf=T.topf[l]||0;if(!n)return;
    if(l>=3){L.forEach(t=>{v[t.id]=Math.round(topf/n);lg[t.id]=l;});return;}
    let sw=0;for(let i=1;i<=n;i++)sw+=n+T.versatz-i;const sr=L.reduce((s,t)=>s+t.rep*t.rep,0)||1;
    L.slice().sort((a,b)=>tvWertung(b)-tvWertung(a)||b.rep-a.rep||a.id-b.id).forEach((t,i)=>{v[t.id]=Math.round(topf*(T.gleich/n+T.leistung*(n+T.versatz-(i+1))/sw+T.interesse*t.rep*t.rep/sr));lg[t.id]=l;});});
  S.tvS={s:S.season,v,lg};return v;}
const tvSaisonBetrag=t=>tvSaison()[t.id]||0;
const tvRang=t=>S.teams.filter(x=>x.lg===t.lg).sort((a,b)=>tvWertung(b)-tvWertung(a)||b.rep-a.rep||a.id-b.id).findIndex(x=>x.id===t.id)+1; // Platz in der Leistungssäule (Anzeige)
const tvGeld=t=>Math.round(tvSaisonBetrag(t)/((S.fx&&S.fx[t.lg]||[]).length||(t.lg===3?38:34)));
// Auszahlung (K23 §4, K23h): je Ligaspiel tvGeld, mit RF.tv.raten.an stattdessen vier Raten (tvRatenTag). tvGeld bleibt der Maßstab für Verwaltung und Prognosen.
const tvRatenAn=()=>S&&S.tvModus&&S.tvModus.s===S.season?!!S.tvModus.raten:!!(RF.tv.raten&&RF.tv.raten.an); /* FN2: im Menü umgeschaltet gilt die neue Art erst ab der nächsten Saison */
const tvJeSpiel=t=>tvRatenAn()?0:tvGeld(t);
// Täglich (ablauf.js taeglichLauf, nach finanzenTag): an den Ratentagen ein Viertel des Saisonbetrags an jeden aktiven Verein, ohne Zufall.
// Seit Prüfung FK3 bucht dein Verein sie unter „TV-Raten“. Das steht nicht in RFP.laufend, der Saldo je Ligaspiel bleibt also ohne TV (sonst zählte die Rate vom 1. August,
// die vor dem ersten Spiel kommt, in jedem Spiel mit). Prognosen setzen stattdessen die noch offenen Raten der Saison an (tvOffen). S.tvRT: Tag der letzten Rate.
function tvRatenTag(d){const R0=RF.tv.raten;if(!tvRatenAn()||!R0.tage.includes(mmtt(d)))return;let mein=0;S.tvRT=absTag(d); /* FN2: absoluter Tag */
  S.teams.forEach(t=>{if(!aktiv(t))return;const b=Math.round(tvSaisonBetrag(t)/R0.tage.length);if(!b)return;if(t.id===S.my){money('TV-Raten',b);mein=b;}else t.cash+=b;});
  if(mein)news(`TV-Gelder: Die ${R0.tage.indexOf(mmtt(d))+1}. Rate ist da, ${fmt(mein)} für deinen Verein.`,'');}
// Zahl der Ratentage ab heute (die heutige nur, wenn sie noch nicht gezahlt ist) bis zum Saisonende oder bis zum Tag bis; mit Schalter aus 0
function tvRatenOffen(bis){const R0=RF.tv.raten;if(!tvRatenAn())return 0;const ende=Math.min(bis!=null?bis:Infinity,S.plan?S.plan.ende:S.tag);let n=0;
  for(let d=S.tvRT===absTag(S.tag)?S.tag+1:S.tag;d<=ende;d++)if(R0.tage.includes(mmtt(d)))n++;return n;}
const tvOffen=(t,bis)=>t?tvRatenOffen(bis)*Math.round(tvSaisonBetrag(t)/RF.tv.raten.tage.length):0;
// Die heute fällige, noch nicht gebuchte Rate (Prüfung FL2): Die Ratentage sind Monatserste, gebucht wird nach dem Monatsbericht; die Insolvenzprüfung davor zählt sie mit,
// sonst träfe sie jeden Verein am Tiefpunkt des Quartals. Mit Schalter aus 0.
const tvHeute=t=>tvRatenAn()&&!!t&&RF.tv.raten.tage.includes(mmtt(S.tag))&&S.tvRT!==absTag(S.tag)?Math.round(tvSaisonBetrag(t)/RF.tv.raten.tage.length):0;
// Spielstände von vor K23c (ohne S.k23c): Gehälter einmal auf die neue Kurve umrechnen (gleiches Verhältnis zum Gehalt nach Stärke wie vorher), damit sich niemand
// plötzlich unterbezahlt fühlt (kabine.js). Kontostände, Verträge mit Sponsoren und Kredite bleiben, sie gleichen sich über die Saisons an. Aufruf nach dem Laden.
// Dazu vorgemerkte Wechsel (p.wech.sal) und deine Werbeverträge (Brust, Ausrüster, Ärmel: Betrag mal neuer durch alten Grundbetrag der Fläche, Prüfung CS4).
function k23cUmstellen(){if(!S||S.k23c)return;const A=RP.gehaltAlt,alt=s=>A.basis*Math.exp(A.steigung*(s-A.mitte)),um=(v,s)=>Math.max(1000,Math.round(v*salaryFor(s)/alt(s)/1000)*1000);
  const neu=p=>{if(!p)return;if(p.sal>0)p.sal=um(p.sal,p.str);if(p.wech&&p.wech.sal>0)p.wech.sal=um(p.wech.sal,p.str);};
  S.pl.forEach(neu);if(S.ausland)S.ausland.pl.forEach(neu);if(S.jg)S.jg.forEach(neu);if(S.zw)S.zw.forEach(neu);
  const t=S.teams&&S.teams[S.my],SA=RF.sponsorAlt;
  if(t&&SA){const sk=(v,f)=>{const a=t.rep*t.rep*(SA.liga[t.lg]||SA.liga[3])*(SA.anteil[f]||0);if(!v||!a)return;const q=sponsorBasis(t)*(RF.werbung.anteil[f]||0)/a;
      v.base=Math.round(v.base*q/1000)*1000;if(v.win)v.win=Math.round(v.win*q/1000)*1000;};
    if(S.spons)sk(S.spons,'brust');Object.entries(S.werbung||{}).forEach(([f,w])=>sk(w,f));}
  S.k23c=1;}
// Am Saisonende (saison.js): Punkte der Saison in die Fünfjahreswertung, Gesamtplatz aus Liga und Tabellenplatz (t.lastPos)
function tvWertungEintragen(){if(S.teams.some(t=>t.tv0==null))tvPunkteStart();const off={};let n=0;LIGEN.forEach(lg=>{off[lg]=n;n+=lgIds(lg).length;});
  S.teams.forEach(t=>{if(!aktiv(t)){if(t.tvw)t.tvw=[0].concat(t.tvw).slice(0,RF.tv.gewichte.length);return;} // Regionalliga: Saison mit 0 Punkten, damit ältere Saisons nachrücken
    if(!t.lastPos)return;t.tvw=[Math.max(0,n+1-(off[t.lg]+t.lastPos))].concat(t.tvw||[]).slice(0,RF.tv.gewichte.length);});}
const richtPreis=t=>RF.zuschauer.refBasis+t.rep*RF.zuschauer.refJeAnsehen;
// Talent als Band aus der Sterne-Stufe: zeigt dieselbe Auskunft wie die Sterne, nur als Regler
function talentBand(p){const s=Math.round(p.str),st=RP.sterne,n=clamp(sternZahl(p)+sternFehler(p),1,4);const[a,b]=n===4?[st[0],99]:n===3?[st[1],st[0]]:n===2?[st[2],st[1]]:[0,st[2]];return[Math.min(99,s+a),Math.min(99,s+b)];}
// Vorhersage für den Ticketpreis-Regler: Zuschauer je Ligaheimspiel als Spanne (schwächster bis stärkster Gegner, mit Tageszufall). Würfelt nicht.
// Preiswirkung auf die Zuschauer: (Richtpreis / Preis)^Exponent, begrenzt (wie attendance in ablauf.js, seit Prüfung DI1 auch für das Dach)
const preisFaktor=(t,preis)=>{const Z=RF.zuschauer,ref=Z.refBasis+t.rep*Z.refJeAnsehen;return clamp(Math.pow(ref/preis,Z.preisExponent),Z.preisMin,Z.preisMax);};
function zuschauerSpanne(t,preis){const Z=RF.zuschauer,pf=preisFaktor(t,preis),ff=Z.formBasis+Z.formJePunkt*formPts(t.id),lf=t.lg===1?1:t.lg===2?Z.liga2:Z.liga3; // 3. Liga mit liga3 wie attendance (DI3)
  const reps=S.teams.filter(x=>x.lg===t.lg&&x.id!==t.id).map(x=>x.rep),f=rep=>t.fans*pf*ff*(Z.gegnerBasis+rep/100*Z.gegnerFaktor)*lf*fanFaktor(t); // Fanstimmung (K27, U16)
  return[Math.round(Math.min(t.cap,f(Math.min(...reps))*Z.zufallBasis)),Math.round(Math.min(t.cap,f(Math.max(...reps))*(Z.zufallBasis+Z.zufallSpanne)))];}

function mkPlayer(o){const age=o.age,str=o.str,T=RP.talent;const p={id:o.id!=null?o.id:S.pid++,n:o.n||rname(),pos:o.pos,age,str,pot:o.pot||Math.round(str+riA((T.find(x=>age<=x[0])||[0,RP.talentSonst])[1])),form:RP.startForm,fit:riA(RP.startFitness),ko:riA(RP.startKondition),sv:0,sp:RP.startSpielpraxis,ent:S.tag,sw:Math.round(str),team:o.team,inj:0,sperre:{liga:{rot:0,gelb:0},pokal:{rot:0,gelb:0}},kt:{liga:0,pokal:0},g:0,pg:0,apps:0,ct:o.ct||riA(RP.vertrag),list:0,ask:0,seed:R()};p.sal=salaryFor(p.str);if(o.fp)p.fp=o.fp;spielerStart(p);p.nat=o.nat||natAusName(p);return p;} // Nationalität (K03): echte Spieler aus den Daten, erfundene aus dem Nachnamen. o.fp: feine Position vorgegeben (Kaderplan, K31)
// Echte Daten der Spieler (K35c D1/D2, daten/spieler-tm.js): [Geburtsdatum, Größe, Fuß, im Verein seit, Vertrag bis, Marktwert, Aussehen, Position]. Schalter in RW.echteDaten.
const datumAusIso=g=>{const m=/^(\d{4})-(\d\d)-(\d\d)/.exec(g||'');return m?`${+m[3]}.${+m[2]}.${m[1]}`:'';}; // 2011-07-01 → 1.7.2011, ohne führende Nullen wie „Do 20.8.“ (K35g W5g7)
const alterAusGeburt=(g,jahr)=>{const[y,m,t]=String(g).split('-').map(Number);return jahr-y-(m>7||(m===7&&t>1)?1:0);}; // Alter am 1. Juli der Saison
function echteDatenSetzen(p,d,E){const[geb,cm,fuss,seit,bis,mw,aus,fp]=d;
  if(geb)p.geb=geb;if(cm)p.cm=cm;if(seit){p.imV=seit;p.imVT=p.team;} // nur Anzeige (Spielerkarte), „im Verein seit“ nur beim selben Verein. Nicht p.seit: das ist der Tag des Wechsels im Spiel (vertraege.js)
  const BF=RP.merkmale.beidfuessig; /* beidfüßig nur, wo es das Merkmal gibt (nicht Torwart) und ein Platz frei ist (Prüfung HM2) */
  if(E.fuss&&(fuss==='R'||fuss==='L'))p.fuss=fuss;else if(E.fuss&&fuss==='B'&&RP.merkmaleWirksam.includes('beidfuessig')&&BF&&BF.g.includes(p.pos)&&Object.keys(p.mk||{}).length<platzStaerken(p)){p.mk=p.mk||{};p.mk.beidfuessig=1;}
  const P=E.position;if(P&&P.an&&fp){const f=RP.positionen[p.pos]&&RP.positionen[p.pos][fp]!=null?fp:(P.ersatz[p.pos]||{})[fp];if(f)p.fp=f;} // nach den Würfeln: Zufall der Welt bleibt gleich
  if(E.vertrag&&bis)p.ct=clamp(+String(bis).slice(0,4)-S.season,1,E.vertragMax); // Vertrag bis 30.6.2029 in der Saison 2026/27: noch 3 Jahre
  if(E.aussehen&&aus)p.aus=aus;
  const M=E.marktwert;if(M&&M.an&&mw){const m=value(p);if(m>0){p.mwf=+clamp(mw/m,M.min,M.max).toFixed(3);p.mwS=S.season;}}}
// Gehälter der echten Spieler eines Vereins nach dem Marktwert gewichten, Summe wie im Modell (RW.echteDaten.gehalt)
function echteGehaelter(l,E){const G=E.gehalt;if(!G||!G.an||!l.length)return;const vor=l.reduce((s,p)=>s+p.sal,0),roh=l.map(p=>p.sal*Math.pow(p.mwf||1,G.anteil)),nach=roh.reduce((s,x)=>s+x,0);if(!nach)return;
  l.forEach((p,k)=>{p.sal=Math.max(RP.gehalt.runden,Math.round(roh[k]*vor/nach/RP.gehalt.runden)*RP.gehalt.runden);const g=salaryFor(p.str);if(g>0&&p.sal!==g){p.gf=+(p.sal/g).toFixed(3);if(p.mwS==null)p.mwS=S.season;}});} // p.gf: Bezug fürs Marktgehalt (Prüfung HM1)
const lgIds=lg=>S.teams.filter(t=>t.lg===lg).map(t=>t.id);
const grundStaerke=rep=>RW.grund.basis+rep*RW.grund.jeAnsehen;
function buildWorld(seed){const W=RW;
  S={v:REGELN.spielstand.version,seed:seed>>>0,zufall:zufallStart(seed),pid:1,season:W.startSaison,tag:0,gespielt:-1,plan:null,relSp:[],relSp2:[],einst:{aus:{}},my:0,mgr:'',teams:[],pl:[],am:[],news:[],offers:[],fin:{},loan:0,trust:W.startVertrauen,train:W.startTraining,target:W.startZiel,hist:[],phase:'play',lineup:[],spons:null,sponsOffers:null,constr:null,res:{1:[],2:[],3:[]},att:[0,0],fired:0,k23c:1};
  standGewechselt();S.plan=planFuer(S.season);S.tag=S.plan.start;
  S.am=AMATEURE.map(n=>({name:n,str:riA(W.amateurStaerke)}));
  PIX=new Map();
  VEREINE.forEach((c,i)=>{
    const t={id:i,name:c.name,sh:c.kurz,lg:c.liga,region:c.region,zweite:c.zweite?VEREINE.findIndex(v=>v.kurz===c.zweite):-1,ewig3:c.ewig3||0,abstieg3:c.abstieg3||0,rep:c.ansehen,cap:c.plaetze,fans:c.fans,mitglieder:c.mitglieder!=null?c.mitglieder:Math.round(c.fans*RFP.mitglieder.ausFans),col:c.farbe,cash:startKonto(c.ansehen),form:pick(W.startFormationen),tac:'N',ein:'N',price:Math.round(W.ticket.basis+c.ansehen*W.ticket.jeAnsehen),logen:0,shop:0,youth:W.startJugend,expPos:W.startZiel,lastPos:W.startZiel};
    S.teams.push(t);if(c.liga>3)return;
    const real=KADER[c.kurz]||[], base=grundStaerke(c.ansehen), quota=real.length>=W.kaderVollAb?W.sollVoll:W.sollDuenn, st=W.stammplaetze, have={TW:0,AB:0,MF:0,ST:0};
    const E=W.echteDaten||{},tmV=E.an&&typeof TM_SPIELER!=='undefined'&&TM_SPIELER[c.kurz]||{},echte=[]; // echte Daten (K35c D1/D2), sonst wie vorher
    real.forEach(([n,pos,age,str,nat])=>{const d=tmV[n],a=E.alter&&d&&d[0]?alterAusGeburt(d[0],S.season):age; /* gleich viele Würfe wie ohne Daten, Zufall der übrigen Welt bleibt gleich */
      const p=mkPlayer({n,pos,age:a,str,team:i,nat});if(age<=W.jungeEchte.bisAlter)p.pot=str+riA(W.jungeEchte.talent);addP(p);have[pos]++;if(d){echteDatenSetzen(p,d,E);echte.push(p);}});
    echteGehaelter(echte,E);
    for(const pos in quota)for(let k=have[pos];k<quota[pos];k++){const starter=k<st[pos];addP(mkPlayer({pos,age:riA(W.ersatzAlter),str:Math.round(starter?base+riA(W.stammStreuung):base-W.ersatzAbschlag+riA(W.ersatzStreuung)),team:i}));}
    const N=W.nachwuchs;if(real.length<N.wennUnter)for(let k=0;k<N.anzahl;k++){const p=mkPlayer({pos:pick(N.positionen),age:riA(N.alter),str:Math.round(base-N.abschlag+riA(N.streuung)),team:i});p.pot=Math.round(base+riA(N.talent));addP(p);}
  });
  const V=W.vereinslose;for(let k=0;k<V.anzahl;k++)addP(mkPlayer({pos:pick(V.positionen),age:riA(V.alter),str:riA(V.staerke),team:-1}));
  const sp=spielplanFuer(S.season);S.fx=sp.fx;S.plan.zeit=sp.zeit;initCup();
  mitStrom(strom('profil'),()=>S.teams.forEach(t=>{t.stil=profilStil();})); // Lieblingsstil jedes Vereins (K06 §7, bis K31)
  mitStrom(strom('vereinsprofil'),profileAufbau); // zweites Vereinsprofil (K31 §3.2, U11b), eigener Strom
  S.teams.forEach(t=>{t.urlaubFertig=true;});S.auftaktNeu=1; /* kennt auftaktAm, auftaktUmstellen lässt es in Ruhe (Prüfung JV1) */S.pl.forEach(p=>{p.koVor=p.ko;if(p.team>=0&&p.de==null&&deutschVon(p)<100)p.de=deutschVon(p);}); /* Deutsch der Startkader schon jetzt (Prüfung FL4), ohne Zufall */
  mitStrom(strom('stab'),stabAufbau);mitStrom(strom('scouts'),scoutsAufbau);mitStrom(strom('jugendstab'),jugendStabAufbau);kabineStart();mitStrom(strom('ausland'),auslandAufbau); // Auslandspool zuletzt und mit eigenem Strom (K32 §3.1)
  europaAnlegen(null); // Europapokal mit den echten Startern 2026/27 (K37, U19a), eigener Strom
  tvSaison(); // TV-Gelder der ersten Saison (K23c), ohne Zufall
  // Trainerstab nach Ansehen (K16), Kabine mit Rollen, Kapitän und Startstimmung (K14) // Start Anfang Juli: Urlaub vorbei, Laufplan bis zum Trainingsauftakt (K12a)
}
// Neuer Kader für einen Verein, der aus der Regionalliga aufsteigt (alles erfundene Spieler)
function kaderErzeugen(t){const W=RW,base=grundStaerke(t.rep),st=W.stammplaetze;
  for(const pos in W.sollDuenn)for(let k=0;k<W.sollDuenn[pos];k++){const starter=k<st[pos];addP(mkPlayer({pos,age:riA(W.ersatzAlter),str:Math.round(starter?base+riA(W.stammStreuung):base-W.ersatzAbschlag+riA(W.ersatzStreuung)),team:t.id}));}}
function roundRobin(ids){const n=ids.length,arr=shuffle(ids.slice()),rounds=[];for(let r=0;r<n-1;r++){const md=[];for(let i=0;i<n/2;i++){let h=arr[i],a=arr[n-1-i];if((r+i)%2===1)[h,a]=[a,h];md.push([h,a]);}rounds.push(md);arr.splice(1,0,arr.pop());}return rounds.concat(rounds.map(md=>md.map(([h,a])=>[a,h])));}
// DFB-Pokal: 1. und 2. Liga, die stärksten Drittligisten ohne Zweitmannschaften, dazu Amateure (zusammen 64)
function initCup(){const P=RF.pokal,dritt=S.teams.filter(t=>t.lg===3&&t.zweite<0).sort((a,b)=>b.rep-a.rep).slice(0,P.drittligisten);
  S.cup={alive:[...S.teams.filter(t=>t.lg<=2).map(t=>t.id),...dritt.map(t=>t.id),...S.am.slice(0,P.amateure).map((a,i)=>1000+i)],hist:[]};}
function targetFor(r,lg){const z=RV.ziel;return r===1?1:r<=z.spitzeBis?r+z.spitzePlus:Math.min(z.schlechtester[lg],r+z.plus);}
// Ziel kurz (K35e R7, W5e7, 4.12.2026, popolupo, vorläufig): Das Ziel des Vorstands steht ausführlich nur beim Vorstand (Saisonziel, Zielgespräch), sonst „🎯 Platz 13“
const zielPlatz=t=>`🎯 Platz ${t}`;
function targetText(lg,t){if(lg===1)return t===1?'Deutsche Meisterschaft':t<=4?'Platz '+t+' oder besser ('+(stufe().ohneCL?'Europa League, Champions League erst ab „Normal“':'Champions League')+')':t<=7?'Platz '+t+' oder besser (Europapokal)':t<=12?'Platz '+t+' oder besser (Mittelfeld)':'Klassenerhalt (Platz '+t+' oder besser)';return t<=2?'Aufstieg (Platz '+t+' oder besser)':t===3?'Relegationsplatz (Platz 3)':t>=RV.ziel.schlechtester[lg]?'Klassenerhalt (Platz '+t+' oder besser)':'Platz '+t+' oder besser';}
function setTarget(){LIGEN.forEach(lg=>S.teams.filter(t=>t.lg===lg).sort((a,b)=>b.rep-a.rep).forEach((t,i)=>t.expPos=i+1));const lg=myT().lg,r=targetFor(myT().expPos,lg);let z=lg>=2?Math.max(RV.ziel.unterhalbMindestens,r):r;
  // Schwierigkeit: Ziel einen Platz leichter oder strenger, nie schlechter als das schlechteste Ziel der Liga und nie besser als das beste (1. Liga Platz 1, sonst Platz 2)
  // Mitwachsend (K43 §5): nach Erfolg ein Platz strenger, in einer Durststrecke ein Platz leichter
  const mw=mitwachsWert(),W=(REGELN.schwierigkeit.mitwachsend||{}).wirkung,o=(stufe().ziel||0)+(W&&mw>=W.ziel?-1:W&&mw<=-W.ziel?1:0);
  if(o)z=clamp(z+o,lg>=2?Math.min(z,RV.ziel.unterhalbMindestens):1,Math.max(z,RV.ziel.schlechtester[lg]));S.target=z;nebenzieleSetzen();zielgespraechStart();} // Nebenziele mit dem Saisonziel (K28 §5.7, U12b, js/vorstand.js)
function sponsOffers(){const t=myT(),SP=RF.sponsor;const b=sponsorBasis(t)*(RF.werbung?RF.werbung.anteil.brust:1)*werbFaktor()*(stufe().sponsor||1); /* Schwierigkeit (K43): Leicht höhere, Schwer niedrigere Angebote */ /* Brust: Anteil am Grundbetrag der Werbung, daneben Ausrüster, Ärmel (K24a) und weitere Partner (K23c); Werbewert (K24b) */const ns=shuffle(SPONSOREN.slice()).filter(n=>n!==(S.werbWeg||{}).brust); /* wer über die Ausstiegsklausel ging, bietet nicht gleich wieder an (Prüfung GM4) */const r=v=>Math.round(v/1000)*1000;
  S.sponsOffers=[...SP.angebote.map((a,i)=>({name:ns[i],base:r(b*a.fix),win:a.sieg?r(b*a.sieg):0,yrs:a.jahre,info:a.info})),werbUmstritten('brust',b)];werbVerlaengerung('brust',S.sponsOffers);werbungOffen();} /* nichts sofort unterschreiben: Du wählst, sonst der Trainerstab oder der Vorstand vor dem ersten Spiel (K35d N56) */ /* viertes Angebot: umstrittener Geldgeber (K24b) */ // in der Automatik wählt der Verein sofort (K36); freie Werbeflächen bekommen Angebote (K24a)
function sponsorWaehlen(i){S.spons={...S.sponsOffers[i]};S.sponsOffers=null;news(`Sponsorvertrag unterschrieben: ${S.spons.name}.`,'good');werbUnterschrieben('brust');}
// Den Trikotsponsor wählst du auch mit Lernstufen selbst (K35d N56, erste Aufgabe im Tutorial); die Aufgabe zählt nur, wenn der Bereich frei ist
function pickSponsor(i){if(frei('sponsor')&&!darf('sponsor','sponsorOderPreis'))return;sponsorWaehlen(i);if(typeof tourMeldung==='function')tourMeldung('sponsor');toast(`Unterschrieben: ${S.spons.name}, ${fmt(S.spons.base)} je Spieltag.`);save();render();}
