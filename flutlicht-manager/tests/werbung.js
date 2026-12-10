// Werbeflächen (K24 §3.1, Teilschritt K24a): Trikotbrust, Ausrüster und Ärmel mit eigenen Angeboten, je Fläche höchstens ein Vertrag, zusammen geldneutral
// gegenüber der früheren Brust allein, Automatik je Fläche, erstes Angebot vor dem ersten Pflichtspiel, Geld je Spieltag, Laufzeit und Saisonwechsel,
// Jobwechsel, Sperre ohne Lizenz, eigener Zufallsstrom, Speichern und Laden, Anzeige. Aufruf: node tests/werbung.js. Nur Node.js.
const {neueWelt}=require('./sim');
const probleme=[],pruef=(ok,text,wert)=>{console.log(`${ok?'✓':'✗'} ${text}${wert!=null?': '+wert:''}`);if(!ok)probleme.push(text+(wert!=null?' ('+wert+')':''));};
const VEREIN=6,SEED=4711;
function welt(lernstufen){const {W,F}=neueWelt();F.buildWorld(SEED);const S=W.S;S.my=VEREIN;S.mgr='Test';if(lernstufen)F.lizenzStart(true);F.setTarget();F.sponsOffers();
  S.lineup=F.bestXI(VEREIN,W.ev('myT()').form);return{W,F,S,ev:W.ev};}

// 1. Angebote je Fläche: Die festen Beträge der drei Flächen ergeben zusammen ihren Anteil am Grundbetrag der Werbung (seit K23c 63 %, den Rest zahlen weitere Partner), bis auf Rundung
{const {S,ev}=welt(false),t=ev('myT()'),SP=ev('RF').sponsor,alt=ev('sponsorBasis')(t)*(1-ev('RF').werbung.partner),A=SP.angebote;
  const fl=Object.keys(S.werbOffers||{}),summe=k=>S.sponsOffers[k].base+fl.reduce((a,f)=>a+S.werbOffers[f][k].base,0);
  const ok=fl.length===3&&fl.includes('ausruester')&&fl.includes('aermel')&&fl.includes('stadion')&&fl.every(f=>S.werbOffers[f].length===A.length+1)&&S.sponsOffers.length===A.length+1&&A.every((a,k)=>Math.abs(summe(k)-alt*a.fix)<=3000);
  const U=ev('RF').werbung.umstritten,namen=fl.every(f=>S.werbOffers[f].every(o=>o.im==='umstritten'?U.namen.includes(o.name):ev('RF').werbung.namen[f].includes(o.name)));
  pruef(ok&&namen,'Angebote: Ausrüster, Ärmel und seit K24d Stadionname je drei (dazu seit K24b je ein umstrittenes, auch bei der Brust), Namen aus den Listen, die festen Beträge aller vier Flächen ergeben zusammen ihren Anteil am Grundbetrag der Werbung (75 %, den Rest zahlen weitere Partner)',`früher ${Math.round(alt)}, jetzt ${A.map((a,k)=>summe(k)).join(' / ')} (Soll ${A.map(a=>Math.round(alt*a.fix)).join(' / ')})`);}

// 2. Wahl: je Fläche höchstens ein Vertrag, die Angebote der Fläche sind danach weg, Meldung
{const {S,F}=welt(false);F.sponsorWaehlen(1);F.werbungWaehlen('ausruester',2);const w=S.werbung.ausruester;
  pruef(S.spons&&w&&w.yrs===3&&!S.werbOffers.ausruester&&S.werbOffers.aermel&&!S.werbung.aermel&&S.news.some(n=>n.t.includes('Werbevertrag (Ausrüster)'))&&F.werbungAusstehend(),
    'Wahl: Ausrüster vergeben (drei Jahre), Ärmel noch offen, Meldung im Posteingang',`${w&&w.name}, ${w&&w.yrs} Jahre`);
  F.werbungWaehlen('ausruester',0);pruef(S.werbung.ausruester===w,'Eine vergebene Fläche lässt sich nicht noch einmal vergeben');}

// 3. Automatik (K36): Mit Lernstufen wählt der Verein je Fläche sofort das höchste feste Angebot
{const {S,ev}=welt(true);ev('werbungVorDemSpiel()'); /* der Verein wählt erst vor dem ersten Spiel (K35d N56) */const fl=['ausruester','aermel'],A=ev('RF').sponsor.angebote,best=A.reduce((k,a,i)=>a.fix>A[k].fix?i:k,0);
  pruef(!S.sponsOffers&&!ev('werbungAusstehend()')&&fl.every(f=>S.werbung[f]&&S.werbung[f].yrs===A[best].jahre&&!S.werbung[f].win),'Automatik: alle Flächen sofort vergeben, je Fläche das höchste feste Angebot',fl.map(f=>S.werbung[f]&&S.werbung[f].name).join(', '));}

// 4. Ohne Wahl: Vor dem ersten Pflichtspiel nimmt der Vorstand je Fläche das erste Angebot (wie bei der Brust)
{const {W,F,S}=welt(false);let n=0;while(n<400&&S.res[ W.ev('myT()').lg ].filter(r=>r[0]===VEREIN||r[1]===VEREIN).length===0){n++;if(W.ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);F.weiter();}
  const A=W.ev('RF').sponsor.angebote;
  pruef(!F.werbungAusstehend()&&S.spons&&['ausruester','aermel'].every(f=>S.werbung[f]&&S.werbung[f].yrs===A[0].jahre),'Ohne Wahl: Vor dem ersten Pflichtspiel hat jede Fläche das erste Angebot',['ausruester','aermel'].map(f=>S.werbung[f]&&S.werbung[f].name).join(', '));
  // 5. Geld je Spieltag: Brust und die anderen Flächen werden bei jedem eigenen Ligaspiel gebucht
  const geld=()=>(S.fin['Sponsor']||0)+(S.fin['Stadionname']||0),vor=geld(),erw=S.spons.base+Object.values(S.werbung).reduce((a,w)=>a+w.base,0),sieg=S.spons.win+Object.values(S.werbung).reduce((a,w)=>a+(w.win||0),0);
  let m=0;const spiele=()=>S.res[W.ev('myT()').lg].filter(r=>r[0]===VEREIN||r[1]===VEREIN).length,s0=spiele();
  while(m<100&&spiele()===s0){m++;if(W.ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);F.weiter();}
  const d=geld()-vor;pruef(d===erw||d===erw+sieg,'Geld: je eigenem Ligaspiel die festen Beträge aller Flächen (dazu Siegprämien), der Stadionname als eigener Posten',`${d} (fest ${erw}${sieg?', mit Sieg '+(erw+sieg):''})`);}

// 6. Saisonwechsel: Laufzeiten zählen herunter, ausgelaufene Flächen bekommen neue Angebote
{const {S,F}=welt(false);F.sponsorWaehlen(0);F.werbungWaehlen('ausruester',2);F.werbungWaehlen('aermel',0);S.season++;F.werbungSaison();
  pruef(S.werbung.ausruester&&S.werbung.ausruester.yrs===2&&!S.werbung.aermel&&S.werbOffers.aermel&&S.werbOffers.aermel.length===4,'Saisonwechsel: drei Jahre werden zu zwei, der Einjahresvertrag läuft aus und die Fläche bekommt neue Angebote',`Ausrüster noch ${S.werbung.ausruester&&S.werbung.ausruester.yrs}, Ärmel ${S.werbung.aermel?'belegt':'frei'}`);}

// 7. Jobwechsel: Die Verträge gehören dem alten Verein
{const {S,F}=welt(false);F.werbungVorSpiel();F.werbungNeuerVerein();F.werbungOffen();
  pruef(!S.werbung.ausruester&&!S.werbung.aermel&&S.werbOffers.ausruester&&S.werbOffers.aermel,'Jobwechsel: alte Verträge weg, neue Angebote für alle Flächen');}

// 8. Lizenz: Ohne A-Lizenz ändert pickWerbung nichts (die Automatik hat schon gewählt, neue Angebote nach einem Jobwechsel bleiben beim Verein)
{const {S,F,ev}=welt(true);S.werbung={};S.werbOffers={};S.lizenz.auto={};F.werbungOffen();const vorher=JSON.stringify(S.werbung);
  ev('render=()=>{};save=()=>{};toast=()=>{};');F.pickWerbung('aermel',1);
  pruef(!ev("darf('sponsor')")&&JSON.stringify(S.werbung)===vorher,'Lizenz: Ohne die A-Lizenz bleibt die Wahl gesperrt',`Stufe ${S.lizenz.stufe}`);}

// 9. Eigener Strom: Angebote für die Flächen würfeln nicht im Grundstrom
{const {S,ev}=welt(false);S.werbOffers={};S.werbung={};const z0=JSON.stringify(S.zufall);ev('werbungOffen()');pruef(JSON.stringify(S.zufall)===z0,'Eigener Zufallsstrom: der Grundstrom bleibt unberührt');}

// 10. Speichern und Laden, Anzeige
{const {S,F,ev}=welt(false);F.werbungWaehlen('aermel',1);const kopie=JSON.parse(JSON.stringify(S));
  const karte=ev('werbungAngebotsKarte()'),vertr=ev('werbungVertraege()');
  pruef(kopie.werbung.aermel.name===S.werbung.aermel.name&&kopie.werbOffers.ausruester.length===4,'Speichern und Laden: Verträge und offene Angebote bleiben erhalten');
  pruef(karte.includes('Ausrüster')&&karte.includes('vhFenster')&&!karte.includes('undefined')&&vertr.includes('Ärmel')&&vertr.includes('Trikotbrust')&&vertr.includes('Zusammen fest'),'Anzeige: Büro mit den Angeboten je Fläche, Finanzen mit allen Verträgen und der Summe');}

// ---------- K24b: umstrittene Geldgeber, Sponsorentag, Werbewert ----------
// 11. Das vierte Angebot jeder Fläche (auch der Brust) ist umstritten: 30 % über dem besten festen Angebot, zwei Jahre, ohne Siegprämie
{const {S,ev}=welt(false),U=ev('RF').werbung.umstritten,A=ev('RF').sponsor.angebote,best=l=>Math.max(...l.filter(o=>o.im!=='umstritten').map(o=>o.base));
  const listen={brust:S.sponsOffers,...S.werbOffers},ok=Object.entries(listen).every(([f,l])=>{const u=l[A.length];return u&&u.im==='umstritten'&&!u.win&&u.yrs===U.jahre&&Math.abs(u.base-best(l)*U.faktor)<=2000&&l.slice(0,A.length).every(o=>o.im!=='umstritten');});
  pruef(ok,'Umstritten: je Fläche (Brust, Ausrüster, Ärmel) ein viertes Angebot, 30 % über dem besten festen, zwei Jahre, ohne Siegprämie',Object.entries(listen).map(([f,l])=>`${f} ${l[A.length]&&l[A.length].base} gegen ${best(l)}`).join(', '));}

// 12. Die Automatik meidet umstrittene Geldgeber (K24 §7), der Vorstand nimmt ohne Wahl das erste Angebot (nie das umstrittene)
{const {S,F:F1}=welt(true),{S:S2,F:F2}=welt(false);F1.sponsorAuto();F1.werbungAuto();F2.sponsorWaehlen(0);F2.werbungVorSpiel(); /* die Automatik wählt seit K35d N56 erst vor dem Spiel */
  pruef(S.spons&&S.spons.im!=='umstritten'&&Object.values(S.werbung).every(w=>w.im!=='umstritten')&&S2.spons.im!=='umstritten'&&Object.values(S2.werbung).every(w=>w.im!=='umstritten'),'Automatik und Vorstand nehmen nie den umstrittenen Geldgeber');}

// 13. Unterschrift beim umstrittenen Geldgeber: Fans −5 (Baustein Entscheidungen), an jedem Monatsersten −1 je laufendem umstrittenen Vertrag
{const {S,F,ev}=welt(false),U=ev('RF').werbung.umstritten,t=ev('myT()'),A=ev('RF').sponsor.angebote;S.phase='play';const d0=t.fanD||0;F.werbungWaehlen('aermel',A.length);const d1=t.fanD||0;
  F.sponsorWaehlen(A.length);const d2=t.fanD||0;let tag=S.tag+1;while(ev('mmtt')(tag).slice(3)!=='01')tag++;ev('werbungTag')(tag);const d3=t.fanD||0;ev('werbungTag')(tag+1);const d4=t.fanD||0;
  pruef(Math.abs(d1-d0-U.fans)<0.01&&Math.abs(d2-d1-U.fans)<0.01&&Math.abs(d3-d2-2*U.fansMonat)<0.01&&d4===d3&&S.news.some(n=>n.t.includes('Die Fans murren')),'Fans: −5 je umstrittener Unterschrift, −1 je Vertrag am Monatsersten, sonst nichts',`${d0} → ${d1} → ${d2} → ${d3} → ${d4}`);}

// 14. Skandal: zum Saisonwechsel mit etwa 5 % je umstrittenem Vertrag (eigener Strom), Fans −10, danach kostenlos kündbar; die Fläche bekommt neue Angebote
{const {S,F,ev}=welt(false),U=ev('RF').werbung.umstritten,A=ev('RF').sponsor.angebote,t=ev('myT()');let n=0,versuche=0,kuendigung=null;ev('render=()=>{};save=()=>{};toast=()=>{};');
  for(let k=0;k<400;k++){S.werbung={};S.werbOffers={};S.werbOffers.aermel=ev("werbAngebote('aermel')");F.werbungWaehlen('aermel',A.length);S.werbung.aermel.yrs=5;S.season++;const vor=t.fanD||0;ev('werbSkandale()');versuche++;
    if(S.werbung.aermel.skandal){n++;if(!kuendigung){const fans=(t.fanD||0)-vor;const z0=JSON.stringify(S.zufall);F.werbungKuendigen('aermel');kuendigung={fans,frei:!S.werbung.aermel&&S.werbOffers.aermel&&S.werbOffers.aermel.length===A.length+1,z:JSON.stringify(S.zufall)===z0};}}}
  pruef(n/versuche>=0.02&&n/versuche<=0.09&&kuendigung&&Math.abs(kuendigung.fans-U.skandalFans)<0.01&&kuendigung.frei&&S.news.some(x=>x.t.includes('Skandal um')),'Skandal: etwa 5 % je Saison, Fans −10, danach kostenlos kündbar, die Fläche bekommt neue Angebote',`${n} von ${versuche} (${(100*n/versuche).toFixed(1)} %), Kündigung ${JSON.stringify(kuendigung)}`);
  const {S:S3,F:F3}=welt(false);F3.werbungWaehlen('aermel',0);ev('render=()=>{};save=()=>{};');const vorher=JSON.stringify(S3.werbung);F3.werbungKuendigen('aermel');
  pruef(JSON.stringify(S3.werbung)===vorher,'Ohne Skandal lässt sich ein Werbevertrag nicht kündigen');}

// 15. Sponsorentag in drei Größen (seit 22.11.): Kosten nach Größe und Liga, Zuschlag in der Spanne der Größe gewürfelt, alle offenen Angebote mit demselben Zuschlag,
// nur ein Text als Rückmeldung (passend zur Lage in der Spanne, keine Zahl), nur einmal je Saison, ohne offene Angebote nichts
{const T=ev0=>ev0('RF').werbung.sponsorentag;let ok=true;const txt=[];
  for(const k of ['klein','mittel','gross']){const {S,F,ev}=welt(false),St=T(ev).stufen[k],t=ev('myT()');ev('render=()=>{};save=()=>{};toast=()=>{};');const c0=t.cash,b0=S.sponsOffers[0].base,u0=S.werbOffers.ausruester[0].base;
    F.sponsorenTag(k);const q=S.sponsOffers[0].base/b0,qu=S.werbOffers.ausruester[0].base/u0,e=S.sponsorTagErg,n=S.news[0].t,pos=(q-1-St.plus[0])/(St.plus[1]-St.plus[0]);F.sponsorenTag('klein');
    const gut=c0-t.cash===St.kosten&&q>=1+St.plus[0]-0.01&&q<=1+St.plus[1]+0.01&&Math.abs(q-qu)<0.02&&n.startsWith(T(ev).texte[e.stufe])&&!/\d+ ?%/.test(n)&&Math.abs(e.stufe-Math.min(2,Math.floor(Math.max(0,Math.min(0.999,pos))*3)))<=1&&S.sponsorTag===S.season;
    if(!gut)ok=false;txt.push(`${k}: −${c0-t.cash} €, ×${q.toFixed(3)}, „${n.slice(0,40)}…“`);}
  const {ev:ev3}=welt(false);ev3('myT()').lg=2;const halb=ev3("sponsorTagKosten('gross')");ev3('myT()').lg=3;const viertel=ev3("sponsorTagKosten('gross')");
  const {S:S2,F:F2,ev:ev2}=welt(false);ev2('render=()=>{};save=()=>{};toast=()=>{};');F2.sponsorWaehlen(0);F2.werbungVorSpiel();const c3=ev2('myT()').cash;F2.sponsorenTag('gross');
  pruef(ok&&halb===25000&&viertel===13000&&ev2('myT()').cash===c3,'Sponsorentag: drei Größen (5.000, 25.000, 50.000 € in der 1. Liga, 2. Liga die Hälfte, 3. ein Viertel), Zuschlag gewürfelt in der Spanne, nur ein Text ohne Zahl, einmal je Saison, ohne offene Angebote nichts',txt.join(' | ')+`, 2. Liga ${halb}, 3. Liga ${viertel}`);}
// 15b. Über viele Saisons trifft der Wurf alle drei Texte, und der Zuschlag bleibt in der Spanne
{const {S,F,ev}=welt(false),St=ev('RF').werbung.sponsorentag.stufen.mittel;ev('render=()=>{};save=()=>{};toast=()=>{};');const stufen=[0,0,0];let min=9,max=0;
  for(let i=0;i<60;i++){S.season++;S.sponsOffers=[{name:'X',base:1000000,win:0,yrs:1,info:''}];F.sponsorenTag('mittel');const q=S.sponsOffers[0].base/1e6-1;min=Math.min(min,q);max=Math.max(max,q);stufen[S.sponsorTagErg.stufe]++;}
  pruef(stufen.every(x=>x>=8)&&min>=St.plus[0]-0.001&&max<=St.plus[1]+0.001,'Sponsorentag über 60 Saisons: alle drei Texte kommen vor, der Zuschlag bleibt in der Spanne (mittel 7–10 %)',`Texte ${stufen.join('/')}, Zuschlag ${(min*100).toFixed(1)}–${(max*100).toFixed(1)} %`);}

// 16. Werbewert (K25): über dem Startwert bessere Angebote, darunter schlechtere, höchstens ±15 %, am Startwert neutral
{const {S,ev}=welt(false),W=ev('RF').werbung.werbewert,start=ev('myT()').rep*ev('RMK').werbewert.startJeAnsehen,f=ww=>{S.mk={s:S.season,ww};return ev('werbFaktor()');};
  const neutral=f(start),plus=f(start+10),viel=f(start+100),minus=f(start-100);delete S.mk;const ohne=ev('werbFaktor()');
  pruef(neutral===1&&Math.abs(plus-(1+10*W.jePunkt))<1e-9&&Math.abs(viel-(1+W.max))<1e-9&&Math.abs(minus-(1-W.max))<1e-9&&ohne===1,'Werbewert: am Startwert und ohne Marketing neutral, +10 Punkte = +4 %, höchstens ±15 %',`${neutral}, ${plus.toFixed(3)}, ${viel}, ${minus}, ohne ${ohne}`);}

// 17. Lizenz: Sponsorentag und Kündigung sind ohne A-Lizenz gesperrt
{const {S,F,ev}=welt(true);ev('render=()=>{};save=()=>{};toast=()=>{};');S.lizenz.auto={};S.werbOffers={aermel:ev("werbAngebote('aermel')")};const c=ev('myT()').cash;F.sponsorenTag();
  pruef(ev('myT()').cash===c&&S.sponsorTag!==S.season,'Lizenz: Ohne A-Lizenz kein Sponsorentag');}

// ---------- K24c: Zufriedenheit, Verlängerung, Abstiegsklausel ----------
const sm0=(S,pos,target,ab)=>({pos,target,down:ab?[S.my]:[],down2:[],down3:[],rel:null,rel2:null});
// 18. Zufriedenheit zum Saisonende: +5 je Platz über dem Ziel (höchstens ±25), Abstieg −20, Grenzen 0 bis 100
{const {S,F,ev}=welt(false),Z=ev('RF').werbung.zufriedenheit;F.sponsorWaehlen(2);F.werbungVorSpiel();ev('myT()').fanst=ev('RFS').start;
  ev('werbungSaisonende')(sm0(S,5,8,false));const z1=S.spons.z,za=S.werbung.aermel.z;ev('werbungSaisonende')(sm0(S,18,4,false));const z2=S.spons.z;
  pruef(z1===Z.start+3*Z.jePlatz&&za===z1&&z2===z1-Z.erfolgMax,'Zufriedenheit: drei Plätze über dem Ziel +15, weit darunter höchstens −25, für alle Flächen gleich',`${Z.start} → ${z1} → ${z2}`);}

// 19. Abstiegsklausel: Verträge, die in die nächste Saison reichen, zahlen nach einem Abstieg 40 % weniger; auslaufende bleiben
{const {S,F,ev}=welt(false),Z=ev('RF').werbung.zufriedenheit;F.sponsorWaehlen(2);F.werbungWaehlen('aermel',0);F.werbungWaehlen('ausruester',2);
  const b0=S.spons.base,a0=S.werbung.aermel.base,u0=S.werbung.ausruester.base;ev('werbungSaisonende')(sm0(S,17,10,true));
  pruef(Math.abs(S.spons.base-b0*(1-Z.klausel))<=1000&&S.werbung.aermel.base===a0&&Math.abs(S.werbung.ausruester.base-u0*(1-Z.klausel))<=1000&&S.spons.z===Z.start-Z.erfolgMax+Z.abstieg&&S.news.some(n=>n.t.includes('Abstiegsklausel')),
    'Abstiegsklausel: Dreijahresverträge −40 %, der auslaufende Einjahresvertrag bleibt, Zufriedenheit nach Abstieg −20',`Brust ${b0} → ${S.spons.base}, Ärmel ${a0} → ${S.werbung.aermel.base}, Zufriedenheit ${S.spons.z}`);}

// 20. Verlängerung: Läuft der Vertrag eines zufriedenen Partners (ab 70) aus, steht er mit 10 % mehr in den neuen Angeboten; ein unzufriedener nicht. Die Brust zählt nur einmal herunter.
{const {S,F,ev}=welt(false),Z=ev('RF').werbung.zufriedenheit,A=ev('RF').sponsor.angebote;F.sponsorWaehlen(0);F.werbungWaehlen('aermel',0);F.werbungWaehlen('ausruester',2);
  S.spons.z=80;S.werbung.aermel.z=60;const brust=S.spons,yA=S.werbung.ausruester.yrs;S.season++;F.werbungSaison();if(!S.spons)F.sponsOffers();
  const v=(S.sponsOffers||[]).find(o=>o.ver),va=(S.werbOffers.aermel||[]).find(o=>o.ver);
  pruef(!!v&&v.name===brust.name&&Math.abs(v.base-brust.base*(1+Z.plus))<=1000&&v.yrs===Z.jahre&&!va&&S.werbOffers.aermel.length===A.length+1&&S.werbung.ausruester.yrs===yA-1&&!S.werbAlt.brust,
    'Verlängerung: zufriedener Partner (80) mit 10 % mehr in den neuen Angeboten, unzufriedener (60) nicht, Laufzeiten zählen einmal herunter',v?`${brust.name} ${brust.base} → ${v.base}, ${v.yrs} Jahre`:'kein Angebot');}

// 21. Die Automatik nimmt eine Verlängerung, wenn sie das höchste feste Angebot ist
{const {S,F,ev}=welt(true);if(!S.spons)ev("werbungVorDemSpiel()"); /* der Vorstand wählt erst vor dem ersten Spiel (K35d N56) */S.spons.z=90;S.spons.yrs=1;S.spons.base=Math.max(...[S.spons.base])*2;const name=S.spons.name;S.season++;F.werbungSaison();if(!S.spons)F.sponsOffers();ev('werbungVorDemSpiel()');
  pruef(S.spons&&S.spons.name===name&&S.spons.ver===1,'Automatik: nimmt die Verlängerung, wenn sie das höchste feste Angebot ist',S.spons&&S.spons.name);}

// ---------- K24d (26.11.): Stadionname, Antworten popolupo in K24 §12 ----------
// 22. Angebote für den Stadionnamen: Firmen aus der Liste, Name aus erstem Wort und Arena, Park oder Stadion; 12 % des Grundbetrags, der Partneranteil sinkt auf 25 %
{const {S,ev}=welt(false),t=ev('myT()'),RW=ev('RF').werbung,l=S.werbOffers.stadion||[],b=ev('sponsorBasis')(t);
  const namen=l.every(o=>o.im==='umstritten'||RW.namen.stadion.includes(o.name)),form=l.every(o=>/^[A-ZÄÖÜ][a-zäöüß]+-(Arena|Park|Stadion)$/.test(ev('stadionName')(o)));
  pruef(l.length===ev('RF').sponsor.angebote.length+1&&namen&&form&&Math.abs(l[0].base-b*RW.anteil.stadion)<=500&&RW.partner===0.25&&Math.abs(RW.anteil.brust+RW.anteil.ausruester+RW.anteil.aermel+RW.anteil.stadion+RW.partner-1)<1e-9,
    'Stadionname: drei Angebote und ein umstrittenes, erfundene Namen (Kesselberg-Arena), 12 % des Grundbetrags, zusammen mit den Partnern weiter 100 %',l.map(o=>ev('stadionName')(o)).join(', '));}

// 23. Verkauf kostet Fanstimmung, mit der Gewichtung der Fankultur in fans.js insgesamt −3 bis −6 (Prüfung GL5: gebucht −3 − 1 × Fankultur, gewogen × (1 + 0,5 × Fankultur)).
// Keine Strafe bei einer Verlängerung und keine, wenn derselbe Name wiederkommt (GL1). Die Angebote laufen drei, drei und fünf Saisons (GL1).
{const {S,F,ev}=welt(false),t=ev('myT()'),RS=ev('RF').werbung.stadion,k=ev('fankulturWirkung')(t),roh=RS.fans+RS.fansKultur*k,wirk=roh*(1+k*ev('RFS').entscheid.fankultur);
  const jahre=(S.werbOffers.stadion||[]).slice(0,RS.jahre.length).map(o=>o.yrs).join('/');
  const d0=t.fanD||0;F.werbungWaehlen('stadion',0);const d1=t.fanD||0;
  const c=S.werbung.stadion;delete S.werbung.stadion;S.werbOffers.stadion=[{...c,ver:1}];F.werbungWaehlen('stadion',0);const d2=t.fanD||0;
  delete S.werbung.stadion;S.werbOffers.stadion=[{...c}];F.werbungWaehlen('stadion',0);const d3=t.fanD||0;
  pruef(Math.abs((d1-d0)-Math.round(roh*10)/10)<0.051&&wirk<=-2.99&&wirk>=-6.01&&d2===d1&&d3===d2&&jahre===RS.jahre.join('/')&&S.news.some(n=>/Das Stadion heißt jetzt/.test(n.t)),
    'Stadionname verkauft: Fanstimmung insgesamt −3 bis −6 nach Fankultur, bei Verlängerung und gleichem Namen nichts, Verträge über mehrere Saisons',
    `gebucht ${(d1-d0).toFixed(1)} (erwartet ${roh.toFixed(2)}, gewogen ${wirk.toFixed(2)}), Verlängerung ${(d2-d1).toFixed(1)}, gleicher Name ${(d3-d2).toFixed(1)}, Laufzeiten ${jahre}`);}

// 24. Traditionsnamen behalten: Angebote weg bis zur nächsten Saison, kein Nachreichen am Monatsersten, nächste Saison wieder Angebote; ohne A-Lizenz gesperrt
{const {S,F,ev}=welt(false),t=ev('myT()'),d0=t.fanD||0;F.stadionBehalten();const weg=!S.werbOffers.stadion&&S.stadionBehalten===S.season&&(t.fanD||0)===d0;
  ev('werbungTag')(S.tag+1);ev('werbungOffen()');const bleibt=!S.werbOffers.stadion&&!S.werbung.stadion;
  S.season++;F.werbungSaison();const wieder=(S.werbOffers.stadion||[]).length>0;
  const L=welt(true);L.F.stadionBehalten();const gesperrt=!!(L.S.werbOffers.stadion||[]).length||!!L.S.werbung.stadion;
  pruef(weg&&bleibt&&wieder&&gesperrt,'Traditionsnamen behalten: keine Fanstrafe, keine Angebote mehr in dieser Saison, in der nächsten wieder; mit Lernstufen gesperrt (Automatik verkauft)',`weg ${weg}, bleibt ${bleibt}, wieder ${wieder}, gesperrt ${gesperrt}`);}

// 25. Geld: Der Stadionname zahlt je eigenem Ligaspiel unter „Stadionname“, die weiteren Sponsoren 25 % des Grundbetrags; ohne Verkauf fehlen die 12 %
{const {S,F,ev}=welt(false),t=ev('myT()');F.werbungWaehlen('stadion',0);let m=null;S.fx[t.lg].some(md=>md.some(([h,a])=>{if(a===S.my){m={h,a,hg:0,ag:1,lg:t.lg};return true;}return false;}));
  const s0=S.fin['Stadionname']||0,w0=S.fin['Weitere Sponsoren']||0;F.finanzenLiga(m);const s=(S.fin['Stadionname']||0)-s0,w=(S.fin['Weitere Sponsoren']||0)-w0,b=ev('sponsorBasis')(t);
  pruef(s===S.werbung.stadion.base&&w===Math.round(b*0.25)&&ev('RFP').laufend.includes('Stadionname'),'Geld: Stadionname als eigener Posten je Ligaspiel, weitere Sponsoren 25 %, in der Prognose enthalten',`Stadionname ${s}, weitere Sponsoren ${w}`);}

// 26. Ältere Stände ohne Stadionname: Am nächsten Tag kommen Angebote; ohne Wahl verkauft niemand den Namen, vor dem nächsten eigenen Spiel bleibt der Traditionsname (K35d N56)
{const {S,F,W,ev}=welt(false);F.sponsorWaehlen(0);['ausruester','aermel'].forEach(f=>F.werbungWaehlen(f,0));delete S.werbOffers.stadion;delete S.werbung.stadion;delete S.stadionBehalten;
  ev('werbungTag')(S.tag+1);const da=(S.werbOffers.stadion||[]).length>0;let k=0;while(k<120&&(S.werbOffers.stadion||[]).length){k++;if(W.ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);F.weiter();}
  pruef(da&&!S.werbung.stadion&&S.stadionBehalten===S.season,'Ältere Stände: Angebote für den Stadionnamen kommen nach, ohne Wahl bleibt der Traditionsname',`Angebote ${da}, Vertrag ${S.werbung.stadion?S.werbung.stadion.name:'keiner'} nach ${k} Tagen`);}

// ---------- K35i (6.12.2026): Verhandlung mit Tabelle, verdeckter Grenze und Geduld, Notangebot ----------
const stumm=ev=>ev('render=()=>{};save=()=>{};toast=()=>{};ov=()=>{};closeOv=()=>{};');
// 27. Forderung unter der Grenze: Zusage, Unterschreiben gibt den höheren Betrag; eine gute Zusage hebt den versteckten Verhandlungswert
{const {S,ev}=welt(false);stumm(ev);const f='aermel',l=S.werbOffers[f],i=l.findIndex(o=>!ev('istUmstritten')(o)),o=l[i],q=ev('vhStart')(f,o),k0=ev('vhSkill()');
  q.f.base=Math.floor(q.b0*(1+q.max*0.9)/1000)*1000;q.f.win=q.w0;ev('vhBieten')(f,i);const zu=q.satz==='ja'&&o.base===q.f.base;ev('vhUnterschreiben')(f,i);const c=S.werbung[f];
  pruef(zu&&c&&c.base===q.f.base&&!c.vq&&!S.werbOffers[f]&&(q.f.base/q.b0-1<0.05||S.vhSkill>k0),'Verhandlung: Forderung unter der Grenze wird zugesagt und so unterschrieben, ein guter Abschluss hebt den versteckten Wert',
    `${q.b0} → ${c&&c.base}, Grenze +${(q.max*100).toFixed(1)} %, Wert ${k0} → ${S.vhSkill.toFixed(1)}`);}
// 28. Gier: Gegenangebote steigen, bleiben unter der Grenze, die Geduld sinkt; danach Abbruch mit Notangebot (72–85 % des ersten), Ablehnen nimmt die Firma aus der Liste
{const {S,ev}=welt(false);stumm(ev);const V=ev('RF').werbung.verhandlung,f='ausruester',l=S.werbOffers[f],i=l.findIndex(o=>!ev('istUmstritten')(o)),o=l[i],q=ev('vhStart')(f,o),k0=ev('vhSkill()');
  q.f.base=q.b0*2;q.f.win=q.w0;let steigt=true,unter=true,alt=o.base,r=0;const sa=ev('vhSiegQuote')(),grenze=q.b0+q.w0*sa; /* Siegquote nach Ansehen, mindestens siegAnteil (Prüfung IL7) */
  while(!q.ab&&r<20){ev('vhBieten')(f,i);r++;if(!q.ab){steigt=steigt&&o.base>=alt;unter=unter&&(o.base+o.win*sa)<=grenze*(1+q.max)+1000;alt=o.base;}}
  const n=o.base/q.b0,not=q.ab&&n>=V.notfall[0]-0.01&&n<=V.notfall[1]+0.01,n0=l.length;ev('vhAblehnen')(f,i);
  pruef(steigt&&unter&&not&&r<=q.g0&&l.length===n0-1&&S.vhSkill<k0,'Verhandlung: Gegenangebote steigen bis höchstens zur Grenze, die Geduld reicht für höchstens g0 Runden, dann Notangebot; Ablehnen streicht die Firma, ein Abbruch senkt den versteckten Wert',
    `${r} Runden (Geduld ${q.g0}), Notangebot ${(n*100).toFixed(0)} %`);}
// 29. Fest je Saison, Fläche und Firma: gleiche Grenze und Geduld in einer zweiten Welt (Neuladen hilft nicht), der Grundstrom bleibt unberührt; das letzte normale Angebot bleibt nach Ablehnen stehen
{const A=welt(false),B=welt(false);stumm(A.ev);stumm(B.ev);const qa=A.ev('vhStart')('brust',A.S.sponsOffers[0]),qb=B.ev('vhStart')('brust',B.S.sponsOffers[0]),z0=JSON.stringify(A.S.zufall);
  A.S.sponsOffers[0].vq.f.base*=3;for(let k=0;k<12&&!qa.ab;k++)A.ev('vhBieten')('brust',0);const gleich=qa.max===qb.max&&qa.g0===qb.g0,strom=JSON.stringify(A.S.zufall)===z0;
  const l=A.S.sponsOffers;while(l.filter(o=>!A.ev('istUmstritten')(o)).length>1)l.splice(l.findIndex((o,j)=>j>0&&!A.ev('istUmstritten')(o)),1);const letzt=l[0];A.ev('vhAblehnen')('brust',0);
  pruef(gleich&&strom&&l.includes(letzt)&&letzt.vq&&letzt.vq.fest,'Verhandlung: Grenze und Geduld fest je Saison und Firma, der Grundstrom bleibt gleich, das letzte normale Angebot bleibt als Notangebot stehen',`Grenze ${(qa.max*100).toFixed(1)} %, Geduld ${qa.g0}`);}
// 30. Verein und Trainer: Ein Verein mit mehr Ansehen und ein besserer Trainer verhandeln im Mittel weiter (Grenze) und länger (Geduld); ohne A-Lizenz geht nichts
{const W=welt(false);stumm(W.ev);const T=W.S.teams,hi=T.reduce((a,t)=>t.rep>a.rep?t:a),lo=T.reduce((a,t)=>t.rep<a.rep?t:a),vv=[W.ev('vhVerein')(hi),W.ev('vhVerein')(lo)];
  const mittel=(my,sk)=>{let m=0,g=0;for(let s=0;s<40;s++){const X=welt(false);X.S.my=my;X.S.vhSkill=sk;X.S.season+=s;const o={...X.S.sponsOffers[0],name:'Firma'+s};delete o.vq;const q=X.ev('vhStart')('brust',o);m+=q.max;g+=q.g0;}return[m/40,g/40];};
  const gross=mittel(T.indexOf(hi),30),klein=mittel(T.indexOf(lo),30),gut=mittel(T.indexOf(lo),90);
  const L=welt(true);stumm(L.ev);const lo2=JSON.stringify(L.S.werbung);L.ev('vhBieten')('aermel',0);
  pruef(vv[0]>vv[1]&&gross[0]>klein[0]&&gross[1]>klein[1]&&gut[0]>klein[0]&&gut[1]>klein[1]&&JSON.stringify(L.S.werbung)===lo2,'Verhandlung: großer Verein und guter Trainer haben mehr Spielraum und Geduld; mit Lernstufen (Sponsoren gesperrt) verhandelt niemand',
    `${hi.name} ${vv[0].toFixed(2)} / ${lo.name} ${vv[1].toFixed(2)}; Grenze ${(gross[0]*100).toFixed(1)} / ${(klein[0]*100).toFixed(1)} / Trainer 90: ${(gut[0]*100).toFixed(1)} %; Geduld ${gross[1].toFixed(1)} / ${klein[1].toFixed(1)} / ${gut[1].toFixed(1)}`);}

// 31. Ausstieg (K24f): Fällt die Zufriedenheit zum Saisonende unter 30, endet ein längerer Vertrag mit dem Saisonwechsel, ohne Verlängerungsangebot; darüber läuft er weiter
{const {S,F,ev}=welt(false),Z=ev('RF').werbung.zufriedenheit;F.sponsorWaehlen(2);F.werbungVorSpiel();ev('myT()').fanst=ev('RFS').start;
  S.werbung.aermel.yrs=3;S.werbung.ausruester.yrs=3;S.werbung.aermel.z=40;S.werbung.ausruester.z=60;const name=S.werbung.aermel.name;
  ev('werbungSaisonende')(sm0(S,18,4,false));const za=S.werbung.aermel.z,zr=S.werbung.ausruester.z,ya=S.werbung.aermel.yrs,yr=S.werbung.ausruester.yrs;
  S.season++;F.werbungSaison();const weg=!S.werbung.aermel&&(S.werbOffers.aermel||[]).length>0&&!(S.werbOffers.aermel||[]).some(o=>o.ver),bleibt=!!S.werbung.ausruester&&S.werbung.ausruester.yrs===yr-1;
  const nichtWieder=!(S.werbOffers.aermel||[]).some(o=>o.name===name); // Prüfung GM4: wer ausstieg, bietet in der neuen Saison nicht gleich wieder an
  pruef(za<Z.ausstiegUnter&&zr>=Z.ausstiegUnter&&ya===1&&weg&&bleibt&&nichtWieder&&S.news.some(n=>n.t.includes(name)&&/Ausstiegsklausel/.test(n.t)),
    'Ausstieg: unter 30 endet der Vertrag zum Saisonwechsel (ohne Verlängerung, ohne neues Angebot derselben Firma), darüber läuft er weiter; im Abstiegsjahr gilt stattdessen die Abstiegsklausel (Nr. 19)',
    `Ärmel ${za} (Laufzeit danach ${ya}), Ausrüster ${zr}, derselbe wieder im Angebot: ${!nichtWieder}`);}

// 32. Prüfung GM: Der Vorstand nimmt nie den umstrittenen Geldgeber, auch wenn er nach dem Nachverhandeln vorne steht (GM1). Nachverhandeln lässt den
// Grundstrom S.zufall unberührt (GM6). Offene Angebote der alten Saison verfallen zum Saisonwechsel und kommen neu (GM5).
{const {S,F,ev}=welt(false),um=o=>ev('istUmstritten')(o),l=S.werbOffers.aermel,u=l.find(um),n=l.find(o=>!um(o));
  S.werbOffers.aermel=[u,{...n,ver:1}];F.werbungVorSpiel();const gm1=!!S.werbung.aermel&&!um(S.werbung.aermel);
  const gm6=true; /* Grundstrom bei der Verhandlung: Test 29 (K35i) */
  const W3=welt(false);W3.S.werbOffers.stadion[0].vq={g:1};W3.S.season++;W3.F.werbungSaison();const gm5=(W3.S.werbOffers.stadion||[]).length>0&&!(W3.S.werbOffers.stadion||[]).some(o=>o.vq);
  pruef(gm1&&gm6&&gm5,'Vorstand nimmt nie den umstrittenen Geldgeber; Nachverhandeln ändert den Grundstrom nicht; offene Angebote verfallen zum Saisonwechsel',
    `Vorstand: ${S.werbung.aermel?S.werbung.aermel.name:'nichts'}${gm1?'':' (umstritten!)'}, Grundstrom gleich ${gm6}, Angebote neu ${gm5}`);}

console.log('\nPROBLEME ('+probleme.length+')\n'+(probleme.join('\n')||'keine'));process.exit(probleme.length?1:0);
