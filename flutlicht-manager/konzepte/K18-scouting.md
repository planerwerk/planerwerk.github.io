# K18 – Scouting und Informationsnebel

Status: **Entwurf** (7. November 2026), geschrieben ohne Rücksprache. Vorläufige Entscheidungen stehen in Abschnitt 12. **Umgesetzt in U9a** (11. November 2026, `js/scouting.js`, Test `tests/scouting.js`): Kenntnis je Spieler, ehrliche Spannen für fremde Spieler, Merkmale nach Kenntnis, Scouts als Rolle im Stab mit Qualität, Gebiet und Lieblingstyp, Beobachtung mit Bericht, Suchauftrag, Verblassen, Kenntnis aus Spielen, öffentlicher Marktwert. Computer-Vereine bewerten noch mit wahren Werten (kommt mit U11). Abweichungen in Abschnitt 12. **Auslandsscouting umgesetzt in U9b** (11. November 2026, Test `tests/ausland.js`): Grundkenntnis 5 für den Auslandspool, Gebiet der Scouts wirkt, Reisekosten Ausland, Suchauftrag mit Region.
Hängt ab von: K03 (Werte, Sichtbarkeit), K16 (Scouts als Mitarbeiter), K35a (unscharfe Regler) · Wird gebraucht von: K06, K08, K19, K20, K31, K32.

## 1. Ziel und Spielgefühl

- **Jeder Spieler hat echte Werte, aber was du siehst, hängt vom Scouting ab** (PLAN §2). Besonders unsicher sind Jugendspieler und Spieler aus dem Ausland.
- **Ehrliche Unsicherheit:** Unbekanntes sieht unscharf aus, als Spanne oder Fragezeichen. Kein falscher Wert, der so tut, als wäre er sicher.
- **Fehleinschätzungen gehören dazu:** Ein schwacher Scout liegt öfter daneben, und manche Scouts haben einen Lieblingstyp.
- **Weniger Klickarbeit:** Suchaufträge, die Scouts selbstständig pflegen (Community-Wunsch, Recherche 4b).

## 2. Vorbilder und Abgrenzung

- **Football Manager:** Scout-Berichte, Wissensstand je Region, Suchaufträge. Kritik: Berichte zu unzuverlässig (Recherche 4b).
- **Rohmaterial 4.5:** Spannen, die mit Beobachtung, Spielen gegen den Spieler und gleicher Liga schmaler werden. Übernommen, aber mit Stärke statt „Technik“ (K03 §9).
- **Bewusst anders:** Die Spanne ist **ehrlich**. Auch der Fehler eines schlechten Scouts steckt in der Breite. Wer einen schwachen Scout hat, sieht breitere Spannen, keine falschen Punktwerte.

## 3. Begriffe und Daten

| Begriff | Bedeutung | Ort |
|---|---|---|
| **Kenntnis** | wie gut dein Verein einen Spieler kennt, 0–100 | `S.kenntnis` (nur für Spieler mit Kenntnis über dem Grundwert gespeichert) |
| Grundkenntnis | was jeder weiß, ohne zu beobachten | berechnet (3.1) |
| Scout | Mitarbeiter mit Qualität, Spezialgebiet, Lieblingstyp | `S.stab` (K16) |
| Auftrag | Spieler beobachten, Suchauftrag, Gegnerbeobachtung | `S.auftraege` |
| Bericht | Spannen, Merkmale, Eigenschaften, Empfehlung | `S.berichte` |

### 3.1 Grundkenntnis

| Spieler | Grundkenntnis |
|---|---|
| eigener Verein | 100 (Stärke genau, Talent über Co-Trainer, K03) |
| gleiche Liga | 40, +5 je Spiel gegen ihn |
| andere deutsche Profiliga | 25 |
| Regionalliga, vereinslos | 15 |
| Ausland (Pool aus K32) | 5 |
| Jugendspieler anderer Vereine | 0 |

### 3.2 Was man je Kenntnis sieht

| Kenntnis | Stärke | Talent | Merkmale | Eigenschaften | Verletzungen |
|---|---|---|---|---|---|
| 0–19 | grobe Spanne (±12) oder „?“ | ? | ? | ? | ? |
| 20–39 | Spanne ±8 | Sterne-Spanne über 3 Stufen | die auffälligsten | ? | ? |
| 40–59 | Spanne ±5 | über 2 Stufen | bekannt oder vermutet | Gerüchte (K29) | grob |
| 60–79 | Spanne ±3 | über 2 Stufen, enger | alle | die meisten | genau |
| 80–100 | Spanne ±1–2 | über 1–2 Stufen | alle | alle, mit gutem Scout | genau |

Dazu kommt die Breite aus dem möglichen Fehler des Scouts (5.2). Position, Fuß, Alter, Nationalität, Verein, Vertragsende und Statistik sind immer öffentlich.

## 4. Abläufe

1. **Spieler beobachten:** Scout auswählen, 1–3 Wochen. Danach Bericht und höhere Kenntnis.
2. **Suchauftrag:** Kriterien (Position, Alter, Stärke ab, Ablöse bis, Gehalt bis, Merkmal, Region). Der Scout liefert über die Wochen eine gepflegte Liste mit 3–8 Kandidaten und Kurzbericht. Er fügt hinzu und streicht, ohne dass du klicken musst.
3. **Gegnerbeobachtung:** vor einem Spiel. Macht die Vorschau genauer (Tauziehen, K35a) und zeigt den wahrscheinlichen Stil (K06). Ergänzt den Videoanalysten (K16).
4. **Kenntnis verblasst:** −2 pro Monat für Spieler, die niemand mehr beobachtet, nicht unter die Grundkenntnis.
5. **Bericht** erscheint im Posteingang als Info, kein Halt.

## 5. Regeln und Formeln

### 5.1 Kenntnis gewinnen

```
Kenntnis je Woche Beobachtung = 12 × (0,6 + 0,03 × Qualität) × Spezialgebiet (1,3 im eigenen, 0,8 außerhalb)
```

- Ein durchschnittlicher Scout (Qualität 10) im eigenen Gebiet bringt etwa 14 pro Woche. Einen Spieler einer anderen deutschen Liga bringt er in zwei Wochen von 25 auf etwa 53, in drei auf etwa 67.
- Spiele gegen den Spieler: +5 je Spiel für alle, die ihn gesehen haben.

### 5.2 Fehler des Scouts

- **Grundfehler:** Jeder Scout hat je Spieler einen festen Fehler, gewürfelt beim ersten Bericht, Streuung `0,3 × (21 − Qualität)` Stärkepunkte. Bei Qualität 5 also etwa ±5, bei 18 etwa ±1.
- **Lieblingstyp:** Manche Scouts überschätzen einen Typ um +2 bis +4, zum Beispiel schnelle Spieler, Kopfballspieler oder junge Spieler. Sichtbar als Eigenschaft des Scouts, wenn man ihn länger kennt.
- **Ehrlichkeit:** Die angezeigte Spanne = Spanne aus der Kenntnis + Unsicherheit aus dem Fehler. So liegt der wahre Wert in mindestens 80 % der Fälle in der Spanne (K35a §10). Mit schlechten Scouts sind die Spannen breiter, nicht falsch.
- **Mehrere Scouts** auf denselben Spieler: Die Fehler mitteln sich teilweise, die Spanne wird schmaler.

### 5.3 Empfehlung

- Der Scout vergleicht den Spieler mit deinem Kader auf seiner Position: „Verpflichten“ (besser als dein Stammspieler), „beobachten“, „kein Bedarf“.
- Er schätzt Marktwert und Gehaltsforderung als Spanne (K19, K21).

### 5.4 Kosten

- Gehalt der Scouts (K16).
- Reisekosten je Beobachtungswoche: Inland 3.000 €, Ausland 15.000 € (Spielwerte, K23).

## 6. Hebel des Spielers

| Hebel | Nutzen | Preis |
|---|---|---|
| mehr und bessere Scouts | schmalere Spannen, weniger Fehlkäufe | Gehalt, Reisekosten |
| Spezialgebiete abdecken | Ausland, Jugend, Torhüter | Gehalt |
| Suchaufträge | Kandidaten ohne Klickarbeit | Scout ist gebunden |
| ohne Scouting kaufen | schnell | Risiko, einen schwächeren Spieler zu bekommen |
| zweiten Scout auf ein Ziel | Fehler mitteln sich | doppelte Kosten |

## 7. Verhalten der Computer-Vereine

- Gleiche Regeln: Auch Computer-Vereine kennen fremde Spieler nur unscharf, nach ihrem eigenen Scouting.
- Sie **bewerten mit Unsicherheit** und können sich irren. Das sorgt für glaubwürdige Fehlkäufe und Schnäppchen auf dem Markt (K19, K31).
- Große Vereine haben mehr und bessere Scouts, auch im Ausland.

## 8. Ereignisse

| Karte | Auslöser | Folge |
|---|---|---|
| Geheimtipp | Scout findet im Suchauftrag einen Spieler weit über seinem Marktwert | Info mit Empfehlung |
| Scout liegt daneben | gekaufter Spieler mindestens 5 unter der Mitte der letzten Spanne | Hinweis, Ruf des Scouts sinkt |
| Konkurrenz am Tisch | anderer Verein beobachtet denselben Spieler | Info, Preis steigt eventuell (K19) |
| Talent aus dem Nichts | Jugendscout entdeckt einen 16-Jährigen | Probetraining (K08) |

**Gebaut als K18f** (23.11.2026, popolupo, ohne Testlauf, Werte vorläufig): „Talent aus dem Nichts“ als Entscheidungskarte (Anlasskarte, Chance 0,1 je Woche).
- **Auslöser:** Du hast einen Scout mit dem Spezialgebiet Jugend (`scoutGebiet`) ab Qualität 8.
- **Wahl:** Wie beim Probetraining aus K08b, aber das Talent ist besser: Talent des Jahrgangs +8 statt +6, mit 70 % statt 60 %. Es kostet 5.000 € in der 3. Liga, nach Liga skaliert (in der 1. Liga 20.000 €, berichtigt in Prüfung EQ2). Absagen kostet nichts, die Automatik sagt ab.
- Die Zufallskarte aus K08b bleibt. Mit einem Jugendscout kommen also Talente aus zwei Quellen.
## 9. Wechselwirkungen

| Konzept | Zusammenspiel |
|---|---|
| K03 Spieler | was sichtbar ist, Talentsterne |
| K06 Taktik | Gegneranalyse, wahrscheinlicher Stil |
| K08 Jugend | Jugendscouting, Probetraining |
| K16 Stab | Scouts als Mitarbeiter, Videoanalyst |
| K19, K20 | Bewertung vor dem Angebot, Konkurrenz |
| K22 Berater | Berater übertreiben gern (Infos aus Gesprächen mit Beratern sind unsicher) |
| K29 Presse | Gerüchte über Charakter |
| K31 Computer-Vereine | bewerten mit eigener Unsicherheit |
| K32 Welt | Auslandspool mit niedriger Grundkenntnis |
| K35a Oberfläche | Spannen-Regler, Fragezeichen, Filter mit Spannen |

## 10. Zielwerte und Tests

| Prüfung | Ziel |
|---|---|
| Ehrlichkeit | wahrer Wert in mindestens 80 % der Fälle in der Spanne, für jede Scout-Qualität |
| Tempo | Spieler einer anderen deutschen Liga mit durchschnittlichem Scout in 2–3 Wochen auf Kenntnis 60 |
| Fehlkäufe | ohne Scouting liegen 20–30 % der Neuzugänge 5 oder mehr unter der Erwartung, mit gutem Scouting unter 10 % |
| Suchauftrag | 3–8 Kandidaten innerhalb von 4 Wochen |
| KI irrt auch | Computer-Vereine kaufen gelegentlich zu teuer oder zu billig, Abweichung im Schnitt ähnlich wie bei dir mit Durchschnitts-Scouting |

## 11. Stellschrauben

```js
scouting:{
  grund:{eigen:100,liga:40,jeSpiel:5,deutsch:25,unten:15,ausland:5,jugend:0},
  sicht:[[20,12],[40,8],[60,5],[80,3],[101,1.5]],          // [bis Kenntnis, Spanne ± Stärke]
  proWoche:{basis:12,q:[0.6,0.03],gebiet:1.3,fremd:0.8},
  fehler:{je:0.3,lieblingstyp:[2,4],lieblingsChance:0.3},
  ehrlich:0.8,verblassen:2,
  kosten:{inland:3000,ausland:15000},
  suche:{kandidaten:[3,8],wochen:4}
}
```

## 12. Offene Fragen

**Vorläufig entschieden** (von mir, ohne Rücksprache):

1. **Kenntnis je Spieler gespeichert,** nur wenn über dem Grundwert. Das hält den Spielstand klein.
2. **Ehrliche Spannen** auch bei schlechten Scouts: breiter statt falsch.
3. **Lieblingstyp der Scouts** als kleine Persönlichkeit.
4. **Kosten sind Spielwerte,** Kalibrierung mit K23.

**Vorläufig entschieden bei der Umsetzung (U9a, 11. November 2026):**
5. **Spannen kalibriert:** Halbe Breite je Kenntnis ±10 (unter 10), ±7 (unter 20), ±4,8 (unter 30), ±3,5 (unter 45), ±2,5 (unter 60), ±2 (unter 80), ±1 (darüber), Grundfehler eines Scouts 0,15 × (21 − Qualität), Lieblingstyp +1 bis +3. Mit den Werten aus 3.2 und 5.2 (±12/8/5/3/1,5, Fehler 0,3 × (21 − Qualität)) lag der Test „Fehlkäufe“ weit über dem Ziel, und ein durchschnittlicher Scout hätte die Spanne breiter statt schmaler gemacht. Jetzt: andere deutsche Liga ohne Scouting etwa ±5, mit einem guten Scout nach drei Wochen etwa ±2.
6. **Fehler kommen aus dem Seed:** je Spieler und je Scout ein fester, normalverteilter Fehler aus einer Hash-Zahl, kein Zufallsstrom. Neuladen ändert nichts, mehr Kenntnis rückt die Mitte zur Wahrheit. Die Spanne ist 1,4-mal die Streuung (etwa 84 % Treffer), eine Vorliebe des Scouts verbreitert sie, damit sie ehrlich bleibt. Beim Bau fiel auf, dass eine einfache Hash-Zahl leicht schiefe Werte gibt, sie wird deshalb nachgemischt.
7. **Grundkenntnis:** eigene Liga 40, andere deutsche Profiliga 25, Regionalliga und vereinslos 15, jedes Spiel gegen dich +5. Ausland (5) ist seit U9b gebaut (Nr. 17), Jugend (0) kommt mit U9c.
8. **Was du von fremden Spielern siehst:** Stärke als Spanne, Merkmale nach Kenntnis (unter 20 nichts, bis 39 das Auffälligste, bis 59 die Stärken, ab 60 auch die Schwächen), Talent wie bisher als Sterne mit Schätzfehler. Eigenschaften fremder Spieler bleiben unbekannt (wie vorher), Form, Frische, Kondition und Spielpraxis zeigt die Karte nur bei eigenen Spielern.
9. **Marktwert fremder Spieler** ist eine öffentliche Schätzung aus der Grundkenntnis, damit er die wahre Stärke nicht verrät. Die geforderte Ablöse kommt weiter vom Verein, der seinen Spieler kennt.
10. **Transfermarkt nach Einschätzung sortiert,** nicht nach dem wahren Wert.
11. **Aufträge:** Beobachten 1–3 Wochen mit Bericht im Posteingang. Suchauftrag mit Position, Höchstalter und Ablöse, je Woche vier neue Namen mit halber Wirkung, bis zu acht Kandidaten nach Einschätzung, läuft, bis du ihn beendest. Ein Auftrag je Scout, 3.000 € je Woche.
12. **Scouts im Stab:** neue Rolle mit vier Plätzen. Zum Start hat jeder Verein einen Scout, ab Ansehen 60 zwei, ab 80 drei, dazu acht vereinslose. Sie entstehen in einem eigenen Zufallsstrom, damit der übrige Stab gleich bleibt. Gebiet (Inland, Jugend, Ausland) und Lieblingstyp ergeben sich aus der Nummer des Scouts. „Ausland“ bringt erst mit dem Auslandspool etwas.
13. **Kenntnis gehört dem Verein:** Beim Jobwechsel beginnst du neu.
14. **Lernstufen (K36):** Informationen sind frei. Beobachten ab der C-Lizenz (mit den Transfers), Scouts einstellen ab B (Stab), Suchauftrag ab A (Scouting im Detail).
15. **Stand 29.11.2026: Alle Ereignisse aus §8 sind gebaut** (Durchsicht der „Noch nicht“-Vermerke). Zur Geschichte: **Noch nicht gebaut:** (Unsicherheit der Computer-Vereine seit K18i, 25.11.2026, popolupo, ohne Testlauf, vorläufig, hinter dem Schalter `REGELN.computer.unsicherheit.an`, im Menü „Unsicherheit der Computer-Vereine“: Sie sehen fremde Spieler mit einer Streuung von 4 − 0,15 × Qualität ihres besten Scouts, mindestens 1, fest aus dem Seed je Saison, Verein und Spieler, bei Auswahl und Grenzen des Kaufs und der Sternejagd, nur die Stärke: das Talent bei Talentlücken sehen sie genau, ebenso den Preis; berichtigt nach Prüfung FU4) die übrigen Ereignisse aus §8 (Konkurrenz am Tisch seit K18d, 22.11.2026, ohne Testlauf: nach einem Scoutbericht mit 25 % ein deutscher Verein mit Bedarf, die Forderung an dich steigt 60 Tage um 5 %, fest aus dem Seed; „Scout liegt daneben“ seit K18e: Meldung, wenn ein gekaufter Spieler mindestens 5 unter der Mitte der Einschätzung beim Kauf lag, sobald er bei dir ist; den Ruf des Scouts gibt es seit K18h (25.11.2026, popolupo, ohne Testlauf, vorläufig): jede Einschätzung beim Kauf zählt in die Bilanz der Scouts deines Stabs, die den Spieler beobachtet haben, ab drei Einschätzungen mit Ruf „treffsicher“, „durchwachsen“ oder „unzuverlässig“ (bei mehr als einem Drittel zu hoch, Grenze 0,34), zu sehen im Trainerstab und bei der Wahl des Scouts; nur Anzeige), Ausland und Jugend gibt es inzwischen (Gebiete der Scouts und Grundkenntnis seit U9b und U9c, Nr. 7 und 12), ebenso die Reisekosten je Beobachtungswoche, 3.000 € im Inland und 15.000 € im Ausland (`RSC.kosten`, `reiseKosten`); berichtigt am 25.11.2026. Die Kaderstärke ganzer Gegner bleibt als öffentlicher Wert genau. Gegnerbeobachtung seit K18c (22.11., popolupo, ohne Testlauf): im Fenster vor dem Spiel ein Scout deines Stabs zum nächsten Gegner, 3.000 € Reisekosten einmal; bis zu diesem Spiel verdoppelt sich der Bonus der Spielvorbereitung (wie mit Videoanalyst, nicht zusammen). Scoutbericht seit K18g (24.11.2026, popolupo, ohne Testlauf, vorläufig): Nach der Beobachtung zeigen das Fenster vor dem Spiel und der Vergleich in der Aufstellung einen Bericht: den wahrscheinlichen Stil des Gegners (dieselbe Wahl wie im Spiel, `kiStilWahl`, gegen deinen eingestellten Stil, ohne Zufall), ob sein Trainer auf deinen Lieblingsstil reagieren könnte (nur wenn du den Stil selbst wählst, `stilLiebling`), die drei Stärksten seiner wahrscheinlichen Elf und wer von seinen 14 Stärksten fehlt (verletzt oder gesperrt). Nur Anzeige. Die Kaderstärke im Vergleich bleibt genau (öffentlicher Wert). Seit Prüfung FM: Der Bericht steht nur im Vergleich (im Fenster vor dem Spiel stand er doppelt, FM3), er rechnet mit den Sperren des Wettbewerbs deines nächsten Spiels (FM4) und nennt auch Spieler bei der Nationalmannschaft als fehlend (FM9). Seit Prüfung FN6 rechnen auch die Balken des Vergleichs mit den Sperren des Wettbewerbs, und „Nationalmannschaft“ gilt für den Spieltag, nicht für heute.
16. **Test „Fehlkäufe“ genauer gefasst:** Der Beste aus zehn Kandidaten aus verschiedenen Vereinen der 2. und 3. Liga nach Einschätzung, dazu „Einzelkauf ohne Auswahl unter 15 %“.

**Vorläufig entschieden bei der Umsetzung (U9b, 11. November 2026):**
17. **Grundkenntnis Ausland 5** für alle Spieler des Auslandspools (K32). Die Spanne ohne Scout ist etwa ±10 und damit doppelt so grob wie bei einer anderen deutschen Liga (±5). Merkmale sind ohne Scout unbekannt. Die Spanne bleibt ehrlich: 86 % Treffer bei Grundkenntnis, 88–95 % mit Scouts.
18. **Gebiet der Scouts wirkt jetzt** (ersetzt den letzten Satz von Nr. 12): Ein Scout mit dem Gebiet Ausland lernt bei Spielern der Auslandsvereine 1,3-fach und im Inland 0,8-fach, ein Inland-Scout umgekehrt. Jugend-Scouts lernen bei Spielern bis 21 Jahre 1,3-fach, egal wo. Ein Auslandsscout der Qualität 10 bringt einen Spieler in vier Wochen von 5 auf Kenntnis 60, ein Inland-Scout braucht sieben. Das Gebiet steht in der Stab-Ansicht neben der Rolle, damit du gezielt einstellen kannst.
19. **Reisekosten Ausland:** 15.000 € je Beobachtungswoche statt 3.000 € (§5.4), auch für den Suchauftrag im Ausland.
20. **Suchauftrag mit Region** (§4 Nr. 2): Inland (deutsche Vereine und Vereinslose, wie bisher) oder Ausland (der Pool). Ohne Angabe gilt Inland.
21. **Transfermarkt:** Das Ausland ist ein eigener Filter mit Länderauswahl. In der Liste „alle“ fehlt es, weil 1.664 kaum bekannte Spieler mit breiten Spannen die Liste nach Einschätzung überschwemmen würden.
22. **Bericht und Karte** nennen den Auslandsverein und das Land. Die Nationalität ist immer öffentlich (§3.2) und steht jetzt auf jeder Spielerkarte und im Transfermarkt.
23. **Lernstufen (K36):** im Ausland beobachten und kaufen ab B (`ausland`), Suchauftrag im Ausland ab A (mit `suchauftrag`).
24. **Offen aus Nr. 15:** Unsicherheit der Computer-Vereine (U11), Gegnerbeobachtung, Ereignisse aus §8, Jugend (U9c). Dazu neu: Die Ablöseforderung eines Auslandsvereins beruht auf dem wahren Wert und verrät damit mehr, als die Spanne zeigt (wie im Inland, Nr. 9). Das gehört zu den Verhandlungen in U10.

## Quellen

- Informationsnebel und Scouting: PLAN §2, `konzepte/_rohmaterial-logik-v1.md`, Abschnitt 4.5
- Suchaufträge, verlässlichere Berichte: `konzepte/_recherche-genre.md`, Abschnitt 4b
- Ehrliche Unsicherheit in der Oberfläche: `konzepte/K35-oberflaeche.md`
