// Zuhause (konzepte/K35d-karriere.md §5, W5d5 Teil 2b, 3.12.2026, popolupo, vorläufig): dir etwas gönnen.
// Ein gezeichnetes Haus mit anklickbaren Stellen (Haustür Wohnen, Garage Auto, Koffer Urlaub, Hobbyecke), rechts die Stufen des gewählten Bereichs als Bildkarten mit Preis,
// dazu eine Spende. Bezahlt wird vom Privatkonto (js/karriere.js), nie vom Verein. Wohnen und Auto kosten laufend etwas (am Monatsersten). Ein Wechsel verkauft das Alte
// für RKR.privat.wiederverkauf. Wirkungen klein und nicht alle vorher sichtbar (RKR.privat.zuhause.wirkung): erstes eigenes Haus in der Stadt Fans +, Elektroauto Fans +,
// Urlaub Glaubwürdigkeit +, Hobby je einmal etwas. Im Spielstand: S.privat.wohnen (Stufe, 0 = Wohnung), auto (−1 oder fehlt = keins), hobby {k:1}, urlaub [Saison, Pause],
// spenden (Zahl), haus (Verein, in dessen Stadt du gekauft hast).
const ZH={b:'wohnen'};
const ZH_NAMEN={wohnen:'Wohnen',auto:'Auto',urlaub:'Urlaub',hobby:'Hobby'},ZH_SYM={wohnen:['🏢','🏘️','🏡','🏰'],auto:['🚗','🚙','🔌','🏎️'],urlaub:['🌊','⛰️','🏝️','🌴'],hobby:['🎣','🍳','⛳','🔧']};
const zhStufen=b=>RKR.privat.zuhause[b];
const zhAuto=()=>{const P=privatS();return P.auto!=null?P.auto:-1;};
const zhLaufend=()=>{const P=privatS(),Z=RKR.privat.zuhause,a=zhAuto();return((Z.wohnen[P.wohnen||0]||{}).monat||0)+(a>=0?((Z.auto[a]||{}).monat||0):0);};
// Urlaub nur in einer Pause: Sommerpause oder in den nächsten RKR.privat.pauseTage Tagen kein eigenes Spiel
const zhPause=()=>{if(!S||S.phase!=='play')return'sommer';if(typeof imUrlaub==='function'&&imUrlaub())return'sommer';for(let d=S.tag;d<=S.tag+RKR.privat.pauseTage;d++)if(meinSpiel(d))return null;return'pause';};
function zhBesitz(b,i){const P=privatS();return b==='wohnen'?(P.wohnen||0)===i:b==='auto'?zhAuto()===i:b==='hobby'?!!(P.hobby&&P.hobby[zhStufen(b)[i].k]):b==='urlaub'?!!(P.urlaub&&P.urlaub[0]===S.season&&P.urlaub[2]===i):false;}
const zhUrlaubWeg=()=>{const P=privatS();return!!(P.urlaub&&P.urlaub[0]===S.season);}; // ein Urlaub je Saison (Prüfung IB4)
// Haus als Bild: Größe nach der Wohnstufe, Auto in der Garage, Koffer nach einem Urlaub in dieser Saison, Hobby in der Ecke. Die vier Stellen sind Knöpfe.
function zuhauseBild(){const P=privatS(),w=P.wohnen||0,a=zhAuto(),h=Object.keys(P.hobby||{}),koffer=!!(P.urlaub&&P.urlaub[0]===S.season),
    stelle=(b,inh,lbl)=>`<g class="st-teil" id="zh-s-${b}" role="button" tabindex="0" aria-label="${lbl}" onclick="ZH.b='${b}';render()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();ZH.b='${b}';render()}">${inh}</g>`,
    haus=[`<rect x="120" y="70" width="110" height="140" fill="#cfd8e3" stroke="#23314a" stroke-width="3"/>${[0,1,2,3].map(i=>`<rect x="${134+(i%2)*46}" y="${86+Math.floor(i/2)*44}" width="34" height="26" fill="#ffe7a3" stroke="#23314a" stroke-width="2"/>`).join('')}`,
      `<path d="M100 120l60-45 60 45v90H100z" fill="#e9c9a1" stroke="#23314a" stroke-width="3"/><rect x="186" y="140" width="26" height="22" fill="#ffe7a3" stroke="#23314a" stroke-width="2"/>`,
      `<path d="M80 125l85-60 85 60v85H80z" fill="#f2d79b" stroke="#23314a" stroke-width="3"/><rect x="200" y="140" width="30" height="24" fill="#ffe7a3" stroke="#23314a" stroke-width="2"/><circle cx="290" cy="170" r="22" fill="#5cbf68" stroke="#23314a" stroke-width="2"/><rect x="286" y="185" width="8" height="25" fill="#8a5a2b"/>`,
      `<path d="M60 125l110-70 110 70v85H60z" fill="#fff" stroke="#23314a" stroke-width="3"/><rect x="80" y="140" width="30" height="40" fill="#ffe7a3" stroke="#23314a" stroke-width="2"/><rect x="220" y="140" width="30" height="40" fill="#ffe7a3" stroke="#23314a" stroke-width="2"/><rect x="270" y="196" width="70" height="14" rx="5" fill="#62adf0" stroke="#23314a" stroke-width="2"/>`][w]||'',
    autoF=['#e2483d','#62adf0','#5cbf68','#ffc531'][a]||null,hobbySym=h.map(k=>(zhStufen('hobby').find(x=>x.k===k)||{}).s||'').join('');
  return`<svg class="st-bild zh-bild" viewBox="0 0 400 260" role="group" aria-label="${esc(`Dein Zuhause: ${zhStufen('wohnen')[w].n}${a>=0?', '+zhStufen('auto')[a].n:''}`)}">
    <rect x="0" y="0" width="400" height="210" fill="#dcefff"/><rect x="0" y="210" width="400" height="50" fill="#7cc46a"/>
    ${stelle('wohnen',`${haus}<rect x="155" y="170" width="26" height="40" rx="3" fill="#8a5a2b" stroke="#23314a" stroke-width="2"/><circle cx="176" cy="191" r="2" fill="#ffc531"/>`,'Wohnen')}
    ${stelle('auto',`<rect x="10" y="150" width="80" height="60" fill="#b0bccb" stroke="#23314a" stroke-width="3"/><rect x="18" y="160" width="64" height="50" fill="#e3e7ec" stroke="#23314a" stroke-width="2"/>${autoF?`<rect x="24" y="186" width="52" height="16" rx="6" fill="${autoF}" stroke="#23314a" stroke-width="2"/><circle cx="34" cy="203" r="5" fill="#23314a"/><circle cx="66" cy="203" r="5" fill="#23314a"/>`:'<text x="50" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#4f5f78">frei</text>'}`,'Auto')}
    ${stelle('urlaub',`<g transform="translate(330,150)"><rect width="44" height="32" rx="5" fill="${koffer?'#ff8a3d':'#fff'}" stroke="#23314a" stroke-width="2" ${koffer?'':'stroke-dasharray="4 3"'}/><path d="M14 0v-6h16v6" fill="none" stroke="#23314a" stroke-width="2"/><text x="22" y="22" text-anchor="middle" font-size="14">${koffer?'✈':'+'}</text></g>`,'Urlaub')}
    ${stelle('hobby',`<g transform="translate(320,30)"><rect width="66" height="44" rx="8" fill="#fff" stroke="#23314a" stroke-width="2"/><text x="33" y="30" text-anchor="middle" font-size="20">${hobbySym||'+'}</text></g>`,'Hobby')}
  </svg>`;}
function zuhauseAnsicht(){const P=privatS(),b=ZH.b,Z=zhStufen(b),pause=zhPause(),netto=monatNetto();
  const kz=(sym,wort,wert,titel)=>`<span class="tm-kz" title="${esc(titel)}"><span class="tm-sym" aria-hidden="true">${sym}</span><span class="tm-kw"><small>${wort}</small><b>${wert}</b></span></span>`;
  const kopf=`<div class="as-kopf tm-kopf">${kz('🐷','Privatkonto',fmt(P.konto),'Getrennt vom Vereinskonto')}${kz('💶','Gehalt im Monat',fmt(netto),'Netto, kommt am Monatsersten')}${kz('🧾','Laufend im Monat',fmt(zhLaufend()),'Wohnen und Auto')}</div>`;
  const reiter=`<div class="tm-chips st-reiter" role="group" aria-label="Bereich">${Object.keys(ZH_NAMEN).map(k=>`<button type="button" class="tm-chip" id="zh-r-${k}" aria-pressed="${b===k}" onclick="ZH.b='${k}';render()">${ZH_SYM[k][0]} ${ZH_NAMEN[k]}</button>`).join('')}</div>`;
  const karten=Z.map((x,i)=>{const hat=zhBesitz(b,i),zu=b==='urlaub'&&(!pause||zhUrlaubWeg());
    return`<button type="button" class="opt ba-k${hat?' fertig':''}" id="zh-${b}-${i}" onclick="zhWahl('${b}',${i})"${hat||zu?' aria-disabled="true"':''}><span class="ba-sym" aria-hidden="true">${ZH_SYM[b][i]||x.s||'⭐'}</span><b>${esc(x.n)}</b>${hat?'<span class="ba-ok">✓ deins</span>':`<span class="ba-preis">🪙 ${x.preis?fmt(x.preis):'kostenlos'}</span>`}${x.monat?`<span class="ba-zeit">🧾 ${fmt(x.monat)} im Monat</span>`:''}${zu?`<span class="ba-w">${zhUrlaubWeg()?'diese Saison schon':'nur in einer Pause'}</span>`:''}</button>`;}).join('');
  const spende=`<div class="zh-spende"><b>Spende an die eigene Jugend</b><button type="button" class="tm-chip" id="zh-spende" onclick="zhSpende()">💝 ${fmt(RKR.privat.zuhause.spende.betrag)} spenden</button></div>`;
  return`<div class="st-seite">${kopf}<div class="st-schirm"><div class="as-spalte st-links">${reiter}${zuhauseBild()}</div><div class="as-spalte st-bauplan"><h3>${ZH_SYM[b][0]} ${ZH_NAMEN[b]}</h3><div class="ba-raster">${karten}</div>${spende}</div></div></div>`;}
// Kauf mit Rückfrage und Ergebnis (Leitlinie 10)
const zhAlt=b=>{const P=privatS();return b==='wohnen'?zhStufen(b)[P.wohnen||0]:b==='auto'&&zhAuto()>=0?zhStufen(b)[zhAuto()]:null;};
const zhErloes=b=>{const a=zhAlt(b);return a&&a.preis?Math.round(a.preis*RKR.privat.wiederverkauf):0;};
function zhWahl(b,i){const x=zhStufen(b)[i];if(!x||zhBesitz(b,i))return;if(b==='urlaub'&&zhUrlaubWeg()){toast('Diese Saison warst du schon im Urlaub.');return;}if(b==='urlaub'&&!zhPause()){toast('Urlaub geht nur in der Sommerpause oder einer Spielpause.');return;}
  const P=privatS(),alt=zhAlt(b),erloes=zhErloes(b),danach=P.konto+erloes-x.preis,reicht=danach>=0; /* auch ein Gewinn beim Wechsel nach unten (Prüfung IB8) */
  ov(`<div class="phead"><h2>${ZH_SYM[b][i]||''} ${esc(x.n)}</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div><div class="card zg-erg">
    <div class="facts">${fact('Preis',fmt(x.preis))}${erloes?fact(`Verkauf ${alt.n}`,'+ '+fmt(erloes)):''}${x.monat?fact('Laufend',fmt(x.monat)+' im Monat'):''}${fact('Privatkonto danach',fmt(danach))}</div>
    <div class="zg-knoepfe">${reicht?'':`<span class="ba-block" title="Dafür reicht dein Privatkonto nicht.">🪙 fehlen ${fmt(-danach)}</span>`}<button type="button" onclick="closeOv()">Doch nicht</button><button type="button" class="go" id="zh-ja" onclick="zhKaufen('${b}',${i})"${reicht?'':' disabled'}>${b==='urlaub'?'✈ Buchen':'🤝 Kaufen'}</button></div></div>`);}
function zhKaufen(b,i){const x=zhStufen(b)[i],P=privatS();if(!x||zhBesitz(b,i))return;const alt=zhAlt(b),erloes=zhErloes(b);if(P.konto+erloes<x.preis){toast('Dafür reicht dein Privatkonto nicht.');return;}
  if(erloes)privatBuchen(erloes,`Verkauf: ${alt.n}`);if(x.preis)privatBuchen(-x.preis,`${ZH_NAMEN[b]}: ${x.n}`);const W=RKR.privat.zuhause.wirkung,t=myT();let folge='';
  if(b==='wohnen'){P.wohnen=i;if(i>0&&P.haus!==S.my){P.haus=S.my;fanAnlass(t,'fanU',W.hausFans);folge='Die Fans freuen sich: Du wohnst bei uns.';}}
  else if(b==='auto'){P.auto=i;if(x.k==='e'&&!P.eAuto){P.eAuto=1;fanAnlass(t,'fanU',W.eAutoFans);folge='Der Lokalbote lobt dein Elektroauto.';}}
  else if(b==='urlaub'){P.urlaub=[S.season,zhPause(),i];glaubAendern(W.urlaubGlaub);folge='Erholt zurück: Deine Worte in der Kabine wirken etwas besser.';}
  else if(b==='hobby'){P.hobby=Object.assign({},P.hobby,{[x.k]:1});const hw=W.hobby[x.k]||{};
    if(hw.vertrauen){S.trust=clamp(S.trust+hw.vertrauen,0,100);folge='Golf mit dem Präsidenten: Ihr versteht euch gut.';}
    if(hw.zh){zusammenhaltAendern(t,hw.zh);folge='Dein Kochkurs zahlt sich beim nächsten Mannschaftsabend aus.';}
    if(hw.glaub){glaubAendern(hw.glaub);folge='Beim Angeln kommst du zur Ruhe.';}
    if(hw.fans){fanAnlass(t,'fanU',hw.fans);folge='Die Fans mögen deinen Oldtimer.';}}
  news(`Privat: ${x.n}${b==='urlaub'?' gebucht':' gekauft'}.${folge?' '+folge:''}`,'');save();render();
  ov(`<div class="phead"><h2>${b==='urlaub'?'Gute Reise!':'Gekauft!'}</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div><div class="card zg-erg"><span class="zg-hand" aria-hidden="true">${ZH_SYM[b][i]||'🎉'}</span><p class="zg-ziel">${esc(x.n)}</p>${folge?`<p>${esc(folge)}</p>`:''}<div class="facts">${fact('Privatkonto',fmt(P.konto))}</div><div class="zg-knoepfe"><button class="go" onclick="closeOv()">Alles klar</button></div></div>`);}
function zhSpende(){const P=privatS(),Sp=RKR.privat.zuhause.spende,t=myT();if(P.konto<Sp.betrag){toast('Dafür reicht dein Privatkonto nicht.');return;}
  privatBuchen(-Sp.betrag,'Spende an die Jugend');P.spenden=(P.spenden||0)+1;const wirkt=P.spendeS!==S.season;if(wirkt){P.spendeS=S.season;fanAnlass(t,'fanU',Sp.fans);rufAendern(Sp.ruf);} /* Wirkung einmal je Saison (Prüfung IB4) */news(`Du spendest ${fmt(Sp.betrag)} an die eigene Jugendabteilung.${wirkt?' Die Fans finden das stark.':''}`,'good');save();render();
  ov(`<div class="phead"><h2>Danke!</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div><div class="card zg-erg"><span class="zg-hand" aria-hidden="true">💝</span><p class="zg-ziel">${fmt(Sp.betrag)} für die Jugend</p><div class="facts">${wirkt?fact('Fans','▲')+fact('Ruf','▲'):''}${fact('Privatkonto',fmt(P.konto))}</div><div class="zg-knoepfe"><button class="go" onclick="closeOv()">Alles klar</button></div></div>`);}
