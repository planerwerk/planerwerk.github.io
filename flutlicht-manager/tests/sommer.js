// Sommerpause und Vorbereitung (K12a §10): Halte im Sommer, Kondition beim Auftakt und zum ersten Pflichtspiel, Urlaubswahl mit Saisonbelastung.
// Spielt eine Saison mit festem Seed bis zum Saisonende und dann den Sommer mit verschiedenen Urlaubslängen. Aufruf: node tests/sommer.js [Seed=5]. Nur Node.js.
const {neueWelt}=require('./sim');
const SEED=+(process.argv[2]||5),VEREIN=6,probleme=[],t0=Date.now();
const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const f1=x=>x.toFixed(1);
// Ein Lauf: Saison spielen, kurz vor dem Ende die Urlaubslänge setzen (optional die Saisonbelastung), dann Sommer bis zum ersten Ligaspiel der neuen Saison
function lauf(wochen,belastung){const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S;S.my=VEREIN;S.mgr='T';F.setTarget();F.sponsOffers();F.sponsorWaehlen(0);S.lineup=F.bestXI(VEREIN,W.ev('myT()').form);
  const T=S.teams[VEREIN],kader=()=>S.pl.filter(p=>p.team===VEREIN),mittel=f=>{const q=kader();return q.reduce((a,p)=>a+f(p),0)/q.length;},stamm=()=>kader().sort((a,b)=>b.apps-a.apps).slice(0,14);
  let k=0,halte=null,erg={};W.ev('setUrlaub')(wochen);
  while(k<3000){k++;
    if(S.phase==='play'&&S.season===2026&&belastung&&!erg.gesetzt&&S.tag>=S.plan.ende-70){stamm().forEach(p=>{p.sb=belastung;});erg.gesetzt=true;}
    if(S.phase==='end'){F.sommerpause();halte=0;continue;}
    if(W.ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);F.weiter();if(S.fired)S.fired=0;if(halte!=null)halte++;
    if(S.season===2027&&S.phase==='play'&&S.tag===W.ev('auftaktTag')(T)&&erg.auftakt==null){erg.auftakt=mittel(p=>p.ko);erg.halte=halte;erg.sb=stamm().reduce((a,p)=>a+(p.sb||0),0)/14;}
    if(S.season===2027&&S.phase==='play'&&S.res[T.lg].length>0&&erg.erstes==null)erg.erstes=mittel(p=>p.ko);
    if(S.season===2027&&S.phase==='play'&&S.res[T.lg].filter(r=>r[0]===VEREIN||r[1]===VEREIN).length>=10){erg.erholung=stamm().reduce((a,p)=>a+W.ev('belastungErholung')(p),0)/14;break;}}
  return erg;}
const drei=lauf(3);
pruef(drei.halte<=5,'Halte im Sommer: vom Saisonende bis zum Trainingsauftakt höchstens 5',drei.halte);
pruef(drei.auftakt>=65&&drei.auftakt<=75,'Kondition beim Auftakt nach 3 Wochen Urlaub und Laufplan: 65–75',f1(drei.auftakt));
pruef(drei.erstes>=80&&drei.erstes<=88,'Kondition zum ersten Ligaspiel nach der Vorbereitung: 80–88',f1(drei.erstes));
// Urlaubswahl: belastete Stammspieler (Saisonbelastung 90) erholen sich nach 2 Wochen Urlaub im Herbst langsamer als nach 4. Kurzer Urlaub bringt mehr Kondition zum Auftakt.
const zweiB=lauf(2,90),vierB=lauf(4,90);
pruef(zweiB.sb>vierB.sb+10,'Urlaubswahl: nach 2 Wochen Urlaub tragen belastete Stammspieler deutlich mehr Saisonbelastung in die neue Saison',`${f1(zweiB.sb)} gegen ${f1(vierB.sb)}`);
pruef(zweiB.erholung<vierB.erholung,'Urlaubswahl: nach 10 Ligaspielen erholen sie sich nach 2 Wochen Urlaub langsamer als nach 4',`Erholung ×${zweiB.erholung.toFixed(3)} gegen ×${vierB.erholung.toFixed(3)}`);
pruef(zweiB.auftakt>vierB.auftakt,'Urlaubswahl: kurzer Urlaub bringt mehr Kondition zum Auftakt',`${f1(zweiB.auftakt)} gegen ${f1(vierB.auftakt)}`);
// Saisonwechsel (Fuzz-Lauf 14.12.): Ein Angebot mit Frist 30. Juni ist am 1. Juli weg. Vorher lief der erste Tag der Saison ohne die tägliche Bereinigung,
// es stand bis zum 2. Juli in der Liste und ließ sich noch annehmen. Dazu Prüfung JS1: „Trainingsauftakt eine Woche früher“ (−7) lag 2027 vor dem 1. Juli
// und kam nie; die Mannschaft blieb ohne Auftakt und Leistungstest. Jetzt kommt er frühestens am 2. Juli.
// Prüfung JT1, JT2: 2027 läuft der Urlaub bis zum 4. Juli (über den Termin), der Auftakt kommt danach. Danach wird er auf „später“ verlegt:
// kein zweiter Auftakt, ein Leistungstest am Tag nach dem tatsächlichen Auftakt (vorher auch einer mitten im Urlaub).
// Prüfung JU1, JU3: Ein Stand ohne auftaktAm (von vor JS) wird beim Laden still umgestellt; ein festhängender Verein bekommt seinen Auftakt nachgetragen.
{const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S;S.my=VEREIN;S.mgr='T';F.setTarget();F.sponsOffers();F.sponsorWaehlen(0);S.lineup=F.bestXI(VEREIN,W.ev('myT()').form);
  S.sommer=Object.assign({},S.sommer,{versatz:-7});let k=0,gesetzt=null,da=null,alt=null,verlegt=null,am26=null,ue=null,ln=null,lnGleich=null;const halte=[],relUrlaub=[];
  // Prüfung JW3: Ein angesetztes Testspiel vor dem neuen Termin verhindert das Verlegen des Auftakts nach hinten
  const tsTest={id:-99,tag:3,gegner:S.teams.find(x=>x.id!==VEREIN&&x.lg===2).id,heim:true,stand:'zugesagt'};S.testspiele=(S.testspiele||[]).concat([tsTest]);W.ev('setAuftakt')(7);const gesperrt=S.sommer.versatz===-7;
  tsTest.stand='abgesagt';W.ev('setAuftakt')(7);const frei=S.sommer.versatz===7;S.testspiele=S.testspiele.filter(x=>x!==tsTest);S.sommer=Object.assign({},S.sommer,{versatz:-7});
  pruef(gesperrt&&frei,'Testspiel vor dem neuen Termin: Auftakt lässt sich nicht dahinter verlegen, nach der Absage schon (Prüfung JW3)',`gesperrt ${gesperrt}, nach Absage verlegt ${frei}`);
  // Prüfung JX1, JX3: Der Hinweis nennt die Grenze (eine Absage gibt es nicht), mit bestehendem Konflikt geht früher, die Automatik legt den Auftakt nicht dahinter
  {W.ev('toast=function(m){(globalThis.__tl=globalThis.__tl||[]).push(String(m));}');const P=S.plan.trainingsauftakt,ts2={id:-98,tag:P-1,gegner:tsTest.gegner,heim:true,stand:'zugesagt'};S.testspiele=S.testspiele.concat([ts2]);
    W.ev('setAuftakt')(7);const tl=W.ev('globalThis.__tl')||[],satz=tl[tl.length-1]||'',gesperrt2=S.sommer.versatz===-7;
    S.sommer=Object.assign({},S.sommer,{versatz:7});W.ev('setAuftakt')(0);const frueher=S.sommer.versatz===0;S.sommer=Object.assign({},S.sommer,{versatz:-7});
    const lz=S.lizenz;if(!lz)W.ev('lizenzStart')(false); /* ohne Lernstufen: alles frei, Automatik schaltbar */let auto='ohne Automatik';if(W.ev('bereich')('sommer').auto){W.ev('lizenzAuto')('sommer',true);auto=S.lizenz.auto.sommer?'an':'gesperrt';delete S.lizenz.auto.sommer;}if(!lz)delete S.lizenz;
    S.testspiele=S.testspiele.filter(x=>x!==ts2);W.ev('toast=function(){}');
    pruef(gesperrt2&&/Testspiel/.test(satz)&&!/absag/i.test(satz)&&frueher&&auto==='gesperrt','Testspiel vor dem Standardtermin: Hinweis ohne Absage, früher geht trotz Konflikt, Automatik nicht dahinter (Prüfung JX1, JX3)',`gesperrt ${gesperrt2}, „${satz}“, früher ${frueher}, Automatik ${auto}`);}
  // Prüfung JY4, JZ2: Automatik an, „später“ von früher gespeichert. Die Karte zeigt mit Automatik Standard. Ein Klick darauf schaltet die Automatik ab (darf);
  // danach gilt, was die Karte zeigte: Der Auftakt bleibt, mit Testspiel dazwischen ohne Ablehnung, ohne Testspiel ohne stille Verschiebung um eine Woche
  {const lz=S.lizenz,sv=S.sommer;if(!lz)W.ev('lizenzStart')(false);const P=S.plan.trainingsauftakt,ts3={id:-97,tag:P+3,gegner:tsTest.gegner,heim:true,stand:'zugesagt'},erg=[];let ok='ohne Automatik';
    if(W.ev('bereich')('sommer').auto){W.ev('toast=function(m){(globalThis.__tl=globalThis.__tl||[]).push(String(m));}');const autoAlt=JSON.stringify(S.lizenz.auto),luAlt=S.lineup;
      for(const mitTs of [true,false]){S.lizenz.auto.sommer=1;S.sommer=Object.assign({},sv,{versatz:7});if(mitTs)S.testspiele=S.testspiele.concat([ts3]);const a0=W.ev('auftaktIst(myT())');W.ev('globalThis.__tl=[]');
        W.ev('setUrlaub')(W.ev('RSO.urlaubWochen')[0]);const a1=W.ev('auftaktIst(myT())'),tl=W.ev('globalThis.__tl')||[];
        if(a1!==a0||tl.some(m=>/Testspiel/.test(m))||S.sommer.versatz!=null)erg.push(`${mitTs?'mit':'ohne'} Testspiel: Auftakt ${a0} → ${a1}, Versatz ${S.sommer.versatz}, Meldung „${tl.join(' | ')}“`);
        S.testspiele=S.testspiele.filter(x=>x!==ts3);delete S.lizenz.auto.sommer;}
      // Prüfung KA4: setAuftakt lässt einen alten Urlaub fallen; Prüfung KA3: „Selbst machen“ (lizenzAuto aus) und „Alles selbst“ lassen „später“ fallen
      S.lizenz.auto.sommer=1;S.sommer=Object.assign({},sv,{urlaub:4,versatz:7});W.ev('setAuftakt')(0);if(S.sommer.urlaub!=null)erg.push(`setAuftakt: alter Urlaub ${S.sommer.urlaub} Wochen gilt wieder`);delete S.lizenz.auto.sommer;
      for(const [nm,f] of [['Selbst machen',()=>W.ev('lizenzAuto')('sommer',0)],['Alles selbst',()=>W.ev('lizenzAllesSelbst')()]]){S.lizenz.auto.sommer=1;S.sommer=Object.assign({},sv,{versatz:7});const a0=W.ev('auftaktIst(myT())');f();const a1=W.ev('auftaktIst(myT())');
        if(a1!==a0||(S.sommer||{}).versatz!=null)erg.push(`${nm}: Auftakt ${a0} → ${a1}, Versatz ${(S.sommer||{}).versatz}`);
        if(S.sommer&&!Object.keys(S.sommer).length)erg.push(`${nm}: leere Sommerwahl bleibt stehen (Vorbereitung hält den Punkt für erledigt, Prüfung KB2)`);delete S.lizenz.auto.sommer;}
      {S.lizenz.auto.sommer=1;delete S.sommer;W.ev('lizenzAuto')('sommer',0);if(S.sommer!==undefined)erg.push('Selbst machen ohne Wahl legt eine Sommerwahl an (Prüfung KB2)');delete S.lizenz.auto.sommer;}
      {S.sommer={};W.ev('auftaktUmstellen')();if(S.sommer!==undefined)erg.push('Leere Sommerwahl aus einem alten Spielstand bleibt beim Laden stehen (Prüfung KC3)');S.sommer={urlaub:3};W.ev('auftaktUmstellen')();if(!S.sommer||S.sommer.urlaub!==3)erg.push('Laden verliert eine gewählte Sommerwahl (Prüfung KC3)');delete S.sommer;}
      S.lizenz.auto=JSON.parse(autoAlt);S.lineup=luAlt;W.ev('toast=function(){}');ok=erg.length?erg.join('; '):'ja';}
    S.sommer=sv;if(!lz)delete S.lizenz;
    pruef(ok==='ja','Automatik an, „später“ von früher gespeichert: Urlaub wählen lässt den Auftakt beim Standard, den die Karte zeigte, ohne Ablehnung; ebenso nach „Selbst machen“, „Alles selbst“ und beim Auftakt mit altem Urlaub (Prüfung JY4, JZ2, KA3, KA4)',ok);}
  while(k<3000&&!(S.season===2027&&S.tag>=20)){k++;
    if(S.season===2027&&da==null){da=S.offers.includes(gesetzt);alt=S.offers.filter(o=>!(o.bis>=S.tag)).length;lnGleich=!!ln&&S.teams.every(x=>ln.get(x.id)===x.lg);
      const M=S.teams[VEREIN];M.urlaub=3;M.urlaubGesamt=3;M.urlaubFertig=false;M.urlaubEnde=W.ev('absTag(0)')+3;W.ev('globalThis.__auft=[];globalThis.__lt=[]');
      W.ev('sommerAuftakt=(o=>function(t,d){if(t&&t.id===S.my)__auft.push(d);return o.apply(this,arguments);})(sommerAuftakt)');
      W.ev('leistungstest=(o=>function(){__lt.push(S.tag);return o.apply(this,arguments);})(leistungstest)');}
    if(S.season===2027&&verlegt==null&&S.teams[VEREIN].auftaktAm&&S.teams[VEREIN].auftaktAm.s===2027){S.sommer=Object.assign({},S.sommer,{versatz:7});verlegt=S.tag;}
    if(S.season===2026&&!am26&&S.tag>=6)am26=Object.assign({},S.teams[VEREIN].auftaktAm);
    if(S.season===2026&&!ue&&S.teams[VEREIN].urlaub>0){const M=S.teams[VEREIN],ende=()=>M.urlaubEnde!=null&&M.urlaubEnde-W.ev('absTag(0)')===S.tag+M.urlaub; /* Urlaubsende aus sommerTag, dann aus setUrlaub (Prüfung JU2, JV5) */
      const a1=ende(),w=W.ev('urlaubWochen')(M)===3?2:3;W.ev('setUrlaub')(w);ue={a1,a2:ende(),rest:M.urlaub};}
    if(S.season===2026&&S.phase==='play'&&S.tag<=S.plan.rel2[1][0]){const r1=W.ev('ligaFertig')(1)?W.ev('table')(1)[15].id:null,r3=W.ev('ligaFertig')(3)?W.ev('aufstiegsReihe3()')[2]:null;
      [r1,r3].forEach(id=>{if(id!=null&&S.teams[id].urlaub>0)relUrlaub.push(S.teams[id].name+' Tag '+S.tag);});} /* Prüfung JW1 */
    if(S.phase==='end'&&!ln)ln=W.ev('ligenNaechste')(S.summary); /* Prüfung JW2: Probelauf zum Saisonende */
    if(S.phase==='end'){F.sommerpause();continue;}
    const L=W.ev('tageDerSaison()')-1;
    if(S.phase==='sommer'&&!gesetzt&&S.tag>=L-40&&S.tag<L){const p=S.pl.find(x=>x.team===VEREIN&&!x.wech&&!x.leihe&&x.ct>1),t=S.teams.find(x=>x.id!==VEREIN&&W.ev('aktiv')(x));
      gesetzt={pid:p.id,tid:t.id,amt:1e6,max:2e6,bis:L};S.offers.push(gesetzt);}
    if(W.ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);F.weiter();if(S.fired)S.fired=0;if(S.season===2027)halte.push([S.tag,W.ev('haltGrund')(S.tag)]);}
  pruef(lnGleich===true,'Ligen der nächsten Saison: Probelauf zum Saisonende stimmt mit dem echten Saisonwechsel überein (Prüfung JW2)',`gleich ${lnGleich}`);
  pruef(relUrlaub.length===0,'Relegation: Wer schon feststeht, geht nicht vorher in den Urlaub (Prüfung JW1)',relUrlaub.join(', ')||'keiner');
  pruef(!!gesetzt&&da===false&&alt===0,'Saisonwechsel: Ein am 30. Juni abgelaufenes Angebot ist am 1. Juli weg',`gesetzt ${!!gesetzt}, Saison ${S.season}, Tag ${S.tag}, noch da ${da}, abgelaufene ${alt}`);
  const T=S.teams[VEREIN],am=T.auftaktAm,lt=S.news.some(n=>/Leistungstest/.test(n.t||n.text||JSON.stringify(n))),st=W.ev('sommerStatus')(T);
  pruef(am26&&am26.s===2026&&am26.d===1,'2026 mit „früher“: Auftakt am 2. Juli (Tag 1), nicht vor der Saison (Prüfung JS1)',`Auftakt ${am26?am26.s+' Tag '+am26.d:'keiner'}`);
  pruef(am&&am.s===2027&&am.d>=1&&am.d<=3&&!T.urlaubFertig&&st!=='laufplan','Trainingsauftakt eine Woche früher kommt (frühestens 2. Juli), danach kein Laufplan mehr (Prüfung JS1)',`Auftakt ${am?am.s+' Tag '+am.d:'keiner'}, Status am Tag ${S.tag} „${st}“, Leistungstest-Meldung ${lt}`);
  const au=W.ev('__auft'),lts=W.ev('__lt');
  const ha=halte.filter(h=>h[1]==='Trainingsauftakt').map(h=>h[0]),plan=W.ev('auftaktTag')(T);
  pruef(au.length===1&&au[0]===3&&lts.length===1&&lts[0]===4&&verlegt===3&&plan===11&&ha.join()==='3','Auftakt nach Urlaub über den Termin: einmal, auch nach dem Verlegen; ein Leistungstest am Tag danach, Halt nur am tatsächlichen Tag (Prüfung JT1, JT2, JU5)',`Auftakt an Tagen [${au}], verlegt am Tag ${verlegt} (Plan danach Tag ${plan}), Leistungstest an Tagen [${lts}], Halt „Trainingsauftakt“ an Tagen [${ha}]`);
  // Alter Stand: auftaktAm fehlt überall, der eigene Verein hängt fest (Urlaub fertig, kein Saisonend-Urlaub angesetzt)
  pruef(ue&&ue.a1&&ue.a2,'Urlaubsende wird beim Urlaubsbeginn und beim Ändern der Urlaubslänge gemerkt (Prüfung JU2, JV5)',JSON.stringify(ue));
  S.teams.forEach(x=>{delete x.auftaktAm;});T.urlaubFertig=true;T.urlaubAb=null;const n0=S.news.length,n0t=JSON.stringify(S.news[0]||null);
  F.auftaktUmstellen();const neuRuhe=T.urlaubFertig&&!T.auftaktAm; /* Stand mit Marke (neues Spiel): unberührt (Prüfung JV1) */
  delete S.auftaktNeu;F.auftaktUmstellen();
  const andere=S.teams.filter(x=>x.id!==VEREIN&&W.ev('aktiv')(x)&&!x.urlaubFertig&&!(x.urlaub>0)),still=S.news.length===n0&&JSON.stringify(S.news[0]||null)===n0t;
  pruef(!T.urlaubFertig&&T.auftaktAm&&T.auftaktAm.s===2027&&andere.length>0&&andere.every(x=>x.auftaktAm&&x.auftaktAm.s===2027)&&still&&neuRuhe&&S.auftaktNeu===1,'Alter Stand beim Laden: festhängender Auftakt still nachgetragen, die anderen Vereine bekommen ihren Auftakt eingetragen; ein Stand mit Marke bleibt unberührt (Prüfung JU1, JU3, JV1)',`eigener ${JSON.stringify(T.auftaktAm)}, Urlaub fertig ${T.urlaubFertig}, andere ${andere.length} alle eingetragen ${andere.every(x=>x.auftaktAm)}, ohne Meldung ${still}, mit Marke unberührt ${neuRuhe}, Marke danach ${S.auftaktNeu}`);}

// Prüfung JW2: Kommt die erste Mannschaft in die 3. Liga, muss die eigene Zweitmannschaft in die Regionalliga. Der Probelauf zum Saisonende
// sieht das (Entlassung, keine Jobangebote dafür), und der beste Absteiger der 3. Liga bleibt dafür drin. Verglichen mit dem echten zweiteRegeln.
{const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S,ev=W.ev,z=S.teams.find(x=>x.zweite>=0&&x.lg===3);
  if(!z)pruef(false,'Zweitmannschaft in der 3. Liga für Prüfung JW2','keine gefunden');
  else{const e=S.teams[z.zweite];S.my=z.id;S.mgr='T';F.setTarget();e.lg=2;S.teams.forEach(x=>{x.lastLg=x.lg;if(x.lg<=3)x.lastPos=ev('rank')(x.lg,x.id);});
    const T=l=>ev('table')(l),down3=T(3).filter(r=>r.id!==z.id).slice(-4).map(r=>r.id);
    const sm={down:[T(1)[15].id,T(1)[16].id],up:[],rel:[T(1)[14].id,-1],rw:T(1)[14].id, /* 1. Liga hat hier 17 Vereine */down2:[e.id],up3:[],rel2:[T(2)[16].id,-1],rw2:T(2)[16].id,down3,up4:[]};
    const L=ev('ligenNaechste')(sm),ret=down3.map(id=>S.teams[id]).filter(x=>x.zweite<0).sort((a,b)=>(a.lastPos||99)-(b.lastPos||99))[0];
    ev('ligenFolge')(sm);const ab=id=>ev('abgestiegen')(sm,id),andere=down3.find(id=>id!==ret.id);
    pruef(sm.bleibt.includes(ret.id)&&sm.zweiteRunter.includes(z.id)&&sm.naechste===4&&!ab(ret.id)&&ab(andere)&&ab(e.id),'Saisonende: Der beste Absteiger bleibt und gilt nicht als abgestiegen, die Zweitmannschaft muss runter, du wirst entlassen (Prüfung JX2)',`bleibt ${sm.bleibt.map(id=>S.teams[id].name)}, runter ${sm.zweiteRunter.map(id=>S.teams[id].name)}, deine Liga ${sm.naechste}`);
    const setze=(ids,lg)=>ids.forEach(id=>{S.teams[id].lg=lg;});setze(sm.down,2);setze(sm.down2,3);setze(sm.down3,4);F.zweiteRegeln();const gleich=S.teams.every(x=>L.get(x.id)===x.lg);
    pruef(L.get(z.id)===4&&L.get(ret.id)===3&&gleich,'Zweitmannschaft muss wegen der ersten in die Regionalliga: Probelauf wie der echte Saisonwechsel, bester Absteiger bleibt (Prüfung JW2)',`${z.name}: Liga ${L.get(z.id)}, ${ret.name} danach Liga ${L.get(ret.id)}, gleich ${gleich}`);}}

console.log(`\nin ${((Date.now()-t0)/1000).toFixed(1)} s`);
console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
