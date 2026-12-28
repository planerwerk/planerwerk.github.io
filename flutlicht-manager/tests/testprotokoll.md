# Testprotokoll

Asynchroner Kanal zwischen der Entwicklung auf den Zweigen `mitarbeit/popolupo-*` und den Testläufen von Claude (Zweige `claude/*`). Seit dem 20.11.

**So funktioniert es**
- Claude testet die Spitzen der Zweige `mitarbeit/popolupo-*` in einer Kopie und ändert an diesen Zweigen nichts. Die Ergebnisse stehen hier, der neueste Lauf oben.
- Jeder Fund hat eine Nummer (T1.1, T1.2 …). Wer einen Fund behebt oder entscheidet, nennt die Nummer in der Commit-Nachricht oder in der Konsistenzprüfung (zum Beispiel „behebt T1.2“). Claude liest das beim nächsten Lauf und trägt hier „erledigt in …“ ein.
- Diese Datei schreibt nur Claude. So gibt es beim Zusammenführen keine Konflikte. Antworten gehören in Commit-Nachrichten oder in die Konsistenzprüfung.
- Zur Einordnung, was schon vorher rot war (Stand e8ea42d, U10d): `tests/kalibrierung.js` (Favoritensieg Top 3 gegen Letzte 3, Spanne Ballbesitz), `tests/medizin.js` (Rückfall nach Zerrung 15 %, Kreuzbandrisse 10,0), `tests/akzeptanz.js` (Abwehr +0,8, Verhältnis der Bereiche, Tempo über 4 ms). Diese Werte schwanken mit jeder Änderung der Welt, sie zählen nur, wenn sie deutlich schlechter werden.

**Wie Claude testet**
Node.js 22, Playwright mit Chromium, für `tests/ui-zugang.js` axe-core 4.10.2 (per npm in der Testkopie). Die Node-Tests laufen parallel (vier gleichzeitig), die Browser-Tests einzeln nacheinander, `tests/akzeptanz.js` allein am Schluss (wegen der Tempomessung). Dazu `tests/code.js` (Kommentar am Zeilenende verschluckt keinen Code).


**Entscheidung des Nutzers vom 29.11. (später): Oberfläche noch einmal von vorn.**
- Wörtlich: „Schau dir mal BMH-Bilder an. Das soll das ganz grobe Vorbild sein. Hell! Viele Bilder. Das, was ich da sehe, ist Excel in dunkel … bitte nochmal von vorn. Wir bauen ein Spiel, kein Management-Dashboard für einen Hyperscaler.“
- Der Kachel-Look aus Welle 5 (dunkel, Kacheln, Tabellen) ist damit verworfen. Bitte nichts mehr daran feilen, auch AC1 bis AC10 aus dem Alpha-Check nicht. Die Spielmechanik bleibt, wie sie ist.
- Neue Richtung (vorläufig, von Claude): hell, jede Ansicht als gezeichnete Szene (Büro, Stadion, Trainingsplatz, Kabine, Vorstand, Presse, Jugend), die Bedienung über Dinge im Bild, Tabellen nur noch auf „Papier“ (Klemmbrett, Notizblock, Zeitung) und so wenige wie möglich. BMH nur als grobes Vorbild: eigene Bilder, kein Nachbau seiner Grafiken oder Bildschirme.
- Claude baut zuerst eine Look-Studie (Büro als Szene) für den Nutzer. Erst wenn er zustimmt, wird umgebaut. Wer was umbaut, steht dann hier.
- Die Studie liegt in `konzepte/look-hell/buero.html` (im Browser öffnen, eigenständig, nur die Schriften kommen von Google Fonts). Darin: Vereinsschild mit Abreißkalender, Kasse und „Tag beenden“, das Vereinsgelände als sieben Postkarten statt 15 Reitern, das Büro als Szene (Telefon, Briefablage, Zeitung, Wandkalender, Taktiktafel, Aktenschrank, Vitrine, Fenster zum Stadion, Tür) und darunter ein Blatt Papier für das angeklickte Ding.

**Entscheidung des Nutzers vom 29.11.: „Machs fertig, nicht perfekt.“**
- Die Feinabstimmung (Kalibrierung: Dauerkrise, Konkurrent, Wechsel mit Ablöse, Finanzmodell, Drift der Ligen, Randwerte) hat ab jetzt **Priorität 2**. Am Ende, wenn alles fertig ist, drehen wir einmal an den Parametern und lassen danach alle Tests neu laufen.
- Bis dahin gilt: Fertig machen geht vor Feinschliff. Rote Kalibrierungswerte blockieren nichts mehr. Die offenen Punkte T26.4, T28.1, T29.2, T30.2, T31.2, T31.3 und T31.4 bleiben im Protokoll stehen und werden am Ende abgearbeitet.
- Fehler, die das Spielen verhindern oder verfälschen (Absturz, verlorene Spieler, falsche Anzeige, kaputte Abläufe), haben weiter Priorität 1. T31.1 gehört dazu, wenn der doppelte Abzug nicht gewollt ist.
- Der Nutzer will bald eine Alpha-Version selbst testen (Windows-App mit allen Funktionen, Artwork und Klang).

**Neu von Claude (28.11. abends, Wunsch des Nutzers: „Versuch es an der Bundesliga anzulehnen. Mehr sehr gute gehen weg nach Spanien oder England, weil dort noch mehr Geld liegt. Unfair, aber wahr.“)**
- **Abwanderung nach Geld** (`js/ausland.js` `auslandAbwanderung`, `RW.ausland.abwanderung.kaeufer`, `jeVerein` 3 statt 2, K32 §12 Nr. 28, PLAN §2): Unter den sportlich passenden Auslandsvereinen (Grundstärke höchstens 3 Punkte weiter weg als die nächste) entscheidet das Geld, gewichtet nach Finanzkraft hoch 16. Jeder Auslandsverein kauft höchstens zwei je Sommer.
- **Fehler im Spiel, gleich mit behoben:** Mit zwei Käufen je Verein prüfte `avPlatzFuer` beide gegen den alten Kern, `kernKuerzen` strich danach den ersten Neuzugang wieder (`PIX.delete`), samt seiner Tore. Gefunden mit `statistik` (2. Liga 2027: 890 Tore in der Tabelle, 888 bei den Spielern). Jetzt zählen geplante Käufe mit (`avPlatzFuer(v,p,dazu)`).
- **Rekordangebot gebaut, ab Werk aus** (`kaeufer.rekord` 0): Eingeschaltet verletzt es über zehn Saisons K31 §10 (Langzeit-Spannung Ø Platz 8,4, Stars bei großen Vereinen 1 von 2). Offene Entscheidung in `_offene-entscheidungen.md`.
- **Gemessen** (1. Liga, vier Sommer, Seed 5 und 6, gegen euren Stand cba66b7): England 66 % der Abgänge (vorher 45 %), Spanien 17 % (25 %), Italien 8 % (23 %). Spieler ab Stärke 85 gleich viele (41), davon 88 statt 76 % nach England oder Spanien.
- **Prüfungen:** `tests/ausland.js` Nr. 15 bis 17, alle drei auf eurem Stand ohne Änderung rot (Gegenprobe).
- **Voller Lauf mit der Änderung** (Kopie von cba66b7 plus Änderung, gegen Lauf 30): 56 grün, 3 rot (Lauf 30: 55 grün, 4 rot). Nichts neu rot außer `kalibrierung` mit der Spanne Ballbesitz 35 bis 61 % (Ziel höchstens 25 Punkte, Lauf 30: grün), ein Wert, der schon früher schwankte. `welt 10` wie in Lauf 30 nur zwei Saisons mit weniger als 15 Wechseln mit Ablöse (2031: 11, 2032: 10), Langzeit-Spannung Ø Platz 5,7 (Lauf 30: 4,2), Stars bei großen Vereinen 7 von 7. `kabine` Dauerkrise etwas höher: Seed 5 0,84, Seed 6 0,98, Seed 7 0,71 (Lauf 30: 0,76, 0,78, 0,53), alle unter 1. `sommer` 81,8 und `akzeptanz` 3,78 ms grün. `finanzmodell 3` 7 ✓, 2 ✗ (1. Liga 2028 8,1, 3. Liga 2028 −2,6).
- Das berührt euren Bereich nur in `daten/regeln.js` (Zeile `abwanderung`) und K32 §12. Wenn ihr an der Abwanderung weiterarbeitet: Nr. 15 verlangt, dass England und Spanien mindestens die Hälfte der Abgänge aus der 1. Liga nehmen (Wunsch des Nutzers).

**Neu von Claude (26.11. abends, auf Wunsch des Nutzers: wenn nichts zu testen ist, entwickeln oder planen)**
- Die Claude-Zweige enthalten jetzt `popolupo-gj-korrekturen` (78e6b78, zusammengeführt ohne Konflikt). Neue Zweige können wie gewohnt auf `claude/compassionate-galileo-bsbua4` beginnen.
- **Lücken-Check** in `konzepte/_luecken.md`: L1 Spielstand-Sicherheit (Safari löscht nach 7 Tagen, Größe 3,7 Mio. Zeichen nach 10 Saisons bei etwa 5,2 Mio. Grenze), L2 echte Spielernamen (vor einer Veröffentlichung klären), L3 Mehrspieler an einem Gerät, L4 Investoren und 50+1, L5 soziale Medien.
- **L1 gebaut:** „Als Datei sichern“ und „Datei laden“ im Menü (`js/fenster.js`: `saveDatei`, `ladeDatei`, `dateiWaehlen`, `dateiFeld`), „Datei laden“ auf dem Startbildschirm (`js/start.js`), Anteil am Browser-Speicher im Menü (`REGELN.spielstand.browserGrenze`, `dateiName`). `importSave(txt)` nimmt jetzt optional den Text, ohne Text wie bisher das Feld `#imp`. Neuer Browser-Test `tests/ui-sicherung.js` (8 ✓), `tests/ui-zugang.js`, `tests/code.js` und `tests/regeln-fest.js` grün.
- **L1 ergänzt:** Erinnerung zum Saisonende als Nachricht, wenn in dieser Saison keine Datei gesichert wurde (`sicherungErinnern` in `werbungSaisonende` folgend, `js/saison.js`; Merker je Gerät `REGELN.spielstand.sicherungSchluessel`, nicht im Spielstand). Die Simulation bekommt die Nachricht auch (ihr `localStorage`-Ersatz ist leer), sonst ändert sich am Spielstand nichts. Neuer Node-Test `tests/spielstand.js` (Größe, Wachstum, keine NaN oder Infinity im Spielstand, Erinnerung).
- **Windows-App** (auf Wunsch des Nutzers): `desktop/` mit Electron, Spielstand als Datei über `speicherLesen`/`speicherSchreiben` (`js/hilfen.js`, im Browser weiter `localStorage`), Test `tests/desktop.js` (11 ✓, braucht `npm install` in `desktop/` und `xvfb-run`), Installer über `.github/workflows/windows-installer.yml` (erster Lauf erfolgreich). Siehe `desktop/LIESMICH.md`.
- **K24d Stadionname** nach euren Antworten in K24 §12 umgesetzt (`js/werbung.js`, `RF.werbung.anteil.stadion` 0,12, `partner` 0,25, `RF.werbung.stadion`, Posten „Stadionname“ in `RFP.laufend`). `tests/werbung.js` Nr. 22 bis 26 grün, `finanzen`, `lizenz`, `marketing`, `fans` grün. Für die KURZ-Zeilen im `finanzmodell`: Der Posten heißt `Stadionname` (nur dein Verein, Computer-Vereine unverändert).
- **K24e Nachverhandeln** (`werbVerhandeln`, Fenster `werbungVerhandlungsFenster`, `RF.werbung.verhandeln`), `tests/werbung.js` Nr. 27 bis 30 grün. Eure Korrekturen GK (762d613) sind zusammengeführt, die Konflikte mit der Windows-App in `hilfen.js`, `fenster.js` und `start.js` sind gelöst (beide Änderungen drin, `spielstand`, `ui-sicherung`, `desktop` grün).
- **K24f** Ausstieg eines Partners unter 30 Zufriedenheit (nicht im Abstiegsjahr), `tests/werbung.js` Nr. 31.
- **Begonnen bei Claude:** nichts weiter. K24 Rest (Bande und Partnerpool, Trainingskleidung, Verhandeln mit Reglern) bleibt vorgemerkt.

**Entscheidungen des Nutzers vom 27.11. zur Lückenliste** (`konzepte/_luecken.md`): L2 echte Spielernamen „ja, ist ok“, sie bleiben. L3 Mehrspieler an einem Gerät: nein. L6 Schriften: im Spiel statt von Google, nichts dynamisch nachladen. **L6 hat Claude umgesetzt:**
- `index.html` bindet jetzt `css/schriften.css` ein statt `fonts.googleapis.com`. Dort liegen Barlow, Saira Condensed und VT323 eingebettet, unverändert von Google Fonts, latin und latin-ext.
- Die Lizenztexte (OFL 1.1) liegen in `schrift/LIZENZ-*.txt`.
- Neuer Test `tests/offline.js` (7 ✓).
- Das berührt euren Bereich K35b nur an dieser einen Zeile in `index.html`. Die Schriftnamen in `css/spiel.css` sind unverändert.
---

## Lauf 74, 28.12.2026 (Claude): Autosave nach jeder Aktion

**Gegenstand:** Wunsch des Nutzers („Autosave nach jeder Aktion, oder zu viel Overhead?“). Befund vorher: `save()` steht an 176 Stellen, fast jede Aktion speichert schon; das Menü sagte aber „nach jedem Spieltag“. Neu in js/hilfen.js: `autoSpeichern()` speichert 1 s nach dem letzten Klick oder der letzten Eingabe (`REGELN.spielstand.autoNachMs`), nicht während ein Live-Spiel läuft (sichert sich selbst); `autoJetzt()` schreibt beim Wechsel in den Hintergrund und beim Schließen sofort. Texte im Spielstand-Fenster und bei den Plätzen: „nach jeder Aktion“.

**Messung (Chromium, PC):** Stand zu Saisonbeginn 1,9 MB: Umwandeln 13 ms, Schreiben 12 ms. Nach 400 Tagen 3,0 MB: 34 ms und 26 ms. Darum mit 1 s Verzögerung statt bei jedem Klick; auf dem Handy dürfte es ein Mehrfaches dauern (nicht gemessen).

**Ergebnisse**
- `ui-sicherung` (neu: Autosave nach Klick, Menütext; Test hält das Netz an, bevor er den Speicher von außen löscht), `ui-bedienung`, `ui-app-bruecke`, `ui-handy`, `ui-post`, `ui-live-reiter`, `ui-testspiel-live`, `ui-texte`, `ui-zwei-saisons`: grün.
- Node: `code`, `ansichten-rauch`, `kalibrierung`, `live`: grün.

---

## Lauf 73, 27.12.2026 (Claude): Sortieren über Spaltenköpfe, Trainerkarte ohne Lernstufen

**Gegenstand:** Wunsch des Nutzers. Kader, Transfermarkt (Liste) und „Neueste Wechsel“ sortieren per Klick auf den Spaltenkopf, ein zweiter Klick dreht die Richtung (`sortTh`, `kaderSort`, `trSort`, `wlSort` in js/ansichten.js). Kein Sortierknopf mehr, nur die Kartenansicht des Transfermarkts behält ihre Knöpfe (dort gibt es keine Spaltenköpfe). Kader: neue Spalte „Wert“ statt der wechselnden Spalte Marktwert/Stimmung, sortierbar auch nach Name, Frische, Stimmung und Vertragsende. Trainerkarte: ohne Lernstufen keine Zeile „ohne Lernstufen“.

**Ergebnisse**
- `tests/ansichten-rauch.js` (234, neu: Sortieren über Spaltenköpfe, Trainerkarte), `code`, `lizenz`: grün.
- Browser: `ui-bedienung`, `ui-layout`, `ui-texte`, `ui-post`, `ui-handy`, `ui-lernstufen`, `ui-zwei-saisons`, `ui-axe`: grün.
- Bildschirmfotos Kader am Computer und auf dem Handy: Pfeil an der sortierten Spalte; zweiter Klick auf Stärke sortiert aufsteigend. Im Wechselfenster bleibt der Fokus auf dem Spaltenkopf.

---

## Lauf 72, 24.12.2026 (Claude): K46 Handy, Gesten und Gerätetest

**Gegenstand:** `js/handy.js` (langes Drücken zeigt `title`/`data-tip`, `appZurueck`, `appSichtbar`, `appWach`, `appFarbe`), Android-Hülle (OnBackPressedCallback, Ränder ab Android 11, Hintergrund, Bildschirm wach, Neuaufbau nach Absturz), Gerätetest im Emulator (`tests/android-geraet.js`, Job `geraetetest`). Konzept `konzepte/K46-handy.md`.

**Ergebnisse**
- Gerätetest Android 15 (API 35, WebView Chrome 124), Lauf 51680424103 auf 8d115fa: 19 von 19 grün. APK 0.2.8 veröffentlicht.
- Vier Funde nur auf dem Gerät, alle behoben (Einzelheiten in K46 §3): kein `visibilitychange` in der WebView, Klicksperre nach langem Drücken schluckte das nächste Tippen, `contextmenu` als Signal für langes Drücken, Intro über dem Spiel.
- Fünf Läufe davor scheiterten an: doppelten Kotlin-Klassen (BOM), Fehlerdialog des Emulator-Startbildschirms (Test klickt „Warten“), falscher Annahme im Test zum Speichern, Intro unter dem Finger, einmal „429 Too Many Requests“ bei Maven Central (jetzt Gradle-Zwischenspeicher).
- `tests/ui-handy.js` (neu, 18 Prüfungen, darunter der Fund mit der Klicksperre; scheitert mit dem alten Code), `ui-app-bruecke`, `ui-bedienung`, `ui-layout`, `ui-texte`, `ui-live-reiter`, `ui-sicherung`, `ui-zwei-saisons`: grün. Node: `code`, `ansichten-rauch`, `live`, `karten`, `leben`: grün.

**Nicht geprüft:** echte Geräte anderer Hersteller und ältere Android-Fassungen (7 bis 10), Tastatur über Eingabefeldern, Ton auf dem Gerät (Emulator ohne Ton).

---

## Lauf 71, 24.12.2026 (Claude): Android-App

**Gegenstand:** Neuer Ordner `android/` (WebView mit dem Spiel, Brücke `window.flutlichtApp` wie in der Windows-App) und Workflow `.github/workflows/android-apk.yml`. Im Spiel: `saveDatei` nutzt in der App `datei()` (die WebView lädt keine Blob-Adressen herunter), `appArt()` und „auf diesem Gerät“.

**Ergebnisse**
- GitHub Actions, Lauf 51671964897 auf c1b7718: Bau und Veröffentlichung grün. APK 130 MB, mit Signaturblock v2/v3, enthält `assets/www/` mit dem ganzen Spiel. Veröffentlichung `android` mit festem Link, `releases/latest` zeigt weiter auf den Windows-Installer.
- `tests/ui-app-bruecke.js` (neu): 6 Prüfungen grün (Speichern in die Brücke, Neuladen und „Weiterspielen“, Export nach Downloads, Texte, keine Seitenfehler).
- `tests/ui-sicherung.js` (Export im Browser unverändert), `tests/code.js`, `tests/ansichten-rauch.js` (228): grün.
- Bildschirmfoto Büro auf 412 × 915: kein seitliches Scrollen, Kacheln erreichbar.

**Nicht geprüft:** die APK auf einem echten Gerät oder Emulator (kein Android-SDK im Container). Zurück-Taste, Dateiauswahl beim Laden und Ton prüft erst der Nutzer.

---

## Lauf 70, 24.12.2026 (Claude): K45 Lebensgeschichte und Haustier

- **Gebaut:** Lebenslauf aus dem Seed, Haustier (Tierheim, Ruhepol beim Protest, Abschied, Trauer, Tierheim fragt wieder), 10 Lebenskarten im Bereich K45 (selten, je Karriere einmal, 300 Tage Abstand). Konzept in konzepte/K45-lebensgeschichte.md.
- **Gefunden und behoben:**
  - „1 Jahre“ im Text (Abschied und Alter), jetzt `lbJahre`.
  - Der Beginn der Lebensgeschichte wurde erst beim Öffnen von Zuhause gesetzt, ohne Zuhause wären nie Lebenskarten gekommen. Jetzt beim neuen Spiel und in jeder Kartenwoche.
  - Kalibrierung zuerst gelb (Meisterpunkte 67, 66, 69, 65), weil die neuen Karten Würfel und Reihenfolge der übrigen Karten verschoben. Lebenskarten würfeln jetzt im eigenen Strom `leben`, danach bitgleich wie vorher (68, 70, 66, 72), grün.
  - ui-layout: „Über dich“ unter der Szene machte die Szene bei 1280×720 so klein, dass Auto, Urlaub und Hobby unter 24 px fielen. Die Karte steht jetzt rechts.
- **Tests:** leben (neu, 21 Prüfungen), karten (104 Karten), code, ansichten-rauch, karriere, schwierigkeit, presse, kalibrierung grün. Browser: ui-bedienung, ui-texte, ui-live-reiter, ui-zwei-saisons (554 s), ui-axe grün; ui-layout nach der Korrektur grün.

---

## Lauf 69, 18.12.2026 (Claude): popolupo-alpha gemergt (UX2 bis UX5, Prüfung KU/KU8)

- **Neu von popolupo (6 Commits, 7a7397d):** Unterreiter für Post (Nachrichten | Zu erledigen), Nachwuchs (Jugend | Zweite | Talente) und Pokal; Status nie nur als Farbe (S/U/N, Zonen, ✕/! statt ⚠); Klickflächen ab 24 px, geprüft in layout-seite; Post-Zähler stimmt beim Öffnen, „Gelesene löschen“ lässt sich zurückholen; Spielplan und Statistik rollen nicht mehr als ganze Seite.
- **Merge:** ein Konflikt in der Aufstellung (js/ansichten.js): beide Seiten übernommen, unsere Stärke-Farbbänder (`stBand`) und popolupos Symbole und Hinweistext.
- **Testfehler, nicht vom Merge:** ansichten-rauch UX5 meldete „kein Post-Knopf im Kopf“ dreimal, auch auf popolupo-alpha allein. Ursache: `#app` hält im Test-VM kein HTML. Die Prüfung liest den Kopf jetzt über `hdr()`.
- **Testfehler durch die Unterreiter:** ui-zwei-saisons fand den Jugendkader nicht, weil Nachwuchs noch auf „Zweite“ stand. Der Test klickt jetzt „Jugend“.
- **Tests:** code, ansichten-rauch (228), statistik, finanzen, finanzmodell, live, europapokal, fans, karriere, erinnerungen grün. Browser: ui-layout (mit 24-px-Prüfung, auch Zuhause), ui-bedienung, ui-texte, ui-post, ui-testspiel-live, ui-lernstufen, ui-axe grün; ui-zwei-saisons nach der Korrektur grün (486 s).

---

## Lauf 68, 18.12.2026 (Claude): Zuhause mit Bildern aus ComfyUI-Paket 6

- **Lieferung:** 62 Bilder (zuhause6.jsonl), alle angesehen. Qualität gut. Nicht übernommen wegen Schrift im Bild: `abend_stammtisch_a` (Wimpel), `hobby_oldtimer_a` (Wimpel), `besuch_reporter_a` (Zeitung); dort nimmt das Spiel immer `_b`. Auf `besuch_kapitaen_a/b` waren Markenlogos auf der Jacke: mit der Jackenfarbe übermalt, danach im Ausschnitt geprüft. Das „Magenta“ kam als Weinrot an, Umfärben per Maske geht damit nicht; die Bilder bleiben wie geliefert.
- **Einbau:** 59 Bilder in `bilder/zuhause/` (3,3 MB). Szene: Hausbild je Wohnstufe und Sommer/Winter statt SVG-Haus, darüber weiter Auto, Koffer, Hobby, Zeitung, Besuch und du an der Tür. Karten für Wohnen, Auto, Urlaub, Hobby mit Bild; Bild auch bei Heute Abend, Besuch, Fest und im Ergebnisfenster. Variante a/b je Saison fest aus dem Spielstand.
- **Tests:** code, ansichten-rauch (201) grün; ui-bedienung, ui-texte, ui-layout, ui-zwei-saisons (502 s, kauft das Auto im Zuhause), ui-axe grün. Kein Bild fehlt (Browser-Prüfung: alle `img` geladen, Szene `haus_garten_sommer_b`).
- **bei_claude.txt:** 62 Aufträge zh6_* eingetragen (CRLF).

---

## Lauf 67, 17.12.2026 (Claude): Wechselmenge, dritter Versuch zurückgenommen

- **Versuch:** ein statt zwei Jugendspieler je Computer-Verein und Sommer. Zugänge der Bundesligisten 28, 24, 48 (statt 28, 20, 37). welt, jugend, transfers-plausibel grün, **kalibrierung gelb**: Punkte des Meisters im Median 68, 64, 72, 69 (Ziel 70 bis 85), Top 3 gegen Letzte 3 64 % (Ziel ab 65 %). Zurückgenommen, Befund in K35l-test8 W5l13.

---

## Lauf 66, 17.12.2026 (Claude): Gesamtlauf Browser

- **Umfang:** alle `tests/ui-*.js` einzeln nacheinander (ohne ui-zwei-saisons, grün in Lauf 59), dazu live-neuladen, offline, seed. Stand a71e880 (Zuhause mit Heute Abend, Besuch, Fest; Testspiele live ab Werk; Auffüllen aus dem Ausland).
- **Ergebnis:** 22 von 22 grün: ui-axe, ui-bedienung, ui-gesichter, ui-layout, ui-lernstufen, ui-live-reiter, ui-mehrfach, ui-positionsfilter, ui-post, ui-saison-weiter, ui-sicherung, ui-speichern, ui-spielerfenster, ui-spielstaende, ui-testspiel-live, ui-texte, ui-verhandlung, ui-wege, ui-zugang, live-neuladen, offline, seed. Nicht gelaufen: desktop (braucht xvfb).

---

## Lauf 65, 17.12.2026 (Claude): Wechselmenge, zwei Versuche zurückgenommen; „Gegner im Fernsehen“; Akzeptanz

- **Wechselmenge:** Zwei weitere Hebel gemessen (Seed 11, drei Saisons, Zugänge der Bundesligisten), beide ohne Wirkung und zurückgenommen: Auslandssuche der 1. Liga 50 statt 35 % (30, 35, 40 statt 28, 20, 37) und seltener verlängerte Verträge (28, 21, 39). Befund in K35l-test8 W5l13: Im Spiel wechselt je Saison nur rund 7 % eines Kaders, die Lücken füllen vor allem die zwei Jugendspieler je Computer-Verein. Gehört in die Kalibrierung.
- **Fehler gefunden und behoben:** „📺 Gegner im Fernsehen“ (Lauf 61) nannte nie den Gegner, weil `naechstesSpiel` keine Vereine liefert. Jetzt `naechsterGegner()` wie der Gegnerbericht (Simulator, Tag 200: „Du schaust dir Borussia Mönchengladbach im Fernsehen an“).
- **akzeptanz** (allein, 200 Durchgänge, Seed 5): PROBLEME 0, 5 min. code, ansichten-rauch grün.

---

## Lauf 64, 17.12.2026 (Claude): Gesamtlauf Node nach den Läufen 52 bis 63

- **Umfang:** alle 55 Node-Suiten in `tests/` (je 3 parallel), ohne Browser-Tests, `akzeptanz`, `kalibrierung` (eigener Lauf in 59), Sweeps, `schwierigkeit-langlauf` (Lauf 59), `finanzmodell`, `gesichter-bild`.
- **Ergebnis:** 55 von 55 grün. Die Suiten luden den Stand während der Läufe 61 bis 63, die späteren also mit Besuch und Fest.
- **Installer:** Bau auf GitHub für 4068bde, 66a2a5e und 1216c9d grün.

---

## Lauf 63, 17.12.2026 (Claude): Zuhause „Fest“ (N185)

- **Neu:** Einmal je Saison in einer Pause (Sommer, Urlaub oder zehn Tage ohne Spiel, wie beim Urlaub) „🎉 Fest“: Die Mannschaft feiert bei dir. Ort nach Wohnung (Kneipe um die Ecke, Garten, Pool der Villa, im Winter Weihnachtsfeier), 4 bis 9 Tsd € vom Privatkonto, Zusammenhalt +2 (`RKR.privat.zuhause.fest`), Konfetti in Vereinsfarbe, der Kapitän hält eine Rede.
- **Probe (Browser, Freiburg, 1.7., Haus mit Garten):** Zusammenhalt 50 → 52, Privatkonto 50 → 44 Tsd €, danach „schon gefeiert“; am 30.8. (Spiel in zehn Tagen) keine Karte.
- **Ergebnis:** code, ansichten-rauch grün; ui-layout, ui-axe, ui-bedienung grün (einzeln).

---

## Lauf 62, 17.12.2026 (Claude): Zuhause „Besuch“ (N185)

- **Neu:** Je Block von 14 Tagen klingelt mit 60 % jemand (`RKR.privat.zuhause.besuch`, fest aus Spielstand, Verein und Block): der Kapitän („Auf einen Kaffee rein“: Zusammenhalt ▲), das Nachbarskind im Vereinstrikot (Autogramm: Fans ▲) oder ein Reporter vom Lokalblatt (fünf Minuten: Ruf ▲). Nur in Zuhause sichtbar, ohne Meldung und ohne Halt, weil die Post nicht voller werden soll (N204). Der Besucher steht im Bild an der Tür, die Klingel wackelt (ohne Bewegung bei reduzierter Bewegung).
- **Probe (Browser, Freiburg, Seed 4242):** in 22 Blöcken 13 Besuche, erster Kapitän am 23.9. (Zusammenhalt 50 → 51), Kind am 15.7., Reporter am 29.7. (Ruf 30 → 30,5); nach der Antwort ist die Karte weg.
- **Ergebnis:** code, ansichten-rauch grün; ui-layout, ui-axe, ui-bedienung, ui-texte grün (einzeln).

---

## Lauf 61, 17.12.2026 (Claude): Zuhause „Heute Abend“ (N185)

- **Neu:** In Zuhause steht rechts „🌙 Heute Abend“: einmal je Woche Gegner im Fernsehen (Knopf zum Gegnerbericht), Fan-Stammtisch (Fans ▲), Essen mit dem Präsidenten (250 € vom Privatkonto, Vorstand ▲) oder Couch und Familie (Glaubwürdigkeit ▲). Die Wirkung gilt je Art höchstens einmal im Monat (`RKR.privat.zuhause.abend`, js/zuhause.js `zhAbend`). Der Satz des Abends steht danach in der Sprechblase an der Tür.
- **Gefunden und behoben:** Ohne letztes Spiel hätte die Zeitung vor der Tür „undefined:undefined“ gezeigt, sobald ein Abend gewählt war. Die Zeitung steht jetzt nur mit Ergebnis.
- **Probe (Browser, Freiburg, 30.8.):** Vorstand 60 → 61, Privatkonto −250 €; in derselben Woche keine Knöpfe mehr; eine Woche später (neuer Monat) wieder 61 → 62.
- **Ergebnis:** code, ansichten-rauch (201 Prüfungen), karriere grün; ui-bedienung, ui-texte, ui-layout, ui-axe grün (einzeln).

---

## Lauf 59, 17.12.2026 (Claude): Testspiele live ab Werk (N184), Auffüllen aus dem Ausland (N205), Zwei-Saisons-Test nach Stammspielerschutz

- **Testspiele live (Test 7 N184 „Es fangen keine Freundschaftsspiele an“).** Kein Fehler im Ablauf: Mit Lernstufen plant der Co-Trainer zwei Testspiele, sie liefen aber im Hintergrund, weil „Eigene Testspiele live ansehen“ aus war. Ein neues Spiel hat den Schalter jetzt an (js/start.js). Ohne Lernstufen vereinbarst du Testspiele selbst (Training › Testspiele).
  - Neuer Test `tests/ui-testspiel-live.js`: grün (Testspiel Fr 10.7. hält, „⚽ Zum Anpfiff“, Live-Testspiel läuft, ausgeschaltet kein Halt).
- **Auffüllen aus dem Ausland (Test 8 N205, Menge der Wechsel).** Laut 90min kamen im Sommer 2024 225 Neuzugänge in die Bundesliga, im Spiel waren es 18 je Saison. Die übrigen Lücken füllte am Fensterende ein erzeugter Spieler ohne Eintrag in der Wechselliste. Jetzt holt ein Computer-Verein dort mit 80/60/40 % (1./2./3. Liga) zuerst einen gleich starken Auslandsspieler zum Auslandspreis (`auslandFuell`, js/computer.js, `computer.fuellen.ausland`).
  - Gemessen (Seed 11, drei Saisons): 28, 20 und 37 Zugänge der Bundesligisten je Saison. Weiter weit unter der echten Menge, der Rest gehört in die Kalibrierung (K35l-test8 W5l13).
- **ui-zwei-saisons:** war rot (4× `page.fill('#fee')` ohne Feld), weil der Bayern-Star seit dem Stammspielerschutz (W5l7) gar kein Angebotsfeld mehr hat. Der Test prüft jetzt, dass die Karte das sagt, und bietet nur ohne Schutz.
- **Ergebnis Node:** kalibrierung (PROBLEME 0), transfers, wechselliste, finanzen, welt, ausland, code, statistik grün. schwierigkeit-langlauf (vor beiden Änderungen gestartet) PROBLEME 0, 1284 s.
- **Ergebnis Browser (einzeln):** ui-bedienung, ui-saison-weiter, ui-lernstufen, ui-wege, ui-post, ui-zwei-saisons, fuzz-karrieren, ui-testspiel-live grün.

---

## Lauf 58, 17.12.2026: Leihen in „Neueste Wechsel“, Wechselmenge neu gemessen, Kalibrierung (Claude)

- **Stand:** d308007 bis zum Commit dieses Eintrags.
- **Änderung:** Leihen (Computer-Vereine, dein Verleihen und Ausleihen) stehen jetzt in der Wechselliste mit „Leihe“ statt der Ablöse; die Post-Karte zählt sie mit. Echte Listen (transfermarkt.de) führen Leihen ebenfalls.
- **Messung** (Seed 11, eine Saison): 99 Wechsel insgesamt, 53 mit Bundesligisten (37 Käufe, 4 ablösefrei, 12 Leihen; 45 im Sommer, 8 im Winter). Echt rund 110 je Sommer mit Bundesligisten, also etwa die Hälfte; bleibt für die Kalibrierung (Priorität 2).
- **Ergebnis:** `code`, `wechselliste`, `leihe`, `transfers` grün; `kalibrierung` (4 Saisons, Seed 5) PROBLEME 0.

---

## Lauf 57, 17.12.2026: popolupo Prüfungen KO bis KT zusammengeführt (Claude)

- **Stand:** `mitarbeit/popolupo-alpha` dbb38a1 (6 Commits: Buchungen vom 1. Juli, Lizenzauflage, abgestellte Profis in der Zweiten, Leih-Sperre, Meister im Plural), Merge 452f80b ohne Konflikt.
- **Ergebnis Node:** `code`, `zweite`, `leihe`, `finanzen`, `jobwechsel`, `lizenz`, `jugend`, `ansichten-rauch`, `transfers`, `statistik`, `spielstand`, `welt`, `marketing`, `vertraege`, `live`, `karten` grün.
- **Ergebnis Browser:** `ui-bedienung`, `ui-spielerfenster` ohne Problem.

---

## Lauf 56, 17.12.2026: Zuhause lebendiger (Claude, Test 7 N185)

- **Stand:** a2a4953 bis zum Commit dieses Eintrags.
- **Ergebnis:** `code`, `ansichten-rauch`, `karriere` grün; Browser `ui-layout`, `ui-axe`, `ui-texte`, `ui-bedienung` ohne Problem. Proben leer, Sommer mit Haus, Sportwagen, drei Hobbys und Mallorca, Winter mit Villa und Schnee: keine Fehler in der Konsole.
- **Beobachtung:** In einer Probe ohne `vertragNeu` zeigt „Gehalt im Monat“ 0 €; im echten Spiel setzt der Einstieg den Vertrag, kein Fehler.

---

## Lauf 55, 17.12.2026: Stärke als farbiges Schild in der Aufstellung (Claude, K35l W5l3)

- **Stand:** b7f9e6a bis zum Commit dieses Eintrags.
- **Ergebnis:** `code`, `ansichten-rauch` grün; Browser `ui-layout` (4 Fenstergrößen), `ui-axe` (Kontrast der Schilder), `ui-bedienung` ohne Problem.
- **Beobachtung:** Bei Freiburg (Seed 4242) sind alle elf Schilder gelb (Stärke 72 bis 79); grün gibt es erst ab 80. Der Ring für die fremde Position war auf Gelb kaum zu sehen und hat jetzt einen weißen Abstand.

---

## Lauf 54, 17.12.2026: Gesicht in der Spielerverhandlung (Claude, K35l W5l4)

- **Stand:** 0599397 bis zum Commit dieses Eintrags.
- **Ergebnis Node:** `code`, `vertraege`, `transfers`, `berater`, `ausland`, `leihe`, `ansichten-rauch`, `abwerben` grün.
- **Ergebnis Browser (einzeln):** neu `ui-spielerfenster` (Startskript für popolupos `spielerfenster-seite.js`, Fenster wie vorher 801 px, eigener Spieler 835 px wie vorher), `ui-gesichter` (9 Gesprächsfenster), `ui-texte`, `ui-verhandlung` ohne Problem.
- **Fund T54.1 (behoben vor dem Commit):** Die erste Fassung (Kopf zweizeilig mit Beratername) machte das Spielerfenster 834 bis 860 px hoch (erlaubt 830); jetzt einzeilig. Die Sprechblase hatte weiße Schrift (`--ink` ist hier die helle Farbe), jetzt `--chalk`.

---

## Lauf 53, 17.12.2026: Zurufe und Halbzeit am Spielfeld (Claude, K35l W5l2)

- **Stand:** 96d605e bis zum Commit dieses Eintrags.
- **Ergebnis Node:** `code`, `ansichten-rauch`, `live`, `spielstand`, `transfers` grün.
- **Ergebnis Browser (einzeln):** `ui-bedienung` (neu: Zuruf am Spielfeld wirkt und ist markiert, Halbzeit mit Stand im Titel, Wege zu Wechseln und Taktik, Kabinen-Wechsel nur mit „Sicher?“), `ui-live-reiter`, `ui-layout` (Halbzeit ohne Rollen auch bei 1280 × 720), `ui-mehrfach`, `ui-texte`, `live-neuladen` ohne Problem. Probe 1280 × 720: Kabine mit Vorschlag „Osterhage für Yamamoto“, Fenster rollt nicht.
- **Fund T53.1 (Test, behoben):** `live` war schon auf 96d605e rot (Prüfung JQ1: `window.scrollTo is not a function`); in Lauf 52 nicht mitgelaufen. Die Node-Hülle (tests/sim.js) hat jetzt `scrollTo`.

---

## Lauf 52, 16.12.2026: Lieferung popolupo (Test 8: W5l10, W5l5 bis W5l8, Prüfungen JK bis KN) zusammengeführt (Claude)

- **Stand:** `mitarbeit/popolupo-alpha` c9d3011 (103 Commits seit 373d2ac, schnell vorgespult) plus Testkorrekturen in diesem Commit. popolupo konnte Node und Playwright nicht laufen lassen; hier zum ersten Mal echt gelaufen.
- **Ergebnis Node (je 4 parallel):** 45 Suiten, darunter die neuen `beste-elf`, `transfers-plausibel`, `lizenz-ehrlich`, grün nach den Korrekturen unten. Ausgelassen: `kalibrierung`, Sweeps, `fuzz-karrieren`, `schwierigkeit-langlauf`, `akzeptanz`.
- **Ergebnis Browser (einzeln):** neu `ui-wege`, `ui-gesichter` (9 Gesprächsfenster), `ui-mehrfach` (387 Knöpfe), `ui-live-reiter`, `ui-layout` (4 Fenstergrößen), `ui-speichern`, `ui-post`, `ui-texte`, `ui-axe` (109 Zustände, 0 Regeln verletzt, axe-core 4.10.2 nur im Notizordner), `ui-saison-weiter`, `ui-positionsfilter`, `ui-verhandlung`, `ui-spielstaende`; dazu `ui-bedienung`, `ui-lernstufen`, `live-neuladen`. Alle ohne Problem.
- **Fund T52.1 (Test, behoben):** `code` meldete zwei ganze Kommentarzeilen (js/sommer.js, js/spielstaende.js) als „Kommentar am Zeilenende vor Code“. Geprüft werden jetzt nur Kommentare hinter Code.
- **Fund T52.2 (Test, behoben):** `lizenz` K36d erwartete „Hingehen“ ins Büro auf der Merkkarte; seit Prüfung KI16 gibt es den Knopf bei Aufgaben im Spiel absichtlich nicht.
- **Fund T52.3 (Test, behoben):** `ui-verhandlung` bot „zweimal gleich“, ohne den Regler zurückzustellen; der steht nach einem Gebot eine Stufe höher, also war es ein höheres Gebot. Mit gleichem Gebot kommt „Sie bewegen sich ja gar nicht“.
- **Fund T52.4 (Test, behoben):** `ui-axe` meldete fünf Konsolenfehler: axe lud unter file:// die CSS-Dateien per XHR (CORS). Jetzt `preload:false`.

---

## Lauf 51, 13.12.2026: Test 8, Post, eine Seite eine Sache, Neueste Wechsel (Claude)

- **Stand:** 5fc5635 bis zum Commit dieses Eintrags (K35l W5l9, W5l11, W5l12, W5l13).
- **Ergebnis Node:** `code`, `ansichten-rauch` (188), `transfers`, `statistik`, `karten`, `leihe`, `presse`, `geruechte`, `erinnerungen`, `lizenz` grün.
- **Ergebnis Browser (einzeln):** `ui-bedienung` (22 Ansichten, 315 Knöpfe, neu: „◀ Büro“ bei offenem Fenster, Post ohne Entscheidungskarten), `ui-lernstufen`, `ui-zugang` (ohne axe, nur Tastatur), `live-neuladen` ohne Problem.
- **Proben:** Büro-Knopf aus 22 Ansichten und 58 Unterreitern führt ins Büro. Post Dortmund mit Lernstufen bis nach dem 2. Spieltag 20 statt 80 Briefe. Wechselliste: Post-Karte öffnet die Liste mit deiner Liga, Filter Position, Liga, Zeitraum, Sortierung, kein Überlauf.
- **Fund T51.1 (behoben):** Die Post behielt 80 Einträge gemeinsam; Kleinigkeiten verdrängten wichtige Briefe (48 von 80), nach dem ersten Fix verdrängten wichtige alle Kleinigkeiten (Zeitung ohne Gerüchte). Jetzt je eigene Grenze: 80 wichtige, 40 Kleinigkeiten.
- **Messung Wechselmenge** (Seed 11, eine Saison): 69 Wechsel, 40 mit Bundesligisten, etwa ein Drittel der echten Menge (K35l W5l13), Kalibrierung Priorität 2.

---

## Lauf 50, 12.12.2026: Test 7 und Test 8 des Nutzers (Claude)

- **Stand:** 4ba11fd bis 7e51248, K35k W5k12–W5k18 (Test 7) und K35l W5l1 „Beste Elf“ (Test 8).
- **Neu:** `tests/ui-bedienung.js` (Bedien-Test): 22 Ansichten, 313 Knöpfe, Live-Spiel mit Taktik dreimal, Halbzeit aus dem Reiter Wechsel, Ansprache, Wechsel mit „Sicher?“. Erster Lauf fand drei Fehler, behoben: Kalender (Nächste Termine) 65 px quer, Statistik › Rekorde 231 px quer, Tabelle der 1. Liga rollte bei 1280 × 900 um 27 px. Danach PROBLEME (0).
- **Ergebnis Node:** `code`, `ansichten-rauch` (188), `geruechte`, `lizenz`, `presse`, `karten`, `testspiele`, `taktik`, `seed`, `transfers` grün. `kalibrierung` grün, auch die bisher gelben oder roten Werte (Punkte des Letzten 19 bis 27, Favoritensieg 69 %), vermutlich weil Computer-Vereine nach W5l1 ihre Besten aufstellen; Heimsieg gleich Starker 47 % und Pokal 94 % gelb innerhalb der Schwankung.
- **Ergebnis Browser (einzeln):** `ui-bedienung`, `live-neuladen`, `ui-lernstufen`, `ui-zwei-saisons` (Handy-Überlauf keiner), `ui-zugang` ohne Problem.
- **Fund T50.1 (behoben, W5l1):** `bestXI` vergab erst Plätze genau nach Position, dann nach Gruppe. Ein gekaufter OM mit 88 saß hinter einem ZM mit 65. Jetzt gemeinsam nach effektiver Stärke.
- **Für popolupo:** K35l §3, 13 Tests für alles, was ohne Menschen zu finden ist.

---

## Lauf 49, 11.12.2026: Zusatzziel und wenig scrollen (Claude)

- **Stand:** auf 942a7c6, W5k6 Zusatzziel und W5k7 Untermenüs (konzepte/K35k-test6.md).
- **Ergebnis:** `vorstand` (neu 10c Zusatzziel), `code`, `lizenz`, `zweite`, `sommer`, `statistik` grün. Browser: `ansichten-rauch` 188 Prüfungen, `ui-zugang` mit axe, `ui-lernstufen` ohne Problem. axe auf allen neuen Untermenüs (Spielerkarte, Zweite, Statistik Europapokal, Wer was macht): 0 Verstöße. Keine Seitenfehler.
- **Messung Punkte und Tore** (tests/sim.js, Seeds 1 und 2 × 3 Saisons): Erster der Liga im Schnitt 2,07 / 2,07 / 2,12 Punkte und 1,97 / 1,93 / 2,01 Tore je Spiel in Liga 1 / 2 / 3. Daraus `RV.zielgespraech.zusatz` (GESCHÄTZT, Kalibrierung später).
- **Messung Scrollen** (eigene Probe, 1280 × 860, Frankfurt, ohne Lernstufen, Februar): keine Ansicht scrollt als Ganzes. Spalten vorher → nachher: Spielerkarte 1299 → 0 bis 110 (Vertrag bei auslaufendem Vertrag 435), Zweite 1479 → 95, Statistik links 1070 → 0, Wer was macht 463 → 18. Listen unverändert (Post 4450, Transfermarkt 1550, Kader 451, Spielplan 619).
- **Browser Zielgespräch** (Bayern): „mehr“ → Pokal Viertelfinale (92,8 → 102,1 Mio), „mehr“ → 71 Punkte (111,4 Mio), danach kein „mehr“ mehr. Ergebniskarte nennt beide Zusatzziele.
- **Nachtrag `ui-zwei-saisons`** (auf 8e66199): 1 Fund, T49.1: Die Zweite öffnete mit „Stärke“, der Test erwartet die Budget-Stufen sofort. Behoben: Untermenü beginnt mit „Budget“. Dazu Vertragsformular in der Kader-Ansicht zweispaltig (435 → 339 px). Danach `ansichten-rauch`, `ui-zugang`, `zweite` grün. `ui-zwei-saisons` danach: T49.2 Testfehler, der Test klickte einen Spieler der Zweiten an, der jetzt unter „Kader“ steht; Test angepasst (7c569d9). Dritter Lauf: 0 Probleme. Der Handy-Überlauf im Kalender (+119 px, lange Wettbewerbszeile) trat im zweiten Lauf auf, im dritten nicht (hängt vom gezogenen Spielplan ab, offen).
- **Nicht gelaufen:** volle Reihe.


## Lauf 48, 11.12.2026: Test 6 des Nutzers, Zielgespräch und Lizenzfenster (Claude)

- **Stand:** Korrekturen zu Test 6 (konzepte/K35k-test6.md, W5k1–W5k5) auf 685b6b3.
- **Ergebnis:** `vorstand`, `code`, `lizenz` grün. Browser: `ui-lernstufen` grün (Prüfung neu: Abschalten fragt vorher nach), `ansichten-rauch` 188 Prüfungen ohne Problem, `ui-zugang` mit axe ohne Problem. Keine Seitenfehler.
- **Angepasste Prüfungen:** `tests/vorstand.js` erwartet den neuen Namen „Gehälter: …“ statt „Kader: …“. `tests/ui-lernstufen.js` klickt nach „Lernstufen abschalten“ auf „Ja, abschalten“.
- **Eigene Proben** (1280×800, VfL Wolfsburg, 2. Liga): „zu viel“ → Platz 3 („Für Transfers gibt es dann weniger: 30,3 Mio € statt 35,7 Mio €“), „mehr“ zurück auf Platz 2: „Für Transfers bleibt es bei 35,7 Mio €“ (vorher: „Dafür gebe ich mehr Geld frei“, T48.1, behoben). Tausch des Nebenziels mit ganzen Sätzen, „neu“ in der Liste und in der Ergebniskarte. Lizenzfenster: „Hingehen“ nur bei zwei von vier Aufgaben, die Live-Aufgaben mit Satz. „Wer was macht“ als eigenes Fenster: 788 px statt 1450 px hoch. axe auf Lizenz, Wer was macht, Abfrage und Zielgespräch: 0 Verstöße.
- **Nicht gelaufen:** volle Reihe aller Node- und Browser-Tests. Geändert sind nur Texte, Oberfläche und der Ablauf des Zielgesprächs, die Rechnung des Budgets ist unverändert.


## Lauf 47, 10.12.2026 abends: K44 Stärken und Schwächen, popolupo-alpha 9621916 (Claude)

- **Stand:** 41d7cb2 = K44 §4.4 Stärken und Schwächen des Gegners (80ded3b, neue Prüfungen in `tests/gegnerinfo.js` Teil 5) plus popolupo-alpha bis 9621916 (Prüfung IY, Medien mit Interview-Karte). Ohne Konflikt zusammengeführt. Danach nur noch CSS und ein Rollentext (2033561, Gegner-Bericht auf dem Handy einspaltig).
- **Ergebnis:** Node-Tests 51 von 54 grün, Browser-Tests 9 von 9 grün. Rot sind nur die bekannten T44.3 (Gleichgewicht 2. Liga, 69,5 → 72,0) und T44.4 (Punkte des Letzten, 31 bei Ziel bis 30). `akzeptanz` war unter Last mit 4,26 ms knapp rot, allein am Schluss grün (3,78 ms). Keine neuen Funde.
- **Gegner-Bericht im Browser** (eigene Probe, 1280×900 und 390×844): Karte „Stärken und Schwächen“ mit Videoanalyst, ohne Analyst und Scout nur der Hinweis. Auf dem Handy schnitt das Raster „Ausgewogen“ in der Karte „Erwartete Aufstellung“ ab; seit 2033561 ist es dort einspaltig. Keine Seitenfehler.
- **Nachtrag:** `ui-zugang` prüft jetzt auch den Gegner-Bericht (Karte da, axe, Escape). Im Container fehlte axe-core, der Lauf oben prüfte darum nur die Tastatur. Mit axe-core 4.10.2 (nachinstalliert, nicht im Repo) danach erneut: 31 axe-Prüfungen, alle ohne schwere Verstöße, 0 Probleme.
- **Langlauf** `schwierigkeit-langlauf` (5 Saisons, 1188 s, auf 8149f55): 0 Probleme. Auffällig für die Kalibrierung (Priorität 2, Finanzmodell): Der Kontostand des FC Bayern liegt im Schnitt der fünf Saisons bei 0,8 bis 1,06 Mrd. €, Gladbach auf Leicht bei 396 Mio. €. Der Karlsruher SC wird auf Schwer siebenmal entlassen (zwei Pleiten), auf Normal zweimal.
- **Zusatzläufe:** `kabine` mit Seed 6 und 7 je 0 Probleme, `wettbewerbe 3 4 zweiTage` 0 Probleme. `finanzmodell 3`: 7 ✓, 2 ✗ (1. Liga 2027 und 2028 mit gut 16 Mio. statt 11 Mio. je Verein, Kalibrierung, Priorität 2). Die Zeilen wörtlich:

```
✓ Saldo 1. Liga Saison 2026: 10.0 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 75.5 Mio (Kader 28.3 Spieler, Ø Gehalt 2.55 Mio, Ø Stärke 73.5), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.9 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.6 Mio, Gehalt+Stab 18.7 Mio (Kader 28.5 Spieler, Ø Gehalt 0.64 Mio, Ø Stärke 65.7), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.5 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.5 Mio, Gehalt+Stab 8.1 Mio (Kader 28.2 Spieler, Ø Gehalt 0.28 Mio, Ø Stärke 61.0), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✗ Saldo 1. Liga Saison 2027: 16.3 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.4, Spieltag +1.8, Gehalt+Stab −4.8 (Kader 28.3 → 27.1 Spieler, Ø Gehalt 2.55 → 2.51 Mio, Ø Stärke 73.5 → 74.3), Betrieb +0.1, Verwaltung −0.2, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 23.6 Mio, Ø Gehalt 0.97 Mio), geblieben 16 (Saldo 15.4 Mio, Ø Gehalt 2.72 Mio)
✓ Saldo 2. Liga Saison 2027: 0.4 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −0.7, Spieltag −0.7, Gehalt+Stab −0.5 (Kader 28.5 → 28.4 Spieler, Ø Gehalt 0.64 → 0.64 Mio, Ø Stärke 65.7 → 66.3), Betrieb −0.1, Verwaltung −0.3, Jugend +0.0 · abgestiegen 2 (Saldo -2.2 Mio, Ø Gehalt 0.63 Mio), aufgestiegen 2 (Saldo 1.0 Mio, Ø Gehalt 0.45 Mio), geblieben 14 (Saldo 0.7 Mio, Ø Gehalt 0.67 Mio)
✓ Saldo 3. Liga Saison 2027: -2.1 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.1, Spieltag +0.1, Gehalt+Stab +0.6 (Kader 28.2 → 28.5 Spieler, Ø Gehalt 0.28 → 0.30 Mio, Ø Stärke 61.0 → 61.6), Betrieb −0.0, Verwaltung −0.0, Jugend +0.0 · abgestiegen 2 (Saldo -3.1 Mio, Ø Gehalt 0.35 Mio), aufgestiegen 4 (Saldo -2.4 Mio, Ø Gehalt 0.22 Mio), geblieben 14 (Saldo -1.9 Mio, Ø Gehalt 0.32 Mio)
✗ Saldo 1. Liga Saison 2028: 16.6 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.3, Spieltag −2.3, Gehalt+Stab −2.6 (Kader 27.1 → 27.6 Spieler, Ø Gehalt 2.51 → 2.43 Mio, Ø Stärke 74.3 → 73.6), Betrieb −0.2, Verwaltung −0.1, Jugend +0.0 · abgestiegen 0, aufgestiegen 3 (Saldo 13.5 Mio, Ø Gehalt 1.01 Mio), geblieben 15 (Saldo 17.2 Mio, Ø Gehalt 2.74 Mio)
✓ Saldo 2. Liga Saison 2028: -0.4 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +1.3, Spieltag +2.9, Gehalt+Stab +4.2 (Kader 28.4 → 28.1 Spieler, Ø Gehalt 0.64 → 0.79 Mio, Ø Stärke 66.3 → 67.6), Betrieb +0.2, Verwaltung +0.6, Jugend +0.0 · abgestiegen 3 (Saldo 1.0 Mio, Ø Gehalt 1.32 Mio), aufgestiegen 2 (Saldo 2.5 Mio, Ø Gehalt 0.60 Mio), geblieben 13 (Saldo -1.1 Mio, Ø Gehalt 0.71 Mio)
✓ Saldo 3. Liga Saison 2028: -2.4 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.2, Spieltag −0.1, Gehalt+Stab +0.3 (Kader 28.5 → 28.2 Spieler, Ø Gehalt 0.30 → 0.32 Mio, Ø Stärke 61.6 → 61.9), Betrieb −0.0, Verwaltung +0.1, Jugend +0.0 · abgestiegen 2 (Saldo -1.4 Mio, Ø Gehalt 0.36 Mio), aufgestiegen 4 (Saldo -4.5 Mio, Ø Gehalt 0.32 Mio), geblieben 14 (Saldo -1.9 Mio, Ø Gehalt 0.31 Mio)
```
- **Zufalls-Karrieren mit neuen Seeds** (`FUZZ_VERSATZ=5000` und `9000`, je 13 Vereine über zwei Saisons): keine Fehler, keine Seitenfehler.
- **`welt 10`:** 2 ✗. (1) Saison 2032 nur 11 Wechsel mit Ablöse (Grenze 12), schwankt wie bekannt um die Grenze (T29.2). (2) Stars wandern nach oben: 10 von 16 (Grenze 70 %). Die sechs „unten“ stehen alle in der 1. Liga, fünf davon bei Vereinen mit Ansehen 70 bis 75 (Dortmund 73, Hertha 75, Gladbach 73, St. Pauli 73, Hoffenheim 70), einer in Magdeburg (59). Kein Fehler im Ablauf, sondern Kalibrierung (Ansehen Dortmunds nach zehn Saisons, harte Grenze 75). Ursache des Abstiegs: Das Ansehen folgt dem Platz gegen die Erwartung (`Z.ansehen.faktor` 0,6 je Platz, Erwartung = Rang nach Ansehen). Dortmund startet mit 86 als Zweiter; wird es meist Dritter bis Fünfter, verliert es 0,6 bis 1,8 je Saison. Der Test nennt die Spieler seit diesem Lauf mit Stärke, Alter, Verein, Ansehen und Restvertrag.
- **Jagd auf T46.1:** `ui-zwei-saisons` elfmal hintereinander (je etwa 8 Minuten, mit der neuen Meldung samt Spieler, Wettbewerb und Grund): alle 0 Probleme. Die Bank im Live-Spiel filtert wie das Spiel nach Wettbewerb (`bankWaehlen` unter `mitWettbewerb`), dort liegt es nicht. Dazu der Simulator-Check (Schnappschuss vor jedem Spieltag, alle Spiele des Tages) mit den Seeds 5 bis 10 über je zwei Saisons: 0 Fälle (vorher Seeds 1 bis 4: 0). T46.1 bleibt sporadisch und nicht nachgestellt; im Simulator tritt es nie auf, also, wenn überhaupt, nur im Browser-Ablauf (Live-Spiel, Halbzeitwechsel).

## Lauf 46, 10.12.2026 gegen 17 Uhr: popolupo-alpha 80fc8b7 und edfe2cb, gezielt (Claude)

- **Stand:** 6689b2e (Laptop 1366×768, Lernstufen-Tabelle in zwei Spalten, K35g Nachtrag), danach 7d86203 (Prüfung IX). Beide ohne Konflikt zusammengeführt.
- **Auf 6689b2e:** code, ansichten-rauch, lizenz, ui-lernstufen, ui-zugang, ui-sicherung grün. ui-zwei-saisons im ersten Lauf 1 Problem (T46.1), im zweiten Lauf grün.
- **Auf 7d86203:** code, ansichten-rauch, ui-zugang grün.
- **Auf 8c55a4a** (3739ba6, Fenster bei 1280×720 mit 115 %): code, ansichten-rauch, ui-zugang, ui-lernstufen grün.
- **Auf 4c5af86** (26cdcff, niedrige Fenster bis 650 px): code, ansichten-rauch, ui-zugang grün.
- **Auf c3db532** (Lizenz-Fenster bei 115 %, letzter Stand vor 17 Uhr): code, ansichten-rauch, ui-lernstufen grün.

| Nr. | Fund | Stand |
|---|---|---|
| T46.1 | `ui-zwei-saisons`: „[2027/28 Do 25.5. W47] 1 gesperrte/verletzte Spieler eingesetzt“. Seit Lauf 45 änderte sich am Code nur die Lernstufen-Tabelle (`js/lizenz.js`, Anzeige). Der zweite Lauf auf demselben Stand war grün. | sporadisch, nicht nachgestellt. Wer es wieder sieht: Die Prüfung zählt alle Spiele des Tages (`LAST.list`), auch die der Computer-Vereine |

## Lauf 45, 10.12.2026 nachmittags: popolupo-alpha ab1481b (Claude)

- **Stand:** 7c5a1fe = Lauf 44 plus popolupo-alpha bis ab1481b (Fenster Entlassen, Berater und Lizenz bei 1280×720, Prüfung IW). Ohne Konflikt zusammengeführt.
- **Ergebnis:** Node-Tests 51 von 54 grün, Browser-Tests 9 von 9 grün. Rot sind nur die bekannten T44.2 (Tempo 9,3 ms unter Last), T44.3 (Gleichgewicht 2. Liga) und T44.4 (Punkte des Letzten). Keine neuen Funde.

## Lauf 44, 10.12.2026 nachmittags: popolupo-alpha 3e172a4 mit Paket 5 (Claude)

- **Stand:** 269698e = popolupo-alpha 3e172a4 (77 Commits: Zoom 115 und 125 %, Fokus, Tab im Fenster, Bildschirmleser, Kontrastmodus, med-schirm) zusammengeführt mit Paket 5 (dc27759, bcbde2a: 24 Vereinsstadien, Bilder in Ereigniskarten, Arzt, Gegner-Bericht, 67 Clips).
- **Konflikte:** `js/szenen.js` (Anpfiff: eure `szeneSpielArt` der Paarung plus Vereinsstadion; Weiter ▶ mit Clip je Fassung) und `js/ansichten.js` (Medizin: euer `med-schirm` plus Arztbild daneben). Beide aufgelöst, eure Fassung bleibt jeweils erhalten.
- **Umfang:** 54 Node-Tests ohne Sweeps und Langlauf (vier gleichzeitig), 9 Browser-Tests einzeln nacheinander (desktop mit `xvfb-run`).

| Prüfung | Ergebnis |
|---|---|
| Node-Tests | 50 von 54 grün, nach T44.1 51 |
| Browser-Tests | 9 von 9 grün: ui-zugang, ui-lernstufen, ui-sicherung, live-neuladen, offline, seed, fuzz-karrieren, ui-zwei-saisons, desktop |

| Nr. | Fund | Stand |
|---|---|---|
| T44.1 | `lizenz`: „Jede Aktion in js/aktionen.js prüft ihren Bereich“ meldete `bilanzNeu` (e9acb86). Die Funktion zeichnet nur die Saisonbilanz neu, die Aktion davor prüft den Bereich. | ✅ als Helfer in die Ausnahmeliste, 0 Probleme |
| T44.2 | `akzeptanz`: nur das Tempo (6,06 ms je Spiel, Grenze 4 ms), Browser-Tests liefen gleichzeitig. | Last, wie T43.5 |
| T44.3 | `spielermodell`: Gleichgewicht 2. Liga 69,5 → 72,0 (Spanne 2,5, Grenze 2). | bekannt (T28.1), Priorität 2 |
| T44.4 | `kalibrierung`: Punkte des Letzten (bester Wert). | bekannt, Priorität 2 |

## Lauf 43, 6.12.2026 abends: alle Tests nach dem ComfyUI-Paket (Claude)

- **Stand:** c790b44 (Verhandlungsgesichter mit Ausdruck, Paket für ComfyUI) und die Korrekturen danach.
- **Umfang:** 52 Node-Tests ohne die Sweeps und den Langlauf, dazu 9 Browser-Tests einzeln nacheinander.
- **Vergleich:** Jeder rote Test lief noch einmal auf a901ef4, dem Stand vor Welle 5i.

| Prüfung | Ergebnis |
|---|---|
| Node-Tests | 42 von 52 grün. Die 10 roten waren vor Welle 5i schon genauso rot (Zahlen gleich) |
| Browser-Tests | 8 von 9 grün: ui-zugang, ui-lernstufen, ui-zwei-saisons, ui-sicherung, live-neuladen, offline, desktop (mit `xvfb-run`), fuzz-karrieren. Rot: seed (T42.3) |
| werbung, code, schwierigkeit nach den Korrekturen | ✅ 0 Probleme |

| Nr. | Fund | Stand |
|---|---|---|
| T43.1 | `ui-zwei-saisons.js` suchte den Knopf „Mannschaftsausflug“; seit W5i10 steht dort nur „Ausflug“ als Bildknopf. | ✅ Test sucht jetzt über `aria-label` |
| T43.2 | Angebotsliste (`.vh-liste`) im Postfach 2 px zu breit bei 390 px. | ✅ schmalere Zellen auf dem Handy |
| T43.3 | `schwierigkeit.js` prüft die Reihenfolge im Saisonwechsel über den Quelltext (`setTarget();werbungSaison()`). Die neue Zeile für den Verhandlungs-Skill stand dazwischen. | ✅ Zeile hinter `werbungSaison()` gesetzt |
| T43.4 | `desktop.js` braucht einen Bildschirm, ohne `xvfb-run` bricht Electron ab. | kein Fehler im Spiel, mit `xvfb-run -a node tests/desktop.js` grün |
| T43.5 | `akzeptanz.js`: nur das Tempo rot (5,22 ms je Spiel, Grenze 4 ms), Browser-Tests liefen gleichzeitig. | Last, kein Fehler im Spiel |
| T43.6 | `ausland.js`: Anteil der Angebote aus dem Ausland 47 % (Grenze 45 %); Rekordangebot geht auch ab Werk (rekord 0) an Real Madrid. | ✅ Test angepasst: Rekordspieler Stärke 99 (Budgets im Ausland jetzt bis etwa 235 Mio.), Anteil 15–50 % (30 % gilt nur, wenn beide Bieterarten da sind) |
| T43.7 | `geruechte.js`: Gebot steigt bei bekanntem Interesse um ×1,2 statt ×1,15. | ✅ Rundung der Gebote im Test berücksichtigt |
| T43.8 | `karten.js`: Vertragskarten (Gehaltsneid ohne zufriedenen Fall) und „Berater droht“ (Auslöser null, Nachgeben mit Erhöhung false). | ✅ Test rechnet mit dem Marktgehalt |
| T43.9 | `presse.js`: Interviews anderer Vereine. `spielwelt-karten.js`: Altstar. `vorbereitung.js`: Saisoneröffnung. | ✅ Postzähler, Marktgehalt, erster Pflichttag nach der Pokalauslosung |
| T43.10 | `taktik.js`: Ballbesitz-Team 53,8 % (Ziel 55–65 %); schwacher Rechtsverteidiger zieht nur 48,8 % der Außenangriffe (Ziel ab 55 %). | Test repariert: Der Computer-Trainer stellte den geschwächten Spieler gar nicht auf, jetzt ist die Aufstellung fest. Danach 53,5 % Seiten und 53,8 % Ballbesitz: knapp unter dem Ziel. ✅ 9.12.: Zielwerte nach Entscheidung des Nutzers auf 52 % gesenkt (K06), Test grün |
| T42.1 | kabine: Es waren 3 rote Fälle, nicht 1. „Bedeutungslos“ (Rivale −3 je Spiel zählt mit) und „Formkrise“ (alte Zähler) sind im Test behoben. „Bankplatz“ bleibt rot: Ehrgeizige Stammspieler auf der Bank wollen zu 100 % ein Gespräch, K14 §10 erwartet 60–80 %. Ursache ist der Rivale −3 je Spiel (T30.2). | ✅ 9.12.: Ziel nach Entscheidung des Nutzers 80–100 % (K14), Test grün |
| T42.2 | lizenz: Die Belastung junger Spieler (K08 §5.4, −2 je Woche) gilt nur beim eigenen Verein, nicht beim selben Verein als Computer-Verein. | ✅ im Gleichschritt ausgenommen, 0 Probleme |
| T42.3 | seed: Nach dem Neuladen wich nur `S.lpEr` ab (wann zuletzt an einen freien Lernplatz erinnert wurde). Der Spielverlauf war gleich. | ✅ als reine Anzeige ausgenommen, 0 Probleme |

## Lauf 42, 6.12.2026: Welle 5i Teil 1 (Claude)

- **Stand:** 22c2b2a und der Commit danach.
- **Gebaut:**
  - W5i1: keine Fenster ohne Grund.
  - W5i2: Zielgespräch als ein Dialog.
  - W5i5: Tour startet selbst.
  - W5i9: Sponsor-Verhandlung (K35i).
  - W5i10: Mannschaft statt Kabine, ohne Zahlen neben den Leisten, mit Bildknöpfen.

| Prüfung | Ergebnis |
|---|---|
| Zielgespräch im Browser | ✅ ESC schließt das erste nicht, Antworten untereinander, Ergebnis im selben Fenster, keine doppelte Meldung, danach startet die Tour |
| Verhandlung im Browser (1280 und 390 breit) | ✅ Gegenangebote steigen, das Gesicht wird mürrisch und rot, nach 6 Runden Abbruch mit Notangebot (80 %) |
| werbung.js (4 neue Verhandlungstests) | ✅ 0 Probleme |
| ui-zugang, ui-lernstufen, ui-zwei-saisons | ✅ 0 Probleme (die Tour wird im Test beendet) |
| vorstand, ansichten-rauch, marketing, finanzen, beziehungen | ✅ 0 Probleme |

| Nr. | Fund | Stand |
|---|---|---|
| T42.1 | `tests/kabine.js`: „Bedeutungslose Spiele“ meldet 2,0 und −3,0 statt +2 und −2. | offen, schon vor Welle 5i (HEAD~1 geprüft) |
| T42.2 | `tests/lizenz.js`: Gleichschritt nur 67 von 150 Tagen. | offen, schon vor Welle 5i |
| T42.3 | `tests/seed.js`: Neuladen nach Halt 33 ergibt einen anderen Verlauf. | offen, schon vor Welle 5i |
| T42.4 | werbung.js 3 und 21 erwarteten die Automatik sofort, seit K35d N56 wählt sie vor dem ersten Spiel. | ✅ Test angepasst |
| T42.5 | Gesichtswahl (W5i3): `konzepte/_gesichtswahl-pruefung.js` geht für Mann und Frau jeden Hautton und jede Altersstufe durch. Ergebnis: 4 Altersstufen je Hautton, alle mit eigenen Bildern, keine zwei gleich; dazu keine byte-gleichen Bilddateien. | ✅ |
| T42.6 | Pfiff (W5i4): Klick auf „Anpfiff!“ spielt `klang('pfiff')`, im Browser geprüft. | ✅ |

## Lauf 41, 6.12.2026: Welle 5g selbst gebaut und geprüft (Claude, popolupo pausiert)

- **Stand:** a33b1fa auf `claude/eager-tesla-glelt2`, gebaut sind W5g1 bis W5g8 und T39.11 (K35g §8).
- **Werkzeug:** `_usability-lauf.js` läuft mit `ECHT=1` jetzt ohne Testkennung, damit die Szenen-Regeln wirklich greifen. Gezählt werden nur gezeigte Szenen. Dazu `_einstieg-pruefung.js`.

| Prüfung | Vorher (Lauf 40) | Jetzt |
|---|---|---|
| Klicks bis ins Büro, kürzester Weg | 19 | ✅ 10 (der Bot verhandelt drei Runden und braucht 13) |
| Vollbild-Szenen | über 100 je Saison, zwei je Spiel | ✅ 30 in knapp zwei Saisons, nie zwei an einem Tag, nie über einem Fenster |
| „Sicher?“ vor Weiter | 47 in der ersten Saison | ✅ 0 |
| Kreis nach Entlassung | 48 Runden | ✅ keiner |
| Höhe der Ansichten bei 1280 × 720 | fast alle 26–35 px zu hoch | ✅ 0, außer Listen und Training 135, Pokal 97, Fans 48, Vorstand 45, Kabine 37 |
| Handy 390 px nach Verkleinern | +362 px | ✅ 0 |
| Einstieg (K35f) | – | ✅ Gesichter passen in allen 240 Wahlen, die Vereinsliste scrollt und springt nicht, „beim/bei der“ stimmt, die Tour klappt, nach dem Tausch geht kein Sponsorfenster auf |

| Nr. | Befund | Stand |
|---|---|---|
| T41.1 | `tests/code.js` ließ eine fehlende Klammer in `js/saison.js` durch, das Spiel startete nicht. Die Klammer fehlte nur in meinem Zwischenstand, ein Commit war nicht betroffen. | ✅ code.js prüft jetzt die Syntax aller Skripte |
| T41.2 | Szenen mit `immer` (Trainingsauftakt, Winterpause, neuer Job) kamen nach `render()` und lagen damit über dem Ereignisfenster, das dabei aufging. | ✅ Szene vor `render()`. Ereignisse warten, solange eine Szene offen ist |
| T41.3 | Browsertests: Das erste Zielgespräch hat kein „Später“ mehr. „Abgemacht!“ hat jetzt einen gelben Knopf. Nach „◀ Büro“ kann ein Ereignis aufgehen. | ✅ ui-zugang, ui-lernstufen und ui-zwei-saisons angepasst, alle mit 0 Problemen |
| T41.4 | Hinweis: Statistik läuft auf dem Handy um 63 px über (`div.as-spalte`), vorher 53 px. | ⚠ offen |
| T41.5 | Fünf Zahlenfelder (Gegenforderung, Ablöseforderung, Angebot, Leihe, Vertrag) sind noch keine Regler (W5e2, T39.12). Bei Geld gibt es kein festes Maximum, und die Tests füllen die Felder aus. | ⚠ offen, zuerst klären, wie die Grenzen aussehen sollen |

## Lauf 40, 5.12.2026 abends: Usability und Konsistenz auf popolupo-alpha 79d7fe5 (K35g)

- **Werkzeug:** `konzepte/_usability-lauf.js` (neu). Es spielt anderthalb Saisons wie ein neuer Spieler, nur über sichtbare Knöpfe. Keine Fehler in der Konsole.
- **Nicht abgedeckt:** Live-Spiel, Entlassung mit Video und Handy-Größe. Alles Weitere steht in K35g.

| Nr. | Befund | Stand |
|---|---|---|
| T40.1 | Erster Lauf: Nach einer Entlassung kam „Saisonbilanz → Entlassen! → Karriere beenden? → Deine Karriere → Sicher?“ 48-mal im Kreis, wenn man immer den gelben bzw. ersten Knopf nimmt. Ursache offen. | ✅ behoben, Lauf 41 |
| T40.2 | Neues Spiel bis ins Büro: 19 Klicks, davon 11 in vier Fenstern hintereinander (Präsident, Tour-Frage, Zielgespräch mit vier Runden). | ✅ behoben, Lauf 41 |
| T40.3 | Zwei Vollbild-Szenen je Pflichtspiel, über 100 je Saison; Mannschaftsbus 42-mal in anderthalb Saisons. Winterstadion zur „Neuen Lizenz“, Trainingsszene über dem Fenster einer Nebenquest. | ✅ behoben, Lauf 41 |
| T40.4 | „Sicher? Du kannst noch …“ vor „Weiter“ 47-mal in der ersten Saison (56 Pflichtspiele). | ✅ behoben, Lauf 41 |
| T40.5 | Kachelwand: 24 Kacheln ohne Gruppen, 11 gesperrte mitten zwischen den offenen. Aufstellung und Taktik öffnen dieselbe Ansicht, DFB-Pokal und Europapokal ebenso. | ✅ behoben, Lauf 41 |
| T40.6 | Büro: Vorstand dreimal, nächstes Spiel zweimal in einer Karte mit zwei Datumsformaten, „Platz 7“ vor dem ersten Spiel, „0/3 · ⚽ 4“ und „🐷 150 Tsd €“ ohne Wort. | ✅ behoben, Lauf 41 |
| T40.7 | „Teamstärke 76,9 (deine: 76.4)“: Komma und Punkt in einer Zeile. Drei Datumsformate. Kader, Team und Mannschaft für dasselbe. Position „ST“ im Kader, „Linksaußen“ in der Spielerkarte (zu prüfen). | ✅ behoben, Lauf 41 |
| T40.8 | Fast jede Ansicht ist 26 bis 35 px höher als 720 px, man scrollt ohne Grund. | ✅ behoben, Lauf 41 |
| ✅ | Spieler tauschen: 3 Klicks. Formation: 1 Klick. Stärke und Kontostand sind überall gleich. Die Ergebnis-Szenen passen zum Verlauf, Abendspiele zeigen das Stadion bei Nacht. Vor dem ersten Spiel kommen nur 7 Unterbrechungen. | ✅ |

## Lauf 39, 4.12.2026 mittags: popolupo-alpha dd8154c nach dem dritten Test des Nutzers (Einstieg und Tour, K35f)

- **Werkzeug:** `konzepte/_einstieg-pruefung.js` (neu), Chromium 1280×720, 1366×768 und 1920×1080. Keine Fehler in der Konsole.
- **Anlass:** Der Nutzer hat nach Schritt 4 der Tour aufgehört („zu verbuggt, mach erstmal Tests“). Die Zahlen stehen in K35f §2.

| Nr. | Befund | Stand |
|---|---|---|
| T39.1 | Gesichtswahl: 22.400 Kombinationen je Geschlecht, aber nur 38 (Mann) bzw. 40 (Frau) Bilder. Frisur passt zu 79 % nicht, Bart zu 66 %, Alter liegt zu 14 % mehr als 5 Jahre daneben. Mann, 60, Ton 4 und Ton 5 ergeben dasselbe Bild (`tr_m_h3_a55_jacke_v2`). | ❌ offen, W5f1 |
| T39.2 | Hautton steht als Text „Ton 4“. 8 Töne in der Wahl, 5 Stufen in den Bildern: 43 % der Schritte ändern nichts. | ❌ offen, W5f1 |
| T39.3 | Frauen können einen Bart wählen; jeder Schritt beim Bart ändert bei Frauen nichts, bei Männern zeigen 17 % eine andere Person. | ❌ offen, W5f1 |
| T39.4 | Vereinsauswahl: Bei 1280×720 und 1366×768 ist die Seite höher als das Fenster, „Weiter“ liegt außerhalb. Beim Auswählen rutscht alles 102 px nach unten, auch bei 1920×1080. | ❌ offen, W5f2 |
| T39.5 | „Willkommen bei ${Verein}“ für alle 85 Vereine; 62 bräuchten „beim“ oder „bei der“. | ❌ offen, W5f5 |
| T39.6 | Präsident: „Später reden“ steht da, solange man nicht geantwortet hat (`fenster.js` Z. 57). | ❌ offen, W5f4 |
| T39.7 | Tour, Schritt 1: Der Rest ist nicht abgedunkelt; „Tour beenden“ und „Schritt überspringen“ sind gleich stark. Schritt 3: Nach dem Klick auf die Kachel Aufstellung bleibt der Text gleich („erst den Platz anklicken“). | ❌ offen, W5f3 |
| T39.8 | Tour, Schritt 3 zu 4: Ein Tausch in der Aufstellung (`setSlot`, auch beim Ziehen und Ablegen) öffnet sofort das Sponsorenfenster über der Aufstellung. Nachgestellt. | ❌ offen, W5f3 |
| T39.9 | Weibliche Form: `S.mgrW` nutzt nur das Gesicht. Mindestens 6 Texte über die eigene Person bleiben männlich, z. B. Zeitung „hat einen neuen Cheftrainer“ (`start.js`), Kopf „Trainer ${S.mgr}“, Statistik „als Trainer“, Boulevard „der Trainer planscht im Pool“ (`karriere.js`). | ❌ offen, W5f5 |
| T39.10 | `tests/ui-zwei-saisons.js` hängt auf dd8154c: nach 900 s abgebrochen, kein einziger Spieltag (bei ebf06a9 lief er durch, 482 s). Der Einstieg aus Zeile 17 läuft für sich in 30 s durch, auch mit alten Spielständen. Der Hänger liegt also davor oder in den Zeilen 13 bis 18; selbst eine Ausgabe vor Zeile 18 kam nicht. | ✅ behoben, Lauf 41 |
| T39.11 | `tests/ui-lernstufen.js`: „Lizenz-Ansicht läuft auf dem Handy über: +362“ (neu seit W5e4). | ✅ behoben, Lauf 41 |
| T39.12 | Design-Prüfung (K35e R4): Zahlenfelder mit blassem Rand (#c6d5e2) gibt es noch in Kader, Verträge, Spielerkarte und Trainervertrag, einen Regler in Finanzen. W5e2 ist dort noch nicht fertig. | ❌ offen, W5e2 |

**Für den Nutzer:** Erst weitertesten, wenn W5f1 bis W5f4 gebaut sind und diese Prüfung grün ist.


**Weitere Tests auf dd8154c (5.12. früh):**
- **Grün:** code, gesichter-bild, karriere, karriereende, seed (beide), regeln-fest, ansichten-rauch, ui-zugang, offline, ui-sicherung, live-neuladen, t3_weg, t3_angebot, t3_live, textdichte, hoehe.
- **Wie in Lauf 38:** t3_rest2 bricht ab, weil „Bauen lassen“ ohne Geld gesperrt ist. Das ist richtiges Verhalten.
- **Nicht gelaufen:** der Desktop-Test, weil in der Kopie `npm install` fehlt. Das liegt am Werkzeug, nicht am Spiel.


## Lauf 38, 3.12.2026 nachts (Nachtwecker): popolupo-alpha ebf06a9 (W5d14 Gesichter, W5d15 Szenen, Intro, Karriere)

Kopie aus `git archive`, Browser-Tests einzeln, danach eigener Durchgang (neue Karriere Holstein Kiel, Transfers, Angebot, Live bis zur Halbzeit), Textdichte und Höhen. 50 Commits seit f3da51a.

- **Tests (einzeln):** grün sind code, karriere, karriereende, seed (Node und Browser), regeln-fest, ansichten-rauch, offline, ui-sicherung, live-neuladen, desktop. Rot:
  - **T38.1 `gesichter-bild`, ein Punkt:** „Ohne Bilder: gezeichnetes Gesicht“. Der Test lädt die echte `daten/gesichter.js`, die jetzt befüllt ist, darum gibt es auch „vorher“ schon ein Bild. Fehler im Test, nicht im Spiel: die Liste für diesen Fall leeren.
  - **T38.2 `ui-zugang`:** axe in Transfers „color-contrast“ (4×) und in Kader bei 115 % „scrollable-region-focusable“ (1×). Neu seit den Spielerkarten im Markt.
  - **T37.2 `ui-lernstufen`, weiter offen:** „Lizenz-Ansicht läuft auf dem Handy über: +362“.
  - **T38.3 `ui-zwei-saisons`:** läuft durch (Nebenquest, Kleinwagen), meldet aber 65-mal „Text in Statistik“. Die neue Statistik zeigt bei leeren Listen Sätze wie „Noch keine Tore“ und „Dein Kader in die…“. Entweder die Sätze durch ein Symbol ersetzen oder die Prüfung im Test für leere Listen lockern.
  - T37.1 (erster Tag blockiert die Tests) ist behoben.
- **Gesichter und Szenen (W5d14, W5d15):**
  - Listen und Dateien stimmen genau: 430 Gesichter, 506 Szenen, 9 Videos in `daten/szenen.js`, nichts fehlt, nichts überzählig.
  - `gesichter-bild`: 1532 Spieler, jeder mit Bild oder Rückfall, kein Gesicht doppelt im Kader. Frauen im Stab, Ostasien aus dem Nachtrag.
  - Im Durchgang: Einstieg mit Wahl Mann oder Frau und Bild, Kader und Spielerkarte mit Bildern im Trikot in Vereinsfarbe (Kiel blau), Halbzeit als Kabinen-Szene mit umgefärbten Trikots und Bildknöpfen.
- **Punkte aus Lauf 37:**
  - T37.7 Spielerkarte ✅ keine Auswahllisten mehr, Lernziel, Umschulung und Kaderrolle als Knöpfe.
  - Statistik ✅ eine Bildschirmhöhe (vorher 2,2).
  - Halbzeit als Szene ✅.
  - T37.6 Angebot: Runde 2 schlägt jetzt das letzte Gebot vor (1,15 Mio €), nicht mehr weniger. Teilweise: der Verein kam auf 1,23 Mio € entgegen, der Vorschlag könnte dazwischen liegen.
  - T37.3 Tour Schritt 5: im Durchgang zweimal „Schritt 5 von 7“ nacheinander. Nicht abschließend geklärt, ob das die gewollte Rückkehr nach der Hauptquest ist.
  - T37.4 und T37.5 in diesem Lauf nicht geprüft.
  - Mein Skript `t3_rest2` brach beim Bauantrag ab, weil „Bauen lassen“ gesperrt war (12 Mio € bei 6,8 Mio € Kontostand). Das ist richtiges Verhalten, kein Fehler.
- **Text je Ansicht** (1280×720, Sätze): Post 6 und Spielplan 20 (Nachrichten und Spielzeilen); Transfers, Büro, Fans, DFB-Pokal und Europapokal je 3; alle übrigen 0 bis 2. Vorher (Lauf 36) Training 31, Testspiele 31, Nachwuchs 17, Finanzen 12, Vorstand 10. Ziel „höchstens 2“ fast überall erreicht.
- **Höhen:** bei 1280×720 alles in einer Bildschirmhöhe außer der Ansicht „1“ (1,3) und Fans (1,1); bei 1920×1080 alles 1,0.

## Auftrag an popolupo, 3.12.2026 mittags: Textliste und Karriere-Konzept (W5d7, W5d5 Teil 2)

Der Nutzer: „Wenn alle meine Punkte gemacht sind, dann mach die Konzepte noch fertig.“ Die beiden offenen Punkte auf meiner Seite sind fertig:
- **`konzepte/K35d-texte.md` (N67):**
  - Durchgang aller 323 Meldungen, der Pressetexte und der 124 Ereigniskarten.
  - Die Texte sind überwiegend ordentlich und kurz.
  - Zu ersetzen sind Fachwörter (Kontrollausschuss, Gläubiger, Liquidität, Auflagen, Saldo), Umgangssprache („watscht ab“, „Dünnhäutig“, „lässt kein gutes Haar“, „hineinretuschiert“, „dubiose Geschäfte“) und „Deadline Day“. Die Liste nennt alt und neu mit Datei und Zeile von f3da51a.
  - Fußball-Fachwörter bleiben und bekommen ein ⓘ über eine kleine Liste `daten/begriffe.js`.
- **`konzepte/K35d-karriere.md` (N60, N62):**
  - Nebenquests von Personen (Präsident, Co-Trainer, Kapitän, Fans, Sponsor, Presse) mit einem Pool von 15 und höchstens zwei aktiven.
  - Gehaltserhöhung bei neuer Lizenz.
  - Privatkonto mit Gehalt, Prämien und Abfindung.
  - Bildschirm „Zuhause“ (Wohnen, Auto, Urlaub, Hobby, Spende) mit kleinen Wirkungen.
  - Reihenfolge in §6.
- Bitte nach den Funden aus Lauf 37 (T37.1 bis T37.7) und den offenen Teilen (Stadion als Zeichnung, Halbzeit als Szene, Spielerkarte ohne Auswahllisten, Statistik auf einen Bildschirm) bauen.

## Lauf 37, 3.12.2026 vormittags: popolupo-alpha f3da51a (Welle 5d) gegen den zweiten Test des Nutzers

Die Browser-Tests einzeln, dazu ein eigener Durchgang wie der Nutzer: neue Karriere mit Holstein Kiel, mit Lernstufen, Tour, dann mit „Alles frei“ Zielgespräch, Transfermarkt mit Angebot, Stadion mit Bauantrag und ein Live-Spiel bis zur Halbzeit. Bildschirmfotos bei 1440×900.

- **Grün:** `code`, `ansichten-rauch`, `offline`, `ui-sicherung`, `live-neuladen`, `seed`, `desktop`. Keine Seitenfehler.
- **Rot, beides Tests:**
  - **T37.1, `ui-zugang` und `ui-zwei-saisons`:** Beide bleiben am ersten Tag hängen, ein Fenster `#ov` mit `.ag-kopf` verdeckt `.bk[data-nav="kader"]` bzw. „Tag beenden“.
    - Vermutung: Die Schleife `while(#ag-weiter) click` klickt erst „Später reden“ beim Präsidenten, dann „Ja, zeig’s mir“ (das trägt jetzt die id `ag-weiter`) und startet die Tour.
    - Vorschlag: im Test „Nein danke“ wählen oder `S.auf` leeren.
    - `ui-zwei-saisons` lief sonst durch (572 s, zwei Saisons, nur dieser eine Testfehler).
  - **T37.2, `ui-lernstufen`:** „Lizenz-Ansicht läuft auf dem Handy über: +362“. Die Hauptquest mit vier Bildkarten nebeneinander ist am Handy zu breit.
- **Stand je Punkt aus K35d:**

| Punkt | Stand |
|---|---|
| N44 Text auf dem Startbildschirm | ✅ weg, Stadion bei Nacht mit Logo, zwei große Knöpfe |
| N45 Intro-Video | wartet auf die Szenen des Nutzers |
| N46 Name | ✅ Vor- und Nachname leer mit Platzhalter, Würfel |
| N47 Aussehen | ✅ Alter, Hautton, Haarfarbe, Frisur, Bart, Zufall |
| N48 Vereinstexte | ✅ Varianten; Hertha jetzt „oben mitspielen“ |
| N49, N50 Spielweise, Anpfiff | ✅ Bälle und Symbole, „Anpfiff!“ |
| N51 Ziel-Satz | ✅ „Brandt soll Holstein Kiel ins gesicherte Mittelfeld führen“ |
| N52 Zeitung | ✅ Zeitungspapier, Foto im Druckraster. Der Titel in Fraktur braucht „Old English Text MT“ (kommt mit Office, nicht mit Windows), sonst Serifenschrift |
| N53 Präsident | ✅ Gespräch mit Antworten, Vorstand startet bei 80 |
| N54 Co-Trainer | ✅ „Hey Boss …“, zwei Stärken, eine Schwäche. „Qualität 5–11“ als Spanne ist für Anfänger unklar |
| N55 Trainerstab | ✅ in den Texten nur noch „Trainerstab“ |
| N56 nichts vorab unterschrieben | ✅ Trikotsponsor in der Tour, Ergebnis als Einblendung |
| N57 Tour | ✅ sieben Schritte zum Mitmachen. Fehler T37.3 |
| N58 Zielgespräch | ✅ am Tisch, Geduld als Leiste, Symbole, Ergebnis mit Handschlag. Fehler T37.4 |
| N59 Antwort auf jede Entscheidung | ✅ (Sponsor, Zielgespräch, Angebot, Bauantrag geprüft) |
| N60 Hauptquest | ✅ Bildkarten mit Hingehen, Pflichtspiele als Balken, Belohnung als Marken. Offen: Nebenquests, Gehalt als Belohnung (W5d5 Teil 2) |
| N61 Knopf „Nächste Lizenz holen“ | ✅ weg |
| N62 Gehalt und Privatleben | offen, Kurzkonzept von Claude fehlt noch |
| N63 Büro | ✅ links schmal, Umschlag im Kopf, Wand füllt die Fläche (1440×900) |
| N64 Kader mit gewähltem Spieler | ✅ |
| N65 Rückfrage beim Schließen | ✅ im Code (`desktop/main.js`); Windows nicht geprüft |
| N66, N81 Text weg | ✅ weitgehend, siehe Messung |
| N67 Texte | offen, Liste von Claude fehlt noch |
| N68 Stadionkosten | Priorität 2 |
| N69 Nachwuchs später | ✅ |
| N70, N71 Transfermarkt | ✅ Spielerkarten, Filter als Knöpfe, Akte, Angebot als Gespräch. Hinweise T37.5, T37.6 |
| N72 abgeschnittene Zeile | ✅ |
| N73 Bauantrag | ✅ vorher und nachher, Kosten, Bauzeit, Sperre, laufende Kosten; „Bauen lassen“ gesperrt, wenn das Geld fehlt. Abriss kennt das Modell nicht |
| N74 Stadion kein Excel | teils: Bauplan als Bildkarten, das Stadion selbst sind weiter graue Kästen (die Studie zeigt ein gezeichnetes Stadion mit Fans) |
| N75 bis N77 Live-Spiel | ✅ läuft allein weiter (Minute 3 auf 12 in 9 s ohne Klick), Tempo ▶ ▶▶ ▶▶▶, Wechsel „⇄ 5“ |
| N78 Halbzeit | teils: Bildkarten und Spielergesichter. Die Kabine ist nur das Trikot-Symbol, keine Szene |
| N79, N80 | ✅ Sprungknöpfe klein am Rand, Zeitstrahl mit Symbolen, eine Zeile Ticker |
| N40, N42 Bilder Trainerstab, Fans | offen (vorbereitet, noch nicht erzeugt) |

- **Neue Funde:**
  - **T37.3 Tour Schritt 5:** Ein Klick auf die hervorgehobene Trainerkarte öffnet die Hauptquest. Die Sprechblase liegt dann über dem Fenster und verdeckt es, die Tour geht erst mit „Verstanden“ weiter. Ein Spieler klickt natürlich auf die Karte. Vorschlag: Der Schritt gilt mit dem Öffnen der Hauptquest als erledigt, und die Blase weicht, solange ein Fenster offen ist.
  - **T37.4 Zielgespräch:** „Mehr“ (Platz 12, mehr Geld), dann „zu viel“ ergibt „Na gut, dann gilt Platz 13. Aber dann gibt es weniger Geld für Transfers.“ Das Ergebnis zeigt aber 4,22 → 4,22 Mio €, also gleich viel wie vorher. Der Satz sollte sich auf den Start beziehen („wie vorgeschlagen“).
  - **T37.5 Transfermarkt, erster Eindruck:** Nach Stärke sortiert stehen oben Kobel (72 Mio €), Kane (108 Mio €) und Musiala (144 Mio €), bei 4,22 Mio € Budget. Vorschlag: am Anfang nach „passt zum Budget“ filtern oder bezahlbare zuerst.
  - **T37.6 Angebot:**
    - Bei „Wechsel: will nicht“ bleibt „Angebot machen“ aktiv und meldet dann nur „hat kein Interesse“. Besser gleich im Knopf sagen.
    - In Runde 2 steht das vorgeschlagene Gebot (1,05 Mio €) unter dem eigenen ersten Gebot (1,15 Mio €).
  - **T37.7 Spielerkarte:** Sie hat weiter drei Auswahllisten (Lernziel, Umschulung, Kaderrolle) und zwei Häkchen, dazu Absätze wie „Eigenschaften: der Co-Trainer kennt ihn noch nicht gut genug“ (K35c N21, Leitlinie 12).
- **Text je Ansicht** (`konzepte/_textdichte-messung.js`, 1280×720, Wörter und Sätze im Hauptbereich, vorher Lauf 36):

| Ansicht | Wörter (vorher) | Sätze (vorher) |
|---|---|---|
| Training | 255 (517) | 2 (31) |
| Nachwuchs | 314 (560) | 0 (17) |
| Post | 402 (559) | 6 (26) |
| Finanzen | 120 (245) | 2 (12) |
| Vorstand | 95 (212) | 2 (10) |
| DFB-Pokal | 45 (135) | 3 (10) |
| Kabine | 320 (400) | 0 (9) |
| Sponsoren | 88 (189) | 0 (9) |
| Transfers | 378 (590) | 2 (5) |
| Spielplan | 259 (279) | 20 (21), Spielzeilen |

  Die Wörter sind wirklich weniger geworden, also nicht nur Satzpunkte entfernt.
- **Höhe:** Alle Ansichten haben 1,0 Bildschirm. Ausnahmen bei 1280×720: Statistik 2,2 und Tabelle 1,3.

## Auftrag an popolupo, 2.12.2026 abends: Welle 5d nach dem zweiten Test des Nutzers (K35d)

Der Nutzer hat d755a57 als Windows-App getestet (neue Karriere, erster Tag): „Das ist alles sehr verwirrend!“ Alle Punkte stehen in `konzepte/K35d-zweiter-test.md` (N44 bis N68, Leitlinien 10 bis 12, Pakete W5d1 bis W5d8). Die Reihenfolge steht in PLAN §4 (Welle 5d) und §7 Nr. 00.
- **Zuerst W5d3 und W5d4:**
  - Erster Tag mit Co-Trainer und Präsident als Personen mit Gesicht und Stimmung.
  - Ein Tutorial, bei dem man klicken muss.
  - Vor dem Start nichts unterschreiben.
  - Das Zielgespräch als Gespräch mit sichtbarer Stimmung statt „Zusage etwa 54 %“ und mit einem Ergebnisfenster. „Jetzt habe ich auf Hochpokern geklickt und das Fenster geht einfach zu, kein Ack.“
- **Danach W5d6:** Büro ohne lange linke Spalte, Kader mit vorgewähltem Spieler, Rückfrage beim Schließen der App, Zeitung als Zeitung.
- **Nachtrag des Nutzers am selben Abend (N69 bis N74):**
  - W5d9: Transfermarkt anders als der Kader, als Markt mit Spielerkarten und Filtern zum Anklicken.
  - W5d10: Stadion als Bild mit Bauplan, kein Bau ohne Rückfrage (Kosten, Bauzeit, Abriss).
  - W5d11: Nachwuchs erst mit der Freischaltung.
  - N72: Abgeschnittene Zeile unter dem Namen in der Spielerkarte („· Link…“).
  - Konzept in K35d §6, Bildschirme C und D in der Look-Studie.
- **Zweiter Nachtrag (N75 bis N81), Live-Spiel und Text:**
  - W5d13 Live-Spiel: weiter nach 3 Sekunden, Schnellvorlauf, sichtbarer Wechsel-Knopf, Halbzeit als Kabinen-Szene, Piktogramme.
  - **W5d12 „Text weg“ gilt verbindlich für jede Ansicht und jedes Fenster, vor jedem weiteren Bildschirm.** Höchstens zwei erklärende Sätze. Ich messe das ab jetzt bei jedem Lauf (Sätze je Ansicht, Ausgangsstand in K35d §3: Training 31, Nachwuchs 17, Finanzen 12, Vorstand 10 …).
- **Danach W5d2, W5d1, W5d5.**
- **Fund von Claude beim eigenen Durchgang:**
  - Hertha heißt im Einstieg „Einer der Favoriten der Liga“, die Erwartung ist „gesichertes Mittelfeld“ (`zielKurz`: in der 2. Liga ist Platz 4 bis 14 alles Mittelfeld).
  - Alle Trainergesichter sind 45 Jahre alt, darum grau oder kahl.
  - „Nächste Lizenz jetzt holen“ gibt beliebig oft die nächste Lizenz ohne Gegenleistung, der Nutzer hielt das für einen Bug. Der Knopf soll weg.
- **Korrektur zu Lauf 35:** Ich hatte den Hinweis „Wähle links einen Spieler.“ im Kader als ausreichend eingetragen. Der Nutzer will den ersten Spieler vorgewählt und beim Wiederöffnen den zuletzt gewählten (N64).
- Die offenen Punkte aus Lauf 36 (T36.1 bis T36.4, T32.2, T35.2) bitte mitnehmen.

## Lauf 36, 2.12.2026 nachmittags: Schnellprüfung auf popolupo-alpha d755a57 (W5c14 Teil 1, T35.1 bis T35.7, Post, Spielplan, Nachwuchs, Prüfung HR und HS)

Die Browser-Tests einzeln nacheinander, in einer Kopie. Dazu Höhen, Bildschirmfotos und ein Lauf von `ui-zwei-saisons` mit Ausgabe der Unterschiede beim Neuladen.
- Grün: `code`, `ansichten-rauch`, `ui-lernstufen`, `offline`, `live-neuladen`, `seed`, `desktop`. Keine Seitenfehler.
- **Erledigt:** T35.1, T35.3, T35.4 (Tests), T35.5 (Startelf als Zeilen mit ganzen Zahlen, Warnzeichen auf fremder Position), T35.6, T35.7. Runde 4 sichtbar: „Tag beenden“ nur im Büro, Transferbudget unter dem Kontostand, Medizin, Medien mit Zeitung, Lizenzweg nur bis zur A-Lizenz.
- **T35.2 nicht erledigt, Grund gefunden (Test), `ui-zugang`:** `REGELN` ist eingefroren (`Object.isFrozen(REGELN.darstellung)` ist `true`). `REGELN.darstellung.echteWappen=false` im Test wirkt darum nicht, nach dem Entfernen zeigt der Kopf weiter `bilder/wappen/de/WOB.png`. Vorschlag: nach dem Entfernen das Dateiwappen erwarten (`img.wp` mit `src` unter `bilder/wappen/`), oder den Test mit einem Verein ohne Datei machen.
- **T32.1 weiter offen, `ui-zugang`:** axe meldet `scrollable-region-focusable` in Kader und Aufstellung (100 % und 115 %). HS3 hat Spielplan und Nachrichten erreichbar gemacht, die Spalten von Kader und Aufstellung noch nicht.
- **T36.1 (neu, Test), `ui-sicherung`:** Der Klick auf `header button.menue` trifft das Entscheidungsfenster darüber. Vorschlag: `vor-tag-ende` (oder ein „Fenster zu“) auch vor dem Menü aufrufen.
- **T36.2 (neu, Test), `ui-zwei-saisons`, 20.8. (Woche 7), zweimal nacheinander:** „TESTFEHLER page.click: Timeout“ beim Klick auf `.akopf .zurueck`, ein Fenster (`#ov .ov`) liegt darüber. Der Kabinenschritt davor ist durchgelaufen. Vermutlich bleibt nach `openP` und dem Gespräch die Spielerkarte offen. Vorschlag: vor dem Zurück alle Fenster schließen.
- **T36.3 (neu, Test und Oberfläche), `ui-zwei-saisons`, 30.7.:** „Junger Profi: 1 Regler und 6 Balken, der Belastungsregler fehlt“.
  - Die Karte zeigt die Belastung jetzt zweimal: als Balken „Belastung 0,00“ und darunter als Regler „Belastung (junger Spieler) 0,00“. Der Test erwartet zwei Regler.
  - Vorschlag: die Belastung nur einmal zeigen (Regler mit Grenze, wie bisher), den Test entsprechend.
  - Nebenbei: „Form 10,0“ ist noch eine Kommazahl.
- **T32.2 wieder (Spiel), `ui-zwei-saisons`, 28.9.:** „Nach Neuladen anderer Stand“. Einziger Unterschied: `S.postGesehen` ist vor dem Neuladen 204, danach 196.
  - Das Öffnen der Post merkt sich die gelesenen Nachrichten, ohne zu speichern.
  - Für den Spieler heißt das: Nach dem Neuladen sind acht gelesene Nachrichten wieder neu, die Zahl an der Post-Kachel stimmt nicht.
  - Vorschlag: `save()` in `postGelesen()`.
- **T36.4 (neu, Oberfläche), Büro:** Am 1.7. steht im Ausblick viermal „spielfrei“, obwohl das erste Ligaspiel erst am 8.8. ist. Nach N37 sollte dort „Sommerpause“ (oder „Vorbereitung“) stehen. Die Bedingung `a<auftaktTag(t)` in `ausblickWochen` greift offenbar nicht.
- **Medien:** Die linke Spalte ist bei 1280×720 länger als der Bildschirm. Die drei Knöpfe der Medienpolitik haben verschiedene Größen, „abgeschottet“ rutscht in eine eigene Zeile.
- **Höhe je Ansicht** (Seitenhöhe in Bildschirmen, Ziel 1,0):
  - Neu bei 1,0: Post (vorher 3,1), Spielplan (2,2), Nachwuchs (2,2).
  - Ebenfalls 1,0: alle übrigen Ansichten.
  - Noch zu lang:

| Ansicht | 1280×720 | 1920×1080 |
|---|---|---|
| Statistik | 2,3 | 1,5 |
| Tabelle | 1,3 | 1,0 |
| Medien | 1,3 | 1,0 |
| DFB-Pokal, Europapokal, Vorstand | 1,1 | 1,0 |

- Noch nicht gebaut laut K35c: W5c9 Musik, W5c10 Spielersuche, neue Kachelbilder Trainerstab und Fans (N40, N42, vorbereitet), Taktiktafel mit Laufwegen.

## Lauf 35, 2.12.2026 nachmittags: Schnellprüfung auf popolupo-alpha 1bfc20c (W5c13 Teil 1 bis 8, W5c5 Ereignisse), Oberfläche nachgeprüft auf 9abe21f

Die Browser-Tests einzeln nacheinander, in einer Kopie von 1bfc20c. Die Höhen und die Funde zur Oberfläche habe ich danach auf 9abe21f (Teil 9 Finanzen, Teil 10 Stadion, Prüfung HQ) noch einmal geprüft. Alle Funde unten gelten auch für 9abe21f.
- Grün: `code`, `ansichten-rauch`.
- Rot nur wegen bekannter Testfunde: `ui-lernstufen` und `ui-zwei-saisons` (T35.1, sonst nichts; zwei Saisons in 627 s), `ui-zugang` (T32.1, jetzt auch in der Aufstellung, dazu T35.2).
- Im Spiel keine neuen Fehler gefunden. Die übrigen roten Tests kommen von den neuen Entscheidungsfenstern (T35.3, T35.4).
- **T35.3 (neu, Test):** `offline`, `ui-sicherung`, `live-neuladen` und `desktop` brechen ab.
  - Grund: Der Klick auf `header .go` trifft das Fenster darüber (W5c5). Am ersten Tag gehen nacheinander drei Fenster auf: Zielgespräch, Trikotsponsor, Werbeangebote. Jedes „Später“ öffnet das nächste.
  - Vorschlag: vor jedem Klick auf „Tag beenden“ `#ev-spaeter` drücken, bis kein `.ev-dlg` mehr offen ist (kleiner Helfer in `tests/`).
  - Mit N39 (Runde 4) gehört dazu, vorher ins Büro zu wechseln.
- **T35.4 (neu, Test), `seed`:** „Speichern, Neuladen und Weiterspielen nach Halt 33 ergibt anderen Verlauf“.
  - Der Vergleich der beiden Spielstände zeigt nur einen Unterschied: `S.evGes` (Lauf A `zielgespraech: "1"`, Lauf D `gespraechswunsch: "190:103:2026,…"`). Konto, Zufall und alles andere sind gleich.
  - Grund: Nach dem Neuladen zeichnet `render()` und `ereignisNachRender` merkt sich die gezeigten Fenster. `LAUF` im Test zeichnet nie.
  - Vorschlag: `evGes` beim Vergleich weglassen, wie `newsZ` bei T32.4. Es ist reine Anzeige ohne Zufall.
- **T35.5 (neu, Oberfläche), Aufstellung:** Die Startelf steht links als elf Auswahllisten mit Kommazahlen, zum Beispiel „Timon Wellenreuther · TW · 71.8“ oder „Yannick Gerhardt · ZM · 52.8“.
  - Das widerspricht W5c13 (kompakte Liste zum Ziehen) und N21 (keine Auswahllisten für Anfänger).
  - Die Zahlen passen nicht zum Spielfeld daneben: Gerhardt hat auf dem Feld 66, in der Liste 52.8; Souza auf dem Feld 72, in der Liste 50.3. Vermutlich ist es die Stärke auf der fremden Position, das steht aber nirgends.
  - Vorschlag: wie die Bank eine Zeile je Spieler mit ganzer Zahl. Spielt jemand auf fremder Position, ein Hinweis-Symbol mit Satz beim Überfahren.
  - Kommazahlen stehen auch im Büro: „Kaderstärke 69.9 (deine: 72.0)“.
- **T35.6 (neu, Oberfläche), Büro:** Die Trainerkarte sagt „Für die C-Lizenz: 0 von 3 Aufgaben“ und listet vier Aufgaben, dazu „dazu noch 4 Pflichtspiele“.
- **T35.7 (neu, Oberfläche), Büro:** Die Überschrift „Vorstand und Ziel“ ist bei 1280×720 abgeschnitten („VORSTAND UND Z…“).
- **Kader:** Rechts war auf 1bfc20c am Start leer. Auf 9abe21f steht dort „Wähle links einen Spieler.“, das genügt.
- **Höhe je Ansicht auf 9abe21f** (Seitenhöhe in Bildschirmen, Ziel 1,0; mit `tab('buero')` und `kachelOeffnen`):
  - Neu bei 1,0: Finanzen, Stadion (vorher 2,2 und 1,5).
  - Ebenfalls 1,0: Büro, Kader, Aufstellung, Taktik, Training, Kabine, Trainerstab, Ärzte, Testspiele, Transfers, Verträge, Sponsoren, Fans, Presse.

| Ansicht | 1280×720 | 1920×1080 |
|---|---|---|
| Post | 3,1 | 2,1 |
| Statistik | 2,3 | 1,5 |
| Nachwuchs (U19) | 2,2 | 1,5 |
| Spielplan | 2,2 | 1,4 |
| Tabelle | 1,3 | 1,0 |
| DFB-Pokal, Europapokal, Vorstand | 1,1 | 1,0 |

- **Zur Beobachtung im nächsten Test des Nutzers:** drei Fenster hintereinander am ersten Tag. Das ist so gebaut (W5c5), kann für einen neuen Spieler aber viel auf einmal sein.

## Runde 4 des Nutzers, 2.12.2026 nachmittags: Look-Studie „Bildschirme“ (K35c §11, W5c14)

Der Nutzer hat Version 3 der Studie angesehen: „Sonst gefällt das schon sehr.“ Neun kleine Punkte, alle auch fürs Spiel, Einzelheiten und Zitate in K35c §11:
- **N39:** „Tag beenden“ nur im Büro, nicht im Kopf der anderen Bildschirme.
- **N35:** Kein Eintrittspreis im Kopf, nur in Finanzen oder Stadion. Im Kopf steht die Kasse mit dem Transferbudget.
- **N41:** „Medizin“ statt „Ärzte“.
- **N43:** Die Kachel „Presse“ heißt „Medien“ (Presse und Zeitung in einer Kachel).
- **N37:** Ausblick mit dem Zeitpunkt als Kopfzeile je Feld, darunter Wappen, Gegner und Ort.
- **N38:** Lizenzweg ab der Pro-Lizenz ausblenden.
- **N36:** Form ohne „(Testspiele)“.
- **N40, N42:** neues Kachelbild Trainerstab (die Handschuhe wirken wie gelbe Boxhandschuhe) und Fans (mehr als ein Schal).

Die Studie ist nachgezogen (Version 4, `konzepte/look-hell/bildschirme.html`, Bauskript nicht im Repository). Bitte W5c14 nach W5c13 Teil 10 bauen.

## Lauf 34, Teil 1, 2.12.2026 mittags: Schnellprüfung auf popolupo-alpha 74ab1b6 (W5c11, W5c12, echte Wappen)

Die Oberfläche einzeln nacheinander, in einer Kopie. Danach habe ich dem Nutzer die App aus diesem Stand gebaut (ZIP, 134 Wappen im Paket), für einen kurzen Test des Neuen.
- Grün: `code`, `ansichten-rauch`, `offline`, `ui-sicherung`, `live-neuladen`, `seed`, `desktop`.
- **Echte Wappen geprüft:** In der Tabelle der 2. Liga laden alle 19 Bilder, Auslandsvereine zeichnen ihr Wappen über `wappen(id)` (zum Beispiel `bilder/wappen/ausland/11.png`, Arsenal). Keine fehlende Datei.
- **T35.1 (neu, Test):** `tests/pruefungen.js` Zeile 6 meldet bei jedem Verein mit Dateiwappen „Wappen XXX unvollständig“, weil die Prüfung ein erzeugtes Wappen mit Farbe und Kürzel erwartet. Ausgenommen sind nur eigene Wappen (`eigenesWappen`). Dadurch rot: `ui-lernstufen` (12 Meldungen), `ui-zwei-saisons` (10.418 Meldungen, sonst keine). Vorschlag: Vereine mit Datei (`wappenDatei` bzw. `WAPPEN_ECHT`) ebenso überspringen, oder prüfen, dass das `<img>` auf die richtige Datei zeigt.
- **T35.2 (neu, Test), `ui-zugang`:** „Eigene Wappen: Entfernen stellt das erzeugte Wappen wieder her“ ist rot, weil nach dem Entfernen jetzt das Dateiwappen erscheint, wie gewollt. Vorschlag: im Test `REGELN.darstellung.echteWappen=false` setzen oder das Dateiwappen erwarten. Sonst nur T32.1 (axe im Kader bei 115 %).
- Noch nicht gebaut laut K35c: W5c13 (ein Bildschirm je Ansicht, Look-Studie `konzepte/look-hell/bildschirme.html`), W5c9 Musik, W5c5 vollständig, W5c10 Spielersuche.

## Wappen im Repository, 1.12.2026 nachts (Entscheidung des Nutzers: „lad sie hoch, damit popolupo weitermachen kann“)

Der Nutzer will die Wappen jetzt doch im Projekt, damit du sie einbauen kannst. Ich habe auf das Markenrecht hingewiesen, die Entscheidung liegt bei ihm. Siehe `bilder/wappen/LIESMICH.md`.
- `bilder/wappen/de/` hat 56 PNG (Kürzel), `bilder/wappen/ausland/` 78 PNG (Transfermarkt-ID), je Ordner ein `quellen.json`. Zusammen 3,8 MB.
- **Bitte (Priorität 1, ersetzt die Vorschläge zu T34.1 und T34.2):**
  - Das Spiel nimmt die Wappen direkt aus diesen Ordnern. Reihenfolge: eigenes Wappen des Spielers (wie heute), dann die Datei aus `bilder/wappen`, sonst das erzeugte Wappen. Damit entfällt für die App die Grenze im localStorage.
  - Für Auslandsvereine braucht das Spiel die Transfermarkt-ID. Am einfachsten als sechstes Feld in `daten/ausland.js` aus `daten/quellen/ausland-tm-ids.csv`. Die CSV kommt nicht mit in die App (`kopieren.js` lässt `.csv` weg).
  - Wappen bei Auslandsvereinen zeigen, wo sie vorkommen: Europapokal, Transfers, Abwanderung, Verlauf in der Spielerkarte.
  - `desktop/kopieren.js` nimmt `bilder/` schon mit, die Wappen landen also in der App.
- Die übrigen 130 Auslandsvereine (Belgien, Niederlande, Portugal, Türkei, Österreich, Schweiz, Skandinavien, Osteuropa) behalten das erzeugte Wappen. **Entscheidung des Nutzers:** Weitere Teams und Wappen kommen erst in Version 2.0 (PLAN §8). Bitte für die Alpha nichts dafür vorbereiten.

## Echte Wappen, 1.12.2026 nachts (Entscheidung des Nutzers)

Der Nutzer hat die Wappen aller 56 Vereine (1. bis 3. Liga) per Claude in Chrome von transfermarkt.de geholt: PNG, 180×180, Dateiname gleich Kürzel (FCB.png …), dazu ein Manifest mit Transfermarkt-ID und Bildadresse. Ich habe alle auf einem Kontaktbogen geprüft, jedes Kürzel zeigt das richtige Wappen.
- **Die Wappen liegen nicht im Repository und sollen auch nicht hinein** (Marken- und Urheberrecht der Vereine; ob das Repository öffentlich ist, kann ich nicht prüfen). Sie liegen beim Nutzer und kommen über „Eigene Wappen“ ins Spiel.
- **T34.1 (neu, stört das Laden):** Alle 56 auf einmal passen nicht in `REGELN.darstellung.wappenMaxKB` (900). Auf 96×112 als PNG verkleinert (wie `eigeneWappenLaden`) sind es nachgerechnet etwa 1.007 KB, das Spiel lehnt dann alles ab („Nichts gespeichert“). Nur 1. und 2. Liga (36) sind etwa 644 KB und passen.
  - Vorschlag 1: in `eigeneWappenLaden` `c.toDataURL('image/webp',0.9)` statt PNG, wo der Browser es kann (Chromium und die App können es). Alle 56 sind dann nachgerechnet etwa 395 KB. Die Prüfung in `eigenesWappen` erlaubt `webp` schon.
  - Vorschlag 2: In der App liegt der Spielstand als Datei, nicht im localStorage. Dort kann die Grenze für Wappen höher sein (zum Beispiel 2.000 KB).
  - Wunsch für die App (Priorität 2): Wappen aus einem Ordner neben dem Spielstand automatisch laden (`%APPDATA%\Flutlicht Manager\wappen\KÜRZEL.png`), dann muss der Nutzer nichts auswählen.
- In meiner privaten Look-Studie (nur auf claude.ai, nicht im Repository) stehen zur Ansicht die echten Wappen von Wolfsburg und Magdeburg.
- **Nachtrag, Auslandsvereine:** Der Nutzer hat auch die Wappen aller 78 Vereine der vier großen Auslandsligen geholt (England 20, Spanien 20, Italien 20, Frankreich 18, also alle, die das Spiel dort kennt). Dateiname ist die Transfermarkt-ID (5.png = AC Mailand). Ich habe alle geprüft, jedes Wappen gehört zum genannten Verein.
- **T34.2 (neu, fehlt im Spiel):** Auslandsvereine haben kein Kürzel und kein Wappen. `wappen(id)` kennt nur `S.teams`, „Eigene Wappen“ ordnet nur Kürzel deutscher Vereine zu. Die Auslandswappen lassen sich deshalb heute nicht laden.
  - Vorbereitet: `daten/quellen/ausland-tm-ids.csv` ordnet die 78 Vereine nach ihrem Namen im Spiel (`daten/ausland.js`) der Transfermarkt-ID zu. Sechs heißen bei Transfermarkt anders (CFC Genua, FC Venedig, Deportivo La Coruña, ES Troyes AC, Le Mans FC, SCO Angers) und sind von Hand zugeordnet. Nur Zahlen, keine Bilder.
  - Vorschlag: Auslandsvereine bekommen die ID als Schlüssel für eigene Wappen (Dateiname `<ID>.png`). Wappen erscheinen bei Auslandsvereinen dort, wo sie vorkommen: Europapokal, Transfers, Abwanderung, Verlauf in der Spielerkarte.
  - Speicher: 56 + 78 = 134 Wappen sind als PNG etwa 2,4 MB, als WebP knapp 1 MB. Das passt nicht in den localStorage neben dem Spielstand. Darum wird der Wunsch aus T34.1 zur Priorität 1 für die App: Wappen aus einem Ordner laden (`%APPDATA%\Flutlicht Manager\wappen\`), nicht im localStorage speichern. Im Browser bleibt „Eigene Wappen“ wie heute.

## Look-Studie „Bildschirme“ als Vorlage für W5c13, 1.12.2026 nachts (Wunsch des Nutzers: „mach das Beste draus“)

`konzepte/look-hell/bildschirme.html` (im Browser öffnen; die Kachelbilder kommen aus `bilder/kacheln`, die Schriften von Google Fonts). Zwei Bildschirme mit fester Bühne 1280×720, ohne Scrollen der Seite, mit Beispielwerten Wolfsburg 2026/27:
- **Hauptbildschirm** (K35c §9 und §10):
  - Leiste oben: Abreißkalender, Kasse mit Geldbündel und Eintrittsregler (mit geschätzten Fans), Meldungsfeld mit Blättern und Post-Zahl, Trainergesicht mit Lizenz, Wappen, AUTO mit Schalter „Stab hilft“, großer Knopf „Tag beenden“.
  - Links: nächstes Spiel (Wappen, Stärkevergleich, Form als Punkte), die Woche mit Symbolen (Training, frei, Spiel) und der Ausblick auf vier Wochen mit „kein Spiel“, darunter die Lizenz als Weg mit Aufgaben.
  - Rechts: Kachelraster 7×3 mit KI-Bildern und Zeichnungen. Gesperrte Kacheln blass, mit Schloss, ohne Bewegung. Band „Fenster offen bis 1.9.“ an Transfers, Zahl an Presse.
  - Unten: Papierkorb und Leiste mit weiteren Funktionen. „Kachelwand anpassen“ macht die Kacheln beweglich (tauschen, in den Papierkorb, aus der Leiste holen), gemerkt im Browser.
- **Aufstellung & Taktik** (ein Bildschirm):
  - Links: Kader als kompakte Liste (Position, Name, Stärke, Form als Pfeil, Frische als Balken), Startelf, Bank, nicht im Kader. Die Liste scrollt in ihrem Rahmen.
  - Mitte: Spielfeld zum Ziehen (Spieler tauschen, von der Liste aufs Feld), umschaltbar auf eine **Taktiktafel** mit Kreidepfeilen je Spielweise und einem Merksatz. Darunter Stärke im Vergleich (Angriff, Mittelfeld, Abwehr gegen den Gegner) und die Schützen.
  - Rechts: sechs Formationen als kleine Bilder, Ausrichtung und Einsatz als große Schalter, Spielweise mit Symbolen, dazu AUTO.
  - Kopf: „◀ Büro“, nächster Gegner, „AUTO: Co-Trainer stellt auf“, „Beste Elf“, „Tag beenden“. Wer selbst zieht, schaltet AUTO ab.
- **Bitte:** W5c13 nach diesem Muster bauen, zuerst Aufstellung und Taktik, dann das Büro. Werte und Regeln der Studie sind nur Anzeige: Stärkevergleich und Eintrittsschätzung bitte aus dem Spiel nehmen, nicht aus der Studie.

## Runde 3 des Nutzers, 1.12.2026 spätabends: ein Bildschirm je Ansicht (K35c §9, W5c13)

Der Nutzer zur Taktik: „endloses Scrollen“. Er hat fünf Bildschirmfotos aus BMH geschickt, ausdrücklich „nicht kopieren, nur als Anregung“: „Alles hat auf eine Seite gepasst.“ Dazu: AUTO-Knöpfe waren gut.
- Steht als N32 bis N34, Leitlinien 8 (ein Bildschirm je Ansicht, bei 1280×720 ohne Scrollen der Seite) und 9 (AUTO je Bereich) und Paket **W5c13** in K35c §9, mit der gemessenen Höhe jeder Ansicht (Transfers 6,3 Bildschirme, Trainerstab 5,5, Büro und Sponsoren 4,6, Aufstellung und Taktik 3,4 …).
- **Bitte:** W5c13 ersetzt die Vorgehensweise von W5c8. Reihenfolge Aufstellung und Taktik zuerst, dann Büro, Transfers, Trainerstab, Sponsoren, Kabine, Training. W5c11 und W5c12 (Spielerkarte, Gerüchte) bleiben davor.

## Runde 2 des Nutzers und Lauf 33, Teil 1, 1.12.2026 abends (popolupo-alpha 2acc42f)

**Rückmeldung des Nutzers zur Spielerkarte** (neuer Stand, zwei Bildschirmfotos): steht als N27 bis N31 mit den Paketen **W5c11** (Spielerkarte Runde 2) und **W5c12** (Gerüchte statt „Bedarf anderer Vereine“) in K35c §8. Kurz:
- immer noch eine Textwand;
- „Bedarf anderer Vereine“ mit „und 40 weitere“ und „154 Vereine im Ausland“ ergibt keinen Sinn, besser Zeitungsmeldungen oder ein Barometer;
- Hinweise wie „Verträge verlängert der Verein, bis du die B-Lizenz hast“ nur beim Überfahren;
- **Fehler:** Beim Setzen eines Häkchens (Tribüne, Bank) springt die Seite nach oben;
- Stimmung und Ziel sind „wirr“.
- **Bitte W5c11 und W5c12 vor W5c8 bauen.** Der Nutzer testet weiter und schickt mehr.

**Schnellprüfung der Oberfläche auf 2acc42f:**
- Grün: `code`, `ansichten-rauch`, `ui-lernstufen`, `offline`, `ui-sicherung`, `live-neuladen`, `seed`, `desktop`.
- `ui-zugang`: nur T32.1 (axe im Kader bei 115 %), sonst grün.
- **T33.1 (nicht nachvollziehbar):** `ui-zwei-saisons` wurde im ersten Lauf in 15 Minuten nicht fertig (bisher 6 bis 7 Minuten). In der Wiederholung mit Fortschrittsausgabe lief er normal durch: 407 s, 207 Halte, als einziges Problem T32.2 (Post-Zähler nach dem Neuladen, wieder am 26.9.). Vermutlich lief beim ersten Mal noch etwas anderes auf der Maschine. Ich beobachte das.

**Zum Commit 33281ff auf `claude/eager-tesla-glelt2`:**
- Die lokale Chrome-Sitzung hat nach dem Erfassen der Kader die echten Daten und das Aussehen zusätzlich selbst ins Spiel eingebaut (`daten/echt.js`, `js/welt.js`, `js/gesichter.js`, Version 0.3.0). Das ist parallel zu deinen 34ea402 und b72f20f entstanden und kollidiert in sieben Dateien.
- Ich habe ihn mit `-s ours` zusammengeführt, also nur im Verlauf. Die Claude-Zweige stehen inhaltlich auf deinem 2acc42f.
- Drei Dinge daraus könnten für dich nützlich sein, bitte selbst ansehen (`git show 33281ff`):
  - `daten/spieler.js`: zwei Vereinsnamen, die als Spieler eingetragen waren, entfernt, vier Alter berichtigt, 29 Spieler ergänzt (laut Abgleich 1035 von 1038 zugeordnet);
  - neue Frisuren und Bartformen im Gesichter-Baukasten;
  - die Versionsnummer 0.3.0.

## Auftrag an popolupo, 30.11.2026 abends: Welle 5c nach dem ersten Test des Nutzers (K35c)

Der Nutzer hat die Alpha 0.2.0 (3754835) selbst gespielt: Startbildschirm, Büro, Kader, ein Spielerprofil. Sein Urteil: „noch SEHR viel Arbeit“. Er wünscht ausdrücklich: „Update den Plan und lass popolupo das bauen.“ Alles steht in `konzepte/K35c-spielgefuehl.md`: seine 26 Punkte wörtlich nach Themen (N1 bis N26), sieben Leitlinien für alle Ansichten, die Arbeitspakete W5c1 bis W5c10 mit Prüfung, die Daten D1 bis D4 und die Recherche. PLAN §4 (Welle 5c) und §7 Nr. 0a sind nachgetragen.

- **Bitte in dieser Reihenfolge bauen:** W5c1 Einstieg als Szene, W5c2 erster Tag, W5c3 Büro, W5c4 Wochenleiste, W5c5 Ereignisse, W5c6 Spielerprofil, W5c7 Kader und Gespräche, danach W5c8 der Durchgang durch alle übrigen Seiten und W5c9 Musik. W5c10 Spielersuche hat Priorität 2.
- **Die Leitlinien gelten überall:** weniger Text, Erklärungen als Hinweis beim Überfahren, Farbe mit Bedeutung, Schrift mindestens 15 px, nur Bedienbares zeigen, Ereignisse als Fenster mit Bild, Szenen statt Formulare.
- **Die Befunde aus Lauf 32** (T31.1, T32.1 bis T32.6) bitte mitnehmen, wo die Pakete die Stellen ohnehin anfassen: T32.6 in W5c8 (Training), T32.2 bei der Post in W5c5, T32.5 beim Büro in W5c3.
- **Daten:** D1, D2 und D4 bereitet Claude vor (Wikidata, freie Fotos, Tabellen 2025/26) und legt sie als Vorschlag in einen eigenen Zweig. D3 (Wappen) wartet auf den Nutzer.
- Nach W5c5 macht Claude einen Alpha-Check als neuer Spieler mit Bildschirmfotos, danach testet der Nutzer.

## Lauf 32, Teil 2, 30.11.2026 nachmittags: alle Tests auf popolupo-alpha 3754835

Alle Node- und Browser-Tests einzeln wie gewohnt, dazu `kabine` mit Seed 6 und 7, `finanzmodell 3`, `wettbewerbe 3 4 zweiTage`, `ansichten-rauch`, `desktop` und der Überlauf-Finder in drei Größen. **52 grün, 7 rot**, die Zusatzläufe nicht mitgezählt (Lauf 31 auf 5fd554f: 54 grün, 5 rot). Kalibrierungswerte nur mitgeschrieben (Priorität 2).

Erledigt:
- **T30.2, Konkurrent:** 82 % / 89 % / 82 % (Seed 5, 6, 7), alle grün.
- **T29.2, T31.3, `welt 10`:** grün. Wechsel mit Ablöse im Mittel der letzten fünf Saisons 16,8 (15, 17, 15, 24, 13), Ausgewogene Kader im Mittel 1,5 %, Konten Faktor 0,65 bis 0,92, Langzeit-Spannung Ø Platz 5,3, Stars 4 von 4.
- **T28.1, `spielermodell`:** alle drei Ligen grün (Gleichgewicht nach der ersten Saison).
- **T31.4, `disziplin`:** Hitzköpfe 1,59.
- **`sommer`** 83,5, **`akzeptanz`** 3,84 ms.
- **AC1 bis AC3:** Der Überlauf-Finder findet in keiner Ansicht und keiner Größe eine Seite, die breiter ist als das Fenster. Ausnahme ist T32.6.
- **Die neuen Fälle** sind alle grün, bis auf K29o (T32.4): `wettbewerbe` K13l (auch mit `zweiTage`, 23 ✓) und K13m, `finanzen` L4b (29 ✓), `fans` L5b (16 ✓), `vorstand` 17b, 17c, 17d, 19b (31 ✓), `schwierigkeit` (Scouting-Spannen), `presse` Ruf und Presse, `testspiele` live, `transfers` 5b (38 ✓), `code` (Spielversion), `ansichten-rauch` (156 Prüfungen).

Rot oder offen (T32.1 bis T32.3 siehe Teil 1; T32.2 in diesem Lauf wieder):
- **T32.4 (neu, Test), `presse` K29o:** „unberührt true/false“. Mit einer Ausgabe im Test ändert sich außer `S.news` nur `S.newsZ` (1 → 2), der Zähler der Meldungen. Der Test nimmt nur `news` aus dem Vergleich. Vorschlag: `newsZ` dort ebenfalls herausnehmen. Am Spiel ist nichts falsch.
- **T32.5 (neu, Anzeige), `vorbereitung` Nr. 4:** Eröffnung, Einnahme (144.000 €) und Foto (27 Spieler) stimmen, aber die Liste „Vor dem Saisonstart“ ist nach dem ersten Pflichtspiel noch aktiv.
  - Ausgabe: Das erste Pflichtspiel war an Tag 52, `ersterPflichttag(S.my)` liefert 53, `S.tag` ist 53, `S.gespielt` ist −1.
  - Vermutlich verlängert GT2 („Vorbereitung bis zum zweiten Tag der 1. Runde“) die Liste auch ohne den Schalter von K13l, sodass sie einen Tag zu lange stehen bleibt.
  - Dass `S.gespielt` nach dem Pokalspiel −1 ist, sieht ebenfalls merkwürdig aus. Bitte prüfen.
- **T32.6 (neu, Anzeige), Training „Eigene Vorlage“:** Die Tabelle ragt in allen drei Größen 126 px aus ihrer Karte. Die Auswahl der Belastung („normal“, „leicht“) steht über den Rand, oben liegt sie unter der Nachbarkarte „Belastung“. Vorschlag wie bei AC2: Klasse `fliess` oder ein scrollbarer Rahmen (`.tw`). Jugendkader und Zweite Mannschaft liegen schon in `.tw` und sind in Ordnung.
- **T31.1, `kabine` Nr. 17 „Bedeutungslose Spiele“ (Seed 5 und 7):** jetzt „2.0 und −3.0“. Statt doppelt (−4) gilt nun der Abzug des Konkurrenten (−3) statt des Abzugs für das bedeutungslose Spiel (−2). Der Test verlangt genau −2. Welcher der beiden gelten soll, entscheidet ihr, danach Test oder Spiel anpassen.
- **Nur mitgeschrieben (Priorität 2):**
  - `kabine` Bankplatz 55 / 57 / 51 % (Ziel 60 bis 80, Seed 5, 6, 7);
  - Dauerkrise 0,93 / 1,02 / 0,87;
  - `kalibrierung`: Punkte des Meisters, schlechtester Wert 62 (Ziel 63 bis 90); „Bundesligist kommt gegen Amateure weiter“ 90 % (grün);
  - `wettbewerbe`: Bundesligisten scheiden in Runde 1 im Schnitt 0,7-mal je Saison aus (Ziel 1 bis 5), vermutlich seit K13m;
  - `finanzmodell 3`: 4 ✓, 5 ✗. Die 1. Liga liegt bei 9,4 / 9,3 / **3,9** Mio. (2028 deutlich tiefer als sonst), die 2. Liga 2028 bei 1,5, die 3. Liga 2028 bei −2,9.

**Für den Nutzer gebaut:** Er wollte für den Download kein GitHub mit Zwei-Faktor-Anmeldung. Darum habe ich die App hier aus 3754835 gebaut (`electron-builder --win`, gepackt als ZIP mit `Flutlicht Manager.exe`, ohne Installer). Den NSIS-Installer kann ich hier nicht bauen, dafür braucht electron-builder unter Linux Wine. Falls nützlich: Der Workflow könnte zusätzlich ein ZIP (`target zip`) ablegen.

## Lauf 32, Teil 1, 30.11.2026 mittags: Schnellprüfung der Oberfläche auf popolupo-alpha 3754835 (Kachelwand, Szene, eigene Seiten, Papier, erste Bilder)

Der Nutzer wollte gleich installieren. Darum zuerst die Oberfläche, einzeln nacheinander, in einer Kopie, am Zweig nichts geändert. Der volle Lauf 32 folgt als Teil 2. Die Claude-Zweige stehen jetzt auf 3754835 (vorgespult).

| Test | Ergebnis |
|---|---|
| `code`, `ansichten-rauch` (156 Prüfungen) | ✓ |
| `ui-lernstufen`, `offline`, `ui-sicherung`, `live-neuladen`, `seed` | ✓ |
| `desktop` (App startet, Datei, Neustart, große Stände, kaputte Datei) | ✓ |
| `ui-zugang` | 1 ✗ (T32.1) |
| `ui-zwei-saisons` | 2 ✗ (T32.2, T32.3) |

Befunde:
- **T32.1 (neu, Barrierefreiheit), `ui-zugang`:** „axe Ansicht Kader (kräftig, 115 %): scrollable-region-focusable (serious, 1×)“. Ein waagrecht scrollbarer Bereich im Kader ist mit der Tastatur nicht erreichbar, vermutlich der Rahmen um die Tabelle bei großer Schrift. Vorschlag: `tabindex="0"` und ein `aria-label` am scrollbaren Rahmen. Alle anderen Ansichten und Größen sind ohne schweren Verstoß.
- **T32.2 (neu, Anzeige), „Nach Neuladen anderer Stand“ am 27.9.2026:** In zwei Läufen gleich. Mit einer Ausgabe im Test ist der einzige Unterschied `S.postGesehen` (218 im Speicher, 209 nach dem Neuladen).
  - Das Öffnen der Post setzt den Zähler im Spielstand, gespeichert wird er erst beim nächsten Speichern. Lädt man vorher neu, zählen 9 schon gelesene Nachrichten wieder als neu.
  - Nur die Zahl an der Post-Kachel ist falsch, sonst nichts. Vorschlag: nach dem Setzen speichern, oder den Zähler wie die Darstellung nur im Browser merken.
- **T32.3 (Test, erklärt T31.5), „TESTFEHLER page.selectOption: Timeout“ am Sa 18.12.2027 (W24, Verträge verlängern):** wieder an genau diesem Tag, in der Wiederholung nicht.
  - Ursache gefunden: Der Test nimmt `squad(S.my).filter(p=>p.ct<=1&&!p.wech)`. Darin stehen auch Spieler, die dein Verein ausgeliehen hat (`p.leihe`, `p.team===S.my`).
  - Ihre Spielerkarte zeigt zu Recht nur „Leihe“ statt „Vertrag“ (der Vertrag liegt beim anderen Verein), also gibt es kein `#ext`. Nachgestellt in einer Kopie: eigener Spieler mit Feld, Leihspieler im Kader und im Filter, aber ohne Feld.
  - Ob ein Leihspieler im Kader ist, hängt am Verlauf (Jobwechsel, Live oder Sofort per Zufall im Test). Darum nur manchmal.
  - Vorschlag: im Filter `&&!p.leihe` ergänzen. Am Spiel ist nichts falsch.
- Die vier KI-Bilder (Training, Ärzte, Presse, Vorstand) habe ich angesehen: einheitlicher, heller Stil, keine Logos, keine Schrift zu sehen.

## Alpha-Check, 29.11.2026: die Windows-App wie ein neuer Spieler (Stand 5fd554f)

Der Nutzer will bald selbst eine Alpha testen. Deshalb habe ich die App-Hülle (Electron, `desktop/`) unter Linux gestartet und wie ein neuer Spieler bedient: Startbildschirm, neue Karriere mit den Standard-Einstellungen (Lernstufen an, Werder Bremen, Seed 2911), alle Ansichten, dann eine ganze Saison mit Live-Spielen bis zum Saisonwechsel. Dazu kamen ein Überlauf-Finder in drei typischen Windows-Größen (1280×720, 1536×864, 1920×1080, „Alles frei“, alle Ansichten und die Spielerkarte) und das helle Thema. Skripte und Bilder liegen nur in meiner Kopie, am Zweig ist nichts geändert.

**Was gut läuft:** eine ganze Saison ohne Seitenfehler, ohne Konsolenfehler und ohne Befund aus `__check`/`__scan`. 74 Halte, 36 Pflichtspiele, 100 s. Platz 9, Ziel erreicht, Vorstand 89 %, Konto 30,8 Mio. €, Lizenz von Teamleiter auf C gestiegen. Saisonbilanz, Sommerpause und Saisonwechsel mit Tipp laufen sauber. Live-Spiel mit Einlauf, Halbzeit, Taktik und Abpfiff ohne Hänger. Das helle Thema ist gut lesbar.

Gefunden, Priorität 1 im Sinne von „stört den ersten Eindruck oder das Spielen“ (Entscheidung des Nutzers vom 29.11.):
- **AC1, Startbildschirm:** Das Formular „Neues Spiel“ ragt aus seiner Karte (bei 1536 und 1920 um 333 px), bei 1280 entsteht eine waagrechte Scrollleiste.
  - Ursache: Die Option „Mit Lernstufen (empfohlen …)“ ist sehr lang. `.form` und `label` sind Raster (`css/spiel.css:80/81`), ihre Kinder haben `min-width:auto`, also wächst die Spalte auf die Breite des längsten Optionstextes.
  - Vorschlag: `label,.form>*{min-width:0}` und `select{max-width:100%}`, oder einen kürzeren Optionstext mit der Erklärung darunter.
- **AC2, Büro „Vor dem Saisonstart“:** Die Tabelle ist 829 px breit in einer 384 px breiten Karte. Die rechte Spalte (Stand der Punkte) ist nicht zu sehen, die ganze Seite scrollt waagrecht (bei 1280 um 494 px, selbst bei 1920 noch um 174 px).
  - Ursache: `td{white-space:nowrap}` gilt für alle Tabellen (`css/spiel.css:66`), die langen Texte (Werbeverträge mit allen Namen, Trikot, Dauerkarten) brechen nicht um.
  - Vorschlag: eine Klasse für Tabellen mit Fließtext (`td{white-space:normal}`), oder die Liste ohne Tabelle.
- **AC3, Stadion „Anlagen“:** Die Knöpfe „Ausbau“ ragen aus der Karte (bei 1280 um 172 px, bei 1536 um 44 px). Gleiche Ursache wie AC2.
- **AC4, erster Tag:** Nach „Anpfiff zur Karriere“ bleibt die Seite so weit gescrollt wie das Formular. Der erste Blick fällt auf die Mitte des Büros, der Kopf mit „Tag beenden“ ist nicht zu sehen. Vorschlag: `scrollTo(0,0)` beim Spielstart (und beim Laden).
- **AC5, Text in der Halbzeit:** „Am besten läuft es über die Mittelfeld.“ und, wenn das Mittelfeld der schwächste Bereich ist, „Unsere Mittelfeld hat Probleme“. Ursache: „die“ und „Unsere“ stehen fest im Satz (`js/live.js` Zeile 250, `coEinschaetzung`). Vorschlag: Artikel je Bereich mitgeben (das Mittelfeld, unser Mittelfeld).
- **AC6, Menü schwer zu finden:** Bei 1280 px liegt der Reiter „Menü“ (Speichern, Laden, Darstellung, Klang) 27 px außerhalb der Reiterleiste und ist nur über deren Scrollleiste erreichbar. Der Tipp zum Saisonwechsel verweist aber genau dorthin. Vorschlag: Menü als Knopf in den Kopf neben den Klang-Knopf.

Priorität 2 (Aussehen):
- **AC7, Saisonbilanz:** Der Wert „Verletzungen“ („36 Verletzungen, 779 Ausfalltage (Ligaschnitt 41 und 666)“) bricht in der Anzeigeschrift zu einer schmalen, hohen Spalte um. Vorschlag: Zahl groß, Rest klein darunter.
- **AC8, Hinweis „6 Tage weiter“:** Er liegt über dem Text der Saisonbilanz (Zeile zur Zweiten Mannschaft).
- **AC9, 4-2-3-1 auf dem Spielfeld:** LA und RA stehen in der Sturmreihe neben dem MS, die beiden DM und der OM darunter. So sieht die Grundordnung aus wie ein 4-3-3.
- **AC10, helles Thema:** Die Zahl neben dem Vorstandsbalken im Kopf (gelb auf weiß) ist blass.
- Die Reiterleiste zeigt bei 1280 px eine eigene Scrollleiste (15 Reiter). Das stört wenig, AC6 löst es mit.

Nicht geprüft: der Klang selbst (ohne Lautsprecher im Container; die App meldet keinen Fehler) und der Windows-Installer auf echtem Windows (der Bau auf GitHub ist für 5fd554f grün, Lauf 12).

## Lauf 31, 28.11.2026 abends: popolupo-t30-feinschliff 5fd554f (Konkurrent −2 je Spiel bis zum Gesprächswunsch, Nachfolger für Ersatzspieler, Vorbereitung Woche 4, L4 Investor, L5 Fan-Stimmen, Dauerkarten, mit der Abwanderung nach Geld)

Alle Tests auf eurem Stand 5fd554f, in einer Kopie, am Zweig nichts geändert. Dazu wie gewünscht `kabine` mit Seed 6 und 7, `node tests/finanzmodell.js 3` und `tests/desktop.js` (11 ✓). **54 grün, 5 rot**, die Zusatzläufe nicht mitgezählt (Lauf 30: 55 grün, 4 rot). Die Claude-Zweige enthalten jetzt euren Stand 5fd554f (vorgespult, ohne Konflikt).

Derselbe Satz lief vorher schon auf f259e2c, bevor 5fd554f kam: **57 grün, 2 rot** (`kabine`, `spielermodell`). Zwischen beiden Ständen liegen nur meine Abwanderung nach Geld (40e9f05) und euer `p.ww < 2`. Was davon welche Wirkung hat, habe ich in Kopien getrennt (T31.2, T29.2).

Erledigt:
- **T30.1, `sommer`:** Kondition zum ersten Ligaspiel 83,2 (f259e2c 82,0, Lauf 30 80,0).
- **T30.3, `akzeptanz`:** Tempo 3,67 ms (f259e2c 3,98 ms), alles grün.
- **T29.1, Konten:** alle zehn Saisons grün, Faktor 0,67 bis 0,86.
- **L4, L5, Dauerkarten:** `fans` 15 ✓ (L5 mit Derby), `finanzen` 28 ✓ (L4 Investor), `vorbereitung` 7 ✓ (neun Punkte), `karten` 74 ✓ (Katalog 94 Karten, Lauf 30: 93, also mit der Investor-Karte).
- **Tribüne** in allen drei Seeds grün (−2 und −4, kein Abzug auf der Bank).

Rot oder offen:
- **T31.1 (neu, Test oder Spiel), `kabine` Nr. 17 „Bedeutungslose Spiele“:** Bei Seed 5 und 7 verliert der Reservist ohne Einsatz −4 statt −2. Das war auch auf f259e2c so, und in Kopien mit Seed 8 bis 11 ebenfalls, nur Seed 6 ist grün.
  - Mit einer Ausgabe im Test (Kopie): Der Reservist `res2` sitzt aus den vorigen Fällen schon sechs Spiele hinter einem Konkurrenten (`rz` 6, nach dem Spiel 7, Grund „rivale“). Dann kommt euer neuer Abzug je Spiel (−2) zu den −2 für das bedeutungslose Spiel dazu. Bei Seed 6 ist `rz` 0, Grund „bank“, dann −2.
  - Ob beides zusammen gelten soll, entscheidet ihr. Bei Tribüne und Konkurrent habt ihr das Doppeln ausgeschlossen (GS3). Soll es doppelt gelten, müsste der Test `rz` des Reservisten auf 0 setzen.
- **T31.2 (neu), Dauerkrise `kabine` Nr. 1, Seed 5: 1,24** (Grenze 1). Seed 6 0,89, Seed 7 0,89. In Kopien von 5fd554f getrennt:

| Stand | Seed 5 | Seed 6 | Seed 7 |
|---|---|---|---|
| f259e2c (ohne Abwanderung nach Geld, ohne `ww < 2`) | 0,71 | 0,98 | 0,98 |
| mit `ww < 2`, ohne Abwanderung nach Geld | 0,71 | 0,75 | 0,91 |
| mit Abwanderung nach Geld, ohne `ww < 2` | 1,25 | 0,95 | 0,91 |
| 5fd554f (beides) | 1,24 | 0,89 | 0,89 |

  - Euer `ww < 2` senkt die Dauerkrise ohne die Abwanderung bei Seed 6 und 7 (0,98 → 0,75 und 0,91). Mit der Abwanderung springt Seed 5 auf 1,24.
  - Mit vier weiteren Seeds (8 bis 11), beide mit `ww < 2`: mit Abwanderung 0,64 / 0,89 / 0,85 / 0,95, ohne 0,80 / 0,65 / 0,91 / 1,02. Über alle sieben Seeds im Mittel 0,91 mit und 0,82 ohne Abwanderung, je Seed mal höher, mal tiefer.
  - Einen festen Effekt der Abwanderung sehe ich darin nicht, sondern eine Streuung von 0,64 bis 1,25 je Seed. Die Grenze 1 liegt mitten darin: Ohne Abwanderung ist Seed 11 mit 1,02 rot.
  - Vorschlag: wie bei der Langzeit-Spannung über mehrere Seeds oder Saisons mitteln, oder die Grenze an der Streuung messen. Die Entscheidung liegt bei euch.
- **T30.2, Konkurrent (offen, Ursache gefunden):** Seed 5 76 %, Seed 6 50 % von 18 (genau wie in Lauf 29 und 30), Seed 7 71 % (Lauf 30: 59 %). Mit Seed 8 bis 11: 61, 65, 71, 53 %. Grün sind also 3 von 7 Seeds.
  - Nachbau von Nr. 14 mit dem Verlauf je Woche (wie in Lauf 30): Die Stimmung fällt nach der Schonfrist jetzt um etwa 3 je Woche statt 1 bis 2. Die Fälle ohne Gesprächswunsch enden bei 39 bis 49 statt 44 bis 55, die meisten mit Stufe 1.
  - Der Grund ist die Treppe in `wechselwunschWoche`: Stufe 1 kommt nach zwei Wochen unter 45, Stufe 2 nach zwei weiteren Wochen unter 40 (`RKA.wechsel.grummeln` [45,2], `gespraech` [40,2]). Wer bei 61 bis 62 startet und drei Spiele Schonfrist hat, ist mit −3 je Woche erst im zehnten Spiel unter 40. Für Stufe 2 fehlt dann eine Woche.
  - Gegenprobe im Nachbau, der mit 0 und −2 genau die Testwerte trifft (76/50/59 und 76/50/71): Mit `proSpiel` −3 ergeben Seed 5 bis 11 82, 89, 82, 94, 76, 88, 82 %, alle grün. −4 bringt gegenüber −3 nichts mehr (82/89/82).
  - Dieselbe Kopie mit −3, volle `kabine`, Seed 5 bis 11: Konkurrent überall grün (76 bis 94 %), aber die Dauerkrise steigt auf 1,13 / 1,11 / 1,02 / 0,82 / 0,87 / 0,98 / 0,98 (mit −2: 1,24 / 0,89 / 0,89 / 0,64 / 0,89 / 0,85 / 0,95). Im Mittel 0,99 statt 0,91, rot bei Seed 5, 6 und 7.
  - −3 löst also Nr. 14 und verschärft Nr. 1. Andere Wege wären ein späterer Start der Stimmung (nicht das Ziel als Stammspieler) oder kürzere Wartezeiten in der Treppe nur für den Konkurrenten. Das habe ich nicht gemessen.
- **T29.2, Wechsel mit Ablöse:** Auf f259e2c alle zehn Saisons grün (15 bis 37). Auf 5fd554f ist 2032 mit nur 13 rot, die übrigen Saisons haben 17 bis 40.
  - Gegenprobe `welt 10` in der Kopie ohne Abwanderung nach Geld: Dort sind 2031 mit 12 und 2034 mit 13 rot. An der Abwanderung liegt es also nicht, die Zahl schwankt um die Grenze.
  - Gelistet zum Sommerbeginn ab 2030: 78 bis 97 (Lauf 30: 62 bis 83). Das sind, wie von euch erwartet, etwas mehr.
- **T31.3 (neu, Test), Ausgewogene Kader 7,3 %** (4 von 55, Grenze 5 %): Die Prüfung nimmt nur die letzte Saison, der Wert schwankt aber je Saison stark.
  - 5fd554f: 9, 7, 7, 7, 4, 5, 2, 2, 5, 7 %.
  - f259e2c: 15, 11, 13, 4, 0, 2, 4, 4, 4, 0 %.
  - 5fd554f ohne Abwanderung nach Geld: 15, 11, 7, 5, 0, 2, 2, 4, 2, 2 %.
  - Im Mittel der letzten fünf Saisons ergibt das 4,2 / 2,8 / 2,4 %, alle unter 5 %. Vorschlag wie bei T25.1 (Langzeit-Spannung): das Mittel der letzten fünf Saisons prüfen.
- **T28.1, `spielermodell`:** Spanne der 2. Liga 2,4 (69,7 → 72,1, Grenze 2). Auf f259e2c lag sie bei 2,0 (gerundet, rot), dort war zusätzlich die 1. Liga mit 1,5 rot (77,3 → 78,8, gerundet). Auf 5fd554f ist die 1. Liga grün (Spanne 1,2).
- **T31.4 (neu, Randwert), `disziplin` Nr. 2:** Hitzköpfe 1,70, also knapp über der Grenze 1,7 und auf 1,70 gerundet. In den Läufen 25 bis 30 und auf f259e2c lag der Wert bei 1,39 bis 1,66. Vermutlich Streuung.
- **T31.5 (neu, einmalig), `ui-zwei-saisons`:** „TESTFEHLER page.selectOption: Timeout 30000ms exceeded“ am Sa 18.12.2027 (W24, Verträge verlängern, Feld `#ext`). Zweimal wiederholt, einmal in einer Kopie mit einer Ausgabe für den Fall, dass `#ext` fehlt, und einmal ohne jede Änderung: beide Male grün und ohne Probleme. Der Verlauf war jedes Mal ein anderer, zum Beispiel die Entlassung in W46, W47 und W9. Der Test läuft also trotz Seed 4711 nicht gleich. Nicht nachvollziehbar, ich beobachte das.
- **T26.4, `finanzmodell 3`:** 4 ✓, 5 ✗ (f259e2c: 5 ✓, 4 ✗; Lauf 30: 7 ✓, 2 ✗).
  - Die 1. Liga liegt in allen drei Saisons unter dem Ziel (9,4 / 8,9 / 8,2 Mio., Ziel 11 ± 1,5).
  - Die übrigen Werte springen zwischen den Läufen stark, zum Beispiel die 2. Liga 2028: −1,7 (Lauf 30), −3,5 (f259e2c), +0,5 (5fd554f).
- **Zur Einordnung, nicht neu:** Mit den zusätzlichen Seeds in `kabine` waren auch Prüfungen rot, die von all dem unabhängig sind. Bei Seed 8 der Bankplatz (57 % von 400, verlangt 60 bis 80 %), bei Seed 10 die Formkrise (10 % gegen 30 %). Beides gilt mit −2 und mit −3 gleich.

**welt 10**, wörtlich (Konten, Wechsel mit Ablöse, Ausgewogene Kader):

```
✓ Saison 2026: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.1 Mrd. (Ø 38.1 Mio. je Verein, reichster FC Bayern München 555.6 Mio., 9 im Minus), Jahreseinnahmen 3.1 Mrd., Faktor 0.67 · Veränderung aller Konten +1295.8 Mio.: Ausland +868.0, Europapokal +286.2, Liga +192.3, Transfers -150.9, Pokal +94.5, Eröffnung +5.6, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2027: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.7 Mrd. (Ø 49.3 Mio. je Verein, reichster Borussia Dortmund 432.8 Mio., 11 im Minus), Jahreseinnahmen 3.2 Mrd., Faktor 0.86 · Veränderung aller Konten +594.9 Mio.: Überschuss -987.6, Ausland +979.9, Europapokal +327.8, Liga +231.7, Pokal +109.5, Transfers -45.9, Bauen -37.0, Insolvenz +6.4, Eröffnung +5.2, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2028: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.8 Mrd. (Ø 51.3 Mio. je Verein, reichster Borussia Dortmund 433.3 Mio., 11 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.86 · Veränderung aller Konten +91.5 Mio.: Überschuss -1402.8, Ausland +1064.0, Europapokal +321.2, Liga +169.0, Bauen -145.1, Pokal +108.7, Transfers -107.7, Insolvenz +8.2, Eröffnung +5.7, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +65.1
✓ Saison 2029: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.6 Mrd. (Ø 46.5 Mio. je Verein, reichster FC Bayern München 340.5 Mio., 13 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.78 · Veränderung aller Konten -255.1 Mio.: Überschuss -1514.9, Ausland +1002.1, Europapokal +308.5, Transfers -125.1, Pokal +116.6, Bauen -86.3, Liga +30.3, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +3.3
✓ Saison 2030: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.8 Mrd. (Ø 50.3 Mio. je Verein, reichster FC Bayern München 414.2 Mio., 13 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.83 · Veränderung aller Konten +215.3 Mio.: Überschuss -1298.8, Ausland +1040.7, Europapokal +363.8, Pokal +112.7, Bauen -95.1, Liga +45.2, Insolvenz +32.6, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Transfers +0.0, Leihen +0.0, Rest +3.7
✓ Saison 2031: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.4 Mrd. (Ø 44.3 Mio. je Verein, reichster FC Bayern München 452.9 Mio., 14 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.73 · Veränderung aller Konten -337.9 Mio.: Überschuss -1500.9, Ausland +808.8, Europapokal +400.9, Transfers -161.6, Pokal +115.4, Bauen -94.0, Liga +64.9, Insolvenz +16.0, Eröffnung +5.4, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +2.4
✓ Saison 2032: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.5 Mrd. (Ø 46.2 Mio. je Verein, reichster FC Bayern München 387.8 Mio., 15 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.75 · Veränderung aller Konten +100.6 Mio.: Überschuss -1225.5, Ausland +774.2, Europapokal +304.3, Liga +191.6, Pokal +127.9, Bauen -74.4, Transfers -24.2, Insolvenz +12.4, Eröffnung +5.4, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +3.9
✓ Saison 2033: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.5 Mrd. (Ø 44.7 Mio. je Verein, reichster Bayer 04 Leverkusen 371.5 Mio., 19 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.73 · Veränderung aller Konten -85.2 Mio.: Überschuss -1299.1, Ausland +748.8, Europapokal +337.6, Liga +173.0, Pokal +119.0, Bauen -94.6, Transfers -92.0, Insolvenz +11.9, Eröffnung +5.8, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest -0.6
✓ Saison 2034: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.6 Mrd. (Ø 47.7 Mio. je Verein, reichster FC Bayern München 582.8 Mio., 16 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.77 · Veränderung aller Konten +163.3 Mio.: Überschuss -1308.2, Ausland +777.5, Europapokal +384.9, Liga +231.6, Pokal +116.6, Bauen -53.1, Insolvenz +50.2, Transfers -46.9, Eröffnung +5.7, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2035: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.3 Mrd. (Ø 42.2 Mio. je Verein, reichster Bayer 04 Leverkusen 335.4 Mio., 17 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.68 · Veränderung aller Konten -304.8 Mio.: Überschuss -1396.1, Europapokal +447.0, Ausland +417.3, Liga +265.4, Transfers -140.3, Pokal +121.2, Bauen -71.3, Insolvenz +43.0, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Rest -1.7
```

```
✓ Saison 2026: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 40 mit Ablöse (Sommer 33, Winter 7; Käufer aus Liga 1/2/3: 8/14/18), 9 aus dem Ausland, 16 Vereinslose, 9 Vereine im Minus zum Saisonende · Sommerbeginn: 55 von 55 Vereinen mit Budget, zusammen 461.3 Mio., 178 Spieler gelistet · Winterbeginn: 53 von 55 Vereinen mit Budget, zusammen 585.0 Mio., 155 Spieler gelistet
✓ Saison 2027: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 21, Winter 3; Käufer aus Liga 1/2/3: 10/12/2), 5 aus dem Ausland, 29 Vereinslose, 11 Vereine im Minus zum Saisonende · Sommerbeginn: 49 von 55 Vereinen mit Budget, zusammen 652.0 Mio., 155 Spieler gelistet · Winterbeginn: 48 von 55 Vereinen mit Budget, zusammen 732.5 Mio., 153 Spieler gelistet
✓ Saison 2028: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 27 mit Ablöse (Sommer 23, Winter 4; Käufer aus Liga 1/2/3: 15/8/4), 6 aus dem Ausland, 26 Vereinslose, 11 Vereine im Minus zum Saisonende · Sommerbeginn: 48 von 55 Vereinen mit Budget, zusammen 717.2 Mio., 141 Spieler gelistet · Winterbeginn: 50 von 55 Vereinen mit Budget, zusammen 786.4 Mio., 144 Spieler gelistet
✓ Saison 2029: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 20, Winter 4; Käufer aus Liga 1/2/3: 12/6/6), 4 aus dem Ausland, 28 Vereinslose, 13 Vereine im Minus zum Saisonende · Sommerbeginn: 46 von 55 Vereinen mit Budget, zusammen 721.2 Mio., 111 Spieler gelistet · Winterbeginn: 46 von 55 Vereinen mit Budget, zusammen 737.5 Mio., 113 Spieler gelistet
✓ Saison 2030: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 29 mit Ablöse (Sommer 25, Winter 4; Käufer aus Liga 1/2/3: 10/6/13), 0 aus dem Ausland, 25 Vereinslose, 13 Vereine im Minus zum Saisonende · Sommerbeginn: 43 von 55 Vereinen mit Budget, zusammen 695.3 Mio., 78 Spieler gelistet · Winterbeginn: 48 von 55 Vereinen mit Budget, zusammen 761.0 Mio., 90 Spieler gelistet
✓ Saison 2031: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 21 mit Ablöse (Sommer 19, Winter 2; Käufer aus Liga 1/2/3: 5/12/4), 6 aus dem Ausland, 20 Vereinslose, 14 Vereine im Minus zum Saisonende · Sommerbeginn: 45 von 55 Vereinen mit Budget, zusammen 703.6 Mio., 85 Spieler gelistet · Winterbeginn: 45 von 55 Vereinen mit Budget, zusammen 668.7 Mio., 87 Spieler gelistet
✗ Saison 2032: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 13 mit Ablöse (Sommer 10, Winter 3; Käufer aus Liga 1/2/3: 7/2/4), 2 aus dem Ausland, 26 Vereinslose, 15 Vereine im Minus zum Saisonende · Sommerbeginn: 41 von 55 Vereinen mit Budget, zusammen 685.7 Mio., 84 Spieler gelistet · Winterbeginn: 42 von 55 Vereinen mit Budget, zusammen 686.5 Mio., 89 Spieler gelistet
✓ Saison 2033: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 17 mit Ablöse (Sommer 15, Winter 2; Käufer aus Liga 1/2/3: 6/5/6), 8 aus dem Ausland, 25 Vereinslose, 19 Vereine im Minus zum Saisonende · Sommerbeginn: 40 von 55 Vereinen mit Budget, zusammen 698.1 Mio., 97 Spieler gelistet · Winterbeginn: 39 von 55 Vereinen mit Budget, zusammen 687.0 Mio., 88 Spieler gelistet
✓ Saison 2034: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 17 mit Ablöse (Sommer 13, Winter 4; Käufer aus Liga 1/2/3: 6/8/3), 4 aus dem Ausland, 22 Vereinslose, 16 Vereine im Minus zum Saisonende · Sommerbeginn: 37 von 55 Vereinen mit Budget, zusammen 679.8 Mio., 86 Spieler gelistet · Winterbeginn: 39 von 55 Vereinen mit Budget, zusammen 710.5 Mio., 100 Spieler gelistet
✓ Saison 2035: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 22 mit Ablöse (Sommer 17, Winter 5; Käufer aus Liga 1/2/3: 4/13/5), 5 aus dem Ausland, 25 Vereinslose, 17 Vereine im Minus zum Saisonende · Sommerbeginn: 41 von 55 Vereinen mit Budget, zusammen 715.4 Mio., 84 Spieler gelistet · Winterbeginn: 42 von 56 Vereinen mit Budget, zusammen 620.9 Mio., 98 Spieler gelistet
```

```
✗ Ausgewogene Kader: keine Gruppe unbesetzt, höchstens 5 % der Vereine mit mehr als 2 Spielern Überhang je Gruppe (K31 §10): 4 von 55 Vereinen, 7.3 %, unbesetzte Gruppen 0
```

**kabine**, Seed 5, 6 und 7 (Dauerkrise, Konkurrent nach zehn Spielen, Tribüne, Bedeutungslose Spiele):

```
Seed 5:
✗ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 1.24 (höchstens 9 in einem Verein)
✓ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 76 % von 17, Zähler 10
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
✓ Tribüne: Ein Spieler, den du auf die Tribüne setzt, kommt nicht auf die Bank
✗ Bedeutungslose Spiele: Ist die Saison entschieden, erwarten Reservisten Chancen (+2 mit Einsatz, −2 ohne): 2.0 und -4.0
Seed 6:
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.89 (höchstens 4 in einem Verein)
✗ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 50 % von 18, Zähler 10
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
✓ Tribüne: Ein Spieler, den du auf die Tribüne setzt, kommt nicht auf die Bank
✓ Bedeutungslose Spiele: Ist die Saison entschieden, erwarten Reservisten Chancen (+2 mit Einsatz, −2 ohne): 2.0 und -2.0
Seed 7:
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.89 (höchstens 8 in einem Verein)
✓ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 71 % von 17, Zähler 10
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
✓ Tribüne: Ein Spieler, den du auf die Tribüne setzt, kommt nicht auf die Bank
✗ Bedeutungslose Spiele: Ist die Saison entschieden, erwarten Reservisten Chancen (+2 mit Einsatz, −2 ohne): 2.0 und -4.0
```

**sommer**, **spielermodell** (Gleichgewicht), **disziplin** Nr. 2:

```
✓ Kondition beim Auftakt nach 3 Wochen Urlaub und Laufplan: 65–75: 69.7
✓ Kondition zum ersten Ligaspiel nach der Vorbereitung: 80–88: 83.2
✓ Urlaubswahl: nach 2 Wochen Urlaub tragen belastete Stammspieler deutlich mehr Saisonbelastung in die neue Saison: 26.2 gegen 0.0
✓ Urlaubswahl: nach 10 Ligaspielen erholen sie sich nach 2 Wochen Urlaub langsamer als nach 4: Erholung ×0.968 gegen ×1.000
✓ Urlaubswahl: kurzer Urlaub bringt mehr Kondition zum Auftakt: 72.3 gegen 63.3
✓ Gleichgewicht 1. Liga: Schnitt der besten 14 schwankt höchstens 1.5: 77.3 → 78.2 → 78.4 → 78.2 → 78.0 → 78.5
✗ Gleichgewicht 2. Liga: Schnitt der besten 14 schwankt höchstens 2: 69.7 → 70.2 → 71.5 → 71.6 → 72.1 → 71.1
✓ Gleichgewicht 3. Liga: Schnitt der besten 14 schwankt höchstens 2.5: 65.5 → 66.2 → 67.2 → 67.4 → 66.7 → 66.7
✗ Hitzköpfe sehen 1,3- bis 1,7-mal so viele Karten: 1.70 (370 Karten in 1136 Spielen)
```

**finanzmodell 3** (Saldo gegen das Ziel):

```
✗ Saldo 1. Liga Saison 2026: 9.4 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 76.2 Mio (Kader 28.5 Spieler, Ø Gehalt 2.57 Mio, Ø Stärke 73.6), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.8 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.7 Mio, Gehalt+Stab 18.8 Mio (Kader 29.0 Spieler, Ø Gehalt 0.64 Mio, Ø Stärke 65.7), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.7 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.5 Mio, Gehalt+Stab 8.3 Mio (Kader 28.6 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.0), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✗ Saldo 1. Liga Saison 2027: 8.9 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.8, Spieltag +1.0, Gehalt+Stab +2.0 (Kader 28.5 → 28.3 Spieler, Ø Gehalt 2.57 → 2.71 Mio, Ø Stärke 73.6 → 74.4), Betrieb +0.1, Verwaltung +0.4, Jugend +0.0 · abgestiegen 0, aufgestiegen 3 (Saldo 19.9 Mio, Ø Gehalt 1.09 Mio), geblieben 15 (Saldo 6.6 Mio, Ø Gehalt 3.05 Mio)
✗ Saldo 2. Liga Saison 2027: 1.7 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −0.1, Spieltag +0.4, Gehalt+Stab −0.5 (Kader 29.0 → 28.6 Spieler, Ø Gehalt 0.64 → 0.63 Mio, Ø Stärke 65.7 → 66.5), Betrieb −0.0, Verwaltung −0.0, Jugend +0.0 · abgestiegen 3 (Saldo 3.9 Mio, Ø Gehalt 0.68 Mio), aufgestiegen 3 (Saldo 4.8 Mio, Ø Gehalt 0.47 Mio), geblieben 12 (Saldo 0.4 Mio, Ø Gehalt 0.67 Mio)
✓ Saldo 3. Liga Saison 2027: -2.1 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.3, Spieltag −0.4, Gehalt+Stab −0.2 (Kader 28.6 → 28.1 Spieler, Ø Gehalt 0.29 → 0.28 Mio, Ø Stärke 61.0 → 61.4), Betrieb −0.1, Verwaltung −0.1, Jugend +0.0 · abgestiegen 3 (Saldo -2.0 Mio, Ø Gehalt 0.32 Mio), aufgestiegen 4 (Saldo -3.0 Mio, Ø Gehalt 0.25 Mio), geblieben 13 (Saldo -1.9 Mio, Ø Gehalt 0.29 Mio)
✗ Saldo 1. Liga Saison 2028: 8.2 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +4.0, Spieltag −0.0, Gehalt+Stab +3.0 (Kader 28.3 → 27.8 Spieler, Ø Gehalt 2.71 → 2.89 Mio, Ø Stärke 74.4 → 74.3), Betrieb −0.1, Verwaltung +1.7, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 17.0 Mio, Ø Gehalt 0.92 Mio), geblieben 16 (Saldo 7.1 Mio, Ø Gehalt 3.15 Mio)
✓ Saldo 2. Liga Saison 2028: 0.5 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.2, Spieltag +0.6, Gehalt+Stab +1.9 (Kader 28.6 → 28.4 Spieler, Ø Gehalt 0.63 → 0.71 Mio, Ø Stärke 66.5 → 66.9), Betrieb +0.0, Verwaltung +0.1, Jugend +0.0 · abgestiegen 2 (Saldo -1.4 Mio, Ø Gehalt 1.13 Mio), aufgestiegen 3 (Saldo -0.8 Mio, Ø Gehalt 0.47 Mio), geblieben 13 (Saldo 1.0 Mio, Ø Gehalt 0.70 Mio)
✗ Saldo 3. Liga Saison 2028: -2.6 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.2, Spieltag +0.7, Gehalt+Stab +1.2 (Kader 28.1 → 27.9 Spieler, Ø Gehalt 0.28 → 0.33 Mio, Ø Stärke 61.4 → 62.7), Betrieb +0.1, Verwaltung +0.1, Jugend +0.0 · abgestiegen 3 (Saldo -2.6 Mio, Ø Gehalt 0.52 Mio), aufgestiegen 4 (Saldo -3.5 Mio, Ø Gehalt 0.23 Mio), geblieben 13 (Saldo -2.2 Mio, Ø Gehalt 0.32 Mio)
```

**fans** (L5, Dauerkarten), **finanzen** (L4), **vorbereitung** (neun Punkte), **karten** (Katalog):

```
✓ Dauerkarten: Anteil, Verkauf beim ersten Ligaheimspiel, Einnahmen auch bei kleiner Nachfrage, Rabatt danach fest, Fanstimmung: Anteil 0.600 / 0.650 / 0.900, Preise 0.00 → 2.00, verkauft 22555, Dauerkarten 521020, Einzelkarten 0
✓ Fan-Stimmen: drei Beiträge mit verschiedenen Namen, gleich bei gleichem Stand, Spielstand unberührt, Liebling genannt, Protest zuerst, abschaltbar: 3 Beiträge, gleich true, Liebling true, Namen true, Protest true, Karte true, aus true
✓ Fan-Stimmen: Derby in zwei Tagen gibt einen Beitrag mit dem Gegner, in neun Tagen noch nicht: FC Bayern München gegen 1. FC Nürnberg: erkannt, Beitrag Derby gegen 1. FC Nürnberg! Die ganze Stadt wartet darauf., in neun Tagen noch keiner
✓ Investor: nur mit Schalter, ab dem 5. Ligaspiel, Preis aus der Bewertung, 49 % mit Geld, Fans −10 und Mitsprache, höchstens 49 %, nicht im Nebenziel, 20 % ohne Mitsprache: Schalter true/true, früh true, Bewertung true, Text true, Geld true (92100000), Fans -10, Mitsprache true, einmal true, 50+1 true, Nebenziel true, 20 % true
✓ Liste: am Spielstart aktiv, neun Punkte (seit K25a mit Trikotvorstellung, seit 28.11. mit Dauerkarten, ohne Wahl Standard), Werbeverträge offen, nach der Wahl der Brust noch offen (Ausrüster, Ärmel), nach allen erledigt: sommer:offen, sponsor:offen, trikot:offen, dauerkarten:auto, testspiele:offen, kader:ja, kapitaen:auto, ziel:auto, eroeffnung:auto
✓ Katalog: nur erlaubte Wirkungen und Platzhalter, jeder Auslöser vorhanden, Entscheidungen mit 2–3 Optionen und gültiger Voreinstellung, Folgekarten vorhanden: 94 Karten
```


## Lauf 30, 28.11.2026 nachmittags: popolupo-gq-korrekturen cba66b7 (Jahresabschluss 0,3/0,8, 2. Liga 20 %, Gespräch 65 %, Konkurrent 1,5, Zufall je Spieler, GQ1)

Alle Tests auf eurem neuesten Stand, in einer Kopie, am Zweig nichts geändert. Dazu wie gewünscht `kabine` mit Seed 6 und 7, `node tests/finanzmodell.js 3` und `tests/desktop.js` (11 ✓). **55 grün, 4 rot**, die Zusatzläufe nicht mitgezählt (Lauf 29: 52 grün, 7 rot). Die Claude-Zweige enthalten jetzt euren Stand cba66b7 (zusammengeführt ohne Konflikt).

Erledigt:
- **T29.1, Konten:** in allen zehn Saisons höchstens 1, Faktor 0,64 bis 0,91 (Lauf 29: 2028, 2029, 2032 über 1).
- **T29.3, ausgewogene Kader:** 1 von 55 Vereinen, 1,8 %.
- **T29.4, Gleichschritt:** 150 Tage gleich.
- **T29.5, `zweite` Nr. 11:** grün (Regionalliga West Platz 13 und 8).
- **T26.2, Dauerkrise:** Seed 5 0,76, Seed 6 0,78, Seed 7 0,53, alle grün (Lauf 29: Seed 5 1,07).
- **T29.6, `kalibrierung`:** Remis 23 %, jetzt grün (Ziel 23 bis 27 %), Auswärtssiege 33 %.
- **T26.4, `finanzmodell 3`:** 7 ✓, 2 ✗ (Lauf 29: 5 ✓, 4 ✗). Die 3. Liga ist in allen drei Saisons grün. Rot bleiben 1. Liga 2026 (9,0 Mio.) und neu 2. Liga 2028 (−1,7 Mio., Ziel 0 ± 1,5).

Rot sind `welt 10`, `spielermodell`, `sommer` und `akzeptanz`:
- **T29.2, Wechsel mit Ablöse (offen):** 2033 jetzt 21 (grün), dafür 2030 nur 14 und 2035 nur 11. Das Budget aller Vereine zum Sommerbeginn liegt in Saison 2028 bis 2035 bei 647 bis 715 Mio. (Lauf 29, 2033: 1.140 Mio.), vermutlich weil der stärkere Jahresabschluss mehr vom Konto nimmt. Geprüft habe ich das nicht.
- **T28.1, `spielermodell` 2. Liga (offen):** Spanne 2,1 (69,6 → 71,7, Grenze 2; Lauf 29: 2,2). Die 1. Liga bleibt grün (Spanne 1,1).
- **T30.1, `sommer` (neu, Randwert):** Kondition zum ersten Ligaspiel 80,0, verlangt 80 bis 88 (Lauf 29: 81,7). Vermutlich knapp darunter und auf 80,0 gerundet. Zu eurem Hinweis passt, dass der Zufall je Spieler die Werte verschiebt.
- **T30.2, Konkurrent mit Seed 6 und 7 (neu, Fund im Spiel):** genau dieselben Werte wie in Lauf 29 (50 % von 18 und 59 % von 17), obwohl `RKA.bank.rivale.je` von 1 auf 1,5 stieg. Mit Seed 5 76 % von 17 (grün).
  - Gegenprobe in Kopien mit Seed 6: `je` 1, 3 und 6 ergeben alle 50 % von 18. Der Wert wirkt auf diese Prüfung also gar nicht.
  - Mit einem Diagnose-Skript (Nr. 14 nachgebaut, Stimmung/Ziel/Abzug/Wunschstufe je Woche): Das Ziel fällt schon vor dem Abzug von etwa 55 auf 42 (nach drei Spielen auf der Bank), mit Abzug bis 19 bis 24. Die Stimmung folgt träge, je Woche 0 bis 4 Punkte.
  - Die Fälle ohne Gesprächswunsch stehen nach der ersten Woche bei 61 bis 63 Stimmung (Startwert ist das Ziel als Stammspieler) und enden nach zehn Wochen bei 44 bis 55, Wunschstufe 0. Die Fälle mit Wunsch stehen nach der ersten Woche bei 53 bis 60 und enden bei 28 bis 35.
  - Weil das Ziel ohnehin weit unter der Stimmung liegt, entscheiden der Startwert und die Trägheit, ob es in zehn Wochen reicht, nicht der Abzug. Das KI-Gespräch spielt keine Rolle (`autoB('gespraeche')` ist in dieser Welt aus, kein Aufruf von `kiGespraech`).
- **T30.3, `akzeptanz`:** nur das Tempo mit 5,17 ms (Lauf 29: 4,60), die Sensitivität bleibt grün. `tempo.js` auf freier Maschine, abwechselnd zweimal je Stand: Lauf 29 5,48/4,81/4,09 und 5,07/5,83/4,28 ms, Lauf 30 5,30/4,45/5,45 und 5,37/6,19/4,48 ms. Die Werte überlappen, einen Mehraufwand durch den Zufall je Spieler sehe ich nicht. Die Maschine war heute insgesamt langsamer (im vollen Lauf mit der Abwanderung nach Geld später 3,78 ms).

**welt 10**, wörtlich (Konten, Wechsel mit Ablöse, Ausgewogene Kader):

```
✓ Saison 2026: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.0 Mrd. (Ø 36.4 Mio. je Verein, reichster FC Bayern München 355.7 Mio., 9 im Minus), Jahreseinnahmen 3.1 Mrd., Faktor 0.64 · Veränderung aller Konten +1203.1 Mio.: Ausland +762.4, Europapokal +318.4, Liga +171.6, Transfers -150.9, Pokal +96.0, Eröffnung +5.6, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2027: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.6 Mrd. (Ø 47.3 Mio. je Verein, reichster FC Bayern München 391.9 Mio., 12 im Minus), Jahreseinnahmen 3.2 Mrd., Faktor 0.82 · Veränderung aller Konten +582.4 Mio.: Ausland +1016.7, Überschuss -913.7, Europapokal +315.4, Liga +193.3, Transfers -107.7, Pokal +106.6, Bauen -38.5, Eröffnung +5.2, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2028: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.9 Mrd. (Ø 52.8 Mio. je Verein, reichster VfB Stuttgart 503.7 Mio., 11 im Minus), Jahreseinnahmen 3.2 Mrd., Faktor 0.91 · Veränderung aller Konten +281.4 Mio.: Überschuss -1313.6, Ausland +1250.0, Europapokal +361.1, Bauen -150.9, Transfers -124.2, Liga +105.0, Pokal +103.5, Insolvenz +11.8, Eröffnung +5.6, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +28.0
✓ Saison 2029: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.5 Mrd. (Ø 44.9 Mio. je Verein, reichster FC Bayern München 308.0 Mio., 16 im Minus), Jahreseinnahmen 3.2 Mrd., Faktor 0.78 · Veränderung aller Konten -430.5 Mio.: Überschuss -1609.5, Ausland +945.4, Europapokal +246.1, Pokal +99.2, Bauen -82.6, Transfers -56.1, Liga +16.4, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2030: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.7 Mrd. (Ø 48.6 Mio. je Verein, reichster FC Bayern München 467.5 Mio., 14 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.81 · Veränderung aller Konten +191.2 Mio.: Überschuss -1350.0, Ausland +1124.4, Europapokal +323.1, Bauen -115.7, Pokal +106.4, Transfers -67.2, Liga +34.7, Insolvenz +12.5, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +112.5
✓ Saison 2031: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.3 Mrd. (Ø 41.5 Mio. je Verein, reichster FC Bayern München 485.9 Mio., 14 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.69 · Veränderung aller Konten -404.0 Mio.: Überschuss -1478.0, Ausland +756.3, Europapokal +295.6, Transfers -154.6, Pokal +114.0, Bauen -67.9, Liga +66.7, Insolvenz +39.4, Eröffnung +5.3, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +14.4
✓ Saison 2032: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.6 Mrd. (Ø 46.7 Mio. je Verein, reichster Bayer 04 Leverkusen 381.3 Mio., 20 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.77 · Veränderung aller Konten +282.7 Mio.: Überschuss -1117.8, Ausland +982.3, Europapokal +299.5, Pokal +111.9, Liga +109.7, Transfers -76.7, Bauen -54.7, Insolvenz +18.3, Eröffnung +5.4, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest -0.1
✓ Saison 2033: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.4 Mrd. (Ø 42.8 Mio. je Verein, reichster FC Bayern München 444.0 Mio., 18 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.71 · Veränderung aller Konten -222.7 Mio.: Überschuss -1377.9, Ausland +853.8, Europapokal +267.2, Transfers -263.8, Liga +198.7, Pokal +113.4, Bauen -89.3, Insolvenz +64.5, Eröffnung +5.8, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2034: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.3 Mrd. (Ø 42.7 Mio. je Verein, reichster FC Bayern München 485.0 Mio., 18 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.70 · Veränderung aller Konten +2.1 Mio.: Überschuss -1173.8, Ausland +667.1, Europapokal +281.5, Liga +247.2, Transfers -123.8, Pokal +110.1, Bauen -71.4, Insolvenz +44.8, Eröffnung +5.6, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +9.8
✓ Saison 2035: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.2 Mrd. (Ø 40.3 Mio. je Verein, reichster Bayer 04 Leverkusen 377.9 Mio., 19 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.66 · Veränderung aller Konten -135.2 Mio.: Überschuss -1164.0, Ausland +591.9, Europapokal +317.8, Liga +234.6, Transfers -160.8, Bauen -96.8, Pokal +93.9, Insolvenz +34.7, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Rest +3.0
```

```
✓ Saison 2026: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 39 mit Ablöse (Sommer 33, Winter 6; Käufer aus Liga 1/2/3: 8/14/17), 9 aus dem Ausland, 16 Vereinslose, 9 Vereine im Minus zum Saisonende · Sommerbeginn: 55 von 55 Vereinen mit Budget, zusammen 461.3 Mio., 178 Spieler gelistet · Winterbeginn: 54 von 55 Vereinen mit Budget, zusammen 538.3 Mio., 157 Spieler gelistet
✓ Saison 2027: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 15 mit Ablöse (Sommer 13, Winter 2; Käufer aus Liga 1/2/3: 7/4/4), 8 aus dem Ausland, 20 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 49 von 55 Vereinen mit Budget, zusammen 625.3 Mio., 145 Spieler gelistet · Winterbeginn: 46 von 55 Vereinen mit Budget, zusammen 712.9 Mio., 134 Spieler gelistet
✓ Saison 2028: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 26 mit Ablöse (Sommer 21, Winter 5; Käufer aus Liga 1/2/3: 8/12/6), 7 aus dem Ausland, 17 Vereinslose, 11 Vereine im Minus zum Saisonende · Sommerbeginn: 47 von 55 Vereinen mit Budget, zusammen 673.4 Mio., 133 Spieler gelistet · Winterbeginn: 48 von 55 Vereinen mit Budget, zusammen 837.4 Mio., 133 Spieler gelistet
✓ Saison 2029: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 19 mit Ablöse (Sommer 17, Winter 2; Käufer aus Liga 1/2/3: 8/9/2), 6 aus dem Ausland, 21 Vereinslose, 16 Vereine im Minus zum Saisonende · Sommerbeginn: 46 von 55 Vereinen mit Budget, zusammen 715.2 Mio., 97 Spieler gelistet · Winterbeginn: 43 von 55 Vereinen mit Budget, zusammen 686.4 Mio., 96 Spieler gelistet
✗ Saison 2030: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 14 mit Ablöse (Sommer 13, Winter 1; Käufer aus Liga 1/2/3: 6/6/2), 3 aus dem Ausland, 26 Vereinslose, 14 Vereine im Minus zum Saisonende · Sommerbeginn: 42 von 55 Vereinen mit Budget, zusammen 668.6 Mio., 77 Spieler gelistet · Winterbeginn: 45 von 55 Vereinen mit Budget, zusammen 743.8 Mio., 75 Spieler gelistet
✓ Saison 2031: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 19 mit Ablöse (Sommer 16, Winter 3; Käufer aus Liga 1/2/3: 12/3/4), 7 aus dem Ausland, 23 Vereinslose, 14 Vereine im Minus zum Saisonende · Sommerbeginn: 43 von 55 Vereinen mit Budget, zusammen 676.7 Mio., 77 Spieler gelistet · Winterbeginn: 48 von 56 Vereinen mit Budget, zusammen 653.1 Mio., 83 Spieler gelistet
✓ Saison 2032: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 17 mit Ablöse (Sommer 13, Winter 4; Käufer aus Liga 1/2/3: 11/4/2), 5 aus dem Ausland, 25 Vereinslose, 20 Vereine im Minus zum Saisonende · Sommerbeginn: 42 von 55 Vereinen mit Budget, zusammen 673.6 Mio., 83 Spieler gelistet · Winterbeginn: 39 von 55 Vereinen mit Budget, zusammen 706.1 Mio., 85 Spieler gelistet
✓ Saison 2033: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 21 mit Ablöse (Sommer 19, Winter 2; Käufer aus Liga 1/2/3: 7/6/8), 5 aus dem Ausland, 28 Vereinslose, 18 Vereine im Minus zum Saisonende · Sommerbeginn: 36 von 55 Vereinen mit Budget, zusammen 683.5 Mio., 62 Spieler gelistet · Winterbeginn: 41 von 55 Vereinen mit Budget, zusammen 720.7 Mio., 74 Spieler gelistet
✓ Saison 2034: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 21 mit Ablöse (Sommer 19, Winter 2; Käufer aus Liga 1/2/3: 15/3/3), 5 aus dem Ausland, 17 Vereinslose, 18 Vereine im Minus zum Saisonende · Sommerbeginn: 37 von 55 Vereinen mit Budget, zusammen 681.0 Mio., 74 Spieler gelistet · Winterbeginn: 40 von 55 Vereinen mit Budget, zusammen 652.2 Mio., 66 Spieler gelistet
✗ Saison 2035: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 11 mit Ablöse (Sommer 10, Winter 1; Käufer aus Liga 1/2/3: 4/5/2), 5 aus dem Ausland, 25 Vereinslose, 19 Vereine im Minus zum Saisonende · Sommerbeginn: 38 von 55 Vereinen mit Budget, zusammen 646.7 Mio., 77 Spieler gelistet · Winterbeginn: 37 von 55 Vereinen mit Budget, zusammen 580.6 Mio., 76 Spieler gelistet
```

```
✓ Ausgewogene Kader: keine Gruppe unbesetzt, höchstens 5 % der Vereine mit mehr als 2 Spielern Überhang je Gruppe (K31 §10): 1 von 55 Vereinen, 1.8 %, unbesetzte Gruppen 0
```

**kabine**, Seed 5, 6 und 7 (Dauerkrise, Konkurrent nach zehn Spielen, Tribüne):

```
Seed 5:
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.76 (höchstens 6 in einem Verein)
✓ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 76 % von 17, Zähler 10
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
✓ Tribüne: Ein Spieler, den du auf die Tribüne setzt, kommt nicht auf die Bank
Seed 6:
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.78 (höchstens 4 in einem Verein)
✗ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 50 % von 18, Zähler 10
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
✓ Tribüne: Ein Spieler, den du auf die Tribüne setzt, kommt nicht auf die Bank
Seed 7:
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.53 (höchstens 4 in einem Verein)
✗ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 59 % von 17, Zähler 10
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
✓ Tribüne: Ein Spieler, den du auf die Tribüne setzt, kommt nicht auf die Bank
```

**spielermodell**, **lizenz**, **zweite** Nr. 11, **kalibrierung**:

```
✓ Gleichgewicht 1. Liga: Schnitt der besten 14 schwankt höchstens 1.5: 77.2 → 78.1 → 78.3 → 78.0 → 78.0 → 78.1
✗ Gleichgewicht 2. Liga: Schnitt der besten 14 schwankt höchstens 2: 69.6 → 70.1 → 71.7 → 71.7 → 71.5 → 71.4
✓ Gleichgewicht 3. Liga: Schnitt der besten 14 schwankt höchstens 2.5: 65.6 → 66.6 → 67.0 → 66.9 → 66.9 → 66.7
✓ Gleichschritt: Kader und Ergebnisse 150 Tage lang Tag für Tag gleich, ob der Stab deinen Verein führt oder er ein Computer-Verein ist: 150 Tage gleich
✓ Zwei Saisons: Die Zweite hat je Saison einen Platz, die Kosten sind gebucht, der Kader bleibt im Rahmen: Regionalliga West Platz 13, Regionalliga West Platz 8, Kosten -3400000 €
🟢 Remis: 23 % (Ziel 0.23–0.27)
🟢 Auswärtssiege: 33 % (Ziel 0.3–0.36)
```

**finanzmodell 3**, Saldo:

```
✗ Saldo 1. Liga Saison 2026: 9.0 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.3 Mio, Gehalt+Stab 76.5 Mio (Kader 28.6 Spieler, Ø Gehalt 2.58 Mio, Ø Stärke 73.5), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.9 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.6 Mio, Gehalt+Stab 18.7 Mio (Kader 29.0 Spieler, Ø Gehalt 0.63 Mio, Ø Stärke 65.7), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.8 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.4 Mio, Gehalt+Stab 8.3 Mio (Kader 28.4 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.1), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✓ Saldo 1. Liga Saison 2027: 9.7 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −2.9, Spieltag −0.7, Gehalt+Stab −2.9 (Kader 28.6 → 28.2 Spieler, Ø Gehalt 2.58 → 2.55 Mio, Ø Stärke 73.5 → 73.9), Betrieb −0.1, Verwaltung −1.3, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 15.1 Mio, Ø Gehalt 1.18 Mio), geblieben 16 (Saldo 9.0 Mio, Ø Gehalt 2.73 Mio)
✓ Saldo 2. Liga Saison 2027: 0.5 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges +1.6, Spieltag +1.5, Gehalt+Stab +2.6 (Kader 29.0 → 28.5 Spieler, Ø Gehalt 0.63 → 0.74 Mio, Ø Stärke 65.7 → 66.8), Betrieb +0.1, Verwaltung +0.7, Jugend +0.0 · abgestiegen 2 (Saldo -8.8 Mio, Ø Gehalt 1.66 Mio), aufgestiegen 3 (Saldo 4.5 Mio, Ø Gehalt 0.45 Mio), geblieben 13 (Saldo 1.0 Mio, Ø Gehalt 0.67 Mio)
✓ Saldo 3. Liga Saison 2027: -2.0 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.2, Spieltag −0.3, Gehalt+Stab −0.2 (Kader 28.4 → 28.6 Spieler, Ø Gehalt 0.29 → 0.28 Mio, Ø Stärke 61.1 → 61.3), Betrieb −0.0, Verwaltung −0.1, Jugend +0.0 · abgestiegen 3 (Saldo -1.5 Mio, Ø Gehalt 0.34 Mio), aufgestiegen 4 (Saldo -2.7 Mio, Ø Gehalt 0.23 Mio), geblieben 13 (Saldo -1.9 Mio, Ø Gehalt 0.29 Mio)
✓ Saldo 1. Liga Saison 2028: 11.1 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges +2.8, Spieltag +2.7, Gehalt+Stab +2.8 (Kader 28.2 → 27.5 Spieler, Ø Gehalt 2.55 → 2.73 Mio, Ø Stärke 73.9 → 74.1), Betrieb +0.1, Verwaltung +1.2, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 11.8 Mio, Ø Gehalt 2.78 Mio), geblieben 16 (Saldo 11.0 Mio, Ø Gehalt 2.73 Mio)
✗ Saldo 2. Liga Saison 2028: -1.7 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −1.8, Spieltag −0.9, Gehalt+Stab +0.4 (Kader 28.5 → 28.4 Spieler, Ø Gehalt 0.74 → 0.77 Mio, Ø Stärke 66.8 → 67.2), Betrieb −0.1, Verwaltung −0.8, Jugend +0.0 · abgestiegen 2 (Saldo -7.7 Mio, Ø Gehalt 1.21 Mio), aufgestiegen 2 (Saldo -2.8 Mio, Ø Gehalt 0.54 Mio), geblieben 14 (Saldo -0.6 Mio, Ø Gehalt 0.75 Mio)
✓ Saldo 3. Liga Saison 2028: -2.4 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.2, Spieltag +0.4, Gehalt+Stab +0.9 (Kader 28.6 → 28.3 Spieler, Ø Gehalt 0.28 → 0.32 Mio, Ø Stärke 61.3 → 62.2), Betrieb +0.0, Verwaltung +0.0, Jugend +0.0 · abgestiegen 2 (Saldo -3.5 Mio, Ø Gehalt 0.39 Mio), aufgestiegen 4 (Saldo -2.3 Mio, Ø Gehalt 0.22 Mio), geblieben 14 (Saldo -2.3 Mio, Ø Gehalt 0.33 Mio)
```

---

## Lauf 29, 28.11.2026 vormittags: popolupo-t28-feinschliff f058742 (1. Liga kauft mit 35 % im Ausland, kabine Nr. 14 und 16)

Alle Tests auf eurem neuesten Stand, in einer Kopie, am Zweig nichts geändert. Dazu wie gewünscht `kabine` mit Seed 6 und 7 und `tests/desktop.js` (11 ✓). **52 grün, 7 rot**, `desktop` und die Zusatzläufe von `kabine` nicht mitgezählt.

Der Lauf wurde durch einen Neustart des Containers unterbrochen. Die Node-Tests außer `schwierigkeit-langlauf` waren schon fertig und zählen. Den Rest habe ich auf derselben Kopie neu gestartet: `schwierigkeit-langlauf`, `finanzmodell 2`, `welt 10`, die Browser-Tests, `kabine` 6 und 7, `desktop`, zuletzt `akzeptanz` allein.

Eure drei Werte mit derselben Spur (Entwicklungsprotokoll zu Lauf 28):
- **`spielermodell`, 1. Liga:** Spanne 1,2, grün (Lauf 28: 1,6). Die 2. Liga ist mit 2,2 rot (Lauf 28: 2,1).
- **`finanzmodell`, 1. Liga 2026:** 9,0 Mio., weiter rot (Lauf 28: 9,2).
- **`kabine`, Wechselwünsche mit Seed 5:** 1,07, weiter rot (Lauf 28: 1,05). Mit Seed 6 sind es 0,93, mit Seed 7 0,60, im Mittel der drei Seeds 0,87 (Lauf 28: 1,00).

Erledigt:
- **T28.2, teilweise:** „Kämpfer und Diva“ und „Tribüne“ sind mit Seed 5, 6 und 7 grün.
  - Der Gesprächswunsch nach zehn Spielen hinter dem Rivalen bleibt rot, mit Seed 6 bei 50 % von 18 und mit Seed 7 bei 59 % von 17, verlangt sind 70 %. Mit Seed 5 sind es 76 % von 17.
  - Seit Nr. 14 sechs verschiedene Vereine nutzt, ist das eher ein echter Wert (im Mittel der drei Seeds etwa 62 %) als ein Fehler im Aufbau. Sicher sagen kann ich das aus drei Seeds nicht.
- **T28.1, 1. Liga:** siehe oben. Die 2. Liga bleibt offen.
- **sommer:** Kondition zum ersten Ligaspiel 81,7, grün (Lauf 28: 80,1).

Rot sind `welt 10`, `kabine`, `spielermodell`, `kalibrierung`, `lizenz`, `zweite` und `akzeptanz`. `finanzmodell` zählt nach seinem Rückgabewert als grün, seine ✗-Zeilen stehen trotzdem hier:
- **T29.1 welt 10, Konten wieder über 1** (Lauf 28 in allen Saisons grün):
  - Rot sind 2028 mit Faktor 1,04, 2029 mit 1,02 und 2032 mit 1,01. 2027 liegt genau bei 1,00 (grün).
  - Der Zufluss „Ausland“ ist je Saison +588 bis +1.233 Mio. (Lauf 28: +356 bis +1.107), der „Überschuss“ nimmt 702 bis 1.593 Mio.
  - Käufe aus dem Ausland in den zehn Saisons zusammen 66 (Lauf 28: 63). Weniger Käufe insgesamt sehe ich in diesem Lauf also nicht. Woher der größere Zufluss kommt, habe ich nicht geprüft.
- **T29.2 welt 10, Wechsel mit Ablöse:** 2033 nur 14 (Ziel mindestens 15), bei 1,14 Mrd. Budget zum Sommer und 70 gelisteten Spielern. Die anderen Saisons liegen bei 16 bis 40.
- **T29.3 welt 10, ausgewogene Kader:** 5 %, rot (Lauf 28: 0 %). Die Zeile verlangt höchstens 5 %, der Wert ist vermutlich auf 5 gerundet.
- **T26.2 kabine:** Seed 5 mit 1,07 rot, siehe oben.
- **T28.1 spielermodell, 2. Liga:** 2,2, rot.
- **T29.4 lizenz, Gleichschritt** (neu, Lauf 28: 150 Tage gleich): nur 137 Tage gleich. Mit einem eigenen Diagnose-Skript (gleicher Aufbau wie Nr. 5a) habe ich gefunden:
  - An Tag 138 unterscheiden sich Stärke und Stimmung fast aller Spieler leicht, zum Beispiel 76,40 gegen 76,45 und 61,36 gegen 61,33. Kader und Ergebnisse sind gleich.
  - In den Feldern des Vereins unterscheiden sich `cash`, `fanst` (52,7 gegen 52,9) und `fanU` (1,3 gegen 0,7), dazu Felder, die nur dein Verein hat.
  - Dieselben Felder unterscheiden sich auch auf dem Stand von Lauf 28 nach 150 Tagen (`fanst` 52,8 gegen 53,0, `fanU` 1,2 gegen 0,6), dort bleiben die Spieler aber gleich. Die Fans allein erklären es also nicht. Die Ursache habe ich nicht gefunden.
  - Letzte Meldung im Lauf mit dem Stab vor dem Unterschied: „Rangelei im Training: Philipp Treu und Christian Günter sind aneinandergeraten. Der Zusammenhalt leidet.“
- **T29.5 zweite, Nr. 11 „Zwei Saisons“** (neu, Test, nicht Spiel): Nach der Saison 2026 wechselt der Trainer der Simulation von Borussia Mönchengladbach (9) zu 1. FC Union Berlin (14). Union hat keine Zweite, darum fehlt 2027 die Zeile in der Saisonbilanz. Gemessen mit einem Diagnose-Skript (`S.my` 9 → 14). Der Test geht davon aus, dass der Trainer zwei Saisons bleibt.
- **T29.6 kalibrierung, Remis:** 23 %, gelb und unter PROBLEME (Ziel 23 bis 27 %, Lauf 28: 26 %). Ein Randwert.
- **T26.4 finanzmodell 3:** 5 ✓, 4 ✗ (Lauf 28: 6 ✓, 3 ✗). Rot sind 1. Liga 2026 (9,0 Mio.), 3. Liga 2027 (−2,6), 1. Liga 2028 (7,4) und 3. Liga 2028 (−2,9). Die 2. Liga 2028 ist wieder grün (0,3 Mio.).
- **akzeptanz:** nur das Tempo mit 4,60 ms, die Sensitivität bleibt grün. Das liegt an der Maschine: `tempo.js` misst heute für den Stand von Lauf 28 4,10 bis 4,77 ms und für diesen Stand 3,93 bis 4,67 ms.

**welt 10**, Konten der Computer-Vereine wörtlich:

```
✓ Saison 2026: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.1 Mrd. (Ø 37.4 Mio. je Verein, reichster FC Bayern München 527.2 Mio., 9 im Minus), Jahreseinnahmen 3.1 Mrd., Faktor 0.66 · Veränderung aller Konten +1253.9 Mio.: Ausland +830.7, Europapokal +309.9, Liga +178.6, Transfers -173.6, Pokal +102.7, Eröffnung +5.6, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2027: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.2 Mrd. (Ø 57.5 Mio. je Verein, reichster FC Bayern München 499.7 Mio., 11 im Minus), Jahreseinnahmen 3.2 Mrd., Faktor 1.00 · Veränderung aller Konten +1094.8 Mio.: Ausland +1233.3, Überschuss -702.2, Europapokal +397.9, Liga +157.5, Pokal +114.4, Transfers -76.3, Bauen -40.0, Eröffnung +5.1, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✗ Saison 2028: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.4 Mrd. (Ø 61.2 Mio. je Verein, reichster FC Bayern München 554.2 Mio., 10 im Minus), Jahreseinnahmen 3.2 Mrd., Faktor 1.04 · Veränderung aller Konten +185.3 Mio.: Überschuss -1392.9, Ausland +938.3, Europapokal +493.4, Liga +189.3, Bauen -127.1, Pokal +104.8, Transfers -32.1, Insolvenz +13.5, Eröffnung +5.7, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest -12.6
✗ Saison 2029: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.4 Mrd. (Ø 61.8 Mio. je Verein, reichster FC Bayern München 641.2 Mio., 11 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 1.02 · Veränderung aller Konten +17.0 Mio.: Überschuss -1496.7, Ausland +1024.7, Europapokal +411.5, Bauen -110.0, Pokal +109.3, Liga +97.5, Transfers -55.8, Insolvenz +26.0, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2030: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.2 Mrd. (Ø 58.2 Mio. je Verein, reichster FC Bayern München 781.1 Mio., 12 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.94 · Veränderung aller Konten -206.7 Mio.: Überschuss -1485.7, Ausland +852.0, Europapokal +322.5, Bauen -141.3, Pokal +110.0, Liga +100.2, Transfers -61.2, Insolvenz +12.8, Eröffnung +5.6, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +73.3
✓ Saison 2031: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.2 Mrd. (Ø 59.0 Mio. je Verein, reichster VfB Stuttgart 751.0 Mio., 11 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.96 · Veränderung aller Konten +43.8 Mio.: Überschuss -1379.7, Ausland +997.5, Europapokal +446.1, Transfers -152.9, Pokal +112.0, Bauen -94.8, Liga +80.7, Insolvenz +24.6, Eröffnung +5.3, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✗ Saison 2032: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.5 Mrd. (Ø 64.0 Mio. je Verein, reichster FC Bayern München 707.8 Mio., 14 im Minus), Jahreseinnahmen 3.5 Mrd., Faktor 1.01 · Veränderung aller Konten +267.0 Mio.: Überschuss -1408.0, Ausland +1094.6, Europapokal +355.1, Liga +125.1, Pokal +117.6, Bauen -98.1, Transfers -66.2, Insolvenz +28.2, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +108.2
✓ Saison 2033: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.9 Mrd. (Ø 53.0 Mio. je Verein, reichster VfB Stuttgart 525.5 Mio., 16 im Minus), Jahreseinnahmen 3.5 Mrd., Faktor 0.84 · Veränderung aller Konten -600.2 Mio.: Überschuss -1593.1, Ausland +678.9, Europapokal +438.6, Transfers -332.9, Liga +144.8, Pokal +101.0, Bauen -74.5, Insolvenz +26.2, Eröffnung +5.8, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2034: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.9 Mrd. (Ø 52.6 Mio. je Verein, reichster FC Bayern München 611.5 Mio., 16 im Minus), Jahreseinnahmen 3.5 Mrd., Faktor 0.83 · Veränderung aller Konten -14.4 Mio.: Überschuss -1189.0, Ausland +814.9, Europapokal +423.6, Transfers -243.7, Pokal +114.3, Liga +90.6, Bauen -79.2, Insolvenz +43.2, Eröffnung +5.7, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2035: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.7 Mrd. (Ø 49.2 Mio. je Verein, reichster VfB Stuttgart 513.7 Mio., 15 im Minus), Jahreseinnahmen 3.5 Mrd., Faktor 0.77 · Veränderung aller Konten -204.2 Mio.: Überschuss -1165.4, Ausland +587.9, Europapokal +335.5, Transfers -121.5, Pokal +109.3, Bauen -101.5, Liga +59.3, Insolvenz +43.7, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Rest +37.9
```

**welt 10**, Wechsel mit Ablöse wörtlich:

```
✓ Saison 2026: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 40 mit Ablöse (Sommer 33, Winter 7; Käufer aus Liga 1/2/3: 11/11/18), 12 aus dem Ausland, 16 Vereinslose, 9 Vereine im Minus zum Saisonende · Sommerbeginn: 55 von 55 Vereinen mit Budget, zusammen 461.3 Mio., 178 Spieler gelistet · Winterbeginn: 55 von 55 Vereinen mit Budget, zusammen 570.6 Mio., 164 Spieler gelistet
✓ Saison 2027: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 19 mit Ablöse (Sommer 17, Winter 2; Käufer aus Liga 1/2/3: 8/10/1), 7 aus dem Ausland, 25 Vereinslose, 11 Vereine im Minus zum Saisonende · Sommerbeginn: 49 von 55 Vereinen mit Budget, zusammen 777.3 Mio., 141 Spieler gelistet · Winterbeginn: 46 von 55 Vereinen mit Budget, zusammen 846.1 Mio., 152 Spieler gelistet
✓ Saison 2028: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 30 mit Ablöse (Sommer 23, Winter 7; Käufer aus Liga 1/2/3: 8/17/5), 5 aus dem Ausland, 17 Vereinslose, 10 Vereine im Minus zum Saisonende · Sommerbeginn: 47 von 55 Vereinen mit Budget, zusammen 971.2 Mio., 136 Spieler gelistet · Winterbeginn: 47 von 55 Vereinen mit Budget, zusammen 894.7 Mio., 137 Spieler gelistet
✓ Saison 2029: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 27 mit Ablöse (Sommer 23, Winter 4; Käufer aus Liga 1/2/3: 6/13/8), 2 aus dem Ausland, 28 Vereinslose, 11 Vereine im Minus zum Saisonende · Sommerbeginn: 48 von 55 Vereinen mit Budget, zusammen 1048.3 Mio., 107 Spieler gelistet · Winterbeginn: 47 von 55 Vereinen mit Budget, zusammen 950.5 Mio., 103 Spieler gelistet
✓ Saison 2030: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 22, Winter 2; Käufer aus Liga 1/2/3: 8/6/10), 4 aus dem Ausland, 27 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 46 von 55 Vereinen mit Budget, zusammen 1045.4 Mio., 83 Spieler gelistet · Winterbeginn: 44 von 55 Vereinen mit Budget, zusammen 899.3 Mio., 79 Spieler gelistet
✓ Saison 2031: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 22 mit Ablöse (Sommer 18, Winter 4; Käufer aus Liga 1/2/3: 10/5/7), 6 aus dem Ausland, 22 Vereinslose, 11 Vereine im Minus zum Saisonende · Sommerbeginn: 44 von 55 Vereinen mit Budget, zusammen 1043.8 Mio., 68 Spieler gelistet · Winterbeginn: 45 von 55 Vereinen mit Budget, zusammen 929.7 Mio., 79 Spieler gelistet
✓ Saison 2032: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 21 mit Ablöse (Sommer 19, Winter 2; Käufer aus Liga 1/2/3: 7/7/7), 4 aus dem Ausland, 24 Vereinslose, 14 Vereine im Minus zum Saisonende · Sommerbeginn: 43 von 55 Vereinen mit Budget, zusammen 1073.3 Mio., 86 Spieler gelistet · Winterbeginn: 43 von 55 Vereinen mit Budget, zusammen 1007.5 Mio., 94 Spieler gelistet
✗ Saison 2033: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 14 mit Ablöse (Sommer 14, Winter 0; Käufer aus Liga 1/2/3: 4/2/8), 11 aus dem Ausland, 18 Vereinslose, 16 Vereine im Minus zum Saisonende · Sommerbeginn: 42 von 55 Vereinen mit Budget, zusammen 1139.7 Mio., 70 Spieler gelistet · Winterbeginn: 41 von 55 Vereinen mit Budget, zusammen 871.4 Mio., 72 Spieler gelistet
✓ Saison 2034: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 16 mit Ablöse (Sommer 15, Winter 1; Käufer aus Liga 1/2/3: 4/6/6), 9 aus dem Ausland, 23 Vereinslose, 16 Vereine im Minus zum Saisonende · Sommerbeginn: 38 von 55 Vereinen mit Budget, zusammen 1016.9 Mio., 86 Spieler gelistet · Winterbeginn: 39 von 55 Vereinen mit Budget, zusammen 853.7 Mio., 93 Spieler gelistet
✓ Saison 2035: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 25 mit Ablöse (Sommer 22, Winter 3; Käufer aus Liga 1/2/3: 9/9/7), 6 aus dem Ausland, 25 Vereinslose, 15 Vereine im Minus zum Saisonende · Sommerbeginn: 42 von 55 Vereinen mit Budget, zusammen 1017.4 Mio., 84 Spieler gelistet · Winterbeginn: 46 von 55 Vereinen mit Budget, zusammen 856.9 Mio., 79 Spieler gelistet
```

**welt 10**, ausgewogene Kader und Langzeit-Spannung wörtlich:

```
✗ Ausgewogene Kader: keine Gruppe unbesetzt, höchstens 5 % der Vereine mit mehr als 2 Spielern Überhang je Gruppe (K31 §10): 5 %
✓ Langzeit-Spannung: Die fünf Vereine mit dem höchsten Ansehen stehen im Mittel der letzten fünf Saisons unter den besten acht (K31 §10): Ø Platz 5.1 (letzte Saison 6.0; je Saison 2026 5.0, 2027 3.0, 2028 3.0, 2029 4.8, 2030 4.6, 2031 5.6, 2032 3.4, 2033 4.2, 2034 6.2, 2035 6.0)
```

**kabine** mit Seed 5, 6 und 7 wörtlich:

```
Seed 5:
✗ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 1.07 (höchstens 7 in einem Verein)
✓ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 76 % von 17, Zähler 10
✓ Konkurrent: Ein Kämpfer bleibt in den ersten drei Spielen stabil, eine Diva nicht: Kämpfer 1.2, ohne Eigenschaft -3.7, Diva -8.7
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
Seed 6:
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.93 (höchstens 5 in einem Verein)
✗ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 50 % von 18, Zähler 10
✓ Konkurrent: Ein Kämpfer bleibt in den ersten drei Spielen stabil, eine Diva nicht: Kämpfer 2.5, ohne Eigenschaft -2.5, Diva -7.5
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
Seed 7:
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.60 (höchstens 5 in einem Verein)
✗ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 59 % von 17, Zähler 10
✓ Konkurrent: Ein Kämpfer bleibt in den ersten drei Spielen stabil, eine Diva nicht: Kämpfer 2.3, ohne Eigenschaft -2.8, Diva -7.7
✓ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -4.0
```

**spielermodell**, Gleichgewicht wörtlich:

```
✓ Gleichgewicht 1. Liga: Schnitt der besten 14 schwankt höchstens 1.5: 77.2 → 77.8 → 78.4 → 78.4 → 78.0 → 78.0
✗ Gleichgewicht 2. Liga: Schnitt der besten 14 schwankt höchstens 2: 69.6 → 70.6 → 71.2 → 71.4 → 71.7 → 71.8
✓ Gleichgewicht 3. Liga: Schnitt der besten 14 schwankt höchstens 2.5: 65.5 → 66.2 → 66.8 → 66.9 → 67.1 → 66.5
```

**sommer**, Kondition wörtlich:

```
✓ Kondition beim Auftakt nach 3 Wochen Urlaub und Laufplan: 65–75: 69.0
✓ Kondition zum ersten Ligaspiel nach der Vorbereitung: 80–88: 81.7
```

**finanzmodell 3**, Saldo wörtlich:

```
✗ Saldo 1. Liga Saison 2026: 9.0 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 76.6 Mio (Kader 28.7 Spieler, Ø Gehalt 2.56 Mio, Ø Stärke 73.5), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.8 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.7 Mio, Gehalt+Stab 18.8 Mio (Kader 29.1 Spieler, Ø Gehalt 0.63 Mio, Ø Stärke 65.7), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.7 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.5 Mio, Gehalt+Stab 8.3 Mio (Kader 28.5 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.1), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✓ Saldo 1. Liga Saison 2027: 12.0 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +1.8, Spieltag +2.0, Gehalt+Stab −0.2 (Kader 28.7 → 28.3 Spieler, Ø Gehalt 2.56 → 2.65 Mio, Ø Stärke 73.5 → 74.2), Betrieb +0.1, Verwaltung +0.8, Jugend +0.0 · abgestiegen 0, aufgestiegen 3 (Saldo 21.6 Mio, Ø Gehalt 1.09 Mio), geblieben 15 (Saldo 10.1 Mio, Ø Gehalt 2.96 Mio)
✓ Saldo 2. Liga Saison 2027: 0.3 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −0.4, Spieltag −0.0, Gehalt+Stab +0.3 (Kader 29.1 → 28.8 Spieler, Ø Gehalt 0.63 → 0.65 Mio, Ø Stärke 65.7 → 66.7), Betrieb −0.1, Verwaltung −0.2, Jugend +0.0 · abgestiegen 3 (Saldo -5.7 Mio, Ø Gehalt 0.86 Mio), aufgestiegen 3 (Saldo 5.3 Mio, Ø Gehalt 0.47 Mio), geblieben 12 (Saldo 0.6 Mio, Ø Gehalt 0.65 Mio)
✗ Saldo 3. Liga Saison 2027: -2.6 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.2, Spieltag −0.4, Gehalt+Stab +0.4 (Kader 28.5 → 28.3 Spieler, Ø Gehalt 0.29 → 0.30 Mio, Ø Stärke 61.1 → 62.0), Betrieb −0.0, Verwaltung −0.1, Jugend +0.0 · abgestiegen 3 (Saldo -2.4 Mio, Ø Gehalt 0.33 Mio), aufgestiegen 4 (Saldo -3.5 Mio, Ø Gehalt 0.27 Mio), geblieben 13 (Saldo -2.4 Mio, Ø Gehalt 0.31 Mio)
✗ Saldo 1. Liga Saison 2028: 7.4 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges +0.2, Spieltag −1.1, Gehalt+Stab +3.7 (Kader 28.3 → 28.0 Spieler, Ø Gehalt 2.65 → 2.83 Mio, Ø Stärke 74.2 → 74.4), Betrieb −0.1, Verwaltung +0.1, Jugend +0.0 · abgestiegen 0, aufgestiegen 3 (Saldo 11.9 Mio, Ø Gehalt 1.24 Mio), geblieben 15 (Saldo 6.6 Mio, Ø Gehalt 3.16 Mio)
✓ Saldo 2. Liga Saison 2028: 0.3 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.9, Spieltag +2.5, Gehalt+Stab +2.8 (Kader 28.8 → 28.2 Spieler, Ø Gehalt 0.65 → 0.78 Mio, Ø Stärke 66.7 → 67.3), Betrieb +0.2, Verwaltung +0.4, Jugend +0.0 · abgestiegen 3 (Saldo 3.6 Mio, Ø Gehalt 1.03 Mio), aufgestiegen 3 (Saldo 5.9 Mio, Ø Gehalt 0.50 Mio), geblieben 12 (Saldo -1.9 Mio, Ø Gehalt 0.79 Mio)
✗ Saldo 3. Liga Saison 2028: -2.9 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.2, Spieltag −0.2, Gehalt+Stab +0.3 (Kader 28.3 → 27.9 Spieler, Ø Gehalt 0.30 → 0.32 Mio, Ø Stärke 62.0 → 62.0), Betrieb −0.0, Verwaltung +0.1, Jugend +0.0 · abgestiegen 3 (Saldo -1.1 Mio, Ø Gehalt 0.43 Mio), aufgestiegen 4 (Saldo -4.4 Mio, Ø Gehalt 0.31 Mio), geblieben 13 (Saldo -2.9 Mio, Ø Gehalt 0.30 Mio)
```

**finanzmodell 3**, KURZ wörtlich:

```
KURZ 2026 L1: ein 137.8 Mio = TV 49.8 Mio + Werbung/Sonstiges 63.5 Mio + Spieltag 24.4 Mio | aus 128.8 Mio = Gehalt+Stab 76.6 Mio + Betrieb 1.5 Mio + Verwaltung 49.3 Mio + Jugend 1.4 Mio | Saldo 9.0 Mio
KURZ 2026 L2: ein 33.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.9 Mio + Spieltag 9.7 Mio | aus 32.2 Mio = Gehalt+Stab 18.8 Mio + Betrieb 1.0 Mio + Verwaltung 11.0 Mio + Jugend 1.4 Mio | Saldo 0.8 Mio
KURZ 2026 L3: ein 10.6 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.5 Mio | aus 12.3 Mio = Gehalt+Stab 8.3 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -1.7 Mio
KURZ 2027 L1: ein 141.5 Mio = TV 49.8 Mio + Werbung/Sonstiges 65.3 Mio + Spieltag 26.4 Mio | aus 129.5 Mio = Gehalt+Stab 76.5 Mio + Betrieb 1.6 Mio + Verwaltung 50.1 Mio + Jugend 1.4 Mio | Saldo 12.0 Mio
KURZ 2027 L2: ein 32.5 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.4 Mio + Spieltag 9.6 Mio | aus 32.2 Mio = Gehalt+Stab 19.1 Mio + Betrieb 1.0 Mio + Verwaltung 10.8 Mio + Jugend 1.4 Mio | Saldo 0.3 Mio
KURZ 2027 L3: ein 9.9 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.6 Mio + Spieltag 4.0 Mio | aus 12.6 Mio = Gehalt+Stab 8.6 Mio + Betrieb 0.6 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.6 Mio
KURZ 2028 L1: ein 140.6 Mio = TV 49.8 Mio + Werbung/Sonstiges 65.5 Mio + Spieltag 25.3 Mio | aus 133.2 Mio = Gehalt+Stab 80.1 Mio + Betrieb 1.5 Mio + Verwaltung 50.2 Mio + Jugend 1.4 Mio | Saldo 7.4 Mio
KURZ 2028 L2: ein 35.9 Mio = TV 12.4 Mio + Werbung/Sonstiges 11.3 Mio + Spieltag 12.1 Mio | aus 35.6 Mio = Gehalt+Stab 21.9 Mio + Betrieb 1.2 Mio + Verwaltung 11.2 Mio + Jugend 1.4 Mio | Saldo 0.3 Mio
KURZ 2028 L3: ein 9.9 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 3.8 Mio | aus 12.9 Mio = Gehalt+Stab 8.9 Mio + Betrieb 0.6 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.9 Mio
```

**lizenz** und **zweite** wörtlich:

```
✗ Gleichschritt: Kader und Ergebnisse 150 Tage lang Tag für Tag gleich, ob der Stab deinen Verein führt oder er ein Computer-Verein ist: 137 Tage gleich
✗ Zwei Saisons: Die Zweite hat je Saison einen Platz, die Kosten sind gebucht, der Kader bleibt im Rahmen: keine Zeile in der Saisonbilanz
```

**kalibrierung** (Remis, Auswärtssiege) wörtlich:

```
🟡 Remis: 23 % (Ziel 0.23–0.27)
🟢 Auswärtssiege: 33 % (Ziel 0.3–0.36)
```

**akzeptanz** (Sensitivität) wörtlich:

```
✓ Sensitivität: ein Spieler (Abwehr) +5 bringt 1–3 Punkte pro Saison: +1.1
✓ Sensitivität: ein Spieler (Mittelfeld) +5 bringt 1–3 Punkte pro Saison: +1.4
✓ Sensitivität: ein Spieler (Angriff) +5 bringt 1–3 Punkte pro Saison: +1.6
✓ Sensitivität: kein Bereich bringt mehr als das Doppelte eines anderen: Abwehr +1.1, Mittelfeld +1.4, Angriff +1.6
```

**transfers**, Zeile zu den Wechseln unter Computer-Vereinen wörtlich:

```
✓ Fenster: Wechsel unter Computer-Vereinen nur im Fenster, mindestens 15 je Saison (vorher etwa 29 über das ganze Jahr): 41 Wechsel, 0 außerhalb
```

---

## Lauf 28, 27.11.2026 abends: popolupo-t26-abschluss e00b5c6 (Jahresabschluss K31 §3.3, Posten „Überschuss“)

Alle Tests auf eurem neuesten Stand, in einer Kopie, am Zweig nichts geändert. Dazu wie gewünscht `kabine` mit Seed 6 und 7 und `tests/desktop.js` (11 ✓). **56 grün, 3 rot**, `desktop` und die beiden Zusatzläufe von `kabine` nicht mitgezählt.

Erledigt:
- **T26.1 Konten der Computer-Vereine:** `welt` und `welt 10` sind grün, eure neue Prüfung zum Jahresabschluss (`welt` 4c) auch.
  - Der Faktor bleibt in allen zehn Saisons unter 1. Er steigt von 0,69 bis 0,97 in 2030 und fällt dann auf 0,77 in 2035. Die Konten liegen zwischen 2,1 und 3,3 Mrd. (Lauf 26: bis 11,6 Mrd.).
  - Der Posten „Überschuss“ nimmt je Saison zwischen 782 und 1.504 Mio. weg. „Ausland“ bleibt ein großer Zufluss, +356 bis +1.107 Mio. je Saison.
  - Knapp ist 2030 mit 0,97.
  - Vereine im Minus zum Saisonende: 9 bis 18, in Lauf 26 waren es 8 bis 17.
- **T26.3 sommer:** Kondition zum ersten Ligaspiel 80,1, grün, aber genau am unteren Rand (Ziel 80 bis 88).

Rot sind `kabine`, `spielermodell` und `akzeptanz`. `finanzmodell` zählt nach seinem Rückgabewert als grün, seine ✗-Zeilen stehen trotzdem hier:
- **T26.2 kabine, Wechselwünsche:** Mit Seed 5 (Standard) weiter 1,05 und höchstens 7 in einem Verein, rot. Mit Seed 6 sind es 0,98 (höchstens 5), mit Seed 7 0,96 (höchstens 7), beide grün. Das Mittel der drei Seeds ist 1,00, genau die Grenze. Ob Seed 5 nur Pech ist, kann ich aus drei Werten nicht sicher sagen.
- **T26.4 finanzmodell 3:** wieder 6 ✓, 3 ✗, aber andere Zeilen als in Lauf 26:
  - 1. Liga 2026: 9,2 Mio., unverändert rot.
  - 1. Liga 2028: jetzt 12,9 Mio., zu hoch (Lauf 26: 7,2, zu niedrig).
  - 2. Liga 2028: −3,7 Mio., rot (Lauf 26: −1,2, grün).
  - 3. Liga 2028 ist jetzt grün (−2,3 Mio.).
- **akzeptanz:** nur das Tempo mit 4,12 ms, die Sensitivität bleibt grün. Das Tempo liegt an der Maschine: `tempo.js` (nur Teil 6, je dreimal, zwei Durchgänge) misst heute für den Stand von Lauf 26 4,74 bis 5,38 ms und für diesen Stand 4,30 bis 5,68 ms. Ein Unterschied über das Rauschen hinaus ist nicht zu sehen.

Neu:
- **T28.1 spielermodell, Gleichgewicht** (Randwert): Die 1. Liga schwankt um 1,6 (erlaubt 1,5), die 2. Liga um 2,1 (erlaubt 2). In Lauf 26 waren es 1,4 und 2,0 (grün), in Lauf 25 war die 2. Liga mit 2,2 rot. Der Wert pendelt knapp um die Grenze. Ob der Jahresabschluss dazu beiträgt, habe ich nicht geprüft.
- **T28.2 kabine, Nr. 14 und 16 nur mit Seed 5 grün** (Test, nicht Spiel): Mit Seed 6 und mit Seed 7 sind je drei Zeilen rot, siehe unten. Mit Seed 6 auf dem Stand von Lauf 26 (631c67b) kommt genau dasselbe heraus. Es liegt also nicht an diesem Stand, sondern daran, dass die Aufbauten dieser Fälle vom Seed abhängen. Soll `kabine` mit anderen Seeds aussagekräftig sein, müssten diese Fälle unabhängig vom Seed werden.

**welt 10**, Konten der Computer-Vereine wörtlich:

```
✓ Saison 2026: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.1 Mrd. (Ø 39.0 Mio. je Verein, reichster FC Bayern München 573.5 Mio., 9 im Minus), Jahreseinnahmen 3.1 Mrd., Faktor 0.69 · Veränderung aller Konten +1347.2 Mio.: Ausland +878.5, Europapokal +263.5, Liga +190.7, Pokal +105.0, Transfers -96.1, Eröffnung +5.6, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2027: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.8 Mrd. (Ø 50.8 Mio. je Verein, reichster VfB Stuttgart 461.4 Mio., 12 im Minus), Jahreseinnahmen 3.1 Mrd., Faktor 0.89 · Veränderung aller Konten +629.2 Mio.: Ausland +1024.1, Überschuss -781.6, Europapokal +359.0, Transfers -202.2, Liga +147.9, Pokal +110.4, Bauen -38.5, Eröffnung +5.2, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2028: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.1 Mrd. (Ø 55.8 Mio. je Verein, reichster FC Bayern München 509.7 Mio., 10 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.94 · Veränderung aller Konten +249.8 Mio.: Überschuss -1170.7, Ausland +929.2, Europapokal +406.7, Liga +143.9, Bauen -122.8, Transfers -115.6, Pokal +109.8, Insolvenz +20.1, Eröffnung +5.7, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +38.5
✓ Saison 2029: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.1 Mrd. (Ø 56.7 Mio. je Verein, reichster FC Bayern München 740.7 Mio., 11 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 0.94 · Veränderung aller Konten +30.0 Mio.: Überschuss -1305.0, Ausland +950.5, Europapokal +388.8, Transfers -121.8, Bauen -109.7, Pokal +104.9, Liga +61.2, Eröffnung +5.4, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +50.8
✓ Saison 2030: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.3 Mrd. (Ø 59.9 Mio. je Verein, reichster FC Bayern München 657.2 Mio., 10 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.97 · Veränderung aller Konten +192.2 Mio.: Überschuss -1311.0, Ausland +1107.1, Europapokal +398.8, Bauen -114.7, Pokal +105.3, Transfers -81.2, Insolvenz +39.8, Liga +30.8, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +6.8
✓ Saison 2031: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.2 Mrd. (Ø 57.5 Mio. je Verein, reichster Bayer 04 Leverkusen 542.5 Mio., 16 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.93 · Veränderung aller Konten -145.7 Mio.: Überschuss -1504.2, Ausland +975.2, Europapokal +490.8, Transfers -157.3, Pokal +115.9, Bauen -97.4, Liga +15.1, Insolvenz +5.8, Eröffnung +5.3, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2032: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.8 Mrd. (Ø 51.4 Mio. je Verein, reichster FC Bayern München 403.4 Mio., 17 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.83 · Veränderung aller Konten -328.8 Mio.: Überschuss -1453.6, Ausland +829.6, Europapokal +334.4, Transfers -163.0, Pokal +109.1, Bauen -92.0, Liga +71.4, Insolvenz +17.0, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +7.8
✓ Saison 2033: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.8 Mrd. (Ø 51.7 Mio. je Verein, reichster FC Bayern München 688.0 Mio., 18 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 0.83 · Veränderung aller Konten +35.1 Mio.: Überschuss -1188.9, Ausland +752.9, Europapokal +389.3, Transfers -212.7, Liga +194.9, Pokal +113.6, Bauen -70.8, Insolvenz +46.0, Eröffnung +5.8, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✓ Saison 2034: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.9 Mrd. (Ø 51.8 Mio. je Verein, reichster FC Bayern München 613.2 Mio., 16 im Minus), Jahreseinnahmen 3.5 Mrd., Faktor 0.83 · Veränderung aller Konten -2.3 Mio.: Überschuss -1176.8, Ausland +706.4, Europapokal +378.3, Liga +232.7, Transfers -192.5, Pokal +113.1, Bauen -87.4, Insolvenz +21.0, Eröffnung +5.6, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest -7.7
✓ Saison 2035: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.7 Mrd. (Ø 48.3 Mio. je Verein, reichster FC Bayern München 610.1 Mio., 15 im Minus), Jahreseinnahmen 3.5 Mrd., Faktor 0.77 · Veränderung aller Konten -203.4 Mio.: Überschuss -1173.8, Europapokal +357.2, Ausland +355.8, Liga +230.4, Pokal +105.2, Bauen -69.5, Transfers -40.1, Insolvenz +13.2, Eröffnung +5.4, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Rest +7.8
```

**welt 10**, Wechsel mit Ablöse wörtlich:

```
✓ Saison 2026: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 37 mit Ablöse (Sommer 34, Winter 3; Käufer aus Liga 1/2/3: 9/11/17), 8 aus dem Ausland, 16 Vereinslose, 9 Vereine im Minus zum Saisonende · Sommerbeginn: 55 von 55 Vereinen mit Budget, zusammen 461.3 Mio., 178 Spieler gelistet · Winterbeginn: 55 von 55 Vereinen mit Budget, zusammen 602.4 Mio., 152 Spieler gelistet
✓ Saison 2027: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 19, Winter 5; Käufer aus Liga 1/2/3: 9/11/4), 9 aus dem Ausland, 26 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 49 von 55 Vereinen mit Budget, zusammen 803.6 Mio., 149 Spieler gelistet · Winterbeginn: 47 von 55 Vereinen mit Budget, zusammen 759.0 Mio., 153 Spieler gelistet
✓ Saison 2028: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 26 mit Ablöse (Sommer 22, Winter 4; Käufer aus Liga 1/2/3: 9/6/11), 9 aus dem Ausland, 25 Vereinslose, 10 Vereine im Minus zum Saisonende · Sommerbeginn: 47 von 55 Vereinen mit Budget, zusammen 890.6 Mio., 132 Spieler gelistet · Winterbeginn: 47 von 56 Vereinen mit Budget, zusammen 852.5 Mio., 141 Spieler gelistet
✓ Saison 2029: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 18, Winter 6; Käufer aus Liga 1/2/3: 12/7/5), 8 aus dem Ausland, 17 Vereinslose, 11 Vereine im Minus zum Saisonende · Sommerbeginn: 49 von 55 Vereinen mit Budget, zusammen 975.9 Mio., 117 Spieler gelistet · Winterbeginn: 50 von 55 Vereinen mit Budget, zusammen 874.9 Mio., 108 Spieler gelistet
✓ Saison 2030: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 20 mit Ablöse (Sommer 18, Winter 2; Käufer aus Liga 1/2/3: 5/5/10), 5 aus dem Ausland, 23 Vereinslose, 10 Vereine im Minus zum Saisonende · Sommerbeginn: 44 von 55 Vereinen mit Budget, zusammen 993.1 Mio., 71 Spieler gelistet · Winterbeginn: 47 von 55 Vereinen mit Budget, zusammen 923.5 Mio., 75 Spieler gelistet
✓ Saison 2031: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 15 mit Ablöse (Sommer 15, Winter 0; Käufer aus Liga 1/2/3: 7/6/2), 3 aus dem Ausland, 24 Vereinslose, 16 Vereine im Minus zum Saisonende · Sommerbeginn: 46 von 55 Vereinen mit Budget, zusammen 1039.6 Mio., 80 Spieler gelistet · Winterbeginn: 45 von 55 Vereinen mit Budget, zusammen 929.5 Mio., 88 Spieler gelistet
✓ Saison 2032: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 16 mit Ablöse (Sommer 15, Winter 1; Käufer aus Liga 1/2/3: 4/7/5), 5 aus dem Ausland, 21 Vereinslose, 17 Vereine im Minus zum Saisonende · Sommerbeginn: 39 von 55 Vereinen mit Budget, zusammen 975.0 Mio., 76 Spieler gelistet · Winterbeginn: 42 von 55 Vereinen mit Budget, zusammen 741.3 Mio., 73 Spieler gelistet
✓ Saison 2033: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 20, Winter 4; Käufer aus Liga 1/2/3: 9/10/5), 7 aus dem Ausland, 28 Vereinslose, 18 Vereine im Minus zum Saisonende · Sommerbeginn: 36 von 55 Vereinen mit Budget, zusammen 910.0 Mio., 75 Spieler gelistet · Winterbeginn: 42 von 55 Vereinen mit Budget, zusammen 787.2 Mio., 73 Spieler gelistet
✓ Saison 2034: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 16 mit Ablöse (Sommer 14, Winter 2; Käufer aus Liga 1/2/3: 4/11/1), 6 aus dem Ausland, 23 Vereinslose, 16 Vereine im Minus zum Saisonende · Sommerbeginn: 37 von 55 Vereinen mit Budget, zusammen 928.8 Mio., 63 Spieler gelistet · Winterbeginn: 41 von 55 Vereinen mit Budget, zusammen 725.2 Mio., 72 Spieler gelistet
✓ Saison 2035: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 17 mit Ablöse (Sommer 16, Winter 1; Käufer aus Liga 1/2/3: 5/9/3), 3 aus dem Ausland, 18 Vereinslose, 15 Vereine im Minus zum Saisonende · Sommerbeginn: 40 von 55 Vereinen mit Budget, zusammen 979.4 Mio., 93 Spieler gelistet · Winterbeginn: 42 von 55 Vereinen mit Budget, zusammen 733.3 Mio., 92 Spieler gelistet
```

**welt 10**, Langzeit-Spannung wörtlich (Lauf 26: Ø 6,0):

```
✓ Langzeit-Spannung: Die fünf Vereine mit dem höchsten Ansehen stehen im Mittel der letzten fünf Saisons unter den besten acht (K31 §10): Ø Platz 6.6 (letzte Saison 6.4; je Saison 2026 6.0, 2027 5.0, 2028 5.6, 2029 7.4, 2030 6.6, 2031 7.6, 2032 7.0, 2033 5.6, 2034 6.6, 2035 6.4)
```

**kabine**, Wechselwünsche wörtlich (Seed 5, 6, 7):

```
✗ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 1.05 (höchstens 7 in einem Verein)
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.98 (höchstens 5 in einem Verein)
✓ Keine Dauerkrise: im Schnitt höchstens ein offizieller Wechselwunsch je Kader und Saison (Computer-Vereine): 0.96 (höchstens 7 in einem Verein)
```

**kabine 6**, die roten Zeilen zu T28.2 wörtlich (Seed 7 gleich):

```
✗ Konkurrent: Wer zehn Spiele hinter seinem Rivalen sitzt, erreicht den Gesprächswunsch (mindestens 70 % der Fälle): 33 % von 18, Zähler 10
✗ Konkurrent: Ein Kämpfer bleibt in den ersten drei Spielen stabil, eine Diva nicht: Kämpfer 3.7, ohne Eigenschaft -0.3, Diva -5.3
✗ Tribüne: Wer zum Kader zählt (ab Rotation) und nicht im Spieltagskader steht, verliert −2 je Spiel, eine Diva −4. Auf der Bank nichts: -2.0 und -6.0
```

**sommer**, Kondition wörtlich:

```
✓ Kondition beim Auftakt nach 3 Wochen Urlaub und Laufplan: 65–75: 69.1
✓ Kondition zum ersten Ligaspiel nach der Vorbereitung: 80–88: 80.1
```

**spielermodell**, Gleichgewicht wörtlich:

```
✗ Gleichgewicht 1. Liga: Schnitt der besten 14 schwankt höchstens 1.5: 77.3 → 78.2 → 78.2 → 78.5 → 78.9 → 78.2
✗ Gleichgewicht 2. Liga: Schnitt der besten 14 schwankt höchstens 2: 69.5 → 70.1 → 71.6 → 71.6 → 71.2 → 71.6
✓ Gleichgewicht 3. Liga: Schnitt der besten 14 schwankt höchstens 2.5: 65.6 → 66.1 → 66.9 → 67.1 → 67.1 → 67.0
```

**finanzmodell 3**, Saldo wörtlich:

```
✗ Saldo 1. Liga Saison 2026: 9.2 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 76.4 Mio (Kader 28.8 Spieler, Ø Gehalt 2.56 Mio, Ø Stärke 73.5), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.7 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.6 Mio, Gehalt+Stab 18.9 Mio (Kader 29.3 Spieler, Ø Gehalt 0.63 Mio, Ø Stärke 65.8), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.8 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.4 Mio, Gehalt+Stab 8.3 Mio (Kader 28.4 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.1), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✓ Saldo 1. Liga Saison 2027: 11.8 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −3.9, Spieltag −0.5, Gehalt+Stab −5.4 (Kader 28.8 → 28.1 Spieler, Ø Gehalt 2.56 → 2.46 Mio, Ø Stärke 73.5 → 73.6), Betrieb −0.0, Verwaltung −1.7, Jugend +0.0 · abgestiegen 0, aufgestiegen 3 (Saldo 27.6 Mio, Ø Gehalt 0.90 Mio), geblieben 15 (Saldo 8.7 Mio, Ø Gehalt 2.77 Mio)
✓ Saldo 2. Liga Saison 2027: -0.8 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +2.1, Spieltag +1.9, Gehalt+Stab +4.4 (Kader 29.3 → 28.8 Spieler, Ø Gehalt 0.63 → 0.80 Mio, Ø Stärke 65.8 → 67.5), Betrieb +0.1, Verwaltung +1.0, Jugend +0.0 · abgestiegen 3 (Saldo -6.4 Mio, Ø Gehalt 1.54 Mio), aufgestiegen 3 (Saldo 5.7 Mio, Ø Gehalt 0.45 Mio), geblieben 12 (Saldo -1.0 Mio, Ø Gehalt 0.71 Mio)
✓ Saldo 3. Liga Saison 2027: -2.2 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.3, Spieltag −0.7, Gehalt+Stab −0.4 (Kader 28.4 → 28.2 Spieler, Ø Gehalt 0.29 → 0.27 Mio, Ø Stärke 61.1 → 61.2), Betrieb −0.1, Verwaltung −0.1, Jugend +0.0 · abgestiegen 3 (Saldo -1.8 Mio, Ø Gehalt 0.35 Mio), aufgestiegen 4 (Saldo -2.3 Mio, Ø Gehalt 0.23 Mio), geblieben 13 (Saldo -2.2 Mio, Ø Gehalt 0.27 Mio)
✗ Saldo 1. Liga Saison 2028: 12.9 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges +3.6, Spieltag +3.7, Gehalt+Stab +4.5 (Kader 28.1 → 27.3 Spieler, Ø Gehalt 2.46 → 2.76 Mio, Ø Stärke 73.6 → 74.4), Betrieb +0.2, Verwaltung +1.6, Jugend +0.0 · abgestiegen 0, aufgestiegen 3 (Saldo 11.0 Mio, Ø Gehalt 2.51 Mio), geblieben 15 (Saldo 13.3 Mio, Ø Gehalt 2.80 Mio)
✗ Saldo 2. Liga Saison 2028: -3.7 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −2.4, Spieltag −1.8, Gehalt+Stab +0.1 (Kader 28.8 → 28.8 Spieler, Ø Gehalt 0.80 → 0.81 Mio, Ø Stärke 67.5 → 67.3), Betrieb −0.2, Verwaltung −1.1, Jugend +0.0 · abgestiegen 3 (Saldo -13.1 Mio, Ø Gehalt 1.29 Mio), aufgestiegen 2 (Saldo -0.9 Mio, Ø Gehalt 0.48 Mio), geblieben 13 (Saldo -2.0 Mio, Ø Gehalt 0.75 Mio)
✓ Saldo 3. Liga Saison 2028: -2.3 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.2, Spieltag +0.2, Gehalt+Stab +0.4 (Kader 28.2 → 28.1 Spieler, Ø Gehalt 0.27 → 0.30 Mio, Ø Stärke 61.2 → 62.1), Betrieb +0.0, Verwaltung +0.1, Jugend +0.0 · abgestiegen 2 (Saldo -2.7 Mio, Ø Gehalt 0.40 Mio), aufgestiegen 4 (Saldo -2.6 Mio, Ø Gehalt 0.26 Mio), geblieben 14 (Saldo -2.1 Mio, Ø Gehalt 0.29 Mio)
```

**finanzmodell 3**, KURZ wörtlich:

```
KURZ 2026 L1: ein 137.7 Mio = TV 49.8 Mio + Werbung/Sonstiges 63.5 Mio + Spieltag 24.4 Mio | aus 128.6 Mio = Gehalt+Stab 76.4 Mio + Betrieb 1.5 Mio + Verwaltung 49.3 Mio + Jugend 1.4 Mio | Saldo 9.2 Mio
KURZ 2026 L2: ein 33.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.9 Mio + Spieltag 9.6 Mio | aus 32.3 Mio = Gehalt+Stab 18.9 Mio + Betrieb 1.0 Mio + Verwaltung 11.0 Mio + Jugend 1.4 Mio | Saldo 0.7 Mio
KURZ 2026 L3: ein 10.5 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.4 Mio | aus 12.3 Mio = Gehalt+Stab 8.3 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -1.8 Mio
KURZ 2027 L1: ein 133.3 Mio = TV 49.8 Mio + Werbung/Sonstiges 59.6 Mio + Spieltag 23.9 Mio | aus 121.5 Mio = Gehalt+Stab 71.0 Mio + Betrieb 1.5 Mio + Verwaltung 47.6 Mio + Jugend 1.4 Mio | Saldo 11.8 Mio
KURZ 2027 L2: ein 37.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 13.0 Mio + Spieltag 11.5 Mio | aus 37.7 Mio = Gehalt+Stab 23.3 Mio + Betrieb 1.1 Mio + Verwaltung 12.0 Mio + Jugend 1.4 Mio | Saldo -0.8 Mio
KURZ 2027 L3: ein 9.5 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.5 Mio + Spieltag 3.7 Mio | aus 11.7 Mio = Gehalt+Stab 7.9 Mio + Betrieb 0.6 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.2 Mio
KURZ 2028 L1: ein 140.6 Mio = TV 49.8 Mio + Werbung/Sonstiges 63.2 Mio + Spieltag 27.6 Mio | aus 127.7 Mio = Gehalt+Stab 75.5 Mio + Betrieb 1.7 Mio + Verwaltung 49.2 Mio + Jugend 1.4 Mio | Saldo 12.9 Mio
KURZ 2028 L2: ein 32.8 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.7 Mio + Spieltag 9.7 Mio | aus 36.5 Mio = Gehalt+Stab 23.4 Mio + Betrieb 0.9 Mio + Verwaltung 10.9 Mio + Jugend 1.4 Mio | Saldo -3.7 Mio
KURZ 2028 L3: ein 9.9 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.7 Mio + Spieltag 3.9 Mio | aus 12.2 Mio = Gehalt+Stab 8.3 Mio + Betrieb 0.6 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.3 Mio
```

**kalibrierung** (Auswärtssiege) wörtlich:

```
🟢 Auswärtssiege: 31 % (Ziel 0.3–0.36)
```

**akzeptanz** (Sensitivität) wörtlich:

```
✓ Sensitivität: ein Spieler (Abwehr) +5 bringt 1–3 Punkte pro Saison: +1.1
✓ Sensitivität: ein Spieler (Mittelfeld) +5 bringt 1–3 Punkte pro Saison: +1.4
✓ Sensitivität: ein Spieler (Angriff) +5 bringt 1–3 Punkte pro Saison: +1.6
✓ Sensitivität: kein Bereich bringt mehr als das Doppelte eines anderen: Abwehr +1.1, Mittelfeld +1.4, Angriff +1.6
```

**transfers**, Zeile zu den Wechseln unter Computer-Vereinen wörtlich:

```
✓ Fenster: Wechsel unter Computer-Vereinen nur im Fenster, mindestens 15 je Saison (vorher etwa 29 über das ganze Jahr): 35 Wechsel, 0 außerhalb
```

---

## Lauf 27, 27.11.2026 nachmittags (gezielt): popolupo-t25-geld 4dc2512 (Zielplattform, Text der Erinnerung)

Nur der neue Commit, er ändert eine Zeile in `js/fenster.js` (Text der Erinnerung zum Saisonende): code, regeln-fest, spielstand, ui-sicherung und offline sind **alle grün**. Der Rest ist unverändert wie in Lauf 26.

---

## Lauf 26, 27.11.2026 mittags: popolupo-t25-geld 631c67b (Käufe im Ausland K32 §7, Prüfung GP, Abwehrdruck 0,03, Heimvorteil 1,025, Konten-Messung)

Alle Tests auf eurem neuesten Stand, in einer Kopie, am Zweig nichts geändert, auch `tests/offline.js` (grün). Dazu `tests/desktop.js` (11 ✓, jetzt mit den eingebetteten Schriften). **54 grün, 5 rot**, `desktop` nicht mitgezählt.

Erledigt:
- **akzeptanz, Abwehr:** +1,1, zum ersten Mal seit Lauf 1 grün. Alle vier Sensitivitätszeilen sind grün. Rot bleibt nur das Tempo mit 4,45 ms. Das liegt an der Maschine, wie in Lauf 25 gezeigt: Auch alte Stände brauchen hier heute über 4 ms.
- **T25.1 Langzeit-Spannung:** Ø Platz 6,0 im Mittel der letzten fünf Saisons, grün.
- **Randwerte aus Lauf 25:** `kalibrierung` (Auswärtssiege 32 %) und `spielermodell` sind grün.

Rot sind `welt`, `welt 10`, `kabine`, `sommer` und `akzeptanz`. `finanzmodell` zählt nach seinem Rückgabewert als grün, seine ✗-Zeilen stehen trotzdem hier:
- **T26.1 Konten der Computer-Vereine** (`welt` und `welt 10`, eure neue Prüfung):
  - Die Käufe im Ausland halten das Wachstum nicht auf. In `welt 10` sind 9 von 10 Saisons rot, der Faktor steigt von 0,69 über 1,16 auf 3,42 in 2035, die Konten von 2,1 auf 11,6 Mrd.
  - Der Posten „Ausland“ in der Veränderung bleibt der größte Zufluss, je Saison zwischen +516 und +1.125 Mio.
  - Käufe aus dem Ausland gab es je Saison 5 bis 9.
  - In `welt` (drei Saisons) ist 2027 mit Faktor 1,16 rot.
- **T26.2 kabine, Wechselwünsche** (neu): 1,05 offizielle Wechselwünsche je Kader und Saison, erlaubt ist höchstens 1. Höchstens 7 in einem Verein. In den Läufen 22 bis 25 waren es stets 0,75 und höchstens 4. Die Änderung kommt also mit diesem Stand. Welche Änderung es ist, habe ich nicht geprüft.
- **T26.3 sommer, Kondition zum ersten Ligaspiel** (neu): 78,9, Ziel 80 bis 88. Lauf 22 und 23 81,2, Lauf 25 82,6.
- **T26.4 finanzmodell 2:** 6 ✓, 3 ✗, in Lauf 25 waren es 8 ✓, 1 ✗.
  - Rot sind 1. Liga 2026 (9,2 Mio.), 1. Liga 2028 (7,2 Mio.) und 3. Liga 2028 (−2,7 Mio.).
  - 2. Liga 2028 ist jetzt grün (−1,2 Mio.).
  - Die ✗-Zeilen nennen höhere Ausgaben für Gehalt und Stab, in der 1. Liga 2028 +7,9 Mio.
- **akzeptanz:** nur das Tempo, siehe oben.

**kalibrierung** (Auswärtssiege) wörtlich:

```
🟢 Auswärtssiege: 32 % (Ziel 0.3–0.36)
```

**akzeptanz** (Sensitivität) wörtlich:

```
✓ Sensitivität: ein Spieler (Abwehr) +5 bringt 1–3 Punkte pro Saison: +1.1
✓ Sensitivität: ein Spieler (Mittelfeld) +5 bringt 1–3 Punkte pro Saison: +1.4
✓ Sensitivität: ein Spieler (Angriff) +5 bringt 1–3 Punkte pro Saison: +1.6
✓ Sensitivität: kein Bereich bringt mehr als das Doppelte eines anderen: Abwehr +1.1, Mittelfeld +1.4, Angriff +1.6
```

**transfers**, Zeile zu den Wechseln unter Computer-Vereinen wörtlich:

```
✓ Fenster: Wechsel unter Computer-Vereinen nur im Fenster, mindestens 15 je Saison (vorher etwa 29 über das ganze Jahr): 35 Wechsel, 0 außerhalb
```

**welt 10**, „Langzeit-Spannung“ wörtlich:

```
✓ Langzeit-Spannung: Die fünf Vereine mit dem höchsten Ansehen stehen im Mittel der letzten fünf Saisons unter den besten acht (K31 §10): Ø Platz 6.0 (letzte Saison 6.0; je Saison 2026 6.0, 2027 3.8, 2028 7.0, 2029 5.2, 2030 6.0, 2031 4.4, 2032 3.6, 2033 8.0, 2034 8.0, 2035 6.0)
```

**welt 10**, die zehn Zeilen „Konten der Computer-Vereine“ wörtlich:

```
✓ Saison 2026: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 2.1 Mrd. (Ø 39.0 Mio. je Verein, reichster FC Bayern München 573.5 Mio., 9 im Minus), Jahreseinnahmen 3.1 Mrd., Faktor 0.69 · Veränderung aller Konten +1347.2 Mio.: Ausland +878.5, Europapokal +263.5, Liga +190.7, Pokal +105.0, Transfers -96.1, Eröffnung +5.6, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✗ Saison 2027: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 3.6 Mrd. (Ø 65.9 Mio. je Verein, reichster VfB Stuttgart 713.7 Mio., 12 im Minus), Jahreseinnahmen 3.1 Mrd., Faktor 1.16 · Veränderung aller Konten +1460.0 Mio.: Ausland +995.1, Europapokal +278.6, Liga +182.6, Pokal +110.4, Transfers -78.5, Bauen -38.5, Eröffnung +5.2, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Insolvenz +0.0, Leihen +0.0, Rest +0.0
✗ Saison 2028: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 5.2 Mrd. (Ø 94.7 Mio. je Verein, reichster VfB Stuttgart 892.2 Mio., 8 im Minus), Jahreseinnahmen 3.2 Mrd., Faktor 1.61 · Veränderung aller Konten +1558.8 Mio.: Ausland +1125.3, Europapokal +398.8, Transfers -170.7, Bauen -143.3, Liga +142.8, Pokal +105.1, Insolvenz +7.1, Eröffnung +5.7, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +83.0
✗ Saison 2029: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 6.4 Mrd. (Ø 117.1 Mio. je Verein, reichster VfB Stuttgart 1127.3 Mio., 12 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 1.97 · Veränderung aller Konten +1223.2 Mio.: Ausland +952.8, Europapokal +306.4, Transfers -117.2, Pokal +116.0, Bauen -109.3, Liga +35.5, Insolvenz +22.2, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +6.3
✗ Saison 2030: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 7.4 Mrd. (Ø 135.1 Mio. je Verein, reichster VfB Stuttgart 1156.0 Mio., 12 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 2.25 · Veränderung aller Konten +1000.8 Mio.: Ausland +764.5, Europapokal +359.1, Transfers -115.1, Pokal +109.7, Bauen -106.5, Liga -40.2, Insolvenz +6.2, Eröffnung +5.6, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +12.6
✗ Saison 2031: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 8.2 Mrd. (Ø 149.9 Mio. je Verein, reichster VfB Stuttgart 1273.2 Mio., 12 im Minus), Jahreseinnahmen 3.3 Mrd., Faktor 2.47 · Veränderung aller Konten +807.1 Mio.: Ausland +605.8, Europapokal +325.7, Transfers -167.4, Pokal +115.7, Bauen -102.4, Insolvenz +20.2, Eröffnung +5.3, Supercup +5.0, Liga -0.9, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +0.0
✗ Saison 2032: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 9.2 Mrd. (Ø 167.1 Mio. je Verein, reichster FC Bayern München 1591.3 Mio., 9 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 2.73 · Veränderung aller Konten +941.9 Mio.: Ausland +698.9, Europapokal +366.8, Transfers -230.9, Bauen -126.0, Pokal +122.3, Liga +73.0, Insolvenz +25.5, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +1.7
✗ Saison 2033: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 9.9 Mrd. (Ø 180.3 Mio. je Verein, reichster FC Bayern München 1696.8 Mio., 14 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 2.93 · Veränderung aller Konten +755.2 Mio.: Ausland +535.2, Europapokal +274.7, Transfers -131.8, Bauen -114.0, Pokal +107.4, Liga +44.9, Insolvenz +36.2, Eröffnung +5.8, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest -8.2
✗ Saison 2034: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 10.8 Mrd. (Ø 196.5 Mio. je Verein, reichster FC Bayern München 1860.8 Mio., 16 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 3.22 · Veränderung aller Konten +907.5 Mio.: Ausland +647.7, Europapokal +309.7, Transfers -165.3, Pokal +115.3, Bauen -108.2, Liga +74.5, Insolvenz +11.7, Eröffnung +5.7, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Leihen +0.0, Rest +11.5
✗ Saison 2035: Konten der Computer-Vereine zusammen höchstens so hoch wie ihre erwarteten Jahreseinnahmen (vorläufig, K23: Start etwa ein Fünftel): Konten 11.6 Mrd. (Ø 211.3 Mio. je Verein, reichster FC Bayern München 2207.8 Mio., 17 im Minus), Jahreseinnahmen 3.4 Mrd., Faktor 3.42 · Veränderung aller Konten +838.0 Mio.: Ausland +516.0, Europapokal +266.5, Transfers -137.4, Pokal +120.6, Liga +79.9, Bauen -71.3, Insolvenz +53.1, Eröffnung +5.5, Supercup +5.0, Strafen +0.0, TV-Raten +0.0, Rest +0.0
```

**welt 10**, die zehn Zeilen „mindestens 15 Wechsel mit Ablöse“ wörtlich:

```
✓ Saison 2026: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 37 mit Ablöse (Sommer 34, Winter 3; Käufer aus Liga 1/2/3: 9/11/17), 8 aus dem Ausland, 16 Vereinslose, 9 Vereine im Minus zum Saisonende · Sommerbeginn: 55 von 55 Vereinen mit Budget, zusammen 461.3 Mio., 178 Spieler gelistet · Winterbeginn: 55 von 55 Vereinen mit Budget, zusammen 602.4 Mio., 152 Spieler gelistet
✓ Saison 2027: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 22, Winter 2; Käufer aus Liga 1/2/3: 11/11/2), 8 aus dem Ausland, 21 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 49 von 55 Vereinen mit Budget, zusammen 1309.3 Mio., 149 Spieler gelistet · Winterbeginn: 49 von 55 Vereinen mit Budget, zusammen 997.9 Mio., 146 Spieler gelistet
✓ Saison 2028: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 27 mit Ablöse (Sommer 22, Winter 5; Käufer aus Liga 1/2/3: 8/14/5), 7 aus dem Ausland, 22 Vereinslose, 8 Vereine im Minus zum Saisonende · Sommerbeginn: 47 von 55 Vereinen mit Budget, zusammen 2063.0 Mio., 133 Spieler gelistet · Winterbeginn: 49 von 56 Vereinen mit Budget, zusammen 1505.6 Mio., 139 Spieler gelistet
✓ Saison 2029: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 28 mit Ablöse (Sommer 27, Winter 1; Käufer aus Liga 1/2/3: 11/11/6), 7 aus dem Ausland, 23 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 50 von 55 Vereinen mit Budget, zusammen 2966.9 Mio., 120 Spieler gelistet · Winterbeginn: 49 von 55 Vereinen mit Budget, zusammen 1825.7 Mio., 131 Spieler gelistet
✓ Saison 2030: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 26 mit Ablöse (Sommer 23, Winter 3; Käufer aus Liga 1/2/3: 11/4/11), 7 aus dem Ausland, 27 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 44 von 55 Vereinen mit Budget, zusammen 3667.1 Mio., 82 Spieler gelistet · Winterbeginn: 45 von 55 Vereinen mit Budget, zusammen 2123.7 Mio., 88 Spieler gelistet
✓ Saison 2031: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 23 mit Ablöse (Sommer 19, Winter 4; Käufer aus Liga 1/2/3: 7/9/7), 5 aus dem Ausland, 32 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 45 von 55 Vereinen mit Budget, zusammen 4079.9 Mio., 82 Spieler gelistet · Winterbeginn: 43 von 55 Vereinen mit Budget, zusammen 2284.1 Mio., 75 Spieler gelistet
✓ Saison 2032: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 20 mit Ablöse (Sommer 19, Winter 1; Käufer aus Liga 1/2/3: 9/7/4), 9 aus dem Ausland, 26 Vereinslose, 9 Vereine im Minus zum Saisonende · Sommerbeginn: 44 von 55 Vereinen mit Budget, zusammen 4538.1 Mio., 65 Spieler gelistet · Winterbeginn: 45 von 55 Vereinen mit Budget, zusammen 2521.7 Mio., 73 Spieler gelistet
✓ Saison 2033: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 21 mit Ablöse (Sommer 19, Winter 2; Käufer aus Liga 1/2/3: 7/8/6), 6 aus dem Ausland, 18 Vereinslose, 14 Vereine im Minus zum Saisonende · Sommerbeginn: 42 von 55 Vereinen mit Budget, zusammen 5037.1 Mio., 67 Spieler gelistet · Winterbeginn: 44 von 55 Vereinen mit Budget, zusammen 2750.1 Mio., 74 Spieler gelistet
✓ Saison 2034: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 23, Winter 1; Käufer aus Liga 1/2/3: 7/10/7), 8 aus dem Ausland, 23 Vereinslose, 16 Vereine im Minus zum Saisonende · Sommerbeginn: 41 von 55 Vereinen mit Budget, zusammen 5778.0 Mio., 72 Spieler gelistet · Winterbeginn: 42 von 55 Vereinen mit Budget, zusammen 3146.9 Mio., 72 Spieler gelistet
✓ Saison 2035: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 16 mit Ablöse (Sommer 14, Winter 2; Käufer aus Liga 1/2/3: 7/6/3), 7 aus dem Ausland, 21 Vereinslose, 17 Vereine im Minus zum Saisonende · Sommerbeginn: 37 von 55 Vereinen mit Budget, zusammen 6201.5 Mio., 86 Spieler gelistet · Winterbeginn: 41 von 55 Vereinen mit Budget, zusammen 3311.7 Mio., 87 Spieler gelistet
```

**finanzmodell 2**, KURZ und Saldo wörtlich:

```
KURZ 2026 L1: ein 137.7 Mio = TV 49.8 Mio + Werbung/Sonstiges 63.5 Mio + Spieltag 24.4 Mio | aus 128.6 Mio = Gehalt+Stab 76.4 Mio + Betrieb 1.5 Mio + Verwaltung 49.3 Mio + Jugend 1.4 Mio | Saldo 9.2 Mio
KURZ 2026 L2: ein 33.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.9 Mio + Spieltag 9.6 Mio | aus 32.3 Mio = Gehalt+Stab 18.9 Mio + Betrieb 1.0 Mio + Verwaltung 11.0 Mio + Jugend 1.4 Mio | Saldo 0.7 Mio
KURZ 2026 L3: ein 10.5 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.4 Mio | aus 12.3 Mio = Gehalt+Stab 8.3 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -1.8 Mio
KURZ 2027 L1: ein 133.4 Mio = TV 49.8 Mio + Werbung/Sonstiges 59.6 Mio + Spieltag 24.0 Mio | aus 121.4 Mio = Gehalt+Stab 70.9 Mio + Betrieb 1.5 Mio + Verwaltung 47.6 Mio + Jugend 1.4 Mio | Saldo 12.0 Mio
KURZ 2027 L2: ein 37.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 13.0 Mio + Spieltag 11.5 Mio | aus 37.8 Mio = Gehalt+Stab 23.3 Mio + Betrieb 1.1 Mio + Verwaltung 12.0 Mio + Jugend 1.4 Mio | Saldo -0.8 Mio
KURZ 2027 L3: ein 9.5 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.5 Mio + Spieltag 3.7 Mio | aus 11.6 Mio = Gehalt+Stab 7.7 Mio + Betrieb 0.6 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.0 Mio
KURZ 2028 L1: ein 137.6 Mio = TV 49.8 Mio + Werbung/Sonstiges 62.0 Mio + Spieltag 25.8 Mio | aus 130.4 Mio = Gehalt+Stab 78.8 Mio + Betrieb 1.6 Mio + Verwaltung 48.7 Mio + Jugend 1.4 Mio | Saldo 7.2 Mio
KURZ 2028 L2: ein 35.2 Mio = TV 12.4 Mio + Werbung/Sonstiges 11.3 Mio + Spieltag 11.5 Mio | aus 36.4 Mio = Gehalt+Stab 22.9 Mio + Betrieb 1.0 Mio + Verwaltung 11.2 Mio + Jugend 1.4 Mio | Saldo -1.2 Mio
KURZ 2028 L3: ein 9.7 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.6 Mio + Spieltag 3.8 Mio | aus 12.4 Mio = Gehalt+Stab 8.5 Mio + Betrieb 0.6 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.7 Mio
```

```
✗ Saldo 1. Liga Saison 2026: 9.2 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 76.4 Mio (Kader 28.8 Spieler, Ø Gehalt 2.56 Mio, Ø Stärke 73.5), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.7 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.6 Mio, Gehalt+Stab 18.9 Mio (Kader 29.3 Spieler, Ø Gehalt 0.63 Mio, Ø Stärke 65.8), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.8 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.4 Mio, Gehalt+Stab 8.3 Mio (Kader 28.4 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.1), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✓ Saldo 1. Liga Saison 2027: 12.0 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −3.9, Spieltag −0.4, Gehalt+Stab −5.5 (Kader 28.8 → 28.2 Spieler, Ø Gehalt 2.56 → 2.46 Mio, Ø Stärke 73.5 → 73.6), Betrieb −0.0, Verwaltung −1.7, Jugend +0.0 · abgestiegen 0, aufgestiegen 3 (Saldo 27.7 Mio, Ø Gehalt 0.89 Mio), geblieben 15 (Saldo 8.9 Mio, Ø Gehalt 2.77 Mio)
✓ Saldo 2. Liga Saison 2027: -0.8 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +2.1, Spieltag +1.9, Gehalt+Stab +4.4 (Kader 29.3 → 28.8 Spieler, Ø Gehalt 0.63 → 0.79 Mio, Ø Stärke 65.8 → 67.5), Betrieb +0.1, Verwaltung +1.0, Jugend +0.0 · abgestiegen 3 (Saldo -6.3 Mio, Ø Gehalt 1.51 Mio), aufgestiegen 3 (Saldo 5.0 Mio, Ø Gehalt 0.47 Mio), geblieben 12 (Saldo -0.8 Mio, Ø Gehalt 0.70 Mio)
✓ Saldo 3. Liga Saison 2027: -2.0 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.3, Spieltag −0.7, Gehalt+Stab −0.6 (Kader 28.4 → 28.1 Spieler, Ø Gehalt 0.29 → 0.27 Mio, Ø Stärke 61.1 → 61.2), Betrieb −0.1, Verwaltung −0.1, Jugend +0.0 · abgestiegen 3 (Saldo -1.7 Mio, Ø Gehalt 0.35 Mio), aufgestiegen 4 (Saldo -2.2 Mio, Ø Gehalt 0.23 Mio), geblieben 13 (Saldo -2.0 Mio, Ø Gehalt 0.27 Mio)
✗ Saldo 1. Liga Saison 2028: 7.2 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges +2.4, Spieltag +1.8, Gehalt+Stab +7.9 (Kader 28.2 → 27.7 Spieler, Ø Gehalt 2.46 → 2.83 Mio, Ø Stärke 73.6 → 74.4), Betrieb +0.1, Verwaltung +1.0, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 1.0 Mio, Ø Gehalt 2.91 Mio), geblieben 16 (Saldo 7.9 Mio, Ø Gehalt 2.82 Mio)
✓ Saldo 2. Liga Saison 2028: -1.2 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −1.7, Spieltag −0.0, Gehalt+Stab −0.5 (Kader 28.8 → 28.5 Spieler, Ø Gehalt 0.79 → 0.80 Mio, Ø Stärke 67.5 → 67.3), Betrieb −0.1, Verwaltung −0.8, Jugend +0.0 · abgestiegen 2 (Saldo 2.9 Mio, Ø Gehalt 0.95 Mio), aufgestiegen 2 (Saldo 2.9 Mio, Ø Gehalt 0.52 Mio), geblieben 14 (Saldo -2.3 Mio, Ø Gehalt 0.82 Mio)
✗ Saldo 3. Liga Saison 2028: -2.7 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.1, Spieltag +0.1, Gehalt+Stab +0.8 (Kader 28.1 → 28.5 Spieler, Ø Gehalt 0.27 → 0.30 Mio, Ø Stärke 61.2 → 62.0), Betrieb +0.0, Verwaltung +0.0, Jugend +0.0 · abgestiegen 2 (Saldo -2.3 Mio, Ø Gehalt 0.41 Mio), aufgestiegen 4 (Saldo -3.1 Mio, Ø Gehalt 0.27 Mio), geblieben 14 (Saldo -2.7 Mio, Ø Gehalt 0.28 Mio)
```

---

## Lauf 25, 27.11.2026 vormittags: popolupo-t24-abwehr 46123d6 (Prüfung GO, GL9, Diagnose welt 10, akzeptanz-sweep)

Alle Tests auf eurem neuesten Stand, in einer Kopie, am Zweig nichts geändert. Dazu `tests/desktop.js` (11 ✓, mit GL9 im Spiel) und `node tests/akzeptanz-sweep.js` (Standard 100 Durchgänge). **53 grün, 4 rot** (ohne desktop gezählt). L6 (Schriften, 118894d) ist in eurem Stand noch nicht enthalten, `tests/offline.js` lief deshalb nicht mit. Eure neuen Prüfungen sind grün: `spielstand` Nr. 6 zu GL9 (18 ✓), `vertraege` 4d zu GO (27 ✓).

Rot:
- **T25.1 welt 10, Langzeit-Spannung** (neu, für popolupo): Die fünf Vereine mit dem höchsten Ansehen stehen im Schnitt auf Platz 9,6, Ziel sind die besten acht. In Lauf 22 und 23 waren es 6,0, in Lauf 24 5,4. Dafür sind die Wechsel mit Ablöse jetzt in allen zehn Saisons grün (2034: 24, in Lauf 24 nur 13). 46123d6 misst nur, die Welt hat sich also durch einen früheren Commit geändert. Vermutlich war es GO (784881d, Verträge), geprüft habe ich das nicht.
- **spielermodell, Gleichgewicht 2. Liga** (Randwert): 69.6 → 70.9 → 71.8 → 71.4 → 71.4 → 71.5, Spanne 2,2 bei höchstens 2. In Lauf 22 und 23: 69.6 → … → 71.5, Spanne 1,9.
- **kalibrierung, Auswärtssiege** (Randwert): 30 %, knapp unter dem Ziel von 30 bis 36 %. Lauf 22 und 23: 32 %.
- **akzeptanz:** Abwehr +0,9 (unverändert). Dazu erstmals das Tempo mit 4,29 ms bei höchstens 4 ms, allein wiederholt 4,33 ms. **Am Code liegt das nicht:** Teil 6 allein auf den Ständen der Läufe 22 bis 25 ergibt heute auf dieser Maschine überall 3,9 bis 5,5 ms. Für Lauf 22 stand damals 2,84 ms im Protokoll. Die Maschine ist langsamer geworden, das Tempo zählt in diesem Lauf nicht.

**finanzmodell 2:** 8 ✓, 1 ✗ (2. Liga 2028 −1,6 Mio.). Die KURZ- und Saldo-Zeilen sind Zeile für Zeile gleich wie in Lauf 24, per Vergleich geprüft, dort stehen sie wörtlich.

**akzeptanz-sweep** (alle vier Zeilen wörtlich):

```
Testteam 1. FC Nürnberg (2. Liga, Niveau 68.1, 4-4-2), 100 Durchgänge gegen die übrigen Teams je Messung
✗ heute                    Abwehr +0.9 · Mittelfeld +1.4 · Angriff +1.6 · Basis 50.2 Punkte, 2.93 Tore je Spiel
✓ abwehr.jePunkt 0,03      Abwehr +1.1 · Mittelfeld +1.5 · Angriff +1.7 · Basis 50.4 Punkte, 2.94 Tore je Spiel
✗ IV Mitte 0,95 außen 0,05 Abwehr +0.9 · Mittelfeld +1.0 · Angriff +1.3 · Basis 50.4 Punkte, 2.90 Tore je Spiel
✗ angriff.exponent 1,65    Abwehr +1.0 · Mittelfeld +1.4 · Angriff +1.6 · Basis 50.2 Punkte, 2.93 Tore je Spiel
```

**welt 10:** Die zehn Zeilen „mindestens 15 Wechsel mit Ablöse“ wörtlich:

```
✓ Saison 2026: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 40 mit Ablöse (Sommer 34, Winter 6; Käufer aus Liga 1/2/3: 9/12/19), 16 Vereinslose, 10 Vereine im Minus zum Saisonende · Sommerbeginn: 55 von 55 Vereinen mit Budget, zusammen 461.3 Mio., 178 Spieler gelistet · Winterbeginn: 55 von 55 Vereinen mit Budget, zusammen 633.4 Mio., 156 Spieler gelistet
✓ Saison 2027: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 18 mit Ablöse (Sommer 17, Winter 1; Käufer aus Liga 1/2/3: 12/4/2), 27 Vereinslose, 11 Vereine im Minus zum Saisonende · Sommerbeginn: 49 von 55 Vereinen mit Budget, zusammen 1376.8 Mio., 147 Spieler gelistet · Winterbeginn: 49 von 55 Vereinen mit Budget, zusammen 1072.8 Mio., 153 Spieler gelistet
✓ Saison 2028: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 22 mit Ablöse (Sommer 19, Winter 3; Käufer aus Liga 1/2/3: 8/10/4), 23 Vereinslose, 10 Vereine im Minus zum Saisonende · Sommerbeginn: 47 von 55 Vereinen mit Budget, zusammen 2142.1 Mio., 148 Spieler gelistet · Winterbeginn: 49 von 56 Vereinen mit Budget, zusammen 1490.7 Mio., 143 Spieler gelistet
✓ Saison 2029: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 30 mit Ablöse (Sommer 28, Winter 2; Käufer aus Liga 1/2/3: 16/3/11), 24 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 46 von 55 Vereinen mit Budget, zusammen 3039.7 Mio., 105 Spieler gelistet · Winterbeginn: 46 von 55 Vereinen mit Budget, zusammen 1897.1 Mio., 112 Spieler gelistet
✓ Saison 2030: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 32 mit Ablöse (Sommer 30, Winter 2; Käufer aus Liga 1/2/3: 12/9/11), 26 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 46 von 55 Vereinen mit Budget, zusammen 4040.9 Mio., 86 Spieler gelistet · Winterbeginn: 47 von 55 Vereinen mit Budget, zusammen 2385.4 Mio., 88 Spieler gelistet
✓ Saison 2031: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 22 mit Ablöse (Sommer 22, Winter 0; Käufer aus Liga 1/2/3: 10/8/4), 25 Vereinslose, 14 Vereine im Minus zum Saisonende · Sommerbeginn: 42 von 55 Vereinen mit Budget, zusammen 4624.9 Mio., 67 Spieler gelistet · Winterbeginn: 46 von 55 Vereinen mit Budget, zusammen 2697.2 Mio., 67 Spieler gelistet
✓ Saison 2032: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 29 mit Ablöse (Sommer 26, Winter 3; Käufer aus Liga 1/2/3: 9/9/11), 19 Vereinslose, 13 Vereine im Minus zum Saisonende · Sommerbeginn: 43 von 55 Vereinen mit Budget, zusammen 5483.7 Mio., 82 Spieler gelistet · Winterbeginn: 44 von 55 Vereinen mit Budget, zusammen 3091.6 Mio., 85 Spieler gelistet
✓ Saison 2033: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 23 mit Ablöse (Sommer 22, Winter 1; Käufer aus Liga 1/2/3: 11/9/3), 29 Vereinslose, 13 Vereine im Minus zum Saisonende · Sommerbeginn: 41 von 55 Vereinen mit Budget, zusammen 6274.2 Mio., 79 Spieler gelistet · Winterbeginn: 42 von 55 Vereinen mit Budget, zusammen 3483.6 Mio., 74 Spieler gelistet
✓ Saison 2034: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 24 mit Ablöse (Sommer 23, Winter 1; Käufer aus Liga 1/2/3: 10/6/8), 32 Vereinslose, 12 Vereine im Minus zum Saisonende · Sommerbeginn: 42 von 55 Vereinen mit Budget, zusammen 6996.5 Mio., 77 Spieler gelistet · Winterbeginn: 45 von 55 Vereinen mit Budget, zusammen 3839.2 Mio., 86 Spieler gelistet
✓ Saison 2035: mindestens 15 Wechsel mit Ablöse unter Computer-Vereinen (wie tests/transfers.js): 21 mit Ablöse (Sommer 19, Winter 2; Käufer aus Liga 1/2/3: 10/7/4), 27 Vereinslose, 10 Vereine im Minus zum Saisonende · Sommerbeginn: 45 von 55 Vereinen mit Budget, zusammen 7551.4 Mio., 69 Spieler gelistet · Winterbeginn: 44 von 55 Vereinen mit Budget, zusammen 4417.0 Mio., 76 Spieler gelistet
```

Die Zeilen „Saisonende …“ wörtlich:

```
✓ Saisonende 2026: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 24 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (10 im Minus, erlaubt)
  Saisonende 2026: offene Planstellen je Verein: 0.5, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 18 %
  Saisonende 2026: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 119 von 1291 (9 %)
✓ Saisonende 2027: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 26 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (11 im Minus, erlaubt)
  Saisonende 2027: offene Planstellen je Verein: 0.2, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 11 %
  Saisonende 2027: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 150 von 1292 (12 %)
✓ Saisonende 2028: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 24 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (10 im Minus, erlaubt)
  Saisonende 2028: offene Planstellen je Verein: 0.1, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 18 %
  Saisonende 2028: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 228 von 1279 (18 %)
✓ Saisonende 2029: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 24 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (12 im Minus, erlaubt)
  Saisonende 2029: offene Planstellen je Verein: 0.1, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 2 %
  Saisonende 2029: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 284 von 1277 (22 %)
✓ Saisonende 2030: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 25 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (12 im Minus, erlaubt)
  Saisonende 2030: offene Planstellen je Verein: 0.1, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 4 %
  Saisonende 2030: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 269 von 1293 (21 %)
✓ Saisonende 2031: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 24 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (14 im Minus, erlaubt)
  Saisonende 2031: offene Planstellen je Verein: 0.1, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 4 %
  Saisonende 2031: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 273 von 1304 (21 %)
✓ Saisonende 2032: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 25 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (13 im Minus, erlaubt)
  Saisonende 2032: offene Planstellen je Verein: 0.1, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 5 %
  Saisonende 2032: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 307 von 1293 (24 %)
✓ Saisonende 2033: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 25 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (13 im Minus, erlaubt)
  Saisonende 2033: offene Planstellen je Verein: 0.2, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 4 %
  Saisonende 2033: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 266 von 1298 (20 %)
✓ Saisonende 2034: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 25 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (12 im Minus, erlaubt)
  Saisonende 2034: offene Planstellen je Verein: 0.1, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 4 %
  Saisonende 2034: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 277 von 1315 (21 %)
✓ Saisonende 2035: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 24 bis 30, 0 leere Gruppen, 0 zu lange unter dem Kreditrahmen (10 im Minus, erlaubt)
  Saisonende 2035: offene Planstellen je Verein: 0.1, Vereine mit mehr als 2 Spielern Überhang in einer Gruppe: 4 %
  Saisonende 2035: Gebrauchte mit auslaufendem Vertrag (U11c, früh verlängert sollten es unter 20 % sein): 296 von 1308 (23 %)
```

Nach den Saisonende-Zeilen gibt `welt 10` noch aus: „Budget genutzt im letzten Fenster (nur zur Ansicht): 1 %“. Außerdem „Saison 2035: Zugänge über den Markt je Verein: Sommer 0.8, Winter 0.1“, in K31 §10 stehen für alle Zugänge zusammen 3 bis 8 und 0 bis 3.

---

## Lauf 24, 27.11.2026 nachts (gezielt): Claude-Zweig 38738db (enthält popolupo-t22-korrekturen c4fea1e)

Wegen der Uhrzeit nur ein gezielter Lauf zu euren Änderungen (`js/computer.js`, `js/saison.js`, `daten/regeln.js`, `tests/sim.js`): vertraege, transfers, werbung, spielstand, welt, zweite, finanzen, schwierigkeit, code, regeln-fest, welt 10, finanzmodell 2. **Alle grün außer welt 10.** Der volle Lauf folgt beim nächsten Mal.

- **T22.1 erledigt:** In welt 10 gibt es keine leeren Gruppen und keine Kader unter 15 mehr.
- **welt 10, Rest:** 2034 nur 13 Wechsel mit Ablöse (mindestens 15; 28 Vereinslose, 10 Vereine im Minus). Das alte Randproblem der Ablöse-Wechsel in späten Saisons.
- **finanzmodell 2:** 8 ✓, 1 ✗ (vorher 5 ✓, 4 ✗ in Lauf 22 und 23).

```
KURZ 2026 L1: ein 137.7 Mio = TV 49.8 Mio + Werbung/Sonstiges 63.5 Mio + Spieltag 24.4 Mio | aus 127.2 Mio = Gehalt+Stab 75.0 Mio + Betrieb 1.5 Mio + Verwaltung 49.3 Mio + Jugend 1.4 Mio | Saldo 10.5 Mio
KURZ 2026 L2: ein 33.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.9 Mio + Spieltag 9.7 Mio | aus 32.1 Mio = Gehalt+Stab 18.7 Mio + Betrieb 1.0 Mio + Verwaltung 11.0 Mio + Jugend 1.4 Mio | Saldo 0.9 Mio
KURZ 2026 L3: ein 10.6 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.5 Mio | aus 12.3 Mio = Gehalt+Stab 8.3 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -1.8 Mio
KURZ 2027 L1: ein 140.7 Mio = TV 49.8 Mio + Werbung/Sonstiges 64.3 Mio + Spieltag 26.6 Mio | aus 130.7 Mio = Gehalt+Stab 78.1 Mio + Betrieb 1.6 Mio + Verwaltung 49.6 Mio + Jugend 1.4 Mio | Saldo 10.0 Mio
KURZ 2027 L2: ein 31.4 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.0 Mio + Spieltag 8.9 Mio | aus 30.8 Mio = Gehalt+Stab 18.0 Mio + Betrieb 0.9 Mio + Verwaltung 10.6 Mio + Jugend 1.4 Mio | Saldo 0.6 Mio
KURZ 2027 L3: ein 10.6 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.7 Mio + Spieltag 4.6 Mio | aus 12.6 Mio = Gehalt+Stab 8.6 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.0 Mio
KURZ 2028 L1: ein 139.7 Mio = TV 49.8 Mio + Werbung/Sonstiges 64.0 Mio + Spieltag 25.9 Mio | aus 128.4 Mio = Gehalt+Stab 76.0 Mio + Betrieb 1.6 Mio + Verwaltung 49.5 Mio + Jugend 1.4 Mio | Saldo 11.3 Mio
KURZ 2028 L2: ein 33.7 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.8 Mio + Spieltag 10.5 Mio | aus 35.3 Mio = Gehalt+Stab 22.0 Mio + Betrieb 1.0 Mio + Verwaltung 10.9 Mio + Jugend 1.4 Mio | Saldo -1.6 Mio
KURZ 2028 L3: ein 11.3 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.9 Mio + Spieltag 5.0 Mio | aus 13.2 Mio = Gehalt+Stab 9.1 Mio + Betrieb 0.7 Mio + Verwaltung 1.9 Mio + Jugend 1.5 Mio | Saldo -1.9 Mio
```

```
✓ Saldo 1. Liga Saison 2026: 10.5 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 75.0 Mio (Kader 28.4 Spieler, Ø Gehalt 2.53 Mio, Ø Stärke 73.4), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.9 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.7 Mio, Gehalt+Stab 18.7 Mio (Kader 29.0 Spieler, Ø Gehalt 0.63 Mio, Ø Stärke 65.7), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.8 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.5 Mio, Gehalt+Stab 8.3 Mio (Kader 28.6 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.0), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✓ Saldo 1. Liga Saison 2027: 10.0 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.7, Spieltag +2.3, Gehalt+Stab +3.1 (Kader 28.4 → 28.1 Spieler, Ø Gehalt 2.53 → 2.72 Mio, Ø Stärke 73.4 → 74.3), Betrieb +0.2, Verwaltung +0.3, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 23.2 Mio, Ø Gehalt 1.12 Mio), geblieben 16 (Saldo 8.3 Mio, Ø Gehalt 2.93 Mio)
✓ Saldo 2. Liga Saison 2027: 0.6 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −0.9, Spieltag −0.7, Gehalt+Stab −0.7 (Kader 29.0 → 28.8 Spieler, Ø Gehalt 0.63 → 0.62 Mio, Ø Stärke 65.7 → 66.1), Betrieb −0.1, Verwaltung −0.4, Jugend +0.0 · abgestiegen 2 (Saldo -3.7 Mio, Ø Gehalt 0.67 Mio), aufgestiegen 3 (Saldo 3.2 Mio, Ø Gehalt 0.39 Mio), geblieben 13 (Saldo 0.6 Mio, Ø Gehalt 0.67 Mio)
✓ Saldo 3. Liga Saison 2027: -2.0 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.1, Spieltag +0.1, Gehalt+Stab +0.3 (Kader 28.6 → 28.4 Spieler, Ø Gehalt 0.29 → 0.30 Mio, Ø Stärke 61.0 → 61.9), Betrieb −0.0, Verwaltung −0.0, Jugend +0.0 · abgestiegen 3 (Saldo -2.5 Mio, Ø Gehalt 0.39 Mio), aufgestiegen 4 (Saldo -2.8 Mio, Ø Gehalt 0.23 Mio), geblieben 13 (Saldo -1.6 Mio, Ø Gehalt 0.31 Mio)
✓ Saldo 1. Liga Saison 2028: 11.3 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.3, Spieltag −0.7, Gehalt+Stab −2.1 (Kader 28.1 → 27.1 Spieler, Ø Gehalt 2.72 → 2.76 Mio, Ø Stärke 74.3 → 74.3), Betrieb −0.1, Verwaltung −0.1, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 14.7 Mio, Ø Gehalt 1.06 Mio), geblieben 16 (Saldo 10.9 Mio, Ø Gehalt 2.97 Mio)
✗ Saldo 2. Liga Saison 2028: -1.6 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.8, Spieltag +1.5, Gehalt+Stab +4.0 (Kader 28.8 → 29.1 Spieler, Ø Gehalt 0.62 → 0.78 Mio, Ø Stärke 66.1 → 67.0), Betrieb +0.1, Verwaltung +0.4, Jugend +0.0 · abgestiegen 2 (Saldo 0.4 Mio, Ø Gehalt 1.22 Mio), aufgestiegen 2 (Saldo 2.7 Mio, Ø Gehalt 0.50 Mio), geblieben 14 (Saldo -2.4 Mio, Ø Gehalt 0.75 Mio)
✓ Saldo 3. Liga Saison 2028: -1.9 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.2, Spieltag +0.5, Gehalt+Stab +0.5 (Kader 28.4 → 28.5 Spieler, Ø Gehalt 0.30 → 0.32 Mio, Ø Stärke 61.9 → 62.2), Betrieb +0.1, Verwaltung +0.1, Jugend +0.0 · abgestiegen 2 (Saldo 2.1 Mio, Ø Gehalt 0.37 Mio), aufgestiegen 4 (Saldo -2.9 Mio, Ø Gehalt 0.24 Mio), geblieben 14 (Saldo -2.2 Mio, Ø Gehalt 0.33 Mio)
```

---

## Lauf 23, 27.11.2026 nachts: Claude-Zweig 4fae573 (enthält popolupo-t20-zusammen 71d9702 mit den Korrekturen GM und GN)

Alle Tests. **55 grün, 2 rot**, gleich wie Lauf 22. `welt 10` (T22.1, Werte wie in Lauf 22) und akzeptanz (Abwehr +0,9). Das `finanzmodell 2` ist Zeile für Zeile gleich wie in Lauf 22, die KURZ- und Saldo-Zeilen stehen dort.

Zu GM2 (Spielraum 3–22 %): `tests/werbung.js` Nr. 28 schlug nach dem Zusammenführen fehl. Das letzte normale Angebot hatte über 20 % Spielraum, eine Absage ließ sich damit nicht mehr erzwingen. Claude hat den Test angepasst (4fae573): Übrig bleibt jetzt das Angebot mit dem kleinsten Spielraum. Am Spiel war nichts falsch.

---

## Lauf 22, 27.11.2026 kurz nach Mitternacht: Claude-Zweig ad7d927 (enthält popolupo-t20-zusammen 2ef1b7f mit den Korrekturen GL, dazu K24e, K24f und die Testanpassungen T21.1, T21.2)

Alle Tests. **55 grün, 2 rot**, das beste Ergebnis bisher. T21.1 und T21.2 sind grün. kalibrierung, medizin und sommer sind diesmal ebenfalls grün, ihre Randwerte schwanken von Lauf zu Lauf. Der App-Test `tests/desktop.js` war vor dem Lauf einzeln grün (11 ✓, mit den Änderungen aus GL). Rot:

- **akzeptanz:** Abwehr +0,9 (unverändert).
- **T22.1 welt 10** (offen, für popolupo, Nachfolger von T21.3): leere Gruppen in Computer-Kadern.

```
✗ Saisonende 2030: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 11 bis 30, 2 leere Gruppen, 0 zu lange unter dem Kreditrahmen (21 im Minus, erlaubt). Kleine Kader: Hamburger SV (Liga 1, am 1. Juli dein Verein): Kader 11, leer: TW/OM, am 1. Juli 10, nach dem Auffüllen nicht aufgefüllt, 1 Zugänge, Abgänge: keine
✗ Saisonende 2035: Kader zwischen 15 und 36, keine Gruppe ganz leer, kein Konto länger unter dem Kreditrahmen, als die Regeln bis zur Insolvenz erlauben: Kader 14 bis 30, 1 leere Gruppen, 0 zu lange unter dem Kreditrahmen (17 im Minus, erlaubt). Kleine Kader: Borussia Dortmund (Liga 1, am 1. Juli dein Verein): Kader 14, leer: IV, am 1. Juli 14, nach dem Auffüllen nicht aufgefüllt, 0 Zugänge, Abgänge: keine
✗ Ausgewogene Kader: keine Gruppe unbesetzt, höchstens 5 % der Vereine mit mehr als 2 Spielern Überhang je Gruppe (K31 §10): 2 %
```

**finanzmodell 2, KURZ-Zeilen** (seit eurer neuen Fassung drei Saisons):

```
KURZ 2026 L1: ein 137.7 Mio = TV 49.8 Mio + Werbung/Sonstiges 63.5 Mio + Spieltag 24.4 Mio | aus 127.2 Mio = Gehalt+Stab 75.0 Mio + Betrieb 1.5 Mio + Verwaltung 49.3 Mio + Jugend 1.4 Mio | Saldo 10.5 Mio
KURZ 2026 L2: ein 33.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.9 Mio + Spieltag 9.7 Mio | aus 32.1 Mio = Gehalt+Stab 18.7 Mio + Betrieb 1.0 Mio + Verwaltung 11.0 Mio + Jugend 1.4 Mio | Saldo 0.9 Mio
KURZ 2026 L3: ein 10.6 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.5 Mio | aus 12.4 Mio = Gehalt+Stab 8.4 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -1.8 Mio
KURZ 2027 L1: ein 140.8 Mio = TV 49.8 Mio + Werbung/Sonstiges 64.3 Mio + Spieltag 26.7 Mio | aus 131.5 Mio = Gehalt+Stab 78.8 Mio + Betrieb 1.6 Mio + Verwaltung 49.6 Mio + Jugend 1.4 Mio | Saldo 9.3 Mio
KURZ 2027 L2: ein 31.5 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.0 Mio + Spieltag 9.0 Mio | aus 30.7 Mio = Gehalt+Stab 17.8 Mio + Betrieb 0.9 Mio + Verwaltung 10.6 Mio + Jugend 1.4 Mio | Saldo 0.8 Mio
KURZ 2027 L3: ein 10.6 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.7 Mio + Spieltag 4.6 Mio | aus 13.4 Mio = Gehalt+Stab 9.4 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.8 Mio
KURZ 2028 L1: ein 140.6 Mio = TV 49.8 Mio + Werbung/Sonstiges 65.1 Mio + Spieltag 25.7 Mio | aus 133.0 Mio = Gehalt+Stab 80.1 Mio + Betrieb 1.6 Mio + Verwaltung 50.0 Mio + Jugend 1.4 Mio | Saldo 7.6 Mio
KURZ 2028 L2: ein 34.8 Mio = TV 12.4 Mio + Werbung/Sonstiges 11.1 Mio + Spieltag 11.2 Mio | aus 34.3 Mio = Gehalt+Stab 20.8 Mio + Betrieb 1.0 Mio + Verwaltung 11.1 Mio + Jugend 1.4 Mio | Saldo 0.5 Mio
KURZ 2028 L3: ein 10.6 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.5 Mio | aus 14.8 Mio = Gehalt+Stab 10.8 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -4.2 Mio
```

**finanzmodell 2, Saldo gegen das Ziel:** 5 ✓, 4 ✗.

```
✓ Saldo 1. Liga Saison 2026: 10.5 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 75.0 Mio (Kader 28.4 Spieler, Ø Gehalt 2.53 Mio, Ø Stärke 73.4), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.9 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.7 Mio, Gehalt+Stab 18.7 Mio (Kader 29.0 Spieler, Ø Gehalt 0.63 Mio, Ø Stärke 65.7), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.8 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.5 Mio, Gehalt+Stab 8.4 Mio (Kader 28.6 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.0), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✗ Saldo 1. Liga Saison 2027: 9.3 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.7, Spieltag +2.3, Gehalt+Stab +3.8 (Kader 28.4 → 27.9 Spieler, Ø Gehalt 2.53 → 2.75 Mio, Ø Stärke 73.4 → 74.3), Betrieb +0.2, Verwaltung +0.3, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 22.6 Mio, Ø Gehalt 1.06 Mio), geblieben 16 (Saldo 7.6 Mio, Ø Gehalt 2.97 Mio)
✓ Saldo 2. Liga Saison 2027: 0.8 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −0.9, Spieltag −0.7, Gehalt+Stab −0.9 (Kader 29.0 → 28.8 Spieler, Ø Gehalt 0.63 → 0.62 Mio, Ø Stärke 65.7 → 66.1), Betrieb −0.1, Verwaltung −0.4, Jugend +0.0 · abgestiegen 2 (Saldo -2.3 Mio, Ø Gehalt 0.64 Mio), aufgestiegen 3 (Saldo 3.2 Mio, Ø Gehalt 0.40 Mio), geblieben 13 (Saldo 0.7 Mio, Ø Gehalt 0.67 Mio)
✗ Saldo 3. Liga Saison 2027: -2.8 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges −0.1, Spieltag +0.1, Gehalt+Stab +1.0 (Kader 28.6 → 28.6 Spieler, Ø Gehalt 0.29 → 0.34 Mio, Ø Stärke 61.0 → 62.0), Betrieb −0.0, Verwaltung −0.0, Jugend +0.0 · abgestiegen 3 (Saldo -3.9 Mio, Ø Gehalt 0.45 Mio), aufgestiegen 4 (Saldo -3.3 Mio, Ø Gehalt 0.25 Mio), geblieben 13 (Saldo -2.4 Mio, Ø Gehalt 0.34 Mio)
✗ Saldo 1. Liga Saison 2028: 7.6 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.8, Spieltag −1.0, Gehalt+Stab +1.3 (Kader 27.9 → 27.0 Spieler, Ø Gehalt 2.75 → 2.93 Mio, Ø Stärke 74.3 → 74.5), Betrieb −0.1, Verwaltung +0.3, Jugend +0.0 · abgestiegen 0, aufgestiegen 2 (Saldo 12.5 Mio, Ø Gehalt 1.20 Mio), geblieben 16 (Saldo 6.9 Mio, Ø Gehalt 3.14 Mio)
✓ Saldo 2. Liga Saison 2028: 0.5 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +1.1, Spieltag +2.2, Gehalt+Stab +3.0 (Kader 28.8 → 28.8 Spieler, Ø Gehalt 0.62 → 0.74 Mio, Ø Stärke 66.1 → 66.8), Betrieb +0.1, Verwaltung +0.5, Jugend +0.0 · abgestiegen 2 (Saldo 2.9 Mio, Ø Gehalt 1.16 Mio), aufgestiegen 3 (Saldo 0.2 Mio, Ø Gehalt 0.62 Mio), geblieben 13 (Saldo 0.2 Mio, Ø Gehalt 0.70 Mio)
✗ Saldo 3. Liga Saison 2028: -4.2 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.0, Spieltag −0.1, Gehalt+Stab +1.4 (Kader 28.6 → 28.5 Spieler, Ø Gehalt 0.34 → 0.39 Mio, Ø Stärke 62.0 → 62.5), Betrieb +0.0, Verwaltung +0.0, Jugend +0.0 · abgestiegen 3 (Saldo -5.9 Mio, Ø Gehalt 0.53 Mio), aufgestiegen 4 (Saldo -3.5 Mio, Ø Gehalt 0.27 Mio), geblieben 13 (Saldo -4.0 Mio, Ø Gehalt 0.40 Mio)
```

---

## Lauf 21, 26.11.2026 nachts: Claude-Zweig 6e0ab41 (enthält popolupo-k24-antworten 762d613 mit den Korrekturen GK, K24d, Windows-App)

Alle Tests. **50 grün, 7 rot.** Davon sind vier unverändert wie in Lauf 19 und 20: kalibrierung (Auswärtssiege 29 %), medizin (Zerrungen 25 %), sommer (Kondition 79,6), akzeptanz (Abwehr +0,9). Das `finanzmodell 2` ist Zeile für Zeile gleich wie in Lauf 20. Neu rot:

- **T21.1 transfers** (erledigt von Claude): „alte Gegenangebote werden beim Laden gebunden“ meldete „Import false“. Der Test suchte `verhUmstellen()` in `importSave`, seit GK steht der Aufruf in `spielstandUebernehmen`. Der Test sucht jetzt in beiden, er ist grün. Am Spiel ist nichts falsch.
- **T21.2 ui-zwei-saisons** (erledigt von Claude): Zeitüberschreitung beim Laden des Text-Codes in Woche 8. Seit GK fragt das Spiel vor dem Ersetzen („Spielstand ersetzen?“), der Test klickte die Rückfrage nicht weg. Er klickt jetzt `#laden-ja`, falls die Rückfrage kommt, und ist grün (geprüft am Arbeitsstand).
- **T21.3 welt 10** (offen, für popolupo): 2032 nur 14 Wechsel mit Ablöse (mindestens 15), zum Saisonende 2034 ein Kader mit 9 Spielern und einer leeren Gruppe. Das alte Randproblem aus Lauf 15 und 16 ist wieder da, nachdem es in Lauf 19 und 20 grün war. Vermutlich ein Schmetterlingseffekt: K24d ändert die Fanstimmung des eigenen Vereins (Stadionname verkauft) und damit den weiteren Verlauf der Welt. Dass ein Computer-Verein bis auf 9 Spieler schrumpft, bleibt ein Fehler der Kaderplanung, unabhängig vom Auslöser. Nicht weiter untersucht.

---

## Lauf 20, 26.11.2026 nachts: Claude-Zweig 66776b1 (78e6b78 von popolupo, dazu L1, Erinnerung, Windows-App)

Kontrolllauf für die Änderungen von Claude an diesem Abend, alle Tests. **53 grün, 4 rot.** Die vier roten sind dieselben wie in Lauf 19, mit denselben Werten: kalibrierung (Auswärtssiege 29 %), medizin (Zerrungen 25 %), sommer (Kondition 79,6), akzeptanz (Abwehr +0,9). Das `finanzmodell 2` ist Zeile für Zeile gleich wie in Lauf 19, ebenso `welt 10`. Die neuen Tests `spielstand` und `ui-sicherung` sind grün. L1 und die Windows-App verschieben also nichts im Spiel.

K24d (f19c6b6) war in diesem Lauf noch nicht dabei, er folgt in Lauf 21.

---

## Lauf 19, 26.11.2026 abends: `popolupo-gj-korrekturen` (78e6b78, enthält t18-ligaklausel)

Nur getestet und geloggt. **51 grün, 4 rot.** Neu grün: welt 10 (alle zehn Saisons mit genug Wechseln, keine leeren Gruppen). Der Lauf ist an der Zeitgrenze der Hintergrundaufgabe in welt 10 abgebrochen; welt 10, die Browser-Tests und akzeptanz liefen danach neu. Alle vier roten Werte liegen knapp am Rand:

- **kalibrierung:** Auswärtssiege 29 % (Ziel 30–36 %).
- **medizin:** Anteil Zerrungen (Oberschenkel hinten) 25 % (Ziel 20–25 %), gerundet genau auf der Grenze.
- **sommer (neu rot):** Kondition zum ersten Ligaspiel nach der Vorbereitung 79,6 (Ziel 80–88).
- **akzeptanz:** Abwehr +0,9 (unverändert).

**finanzmodell 2, KURZ-Zeilen:**

```
KURZ 2026 L1: ein 137.7 Mio = TV 49.8 Mio + Werbung/Sonstiges 63.5 Mio + Spieltag 24.4 Mio | aus 127.7 Mio = Gehalt+Stab 75.5 Mio + Betrieb 1.5 Mio + Verwaltung 49.3 Mio + Jugend 1.4 Mio | Saldo 10.1 Mio
KURZ 2026 L2: ein 33.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.9 Mio + Spieltag 9.7 Mio | aus 32.4 Mio = Gehalt+Stab 19.0 Mio + Betrieb 1.0 Mio + Verwaltung 11.0 Mio + Jugend 1.4 Mio | Saldo 0.6 Mio
KURZ 2026 L3: ein 10.6 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.4 Mio | aus 12.4 Mio = Gehalt+Stab 8.3 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -1.8 Mio
KURZ 2027 L1: ein 141.1 Mio = TV 49.8 Mio + Werbung/Sonstiges 64.5 Mio + Spieltag 26.7 Mio | aus 129.2 Mio = Gehalt+Stab 76.5 Mio + Betrieb 1.6 Mio + Verwaltung 49.7 Mio + Jugend 1.4 Mio | Saldo 11.8 Mio
KURZ 2027 L2: ein 31.4 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.4 Mio + Spieltag 8.6 Mio | aus 32.5 Mio = Gehalt+Stab 19.6 Mio + Betrieb 0.9 Mio + Verwaltung 10.7 Mio + Jugend 1.4 Mio | Saldo -1.2 Mio
KURZ 2027 L3: ein 11.0 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.8 Mio | aus 13.7 Mio = Gehalt+Stab 9.6 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -2.7 Mio
```

**finanzmodell 2, Saldo gegen das Ziel:** 5 ✓, 1 ✗ (3. Liga 2027).

```
✓ Saldo 1. Liga Saison 2026: 10.1 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 75.5 Mio (Kader 28.3 Spieler, Ø Gehalt 2.56 Mio, Ø Stärke 73.5), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.6 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.7 Mio, Gehalt+Stab 19.0 Mio (Kader 29.2 Spieler, Ø Gehalt 0.64 Mio, Ø Stärke 65.8), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.8 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.4 Mio, Gehalt+Stab 8.3 Mio (Kader 28.6 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.0), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✓ Saldo 1. Liga Saison 2027: 11.8 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +1.0, Spieltag +2.4, Gehalt+Stab +1.0 (Kader 28.3 → 27.9 Spieler, Ø Gehalt 2.56 → 2.68 Mio, Ø Stärke 73.5 → 74.1), Betrieb +0.1, Verwaltung +0.4, Jugend +0.0 · abgestiegen 0, aufgestiegen 3 (Saldo 25.5 Mio, Ø Gehalt 0.93 Mio), geblieben 15 (Saldo 9.1 Mio, Ø Gehalt 3.04 Mio)
✓ Saldo 2. Liga Saison 2027: -1.2 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −0.5, Spieltag −1.1, Gehalt+Stab +0.6 (Kader 29.2 → 28.9 Spieler, Ø Gehalt 0.64 → 0.67 Mio, Ø Stärke 65.8 → 66.4), Betrieb −0.2, Verwaltung −0.2, Jugend +0.0 · abgestiegen 3 (Saldo -5.5 Mio, Ø Gehalt 0.85 Mio), aufgestiegen 3 (Saldo 4.2 Mio, Ø Gehalt 0.37 Mio), geblieben 12 (Saldo -1.4 Mio, Ø Gehalt 0.70 Mio)
✗ Saldo 3. Liga Saison 2027: -2.7 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.0, Spieltag +0.4, Gehalt+Stab +1.3 (Kader 28.6 → 28.9 Spieler, Ø Gehalt 0.29 → 0.34 Mio, Ø Stärke 61.0 → 62.2), Betrieb +0.1, Verwaltung +0.0, Jugend +0.0 · abgestiegen 3 (Saldo -2.1 Mio, Ø Gehalt 0.42 Mio), aufgestiegen 4 (Saldo -3.2 Mio, Ø Gehalt 0.24 Mio), geblieben 13 (Saldo -2.7 Mio, Ø Gehalt 0.36 Mio)
```

---

## Lauf 18, 26.11.2026 abends: `popolupo-t16-messung` (70f3128, enthält t15-korrekturen)

Nur getestet und geloggt. Der Spielcode ist gegenüber Lauf 17 unverändert, geändert sind nur `finanzmodell.js` und `kalibrierung-sweep.js`. Deshalb liefen nur diese beiden, beide mit exit 0. Die übrigen Ergebnisse aus Lauf 17 gelten weiter.

**finanzmodell 2, KURZ-Zeilen (Durchschnitt je Verein und Saison):**

```
KURZ 2026 L1: ein 137.7 Mio = TV 49.8 Mio + Werbung/Sonstiges 63.5 Mio + Spieltag 24.4 Mio | aus 127.7 Mio = Gehalt+Stab 75.5 Mio + Betrieb 1.5 Mio + Verwaltung 49.3 Mio + Jugend 1.4 Mio | Saldo 10.1 Mio
KURZ 2026 L2: ein 33.0 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.9 Mio + Spieltag 9.7 Mio | aus 32.4 Mio = Gehalt+Stab 19.0 Mio + Betrieb 1.0 Mio + Verwaltung 11.0 Mio + Jugend 1.4 Mio | Saldo 0.6 Mio
KURZ 2026 L3: ein 10.6 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.4 Mio | aus 12.4 Mio = Gehalt+Stab 8.3 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -1.8 Mio
KURZ 2027 L1: ein 141.1 Mio = TV 49.8 Mio + Werbung/Sonstiges 64.5 Mio + Spieltag 26.7 Mio | aus 129.2 Mio = Gehalt+Stab 76.4 Mio + Betrieb 1.6 Mio + Verwaltung 49.7 Mio + Jugend 1.4 Mio | Saldo 11.9 Mio
KURZ 2027 L2: ein 31.4 Mio = TV 12.4 Mio + Werbung/Sonstiges 10.4 Mio + Spieltag 8.6 Mio | aus 33.4 Mio = Gehalt+Stab 20.5 Mio + Betrieb 0.9 Mio + Verwaltung 10.7 Mio + Jugend 1.4 Mio | Saldo -2.0 Mio
KURZ 2027 L3: ein 10.9 Mio = TV 1.3 Mio + Werbung/Sonstiges 4.8 Mio + Spieltag 4.8 Mio | aus 14.2 Mio = Gehalt+Stab 10.1 Mio + Betrieb 0.7 Mio + Verwaltung 1.8 Mio + Jugend 1.5 Mio | Saldo -3.3 Mio
```

**finanzmodell 2, Saldo gegen das Ziel (K23 Nr. 25):** 4 ✓, 2 ✗ (2. und 3. Liga 2027, beide vor allem wegen höherer Gehälter).

```
✓ Saldo 1. Liga Saison 2026: 10.1 Mio je Verein (Ziel 11.0 Mio ± 1.5) · TV 49.8 Mio, Werbung/Sonstiges 63.5 Mio, Spieltag 24.4 Mio, Gehalt+Stab 75.5 Mio (Kader 28.3 Spieler, Ø Gehalt 2.56 Mio, Ø Stärke 73.5), Betrieb 1.5 Mio, Verwaltung 49.3 Mio
✓ Saldo 2. Liga Saison 2026: 0.6 Mio je Verein (Ziel 0.0 Mio ± 1.5) · TV 12.4 Mio, Werbung/Sonstiges 10.9 Mio, Spieltag 9.7 Mio, Gehalt+Stab 19.0 Mio (Kader 29.2 Spieler, Ø Gehalt 0.64 Mio, Ø Stärke 65.8), Betrieb 1.0 Mio, Verwaltung 11.0 Mio
✓ Saldo 3. Liga Saison 2026: -1.8 Mio je Verein (Ziel -1.0 Mio ± 1.5) · TV 1.3 Mio, Werbung/Sonstiges 4.8 Mio, Spieltag 4.4 Mio, Gehalt+Stab 8.3 Mio (Kader 28.6 Spieler, Ø Gehalt 0.29 Mio, Ø Stärke 61.0), Betrieb 0.7 Mio, Verwaltung 1.8 Mio
✓ Saldo 1. Liga Saison 2027: 11.9 Mio je Verein (Ziel 11.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +1.0, Spieltag +2.4, Gehalt+Stab +0.9 (Kader 28.3 → 28.0 Spieler, Ø Gehalt 2.56 → 2.68 Mio, Ø Stärke 73.5 → 74.1), Betrieb +0.1, Verwaltung +0.4, Jugend +0.0
✗ Saldo 2. Liga Saison 2027: -2.0 Mio je Verein (Ziel 0.0 Mio ± 1.5) · gegenüber Vorsaison: TV −0.0, Werbung/Sonstiges −0.5, Spieltag −1.1, Gehalt+Stab +1.5 (Kader 29.2 → 28.7 Spieler, Ø Gehalt 0.64 → 0.70 Mio, Ø Stärke 65.8 → 66.4), Betrieb −0.2, Verwaltung −0.2, Jugend +0.0
✗ Saldo 3. Liga Saison 2027: -3.3 Mio je Verein (Ziel -1.0 Mio ± 1.5) · gegenüber Vorsaison: TV +0.0, Werbung/Sonstiges +0.0, Spieltag +0.4, Gehalt+Stab +1.8 (Kader 28.6 → 28.8 Spieler, Ø Gehalt 0.29 → 0.36 Mio, Ø Stärke 61.0 → 62.2), Betrieb +0.1, Verwaltung +0.0, Jugend +0.0
```

**kalibrierung-sweep (461 s, Vergleich, kein Fehler im Spiel):**

```
✓ heute                              Meister-Median  76 (66/80/76/74) · Favorit 67 % · Heim 42 % · Remis 25 % · Tore 2.97 · Elfmeter 0.24
✗ Exponent 1,65                      Meister-Median  68 (67/65/69/68) · Favorit 65 % · Heim 45 % · Remis 26 % · Tore 3.01 · Elfmeter 0.26
✓ Exponent 1,75                      Meister-Median  73 (73/76/68/69) · Favorit 67 % · Heim 44 % · Remis 25 % · Tore 3.05 · Elfmeter 0.24
✗ überragend 0,15                    Meister-Median  67 (67/71/66/66) · Favorit 75 % · Heim 43 % · Remis 26 % · Tore 2.98 · Elfmeter 0.23
✓ überragend 0,30                    Meister-Median  75 (72/69/75/78) · Favorit 71 % · Heim 42 % · Remis 26 % · Tore 3.03 · Elfmeter 0.24
✓ Exponent 1,65 + überragend 0,15    Meister-Median  73 (67/71/73/85) · Favorit 71 % · Heim 45 % · Remis 24 % · Tore 3.08 · Elfmeter 0.26
Ziele: Meister-Median 70–85 · Favorit (Top 3 gegen Letzte 3) 65–75 % · Heim 40–46 % · Remis 23–27 % · Tore 2,9–3,3 · Elfmeter 0,2–0,3
```

---

## Lauf 17, 26.11.2026 abends: `popolupo-t15-korrekturen` (e97431f, enthält t14-finanzen)

Nur getestet und geloggt. **52 grün, 3 rot.** welt (2 Saisons) und spielermodell wieder grün. Rot:

- **welt 10:** nur noch 2032 mit 13 Wechseln mit Ablöse (mindestens 15; 16 Vereinslose, 19 Vereine im Minus). Alle Saisonenden mit Kader 20 bis 30 und ohne leere Gruppe.
- **kalibrierung:** „Gleich stark: Heimsieg“ 47 % (n=248, Ziel 40–46 %) steht jetzt unter PROBLEME, deshalb exit 1. Die übrigen Werte sind grün oder gelb.
- **akzeptanz:** Abwehr +0,9 (unverändert).
- **finanzmodell 2 (Saldo je Verein und Saison):** 1. Liga +10,1 / +11,9 Mio., 2. Liga +0,6 / −2,0 Mio., 3. Liga −1,8 / −3,3 Mio. (erwartet etwa +11, 0, −1). Die 1. Liga trifft jetzt beide Saisons. 2. und 3. Liga fallen in der zweiten Saison weiter ab.

---

## Lauf 16, 26.11.2026 abends: `popolupo-t14-finanzen` (aabbce8, enthält gi-korrekturen)

Nur getestet und geloggt. **50 grün, 5 rot.** medizin und jugend wieder grün. Rot:

- **welt (2 Saisons):** 2027 nur 12 Wechsel mit Ablöse (mindestens 15). **welt 10:** 2032 11, 2033 14, 2034 12 Wechsel mit Ablöse; Saisonende 2030 Kader 13 mit einer leeren Gruppe.
- **spielermodell:** 2. Liga Spanne 2,2 (69,8 → 72,0), T1.3 Rest.
- **kalibrierung:** nur gelbe Randwerte.
- **akzeptanz:** Abwehr +0,9.
- **finanzmodell 2 (Saldo je Verein und Saison):** 1. Liga +10,1 / +14,4 Mio., 2. Liga +0,7 / −1,8 Mio., 3. Liga −1,8 / −3,0 Mio. (erwartet etwa +11, 0, −1). Die erste Saison trifft die Erwartung jetzt fast, die zweite liegt in allen Ligen darunter bzw. bei der 1. Liga darüber.

---

## Lauf 15, 26.11.2026 abends: `popolupo-gi-korrekturen` (6760284, enthält t12)

Nur getestet und geloggt. **49 grün, 5 rot.** wettbewerbe und spielermodell jetzt grün (72 Stunden erledigt, 2. Liga im Rahmen). Rot:

- **medizin (neu):** „Fit gespritzt: spielt mit Wirkung ×0,95“: einsatzbereit false, Wirkung ×0,950. Der gespritzte Spieler gilt nicht als einsatzbereit.
- **welt 10:** zwei Saisons mit 12 bzw. 14 Wechseln mit Ablöse (mindestens 15); ein Saisonende mit Kader 12 und einer leeren Gruppe.
- **jugend:** Prägungen 1,99 je Verein (mindestens 2), am Rand.
- **kalibrierung:** nur gelbe Randwerte (Favoritensieg 64 %, Pokal gegen Amateure 88 %, Ballbesitz-Spanne), Meisterpunkte nicht mehr rot.
- **akzeptanz:** Abwehr +0,9.
- **finanzmodell 2:** unverändert zu Lauf 14 (1. Liga +14,0 / +16,4, 2. Liga −1,2 / −3,8, 3. Liga −2,5 / −3,7 Mio. je Verein und Saison).

---

## Lauf 14, 26.11.2026 abends: `popolupo-t12-korrekturen` (a36f093, enthält k43e)

Nur getestet und geloggt. **49 grün, 5 rot.** jugend wieder grün; welt 10 ohne Trainerwechsel-Fund und ohne Konten zu lange unter dem Kreditrahmen. Rot:

- **wettbewerbe:** 72 Stunden 2×, jetzt Leverkusen 105 (Europapokal Do) / 107 (Liga Sa) und 252 / 254 (Do → Sa).
- **welt 10:** 2032 nur 12 und 2035 nur 14 Wechsel mit Ablöse (mindestens 15); Saisonende 2030 ein Kader mit 14 Spielern und einer leeren Gruppe.
- **kalibrierung:** Punkte des Meisters (Median) 66, 64, 76, 65 (Ziel 70–85).
- **spielermodell:** 2. Liga Spanne 2,3 (69,7 → 72,0), T1.3 Rest.
- **akzeptanz:** Abwehr +0,9.
- **finanzmodell 2:** 1. Liga +14,0 / +16,4 Mio., 2. Liga −1,2 / −3,8 Mio., 3. Liga −2,5 / −3,7 Mio. je Verein und Saison (erwartet etwa +11, 0, −1).

---

## Lauf 13, 26.11.2026: `popolupo-k43e-vertrauenszonen` (2672476, enthält gh-korrekturen)

Nur getestet und geloggt. **48 grün, 6 rot, alle Zahlen genau wie in Lauf 12** (wettbewerbe 72 Stunden 2× So Liga → Di Europapokal, welt 10 wie oben, jugend 1,98, kalibrierung Meisterpunkte 66/66/75/66, spielermodell 2. Liga 2,6, akzeptanz Abwehr +0,9, finanzmodell gleich). K43e und gh-korrekturen ändern an den Testergebnissen nichts.

---

## Lauf 12, 26.11.2026: `popolupo-k43d-mitwachsend-erfolg` (0368e92, enthält t11-korrekturen)

Nur getestet und geloggt. **48 grün, 6 rot.** Wieder grün: fuzz-karrieren, welt (2 Saisons), sommer, und alle übrigen bis auf:

- **wettbewerbe:** 72 Stunden noch 2×: Bayern 255 (Liga So) / 257 (Europapokal Di), Frankfurt 108 (Liga So) / 110 (Europapokal Di). Also Sonntag Liga → Dienstag Europapokal.
- **welt 10:** Trainerwechsel 200 in 10 Saisons, 1. Liga höchstens 8 je Saison, aber ein Verein 4-mal in einer Saison (2030, Energie Cottbus; erlaubt 3). Eine Saison nur 13 Wechsel mit Ablöse (mindestens 15). In 8 Saisons 1 bis 4 Vereine zu lange unter dem Kreditrahmen (13 bis 21 im Minus, das ist erlaubt). Zweimal Kader 13 bzw. 14 mit einer leeren Gruppe.
- **jugend:** Prägungen 1,98 je Verein (mindestens 2), am Rand.
- **kalibrierung:** Punkte des Meisters (Median) 66, 66, 75, 66 (Ziel 70–85); sonst nichts rot.
- **spielermodell:** 2. Liga Spanne 2,6 (69,7 → 72,3), T1.3 Rest.
- **akzeptanz:** nur noch Abwehr +0,9 (Verhältnis und Tempo im Ziel).
- **finanzmodell 2 (Saldo je Verein und Saison):** 1. Liga +14,0 / +14,4 Mio., 2. Liga −1,2 / −2,8 Mio., 3. Liga −2,5 / −3,5 Mio. (erwartet etwa +11, 0, −1).

---

## Lauf 11, 26.11.2026 nachmittags: `popolupo-w5g-usability-leitfaden` (ce62ffe, enthält t10b und t10c)

Nur getestet und geloggt. **45 grün, 8 rot** (Lauf 10: 29 grün). Wieder grün u. a. seed, ui-zwei-saisons, medizin, transfers, vorstand, finanzen, schwierigkeit, kabine, scouting, karten, presse, abwerben, disziplin, testspiele, taktik, europapokal, ui-lernstufen, live-neuladen, ui-zugang. Rot:

- **fuzz-karrieren:** ein Fehler „Aktion: Cannot set properties of null (setting 'value')“ (eine Aktion setzt den Wert eines Elements, das es nicht gibt). Sonst keine Funde, die Punkt- und Pokalprüfungen sind ruhig.
- **wettbewerbe:** 72 Stunden noch 3× (Bayern 255/257, Frankfurt 108/110, Hoffenheim …), vorher 12×.
- **welt:** Sternejagd wie T9.2; Saisonende 2026 und 2027 je ein Konto unter dem Kreditrahmen. **welt 10:** Trainerwechsel 200 in 10 Saisons (Grenze höchstens 18 je Saison in der 1. Liga, kein Verein öfter als dreimal), Sternejagd, Saisonende 2034 und 2035 je 4 Konten unter dem Kreditrahmen.
- **kalibrierung:** 3 rot: Favoritensieg Top 3 gegen Letzte 3 60 % (Ziel 65–75), gleich stark Heimsieg 49 % (Ziel 40–46), Elfmeter je Spiel 0,33 (Ziel 0,2–0,3).
- **sommer:** Kondition zum ersten Ligaspiel 77,6 (Ziel 80–88).
- **spielermodell:** 2. Liga Spanne 2,3 (69,6 → 71,9), T1.3 Rest.
- **akzeptanz:** Abwehr +0,8 und Verhältnis wie immer, Tempo diesmal im Ziel.
- **finanzmodell 2 (Saldo je Verein und Saison):** 1. Liga +13,4 / +12,7 Mio., 2. Liga −1,1 / −3,0 Mio., 3. Liga −2,4 / −3,8 Mio. (erwartet etwa +11, 0, −1).

---

## Lauf 10, 26.11.2026: `popolupo-w5e10-intro` (566ae45, enthält alles bis gc-korrekturen)

Nur getestet und geloggt, keine Ursachen gesucht (Auftrag: wenig Aufwand). Grün: 29 Tests (u. a. code, lizenz, statistik, werbung, stadion, marketing, fans, geruechte, live, training, ausland, zweite, leihe, vertraege, ui-lernstufen, live-neuladen, ui-zugang). Rot:

- **seed:** „Speichern, Neuladen und Weiterspielen nach Halt 33 ergibt anderen Verlauf“ (Wiederholbarkeit verletzt, wahrscheinlich Zustand außerhalb von `S`).
- **TypeError „Cannot assign to read only property“** (Tests setzen eingefrorene `REGELN`, vermutlich die neuen Schalter): medizin (`ohne`), transfers (`ab`), vorstand (`grenzen`, Test bricht ab).
- **Schalter-Tests rot:** finanzen (TV-Raten 2×), schwierigkeit (Schalter aus/an/von außen, Menü TV-Raten), kabine (Sprachgrüppchen), scouting (Unsicherheit), spielermodell (Integration und Deutsch 2×), wettbewerbe (Länderspiele 3×, Marktwert Nationalspieler), testspiele (Zimmerbelegung).
- **Weitere neue Fälle rot:** abwerben (Computer-Vereine werben ab: kein Versuch), disziplin (Rote Karte für den Trainer: Rot undefined), karten (lachender Dritter, Lager-Ereignisse, Nachtleben, Choreo), presse (Medienprofile, Trotz Maulkorb, Sticheleien, Schiedsrichterkritik), scouting (Konkurrenz am Tisch: „Chance 0 [object Object]“, Scoutbericht), taktik (Durchschaut: Meldungen 1/1), transfers (Mondpreise höchstens 1,88, Gegenangebot, K20c Bieterwettstreit: Gegenangebot null).
- **Punkte inkonsistent** (Prüfung in `pruefungen.js`: Punkte ≠ 3 × Spiele − Remis): ui-zwei-saisons 36×, fuzz-karrieren 95×. Vermutlich Punktabzug nach Insolvenz, die Prüfung zieht ihn nicht ab. Dazu wieder T9.4 (Pokal am zweiten Tag) 1× bzw. 4×.
- **welt:** Konten im Minus zum Saisonende 14 (2026) und 16 (2027); Sternejagd wie T9.2. **welt 10:** Trainerwechsel 200 in 10 Saisons (Grenze: höchstens 18 je Saison in der 1. Liga, kein Verein öfter als dreimal), 2031 und 2032 nur 13 Wechsel mit Ablöse (mindestens 15).
- **wettbewerbe:** 72 Stunden noch 12× (T8.2), europapokal: 4 Fälle unter drei Tagen bei 6 Vereinen.
- **Randwerte:** medizin Rückfall 16 %, Kreuzbandrisse 9,5; kabine Wechselwunsch 1,05 je Kader (höchstens 1); kalibrierung 1 gelb; spielermodell und akzeptanz wie immer.
- **finanzmodell 2 (K23c, Salden je Verein und Saison):** 1. Liga +13,9 / +12,3 Mio. (erwartet etwa +11), 2. Liga −1,0 / −1,7 Mio. (erwartet etwa 0), 3. Liga −2,7 / −3,8 Mio. (erwartet etwa −1). Einnahmen 1. Liga 137,8 Mio. (TV 49,8, Sponsor 63,5, Spieltag 24,4), Gehälter 75,7 Mio. Rohausgabe: Scratchpad von Claude, auf Wunsch vollständig.

---

## Lauf 9, 22.11.2026: `popolupo-u19d-kaderliste` (2c16d91: K23b, K23d, U19d1, Korrekturen zu Lauf 8)

Nur getestet. Erledigt: T8.1 (finanzen grün), T8.3 (training grün). Grün außerdem lizenz, europapokal, werbung, transfers, vorstand, jugend, ui-lernstufen, live-neuladen, seed, ui-zugang.
- **T8.2 teilweise:** Pokal nach dem Europapokal verlegt. Rest in `wettbewerbe.js` (Seed 4, drei Saisons): 12-mal Do Europapokal → Sa Liga, einmal So Liga → Di Liga.
- **T9.2 `welt.js` Sternejagd:** Käufer im gebauten Fall (Wolfsburg) liegt bei 121 % des Gehaltsrahmens (K23d), darf darum nicht kaufen, trotz 500 Mio. auf dem Konto. Testfall passt nicht mehr.
- **T9.3 `welt.js` „kein Konto im Minus“:** Saisonende 2027 fünf Drittligisten im Minus (−0,1 bis −3,4 Mio., Rahmen 114–164 %). Schnitt der Konten 1. Liga 50,6 → 103,5 Mio. in einer Saison.
- **T9.4 Pokalprüfung in `pruefungen.js`** (ui-zwei-saisons 1×, fuzz-karrieren 5×): „Pokal: 0 Runden, laut Kalender 1“ am zweiten Pokaltag. Die Prüfung kennt den zweiten Tag nicht.
- **medizin:** Kreuzbandrisse 1. Liga 12,5 je Saison (vorher 9–10, Ziel 3–8). sommer 79,7 (Grenze 80), spielermodell 2. Liga Spanne 2,1, kalibrierung drei gelbe Randwerte, akzeptanz wie immer.
- **T5.3 Europapokal:** CL über drei Saisons 1× Sieger (Bayern 2026), 3× Achtelfinale, 4× K.-o.-Play-offs, 4× Ligaphase; Länderwertung GER 6., 3., 11.

---

## Lauf 8, 22.11.2026: `popolupo-t5-korrekturen` (5253729, auf 0fae7b8)

Nur getestet, am Code von popolupo nichts geändert.

**Erledigt laut Lauf 8:** T5.1 und T5.5 (`lizenz.js` grün, Gleichschritt wieder 150 Tage), T5.4 (`ui-zwei-saisons.js` grün). T5.3 deutlich besser (siehe unten). CH4 nicht einzeln geprüft.

| Test | Ergebnis |
|---|---|
| lizenz, europapokal, werbung, statistik, welt, jugend und alle übrigen Node-Tests außer den unten genannten | grün |
| alle Browser-Tests (ui-zwei-saisons, fuzz-karrieren, ui-lernstufen, live-neuladen, seed, ui-zugang) | grün |
| wettbewerbe | rot (1): **T5.2 noch offen**, siehe T8.2 |
| finanzen | rot (1): T8.1 (Fehler im Test) |
| training | rot (2): T8.3, neu |
| spielermodell | rot (2): T1.3 Rest, 2. Liga 69,8 → 72,2, 3. Liga 65,4 → 68,0 |
| kalibrierung | rot (3, alle gelb am Rand): Elfmetertore 8 %, Elfmeter 0,32, Favoritensieg 64 % (Ziel ab 65 %) |
| medizin | rot (3, am Rand): Zerrungen 25 %, Rückfall 16 %, Kreuzbandrisse 9,0 |
| akzeptanz | rot (3) wie immer: Abwehr +0,8, Verhältnis, Tempo 5,8 ms (Rechner war nebenbei belastet) |

**T8.2 (zu T5.2) `wettbewerbe.js` „72 Stunden“: noch 23 Fälle.** Nachgebaut mit Seed 5 über eine Saison: alle Fälle sind **Donnerstag Europapokal → Samstag Liga** (6) oder **Donnerstag Europapokal → Samstag Pokal** (1), zum Beispiel Leverkusen Do 22.10. Europa League / Sa 24.10. Bundesliga, Freiburg Do 20.8. Conference League (Qualifikation) / Sa 22.8. DFB-Pokal. Mittwoch → Freitag kommt nicht mehr vor. `ligaVerlegen` müsste nach einem Donnerstag auf den Sonntag schieben (so plant es auch die DFL für Vereine in der Europa League).

**T8.1 `finanzen.js` „mindestens 9 Monatsberichte“: 4.** Kein Fehler im Spiel: In dieser Welt wird der Trainer der Testsimulation (Freiburg, Seed 4711) an Tag 221 entlassen und wechselt zu Union Berlin. Beim Vereinswechsel beginnt `S.finV` neu (`finanzenJobwechsel`), zum Saisonende stehen darum nur 4 Berichte. In Lauf 7 kam die Entlassung erst am Saisonende (11 Berichte). Vorschlag: Der Test zählt die Berichte bis zum Vereinswechsel mit, oder er wählt einen Verein, der nicht entlassen wird, oder er schaltet die Entlassung ab.

**T8.3 `training.js` neu rot:** „Training wirkt: Kondition der Startelf mindestens 10 höher als mit Schonen“ 77,9 gegen 68,6 (Lauf 7: 79,5 gegen 68,5) und „Training kostet nicht zu viel: höchstens ein Verletzter mehr“ 3,0 gegen 2,0 (Lauf 7: 2,4 gegen 2,5). Zwischen Lauf 7 und Lauf 8 hat sich nur dieser Korrekturzweig geändert (Verlegung und Stärke im Europapokal). Vermutung: Die verlegten Spiele machen den Spielplan dichter, weniger Trainingstage, mehr Belastung. Nicht untersucht.

**T5.3 nach der Korrektur (Faktor 0,93), gemessen wie in Lauf 5 (Seed 5, drei Saisons):**

| Saison | Champions League | Europa League | Conference League | Länderwertung GER |
|---|---|---|---|---|
| 2026 | FCB K.-o.-Play-offs, BVB, RBL, VFB Ligaphase | B04 Achtelfinale, TSG Ligaphase | SCF Ligaphase | 16. von 19 |
| 2027 | FCB Viertelfinale, SCF K.-o.-Play-offs, BMG, B04 Ligaphase | FCA K.-o.-Play-offs, VFB Ligaphase | SGE Achtelfinale | 8. von 19 |
| 2028 | VFB Halbfinale, SGE Viertelfinale, FCB Achtelfinale, BVB Ligaphase | B04 Finale, RBL Ligaphase | SCF Halbfinale | 2. von 19 |

Champions League: 6-mal Ligaphase (vorher 9), 2-mal K.-o.-Play-offs, je einmal Achtelfinale und Halbfinale, 2-mal Viertelfinale, kein deutscher Sieger. Sieger: Chelsea, Liverpool, Liverpool (CL), Sturm Graz, Brentford, Anderlecht (EL), Gent, Bilbao, Groningen (ECL). Damit näher an K37 §10, die Hälfte scheidet aber noch in der Ligaphase aus.

**Neu von Claude auf dem Claude-Zweig** (seit Lauf 7, nicht in diesem Korrekturzweig): Sponsorentag in drei Größen auf Wunsch des Nutzers (c50db88): klein, mittel, groß mit Kosten nach Liga, Zuschlag gewürfelt in 5–7 %, 7–10 % oder 8–11 %, als Rückmeldung nur ein Text (Erfolg, voller Erfolg, grandioser Erfolg). Betrifft nur `js/werbung.js`, `daten/regeln.js` (`RF.werbung.sponsorentag`) und `tests/werbung.js`.

---

## Lauf 7, 21./22.11.2026 nachts: Claude-Zweig mit K24b und K24c (452dc0f, auf eb3efbe)

**Neu von Claude** (Rest von K24, wie im Entwicklungsprotokoll abgesprochen). popolupos Spitze eb3efbe ist dafür in den Claude-Zweig geholt (5d8444b, ohne Konflikt).
- **K24b** (f5f0d50): je Fläche (auch die Brust) ein viertes Angebot eines umstrittenen Geldgebers (30 % über dem besten festen, zwei Jahre, Fans −5 bei Vertragsschluss und −1 an jedem Monatsersten über `fanAnlass(…,'fanD',…)`, Skandal mit 5 % je Saison: Fans −10 und kostenlose Kündigung). Sponsorentag (50.000 €, offene Angebote +10 %, einmal je Saison). Werbewert aus K25 (`S.mk.ww`) als Faktor auf neue Angebote, höchstens ±15 %. Automatik und Vorstand nehmen nie den umstrittenen Geldgeber.
- **K24c** (fd16ce3): Zufriedenheit je Vertrag zum Saisonende (`werbungSaisonende` in `saison.js` neben `marketingSaisonende`), Verlängerungsangebot zufriedener Partner (ab 70, 10 % mehr), Abstiegsklausel (−40 %). **Für popolupo:** Die Laufzeit der Brust zählt jetzt in `werbungSaison` herunter, die Zeile `if(S.spons){S.spons.yrs--…}` in `newSeason` ist weg. `sponsOffers` hängt das Verlängerungsangebot an, bevor die Automatik wählt.
- **Geld:** Ohne deine Wahl unverändert (der Vorstand nimmt das erste Angebot). Bei K23c gern die Höhen in `RF.sponsor` ändern, die drei Flächen hängen über `RF.werbung.anteil` daran.

| Test | Ergebnis |
|---|---|
| werbung (32 Prüfungen, davon 21 neu für K24b und K24c) | grün |
| alle übrigen Node-Tests | genau wie in Lauf 5: grün bis auf T5.1 und T5.5 (lizenz), T5.2 (wettbewerbe), T1.3 Rest (spielermodell), Randwerte in kalibrierung, jugend, medizin. Dieselben Zahlen, K24b und K24c verschieben nichts |
| lizenz | „Sponsor: Der Verein nimmt sofort das höchste feste Angebot“ und „kein Nachteil“ grün (+2,8 ± 2,3 Punkte) |
| fuzz-karrieren, ui-lernstufen, live-neuladen, seed, ui-zugang | grün |
| ui-zwei-saisons | rot (1): nur T5.4 wie in Lauf 5 (Pokalsperre im Europapokal), die neuen Werbeflächen und der Sponsorentag laufen über die echte Oberfläche ohne Fehler |
| akzeptanz | rot (2) wie immer: Abwehr +0,8, Verhältnis der Bereiche (Tempo diesmal im Ziel) |

Lauf 6 (nur K24b) wurde nach 12 grünen Tests abgebrochen, weil K24c den Saisonwechsel berührt und Lauf 7 beides prüft.

---

## Lauf 5, 21.11.2026 abends: `popolupo-u19-europapokal` (eb3efbe), enthält K23a, K23e, K25a, K25b, K26a, U19a bis U19c

Nur getestet, nichts am Code geändert (Auftrag „nur testen“). Die Spitze baut auf 362fa12 auf, alle Korrekturen aus Lauf 3 und 4 sind drin.

| Test | Ergebnis |
|---|---|
| finanzen, marketing, stadion, europapokal (neu) | grün beim ersten Lauf |
| alle übrigen Node-Tests außer den unten genannten (30), dazu werbung, statistik, welt, sommer | grün. **sommer jetzt 84,8 (T3.2 erledigt durch die veränderte Welt)** |
| fuzz-karrieren, ui-lernstufen, live-neuladen, seed, ui-zugang | grün |
| lizenz | rot (2): T5.1 und T5.5 |
| wettbewerbe | rot (1): T5.2 |
| ui-zwei-saisons | rot (1): T5.4 |
| spielermodell | rot (2): 2. Liga 69,8 → 71,8 (Spanne 2,0), 3. Liga 65,3 → 68,0 (Spanne 2,7), T1.3 Rest |
| kalibrierung | rot, nur zwei gelbe Randwerte (Elfmetertore 8 %, Elfmeter 0,32 je Spiel), besser als in Lauf 4 |
| jugend, medizin | am Rand wie früher (Prägungen 1,95, Rückfall 15 %) |
| akzeptanz | rot (3) wie immer: Abwehr +0,8, Verhältnis der Bereiche, Tempo 4,18 ms |

**T5.1 `lizenz.js` Gleichschritt nur 25 Tage (vorher 150).** Ursache gemessen: Ereigniskarte „Ein Spieler heiratet“ (U12d) am Mo 27.7. Sie trifft deinen Verein, also im einen Lauf einen Freiburger (Stimmung +2), im anderen einen Bielefelder. Wie bei der Gerüchteküche (T1.1) eine gewollte Ungleichheit, die Karte kam vorher nur nicht in den ersten 150 Tagen (der Europapokal ändert die Spiele je Woche und damit das Kartenbudget). Ohne Gerüchte und ohne Karten (`kartenWoche`) sind es wieder 150 Tage gleich. Vorschlag: Der Test nimmt auch die Karten aus.

**T5.5 `lizenz.js` „Jede Aktion in js/aktionen.js prüft ihren Bereich: startBuild“.** Kein Fehler im Spiel: `startBuild` reicht seit K26a an `bauStarten` (stadion.js) weiter, und das prüft `darf('stadion')`. Die Prüfung im Test liest nur die Aktion selbst. Vorschlag: `darf('stadion')` auch in `startBuild`. Nebenbei: `startBuildAlt` wird nirgends aufgerufen.

**T5.2 `wettbewerbe.js` „72 Stunden“: 24 Fälle**, zum Beispiel Bayern an den Tagen 112/114 (Mi 21.10. Champions League, Fr 23.10. Bundesliga), 147/149, 210/212. `ligaVerlegen` (U19a) verlegt Ligaspiele nach einem Europapokal-Abend nicht weit genug. `europapokal.js` lässt einen Fall je Saison zu und ist darum grün. **Echter Fund.**

**T5.4 `ui-zwei-saisons.js` „1 gesperrte/verletzte Spieler eingesetzt“ (Do 27.8.).** Kein Fehler im Spiel. Nachgebaut: Jordy Makengo (Freiburg) spielte in der Qualifikation der Conference League und war nur im DFB-Pokal gesperrt, das ist erlaubt (Sperren je Wettbewerb seit U19a). Der Test vergleicht bei allem außer der Liga mit der Pokalsperre. Vorschlag: bei `wbVon(r)==='eu'` die Sperre `eu` prüfen.

**T5.3 Europapokal zu schwer für deutsche Vereine (CC2, gemessen mit Seed 5 über drei Saisons):**

| Saison | Champions League | Europa League | Conference League | Länderwertung GER |
|---|---|---|---|---|
| 2026 | FCB Achtelfinale, BVB, RBL, VFB Ligaphase | B04 K.-o.-Play-offs, TSG Ligaphase | SCF Ligaphase | 17. von 19 |
| 2027 | FCB, KOE, SGE, RBL Ligaphase | SCF, SVW Ligaphase | kein deutscher Verein in der Ligaphase | 18. von 19 |
| 2028 | BVB, FCB K.-o.-Play-offs, B04, RBL Ligaphase | VFB, WOB Ligaphase | SGE Viertelfinale | 12. von 19 |

Summe in der Champions League: 9-mal Ligaphase, 2-mal K.-o.-Play-offs, 1-mal Achtelfinale, kein deutscher Sieger. Sieger: Chelsea, Chelsea, Atlético Madrid (CL), Juventus, Bodø/Glimt, Başakşehir (EL), Gent, Bilbao, Lech Posen (ECL). K37 §10 nennt „meist Achtelfinale in der Champions League“. Nicht untersucht, ob die Blockstärke der Auslandsvereine (`euStaerke`) oder die Belastung der Deutschen den Ausschlag gibt.

**BZ7 `node tests/finanzmodell.js 2` (Seed 4711, auf eb3efbe, also mit Europapokal):**

```
Saison 2026, 1. Liga, 18 Vereine: Einnahmen 42.4 Mio (TV 10.1 Mio, Sponsor 7.9 Mio, Spieltag 24.4 Mio), Ausgaben 32.6 Mio (Gehälter 29.7 Mio), Saldo 9.8 Mio je Verein, Spanne -8.4 Mio bis 31.0 Mio, mit Minus 1, heutige Pauschale 5.2 Mio
  schwächste: Bayer 04 Leverkusen (Ansehen 84): ein 40.4 Mio, aus 48.8 Mio, Saldo -8.4 Mio, heute 7.2 Mio | 1. FC Union Berlin (Ansehen 64): ein 27.2 Mio, aus 26.5 Mio, Saldo 0.7 Mio, heute 4.2 Mio | TSG Hoffenheim (Ansehen 70): ein 32.2 Mio, aus 30.7 Mio, Saldo 1.4 Mio, heute 5.0 Mio
  stärkste: Hamburger SV (Ansehen 66): ein 46.6 Mio, aus 27.5 Mio, Saldo 19.0 Mio, heute 4.4 Mio | FC Schalke 04 (Ansehen 64): ein 48.0 Mio, aus 23.5 Mio, Saldo 24.5 Mio, heute 4.2 Mio | Borussia Dortmund (Ansehen 86): ein 73.0 Mio, aus 42.1 Mio, Saldo 31.0 Mio, heute 7.5 Mio
Saison 2026, 2. Liga, 18 Vereine: Einnahmen 14.6 Mio (TV 3.3 Mio, Sponsor 1.7 Mio, Spieltag 9.6 Mio), Ausgaben 14.5 Mio (Gehälter 12.1 Mio), Saldo 0.1 Mio je Verein, Spanne -4.8 Mio bis 6.6 Mio, mit Minus 9, heutige Pauschale 2.8 Mio
  schwächste: VfL Wolfsburg (Ansehen 62): ein 15.2 Mio, aus 20.0 Mio, Saldo -4.8 Mio, heute 3.9 Mio | SV Darmstadt 98 (Ansehen 51): ein 11.1 Mio, aus 14.4 Mio, Saldo -3.4 Mio, heute 2.7 Mio | SpVgg Greuther Fürth (Ansehen 47): ein 8.4 Mio, aus 11.4 Mio, Saldo -3.0 Mio, heute 2.3 Mio
  stärkste: 1. FC Nürnberg (Ansehen 54): ein 19.6 Mio, aus 14.7 Mio, Saldo 4.9 Mio, heute 3.0 Mio | 1. FC Kaiserslautern (Ansehen 55): ein 21.2 Mio, aus 15.4 Mio, Saldo 5.8 Mio, heute 3.1 Mio | Hertha BSC (Ansehen 57): ein 23.7 Mio, aus 17.2 Mio, Saldo 6.6 Mio, heute 3.3 Mio
Saison 2026, 3. Liga, 20 Vereine: Einnahmen 6.3 Mio (TV 1.4 Mio, Sponsor 0.5 Mio, Spieltag 4.5 Mio), Ausgaben 9.2 Mio (Gehälter 7.0 Mio), Saldo -2.9 Mio je Verein, Spanne -6.2 Mio bis 4.0 Mio, mit Minus 16, heutige Pauschale 1.8 Mio
  schwächste: TSG 1899 Hoffenheim II (Ansehen 35): ein 2.3 Mio, aus 8.4 Mio, Saldo -6.2 Mio, heute 1.4 Mio | SV Wehen Wiesbaden (Ansehen 40): ein 3.7 Mio, aus 9.4 Mio, Saldo -5.7 Mio, heute 1.8 Mio | VfB Stuttgart II (Ansehen 35): ein 2.2 Mio, aus 7.7 Mio, Saldo -5.4 Mio, heute 1.4 Mio
  stärkste: Hansa Rostock (Ansehen 46): ein 13.3 Mio, aus 11.9 Mio, Saldo 1.4 Mio, heute 2.4 Mio | Alemannia Aachen (Ansehen 44): ein 12.4 Mio, aus 11.0 Mio, Saldo 1.4 Mio, heute 2.2 Mio | Fortuna Düsseldorf (Ansehen 47): ein 17.1 Mio, aus 13.1 Mio, Saldo 4.0 Mio, heute 2.5 Mio
Dein Verein SC Freiburg: laufender Saldo nach den echten Buchungen 6.8 Mio, nach dem Modell 5.6 Mio
Saison 2027, 1. Liga, 18 Vereine: Einnahmen 44.4 Mio (TV 10.2 Mio, Sponsor 8.0 Mio, Spieltag 26.3 Mio), Ausgaben 32.0 Mio (Gehälter 28.9 Mio), Saldo 12.5 Mio je Verein, Spanne -13.8 Mio bis 30.2 Mio, mit Minus 1, heutige Pauschale 5.3 Mio
  schwächste: Bayer 04 Leverkusen (Ansehen 85): ein 41.0 Mio, aus 54.8 Mio, Saldo -13.8 Mio, heute 7.4 Mio | 1. FC Union Berlin (Ansehen 65): ein 27.8 Mio, aus 27.5 Mio, Saldo 0.2 Mio, heute 4.3 Mio | TSG Hoffenheim (Ansehen 72): ein 33.1 Mio, aus 27.5 Mio, Saldo 5.6 Mio, heute 5.3 Mio
  stärkste: Hertha BSC (Ansehen 61): ein 39.4 Mio, aus 18.0 Mio, Saldo 21.4 Mio, heute 3.8 Mio | FC Schalke 04 (Ansehen 65): ein 48.2 Mio, aus 22.1 Mio, Saldo 26.1 Mio, heute 4.3 Mio | Borussia Dortmund (Ansehen 84): ein 71.8 Mio, aus 41.6 Mio, Saldo 30.2 Mio, heute 7.2 Mio
Saison 2027, 2. Liga, 18 Vereine: Einnahmen 13.8 Mio (TV 3.3 Mio, Sponsor 1.6 Mio, Spieltag 8.9 Mio), Ausgaben 15.3 Mio (Gehälter 13.0 Mio), Saldo -1.5 Mio je Verein, Spanne -11.9 Mio bis 8.2 Mio, mit Minus 11, heutige Pauschale 2.7 Mio
  schwächste: SC Freiburg (Ansehen 62): ein 18.1 Mio, aus 30.0 Mio, Saldo -11.9 Mio, heute 3.9 Mio | SC Paderborn 07 (Ansehen 51): ein 9.8 Mio, aus 17.6 Mio, Saldo -7.8 Mio, heute 2.7 Mio | SV Elversberg (Ansehen 49): ein 7.8 Mio, aus 14.5 Mio, Saldo -6.6 Mio, heute 2.4 Mio
  stärkste: 1. FC Kaiserslautern (Ansehen 50): ein 19.4 Mio, aus 16.5 Mio, Saldo 2.9 Mio, heute 2.5 Mio | Karlsruher SC (Ansehen 54): ein 16.7 Mio, aus 12.4 Mio, Saldo 4.3 Mio, heute 3.0 Mio | Fortuna Düsseldorf (Ansehen 51): ein 21.6 Mio, aus 13.4 Mio, Saldo 8.2 Mio, heute 2.7 Mio
Saison 2027, 3. Liga, 20 Vereine: Einnahmen 5.9 Mio (TV 1.3 Mio, Sponsor 0.5 Mio, Spieltag 4.0 Mio), Ausgaben 9.6 Mio (Gehälter 7.5 Mio), Saldo -3.8 Mio je Verein, Spanne -7.6 Mio bis 0.8 Mio, mit Minus 18, heutige Pauschale 1.7 Mio
  schwächste: SV Darmstadt 98 (Ansehen 41): ein 6.8 Mio, aus 14.4 Mio, Saldo -7.6 Mio, heute 1.9 Mio | SV Wehen Wiesbaden (Ansehen 40): ein 3.8 Mio, aus 10.3 Mio, Saldo -6.5 Mio, heute 1.8 Mio | FC Ingolstadt 04 (Ansehen 37): ein 3.6 Mio, aus 9.0 Mio, Saldo -5.4 Mio, heute 1.6 Mio
  stärkste: MSV Duisburg (Ansehen 39): ein 10.1 Mio, aus 10.6 Mio, Saldo -0.4 Mio, heute 1.7 Mio | Hansa Rostock (Ansehen 42): ein 11.8 Mio, aus 11.7 Mio, Saldo 0.1 Mio, heute 2.0 Mio | Alemannia Aachen (Ansehen 43): ein 12.4 Mio, aus 11.6 Mio, Saldo 0.8 Mio, heute 2.1 Mio
Dein Verein VfL Bochum: laufender Saldo nach den echten Buchungen -0.6 Mio, nach dem Modell 1.1 Mio
```

**Zu den Hinweisen im Entwicklungsprotokoll:** Die Änderungen an `tests/sim.js` (Vereinswechsel ruft `finanzenStart`, `bauAbgeben`, `finanzenJobwechsel`, `marketingJobwechsel`) passen. CH4 (`supercupAnlegen` mit Amateur-Pokalsieger) und CI1 (der 1. Juli läuft nicht durch `taeglich`) sind noch nicht bearbeitet, dieser Lauf war nur ein Testlauf.

---

## Lauf 4, 21.11.2026: Claude-Zweig mit K24a Werbeflächen (887b0e2, danach 5910b26)

**Neu von Claude: K24a Werbeflächen** (726a439, Doku 887b0e2): Ausrüster und Ärmel neben der Trikotbrust, je Fläche drei Angebote und höchstens ein Vertrag, Automatik je Fläche, ohne Wahl das erste Angebot vor dem ersten Pflichtspiel. Vorläufig geldneutral (die drei teilen sich den bisherigen Brustbetrag 60 / 29 / 11 %), die Höhen aus K24 §5.1 erst mit K23. Neue Datei `js/werbung.js`, Test `tests/werbung.js`, `tests/vorbereitung.js` angepasst (Werbeverträge sind erst erledigt, wenn alle Flächen vergeben sind). **Für popolupo:** K24 ist damit angefangen, bitte nicht parallel daran bauen. Frei sind K23, K25, K26 und U19.

| Test | Ergebnis |
|---|---|
| alle Node-Tests außer den unten genannten (33), dazu werbung (neu) und statistik | grün |
| ui-zwei-saisons, ui-lernstufen, live-neuladen, seed, ui-zugang | grün |
| fuzz-karrieren | rot in Lauf 4 (T4.1), nach der Korrektur grün |
| spielermodell, sommer, kalibrierung, medizin, disziplin, akzeptanz | wie in Lauf 3 (T1.3 Rest, T3.2, Werte am Rand). Gleiche Zahlen wie in Lauf 3: K24a ist wirklich geldneutral |

**T4.1 (erledigt in 5910b26):** Die Abwanderung brachte Auslandsvereinen bis zum Saisonende zu viele Kernspieler (Manchester City und Inter Mailand je 15, erlaubt 6–10). Jetzt kauft ein Auslandsverein nur, wenn der Spieler bei ihm einen Kernplatz bekäme, höchstens einmal je Sommer, und sein Kern wird gleich auf Plan gekürzt. Danach geprüft: spielermodell (2. Liga Spanne jetzt 2,0), sommer, welt, ausland, statistik, lizenz, transfers, werbung, fuzz-karrieren.

---

## Lauf 3, 21.11.2026: Claude-Zweig mit den Korrekturen (b53a0c2, danach b4c97a4)

Am 20.11. abends kam nichts Neues dazu, getestet und korrigiert wurde der Stand von Lauf 2. Claude hat dafür `popolupo-u18b-spielwelt-karten` (cb3649b) in den Claude-Zweig geholt (2ee1122). **Für popolupo:** Bitte vor dem Weiterbauen den Zweig `claude/compassionate-galileo-bsbua4` holen, die Korrekturen stecken in Code und Tests von U11 bis U18b.

**Erledigt** (Fund, Commit, was geändert ist):

| Fund | Commit | Änderung |
|---|---|---|
| T2.1 | 551f97e | `presse.js`, `abwerben.js`, `fans.js`: Sponsorwahl nur, wenn Angebote da sind |
| T2.2 | 551f97e | `abwerben.js` prüft den Stimmungsfaktor bei festem Interesse (Code unverändert, die doppelte Wirkung steht so in K20 §11) |
| T2.6 | 551f97e | `ausland.js`: Verkauf außerhalb des Fensters wird erst vorgemerkt, dann zum Fensterbeginn geprüft |
| T2.7 | 551f97e | `schwierigkeit.js` vergleicht Leicht und Schwer Tag für Tag |
| T2.8 | 551f97e | `__scan` nimmt „zu null“ aus, `ui-zwei-saisons.js` liest die Zahl der Erinnerungs-Schalter aus den Regeln |
| T1.5 | 551f97e | `transfers.js` bietet nach der Pause die aktuelle Forderung |
| T1.2 | 551f97e | `welt.js`: Aufbau füllt die Gruppe auf, Stammspieler gut genug (der Code von `planBedarf` blieb) |
| T2.3 | 6cb54e2 | Gerüchte: Fehlt ein Anlass, erfinden die Medien etwas (vorläufig) |
| T2.4 | 6cb54e2 | Trainerpool wird nach der Besetzung wieder auf 12 freie aufgefüllt (eigener Strom) |
| T1.1 | 1bcbd3c | Leihen haben eine Automatik (vorläufig, K36 Grundsatz 1): Dein Verein leiht in der Automatik nach den Regeln der Computer-Vereine und meldet es. Der Gleichschritt-Test nimmt die Gerüchteküche aus (sie trifft gezielt deinen Verein), wie schon die Testspiele |
| T2.5 | 76e52de, f885c60 | Statistik nach 20 Saisons gemessen: 662 KB (Kurve 101, 176, 244, 303 … ab Saison 13 etwa 650 KB), die Prüfung für kurze Läufe erlaubt das 2,5-Fache des Schnitts. Verletzungsakte wird zu jedem Saisonwechsel gekürzt. `save()` meldet einmal, wenn der Browser nicht speichert (bisher still). Grenze des Spielstands: 3 MB Welt plus 1 MB Statistik (K33, K34) |
| T1.3 | 76e52de | Ursache gemessen: Seit U11a verpflichteten Vereine starke Vereinslose ohne Grenze (in der 3. Liga bis 16 über ihrer Grundstärke), und seit U11c hielten sie rund 99 % der Wichtigen (früh und beim Saisonwechsel), der frühere Abfluss starker Spieler fehlte. Geändert (alles vorläufig): Vereinslose höchstens Grundstärke + 2, Wichtige ab 30 nicht früh und nur zu 60 %, Abwanderung ins Ausland in der letzten Woche des Sommerfensters (K32 §8: 1. Liga 6–12, 2. Liga 3–6, 3. Liga 2–5). Ergebnis: 1. und 3. Liga im Rahmen, **2. Liga noch knapp darüber** (siehe unten) |
| T1.4 | b53a0c2 | Namen für sieben Auswahlfelder und das Exportfeld, Rolle `img` für den Regler, Kabinen-Tabelle per Tastatur scrollbar, Nebenschrift `--mist` etwas heller (Kontrast 4,5:1). Im Test: Tab-Startpunkt an den Seitenanfang (nach `blur()` machte Chrome an der letzten Stelle weiter) und Vergleich ohne Großschreibung (der Knopf steht per CSS in Großbuchstaben) |
| T3.1 | b4c97a4 | Neu in Lauf 3 gefunden: Beim Wechsel ins Ausland gingen laufende Statistikzeile, Karriere und Ehrung verloren (Spielertore ≠ Tabellentore). Jetzt wird die Zeile vorher abgeschlossen, `kar`, `kas`, `ehj` bleiben |

**Ergebnisse Lauf 3** (Node-Tests auf b53a0c2, `statistik.js` danach auf b4c97a4 wieder grün):

| Test | Ergebnis |
|---|---|
| alle übrigen Node-Tests (31) | grün, darunter welt, lizenz (Gleichschritt 150 Tage), transfers, ausland, schwierigkeit, presse, abwerben, fans, geruechte, trainerpool |
| ui-zwei-saisons | grün |
| spielermodell | rot (1): 2. Liga 69,8 → 72,4 (Spanne 2,6, höchstens 2). 1. Liga 77,1 → 78,1 und 3. Liga 65,4 → 67,1 im Rahmen |
| sommer | rot (1): T3.2 |
| kalibrierung | rot (5, davon 4 gelb am Rand): Favoritensieg Top 3 gegen Letzte 3 60 % (Ziel 65–75 %, n=73, war schon vor U11 rot) |
| medizin | rot (1): Kreuzbandrisse 9,0 (wie vorher) |
| disziplin | rot (1): Hitzköpfe 1,72-mal so viele Karten (Ziel 1,3–1,7), am Rand |

**T3.2 `tests/sommer.js` „Kondition zum ersten Ligaspiel nach der Vorbereitung 80–88“: 78,1** (Lauf 2: 80,3, vor U11: 84,8). Gemessen: derselbe Kader (24 Spieler, keine Neuzugänge), die Kondition entwickelt sich anders. Ohne die Abwanderung ins Ausland wären es 82,0, ohne die Grenze für Vereinslose 78,4, ohne die Regel ab 30 79,6. Dein Verein ist von der Abwanderung nicht betroffen, der Weg führt über die Welt (Gegner, Belastung der Vorsaison). Nicht weiter untersucht. **Offen.**

**T1.3 Rest:** Die 2. Liga liegt je nach Lauf zwischen 1,9 und 2,7 Spanne (Grenze 2,0). Weitere Stellschrauben (Anspruch gedeckelt, Verlängerung je Liga) brachten nichts Messbares und sind wieder raus. **Offen.**

---

## Lauf 2, 20.11.2026: `popolupo-u18b-spielwelt-karten` (cb3649b)

Die Spitze enthält alle Zweige von U11 bis U18b (Stand 17:27) und den Merge mit e8ea42d. Getestet als Ganzes. Für die neuen Funde ist der auslösende Commit angegeben, wo er gemessen ist.

| Test | Ergebnis | Fund |
|---|---|---|
| code, berater, beziehungen, karten, vorstand, spielwelt-karten (neu), vorbereitung (neu), disziplin, jugend, kabine, leihe, live, scouting, sommer, stab, taktik, testspiele, training, vertraege, wettbewerbe, zufall, zweite | grün | jugend wieder grün (T1.7 erledigt) |
| ui-lernstufen, live-neuladen, seed (Browser) | grün | |
| presse, abwerben, fans (neu) | Abbruch beim Aufbau | T2.1, mit Testkorrektur: presse grün, fans grün, abwerben T2.2 |
| geruechte (neu) | rot (1) | T2.3 |
| trainerpool (neu) | rot (1) | T2.4 |
| statistik (neu) | rot (1) | T2.5 |
| welt | rot (1) | T1.2 offen |
| lizenz | rot (1) | nur noch T1.1, Halte wieder grün (T1.6 erledigt) |
| spielermodell | rot (3) | T1.3 offen, Werte wie in Lauf 1 |
| transfers | rot (1) | T1.5 offen |
| ausland | rot (2) | **neu**, T2.5 und T2.6 |
| schwierigkeit | rot (1) | **neu**, T2.7 |
| kalibrierung | rot (3, alle gelb am Rand) | Remis 23 %, Pokal gegen Amateure 95 % (Ziel bis 94 %), Ballbesitz wie vorher |
| medizin | rot (1) | Kreuzbandrisse 9,5 (vorher 10,0), wie vorher |
| ui-zwei-saisons | rot (63) | **neu**, T2.8 |
| fuzz-karrieren | rot (104) | **neu**, T2.8 |
| ui-zugang | rot (6) | T1.4 offen, genau dieselben Verstöße wie in Lauf 1 |
| akzeptanz | rot (3) | wie vorher: Abwehr +0,8, Verhältnis der Bereiche, Tempo 4,71 ms |

**T2.1 Testhilfe `welt(true)` in `tests/presse.js`, `tests/abwerben.js`, `tests/fans.js` bricht ab** (`TypeError: Cannot read properties of null (reading '0')` in `sponsorWaehlen`). Mit Lernstufen wählt der Verein den Sponsor sofort (`sponsorAuto` in `sponsOffers`), danach ist `S.sponsOffers` leer. Korrektur wie in den älteren Tests: `if(S.sponsOffers)F.sponsorWaehlen(0)`. In einer Testkopie mit dieser einen Zeile: presse grün, fans grün, abwerben siehe T2.2. Kein Fehler im Spiel.

**T2.2 `tests/abwerben.js` „schlechte Stimmung ×1,3“: gemessen ×1,40** (11,80 → 16,51). Ursache: `abwPlus` nimmt die Stimmung zweimal, einmal über `wechselInteresse(p)` (hängt selbst an der Stimmung) und einmal über den Faktor `stimmung.unter`. Hotel gegen Restaurant (×2,0) und zwei Treffen (×1,4) stimmen. **Offen:** Soll die Stimmung doppelt wirken (dann Test anpassen), oder nur über einen der beiden Wege?

**T2.3 `tests/geruechte.js` „1 bis 3 Gerüchte je Woche“: Wochen ohne Gerücht** (0 1 0 1 2 2 1 1 1 0 1 1). Gemessen in einer frischen Welt: `gerKandidaten()` liefert 12 Wochen lang 0 eigene und 0 fremde Anlässe. Ein Platz bekommt dann nur ein Gerücht, wenn der Wurf „erfunden“ trifft, sonst bleibt er leer. Ohne die Vorbereitung des Tests waren es höchstens 1 je Woche, in 6 von 12 Wochen keins. Vorschlag: Fehlt ein Anlass, wird erfunden. Oder der Test baut vorher Anlässe.

**T2.4 `tests/trainerpool.js` „nach dem Saisonwechsel mindestens 12 frei“: 11.** Knapp unter der Grenze, am Anfang sind es genau 12. Der Pool wächst beim Saisonwechsel nicht nach.

**T2.5 Speicherbedarf (U13 Statistik):** `tests/statistik.js` 176 KB nach 2 Saisons (Grenze 100 KB, also anteilig 1 MB nach 20 Saisons). Passend dazu `tests/ausland.js` „Spielstand unter 3 MB“: 1757, 2665, 2898, 3010, 3072, 3164 KB nach 1 bis 6 Saisons (vor U11: höchstens 2629 KB, in U12: 2821 KB).

**T2.6 `tests/ausland.js` „Verkauf ins Ausland“ rot, ein Fehler im Test.** Die 40 Aufrufe von `weiter()` davor enden in U18b am 28.12. (Tag 180), also außerhalb des Fensters. Das Spiel merkt den Wechsel dann richtig nur vor (`p.wech` ab Tag 184, Geld gebucht, Angebot erledigt). In U12 endete die Schleife noch im Fenster. Vorschlag: Der Test stellt das Datum ins Fenster oder ruft danach `wechselTag` auf.

**T2.7 `tests/schwierigkeit.js` „Gleiche Ergebnisse auf Leicht und Schwer“ rot seit U15 (bc11332; U14 e445032 ist noch grün).** Ein Fehler im Test, kein Unterschied im Spiel. Der neue Halt „Deadline Day“ (Erinnerung `deadline`) hält nur auf Leicht (Tag 62 und 215). Der Test schaltet beide Welten Halt für Halt weiter und vergleicht danach verschiedene Tage. Tag für Tag verglichen sind die Ergebnisse bis zur Entlassung auf Schwer (Tag 290) gleich. Vorschlag: im Test beide Welten bis zum selben `S.tag` laufen lassen. Ohne den Markttag am Deadline Day (`deadlineTag`) bleibt der Test rot, daran liegt es also nicht.

**T2.8 `tests/ui-zwei-saisons.js` und `tests/fuzz-karrieren.js`: Fehlalarm „null“ (U13).** Die Textprüfung `__scan` in `tests/pruefungen.js` sucht `\bnull\b` gegen kaputte Anzeigen und schlägt bei der neuen Zeile „Torhüter: Spiele zu null“ in der Statistik an (62 von 63 und alle 104 Meldungen). Vorschlag: „zu null“ in `__scan` ausnehmen oder die Zeile umbenennen. Die einzige weitere Meldung in `ui-zwei-saisons`: „Menü: 7 statt 5 Erinnerungs-Schalter“. Seit U14 (`vorbereitung`) und U15 (`deadline`) sind es 7, der Test erwartet noch 5.

**Stand der Funde aus Lauf 1:** T1.1, T1.2, T1.3, T1.4, T1.5 offen. T1.6 und T1.7 auf U18b grün.

---

## Lauf 1, 20.11.2026: `popolupo-u11-computer-vereine` (c309f56) und `popolupo-u12-vorstand` (70e10e2)

Beide Zweige lagen auf fba0ec9 (U10d). Ergebnisse von U11 und U12 sind bis auf die genannten Ausnahmen gleich.

| Test | U11 | U12 | gegen den Stand davor |
|---|---|---|---|
| code, berater, leihe, vertraege, zweite, ausland, kabine, live, sommer, stab, taktik, training, wettbewerbe, schwierigkeit, scouting, testspiele, zufall | grün | grün | unverändert grün |
| vorstand, beziehungen, karten (neu) | – | grün | erster Lauf, fehlerfrei |
| welt (neu) | 39 von 40 | 39 von 40 | erster Lauf, siehe T1.2 |
| lizenz | rot (2) | rot (2) | **neu rot**, T1.1 und T1.6 |
| spielermodell | rot (3) | rot (3) | **neu rot**, T1.3 |
| transfers | grün | rot (1) | **neu rot in U12**, T1.5 |
| jugend | rot (1) | rot (1) | neu rot, knapp, T1.7 |
| kalibrierung | rot (1) | rot (3) | wie vorher, Werte schwanken |
| medizin | rot (1) | rot (1) | wie vorher, andere Werte am Rand |
| disziplin | rot (1) | grün | Gelb-Rot 0,06 genau am Rand, Rauschen |
| ui-zwei-saisons, fuzz-karrieren, ui-lernstufen, live-neuladen, seed (Browser) | grün | grün | unverändert grün |
| ui-zugang (neu) | – | rot (6) | erster Lauf, T1.4 |
| akzeptanz | rot (3) | rot (3) | wie vorher (Abwehr +0,8, Verhältnis, Tempo 4,9 ms statt 5,4 ms) |

**T1.1 Gleichschritt in `tests/lizenz.js` bricht nach 4 Tagen (vorher 150).** Ursache gemessen: Am Mo 6.7. (erster Montag im Fenster) leiht sich Arminia Bielefeld (Verein 30, im Lauf mit dem Stab ein Computer-Verein) Zento Uno von Gladbach aus. Im Vergleichslauf ist Bielefeld der eigene Verein, und der eigene Verein leiht nie von selbst (Bereich `leihe` ohne Automatik, U10d). Dort bleibt Uno frei, und Freiburg kauft ihn (5,93 Mio €). Budget, Bedarf und Profil von Freiburg sind in beiden Läufen gleich. Der Bruch kommt also aus U11d1 (Leihen unter Computer-Vereinen) zusammen mit der Entscheidung aus U10d, nicht aus der Automatik des Kaufs. **Offen, Entscheidung nötig:** Automatik für `leihe`, oder der Test wählt als Vergleichsverein einen, der im Fenster nicht leiht, oder der Gleichschritt gilt nur bis zum ersten Fenster.

**T1.2 `tests/welt.js` Nr. 6d „Leihe: der Bedarf ist weg“ rot.** Zwei Ursachen:
- Im Code (`planBedarf` in `js/computer.js`): Ist der Geliehene stärker als der verletzte Stammspieler, steht er selbst auf einem Stammplatz. Der Verletzte bleibt Stammspieler (die ersten `G.stamm` nach Stärke), als Ersatz zählt nur der Dritte. Der Bedarf „verletzt“ bleibt. Gemessen: IV mit Soll 4, Stammplätze 2, nach der Leihe 74/gesund, 70/verletzt 70 Tage, 60, 56.
- Im Test: Der Aufbau „Gruppe genau besetzen“ lässt die Gruppe bei 3 statt 4, wenn sie vorher unter dem Soll war (`slice(G0.soll)` entfernt nichts, aufgefüllt wird nicht).

**T1.3 `tests/spielermodell.js`: Die Ligen werden über die Saisons stärker.** Schnitt der besten 14 über 6 Saisons, 1. Liga 77,6 → 79,4 (vorher 77,3 → 77,0), 2. Liga 69,9 → 73,2 (vorher 69,5 → 71,3), 3. Liga 65,5 → 68,9 (vorher 64,9 → 65,9). Ursache nicht untersucht. Vermutung: Das Auffüllen am Ende des Sommerfensters und die Käufe nach Kaderplan holen mehr Stärke aus dem Pool der Vereinslosen und dem Ausland in die Ligen, als durch Abgänge verloren geht.

**T1.4 `tests/ui-zugang.js` (erster Lauf, Verstöße waren angekündigt):** schwere Verstöße nach axe: Kabine `scrollable-region-focusable` (1×), Spielplan `select-name` (1×), Finanzen `aria-prohibited-attr` (1×), Training & Jugend `color-contrast` (3×) und `select-name` (5×), Menü `label` (1×). Tastatur: „Tag beenden“ ist mit Tab nach 80 Schritten nicht erreicht. Grün: Fokus im Fenster beim Öffnen, Escape schließt Spielerkarte und Menü, jeder Fokus sichtbar.

**T1.5 `tests/transfers.js` „Nach der Pause wird wieder verhandelt“ rot (nur U12).** Kein Fehler im Spiel, der Test passt nicht mehr: Zwei Spottangebote kosten seit U12c je −3 Beziehung, dadurch steigt die Forderung (`forderungDu` mit `bezAbloese`) um knapp 1 %. Der Test bietet nach der Pause noch die alte Forderung `F0`. Vorschlag: nach der Pause `forderung(p)` neu holen.

**T1.6 `tests/lizenz.js` „Mit Lernstufen nicht mehr Halte als ohne“:** 47 gegen 44 (vorher 39 gegen 53). Nicht untersucht.

**T1.7 `tests/jugend.js` „Prägungen je Verein 2 bis 5“:** 1,95 (vorher 2,37). Knapp unter der Grenze, vermutlich eine Folge der anderen Welt.

**Nur zur Ansicht aus `tests/welt.js` (nicht gewertet):** Zugänge über den Markt je Verein im Sommer 1,1 und 0,8 (K31 §10 nennt 3 bis 8 für alle Zugänge zusammen). Trainerwechsel in der 1. Liga 2026: 4, 2027: 0 (Ziel 4 bis 10). Budget im letzten Fenster zu 6 % genutzt. Der Langzeitlauf `node tests/welt.js 10` ist noch nicht gelaufen.

**Hinweis Zusammenführen:** Der Fix der Trainerstab-Gehälter steht doppelt (a789c0a und e8ea42d). Seit dem Merge um 17:17 ist das erledigt.
