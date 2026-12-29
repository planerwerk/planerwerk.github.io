# K46 Handy: Gesten, Zurück-Taste und was eine Android-App braucht

Stand 24.12.2026, Claude. Anlass: Der Nutzer will die Android-App (Ordner `android/`, seit c1b7718) nebenbei testen und fragt, ob Gesten sinnvoll funktionieren: Rechtsklick gleich langes Drücken, Zurück, und was man bei einer Handy-App beachten sollte.

## 1. Befund vorher

- **Rechtsklick:** Das Spiel nutzt keinen (kein `contextmenu` im Code). Ein langes Drücken als Rechtsklick hätte also nichts ausgelöst.
- **Hinweise beim Überfahren:** 175 Stellen mit `title` und die ⓘ mit `data-tip`. Mit der Maus sieht man sie beim Überfahren, mit dem Finger nie (die ⓘ zeigen ihren Text immerhin beim Tippen). Das ist die eigentliche Lücke auf dem Handy.
- **Ziehen in der Aufstellung:** HTML-Ziehen (`draggable`) geht mit dem Finger nicht verlässlich. Es gibt aber den Weg ohne Ziehen: Platz antippen, Spieler wählen (`aufstWahl`). Bleibt so.
- **Zurück-Taste:** In der ersten APK schloss sie nur ein Fenster mit ✕ und suchte einen Knopf, den es nicht gibt. Aus einer Ansicht ging die App sofort in den Hintergrund.
- **Ränder:** Mit targetSdk 35 zeichnet Android 15 jede App bis unter Status- und Navigationsleiste ([Android 15, Verhaltensänderungen](https://d.android.com/about/versions/15/behavior-changes-15)). Der Kopf des Spiels hätte unter der Uhr gelegen.
- **Hintergrund:** Das Spiel speichert schon beim Verstecken der Seite (`visibilitychange`, js/hilfen.js) und schaltet den Ton ab (js/klang.js). Das Live-Spiel lief im Hintergrund aber weiter.
- **Schon gut:** Viewport und Umbrüche für schmale Bildschirme, Klickflächen mindestens 24 px (ui-layout), Größe am Zahnrad wirkt auch in der App (CSS-Zoom), Speichern als Datei, Dateiauswahl beim Laden.

## 2. Gebaut

| Thema | Lösung | Wo |
|---|---|---|
| Langes Drücken | 0,5 s liegen lassen zeigt den Hinweis (`title` oder `data-tip`) als Feld über dem Finger, kurzes Vibrieren. Der Knopf löst danach nicht aus. Verrutschen über 10 px oder Scrollen bricht ab. Gilt für jeden Finger, auch im Handy-Browser. | `js/handy.js` |
| Zurück-Taste | `appZurueck()`: 1. Hinweis zu, 2. alles, was Escape schließt (Szene, Auswahlliste, Fenster mit ✕), 3. Fenster ohne ✕ (Entscheidung nötig) bleibt offen mit „Erst entscheiden, dann geht es weiter.“, 4. „◀ Zurück“ der Ansicht (zum Beispiel im Einstieg), 5. ins Büro. Im Büro geht die App in den Hintergrund (nicht beenden). Android fragt das Spiel über `OnBackPressedCallback`: Ab targetSdk 36 ruft Android `onBackPressed` nicht mehr auf ([Android 16](https://developer.android.com/about/versions/16/behavior-changes-16)). | `js/handy.js`, `MainActivity.java` |
| Kontextmenü, Textauswahl | In der App kein Menü des Systems und keine Textauswahl beim langen Drücken, außer in Eingabefeldern. Kein grauer Schimmer beim Tippen. Im Browser bleibt alles wie bisher. | `css/spiel.css` (`html[data-app]`) |
| Ränder | Ab Android 11 zeichnet die App bis an den Rand und hält Statusleiste, Navigationsleiste, Kamera-Aussparung und Tastatur selbst frei. Dahinter die Farbe der Seite, Symbole hell oder dunkel passend (`appFarbe()` nach jedem Wechsel der Darstellung). | `MainActivity.java`, `js/handy.js` |
| Hintergrund | Die WebView meldet der Seite den Wechsel in den Hintergrund nicht (Fund im Gerätetest). Darum ruft die App `appSichtbar(false/true)`: Die Seite gilt dann als versteckt, Ton aus und Speichern laufen wie im Browser. Danach stehen die Zeitgeber still (`pauseTimers`): Das Live-Spiel hält an, solange die App nicht zu sehen ist. | `MainActivity.java`, `js/handy.js` |
| Bildschirm wach | Solange ein Live-Spiel läuft, geht der Bildschirm nicht aus (`appWach`, `FLAG_KEEP_SCREEN_ON`). Angehalten oder vorbei: wieder normal. | `js/live.js`, `js/handy.js` |
| Absturz der Seite | Stürzt die WebView ab (zum Beispiel Speicher knapp), baut die App sie neu auf, statt zu schließen. Der Spielstand liegt als Datei. | `MainActivity.java` |
| Drehen | Drehen lädt die Seite nicht neu (`configChanges`). Hoch und quer erlaubt. | `AndroidManifest.xml` |

## 3. Geprüft

- `tests/ui-handy.js` (Browser auf 412 × 915 mit echten Touch-Ereignissen): langes Drücken, Tippen, Zurück in allen Stufen, Kontextmenü, Textauswahl, Bildschirm wach.
- `tests/android-geraet.js` (echte App im Emulator Android 15, API 35, WebView Chrome 124, 1080 × 2400; GitHub Actions, Job `geraetetest`): echte Eingaben über adb (langes Drücken, Tippen, Zurück-Taste, Drehen), Intro überspringen, Ränder, Hintergrund (Sichtbarkeit, stehende Zeitgeber). Bildschirmfotos als Artefakt „Android-Geraetetest“. Stand 8d115fa: 19 von 19 grün.
- **Funde nur auf dem Gerät** (im Browsertest unsichtbar):
  1. Die WebView meldet `visibilitychange` nicht: Musik wäre im Hintergrund weitergelaufen. Behoben mit `appSichtbar`.
  2. Nach einem langen Drücken schickt Android keinen Klick. Die Klicksperre blieb stehen und schluckte das nächste Tippen. Behoben, `ui-handy.js` prüft das jetzt.
  3. Android meldet langes Drücken nach 0,5 bis 1,1 s als `contextmenu` (Zeigerart touch), ohne Abbruch der Zeiger-Ereignisse. Das Spiel nimmt beides als Auslöser, was zuerst kommt.
  4. Beim Start läuft das Intro-Video (im Browsertest aus wegen `navigator.webdriver`). Die Zurück-Taste überspringt es.
- Die Messwerte: Statusleiste 128 px, Navigationsleiste 63 px, das Spiel liegt dazwischen. Quer 866 × 364 CSS-Pixel ohne seitliches Scrollen.

## 4. Noch offen (nicht gebaut)

- ~~**Hover-Stile bleiben nach dem Tippen hängen**~~ Erledigt 29.12.2026 (popolupo): die 14 Regeln, die nur aus `:hover` bestehen, stehen in `@media (hover:hover)`; gemischte mit `:focus-visible` oder `:active` bleiben.
- **Klickflächen:** Das Spiel prüft 24 px (WCAG-Mindestmaß). Android empfiehlt 48 dp. Kleine Symbole im Kopf liegen dazwischen. Erst nach dem Test des Nutzers entscheiden.
- **Ziehen in der Aufstellung mit dem Finger:** nicht nötig, solange Antippen und Wählen geht.
- **Größe der APK** (130 MB, vor allem Videos und Szenen): Für den Play Store wären App Bundles mit nachgeladenen Teilen nötig. Für Testfassungen egal.
- **Signatur:** Testschlüssel, offen im Repository. Für einen Store bräuchte es einen geheimen Schlüssel.
- **Schriftgröße des Systems:** Die App folgt ihr nicht (`setTextZoom(100)`), damit nichts umbricht. Dafür gibt es die Größe am Zahnrad.
