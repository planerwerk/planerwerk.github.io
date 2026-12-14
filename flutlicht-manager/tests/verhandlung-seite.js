// Lebendigere Verhandlung mit dem Verein, Teil im Browser (K35l W5l8, Test 8 N195). Läuft in der Seite: await pg.evaluate(require('./verhandlung-seite')). Liefert {log, probleme}.
// 1. Der Sportchef begründet seine Forderung (Rolle, Vertrag, Alter, Liste), die Bausteine Bonus, Tausch und Weiterverkauf stehen im Gespräch.
// 2. Ein Gebot mit Bausteinen: Der Satz nennt, was sie zählen und welche feste Ablöse das heißt; unter dem Regler steht, was der Verein anrechnet.
// 3. Dasselbe Gebot noch einmal: „Sie bewegen sich ja gar nicht“, Geduld weniger, das Gesicht wird ärgerlicher; beim dritten Mal ist Schluss.
// 4. Einigung mit Bonus und Weiterverkauf, Vertrag in der Spielerkarte, Abschluss: Am Spieler hängt die Klausel für den Verkäufer.
//    Verkaufst du ihn weiter, bekommt der Verkäufer seinen Anteil (Kasse und Buchung „Transfers: Weiterverkauf“).
// 5. Spieler aus dem Ausland: keine Bausteine. Die ganze Spielerkarte hat das Kästchen für den Weiterverkauf.
// 6. Prüfung JH5: Gespräch schließen und wieder öffnen: Der Regler steht über dem letzten Gebot, „Bieten“ ohne Verschieben ist kein Stillstand.
// 7. Prüfung JH4: Mit einem Tauschspieler reicht der Regler unter die halbe Forderung.
// 8. Prüfung JH3, JH6, JI1, JI2: Der Stammspielerschutz bleibt, wenn sich beim Verein Spieler verletzen oder müde und außer Form sind; eine Einigung gilt trotzdem;
//    ein geschützter Ergänzungs- oder Rotationsspieler ist auch nicht auszuleihen, und seine Karte bietet es nicht an.
// 9. Prüfung JI3: Ist die Forderung seit dem letzten Gebot gesunken, steht der Regler nach neuem Öffnen nicht über der Forderung.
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
    // 6
    const schon=()=>[p.id,q.id].concat(S.verh?Object.keys(S.verh).map(Number):[]);
    {const e=kandidat(schon());if(e){trAngebot(e.id);await w(30);const Fe=forderung(e),fe=Math.round(Fe*0.92/RM.runden)*RM.runden;setz(fe,0,0);trBieten();await w(20);
      const ve=verhandlungVon(e);if(ve&&ve.r===1&&!(TG&&TG.erg)){TG=null;closeOv();trAngebot(e.id);await w(30);const start=+el('tg-fee').value;
        pruef(start>ve.letzt,`Nach neuem Öffnen steht der Regler auf ${fmt(start)}, das letzte Gebot war ${fmt(ve.letzt)}`);const g0=ve.g;trBieten();await w(20);
        pruef(!/bewegen sich ja gar nicht/.test(satz())&&!(ve.g<g0&&!(TG&&TG.erg)),`Nach neuem Öffnen ist „Bieten“ ohne Verschieben Stillstand: „${satz()}“`);}
      else L.push('Erstes Gebot für die Probe JH5 schon angenommen, Probe übersprungen');TG=null;closeOv();}}
    // 7
    {const f=kandidat(schon());if(f){trAngebot(f.id);await w(30);const sel=el('tausch'),opt=sel?[...sel.options].filter(o=>o.value):[];
      if(opt.length){const bester=opt.map(o=>[o.value,tauschWert(PIX.get(+o.value),f.team)]).sort((a,b)=>b[1]-a[1])[0];sel.value=bester[0];sel.dispatchEvent(new Event('change',{bubbles:true}));await w(10);
        const halb=Math.round(forderung(f)*0.5/RM.runden)*RM.runden,mn=+el('tg-fee').min;
        pruef(bester[1]<RM.runden||mn<halb,`Mit Tausch (zählt ${fmt(bester[1])}) beginnt der Regler bei ${fmt(mn)}, also bei der halben Forderung ${fmt(halb)}`);}
      else L.push('Kein Tauschspieler für die Probe JH4');TG=null;closeOv();}}
    // 8
    {const gross=S.teams.filter(t=>aktiv(t)&&t.id!==S.my&&t.id<AV0&&t.rep-myT().rep>=RTR.stammSchutz.abstand).sort((a,b)=>b.rep-a.rep)[0];
      if(gross){const kad=squad(gross.id),vor=kad.map(stammGeschuetzt),inj=kad.map(x=>x.inj),weg=kad.filter(stammGeschuetzt).slice(0,3);
        const zu=kad.map(x=>[x.fit,x.form,x.sp]);
        try{weg.forEach(x=>{x.inj=30;});const nach=kad.map(stammGeschuetzt),anders=kad.filter((x,i)=>vor[i]!==nach[i]);
          pruef(!anders.length,`Nach drei Verletzten bei ${gross.name} ändert sich der Schutz für ${anders.map(x=>x.n).join(', ')}`);
          kad.forEach((x,i)=>{x.inj=inj[i];if(vor[i]){x.fit=55;x.form=2;x.sp=10;}});const muede=kad.map(stammGeschuetzt),anders2=kad.filter((x,i)=>vor[i]!==muede[i]);
          pruef(!anders2.length,`Müde und außer Form: bei ${gross.name} ändert sich der Schutz für ${anders2.map(x=>x.n).join(', ')}`);}
        finally{kad.forEach((x,i)=>{x.inj=inj[i];[x.fit,x.form,x.sp]=zu[i];});}
        const s=kad.find(stammGeschuetzt);if(s){pruef(ausleihenGrund(s),`${s.n} ist „zu keinem Preis“ zu haben, aber ausleihbar`);
          const neu=!(S.verh&&S.verh[s.id]),vs=verhandlung(s),e0=vs.einig;vs.einig={fee:1,bis:S.tag+5};pruef(!stammGeschuetzt(s),`Einigung über ${s.n} gilt nicht mehr, weil er Stammspieler ist`);
          if(neu)delete S.verh[s.id];else vs.einig=e0;}}
      else L.push('Kein Verein mit deutlich mehr Ansehen für die Probe JH3');
      const r=S.pl.find(x=>stammGeschuetzt(x)&&RLE.holenRollen.includes(kaderRolle(x))&&!x.wech&&!istLeihe(x));
      if(r){if(fensterOffen())pruef(/auch nicht leihweise/.test(ausleihenGrund(r)||''),`${r.n} (${kaderRolle(r)}) ist geschützt, aber ausleihbar: „${ausleihenGrund(r)}“`);
        pruef(!/würde ihn bis zum Saisonende abgeben/.test(leiheKarte(r)),`Karte von ${r.n} bietet „Ausleihen“ an, obwohl er zu keinem Preis zu haben ist`);}
      else L.push('Kein geschützter Ergänzungs- oder Rotationsspieler für die Probe JI2');}
    // 9
    {const h=kandidat(schon());if(h){ /* kandidat nimmt nur Spieler ohne Verhandlung (Prüfung JK5) */trAngebot(h.id);await w(30);const Fh=forderung(h),st=RM.runden||25000;setz(Math.round(Fh*0.92/st)*st,0,0);trBieten();await w(20);
      const vh=verhandlungVon(h);if(vh&&vh.r===1&&!(TG&&TG.erg)){TG=null;closeOv();vh.letzt=Math.round(forderung(h)*1.3/st)*st;trAngebot(h.id);await w(30);
        const start=+el('tg-fee').value,Fn=forderung(h);pruef(start<=Math.ceil(Fn/st)*st,`Forderung ${fmt(Fn)}, letztes Gebot ${fmt(vh.letzt)}: Regler startet bei ${fmt(start)}, über der Forderung`);}
      else L.push(vh?'Erstes Gebot für die Probe JI3 schon angenommen, Probe übersprungen':'Keine Verhandlung für die Probe JI3 entstanden, Probe übersprungen');
      TG=null;closeOv();if(S.verh)delete S.verh[h.id];}}
    // 5. Ausland: keine Bausteine; ganze Spielerkarte mit Kästchen
    const a=S.ausland&&S.ausland.pl.find(x=>!x.wech&&gehaltMitInteresse(x,wechselInteresse(x))!=null&&!trKaufHindernis(x));
    if(a){trAngebot(a.id);await w(30);pruef(!document.querySelector('#ov .tg-bausteine'),'Ausland: Bausteine im Gespräch, die es dort nicht gibt');closeOv();TG=null;}
    const k=kandidat([p.id,q.id]);if(k){openP(k.id);await w(30);pruef(!!document.querySelector('#ov #wv'),'Ganze Spielerkarte ohne Kästchen für den Weiterverkauf');closeOv();}
    L.push(`Gespräch über ${p.n} (${von.name}): „${s1.slice(0,90)}…“, dann „${s2.slice(0,40)}…“, Geduld ${g1} → ${g2}`);
  }finally{TG=null;closeOv();myT().cash=kasse0;}
  return{log:L,probleme:P};};
