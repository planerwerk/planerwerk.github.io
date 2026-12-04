// Gesichter als Bild (W5d14, K35d §7.6): Jeder Spieler aller Kader bekommt ein Bild oder den Rückfall, kein Kader hat ein Gesicht doppelt, solange Fassungen frei sind,
// Trainer und Stab finden ein Bild mit gleicher Haut und gleichem Geschlecht, und das Spiel bleibt gleich (Zufall unberührt). Aufruf: node tests/gesichter-bild.js. Nur Node.js.
// Im Browser ist derselbe Ablauf am 3.12.2026 gelaufen (flutlicht-tools/jslauf.pl, Seed 4711: 1532 Spieler, 0 ohne Bild, 96 im Rückfall, 0 doppelt). Mit Node noch nie.
const {neueWelt}=require('./sim');
const probleme=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const SEED=4711;
function welt(){const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S;S.my=6;return{W,F,S,ev:W.ev};}

// Liste wie aus gesichter_webp.py (Namen wie gesichter_bauen.py): alle Schlüssel der Welt mit einer Fassung je 15 Spieler (höchstens 8)
function liste(ev,S){const z={};for(const p of S.pl){if(p.team==null||p.team<0||!p.pos)continue;const k=ev('gesichtSchluessel')(ev('gesichtMerkmale')(p));z[k]=(z[k]||0)+1;}
  const G=ev('GESICHTER');G.sp={};G.st={}; /* einfache Bilder wie aus ComfyUI (Prüfung ID4) */for(const k in z)G.sp[k]=Array.from({length:Math.min(8,Math.ceil(z[k]/15))},(_,i)=>i+1);
  G.tr=[];for(const g of ['w','m'])for(const a of [35,45,55,65])for(let h=1;h<=5;h++)G.tr.push([`tr_${g}_h${h}_a${a}_jacke_v1`,g,a,h,'','jacke'],[`tr_${g}_h${h}_a${a}_anzug_v1`,g,a,h,'','anzug']);
  G.tr.push(['tr_m_ostasien_a45_jacke','m',45,1,'ostasien','jacke']); // Nachtrag: nur für Herkunft Ostasien
  return G;}

// 1. Jeder Spieler hat ein Bild, kein Gesicht doppelt im Kader, solange Fassungen frei sind
{const {F,S,ev}=welt(),G=liste(ev,S);let ohne=0,doppelt=0,n=0;
  for(const t of new Set(S.pl.map(p=>p.team).filter(t=>t!=null&&t>=0))){const sq=ev('squad')(t).filter(p=>p.pos),ids=new Map();
    for(const p of sq){n++;const k=F.gesichtSpielerSchl(p);if(!k){ohne++;continue;}const id=k+'_'+F.gesichtFassung(p,k),gleich=sq.filter(q=>F.gesichtSpielerSchl(q)===k).length;
      if(ids.has(id)&&G.sp[k].length>=gleich)doppelt++;ids.set(id,1);}}
  pruef(n>1000&&ohne===0,'Jeder Spieler hat ein Bild oder den Rückfall',`${n} Spieler, ${ohne} ohne`);
  pruef(doppelt===0,'Kein Gesicht doppelt im Kader, solange Fassungen frei sind',doppelt);}

// 2. Das Bild: SVG mit Vereinsfarbe, Kragen und den vier Feldern; ohne Liste das gezeichnete Gesicht
{const {F,S,ev}=welt();const p=S.pl.find(q=>q.team===S.my&&q.pos);{const G0=ev('GESICHTER');G0.sp={};G0.st={};G0.tr=[];} /* die echte daten/gesichter.js ist befüllt: für „ohne Bilder“ die Liste leeren (Lauf 38, T38.1) */
  const vorher=F.gesicht(p,56);liste(ev,S);const nachher=F.gesicht(p,56);
  pruef(!vorher.includes('gsb')&&vorher.includes('viewBox="0 0 100 120"'),'Ohne Bilder: gezeichnetes Gesicht');
  pruef(nachher.includes('class="gs gsb"')&&nachher.includes(`flood-color="${S.teams[S.my].col}"`)&&nachher.includes('<filter'),'Mit einfachen Bildern: SVG mit Filter in der Vereinsfarbe');
  const id=(/href="bilder\/gesichter\/([^"]+)\.webp"/.exec(nachher)||[])[1];ev('GESICHTER').st[id]=1;const streifen=F.gesicht(p,56);
  pruef(!!id&&streifen.includes(`fill="${S.teams[S.my].col}"`)&&streifen.includes('x="-512"')&&streifen.includes('x="-768"'),'Mit Streifen (gesichter_webp.py): Vereinsfarbe und Masken',id);
  ev('REGELN').darstellung.gesichtBilder=false;pruef(!F.gesicht(p,56).includes('gsb'),'Schalter aus: wieder gezeichnet');ev('REGELN').darstellung.gesichtBilder=true;}

// 3. Trainer und Stab: gleiche Haut, gleiches Geschlecht, Anzug für den Präsidenten
{const {F,S,ev}=welt(),G=liste(ev,S);const m=ev('gesichtMerkmale'),T=F.gesichtTrainerId;
  const co={n:'Test Co',nat:'GER',age:44,team:S.my},pr={n:'Test Praes',nat:'GER',age:58,team:S.my,anzug:1},fr={n:'Test Frau',nat:'GER',age:36,team:S.my,w:1};
  const a=T(co),b=T(pr),c=T(fr),h=x=>+/_h(\d)/.exec(x)[1];
  pruef(a&&a.startsWith('tr_m_h')&&/_a(35|45|55)_/.test(a)&&h(a)===m(co).h,'Co-Trainer: Mann, ähnliches Alter, gleiche Haut, nicht der Nachtrag Ostasien',a); /* Haare zählen mit, darum ±10 Jahre (Prüfung ID4) */
  pruef(b&&b.includes('_anzug'),'Präsident im Anzug',b);
  pruef(c&&c.startsWith('tr_w_')&&/_a(35|45)_/.test(c),'Frau bekommt ein Frauengesicht',c);
  pruef(T({n:'Test Japan',nat:'JPN',age:45,team:S.my})==='tr_m_ostasien_a45_jacke','Herkunft Ostasien nimmt den Nachtrag');}

// 4. Kein Einfluss auf das Spiel: Zufallsstand vor und nach vielen Gesichtern gleich
{const {F,S,ev}=welt();liste(ev,S);const r0=JSON.stringify(S.zufall);for(const p of S.pl.slice(0,500))F.gesicht(p,24);
  pruef(JSON.stringify(S.zufall)===r0,'Zufall unberührt');}

console.log(probleme.length?`\n${probleme.length} Problem(e)`:'\nAlles in Ordnung');process.exitCode=probleme.length?1:0;
