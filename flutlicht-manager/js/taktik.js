// Taktik (K06): Spielstile mit Kreislauf und Umsetzung, Vertrautheit, Einstellung zum Spiel, Rollen, Standardschützen, Computer-Trainer.
const STILE=['ausgewogen','pressing','ballbesitz','mauern','konter','fluegel'];

// Vertrautheit eines Vereins mit einem Stil oder einer Grundordnung, 0–100 (K06 §3.4). Ohne Eintrag: bisheriger Stil und Ordnung 70, alles andere 30.
function vertraut(t,art,k){const V=RTA.vertrautheit,v=t.vt&&t.vt[art]&&t.vt[art][k];if(v!=null)return v;return(art==='stil'?(t.stil||'ausgewogen'):t.form)===k?V.start[0]:V.start[1];}
function vertrautSetzen(t,art,k,w){t.vt=t.vt||{stil:{},ordnung:{}};t.vt[art]=t.vt[art]||{};t.vt[art][k]=Math.round(clamp(w,RTA.vertrautheit.min,100)*10)/10;}
// Woche (K06 §5.4, bis K07): gewählter Stil und gewählte Ordnung +5, alles andere −2, nicht unter 30
// Seit K07 kommt der Zuwachs aus Taktik-Einheiten und Spielvorbereitung (trainingVerein), hier nur das Vergessen
function vertrautheitWoche(t){const V=RTA.vertrautheit,stil=t.stil||'ausgewogen';
  STILE.forEach(k=>{if(k!==stil)vertrautSetzen(t,'stil',k,vertraut(t,'stil',k)-V.vergessen);});
  Object.keys(RE.formationen).forEach(f=>{if(f!==t.form)vertrautSetzen(t,'ordnung',f,vertraut(t,'ordnung',f)-V.vergessen);});}
// Neuzugang (K06 §5.4): Ein neuer Stammspieler senkt alle Vertrautheitswerte um 4
function neuzugang(p,tid,ausLeihe){neuAnfang(p,tid);if(!ausLeihe&&tid===S.my&&S.unv&&S.unv[p.id])delete S.unv[p.id]; /* alter Merker „unverkäuflich“ (Prüfung KP5) */if(!ausLeihe&&!p.zwP){leiheIntegrationMerken(p);integrationStart(p);} /* FK5: Stand vor der Leihe merken */ /* Integration (K03d), nicht nach der eigenen Leihe und nicht beim Wechsel in die Zweite */if(tid===S.my){fotoNachzuegler(p);if(!ausLeihe)heimkehrFans(p);} // fehlt auf dem Mannschaftsfoto (K12b §5.2, U14), Rückkehr des verlorenen Sohns (K19e), nicht nach der eigenen Leihe (EP2)
const t=S.teams[tid];if(!t||p.str<teamLevel(tid)-2)return;const V=RTA.vertrautheit;
  STILE.forEach(k=>vertrautSetzen(t,'stil',k,vertraut(t,'stil',k)-V.neuzugang));Object.keys(RE.formationen).forEach(f=>vertrautSetzen(t,'ordnung',f,vertraut(t,'ordnung',f)-V.neuzugang));}
const ordnungFaktor=(t,f)=>{const V=RTA.vertrautheit,v=vertraut(t,'ordnung',f);return v<V.ordnungUnter?(1-V.ordnungMalus)+V.ordnungMalus*v/V.ordnungUnter:1;};

// Rollen (K06 §3.1): Mittelfeld-Mitte als DM, ZM, SM oder OM (höchstens ein Spielmacher), Sturm-Mitte als MS oder HS. Gespeichert je Grundordnung.
const rolleWaehlbar=pos=>RTA.rollen.mitte.includes(pos)?'mitte':RTA.rollen.sturm.includes(pos)?'sturm':null;
function slotsVerein(t,form){const f=form||t.form,sl=slots(f).slice(),r=t&&t.rollen&&!(t.id===S.my&&autoB('rollen'))&&t.rollen[f];if(r)for(const i in r){const g=rolleWaehlbar(sl[i]);if(g&&RTA.rollen[g].includes(r[i]))sl[i]=r[i];}return sl;}

// Ligaschnitt der Teamwerte (für die Umsetzung), einmal pro Tag gerechnet
let LIGA_W={key:null,w:{}};
function ligaWerte(lg){const key=S.season+'/'+S.tag;if(LIGA_W.key!==key||LIGA_W.n!==STAND_NR)LIGA_W={key,n:STAND_NR,w:{}};if(LIGA_W.w[lg])return LIGA_W.w[lg];
  const ts=S.teams.filter(t=>t.lg===lg&&squad(t.id).length),acc={};ts.forEach(t=>{const w=side(t.id,false,true).w;for(const k in w)acc[k]=(acc[k]||0)+w[k]/ts.length;});return LIGA_W.w[lg]=acc;}

// Voraussetzungen eines Stils (K06 §5.2), 0 bis 1: zur Hälfte ein Grundwert, zur Hälfte passende Merkmale mit abnehmendem Ertrag
function voraussetzung(sd,stil){const U=RTA.umsetzung,E=U.merkmalErtrag,xp=sd.xp.filter(x=>x.pos!=='TW'),w=sd.wRoh||sd.w,L=ligaWerte(S.teams[sd.id].lg)||w;
  const grund=(v,l)=>clamp(0.5+(v-l)/U.grundSpanne,0,1),frisch=v=>clamp((v-U.frische[0])/(U.frische[1]-U.frische[0]),0,1);
  const zahl=(f,mk)=>xp.filter(f).reduce((n,x)=>n+mk.filter(k=>hatMk(x.p,k)).length,0);
  const ertrag=(n,bedarf)=>Math.min(1,E.slice(0,Math.min(n,E.length)).reduce((a,b)=>a+b,0)/E.slice(0,bedarf).reduce((a,b)=>a+b,0));
  const gr=x=>posGruppe(x.pos),fluegel=x=>/^(LM|RM|LA|RA|LS|RS)$/.test(x.pos),aussen=x=>/^(LV|RV|LM|RM|LS|RS|LA|RA)$/.test(x.pos),mittel=(l,f)=>l.length?l.reduce((a,x)=>a+f(x),0)/l.length:0;
  let g,m;
  if(stil==='pressing'){g=frisch(mittel(xp,x=>(x.p.ko+x.p.fit)/2));m=ertrag(zahl(x=>gr(x)!=='AB',['schnell','ausdauernd','zweikampfstark']),3);}
  else if(stil==='ballbesitz'){g=grund(w.K,L.K);const sm=xp.find(x=>x.pos==='SM'),schnitt=mittel(xp,x=>eff(x.p,x.pos));m=0.5*(sm&&eff(sm.p,'SM')>=schnitt?1:0)+0.5*ertrag(zahl(()=>true,['ballsicher']),2);}
  else if(stil==='mauern'){g=grund(w.DM,L.DM);m=ertrag(zahl(x=>gr(x)==='AB'||x.pos==='DM',['zweikampfstark','stellungssicher','kopfballstark']),3);}
  else if(stil==='konter'){g=frisch(mittel(xp.filter(x=>gr(x)==='ST'||fluegel(x)||x.pos==='OM'),x=>x.p.fit));m=2/3*ertrag(zahl(x=>gr(x)==='ST'||fluegel(x),['schnell']),2)+1/3*ertrag(zahl(x=>gr(x)==='ST',['torjaeger']),1);}
  else if(stil==='fluegel'){g=grund((w.AL+w.AR)/2,(L.AL+L.AR)/2);m=2/3*ertrag(zahl(aussen,['flankengeber']),2)+1/3*ertrag(zahl(x=>gr(x)==='ST',['kopfballstark']),1);}
  else return 1;
  return 0.5*g+0.5*m;}
// Umsetzung (K06 §5.2): 0,5 × Voraussetzungen + 0,5 × Vertrautheit/100
function umsetzung(sd,stil){if(sd.am||!stil||stil==='ausgewogen')return 1;const U=RTA.umsetzung;return clamp(U.voraussetzungen*voraussetzung(sd,stil)+U.vertrautheit*vertraut(S.teams[sd.id],'stil',stil)/100,0,1);}
// Wirkung eines Stils (K06 §5.1): Vorteile wirken mit dem Anteil der Umsetzung, Nachteile immer voll
function stilWirkung(stil,u){const d=RTA.stile[stil]||{},vorteil={kontrolle:v=>v>1,angriffe:v=>v>1,konterEigen:v=>v>1,konterGegen:v=>v<1,frische:v=>v<1,fouls:v=>v<1,abwehr:v=>v>1};
  const f={kontrolle:1,angriffe:1,konterEigen:1,konterGegen:1,frische:1,fouls:1,abwehr:1,aussen:0,mix:{},konterMix:{}};
  for(const k in d){if(k==='mix'||k==='konterMix'){for(const q in d[k])f[k][q]=1+(d[k][q]-1)*u;}else if(k==='aussen')f.aussen=d.aussen*u;else f[k]=vorteil[k]&&vorteil[k](d[k])?1+(d[k]-1)*u:d[k];}
  return f;}

// Vor dem Anpfiff: Stil, Einstellung, Umsetzung, Kreislauf und Faktoren beider Mannschaften (Computer-Trainer wählen ihren Stil gegen diesen Gegner)
// Spielvorbereitung wirkt am Spieltag, wenn sie an einem der RTA.vorbereitungTage Tage davor war (K07 §5.3; Helfer seit Prüfung DX2, auch für die Gegnerbeobachtung in scouting.js)
const vorbereitungWirkt=t=>t.vbTag!=null&&S.tag-t.vbTag<=RTA.vorbereitungTage&&S.tag>t.vbTag;
function taktikAnlegen(Ss,o){Ss.forEach(sd=>{if(sd.am)return;const t=S.teams[sd.id];sd.stil=STILE.includes(t.stil)?t.stil:'ausgewogen';
    sd.einst=!stabMacht(sd.id,'einstellung')?(t.einstellung||'normal'):(o.wichtig?'saison':'normal');sd.wRoh=sd.w;});
  Ss.forEach((sd,s)=>{if(!sd.am&&stabMacht(sd.id,'stil'))sd.stil=kiStil(sd,Ss[1-s]);}); // auch dein Verein, solange der Co-Trainer den Stil wählt (K36)
  taktikWirkung(Ss);}
function taktikWirkung(Ss){const E=RTA.einstellung;
  Ss.forEach(sd=>{if(sd.am)return;sd.u=umsetzung(sd,sd.stil);});
  // Kreislauf (K06 §5.3): der Sieger erzeugt mehr Chancen, der Verlierer verliert einen Teil seiner Stil-Vorteile
  Ss.forEach((sd,s)=>{if(sd.am)return;const op=Ss[1-s],K=RTA.kreislauf,sieg=!op.am&&K[sd.stil]===op.stil,nieder=!op.am&&K[op.stil]===sd.stil;
    sd.kreis=sieg?1+K.vorteil*sd.u:1;sd.uWirk=nieder?sd.u*(1-K.daempfung*op.u):sd.u;});
  Ss.forEach((sd,s)=>{if(sd.am)return;const t=S.teams[sd.id];sd.stilF=stilWirkung(sd.stil,sd.uWirk);
    let mult=ordnungFaktor(t,sd.form);if(sd.einst==='locker')mult*=E.locker.wirkung;else if(sd.einst==='saison')mult*=E.saison.wirkung;
    if(t.kater&&S.tag<t.kater)mult*=E.saison.kater;if(vorbereitungWirkt(t))mult*=1+RTA.vorbereitungBonus*(stabFaktor(sd.id,'video')>1||gegnerBeobachtet(t,Ss[1-s].id)?2:1); /* Gegnerbeobachtung (K18c) */sd.mult=mult;sd.stdF=(t.stdTag!=null&&S.tag-t.stdTag<=7?1+(RTA.standardsBonus-1)*stabFaktor(sd.id,'standard'):1)*standardGegnerFaktor(t); /* Gegner haben sich auf deine Standards eingestellt (K06e) */sd.frischeF=sd.einst==='locker'?E.locker.frische:1;});
  Ss.forEach(sd=>{if(sd.am)return;sd.w=teamWerte(sd);sd.A=0.5*sd.w.AM+0.25*(sd.w.AL+sd.w.AR);sd.D=0.4*sd.w.DM+0.2*(sd.w.DL+sd.w.DR)+0.2*sd.w.TW;});}
// Computer-Trainer (K06 §7): Außenseiter mauern oder kontern, Favoriten pressen oder haben den Ball, sonst ihr Profil. Gegen dich kontern sie mit Wahrscheinlichkeit 25 % deinen Lieblingsstil.
function kiStil(sd,op){const K=RTA.ki;
  // Die Reaktion gilt nur deinem eigenen Lieblingsstil: Wählt dein Co-Trainer den Stil, gibt es keinen (K36)
  if(op.id===S.my&&!autoB('stil')&&R()<K.reaktion){const L=stilLiebling();if(L){sd.konter=1;return L.gegen;}}
  return kiStilWahl(sd,op);}
// Dein Lieblingsstil der letzten RTA.ki.rueckblick Spiele und der Stil, der ihn schlägt ({lieb, gegen} oder null), ohne Zufall (seit K18g eigene Funktion, auch für den Scoutbericht)
function stilLiebling(){const K=RTA.ki,v=(S.stilVerlauf||[]).slice(-K.rueckblick);if(!v.length)return null;const z={};v.forEach(x=>z[x]=(z[x]||0)+1);
  const lieb=Object.entries(z).sort((a,b)=>b[1]-a[1])[0][0],gegen=Object.keys(RTA.kreislauf).find(k=>RTA.kreislauf[k]===lieb);return gegen?{lieb,gegen}:null;}
// Wahl nach Umsetzung und Kreislauf gegen den (bisher bekannten) Stil des Gegners, ohne Zufall (seit K18g eigene Funktion, auch für den Scoutbericht)
function kiStilWahl(sd,op){const K=RTA.ki,t=S.teams[sd.id],q=op.am?2:(sd.A+sd.D)/Math.max(1,op.A+op.D);
  const kreis=k=>op.am?0:RTA.kreislauf[k]===op.stil?1:RTA.kreislauf[op.stil]===k?-1:0,wahl=l=>l.map(k=>[k,umsetzung(sd,k)+K.kreislaufGewicht*kreis(k)]).sort((a,b)=>b[1]-a[1])[0][0];
  if(q<K.aussenseiter)return wahl(['mauern','konter']);if(q>K.favorit)return wahl(['ballbesitz','pressing']);return STILE.includes(t.stil)?t.stil:'ausgewogen';}
// Grundordnung der Computer-Vereine (K06 §7): die mit den höchsten Teamwerten, mit Vorliebe für die vertraute
function kiOrdnungWerte(t){const kader=squad(t.id),erg=[];if(!kader.length)return erg;
  for(const f of Object.keys(RE.formationen)){const xi=bestXI(t.id,f,kader),sl=slots(f),xp=[];xi.forEach((id,i)=>{const p=id!=null?PIX.get(id):null;if(p)xp.push({p,pos:sl[i]});});
    const w=teamWerte({xp,tac:'N',ein:'N'}),v=(0.5*w.AM+0.25*(w.AL+w.AR)+0.4*w.DM+0.2*(w.DL+w.DR)+0.2*w.TW+0.3*w.K)*ordnungFaktor(t,f)*(f===t.form?RTA.ki.ordnungTreue:1);erg.push([f,v]);}
  return erg.sort((a,b)=>b[1]-a[1]);} /* stabil: bei Gleichstand gilt die Reihenfolge der Formationen wie früher */
function kiOrdnung(t){const w=kiOrdnungWerte(t);if(w.length)t.form=w[0][0];}
// Neigung des Computer-Trainers zum Umstellen vor dem Spiel gegen dich (K44 §3), ohne Würfel. Auch für den Gegner-Bericht.
function umstellNeigung(o,wb){const G=REGELN.gegnerinfo,U=G.umstellen,t=S.teams[o],res=((S.res&&S.res[t.lg])||[]).filter(r=>r[0]===o||r[1]===o).slice(-5),erg=r=>{const h=r[0]===o,a=h?r[2]:r[3],b=h?r[3]:r[2];return a>b?'S':a<b?'N':'U';};
  const form=res.map(r=>({e:erg(r),r})),sq=squad(o),aus=sq.filter(p=>p.inj>0||gesperrt(p,wb)),teil=p=>{const g=posGruppe(p.fp||STD_POS[p.pos]);return g==='TW'?'TW':g;};
  const stamm=new Set();['AB','MF','ST'].forEach(g=>sq.filter(p=>teil(p)===g).sort((a,b)=>b.str-a.str).slice(0,G.stammJeTeil).forEach(p=>stamm.add(p.id)));
  const fehlt=aus.filter(p=>stamm.has(p.id));let serie=0;for(let i=form.length-1;i>=0&&form[i].e==='S';i--)serie++;const zweiN=form.length>=2&&form.slice(-2).every(x=>x.e==='N');
  const n=Math.round(Math.min(0.95,Math.max(U.min,U.basis+U.jeSieg*serie+(zweiN?U.zweiNiederlagen:0)+U.jeAusfall*fehlt.length))*100)/100,fG=g=>fehlt.filter(p=>teil(p)===g).length;
  return{n,form,aus,fehlt,fG,serie,zweiN};}
// Stellt er um? Würfel aus Saison, Tag und Verein (kein Zufallsstrom). Fehlen Stürmer: mehr Mittelfeld, Ausrichtung eine Stufe defensiver. Fehlen Abwehrspieler: Fünferkette. Sonst die zweitbeste Formation.
// Würfel ohne Zufallsstrom: FNV-Hash mit Nachmischung, sonst hängen die Würfel ähnlicher Schlüssel zusammen
const wuerfelGi=k=>{let x=hash32(k);x^=x>>>16;x=Math.imul(x,0x7feb352d);x^=x>>>15;x=Math.imul(x,0x846ca68b);x^=x>>>16;return (x>>>0)/4294967296;};
function kiUmstellen(t,wb){const L=umstellNeigung(t.id,wb);if(wuerfelGi(['umstellen',S.season,S.tag,t.id].join('|'))>=L.n)return null;
  const W=kiOrdnungWerte(t).map(x=>x[0]).filter(f=>f!==t.form),z=f=>f.split(' ')[0].split('-').map(Number),mf=f=>z(f).slice(1,-1).reduce((a,b)=>a+b,0),A=['SD','D','N','O','SO'];
  let f=null,tac=null;
  if(L.fG('ST')){f=W.find(k=>mf(k)>mf(t.form))||null;const i=A.indexOf(RE.ausrichtung[t.tac]?t.tac:'N');tac=A[Math.max(0,i-1)];}
  else if(L.fG('AB'))f=W.find(k=>z(k)[0]>=5)||null;
  if(!f)f=W[0]||null;return f?{form:f,tac}:null;}
// Besonderes vor dem Spiel gegen dich (K44 §4.5): mit 15 % eine Meldung, dass einer der besten Spieler erkältet ist. Würfel aus Saison, Tag und Verein.
// Oder (streitAnteil) zwei von ihnen hatten Streit. Die Quelle ist dein Scout, sonst die Zeitung; davon hängt ab, wie oft die Meldung stimmt. Stimmt sie, fällt der Erkältete aus, ein Streit kostet Zusammenhalt.
function gegnerBesonderes(o,tag){const B=REGELN.gegnerinfo.besonderes,h=k=>wuerfelGi(['besonderes',k,S.season,tag,o].join('|'));if(h('ob')>=B.chance)return null;
  const sq=squad(o).filter(p=>!(p.inj>0)).sort((a,b)=>b.str-a.str).slice(0,B.auswahl);if(!sq.length)return null;
  const scout=typeof meineScouts==='function'&&meineScouts().length>0,i=Math.floor(h('wer')*sq.length),streit=sq.length>=2&&h('art')<B.streitAnteil;
  return{art:streit?'streit':'erkaeltet',p:sq[i],q:streit?sq[(i+1+Math.floor(h('wer2')*(sq.length-1)))%sq.length]:null,quelle:scout?'scout':'zeitung',wahr:h('wahr')<(scout?B.wahrScout:B.wahrZeitung)};}
// Stärken und Schwächen des Gegners (K44 §4.4): höchstens drei, nur mit Videoanalyst oder Scout. Gemessen wird das Profil seiner Startelf gegen ein übliches Profil (REGELN.gegnerinfo.staerken.profil):
// stärkste Angriffsseite, schwächste Abwehrseite, Torwart, Kopfball, Standards, Tempo. Videoanalyst ab Qualität vollAb: drei Punkte, sonst zwei. Je schlechter die Quelle, desto mehr Rauschen (Würfel ohne Zufallsstrom).
function gegnerStaerken(o,e){const G=REGELN.gegnerinfo.staerken,vid=stabVon(S.my,'video').length>0,sc=typeof meineScouts==='function'&&meineScouts().length>0;if(!vid&&!sc)return null;
  const q=vid?stabQ(S.my,'video'):stabQ(S.my,'scout'),n=vid&&q>=G.vollAb?3:2,home=e?paarung(e)[0]===o:true,neu=!!e&&((e.art==='pokal'&&e.r===5)||(e.art==='eu'&&e.runde==='fin'));
  const sd=mitWettbewerb(naechsterWb(),()=>side(o,home,neu)),w=sd.w,xi=(sd.xi||[]).map(x=>typeof x==='object'?x:PIX.get(x)).filter(Boolean);if(xi.length<11||!w)return null;
  const P=G.profil,am=(w.AL+w.AM+w.AR)/3,dm=(w.DL+w.DM+w.DR)/3,z=k=>xi.filter(p=>hatMk(p,k)).length,rs=G.rauschen*(1-clamp(q,0,20)/20),h=k=>(wuerfelGi(['staerken',k,S.season,e?e.tag:S.tag,o].join('|'))-0.5)*2*rs,c=[];
  const at=[['AL','über links'],['AM','durch die Mitte'],['AR','über rechts']].map(([k,t])=>({k,t,d:w[k]-am-P[k]+h(k)})).sort((a,b)=>b.d-a.d)[0];
  if(at.d>=G.angriff)c.push({k:'angriff',s:1,m:at.d,t:`gefährlich ${at.t}`,tipp:`Die sind gefährlich ${at.t}. Pass auf ${{AL:'deine rechte Abwehrseite',AM:'die Mitte',AR:'deine linke Abwehrseite'}[at.k]} auf.`});
  const ab=[['DL','hinten links','deine rechte Seite'],['DM','hinten in der Mitte','deine Mitte'],['DR','hinten rechts','deine linke Seite']].map(([k,t,f])=>({k,t,f,d:w[k]-dm-P[k]+h(k)})).sort((a,b)=>a.d-b.d)[0];
  if(-ab.d>=G.abwehr)c.push({k:'abwehr',s:-1,m:-ab.d,t:`anfällig ${ab.t}`,f:ab.f,tipp:`Die sind ${ab.t} anfällig. Greif über ${ab.f} an.`});
  const tw=w.TW-(am+dm)/2-P.TW+h('TW');if(Math.abs(tw)>=G.torwart)c.push({k:'torwart',s:tw>0?1:-1,m:Math.abs(tw),t:tw>0?'starker Torwart':'wackliger Torwart',tipp:tw>0?'Ihr Torwart hält viel. Spielt euch bis in den Strafraum.':'Ihr Torwart wackelt. Schießt ruhig öfter.'});
  const kb=z('kopfballstark')-z('kopfballschwach')+h('kb')/2;if(kb>=G.kopfball[0])c.push({k:'kopfball',s:1,m:kb*G.jeSpieler,t:'kopfballstark',tipp:'Die sind stark im Kopfball. Gib ihnen keine unnötigen Ecken.'});else if(-kb>=G.kopfball[1])c.push({k:'kopfball',s:-1,m:-kb*G.jeSpieler,t:'schwach bei Kopfbällen',tipp:'Bei Kopfbällen sind sie schwach. Flanken lohnen sich.'});
  const st=z('flankengeber')+z('freistoss')+h('st')/2;if(st>=G.standards)c.push({k:'standards',s:1,m:st*G.jeSpieler*0.75,t:'gefährlich bei Standards',tipp:'Bei Standards sind sie gefährlich. Keine unnötigen Fouls vor dem Strafraum.'});
  const te=z('schnell')+h('te')/2,la=z('langsam')+h('la')/2;if(te>=G.tempo[0])c.push({k:'tempo',s:1,m:te*G.jeSpieler*0.75,t:'schnell im Umschalten',tipp:'Die sind schnell im Umschalten. Steh hinten nicht zu hoch.'});else if(la>=G.tempo[1])c.push({k:'tempo',s:-1,m:la*G.jeSpieler,t:'langsam, anfällig für Konter',tipp:'Die sind langsam. Konter lohnen sich.'});
  return{quelle:vid?'video':'scout',q,n,liste:c.sort((a,b)=>b.m-a.m).slice(0,n)};}
// Kurzfassung für den Vorbericht: eine Zeile mit den Punkten der Analyse (nur gegen Vereine mit Kader, nur mit Videoanalyst oder Scout)
function gegnerStaerkenText(o,e){if(o==null||o>=1000||!S.teams[o])return'';const sw=gegnerStaerken(o,e);if(!sw||!sw.liste.length)return'';
  return` <span class="gi-sw-zeile">${sw.quelle==='video'?'Videoanalyse':'Scout'}: ${sw.liste.map(x=>`<b class="${x.s>0?'plus':'minus'}"><i aria-hidden="true">${x.s>0?'▲':'▼'}</i> ${esc(x.t)}</b>`).join(' · ')}.</span>`;}
// Seite eines Spiels: dein Gegner stellt vielleicht um (K44 §3). Nur in Pflichtspielen gegen dich, nur für Computer-Vereine.
function seiteKi(tid,oid,home,neutral,kader,o){const t=tid<1000?S.teams[tid]:null,gg=t&&!o.test&&oid===S.my&&tid!==S.my,u=gg?kiUmstellen(t,o.wb||'liga'):null,b=gg?gegnerBesonderes(tid,S.tag):null;
  if(b&&b.wahr&&b.art==='erkaeltet')kader=(kader||squad(tid)).filter(p=>p.id!==b.p.id); /* erkältet: fällt aus */
  if(b&&b.wahr&&b.art==='streit'&&t.streitTag!==S.tag){zusammenhaltAendern(t,RKA.zusammenhalt.streit);t.streitTag=S.tag;} /* Streit: einmal je Spieltag */
  if(!u)return side(tid,home,neutral,kader);const f0=t.form,a0=t.tac;t.form=u.form;if(u.tac)t.tac=u.tac;try{const sd=side(tid,home,neutral,kader);sd.umgestellt=1;return sd;}finally{t.form=f0;t.tac=a0;}}
// Profil-Stil eines Computer-Vereins (bis K31)
function profilStil(){return waehleGewichtet(Object.assign({},RTA.ki.profil));}

// ---------- „Der Gegner hat dich durchschaut“ (K06 §8, K06b) ----------
// Nach einem verlorenen Ligaspiel, in dem der Computer-Trainer bewusst auf deinen Lieblingsstil reagiert hat (kiStil markiert das mit konter, Prüfung EC1) und sein Stil
// deinen gespielten schlägt: eine Meldung. Nur wenn du den Stil selbst wählst (sonst kontert niemand). Ohne Würfel.
function durchschautMeldung(m){if(!m||!m.taktik||autoB('stil'))return;const s=m.h===S.my?0:1,mein=m.taktik[s],geg=m.taktik[1-s],gf=s?m.ag:m.hg,ga=s?m.hg:m.ag,oid=s?m.h:m.a;
  if(!mein||!geg||!geg.konter||gf>=ga||oid>=1000||RTA.kreislauf[geg.stil]!==mein.stil)return;
  news(`Der Gegner hat dich durchschaut: ${mitVerein('Nom',tn(oid))} stellte sich mit ${STIL_NAME[geg.stil]||geg.stil} auf dein ${STIL_NAME[mein.stil]||mein.stil} ein. Wer immer gleich spielt, wird gekontert.`,'');}
