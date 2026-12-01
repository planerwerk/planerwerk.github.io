# Quellen: Kaderdaten 2026/27

**Nur für die private Alpha. Vor einer Veröffentlichung muss geklärt sein, ob diese Daten im Spiel stehen dürfen.**

- **Datei:** `tm-kader-2026.csv`
- **Quelle:** transfermarkt.de, Kaderseiten Saison 2026/27 (erweiterte Kaderansicht, je Verein eine Seite)
- **Abrufdatum:** 30.11.2026, mit Claude in Chrome auf dem Rechner des Nutzers (gelieferte Datei `kader_2026_27_v3.csv`)
- **Hintergrund:** Entscheidung des Nutzers vom 30.11. zu D1 und D2, siehe `konzepte/K35c-spielgefuehl.md`
- **Umfang:** 3166 Spieler aus 114 Vereinen. Das sind die 36 Vereine der 1. und 2. Bundesliga und zusätzlich Premier League, LaLiga, Serie A und Ligue 1.

| Liga | Vereine | Spieler | ohne Marktwert | ohne Aussehen | ohne Vertragsende |
|---|---:|---:|---:|---:|---:|
| 1. Bundesliga | 18 | 513 | 3 | 190 | 91 |
| 2. Bundesliga | 18 | 522 | 21 | 257 | 175 |
| Premier League | 20 | 549 | 3 | 196 | 16 |
| LaLiga | 20 | 518 | 1 | 194 | 0 |
| Serie A | 20 | 578 | 0 | 294 | 15 |
| Ligue 1 | 18 | 486 | 16 | 232 | 13 |

## Format

UTF-8 ohne BOM, Trennzeichen Semikolon, Zeilenende LF. Datumsangaben im Format JJJJ-MM-TT. Eine leere Zelle heißt, dass der Wert auf der Seite fehlt (bei den Aussehen-Spalten: kein Foto). Gegenüber der gelieferten Datei sind nur BOM und Windows-Zeilenenden entfernt, der Inhalt ist unverändert.

| Spalte | Inhalt |
|---|---|
| `liga`, `verein` | wie auf der Seite |
| `name` | voller Spielername |
| `geburt` | Geburtsdatum |
| `position` | wie auf der Seite (z. B. Innenverteidiger) |
| `nation` | erste Flagge, als Ländername |
| `groesse_cm` | Größe in cm |
| `fuss` | rechts, links, beidfüßig |
| `im_team_seit`, `vertrag_bis` | Datum |
| `marktwert_eur` | Marktwert in Euro als ganze Zahl |
| `haut` | 0 bis 7 (0 sehr hell … 7 sehr dunkel), Stufen wie `haut` in `daten/aussehen.js` |
| `haar` | 0 schwarz, 1 dunkelbraun, 2 braun, 3 hellbraun, 4 dunkelblond, 5 blond, 6 rot (wie `haar` in `daten/aussehen.js`), dazu `keine` bei Glatze |
| `glatze` | 1 oder leer (40 Spieler, bei allen steht `haar` = `keine`) |
| `grau` | 1 oder leer (3 Spieler) |
| `bart` | 0 keiner, 1 kurz, 2 voll |
| `braue` | `schwarz`, `braun`, `blond`, `rot` (Wort, keine Zahl). `keine` ist möglich, wurde aber nirgends vergeben. |
| `spieler_id` | Transfermarkt-Spieler-ID, für den späteren Abgleich mit `daten/spieler.js` |

## Aussehen

Die Aussehen-Spalten sind grobe Stufen für die Comic-Gesichter. Claude hat sie nach dem kleinen Porträt in der Kadertabelle geschätzt. Es sind Spielwerte und keine Aussage über Menschen. Bilder wurden nicht gespeichert.

- **Brauen:** Bei 314 Spielern mit hellbraunen, dunkelblonden, blonden, roten oder grauen Haaren oder mit Glatze wurde die Braue einzeln im Bild bewertet. Dabei kamen auch gebleichte Haare mit schwarzen Brauen heraus. Bei den übrigen 1489 Spielern ist die Braue aus der Haarfarbe abgeleitet: schwarz wird schwarz, dunkelbraun und braun werden braun. Dunkel gefärbte Haare sind damit nicht ausgeschlossen.
- **Ausnahme:** Dani Olmo und Filip Ugrinic haben `grau` = 1, aber keinen Wert bei `haar`, obwohl ein Foto da ist. Christopher Trimmel hat `grau` = 1 und `haar` = 1.

## Im Spiel (seit 1.12.2026, popolupo)

- `flutlicht-tools/tm-abgleich.pl` ordnet die Zeilen der 1. und 2. Bundesliga den echten Spielern in `daten/spieler.js` zu. Grundlage sind der Name (ohne Akzente, Reihenfolge egal, ähnliche Umschrift) und das Alter.
- Das Werkzeug schreibt `daten/spieler-tm.js` (`TM_SPIELER`). 1008 von 1011 Spielern sind zugeordnet.
- Die Datei wird erzeugt, nicht von Hand bearbeitet. Nach einer neuen CSV-Datei das Werkzeug erneut laufen lassen.
- Die Premier League, LaLiga, Serie A und die Ligue 1 nutzt das Spiel noch nicht. Die Auslandsvereine haben weiter erfundene Spieler.
- Vor einer Veröffentlichung:
  - `daten/spieler-tm.js` und den Eintrag in `index.html` entfernen, oder die Rechtslage klären.
  - Das Spiel läuft ohne die Datei wie vorher.
