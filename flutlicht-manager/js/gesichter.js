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
function gesicht(p,px=56){if(!p||typeof AUSSEHEN==='undefined')return'';
  const A=AUSSEHEN,reg=A.regionen[gesichtRegion(p.nat)]||A.regionen.welt,u=m=>gesichtWurf(p,m),r=(m,a,b)=>+(a+(b-a)*u(m)).toFixed(1),alter=p.age||25;
  const E=echtesAussehen(p),farbe=i=>i===7?A.grau:A.haar[clamp(i,0,A.haar.length-1)];
  const hi=E&&E.haut!=null?clamp(E.haut,0,A.haut.length-1):gesichtWahl(u('haut'),reg.haut),haut=A.haut[hi],hautD=gesichtMisch(haut,0.14),linie=gesichtMisch(haut,0.38);
  const grau=E&&E.haar!=null?E.haar===7:!E&&alter>=A.grauAb&&u('grau')<(alter-A.grauAb+1)*A.grauJeJahr,haarW=gesichtWahl(u('haar'),reg.haar); // mit echten Daten nur grau, wenn es dort steht
  const haar=grau?A.grau:E&&E.haar!=null?farbe(E.haar):A.haar[haarW];
  const braueF=E&&E.braueF!=null?farbe(E.braueF):haar,bartF=E&&E.bartF!=null?farbe(E.bartF):haar;
  const tm=p.team>=0&&p.team<1000&&S.teams[p.team]?S.teams[p.team].col:'#5a6b85';
  const w=E&&E.form!=null?r('w',[26,27.6,29.4][E.form]||26,[27.6,29.4,31][E.form]||31):r('w',26,31),h=r('h',33,38),cy=58,top=cy-h,unten=cy+h,kn=0.62-0.22*u('kinn'); // Gesichtsform schmal, normal, breit
  const kopf=`M50 ${top}C${50+w*1.1} ${top} ${50+w} ${cy+h*0.35} ${+(50+w*kn).toFixed(1)} ${+(cy+h*0.82).toFixed(1)}Q50 ${unten+3} ${+(50-w*kn).toFixed(1)} ${+(cy+h*0.82).toFixed(1)}C${50-w} ${cy+h*0.35} ${50-w*1.1} ${top} 50 ${top}Z`;
  // Frisur
  const fw=FRISUREN.map(([k,g])=>g+(alter>=30&&(k==='kahl'||k==='geheimrats')?8:0)),frW=FRISUREN[gesichtWahl(u('frisur'),fw)][0];
  const fr=frisurEcht(E,u)||(E&&E.haar!=null&&frW==='kahl'?'kurz':frW); // echte Frisur zuerst, echte Haare nie kahl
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
  const auge=x=>`<ellipse cx="${x}" cy="${ey}" rx="${ew}" ry="${+(ew*ef).toFixed(1)}" fill="#ffffff"/><circle cx="${x}" cy="${ey}" r="${pr}" fill="${pup}"/>`;
  const by=+(ey-r('bd',6,9)).toFixed(1),bl=r('bl',5,7),bt=p.laune!=null?clamp(p.laune,-1,1)*2.2:r('bt',-2.5,2.5),bw=E&&E.braueD!=null?[1.8,2.6,3.4][E.braueD]||2.6:r('bw',1.8,3.4);
  const braue=s=>`<path d="M${+(50+s*(ex+bl)).toFixed(1)} ${+(by+bt*0.3).toFixed(1)}L${+(50+s*(ex-bl)).toFixed(1)} ${+(by-bt).toFixed(1)}" stroke="${braueF}" stroke-width="${bw}" stroke-linecap="round"/>`;
  const ny=+(cy+r('nl',8,13)).toFixed(1),nw=r('nw',2.5,5),nt=Math.floor(u('nt')*4);
  const nase=nt===0?`<path d="M50 ${ey+3}L${+(50-nw).toFixed(1)} ${ny}L50 ${+(ny+1).toFixed(1)}" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linejoin="round"/>`
    :nt===1?`<path d="M${+(50-nw).toFixed(1)} ${ny}Q50 ${+(ny+3).toFixed(1)} ${+(50+nw).toFixed(1)} ${ny}" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linecap="round"/>`
    :nt===2?`<path d="M50 ${ey+3}L50 ${ny}M${+(50-nw).toFixed(1)} ${+(ny+1).toFixed(1)}h1.5M${+(50+nw-1.5).toFixed(1)} ${+(ny+1).toFixed(1)}h1.5" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linecap="round"/>`
    :`<circle cx="50" cy="${ny}" r="${+(nw*0.6).toFixed(1)}" fill="${linie}" fill-opacity=".55"/>`;
  const my=+(cy+h*0.55+r('my',-1,2)).toFixed(1),mw=r('mw',5,9),ms=p.laune!=null?clamp(p.laune,-1,1)*4.5:r('ms',-1.5,4); /* Laune (K35d N53): Mund und Brauen */
  const mund=`<path d="M${+(50-mw).toFixed(1)} ${my}Q50 ${+(my+ms).toFixed(1)} ${+(50+mw).toFixed(1)} ${my}" fill="none" stroke="#7a3b32" stroke-width="${r('mt',1.8,3)}" stroke-linecap="round"/>`;
  // Bart: echt (0 kein, 1 Stoppeln, 2 Schnauzer, 3 Ziegenbart, 4 Schnauzer und Ziegenbart, 5 Ring, 6 Vollbart) oder gewürfelt
  const kinnBart=`M${+(50-w*0.95).toFixed(1)} ${cy+4}C${+(50-w*0.9).toFixed(1)} ${+(cy+h*0.7).toFixed(1)} ${+(50-w*0.5).toFixed(1)} ${unten} 50 ${unten+1}C${+(50+w*0.5).toFixed(1)} ${unten} ${+(50+w*0.9).toFixed(1)} ${+(cy+h*0.7).toFixed(1)} ${+(50+w*0.95).toFixed(1)} ${cy+4}C${+(50+w*0.6).toFixed(1)} ${+(cy+h*0.55).toFixed(1)} ${+(50-w*0.6).toFixed(1)} ${+(cy+h*0.55).toFixed(1)} ${+(50-w*0.95).toFixed(1)} ${cy+4}Z`;
  const stoppeln=`<path d="${kinnBart}" fill="${bartF}" fill-opacity=".28"/>`,voll=`<path d="${kinnBart}" fill="${bartF}" fill-opacity=".9"/>`;
  const schnauzer=breit=>`<path d="M${+(50-mw-1).toFixed(1)} ${+(my-2).toFixed(1)}Q50 ${+(my-(breit?8:6)).toFixed(1)} ${+(50+mw+1).toFixed(1)} ${+(my-2).toFixed(1)}Q50 ${+(my-(breit?2:3)).toFixed(1)} ${+(50-mw-1).toFixed(1)} ${+(my-2).toFixed(1)}Z" fill="${bartF}"/>`;
  const ziege=`<path d="M${+(50-mw*0.6).toFixed(1)} ${+(my+3).toFixed(1)}Q50 ${+(my+1.5).toFixed(1)} ${+(50+mw*0.6).toFixed(1)} ${+(my+3).toFixed(1)}L${+(50+mw*0.45).toFixed(1)} ${unten-1}Q50 ${unten+3} ${+(50-mw*0.45).toFixed(1)} ${unten-1}Z" fill="${bartF}"/>`;
  let bart='';
  if(E&&E.bart!=null){const b=E.bart;bart=b===1?stoppeln:b===6?voll:b===2?schnauzer(E.schnauzer===2):b===3?ziege:b===4||b===5?schnauzer(E.schnauzer===2)+ziege:'';}
  else if(alter>=19&&u('bart')<0.38){const bt2=Math.floor(u('bartart')*3);bart=bt2===0?stoppeln:bt2===1?voll:schnauzer(false);}
  const hals=`<rect x="${+(50-w*0.42).toFixed(1)}" y="${+(cy+h*0.6).toFixed(1)}" width="${+(w*0.84).toFixed(1)}" height="22" fill="${hautD}"/>`;
  const sy=unten+4,trikot=`<path d="M8 120C10 102 30 ${sy} 50 ${sy}C70 ${sy} 90 102 92 120Z" fill="${tm}"/><path d="M42 ${sy}L50 ${sy+8}L58 ${sy}" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="2"/>`;
  const ohren=`<ellipse cx="${+(50-w+1).toFixed(1)}" cy="${cy+2}" rx="4.5" ry="7" fill="${hautD}"/><ellipse cx="${+(50+w-1).toFixed(1)}" cy="${cy+2}" rx="4.5" ry="7" fill="${hautD}"/>`;
  return`<svg class="gs" viewBox="0 0 100 120" width="${px}" height="${Math.round(px*1.2)}" aria-hidden="true" focusable="false">${trikot}${hals}${hinten}${ohren}<path d="${kopf}" fill="${haut}"/>${bart}${mund}${nase}${auge(+(50-ex).toFixed(1))}${auge(+(50+ex).toFixed(1))}${braue(-1)}${braue(1)}${vorne}</svg>`;}
// Gesicht des Trainers überall gleich (Büro, Zeitung, K35d N47); alte Spielstände ohne S.mgrAus wie bisher aus dem Würfel. Hier, weil der Rauchtest start.js nicht lädt (Prüfung HX1)
const trainerGesicht=(px,team)=>gesicht({n:S.mgr,nat:'GER',age:S.mgrAlter||45,team:team==null?S.my:team,gs:S.mgrGs||0,aus:S.mgrAus},px);
