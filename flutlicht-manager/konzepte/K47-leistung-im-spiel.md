# K47 Leistung im Spiel: Live-Note, Aktionen und Kraft beim Auswechseln

Stand 29.12.2026, popolupo, vorläufig. Anlass: Wunsch des Nutzers: „Im Spiel beim Auswechseln wäre es toll, wenn man sieht, ob jemand ein gutes Spiel macht oder nicht und ob er schon KO ist. Dann hat man einen Grund zu wechseln, oder eben nicht (weil man hofft, dass der Junge doch noch ein gutes Spiel macht, auch wenn er 1–2 unglückliche Aktionen hatte).“ Erst Konzept, dann bauen.

## 1. Befund vorher

- **Reiter Wechsel** (js/live.js `liveElf`): je Spieler Gesicht, Position, Name, Karten und ein Balken für die Frische, ohne Zahl (nur im `title`). Unter 55 % blinkt 🔋. Wie gut einer spielt, steht nirgends.
- **Frische im Spiel** (`G.fr`): fällt je Minute um 0,17 × (2 − 0,0125 × Kondition), also etwa 15 bis 20 Punkte in 90 Minuten. Unter 60 % spielt er schwächer (0,5 % je Punkt), unter 80 % steigt die Verletzungsgefahr, unter 60 % stark. In der 60. Minute sind fast alle Balken voll. Ein Grund zum Wechseln ergibt sich daraus selten.
- **Note** (js/engine.js `applyMatchLauf`): erst nach dem Spiel. Grundnote nach Stärke (3,6 bei Stärke 72), Ergebnis ±0,55, je Tor −0,9, Rot +1,5 und ein reiner Zufall von ±0,8. Der Zufall hat nichts mit dem Spiel zu tun: Wer im Spiel nichts falsch gemacht hat, kann eine 5 bekommen.
- **Szenen** (`G.sz`): Die Engine merkt sich schon je Spieler Abschlüsse (Tor oder nicht), Paraden, Patzer des Torwarts, verlorene Kopfballduelle vor Gegentoren, Dribblings, Ecken mit Tor, Karten. Sie dienen bisher nur dem Lernen (K03 §5.6).
- **Computer-Trainer** (`kiTrainer`): wechselt Verletzte, Müde ab der 55. Minute und Spieler mit Gelb. Leistung zählt nicht.

## 2. Idee in einem Satz

Jeder Spieler hat an jedem Spieltag eine **verdeckte Tagesform**. Sie zeigt sich in **sichtbaren Aktionen** (gute und schlechte), aus denen die **Live-Note** entsteht, und sie wirkt ein wenig auf sein Spiel. Dazu die **Kraft** als Zahl mit Folgen. Die Live-Note beim Abpfiff (oder beim Auswechseln) ist seine Note, ohne Würfel danach.

So entsteht genau die Abwägung aus dem Wunsch: Zwei Fehlpässe können Pech sein (Tagesform normal) oder ein gebrauchter Tag. Je länger das Spiel läuft, desto klarer wird es. Wer wartet, riskiert; wer zu früh wechselt, verschenkt vielleicht einen, der noch kommt.

## 3. Modell

### 3.1 Tagesform (verdeckt)

- Je Spieler und Spiel ein Wert z, ungefähr normalverteilt (Summe aus drei Würfeln), Mittel 0, begrenzt auf ±2,5. Fest aus Seed, Saison, Tag und Spieler (`mix32`), also gleich nach dem Neuladen und unabhängig von den Würfen des Spiels.
- Streuung nach Druckresistenz (`p.ch.dru`, 1–20): dru 1 streut 1,25-fach, dru 20 0,75-fach. Wer Druck aushält, spielt konstanter.
- Wirkung auf das Spiel: Faktor 1 + 0,04 × z auf seinen Beitrag zu den Mannschaftswerten (über `lageFn` wie Kämpfer und Nervenschwache) und auf seine Torquote als Schütze. Im Mittel 1, die Mannschaftsstärke bleibt im Schnitt gleich. Ein gebrauchter Tag (z = −2) kostet 8 %.
- Keiner sieht z, auch du nicht. Du siehst seine Folgen.

### 3.2 Aktionen (sichtbar)

- **Aus der Engine** (echte Szenen, `G.sz`, mit Minute): vergebene Großchance, verschossener Elfmeter, Parade, Parade aus kurzer Distanz, gehaltener Elfmeter, Patzer des Torwarts, verlorenes Kopfballduell vor einem Gegentor, gelungenes Dribbling zur Großchance, Ecke zum Tor, Gelbe Karte. Tore und Rot zählen wie bisher über die Formel (§3.3), nicht doppelt.
- **Aus dem Spielfluss** (für die Note gebaut): Je Minute und Spieler auf dem Platz eine kleine Chance auf eine auffällige Aktion, nach Position (Sturm und Mitte öfter, Torwart selten). Rund 6 bis 9 je Feldspieler in 90 Minuten. Gut mit Wahrscheinlichkeit 0,5 + 0,12 × z, weniger, wenn er platt ist (unter 60 % Kraft je Punkt 0,5 % weniger). Texte nach Position: „gewinnt einen wichtigen Zweikampf“, „Fehlpass im Aufbau“, „öffnender Pass in die Tiefe“, „verstolpert den Ball“ und so weiter.
- Diese Aktionen kommen aus einem eigenen Zufall (`mix32` aus Spiel, Minute und Spieler), nicht aus dem Strom des Spiels. Sie ändern also keinen Wurf des Spiels.

### 3.3 Live-Note

- Formel wie bisher, nur ohne den Würfel: Grundnote nach Stärke − Ergebnis × 0,55 − Tore × 0,9 + Summe der Aktionen (+1,5 bei Rot), auf halbe Noten gerundet, 1 bis 6.
- Im Spiel zählt der aktuelle Spielstand als Ergebnis. Ausgewechselte behalten die Aktionen bis zum Wechsel, das Ergebnis am Ende zählt für alle (wie bisher).
- Gewichte: Aktion aus dem Spielfluss ±0,12; vergebene Großchance +0,25; verschossener Elfmeter +0,5; Parade −0,15, aus kurzer Distanz −0,25; gehaltener Elfmeter −0,6; Patzer +0,6; verlorenes Kopfballduell vor Gegentor +0,25; Dribbling −0,15; Ecke zum Tor −0,3; Gelb +0,1; anderer Abschluss ohne Tor +0,05.
- Eine Note erst ab 20 Minuten Spielzeit (wie bisher, `RE.note.mindestMinuten`). Vorher steht „–“, die Aktionen sieht man trotzdem.
- Ziel der Kalibrierung: Die Noten streuen wie bisher (Mittel und Streuung, gemessen über viele Spiele), damit Form, Selbstvertrauen und Ehrungen nicht kippen.

### 3.4 Kraft

- Die Frische im Spiel (`G.fr`) heißt im Live-Spiel **Kraft** und steht als Zahl da: „Kraft 74 %“.
- Stufen mit ihren echten Folgen, nie nur als Farbe:
  - ab 80 %: **frisch**;
  - 60–79 %: **müde**, Verletzungsgefahr steigt;
  - unter 60 %: **platt**, spielt schwächer und verletzt sich leichter.

## 4. Anzeige

1. **Reiter Wechsel, Zeile je Spieler auf dem Platz:** Note als Zahl mit Wort (zum Beispiel „2,5 gut“; nur die Zahl in der Zeile, das Wort in `aria-label` und Hinweis), dahinter die letzten vier Aktionen als ▲ und ▼ (neueste rechts), dann die Kraft als Balken mit Prozentzahl.
2. **Spieler gewählt** (der erste Klick beim Wechseln, `L.raus`): Über der Bank steht seine Spielakte: Note, Kraft mit Stufe, alle Aktionen mit Minute und Text, dazu die Einschätzung des Co-Trainers (§5). Dann wählt man den Ersatz oder bricht ab. Das ist das Untermenü statt einer langen Liste.
3. **Reiter Spiel:** eine Zeile „Bester: … 2,0 · Schwächster: … 4,5 · Wenigste Kraft: … 58 %“. Ein Klick auf einen Namen öffnet den Reiter Wechsel mit ihm gewählt.
4. **Halbzeit:** Der Vorschlag des Co-Trainers (`liveHzVorschlag`) nimmt neben Verletzten und Platten auch einen mit Note ab 4,5, wenn seine Einschätzung ihn für einen gebrauchten Tag hält.
5. **Bank:** wie bisher mit Stärke, dazu die Frische vor dem Spiel, wenn sie unter 80 % liegt.

## 5. Einschätzung des Co-Trainers

- Der Co-Trainer liest die Tagesform, nicht nur die Note. Sein Blick ist so gut wie er selbst (`stabQ(S.my,'co')`): Er sieht z mit einem Fehler, der mit seiner Qualität kleiner wird.
- Sätze (Beispiele): „Der hat heute nicht seinen Tag.“ (geschätzt z ≤ −0,8), „Zwei unglückliche Szenen, aber er ist im Spiel. Ich würde ihm Zeit geben.“ (Note schlecht, geschätzt z ≥ 0), „Läuft bei ihm.“ (geschätzt z ≥ 0,8), „Schwer zu sagen.“ (sonst). Erst ab drei Aktionen, vorher „Noch zu früh.“.
- Auf der Tribüne (Rote Karte für den Trainer) gibt es die Einschätzung weiter, der Co-Trainer sitzt ja unten.

## 6. Computer-Trainer

- Bei den Müden nimmt er zuerst den mit der schlechteren Note. Ab der 60. Minute nimmt er einen Feldspieler mit Note ab 5, wenn der Ersatz sich lohnt (wie bei den Müden). So haben die Gegner dieselben Gründe wie du.

## 7. Was gleich bleibt

- Spielstand: keine neuen Felder. Tagesform und Aktionen entstehen beim Spielen neu und gleich (Neuladen spielt das Live-Spiel nach, `liveFortsetzen`).
- Notenschnitt, Form, Selbstvertrauen, Statistik, Ehrungen: dieselben Wege, nur die Note entsteht anders.
- Spiele ohne dich: dasselbe Modell (die Aktionen kosten je Spiel unter einer Millisekunde), damit Noten überall gleich entstehen.

## 8. Prüfung

- `tests/leistung.js` (Node, läuft in der Hülle): Tagesform fest je Spieler und Tag, gleich nach dem Neuladen; Aktionen ändern keinen Wurf des Spiels (gleiche Tore mit und ohne Aktionen bei z = 0); Note am Ende = Live-Note beim Abpfiff; Streuung der Noten über 300 Spiele wie vorher (Mittel 3,2 bis 3,8, Streuung 0,45 bis 0,9); schlechter Tag gibt im Mittel schlechtere Noten; Kraftstufen an den Grenzen.
- Rauchtest: Reiter Wechsel zeigt Note, Aktionen, Kraft in Prozent; Spielakte nach dem ersten Klick; Zeile im Reiter Spiel.
- Kalibrierung: `kalibrierung.js` und `sim.js` wie vorher grün.

## 9. Offen

- Aktionen im Liveticker: bewusst nicht, der Ticker bliebe sonst nicht lesbar. Vielleicht später als Schalter.
- Spielnoten in den Medien („Note 1,5 für …“) nutzen schon `lastG` und kommen damit von selbst aus dem neuen Modell.

## 10. Umsetzung (29.12.2026, popolupo, vorläufig)

- Regeln: `REGELN.engine.leistung` (Wirkung, Streuung, Raten je Position, Gewichte der Szenen, Kraftstufen, Co-Trainer), `REGELN.live.ki.schwachAb/schwachNote`.
- Engine: `tagesformZ`, `szAktion`, `noteRechnen`; im Spiel `G.tagesform`, `G.akt`, `G.aktionen(id)`, `G.leistung(id)`, `G.note(id)`; `G.ergebnis().lw` trägt die Leistung je Spieler in die Note nach dem Spiel.
- Live: `liveElf` mit Note, Trend, Kraft; `liveAkte` (Spielakte), `liveElfKurz` (Deine Elf im Reiter Spiel), `coUrteil`/`coBlick`, Halbzeitvorschlag „hat nicht seinen Tag“.
- Klick auf einen Spieler auf dem Feld: mit freiem Wechsel wie bisher Auswahl zum Auswechseln (die Akte steht dann rechts über der Bank), ohne freien Wechsel nur die Akte (`data-nur-akte`).
- Messung mit Rücksetzen von Frische, Form und Selbstvertrauen je Spiel, 1500 Spiele: Notenmittel 3,63 (vorher 3,59), Streuung 0,88 (vorher 0,91), Tore je Spiel −2,4 % (in der echten Kalibrierung noch zu bestätigen). Mit Wirkung 0 bleibt jedes Ereignis gleich: Aktionen ziehen keine Würfel aus dem Spielstrom.
- Test: `tests/leistung.js`, 17 Prüfungen, in der Hülle alle grün.
- Kalibrierung (`tests/kalibrierung.js`, 8 Saisons, Seed 7): ohne Ausgleich 2,90 Tore je Spiel statt 3,01 (−3,6 %). Ursache: `teamWerte` gewichtet das schwächste Glied und dämpft Ausreißer nach oben, zufällige Tagesform senkt dadurch die Teamwerte im Schnitt. Ausgleich `leistung.torAusgleich` 0,75: Torchancen ohne Elfmeter × (1 + 0,75 × wirkung) = × 1,03. Danach 3,06 Tore, Remis 26 % (alt 27 %), Heimsiege 40 % (alt 42 %), Favoritensiege 63 % (alt 65 %), alle Spielwerte grün. Die Abweichung im 4-Saisons-Lauf (Remis 29 %) war Zufall, mit Wirkung 0 lag derselbe Lauf bei 25 %.
- Computer-Trainer (300 Spiele, beide Seiten automatisch): 2725 Wechsel (4,5 je Team), davon 141 (5 %) Spieler mit Note 5 oder schlechter, die nicht müde waren; also etwa jedes vierte Spiel nimmt ein Team einen Spieler wegen eines gebrauchten Tages raus. Die anderen Gründe (Frische, Gelb, Verletzung) bleiben vorn.
