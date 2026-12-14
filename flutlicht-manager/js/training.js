// Training (K07): Einheiten nach Abstand zum Spiel aus Vorlagen, Belastung und Belastungssprung, Wochenreize für Kondition und Entwicklung,
// Vertrautheit aus Taktik-Einheiten, Spielvorbereitung und Standards, Trainingsverletzungen, Trainingsspiel, Umschulung.
const EINHEIT_NAME={regeneration:'Regeneration',kondition:'Kondition',technik:'Technik und Spielformen',taktik:'Taktik',standards:'Standards',vorbereitung:'Spielvorbereitung',spiel:'Trainingsspiel',frei:'frei'};
const INTENSITAET_NAME={leicht:'leicht',normal:'normal',hoch:'hoch'};

// Letzter und nächster Spieltag je Verein um den Tag d (bis RT.blick Tage zurück und voraus), einmal pro Tag gerechnet
let ABSTAND={key:null,m:null};
function spielAbstand(d){const key=S.season+'/'+d;if(ABSTAND.key===key&&ABSTAND.n===STAND_NR)return ABSTAND.m;const m=new Map(),get=id=>{let x=m.get(id);if(!x){x={};m.set(id,x);}return x;};
  for(let k=1;k<=RT.blick;k++){spielendeAm(d-k).forEach(id=>{const x=get(id);if(x.last==null)x.last=d-k;});spielendeAm(d+k).forEach(id=>{const x=get(id);if(x.next==null)x.next=d+k;});}
  spielendeAm(d).forEach(id=>{get(id).heute=true;});ABSTAND={key,n:STAND_NR,m};return m;}
// Vorlage, die der Co-Trainer (und jeder Computer-Verein) wählt (K07 §7): englische Woche bei höchstens 4 Tagen zwischen zwei Spielen, Aufbau in Pausen, Vorbereitung vor dem ersten Pflichtspiel
function vorlageAuto(a,d,t){if(!a||a.next==null)return'aufbau';if(a.last==null&&d<auftaktTag(t)+RT.vorbereitungTage)return'vorbereitung';
  const gap=a.last!=null?a.next-a.last:99;return gap<=RT.englischBis?'englisch':a.next-d>RT.pauseAb?'aufbau':'standard';}
// Eigene Vorlagen (K07 §6, K07f): S.eigV = {e1: {name, p1, p1rest, p2, mitte: [3 × [Einheit, Intensität]], m2, m1}}, höchstens RT.eigeneMax, nur für deinen Verein.
// Ein anderer Verein (auch dein früherer) findet sie nicht und plant nach vorlageAuto.
const vorlageDef=(k,t)=>!k?null:RT.vorlagen[k]||(t&&t.id===S.my&&S.eigV&&S.eigV[k])||null;
const vorlageVon=(t,a,d)=>t&&t.vorlage&&t.vorlage!=='auto'&&vorlageDef(t.vorlage,t)&&!(t.id===S.my&&autoB('vorlage'))?t.vorlage:vorlageAuto(a,d,t);
const EIGENE_SLOTS=[['p1','Tag nach dem Spiel, Startelf'],['p1rest','Tag nach dem Spiel, übrige'],['p2','zwei Tage danach'],['mitte0','mittlere Tage, 1.'],['mitte1','mittlere Tage, 2.'],['mitte2','mittlere Tage, 3.'],['m2','zwei Tage vor dem Spiel'],['m1','Tag vor dem Spiel']];
// Eigene Vorlage aus Werten {slot: [Einheit, Intensität]} bauen. Rückgabe: Vorlage oder ein Text mit dem Fehler. Ohne Wirkung auf den Spielstand.
function eigeneVorlageAus(w,name){const v={name:String(name||'').trim().slice(0,30)||'Eigene Vorlage',mitte:[]};
  for(const[k,txt]of EIGENE_SLOTS){const x=w&&w[k];if(!x||!RT.einheiten[x[0]]||!RT.intensitaet[x[1]])return`${txt}: Einheit oder Intensität fehlt.`;if(k.startsWith('mitte'))v.mitte.push([x[0],x[1]]);else v[k]=[x[0],x[1]];}
  return v;}
// Speichern (erste freie Kennung e1 … eN) oder Text mit dem Grund
function eigeneVorlageSpeichernLauf(v){if(typeof v==='string')return v;const E=S.eigV||(S.eigV={});let k=null;for(let i=1;i<=RT.eigeneMax;i++)if(!E['e'+i]){k='e'+i;break;}
  if(!k)return`Höchstens ${RT.eigeneMax} eigene Vorlagen. Lösch erst eine.`;E[k]=v;return k;}
function eigeneVorlageLoeschenLauf(k){if(!S.eigV||!S.eigV[k])return;delete S.eigV[k];const t=myT();if(t&&t.vorlage===k)t.vorlage='auto';}
// Einheit eines Spielers an Tag d: [Einheit, Intensität] oder null (Spieltag). MD+1 regenerieren nur Spieler mit mindestens 60 Minuten.
function einheitFuer(p,t,a,d){a=a||{};if(a.heute)return null;const key=vorlageVon(t,a,d),V=vorlageDef(key,t);
  const L=a.last!=null?d-a.last:null,N=a.next!=null?a.next-d:null;
  if(key==='vorbereitung'){if(N===1)return V.m1;const a0=auftaktTag(t),w=Math.max(0,Math.floor((d-a0)/7)),l=V.wochen[Math.min(w,V.wochen.length-1)];return l[((d-a0)%l.length+l.length)%l.length];}
  if(L===1)return p&&p.ltag===a.last&&p.lmin>=RT.startspielerAb?V.p1:V.p1rest;if(N===1)return V.m1;if(L===2)return V.p2;if(N===2)return V.m2;
  const i=L!=null?L-3:d;return V.mitte[((i%V.mitte.length)+V.mitte.length)%V.mitte.length];}
const STARTER={ltag:null,lmin:90};
function einheitVerein(t,a,d){return einheitFuer(Object.assign({},STARTER,{ltag:a&&a.last}),t,a,d);}

// Belastung (K07 §3.4): akute und chronische Last als gleitende Mittel über 7 und 28 Tage (statt 28 einzelner Tageswerte), Belastungssprung = akut / chronisch
function lastBuchen(p,l){const L=RT.last;p.la=(p.la||0)+(l-(p.la||0))*2/(L.akut+1);p.lc=(p.lc||0)+(l-(p.lc||0))*2/(L.chronisch+1);}
// Untergrenze der gewohnten Last: auch im Urlaub halten sich Profis etwas fit, sonst wäre jeder erste Trainingstag ein riesiger Sprung
const lastQuote=p=>(p.la||0)/Math.max(p.lc||0,RT.last.grund);
// Erinnerung „Plan passt nicht“ (K07 §5 Nr. 4, K07b): von dir gewählte Standardwoche, obwohl deine nächsten zwei Pflichtspiele höchstens RT.englischBis auseinander liegen,
// oder mindestens spielerAb Spieler der Startelf mit Belastungssprung (lastQuote) über sprungAb. Nicht unter der Automatik der Vorlage, höchstens alle abstandTage (Prüfung DV1).
// Rückgabe: Eintrag für erinnerungen (kalender.js) oder null
function planPasstNicht(d){const t=myT(),E=RT.planErinnerung,grund=[];if(autoB('vorlage'))return null;const heute=absTag(d);if(S.planEr!=null&&heute-S.planEr<E.abstandTage)return null;
  const sp=[];for(let x=d;x<=d+E.vorschau&&sp.length<2;x++)if(meinSpiel(x))sp.push(x);
  if(t.vorlage==='standard'&&sp.length===2&&sp[1]-sp[0]<=RT.englischBis)grund.push(`Englische Woche mit der ${RT.vorlagen.standard.name}: Die Vorlage „${RT.vorlagen.englisch.name}“ schont die Spieler.`);
  const xi=new Set(myXI()),hoch=squad(S.my).filter(p=>xi.has(p.id)&&lastQuote(p)>E.sprungAb);if(hoch.length>=E.spielerAb)grund.push(`${hoch.map(p=>esc(p.n)).join(', ')} haben einen Belastungssprung über ${de(E.sprungAb,1)}: Verletzungsgefahr.`);
  if(!grund.length)return null;S.planEr=heute;return{art:'plan',text:grund.join(' '),tab:'training',knopf:'Zum Training'};}
// Erinnerung „Lernplatz frei“ (K07 §8, K07d): ein Platz im Einzeltraining ist frei, und du vergibst Lernziele selbst (Bereich lernziel frei, ohne Automatik).
// Höchstens einmal je RT.lernplatzErinnerung.abstandTage (S.lpEr).
function lernplatzFrei(d){if(S.phase!=='play'||autoB('lernziel')||!frei('lernziel'))return null;const heute=absTag(d);if(S.lpEr!=null&&heute-S.lpEr<RT.lernplatzErinnerung.abstandTage)return null;
  const n=lernPlaetze(S.my),belegt=squad(S.my).filter(p=>p.ls||p.um).length;if(belegt>=n)return null;if(!squad(S.my).some(p=>!p.ls&&!p.um&&!(p.inj>0)&&(lernOptionen(p).length||(frei('umschulung')&&umschulungZiele(p).length))))return null; /* nur, wenn jemand etwas lernen kann (Prüfung EC4) */S.lpEr=heute;
  return{art:'lernplatz',text:`${n-belegt} von ${n} Plätzen im Einzeltraining ${n-belegt===1?'ist':'sind'} frei. Ein Lernziel oder eine Umschulung bringt einen Spieler weiter.`,tab:'training',knopf:'Zum Training'};}
// Schonung (Test 5 N155, 9.12.): Fehlen schon mehrere Spieler verletzt, nimmt das Trainerteam Tempo aus dem Training. Ab ab[0] Verletzten Risiko × f[0], ab ab[1] × f[1].
// Zählung einmal je Tag für alle Vereine (SCHON_T, SCHON_N), Krankheiten zählen nicht.
let SCHON_T=-1,SCHON_N=null,SCHON_S=-1;
function schonFaktor(tid){const R=RT.verletzung.schonung;if(!R)return 1;if(SCHON_T!==S.tag||SCHON_S!==STAND_NR||!SCHON_N){SCHON_T=S.tag;SCHON_S=STAND_NR;SCHON_N={};S.pl.forEach(p=>{if(p.inj>0&&!(p.vl&&p.vl.q==='krankheit'))SCHON_N[p.team]=(SCHON_N[p.team]||0)+1;});}
  const n=SCHON_N[tid]||0;return n>=R.ab[1]?R.f[1]:n>=R.ab[0]?R.f[0]:1;}
function sprungFaktor(q){const V=RT.verletzung;return q<=V.sprungAb?1:Math.min(V.sprungMax||Infinity,1+V.sprungJe01*(q-V.sprungAb)/0.1);} // höchstens sprungMax (Test 5 N155: nach dem Urlaub sonst bis zu 11 Verletzte in der ersten Woche)

// Ein Trainingstag eines Spielers: gibt den Frischeverlust (negativ) oder -gewinn zurück und bucht Reize, Last, Spielpraxis und Verletzungsrisiko
function trainingTag(p,t,a,d){const T=RT,e=einheitFuer(p,t,a,d);if(!e)return 0;const lf=lagerFaktor(p.team,d);if(!lf.training)return 0; // Wetter im Lager: Einheit fällt aus
  const[u,iz]=e,E=T.einheiten[u]||{},I=T.intensitaet[iz]||T.intensitaet.normal;
  const df=(E.frische||0)>0?E.frische*I.wirkung:(E.frische||0)*I.frische;
  p.wk=(p.wk||0)+(E.kondition||0)*I.wirkung*stabFaktor(p.team,'kondition')*lf.kondition;p.we=(p.we||0)+(E.entwicklung||0)*I.wirkung*lf.training*gelaendeFaktor(p.team)*(p.fit<T.entwicklung.frischeUnter?T.entwicklung.frischeFaktor:1);
  if(u!=='frei'&&u!=='regeneration')p.wt=(p.wt||0)+1;if(E.lernen)p.wl=1;
  if(E.praxis)p.sp=Math.min(100,p.sp+RP.spielpraxis.jeSpiel*E.praxis*I.wirkung);
  lastBuchen(p,Math.max(0,-df));
  if(E.risiko!==0&&u!=='frei'&&u!=='regeneration'){const V=T.verletzung,r=V.basis*I.risiko*(E.risiko||1)*sprungFaktor(lastQuote(p))*(p.fit<V.frischeAb?1+V.frischeJePunkt*(V.frischeAb-p.fit):1)*verletzRisiko(p)*rueckfallFaktor(p)*stabFaktor(p.team,'athletik')*gelaendeRisiko(p.team)*schonFaktor(p.team);
    if(R()<r&&verletzen(p,'training'))p.tinj=(p.tinj||0)+1;}
  return df;}
// Verein am Tag d: Vertrautheit aus Taktik-Einheiten und Spielvorbereitung (K07 §5.3), Merker für Spielvorbereitung und Standards
function trainingVerein(t,a,d){const e=einheitVerein(t,a,d);if(!e)return;const[u,iz]=e,E=RT.einheiten[u]||{},I=RT.intensitaet[iz]||RT.intensitaet.normal;
  if(E.vertrautheit){const w=u==='taktik'?E.vertrautheit*(iz==='hoch'?1.5:iz==='leicht'?0.5:1):E.vertrautheit,f=stabFaktor(t.id,'co')*lagerFaktor(t.id,d).vertrautheit;
    vertrautSetzen(t,'stil',t.stil||'ausgewogen',vertraut(t,'stil',t.stil||'ausgewogen')+w*f);vertrautSetzen(t,'ordnung',t.form,vertraut(t,'ordnung',t.form)+w*f);}
  if(u==='vorbereitung')t.vbTag=d;if(u==='standards')t.stdTag=d;}
// Woche (K07 §5.1, §5.2): Konditionsziel aus dem Wochenreiz, Trainingsfaktor der Entwicklung, Lernen nur mit mindestens drei Trainingstagen
function trainingWoche(p){const T=RT,K=T.kondition;
  if(p.team>=0&&!sommerStatus(S.teams[p.team])){const ziel=Math.min(K.max,K.basis+K.jeReiz*(p.wk||0))-Math.max(0,p.age-RP.kondition.altAb)*RP.kondition.altJeJahr-(hatEig(p,'partyloewe')?8:0);
    p.ko=clamp(p.ko+(ziel-p.ko)*RP.kondition.tempo,0,100);
    const E=T.entwicklung;p.trf=clamp((E.min+(1-E.min)*(p.we||0)/E.normalReiz)*(p.pos==='TW'?stabFaktor(p.team,'torwart'):1),E.min,E.max);}
  p.wk=0;p.we=0;}
const genugTraining=p=>(p.wt||0)>=RT.lernen.mindestTage;
// Umschulung (K07 §3.3, Entscheidung vom 12.11.): Die Eignung auf einer neuen Position steigt pro Woche. Frei wählbar sind nur Nachbarpositionen,
// weiter entfernte nur bei sehr jungen Spielern oder mit dem Merkmal „vielseitig“. Torwart ist ausgeschlossen. Ältere lernen langsamer und weniger.
// Der Fortschritt steht in p.ue (Eignung in Prozent je Position), abgeschlossene Umschulungen in p.uf. Bis UL hing der Fortschritt am Feld eig und ging beim Speichern verloren.
// Nachbarposition: steht in der Eignungstabelle als verwandt, in einer der beiden Richtungen, rechte Seite wie linke
function nachbarPos(von,nach){if(von===nach)return false;const N=RE.eignung.nah;let x=von,y=nach;if(seite(x)==='R'){x=TAUSCH[x];y=TAUSCH[y]||y;}return !!((N[x]&&N[x][y])||(N[y]&&N[y][x]));}
const umgeschult=p=>p.uf||[];
const umschulungTempo=p=>{const U=RT.umschulung,t=U.tempo.find(x=>p.age<=x[0]);return t?t[1]:U.tempoSonst;};
// Höchstwert der Eignung, den er dort erreichen kann: Nachbarposition 90 (vielseitig 95), entfernte 85, mit Abzug nach Alter
function umschulungMax(p,pos){const U=RT.umschulung,fp=p.fp||STD_POS[p.pos],z=U.maxAlter.find(x=>p.age<=x[0]);
  return(nachbarPos(fp,pos)?(hatMk(p,'vielseitig')?U.maxVielseitig:U.max):U.fernMax)+(z?z[1]:U.maxAlterSonst);}
const eignungOhneTraining=(p,pos)=>Math.round(eignung(Object.assign({},p,{ue:null,fuss:'B'}),pos)*100);
// Darf dieser Spieler auf diese Position umgeschult werden? Leer heißt ja, sonst steht hier der Grund.
function umschulungGrund(p,pos){const U=RT.umschulung,fp=p.fp||STD_POS[p.pos];
  if(!RP.positionsNamen[pos]||pos===fp)return'Das ist schon seine Position.';
  if(posGruppe(pos)==='TW'||p.pos==='TW')return'Torwart ist eine eigene Ausbildung. Eine Umschulung gibt es nicht, in keine Richtung.';
  if(umgeschult(p).includes(pos))return'Diese Position hat er schon gelernt.';
  const grenze=hatMk(p,'vielseitig')?U.positionenVielseitig:U.positionen;
  if(umgeschult(p).length>=grenze)return`Er hat schon ${grenze===1?'eine Position':grenze+' Positionen'} dazugelernt. Mehr geht in einer Laufbahn nicht.`;
  if(!nachbarPos(fp,pos)&&!hatMk(p,'vielseitig')&&p.age>U.jungBis)return`Zu weit weg von seiner Position. Das geht nur bei Nachbarpositionen, bei sehr jungen Spielern (bis ${U.jungBis} Jahre) oder mit dem Merkmal „vielseitig“.`;
  if(umschulungMax(p,pos)<=Math.max(eignungOhneTraining(p,pos),(p.ue&&p.ue[pos])||0))return'In seinem Alter lernt er dort nichts mehr dazu.';
  return'';}
// Kurzer Hinweis für die Spielerkarte: was bei diesem Spieler geht und warum
function umschulungHinweis(p){const U=RT.umschulung,gel=umgeschult(p);if(p.pos==='TW')return'Keine Umschulung für Torwarte';
  const teile=[];if(gel.length)teile.push(`Dazugelernt: ${gel.map(x=>RP.positionsNamen[x]||x).join(', ')}.`);
  if(!umschulungZiele(p).length&&!p.um)teile.push(gel.length?'Mehr geht in einer Laufbahn nicht.':'In seinem Alter lernt er auf keiner Nachbarposition mehr dazu.');
  else teile.push(hatMk(p,'vielseitig')?'Vielseitig: auch entfernte Positionen und eine zweite Umschulung sind möglich.':p.age<=U.jungBis?`Bis ${U.jungBis} Jahre sind auch entfernte Positionen möglich, danach nur noch Nachbarpositionen.`:'Möglich sind nur Nachbarpositionen. Torwart nie.');
  const t=umschulungTempo(p);teile.push(t>1?'Er lernt schnell.':t<0.7?'In seinem Alter lernt er langsam und erreicht weniger.':'');return teile.filter(Boolean).join(' ');}
const umschulungZiele=p=>Object.keys(RP.positionsNamen).filter(x=>!umschulungGrund(p,x));
// Einsatz auf der neuen Position (K07 §3.3, K07g): zählt wie eine Trainingswoche zusätzlich, ab RT.umschulung.einsatzMinuten Minuten,
// höchstens einmal in einsatzTage Tagen (p.umE: absoluter Tag des letzten gezählten Einsatzes), damit eine englische Woche nicht doppelt zählt. Ohne Zufall.
// Prüfung FB5: Die Sperre zählt nur, wenn der Einsatz wirklich etwas bringt (nicht verletzt, Umschulung noch möglich), und der Einsatz zählt voll, unabhängig vom Training der Woche.
function umschulungEinsatz(p,pos,min){const U=RT.umschulung;if(!p||!p.um||pos!==p.um||!(min>=U.einsatzMinuten)||p.team<0||p.inj>0||umschulungGrund(p,pos))return false;const h=absTag(S.tag);
  if(p.umE!=null&&h-p.umE<U.einsatzTage)return false;p.umE=h;umschulungWoche(p,true);return true;}
function umschulungWoche(p,voll){if(!p.um||p.team<0||p.inj>0)return;const U=RT.umschulung,pos=p.um;if(umschulungGrund(p,pos)){p.um=null;return;}
  const max=umschulungMax(p,pos),basis=eignungOhneTraining(p,pos);p.ue=p.ue||{};
  // ohne Fußabzug: verwandt ist, was nah beieinander liegt
  const akt=Math.max(p.ue[pos]||0,basis),plus=(basis>=U.verwandtAb?U.verwandt:U.fremd)*umschulungTempo(p)*stabFaktor(p.team,'co')*(voll||genugTraining(p)?1:0.5);
  p.ue[pos]=Math.min(max,akt+plus);if(p.ue[pos]>=max){p.uf=[...umgeschult(p),pos];if(p.team===S.my)news(`Umschulung abgeschlossen: ${p.n} kann jetzt ${RP.positionsNamen[pos]||pos} (${max} %).`,'good');p.um=null;}}
