// Testspiele live ab Werk (Test 7 N184, 17.12.2026, Claude): Ein neues Spiel über den Einstieg hat „Eigene Testspiele live ansehen“ an.
// Mit „Weiter“ bis zum ersten eigenen Testspiel: Der Tag hält dort an, der Knopf heißt „⚽ Zum Anpfiff“, das Vorfenster bietet „Live anpfeifen“, das Live-Spiel startet.
// Ausschalten unter Training › Testspiele: dann hält der Tag am nächsten Testspiel nicht mehr an.
// Aufruf: NODE_PATH=$(npm root -g) node tests/ui-testspiel-live.js
(async()=>{const T=await require('./ui-start')({name:'Testspieltest',verein:'SCF',breite:1280,hoehe:800,lern:1}) /* mit Lernstufen plant der Co-Trainer zwei Testspiele (Bereich testspiele), ohne vereinbarst du sie selbst */;const {pg,note}=T,log=[];
  T.ort('Neues Spiel');
  if(!await pg.evaluate(()=>testLiveAn()))note('Neues Spiel: „Testspiele live ansehen“ ist aus');
  log.push('Schalter nach dem Einstieg: '+(await pg.evaluate(()=>testLiveAn())?'an':'aus'));
  // Weiter drücken, bis das Vorfenster eines Testspiels kommt (andere Fenster schließen)
  let vor=null;for(let i=0;i<60&&!vor;i++){
    vor=await pg.evaluate(()=>{const h=document.querySelector('#ov h2');return h&&/^Testspiel/.test(h.textContent)&&document.querySelector('#kick')?h.textContent.trim():null;});if(vor)break;
    const tag=await pg.evaluate(()=>{if(typeof closeOv==='function')closeOv();if(S.auf)S.auf=[];return S.phase==='play'&&S.season===2026?S.tag:-1;});if(tag<0)break;
    await pg.click('header .go');await pg.waitForTimeout(40);}
  if(!vor){note('Kein Vorfenster eines Testspiels bis zum Saisonstart');return T.ende(log);}
  T.ort(vor);log.push('Vorfenster: '+vor+', Knopf: '+(await pg.evaluate(()=>knopf()[0])));
  if(await pg.evaluate(()=>knopf()[0])!=='⚽ Zum Anpfiff')note('Testspieltag: Hauptknopf heißt nicht „⚽ Zum Anpfiff“');
  await pg.click('#kick');await pg.waitForFunction(()=>typeof LIVE!=='undefined'&&LIVE&&document.querySelector('.lv-rahmen'),null,{timeout:8000}).catch(()=>{});
  const live=await pg.evaluate(()=>!!(LIVE&&LIVE.G&&LIVE.G.o&&LIVE.G.o.test)&&!!document.querySelector('.lv-rahmen'));
  if(!live)note('„Live anpfeifen“ startet kein Live-Testspiel');else log.push('Live-Testspiel läuft');
  // Abschalten: kein Halt mehr am nächsten Testspiel
  T.ort('Schalter aus');await pg.evaluate(()=>{LIVE=null;BUSY=false;S.live=null;closeOv();testLiveSetzen(false);}); /* das laufende Spiel nur verwerfen, geprüft wird der Halt */
  const halt=await pg.evaluate(()=>{for(let d=S.tag+1;d<S.tag+60;d++)if(testspielHeute(d).length)return haltGrund(d);return null;});
  if(halt==='Testspiel')note('Schalter aus: der Tag hält trotzdem am Testspiel');log.push('Nach dem Ausschalten hält der nächste Testspieltag: '+(halt===null?'kein weiteres Testspiel':(halt||'nicht')));
  await T.ende(log);})();
