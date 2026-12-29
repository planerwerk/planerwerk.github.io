// Lebensgeschichte des Trainers (K45): Lebenslauf fest aus dem Spielstand, Haustier mit Einzug, Kosten, Ruhe beim Protest, Abschied, Trauer und Tierheim,
// Lebenskarten je Karriere höchstens einmal und mit Abstand, Seltenheit im Katalog. Aufruf: node tests/leben.js. Nur Node.js.
const {neueWelt}=require('./sim');
const probleme=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
function welt(seed){const {W,F}=neueWelt();F.ov=()=>{};F.konfetti=()=>{};F.buildWorld(seed||4711);const S=W.S;S.my=6;S.mgr='Test';F.setTarget();F.sponsOffers();S.lineup=F.bestXI(6,W.ev('myT()').form);return{W,F,S,ev:W.ev};}

// 1. Lebenslauf: fest aus dem Spielstand, gespeichert, ohne Lücken; anderer Seed, anderer Lauf
{const a=welt(4711),b=welt(4711),c=welt(99),la=a.F.lebenslauf(),lb=b.F.lebenslauf(),lc=c.F.lebenslauf(),t=a.ev('lebenText')(la);
  pruef(JSON.stringify(la)===JSON.stringify(lb)&&!!a.S.leben.lauf,'Lebenslauf: gleicher Seed, gleicher Lauf, im Spielstand',t);
  pruef(!/undefined|null|NaN/.test(t)&&JSON.stringify(la)!==JSON.stringify(lc),'Lebenslauf: Text vollständig, anderer Seed ergibt einen anderen Lauf',c.ev('lebenText')(lc));}

// 2. Haustier aus dem Tierheim: Gebühr vom Privatkonto, laufende Kosten, Szene und Karte im Zuhause, Lebensdauer im Rahmen
{const {F,S,ev}=welt(),A=ev('RKR').leben.tier.arten,k0=S.privat?S.privat.konto:ev('privatS()').konto,l0=ev('zhLaufend()');
  F.lebenTierNehmen('hund');const T=ev('lebenTier()'),jahre=T?(T.bis-T.ein)/365:0;
  pruef(!!T&&ev('privatS()').konto===k0-A.hund.preis&&ev('zhLaufend()')===l0+A.hund.monat,'Tierheim: Hund zieht ein, Gebühr und laufende Kosten',T&&`${T.name}, ${T.alter} Jahre, lebt noch ${jahre.toFixed(1)} Jahre`);
  pruef(jahre>=A.hund.jahre[0]&&jahre<A.hund.jahre[1]+1&&T.alter>=A.hund.alter[0]&&T.alter<=A.hund.alter[1],'Tierheim: Alter und Lebensdauer im Rahmen der Regeln');
  const h=F.zuhauseAnsicht();pruef(h.includes(T.name)&&h.includes(A.hund.s)&&h.includes('Über dich')&&!h.includes('id="zh-tierheim"'),'Zuhause: Lebenslauf und Hund sichtbar, kein Tierheim-Knopf mit Tier');
  F.lebenTierNehmen('katze');pruef(ev('lebenTier()').k==='hund','Tierheim: kein zweites Tier gleichzeitig');

// 3. Ruhe beim Protest: mit Tier etwa jeder dritte, ohne Tier und in der Trauer nie
  let ruhig=0;for(let n=1;n<=400;n++)if(F.lebenRuhig(n))ruhig++;const anteil=ruhig/400,soll=ev('RKR').leben.tier.ruhig;
  pruef(Math.abs(anteil-soll)<0.08,'Protest: mit Tier bleibst du manchmal ruhig',`${(anteil*100).toFixed(0)} % (Regel ${soll*100} %)`);
  pruef(ev('lebenProtestFaktor')()===1,'Protest: ohne Trauer kein Aufschlag');

// 4. Abschied: Auslöser erst zur Zeit, dann Karte mit Meldung, Trauer, Zusammenhalt; danach Ruhe weg, Aufschlag beim Protest, Satz im Zuhause
  pruef(!ev('AUSLOESER').tierAbschied(),'Abschied: nicht vor der Zeit');
  T.bis=ev('absTag(S.tag)');const b=ev('AUSLOESER').tierAbschied(),c=ev('karteVon')('tierAbschied'),zh0=ev('myT()').zh,n0=S.news.length;
  pruef(!!b&&b.name===T.name,'Abschied: Auslöser am Tag',b&&JSON.stringify(b));
  F.kartenZeigen(c,b,S.tag,false,false);const meld=S.news[0]&&S.news[0].t||'';
  pruef(!ev('lebenTier()')&&ev('lebenTrauer')()&&S.leben.tote.length===1&&meld.includes(T.name)&&!/\{b:/.test(meld)&&S.news.length>n0,'Abschied: Meldung mit Namen, Tier fort, Trauer beginnt',meld.slice(0,90)+' …');
  pruef(ev('lebenProtestFaktor')()>1&&!F.lebenRuhig(1)&&F.lebenTrauerSatz().includes(T.name),'Trauer: Protest teurer, keine Ruhe, Satz im Zuhause',F.lebenTrauerSatz());
  pruef(ev('zhLaufend()')===l0,'Abschied: keine laufenden Kosten mehr');
  pruef(!ev('AUSLOESER').tierheimRuft(),'Tierheim fragt nicht sofort');
  S.leben.trauer=ev('absTag(S.tag)');S.leben.tote[0].tot-=ev('RKR').leben.tier.neuNachTagen;const r=ev('AUSLOESER').tierheimRuft();
  pruef(!!r&&r.k==='hund','Tierheim fragt nach neuNachTagen',r&&JSON.stringify(r));
  const t2=ev('karteVon')('tierheimRuft');F.kartenEntscheiden({id:'tierheimRuft',tag:S.tag,s:S.season,b:r,text:''},0,false);
  pruef(!!ev('lebenTier()')&&ev('lebenTier()').name!=null&&!!t2,'Tierheim: neuer Hund nach Zusage',ev('lebenTier()')&&ev('lebenTier()').name);}

// 5. Lebenskarten: Abstand und einmal je Karriere über die Wochenlogik (Würfel erzwungen)
{const {F,S,W,ev}=welt();S.leben={tote:[],start:S.season-5};F.lebenslauf();const K=ev('karten()'),A=ev('AUSLOESER');
  pruef(!!A.heimatJubilaeum()&&!!A.jugendtrainer()&&!!A.klassentreffen(),'Lebenskarten: Auslöser nach einigen Jahren bereit');
  const kt=ev('karteVon')('klassentreffen'),zahl=()=>S.news.filter(n=>/^Klassentreffen/.test(n.t||'')).length;kt.chance=1; /* Würfel erzwungen */
  F.kartenWoche(S.tag);const da=K.einmal.klassentreffen===1,frei=ev('lebenFrei')();
  pruef(da&&!frei&&!A.heimatJubilaeum(),'Lebenskarten: nach einer Karte Abstand zur nächsten',`zuletzt ${S.leben.zuletzt}`);
  S.leben.zuletzt-=ev('RKR').leben.abstandTage;const n0=zahl();F.kartenWoche(S.tag+7);
  pruef(n0===1&&zahl()===n0,'Lebenskarten: dieselbe Karte kommt kein zweites Mal');
  delete kt.chance;}

// 6. Seltenheit: jede Lebenskarte ohne eigenen Anlass höchstens „selten“, Erwartung je 20 Saisons klein (K45 §6)
{const {ev}=welt(),K=ev('KARTEN').filter(c=>c.bereich==='K45'),ch=ev('kartenChance'),RK=ev('RKT');
  const ohne=K.filter(c=>c.chance==null),max=Math.max(...ohne.map(ch)),erw=ohne.reduce((s,c)=>s+ch(c),0)*RK.wochenJeSaison*20;
  pruef(ohne.every(c=>c.einmal)&&max<=1/(RK.seltenheit.selten*RK.wochenJeSaison)+1e-12,'Seltenheit: Lebenskarten selten und einmal je Karriere',`${K.length} Karten, höchstens ${max.toFixed(5)} je Woche`);
  pruef(erw<2,'Seltenheit: höchstens etwa eine bis zwei Lebenskarten in 20 Saisons (ohne Haustier, vor Bedingungen und Abstand)',erw.toFixed(2));}

console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
