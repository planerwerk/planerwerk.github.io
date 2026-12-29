// Live-Spiel aus jedem Reiter, Teil im Browser (K35l W5l10 Nr. 6, Test 7 N187). Läuft in der Seite: await pg.evaluate(require('./live-seite'),{groesse:'1280×720'}).
// Liefert {log, probleme}. Bis zum nächsten eigenen Spiel, dann je Reiter des Live-Spiels (Spiel, Wechsel, Taktik, Zurufe, Statistik, Konferenz) ein Spiel als
// K.-o.-Spiel mit Gleichstand: Halbzeit, Verlängerung und Elfmeterschießen kommen, während dieser Reiter offen ist. Jedes Mal: der Reiter Spiel ist vorn,
// die Kabine (Halbzeit) oder die Schützenwahl (Elfmeter) steht da, Eingriffe gehen (Ansprache, Wechsel, Schützen), und alles ist ohne Rollen zu sehen:
// das Live-Fenster rollt nicht, jeder Knopf der Pause liegt ganz im Bild. Danach der Spielstand von vorher (keine Folgen für den Test, der das Modul aufruft).
module.exports=async(o={})=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},warte=ms=>new Promise(r=>setTimeout(r,ms)),gr=o.groesse||`${innerWidth}×${innerHeight}`;
  const ovEl=document.getElementById('ov');
  const ganz=el=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return true;let ob=0,un=innerHeight,li=0,re=innerWidth;
    for(let e=el.parentElement;e&&e!==document.body;e=e.parentElement){const s=getComputedStyle(e);if(/auto|scroll|hidden/.test(s.overflowY+s.overflowX)){const q=e.getBoundingClientRect();ob=Math.max(ob,q.top);un=Math.min(un,q.bottom);li=Math.max(li,q.left);re=Math.min(re,q.right);}}
    return r.top>=ob-1&&r.bottom<=un+1&&r.left>=li-1&&r.right<=re+1;};
  const rollt=()=>{const l=[...ovEl.querySelectorAll('.ovb, #lv-inhalt, #lv-pause')].filter(e=>e.scrollHeight-e.clientHeight>2&&/auto|scroll/.test(getComputedStyle(e).overflowY));
    const seite=document.scrollingElement.scrollHeight-innerHeight;return[...l.map(e=>(e.id?'#'+e.id:'.'+e.className.split(' ')[0])+' +'+(e.scrollHeight-e.clientHeight)+' px'),...(seite>8?[`Seite +${seite} px`]:[])];};
  const ruhig=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S.auf&&S.auf.length)S.auf=[];try{if(S.tour&&typeof tourEnde==='function')tourEnde(false);}catch(e){}};
  // bis zum eigenen Spieltag
  for(let i=0;i<90&&!(typeof meinSpiel==='function'&&meinSpiel(S.tag)&&S.phase==='play');i++){ruhig();for(let k=0;k<4;k++)closeOv();try{weiter();}catch(e){L.push('weiter: '+e.message);break;}}
  ruhig();for(let k=0;k<4;k++)closeOv();
  if(!(meinSpiel(S.tag)&&S.phase==='play')){note('Kein eigenes Spiel in 90 Tagen erreicht');return{log:L,probleme:P};}
  const vorher=JSON.stringify(S),neu=()=>{if(LIVE){try{liveStop();}catch(e){}}LIVE=null;BUSY=false;for(let k=0;k<4;k++)closeOv();S=JSON.parse(vorher);delete S.stabT;if(typeof STAB_IX!=='undefined')STAB_IX=null;reindex();ruhig();};
  const tabs=(typeof LV_TABS!=='undefined'?LV_TABS:[['spiel'],['elf'],['taktik'],['stat']]).map(x=>x[0]).filter(k=>!o.tabs||o.tabs.includes(k));
  const pruefe=async(art,t,ok)=>{const ort=`${gr} ${art} aus „${t}“`,Lv=LIVE;await warte(10);
    if(Lv.tab!=='spiel')note(`${ort}: Reiter Spiel nicht vorn (${Lv.tab})`);
    if(!ok())note(`${ort}: ${art==='Halbzeit'?'keine Kabine':art==='Elfmeterschießen'?'keine Schützenwahl':'kein Hinweis auf die Verlängerung'} zu sehen`);
    const pause=document.getElementById('lv-pause'),kn=pause?[...pause.querySelectorAll('button:not([disabled]), select')]:[],weg=kn.filter(b=>!ganz(b));
    if(weg.length)note(`${ort}: ${weg.length} Knöpfe nur mit Rollen erreichbar (${weg.slice(0,3).map(b=>(b.getAttribute('aria-label')||b.textContent).trim().slice(0,20)).join(', ')})`);
    const r=rollt();if(r.length)note(`${ort}: rollt (${r.join(', ')})`);return kn.length;};
  let spiele=0;
  for(const t of tabs){neu();try{kickoffLive();}catch(e){note(`Anpfiff: ${e.message}`);break;}ruhig();if(!LIVE){note('Live-Spiel startet nicht');break;}liveStop();spiele++;
    const Lv=LIVE,G=Lv.G;G.o.ko=true;delete G.o.elfDirekt;delete G.o.agg;
    const bis=m=>{while(G.m<m&&!G.ende)G.minute();Lv.ereignis=null;Lv.tab=t;liveRender();};
    const tick=bed=>{for(let i=0;i<4&&!bed()&&!G.ende;i++){Lv.ereignis=null;liveTick();}};
    // Halbzeit
    bis(44);tick(()=>Lv.hz);
    const nH=await pruefe('Halbzeit',t,()=>!!document.querySelector('#lv-pause .lv-hz, .lv-hz'));
    {const a=document.querySelector('.lv-ansp-k:not([disabled])');if(!a)note(`${gr} Halbzeit aus „${t}“: keine Ansprache möglich`);}
    // Verlängerung: Gleichstand kurz vor dem Ende
    bis(89);G.sc[1]=G.sc[0];tick(()=>Lv.verl);
    if(!Lv.verl)note(`${gr} aus „${t}“: keine Verlängerung trotz Gleichstand im K.-o.-Spiel`);
    else{await pruefe('Verlängerung',t,()=>{const m=document.querySelector('#lv-meldung, .lv-meldung');return!!(m&&/Verlängerung/.test(m.textContent)&&ganz(m));});
      liveTab('elf');await warte(5);if(!document.querySelector('#lv-inhalt button.lv-sp2:not([disabled]):not([data-nur-akte])'))note(`${gr} Verlängerung aus „${t}“: kein Wechsel möglich`);}
    // Elfmeterschießen
    bis(119);G.sc[1]=G.sc[0];tick(()=>G.pause&&G.pause()==='elfmeter');
    if(!(G.pause&&G.pause()==='elfmeter'))note(`${gr} aus „${t}“: kein Elfmeterschießen trotz Gleichstand nach 120 Minuten`);
    else{const n=await pruefe('Elfmeterschießen',t,()=>!!document.querySelector('#lv-pause')&&document.getElementById('lv-pause').innerHTML.trim().length>0);if(!n)note(`${gr} Elfmeterschießen aus „${t}“: keine Knöpfe zur Schützenwahl`);}
    L.push(`${gr} „${t}“: Halbzeit ${nH} Knöpfe, Verlängerung ${Lv.verl?'ja':'nein'}, Elfmeter ${G.pause&&G.pause()==='elfmeter'?'ja':'nein'}`);}
  neu();tab('buero');
  L.push(`${gr}: ${spiele} Live-Spiele mit Halbzeit, Verlängerung und Elfmeterschießen geprüft`);
  return{log:L,probleme:P};};
