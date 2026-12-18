# Usability: Ergebnisse (K40)

Hier landen die Funde der automatischen Prüfungen (`tests/ui-zugang.js`, UX1) und später die Ergebnisse der Runden mit Menschen (K40, PLAN §4).

## UX1, automatische Prüfungen

**Stand 26. November 2026:** `tests/ui-zugang.js` lief beim Tester in Lauf 10 (566ae45, mit axe-core 4.10.2) **grün**, also ohne Verstöße „serious“ oder „critical“ (`tests/testprotokoll.md`). Die einzelnen leichteren Funde stehen dort nicht. Beim nächsten Lauf bitte hier eintragen:

- Datum, Stand (Commit), ob axe-core dabei war.
- Je Ansicht die schweren Verstöße (serious, critical) mit Regel und Anzahl.
- Die übrigen Funde (moderate, minor) als Liste.
- Tastatur: Zahl der Tab-Schritte bis „Tag beenden“, Funde zum Fokus.

| Datum | Stand | Ansicht | Regel | Schwere | Anzahl | Status |
|---|---|---|---|---|---|---|
| 26.11.2026 | 566ae45 (Lauf 10) | alle Ansichten | – | serious/critical | 0 | grün, leichtere Funde nicht protokolliert |

## Runden mit Menschen (K40 §11)

Leitfaden mit Aufgaben, Beobachtungsbogen, Fragebogen SUS und Auswertung: `konzepte/K40-usability.md` §11. **Stand 26. November 2026: noch keine Runde.**

| Runde | Datum | Stand | Personen | SUS im Schnitt | Aufgaben ohne Hilfe geschafft | wichtigste Probleme |
|---|---|---|---|---|---|---|
| 1 | – | – | – | – | – | noch nicht durchgeführt |
## UX2, Seitenkontext und Unterreiter (18.12.2026, popolupo)

Wunsch des Nutzers: ein Thema je Ansicht. Stehen verschiedene Themen auf einer Seite (Beispiel: Sponsorenverhandlungen neben den Nachrichten), bekommt die Seite Unterreiter.

**Messung:** neue Probe `flutlicht-tools/seitenkontext.js` in Edge, 1280×860. Für das Büro und jede Kachel misst sie Kartenüberschriften, Wörter, Bedienelemente, Bildschirmlängen, Teile-Leisten, Schrift unter 12 px und Klickflächen unter 24 px. Gemessen mit Hoffenheim an Tag 60. Dazu Bildschirmfotos (`schau.pl`).

- Jede Ansicht passt auf einen Bildschirm (1,0, Spielplan 1,1).
- **Mehrere Themen auf einer Seite:**
  - **Post:** links offene Entscheidungen (Zielgespräch, Trikotsponsor, Werbeangebote), rechts die Nachrichten.
  - **Nachwuchs:** Jugendarbeit, Jugendkader, Zweite Mannschaft und Talente in drei Spalten. Die Tabelle der Zweiten war rechts abgeschnitten, die Knöpfe „Zu den Profis“ waren nur halb zu sehen.
  - **Pokal:** DFB-Pokal und Europapokal nebeneinander. Die Kacheln oben galten nur für den DFB-Pokal.
- **Bewusst ohne Unterreiter:**
  - Aufstellung: Elf, Spielfeld und Taktik gehören zur Spielvorbereitung und werden zusammen gebraucht, wie im Genre üblich.
  - Training: Testspiele und Trainingslager haben schon eine eigene Leiste.
  - Medien, Finanzen, Sponsoren, Kabine: jeweils ein Thema.

**Umgesetzt:** Baustein `seitenTeile()` in `js/ansichten.js`. Die Leiste steht über dem Inhalt, ein Teil ist sichtbar, und die Wahl gilt bis zum Neuladen.
- **Post:** „Nachrichten“ und „Zu erledigen (Zahl)“. Standard sind die Nachrichten, sie gelten erst als gelesen, wenn man sie sieht.
- **Nachwuchs:** „Jugend“ (Jugendarbeit und Jugendkader), „Zweite Mannschaft“ (volle Breite, nichts mehr abgeschnitten), „Talente bis 21“.
- **Pokal:** „DFB-Pokal“ (mit den Kacheln) und „Europapokal“. Die Kachel Europapokal öffnet den Europapokal, die Kachel DFB-Pokal den DFB-Pokal.

Test: `tests/ansichten-rauch.js` zeichnet jeden Teil und prüft die Leiste (222 Prüfungen grün, auf dbb38a1 rot). Grün sind außerdem:
- Seitentests `post`, `wege`, `layout` und `texte`;
- `europapokal`, `jugend` und `zweite`.

Der Seitentest `axe` läuft hier nicht, weil axe-core nicht installiert ist.

## UX3, Abgleich mit dem Design-Konzept (18.12.2026, popolupo)

Geprüft wurde der Code gegen K35b §14 (mit §13), K35e und K35. Grundlage war ein Lese-Audit ohne Änderungen.

**Ohne Fund:**
- Vereinsfarbe nur für Identität (Wappen, Gesichter, Sitze, Wimpel, Torjubel).
- Jede Ansicht hat den gemeinsamen Kopf mit „◀ Büro“ und Schnellwahl.
- Keine eingebetteten Schriftgrößen unter 12 px.

**Umgesetzt (Status nie nur als Farbe):**
- **Tabelle:** Die Zonen haben immer Zeichen (▲ Champions League oder Aufstieg, △ Europa League, ◆ Relegation, ▼ Abstieg). Vorher gab es die Zeichen nur im Kontrastmodus. Die Legende nennt Zeichen statt Farben.
- **Spielplan und Kalender:** Ergebnisse mit S, U oder N wie in der Formzeile, dazu ein Hinweis mit dem Wort.
- **Aufstellung:** Eine falsche Position hat auch auf dem Feld ein Zeichen, „!“ bei Gelb und „✕“ bei Rot, wie die Kachel-Zeichen. Vorher gab es nur einen farbigen Ring und in der Liste für beide Stufen ⚠.
- **Kader:** Der Gehaltsrahmen hat ✓, ! oder ✕, über 110 % mit „keine Käufe“.
- **Kopf:** Die Vorstandsleiste nennt den Zustand („Vorstand: zufrieden“) und nutzt dieselben Grenzen wie die Büro-Kachel. Vorher war die Leiste ab 30 rot, während die Kachel „unzufrieden“ sagte.

**Umgesetzt (Einheitlichkeit):**
- Umschalter in Statistik (Liga, Seiten) und beim Dauerkarten-Rabatt als Segmentleiste mit `aria-pressed` statt gelbem Hauptknopf. Vorher hatte die Seite zwei gelbe Knöpfe.
- Live-Wechsel: „Abbrechen“ links, „Wechseln“ rechts (K35e §8).
- Reglerwerte in Nunito statt VT323 (K35b §14.2), die Schieber in den hellen Farben.
- Links in der Akzentfarbe. Rote Zähler, Kapitänsabzeichen und Warntöne nehmen die Farbvariablen.
- Kaderliste: Ein langer Ausfalltext schob die Spalte „bis“ aus der Karte. Jetzt kürzt er mit „…“, der volle Text steht im Hinweis.

**Bewusst offen:**
- Etwa 60 feste Farbwerte für helle Tönungen, Papier-Tabellen und Positionsfarben. Sie sehen richtig aus und ändern nichts Sichtbares.
- Die Büroszene mit fest eingestellten Schriften: eine Zeichnung.
- Kleine Beschriftungen (Tabellenköpfe 11 px, Transfermarkt 10 px). Das Konzept nennt keine Mindestgröße, und die Ansichten passen auf einen Bildschirm. Wer mehr braucht, stellt am Zahnrad 115 % oder 130 % ein.
- Die Zeitung bleibt als Ausnahme in Georgia und Times New Roman, im Konzept vermerkt.

**Test:** `tests/ansichten-rauch.js` prüft den Vorstand im Kopf, die Tabellenlegende, S/U/N im Spielplan und das Zeichen am Gehaltsrahmen. Ergebnis: 225 Prüfungen grün, auf 7c0496b 22 rot. Ebenfalls grün:
- Seitentests `layout`, `wege` und `texte`;
- `statistik`, `fans`, `live` und `taktik`.

## UX4, Klickflächen (18.12.2026, popolupo)

Gemessen mit `seitenkontext.js` und danach im Seitentest `layout` über jede Ansicht und jeden Unterreiter: Klickflächen unter 24 × 24 px (WCAG 2.2, 2.5.8).

**Funde:**
- Papierkorb in der Post, 21-mal.
- Die vier AUTO-Schalter der Aufstellung.
- „ganze Spielerkarte ›“ in den Transfers.
- Häkchen mit Text (Testspiele live ansehen, Rückruf im Winter): Das Label war niedriger als 24 px.

**Behoben:**
- Papierkorb mindestens 28 × 28 px.
- AUTO-Schalter mindestens 26 px hoch.
- Link-Knopf und Häkchen-Labels mindestens 24 px hoch.

**Test:** `tests/layout-seite.js` prüft jetzt auch die Klickflächen im Kopf und in der Ansicht. Ausgenommen sind Links im Fließtext, und bei Häkchen zählt das Label. Ergebnis grün, auf 6e2b244 34 Funde.

**Vorschlag für Menschen-Runden (K40):**
- Die Aufgaben aus K40 bleiben.
- Neu wäre je Runde eine Frage: Wo hast du etwas gesucht und es unter einem Unterreiter gefunden?

Daraus sieht man, ob die Unterreiter aus UX2 gefunden werden.

