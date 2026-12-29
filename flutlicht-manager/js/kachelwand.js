// Kachelwand (Welle 5b, 30.11.2026, popolupo, ohne Testlauf): das Büro als Wand aus Bildkacheln in vier Farbgruppen, nach der vom Nutzer abgenommenen
// Look-Studie konzepte/look-hell/buero.html (Variante A, „kann man absolut so lassen“). Jede Kachel führt in eine Ansicht, die es schon gibt (V.x in
// js/ansichten.js), wo nötig zu einer Karte darin (anker: Anfang ihrer Überschrift). Speichern und Einstellungen sind keine Kacheln, sondern Diskette
// und Zahnrad oben rechts im Vereinsschild (Wunsch des Nutzers).
// Schloss nach den Lernstufen (K36): Eine Kachel ist gesperrt, wenn keiner ihrer Bereiche (ber, Schlüssel in REGELN.lizenz.bereiche) schon frei ist.
// Gesperrte Kacheln sind seit K35c W5c3 tot (N7): blass, ohne Bewegung, ein Klick meldet nur kurz die Lizenz. Die Seite dahinter öffnet erst mit der Lizenz. Nur Anzeige, ohne Zufall.

// Bilder der Kacheln (viewBox 0 0 64 44), aus der Look-Studie; Trainerstab neu gezeichnet (30.11., das alte Bild war für den Nutzer nicht zu erkennen)
const BILD_TRIKOT=(x,y,s,f)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 6l6-5h4q2 3 4 0h4l6 5-3 5-3-2v14H6V9l-3 2z" fill="${f}" stroke="#23314a" stroke-width="${2/s}"/>`;
const BILD={
  zuhause:`<rect x="2" y="36" width="60" height="7" fill="#7cc46a"/><path d="M14 22l18-14 18 14v15H14z" fill="#f2d79b" stroke="#23314a" stroke-width="2.5"/><rect x="28" y="26" width="9" height="11" fill="#8a5a2b" stroke="#23314a" stroke-width="2"/><rect x="40" y="25" width="7" height="6" fill="#ffe7a3" stroke="#23314a" stroke-width="1.5"/><circle cx="54" cy="12" r="5" fill="#ffc531"/>`,
  kader:BILD_TRIKOT(10,8,1.25,'#9fd9b3')+BILD_TRIKOT(24,12,1.25,'#1e9b57'),
  aufstellung:`<rect x="6" y="4" width="52" height="36" rx="3" fill="#4cb35a" stroke="#23314a" stroke-width="2"/><g stroke="#fff" stroke-width="1.5" fill="none"><line x1="32" y1="4" x2="32" y2="40"/><circle cx="32" cy="22" r="6"/></g><g fill="#fff" stroke="#23314a"><circle cx="12" cy="22" r="3"/><circle cx="22" cy="12" r="3"/><circle cx="22" cy="32" r="3"/><circle cx="40" cy="14" r="3"/><circle cx="40" cy="30" r="3"/><circle cx="52" cy="22" r="3"/></g>`,
  taktik:`<rect x="6" y="4" width="52" height="36" rx="3" fill="#2f7d3d" stroke="#8e5a2e" stroke-width="3"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M14 12l8 8M22 12l-8 8"/></g><circle cx="44" cy="30" r="6" fill="none" stroke="#fff" stroke-width="3"/><path d="M24 26q10 10 14 2" fill="none" stroke="#ffc531" stroke-width="2.5" stroke-dasharray="3 3"/>`,
  training:`<rect x="2" y="30" width="60" height="12" fill="#4cb35a"/><g fill="#ff8a3d" stroke="#23314a" stroke-width="1.5"><path d="M10 34l5-14 5 14z"/><path d="M26 34l5-14 5 14z"/></g><circle cx="48" cy="30" r="8" fill="#fff" stroke="#23314a" stroke-width="2"/><path d="M48 24l4 4-2 5h-4l-2-5z" fill="#23314a"/>`,
  kabine:`<rect x="14" y="4" width="36" height="38" rx="2" fill="#7fa7c9" stroke="#23314a" stroke-width="2"/><g stroke="#23314a" stroke-width="2"><line x1="20" y1="9" x2="28" y2="9"/><line x1="20" y1="13" x2="28" y2="13"/></g>`+BILD_TRIKOT(20,16,1,'#1e9b57'),
  stab:`<g stroke="#23314a" stroke-width="2"><rect x="7" y="22" width="20" height="21" rx="6" fill="#2f86d1"/><rect x="37" y="20" width="20" height="23" rx="6" fill="#1e9b57"/></g><g stroke="#fff" stroke-width="2"><line x1="14" y1="25" x2="14" y2="42"/><line x1="47" y1="23" x2="47" y2="42"/></g><g stroke="#23314a" stroke-width="2"><circle cx="17" cy="14" r="6.5" fill="#ffd9b0"/><circle cx="47" cy="12" r="6.5" fill="#e0b48a"/></g><path d="M10.5 13q0-7 6.5-7t6.5 7z" fill="#e2483d" stroke="#23314a" stroke-width="1.5"/><path d="M19 12.5h8" stroke="#23314a" stroke-width="2.5" stroke-linecap="round"/><path d="M40.5 11q0-6.5 6.5-6.5t6.5 6.5q-3-2.5-6.5-2.5t-6.5 2.5z" fill="#6b4226" stroke="#23314a" stroke-width="1.5"/><path d="M42 21q5 9 10 0" fill="none" stroke="#e2483d" stroke-width="1.5"/><rect x="45" y="28" width="7" height="4" rx="2" fill="#c9d6e3" stroke="#23314a" stroke-width="1.2"/><rect x="21" y="25" width="14" height="17" rx="1.5" fill="#fffdf6" stroke="#23314a" stroke-width="2"/><rect x="25" y="23" width="6" height="4" rx="1" fill="#9fb0c4" stroke="#23314a" stroke-width="1.5"/><g stroke="#e2483d" stroke-width="1.6" stroke-linecap="round"><path d="M24 30l3 3M27 30l-3 3"/></g><circle cx="31" cy="37" r="2" fill="none" stroke="#2f86d1" stroke-width="1.6"/><path d="M27 36q2-3 3-1" fill="none" stroke="#23314a" stroke-width="1.2"/>`,
  medizin:`<rect x="12" y="12" width="40" height="28" rx="5" fill="#fff" stroke="#23314a" stroke-width="2.5"/><path d="M24 12v-5h16v5" fill="none" stroke="#23314a" stroke-width="2.5"/><path d="M29 18h6v5h5v6h-5v5h-6v-5h-5v-6h5z" fill="#e2483d"/>`,
  nachwuchs:`<rect x="2" y="32" width="60" height="10" fill="#5cbf68"/><circle cx="20" cy="14" r="6" fill="#ffd9b0" stroke="#23314a" stroke-width="2"/><rect x="15" y="20" width="10" height="14" rx="3" fill="#1e9b57" stroke="#23314a" stroke-width="2"/><circle cx="32" cy="36" r="4" fill="#fff" stroke="#23314a" stroke-width="1.5"/><rect x="38" y="6" width="22" height="13" rx="3" fill="#fff" stroke="#23314a" stroke-width="2"/><text x="49" y="16" text-anchor="middle" font-size="9" font-weight="800" fill="#23314a">U19</text>`,
  tabelle:`<rect x="14" y="5" width="36" height="37" rx="3" fill="#fffdf6" stroke="#23314a" stroke-width="2.5"/><rect x="24" y="2" width="16" height="7" rx="2" fill="#9fb0c4" stroke="#23314a" stroke-width="2"/><g fill="#23314a"><circle cx="19.5" cy="16" r="2.3"/><circle cx="19.5" cy="25" r="2.3"/><circle cx="19.5" cy="34" r="2.3"/></g><g stroke="#9fb0c4" stroke-width="3"><line x1="24" y1="16" x2="45" y2="16"/><line x1="24" y1="25" x2="42" y2="25"/></g><line x1="24" y1="34" x2="44" y2="34" stroke="#1e9b57" stroke-width="3"/>`,
  spielplan:`<rect x="10" y="6" width="44" height="36" rx="3" fill="#fff" stroke="#23314a" stroke-width="2.5"/><rect x="10" y="6" width="44" height="10" fill="#e2483d" stroke="#23314a" stroke-width="2.5"/><g fill="#c9d6e3"><rect x="15" y="21" width="7" height="6"/><rect x="25" y="21" width="7" height="6"/><rect x="15" y="31" width="7" height="6"/><rect x="25" y="31" width="7" height="6"/></g><circle cx="43" cy="31" r="7" fill="#fff" stroke="#23314a" stroke-width="2"/><path d="M43 26l3 3-1 4h-4l-1-4z" fill="#23314a"/>`,
  pokal:`<path d="M20 6h24v8q0 14-12 18q-12-4-12-18z" fill="#ffc531" stroke="#23314a" stroke-width="2.5"/><path d="M20 10q-9 0-8 7q1 5 9 5M44 10q9 0 8 7q-1 5-9 5" fill="none" stroke="#23314a" stroke-width="2.5"/><rect x="28" y="32" width="8" height="5" fill="#c9a227" stroke="#23314a" stroke-width="2"/><rect x="22" y="37" width="20" height="5" rx="1" fill="#8e5a2e" stroke="#23314a" stroke-width="2"/>`,
  europa:`<circle cx="32" cy="23" r="10" fill="#fff" stroke="#23314a" stroke-width="2"/><path d="M32 16l4 4-2 5h-4l-2-5z" fill="#23314a"/><g fill="#ffc531" stroke="#23314a" stroke-width="1">${[0,1,2,3,4,5,6,7,8,9].map(i=>{const a=i/10*Math.PI*2;return`<circle cx="${(32+18*Math.cos(a)).toFixed(1)}" cy="${(23+18*Math.sin(a)).toFixed(1)}" r="2.6"/>`;}).join('')}</g>`,
  statistik:`<line x1="8" y1="40" x2="58" y2="40" stroke="#23314a" stroke-width="2.5"/><g stroke="#23314a" stroke-width="2"><rect x="12" y="24" width="9" height="16" fill="#62adf0"/><rect x="25" y="14" width="9" height="26" fill="#2f86d1"/><rect x="38" y="20" width="9" height="20" fill="#62adf0"/><rect x="51" y="8" width="7" height="32" fill="#ffc531"/></g>`,
  testspiele:`<rect x="6" y="10" width="50" height="24" rx="5" fill="#ffc531" stroke="#23314a" stroke-width="2.5"/><g fill="#bfe8ff" stroke="#23314a" stroke-width="1.5"><rect x="11" y="14" width="9" height="8"/><rect x="23" y="14" width="9" height="8"/><rect x="35" y="14" width="9" height="8"/></g><rect x="47" y="14" width="6" height="16" fill="#fff" stroke="#23314a" stroke-width="1.5"/><g fill="#23314a"><circle cx="17" cy="35" r="5"/><circle cx="45" cy="35" r="5"/></g>`,
  transfers:BILD_TRIKOT(6,10,1.1,'#1e9b57')+`<path d="M34 16h14l-4-5M48 28H34l4 5" fill="none" stroke="#23314a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  vertraege:`<path d="M16 4h24l8 8v30H16z" fill="#fffdf6" stroke="#23314a" stroke-width="2.5"/><g stroke="#9fb0c4" stroke-width="2.5"><line x1="21" y1="14" x2="38" y2="14"/><line x1="21" y1="20" x2="43" y2="20"/><line x1="21" y1="26" x2="40" y2="26"/></g><path d="M21 36q4-6 7 0t6-2" fill="none" stroke="#2f86d1" stroke-width="2"/><path d="M44 26l10-10 4 4-10 10-5 1z" fill="#ffc531" stroke="#23314a" stroke-width="2"/>`,
  finanzen:`<g stroke="#23314a" stroke-width="2"><rect x="6" y="18" width="38" height="20" rx="2" fill="#7cc48a"/><rect x="10" y="12" width="38" height="20" rx="2" fill="#9ad6a5"/></g><circle cx="29" cy="22" r="5" fill="none" stroke="#23314a" stroke-width="2"/><g stroke="#23314a" stroke-width="2"><ellipse cx="52" cy="36" rx="8" ry="4" fill="#ffc531"/><ellipse cx="52" cy="31" rx="8" ry="4" fill="#ffd95a"/></g>`,
  sponsoren:BILD_TRIKOT(14,6,1.6,'#1e9b57')+`<rect x="21" y="22" width="22" height="7" fill="#ffc531" stroke="#23314a" stroke-width="1.5"/>`,
  stadion:`<rect x="2" y="34" width="60" height="8" fill="#4cb35a"/><path d="M8 34q0-20 24-21q24 1 24 21z" fill="#eef2f5" stroke="#23314a" stroke-width="2"/><path d="M12 26q20-12 40 0" fill="none" stroke="#1e9b57" stroke-width="4"/><g stroke="#5b6b85" stroke-width="2"><line x1="6" y1="34" x2="6" y2="8"/><line x1="58" y1="34" x2="58" y2="8"/></g><g fill="#23314a"><rect x="2" y="5" width="8" height="5"/><rect x="54" y="5" width="8" height="5"/></g>`,
  fans:`<path d="M6 30 46 8l6 8-40 22z" fill="#1e9b57" stroke="#23314a" stroke-width="2"/><g fill="#fff"><path d="M16 25l8-4 4 6-8 4z"/><path d="M32 16l8-4 4 6-8 4z"/></g><g stroke="#23314a" stroke-width="2"><line x1="10" y1="36" x2="8" y2="42"/><line x1="14" y1="35" x2="13" y2="42"/><line x1="50" y1="14" x2="57" y2="12"/><line x1="51" y1="18" x2="58" y2="18"/></g>`,
  vorstand:`<rect x="6" y="28" width="52" height="8" rx="2" fill="#8e5a2e" stroke="#23314a" stroke-width="2"/><g fill="#ffd9b0" stroke="#23314a" stroke-width="2"><circle cx="18" cy="14" r="6"/><circle cx="32" cy="12" r="6"/><circle cx="46" cy="14" r="6"/></g><g fill="#23314a"><rect x="12" y="20" width="12" height="9" rx="2"/><rect x="26" y="18" width="12" height="11" rx="2"/><rect x="40" y="20" width="12" height="9" rx="2"/></g><path d="M31 19h2l1 6-2 2-2-2z" fill="#e2483d"/>`,
  presse:`<rect x="24" y="4" width="16" height="24" rx="8" fill="#5b6b85" stroke="#23314a" stroke-width="2.5"/><g stroke="#c9d6e3" stroke-width="2"><line x1="27" y1="11" x2="37" y2="11"/><line x1="27" y1="16" x2="37" y2="16"/><line x1="27" y1="21" x2="37" y2="21"/></g><path d="M18 20q0 14 14 14t14-14" fill="none" stroke="#23314a" stroke-width="2.5"/><line x1="32" y1="34" x2="32" y2="41" stroke="#23314a" stroke-width="2.5"/><rect x="22" y="40" width="20" height="3" fill="#23314a"/>`,
  post:`<rect x="8" y="10" width="48" height="30" rx="3" fill="#fff" stroke="#23314a" stroke-width="2.5"/><path d="M8 12l24 16 24-16" fill="none" stroke="#23314a" stroke-width="2.5"/>`,
  kalender:`<rect x="10" y="6" width="44" height="36" rx="3" fill="#fffdf6" stroke="#23314a" stroke-width="2.5"/><rect x="10" y="6" width="44" height="11" fill="#c22a2f" stroke="#23314a" stroke-width="2.5"/><text x="32" y="36" text-anchor="middle" font-size="16" font-weight="800" fill="#23314a">31</text>`,
  speichern:`<rect x="12" y="4" width="40" height="38" rx="3" fill="#2f86d1" stroke="#23314a" stroke-width="2.5"/><rect x="20" y="4" width="22" height="12" fill="#c9d6e3" stroke="#23314a" stroke-width="2"/><rect x="34" y="6" width="5" height="8" fill="#23314a"/><rect x="18" y="24" width="28" height="16" rx="1" fill="#fff" stroke="#23314a" stroke-width="2"/>`,
  einstellungen:`<circle cx="32" cy="23" r="13" fill="none" stroke="#6b7c96" stroke-width="9" stroke-dasharray="5 3.2"/><circle cx="32" cy="23" r="10" fill="#c9d6e3" stroke="#23314a" stroke-width="2.5"/><circle cx="32" cy="23" r="4" fill="#fff" stroke="#23314a" stroke-width="2"/>`
};
const bild=(id,box='0 0 64 44')=>`<svg viewBox="${box}" aria-hidden="true" focusable="false">${BILD[id]||''}</svg>`;

// Die Wand: Gruppe, Farbe, Kacheln {id, name, tab, anker, ber}. Zuordnung zu den heutigen Ansichten (vorläufig, Protokoll 29.11.: Inhalte verteilen sich
// später auf eigene Seiten, etwa Ärzte, Nachwuchs, Fans und Post). Der Kalender liegt am Abreißkalender im Vereinsschild.
const KACHELWAND=[
  ['Mannschaft','g-mannschaft',[
    {id:'kader',name:'Kader',tab:'kader'}, /* Verträge stehen im Kader (Spalte „bis“, Spielerkarte): keine eigene Kachel mehr (Test 5 N141, N151) */
    {id:'aufstellung',name:'Aufstellung',tab:'aufst',ber:['aufstellung','formation','ausrichtung3','stil','ausrichtung5','rollen','schuetzen','einstellung']}, /* Taktik ist dieselbe Seite: eine Kachel (Test 5 N141) */
    {id:'training',name:'Training',tab:'training',ber:['vorlage','lernziel','umschulung','sommer']},
    {id:'kabine',name:'Mannschaft',tab:'kabine',ber:['stimmung','gespraeche','ansprache','kapitaen','kaderrollen','versprechen']},
    {id:'stab',name:'Trainerstab',tab:'stab',ber:['stab']},
    {id:'medizin',name:'Medizin',tab:'aerzte',ber:['verletzte','medizin']}, /* eigene Seiten Ärzte, Nachwuchs, Fans seit W5h3 */
    {id:'nachwuchs',name:'Nachwuchs',tab:'nachwuchs',ber:['jugend','jugendkader','zweite','zweitekader'],spaet:1}]], /* braucht man am Anfang nicht (K35d N69): kwSichtbar */
  ['Spielbetrieb','g-spiel',[
    {id:'tabelle',name:'Tabelle',tab:'tabelle'},
    {id:'spielplan',name:'Spielplan',tab:'spielplan'},
    {id:'pokal',name:'DFB-Pokal',tab:'pokal',teil:'pokal',ber:['pokal']}, /* öffnet den Unterreiter DFB-Pokal (18.12.2026); teil statt anker, Kacheln mit Anker fehlen in der Schnellwahl */
    {id:'europa',name:'Europapokal',tab:'pokal',anker:'Europapokal',nurWenn:()=>euAktiv(),offen:()=>!!euMeinWb()}, /* mit der ersten Lizenz nur offen, wenn dein Verein dort spielt (K35e R10) */
    {id:'statistik',name:'Statistik',tab:'statistik'},
    {id:'testspiele',name:'Testspiele',tab:'training',anker:['Testspiele','Sommerpause','Trainingslager'],ber:['testspiele','lager']}]], /* Testspiele gibt es nur in der Saison (Prüfung HJ8) */
  ['Verein','g-verein',[
    {id:'transfers',name:'Transfers',tab:'transfer',ber:['transfers','beobachten','berater','ausland','suchauftrag','abwerben']},
    {id:'finanzen',name:'Finanzen',tab:'finanzen'},
    {id:'sponsoren',name:'Sponsoren',tab:'sponsoren',ber:['sponsor','marketing'], /* eigener Bildschirm seit K35c W5c13; offene Angebote gehen darüber als Fenster auf */
      wohin:()=>S.sponsOffers?{tab:'sponsoren',ev:'sponsor'}:werbungAusstehend()?{tab:'sponsoren',ev:'werbung'}:null},
    {id:'stadion',name:'Stadion',tab:'stadion',ber:['stadion']}, /* Marketing steht seit K35c W5c13 bei den Sponsoren */
    {id:'fans',name:'Fans',tab:'fans',ber:['fangespraech']},
    {id:'vorstand',name:'Vorstand',tab:'vorstand',ber:['zielgespraech','ruecktritt']}]], /* eigene Seiten Vorstand, Presse, Post seit W5h2 */
  ['Medien','g-medien',[
    {id:'presse',name:'Medien',tab:'presse',ber:['presse']}, /* Presse und Zeitung in einer Kachel (K35c N43) */
    {id:'post',name:'Post',tab:'post'},
    {id:'zuhause',name:'Zuhause',tab:'zuhause'}]] /* Privatleben am Ende der Wand (K35d-karriere §5) */
];
const kwKacheln=()=>KACHELWAND.flatMap(([,kl,l])=>l.map(k=>Object.assign({kl},k)));
// Kacheln, die man am Anfang nicht braucht (spaet, K35d W5d11, N69, 3.12.2026, popolupo, vorläufig): Mit Lernstufen erscheinen sie erst, wenn ihr Bereich frei ist
// (später schaltet eine Quest sie frei, W5d5), dann mit „Neu!“, bis du sie öffnest (S.kwNeu). Ohne Lernstufen stehen sie am Ende der Wand.
const kwLz=()=>!!(S&&S.lizenz&&S.lizenz.an);
const kwNeu=k=>!!k.spaet&&kwLz()&&!(S.kwNeu&&S.kwNeu[k.id]);
function kwSichtbar(){const l=kwKacheln().filter(k=>(!k.nurWenn||k.nurWenn())&&!(k.spaet&&kwLz()&&kwSperre(k)));return kwLz()?l:[...l.filter(k=>!k.spaet),...l.filter(k=>k.spaet)];}
// Offene Kacheln zuerst, gesperrte gesammelt dahinter, beide in der Reihenfolge der Farbgruppen (K35g W5g5, Lauf 40: gesperrte standen verstreut zwischen den offenen)
const kwGeordnet=()=>{const l=kwSichtbar();return[...l.filter(k=>!kwSperre(k)),...l.filter(k=>kwSperre(k))];};
// gesperrt: Lernstufen an und keiner der Bereiche frei; Rückgabe der niedrigsten Stufe, ab der etwas frei wird (für „ab C-Lizenz“), sonst 0
const kwNurAnsehen=k=>!!(RLZ.kacheln&&RLZ.kacheln[k.id]); // Sperre nur über die Kachel (K35e R10): nichts zu erledigen, also auch kein Trainerstab, der es macht
// Kachel mit Lernstufen gesperrt? Für Knöpfe und Hinweise, die dorthin schicken (Prüfung KI4, KI8, KI15)
const kachelZu=id=>{const k=typeof kwKacheln==='function'?kwKacheln().find(x=>x.id===id):null;return!!k&&!!kwSperre(k);};
// wer bis dahin was übernimmt, etwa „der Co-Trainer: Testspiele“; leer ohne Automatik (KI2: ohne Klammern aus dem Namen) (Prüfung KF5, KG3, KH3: genau benannt, kein Trainingslager, das keiner bucht)
const kwWer=k=>{const g=new Map();(k.ber||[]).map(b=>bereich(b)).filter(B=>B.auto&&B.wer).forEach(B=>{if(!g.has(B.wer))g.set(B.wer,[]);g.get(B.wer).push(B.name.replace(/\s*\(.*\)$/,''));});return[...g].map(([w,n])=>`${w}: ${n.join(', ')}`).join('; ');};
function kwSperre(k){if(!S||!S.lizenz||!S.lizenz.an)return 0;const a=RLZ.kacheln&&RLZ.kacheln[k.id];if(a)return S.lizenz.stufe<a&&!(k.offen&&k.offen())?a:0;if(!k.ber||!k.ber.length)return 0;if(k.ber.some(b=>frei(b)))return 0;return Math.min(...k.ber.map(b=>bereich(b).ab));}
// Zahl am Rand der Kachel: etwas wartet auf dich
function kwZahl(id){const sq=squad(S.my);
  if(id==='transfers')return S.offers.length;
  if(id==='medizin')return sq.filter(p=>p.inj>0&&p.vl&&p.vl.ab>(S.medGesehen==null?-1:S.medGesehen)).length; // nur neue seit dem letzten Besuch (Test 5 N156)
  if(id==='kabine')return sq.filter(p=>stimmungArt(p)).length;
  if(id==='post')return postNeu()+offeneEreignisse().filter(e=>e[4]).length; // ungelesene Nachrichten (Prüfung HK11) und offene Entscheidungen (W5c5)
  if(id==='vorstand')return (wahlEmpfOffen()?1:0)+(ultimatumText()?1:0); // Wahlempfehlung möglich, Ultimatum läuft (Prüfung HK2)
  if(id==='presse')return S.pk||ifrOffen()?1:0; // wartende Pressekonferenz oder Interview am Spielfeldrand
  if(id==='sponsoren')return (S.sponsOffers?1:0)+(werbungAusstehend()?Object.keys(S.werbOffers).length:0);
  return 0;}
// Ungelesene Nachrichten: news() zählt S.newsZ hoch, das Öffnen der Post merkt sich den Stand (S.postGesehen). Ältere Spielstände ohne Zähler: 0.
const postNeuRoh=()=>S&&S.news?Math.min(S.news.length,Math.max(0,(S.newsZ||0)-(S.postGesehen||0))):0;
const postNeu=()=>S&&S.news?S.news.slice(0,postNeuRoh()).filter(n=>!n.m).length:0; /* ohne reine Medienmeldungen (N191) */
function postGelesen(){if(S&&S.postGesehen!==(S.newsZ||0)){S.postGesehen=S.newsZ||0;save();}} /* gemerkt auch nach dem Neuladen (Testprotokoll T32.2) */
// Kachel öffnen: Ansicht wechseln, dann zur Karte mit der passenden Überschrift scrollen
// Gesperrte Kacheln sind tot (K35c W5c3, N7): Ein Klick zeigt nur kurz, mit welcher Lizenz sie kommen
function kachelOeffnen(id){const k=kwKacheln().find(x=>x.id===id);if(!k)return;const ab=kwSperre(k);if(ab){toast(`${k.name}: frei ab der ${lizenzName(ab)}.${kwNurAnsehen(k)||!kwWer(k)?'':` Bis dahin übernimmt ${kwWer(k)}.`}`);return;}if(kwNeu(k)){S.kwNeu=Object.assign({},S.kwNeu,{[k.id]:1});save();}if(k.id==='testspiele'&&typeof TG_TEIL!=='undefined')TG_TEIL.t='test'; /* Kachel Testspiele öffnet den Reiter Testspiele (N192) */if(k.teil&&typeof SEITE_TEIL!=='undefined')SEITE_TEIL[k.tab]=k.teil;const w=(k.wohin&&k.wohin())||{tab:k.tab,anker:k.anker};if(w.ev){if(w.tab)tab(w.tab);ereignisOeffnen(w.ev);return;}tab(w.tab,w.anker);} /* offene Entscheidung als Fenster (W5c5) */
// Bilder auf den Kacheln (W5e13): erzeugt mit FLUX.1-schnell, Herkunft und Vorgaben in bilder/LIESMICH.md. Nur Kacheln aus dieser Liste haben ein Bild,
// die übrigen und die kleine Wand unter der Szene zeigen die Zeichnung. Die Prüfung tests/offline.js sieht nach, ob jede Datei da ist.
const KACHELBILDER=['kader','aufstellung','training','kabine','medizin','nachwuchs','presse','vorstand']; /* stab vorerst ohne Bild: die Trainer wirkten wie mit gelben Boxhandschuhen (K35c N40), bis ein neues erzeugt ist */
const mitBildern=klein=>!klein&&KACHELBILDER.length>0&&kachelbildLesen()==='bild';
const kachelBild=(id,klein)=>mitBildern(klein)&&KACHELBILDER.includes(id)?`<img src="bilder/kacheln/${id}.webp" alt="" draggable="false">`:bild(id);
function kachelwand(klein){ // klein: unter der Szene (Büro als Szene), ohne Legende
  // ohne Legende der Farbgruppen (K35c W5c3, N8); Transferfenster als Band an der Kachel Transfers (N11)
  const fe=typeof fensterEnde==='function'?fensterEnde(S.tag):null;
  return`<section class="wand${klein?' klein':''}${mitBildern(klein)?' mitbild':''}" aria-label="Kachelwand: alle Bereiche deines Vereins">
  <div class="bks">${kwGeordnet().map(k=>{const ab=kwSperre(k),neu=kwNeu(k),z=ab?0:kwZahl(k.id),band=k.id==='transfers'&&!ab&&fe!=null?`Fenster offen bis ${datumKurz(fe)}`:'';
    return`<button type="button" class="bk ${k.kl}${ab?' zu':''}" data-nav="${k.id}" onclick="kachelOeffnen('${k.id}')"${ab?' aria-disabled="true"':''} aria-label="${esc(k.name)}${ab?`, frei ab der ${esc(lizenzName(ab))}${kwNurAnsehen(k)||!kwWer(k)?'':`, bis dahin übernimmt ${esc(kwWer(k))}`}`:''}${band?`, ${band}`:''}${z?`, ${z} offen`:''}${neu?', neu':''}"><span class="bild">${kachelBild(k.id,klein)}</span><span class="nm">${esc(k.name)}</span>${ab?`<span class="ab">ab ${esc(lizenzName(ab))}</span><span class="schloss" aria-hidden="true">🔒</span>`:''}${band?`<span class="band" aria-hidden="true">${esc(band)}</span>`:''}${z?`<b class="neu" aria-hidden="true">${z}</b>`:''}${neu?'<span class="kneu" aria-hidden="true">Neu!</span>':''}</button>`;}).join('')}</div></section>`;}
// Symbole der Lizenzaufgaben auf der Trainerkarte (K35d N63: nur noch die nächste Lizenz, ohne Liste)
const AUFGABE_ICON={startelf:'👕',liveBisEnde:'📺',wechsel:'🔁',ordnung:'📋',stil:'🎯',vorlage:'🏃',zuruf:'📣',gespraechOderTransfer:'💬',rolleOderSchuetze:'🥅',lernziel:'📚',sommerplan:'☀️',
  vertragOderStab:'✍️',kaderrolleOderVersprechen:'🤝',sportgericht:'⚖️',medizin:'💉',sponsorOderPreis:'💰'};
// Kachelwand füllt die freie Fläche im Büro (K35d N63): Spaltenzahl und Kachelgröße nach Breite und Höhe der rechten Spalte, ohne Scrollen. Aufruf nach render und bei Größenänderung.
function wandAnpassen(){if(typeof document==='undefined'||!document.querySelector)return;const r=document.querySelector('.bs-rechts'),b=r&&r.querySelector('.wand .bks');if(!b||!b.children)return;
  const n=b.children.length;if(!n)return;b.style.gridTemplateColumns=''; /* erst zurücksetzen, sonst misst die Spalte ihre eigene alte Breite (T39.11) */const rest=[...r.children].filter(x=>!x.contains(b)).reduce((s,x)=>s+x.getBoundingClientRect().height+10,0),W=r.clientWidth-12,H=r.clientHeight-rest-18,g=8;
  let best=null;for(let c=4;c<=12;c++){const z=Math.ceil(n/c),s=Math.min(W/c-g,((H-(z-1)*g)/z-34)/0.69);if(!best||s>best.s)best={c,s};}
  b.style.gridTemplateColumns=best&&best.s>70?`repeat(${best.c},${Math.floor(Math.min(best.s,230))}px)`:'';} /* sonst blieben nach dem Verkleinern die alten Spalten stehen und die Seite lief über (T39.11: +362 px auf dem Handy) */
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('resize',()=>{if(typeof S!=='undefined'&&S&&TAB==='buero')wandAnpassen();});
// Post als Umschlag im Kopf (K35d N63): Zahl der ungelesenen Nachrichten und offenen Entscheidungen
function postKnopf(){const n=kwZahl('post');return`<button type="button" class="rund postk" onclick="kachelOeffnen('post')" aria-label="Post${n?`, ${n} neu`:''}" title="Post">${bild('post')}${n?`<b class="neu" aria-hidden="true">${n}</b>`:''}</button>`;}
// Trainerkarte im Büro: Gesicht aus dem Namen (wie bei den Spielern), Lizenz; Klick zeigt die Lernstufen
// Lizenz als Weg (K35c W5c2, N13; ab der Pro-Lizenz nicht mehr, N38): Teamleiter → C → B → A → Pro mit dem aktuellen Schritt, darunter die Aufgaben für die nächste mit Haken und was sie freischaltet (Kachelbilder)
function trainerKarte(){const L=S.lizenz,an=L&&L.an,lz=an?lizenzName(L.stufe):'',jahre=S.season-((S.hist&&S.hist.length?S.hist[0].s:S.season))+1;let weg='';
  if(an&&L.stufe<RLZ.namen.length){const st=aufstiegStand();if(st){const ic=k=>AUFGABE_ICON[k]||'•',erl=Math.min(st.erledigt,st.A.noetig),rest=st.mindest?0:st.A.spiele-st.spiele;
    weg=`<span class="lz-quest" title="${esc(`Für die ${lizenzName(st.naechste)}: ${erl} von ${st.A.noetig} Aufgaben, frei wählbar aus ${st.liste.length}${rest?`, dazu noch ${nWort(rest,'Pflichtspiel','Pflichtspiele')}`:''}`)}"><b>Ziel: ${esc(lizenzName(st.naechste))}</b>${st.liste.map(x=>`<span class="lz-i${x.ok?' ok':''}" role="img" aria-label="${esc(x.name)}${x.ok?', erledigt':', offen'}" title="${esc(x.name)}">${ic(x.k)}</span>`).join('')}<small>${erl} von ${st.A.noetig} Aufgaben${rest?` · noch ${rest} ${rest===1?'Spiel':'Spiele'}`:''}</small></span>`;}}
  return`<button type="button" class="trainer" onclick="showLizenz()" aria-label="${esc(`${trainerIn('Trainer')} ${S.mgr}${lz?', '+lz:''}${S.nq&&S.nq.aktiv.length?', '+S.nq.aktiv.length+' Nebenquest'+(S.nq.aktiv.length>1?'s':''):''}${S.privat?', Privatkonto '+fmt(S.privat.konto):''}: Lizenz und Lernstufen ansehen`)}">${trainerGesicht(78)}<b>${esc(S.mgr)}</b>${lz?`<small>${esc(lz)}</small>`:''}${weg}${nqMini()}${privatMini()}<small>${jahre===1?'erste Saison':jahre+'. Saison als '+trainerIn('Trainer')}</small></button>`;}
// Kopf jeder Ansicht außer dem Büro: zurück ins Büro, Name der Ansicht, Schnellwahl mit kleinen Bildern (ab 900 Pixel Breite)
function ansichtKopf(){const erste=new Map();kwSichtbar().forEach(k=>{if(k.tab!=='buero'&&!k.anker&&!erste.has(k.tab))erste.set(k.tab,k);});
  return`<div class="akopf"><button type="button" class="zurueck" onclick="tab('buero')">◀ Büro</button><h1>${esc((TABS.find(([k])=>k===TAB)||[])[1]||'')}</h1>
  <nav class="schnell" role="toolbar" aria-label="Schnellwahl (Pfeiltasten wechseln)">${[...erste.values()].map(k=>`<button type="button" class="${k.kl}${kwSperre(k)?' zu':''}" data-nav="${k.id}" tabindex="${schnellHalt(k.tab,erste)?0:-1}" onclick="kachelOeffnen('${k.id}')" aria-label="${esc(k.name)}${kwSperre(k)?`, frei ab der ${esc(lizenzName(kwSperre(k)))}`:''}"${kwSperre(k)?' aria-disabled="true"':''} title="${esc(k.name)}"${TAB===k.tab?' aria-current="page"':''}>${bild(k.id)}</button>`).join('')}<button type="button" class="g-spiel" data-nav="kalender" tabindex="${TAB==='kalender'?0:-1}" onclick="tab('kalender')" aria-label="Kalender" title="Kalender"${TAB==='kalender'?' aria-current="page"':''}>${bild('kalender')}</button></nav>${weiterPfeil()}</div>`;}
// Weiter als Pfeil im Kopf jeder Ansicht (29.12.2026, Frage des Nutzers „muss auf jedem Kopf Weiter stehen oder reicht ein Pfeil?“, popolupo, vorläufig; löst N39 ab):
// Ein Pfeil reicht. Er tut dasselbe wie „Weiter ▶“ im Büro (tagBeenden, mit Hinweisen vorher), Ziel und Grund stehen im Hinweis und für Vorleseprogramme; am Spieltag ⚽.
// Das große „Weiter ▶“ mit Ziel bleibt im Büro. Klasse weiter-pfeil, nicht go: Tests und Tour sprechen den Hauptknopf weiter über header .go an.
function weiterPfeil(){if(typeof knopf!=='function'||!S)return'';const [k1,k2]=knopf(),t=`${k1.replace(/\s*▶$/,'').replace(/^⚽\s*/,'')}: ${k2}`;
  return`<button type="button" class="weiter-pfeil" id="weiter-pfeil" onclick="tagBeenden()" aria-label="${esc(t)}" title="${esc(t)}">${/^⚽/.test(k1)?'⚽':'▶'}</button>`;}
// Schnellwahl als Werkzeugleiste (13.12.2026): ein Tab-Halt statt rund 19, die Pfeiltasten wandern (WAI-ARIA Toolbar). Mit Tab erreichbar ist der Knopf der
// offenen Ansicht, gibt es keinen, der erste. Vorher kostete die Leiste in jeder Ansicht 19 Tab-Schritte bis zum Inhalt.
function schnellHalt(tabK,erste){const da=TAB==='kalender'||[...erste.values()].some(k=>k.tab===TAB);return da?tabK===TAB:tabK===[...erste.values()][0].tab;}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('keydown',e=>{const t=e.target;if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!t||t.tagName!=='BUTTON'||!t.closest)return;const n=t.closest('.akopf .schnell');if(!n)return;
  const l=[...n.querySelectorAll('button')],i=l.indexOf(t),j={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:l.length-1}[e.key];if(j==null||i<0)return;e.preventDefault();const z=(j+l.length)%l.length;l.forEach((b,k)=>{b.tabIndex=k===z?0:-1;});l[z].focus();});
// Zur Karte springen, deren Überschrift mit einem der Anfänge beginnt (in dieser Reihenfolge), als ganzes Wort: „Fans“ trifft nicht „Fanshop“. Nur Karten,
// nicht die Kacheln der Übersicht (Prüfung HJ2: „Saisonziel“ traf die Kachel statt der Karte). Die Karte bekommt den Fokus, damit es mit der Tastatur dort weitergeht. Auf Bildschirmen ohne Karten (K35c W5c13) zählen die Spalten mit ihren Überschriften (Prüfung HO3).
function ankerZeigen(a){if(typeof document==='undefined')return;const hs=[...document.querySelectorAll('main .card h2, main .card h3, main .as-spalte > h3')];let h=null;
  for(const p of [].concat(a)){h=hs.find(x=>{const t=x.textContent.trim();return t.startsWith(p)&&!/^[\p{L}\p{N}]/u.test(t.slice(p.length));});if(h)break;}
  if(!h)return;if(h.closest('.hs-weg')){const t=h.textContent;if(handySpalteMit(h)){const n=[...document.querySelectorAll('main .card h2, main .card h3, main .as-spalte > h3')].find(x=>x.textContent===t);if(n)h=n;}} /* Handy: erst den Reiter mit der Karte zeigen */const c=h.closest('.card')||h.closest('.as-spalte'),sp=!h.closest('.card');try{c.setAttribute('tabindex','-1');c.focus({preventScroll:true});(sp?h:c).scrollIntoView({block:'start'});}catch(e){}}
// Fokus nach dem Wechsel der Ansicht (13.12.2026): vorher lag er danach auf der Seite, Tab begann wieder oben im Kopf. Jetzt auf der Überschrift der neuen Ansicht,
// zurück im Büro auf der Kachel, von der man kam. Nur wenn niemand sonst den Fokus gesetzt hat (Anker, Fenster, Tour).
function ansichtFokus(vor){if(typeof document==='undefined'||!document.querySelector||vor===TAB)return;const a=document.activeElement;if(a&&a!==document.body)return;
  try{let z=null;if(TAB==='buero'&&typeof kwKacheln==='function'){const l=kwKacheln(),k=l.find(x=>x.tab===vor&&!x.anker)||l.find(x=>x.tab===vor);z=vor==='kalender'?document.querySelector('header .kal'):k&&document.querySelector(`main .bk[data-nav="${k.id}"]`);} /* vom Kalender zurück auf den Kalender im Kopf (Prüfung JG5) */
    if(z){z.focus({preventScroll:true});const r=z.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)z.scrollIntoView({block:'nearest'});} /* schmales Fenster: Kachel ins Bild (Prüfung JG4) */else ansichtKopfFokus();}catch(e){}}
// Fokus auf die Überschrift der Ansicht; im Büro ist sie unsichtbar (h1.sr), dort die erste Kachel. Letzter Rückfall, wenn sonst nichts den Fokus hat.
function ansichtKopfFokus(){if(typeof document==='undefined'||!document.querySelector)return;const tz=S&&S.tour&&document.querySelector('.tour-ziel');if(tz&&typeof fokusbar==='function'&&fokusbar(tz)){try{tz.focus({preventScroll:true});}catch(e){}return;} /* bei laufender Tour ihr Ziel (Prüfung JG5) */const h=document.querySelector('.akopf h1'),z=h||(TAB==='buero'&&document.querySelector('main .bk:not(.zu)'))||document.querySelector('main h1');if(!z)return;if(/^H\d$/.test(z.tagName))z.setAttribute('tabindex','-1');try{z.focus({preventScroll:true});}catch(e){}}
// Handy: Spalten als Reiter statt untereinander (29.12.2026, Wunsch des Nutzers „Untermenüs wären schöner als endloses Scrollen“, popolupo, vorläufig).
// Bis 600 px stehen die Spalten eines Bildschirms (…-schirm: Aufstellung, Training, Finanzen, Sponsoren, Mannschaft, Nachwuchs, Spielplan) sonst untereinander,
// bis zu 2700 px tief. Jetzt zeigt eine Leiste mit dem Anfang ihrer Überschriften je eine Spalte; die Wahl bleibt je Ansicht. Spalten ohne Überschrift
// (Auswahllisten wie in Statistik, Stadion, Zuhause) lassen den Bildschirm, wie er ist. Ein Anker aus dem Büro oder der Spieler im Transfermarkt wählt den Reiter selbst.
const HANDY_SP={};let HANDY_ZIEL=null;
const handySchirm=()=>typeof matchMedia==='function'&&matchMedia('(max-width:600px)').matches;
function handyTeilName(c){const k0=c.getAttribute&&c.getAttribute('data-kurz');if(k0)return k0;const h=c.querySelector('h2, h3');if(!h)return'';const k=h.getAttribute('data-kurz');if(k)return k;
  const t=[...h.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').replace(/\s+/g,' ').trim()||h.textContent.replace(/\s+/g,' ').trim();
  if(t.length<=16)return t;const w=t.split(' ');let s=w[0];for(const x of w.slice(1)){if((s+' '+x).length>16)break;s+=' '+x;}return s.replace(/\s+(mit|und|der|die|das|dem|den|des|im|in|von|für|zum|zur)$/i,'');}
function handySpalten(m){if(!m||!handySchirm()||!m.querySelectorAll)return;
  const s=[...m.querySelectorAll('[class*="-schirm"]')].find(e=>!e.parentElement.closest('[class*="-schirm"]'));if(!s)return;
  const teile=[...s.children].filter(c=>!/^(SCRIPT|TEMPLATE|STYLE)$/.test(c.tagName)&&(c.textContent||'').trim());if(teile.length<2)return;
  const namen=teile.map(handyTeilName);if(namen.some(n=>!n))return;
  let an=HANDY_SP[TAB]||0;if(HANDY_ZIEL){const i=teile.findIndex(c=>c.matches(HANDY_ZIEL)||c.querySelector(HANDY_ZIEL));if(i>=0)an=HANDY_SP[TAB]=i;HANDY_ZIEL=null;}if(an>=teile.length)an=0;
  teile.forEach((c,i)=>c.classList.toggle('hs-weg',i!==an));
  const bar=document.createElement('div');bar.className='hs-reiter wahlreihe';bar.setAttribute('role','group');bar.setAttribute('aria-label','Teil der Ansicht');
  bar.innerHTML=namen.map((n,i)=>`<button type="button" data-f="hs-${i}" aria-pressed="${i===an}" onclick="handySpalte(${i})">${esc(n)}</button>`).join('');s.parentNode.insertBefore(bar,s);}
function handySpalte(i){HANDY_SP[TAB]=i;render();if(typeof window!=='undefined'&&window.scrollTo){const b=document.querySelector('.hs-reiter');if(b&&b.getBoundingClientRect().top<0)b.scrollIntoView({block:'start'});}const k=document.querySelector(`[data-f="hs-${i}"]`);if(k)try{k.focus({preventScroll:true});}catch(e){}}
// Teil mit diesem Element zeigen (Anker): 1 = umgeschaltet
function handySpalteMit(el){const s=el.closest('[class*="-schirm"]');if(!s)return 0;const teile=[...s.children].filter(c=>!c.classList.contains('hs-reiter')),i=teile.findIndex(c=>c.contains(el));
  const sicht=[...s.children].filter(c=>!/^(SCRIPT|TEMPLATE|STYLE)$/.test(c.tagName)&&(c.textContent||'').trim()),j=sicht.indexOf(teile[i]);if(j<0)return 0;HANDY_SP[TAB]=j;render();return 1;}
