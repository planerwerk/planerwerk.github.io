# K07 – Training

Status: **Entwurf** (7. November 2026), geschrieben ohne Rücksprache. Vorläufige Entscheidungen stehen in Abschnitt 12.
Hängt ab von: K03 (Spielermodell), K06 (Taktik), K01 (Kalender) · Wird gebraucht von: K08, K10, K11, K12a, K16, K31.

**Umsetzungshinweise (U6a, 8. November 2026):** Training nach Abstand zum Spiel mit fünf Vorlagen (`js/training.js`, Werte in `REGELN.training`), Belastung und Belastungssprung, Kondition und Entwicklung aus dem Wochenreiz, Vertrautheit aus Taktik-Einheiten, Spielvorbereitung und Standards wirken im nächsten Spiel, Trainingsverletzungen für alle Vereine, Trainingsspiel für Reservisten, Umschulung. Die Trainingsstufe (locker, normal, hart) ist entfallen. Tests: `tests/training.js` und die Einzelrechnungen in `tests/spielermodell.js`. Abweichungen in §12 unter U6a.

## 1. Ziel und Spielgefühl

- **Training wirkt spürbar, aber kalibriert.** Die Lehre aus dem frühen Anstoss 2022: Training und Werte waren schlecht ausbalanciert, Tester ließen den Co-Trainer machen und ignorierten Fitness und Frische, weil es nichts bewirkte (Recherche 4). Bei uns muss man den Unterschied sehen: in Frische, Kondition, Lernfortschritt, Vertrautheit und Verletzungen.
- **Einfach zu bedienen:** Ein Wochenplan aus Vorlagen, der sich selbst an den Spielplan anpasst. Wer nicht will, lässt den Co-Trainer planen.
- **Echte Abwägung:** Mehr Belastung bringt Kondition und Entwicklung, kostet Frische und erhöht das Verletzungsrisiko, besonders bei plötzlichen Belastungssprüngen.
- **Einzelne fördern:** Lernziele (Merkmale) und Umschulungen auf neue Positionen.

## 2. Vorbilder und Abgrenzung

- **Football Manager:** Wochenpläne aus Einheiten, Intensität als Kompromiss zwischen Entwicklung und Verletzungen, typischer Rhythmus „Tag nach dem Spiel Regeneration, Mitte der Woche Vorbereitung, Tag vor dem Spiel locker“ (Recherche 3.1).
- **Profi-Praxis:** Die Tagesbelastung sinkt, je näher der Spieltag rückt, unabhängig davon, ob zwischen zwei Spielen drei, vier oder fünf Tage liegen. Am Tag nach dem Spiel (MD+1) regenerieren die Startspieler, während Nicht-Eingesetzte oft einen Ausgleichsreiz bekommen (Quellen).
- **Bundesliga Manager Hattrick:** Übungsarten, individuelle Pläne, Trainingslager (Recherche 2.1).
- **Anstoss 3:** Konditionstraining kurz vor dem Spiel macht die Mannschaft früher müde. Lernen wird gebremst durch Verletzung, Urlaub, fehlendes Training und gleichzeitiges Lernen (PLAN §4).
- **Bewusst anders:** Der Plan hängt am **Abstand zum Spiel**, nicht am Wochentag. Unsere Spieltage liegen über das Wochenende verteilt (PLAN §2), dazu englische Wochen. Ein Plan nach Wochentagen würde ständig falsch liegen.

## 3. Begriffe und Daten

### 3.1 Einheiten

| Einheit | wirkt auf | Frische (normal) |
|---|---|---|
| Regeneration | Frische +4 statt Verlust, Verletzungsrisiko am Folgetag kleiner | +4 |
| Kondition | Kondition (doppelt), Entwicklung wenig | −4 |
| Technik und Spielformen | Entwicklung, Lernziele | −2 |
| Taktik | Vertrautheit mit Stil und Ordnung (K06) | −2 |
| Standards | Standardgefahr im nächsten Spiel, Lernziele für Standard-Merkmale | −1 |
| Spielvorbereitung | Vertrautheit mit dem aktuellen Stil, kleiner Bonus gegen den nächsten Gegner | −1 |
| Trainingsspiel | Spielpraxis für alle, die mitspielen (Community-Wunsch) | −5 |
| frei | nichts | 0, Erholung wie Ruhetag |

- **Intensität** je Einheit: leicht (×0,5 Wirkung, ×0,5 Frischeverlust, ×0,5 Risiko), normal (×1), hoch (×1,3 Wirkung, ×1,5 Frischeverlust, ×2 Risiko).
- Die Frischewerte ersetzen die Trainingsstufen-Kosten aus K03 §5.3 (1, 2 oder 3 pro Tag). Erholung pro Tag bleibt wie in K03.
- **Torhüter** trainieren parallel mit dem Torwarttrainer (K16). Sie folgen dem Plan nur bei Kondition, Regeneration und Trainingsspiel.

### 3.2 Wochenplan nach Abstand zum Spiel

Der Plan ist eine Tabelle **„Tage bis zum nächsten Spiel / Tage seit dem letzten Spiel“ → Einheit und Intensität**. Das Spiel legt jeden Tag automatisch fest, welche Zeile gilt.

**Vorlagen** (Start):

| Vorlage | MD+1 | MD+2 | mittlere Tage | MD-2 | MD-1 |
|---|---|---|---|---|---|
| Standardwoche | Regeneration (Startspieler), Trainingsspiel leicht (Rest) | frei | Kondition normal, Technik normal, Taktik normal | Taktik normal | Spielvorbereitung leicht |
| Englische Woche | Regeneration | Taktik leicht | – | – | Spielvorbereitung leicht |
| Aufbau (Länderspielpause, Winter) | frei | Kondition normal | Kondition hoch, Technik normal, Trainingsspiel normal | Taktik normal | Spielvorbereitung leicht |
| Vorbereitung (K12a) | – | – | Woche 1 Kondition normal, Woche 2–3 hoch mit Doppeleinheiten, Woche 4–5 Taktik und Testspiele | – | – |
| Schonen | Regeneration | frei | Technik leicht, Taktik leicht | Taktik leicht | Spielvorbereitung leicht |

- Liegen zwischen zwei Spielen nur zwei Tage, entfallen die „mittleren Tage“ und MD-2. Bei drei Tagen entfallen die mittleren Tage.
- **Doppeleinheiten** nur in der Vorbereitung und in Pausen ohne Pflichtspiel.
- Du kannst jede Vorlage ändern und eigene speichern.

### 3.3 Einzeltraining

- **Lernziele** (K03 §5.6): Ein Spieler lernt ein Merkmal, zwei gleichzeitig nur halb so schnell.
- **Umschulung** (geändert nach deiner Entscheidung vom 12.11.): Ein Spieler lernt eine neue Position. Sie ist die Ausnahme, nicht die Regel.
  - **Frei wählbar sind nur Nachbarpositionen.** Nachbarn sind die Paare, die in der Eignungstabelle als verwandt stehen (K03 §3.1a), die rechte Seite wie die linke:

    | Position | Nachbarpositionen |
    |---|---|
    | Innenverteidiger | Außenverteidiger links und rechts, defensives Mittelfeld |
    | Außenverteidiger | Innenverteidiger, der andere Außenverteidiger, Mittelfeld auf seiner Seite |
    | defensives Mittelfeld | Innenverteidiger, zentrales Mittelfeld, Spielmacher |
    | zentrales Mittelfeld | defensives und offensives Mittelfeld, Spielmacher, linkes und rechtes Mittelfeld |
    | Spielmacher | defensives, zentrales und offensives Mittelfeld |
    | offensives Mittelfeld | zentrales Mittelfeld, Spielmacher, hängende Spitze, Linksaußen und Rechtsaußen |
    | linkes oder rechtes Mittelfeld | Außenverteidiger und Außenstürmer seiner Seite, zentrales Mittelfeld, die andere Seite |
    | Mittelstürmer | hängende Spitze, Linksaußen und Rechtsaußen |
    | hängende Spitze | Mittelstürmer, offensives Mittelfeld, Linksaußen und Rechtsaußen |
    | Außenstürmer | Mittelfeld seiner Seite, offensives Mittelfeld, Mittelstürmer, hängende Spitze, die andere Seite |

  - **Weiter entfernte Positionen** gehen nur bei sehr jungen Spielern (bis 19 Jahre) oder mit dem Merkmal „vielseitig“. So kann aus einem 17-jährigen Innenverteidiger noch ein Stürmer werden.
  - **Torwart ist ausgeschlossen,** in beide Richtungen und in jedem Alter.
  - **Tempo:** 4 Punkte pro Woche bei Positionen mit Startwert ab 75 %, sonst 2 Punkte, mal Alter: bis 19 Jahre ×1,25, bis 23 ×1, bis 27 ×0,8, bis 30 ×0,6, darüber ×0,4.
  - **Höchstwert:** Nachbarposition 90 % (mit „vielseitig“ 95 %), entfernte Position 85 %. Nach Alter weniger: bis 23 Jahre voll, bis 27 Jahre −2, bis 30 Jahre −5, darüber −8. Liegt der Höchstwert nicht über dem, was er dort schon kann, gibt es keine Umschulung.
  - **Selten:** Ein Spieler lernt in seiner Laufbahn eine Position dazu, mit „vielseitig“ zwei. Die Umschulung belegt einen Einzeltrainingsplatz. Computer-Vereine schulen nicht um.
  - Einsätze auf der neuen Position zählen wie eine Trainingswoche zusätzlich. **Gebaut als K07g** (23.11.2026, popolupo, ohne Testlauf, Werte vorläufig):
    - Ab 45 Minuten auf genau der Position, auf die er umschult, gleich in welchem Spiel (auch Testspiele: `testspielNach` ruft `umschulungEinsatz` auf, seit Prüfung FB4).
    - Höchstens einmal in 7 Tagen (`p.umE`), sonst brächte eine englische Woche drei Wochen Fortschritt. Die 7 Tage beginnen nur, wenn der Einsatz wirklich etwas bringt: nicht verletzt, Umschulung noch möglich (Prüfung FB5).
    - Gerechnet wird wie in der Trainingswoche mit Alter und Co-Trainer, aber immer voll: Das Training der laufenden Woche zählt beim Einsatz nicht, sonst wäre ein Einsatz am Dienstag halb so viel wert wie einer am Samstag (Prüfung FB5). Ohne Zufall.
    - Nur wer eine Umschulung hat. Die setzt nur der Spieler von Hand, Computer-Vereine schulen nicht um. Der Gleichschritt bleibt darum gleich.
    - Wer geht, schult nicht weiter um: Vertragsende (Verkauf, Auflösung, `vertragEnde`) und Verleihen (`verleihen`) löschen `p.um` und `p.umE`, wie schon das Abstellen in die Zweite (Prüfung FB6). Für alle anderen Wege (Vertrag ausgelaufen, Leihe zurück, dein Jobwechsel) löscht die Woche (`wocheVerein`) beides bei jedem, der nicht bei dir ist, und Einsätze zählen nur bei dir (Prüfung FC2).
    - Regelwerte: `RT.umschulung.einsatzMinuten` und `einsatzTage`.
- **Plätze:** Wie viele Spieler gleichzeitig Einzeltraining haben, hängt vom Stab ab (K16). Bis dahin 5 Plätze im Kader.
- Gespeichert am Spieler: Lernziele `ls` (K03), trainierte Eignungen `ue = {Position: Wert}` (bis UL irrtümlich im Feld `eig`), abgeschlossene Umschulungen `uf`.

### 3.4 Belastung

- **Last eines Tages** = Frischeverlust aus Training und Spiel.
- **Akute Last** = Summe der letzten 7 Tage. **Chronische Last** = Wochenschnitt der letzten 28 Tage.
- **Belastungssprung** = akute Last / chronische Last. Gespeichert wird nur die Tageslast der letzten 28 Tage je Spieler (`last`), das Verhältnis wird berechnet.
- **Seit Test 5 (9.12.2026, N155):** Der Sprung erhöht das Trainingsrisiko höchstens auf das Dreifache (`sprungMax:3`). Fehlen schon 3 Spieler verletzt, halbiert das Trainerteam das Risiko, ab 5 Verletzten bleibt ein Fünftel (`schonung`). Damit die Saison gleich viele Verletzungen behält, steigt `basis` von 0,0016 auf 0,0022. Vorher hatten einzelne Vereine in der ersten Woche nach dem Urlaub bis zu 11 Verletzte, jetzt höchstens etwa 6 (`tests/verletzt-auftakt.js`).

## 4. Abläufe

1. **Jeden Tag** (in „Tag beenden“, auch an übersprungenen Tagen): Für jeden Spieler die Einheit des Tages nach Plan, Abstand zum Spiel und Status (verletzt, Urlaub, Länderspiel → kein Training). Frische, Last, Kondition, Lernen und Vertrautheit fortschreiben. Verletzungsrisiko würfeln (Tag-Strom „training“, K02).
2. **Startspieler und Rest:** Am Tag nach dem Spiel bekommen Spieler mit mindestens 60 Minuten Regeneration, die übrigen die Rest-Einheit der Vorlage.
3. **Wochenbericht** (Montag, mit K03 zusammen): Belastung der Woche, Verletzungen, Lernfortschritte, Vertrautheit. Warnung bei Belastungssprüngen.
4. **Erinnerung vor „Tag beenden“** (K01, H9): nicht mehr „kein Trainingsplan“, denn es gibt immer eine Vorlage. Stattdessen **„Plan passt nicht“**: harte Einheit am Tag vor einem Spiel, englische Woche mit der Standardwoche, viele Spieler mit Belastungssprung über 1,5. Abschaltbar.

## 5. Regeln und Formeln

### 5.1 Kondition

Ersetzt das feste Ziel je Trainingsstufe aus K03 §5.3:

```
Wochenreiz  = Summe der Einheiten der letzten 7 Tage × Intensität (Kondition zählt doppelt, Regeneration und frei 0)
Konditionsziel = 58 + 4 × Wochenreiz, höchstens 95, ab 30 Jahren je Jahr 1 weniger, „Partylöwe“ 8 weniger
```

- Die Kondition wandert wie in K03 pro Woche um 20 % zum Ziel.
- Standardwoche mit einem Spiel: Wochenreiz etwa 5–6 → Ziel 78–82. Aufbauwoche mit Konditionsschwerpunkt etwa 8 → Ziel 90. Schonwoche etwa 2,5 → Ziel 68.

### 5.2 Entwicklung

- Der **Trainingsfaktor** in K03 §5.1 (bisher 0,8 / 1 / 1,2) wird aus dem Entwicklungsreiz der Woche berechnet: Einheiten Technik und Spielformen, Taktik und Standards, mit Intensität, auf einer Skala von 0,8 (fast kein Training) bis 1,25 (viel und intensiv).
- Liegt die Frische eines Spielers unter 70 %, zählt sein Reiz nur zu 80 % (wer platt ist, lernt schlechter).
- **Folge:** In englischen Wochen ruht die Entwicklung fast. Das ist gewollt und entspricht der Erfahrung aus dem FM (Recherche 3.1).

### 5.3 Lernen und Taktik

- **Lernziele** wachsen nur in Wochen mit mindestens drei Trainingstagen. Sonst gilt die Woche als „ohne Training“ (K03 §5.6). Einheiten Technik und Standards erhöhen das Lerntempo ihrer passenden Merkmale um 20 %.
- **Vertrautheit** (K06 §5.4): Taktik-Einheit normal +2, hoch +3, Spielvorbereitung +1. Das ersetzt die pauschalen +5 pro Woche aus K06. Mit zwei Taktik-Einheiten und einem Spiel pro Woche dauert der Weg von 30 auf 80 etwa sieben Wochen.
- **Spielvorbereitung** am Tag MD-1 oder MD-2: Teamwerte +1 % im nächsten Spiel, +2 %, wenn die Gegneranalyse (K18) vorliegt.
- **Standards:** mindestens eine Standard-Einheit in den letzten 7 Tagen → Torwahrscheinlichkeit nach eigenen Ecken und Freistoßflanken ×1,05 im nächsten Spiel.

### 5.4 Verletzungen im Training

```
Risiko je Spieler und Einheit = 0,0015 × Intensität (0,5 / 1 / 2) × Sprungfaktor × Frischefaktor × Robustheit (K03)
Sprungfaktor   = 1 bis 1,3, dann +1,5 je 0,1 über 1,3 (bei 1,5 also 4)
Frischefaktor  = 1 über 80 %, darunter +5 % je Punkt
```

- **Warum der Sprung und nicht ein „optimaler Bereich“?** Die verbreitete Idee eines sicheren Bereichs von 0,8–1,3 hat sich in der einzigen direkten Prüfung im Fußball nicht bestätigt. Ein erhöhtes Risiko bei Werten über etwa 1,5 ist besser gestützt (Quellen). Wir bestrafen also Sprünge, belohnen aber keinen bestimmten Bereich.
- **Folge für die Vorbereitung:** Wer nach dem Urlaub sofort hart trainiert, macht einen großen Sprung, weil die chronische Last im Urlaub gegen null gefallen ist. Das erklärt die Klage „Verletzungskrise schon in der Vorbereitung“ (Recherche 4b) und macht langsames Steigern zur klugen Entscheidung.
- Verletzungsart und Dauer kommen aus K10. Bis dahin gelten die heutigen Werte (1–3 Wochen).

### 5.5 Trainingsspiel

- Alle, die mitspielen, bekommen Spielpraxis wie ein Drittel eines Pflichtspiels (K03 §5.4) und Frischeverlust wie ein Drittel.
- Kein Lernen im Spiel (K03 §5.6), keine Noten, aber ein kleines Verletzungsrisiko wie bei hoher Intensität.

### 5.6 Trainer

- Bis K16 arbeitet ein Standard-Co-Trainer (Faktor 1). Mit K16 multipliziert seine Qualität Lerntempo, Umschulung und Vertrautheit (0,85–1,15) und bestimmt die Zahl der Einzeltrainingsplätze.
- Der **Athletiktrainer** (K16) senkt das Verletzungsrisiko im Training um bis zu 20 %, der **Torwarttrainer** steuert das Lernen der Torhüter.

## 6. Hebel des Spielers

| Hebel | Nutzen | Preis |
|---|---|---|
| Vorlage wählen oder anpassen | Kondition, Entwicklung, Vertrautheit | Frische, Verletzungsrisiko |
| Intensität | schnellerer Fortschritt | doppeltes Risiko, Belastungssprünge |
| Regeneration einplanen | Frische, weniger Verletzungen | weniger Fortschritt |
| Trainingsspiel | Spielpraxis für Reservisten | Frische, kleines Risiko |
| Lernziele | Merkmale | Einzeltrainingsplätze |
| Umschulung | neue Position | Wochen, ein Platz belegt |
| Vorbereitung langsam steigern | weniger Verletzungen | etwas weniger Kondition zum Start |
| Automatik | spart Zeit | so gut wie der Co-Trainer (K16) |

## 7. Verhalten der Computer-Vereine

- Gleiche Regeln. Sie nutzen die Vorlagen passend zum Spielplan: Standardwoche, englische Woche, Aufbau, Vorbereitung.
- **Vereinsprofil** (K31) verschiebt die Intensität: ein „Malocher-Verein“ trainiert härter, ein Ausbildungsverein mehr Technik.
- **Lernziele** nach Position und Spielstil (K03 §7). **Umschulung** nur bei Mangel auf einer Position.
- Die **Klugheitsstufe** (K02) bestimmt, wie gut sie Belastungssprünge vermeiden.

## 8. Ereignisse

| Karte oder Meldung | Auslöser | Folge |
|---|---|---|
| Spieler bittet um Pause (Entscheidung) | Frische unter 65 % über eine Woche, Professionalität hoch | Pause: Frische, aber weniger Spielpraxis. Weiter: Risiko. |
| Rangelei im Training | Hitzkopf, Rivalität (K14), hohe Intensität | kleine Verletzung möglich, Stimmung (K14) |
| Trainingsweltmeister übertreibt | aus K03 §8 | kleine Verletzung oder Lob |
| Verletzungsserie | drei oder mehr Trainingsverletzungen in zwei Wochen | Hinweis des Arztes auf Belastungssprünge (K10, K16) |
| Lernziel erreicht | aus K03 | Info, Erinnerung „Lernplatz frei“ |
| Umschulung abgeschlossen | Eignung 90 % | Info |

**Gebaut als K07c (22.11.2026, popolupo, ohne Testlauf), Karten nach K30:**
- **Spieler bittet um Pause** (Entscheidung, Voreinstellung Pause): gesunder Spieler deines Kaders mit Frische unter 65 und Professionalität ab 13. Vorläufig ohne „über eine Woche“, die Frische wird nicht über die Zeit gespeichert. Pause: neue Kartenwirkung `pause`, Frische +15, Spielpraxis −5, Stimmung +2. Durchziehen: Stimmung −2, das Risiko liegt in der niedrigen Frische selbst.
- **Verletzungsserie** (Meldung): mindestens drei Trainingsverletzungen deines Kaders in 14 Tagen (laufende und ausgeheilte, aus `p.vl` und `p.vh`).
- **Rangelei im Training** gibt es schon in der Kabine (K14, Hitzköpfe, wöchentlich mit Beziehung), darum keine eigene Karte. Offen bleiben „Trainingsweltmeister übertreibt“, „Lernziel erreicht“ und „Umschulung abgeschlossen“. Stand 24.11.: „Lernziel erreicht“ und „Umschulung abgeschlossen“ gibt es als Meldungen (`merkmalNeu`, `umschulungWoche`). „Trainingsweltmeister übertreibt“ seit K07h (popolupo, ohne Testlauf): Info-Karte mit Chance 0,1 je Woche für einen gesunden Trainingsweltmeister oder Vorbildprofi deines Kaders in der Vorbereitung (42 Tage ab Trainingsauftakt) oder mit Belastungssprung; mit 70 % lobt ihn der Co-Trainer (Selbstvertrauen +1, Stimmung +2), sonst eine Zerrung (neue Kartenwirkung `uebertrieben`).
- Zahlen in `REGELN.karten.training`. Gleichschritt: Karten sind in `tests/lizenz.js` 5a abgeschaltet.

## 9. Wechselwirkungen

| Konzept | Zusammenspiel |
|---|---|
| K03 Spieler | Frische, Kondition, Entwicklung, Lernen, Spielpraxis. K07 ersetzt dort die Trainingsstufe. |
| K06 Taktik | Vertrautheit aus Taktik-Einheiten und Spielvorbereitung |
| K08 Jugend | Jugendliche entwickeln sich vor allem im Training (Faustregel „erst Training, dann Spiele“) |
| K10 Medizin | Verletzungsarten und Dauer, Rückkehr mit Belastungsaufbau |
| K11 Testspiele, Trainingslager | Trainingslager als Block mit besonderen Einheiten |
| K12a Sommer | Vorlage „Vorbereitung“, Leistungstests, Urlaubslänge |
| K13 Spielplan | Abstand zwischen Spielen bestimmt die Vorlage |
| K16 Stab | Qualität, Einzeltrainingsplätze, Automatik, Athletik- und Torwarttrainer |
| K31 Computer-Vereine | Vorlagen und Intensität nach Profil |
| K35a Oberfläche | Wochenplan als Leiste nach Abstand zum Spiel, Belastungsanzeige je Spieler (Regler mit Zonen) |

## 10. Zielwerte und Tests

Testskript: Teil von `tests/spielermodell.js` und `tests/akzeptanz.js`.

| Prüfung | Ziel |
|---|---|
| Training wirkt | Ein Team mit gut gewähltem Plan holt über eine Saison 2–5 Punkte mehr als eines mit „Schonen“ das ganze Jahr |
| Automatik | Ein Standard-Co-Trainer erreicht mindestens 85 % der Punkte-Wirkung des besten Plans. Wer selbst plant, gewinnt etwas, wer es lässt, verliert nicht viel. |
| Dauerhaft hart | Gesamtbilanz über eine Saison höchstens leicht positiv (K03 §10) |
| Englische Wochen | Entwicklung in Wochen mit zwei Spielen mindestens 30 % langsamer als in normalen Wochen |
| Vorbereitung | Sofort hart nach dem Urlaub: mindestens 1,5-mal so viele Trainingsverletzungen in den ersten drei Wochen wie bei langsamem Steigern |
| Kondition | Standardwoche hält sie bei 78–82, Aufbauwoche hebt sie Richtung 90 (K03 §10) |
| Vertrautheit | 30 → 80 in 6–8 Wochen mit zwei Taktik-Einheiten pro Woche |
| Umschulung | Nachbarposition mit 22 Jahren von 75 auf 90 % in etwa vier Wochen. Mit 17 Jahren Innenverteidiger zum Mittelstürmer von 55 auf 85 % in 10–14 Wochen. Mit 24 Jahren nur Nachbarpositionen wählbar. Torwart nie. Mit 30 Jahren langsamer und nur bis 85 %. Nach einer Umschulung keine zweite (mit „vielseitig“ zwei). Fortschritt bleibt nach Speichern und Laden. |
| Verletzungen im Training | Anteil an allen Verletzungen 40–55 % (abgeleitet in K10 §10, prüfen) |

## 11. Stellschrauben

```js
training:{
  einheiten:{regeneration:{frische:4},kondition:{frische:-4,kondition:2,entwicklung:0.3},technik:{frische:-2,entwicklung:1,lernen:0.2},
    taktik:{frische:-2,vertrautheit:2,entwicklung:0.6},standards:{frische:-1,standards:1.05,lernen:0.2},
    vorbereitung:{frische:-1,vertrautheit:1,bonus:0.01,bonusAnalyse:0.02},spiel:{frische:-5,praxis:1/3},frei:{}},
  intensitaet:{leicht:{wirkung:0.5,frische:0.5,risiko:0.5},normal:{wirkung:1,frische:1,risiko:1},hoch:{wirkung:1.3,frische:1.5,risiko:2}},
  vorlagen:{ /* Standardwoche, Englische Woche, Aufbau, Vorbereitung, Schonen nach 3.2 */ },
  startVorlage:'standard',
  kondition:{basis:58,jeReiz:4,max:95},
  entwicklung:{min:0.8,max:1.25,frischeUnter:70,frischeFaktor:0.8},
  lernen:{mindestTage:3},
  umschulung:{verwandt:4,fremd:2,verwandtAb:75,max:90,maxVielseitig:95,einsatzWoche:1},
  einzelPlaetze:5,
  verletzung:{basis:0.0022,sprungAb:1.3,sprungJe01:1.5,sprungMax:3,frischeAb:80,frischeJePunkt:0.05,schonung:{ab:[3,5],f:[0.5,0.2]}},
  last:{akutTage:7,chronischTage:28},
  computerVorlagen:true
}
```

`training.entwicklung` (Stufenfaktoren), `fitnessGrenze`, `erholung`, `abbau`, `computerStufe` und `verletzung` aus der heutigen `regeln.js` fallen weg. Die Trainingsstufe (locker, normal, hart) verschwindet aus dem Menü, sobald die Wochenpläne gebaut sind.

## 12. Offene Fragen

**Vorläufig entschieden** (von mir, ohne Rücksprache, bitte bei Gelegenheit bestätigen oder ändern):

1. **Plan nach Abstand zum Spiel** statt nach Wochentagen. Grund: Spieltage über das Wochenende verteilt und englische Wochen.
2. **Eine Einheit pro Tag,** Doppeleinheiten nur in Vorbereitung und Pausen.
3. **Belastungssprung** als Verletzungsursache, kein „optimaler Bereich“ (Studienlage, siehe 5.4).
4. **Fünf Einzeltrainingsplätze** bis zum Trainerstab (K16).
5. **Trainingsspiel** als eigene Einheit, weil es Reservisten Spielpraxis gibt und in der Community gewünscht wird.

**Vorläufig entschieden bei der Umsetzung (U6a, 8. November 2026):**
6. **Belastung als gleitendes Mittel** über 7 und 28 Tage (zwei Zahlen je Spieler) statt 28 einzelner Tageswerte. Gewohnte Last mindestens 2 pro Tag, sonst wäre nach dem Urlaub jeder erste Trainingstag ein riesiger Sprung (Risiko ×35).
7. **Regeneration** bringt netto +1 Frische. „+4 statt Verlust“ ist als Unterschied zu einer normalen Einheit gelesen. Dazu Grunderholung 2,1 statt 3 pro Tag: Sonst waren Spieler nach drei Spielen in acht Tagen wieder bei 86 % statt 72–82 %. Die Standardwoche endet dadurch bei etwa 97 % Frische vor dem Spiel (statt 100 %), das kostet unter 1 % Stärke für alle gleich.
8. **Standardwoche** mit den mittleren Tagen Taktik, Kondition, Technik (in dieser Reihenfolge). Bei sieben Tagen Abstand bleiben zwei mittlere Tage, so gibt es zwei Taktik-Einheiten wie in 5.3 vorgesehen. Der Entwicklungsreiz dieser Woche (1,5) ist der Normalwert (Faktor 1), die Spanne 0,5 bis 1,25.
9. **Kondition wirkt stärker auf die Ermüdung** (im Spiel und nach dem Spiel): Kondition 68 ermüdet etwa 25 % schneller als 84. Vorher brachte Training gegenüber „Schonen“ kaum etwas.
10. **Trainingsverletzungen:** Grundrate 0,00032 je Einheit (mit Athletiktrainer, K16), damit 40–55 % aller Verletzungen im Training passieren. Das passt zur UEFA-Studie (Spiel 27,5, Training 4,1 Verletzungen je 1000 Stunden) bei üblichen Trainings- und Spielstunden.
11. **„Training wirkt“ wird über die Wirkung geprüft** (Startelf stärker, Kondition höher, nicht mehr Ausfälle), nicht über Punkte: Punkte schwanken über wenige Saisons um ±7 je Saison. Gemessen: Startelf +0,4 bis +0,5 stärker als mit „Schonen“, also etwa +1 Punkt im ersten Jahr und mehr danach.
12. **Vorbereitung** als Vorlage mit vier Wochen (normal, hart, hart, Taktik). Der Co-Trainer nutzt sie bis zum ersten Pflichtspiel. Doppeleinheiten, Leistungstests und Testspiele kommen mit K11 und K12a. **Seit Lauf 30 (T30.1, 28.11.2026, popolupo, vorläufig):** In Woche 4, die bis zum ersten Pflichtspiel gilt, ist Tag 2 Kondition statt Technik. Seit Lauf 11 lag die Kondition zum ersten Ligaspiel bei 77,6 bis 82,6, also immer am unteren Rand des Ziels 80 bis 88 (K12a §10). Erwartet sind etwa 2 Punkte mehr.
13. **Umschulung** belegt einen der fünf Einzeltrainingsplätze. Verwandt heißt: Eignung ohne Fußabzug mindestens 75 %. Der Fuß bleibt nach der Umschulung ein Nachteil (außer bei beidfüßigen). **Geändert am 12.11. nach deiner Entscheidung** (§3.3): nur Nachbarpositionen, entfernte nur sehr jung oder vielseitig, nie Torwart, nach Alter gestaffelt, eine Umschulung je Laufbahn. Vorläufig von mir: was als Nachbar gilt (die verwandten Paare der Eignungstabelle), „sehr jung“ bis 19 Jahre, Torwart auch für sehr junge und vielseitige Spieler ausgeschlossen, die Staffeln für Tempo und Höchstwert, die Grenze von einer Position (zwei mit „vielseitig“), „bestimmtes Talent“ gleich Merkmal „vielseitig“.
14. **Noch nicht gebaut:** (eigene Vorlagen seit K07f, 23.11.2026, popolupo, ohne Testlauf: bis zu drei, je Tag im Abstand zum Spiel wie die festen, nur für deinen Verein und nur ohne Automatik des Bereichs `vorlage`, Formular im Training vorbelegt mit der eingestellten Vorlage) Ereignisse aus §8 außer „Spieler bittet um Pause“ und „Verletzungsserie“ (K07c, §8), „Rangelei im Training“ (K07e, 22.11.2026, ohne Testlauf: Hitzkopf mit Rivale im Kader, Geldstrafe, Aussprache oder laufen lassen; die Intensität des Trainings zählt noch nicht, eine Verletzung gibt es nicht) und der Erinnerung „Lernplatz frei“ (K07d; „Lernziel erreicht“ und „Umschulung abgeschlossen“ gab es schon als Meldung), eigenes Torwarttraining (K16). Bonus +2 % mit Gegneranalyse seit K18c (Gegnerbeobachtung durch einen Scout). Die Erinnerung „Plan passt nicht“ gibt es seit K07b (22.11., popolupo, ohne Testlauf): selbst gewählte Standardwoche in einer englischen Woche (zwei Pflichtspiele höchstens 4 Tage auseinander) oder mindestens drei Spieler der Startelf mit Belastungssprung über 1,5. Eine harte Einheit am Tag vor einem Spiel kann keine Vorlage erzeugen (MD-1 ist immer Spielvorbereitung), darum fehlt dieser Fall.

**Recherchiert:** Anteil der Trainingsverletzungen siehe Nr. 10.

## Quellen

- Belastung im Mikrozyklus, MD+1 und MD-1: [IAT-Datenbank: Three-, four- and five-day microcycles in professional football](https://lida.sport-iat.de/ta/Record/4093698?lng=de), [VBG: Periodisierung des Athletiktrainings im Wochenverlauf (PDF)](https://cdn.vbg.de/media/28868574914f4a79b028fe7c27afad8b/dld:attachment/Periodisierung%20des%20Athletiktrainings%20im%20Wochenverlauf%2005.04.2025_VBG%20Handout.pdf)
- Belastungsverhältnis und Verletzungen: [Frontiers in Physiology, Editorial: Acute:Chronic Workload Ratio – Is There Scientific Evidence? (2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8138569/), [Frontiers in Physiology, Sedeaud et al. (2020)](https://www.frontiersin.org/article/10.3389/fphys.2020.01034/full)
- Training in FM und Anstoss, Verletzungskrise in der Vorbereitung: `konzepte/_recherche-genre.md`, Abschnitte 3.1, 4, 4b
- Lernbremsen, Konditionstraining vor dem Spiel: PLAN §4 (GameStar 4/2000)
- Verletzungsraten in Spiel und Training: [Ekstrand u. a., UEFA Elite Club Injury Study (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8458074)
