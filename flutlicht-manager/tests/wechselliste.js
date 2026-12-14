// Neueste Wechsel (K35l W5l13, Test 8 N205): Jeder Vereinswechsel steht in der Wechselliste S.wl, die der Transfermarkt unter „🔁 Neueste Wechsel“ zeigt.
// Spielt als Freiburg ohne Eingriff vom Saisonstart bis nach dem Winterfenster und vergleicht jeden Tag den Verein jedes Spielers vorher und nachher.
// 1. Jeder Wechsel zwischen zwei Vereinen (deutsche, ausländische, auch vom vereinslosen Spieler zu einem Verein) hat einen Eintrag mit Spieler, von und nach.
//    Nicht gezählt: Leihen und ihr Ende, Vertragsende (danach vereinslos), Karriereende, Wechsel zwischen zwei Auslandsvereinen (die stehen nur als
//    Meldung „Wechsel im Ausland“, wenn du den Spieler kennst).
// 2. Die Liste ist neu nach alt sortiert, hat höchstens WL_MAX Einträge, keine doppelten Einträge, und jeder Eintrag hat Datum, Name, Position und Ablöse.
// 3. Ablöse im Eintrag wie am Spieler (p.abl) bei Wechseln zu einem deutschen Verein; bei Vereinslosen null.
// Aufruf: node tests/wechselliste.js [Seed=7]. Nur Node.js. popolupo, 14.12.2026.
const {neueWelt}=require('./sim');
const SEED=+(process.argv[2]||7),probleme=[],t0=Date.now();
const pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S,ev=W.ev,AV0=ev('AV0');
const SCF=S.teams.findIndex(t=>t.sh==='SCF');S.my=SCF>=0?SCF:9;S.mgr='Test';F.setTarget();F.sponsOffers();F.sponsorWaehlen(0);S.lineup=F.bestXI(S.my,ev('myT()').form);
const stand=()=>{const m=new Map();for(const p of S.pl)m.set(p.id,{team:p.team,leihe:!!p.leihe});for(const p of (ev('auslandSpieler')()||[]))if(!m.has(p.id))m.set(p.id,{team:p.team,leihe:!!p.leihe});return m;};
const alle=()=>{const m=new Map();for(const p of S.pl)m.set(p.id,p);for(const p of (ev('auslandSpieler')()||[]))m.set(p.id,p);return m;};
const fehlt=[],geld=[],gezaehlt={de:0,aus:0,ohne:0,auslandIntern:0,leihe:0};let tage=0;
while(S.phase!=='end'&&S.tag<225){
  const vor=stand();
  if(S.sponsOffers)F.sponsorWaehlen(0);if(ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);F.weiter();tage++;
  const nach=alle();
  for(const [id,a] of vor){const p=nach.get(id);if(!p||p.team===a.team)continue;
    if(a.leihe||p.leihe){gezaehlt.leihe++;continue;} // Leihe oder ihr Ende
    if(p.team<0)continue; // Vertragsende oder Karriereende
    if(a.team>=AV0&&p.team>=AV0){gezaehlt.auslandIntern++;continue;}
    gezaehlt[a.team<0?'ohne':a.team>=AV0||p.team>=AV0?'aus':'de']++;
    const e=(S.wl||[]).find(x=>x.id===id&&x.v===a.team&&x.z===p.team);
    if(!e)fehlt.push(`${p.n}: ${ev('wlVerein')(a.team)} → ${ev('wlVerein')(p.team)} am Tag ${S.tag}`);
    else if(p.team<AV0&&p.abl!=null&&e.f!==(p.abl||0))geld.push(`${p.n}: Liste ${e.f}, am Spieler ${p.abl}`);}}
const n=gezaehlt.de+gezaehlt.aus+gezaehlt.ohne;
pruef(n>=15,`Genug Wechsel für die Prüfung (${tage} Tage: ${gezaehlt.de} zwischen deutschen Vereinen, ${gezaehlt.aus} mit dem Ausland, ${gezaehlt.ohne} Vereinslose; nicht gezählt ${gezaehlt.leihe} Leihen, ${gezaehlt.auslandIntern} im Ausland)`,n);
pruef(!fehlt.length,`Jeder Wechsel steht in der Wechselliste (${n} Wechsel)`,fehlt.length?`${fehlt.length} fehlen: ${fehlt.slice(0,5).join(' | ')}`:null);
const L=S.wl||[],WLM=ev('WL_MAX');
pruef(L.length<=WLM,`Höchstens ${WLM} Einträge`,L.length);
let unsortiert=0;for(let i=1;i<L.length;i++)if(L[i].d>L[i-1].d)unsortiert++;
pruef(!unsortiert,'Neu nach alt sortiert',unsortiert?`${unsortiert} Stellen`:null);
const schl=new Map();for(const x of L){const k=`${x.id}|${x.v}|${x.z}|${x.d}`;schl.set(k,(schl.get(k)||0)+1);}const doppelt=[...schl].filter(([,c])=>c>1);
pruef(!doppelt.length,'Kein Wechsel doppelt in der Liste',doppelt.length?doppelt.slice(0,3).map(([k,c])=>`${k} ${c}×`).join(' | '):null);
const kaputt=L.filter(x=>!(Number.isFinite(x.d)&&x.w&&x.n&&x.pos&&Number.isFinite(x.f)&&x.f>=0));
pruef(!kaputt.length,'Jeder Eintrag hat Datum, Name, Position und Ablöse',kaputt.length?JSON.stringify(kaputt[0]):null);
const ohneVerein=L.filter(x=>x.v<0&&x.f!==0);
pruef(!geld.length,'Ablöse in der Liste wie am Spieler',geld.length?`${geld.length}: ${geld.slice(0,3).join(' | ')}`:null);
pruef(!ohneVerein.length,'Vereinslose ohne Ablöse',ohneVerein.length?`${ohneVerein.length}, zum Beispiel ${ohneVerein[0].n} ${ohneVerein[0].f}`:null);
console.log(`\nin ${((Date.now()-t0)/1000).toFixed(1)} s`);
console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
