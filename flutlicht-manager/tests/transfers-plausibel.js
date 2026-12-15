// Transfers plausibel (K35l W5l10 Nr. 3, Test 8 N194; popolupo, 14.12.2026, hier nicht gelaufen: kein Node.js auf dem Rechner).
// 1. Stammspieler der drei Vereine mit dem höchsten Ansehen gehen nicht an Vereine unter Platz 10 (Ansehen): kein Stammspieler, der zugleich wechseln
//    will (gehaltMitInteresse) und den sein Verein auch für jeden Preis abgibt (kaufRunde mit einer Milliarde). Ausnahme: Ausstiegsklausel.
//    Stammspieler = in seiner besten Elf nach Stärke und Position (stammElf: alle gesund, frisch, in mittlerer Form, Prüfung JI1; die Elf von heute
//    mit Tagesform wechselt nach jedem Spiel). Käufer: Bundesliga Platz 11 bis 18 nach Ansehen, dazu je drei aus der 2. und 3. Liga.
// 2. Anteil wechselbereiter Spieler je Paar als Richtwert (damit ein Anstieg auffällt); ein stärkerer Käufer bekommt nicht weniger als ein viel schwächerer.
// 3. Jede Verhandlung endet mit Einigung oder Abbruch, nie in einer Schleife: Kauf (Spottangebot, knapp unter dem Gegenangebot, stur gleich, Gegenangebot annehmen),
//    Verkauf deines Spielers (Gegenforderung über dem Höchstgebot), Vertrag (zu wenig Gehalt, für deinen und einen fremden Spieler).
//    Die Leihe hat keine Runden (eine Anfrage, ja oder nein) und fehlt deshalb hier.
// Aufruf: node tests/transfers-plausibel.js [Seed=4242]. Nur Node.js, unter 5 Sekunden.
const {neueWelt}=require('./sim');
// squad und aktiv sind const und in Node nicht auf F, deshalb W.ev (Prüfung KI, wie KH1)
const SEED=+(process.argv[2]||4242),probleme=[],t0=Date.now(),MRD=1e9;
const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S,ev=W.ev;S.mgr='Test';
const RTR=ev('RTR'),RVT=ev('RVT'),avail=ev('avail');
const nachAnsehen=l=>S.teams.filter(t=>t.lg===l&&W.ev('aktiv')(t)).sort((a,b)=>b.rep-a.rep);
const L1=nachAnsehen(1),L2=nachAnsehen(2),L3=nachAnsehen(3),drei=l=>[l[0],l[Math.floor(l.length/2)],l[l.length-1]];
const top=L1.slice(0,3),kaeufer=[...L1.slice(10),...drei(L2),...drei(L3)];
const ruhig=()=>{S.verh={};S.vt={};};
const ichBin=t=>{S.my=t.id;ruhig();};
const willWechseln=p=>F.gehaltMitInteresse(p,F.wechselInteresse(p))!=null;
const gibtAb=p=>{ruhig();const r=F.kaufRunde(p,MRD);ruhig();return!!(r&&r.ok);};
console.log(`Seed ${SEED}. Oben: ${top.map(t=>`${t.name} (${t.rep})`).join(', ')}`);
// 1. und 2.
const zuViel=[],anteil={};
for(const T of top){const stamm=[...(F.stammElf?F.stammElf(T.id):new Set(F.bestXI(T.id,T.form).filter(x=>x!=null)))].map(id=>S.pl.find(p=>p.id===id)),kader=W.ev('squad')(T.id);anteil[T.sh]=[];
  for(const K of kaeufer){ichBin(K);const bereit=kader.filter(willWechseln).length;anteil[T.sh].push([K,bereit,kader.length]);
    const gehen=stamm.filter(p=>!p.ak&&willWechseln(p)&&gibtAb(p));
    if(gehen.length)zuViel.push(`${T.sh}→${K.sh} (${K.rep}): ${gehen.length} (${gehen.slice(0,3).map(p=>p.n).join(', ')}${gehen.length>3?' …':''})`);}}
pruef(!zuViel.length,`Stammspieler der Top 3 gehen nicht an Vereine unter Platz 10 (${top.length}×${kaeufer.length} Paare)`,zuViel.length?`${zuViel.length} Paare: ${zuViel.slice(0,6).join(' | ')}`:null);
for(const T of top)console.log(`  Wechselbereit aus ${T.sh} (je Käufer): ${anteil[T.sh].map(([K,b,n])=>`${K.sh} ${b}/${n}`).join(', ')}`);
{const fehl=[];for(const T of top){const a=anteil[T.sh],st=a[0],sw=a[a.length-1];if(st[1]<sw[1])fehl.push(`${T.sh}: ${st[0].sh} ${st[1]}, ${sw[0].sh} ${sw[1]}`);}
  pruef(!fehl.length,'Stärkerer Käufer bekommt nicht weniger Wechselbereite als der schwächste',fehl.join(' | ')||null);}
// Richtwert wie in K35l W5l7 gemessen: Bayern zu Freiburg, Bremen, Rot-Weiss Essen und Dortmund
{const bay=S.teams.find(t=>t.sh==='FCB');if(bay){const l=['SCF','SVW','RWE','BVB'].map(sh=>S.teams.find(t=>t.sh===sh)).filter(Boolean),k=W.ev('squad')(bay.id);
  console.log(`  Richtwert Bayern-Spieler wechselbereit: ${l.map(K=>{ichBin(K);return`${K.sh} ${k.filter(willWechseln).length}/${k.length}, davon gibt Bayern ab ${k.filter(p=>willWechseln(p)&&gibtAb(p)).length}`;}).join(' · ')}`);}}
// 3. Verhandlungen enden
const mitte=L1[9];ichBin(mitte);
const fremde=S.pl.filter(p=>p.team>=0&&p.team<S.teams.length&&p.team!==S.my&&W.ev('aktiv')(S.teams[p.team])&&avail(p)).filter((p,i)=>i%37===0).slice(0,60);
const kaufEndet=(p,wie)=>{ruhig();let gegen=null;for(let i=1;i<=12;i++){const F0=F.forderung(p),fee=wie==='spott'?Math.round(F0*0.3):wie==='knapp'?Math.round((gegen||F0)*0.97):wie==='mitgehen'?(gegen!=null?gegen:Math.round(F0*0.8)):Math.round(F0*0.75);
    const r=F.kaufRunde(p,fee)||{};if(r.ok)return{i,wie:'Einigung'};const v=S.verh[p.id];if(v&&v.pause>S.tag)return{i,wie:'Abbruch'};if(r.gegen!=null)gegen=r.gegen;}return{i:13,wie:'Schleife'};};
{const fehl=[],grenze=RTR.runden.kauf+1;let n=0;const st={Einigung:0,Abbruch:0};let mg=0,mgJa=0;
  // Stammspieler eines Vereins mit deutlich mehr Ansehen (K35l W5l7, stammGeschuetzt): Abbruch beim ersten Gebot, zählen nicht zu „mitgehen“
  const geschuetzt=new Set(fremde.filter(p=>F.stammGeschuetzt&&F.stammGeschuetzt(p)).map(p=>p.id)),schutzFehl=[];
  for(const p of fremde)for(const wie of ['spott','knapp','stur','mitgehen']){const e=kaufEndet(p,wie);n++;st[e.wie]=(st[e.wie]||0)+1;
    if(geschuetzt.has(p.id)){if(e.wie!=='Abbruch'||e.i!==1)schutzFehl.push(`${p.n} (${wie}): ${e.wie} nach ${e.i}`);}
    else if(wie==='mitgehen'){mg++;if(e.wie==='Einigung')mgJa++;}
    if(e.wie==='Schleife'||e.i>grenze)fehl.push(`${p.n} (${wie}): ${e.wie} nach ${e.i}`);}
  ruhig();pruef(!fehl.length,`Kaufverhandlung endet nach höchstens ${grenze} Geboten (${n} Verhandlungen: ${st.Einigung} Einigung, ${st.Abbruch} Abbruch)`,fehl.slice(0,5).join(' | ')||null);
  pruef(!schutzFehl.length,`Geschützter Stammspieler: Abbruch beim ersten Gebot (${geschuetzt.size} Spieler)`,schutzFehl.slice(0,5).join(' | ')||null);
  pruef(mgJa>=mg*0.9,'Wer das Gegenangebot annimmt, einigt sich (mindestens 90 %; der Rest: Verein redet wegen der Beziehung nicht)',`${mgJa} von ${mg}`);}
{const eigen=W.ev('squad')(S.my).filter(p=>!p.leihe).slice(0,15),fehl=[],grenze=RTR.runden.verkauf;let n=0;
  for(const p of eigen){const amt=Math.max(100000,Math.round(F.value(p)/100000)*100000),o={pid:p.id,tid:L1[0].id,amt,max:Math.round(amt*1.1)};S.offers=[o];let ende=null;
    for(let i=1;i<=10&&!ende;i++){const r=F.gegenRunde(o,amt*3)||{};if(r.ok)ende={i,wie:'Einigung'};else if(!S.offers.includes(o))ende={i,wie:'Abbruch'};}
    n++;if(!ende||ende.i>grenze)fehl.push(`${p.n}: ${ende?ende.wie+' nach '+ende.i:'Schleife'}`);}
  S.offers=[];pruef(!fehl.length,`Verkauf mit zu hoher Gegenforderung endet nach höchstens ${grenze} Runden (${n} Spieler)`,fehl.slice(0,5).join(' | ')||null);}
{const fehl=[],grenze=RVT.runden;let n=0;const kandidaten=[...W.ev('squad')(S.my).filter(p=>!p.leihe).slice(0,10),...fremde.slice(0,10)];
  for(const p of kandidaten){ruhig();const Fo=F.gehaltForderung(p,true);let ende=null;
    for(let i=1;i<=10&&!ende;i++){const r=F.vertragRunde(p,S.my,{ct:2,sal:Math.max(1000,Math.round(Fo*0.3/1000)*1000),hg:0},Fo)||{};
      if(r.ok)ende={i,wie:'Einigung'};else{const v=S.vt&&S.vt[p.id];if(v&&v.pause>S.tag)ende={i,wie:'Abbruch'};}}
    n++;if(!ende||ende.i>grenze)fehl.push(`${p.n}: ${ende?ende.wie+' nach '+ende.i:'Schleife'}`);}
  ruhig();pruef(!fehl.length,`Vertragsgespräch mit zu wenig Gehalt endet nach höchstens ${grenze} Runden (${n} Spieler, eigene und fremde)`,fehl.slice(0,5).join(' | ')||null);}
console.log(`\n${((Date.now()-t0)/1000).toFixed(1)} s`);
console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
