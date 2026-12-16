// Saisonvorbereitung (K12b §5, U14): Liste „Vor dem Saisonstart“ im Büro, Erinnerung höchstens einmal je Woche, Saisoneröffnung mit Einnahme und Mannschaftsfoto für alle Vereine.
// Im Spielstand: S.vb = {er: absoluter Tag der letzten Erinnerung}, am Verein t.eroe = Saison der letzten Saisoneröffnung, Mannschaftsfotos in S.stat.foto (K34).
// Zufall nur für den Regen, im eigenen Strom 'eroeffnung' je Verein und Saison.

// Erster Pflichtspieltag eines Vereins: erstes Ligaspiel, erste Pokalrunde (wenn dabei), Supercup
function ersterPflichttag(tid){const t=S.teams[tid];if(!t||!S.plan)return null;let d=Infinity;const fx=S.fx&&S.fx[t.lg];
  if(fx)for(let k=0;k<fx.length&&d===Infinity;k++){const i=fx[k].findIndex(f=>f[0]===tid||f[1]===tid);if(i>=0)d=S.plan.zeit[t.lg][k][i][0];}
  const c=S.cup,P=S.plan.pokal&&S.plan.pokal[0];if(c&&P&&((c.hist[0]||[]).some(m=>m[0]===tid||m[1]===tid)||(!c.hist.length&&c.alive.includes(tid))))d=Math.min(d,P[0]+(pokalSpaetIst(0,tid)?1:0)); /* zweiter Tag der 1. Runde (K13l, Prüfung GT) */
  const sc=S.supercup;if(sc&&(sc.h===tid||sc.a===tid))d=Math.min(d,sc.tag);
  return d===Infinity?null:d;}
// Saisoneröffnung: letzter Samstag vor dem ersten Pflichtspiel. Je Saison einmal berechnet (Zwischenspeicher, nicht im Spielstand).
let VB_TAGE={k:'',m:null};
function eroeffnungTag(tid){const k=STAND_NR+'/'+S.seed+'/'+S.season;if(VB_TAGE.k!==k)VB_TAGE={k,m:new Map()};const m=VB_TAGE.m;
  if(!m.has(tid)){const d=ersterPflichttag(tid);let x=d==null?null:d-1;if(x!=null)while(wochentag(x)!==6)x--;m.set(tid,x);}return m.get(tid);}
// Täglich (ablauf.js taeglichLauf): Saisoneröffnung aller Vereine an ihrem Tag
function vorbereitungTag(d){if(S.phase!=='play')return;S.teams.forEach(t=>{if(!aktiv(t)||t.eroe===S.season||eroeffnungTag(t.id)!==d)return;t.eroe=S.season;mitStrom(strom('eroeffnung',S.season,t.id),()=>eroeffnung(t,d));});}
function eroeffnung(t,d){const E=RVB.eroeffnung,regen=R()<E.regen.chance,betrag=Math.round(t.rep*E.jeAnsehen*(regen?E.regen.faktor:1)/1000)*1000;
  fanAnlass(t,'fanU',RFS.umfeld.eroeffnung); // Fanstimmung +3 (K27 §5.4b, U16)
  if(t.id!==S.my){t.cash+=betrag;return;}
  money('Saisoneröffnung',betrag);mannschaftsfoto(t,d);
  news(`Saisoneröffnung: ${mitVerein('Nom',t.name)} stellt die Mannschaft vor${regen?', im Regen, aber die Fans bleiben bis zum Schluss':''}. Einnahmen ${fmt(betrag)}. Das Mannschaftsfoto ist gemacht.`,'good');}
const POS_FOLGE={TW:0,AB:1,MF:2,ST:3};
function mannschaftsfoto(t,d){const st=statS(),l=st.foto||(st.foto=[]),sq=squad(t.id).sort((a,b)=>POS_FOLGE[a.pos]-POS_FOLGE[b.pos]||b.str-a.str);
  l.push({s:S.season,tid:t.id,tag:d,ids:sq.map(p=>p.id),n:sq.map(p=>p.n)});if(l.length>RVB.fotos)l.splice(0,l.length-RVB.fotos);}
// Neuzugang nach dem Foto (taktik.js neuzugang): kleine Meldung, einmal je Spieler (K12b §8)
function fotoNachzuegler(p){const l=S.stat&&S.stat.foto,f=l&&l[l.length-1];if(!f||f.s!==S.season||f.tid!==S.my||S.tag<f.tag||S.tag-f.tag>RVB.fotoNachTage||f.ids.includes(p.id)||(f.nach||[]).includes(p.id))return;
  (f.nach=f.nach||[]).push(p.id);news(`${p.n} fehlt auf dem Mannschaftsfoto. Für die Autogrammkarten wird er nachträglich ins Foto gesetzt.`);}

// ---------- Liste „Vor dem Saisonstart“ (K12b §5.1) ----------
function vorbereitungAktiv(){if(S.phase!=='play'||!S.plan)return false;const d=ersterPflichttag(S.my);return d!=null&&S.tag<=d&&(S.gespielt==null||S.gespielt<d);}
// Punkte: zust 'ja' (erledigt), 'auto' (erledigt der Trainerstab, der Verein oder der Standard), 'offen'
function vorbereitungPunkte(){const t=myT(),P=[],Z=(k,name,zust,text,tab,b)=>P.push({k,name,zust,text,tab,b}),a=b=>autoB(b);
  const auft=auftaktIst(t);Z('sommer','Urlaub und Trainingsauftakt',a('sommer')?'auto':S.sommer?'ja':S.tag>=auft?'auto':'offen',`${urlaubWochenIst(t)} Wochen Urlaub, Trainingsauftakt am ${datumMittel(auft)}`,'training','sommer');
  Z('sponsor','Werbeverträge',!S.sponsOffers&&!werbungAusstehend()?'ja':a('sponsor')?'auto':'offen',S.spons&&!werbungAusstehend()?`${S.spons.name}${Object.values(S.werbung||{}).map(w=>', '+w.name).join('')}.`:!S.sponsOffers?`Trikotbrust: ${S.spons?S.spons.name:'–'}. Für Ausrüster und Ärmel liegen Angebote vor.`:`${(S.sponsOffers||[]).length} Angebote liegen vor. Ohne Wahl nimmt der Vorstand vor dem ersten Pflichtspiel das erste.`,'sponsoren','sponsor');
  const tr=S.mk&&S.mk.s===S.season?S.mk.trikot:null;Z('trikot','Trikotvorstellung',tr?'ja':a('marketing')?'auto':'offen',tr?`${TRIKOT_NAME[tr.d]}.`:'Noch kein Trikot gewählt. Ohne Wahl nimmt der Verein vor dem ersten Pflichtspiel das klassische.','sponsoren','marketing'); /* Marketing bei den Sponsoren seit K35c W5c13 (Prüfung HQ4) */ // K25 §5.4, K25a
  {const D=RFS.dauerkarten,dk=dkStand(),pct=x=>Math.round(x*100)+' %'; // K27b: Rabatt vor dem Verkauf beim ersten Ligaheimspiel (28.11.), ohne Wahl gilt der Standard, darum nie offen
    Z('dauerkarten','Dauerkarten',dk&&dk.r!=null?'ja':'auto',dk&&dk.n!=null?`${de(dk.n)} verkauft mit ${pct(dk.r)} Rabatt.`:dk&&dk.r!=null?`${pct(dk.r)} Rabatt gewählt, verkauft wird beim ersten Ligaheimspiel.`:`Ohne Wahl gilt der Standard von ${pct(D.rabatt)} Rabatt, verkauft wird beim ersten Ligaheimspiel (Finanzen, Eintrittspreis).`,'finanzen','preise');}
  const ts=(S.testspiele||[]).filter(x=>x.stand!=='abgesagt'),lager=(S.lager||[]).some(l=>l.saison===S.season); // Stand: angefragt, zugesagt, abgesagt, gespielt (js/testspiele.js)
  Z('testspiele','Testspiele und Trainingslager',ts.length?'ja':a('testspiele')?'auto':'offen',ts.length?`${ts.length} Testspiel${ts.length===1?'':'e'} geplant oder gespielt${lager?', Trainingslager gebucht':''}.`:'Noch kein Testspiel geplant.','training','testspiele');
  const soll=RS.kaderSoll,sq=squad(S.my),fehlt=Object.keys(soll).map(pos=>[pos,soll[pos]-sq.filter(p=>p.pos===pos).length]).filter(x=>x[1]>0);
  Z('kader','Kaderplanung',!fehlt.length?'ja':a('transfers')?'auto':'offen',fehlt.length?`Es ${fehlt.reduce((s,[,n])=>s+n,0)===1?'fehlt':'fehlen'} ${fehlt.map(([pos,n])=>`${n} ${pos}`).join(', ')} (Sollstärke ${Object.entries(soll).map(([pos,n])=>`${n} ${pos}`).join(', ')}).`:`${sq.length} Spieler, alle Positionen besetzt.`,'transfer','transfers');
  const kap=PIX.get(t.kap);Z('kapitaen','Kapitän',kap&&kap.team===S.my?(t.kapAuto?'auto':'ja'):a('kapitaen')?'auto':'offen',kap&&kap.team===S.my?`${kap.n}${t.kapAuto?' (vom Co-Trainer bestimmt)':''}.`:'Noch kein Kapitän.','kabine','kapitaen');
  {const z=meinZg();Z('ziel','Saisonziel und Zielgespräch',z&&z.fertig?'ja':'auto',`${zielPlatz(S.target)} (Saisonziel). ${zgOffen()?'Das Zielgespräch läuft (Fenster „Zielgespräch“, auch in der Post). Ohne Entscheidung gilt der Vorschlag.':z&&z.stufe?`Verhandelt, der Vorschlag war: ${targetText(t.lg,z.vorschlag)}.`:'Vorschlag des Vorstands.'}`,'buero','zielgespraech');} // K28 §5.2, U12e
  const et=eroeffnungTag(S.my),f=S.stat&&S.stat.foto&&S.stat.foto.find(x=>x.s===S.season&&x.tid===S.my);
  Z('eroeffnung','Saisoneröffnung und Mannschaftsfoto',f?'ja':'auto',f?'Erledigt, das Foto steht in der Statistik.':et!=null?`Am ${datumMittel(et)}, läuft von selbst.`:'Termin steht noch nicht fest.','buero',null);
  return P;}
const VB_ZUST={ja:'erledigt',auto:'',offen:'offen'};
function vorbereitungKarte(){if(!vorbereitungAktiv())return'';const P=vorbereitungPunkte(),offen=P.filter(x=>x.zust==='offen').length,d=ersterPflichttag(S.my);
  const wer=x=>{if(!x.b)return'läuft von selbst';const B=RLZ.bereiche[x.b];return B&&B.auto?`erledigt ${B.wer}`:'Standard';};
  const teil=s=>{s=s||'';const m=/^(.*?[a-zäöüß)“])\.\s+(?=[A-ZÄÖÜ„])([\s\S]+)$/.exec(s);return m?[m[1],m[2]]:[s.replace(/([a-zäöüß)“])\.$/,'$1'),''];}; /* Status sichtbar, Erklärung im ⓘ (K35d W5d12); geteilt nur nach einem Satzende vor einem Großbuchstaben, Daten wie „6. Juli“ oder „Aug.“ bleiben ganz (Prüfung HZ1) */
  const ti=s=>s?` <span class="erkl-i" tabindex="0" role="note" data-tip="${esc(s)}" aria-label="${esc(s)}">ⓘ</span>`:'';
  const L=P.filter(x=>x.zust==='offen');if(!L.length)return''; /* nur was du tun kannst; was Verein oder Co-Trainer erledigen, steht nicht da (Test 5 N138) */
  return`<div class="card vb-offen"><h3>Vor dem Saisonstart ${ti(`Erstes Pflichtspiel ${datumMittel(d)} Nichts davon ist Pflicht, ohne deine Wahl gilt der Standard.`)}</h3>
    <div class="vb-liste">${L.map(x=>{const[a]=teil(x.text);return`<button type="button" class="vb-punkt" onclick="${x.k==='testspiele'?"kachelOeffnen('testspiele')":`tab('${x.tab}')`}"><b>${esc(x.name)}</b><span class="dim">${esc(a)}</span><span class="vb-pfeil" aria-hidden="true">▶</span></button>`;}).join('')}</div></div>`;}
// Erinnerung vor „Tag beenden“ (kalender.js erinnerungen): höchstens einmal je erinnerungTage, nur bei offenen Punkten
function vorbereitungErinnerung(){if(!vorbereitungAktiv())return null;const P=vorbereitungPunkte().filter(x=>x.zust==='offen');if(!P.length)return null;
  const heute=absTag(S.tag),vb=S.vb||(S.vb={});if(vb.er!=null&&heute-vb.er<RVB.erinnerungTage)return null;vb.er=heute;
  return{art:'vorbereitung',text:`Vor dem Saisonstart ist noch offen: ${P.map(x=>esc(x.name)).join(', ')}.`,tab:'buero',ev:'vorbereitung',knopf:'Zur Liste'};}
