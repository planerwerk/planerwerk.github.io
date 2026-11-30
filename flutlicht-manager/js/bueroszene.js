// Büro als gezeichnete Szene (Welle 5b, 30.11.2026, popolupo, ohne Testlauf): Variante B der Look-Studie konzepte/look-hell/buero.html, vom Nutzer gewünscht
// als zweite Ansicht neben der Kachelwand („kann man beides lassen und der Spieler entscheidet sich“). Wahl am Zahnrad (REGELN.darstellung.ansicht).
// Die Dinge im Bild sind Knöpfe und führen zu denselben Seiten wie die Kacheln; darunter steht die Kachelwand klein, damit alles erreichbar bleibt.
// Aus der Studie übernommen mit einem einmaligen Skript; eingesetzt werden nur Vereinsfarbe und Kürzel, Datum, nächstes Spiel, Angebote und Nachrichten von heute.
// Nur Anzeige, ohne Zufall.
const SZENE_ZIEL={fenster:'stadion',vitrine:'statistik',akten:'finanzen',tafel:'aufstellung',telefon:'transfers',post:'post',zeitung:'presse'};
function szeneKlick(z){if(z==='kalender'){tab('kalender');return;}
  if(z==='tuer'){const b=document.querySelector('.wand .bk');if(b){b.focus();b.scrollIntoView({block:'center'});}return;} // Tür: zum Vereinsgelände, also zur Kachelwand darunter
  if(SZENE_ZIEL[z])kachelOeffnen(SZENE_ZIEL[z]);}
function szeneTaste(e,z){if(e.key==='Enter'||e.key===' '){e.preventDefault();szeneKlick(z);}}
// Zettel am Kalender: Datum und Art des nächsten Spiels (heute: „Heute!“)
function szeneNotiz(){const e=heuteMeinSpiel()?meinSpiel(S.tag):naechstesSpiel(S.tag+1);if(!e||S.phase==='end')return null;
  const art=e.art==='pokal'?'Pokal!':e.art==='eu'?'Europa!':e.art==='supercup'?'Supercup!':e.art==='liga'?'Liga':'Spiel';return[e.tag===S.tag?'Heute':datumKurz(e.tag),art];}
function bueroSzene(){const t=myT(),dt=datumVon(S.tag),fb=t.col||'#1e9b57',sh=t.sh||'',monat=`${MON[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`.toUpperCase(),notiz=szeneNotiz(),np=S.news.filter(n=>n.w===datumKurz(S.tag)).length;
  return`<section class="szene" aria-label="Dein Büro als Bild: Dinge anklicken">
<svg viewBox="0 0 1200 660" role="group" aria-label="Dein Büro: Schreibtisch mit Telefon, Briefablage und Zeitung, Fenster mit Blick aufs Stadion, Kalender, Taktiktafel, Vitrine, Aktenschrank und Tür">
  <defs>
    <linearGradient id="sz-himmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc2f0"/><stop offset="1" stop-color="#d6f1ff"/></linearGradient>
    <linearGradient id="sz-licht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
    <clipPath id="sz-glas"><rect x="335" y="65" width="350" height="260"/></clipPath>
    <filter id="sz-schein" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#ffc531" flood-opacity="1"/></filter>
  </defs>
  <!-- Wand, Täfelung, Boden -->
  <rect width="1200" height="470" fill="#d3ecf3"/>
  <g fill="#c5e4ee"><rect x="0" y="0" width="60" height="380"/><rect x="120" y="0" width="60" height="380"/><rect x="240" y="0" width="60" height="380"/><rect x="720" y="0" width="60" height="380"/><rect x="840" y="0" width="60" height="380"/><rect x="960" y="0" width="60" height="380"/><rect x="1080" y="0" width="60" height="380"/></g>
  <rect y="370" width="1200" height="100" fill="#e9c9a0"/>
  <rect y="364" width="1200" height="10" fill="#d99a5e"/>
  <g stroke="#d6b183" stroke-width="2"><line x1="100" y1="380" x2="100" y2="470"/><line x1="300" y1="380" x2="300" y2="470"/><line x1="500" y1="380" x2="500" y2="470"/><line x1="700" y1="380" x2="700" y2="470"/><line x1="900" y1="380" x2="900" y2="470"/><line x1="1100" y1="380" x2="1100" y2="470"/></g>
  <rect y="470" width="1200" height="190" fill="#c4834a"/>
  <g stroke="#a86a36" stroke-width="3"><line x1="0" y1="510" x2="1200" y2="510"/><line x1="0" y1="560" x2="1200" y2="560"/><line x1="0" y1="615" x2="1200" y2="615"/><line x1="180" y1="470" x2="160" y2="510"/><line x1="520" y1="510" x2="505" y2="560"/><line x1="860" y1="560" x2="850" y2="615"/><line x1="330" y1="615" x2="325" y2="660"/><line x1="1010" y1="470" x2="1000" y2="510"/></g>
  <ellipse cx="600" cy="600" rx="420" ry="40" fill="#a86a36" opacity=".35"/>

  <!-- Wimpel -->
  <g><line x1="90" y1="40" x2="250" y2="40" stroke="#8e5a2e" stroke-width="3"/><path d="M110 42h120l-60 70z" fill="${fb}" stroke="#23314a" stroke-width="3"/><path d="M150 42h40l-20 24z" fill="#fff"/><text x="170" y="64" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="${sh.length>3?11:14}" fill="${fb}">${esc(sh)}</text></g>

  <!-- Fenster mit Blick aufs Stadion -->
  <g class="ding" tabindex="0" role="button" aria-label="Fenster: Blick aufs Stadion, öffnet das Stadion" onclick="szeneKlick('fenster')" onkeydown="szeneTaste(event,'fenster')"><title>Fenster: Blick aufs Stadion, öffnet das Stadion</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="320" y="50" width="380" height="290" rx="8" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <rect x="320" y="50" width="380" height="290" rx="8" fill="#fff" stroke="#23314a" stroke-width="4"/>
    <g clip-path="url(#sz-glas)">
      <rect x="335" y="65" width="350" height="260" fill="url(#sz-himmel)"/>
      <circle cx="640" cy="110" r="26" fill="#ffe27a"/>
      <g fill="#fff"><ellipse cx="400" cy="105" rx="34" ry="13"/><ellipse cx="428" cy="96" rx="24" ry="14"/><ellipse cx="560" cy="135" rx="30" ry="10"/></g>
      <path d="M335 270q80-40 170-18t180-10v83H335z" fill="#8acb72"/>
      <!-- Stadion -->
      <path d="M385 300q0-80 125-84q125 4 125 84z" fill="#eef2f5" stroke="#23314a" stroke-width="3"/>
      <path d="M400 262q110-52 220 0" fill="none" stroke="#1e9b57" stroke-width="12"/>
      <path d="M400 262q110-52 220 0" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>
      <g fill="#c9d6e3"><rect x="430" y="270" width="16" height="22"/><rect x="460" y="270" width="16" height="22"/><rect x="490" y="270" width="16" height="22"/><rect x="520" y="270" width="16" height="22"/><rect x="550" y="270" width="16" height="22"/><rect x="580" y="270" width="16" height="22"/></g>
      <g stroke="#5b6b85" stroke-width="5"><line x1="372" y1="300" x2="372" y2="160"/><line x1="648" y1="300" x2="648" y2="160"/></g>
      <g fill="#23314a"><rect x="356" y="146" width="32" height="18" rx="3"/><rect x="632" y="146" width="32" height="18" rx="3"/></g>
      <g fill="#fff3b0"><circle cx="364" cy="155" r="3"/><circle cx="372" cy="155" r="3"/><circle cx="380" cy="155" r="3"/><circle cx="640" cy="155" r="3"/><circle cx="648" cy="155" r="3"/><circle cx="656" cy="155" r="3"/></g>
      <line x1="510" y1="216" x2="510" y2="186" stroke="#23314a" stroke-width="3"/><path d="M510 186h26l-6 7 6 7h-26z" fill="#1e9b57"/>
      <g fill="#2f8f3c"><circle cx="350" cy="300" r="22"/><circle cx="672" cy="296" r="24"/><circle cx="690" cy="310" r="18"/></g>
      <rect x="335" y="300" width="350" height="25" fill="#5cb85c"/>
    </g>
    <g stroke="#fff" stroke-width="10"><line x1="510" y1="65" x2="510" y2="325"/><line x1="335" y1="195" x2="685" y2="195"/></g>
    <g stroke="#23314a" stroke-width="2" opacity=".35"><line x1="510" y1="65" x2="510" y2="325"/><line x1="335" y1="195" x2="685" y2="195"/></g>
    <rect x="310" y="336" width="400" height="16" rx="3" fill="#fff" stroke="#23314a" stroke-width="3"/>
  </g>
  <!-- Vorhänge -->
  <path d="M296 40q30 150 0 300h40q-24-150 0-300z" fill="#ffc531" stroke="#23314a" stroke-width="3"/>
  <path d="M724 40q-30 150 0 300h-40q24-150 0-300z" fill="#ffc531" stroke="#23314a" stroke-width="3"/>
  <rect x="280" y="32" width="460" height="10" rx="5" fill="#8e5a2e"/>

  <!-- Vitrine mit Pokalen und Mannschaftsfoto -->
  <g class="ding" tabindex="0" role="button" aria-label="Vitrine: Erfolge und Statistik" onclick="szeneKlick('vitrine')" onkeydown="szeneTaste(event,'vitrine')"><title>Vitrine: Erfolge und Statistik</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="52" y="128" width="216" height="120" rx="6" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <rect x="56" y="132" width="208" height="112" rx="6" fill="#eaf6fb" stroke="#23314a" stroke-width="3" opacity=".9"/>
    <rect x="56" y="236" width="208" height="12" fill="#8e5a2e" stroke="#23314a" stroke-width="3"/>
    <path d="M86 196h36v8q0 18-18 22q-18-4-18-22z" fill="#ffc531" stroke="#23314a" stroke-width="3"/>
    <path d="M86 202q-12 0-10 10q2 6 12 6M122 202q12 0 10 10q-2 6-12 6" fill="none" stroke="#23314a" stroke-width="3"/>
    <rect x="96" y="226" width="16" height="10" fill="#c9a227" stroke="#23314a" stroke-width="2"/>
    <rect x="144" y="150" width="84" height="62" fill="#fff" stroke="#23314a" stroke-width="3"/>
    <rect x="150" y="156" width="72" height="50" fill="#8fd3f7"/>
    <rect x="150" y="186" width="72" height="20" fill="#4cb35a"/>
    <g fill="#ffd9b0" stroke="#23314a" stroke-width="1.5"><circle cx="162" cy="178" r="5"/><circle cx="176" cy="176" r="5"/><circle cx="190" cy="178" r="5"/><circle cx="204" cy="176" r="5"/><circle cx="214" cy="180" r="4"/></g>
    <g fill="#1e9b57"><rect x="157" y="183" width="10" height="12"/><rect x="171" y="181" width="10" height="12"/><rect x="185" y="183" width="10" height="12"/><rect x="199" y="181" width="10" height="12"/></g>
    <circle cx="240" cy="226" r="10" fill="#fff" stroke="#23314a" stroke-width="2.5"/><path d="M240 218l4 5-2 6h-4l-2-6z" fill="#23314a"/>
  </g>

  <!-- Aktenschrank -->
  <g class="ding" tabindex="0" role="button" aria-label="Aktenschrank: Finanzen und Verträge" onclick="szeneKlick('akten')" onkeydown="szeneTaste(event,'akten')"><title>Aktenschrank: Finanzen und Verträge</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="64" y="284" width="168" height="194" rx="8" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <rect x="68" y="288" width="160" height="186" rx="6" fill="#9db4c7" stroke="#23314a" stroke-width="3"/>
    <g fill="#b9cddc" stroke="#23314a" stroke-width="2.5"><rect x="80" y="300" width="136" height="50" rx="4"/><rect x="80" y="358" width="136" height="50" rx="4"/><rect x="80" y="416" width="136" height="50" rx="4"/></g>
    <g fill="#fff" stroke="#23314a" stroke-width="1.5"><rect x="118" y="308" width="60" height="14"/><rect x="118" y="366" width="60" height="14"/><rect x="118" y="424" width="60" height="14"/></g>
    <g font-family="Nunito,sans-serif" font-size="9" font-weight="800" fill="#23314a" text-anchor="middle"><text x="148" y="318">FINANZEN</text><text x="148" y="376">VERTRÄGE</text><text x="148" y="434">SPONSOREN</text></g>
    <g fill="#23314a"><rect x="134" y="330" width="28" height="7" rx="3"/><rect x="134" y="388" width="28" height="7" rx="3"/><rect x="134" y="446" width="28" height="7" rx="3"/></g>
    <path d="M196 288l8-16h18l-6 16z" fill="#fff" stroke="#23314a" stroke-width="2"/>
  </g>

  <!-- Wandkalender -->
  <g class="ding" tabindex="0" role="button" aria-label="Wandkalender: Termine und Spielplan" onclick="szeneKlick('kalender')" onkeydown="szeneTaste(event,'kalender')"><title>Wandkalender: Termine und Spielplan</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="746" y="70" width="128" height="176" rx="6" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <line x1="810" y1="52" x2="790" y2="74" stroke="#23314a" stroke-width="2"/><line x1="810" y1="52" x2="830" y2="74" stroke="#23314a" stroke-width="2"/><circle cx="810" cy="52" r="4" fill="#e2483d"/>
    <rect x="750" y="74" width="120" height="168" rx="4" fill="#fff" stroke="#23314a" stroke-width="3"/>
    <rect x="750" y="74" width="120" height="30" fill="#e2483d" stroke="#23314a" stroke-width="3"/>
    <text x="810" y="95" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="17" fill="#fff">${esc(monat)}</text>
    <text x="810" y="170" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="64" fill="#23314a">${dt.getUTCDate()}</text>
    <text x="810" y="196" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="14" fill="#5b6b85">${WTL[dt.getUTCDay()]}</text>
    <g fill="#c9d6e3"><rect x="762" y="208" width="10" height="8"/><rect x="778" y="208" width="10" height="8"/><rect x="794" y="208" width="10" height="8"/><rect x="810" y="208" width="10" height="8"/><rect x="826" y="208" width="10" height="8"/><rect x="842" y="208" width="10" height="8"/><rect x="762" y="222" width="10" height="8"/><rect x="778" y="222" width="10" height="8"/><rect x="794" y="222" width="10" height="8"/><rect x="810" y="222" width="10" height="8"/></g>
    ${notiz?`<g transform="rotate(8 860 230)"><rect x="828" y="206" width="72" height="56" fill="#fff59d" stroke="#23314a" stroke-width="2"/><text x="864" y="228" text-anchor="middle" font-family="Kalam,cursive" font-size="13" fill="#23314a">${esc(notiz[0])}</text><text x="864" y="246" text-anchor="middle" font-family="Kalam,cursive" font-weight="700" font-size="14" fill="#e2483d">${esc(notiz[1])}</text></g>`:''}
  </g>

  <!-- Taktiktafel -->
  <g class="ding" tabindex="0" role="button" aria-label="Taktiktafel: Aufstellung und Taktik" onclick="szeneKlick('tafel')" onkeydown="szeneTaste(event,'tafel')"><title>Taktiktafel: Aufstellung und Taktik</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="896" y="76" width="168" height="220" rx="8" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <rect x="900" y="80" width="160" height="212" rx="6" fill="#8e5a2e" stroke="#23314a" stroke-width="3"/>
    <rect x="910" y="90" width="140" height="192" rx="3" fill="#2f7d3d"/>
    <g stroke="#e8f5e9" stroke-width="2" fill="none" opacity=".85"><rect x="918" y="98" width="124" height="176"/><line x1="918" y1="186" x2="1042" y2="186"/><circle cx="980" cy="186" r="16"/><rect x="950" y="98" width="60" height="22"/><rect x="950" y="252" width="60" height="22"/></g>
    <g fill="#e2483d" stroke="#fff" stroke-width="2"><circle cx="980" cy="262" r="6"/><circle cx="932" cy="236" r="6"/><circle cx="962" cy="240" r="6"/><circle cx="998" cy="240" r="6"/><circle cx="1028" cy="236" r="6"/><circle cx="962" cy="208" r="6"/><circle cx="998" cy="208" r="6"/><circle cx="936" cy="166" r="6"/><circle cx="980" cy="160" r="6"/><circle cx="1024" cy="166" r="6"/><circle cx="980" cy="126" r="6"/></g>
    <path d="M1000 150q20-20 34-8" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 4"/><path d="M1034 142l-2 9-7-5z" fill="#fff"/>
    <rect x="912" y="292" width="40" height="8" rx="3" fill="#fff" stroke="#23314a"/>
  </g>

  <!-- Tür zum Vereinsgelände -->
  <g class="ding" tabindex="0" role="button" aria-label="Tür: zum Vereinsgelände" onclick="szeneKlick('tuer')" onkeydown="szeneTaste(event,'tuer')"><title>Tür: zum Vereinsgelände</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="1080" y="96" width="112" height="378" rx="6" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <rect x="1084" y="100" width="104" height="370" fill="#a86a36" stroke="#23314a" stroke-width="4"/>
    <g fill="none" stroke="#8e5a2e" stroke-width="4"><rect x="1100" y="120" width="72" height="140" rx="4"/><rect x="1100" y="290" width="72" height="150" rx="4"/></g>
    <circle cx="1170" cy="290" r="7" fill="#ffc531" stroke="#23314a" stroke-width="2"/>
    <rect x="1094" y="170" width="84" height="44" rx="5" fill="#fff" stroke="#23314a" stroke-width="2.5"/>
    <text x="1136" y="189" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#23314a">ZUM VEREINS-</text>
    <text x="1136" y="205" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#23314a">GELÄNDE →</text>
  </g>

  <!-- Pflanze -->
  <g><path d="M1010 470l8-58h44l8 58z" fill="#e2483d" stroke="#23314a" stroke-width="3"/><g fill="#3fa34d" stroke="#23314a" stroke-width="2.5"><path d="M1040 412q-40-30-26-80q30 30 26 80z"/><path d="M1040 412q30-50 64-56q-10 46-64 56z"/><path d="M1040 412q-6-60 18-96q16 48-18 96z"/></g></g>

  <!-- Stuhl hinter dem Schreibtisch -->
  <path d="M548 430v-96q0-22 22-22h60q22 0 22 22v96z" fill="#1e9b57" stroke="#23314a" stroke-width="4"/>
  <path d="M566 336h68" stroke="#13703e" stroke-width="5" stroke-linecap="round"/>

  <!-- Schreibtisch -->
  <rect x="226" y="420" width="748" height="28" rx="6" fill="#d99a5e" stroke="#23314a" stroke-width="4"/>
  <rect x="246" y="446" width="708" height="200" fill="#b5743e" stroke="#23314a" stroke-width="4"/>
  <g fill="#a86a36" stroke="#23314a" stroke-width="3"><rect x="270" y="466" width="200" height="72" rx="5"/><rect x="270" y="552" width="200" height="72" rx="5"/><rect x="730" y="466" width="200" height="72" rx="5"/><rect x="730" y="552" width="200" height="72" rx="5"/></g>
  <g fill="#ffc531" stroke="#23314a" stroke-width="2"><rect x="350" y="496" width="40" height="10" rx="5"/><rect x="350" y="582" width="40" height="10" rx="5"/><rect x="810" y="496" width="40" height="10" rx="5"/><rect x="810" y="582" width="40" height="10" rx="5"/></g>

  <!-- Telefon -->
  <g class="ding" tabindex="0" role="button" aria-label="Telefon: Transfers und Angebote" onclick="szeneKlick('telefon')" onkeydown="szeneTaste(event,'telefon')"><title>Telefon: Transfers und Angebote</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="276" y="352" width="124" height="74" rx="14" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <path d="M290 422l10-44h76l10 44z" fill="#e2483d" stroke="#23314a" stroke-width="3.5"/>
    <path d="M286 372q0-16 16-16h72q16 0 16 16v6q-10 4-20 0v-6h-64v6q-10 4-20 0z" fill="#23314a"/>
    <circle cx="338" cy="402" r="13" fill="#fff" stroke="#23314a" stroke-width="2.5"/>
    <g fill="#23314a"><circle cx="338" cy="394" r="2"/><circle cx="345" cy="398" r="2"/><circle cx="345" cy="406" r="2"/><circle cx="338" cy="410" r="2"/><circle cx="331" cy="406" r="2"/><circle cx="331" cy="398" r="2"/></g>
    ${S.offers.length?'<circle class="blink" cx="374" cy="392" r="5" fill="#ffc531" stroke="#23314a" stroke-width="1.5"/>':''}
  </g>

  <!-- Briefablage -->
  <g class="ding" tabindex="0" role="button" aria-label="Briefablage: Post${np?`, ${np} neu`:''}" onclick="szeneKlick('post')" onkeydown="szeneTaste(event,'post')"><title>Briefablage: Post${np?`, ${np} neu`:''}</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="420" y="360" width="140" height="66" rx="8" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <g transform="rotate(-4 490 396)"><rect x="440" y="378" width="96" height="36" fill="#fff" stroke="#23314a" stroke-width="2.5"/><path d="M440 378l48 20 48-20" fill="none" stroke="#23314a" stroke-width="2"/></g>
    <g transform="rotate(3 490 400)"><rect x="436" y="384" width="100" height="34" fill="#fffdf6" stroke="#23314a" stroke-width="2.5"/><line x1="448" y1="396" x2="510" y2="396" stroke="#9fb0c4" stroke-width="3"/><line x1="448" y1="406" x2="490" y2="406" stroke="#9fb0c4" stroke-width="3"/></g>
    <path d="M426 404h128l-6 20H432z" fill="#9db4c7" stroke="#23314a" stroke-width="3"/>
    ${np?`<circle cx="548" cy="374" r="15" fill="#e2483d" stroke="#23314a" stroke-width="3"/>
    <text x="548" y="380" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="17" fill="#fff">${np}</text>`:''}
  </g>

  <!-- Zeitung -->
  <g class="ding" tabindex="0" role="button" aria-label="Zeitung: Presse und Medien" onclick="szeneKlick('zeitung')" onkeydown="szeneTaste(event,'zeitung')"><title>Zeitung: Presse und Medien</title>
    <g class="glanz" filter="url(#sz-schein)"><rect x="578" y="370" width="150" height="58" rx="6" fill="none" stroke="#ffc531" stroke-width="8"/></g>
    <g transform="rotate(-3 652 400)">
      <rect x="584" y="378" width="136" height="44" fill="#fbfaf3" stroke="#23314a" stroke-width="2.5"/>
      <text x="652" y="394" text-anchor="middle" font-family="Lilita One,sans-serif" font-size="13" fill="#23314a">BALLWOCHE</text>
      <line x1="592" y1="399" x2="712" y2="399" stroke="#23314a" stroke-width="1.5"/>
      <rect x="592" y="404" width="34" height="13" fill="#9fb0c4"/>
      <g stroke="#5b6b85" stroke-width="2.5"><line x1="632" y1="406" x2="710" y2="406"/><line x1="632" y1="413" x2="700" y2="413"/></g>
    </g>
  </g>

  <!-- Kaffee -->
  <g><path class="dampf" d="M760 372q-8-10 0-18q8-8 0-16" fill="none" stroke="#9fb0c4" stroke-width="3" stroke-linecap="round"/><path class="dampf dampf2" d="M774 372q-8-10 0-18q8-8 0-16" fill="none" stroke="#9fb0c4" stroke-width="3" stroke-linecap="round"/><path d="M748 380h40v34q0 10-10 10h-20q-10 0-10-10z" fill="#fff" stroke="#23314a" stroke-width="3"/><path d="M788 388q14 0 14 12t-14 12" fill="none" stroke="#23314a" stroke-width="3"/><rect x="752" y="392" width="32" height="8" fill="#1e9b57"/></g>

  <!-- Schreibtischlampe -->
  <g><path d="M850 330l70 90" fill="none"/><path d="M846 340l-60 34" stroke="none"/><polygon points="842,352 800,420 884,420" fill="url(#sz-licht)"/><rect x="860" y="410" width="56" height="12" rx="5" fill="#23314a"/><path d="M888 410l-16-52 -26-8" fill="none" stroke="#23314a" stroke-width="7" stroke-linecap="round"/><path d="M816 344q14-28 44-10l-10 18z" fill="#ffc531" stroke="#23314a" stroke-width="3"/></g>
</svg>
</section>`;}
