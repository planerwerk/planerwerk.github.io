// Lebensgeschichte des Trainers (K45, 24.12.2026, Claude, vorläufig): ein Lebenslauf fest aus dem Spielstand, ein Haustier mit eigenem Lebensbogen
// und seltene Lebenskarten (daten/karten.js, Bereich K45). Kein eigener Würfel: Namen, Alter und Lebensdauer kommen aus hash32, die Karten aus dem Kartenstrom.
// Jede Lebenskarte kommt je Karriere höchstens einmal (einmal:true) und mit RKR.leben.abstandTage Abstand zur letzten, damit es nicht öfter Meldungen gibt.
const lebenS=()=>S.leben||(S.leben={tote:[]});
const lbH=(...a)=>mix32(hash32(['leben',S.seed,...a].join('|')),11)>>>0;
const lbWahl=(L,...a)=>L[lbH(...a)%L.length];
const LB_POS=['im Tor','in der Innenverteidigung','hinten links','im defensiven Mittelfeld','im offensiven Mittelfeld','auf dem Flügel','im Sturm'];
const LB_LIGA=['in der Kreisliga','in der Bezirksliga','in der Landesliga','in der Oberliga','in der Regionalliga'];
const LB_ENDE=['ein Kreuzbandriss mit 26 dich an die Seitenlinie brachte','dich das Sportstudium mehr interessierte als das nächste Training','du merktest, dass es für ganz oben nicht reicht','dir mit 24 jemand die A-Jugend anbot'];
const LB_NAMEN={hund:['Bello','Luna','Kalle','Paul','Emma','Balu','Frieda','Rocky','Mila','Oskar','Lotte','Bruno'],katze:['Minka','Felix','Mimi','Tiger','Lilly','Moritz','Kiwi','Socke']};
// Lebenslauf: Heimatverein (fiktiver Amateurverein), Jugendtrainer, eigene Zeit als Spieler. Einmal gebaut, dann im Spielstand (auch für alte Spielstände beim ersten Aufruf).
function lebenslauf(){if(!S)return null;const L=lebenS();if(L.lauf)return L.lauf;
  const w=lbH('jtw')%4===0,jt=`${lbWahl(w?VORNAMEN_W:VORNAMEN,'jtv')} ${lbWahl(NACHNAMEN,'jtn')}`;
  L.start=L.start??S.season;
  return L.lauf={heimat:lbWahl(AMATEURE,'heimat'),jt,jtW:w?1:0,pos:lbWahl(LB_POS,'pos'),liga:lbWahl(LB_LIGA,'liga'),ende:lbWahl(LB_ENDE,'ende')};}
const lebenJt=(L,gross)=>`${gross?'D':'d'}${L.jtW?'eine alte Jugendtrainerin':'ein alter Jugendtrainer'}`;
const lebenText=L=>`Aufgewachsen beim ${L.heimat}, dort hat dich ${L.jt} trainiert. Gespielt hast du ${L.pos} ${L.liga}, bis ${L.ende}.`;
const lebenJahre=()=>{const L=lebenS();if(L.start==null)L.start=S.season;return S.season-L.start;}; /* Beginn ab Spielstart (newGame), bei alten Spielständen ab der ersten Woche */
// Haustier: Einzug mit Alter und fester Lebensdauer, Abschied über die Karte tierAbschied, danach Trauer und frühestens nach neuNachTagen die Frage aus dem Tierheim.
const lebenTier=()=>{const T=S&&S.leben&&S.leben.tier;return T&&T.tot==null?T:null;};
const lbJahre=n=>n===1?'1 Jahr':`${n} Jahre`;
const lebenTierAlter=T=>T.alter+Math.floor((absTag(S.tag)-T.ein)/365);
function lebenTierEinzug(k,preis,name){const A=RKR.leben.tier.arten[k];if(!A||lebenTier())return null;const L=lebenS(),heute=absTag(S.tag),nr=(L.tote||[]).length,
    alter=A.alter[0]+lbH('alter',nr)%(A.alter[1]-A.alter[0]+1),jahre=A.jahre[0]+lbH('jahre',nr)%(A.jahre[1]-A.jahre[0]+1);
  if(preis)privatBuchen(-preis,`Tierheim: ${A.n}`);
  L.tier={k,name:name||lbWahl(LB_NAMEN[k],'name',nr),alter,ein:heute,einS:S.season,bis:heute+jahre*365+lbH('tage',nr)%180};lebenslauf();return L.tier;}
const lebenTrauer=()=>{const L=S&&S.leben;return!!(L&&L.trauer!=null&&absTag(S.tag)<L.trauer);};
const lebenZuletztTot=()=>{const t=(lebenS().tote||[]);return t.length?t[t.length-1]:null;};
// Wirkung der Karte tierAbschied (KARTEN_WIRKUNGEN: trauer)
function lebenAbschied(){const L=lebenS(),T=lebenTier();if(!T)return;const heute=absTag(S.tag);T.tot=heute;(L.tote=L.tote||[]).push({k:T.k,name:T.name,ein:T.ein,tot:heute,alter:lebenTierAlter(T)});
  L.tier=null;L.trauer=heute+RKR.leben.tier.trauerTage;}
// Live-Spiel: mit Tier bleibst du bei einem Teil der Proteste ruhig, in der Trauer ist die Karte etwas wahrscheinlicher (js/live.js liveProtest)
const lebenProtestFaktor=()=>lebenTrauer()?RKR.leben.tier.trauerProtest:1;
function lebenRuhig(n){const T=lebenTier();if(!T||lebenTrauer())return'';if(lbH('ruhig',S.season,S.tag,n)%1000/1000>=RKR.leben.tier.ruhig)return'';
  return`Kurz bevor du explodierst, denkst du an ${T.name} und den Spaziergang heute Morgen. Du atmest durch, der Schiedsrichter belässt es bei einer Ermahnung. Die Mannschaft ist trotzdem hellwach.`;}
// Satz in der Sprechblase im Zuhause während der Trauer
function lebenTrauerSatz(){if(!lebenTrauer())return'';const t=lebenZuletztTot();return t?`Der Korb neben der Tür ist leer. Du vermisst ${t.name}.`:'';}
// Abstand zwischen Lebenskarten (nicht für den Abschied)
const lebenFrei=()=>{const L=S&&S.leben;return!L||L.zuletzt==null||absTag(S.tag)-L.zuletzt>=RKR.leben.abstandTage;};
const lebenTitel=()=>typeof statS==='function'&&(statS().vit||[]).some(x=>KA_TITEL[x.k]);
// Auslöser der Lebenskarten (js/karten.js AUSLOESER). Beteiligte als Text in b, im Kartentext als {b:feld}.
Object.assign(AUSLOESER,{
  tierZugelaufen(){if(!lebenFrei()||lebenTier()||(S.leben&&(S.leben.tote||[]).length)||lebenJahre()<1)return null;return{name:lbWahl(LB_NAMEN.hund,'zugelaufen')};},
  tierAbschied(){const T=lebenTier();if(!T||absTag(S.tag)<T.bis)return null;const A=RKR.leben.tier.arten[T.k];const j=Math.max(1,Math.round((absTag(S.tag)-T.ein)/365));return{name:T.name,jahre:j===1?'Ein Jahr':lbJahre(j),art:A.n};},
  tierheimRuft(){const t=lebenZuletztTot();if(!t||lebenTier()||lebenTrauer()||absTag(S.tag)-t.tot<RKR.leben.tier.neuNachTagen)return null;return{name:t.name,k:t.k};},
  tierTaktik(){const T=lebenTier();if(!lebenFrei()||!T||T.k!=='hund'||absTag(S.tag)-T.ein<120)return null;return{name:T.name};},
  buerohund(){const T=lebenTier();if(!lebenFrei()||!T||T.k!=='hund'||absTag(S.tag)-T.ein<200)return null;return{name:T.name};},
  heimatJubilaeum(){if(!lebenFrei()||lebenJahre()<2)return null;const L=lebenslauf();return{heimat:L.heimat};},
  jugendtrainer(){if(!lebenFrei()||lebenJahre()<4)return null;const L=lebenslauf();return{jt:L.jt,heimat:L.heimat,wer:lebenJt(L,false),Wer:lebenJt(L,true)};},
  klassentreffen(){if(!lebenFrei()||lebenJahre()<1)return null;return{heimat:lebenslauf().heimat};},
  biografie(){if(!lebenFrei()||!lebenTitel())return null;return{};},
  auszeit(){const P=privatS();if(!lebenFrei()||lebenJahre()<3||(P.urlaub&&P.urlaub[0]>=S.season-2))return null;return{};}
});
// Zuhause: Lebenslauf und Haustier unter der Szene
function lebenKarte(){const L=lebenslauf();if(!L)return'';const T=lebenTier(),A=T&&RKR.leben.tier.arten[T.k],tr=lebenTrauerSatz();
  const tier=T?`<p class="zh-tier"><span aria-hidden="true">${A.s}</span> <b>${esc(T.name)}</b>, ${lbJahre(lebenTierAlter(T))}, seit ${T.einS??S.season} bei dir. Hilft dir, an der Seitenlinie ruhig zu bleiben.</p>`
    :tr?`<p class="zh-tier dim">🕯 ${esc(tr)}</p>`:`<div class="zh-abend-wahl"><button type="button" class="tm-chip" id="zh-tierheim" onclick="lebenTierheim()">🐾 Ins Tierheim</button></div>`;
  return`<div class="zh-lauf"><b>📖 Über dich</b><p>${esc(lebenText(L))}</p>${tier}</div>`;}
function lebenTierheim(){if(lebenTier())return;const P=privatS(),A=RKR.leben.tier.arten;
  ov(`<div class="phead"><h2>🐾 Im Tierheim</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div><div class="card zg-erg"><p>Zwei schauen dich durch das Gitter an. Wer kommt mit?</p>
    <div class="facts">${fact('Privatkonto',fmt(P.konto))}</div><div class="zg-knoepfe"><button type="button" onclick="closeOv()">Doch nicht</button>${Object.keys(A).map(k=>`<button type="button" class="go" id="zh-tier-${k}" onclick="lebenTierNehmen('${k}')"${P.konto<A[k].preis?' disabled':''}>${A[k].s} ${A[k].n} <small>${fmt(A[k].preis)}, ${fmt(A[k].monat)} im Monat</small></button>`).join('')}</div></div>`);}
function lebenTierNehmen(k){const A=RKR.leben.tier.arten[k];if(!A||lebenTier())return;if(privatS().konto<A.preis){toast('Dafür reicht dein Privatkonto nicht.');return;}
  const T=lebenTierEinzug(k,A.preis);if(!T)return;news(`Privat: ${T.name} (${A.n}, ${lbJahre(T.alter)}) zieht bei dir ein.`,'good');save();render();if(typeof konfetti==='function')try{konfetti(myT().col||'#ffc83d',30);}catch(e){}
  ov(`<div class="phead"><h2>Willkommen, ${esc(T.name)}!</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div><div class="card zg-erg"><span class="zg-hand" aria-hidden="true">${A.s}</span><p class="zg-ziel">${esc(T.name)}, ${lbJahre(T.alter)}</p><p>Ab heute wartet jemand an der Tür, egal wie das Spiel ausgeht.</p><div class="facts">${fact('Laufend',fmt(A.monat)+' im Monat')}${fact('Privatkonto',fmt(privatS().konto))}</div><div class="zg-knoepfe"><button class="go" onclick="closeOv()">Alles klar</button></div></div>`);}
const lebenLaufend=()=>{const T=lebenTier();return T?(RKR.leben.tier.arten[T.k]||{}).monat||0:0;};
