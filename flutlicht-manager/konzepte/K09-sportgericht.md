# K09 – Disziplin und Sportgericht

Status: **Entwurf** (7. November 2026), geschrieben ohne Rücksprache. Vorläufige Entscheidungen stehen in Abschnitt 12.
Hängt ab von: K04 (Fouls), K01 (Kalender, Fristen) · Wird gebraucht von: K05, K10, K13, K27, K29, K34.

**Umsetzungshinweise (U7a, 9. November 2026):** Gebaut sind Foularten mit Kartenquoten, Meckern und Tätlichkeiten in der Engine, ein Schiedsrichter-Pool mit Strenge und Elfmeterneigung, Sperren getrennt nach Liga und Pokal sowie das Sportgericht nach Roter Karte (Antrag, Frist, Einspruch, Urteil) mit Wiederholungstätern. Code in `js/disziplin.js`, Werte in `REGELN.disziplin`. Das Sportgericht steht im Büro, die Frist ist ein Halt. Test: `tests/disziplin.js`. Abweichungen in §12 unter U7a.

## 1. Ziel und Spielgefühl

- **Karten in echter Häufigkeit** (We Are Football 1 hatte „zu viele Karten“, Recherche 4).
- **Das Sportgericht ist ein Prozess über Tage** mit einer Entscheidung: Strafe annehmen oder Einspruch einlegen.
- **Charakter zählt:** Hitzköpfe sehen mehr Karten, Wiederholungstäter werden härter bestraft.
- **Worte haben Folgen:** Wer den Schiedsrichter öffentlich angreift, bekommt Post vom Kontrollausschuss (K29).
- **Fans gehören dazu:** Pyrotechnik kostet Geld und im Wiederholungsfall Zuschauer.

## 2. Vorbilder und Abgrenzung

- **Echte DFB-Regeln** als Grundlage, soweit belegt (Abschnitt 3.2).
- **Rohmaterial Kapitel 6:** Foularten, Verfahren über Tage, Strafmaß mit Zufall, Widerspruch. Übernommen und an die Regeln angepasst.
- **Bewusst anders:** keine Schiedsrichter, die je nach Tabellenlage pfeifen (K02 §5.3: kein Gummiband). Schiedsrichter unterscheiden sich nur in der Strenge.

## 3. Begriffe und Daten

### 3.1 Foularten

| Art | Anteil an Fouls | Folge |
|---|---|---|
| normal | 80 % | meist keine Karte (Gelb 3 %) |
| taktisch | 12 % | Gelb 70 % |
| rücksichtslos | 7 % | Gelb 85 %, Rot 5 % |
| brutal | 0,3 % | Rot |
| Notbremse | bei Konter und Großchance | Rot, im Strafraum mit Ballversuch Gelb und Elfmeter |
| Handspiel auf der Linie | sehr selten | Rot und Elfmeter |
| Unsportlichkeit, Meckern | je Spiel und Team etwa 0,15 | Gelb |
| Zeitspiel | bei „Zeit schinden“ (K05) | Gelb |
| Tätlichkeit | ligaweit etwa einmal pro Saison | Rot, schweres Verfahren |

### 3.2 Sperren (echte Regeln, soweit gefunden)

| Fall | Regel |
|---|---|
| Gelbe Karten in der Liga | Sperre für das nächste Ligaspiel nach der 5., 10. und 15. Gelben Karte. Danach zählt es neu. |
| Gelbe Karten im DFB-Pokal | ebenfalls nach der 5. Gelben im laufenden Wettbewerb ein Pokalspiel. Pokalkarten zählen nicht für die Liga und verfallen nach der Pokalsaison. In der Pokalgeschichte hat bisher kein Spieler wegen einer Gelbsperre gefehlt. |
| Gelb-Rot | automatisch ein Spiel Sperre im selben Wettbewerb |
| Rot | Das Sportgericht legt die Dauer im Einzelfall fest. Im Pokal laufen Rot-Sperren in die nächste Pokalsaison weiter. |
| Geltungsbereich | Liga und Pokal werden getrennt behandelt (Quellen). Recherche 29.11.2026: Die Sperre des Sportgerichts nach einer Roten Karte in der Liga gilt für Meisterschaftsspiele, nicht für den Pokal, und umgekehrt ([DFB: Sperren](https://www.dfb.de/ueber-uns/verbandsrecht/sperren), [90min: Rote Karte im Pokal, auch in der Bundesliga gesperrt?](https://www.90min.de/rote-karte-im-pokal-ist-manuel-neuer-auch-in-der-bundesliga-gesperrt), [DFB-Rechts- und Verfahrensordnung](https://assets.dfb.de/uploads/000/328/559/original_Heft_07_Rechts_Verfahrensordnung_Ethik_Kodex_20251219.pdf)). Bis zum Urteil ist ein Spieler nach einer Roten Karte aber vorläufig für jeden Spielbetrieb gesperrt. Diese kurze vorläufige Sperre bildet das Spiel noch nicht ab. |

**Heute im Spiel** zählen Sperren über alle Wettbewerbe zusammen, und es gibt nur Gelbsperren nach der 5. Karte (Konsistenzprüfung H3). K09 trennt nach Wettbewerb.

### 3.3 Schiedsrichter

- Erfundener Pool je Liga, etwa 24 Namen, je mit **Strenge** (0,85–1,15 auf Karten), **Elfmeterneigung** (0,9–1,1) und einem Ruf.
- Zufällig angesetzt, aus dem Tag-Strom „sportgericht“ (K02).
- Ersetzt die vorläufige Strenge je Spiel aus K04 §5.11.

### 3.4 Im Spielstand

| Feld | Inhalt |
|---|---|
| Spieler `kt` | Gelbe Karten je Wettbewerb, Saison: `{liga:3,pokal:1}` |
| Spieler `sp_` | Sperren je Wettbewerb: `{liga:1,pokal:0}` (ersetzt `sus`) |
| Spieler `vg` | Vergehen der letzten 12 Monate (für Wiederholungstäter) |
| `S.verfahren` | laufende Verfahren: Spieler, Vergehen, Antrag, Frist, Stand |
| `S.schiri` | Pool je Liga |

## 4. Abläufe

### 4.1 Nach einer Roten Karte

| Tag | Was passiert |
|---|---|
| 0 | Rote Karte. Der Spieler ist **vorläufig** für das nächste Spiel desselben Wettbewerbs gesperrt. |
| 1–2 | Der Kontrollausschuss beantragt eine Strafe (5.2). Meldung mit Frist. |
| bis Frist (2 Tage) | **Entscheidung:** zustimmen (Strafe sofort rechtskräftig) oder Einspruch. Ohne Antwort gilt Zustimmung. |
| 3–10 | Bei Einspruch: Verhandlung, dann Urteil. Bis dahin bleibt die vorläufige Sperre. |

Die Entscheidung ist ein Halt (Frist, K01). Bei etwa einer Roten Karte alle zwei Monate pro Team belastet das das Halte-Budget kaum.

### 4.2 Gelb und Gelb-Rot

Laufen automatisch, ohne Verfahren. Meldung im Posteingang, Sperre in der Aufstellung sichtbar.

### 4.3 Äußerungen

Kritisiert der Trainer (du oder ein Computer-Trainer) in der Pressekonferenz den Schiedsrichter scharf (K29), ermittelt der Kontrollausschuss. Ergebnis nach 3–7 Tagen: Verwarnung, Geldstrafe oder bei Wiederholung ein Innenraumverbot für ein bis zwei Spiele.

### 4.4 Zuschauer-Vergehen

Pyrotechnik, Würfe, Platzsturm (Häufigkeit aus den Fangruppen, K27). Verfahren nach 5–14 Tagen: Geldstrafe für den Verein, im Wiederholungsfall Teilausschluss (ein Block bleibt leer, weniger Einnahmen, K23).

## 5. Regeln und Formeln

### 5.1 Karten im Spiel

- Fouls kommen aus K04 §5.4. Die Art des Fouls wird nach 3.1 gewürfelt.
- **Faktoren** auf die Kartenwahrscheinlichkeit: Strenge des Schiedsrichters, Einsatz hart ×1,7 (wie heute), fair ×0,5, Hitzkopf ×1,5, ungestüm ×1,4 (über mehr Fouls), Frische unter 60 % ×1,2, Rückstand in der Schlussphase ×1,2, Derby ×1,3.
- **Gelb-Rot:** Ein Spieler mit Gelb foult vorsichtiger (Foulrate ×0,7), außer Hitzköpfe.
- **Videobeweis:** wandelt in etwa 3 % der Roten Fälle eine Gelbe Karte in Rot um und umgekehrt (Zahl prüfen).

### 5.2 Strafmaß bei Rot

```
Antrag = Grundstrafe + Wiederholungstäter + Verletzungsfolge + Zufall (−1 bis +1), mindestens 1
```

| Vergehen | Grundstrafe (Spiele) | Spanne |
|---|---|---|
| Notbremse, Handspiel auf der Linie | 1 | 1–2 |
| grobes Foulspiel (rücksichtslos, brutal) | 2 | 1–4 |
| Unsportlichkeit gegen den Schiedsrichter | 2 | 1–5 |
| Tätlichkeit | 4 | 3–6 |
| schwere Tätlichkeit, Angriff auf den Schiedsrichter | 8 | 6–12 |

- **Wiederholungstäter:** +1 je Rote Karte in den letzten 12 Monaten.
- **Verletzungsfolge:** +1, wenn der Gegner vier Wochen oder länger ausfällt (K10).
- **Geldstrafe** für den Spieler zusätzlich, die der Verein intern weitergibt oder erlässt (Stimmung, K14).

### 5.3 Einspruch

- Kosten: 10.000–30.000 € für den Anwalt (K23).
- **Ausgang:** bestätigt 60 %, gemindert um ein Spiel 30 %, erhöht um ein Spiel 10 %.
- **Lage verschiebt das:** eindeutige Szene (Tätlichkeit, Videobeweis) → seltener gemindert. Harte Entscheidung (rücksichtslos, erste Rote Karte) → öfter gemindert.
- Die Zahlen sind Spielwerte, keine echte Statistik (nicht recherchiert).

### 5.4 Äußerungen und Trainer

- Geldstrafe für Schiedsrichterkritik: 5.000–50.000 €, nach Schärfe und Wiederholung.
- **Trainer-Karten:** Protest an der Seitenlinie (Auswahl beim automatischen Halt nach Elfmeter oder aberkanntem Tor, K05) kann Gelb bringen. Nach der 4. Gelben eine Spielsperre (Zahl prüfen).
- **Gesperrter Trainer** sitzt auf der Tribüne: keine Zurufe, die Halbzeitansprache hält der Co-Trainer (Qualität nach K16).

### 5.5 Zuschauer

- Geldstrafe je Vorfall nach Schwere, verdoppelt bei Wiederholung in 12 Monaten.
- Dritter schwerer Vorfall in 12 Monaten: Teilausschluss für ein Heimspiel (Block mit 10 % der Plätze leer).

## 6. Hebel des Spielers

| Hebel | Wirkung | Preis |
|---|---|---|
| Einsatz fair (K06) | weniger Karten und Sperren | weniger Zweikampfstärke |
| Spieler mit Gelb auswechseln (K05) | keine Gelb-Rot-Gefahr | Wechsel verbraucht |
| Strafe annehmen | sofort Klarheit, keine Kosten | volle Strafe |
| Einspruch | Chance auf Minderung | Kosten, kleines Risiko der Erhöhung, Sperre bleibt vorläufig |
| Geldstrafe erlassen oder weitergeben | Stimmung (K14) | Geld |
| Schiedsrichter kritisieren (K29) | Rückhalt bei Fans und Spielern | Geldstrafe, Sperre |
| Fanarbeit (K27) | weniger Zuschauer-Vergehen | Geld, Zeit |

## 7. Verhalten der Computer-Vereine

- Gleiche Regeln. Einspruch nach Lage: bei harter Entscheidung und wichtigem Spieler eher ja.
- Computer-Trainer mit „Heißsporn“-Profil (K31) kritisieren öfter Schiedsrichter.

## 8. Ereignisse

| Karte | Auslöser | Folge |
|---|---|---|
| Einspruch? (Entscheidung) | Antrag nach Roter Karte | siehe 4.1 |
| Gelbsperre droht | Spieler mit 4, 9 oder 14 Gelben vor einem wichtigen Spiel | Info, Erinnerung vor „Tag beenden“ (abschaltbar) |
| Bewusst Gelb abholen | Spieler mit 4 Gelben, unwichtiges Spiel vor einem wichtigen | **nicht** im Angebot. Das Sportgericht bestraft so etwas, und wir machen es nicht zur Taktik. |
| Rudelbildung | Rote Karte im Derby, Zufall | Geldstrafe für beide Vereine |
| Pyro-Show | Fangruppe, Derby (K27) | Geldstrafe, Presse (K29) |
| Wurfgeschosse (seit K09h) | Heimniederlage, Zufall | Geldstrafe, zählt als Zuschauer-Vergehen (§4.4) |

**Gebaut als K09e** (23.11.2026, popolupo, ohne Testlauf, Anlasskarten nach deinem Pflichtspiel): „Pyrotechnik im Derby“ (Entscheidung nach einem Derby, Chance 0,3: zahlen und Täter ermitteln, zahlen und schweigen oder Einspruch; 12.000 € in der 3. Liga, nach Liga mehr) und „Rudelbildung“ (nach einem Derby mit Roter Karte, Chance 0,5, 6.000 €). Die Strafe gegen den anderen Verein fehlt, Karten gelten nur deinem Verein.

## 9. Wechselwirkungen

| Konzept | Zusammenspiel |
|---|---|
| K03 Spieler | Hitzkopf, ungestüm, Temperament |
| K04 Engine | Fouls mit Ort und Art, Karten im Spiel |
| K05 Live-Spiel | Gelb-Rot-Gefahr, Protest an der Seitenlinie, gesperrter Trainer |
| K06 Taktik | Einsatz, Pressing mit mehr Fouls |
| K10 Medizin | Verletzungen aus Fouls, Verletzungsfolge im Strafmaß |
| K13 Wettbewerbe | Sperren je Wettbewerb, Relegation |
| K14 Kabine | Geldstrafe erlassen oder weitergeben |
| K23 Finanzen | Geldstrafen, Anwaltskosten, Einnahmeausfall durch Teilausschluss |
| K27 Fans | Zuschauer-Vergehen |
| K29 Presse | Schiedsrichterkritik, Berichte über Sperren |
| K34 Statistik | Karten, Sperren, Fairplay-Tabelle |

## 10. Zielwerte und Tests

**Echte Anker:** In der Bundesliga 2024/25 gab es 30 Rote und 28 Gelb-Rote Karten in 306 Spielen (DFB-Datencenter).

| Prüfung | Ziel |
|---|---|
| Gelbe Karten pro Team und Spiel | 1,5–2,2 (K04 §10) |
| Rote Karten (direkt) pro Spiel | 0,07–0,13 (2024/25: 0,10) |
| Gelb-Rote Karten pro Spiel | 0,06–0,12 (2024/25: 0,09) |
| Tätlichkeiten ligaweit | 0–3 pro Saison |
| Gelbsperren im Pokal | praktisch nie |
| Hitzköpfe | sehen im Schnitt 1,3- bis 1,7-mal so viele Karten wie andere |
| Einspruch | gemindert in 25–35 % der Fälle (Spielwert) |
| Verfahren | Urteil spätestens 10 Tage nach dem Spiel |

## 11. Stellschrauben

```js
disziplin:{
  foulArten:{normal:{anteil:0.80,gelb:0.03},taktisch:{anteil:0.12,gelb:0.70},ruecksichtslos:{anteil:0.07,gelb:0.85,rot:0.05},brutal:{anteil:0.003,rot:1}},
  meckern:0.15,taetlichkeitJeSaison:1,
  faktoren:{hart:1.7,fair:0.5,hitzkopf:1.5,muedeUnter:60,muede:1.2,rueckstand:1.2,derby:1.3,mitGelb:0.7},
  gelbsperre:{liga:[5,10,15],pokal:[5],spiele:1},gelbRot:1,
  rot:{notbremse:[1,1,2],grob:[2,1,4],unsportlich:[2,1,5],taetlichkeit:[4,3,6],schwer:[8,6,12],wiederholung:1,verletzung:1,verletzungAbTagen:28,zufall:1},
  verfahren:{antragTage:[1,2],frist:2,urteilTage:[3,10]},
  einspruch:{kosten:[10000,30000],bestaetigt:0.60,gemindert:0.30,erhoeht:0.10},
  aeusserung:{geld:[5000,50000],innenraumSpiele:[1,2]},
  trainerGelbSperreAb:4,
  zuschauer:{wiederholungFaktor:2,teilausschlussAb:3,blockAnteil:0.10},
  schiri:{proLiga:24,strenge:[0.85,1.15],elfmeter:[0.9,1.1]},
  var:{kartenKorrektur:0.03}
}
```

`engine.karten`, `engine.gelbSperreAb` und `engine.rotSperre` gehen darin auf.

## 12. Offene Fragen

**Vorläufig entschieden** (von mir, ohne Rücksprache):

1. **Kein „bewusst Gelb abholen“** als Spieleroption. Es wäre ein Exploit und ist im echten Fußball strafbar.
2. **Liga-Rotsperren gelten vorläufig nur in der Liga,** Pokal-Rotsperren nur im Pokal (auch in der nächsten Pokalsaison). **Belegt am 29.11.2026:** So ist es auch beim DFB (§3.2, Geltungsbereich). Noch nicht im Spiel: die vorläufige Sperre bis zum Urteil, die für alle Spiele gilt.
3. **Relegation** zählt vorläufig zur Liga: Gelbe Karten und Sperren aus der Liga gelten dort. **Belegt am 29.11.2026** ([t-online zur Relegation 2021](https://www.t-online.de/sport/id_74177458/bundesliga-relegation-drei-spieler-bei-hsv-und-ksc-gesperrt.html), [90min: Gelb-Gefahr vor der Relegation](https://www.90min.de/posts/6369438-obacht-vfb-gelb-gefahr-vor-den-relegationsspielen)): Die Relegation zählt zur laufenden Saison, die Gelben Karten werden mitgenommen, wer dort die fünfte sieht, ist im nächsten Spiel gesperrt. So ist es im Spiel.
4. **Trainer-Karten** mit Sperre nach der 4. Gelben (Zahl prüfen) und Tribüne als Folge.
5. **Einspruch-Ausgänge** sind Spielwerte, nicht recherchiert.

**Vorläufig entschieden bei der Umsetzung (U7a, 9. November 2026):**
6. **Rote Karten in Liga und Pokal getrennt** (Nr. 2 bestätigt): Laut 90min.de werden Platzverweise in Bundesliga und DFB-Pokal getrennt behandelt und nur im eigenen Wettbewerb abgesessen. Das ist ein Fachartikel, das DFB-Regelwerk selbst habe ich nicht eingesehen.
7. **Die Gelbe vor einer Gelb-Roten Karte zählt nicht** für die Gelbsperre. Nicht belegt, prüfen.
8. **Gelbsperren verfallen am Saisonende,** Rot- und Gelb-Rot-Sperren laufen in die nächste Saison weiter, in Liga und Pokal. Belegt nur über Forenbeiträge, die die DFL-Spielordnung zitieren („Eine Übertragung auf das neue Spieljahr ist ausgeschlossen“). Den Originaltext habe ich nicht gefunden.
9. **„Rückstand in der Schlussphase ×1,2“ (5.1) ist vorläufig aus** (Stellschraube `faktoren.rueckstand` = 1,0). In der Simulation verschob der Faktor die Form zugunsten der schwachen Kader (Test „Keine Formspirale“ auf drei Seeds um etwa 0,6 Punkte). Die Ursache ist noch nicht geklärt.
10. **Foularten kalibriert:** Mit den Rohwerten aus 3.1 gäbe es etwa doppelt so viele Rote Karten. Gebaut sind normal 80 % (Gelb 2,2 %), taktisch 12 % (Gelb 56 %), rücksichtslos 7,7 % (Gelb 80 %, Rot 2,2 %), brutal 0,06 %, Notbremse 0,12 %. Dazu kommen Meckern (0,15 Gelb je Spiel und Team, 2 % davon Rot wegen Beleidigung) und Tätlichkeiten (0,0016 je Spiel und Team, 5 % davon schwer). Die Notbremse ist eine Foulart, keine eigene Konter-Szene.
11. **Strafmaß ohne Verletzungsfolge:** Verletzungen aus der Engine sind noch nicht mit dem Foul verknüpft. Kommt mit K10.
12. **Einspruch:** Ausgang nach Lage. Eine harte Entscheidung (erste Rote Karte, kein Tätlichkeitsfall) wird zu 35 % gemindert und zu 5 % erhöht, eine eindeutige (Tätlichkeit) zu 10 % gemindert und zu 15 % erhöht, sonst 25 % und 10 %. Im Mittel sind es so etwa 30 % gemindert. Bei einem Antrag von nur einem Spiel ist kein Einspruch möglich. Computer-Vereine legen Einspruch ein, wenn ein Stammspieler hart bestraft wurde (60 %), sonst nur selten (10 %).
13. **Zweite Rote Karte vor dem Urteil:** Es bleibt ein Verfahren, gewertet wird das schwerere Vergehen.
14. **Noch nicht gebaut:** Trainer-Karten für Computer-Trainer, Protest nach einem aberkannten Tor (die Engine kennt keine aberkannten Tore), Videobeweis, Rudelbildung und Zuschauer-Vergehen bei Computer-Vereinen (die Karten gelten nur deinem Verein, K09e, K09h), Verfahren nach 5–14 Tagen (die Karten urteilen sofort; seit K09k, 25.11.2026, urteilt die Rudelbildung erst nach 5 bis 14 Tagen über die neue Kartenwirkung `verfahren`, fest aus dem Seed, die übrigen Karten noch sofort). Äußerungen von Computer-Trainern seit K09j (25.11.2026, popolupo, ohne Testlauf, vorläufig): Nach einer Niederlage mit Platzverweis in deiner Liga schimpft der Trainer des Verlierers je nach Medienprofil über den Schiedsrichter (laut 50 %, Psychospieler 30 %, Floskel 10 %, höchstens eine Meldung je Spieltag, `REGELN.presse.medienprofil.ki.schiri`). Seit Prüfung FO5 wirklich je Spieltag (`S.kiSchiri`), nicht je Tag, und der Text spricht vom Platzverweis (auch Gelb-Rot). Nur Meldung, fest aus dem Seed, ohne Verfahren und ohne Folgen für Beziehungen. Der Derby-Faktor (Karten nach Fouls ×1,3) gilt seit K09d (22.11.2026, popolupo, ohne Testlauf), auch für brisante Spiele (K17 §5.2: Beziehung der Vereine unter −50), nicht in Testspielen. Geldstrafen für Spieler seit K09c (22.11.2026, popolupo, ohne Testlauf, Beträge GESCHÄTZT): nach einem Urteil gegen deinen Spieler eine Karte „Vereinsstrafe“ im Büro, 20.000, 8.000 oder 3.000 € je Spiel Sperre nach Liga, Antwort binnen 3 Tagen. Verhängen: Geld in die Kasse (Buchung „Vereinsstrafen“), Stimmung des Spielers −6, Glaubwürdigkeit +2. Verzichten: Stimmung +3, Glaubwürdigkeit −1. Ohne Antwort keine Strafe. Nicht unter der Automatik des Sportgerichts (Gleichschritt). Seit Prüfung EA: mehrere Karten zugleich, Halt „Frist“ am letzten Tag, nur für Rote Karten bei deinem Verein. Die Erinnerung „Gelbsperre droht“ gibt es seit K09b (22.11., popolupo, ohne Testlauf): am Ligaspieltag für Spieler der Startelf, die mit der nächsten Gelben fehlen würden, wenn das nächste Ligaspiel ein Derby oder Spitzenspiel ist, im Menü abschaltbar. Die Kader-Ansicht zeigt nur einen Hinweis bei 4, 9 oder 14 Gelben.

**Gebaut als K09f** (24.11.2026, popolupo, ohne Testlauf, Werte vorläufig): Kontrollausschuss nach Äußerungen (§4.3, §5.4).
- **Wann:** Du kritisierst in der Pressekonferenz den Schiedsrichter, nach einem Urteil das Sportgericht (K29, K29h). Mit 30 % ermittelt der Kontrollausschuss (`RPK.schiri.verfahren`, wie vorher die sofortige Strafe). Eine Meldung sagt es dir.
- **Urteil** nach 3 bis 7 Tagen (`tage`, eigener Strom), ohne Entscheidung und ohne Halt:
  - Erster Fall in zwölf Monaten (`gedaechtnis`): mit 50 % nur eine Verwarnung (`verwarnung`), sonst eine Geldstrafe.
  - Geldstrafe nach Liga wie bisher (1. Liga 20.000–50.000 €, 2. Liga 10.000–25.000 €, 3. Liga 5.000–12.000 €), je früherem Fall in zwölf Monaten × 1,5, höchstens doppelt (`wiederholung`, `wiederholungMax`). Gebucht unter „Strafen“.
  - Die bestrafte Kritik kommt am Tag des Urteils in die Chronik (K34), mit der Schlagzeile der Pressekonferenz.
- **Jobwechsel:** Das Verfahren läuft weiter, zahlen muss dann der alte Verein.
- **Innenraumverbot:** Seit K09g kommt bei Wiederholung zur Strafe ein Innenraumverbot: beim zweiten Fall in zwölf Monaten ein Spiel, ab dem dritten zwei (`REGELN.disziplin.trainer.innenraum`). Es gilt dir, nicht dem Verein, also auch nach einem Jobwechsel.
- **Gleichschritt:** Delegierte Pressekonferenzen kritisieren nie den Schiedsrichter, also gibt es in 5a keine Verfahren.

**Gebaut als K09h** (24.11.2026, popolupo, ohne Testlauf, Werte vorläufig): Zuschauer-Vergehen deines Vereins (§4.4, §5.5).
- **Was zählt:** die Karten „Pyrotechnik im Derby“ (jede Wahl, K09e), „Platzsturm“ (K27g) und neu „Wurfgeschosse“ (Info-Karte nach einer Heimniederlage in einem Pflichtspiel, Chance 0,05 je Woche, 5.000 € in der 3. Liga, nach Liga mehr). Sie tragen die Kartenwirkung `zuschauer` mit dem Grundwert ihrer Strafe. Die Karte „Pyrotechnik“ im Europapokal zählt nicht, die UEFA führt ihr eigenes Register.
- **Wiederholung:** Gezählt werden die Vorfälle der letzten 365 Tage (`REGELN.disziplin.zuschauer.tage`) des Vereins, den du gerade trainierst (`S.zv`). Ab dem zweiten kommt ein Zuschlag in Höhe der Strafe dazu, die Strafe verdoppelt sich also (`zuschlag`, nach Liga wie das Kartengeld, gebucht unter „Strafen“).
- **Teilausschluss:** Ab dem dritten Vorfall (`ausschlussAb`) bleibt beim nächsten Heimspiel in Liga oder Pokal ein Block mit 10 % der Plätze leer (`block`, `S.ausschluss`). Weniger Zuschauer und Fanartikel, es fallen Einzelkarten weg. Die Dauerkarten trifft er nicht, sie gibt es höchstens für 90 % der Plätze (der Rest ist Gästeblock, Prüfung FF2). Nicht im Europapokal. Nach einem Jobwechsel verfällt er. Seit Prüfung FF3 zählen „Pyrotechnik im Derby“ und „Wurfgeschosse“ nicht nach Europapokalspielen, „Wurfgeschosse“ nicht nach dem Pokalfinale (neutraler Platz).
- **Fanarbeit (K25):** Läuft die Kampagne, kommen „Pyrotechnik im Derby“ und „Wurfgeschosse“ um 30 % seltener (Kartenfeld `fanarbeit`, `REGELN.marketing.kampagnen.fanarbeit.vergehen`). Der Platzsturm kommt aus Freude, dort wirkt sie nicht.
- **Gleichschritt:** kein neuer Würfel (die Karten würfeln wie bisher einmal je Woche), Fanarbeit gibt es nur per Klick.

**Gebaut als K09g** (24.11.2026, popolupo, ohne Testlauf, Werte vorläufig): Trainer-Karten und Tribüne (§5.4).
- **Protest an der Seitenlinie:** Im Live-Spiel erscheint bis zu 2 Minuten nach einem Elfmeter gegen dich oder einem Platzverweis bei dir der Knopf „Protestieren“ (einmal je Anlass, Bereich `zurufe`). Die Mannschaft wird wach wie bei „Druck machen!“ (mit dessen Abnutzung). Der Schiedsrichter zeigt dir mit 35 % × seiner Strenge Gelb (`protestGelb`, ohne Zufall aus Saison, Tag, Minute und Zahl der Proteste). Seit Prüfung FL8 wirklich 35 %: Rot (K09i) wird vorher mit demselben Wert geprüft, Gelb gilt bis (`protestRot` + `protestGelb`) × Strenge, vorher blieben nur etwa 31 %.
- **Sperre:** Jede vierte Gelbe der Saison sperrt dich ein Pflichtspiel (Bundesliga seit 2019/20). Die zweite Gelbe im selben Spiel ist Gelb-Rot: sofort auf die Tribüne und ein Spiel Sperre (die zweite Gelbe zählt nicht mit). Dazu das Innenraumverbot des Kontrollausschusses (K09f). Die Sperre gilt dir (`S.trainerK`), läuft also nach einem Jobwechsel und über den Saisonwechsel weiter, die Gelben verfallen zum Saisonende. Testspiele zählen nicht. Eine Sperre aus einem Spiel gilt erst ab dem nächsten.
- **Auf der Tribüne:** keine Zurufe an Mannschaft oder Spieler, keine Ansprache von dir. In der Halbzeit spricht der Co-Trainer: Mit Wahrscheinlichkeit Qualität ÷ 20 (K16) wählt er die passende Ansprache, sonst „Taktik betonen“. Seine Ansprache ändert deine Glaubwürdigkeit nicht. Wechsel und Taktik gibst du weiter durch. In simulierten Spielen gibt es ohnehin keine Ansprache, dort ändert die Sperre nichts.
- **Büro:** Karte „Du als Trainer“ bei laufender Sperre und eine Gelbe vor der nächsten Sperre.
- **Gleichschritt:** Gelbe gibt es nur nach deinem Protest, Innenraumverbote nur nach deiner Kritik. In 5a passiert beides nicht.
- **Rote Karte für den Trainer seit K09i** (24.11.2026, popolupo, ohne Testlauf, vorläufig): Mit 4 % × Strenge des Schiedsrichters bringt ein Protest gleich Rot (`protestRot`, vor der Gelben geprüft): sofort auf die Tribüne und zwei Spiele Sperre (`rotSpiele`), ohne Gelbe in der Saisonzählung. In der Halbzeitpause spricht dann der Co-Trainer.
- **Seit Prüfung FG:** Neuladen mitten im Live-Spiel setzt die Tribüne nicht neu, eine Sperre aus diesem Spiel gilt also weiter erst ab dem nächsten (FG1). Gelb-Rot in der Halbzeitpause: Der Co-Trainer hält die Ansprache, die Anzeige nennt ihn nur, wenn er sie wirklich gehalten hat (FG2, `S.live.anspCo`).

15. **Lernstufen (K36, nachgetragen 9.11.):** Karten, Sperren und Verfahren sind ab der ersten Lizenz (Teamleiter) als Information sichtbar. Strafe annehmen oder Einspruch einlegen ab der A-Lizenz (Stufe 4). Davor entscheidet der Verein nach der Regel der Computer-Vereine (`kiEinspruch`), im Posteingang steht nur eine Zeile.

**Noch zu recherchieren:** Höhe echter DFB-Geldstrafen für Pyrotechnik. (Am 29.11.2026 geklärt: Liga-Rot im Pokal, §3.2; Relegation, Frage 3. Trainer: Gelb-Rot sperrt für das nächste Spiel desselben Wettbewerbs, die Sperre nach der vierten Gelben stand 2019 in den Plänen von DFB und DFL, [ms-aktuell zur Gelb-Roten für Trainer](https://ms-aktuell.de/?p=156860), [echo24 zur Regel 2019](https://www.echo24.de/sport/fussball/bundesliga-regel-revolution-trainer-nach-vier-gelben-karten-gesperrt-zr-12328637.html); den heutigen Wortlaut habe ich nicht eingesehen. Das Spiel sperrt nach der vierten Gelben oder nach Gelb-Rot, das bleibt.)

## Quellen

- Gelbsperren Liga und Pokal getrennt, Pokal-Rot läuft weiter: [90min.de: Karten im DFB-Pokal](https://www.90min.de/posts/karten-im-dfb-pokal-zahlen-sperren-auch-fur-die-bundesliga), [ran.de: Warum es noch nie eine Gelbsperre im Pokal gab](https://ran.joyn.de/sports/fussball/dfb-pokal/dfb-pokal-warum-es-noch-nie-eine-gelbsperre-gab-113230), [DFB: Sperren](https://www.dfb.de/ueber-uns/verbandsrecht/sperren), [DFB: DFB-Pokal (englisch)](https://www.dfb.de/en/national-tournaments/dfb-cup-men/)
- Rote Karte im Einzelfall: [bundesliga.com: Die Rote Karte](https://www.bundesliga.com/de/faq/wie-sehen-die-fussball-regeln-aus/die-rote-karte-als-disziplinarische-massnahme-im-fussball-22821)
- Gelb-Rot und Wahrnehmung der ersten Gelben: [LTO](https://www.lto.de/recht/nachrichten/n/fussball-platzverweis-sperre-sportgericht-freiburg-bundesliga-stille-verwarnung)
- Trainer-Karten: [echo24.de](https://www.echo24.de/sport/fussball/bundesliga-regel-revolution-trainer-nach-vier-gelben-karten-gesperrt-zr-12328637.html)
- Platzverweise 2024/25: [DFB-Datencenter](https://datencenter.dfb.de/ranglisten/bundesliga/2024-25)
- Foularten, Verfahren, Strafmaß: `konzepte/_rohmaterial-logik-v1.md`, Kapitel 6
