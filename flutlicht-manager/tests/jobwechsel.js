// Jobwechsel (Prüfung KN, 16.12.2026, popolupo): Was am alten Verein hängt, bleibt dort oder verfällt. Aufruf: node tests/jobwechsel.js. Nur Node.js.
// Stand 16.12.2026: grün in Edge über die Node-Hülle (flutlicht-tools/nodehuelle.pl), unter Node selbst noch nicht gelaufen.
const {neueWelt}=require('./sim');
const probleme=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const SEED=4711;

// 1. Verein mit Amateur-Zweiter: Profi in der Zweiten, Jugend-Weiterverkauf, Leihe mit Kaufoption an den neuen Verein, offene Presse-Aussagen,
//    Transfersperren, Ultimatum des alten Vorstands, Fangespräch, Sponsorentag und Verlegung. Dann Wechsel zum Leihverein.
{const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S,ev=W.ev,squad=ev('squad'),zwDaten=ev('zwDaten'),zweiteEintrag=ev('zweiteEintrag');
  const A=S.teams.find(t=>t.lg===1&&zwDaten(t).zw&&!zweiteEintrag(t.id)),B=S.teams.find(t=>t.lg===1&&t.id!==(A&&A.id));
  if(!A||!B)pruef(false,'Jobwechsel: Verein mit Amateur-Zweiter gefunden',`${A&&A.name} / ${B&&B.name}`);
  else{S.my=A.id;S.mgr='T';F.setTarget();F.stufeAnwenden('normal');
    const jung=squad(A.id).filter(p=>!p.leihe&&p.age<=ev('RLE').zweiteBis).sort((a,b)=>a.age-b.age),p=jung[0],q=jung[1];
    p.ct=Math.max(p.ct,2);const zw=F.inDieZweite(p);const inZweiter=zw===null&&!!p.zwP&&(S.zw||[]).includes(p);
    S.jgAb=[{n:'Jugend X',w:1e6,s:S.season}];
    q.team=B.id;q.leihe={von:A.id,anteil:0.5,rolle:'rotation',rueckruf:false,option:3e6,start:0};
    const P=F.presseS();P.aussagen=[{s:S.season,tag:1,art:'rueckendeckung',pid:q.id,ok:0},{s:S.season,tag:1,art:'ankuendigung',gegner:B.id,ok:0},{s:S.season,tag:1,art:'ankuendigung',gegner:3,ok:1}];
    S.lzp={sperre:S.season,s:S.season,fehlt:5e5,geprueft:0};B.lzSperre=S.season;B.lzA=S.season;A.vor={v:10,u:3,n:2,ab:0};
    S.fanG=ev('absTag')(S.tag);S.sponsorTag=S.season;S.verlegt={[S.season]:2};
    S.fired=1;F.takeJob(B.id);
    const zurueck=p.team===A.id&&!p.zwP&&S.pl.includes(p)&&!(S.zw||[]).includes(p);
    const leihe=q.leihe&&q.leihe.option===0&&q.leihe.anteil===1;const c0=B.cash;F.leiheEnde();const optionFrei=B.cash===c0&&q.team===A.id&&!q.leihe;
    pruef(S.my===B.id&&inZweiter&&zurueck,'Jobwechsel: Profi aus der Zweiten gehört wieder dem alten Verein, statt zu verschwinden (Prüfung KN3)',`vorher in der Zweiten ${inZweiter} (${zw}), danach team ${p.team}, zwP ${p.zwP}`);
    pruef(S.jgAb.length===0,'Jobwechsel: Weiterverkaufsanteile der Jugend gehören dem alten Verein (Prüfung KN1)',JSON.stringify(S.jgAb));
    pruef(leihe&&optionFrei,'Jobwechsel: Leihe an den neuen Verein ohne stille Kaufoption, volles Gehalt (Prüfung KN2)',`Leihe ${leihe}, Kasse ${c0} → ${B.cash}, Spieler bei ${q.team}`);
    const au=F.presseS().aussagen;pruef(au.length===1&&au[0].ok===1,'Jobwechsel: offene Presse-Aussagen verfallen, erledigte bleiben (Prüfung KN4)',JSON.stringify(au));
    pruef(A.lzSperre>=S.season&&ev('transferSperre')()&&ev('kiTransferSperre')(A),'Jobwechsel: Transfersperre bleibt beim alten Verein, die des neuen gilt für dich (Prüfung KN5)',`alt ${A.lzSperre}, du ${JSON.stringify(S.lzp)}`);
    pruef(A.lzA===S.season&&S.lzp.s===S.season&&S.lzp.fehlt>0&&!S.lzp.geprueft&&B.lzA==null&&S.news.some(x=>/Auflage gemacht/.test(x.t)),'Jobwechsel: offene Lizenzauflage bleibt beim alten Verein, die des neuen gilt für dich (Prüfung KO2)',`alt lzA ${A.lzA}, du ${JSON.stringify(S.lzp)}`);
    pruef(A.vor&&A.vor.n===0&&A.vor.u==null,'Jobwechsel: alter Verein ohne altes Ultimatum (Prüfung KN6)',JSON.stringify(A.vor));
    pruef(S.fanG==null&&S.sponsorTag==null&&!(S.verlegt||{})[S.season],'Jobwechsel: Fangespräch, Sponsorentag und Verlegung beim neuen Verein frei (Prüfung KN7)',`${S.fanG} ${S.sponsorTag} ${JSON.stringify(S.verlegt)}`);}}

// 2. Verein mit simulierter Zweiter in der 3. Liga (Hoffenheim II, Stuttgart II): Profi dort geht beim Wechsel an den alten Verein zurück
{const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S,ev=W.ev,squad=ev('squad'),zweiteEintrag=ev('zweiteEintrag');
  const A=S.teams.find(t=>{const z=zweiteEintrag(t.id);return z&&ev('aktiv')(z);}),B=S.teams.find(t=>t.lg===2);
  if(!A)pruef(false,'Jobwechsel: Verein mit simulierter Zweiter gefunden');
  else{S.my=A.id;S.mgr='T';F.setTarget();F.stufeAnwenden('normal');const sim=zweiteEintrag(A.id);
    const p=squad(A.id).filter(x=>!x.leihe&&x.age<=ev('RLE').zweiteBis).sort((a,b)=>a.age-b.age)[0];p.ct=Math.max(p.ct,2);const zw=F.inDieZweite(p);const dort=zw===null&&p.team===sim.id&&!!p.zwP;
    S.fired=1;F.takeJob(B.id);
    pruef(dort&&p.team===A.id&&!p.zwP,'Jobwechsel: Profi aus der simulierten Zweiten gehört wieder dem alten Verein (Prüfung KN3)',`vorher bei ${sim.name} ${dort} (${zw}), danach team ${p.team}, zwP ${p.zwP}`);}}

// 3. Lizenzauflage nach dem 31. Mai (Prüfung KP1): Der Nachweis erledigt die Auflage des Computer-Vereins, ein Wechsel im Juni bringt keine alte Auflage mit
{const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S,ev=W.ev;const A=S.teams.find(t=>t.lg===1),B=S.teams.find(t=>t.lg===1&&t.id!==A.id);
  S.my=A.id;S.mgr='T';F.setTarget();F.stufeAnwenden('normal');B.lzA=S.season;F.kiLizenzPruefen(true);const erledigt=B.lzA==null;
  B.lzA=S.season;S.phase='sommer';{let d=0;while(ev('mmtt')(d)!=='06-15')d++;S.tag=d;}S.fired=1;F.takeJob(B.id);const L=S.lzp||{};
  pruef(erledigt&&!(L.s===S.season&&L.fehlt>0&&!L.geprueft)&&!S.news.some(x=>/Auflage gemacht/.test(x.t)),'Jobwechsel nach dem 31. Mai: keine erledigte Auflage für dich (Prüfung KP1)',`erledigt ${erledigt}, du ${JSON.stringify(S.lzp)}`);}

// 4. Saison endet vor dem 31. Mai (Wochenverschiebung, Prüfung KQ1): Ein Jobwechsel am 30. Mai übergibt offene Auflagen trotzdem
{const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S,ev=W.ev;const A=S.teams.find(t=>t.lg===1),B=S.teams.find(t=>t.lg===1&&t.id!==A.id);
  S.my=A.id;S.mgr='T';F.setTarget();F.stufeAnwenden('normal');let d=0;while(ev('mmtt')(d)!=='05-30')d++;S.tag=d;S.phase='end';
  S.lzp={s:S.season,fehlt:5e5,geprueft:0};B.lzA=S.season;S.fired=1;F.takeJob(B.id);
  pruef(A.lzA===S.season&&S.lzp&&S.lzp.s===S.season&&S.lzp.fehlt>0&&!S.lzp.geprueft,'Jobwechsel am 30. Mai nach Saisonende: offene Auflagen wandern trotzdem (Prüfung KQ1)',`alt ${A.lzA}, du ${JSON.stringify(S.lzp)}`);}

console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
