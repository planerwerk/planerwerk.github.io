# K35h Test 4 des Nutzers (6.12.2026)

Der Nutzer hat den Stand bb50d5d als Windows-Installer gespielt. Claude baut, popolupo pausiert.

## 1. Rückmeldung

| Nr. | Rückmeldung | Paket |
|---|---|---|
| N111 | Das Intro-Video wird neu gemacht. Bisher gibt es Gesänge ohne richtigen Text, Spieler tauchen plötzlich auf, und der Ball geht ins Tor, obwohl er sichtbar daneben fliegt. Gewünscht sind ein richtiger Intro-Song und ein mitreißendes Video. Priorität 2. | W5i8 |
| N112 | Gesichtswahl Trainerin: Bei 50 und 55 Jahren ist es dasselbe Bild. Eine Wahl ohne eigenes Bild darf nicht wählbar sein. Solche Fehler prüft Claude selbst, dafür braucht es keinen Spieler. | W5i3 |
| N113 | Die Startauswahl (Schwierigkeit, Lernstufen) ist übersichtlich und gefällt. Sie bleibt so. | – |
| N114 | Nach dem Klick auf „Anpfiff!“ ertönt ein Pfiff. | W5i4 |
| N115 | Das Zielgespräch ist das Erste, was man im Spiel tut. Es ist schlecht formatiert, die vier Knöpfe stehen verstreut. | W5i2 |
| N116 | „Nebenziel tauschen“ ist unklar: Was ist ein Nebenziel, und wogegen tauscht man es? | W5i2 |
| N117 | Der Tooltip „Er sagt nicht immer ja“ ist Wissen, das der Trainer nicht haben kann. Alle Seiten werden aus Rollenspiel-Sicht geprüft: Was kann man wissen, was nicht? | W5i6 |
| N118 | „Abgemacht!“ ist schlecht formatiert und leer. Ein neues Fenster bricht die Geschichte. Das Ergebnis steht im selben Dialog: Das Gesicht des Präsidenten zeigt, wie es ausgegangen ist. | W5i2 |
| N119 | ESC schließt das erste Zielgespräch. Ist das gewollt, muss man es nicht annehmen? Antwort: nein, das Gespräch muss man führen. | W5i2 |
| N120 | Die Tour startet nicht mehr von selbst (seit W5g2 nur über ❓, das bemerkt man nicht). | W5i5 |
| N121 | Medizin, dann zurück: Es geht „Trikotsponsor wählen“ auf. Fenster gehen grundlos auf, so ist das Spiel nicht spielbar. | W5i1 |
| N122 | Ein Fenster geht nur auf, wenn es so geplant ist oder etwas Schlimmes passiert ist. Dann wird es mit Ton und Bild untermalt („Aktion erforderlich“). Vorerst nur als „vielleicht“ im Plan. | W5i7 |
| N123 | Sponsor: unübersichtlich, sinnlose Erklärungen („weniger Fixum“). Wo ist die Verhandlung? Angebote verhandeln, bis der andere abbricht und ein deutlich niedrigeres Notangebot macht. Wie weit es geht: versteckter Trainerwert (wächst mit klugem Verhandeln und langem Spielen), versteckter Vereinswert (Bayern verhandelt besser als Bielefeld), etwas Glück. Daten als Tabelle, nicht als Prosa, Gesicht mit wechselnden Zügen. | W5i9 |
| N124 | Die Kachel „Kabine“ ist außerhalb des Spiels komisch, in die Kabine geht man nur während des Spiels. Die Zahl 67 neben der Stimmungsleiste sieht schlimm aus und muss weg, die Kästchen reichen. Stimmung und Co. sind wieder Textknöpfe ohne Bild. Text weg, wo es geht. | W5i10 |

## 2. Regeln

- **Fenster:** Es geht nur auf, was der Spieler selbst öffnet, was geplant ist (Zielgespräch, Zwischenbilanz, Pressekonferenz, neue Lizenz) oder was dringend ist (Ultimatum). Das gilt nur direkt nach „Weiter“, nie beim Wechsel der Ansicht. Alles andere liegt in der Post: mit Zahl am Umschlag und an der Kachel, dazu ein kurzer Brief-Ton. Fristen meldet der gelbe Knopf (W5g4).
- **Wissen:** Texte nennen nur, was ein Trainer wissen kann: was er gesehen, gehört oder gelesen hat. Keine Wahrscheinlichkeiten, keine Regeln aus dem Code und keine Absichten anderer Personen als Gewissheit („Er sagt nicht immer ja“).
- **Dialoge:** Ein Gespräch bleibt ein Fenster. Antworten stehen untereinander wie im Präsidentengespräch. Das Ergebnis zeigt sich am Gesicht und in einem Satz der anderen Person.

## 3. Pakete (Welle 5i)

| Paket | Inhalt | Priorität |
|---|---|---|
| W5i1 Keine Fenster ohne Grund | Entscheidungen öffnen sich nur nach „Weiter“ und nur die geplanten oder dringenden. Das erste Zielgespräch öffnet sich nach der Zeitung. Neue Einträge in der Post klingeln kurz. | 1 |
| W5i2 Zielgespräch als ein Dialog | Präsident mit Gesicht, sein Satz, darunter die Antworten untereinander. Das Nebenziel steht als eigener, erklärter Absatz („Dein Nebenziel: … Du kannst es einmal gegen ein anderes tauschen“). Das Ergebnis erscheint im selben Fenster: Gesicht, Schlusssatz, Ziel, Budget vorher → nachher, „Weiter ▶“. Das erste Gespräch lässt sich nicht mit ESC schließen. | 1 |
| W5i3 Gesichtswahl ohne Doppelte | Jede Wahl (Alter, Hautton, Haar, Bart), die kein anderes Bild ergibt, ist gesperrt. `_einstieg-pruefung.js` prüft alle Achsen für Mann und Frau. | 1 |
| W5i4 Pfiff | Klick auf „Anpfiff!“ spielt den Pfiff. | 1 |
| W5i5 Tour startet selbst | Die Tour beginnt nach dem ersten Zielgespräch von selbst und lässt sich mit ✕ beenden. ❓ startet sie neu. | 1 |
| W5i6 Rollenspiel-Wissen | Alle Texte und Tooltips prüfen, ob der Trainer das wissen kann. Die Funde stehen in §4. | 2 |
| W5i7 Aktion erforderlich (vielleicht) | Dringende Fenster mit Ton und rotem Rand. ✅ 10.12. (popolupo, vorläufig): `EV_DRINGEND` (zurzeit nur das Ultimatum) mit rotem Rahmen und der Marke „❗ Aktion erforderlich“, auch beim Öffnen aus der Post. Geht ein Fenster von selbst auf, ertönt ein Ton: „alarm“ bei dringenden, „termin“ bei geplanten (Zielgespräch, Presse, Lizenz, Zwischenbilanz). Beide sind Oberflächenklänge. | 3 |
| W5i8 Intro neu | Song mit echtem Text, Video ohne Fehler. Claude bereitet die Prompts vor. Stand 6.12.: Paket für ComfyUI an den Nutzer geschickt (`konzepte/comfy/START.bat`, `paket.py`): 12 Song-Varianten mit ACE-Step 1.5 und deutschem Text „Flutlicht an“ (`song.jsonl`, `wf_song.json`), 11 Einstellungen als Bild zu Video (`intro4_bauen.py`), darunter der Schuss aus dem Netz heraus, damit der Ball eindeutig drin ist. Schnitt durch Claude, wenn die Ergebnisse da sind. Stand 9.12.: eingebaut. `bilder/videos/intro.webm` ist 46 s lang, aus 11 Einstellungen (`intro_schnitt.py`, s01–s03 in den Fassungen c/d ohne Anime-Stil), mit Song b_23 (orchestraler Stadion-Rock, wird bis zum Jubel lauter). Alle 12 Songs als MP3 an den Nutzer, Wechsel auf Zuruf. | 2 |
| W5i9 Sponsor-Verhandlung | Konzept K35i: Angebotstabelle je Fläche, Verhandlung mit Tabelle Angebot gegen Forderung und Gesicht, verdeckte Grenze und Geduld, Notangebot, versteckter Trainer- und Vereinswert. | 1 |
| W5i10 Kabine und Mannschaft | Kachel „Kabine“ heißt außerhalb des Spiels „Mannschaft“; Zahl neben der Stimmungsleiste weg; Textknöpfe durch Bildknöpfe ersetzen. | 1 |

## 4. Funde Rollenspiel-Wissen

Geprüft am 6.12.2026 mit einer Suche über alle sichtbaren Texte nach Chance, Zusage, Risiko, Prozent und Zufall.

| Nr. | Stelle | Was der Trainer nicht wissen kann | Stand |
|---|---|---|---|
| R1 | Zielgespräch, Nebenziel | „Er sagt nicht immer ja“ | ✅ weg (W5i2) |
| R2 | Testspiele, Gegnerliste | „Zusage etwa 40 %“ je Gegner | ✅ weg |
| R3 | Zwischenbilanz | „Zusage etwa x %“, Vertrauensverlust als Zahl | ✅ weg, nur noch die Bitte und die Frist |
| R4 | Budgetgespräch | „Zusage etwa x %“ bei Transferbudget und Gehaltsrahmen | ✅ weg (der beantragte Zuschlag bleibt, den kennt er) |
| R5 | Präsidentenwahl | „Dein Ruf verschiebt die Chance um n Punkte“, Vertrauen ± als Zahl | ✅ weg, jetzt „Wer verliert, vergisst das nicht.“ |
| R6 | Verhandlung (K35i) | Geduld und Grenze des Gegenübers | ✅ verdeckt, nur das Gesicht |
| R7 | Stadion, Trainingsanlage „Verletzungen −x %“; Belastungsquote | kennt der Verein aus Bauplan und Messung | bleibt |

Noch offen: Die Texte der Ereigniskarten zeigen keine Prozente. Ob ihre Folgen als Zahl dastehen dürfen, prüfe ich mit dem nächsten Rundgang über alle Ansichten.
