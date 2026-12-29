// Leistung im Spiel (K47, 29.12.2026, popolupo): verdeckte Tagesform, Aktionen, Live-Note, Kraft, Spielakte. Aufruf: node tests/leistung.js. Nur Node.js.
// Prüft: Tagesform fest je Seed, Tag und Spieler; die Aktionen verschieben keinen Wurf des Spiels; Note nach dem Spiel = Live-Note beim Abpfiff;
// Noten streuen wie vorher; ein schlechter Tag gibt im Mittel schlechtere Aktionen; Kraftstufen an den Grenzen; Reiter Wechsel und Spiel zeigen Note und Kraft.
const {neueWelt}=require('./sim');
const probleme=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
function welt(seed){const {W,F}=neueWelt();F.ov=()=>{};F.konfetti=()=>{};F.buildWorld(seed||4711);const S=W.S;S.my=6;S.mgr='Test';F.setTarget();F.sponsOffers();S.lineup=F.bestXI(6,W.ev('myT()').form);return{W,F,S,ev:W.ev};}
const paare=(S,n)=>{const ids=S.teams.filter(t=>t.lg===1||t.lg===2).map(t=>t.id),l=[];for(let i=0;l.length<n;i++){const h=ids[i%ids.length],a=ids[(i*7+3)%ids.length];if(h!==a)l.push([h,a,40+(i%150)]);}return l;};
const spielen=(F,S,h,a,tag,o)=>{S.tag=tag;const G=F.spielAnlegen(h,a,o||{});while(!G.ende)G.minute();return G;};

// 1. Tagesform: gleicher Seed, Tag und Spieler gleich; anderer Tag anders; Mittel nahe 0, Streuung nahe 1, Grenze eingehalten
{const a=welt(),b=welt(),p=a.S.pl[5],q=b.S.pl[5],h1=a.F.hash32('tagesform|2026|50'),h2=a.F.hash32('tagesform|2026|51');
  pruef(a.F.tagesformZ(h1,p)===b.F.tagesformZ(h1,q),'Tagesform: fest je Seed, Tag und Spieler',a.F.tagesformZ(h1,p).toFixed(3));
  pruef(a.F.tagesformZ(h1,p)!==a.F.tagesformZ(h2,p),'Tagesform: an einem anderen Tag eine andere');
  const z=a.S.pl.slice(0,3000).map(x=>a.F.tagesformZ(h1,x)),m=z.reduce((s,x)=>s+x,0)/z.length,sd=Math.sqrt(z.reduce((s,x)=>s+(x-m)*(x-m),0)/z.length),g=a.ev('RE').leistung.grenze;
  pruef(Math.abs(m)<0.08&&sd>0.8&&sd<1.2&&z.every(x=>Math.abs(x)<=g),'Tagesform: Mittel nahe 0, Streuung nahe 1, höchstens ±Grenze',`Mittel ${m.toFixed(3)}, Streuung ${sd.toFixed(3)}`);}

// 2. Die Aktionen kommen aus eigenem Zufall: ohne Wirkung der Tagesform gleiche Tore, Karten und Wechsel mit und ohne Aktionen aus dem Spielfluss
{const {F,S,ev}=welt(),LS=ev('RE').leistung,w0=LS.wirkung,r0=LS.rate;LS.wirkung=0;let gleich=0,n=0,akt=0; /* eine Welt, jedes Spiel zweimal (in der Edge-Hülle teilen sich mehrere Welten die Daten); ohne Computer-Trainer, der wechselt nach der Note und damit nach den Aktionen */
  for(const [h,g,tag] of paare(S,40)){LS.rate=r0;const A=spielen(F,S,h,g,tag,{auto:[false,false]});LS.rate={TW:0,AB:0,MF:0,ST:0};const B=spielen(F,S,h,g,tag,{auto:[false,false]}),k=G=>JSON.stringify(G.ev.map(e=>[e.m,e.t,e.p]));n++;if(k(A)===k(B))gleich++;akt+=Object.values(A.akt).reduce((s,l)=>s+l.length,0);}
  LS.wirkung=w0;LS.rate=r0;
  pruef(gleich===n&&akt>n*100,'Aktionen verschieben keinen Wurf des Spiels (40 Spiele ohne Computer-Trainer gleich, mit und ohne Aktionen)',`${gleich} von ${n} gleich, ${(akt/n).toFixed(0)} Aktionen je Spiel`);}

// 3. Note nach dem Spiel = Live-Note beim Abpfiff, für alle mit mindestens 20 Minuten (auch Eingewechselte und Ausgewechselte); vorher keine Note
{const {F,S,ev}=welt();let gleich=0,n=0,frueh=0,ohne=0;const min=ev('RE').note.mindestMinuten;
  for(const [h,g,tag] of paare(S,30)){S.tag=tag;const G=F.spielAnlegen(h,g,{});while(G.m<10)G.minute();G.Ss.forEach(sd=>sd.xp.forEach(x=>{if(G.note(x.p.id)!=null)frueh++;}));
    while(!G.ende)G.minute();const live={};Object.keys(G.minuten).forEach(id=>live[id]=G.note(+id));const r=G.ergebnis();F.applyMatch(r,false);
    Object.entries(r.nt||{}).forEach(([id,gr])=>{n++;if(live[id]===gr)gleich++;});Object.entries(live).forEach(([id,v])=>{if(v==null&&r.nt&&r.nt[id]!=null)ohne++;});}
  pruef(n>500&&gleich===n,'Note nach dem Spiel gleich der Live-Note beim Abpfiff',`${gleich} von ${n}`);
  pruef(frueh===0&&ohne===0,`Live-Note erst ab ${min} Minuten, danach immer`,`nach 10 Minuten ${frueh} Noten, ohne Live-Note ${ohne}`);}

// 4. Noten streuen wie vorher (300 Spiele): Mittel 3,3 bis 3,9, Streuung 0,7 bis 1,1, jede Position nahe der Mitte; schlechter Tag gibt schlechtere Aktionen
{const {F,S,ev}=welt(),ZU=new Map(S.pl.map(p=>[p.id,[Math.max(p.fit,88),p.form,p.sv,p.sp]])),noten=[],pos={TW:[],AB:[],MF:[],ST:[]},schlecht=[],gut=[];
  for(const [h,g,tag] of paare(S,300)){[h,g].forEach(t=>ev('squad')(t).forEach(p=>{const z=ZU.get(p.id);if(z)[p.fit,p.form,p.sv,p.sp]=z;}));const G=spielen(F,S,h,g,tag);
    const r=G.ergebnis();
    G.Ss.forEach(sd=>sd.xp.forEach(x=>{const z=G.tagesform(x.p);if(x.pos==='TW')return;if(z<-1)schlecht.push(G.leistung(x.p.id));else if(z>1)gut.push(G.leistung(x.p.id));}));
    F.applyMatch(r,false);Object.entries(r.nt||{}).forEach(([id,gr])=>{noten.push(gr);const p=S.pl.find(x=>x.id===+id);if(p)pos[p.pos].push(gr);});}
  const mw=a=>a.reduce((s,x)=>s+x,0)/a.length,sd=a=>{const m=mw(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)*(x-m),0)/a.length);};
  pruef(mw(noten)>3.3&&mw(noten)<3.9&&sd(noten)>0.7&&sd(noten)<1.1,'Noten: Mittel und Streuung wie vorher (3,59 und 0,91 mit dem Würfel)',`${noten.length} Noten, Mittel ${mw(noten).toFixed(2)}, Streuung ${sd(noten).toFixed(2)}`);
  pruef(Object.values(pos).every(a=>Math.abs(mw(a)-3.6)<0.35),'Noten: jede Position nahe der Mitte',Object.entries(pos).map(([k,a])=>`${k} ${mw(a).toFixed(2)}`).join(', '));
  pruef(mw(schlecht)-mw(gut)>0.3,'Schlechter Tag (z < −1) gibt im Mittel deutlich schlechtere Aktionen als ein guter (z > 1)',`${mw(schlecht).toFixed(2)} gegen ${mw(gut).toFixed(2)}`);}

// 5. Kraftstufen an den Grenzen, Notenwort, Reiter Wechsel und Spiel mit Note, Aktionen und Kraft, Spielakte mit Einschätzung des Co-Trainers
{const {W,F,S,ev}=welt(),K=ev('RE').leistung.kraft;
  pruef(F.kraftStufe(K.frisch).w==='frisch'&&F.kraftStufe(K.frisch-1).w==='müde'&&F.kraftStufe(K.platt).w==='müde'&&F.kraftStufe(K.platt-1).w==='platt','Kraft: frisch, müde, platt an den Grenzen');
  pruef(ev('noteWort')(1)==='überragend'&&ev('noteWort')(2.5)==='gut'&&ev('noteWort')(3.5)==='ordentlich'&&ev('noteWort')(4)==='mäßig'&&ev('noteWort')(5)==='schwach'&&ev('noteZahl')(2.5)==='2,5','Note: Wort und Zahl mit Komma');
  const t=S.teams.find(x=>x.lg===S.teams[6].lg&&x.id!==6).id;S.tag=60;const G=F.spielAnlegen(6,t,{});while(G.m<50)G.minute();W.ev('(G=>{LIVE={G,s:0,tab:"elf"};})')(G);const e=F.liveElf(),k=F.liveElfKurz(),id=G.Ss[0].xp.find(x=>x.pos!=='TW'&&G.aktionen(x.p.id).length>=3);
  pruef(/class="lv-note [a-z]+"/.test(e)&&/\d+ %/.test(e)&&/Note \d(,5)?, /.test(e)&&e.includes('lv-trend'),'Reiter Wechsel: Note, letzte Aktionen und Kraft je Spieler, für Vorleseprogramme in Worten');
  pruef((k.match(/class="lv-kurz-sp"/g)||[]).length===G.Ss[0].xp.filter(x=>!G.off.has(x.p.id)).length&&k.includes('liveAkteOeffnen('),'Reiter Spiel: Deine Elf mit einem Knopf je Spieler zur Spielakte');
  const ak=id?F.liveAkte(id.p.id):'';pruef(!!id&&ak.includes('Co-Trainer:')&&/Kraft \d+ %/.test(ak)&&/<li class="(auf|ab)">/.test(ak)&&!/undefined|NaN|null/.test(ak),'Spielakte: Note, Kraft, Aktionen mit Minute und Einschätzung des Co-Trainers',id&&ak.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,160));
  const urteile=new Set();G.Ss[0].xp.forEach(x=>urteile.add(F.coUrteil(x.p.id)));pruef([...urteile].every(u=>ev('CO_BLICK')[u]),'Co-Trainer: jedes Urteil hat einen Satz',[...urteile].join(', '));
  F.liveSpielerKlick(id.p.id);pruef(ev('LIVE').raus===id.p.id,'Klick auf einen Spieler mit freiem Wechsel wählt ihn zum Auswechseln');
  F.liveWechselAbbrechen();G.wz[0]=99;F.liveSpielerKlick(id.p.id);const e2=F.liveElf();pruef(ev('LIVE').akte===id.p.id&&!ev('LIVE').raus&&e2.includes('lv-akte')&&e2.includes('data-nur-akte'),'Ohne freien Wechsel zeigt der Klick nur die Spielakte');}

console.log(probleme.length?`\n${probleme.length} Probleme:\n- ${probleme.join('\n- ')}`:'\nAlles in Ordnung.');
if(probleme.length)process.exitCode=1;
