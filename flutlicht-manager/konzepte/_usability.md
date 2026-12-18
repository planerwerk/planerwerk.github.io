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

