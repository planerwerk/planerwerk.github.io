// Spielergesichter (K39 §3.2, W5e5): Comic-Gesicht aus einem Baukasten, fest an den Spieler gebunden (Name und Nation, in jeder Karriere gleich).
// Teile: Kopfform, Ohren, Augen, Brauen, Nase, Mund, Frisur, Bart, Trikot in der Vereinsfarbe. Haut- und Haarfarbe nach Herkunftsregion gewichtet
// (daten/aussehen.js, deine Vorgabe vom 18.11.), graue Haare und Geheimratsecken mit dem Alter. Frisuren und Bärte hängen nicht von der Herkunft ab.
// Kein Porträt echter Personen: nur grobe Merkmale (PLAN §4, § 22 KUG). Echte Spieler (p.tm) bekommen seit K35c D2 die groben Stufen aus daten/echt.js,
// leere Werte bleiben gewürfelt. Ohne Spielzufall: alle Würfe aus hash32, keine Wirkung aufs Spiel.
// Rein dekorativ (aria-hidden), der Name steht immer daneben.
const gesichtWurf=(p,m)=>mix32(hash32(`gesicht|${p.n}|${p.nat||''}|${m}`),7)/4294967296; // nachgemischt, sonst hängen die Merkmale zusammen (Prüfung FX1)
const gesichtWahl=(u,w)=>{const s=w.reduce((a,b)=>a+b,0);let x=u*s;for(let i=0;i<w.length;i++){x-=w[i];if(x<0)return i;}return w.length-1;};
const gesichtRegion=nat=>{const R=AUSSEHEN.region;for(const k in R)if((' '+R[k]+' ').includes(' '+nat+' '))return k;return'welt';};
const gesichtMisch=(hex,f)=>{const m=/^#([0-9a-f]{6})$/i.exec(hex||'');if(!m)return hex;return'#'+[0,2,4].map(i=>Math.round(parseInt(m[1].substr(i,2),16)*(1-f)).toString(16).padStart(2,'0')).join('');};
// Frisuren: Name und Grundgewicht; ab 30 Jahren werden Glatze und Geheimratsecken wahrscheinlicher
const FRISUREN=[['kahl',3],['stoppel',10],['kurz',22],['scheitel',14],['tolle',10],['locken',9],['afro',6],['lang',6],['dutt',3],['geheimrats',4],['irokese',2],['undercut',13]];
// Echtes Aussehen (K35c D2): Farbnamen wie in daten/echt.js, Reihenfolge wie AUSSEHEN.haar. Einmal je Spieler gelesen und gemerkt.
const GESICHT_FARBEN=['schwarz','dunkelbraun','braun','hellbraun','dunkelblond','blond','rot'];let GESICHT_ECHT=null;
function gesichtEcht(p){if(p.tm==null||typeof ECHT==='undefined')return null;
  if(!GESICHT_ECHT){GESICHT_ECHT=new Map();for(const k in ECHT){const e=ECHT[k];if(e[4])GESICHT_ECHT.set(e[0],e[4]);}}
  const s=GESICHT_ECHT.get(p.tm);if(!s||typeof s!=='string')return s||null;
  const[haut,haar,laenge,struktur,extra,ecken,bart,schnauzer,bartF,braueF,braueD,form,augen]=s.split('|');
  const o={haut:haut===''?null:+haut,haar,laenge,struktur,extra,ecken:ecken==='1',bart,schnauzer,bartF,braueF,braueD,form,augen};GESICHT_ECHT.set(p.tm,o);return o;}
// Frisur aus Länge, Struktur und Besonderheit; null heißt würfeln
function gesichtFrisurEcht(e){const l=e.laenge,s=e.struktur,x=e.extra;if(l==='glatze')return'kahl';if(x==='irokese'||x==='dutt'||x==='zoepfe')return x;if(l==='rasiert')return'stoppel';
  if(l==='lang')return s==='kraus'?'afro':'lang';if(l==='mittel')return s==='kraus'?'afro':s==='lockig'?'locken':x==='seiten_kurz'?'tolle':'scheitel';
  if(s==='kraus')return'kraus_kurz';if(s==='lockig')return'locken_kurz';if(e.ecken)return'geheimrats';if(x==='seiten_kurz')return'seiten_kurz';return s==='wellig'?'scheitel':l==='kurz'?'kurz':null;}
function gesicht(p,px=56){if(!p||typeof AUSSEHEN==='undefined')return'';
  const A=AUSSEHEN,reg=A.regionen[gesichtRegion(p.nat)]||A.regionen.welt,u=m=>gesichtWurf(p,m),r=(m,a,b)=>+(a+(b-a)*u(m)).toFixed(1),alter=p.age||25,E=gesichtEcht(p)||{};
  const hi=E.haut!=null?E.haut:gesichtWahl(u('haut'),reg.haut),haut=A.haut[hi],hautD=gesichtMisch(haut,0.14),linie=gesichtMisch(haut,0.38);
  const grau=alter>=A.grauAb&&u('grau')<(alter-A.grauAb+1)*A.grauJeJahr,farbe=k=>k==='grau'?A.grau:GESICHT_FARBEN.includes(k)?A.haar[GESICHT_FARBEN.indexOf(k)]:null;
  const haar=farbe(E.haar)||(grau?A.grau:A.haar[gesichtWahl(u('haar'),reg.haar)]),bartC=farbe(E.bartF)||haar,braueC=farbe(E.braueF)||haar;
  const tm=p.team>=0&&p.team<1000&&S.teams[p.team]?S.teams[p.team].col:'#5a6b85';
  const w=E.form==='schmal'?26.5:E.form==='breit'?30.5:E.form==='normal'?28.5:r('w',26,31),h=r('h',33,38),cy=58,top=cy-h,unten=cy+h,kn=0.62-0.22*u('kinn');
  const kopf=`M50 ${top}C${50+w*1.1} ${top} ${50+w} ${cy+h*0.35} ${+(50+w*kn).toFixed(1)} ${+(cy+h*0.82).toFixed(1)}Q50 ${unten+3} ${+(50-w*kn).toFixed(1)} ${+(cy+h*0.82).toFixed(1)}C${50-w} ${cy+h*0.35} ${50-w*1.1} ${top} 50 ${top}Z`;
  // Frisur
  const fw=FRISUREN.map(([k,g])=>g+(alter>=30&&(k==='kahl'||k==='geheimrats')?8:0)),fr=gesichtFrisurEcht(E)||FRISUREN[gesichtWahl(u('frisur'),fw)][0];
  const kappe=(yf,schlaefe,deck)=>`<path d="M${+(50-w*1.02).toFixed(1)} ${+(cy-h*schlaefe).toFixed(1)}C${+(50-w*1.08).toFixed(1)} ${+(top-h*0.25).toFixed(1)} ${+(50+w*1.08).toFixed(1)} ${+(top-h*0.25).toFixed(1)} ${+(50+w*1.02).toFixed(1)} ${+(cy-h*schlaefe).toFixed(1)}C${+(50+w*0.75).toFixed(1)} ${yf} ${+(50-w*0.75).toFixed(1)} ${yf} ${+(50-w*1.02).toFixed(1)} ${+(cy-h*schlaefe).toFixed(1)}Z" fill="${haar}"${deck<1?` fill-opacity="${deck}"`:''}/>`;
  const yf=+(cy-h*0.45).toFixed(1);let hinten='',vorne='';
  if(fr==='stoppel')vorne=kappe(yf,0.2,0.45);
  else if(fr==='kurz')vorne=kappe(yf,0.2,1);
  else if(fr==='scheitel')vorne=kappe(yf,0.2,1)+`<ellipse cx="${+(50-w*0.35).toFixed(1)}" cy="${yf}" rx="${+(w*0.6).toFixed(1)}" ry="5" fill="${haar}"/>`;
  else if(fr==='tolle')vorne=kappe(yf,0.2,1)+`<ellipse cx="${+(50+w*0.15).toFixed(1)}" cy="${+(top-h*0.1).toFixed(1)}" rx="${+(w*0.62).toFixed(1)}" ry="${+(h*0.22).toFixed(1)}" fill="${haar}"/>`;
  else if(fr==='locken'){vorne=kappe(yf,0.2,1);for(let i=0;i<7;i++){const a=(200+i*23.3)*Math.PI/180;vorne+=`<circle cx="${+(50+w*1.0*Math.cos(a)).toFixed(1)}" cy="${+(cy-h*0.35+h*0.75*Math.sin(a)).toFixed(1)}" r="6.5" fill="${haar}"/>`;}}
  else if(fr==='locken_kurz'){vorne=kappe(yf,0.42,1); /* kurze Locken bis in die Stirn, Seiten kurz */
    for(let i=0;i<9;i++){const a=(200+i*17.5)*Math.PI/180;vorne+=`<circle cx="${+(50+w*0.88*Math.cos(a)).toFixed(1)}" cy="${+(cy-h*0.5+h*0.52*Math.sin(a)).toFixed(1)}" r="4.4" fill="${haar}"/>`;}
    for(let i=0;i<5;i++){const x=50-w*0.56+i*w*0.28;vorne+=`<circle cx="${+x.toFixed(1)}" cy="${+(yf+1.5+(i%2)*1.2).toFixed(1)}" r="3.6" fill="${haar}"/>`;}}
  else if(fr==='seiten_kurz')vorne=kappe(yf,0.2,0.35)+kappe(yf,0.42,1); /* oben voll bis zur Stirn, nur die Schläfen kurz (echte Spieler, statt undercut) */
  else if(fr==='kraus_kurz'){vorne=kappe(yf,0.25,1); /* kurzes krauses Haar: gekräuselter Rand */
    for(let i=0;i<11;i++){const a=(192+i*15.6)*Math.PI/180;vorne+=`<circle cx="${+(50+w*0.98*Math.cos(a)).toFixed(1)}" cy="${+(cy-h*0.42+h*0.62*Math.sin(a)).toFixed(1)}" r="3" fill="${haar}"/>`;}}
  else if(fr==='zoepfe'){vorne=kappe(yf,0.2,1); /* Zöpfe oder Dreadlocks: Strähnen hinter dem Kopf */
    for(const s of[-1,1])for(let i=0;i<3;i++){const x=+(50+s*w*(0.78+i*0.16)).toFixed(1);hinten+=`<rect x="${+(x-2.2).toFixed(1)}" y="${+(cy-h*0.55).toFixed(1)}" width="4.4" height="${+(h*(1.25-i*0.12)).toFixed(1)}" rx="2.2" fill="${haar}"/>`;}}
  else if(fr==='afro'){hinten=`<ellipse cx="50" cy="${+(cy-h*0.45).toFixed(1)}" rx="${+(w*1.35).toFixed(1)}" ry="${+(h*0.95).toFixed(1)}" fill="${haar}"/>`;vorne=kappe(yf,0.2,1);}
  else if(fr==='lang'){const seite=s=>`<path d="M${+(50+s*w*1.05).toFixed(1)} ${+(cy-h*0.3).toFixed(1)}L${+(50+s*w*1.12).toFixed(1)} ${+(cy+h*0.95).toFixed(1)}L${+(50+s*w*0.7).toFixed(1)} ${+(cy+h*0.95).toFixed(1)}L${+(50+s*w*0.75).toFixed(1)} ${+(cy-h*0.1).toFixed(1)}Z" fill="${haar}"/>`;hinten=seite(-1)+seite(1);vorne=kappe(yf,0.2,1);}
  else if(fr==='dutt')vorne=kappe(yf,0.2,1)+`<circle cx="50" cy="${+(top-h*0.22).toFixed(1)}" r="8" fill="${haar}"/>`;
  else if(fr==='geheimrats')vorne=kappe(+(cy-h*0.8).toFixed(1),0.25,1);
  else if(fr==='irokese')vorne=kappe(yf,0.2,0.3)+`<rect x="45" y="${+(top-h*0.3).toFixed(1)}" width="10" height="${+(h*0.75).toFixed(1)}" rx="5" fill="${haar}"/>`;
  else if(fr==='undercut')vorne=kappe(yf,0.2,0.4)+kappe(+(cy-h*0.6).toFixed(1),0.45,1);
  // Gesicht
  const ey=+(cy-1+r('ey',-2,2)).toFixed(1),ex=+(w*r('ex',0.36,0.44)).toFixed(1),es=r('es',3.4,4.6),ef=r('ef',0.55,0.95),ew=+(es+1.6).toFixed(1);
  const pup=E.augen==='dunkel'?'#2b1d14':E.augen==='hell'?(u('aug2')<0.6?'#3d6e9c':'#4f7a4f'):hi<=2&&u('aug')<0.35?(u('aug2')<0.6?'#3d6e9c':'#4f7a4f'):'#2b1d14',pr=+Math.min(2.4,ew*ef*0.85).toFixed(1);
  const auge=x=>`<ellipse cx="${x}" cy="${ey}" rx="${ew}" ry="${+(ew*ef).toFixed(1)}" fill="#ffffff"/><circle cx="${x}" cy="${ey}" r="${pr}" fill="${pup}"/>`;
  const by=+(ey-r('bd',6,9)).toFixed(1),bl=r('bl',5,7),bt=r('bt',-2.5,2.5),bw=E.braueD==='duenn'?1.9:E.braueD==='mittel'?2.6:E.braueD==='kraeftig'?3.5:r('bw',1.8,3.4);
  const braue=s=>`<path d="M${+(50+s*(ex+bl)).toFixed(1)} ${+(by+bt*0.3).toFixed(1)}L${+(50+s*(ex-bl)).toFixed(1)} ${+(by-bt).toFixed(1)}" stroke="${braueC}" stroke-width="${bw}" stroke-linecap="round"/>`;
  const ny=+(cy+r('nl',8,13)).toFixed(1),nw=r('nw',2.5,5),nt=Math.floor(u('nt')*4);
  const nase=nt===0?`<path d="M50 ${ey+3}L${+(50-nw).toFixed(1)} ${ny}L50 ${+(ny+1).toFixed(1)}" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linejoin="round"/>`
    :nt===1?`<path d="M${+(50-nw).toFixed(1)} ${ny}Q50 ${+(ny+3).toFixed(1)} ${+(50+nw).toFixed(1)} ${ny}" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linecap="round"/>`
    :nt===2?`<path d="M50 ${ey+3}L50 ${ny}M${+(50-nw).toFixed(1)} ${+(ny+1).toFixed(1)}h1.5M${+(50+nw-1.5).toFixed(1)} ${+(ny+1).toFixed(1)}h1.5" fill="none" stroke="${linie}" stroke-width="1.8" stroke-linecap="round"/>`
    :`<circle cx="50" cy="${ny}" r="${+(nw*0.6).toFixed(1)}" fill="${linie}" fill-opacity=".55"/>`;
  const my=+(cy+h*0.55+r('my',-1,2)).toFixed(1),mw=r('mw',5,9),ms=r('ms',-1.5,4);
  const mund=`<path d="M${+(50-mw).toFixed(1)} ${my}Q50 ${+(my+ms).toFixed(1)} ${+(50+mw).toFixed(1)} ${my}" fill="none" stroke="#7a3b32" stroke-width="${r('mt',1.8,3)}" stroke-linecap="round"/>`;
  // Bart (K35c D2): kein, stoppeln, schnauzer (schmal oder breit), ziegenbart, schnauzer_ziegenbart, ring, vollbart. Erfundene: wie bisher gewürfelt
  const bartArt=E.bart||(alter>=19&&u('bart')<0.38?['stoppeln','vollbart','schnauzer'][Math.floor(u('bartart')*3)]:'kein'),f1=v=>+v.toFixed(1);
  const kinnBart=`M${f1(50-w*0.95)} ${cy+4}C${f1(50-w*0.9)} ${f1(cy+h*0.7)} ${f1(50-w*0.5)} ${unten} 50 ${unten+1}C${f1(50+w*0.5)} ${unten} ${f1(50+w*0.9)} ${f1(cy+h*0.7)} ${f1(50+w*0.95)} ${cy+4}C${f1(50+w*0.6)} ${f1(cy+h*0.55)} ${f1(50-w*0.6)} ${f1(cy+h*0.55)} ${f1(50-w*0.95)} ${cy+4}Z`;
  const br=E.schnauzer==='breit',sw=br?Math.max(mw+2.5,w*0.4):Math.max(mw+1,w*0.32),sT=br?4:2.4,sd=br?2:0.8,yb=my-1.4; /* schmal: flach, aber über die ganze Oberlippe */
  const schn=`<path d="M${f1(50-sw)} ${f1(yb+sd)}Q${f1(50-sw*0.5)} ${f1(yb-0.2)} 50 ${f1(yb)}Q${f1(50+sw*0.5)} ${f1(yb-0.2)} ${f1(50+sw)} ${f1(yb+sd)}Q${f1(50+sw*0.75)} ${f1(yb-sT*0.9)} ${f1(50+sw*0.4)} ${f1(yb-sT)}Q${f1(50+sw*0.12)} ${f1(yb-sT-0.2)} 50 ${f1(yb-sT+0.6)}Q${f1(50-sw*0.12)} ${f1(yb-sT-0.2)} ${f1(50-sw*0.4)} ${f1(yb-sT)}Q${f1(50-sw*0.75)} ${f1(yb-sT*0.9)} ${f1(50-sw)} ${f1(yb+sd)}Z" fill="${bartC}" stroke="${bartC}" stroke-width=".8" stroke-linejoin="round"/>`;
  const ziege=`<path d="M${f1(50-mw*0.2)} ${f1(my+3)}L${f1(50+mw*0.2)} ${f1(my+3)}L${f1(50+mw*0.42)} ${unten-2}Q50 ${unten+1.5} ${f1(50-mw*0.42)} ${unten-2}Z" fill="${bartC}" fill-opacity=".9"/>`;
  const ring=`<path fill-rule="evenodd" d="M${f1(50-mw-1.5)} ${f1(my-2.5)}Q50 ${f1(my-6.5)} ${f1(50+mw+1.5)} ${f1(my-2.5)}L${f1(50+mw*0.7)} ${unten-1.5}Q50 ${unten+2} ${f1(50-mw*0.7)} ${unten-1.5}Z M${f1(50-mw+0.5)} ${f1(my-0.8)}Q50 ${f1(my-3.2)} ${f1(50+mw-0.5)} ${f1(my-0.8)}Q${f1(50+mw*0.45)} ${f1(my+3.4)} 50 ${f1(my+3.6)}Q${f1(50-mw*0.45)} ${f1(my+3.4)} ${f1(50-mw+0.5)} ${f1(my-0.8)}Z" fill="${bartC}" fill-opacity=".9"/>`;
  const bart={kein:'',stoppeln:`<path d="${kinnBart}" fill="${bartC}" fill-opacity=".28"/>`,vollbart:`<path d="${kinnBart}" fill="${bartC}" fill-opacity=".9"/>`,schnauzer:schn,ziegenbart:ziege,schnauzer_ziegenbart:schn+ziege,ring}[bartArt]||'';
  const hals=`<rect x="${+(50-w*0.42).toFixed(1)}" y="${+(cy+h*0.6).toFixed(1)}" width="${+(w*0.84).toFixed(1)}" height="22" fill="${hautD}"/>`;
  const sy=unten+4,trikot=`<path d="M8 120C10 102 30 ${sy} 50 ${sy}C70 ${sy} 90 102 92 120Z" fill="${tm}"/><path d="M42 ${sy}L50 ${sy+8}L58 ${sy}" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="2"/>`;
  const ohren=`<ellipse cx="${+(50-w+1).toFixed(1)}" cy="${cy+2}" rx="4.5" ry="7" fill="${hautD}"/><ellipse cx="${+(50+w-1).toFixed(1)}" cy="${cy+2}" rx="4.5" ry="7" fill="${hautD}"/>`;
  return`<svg class="gs" viewBox="0 0 100 120" width="${px}" height="${Math.round(px*1.2)}" aria-hidden="true" focusable="false">${trikot}${hals}${hinten}${ohren}<path d="${kopf}" fill="${haut}"/>${bart}${mund}${nase}${auge(+(50-ex).toFixed(1))}${auge(+(50+ex).toFixed(1))}${braue(-1)}${braue(1)}${vorne}</svg>`;}
