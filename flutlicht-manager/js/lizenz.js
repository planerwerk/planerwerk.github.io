// Einstieg mit Lernstufen (Konzept K36, UL). Zahlen und Bereiche in daten/regeln.js unter REGELN.lizenz (Kurzform RLZ).
// Die Lernstufen heißen im Spiel „Lizenz“ (Teamleiter, C, B, A, Pro). Gesperrt heißt automatisch, nicht abgeschaltet:
// Was du noch nicht selbst entscheidest, erledigt der Trainerstab nach denselben Regeln wie bei den Computer-Vereinen. Seit K35c W5c3 und W5c7 (1.12.2026, vorläufig):
// Gesperrte Kacheln öffnen ihre Seite nicht, und gesperrte Bedienelemente erscheinen nicht, statt dessen ein Satz, wer es macht. Was der Trainerstab tut, steht in der Post.
// Ohne S.lizenz (alte Spielstände, Tests ohne Lernstufen) ist alles frei und nichts läuft in der Automatik: Das Spiel verhält sich wie vor UL.

const lizenzName=n=>{const x=RLZ.namen[clamp(n,1,RLZ.namen.length)-1];return x==='Teamleiter'?trainerIn(x):x;}; /* Teamleiterin, wenn du eine Frau spielst (K35f W5f5) */
const bereich=b=>{const B=RLZ.bereiche[b];if(!B)throw new Error('Unbekannter Bereich der Lernstufen: '+b);return B;};
// frei: Du darfst in diesem Bereich selbst entscheiden (Lernstufen aus, oder deine Lizenz reicht)
const frei=b=>{const B=bereich(b);return !S||!S.lizenz||!S.lizenz.an||S.lizenz.stufe>=B.ab;};
// autoB: Der Bereich läuft für deinen Verein in der Automatik (gesperrt, oder frei und von dir beim Trainerstab gelassen). Nur Bereiche mit Automatik.
const autoB=b=>{const B=bereich(b);return !!S&&!!S.lizenz&&!!B.auto&&(!frei(b)||!!S.lizenz.auto[b]);};
// Für die Spiellogik: Gilt für diesen Verein in diesem Bereich die Regel der Computer-Vereine?
const stabMacht=(tid,b)=>tid!==S.my||autoB(b);
function lizenzStart(an){S.lizenz={an:!!an,stufe:1,spiele:0,aufgaben:{},gel:{},auto:{},s0:S.season,karte:null,verlauf:[{stufe:1,s:S.season,tag:S.tag,wie:'start'}]};}
const karriereSaison=()=>S.season-(S.lizenz?S.lizenz.s0:S.season)+1;
// Eine Aufgabe gilt als erledigt, sobald du sie einmal selbst gemacht hast (K36 §5.3). Die Güte der Entscheidung zählt nicht.
function aufgabe(k){if(!(S.lizenz&&S.lizenz.an&&k))return;const neu=!S.lizenz.aufgaben[k];S.lizenz.aufgaben[k]=1;if(neu)questFeier(k);}
// Kleine Feier, wenn ein Schritt der Hauptquest erfüllt ist (K35d N60): nur für Aufgaben der nächsten Lizenz
function questFeier(k){const st=aufstiegStand();if(!st||!st.liste.some(x=>x.k===k))return;const txt=`✓ Hauptquest: ${RLZ.aufgabenNamen[k]||k} geschafft (${Math.min(st.erledigt,st.A.noetig)} von ${st.A.noetig})`;if(typeof setTimeout==='function')setTimeout(()=>toast(txt),1800);else toast(txt);} /* nach der Einblendung der Aktion selbst (Prüfung HY4) */
// Prüfung vor jeder Aktion: gesperrt → Hinweis und Abbruch. Frei → der Bereich gehört ab jetzt dir (Automatik aus), die Aufgabe zählt.
function darf(b,aufg){if(!S.lizenz)return true;if(!frei(b)){toast(`${bereich(b).name}: frei ab der ${lizenzName(bereich(b).ab)}.`);return false;}
  if(S.lizenz.auto[b])delete S.lizenz.auto[b];aufgabe(aufg);return true;}
// Meldung des Stabs über eine Entscheidung in einem Bereich, den du nicht selbst führst (nur Posteingang, kein Halt, K36 §8).
// Seit K36c während tagBeginn und tagEnde gesammelt (S.stabT gibt es nur dort) und an ihrem Ende ausgegeben (stabBericht): eine Meldung als eigene Zeile, mehrere als eine Zeile.
// Außerhalb (deine Klicks, Spielbeginn) sofort wie bisher.
function stabMeldung(text,art){if(S.stabT)S.stabT.push([text,art||'']);else news(text,art||'');}
function stabBericht(){const l=S.stabT;delete S.stabT;if(!l||!l.length)return;if(l.length===1){news(l[0][0],l[0][1]);return;}
  news(`Der Trainerstab meldet ${l.length} Entscheidungen: ${l.map(x=>x[0]).join(' · ')}`,l.some(x=>x[1]==='bad')?'bad':l.every(x=>x[1]==='good')?'good':'');} // eine schlechte Meldung färbt die Zeile (Prüfung DY3)

// ---------- Aufstieg (K36 §5.3): Mindestzeit und Aufgaben, oder die späteste Zeit ----------
// Lizenzfenster (Test 7 N190): Sind alle nötigen Aufgaben geschafft, aber die Pflichtspiele noch nicht, steht das ausdrücklich da (vorher: alle Haken, daneben „2 / 4“)
function aufstiegStand(){const L=S.lizenz;if(!L||!L.an||L.stufe>=RLZ.namen.length)return null;const A=RLZ.aufstieg[L.stufe],ks=karriereSaison();
  const mindest=L.spiele>=A.spiele,ab=!A.abSaison||ks>=A.abSaison;
  // Aufgaben ohne Gelegenheit zählen, sobald die Mindestzeit erreicht ist (kein Verfahren, kein Verletzter am Spieltag)
  const liste=A.aufgaben.map(k=>({k,name:RLZ.aufgabenNamen[k]||k,ok:!!L.aufgaben[k]||(RLZ.ohneGelegenheit.includes(k)&&mindest&&!L.gel[k]),ohne:!L.aufgaben[k]&&RLZ.ohneGelegenheit.includes(k)&&mindest&&!L.gel[k]}));
  const erledigt=liste.filter(x=>x.ok).length,Sp=A.spaetestens;
  let spaet=false,spaetText='';
  if(Sp.spiele){spaet=L.spiele>=Sp.spiele;spaetText=`nach ${Sp.spiele} Pflichtspielen (noch ${Math.max(0,Sp.spiele-L.spiele)})`;}
  else{const jahr=L.s0+Sp.saison-1,juli=Sp.datum==='07-01',tag=juli?0:tagAusDatum(`${S.season+1}-${Sp.datum}`,S.season);
    spaet=ks>Sp.saison||(ks===Sp.saison&&S.tag>=tag);spaetText=juli?`am 1. Juli ${jahr}`:`am 1. Januar ${jahr+1}`;}
  return{naechste:L.stufe+1,A,spiele:L.spiele,mindest,ab,abText:A.abSaison?(A.abSaison===2?'frühestens in deiner zweiten Saison':'frühestens nach deiner zweiten Saison'):'',liste,erledigt,aufgabenOk:erledigt>=A.noetig,spaet,spaetText,
    reif:spaet||(mindest&&ab&&erledigt>=A.noetig)};}
function lizenzAufstieg(wie){const L=S.lizenz;if(!L||L.stufe>=RLZ.namen.length)return;const alt=L.stufe;L.stufe++;stufeNachLizenz();L.spiele=0;L.gel={};L.merk=null; /* gemerkte Aufgabe gehört zur alten Lizenz (K36d) */
  // Neu freie Bereiche bleiben zuerst in der Automatik, bis du eingreifst (K36 §4 Nr. 4)
  const neu=Object.keys(RLZ.bereiche).filter(b=>RLZ.bereiche[b].ab===L.stufe);neu.forEach(b=>{if(RLZ.bereiche[b].auto)L.auto[b]=1;});
  L.verlauf.push({stufe:L.stufe,s:S.season,tag:S.tag,wie});L.karte={stufe:L.stufe,wie,tag:S.tag,s:S.season};
  if(S.tvt&&S.tvt.tid===S.my&&!S.fired&&typeof RKR!=='undefined'){if(S.phase==='play')gehaltBuchen(S.tag); /* bis heute zum alten Gehalt (Prüfung IB5) */const g0=S.tvt.geh;S.tvt.geh=Math.round(g0*(1+RKR.privat.lizenzPlus)/1000)*1000;L.karte.geh=[g0,S.tvt.geh];if(typeof stationVertrag==='function')stationVertrag();} /* mehr Gehalt mit jeder Lizenz (K35d-karriere §3.1) */
  news(`Neue Lizenz: ${lizenzName(L.stufe)}${wie==='zeit'?' (mit der Zeit)':wie==='geholt'?' (sofort geholt)':''}. Neu frei: ${neu.map(b=>RLZ.bereiche[b].name).join(', ')}.`,'good');return alt;}
// Täglich (nicht an einem Tag mit eigenem Spiel, damit die Karte nie vor dem Anpfiff kommt): Gelegenheiten merken, Aufstieg prüfen
function lizenzTag(d){const L=S.lizenz;if(!L||!L.an||L.stufe>=RLZ.namen.length)return;
  if(frei('medizin')&&!autoB('medizin')&&!L.gel.medizin&&squad(S.my).some(p=>{if(p.inj<=0)return false;const i=verletzungInfo(p);return i&&((i.phase==='aufbau'&&!i.pflicht)||(i.spritzbar&&!!meinSpiel(d))||medZweiteMoeglich(p));}))L.gel.medizin=1;
  if(S.phase==='play'&&meinSpiel(d))return;const st=aufstiegStand();if(st&&st.reif)lizenzAufstieg(st.mindest&&st.ab&&st.aufgabenOk?'nutzung':'zeit');}
// Nach jedem Pflichtspiel deines Vereins (Liga, Pokal, Relegation, Supercup)
function lizenzSpiel(){if(S.lizenz&&S.lizenz.an)S.lizenz.spiele++;}
// Lizenz-Rückblick am Saisonende (nur Posteingang, K36 §8)
function lizenzRueckblick(){const L=S.lizenz;if(!L||!L.an)return;const st=aufstiegStand();
  news(st?`Lizenz-Rückblick: Du hast die ${lizenzName(L.stufe)}. Für die ${lizenzName(st.naechste)} ${st.erledigt===1?'ist':'sind'} ${st.erledigt} von ${st.A.noetig} nötigen Aufgaben erledigt, spätestens kommt sie ${st.spaetText}.`:`Lizenz-Rückblick: Du hast die ${lizenzName(L.stufe)}, damit ist alles frei.`);}

// ---------- Deine Schalter (K36 §4 Nr. 5 und 6, §6) ----------
function lizenzHolen(){const L=S.lizenz;if(!L||!L.an||L.stufe>=RLZ.namen.length)return;lizenzAufstieg('geholt');save();render();showLizenz();}
// Abschalten macht sofort alles frei. Wieder einschalten geht nur mit einem neuen Spiel. Neu freie Bereiche bleiben in der Automatik, bis du eingreifst.
function lizenzAbschalten(){const L=S.lizenz;if(!L||!L.an)return;Object.keys(RLZ.bereiche).forEach(b=>{if(RLZ.bereiche[b].auto&&!frei(b))L.auto[b]=1;});
  L.an=false;L.karte=null;L.verlauf.push({stufe:L.stufe,s:S.season,tag:S.tag,wie:'aus'});news('Lernstufen abgeschaltet: Alles ist frei. Was bisher der Trainerstab gemacht hat, läuft weiter in der Automatik, bis du eingreifst.');save();render();showLizenz();}
// Vorher fragen (Test 6, 11.12.2026: „lernstufen freischalten, vorher frage ob man sicher ist!“)
function lizenzAbschaltenFragen(){const L=S.lizenz;if(!L||!L.an)return;ov(`<h2>Lernstufen abschalten?</h2><p>Dann ist sofort alles frei, auch was du noch nicht gelernt hast. Was bisher der Trainerstab macht, macht er weiter, bis du selbst eingreifst.</p>
  <p><b>Das lässt sich in diesem Spiel nicht zurücknehmen.</b></p><div class="row zg-knoepfe"><button type="button" class="go" onclick="showLizenz()">Doch nicht</button><button type="button" onclick="lizenzAbschalten()">Ja, abschalten</button></div>`);}
function lizenzAuto(b,an){const L=S.lizenz;if(!L||!bereich(b).auto||!frei(b))return;const vorA=b==='sommer'&&S.teams?auftaktIst(myT()):null,warAn=b==='sommer'&&!!L.auto[b],sv=S.sommer;if(an)L.auto[b]=1;else delete L.auto[b];
  if(warAn&&!an)sommerAutoAus(); /* die Karte zeigte Standard: eine ältere Wahl gilt nicht still wieder (Prüfung KA3, wie JZ2) */
  if(vorA!=null&&auftaktSperre(vorA,`${an?'Mit':'Ohne'} Automatik läge der Trainingsauftakt dahinter.`)){if(an)delete L.auto[b];else L.auto[b]=1;if(sv===undefined)delete S.sommer;else S.sommer=sv;return;} /* Automatik legt den Auftakt anders (Prüfung JX3) */
  if(b==='aufstellung'&&!an)S.lineup=myXI();save();render();if(document.getElementById('lz-werwas'))lizenzWerWas('lz-'+b);else if(document.getElementById('lz-ansicht'))showLizenz();} /* Schalter in den Einstellungen (Prüfung HY1) */
function lizenzAllesSelbst(){const L=S.lizenz;if(!L)return;const vorA=L.auto.sommer&&S.teams?auftaktIst(myT()):null,sv=S.sommer;Object.keys(L.auto).forEach(b=>{if(frei(b))delete L.auto[b];});
  if(vorA!=null&&!L.auto.sommer)sommerAutoAus(); /* Prüfung KA3, KB2 */
  if(vorA!=null&&!L.auto.sommer&&auftaktSperre(vorA,'Die Sommerplanung bleibt deshalb bei der Automatik.')){L.auto.sommer=1;if(sv===undefined)delete S.sommer;else S.sommer=sv;} /* Prüfung JX3 */S.lineup=myXI();save();render();if(document.getElementById('lz-werwas'))lizenzWerWas('lz-alle');else showLizenz();}
function lizenzKarteZu(ansehen){if(S.lizenz)S.lizenz.karte=null;save();render();if(ansehen)showLizenz();}
// Kleine Aufgabe (K36 §8, K36d): Die Aufstiegskarte schlägt die erste offene Aufgabe der nächsten Lizenz vor, mit Ort und einem Satz, wie es geht (RLZ.aufgabenOrt).
// „Merken“ legt sie als kleine Karte ins Büro (S.lizenz.merk), bis sie erledigt ist, du sie wegklickst oder die nächste Lizenz kommt. Kein Halt, keine Wirkung auf den Aufstieg.
// Aufgaben, die einen Anlass brauchen (RLZ.ohneGelegenheit: Rote Karte, Verletzung), nur, wenn sonst keine offen ist: angehen kannst du sie nicht selbst (Prüfung FE2).
const lizenzVorschlag=()=>{const st=aufstiegStand();if(!st)return null;const offen=st.liste.filter(a=>!a.ok&&RLZ.aufgabenOrt[a.k]),og=RLZ.ohneGelegenheit||[];
  const x=offen.find(a=>!og.includes(a.k))||offen[0];return x?{k:x.k,name:x.name,wie:RLZ.aufgabenOrt[x.k][1]}:null;};
const aufgabeTab=k=>{const O=RLZ.aufgabenOrt[k];return O&&O[0]&&RLZ.bereiche[O[0]]?RLZ.bereiche[O[0]].tab:'buero';};
function lizenzMerken(k){const L=S.lizenz;if(!L)return;L.merk=k&&RLZ.aufgabenOrt[k]?k:null;save();render();}
function lizenzMerkKarte(){const L=S.lizenz;if(!L||!L.an||!L.merk||L.karte)return'';const st=aufstiegStand(),x=st&&st.liste.find(a=>a.k===L.merk);if(!x||x.ok)return'';
  return`<div class="card lzkarte"><h3>Deine Aufgabe für die ${lizenzName(st.naechste)}</h3><p>${esc(x.name)}. <span class="dim">${esc(RLZ.aufgabenOrt[x.k][1])}</span></p>
    <div class="row">${LZ_IM_SPIEL.includes(RLZ.aufgabenOrt[x.k][0])?'':`<button onclick="tab('${aufgabeTab(x.k)}')">Hingehen</button>`}<button onclick="lizenzMerken()">Nicht mehr zeigen</button></div></div>`;} /* Aufgaben im Spiel: der Satz sagt, wie; kein „Hingehen“ ins Büro (Prüfung KI16) */

// ---------- Automatik, die es vor UL nicht gab ----------
// Testspiele (K36 §5.2, K11): Der Co-Trainer plant in der Vorbereitung zwei Testspiele gegen Amateure
function testspieleAuto(d){if(S.phase!=='play'||!autoB('testspiele')||!inVorbereitung(d))return;const von=auftaktIst(myT());
  const da=(S.testspiele||[]).filter(x=>x.stand!=='abgesagt'&&x.tag>=von);if(da.length>=RLZ.testspieleAuto)return;
  const tage=testspielTage().filter(t=>inVorbereitung(t)&&!da.some(x=>Math.abs(x.tag-t)<RLZ.testspielAbstand));if(!tage.length)return;
  const t=tage[0],g=testspielGegner(t).find(x=>x.am);if(!g)return;const x=testspielAnfragen(g.id,t);if(x)stabMeldung(`Der Co-Trainer hat ein Testspiel ${mitVerein('bei',tn(g.id))} am ${datumKurz(t)} angefragt.`);}
// Sponsor (K36 §5.2): Der Verein nimmt das Angebot mit dem höchsten Grundbetrag
function sponsorAuto(){if(!S.sponsOffers||!autoB('sponsor'))return;let i=0;S.sponsOffers.forEach((o,k)=>{if(!istUmstritten(o)&&o.base>S.sponsOffers[i].base)i=k;}); /* umstrittene meidet der Verein (K24b) */const o=S.sponsOffers[i];sponsorWaehlen(i);
  stabMeldung(`Der Verein hat den Sponsorvertrag mit ${o.name} unterschrieben (${fmt(o.base)} pro Spieltag, das höchste feste Angebot).`);}
// Kredit (K36 §5.2): kein neuer Kredit, am Saisonende Tilgung aus dem Guthaben
function kreditAuto(){if(!autoB('kredit')||!(S.loan>0))return;const t=myT(),a=Math.min(S.loan,Math.max(0,t.cash));if(a<=0)return;kreditTilgen(a);stabMeldung(`Der Verein hat ${fmt(a)} Kredit getilgt.`);}

// ---------- Oberfläche ----------
// Hinweis an einer Funktion: gesperrt („Macht der Co-Trainer · frei ab der B-Lizenz“) oder in der Automatik. Leer, wenn du selbst entscheidest.
// kurz: der Satz zur Automatik steht im ⓘ, für enge Stellen (Titelzeile des Angebots, „Ausleihen“ unter der Akte; Prüfung KC1)
function lzHinweis(b,kurz){if(!S.lizenz)return'';const B=bereich(b);
  if(!frei(b))return`<p class="lz"><span class="tag">gesperrt</span> ${B.auto?`Macht ${esc(B.wer)}`:'Kommt später'} · frei ab der ${lizenzName(B.ab)}</p>`;
  if(autoB(b))return`<p class="lz${kurz?' lz-kurz':''}"><span class="tag offer">Automatik</span> Macht ${esc(B.wer)}${kurz?lvI(`Macht ${B.wer}: ${B.tut}.`):`: ${esc(B.tut)}.`} <button onclick="lizenzAuto('${b}',0)">Selbst machen</button></p>`;return'';}
// Attribut für Bedienelemente gesperrter Bereiche
const lzAus=b=>frei(b)?'':' disabled title="frei ab der '+lizenzName(bereich(b).ab)+'"';
// Schloss mit Satz nur beim Überfahren (K35c W5c11, N29): wer den Bereich bis zu welcher Lizenz übernimmt, statt eines Satzes auf der Karte
const lzSchloss=(b,was)=>{const B=bereich(b),t=B.auto?`${was||B.name} übernimmt ${B.wer||'der Co-Trainer'} bis zur ${lizenzName(B.ab)}.`:`${B.name}: frei ab der ${lizenzName(B.ab)}.`; /* ohne Automatik (Prüfung HS5); ohne Verb, viele Namen stehen in der Mehrzahl (Prüfung KD1) */return` <span class="lz-schloss" role="img" aria-label="${esc(t)}" title="${esc(t)}">🔒</span>`;};
const lzAusAlle=(...bs)=>{for(const b of bs){const x=lzAus(b);if(x)return x;}return'';};
const lzHinweisAlle=(...bs)=>{for(const b of bs){const x=lzHinweis(b);if(x)return x;}return'';};
const lizenzChip=()=>S.lizenz&&S.lizenz.an?`<button class="lzchip" onclick="showLizenz()" title="Deine Lizenz: was frei ist und was der Trainerstab macht">${lizenzName(S.lizenz.stufe)}</button>`:'';
// Aufstiegskarte im Büro (K36 §8): was neu ist, was der Trainerstab bisher getan hat, Knöpfe „Ansehen“ und „Später“
function lizenzKarte(){const L=S.lizenz;if(!L||!L.karte)return'';const n=L.karte.stufe,neu=Object.entries(RLZ.bereiche).filter(([,B])=>B.ab===n),st=aufstiegStand(),v=lizenzVorschlag();
  const seiten=Object.entries(RLZ.kacheln||{}).filter(([,a])=>a===n).map(([id])=>kwKacheln().find(k=>k.id===id)).filter(k=>k&&(!k.nurWenn||k.nurWenn())); /* Seiten nur zum Ansehen, die jetzt aufgehen (Prüfung KI13) */
  return`<div class="card lzkarte"><h2>Neue Lizenz: ${lizenzName(n)}</h2>${L.karte.geh?`<p class="lz-gehalt" data-bleibt>💰 Gehalt ${fmt(L.karte.geh[0])} → <b>${fmt(L.karte.geh[1])}</b> im Jahr</p>`:''}<p>${L.karte.wie==='nutzung'?'Du hast benutzt, was frei war. Jetzt kommt mehr dazu.':L.karte.wie==='geholt'?'Du hast die Lizenz sofort geholt.':'Die Zeit ist reif: Du hast dem Trainerstab lange genug zugesehen.'}</p>
    ${(()=>{const gr=[],tn=t=>(TABS.find(x=>x[0]===t)||[t,t])[1];neu.forEach(([,B])=>{let g=gr.find(x=>x.tab===B.tab);if(!g)gr.push(g={tab:B.tab,l:[]});g.l.push(B);}); /* nach Ansicht gruppiert, ein „Hingehen“ je Ansicht; was der Stab bisher tat, steht im ⓘ. Vorher eine Zeile je Bereich: B-Lizenz mit 21 Bereichen 1697 px hoch (10.12.2026) */
      return`${seiten.length?`<p>Neu offen: ${seiten.map(k=>`<button type="button" class="klein" onclick="lizenzKarteZu();kachelOeffnen('${k.id}')">${esc(k.name)}</button>`).join(' ')}</p>`:''}${neu.some(([,B])=>B.auto)?'<p class="dim" data-bleibt>Was mit ⓘ markiert ist, läuft bisher ohne dich, bis du selbst eingreifst. Das ⓘ sagt, wer es erledigt.</p>':''}<div class="lz-ber">${gr.map(g=>`<section class="lz-ber-g"><div class="lz-ber-k"><h4>${esc(tn(g.tab))}</h4><button type="button" class="klein" onclick="lizenzKarteZu();lzTabHin('${g.tab}')" aria-label="Hingehen: ${esc(tn(g.tab))}">Hingehen</button></div><ul>${g.l.map(B=>{const t=B.auto?`${B.name}: ${B.wer.charAt(0).toUpperCase()+B.wer.slice(1)} ${B.tut}. Das bleibt so, bis du eingreifst.`:''; /* Prüfung IV1: vorher „Bisher der Co-Trainer wählt …“ */return`<li>${esc(B.name)}${t?` <span class="erkl-i" tabindex="0" role="note" data-tip="${esc(t)}" aria-label="${esc(t)}">ⓘ</span>`:''}</li>`;}).join('')}</ul></section>`).join('')}</div>`;})()}
    ${st?`<p class="dim" data-bleibt>Nächste Lizenz: ${lizenzName(st.naechste)}. Dafür: ${st.liste.map(x=>esc(x.name)).join(' · ')} (${st.A.noetig} davon).</p>`:'<p class="dim">Das war die letzte Lizenz. Alles ist frei.</p>'}
    <div class="lz-fuss">${v?`<p>Für den Anfang: <b>${esc(v.name)}</b>. <span class="dim">${esc(v.wie)}</span> ${L.merk===v.k?'<span class="tag good">gemerkt</span>':`<button onclick="lizenzMerken('${v.k}')">Merken</button>`}</p>`:''}
    <div class="row zg-knoepfe"><button type="button" class="ev-spaeter-eigen" onclick="lizenzKarteZu()">Später</button><button class="go" onclick="lizenzKarteZu(1)">Ansehen</button></div></div></div>`;} /* Vorschlag und Knöpfe in einer Zeile (10.12.2026) */
// Hauptquest statt Lizenzliste (K35d W5d5 Teil 1, N60, 3.12.2026, popolupo, vorläufig): Titel „Weg zur C-Lizenz“, die Aufgaben als Bildkarten mit Haken und „Hingehen“,
// Pflichtspiele als Balken, die Belohnung (was die Lizenz freischaltet) als Bilder. Die Tabelle aller Bereiche mit den Automatik-Schaltern steht unter „Über das Spiel“ (lizenzTabelle).
// Nebenquests, Gehalt und Privatleben kommen nach dem Konzept (W5d5 Teil 2).
// Aufgaben, die nur im Live-Spiel gehen: kein „Hingehen“, sondern der Satz, wie es geht (Test 6: „hingehen macht nur bedingt Sinn bei manchen Teilzielen“)
const LZ_IM_SPIEL=['live','wechsel','zurufe'];
// Hingehen zu einer Ansicht über ihre Kachel, damit „Neu!“ verschwindet (Prüfung KI17)
function lzTabHin(t){const k=typeof kwKacheln==='function'?kwKacheln().find(x=>x.tab===t&&!x.anker):null;if(k&&!kwSperre(k))kachelOeffnen(k.id);else tab(t);}
function lizenzHingehen(k){closeOv();tab(aufgabeTab(k));}
// „Wer was macht“ als eigenes Fenster (Test 6: vorher landete man mitten in den Einstellungen und musste viel scrollen). fokus: data-f des Knopfs nach dem Umschalten
function lizenzWerWas(fokus){ov(`<div id="lz-werwas"><div class="phead"><h2>Wer was macht</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>
  <p class="dim" data-bleibt>Was du noch nicht machen darfst, erledigt der Trainerstab. Freie Bereiche kannst du ihm geben oder selbst machen.</p>${lizenzTabelle()}
  <div class="row"><button type="button" onclick="showLizenz()">‹ Zurück zur Lizenz</button></div></div>`);if(fokus){const b=document.querySelector(`#lz-werwas [data-f="${fokus}"]`)||document.querySelector('#lz-werwas [data-f]');if(b)b.focus();}} /* Knopf weg (nach „Alles Freie selbst machen“): der erste Schalter statt ✕ (Prüfung JB4) */
function lizenzTabelle(){const L=S&&S.lizenz;if(!L)return'';const gruppen=RLZ.namen.map((n,i)=>[i+1,Object.entries(RLZ.bereiche).filter(([,B])=>B.ab===i+1)]);
  const zeile=([b,B])=>{const f=frei(b),a=autoB(b);return`<tr><td>${esc(B.name)}</td><td>${!f?`<span class="tag">gesperrt</span>${B.auto?' macht '+esc(B.wer):''}`:a?`<span class="tag offer">Automatik</span> ${esc(B.wer)}`:'<span class="tag good">du</span>'}</td><td>${f&&B.auto?`<button data-f="lz-${b}" onclick="lizenzAuto('${b}',${a?0:1})" aria-label="${esc(B.name)}: ${a?'selbst machen':'dem Trainerstab geben'}" title="${a?'Selbst machen':'Dem Trainerstab geben'}">${a?'Selbst':'Abgeben'}</button>`:''}</td></tr>`;};
  return`<div class="lz-tabelle" id="lz-tabelle"><div class="lz-grs">${gruppen.map(([n,l])=>l.length?(L.an&&n>L.stufe?`<h4>${lizenzName(n)} <span class="dim">(noch gesperrt)</span></h4><ul class="lz-chips">${l.map(([,B])=>`<li>${esc(B.name)}${B.auto?` <small>(${esc(B.wer)})</small>`:''}</li>`).join('')}</ul>`: /* gesperrte Stufen kurz als Liste (Test 6: zu viel Scrollen) */
    `<h4>${lizenzName(n)}</h4>${l.some(([,B])=>B.auto)?`<div class="tw"><table><tbody>${l.filter(([,B])=>B.auto).map(zeile).join('')}</tbody></table></div>`:''}${l.some(([,B])=>!B.auto)?`<p class="lz-selbst">Machst du selbst:</p><ul class="lz-chips">${l.filter(([,B])=>!B.auto).map(([,B])=>`<li>${esc(B.name)}</li>`).join('')}</ul>`:''}`) /* ohne Automatik nur als kurze Liste (Test 6, auch ohne Lernstufen kurz) */:'').join('')}</div>
    ${Object.keys(L.auto).some(b=>frei(b))?`<div class="row"><button data-f="lz-alle" onclick="lizenzAllesSelbst()">Alles Freie selbst machen</button></div>`:''}</div>`;}
function showLizenz(){if(S&&S.tour)S.tour.lz=1; /* Tour Schritt 5: zählt nach dem Schließen (Prüfung IA3) */const L=S.lizenz;if(!L){ov(`<div class="phead"><h2>Lernstufen</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div><p>Dieser Spielstand hat keine Lernstufen. Alles ist frei.</p>${nqListe()}`);return;}
  const st=aufstiegStand();
  const verlauf=L.verlauf.length?`<p class="dim lz-verlauf" data-bleibt>Bisher: ${L.verlauf.map(v=>`${v.wie==='aus'?'Lernstufen abgeschaltet':lizenzName(v.stufe)} (Saison ${v.s}/${String((v.s+1)%100).padStart(2,'0')})`).join(' · ')}.</p>`:'';
  if(!st){ov(`<div id="lz-ansicht"><div class="phead"><h2>${L.an?'Alle Lizenzen geschafft':'Lernstufen aus'}</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>
    <div class="card zg-erg"><span class="zg-hand" aria-hidden="true">${L.an?'🏆':'🔓'}</span><p class="zg-ziel">${L.an?'Pro-Lizenz: Alles ist frei.':'Alles ist frei. Du entscheidest alles selbst.'}</p></div>${nqListe()}<div class="row"><button type="button" onclick="lizenzWerWas()">Wer was macht ›</button></div>${verlauf}</div>`);return;}
  const max=Math.max(st.A.spiele,1),neu=[...Object.entries(RLZ.kacheln||{}).filter(([,a])=>a===st.naechste).map(([id])=>[id,{name:(kwKacheln().find(k=>k.id===id)||{name:id}).name}]),...Object.entries(RLZ.bereiche).filter(([,B])=>B.ab===st.naechste)]; /* dazu die Kacheln, die erst mit dieser Lizenz aufgehen (K35e R10) */
  const karte=x=>`<div class="qs-k${x.ok?' ok':''}"><span class="qs-sym" aria-hidden="true">${(typeof AUFGABE_ICON!=='undefined'&&AUFGABE_ICON[x.k])||'⭐'}</span><b>${esc(x.name)}</b>${x.ok?`<span class="qs-haken">✓ ${x.ohne?'zählt':'geschafft'}</span>`:RLZ.aufgabenOrt[x.k]?(LZ_IM_SPIEL.includes(RLZ.aufgabenOrt[x.k][0])?`<small class="qs-wie">${esc(RLZ.aufgabenOrt[x.k][1])}</small>`:`<button type="button" onclick="lizenzHingehen('${x.k}')" aria-label="Hingehen: ${esc(x.name)}">Hingehen ›</button>`):''}</div>`;
  ov(`<div id="lz-ansicht"><div class="phead"><h2>Hauptquest: Weg zur ${lizenzName(st.naechste)}</h2><button class="x" onclick="closeOv()" aria-label="Schließen">✕</button></div>
    <div class="card qs"><p class="qs-zahl" data-bleibt><b>${Math.min(st.erledigt,st.A.noetig)} von ${st.A.noetig}</b> Schritten${st.A.noetig<st.liste.length?` (aus ${st.liste.length})`:''}</p><div class="qs-schritte">${st.liste.map(karte).join('')}</div>${st.aufgabenOk&&!st.reif?`<p class="qs-fehlt" data-bleibt><b>Aufgaben geschafft.</b> ${!st.mindest&&!st.ab?`Jetzt fehlen noch ${nWort(st.A.spiele-st.spiele,'Pflichtspiel','Pflichtspiele')}, und die ${esc(lizenzName(st.naechste))} kommt ${esc(st.abText)}.`:!st.mindest?`Jetzt fehlen nur noch ${nWort(st.A.spiele-st.spiele,'Pflichtspiel','Pflichtspiele')}, dann kommt die ${esc(lizenzName(st.naechste))}.`:`Die ${esc(lizenzName(st.naechste))} kommt ${esc(st.abText)}.`}</p>`:''}
      <div class="qs-spiele"><span>⚽ Pflichtspiele</span><i class="ba-balken" role="img" aria-label="${Math.min(st.spiele,max)} von ${max} Pflichtspielen"><i style="width:${Math.round(100*Math.min(st.spiele,max)/max)}%"></i></i><b>${Math.min(st.spiele,max)} / ${max}</b></div>
      ${neu.length?`<div class="qs-belohnung"><h3><span aria-hidden="true">🔓</span> Belohnung</h3><ul class="qs-lohn">${neu.map(([,B])=>`<li><span>${esc(B.name)}</span></li>`).join(' ')}</ul></div>`:''}
      <p class="dim">${st.abText?st.abText.charAt(0).toUpperCase()+st.abText.slice(1)+'. ':''}Spätestens kommt die Lizenz ${st.spaetText}.</p></div>${nqListe()}
    <div class="row"><button type="button" onclick="lizenzWerWas()">Wer was macht ›</button><button type="button" onclick="lizenzAbschaltenFragen()">Lernstufen abschalten …</button></div>${verlauf}</div>`);}
