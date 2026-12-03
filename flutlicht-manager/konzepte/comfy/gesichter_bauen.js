// Bauskript für die Gesichter (W5d14, K35d §7.3 und §7.4; 3.12.2026, popolupo, vorläufig).
// Liest die Spielwelt (echte Spieler aus daten/spieler-tm.js, erfundene aus dem Würfel nach daten/aussehen.js) und schreibt die Prompts für ComfyUI:
//   konzepte/comfy/gesichter.jsonl  (für: python comfy_stapel.py bild gesichter.jsonl)
// Die Schlüssel kommen aus gesichtMerkmale in js/gesichter.js, also aus derselben Funktion wie im Spiel.
// Welche Bilder es dann wirklich gibt, schreibt gesichter_webp.py nach daten/gesichter.js (Bilder, die ComfyUI nicht gemacht hat, fehlen dort einfach).
//
// Aufruf mit Node (aus dem Ordner flutlicht-manager):  node konzepte/comfy/gesichter_bauen.js
// Im Browser: nach den Spielskripten laden, dann gesichterBauen() aufrufen; Ergebnis {jsonl, bericht}.
(function(){
'use strict';
const SEEDS=[1,2,3];                 // drei Welten, damit die erfundenen Spieler (3. Liga, Jugend) im Mittel zählen
const JE_FASSUNG=15,MAX_FASSUNG=8;   // eine Fassung je 15 Spieler mit demselben Schlüssel, höchstens 8 (§7.3)
const MIN_SPIELER=1;                 // seltenere Schlüssel (im Mittel unter einem Spieler je Welt) bekommen kein eigenes Bild, sie nehmen den Rückfall
const STIL='plain light pale blue background, flat vector illustration, thick dark navy outlines, bold flat colors, simple clean shapes, friendly cartoon style like a 1990s football manager game, no text, no letters, no numbers, no logos, no watermark';
const NEG='text, letters, numbers, logo, watermark, badge, crest, stripes on the shirt, real person, photo, realistic, deformed face, extra eyes, blurry';
const HAUT={1:'very light skin',2:'light skin',3:'olive skin',4:'brown skin',5:'dark brown skin'};
const FARBE={1:'black',2:'dark brown',3:'light brown',4:'blond',5:'ginger red',6:'grey'};
const FRISUR={0:()=>'a completely bald head',1:c=>`very short buzz cut ${c} hair`,2:c=>`short neat ${c} hair`,3:c=>`medium length ${c} hair neatly combed with a side part`,
  4:c=>`short curly ${c} hair`,5:c=>`${c} afro hair`,6:c=>`long ${c} hair tied back in a man bun, masculine face`,7:c=>`shoulder-length ${c} hair, masculine face with a strong jaw`,
  8:c=>`a short ${c} mohawk with shaved sides`};
const FRISUR_W={2:c=>`a short ${c} pixie cut`,3:c=>`a chin-length ${c} bob`,7:c=>`shoulder-length ${c} hair`,9:c=>`${c} hair in a neat ponytail`};
const BART={0:()=>'clean shaven, smooth face',1:c=>`light ${c} stubble on the chin and cheeks`,2:c=>`a ${c} moustache and a small goatee`,3:c=>`a neatly trimmed full ${c} beard`};
function seedAus(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0)%999983+1;}
const zeile=(id,prompt,negativ)=>JSON.stringify({id,seed:seedAus(id),breite:512,hoehe:512,prompt,negativ});

// Spieler: Schlüssel zählen und Fassungen festlegen
function spielerSchluessel(welten){const z={};
  for(const w of welten)for(const p of w.pl){if(!p||p.team==null||p.team<0)continue;const k=w.schl(w.merk(p));z[k]=(z[k]||0)+1/welten.length;}
  for(const k in z)if(z[k]<MIN_SPIELER)delete z[k];
  // Grundstock: je Haut und Haarfarbe kurz ohne Bart und je Haut die Glatze, damit der Rückfall (§7.3) immer bei der richtigen Haut und Haarfarbe endet
  for(let h=1;h<=5;h++){z[`h${h}f0s0b0`]=z[`h${h}f0s0b0`]||0.5;for(let f=1;f<=6;f++)z[`h${h}f${f}s2b0`]=z[`h${h}f${f}s2b0`]||0.5;}
  const n={};for(const k in z)n[k]=Math.max(1,Math.min(MAX_FASSUNG,Math.ceil(z[k]/JE_FASSUNG)));return{zahl:z,fassungen:n};}
function spielerPrompt(k){const m=/^h(\d)f(\d)s(\d)b(\d)$/.exec(k),h=+m[1],f=+m[2],s=+m[3],b=+m[4],c=FARBE[f]||'dark brown',bc=f?c:'dark brown';
  const alt=f===6?'a man about 34 years old with a youthful face':'a young man about 22 years old with a youthful face';
  return `portrait of a football player, head and shoulders, facing the viewer, ${alt}, ${HAUT[h]}, ${FRISUR[s](c)}, ${BART[b](bc)}, friendly calm expression, wearing a plain bright magenta football jersey with a round collar, ${STIL}`;}
const SPIELER_NEG=NEG+', old man, wrinkles, woman, feminine face, makeup, earrings';

// Trainer und Stab (§7.4): Frauen und Männer je zur Hälfte, Alter 35, 45, 55 und 65, je Haut drei Fassungen, Trainingsjacke oder Anzug
const ALTER=[35,45,55,65];
const HAARE={ // je Geschlecht und Alter drei Fassungen: Haarfarbe (d dunkel, l hell nach Haut, sonst Nummer), Frisur, Bart, Kleidung
  m:{35:[['d',2,1,'j'],['d',3,0,'a'],['l',1,3,'j']],45:[['d',2,0,'j'],['d',3,3,'a'],['l',1,1,'j']],55:[[6,2,0,'j'],['d',2,1,'a'],[0,0,3,'j']],65:[[6,2,0,'a'],[0,0,0,'j'],[6,3,3,'j']]},
  w:{35:[['d',7,0,'j'],['l',9,0,'a'],['d',3,0,'j']],45:[['d',3,0,'j'],['l',7,0,'a'],['d',9,0,'j']],55:[[6,2,0,'j'],['l',3,0,'a'],['d',7,0,'j']],65:[[6,2,0,'a'],[6,3,0,'j'],[6,9,0,'j']]}};
function trainerVorrat(){const L=[];
  for(const g of ['w','m'])for(const a of ALTER)for(let h=1;h<=5;h++)HAARE[g][a].forEach(([fa,s,b,kl],v)=>{
    const f=fa==='d'?(h>=4?1:[2,1,2][v]):fa==='l'?(h>=4?2:[4,3,5][v]):fa,c=FARBE[f]||'dark brown',bc=f?c:'grey';
    const id=`tr_${g}${a}_h${h}f${f}s${s}b${b}_${kl}${v+1}`,wer=g==='w'?'woman':'man';
    const haar=g==='w'?FRISUR_W[s](c):FRISUR[s](c),bart=g==='w'?'no makeup, natural look':BART[b](bc);
    const kleid=kl==='j'?'a plain bright magenta zip-up training jacket with a high collar':g==='w'?'a dark navy blazer with a white blouse':'a dark navy suit jacket with a white shirt and no tie';
    L.push({id,prompt:`portrait of a football coach, head and shoulders, facing the viewer, a ${wer} about ${a} years old, ${HAUT[h]}, ${haar}, ${bart}, friendly confident expression, wearing ${kleid}, ${STIL}`,
      negativ:NEG+(g==='w'?', man, beard, moustache':', woman, feminine face')});});
  return L;}

function bauen(welten){const S=spielerSchluessel(welten),T=trainerVorrat(),zeilen=[],keys=Object.keys(S.fassungen).sort();
  zeilen.push('# Gesichter (W5d14, K35d §7): Spieler je Schlüssel h Haut, f Haarfarbe, s Frisur, b Bart mit Fassungen _1 bis _8; Trainer und Stab tr_. Trikot und Jacke magenta zum Umfärben. Erzeugt von gesichter_bauen.js. Aufruf: python comfy_stapel.py bild gesichter.jsonl');
  for(const k of keys)for(let v=1;v<=S.fassungen[k];v++)zeilen.push(zeile(`sp_${k}_${v}`,spielerPrompt(k),SPIELER_NEG));
  for(const t of T)zeilen.push(zeile(t.id,t.prompt,t.negativ));
  const bilder=keys.reduce((s,k)=>s+S.fassungen[k],0),spieler=Object.values(S.zahl).reduce((s,x)=>s+x,0);
  const top=keys.slice().sort((a,b)=>S.zahl[b]-S.zahl[a]).slice(0,12).map(k=>`${k} ${Math.round(S.zahl[k])} Spieler, ${S.fassungen[k]} Fassungen`);
  const bericht=[`${keys.length} Schlüssel für etwa ${Math.round(spieler)} Spieler je Welt (Mittel aus ${welten.length} Welten), ${bilder} Spielerbilder, ${T.length} Trainerbilder, zusammen ${bilder+T.length}.`,'Häufigste Schlüssel:',...top].join('\n');
  return{jsonl:zeilen.join('\n')+'\n',bericht,fassungen:S.fassungen};}

// Im Browser: die geladenen Spielskripte nutzen
if(typeof window!=='undefined'&&typeof module==='undefined'){
  window.gesichterBauen=function(){const welten=[];
    for(const sd of SEEDS){buildWorld(sd);welten.push({pl:S.pl.slice(),merk:gesichtMerkmale,schl:gesichtSchluessel});}
    return bauen(welten);};
  return;}
// Mit Node: die Spielwelt wie tests/sim.js bauen
const fs=require('fs'),path=require('path'),{neueWelt}=require(path.join(__dirname,'..','..','tests','sim.js'));
const welten=SEEDS.map(sd=>{const {W,F}=neueWelt();F.buildWorld(sd);return{pl:W.S.pl.slice(),merk:F.gesichtMerkmale,schl:W.ev('gesichtSchluessel')};});
const r=bauen(welten);fs.writeFileSync(path.join(__dirname,'gesichter.jsonl'),r.jsonl,'utf8');console.log(r.bericht);
})();
