// Fanstimmung (K27 §5.4b, §10, U16): Faktor für Zuschauer, Preise, wöchentlicher Schritt, Derby, Pokal, Verkauf eines Lieblings, Baustein im Vorstand,
// Pfiffe bei Protest, Fan-Gespräch, Lizenz, und eine Saison im Ablauf (70 % der Vereine zwischen 40 und 80).
// Aufruf: node tests/fans.js. Nur Node.js.
// Stand 14.12.2026: vollständig grün in Edge über die Node-Hülle (flutlicht-tools/nodehuelle.pl), unter Node selbst noch nicht gelaufen. U16 entstand auf einem Rechner ohne Node.js. Fehler können im Spiel oder im Skript selbst liegen.
const {neueWelt,saisons}=require('./sim');
const probleme=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const VEREIN=6,SEED=4711,nah=(a,b,e=0.01)=>Math.abs(a-b)<=e;
function welt(lernstufen){const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S;S.my=VEREIN;S.mgr='Test';if(lernstufen)F.lizenzStart(true);F.setTarget();F.sponsOffers();if(S.sponsOffers)F.sponsorWaehlen(0);
  S.lineup=F.bestXI(VEREIN,W.ev('myT()').form);return{W,F,S,ev:W.ev,t:W.ev('myT()')};}

// 1. Zuschauerfaktor: 0,85 bei 0, 1 bei 60, 1,10 bei 100; am Start 60
{const {F,t,ev}=welt(false),f=v=>{t.fanst=v;return F.fanFaktor(t);},start=ev('fanst')(t);
  pruef(start===60&&nah(f(0),0.85)&&nah(f(60),1)&&nah(f(100),1.1)&&nah(f(30),0.925),'Zuschauerfaktor: Start 60, 0,85 bei 0, 1 bei 60, 1,10 bei 100',[f(0),f(30),f(60),f(100)].map(x=>x.toFixed(3)).join(', '));}

// 2. Preise: 10 % über dem Richtpreis kosten 3 Punkte, 50 % darüber höchstens −15
{const {F,t,ev}=welt(false),rp=ev('richtPreis')(t),alt=t.price;t.price=rp*1.1;const a=F.fanBausteine(t).preise;t.price=rp*1.5;const b=F.fanBausteine(t).preise;t.price=alt;
  pruef(nah(a,-3,0.05)&&b===-15,'Preise: +10 % auf den Richtpreis −3, +50 % −15 (Grenze)',`${a.toFixed(2)}, ${b}`);}

// 3. Wöchentlicher Schritt: 15 % Richtung Ziel, Anlässe verblassen
{const {F,t}=welt(false);t.fanst=40;t.fanE=10;const z=F.fanZiel(t);F.fansWoche();
  pruef(nah(t.fanst,Math.round((40+(z-40)*0.15)*10)/10,0.051)&&nah(t.fanE,8,0.05),'Woche: 15 % Richtung Ziel, Erfolgsanlass verblasst um 20 %',`Ziel ${z.toFixed(1)}, jetzt ${t.fanst}, Anlass ${t.fanE}`);}

// 4. Derby mit Sieger ±6, Pokal: weiter +2, Aus gegen Tieferklassige −4
{const {F,S,ev}=welt(false),dz=ev('istDerby'),T=S.teams.filter(t=>t.lg<=3);let paar=null;for(const a of T){const b=T.find(x=>x.id!==a.id&&dz(a.id,x.id));if(b){paar=[a,b];break;}}
  let derby=false;if(paar){const[a,b]=paar;a.fanE=0;b.fanE=0;F.fansDerby({h:a.id,a:b.id,hg:2,ag:0});derby=a.fanE===6&&b.fanE===-6;}
  const hoch=S.teams.find(t=>t.lg===1),tief=S.teams.find(t=>t.lg===3);hoch.fanE=0;tief.fanE=0;F.fansPokal([{h:tief.id,a:hoch.id,hg:1,ag:0}]);
  pruef(!!paar&&derby&&tief.fanE===2&&hoch.fanE===-4,'Anlässe: Derbysieg +6 und −6 für den Verlierer, Pokal weiter +2, Aus gegen einen Drittligisten −4',paar?`${paar[0].name} – ${paar[1].name}, Pokal ${tief.fanE}/${hoch.fanE}`:'kein Derby gefunden');}

// 5. Verkauf eines Publikumslieblings: −8 bei Entscheidungen (60 Pflichtspiele für den Verein)
{const {F,S,ev,t}=welt(false),KZ=ev('KZ'),p=ev('squad')(VEREIN)[0],z=[];z[KZ.s]=S.season-1;z[KZ.tid]=VEREIN;z[KZ.lg]=t.lg;z[KZ.sp]=60;z[KZ.min]=5000;for(let i=0;i<=KZ.mw;i++)if(z[i]==null)z[i]=0;p.kar=[z];
  const lieb=F.istLiebling(p,VEREIN);t.fanD=0;F.statTransfer(p,1e6,VEREIN,S.teams.find(x=>x.id!==VEREIN&&x.lg===1).id);
  pruef(lieb&&t.fanD===-8,'Liebling verkauft: mit 60 Pflichtspielen ein Liebling, Verkauf −8 bei Entscheidungen',`Liebling ${lieb}, Entscheidungen ${t.fanD}`);}

// 6. Vorstand: tote Zone 45 bis 75, darunter bis −10, darüber bis +5
{const {F,t}=welt(false),v=x=>{t.fanst=x;return F.fansVorstand(t);};
  pruef(v(60)===0&&v(45)===0&&nah(v(30),-5)&&v(10)===-10&&nah(v(90),3)&&v(100)===5,'Vorstand: 0 zwischen 45 und 75, bei 30 −5, ganz unten −10, bei 90 +3, höchstens +5',[30,10,60,90,100].map(v).join(', '));}

// 7. Pfiffe bei Protest: Selbstvertrauen −0,2 der eingesetzten Spieler im Ligaheimspiel, nicht auswärts
{const {F,S,ev,t}=welt(false),p=ev('squad')(VEREIN)[0];t.fanst=20;p.sv=0;F.fansHeimspiel({h:VEREIN,a:0,xpo:[[[p.id,'ZM',0.1,90]],[]]});const heim=p.sv;F.fansHeimspiel({h:0,a:VEREIN,xpo:[[],[[p.id,'ZM',0.1,90]]]});
  pruef(nah(heim,-0.2)&&nah(p.sv,-0.2),'Pfiffe: unter 30 im Heimspiel Selbstvertrauen −0,2, auswärts nichts',`${heim}, danach ${p.sv}`);}

// 8. Fan-Gespräch: nach Glaubwürdigkeit, einmal im Monat, unter 25 leere Versprechen; mit Lernstufen erst ab der C-Lizenz
{const {F,S,t}=welt(false);t.glaub=50;t.fanU=0;F.fanGespraech();const a=t.fanU;F.fanGespraech();const b=t.fanU;S.tag+=30;t.glaub=10;F.fanGespraech();const c=t.fanU-b;
  const w2=welt(true);w2.t.fanU=0;w2.F.fanGespraech();
  pruef(nah(a,5.5,0.051)&&b===a&&c===-5&&w2.t.fanU===0,'Fan-Gespräch: Glaubwürdigkeit 50 bringt +5,5, nicht zweimal im Monat, Glaubwürdigkeit 10 kostet 5, in der ersten Lizenz gesperrt',`${a}, ${b}, ${c}, Lizenz ${w2.t.fanU}`);}

// 9. Zuschauer im Heimspiel: gleicher Würfel, Stimmung 100 gibt 10 % mehr als 60
{const {F,S,ev,t}=welt(false),mit=ev('mitStrom'),st=ev('strom'),opp=S.teams.find(x=>x.lg===t.lg&&x.id!==VEREIN),fans=t.fans;t.fans=1000;
  t.fanst=60;const a=mit(st('test','zus'),()=>F.attendance(t,opp,false));t.fanst=100;const b=mit(st('test','zus'),()=>F.attendance(t,opp,false));t.fans=fans;
  pruef(a>0&&nah(b/a,1.1,0.01),'Zuschauer: mit Stimmung 100 rund 10 % mehr als mit 60 (gleicher Würfel)',`${a} → ${b}`);}

// 10. Eine Saison im Ablauf: 70 % der Vereine zwischen 40 und 80 (K27 §10)
{let anteil=null,werte='';saisons({n:1,seed:SEED,verein:VEREIN,beiSaisonende:S=>{const l=S.teams.filter(t=>t.lg<=3).map(t=>t.fanst==null?60:t.fanst);anteil=l.filter(v=>v>=40&&v<=80).length/l.length;werte=`min ${Math.min(...l)}, max ${Math.max(...l)}`;}});
  pruef(anteil!=null&&anteil>=0.7,'Saison: mindestens 70 % der Vereine mit Fanstimmung zwischen 40 und 80',anteil!=null?`${Math.round(anteil*100)} % (${werte})`:'kein Saisonende');}

// K27b. Dauerkarten (K27 §5.2): Anteil nach Fanstimmung und Rabatt, höchstens ohne Gästeblock; Verkauf beim ersten Ligaheimspiel; die Inhaber zahlen auch bei kleiner Nachfrage;
//       Rabatt nur vor dem Verkauf wählbar; mehr Rabatt hebt den Baustein Preise der Fanstimmung
{const {W,F,S,ev,t}=welt(false),D=ev('RFS').dauerkarten,mg=F.dkMitglieder(t);t.fanst=60;const a20=F.dkAnteil(t,0.2),a30=F.dkAnteil(t,0.3);t.fanst=100;const voll=F.dkAnteil(t,1);t.fanst=60; // 0,35 + 0,25 + 0,5 × 0,8 = 1,0, gedeckelt auf 0,9 (Prüfung CZ1)
  const p0=F.fanBausteine(t).preise;F.dkRabattSetzen(0.3);const p1=F.fanBausteine(t).preise;
  const o=S.teams.find(x=>x.lg===t.lg&&x.id!==S.my);W.ev('attendance=function(){return 100;}');const f0=S.fin['Dauerkarten']||0,z0=S.fin['Zuschauer']||0;
  F.heimspielEinnahmen({h:S.my,a:o.id,hg:0,ag:0},false);const d=ev('dkAktuell')(),pz=t.price*ev('zuschauerFaktor')(t);
  const dk1=(S.fin['Dauerkarten']||0)-f0,z1=(S.fin['Zuschauer']||0)-z0;F.dkRabattSetzen(0.1);const fest=ev('dkAktuell')().r===0.3;
  // CZ2: Preis danach hochsetzen bringt bei den Dauerkarten nichts (es gilt der Preis beim Verkauf)
  const p0preis=t.price;t.price=150;const f1=S.fin['Dauerkarten']||0;F.heimspielEinnahmen({h:S.my,a:o.id,hg:0,ag:0},false);const dk2=(S.fin['Dauerkarten']||0)-f1;t.price=p0preis;
  pruef(nah(a20,D.basis+D.jeStimmung*0.6+mg)&&mg>0&&mg<=D.mitglieder&&nah(a30,a20+D.jeRabatt*0.1)&&nah(voll,1-D.gaesteblock)&&nah(p1-p0,D.fans)&&!!d&&d.n===Math.round(t.cap*a30)&&d.p===p0preis
    &&Math.abs(dk1-Math.min(d.n,t.cap)*pz*0.7)<=1&&dk2===dk1&&z1===0&&fest,
    'Dauerkarten: Anteil, Verkauf beim ersten Ligaheimspiel, Einnahmen auch bei kleiner Nachfrage, Rabatt danach fest, Fanstimmung',`Anteil ${a20.toFixed(3)} / ${a30.toFixed(3)} / ${voll.toFixed(3)}, Preise ${p0.toFixed(2)} → ${p1.toFixed(2)}, verkauft ${d&&d.n}, Dauerkarten ${dk1}, Einzelkarten ${z1}`);}

// K25e. Vorkaufsrecht der Mitglieder (K25 §5.5): Dauerkarten-Anteil + 0,1 × Mitglieder je Platz (höchstens 1), ohne Mitglieder nichts
{const {F,ev,t}=welt(false),D=ev('RFS').dauerkarten;t.mitglieder=0;const m0=F.dkMitglieder(t);t.mitglieder=Math.round(t.cap/2);const mh=F.dkMitglieder(t);t.mitglieder=t.cap*10;const mv=F.dkMitglieder(t);
  t.fanst=50;const a=F.dkAnteil(t,D.rabatt);t.mitglieder=0;const b=F.dkAnteil(t,D.rabatt);
  pruef(m0===0&&nah(mh,D.mitglieder*Math.round(t.cap/2)/t.cap)&&nah(mv,D.mitglieder)&&nah(a-b,D.mitglieder),'Vorkaufsrecht der Mitglieder: Anteil steigt mit den Mitgliedern je Platz, gedeckelt',`${m0} / ${mh.toFixed(3)} / ${mv.toFixed(3)}, Anteil ${b.toFixed(3)} → ${a.toFixed(3)}`);}

// K27e. Fankultur statt Tradition (K27 §5.4c): Der Baustein Entscheidungen wiegt bei voller Fankultur × 1,5 (Dortmund: Liebling verkauft −12 statt −8),
//       ohne Fankultur einfach (Hoffenheim −8). Das Gedächtnis t.fanD bleibt unverändert, die Grenze −15 gilt weiter. Dortmund statt Union (Prüfung EN3: Union liegt genau auf 80).
//       Seit EN4 verblasst ein Anlass unter RFS.anlassMin ganz auf 0 (vorher blieb −0,4 für immer stehen).
{const {F,S,ev}=welt(false),V=ev('VEREINE'),T=k=>S.teams[V.findIndex(v=>v.kurz===k)],fw=ev('fankulturWirkung'),R=ev('RFS'),E=R.entscheid,bvb=T('BVB'),tsg=T('TSG');
  bvb.fanD=E.lieblingVerkauf;tsg.fanD=E.lieblingVerkauf;const bu=F.fanBausteine(bvb),bt=F.fanBausteine(tsg);bvb.fanD=-20;const grenze=F.fanBausteine(bvb).entscheid;bvb.fanD=0;const ohne=F.fanBausteine(bvb);
  bvb.fanD=-0.4;tsg.fanD=0.5;F.fansWoche();const weg=bvb.fanD===0&&tsg.fanD===0;
  pruef(fw(bvb)===1&&fw(tsg)===0&&nah(bu.entscheid,E.lieblingVerkauf*(1+E.fankultur))&&nah(bt.entscheid,E.lieblingVerkauf)&&grenze===E.spanne[0]&&ohne.entscheid===0&&ohne.fkF===1&&weg,
    'Fankultur: Entscheidungen bei Dortmund × 1,5, bei Hoffenheim einfach, Grenze −15, ohne Anlass nichts, kleine Anlässe verblassen ganz',`Wirkung Dortmund ${fw(bvb)}, Hoffenheim ${fw(tsg)}; Entscheidungen ${bu.entscheid} / ${bt.entscheid}, bei −20 ${grenze}, ohne Anlass ${ohne.entscheid}, nach dem Verblassen ${bvb.fanD} / ${tsg.fanD}`);}

// L5. Fan-Stimmen im Netz (K27 §5.4f, 28.11., seit 14.12. grün in der Node-Hülle): drei Beiträge mit verschiedenen Namen, gleich bei gleichem Stand, ohne Zufallsstrom und ohne Änderung am Spielstand,
//     ein Publikumsliebling wird genannt, unter 30 kommt der Protest zuerst, die Fan-Karte zeigt das Forum, mit stimmen.an=false nichts davon
{const {F,S,ev,t}=welt(false),T=ev('FANSTIMMEN'),St=ev('RFS').stimmen,KZ=ev('KZ'),p=ev('squad')(VEREIN)[0],z=[];z[KZ.s]=S.season-1;z[KZ.tid]=VEREIN;z[KZ.lg]=t.lg;z[KZ.sp]=60;z[KZ.min]=5000;for(let i=0;i<=KZ.mw;i++)if(z[i]==null)z[i]=0;p.kar=[z];
  t.fanE=0;t.fanD=0;t.fanU=0;t.fanst=60;t.price=ev('richtPreis')(t);const L=F.fanBausteine(t).lieb.map(x=>x.n);
  const zu=JSON.stringify(S.zufall),vorher=JSON.stringify(S),a=F.fanStimmen(t),b=F.fanStimmen(t), /* ohne Vorlauf (Prüfung GR9): auch der erste Aufruf darf S nicht ändern */gleich=JSON.stringify(a)===JSON.stringify(b)&&JSON.stringify(S)===vorher&&JSON.stringify(S.zufall)===zu;
  const lieb=L.includes(p.n)&&a.some(x=>L.some(n=>x.text.includes(n))),namen=new Set(a.map(x=>x.name)).size===a.length&&a.every(x=>T.namen.includes(x.name));
  t.fanst=20;const pr=F.fanStimmen(t),protest=pr.length>0&&T.protest.includes(pr[0].text);t.fanst=60;
  const karte=F.fansKarte().includes('Aus dem Fanforum');St.an=false;const aus=F.fanStimmen(t).length===0&&!F.fansKarte().includes('Aus dem Fanforum');St.an=true;
  pruef(a.length===St.anzahl&&gleich&&lieb&&namen&&protest&&karte&&aus,'Fan-Stimmen: drei Beiträge mit verschiedenen Namen, gleich bei gleichem Stand, Spielstand unberührt, Liebling genannt, Protest zuerst, abschaltbar',
    `${a.length} Beiträge, gleich ${gleich}, Liebling ${lieb}, Namen ${namen}, Protest ${protest}, Karte ${karte}, aus ${aus}`);}

// L5 Derby (Prüfung GR9, seit 14.12. grün in der Node-Hülle): Ist dein nächstes Ligaspiel in den nächsten sieben Tagen ein Derby, kommt ein Beitrag mit dem Namen des Gegners. Spielplan im Test gesetzt.
{const {W,F,S,ev}=welt(false),dz=ev('istDerby'),T=ev('FANSTIMMEN'),a=S.teams.find(x=>x.lg<=3&&S.teams.some(y=>y.id!==x.id&&dz(x.id,y.id))),g=a&&S.teams.find(y=>y.id!==a.id&&dz(a.id,y.id));
  let ok=false,wert='kein Derby gefunden';
  if(a&&g){S.my=a.id;S.phase='play';S.gespielt=-1;W.ev(`meinSpiel=d=>d===S.tag+2?{art:'liga'}:null`);W.ev(`paarung=e=>[${a.id},${g.id}]`);
    const nr=F.derbyNaechstes(a,7),d=F.fanStimmen(a).find(x=>T.derby.some(z=>z.replace('{g}',g.name)===x.text));W.ev(`meinSpiel=d=>d===S.tag+9?{art:'liga'}:null`);const weit=F.derbyNaechstes(a,7);
    ok=nr===g.id&&!!d&&weit===null;wert=`${a.name} gegen ${g.name}: ${nr===g.id?'erkannt':'nicht erkannt'}, Beitrag ${d?d.text:'fehlt'}, in neun Tagen ${weit===null?'noch keiner':'schon einer'}`;}
  pruef(ok,'Fan-Stimmen: Derby in zwei Tagen gibt einen Beitrag mit dem Gegner, in neun Tagen noch nicht',wert);}

// L5b. Mehr im Fanforum (K27 §5.4f, 28.11., seit 14.12. grün in der Node-Hülle): das letzte Spiel mit Gegner und Ergebnis (4:0 als Kantersieg), nach fünf Tagen nicht mehr;
//      verlorenes Derby: Häme eines Fans des Rivalen mit dem Ergebnis aus seiner Sicht; teurer und billiger Neuzugang mit Namen, nach drei Wochen nicht mehr; ohne Zufallszahl
{const {W,F,S,ev}=welt(false),T=ev('FANSTIMMEN'),St=ev('RFS').stimmen,dz=ev('istDerby'),tn=ev('tn'),abs=ev('absTag');
  const a=S.teams.find(x=>x.lg<=3&&S.teams.some(y=>y.id!==x.id&&y.lg===x.lg&&dz(x.id,y.id))),g=a&&S.teams.find(y=>y.id!==a.id&&y.lg===a.lg&&dz(a.id,y.id));
  let ok=false,wert='kein Derby in einer Liga gefunden';
  if(a&&g){S.my=a.id;S.phase='play';const lg=a.lg,FX=S.fx[lg],Z=S.plan.zeit[lg];a.fanE=0;a.fanD=0;a.fanU=0;a.fanst=60;
    const finde=pr=>{for(let md=0;md<FX.length;md++){const i=FX[md].findIndex(pr);if(i>=0)return{md,i,f:FX[md][i]};}return null;},
      hat=(l,o)=>F.fanStimmen(a).some(y=>l.some(z=>z.replace('{g}',o.g||'').replace('{e}',o.e||'').replace('{n}',o.n||'')===y.text));
    // 1. Kantersieg gestern gegen einen Verein, der kein Derby-Rivale ist
    const x=finde(f=>(f[0]===a.id||f[1]===a.id)&&!dz(a.id,f[0]===a.id?f[1]:f[0])),heim=x.f[0]===a.id,og=tn(heim?x.f[1]:x.f[0]);
    Z[x.md][x.i][0]=S.tag-1;S.res[lg]=[[x.f[0],x.f[1],heim?4:0,heim?0:4,x.md]];
    const zu=JSON.stringify(S.zufall),kanter=hat(T.spielKantersieg,{g:og,e:'4:0'}),ohneZ=JSON.stringify(S.zufall)===zu;
    Z[x.md][x.i][0]=S.tag-5;const alt=!hat(T.spielKantersieg,{g:og,e:'4:0'});
    // 2. Derby vorgestern 1:3 verloren: Häme mit 3:1, der Name nennt den Verein des Rivalen
    const y=finde(f=>(f[0]===a.id&&f[1]===g.id)||(f[0]===g.id&&f[1]===a.id)),ah=y.f[0]===a.id;Z[y.md][y.i][0]=S.tag-2;S.res[lg]=[[y.f[0],y.f[1],ah?1:3,ah?3:1,y.md]];
    const vorS=JSON.stringify(S),hl=F.fanStimmen(a),unberuehrt=JSON.stringify(S)===vorS, /* Prüfung GV: auch auf diesem Weg nichts am Spielstand */
      haeme=hl.some(z=>T.derbyHaeme.some(q=>q.replace('{e}','3:1')===z.text)&&z.name.endsWith(`(Fan von ${g.sh||g.name})`));S.res[lg]=[];
    // 3. Neuzugang vor zwei Tagen: teuer, dann ohne Ablöse, dann vor drei Wochen
    const p=ev('squad')(a.id)[3];p.seit=abs(S.tag)-2;p.abl=Math.round(ev('erwarteteEinnahmen')(a)*St.teuerAnteil)+1;const teuer=hat(T.zugangTeuer,{n:p.n});
    p.abl=0;const billig=hat(T.zugang,{n:p.n});p.seit=abs(S.tag)-St.transferTage-1;const vorbei=!hat(T.zugang,{n:p.n})&&!hat(T.zugangTeuer,{n:p.n});
    // 4. (Prüfung GW5) Erster Tag einer geteilten Pokalrunde gestern 0:2 gegen einen Amateur: Beitrag zum Aus, obwohl die Runde noch nicht in der Geschichte steht
    const P=S.plan.pokal,p1=P[1][0],p5=P[5][0];P[1][0]=S.tag-1;S.cup.teil={r:1,z:[[a.id,1000,0,2,null]],s:[1000]};const teil=hat(T.pokalAus,{g:tn(1000),e:'0:2'});delete S.cup.teil;P[1][0]=p1;
    // 5. Kantersieg vor drei Tagen, gestern ein Europapokalspiel: kein Beitrag zum Ligaspiel mehr
    Z[x.md][x.i][0]=S.tag-3;S.res[lg]=[[x.f[0],x.f[1],heim?4:0,heim?0:4,x.md]];W.ev(`euTageVon=()=>[${S.tag-1}]`);const nachEu=!hat(T.spielKantersieg,{g:og,e:'4:0'});
    W.ev(`euTageVon=()=>[]`);const ohneEu=hat(T.spielKantersieg,{g:og,e:'4:0'});S.res[lg]=[];
    // 6. Pokalfinale gestern 2:1 gegen den Derby-Rivalen: der Pokalsieg, nicht der Derbysieg
    const hist0=S.cup.hist;S.cup.hist=[[],[],[],[],[],[[a.id,g.id,2,1,null]]];P[5][0]=S.tag-1;const finale=hat(T.pokalSieg,{g:g.name,e:'2:1'})&&!hat(T.derbySieg,{g:g.name,e:'2:1'});S.cup.hist=hist0;P[5][0]=p5;
    p.seit=abs(S.tag)-2;p.seitLeihe=p.seit;const nachLeihe=!hat(T.zugang,{n:p.n})&&!hat(T.zugangTeuer,{n:p.n});delete p.seitLeihe;p.seit=undefined; /* Kaufoption gezogen: kein Neuzugang (GV) */
    ok=kanter&&ohneZ&&alt&&haeme&&unberuehrt&&teuer&&billig&&vorbei&&nachLeihe&&teil&&nachEu&&ohneEu&&finale;
    wert=`${a.name}: Kantersieg ${kanter}, geteilte Pokalrunde ${teil}, nach Europapokal weg ${nachEu} (ohne da ${ohneEu}), Finale vor Derby ${finale}, ohne Zufall ${ohneZ}, Spielstand unberührt ${unberuehrt}, nach Leihe ${nachLeihe}, nach fünf Tagen weg ${alt}, Häme ${haeme} (${hl.map(z=>z.name+': '+z.text).join(' | ')}), teurer Neuzugang ${teuer}, Neuzugang ${billig}, nach drei Wochen weg ${vorbei}`;}
  pruef(ok,'Fanforum: letztes Spiel mit Ergebnis, Häme nach verlorenem Derby, Neuzugang mit Namen, alles nur kurz und ohne Zufall',wert);}

console.log(probleme.length?`\n${probleme.length} Problem(e).`:'\nAlles in Ordnung.');process.exitCode=probleme.length?1:0;
