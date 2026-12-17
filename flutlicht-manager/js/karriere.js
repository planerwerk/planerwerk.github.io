// Karriere: Nebenquests und Privatkonto (konzepte/K35d-karriere.md, W5d5 Teil 2, N60, N62, 3.12.2026, popolupo, vorläufig).
// Nebenquests (§3.2): Menschen aus dem Verein stellen kleine Aufgaben (Pool NQ). Höchstens RKR.quests.max aktiv, ein neues Angebot frühestens RKR.quests.abstand Tage
// nach dem letzten und nur aus Bereichen, die frei sind. Das Angebot kommt als Ereignisfenster mit „Machen wir“ und „Lieber nicht“ (Ablehnen kostet nichts).
// Geschafft: Feier und Belohnung (RKR.quests.lohn), verpasst: ein Satz der Person und manchmal leise etwas Vertrauen oder Zusammenhalt (RKR.quests.aus, steht vorher nicht da).
// Zufall nur im eigenen Strom 'nebenquest', der Grundstrom bleibt gleich (seed).
// Im Spielstand: S.nq={aktiv:[{k,start,bis,n,st}], angebot:{k,tag}|null, zuletzt (absoluter Tag), erledigt:{k:Saison}, sieg (absoluter Tag des letzten Sieges)}.
// Privatkonto (§4): S.privat={konto, buch:[[Tag der Saison, Saison, Betrag, Text]]}. Am Monatsersten das Nettogehalt (S.tvt.geh/12 × RKR.privat.netto), dazu Prämien.
// Kein Einfluss auf das Vereinsgeld (außer der Sponsor-Quest, die dem Verein Geld bringt).
const nqS=()=>S.nq||(S.nq={aktiv:[],angebot:null,zuletzt:absTag(S.tag)-RKR.quests.abstand+RKR.quests.erstAb,erledigt:{},sieg:null});
const nqGewonnen=m=>m.pen?winner(m)===S.my:(m.h===S.my?m.hg>m.ag:m.ag>m.hg);
const nqSaisonEnde=()=>absTag(typeof tageDerSaison==='function'?tageDerSaison():RV.vertrag.saisonTage||330);
// Restliche Ligaspiele [{h,a,tag}], damit nur Quests kommen, die noch zu schaffen sind (Prüfung IB3)
const nqRest=()=>typeof meineLigaspiele==='function'?meineLigaspiele().filter(e=>e.tag>S.tag).map(e=>{const f=S.fx[e.lg][e.md][e.i];return{h:f[0],a:f[1],tag:e.tag};}):[];
const nqHeimBis=tage=>nqRest().filter(f=>f.h===S.my&&f.tag<=S.tag+tage).length;
// Wer eine Quest stellt: Name und Bild (Gesicht, wo es eins gibt)
const NQ_SYM={praesident:'🎩',co:'🧢',kapitaen:'©️',fans:'📣',sponsor:'🤝',jugend:'🌱',presse:'📰'};
function nqPerson(von){const t=myT();
  if(von==='praesident')return{name:`Präsident ${praesidentName(t)}`,bild:px=>gesicht({n:praesidentName(t),nat:'GER',age:58,team:S.my,anzug:1,laune:0.4},px)};
  if(von==='co'||von==='jugend'){const x=stabVon(S.my,von==='co'?'co':'jugend')[0];return{name:x?`${stabRolle(x)} ${x.n}`:(von==='co'?'Dein Co-Trainer':'Dein Jugendtrainer'),bild:px=>x?gesicht({n:x.n,nat:'GER',age:x.age||45,team:S.my,w:x.w,laune:0.5},px):`<span class="nq-sym" style="font-size:${Math.round(px*0.6)}px">${NQ_SYM[von]}</span>`};}
  if(von==='kapitaen'){const k=PIX.get(t.kap);return{name:k&&k.team===S.my?`Kapitän ${k.n}`:'Dein Kapitän',bild:px=>k&&k.team===S.my?gesicht(Object.assign({},k,{laune:0.5}),px):`<span class="nq-sym" style="font-size:${Math.round(px*0.6)}px">©️</span>`};}
  const n={fans:'Der Fanvertreter',presse:'Die Lokalzeitung',sponsor:S.spons?`Sponsor ${S.spons.name}`:'Der Sponsor'}[von]||'Jemand aus dem Verein';
  return{name:n,bild:px=>`<span class="nq-sym" style="font-size:${Math.round(px*0.6)}px">${NQ_SYM[von]||'⭐'}</span>`};}
// Der Pool (§3.2). geht: kann jetzt kommen; start: Stand merken; spiel/woche/ereignis: 1 geschafft, −1 verpasst, 0 weiter (q.n ist der Fortschritt bis ziel).
// tage: Frist in Tagen ab Annahme, 0 bis zum Saisonende; bis: eigene Frist (Tag der Saison). ber: nur, wenn der Bereich frei ist.
const NQ={
  derby:{von:'praesident',titel:'Gewinn das Derby',satz:'Das nächste Derby gewinnen wir. Das sind wir den Leuten schuldig.',ziel:1,tage:0,nein:'Das Derby tut weh.',
    geht:()=>nqRest().some(f=>istDerby(f.h,f.a)),spiel:(q,m,art)=>art==='liga'&&istDerby(m.h,m.a)?(nqGewonnen(m)?1:-1):0},
  plus:{von:'praesident',titel:'Bleib im Plus',satz:'Bis zur Winterpause bleibt das Konto im Plus. Versprochen?',ziel:1,bis:()=>RV.vertrag.winterAb,nein:'Das Konto ist ins Minus gerutscht. Das gefällt mir nicht.',
    geht:()=>myT().cash>0&&S.tag<RV.vertrag.winterAb-28,woche:q=>myT().cash<0?-1:(absTag(S.tag)>=q.bis?1:0)},
  jung:{von:'co',titel:'Gib dem Jungen eine Chance',satz:'Lass einen von den Jungen dreimal in Pflichtspielen ran. Der hilft uns noch.',ziel:3,tage:42,ber:'aufstellung',nein:'Schade, der Junge hätte es verdient.',
    geht:()=>squad(S.my).some(p=>p.age<=21),start:q=>{q.st={};squad(S.my).forEach(p=>{if(p.age<=21)q.st[p.id]=p.ppk||0;});},
    spiel:q=>{let n=0;Object.entries(q.st||{}).forEach(([id,a])=>{const p=PIX.get(+id);if(p&&p.team===S.my)n=Math.max(n,(p.ppk||0)-a);});q.n=Math.min(3,n);return n>=3?1:0;}},
  null:{von:'co',titel:'Die Null muss stehen',satz:'Zwei Spiele hintereinander ohne Gegentor. Das will ich sehen.',ziel:2,tage:42,nein:'Hinten ist noch zu viel los.',
    spiel:(q,m)=>{q.n=(m.h===S.my?m.ag:m.hg)===0?q.n+1:0;return q.n>=2?1:0;}},
  neu:{von:'co',titel:'Probier was Neues',satz:'Gewinn mal mit einer anderen Grundordnung. Die Gegner kennen uns zu gut.',ziel:1,tage:28,ber:'formation',nein:'Wir bleiben wohl beim Alten.',
    start:q=>{q.st={f:myT().form};},spiel:(q,m)=>nqGewonnen(m)&&myT().form!==(q.st&&q.st.f)?1:0},
  ruhe:{von:'kapitaen',titel:'Ruhe in der Kabine',satz:'Vier Wochen ohne Theater in der Kabine. Dafür sorgen wir zusammen.',ziel:4,tage:28,nein:'In der Kabine ist wieder Unruhe.',
    geht:()=>!squad(S.my).some(p=>stimmungArt(p)==='bad'),woche:q=>{if(squad(S.my).some(p=>stimmungArt(p)==='bad'))return -1;q.n=Math.min(4,q.n+1);return q.n>=4?1:0;}},
  feiern:{von:'kapitaen',titel:'Wir wollen feiern',satz:'Nach dem nächsten Sieg ein Mannschaftsausflug. Das schweißt zusammen.',ziel:1,tage:21,ber:'versprechen',nein:'Gefeiert haben wir nicht.',
    ereignis:(q,was)=>was==='teamevent'&&S.nq.sieg!=null&&S.nq.sieg>=q.start&&absTag(S.tag)-S.nq.sieg<=7?1:0}, /* nur Siege nach der Annahme (Prüfung IB7) */
  heim:{von:'fans',titel:'Zeig’s denen zu Hause',satz:'Drei Heimspiele ohne Niederlage. Wir stehen hinter euch!',ziel:3,tage:42,nein:'Zu Hause habt ihr uns enttäuscht.',
    geht:()=>nqHeimBis(42)>=3,spiel:(q,m,art)=>{if(art!=='liga'||m.h!==S.my)return 0;if(m.hg<m.ag)return -1;q.n++;return q.n>=3?1:0;}},
  pokal:{von:'fans',titel:'Pokalnacht',satz:'Kommt im Pokal eine Runde weiter. Wir fahren überall mit!',ziel:1,tage:0,nein:'Raus aus dem Pokal. Schade.',
    geht:()=>!!S.cup&&(S.cup.alive||[]).includes(S.my)&&S.cup.alive.length>1,spiel:(q,m,art)=>art==='pokal'?(winner(m)===S.my?1:-1):0},
  huette:{von:'praesident',titel:'Volle Hütte',satz:'Ich will drei Heimspiele, in denen das Stadion fast voll ist.',ziel:3,tage:56,nein:'Die Ränge waren mir zu leer.',
    geht:()=>nqHeimBis(56)>=3,spiel:(q,m,art)=>{if(art!=='liga'||m.h!==S.my||!m.att)return 0;if(m.att>=myT().cap*RKR.quests.voll)q.n++;return q.n>=3?1:0;}},
  hoch:{von:'jugend',titel:'Hol einen hoch',satz:'Einer aus der Jugend ist so weit. Hol ihn zu den Profis!',ziel:1,tage:0,ber:'jugendkader',nein:'Der Junge wartet weiter.',
    geht:()=>typeof jugendKader==='function'&&jugendKader().some(p=>p.age>=RJ.aufruecken.ab),ereignis:(q,was)=>was==='jugendHoch'?1:0},
  sponsortag:{von:'sponsor',titel:'Komm zum Sponsorentag',satz:'Richte einen Sponsorentag aus. Wir sind dabei!',ziel:1,tage:28,ber:'sponsor',nein:'Ohne Sponsorentag sind wir enttäuscht.',
    geht:()=>S.sponsorTag!==S.season&&(!!S.sponsOffers||(typeof werbungAusstehend==='function'&&werbungAusstehend())),ereignis:(q,was)=>was==='sponsortag'?1:0},
  // Nachtrag 3.12. (§3.2): Einer von uns, Bleib cool, Verkauf mit Gewinn
  einer:{von:'fans',titel:'Einer von uns',satz:'Stell einen aus der eigenen Jugend auf. Das wollen wir sehen!',ziel:1,tage:42,ber:'aufstellung',nein:'Keiner von uns auf dem Platz. Schade.',
    geht:()=>squad(S.my).some(p=>p.ej===S.my&&p.pos&&!(typeof istJugend==='function'&&istJugend(p))),start:q=>{q.st={};squad(S.my).forEach(p=>{if(p.ej===S.my)q.st[p.id]=p.ppk||0;});},
    spiel:q=>squad(S.my).some(p=>p.ej===S.my&&(p.ppk||0)>((q.st||{})[p.id]!=null?q.st[p.id]:0))?1:0}, /* auch später Hochgeholte (Prüfung IC5) */
  cool:{von:'presse',titel:'Bleib cool',satz:'Drei Pressekonferenzen ohne Ausraster und ohne Angriff auf uns. Schaffen Sie das?',ziel:3,tage:56,ber:'presse',nein:'Das war nicht cool, Coach.',
    geht:()=>typeof presseS==='function'&&RPK.budget-((presseS().n||{})[S.season]||0)>=3, /* genug Pressekonferenzen übrig (Prüfung IC6) */ereignis:(q,was,x)=>{if(was!=='pk')return 0;if(!x||!x.cool)return -1;q.n++;return q.n>=3?1:0;}},
  verkauf:{von:'praesident',titel:'Verkauf mit Gewinn',satz:'Verkauf einen Spieler über seinem Marktwert. Wir können das Geld brauchen.',ziel:1,tage:42,ber:'transfers',nein:'Kein guter Verkauf dabei.',
    geht:()=>typeof fensterOffen==='function'&&fensterOffen()&&squad(S.my).length>RKR.quests.verkaufMinKader,ereignis:(q,was,x)=>was==='verkauf'&&x&&x.amt>x.wert?1:0}};
// Belohnung als Symbole (Leitlinie 12): 💰 Prämie aufs Privatkonto (in Monatsgehältern netto), 🤝 Vertrauen, ⭐ Ruf, 📣 Fans, 💪 Zusammenhalt, 🏦 Geld für den Verein
const NQ_LOHN_SYM={geld:'💰',vertrauen:'🤝',ruf:'⭐',fans:'📣',zh:'💪',verein:'🏦',medien:'📰'};
const nqLohn=k=>RKR.quests.lohn[k]||{};
const nqLohnSym=k=>Object.keys(nqLohn(k)).map(x=>`<span title="${esc({geld:'Prämie für dich',vertrauen:'Vertrauen des Vorstands',ruf:'Ruf',fans:'Fans',zh:'Zusammenhalt',verein:'Geld für den Verein',medien:'Medienklima'}[x]||x)}">${NQ_LOHN_SYM[x]||'⭐'}</span>`).join(' ');
function nqWirkung(w,titel){const t=myT();if(!w)return'';const teile=[];
  if(w.geld){const b=Math.round(monatNetto()*w.geld/100)*100;if(b>0){privatBuchen(b,`Prämie: ${titel}`);teile.push(`💰 ${fmt(b)}`);}}
  if(w.vertrauen){S.trust=clamp(S.trust+w.vertrauen,0,100);if(w.vertrauen>0)teile.push('🤝 Vertrauen');}
  if(w.ruf){rufAendern(w.ruf);if(w.ruf>0)teile.push('⭐ Ruf');}
  if(w.fans){fanAnlass(t,'fanU',w.fans);if(w.fans>0)teile.push('📣 Fans');}
  if(w.zh){zusammenhaltAendern(t,w.zh);if(w.zh>0)teile.push('💪 Zusammenhalt');}
  if(w.verein){money('Ereignisse',w.verein); /* einmalig, eigene Kategorie „Sponsoren“ neben „Sponsor“ verwirrte (Prüfung KO5) */teile.push(`🏦 ${fmt(w.verein)} für den Verein`);}
  if(w.medien&&typeof presseS==='function'){const P=presseS();P.klima=clamp((P.klima!=null?P.klima:50)+w.medien,0,100);if(w.medien>0)teile.push('📰 Medienklima');}
  return teile.join(' · ');}
// Ende einer Quest
function nqEnde(q,ok){const N=nqS(),d=NQ[q.k];N.aktiv=N.aktiv.filter(x=>x!==q);if(!d)return;const P=nqPerson(d.von);
  if(ok){N.erledigt[q.k]=S.season;const txt=nqWirkung(nqLohn(q.k),d.titel);news(`✓ Nebenquest geschafft: ${d.titel}.${txt?' '+txt:''}`,'good');if(typeof toast==='function')toast(`✓ Nebenquest geschafft: ${d.titel}`);}
  else{nqWirkung(RKR.quests.aus[q.k],d.titel);news(`${P.name}: „${d.nein}“`,'bad');}}
function nqPruefen(q,r){if(r===1)nqEnde(q,true);else if(r===-1)nqEnde(q,false);}
// Nach jedem eigenen Pflichtspiel (ablauf.js): Liga und Pokal
function questSpiel(m,art){if(!S||!m)return;const N=nqS();if(nqGewonnen(m))N.sieg=absTag(S.tag);if(art==='liga')privatGeschichten();
  N.aktiv.slice().forEach(q=>{const d=NQ[q.k];if(d&&d.spiel)nqPruefen(q,d.spiel(q,m,art));});}
// Nach einer Handlung (Mannschaftsausflug, Aufrücken, Sponsorentag)
function questEreignis(was,x){if(!S||!S.nq)return;S.nq.aktiv.slice().forEach(q=>{const d=NQ[q.k];if(d&&d.ereignis)nqPruefen(q,d.ereignis(q,was,x));});}
// Wöchentlich (ablauf.js woechentlichLauf): Fristen, Wochenquests, Angebot verfallen lassen, neues Angebot im eigenen Strom
function questWoche(d){if(!S||S.fired||S.phase!=='play')return;const N=nqS(),heute=absTag(S.tag),Q=RKR.quests;
  N.aktiv.slice().forEach(q=>{const def=NQ[q.k];let r=def&&def.woche?def.woche(q):0;if(!r&&heute>q.bis)r=-1;nqPruefen(q,r);});
  if(N.angebot&&heute-N.angebot.tag>=Q.angebotTage){N.angebot=null;N.zuletzt=heute;}
  if(N.angebot||N.aktiv.length>=Q.max||heute-N.zuletzt<Q.abstand)return;
  {const d1=ersterPflichttag(S.my);if(d1!=null&&S.tag<d1+(Q.nachStart||0))return;} /* nicht in der Vorbereitung, erst nach den ersten Pflichtspielen (Test 5 N158) */
  const kand=Object.keys(NQ).filter(k=>{const x=NQ[k];return N.erledigt[k]!==S.season&&!N.aktiv.some(q=>q.k===k)&&(!x.ber||frei(x.ber))&&(x.tage?heute+x.tage<=nqSaisonEnde():nqSaisonEnde()-heute>=28)&&(!x.geht||x.geht());}); /* Frist muss in die Saison passen (Prüfung IB3) */
  if(!kand.length)return;N.angebot={k:mitStrom(strom('nebenquest',S.season,d),()=>pick(kand)),tag:heute};}
// Saisonende (saison.js nach privatSaison): Angebot verfällt, offene Quests sind verpasst (Prüfung IB3, sonst schlugen sie erst im Juli fehl)
function questSaisonEnde(){if(!S||!S.nq)return;S.nq.angebot=null;if(S.fired){S.nq.aktiv=[];return;}S.nq.aktiv.slice().forEach(q=>nqEnde(q,false));}
// Angebot annehmen oder ablehnen (Ereignisfenster „Nebenquest“)
function nqAnnehmen(){const N=nqS(),a=N.angebot;if(!a||!NQ[a.k])return;const d=NQ[a.k],heute=absTag(S.tag);
  const q={k:a.k,start:heute,bis:d.bis?absTag(d.bis()):d.tage?heute+d.tage:nqSaisonEnde(),n:0};if(d.start)d.start(q);N.aktiv.push(q);N.angebot=null;N.zuletzt=heute;
  news(`Nebenquest angenommen: ${d.titel} (${nqPerson(d.von).name}). ${q.bis>=nqSaisonEnde()?'Frist bis Saisonende.':'Frist bis '+datumKurz(q.bis-absTag(0))}`,'');save();render();}
function nqAblehnen(){const N=nqS(),a=N.angebot;if(!a||!NQ[a.k])return;const d=NQ[a.k];N.angebot=null;N.zuletzt=absTag(S.tag);news(`${nqPerson(d.von).name}: „Kein Problem, dann ein andermal.“`,'');save();render();}
function nqAngebotKarte(){const a=S&&S.nq&&S.nq.angebot,d=a&&NQ[a.k];if(!d)return'';const P=nqPerson(d.von),bis=d.bis?d.bis():d.tage?S.tag+d.tage:null;
  return`<div class="card zg nq-angebot"><h3 class="zg-titel">Eine Bitte</h3><div class="zg-tisch">${P.bild(84)}<div><small>${esc(P.name)}</small><p class="zg-sagt">„${esc(d.satz)}“</p>
    <p class="nq-zeile"><b>${esc(d.titel)}</b> · <span aria-label="Belohnung">${nqLohnSym(a.k)}</span> · ${bis!=null?`bis ${esc(datumKurz(bis))}`:'bis Saisonende'}</p></div></div>
    <div class="zg-knoepfe"><button type="button" onclick="nqAblehnen()">Lieber nicht</button><button type="button" class="go" onclick="nqAnnehmen()">👍 Machen wir</button></div></div>`;}
// Trainerkarte: kleine Symbole mit Fortschritt; Questfenster: Bildkarten
function nqMini(){const N=S&&S.nq;if(!N||!N.aktiv.length)return'';return`<span class="nq-minis">${N.aktiv.map(q=>{const d=NQ[q.k];return d?`<span class="nq-mini" title="${esc(`${d.titel}: ${q.n} von ${d.ziel}`)}">${NQ_SYM[d.von]||'⭐'} ${q.n}/${d.ziel}</span>`:'';}).join('')}</span>`;}
function nqListe(){const N=S&&S.nq;const l=N?N.aktiv.filter(q=>NQ[q.k]):[];
  return`<div class="card nq-liste"><h3>Nebenquests</h3>${l.length?`<div class="qs-schritte">${l.map(q=>{const d=NQ[q.k],P=nqPerson(d.von);return`<div class="qs-k"><span class="qs-sym">${P.bild(56)}</span><b>${esc(d.titel)}</b><small>${esc(P.name)}</small>
    <i class="ba-balken" role="img" aria-label="${q.n} von ${d.ziel}"><i style="width:${Math.round(100*q.n/d.ziel)}%"></i></i><small>${q.n} / ${d.ziel} · ${q.bis>=nqSaisonEnde()?'bis Saisonende':'bis '+esc(datumKurz(q.bis-absTag(0)))} · ${nqLohnSym(q.k)}</small></div>`;}).join('')}</div>`:`<p class="dim" data-bleibt>Gerade keine${N&&N.angebot?', ein Angebot wartet in der Post':''}</p>`}</div>`;}
// ---------- Privatkonto (§4) ----------
const privatS=()=>S.privat||(S.privat={konto:RKR.privat.start,buch:[]});
const monatNetto=()=>S.tvt&&!S.fired?Math.round(S.tvt.geh/12*RKR.privat.netto/100)*100:0;
function privatBuchen(b,text){if(!b)return;const P=privatS();P.konto+=b;P.buch.unshift([S.tag,S.season,b,text]);if(P.buch.length>RKR.privat.buchMax)P.buch.length=RKR.privat.buchMax;}
// Am Monatsersten (finanzen.js finanzenTag): Nettogehalt aufs Privatkonto
function privatMonat(){if(!S||S.fired)return;const b=monatNetto();if(b>0)privatBuchen(b,'Gehalt');const l=typeof zhLaufend==='function'?zhLaufend():0;if(l>0)privatBuchen(-l,'Wohnen und Auto');if(privatS().konto<0)news('Dein Privatkonto ist im Minus. Wohnen und Auto kosten jeden Monat, ein kleineres Zuhause hilft.','bad');} /* laufende Kosten von Zuhause (§5) */
const privatMini=()=>S&&S.privat?`<small class="tk-privat" title="Dein Privatkonto (getrennt vom Vereinskonto)">👛 Privat ${fmt(S.privat.konto)}</small>`:'';
// Prämien zum Saisonende (§4, saison.js nach rufSaison): Saisonziel erreicht, Aufstieg, Meister, Pokal in Monatsgehältern netto (RKR.privat.praemien)
function privatSaison(sm){if(!S||S.fired||!sm)return;const me=S.my,Pm=RKR.privat.praemien,teile=[];
  if(sm.ok)teile.push(['Saisonziel',Pm.ziel]);
  if((sm.up||[]).includes(me)||(sm.up3||[]).includes(me)||(sm.lg===2&&sm.rw===me)||(sm.lg===3&&sm.rw2===me))teile.push(['Aufstieg',Pm.aufstieg]);
  if(sm.champ===me)teile.push(['Meisterschaft',Pm.titel]);if(sm.cup===me)teile.push(['Pokalsieg',Pm.titel]);
  const m=teile.reduce((a,[,x])=>a+x,0),b=Math.round(monatNetto()*m/100)*100;if(!b)return;
  privatBuchen(b,`Prämie: ${teile.map(([n])=>n).join(', ')}`);news(`Prämie für dich: ${fmt(b)} (${teile.map(([n])=>n).join(', ')}). Sie liegt auf deinem Privatkonto.`,'good');}
// ---------- Abschlussseite der Karriere (K35d-karriere §5 und §6 Nr. 4, Priorität 2; 3.12.2026, popolupo, vorläufig) ----------
// „Karriere beenden …“ in den Einstellungen und nach einer Entlassung. Die Seite zeigt Saisons, Stationen mit Wappen, Titel, Vermögen und dein Zuhause.
// S.karriereEnde ist nur ein Merker: Beim Laden kommt die Seite wieder, „Doch weitermachen“ nimmt ihn zurück. Nichts wird gelöscht, kein Spielzufall.
const KA_TITEL={meister:['🏆','Meister'],pokal:['🥇','Pokalsieg'],supercup:['🎖️','Supercup'],aufstieg:['⬆️','Aufstieg'],get trainer(){return['⭐',trainerIn('Trainer')+' der Saison'];},cl:['🌍','Champions League'],el:['🌍','Europa League'],ecl:['🌍','Conference League'],turnier:['🎗️','Sommerturnier']};
function karriereVermoegen(){const P=privatS(),R=RKR.privat,Z=R.zuhause,w=(Z.wohnen[P.wohnen||0]||{}).preis||0,a=zhAuto()>=0?((Z.auto[zhAuto()]||{}).preis||0):0,sachen=Math.round((w+a)*R.wiederverkauf);
  return{konto:P.konto,sachen,summe:P.konto+sachen};}
function karriereAbschluss(ende){if(!S)return;const st=statS(),saisons=(S.hist||[]).length,v=karriereVermoegen(),zaehl={};(st.vit||[]).forEach(x=>{zaehl[x.k]=(zaehl[x.k]||0)+1;});
  const titel=Object.keys(zaehl).filter(k=>KA_TITEL[k]).map(k=>`<span class="ka-titel" title="${esc(KA_TITEL[k][1])}"><span aria-hidden="true">${KA_TITEL[k][0]}</span> ${zaehl[k]}× ${esc(KA_TITEL[k][1])}</span>`).join('')||'<span class="dim">Noch kein Titel</span>';
  const stationen=(st.st||[]).map(x=>`<span class="ka-station">${typeof wappen==='function'?wappen(x.tid,40):''}<small>${esc(stVerein(x.tid))}<br>${stSaison(x.von[0])}–${x.bis?stSaison(x.bis[0]):'heute'}</small></span>`).join('');
  const kopf=typeof szeneKopf==='function'?szeneKopf('szene_abschied_karton','sz-kopf'):'';
  ov(`<div class="phead"><h2>${ende?'Deine Karriere':'Karriere beenden?'}</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>
    ${kopf?`<div class="sz-kopf-rahmen">${kopf}</div>`:''}<div class="ka-mitte"><div class="ka-links"><div class="ka-kopf">${trainerGesicht(110)}<div><b class="ka-name">${esc(S.mgr)}</b><small>${saisons===1?'eine Saison':saisons+' Saisons'} als ${trainerIn('Trainer')} · ${(st.st||[]).length} ${((st.st||[]).length===1)?'Verein':'Vereine'}</small></div></div>
    <div class="ka-reihe" role="list" aria-label="Titel">${titel}</div><div class="ka-reihe ka-stationen" aria-label="Stationen">${stationen}</div>
    <div class="facts">${fact('👛 Privatkonto',fmt(v.konto))}${fact('🏡 Zuhause und Auto',fmt(v.sachen))}${fact('Vermögen',fmt(v.summe))}</div></div>
    <div class="ka-zuhause">${zuhauseBild()}</div></div> <!-- Haus neben den Angaben, nicht darunter: 915 px hoch bei 1280 × 720 (10.12.2026) -->
    <div class="zg-knoepfe">${ende?`<button type="button" id="ka-weiter" onclick="karriereWeiter()">Doch weitermachen</button><button type="button" class="go" id="ka-neu" onclick="karriereNeu()">Neue Karriere ▶</button>`:`<button type="button" id="ka-nein" onclick="closeOv()">Weitermachen</button><button type="button" class="go" id="ka-ja" onclick="karriereBeenden()">Karriere beenden</button>`}</div>`);
  const b=!ende&&document.getElementById('ka-nein');if(b&&b.focus)try{b.focus({preventScroll:true});const r=b.getBoundingClientRect();if(r.bottom+8>innerHeight||r.top<0)b.scrollIntoView({block:'center'});}catch(e){b.focus();}} /* bei geringer Höhe (130 %) lag der Knopf mit dem Fokus außerhalb des Bildes: dann so weit rollen, dass er samt Fokusrahmen sichtbar ist (Prüfung IT6) */ /* nach dem Ende bleibt der Fokus auf ✕ wie in jedem Fenster (ov): ein Enter wählt weder „Doch weitermachen“ noch eine neue Karriere (Prüfung IJ5) */
function karriereBeenden(){if(!S)return;S.karriereEnde={s:S.season,t:S.tag};save();if(typeof szeneZeigen==='function')szeneZeigen('szene_abschied_karton',{immer:true,text:'Danke für alles'});karriereAbschluss(true);}
function karriereWeiter(){if(!S)return;delete S.karriereEnde;save();closeOv();render();}
function karriereNeu(){closeOv();if(typeof einstieg==='function')einstieg(1);}
// Kleine Geschichten über dein Privatleben (K35d-karriere §5): Villa oder Sportwagen bei einer Niederlagenserie in der Liga, je einmal je Saison, leise Wirkung auf die Fans
function privatGeschichten(){const P=S.privat;if(!P||S.fired)return;const G=RKR.privat.zuhause.geschichten;if(!G)return;
  const T=typeof table==='function'?table(myT().lg):null,r=T&&T.find(x=>x.id===S.my),l=r&&r.last||[];let n=0;for(let i=l.length-1;i>=0&&l[i]===0;i--)n++;if(n<G.serie)return;
  const g=P.gesch&&P.gesch.s===S.season?P.gesch:(P.gesch={s:S.season});const t=myT();
  if((P.wohnen||0)===3&&!g.villa){g.villa=1;fanAnlass(t,'fanU',G.fans);news(`Boulevard: „${n} Pleiten in Folge – und ${S.mgrW?'die Trainerin':'der Trainer'} planscht im Pool ${S.mgrW?'ihrer':'seiner'} Villa“. Das Blatt zeigt dein Haus von oben.`,'bad');return;}
  if(zhAuto()===3&&!g.auto){g.auto=1;fanAnlass(t,'fanU',G.fans);news(`Spott in der Zeitung: „Schnell ist bei uns gerade nur das Auto ${S.mgrW?'der Trainerin':'des Trainers'}.“`,'bad');}}
