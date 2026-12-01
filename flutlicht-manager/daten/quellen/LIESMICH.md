# Quellen: Kaderdaten 2026/27

**Nur für die private Alpha. Vor einer Veröffentlichung muss geklärt sein, ob diese Daten im Spiel stehen dürfen.**

- **Datei:** `tm-kader-2026.csv`
- **Quelle:** transfermarkt.de, Kaderseiten Saison 2026/27 (erweiterte Kaderansicht, je Verein eine Seite)
- **Abrufdatum:** Stammdaten und Marktwerte am 30.11.2026 (gelieferte Datei `kader_2026_27_v3.csv`). Aussehen in einem zweiten Durchgang, übernommen am 01.12.2026 (gelieferte Datei `aussehen_2026_27.csv`). Beides mit Claude in Chrome auf dem Rechner des Nutzers.
- **Hintergrund:** Entscheidung des Nutzers vom 30.11. zu D1 und D2, siehe `konzepte/K35c-spielgefuehl.md`
- **Umfang:** 3166 Spieler aus 114 Vereinen. Das sind die 36 Vereine der 1. und 2. Bundesliga und zusätzlich Premier League, LaLiga, Serie A und Ligue 1.

| Liga | Vereine | Spieler | ohne Marktwert | ohne Foto | ohne Vertragsende |
|---|---:|---:|---:|---:|---:|
| 1. Bundesliga | 18 | 513 | 3 | 0 | 91 |
| 2. Bundesliga | 18 | 522 | 21 | 1 | 175 |
| Premier League | 20 | 549 | 3 | 1 | 16 |
| LaLiga | 20 | 518 | 1 | 8 | 0 |
| Serie A | 20 | 578 | 0 | 2 | 15 |
| Ligue 1 | 18 | 486 | 16 | 23 | 13 |

## Format

UTF-8 ohne BOM, Trennzeichen Semikolon, Zeilenende LF. Datumsangaben im Format JJJJ-MM-TT. Eine leere Zelle heißt: Der Wert fehlt auf der Seite, oder er war im Porträt nicht sicher zu erkennen. Die beiden gelieferten Dateien sind über `spieler_id` zusammengeführt. Vereins- und Spielernamen stammen aus der ersten Datei.

### Stammdaten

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
| `spieler_id` | Transfermarkt-Spieler-ID, für den Abgleich mit `daten/spieler.js` |

### Aussehen

Grobe Stufen für die Comic-Gesichter, geschätzt von Claude nach dem Porträt auf der Kaderseite. Es sind Spielwerte und keine Aussage über Menschen. Bilder wurden nicht gespeichert. Was Claude nicht sicher erkannt hat, ist leer.

Farben (für `haarfarbe`, `bartfarbe`, `brauenfarbe`): schwarz, dunkelbraun, braun, hellbraun, dunkelblond, blond, rot, grau.

| Spalte | Werte |
|---|---|
| `foto` | ja, nein (nein: nur ein Platzhalter auf der Seite, alle Aussehen-Spalten leer) |
| `haut` | 0 bis 7 (0 sehr hell … 7 sehr dunkel), Stufen wie `haut` in `daten/aussehen.js` |
| `haarfarbe` | Farbe (nur die Farbe, nicht Länge oder Frisur), bei Glatze leer |
| `haarlaenge` | glatze, rasiert, kurz, mittel, lang |
| `haarstruktur` | glatt, wellig, lockig, kraus |
| `frisur_extra` | seiten_kurz (Undercut, Fade), dutt, zoepfe (Braids, Dreadlocks), irokese, sonst leer |
| `geheimratsecken` | 1 oder leer |
| `bart` | kein, stoppeln, schnauzer, ziegenbart (= Goatee), schnauzer_ziegenbart (nicht verbunden), ring (rund um den Mund verbunden), vollbart |
| `schnauzer` | schmal, breit (nur bei schnauzer, schnauzer_ziegenbart, ring) |
| `bartfarbe` | Farbe, bei `bart` = kein leer |
| `brauenfarbe` | Farbe |
| `brauen_dicke` | duenn, mittel, kraeftig |
| `gesichtsform` | schmal, normal, breit |
| `augen` | dunkel, hell (nur eingetragen, wenn klar zu erkennen) |

Hinweise zum zweiten Durchgang:

- Bei 3131 Spielern gibt es ein Foto, bei 35 nur einen Platzhalter. Im ersten Durchgang fehlte das Aussehen bei 1363 Spielern, vermutlich weil die Porträts noch nicht nachgeladen waren (Beispiel Nathaniel Brown).
- `augen` ist bei 1625 von 3131 Spielern mit Foto eingetragen, sonst war die Farbe im kleinen Bild nicht sicher zu erkennen.
- `ziegenbart` und `ring` wurden nirgends vergeben.
- Lücken bei vorhandenem Foto: 39-mal `haarfarbe`, 7-mal `bartfarbe`.

## Abgleich mit `daten/spieler.js`

- **Datei:** `abgleich-spieler.csv`, gleiches Format wie oben, eine Zeile je Spieler im Spiel (1038). Zugeordnet über Verein, Namen und Alter am 1.7.2026.
- **Spalten:** `kurz` (Vereinskürzel im Spiel), `spiel_name`, `spiel_alter`, `spiel_nation`, `treffer`, `spieler_id`, `tm_name`, `tm_verein`, `tm_alter`, `hinweis`

| `treffer` | Anzahl | Bedeutung |
|---|---:|---|
| exakt | 1014 | gleicher Name (ohne Akzente verglichen) |
| umgestellt | 2 | Vor- und Nachname vertauscht (koreanische Namen) |
| nachname_alter | 7 | gleicher Nachname, Alter passt (z. B. Vinícius Souza / Vini Souza) |
| teilname_alter | 2 | ein Name steckt im anderen, Alter passt (z. B. Jordan Siebatcheu / Jordan) |
| aehnlich_alter | 9 | andere Umschrift, Alter passt (z. B. Juchym Konoplja / Yukhym Konoplia) |
| von_hand | 1 | Budu Siwsiwadse / Budu Zivzivadze |
| keiner | 3 | nicht im Profikader bei transfermarkt: Naba Mensah (Leverkusen), Tristan Spranger (Hoffenheim), Ivan Knežević (Kaiserslautern) |

Alle Treffer außer „exakt“ sind von Hand geprüft. Der erste Abgleich (1.12.2026) hat in `daten/spieler.js` Fehler gefunden, die dort am selben Tag berichtigt wurden: zwei Vereinsnamen als Spieler („SV Eintracht Trier“ bei Holstein Kiel, „FSV Basdorf Jugend“ bei Energie Cottbus) entfernt, das Alter von Isac Lidberg, Francis Onyeka, Marcus Mathisen und Jacob Rasmussen nach dem Geburtsdatum berichtigt und 29 Spieler ergänzt, die nur bei transfermarkt im Kader standen (Stärke aus Marktwert und Alter geschätzt).

## Im Spiel: `daten/echt.js`

Aus beiden Dateien entsteht `daten/echt.js`: je echtem Spieler Transfermarkt-ID, Marktwert, Vertrag bis, im Verein seit und Aussehen. Das Spiel nimmt den Marktwert als Startwert (REGELN.spieler.marktwert.echt), den Vertrag statt der gewürfelten Laufzeit und das Aussehen statt der gewürfelten Gesichtsteile. „Im Verein seit“ steht auf der Spielerkarte. Das Gehalt rechnet das Spiel weiter aus der Stärke.

Auffällig beim Marktwert: Bei 44 Spielern ist der echte Wert kleiner als ein Zehntel des Spielwerts, bei 37 größer als das Fünffache. Fast alles junge Spieler, deren geschätzte Stärke nicht zum Wert passt (z. B. Mikey Moore, Stärke 54, echt 18 Mio. €; Malek El Mala, Stärke 71, echt 0,25 Mio. €). Dort lohnt ein Blick auf die Stärke in `daten/spieler.js`.

## Werkzeuge

Aus `flutlicht-manager/`, nach einer Änderung an `daten/spieler.js` oder an den Rohdaten:

```
python3 daten/quellen/werkzeuge/abgleich.py
python3 daten/quellen/werkzeuge/echt_erzeugen.py
```

`abgleich.py` braucht Node.js zum Lesen der Spieldaten. Der Ordner `daten/quellen` kommt nicht mit in die Windows-App (`desktop/kopieren.js`).
