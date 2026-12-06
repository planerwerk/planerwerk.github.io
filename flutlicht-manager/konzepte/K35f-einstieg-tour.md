# K35f – Einstieg und Tour ohne Stolpern (Welle 5f)

Stand 4.12.2026, Claude. Grundlage: dritter Test des Nutzers auf popolupo-alpha dd8154c und die Prüfung `konzepte/_einstieg-pruefung.js` (Lauf 39). Bau: popolupo. Test: Claude.

Der Nutzer hat nach der Tour aufgehört („zu verbuggt, mach erstmal Tests“). Er testet erst weiter, wenn die Punkte unten erledigt sind und die Prüfung grün ist.

## 1. Rückmeldung (N97 bis N110)

- **N97 Alter und Hautton im Bild:** Mit 60 Jahren sieht der Trainer nicht wie 60 aus. Ton 4 und Ton 5 zeigen genau dieselbe Person.
- **N98 Hautton als Text:** „Ton 4“ sagt nichts. Besser Farbfelder, nach rechts dunkler, ohne Text.
- **N99 Mehr Wahl als Bilder:** Gibt es mehr Möglichkeiten als Bilder, geht es nicht auf. Locken gibt es zum Beispiel mit 60 nicht.
- **N100 Bart:** Der Bart muss dieselbe Person ändern. Er darf nicht zufällig eine neue Person zeigen, die nur halb passt.
- **N101 Frauen:** Bei Frauen ist es noch schlimmer, und man kann einen Bart wählen.
- **N102 Vereinsauswahl:**
  - Es gibt einen Scrollbalken.
  - Beim Aussuchen springt das Bild, weil das Ziel eingeblendet wird. Das Feld soll schon vorher da sein.
  - Muss man bei Standardgröße überhaupt scrollen?
- **N103 Vereinsinfos:** Weniger Text, mehr Bilder. Ein Bild vom Stadion mit der Größe daneben, die Gründung direkt unter dem Wappen.
- **N104 Weibliche Form:** Prüfen, wo man sie braucht, wenn man eine Frau spielt.
- **N105 Artikel:** „Willkommen beim VfL Wolfsburg“, nicht „bei“. Je nach Verein heißt es „beim“, „bei der“ oder „bei“.
- **N106 Präsident:**
  - „Später reden“ fällt weg: Entweder ist es eine Antwort, oder man muss durch.
  - Ein gelber Knopf am Schluss passt, aber „Auf gute Zusammenarbeit“ klingt auf dem Knopf fehl am Platz.
- **N107 Tour, Schritt 1:**
  - „Tour beenden“ oder „Schritt überspringen“? Was man tun soll, ist nicht klar.
  - Alles außer dem Ziel soll leicht grau sein.
- **N108 Tour, Schritt 3:** „Erst den Platz anklicken“: Welcher Platz? Der Nutzer hat auf die blau gerahmte Kachel mit dem Fußballplatz geklickt, danach passierte nichts.
- **N109 Tour, Schritt 3 zu 4:** Beim Ziehen eines Spielers vom Platz auf die Bank geht plötzlich das Fenster mit den Sponsoren auf.
- **N110 Selbst prüfen:** Solche Fehler prüft Claude vorher selbst, bevor der Nutzer testet.

## 2. Befund (Lauf 39, gemessen auf dd8154c)

### Gesichtswahl

Die Pfeile bieten 22.400 Kombinationen je Geschlecht: 7 Alter, 8 Hauttöne, 8 Haarfarben, 10 Frisuren und 5 Bärte.

| Prüfung | Mann | Frau |
|---|---|---|
| verschiedene Bilder, die überhaupt vorkommen | 38 | 40 |
| Frisur passt nicht zum Bild | 79 % | 78 % |
| Haarfarbe passt nicht | 53 % | 56 % |
| Bart passt nicht | 66 % | 80 % |
| Alter mehr als 5 Jahre daneben | 14 % | 11 % |
| „Locken“ oder „Afro“ ab 55 gewählt, Bild ohne Locken | 89 % | 92 % |
| ein Schritt beim Hautton ändert nichts | 43 % | 43 % |
| ein Schritt beim Bart ändert nichts | 83 % | 100 % |
| ein Schritt beim Bart zeigt eine andere Person | 17 % | 0 % |
| Bart wählbar | ja | **ja** |

- **Fall des Nutzers:** Mann, 60 Jahre, Ton 4 und Ton 5 ergeben beide `tr_m_h3_a55_jacke_v2`, also 55 Jahre und Hautstufe 3.
- **Ursache:** Die Wahl hat 8 Hauttöne, die Bilder aber nur 5 Stufen. Haare und Bart wählt man frei, die Bilder haben sie fest. Das Spiel sucht nur das „nächstbeste“ Bild (`gesichtTrainerId`).
- **Hautton:** Er steht als Text da („Ton 4“).

### Vereinsauswahl

| Bildschirm | Seite höher als das Fenster? | Sprung beim Auswählen |
|---|---|---|
| 1280×720 | ja, 1062 px | Liste und „Weiter“ rutschen 102 px nach unten |
| 1366×768 | ja, 1064 px | 102 px |
| 1920×1080 | erst nach der Wahl (1181 px) | 102 px |

- **Ursache des Sprungs:** Die Karte mit dem gewählten Verein erscheint erst nach der Wahl, und zwar oben.
- **Ursache des Scrollens:** Alle 36 Vereine stehen untereinander.
- **„Weiter“:** Der Knopf liegt bei 720 px Höhe außerhalb des Bildes.

### Begrüßung und Präsident

- **Begrüßung:** `start.js` schreibt für alle 85 Vereine „Willkommen bei ${Name}“. Nach einer Faustregel bräuchten 62 davon „beim“ oder „bei der“, zum Beispiel:
  - beim FC Bayern München
  - beim VfL Wolfsburg
  - beim Hamburger SV
  - bei der TSG Hoffenheim
- **Präsident:** Der Knopf „Später reden“ steht da, solange man noch nicht geantwortet hat (`fenster.js` Zeile 57).

### Tour

| Schritt | Befund |
|---|---|
| 1, Kader | Das Ziel hat nur einen gelben Rahmen (`.tour-ziel`), der Rest ist nicht abgedunkelt. „Tour beenden“ und „Schritt überspringen“ sind zwei gleich starke Knöpfe. |
| 3, Aufstellung | Nach dem Klick auf die Kachel öffnet sich die Ansicht, die Blase zeigt aber denselben Text („erst den Platz anklicken, dann den Spieler“). Mit „Platz“ ist die Position in der Startelf gemeint, man liest aber „Spielfeld“. |
| 3 zu 4 | Jeder Tausch beendet den Schritt sofort (`setSlot` ruft `tourMeldung('aufstellung')` auf, auch beim Ziehen und Ablegen). Schritt 4 öffnet im selben Augenblick das Sponsorenfenster über der Aufstellung (`vorher: ereignisOeffnen('sponsor')`). In der Prüfung nachgestellt: Fenster offen, Ansicht noch Aufstellung. |

## 3. Lösung

### 3.1 Gesicht: Bilder wählen statt Merkmale (N97 bis N101)

- **Grundregel:** Es gibt nur Wahlen, für die es ein Bild gibt. Jeder Schritt ändert das Bild sichtbar, oder es gibt den Schritt nicht.
- **Ablauf:**
  1. Mann oder Frau.
  2. Alter mit Pfeilen, 30 bis 65. Es zählt für das Spiel, das Bild folgt der Altersstufe: bis 39 das Bild mit 35, bis 49 mit 45, bis 59 mit 55, ab 60 mit 65.
  3. Hautton als **5 Farbfelder**, hell links, dunkel rechts, ohne Text (N98). Sie entsprechen den 5 Hautstufen der Bilder.
  4. Darunter alle Bilder, die zu Geschlecht, Altersstufe und Haut passen, als kleine Bilder in einer Reihe: Jacke und Anzug in zwei Fassungen, bei dunkler Haut auch die Bilder aus dem Nachtrag. Ein Klick wählt das Bild.
- **Wegfallen:** Haarfarbe, Frisur und Bart. Sie stecken im Bild.
- **Würfel:** Er nimmt ein zufälliges Bild aus allen.
- **Später, wenn der Nutzer es will:** Bart oder Frisur derselben Person gibt es nur als eigenes Bild. Das wäre ein ComfyUI-Lauf mit dem Gesicht als Startbild. Den Prompt dafür schreibt Claude.
- **Ziel der Prüfung:** Bei 100 % der Wahlen passen Altersstufe und Haut zum Bild, und jeder Schritt ändert das Bild. Für Frauen gibt es keinen Bart.

### 3.2 Vereinsauswahl ohne Scrollen und Springen (N102, N103)

- **Aufbau bei 1280×720 ohne Scrollen:**
  - Links die Vereine mit zwei Reitern „1. Bundesliga“ und „2. Bundesliga“, je 18 Vereine in 4 Spalten.
  - Rechts die Karte des Vereins in fester Größe. Vor der Wahl steht dort ein grauer Platzhalter mit „Wähl einen Verein“, damit nichts springt.
- **Karte:**
  - Wappen groß, direkt darunter „gegr. 1900“.
  - Ein Stadionbild (`szene_stadion_tag`, später eins je Verein), daneben 🏟️ mit der Zahl der Plätze und 👥 mit den Mitgliedern.
  - Die Erwartung als 🎯-Chip und höchstens ein Satz zur Lage.
- **Knopf:** „Weiter ▶“ steht immer sichtbar unten rechts (K35e R1) und ist gesperrt, bis ein Verein gewählt ist.
- **Ziel der Prüfung:** Die Seite ist nicht höher als das Fenster (1280×720, 1366×768, 1920×1080), und beim Auswählen springt nichts (0 px).

### 3.3 Artikel und weibliche Form (N104, N105)

- **Artikel:** `daten/vereine.js` bekommt je Verein den Artikel (`art: 'der' | 'die' | ''`), dazu kommt eine Hilfe, die das Wort bildet:
  - bei: beim / bei der / bei
  - zu: zum / zur / zu
  - von: vom / von der / von
- **Wo:** Alle Texte, in denen ein Vereinsname nach „bei“, „zu“ oder „von“ steht, nehmen diese Hilfe. Beispiele: „Willkommen beim VfL Wolfsburg“, „Wechsel zum FC Bayern“, „Angebot von der TSG“.
- **Weibliche Form:** Spielt man eine Frau, heißt es überall „Trainerin“, „die neue Trainerin“ und so weiter. Claude prüft das per Skript: Spiel als Frau starten, die erste Woche spielen und die Texte nach „Trainer“ ohne „-in“ durchsuchen. Das kommt in die nächste Prüfung.

### 3.4 Präsident (N106)

- **Kein Aufschub:** Die Begrüßung ist ein Pflichtgespräch ohne „Später reden“. Man wählt eine Antwort, dann kommt ein Schlussknopf.
- **Schlussknopf:** „Weiter ▶“ in Gelb, unten rechts. „Auf gute Zusammenarbeit!“ sagt der Präsident als letzten Satz in der Sprechblase.

### 3.5 Tour (N107 bis N109)

- **Scheinwerfer:**
  - Alles außer dem Ziel ist abgedunkelt (wie `.tut-spot`: `box-shadow: 0 0 0 9999px rgba(20,30,50,.5)`).
  - Nur das Ziel ist hell und klickbar. Die Blase steht daneben, mit einem Pfeil zum Ziel.
- **Text:** Eine Handlung je Schritt, mit 👉 und dem Namen des Ziels, zum Beispiel „👉 Klick auf Kader“.
- **Knöpfe:** Nur ein kleines ✕ „Tour beenden“ oben rechts in der Blase (K35e R2). „Schritt überspringen“ fällt weg.
- **Aufstellung in zwei Schritten:**
  - 3a „👉 Klick auf Aufstellung“, Ziel ist die Kachel.
  - 3b „Tausch einen Spieler: Zieh einen von der Bank auf eine Position in der Startelf.“ Ziel ist die Startelf. Das Wort „Platz“ fällt weg.
- **Übergang:**
  - Nach jedem erledigten Schritt kurz „✓ Gut!“ (1 s).
  - Der nächste Schritt beginnt erst, wenn die Handlung fertig ist: nach dem Ablegen und dem Neuzeichnen.
  - Kein Schritt öffnet von selbst ein Fenster. Für den Sponsor heißt es „👉 Klick auf Sponsoren“, und der Spieler öffnet es selbst.
- **Ziel der Prüfung:** Die Tour läuft mit echten Klicks und einmal Ziehen und Ablegen durch. Nach jedem Schritt gilt:
  - Genau ein Ziel ist da, der Rest ist abgedunkelt.
  - Der Text ändert sich.
  - Kein Fenster geht ohne Klick auf.

## 4. Pakete (Welle 5f)

| Paket | Inhalt | Priorität |
|---|---|---|
| W5f1 Gesicht aus Bildern | 3.1 | 1 |
| W5f2 Vereinsauswahl ohne Scrollen und Springen | 3.2 | 1 |
| W5f3 Tour mit Scheinwerfer, Aufstellung in zwei Schritten, kein Fenster von selbst | 3.5 | 1 |
| W5f4 Präsident ohne „Später reden“ | 3.4 | 1 |
| W5f5 Artikel und weibliche Form | 3.3 | 2 |

Welle 5f kommt vor dem Rest von Welle 5e, weil der Nutzer ohne sie nicht weiter testet. K35e gilt weiter, besonders R1 (Hauptknopf unten rechts) und R2 (✕ oben rechts).

## 5. Prüfung (Claude, N110)

- **Prüfskripte:** `konzepte/_einstieg-pruefung.js <spielordner> <ausgabeordner>` misst alles aus §2 und legt Bildschirmfotos ab. `konzepte/_design-audit.js` misst die Regeln aus K35e.
- **Ablauf ab jetzt:**
  1. Bevor eine neue Fassung an den Nutzer geht, laufen beide Skripte.
  2. Der Nutzer bekommt die Fassung erst, wenn die Ziele aus §3 erreicht sind.
  3. Was offen bleibt, steht vorher im Testprotokoll.

## 6. Stand des Baus (popolupo, 5.12.2026)

| Paket | Stand | Gemessen (Edge, jslauf) |
|---|---|---|
| W5f1 Gesicht aus Bildern | ✅ gebaut | 480 Wahlen: Altersstufe und Haut passen zu 100 %, jeder Hautschritt ändert das Bild, kein „Ton 4“, kein Bart bei Frauen |
| W5f2 Vereinsauswahl | ✅ gebaut | 1280×720, 1366×768, 1920×1080: kein Scrollen, Sprung 0 px, keine Karte zu hoch |
| W5f3 Tour | ✅ gebaut | mit Klicks bis Schritt 8: je Schritt genau ein Ziel, Text ändert sich, kein Fenster von selbst |
| W5f4 Präsident | ✅ gebaut | ohne Antwort kein Knopf, danach „Weiter ▶“ unten rechts |
| W5f5 Artikel und weibliche Form | ✅ gebaut | Artikel für alle 85 Vereine, Suchlauf als Frau ohne männliche Form, die dich meint |

- **Vorläufig entschieden:**
  - Das Alter geht in 5er-Schritten. Darum ändert nur jeder zweite Schritt das Bild, weil das Alter für das Spiel zählt (§3.1).
  - Die Tour sperrt nur echte Klicks neben dem Ziel. Offene Fenster und die Blase bleiben frei.
  - Das Zielgespräch zeigt die Tour auf der Seite des Vorstands, nicht als Fenster.
- **Das Prüfskript ist angepasst:** Es wartet nach jedem Schritt der Tour 1,3 s („✓ Gut!“), und Teil A2 misst die neue Bildwahl.
- **Noch nicht gelaufen:** `_einstieg-pruefung.js` und `_design-audit.js` mit Node und Playwright.
