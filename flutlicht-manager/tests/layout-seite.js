// Layout überall, Teil im Browser (K35l W5l10 Nr. 7). Läuft in der Seite: await pg.evaluate(require('./layout-seite'),{groesse:'1280×720'}). Liefert {log, probleme}.
// Jede Ansicht und jeder Unterreiter (Knöpfe mit aria-pressed in einer Gruppe, Reiter) bei der aktuellen Fenstergröße:
// 1. Die ganze Seite rollt nicht (Listen dürfen in sich rollen). 2. Nichts läuft quer über. 3. Kein Text abgeschnitten ohne Tooltip: Auslassungspunkte,
//    gekürzte Zeilen (line-clamp) oder versteckter Überlauf ohne Umbruch, jeweils ohne title, data-tip oder aria-label am Element oder darüber.
// 4. Jede Klickfläche im Kopf und in der Ansicht ist mindestens 24 × 24 px groß (WCAG 2.5.8, UX4 18.12.2026). Ausgenommen: Links im Fließtext,
//    Kästchen und Optionen in einem Label (dort zählt das Label).
// 5. Ein Unterreiter der Seite (data-f="st-…") beginnt oben und übernimmt keine Rollstelle aus dem vorigen Teil (Prüfung KU1, 18.12.2026).
// Vor jedem Unterreiter wird der Spielstand zurückgesetzt, damit Wahlknöpfe (Ausrichtung …) nichts verstellen.
module.exports=async(o={})=>{
  const P=[],L=[],note=t=>{if(!P.includes(t))P.push(t);},warte=ms=>new Promise(r=>setTimeout(r,ms)),gr=o.groesse||`${innerWidth}×${innerHeight}`;
  const ovEl=document.getElementById('ov'),offen=()=>!!(ovEl&&ovEl.innerHTML.trim()&&getComputedStyle(ovEl).display!=='none');
  const ruhig=()=>{try{if(typeof szeneOffen==='function'&&szeneOffen())szeneWeg();}catch(e){}if(S.auf&&S.auf.length)S.auf=[];try{if(S.tour&&typeof tourEnde==='function')tourEnde(false);}catch(e){}for(let i=0;i<4&&offen();i++)closeOv();};
  ruhig();const basis=JSON.stringify(S);
  const setzen=()=>{for(let i=0;i<4&&offen();i++)closeOv();S=JSON.parse(basis);delete S.stabT;if(typeof STAB_IX!=='undefined')STAB_IX=null;reindex();ruhig();};
  const name=b=>(b.getAttribute('aria-label')||b.textContent||'').replace(/\s+/g,' ').trim().slice(0,30);
  const tipp=e=>{for(let x=e;x&&x!==document.body;x=x.parentElement)if(x.getAttribute&&(x.getAttribute('title')||x.getAttribute('data-tip')||x.getAttribute('aria-label')))return true;return false;};
  const nurLeser=e=>e.clientWidth<=2||e.clientHeight<=2||e.closest('.sr, .sr-only, [aria-hidden="true"]');
  const klein=()=>[...document.querySelectorAll('header button, header a[href], main button, main a[href], main [role="button"], main select, main input:not([type="hidden"])')].filter(e=>{
      if(!e.getClientRects().length||e.closest('[aria-hidden="true"]'))return false;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')return false;
      if(e.tagName==='A'&&cs.display==='inline'&&e.closest('p, li'))return false;const lab=(e.type==='checkbox'||e.type==='radio')&&e.closest('label');
      const r=(lab||e).getBoundingClientRect();if(!(r.width<24||r.height<24))return false;
      const oc=e.closest('svg')&&e.getAttribute('onclick'); /* Teil eines Bildes mit gleichem Knopf daneben (Stadion: Bildteil und Bauplan-Karte, WCAG 2.5.8 Ausnahme „gleichwertig“; Handy 29.12.2026) */
      return!(oc&&[...document.querySelectorAll('main [onclick]')].some(x=>x!==e&&!x.closest('svg')&&x.getAttribute('onclick')===oc&&x.getBoundingClientRect().width>=24));}).map(e=>name(e)||e.tagName);
  // Handy (bis 600 px, seit der APK 29.12.2026): die Seite darf als Ganzes rollen, dafür keine gequetschten Spalten. Ein Bildschirm (…-schirm) hat eine Spalte,
  // eine Karte oder Spalte darin ist nicht schmaler als 45 % der Arbeitsfläche, es sei denn, sie steht in einem Raster mit Absicht (Kacheln, Bank, Deine Elf).
  const handy=innerWidth<=600,mainEl=document.querySelector('main');
  const gequetscht=()=>{if(!handy||!mainEl)return[];const mw=mainEl.clientWidth,f=[];
    mainEl.querySelectorAll('[class*="-schirm"]').forEach(e=>{if(!e.getClientRects().length)return;const cs=getComputedStyle(e);if(cs.display!=='grid')return;const sp=cs.gridTemplateColumns.split(' ').filter(x=>x&&x!=='0px').length;
      if(sp>1)f.push(`${[...e.classList].find(c=>c.endsWith('-schirm'))} mit ${sp} Spalten`);});
    mainEl.querySelectorAll('.card, .as-spalte').forEach(e=>{if(!e.getClientRects().length||e.closest('.kacheln, .bks, .lv-elf, .lv-kurz-raster, .ausblick, .grid.kl'))return;const w=e.getBoundingClientRect().width;
      if(w>0&&w<mw*0.45&&(e.textContent||'').trim().length>40)f.push(`„${(e.querySelector('h2, h3')||e).textContent.trim().replace(/\s+/g,' ').slice(0,24)}“ nur ${Math.round(w)} px breit`);});
    return f;};
  const pruefe=ort=>{const seite=document.scrollingElement.scrollHeight-innerHeight,quer=document.documentElement.scrollWidth-innerWidth;
    if(seite>8&&!handy)note(`${gr} ${ort}: die Seite rollt als Ganzes (+${seite} px)`);if(quer>1)note(`${gr} ${ort}: läuft quer über (+${quer} px)`);
    {const g=gequetscht();if(g.length)note(`${gr} ${ort}: gequetscht auf dem Handy: ${[...new Set(g)].slice(0,3).join(', ')}${g.length>3?` (${g.length})`:''}`);}
    const funde=[];document.querySelectorAll('body *').forEach(e=>{if(!e.getClientRects().length)return;const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')return;
      const ell=cs.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1,clamp=cs.webkitLineClamp&&cs.webkitLineClamp!=='none'&&e.scrollHeight>e.clientHeight+2,
        weg=!ell&&!clamp&&cs.overflowX==='hidden'&&cs.whiteSpace==='nowrap'&&e.scrollWidth>e.clientWidth+2&&e.children.length===0;
      if((ell||clamp||weg)&&!tipp(e)&&!nurLeser(e))funde.push(`${ell?'…':clamp?'Zeilen':'weg'} „${(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,30)}“`);});
    {const kl=klein();if(kl.length)note(`${gr} ${ort}: Klickfläche unter 24 px: ${[...new Set(kl)].slice(0,4).join(', ')}${kl.length>4?` (${kl.length})`:''}`);}
    if(funde.length)note(`${gr} ${ort}: Text abgeschnitten ohne Tooltip: ${[...new Set(funde)].slice(0,4).join(', ')}${funde.length>4?' …':''}`);};
  const views=TABS.map(([k,n])=>[k,n]).filter(([k])=>typeof V[k]==='function');let n=0;
  const unter=()=>[...document.querySelectorAll('main [role="group"] button[aria-pressed], main [role="tablist"] [role="tab"]')].filter(b=>!b.disabled&&b.offsetParent!==null);
  for(const [k,vn] of views){setzen();tab(k);await warte(30);n++;pruefe(vn);const ul=unter().map(name),gesehen=new Set();
    for(const u of ul.slice(0,o.jeAnsicht||14)){if(gesehen.has(u))continue;gesehen.add(u);setzen();tab(k);await warte(10);const b=unter().find(x=>name(x)===u);if(!b)continue;
      const st=(b.getAttribute('data-f')||'').startsWith('st-')&&typeof SPALTEN==='string';if(st)document.querySelectorAll(SPALTEN).forEach(e=>{e.scrollTop=300;});b.click();await warte(30);
      if(offen()||TAB!==k)continue;n++;pruefe(`${vn} › ${u}`);if(st&&[...document.querySelectorAll(SPALTEN)].some(e=>e.scrollTop>0))note(`${gr} ${vn} › ${u}: der Unterreiter beginnt nicht oben (Rollstelle des vorigen Teils)`);}}
  setzen();tab('buero');
  L.push(`${gr}: ${views.length} Ansichten, ${n} Zustände mit Unterreitern geprüft`);
  return{log:L,probleme:P};};
