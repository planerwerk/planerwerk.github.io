// Live-Spiel (K05): dein Spiel Minute für Minute mit Eingriffen. Die anderen Spiele des Tages sind vorab berechnet und laufen in der Konferenz mit.
// Wer vorspult, übergibt die Entscheidungen für diese Zeit an den Co-Trainer (K05 §12, U4b).
let LIVE=null;
const ZURUF_TEXT={druck:'Druck machen!',ruhe:'Ruhe bewahren!',konzentration:'Konzentration!',zeit:'Zeit schinden!'};
const ANSPRACHE_TEXT={loben:'Loben',motivieren:'Motivieren',fordern:'Fordern',beruhigen:'Beruhigen',taktik:'Taktik betonen',schweigen:'Schweigen',augenzwinkernd:'Augenzwinkernd'};
const ANSPRACHE_HILFE={loben:'passt bei Führung',motivieren:'passt bei knappem Spiel oder Rückstand',fordern:'passt bei Rückstand, Kämpfer legen zu',beruhigen:'passt bei Führung, weniger Fouls und Patzer',
  taktik:'Umstellungen wirken sofort',schweigen:'nichts, aber auch keine Abnutzung',augenzwinkernd:'wie motivieren, halb so stark, gute Stimmung'};
const liveEinst=()=>{const e=(S.einst&&S.einst.live)||{};return{tempo:e.tempo||'normal',anhalten:Object.assign({},RL.anhalten,e.anhalten||{})};};
function liveEinstSetzen(k,v){S.einst=S.einst||{aus:{}};S.einst.live=S.einst.live||{};if(k==='tempo')S.einst.live.tempo=v;else{S.einst.live.anhalten=S.einst.live.anhalten||{};S.einst.live.anhalten[k]=v;}}

function kickoffLive(){if(BUSY||CONF||LIVE)return;if(S.gespielt===S.tag){closeOv();weiterUI();return;} /* Prüfung JQ1 */BUSY=true;let v=null;
  try{v=tagesSpieleVorbereiten(S.tag,true);}catch(e){fehlerToast(e);}finally{BUSY=false;}
  if(!v)return;if(!v.G){LAST=tagesSpieleAbschliessen(v.out);save();if(LAST.list.length)showConf(LAST);else weiterUI();return;}
  S.live={tag:S.tag,eing:[],m:0,k:0};
  const los=()=>{if(LIVE)return;liveAufbauen(v,trainerTribuene()?'Du bist gesperrt und sitzt heute auf der Tribüne. Wechsel und Taktik gibst du per Telefon durch, Zurufe gibt es nicht, die Halbzeitansprache hält der Co-Trainer.':'');liveStart();};
  if(!(typeof szeneAnpfiff==='function'&&szeneAnpfiff(v.G,los)))los();} /* erst die Szene, dann Einlauf und Uhr (Prüfung ID1) */
function liveAufbauen(v,meldung){const G=v.G,s=G.hid===S.my?0:1;
  LIVE={v,G,s,lauf:false,timer:null,evN:G.ev.length,gewarnt:new Set(),hz:G.m>=45,verl:G.m>=90,ende:G.ende,raus:null,meldung,ansprache:(S.live&&S.live.ansprache)||null,anspPasst:S.live?S.live.anspPasst:null,tab:'spiel'};
  liveFrame();liveRender();}
// Fortsetzen nach Neuladen (K05 §3.3): Das Spiel wird mit denselben Eingriffen bis zur gespeicherten Minute nachgespielt. Die Würfe jeder Minute sind fest (K02), also kommt dasselbe heraus.
function liveFortsetzen(){if(!S.live||LIVE)return;if(S.live.tag!==S.tag||S.phase!=='play'){S.live=null;return;}
  let v=null;try{v=tagesSpieleVorbereiten(S.live.tag,true);}catch(e){console.error(e);VORB_FEHL=null; /* Prüfung JQ3: der sichtbare Anpfiff ist der erste Versuch */}if(!v||!v.G){S.live=null;return;}
  try{const G=v.G,s=G.hid===S.my?0:1,E=S.live.eing;let i=0,spulenBis=-1;
  const anwenden=()=>{while(i<E.length&&E[i].m===G.m&&(!G.elf||E[i].k==null||E[i].k===G.elf.k))liveEingriffAnwenden(G,s,E[i++],b=>{spulenBis=b;});};
  while(!G.ende&&(G.m<S.live.m||(G.elf&&G.elf.k<S.live.k))){anwenden();G.auto[s]=G.m<spulenBis;G.minute();}
  G.auto[s]=false;anwenden();liveAufbauen(v,'Fortgesetzt: Das Spiel steht wieder da, wo du aufgehört hast.');if(G.ende)liveAbpfiff();}
  // Prüfung JM7, JN1: Scheitert das Fortsetzen, kein halbes Live-Fenster und kein Versuch bei jedem „Weiter“. Das Spiel wird neu angepfiffen;
  // was im abgebrochenen Spiel schon wirkte (etwa eine Trainersperre nach Protest, JN2), bleibt (vorläufig, besser als ein Tag, der sich nicht beenden lässt).
  catch(e){console.error(e);if(LIVE){clearInterval(LIVE.timer);LIVE=null;appWach(false);if(typeof atmoStop==='function')atmoStop(true);if(typeof fansStop==='function')fansStop();}
    try{closeOv();}catch(e2){}S.live=null;if(typeof toast==='function')toast('Das unterbrochene Spiel ließ sich nicht fortsetzen. Es wird neu angepfiffen.');}}
function liveEingriffAnwenden(G,s,e,spulen){const x=e.x||[];
  if(e.a==='zuruf')G.zuruf(s,x[0]);else if(e.a==='spieler')G.spielerZuruf(s,x[0],x[1]);else if(e.a==='taktik')G.taktik(s,x[0]);
  else if(e.a==='wechsel')G.wechseln(s,x[0],x[1]);else if(e.a==='ansprache')G.ansprache(s,x[0],x[1]);else if(e.a==='reihe')G.elfmeterReihe[s]=x[0].slice();else if(e.a==='spulen')spulen(x[0]);}
// Eingriff merken und sichern
function liveMerken(a,x){const L=LIVE;if(!L||!S.live)return;S.live.eing.push({m:L.G.m,k:L.G.elf?L.G.elf.k:null,a,x});liveSichern();}
function liveSichern(){const L=LIVE;if(!L||!S.live)return;L.gesichert=Date.now();S.live.m=L.G.m;S.live.k=L.G.elf?L.G.elf.k:0;S.live.ansprache=L.ansprache;S.live.anspPasst=L.anspPasst;try{save();}catch(e){console.error(e);}}
// Rahmen einmal aufbauen, danach nur Teile neu zeichnen
// Live-Bildschirm ohne Scrollen (Test 5 N160, W5j15): kleine Tafel, Reiter, Inhalt, unten die Steuerleiste mit dem Hauptknopf rechts.
// Wann das Spiel anhält, steht seit Test 5 in den Einstellungen (liveAnhaltenKarte), nicht mehr im Spiel.
const LV_TABS=[['spiel','Spiel'],['elf','Wechsel'],['taktik','Taktik'],['rufe','Zurufe'],['stat','Statistik'],['konf','Konferenz']];
const lvI=t=>`<span class="erkl-i" tabindex="0" role="note" data-tip="${esc(t)}" aria-label="${esc(t)}">ⓘ</span>`;
function liveFrame(){
  ov(`<div class="lv-rahmen"><div class="row between lv-kopf"><h2 style="margin:0" id="lv-titel"></h2><span class="clock" id="lv-uhr"></span></div>
  <div id="lv-tafel"></div><div class="lv-druck" id="lv-druck" aria-label="Druckleiste: wer drückt gerade"></div>
  <div class="tabs lv-tabs">${LV_TABS.map(([k,l])=>`<button id="lv-tab-${k}" type="button" aria-pressed="false" onclick="liveTab('${k}')">${l}</button>`).join('')}</div>
  <div id="lv-pause"></div><div id="lv-inhalt" class="lv-inhalt"></div>
  <p class="lv-meldung" id="lv-meldung" role="status"></p><div class="row lv-steuer" id="lv-steuer"></div></div>`);
  document.getElementById('lv-titel').textContent=liveTitel();if(typeof dialogBenennen==='function')dialogBenennen();} /* Name des Fensters erst nach dem Titel (Prüfung IX2) */
function liveAnhaltenKarte(){const E=liveEinst();return`<div class="card"><h3>Live-Spiel: wann es anhält</h3><div class="form">
    ${[['tor','Tor'],['rot','Rote Karte'],['verletzung','Verletzung eines eigenen Spielers'],['elfmeter','Elfmeter'],['gelbRotGefahr','eigener Spieler mit Gelb']].map(([k,l])=>`<label class="pick"><input type="checkbox" ${E.anhalten[k]?'checked':''} onchange="liveEinstSetzen('${k}',this.checked);save()"> ${l}</label>`).join('')}
    <label class="pick"><input type="checkbox" ${E.anhalten.frischeUnter?'checked':''} onchange="liveEinstSetzen('frischeUnter',this.checked?${RL.anhalten.frischeUnter}:0);save()"> eigener Spieler unter ${RL.anhalten.frischeUnter} % Frische</label></div></div>`;}
function liveTitel(){const g=LIVE.v.platz.g;return g.titel;}
function liveTab(k){if(!LIVE)return;liveHalten();LIVE.tab=k;LIVE.ereignis=null;liveRender();}
// Wer eingreift (Reiter wechseln, Spieler zum Auswechseln wählen), hält das allein Weiterlaufen nach einem Ereignis an (Prüfung HV4)
function liveHalten(){const L=LIVE;if(!L||!L.weiterT)return;clearTimeout(L.weiterT);L.weiterT=null;liveSteuer();}
function liveStart(){const L=LIVE;if(!L||L.lauf||L.ende)return;L.lauf=true;L.ereignis=null;L.timer=setInterval(liveTick,RL.tempo[liveEinst().tempo]||1000);appWach(true);liveSteuer();}
function liveStop(){const L=LIVE;if(!L)return;L.lauf=false;clearInterval(L.timer);L.timer=null;appWach(false);if(L.weiterT){clearTimeout(L.weiterT);L.weiterT=null;}liveSichern();liveSteuer();}
// Eine Minute weiter, danach prüfen, ob angehalten wird
// Halbzeit, Verlängerung und Elfmeterschießen holen den Reiter Spiel nach vorn, sonst stand man im Reiter Wechsel ohne Kabine (Test 7 N188)
function liveTick(){const L=LIVE;if(!L)return;const G=L.G;if(G.ende){liveAbpfiff();return;}
  G.minute();const halt=liveHalte();liveRender();
  if(G.ende){liveAbpfiff();return;}
  if((G.m%10===0||L.sichernOffen)&&!G.elf){if(Date.now()-(L.gesichert||0)>=10000){liveSichern();L.sichernOffen=false;}else L.sichernOffen=true;} /* sonst ging bei normalem Tempo jedes zweite Sichern verloren (Prüfung HW7) */ /* bei „sehr schnell“ höchstens alle zehn Sekunden, save() schreibt in der Windows-App die ganze Datei (Prüfung HV6) */
  const p=G.pause();
  if(p==='elfmeter'){liveStop();L.tab='spiel';L.ereignis=null;L.meldung='Auch nach 120 Minuten unentschieden: Elfmeterschießen! Lege die Reihenfolge deiner Schützen fest.';liveRender();return;}if(p==='halbzeit'&&!L.hz){L.hz=true;liveStop();L.tab='spiel';L.ereignis=null;L.wPlan=null;L.raus=null;L.reinWahl=null;L.meldung='Halbzeit. Ansprache, Wechsel und Umstellungen sind jetzt möglich.';if(liveTribuene())liveCoAnsprache();liveRender();return;}
  if(p==='verlaengerung'&&!L.verl){L.verl=true;liveStop();L.tab='spiel';L.ereignis=null;L.meldung='Unentschieden nach 90 Minuten: Es gibt Verlängerung. In der Verlängerung ist ein weiterer Wechsel erlaubt.';liveRender();return;}
  if(halt){L.meldung=halt;if(L.haltArt==='frische'){liveRender();return;} /* müde: nur Hinweis, der Spieler blinkt (N76) */
    if(LV_KARTE.includes(L.haltArt)&&L.haltEv){liveStop();L.ereignis=L.haltEv;L.meldung='';liveRender();return;} /* Tor, Rot, Verletzung, Elfmeter: Karte mit Grund und Vorschlag, wartet auf „Weiter“ (Test 5 N163) */
    liveStop();liveRender();if(L.haltArt!=='verletzung'){L.weiterT=setTimeout(()=>{L.weiterT=null;if(LIVE===L&&!L.lauf&&!L.ende)liveStart();},RL.weiterNach||3000);liveSteuer();}}} /* kurz zeigen, dann allein weiter (K35d N75) */
const LV_KARTE=['tor','rot','verletzung','elfmeter'];
function liveHalte(){const L=LIVE,G=L.G,A=liveEinst().anhalten,neu=G.ev.slice(L.evN);L.evN=G.ev.length;let t=null,art=null,hev=null;
  for(const e of neu){const mein=e.s===L.s;if(e.t==='G'&&mein&&!(G.o&&G.o.test)&&typeof szeneZeigen==='function')szeneZeigen('szene_tor',{art:'blitz',dauer:1100,text:'Tor!'}); /* eine Sekunde (W5d15) */if(protestAnlass(e,L.s)){L.anlass=e.m;L.protestiert=false;} /* Protest an der Seitenlinie möglich (K09g) */let nt=null,na=null;
    if(e.t==='G'&&A.tor){nt=`Tor! ${e.n} trifft zum ${e.sc.join(':')}.`;na='tor';}
    else if(e.t==='R'&&A.rot){nt=`${e.x||`${e.gy?'Gelb-Rot':'Rot'} für ${e.n}`}${mein?' – du bist in Unterzahl.':'.'}`;na='rot';}
    else if(e.t==='I'&&mein&&A.verletzung){nt=`${e.n} ist verletzt (${URSACHE[e.q]||'Verletzung'}) und humpelt nur noch. Wechseln?`;na='verletzung';}
    else if(e.t==='C'&&e.art==='elfmeter'&&A.elfmeter){nt=e.x||'Elfmeter vergeben.';na='elfmeter';}
    else if(e.t==='Y'&&mein&&A.gelbRotGefahr&&e.p&&gelbRotGefahr(G,L.s,e.p)){nt=`Gelb für ${e.n}. Er foult viel, beim nächsten Foul droht Gelb-Rot.`;na='gelb';}
    if(!na)continue;if(art==='verletzung'||na==='verletzung'){t=t?`${t} ${nt}`:nt;if(art!=='verletzung')hev=e;art='verletzung';}else{t=nt;art=na;hev=e;}} /* eine Verletzung hält immer an, auch wenn in derselben Minute noch etwas passiert (Prüfung HV1) */
  if(!t&&A.frischeUnter){const x=G.Ss[L.s].xp.find(y=>!G.off.has(y.p.id)&&!G.raus.has(y.p.id)&&G.fr[y.p.id]<A.frischeUnter&&!L.gewarnt.has(y.p.id));
    if(x){L.gewarnt.add(x.p.id);t=`${x.p.n} ist platt (Frische ${Math.round(G.fr[x.p.id])} %).`;art='frische';}}
  L.haltArt=art;L.haltEv=hev;return t;}
function gelbRotGefahr(G,s,id){const x=G.Ss[s].xp.find(y=>y.p.id===id);if(!x)return false;return posGruppe(x.pos)==='AB'||x.pos==='DM'||hatMk(x.p,'ungestuem')||hatEig(x.p,'hitzkopf');}
// Vorspulen: der Co-Trainer übernimmt bis zur Halbzeit oder bis zum Ende
function liveSpulen(bis){const L=LIVE;if(!L||L.ende)return;if(bis==='ende')L.vorgespult=1;liveStop();const G=L.G,alt=G.auto[L.s],m0=G.m,k0=G.elf?G.elf.k:null;G.auto[L.s]=true;
  while(!G.ende&&!(bis==='hz'&&G.m>=45)){G.minute();}
  G.auto[L.s]=alt;if(S.live){S.live.eing.push({m:m0,k:k0,a:'spulen',x:[G.m]});}L.evN=G.ev.length;L.anlass=null;if(bis==='hz'&&G.m===45){L.hz=true;L.tab='spiel';L.ereignis=null;L.meldung='Halbzeit. Der Co-Trainer hat bis hierher entschieden.';if(liveTribuene())liveCoAnsprache();}
  liveSichern();liveRender();if(G.ende)liveAbpfiff();}
function liveBisEnde(){liveSpulen('ende');}
const TEMPO_SYM=[['normal','▶','normal'],['schnell','▶▶','schnell'],['sehrschnell','▶▶▶','sehr schnell']];
function liveTempo(k){liveEinstSetzen('tempo',k);if(LIVE&&LIVE.lauf){liveStop();liveStart();}else liveSteuer();}
function liveWechselOeffnen(){if(!LIVE||LIVE.ende)return;liveStop();LIVE.tab='elf';liveRender();}
const liveWechselRest=L=>{const G=L.G,max=G.o.test?RTS.wechsel:RL.wechsel.anzahl+(G.m>=90&&G.o.ko?RL.wechsel.verlaengerung:0);return Math.max(0,max-G.wz[L.s]);};
// Ton an und aus im Live-Spiel, wo der Ton läuft (13.12.2026). Bisher nur über die Taste M oder die Einstellungen; klangSetzen zeichnet die Leiste neu.
function liveTonKnopf(){const an=typeof klangEinst==='function'&&klangEinst().an;return`<button type="button" class="lv-ton" aria-pressed="${!an}" aria-label="Stumm (Taste M)" title="${an?'Ton ausschalten':'Ton einschalten'} (Taste M)" onclick="klangUmschalten()">${an?'🔊':'🔇'}</button>`;}
function liveSteuer(){const L=LIVE,el=document.getElementById('lv-steuer');if(!el||!L)return;if(!L.ereignis)L.ereignisFok=null; /* Karte weg: die nächste bekommt den Fokus wieder */
  if(L.ende){const imB=el.contains(document.activeElement);el.innerHTML=`<button class="go" id="lv-weiter" onclick="liveWeiter()">Weiter ▶</button>`;const b=document.getElementById('lv-weiter');if(b&&(!L.endeFok||imB)){L.endeFok=1;b.focus();}return;} /* nur beim Abpfiff selbst oder aus der Leiste, nicht bei Taste M im Reiter Statistik (Pruefung JF2) */
  const fa=document.activeElement,fk=fa&&fa!==el&&el.contains(fa)?(fa.getAttribute('onclick')||fa.className):null; /* Fokus in der Leiste merken: Tempo, Ton und Wechsel zeichnen sie neu, sonst landet die Tastatur auf body (13.12.2026) */
  const E=liveEinst(),G=L.G,fw=typeof G.wechselFrei==='function'?G.wechselFrei(L.s):{ok:true},rest=fw.ok&&G.bank&&G.bank[L.s]&&G.bank[L.s].length?liveWechselRest(L):0; /* ohne freies Fenster oder Bank kein Wechsel (Prüfung HV5) */
  const haupt=L.lauf||L.weiterT?`<button id="lv-pause-btn" onclick="liveStop()">⏸ Pause</button>`:`<button class="go" id="lv-los" onclick="LIVE.meldung='';LIVE.ereignis=null;liveStart()">${L.G.m===0?'Anpfiff':L.G.m===45?'2. Halbzeit':'Weiter ▶'}</button>`;
  el.innerHTML=`<span class="lv-links"><span class="lv-tempo" role="group" aria-label="Tempo">${TEMPO_SYM.map(([k,s,l])=>`<button type="button" aria-pressed="${E.tempo===k}" onclick="liveTempo('${k}')" title="Tempo ${l}" aria-label="Tempo ${l}">${s}</button>`).join('')}</span>${liveTonKnopf()}
    <button type="button" class="lv-wechsel" onclick="liveWechselOeffnen()" title="Wechseln: noch ${rest}" aria-label="Wechseln, noch ${rest}" ${rest?'':'disabled'}>⇄ <b>${rest}</b></button>
    ${protestOffen(L)?`<button onclick="liveProtest()"${lzAus('zurufe')} title="Weckt die Mannschaft auf, kann dir Gelb bringen">Protestieren</button>`:''}
    ${L.G.m<45?`<button class="lv-klein" onclick="liveSpulen('hz')">Bis zur Halbzeit</button>`:''}<button class="lv-klein" onclick="liveBisEnde()">${L.G.elf?'Alle Elfmeter':'Zum Abpfiff'}</button></span>${haupt}`;
  const lb=document.getElementById('lv-los');if(lb&&L.ereignis&&L.ereignisFok!==L.ereignis){L.ereignisFok=L.ereignis;try{lb.focus();}catch(x){}} /* nur wenn die Karte neu ist, sonst stahl Ton oder Tempo den Fokus (Pruefung JF2) */else if(fk){const n=[...el.querySelectorAll('button')].find(b=>(b.getAttribute('onclick')||b.className)===fk&&!b.disabled);const m=n||document.getElementById('lv-los')||document.getElementById('lv-pause-btn'); /* Knopf weg (Protestieren, Bis zur Halbzeit): Hauptknopf (Pruefung JF3) */if(m)try{m.focus();}catch(x){}}} /* Hauptknopf unten rechts wie überall (Test 5 N162) */
function liveAbpfiff(){const L=LIVE;if(!L||L.ende)return;liveStop();L.ende=true;const G=L.G;if(typeof szeneAbpfiffLive==='function')szeneAbpfiffLive(G); /* Szene zum Abpfiff (W5d15), mit Gesamtergebnis (Prüfung ID7) */L.meldung=G.pen?`Elfmeterschießen ${G.pen[0]}:${G.pen[1]}.`:'Abpfiff.';liveRender();liveSteuer();}
// Ansprache wirkt (K05 §8, K05g, 25.11., popolupo, vorläufig): Nach deinem „Fordern“ in der Pause ist die Tordifferenz deiner Mannschaft in der zweiten Halbzeit
// (Minute 46 bis 90) um mindestens RL.ansprache.wirkt.ab besser als in der ersten: Meldung, Glaubwürdigkeit + wirkt.glaub. Nur im Live-Spiel und nur deine eigene Ansprache.
function anspracheWirkt(L){const W=RL.ansprache.wirkt;if(!W||!L||L.ansprache!=='fordern'||!L.G)return false;const dif=(von,bis)=>(L.G.ev||[]).filter(e=>e.t==='G'&&e.m>=von&&e.m<=bis).reduce((a,e)=>a+(e.s===L.s?1:-1),0);
  const d1=dif(0,45),d2=dif(46,90);if(d2-d1<W.ab)return false;glaubAendern(W.glaub);news('Die Ansprache hat gewirkt: Nach deiner deutlichen Pausenrede war die Mannschaft in der zweiten Halbzeit nicht wiederzuerkennen.','good');return true;}
// Ergebnis eintragen und den Tag abschließen
function liveWeiter(){const L=LIVE;if(!L||!L.ende)return;BUSY=true;let out=null;const co=!!(S.live&&S.live.anspCo);
  try{liveEintragen(L.v);S.live=null;if(!L.vorgespult)aufgabe('liveBisEnde');out=tagesSpieleAbschliessen(L.v.out);LAST=out;
    if(L.ansprache&&!(L.G.o&&L.G.o.test)){const T=myT(); /* im Testspiel keine Glaubwürdigkeit und keine Abnutzung (Prüfung GZ B) */T.ansp=[...(T.ansp||[]),L.ansprache].slice(-RL.ansprache.abnutzungSpiele);if(L.anspPasst!=null)halbzeitGlaub(L.anspPasst);if(!co)anspracheWirkt(L);}save();}
  catch(e){fehlerToast(e);}finally{BUSY=false;}
  LIVE=null;atmoStop();fansStop();closeOv();weiterUI();}

// ---------- Eingriffe ----------
function liveZuruf(art){if(!darf('zurufe','zuruf'))return;const L=LIVE;if(!L||L.ende)return;if(liveTribuene()){L.meldung=TRIBUENE_TEXT;liveRender();return;}const r=L.G.zuruf(L.s,art);if(r.ok)liveMerken('zuruf',[art]);
  L.meldung=r.ok?(r.w===1?`„${ZURUF_TEXT[art]}“ – die Mannschaft reagiert.`:r.w>0?`„${ZURUF_TEXT[art]}“ – schon wieder? Wirkt nur noch halb.`:`„${ZURUF_TEXT[art]}“ – keiner hört mehr hin.`):r.grund;liveRender();}
function liveSpielerZuruf(id,art){if(!darf('schuetzen'))return;const L=LIVE;if(!L||L.ende)return;if(liveTribuene()){L.meldung=TRIBUENE_TEXT;liveRender();return;}const p=PIX.get(id),r=L.G.spielerZuruf(L.s,id,art);if(r.ok)liveMerken('spieler',[id,art]);if(r.ok)L.meldung=`${art==='loben'?'Lob':'Kritik'} für ${p.n}: ${r.text}.`;liveRender();}
function liveTaktik(k,v){if(!darf(k==='form'?'formation':k==='stil'?'stil':k==='ein'?'einstellung':v==='SD'||v==='SO'?'ausrichtung5':'ausrichtung3',k==='stil'?'stil':k==='ein'?null:'ordnung'))return;const L=LIVE;if(!L||L.ende)return;const o={};o[k]=v;L.G.taktik(L.s,o);liveMerken('taktik',[o]);const pl=L.G.plan[L.s].filter(x=>x.art===k).pop();
  L.meldung=pl?(pl.ab<=L.G.m+1?'Die Umstellung gilt ab sofort.':`Die Umstellung greift ab der ${pl.ab}. Minute.`):'Unverändert.';liveRender();}
// Wechsel mit Rückfrage (Test 7 N183): Nach Spieler vom Platz und von der Bank steht „X kommt für Y. Sicher?“ mit „Wechseln“ und „Abbrechen“, erst dann gilt er.
// liveRein bleibt der eigentliche Wechsel (auch für Tests und den Vorschlag bei Verletzung/Rot), die Knöpfe gehen über liveReinKlick.
function liveRaus(id){const L=LIVE;if(!L)return;liveHalten();if(L.reinWahl){const r=L.reinWahl;L.reinWahl=null;L.raus=id;liveWechselFragen(r);return;}L.wPlan=null;L.raus=L.raus===id?null:id;liveRender();}
function liveReinKlick(id){const L=LIVE;if(!L)return;if(!L.raus){liveRein(id);return;}liveWechselFragen(id);}
function liveWechselFragen(id){const L=LIVE;liveHalten();L.wPlan=id;liveRender();const b=typeof document!=='undefined'&&document.getElementById&&document.getElementById('lv-ja');if(b)try{b.focus({preventScroll:true});}catch(x){}}
function liveWechselAbbrechen(){const L=LIVE;if(!L)return;L.wPlan=null;L.raus=null;L.reinWahl=null;liveRender();}
function liveRein(id){const L=LIVE;if(!L)return;if(!L.raus){liveHalten();L.reinWahl=L.reinWahl===id?null:id;liveRender();return;} /* erst die Bank gewählt: wartet auf den Spieler vom Platz */
  const aus=PIX.get(L.raus),ein=PIX.get(id),ausId=L.raus,r=L.G.wechseln(L.s,L.raus,id);if(r.ok){liveMerken('wechsel',[ausId,id]);aufgabe('wechsel');}
  L.meldung=r.ok?`Wechsel: ${ein.n} kommt für ${aus.n}.`:r.grund;L.raus=null;L.reinWahl=null;L.wPlan=null;L.evN=L.G.ev.length;liveRender();}
function liveAnsprache(art){if(!darf('zurufe','zuruf'))return;const L=LIVE;if(!L||L.G.m!==45||L.ansprache)return;if(liveTribuene()){liveCoAnsprache();liveRender();return;}const T=myT(),alt=(T.ansp||[]).slice(-(RL.ansprache.abnutzungSpiele-1));
  // Glaubwürdigkeit (K15 §5.5): Die Wirkung hängt davon ab, wie sehr die Mannschaft dir glaubt. Nur Ansprachen mit Anlass verändern danach die Glaubwürdigkeit.
  const abn=(alt.length===RL.ansprache.abnutzungSpiele-1&&alt.every(a=>a===art)&&art!=='schweigen'?0.5:1)*glaubFaktor(),r=L.G.ansprache(L.s,art,abn);L.ansprache=art;L.anspPasst=['loben','motivieren','fordern','beruhigen'].includes(art)?(r.passt&&abn>=glaubFaktor()?true:r.passt?null:false):null;liveMerken('ansprache',[art,abn]);
  L.meldung=`Ansprache „${ANSPRACHE_TEXT[art]}“${r.passt?'':' – passt nicht zur Lage, die Spieler sind irritiert'}${abn<glaubFaktor()?' (kennen sie schon, wirkt nur halb)':''}.`;liveRender();}
// ---------- Tribüne und Protest (K09 §5.4, K09g) ----------
// Auf der Tribüne sitzt du, wenn du für dieses Spiel gesperrt bist (disziplin.js trainerTribuene) oder in diesem Spiel Gelb-Rot gesehen hast (S.live.trib).
const TRIBUENE_TEXT='Du sitzt auf der Tribüne. Zurufe kommen dort nicht an, die Halbzeitansprache hält der Co-Trainer.';
const liveTribuene=()=>trainerTribuene()||!!(S.live&&S.live.trib);
// Halbzeitansprache des Co-Trainers: Mit Wahrscheinlichkeit Qualität ÷ 20 (K16) trifft er die passende (die erste passende aus loben, motivieren, fordern, beruhigen),
// sonst „Taktik betonen“. Ohne Zufall (Hash aus Saison, Tag, Verein), ohne Wirkung auf deine Glaubwürdigkeit. Gemerkt wie deine Ansprache, also auch nach Neuladen gleich.
function liveCoAnsprache(){const L=LIVE;if(!L||L.ansprache||L.G.m!==45)return;const G=L.G,q=stabQ(S.my,'co')/20,h=(hash32(['coAnsprache',S.season,S.tag,S.my].join('|'))%1000)/1000;
  const pass=['loben','motivieren','fordern','beruhigen'].find(a=>G.passt(L.s,a)),art=pass&&h<q?pass:'taktik';G.ansprache(L.s,art,1);L.ansprache=art;L.anspPasst=null;if(S.live)S.live.anspCo=1;liveMerken('ansprache',[art,1]);
  L.meldung=`Halbzeit. Du sitzt auf der Tribüne, in der Kabine spricht der Co-Trainer: „${ANSPRACHE_TEXT[art]}“.`;} /* anspCo: die Ansprache hielt der Co-Trainer, nicht du (Prüfung FG2) */
// Protest an der Seitenlinie: bis RD.trainer.protestMinuten nach einem Elfmeter gegen dich oder einem Platzverweis bei dir, einmal je Anlass, nur mit dem Bereich zurufe.
// Die Mannschaft wird wach (wie „Druck machen!“, mit dessen Abnutzung). Der Schiedsrichter zeigt dir mit protestGelb × Strenge Gelb (ohne Zufall, Hash). Die zweite Gelbe
// im selben Spiel ist Gelb-Rot: Tribüne für den Rest des Spiels und gelbRotSpiele Spiele Sperre (zählt nicht zu den Gelben der Saison).
// Seit K09i: mit protestRot × Strenge gleich Rot (vor der Gelben geprüft, derselbe Hash): Tribüne und rotSpiele Spiele Sperre.
const protestAnlass=(e,s)=>(e.art==='elfmeter'&&(e.t==='G'||e.t==='C')&&e.s!==s)||(e.t==='R'&&e.s===s);
const protestOffen=L=>!!L&&!L.ende&&L.anlass!=null&&L.G.m-L.anlass<=RD.trainer.protestMinuten&&!L.protestiert&&!liveTribuene()&&!(L.G.o&&L.G.o.test); // im Testspiel kein Protest (K11)
// Ab sofort auf der Tribüne (Gelb-Rot, Rot): in der Halbzeitpause spricht gleich der Co-Trainer (Prüfung FG2)
function liveAufTribuene(L,text){S.live.trib=1;L.meldung=text;if(L.G.m===45&&!L.ansprache){liveCoAnsprache();L.meldung=text+' '+L.meldung;}}
function liveProtest(){if(!darf('zurufe','zuruf'))return;const L=LIVE;if(!protestOffen(L)||!S.live)return;const T=RD.trainer,G=L.G,SL=S.live;L.protestiert=true;
  const n=SL.prot=(SL.prot||0)+1,h=(hash32(['protest',S.season,S.tag,S.my,G.m,n].join('|'))%1000)/1000,st=((G.schiri&&G.schiri.st)||1)*(typeof lebenProtestFaktor==='function'?lebenProtestFaktor():1) /* in der Trauer dünnhäutiger (K45) */,rot=h<T.protestRot*st,gelb=h<(T.protestRot+T.protestGelb)*st /* FL8: Gelb wirklich mit protestGelb, nach Rot */;
  const r=G.zuruf(L.s,'druck');if(r.ok)liveMerken('zuruf',['druck']);
  const ruhe=(rot||gelb)&&typeof lebenRuhig==='function'?lebenRuhig(n):''; /* mit Haustier manchmal ruhig geblieben (K45) */
  if(ruhe)L.meldung=ruhe;
  else if(rot){SL.rot=1;trainerSperre(T.rotSpiele,S.mgrW?'Rote Karte für die Trainerin':'Rote Karte für den Trainer');liveAufTribuene(L,'Rot für dich! Der Schiedsrichter schickt dich sofort auf die Tribüne.');}
  else if(!gelb)L.meldung='Du stürmst an die Seitenlinie und schimpfst. Der Schiedsrichter lässt es durchgehen, die Mannschaft ist hellwach.';
  else if((SL.tg||0)>=1){SL.tg=2;trainerSperre(T.gelbRotSpiele,S.mgrW?'Gelb-Rot für die Trainerin':'Gelb-Rot für den Trainer');liveAufTribuene(L,'Gelb-Rot für dich! Du musst auf die Tribüne, den Rest des Spiels coacht der Co-Trainer mit.');}
  else{SL.tg=1;const g=trainerGelb();L.meldung=`Gelb für dich wegen Protests (${g}. Gelbe als ${trainerIn('Trainer')} in dieser Saison${g%T.sperreJe===0?', das heißt ein Spiel Sperre':`, gesperrt nach der ${Math.ceil(g/T.sperreJe)*T.sperreJe}.`}). Die Mannschaft ist hellwach.`;}
  liveSichern();liveRender();}

// ---------- Anzeige ----------
// Sequenzen (K39 §3.4, W5e3): kurze Animationen bei großen Momenten. Sie blockieren nichts und verschwinden von selbst. Stufe je Gerät
// (REGELN.darstellung.sequenzen: an, kurz, aus), aus bei „weniger Bewegung“ im Gerät. Ohne Zufall: Konfetti aus hash32, keine Wirkung aufs Spiel.
function sequenzStufe(){const D=REGELN.darstellung.sequenzen;try{const v=localStorage.getItem(D.schluessel);if(D.stufen[v])return v;}catch(e){}return D.standard;}
function sequenzSetzen(v){const D=REGELN.darstellung.sequenzen;if(!D.stufen[v])return;try{localStorage.setItem(D.schluessel,v);}catch(e){}}
const sequenzAn=()=>sequenzStufe()!=='aus'&&!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function konfetti(farbe,n=28){if(typeof document==='undefined')return;const box=document.createElement('div');box.className='konfetti';box.setAttribute('aria-hidden','true');
  box.innerHTML=Array.from({length:n},(_,i)=>{const h=hash32('konfetti|'+i);return`<i style="left:${h%100}%;background:${i%3?farbe:'#ffffff'};animation-delay:${(h>>>8)%400}ms;--dx:${((h>>>16)%120)-60}px"></i>`;}).join('');
  document.body.appendChild(box);setTimeout(()=>box.remove(),2400);}
// Saisonwechsel (K39 §3.3 und §3.4, W5e8): kurzer Bildschirm „Neue Saison“ mit Anzeigetafel und einem Tipp. Er blockiert nichts (pointer-events: none)
// und verschwindet von selbst; nicht beim ersten Zeichnen nach dem Laden. Tipp fest aus Seed und Saison (hash32), kein Spielzufall, nichts im Spielstand.
let SAISON_GESEHEN=null,SAISON_STAND=-1; // SAISON_STAND: Nummer des Spielstands (STAND_NR, Prüfung JN4), zu dem die gemerkte Saison gehört (Prüfung GA2: Laden und neues Spiel setzen zurück)
function saisonSequenz(){if(typeof document==='undefined'||typeof document.createElement!=='function'||typeof S==='undefined'||!S)return;const k=`${S.seed}|${S.season}`;
  if(SAISON_STAND!==STAND_NR||SAISON_GESEHEN===null){SAISON_STAND=STAND_NR;SAISON_GESEHEN=k;return;}if(SAISON_GESEHEN===k)return;SAISON_GESEHEN=k;if(!sequenzAn()||!document.body)return;
  const kurz=sequenzStufe()==='kurz',tipp=TIPPS.length?TIPPS[hash32('tipp|'+k)%TIPPS.length]:'',el=document.createElement('div');el.className='saisonwechsel';el.setAttribute('role','status');
  el.innerHTML=`<div class="sw-tafel"><span>Neue Saison</span><b>${S.season}/${String((S.season+1)%100).padStart(2,'0')}</b></div>${tipp?`<p class="sw-tipp"><b>Tipp:</b> ${esc(tipp)}</p>`:''}`;
  document.body.appendChild(el);setTimeout(()=>el.classList.add('weg'),kurz?1200:2600);setTimeout(()=>el.remove(),kurz?1700:3100);}
// Titel und Aufstieg (K39 §3.4, W5e6): einmal je Saison und Sitzung Konfetti und Jubel in der Saisonbilanz. Nicht im Spielstand gemerkt.
const TITEL_GEFEIERT=new WeakMap(); // Spielstand-Objekt → gefeierte Saison; hält alte Spielstände nicht im Speicher fest (Hinweis aus Prüfung GC)
// Verein aus der Bilanz (sm.my, nach einer Entlassung ist S.my schon der neue), Aufstieg auch über die Relegation, gemerkt je Karriere (Prüfung FZ2, FZ3)
function titelFeier(sm){if(!sm||typeof S==='undefined'||!S)return;const m=sm.my!=null?sm.my:S.my,k=`${S.seed}|${sm.season}`,dabei=l=>(l||[]).includes(m);if(TITEL_GEFEIERT.get(S)===k)return; // je Spielstand-Objekt (Hinweise aus Prüfung GB und GC)
  const rel=(sm.rel&&sm.rw===m&&sm.rel[1]===m)||(sm.rel2&&sm.rw2===m&&sm.rel2[1]===m);
  if(!(sm.champ===m||sm.champ2===m||sm.champ3===m||sm.cup===m||dabei(sm.up)||dabei(sm.up3)||dabei(sm.up4)||rel))return;TITEL_GEFEIERT.set(S,k);
  if(sequenzAn()){konfetti((S.teams[m]&&S.teams[m].col)||myT().col,48);klang('jubel');}}
function torSequenz(meins,farbe){if(typeof document==='undefined'||!sequenzAn())return;const kurz=sequenzStufe()==='kurz',el=document.getElementById('lv-tafel');
  if(el){el.classList.remove('tor-blitz','tor-gegner');void el.offsetWidth;el.classList.add(meins?'tor-blitz':'tor-gegner');setTimeout(()=>el.classList.remove('tor-blitz','tor-gegner'),kurz?700:1400);}
  if(meins&&!kurz)konfetti(farbe||'#ffc83d');}
// Einlauf (K39 §3.4, W5e9): vor dem Anpfiff fahren Wappen und Namen auf der Anzeigetafel kurz ein. Blockiert nichts, keine Wirkung aufs Spiel.
function einlaufSequenz(){if(typeof document==='undefined'||typeof document.getElementById!=='function'||!sequenzAn())return;const el=document.getElementById('lv-tafel');if(!el||!el.classList)return;
  el.classList.add('einlauf');setTimeout(()=>el.classList.remove('einlauf'),sequenzStufe()==='kurz'?500:1300);}
// Entlassung (K39 §3.4, W5e11): Im Büro flackert die Schreibtischlampe und geht aus, der Bildschirm wird dunkel, dann bleiben die Jobangebote.
// Nur bei einer Entlassung, nicht beim Rücktritt. Einmal je Spielstand-Objekt und Entlassungstag, klickdurchlässig, nichts im Spielstand.
const ENTLASSUNG_GEZEIGT=new WeakMap();
function entlassungSequenz(){if(typeof document==='undefined'||typeof document.createElement!=='function'||typeof S==='undefined'||!S||!S.fired||S.ruecktritt)return;
  const k=`${S.season}|${S.tag}`;if(ENTLASSUNG_GEZEIGT.get(S)===k)return;ENTLASSUNG_GEZEIGT.set(S,k);if(!sequenzAn()||!document.body)return;
  const kurz=sequenzStufe()==='kurz',el=document.createElement('div');el.className='entlassung'+(kurz?' kurz':'');el.setAttribute('aria-hidden','true'); // nur Bild, „Entlassen!“ sagt der Dialog darunter (Hinweis aus Prüfung GE)
  el.innerHTML=`<svg viewBox="0 0 200 160" aria-hidden="true"><polygon class="el-schein" points="80,60 120,60 172,148 28,148" fill="#ffd27a" fill-opacity=".32"/>
    <path d="M100 146 L124 100 L100 44" stroke="#9aa4b2" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="84" y="142" width="32" height="6" rx="2" fill="#9aa4b2"/>
    <polygon points="72,62 128,62 114,40 86,40" fill="#3d4a5c"/><circle class="el-schein" cx="100" cy="64" r="6" fill="#fff3c4"/><rect x="16" y="148" width="168" height="9" rx="2" fill="#5b4636"/></svg>
    <p>Entlassen</p>`;
  document.body.appendChild(el);setTimeout(()=>klang('klick'),kurz?300:1000);setTimeout(()=>el.classList.add('weg'),kurz?1100:2800);setTimeout(()=>el.remove(),kurz?1600:3400);}
// Abpfiff (K39 §3.4, W5e12): Licht der Anzeigetafel nach dem Ergebnis aus deiner Sicht, warm nach einem Sieg, kalt nach einer Niederlage (auch im Elfmeterschießen).
// Nur wenn der Abpfiff live kommt, nicht beim Fortsetzen eines beendeten Spiels. Nur Anzeige.
function abpfiffSequenz(L,G){if(typeof document==='undefined'||typeof document.getElementById!=='function'||!sequenzAn()||L.s==null)return;const el=document.getElementById('lv-tafel');if(!el||!el.classList)return;
  // Elfmeterschießen zuerst, im Rückspiel zählt das Gesamtergebnis (G.o.agg), sonst das Spiel (Prüfung GE2)
  const A=G.o&&G.o.agg,d=G.pen?G.pen[L.s]-G.pen[1-L.s]:A?(G.sc[L.s]+A[L.s])-(G.sc[1-L.s]+A[1-L.s]):G.sc[L.s]-G.sc[1-L.s];el.classList.add(d>0?'abpfiff-sieg':d<0?'abpfiff-niederlage':'abpfiff-remis');}
// Stärke der Stadionatmosphäre (W5f2, Werte in REGELN.klang.atmo): Plätze der Heimelf (Amateure 3.000, Auslandsvereine 40.000), Rückstand der Heimelf, knappe Schlussphase,
// vor dem Anpfiff und in der Halbzeit leiser (nicht bei anderen Halten, etwa nach einem Tor, Prüfung GE3). Der Jubel nach einem Tor läuft getrennt (atmoTor in js/klang.js).
// Nur Klang, keine Wirkung aufs Spiel.
function atmoStaerke(L,G){const A=REGELN.klang.atmo,h=G.hid<1000?S.teams[G.hid]:null,cap=h&&h.cap?h.cap:G.hid>=AV0?40000:3000;let x=A.grund+A.groesse*Math.min(1,Math.sqrt(cap/A.voll));
  if(G.sc[1]-G.sc[0]>=2)x*=A.rueckstand;if(G.m>=A.schlussAb&&Math.abs(G.sc[0]-G.sc[1])<=1)x+=A.schluss;if(!L.lauf&&(G.m===0||G.m===45))x*=A.pause;return x;}
// Atmosphäre des laufenden Live-Spiels starten und auf den Stand bringen (aus liveRender und aus js/klang.js bei Ton an, Lautstärke, Rückkehr in den Tab)
function atmoNachfuehren(){const L=LIVE;if(!L||L.ende||!L.G)return;atmoStart();atmoPegel(atmoStaerke(L,L.G));fansStart();} /* fansStart: Fangesänge aus Dateien, wenn es welche gibt (js/klang.js) */
function liveRender(){const L=LIVE;if(!L)return;if(!document.getElementById('lv-inhalt'))liveFrame();const G=L.G,r={h:G.hid,a:G.aid};
  document.getElementById('lv-uhr').textContent=L.ende?'Ende':G.elf?'i.E.':G.m===0?'0′':G.m+'′';
  const karten=s=>{const n=G.ev.filter(e=>e.s===s&&e.t==='R').length;return n?` <span class="lv-rot" title="Platzverweise">${'▮'.repeat(n)}</span>`:'';};
  const tafel=document.getElementById('lv-tafel'),tafelHtml=`<div class="board"><div class="t">${wappen(G.hid,30)}${esc(tn(G.hid))}${karten(0)}</div><div class="score">${G.sc[0]}:${G.sc[1]}</div><div class="t">${karten(1)}${esc(tn(G.aid))}${wappen(G.aid,30)}</div></div>${G.pen?`<p class="dim" style="text-align:center;margin-top:6px">Elfmeterschießen ${G.pen[0]}:${G.pen[1]}</p>`:''}`;
  if(tafel.__html!==tafelHtml){tafel.innerHTML=tafelHtml;tafel.__html=tafelHtml;} // nur bei Änderung neu schreiben, sonst startet der Einlauf ständig neu (Prüfung GC1)
  const sprung=!!L.pfAlt&&G.m-L.pfAlt.m>1; // vorgespult: keine einzelnen Momente nachholen (Prüfung FX5)
  if(L.scAlt&&!sprung){const d0=G.sc[L.s]-L.scAlt[L.s],d1=G.sc[1-L.s]-L.scAlt[1-L.s];let aufn=false;if(d0>0){torSequenz(true,myT().col);try{aufn=fansSingen('tor');}catch(x){}if(!aufn)klang('jubel');}else if(d1>0){torSequenz(false);klang('raunen');}if(d0>0||d1>0)try{atmoNachfuehren();if(!aufn)atmoTor();}catch(x){}} /* Test 7 N182: Rauschen plus Aufnahme klang wie ein kaputter Düsenjet; mit Aufnahme nur sie */ /* erst die Schleife, dann der Jubel (Hinweis aus Prüfung GF) */L.scAlt=G.sc.slice(); // Torjubel (K39 §3.4, W5e3)
  if(L.pfAlt){if(!L.pfAlt.ende&&L.ende){klang('pfiff3');abpfiffSequenz(L,G);}else if(!sprung&&!L.pfAlt.hz&&L.hz)klang('pfiff');else if(!sprung&&L.pfAlt.m===0&&G.m>0)klang('pfiff');}L.pfAlt={m:G.m,hz:L.hz,ende:L.ende}; // Pfiffe (K41, W5f): Anpfiff, Halbzeit, Abpfiff; beides nicht beim Fortsetzen
  try{if(L.ende){atmoStop();fansStop();}else atmoNachfuehren();}catch(x){} // Stadionatmosphäre (W5f2): klingt nach dem Abpfiff aus; ein Fehler im Klang hält das Spiel nicht an
  if(!L.einlauf&&G.m===0&&!L.ende){L.einlauf=1;if(tafel&&tafel.classList)tafel.classList.remove('abpfiff-sieg','abpfiff-niederlage','abpfiff-remis');einlaufSequenz();} // Einlauf (K39 §3.4, W5e9): nur vor dem Anpfiff, Licht vom letzten Abpfiff aus (W5e12)
  document.getElementById('lv-druck').innerHTML=liveDruck();
  document.getElementById('lv-meldung').textContent=L.meldung||'';
  /* Fokus im Inhalt oder in der Pausenkarte merken (13.12.2026): Taktik, Zurufe und Wechsel zeichnen neu, der Fokus fiel auf body. Gleicher Knopf (id, sonst onclick), sonst der aktive Reiter */
  const inh0=document.getElementById('lv-inhalt'),pa0=document.getElementById('lv-pause'),fa0=document.activeElement,fk0=fa0&&fa0!==document.body&&((inh0&&inh0.contains(fa0))||(pa0&&pa0.contains(fa0)))&&!(fa0.matches&&fa0.matches('.lv-alle summary'))?(fa0.id?'#'+fa0.id:fa0.getAttribute('onclick')||''):null,fc0=fk0===''?(inh0&&inh0.contains(fa0)?'inh':'pause'):null,fi0=fc0?[...(fc0==='inh'?inh0:pa0).querySelectorAll(FOKUSBAR)].indexOf(fa0):-1; /* ⓘ ohne id und onclick: Stelle in der Liste (Pruefung JF1) */
  const pz=L.tab!=='spiel'||L.ereignis?'':G.pause()==='elfmeter'&&!L.lauf?liveElfmeter():G.m===45&&!L.ende&&!L.lauf?liveHalbzeit():'';{const pe=document.getElementById('lv-pause');if(pe.__html!==pz){pe.innerHTML=pz;pe.__html=pz;}} /* nur bei Änderung, sonst bei jedem Tick neu (Pruefung JF1) */ /* Halbzeit und Elfmeter nur im Reiter Spiel, dort statt des Tickers (Test 5 N160) */
  LV_TABS.map(x=>x[0]).forEach(k=>{const b=document.getElementById('lv-tab-'+k);if(b){b.classList.toggle('on',L.tab===k);b.setAttribute('aria-pressed',String(L.tab===k));}}); /* aria-pressed: Bildschirmleser und Kontrastmodus sehen den aktiven Reiter (Pruefung JC8) */
  const inh=document.getElementById('lv-inhalt'),fs=!!document.activeElement&&inh.contains(document.activeElement)&&document.activeElement.matches&&document.activeElement.matches('.lv-alle summary');
  {const ih=L.ereignis?liveEreignisKarte():pz?'':L.tab==='elf'?liveElf():L.tab==='taktik'?liveTaktikAnsicht():L.tab==='rufe'?liveZurufeAnsicht():L.tab==='stat'?liveStat():L.tab==='konf'?liveKonf():liveTicker(r);if(inh.__html!==ih){inh.innerHTML=ih;inh.__html=ih;}}
  if(fs){const s=inh.querySelector('.lv-alle summary');if(s)s.focus();}
  if(fk0!=null){const wo=[document.getElementById('lv-pause'),inh].filter(Boolean),n=fk0.startsWith('#')?document.getElementById(fk0.slice(1)):fk0?wo.map(c=>[...c.querySelectorAll('[onclick]')].find(b=>b.getAttribute('onclick')===fk0&&!b.disabled)).find(Boolean):fi0>=0?[...(fc0==='inh'?inh:document.getElementById('lv-pause')).querySelectorAll(FOKUSBAR)][fi0]:null,m=n&&!n.disabled&&wo.some(c=>c.contains(n))?n:document.getElementById('lv-tab-'+L.tab);if(m&&document.activeElement!==m)try{m.focus({preventScroll:true});}catch(x){}}
  liveSteuer();}
// Druckleiste (K05 §5.6): Ballbesitz der letzten 5 Minuten, gewichtet mit Chancen. Reine Anzeige.
function liveDruck(){const L=LIVE,G=L.G,D=RL.druckleiste,von=G.m-D.minuten;let w=[0,0];
  G.verlauf.filter(x=>x[0]>von).forEach(x=>w[x[1]]+=1);G.ev.filter(e=>e.m>von&&(e.t==='C'||e.t==='G')).forEach(e=>w[e.s]+=e.art==='gross'||e.t==='G'?D.gross:D.halb);
  const sum=w[0]+w[1],h=sum?Math.round(100*w[0]/sum):50;return`<div class="lv-druck-bar"><i style="width:${h}%"></i></div><div class="lv-druck-lbl"><span>${esc(tn(G.hid))} ${h} %</span><span>Druck, letzte ${D.minuten} Minuten</span><span>${100-h} % ${esc(tn(G.aid))}</span></div>`;}
// Ereigniskarte (Test 5 N163, W5j15): Was ist passiert, warum, und wen du bringen könntest. Das Spiel wartet auf „Weiter“.
const liveKannWechseln=()=>{const L=LIVE,G=L.G,fw=G.wechselFrei(L.s);return fw.ok&&G.bank[L.s].length>0&&liveWechselRest(L)>0;};
function liveBesterFuer(pos,ohne){const G=LIVE.G;return G.bank[LIVE.s].map(id=>PIX.get(id)).filter(p=>p&&p.id!==ohne).sort((a,b)=>eignung(b,pos)*b.str-eignung(a,pos)*a.str)[0]||null;}
function liveVorschlag(e){const L=LIVE,G=L.G,s=L.s;if(e.s!==s||!liveKannWechseln())return null;const xp=G.Ss[s].xp,x=xp.find(y=>y.p.id===e.p);if(!x)return null;
  if(e.t==='I'){const b=liveBesterFuer(x.pos);return b?{raus:e.p,rein:b.id}:null;}
  if(e.t!=='R')return null;const g=posGruppe(x.pos);if(g!=='TW'&&g!=='AB')return null; /* fehlt ein Torwart oder Verteidiger, muss ein Stürmer weichen */
  const b=x.pos==='TW'?G.bank[s].map(id=>PIX.get(id)).find(p=>p&&p.pos==='TW'):liveBesterFuer(x.pos);if(!b)return null;
  const weg=xp.filter(y=>!G.off.has(y.p.id)&&!G.raus.has(y.p.id)&&y.pos!=='TW').sort((a,c)=>({ST:0,MF:1,AB:2}[posGruppe(a.pos)]??3)-({ST:0,MF:1,AB:2}[posGruppe(c.pos)]??3)||G.fr[a.p.id]-G.fr[c.p.id])[0];
  return weg?{raus:weg.p.id,rein:b.id}:null;}
function liveVorschlagNehmen(a,b){const L=LIVE;if(!L)return;L.reinWahl=null;L.raus=a;L.ereignis=null;liveRein(b);}
function liveEreignisKarte(){const L=LIVE,G=L.G,e=L.ereignis,mein=e.s===L.s,p=e.p!=null?PIX.get(e.p):null,team=e.s?G.aid:G.hid;let sym,titel,grund;
  if(e.t==='G'){sym='⚽';titel=mein?'Tor!':'Gegentor';grund=evText(e,{h:G.hid,a:G.aid});}
  else if(e.t==='R'){sym='🟥';titel=`${e.gy?'Gelb-Rot':'Rot'} für ${esc(e.n)}`;grund=`${esc(e.gy?'Zweite Gelbe Karte':VERGEHEN[e.art]||'Platzverweis')}. ${mein?'Ihr spielt in Unterzahl.':'Der Gegner spielt in Unterzahl.'}`;}
  else if(e.t==='I'){sym='✚';titel=`${esc(e.n)} ist verletzt`;grund=`${esc(URSACHE[e.q]||'Verletzung')}. Er humpelt nur noch.`;}
  else{sym='🎯';titel='Elfmeter!';grund=esc(e.x||'');}
  const sz=typeof szeneEreignis==='function'?szeneEreignis(e.t,team,String(e.m)):'',g=sz?40:72; /* Paket 5: Bild zum Ereignis in den Farben der Mannschaft, Gesicht klein davor */
  const v=liveVorschlag(e),vr=v&&PIX.get(v.rein),va=v&&PIX.get(v.raus);let bild='';try{bild=p&&!G.Ss[e.s].am?gesicht(p,g):wappen(team,g-8);}catch(x){bild=wappen(team,g-8);}
  return`<div class="lv-ek ${mein?'wir':'die'}${sz?' mit-szene':''}"><div class="lv-ek-bild">${sz}${sz?`<span class="lv-ek-gs">${bild}</span>`:bild}<b class="lv-ek-sym" aria-hidden="true">${sym}</b></div>
    <div class="lv-ek-text"><span class="lv-ek-min">${e.m}′</span><h3>${titel}</h3><p>${grund}</p>
    ${mein&&(e.t==='R'||e.t==='I')&&liveKannWechseln()?`<div class="row">${v&&vr&&va?`<button class="lv-ek-vorschlag" onclick="liveVorschlagNehmen(${v.raus},${v.rein})">${gesicht(vr,24)} ${esc(last(vr.n))} für ${esc(last(va.n))}</button>`:''}<button onclick="liveTab('elf')">⇄ Selbst wechseln</button></div>`:''}</div></div>`;}
function liveTicker(r){const G=LIVE.G,l=G.ev.filter(e=>e.t!=='P'||LIVE.ende).map((e,i)=>({m:e.m,h:evText(e,r),t:e.t,o:0,i}));l.push({m:0,h:'Anpfiff.',t:'K',o:1});
  if(G.m>=45)l.push({m:45,h:'Halbzeit.',t:'K',o:1});if(G.m>90)l.push({m:90,h:'Verlängerung.',t:'K',o:1});if(LIVE.ende)l.push({m:G.m,h:'Abpfiff.',t:'K',o:1});
  l.sort((a,b)=>b.m-a.m||b.o-a.o||(b.i||0)-(a.i||0));const z=l[0];
  return`${liveZeitstrahl()}${liveFeldRufe()}${z?`<p class="lv-letzt"><span>${z.m}′</span>${EV_SYM[z.t]?`<b aria-hidden="true">${EV_SYM[z.t]}</b>`:''}<span>${z.h}</span></p>`:''}${liveElfKurz()}<details class="lv-alle"${LIVE.alleOffen?' open':''} ontoggle="if(LIVE)LIVE.alleOffen=this.open"><summary>Alle Ereignisse</summary><div class="tick">${l.map(e=>`<div><span>${e.m}'</span><i class="ic ${e.t}"></i><span>${e.h}</span></div>`).join('')}</div></details>`;}
// Deine Elf auf einen Blick (K47 §4.3): im Reiter Spiel unter dem Ticker Note, letzte Aktionen und Kraft; ein Klick öffnet die Spielakte im Reiter Wechsel
function liveElfKurz(){const L=LIVE,G=L.G,sd=G.Ss[L.s];if(!sd||sd.am||!G.m)return'';const xp=sd.xp.filter(x=>!G.raus.has(x.p.id)&&!G.off.has(x.p.id));
  return`<div class="lv-kurz" role="group" aria-label="Deine Elf: Note und Kraft"><h4>Deine Elf <span class="dim">Note · zuletzt · Kraft</span></h4><div class="lv-kurz-raster">${xp.map(x=>{const p=x.p,f=Math.round(G.fr[p.id]),n=G.note(p.id),k=kraftStufe(f);
    return`<button type="button" class="lv-kurz-sp" onclick="liveAkteOeffnen(${p.id})" aria-label="${esc(`${p.n}, ${x.pos}, Note ${n==null?'noch keine':noteZahl(n)+', '+noteWort(n)}, Kraft ${f} %, ${k.w}: Spielakte zeigen`)}"><span class="pos ${posGruppe(x.pos)}">${x.pos}</span><span class="lv-n">${esc(last(p.n))}</span><span class="lv-note ${noteKl(n)}">${noteZahl(n)}</span><span class="lv-trend">${liveTrend(p.id,3)}</span><small class="lv-kraft-z ${k.kl}">${f} %</small></button>`;}).join('')}</div></div>`;}
// Zurufe am Spielfeld (K35l W5l2, Test 8 N200: „zu weit weg vom Spielgeschehen“): die Zurufe an die Mannschaft direkt unter dem Zeitstrahl. Einzelne Spieler weiter im Reiter Zurufe.
function liveFeldRufe(){const L=LIVE,G=L.G,s=L.s;if(L.ende||G.elf)return'';const trib=liveTribuene(),aus=trib?` disabled title="${esc(TRIBUENE_TEXT)}"`:'';
  const aktiv=new Map(G.rufe[s].filter(r=>G.m>=r.m&&G.m<r.m+RL.zurufe.dauer&&r.w).map(r=>[r.art,r.m+RL.zurufe.dauer]));
  return`<div class="lv-feldrufe" role="group" aria-label="Zurufe an die Mannschaft"><span class="lv-feldrufe-t" aria-hidden="true">📣</span>${ZURUFE.map(a=>`<button type="button" class="${aktiv.has(a)?'on':''}" aria-pressed="${aktiv.has(a)}" onclick="liveZuruf('${a}')"${aus||lzAus('zurufe')}${aktiv.has(a)&&!aus?` title="wirkt bis ${aktiv.get(a)}′"`:''}>${ZURUF_TEXT[a]}${aktiv.has(a)?` <small>bis ${aktiv.get(a)}′</small>`:''}</button>`).join('')}<button type="button" class="lv-feldrufe-mehr" onclick="liveTab('rufe')">An einzelne Spieler ›</button></div>`;}
// Ereignisse als Symbole auf einem Zeitstrahl (K35d N80): oben deine, unten die des Gegners
const EV_SYM={G:'⚽',Y:'🟨',R:'🟥',S:'🔁',I:'✚',E:'🎯'};
function liveZeitstrahl(){const L=LIVE,G=L.G,max=G.m>90?120:90,r={h:G.hid,a:G.aid},ev=G.ev.filter(e=>EV_SYM[e.t]||(e.t==='C'&&e.art==='gross'));
  return`<div class="lv-zeit" role="img" aria-label="Zeitstrahl: ${nWort(ev.length,'Ereignis','Ereignisse')}"><div class="lv-zeit-bahn"><i style="width:${Math.min(100,G.m/max*100).toFixed(1)}%"></i><span>45′</span></div>${ev.map(e=>`<span class="lv-ev ${e.s===L.s?'wir':'die'}" style="left:${Math.min(98,e.m/max*100).toFixed(1)}%" title="${e.m}′ ${esc(String(evText(e,r)).replace(/<[^>]*>/g,''))}">${EV_SYM[e.t]||'💥'}</span>`).join('')}</div>`;}
// Leistung im Spiel (K47, 29.12.2026, popolupo, vorläufig): Live-Note mit Wort, die letzten Aktionen als ▲ und ▼, Kraft als Zahl mit Stufe, Spielakte mit allen Aktionen
// und der Einschätzung des Co-Trainers. Nie nur Farbe: Zahl und Wort stehen immer dabei (für Vorleseprogramme in einem unsichtbaren Text).
const noteWort=n=>n==null?'noch keine Note':n<=1.5?'überragend':n<=2.5?'gut':n<=3.5?'ordentlich':n<=4.5?'mäßig':'schwach';
const noteKl=n=>n==null?'leer':n<=2.5?'gut':n<=3.5?'mittel':n<=4.5?'warn':'bad';
const noteZahl=n=>n==null?'–':String(n).replace('.',',');
function kraftStufe(f){const K=RE.leistung.kraft;return f>=K.frisch?{w:'frisch',lang:'frisch',kl:''}:f>=K.platt?{w:'müde',lang:'müde, Verletzungsgefahr steigt',kl:'warn'}:{w:'platt',lang:'platt, spielt schwächer und verletzt sich leichter',kl:'bad'};}
const AKT_TEXT={TW:{'+':['pflückt eine Flanke herunter','beherrscht den Strafraum','leitet mit schnellem Abwurf einen Angriff ein','spielt sicher mit'],'-':['unsicher bei einer Flanke','Abschlag ins Aus','zögert beim Herauslaufen','lässt einen Ball prallen']},
  AB:{'+':['gewinnt einen wichtigen Zweikampf','klärt in höchster Not','starke Grätsche','sauberer Aufbaupass'],'-':['verliert seinen Gegenspieler','Fehlpass im Aufbau','kommt zu spät in den Zweikampf','lässt eine Flanke zu']},
  MF:{'+':['öffnender Pass in die Tiefe','erobert den Ball im Mittelfeld','starker Seitenwechsel','setzt sich im Zweikampf durch'],'-':['Fehlpass','Ballverlust im Mittelfeld','verliert den Zweikampf','verschleppt das Tempo']},
  ST:{'+':['behauptet den Ball stark','gute Ablage','zieht zwei Gegenspieler auf sich','gewinnt ein Kopfballduell'],'-':['verstolpert den Ball','läuft ins Abseits','verliert den Ball im Dribbling','falsche Entscheidung im Konter']}};
const AKT_SZ_TEXT={gross_nein:'vergibt eine Großchance',elfmeter_nein:'verschießt einen Elfmeter',parade_ok:'pariert',parade_nah_ok:'pariert aus kurzer Distanz',flanke_tw_ok:'fängt eine gefährliche Flanke',flanke_tw_nein:'kommt bei einer Flanke nicht heran, Gegentor',
  elfmeter_gehalten_ok:'hält einen Elfmeter',patzer_ok:'patzt',kopfballduell_nein:'verliert das Kopfballduell vor dem Gegentor',dribbling_ok:'dribbelt sich zur Großchance',ecke_tor_ok:'seine Ecke führt zum Tor',gelb_nein:'sieht Gelb'};
function aktText(k,gr){if(k[0]==='+'||k[0]==='-'){const l=(AKT_TEXT[gr]||AKT_TEXT.MF)[k[0]];return l[(+k.slice(1)||0)%l.length];}return AKT_SZ_TEXT[k]||k;}
const liveTrend=(id,n=4)=>LIVE.G.aktionen(id).slice(-n).map(x=>x[1]<0?'<i class="auf">▲</i>':'<i class="ab">▼</i>').join('');
// Einschätzung des Co-Trainers (K47 §5): Er sieht die Tagesform mit einem Fehler, der mit seiner Qualität kleiner wird; fest je Spieler und Spieltag
function coUrteil(id){const G=LIVE.G,p=PIX.get(id),C=RE.leistung.co;if(!p||G.aktionen(id).length<C.abAktionen)return'frueh';
  const q=clamp(stabQ(S.my,'co')/20,0,1),fe=C.fehler[0]+(C.fehler[1]-C.fehler[0])*q,u=k=>mix32(mix32((S.seed^hash32('coBlick|'+S.season+'|'+S.tag))>>>0,id),k)/4294967296,z=G.tagesform(p)+(u(1)+u(2)+u(3)-1.5)*2*fe,lw=G.leistung(id);
  return z<=C.tagSchlecht?'schlecht':z>=C.tagGut?(lw>0.1?'pech':'gut'):lw>0.2?'unklar':lw<-0.2?'ordentlich':'normal';}
const CO_BLICK={frueh:'„Noch zu früh für ein Urteil.“',schlecht:'„Der hat heute nicht seinen Tag.“',pech:'„Bisher Pech, aber er ist gut drin. Ich würde ihm Zeit geben.“',gut:'„Läuft bei ihm.“',
  unklar:'„Ein paar unglückliche Szenen. Ob das Pech ist, kann ich noch nicht sagen.“',ordentlich:'„Ordentlich, er macht seine Sache.“',normal:'„Normales Spiel bisher.“'};
const coBlick=id=>CO_BLICK[coUrteil(id)];
function liveAkte(id){const G=LIVE.G,p=PIX.get(id);if(!p)return'';const f=Math.round(G.fr[id]!=null?G.fr[id]:p.fit),k=kraftStufe(f),n=G.note(id),a=G.aktionen(id);
  const li=a.slice().reverse().slice(0,8).map(([m,w,key])=>`<li class="${w<0?'auf':'ab'}"><span>${m}′</span><b aria-hidden="true">${w<0?'▲':'▼'}</b> ${esc(aktText(key,p.pos))}</li>`).join('');
  return`<div class="lv-akte" role="region" aria-label="Spielakte ${esc(p.n)}"><div class="lv-akte-kopf">${gesicht(p,28)}<b>${esc(p.n)}</b><span class="lv-note ${noteKl(n)}">${noteZahl(n)}</span><span>${n==null?`noch keine Note (erst ab ${RE.note.mindestMinuten} Minuten)`:noteWort(n)}</span><span class="lv-kraft-t ${k.kl}">Kraft ${f} %, ${k.lang}</span></div>
    <p class="lv-co"><b>Co-Trainer:</b> ${esc(coBlick(id))}</p>${a.length?`<ol class="lv-akt-liste" aria-label="Aktionen, neueste zuerst">${li}${a.length>8?`<li class="dim">und ${a.length-8} frühere</li>`:''}</ol>`:'<p class="dim lv-akt-leer">Noch keine auffällige Aktion.</p>'}</div>`;}
// Klick auf einen Spieler auf dem Platz: mit freiem Wechsel wie bisher (auswählen), sonst nur seine Spielakte zeigen
function liveSpielerKlick(id){const L=LIVE;if(!L)return;const G=L.G,kann=G.wechselFrei(L.s).ok&&G.bank[L.s].length&&!L.ende;if(kann&&!G.off.has(id)){L.akte=null;liveRaus(id);return;}liveHalten();L.akte=L.akte===id?null:id;liveRender();}
function liveAkteOeffnen(id){const L=LIVE;if(!L)return;liveHalten();L.akte=id;L.ereignis=null;L.tab='elf';liveRender();}
function liveElf(){const L=LIVE,G=L.G,s=L.s,sd=G.Ss[s],fw=G.wechselFrei(s),max=G.o.test?RTS.wechsel:RL.wechsel.anzahl+(G.m>=90&&G.o.ko?RL.wechsel.verlaengerung:0),kann=fw.ok&&G.bank[s].length&&!L.ende; /* Testspiel: mehr Wechsel (GZ C) */
  const zeile=x=>{const p=x.p,f=Math.round(G.fr[p.id]),rot=G.off.has(p.id),verl=G.inj.some(i=>i.id===p.id),gelb=G.yel[p.id],warn=verl?'✚':f<RL.anhalten.frischeUnter?'🔋':'',n=G.note(p.id),k=kraftStufe(f),gew=L.raus===p.id||(!L.raus&&L.akte===p.id);
    return`<button type="button" class="lv-sp2 lv-sp3${gew?' sel':''}${warn?' blink':''}" aria-pressed="${gew}" onclick="liveSpielerKlick(${p.id})" ${rot?'disabled':kann?'':'data-nur-akte="1"'}>${gesicht(p,24)}<span class="pos ${posGruppe(x.pos)}">${x.pos}</span><span class="lv-n">${warn?`<b class="lv-warn" title="${verl?'verletzt':'platt'}">${warn}</b> `:''}${esc(p.n)}${gelb?' <i class="ic Y" role="img" aria-label="Gelbe Karte" title="Gelbe Karte"></i>':''}${verl?' <i class="ic I" role="img" aria-label="verletzt" title="verletzt"></i>':''}${rot?' <i class="ic R" role="img" aria-label="Rote Karte" title="Rote Karte"></i>':''}</span><span class="lv-note ${noteKl(n)}" aria-hidden="true" title="Note ${noteZahl(n)}: ${noteWort(n)}">${noteZahl(n)}</span><span class="lv-trend" aria-hidden="true" title="letzte Aktionen, neueste rechts">${liveTrend(p.id)}</span><span class="lv-kraft ${k.kl}" aria-hidden="true" title="Kraft ${f} %: ${k.lang}"><span class="meter"><i class="${f<RE.leistung.kraft.platt?'low':f<RE.leistung.kraft.frisch?'mid':''}" style="width:${f}%"></i></span><small>${f} %</small></span><span class="sr">, Note ${n==null?'noch keine':`${noteZahl(n)}, ${noteWort(n)}`}, Kraft ${f} %, ${k.w}</span></button>`;};
  const bank=G.bank[s].map(id=>PIX.get(id)).filter(Boolean),wahl=L.raus&&PIX.get(L.raus),akte=wahl?L.raus:L.akte!=null&&sd.xp.some(x=>x.p.id===L.akte)?L.akte:null;
  const plan=L.wPlan&&wahl&&PIX.get(L.wPlan),frage=plan?`<div class="lv-sicher" role="group" aria-label="Wechsel bestätigen"><span>${gesicht(plan,24)} <b>${esc(plan.n)}</b> kommt für <b>${esc(wahl.n)}</b>. Sicher?</span><button type="button" onclick="liveWechselAbbrechen()">Abbrechen</button><button type="button" class="go" id="lv-ja" onclick="liveRein(${plan.id})">Wechseln</button></div>`:'';
  return`${frage}<div class="lv-wechsel2"><div><h4>Auf dem Platz <span class="dim">${esc(sd.form||myT().form)} · ${G.wz[s]}/${max}</span><span class="lv-spalten dim" aria-hidden="true"><span>Note</span><span>zuletzt</span><span>Kraft</span></span></h4><div class="lv-elf">${sd.xp.filter(x=>!G.raus.has(x.p.id)).map(zeile).join('')}</div></div>
  <div>${akte!=null?liveAkte(akte):''}<h4>${wahl?`Für ${esc(last(wahl.n))}:`:'Bank'}</h4><div class="lv-elf${akte!=null?' lv-bank2':''}">${bank.map(p=>{const fb=Math.round(p.fit);return`<button type="button" class="lv-sp2${L.reinWahl===p.id||L.wPlan===p.id?' sel':''}" aria-pressed="${L.reinWahl===p.id||L.wPlan===p.id}" onclick="liveReinKlick(${p.id})" ${kann?'':'disabled'}>${gesicht(p,24)}<span class="pos ${p.pos}">${p.fp||p.pos}</span><span class="lv-n">${esc(p.n)}${fb<RE.leistung.kraft.frisch?` <small class="lv-bank-kraft ${kraftStufe(fb).kl}">Kraft ${fb} %</small>`:''}</span><span class="lv-str" title="Stärke">${Math.round(p.str)}</span></button>`;}).join('')||'<p class="dim">Niemand mehr auf der Bank.</p>'}</div></div></div>${fw.ok?'':`<p class="dim">${esc(fw.grund)}</p>`}`;}
function liveTaktikAnsicht(){const L=LIVE,G=L.G,s=L.s,sd=G.Ss[s],plan=G.plan[s],aus=L.ende?' disabled':'';
  const seg=(k,liste,akt,lz,sperre)=>`<div class="seg" role="group">${liste.map(([v,l])=>`<button type="button" aria-pressed="${v===akt}" onclick="liveTaktik('${k}','${v}')"${aus||(sperre&&sperre(v)?' disabled':'')||lz}>${esc(l)}</button>`).join('')}</div>`;
  const geplant=plan.length?`<p class="dim">${plan.map(x=>`${{form:'Grundordnung',tac:'Ausrichtung',ein:'Einsatz',stil:'Spielstil'}[x.art]} → ${x.art==='tac'?AUSRICHTUNG[x.wert]:x.art==='ein'?EINSATZ[x.wert]:x.art==='stil'?STIL_NAME[x.wert]:x.wert} ab ${x.ab}′`).join(', ')}</p>`:'';
  const op=G.Ss[1-s],kr=!op.am&&RTA.kreislauf[sd.stil]===op.stil?' · Dein Stil schlägt seinen.':!op.am&&RTA.kreislauf[op.stil]===sd.stil?' · Sein Stil schlägt deinen.':'';
  return`<div class="lv-taktik"><h4>Grundordnung ${lvI(`Grundordnung und Spielstil wirken nach ${RL.umstellung.ordnung} Minuten, Ausrichtung und Einsatz nach ${RL.umstellung.ausrichtung}. In der Halbzeit gelten Ausrichtung und Einsatz sofort.`)}</h4>
    <div class="as-form lv-form">${Object.keys(RE.formationen).map(f=>`<button type="button" aria-pressed="${f===sd.form}" onclick="liveTaktik('form','${f}')" title="${esc(f)}"${aus}>${formationBild(f)}<span>${esc(f)}</span></button>`).join('')}</div>
    <h4>Ausrichtung</h4>${seg('tac',Object.entries(AUSRICHTUNG),sd.tac,'',v=>(v==='SD'||v==='SO')&&!frei('ausrichtung5'))}
    <h4>Einsatz</h4>${seg('ein',Object.entries(EINSATZ),sd.ein,lzAus('einstellung'))}
    <h4>Spielstil</h4>${seg('stil',STILE.map(k=>[k,STIL_NAME[k]]),sd.stil,lzAus('stil'))}
    <p class="lv-gegner">Gegner: ${op.am?(op.aus?'Auslandsverein':'Amateurklub'):`${esc(STIL_NAME[op.stil]||'–')}, ${esc(op.form||'')}`}${kr}</p>${geplant}</div>`;}
function liveZurufeAnsicht(){const L=LIVE,G=L.G,s=L.s,sd=G.Ss[s],trib=liveTribuene(),aus=L.ende||trib?' disabled':'';
  const aktiv=G.rufe[s].filter(r=>G.m>=r.m&&G.m<r.m+RL.zurufe.dauer&&r.w).map(r=>`${ZURUF_TEXT[r.art]} bis ${r.m+RL.zurufe.dauer}′`);
  return`<div class="lv-rufe"><h4>An die Mannschaft ${lvI(`Wirken ${RL.zurufe.dauer} Minuten. Derselbe Zuruf innerhalb von ${RL.zurufe.abnutzungMinuten} Minuten wirkt nur halb, ein drittes Mal gar nicht. „Zeit schinden“ nur bei Führung, kostet Gelbe Karten.`)}</h4>${trib?`<p class="bad">${TRIBUENE_TEXT}</p>`:''}
    <div class="row">${ZURUFE.map(a=>`<button onclick="liveZuruf('${a}')"${aus}${lzAus('zurufe')}>${ZURUF_TEXT[a]}</button>`).join('')}</div>${aktiv.length?`<p class="dim">Aktiv: ${aktiv.map(esc).join(', ')}</p>`:''}
    <h4>An einzelne Spieler</h4><div class="lv-rufe-sp">${sd.xp.filter(x=>!G.raus.has(x.p.id)&&!G.off.has(x.p.id)).map(x=>`<div class="lv-rs">${gesicht(x.p,22)}<span class="lv-n">${esc(last(x.p.n))}</span><button type="button" title="Loben" aria-label="${esc(x.p.n)} loben" onclick="liveSpielerZuruf(${x.p.id},'loben')"${aus}${lzAus('schuetzen')}>👍</button><button type="button" title="Kritisieren" aria-label="${esc(x.p.n)} kritisieren" onclick="liveSpielerZuruf(${x.p.id},'kritik')"${aus}${lzAus('schuetzen')}>👎</button></div>`).join('')}</div></div>`;}
function liveStat(){const G=LIVE.G,st=G.st,b=st.besitz[0]+st.besitz[1],gelb=s=>G.ev.filter(e=>e.t==='Y'&&e.s===s).length;
  const z=(ic,l,a,c,ein='')=>{const s=(+a||0)+(+c||0),p=s?Math.round(100*(+a||0)/s):50;return`<div class="lv-st2"><span class="lv-sv">${a}${ein}</span><span class="lv-sb${LIVE.s===1?' gast':''}" role="img" aria-label="${l}: ${a}${ein} zu ${c}${ein}"><i style="width:${p}%"></i></span><span class="lv-sv">${c}${ein}</span><span class="lv-si"><b aria-hidden="true">${ic}</b>${l}</span></div>`;};
  return`<div class="card lv-stat">${z('🔵','Ballbesitz',b?Math.round(100*st.besitz[0]/b):50,b?Math.round(100*st.besitz[1]/b):50,' %')}${z('🎯','Schüsse',st.schuesse[0],st.schuesse[1])}${z('🥅','aufs Tor',st.aufsTor[0],st.aufsTor[1])}${z('💥','Großchancen',st.gross[0],st.gross[1])}
    ${z('⛳','Ecken',st.ecken[0],st.ecken[1])}${z('🦶','Fouls',st.fouls[0],st.fouls[1])}${z('🟨','Gelb',gelb(0),gelb(1))}${z('🔁','Wechsel',G.wz[0],G.wz[1])}</div>`;}
function liveKonf(){const L=LIVE,G=L.G,mn=G.m,done=L.ende;
  const grp=L.v.out.gruppen.map(g=>{const oth=g.list.filter(r=>r);return oth.length?`<h4>${esc(g.titel)}</h4><div class="others lv-konf">${oth.map(r=>om(r,mn,done&&mn>=90,false)).join('')}</div>`:'';}).join('');
  return`<div class="card">${grp||'<p class="dim">Heute keine weiteren Spiele.</p>'}</div>`;}
// Elfmeterschießen (K05 §4.6): Reihenfolge der Schützen vor dem ersten Schuss
function liveElfmeter(){const L=LIVE,G=L.G,s=L.s,reihe=G.elfmeterReihe[s].filter(id=>G.Ss[s].xp.some(x=>x.p.id===id&&!G.off.has(id)));
  return`<div class="card lv-hz"><h3>Elfmeterschießen</h3><p class="dim">Die ersten fünf schießen zuerst, danach geht es der Reihe nach weiter. ▲ schiebt einen Schützen nach vorn.</p>
  <ol class="lv-reihe">${reihe.map((id,i)=>{const p=PIX.get(id);return`<li><span>${esc(p.n)}${hatMk(p,'elfmeter')?' <span class="dim">(Elfmeterschütze)</span>':''}${hatEig(p,'nervenschwach')&&bekannteEigenschaften(p).includes('nervenschwach')?' <span class="dim">(nervenschwach)</span>':''}</span>${i?`<button onclick="liveReihe(${id})"${lzAus('schuetzen')} aria-label="${esc(p.n)} nach vorn">▲</button>`:''}</li>`;}).join('')}</ol></div>`;}
function liveReihe(id){if(!darf('schuetzen'))return;const L=LIVE;if(!L||!L.G.elf||L.G.elf.k)return;const r=L.G.elfmeterReihe[L.s],i=r.indexOf(id);if(i>0){[r[i-1],r[i]]=[r[i],r[i-1]];liveMerken('reihe',[r.slice()]);}liveRender();}
// Halbzeit (K05 §4.4): Statistik, Einschätzung des Co-Trainers, Ansprache
const ANSP_BILD={loben:'👏',motivieren:'🔥',fordern:'📣',beruhigen:'🧘',taktik:'📋',schweigen:'🤐',augenzwinkernd:'😉'};
// Kabine als Szene (K35d N78, Lauf 37): Spinde mit Trikots in der Vereinsfarbe, Taktiktafel, Bank; darüber stehen der Co-Trainer mit Sprechblase und die Spieler auf der Bank (HTML)
function kabineSzene(farbe){const trikot=(x,n)=>`<g transform="translate(${x} 58)"><rect x="-26" y="-34" width="52" height="118" rx="3" fill="#c9d3de" stroke="#23314a" stroke-width="2.5"/><path d="M-14 -16l8-7h4q2 4 4 0h4l8 7-4 7-4-3v24h-16v-24l-4 3z" fill="${farbe}" stroke="#23314a" stroke-width="2"/><text y="8" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">${n}</text><rect x="-22" y="40" width="44" height="6" rx="2" fill="#9fb0c4"/></g>`;
  return`<svg class="lv-kab-svg" viewBox="0 0 600 230" aria-hidden="true" focusable="false"><rect width="600" height="230" fill="#e9eef3"/><rect y="150" width="600" height="80" fill="#b9a487"/><path d="M0 150h600" stroke="#23314a" stroke-width="3"/>
    ${[1,4,6,7,8,10,11].map((n,i)=>trikot(40+i*56,n)).join('')}
    <g transform="translate(430 22)"><rect width="150" height="104" rx="6" fill="#2f7d3d" stroke="#8e5a2e" stroke-width="5"/><path d="M75 6v92" stroke="#fff" stroke-width="1.5" opacity=".6"/><ellipse cx="75" cy="52" rx="16" ry="12" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>
      ${[[22,30],[22,74],[50,20],[50,52],[50,84],[95,36],[95,68],[122,52]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="5" fill="${i<5?'#ffc531':'#e2483d'}" stroke="#23314a" stroke-width="1.5"/>`).join('')}<path d="M58 52q18-22 34-14" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M88 34l6 4-7 3" fill="none" stroke="#fff" stroke-width="2.5"/></g>
    <rect x="20" y="186" width="560" height="16" rx="5" fill="#8a5a2b" stroke="#23314a" stroke-width="2.5"/><path d="M50 202v22M550 202v22M300 202v22" stroke="#23314a" stroke-width="5"/></svg>`;}
function liveHalbzeit(){const L=LIVE,G=L.G,s=L.s,co=stabVon(S.my,'co')[0],xi=G.Ss[s].xp.filter(x=>!G.off.has(x.p.id)&&!G.raus.has(x.p.id)).slice(0,7),laune=L.ansprache?(G.passt(s,L.ansprache)?0.7:-0.6):0.1;
  return`<div class="card lv-hz lv-kabine"><h3 class="lv-hz-titel">Halbzeit <span class="lv-hz-stand">${G.sc[0]}:${G.sc[1]}</span> <small>in der Kabine</small></h3><div class="lv-kab-raum">${(typeof szeneKopf==='function'&&szeneKopf('szene_kabine_panorama','lv-kab-svg lv-kab-pan'))||kabineSzene(myT().col||'#2e9e57')}<div class="lv-kab-co">${co?gesicht({n:co.n,nat:'GER',age:co.age||45,team:S.my,w:co.w,laune:0.3},52):''}<p class="ag-sagt">${esc(coEinschaetzung(G,s).replace(/^Co-Trainer:\s*/,''))}</p></div>
    <div class="lv-kab-spieler" role="img" aria-label="Deine Spieler ${laune>0.3?'nicken zufrieden':laune<0?'schauen unzufrieden':'hören zu'}">${xi.map(x=>gesicht(Object.assign({},x.p,{laune}),46)).join('')}</div></div>
    ${L.ansprache?`<p class="lv-kab-ok"><b aria-hidden="true">${ANSP_BILD[L.ansprache]||'🗣'}</b> ${esc(ANSPRACHE_TEXT[L.ansprache])}${S.live&&S.live.anspCo?' (Co-Trainer, du sitzt auf der Tribüne)':''}</p>`:liveTribuene()?`<p class="dim">${TRIBUENE_TEXT}</p>`:`${lzHinweis('zurufe')}<div class="row lv-ansp">${ANSPRACHEN.map(a=>`<button class="lv-ansp-k" onclick="liveAnsprache('${a}')"${lzAus('zurufe')} title="${esc(ANSPRACHE_HILFE[a])}"><b aria-hidden="true">${ANSP_BILD[a]||'🗣'}</b>${ANSPRACHE_TEXT[a]}${G.passt(s,a)&&a!=='schweigen'&&a!=='taktik'&&a!=='augenzwinkernd'?' ✓':''}</button>`).join('')}</div>`}${liveHzWechsel()}</div>`;}
// Wechsel in der Kabine (K35l W5l2, N200): Vorschlag des Co-Trainers (verletzt, dann platt) mit Rückfrage, alle Wechsel und die Taktik einen Klick weiter
function liveHzVorschlag(){const L=LIVE,G=L.G,s=L.s;if(!liveKannWechseln())return null;
  const xp=G.Ss[s].xp.filter(x=>!G.off.has(x.p.id)&&!G.raus.has(x.p.id)),verl=new Set(G.inj.map(i=>i.id));
  const k=xp.filter(x=>verl.has(x.p.id)||G.fr[x.p.id]<70).sort((a,b)=>(verl.has(b.p.id)-verl.has(a.p.id))||G.fr[a.p.id]-G.fr[b.p.id]);
  for(const x of k){const b=liveBesterFuer(x.pos);if(b)return{raus:x.p,rein:b,grund:verl.has(x.p.id)?'ist angeschlagen':`ist platt (Kraft ${Math.round(G.fr[x.p.id])} %)`};}
  /* gebrauchter Tag (K47 §4.4): Note ab 4,5 und der Co-Trainer hält es nicht für Pech */
  const schwach=xp.filter(x=>x.pos!=='TW'&&(G.note(x.p.id)||0)>=4.5&&coUrteil(x.p.id)==='schlecht').sort((a,b)=>G.note(b.p.id)-G.note(a.p.id));
  for(const x of schwach){const b=liveBesterFuer(x.pos);if(b)return{raus:x.p,rein:b,grund:`hat nicht seinen Tag (Note ${noteZahl(G.note(x.p.id))})`};}return null;}
function liveHzWechseln(raus,rein){const L=LIVE;if(!L)return;L.raus=raus;liveWechselFragen(rein);}
function liveHzWechsel(){const L=LIVE;if(L.ende)return'';const wahl=L.raus&&PIX.get(L.raus),plan=L.wPlan&&wahl&&PIX.get(L.wPlan),v=plan?null:liveHzVorschlag();
  const was=plan?`<div class="lv-sicher" role="group" aria-label="Wechsel bestätigen"><span>${gesicht(plan,24)} <b>${esc(plan.n)}</b> kommt für <b>${esc(wahl.n)}</b>. Sicher?</span><button type="button" class="go" id="lv-ja" onclick="liveRein(${plan.id})">Wechseln</button><button type="button" onclick="liveWechselAbbrechen()">Abbrechen</button></div>`
    :v?`<span>Co-Trainer: „${esc(last(v.raus.n))} ${v.grund}. ${esc(last(v.rein.n))} für ihn?“</span><button type="button" onclick="liveHzWechseln(${v.raus.id},${v.rein.id})">🔁 ${esc(last(v.rein.n))} bringen</button>`
    :`<span class="dim">${liveKannWechseln()?'Co-Trainer: „Ich würde so weitermachen.“':'Kein Wechsel mehr möglich.'}</span>`;
  return`<div class="lv-hz-wechsel">${was}<span class="lv-hz-mehr"><button type="button" onclick="liveTab('elf')">Alle Wechsel ›</button><button type="button" onclick="liveTab('taktik')">Taktik ›</button></span></div>`;}
// Einschätzung des Co-Trainers: schwächster und stärkster Bereich im Vergleich zum Gegner (Genauigkeit ab K16)
function coEinschaetzung(G,s){const W=G.werte(),me=W[s],op=W[1-s];if(!me||!op)return'';
  // [Bereich mit „unser“, Verhältnis, wo]: „hält“ passte nur zur Abwehr, „läuft es über“ nur zum Angriff (Usability 10.12.2026, vorher „Am besten läuft es über die Innenverteidigung“)
  const v=[['Unsere linke Abwehrseite',me.DL/op.AR,'auf der linken Abwehrseite'],['Unsere rechte Abwehrseite',me.DR/op.AL,'auf der rechten Abwehrseite'],['Unsere Innenverteidigung',me.DM/op.AM,'in der Innenverteidigung'],['Unser Mittelfeld',me.K/op.K,'im Mittelfeld'],['Unsere linke Angriffsseite',me.AL/op.DR,'auf der linken Angriffsseite'],['Unsere rechte Angriffsseite',me.AR/op.DL,'auf der rechten Angriffsseite'],['Unser Sturmzentrum',me.AM/op.DM,'im Sturmzentrum']].sort((a,b)=>a[1]-b[1]);
  const sch=v[0],st=v[v.length-1],muede=G.Ss[s].xp.filter(x=>!G.off.has(x.p.id)&&!G.raus.has(x.p.id)&&G.fr[x.p.id]<70).map(x=>x.p.n);
  return`Co-Trainer: „${sch[1]<0.93?`${sch[0]} ist klar unterlegen.`:sch[1]<1?`${sch[0]} hat Probleme.`:`Wir sind nirgends unterlegen, am knappsten ist es ${sch[2]}.`} Am stärksten sind wir ${st[2]}.${muede.length?` ${muede.slice(0,3).join(', ')} ${muede.length>1?'sind':'ist'} schon ziemlich platt.`:''}“`;}
