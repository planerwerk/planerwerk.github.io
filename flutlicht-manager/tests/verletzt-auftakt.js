// Verletzte in der Vorbereitung (Test 5 N155, 9.12.2026): Nach dem Urlaub sprang die Zahl in der ersten Trainingswoche auf bis zu 11 je Verein.
// Seit sprungMax und schonung (REGELN.training.verletzung) höchstens 7 je Verein und im Ligaschnitt höchstens 3, in den ersten drei Wochen nach dem Auftakt.
// Aufruf: node tests/verletzt-auftakt.js. Nur Node.js.
const {neueWelt}=require('./sim');const probleme=[];let max=0,schnitt=0;
for(const seed of [1,2,3]){const {W,F}=neueWelt();F.buildWorld(seed);const S=W.S;S.my=6;S.mgr='T';F.setTarget();F.sponsOffers();S.lineup=F.bestXI(S.my,W.ev('myT()').form);
  const inj=id=>S.pl.filter(p=>p.team===id&&p.inj>0&&!(p.vl&&p.vl.q==='krankheit')).length,tl=S.teams.filter(t=>t.lg>=1&&t.lg<=3);
  while(S.tag<W.ev('auftaktTag(myT())')+21){if(S.sponsOffers)F.sponsorWaehlen(0);F.weiter();
    tl.forEach(t=>{max=Math.max(max,inj(t.id));});schnitt=Math.max(schnitt,tl.reduce((s,t)=>s+inj(t.id),0)/tl.length);}}
const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}: ${wert}`);if(!ok)probleme.push(text);};
pruef(max<=7,'Höchstens 7 Verletzte je Verein in den ersten drei Wochen',max);
pruef(schnitt<=3,'Im Ligaschnitt höchstens 3 Verletzte',schnitt.toFixed(1));
console.log(`PROBLEME (${probleme.length}) ${probleme.join('; ')||'keine'}`);process.exitCode=probleme.length?1:0;
