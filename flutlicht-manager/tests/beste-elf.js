// Beste Elf als Eigenschaft (K35l W5l10 Nr. 2, Test 8 N198; popolupo, 14.12.2026, hier nicht gelaufen: kein Node.js auf dem Rechner).
// 1. Für jeden Verein und jede Formation: Kein verfügbarer Spieler auf der Bank ist auf einem Platz seiner Gruppe (Abwehr, Mittelfeld, Sturm, Tor)
//    um SCHWELLE oder mehr effektive Stärke besser als der, der dort spielt. eff enthält Frische, Form und den Abzug für die falsche Position.
// 2. Kauf über die Spiellogik nachgestellt: Die fünf stärksten Bayern-Spieler kommen nacheinander zu Freiburg, danach „Beste Elf“ (besteElfDu wie
//    der Knopf autoXI). Ist er auf einem Platz seiner Gruppe besser als der schwächste dort, steht er in der Elf. So fiel N198 auf (Musiala blieb draußen).
// Aufruf: node tests/beste-elf.js [Seeds=4242,5,11]. Nur Node.js, unter 2 Sekunden. Gegenprobe: Mit dem alten bestXI (erst genaue Positionen) meldet er Musiala und Kimmich wie in N198.
const {neueWelt}=require('./sim');
// squad und aktiv sind const und in Node nicht auf F, deshalb W.ev (Prüfung KI, wie KH1)
const SEEDS=String(process.argv[2]||'4242,5,11').split(',').map(Number),SCHWELLE=5,probleme=[],t0=Date.now();
const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const r1=x=>Math.round(x*10)/10;
for(const seed of SEEDS){
  const {W,F}=neueWelt();F.buildWorld(seed);const S=W.S,ev=W.ev;S.my=-9; // kein eigener Verein: alle wie Computer-Vereine (wie tests/taktik.js)
  const RE=ev('RE'),posGruppe=ev('posGruppe'),STD_POS=ev('STD_POS'),avail=ev('avail'),PIX=ev('PIX');
  const gruppe=p=>posGruppe(p.fp||STD_POS[p.pos]),formen=Object.keys(RE.formationen);
  // 1. Eigenschaft für alle Vereine und Formationen
  let faelle=0,schlimmst=0,bsp='';const fehler=[];
  S.teams.forEach((t,tid)=>{const kader=W.ev('squad')(tid).filter(avail);if(kader.length<11)return;
    for(const f of formen){const sl=F.slotsVerein(t,f),xi=F.bestXI(tid,f),drin=new Set(xi.filter(x=>x!=null)),bank=kader.filter(p=>!drin.has(p.id));faelle++;
      sl.forEach((pos,i)=>{const c=PIX.get(xi[i]);if(!c)return;const g=posGruppe(pos),ec=F.eff(c,pos);
        for(const b of bank){if(gruppe(b)!==g)continue;const d=F.eff(b,pos)-ec;if(d>schlimmst){schlimmst=d;bsp=`${t.name} ${f} ${pos}: ${b.n} ${r1(F.eff(b,pos))} auf der Bank, ${c.n} ${r1(ec)} spielt`;}
          if(d>=SCHWELLE&&fehler.length<5)fehler.push(`${t.name} ${f} ${pos}: ${b.n} (${r1(F.eff(b,pos))}) sitzt, ${c.n} (${r1(ec)}) spielt`);}});}});
  pruef(!fehler.length,`Seed ${seed}: Beste Elf lässt keinen um ${SCHWELLE} Bessereren derselben Gruppe auf der Bank (${faelle} Vereine × Formationen)`,fehler.length?fehler.join(' | '):`größter Abstand ${r1(schlimmst)}${bsp?' ('+bsp+')':''}`);
  // 2. Kauf nachgestellt: die fünf Stärksten von Bayern zu Freiburg, dann „Beste Elf“
  const ich=S.teams.findIndex(t=>t.sh==='SCF'),bay=S.teams.findIndex(t=>t.sh==='FCB');
  if(ich<0||bay<0){pruef(false,`Seed ${seed}: Freiburg oder Bayern fehlt in der Welt`);continue;}
  S.my=ich;const stars=W.ev('squad')(bay).filter(avail).sort((a,b)=>b.str-a.str).slice(0,5),draussen=[];
  for(const p of stars){const alt=p.team;p.team=ich;p.trib=false;
    const form=S.teams[ich].form,sl=F.slotsVerein(S.teams[ich],form),xi=F.besteElfDu(),g=gruppe(p);
    const plaetze=sl.map((pos,i)=>[pos,i]).filter(([pos])=>posGruppe(pos)===g),
      lohnt=plaetze.some(([pos,i])=>{const c=PIX.get(xi[i]);return c&&c.id!==p.id&&F.eff(p,pos)-F.eff(c,pos)>=SCHWELLE;});
    if(lohnt&&!xi.includes(p.id))draussen.push(`${p.n} (${p.fp||p.pos}, ${Math.round(p.str)})`);
    if(!lohnt&&!xi.includes(p.id)&&plaetze.length&&plaetze.every(([pos,i])=>{const c=PIX.get(xi[i]);return c&&F.eff(p,pos)>F.eff(c,pos);}))draussen.push(`${p.n} (besser als jeder auf seinen Plätzen)`);
    p.team=alt;}
  S.my=-9;
  pruef(!draussen.length,`Seed ${seed}: Gekaufter Star steht nach „Beste Elf“ in der Elf (5 Bayern-Spieler zu Freiburg)`,draussen.join(', ')||null);
}
console.log(`\n${((Date.now()-t0)/1000).toFixed(1)} s`);
console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
