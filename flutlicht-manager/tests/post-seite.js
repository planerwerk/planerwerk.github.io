// Menge der Post, Teil im Browser (K35l W5l10 Nr. 9, Test 7 N191, Test 8 N204). Läuft in der Seite: await pg.evaluate(require('./post-seite'),{tage:340}).
// Liefert {log, probleme}. Eine Saison nur mit „Weiter“ (offene Fenster zu, also „Später“), jede Meldung über news() mitgeschrieben:
// 1. Je Woche höchstens 12 Briefe in der Post (Briefe = Einträge ohne m, die die Post zeigt; Kleinigkeiten nur hinter „Auch Kleinigkeiten“).
// 2. Keine doppelten Briefe: derselbe Text zweimal in einer Woche. 3. Nichts in der Post, das nur unter Medien gehört (NUR_MEDIEN, Kleinigkeiten).
// 4. Richtwert: Briefe je Saison (o.richtwert, gemessen am 14.12.2026). Liegt die Zahl über Richtwert × 1,3, meldet der Test einen Anstieg. Bei Entlassung endet die Saison.
module.exports=async(o={})=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},t0=Date.now(),JE_WOCHE=12;
  const RICHTWERT=o.richtwert||0; // Briefe je Saison; 0 = nur messen
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const ruhig=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S.auf&&S.auf.length)S.auf=[];try{if(S.tour&&typeof tourEnde==='function')tourEnde(false);}catch(e){}for(let i=0;i<4&&offen();i++)closeOv();};
  const mit=[],alt=news;
  news=function(t,c){const n0=S.news[0],r=alt.apply(this,arguments),n=S.news[0];if(n&&n!==n0)mit.push({tag:S.tag,t:n.t,post:postNews(n)&&!n.l,c});return r;};
  const start=S.tag,ende=start+(o.tage||340);
  try{for(let i=0;i<1200&&S.tag<ende&&S.phase!=='end'&&!S.fired;i++){ruhig();weiter();}}catch(e){note(`weiter: ${e.message}`);}finally{news=alt;}
  ruhig();
  const briefe=mit.filter(x=>x.post),wochen=new Map();briefe.forEach(x=>{const w=Math.floor((x.tag-start)/7);if(!wochen.has(w))wochen.set(w,[]);wochen.get(w).push(x);});
  for(const [w,l] of wochen){const d=datumKurz(start+w*7);
    if(l.length>JE_WOCHE)note(`Woche ab ${d}: ${l.length} Briefe (höchstens ${JE_WOCHE}): ${l.map(x=>x.t.slice(0,60)).join(' | ')}`);
    const z=new Map();l.forEach(x=>z.set(x.t,(z.get(x.t)||0)+1));for(const [t,n] of z)if(n>1)note(`Woche ab ${d}: „${t.slice(0,60)}“ ${n}× in der Post`);}
  const medien=briefe.filter(x=>(typeof NUR_MEDIEN!=='undefined'&&NUR_MEDIEN.some(r=>r.test(x.t)))||(typeof kleinigkeit==='function'&&kleinigkeit(x.t)));
  if(medien.length)note(`${medien.length} Briefe in der Post, die nur unter Medien gehören: ${medien.slice(0,3).map(x=>x.t.slice(0,50)).join(' | ')}`);
  const tage=S.tag-start,proSaison=Math.round(briefe.length*(tage>=300?1:340/Math.max(1,tage)));
  if(RICHTWERT&&proSaison>RICHTWERT*1.3)note(`Post wächst: ${proSaison} Briefe je Saison, Richtwert ${RICHTWERT}`);
  const maxW=Math.max(0,...[...wochen.values()].map(l=>l.length)),arten={};mit.forEach(x=>{const k=x.post?'Brief':'Kleinigkeit';arten[k]=(arten[k]||0)+1;});
  L.push(`${tage} Tage bis ${datumKurz(S.tag)} (Phase ${S.phase}${S.fired?', entlassen':''}): ${mit.length} Meldungen, ${briefe.length} Briefe in der Post (hochgerechnet ${proSaison} je Saison${RICHTWERT?', Richtwert '+RICHTWERT:''}), ${arten.Kleinigkeit||0} Kleinigkeiten, höchstens ${maxW} Briefe in einer Woche, ${((Date.now()-t0)/1000).toFixed(0)} s`);
  return{log:L,probleme:P};};
