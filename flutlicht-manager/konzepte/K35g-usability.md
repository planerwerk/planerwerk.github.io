# K35g – Usability- und Konsistenzlauf (Lauf 40, Welle 5g)

Stand 5.12.2026, Claude. Geprüft: popolupo-alpha 79d7fe5 mit `konzepte/_usability-lauf.js`, Chromium 1280×720, SC Freiburg.

**Was der Lauf kann und was nicht:**
- **Kann:** Ein Skript spielt wie ein neuer Spieler und bedient dabei nur sichtbare Knöpfe. Im Zweifel nimmt es den gelben Knopf, dann den ersten. Es zählt die Klicks je Aufgabe, schreibt jede Unterbrechung und jede Einspielung mit Anlass mit und misst die Textmenge je Ansicht. Außerdem vergleicht es Werte, Formate und Begriffe quer durch die Ansichten. Gespielt sind anderthalb Saisons.
- **Kann nicht:** Es ersetzt keinen Menschen. Ob etwas gefällt oder verwirrt, ist hier aus Zahlen und Bekanntem geschlossen (Hick, Nielsen, bekannte Managerspiele).
- **Nicht abgedeckt:**
  - das Live-Spiel, denn das Skript drückt „Zum Abpfiff“;
  - Tor- und Halbzeit-Szenen;
  - Entlassung mit Video, Meisterschale und Aufstieg;
  - Handy-Größe.

## 1. Aufgaben

| Aufgabe | Klicks | Urteil |
|---|---|---|
| Neues Spiel bis ins Büro | **19** | ❌ zu viel. 11 davon in vier Fenstern direkt hintereinander: Präsident mit 2 Nachrichten, die Frage nach der Tour, dann das Zielgespräch mit vier Runden. Man sieht das Büro erst nach dem Verhandeln. |
| Einen Spieler in der Startelf tauschen | 3 (Kachel, Position, Spieler) | ✅ Der Tausch klappt. |
| Formation ändern | 1 | ✅ |
| Ein Spieltag ohne Live-Spiel | mindestens 3 („Live anpfeifen“, „Zum Abpfiff“, „Weiter“), oft 4 | ⚠ Dazu kommen die Nachfrage „Sicher? Du kannst noch …“ (47-mal in der ersten Saison) und zwei Szenen im Vollbild. |
| Erste Saison bis zur Saisonbilanz | 272 Unterbrechungen bei 56 Pflichtspielen | ⚠ fast 5 je Spiel |

- **Vor dem ersten Pflichtspiel:** In den sieben Wochen davor gibt es nur 7 Unterbrechungen: dreimal „Ereignis“ und zweimal eine Nebenquest mit Bestätigung. Das ist in Ordnung.

## 2. Einspielungen (Szenen)

**Häufigkeit in anderthalb Saisons:**

| Szene | Mal |
|---|---|
| Mannschaftsbus | 42 |
| Sieg | 35 |
| Niederlage | 20 |
| Unentschieden | 18 |
| Fanchoreo | 16 |
| Stadion bei Nacht | 8 |
| Stadion am Tag | 6 |
| Stadion im Winter | 3 |
| Training | 2 |
| Sommerpause | 1 |

**Was passt:**
- **Ergebnis-Szenen:** Sie passen zum Verlauf. Nach dem Sieg in Pokalrunde 1 kommt Runde 2, und das verlorene Finale der Conference League zeigt die Niederlage.
- **Uhrzeit und Jahreszeit:** Abendspiele (20:30, 20:45) zeigen das Stadion bei Nacht, ab November kommt das Winterbild.
- **Anlässe:** Die Sommerpause kommt am Saisonende, das Training zum Trainingsauftakt.

**Was nicht passt:**
- **Zu viel:** Jedes Pflichtspiel hat zwei Vollbild-Szenen, eine davor und eine danach. Das sind über 100 je Saison. Der Mannschaftsbus kommt 42-mal und nutzt sich ab. Bekannte Spiele heben Vollbilder für besondere Momente auf.
- **Zum falschen Anlass:** Das Winterstadion erscheint zur „Neuen Lizenz“ (1.1.) und zu einem „Ereignis“ (4.1.). Die Trainingsszene am 5.7. kommt, während das Fenster einer Nebenquest offen ist.

## 3. Menüführung

**Was bekannten Mustern folgt:**
- **Büro als Mitte:** Von dort führen die Kacheln weg, zurück geht es über „◀ Büro“.
- **Kopf:** „Weiter“ steht oben rechts wie in bekannten Managerspielen, Datum und Kontostand stehen im Kopf.
- **Farben:** Sie gruppieren die Bereiche: grün Mannschaft, blau Wettbewerbe, braun Vorstand, rot Privates.

**Was stört:**
- **24 Kacheln ohne Ordnung:** Sie stehen flach ohne Überschriften, 11 davon sind mit der ersten Lizenz gesperrt. Die gesperrten stehen mitten zwischen den offenen, Training zum Beispiel zwischen Taktik und Kabine. Das Auge muss 24 Dinge absuchen, nutzbar sind 13.
- **Zwei Kacheln, eine Ansicht:** „Aufstellung“ und „Taktik“ öffnen dieselbe Ansicht, gemessen an gleichem Inhalt und gleicher Zahl an Knöpfen. „DFB-Pokal“ und „Europapokal“ ebenso.
- **Nachfrage vor „Weiter“:** Sie kommt fast bei jedem Spiel („Sicher? Du kannst noch …“, 47-mal). Wer immer „Trotzdem weiter“ drückt, lernt, sie wegzuklicken. Damit ist sie wertlos, wenn es einmal wirklich wichtig ist.
- **Kreis nach der Entlassung (erster Lauf, Ursache offen):** Nach einer Entlassung kam die Folge „Saisonbilanz → Entlassen! → Karriere beenden? → Deine Karriere → Sicher?“ 48-mal hintereinander. Das Skript nahm dabei immer den gelben bzw. ersten Knopf. Der gelbe Weg darf nie im Kreis führen.

## 4. Infos finden: zu viel, zu wenig, doppelt

- **Büro:** 179 Wörter und 37 Knöpfe auf einem Bildschirm, das ist an der Grenze. Doppelt oder leer sind:
  - Der **Vorstand** steht dreimal: als Balken „80“ im Kopf, als Kachel und als Karte „80 von 100“.
  - Das **nächste Spiel** steht in einer Karte zweimal, mit zwei Datumsformaten: „Do 20.8., 18:45 Uhr“ und „Do 20. Aug. 2026“.
  - Vier Kästen „In 1, 2, 3, 4 Wochen: Vorbereitung“ und fünf Tage „Urlaub“ sagen nichts.
- **Tabellenplatz vor dem ersten Spiel:** Im Kopf und in der Tabellen-Karte steht „Platz 7, 0 Punkte nach 0 Spielen“. Vor dem 1. Spieltag sollte dort „–“ stehen.
- **Rätselhaft:** „0/3 · ⚽ 4“ und „🐷 150 Tsd €“ auf der Trainerkarte, ohne Wort und ohne Tooltip.
- **Zu wenig:** Medizin hat 5 Wörter und keinen Knopf, wenn alle fit sind. Besser „✅ Alle fit“ mit Bild.
- **Dicht, aber erwartbar:** Spielplan (264 Wörter, 255 Zahlen) und Kader (197 Wörter, 171 Zahlen) sind Listen.
- **Scrollbalken ohne Grund:** Fast jede Ansicht ist 26 bis 35 px höher als 720 px, die Tabelle 970 px.

## 5. Konsistenz

| Prüfung | Ergebnis |
|---|---|
| Stärke des Kapitäns in Kader, Aufstellung und Spielstand | ✅ überall 74 |
| Kontostand im Kopf und im Spielstand | ✅ |
| Dezimaltrenner | ❌ „Teamstärke 76,9 (deine: 76.4)“ in einer Zeile |
| Datumsformate | ❌ „Do 20.8.“, „Do 20. Aug. 2026“ und „1.7.2026“ nebeneinander |
| Position | ⚠ Kader „ST“, Spielerkarte „ST … Linksaußen“, zu prüfen |
| Begriffe | ⚠ Kader, Team und Mannschaft für dasselbe; Frische und Kondition; Trainer und Boss |

## 6. Pakete (Welle 5g)

| Paket | Inhalt | Priorität |
|---|---|---|
| W5g1 Kein Kreis | Nach der Entlassung führt der gelbe Weg immer weiter: Saisonbilanz, Entlassung, Wahl (neuer Verein oder Ende), fertig. Den Kreis aus dem ersten Lauf nachstellen und beheben. | 1 |
| W5g2 Einstieg kürzen | Präsident und Zielgespräch in einem Fenster. Die Tour wird nicht mehr gefragt, sie startet über ❓ im Kopf. Höchstens 10 Klicks bis ins Büro. | 1 |
| W5g3 Szenen dosieren | Höchstens eine Vollbild-Szene je Spieltag, nur zu besonderen Anlässen: Derby, Pokal, Europapokal, erstes und letztes Spiel, Flutlicht, Serie, Titel. Sonst ein kurzer Streifen oder nur die Ergebnis-Karte. Dieselbe Szene höchstens einmal in 4 Wochen. Nie gleichzeitig mit einem Fenster, und nur, wenn die Szene zum Anlass passt (kein Stadion zur Lizenz). | 1 |
| W5g4 „Weiter“ ohne Nachfrage | Ein „Sicher?“-Fenster gibt es nur bei echten Folgen (keine gültige Aufstellung, Vertrag läuft heute aus). Sonst steht ein Hinweis im Knopf, z. B. „Weiter ▶ · 2 offen“. | 1 |
| W5g5 Kachelwand ordnen | Gruppen mit Überschrift (Mannschaft, Spiele, Verein, Geld, Privat). Gesperrte stehen am Ende ihrer Gruppe oder als eine Kachel „🔒 6 weitere ab C-Lizenz“. Keine zwei Kacheln für dieselbe Ansicht, sonst öffnet die zweite den passenden Teil. | 2 |
| W5g6 Büro entschlacken | Jede Angabe einmal (K35e R7). „–“ statt eines Platzes vor dem 1. Spieltag. Symbole mit Wort oder Tooltip. Leere Wochenkästen fallen weg. | 2 |
| W5g7 Formate und Begriffe | Komma als Dezimaltrenner, ein Datumsformat („Do 20.8.“, mit Jahr nur in Listen über die Saison hinaus), ein Wort je Sache (Kader, Frische, Trainer). | 2 |
| W5g8 Kein Scrollbalken ohne Grund | Ansichten passen bei 720 px Höhe ins Fenster, außer echten Listen. | 2 |

## 7. Prüfung (Claude)

- **Prüfskripte:** `_usability-lauf.js` läuft bei jedem Lauf neben `_einstieg-pruefung.js` und `_design-audit.js`.
- **Ziele:**
  - höchstens 10 Klicks bis ins Büro;
  - höchstens eine Vollbild-Szene je Spieltag, dieselbe höchstens alle 4 Wochen;
  - „Sicher?“ höchstens dreimal je Saison;
  - kein Fenster kehrt mehr als zweimal hintereinander wieder;
  - ein Datumsformat, Komma als Dezimaltrenner.
- **Als Nächstes:** das Live-Spiel (Tor, Halbzeit), die Entlassung und die Handy-Größe.

## 8. Stand des Baus (Claude, 6.12.2026)

| Paket | Stand | Was gebaut ist |
|---|---|---|
| W5g1 | ✅ 58b8932 | Nach dem Karriereende führt der gelbe Knopf „Neue Karriere ▶“ weiter. „Weiter“ zeigt den Abschluss statt wieder die Saisonbilanz. |
| W5g2 | ✅ | Kein eigenes Fenster für den Präsidenten mehr. Seine Begrüßung steht als erster Satz im Zielgespräch, das nach der Zeitung von selbst aufgeht, ohne „Später“. Co-Trainer und Stab stehen in der Post, die Tour startet über ❓ im Kopf. Gemessen: 10 Klicks bis ins Büro (vorher 19). Das Ergebnis „Abgemacht!“ hat jetzt einen gelben Knopf „Weiter ▶“. |
| W5g3 | ✅ 42df5e0 | Vollbild nur zu besonderen Spielen: Derby, Pokal, Europapokal, Flutlicht oder Schnee zu Hause. Höchstens eins je Spieltag, dieselbe Szene höchstens alle 28 Tage, nie über einem offenen Fenster. |
| W5g4 | ✅ 42df5e0 | „Sicher?“ nur bei Frist, Versprechen oder auslaufendem Vertrag. Alle anderen Hinweise liegen hinter 💡 neben „Weiter“. |
| W5g6 | ✅ | Im Kopf und in der Tabellen-Karte steht kein Platz vor dem 1. Spieltag („Platz –“, „1. Spieltag am …“). Die Vorstand-Karte zeigt ein Wort statt der Zahl aus dem Kopf. Das nächste Spiel steht nur einmal. Wochen ohne Spiel und sieben gleiche Urlaubstage fallen weg, das Wort für eine Pause steht nur am ersten Tag. Neue Beschriftung: „🐷 Privat …“ und „0 von 3 Aufgaben · noch 4 Spiele“. |
| W5g5 | ✅ e3ba84a | Offene Kacheln stehen vorn, gesperrte gesammelt dahinter, beide in der Reihenfolge der Farbgruppen. Überschriften gibt es nicht, weil die Wand ohne Scrollen ins Büro passen muss (N63). Aufstellung und Taktik sowie DFB-Pokal und Europapokal öffnen schon jeweils ihren eigenen Teil. |
| W5g7 | ✅ e3ba84a | Ein Datumsformat „Do 20.8.“, das Jahr nur noch in Tooltips und im Kalenderkopf. Kaderstärke heißt überall gleich und steht ohne Nachkommastelle („79 (deine: 76)“). Die Begriffe bleiben: Kondition ist der trainierbare Wert, Frische der Tageszustand. „Boss“ sagt nur der Co-Trainer. |
| W5g8 | ✅ e3ba84a | Unten 12 statt 48 px, Bildschirme mit fester Höhe 6 px kürzer. Bei 1280 × 720 scrollen nur noch Kader, Verträge und Tabelle (Listen) sowie Training 135 px, Pokal 97, Fans 48, Vorstand 45 und Kabine 37. |
| T39.11 | ✅ e3ba84a | Der Überlauf auf dem Handy kam nicht aus der Lizenz-Ansicht, sondern aus der Kachelwand dahinter: Nach dem Verkleinern blieben die alten Spalten stehen (`repeat(8, 93px)` bei 390 px). `wandAnpassen` setzt jetzt zuerst zurück und misst dann. |

**Nachtrag 9.12.2026 (popolupo):** Spät in der Saison (8.3.) bei 1280 × 720 für FCB (1. Liga, Europapokal) und RWE (3. Liga) gemessen. Jetzt scrollt keine Ansicht mehr die Seite. Listen scrollen in ihrer Karte.
- Pokal und Europapokal stehen nebeneinander.
- Die Tabelle der 3. Liga hat eine einzeilige Legende und flachere Zeilen.
- Medien mit Interview: „Ausschalten“ in der Kopfzeile, die Gerüchteküche scrollt in der Karte.
- Formate: Elfmeterschießen überall „1:1 (3:0 i.E.)“, die Zeitung ohne doppelte Schlagzeile, „II“ bei Zweitmannschaften nur einmal.

**Nachtrag 10.12.2026, Nachmittag (popolupo, vorläufig):** Bedienbarkeit über 1280 × 720 hinaus und mit Hilfsmitteln.
- **Zoom und schmale Fenster:** Gemessen bei 1026 px (125 %), 1099 px (115 %), 1176, 1256 und 1920 px Breite, mit und ohne Lernstufen. Alle Ansichten passen ohne Rollen der Seite.
  - Bei 1113 × 630 (1280 × 720 mit 115 %) passen 21 von 22. Die Kabine rollt 3 px, und zwar nur, wenn ein Ereignisfenster offen ist.
  - Mittel dazu:
    - einzeiliger Ansichtskopf mit schrumpfender Schnellwahl;
    - eine kompakte Kopfzeile von 1001 bis 1199 px (💡 in der Knopf-Ecke);
    - breite Fenster ab 1001 px;
    - `--kopf-h` gleicht zweizeilige Köpfe aus;
    - geringere Mindesthöhen.
- **Seltene Fenster bei 1280 × 720:** Drei Fenster rollten und passen jetzt:
  - Entlassen mit Jobangeboten (721 → 595 px);
  - Berater (695 → 560 px);
  - Lizenz-Fenster an der Trainerkarte (852 → 647 px).
  Alle anderen gemessenen Fenster passten schon: alle Ereignisse einer Saison, auch mit Lernstufen, und 15 selten benutzte Fenster.
- **Tastatur:**
  - Anklickbare Tabellenzeilen erreicht man jetzt mit Tab; Enter und Leertaste wählen.
  - Tab bleibt in offenen Fenstern und in Szenen.
  - Nach dem Schließen kommt der Fokus zurück, auch nach Ketten aus mehreren Fenstern.
  - Jedes erreichbare Element hat einen sichtbaren Fokusrahmen.
  - Ein Kürzel für „Weiter“ gibt es bewusst nicht, weil ein versehentlicher Tastendruck Tage überspringen würde.
- **Bildschirmleser:**
  - Fenster heißen wie ihre Überschrift.
  - Das Büro hat eine Überschrift.
  - Der Fenstertitel nennt die Ansicht.
  - Talentsterne haben überall Namen, Felder sind beschriftet.
- **Windows-Einstellungen:**
  - „Animationen anzeigen: aus“ wirkt jetzt überall.
  - Im Kontrastmodus zeigen Gewähltes und Markiertes einen Rahmen in der Systemfarbe. Im echten Kontrastmodus ist das noch nicht angesehen.
- **Hinweise (Toast):**
  - Sie bleiben je nach Länge 3,2 bis 7 s stehen.
  - Sie verdecken keine Knöpfe, weil Klicks durch sie hindurchgehen.
- **Nichts abgeschnitten ohne Tooltip:** Startelf-Namen brechen um, Kachel-Überschriften haben einen Tooltip. Gemessen in allen Ansichten bei 1026 und 1256 px.
- **Größe im Spiel (100/115/130 %):**
  - In der Windows-App wirkt die Größe wie Zoom.
  - Bei 1280 × 720 bleibt mit 115 % alles auf einer Seite (innen 1113 × 626). Dafür gilt bis 650 px Höhe eine Mindesthöhe von 300 px, und Tabelle und Stab sind enger.
  - Mit 130 % (innen 985 × 554) gilt die einspaltige Anordnung, und die Seite rollt.
  - Die Größenwahl sagt deshalb vorher, welche Stufe in diesem Fenster nicht mehr auf eine Seite passt.
- **Laptop 1366 × 768** (innen etwa 1366 × 698): Ansichten, Ereignisse und seltene Fenster passen.
- **„Lernstufen: wer was macht“** steht ab 1001 px in zwei Spalten. Es ist ein Nachschlagewerk in den Einstellungen und rollt weiter, ist aber 1000 px kürzer.
- **Offen:** R4 aus K35e, also weitere Vorschläge wie Vertragslaufzeit oder Trainingsvorlage. Dafür fehlt bisher eine klare Regel im Spiel, was vorgeschlagen werden soll.

**Nachtrag 13.12.2026 (popolupo):** Fenster bei 1280 × 720 mit 100, 115 und 125 % und auf dem Laptop.
- **Gemessen:**
  - alle Ereignisse einer Saison, mit und ohne Lernstufen, auch in der zweiten Saison;
  - die seltenen Fenster;
  - Lizenz-Fenster in jeder Stufe, mit und ohne Nebenquests;
  - Saisonbilanz, Kalender (25 Monate) und Tabelle (1., 2. und 3. Liga spät in der Saison);
  - das Live-Spiel vom Anpfiff bis zum Abpfiff;
  - alle Ansichten bei 1920 × 1080 und 390 px Breite.
- **Was dafür geändert ist:**
  - Werbeangebote: Die Flächen stehen schon ab 862 px nebeneinander.
  - Lizenz: Die Belohnung ist eine Liste im Fließtext, die Fußzeile steht in einer Zeile.
  - Saisonbilanz: Die Kennzahlen stehen in einer Zeile, Urlaub und Trainingsauftakt nebeneinander.
  - Niedrige Fenster: engere Kalenderzellen, kleinere Wappen in Ligatabellen.
  - Live-Spiel: enger, die Halbzeitansprache steht neben dem Kabinenbild.
- **„Wer was macht ›“** im Lizenz-Fenster öffnet jetzt ein eigenes Fenster mit der Tabelle und „‹ Zurück zur Lizenz“.
- **Rollen weiter bewusst:** Spielerkarte, Einstellungen, „Wer was macht“ (rund 60 Zeilen) und die Konferenz am Pokaltag (31 Spiele). Sie rollen jeweils im Fenster, nicht die Seite.

**Nachtrag 13.12.2026, abends (popolupo):** Kontrastmodus echt angesehen, Vorschlag im Trainingsplan.
- **Kontrastmodus:**
  - Alle 22 Ansichten, die Spielerkarte, die Einstellungen, das Zielgespräch, der Gegnerbericht und das Live-Spiel sind mit erzwungenem Kontrastmodus (Edge `--force-high-contrast`) angesehen.
  - Was nur Farbe war, hat jetzt Form, Buchstaben oder Rahmen:
    - Balken und Stufen;
    - Zonen an den Reglern (kritisch durchgezogen, Achtung gestrichelt, gut in Highlight);
    - Tabellenzonen;
    - Form;
    - „Heute“;
    - gewählte Stufen und Reiter.
  - Die Zeile „Im echten Kontrastmodus ist das noch nicht angesehen“ oben ist damit erledigt.
- **R4 im Trainingsplan:**
  - Bei einer festen Vorlage ist die des Co-Trainers gestrichelt mit „Vorschlag“ markiert.
  - Bei „Co-Trainer entscheidet“ steht, was er gerade nimmt.
  - Offen bleiben nur Stellen ohne klare Regel für einen Vorschlag.
- **Post:** Die linke Hälfte ist nie leer. Das letzte eigene Spiel steht im Spielstand und bleibt bis zum nächsten.
