// Aufruf: node konzepte/_gesichtswahl-pruefung.js <spielordner> (K35h W5i3). Ersetzt für die Gesichtswahl den alten Teil von _einstieg-pruefung.js (der prüft noch Haar, Frisur, Bart aus W5d).
// Prüft die Gesichtswahl: jede wählbare Kombination (Geschlecht, Alter, Hautton) hat eigene Bilder, keine zwei Altersstufen zeigen dasselbe
const {chromium}=require('playwright'),path=require('path');
(async()=>{const K=path.resolve(process.argv[2]);const b=await chromium.launch(),pg=await b.newPage();const F=[];pg.on('pageerror',e=>F.push(String(e)));
await pg.goto('file://'+K+'/index.html');await pg.evaluate(()=>{localStorage.clear();localStorage.setItem('flutlicht-intro','aus');});await pg.reload();await pg.waitForTimeout(500);
await pg.click('#neu');await pg.fill('#mgr','Test');await pg.click('#weiter');await pg.waitForTimeout(200);
const r=await pg.evaluate(async()=>{const fehler=[],sicht=[];
  for(const w of [0,1]){document.getElementById('ein-w-'+w).click();await new Promise(r=>setTimeout(r,50));
    for(let h=0;h<5;h++){const hb=document.getElementById('ein-h-'+h);if(!hb||hb.disabled)continue;hb.click();await new Promise(r=>setTimeout(r,30));
      const gesehen=new Map();for(let k=0;k<6;k++){const a=EIN.aus.alter,L=einBilder().join(',');if(!L)fehler.push(`${w?'Frau':'Mann'} Haut ${h} Alter ${a}: kein Bild`);
        if(gesehen.has(a))break;for(const [a2,L2] of gesehen)if(L2===L)fehler.push(`${w?'Frau':'Mann'} Haut ${h}: Alter ${a} und ${a2} gleiche Bilder`);gesehen.set(a,L);
        document.getElementById('mk-alter-v').click();await new Promise(r=>setTimeout(r,30));}
      sicht.push(`${w?'F':'M'}${h}:${[...gesehen.keys()].join('/')}`);}
    const ges=[...document.querySelectorAll('.ein-hf')].filter(x=>x.disabled).length;sicht.push(`${w?'F':'M'} gesperrte Hauttöne jetzt ${ges}`);}
  return{fehler,sicht};});
console.log(JSON.stringify(r,null,1));console.log('Seitenfehler',F);await b.close();})();
