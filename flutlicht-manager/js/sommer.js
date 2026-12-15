// Sommerpause und Vorbereitung (K12a): Urlaub je Verein nach dem letzten eigenen Pflichtspiel, Laufplan bis zum Trainingsauftakt,
// Saisonbelastung als verdeckter Wert, Leistungstest beim Auftakt, Springen im Sommer bis zum nächsten echten Halt.

// Trainingsauftakt deines Vereins: Standard aus dem Kalender, früher oder später nach deiner Wahl (K12a §4.1). Computer-Vereine nehmen den Standard.
// Frühestens Tag 1 (2. Juli): „eine Woche früher“ lag sonst in manchen Jahren vor der Saison oder auf Tag 0 und kam nie (Prüfung JS1)
const auftaktTag=t=>Math.max(1,S.plan.trainingsauftakt+(t&&t.id===S.my&&S.sommer&&!autoB('sommer')?S.sommer.versatz||0:0));
// Tatsächlicher Auftakt dieser Saison: schon erfolgt (auftaktAm), sonst geplant. Läuft der Urlaub über den Termin, der Tag, an dem er endet.
// Für Anzeigen, Halte, Urlaub und Vorbereitung; auftaktTag bleibt der Plan (Prüfung JT1, JT4)
function auftaktIst(t){if(t&&t.auftaktAm&&t.auftaktAm.s===S.season)return t.auftaktAm.d;const a=auftaktTag(t);if(!t||S.phase!=='play'||S.tag>=S.plan.ende-RSO.endphase)return a;
  return t.urlaub>0?Math.max(a,urlaubEndeTag(t)):a;}
// Tag (dieser Saison), an dem der laufende Urlaub endet. Absolut gemerkt, gilt also auch vor sommerTag des Tages (Prüfung JU2); alte Stände rechnen ab heute
const urlaubEndeTag=t=>t&&t.urlaub>0?(t.urlaubEnde!=null?t.urlaubEnde-absTag(0):S.tag+t.urlaub):null;
// Wochen des laufenden Urlaubs, sonst die Wahl (Sommerkarte und Checkliste; Prüfung JW5)
const urlaubWochenIst=t=>t&&t.urlaub>0&&t.urlaubGesamt?Math.round(t.urlaubGesamt/7):urlaubWochen(t);
// Urlaub oder Laufplan an Tag d, gleich in der Wochenleiste im Büro und in der Trainingsvorschau (Prüfung HR4, HS4, JW9)
const urlaubArt=(t,d)=>{if((t.urlaub>0&&d<S.tag+t.urlaub)||(t.urlaubAb!=null&&!t.urlaubFertig&&!(t.urlaub>0)&&d>=t.urlaubAb))return'Urlaub';
  const nach=t.urlaub>0||t.urlaubFertig;if(imUrlaub()&&d<auftaktIst(t))return nach?'Laufplan':'Urlaub';return nach&&d>=S.plan.ende-RSO.endphase?'Laufplan':'';}; /* nach dem Urlaub bis zum Auftakt Laufplan wie auf der Sommerkarte, auch im Juli (Prüfung JX7) */
// Schon angesetzte Testspiele und Trainingslager vor dem Auftakt: Dahinter lässt sich der Auftakt nicht verlegen, sonst liefen sie im Urlaub (Prüfung JW3)
function auftaktKonflikt(){if(S.phase!=='play')return'';const a=auftaktIst(myT()),ts=(S.testspiele||[]).find(x=>x.stand!=='abgesagt'&&x.tag>S.tag&&x.tag<a),lg=(S.lager||[]).find(x=>x.saison===S.season&&x.bis>S.tag&&x.von<a);
  return ts?`Am ${datumKurz(ts.tag)} ist ein Testspiel angesetzt`:lg?`Ab ${datumKurz(Math.max(lg.von,S.tag+1))} ist ein Trainingslager gebucht`:'';}
// Sperre nach einer Änderung (Urlaub, Auftakt, Automatik): nur wenn der Auftakt dadurch später liegt als vorher und dann ein Termin davor läge.
// Früher oder kürzer geht immer, auch wenn schon ein Konflikt besteht (Prüfung JX1, JX3). Absagen kannst du Testspiele und Lager nicht, also nennt der Satz nur die Grenze.
function auftaktSperre(vorher,satz){const k=S.teams&&auftaktIst(myT())>vorher?auftaktKonflikt():'';if(k)toast(`${k}. ${satz}`);return!!k;}
// Spielstände von vor Prüfung JS kennen auftaktAm nicht: einmal beim Laden nachtragen, still (Prüfung JU1, JU3, JU4).
// Nur ohne Marke S.auftaktNeu (neue Spiele und umgestellte Stände haben sie), sonst träfe es auch die erste Saison eines neuen Spiels (Prüfung JV1).
// Hing ein Verein fest (Urlaub fertig nach dem Termin, im Sommer ohne angesetzten Urlaub; JS1), kommt der Auftakt still; der Saisonend-Urlaub kann dann beginnen (JV3).
// War der Auftakt schon, wird er eingetragen, vor einem später verlegten Termin auf Tag 0 (JV4). Ein offener Saisonend-Urlaub (urlaubAb ohne „fertig“) bleibt (JV2).
function auftaktUmstellen(){if(S&&S.sommer&&typeof S.sommer==='object'&&!Object.keys(S.sommer).length)delete S.sommer; /* leere Sommerwahl aus Ständen von f562d4a: die Vorbereitung hielt den Punkt für erledigt (Prüfung KC3) */
  if(!S||!S.teams||S.auftaktNeu)return;const p=S.phase==='play';
  S.teams.forEach(t=>{if(t.auftaktAm||!aktiv(t)||t.urlaub>0||(t.urlaubAb!=null&&!t.urlaubFertig))return;const a=auftaktTag(t);
    if(t.urlaubFertig){if(p?S.tag>=a:t.urlaubAb==null){sommerAuftakt(t,a);if(S.phase==='sommer')sommerTag(t,null,S.tag);}}else if(p)sommerAuftakt(t,S.tag>=a?a:0);}); /* Sommerpause: Urlaub gleich beginnen, am letzten Tag käme er sonst nicht mehr (Prüfung JW6) */
  S.auftaktNeu=1;}
// Urlaubswahl deines Vereins (Wochen) mit Vorschlag des Co-Trainers nach der Saisonbelastung der Stammspieler
const urlaubWochen=t=>t&&t.id===S.my&&S.sommer&&S.sommer.urlaub&&!autoB('sommer')?S.sommer.urlaub:RSO.urlaubStandard;
function urlaubVorschlag(tid){const sq=squad(tid).sort((a,b)=>(b.sb||0)-(a.sb||0)).slice(0,14),m=sq.length?sq.reduce((a,p)=>a+(p.sb||0),0)/sq.length:0;
  return{wochen:m>=RSO.vorschlag[1]?4:m>=RSO.vorschlag[0]?3:2,belastung:Math.round(m)};}
// Status eines Vereins: 'urlaub', 'laufplan' oder '' (Training oder Spielbetrieb)
function sommerStatus(t){if(!t)return'';if(t.urlaub>0)return'urlaub';if(t.urlaubFertig&&(S.phase!=='play'||S.tag<auftaktIst(t)||S.tag>=S.plan.ende-RSO.endphase))return'laufplan';return'';}
// Täglich je Verein: Urlaub beginnt zwei Tage nach dem letzten eigenen Pflichtspiel der Saison, läuft herunter, danach Laufplan bis zum Auftakt
function sommerTag(t,a,d){if(t.urlaub>0){t.urlaub--;if(t.urlaub===0)t.urlaubFertig=true;return;}
  if(!t.urlaubFertig&&t.urlaubAb==null&&(S.phase==='sommer'||saisonFertig(t,a,d))){t.urlaubAb=S.phase==='sommer'?d:d+RSO.urlaubBeginnNach;}
  if(t.urlaubAb!=null&&!(t.urlaub>0)&&!t.urlaubFertig&&(S.phase!=='play'||d>=t.urlaubAb)){t.urlaub=urlaubWochen(t)*7;t.urlaubGesamt=t.urlaub;t.urlaubEnde=absTag(d)+t.urlaub;
    squad(t.id).forEach(p=>{p.koVor=p.ko;});kabineUrlaub(t,urlaubWochen(t));if(t.id===S.my)news(`Die Mannschaft geht in den Urlaub (${urlaubWochen(t)} Wochen).`);}}
// Keine Pflichtspiele mehr in dieser Saison: nur in den letzten Wochen der Saison, ohne Spiel in Sicht und nach dem letzten bekannten Spieltag (Pokal und Relegation eingeschlossen)
let LETZTER={key:null,m:null};
function letzterSpieltag(d){const key=S.season+'/'+d;if(LETZTER.key===key&&LETZTER.n===STAND_NR)return LETZTER.m;const m=new Map();for(let x=S.plan.ende;x>=S.plan.ende-RSO.endphase;x--)spielendeAm(x).forEach(id=>{if(!m.has(id))m.set(id,x);});LETZTER={key,n:STAND_NR,m};return m;}
function saisonFertig(t,a,d){if(S.phase!=='play'||d<S.plan.ende-RSO.endphase||(a&&(a.next!=null||a.heute)))return false;const l=letzterSpieltag(d).get(t.id);return l==null||l<d;}
// Laufplan (K12a §4): Spieler halten sich selbst fit, höchstens bis zum Stand vor dem Urlaub. Partylöwen lassen weiter nach.
function laufplanTag(p){const L=RSO.laufplan;if(hatEig(p,'partyloewe')){p.ko=Math.max(0,p.ko+L.partyloewe);return;}
  if(p.koVor!=null&&p.ko<p.koVor)p.ko=Math.min(p.koVor,p.ko+L.proTag*profi(p)/L.profiTeiler);}
// Neue Saison: Urlaubszustand für alle zurücksetzen, die schon fertig sind (der Zähler läuft weiter, falls jemand noch im Urlaub ist)
function sommerNeueSaison(){S.teams.forEach(t=>{if(t.urlaub>0)return;if(!t.urlaubFertig&&t.urlaubAb==null)return;t.urlaubAb=null;});}
// Nach dem Auftakt: Merker zurücksetzen, damit der nächste Sommer neu beginnt
function sommerAuftakt(t,d){t.urlaubFertig=false;t.urlaubAb=null;if(d!=null)t.auftaktAm={s:S.season,d};}
// Leistungstest (K12a §5.2) am zweiten Tag nach dem Auftakt: genaue Kondition, Auffällige
function leistungstest(){const sq=squad(S.my).filter(p=>p.inj<=0&&!beiNationalteam(p)); /* FQ3: wer noch beim Turnier ist, fehlt beim Test */if(!sq.length)return;const m=sq.reduce((a,p)=>a+p.ko,0)/sq.length,T=RSO.leistungstest;
  const dick=sq.filter(p=>p.ko<=m-T.uebergewichtAb).sort((a,b)=>a.ko-b.ko).slice(0,T.meldungenMax),top=sq.filter(p=>p.koVor!=null&&p.ko>p.koVor+0.5).sort((a,b)=>(b.ko-b.koVor)-(a.ko-a.koVor)).slice(0,T.meldungenMax);
  S.lt={s:S.season,tid:S.my,tag:S.tag,ids:dick.map(p=>p.id)}; /* für die Karte „Übergewicht“ (K12c, Prüfung ED5) */
  news(`Leistungstest: Kondition im Schnitt ${Math.round(m)}.${dick.length?` Mit Übergewicht aus dem Urlaub: ${dick.map(p=>`${p.n} (${Math.round(p.ko)})`).join(', ')}.`:''}${top.length?` Im Urlaub durchgezogen: ${top.map(p=>`${p.n} (${Math.round(p.ko)})`).join(', ')}.`:''}`,dick.length?'bad':'');}
// Sommerkarte (Training und Saisonbilanz): Urlaubslänge und Trainingsauftakt wählen
function sommerKarte(){const t=myT(),st=sommerStatus(t),v=urlaubVorschlag(S.my),w=urlaubWochenIst(t),vs=autoB('sommer')?0:(S.sommer&&S.sommer.versatz)||0; /* Automatik: Standard (Prüfung JU6) */
  const lage=st==='urlaub'?`Die Mannschaft ist im Urlaub, noch ${nWort(t.urlaub,'Tag','Tage')}.`:st==='laufplan'?`Laufplan bis zum Trainingsauftakt.`:'Der Urlaub beginnt zwei Tage nach dem letzten Pflichtspiel der Saison.';
  return`<div class="card"><h2>Sommerpause</h2><p>${lage}</p>${lzHinweis('sommer')}<p class="dim">Co-Trainer: ${v.wochen} Wochen (Saisonbelastung der Stammspieler ${v.belastung}). Langer Urlaub baut die Belastung ab, kostet aber Kondition. Viel eingesetzte Spieler brauchen ihn.</p>
    <p class="dim" style="margin-top:8px">Trainingsauftakt: früher heißt längere Vorbereitung, später mehr Zeit für den Laufplan.</p>
    <div class="so-wahl"><div class="row">${RSO.urlaubWochen.map(x=>`<button class="wahl ${x===w?'on':''}" aria-pressed="${x===w}" onclick="setUrlaub(${x})"${lzAus('sommer')}>${x} Wochen Urlaub</button>`).join('')}</div>
    <div class="row">${RSO.auftaktVersatz.map(x=>`<button class="wahl ${x===vs?'on':''}" aria-pressed="${x===vs}" onclick="setAuftakt(${x})"${lzAus('sommer')}>${x<0?'früher':x>0?'später':'Standard'}, ${auftaktDatum(t,x)}</button>`).join('')}</div></div></div>`;} /* Urlaub und Auftakt nebeneinander, wenn Platz ist (Saisonbilanz bei 1280x720 mit 125 %) */
// Datum des Auftakts bei Verschiebung x: diese Saison, solange er noch nicht war, sonst die nächste (Prüfung JT5)
function auftaktDatum(t,x){const n=S.phase!=='play'||!!(t&&t.auftaktAm&&t.auftaktAm.s===S.season),P=n?planFuer(S.season+1).trainingsauftakt:S.plan.trainingsauftakt,o=n?tageDerSaison():0,u=urlaubEndeTag(t)!=null?urlaubEndeTag(t):n&&t&&!t.urlaubFertig&&!(t.urlaub>0)&&(t.urlaubAb!=null||S.phase!=='play')?Math.max(t.urlaubAb!=null?t.urlaubAb:0,S.tag+1)+urlaubWochen(t)*7:null; /* Urlaub angesetzt, noch nicht begonnen (Prüfung JW8) */
  return datumKurz(o+Math.max(1,P+x,u!=null?u-o:1));} /* läuft der Urlaub länger, kommt der Auftakt erst danach (Prüfung JU6) */
// Saisonbelastung (K12a §3.1): bremst ab 50 die Erholung und erhöht das Verletzungsrisiko
const belastungErholung=p=>1-RSO.belastung.erholung*Math.max(0,(p.sb||0)-RSO.belastung.ab);
const belastungRisiko=p=>1+RSO.belastung.risiko*Math.max(0,(p.sb||0)-RSO.belastung.ab);
// Springen ohne 7-Tage-Grenze in Urlaub und Laufplan deines Vereins (K12a §4.2, vorläufig): Halte gibt es weiter bei Fristen, Saisonwechsel und Auftakt
const sommerSprung=()=>S.phase==='sommer'||(S.phase==='play'&&!!sommerStatus(myT()));
