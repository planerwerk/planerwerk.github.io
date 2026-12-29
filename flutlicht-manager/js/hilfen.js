// Gemeinsamer Zustand und kleine Helfer.
const ri=(a,b)=>a+Math.floor(R()*(b-a+1)), riA=a=>ri(a[0],a[1]), pick=a=>a[Math.floor(R()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Artikel je Verein (K35f W5f5, N105, 5.12.2026, popolupo, vorläufig): „beim VfL Wolfsburg“, „bei der TSG Hoffenheim“, „bei den Stuttgarter Kickers“, „bei Hertha BSC“.
// daten/vereine.js hat art je Verein (der, die, pl oder leer) und dat für einen Namen, der sich im Dativ ändert. Vereine aus dem Ausland und Zweite Mannschaften
// nach einer Faustregel: FC, SV, AC und Co. vorn (oder „Hamburger SV“) mit Artikel der, TSG, SG und SpVgg mit die, „… Kickers“ mit -er davor in der Mehrzahl.
const VEREIN_PRAEP={bei:['beim','bei der','bei den','bei'],zu:['zum','zur','zu den','zu'],von:['vom','von der','von den','von'],mit:['mit dem','mit der','mit den','mit'],an:['an den','an die','an die','an'],für:['für den','für die','für die','für'],am:['am','an der','an den','an'],
  nom:['der','die','die',''],akk:['den','die','die',''],dat:['dem','der','den','']}; /* nom, akk, dat: nur der Artikel („Der VfL Wolfsburg hat …“, „soll den VfL … führen“) */
const VEREIN_DATIV={bei:1,zu:1,von:1,mit:1,dat:1,am:1}; /* an: Akkusativ („an den FC“), am: Dativ („am FC“) (Prüfung KE) */
let VEREIN_ART=null;
function vereinArtikel(name){const n=String(name||'');if(!VEREIN_ART){VEREIN_ART={};if(typeof VEREINE!=='undefined')VEREINE.forEach(c=>{if(c&&c.art!=null)VEREIN_ART[c.name]={art:c.art,dat:c.dat,nom:c.nom};});}
  if(VEREIN_ART[n])return VEREIN_ART[n];const t=n.replace(/^1\.\s*/,'');
  if(/^(TSG|SG|SpVgg|SGS|AS|US|UD|AJ|SS|WSG)\b/.test(t))return{art:'die'}; /* AS, US, UD, AJ, SS: Associazione, Unione, Unión, Association, Società (Prüfung IG7) */
  if(/^[A-ZÄÖÜ][a-zäöüß]+er Kickers\b/.test(t)||/^(Young Boys|Go Ahead Eagles)\b/.test(t))return{art:'pl'};
  if(/^(FC|SV|SC|SCO|SCR|AC|SSC|RC|RSC|KRC|KAA|KV|KVC|OH|AZ|NEC|PEC|ADO|GD|AIK|LASK|CF|CFC|CD|CA|AFC|BFC|OSC|OGC|SL|SK|VfL|VfB|VfR|TSV|FSV|SSV|MSV|KSV|BSV|FV|TuS|KFC|SpVg|HSV|BSC|BK|IF|IK|GNK|NK|HNK|FK)\b/.test(t)||/^[A-ZÄÖÜ][a-zäöüß]+(er|sch(er)?) (SV|SC|FC|FV|BC|TV|AK|SpVgg)\b/.test(t)||/ (FC|SC|SV|AC|CF|SK|FK|IF|FF|GF|AIF)$/.test(t)||/\bClub\b/.test(t))return{art:'der'};
  return{art:''};}
function mitVerein(p,name){const a=vereinArtikel(name),gross=/^[A-Z]/.test(p),L=VEREIN_PRAEP[p.toLowerCase()];if(!L)return`${p} ${name}`;if(a.art==='pl'&&/^nom$/i.test(p))return name; /* „Würzburger Kickers hat …“: die Texte haben das Verb in der Einzahl, Mehrzahl-Namen als Subjekt ohne Artikel (Prüfung KF4, KG2, vorläufig) */const i=a.art==='der'?0:a.art==='die'?1:a.art==='pl'?2:3;
  const pk=p.toLowerCase(),n=VEREIN_DATIV[pk]||((pk==='akk'||pk==='an'||pk==='für')&&a.art==='der')?a.dat||name:pk==='nom'&&a.art==='der'?a.nom||name:name,w=L[i];if(!w)return n; /* „der Hallesche FC“, „den Halleschen FC“ (Prüfung IH4) */return`${gross?w[0].toUpperCase()+w.slice(1):w} ${n}`;}
// Platzhalter in Texten (Karten, Presse, Gerüchte; Prüfung KE1, KE2): „bei/von/zu/mit {verein}“ bekommt den Artikel über mitVerein,
// „{verein:akk}“, „{verein:Nom}“, „{verein:am}“ … ausdrücklich; {verein} allein bleibt der Name (Schlagzeilen, „gegen {verein}“). Vereinsplatzhalter: verein, gegner, klub.
const VEREIN_PH=new Set(['verein','gegner','klub']);
// „{w:Der Trainer|Die Trainerin}“: Form für dich je nach Geschlecht (Prüfung KG6 bis KG10).
function platzhalter(s,c){return String(s).replace(/\{w:([^|{}]*)\|([^{}]*)\}/g,(m,a,b)=>typeof S!=='undefined'&&S&&S.mgrW?b:a).replace(/(^|[^\wäöüßÄÖÜ])(bei|von|zu|mit|Bei|Von|Zu|Mit) \{(\w+)\}/g,(m,v,p,k)=>VEREIN_PH.has(k)&&c[k]?v+mitVerein(p,c[k]):m)
  .replace(/\{(\w+)(?::([\wäöüÄÖÜß]+))?\}/g,(m,k,f)=>c[k]==null?m:f&&VEREIN_PH.has(k)&&c[k]?mitVerein(f,c[k]):String(c[k]));}
// Weibliche Form, wenn du eine Frau spielst (K35f W5f5, N104): „Trainerin“, „Teamleiterin“. Nur für Wörter, die dich meinen.
const trainerIn=w=>typeof S!=='undefined'&&S&&S.mgrW?w+'in':w;
// Geldbeträge mit geschütztem Leerzeichen (K35e R3, W5e8): Zahl und Einheit werden nie getrennt („1,23 Mio €“ bricht nicht zwischen 1,23 und Mio um)
function fmt(n){const a=Math.abs(n);if(a>=1e6)return (n/1e6).toLocaleString('de-DE',{minimumFractionDigits:a>=1e7?1:2,maximumFractionDigits:a>=1e7?1:2})+' Mio €';if(a>=1e3)return Math.round(n/1e3).toLocaleString('de-DE')+' Tsd €';return Math.round(n)+' €';}
// Elfmeterschießen überall gleich (9.12.2026, vorher vier Schreibweisen): „1:1 (3:0 i.E.)“, in Ergebniszeilen klein. Kalender und Konferenz zeigen aus Platzgründen nur „i.E.“
const elfText=(p,klein)=>!p?'':klein?` <small>(${p[0]}:${p[1]} i.E.)</small>`:` (${p[0]}:${p[1]} i.E.)`;
const de=(n,d=0)=>Number(n).toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
const fehlerToast=e=>{console.error(e);if(typeof toast==='function')toast('Etwas ist schiefgegangen. Bitte den Spielstand sichern und den Fehler melden (Technik: '+(e&&e.message||e)+').');}; // statt der englischen Meldung allein (Textprüfung 10.12.2026)
const nWort=(n,ein,mehr)=>`${n} ${n===1?ein:mehr}`; // „1 Tag“, „3 Tage“: Einzahl bei 1 (Textprüfung 10.12.2026)
// S = Spielstand (wird gespeichert). Alles andere hier ist Zustand der Oberfläche.
let S=null,PIX=new Map(),TAB='buero',CONF=null,LAST=null,SORT='pos',TLG=0,TDAY=null,BUSY=false;
const TF={pos:'',fp:'',lg:'',max:'',q:'',list:0,land:'',alt:'',sort:'st',ans:'karten',merk:0,bez:1}; /* bez: nur, was ins Transferbudget passt, am Anfang an (Lauf 37, T37.5) */ // Transfermarkt (K35d W5d9): Filter, Sortierung, Karten oder Liste, nur Beobachtete
const app=document.getElementById('app'), ovEl=document.getElementById('ov');
function reindex(){PIX=new Map(S.pl.map(p=>[p.id,p]));if(S.ausland)S.ausland.pl.forEach(p=>PIX.set(p.id,p));if(S.jg)S.jg.forEach(p=>PIX.set(p.id,p));if(S.zw)S.zw.forEach(p=>PIX.set(p.id,p));} // Ligaspieler, Auslandspool (K32), Jugend (K08) und Zweite (K08 §5.6)
function addP(p){S.pl.push(p);PIX.set(p.id,p);return p;}
const myT=()=>S.teams[S.my];
const squad=tid=>S.pl.filter(p=>p.team===tid);
const tn=id=>id>=AV0?avVon(id).name:id>=1000?S.am[id-1000].name:S.teams[id].name; // ab 2000 Auslandsvereine (js/ausland.js), ab 1000 Amateure
const last=n=>n.split(' ').slice(-1)[0];
// Wechsel anderer Vereine (c 'tr', „Wechsel perfekt: …“) landen in einer Sammelnachricht „Neues vom Transfermarkt“, bis du die Post öffnest (Test 5 N154).
// Weniger Post (Test 7 N191, 12.12.2026): Gerüchte über fremde Spieler, Interviews fremder Spieler und Pressekonferenzen des Co-Trainers stehen nur unter Medien
// (Zeitung, Gerüchteküche), nicht in der Post (m:1). Gerüchte über deine Spieler (Art tr) und Interviews deiner Spieler (gut/schlecht) bleiben in der Post.
const NUR_MEDIEN=[/^Gerüchteküche, /,/^Interview: /,/^Pressekonferenz[^:]*: Der Co-Trainer geht hin/];
// Test 8 (13.12.2026): Nach zwei Spieltagen nur mit „Weiter“ lagen 80 Briefe in der Post (Dortmund, Start bis 2. Spieltag). Die Post enthält jetzt nur, was dich
// als Trainer angeht: Entscheidungen des Vereins, längere Verletzungen, Sperren, eigene Ergebnisse, Auslosungen, Verlegungen, Monatsbericht, Folgen verpasster Antworten.
// Alles andere ist „Kleinigkeit“ (m:1): steht weiter in S.news (Zeitung, Statistik), in der Post nur mit „Auch Kleinigkeiten zeigen“. Messung: 80 → unter 25.
const KLEINIGKEIT=[/^Gerüchteküche, /,/^Interview: /,/ ist krank \(/,/ zurück im Mannschaftstraining/,/^Trainingsauftakt/,/^Leistungstest/,/^Der Co-Trainer hat ein Testspiel/,/^Testspiel am [^:]*: .* sagt (zu|ab)/,/^Testspiel: /,
  /^Der Co-Trainer kennt jetzt/,/^Wochenbericht des Co-Trainers/,/^Kabine: /,/ ist traurig über den Abschied/,/^Dorfverein/,/ fehlt auf dem Mannschaftsfoto/,/^Der Joker sticht/,/^Saisoneröffnung/,/^Trikotvorstellung/,
  /^Pokalsensation/,/^Höchster Sieg der Vereinsgeschichte/,/^Dauerkarten: /,/^Letzter Transfertag/,/^Kaderliste /,/^Europapokal: Startgeld/,/ vorläufig gesperrt/,/^Sportgericht: Der Verein nimmt die Strafe an/,
  /^Verletzung \([^)]*\): .*Erste Einschätzung: (\d+(–\d+)? Tage?|1(–2)? Wochen?)\./];
const fremdesZitat=t=>{const m=/^[^:(]+ \(([^)]+)\) nach dem \d+:\d+ gegen /.exec(t);return!!(m&&S&&S.teams&&S.teams[S.my]&&m[1]!==S.teams[S.my].name);}; /* Stimmen anderer Vereine nach ihrem Spiel */
// Saisonende fremder Ligen (Test ui-post, 14.12.2026: 15 Briefe in der letzten Woche): Relegation, Aufsteiger aus der Regionalliga, Torschützenkönig, Meister,
// wenn dein Verein darin nicht vorkommt (der Meister nur, wenn du nicht in der 1. Liga bist). Stehen weiter in der Zeitung und hinter „Auch Kleinigkeiten“.
const fremdesSaisonende=t=>{const me=S&&S.teams&&S.teams[S.my];if(!me)return false;const i=t.indexOf(me.name);if(i>=0&&t.slice(i+me.name.length,i+me.name.length+3)!==' II')return false; /* Prüfung JH9: die zweite Mannschaft ist ein fremder Verein */return/^(Relegation( 2\.\/3\. Liga)?: |Aus der Regionalliga steigen auf: |Torschützenkönig der )/.test(t)||(me.lg!==1&&/ (ist|sind) Deutscher Meister \d/.test(t));};
const kleinigkeit=t=>KLEINIGKEIT.some(r=>r.test(t))||fremdesZitat(t)||fremdesSaisonende(t);
// Ankündigungen, deren Entscheidung ohnehin oben in der Post unter „Offen“ steht, nicht noch einmal als Nachricht (N191)
const POST_DOPPELT=[/Deine Entscheidung steht in der Post\.$/,/^Pressekonferenz (heute|morgen): .*In der Post hingehen/];
const nurMedien=(t,c)=>(!c&&NUR_MEDIEN.some(r=>r.test(t)))||POST_DOPPELT.some(r=>r.test(t))||kleinigkeit(t);
const postNews=n=>!n.weg&&!n.m;
function news(t,c=''){if(c==='tr'&&/^Wechsel perfekt: /.test(t)){const z=t.replace(/^Wechsel perfekt: /,''),b=S.news.find(n=>!n.weg&&n.l&&(n.z||0)>(S.postGesehen||0));
    if(b){b.l.unshift(z);b.w=datumKurz(S.tag);b.t=`Neues vom Transfermarkt: ${b.l.length} Wechsel`;S.news.splice(S.news.indexOf(b),1);S.news.unshift(b);return;}
    S.newsZ=(S.newsZ||0)+1;S.news.unshift({t:'Neues vom Transfermarkt: 1 Wechsel',c,w:datumKurz(S.tag),l:[z],z:S.newsZ,m:1}); /* steht im Transfermarkt, in der Post nur als Kleinigkeit (Test 8) */newsKappen();return;}
  S.news.unshift(nurMedien(t,c)?{t,c,w:datumKurz(S.tag),m:1}:{t,c,w:datumKurz(S.tag)});S.newsZ=(S.newsZ||0)+1; /* Zähler für ungelesene Post (Kachelwand, Prüfung HK11) */newsKappen();}
// Beim Kürzen zuerst die ältesten Kleinigkeiten (m), damit sie keine wichtigen Briefe verdrängen (Test 8: 48 von 80 Plätzen waren Kleinigkeiten)
function newsKappen(){const M=REGELN.spielstand.nachrichtenMax;if(S.news.length<=M)return;let w=0,k=0;S.news=S.news.filter(n=>n.m?++k<=M/2:++w<=M);} /* je eigene Grenze: wichtige bis nachrichtenMax, Kleinigkeiten bis zur Hälfte (für Zeitung und „Auch Kleinigkeiten“) */
// Wechselliste (Test 8, 13.12.2026): jeder Wechsel als Eintrag (Spieler, Position, Alter, von, nach, Ablöse) für „Neueste Wechsel“ im Transfermarkt.
// In die Post kommt nur eine Karte für Wechsel von oder in deine Liga („Wechsel in der 1. Bundesliga: 3 neu“), sie öffnet die Liste mit deiner Liga.
const WL_MAX=600;
const wlLiga=id=>id==null||id<0?'f':id>=AV0?'a':S.teams[id]?String(S.teams[id].lg):'?';
const wlVerein=id=>id==null||id<0?'vereinslos':id>=AV0?((typeof avVon==='function'&&avVon(id))||{}).name||'Ausland':(S.teams[id]||{}).name||'?';
function wlMerken(p,von,nach,fee,art){if(!S||!p)return;const L=S.wl||(S.wl=[]);L.unshift(Object.assign({d:absTag(S.tag),w:datumKurz(S.tag),id:p.id,n:p.n,pos:p.pos,a:p.age,v:von,z:nach,f:fee||0},art==='leihe'?{l:1}:{})); /* l: Leihe bis Saisonende (17.12.2026: Leihen fehlten in der Liste, echte Listen führen sie mit) */if(L.length>WL_MAX)L.length=WL_MAX;
  if(von===S.my||nach===S.my||!S.teams[S.my])return;const lg=String(myT().lg);if(wlLiga(von)!==lg&&wlLiga(nach)!==lg)return;
  const b=S.news.find(n=>!n.weg&&n.wl&&(n.z||0)>(S.postGesehen||0)),k=b?b.k+1:1,t=`Wechsel in der ${ligaName(+lg)}: ${k} neu`;
  if(b){b.k=k;b.t=t;b.w=datumKurz(S.tag);S.news.splice(S.news.indexOf(b),1);S.news.unshift(b);return;}
  S.newsZ=(S.newsZ||0)+1;S.news.unshift({t,c:'tr',w:datumKurz(S.tag),wl:1,k,ab:absTag(S.tag),z:S.newsZ});newsKappen();}
function money(k,v){myT().cash+=v;S.fin[k]=(S.fin[k]||0)+v;}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.hidden=false;toast.neu=1;setTimeout(()=>toast.neu=0,0); /* neu im selben Klick: ov() lässt ihn stehen (Prüfung HH2) */clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,Math.min(7000,Math.max(3200,1000+50*String(m).length)));} /* Lesezeit nach Länge: 60 Zeichen 4 s, ab 120 Zeichen 7 s (10.12.2026) */
// Speichern im Browser. Scheitert es (meist: Speicher voll), sagt das Spiel es einmal im Posteingang, statt still nicht mehr zu speichern (T2.5).
let SPEICHER_FEHLER=false;
// Speicherort (Desktop-App, 26.11.): In der Windows-App (Ordner desktop/) liegt der Spielstand als Datei im Benutzerordner, ohne die Größengrenze des Browsers
// und ohne das Löschen nach sieben Tagen (konzepte/_luecken.md L1). Die App stellt dafür window.flutlichtApp bereit (desktop/preload.js). Im Browser wie bisher localStorage.
const APP_SPEICHER=()=>(typeof window!=='undefined'&&window.flutlichtApp)||null;
const appArt=()=>{const A=APP_SPEICHER();try{return A&&typeof A.art==='function'?String(A.art()):A?'windows':'';}catch(e){return A?'windows':'';}}; // Android-App (android/) meldet sich mit art()
const speicherOrt=()=>APP_SPEICHER()?(appArt()==='android'?'auf diesem Gerät':'auf diesem Rechner'):'in diesem Browser'; // in der Windows-App nicht „Browser“ (Textprüfung 10.12.2026)
// Gepackt im Browser-Speicher (Lücke L1, Prüfung GK6, 26.11., vorläufig): Safari nimmt je Seite nach bekannten Messungen nur etwa 2,5 Mio. Zeichen, der Spielstand hat
// nach einer Saison rund 2,85 Mio. Lehnt der Browser das Speichern ab, legt das Spiel den Spielstand gepackt ab, ab dann bis zum Neuladen immer. Verfahren: LZW über die
// UTF-8-Bytes, jeder Code 16 Bit, verteilt auf Zeichen mit 15 Bit ab 32 (keine Steuer- und keine Ersatzzeichen). Wörterbuch bis 65.536 Einträge; ist es voll, beginnt es
// neu (Kopf FLZ2, Prüfung GN3: ein festes Wörterbuch lernte nur aus dem Anfang des Spielstands). FLZ1 (Wörterbuch danach fest) wird weiter gelesen.
// Vor dem Ablegen wird zur Probe entpackt; stimmt das nicht genau, bleibt es beim Fehler und der alte Stand im Speicher. Chrome und Firefox (etwa 5,2 Mio. Zeichen)
// speichern weiter ungepackt, solange es passt. Gelesen wird beides. Ohne Zufall; nur Zeichenketten, Map und Typed Arrays, auch in Node.
const PACK_KOPF='FLZ2:',istGepackt=t=>typeof t==='string'&&/^FLZ[12]:/.test(t);let SPEICHER_GEPACKT=false;
function spielstandPacken(s){const b=unescape(encodeURIComponent(s)),n=b.length,teile=[],puf=[];let acc=0,bits=0,anzahl=0;
  const raus=()=>{teile.push(String.fromCharCode.apply(null,puf));puf.length=0;};
  const code=c=>{acc=(acc<<16)|c;bits+=16;anzahl++;while(bits>=15){bits-=15;puf.push(((acc>>>bits)&0x7FFF)+32);if(puf.length>=8192)raus();}acc&=(1<<bits)-1;};
  if(n){const d=new Map();let next=256,w=b.charCodeAt(0);
    for(let i=1;i<n;i++){const c=b.charCodeAt(i),k=w*256+c,x=d.get(k);if(x!==undefined){w=x;continue;}code(w);d.set(k,next++);if(next===65536){d.clear();next=256;}w=c;} /* voll: neu beginnen (FLZ2) */
    code(w);}
  if(bits>0)puf.push(((acc<<(15-bits))&0x7FFF)+32);raus();
  return PACK_KOPF+anzahl+':'+teile.join('');}
function spielstandEntpacken(t){if(!istGepackt(t))return t;const neu=t.startsWith('FLZ2:'); // FLZ2: Wörterbuch beginnt neu, wenn es voll ist; FLZ1: bleibt fest
  const z=t.indexOf(':',5),anzahl=+t.slice(5,z);if(!(z>0)||!Number.isInteger(anzahl)||anzahl<0)throw new Error('Spielstand gepackt, Kopf beschädigt');
  const codes=new Uint16Array(anzahl);let acc=0,bits=0,j=0;
  for(let i=z+1;i<t.length&&j<anzahl;i++){acc=(acc<<15)|(t.charCodeAt(i)-32);bits+=15;while(bits>=16&&j<anzahl){bits-=16;codes[j++]=(acc>>>bits)&0xFFFF;}acc&=(1<<bits)-1;}
  if(j!==anzahl)throw new Error('Spielstand gepackt, aber unvollständig');
  const pre=new Int32Array(65536),suf=new Uint8Array(65536),erst=new Uint8Array(65536),len=new Int32Array(65536);for(let i=0;i<256;i++){pre[i]=-1;suf[i]=i;erst[i]=i;len[i]=1;}
  let out=new Uint8Array(Math.max(1024,anzahl*4)),pos=0,next=256;
  const platz=m=>{if(pos+m>out.length){const neu=new Uint8Array(Math.max(out.length*2,pos+m));neu.set(out);out=neu;}};
  const schreib=c=>{const l=len[c];platz(l);let p=pos+l-1;for(let x=c;x>=0;x=pre[x])out[p--]=suf[x];pos+=l;};
  if(anzahl){let prev=codes[0];if(prev>255)throw new Error('Spielstand gepackt, aber beschädigt');schreib(prev);
    for(let i=1;i<anzahl;i++){const c=codes[i];let f;
      if(c<next){f=erst[c];schreib(c);}else if(c===next&&next<65536){f=erst[prev];schreib(prev);platz(1);out[pos++]=f;}else throw new Error('Spielstand gepackt, aber beschädigt');
      if(next<65536){pre[next]=prev;suf[next]=f;erst[next]=erst[prev];len[next]=len[prev]+1;next++;if(neu&&next===65536)next=256;}prev=c;}} /* an derselben Stelle wie beim Packen neu */
  const teile=[];for(let i=0;i<pos;i+=8192)teile.push(String.fromCharCode.apply(null,out.subarray(i,Math.min(pos,i+8192))));
  return decodeURIComponent(escape(teile.join('')));}
function gepacktGeprueft(v){const p=spielstandPacken(v);if(spielstandEntpacken(p)!==v)throw new Error('Packen fehlgeschlagen');return p;}
function speicherLesen(k){const a=APP_SPEICHER();return a?a.lesen(k):spielstandEntpacken(localStorage.getItem(k));}
function speicherSchreiben(k,v){const a=APP_SPEICHER();if(a){if(!a.schreiben(k,v))throw new Error('Datei nicht geschrieben');return;}
  const spiel=k===REGELN.spielstand.schluessel;if(spiel&&SPEICHER_GEPACKT){localStorage.setItem(k,gepacktGeprueft(v));return;}
  try{localStorage.setItem(k,v);}catch(e){if(!spiel)throw e;localStorage.setItem(k,gepacktGeprueft(v));SPEICHER_GEPACKT=true;}} /* wirft auch das zweite Mal, bleibt der alte Stand */
// Im gepackten Modus (nur Browser, Prüfung GN1) kostet jedes Speichern Packen und Probe, auf dem Handy grob eine Sekunde. Deshalb dort: nach 1,5 s Ruhe speichern,
// sofort beim Verlassen oder Verstecken der Seite; unveränderte Stände nicht neu packen; nach einem gescheiterten gepackten Versuch erst am nächsten Spieltag wieder.
// Ungepackt (Chrome, Firefox, Simulation, Windows-App) speichert save() wie bisher sofort. Die Windows-App schreibt einen unveränderten Stand nicht noch einmal
// (Prüfung GL9: jede Datei geht mit fsync auf die Platte, 3–4 MB bei fast jedem Klick, auch beim Wechsel des Reiters); der Vergleich kostet nur einen Textvergleich.
let SPEICHER_TIMER=null,SPEICHER_HOEREN=false,PACK_FEHL_TAG=null,LETZT_GESCHRIEBEN=null,SPEICHER_ZEIT=null; /* Uhrzeit des letzten automatischen Speicherns, für „Spielstand“ (W5l5) */
function save(){if(SPEICHER_GEPACKT&&!APP_SPEICHER()&&typeof window!=='undefined'&&typeof window.addEventListener==='function'&&typeof document!=='undefined'&&typeof document.addEventListener==='function'){
    if(!SPEICHER_HOEREN){SPEICHER_HOEREN=true;window.addEventListener('pagehide',speicherJetzt);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')speicherJetzt();});}
    clearTimeout(SPEICHER_TIMER);SPEICHER_TIMER=setTimeout(speicherJetzt,1500);return;}
  speicherJetzt();}
// Jeder neue Spielstand (neues Spiel, Laden, Platz, Datei, Text-Code) zählt STAND_NR hoch. Zwischenspeicher vergleichen die Nummer statt S und halten so keinen
// alten Spielstand fest (Prüfung JM6). Was zum alten Spiel gehört, geht weg: letztes Spiel, gewählter Spieltag, Spielervergleich, halbe Auswahl in der
// Aufstellung, Merker für gescheitertes Speichern (Prüfung JM1, JM2, JM3, JM8). Die Kartensammlung gilt fürs Gerät und bleibt.
let STAND_NR=0;
function standGewechselt(){const alt={LAST,TDAY,TLG,SPEICHER_FEHLER,PACK_FEHL_TAG,LETZT_GESCHRIEBEN,SPEICHER_ZEIT};let vgl=null,asw=null;try{vgl=VGL;asw=AS_WAHL;}catch(e){}
  STAND_NR++;LAST=null;TDAY=null;TLG=0;SPEICHER_FEHLER=false;PACK_FEHL_TAG=null;LETZT_GESCHRIEBEN=null;SPEICHER_ZEIT=null;try{VGL=[];AS_WAHL=null;}catch(e){}try{Object.keys(SEITE_TEIL).forEach(k=>delete SEITE_TEIL[k]);POST_ZURUECK=null;}catch(e){}
  // Rückweg für den Fall, dass das Installieren scheitert und der bisherige Stand bleibt (Prüfung JN3)
  return()=>{STAND_NR++;({LAST,TDAY,TLG,SPEICHER_FEHLER,PACK_FEHL_TAG,LETZT_GESCHRIEBEN,SPEICHER_ZEIT}=alt);try{VGL=vgl;AS_WAHL=asw;}catch(e){}};}
function speicherJetzt(){if(SPEICHER_TIMER){clearTimeout(SPEICHER_TIMER);SPEICHER_TIMER=null;}if(!S)return; /* Prüfung JK2 */const j=JSON.stringify(S),app=!!APP_SPEICHER(),gepackt=SPEICHER_GEPACKT&&!app;
  if((gepackt||app)&&j===LETZT_GESCHRIEBEN)return;if(gepackt&&SPEICHER_FEHLER&&S&&PACK_FEHL_TAG===S.tag)return;
  try{speicherSchreiben(REGELN.spielstand.schluessel,j);SPEICHER_FEHLER=false;SPEICHER_ZEIT=Date.now();LETZT_GESCHRIEBEN=app||SPEICHER_GEPACKT?j:null;}catch(e){if(SPEICHER_GEPACKT&&S)PACK_FEHL_TAG=S.tag;if(!SPEICHER_FEHLER&&S){SPEICHER_FEHLER=true;news(APP_SPEICHER()?'Der Spielstand ließ sich nicht als Datei speichern, vermutlich ist die Festplatte voll oder der Ordner gesperrt. Was seit dem letzten Speichern passiert ist, geht beim Schließen verloren. Sichere ihn über die Diskette oben rechts („Exportieren …“) an einem anderen Ort.':'Der Browser hat den Spielstand nicht gespeichert, vermutlich ist sein Speicher voll. Was seit dem letzten Speichern passiert ist, geht beim Schließen verloren. Sichere ihn jetzt als Datei (Diskette oben rechts, „Exportieren …“) und gib in den Browser-Einstellungen Speicher frei.','bad');}}} /* Hinweis auf die Datei: Prüfung GK7 */
// Autosave nach jeder Aktion (28.12.2026, Wunsch des Nutzers): Fast jede Aktion ruft save() schon selbst. Damit keine durchrutscht, speichert das Spiel zusätzlich
// eine Sekunde nach dem letzten Klick oder der letzten Eingabe, wenn nichts mehr läuft; beim Wechsel in den Hintergrund oder beim Schließen sofort.
// Nicht während ein Live-Spiel läuft (es sichert sich selbst, liveSichern). Nicht bei jedem Klick sofort: Ein Stand von 3 MB kostet am PC etwa 60 ms (Umwandeln und Schreiben), auf dem Handy ein Mehrfaches. Unverändertes schreibt die App nicht neu.
let AUTO_T=null;
function autoSpeichern(){if(typeof setTimeout!=='function')return;clearTimeout(AUTO_T);AUTO_T=setTimeout(()=>{AUTO_T=null;if(S&&!BUSY&&!(typeof LIVE!=='undefined'&&LIVE&&LIVE.lauf))try{save();}catch(e){}},(REGELN.spielstand&&REGELN.spielstand.autoNachMs)||1000);}
function autoJetzt(){if(!AUTO_T)return;clearTimeout(AUTO_T);AUTO_T=null;if(S)try{speicherJetzt();}catch(e){}}
if(typeof document!=='undefined'&&typeof document.addEventListener==='function'&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
  document.addEventListener('click',autoSpeichern,true);document.addEventListener('change',autoSpeichern,true);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')autoJetzt();});window.addEventListener('pagehide',autoJetzt);}
function hasSave(){try{const a=APP_SPEICHER(),k=REGELN.spielstand.schluessel;return !!(a?a.lesen(k):localStorage.getItem(k));}catch(e){return false;}} // ohne Entpacken, nur ob etwas da ist
// Bildknopf (K35h N124): großes Bild, kurzes Wort darunter, Zahl als Marke; der lange Name steht in aria-label und title
function bildKnopf(b,wort,klick,n,lang){return`<button type="button" class="bkn" onclick="${klick}" title="${esc(lang||wort)}" aria-label="${esc((lang||wort)+(n?` (${n})`:''))}"><span class="bkn-bild" aria-hidden="true">${b}</span><span>${esc(wort)}</span>${n?`<i class="bkn-zahl" aria-hidden="true">${n}</i>`:''}</button>`;}
