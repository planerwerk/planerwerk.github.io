// Lebendigere Verhandlung mit dem Verein, Teil im Browser (K35l W5l8, Test 8 N195). Läuft in der Seite: await pg.evaluate(require('./verhandlung-seite')). Liefert {log, probleme}.
// 1. Der Sportchef begründet seine Forderung (Rolle, Vertrag, Alter, Liste), die Bausteine Bonus, Tausch und Weiterverkauf stehen im Gespräch.
// 2. Ein Gebot mit Bausteinen: Der Satz nennt, was sie zählen und welche feste Ablöse das heißt; unter dem Regler steht, was der Verein anrechnet.
// 3. Dasselbe Gebot noch einmal: „Sie bewegen sich ja gar nicht“, Geduld weniger, das Gesicht wird ärgerlicher; beim dritten Mal ist Schluss.
// 4. Einigung mit Bonus und Weiterverkauf, Vertrag in der Spielerkarte, Abschluss: Am Spieler hängt die Klausel für den Verkäufer.
//    Verkaufst du ihn weiter, bekommt der Verkäufer seinen Anteil (Kasse und Buchung „Transfers: Weiterverkauf“).
// 5. Spieler aus dem Ausland: keine Bausteine. Die ganze Spielerkarte hat das Kästchen für den Weiterverkauf.
module.exports=async()=>{
  const P=[],L=[],w=ms=>new Promise(r=>setTimeout(r,ms)),note=t=>{if(!P.includes(t))P.push(t);},pruef=(ok,t)=>{if(!ok)note(t);};
  const el=id=>document.getElementById(id),satz=()=>((document.querySelector('#ov .zg-sagt')||{}).textContent||''),geduld=()=>document.querySelectorAll('#ov .zg-geduld i.an').length;
  const GRUND=/Stammspieler|Schlüsselspieler|Vertrag bis|Vertrag läuft aus|Liste|wird noch besser|zum Zug|spielt oft|unserer Besten/;
  const kandidat=(ausser=[])=>S.pl.filter(q=>q.team>=0&&q.team<AV0&&q.team!==S.my&&!ausser.includes(q.id)&&aktiv(S.teams[q.team])&&!q.list&&!q.wech&&!istLeihe(q)&&q.ct>1&&!q.wvb&&!stammGeschuetzt(q)
    &&!unverkaeuflichKI(q)&&forderung(q)>1.5e6&&forderung(q)<transferBudget(myT())*0.6&&gehaltMitInteresse(q,wechselInteresse(q))!=null&&!trKaufHindernis(q)).sort((a,b)=>forderung(b)-forderung(a))[0];
  const setz=(fee,bonus,wv)=>{el('tg-fee').value=fee;if(el('bonus'))el('bonus').value=bonus;if(el('wv'))el('wv').checked=!!wv;};
  const kasse0=myT().cash;myT().cash=Math.max(myT().cash,6e7); /* genug Geld für den ganzen Ablauf */
  try{
    tab('transfer');await w(30);
    // 1 bis 3
    const p=kandidat();if(!p){note('Kein passender Spieler für das Gespräch');return{log:L,probleme:P};}
    const von=S.teams[p.team];trAngebot(p.id);await w(30);
    pruef(GRUND.test(satz()),`Erster Satz ohne Begründung: „${satz()}“`);
    pruef(['bonus','bonusArt','tausch','wv'].every(el),`Bausteine fehlen im Gespräch: ${['bonus','bonusArt','tausch','wv'].filter(x=>!el(x)).join(', ')}`);
    const F=forderung(p),fe=Math.round(F*0.66/RM.runden)*RM.runden,bo=Math.round(fe*0.2/1e5)/10;
    setz(fe,bo,1);trGebotAnzeigen();pruef(/Für den Verein zählt/.test((el('tg-rest')||{}).textContent||''),'Unter dem Regler steht nicht, was der Verein anrechnet');
    trBieten();await w(20);const s1=satz(),g1=geduld(),l1=TG&&TG.laune;
    pruef(/Bausteinen/.test(s1)&&/feste Ablöse/.test(s1),`Gegenangebot nennt die Bausteine nicht: „${s1}“`);
    pruef(TG&&TG.bau&&TG.bau.wv&&+TG.bau.bonus===bo&&el('wv')&&el('wv').checked&&+el('bonus').value===bo,'Bausteine bleiben nach dem Gebot nicht stehen');
    setz(fe,bo,1);trBieten();await w(20);const s2=satz(),g2=geduld(),l2=TG&&TG.laune;
    pruef(/bewegen sich ja gar nicht/.test(s2),`Dasselbe Gebot noch einmal ohne Reaktion: „${s2}“`);
    pruef(g2<g1,`Geduld sinkt beim gleichen Gebot nicht (${g1} → ${g2})`);pruef(l2<l1,`Gesicht wird beim gleichen Gebot nicht ärgerlicher (${l1} → ${l2})`);
    setz(fe,bo,1);trBieten();await w(20);
    pruef(TG&&TG.erg&&TG.erg.art==='aus'&&/hat genug/.test(TG.erg.titel),`Nach dem dritten gleichen Gebot kein Abbruch (${TG&&TG.erg?TG.erg.titel:'offen'})`);
    closeOv();TG=null;
    // 4. Einigung mit Bonus und Weiterverkauf, Abschluss, Weiterverkauf
    const q=kandidat([p.id]);if(!q){note('Kein zweiter Spieler für die Einigung');return{log:L,probleme:P};}
    const vq=S.teams[q.team];trAngebot(q.id);await w(30);
    const Fq=forderung(q),bq=Math.round(Fq*0.2/1e5)/10,fq=Math.round(Fq/RM.runden)*RM.runden;
    setz(fq,bq,1);trBieten();await w(20);
    const ein=verhandlungVon(q)&&verhandlungVon(q).einig,erg=TG&&TG.erg;
    if(erg&&erg.art==='konkurrenz'){L.push('Bieterwettstreit bei der Einigung, Abschluss übersprungen');}
    else{pruef(ein&&ein.wv===1&&ein.bonus&&ein.bonus.b>0,`Einigung merkt Bonus und Weiterverkauf nicht (${JSON.stringify(ein)})`);
      const fakten=[...document.querySelectorAll('#ov .facts .lbl')].map(x=>x.textContent);pruef(fakten.includes('Bonus')&&fakten.includes('Weiterverkauf'),`Ergebnis ohne Bonus oder Weiterverkauf: ${fakten.join(', ')}`);
      trVertragZeigen(q.id);await w(30);pruef(/am Weiterverkauf/.test((document.getElementById('ov')||{}).textContent||''),'Spielerkarte nennt den Weiterverkauf der Einigung nicht');
      for(let i=0;i<4&&q.team!==S.my;i++){offer(q.id);await w(20);}
      pruef(q.team===S.my,`Kauf nicht abgeschlossen: ${(el('msg')||{}).textContent||'ohne Meldung'}`);
      pruef(q.wvb&&q.wvb.tid===vq.id&&q.wvb.von===S.my&&q.wvb.anteil===RTR.weiterverkauf.anteil,`Klausel fehlt am Spieler (${JSON.stringify(q.wvb)})`);
      pruef((S.boni||[]).some(x=>x.pid===q.id&&x.tid===vq.id),'Bonus nicht vereinbart');closeOv();
      if(q.team===S.my){const b=S.teams.find(t=>t.id!==S.my&&t.id!==vq.id&&aktiv(t)&&t.lg===1&&!kiTransferSperre(t)),amt=5e6,kv=vq.cash,f0=S.fin['Transfers: Weiterverkauf']||0;
        const o={pid:q.id,tid:b.id,amt,max:amt,bis:S.tag+7};S.offers.push(o);verkaufAbschluss(o);const teil=Math.round(amt*RTR.weiterverkauf.anteil/1000)*1000;
        pruef(q.team===b.id||(q.wech&&q.wech.nach===b.id),'Weiterverkauf nicht abgeschlossen');
        pruef((S.fin['Transfers: Weiterverkauf']||0)-f0===-teil&&vq.cash-kv===teil&&!q.wvb,`Weiterverkauf zahlt nicht ${fmt(teil)} an ${vq.name} (Buchung ${(S.fin['Transfers: Weiterverkauf']||0)-f0}, Kasse ${vq.cash-kv})`);
        L.push(`Einigung mit ${vq.name} über ${q.n} mit Bonus und Weiterverkauf, abgeschlossen, weiterverkauft an ${b.name}: ${fmt(teil)} an ${vq.name}`);}}
    TG=null;closeOv();
    // Doppelklick auf „🤝 Bieten“ wie mit der Maus (zweiter Klick mit detail 2 an derselben Stelle, nach dem Neuzeichnen): nur ein Gebot
    {const d=kandidat([p.id,q.id]);if(d){trAngebot(d.id);await w(30);const b1=document.querySelector('#ov .zg-knoepfe .go'),r=b1.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      b1.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:x,clientY:y}));await w(20);
      const b2=document.querySelector('#ov .zg-knoepfe .go'); /* derselbe Knopf neu gezeichnet; steht er wegen eines längeren Satzes tiefer, verfehlt ihn die Maus ohnehin */if(b2)b2.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:2,clientX:x,clientY:y}));await w(20);
      const vd=verhandlungVon(d);pruef(vd&&vd.r===1,`Doppelklick auf „Bieten“ gibt ${vd?vd.r:0} Gebote ab statt einem`);TG=null;closeOv();}}
    // 5. Ausland: keine Bausteine; ganze Spielerkarte mit Kästchen
    const a=S.ausland&&S.ausland.pl.find(x=>!x.wech&&gehaltMitInteresse(x,wechselInteresse(x))!=null&&!trKaufHindernis(x));
    if(a){trAngebot(a.id);await w(30);pruef(!document.querySelector('#ov .tg-bausteine'),'Ausland: Bausteine im Gespräch, die es dort nicht gibt');closeOv();TG=null;}
    const k=kandidat([p.id,q.id]);if(k){openP(k.id);await w(30);pruef(!!document.querySelector('#ov #wv'),'Ganze Spielerkarte ohne Kästchen für den Weiterverkauf');closeOv();}
    L.push(`Gespräch über ${p.n} (${von.name}): „${s1.slice(0,90)}…“, dann „${s2.slice(0,40)}…“, Geduld ${g1} → ${g2}`);
  }finally{TG=null;closeOv();myT().cash=kasse0;}
  return{log:L,probleme:P};};
