// Rauchtest der Oberfläche ohne Browser (30.11.2026, popolupo): baut eine Welt wie tests/sim.js und ruft das Vereinsschild, jede Ansicht, die Kachelwand
// (groß und klein), das Büro als Szene, die Trainerkarte, den Kopf der Ansichten, Spielstand und Einstellungen auf, dazu jede Kachel. Geprüft wird nur:
// kein Fehler und kein „undefined“ oder „NaN“ im erzeugten HTML (ohne die onclick-Texte). Dreimal: am ersten Tag, nach einigen Wochen und mit Lernstufen.
// Läuft nur mit Node, ohne Installation. Im Installer-Bau auf GitHub meldet er Funde zusätzlich als ::error:: (in den Anmerkungen des Laufs zu sehen).
// Aufruf: node tests/ansichten-rauch.js [Tage, Standard 45]
const {neueWelt}=require('./sim');
const TAGE=+process.argv[2]||45,CI=!!process.env.GITHUB_ACTIONS,probleme=[];let n=0;
if(CI)process.on('uncaughtException',e=>{console.log(`::error title=Rauchtest Oberfläche::Abbruch: ${String(e&&e.message).replace(/[\r\n]+/g,' ').slice(0,300)}`);process.exit(1);}); // auch ein Abbruch beim Laden erscheint als Anmerkung
const melde=(was,text)=>{probleme.push(`${was}: ${text}`);console.log(`✗ ${was}: ${text}`);if(CI)console.log(`::error title=Rauchtest Oberfläche::${was}: ${String(text).replace(/[\r\n]+/g,' ').slice(0,300)}`);};
function pruefe(was,fn){n++;try{const h=fn();if(typeof h!=='string')return;const ohne=h.replace(/\son\w+="[^"]*"/g,''),m=/[^\n]{0,60}\b(undefined|NaN)\b[^\n]{0,40}/.exec(ohne);
    if(m)melde(was,`„${m[1]}“ im HTML: …${m[0].replace(/\s+/g,' ')}…`);
    {const k=/[^\n]{0,40}\/\*[^\n]{0,60}/.exec(ohne.replace(/<(style|script|textarea)[^]*?<\/\1>/g,'').replace(/<[^>]*>/g,' ')); /* ohne den Spielstand als Text (Prüfung KD6) */ /* nur der sichtbare Text, ohne Tags und Attribute (accept="image/*") */if(k)melde(was,`Code-Kommentar als Text im HTML (steht in einer Vorlage statt im Code): …${k[0].replace(/\s+/g,' ')}…`);} /* Prüfung KC */
    {const sicht=ohne.replace(/<(style|script|textarea)[^]*?<\/\1>/g,'').replace(/&nbsp;|&#160;/g,' ').replace(/<\/?(?:b|i|strong|em|small|span)(?:\s(?![^>]*(?:title|aria-label)=)[^>]*)?>/g,'').replace(/<[^>]*>/g,t=>'  '+[...t.matchAll(/(?:title|aria-label)="([^"]*)"/g)].map(x=>x[1]).join('  ')+'  '); /* Text, Tooltips und Vorlesetexte */
      const e=/(?:^|[^\d,.\w])1 (?:Spiele|Tage|Tagen|Wochen|Minuten|Ereignisse|Prozentpunkte|Tore|Punkte|Verträge|Neue|Jahre|Saisons|Monate|Paraden|Aufgaben|Plätze|Fragen|Einsätze|Siege|Niederlagen|Partien|fallen|fehlen|enden|verdienen)\b[^\n]{0,30}/.exec(sicht);if(e)melde(was,`Mehrzahl nach „1“: …${e[0].trim().replace(/\s+/g,' ')}…`);} /* „1 fallen aus“, „1 Prozentpunkte“ (Prüfung KH); auch „<b>1</b> Spiele“ und „1&nbsp;Spiele“, „Wappen“ ist Einzahl und Mehrzahl (Prüfung KI3) */
    // Kästen sauber geöffnet und geschlossen (der Browser repariert das still, das Layout verrutscht dann): div, section, table, tr, button, svg, g
    for(const tag of ['div','section','table','tr','button','svg','g']){const auf=(ohne.match(new RegExp(`<${tag}[\\s>]`,'g'))||[]).length,zu=(ohne.match(new RegExp(`</${tag}>`,'g'))||[]).length;
      if(auf!==zu)melde(was,`<${tag}> ${auf}× geöffnet, ${zu}× geschlossen`);}}
  catch(e){melde(was,`${e.message} (${String(e.stack||'').split('\n')[1]||''})`.trim());}}

function welt(lernstufen){const {W,F}=neueWelt();let ovHtml='';F.ov=h=>{ovHtml=h;};F.scrollTo=()=>{};
  F.buildWorld(4711);const S=W.S;S.my=6;S.mgr='Rauchtest';if(lernstufen)F.lizenzStart(true);F.setTarget();F.sponsOffers();S.lineup=F.bestXI(6,W.ev('myT()').form);
  return {W,F,ov:()=>ovHtml};}
function rundgang(name,{W,F,ov}){
  pruefe(`${name}: Vereinsschild`,()=>F.hdr());
  for(const k of Object.keys(W.ev('V')))pruefe(`${name}: Ansicht ${k}`,()=>{W.ev(`TAB='${k}'`);return W.ev(`V['${k}']()`)+(k==='buero'?'':F.ansichtKopf());});
  // Weiter als Pfeil im Kopf jeder Ansicht (29.12.2026): er ruft tagBeenden wie „Weiter“ im Büro, sein Hinweis nennt dasselbe Ziel
  pruefe(`${name}: Weiter-Pfeil`,()=>{W.ev(`TAB='kader'`);const h=F.ansichtKopf(),[,k2]=F.knopf(),b=(/<button[^>]*id="weiter-pfeil"[^>]*>/.exec(h)||[''])[0];
    if(!b)melde(`${name}: Weiter-Pfeil`,'fehlt im Kopf der Ansicht');else{if(!/onclick="tagBeenden\(\)"/.test(b))melde(`${name}: Weiter-Pfeil`,'ruft nicht tagBeenden()');if(!b.includes(W.ev('esc')(k2)))melde(`${name}: Weiter-Pfeil`,`Hinweis ohne das Ziel „${k2}“`);}return h;});
  // Unterreiter (18.12.2026): jeder Teil von Post, Nachwuchs und Pokal einmal, dazu: ein Thema je Teil, die Leiste nennt alle Teile
  for(const [k,teile] of [['post',['nachrichten','offen']],['nachwuchs',['jugend','zweite','talente']],['pokal',['pokal','europa']]]){const ST=W.ev('SEITE_TEIL'),alt=ST[k];
    for(const t of teile)pruefe(`${name}: Ansicht ${k}, Teil ${t}`,()=>{ST[k]=t;W.ev(`TAB='${k}'`);const h=W.ev(`V['${k}']()`);const leiste=(h.match(new RegExp(`data-f="st-${k}-`,'g'))||[]).length;
      if(leiste>1&&!new RegExp(`aria-pressed="true" data-f="st-${k}-${t}"`).test(h))melde(`${name}: Unterreiter ${k}`,`Teil ${t} gewählt, aber nicht als gedrückt markiert`);
      if(k==='nachwuchs'&&t!=='jugend'&&/<h[23]>Jugendkader/.test(h))melde(`${name}: Unterreiter ${k}`,`Teil ${t} zeigt auch den Jugendkader`);
      if(k==='post'&&t==='nachrichten'&&/Zu erledigen<\/h2>/.test(h))melde(`${name}: Unterreiter ${k}`,'Nachrichten zeigen auch das Offene');return h;});
    ST[k]=alt;}
  // Status nie nur als Farbe (UX3, 18.12.2026): Vorstand im Kopf mit Wort, Tabellenlegende mit Zeichen, Ergebnisse mit S/U/N, Gehaltsrahmen mit Zeichen
  pruefe(`${name}: Status mit Zeichen`,()=>{const nur=t=>melde(`${name}: Status nur als Farbe`,t),h=F.hdr();if(!/Vorstand: (zufrieden|unzufrieden|sehr unzufrieden|abwartend)</.test(h))nur('Vorstand im Kopf ohne Wort');
    W.ev("TAB='tabelle'");const t=W.ev("V['tabelle']()");if(/Grün: |Rot: /.test(t)||!/▲ /.test(t))nur('Tabellenlegende nennt Farben statt Zeichen');
    W.ev("TAB='spielplan'");const s=W.ev("V['spielplan']()");(s.match(/<span class="res (win|draw|loss)"[^>]*>[^<]*(<small>[SUN]<\/small>)?/g)||[]).forEach(x=>{if(!/<small>[SUN]<\/small>/.test(x))nur('Ergebnis ohne S, U oder N: '+x);});
    W.ev("TAB='kader'");const k=W.ev("V['kader']()");if(!/[✓!✕] \d+ % des Rahmens/.test(k))nur('Gehaltsrahmen ohne Zeichen');return h+t+s+k;});
  // UX5 (18.12.2026): Zähler im Kopf passt zur offenen Post, „Gelesene löschen“ lässt sich zurückholen, ein Tausch in der Aufstellung meldet sich,
  // „bezahlbar“ zeigt keine Spieler, die ihr Verein nicht abgibt
  pruefe(`${name}: UX5`,()=>{const mel=t=>melde(`${name}: UX5`,t),S=W.S,alteMeldung=F.toast;let gemeldet='';
    F.news('Rauchtest: eine neue Nachricht');W.ev("SEITE_TEIL.post='nachrichten'");F.kachelOeffnen('post');const html=F.hdr() /* der Kopf, wie render() ihn nach der Ansicht zeichnet: #app hält im Test-VM kein HTML (18.12.2026, Claude) */,z=W.ev("kwZahl('post')"),m=/class="rund postk"[^]*?<\/button>/.exec(html),b=m&&/class="neu"[^>]*>(\d+)</.exec(m[0]);
    if(!m)mel('kein Post-Knopf im Kopf');else if((b?+b[1]:0)!==z)mel(`Post offen: Kopf zeigt ${b?b[1]:0}, es sind aber ${z}`);
    const da=()=>S.news.filter(n=>!n.weg).length,vorher=da();F.postAlleLoeschen();if(da())mel('Gelesene löschen ließ Nachrichten stehen');
    if(!/Zurückholen/.test(W.ev("V['post']()")))mel('nach dem Löschen kein „Zurückholen“');F.postZurueckholen();if(da()!==vorher)mel(`Zurückholen: ${da()} statt ${vorher} Nachrichten`);
    F.toast=t=>{gemeldet=t;};try{const xi=W.ev('myXI()').slice(),bank=W.ev('squad')(S.my).find(p=>!xi.includes(p.id)&&!(p.inj>0));
      if(bank){F.setSlot(1,bank.id);if(W.ev('myXI()')[1]===bank.id&&!/spielt für|tauschen die Plätze/.test(gemeldet))mel('Tausch in der Aufstellung ohne Rückmeldung');S.lineup=xi;}}finally{F.toast=alteMeldung;}
    const bez=W.ev('TF.bez');W.ev('TF.bez=1');try{const L=W.ev('trTreffer()').L,g=L.filter(p=>p.team>=0&&F.stammGeschuetzt(p)&&!(p.ct===1&&W.ev('vorvertragZeit()')));if(g.length)mel(`„bezahlbar“ zeigt ${g.length} Spieler, die ihr Verein nicht abgibt (${g[0].n})`);}finally{W.ev(`TF.bez=${JSON.stringify(bez)}`);}
    {const zu=W.ev("!!kwSperre(kwKacheln().find(x=>x.id==='finanzen'))"),knopf=/<button type="button" class="kasse"/.test(F.hdr());if(zu===knopf)mel(`Kontostand ${knopf?'ist ein Knopf, obwohl die Finanzen gesperrt sind':'ist kein Knopf, obwohl die Finanzen frei sind'} (Prüfung KU5)`);}
    W.ev("TAB='buero'");return html;});
  // Prüfung KV (21.12.2026): Europapokal im Elfmeterschießen verloren heißt N, nicht U; jede weitere Statistik hat ihren eigenen Rollschlüssel (beginnt oben)
  pruefe(`${name}: KV`,()=>{const mel=t=>melde(`${name}: KV`,t);
    const k=W.ev("(()=>{const alt=euMeineSpiele,o=S.my?0:1;euMeineSpiele=()=>[{wb:'el',runde:'fin',leg:0,tag:S.tag,min:0,h:S.my,a:o,hg:1,ag:1,pen:[4,5]}];try{return euKalTermin(S.tag);}finally{euMeineSpiele=alt;}})()");
    if(!k||!k.wort||k.wort[0]!=='N')mel(`Europapokal-Finale im Elfmeterschießen verloren steht im Kalender als ${k&&k.wort?k.wort[0]:'ohne Zeichen'} statt N`);
    const alt=W.ev('STV');let h='';try{for(const s of ['rekorde','archiv']){W.ev(`STV='${s}'`);const x=W.ev('statistikAnsicht()');h+=x;if(!new RegExp(`class="st-rest" data-roll="${s}"`).test(x))mel(`Statistik ${s}: Bereich ohne eigenen Rollschlüssel, er übernimmt die Rollstelle der vorigen Statistik`);}}finally{W.ev(`STV=${JSON.stringify(alt)}`);}
    return h;});
  {const GLEICH_OK={testspiele:'Testspiele, Sommerpause und Lager sind eigene Termine auf der Trainingsseite',europa:'eigener Wettbewerb, nur sichtbar mit Europapokal, auf der Pokalseite unter dem DFB-Pokal'},K=W.ev('kwKacheln()'),seite={}; /* doppelte Kacheln (Test 5 N141): zwei Kacheln für dieselbe Seite nur mit Grund */
    K.forEach(k=>{if(GLEICH_OK[k.id])return;if(seite[k.tab])melde(`${name}: doppelte Kachel`,`${k.id} und ${seite[k.tab]} öffnen dieselbe Seite ${k.tab}`);else seite[k.tab]=k.id;});}
  pruefe(`${name}: Kachelwand`,()=>F.kachelwand());pruefe(`${name}: Kachelwand klein`,()=>F.kachelwand(true));
  pruefe(`${name}: Büro als Szene`,()=>F.bueroSzene());pruefe(`${name}: Trainerkarte`,()=>F.trainerKarte());
  // 27.12.2026 (Wunsch des Nutzers): Sortieren nur über die Spaltenköpfe, kein Sortierknopf; ohne Lernstufen keine Zeile „ohne Lernstufen“ auf der Trainerkarte
  pruefe(`${name}: Sortieren über Spaltenköpfe`,()=>{const was=`${name}: Sortieren`;W.ev("TAB='kader'");const h=W.ev('V.kader()');if(/id="sortsel"|>Sortieren</.test(h))melde(was,'Kader hat noch einen Sortierknopf');
    if((h.match(/class="th-sort/g)||[]).length<8)melde(was,'Kader: weniger als 8 sortierbare Spaltenköpfe');if(!/aria-sort="(ascending|descending)"/.test(h))melde(was,'Kader: sortierte Spalte ohne aria-sort');
    W.ev("TF.ans='liste'");const m=W.ev('trSeite()');if(/aria-label="Sortieren"/.test(m))melde(was,'Transfermarkt-Liste mit Sortierknöpfen');if(!/data-tf-sort="preis"[^>]*aria-sort/.test(m))melde(was,'Transfermarkt-Liste: Ablöse nicht sortierbar');W.ev("TF.ans='karten'");return h;});
  pruefe(`${name}: Trainerkarte ohne Lernstufen-Zeile`,()=>{const h=F.trainerKarte();if(!(W.S.lizenz&&W.S.lizenz.an)&&/ohne Lernstufen/.test(h))melde(`${name}: Trainerkarte`,'zeigt „ohne Lernstufen“');return h;});
  for(const [wer,det] of [['fremder Spieler',0],['fremder Spieler, Prämien offen',1],['vereinsloser Spieler',0],['eigener Spieler',0]])pruefe(`${name}: Spielerfenster, ${wer}`,()=>{const id=W.ev(wer.startsWith('fremd')?'(S.pl.find(p=>p.team>=0&&p.team!==S.my&&!p.wech&&!p.leihe&&!stammGeschuetzt(p)&&!istAusland(p))||{}).id':wer.startsWith('verein')?'(S.pl.find(p=>p.team<0)||{}).id':'(S.pl.find(p=>p.team===S.my)||{}).id');if(id==null)return '';W.ev(`VT_DETAIL=${det}`);try{F.ov('');F.openP(id);const h=ov();if(!h)melde(`${name}: Spielerfenster, ${wer}`,'Fenster leer');if(wer.startsWith('fremd')&&W.ev("frei('transfers')")&&!/pk-angebot/.test(h))melde(`${name}: Spielerfenster, ${wer}`,'kein Angebot im Fenster');return h;}finally{W.ev('VT_DETAIL=0');}}); /* mit Lernstufen auch gesperrte Prämien (Prüfung KC) */
  pruefe(`${name}: Spielstand`,()=>{F.menu();return ov();});pruefe(`${name}: Einstellungen`,()=>{F.menu('einst');return ov();});
  for(const k of W.ev('kwKacheln()'))pruefe(`${name}: Kachel ${k.id}`,()=>{F.kachelOeffnen(k.id);const tab=W.ev('TAB');if(!W.ev('V')[tab])throw new Error('führt zu unbekannter Ansicht '+tab);return W.ev(`V['${tab}']()`);});
  W.ev("TAB='buero'");}
function tage(w,t){const {W,F}=w;for(let i=0;i<t;i++){const S=W.S;if(S.phase==='end'||S.fired)break;if(S.sponsOffers)F.sponsorWaehlen(0);if(W.ev('heuteMeinSpiel()'))F.tagesSpiele(S.tag);F.weiter();}}

const a=welt(false);rundgang('Erster Tag',a);
// Kacheln mit Bildern (W5e13): jede Kachel aus KACHELBILDER zeigt ihr Bild, die kleine Wand unter der Szene bleibt bei den Zeichnungen
{const {W,F}=a;W.ev("localStorage.setItem(REGELN.darstellung.kachelbild.schluessel,'bild')");
  pruefe('Kachelwand mit Bildern',()=>{const h=F.kachelwand(),fehlt=W.ev('KACHELBILDER').filter(id=>!h.includes(`src="bilder/kacheln/${id}.webp"`));
    if(fehlt.length)melde('Kachelwand mit Bildern',`ohne Bild: ${fehlt.join(', ')}`);if(!/class="wand mitbild"/.test(h))melde('Kachelwand mit Bildern','Klasse mitbild fehlt');return h;});
  pruefe('Kachelwand klein mit Bildern',()=>{const h=F.kachelwand(true);if(/<img/.test(h))melde('Kachelwand klein mit Bildern','zeigt Bilder statt Zeichnungen');return h;});
  pruefe('Einstellungen mit Bildern',()=>{F.menu('einst');return a.ov();});
  W.ev("localStorage.removeItem(REGELN.darstellung.kachelbild.schluessel)");}
// Wochenleiste mit Ausblick (K35c W5c4): ohne Spiel in dieser Woche der Hinweis „kein Gegner“. Wochen ohne Spiel fallen seit W5g6 weg (K35g §4), also kein leerer Kasten
pruefe('Wochenleiste mit Ausblick',()=>{const h=a.F.wochenLeiste();if(/class="aw leer"|<i>(Vorbereitung|spielfrei|Sommerpause)<\/i><\/div>/.test(h))melde('Wochenleiste','leerer Wochenkasten');if(!/class="wt[^"]*\bsp\b/.test(h)&&!/kein Gegner/.test(h))melde('Wochenleiste','weder Spiel noch „kein Gegner“');return h;});
// Meldungen, die aufgehen (K35c W5c2): eine nach der anderen, danach gelesen und weg
{const {W,F}=a,S=W.S;S.auf=[{von:'vorstand',titel:'Der Vorstand',t:'Willkommen'},{von:'co',titel:'Co-Trainer',t:'Tipp'},{von:'stab',titel:'Stab',liste:['eins','zwei']}];S.aufN=3;
  pruefe('Meldung 1 von 3',()=>{F.aufgehenZeigen();const h=a.ov();if(!/Nachricht 1 von 3/.test(h))melde('Meldungen','Zähler fehlt');return h;});
  pruefe('Meldung 3 von 3 mit Liste',()=>{F.aufgehenWeiter();F.aufgehenWeiter();const h=a.ov();if(!/Nachricht 3 von 3/.test(h)||!/<li>zwei<\/li>/.test(h))melde('Meldungen','dritte Meldung oder Liste fehlt');return h;});
  n++;F.aufgehenWeiter();if(S.auf)melde('Meldungen','nach der letzten nicht leer');}
// Ereignisse als Fenster (K35c W5c5): Zeilen im Posteingang, Karten in der Post, jedes offene Ereignis als Fenster
{const {W,F}=a;pruefe('Ereignisse: Zeilen und Post',()=>W.ev('ereignisZeilen()+ereignisKarten()'));
  for(const e of W.ev('offeneEreignisse()'))pruefe(`Ereignis ${e[0]}`,()=>{F.ereignisOeffnen(e[0]);const h=a.ov();if(!/ev-dlg/.test(h))melde('Ereignis '+e[0],'kein Fenster');return h;});
  pruefe('Ereignis nach dem Zeichnen',()=>{W.ev("TAB='buero'");F.ereignisNachRender();return a.ov();});}
// Transfermarkt mit eingebetteter Karte und seinen Fenstern (K35c W5c13, Prüfung HP4)
{const {W,F}=a;pruefe('Transfermarkt mit Karten und Akte',()=>{W.ev("TF.sel=S.pl.find(p=>p.team>=0&&p.team!==S.my).id;TF.selW=STAND_NR;TAB='transfer'");const h=W.ev('V.transfer()');if(!/tm-akte/.test(h)||!/class="tm-k"/.test(h))melde('Transfermarkt','keine Akte oder keine Spielerkarten');
  W.ev("TF.ans='liste';TF.lg='a'");const l=W.ev('V.transfer()');if(!/tr-tab/.test(l))melde('Transfermarkt','Liste fehlt');W.ev("TF.ans='karten';TF.lg='';TF.sel=null");return h;}); /* Markt seit K35d W5d9 */
  pruefe('Angebot als Gespräch',()=>{if(!W.ev("frei('transfers')"))return'';const id=W.ev("(S.pl.find(p=>p.team>=0&&p.team<1000&&p.team!==S.my&&!(p.ct===1&&vorvertragZeit())&&!trKaufHindernis(p))||{}).id");if(id==null)return'';
    W.ev("TAB='transfer'");F.trAngebot(id);const h=a.ov();if(!/tg-fee/.test(h))melde('Transfermarkt','Angebot ohne Gespräch mit dem Verein');W.ev('TG=null');return h;}); /* W5d9 Teil 2 */
  pruefe('Bauantrag Stadion',()=>{W.ev("TAB='stadion'");F.bauAntrag('cap');const h=a.ov();if(W.ev("frei('stadion')")&&!/ba-ja/.test(h))melde('Stadion','Bauantrag ohne Knopf');const c0=W.ev('!!S.constr');W.ev("STF.r='gelaende'");const g=W.ev('V.stadion()');W.ev("STF.r='stadion'");if(!/gelände|Trainingsplätze/i.test(g))melde('Stadion','Gelände fehlt');if(W.ev('!!S.constr')!==c0)melde('Stadion','Bau ohne Rückfrage');return h+g;}); /* W5d10 */
  for(const k of ['wechsel','berater','suche','liste'])pruefe(`Transfermarkt: Fenster ${k}`,()=>W.ev(`trDialogInhalt('${k}')`));
  pruefe('Stab: Rollen erklärt',()=>{F.stabRollenDialog();return a.ov();});
  pruefe('Kader mit Karte',()=>{W.ev("KF.sel=squad(S.my)[0].id;KF.w=STAND_NR;TAB='kader'");const h=W.ev('V.kader()');if(!/pkopf/.test(h))melde('Kader','keine eingebettete Karte');W.ev('KF.sel=null');return h;});}
// Echte Daten (K35c D1/D2, daten/spieler-tm.js): Marktwert, Aussehen, Alter, Vertrag, Anteil, Gehaltssumme je Verein wie im Modell, Spielerkarte
{const {W,F}=a,S=W.S,such=nm=>S.pl.find(p=>p.n===nm),chk=(was,ok,text)=>{n++;if(!ok)melde('Echte Daten: '+was,text);};
  const sv=such('Mattias Svanberg'),ge=such('Yannick Gerhardt'),ne=such('Manuel Neuer');
  chk('Svanberg',sv&&Math.abs(F.value(sv)/5e6-1)<=0.12,`Marktwert ${sv&&F.value(sv)} statt 5 Mio.`);
  chk('Gerhardt',ge&&Array.isArray(ge.aus)&&ge.aus[0]===1,`Aussehen ${ge&&JSON.stringify(ge.aus)}`);
  chk('Neuer',ne&&ne.age===40&&ne.ct===1&&ne.geb==='1986-03-27'&&ne.fp==='TW',`Alter ${ne&&ne.age}, Vertrag ${ne&&ne.ct}, geboren ${ne&&ne.geb}`);
  const echt=S.pl.filter(p=>p.team>=0&&p.mwf);chk('Anteil',echt.length>=950,`${echt.length} Spieler mit echten Daten (erwartet etwa 1000)`);
  const abw=S.teams.filter(t=>t.lg<=2).map(t=>{const l=echt.filter(p=>p.team===t.id),vor=l.reduce((s,p)=>s+W.ev('salaryFor')(p.str),0),nach=l.reduce((s,p)=>s+p.sal,0);return[t.sh,vor?Math.abs(nach/vor-1):0];}).filter(([,x])=>x>0.01);
  chk('Gehaltssumme',!abw.length,`weicht ab bei ${abw.map(([k,x])=>k+' '+Math.round(x*100)+' %').join(', ')}`);
  pruefe('Interesse statt Bedarf (W5c12)',()=>{const p=S.pl.find(x=>x.team===S.my&&!x.leihe),h=F.interesseKarte(p);if(!/Interesse/.test(h)||/Bedarf anderer/.test(h))melde('Interesse','Karte fehlt oder zeigt noch die Vereinsliste');return h;});
  pruefe('Spielerkarte mit echten Daten',()=>{F.openP(sv.id);const h=a.ov();if(!/Geboren/.test(h)||!/1,86 m/.test(h)||!/Im Verein seit/.test(h))melde('Echte Daten: Spielerkarte','Geburtsdatum, Größe oder „im Verein seit“ fehlt');return h;});}
tage(a,TAGE);rundgang(`Nach ${TAGE} Tagen`,a);
const b=welt(true);tage(b,10);rundgang('Mit Lernstufen',b);
// Schlösser: Mit Lernstufen am Anfang sind Transfers, Trainerstab und Nachwuchs gesperrt, Kader und Tabelle nie. Training ist seit Test 5 (N153) ab der ersten Stufe offen (Trainingsvorlage).
{const {W}=b,K=W.ev('kwKacheln()'),zu=id=>W.ev('kwSperre')(K.find(k=>k.id===id));
  const soll={training:0,transfers:2,stab:3,nachwuchs:3,kader:0,tabelle:0};for(const [id,ab] of Object.entries(soll)){n++;if(zu(id)!==ab)melde('Schloss '+id,`erwartet ${ab}, ist ${zu(id)}`);}}
{const c=welt(true),{W,F}=c,was='B-Lizenz mit Automatik: Spielerfenster'; /* die Kurzform des Automatik-Hinweises, „Ausleihen“ unter der Akte und das Schloss an den Prämien (Prüfung KD3; am Ende, weil sich die Welten in der Edge-Hülle den Zustand teilen) */
  W.ev('S.lizenz.stufe=3;S.lizenz.auto.transfers=1;S.lizenz.auto.leihe=1');
  pruefe(`${was} zum Ausleihen`,()=>{const id=W.ev("(S.pl.find(p=>p.team>=0&&p.team<S.teams.length&&p.team!==S.my&&!p.wech&&!p.leihe&&!stammGeschuetzt(p)&&!istAusland(p)&&leiheKarte(p).includes('<h3>Ausleihen</h3>'))||{}).id");
    if(id==null){melde(was,'kein fremder Spieler zum Ausleihen');return '';}F.ov('');F.openP(id);const h=c.ov();
    if(!/class="card pk-angebot"><h3>[^<]*<\/h3><p class="lz lz-kurz">/.test(h))melde(was,'Transfer-Automatik nicht kurz in der Titelzeile des Angebots');
    if(!/class="pk-ausleihen">(?:(?!<\/div><\/div>)[^])*lz-kurz/.test(h))melde(was,'„Ausleihen“ unter der Akte ohne kurzen Automatik-Hinweis');
    if(!/class="vt-knopf">(?:(?!<\/div>)[^])*lz-schloss[^>]*A-Lizenz/.test(h))melde(was,'gesperrte Prämien ohne Schloss mit „A-Lizenz“');
    if(/kommt mit der/.test(h))melde(was,'Schloss-Satz mit „kommt mit der“ (Mehrzahl, Prüfung KD1)');return h;});}
console.log(`\n${n} Prüfungen, PROBLEME (${probleme.length})\n${probleme.join('\n')||'keine'}`);
if(CI)console.log(`::notice title=Rauchtest Oberfläche::${n} Prüfungen, ${probleme.length} Probleme`); // Zusammenfassung immer als Anmerkung, damit man sieht, dass er gelaufen ist
process.exit(probleme.length?1:0);
