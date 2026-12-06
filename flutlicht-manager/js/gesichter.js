// Spielergesichter (K39 §3.2, W5e5): Comic-Gesicht aus einem Baukasten, fest an den Spieler gebunden (Name und Nation, in jeder Karriere gleich).
// Teile: Kopfform, Ohren, Augen, Brauen, Nase, Mund, Frisur, Bart, Trikot in der Vereinsfarbe. Haut- und Haarfarbe nach Herkunftsregion gewichtet
// (daten/aussehen.js, deine Vorgabe vom 18.11.), graue Haare und Geheimratsecken mit dem Alter. Frisuren und Bärte hängen nicht von der Herkunft ab.
// Kein Porträt echter Personen: nur grobe, gewürfelte Merkmale (PLAN §4, § 22 KUG). Ohne Spielzufall: alle Würfe aus hash32, keine Wirkung aufs Spiel.
// Echte Spieler (K35c D2, seit 1.12.2026): p.aus = [Hautton, Haarfarbe oder -1 für Glatze, grau, Bart 0/1/2, Braue 0–3] aus daten/spieler-tm.js gilt vor dem Würfeln.
// Das sind dieselben groben Stufen wie beim Würfeln (Rückmeldung N22: Gerhardt war dunkel), weiter kein Porträt. Fehlt ein Wert (null), wird er gewürfelt.
// Rein dekorativ (aria-hidden), der Name steht immer daneben.
const gesichtWurf=(p,m)=>mix32(hash32(`gesicht|${p.n}|${p.nat||''}|${m}${p.gs?'|'+p.gs:''}`),7)/4294967296; // nachgemischt, sonst hängen die Merkmale zusammen (Prüfung FX1). p.gs: Wahl beim Einstieg (K35c W5c1, Trainergesicht), 0 wie vorher
const gesichtWahl=(u,w)=>{const s=w.reduce((a,b)=>a+b,0);let x=u*s;for(let i=0;i<w.length;i++){x-=w[i];if(x<0)return i;}return w.length-1;};
const gesichtRegion=nat=>{const R=AUSSEHEN.region;for(const k in R)if((' '+R[k]+' ').includes(' '+nat+' '))return k;return'welt';};
const gesichtMisch=(hex,f)=>{const m=/^#([0-9a-f]{6})$/i.exec(hex||'');if(!m)return hex;return'#'+[0,2,4].map(i=>Math.round(parseInt(m[1].substr(i,2),16)*(1-f)).toString(16).padStart(2,'0')).join('');};
// Frisuren: Name und Grundgewicht; ab 30 Jahren werden Glatze und Geheimratsecken wahrscheinlicher
const FRISUREN=[['kahl',3],['stoppel',10],['kurz',22],['scheitel',14],['tolle',10],['locken',9],['afro',6],['lang',6],['dutt',3],['geheimrats',4],['irokese',2],['undercut',13]];
// Echtes Aussehen (K35c D2) einheitlich lesen. Neues Format aus dem zweiten Durchgang (13 Werte, daten/spieler-tm.js), älteres mit 5 Werten (Spielstände vom 1.12.).
// Farben 0 schwarz … 6 rot wie AUSSEHEN.haar, 7 grau. Fehlende Werte: null, dann wird gewürfelt.
function echtesAussehen(p){const a=Array.isArray(p.aus)?p.aus:null;if(!a)return null;const v=i=>a[i]!=null?a[i]:null;
  if(a.length>=13)return{haut:v(0),haar:v(1),laenge:v(2),struktur:v(3),extra:v(4)||0,geheim:v(5)===1,bart:v(6),schnauzer:v(7)||0,bartF:v(8),braueF:v(9),braueD:v(10),form:v(11),augen:v(12)||0};
  return{haut:v(0),haar:v(2)===1?7:v(1)===-1?null:v(1),laenge:v(1)===-1?0:null,struktur:null,extra:0,geheim:false,bart:v(3)==null?null:[0,1,6][v(3)],schnauzer:0,bartF:null,braueF:v(4)==null?null:[0,2,5,6][v(4)],braueD:null,form:null,augen:0};}
// Frisur aus Länge, Struktur und Extra (zweiter Durchgang); null: würfeln
function frisurEcht(E,u){if(!E)return null;const L=E.laenge,St=E.struktur;
  if(E.extra===4)return'irokese';if(E.extra===2)return'dutt';if(E.extra===3)return L!=null&&L>=3?'lang':'locken'; // Zöpfe und Dreadlocks: lang hängend, kurz als Locken
  if(L==null)return null;if(L===0)return'kahl';if(L===1)return E.geheim?'geheimrats':'stoppel';if(E.extra===1)return'undercut';
  if(L===2)return E.geheim?'geheimrats':St===2?'locken':St===3?'kurz':St===1?(u('fr2')<0.5?'tolle':'kurz'):(u('fr2')<0.5?'scheitel':'kurz');
  if(L===3)return St===3?'afro':St===2?'locken':St===1?'tolle':(u('fr2')<0.5?'scheitel':'tolle');
  return St===3?'afro':'lang';}
// Die Merkmale eines Gesichts (Haut, Haarfarbe, Frisur, Bart) an einer Stelle, für das gezeichnete Gesicht und für die Bilder aus ComfyUI (W5d14, K35d §7.3).
// Jeder Wurf hängt nur an hash32 (Name, Nation, Merkmal), darum ist die Reihenfolge egal und das Spiel bleibt unberührt.
function gesichtZuege(p){const A=AUSSEHEN,reg=A.regionen[gesichtRegion(p.nat)]||A.regionen.welt,u=m=>gesichtWurf(p,m),alter=p.age||25,E=echtesAussehen(p);
  const hi=E&&E.haut!=null?clamp(E.haut,0,A.haut.length-1):gesichtWahl(u('haut'),reg.haut);
  const grau=E&&E.haar!=null?E.haar===7:!E&&alter>=A.grauAb&&u('grau')<(alter-A.grauAb+1)*A.grauJeJahr; // mit echten Daten nur grau, wenn es dort steht
  const hf=grau?7:E&&E.haar!=null?clamp(E.haar,0,A.haar.length-1):gesichtWahl(u('haar'),reg.haar); // 0 schwarz … 6 rot, 7 grau
  const fw=FRISUREN.map(([k,g])=>p.w&&(k==='kahl'||k==='geheimrats'||k==='irokese'||k==='stoppel')?0:g+(alter>=30&&(k==='kahl'||k==='geheimrats')?8:0)),frW=FRISUREN[gesichtWahl(u('frisur'),fw)][0]; /* Frauen ohne Glatze (Prüfung ID12) */
  const fr=frisurEcht(E,u)||(E&&E.haar!=null&&frW==='kahl'?'kurz':frW); // echte Frisur zuerst, echte Haare nie kahl
  const bt=p.w?0:E&&E.bart!=null?[0,1,2,2,2,2,3][E.bart]||0:alter>=19&&u('bart')<0.38?[1,3,2][Math.floor(u('bartart')*3)]:0; // 0 kein, 1 Stoppeln, 2 Schnauzer oder Ziegenbart, 3 Vollbart
  return{A,reg,u,E,alter,hi,hf,fr,bt};}
function gesicht(p,px=56){if(!p||typeof AUSSEHEN==='undefined')return'';
  const bild=p.zeichnen?'':gesichtAlsBild(p,px);if(bild)return bild; /* p.zeichnen: gezeichnet, damit die Züge der Laune folgen (Verhandlung, K35i) */ // Bild aus ComfyUI, wenn es eins gibt (W5d14), sonst gezeichnet wie bisher
  const Z=gesichtZuege(p),A=Z.A,u=Z.u,r=(m,a,b)=>+(a+(b-a)*u(m)).toFixed(1),alter=Z.alter;
  const E=Z.E,farbe=i=>i===7?A.grau:A.haar[clamp(i,0,A.haar.length-1)];
  const hi=Z.hi,haut=A.haut[hi],hautD=gesichtMisch(haut,0.14),linie=gesichtMisch(haut,0.38);
  const haar=farbe(Z.hf);
  const braueF=E&&E.braueF!=null?farbe(E.braueF):haar,bartF=E&&E.bartF!=null?farbe(E.bartF):haar;
  const tm=p.team>=0&&p.team<1000&&S.teams[p.team]?S.teams[p.team].col:'#5a6b85';
  const w=E&&E.form!=null?r('w',[26,27.6,29.4][E.form]||26,[27.6,29.4,31][E.form]||31):r('w',26,31),h=r('h',33,38),cy=58,top=cy-h,unten=cy+h,kn=0.62-0.22*u('kinn'); // Gesichtsform schmal, normal, breit
  const kopf=`M50 ${top}C${50+w*1.1} ${top} ${50+w} ${cy+h*0.35} ${+(50+w*kn).toFixed(1)} ${+(cy+h*0.82).toFixed(1)}Q50 ${unten+3} ${+(50-w*kn).toFixed(1)} ${+(cy+h*0.82).toFixed(1)}C${50-w} ${cy+h*0.35} ${50-w*1.1} ${top} 50 ${top}Z`;
  // Frisur
  const fr=Z.fr;
  const kappe=(yf,schlaefe,deck)=>`<path d="M${+(50-w*1.02).toFixed(1)} ${+(cy-h*schlaefe).toFixed(1)}C${+(50-w*1.08).toFixed(1)} ${+(top-h*0.25).toFixed(1)} ${+(50+w*1.08).toFixed(1)} ${+(top-h*0.25).toFixed(1)} ${+(50+w*1.02).toFixed(1)} ${+(cy-h*schlaefe).toFixed(1)}C${+(50+w*0.75).toFixed(1)} ${yf} ${+(50-w*0.75).toFixed(1)} ${yf} ${+(50-w*1.02).toFixed(1)} ${+(cy-h*schlaefe).toFixed(1)}Z" fill="${haar}"${deck<1?` fill-opacity="${deck}"`:''}/>`;
  const yf=+(cy-h*0.45).toFixed(1);let hinten='',vorne='';
  if(fr==='stoppel')vorne=kappe(yf,0.2,0.45);
  else if(fr==='kurz')vorne=kappe(yf,0.2,1);
  else if(fr==='scheitel')vorne=kappe(yf,0.2,1)+`<ellipse cx="${+(50-w*0.35).toFixed(1)}" cy="${yf}" rx="${+(w*0.6).toFixed(1)}" ry="5" fill="${haar}"/>`;
  else if(fr==='tolle')vorne=kappe(yf,0.2,1)+`<ellipse cx="${+(50+w*0.15).toFixed(1)}" cy="${+(top-h*0.1).toFixed(1)}" rx="${+(w*0.62).toFixed(1)}" ry="${+(h*0.22).toFixed(1)}" fill="${haar}"/>`;
  else if(fr==='locken'){vorne=kappe(yf,0.2,1);for(let i=0;i<7;i++){const a=(200+i*23.3)*Math.PI/180;vorne+=`<circle cx="${+(50+w*1.0*Math.cos(a)).toFixed(1)}" cy="${+(cy-h*0.35+h*0.75*Math.sin(a)).toFixed(1)}" r="6.5" fill="${haar}"/>`;}}
  else if(fr==='afro'){hinten=`<ellipse cx="50" cy="${+(cy-h*0.45).toFixed(1)}" rx="${+(w*1.35).toFixed(1)}" ry="${+(h*0.95).toFixed(1)}" fill="${haar}"/>`;vorne=kappe(yf,0.2,1);}
  else if(fr==='lang'){const seite=s=>`<path d="M${+(50+s*w*1.05).toFixed(1)} ${+(cy-h*0.3).toFixed(1)}L${+(50+s*w*1.12).toFixed(1)} ${+(cy+h*0.95).toFixed(1)}L${+(50+s*w*0.7).toFixed(1)} ${+(cy+h*0.95).toFixed(1)}L${+(50+s*w*0.75).toFixed(1)} ${+(cy-h*0.1).toFixed(1)}Z" fill="${haar}"/>`;hinten=seite(-1)+seite(1);vorne=kappe(yf,0.2,1);}
  else if(fr==='dutt')vorne=kappe(yf,0.2,1)+`<circle cx="50" cy="${+(top-h*0.22).toFixed(1)}" r="8" fill="${haar}"/>`;
  else if(fr==='geheimrats')vorne=kappe(+(cy-h*0.8).toFixed(1),0.25,1);
  else if(fr==='irokese')vorne=kappe(yf,0.2,0.3)+`<rect x="45" y="${+(top-h*0.3).toFixed(1)}" width="10" height="${+(h*0.75).toFixed(1)}" rx="5" fill="${haar}"/>`;
  else if(fr==='undercut')vorne=kappe(yf,0.2,0.4)+kappe(+(cy-h*0.6).toFixed(1),0.45,1);
  // Gesicht
  const ey=+(cy-1+r('ey',-2,2)).toFixed(1),ex=+(w*r('ex',0.36,0.44)).toFixed(1),es=r('es',3.4,4.6),ef=r('ef',0.55,0.95),ew=+(es+1.6).toFixed(1);
  const pup=E&&E.augen===2?(u('aug2')<0.6?'#3d6e9c':'#4f7a4f'):E&&E.augen===1?'#2b1d14':hi<=2&&u('aug')<0.35?(u('aug2')<0.6?'#3d6e9c':'#4f7a4f'):'#2b1d14',pr=+Math.min(2.4,ew*ef*0.85).toFixed(1);
  const LA=p.laune!=null?clamp(p.laune,-1,1):null,STARK=p.zeichnen&&LA!=null; /* Verhandlung (K35i): stärkere Züge, damit man die Laune am Gesicht abliest */
  const efL=STARK&&LA<-0.45?ef*(0.55+0.45*(1+LA)/0.55):ef,auge=x=>`<ellipse cx="${x}" cy="${ey}" rx="${ew}" ry="${+(ew*efL).toFixed(1)}" fill="#ffffff"/><circle cx="${x}" cy="${ey}" r="${pr}" fill="${pup}"/>`;
  const by=+(ey-r('bd',6,9)).toFixed(1),bl=r('bl',5,7),bt=LA!=null?LA*(STARK?5:2.2):r('bt',-2.5,2.5),bw=E&&E.braueD!=null?[1.8,2.6,3.4][E.braueD]||2.6:r('bw',1.8,3.4);
  const bA=STARK&&LA>0?by-LA*3:by+bt*0.3,bI=STARK&&LA>0?by-LA*2:by-bt; /* froh: beide Enden hoch, nicht schräg */
  const braue=s=>`<path d="M${+(50+s*(ex+bl)).toFixed(1)} ${+bA.toFixed(1)}L${+(50+s*(ex-bl)).toFixed(1)} ${+bI.toFixed(1)}" stroke="${braueF}" stroke-width="${bw}" stroke-linecap="round"/>`;
  const ny=+(cy+r('nl',8,13)).toFixed(1),nw=r('nw',2.5,5),nt=Math.floor(u('nt')*4);
  const nase=nt===0?`<path d="M50 ${ey+3}L${+(50-nw).toFixed(1)} ${ny}L50 ${+(ny+1).toFixed(1)}" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linejoin="round"/>`
    :nt===1?`<path d="M${+(50-nw).toFixed(1)} ${ny}Q50 ${+(ny+3).toFixed(1)} ${+(50+nw).toFixed(1)} ${ny}" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linecap="round"/>`
    :nt===2?`<path d="M50 ${ey+3}L50 ${ny}M${+(50-nw).toFixed(1)} ${+(ny+1).toFixed(1)}h1.5M${+(50+nw-1.5).toFixed(1)} ${+(ny+1).toFixed(1)}h1.5" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linecap="round"/>`
    :`<circle cx="50" cy="${ny}" r="${+(nw*0.6).toFixed(1)}" fill="${linie}" fill-opacity=".55"/>`;
  const my=+(cy+h*0.55+r('my',-1,2)).toFixed(1),mw=r('mw',5,9),ms=LA!=null?LA*(STARK?9:4.5):r('ms',-1.5,4); /* Laune (K35d N53): Mund und Brauen */
  const mund=STARK&&LA>0.55?`<path d="M${+(50-mw-1).toFixed(1)} ${my}Q50 ${+(my+ms+2).toFixed(1)} ${+(50+mw+1).toFixed(1)} ${my}Z" fill="#7a3b32"/><path d="M${+(50-mw+1).toFixed(1)} ${+(my+0.6).toFixed(1)}L${+(50+mw-1).toFixed(1)} ${+(my+0.6).toFixed(1)}" stroke="#ffffff" stroke-width="2"/>` /* breites Lachen */
    :`<path d="M${+(50-mw).toFixed(1)} ${my}Q50 ${+(my+ms).toFixed(1)} ${+(50+mw).toFixed(1)} ${my}" fill="none" stroke="#7a3b32" stroke-width="${r('mt',1.8,3)}" stroke-linecap="round"/>`;
  const rot=STARK&&LA<-0.55?`<path d="${kopf}" fill="#e2483d" fill-opacity="${+((-LA-0.55)*0.6).toFixed(2)}"/>`:''; /* kurz vor dem Abbruch läuft er rot an */
  // Bart: echt (0 kein, 1 Stoppeln, 2 Schnauzer, 3 Ziegenbart, 4 Schnauzer und Ziegenbart, 5 Ring, 6 Vollbart) oder gewürfelt
  const kinnBart=`M${+(50-w*0.95).toFixed(1)} ${cy+4}C${+(50-w*0.9).toFixed(1)} ${+(cy+h*0.7).toFixed(1)} ${+(50-w*0.5).toFixed(1)} ${unten} 50 ${unten+1}C${+(50+w*0.5).toFixed(1)} ${unten} ${+(50+w*0.9).toFixed(1)} ${+(cy+h*0.7).toFixed(1)} ${+(50+w*0.95).toFixed(1)} ${cy+4}C${+(50+w*0.6).toFixed(1)} ${+(cy+h*0.55).toFixed(1)} ${+(50-w*0.6).toFixed(1)} ${+(cy+h*0.55).toFixed(1)} ${+(50-w*0.95).toFixed(1)} ${cy+4}Z`;
  const stoppeln=`<path d="${kinnBart}" fill="${bartF}" fill-opacity=".28"/>`,voll=`<path d="${kinnBart}" fill="${bartF}" fill-opacity=".9"/>`;
  const schnauzer=breit=>`<path d="M${+(50-mw-1).toFixed(1)} ${+(my-2).toFixed(1)}Q50 ${+(my-(breit?8:6)).toFixed(1)} ${+(50+mw+1).toFixed(1)} ${+(my-2).toFixed(1)}Q50 ${+(my-(breit?2:3)).toFixed(1)} ${+(50-mw-1).toFixed(1)} ${+(my-2).toFixed(1)}Z" fill="${bartF}"/>`;
  const ziege=`<path d="M${+(50-mw*0.6).toFixed(1)} ${+(my+3).toFixed(1)}Q50 ${+(my+1.5).toFixed(1)} ${+(50+mw*0.6).toFixed(1)} ${+(my+3).toFixed(1)}L${+(50+mw*0.45).toFixed(1)} ${unten-1}Q50 ${unten+3} ${+(50-mw*0.45).toFixed(1)} ${unten-1}Z" fill="${bartF}"/>`;
  let bart='';
  if(p.w){}else if(E&&E.bart!=null){const b=E.bart;bart=b===1?stoppeln:b===6?voll:b===2?schnauzer(E.schnauzer===2):b===3?ziege:b===4||b===5?schnauzer(E.schnauzer===2)+ziege:'';}
  else if(alter>=19&&u('bart')<0.38){const bt2=Math.floor(u('bartart')*3);bart=bt2===0?stoppeln:bt2===1?voll:schnauzer(false);}
  const hals=`<rect x="${+(50-w*0.42).toFixed(1)}" y="${+(cy+h*0.6).toFixed(1)}" width="${+(w*0.84).toFixed(1)}" height="22" fill="${hautD}"/>`;
  const sy=unten+4,trikot=`<path d="M8 120C10 102 30 ${sy} 50 ${sy}C70 ${sy} 90 102 92 120Z" fill="${tm}"/><path d="M42 ${sy}L50 ${sy+8}L58 ${sy}" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="2"/>`;
  const ohren=`<ellipse cx="${+(50-w+1).toFixed(1)}" cy="${cy+2}" rx="4.5" ry="7" fill="${hautD}"/><ellipse cx="${+(50+w-1).toFixed(1)}" cy="${cy+2}" rx="4.5" ry="7" fill="${hautD}"/>`;
  return`<svg class="gs" viewBox="0 0 100 120" width="${px}" height="${Math.round(px*1.2)}" aria-hidden="true" focusable="false">${trikot}${hals}${hinten}${ohren}<path d="${kopf}" fill="${haut}"/>${rot}${bart}${mund}${nase}${auge(+(50-ex).toFixed(1))}${auge(+(50+ex).toFixed(1))}${braue(-1)}${braue(1)}${vorne}</svg>`;}
// Gesicht des Trainers überall gleich (Büro, Zeitung, K35d N47); alte Spielstände ohne S.mgrAus wie bisher aus dem Würfel. Hier, weil der Rauchtest start.js nicht lädt (Prüfung HX1)
const trainerGesicht=(px,team)=>gesicht({n:S.mgr,nat:'GER',age:S.mgrAlter||45,team:team==null?S.my:team,gs:S.mgrGs||0,aus:S.mgrAus,w:S.mgrW?1:0,bild:S.mgrBild},px); /* bild: im Einstieg gewählt (K35f W5f1) */

// ---------- Gesichter als Bild aus ComfyUI (W5d14, K35d §7; 3.12.2026, popolupo, vorläufig) ----------
// Namen wie im Bauskript des Planers (konzepte/comfy/gesichter_bauen.py): Spieler sp_h{Haut 1–5}_f{Haarfarbe 0–6}_{Frisur}_b{Bart 0–3}_v{Fassung},
// Trainer und Stab tr_{m|w}_h{1–5}_a{35|45|55|65}_{jacke|anzug}_v{1|2} und der Nachtrag tr_{m|w}_{schwarz|schwarz2|ostasien|suedasien|nahost}_a{Alter}_{jacke|anzug}.
// Haarfarbe: 0 schwarz, 1 dunkelbraun (auch braun), 2 hellbraun, 3 dunkelblond, 4 blond, 5 rot, 6 grau. Frisur: glatze rasiert kurz lockenkurz mittel locken afro lang dutt zoepfe iro.
// Echte Spieler (13 Werte in p.aus) bekommen den Schlüssel genau wie im Python-Skript, damit sie die dafür gemachten Bilder treffen; erfundene aus den Würfeln von gesichtZuege.
const GS_HAUT=[1,1,2,3,3,4,5,5],GS_FARBE=[0,1,1,2,3,4,5,6];
const GS_FRISUR={kahl:'glatze',stoppel:'rasiert',geheimrats:'kurz',kurz:'kurz',scheitel:'kurz',undercut:'kurz',tolle:'mittel',locken:'lockenkurz',afro:'afro',lang:'lang',dutt:'dutt',irokese:'iro'};
const GS_GROEBER={rasiert:'kurz',lockenkurz:'kurz',mittel:'kurz',locken:'lockenkurz',afro:'locken',lang:'mittel',dutt:'lang',zoepfe:'lang',iro:'rasiert'},GS_FARBE_GROEBER={6:2}; // Rückfall: Frisur, dann Haarfarbe
function gesichtMerkmale(p){const a=Array.isArray(p.aus)&&p.aus.length>=13?p.aus:null;
  if(a){const v=i=>a[i]==null?null:a[i],L=v(2),St=v(3),E=v(4);   // wie schluessel() in gesichter_bauen.py, auch mit dessen Werten für fehlende Angaben
    const h=v(0)!=null?GS_HAUT[clamp(v(0),0,7)]:1;let f=v(1)!=null?GS_FARBE[clamp(v(1),0,7)]:1;
    const s=E===4?'iro':E===2?'dutt':E===3?'zoepfe':L==null||L===2?((St||0)>=2?'lockenkurz':'kurz'):L===0?'glatze':L===1?'rasiert':L===3?(St===3?'afro':St===2?'locken':'mittel'):(St===3?'afro':'lang');
    if(s==='glatze')f=0;return{h,f,s,b:[0,1,2,2,2,2,3][v(6)||0]||0};}
  const z=gesichtZuege(p),s=GS_FRISUR[z.fr]||'kurz';return{h:GS_HAUT[z.hi]||3,f:s==='glatze'?0:GS_FARBE[z.hf],s,b:z.bt};}
const gesichtSchluessel=m=>`h${m.h}_f${m.f}_${m.s}_b${m.b}`;
// Reihenfolge der Schlüssel, wenn einer fehlt (§7.3): erst ohne Bart, dann die Frisur gröber, dann die Haarfarbe. Die Haut bleibt immer.
// Am Ende steht immer „kurz, ohne Bart“ oder die Glatze, die das Bauskript für jede Haut und Haarfarbe macht.
function gesichtKandidaten(m){const L=[],add=x=>{const k=gesichtSchluessel(x);if(!L.includes(k))L.push(k);};add(m);let x=Object.assign({},m,{b:0});add(x);
  while(GS_GROEBER[x.s]){x=Object.assign({},x,{s:GS_GROEBER[x.s]});add(x);}
  while(GS_FARBE_GROEBER[x.f]!=null){x=Object.assign({},x,{f:GS_FARBE_GROEBER[x.f]});add(x);}
  return L;}
const gesichtBilderDa=()=>typeof GESICHTER!=='undefined'&&GESICHTER&&REGELN.darstellung.gesichtBilder!==false;
const GS_MEMO=new WeakMap();
// Wie nah ein Schlüssel an der gewünschten Frisur ist: erst die Kette der Vergröberung, dann kurz, dann der Rest; ohne Bart vor Bart (Prüfung ID14)
function gesichtNaehe(M,k){const s=k.split('_')[2],b=+k.slice(-1),kette=[M.s];let x=M.s;while(GS_GROEBER[x]){x=GS_GROEBER[x];kette.push(x);}const i=kette.indexOf(s);return(i>=0?i:s==='kurz'?kette.length:kette.length+5)*10+(b===M.b?0:b===0?1:2);}
function gesichtSpielerSchl(p){const m=GS_MEMO.get(p);if(m&&m.a===p.age&&m.t===p.team&&m.l===GESICHTER.sp)return m.k; /* m.l: neue Liste, neuer Schlüssel (Prüfung IC1) */
  const M=gesichtMerkmale(p),L=gesichtKandidaten(M),da=x=>!!(GESICHTER.sp[x]&&GESICHTER.sp[x].length),vor=`h${M.h}_f${M.f}_`;
  // erst mit derselben Haarfarbe (auch eine andere Frisur), dann erst eine andere Farbe, damit Grau grau bleibt (Prüfung IC11)
  const k=L.find(x=>da(x)&&x.startsWith(vor))||Object.keys(GESICHTER.sp).filter(x=>da(x)&&x.startsWith(vor)).sort((a,b)=>gesichtNaehe(M,a)-gesichtNaehe(M,b)||(a<b?-1:a>b?1:0))[0]||L.find(da)||null;
  GS_MEMO.set(p,{a:p.age,t:p.team,l:GESICHTER.sp,k});return k;}
// Fassung je Spieler: fest über den Namen; im selben Kader bekommt kein Gesicht zwei Spieler, solange es Fassungen gibt (§7.3)
function gesichtFassung(p,k){const n=GESICHTER.sp[k],vor=q=>hash32('gf|'+q.n+'|'+(q.nat||''))%n.length;
  if(n.length<2||p.team==null||p.team<0||typeof squad!=='function')return n[vor(p)];
  const mit=squad(p.team).filter(q=>q.pos&&gesichtSpielerSchl(q)===k).sort((a,b)=>a.id-b.id),belegt=new Set();
  for(const q of mit){let v=vor(q);for(let i=0;i<n.length&&belegt.has(v);i++)v=(v+1)%n.length;if(q.id===p.id)return n[v];belegt.add(v);}
  return n[vor(p)];}
// Trainer, Stab, Präsident: gleiches Geschlecht, dann Haut, Alter und Kleidung (Präsident im Anzug, sonst Jacke). Die Bilder aus dem Nachtrag
// (Phänotyp statt Hautstufe) passen zur Herkunft: dunkle Haut nimmt gern „schwarz“, Ostasien „ostasien“ und so weiter (N86).
// Haarfarbe, Frisur und Bart je Trainerbild, abgelesen aus den Prompts in gesichter_bauen.py (haar_m, haar_w, PHAENO); 'tuch' ist das Kopftuch
const GS_TR_HAAR={m35v1:'1,kurz,0',m35v2:'0,kurz,1',m45v1:'1,kurz,0',m45v2:'0,glatze,3',m55v1:'6,kurz,0',m55v2:'6,kurz,0',m65v1:'6,kurz,0',m65v2:'0,glatze,0',
  w35v1:'1,lang,0',w35v2:'4,dutt,0',w45v1:'0,mittel,0',w45v2:'5,mittel,0',w55v1:'6,kurz,0',w55v2:'4,mittel,0',w65v1:'6,kurz,0',w65v2:'6,dutt,0',
  schwarz_m35:'0,lockenkurz,3',schwarz_m45:'0,zoepfe,0',schwarz_m55:'6,afro,3',schwarz_m65:'0,glatze,3',schwarz_w35:'0,zoepfe,0',schwarz_w45:'0,afro,0',schwarz_w55:'0,dutt,0',schwarz_w65:'6,lockenkurz,0',
  schwarz2_m35:'0,zoepfe,0',schwarz2_m45:'0,afro,0',schwarz2_m55:'0,kurz,2',schwarz2_m65:'6,lockenkurz,0',schwarz2_w35:'0,dutt,0',schwarz2_w45:'0,lockenkurz,0',schwarz2_w55:'0,zoepfe,0',schwarz2_w65:'6,afro,0',
  ostasien_m35:'0,kurz,0',ostasien_m45:'0,mittel,0',ostasien_m55:'6,kurz,0',ostasien_m65:'6,kurz,0',ostasien_w35:'0,lang,0',ostasien_w45:'0,mittel,0',ostasien_w55:'0,kurz,0',ostasien_w65:'6,kurz,0',
  suedasien_m35:'0,kurz,3',suedasien_m45:'0,mittel,0',suedasien_m55:'6,kurz,2',suedasien_m65:'6,kurz,0',suedasien_w35:'0,lang,0',suedasien_w45:'0,dutt,0',suedasien_w55:'0,mittel,0',suedasien_w65:'6,dutt,0',
  nahost_m35:'0,kurz,3',nahost_m45:'0,kurz,3',nahost_m55:'6,kurz,0',nahost_m65:'6,kurz,3',nahost_w35:'0,lang,0',nahost_w45:'0,tuch,0',nahost_w55:'0,mittel,0',nahost_w65:'0,tuch,0'};
function gesichtTrHaar(id){const m=/^tr_([mw])_(?:h\d|([a-z0-9]+))_a(\d\d)_[a-z]+(?:_v(\d+))?$/.exec(id);if(!m)return null;const s=GS_TR_HAAR[m[2]?`${m[2]}_${m[1]}${m[3]}`:`${m[1]}${m[3]}v${m[4]}`];if(!s)return null;const[f,fr,b]=s.split(',');return{f:+f,s:fr,b:+b};}
function gesichtTrainerId(p){const L=GESICHTER.tr;if(!L||!L.length)return null;const m=gesichtMerkmale(p),g=p.w?'w':'m',a=p.age||45,kl=p.anzug?'anzug':'jacke',reg=typeof gesichtRegion==='function'?gesichtRegion(p.nat):'welt';
  let best=null,bs=-1e9;
  for(const e of L){const[id,eg,ea,eh,ph,ek]=e;if(eg!==g)continue;const dh=Math.abs(eh-m.h);if(dh>1)continue;
    const passt=!ph?0:ph==='ostasien'?(reg==='ostasien'?5:-9):ph==='suedasien'?(reg==='welt'&&m.h>=3?2:-6):ph==='nahost'?(reg==='nordafrika_nahost'?5:-6):(m.h>=4&&(reg==='subsahara'||reg==='mittelamerika_karibik'||m.s==='afro'||m.s==='locken'||m.s==='zoepfe'||m.h===5)?3:-6);
    const H=gesichtTrHaar(id),haar=H?(H.f===m.f?2:(H.f===6)!==(m.f===6)?-2:0)+(H.s===m.s?2:0)+(H.b===m.b?1:0):0;
    const sc=(dh?0:4)-Math.abs(ea-a)/5+(ek===kl?3:0)+passt+haar+(hash32('gt|'+p.n+'|'+(p.gs||0)+'|'+id)%100)/1000;if(sc>bs){bs=sc;best=id;}}
  return best;}
const gesichtFarbe=t=>t>=2000&&typeof avVon==='function'?((avVon(t)||{}).farbe||'#5a6b85'):S&&S.teams&&S.teams[t]?S.teams[t].col:'#5a6b85';
// Wappen als SVG-Teil auf der Brust: echtes Bild oder die Form aus ansichten.js, ohne Kürzel
function gesichtWappen(t){if(t==null||t<0||!S||!S.teams)return'';const T=t<2000?S.teams[t]:null,v=t>=2000&&typeof avVon==='function'?avVon(t):null,sh=T?T.sh:'',col=T?T.col:v&&v.farbe||'#7a8699';
  const eig=(sh&&typeof eigenesWappen==='function'&&eigenesWappen(sh))||(typeof wappenDatei==='function'?wappenDatei(sh,v&&v.name):null);
  if(eig)return`<image href="${eig}" width="48" height="56" preserveAspectRatio="xMidYMid meet"/>`;
  if(typeof WAPPEN_FORM==='undefined')return'';const d=WAPPEN_FORM[hash32('wappen|'+(sh||t))%WAPPEN_FORM.length],ink=typeof farbHell==='function'&&farbHell(col)>0.2?'#141b26':'#ffffff';
  return`<path d="${d}" fill="${col}" stroke="#23314a" stroke-width="2"/><path d="${d}" fill="none" stroke="${ink}" stroke-width="2.6" transform="translate(3.84 4.48) scale(.84)"/>`;}
// Das Bild: ein Streifen aus vier Feldern zu 256×256 (gesichter_webp.py): Gesicht | Schatten des Trikots | Trikot als Maske | Kragen als Maske.
// Das Spiel legt die Vereinsfarbe unter die Trikot-Maske, den Kragen in der zweiten Farbe darüber, dann Schatten, Gesicht und Wappen. Ohne Canvas, ohne Zwischenspeicher.
// Einfache Bilder aus ComfyUI (ohne gesichter_webp.py): ein SVG-Filter färbt Magenta im Spiel um. Maske aus dem Farbton (rot und blau hoch, grün niedrig),
// die Helligkeit des Magentas bleibt als Schatten erhalten (Vereinsfarbe × Helligkeit, das Magenta der Bilder ergibt etwa die Vereinsfarbe). Ohne Canvas, geht auch mit file://.
// Maske: rot deutlich über grün UND blau deutlich über grün (6(R−G)−1 und 8(B−G)−0,6, beide nötig), so bleiben Rot, Blau und Lippen außen vor (Prüfung ID11).
const gesichtFilter=(fid,farbe)=>`<filter id="${fid}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 6 -6 0 0 -1" result="m1"/><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -8 8 0 -0.6" result="m2"/><feComposite in="m1" in2="m2" operator="in" result="m"/><feColorMatrix in="SourceGraphic" type="matrix" values="0.69 1.36 0.25 0 0 0.69 1.36 0.25 0 0 0.69 1.36 0.25 0 0 0 0 0 1 0" result="g"/><feFlood flood-color="${farbe}" result="f"/><feComposite in="f" in2="g" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="fg"/><feComposite in="fg" in2="m" operator="in" result="neu"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="neu"/></feMerge></filter>`;
let GS_NR=0; // Zähler für eindeutige ids der Masken (Prüfung IC9), nur Oberfläche
function gesichtBild(id,px,farbe,team,laune){const nr=++GS_NR,src=`${GESICHTER.pfad||'bilder/gesichter/'}${id}.webp`,an=(GESICHTER.an&&GESICHTER.an[id])||[168,226],
    kr=typeof farbHell==='function'&&farbHell(farbe)>0.35?'#23314a':'#ffffff',bild=x=>`<image href="${src}" x="${x}" y="0" width="1024" height="256"/>`,
    maske=(k,x)=>`<mask id="${k}-${id}-${nr}" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256">${bild(x)}</mask>`,wp=gesichtWappen(team);
  const wappen=wp?`<svg x="${an[0]-12}" y="${an[1]-14}" width="24" height="28" viewBox="0 0 48 56">${wp}</svg>`:'',lau=laune!=null?gesichtLaune(laune):'';
  if(GESICHTER.st&&!GESICHTER.st[id])return`<svg class="gs gsb" viewBox="21 0 214 256" width="${px}" height="${Math.round(px*1.2)}" aria-hidden="true" focusable="false"><defs>${gesichtFilter(`gf-${id}-${nr}`,farbe)}</defs><image href="${src}" x="0" y="0" width="256" height="256" filter="url(#gf-${id}-${nr})"/>${wappen}${lau}</svg>`; /* einfaches Bild */
  return`<svg class="gs gsb" viewBox="21 0 214 256" width="${px}" height="${Math.round(px*1.2)}" aria-hidden="true" focusable="false"><defs>${maske('gm',-512)}${maske('gk',-768)}</defs><rect width="256" height="256" fill="${farbe}" mask="url(#gm-${id}-${nr})"/><rect width="256" height="256" fill="${kr}" mask="url(#gk-${id}-${nr})"/>${bild(-256)}${bild(0)}${wp?`<svg x="${an[0]-12}" y="${an[1]-14}" width="24" height="28" viewBox="0 0 48 56">${wp}</svg>`:''}${laune!=null?gesichtLaune(laune):''}</svg>`;}
// Stimmung (K35d N53) auf dem Bild: kleines Gesicht unten links, grün froh, gelb neutral, rot unzufrieden (Prüfung IC4)
function gesichtLaune(l){const x=clamp(+l||0,-1,1);return`<g transform="translate(52 216)"><circle r="19" fill="${x>0.3?'#5cbf68':x<-0.2?'#e2483d':'#ffc531'}" stroke="#23314a" stroke-width="3"/><circle cx="-6" cy="-4" r="2.6" fill="#23314a"/><circle cx="6" cy="-4" r="2.6" fill="#23314a"/><path d="M-8 6Q0 ${+(6+x*9).toFixed(1)} 8 6" fill="none" stroke="#23314a" stroke-width="3" stroke-linecap="round"/></g>`;}
function gesichtAlsBild(p,px){if(!gesichtBilderDa())return'';
  const spieler=p.pos!=null&&p.id!=null,k=spieler?gesichtSpielerSchl(p):null,id=spieler?(k?`sp_${k}_v${gesichtFassung(p,k)}`:null):p.bild&&GESICHTER.tr&&GESICHTER.tr.some(e=>e[0]===p.bild)?p.bild:gesichtTrainerId(p); /* p.bild: fest gewähltes Bild (Trainer aus dem Einstieg, K35f W5f1) */
  if(!id)return'';const t=p.team!=null&&p.team>=0?p.team:null;return gesichtBild(id,px,t!=null?gesichtFarbe(t):'#2e9e57',t,p.laune);}
