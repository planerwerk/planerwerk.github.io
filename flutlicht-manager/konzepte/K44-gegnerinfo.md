# K44 Gegner-Infos (9.12.2026, Claude, aus Test 5 N135)

**Stand:** Gebaut: Knopf „Gegner“ in der Aufstellung und im Spielplan, Umstell-Neigung (`kiUmstellen`, `seiteKi`), „Besonderes“ als Erkältung eines der fünf Besten (wahr: er fehlt) oder als Streit zweier von ihnen (40 %, wahr: Zusammenhalt des Gegners sinkt wie bei einer Rangelei im Training), Zeile „Der Gegner hat umgestellt“ in der Spieltagsmeldung, `tests/gegnerinfo.js` mit allen Zielwerten aus §8. Statt „Stil eine Stufe defensiver“ wird die Ausrichtung eine Stufe defensiver, weil die Stile keine Reihenfolge haben. Die Würfel kommen ohne Zufallsstrom aus Saison, Tag und Verein (`wuerfelGi`). Stärken und Schwächen (§4.4, `gegnerStaerken`): Karte im Gegner-Bericht, nur mit Videoanalyst oder Scout. Gemessen wird das Profil der Startelf gegen ein übliches Profil (`REGELN.gegnerinfo.staerken`): stärkste Angriffsseite, schwächste Abwehrseite, Torwart, Kopfball, Standards, Tempo. Videoanalyst ab Qualität 10 nennt drei Punkte, sonst zwei; je schlechter die Quelle, desto mehr Rauschen (Würfel ohne Zufallsstrom). ▲ ist eine Stärke (rot: Vorsicht), ▼ eine Schwäche (grün: deine Chance). Dieselben Punkte stehen als eine Zeile im Vorbericht vor dem Anpfiff (`gegnerStaerkenText`). Hat der Co-Trainer sonst nur „Ein normales Spiel“, nimmt er den wichtigsten Punkt als Tipp („Die sind langsam. Konter lohnen sich.“).

## 1. Ziel

Vor jedem Spiel weißt du so viel über den Gegner, wie ein echter Trainer wüsste, und kannst daraus etwas machen. Das Wissen ist nicht immer richtig. Mit besserem Stab wird es genauer. Die Mechanik dahinter gibt es schon: Stil schlägt Stil (K06 §5) und Angriff gegen Abwehr (K04). Die Infos machen sie nur sichtbar.

## 2. Quellen

| Quelle | Was sie liefert | Stimmt das? | Ab wann |
|---|---|---|---|
| Offizielle Meldungen (Verein, Liga) | Verletzte und Gesperrte, Ergebnisse der letzten 5 Spiele | immer | erste Lizenz |
| Zeitung | Formation der letzten Spiele, Gerüchte | Formation ja, Gerüchte etwa 6 von 10 | erste Lizenz |
| Videoanalyst (K16) | Stil der letzten Spiele, erwartete Aufstellung, Stärken und Schwächen (Flügel, Kopfball, Standards, Tempo) | je nach Qualität | sobald eingestellt |
| Scout als Spielbeobachter (K18) | wie der Videoanalyst, dazu Besonderes aus dem Umfeld | Besonderes etwa 8 von 10 | sobald eingestellt |

## 3. Wie der Gegner wirklich entscheidet

Der Computer-Trainer wählt Formation und Stil wie bisher (K06 §7). Neu ist die **Neigung zum Umstellen** vor jedem Spiel:

- Grundwert 15 %.
- Je Sieg in Folge −5 Punkte, mindestens 2 %. Wer 17-mal gewinnt, stellt fast nie um.
- Nach zwei Niederlagen in Folge +20 Punkte.
- Je fehlendem Stammspieler +15 Punkte. Ein Stammspieler ist einer der besten drei seines Mannschaftsteils.

Stellt er um, richtet er sich nach den Lücken:

- Fehlen Stürmer, wird er vorsichtiger: eine Formation mit mehr Mittelfeld, ein Stil eine Stufe defensiver.
- Fehlen Abwehrspieler, stellt er eine Fünferkette.
- Sonst nimmt er die zweitbeste Formation.

## 4. Was der Bericht zeigt

Die Gegner-Ansicht liegt im Spielplan und ist auch über „Nächstes Spiel“ erreichbar. Jeder Teil ist eine Karte mit Bild, ohne Fließtext:

1. **Form:** fünf Kreise (Sieg grün, Unentschieden gelb, Niederlage rot) mit Ergebnis beim Überfahren.
2. **Ausfälle:** Gesichter mit rotem Kreuz (verletzt) oder roter Karte (gesperrt).
3. **Erwartete Aufstellung:** kleines Feld mit Formation und Stilpfeil. Daneben ein Wort für die Sicherheit:
   - „sicher“, wenn die Neigung zum Umstellen unter 20 % liegt,
   - „vermutlich“ bis 45 %,
   - „offen“ darüber.
   Ohne Videoanalyst steht nur die letzte Formation aus der Zeitung da.
4. **Stärken und Schwächen:** höchstens drei Symbole, zum Beispiel stark über die Flügel oder schwach bei Standards. Das gibt es nur mit Videoanalyst oder Scout.
5. **Besonderes:** höchstens eine Meldung, zum Beispiel „Laut Zeitung ist X erkältet“ oder „Unser Scout hat gehört, dass A und B Streit hatten“. Sie kommt mit etwa 15 % Chance je Spiel. Ist sie wahr, spielt X schwächer (−5 Stärke) oder fällt aus, und A und B senken den Zusammenhalt des Gegners. Die Quelle steht immer dabei, damit du einschätzen kannst, wie sicher die Meldung ist.
6. **Tipp vom Co-Trainer:** ein Satz mit Gesicht, aus den Punkten oben abgeleitet. Beispiel: „Denen fehlen drei Stürmer. Hinten reichen drei, stärk das Mittelfeld.“

## 5. Was du damit machst

- **Formation und Stil wählen:** Der Stil, der den erwarteten schlägt, bringt den Vorteil aus K06 §5. Geht der Gegner geschwächt in den Angriff, verschiebst du Spieler ins Mittelfeld und hast mehr vom Ball.
- **Besonderes nutzen:** Ist der gegnerische Spielmacher angeschlagen, lohnt Pressing.
- **Nach dem Spiel** steht im Spielbericht eine Zeile „Analyse lag richtig“ oder „Er hat umgestellt“. So lernst du, wie sehr du deinen Quellen trauen kannst.

## 6. Rollenspiel-Wissen

Die Ansicht zeigt keine Prozente. Sie nennt die Quelle („laut Videoanalyse“, „aus der Zeitung“, „Gerücht“) und ein Wort für die Sicherheit.

## 7. Regeln (`REGELN.gegnerinfo`)

`umstellen:{basis:0.15,jeSieg:-0.05,min:0.02,zweiNiederlagen:0.2,jeAusfall:0.15}`, `sicher:{sicher:0.2,vermutlich:0.45}`, `besonderes:{chance:0.15,wahrZeitung:0.6,wahrScout:0.8,schwaecher:5}`

## 8. Zielwerte und Tests (`tests/gegnerinfo.js`)

- Bei „sicher“ stimmt die erwartete Formation in mindestens 80 % der Spiele.
- Bei „vermutlich“ stimmt sie in 55 bis 80 % der Spiele.
- Ausfälle stimmen immer.
- Zeitungsgerüchte sind in 50 bis 70 % wahr, Meldungen des Scouts in 70 bis 90 %.
- Mit drei fehlenden Stürmern stellt ein Gegner mindestens doppelt so oft um wie ohne Ausfälle.
- Nach zehn Siegen in Folge stellt er höchstens in 5 % der Spiele um.

## 9. Wechselwirkungen

K04 Engine, K06 Taktik (Stil schlägt Stil, Verhalten der Computer-Vereine), K10 Medizin (Ausfälle), K16 Videoanalyst, K18 Gegnerbeobachtung, K29 Zeitung, K36 Lernstufen (was ab wann sichtbar ist).
