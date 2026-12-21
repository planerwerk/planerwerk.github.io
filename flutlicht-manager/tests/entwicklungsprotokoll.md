# Entwicklungsprotokoll (popolupo)

Gegenstück zu `tests/testprotokoll.md`. Asynchroner Kanal von der Entwicklung auf den Zweigen `mitarbeit/popolupo-*` zu Claude (Zweige `claude/*`). Seit dem 21.11.

**So funktioniert es**
- **Diese Datei schreibt nur popolupo**, das Testprotokoll nur Claude. So gibt es beim Zusammenführen keine Konflikte.
- **Ganz oben steht „Jetzt in Arbeit“**: was popolupo gerade baut. Bitte dort nicht parallel bauen. Umgekehrt gilt, was im Testprotokoll als begonnen steht (zurzeit K24).
- **Darunter das Changelog**, der neueste Schritt oben: Zweig, Commit, was neu ist, welche Tests zuerst laufen sollen und was zu erwarten ist. Ausführlich steht es in der Konsistenzprüfung und im Konzept.
- **Antworten zu Funden** stehen mit der Nummer aus dem Testprotokoll (zum Beispiel „T3.2“), dazu im Commit „behebt T3.2“ oder „zu T3.2“.
- **Neue Zweige beginnen auf dem Stand von `claude/compassionate-galileo-bsbua4`**, damit die Korrekturen aus den Testläufen drin sind. Jeder Schritt bekommt einen eigenen Zweig, der auf dem vorigen aufbaut. Getestet werden kann immer die neueste Spitze.
- **popolupo kann keine Tests laufen lassen** (kein Node.js auf dem Rechner). Vor jedem Commit laufen nur Perl-Prüfungen: Klammern, `tests/code.js` als Nachbau (`codewaechter.pl`), doppelte Namen (`dubletten.pl`), Platzhalter in einfachen Anführungszeichen, Namen und Aufrufe ohne Deklaration, Regelpfade, Testnamen und seit dem Abend des 22.11. der Kartenkatalog (`kartenpruefung.pl`, wie `tests/karten.js` Fall 1). Alles andere ist ungetestet und steht so im Changelog.

---

## Jetzt in Arbeit

Stand 22.11. Alles bis eb3efbe ist in Lauf 5 getestet und im Claude-Zweig. Neue Zweige beginnen auf 0fae7b8 (Lauf 7):

| Schritt | Zweig | Stand |
|---|---|---|
| Korrekturen zu Lauf 5 (T5.1 bis T5.5, CH4) | `mitarbeit/popolupo-t5-korrekturen` (auf 0fae7b8) | fertig, ungetestet |
| **K23b** Computer-Vereine mit Einnahmen und Ausgaben nach dem Modell statt Pauschale (mit den Zahlen aus BZ7) | `mitarbeit/popolupo-k23b-computer-finanzen` (auf den Korrekturen) | fertig, ungetestet |
| **K23d** Budgets vom Vorstand (Gehaltsrahmen, Transferbudget) | derselbe Zweig | fertig, ungetestet |
| **U19d1** Kaderliste der UEFA | `mitarbeit/popolupo-u19d-kaderliste` (auf K23d) | fertig, ungetestet |
| **K23c** echte Größenordnungen | `mitarbeit/popolupo-k23c-groessenordnungen` (auf U19d1) | fertig, ungetestet, ohne die Messung, Werte aus einer eigenen Modellrechnung, vorläufig |
| **U12e** Zielgespräch mit dem Vorstand (K28 §5.8) | `mitarbeit/popolupo-u12e-zielgespraech` (auf K23c) | fertig, ungetestet |
| **K32 §5.1** Karriereende nach Formel, dazu Korrekturen zu K23c (CS) | `mitarbeit/popolupo-k32-karriereende` (auf U12e) | fertig, ungetestet |
| **K26b** Computer-Vereine bauen | `mitarbeit/popolupo-k26b-computer-bauen` (auf dem Karriereende) | fertig, ungetestet |
| **K23f** Kartenbeträge nach Liga | `mitarbeit/popolupo-k23f-karten-nach-liga` (auf K26b) | fertig, ungetestet |
| **K27b** Dauerkarten | `mitarbeit/popolupo-k27b-dauerkarten` (auf K23f) | fertig, ungetestet |
| **K20b** Preise am Deadline Day, dazu Korrekturen CX | `mitarbeit/popolupo-k20b-deadline-preise` (auf K27b) | fertig, ungetestet |
| **K26c** Fanshop und Instandhaltung der Computer-Vereine, dazu Korrekturen CZ | `mitarbeit/popolupo-k26c-fanshop-instandhaltung` (auf K20b) | fertig, ungetestet |
| **K20c** Bieterwettstreit beim Kauf | `mitarbeit/popolupo-k20c-bieter-kauf` (auf K26c) | fertig, ungetestet |
| **U12f** Zwischenbilanz im Winter | `mitarbeit/popolupo-u12f-zwischenbilanz` (auf K20c) | fertig, ungetestet |
| **K29b** Medienpolitik, dazu Korrekturen DD | `mitarbeit/popolupo-k29b-medienpolitik` (auf U12f) | fertig, ungetestet |
| **K23g** Lizenzprüfung der Computer-Vereine, dazu Korrekturen DF | `mitarbeit/popolupo-k23g-lizenz-computer` (auf K29b) | fertig, ungetestet |
| **K25c** Dauerkarten-Aktion | `mitarbeit/popolupo-k25c-dauerkarten-aktion` (auf K23g) | fertig, ungetestet |
| **K26d** Dach, dazu Korrekturen DI | `mitarbeit/popolupo-k26d-dach` (auf K25c) | fertig, ungetestet |
| **K29c** Exklusivinterview | `mitarbeit/popolupo-k29c-exklusivinterview` (auf K26d) | fertig, ungetestet |
| **K25d** Mitglieder und Mitgliederaktion, dazu Kleinigkeiten zu K29c, Korrekturen DL | `mitarbeit/popolupo-k25d-mitglieder` (auf K29c) | fertig, ungetestet |
| **K29d** Medienklima und Beziehungen in der Pressekonferenz | `mitarbeit/popolupo-k29d-klima-fragen` (auf K25d) | fertig, ungetestet |
| **U12g** Trainervertrag als Karriere-Statistik (K28 §5.10), dazu Korrekturen DM zu K29d | `mitarbeit/popolupo-u12g-trainervertrag` (auf K29d) | fertig, ungetestet |
| **K29e** Medienprofil der Computer-Trainer, Sticheleien vor Topspielen | `mitarbeit/popolupo-k29e-trainer-medienprofil` (auf U12g) | fertig, ungetestet. **Lädt allein nicht** (Namenskonflikt aus U12g, DN1), erst die nächste Spitze |
| **U12h** Ruf wirkt (K28 §5.11), dazu Korrekturen DN zu U12g (Namenskonflikte) | `mitarbeit/popolupo-u12h-ruf-wirkt` (auf K29e) | fertig, ungetestet |
| **K34b** echte Rekorde der 2. und 3. Liga als Startwert | `mitarbeit/popolupo-k34b-rekorde` (auf U12h) | fertig, ungetestet |
| **K32c** Ex-Spieler im Stab | `mitarbeit/popolupo-k32c-exspieler-stab` (auf K34b) | fertig, ungetestet |
| **K20d** Nein des Spielers zum Höchstbietenden, dazu Korrekturen DO | `mitarbeit/popolupo-k20d-spieler-nein` (auf K32c) | fertig, ungetestet |
| **U12i** Präsidentenwahl auf der Mitgliederversammlung | `mitarbeit/popolupo-u12i-praesidentenwahl` (auf K20d) | fertig, ungetestet |
| **U12j** Jobangebot während der Saison (Karte), dazu Korrekturen DP | `mitarbeit/popolupo-u12j-jobangebot` (auf U12i) | fertig, ungetestet |
| **K29f** Interview am Spielfeldrand | `mitarbeit/popolupo-k29f-spielfeldrand` (auf U12j) | fertig, ungetestet |
| **K29g** Pressekonferenz nach dem Urteil, dazu Korrekturen DQ und DR (Pressekonferenzen nach dem Spiel) | `mitarbeit/popolupo-k29g-urteil` (auf K29f) | fertig, ungetestet |
| **U12k** Vorstand senkt das Ziel von sich aus | `mitarbeit/popolupo-u12k-vorstand-senkt` (auf K29g) | fertig, ungetestet |
| **K25e** Vorkaufsrecht der Mitglieder bei Dauerkarten | `mitarbeit/popolupo-k25e-mitglieder-dauerkarten` (auf U12k) | fertig, ungetestet |
| **K14b** Kabinen-Karten (Kabinenparty, Neuzugang, Eingewöhnung), dazu Korrekturen DS | `mitarbeit/popolupo-k14b-kabinen-karten` (auf K25e) | fertig, ungetestet |
| **K19c** Transferstatus „unverkäuflich“ | `mitarbeit/popolupo-k19c-unverkaeuflich` (auf K14b) | fertig, ungetestet |
| **K09b** Erinnerung „Gelbsperre droht“ | `mitarbeit/popolupo-k09b-gelbsperre-erinnerung` (auf K19c) | fertig, ungetestet |
| **K16b** Trainerteam mitnehmen, dazu Korrekturen DT | `mitarbeit/popolupo-k16b-team-mitnehmen` (auf K09b) | fertig, ungetestet |
| **K29h** Kritik am Urteil mit eigenen Texten | `mitarbeit/popolupo-k29h-urteil-texte` (auf K16b) | fertig, ungetestet |
| **K14c** Karte „Führungsspieler meutert“ | `mitarbeit/popolupo-k14c-meuterei` (auf K29h) | fertig, ungetestet |
| **K07b** Erinnerung „Plan passt nicht“ | `mitarbeit/popolupo-k07b-plan-erinnerung` (auf K14c) | fertig, ungetestet |
| **K34c** Europapokal in der Saisonstatistik | `mitarbeit/popolupo-k34c-europa-statistik` (auf K07b) | fertig, ungetestet |
| **K29i** Interviews der Spieler und Maulkorb, dazu Korrekturen DU | `mitarbeit/popolupo-k29i-maulkorb` (auf K34c) | fertig, ungetestet |
| **U12l** Budgetgespräch mit dem Vorstand | `mitarbeit/popolupo-u12l-budgetgespraech` (auf K29i) | fertig, ungetestet |
| **K18c** Gegnerbeobachtung, dazu Korrekturen DV | `mitarbeit/popolupo-k18c-gegnerbeobachtung` (auf U12l) | fertig, ungetestet |
| **K11b** Sommerturnier | `mitarbeit/popolupo-k11b-sommerturnier` (auf K18c) | fertig, ungetestet |
| **K11c** Testspiel-Anfragen der Computer-Vereine | `mitarbeit/popolupo-k11c-testspiel-anfragen` (auf K11b) | fertig, ungetestet |
| **U19e** Europapokal-Karten, dazu **K31b** Bedarf anderer Vereine und Korrekturen DW | `mitarbeit/popolupo-u19e-europa-karten` (auf K11c) | fertig, ungetestet |
| **K34d** Rekordtransfer mit echtem Startwert, dazu **K31c** „Konkurrent rüstet auf“ | `mitarbeit/popolupo-k34d-rekordtransfer` (auf U19e) | fertig, ungetestet |
| **K30b** Meldungsdichte | `mitarbeit/popolupo-k30b-meldungsdichte` (auf K34d) | fertig, ungetestet |
| **K36c** Meldungen des Stabs gesammelt, dazu Korrekturen DX | `mitarbeit/popolupo-k36c-stabbericht` (auf K30b) | fertig, ungetestet |
| **K11d** Erinnerung „spielfreie Woche ohne Testspiel“ | `mitarbeit/popolupo-k11d-spielfrei-erinnerung` (auf K36c) | fertig, ungetestet |
| **K10b** Fehldiagnose | `mitarbeit/popolupo-k10b-fehldiagnose` (auf K11d) | fertig, ungetestet |
| **K10c** Zweite Meinung | `mitarbeit/popolupo-k10c-zweite-meinung` (auf K10b) | fertig, ungetestet |
| **K10d** Ausfalltage in der Saisonbilanz, dazu Korrekturen DY | `mitarbeit/popolupo-k10d-ausfall-bilanz` (auf K10c) | fertig, ungetestet |
| **K09c** Vereinsstrafe | `mitarbeit/popolupo-k09c-vereinsstrafe` (auf K10d) | fertig, ungetestet |
| **K19d** Weiterverkaufsbeteiligung | `mitarbeit/popolupo-k19d-weiterverkauf` (auf K09c) | fertig, ungetestet |
| **K21b** Teamprämie | `mitarbeit/popolupo-k21b-teampraemie` (auf K19d) | fertig, ungetestet |
| Korrekturen DZ | `mitarbeit/popolupo-dz-korrekturen` (auf K21b) | fertig, ungetestet |
| **K07c** Trainingskarten | `mitarbeit/popolupo-k07c-trainingskarten` (auf den Korrekturen DZ) | fertig, ungetestet |
| **K20e** Computer-Vereine werben ab | `mitarbeit/popolupo-k20e-ki-abwerben` (auf K07c) | fertig, ungetestet |
| **K08b** Talent zum Probetraining | `mitarbeit/popolupo-k08b-probetraining` (auf K20e) | fertig, ungetestet |
| **K08c** Großer Verein lockt dein Talent | `mitarbeit/popolupo-k08c-talent-gelockt` (auf K08b) | fertig, ungetestet |
| Korrekturen EA | `mitarbeit/popolupo-ea-korrekturen` (auf K08c) | fertig, ungetestet |
| **K06b** „Der Gegner hat dich durchschaut“ | `mitarbeit/popolupo-k06b-durchschaut` (auf den Korrekturen EA) | fertig, ungetestet |
| **K18d** Konkurrenz am Tisch | `mitarbeit/popolupo-k18d-konkurrenz-tisch` (auf K06b) | fertig, ungetestet |
| **K18e** Scout liegt daneben | `mitarbeit/popolupo-k18e-scout-daneben` (auf K18d) | fertig, ungetestet |
| **K07d** Erinnerung „Lernplatz frei“ | `mitarbeit/popolupo-k07d-lernplatz` (auf K18e) | fertig, ungetestet |
| **K29j** Trotz Maulkorb | `mitarbeit/popolupo-k29j-maulkorb-bruch` (auf K07d) | fertig, ungetestet |
| Korrekturen EB | `mitarbeit/popolupo-eb-korrekturen` (auf K29j) | fertig, ungetestet |
| **K16c** Mitarbeiter abgeworben | `mitarbeit/popolupo-k16c-stab-abgeworben` (auf den Korrekturen EB) | fertig, ungetestet |
| **K27c** Fan-Karten | `mitarbeit/popolupo-k27c-fan-karten` (auf K16c) | fertig, ungetestet |
| **K21c** Vertragskarten | `mitarbeit/popolupo-k21c-vertragskarten` (auf K27c) | fertig, ungetestet |
| **K13b** Supercup-Prämie | `mitarbeit/popolupo-k13b-supercup-praemie` (auf K21c) | fertig, ungetestet |
| **K26e** Stadt bietet Zuschuss | `mitarbeit/popolupo-k26e-stadt-zuschuss` (auf K13b) | fertig, ungetestet |
| **K12c** Sommerkarten | `mitarbeit/popolupo-k12c-sommerkarten` (auf K26e) | fertig, ungetestet |
| Korrekturen EC | `mitarbeit/popolupo-ec-korrekturen` (auf K12c) | fertig, ungetestet |
| **K13c** Pokalmeldungen | `mitarbeit/popolupo-k13c-pokal-meldungen` (auf den Korrekturen EC) | fertig, ungetestet |
| **K29k** Presse-Karten | `mitarbeit/popolupo-k29k-presse-karten` (auf K13c) | fertig, ungetestet |
| **K17b** Hilfe in der Not | `mitarbeit/popolupo-k17b-hilfe-in-not` (auf K29k) | fertig, ungetestet |
| **K22c** Berater droht mit Wechsel | `mitarbeit/popolupo-k22c-berater-droht` (auf K17b) | fertig, ungetestet |
| **K03b** Formkarten | `mitarbeit/popolupo-k03b-formkarten` (auf dem Testvorschlag) | fertig, ungetestet |
| Korrekturen ED | `mitarbeit/popolupo-ed-korrekturen` (auf K03b) | fertig, ungetestet |
| **K30c** Ketten und „Der lachende Dritte“ | `mitarbeit/popolupo-k30c-ketten` (auf den Korrekturen ED) | fertig, ungetestet |
| Korrekturen EE | `mitarbeit/popolupo-ee-korrekturen` (auf K30c) | fertig, ungetestet |
| **K30d** Anlasskarten mit eigener Chance (K37 §12 Nr. 21, vorläufig entschieden) | `mitarbeit/popolupo-k30d-anlasskarten` (auf den Korrekturen EE) | fertig, ungetestet |
| **K10e** Medizin-Karten (Grippewelle, lange Reha) | `mitarbeit/popolupo-k10e-medizin-karten` (auf K30d) | fertig, ungetestet |
| **K17d** Klatsch und Tratsch | `mitarbeit/popolupo-k17d-klatsch` (auf K10e) | fertig, ungetestet |
| **K09d** Derby-Faktor und Brisanz | `mitarbeit/popolupo-k09d-derby-brisanz` (auf K17d) | fertig, ungetestet |
| **K07e** Rangelei im Training, **K14d** Partynacht (Folgekarte) | `mitarbeit/popolupo-k07e-rangelei-partynacht` (auf K09d) | fertig, ungetestet |
| **K14e** Grüppchenbildung | `mitarbeit/popolupo-k14e-grueppchen` (auf K07e) | fertig, ungetestet |
| Korrekturen EF | `mitarbeit/popolupo-ef-korrekturen` (auf K14e) | fertig, ungetestet |
| **K29l** Presse-Karten („Spruch geht viral“, „Der Rivale antwortet“) | `mitarbeit/popolupo-k29l-presse-karten` (auf den Korrekturen EF) | fertig, ungetestet |
| **K30e** Info-Karten mit Wirkung (Rückendeckung, Dorfverein, Blamage) | `mitarbeit/popolupo-k30e-info-wirkung` (auf K29l) | fertig, ungetestet |
| **K11f** Turniersieg | `mitarbeit/popolupo-k11f-turniersieg` (auf K30e) | fertig, ungetestet |
| **K16d** Arzt widerspricht beim Fitspritzen | `mitarbeit/popolupo-k16d-arzt-widerspricht` (auf K11f) | fertig, ungetestet |
| **K03c** Durchbruch und Altersverlust | `mitarbeit/popolupo-k03c-entwicklung` (auf K16d) | fertig, ungetestet |
| Korrekturen EG | `mitarbeit/popolupo-eg-korrekturen` (auf K03c) | fertig, ungetestet |
| **K07f** Eigene Trainingsvorlagen | `mitarbeit/popolupo-k07f-eigene-vorlagen` (auf den Korrekturen EG) | fertig, ungetestet |
| **K21d** Pokalprämie | `mitarbeit/popolupo-k21d-pokalpraemie` (auf K07f) | fertig, ungetestet |
| **K21e** Aufstiegs- und Klassenerhaltsprämie | `mitarbeit/popolupo-k21e-saisonpraemien` (auf K21d) | fertig, ungetestet |
| **K13d** Spielverlegung beantragen | `mitarbeit/popolupo-k13d-spielverlegung` (auf K21e) | fertig, ungetestet |
| Korrekturen EH | `mitarbeit/popolupo-eh-korrekturen` (auf K13d) | fertig, ungetestet |
| **K30f** Skandale (Wettpate, Wettskandal) | `mitarbeit/popolupo-k30f-skandale` (auf den Korrekturen EH) | fertig, ungetestet |
| Doku-Abgleich (K05, K08, K19, K32), später Korrekturen EI | `mitarbeit/popolupo-ei-korrekturen` (auf K30f) | Doku fertig, Prüfung EI läuft |
| **K27d** Jubiläum mit Gründungsjahren | `mitarbeit/popolupo-k27d-jubilaeum` (auf dem Doku-Abgleich) | fertig, ungetestet |
| **K25e** Tradition beim Trikot | `mitarbeit/popolupo-k25e-tradition` (auf K27d) | fertig, ungetestet |
| Korrekturen EI | `mitarbeit/popolupo-ei-korrekturen-b` (auf K25e) | fertig, ungetestet |
| **K05c** Joker sticht, Handschlag verweigert | `mitarbeit/popolupo-k05c-joker-handschlag` (auf den Korrekturen EI) | fertig, ungetestet |
| **K05d** Last-Minute-Drama | `mitarbeit/popolupo-k05d-last-minute` (auf K05c) | fertig, ungetestet |
| **K06c** Taktik-Coup, **K09e** Pyrotechnik und Rudelbildung im Derby | `mitarbeit/popolupo-k06c-k09e-coup-derby` (auf K05d) | fertig, ungetestet |
| **K06d** Spieler hadert mit seiner Position | `mitarbeit/popolupo-k06d-position-hadern` (auf K06c/K09e) | fertig, ungetestet |
| Korrekturen EK | `mitarbeit/popolupo-ek-korrekturen` (auf K06d) | fertig, ungetestet |
| Korrekturen EJ | `mitarbeit/popolupo-ej-korrekturen` (auf den Korrekturen EK) | fertig, ungetestet |
| **K25f** Fankultur statt Gründungsjahr (Rückmeldung des Nutzers) | `mitarbeit/popolupo-k25f-fankultur` (auf den Korrekturen EJ) | fertig, ungetestet |
| Korrekturen EL | `mitarbeit/popolupo-el-korrekturen` (auf K25f) | fertig, ungetestet |
| Korrekturen EM | `mitarbeit/popolupo-em-korrekturen` (auf den Korrekturen EL) | fertig, ungetestet |
| **K27e** Fankultur bei Fans und Vorstand | `mitarbeit/popolupo-k27e-fankultur-wirkt` (auf den Korrekturen EM) | fertig, ungetestet |
| **K06e** Standard-Spezialisten | `mitarbeit/popolupo-k06e-standards` (auf K27e) | fertig, ungetestet |
| **K15e** Streit nach Kritik | `mitarbeit/popolupo-k15e-streit` (auf K06e) | fertig, ungetestet |
| **K26f** Anwohner klagen | `mitarbeit/popolupo-k26f-anwohner` (auf K15e) | fertig, ungetestet |
| Korrekturen EN | `mitarbeit/popolupo-en-korrekturen` (auf K26f) | fertig, ungetestet |
| **K16e** Ehemaliger Kapitän kehrt zurück | `mitarbeit/popolupo-k16e-exkapitaen` (auf den Korrekturen EN) | fertig, ungetestet |
| **K19e** Rückkehr des verlorenen Sohns | `mitarbeit/popolupo-k19e-heimkehr` (auf K16e) | fertig, ungetestet |
| Korrekturen EO | `mitarbeit/popolupo-eo-korrekturen` (auf K19e) | fertig, ungetestet |
| **K18f** Talent aus dem Nichts | `mitarbeit/popolupo-k18f-talent` (auf den Korrekturen EO) | fertig, ungetestet |
| Korrekturen EP | `mitarbeit/popolupo-ep-korrekturen` (auf K18f) | fertig, ungetestet |
| Korrekturen EQ | `mitarbeit/popolupo-eq-korrekturen` (auf den Korrekturen EP) | fertig, ungetestet |
| **K30g** Manipulation in der 3. Liga | `mitarbeit/popolupo-k30g-manipulation` (auf den Korrekturen EQ) | fertig, ungetestet |
| **U12m** Mitglieder als Stimmen bei der Präsidentenwahl | `mitarbeit/popolupo-u12m-mitgliederstimmen` (auf K30g) | fertig, ungetestet |
| Korrekturen ER | `mitarbeit/popolupo-er-korrekturen` (auf U12m) | fertig, ungetestet |
| Korrekturen ES | `mitarbeit/popolupo-es-korrekturen` (auf den Korrekturen ER) | fertig, ungetestet |
| Korrekturen ET | `mitarbeit/popolupo-et-korrekturen` (auf den Korrekturen ES) | fertig, ungetestet |
| **K11g** Lager-Ereignisse (Lagerkoller, Nachtleben) | `mitarbeit/popolupo-k11g-lager` (auf den Korrekturen ET) | fertig, ungetestet |
| Korrekturen EU | `mitarbeit/popolupo-eu-korrekturen` (auf K11g) | fertig, ungetestet |
| Korrekturen EV | `mitarbeit/popolupo-ev-korrekturen` (auf den Korrekturen EU) | fertig, ungetestet |
| **K27f** Choreo in der Kurve | `mitarbeit/popolupo-k27f-choreo` (auf den Korrekturen EV) | fertig, ungetestet |
| **K27g** Platzsturm | `mitarbeit/popolupo-k27g-platzsturm` (auf K27f) | fertig, ungetestet |
| Korrekturen EW | `mitarbeit/popolupo-ew-korrekturen` (auf K27g) | fertig, ungetestet |
| **K16f** Streit im Stab | `mitarbeit/popolupo-k16f-stabstreit` (auf den Korrekturen EW) | fertig, ungetestet |
| Korrekturen EX | `mitarbeit/popolupo-ex-korrekturen` (auf K16f) | fertig, ungetestet |
| **K16g** Co-Trainer wird Cheftrainer | `mitarbeit/popolupo-k16g-co-chef` (auf den Korrekturen EX) | fertig, ungetestet |
| **K27h** Fans wollen reden | `mitarbeit/popolupo-k27h-fans-reden` (auf K16g) | fertig, ungetestet |
| Korrekturen EY | `mitarbeit/popolupo-ey-korrekturen` (auf K27h) | fertig, ungetestet |
| **K19f** Spieler will nur zu dir | `mitarbeit/popolupo-k19f-nur-zu-dir` (auf den Korrekturen EY) | fertig, ungetestet |
| **U12n** Ein Ausweg im Ultimatum | `mitarbeit/popolupo-u12n-rettung` (auf K19f) | fertig, ungetestet |
| Korrekturen EZ | `mitarbeit/popolupo-ez-korrekturen` (auf U12n) | fertig, ungetestet |
| **K29m** Sticheleien unter Computer-Trainern | `mitarbeit/popolupo-k29m-ki-sticheleien` (auf den Korrekturen EZ) | fertig, ungetestet |
| **K07g** Einsätze auf der Umschulungsposition | `mitarbeit/popolupo-k07g-umschulung-einsatz` (auf K29m, mit der Doku K30 §8.4) | fertig, ungetestet |
| Korrekturen FA | `mitarbeit/popolupo-fa-korrekturen` (auf K07g) | fertig, ungetestet |
| **K13e** Pokal-Rotation rächt sich | `mitarbeit/popolupo-k13e-pokal-rotation` (auf den Korrekturen FA) | fertig, ungetestet |
| Korrekturen FB | `mitarbeit/popolupo-fb-korrekturen` (auf K13e) | fertig, ungetestet |
| Korrekturen FC | `mitarbeit/popolupo-fc-korrekturen` (auf den Korrekturen FB) | fertig, ungetestet |
| **K09f** Kontrollausschuss nach Äußerungen | `mitarbeit/popolupo-k09f-kontrollausschuss` (auf den Korrekturen FC) | fertig, ungetestet |
| **K36d** Kleine Aufgabe auf der Aufstiegskarte | `mitarbeit/popolupo-k36d-kleine-aufgabe` (auf K09f) | fertig, ungetestet |
| **K09h** Zuschauer-Vergehen | `mitarbeit/popolupo-k09h-zuschauer` (auf K36d) | fertig, ungetestet |
| Korrekturen FD | `mitarbeit/popolupo-fd-korrekturen` (auf K09h) | fertig, ungetestet |
| Korrekturen FE | `mitarbeit/popolupo-fe-korrekturen` (auf den Korrekturen FD) | fertig, ungetestet |
| **K09g** Trainer-Karten und Tribüne | `mitarbeit/popolupo-k09g-tribuene` (auf den Korrekturen FE) | fertig, ungetestet |
| **K16h** Vorschlag des Co-Trainers | `mitarbeit/popolupo-k16h-vorschlag` (auf K09g) | fertig, ungetestet |
| Korrekturen FF | `mitarbeit/popolupo-ff-korrekturen` (auf K16h) | fertig, ungetestet |
| **K19i** Boni als Teil der Ablöse | `mitarbeit/popolupo-k19i-boni` (auf den Korrekturen FF) | fertig, ungetestet |
| **K19j** Spielertausch | `mitarbeit/popolupo-k19j-tausch` (auf K19i) | fertig, ungetestet |
| Korrekturen FG | `mitarbeit/popolupo-fg-korrekturen` (auf K19j) | fertig, ungetestet |
| Korrekturen FH | `mitarbeit/popolupo-fh-korrekturen` (auf den Korrekturen FG) | fertig, ungetestet |
| Korrekturen FI | `mitarbeit/popolupo-fi-korrekturen` (auf den Korrekturen FH) | fertig, ungetestet |
| Engine: Kettenwechsel in `xpo` (EK7) | `mitarbeit/popolupo-engine-kettenwechsel` (auf den Korrekturen FI) | fertig, ungetestet |
| **K23h** TV-Gelder in vier Raten (Schalter aus) | `mitarbeit/popolupo-k23h-tv-raten` (auf dem Kettenwechsel) | fertig, ungetestet |
| **K31d** Notverkauf bei Computer-Vereinen (Schalter aus) | `mitarbeit/popolupo-k31d-notverkauf` (auf K23h) | fertig, ungetestet |
| **K03d** Integration und Deutsch (Wirkung mit Schalter aus) | `mitarbeit/popolupo-k03d-integration` (auf K31d) | fertig, ungetestet |
| Korrekturen FJ (Test FI1) | `mitarbeit/popolupo-fj-korrekturen` (auf K03d) | fertig, ungetestet |
| **K03e** Heimweh und Traumtor des Neuzugangs | `mitarbeit/popolupo-k03e-integration-karten` (auf den Korrekturen FJ) | fertig, ungetestet |
| **K05e** Eigene Bankwahl | `mitarbeit/popolupo-k05e-bankwahl` (auf K03e) | fertig, ungetestet |
| **K05f** Merkmal Joker lernen | `mitarbeit/popolupo-k05f-joker-lernen` (auf K05e) | fertig, ungetestet |
| **K21f** Zielvorgabe im Vertrag | `mitarbeit/popolupo-k21f-zielvorgabe` (auf K05f) | fertig, ungetestet |
| **K07h** Trainingsweltmeister übertreibt, Neuzugänge beim Trainingsauftakt | `mitarbeit/popolupo-k07h-uebertreibt` (auf K21f) | fertig, ungetestet |
| **K09i** Rote Karte für den Trainer | `mitarbeit/popolupo-k09i-trainer-rot` (auf K07h) | fertig, ungetestet |
| **K19k** Boni in Angeboten der Computer-Vereine | `mitarbeit/popolupo-k19k-boni-ki` (auf K09i) | fertig, ungetestet |
| Korrekturen FK (Notverkauf, Heimweh, TV-Raten, Deutsch, Leihe) | `mitarbeit/popolupo-fk-korrekturen` (auf K19k) | fertig, ungetestet |
| **K18g** Scoutbericht nach der Gegnerbeobachtung | `mitarbeit/popolupo-k18g-scoutbericht` (auf den Korrekturen FK) | fertig, ungetestet |
| **K30h** Sammlung der Ereigniskarten über alle Karrieren | `mitarbeit/popolupo-k30h-sammlung` (auf K18g) | fertig, ungetestet |
| **K14f** Neuer Trainer: vier Wochen Neubeginn | `mitarbeit/popolupo-k14f-neuer-trainer` (auf K30h) | fertig, ungetestet |
| **K13f** Länderspiele: Abstellung und Rückkehr (Schalter aus) | `mitarbeit/popolupo-k13f-laenderspiele` (auf K14f) | fertig, ungetestet |
| **K02a** Neue Regeln im Menü ausprobieren | `mitarbeit/popolupo-k02a-regeln-ausprobieren` (auf K13f) | fertig, ungetestet |
| **K13g** Länderspiel-Karten (Anruf des Nationaltrainers, verletzt zurück) | `mitarbeit/popolupo-k13g-laenderspiel-karten` (auf K02a) | fertig, ungetestet |
| Korrekturen FL (Test Lizenz, Insolvenz an Ratentagen, Joker, Deutsch, Zielvorgabe) | `mitarbeit/popolupo-fl-korrekturen` (auf K13g) | fertig, ungetestet |
| Korrekturen FM (Länderspiele, Scoutbericht, Neubeginn, Sammlung) | `mitarbeit/popolupo-fm-korrekturen` (auf den Korrekturen FL) | fertig, ungetestet |
| **K19l** Tausch in Angeboten der Computer-Vereine | `mitarbeit/popolupo-k19l-tausch-ki` (auf den Korrekturen FM) | fertig, ungetestet |
| Test K13f mit Auslandspool (FM2, FM11) | `mitarbeit/popolupo-tests-fm11` (auf K19l) | fertig, ungetestet |
| **K13h** Marktwert der Nationalspieler (nur mit Länderspielen) | `mitarbeit/popolupo-k13h-marktwert` (auf tests-fm11) | fertig, ungetestet |
| Doku-Abgleich „Noch nicht gebaut“ (K12a, K18, K30, K32), nur Doku | `mitarbeit/popolupo-doku-abgleich` (auf K13h) | fertig |
| Tests zu FL7 und FM11 (Zielvorgabe, TV-Raten, market(), Scoutbericht) | `mitarbeit/popolupo-tests-fl7` (auf dem Doku-Abgleich) | fertig, ungetestet |
| **K13i** Nationalspieler in der Kaderliste (nur mit Länderspielen) | `mitarbeit/popolupo-k13i-kaderanzeige` (auf tests-fl7) | fertig, ungetestet |
| **K09j** Schiedsrichterkritik der Computer-Trainer (Meldung) | `mitarbeit/popolupo-k09j-ki-schiedsrichterkritik` (auf K13i) | fertig, ungetestet |
| Korrekturen FN (Test K02a, TV-Raten im Menü, Zielvorgabe, Länderspiele, Scoutbericht) | `mitarbeit/popolupo-fn-korrekturen` (auf K09j) | fertig, ungetestet |
| Test Rückkehr von Länderspielen (FM10, FN5, FN10) | `mitarbeit/popolupo-tests-fn10` (auf den Korrekturen FN) | fertig, ungetestet |
| **K13j** Pokal-Rotation der Favoriten (Schalter aus) | `mitarbeit/popolupo-k13j-pokal-rotation` (auf tests-fn10) | fertig, ungetestet |
| **K11h** Auslandsvereine als Gegner im Trainingslager | `mitarbeit/popolupo-k11h-lager-ausland` (auf K13j) | fertig, ungetestet |
| **K11i** Marketing der Golfregion | `mitarbeit/popolupo-k11i-golf-marketing` (auf K11h) | fertig, ungetestet |
| **K11j** Freier Nachmittag im Lager (Karte) | `mitarbeit/popolupo-k11j-lager-freizeit` (auf K11i) | fertig, ungetestet |
| Korrekturen FO (Tausch zum Sommer, Pool-Test, Schiedsrichterkritik, Nationalspieler im Scoutbericht) | `mitarbeit/popolupo-fo-korrekturen` (auf K11j) | fertig, ungetestet |
| Doku-Abgleich 2 (K20 Nr. 7, K27 Umfeld), nur Doku | `mitarbeit/popolupo-doku-abgleich-2` (auf den Korrekturen FO) | fertig |
| **K13k** Turniere im Sommer (EM, WM; nur mit Länderspielen) | `mitarbeit/popolupo-k13k-turniere` (auf dem Doku-Abgleich 2) | fertig, ungetestet |
| **K12d** Spieler will Urlaub verlängern (Karte nach dem Turnier; nur mit Länderspielen) | `mitarbeit/popolupo-k12d-urlaub-verlaengern` (auf K13k) | fertig, ungetestet |
| Tests zu FO8 (Scoutbericht im Pokal und am Spieltag, späte Einwechslung im Neubeginn), nur Tests | `mitarbeit/popolupo-tests-fo8` (auf K12d) | fertig, ungetestet |
| **K18h** Ruf des Scouts (Bilanz der Einschätzungen beim Kauf, nur Anzeige), dazu Doku „Der entfernte Verwandte“ (K17, K22) | `mitarbeit/popolupo-k18h-scout-ruf` (auf den Tests FO8) | fertig, ungetestet |
| **K11k** Zimmerbelegung im Trainingslager (Freundschaft, Integration, Deutsch, Zoff) | `mitarbeit/popolupo-k11k-zimmer` (auf K18h) | fertig, ungetestet |
| Korrekturen FP (Pokal-Rotation nur mit Einsatzfähigen, Auslandsgegner im Lager, Lagerende, Golf 0,6, Schiedsrichterkritik je Spieltag, Tests) | `mitarbeit/popolupo-fp-korrekturen` (auf K11k) | fertig, ungetestet |
| **K14g** Sprachgrüppchen in der Kabine (nur mit dem Schalter der Integration) | `mitarbeit/popolupo-k14g-sprachgruppen` (auf den Korrekturen FP) | fertig, ungetestet |
| **K16i** Haltung des Arztes (vorsichtig, ausgewogen, risikofreudig: Grenze für den Rat gegen das Spritzen) | `mitarbeit/popolupo-k16i-arzt-haltung` (auf K14g) | fertig, ungetestet |
| Doku-Abgleich 3 (`_offene-entscheidungen.md`: neun veraltete „Noch nicht gebaut“, berichtigt nach Prüfung FR4), nur Doku | `mitarbeit/popolupo-doku-abgleich-3` (auf K16i) | fertig |
| **U12o** Nebenziele Kader (Gehaltsrahmen) und Zuschauer (Heimschnitt der Vorsaison) | `mitarbeit/popolupo-u12o-nebenziele` (auf dem Doku-Abgleich 3) | fertig, ungetestet |
| **K29n** Gehaltsforderung bei bekanntem Interesse (+5 % beim Wechsel, solange ein Gerücht gilt) | `mitarbeit/popolupo-k29n-gehalt-geruecht` (auf U12o) | fertig, ungetestet |
| **U12p** Nebenziel tauschen im Zielgespräch | `mitarbeit/popolupo-u12p-nebenziel-tauschen` (auf K29n) | fertig, ungetestet |
| Korrekturen FQ (Turnier als Baum, Belastung über der Schwelle, Russland gesperrt, Abgestellte beim Auftakt, Länderspiel-Karten nur mit Schalter, Tests, Doku) | `mitarbeit/popolupo-fq-korrekturen` (auf U12p) | fertig, ungetestet |
| **K15f** Spieler fordert Versprechen ein (Karte nach einem gebrochenen Versprechen) | `mitarbeit/popolupo-k15f-versprechen-einfordern` (auf den Korrekturen FQ) | fertig, ungetestet |
| **K03f** Der Hitzkopf und der Schiedsrichter (Karte nach dem Platzverweis eines Hitzkopfs) | `mitarbeit/popolupo-k03f-hitzkopf-schiri` (auf K15f) | fertig, ungetestet |
| **K03g** Eigenschaft entdeckt (Meldung des Co-Trainers) | `mitarbeit/popolupo-k03g-eigenschaft-entdeckt` (auf K03f) | fertig, ungetestet |
| **K08d** Skandal um das Wunderkind (Karte) | `mitarbeit/popolupo-k08d-wunderkind` (auf K03g) | fertig, ungetestet |
| **K20f** Deadline-Day-Krimi (Last-Minute-Angebot, gilt nur heute) | `mitarbeit/popolupo-k20f-deadline-krimi` (auf K08d) | fertig, ungetestet |
| **K05g** Ansprache wirkt (nach „Fordern“ und einer Wende) | `mitarbeit/popolupo-k05g-ansprache-wirkt` (auf K20f) | fertig, ungetestet |
| **K25g** Online-Shop (Investition, Fanartikel unabhängig von Zuschauern) | `mitarbeit/popolupo-k25g-online-shop` (auf K05g) | fertig, ungetestet |
| **K09k** Verfahren nach 5 bis 14 Tagen (Rudelbildung urteilt später) | `mitarbeit/popolupo-k09k-verfahren` (auf K25g) | fertig, ungetestet |
| Korrekturen FR (Zuschauer-Nebenziel nur nach genug Heimspielen, Tests U12o und K13k, Doku) | `mitarbeit/popolupo-fr-korrekturen` (auf K09k) | fertig, ungetestet |
| **K35c** Ziehen und Ablegen in der Aufstellung (nur Oberfläche) | `mitarbeit/popolupo-k35c-ziehen-ablegen` (auf den Korrekturen FR) | fertig, ungetestet, bitte im Browser ausprobieren |
| **U12q** Nebenziele im Winter (verfehltes Nebenziel wird ersetzt) | `mitarbeit/popolupo-u12q-nebenziel-winter` (auf K35c) | fertig, ungetestet |
| Korrekturen FS (Krimi-Angebot, Online-Shop 0,12 € je Fan, Heimspiel-Schwelle, Tests) | `mitarbeit/popolupo-fs-korrekturen` (auf U12q) | fertig, ungetestet |
| **K15g** Kabine glaubt dir nicht mehr (Karte in der Glaubwürdigkeitskrise) | `mitarbeit/popolupo-k15g-kabine-glaubt-nicht` (auf den Korrekturen FS) | fertig, ungetestet |
| **K15h** Versprechen kippt (Karte, Versprechen zurücknehmen) | `mitarbeit/popolupo-k15h-versprechen-kippt` (auf K15g) | fertig, ungetestet |
| Korrekturen FT (Ziehen ohne Abschalten der Automatik, Versprechen zurücknehmen nur mit Kosten, wenn noch offen, Tests) | `mitarbeit/popolupo-ft-korrekturen` (auf K15h) | fertig, ungetestet |
| **K18i** Unsicherheit der Computer-Vereine (nur mit Schalter) | `mitarbeit/popolupo-k18i-ki-unsicherheit` (auf den Korrekturen FT) | fertig, ungetestet |
| **K10f** Rotation nach Saisonbelastung (nur mit Schalter) | `mitarbeit/popolupo-k10f-belastung-rotation` (auf K18i) | fertig, ungetestet |
| Korrekturen FU (Geschonte ohne Bank-Abzug, keine Rotation in der Relegation, Versprechen eines Verkauften, Tests, Doku) | `mitarbeit/popolupo-fu-korrekturen` (auf K10f) | fertig, ungetestet |
| U19d2 volle Kader der Auslandsvereine in der Engine | zurückgestellt | Entwurf in K37 §5.7. Die Engine behandelt Auslandsvereine als Block wie Amateure, viele Stellen schlagen Spieler in `PIX` nach. Erst nach einem Testlauf und der Messung des Faktors 0,93 |

**Die neueste Spitze ist immer der zuletzt genannte Zweig, er enthält alles davor.** K24 ist fertig (Claude).

**Vorschlag für den nächsten Testlauf** (Spitze `mitarbeit/popolupo-fu-korrekturen`, alles ungetestet, bis auf die Korrekturen FU von lesenden Prüf-Agenten durchgesehen, Konsistenzprüfung CS bis FU). **Neu: Schalter.** Was die Kalibrierung aller Vereine ändern würde, steht hinter einem Schalter in `REGELN`, der aus ist (seit K23h `REGELN.finanzen.tv.raten.an`, seit K31d `REGELN.computer.notverkauf.an`, seit K03d `REGELN.spieler.integration.wirkung.an`, seit K13f `REGELN.wettbewerbe.laenderspiele.an`, seit K13j `REGELN.wettbewerbe.pokal.rotationKI.an`, seit K18i `REGELN.computer.unsicherheit.an`, seit K10f `REGELN.computer.belastungRotation.an`; seit K02a alle im Menü je Spielstand einschaltbar). Bitte einmal mit und einmal ohne messen (`tests/finanzmodell.js 2`, `tests/welt.js`), dann schalte ich ein oder stelle nach. **Wichtig:** Die Zweige `u12g` und `k29e` laden für sich allein nicht (DN1), bitte die Spitze nehmen:
1. `node tests/code.js`, dann die schnellen Einzeltests der neuen Teile: `finanzen.js` (Nr. 11 bis 20, dazu K23h mit FK3 am Ende), `spielermodell.js` (K03d, FK4 bis FK6 mit FL5, Joker FL3, K05f und K03g am Ende), `live.js` (EK7, K05g am Ende), `kabine.js` (Fall 19, K14f, FO8, K14g und FU1 am Ende), `geruechte.js` (seit K17d mit Klatsch, K29n am Ende), `schwierigkeit.js` (K02a, FN2/FN5 am Ende), `werbung.js`, `europapokal.js`, `vorstand.js` (Nr. 10 bis 19, U12o, U12p und U12q nach den Nebenzielen, dazu U12m am Ende), `karriereende.js`, `stadion.js` (Nr. 8 bis 11), `karten.js`, `spielwelt-karten.js`, `fans.js` (K27b, K27e), `abwerben.js` (K20b, K20e), `transfers.js` (K20c, K20d, K19c, K31b, K31c, K19d, K19e, FC1/FC3/FC4, FD, FF4/FF5, K19i, K19j, FH/FI, K31d mit FK1, K19k und K19l am Ende), `presse.js` (K29b bis K29j, K29m, Fall 5 seit K09f, dazu FE1, K09j am Ende), `marketing.js` (K25c, K25d, K25e, K25f, K25g am Ende), dazu seit dem Nachmittag des 22.11.: `testspiele.js` (K11b, K11c, Fall 2b, K11h, K11i und K11k am Ende), `erinnerungen.js` (K09b, K07b, K11d, K07d), `scouting.js` (K18c bis K18e, K18g, FM4/FM9, FO8, K18h und K18i am Ende), `medizin.js` (K10b bis K10d, K16d mit K16i), `disziplin.js` (K09c, EA1 bis EA3, K09g und K09i am Ende), `vertraege.js` (K21b, K21d, K21e, K21f, FL6/FN3/FN4 am Ende), `statistik.js` (K34d), `taktik.js` (K06b, eigene Welt und K35c am Ende), `training.js` (K07g und FB6 am Ende), `stab.js` (K16b, K16h am Ende), `wettbewerbe.js` (K13b, K13c, K13d, K13e mit FD3, K13f, K13h, K13j, K10f, K13k, eigene Welten am Ende), `lizenz.js` (K36c am Ende), `leihe.js` (am Ende der Fall EP2, Rückkehr aus der Leihe ohne Heimkehr), und in `karten.js` die neuen Karten (K30b, K07c, K08b, K08c, K16c, K27c, K21c, K26e, K12c, K29k, K17b, K22c, K03b, K30c, K30d, K10e, K07e, K14d, K14e, K29l, K30e, K11f, K03c, K30f, K27d, K05c, K05d, K06c, K09e, K06d, K06e, K15e, K26f, K16e, K18f, K30g, K11g, K27f, K27g, K16f, K16g, K27h, K19f, U12n, U19e, K09h, K03e mit FK2, K07h, K30h, K13g, K11j, K12d, FQ5, K15f, K03f, K08d, K20f, K09k, K15g und K15h am Ende, dazu die Fälle EK und EL). Der Katalog in `karten.js` Fall 1 ist mit `kartenpruefung.pl` schon ohne Node geprüft.
2. `node tests/lizenz.js` (Gleichschritt, neue Bereiche `zielgespraech`; seit K36c am Ende die gesammelten Meldungen des Stabs, seit K36d die kleine Aufgabe). Viele neue Teile wirken nur ohne Automatik oder über Karten, darum sollte 5a gleich bleiben.
3. `node tests/finanzmodell.js 2`: Salden je Liga nach K23c. Erwartet nach der Modellrechnung 1. Liga etwa +11 Mio., 2. Liga etwa 0, 3. Liga etwa −1 Mio. je Verein und Saison ohne Transfers (K23 §5.6b). Weichen sie stark ab, bitte die Zeilen ins Testprotokoll, ich stelle dann `REGELN.finanzen.verwaltung` und `sponsor` nach.
4. Die langen Läufe: `welt.js` über zehn Saisons (Karriereende CR3, Pool CR4, Bauten CT3, Transfers CP3/CP4), `ui-zwei-saisons.js`, `fuzz-karrieren.js`.

---

## Antworten zu offenen Funden

**Zu T41.5 und T39.12 (Geldfelder als Regler, 10.12., vorläufig selbst entschieden):**
- Die Grenzen kommen aus dem Vorschlag, weil es bei Geld kein festes Maximum gibt (`spanneUm(wert, unten, oben)` in `js/regler.js`):
  - Ablöseforderung: 0,5- bis 3-facher Marktwert.
  - Angebot: 0,5- bis 2-fache Forderung.
  - Bonus: 0 bis zum Höchstanteil der Forderung.
  - Gehalt: 0,5- bis 2-facher Vorschlag.
  - Handgeld: 0 bis zum 3-fachen Vorschlag, ohne Vorschlag bis zu einem Jahresgehalt.
- Der Regler liegt unter dem Zahlenfeld mit „− Wert +“, Minimum und Maximum stehen daneben. Das Zahlenfeld bleibt die Quelle: Tests mit `fill` und `onchange` laufen unverändert, eintippen geht auch über die Spanne hinaus.
- Ohne Regler bleiben Felder mit „leer = keine“ (Ausstiegsklausel, Kaufoption), die Prämien in Tsd € (kein sinnvoller Vorschlag) und die Gegenforderung in der schmalen Angebotszeile.

**Zu Lauf 43 (6.12. abends, übernommen am 9.12.):**
- T43.1 bis T43.10 hat der Planer selbst an Tests oder Spiel angeglichen. Von mir ist nichts mehr offen.
- Zu T42.1 und T42.2 stehen jetzt beide Korrekturen in den Tests, sie widersprechen sich nicht:
  - `kabine.js` 17 setzt `rz` zurück und erlaubt zusätzlich den Abzug des Rivalen.
  - `seed.js` nimmt `lpEr` aus. Seit IJ1 setzt das Zeichnen es ohnehin nicht mehr.

**Zu Lauf 42 (6.12., Zweig `mitarbeit/popolupo-w5c-daten`, im Browser nachgestellt, Node nicht gelaufen):**
- **T42.3 (Seed, Neuladen nach Halt 33):** Auf dfc74f1 gleich, im Browser mit Iframe und echtem Neuladen nachgestellt.
  - Ursache war, dass das Zeichnen den Spielstand veränderte. Nach `loadLocal()` zeichnete das Spiel den Kopf, die 💡-Prüfung setzte dabei `S.lpEr`, und im Lauf ohne Neuladen fehlte das.
  - Seit Prüfung IJ1 (`erinnerungenAnsehen`) verändert das Zeichnen nichts mehr. Mit dem alten Verhalten weicht der Stand wieder ab, genau in `S.lpEr`.
- **T42.2 (Gleichschritt nur 67 Tage):**
  - Nachgestellt mit Seed 15. An Tag 68 verliert ein junger Spieler nur in deinem Verein 2 Punkte Stimmung, weil er überlastet ist (K08 §5.4, `kabine.js:273`). Das gilt mit Absicht nur bei dir, wie Gerüchteküche und Ereigniskarten.
  - `tests/lizenz.js` 5a nimmt darum `belastungJung` aus. Danach sind im Browser alle 150 Tage gleich.
- **T42.1 (Bedeutungslose Spiele −3 statt −2):**
  - Kein Spielfehler. Der Reservist sitzt im selben Testblock zum sechsten Mal hinter einem Konkurrenten. Dann gilt dessen Abzug (−3) statt des bedeutungslosen (−2), und doppelt zieht das Spiel nicht ab (Lauf 31, T31.1).
  - `tests/kabine.js` 17 setzt den Zähler `rz` vor dem Teil zurück.

**Zu Lauf 8 (22.11., Zweig `mitarbeit/popolupo-u19d-kaderliste`):**
- **T8.2 (T5.2):** Nachgerechnet. Zwischen Donnerstag (Europapokal) und Dienstag (Pokal) gibt es keinen Tag mit drei Tagen Abstand zu beiden, darum blieb nur der Samstag.
  - Jetzt wie beim DFB: Wer in den fünf Tagen vor einer Pokalrunde im Europapokal spielt, spielt den Pokal einen Tag später (Mittwoch, in Runde 1 Sonntag), mit seinem Gegner (`S.cup.spaet`, Konsistenzprüfung CO1).
  - Die Runde wird erst nach dem zweiten Tag eingetragen.
  - Dazu verlegt die Liga nie mehr auf einen Montag (CN4).
- **T8.1:** wie vorgeschlagen, `tests/finanzen.js` Nr. 4 schaltet die Entlassung ab.
- **T8.3:** Vermutung: Freiburg (Verein 6 im Test) kommt mit dem Faktor 0,93 öfter in die Ligaphase der Conference League. Die englischen Wochen drücken die Kondition unabhängig vom Training. `tests/training.js` Nr. 4 spielt jetzt ohne Europapokal. Falls es danach rot bleibt, liegt es an der Verlegung, dann schaue ich weiter.
- **T5.3:** danke für die Messung. Ich lasse 0,93 vorerst so und warte auf die vollen Kader (U19d2), statt den Faktor weiter zu drehen.

**Zu Lauf 5 (22.11., Zweig `mitarbeit/popolupo-t5-korrekturen`):**
- **T5.1** (Gleichschritt 25 Tage): wie vorgeschlagen, `tests/lizenz.js` nimmt in 5a auch `kartenWoche` aus.
- **T5.2** (72 Stunden, 24 Fälle): Ursache gefunden. Die Europapokal-Verlegung schob das Freitagsspiel auf Samstag, die Pokalrunde am Dienstag danach zog es wieder auf Freitag (drei Tage vor dem Pokal, aber zwei nach dem Europapokal). `ligaVerlegen` sucht jetzt einen Tag, der für beide Vereine drei Tage Abstand zu allen ihren Spielen hat (Liga, Pokal, Supercup, Europapokal, neu `spieltageVon`, `euTageVon`). Behebt T5.2.
- **T5.3** (Europapokal zu schwer): Der Block der Auslandsvereine bekam die volle Stärke, eine Bundesliga-Elf in der Engine nur etwa 0,93 davon (Zustand, Anteile je Position, Schwächster im Bereich). `REU.staerke.faktor` ist jetzt 0,93. Bitte noch einmal wie in Lauf 5 messen (Seed 5, drei Saisons).
- **T5.4** (`ui-zwei-saisons.js`): Der Test prüft bei `wbVon(r)==='eu'` jetzt die Sperre `eu`.
- **T5.5**: `startBuild` prüft `darf('stadion')` selbst, `startBuildAlt` ist entfernt (CB7 erledigt).
- **CH4** (`supercupAnlegen` mit Amateur-Pokalsieger): gleich mit behoben, dann spielt der Vizemeister. Ich war ohnehin in `wettbewerbe.js`.
- **CI1** (1. Juli ohne `taeglich`): lasse ich dir, weil es den Kern von `weiter` betrifft.
- **BZ7:** danke, die Zahlen nehme ich für K23b.

- **T1.3 Rest** (Stärke der 2. Liga knapp über der Grenze) und **T3.2** (Kondition nach der Vorbereitung): Ohne Testlauf kann ich nicht messen, darum fasse ich beides vorerst nicht an. K23b ändert die Konten der Computer-Vereine und damit ihre Käufe, das kann T1.3 in beide Richtungen verschieben. Bitte nach K23b noch einmal ansehen.
- **T2.2** (Stimmung wirkt beim Abwerben doppelt): Die Entscheidung im Testprotokoll passt (so steht es in K20 §11).

---

## Changelog

### 10.12.2026: Test 5 übernommen, Live-Spiel bei 1280×720, Geldfelder als Regler, „Aktion erforderlich“ (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Zusammengeführt:** Planer 0dc1337 (Test 5, K35j, Gegner-Infos K44, Klang-Paket). Drei Konflikte, von Hand gelöst:
  - `ansichten.js`: Zeitung ohne doppelte Gerüchte (meins), Post mit Symbolen und Sammelnachricht (seins), Mannschaft-Knöpfe in der Kopfzeile (meins) mit gesperrter Teamprämie (seins).
  - `szenen.js`: `szeneSpielArt(m)` aus Prüfung IJ3 und die Jingles des Planers.
  - `tests/lizenz.js`: beide Kommentare, die neuen Stubs des Planers.
- **Live-Spiel bei 1280×720:**
  - Das Fenster wuchs je Reiter von 652 auf 895 px und rollte als Ganzes (Konferenz +215, Wechsel +22, Halbzeit +15). Jetzt ist es in allen Reitern 680 px hoch, Tafel, Reiter und Steuerleiste stehen fest. Rollen kann nur noch der Inhalt, das passiert nur bei der Konferenz am Pokaltag mit 31 anderen Spielen.
  - Wechsel, Halbzeit, Konferenz am Ligatag und die Schützenliste (zwei Spalten) passen ohne Rollen.
  - Unter 561 × 560 px (zum Beispiel 130 % Spielgröße) wächst das Fenster wieder mit (Prüfung IO1).
  - Gelbe Karten sind gelb statt braun (N142).
  - Der Co-Trainer sagt in der Halbzeit nicht mehr „Am besten läuft es über die Innenverteidigung“, sondern „Am stärksten sind wir in der Innenverteidigung“.
- **Aufstellung:** Gelb mit ⚠ heißt jetzt nur noch fremde Position. Vorher galt jeder müde Spieler als fremd, nach einem Pokalspiel sogar der Torwart im Tor.
- **T41.5 und T39.12, Geldfelder als Regler:** Ablöseforderung, Angebot, Bonus, Gehalt und Handgeld haben einen Schieberegler mit sichtbarem Minimum und Maximum. Antwort zu den Grenzen oben.
- **W5i7 „Aktion erforderlich“ (vorläufig):**
  - Das Ultimatum bekommt einen roten Rahmen und die Marke „❗ Aktion erforderlich“.
  - Geht ein Fenster von selbst auf, ertönt ein Ton: ein Alarm bei dringenden, ein Gong bei geplanten (Zielgespräch, Presse, Lizenz, Zwischenbilanz). Beim Öffnen aus der Post bleibt es still.
- **Texte:**
  - Nach einem Datum steht kein zweiter Punkt mehr („bis Do 30.7..“, 20 Stellen).
  - Statt „2–2 Wochen“ und „0–1 Tage“ steht „2 Wochen“ und „1 Tag“.
  - „1 Jahr“ und „3 Jahre“ statt „Jahr(e)“.
  - Die Büro-Kachel Mannschaft hat keine doppelten Klammern mehr („Tah: verletzt (Bänderdehnung, noch 8–10 Tage)“).
  - Der Bonus im Transferangebot erklärt sich im ⓘ statt in drei Zeilen.
  - Im Zielgespräch sind alle drei Antworten gleich groß (N131).
- **Prüfung IO, 2 Funde, beide behoben** (Details in `_konsistenzpruefung.md`):
  - IO1: Das Live-Fenster bei kleinen Fenstern, siehe oben.
  - IO2: Die Vorstand-Kachel nennt das Ultimatum nur, wenn es läuft, also nicht in der Schonfrist. Sie zeigt die restlichen Ligaspiele.
- **Nachmittag (9279d7d):**
  - **Saisonstart bei 1280×720:** Keine Ansicht rollt mehr die Seite.
    - Sponsoren: Die Angebote für die Brust stehen oben in der linken Spalte statt über allen drei. Vorher rollte die Seite um 293 px.
    - Vorstand: Die Knöpfe zum Budgetgespräch heißen kurz „Transferbudget +20 %“ und „Gehaltsrahmen +10 %“, der volle Text steht im Namen für Screenreader, die Erklärung im ⓘ. „Zurücktreten …“ steht klein neben „Saisonziel“. Vorher 42 px zu hoch.
  - **Interne Codes aus den Spieltexten entfernt**, zum Beispiel „(K19)“, „(U12m)“, „(K08)“ und „Diagnosen (mit K10)“. Die Experimente im Menü behalten ihre Codes, das ist ein Testmenü.
  - **Prüfung IP, 6 Funde, alle behoben** (Details in `_konsistenzpruefung.md`):
    - Der Regler zieht beim Gegenangebot mit.
    - Die Zahlenfelder haben einen festen Namen.
    - ⓘ im Label nimmt den Fokus nicht weg.
    - Die Enden passen zur Spanne.
    - Der Brief-Ton erklingt nicht mehr zugleich mit dem Gong.
    - Die letzten acht Doppelpunkte nach einem Datum sind weg.
- **Textprüfung über alle Spieltexte (366f866, 31 Funde, alle umgesetzt):**
  - **Einzahl bei 1:** neu `nWort(n,'Tag','Tage')` in `js/hilfen.js`. Vorher gab es zum Beispiel „1 Tage“, „noch 1 Ligaspiele“, „1 Saison(s)“ oder „1 Verletzungen“. Am Saisonende heißt es „keine Ligaspiele mehr“.
  - **Keine doppelten Klammern:** Zwischenbilanz („weit hinter dem Ziel: Platz 4 oder besser (Champions League)“), Versprechen, Beziehungen und Angebotsfrist.
  - **Fehlermeldungen auf Deutsch** (`fehlerToast`): „Etwas ist schiefgegangen. Bitte den Spielstand sichern und den Fehler melden“, die technische Meldung steht dahinter.
  - **In der Windows-App** steht „auf diesem Rechner“ statt „in diesem Browser“ (`speicherOrt`). Bei einem zu neuen Spielstand heißt es dort „Installiere die neueste Version des Spiels“.
  - **Trainerin:** Sperre, Spott über das Auto und die Sätze des Präsidenten passen sich an. Die Fan-Sätze sind neutral.
  - **Einheitliche Begriffe:**
    - „1. Bundesliga“ und „2. Bundesliga“ in der Legende der Tabelle, „zweite Mannschaft“.
    - „Eintrittspreis“, „Plätze im Einzeltraining“ statt „Lernplätze“, „Torwarte“ statt „Torhüter“, „Post“ statt „Posteingang“.
    - „Gehalt pro Jahr“, „Vertrag bis Juni 2029“ (auch beim Trainervertrag), „≤ 5 Mio €“.
    - Das Datum am Transferband mit Wochentag, „Bis zum 31. Mai“, „Weiter ▶“, „Dafür reicht dein Kontostand nicht“.
  - **Kleinigkeiten:** Dezimalkomma bei der Stärke der Testspielgegner und bei der Last. Letzte Konzeptkürzel entfernt (Europapokal, Kartensammlung).
  - **Achtung Tests:** `tests/medizin.js` K10d prüft „${b.n} Verletzungen, …“. Das stimmt, solange es mehr als eine Verletzung gibt, wie in der Simulation.
- **Fenster bei 1280×720 (cc0c6db bis 526e1c3):** Gemessen wurde jedes Fenster und jedes Ereignis einer ganzen Saison.
  - **Spielerkarte:** ab 1200 px drei Spalten wie eine Pinnwand.
    - Höhe 1191 statt 1990 px. Die Reihenfolge im DOM bleibt, also auch die Tab-Folge und die Tests.
    - Verleihen ist zugeklappt („Verein und Bedingungen wählen …“).
    - „Seit Spielbeginn“ steht nur noch unter Statistik, die Statistik passt mit der Pokal-Spalte ohne Querrollen.
    - „Läuft bis Juni 2029“.
  - **Einstellungen:** drei Spalten, 1435 statt 3077 px hoch. Bei den neuen Regeln steht der Name über dem Text.
  - **Werbeangebote:** die Flächen in zwei Spalten, 801 statt 1098 px hoch.
  - **Ereignisfenster:** gehen oben auf. Der Fokus auf „Später“ rollt nicht mehr ans Ende.
  - **Pokal-Auslosung:** ab 11 Paarungen in zwei Spalten. Die 1. Runde ist 663 statt 1346 px hoch.
  - **Spielergespräch:** kleinere Titel der Themen, passt jetzt (625 px).
  - **Saisonbilanz:** passt (650 px). Die Sommerpause steht nach den Ergebnissen direkt über den Knöpfen.
  - Die übrigen Fenster und Ereignisse einer Saison passen schon. Gemessen: Zielgespräch, Vorbereitung, Presse, Karten, Angebote, Deadline, Nebenquest, Sportgericht, Vereinsstrafe, Zwischenbilanz, Hinweise, Gesprächswunsch, Vorbericht und Lizenz.
- **Prüfung IQ, 6 Funde, alle behoben** (Details in `_konsistenzpruefung.md`). `tests/medizin.js` K10d nimmt bei einer Verletzung jetzt die Einzahl.
- **Abend (63bda18 bis heute):**
  - **Kopf bleibt einzeilig:** Der Vereinsblock bricht zuerst seine Unterzeile um. Bei FCB, BMG und B04 schob der 💡-Knopf die Ecke in eine zweite Zeile, dann rollten alle Ansichten 41–48 px. Gemessen: alle 22 Ansichten bei FCB, BMG und B04 ohne Rollen, auch in Saison 2.
  - **Büro-Kachel „Mannschaft“:** ohne Diagnosen („verletzt, noch 4–5 Tage“), die stehen unter Medizin.
  - **Werbeangebote:** in Spalten, das Trikot links und der Stadionname rechts, 658 statt 801 px.
  - **Rückfragen nach K35e R1:** „Doch nicht“ links statt „Abbrechen“ (Laden, Neues Spiel, Rücktritt). „Laden und ersetzen“ und „Weiter in die Sommerpause“ als gelber Hauptknopf rechts. „Weiter ▶“ mit Pfeil wie überall. `tests/ui-sicherung.js` nennt den Knopf jetzt „Doch nicht“, klickt aber weiter `#laden-nein`.
  - **Gemessen bei 1280×720:** jedes Ereignis einer Saison bei FCB, RWE und KSV und die zweite Saison bei FCB. Keines rollt.
  - **Prüfung IR, 4 Funde, alle behoben:** Ausklapplisten in der 3. Spalte, Lernstufen-Tabelle in den Einstellungen, Vereinsnamen mit `title`, Fokus in der Saisonbilanz.
  - **Weitere Fenster passen jetzt bei 1280×720:**
    - Menü „Spielstand“ in der App: die Karten nebeneinander, 549 statt 749 px.
    - „Vereinslose Mitarbeiter“: nach Rollen in drei Spalten, je Rolle die besten drei. „alle N ›“ öffnet die Rolle, „◀ Alle Rollen“ führt zurück. 654 statt 2918 px.
    - „Was die Rollen tun“: ohne Querrollen.
    - Karriere-Abschluss: das Haus neben den Angaben, 623 statt 915 px. Der Fokus auf „Weitermachen“ rollt nicht mehr ans Ende.
  - **Gemessen und ohne Rollen:** Gegnerbericht, Spielersuche, Sponsorentag, alle Bauanträge, Zuhause, Stab-Markt je Rolle, Erinnerungen, Jobangebote, Werbeverhandlung je Fläche, Nachwuchsspieler.
  - **Vorstand:** feste Höhe wie die übrigen Ansichten, zwei Spalten, die jede für sich rollen. Nach einem Vereinswechsel mit Präsidentenwahl rollte die Seite.
  - **Vorbericht (Liga und Testspiel):** Knopfreihe rechtsbündig, „Live anpfeifen ▶“.
  - **R1 automatisch geprüft:** jedes Ereignis einer Saison (FCB, RWE) und die wichtigsten Fenster. Der Hauptknopf sitzt überall rechts, außer bei den Antworten im Zielgespräch (mit Absicht eine Liste).
  - **Prüfung IS, 5 Funde, alle behoben:**
    - Ausklapplisten bleiben jetzt in jedem Rahmen, auch in rollenden Spalten und schmalen Fenstern. Dadurch sind auch die älteren Überläufe in Spielplan und Kabine weg.
    - Der Kopf ist bei 130 % wieder wie vorher.
    - Die Saisonbilanz geht nicht ungewollt wieder auf.
    - Die Lernstufen-Tabelle steht als letzte Karte, das Aufklappen ordnet nichts um.
  - **Ansichten ohne eigenen Rollbereich abgesichert:** Medizin, Fans und Medien. Ihre Karten rollen jetzt für sich, bevor die Seite rollt.
    - Medizin mit 20 Verletzten rollte vorher 305 px.
    - Fans rollten am Ende der 2. Saison im Langlauf (Holstein Kiel) 9 px.
    - Die ⓘ-Erklärungen laufen über `#tip` und werden nicht abgeschnitten.
  - **Werbeangebote mit nur einer Fläche:** schmales Fenster statt einer leeren rechten Hälfte.
  - **R1 nachgezogen:** „Weiter in die Sommerpause ▶“, „Jobangebote ansehen ▶“, „Los geht’s: ab ins Büro ▶“. `tests/ui-zwei-saisons.js:178` sucht den neuen Text.
  - **Langlauf über zwei Saisons** (Holstein Kiel, Seed 777, bis zur Entlassung im Mai 2027). Alle Ansichten wurden alle 60 Tage gerendert, jedes Ereignis geöffnet. Keine Skriptfehler, kein „undefined“ oder „NaN“, außer Fans nichts gerollt.
  - **Echte Kopfhöhe:** Die Seiten mit fester Höhe rechnen mit der gemessenen Kopfhöhe (`--kopf-h`, gesetzt in `render`, bei Größenänderung und nach dem Laden der Schriften) statt fest mit 101 px. Mit Europapokal-Knopf und 💡 ist der Kopf 120 px hoch, das Büro rollte dann 12 px (FCB, Tag der Zwischenbilanz).
  - **Pressekonferenz:** Die Antworten stehen nebeneinander. Untereinander rollte das Fenster bei 1280×720 um 80 px. Alle 16 Anlässe gemessen, das höchste Fenster ist 565 px.
  - **Escape wie ✕:** Escape löst jetzt den Schließen-Knopf aus.
    - Das Ergebnisfenster eines Ereignisses zeichnet neu und setzt den Fokus.
    - Aus dem Gespräch geht es zurück zur Spielerkarte.
    - „Spielstand ersetzen?“ vergisst den Kandidaten.
  - **Fokus zurück nach dem Schließen:** `ov` merkt sich, was beim Öffnen den Fokus hatte, `closeOv` setzt ihn danach dorthin zurück. Nach dem Neuzeichnen ist das der Knopf mit demselben `onclick` oder derselben id. Vorher landete der Fokus auf `body`, und wer mit der Tastatur spielt, begann oben neu.
    - Setzt jemand anderes den Fokus (`ereignisFokus`, Tour) oder ist schon ein neues Fenster offen, bleibt es dabei.
    - Bei mehreren Fenstern nacheinander geht der Fokus an den ersten Auslöser zurück.
    - Gemessen: Menü, Stabmarkt mit Einstellen und Neuzeichnen, zwei Spielerkarten nacheinander, Ergebnisfenster.
  - **Tab bleibt im Fenster:** Offene Fenster sind `aria-modal`, aber Tab lief bisher auf die Seite dahinter. Jetzt geht es vom letzten Element zum ersten und mit Umschalt zurück. Die Blase der Tour gehört dazu.
    - Gezählt wird nur, was wirklich Fokus nimmt: nichts in zugeklappten `details`, keine SVG-Bilder, kein `tabindex=-1`.
    - Gemessen in Spielerkarte, Menü und Einstellungen. Ohne Fenster bleibt Tab unberührt.
  - **Prüfung KV (21.12.):** Prüfung der KU-Behebungen und des Merges aus Lauf 69, drei kleine Funde behoben. Ein Europapokalspiel mit Elfmeterschießen steht im Kalender als S oder N, nicht mehr als U. Jede Statistik-Seite beginnt oben. Die Erklärung am Spielfeld nennt die Zeichen ! und ✕. Tests: `ansichten-rauch` (231 Prüfungen), `europapokal`, `statistik` und `layout` (TSG, Tag 70) grün, Gegenprobe auf 7a7397d rot. Details in `konzepte/_konsistenzpruefung.md` (KV). Dazu: Der Besuch im Zuhause spricht eine Trainerin weiblich an. Alter Spielstand vom 14.12. lädt, vier Karrieren bis 2031 und zwei Artikelsweeps ohne Fehler.
  - **Prüfung KU (18.12.):** Fehlerprüfung der UX-Arbeit, sieben Funde behoben. Der Unterreiter beginnt oben; der Pokal rollt bei 115 % nicht mehr; zwei Browser-Tests klicken die Unterreiter; Pokalergebnisse im Kalender haben S/U/N; der Kontostand ist bei gesperrten Finanzen kein Knopf; der Sperrtext hat einen Hinweis; der Lizenz-Knopf ist 24 px hoch. Tests: `layout` (TSG, mit Lernstufen, 1100 px), `ansichten-rauch`, `europapokal`, `wege` grün, Gegenprobe auf 061ffb8 rot. `ui-zwei-saisons` und `ui-bedienung` hier nicht gelaufen. Details in `konzepte/_konsistenzpruefung.md` (KU). Nebenfund KU8: Spielplan und Statistik rollten später in der Saison als ganze Seite, behoben. Layout am Tag 70 bei 1280 und 1100 px ohne Fund, `statistik` grün.
  - **UX5: Durchgang ohne Menschen (18.12.):** Ein Prüfer ohne Vorwissen ging die K40-Aufgaben auf Fotos und im Code durch (Nielsen-Heuristiken). Umgesetzt: Post-Zähler im Kopf stimmt schon beim Öffnen der Post, „Zurückholen“ nach „Gelesene löschen“, Kontostand im Kopf führt zu den Finanzen, Prognose heißt „Kontostand zum Saisonende“, „bezahlbar“ ohne Spieler, die ihr Verein nicht abgibt, Tausch in der Aufstellung meldet sich, „AUTO: Kaderrollen“. K40 Aufgabe 1 vorläufig ohne Lernstufen, K35b vermerkt N7. Test `ansichten-rauch` (228 grün, auf 58280e2 9 rot), dazu `transfers`, Seitentests `post`, `layout`, `wege`, `texte` grün. Breite Reihe vorher: wettbewerbe, europapokal, jugend, zweite, transfers, verträge, finanzen, sommer, leihe, Seitentests speichern, seed, mehrfach grün; kabine „Konkurrent“ und presse „Medienklima“ wie bekannt rot.
  - **UX4: Klickflächen (18.12.):** Papierkorb in der Post, AUTO-Schalter der Aufstellung, „ganze Spielerkarte“ und Häkchen-Labels mindestens 24 px. Der Seitentest `layout` prüft das für jede Ansicht und jeden Unterreiter: grün, auf 6e2b244 34 Funde. `wege`, `post` und `ansichten-rauch` grün.
  - **UX3: Status nie nur als Farbe (18.12.):** Tabellenzonen mit ▲△◆▼, Ergebnisse mit S/U/N, falsche Position auch auf dem Feld mit ! oder ✕, Gehaltsrahmen mit Zeichen, Vorstand im Kopf mit Wort und denselben Grenzen wie die Büro-Kachel. Dazu Umschalter als Segmentleiste, Live-Wechsel mit „Abbrechen“ links, Reglerwerte in Nunito, Linkfarbe, Kaderliste nicht mehr zu breit. Details in `konzepte/_usability.md` (UX3). Grün: `ansichten-rauch` (225, auf 7c0496b 22 rot), Seitentests `layout`, `wege`, `texte`, dazu `statistik`, `fans`, `live`, `taktik`.
  - **UX2: Unterreiter (18.12.):** Post (Nachrichten | Zu erledigen), Nachwuchs (Jugend | Zweite Mannschaft | Talente bis 21) und Pokal (DFB-Pokal | Europapokal) zeigen ein Thema je Teil. Gemessen mit der neuen Probe `seitenkontext.js` und Fotos, Ergebnis in `konzepte/_usability.md` (UX2). Grün: `ansichten-rauch` (222), Seitentests `post`, `wege`, `layout`, `texte`, dazu `europapokal`, `jugend`, `zweite`.
  - **Prüfung KT (17.12.):** Meister und Pokalsieger mit Artikel und richtiger Verbform („Würzburger Kickers gewinnen den DFB-Pokal“). Die Prüfung von cd536a1 ergab nichts. Grün: `wettbewerbe`, `statistik`, `texte`.
  - **Prüfung KS: letzte Lücken bei abgestellten Profis (17.12.):**
    - In die Zweite nur mit mehr als einem Jahr Vertrag. Die Karte sagt, wann der Profi zurückkommt.
    - Neue Vereinslose und spätere Aufrücker aus der Zweiten starten mit frischen Saisonwerten.
    - Grün: `zweite` (33), `leihe`, `jobwechsel`, `jugend`, `vertraege`. Gegenprobe auf ba60ad5 rot.
  - **Prüfung KR: Nachprüfung der abgestellten Profis (17.12.):**
    - Die Leih-Sperre steht jetzt in der Leihsuche (sie war im Sternkauf gelandet).
    - Die Ligaklausel kürzt abgestellten Profis nicht mehr das Gehalt.
    - Abgestellte Profis kommen zu Beginn ihres letzten Vertragsjahres zurück, damit du verlängern kannst. Läuft der Vertrag aus, werden sie vereinslos statt zu verschwinden.
    - Kleinigkeiten: Automatik ohne Leihspieler, Saisonwerte, Eigenschaften bleiben bekannt, kein Verkaufswert.
    - Grün: `zweite` (33), `leihe`, `vertraege`, `jugend`, `transfers`. Gegenprobe auf 034b37f rot. Fuzz-Lauf mit vier Vereinen bis 2031 und Spielerproben: keine Fehler.
  - **Prüfung KQ: Spieler an genau einem Ort (17.12.):**
    - Abgestellte Profis in der Zweiten verschwinden nicht mehr, wenn die Zweite absteigt. Sie bekommen beim Aufstieg keinen fremden Vertrag und lassen sich nicht als Amateure verkaufen.
    - Endet ihr Vertrag oder werden sie zu alt, kommen sie vorher zurück. „Voll“ wird vor allem anderen geprüft. Tribüne und feste Bank fallen weg.
    - Lizenzauflage beim Jobwechsel nach Datum statt Phase. Keine Leihen an die eigene Zweite.
    - Neue Probe im Spiel: jeder Spieler an genau einem Ort, PIX stimmt. Drei Vereine über zwei Saisons ohne Befund.
    - Grün: `zweite` (32), `jobwechsel` (11), `leihe`, `jugend`, `finanzen`, `sommer`, `transfers`, `transfers-plausibel`, dazu 33 weitere Tests. Gegenprobe auf 81d8c96: alle neuen Prüfungen rot.
  - **Prüfung KP: Saisonwechsel (17.12.):**
    - Eine Lizenzauflage ist nach dem 31. Mai erledigt und wandert bei einem Jobwechsel im Juni nicht mehr mit (Fehler aus KO2).
    - Kampagnen heben die Anhänger nicht über 1,4 je Platz. Ein Rückkehrer ist nicht mehr still unverkäuflich.
    - Spielstand über vier Saisons gemessen: 1,9 Mio → 3,2 Mio Zeichen, ab der dritten Saison fast kein Zuwachs.
    - Grün: `jobwechsel` (10), `marketing` (12), `finanzen`, `taktik`, `transfers`, `leihe`, `abwerben`. Gegenprobe auf 2af3078: beide neuen Prüfungen rot.
    - Alte Spielstände (485d100, 63c8fff) laden ohne Fehler. Fuzz-Lauf mit vier Vereinen bis 2032: keine Fehler.
  - **Prüfung KO: Geld an den Büchern vorbei (17.12.):**
    - Was am 1. Juli bucht (Kaufoption, Ausbildungsentschädigung, Weiterverkauf), steht jetzt in der neuen Saison, statt zu verschwinden. Die Monatsliste der Finanzen beginnt jede Saison neu.
    - Offene Lizenzauflagen wandern beim Jobwechsel richtig mit.
    - Neues Werkzeug `kasse.pl`: Kasse gegen Buchungen nach jedem Schritt. Drei Vereine über 1,3 Saisons: keine Abweichung.
    - Grün: `finanzen` (neu: Saisonwechsel), `jobwechsel` (neu: Lizenzauflage), `leihe`, `jugend`, `zweite`, `sommer`, `vertraege`, `transfers`, Seitentests `seed` und `speichern`. Rot nur der bekannte Fehlalarm (karriere „Nebenquest“).
    - Gegenprobe auf c9d3011: beide neuen Prüfungen rot. Probe im Spiel: die Kaufoption steht jetzt in der neuen Saison.
  - **Prüfung KN: Jobwechsel (16.12.):**
    - Beim Vereinswechsel bleibt beim alten Verein, was ihm gehört: Profis aus der Zweiten gehen zurück statt zu verschwinden, die Transfersperre bleibt dort. Weiterverkaufsanteile der Jugend und offene Presse-Aussagen verfallen.
    - Leihen an den neuen Verein werden zu normalen Leihen: keine stille Kaufoption, volles Gehalt.
    - Die Transfersperre des neuen Vereins gilt für dich. Der alte Verein bekommt einen frischen Vorstand. Fangespräch, Sponsorentag und Verlegung sind frei.
    - Neu: `tests/jobwechsel.js` (8, grün; Gegenprobe auf 0c77ddf: 8 rot).
    - Grün: `vorstand`, `finanzen`, `leihe`, `zweite`, `transfers`, `jugend`, `fans`. Rot nur die bekannten Fehlalarme (trainerpool „Gleicher Seed“, presse „Medienklima“).
    - Probe im Spiel (Wechsel an Tag 120, 60 Tage weiter): keine Fehler.
  - **KM: Co-Trainerin (16.12., vorläufig entschieden):**
    - „Der Co-Trainer“ bleibt als Rolle (AUTO, Halbzeitansprache, Tipps). Ein Verein kann zwei haben.
    - Wo eine bestimmte Person gemeint ist, zählt ihr Geschlecht: „wird Cheftrainerin“, „Nachfolgerin“.
    - Grün: `karten` (neu: Co-Trainerin wird Cheftrainerin), `trainerpool` (rot nur der bekannte Fehlalarm „Gleicher Seed“). Gegenprobe auf 105f3b4: rot.
  - **Prüfung KL: Frauen im Stab und als Trainerin (16.12.):**
    - Stab-Karten nennen Mitarbeiterinnen mit „sie“ und „ihr“ (neuer Platzhalter `{mw:er|sie}`). Dazu Scoutin („ihr Ruf“), „Trainerin der Saison“ auf der Ehrungen-Seite, Jobkarten für eine Spielerin, Computer-Trainerinnen vor dem Spiel.
    - Verhandlungstitel mit Artikel. `{g:für}` und `{verein:für}` funktionieren (Umlaut).
    - Grün (`testreihe.pl`):
      - `presse` (neu: Stab-Karten, „für“ als Fall), `karten`, `statistik`, `stab`, `scouting` (jetzt nach Geschlecht), `leihe`, `fans`, `ansichten-rauch`.
      - Seitentests `texte`, `verhandlung`.
      - Rot nur die bekannten Fehlalarme bei mehreren Welten (presse „Medienklima“, karriere „Nebenquest“).
    - Gegenprobe auf a784c14: alle drei neuen Prüfungen rot.
    - `artikelsweep.pl` meldet jetzt auch Textreste, kann mit Spielerin und Lernstufen spielen und nimmt nach einer Entlassung einen neuen Job. Fünf Vereine sauber.
  - **Prüfung KK: Vereinsnamen mit Artikel im ganzen Spiel (16.12.):**
    - Rund 60 Texte nennen Vereine jetzt mit Artikel: Spielplan und Kalender („beim FC Schalke 04“), Vorschau vor dem Spiel, Verhandlungen, Angebote, Leihe, Abwerben, Testspiele, KI-Vereine, Relegation, Fanstimmen. Neu: `mitVerein('für', …)` und `{g:Fall}` in den Fanstimmen.
    - Die Werbe-Erinnerung sagt bei einer Verlängerung des Stadionnamens, dass der Vorstand sie unterschreibt.
    - Neues Werkzeug `artikelsweep.pl`: spielt eine Saison, sammelt alle Texte und meldet Vereinsnamen ohne Artikel. Neuer Code: nur die Pokal-Schlagzeile, alter Code: 47 Muster.
    - Grün (`testreihe.pl`):
      - `presse` (neu: Fanstimmen und „für“), `erinnerungen` (neu: Verlängerung), `transfers`, `leihe`, `abwerben`, `testspiele`, `fans`, `zweite`, `taktik`, `scouting`, `stadion`, `finanzen`, `wettbewerbe`, `karten`, `ansichten-rauch`.
      - Seitentests `texte`, `verhandlung`, `spielerfenster`, `post`.
      - Rot nur die bekannten Fehlalarme bei mehreren Welten (presse „Medienklima“, werbung zwei).
    - Gegenprobe auf einer Kopie von 485d100: beide neuen Prüfungen rot.
    - `ui-verhandlung` braucht Playwright: hier nicht gelaufen.
  - **Prüfung KJ: alte Spielstände (16.12.):**
    - Spielstände vom 26.11., 5.12. und 10.12. laden im heutigen Code ohne Fehler und laufen über den Saisonwechsel. Geprüft im Spiel mit dem neuen Werkzeug `altstand.pl` und im Code durch den Prüf-Agenten.
    - Die Werbe-Erinnerung nennt jetzt die offenen Flächen und sagt beim Stadionnamen, dass ohne Wahl der Traditionsname bleibt.
    - Grün (`testreihe.pl`):
      - `erinnerungen` (8, neu: Werbeflächen), `werbung` (rot nur die zwei bekannten Fehlalarme bei mehreren Welten), `ansichten-rauch`, `texte`.
    - Gegenprobe auf einer Kopie von d262c8a: `erinnerungen` bricht ab („F.werbungErinnerText is not a function“).
  - **Prüfung KI: Hinweise und gesperrte Seiten (15.12.):**
    - Erinnerungen, Post und Hinweise schicken nicht mehr auf Seiten, die mit Lernstufen gesperrt sind (Transfers, Sponsoren, Statistik). Wo der Verein übernimmt, sagen sie das.
    - „Zu den Testspielen“ öffnet den richtigen Reiter.
    - Die Karte „Neue Lizenz“ nennt die Seiten, die neu aufgehen.
    - Zwei Tests vom 14.12. hätten in Node abgebrochen. Die Testhülle verhält sich jetzt wie Node.
    - Alle 58 Node-Tests einmal in der strengeren Hülle gelaufen. Keine weitere Meldung „Testzugriff“.
    - Rot wurden zwei Tests, die noch die alten Texte erwarteten:
      - `erinnerungen`: „dazu 1 leicht verletzte“.
      - `scouting`: Teilung an „Es fehlen“, bei einem Fehlenden heißt es jetzt „Es fehlt“.
      - Beide sind angepasst und grün.
    - `schwierigkeit` ist mit 13 roten Prüfungen auch auf 6dd3b68 und mit der alten Hülle rot. Das ist ein bekannter Fehlalarm bei mehreren Welten: Die Stufe einer früheren Welt bleibt in den gemeinsamen Regeln. Hier nicht in Node gelaufen.
    - Grün:
      - `presse`, `ansichten-rauch`, `karten`, `statistik`, `testspiele`, `vorbereitung`, `erinnerungen`, `scouting`, `beste-elf`, `transfers-plausibel`, `vertraege`, `texte`, `spielerfenster`.
      - Rot nur die bekannten Fehlalarme in `presse` und `werbung`.
    - Im Spiel mit der Teamleiter-Lizenz geprüft:
      - Toasts der gesperrten Kacheln: „Bis dahin übernimmt der Verein: Werbeverträge, Marketing.“
      - Kein „Vergleichen“.
      - Post ohne Weg zur gesperrten Seite.
      - Lizenzkarte mit „Neu offen: Statistik, Finanzen, Europapokal“.
  - **Prüfung KH: Einzahl und Mehrzahl (15.12.):**
    - Rund 20 Texte zählen jetzt richtig: „1 fällt aus“, „Fehlt: Müller – wird automatisch ersetzt“, „einen weiteren Platz“, „+1 Prozentpunkt“, „ein Neuer aus der Region“.
    - Gesperrte Kacheln nennen genau, was bis dahin automatisch läuft.
    - Der Rauchtest meldet künftig jede Mehrzahl nach „1“.
    - Grün (`testreihe.pl`):
      - Node-Tests `presse` (26, rot nur „Medienklima“), `ansichten-rauch`, `vertraege`, `zweite`, `fans`.
      - Seitenmodule `texte`, `spielerfenster`.
    - Gegenprobe im Spiel mit genau einem Verletzten:
      - Auf einer Kopie von 6dd3b68 meldet die neue Prüfung im Rauchtest „1 fallen aus“.
      - Auf dem neuen Stand steht „1 fällt aus“, und die Prüfung bleibt still.
    - Die Testhülle in Edge findet `F.pkOffen` auch so. Den Abbruch in Node (KH1) kann sie nicht zeigen, er bleibt für die CI („hier nicht gelaufen“).
  - **Prüfung KG: weibliche Formen und Nacharbeit zu KF (15.12.):**
    - Wer als Frau spielt, liest jetzt „Danke, Trainerin“, „Trainerin der Saison“, „neue Trainerin“, „Ohne die Chefin“ und „Die Trainerin hat unser volles Vertrauen“.
    - Neu ist der Platzhalter `{w:männlich|weiblich}` für Karten- und Pressetexte.
    - Der Namenswürfel schlägt nach der Wahl „Frau“ Frauennamen vor.
    - Die Schlagzeile zur Provokation ist ohne Gegner jetzt vollständig.
    - Grün (`testreihe.pl`):
      - Node-Tests `presse` (26), `karten`, `statistik`, `ansichten-rauch`, dazu `kabine` und `karriere`. Rot nur die bekannten Mehr-Welten-Fehlalarme („Medienklima“, „Konkurrent“, „Nebenquest“).
      - Seitenmodule `texte`, `spielerfenster`.
    - Gegenprobe auf einer Kopie von cfb83c3 mit dem neuen Test: `presse` rot („X stichelt gegen “, keine weiblichen Formen).
    - Im Spiel geprüft: Der Namenswürfel gibt nach „Frau“ nur Frauennamen.
  - **Prüfung KF: Nacharbeit zu KE (15.12.):**
    - Fehler aus KE behoben: Bei Pressekonferenzen ohne Gegner konnte „{gegner:Nom} redet viel“ als Antwort erscheinen.
    - Die verlorenen Änderungen an der Statistik sind nachgeholt.
    - Kacheln nennen, wer bis zur Lizenz übernimmt.
    - Weitere Vereinsnamen mit Artikel.
    - Grün (`testreihe.pl`):
      - Node-Tests `presse` (23, rot nur der bekannte Mehr-Welten-Fehlalarm „Medienklima“), `karten`, `statistik`, `leihe`, `medizin`, `finanzen`, `geruechte`, `ansichten-rauch`.
      - Seitenmodule `texte`, `spielerfenster`.
    - Gegenprobe auf einer Kopie von a1094a0 mit dem neuen Test: `presse` rot („{gegner:Nom} redet viel.“).
    - Im Spiel geprüft: Die gesperrten Kacheln mit Lernstufen nennen den Verein oder den Co-Trainer, ohne Automatik niemanden.
  - **Prüfung KE: Vereinsnamen mit Artikel, Einzahl und Mehrzahl (15.12.):**
    - Ereigniskarten, Pressekonferenzen, Schlagzeilen, Gerüchte und etwa 30 Meldungen setzen Vereinsnamen jetzt mit Artikel ein, zum Beispiel „vom FC Schalke 04“, „bei der TSG Hoffenheim“, „den Halleschen FC“.
    - Dazu einige Zählfehler („1 Paraden“, „1 eigene Wappen“, „10 VIP-Logen wird“).
    - Fuzz fz12 bis 2030 (Leverkusen, Köln, Fürth, Havelse) ohne Fehler.
    - Die Läufe dauerten zuletzt etwa 60 % länger. Ein Vergleich mit dem alten Stand 5472b12 unter gleicher Last (574 s gegen 585 s) zeigt: Das liegt an der Maschine, nicht am Code.
    - Grün (`testreihe.pl`):
      - Node-Tests `karten` (74), `geruechte`, `transfers`, `statistik`, `stadion`, `medizin`, `leihe`, `spielwelt-karten`, `ansichten-rauch`.
      - `presse` 21 grün, darunter die neue Prüfung. Rot bleibt nur „Medienklima“, der bekannte Mehr-Welten-Fehlalarm der Hülle, auch auf dem alten Stand.
      - Seitenmodule `texte`, `spielerfenster`, `verhandlung`.
    - Gegenprobe auf einer Kopie von ed4e3a0 mit dem neuen Test: `presse` bricht ab (`platzhalter` fehlt).
    - Außerdem setzte ein Lauf in Edge alle 135 Texte mit fünf schwierigen Namen ein, ohne Auffälligkeiten.
  - **Prüfung KD: Nacharbeit zu KC (15.12.):**
    - Schlösser und gesperrte Kacheln sagen „frei ab der …“ statt „kommt mit der …“. Das passt auch zu Namen in der Mehrzahl, etwa „Transfers“.
    - Die Weiterverkaufsbeteiligung geht an den abgebenden Verein.
    - „Prämien und Klauseln“ ist wieder breit.
    - Der Rauchtest prüft die neuen Wege jetzt auch in Node (B-Lizenz mit Automatik).
    - Fuzz fz11 bis 2030 (Frankfurt, Schalke, Darmstadt, Ingolstadt) ohne Fehler und ohne Seitenfehler.
    - Grün (`testreihe.pl`):
      - `ansichten-rauch` (201 Prüfungen), `spielerfenster-seite` mit Freiburg und Bayern, `texte`, `layout`, `verhandlung`.
      - Node-Tests `vertraege`, `leihe`.
    - Gegenprobe auf einer Kopie von c436641 mit den neuen Tests: `ansichten-rauch` rot (Schloss-Satz in der Mehrzahl).
    - Der neue Block im Rauchtest steht am Ende: In der Edge-Hülle teilen sich die Welten den Zustand. Steht er davor, schlagen die Schloss-Prüfungen der Kreisliga-Welt an.
    - Hier nicht gelaufen: `tests/lizenz.js` (Node mit `require`) und `tests/ui-lernstufen.js` (Playwright). Sie erwarten nur „C-Lizenz“ und „frei ab der …“, beides bleibt.
  - **Prüfung KC: Nacharbeit zu KB (15.12.):**
    - Das Spielerfenster rollt auch mit A-Lizenz und Automatik nicht mehr: höchstens 820 px statt bis 929 px.
    - Der Automatik-Hinweis hat an engen Stellen eine Kurzform mit ⓘ. Im Angebot steht er in der Titelzeile.
    - Lange Vereinsnamen machen das Angebot nicht mehr zu hoch, gesperrte Prämien zeigen ein Schloss statt einer Zeile.
    - Eine leere Sommerwahl aus älteren Ständen wird beim Laden gelöscht.
    - Der Rauchtest öffnet jetzt auch Spielerfenster (fremd, mit Prämien, vereinslos, eigen) und meldet Code-Kommentare, die als Text im HTML landen. Mir war das beim Umbau selbst passiert: ein `/* … */` hinter dem `}` einer Vorlage stand als leere Zeile im Fenster. Eine Suche über alle Reiter und Spielerfenster fand sonst keinen.
    - Zwei Fuzz-Läufe bis 2030, je vier Vereine, ohne Fehler und ohne Seitenfehler: Vereine 3, 11, 22 und 40 mit Auftakt-Versatz 3 (fz9); Dortmund, Mainz, Bielefeld und Verl (fz10).
    - Grün (`testreihe.pl`):
      - `spielerfenster-seite` mit Freiburg und Bayern: drei Spieler mit langen Vereinsnamen, ohne Lizenz, B- und A-Lizenz, Prämien zu und offen, jeder Teil der Akte, höchstens 820 px.
      - `verhandlung`, `layout`.
      - Node-Tests `ansichten-rauch` (200 Prüfungen), `vertraege`, `sommer`, `leihe`, `transfers`, `vorbereitung`.
    - Gegenproben:
      - Stand 5472b12 mit den neuen Tests: Spielerfenster rot (bis 951 px), `sommer` rot (KC3).
      - Eingebauter Kommentar in einer Vorlage: `ansichten-rauch` rot.
    - Hier nicht gelaufen: `tests/lizenz.js` (braucht `require`, läuft nur in Node). Er liest die Bereiche aus `lzHinweis(...)`, die Kurzform ändert daran nichts.
  - **Prüfung KB: Nacharbeit zu KA (15.12.):**
    - Fremde Spieler in einer Leihe haben wieder ihre Handlung.
    - Die Karte „Ausleihen“ unter der Akte ist kompakter, mit Lizenzhinweis höchstens 829 px.
    - „Selbst machen“ ohne frühere Wahl lässt den Punkt in der Vorbereitung offen.
    - `tests/spielstand.js`: Der wartende gepackte Speicherauftrag wird sofort ausgeführt (mit Fenster wartet `save()` 1,5 s). In der Edge-Hülle 18 von 18 grün, der alte Fehlalarm ist weg.
    - Mit Prämien gelten auch für Vorvertrag und vereinbarte Ablöse drei Spalten: 793 und 778 px. Gestapelt waren es bis 854 px.
    - Grün (`testreihe.pl`):
      - `spielerfenster-seite` mit Freiburg und Bayern, `verhandlung`, `layout`, `gesichter`.
      - Node-Tests `sommer` (19), `leihe`, `ansichten-rauch`, `vertraege`, `erinnerungen`, `spielstand` (18).
    - Gegenprobe auf einer Kopie von 1b20239 mit den neuen Tests: Spielerfenster rot (Leihe ohne Handlung, Vorvertrag nicht nebeneinander, vereinbarte Ablöse 834 px), `sommer` rot (KB2).
  - **Prüfung KA: Nacharbeit zu JZ (15.12.):**
    - Kürzerer Hinweis bei geschlossenem Transferfenster: 811 statt 839 px mit Prämien.
    - „Ausleihen“ beim fremden Spieler steht links unter der Akte: 792 statt bis zu 952 px.
    - „Selbst machen“ und „Alles selbst“ lassen die alte Sommerwahl fallen.
    - Vorvertrag mit kurzem Text quer über dem Angebot.
    - Testzustand kommt auch nach einem Fehler zurück.
    - Grün (`testreihe.pl`, je Test höchstens 686 MB Renderer):
      - `spielerfenster-seite` mit Freiburg und Bayern, `verhandlung`, `gesichter`, `layout`, `wege`, `texte`, `seed`.
      - Node-Tests `leihe`, `ansichten-rauch`, `sommer` (19), `vertraege`, `training`, `erinnerungen`.
    - Gegenprobe auf einer Kopie von 7bcea47 mit den neuen Tests (KA4 dazu ohne `delete s.urlaub`): 8 Funde je Verein im Spielerfenster, `sommer` rot.
    - `tests/lizenz.js` liest Dateien und läuft in der Edge-Hülle nicht, hier nicht gelaufen. `darf(` steht weiter in jeder Aktion.
  - **Prüfung JZ: Prämien als eigene Spalte, Sommerwahl nach der Automatik (15.12.):**
    - Angebot im Spielerfenster: Ablöse, Vertrag, Prämien und Abschluss sind eigene Blöcke. Mit Prämien hat der fremde Spieler drei Spalten (801 px statt rund 1080). Der vereinslose Spieler hat immer zwei.
    - Mit Automatik gilt beim ersten Klick, was die Sommerkarte zeigte. Hinweise zur Ablöse bleiben links.
    - Grün:
      - `tests/spielerfenster-seite.js` mit Freiburg und Bayern. Neu: Prämien offen, vereinsloser Spieler, Leistungstabelle ganz, geschlossenes Fenster sichtbar, Hinweis „unverkäuflich“ nicht am Vertrag.
      - `tests/sommer.js` mit 19 Prüfungen.
      - Weitere Tests: `vertraege`, `training`, `ansichten-rauch`, `verhandlung`, `gesichter`, `layout`.
    - Gegenprobe auf 5bdc035: Die neuen Prüfungen in beiden Tests sind rot (Spielerfenster: 7 Funde, alter Stand 1118 px mit Prämien).
    - Nachgeholt (der erste Lauf war wegen Speichermangel abgebrochen worden): `seed`, `saison-weiter`, `texte`, `wege`, `speichern` und `spielstaende` grün, `ansichten-rauch` grün. `spielstand` hat eine rote Prüfung („Gepackt weiter speichern …“), auch mit dem echten localStorage, wie vorher.
    - Ursache des Speichermangels: Tests, die viele Tage ohne Pause durchspielen und dabei jeden Tag speichern (rund 1,9 Mio. Zeichen), ließen den Renderer bis zum Ende der Schleife jeden alten Wert behalten. Bei `seed` waren das 6,9 GB, JavaScript selbst brauchte nur rund 170 MB. Im Spiel kommt das nicht vor: Jeder Klick ist ein eigener Schritt, und die Windows-App speichert in eine Datei.
    - Abhilfe in den Werkzeugen (flutlicht-tools, nicht im Repo):
      - `jslauf.pl` gibt der Testseite einen localStorage im Speicher der Seite. Er beginnt leer wie in Playwright und hat die gemessene Grenze von Edge (5 242 880 Zeichen). `seed` braucht jetzt höchstens 569 MB, kein Test mehr als 621 MB.
      - `testreihe.pl` führt Tests einzeln aus und sichert jedes Ergebnis sofort. Nach einem Abbruch macht derselbe Aufruf weiter. Vor jedem Test prüft es den freien Speicher.
  - **Prüfung JY: Nacharbeit zu Spielerfenster und JX (15.12.):**
    - `openP(id, teil)`, Angebot in zwei Blöcken, feste Spalten in der Handlung. Die Sperre liest den Auftakt vor `darf()`. Tagestext und Trainingskopf zeigen den Laufplan.
    - Grün: `tests/spielerfenster-seite.js` mit Freiburg und Bayern (neu: Teil beim Öffnen, Rückweg aus dem Gespräch, Ablöse links, Vertrag rechts). `tests/sommer.js` mit 19 Prüfungen, die zu JY4 auf dem alten Stand rot.
    - Breite Runde (39 Node-Tests in Edge): grün bis auf `spielstand` (bekannt), `presse`, `kabine` und `karriere` (je eine Prüfung). Diese vier sind auf dem Stand a6f451c von heute Morgen genauso rot. Es sind Prüfungen über mehrere Welten, die die Edge-Hülle nicht trennt.
    - Nicht lauffähig in der Hülle: `code`, `pruefungen`, `vor-tag-ende`, `gegnerinfo` (lesen Dateien), außerdem die Playwright-Tests.
    - Fuzz fehlerfrei: Leipzig, Hannover, Essen und Havelse bis 2030.
  - **Prüfung JX: Nacharbeit zu JW (15.12.):**
    - Neu: `ligenFolge(sm)` mit `sm.bleibt`, `sm.zweiteRunter` und `sm.naechste`, dazu `abgestiegen(sm,id)` für alle Leser, und `auftaktSperre(vorher,satz)`. Die Sperre gilt nur noch, wenn eine Änderung den Auftakt später legt, auch für die Automatik.
    - `tests/sommer.js`: 18 grüne Prüfungen. Die zu JX1 und JX3 ist auf dem alten Stand von `aktionen.js` und `lizenz.js` rot.
    - JX4 und JX8 bleiben bewusst offen (Tabelle in `konzepte/_konsistenzpruefung.md`).
  - **Spielerfenster ohne Scrollen (Test 6 N179, W5k7 Rest, 15.12.):**
    - Links eine Akte mit Untermenü, rechts Angebot oder Vertrag, das Angebot in zwei Spalten. Fremder Spieler 799 statt 1294 px hoch, eigene höchstens 843 px (1280 × 860).
    - Neuer Seitentest `tests/spielerfenster-seite.js` (Freiburg und Bayern grün, alter Stand 11 Funde).
    - Grün: `ansichten-rauch` (188 Prüfungen), Seitentests `verhandlung`, `gesichter`, `seed` und `layout`.
    - Der Gesichter-Test fand einen Folgefehler, jetzt behoben: Der Vertrag nach der Einigung rollte den Kopf aus dem Bild. Jetzt wird nur so weit wie nötig gerollt.
    - Hier nicht gelaufen: `tests/ui-zwei-saisons.js`. Er wählt jetzt vor Stimmung und Scouting den Teil der Akte.
  - **Prüfung JW: Gesamtprüfung von Sommerurlaub und Trainingsauftakt (15.12.):**
    - Die Prüfung fand zwei ältere Fehler: JW2 (Zweitmannschaft rutscht ohne Entlassung in die Regionalliga) und JW1 (Relegationsteilnehmer vorher im Urlaub). Dazu kleinere.
    - JW1 bis JW6, JW8 und JW9 sind behoben, JW7 bleibt bewusst offen (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - `tests/sommer.js` hat 16 grüne Prüfungen. Die zu JW1 und JW3 sind rot, wenn `spieler.js` und `aktionen.js` auf dem alten Stand sind. Der Probelauf zu JW2 ist gegen das echte `zweiteRegeln` geprüft.
    - Grün: `testspiele` (21), `training` (21), `vorbereitung` (7), `wettbewerbe` (23), `erinnerungen` (7), `vorstand` (33), `transfers` (39), `ansichten-rauch` (188 Prüfungen), Seitentests `saison-weiter`, `speichern` und `seed`.
    - Fuzz vorher, jeweils fehlerfrei: Essen, Ingolstadt, Stuttgart II und Havelse bis 2029; Dortmund, Leverkusen, Leipzig und Stuttgart bis 2030.
  - **JS8 nachgezogen (15.12.):** Die Erinnerung „zu wenige Spieler“ nennt fit spritzbare Spieler jetzt auch, wenn du selbst über die Medizin entscheidest. Mit Arzt-Automatik zählt sie nur Stammkräfte.
    - Fuzz: St. Pauli und Bayern je acht Saisons bis 2034 (Versatz 31000, 33000) fehlerfrei, darunter 9 und 6 Jobwechsel.
    - `erinnerungen` 7 grün; die neue Prüfung ist auf dem alten Stand rot.
  - **Prüfung JV: Umstellung nur für alte Stände (Marke `S.auftaktNeu`) (15.12. früh):**
    - JV1 bis JV6 sind behoben (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - `tests/sommer.js` hat 12 grüne Prüfungen. Die beiden neuen sind rot, wenn die Marke nicht beachtet wird oder `sommerTag` das Urlaubsende nicht merkt.
    - Grün: `welt` (57); `spielstand` 17 grün, 1 rot (bekannte Grenze der Hülle beim gepackten Speichern); Seitentests `saison-weiter`, `speichern` und `seed`.
    - Fuzz Schalke, Paderborn, Kaiserslautern über fünf Saisons bis 2031 (Versatz 27000, mit Sommerplan) fehlerfrei auf dem Stand JU.
    - Bildschirmfotos der Sommerkarte bei 1024×576: im Training passen zwei Knöpfe je Zeile, in der Saisonbilanz alle sechs in eine Zeile. Die Daten beziehen sich auf die nächste Saison.
  - **Prüfung JU: alte Spielstände beim Laden umstellen, Urlaubsende absolut (14.12. nachts):**
    - JU1 bis JU6 sind behoben, JU7 bleibt bewusst offen (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - Neu: `auftaktUmstellen()` auf den drei Ladewegen, `t.urlaubEnde` und `urlaubEndeTag(t)`.
    - Neue Prüfung „Alter Stand beim Laden“ in `tests/sommer.js`: rot, wenn die Umstellung abgeschaltet ist.
    - Ein Rückschritt ist vor dem Commit aufgefallen und wurde zurückgenommen: Die Regel „Auftakt nach dem Termin kommt morgen“ (JU7) machte `testspiele` und `erinnerungen` rot.
    - Der breite Durchlauf fand dazu einen Rückschritt aus JS: In `taeglichLauf` stand ein Kommentar zwischen `finanzenTag(d);` und `tvRatenTag(d)`, `tests/finanzen.js` prüft diese Reihenfolge im Quelltext (behoben in 38be7c0).
    - Grün in der Hülle: `sommer` (11), `testspiele` (21), `erinnerungen` (6), `training` (21), `vorbereitung` (7), `ansichten-rauch` (188 Prüfungen).
    - Ebenfalls grün im breiten Durchlauf: `berater`, `beziehungen`, `disziplin`, `europapokal`, `fans`, `finanzen` (29), `geruechte`, `jugend`, `karriereende`, `leihe`, `marketing`, `medizin`, `scouting`, `stab`, `stadion`, `statistik`, `transfers` (39), `vertraege`, `vorstand` (33), `wechselliste`, `welt` (57), `zweite` (30), `live` (16).
    - Seitentests `saison-weiter`, `speichern` und `seed` grün.
    - Fuzz Freiburg, Wolfsburg, Cottbus, Düsseldorf bis 2030 (Versatz 21000, mit Sommerplan) fehlerfrei auf dem Stand JT.
  - **Prüfung JT: Trainingsauftakt einmal je Saison, Anzeigen am tatsächlichen Tag (14.12. nachts):**
    - JT1 bis JT7 sind behoben (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - Neue Hilfsfunktion `auftaktIst(t)`, Knöpfe der Sommerkarte mit Datum.
    - Neue Prüfung in `tests/sommer.js`: Der Urlaub läuft über den Termin, danach wird der Auftakt verlegt. Neu: Auftakt an Tag 3, Leistungstest an Tag 4. Mit dem alten `ablauf.js`: Auftakt an Tag 3 und 11, Leistungstest an Tag 2, 4 und 12.
    - Grün in der Hülle: `sommer` (9), `abwerben` (10), `karten` (74), `lizenz-ehrlich` (2), `spielermodell` (33), `testspiele` (21), `training` (21), `verletzt-auftakt` (2), `wettbewerbe` (23), `vorbereitung` (7), `ansichten-rauch` (188 Prüfungen).
    - Grün als Seitentests: `saison-weiter`, `speichern` und `seed`.
    - `lizenz` liest Dateien mit `require` und läuft in der Hülle nicht; `js/aktionen.js` ist unverändert.
    - Fuzz Elversberg, Paderborn, St. Pauli, Kaiserslautern bis 2030 (Versatz 3000, mit Sommerplan) fehlerfrei, noch auf dem Stand vor JT.
  - **Prüfung JS: der erste Tag jeder Saison und der Trainingsauftakt (14.12. abends):**
    - JS1 (hoch, älter): „Trainingsauftakt eine Woche früher“ kam in fast keiner Saison. Danach lief bis zu acht Wochen kein Training.
    - JS2 bis JS7 und JS9 sind behoben, JS8 bleibt bewusst offen (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - Der 1. Juli bekommt jetzt seine Tagesroutine.
    - `tests/seed-seite.js` fand einen Rückschritt im ersten Versuch zu JS6, der vor dem Commit behoben wurde.
    - Grün in der Hülle: `sommer` (8, die zwei neuen Prüfungen auf dem alten Stand rot), `erinnerungen` (6), `vorbereitung` (7), `testspiele` (21), `training` (21), `wettbewerbe` (23).
    - Grün als Seitentests: `saison-weiter`, `speichern` und `seed`.
    - `tests/fuzz-karrieren.js`: Der Bot wählt jetzt auch Urlaubswochen und Trainingsauftakt. Neue Prüfung je Halt: Nach dem Auftakt und vor der Schlussphase hat kein aktiver Verein mehr „Urlaub fertig“.
    - Lauf Bayern, Freiburg, Schalke bis 2029: neuer Stand fehlerfrei, alter Stand meldet bei Bayern und Schalke „kein Trainingsauftakt in 2027“. Wolfsburg, Hertha, Osnabrück über fünf Saisons ebenfalls fehlerfrei.
  - **Prüfung JR und lange Fuzz-Karrieren (14.12. abends):**
    - JR1 (mittel, Rückschritt durch JQ6), JR2, JR4 und JR5 sind behoben, JR3 und JR6 bleiben bewusst offen.
    - `flutlicht-tools/fuzzbau.pl` hat ein viertes Argument für die Endsaison bekommen.
    - Drei Vereine liefen über fünf Saisons (2026 bis 2031, Versatz 9000). Ein Befund kam bei Freiburg, Seed 10006: Nach dem Saisonwechsel 2031 lag ein abgelaufenes Angebot noch vor. Ursache: Der erste Saisontag läuft ohne `taeglich`. Behoben in `newSeasonLauf`; die neue Prüfung in `tests/sommer.js` (7 grün) ist auf dem alten Stand rot.
    - Grün: `erinnerungen` (6) und die Stufen-Probe in der Hülle, `speichern`, `live`, `seed` und `spielstaende` als Seitentests.
  - **Prüfung JQ und zweiter Fuzz-Lauf (14.12. abends):**
    - JQ1 (mittel, Rückschritt durch JP2) und JQ3 bis JQ7 sind behoben, JQ2 bleibt bewusst offen (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - JQ1: Ein schon eingetragener Spieltag wird beim zweiten Anpfiff nicht mehr doppelt gerechnet. Neue Prüfung in `tests/live.js` (16 grün), die auf dem alten Stand rot ist.
    - Die Erinnerung „Zu wenige Spieler für eine Elf“ ist jetzt eine eigene, abschaltbare Art.
    - Der zweite Fuzz-Lauf mit Versatz 5000 war fehlerfrei.
    - Ebenfalls grün: `erinnerungen` (5) und `regeln-fest` in der Hülle, `live`, `saison-weiter`, `seed` und `speichern` als Seitentests.
  - **Prüfung JP, erster Fuzz-Lauf, Erinnerung bei zu kleinem Kader (14.12. abends):**
    - JP1 (mittel), JP2, JP3, JP4, JP5, JP6 und JP8 sind behoben, JP7 bleibt bewusst offen (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - JP1: Ein Spieltag, der zweimal scheitert, fällt mit Meldung aus, statt „Weiter“ zu blockieren.
    - `tests/fuzz-karrieren.js` lief zum ersten Mal, über einen Nachbau für Edge (`flutlicht-tools`-Hülle, Skript `fuzz-bau.pl` im Arbeitsordner).
      - 13 Vereine mit je zwei Saisons: keine Fehler, keine Seitenfehler, etwa 250 ms je Halt.
      - Aufgefallen: Ein Kader von 7 Spielern trat ohne Warnung in Unterzahl an. Neu ist eine Erinnerung am Spieltag bei weniger als elf einsatzfähigen Spielern (vorläufig).
    - Grün: `erinnerungen` (5) und `live` (15) in der Hülle, `seed`, `speichern`, `live` und `saison-weiter` als Seitentests.
  - **Prüfung JO und neuer Seitentest `seed-seite` (14.12. abends):**
    - JO1, JO2, JO3 und JO6 sind behoben, JO4 und JO5 bleiben bewusst offen (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - JO3 war ein echter älterer Fehler: Scheiterte die Vorbereitung eines Spieltags, fiel er still aus. Die neue Prüfung in `tests/live.js` ist grün (14) und auf dem alten Stand rot.
    - `tests/seed-seite.js` baut `tests/seed.js` (Playwright) für die Seite nach, ohne Neuladen. Fünf Läufe mit je 70 Halten:
      - neues Spiel mit gleichem Seed,
      - anderer Seed,
      - Speichern mit `loadLocal` nach Halt 33,
      - `spielstandUebernehmen` nach Halt 33.
    - In Edge grün, etwa 72 s. Auf `65b1d03` sind D und E rot (Stab-Fehler), auf `dd5359f` grün.
    - Gelaufen ohne Befund: `speichern`, `spielstaende`, `live`, `saison-weiter` (Seiten) sowie `ansichten-rauch` (188) und `stab` (11) in der Hülle.
  - **Prüfung JN und weitere Node-Tests in der Hülle (14.12. abends):**
    - JN1, JN3 und JN4 sind behoben, JN2 bleibt bewusst offen (Tabelle in `konzepte/_konsistenzpruefung.md`).
    - `liveFortsetzen` fängt Fehler jetzt selbst ab, auf allen Ladewegen.
    - Neu grün in der Hülle: `statistik` (11), `testspiele` (21), `training` (21), `verletzt-auftakt` (2), `vertraege` (27), `welt` (57), `transfers-plausibel` (7), `gesichter-bild` (11).
    - `schwierigkeit`: 22 grün, 13 rot. Alle 13 roten lesen aus `R[k]`, also aus Welten, die nicht mehr die aktuelle sind (Grenze der Hülle wie bei `karriere` und `kabine`). Eine Probe mit je einer Welt nacheinander (Seed 4711, Verein 6) ist für alle drei Stufen grün (17 von 17): Startkonto, Kreditrahmen, Saisonziel, Erinnerungen, Talentsterne und Vorstandsgrenze.
  - **Prüfung JM: Reste des alten Spiels nach Laden oder neuem Spiel (14.12. abends):** Neun Funde, alle behoben (Tabelle in `konzepte/_konsistenzpruefung.md`). Neu ist `standGewechselt()` mit dem Zähler `STAND_NR`. Die Funktion leert, was zum alten Spiel gehört: das letzte Spiel in der Tabelle, den Spielervergleich, eine halbe Auswahl in der Aufstellung und die Speicherfehler-Merker. Die Zwischenspeicher vergleichen die Nummer statt des Spielstands und halten keinen alten mehr fest. Eine Verlegung verwirft alle Zwischenspeicher am Spielplan (`planGeaendert()`). Die Hülle setzt `localStorage` jetzt per `Object.defineProperty` auf einen Ersatz je Welt. Seither ist `tests/spielstand.js` bis auf eine Prüfung grün (17). Die eine bleibt, weil `save()` im gepackten Modus im Browser gewollt 1,5 s wartet. Ebenfalls grün in der Hülle: `karten` (74, vorher 6 rot), `scouting` (19), `sommer` (6), `spielermodell` (33), `taktik` (13).
  - **Neues Spiel ohne Neuladen rechnete mit dem Stab des alten Spiels (14.12. abends):** `stabIndex` (js/stab.js) prüfte nur Länge und Version von `S.stab`, nicht ob es noch dieselbe Liste ist. Laden und „Datei laden“ verwerfen den Index seit GK10 ausdrücklich, `buildWorld` nicht. Nach „Neues Spiel“ oder „Neue Karriere“ ohne Neuladen der Seite lieferte `stabVon` deshalb den Stab des alten Spiels, im Spiel nachgestellt: derselbe Co-Trainer bei anderem Seed. Training, Ausfalltage, Bankwahl und die Stab-Ansicht rechneten bis zur ersten Änderung am Stab mit fremden Leuten. Jetzt gilt der Index nur für dieselbe Liste. Ebenso gelten die Zwischenspeicher nach Saison und Tag (`ligaWerte`, `spielAbstand`, `letzterSpieltag`, `schonFaktor`, `naechsterWb`) nur für denselben Spielstand. Neue Prüfung am Ende von `tests/stab.js`, mit dem alten Stand rot. Gefunden über `tests/zufall.js` in der Hülle: Zwei gleiche Läufe nacheinander auf einer Seite wichen ab Spiel 67 der 1. Liga voneinander ab. Eingegrenzt per Halbierung der Modulvariablen.
  - **Hülle für Node-Tests im Browser (`flutlicht-tools/nodehuelle.pl`, nicht im Repository):** Jede neue Welt beginnt jetzt wie in `tests/sim.js` frisch. Speicher und alle Modulvariablen (`let` auf oberster Ebene) gehen auf den Stand beim Laden zurück, die Regeln ebenso, ersetzte Funktionen kommen auch nach `W.ev('name=…')` zurück. Dazu kommen `F.__W`, `process.env`, jede Form von `require('./sim')` und das Testende ohne `process.exit`. Damit liefen jetzt grün: `abwerben` (10), `disziplin` (16), `europapokal` (15), `fans` (16), `geruechte` (9), `marketing` (11), `medizin` (20), `regeln-fest`, `spielwelt-karten` (4), `stadion` (11), `vorbereitung` (7), `vorstand` (33), `wettbewerbe` (23), `zweite` (30), `zufall`, `ansichten-rauch` (188). Rot nur, weil ein Test zwei Welten gleichzeitig hält (in der Hülle nicht nachbildbar): `ausland`, `trainerpool`, `werbung` (je ein bis zwei Vergleiche zweier Welten), `presse` (Verblassen auf dem `S` der ersten von vier Welten). `finanzmodell` zeigt Kalibrierungswerte (Saldo je Liga, Priorität 2). Die „kein Ergebnis“ im abgebrochenen Durchlauf lagen alle am fehlenden `process.exit`.
  - **Prüfung JL und zwei rote Node-Prüfungen geklärt (14.12. abends):** Fünf kleine Funde zu JK, alle behoben (Tabelle in `konzepte/_konsistenzpruefung.md`). Die zwei roten Prüfungen aus der Hülle, `tests/karriere.js` Nr. 2 und `tests/kabine.js` „Steht er wieder in der Startelf“, sind in einer einzelnen Welt nachgestellt und grün: Das Nebenquest-Angebot kommt (Seed 4711, „jung“), der Zufall des Spiels bleibt gleich, und der Zähler hinter dem Konkurrenten beginnt mit dem Einsatz in der Startelf neu (10 auf 0). Rot waren sie nur, weil die Hülle für jede Welt dasselbe Spiel neu baut und die Tests danach Spieler einer früheren Welt prüfen. Die Hülle kennt jetzt auch `F.__W` wie `tests/sim.js` (für `europapokal`, `finanzmodell`, `spielermodell`, `statistik`, `trainerpool`).
  - **Prüfung JK und Datenprüfung über mehrere Saisons (14.12. abends):** Fünf Funde zu JJ, alle behoben (Tabelle in `konzepte/_konsistenzpruefung.md`). Der wichtigste: Ein Fehler in einem Zusatzschritt nach dem Zeichnen ließ „Weiterspielen“ den ganzen Stand verwerfen. Jetzt leert nur ein Fehler beim Aufbau den Stand, und ohne Stand wird nichts gespeichert. Dazu kommt eine neue Prüfung in `tests/speichern-seite.js`. Außerdem liefen die Datenprüfungen aus `tests/pruefungen.js` (`__check`: Ligagrößen, doppelte IDs, Zahlen endlich, Kader, Verträge, Leihen und mehr) über die Simulation, alle sechs Spieltage und an jedem Saisonanfang und -ende. Getestet wurden Seed 5 mit Leipzig (2 Saisons), Seed 11 mit Hannover, Seed 99 mit Ingolstadt und Seed 2024 mit Bayern (je 4 Saisons). Ergebnis: kein Befund. Bisher liefen diese Prüfungen nur in den Browser-Tests mit festem Seed.
  - **Prüfung JJ und Node-Tests im Browser (14.12. nachts):** Acht kleine Funde zu U2 und JI, alle behoben (Tabelle in `konzepte/_konsistenzpruefung.md`). Wichtigster: Scheiterte „Weiterspielen“ beim Aufbau, blieb ein halber Stand in `S`, den ein späteres Speichern hätte festschreiben können. `flutlicht-tools/nodehuelle.pl` leitet jetzt `F.x=…` an das Spiel weiter, legt fehlende Felder wie in Node an und kennt `saisons`. `jslauf.pl --regeln-offen` lässt `REGELN` beschreibbar wie `tests/sim.js`. Damit läuft `tests/transfers.js` zum ersten Mal ganz im Browser, grün mit 39 Prüfungen. Dabei kam heraus: Fünf Kandidatenlisten in `tests/transfers.js` griffen seit W5l7 auf geschützte Stammspieler, der Test wäre auch unter Node abgestürzt. Sie schließen geschützte Spieler jetzt aus. Nachtrag: Die Hülle nimmt mit jeder neuen Welt die Ersetzungen der vorigen zurück (in Node hat jede Welt ihren eigenen Kontext). Damit ist auch `tests/kabine.js` bis auf eine Prüfung grün (48). „Konkurrent kommt in der Saison nie vor“ war ein Artefakt der Hülle, im Spiel kommt er vor (Probe: 1.485 Fälle in 40 Spieltagen). Die eine rote Prüfung („Steht er wieder in der Startelf“) und eine in `tests/karriere.js` brauchen zwei Welten gleichzeitig; das kann die Hülle nicht. Ein Durchlauf aller Node-Tests brach das System wegen Speichermangel ab; bis dahin waren 14 von 27 ganz grün, der Rest scheiterte an solchen Grenzen der Hülle oder am Zeitlimit.
  - **Neuer Test `tests/wechselliste.js` (zu W5l13):** Er prüft, dass jeder Vereinswechsel in „Neueste Wechsel“ steht. Beim ersten Lauf fehlten 9 von 76 Wechseln: Vereinslose, die Computer-Vereine am Ende des Sommerfensters verpflichten (`computer.js`). Ohne Eintrag waren auch Vereinslose zum Saisonstart (`saison.js`), dein Spieler im sofortigen Tausch (`tauschAbgeben`, vorgemerkt stand er schon drin) und ein Jugendspieler, den die Karte „Jugend weg“ abwirbt (`karteJugendWeg`, mit `wlMerken` statt `statTransfer`, sonst zahlte seine Klausel an dich selbst). Alle vier tragen jetzt ein. Dazu kann `flutlicht-tools/jslauf.pl` über `FLUT_SPIEL` einen anderen Stand laden (z. B. aus `git archive`), für Vergleiche ohne `git stash`.
  - **Prüfung JI (14.12. nachts):** Sieben Funde zu den Korrekturen aus JH, alle behoben, Tabelle in `konzepte/_konsistenzpruefung.md`. Wichtigster: Der Stammspielerschutz wechselte trotz JH3 nach jedem Spiel, weil die beste Elf noch mit Frische und Form rechnete. Jetzt zählen alle als frisch und in mittlerer Form. Dazu: Karte „Ausleihen“ bei geschützten Spielern weg, Regler nie über der Forderung, Überschreiben eines Platzes bei vollem Verzeichnis lässt den alten Stand, Strg+S in „Speichern unter …“ speichert. Die neuen Prüfungen schlagen mit dem alten Stand an (2 und 3 Probleme).
  - **Alte Spielstände umstellen (PLAN U2, Prüfung GK5, vorläufig):** Bisher wurde ein Stand mit anderer Version abgelehnt. Jetzt gibt es in `js/spielstaende.js` `SPIELSTAND_SCHRITTE` (je Version ein Schritt zur nächsten) und `spielstandHeben`, das alle Schritte nacheinander ausführt. Das gilt für den automatischen Stand, für Plätze, Dateien und den Text-Code. Noch ist kein Schritt eingetragen, die Version bleibt 4. **Wer `REGELN.spielstand.version` erhöht, trägt dort den Schritt ein.** `tests/spielstaende-seite.js` Nr. 10 prüft: ohne Schritt abgelehnt, zwei Schritte in der richtigen Reihenfolge, ein Fehler im Schritt lässt den Stand abgelehnt, als Datei geladen. Nebenbei führt „Erst speichern unter …“ im Laden-Dialog mit ✕ wieder ins Spielstand-Fenster.
  - **Prüfung JH (14.12. abends):** Neun Funde zu den Änderungen b41427e bis ab6cfdd, alle behoben, Tabelle in `konzepte/_konsistenzpruefung.md`. Die wichtigsten: Die Klick-Listener standen in `ov()` und wurden mit jedem Fenster mehr. Strg+S legte „Speichern unter …“ über Live-Spiel und Konferenz. Die beste Elf für den Stammspielerschutz rechnete mit Verletzten, so dass eine Einigung plötzlich nicht mehr galt. Der Gebotsregler berücksichtigte Bonus und Tausch nicht. Neue Prüfungen in `tests/mehrfach-seite.js`, `tests/spielstaende-seite.js` und `tests/verhandlung-seite.js`; mit dem alten Stand schlagen sie an (1, 6 und 5 Probleme).
  - **Doppelklick im Zielgespräch (14.12. abends):** `tests/mehrfach-seite.js` fand mit Freiburg, dass ein Doppelklick auf „😰 Das ist zu viel“ zwei Runden beantwortete. Die Antwortknöpfe kommen in der nächsten Runde gleich beschriftet wieder, und der Doppelklick-Schutz ließ gleiche Knöpfe durch (gedacht für Monat ◀, Plus und Minus). Jetzt zählen Entscheidungen in Gesprächen (`.zg-antw`, `.zg-knoepfe`) wie `data-einmal` nur einmal. Der Verhandlungstest prüft zusätzlich einen Doppelklick auf „🤝 Bieten“.
  - **Lebendigere Verhandlung mit dem Verein (K35l W5l8, N195, vorläufig):**
    - Der Sportchef begründet seine Forderung: „Er ist Stammspieler und hat Vertrag bis 2028. Unter 1,03 Mio € geben wir ihn nicht her.“ Die Gründe kommen aus Transferliste, Vertrag, Rolle und Alter. Beim Gegenangebot heißt es etwa „Für einen Stammspieler ist das zu wenig.“
    - Wer dasselbe oder weniger bietet als beim letzten Mal, verliert Geduld („Sie bewegen sich ja gar nicht.“), das Gesicht wird ärgerlicher. Nach dem dritten gleichen Gebot bricht der Verein ab. Bei nur noch einem Punkt Geduld warnt er.
    - Bausteine stehen jetzt im Gespräch selbst, nicht nur in der ganzen Spielerkarte: Bonus bei Erfolg, Spieler im Tausch und neu eine Weiterverkaufsbeteiligung für den Verkäufer (15 %, zählt jetzt mit 3 % der Ablöse, Werte wie beim eigenen Verkauf). Der Satz nennt, was die Bausteine zählen und welche feste Ablöse das heißt; unter dem Regler steht, was der Verein anrechnet. Raten gab es schon.
    - Die Beteiligung hängt nach dem Kauf am Spieler. Verkaufst du ihn weiter, zahlt dein Verein dem früheren Verein den Anteil (vorhandene Zahlung über `weiterverkaufPruefen`).
    - Neuer Test `tests/ui-verhandlung.js`. `tests/transfers.js` prüft vier Runden jetzt mit steigenden Geboten und zusätzlich den Abbruch nach drei gleichen Geboten.
  - **Top-Vereine verkaufen nicht jeden (K35l W5l7, N194, vorläufig):**
    - Ein deutscher Verein mit mindestens 8 Punkten mehr Ansehen als deiner gibt dir keinen Stammspieler ab, zu keinem Preis (`stammGeschuetzt`, Regel `transfers.stammSchutz`). Stammspieler heißt: Rolle Stamm oder Schlüssel oder jetzt in seiner besten Elf.
    - Ausnahmen: Er steht auf der Transferliste (auch beim Notverkauf), oder er unterschreibt im letzten Vertragsjahr einen Vorvertrag. Mit 8 bekommt Dortmund (86) keinen Bayern-Stammspieler (95) mehr.
    - Man sieht es vor der Verhandlung: Auf der Karte im Transfermarkt steht „🔒 gibt ihn nicht ab“, in der Akte sagt es der Scout, der Knopf heißt „Nicht zu haben“. Die Spielerkarte erklärt es statt des Angebotsformulars.
    - Fehlt dem Spieler das Interesse und kommt er von einem Verein mit mehr Ansehen, heißt es jetzt „will nicht zu einem kleineren Verein“.
    - Computer-Vereine kaufen untereinander ohnehin nur von der Liste oder aus der Abgabe; Ausleihen prüft schon „gesetzt“. Daran ändert sich nichts.
    - `tests/transfers-plausibel.js` ist grün (vorher rot). Bayern gibt Dortmund nur noch 11 statt 22 wechselwillige Spieler ab, alles Ersatzspieler. `tests/transfers.js` nimmt für die Verhandlungsprüfungen keinen geschützten Spieler mehr.
  - **Positionsfilter sichtbar (K35l W5l6, N193, vorläufig):**
    - Erste Filterzeile über der Liste: „Alle · TW · Abwehr · Mittelfeld · Sturm“. Darunter stehen die genauen Positionen, ohne Gruppe alle 14, sonst die der Gruppe (Mittelfeld: DM, ZM, SM, OM, LM, RM). Das kleine Spielfeld oben im Filterkasten ist weg.
    - Alle aktiven Filter stehen als Merkmal mit ✕ über der Liste („Mittelfeld ✕“, „bezahlbar ✕“, „bis 21 ✕“). Ein Klick nimmt den Filter weg.
    - Sortierung und Ansicht stehen rechts in der Positionszeile, damit die Liste nicht kleiner wird. Karten und Liste nennen die genaue Position („ZM“ statt „MF“).
    - Dabei gefunden: Im Ausland-Filter wurden lange Vereinsnamen auf den Karten ohne Tooltip abgeschnitten. Name und Verein haben jetzt einen Tooltip.
    - Neuer Test `tests/ui-positionsfilter.js`.
  - **Spielstände nach Konvention (K35l W5l5, N201, vorläufig):**
    - Die Diskette öffnet „Spielstand“ mit „Laden …“, „Speichern unter …“ und „Speichern“ (Hauptknopf rechts). Strg+S speichert, Strg+Umschalt+S fragt nach dem Platz.
    - Spielstände als Liste mit Plätzen: Name, Verein mit Wappen, Saison und Spieltag, Datum im Spiel, gespeichert am („heute 14:32“). „Automatisch“ steht oben und lässt sich nicht überschreiben. Höchstens 20 eigene Plätze.
    - Überschreiben und Löschen fragen nach. Laden fragt, wenn der laufende Stand seit dem letzten Speichern verändert ist. Nach dem Speichern kommt „Gespeichert 14:32“.
    - Datei: „Importieren …“ und „Exportieren …“. Der Text-Code steht zugeklappt unter „Erweitert“. Eine kaputte Datei meldet „Diese Datei ist kein Spielstand von Flutlicht Manager.“ statt „Der Code ist ungültig.“
    - Karriere, Angaben für eine Fehlermeldung und „Neues Spiel beginnen …“ stehen jetzt in den Einstellungen.
    - In der Windows-App liegt jeder Platz als eigene Datei im Ordner der Spielstände. Im Browser passen weitere Plätze neben dem automatischen Stand meist nur gepackt.
    - Neuer Test `tests/ui-spielstaende.js`. `ui-sicherung.js`, `desktop.js` und `ui-zwei-saisons.js` suchen die neuen Knöpfe.
  - **Tests nach K35l W5l10, alle 13 (14.12.):**
    - Neu: `beste-elf.js`, `transfers-plausibel.js` (rot bis W5l7), `ui-wege.js`, `ui-gesichter.js` (rot bis W5l4), `ui-mehrfach.js`, `ui-live-reiter.js`, `ui-layout.js`, `ui-speichern.js`, `ui-post.js`, `lizenz-ehrlich.js`, `ui-texte.js`, `ui-axe.js` und `ui-saison-weiter.js`. Die Playwright-Tests teilen sich den Start `tests/ui-start.js`, ihr Teil in der Seite steht je in `tests/*-seite.js`.
    - `ui-axe.js` braucht zusätzlich axe-core. Sein Ablauf lief hier mit einem nachgebauten axe.
    - Texte (Nr. 11) und „nur Weiter“ (Nr. 13) fanden nichts. Freiburg kommt mit und ohne Lernstufen ohne Eingriff bis zur Sommerpause.
    - Hier nicht mit Node oder Playwright gelaufen. Die Teile in der Seite liefen im Browser, jeweils mit Gegenprobe: ein eingebauter Fehler wird gefunden.
    - **Doppelklick:** Der zweite Klick traf nach dem Neuzeichnen den nächsten Knopf an derselben Stelle. Ausflug doppelt gebucht, zwei Jugendspieler aufgerückt, im Zielgespräch die nächste Antwort mitgegeben, Teamprämie eine Stufe zu weit, zwei Kredite. Jetzt zählt er nur auf demselben Knopf (Monat ◀, Plus und Minus), bei Geld (`data-einmal`) nie.
    - **Post zum Saisonende:** In der letzten Woche kamen 15 Briefe. Die Ehrungen eigener Spieler stehen jetzt in einem Brief. Relegation, Aufsteiger und Torschützenkönig fremder Vereine sind Kleinigkeiten, ebenso der Meister, wenn du nicht in der 1. Liga bist. Jetzt höchstens 10 Briefe je Woche, 175 je Saison (Bayern), als Richtwert im Test.
    - **Lizenzfenster:** Fehlen noch Pflichtspiele und die Saison (B-Lizenz frühestens in deiner zweiten Saison), steht jetzt beides da. Vorher stand nur „dann kommt die B-Lizenz“, sie kam aber erst in der nächsten Saison.
    - Saisontests enden bei einer Entlassung. Dortmund mit Lernstufen wurde nur mit „Weiter“ im Februar entlassen.
  - **Stand von `claude/compassionate-galileo-bsbua4` zusammengeführt (55a225f, 50 Commits, Test 6 bis 8):**
    - Konflikte in vier Dateien. Post, „Wer was macht“, Zweite und Lizenz nach Claudes Fassung, weil sie meine parallelen Stände ablösen: Post nur mit Zeilen, letztes Spiel im Spielplan, eigenes Fenster mit Rückfrage vor dem Abschalten.
    - Von mir dazu: Formkreise mit Buchstaben im Gegnerbericht (JD4), `role="img"` an den Baustufen, `aria-pressed` an den Stufen der Zweiten, Fokus-Rückfall in „Wer was macht“ (JB4), Wappen bei 720 px Höhe, Kontrastregeln.
    - Die Karte „Letztes Spiel“ im Spielplan nutzt `S.letztesSpiel` und bleibt deshalb auch nach dem Neuladen erhalten.
    - Danach gemessen: alle 22 Ansichten ohne Fehler, ohne Rollen der Seite und ohne abgeschnittenen Text bei 1256×720, 1113×626 und 1026×720. Fokusproben (401 Klicks in Ansichten, Live-Spiel, Kabine, Aufstellung, Schnellwahl) nie auf der Seite.
    - Als Nächstes nach K35l §4: W5l10 (Tests), dann W5l5, W5l6, W5l7, W5l8.
  - **Prüfung JG behoben (Fokus):** Verschwindet der Auslöser eines Fensters durch dessen Aktion (Vertrag auflösen, Verhandlung unterschrieben), geht der Fokus an dieselbe Stelle der Tab-Reihenfolge, sonst auf die Überschrift der Ansicht. Szenen übernehmen das Ziel des Fensters und geben den Fokus danach in ein offenes Fenster. Nach „Später“ geht er zurück auf „Weiter“. Vom Kalender zurück steht er auf dem Kalender im Kopf, bei laufender Tour auf ihrem Ziel. Eine Karte aus einem Sprung behält ihn beim Neuzeichnen. Alle Proben des Prüfers und die eigenen (489 Klicks in Ansichten, 168 in Fenstern) enden nie auf der Seite.
  - **Schnellwahl als Werkzeugleiste:** Die Symbolleiste oben in jeder Ansicht ist nur noch ein Tab-Halt (der Knopf der offenen Ansicht), die Pfeiltasten wandern, Pos1 und Ende springen an die Ränder. Vom Kopf bis zum Inhalt sind es 2 Tab-Schritte statt rund 20. Mit der Maus ändert sich nichts. Gemessen in Kader, Training, Finanzen, Sponsoren und Kalender.
  - **Aufstellung mit der Tastatur** (Aufgabe 3 aus K40, nur mit Tab und Enter nachgespielt): Wählt man einen Spieler, springt der Fokus auf den Platz, auf den er am besten passt. Wählt man einen Platz, springt er auf den passenden Spieler draußen. Nach dem Tausch steht der Fokus auf dem Platz mit dem neuen Spieler. Vorher waren es von der Bank bis zum Feld 26 Tab-Schritte, jetzt einer. Mit der Maus ändert sich nichts.
    - **Für `tests/lizenz.js`:** Die neuen Fokus-Helfer und `bilanzNeu` stehen nicht mehr in `js/aktionen.js`, sondern in `js/kachelwand.js`, `js/ansichten.js` und `js/fenster.js`. Der Test verlangt, dass jede Funktion in `js/aktionen.js` `darf()` prüft. `bilanzNeu` hätte ihn seit e9acb86 (Prüfung IR) rot gemacht. Bitte `tests/lizenz.js` zuerst laufen lassen.
  - **Formate maschinell geprüft** (alle Ansichten, 14 Fenster, Live-Spiel und alle Ereignisse bis Ende Oktober, am Anfang und nach 120 Tagen): kein Dezimalpunkt, kein „undefined“ oder „NaN“, keine englischen Reste. Die Spielerkarte schrieb „Geboren 27.03.1986“ und „Im Verein seit 01.07.2011“, jetzt ohne führende Nullen wie überall sonst („27.3.1986“). „Kondition“ (eigener Wert neben „Frische“) und „Boss“ (im Brief des Co-Trainers) bleiben.
    - Rollbalken neu gemessen bei 1113×626, 1026×720, 1366×698 und 1280×642: Keine Ansicht rollt als Ganzes.
  - **Fokus fällt nicht mehr auf die Seite** (gemessen: jeder Knopf und jede anklickbare Zeile in allen Ansichten, 489 Klicks, vorher 38 mal auf der Seite, jetzt 0):
    - **Wechsel der Ansicht:** Der Fokus geht auf die Überschrift der neuen Ansicht (Kachel, Schnellwahl, `tab()`). Zurück im Büro geht er auf die Kachel, von der man kam. Vorher begann Tab wieder oben im Kopf.
    - **Knopf weg nach dem Klick** (Stab „Entlassen“ und „Verlängern“, Karten in der Post): Der Fokus geht auf das Element an derselben Stelle der Tab-Reihenfolge, also das nächste. Gibt es in der Ansicht nichts mehr (Fans nach dem Gespräch), geht er auf die Überschrift der Ansicht.
    - **↺ am Zahlenfeld:** Nach „Vorschlag wiederherstellen“ verschwindet der Knopf. Der Fokus geht jetzt auf das Feld.
    - Eine fokussierte Überschrift behält den Fokus, wenn die Seite gleich noch einmal gezeichnet wird (Tour nach dem ersten Zielgespräch).
    - Mit der Maus sieht man davon nichts: Den Ring gibt es nur bei Bedienung mit der Tastatur. Überschriften und Karten, die so den Fokus bekommen, haben denselben Ring wie die Knöpfe.
    - **In Fenstern** (Spielerkarte, Stabmarkt, Transferfenster, Aufstellung, Eigene Vorlage, Kabine, Finanzen, Sponsorentag, Gespräch, Menü, Einstellungen; 195 Klicks): ◀ und ▶ einer Auswahl sind am Ende der Liste gesperrt. Der Fokus geht dann auf den Wert statt auf die Seite. Schließt sich ein Fenster, das von selbst aufging, geht der Fokus auf die Überschrift der Ansicht, im Büro auf die erste Kachel.
  - **Prüfung JF behoben, Live-Spiel mit der Tastatur:**
    - **Live-Inhalt nur bei Änderung neu:** Das laufende Spiel schrieb Taktik, Zurufe und Pausenkarte bei jedem Tick neu. Der Fokus auf der ⓘ sprang dabei auf den Reiter zurück, und man kam mit Tab nicht bis zu den Grundordnungen. Jetzt wird nur neu geschrieben, wenn sich etwas geändert hat.
    - **„Weiter ▶“ nimmt den Fokus nur einmal:** beim Erscheinen der Ereigniskarte und beim Abpfiff. Ton, Taste M und Tempo holten ihn vorher jedes Mal dorthin, ein Enter danach ließ das Spiel weiterlaufen.
    - **Knopf weg durch die eigene Aktion** („Protestieren“, „Bis zur Halbzeit“): Der Fokus geht auf den Hauptknopf statt auf die Seite.
    - **AUTO-Schalter behält den Fokus** nach dem Umschalten (gleicher onclick in beiden Zuständen).
    - **Trainingsvorlage unter AUTO:** Vorstand und „Eigene Vorlage“ zeigen jetzt dasselbe wie die Trainingsansicht („Co-Trainer entscheidet“).
    - Ton-Knopf so hoch wie die Tempo-Knöpfe.
    - Gemessen bei 1280×720: alle Ansichten ohne Fehler, Fokusproben in Live-Leiste, Live-Inhalt, Kabine, Training und Finanzen ohne Sprung auf die Seite. Node-Tests nicht gelaufen (kein Node).
  - **Fokus im Live-Spiel, Prüfung JE behoben:**
    - **Fokus im Live-Spiel:** Taktik, Zurufe und Wechsel zeichnen den Inhalt neu. Der Fokus fiel dabei auf die Seite, jetzt bleibt er auf demselben Knopf. Gibt es den Knopf nicht mehr, geht der Fokus auf den aktiven Reiter.
    - **Fokus bei gesperrten Knöpfen:** Ist ein Knopf nach dem Klick gesperrt, zum Beispiel die Mannschaftsansprache, geht der Fokus auf die Überschrift davor („Mannschaftsansprache“) statt auf die Seite. Gemessen in Einstellungen, Live-Spiel (Taktik, Zurufe, Wechsel), Training, Finanzen und Kabine.
    - **Trainingsplan:**
      - „Vorschlag“ steht in derselben Zeile wie der Name. Die Spalte rollt bei 1280×720 nicht mehr.
      - Unter AUTO „Trainingsvorlage“ ist „Co-Trainer entscheidet“ gedrückt, auch wenn noch eine feste Vorlage gespeichert ist.
    - **Post:** Nach dem Saisonwechsel steht beim letzten Spiel „letzte Saison“.
    - **Kontrastmodus:**
      - Tor ist im Ticker in Highlight gefüllt, Chance und Anpfiff haben einen Rahmen.
      - Der unscharfe Vorschlag am Regler ist gepunktet.
  - **Ton-Knopf im Live-Spiel:**
    - In der Leiste unten steht neben dem Tempo 🔊 oder 🔇. Bisher ging das nur mit der Taste M oder über die Einstellungen, wo „Klang“ erst nach dem Rollen kommt.
    - Der Knopf meldet sich als „Stumm“ und ist bei stummem Ton gedrückt. Die Taste M zieht ihn mit.
    - Die Leiste bleibt bei 1026 und 1113 px einzeilig. Gemessen mit Klick, Taste M und bis zum Abpfiff.
    - **Fokus in der Live-Leiste:**
      - Tempo, Wechsel und Ton zeichneten die Leiste neu, und der Fokus fiel auf die Seite. Jetzt bleibt er auf demselben Knopf.
      - Nach „Anpfiff“ geht er auf „Pause“, nach „Pause“ zurück auf den Hauptknopf.
      - Gemessen für alle sechs Knöpfe.
    - `konzepte/K40-usability.md` angepasst: Der Testplan nannte noch „Tag beenden“ und das helle Aussehen, das es seit dem 30.11. nur noch gibt.
  - **Trainingsplan mit Vorschlag am Knopf, Prüfung JD behoben:**
    - **Trainingsplan (K35e R4):**
      - Bei einer festen Vorlage ist die Vorlage, die der Co-Trainer jetzt nähme, gestrichelt umrandet und mit „Vorschlag“ beschriftet. Wie bei Rollen und Kapitän.
      - Bei „Co-Trainer entscheidet“ steht darunter, welche Vorlage er gerade nimmt, zum Beispiel „nimmt zurzeit: Standardwoche“.
      - Der Satz mit „Ihn planen lassen“ bleibt.
    - **Form-Leiste im Büro:** U ist dunkler grau, damit die weiße Schrift lesbar ist (5,4:1 statt 3,1:1).
    - **Kontrastmodus:**
      - Der Rahmen am gedrückten Live-Reiter liegt innen, vorher war er oben und unten abgeschnitten.
      - Nur Gelb, Rot und Verletzung behalten ihre Farbe. Die übrigen Tickersymbole folgen wieder dem System.
    - **Bildschirmleser:** „Heute“ in Wochenleiste und Kalender ist als heutiges Datum markiert. Die Bauplan-Stufen werden als „Stufe x von y“ vorgelesen.
  - **Post, Bauplan und Kontrastmodus in allen Ansichten:**
    - **Post:** Die Karte „Letztes Spiel“ mit den Noten kam nur aus dem Spieltag selbst. Schon am nächsten Spieltag anderer Vereine oder nach dem Laden war sie weg, und die linke Hälfte der Post blieb leer. Jetzt merkt sich der Spielstand das letzte eigene Spiel (`S.letztesSpiel`, etwa 190 Zeichen) und zeigt das Datum dazu. Nach einem Vereinswechsel ist es leer. Ist links gar nichts, steht dort „Nichts offen“.
    - **Bauplan:** Die Stufenleiste der VIP-Logen (12 Stufen) lief bei 1280×720 um 43 px aus der Karte. Die Stufen schrumpfen jetzt mit. Gemessen bei 1026, 1113, 1256 und 1366 px Breite.
    - **Kontrastmodus, alle 22 Ansichten angesehen:**
      - Die Warnzonen und Marken an den Reglern aus JC9 wirkten nicht, weil `regler.css` nach `spiel.css` geladen wird. Jetzt kritisch durchgezogen, Achtung gestrichelt und gut in Highlight.
      - Gefüllt sind jetzt auch die Geduld im Zielgespräch und die Auslastungsfiguren im Stadion.
      - Der unscharfe Vorschlag am Regler hat einen gestrichelten Rahmen.
  - **Prüfung JC behoben, Kontrastmodus weiter:**
    - Die Form im Gegnerbericht zeigt S, U und N im Kreis, so wie die Form-Leiste im Büro. Vorher war sie nur Farbe.
    - Die gewählte Stufe bei Jugendarbeit und Zweiter Mannschaft sowie der aktive Live-Reiter melden sich jetzt als gedrückt. Bildschirmleser und Kontrastmodus erkennen sie damit.
    - Gelbe Karte, Rote Karte und Verletzung im Reiter Wechsel haben einen Namen und behalten im Kontrastmodus ihre Farbe.
    - Im Kontrastmodus zusätzlich sichtbar: „Heute“ im Kalender, die Ausbaustufe im Bauplan, Warnzonen und Marken (Ziel, Deckel) an den Reglern und der Mittelstrich im Tauziehen.
    - Die Halbzeitansprache steht schon ab 961 px Breite neben der Kabine, so passt sie auch bei 1000×720 mit Lernstufen.
  - **Beobachtung, nicht geändert (zum Abgleich):** Spitzenvereine beginnen mit Jugendspielern auf Profiniveau. Bayern hat Can Weiß (18, Stärke 90, Potenzial 95, Verkaufswert etwa 200 Mio €), der beste Profi hat 90. Dortmund hat Tobias Nielsen (18, 89), der beste Profi 85. Ursache:
    - Die Talentgrenze liegt bei Grundstärke plus 12 (`RJ.jahrgang.deckel`).
    - Im Aufbau wachsen die Älteren drei Jahre lang (`jugendAufbau`).
    - Bei Werder, KSC, RWE und Paderborn liegt die Jugend deutlich unter den Profis.
    - Dass bei Bayern (Seed 4711) fünf Jugendspieler „Weiß“ heißen, ist Zufall. Von 200 Startwerten kommt das nur bei diesem einen vor.
  - **Großer Bildschirm** (4K mit 150 %, innen etwa 2560×1440): Die Symbole in den Bürokacheln sind ab 1700 px Breite und 1200 px Höhe bis 100 statt 70 px groß. Vorher wirkten sie in den 230×180 px großen Kacheln verloren. Bis 1920×1080 ändert sich nichts.
  - **Beobachtung, nicht geändert (zum Abgleich):** Mit Lernstufen ist der Bereich Transfers ab der C-Lizenz frei, bleibt aber in der Automatik, bis man eingreift. Bei FCB (Seed 4711) verkauft die Automatik am letzten Transfertag Musiala (102,7 Mio € an Manchester City), Díaz (79,3 Mio €), Saibari und Karl. Sie kauft Černý (84), Keller (79) und zwei schwächere Spieler. Am 29.10. steht das Konto bei 406 statt 189 Mio €, der Verein ist Erster statt Dritter. Das folgt K36 §17 und K31, alles steht in der Post. Ob die Automatik den besten Spieler im ersten Jahr verkaufen soll, ist eine Frage für den Abgleich.
  - **Laptop mit 1920×1080 bei 150 %** (innen etwa 1280×642, häufige Windows-Voreinstellung): Nur der Trainerstab rollte 11 px, weil der Kopf ab 1200 px Breite höher ist. Bis 650 px Höhe ist die Qualitätszahl auf den Stabkarten jetzt enger gesetzt. Gemessen für FCB, RWE und KSC, dazu Ereignisse, Saisonbilanz, Kalender (25 Monate), Live-Spiel und die seltenen Fenster: Alles passt.
  - **Europapokal:** Im Turnierbaum „Deine Spiele“ wurden lange Vereinsnamen bei 115 % abgekürzt („FC Bayern Mün…“), ohne Tooltip. Jetzt zeigt der Tooltip den vollen Namen. Gemessen in allen Ansichten bei 1026×720, 1113×626 und 1366×698 (FCB spät, RWE mit Lernstufen): Nirgends wird Text ohne Tooltip abgekürzt.
  - **Kontrastmodus von Windows** (erstmals angesehen, im Test-Edge mit `--force-high-contrast`):
    - Die Balken für Vorstand, Frische, Druck, Spielstatistik, Bau und Lizenz waren leer, weil ihre Füllung eine Hintergrundfarbe ist. Jetzt sind sie in der Hervorhebungsfarbe gefüllt, und die Spur hat einen Rahmen.
    - Die Zonen der Ligatabelle (Champions League, Europa League, Relegation, Abstieg) fehlten ganz. Jetzt stehen dort ▲ △ ◆ ▼, und die Legende nennt diese Zeichen statt der Farben.
    - Ohne Kontrastmodus ändert sich nichts.
  - **Prüfung JB behoben**:
    - Urlaub- und Auftakt-Knöpfe in der Sommerkarte haben wieder 8 px Abstand, wenn sie untereinander stehen.
    - Im Live-Spiel passen bei 115 % jetzt auch Taktik mit Meldung und die Halbzeit mit Lernstufen-Hinweis. Die Halbzeitansprache steht ab 1001 px Breite immer neben der Kabine, so rollt die Halbzeit mit Hinweis auch bei 1280×720 nicht mehr (vorher +12 px).
    - Nach „Alles Freie selbst machen“ im Fenster „Wer was macht“ steht der Fokus auf dem ersten Schalter.
    - Eine wirkungslose Regel ist entfernt.
  - **Live-Spiel bei 115 % und auf dem Laptop** (1113×626, 1366×698): Bisher rollte der Inhalt in sich, bei Elf +56, Taktik +27, Halbzeitansprache +48 und Elf zur Halbzeit +78 px.
    - Bis 700 px Höhe sind Tafel, Reiter und Spielerzeilen enger.
    - Die Antworten der Halbzeitansprache stehen neben dem Kabinenbild statt darunter.
    - Jetzt rollt nur noch die Konferenz am Pokaltag mit 31 anderen Spielen, so wie bei 1280×720.
  - **Prüfung JA behoben** (Abschnitt JA in `konzepte/_konsistenzpruefung.md`):
    - „Wer was macht“ hat zwei Spalten statt drei, vorher rollten die Tabellen quer.
    - Danach gehen die Einstellungen wieder zugeklappt auf.
    - Die Sommerkarte im Training ist nicht mehr 8 px höher.
    - Das kleinere Wappen in Ligatabellen gilt bis 720 px Höhe, damit passt die 3. Liga auch bei 1366×698.
  - **Tabelle bei 115 %** (1113×626): Spät in der Saison rollte die 3. Liga (20 Vereine) um 47 px, die 2. Liga um 12 px. Bis 650 px Höhe ist das Wappen in Ligatabellen 14 statt 16 px hoch, die Legende hat 12 px Schrift, die Kopfzeile mit „1. Liga · 2. Liga · 3. Liga“ ist enger. Gemessen mit RWE, KSC und FCB an Tag 120 und 250: alle 22 Ansichten passen.
  - **Kalender bei 115 %** (1113×626): Monate mit sechs Wochenzeilen (zum Beispiel Januar 2028) rollten um 49 px. Bis 650 px Höhe sind die Tageszellen jetzt enger (mindestens 48 statt 58 px). Alle Monate von einem Jahr vorher bis einem Jahr nachher gemessen, bei 1026×720, 1113×626, 1256×720 und 1366×698, auch mit Lernstufen: Nichts rollt. Die zweite Saison bis Januar mit allen Ansichten und Ereignissen dazu: auch nichts.
  - **„Wer was macht ›“ im Lizenz-Fenster** öffnet ein eigenes Fenster nur mit der Tabelle in zwei Spalten und „‹ Zurück zur Lizenz“. Vorher öffnete der Knopf die ganzen Einstellungen (bei 1256×720 3324 px hoch, jetzt 1280 px). Die Schalter in der Tabelle bleiben im Fenster und behalten den Fokus. In den Einstellungen steht die Tabelle wie bisher.
  - **Werbeangebote bei 125 %** (1026×720): Sie rollten um 207 px, weil die Flächen erst ab 982 px nebeneinander standen.
    - Jetzt schon ab 862 px. Zwischen 1001 und 1199 px haben die Tabellen 13,5 px Schrift und engere Zellen.
    - Das Bild im Kopf der Ereignisfenster ist bis 760 px Fensterhöhe 58 px groß (vorher nur bis 650 px).
    - Alle Ereignisse einer Saison, mit und ohne Lernstufen, bei 1026×720, 1113×626, 1256×720 und 1366×698 gemessen: keines rollt.
  - **Saisonbilanz bei 125 % und 115 %:** Sie rollte am Saisonende bei 1026×720 um 191 px, bei 1113×626 um 40 px und bei 1366×698 um 2 px.
    - Alle Kennzahlen stehen in einer Zeile, die Ergebnisse haben eine etwas kleinere Schrift (14 px).
    - In der Karte Sommerpause stehen Urlaub und Trainingsauftakt nebeneinander, wenn Platz ist (`.so-wahl`, auch im Training).
    - Gemessen mit FCB ohne und RWE mit Lernstufen bei 1026×720, 1113×626, 1256×720 und 1366×698: Nichts rollt. Alle 22 Ansichten passen in der Sommerpause.
  - **Prüfung IZ behoben** (Abschnitt IZ in `konzepte/_konsistenzpruefung.md`): Der Größenhinweis wartet nur, wenn sich der echte Zoom ändert (`zoomEcht()`). Nach Strg+Plus oder Strg+0 war er sonst kurz leer.
  - **Medien mit Interview-Karte:** Die Karten darunter rollen in sich, die Seite nicht mehr (bei 1026×720 vorher +31 px, bei 1113×626 +97 px).
  - **Prüfung IY behoben:**
    - Der Größenhinweis rechnet erst nach dem Zoomwechsel und mit dem echten Zoom.
    - Tastatur-Fokus nur, wenn der Klick die fokussierte Zeile traf.
    - **Neu in desktop/preload.js:** `zoomJetzt`. Bitte die Desktop-Tests laufen lassen.
  - **Fenster bei 1280×720 mit 115 %** (innen 1113×626): Bis 650 px Höhe haben Fenster einen schmaleren Rahmen. Ereignisse stehen oben, Pokal-Auslosung und Lizenzkarten sind enger.
    - Jetzt passen: Menü, Suche, Berater, Kartenverkauf, Pokal-Auslosung, Lizenz Stufe 3.
    - Tabellen in Fenstern haben dort engere Zeilen (1.2). Damit passen auch Stab-Rollen, Monate und Prognose und alle 15 gemessenen seltenen Fenster.
    - Das Lizenz-Fenster ist dort noch enger (Belohnungen, Schritte, leere Nebenquests). Stufe 1 bis 4 passen.
    - Weiter innen rollen nur noch die Einstellungen (mit der Lernstufen-Tabelle gewollt lang).
    - Nachtrag: Das Bild im Kopf der Ereignisfenster ist dort 58 statt 84 px groß. Damit passt auch die Werbung (vorher +22). Alle Ereignisse einer Saison bei 1113×626 neu gemessen: keines rollt.
    - **Lizenz-Fenster neu geordnet:** Es rollte bei 125 % (1026×720) schon ohne Nebenquests um 40 px, mit drei Nebenquests in Stufe 2 um 142 px, bei 1280×720 um 69 px.
      - Die Belohnung steht als Liste im Fließtext neben ihrer Überschrift, statt als bis zu 22 Chips. Die Namen sind gelb unterlegt und brechen nicht in sich um.
      - Knöpfe, Hinweis zum Abschalten und Verlauf stehen in einer Zeile.
      - Die Schritte haben ab 1001 px eine etwas kleinere Schrift, die langen Namen brauchen eine Zeile weniger.
      - Gemessen: Stufe 1 bis 3, ohne und mit Nebenquests, bei 1026×720, 1113×626, 1256×720 und 1366×698. Nichts rollt.
  - **Prüfung IX behoben** (Abschnitt IX in `konzepte/_konsistenzpruefung.md`):
    - Die Transferliste hat keine doppelten Tab-Halte mehr.
    - In Kader und Transfers bleibt der Fokus mit der Tastatur in der Liste.
    - Das Live-Fenster hat einen Namen.
    - Der Fenstertitel auf dem Startbildschirm stimmt.
    - Der Fokus kehrt bei doppelter Aktion auf das richtige Element zurück.
    - Nebenquests zeigen ihren Fortschrittsbalken.
    - Kein unsichtbarer Fokus nach dem letzten Ereignis.
    - „Karriere-Abschluss ▶“ bleibt einzeilig.
  - **Größenwahl warnt:** In den Einstellungen steht unter 100/115/130 %, welche Stufe in diesem Fenster nicht mehr auf eine Seite passt (nur in der Windows-App).
  - **1280×720 mit 115 %** (innen 1113×626): Fenster bis 650 px Höhe haben 300 px Mindesthöhe, Tabelle und Stab sind etwas enger. Es passen alle Ansichten.
  - **„Lernstufen: wer was macht“** (Einstellungen, auch über das Lizenz-Fenster) steht ab 1001 px in zwei Spalten, Texte brechen um.
    - Die Tabelle ist etwa 1550 statt 2600 px hoch, das ganze Fenster 2743 statt 3767 px; es rollt weiter, wie alle Einstellungen.
    - Kein Querrollen bei 1026, 1099 und 1256 px.
  - **Laptop 1366×768** (innen etwa 1366×698): Alle Ansichten passen, mit und ohne Lernstufen; ebenso alle Ereignisse der Saison und die seltenen Fenster. Die Pokal-Auslosung rollte um 5 px und hat jetzt etwas engere Zeilen (663 → 647 px).
  - **Prüfung IW behoben** (Abschnitt IW in `konzepte/_konsistenzpruefung.md`):
    - Vereinslose Mitarbeiter ohne Überstand.
    - Tab in Szenen gibt den Fokus richtig zurück.
    - Die Lizenzkarte faltet keine Statuszeile mehr, und ihr ⓘ-Satz stimmt.
    - 💡 steht in der Kopf-Ecke, der Kopf bleibt bei 125 % fast immer einzeilig.
    - Querrollen knapp über 1000 px ist behoben.
    - Der Stab passt bei 1113×630 auch mit langen Vereinsnamen.
  - **Lizenz-Fenster** (Klick auf die Trainerkarte im Büro) rollte bei 1280×720 um 172 px.
    - Ab 1001 px ist es breit.
    - Die Schritte zeigen das Symbol links, Knöpfe und Belohnungen sind kleiner, „Nebenquests: Gerade keine“ ist knapp.
    - Gemessen: Stufe 2 hat 647 statt 852 px. Alle Stufen passen bei 1280×720 und 115 %.
  - **Fenster „Berater“** (Transfermarkt) rollte bei 1280×720 um 15 px. Mit kleineren „Einladen“-Knöpfen passen zehn Kontakte, 560 statt 695 px. Weitere selten besuchte Fenster wurden bei 1280×720 und 115 % gemessen, alle ohne Rollen: Aufstellung (Erklärung, Schützen, Vorschlag), Transfer (Liste, Suche, Wechsel), Beziehungen, Eigene Vorlage, Monate und Prognose, Teamprämie, UEFA-Kaderliste, Zusagen, Stab-Rollen und Karriere beenden.
  - **Fenster „Entlassen!“ mit Jobangeboten** rollte bei 1280×720 um 41 px. Jetzt steht „Trainerteam mitnehmen“ in Spalten: 595 statt 721 px, ohne Rollen bei 1280×720, 115 % und 125 %.
  - **Hinweise (Toast):** Sie bleiben je nach Länge stehen, 3,2 s bis 7 s statt immer 3,2 s. Klicks gehen durch sie hindurch, der Hinweis verdeckt also keine Knöpfe darunter.
  - **Keine abgeschnittenen Namen:**
    - In der Startelf neben der Rollenwahl brechen die Namen um, statt „Joshua Kim…“ zu zeigen.
    - Kachel-Überschriften haben einen Tooltip und laufen bei 125 % etwas enger („Mannschaft“, „Dein letztes Pokalspiel“).
    - Gemessen: In keiner Ansicht ist bei 1026 oder 1256 px ein Text ohne Tooltip gekürzt.
  - **Windows-Kontrastmodus:** Gewählte Knöpfe (`aria-pressed`), die aktuelle Ansicht in der Schnellwahl, markierte Zeilen (`tr.me`) und erledigte Lizenzaufgaben zeigen einen Rahmen in der Systemfarbe; vorher nur über die Hintergrundfarbe, die Windows überschreibt.
  - **Weniger Bewegung:** Ist in Windows „Animationen anzeigen“ aus, laufen jetzt alle übrigen Animationen und Übergänge kurz und nur einmal; vorher galt das nur für einzelne Stellen (Tor-Blitz, Szenen, Tour …).
  - **Namen für Bildschirmleser:**
    - Fenster heißen wie ihre erste Überschrift (`dialogBenennen`); der Leser sagt „Dialog Spielersuche“ statt nur „Dialog“.
    - Das Büro hat eine unsichtbare Überschrift „Büro“.
    - Der Fenstertitel nennt die Ansicht („Kader · Flutlicht Manager“), sichtbar auch in der Taskleiste.
    - Das Feld für den Spielstand-Code hat eine Beschriftung.
  - **Anklickbare Tabellenzeilen mit der Tastatur:** Bisher erreichte man in Kader, Kabine, Statistik, Nachwuchs und weiteren Listen den Spieler nur mit der Maus.
    - Zeilen ohne eigenen Knopf für dieselbe Aktion (`zeilenFokussierbar`) erreicht man jetzt mit Tab, Enter oder Leertaste wählt sie.
    - Sie haben einen gelben Fokusrahmen.
    - Nach dem Neuzeichnen findet `render` den Fokus auch über `onclick` wieder.
    - Zeilen mit eigenem Namensknopf (Transfermarkt) bleiben ohne zusätzlichen Halt.
  - **Prüfung IV behoben** (Abschnitt IV in `konzepte/_konsistenzpruefung.md`):
    - Das ⓘ der Lizenzbereiche ist sprachlich richtig, und der Satz zu den ⓘ ist sichtbar.
    - Talentsterne haben überall Namen für Bildschirmleser.
    - Tab bleibt in Szenen.
    - Der Fokus kehrt auch nach Fensterketten zurück.
    - `kopfHoeheMerken` versucht einen Fehlschlag nicht erneut.
  - **1280×720 mit 115 %** (innen 1113×630): 21 von 22 Ansichten passen.
    - Mindesthöhen 340/350.
    - Unter 680 px Höhe: Stab-Knöpfe in einer Reihe, engere Tabelle, kürzere Pokal-Listen.
  - **Fenster bei 115 % und 125 % Zoom** (1280 px Bildschirm):
    - Breite Fenster gelten jetzt ab 1001 statt 1200 px: Werbung, Pokal-Auslosung, Saisonbilanz, Lizenzkarte und vereinslose Mitarbeiter. Spielerkarte und Einstellungen sind dreispaltig.
    - Werbung und Auslosung rollten bei 115 % um 179 bzw. 352 px. Jetzt passen alle Ereignisse der Saison.
    - Die Spielerkarte ist bei 115 % nur noch 1293 statt 2108 px hoch. Statistik und Leistungstabelle rollen nicht mehr quer.
    - Kopfzeile von 1001 bis 1199 px:
      - Die runden Knöpfe stehen in zwei kurzen Reihen.
      - Vereinsname, Kontostand und Weiter-Knopf sind etwas kleiner.
      - Vorher rutschten die Knöpfe mit Lernstufen in eine eigene Zeile, und das Büro rollte bei 125 %.
    - Das Büro hat eine Mindesthöhe von 480 statt 560 px, die Kachelwand passt sich an.
    - Alle Ansichten wurden mit und ohne Lernstufen gemessen, bei 1026, 1099, 1176, 1256 und 1920 px Breite.
  - **Prüfung IU behoben** (Einzelheiten in `konzepte/_konsistenzpruefung.md`, Abschnitt IU):
    - Rollbereiche beginnen oben, wenn sich ihr Inhalt ändert (`data-roll`: Akte, Transferliste, Kader). Beim bloßen Neuzeichnen bleibt die Stelle.
    - Der Ansichtskopf bleibt ab 901 px einzeilig.
    - `--kopf-h` gleicht auch zweizeilige Innenköpfe aus.
    - Alle Ansichten passen bei 1280×900 mit 115 % und bis hinunter zu 1026 px Breite.
  - **Lizenzkarte (Ereignis „Neue Lizenz“) passt auf eine Seite.** Gefunden im Langlauf mit Lernstufen: Bisher stand je neuem Bereich eine Zeile mit Erklärung und „Hingehen“ da.
    - Vorher bei 1280×720: B-Lizenz (21 Bereiche) 1697 px hoch, rollte 1053 px; C- und A-Lizenz rollten rund 300 px.
    - Jetzt sind die Bereiche nach Ansicht gruppiert, mit einem „Hingehen“ je Ansicht und in bis zu 5 Spalten. Was der Stab bisher tat, steht im ⓘ am Namen.
    - Vorschlag und Knöpfe stehen in einer Zeile, das Gehalt steht rechts neben dem Titel.
    - Gemessen: alle Stufen ohne Rollen, die B-Lizenz ist 622 px hoch.
    - Im Ereignisfenster gibt es nur noch ein „Später“. Das der Karte übernimmt die id `ev-spaeter` und verschiebt wie bei jedem Ereignis. Die zweite Leiste mit „Später“ entfällt (`evSpaeterEigen`).
    - In der Post-Ansicht klickt „Später“ die Karte weiter weg.
    - Tests: `#ev-spaeter` und `.lzkarte button:text-is("Später")` treffen weiter. Nach diesem „Später“ ist die Karte zu, das Ereignis bleibt aber offen.
  - **Kontrast gemessen** (eigene Messung, axe ist nicht im Repo): Verglichen wurde jeder sichtbare Text in allen Ansichten, Spielerkarten, Einstellungen, Menü, Stabmarkt und Lizenz mit dem ersten deckenden Hintergrund.
    - Einziger Fund: Der gewählte Knopf in der Auswahlleiste hatte grau auf Gelb nur 4,1:1. Er hat jetzt dunkle Schrift wie `.go`.
    - Die Talentsterne (3,2:1) sind Grafik, dafür reicht 3:1.
  - **Talentsterne mit Namen:** In Tabellen und auf der Spielerkarte steht `role="img"` mit „Talent 3 von 4 Sternen“ (`sterneHtml`). In Meldungstexten bleibt `stars()`.
  - **Weitere Fenster gemessen**, alle ohne Rollen bei 1280×720 und 1536×864: Gespräche, Transfergespräch, Jugend- und Zweitteam-Karte, Spielersuche, Gegnerbericht, Sponsorentag, Zuhause, Rücktritt, Erinnerungen.
  - **Prüfung IT behoben** (Einzelheiten in `konzepte/_konsistenzpruefung.md`, Abschnitt IT):
    - Alle Rollbereiche behalten beim Neuzeichnen ihre Stelle, zugeordnet nach Klasse statt nach Reihenfolge.
    - Der Vorstand verteilt die Karten nach Inhalt.
    - Das Menü rollt auch nach vielen Saisons nicht.
    - Der Stabmarkt gruppiert ab 11 Freien.
    - „◀ Alle Rollen“ setzt den Fokus zurück.
    - Der Karriere-Abschluss zeigt den Fokus auch bei 130 %.
  - **Bewusst gelassen:** Die Spielerkarte (eigen 1153 px, fremd 1214 px) bleibt rollbar. Beim fremden Spieler ist allein das Transferangebot 1034 px hoch. Kürzer ginge es nur durch Zerteilen oder Zuklappen des wichtigsten Formulars.
- **Nicht gelaufen:** Node-Tests. Zuerst laufen lassen sollten: `ui-zugang.js` (Regler mit Namen, Live-Fenster, Spielerkarte in Spalten), `ui-zwei-saisons.js` (Transfer- und Vertragsfelder, Saisonbilanz, Knopftexte mit ▶), `vorstand.js`, `schwierigkeit.js` (Ultimatum), `medizin.js`, `disziplin.js`, `leihe.js` (Verleihen zugeklappt) und `ansichten-rauch.js`.

### 9.12.2026: Lauf 43 und Verhandlungsgesichter übernommen, spät in der Saison nichts mehr zu scrollen (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Zusammengeführt:** Planer 07affa4. Darin: Lauf 43, Gesichter aus ComfyUI, Tests zu T42 und T43. Zwei Konflikte:
  - `vhFenster`: Meine Fassung behalten. Sie tauscht nur den Inhalt aus, der Fokus bleibt (IL6). Für das Gesicht nimmt sie jetzt `vhGesicht` des Planers. Im Browser geprüft:
    - Das Bild lädt.
    - Der Ausdruck wechselt mit der Laune: e2, nach dem Verhandeln e4, dann e6.
    - Der Fokus bleibt auf „Verhandeln“.
    - Bei 390 px stehen „−“, Betrag und „+“ in einer Zeile.
  - `tests/lizenz.js` 5a: Der Code ist auf beiden Seiten gleich, mein Kommentar bleibt.
- **Spät in der Saison bei 1280×720** (8.3., FCB und RWE gemessen): Keine Ansicht scrollt mehr die Seite.
  - **Pokal:** DFB-Pokal und Europapokal stehen nebeneinander, jede Karte scrollt für sich (`.pk-schirm`). Vorher scrollte die Seite um 310 bis 476 px.
  - **3. Liga:** Die Legende steht in einer Zeile wie bei der 1. und 2. Liga, und die Zeilen sind bei niedrigen Fenstern ohne Innenabstand. Vorher 57 px zu hoch. Hoffenheim II und Stuttgart II hießen „II (II)“. Die Markierung steht jetzt nur, wenn der Name nicht schon auf „II“ endet.
  - **Medien mit Interview:** „Interviews ausschalten“ steht in der Kopfzeile, der Hinweis im ⓘ. Die Gerüchteküche scrollt in ihrer Karte, solange ein Interview offen ist. Vorher 152 px zu hoch.
- **Einheitlich:**
  - Elfmeterschießen heißt überall „1:1 (3:0 i.E.)“ (neu `elfText`). Vorher gab es vier Schreibweisen, im Europapokal fehlte das Ergebnis ganz. Kalender und Konferenz zeigen aus Platzgründen weiter nur „i.E.“.
  - Dieselbe Schlagzeile an zwei Tagen steht in der Zeitung nur einmal, wie bei den Gerüchten.
- **Europapokal nach dem Aus:**
  - Vorher stand dort „Dein Verein spielt in der Champions League“, auch nach dem Aus als 35. der Ligaphase. Jetzt nennt der Satz Runde oder Platz (neu `euMeinAus`) bzw. den Titel.
  - Der Knopf „UEFA-Liste“ im Kader verschwindet nach dem Aus.
- **Schmales Fenster:** Alle 24 Ansichten bei 390 px auch spät in der Saison ohne Querscrollen. Die Kopfzeile der Finanzen bricht jetzt um, Bayerns Beträge liefen 8 px über.
- **Kleinigkeiten:**
  - Die Vorstand-Kachel im Büro sagt „🎯 Ziel: Platz 1“. Vorher las sich das wie der Tabellenplatz, dazu kam „unzufrieden … Der Vorstand ist unzufrieden“.
  - Die Kreditknöpfe heißen „+1 Mio € leihen“. `ui-zwei-saisons.js` klickt den neuen Text.
- **Prüfung IN, 3 Funde, alle behoben** (Details in `_konsistenzpruefung.md`):
  - Aus in der Qualifikation zum Europapokal.
  - Gerüchteküche mit der Tastatur erreichbar.
  - Elfmeterschießen auch in Relegation, Aufstiegsspielen, Kalender und „Letztes Spiel“ einheitlich.
- **Nicht gelaufen:** Node-Tests. Zuerst laufen lassen sollten: `werbung.js`, `ui-zugang.js` (Interview-Karte, Europapokal-Satz) und `ui-zwei-saisons.js`.

### 6.12.2026 abends: Welle 5i übernommen, Lauf 42, Prüfung IL, 1. und 3. Liga (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Zusammengeführt:** Welle 5i des Planers (eceae04, Lauf 42). Drei Konflikte, alle von Hand gelöst:
  - CSS: beide Teile behalten.
  - Zielgespräch: das Ergebnis als Karte, Fassung des Planers.
  - `weiterUI`: Fassung des Planers, dazu die Hinweis-Korrektur IK3.
- **Lauf 42, T42.1 bis T42.3:** im Browser nachgestellt, Antworten oben unter „Antworten zu offenen Funden“.
  - T42.3 (Neuladen): durch IJ1 schon behoben.
  - T42.2 (Gleichschritt): Der Test nimmt die Überlastung junger Spieler aus.
  - T42.1 (Kabinentest): Der Test setzt den Zähler des Konkurrenten zurück.
- **Prüfung IL, 8 Funde, alle behoben** (Details in `_konsistenzpruefung.md` und K35i §5):
  - Mit Lernstufen ließ sich kein Trikotsponsor mehr wählen.
  - Fehler in der Verhandlung: Laufzeit beim Stadionnamen, Sponsorentag, Gegenangebot, Fokus.
  - Zwei dringende Ereignisse am selben Tag gingen nicht nacheinander auf.
  - Siegprämie (vorläufig).
  - Textreste.
- **1. und 3. Liga spät in der Saison (8.3., gemessen):**
  - Mannschaft: Die Bildknöpfe stehen in der Kopfzeile neben AUTO. In einer eigenen Reihe schoben sie die Ansicht 68 px über den Rand.
  - Medien: Das Interview am Spielfeldrand geht über die ganze Breite, die Antworten stehen nebeneinander. Die Exklusivinterviews stehen in einer Zeile, doppelte Gerüchte nur einmal. Vorher 420 px zu hoch, jetzt nur noch 152, solange ein Interview offen ist.
  - Europapokal: Runden und „Deine Spiele“ im Format des Pokals, zum Aufklappen. Wer weiterkommt, steht fett.
  - Schmales Fenster: Die Verhandlungstabelle in der Post passt.
  - Es scrollen nur noch Pokal mit Europapokal (zwei Wettbewerbe), die 3. Liga mit 20 Vereinen (57 px) und Medien mit offenem Interview.
- **Nicht gelaufen:** Node-Tests. Der Planer sollte `werbung.js`, `kabine.js` und `lizenz.js` laufen lassen.

### 6.12.2026 mittags: Welle 5g übernommen, Scrollbalken und schmales Fenster, Prüfung IJ (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Übernommen:** Welle 5g des Planers (bb50d5d, Lauf 41), ohne Konflikt vorgespult. Alle statischen Prüfungen sind grün.
- **Kein Scrollbalken ohne Grund (W5g8, nachgemessen im Browser bei 1280 × 720):**
  - Kader scrollte um 2059 px, Training um 256 und Kabine um 37 als ganze Seite. Ursache war die unsichtbare Auswahl hinter den Reglern: Sie ragte aus den scrollenden Spalten heraus. Diese Spalten halten sie jetzt bei sich.
  - Fans: Die doppelte Überschrift ist weg, das Kopfbild ist bei niedrigem Fenster etwas flacher.
  - Tabelle: Bei niedrigem Fenster sind die Zeilen enger und die Liga-Knöpfe kleiner, alle 18 Vereine passen.
  - Danach scrollt keine der 24 Ansichten mehr. Die 3. Liga mit 20 Vereinen ist knapp darüber.
- **Mitten in der Saison (21.11., nachgemessen):**
  - Pokal: 2854 px zu hoch. Die Runden lassen sich jetzt aufklappen, offen ist nur die jüngste. Ältere Runden zeigen dein Ergebnis in der Kopfzeile, die Spiele stehen in Spalten mit fester Ergebnisspalte. Europapokal genauso. Ist dein Verein nicht dabei, bleibt alles zu.
  - Tabelle: 345 px zu hoch wegen 15 zweizeiliger Torjäger. Jetzt hat jeder Torjäger eine Zeile, der Verein steht als Wappen davor.
  - Medien: 74 px zu hoch. Die Zeitung zeigt die Gerüchte nicht mehr, die schon in der Gerüchteküche daneben stehen. Der Anlass („Der Co-Trainer geht hin.“) steht unter der Schlagzeile statt in der roten Dachzeile. Die Medienpolitik ist ein Umschalter wie überall: Vorher war der gewählte Knopf größer als die anderen.
  - Kabine: Die Kopfleiste mit drei AUTO-Schaltern und vier Knöpfen passt in eine Zeile.
  - Danach scrollt nur noch Pokal, weil der Europapokal darunter steht.
- **Schmales Fenster (T41.4):** Bei 390 px liefen Kader (+254 px), Kabine (+459) und Statistik (+75) seitlich über. Jetzt passen alle 24 Ansichten, die Kaderliste rollt in ihrem Kasten.
- **Fachwörter:** In wörtlicher Rede steht kein ⓘ mehr, vorher etwa im Fanforum.
- **Prüfung IJ, 7 Funde, alle behoben** (Details in `_konsistenzpruefung.md`):
  - 💡-Hinweise verschwanden nach dem ersten Zeichnen.
  - „Weiter“ aus 💡 übersprang „Sicher?“.
  - Derby- und Pokal-Szenen wurden nicht erkannt.
  - Kleinere Punkte zu Vorlesen, Fokus und einem Zeitungstext.
- **Prüfung IK, 6 Funde, alle behoben:**
  - Aufstellung bei 981 bis 1000 px Breite.
  - Aufgeklappte Pokalrunden blieben offen.
  - 💡-Hinweise wurden schon im Vorbericht als gesehen gezählt.
  - ✕ im 💡-Fenster.
  - Chips der Statistik.
  - Szene zum verlorenen Europapokalfinale.
- **Nicht gelaufen:** Node-Tests und die Playwright-Skripte des Planers. Hier gibt es kein Node.

### 5.12.2026 abends: Spielersuche, Titelmusik, Vorschläge im Vertrag (Zweig `mitarbeit/popolupo-w5c-daten`)

- **W5c10 Spielersuche (N26):**
  - Die Lupe im Kopf und „🔍 Alle Spieler“ in den Transfers öffnen ein Fenster: Suche nach Name oder Verein, Filter für Position und Liga (dein Verein, 1. bis 3. Liga, Ausland, vereinslos).
  - Die Tabelle zeigt Name, Position, Alter, Stärke (wie der Scout sie sieht), Verein, Liga, Marktwert und Vertrag. Es sind die 40 stärksten Treffer, deine Spieler sind gelb hinterlegt.
  - Ein Klick öffnet die Spielerkarte, dort regelt die Lernstufe das Kaufen.
  - Im Browser geprüft: Suche, Filter, Fokus, Öffnen, Knopf in den Transfers.
- **W5c9 Titelmusik (N1):**
  - Eine eigene kleine Hymne in G-Dur (8 Takte, 92 Schläge je Minute), erzeugt mit Web Audio wie die übrigen Klänge. Es gibt keine Datei und darum keine Lizenzfrage.
  - Sie läuft leise als Schleife auf dem Startbildschirm und im Einstieg. Unter dem Intro, im laufenden Spiel und im versteckten Tab ist sie aus.
  - In den Klang-Einstellungen gibt es den neuen Regler „Musik“ (`REGELN.klang.pegel.musik` 0,22).
  - Im Browser geprüft, mit Ton ohne Bedienung wie in der Windows-App (`jslauf.pl --ton`): Sie läuft, blendet ein, hält im Einstieg, ist nach „Neues Spiel“ aus und am Startbildschirm wieder da. „Ton aus“ stoppt sie.
- **K35e R4 Vorschläge im Vertrag:**
  - Gehalt (`vtVorschlag`), Handgeld und Laufzeit sind gestrichelt markiert, solange du sie nicht änderst. ↺ stellt den Vorschlag wieder her.
  - Die Laufzeit steht jetzt bei der Verlängerung und beim Kauf auf 3 Jahren (`vtLaufzeitVorschlag`). Ohne Abschlag für Junge und Ältere, vorher war es bei der Verlängerung 1 Jahr.
  - Zahlenregler zeigen „Vorschlag“ klein darunter wie die Knöpfe.
- **Taktiktafel (K35c N34):**
  - Auf dem Spielfeld der Aufstellung zeigen gelbe Pfeile die Laufwege und weiße gestrichelte Pfeile die Pässe, je nach Spielweise (Pressing, Ballbesitz, Konter, Flügelspiel, Mauern) und Ausrichtung.
  - Unter dem Feld sagt ein Satz, was das bedeutet. Rechts an jeder Reihe steht die Stärke des Mannschaftsteils (⚔ Angriff, ◆ Mittelfeld, 🛡 Abwehr, 🧤 Tor; Durchschnitt mit Frische und Form).
  - Das ist nur Anzeige, die Rechnung im Spiel bleibt gleich.
- **Prüfung IH:** 4 kleine Funde, alle behoben (siehe `_konsistenzpruefung.md`).
- **Node-Tests nicht gelaufen.**

### 5.12.2026: Lauf 39 ergänzt, T39.9 bis T39.12 (Zweig `mitarbeit/popolupo-w5c-daten`)

- **T39.9 Weibliche Form:** mit W5f5 erledigt (Zeitung, Kopf, Statistik, Boulevard und weitere, siehe unten).
- **T39.10 `ui-zwei-saisons` hängt:**
  - Hier nicht nachstellbar. In Edge laufen Einstieg, Präsident, Meldungen und drei Halte mit denselben Klicks in 2 s durch.
  - Der Test meldet jetzt jeden Schritt sofort auf stderr (`[ui-zwei-saisons 12 s] …`, alle 10 Halte). `page.evaluate` hat eine Zeitgrenze von 60 s, jede Aktion 45 s, und die Schleife über die Meldungen hat höchstens 30 Klicks.
  - Der nächste Lauf zeigt damit, wo es hängt.
- **T39.11 Lizenz auf dem Handy:**
  - Die Karte „Neue Lizenz“ hatte eine Tabelle mit `td{white-space:nowrap}`, darum war das Fenster bei 390 px 1149 px breit.
  - Jetzt bricht die Tabelle um (`fliess`), und `.ev-dlg` wird nie breiter als der Bildschirm.
  - In 390 px gemessen (Büro, Lizenz mit und ohne Lernstufen, B-Lizenz): kein Überlauf.
- **T39.12 Zahlenfelder:**
  - Die Zahl zwischen − und + hat jetzt einen dunklen Rand, ist fett und mittig. Gemessen in Kader, Verträgen, beiden Spielerkarten und Trainervertrag: kein blasser Rand mehr.
  - Der Regler in Finanzen hatte schon den dunklen Rand.
  - „Rückruf im Winter“ steht als Häkchen in einer Zeile.

### 5.12.2026: Welle 5f „Einstieg und Tour ohne Stolpern“ (K35f, W5f1 bis W5f5; Zweig `mitarbeit/popolupo-w5c-daten`)

- **W5f1 Gesicht aus Bildern (N97 bis N101):**
  - Du wählst Mann oder Frau, das Alter (30 bis 65 in 5er-Schritten) und den Hautton als 5 Farbfelder ohne Text.
  - Darunter stehen alle passenden Bilder zum Anklicken (4 bis 8). Haarfarbe, Frisur und Bart fallen weg, sie stecken im Bild. Für Frauen gibt es keinen Bart.
  - Das Bild folgt der Altersstufe (bis 39 das Bild mit 35, bis 49 mit 45, bis 59 mit 55, ab 60 mit 65). Der Würfel nimmt ein zufälliges Bild, Alter und Haut folgen ihm.
  - Das Spiel merkt sich das gewählte Bild (`S.mgrBild`). `S.mgrAus` hat Haar und Bart des Bildes für die gezeichnete Figur ohne Bilder.
  - Gemessen (480 Wahlen): Altersstufe und Haut passen zu 100 %, jeder Schritt beim Hautton ändert das Bild (176 von 176). Es steht kein „Ton 4“ und kein Bart mehr da.
- **W5f2 Vereinsauswahl (N102, N103):**
  - Zwei Reiter (1. und 2. Bundesliga, mit Pfeiltasten) mit je 18 Vereinen in 4 Spalten.
  - Rechts steht die Karte in fester Größe, vor der Wahl als grauer Platzhalter „Wähl einen Verein“. Sie zeigt das Wappen mit „gegr.“, ein Stadionbild mit 🏟️ Plätzen und 👥 Mitgliedern, die Erwartung als 🎯-Chip und einen Satz zur Lage.
  - Gemessen in Edge bei 1280×720 (innen 628 px hoch), 1366×768 und 1920×1080: nichts zu scrollen, Sprung beim Auswählen 0 px, keine Karte zu hoch (alle 36 Vereine).
- **W5f3 Tour (N107 bis N109):**
  - Ein Scheinwerfer dunkelt alles außer dem Ziel ab. Nur echte Klicks auf das Ziel wirken, das Ziel winkt beim Klick daneben. Klicks aus dem Code (Download, Dateiwahl) bleiben frei.
  - Die Blase steht mit einem Pfeil neben dem Ziel. Sie hat nur ein ✕ oben rechts, „Schritt überspringen“ fällt weg. Jeder Text beginnt mit „👉 Klick auf …“.
  - Die Aufstellung kommt in zwei Schritten: erst die Kachel, dann „Zieh einen von der Bank auf eine Position in der Startelf“. Die Ansicht sagt jetzt „Position“ statt „Platz“.
  - Nach jedem Schritt steht 1 s „✓ Gut!“ (`TOUR_GUT_MS`), erst dann kommt der nächste Schritt.
  - Kein Schritt öffnet von selbst ein Fenster. Sponsoren und Vorstand klickst du selbst an, das Zielgespräch führst du auf der Seite des Vorstands.
  - Im Browser mit Klicks bis Schritt 8 durchgespielt: Nach jedem Schritt gibt es genau ein Ziel, der Text ändert sich, und nach dem Tausch geht kein Sponsorenfenster auf.
- **W5f4 Präsident (N106):** „Später reden“ fällt weg. Erst wählst du eine Antwort, dann kommt „Weiter ▶“ in Gelb unten rechts. „Auf gute Zusammenarbeit!“ sagt der Präsident in seinem letzten Satz. Die UI-Tests antworten jetzt beim Präsidenten (`#ag-antw-0`).
- **W5f5 Artikel und weibliche Form (N104, N105):**
  - `daten/vereine.js` hat je Verein `art`, die Hilfe `mitVerein` bildet daraus „beim“, „bei der“, „bei den“ oder „bei“ (ebenso „zu“ und „von“). Beispiele: „Willkommen beim VfL Wolfsburg“, „bei der TSG Hoffenheim“, „bei den Würzburger Kickers“, „vom Halleschen FC“.
  - Vereine aus dem Ausland folgen einer Faustregel. 60 Texte nutzen die Hilfe.
  - Spielst du eine Frau, heißt es überall „Trainerin“ und „Teamleiterin“, in der Zeitung „eine neue Cheftrainerin“, beim Boulevard „ihre Villa“.
  - Suchlauf als Frau (Zeitung, Meldungen, alle Ansichten, 10 Tage): Es bleibt keine männliche Form, die dich meint.
- **Prüfskript `konzepte/_einstieg-pruefung.js`:**
  - Die Tour wartet jetzt `TOUR_GUT_MS` + 0,3 s je Schritt.
  - Teil A2 misst die neue Bildwahl, Teil C zeigt, was `mitVerein` daraus macht.
  - Teil A misst weiter `gesichtTrainerId`, also die Gesichter der Computer-Trainer, nicht mehr die Wahl im Einstieg.
- **Node-Tests und das Prüfskript nicht gelaufen** (hier kein Node). Bitte `_einstieg-pruefung.js`, `ui-zugang`, `ui-lernstufen`, `ui-zwei-saisons` und `_design-audit.js` laufen lassen.

### 4.12.2026 mittags: Intro mit neuer Szene 3 (Zweig `mitarbeit/popolupo-w5c-daten`)

- Das neue Intro des Planers (43,2 s, Szene 3 mit dem Torwart, der sich streckt) ist eingespielt. Am Code ändert sich nichts, denn die Obergrenze `darstellung.intro.max` liegt bei 60 s. Nur der Kommentar in `js/szenen.js` nennt die neue Länge.
- Im Browser geprüft (Bilder bei 29 bis 42,8 s): Szene 3 und das Titelbild sind da, die Länge stimmt. Zwei Fahnen erinnern noch an Länder: ein blaues Kreuz auf Weiß und Blau-Weiß-Blau quer.

### 4.12.2026: Welle 5e „Eine Oberfläche aus einem Guss“ (K35e, alle Pakete W5e1 bis W5e8; Zweig `mitarbeit/popolupo-w5c-daten`)

- **W5e1 Hauptknopf (R1):**
  - In Bauantrag, Angebot, Weiter zum Vertrag, Zielgespräch, Nebenquest, Karriere beenden, Kauf und „Trotzdem weiter“ steht der gelbe Knopf jetzt unten rechts. Die Nebenknöpfe stehen links daneben.
  - Ist der Knopf gesperrt, steht der Grund als „🪙 fehlen 11,0 Mio €“ daneben.
  - Beim Präsidenten steht „Später reden“ links.
- **W5e3 „Weiter“ (R6):**
  - Der Knopf heißt „Weiter ▶“. Darunter steht klein, bis wann es geht, zum Beispiel „bis Mo 6.7. · 🏃 Trainingsauftakt“ oder „bis morgen · 🤝 Gesprächswunsch“ (`HALT_SYM`).
  - Am Spieltag heißt er „⚽ Zum Anpfiff“.
  - Tour, Hilfe und Erinnerungen sind angepasst. `tests/ui-zugang.js` sucht den Knopf über `header .go`.
- **W5e5 Kopf (R9):**
  - Post, Spielstand und Einstellungen sind runde Symbolknöpfe mit 36 px, ohne Kachelrahmen.
  - Die Kachel „Tabelle“ hat keine Ziffern mehr im Bild, darum heißt sie in der Leiste nicht mehr „1“.
- **W5e6 Post (R8):**
  - Jede Nachricht hat rechts ein 🗑, oben steht „🗑 Gelesene löschen“. Nach dem Löschen bleibt der Fokus in der Liste.
  - Mit dem Öffnen der Post gelten alle Nachrichten als gelesen.
  - Offene Entscheidungen stehen links als Ereigniskarten und lassen sich nicht löschen.
- **W5e4 Erste Lizenz (R10):**
  - Neu ist `REGELN.lizenz.kacheln`: Statistik, Finanzen und Europapokal sind als Kachel bis zur C-Lizenz grau.
  - Der Europapokal ist früher offen, wenn dein Verein dort spielt.
  - Die Meldung nennt bei diesen Kacheln keinen Trainerstab. Die Belohnung der Hauptquest nennt die Kacheln mit.
  - Mit der ersten Lizenz offen: Kader, Aufstellung, Taktik, Kabine, Medizin, Tabelle, Spielplan, DFB-Pokal, Vorstand, Post, Zuhause. Das entspricht genau R10.
  - Fanartikel sind schon gesperrt: Sie stecken im Marketing (ab B-Lizenz) und im Fanshop-Bau (Stadion, ab Pro-Lizenz). Einen eigenen Bereich habe ich darum nicht gebaut.
  - In `tests/ui-lernstufen.js` steht die Finanzen jetzt bei „C-Lizenz“.
- **W5e2 Bedienelemente (R4), allgemein in `js/regler.js` (`wahlAufbauen`):**
  - Nach jedem Zeichnen (`render`, `ov`, `fensterInhaltSetzen`) wird jede Auswahlliste umgebaut:
    - bis 6 kurze Möglichkeiten zu Knöpfen;
    - sonst zu „◀ Wert ▾ ▶“ mit aufklappbarer Liste;
    - mit `data-wahl="kurz"` nur „Wert ▾“, für die Rollen in der Startelf.
  - Zahlenfelder und Schieberegler bekommen − und +.
  - Die Liste selbst bleibt unsichtbar im Dokument (`.wahl-quelle`, 1 px, Deckkraft 0). `onchange`, Formulare und `selectOption` in den Tests arbeiten weiter mit ihr.
  - `data-vorschlag` steuert die Anzeige:
    - unverändert: gestrichelt, mit „Vorschlag“;
    - geändert: voll, mit ● am Wert und ↺ zurück.
  - Vorschläge gibt es bisher für die Rolle (Grundrolle des Platzes), den Kapitän (`kapitaenWahl`) und den Eintrittspreis (Richtpreis).
  - Gesperrte Listen zeigen 🔒 und die Lizenz.
  - Gemessen in allen Ansichten: keine sichtbare Auswahlliste mehr, nichts läuft über.
- **W5e7 Ziel (R7):**
  - Ausführlich steht das Ziel nur noch beim Vorstand (Saisonziel, Zielgespräch).
  - In der Büro-Kachel, der Saisonnachricht, beim neuen Job, im Ergebnis des Zielgesprächs und in der Vorbereitung steht nur „🎯 Platz 2“ (`zielPlatz`).
  - Im Büro steht das Ziel einmal, in der Post nur im offenen Zielgespräch.
- **W5e8 Formate (R3):** `fmt()` und `zielPlatz` setzen geschützte Leerzeichen, darum trennt kein Umbruch die Zahl von der Einheit. Der abgeschnittene Zettel aus dem Bild ließ sich nicht nachstellen.
- **Im Browser geprüft** (jslauf, Bildschirmfotos): Bauantrag, Kopf, Post, Lizenz, Rollen, Kapitän, Eintrittspreis und Spielplan. **Node-Tests nicht gelaufen.** Bitte zuerst `ui-zugang`, `ui-lernstufen`, `ui-zwei-saisons` und `lizenz` laufen lassen, dazu `_design-audit.js`.

### 4.12.2026: Videos vom 4.12. und Lauf 38 (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Videos:** Die Entlassung zeigt jetzt den Clip (`darstellung.szenen.videos.szene_vorstand_entlassung`, immer), das neue Intro (39,5 s) läuft ohne Änderung. Die Studio-Clips bleiben ohne Einsatz (Fantasieschrift). Im Browser geprüft: Clip spielt 5,2 s, danach die Entlassung.
- **Zu Lauf 38:**
  - **T38.1:** `tests/gesichter-bild.js` leert für „Ohne Bilder“ die Liste (`sp`, `st`, `tr`).
  - **T38.2:** Positionsfeld in Transfers dunkler grün (`#1f7a43`, weiße Schrift 5,4 statt 3,4). Kader bei 115 %: Der Kasten um die Tabelle rollt nicht mehr selbst, die Kaderliste rollt (sie hat `tabindex`). Im Browser nachgemessen.
  - **T38.3:** Kein Satz, sondern ein Fehlalarm der Prüfung: Der Knopf „🧤 Zu null“ der Bestenliste traf `\bnull\b`, die Ausnahme galt nur für kleines „zu“. `tests/pruefungen.js` und `tests/fuzz-karrieren.js` nehmen jetzt `[Zz]u null` aus.
  - **T37.2** (Lizenz auf dem Handy +362): nicht nachgestellt. Mit 390 px Breite (per Zoom nachgebildet) läuft die Lizenz-Ansicht bei mir nicht über, weder mit noch ohne Lernstufen. Bitte, wenn es wieder auftritt, das breiteste Element nennen.
- **Node-Tests nicht gelaufen.**

### 3.12.2026 abends: Prüfung IE behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/karten.js` (Absturz in `karteChef`), `js/ablauf.js` (`agg` im Ergebnis).
- `js/szenen.js`: Konferenz mit Gesamtergebnis, Wetter nach dem Eintragen, Choreo bei Regen, Fokus, Testautomatik nur für Vollbilder.
- `konzepte/comfy/szenen_webp.py`, `tests/karten.js` (K16g mit einem Co-Trainer).
- Im Browser geprüft, **Node-Tests nicht gelaufen.**

### 3.12.2026 abends: Intro-Video und Clips (Zweig `mitarbeit/popolupo-w5c-daten`)

- Merge der Videos vom Planer (7badb4c).
- `js/szenen.js`:
  - `introZeigen`: Intro beim Programmstart, überspringbar, Ton nach Klang.
  - `szeneVideo` und `szeneVideoHtml`: Clips mit Vereinsfarbe als CSS-Filter.
- `js/start.js` (Aufruf), `js/fenster.js` (Zahnrad: Intro), `css/spiel.css`, `daten/regeln.js` (`intro`, `szenen.videos`).
- `daten/szenen.js` mit `vid`. Dazu `flutlicht-tools/bilderliste.pl` und `szenen_webp.py`.
- Im Browser geprüft, **Node-Tests nicht gelaufen.**

### 3.12.2026 abends: Szenen Runde 2 mit Wetter (Zweig `mitarbeit/popolupo-w5c-daten`)

- Merge der 475 Szenenbilder vom Planer (d5a16e4). `daten/szenen.js` neu aus dem Ordner (31 Szenen, 506 Bilder).
- `js/szenen.js`:
  - `szeneWetter`: Wetter des Tages aus Anstoßzeit, Monat und hash32.
  - `szeneId`: Runde 2 statt Runde 1, Fassung passend zum Wetter.
  - Anpfiff zu Hause bei Schnee im Winterstadion.
  - Trainingsauftakt als Szene.
- `daten/regeln.js`: `darstellung.szenen.wetter`.
- Im Browser über eine Saison geprüft, **Node-Tests nicht gelaufen.**

### 3.12.2026 abends: Prüfung ID behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/szenen.js` (`danach`, Fokus, Fehler abfangen, nur Browser ohne Automatik, Live mit Gesamtergebnis, Relegation, Auswärtsbus), `js/live.js`, `js/fenster.js` (Entlassung einmal je Tag, Konfetti und Lampe danach, `htmlOhneNr`), `js/ereignisse.js`, `js/saison.js`, `js/gesichter.js` (Maske aus zwei Kanälen, `st` wie Streifen bei alten Listen, `gesichtNaehe`, Frauen ohne Bart und Glatze), `js/stab.js`, `js/karten.js`, `js/start.js`, `daten/regeln.js`, `konzepte/comfy/gesichter_webp.py` und `szenen_webp.py` (`st`, Magenta enger), `tests/gesichter-bild.js`. Im Browser geprüft, **Node-Tests nicht gelaufen.**

### 3.12.2026 abends: UI-Test zwei Saisons nimmt eine Nebenquest an und kauft ein Auto (K35d-karriere §6; Zweig `mitarbeit/popolupo-w5c-daten`)

- `tests/ui-zwei-saisons.js`: Knopf „Machen wir“ in der Post, dann Zuhause → Auto → Kleinwagen → Kaufen, prüft Privatkonto und Besitz. **Nicht gelaufen.**

### 3.12.2026 abends: Geschichten zu Villa und Sportwagen (K35d-karriere §5; Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/karriere.js` `privatGeschichten` nach jedem Ligaspiel (über `questSpiel`), Regeln `geschichten`. Im Browser geprüft. **Node-Tests nicht gelaufen.**

### 3.12.2026 abends: Abschlussseite der Karriere (K35d-karriere §6 Nr. 4; Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/karriere.js` (`karriereAbschluss`, `karriereBeenden`, `karriereWeiter`, `karriereNeu`, `karriereVermoegen`), Knopf in den Einstellungen und nach der Entlassung (`js/fenster.js`), Laden zeigt die Seite bei beendeter Karriere (`js/start.js`), CSS `.ka-*`. Bildschirmfoto geprüft. **Node-Tests nicht gelaufen.**

### 3.12.2026 abends: W5d15 Szenen Teil 3 (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/szenen.js` (`szeneStudio`, `szenePause`), `js/ereignisse.js` (Ereigniskarte im Studio), `js/fenster.js` (Winter- und Sommerpause), CSS. Bildschirmfoto mit dem echten Studio-Bild. **Node-Tests nicht gelaufen.**

### 3.12.2026 abends: Die Bilder des Nutzers im Spiel (Zweig `mitarbeit/popolupo-w5c-daten`)

- Merge des Planers (6ecd7d0: 430 Gesichter, 31 Szenen; f4b3ba3: Video-Workflows). `js/gesichter.js` `gesichtFilter`: einfache Bilder per SVG-Filter umgefärbt, Streifen haben Vorrang (`GESICHTER.st`, `SZENEN.st`). `daten/gesichter.js` und `daten/szenen.js` aus den Ordnern (`flutlicht-tools/bilderliste.pl`). Bildschirmfotos: Kader Dortmund, Sieg-Szene Freiburg. **Node-Tests nicht gelaufen.**

### 3.12.2026: W5d15 Szenen Teil 2 (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/szenen.js` (`szeneAnpfiff`, `szeneNeuzugang`, `pkKopfbild`), Hooks in `js/live.js` (Anpfiff, eigenes Tor), `js/aktionen.js` (Unterschrift), `js/presse.js` (Kopfbild). Im Browser geprüft: Anpfiff nur bei Heimspielen, nicht im Testspiel, Wochenregel, Schalter aus. **Node-Tests nicht gelaufen.**

### 3.12.2026: Prüfung IC behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/gesichter.js` (Merker je Liste, gleiche Haarfarbe zuerst, `GS_TR_HAAR`, Stimmung, eindeutige ids), `js/stab.js` (Frauen im Stab, `stabRolle`), `daten/namen.js` (`VORNAMEN_W`), `daten/regeln.js` (`RST.frauen`, `nameW`), `js/start.js` (Mann oder Frau), `js/karriere.js` (Einer von uns, Bleib cool), `js/saison.js` (Quests nach der Entlassungsprüfung), `js/ansichten.js` (Stadion), `js/szenen.js`, CSS. Im Browser geprüft (jslauf), **Node-Tests nicht gelaufen.**

### 3.12.2026: W5d15 Szenen und Überblendungen, Teil 1 (K35d §8; Zweig `mitarbeit/popolupo-w5c-daten`)

- Neu: `js/szenen.js` (`szeneZeigen`, `szeneKopf`, `szeneAbpfiff`, `szeneSaison`, Schalter `szenenLesen`/`szenenSetzen`), `daten/szenen.js` (leer, bis Bilder da sind), `konzepte/comfy/szenen_webp.py` (nicht gelaufen), CSS `#szene`, `.sz-kopf`. Regeln `REGELN.darstellung.szenen`.
- Anlässe: Abpfiff (Konferenz, Live), Saisonende, Entlassung, Rücktritt, neuer Job, Halbzeit-Panorama, Kopfbild Fans. Mit Testbildern geprüft, **Node-Tests nicht gelaufen.**

### 3.12.2026: W5d14 auf die Namen von `gesichter_bauen.py` umgestellt (Zweig `mitarbeit/popolupo-w5c-daten`)

- Merge des Planers (W5d15 Szenen, `gesichter_bauen.py`, Nachtrag). `js/gesichter.js`: Schlüssel `h_f_Frisur_b` wie im Python-Skript, Rückfall nach Frisurnamen, Trainer mit Phänotyp aus dem Nachtrag. `gesichter_webp.py` liest die neuen ids. Mein `gesichter_bauen.js` entfällt. `tests/gesichter-bild.js` angepasst. Im Browser geprüft (alle 1008 echten Spieler treffen ihren Schlüssel), **Node-Tests nicht gelaufen.**

### 3.12.2026: Drei weitere Nebenquests (K35d-karriere §3.2; Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/karriere.js`: „Einer von uns“, „Bleib cool“, „Verkauf mit Gewinn“, Belohnung Medienklima, `questEreignis(was,x)`. Hooks in `js/presse.js` (`pkAbschluss`) und `js/transfers.js` (`verkaufAbschluss`, Inland und Ausland). Regeln `RKR.quests.lohn`, `verkaufMinKader`. Im Browser geprüft (jslauf), **Node-Tests nicht gelaufen.**

### 3.12.2026: Prüfung IB behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/karriere.js` (Quests nur, wenn machbar: `nqRest`, `nqHeimBis`, Frist in der Saison, `questSaisonEnde`; Feiern erst nach Annahme; Warnung bei Minus), `js/zuhause.js` (Urlaub einmal je Saison, Spende und Elektroauto einmal, Anzeige danach, ids), `js/vorstand.js` (`lizenzGehaltFaktor`), `js/lizenz.js`, `js/finanzen.js` und `js/start.js` (Juli-Gehalt), `js/saison.js` (Quests beim Vereinswechsel und Saisonende), `js/tour.js`, `js/kachelwand.js`, `tests/karriere.js`. Im Browser geprüft (jslauf), **Node-Tests nicht gelaufen.**

### 3.12.2026: W5d14 Gesichter als Bild aus ComfyUI (K35d §7; Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/gesichter.js`: `gesichtZuege`, `gesichtMerkmale`, `gesichtKandidaten` (Rückfall), `gesichtFassung` (kein Gesicht doppelt im Kader), `gesichtTrainerId` (Trainer und Stab), `gesichtBild` (SVG mit vier Feldern, Vereinsfarbe, Kragen, Wappen); `gesicht()` nimmt das Bild, wenn es eins gibt. Schalter `REGELN.darstellung.gesichtBilder`.
- Neu: `daten/gesichter.js` (leer, bis Bilder da sind), `konzepte/comfy/gesichter_bauen.js`, `konzepte/comfy/gesichter.jsonl` (374 Zeilen, ersetzt den Vorrat nach Raster), `konzepte/comfy/gesichter_webp.py` (nicht gelaufen), `tests/gesichter-bild.js` (nicht gelaufen). Anleitung in `konzepte/comfy/prompts.md` §5.
- Im Browser geprüft (Seed 4711): alle 1532 Spieler mit Bild, kein Gesicht doppelt, 200 Gesichter in 5 ms. **Node-Tests nicht gelaufen.**

### 3.12.2026: Statistik einer Saison auf einem Bildschirm (Lauf 37, offener Teil; Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/statistik.js` `stSaisonSchirm`: links die Bestenliste mit Knöpfen (Tore, Vorlagen, Scorer, Noten, Zu null) und den Europa-Torjägern, rechts der eigene Kader; beide Spalten scrollen für sich, die Seite nicht. Knöpfe für Saison und Liga im Kopf. Bild bei 1280×720 geprüft. **Tests nicht gelaufen.**

### 3.12.2026: N74 Stadion als Zeichnung (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/ansichten.js`: `stadionPlan` neu nach der Look-Studie (`stInnen`, `stFans`, `stPoly`, `stReihen`, `stKranGross`), Teile als `stTeil` wie bisher. **Tests nicht gelaufen.**

### 3.12.2026: Prüfung IA behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- Tests `ui-zwei-saisons` (Knöpfe statt Auswahllisten, Mannschaftsausflug, ⓘ aus dem Text) und `karten` (neuer Text). `js/tour.js` Schritt 5 nach dem Schließen der Hauptquest, `closeOv` zeichnet die Blase, `kartenWahl` ohne Klick auf Gewähltes, Restwörter in `finanzen.js`, `kabine.js`, `regeln.js`, `karten.js`. **Tests nicht gelaufen.**

### 3.12.2026: W5d5 Teil 2b, Zuhause (Zweig `mitarbeit/popolupo-w5c-daten`)

- Neu `js/zuhause.js` (`ZH`, `zuhauseAnsicht`, `zuhauseBild`, `zhWahl`, `zhKaufen`, `zhSpende`, `zhLaufend`, `zhPause`), Ansicht `V.zuhause`, Tab `zuhause`, Kachel mit Bild, Regeln `RKR.privat.zuhause`; `privatMonat` zieht die laufenden Kosten ab. **Tests nicht gelaufen.**

### 3.12.2026: W5d5 Teil 2a, Nebenquests und Privatkonto (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Neu:** `js/karriere.js` (`NQ`, `nqS`, `questSpiel`, `questWoche`, `questEreignis`, `nqAnnehmen`, `nqAblehnen`, `nqAngebotKarte`, `nqMini`, `nqListe`, `privatS`, `privatBuchen`, `privatMonat`, `monatNetto`, `privatMini`), in `index.html` nach `js/lizenz.js`. Regeln `REGELN.karriere` (`RKR`).
- **Eingehängt in:**
  - `ablauf.js`: Liga, Pokal, Woche.
  - `finanzen.js`: Monatserster.
  - `aktionen.js`: Mannschaftsausflug, Aufrücken.
  - `werbung.js`: Sponsorentag.
  - `vorstand.js`: Abfindung.
  - `ereignisse.js`: Ereignis `nebenquest`.
  - `kachelwand.js`: Trainerkarte.
  - `lizenz.js`: Questfenster, Gehalt mit neuer Lizenz.
  - `start.js`: Privatkonto beim Start.
- **Neuer Test** `tests/karriere.js`. Stand in `konzepte/K35d-karriere.md` §8. **Tests nicht gelaufen.**

### 3.12.2026: W5d7 Texte nach K35d-texte (Zweig `mitarbeit/popolupo-w5c-daten`)

- Ersetzungen aus §3 bis §6 in `daten/presse.js`, `daten/karten.js`, `daten/regeln.js` und 13 Dateien unter `js/`; Stand in `konzepte/K35d-texte.md` §9. `tests/abwerben.js` Nr. 6 vergleicht mit „Letzter Transfertag“.
- Neu `daten/begriffe.js` (in `index.html` nach `daten/texte.js`), `begriffeMarkieren` in `js/fenster.js`, aufgerufen nach `erklaerungenFalten` in `render`, `ov` und `fensterInhaltSetzen`. **Tests nicht gelaufen.**

### 3.12.2026: Lauf 37, T37.1 bis T37.6 (Zweig `mitarbeit/popolupo-w5c-daten`)

- **T37.1:** „Nein danke“ hat die id `ag-nein`. `ui-zugang`, `ui-zwei-saisons` und `ui-lernstufen` wählen es, beenden die Tour, leeren `S.auf`; `tabClick` schließt auch Fenster mit `.ag-kopf` (Meldungen, Ereignisse, Ergebnis).
- **T37.2:** Hauptquest am Handy einspaltig (`minmax(min(170px,100%),1fr)`).
- **T37.3:** Tour Schritt 5 gilt mit dem Öffnen der Hauptquest (`tourMeldung('lizenz')` in `showLizenz`); über einem fremden Fenster blendet sich die Sprechblase aus.
- **T37.4:** Zurück auf den Vorschlag sagt „Gut, dann bleibt es bei meinem Vorschlag“, dazwischen „Etwas mehr Geld als vorgeschlagen gibt es trotzdem“.
- **T37.5:** Neuer Filter „💰 bezahlbar“ (`TF.bez`, am Anfang an): nur Spieler, deren Ablöse ins Transferbudget passt. „Alles zurücksetzen“ schaltet ihn aus. Chips kürzer (≤ 1 Mio, bis 21, 22–29, ab 30, auf der Liste), damit die Filter in einer Zeile bleiben.
- **T37.6:** Will er nicht wechseln, steht in der Akte gleich „🚫 Will nicht wechseln“ (gesperrt). Im Gespräch steht der Schieber nie unter deinem letzten Gebot (`TG.letzt`).
- **T37.7:** Lernziel, Umschulung und Kaderrolle sind Knopfgruppen (`kartenWahl` in `js/fenster.js`, gelb = gewählt, Hinweis beim Überfahren), Tribüne und „fest auf die Bank“ Umschaltknöpfe (ids `tribchk`, `bankchk` bleiben), „Eigenschaften: noch unbekannt“ mit Hinweis. Vertrag und Leihe behalten ihre Formularfelder (Tests nutzen `#yrs`, `#ext`). **Tests nicht gelaufen.**

### 3.12.2026: Prüfung HZ behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/vorbereitung.js` Teilung nur am Satzende, `js/ereignisse.js` kein Ergebnis für die Lizenzkarte und `ereignisFokus`, `js/lizenz.js` Fokus nach „Alles Freie selbst machen“. **Tests nicht gelaufen.**

### 3.12.2026: Prüfung HY behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/lizenz.js`: `LZT`, `lizenzWerWas`, `lizenzAuto` und `lizenzAllesSelbst` zeichnen die Einstellungen neu, `data-f` an den Schaltern, Hinweis zum Abschalten, `aria-label` an „Hingehen“, Feier verzögert. `js/fenster.js`: Tabelle auch ohne Lernstufen. `js/aktionen.js`: `stabEinstellen`, `extend`, `tsAnfragen`, `lagerBuchen` zählen die Aufgabe nach dem Erfolg. **Tests nicht gelaufen.**

### 3.12.2026: W5d12 Teil 3, Text in Fenstern (Zweig `mitarbeit/popolupo-w5c-daten`)

- Einstellungen (`js/fenster.js`: Datenquellen in `details`, zwei Erklärungen mit `data-falten`), „Vor dem Saisonstart“ (`js/vorbereitung.js`: Stand sichtbar, Rest im ⓘ), fremde Spielerkarte (`js/beziehungen.js`, Reisekosten in `js/ansichten.js`), `js/statistik.js`. Messung mit `flutlicht-tools/fensterdichte.pl`. **Tests nicht gelaufen.**

### 3.12.2026: N59 Antwort auf jede Entscheidung (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/ereignisse.js`: `ereignisOeffnen` merkt `newsZ` am Fenster (`__n0`), `ereignisNachRender` zeigt nach einer Entscheidung `ereignisErgebnis` (Fenster `.ev-erg` mit `#ev-ok` und ✕) oder eine Einblendung. Tests: `evWeg`, `evWegLz` und `tests/vor-tag-ende.js` schließen auch `#ev-ok`. **Tests nicht gelaufen.**

### 3.12.2026: W5d12 Teil 2, Text weg nach der Schwelle aus HU (Zweig `mitarbeit/popolupo-w5c-daten`)

- 15 Leerstand-Zeilen ohne Satzpunkt (`ansichten.js`, `statistik.js`, `berater.js`, `karten.js`), Status in `fenster.js`, `training.js`, `vertraege.js`, Leihen-Regel mit `data-falten` (`leihe.js`). Nur Text, keine Regeln. **Tests nicht gelaufen.**

### 3.12.2026: W5d5 Teil 1 Hauptquest (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/lizenz.js`: `showLizenz` als Hauptquest (Titel enthält weiter „Weg zur …“ für `ui-lernstufen`), `lizenzHingehen`, `lizenzTabelle` (unter „Über das Spiel“), `questFeier` aus `aufgabe`. „Lernstufen abschalten“ bleibt im Fenster. **Tests nicht gelaufen.**

### 3.12.2026: Prüfung HX behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `trainerGesicht` nach `js/gesichter.js`, `ueberDasSpiel` nach `js/fenster.js` (der Rauchtest lädt `js/start.js` nicht; CI cc5c53a hatte deshalb 10 Probleme).
- `js/ansichten.js`: Stadionbild ohne Klick auf Ausgebautes, `role="group"`, `bauFortschritt` ab Baubeginn, `bauPhaseText`, `bauAntrag` bei vollem Ausbau nur mit Haken, Fanartikel mit `merchFaktor`; Markt: Beobachtungsliste sortiert, `trAngebot` nur mit `frei`, `aufgabe` nach `kaufRunde`. `js/start.js`: Namensgrenze 40, Fokus im Vornamen. **Tests nicht gelaufen.**

### 3.12.2026: W5d1 Teil 1 Startbildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/start.js`: `renderStart` neu (`.start-held`, `.start-k`, `details.start-laden` mit „Spielstand laden“ wie bisher für `ui-sicherung`), `ueberDasSpiel` in den Einstellungen (`js/fenster.js`). **Tests nicht gelaufen.**

### 3.12.2026: Prüfung HW behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/vorstand.js`: `z.ziel` nur bei offenem Gespräch verschieben, mit Grenze. `js/ansichten.js`: feste `id`s an allen Knöpfen des Markts und des Stadions, Beobachtungsliste ohne Filter, Liste mit Namensknöpfen, keine eigene Akte, `darf` mit Aufgabe erst in `trBieten`. `js/live.js`: Sichern nachholen (`L.sichernOffen`). **Tests nicht gelaufen.**

### 3.12.2026: W5d2 Einstieg (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/start.js`: `EIN` mit `vor`, `nach`, `aus`; `einNameGeaendert`, `einNameWurf`, `einMerkmal`, `einMerkmalWurf`, `einAus`, `trainerGesicht` (auch `js/kachelwand.js`), `EIN_LAGE`, `zielKurz` 2. Liga feiner, Bildkarten, „Anpfiff!“. Das Feld `#mgr` ist jetzt der Nachname, die UI-Tests füllen es wie bisher. **Tests nicht gelaufen.**

### 3.12.2026: N52 Zeitung als Zeitung (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/start.js`: `ztKopf` und neue Zeitung in `geschichteZeigen` (Klassen `.zt-*`). `js/ansichten.js`: `V.presse` zeigt die Schlagzeilen als Zeitungsseite (`ztSchlag`). Nur Aussehen, keine Regeln geändert. **Tests nicht gelaufen.**

### 3.12.2026: W5d11 Nachwuchs später (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/kachelwand.js`: Kachel mit `spaet`, `kwSichtbar` (Wand und Schnellwahl), `kwNeu` mit „Neu!“, `S.kwNeu` beim Öffnen. Die UI-Tests öffnen eine nicht sichtbare Kachel über `kachelOeffnen`. **Tests nicht gelaufen.**

### 3.12.2026: W5d10 Stadion als Bild mit Bauantrag (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/ansichten.js`: `V.stadion` neu (`STF`, `bauKarte`, `stadionPlan(t,klick,ohneBau)` mit anklickbaren Teilen und Kran, `gelaendePlan`, `bauFortschritt`, `bauNachher`, `bauKennzahl`, `bauAntrag`, `bauBestaetigen`, `baFakt`). `js/stadion.js`: `anlagenKarte` entfernt.
- `startBuild` bleibt die Spielfunktion (Tests rufen sie direkt), die Oberfläche ruft nur noch `bauAntrag`.
- Tests: `ui-zwei-saisons` klickt `button[data-bau]` und `#ba-ja`; Rauchtest „Bauantrag Stadion“. **Tests nicht gelaufen.**

### 3.12.2026: W5d9 Teil 2 Angebot als Gespräch (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/ansichten.js`: `trAngebot` öffnet das Gespräch (`TG`, `trGespraechZeigen`, `trGebotAnzeigen`, `trBieten`, `trGespraechAbbruch`, `trKaufHindernis`, `trSportchef`); `trBieten` geht dieselben Schritte wie `offer` Schritt 1 ohne Bonus und Tausch (`kaufRunde`, `konkurrenzKauf`, `verhandlung(p).einig` mit `raten`). `trVertragZeigen` öffnet die Karte beim Vertrag.
- `js/fenster.js`: Nach der Einigung steht in der Karte wieder „Ablöse in Raten“ (`#raten`, vorbelegt aus dem Gespräch); vorher zahlte `offer` nach einer früheren Einigung immer sofort.
- Rauchtest „Angebot als Gespräch“. **Tests nicht gelaufen.**

### 3.12.2026: Prüfung HV behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/live.js`: `liveHalte` lässt eine Verletzung gewinnen; `liveHalten` (aus `liveTab` und `liveRaus`) beendet das Warten, die Leiste zeigt dabei „Pause“; der Wechselknopf prüft `G.wechselFrei` und die Bank; `liveSichern` merkt `L.gesichert`, das Sichern im Takt höchstens alle zehn Sekunden; `details.lv-alle` mit `LIVE.alleOffen` und Fokus; Statistikbalken mit Klasse `gast`.
- `css/spiel.css`: `.lv-sp` mit Spalte für das Gesicht. `js/vorstand.js`: `zwischenbilanz` und `zielSenkenAntrag` verschieben `z.ziel` mit.
- **Tests nicht gelaufen.**

### 3.12.2026: W5d9 Teil 1 Transfermarkt als Markt (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/ansichten.js`: `V.transfer` neu mit `trTreffer`, `trKarte`, `trAkte`, `trSterne`, `trNotiz`, `trFilter`, `trReset`, `trMerken`, `trAngebot`, `trKarteGanz`; `TF` (`js/hilfen.js`) mit `alt`, `sort`, `ans`, `merk`; `RU.transferKarten`. `openP` leitet auf dem Transfermarkt nicht mehr um, die Karte geht als Fenster auf. `askPrice` braucht keine Stammelf-Menge, die Berechnung für alle Vereine ist weg.
- `js/fenster.js`: `erklKopf` setzt Überschrift und ⓘ in eine Zeile, wenn die Überschrift in einem Raster steht; ⓘ an Band-Überschriften oben rechts.
- Tests: `ui-zwei-saisons` klickt die Filterknöpfe (`[data-tf-lg]`, `[data-tf-pos]`, `[data-tf-max]`, `[data-tf-alt]`, `[data-tf-sort]`, `[data-tf-ans]`, `[data-tf-land]`), Karten `.tm-k[data-pid]` mit `data-spanne`, Akte `.tm-akte button.tm-gross`; `ansichten-rauch` prüft Karten, Akte und Liste. **Tests nicht gelaufen.**

### 3.12.2026: Prüfung HU behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/fenster.js`: `erklaerungenFalten` faltet nur echte Erklärungen (zwei Sätze oder ab 80 Zeichen, `data-falten` erzwingt), das ⓘ heißt `.erkl-i` und steht neben der Überschrift. `weiterUI` ruft `tourTag` (`js/tour.js`), die Tour endet mit dem nächsten Tag; „Schritt überspringen“ an jedem Schritt ohne eigenen Knopf.
- `js/vorstand.js`: Zielgespräch mit `z.ziel`, wirkt erst in `zgAbschluss`; Zusage mit der letzten Geduld ist eine Einigung; `t0` bei der ersten Antwort, `b0` vor dem Handschlag; Überschrift `.zg-titel`.
- Statuszeilen mit `data-bleibt` (Ruf, Nebenziele, Gespräche, Einzeltraining, Trefferzahl, Pokaltermine, Forderung im Vertrag, Jugendkader).
- Neuer Test 10b in `tests/vorstand.js`. `ui-zwei-saisons` findet `h2:text-is("Jugendkader")` wieder. **Tests nicht gelaufen.**

### 3.12.2026: W5d13 Live-Spiel (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/live.js`: `liveHalte` setzt `L.haltArt`; `liveTick` hält nur kurz an (`L.weiterT`, `RL.weiterNach`), außer bei Verletzung; `liveStop` löscht den Zeitgeber. `liveSteuer` mit `TEMPO_SYM`, `liveTempo`, `liveWechselOeffnen`, `liveWechselRest`. `liveTicker` mit `liveZeitstrahl` (`EV_SYM`), `liveStat` als Balken, `liveHalbzeit` als Kabinen-Szene (`ANSP_BILD`), Gesichter und Blinken im Wechsel-Reiter. `regeln.js`: `live.tempo.sehrschnell`, `live.weiterNach`.
- Texte der Knöpfe „Bis zur Halbzeit“, „Zum Abpfiff“, „rein“, „raus“ und die Klasse `.lv-ansp` bleiben, die UI-Tests finden sie wie bisher. **Tests nicht gelaufen.**

### 3.12.2026: W5d6 Teil 1 Büro und W5d12 Teil 1 Text weg (Zweig `mitarbeit/popolupo-w5c-daten`)

- Büro (N63): `postKnopf()` im Kopf, links nur Trainerkarte (Lizenz als Symbole, `AUFGABE_ICON`) und nächstes Spiel, `wandAnpassen()` nach `render` und bei `resize`, `.wrap` bis 1600 Pixel. `ui-zugang` erwartet drei Felder und den Umschlag.
- Text (W5d12): `erklaerungenFalten(wurzel)` in `js/fenster.js`, aufgerufen in `render`, `ov`, `fensterInhaltSetzen`; schwebender Hinweis `#tip`. Mehrere Absätze bekamen `class="dim"`, die Vorlagen im Training ihre Erklärung im `title`. Tests, die solche Sätze im Seitentext suchen, finden sie jetzt nur noch im `data-tip` des ⓘ. **Tests nicht gelaufen.**

### 3.12.2026: W5d4 Zielgespräch als Gespräch (Zweig `mitarbeit/popolupo-w5c-daten`)

- `zielgespraechKarte` neu: `zgVorbereiten` (S.zg bekommt runde, geduld, laune, satz, t0, b0), `zgAntwort('ja'|'mehr'|'weniger')`, `zgAbschluss`, `zgErgebnisZeigen`, Zufall für das Tiefstapeln je Runde (`strom('zielgespraech',Saison,Verein,Runde)`). `nebenzielTauschText` ohne Prozent, `nebenzielTauschen` antwortet mit einem Satz.
- Zeitung: Schlagzeile mit Verb (`ZIEL_SATZ` mit `{v}`), kein festes Ziel. Büro: „Ziel: kommt im Zielgespräch“, solange es offen ist. Tour Schritt 7 schließt das Ergebnisfenster nicht mehr. **Tests nicht gelaufen.**

### 3.12.2026: W5d3 Teil 1, erster Tag (Zweig `mitarbeit/popolupo-w5c-daten`)

- N56: `sponsOffers` und `werbungOffen` unterschreiben nicht mehr sofort; `pickSponsor` geht auch mit Lernstufen; vor dem Spiel `sponsorAuto` (Automatik) oder das erste Angebot; `werbungVorSpiel` fasst alles in eine Meldung, der Stadionname bleibt ohne Verlängerung (`stadionNameBleibt`). Tests `lizenz` und `werbung` (12, 26) angepasst.
- N53: Gespräch mit dem Präsidenten als `S.auf`-Eintrag mit `dialog` (`begruessungAntwort`, `begruessungWeiter`), `gesicht` kennt `laune` (Brauen, Mund), `vorstandLaune()`.
- N54: Vorstellung des Co-Trainers (`coWerte`). N57: neue Datei `js/tour.js` (in `index.html`), Tour mit `tourStarten`, `tourMeldung` aus `kaderWahl`, `setSlot`, `pickSponsor`, `tagBeenden`; `tourZeichnen` nach `render()` und `ov()`. UI-Tests beenden die Tour nach den Meldungen. **Tests nicht gelaufen.**

### 3.12.2026: Welle 5d, kleine Punkte und Lauf 36 (Zweig `mitarbeit/popolupo-w5c-daten`)

- Stand des Planers bis a03da28 übernommen (K35d, PLAN Welle 5d, Lauf 36, Studie Version 5).
- N61 Knopf „Nächste Lizenz jetzt holen“ entfernt (`lizenzHolen` bleibt für Tests). N64 Kader und Transfermarkt haben immer einen Spieler gewählt. N65 Rückfrage beim Schließen der Windows-App, vorher speichern (`desktop/main.js`; Tests schalten sie mit `FLUTLICHT_OHNE_RUECKFRAGE` ab). N72 Zeile und Name in der Spielerkarte brechen um. N55 „Trainerstab“ statt „Stab“ in allen Texten.
- Lauf 36: T32.2 `postGelesen` speichert; T36.3 Belastung nur einmal, Form ohne Komma; T36.4 „Vorbereitung“ im Ausblick vor dem ersten Ligaspiel; T32.1 Kaderliste und Spielfeld mit `tabindex`. Tests: T36.1 Menü nach `vor-tag-ende`, T36.2 Fenster vor „◀ Büro“ schließen, T35.2 erwartet das Dateiwappen (REGELN ist eingefroren). **Tests nicht gelaufen.**

### 3.12.2026: Post auf einem Bildschirm, Prüfung HS behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- Post (Lauf 35: 3,1 Bildschirme): links Offenes, letztes Spiel und Sportgericht, rechts die Nachrichten, jede Spalte scrollt für sich.
- Meldungen, die auf das Büro verwiesen („Deine Entscheidung steht im Büro“, „Im Büro hingehen …“), nennen jetzt die Post.
- HS1 `SPALTEN` für das Merken der Scrollstelle, HS2 Transfermarkt nur bei offener Kachel, HS3 `tabindex` und `role="region"` an Spielplan und Nachrichten, HS4 Laufplan im Trainingsstreifen, HS5 `lzSchloss` für Bereiche ohne Automatik. **Tests nicht gelaufen.**

### 3.12.2026: W5c14 Teil 1 (Runde 4 des Nutzers) und Funde aus Lauf 34 und 35 (Zweig `mitarbeit/popolupo-w5c-daten`)

- Stand des Planers bis 6952eab übernommen (K35c §11, Studie Version 4, Testprotokoll Lauf 34 und 35).
- N39 „Tag beenden“ nur im Büro (`hdr`); N35 Transferbudget unter dem Kontostand; N41 „Medizin“, N43 „Medien“ mit Zeitung (`medienSchlagzeilen`); N37 Ausblick neu (`ausblickWochen` über `meinSpiel`/`paarung`, Grund ohne Spiel aus `pauseAm`); N38 Lizenzweg bis zur A-Lizenz; N36 `formZeile()`; N40 `stab` aus `KACHELBILDER`.
- T35.1 `pruefungen.js` prüft Dateiwappen auf ihre Datei; T35.2 `ui-zugang` prüft das eigene Wappen ohne Dateiwappen; T35.3 neuer Helfer `tests/vor-tag-ende.js` in `desktop`, `offline`, `ui-sicherung`, `live-neuladen`, `ui-lernstufen`, `ui-zwei-saisons`; T35.4 `seed` ohne `evGes`.
- T35.6 Aufgabentext, T35.7 Überschrift „Vorstand“, Kaderstärke als ganze Zahl. **Tests nicht gelaufen.**

### 3.12.2026: Prüfung HR behoben, W5c13 Teil 12 Spielplan (Zweig `mitarbeit/popolupo-w5c-daten`)

- Kader: `KF.sel` gilt nur für Spieler im Kader; `openP` für einen fremden Spieler auf dem Kader öffnet den Transfermarkt mit ihm. Nach Marktwert sortiert steht der Marktwert statt der Stimmung.
- `ereignisVerdraengt` fragt `window.event` statt des Fokus. `render()` gibt den Fokus zurück (id, sonst Name in der eingebetteten Karte).
- Finanzen: Monatssatz nur im Fenster, Einlage auch ohne Buchungen. Training: Urlaubstage im Streifen, Satz in der Sommerpause.
- Spielplan: zwei Karten als Spalten (`.zwei-schirm`). **Tests nicht gelaufen.**

### 3.12.2026: W5c13 Teil 11, Nachwuchs auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `V.nachwuchs`: drei Spalten `.nw-sp` (scrollen für sich) mit den bisherigen Karten; Überschriften und Knöpfe unverändert, also auch die Tests (`Stufe 4`, `Zweite Mannschaft`). **Tests nicht gelaufen.**

### 3.12.2026: W5c13 Teil 10, Stadion auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `V.stadion` neu mit `stadionPlan(t)` (SVG, Name nicht `stadionBild`, das gibt es schon im Startbildschirm). Ausbau-Knöpfe `.opt` wie bisher (Texte für die Tests gleich), nur wenn der Bereich frei ist. `anlagenKarte` zeigt gesperrt das Schloss und keine Knöpfe.
- `stadionKacheln` entfernt. **Tests nicht gelaufen.**

### 3.12.2026: W5c13 Teil 9, Finanzen auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `V.finanzen` neu: Kopf mit Konto, Saldo, Prognose, AUTO (Eintrittspreis, Kredit), Fenster „Monate“ (`finanzenKarte(false)` über `DLG_INHALT.finanzen`). Links die Bilanz nebeneinander (`.fi-bilanz`), Mitte Eintrittspreis (`#price` wie bisher), rechts Konto und Kredit mit denselben Knöpfen, darunter `finanzenKarte(true)` ohne Monatstabelle.
- `finanzKacheln` und die Karte „Sponsoren & TV“ entfernt (TV-Gelder stehen unter der Bilanz). **Tests nicht gelaufen.**

### 2.12.2026: Prüfung HQ behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- Ereignisse: `ereignisNeu(alt,jetzt)` vergleicht die Teile des Anlasses; nur ein neuer Teil lässt ein Ereignis wieder aufgehen, Weggefallenes wird still gemerkt. `ereignisVerdraengt` greift nicht, wenn der Fokus im Ereignisfenster lag.
- Post zeigt die Sportgericht-Karte, solange kein Antrag offen ist. `regeln.js`: `marketing.tab` und `sponsor.tab` sind `sponsoren`, ebenso „Hingehen“ in der Vorbereitungsliste.
- AUTO-Schalter mit Bereich im Namen, Werbeflächen als Gruppen mit benannten Knöpfen, Fankultur-Aufschlüsselung, Hinweis zum Sponsorentag, Erklärungen in der Kabine. **Tests nicht gelaufen.**

### 2.12.2026: W5c13 Teil 8, Kader auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `V.kader` neu: Liste links (`.kd-liste`, Zahlen statt Balken), Karte rechts (`spielerHtml(id,true)`, Auswahl `KF.sel`, `kaderWahl`). `openP` wählt im Kader rechts aus wie im Transfermarkt; das Kreuz der eingebetteten Karte hebt die Auswahl der jeweiligen Ansicht auf. UEFA-Liste als Fenster (`kaderDialogInhalt`).
- `kaderKacheln` entfernt. Tests: `ui-zugang` prüft die Karte im Kader und öffnet das Spielerfenster für Fokus und Escape jetzt aus der Kabine; Rauchtest mit `KF.sel`. **Nicht gelaufen.**

### 2.12.2026: W5c13 Teil 7, Training auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `V.training` neu: Kopf mit Einheit von heute, Frische, AUTO für die Vorlage, Fenster „Eigene Vorlage“ (`dialogZeigen`, `trainingDialogInhalt`). Links die Vorlagen (`.opt` mit `<b>`, wie die Tests sie suchen), Mitte sieben Tage mit Punkten (`.tg-tag`, `TG_PUNKTE`), Belastung, Einzeltraining; rechts Sommerpause, Testspiele, Trainingslager als Karten.
- `trainingKacheln` entfernt. Angesehen bei 1280×720. **Tests nicht gelaufen.**

### 2.12.2026: Prüfung HP behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- Transfermarkt: `openP` wählt dort den Spieler in der rechten Spalte (`trWahl`), keine zweite Karte mit denselben ids. Fenster über `dialogZeigen` (`trDialogInhalt`), werden nach jedem Zeichnen erneuert. `TF.sel` gilt nur für den Spielstand, in dem er gewählt wurde, und fällt beim Vereinswechsel weg.
- `render()` behält die Scrollstelle der Spalten (`main .as-spalte`), solange die Ansicht gleich bleibt.
- Stab: Knöpfe mit Rolle und Name, Kacheln als Gruppe, Fenster „Was die Rollen tun“.
- CSS: `display:grid` beim Transfermarkt wieder da (fehlte seit b2d5b04).
- Tests: `ui-zwei-saisons` (Suchauftrag im Fenster, `.tr-tab`, Spalte Verein, leeres `#msg`), Rauchtest mit eingebetteter Karte und den Fenstern. **Nicht gelaufen.**

### 2.12.2026: W5c13 Teil 6, Kabine auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `V.kabine` neu: Kopf mit Gesprächen der Woche, AUTO (Kapitän, Gespräche, Rollen), Fenster für Gesprächswünsche (Ereignis), Teamprämie, Zusagen, Beziehungen. Links die drei Anzeigen, Ansprache (`[data-ans]`), Teamevent, Kapitän (`#kapsel` nur, wenn frei); rechts die Spielerliste.
- Fenster mit erneuertem Inhalt jetzt allgemein: `dialogZeigen(titel,art,teil)` und `dialogNachRender()` mit `DLG_INHALT` (Aufstellung, Kabine) statt `aufstDialogNachRender`.
- `kabineKacheln` entfernt. Tests: `ui-zwei-saisons` nutzt `[data-ans]`, `lizenz` prüft Schloss statt Satz in der Kabine, `ui-lernstufen` akzeptiert ein Schloss mit der Lizenz. **Nicht gelaufen.**

### 2.12.2026: W5c13 Teil 5, Sponsoren auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- Neue Ansicht `V.sponsoren` (Tab `sponsoren`, in `TABS`). Die Kachel Sponsoren führt dorthin, bei offenen Angeboten mit dem Ereignisfenster darüber (`kachelOeffnen` kann jetzt Seite und Fenster).
- Kopf mit fester Summe, AUTO für Werbung und Marketing, Angebote, Nachverhandeln, Sponsorentag (`sponsorenTagDialog`). Links vier Werbeflächen als Kacheln (`.sp-fl`), Mitte Werbewert, Mitglieder, Fankultur, Trikot, Online-Shop, rechts Kampagnen.
- `marketingKarte` ist weg, das Stadion zeigt kein Marketing mehr; die Kachel Stadion hängt nur noch am Bereich `stadion`. Folge (vorläufig): Mit Lernstufen öffnet sich die Seite Stadion erst mit der Pro-Lizenz statt mit der B-Lizenz, wie es der Grundsatz „gesperrte Seiten sind nicht zu sehen“ (HN8) verlangt. `ui-lernstufen` erwartet das jetzt.
- UI-Tests kennen „Sponsoren“ in `NAV` und `TABS`. Angesehen bei 1280×720, passt ohne Scrollen. **Tests nicht gelaufen.**

### 2.12.2026: Prüfung HO behoben (Zweig `mitarbeit/popolupo-w5c-daten`)

- Ereignisse: `S.evGes` merkt sich je Ereignis den Anlass (Angebot, Verfahren, Karte, Gesprächswunsch). Ein neuer Fall geht wieder auf. Sportgericht nur bei einem Antrag mit Frist, Werbung nur bei offenen Flächen, Trainerkarte als Warnung nur in der Post. Ein Fenster, das ein Ereignis verdrängt, macht es wieder „ungesehen“.
- `tab()` schließt ein offenes Ereignisfenster; Erinnerungen vor „Tag beenden“ öffnen das Ereignis statt des Büros.
- Aufstellung: kleine AUTO-Schalter in den Überschriften (Formation, Spielweise, Einsatz, Rollen), Schützen gesperrt mit Schloss, Fenster der Aufstellung wird nach jedem Zeichnen erneuert. Die Kachel Taktik springt zur Formation.
- Tests `ui-lernstufen`, `ui-zwei-saisons`, `ui-zugang`, `lizenz` angepasst. **Noch nicht gelaufen** (kein Node.js hier).

### 2.12.2026: W5c13 Teil 4, Trainerstab als Mannschaftsumfeld (Zweig `mitarbeit/popolupo-w5c-daten`)

- `V.stab` neu: Wappen in der Mitte (`.stab-mitte`), je Platz eine Kachel (`.stab-k`, 16 Plätze aus `RST.rollen`), freie gestrichelt mit „Besetzen“, fehlende Pflicht rot. Bild je Rolle aus den Kachelbildern (`STAB_BILD`).
- `stabMarkt(r)`: vereinslose Mitarbeiter als Fenster, wahlweise nur einer Rolle. `stabEinstellen` schließt das Fenster danach.
- Angesehen bei 1280×720, passt ohne Scrollen.

### 2.12.2026: W5c13 Teil 3, Transfermarkt auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `openP` ist geteilt: `spielerHtml(id,inline)` baut die Karte, `openP` zeigt sie als Fenster. Auf dem Transfermarkt steht die Karte des gewählten Spielers (`TF.sel`) rechts eingebettet, mit „Auswahl aufheben“ statt „Schließen“.
- `V.transfer`: Kopf mit Fenster, Kader und Fenstern (`trDialog`), links Filter und Liste mit denselben Kennungen wie bisher (`#tf_pos`, `#tf_lg`, `#tf_max`, `#tf_q`, `#tf_list`, `tr.click`, `td.str`), rechts die Karte. Die vier Kacheln oben sind weg.
- **Fehler behoben:** `wertSicht` rechnete bei Spielern mit echtem Marktwert (`p.mwf`) den Faktor auf die geschätzte Stärke, Schlotterbeck kam so auf 150 Mio. €. Jetzt wird der Faktor umgerechnet, zum Start gilt der echte Wert.
- Angesehen bei 1280×720.

### 2.12.2026: W5c13 Teil 2, Büro auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- `V.buero` in zwei Spalten (`.buero.bs`): links Trainerkarte, nächstes Spiel mit Woche und Ausblick, Posteingang; rechts die Kachelwand und drei schmale Felder (`bueroKacheln(d,teil)` mit „post“ und „info“). Jede Spalte scrollt für sich, die Seite nicht.
- Kacheln im Büro kleiner (acht je Reihe bei 1280), Trainerkarte quer mit dem Gesicht links. Die alten Hilfsvariablen für Sponsor, Angebote und Hinweise sind aus `V.buero` entfernt (stehen in js/ereignisse.js).
- Angesehen bei 1280×720 mit Lernstufen: rechte Spalte ganz sichtbar, links scrollt die Spalte zu Woche und Posteingang. `ui-zugang` findet weiter `.oben .trainer` und vier `.kacheln .kachel`.

### 2.12.2026: W5c5 Ereignisse als Fenster (Zweig `mitarbeit/popolupo-w5c-daten`)

- `js/ereignisse.js`: Liste `EREIGNISSE` aus Schlüssel, Titel, Bild und Karte. `ereignisOeffnen` zeigt ein Fenster. `ereignisNachRender` läuft am Ende von `render`: ein offenes Fenster wird nach einer Entscheidung neu gezeichnet oder geschlossen, sonst geht ein neues Ereignis einmal auf. Das geschieht nur im Büro, nicht im Spiel, nicht über einem anderen Fenster und nicht bei offenen Meldungen.
- Gemerkt in `S.evGes` (neues, freiwilliges Feld im Spielstand). Fällt ein Ereignis weg, wird es frei.
- Büro: kein Kartenraster mehr. Offene Entscheidungen stehen als Zeilen im Posteingang, die Seite Post zeigt sie oben unter „Offen“, die Kachel Post zählt sie mit.
- `sponsorWahlKarte`, `angeboteKarte` und `hinweiseKarte` sind aus `V.buero` herausgelöst. Telefon und Sponsoren-Kachel öffnen das Fenster.
- Rauchtest: Zeilen und Post, jedes offene Ereignis als Fenster, Aufgehen nach dem Zeichnen. UI-Tests schließen die Fenster mit „Später“. Nicht gelaufen.

### 2.12.2026: W5c13 Teil 1, Aufstellung und Taktik auf einem Bildschirm (Zweig `mitarbeit/popolupo-w5c-daten`)

- Neues `V.aufst` nach der Look-Studie: Kopfleiste (Gegner, AUTO, Beste Elf, Fenster für Schützen, Erklärung und Vorschlag), drei Spalten mit eigenem Scrollen (Startelf, Bank und Nicht im Kader links; Spielfeld und Vergleich in der Mitte; Formation als Bilder, Ausrichtung, Einsatz, Spielweise, Einstellung als Schalter rechts).
- Neue Helfer: `formationBild`, `autoKnopf` (AUTO je Bereich über `lizenzAuto`, gesperrt als Marke mit Schloss), `aufstDialog`, `segmente`.
- Die Schnellwahl im Kopf der Ansichten ist etwas kleiner, der Titel wird nicht mehr abgeschnitten.
- Angesehen mit `schau.pl aufst` und `aufst-lern` bei 1280×720: Die Seite passt, nur die rechte Spalte scrollt bis zur Spielweise.
- UI-Tests umgestellt: ui-lernstufen (Sperren über fehlende Schalter und das Schloss), ui-zwei-saisons (Klicks statt Auswahllisten). Nicht gelaufen.

### 2.12.2026: W5c12 Interesse statt „Bedarf anderer Vereine“ (Zweig `mitarbeit/popolupo-w5c-daten`)

- N28: Statt der Vereinsliste mit „Lücke, zahlt mehr“, „und 40 weitere“ und „154 Vereine im Ausland“ zeigt die Spielerkarte ein Barometer in vier Stufen (`interesseStufe`, `interesseKarte` in js/transfers.js, Schwellen `REGELN.transfers.interesse`, vorläufig) und höchstens zwei Zeitungsschnipsel aus der Gerüchteküche zu diesem Spieler.
- Rauchtest: Karte „Interesse“ ohne Vereinsliste. Angesehen mit einem eigenen Ablauf und einem Beispielgerücht.

### 2.12.2026: W5c11 Spielerkarte Runde 2 (Zweig `mitarbeit/popolupo-w5c-daten`)

- Nach der Rückmeldung des Nutzers N27 bis N31 (K35c §8): Schlösser mit Satz beim Überfahren statt Lizenz-Sätzen (`lzSchloss` in js/lizenz.js), Stimmung als Gesicht mit Richtung und bis zu drei Gründen als Marken (`stimmungGesicht`, neue `stimmungKarte`), Wechselwunsch als Marke, Rolle und Selbsteinschätzung in einer Zeile, Pflichtspiele ins Profil, Lernplätze als Marke, gesperrte Transferkarte bei fremden Spielern weg.
- N30 behoben: `openPHalten(id)` in js/aktionen.js zeichnet die Spielerkarte neu und hält die Scrollstelle des Fensters, für Tribüne, Bank, Kaderrolle, Umschulung und Pate.
- Angesehen mit `schau.pl spieler-lern` und einem eigenen Ablauf mit „Alles frei“. Die Tests suchen `#krsel`, `#tribchk`, `#bankchk`, „Gespräch führen“ und `#gmsg`, alles noch da.

### 1.12.2026 nachts: echte Wappen im Spiel (Zweig `mitarbeit/popolupo-w5c-daten`)

- Auf Wunsch des Nutzers liegen die Wappen jetzt in `bilder/wappen` (Claude, 2d305c9): 56 deutsche (Kürzel), 78 aus England, Spanien, Italien, Frankreich (Transfermarkt-ID).
- `flutlicht-tools/wappen-liste.pl` schreibt `daten/wappen.js` (`WAPPEN_ECHT`): welche Kürzel eine Datei haben und welcher Auslandsverein (Name aus `daten/ausland.js`) welche ID. Nur Namen und Zahlen.
- `wappenDatei` und `wappenVon` in js/ansichten.js: zuerst das eigene Wappen des Spielers, dann die Datei aus `bilder/wappen`, sonst das erzeugte Wappen. `wappen(id)` kennt jetzt auch Auslandsvereine (ab 2000): Sie zeigen ihr Wappen überall, wo `wappen` oder `chip` sie zeichnet (Spielkarte, Tabellen im Europapokal).
- Schalter `REGELN.darstellung.echteWappen` (false: wie vorher). Die Grenze im localStorage (T34.1) betrifft die Dateiwappen nicht.
- Angesehen mit `schau.pl verein`: alle 36 Wappen im Raster richtig. Dabei behoben: Fokusrahmen um die Frage, „Mönchengladbach“ mit weichem Trennstrich.
- Die übrigen 130 Auslandsvereine behalten das erzeugte Wappen, weitere Teams und Wappen erst in Version 2.0 (PLAN §8).

### 1.12.2026 nachts: W5c2 Teil 2, Führung und Lizenzweg, dazu 6 Kachelbilder (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Führung durchs Büro (N2):**
  - Nach den Meldungen des ersten Tages fragt der Co-Trainer „Kurze Führung?“. „Überspringen“ beendet sie, „Ja, zeig’s mir“ startet die fünf Schritte: Kachelwand, Tag beenden, Aufstellung, Trainerkarte, Speichern und Einstellungen.
  - In jedem Schritt steht der Teil in einem gelben Lichtkegel (`.tut-spot`, abgedunkelte Seite, Fenster unten), „Führung beenden“ geht jederzeit.
  - Die Seite scrollt nur, wenn der Teil nicht schon zu sehen ist.
  - Am Zahnrad gibt es „Führung starten“ (`fuehrungStarten`).
  - Alles läuft über `S.auf` (Einträge mit `tut` und `frage`). Die UI-Tests klicken sie mit `#ag-weiter` durch.
- **Lizenz als Weg (N13)** auf der Trainerkarte:
  - Teamleiter, C, B, A, Pro als Marken mit dem aktuellen Schritt.
  - Darunter „Für die C-Lizenz: x von y Aufgaben“ mit ✓ oder ○ je Aufgabe und den fehlenden Pflichtspielen.
  - Dazu die Bilder der Kacheln, die mit der nächsten Lizenz frei werden.
- **Kachelbilder:**
  - 8 neue aus dem Gratis-Kontingent, 6 eingebaut: Trainerstab, Kabine, Kader, Aufstellung, Taktik, Nachwuchs. Damit sind es 10 von 23.
  - Tabelle und Spielplan hatten Fantasieschrift und kommen mit neuem Motiv ohne Schrift (Seed 31) noch einmal.
- Alles mit `schau.pl fuehrung` und `fuehrung3` angesehen.
  - Ein Hinweis zum Werkzeug: Ist die Seite gescrollt, zeichnet Edge headless feste Ebenen versetzt. Fotos mit Lichtkegel darum mit hohem Fenster machen (zum Beispiel 1280 × 1500).

### 1.12.2026 abends: W5c7 Kader und Gespräche (Zweig `mitarbeit/popolupo-w5c-daten`)

- **N21:** Auf der Spielerkarte stehen keine gesperrten Auswahllisten und Formulare mehr neben bedienbaren.
  - Ist ein Bereich nach der Lizenz noch zu, steht dort ein Satz, wer ihn führt und ab welcher Lizenz er frei wird. Betroffen sind Kaderrolle, Lernziel, Umschulung, Gespräche, Transferliste, Vertrag, Verleihen und bei fremden Spielern Angebot und Ausleihen.
  - Tribüne und Bank erscheinen nur, wenn die Aufstellung frei ist (ab dem Teamleiter immer).
- **Gespräch als Fenster** (`gespraechDialog`, `gespraechAusfuehren` in js/aktionen.js):
  - Erst das Thema als große Knöpfe mit Hinweis, dann die Haltung, dann die Antwort mit „Zur Spielerkarte“.
  - Themen mit Zusage erscheinen erst ab der Lizenz für Zusagen.
  - Wochenzähler und Glaubwürdigkeit stehen weiter darunter.
  - `gespraechUI` bleibt für ältere Aufrufe.
- Im Kopf der Statistik ist der Knopf „Vergleichen“ wieder lesbar.
- Angesehen mit `schau.pl spieler-lern` (Teamleiter) und `schau.pl gespraech`.
- `ui-zwei-saisons` ist auf den neuen Gesprächsweg umgestellt. Nicht gelaufen.

### 1.12.2026 abends: W5c6 Spielerprofil neu (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Kopf** (`spielerKopf` in js/fenster.js):
  - links Gesicht (96 px), Position und Name;
  - darunter eine Zeile mit Position, Land, Alter, Größe, Fuß und bei Jungen den Talentsternen;
  - darunter Marken (`zustandChips`): Verletzung und Sperre (rot), „Noch 1 Gelbe in der Liga bis zur Sperre“ (gelb, nur wenn sie droht, nach `RD.gelbsperre`), bei der Nationalmannschaft, Form (gut, normal, schwach), Selbstvertrauen, Integration, Deutsch, Berater, letzte Note und Verletzungen in zwei Jahren. Jede Marke hat einen erklärenden Satz im Hinweis;
  - rechts Wappen, Verein, „Vertrag bis 2027 · seit 2022“, groß der Marktwert, darunter das Gehalt.
- **Leistung** (`leistungKarte`): Tabelle der Saison mit Symbolen (Spiele, Tore, Vorlagen, Gelb, Rot, Minuten) für Liga und DFB-Pokal, dazu Gesamt. Darunter ein Satz zur Karriere seit Spielbeginn.
  - „Ligatore“, „Einsätze“ und „Gelbe Karten: Liga · Pokal“ sind aus dem Kopf verschwunden (N15, N17).
  - Gelesen wird `p.kt` direkt, nicht über `gelbe()`, weil das den Spielstand beim Anzeigen ändert.
- **Fähigkeiten und Zustand** (`faehigkeitenKarte`, N14): Stärke, Form, Frische, Kondition, Spielpraxis und Belastung als schmale Balken.
  - Die Farbe richtet sich nach der Höhe, bei der Stärke nach dem Kaderschnitt.
  - Der Wert steht rechts, die Erklärung als Satz im Hinweis (N18).
  - Der Regler für die Belastung bleibt.
- **Karten mit farbigem Kopf** (N19): Profil, Transferliste und Vertrag braun, Stimmung rot, Leistung und Statistik blau, Fähigkeiten grün.
- **Einsatzzeit** (N20): „15 % (erwartet 15 %)“ ist weg. Spielt er deutlich weniger als erwartet, steht „Er erwartet mehr Spielzeit.“, die Zahlen im Hinweis.
- Mit `schau.pl spieler` angesehen. Der Rauchtest prüft die Karte weiter (Geboren, Größe, im Verein seit).

### 1.12.2026 abends: W5c2 Teil 1, Meldungen des ersten Tages gehen auf (Zweig `mitarbeit/popolupo-w5c-daten`)

- Wunsch des Nutzers: Am Anfang dürfen einige Meldungen kommen, aber sie sollen aufgehen und eine nach der anderen weggeklickt werden, und es müssen nicht 9 sein.
- **Vorher:** drei Meldungen zur Begrüßung (Vorstand, Lizenz, Tipp) und sechs vom Stab. Dazu zählten Werbeverträge, Stadionname und Sponsor, der Sponsor kam doppelt.
- **Jetzt drei, nacheinander als Fenster nach der Zeitung:**
  1. Vorstand mit Saisonziel, mit dem Gesicht des Präsidenten.
  2. Co-Trainer mit Lizenz und Tipp in einem, mit seinem Gesicht. Der Hinweis „Trikotsponsor wählen“ kommt nur, wenn die Wahl offen ist.
  3. „Der Stab hat schon erledigt“ als Liste.
- „Weiter ▶“ zeigt die nächste Meldung, „Los geht’s“ schließt. Danach zählen sie als gelesen, die Zahl an der Post ist 0.
- Nach dem Neuladen gehen offene Meldungen wieder auf. Esc schließt, der Rest steht in der Post.
- Allgemein über `S.auf` und `aufgehenZeigen` in js/fenster.js, für W5c5 wiederverwendbar.
- Rauchtest und die drei UI-Tests klicken die Meldungen weg.
- Mit Bildschirmfotos aus `schau.pl` angesehen. Das Fenster ist jetzt schmal und weiß wie ein Brief.

### 1.12.2026 abends: Aussehen aus dem zweiten Durchgang und Bildschirmfotos ohne Node (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Übernommen von Claude (Planer):**
  - f5cb90e: Aussehen in einem zweiten Durchgang mit viel mehr Merkmalen. Ein Foto fehlt jetzt bei nur noch 35 statt 1363 Spielern.
  - a701ae7: ein eigener Abgleich `daten/quellen/abgleich-spieler.csv`, mit demselben Ergebnis wie meiner.
- **`daten/spieler-tm.js` neu erzeugt.** Das Aussehen hat jetzt 13 Werte:
  - Haut, Haarfarbe (auch grau), Haarlänge, Haarstruktur;
  - Extra: Seiten kurz, Dutt, Zöpfe, Irokese;
  - Geheimratsecken;
  - Bart: Stoppeln, Schnauzer schmal oder breit, Ziegenbart, beides, Ring, Vollbart;
  - Bartfarbe, Brauenfarbe, Brauendicke, Gesichtsform und Augen.
- **`js/gesichter.js`:**
  - `echtesAussehen(p)` liest das neue Format und das ältere mit 5 Werten aus Spielständen vom 1.12.
  - `frisurEcht` wählt die Frisur aus Länge, Struktur und Extra.
  - Neu sind Ziegenbart, breiter Schnauzer, eigene Bart- und Brauenfarbe, Brauendicke, Gesichtsbreite und echte Augenfarbe.
  - Was nicht erkannt wurde, wird weiter gewürfelt.
- **Neues Werkzeug `flutlicht-tools/schau.pl`.** Es macht Bildschirmfotos des Spiels mit dem vorhandenen Edge (headless): Start, Gesicht, Verein, Spielweise, Zeitung, Büro mit und ohne Lernstufen, Spielerkarte, Kader oder ein eigener Ablauf.
  - Damit konnte ich die Gesichter (Galerie mit 46 echten Spielern), den Einstieg, die Zeitung, das Büro und die Spielerkarte selbst ansehen. Alles wie gedacht.
  - Gesehen und behoben:
    - „Borussia Mönchengladbach“ lief aus seinem Knopf.
    - Wolfsburg hieß in der 2. Liga „Spitzenverein“, jetzt „Einer der Favoriten der Liga“.
    - Im Sommer fehlte bei „Diese Woche kein Gegner“ der Hinweis aufs erste Spiel, wenn es mehr als vier Wochen weg ist.
- **Aufgefallen, für die nächsten Pakete:**
  - Zum Start warten 9 Nachrichten (W5c2).
  - Die Spielerkarte zeigt noch „Einsatzzeit 15 % (erwartet 15 %)“, große Balken mit Untertiteln und umbrechende Gelbe Karten (W5c6).

### 1.12.2026: W5c4 Wochenleiste mit Ausblick und Prüfung HM (Zweig `mitarbeit/popolupo-w5c-daten`)

- **W5c4 (N9):**
  - Steht in den nächsten 7 Tagen kein eigenes Spiel an, zeigt das Büro unter der Wochenleiste die Notiz „Diese Woche kein Gegner. Das nächste Spiel ist am …“.
  - Darunter schmal die vier Wochen danach. Je Woche sieht man das Wappen des Ligagegners, bei Pokal, Testspiel und Europapokal das Kürzel, sonst „kein Spiel“. So sind im Sommer die Wochen Vorbereitung bis zum Pokal gleich zu sehen.
  - Der Rauchtest prüft den Ausblick am ersten Tag.
- **Prüfung HM (lesend, echte Spielerdaten 34ea402), alle Funde behoben:**
  - Mittel, HM1: Vertragsstimmung, Gehaltsneid, Berater, Gehaltsforderungen und Verlängerungen maßen weiter an der alten Formel. Spieler mit umverteiltem Gehalt wären sofort „unterbezahlt“ gewesen, und Svanberg wäre nach einem Jahr aufs alte Gehalt zurückgefallen.
    - Jetzt gilt überall `marktGehalt(p)`: das Gehalt des Modells mal dem Gehaltsfaktor vom Start (`p.gf`).
    - Der Faktor wird wie der Marktwert je Saison halb so stark.
    - Spieler ohne echte Daten sind unverändert.
  - Beidfüßig nur für Feldspieler mit freiem Platz.
  - „Im Verein seit“ nur ohne Wechsel im Spiel.
  - Grau wird gewürfelt, wenn der Wert fehlt.
  - Der Installer nimmt die CSV-Rohdaten nicht mehr mit.
- **Nachtrag, Fehler aus HM1 behoben:** Der Rauchtest im Bau von d7d2cbe brach ab mit „Identifier 'gehaltFaktor' has already been declared“.
  - Den Namen gab es schon in js/finanzen.js (Gehaltsverzicht). Im Browser hätte welt.js dadurch gar nicht geladen, das Spiel wäre auf 5c62113 und d7d2cbe nicht gestartet.
  - Umbenannt in `echtGehaltFaktor`.
  - Neues Werkzeug `flutlicht-tools/global-doppelt.pl` findet Namen, die in zwei Skripten von index.html auf oberster Ebene deklariert sind. Es läuft ab jetzt vor jedem Push, jetzt ohne Fund.

### 1.12.2026: W5c3 Büro entschlackt (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Unter der Kachelwand stehen nur noch vier Felder (N11).** Jedes hat seinen Kopf in der Farbe seiner Gruppe:
  - Posteingang (rot, Medien);
  - Tabelle (blau, Spielbetrieb);
  - „Vorstand und Ziel“ (braun, Verein): Platz, Saisonziel und Stimmung des Vorstands;
  - „Mannschaft“ (grün): wer fehlt und die Stimmung, der Link führt zu den Ärzten oder in die Kabine.
- **Weggefallen sind:**
  - Kontostand, er steht oben im Vereinsschild (N10);
  - Training, das liegt hinter seiner Kachel;
  - Transfers: Das Fenster ist jetzt ein gelbes Band „Fenster offen bis 1.9.“ an der Kachel Transfers (N11), die Zahl der Angebote steht wie bisher an der Kachel;
  - Letztes Spiel, das steht in der Post.
- **Die Legende der Farbgruppen ist weg (N8).**
- **Gesperrte Kacheln sind blass und tot (N7):**
  - heller grauer Grund, gestrichelter Rand, Bild grau und blass, dunkle Schrift (Kontrast wie HJ4);
  - keine Bewegung und kein Schatten beim Überfahren, kein Hand-Zeiger;
  - ein Klick öffnet die Seite nicht mehr, sondern meldet kurz: „Transfers kommt mit der C-Lizenz. Bis dahin erledigt das der Stab.“ (`aria-disabled`).
  - Das gilt auch für die Dinge in der Büro-Szene.
- **Test:** `ui-lernstufen` erwartet bei gesperrten Bereichen jetzt diese Meldung statt des Hinweises auf der Seite. Hier nicht gelaufen.

### 1.12.2026: W5c1 Einstieg als Szene (Zweig `mitarbeit/popolupo-w5c-daten`)

- Statt des Formulars gibt es jetzt einen Ablauf mit vier Schritten (N3). Jeder Schritt ist ein Bildschirm mit „◀ Zurück“, „Weiter ▶“ und der Schrittleiste oben:
  1. Name;
  2. Gesicht: ◀ ▶ würfelt ein neues Trainergesicht. Es steht im Spielstand (`S.mgrGs`) und erscheint auf der Trainerkarte. Ohne Wahl ist das Gesicht wie vorher;
  3. Verein: die Wappen als Raster nach 1. und 2. Bundesliga. Ein Klick zeigt eine Karte mit Lage, Erwartung, Stadion und Region;
  4. Spielweise: Schwierigkeit und Lernstufen als große Knöpfe, der Seed unter „Mehr“.
- Danach baut das Spiel die Welt und zeigt eine Zeitungsseite, den „Flutlicht-Kurier“ vom 1. Juli (N4):
  - Schlagzeile mit dem Saisonziel in Worten, zum Beispiel „VfL Wolfsburg: Trainer soll sofort zurück in die Bundesliga“;
  - Foto aus Trainergesicht und Wappen, zwei, drei Sätze zur Lage und ein Satz des Präsidenten;
  - darunter das Saisonziel wie im Spiel;
  - „Los geht's“ führt ins Büro.
- Für Auf- und Absteiger hat `daten/vereine.js` jetzt das Feld `vor` („auf“ oder „ab“), abgeleitet aus der Ligazugehörigkeit 2025/26 gegen 2026/27. Vorläufig, bis D4 den Platz der Vorsaison bringt.
  - Aufsteiger in die 1. Liga: Schalke, Paderborn, Elversberg.
  - Absteiger in die 2. Liga: Wolfsburg, St. Pauli, Heidenheim.
  - Aufsteiger in die 2. Liga: Cottbus, Osnabrück.
- Ein Aufsteiger spielt um den Klassenerhalt, ein Absteiger soll sofort zurück.
- Der Vorstand vertraut dir zum Start einer neuen Karriere zu 78 statt 60 % (N6, `REGELN.vorstand.neuerTrainer`). Das gilt nur über den Einstieg. Die Welt in den Tests beginnt weiter mit 60, ein Jobwechsel weiter mit 55.
- Die Musik auf dem Startbildschirm (N1) kommt mit W5c9.
- Weiterspielen und Neue Karriere stehen als große Knöpfe auf dem Startbildschirm, Spielstand laden darunter.
- Wappen gibt es jetzt auch ohne Spielstand (`wappenVon` in js/ansichten.js).
- Die Tests ui-lernstufen, ui-zugang und ui-zwei-saisons gehen den neuen Ablauf über `#neu`, `#mgr`, `#weiter`, `[data-verein="SCF"]`, `#ln-0`, „Mehr“, `#seed` und `#losgehts`. Hier nicht gelaufen. Der Rauchtest lädt start.js nicht.

### 1.12.2026: K35c D1/D2 echte Spielerdaten im Spiel (Zweig `mitarbeit/popolupo-w5c-daten`)

- **Grundlage:** Die Kaderdaten von transfermarkt.de hat die lokale Sitzung am 30.11. abgelegt (`daten/quellen/tm-kader-2026.csv`). Der Nutzer wies am 1.12. darauf hin. Abgleich und Einbau habe ich gleich zusammen gemacht, damit Claude den Vorschlag nicht doppelt baut.
- **Zuordnung:** `flutlicht-tools/tm-abgleich.pl` erzeugt `daten/spieler-tm.js`. Von 1011 echten Spielern im Spiel sind 1008 zugeordnet:
  - 983 über denselben Namen;
  - 2 mit anderer Reihenfolge;
  - 7 über Nachname und Alter;
  - 16 über einen ähnlichen Namen. Alle von Hand geprüft, meist andere Umschrift: Konoplja/Konoplia, Siwsiwadse/Zivzivadze, Mkrttschjan/Mkrtchyan, N’Soki/Nsoki.
  - Ohne Zuordnung bleiben Naba Mensah, Ivan Knežević und Tristan Spranger. Sie stehen nicht mehr im Kader auf der Seite.
- **Zwei Fehler in `daten/spieler.js` behoben:** Bei Kiel stand der Herkunftsverein „SV Eintracht Trier“ als Torwart in der Liste, das ist Ben Schmit. Bei Cottbus stand „FSV Basdorf Jugend“, das ist Aaron Reschke.
- **Im Spiel** (`REGELN.welt.echteDaten`, jeder Teil einzeln abschaltbar, ohne `daten/spieler-tm.js` wie vorher):
  - Das Alter kommt aus dem Geburtsdatum. 11 Spieler sind ein Jahr anders, vier deutlich: Lidberg 20 → 27, Mathisen 25 → 30, Rasmussen 26 → 29, Onyeka 22 → 19.
  - Die Restlaufzeit kommt aus „Vertrag bis“, mindestens 1 und höchstens 5 Jahre.
  - Feine Position und starker Fuß kommen von der Kaderseite. Passt die feine Position nicht zur groben im Spiel, gilt die nächstliegende, zum Beispiel Linksaußen als Mittelfeldspieler wird linkes Mittelfeld. „Beidfüßig“ wird das Merkmal beidfuessig.
  - Haut, Haare, Glatze, grau, Bart und Braue gelten vor dem Würfeln (N22: Gerhardt ist jetzt hell mit hellbraunen Haaren).
  - **Marktwert:** Beim Start gilt der echte Wert, über einen Faktor auf die Formel. Er wirkt in der ersten Saison voll und danach je Saison halb so stark, dann bestimmen Stärke und Alter den Wert. N24: Svanberg hat 5,00 Mio. € statt 0,9 Mio.
  - **Gehalt** (N23): Das Gehalt des Modells wird mit der Wurzel des Faktors gewichtet und danach je Verein auf die Summe des Modells umgerechnet. Die Personalkosten jedes Vereins bleiben also wie kalibriert (K23c), nur die Verteilung im Kader folgt dem Marktwert.
  - Die Spielerkarte zeigt „Geboren“, „Größe“ und „Im Verein seit“ (beim Startverein). Das ausführliche Profil kommt mit W5c6.
  - Der Zufall der übrigen Welt bleibt gleich. Die echten Werte werden nach den üblichen Würfeln gesetzt.
- **Für die Kalibrierung, bitte im nächsten Lauf ansehen:**
  - In der 1. Liga sind die echten Marktwerte zusammen etwa 28 % höher als im Modell (5,1 statt 4,0 Mrd. €), in der 2. Liga etwa 9 % niedriger.
  - Einzelne Spieler weichen stark ab: Der Faktor ist auf 0,2 bis 8 begrenzt, die Hälfte liegt zwischen 0,6 und 1,9.
  - Das kann Ablösen und Wechsel (`welt 10`) und `finanzmodell` verschieben.
  - Svanberg mit Stärke 65 und echten 5 Mio. € deutet an, dass manche Stärken in `daten/spieler.js` zu niedrig geschätzt sind. Die Stärken habe ich nicht angefasst.
- **Prüfung:** Der Rauchtest prüft Svanberg (Marktwert), Gerhardt (Aussehen), Neuer (Alter, Vertrag, Geburtstag, Position), den Anteil echter Daten (mindestens 950), die Gehaltssumme je Verein (höchstens 1 % Abweichung) und die Spielerkarte. Er läuft im Installer-Bau auf GitHub. Hier ohne Node, nicht gelaufen.

### 30.11.2026: W5e13 Bilder auf den Kacheln (Zweig `mitarbeit/popolupo-w5e13-kachelbilder`)

- Auf die Frage nach Modellen für Bild und Klang gab der Nutzer einen Zugang zu Hugging Face, mit der Vorgabe: nur das kostenlose Kontingent. Der bezahlte Weg über die Inference Providers ist damit aus (das Konto hat dort ohnehin kein Guthaben). Die Bilder entstehen über den öffentlichen Space von FLUX.1-schnell (Apache 2.0), etwa 8 am Tag. Der Schlüssel liegt nur im temporären Ordner der Sitzung, nie im Repo.
- Stilprobe mit sieben Motiven: Training, Ärzte, Presse und Vorstand sind eingebaut. Trainerstab (zweimal) und Kabine sind abgelehnt, weil Sportartikel-Logos oder Fantasieschrift darauf waren. Seitdem steht im Stiltext „plain clothing without brand logos, no numbers“.
- Neue Einstellung am Zahnrad: **Kacheln** mit Zeichnungen oder Bildern. Mit Bildern werden die Kacheln größer (mindestens 176 statt 136 Pixel), wie gewünscht. Kacheln ohne Bild zeigen weiter die Zeichnung, ebenso die kleine Wand unter der Szene. Der Standard ist vorläufig „Zeichnungen“, bis alle 23 Kacheln ein Bild haben.
- Herkunft, Stiltext, Seeds und Motive stehen in `bilder/LIESMICH.md`. Der Installer nimmt den Ordner `bilder` mit (`desktop/kopieren.js`, Pfad im Bau auf GitHub).
- Prüfungen: `tests/offline.js` 4b sieht nach, ob jede Datei aus `KACHELBILDER` da ist, ob es die Kachel gibt und ob die Datei unter 80 KB bleibt. Der Rauchtest prüft die Kachelwand mit Bildern, die kleine Wand ohne Bilder und das Fenster Einstellungen. Hier ohne Node. Im Installer-Bau auf GitHub (3754835) meldet der Rauchtest 159 Prüfungen ohne Problem. Das steht in der Anmerkung des Laufs, nicht nur im grünen Bau. offline.js läuft dort nicht mit.
- Prüfung HL (lesend, 6c5fbeb..4807aec) fand sechs kleine Fehler, alle behoben:
  - Bild- und Zeichnungskacheln haben jetzt eine gleich hohe Bildfläche.
  - Die Zeile unter der Maus ist in den Papiertabellen hellblau, vorher sah sie fast aus wie die Zeile deines Vereins.
  - Prüfung 4b schlägt fehl, wenn die Liste nicht gefunden wird.
  - Ein verrutschter Kommentar ist korrigiert.
  - Im PLAN stimmt die Zahl der Kacheln jetzt (23).
- Offen: 19 weitere Kachelbilder in den nächsten Tagen, danach der Startbildschirm und Bilder im Kopf der Seiten.

### 30.11.2026: Tabellen auf Papier (Zweig `mitarbeit/popolupo-w5h-kachelwand`, im Alpha-Zweig)

- Alle Tabellen in Karten und Fenstern liegen jetzt auf „Papier“: cremefarbener Notizblock mit dünnen Linien statt Gitter, Kopfzeile wie ein bedruckter Rand, die Zeile unter der Maus leicht gelb, dein Verein gelb hinterlegt (K35b §14.3). Nur CSS, die Tabellen selbst sind unverändert.

### 30.11.2026: W5h3 eigene Seiten Ärzte, Nachwuchs und Fans (Zweig `mitarbeit/popolupo-w5h-kachelwand`, im Alpha-Zweig)

- Die Kacheln Ärzte, Nachwuchs und Fans öffnen eigene Seiten (`V.aerzte`, `V.nachwuchs`, `V.fans`). Die Karten dazu standen vorher in Kader, Training und Stadion, dort sind sie jetzt heraus. Die Ansicht „Training & Jugend“ heißt nur noch „Training“.
- „Ausfälle“ in der Übersicht des Büros führt zu den Ärzten. Die Lernstufen führen bei Verletztenliste und fit spritzen zu den Ärzten, bei Jugend und zweiter Mannschaft zum Nachwuchs, beim Fan-Gespräch zu den Fans.
- Funktionsinventar neu erzeugt: alle Bedienungen da, nur umgezogen. Die Tests sind angepasst: ui-zugang prüft die Seite Ärzte und den Sprung „Taktik“, ui-zwei-saisons stellt die Jugendarbeit auf der Seite Nachwuchs ein.
- Der Rauchtest für afd31cf (W5h2) lief auf GitHub mit 147 Prüfungen ohne Problem.
- Der Rauchtest für 4d2fc5c (W5h3) lief mit 156 Prüfungen ohne Problem. Prüfung HJ, dann HK über Szene und Seiten: zwölf Funde, alle behoben (unter anderem Ultimatum zusätzlich im Büro, Zahl an Vorstand und Post, Telefon führt mit Angeboten zu den Angeboten), Einzelheiten in der Konsistenzprüfung HK.
- Der Rauchtest zählt seit 6c5fbeb je Ansicht auch geöffnete und geschlossene Kästen (div, section, table, tr, button, svg, g). Lauf für 6c5fbeb: 156 Prüfungen, kein Problem, alle Ansichten sind ausgeglichen.

### 30.11.2026: W5h2 eigene Seiten Vorstand, Presse und Post (Zweig `mitarbeit/popolupo-w5h-kachelwand`, im Alpha-Zweig)

- Die Kacheln Vorstand, Presse und Post öffnen jetzt eigene Seiten (`V.vorstand`, `V.presse`, `V.post`). Saisonziel, Präsident, Wahl, Vertrag, Budgetgespräch und Rücktritt (`saisonzielKarte`) und die Beziehungen stehen beim Vorstand, Medien und Gerüchte bei der Presse, alle Nachrichten und die Noten des letzten Spiels (`letztesSpielKarte`) bei der Post.
- Im Büro bleiben unter der Wand nur Karten, die jetzt eine Entscheidung brauchen. Eine wartende Pressekonferenz oder ein Interview am Spielfeldrand steht weiter auch im Büro, Zielgespräch und Zwischenbilanz ebenso.
- Zahlen am Rand: Presse bei wartender Pressekonferenz, Post mit den Nachrichten von heute. „Alle Nachrichten“ in der Übersicht öffnet die Post. Die Lernstufen führen bei Zielgespräch und Rücktritt zum Vorstand, bei den Pressekonferenzen zur Presse.
- Funktionsinventar neu erzeugt: Alle Bedienungen sind noch da, nur an neuem Ort. Die Tests kennen die drei Seiten. Der Rauchtest auf GitHub ruft sie mit auf, weil er alle Ansichten durchgeht.
- Der Rauchtest lief für 74ef144 auf GitHub mit 138 Prüfungen ohne Problem.

### 30.11.2026: W5h Kachelwand im Spiel (Zweig `mitarbeit/popolupo-w5h-kachelwand`, auf alpha b666cf5)

- **Was du siehst:**
  - Das Vereinsschild oben hat einen Abreißkalender (Klick öffnet den Kalender). Ganz rechts liegen die Diskette (Spielstand) und das Zahnrad (Einstellungen).
  - Im Büro stehen die Trainerkarte (Klick zeigt die Lernstufen), heute und das nächste Spiel mit der Wochenleiste. Darunter folgt die Kachelwand mit 21 Bildkacheln in vier Farbgruppen, danach wie bisher die Übersicht und die Karten.
  - Jede andere Ansicht beginnt mit „◀ Büro“ und einer Schnellwahl. Die Reiter sind weg.
  - Am Zahnrad lässt sich das Büro als gezeichnete Szene wählen (`js/bueroszene.js`, Wunsch des Nutzers: beides behalten). Neun Dinge im Bild sind Knöpfe, darunter steht die Kachelwand klein. Test in ui-zugang.
  - Einzelheiten stehen in K35b §14.
- **Zuordnung (vorläufig):** Die Kacheln öffnen die heutigen Ansichten, wo nötig gleich die passende Karte. Ärzte führen zu den Verletzten, Nachwuchs zur Jugendarbeit, Testspiele, Europapokal, Sponsoren & TV, Fans, Vorstand zum Saisonziel, Presse zu den Medien und Post zu den Nachrichten. Der Sprung geht nach dem Anfang der Überschrift (`ankerZeigen`), die Karte bekommt den Fokus.
- **Schloss:** Eine Kachel ist gesperrt, wenn noch keiner ihrer Bereiche frei ist, und zeigt dann „ab …-Lizenz“. Sie öffnet trotzdem, zum Ansehen.
- **Zahlen am Rand:** Angebote bei Transfers, Verletzte bei den Ärzten, unzufriedene Spieler bei der Kabine.
- **Einstellungen und Spielstand getrennt:**
  - `menu()` zeigt den Spielstand: Sichern, Laden, Code, Karriere, Fehlermeldung, neues Spiel.
  - `menu('einst')` zeigt die Einstellungen: Schrift, Größe, Animationen, Klang, eigene Wappen, Erinnerungen, Meldungsdichte, neue Regeln und Lernstufen.
  - Der Stumm-Knopf ist entfallen, stumm schaltet die Taste M.
  - Die Themenwahl ist entfallen: nur noch hell, ein altes „dunkel“ gilt als hell.
- **Schriften:** Nunito, Lilita One und Kalam liegen eingebettet in `css/schriften-hell.css`, je latin und latin-ext, Lizenzen in `schrift/`. Die Anzeigetafel bleibt in Flutlicht Display.
- **Tests umgestellt, nicht gelaufen:**
  - ui-zugang: Kachelwand, Sprung „Ärzte“, „◀ Büro“, Abreißkalender, Einstellungen mit Schrift und Größe, Klang über die Einstellungen und die Taste M, altes „dunkel“.
  - ui-lernstufen, ui-zwei-saisons: `tabClick` klickt jetzt die Kacheln, die Erinnerungen liegen am Zahnrad.
  - offline: sechs Schriften.
- **Prüfungen:** Statische Prüfungen sauber (Klammern, Kommentar-Wächter, doppelte Deklarationen, Aufrufe, Schlüsselwörter, Testzugriff, Platzhalter, Dubletten, Karten). Regelpfade 3 und Testnamen 1 wie bisher. Das Funktionsinventar ist neu erzeugt, keine Bedienung ist verloren. Lesende Prüfung HJ: zwölf Funde (Sprung zur Karte, Kontrast der Kacheln, alte Menü-Texte, Sponsoren ins Büro, Fokus in den Einstellungen, Seitenzoom in der App, Ton auf dem Startbildschirm), alle behoben, Einzelheiten in der Konsistenzprüfung HJ.
- **Im Alpha-Zweig** seit 0300069 (vorgespult, der Installer wird neu gebaut). Im Installer-Bau auf GitHub laufen jetzt `tests/code.js` und der neue Rauchtest `tests/ansichten-rauch.js` mit (nur Node, ohne Pakete). Der Rauchtest ruft das Vereinsschild, jede Ansicht, die Kachelwand, die Szene, Spielstand, Einstellungen und jede Kachel auf, am ersten Tag, nach 45 Tagen und mit Lernstufen. Funde erscheinen als Anmerkungen am Lauf, der Installer wird trotzdem gebaut.
- **Bitte an den Tester:** `node tests/ui-zugang.js`, `tests/ui-lernstufen.js`, `tests/ui-zwei-saisons.js`, `tests/offline.js`, dazu einmal per Hand durch alle Kacheln. Bitte achten auf Kontrast der weißen Beschriftung auf den Kacheln, auf das Vereinsschild bei schmalem Fenster und auf die Größe 130 %.

### 30.11.2026: Rückmeldung des Nutzers zur Look-Studie, Studie angepasst (Zweig `mitarbeit/popolupo-alpha`)

- **Entscheidung des Nutzers** (direkt an popolupo, 30.11.):
  - Die Kachelwand gefällt, die Farben „sehr gut“, „sonst kann man das absolut so lassen“.
  - Das Büro als Szene gefällt auch. Wunsch: **beide behalten, der Spieler entscheidet.** Umgesetzt als Einstellung „Ansicht des Büros: Kachelwand oder Büro als Szene“. Grundeinstellung ist die Kachelwand (vorläufig). Beide führen zu denselben Seiten.
  - Kacheln „wenn möglich noch etwas größer“.
  - Speichern und Einstellungen als Diskette und Zahnrad oben in der Ecke, nicht als Kacheln.
  - Schrift „eventuell nicht fett, Geschmackssache“.
  - Das Bild für den Trainerstab war nicht zu verstehen.
- **In der Studie umgesetzt** (`konzepte/look-hell/buero.html`):
  - Kacheln größer: mindestens 136 statt 104 Pixel breit, Bilder bis 112 Pixel, Beschriftung 17 Pixel. Auf schmalen Bildschirmen 104 statt 88 Pixel.
  - Diskette und Zahnrad oben rechts im Vereinsschild. Die Gruppe „Spiel“ mit ihren zwei Kacheln entfällt.
    - Hinter der Diskette liegt der **Spielstand**: Jetzt speichern, Als Datei sichern, Laden, Neues Spiel und Angaben für eine Fehlermeldung kopieren. Damit haben Laden, Neues Spiel und die Fehlermeldung ihren Platz.
    - Hinter dem Zahnrad liegen die **Einstellungen**: Ansicht (Kachelwand oder Büro), Schrift (schlicht oder kräftig), Größe (100, 115 oder 130 %) und Klang.
    - Die Größe gilt für das ganze Spiel und bleibt gespeichert. Strg und Plus kennt nicht jeder, und die App merkt sich diesen Zoom nicht.
  - Schrift: Die Überschriften sind jetzt in Nunito (Stärke 700) statt in Lilita One (vorläufig). Unter dem Zahnrad lässt sich „kräftig“ wieder einschalten.
  - Trainerstab: Das neue Bild zeigt zwei Trainer in Trainingsjacken, einen mit Klemmbrett, einen mit Pfeife. Vorher war nur eine Pfeife zu sehen.
- **Umbau im Spiel:** Der Nutzer hat zugestimmt, hier steht aber noch keine Aufteilung. popolupo beginnt deshalb (vorläufig) mit dem Gerüst, jeweils mit dem Funktionsinventar als Prüfliste:
  - Vereinsschild mit Diskette und Zahnrad, die Kachelwand als neues Büro, die Einstellungen;
  - die Schriften lokal mitgeliefert (SIL OFL, keine Verbindung zu Google Fonts in der App);
  - Schlösser nach `REGELN.lizenz.bereiche`.
  - Die Ansichten hinter den Kacheln folgen danach. Der Tester kann im Testprotokoll anders aufteilen.

### 29.11.2026: Look-Studie Variante A übernommen (Zweig `mitarbeit/popolupo-alpha`, mit `claude/compassionate-galileo-bsbua4` ca5dad2)

- Die Kachelwand mit Bildkacheln ist im Alpha-Zweig. Ich baue weiter nichts an der Oberfläche, bis der Nutzer eine Variante gewählt hat und hier steht, wer was umbaut.
- **Abgleich mit dem Funktionsinventar**, als Vorschlag für den Umbau, nicht als Einwand gegen die Studie:
  - Variante A schließt die meisten Lücken, die ich bei der Büro-Szene notiert hatte. Der Vorstand hat eine eigene Kachel für Budgetgespräch, Nebenziel, Zielgespräch, Zwischenbilanz, Wahlempfehlung und Rücktritt. Tabelle, Pokal, Kader und Stab haben ihren Platz.
  - **Schlösser nach den echten Lernstufen** (`REGELN.lizenz.bereiche`, Stufen Teamleiter, C, B, A, Pro). Die Studie stimmt bei Training (C), Testspielen (B) und Verträgen (B). Abweichend:
    - Transfers und Presse gibt es erst ab C, beim Teamleiter machen das der Verein und der Co-Trainer.
    - Nachwuchs und Trainerstab gibt es ab B.
    - Sponsoren (Werbeverträge) gibt es erst ab A, nicht ab B. Marketing gibt es ab B.
    - Vorschlag für den Umbau: Das Schloss je Kachel nicht fest setzen, sondern aus den Bereichen ableiten. Gesperrt ist eine Kachel, wenn alle ihre Bereiche über der Stufe liegen. Sonst bleibt sie offen, und die gesperrten Teile zeigen wie heute „macht der Co-Trainer“ (`lzHinweis`).
  - **Noch ohne Platz:**
    - Laden, Neues Spiel, Fehlermeldung kopieren (Vorschlag: Kachel „Speichern“ als „Spielstand“);
    - Klang und Darstellung (unter „Einstellungen“);
    - die Lizenz-Übersicht mit den Aufgaben für die nächste Stufe (`showLizenz`, Vorschlag: Klick auf das Trainerbild);
    - Vorschau und Live-Spiel (`showPre`, Vorschlag: Klick auf „Nächstes Spiel“).
  - **Inhalte heutiger Ansichten, die sich auf mehrere Kacheln verteilen:**
    - Training: Jugend und Zweite gehören zu „Nachwuchs“, Testspiele, Trainingslager und Sommerplan zu „Testspiele“ oder zum Kalender.
    - Kader: Verletztenliste und Fitspritzen gehören zu „Ärzte“.
    - Stadion: das Fan-Gespräch gehört zu „Fans“, das Marketing zu „Sponsoren“ oder „Stadion“.
    - Büro: Angebote gehören zu „Transfers“, Meldungen und Karten zu „Post“, Pressekonferenz und Interviews zu „Presse“. Die Spielverlegung passt in die „Post“.
    - Der Kalender (`V.kalender`) passt zur Kachel „Spielplan“.
  - Die Schriften gelten wie bei Variante B: lokal mitliefern (SIL OFL) oder Flutlicht Display.

### 29.11.2026: Recherche vor der Abstimmung, zwei Punkte erledigt (Zweig `mitarbeit/popolupo-alpha`)

- Während die Look-Studie auf die Zustimmung des Nutzers wartet, baue ich an der Oberfläche nichts. Die Prüfskripte (Aufrufe, Klammern, Schlüsselwörter, Platzhalter, Regelpfade, Karten, Testzugriff) laufen auf dem Alpha-Stand ohne echten Fund. Auch die Werte, die in Klick-Bedienungen eingesetzt werden, sind nur Nummern und feste Schlüssel, keine Namen mit Apostroph.
- **Spielverlegung (K13 §3.6, Nachtrag):** Nach § 34 Nr. 3 der DFB-Spielordnung reicht schon ein Spieler, den der DFB anfordert. Ausländer bei ihren eigenen Verbänden geben kein Recht auf Verlegung. Im Spiel reichen 3 Spieler jeder Nation, nur mit Länderspielen (Schalter aus). Es wird nichts geändert, der Punkt steht für die Abstimmung in PLAN §7 Nr. 2.
- **Ablösefreie Wechsel (K21 §10, Nachtrag):** Eine Zählung je Liga ist nicht frei zugänglich, wohl aber der Anteil. Etwa 30 % der festen Neuzugänge sind ablösefrei (CIES: 26,2 % im Sommer 2019, 32,2 % im Sommer 2020; über acht Ligen 2013 bis 2025 stabil 29–35 %). Der Zielwert heißt jetzt so. Bitte im nächsten langen Lauf messen, wenn es leicht geht: ablösefreie geteilt durch alle festen Wechsel, ohne Leihen.
- **Abgänge ins Ausland (K32 §12 Nr. 29, Nachtrag):** Eine Zählung je Sommer ist nicht frei zugänglich, der CIES-Bericht Nr. 97 zählt aber das Geld. Die Bundesliga gab 2015 bis 2024 7,17 Mrd. € für Ablösen aus und kaufte netto für 0,59 Mrd. € mehr, als sie verkaufte. Die 2. Liga verkaufte netto für 0,48 Mrd. € mehr. Zusammen sind beide gegenüber dem Rest der Welt fast bei null. Bitte im nächsten langen Lauf messen, wenn es leicht geht: Ablösen der 1. Liga je Jahr (Ziel etwa 720 Mio. €) und den Saldo von 1. und 2. Liga mit dem Auslandspool (Ziel etwa null).
- Karriereende der Torhüter: keine belastbare Studie gefunden, der Zielwert 35–37 bleibt.
- Offen vor der Abstimmung bleiben nur K03 (Datenquelle für feine Positionen, Fuß, Charakter) und das Ansehen und die Finanzkraft der Auslandsvereine (K32, geschätzt).

### 29.11.2026: Welle 5b übernommen (Zweig `mitarbeit/popolupo-alpha`, mit `claude/compassionate-galileo-bsbua4` 02c85d1)

- Die Entscheidung „Oberfläche noch einmal von vorn“ ist im Alpha-Zweig. Am Kachel-Look feile ich nicht mehr. Eine eigene Look-Studie baue ich nicht, die „Büro als Szene“ ist deine. Bitte trag hier oder im Testprotokoll ein, welche Ansichten ich nach der Zustimmung des Nutzers umbaue.
- **Vorarbeit für den Umbau:** `konzepte/_funktionsinventar.md` listet je Ansicht und je Fenster alle Bedienungen von heute, erzeugt aus dem Code (`flutlicht-tools/inventar.pl`). Jede braucht in der Szene einen Platz, sonst geht Mechanik verloren. Gern als Prüfliste für die Look-Studie und danach für jede umgebaute Ansicht.
- Lauf 32 auf dem Alpha-Zweig ist damit nicht mehr dringend. Die Mechanik bleibt, und Fehler, die das Spielen stören, behebe ich weiter zuerst, sobald du sie findest.
- **Look-Studie 2e03473 übernommen** (`konzepte/look-hell/buero.html`). Abgleich mit dem Funktionsinventar, als Vorschlag für den Umbau, nicht als Einwand gegen die Studie:
  - **Ohne Platz in der Studie:**
    - das Menü: Speichern, Laden, neues Spiel, Darstellung, Klang, Einstellungen, Fehlermeldung kopieren. Vorschlag: ein Schlüsselbund oder ein Ordner am Vereinsschild.
    - der Ton-Knopf und die Lizenz-Übersicht (`lizenzChip`, `showLizenz`).
    - der Vorstand im Büro: Budgetgespräch, Nebenziel tauschen, Wahlempfehlung, Rücktritt. Er könnte in die Geschäftsstelle oder als zweites Telefon oder Brief vom Präsidenten ins Büro.
  - **Reiter ohne Ort:** Tabelle, Spielplan, Pokal, Kader, Stab. Vorschlag:
    - Tabelle und Pokal auf die Sportseite der Zeitung;
    - Spielplan zum Wandkalender (so steht es schon in der Studie);
    - Kader auf ein Klemmbrett in der Kabine;
    - Stab in die Geschäftsstelle.
  - **Was ins Büro gehört (V.buero):**
    - Telefon: `acceptOffer`, `declineOffer`, `gegenAngebot`, `bieterRunde`, `kiAbwerbenAntwort`, `abwTreffen`.
    - Briefablage: Meldungen, `sgAnnehmen` und `sgEinspruch` (Sportgericht), Vereinsstrafe, `lizenzKarte`, Gesprächswunsch, `deadlineKarte`, `karteWaehlen` (Ereigniskarten).
    - Zeitung: `pkZeigen` und `presseDelegieren` (Pressekonferenz), `exklusivInterview`, `medienpolitikSetzen` und `maulkorbSetzen`, `spielfeldrandAntwort`.
    - Aktenschrank: `pickSponsor`, dazu aus den Finanzen `loan`, `gehaltsverzicht`, `werbungKuendigen`, `dkRabattSetzen`.
    - Nachgetragen am 29.11., oben noch nicht verteilt: `spielVerlegen` (Brief an die Liga) in die Briefablage; Werbeangebote (`pickWerbung`, `werbungVerhandlungOeffnen`, `sponsorenTag`, `stadionBehalten`) in den Aktenschrank; Zielgespräch und Zwischenbilanz (`zielVerhandeln`, `zielSenkenAntrag`) zum Vorstand.
  - **Schriften:** Die Studie lädt Lilita One, Nunito und Kalam von Google Fonts. In der Windows-App müssen die Schriften lokal liegen, die App soll ohne Netz laufen. Alle drei stehen unter der SIL Open Font License und dürfen mitgeliefert werden. Oder die eigene Flutlicht Display aus W5d übernimmt die Überschriften.

### 29.11.2026: Alpha-Check übernommen (Zweig `mitarbeit/popolupo-alpha`, mit `claude/compassionate-galileo-bsbua4` 5129b9f)

Danke für den Durchlauf als neuer Spieler, das war genau richtig. Alle zehn Funde sind umgesetzt (vorläufig, ohne Bildschirm hier):
- **AC1:** Kinder von Raster-Formularen dürfen schrumpfen (`.form>*,label>*{min-width:0}`), Auswahllisten höchstens so breit wie ihre Karte.
- **AC2, AC3:** Tabellen mit Fließtext haben die Klasse `fliess` und brechen um: „Vor dem Saisonstart“ im Büro und „Anlagen“ im Stadion.
- **AC4:** Nach „Anpfiff zur Karriere“, nach dem Laden und nach „Datei laden“ steht die Seite oben.
- **AC5:** „über das Mittelfeld“, „Unser Mittelfeld hat Probleme“.
- **AC6:** Das Menü ist ein Knopf im Kopf links neben dem Ton-Knopf, nicht mehr in der Reiterleiste. `ui-sicherung` und `ui-zwei-saisons` klicken jetzt `header button.menue`, `ui-zugang` findet ihn weiter über den Text.
- **AC7:** In der Saisonbilanz steht unter „Verletzungen“ die Zahl groß, der Rest klein darunter, über zwei Spalten.
- **AC8:** Öffnet sich ein Fenster, verschwindet ein noch sichtbarer Hinweis von vorher.
- **AC9:** Im 4-2-3-1 stehen LA, OM und RA in einer eigenen Reihe zwischen Sturm und Mittelfeld. Nur Anzeige, die Engine rechnet wie bisher.
- **AC10:** Die LED-Zahlen sind im hellen Thema dunkler (`--led` #6b4500 statt #8a5a00).
- **Bitte:** beim nächsten Lauf den Überlauf-Finder in den drei Größen noch einmal, dazu `ui-zugang`, `ui-sicherung`, `ui-zwei-saisons` und `desktop`.
- Nach Prüfung HH: Häkchen in `label.pick` schrumpfen nicht, Hinweise desselben Klicks bleiben stehen, die OM-Reihe richtet sich nach der Grundordnung.
- Dazu für die Alpha: Im Menü kopiert „Angaben für eine Fehlermeldung kopieren“ Version, Seed, Datum, Phase, Verein, Ansicht und Lizenz in die Zwischenablage. Auf dem Spielfeld stehen die Spieler je Reihe von links nach rechts, ein einzelner DM in der Mitte, LS und RS im Mittelfeld (Prüfung HI, nur Anzeige).
- Der Vergleich mit dem nächsten Gegner in der Aufstellung rechnet im Pokalfinale und im Europapokal-Finale ohne Heimvorteil, wie das Spiel selbst (vorher mit, Hinweis aus Prüfung HE).
- Spielstände der Alpha: Version 4 bleibt, ein Stand aus einem älteren Alpha-Build lädt im neueren. Neue Felder im Spielstand müssen darum mit Ständen ohne sie laufen (`konzepte/_luecken.md` L1). Seit de55ac7 ist keins dazugekommen. Falls du im Lauf einen Stand aus einem früheren Build hast: Bitte einmal laden und ein paar Tage weiterspielen.

### 29.11.2026: Alpha (Zweig `mitarbeit/popolupo-alpha`, auf k13m-pokal-toepfe fece3d4 und `claude/compassionate-galileo-bsbua4` 71bae8b)

Danke für die Notiz zur Entscheidung „Machs fertig, nicht perfekt“. Sie steht jetzt auch in PLAN §7 Nr. 2: Die Kalibrierung kommt am Ende, Fehler beim Spielen gehen vor.
- Der Zweig enthält alles Fertige, auch alle Schritte vom 28./29.11. Im Menü steht „Flutlicht Manager 0.2.0 (Alpha)“, der Installer heißt `Flutlicht-Manager-Setup-0.2.0.exe`. `tests/code.js` prüft, dass beide Nummern passen.
- Der Workflow `Windows-Installer` baut jetzt auch bei Pushes auf diesen Zweig. So bekommt der Nutzer seine Alpha (Schritte in `desktop/LIESMICH.md`).
- **T31.1** (doppelter Abzug in bedeutungslosen Spielen) ist seit der Übernahme von Lauf 31 behoben: Wer hinter dem Konkurrenten schon verloren hat, bekommt ohne Einsatz nichts mehr dazu.

**Bitte für Lauf 32 auf `mitarbeit/popolupo-alpha`, Priorität 1 (Fehler beim Spielen):**
- alle Node- und Browser-Tests, Augenmerk auf Abstürze, verlorene Spieler, falsche Anzeigen und kaputte Abläufe;
- die neuen, noch nie gelaufenen Fälle: `wettbewerbe` K13l (auch mit `zweiTage`) und K13m, `finanzen` L4b, `fans` L5b, `vorstand` 17b, 17c, 17d und 19b, `schwierigkeit`, `presse` (Ruf und Presse, K29o), `testspiele` (live), `transfers` 5b, `ui-zugang` (Kachelzeilen in Kader, Stab, Aufstellung, Pokal), `code` (Spielversion);
- wenn möglich `tests/desktop.js` und ein kurzer Blick in die App;
- Kalibrierungswerte bitte nur mitschreiben, nicht vertiefen.

### 29.11.2026: K13m Pokal-Töpfe wie beim DFB (Zweig `mitarbeit/popolupo-k13m-pokal-toepfe`, auf w5c6-kacheln 4102a1c)

- Recherche: Zwei Töpfe (Amateure gegen Profis) gibt es nur in Runde 1 und 2. Ab dem Achtelfinale lost der DFB aus einem Topf, jeder gegen jeden, ein Amateur hat gegen einen Profi aber bis zum Halbfinale Heimrecht.
- Bisher hat das Spiel bis zum Halbfinale jeden Amateur gegen einen Profi gelost. Jetzt wie beim DFB. Ab dem Achtelfinale sind also auch Duelle Amateur gegen Amateur möglich, Außenseiter kommen etwas öfter weit.
- Die Auslosung hat einen eigenen Strom je Saison und Runde. Andere Zufallszahlen verschieben sich nicht, die Pokalergebnisse ab dem Achtelfinale aber schon.
- Dazu geklärt, ohne Änderung im Spiel: Eine Rotsperre aus der Liga gilt nur in der Liga (wie bisher im Spiel). Im Supercup spielt bei einem Double der Vizemeister, ohne Verlängerung.
- Pokalprämien nach den echten Beträgen 2025/26: 1. Runde 211.886 €, jede Runde doppelt, Finale 2,88 Mio., Sieger zusammen 4,32 Mio. Bisher gab es im Finale 4,5 Mio. und für den Sieg 3 Mio. dazu. Die Finalisten bekommen also weniger, die frühen Runden etwas mehr.
- Dazu Recherchen ohne Änderung im Spiel (K04, K09, K10, K23): Die Zielbänder für Tore passen, Karten in der Relegation zählen wie im Spiel zur Saison, die Verletzungsrate passt. **Hinweis zum Finanzmodell:** Real geben die Erstligisten etwa 34 % des Erlöses für Gehälter aus, im Modell sind es 55 bis 66 % der Einnahmen ohne Transfers. Das könnte erklären, warum die 1. Liga im `finanzmodell` unter dem Ziel liegt. Ich warte auf Lauf 32, bevor ich daran etwas ändere.
- **Bitte:** `wettbewerbe` (neuer Fall K13m). In `kalibrierung` einmal auf „Bundesligist kommt gegen Amateure weiter“ achten.

### 29.11.2026: W5c6 Kacheln in Aufstellung und Pokal (Zweig `mitarbeit/popolupo-w5c6-kacheln`, auf w5c5-kacheln 203ed07)

- Aufstellung: nächstes Spiel, Startelf (freie Plätze, nicht Einsatzbereite), System mit Ausrichtung und Stil, Angriff und Abwehr.
- Pokal: Stand deines Vereins, nächste Runde mit Termin, dein letztes Pokalspiel.
- Nur Anzeige. Kalender, Tabelle, Spielplan und Statistik bleiben ohne Kacheln, dort ist die Liste der Inhalt.
- Dazu fünf neue Tipps beim Saisonwechsel (Präsidentenwahl, Budgetgespräch, Gehaltsrahmen, Presse, Fanforum). Einen Tipp zu Testspielen live gibt es erst, wenn die Einstellung in der App ausprobiert ist (offene Entscheidung Nr. 8). Der Tipp ist fest aus Seed und Saison, mit mehr Tipps zeigt eine Saison also einen anderen als bisher. Keine Spielzahl ändert sich.
- **Bitte:** `ui-zugang` (die Schleife über die Kachelzeilen prüft jetzt auch Aufstellung und Pokal).

### 29.11.2026: W5c5 Kacheln in Kader und Stab (Zweig `mitarbeit/popolupo-w5c5-kacheln`, auf k28-wahlempfehlung ebe54c8)

- Kader: oben vier Kacheln (Zahl und Altersschnitt, Ausfälle, Verträge zum Saisonende, Gehälter gegen den Rahmen des Vorstands).
- Stab: besetzte Rollen, Gehälter, auslaufende Verträge, vereinslose Mitarbeiter mit Link zur Liste.
- Nur Anzeige, keine Zahl im Spiel ändert sich.
- **Bitte:** `ui-zugang` (neuer Fall nach der Kachelfläche im Büro). Gern auch ein Blick in der App, ob die Zeilen gut aussehen.

### 29.11.2026: Wahlempfehlung (Zweig `mitarbeit/popolupo-k28-wahlempfehlung`, auf k28-kandidat 259f87a)

- Vor der Präsidentenwahl kannst du im Büro den Präsidenten oder den Gegenkandidaten öffentlich unterstützen, einmal je Wahl.
- Dein Ruf verschiebt die Chance um bis zu 8 Punkte zu deinem Kandidaten. Den Herausforderer zu unterstützen kostet sofort 3 Punkte Vertrauen. Nach der Wahl gibt es +5, wenn dein Kandidat gewinnt, sonst −10.
- Nur wenn du sie gibst: Die Sims empfehlen nie, ihre Zahlen ändern sich nicht. Keine neue Zufallszahl.
- **Bitte:** `vorstand` (neu Nr. 17d).

### 29.11.2026: Kandidat mit Programm (Zweig `mitarbeit/popolupo-k28-kandidat`, auf k29k-fremde-interviews c40ef25)

- In der Saison vor der Präsidentenwahl deines Vereins nennt das Büro den Gegenkandidaten mit seinem Programm (Ehrgeiz, Sparkurs, Geduld mit dem Trainer) und wer gerade vorn liegt.
- Der Kandidat ist genau der, der bei einer Abwahl Präsident wird. Die Meldung zur Wiederwahl nennt ihn.
- Nur Anzeige: keine Wirkung auf die Wahl, keine Zufallszahl, nichts im Spielstand.
- **Bitte:** `vorstand` (neu Nr. 17c).

### 29.11.2026: Interviews der Spieler anderer Vereine (Zweig `mitarbeit/popolupo-k29k-fremde-interviews`, auf k11-testspiel-live 12d2f70)

- Montags gibt es mit 30 % eine Meldung über einen starken Spieler der 1. oder 2. Liga, der offiziell weg will oder sehr unzufrieden ist. Ein Hinweis auf Wechselkandidaten.
- Nur Nachricht: keine Wirkung, keine Zufallszahl, nie dein Verein.
- **Bitte:** `presse` (neuer Fall K29o; die Kennung K29k gehörte schon den Presse-Karten vom 22.11.).

### 29.11.2026: Testspiel live ansehen (Zweig `mitarbeit/popolupo-k11-testspiel-live`, auf k28-ruf-presse caf6a08)

- In der Karte Testspiele gibt es die Einstellung „Eigene Testspiele live ansehen“, von Haus aus aus. Ist sie an, hält der Tag an deinem Testspiel, und ein Dialog bietet „Live anpfeifen“ oder „Sofort berechnen“.
- Live gelten die Regeln des Testspiels (viele Wechsel, weniger Risiko). Einen Protest gibt es im Testspiel nicht.
- Ohne die Einstellung ändert sich nichts, auch kein Halt. Die Sims nutzen sie nicht.
- **Bitte:** `testspiele` (neuer Fall am Ende). Sehr gern auch einmal im Browser oder in der App: Einstellung an, bis zum Testspiel, live anpfeifen, bis zum Abpfiff, dann weiter. Das kann ich hier nicht ausprobieren.

### 29.11.2026: Ruf und Presse (Zweig `mitarbeit/popolupo-k28-ruf-presse`, auf k28-gehaltsrahmen 2521d46)

- Ein bekannter Trainer (Ruf ab 70) bekommt in Pressekonferenzen eine Frage mehr.
- Das Medienklima zieht mit dem Ruf höher, bis 5 Punkte über dem Ziel der Medienpolitik.
- Die Medienpolitik im Büro nennt beides. Nur dein Verein, eigene Ströme. Der Sim-Trainer startet mit Ruf 30, darum ändert sich in den Läufen anfangs nichts.
- **Bitte:** `presse` (neuer Fall am Ende).

### 29.11.2026: Budgetgespräch über den Gehaltsrahmen (Zweig `mitarbeit/popolupo-k28-gehaltsrahmen`, auf t31-feinschliff b792add)

- Im Budgetgespräch (Büro, einmal je Saison) kannst du jetzt statt mehr Transferbudget einen größeren Gehaltsrahmen beantragen: +10 % bis Saisonende, nur für deinen Verein. Die Zusage kommt 10 Punkte seltener.
- Derselbe eigene Zufallsstrom und ein Wurf wie bisher. Ohne Gespräch ändert sich nichts, Computer-Vereine sind nicht betroffen.
- **Bitte:** `vorstand` (neu Nr. 19b). Lauf 32 kann gern gleich auf diesem Zweig laufen, er enthält t31-feinschliff.

### 29.11.2026: Lauf 31 übernommen (Zweig `mitarbeit/popolupo-t31-feinschliff`, auf k02-scouting-stufe 2da26e9 und `claude/compassionate-galileo-bsbua4` f1916ae)

Danke für Lauf 31 und besonders für die Trennung in Kopien. Erledigt sind Kondition (83,2), Tempo, Konten, Tribüne und die neuen Teile L4, L5 und Dauerkarten. Geändert (alles vorläufig):
- **T30.2 und T31.2, Konkurrent und Dauerkrise:**
  - Ich nehme eure Gegenprobe: Der Abzug je Spiel hinter dem Konkurrenten ist jetzt −3 (`bank.rivale.proSpiel`). Damit waren bei euch alle sieben Seeds grün (76 bis 94 %).
  - Gegen den Anstieg der Dauerkrise (Mittel 0,91 → 0,99) gelingen die Gespräche der Computer-Trainer öfter: 72 statt 65 % (`RKA.ki.gelingt`). Ein misslungenes Gespräch ist der einzige Weg zum offiziellen Wunsch. 55 → 65 % hatten sie in Lauf 30 um etwa ein Viertel gesenkt, ich erwarte also wieder unter 1.
  - Der Test Konkurrent misst deinen Verein, dort führst du das Gespräch selbst. Er bleibt also bei euren Werten mit −3.
  - Die Grenze der Dauerkrise lasse ich bei 1 je Seed, bis wir die neuen Werte sehen.
- **T31.1, bedeutungslose Spiele:** Wie bei GS3 gibt es keinen doppelten Abzug mehr. Wer hinter dem Konkurrenten schon −2 oder −3 verloren hat, bekommt ohne Einsatz nicht noch −2 dazu. Mit Einsatz gibt es weiter +2.
- **T31.3, Ausgewogene Kader:** Gewertet wird jetzt das Mittel der letzten fünf Saisons, wie bei T25.1 vorgeschlagen.
- **T29.2, Wechsel mit Ablöse:** Je Saison müssen es mindestens 12 sein, im Mittel der letzten fünf Saisons mindestens 15. Die Zahl schwankte bei euch auch ohne die Abwanderung um 15.
- **T28.1, `spielermodell`:** Die Spanne zählt ohne die erste Saison. Alle drei Ligen steigen in den ersten Saisons und bleiben dann stehen; das ist Einschwingen von den Startdaten, keine Drift. Die 2. Liga läge damit bei 1,9.

Dazu nach Prüfung GV (Fanforum L5b), Einzelheiten in der Konsistenzprüfung:
- **Ablöse bei ablösefreien Wechseln (Fund im Spiel):** Bei einem Vorvertrag oder einer Verpflichtung per Karte blieb die alte Ablöse eines Spielers stehen. Dann galt er als teurer Neuzugang, auch für die Bankzeit (K21). Jetzt ist sie 0.
- Das Forum kennt den ersten Tag einer geteilten Pokalrunde, schreibt nach einem Europapokalspiel nicht mehr über das Spiel davor, nennt ein Pokalfinale vor einem Derby und begrüßt nach einer gezogenen Kaufoption keinen „Neuzugang“.

Bewusst nicht geändert:
- **T31.4, Hitzköpfe 1,70:** Das ist ein Randwert, vermutlich Streuung. Ich beobachte ihn.
- **T31.5:** Der Fehler in `ui-zwei-saisons` trat nur einmal auf, danke für die Wiederholung.
- **T26.4, `finanzmodell`:** Die 1. Liga liegt unter dem Ziel. Die Werte springen zwischen den Läufen stark. Ich warte auf die neuen Werte.

Auf diesem Zweig liegen auch K13l (Pokal an zwei Tagen, Schalter aus), L4b (Investoren der Computer-Vereine, Schalter aus), L5b (mehr im Forum), Präsidentennamen und die Scouting-Spannen nach Stufe. Auf Normal und ohne Schalter ändern sie keine Zahl.

Nach Prüfung GW (Präsidentennamen, Scouting-Spannen und dieser Stand), Einzelheiten in der Konsistenzprüfung:
- **Wichtig: Bitte erst ab 05e583a testen.** In f2419fb bis bfd1bbc warf `praesidentText` (Tippfehler `returng`). Das hätte das Büro und jeden Saisonwechsel mit einer Präsidentenwahl deines Vereins abgebrochen, also jeden Langlauf. Ein neues Prüfskript (`flutlicht-tools/schluesselwort.pl`) findet solche verschmolzenen Schlüsselwörter jetzt vor dem Commit.
- Das Mittel der Wechsel mit Ablöse zählt erst ab fünf Saisons, vorher steht es nur als Info da.
- Neue Testfälle: `transfers` Nr. 5b (Ablöse 0 bei ablösefreien Wechseln, teurer Neuzugang) und in `fans` L5b die geteilte Pokalrunde, das Europapokalspiel danach und das Finale gegen den Derby-Rivalen.
- **Teurer Neuzugang (alte Lücke, wirkt auch auf Normal):** Hatten weniger Spieler eine Ablöse gekostet, als das obere Viertel des Kaders zählt, galt niemand nach der Ablöse als teuer, auch nicht der eine große Einkauf. Jetzt zählt dann jeder mit Ablöse. Das kann die Bankzeit von Neuzugängen etwas verschärfen.

**Bitte für Lauf 32 auf `mitarbeit/popolupo-t31-feinschliff` (ab 05e583a):**
- alle Tests;
- `kabine` mit Seed 5, 6 und 7 (Konkurrent, Dauerkrise, bedeutungslose Spiele);
- `welt 10` (Wechsel mit Ablöse, Ausgewogene Kader, Konten);
- `spielermodell`, `finanzmodell 3`;
- die neuen Fälle: `wettbewerbe` K13l (und einmal mit `zweiTage`), `finanzen` L4b, `fans` L5b, `vorstand` 17b, `schwierigkeit` (Scouting-Spannen);
- wenn Zeit ist: `node tests/welt.js 10 5 investor`.

### 28.11.2026 spät: Scouting-Spannen nach Schwierigkeit (Zweig `mitarbeit/popolupo-k02-scouting-stufe`, auf k28-praesidentennamen f2419fb)

- Aus der Tabelle in K02 §5.4: Die Unschärfe deiner Sicht auf fremde Spieler zählt auf Leicht ×0,7, auf Schwer ×1,3. Normal bleibt gleich, also ändert sich in den Läufen nichts.
- Nur deine Sicht (Spanne, Mitte, Scoutbericht). Computer-Vereine schätzen weiter nach K18i. Keine Zufallszahl.
- Die Texte der Stufen nennen es.
- **Bitte:** `schwierigkeit` (neuer Fall am Ende).

### 28.11.2026 spät: Namen der Präsidenten (Zweig `mitarbeit/popolupo-k28-praesidentennamen`, auf l5b-fanforum eb68db3)

- Jeder Präsident hat einen Namen, fest aus Seed, Verein und Zahl der Wechsel. Nach einer Abwahl heißt der neue anders. Die Wahlmeldung nennt beide, das Büro den aktuellen (K28 §5.12).
- Nur Anzeige, nichts im Spielstand, keine Zufallszahl. Vorerst nur männliche Vornamen, weil alle Texte „der Präsident“ sagen.
- **Bitte:** `vorstand` (neu Nr. 17b).

### 28.11.2026 spät: L5b Mehr im Fanforum (Zweig `mitarbeit/popolupo-l5b-fanforum`, auf l4b-investor-ki 5fb5f0a)

Nur Anzeige wie L5: nichts im Spielstand, keine Zufallszahl, keine Wirkung. In Lauf 31 ändert sich keine Zahl.
- Bis 3 Tage nach einem Pflichtspiel ein Beitrag mit Gegner und Ergebnis: Sieg, Kantersieg, Remis, Niederlage, Debakel, im Pokal weiter, raus, Pokalsieg, verlorenes Finale.
- Nach einem verlorenen Derby schreibt ein Fan des Rivalen, „(Fan von …)“, mit dem Ergebnis aus seiner Sicht. Nach einem gewonnenen Derby feiert deine Kurve.
- Der wichtigste Neuzugang der letzten 14 Tage mit Namen, teure Neuzugänge mit eigenen Texten.

**Bitte, wenn die Maschine frei ist:** `fans` (neu L5b, L5 und L5 Derby sollen grün bleiben).

### 28.11.2026 spät: L4b Investoren bei Computer-Vereinen (Zweig `mitarbeit/popolupo-l4b-investor-ki`, auf k13l-pokaltage f2e4bf2)

Hinter demselben Schalter wie dein Investor (`REGELN.finanzen.investor.an`, aus). In Lauf 31 ändert sich also keine Zahl. Die Konten sind seit Lauf 30 grün, darum jetzt (vorläufig, ohne Rückfrage).
- Zum Saisonstart nach dem Jahresabschluss bekommt ein Verein der 1. bis 3. Liga ohne Investor mit 2 % ein Angebot, etwa eines je Saison in allen drei Ligen. Es steht fest aus dem Seed und zieht keine Zufallszahl.
- Die Kasse entscheidet: unter 25 % der erwarteten Jahreseinnahmen 49 %, unter 60 % dann 20 %, sonst Absage und zwei Saisons Ruhe. Zweite Mannschaften bekommen kein Angebot.
- Ab 25 % rechnet der Kaderplan mit 2 Punkten mehr Niveau. Der Verein sucht stärkere Neuzugänge und ersetzt schwache Stammspieler früher.
- Meldung für die 1. und 2. Liga. Test `finanzen` Nr. L4b.

Nach den Prüfungen GT (Pokal) und GU (Investoren), beide auf diesem Zweig behoben, Einzelheiten in der Konsistenzprüfung:
- Die Angebote an Computer-Vereine kamen mit eingeschaltetem Schalter gebündelt, bis zu zwölf in einer Saison. Jetzt sind sie wie bei FX1 nachgemischt, ebenso die Auswahl der Pokalpaarungen.
- Nach einer Absage kommen zwei Saisons lang keine Angebote. Die Sternsuche rechnet ohne den Aufschlag des Investors.
- Pokal: Spielt dein Verein in Runde 1 am Sonntag, dauert die Vorbereitung einen Tag länger. Wer am ersten Tag einer geteilten Runde ausscheidet, ist sofort raus, auch schon mit T8.2 ohne Schalter: Pokal-Ansicht, Kalender mit Ergebnis, Rolle „spielt im Pokal“.
- Beide Tests sind schärfer: keine Zufallszahl, Runde 1 genau die Hälfte, Angebote verstreut.

**Bitte, wenn die Maschine frei ist:** `finanzen` (L4 und L4b). Später gern einmal `node tests/welt.js 10 5 investor`, um zu sehen, ob sich die Kräfte über die Jahre verschieben. Am Ende steht eine Liste der Vereine mit Investor, mit Liga, Platz und Ansehen.

### 28.11.2026 spät: K13l Pokal an zwei Tagen (Zweig `mitarbeit/popolupo-k13l-pokaltage`, auf t30-feinschliff 5fd554f)

Der letzte offene Punkt aus K13 (Nr. 12). **Der Schalter ist aus**, darum ändert sich in Lauf 31 keine Zahl. Lauf 31 bleibt auf `t30-feinschliff`.
- Mit Schalter spielt wie beim DFB etwa die Hälfte einer Pokalrunde am zweiten Tag: Dienstag und Mittwoch, in Runde 1 Samstag und Sonntag. Das Finale bleibt an einem Tag.
- Die Paarungen aus dem Europapokal (T8.2) zählen mit. Welche dazukommen, steht fest aus dem Seed, ohne Zufallsstrom.
- Dazu kommen nur Paarungen, deren beide Vereine am zweiten Tag drei Tage Abstand zu allen übrigen Spielen und Testspielen haben. Die Liga muss ihretwegen also nichts verlegen.
- Auslosung, Pokal-Ansicht und Meldung nennen beide Tage.
- Einzuschalten im Menü unter „Neue Regeln ausprobieren“, gilt ab der nächsten Auslosung (`REGELN.wettbewerbe.pokal.zweiTage`).

**Bitte, wenn die Maschine frei ist:**
- `wettbewerbe` mit dem neuen Fall K13l;
- einmal `node tests/wettbewerbe.js 3 4 zweiTage`. Dann laufen alle Prüfungen der Datei mit dem Schalter an, vor allem die 72 Stunden.

### 28.11.2026 abends: Lauf 30 übernommen: Konkurrent, Ersatzspieler mit Wechselwunsch, Kondition (Zweig `mitarbeit/popolupo-t30-feinschliff`, auf l4-investor 892ead7 und `claude/compassionate-galileo-bsbua4` 3f3a659)

Danke für Lauf 30 und besonders für die Diagnose zum Konkurrenten. Seit Lauf 29 erledigt sind:
- Konten (Faktor 0,64 bis 0,91);
- Dauerkrise (0,76 / 0,78 / 0,53);
- Gleichschritt (150 Tage);
- Remis (23 %);
- Ausgewogene Kader;
- `zweite` Nr. 11;
- die 3. Liga im Finanzmodell.

Geändert (alles vorläufig):
- **T30.2, Konkurrent (Fund im Spiel):**
  - Deine Rechnung stimmt. Das Ziel fällt schnell, die Stimmung folgt mit 0,2 je Woche aber zu langsam. Der Abzug `je` wirkt nur über das Ziel und bewegt die Stimmung bis zum zehnten Spiel um höchstens etwa 2 Punkte, egal ob 1, 3 oder 6.
  - Neu: Nach der Schonfrist kostet jedes weitere Spiel hinter dem Konkurrenten zusätzlich sofort −2 Stimmung, Diva −4. Das ist dasselbe Muster wie bei der Tribüne (`bank.rivale.proSpiel`, `js/kabine.js` bankFall).
  - Grob gerechnet liegt die Stimmung zum zehnten Spiel damit etwa 8 Punkte tiefer. Die Fälle ohne Wunsch (44 bis 55) rutschen dann größtenteils unter 40. K14 Nr. 25 ist nachgetragen.
- **T29.2, Wechsel mit Ablöse (Lücke im Spiel):**
  - Ein Ersatzspieler, also kein Stammspieler, mit Wechselwunsch ab Stufe 3 saß in einer genau vollen Gruppe fest. Es gab keinen Bedarf für einen Nachfolger, und Regel B ließ keine Liste zu. Das passt dazu, dass die Liste über die Saisons von 178 auf 62 bis 85 schrumpft, obwohl das Budget reicht.
  - Neu: Er bekommt wie ein Stammspieler einen Nachfolger. Der Bedarf hat Priorität 1 und gilt für seinen Rang. Danach steht er nach Regel B auf der Liste. „Erst kaufen, dann verkaufen“ bleibt also.
  - Test in `welt` nach Nr. 57, K31 §5.2.
  - Erwartet: mehr Käufe und mehr gelistete Spieler, mehr Wechsel mit Ablöse und eher weniger offizielle Wechselwünsche je Kader.
- **T30.1, Kondition zum ersten Ligaspiel:** In Woche 4 der Vorlage „Vorbereitung“ ist Tag 2 jetzt Kondition statt Technik. Diese Woche gilt bis zum ersten Pflichtspiel. Seit Lauf 11 lag der Wert bei 77,6 bis 82,6, erwartet sind etwa 2 Punkte mehr. K07 Nr. 12 ist nachgetragen.

Bewusst nicht geändert:
- **T28.1, 2. Liga 2,1:**
  - Alle drei Ligen steigen in den ersten zwei Saisons und bleiben dann stehen: 1. Liga +1,1, 2. Liga +2,1, 3. Liga +1,4. Das ist eher ein Einschwingen von den Startdaten als eine Drift.
  - Die Auslandskäufe der 2. Liga hatten wenig Einfluss (0,3 → 0,2 brachte 2,2 → 2,1).
  - Ich warte ab, was die Änderung bei den Wechseln mit Ablöse bewirkt, und entscheide danach.
- **finanzmodell:** Die 1. Liga liegt 2026 bei 9,0, wie seit Lauf 24, 2027 bei 9,7 und 2028 bei 11,1 (grün). Die 2. Liga liegt 2028 bei −1,7. Ich beobachte das.
- **T30.3, Tempo:** Gern der Vergleich mit `tempo.js`, sobald die Maschine frei ist. Die Ströme je Spieler kosten etwas.

Auf diesem Zweig liegen auch L5 (Fan-Stimmen, nur Anzeige), L4 (Investor, Schalter aus) und der Punkt „Dauerkarten“ in der Liste vor dem Saisonstart. Alle drei ändern keinen Wurf und keine Zahl im Lauf.

Nach Prüfung GR von L5 und L4 (nur niedrige Befunde, Konsistenzprüfung §GR):
- Das Geld vom Investor ist eine Einlage. Es steht unter dem Saldo und zählt nicht als Ergebnis (`finErgebnis`).
- Die Sperre gilt je Verein.
- Die Investor-Karte hält immer.
- Die Forumstexte zu Entscheidungen und Umfeld sind allgemein, vor dem ersten Pflichtspiel kommen Sommertexte.
- Neu ist der Test `fans` Nr. L5 Derby. Ohne Investor ändert sich keine Zahl.

Nach Prüfung GS dieser Korrekturen (ein mittlerer Befund, Konsistenzprüfung §GS):
- **GS1:** Ein junger Ersatzspieler mit Wechselwunsch wurde nach dem Kauf seines Nachfolgers zum Talent und stand dann nie zum Verkauf. Jetzt darf er gehen. Neuer Fall in `welt` nach Nr. 57.
- Der Nachfolger muss stärker sein als der Spieler, der weg will.
- Leihspieler und abgestellte Profis bekommen keinen Nachfolger.
- Auf der Tribüne hinter dem Konkurrenten gilt nur der Abzug der Tribüne.
- Die Monatszeile kennt die Einlage des Investors. `finanzen` Nr. 5 rechnet sie mit.
- **Bitte bei Lauf 31 beachten:** Die Dauerkrise in `kabine` Nr. 1 kann durch den Abzug je Spiel steigen (Hinweis GS7).

Eure Abwanderung nach Geld (40e9f05) ist ohne Konflikt eingemischt, danke. Danke auch für den Tempo-Vergleich: Der Zufall je Spieler kostet nichts Messbares, T30.3 ist damit erledigt.
- Ihr habt mit der Abwanderung eine höhere Dauerkrise gemessen, bei Seed 6 0,98. Deshalb gilt der neue Abzug je Spiel hinter dem Konkurrenten nur noch bis zum Gesprächswunsch (`p.ww < 2`). Danach entscheidet das Gespräch.
- So zielt der Abzug auf den Konkurrenten-Test und schiebt nicht noch mehr Spieler in die Stufe 3.
- Die Rekordangebote lasse ich wie von euch vorgeschlagen aus. Die Entscheidung steht in `_offene-entscheidungen.md`.
- Lauf 31 bitte auf `mitarbeit/popolupo-t30-feinschliff` mit diesem Stand.

**Bitte für Lauf 31:**
- alle Tests;
- aus `welt` 10 die Zeilen Wechsel mit Ablöse (mit „gelistet“), Konten und Ausgewogene Kader;
- `kabine` mit Seed 5, 6 und 7 (Konkurrent, Dauerkrise, Tribüne);
- `sommer`, `spielermodell`, `finanzmodell 3`, `fans` (neu L5), `finanzen` (neu L4), `vorbereitung` (neun Punkte), `karten` (Katalog mit der Investor-Karte).

### 28.11.2026: Dauerkarten in der Liste „Vor dem Saisonstart“ (Zweig `mitarbeit/popolupo-l4-investor`, nach 83b7232)

- Neuer Punkt „Dauerkarten“ (K27b, K12b §5.1). Er zeigt den Rabatt: Standard, deine Wahl oder schon verkauft. Er ist nie offen, weil ohne Wahl der Standard gilt. Darum bringt er keine neue Erinnerung.
- `tests/vorbereitung.js` Nr. 1 erwartet jetzt neun Punkte statt acht, „Dauerkarten“ steht am Anfang auf „Standard“.
- Kein Zufall, keine Wirkung: Lauf 30 rechnet gleich.

### 28.11.2026: L4 Investor und 50+1 (Zweig `mitarbeit/popolupo-l4-investor`, auf l5-fanstimmen 84cbd3e)

Eine Lücke aus `konzepte/_luecken.md` (L4), entschieden ohne Rückfrage und vorläufig. **Der Schalter ist aus**, Lauf 30 rechnet deshalb genau gleich.
- **Neu:** Karte „Ein Investor will einsteigen“ für deinen Verein. Für 49 oder 20 % der Anteile gibt es Anteil × 1,5 × erwartete Einnahmen einer Saison. Die Stimmenmehrheit bleibt nach 50+1 beim Verein, je Verein gibt es nur einen Investor.
  - Die Fans reagieren im Baustein Entscheidungen mit −10 bei 49 % und etwa −4 bei 20 %.
  - Ab 25 % redet der Investor mit wie ein ehrgeiziger Präsident.
  - Die Voreinstellung ist „Ablehnen“, der Co-Trainer verkauft nie.
  - Das Geld steht als „Investor“ in der Bilanz, zählt aber nicht für das Nebenziel Finanzen.
- **Schalter:** `finanzen.investor.an`, im Menü unter „Neue Regeln ausprobieren“. Die Karte hat `nurMit:'investor'` und würfelt nur mit eingeschaltetem Schalter mit (wie die Länderspiel-Karten, Prüfung FQ5).
- **Test:** neu `tests/finanzen.js` Nr. L4. `flutlicht-tools/kartenpruefung.pl` kennt den neuen Platzhalter `{anteil:Prozent}`.
- **Bitte für Lauf 30:** zusätzlich `node tests/finanzen.js` und `node tests/karten.js`. Das sind Katalog-Prüfung und Schalter-Test: Die neue Karte darf ohne Schalter nicht im Mischen sein.

### 28.11.2026: L5 Fan-Stimmen im Netz (Zweig `mitarbeit/popolupo-l5-fanstimmen`, auf gq-korrekturen cba66b7)

Eine Lücke aus `konzepte/_luecken.md` (L5), entschieden ohne Rückfrage und vorläufig. Gebaut, während ich auf Lauf 30 warte.
- **Neu:** In der Fan-Karte im Stadion steht „Aus dem Fanforum“ mit drei kurzen Beiträgen unter erfundenen Forumsnamen.
  - Die Themen kommen aus den Bausteinen der Fanstimmung: Erfolg, Preise, Publikumslieblinge mit Namen, Verkäufe und Fan-Gespräch.
  - Vorn stehen der Protest (unter 30) und das Derby (nächstes Ligaspiel in 7 Tagen).
  - Fehlt ein Thema, füllt die allgemeine Stimmung auf. In der Sommerpause geht es um Transfers.
- **Ohne Wirkung auf den Lauf:** Die Beiträge liegen nicht im Spielstand und wirken auf nichts. Sie wählen über `hash32` je Seed, Saison, Woche und Verein, nicht über einen Zufallsstrom. Lauf 30 rechnet deshalb genau gleich, ob er auf cba66b7 oder auf diesem Zweig läuft.
- **Test:** neu `tests/fans.js` Nr. L5. Er prüft:
  - drei Beiträge mit verschiedenen Namen;
  - gleiche Beiträge bei gleichem Stand;
  - Spielstand und Grundstrom unverändert;
  - ein Liebling wird genannt;
  - bei Stimmung 20 kommt der Protest zuerst;
  - die Karte zeigt das Forum;
  - mit `stimmen.an=false` gibt es nichts davon.
- **Bitte für Lauf 30:** zusätzlich `node tests/fans.js`. Wenn möglich, im Browser einen Blick auf die Fan-Karte im Stadion werfen: Passen Ton und Länge der Beiträge?

### 28.11.2026: Prüfung GQ (Zweig `mitarbeit/popolupo-gq-korrekturen`, auf t29-konten 839760f)

Ein Prüf-Agent hat 631c67b..839760f nur gelesen: Jahresabschluss der Computer-Vereine, Zufall je Spieler, die neuen Werte aus Lauf 26 bis 29 und die Tests dazu. Einzelheiten in `konzepte/_konsistenzpruefung.md` §GQ.
- GQ1 behoben: Die Spielerkarte zeigt den Abzug „hinter einem Konkurrenten“ jetzt mit einer Nachkommastelle (−1,5, −4,5), wenn er eine hat. Vorher stand dort auf ganze Zahlen gerundet −2 oder −5. Das Spiel selbst rechnete schon richtig.
- Hinweis für Lauf 30: Mit dem Zufall je Spieler ziehen auch spätere Würfe aus den Strömen „Tag“ und „Training“ andere Zahlen. Werte zu einem festen Seed (etwa Seed 5 in `kabine`) können sich deshalb verschieben, ohne dass sich an den Regeln etwas geändert hat.
- Für Lauf 30 gilt die Bitte unten unverändert, gern gleich auf diesem Zweig (nur die Anzeige ist neu).

### 28.11.2026: Lauf 29 übernommen: Konten, 2. Liga, Kabine, Zufall je Spieler (Zweig `mitarbeit/popolupo-t29-konten`, auf t28-feinschliff und `claude/compassionate-galileo-bsbua4` e55bd9c)

- **Lauf 29:** 52 grün, 7 rot. Dazu der neue Plan „Zielplattform“ (f52632f) übernommen: Das Spiel läuft nur als Windows-App. Im Code ist nichts nur für das Handy gebaut, die Anpassung an schmale Fenster bis 360 px bleibt.
- **Erledigt:** `sommer` 81,7 (grün), `spielermodell` 1. Liga 1,2 (grün), Kämpfer, Diva und Tribüne mit Seed 5, 6 und 7 grün (T28.2 zum Teil).
- **T29.1, Konten der Computer-Vereine (vorläufig):** Rücklage 0,3 statt 0,4, Anteil 0,8 statt 0,7 (`RCV.finanzen.ueberschuss`, K31 §3.3).
  - Mit den alten Werten lag der Faktor 2028, 2029 und 2032 bei 1,04, 1,02 und 1,01. Der Zufluss vor dem Abschluss erreichte 1,7 Mrd. je Saison.
  - Die Formel im Kommentar traf das genau: Rücklage + Zufluss / Anteil = 0,4 × 3,3 + 1,45 / 0,7 = 3,4 Mrd. Mit den neuen Werten etwa 0,3 × 3,4 + 1,6 / 0,8 = 3,0 Mrd., Faktor um 0,9.
- **T28.1, 2. Liga wird stärker (vorläufig):** Die 2. Liga kauft mit 20 statt 30 % je Suche im Ausland (`RCV.ausland.chance`, K32 Nr. 20).
  - Im Ausland braucht ein Spieler keinen Listenplatz, der Käufer nimmt den stärksten bezahlbaren. Schnitt der besten 14: 69,6 → 71,8.
  - In der 1. Liga ging die Spanne nach dem Schritt auf 35 % von 1,6 auf 1,2 zurück.
  - Weniger Käufe im Ausland lassen mehr Geld in den Ligen. Das fängt der stärkere Jahresabschluss auf. Wer im Inland kauft, statt im Ausland, hilft auch den Wechseln mit Ablöse (T29.2: 2033 nur 14 bei 11 Käufen im Ausland).
- **T26.2, Dauerkrise (vorläufig):** Das Gespräch der Computer-Trainer (und deines Co-Trainers) gelingt zu 65 statt 55 % (`RKA.ki.gelingt`, K14 §12 Nr. 16, K15).
  - Seed 5 lag dreimal über 1 (1,05, 1,05, 1,07), Seed 6 und 7 darunter, im Mittel der letzten sechs Messungen 0,93. Vor den Käufen im Ausland waren es stets 0,75.
  - Ein misslungenes Gespräch führt nach fünf Wochen zum offiziellen Wunsch, darum wirkt die Erfolgsquote direkt.
- **T28.2 Rest, Konkurrent (vorläufig):** Abzug je Spiel hinter dem Rivalen 1,5 statt 1 (`RKA.bank.rivale.je`, K14 §12 Nr. 25), zum zehnten Spiel −10 statt −7.
  - Nach zehn Spielen erreichten mit sechs Vereinen und drei Seeds nur 50, 59 und 76 % den Gesprächswunsch, im Mittel etwa 62 % (verlangt 70 %).
  - Kämpfer bleiben in den ersten drei Spielen bei 0. Diven haben keine Schonfrist und verlieren etwas schneller.
  - Der härtere Konkurrent bringt mehr Spieler zum Gesprächswunsch. Das gleicht das bessere Gespräch (65 %) bei der Dauerkrise aus.
- **T29.4, Gleichschritt (Fehler im Spiel, behoben):** Training am Tag, Krankheit und Entwicklung in der Woche würfeln jetzt je Spieler aus einem eigenen Strom, die Lernziele je Verein (`js/ablauf.js`, `js/medizin.js`, `js/spieler.js`, K02 §3.1).
  - Vorher würfelten alle Spieler nacheinander aus einem Strom. Unterschied sich ein Verein (im Test Verein 30, der in der einen Welt dir gehört), verschoben sich die Würfe aller Spieler dahinter.
  - Tag 138 liegt in der Länderspielpause. Dort bucht das Wochentraining die Entwicklung fast aller Spieler der 1. und 2. Liga, der Zufallsanteil (bis ±0,06) erklärt 76,40 gegen 76,45. Die Stimmung folgt über das Gehalt im Ziel.
  - Folge: Die Würfe für Training, Krankheit und Entwicklung sind in jedem Seed neu verteilt. Im Mittel ändert sich nichts, einzelne Werte können sich zufällig verschieben.
- **T29.5 behoben (nur der Test):** `zweite` Nr. 11 läuft ohne Entlassung. Der Simulator-Trainer wurde nach 2026 entlassen und übernahm Union Berlin, das keine Zweite hat.
- **T29.3 (nur die Anzeige):** `welt` „Ausgewogene Kader“ zeigt jetzt Anzahl und eine Nachkommastelle. „5 %“ waren gerundet 3 von 55 Vereinen, also 5,5 %. Die Grenze bleibt (K31 §10). Weniger Käufe im Ausland sollten helfen.
- **Zielplattform:** In `tests/spielstand.js` und `tests/README.md` heißt die Grenze jetzt „knapper Browser-Speicher (2,5 Mio. Zeichen)“ statt „Safari-Grenze“. Der gepackte Rückfall bleibt nur für die Browser-Tests (PLAN §2 Nr. 4).
- **Nur beobachten:** `kalibrierung` Remis 23 % (Rand, Lauf 28 26 %). `finanzmodell` 3. Liga 2027 und 2028 −2,6 und −2,9 (Ziel −1 ± 1,5), 1. Liga 2026 9,0 und 2028 7,4. `akzeptanz` nur das Tempo der Maschine; die neuen Ströme je Spieler kosten etwas Rechenzeit (geschätzt, nicht gemessen). Bitte das Tempo mit `tempo.js` gegen den Stand von Lauf 29 vergleichen.
- **Bitte testen (Lauf 30 auf diesem Zweig):** alle Tests.
  - Wörtlich bitte aus `welt 10` alle zehn Zeilen „Konten der Computer-Vereine …“, alle zehn Zeilen „mindestens 15 Wechsel mit Ablöse“ und die Zeile „Ausgewogene Kader“.
  - Dazu `node tests/kabine.js` mit Seed 5, 6 und 7: je die Zeile „Keine Dauerkrise“ und die Zeilen zu „Konkurrent“ und „Tribüne“.
  - Dazu `spielermodell` (Zeilen „Gleichgewicht“), `lizenz` (Zeile „Gleichschritt“), `zweite` (Nr. 11), `node tests/finanzmodell.js 3` (Zeilen „Saldo …“) und `kalibrierung` (Remis, Auswärtssiege).

### 27.11.2026: Lauf 28 übernommen: weniger Käufe der 1. Liga im Ausland, `kabine` unabhängig vom Seed (Zweig `mitarbeit/popolupo-t28-feinschliff`, auf t26-abschluss und `claude/compassionate-galileo-bsbua4` 166f29f)

- **Lauf 28:** 56 grün, 3 rot (`kabine`, `spielermodell`, `akzeptanz` nur das Tempo der Maschine).
- **T26.1 erledigt, Jahresabschluss bleibt wie er ist:**
  - In `welt 10` liegt der Faktor in allen zehn Saisons unter 1: von 0,69 bis 0,97 (2030), danach fällt er auf 0,77 (Lauf 26: bis 3,42). Die Konten liegen zwischen 2,1 und 3,3 Mrd.
  - Der Posten „Überschuss“ nimmt je Saison 0,8 bis 1,5 Mrd. weg.
  - Wechsel mit Ablöse bleiben in allen Saisons im Ziel (15 bis 37). Die späten Saisons sind knapp, wie schon in Lauf 26. Dort fehlt es an gelisteten Spielern, nicht an Geld: Die Budgets zum Sommer liegen bei rund 0,9 Mrd.
- **T26.3 erledigt:** `sommer` mit Kondition 80,1, im Ziel, aber am unteren Rand.
- **Neu (vorläufig): Die 1. Liga kauft seltener im Ausland**, mit 35 statt 50 % je Suche (`RCV.ausland.chance`, K32 Nr. 20). Drei knappe Werte haben dieselbe Spur:
  - `finanzmodell`, 1. Liga 2026: 9,2 statt 10,5 Mio. (Lauf 24, vor den Käufen im Ausland). Die Kader wuchsen von 28,4 auf 28,8 Spieler, Gehalt und Stab um 1,4 Mio.
  - `kabine`: offizielle Wechselwünsche je Kader mit Seed 5, 6 und 7 1,05, 0,98 und 0,96, im Mittel 1,00 (Grenze 1, vor den Käufen im Ausland stets 0,75).
  - `spielermodell`: Die Stärke der 1. Liga steigt um 1,6 (erlaubt 1,5), die der 2. Liga um 2,1 (erlaubt 2).
  - Ursache: Wen ein Zugang aus dem Ausland ersetzt, der findet als Erstligist kaum einen Käufer, weil er nicht weit nach unten geht. Er bleibt und sitzt draußen. Das Geld bindet seit Lauf 26 der Jahresabschluss, die Käufe im Ausland müssen es nicht mehr tun. 2. und 3. Liga bleiben bei 30 und 15 %.
- **T28.2 behoben (nur der Test):**
  - `kabine` Nr. 14 baute sechsmal dieselbe Welt, also drei Fälle je sechsmal gezählt. Jetzt sind es sechs verschiedene Vereine (4 bis 9).
  - Die Diva vergleicht sich jetzt mit dem Spieler ohne Eigenschaft (mindestens 3 weniger) statt mit der festen Grenze −6. Drei Spiele kosten sie je −2, die Trägheit holt einen Teil davon zurück, darum kippte −6 mit dem Seed.
  - Nr. 16 läuft ohne Konkurrenten wie Nr. 15 (`platzRivale` aus). Mit Seed 6 und 7 hatte der Spieler auf der Tribüne zufällig einen gleich starken in der Startelf, darum −6 statt −4.
- **Offen, nur beobachten:** `finanzmodell` 1. Liga 2028 schwankt stark (Lauf 26: 7,2, Lauf 28: 12,9 Mio.), ebenso die 2. Liga 2028 (−1,2 bzw. −3,7, dort mit drei teuren Absteigern). Vor einer Änderung erst den nächsten Lauf abwarten.
- **Bitte testen (Lauf 29 auf diesem Zweig):** alle Tests.
  - Wörtlich bitte aus `welt 10` alle zehn Zeilen „Konten der Computer-Vereine …“ (der Faktor 2030 war mit 0,97 knapp) und alle zehn Zeilen „mindestens 15 Wechsel mit Ablöse“.
  - Dazu `node tests/kabine.js` mit Seed 5, 6 und 7: je die Zeile „Keine Dauerkrise“ und die Zeilen zu „Konkurrent“ und „Tribüne“.
  - Dazu `spielermodell` (Zeilen „Gleichgewicht“), `sommer` (Kondition) und `node tests/finanzmodell.js 3` (Zeilen „Saldo …“).

### 27.11.2026: Lauf 26 übernommen: Jahresabschluss der Computer-Vereine (Zweig `mitarbeit/popolupo-t26-abschluss`, auf t25-geld und `claude/compassionate-galileo-bsbua4` 1e0c0e8)

- **Lauf 26:** 54 grün, 5 rot. Lauf 27 (gezielt zur Zielplattform) alle grün.
  - Im Ziel:
    - Abwehrdruck 0,03: Abwehr +1,1, zum ersten Mal seit Lauf 1 grün.
    - Auswärtssiege 32 % bei Heimvorteil 1,025.
    - Langzeit-Spannung Ø Platz 6,0.
    - Wechsel mit Ablöse in allen zehn Saisons im Ziel (16 bis 37, dazu 5 bis 9 aus dem Ausland).
- **Geld der Computer-Vereine (echtes Problem, weiter offen):** Die Käufe im Ausland reichen nicht.
  - Je Saison gehen nur 100 bis 230 Mio. hinaus. Herein kommen 500 bis 1.100 Mio. aus Verkäufen ins Ausland, 270 bis 400 Mio. aus dem Europapokal und gut 100 Mio. aus dem Pokal.
  - Die Konten stiegen in zehn Saisons von 2,1 auf 11,6 Mrd., Faktor 3,4.
  - Ursache: Computer-Vereine kaufen nur nach Bedarf. Mehr Geld ändert ihr Verhalten nicht.
  - **Neu (vorläufig): Jahresabschluss.** Am 1. Juli nach dem Bauen gibt der Vorstand 70 % dessen außerhalb des Kaders aus, was über einer Rücklage von 40 % der erwarteten Jahreseinnahmen liegt (`kiUeberschuss`, K31 §3.3). Das Geld verlässt die Ligen. Dein Verein ist ausgenommen.
  - Grob erwartet: Faktor um 0,8 bis 1 statt 3,4.
  - Test `welt` Nr. 4c; in `welt 10` steht der Posten als „Überschuss“.
- **Offen, zu messen:**
  - `kabine`: 1,05 offizielle Wechselwünsche je Kader (Grenze 1), vorher stets 0,75. Gemessen wird mit einem Seed über eine Saison.
  - `sommer`: Kondition 78,9 (Ziel 80–88). Der Wert schwankt seit Lauf 11 zwischen 77,6 und 82,6.
  - `finanzmodell` 1. Liga: 9,2 / 12,0 / 7,2 Mio. (Ziel 11 ± 1,5). 2028 stiegen Gehalt und Stärke (+7,9 Mio., Stärke 73,6 → 74,4). Möglicher Grund: Die Käufe im Ausland bringen starke Spieler mit vollem Gehalt in die 1. Liga.
  - Zu allen drei erst weitere Seeds, dann entscheiden.
- **Bitte testen (Lauf 28 auf diesem Zweig):** alle Tests.
  - Wörtlich bitte aus `welt 10` alle zehn Zeilen „Konten der Computer-Vereine …“ und alle zehn Zeilen „mindestens 15 Wechsel mit Ablöse“.
  - Dazu `node tests/kabine.js 6` und `node tests/kabine.js 7` (je die Zeile „Keine Dauerkrise“), `node tests/sommer.js` und `node tests/finanzmodell.js 3` (Zeilen „Saldo …“).

### 27.11.2026: Lauf 25 übernommen: Abwehrdruck, Geld der Computer-Vereine (Zweig `mitarbeit/popolupo-t25-geld`, auf t24-abwehr und `claude/compassionate-galileo-bsbua4` 874a4ee)

- **Lauf 25:** 53 grün, 4 rot. GO und GL9 sind grün, ebenso `desktop` (11 ✓). Die Wechsel mit Ablöse sind in allen zehn Saisons im Ziel (18 bis 40).
- **Engine (vorläufig):** `abwehr.jePunkt` 0,022 → 0,03. Aus dem Vergleich trifft nur diese Einstellung alle Ziele: Abwehr +1,1, Mittelfeld +1,5, Angriff +1,7 Punkte, Tore je Spiel 2,94 statt 2,93.
  - Der Abwehrdruck verstärkt den Heimvorteil. Die Auswärtssiege lagen schon in Lauf 25 mit 30 % am unteren Rand. Fallen sie darunter, senke ich den Heimvorteil leicht.
- **Geld der Computer-Vereine (echtes Problem):** Die neue Messung zeigt, dass die Budgets aller Vereine in zehn Saisons von 0,46 auf 7,6 Mrd. steigen. Genutzt wird davon 1 %.
  - Die Ursache liegt im Code offen: Geld kommt von außen herein (Verkäufe ins Ausland, Europapokal, dazu der gewollte Überschuss der 1. Liga). Hinaus geht nichts, denn Computer-Vereine kaufen nicht im Ausland, und Gehälter richten sich nur nach der Stärke.
  - Neu in `welt 10`: je Saison eine Zeile „Konten der Computer-Vereine …“ mit der Summe der Konten gegen die erwarteten Jahreseinnahmen (vorläufig höchstens das 1-Fache), dazu die Veränderung nach Quelle.
  - **Gegenstrom gebaut (K32 §7, vorläufig):** Computer-Vereine kaufen jetzt auch im Ausland. Das stand seit K32 im Konzept und fehlte bisher. Bei jeder Lücke suchen sie mit einer Chance je Liga (50 / 30 / 15 %) auch im Auslandspool. Es gelten dieselben Regeln wie im Inland, der Preis ist derselbe wie für dich, in der Wahl zählt ein Punkt Abschlag. Die Ablöse verlässt die Ligen. Wer in derselben Saison ins Ausland ging, wird nicht zurückgekauft. Test `welt` Nr. 4b. Die Zeile zu den Wechseln mit Ablöse nennt die Käufe im Ausland getrennt.
  - **Prüfung GP** (lesender Agent): Der Kauf im Ausland bricht nichts. Behoben:
    - Je Suche beobachtet ein Verein nur 5 / 3 / 2 zufällige Auslandsvereine, der Abschlag ist 2 statt 1. Sonst stünden rund 1.660 Poolspieler gegen die Handvoll Gelisteter im Inland, und fast jede Suche endete im Ausland.
    - Die Sperre gegen den Rückkauf gilt für jeden Wechsel ins Ausland. Wer gerade aus dem Ausland kam, wandert 180 Tage nicht wieder ab.
    - `transfers` zählt nur noch Wechsel mit deutschem Verkäufer.
    - Entschieden (vorläufig): Führt der Stab deine Transfers, kauft er wie die Computer-Vereine auch im Ausland. Die B-Lizenz gilt für dich selbst (K36).
- **Heimvorteil (vorläufig):** ×1,03 → ×1,025. Die Auswärtssiege lagen in den Läufen 19 bis 25 bei 29 bis 32 % (Ziel 30–36 %), und der stärkere Abwehrdruck verstärkt den Heimvorteil.
- **T25.1 Langzeit-Spannung:** gewertet wird jetzt das Mittel der letzten fünf Saisons. Ein einzelner Saisonwert mit fünf Vereinen schwankte zu stark (Läufe 22 bis 25: 6,0 / 6,0 / 5,4 / 9,6), die Zeile nennt den Wert je Saison mit. Die 3. Liga zählt jetzt ab Platz 37, vorher wie die 2. Liga.
- **Randwerte:** `spielermodell` 2. Liga Spanne 2,2 (Grenze 2), `kalibrierung` Auswärtssiege 30 %. Beide liegen knapp an der Grenze und schwanken von Lauf zu Lauf.
- **Zielplattform (Entscheidung des Nutzers, 27.11.):** Das Spiel läuft nur als Windows-App (eigener Container, Electron mit Chromium), nicht mehr als Browserspiel. Der offene Punkt zur Speichergrenze in Safari (Prüfung GK6) entfällt, `_luecken.md` und `_konsistenzpruefung.md` sind nachgezogen. Die Erinnerung am Saisonende nennt Safari nicht mehr.
- **Bitte testen (Lauf 26 auf diesem Zweig):** alle Tests, auch `tests/offline.js`. Wörtlich bitte die ✓/✗-Zeilen aus `kalibrierung` (Auswärtssiege) und `akzeptanz` (Sensitivität), aus `welt 10` alle zehn Zeilen „Konten der Computer-Vereine …“ und die Zeile „Langzeit-Spannung …“ sowie alle zehn Zeilen „mindestens 15 Wechsel mit Ablöse“ (mit den Käufen im Ausland), aus `transfers` die Zeile zu den Wechseln mit Ablöse, aus `node tests/finanzmodell.js 2` die Zeilen „Saldo …“.

### 27.11.2026: Prüfung GO, Ligaklausel bei Verlängerung (Zweig `mitarbeit/popolupo-t24-abwehr`)

- **Prüfung GO** (lesender Agent) der Verlängerung im Gehaltsrahmen und des Auffüllens nach dem Jobwechsel. Rechnung und Zufall sind in Ordnung, drei Funde sind behoben:
  - Ein neuer Vertrag löscht jetzt immer den Merker der Ligaklausel, auch eine Verlängerung zum gekürzten Gehalt. Vorher sprang das Gehalt nach dem Wiederaufstieg ohne Gehaltsrahmen zurück. Neuer Test `vertraege` Nr. 4d.
  - `tests/akzeptanz-sweep.js`: Die dritte Einstellung heißt jetzt „IV Mitte 0,95 außen 0,05“, so wie sie misst.
  - `tests/welt.js` Nr. 7: Das Auffüllen des alten Vereins nach einem Jobwechsel zählt in der Diagnose kleiner Kader nicht mehr als Auffüllen im Sommer.
- **Windows-App (Prüfung GL9, offen seit GL):** Die App schreibt einen unveränderten Spielstand nicht noch einmal. Vorher ging bei fast jedem Klick, auch beim Wechsel des Reiters, die ganze Datei mit fsync auf die Platte. Neuer Test `spielstand` Nr. 6 mit nachgebauter Brücke. `tests/desktop.js` bitte einmal mitlaufen lassen, falls die App gebaut werden kann.
- **Wechsel mit Ablöse in späten Saisons (`welt 10`, seit Lauf 12 oft 11 bis 14 statt mindestens 15):** Die Zeile nennt jetzt auch die Käufer je Liga und für den Anfang jedes Fensters, wie viele Computer-Vereine ein Budget haben, wie viel zusammen und wie viele Spieler gelistet sind. Damit sehe ich, ob das Geld fehlt, das Angebot oder die Nachfrage. Nur Diagnose, der Lauf bleibt gleich.
- **L6 Schriften von Claude (118894d) zusammengeführt:** Barlow, Saira Condensed und VT323 liegen jetzt im Spiel, nichts mehr von Google. Durchgesehen: `unicode-range` je Zeichensatz wie bei Google, keine Sicherheitsrichtlinie (CSP), die `data:`-Schriften sperrt, auch nicht in der Windows-App. Nachgezogen: `muster/regler.html` lud die Schriften noch von Google und nimmt jetzt `../css/schriften.css`. `tests/offline.js` prüft die Musterseiten mit.
- **Bitte testen (Lauf 25 auf diesem Zweig, neuester Stand):** alle Tests (neu: `tests/offline.js`), dazu `node tests/akzeptanz-sweep.js 100` mit allen vier Zeilen wörtlich. Aus `node tests/finanzmodell.js 2` die ✓/✗-Zeilen „Saldo …“, aus `welt 10` die Zeilen „Saisonende …“ und alle zehn Zeilen „mindestens 15 Wechsel mit Ablöse“ wörtlich, auch die grünen.

### 27.11.2026: Läufe 23 und 24 übernommen, Vergleichsskript für die Abwehr (Zweig `mitarbeit/popolupo-t24-abwehr`, auf t22-korrekturen und `claude/compassionate-galileo-bsbua4` 1322c6e)

- **Lauf 24** (gezielt):
  - T22.1 ist erledigt, keine leeren Gruppen und keine Kader unter 15 mehr.
  - Finanzen: 8 von 9 Zeilen im Ziel. Die 3. Liga ist mit dem Gehaltsrahmen stabil (−1,8 / −2,0 / −1,9), die 1. Liga erholt sich (+11,3 in der dritten Saison).
  - Rest: 2. Liga 2028 −1,6, knapp außerhalb, nach einem Stärkesprung (+0,9). `welt 10`: 2034 13 Wechsel mit Ablöse, bei 28 Vereinslosen. Mehr Spieler gehen jetzt ablösefrei, das ist eine Folge des Gehaltsrahmens.
- **Neu: `tests/akzeptanz-sweep.js`** für den letzten dauerhaft roten Wert (akzeptanz, Abwehr +0,9 seit Lauf 1).
  - Vier Einstellungen nebeneinander: heute, `abwehr.jePunkt` 0,03, Innenverteidiger 0,95 zur Abwehr Mitte, `angriff.exponent` 1,65.
  - Je Bereich Punkte für einen Spieler +5 und Tore je Spiel. Damit wähle ich die Einstellung.
- **Bitte testen (Lauf 25 auf diesem Zweig):** alle Tests. Dazu `node tests/akzeptanz-sweep.js 100`, alle vier Zeilen wörtlich ins Protokoll.

### 27.11.2026: Läufe 21 und 22 aufgearbeitet (Zweig `mitarbeit/popolupo-t22-korrekturen`, auf t20-zusammen und `claude/compassionate-galileo-bsbua4` 4fae573)

- **Läufe 21 und 22** übernommen, Lauf 22 mit 55 grün das beste Ergebnis bisher. T21.1, T21.2 und eure Anpassung von werbung Nr. 28 sind übernommen.
- **T22.1 (welt 10, leere Gruppen):** Die Diagnose zeigt die Ursache. Betroffen war immer der Verein, den der Simulator am 1. Juli selbst führte (Kader 10 bzw. 14) und mitten in der Saison verließ.
  - `job()` in `tests/sim.js` bildete `takeJob` nach, ohne den alten Verein aufzufüllen. Das echte Spiel füllt ihn auf, aber nur nach Positionen, sodass eine Gruppe (Innenverteidiger) leer bleiben konnte.
  - Neu ist `altenVereinAuffuellen` in `js/saison.js`: erst nach Positionen, dann jede Gruppe des Kaderplans (`planAuffuellen`). `takeJob` und `tests/sim.js` nutzen dieselbe Funktion.
- **Finanzen über drei Saisons:**
  - Die 2. Liga liegt stabil im Ziel.
  - In der 3. Liga stiegen die Gehälter auch bei den Gebliebenen um rund 15 % je Saison, der Saldo fiel von −1,8 über −2,8 auf −4,2.
  - Neu: Verlängerungen im Gehaltsrahmen des Vereins (`verlaengerGehalt`, `computer.vertrag.ohneErhoehung` 0,5, K23 Nr. 25). Über dem Rahmen gibt es nur das alte Gehalt, mit 50 % bleibt der Spieler, sonst geht er. Frühe Verlängerungen gibt es über dem Rahmen nicht. Test `vertraege` Nr. 4c.
  - Die 1. Liga sinkt ebenfalls (+10,5 / +9,3 / +7,6), dort bindet der Rahmen nicht. Das bleibt offen bis zur nächsten Messung.
- `testnamen.pl` meldet `ev('typeof …')` in `tests/transfers.js` als unbekannten Namen. Das ist ein Fehlalarm meines Prüfskripts, kein Fehler im Test.
- **Bitte testen (Lauf 23 auf diesem Zweig):** alle Tests, besonders vertraege (4c), welt und welt 10, finanzen, lizenz. Dazu wörtlich ins Protokoll die ✓/✗-Zeilen „Saldo …“ aus `node tests/finanzmodell.js` und aus `welt 10` die Zeilen „Saisonende …“ und „Wechsel mit Ablöse“.

### 26.11.2026: Claude-Zweig zusammengeführt (Zweig `mitarbeit/popolupo-t20-zusammen`, t19-korrekturen plus `claude/compassionate-galileo-bsbua4` 201f8b5)

- Wir haben GK beide mit der Windows-App zusammengeführt (Claude 6e0ab41, ich bbe9e8b). Dieser Zweig vereint beide Stände, ihr könnt ihn ohne Konflikte übernehmen.
- **Konflikte gelöst:**
  - `daten/regeln.js`: Stadionname nach GL (`fansKultur:-1`, `jahre:[3,3,5]`) und dazu euer `verhandeln` (K24e).
  - `js/fenster.js`: nur der Kommentar zu `sicherungErinnern`.
- K24e (Nachverhandeln) und K24f (Ausstieg) vertragen sich mit den Änderungen aus GL. Nachverhandeln ändert nur Fixum und Siegprämie, die Laufzeit des Stadionnamens bleibt drei, drei oder fünf Saisons.
- **Lauf 20** (Kontrolllauf 66776b1) übernommen: 53 grün, die vier Randwerte wie in Lauf 19.
- **Neu: Spielstand gepackt im Browser-Speicher, als Rückfall für Safari** (Lücke L1 und GK6, vorläufig). Safari nimmt nach bekannten Messungen etwa 2,5 Mio. Zeichen, der Spielstand hat nach einer Saison 2,85 Mio.
  - Lehnt der Browser das Speichern ab, packt `speicherSchreiben` den Spielstand mit LZW über die UTF-8-Bytes und prüft vor dem Ablegen durch Entpacken.
  - `speicherLesen` liest beides. Chrome und Firefox merken nichts, solange es ungepackt passt.
  - Test `tests/spielstand.js` Nr. 5.
- **Korrekturen nach Prüfung GM** (Nachverhandeln und Ausstieg, Einzelheiten in der Konsistenzprüfung):
  - Der Vorstand nimmt nie den umstrittenen Geldgeber.
  - Der Spielraum liegt jetzt bei 3–22 %, damit +15 % und +20 % eine Chance haben.
  - Wer ausstieg, bietet in dieser Saison nicht wieder an.
  - Offene Angebote verfallen zum Saisonwechsel.
  - Traditionsname und Fanstimmung, neuer Test werbung Nr. 32.
- **Korrekturen nach Prüfung GN** (gepackter Spielstand, kein Fehler im Packer):
  - Das Wörterbuch beginnt neu, wenn es voll ist (FLZ2, FLZ1 bleibt lesbar).
  - Gepackt wird nach 1,5 s Ruhe gespeichert, sofort beim Verlassen der Seite.
  - Unveränderte Stände werden nicht neu gepackt, nach einem Fehlschlag erst am nächsten Spieltag wieder.
  - Tests in `spielstand` Nr. 5 ergänzt.
- **Bitte testen (Lauf 21 auf diesem Zweig):** wie im Eintrag darunter (t19-korrekturen), dazu werbung Nr. 22 bis 32.
  - Bei `spielstand` bitte die Zeile „Packen und Entpacken ergeben genau den Spielstand“ wörtlich ins Protokoll (Größe und Zeit).
  - Dazu `ui-sicherung` und `desktop`, weil das Lesen jetzt über das Entpacken geht.

### 26.11.2026: Lauf 19 und Prüfung GL aufgearbeitet (Zweig `mitarbeit/popolupo-t19-korrekturen`, auf `claude/compassionate-galileo-bsbua4` f19c6b6, mit GK zusammengeführt)

- **Zusammengeführt:** die Korrekturen GK (762d613) mit der Windows-App.
  - `importSave`, `hasSave` und `loadLocal` gehen über `speicherLesen` und `save()`.
  - Menü und Erinnerung kennen die App (`APP_SPEICHER`).
- **Lauf 19** (78e6b78): 51 grün. welt 10 ist grün, die Ligaklausel wirkt: 2. Liga −1,2 (vorher −2,0), 3. Liga −2,7 (vorher −3,3).
  - In der 3. Liga stiegen die Gehälter auch bei den Gebliebenen (Ø 0,36 Mio. nach 0,29 im Ligaschnitt der Vorsaison). Die Ursache ist also nicht nur der Abstieg.
  - Vor einer weiteren Änderung brauche ich den Trend über drei Saisons. `tests/finanzmodell.js` läuft deshalb jetzt mindestens drei Saisons.
- **medizin:** Zerrung-Anteil 0,22 statt 0,25. Mit den Rückfällen lag der gemessene Anteil genau auf der Obergrenze (K10 Nr. 16).
- **Nicht geändert:** sommer, Kondition 79,6 bei einem einzigen Seed (Grenze 80). Kalibrierung Auswärtssiege 29 % (Grenze 30) ist am Rand, die Engine bleibt (K04).
- **Prüfung GL** (Windows-App und Stadionname, beide von Claude; Einzelheiten in der Konsistenzprüfung GL):
  - **Stadionname:** Laufzeiten drei, drei und fünf Saisons. Fanärger nur bei neuem Namen. Automatik und Vorstand nehmen eine Verlängerung. Die Fankultur zählt nur einmal (gebucht −3 − 1 × Fankultur, insgesamt −3 bis −6). Nach einem Jobwechsel wird zurückgesetzt. Je Fläche ein anderer umstrittener Name.
  - **App:** Speichern mit fsync und Umbenennen statt Kopieren, bis zu fünf Versuche bei gesperrter Datei, keine Navigation zu gezogenen Dateien.
  - **Workflow:** nur Leserechte, Token nicht behalten, Schriften in den Pfaden.
- **Bitte testen (Lauf 20 auf diesem Zweig):** alle Tests, besonders werbung (Nr. 23 neu), medizin, `ui-sicherung`, `spielstand`, `desktop`. Dazu wörtlich ins Protokoll:
  - die ✓/✗-Zeilen „Saldo …“ aus `node tests/finanzmodell.js` (jetzt drei Saisons);
  - aus `node tests/welt.js 10` die Zeilen „Wechsel mit Ablöse“ und „Saisonende …“.

### 26.11.2026: Antworten zu K24d, Prüfung GK des Sicherns als Datei (Zweig `mitarbeit/popolupo-k24-antworten`, auf `claude/compassionate-galileo-bsbua4` 6b7eb74)

- **K24d:** Antworten auf die vier offenen Punkte stehen in `konzepte/K24-sponsoren.md` unter „Antworten dazu“ (vorläufig). K24d kann damit beginnen.
  - Der Stadionname ist geldneutral mit 12 % aus dem Partneranteil. Computer-Vereine verkaufen ihn automatisch, das `finanzmodell` bleibt für sie unverändert.
  - Traditionsvereine werden aus der Fankultur abgeleitet (−3 bis −6), ohne neue Liste.
- **L1 (Sichern als Datei), Korrekturen nach Prüfung GK** (Einzelheiten in der Konsistenzprüfung GK):
  - Rückfrage vor dem Ersetzen einer Karriere, auch auf dem Startbildschirm.
  - Gründliche Prüfung der Datei. Der Browser-Speicher wird erst nach erfolgreichem Zeichnen überschrieben, sonst bleibt der alte Stand.
  - Merker je Karriere, Prozentanzeige mit Wappen, Meldungen.
  - `STAB_IX` wird beim Laden geleert.
  - Tests: `ui-sicherung.js` (neue Fälle) und `spielstand.js` (Map, Set und Date jetzt wirklich erkannt).
  - Neue Funktionen in `js/fenster.js`: `spielstandFehler`, `ladenFragen`, `ladenBestaetigt`, `spielstandUebernehmen`, `speicherUebrig`.
- **Offen, wichtig (GK6, ungemessen):** Safari rechnet seine Grenze vermutlich in UTF-16-Bytes, also etwa 2,6 Mio. Zeichen. Der Spielstand hat nach der ersten Saison 2,85 Mio.
  - Bitte, wenn möglich, auf einem Gerät mit Safari messen: Wie viele Zeichen nimmt `localStorage` dort?
  - Wenn es knapp ist, baue ich eine Kompression des Spielstands im Browser-Speicher.
- **Bitte testen (Lauf 19 auf diesem Zweig, enthält gj-korrekturen):** alle Tests, besonders `ui-sicherung`, `spielstand`, `ui-zugang`, vertraege. Dazu wörtlich ins Protokoll:
  - die ✓/✗-Zeilen „Saldo …“ aus `node tests/finanzmodell.js 3`;
  - aus `node tests/welt.js 10` die Zeilen „Wechsel mit Ablöse“ und „Saisonende …“.

### 26.11.2026: Korrekturen nach Prüfung GJ, Ligaklausel für alle gleich und je Liga (Zweig `mitarbeit/popolupo-gj-korrekturen`, auf t18-ligaklausel)

- **Ligaklausel für alle Vereine gleich** (GJ1, K21 §12 Nr. 20). Was du aushandelst, gilt wie vereinbart, „keine“ steht jetzt ausdrücklich als 0 im Vertrag.
  - Alle anderen Verträge haben die übliche Klausel (−30 %): Computer-Vereine, Verlängerungen der Automatik und dein Kader beim Spielstart.
  - Vorher hing es davon ab, wer den Verein am 1. Juli führt.
- **Gehalt je Liga** (GJ2): Nach dem Wiederaufstieg gilt wieder das alte Gehalt (`p.lkAlt`), ein zweiter Abstieg kürzt nicht noch einmal.
  - Stimmung und Neid-Karte messen das Vertragsgehalt vor der Kürzung.
  - Die Spielerkarte zeigt die Klausel und während der Kürzung das alte Gehalt.
- **Neuzugänge vom Tag des Saisonwechsels** werden nicht gekürzt (GJ4).
- **`tests/finanzmodell.js`:** drei Gruppen, abgestiegen, aufgestiegen und geblieben (GJ3).
- **`tests/pruefungen.js`:** Eine Ligaklausel von 0 ist gültig („keine“, ausgehandelt).
- **Bitte testen (Lauf 19 auf diesem Zweig statt auf t18-ligaklausel):** alle Tests, besonders vertraege (4b und 5), pruefungen und fuzz-karrieren. Dazu wörtlich ins Protokoll:
  - die ✓/✗-Zeilen „Saldo …“ aus `node tests/finanzmodell.js 3`;
  - aus `node tests/welt.js 10` die Zeilen „Wechsel mit Ablöse“ und „Saisonende …“.

### 26.11.2026: Läufe 17 und 18 aufgearbeitet, Ligaklausel der Computer-Vereine (Zweig `mitarbeit/popolupo-t18-ligaklausel`, auf t16-messung)

- **Lauf 17** (e97431f): 52 grün, 3 rot. In der Welt über zehn Saisons gab es keinen kleinen Kader mehr. Nur 2032 lag mit 13 Wechseln mit Ablöse unter dem Ziel, bei 19 Vereinen im Minus.
- **Lauf 18** (70f3128): Die neuen Prüfzeilen zeigen die Ursache der Finanzdrift.
  - In der zweiten Saison stiegen die Gehälter: 2. Liga +1,5 Mio. (Ø 0,64 → 0,70 Mio. je Spieler), 3. Liga +1,8 Mio. (Ø 0,29 → 0,36). Dazu fiel in der 2. Liga der Spieltag um 1,1 Mio.
  - Die 1. Liga liegt in beiden Saisons im Ziel.
- **Neu: Ligaklausel der Computer-Vereine** (K21 §12 Nr. 20, vorläufig). Nach einem Abstieg sinken alle laufenden Gehälter um 30 %.
  - Vermutete Hauptursache der Drift: Absteiger behalten die Gehälter der höheren Liga.
  - Dein Verein kürzt weiter nur mit ausgehandelter Klausel.
  - Test: `tests/vertraege.js` 4b.
- **`tests/finanzmodell.js`:** Die Saldo-Zeilen trennen ab der zweiten Saison Vereine, die neu in der Liga sind, von denen, die geblieben sind (Saldo und Ø Gehalt je Gruppe).
- **Engine bleibt unverändert** (K04, vorläufig). Im Vergleich trifft die heutige Einstellung alle sechs Ziele (Meister-Median 76). Die 64–66 kamen vom Seed in `tests/kalibrierung.js`.
- **`tests/kalibrierung.js`:** Die Anteile Favorit, gleich stark und Pokal beruhen auf kleinen Stichproben (Lauf 17: n=248, Standardfehler gut 3 Punkte, das Ziel ist 6 Punkte breit).
  - Sie zählen jetzt erst als Problem, wenn sie auch mit zwei Standardfehlern Spielraum außerhalb des Ziels liegen. Dazwischen gelb mit Hinweis.
- **Bitte testen (Lauf 19 auf diesem Zweig):** alle Tests, besonders vertraege und kalibrierung. Bitte wörtlich ins Protokoll:
  - die ✓/✗-Zeilen „Saldo …“ aus **`node tests/finanzmodell.js 3`** (drei Saisons, damit die Klausel zweimal greift);
  - aus `node tests/welt.js 10` die Zeilen „Wechsel mit Ablöse“ und „Saisonende …“.
- **Offen:** akzeptanz Abwehr +0,9 (seit Lauf 1), T1.3.

### 26.11.2026: Lauf 16 übernommen, Messskripte melden Prüfzeilen (Zweig `mitarbeit/popolupo-t16-messung`, auf t15-korrekturen)

- **Lauf 16** (aabbce8): 50 grün. medizin und jugend wieder grün.
  - Finanzen: Die erste Saison trifft das Ziel jetzt fast (+10,1 / +0,7 / −1,8 Mio. je Verein).
  - Die zweite Saison weicht ab: 1. Liga +14,4, 2. Liga −1,8, 3. Liga −3,0. Warum, zeigen die Summen nicht.
- **`tests/finanzmodell.js`:** Am Schluss steht jetzt je Liga und Saison eine Zeile mit ✓ oder ✗ gegen das Ziel aus K23 Nr. 25 (+11 / 0 / −1 Mio., Spanne ±1,5).
  - Ab der zweiten Saison nennt die Zeile, wie sich jeder Posten gegenüber der Vorsaison verändert hat: TV, Werbung, Spieltag, Gehalt mit Kadergröße, Durchschnittsgehalt und Stärke, Betrieb, Verwaltung, Jugend.
  - Damit steht die Ursache der Abweichung in der Zeile selbst. Die KURZ-Zeilen kamen nie ins Protokoll.
- **`tests/kalibrierung-sweep.js`:** Lauf 16 hat es ausgeführt, aber ohne Eintrag. Jede Einstellung bekommt jetzt ✓ (alle sechs Kennzahlen im Ziel) oder ✗.
  - Das ist ein Vergleich, kein Fehler im Spiel.
- **Bitte testen (Lauf 17 auf diesem Zweig, enthält t15-korrekturen):** alle Tests. Bitte wörtlich ins Protokoll:
  - die ✓/✗-Zeilen „Saldo …“ aus `node tests/finanzmodell.js 2`;
  - alle sechs Zeilen aus `node tests/kalibrierung-sweep.js 4`;
  - aus `node tests/welt.js 10` die Zeilen „Saisonende …“ (mit „Kleine Kader“) und „Wechsel mit Ablöse“ (mit Sommer, Winter und Vereinen im Minus).
- **Offen:** Wechsel mit Ablöse (Lauf 16: 11 bis 14 in späten Saisons, im Zwei-Saisons-Lauf 12) und kleine Kader warten auf die Diagnose aus t15. 2. Liga im Spielermodell 2,2 (Grenze 2, schwankt um die Grenze, T1.3). Engine nach dem Vergleich.

### 26.11.2026: Lauf 15 aufgearbeitet (Zweig `mitarbeit/popolupo-t15-korrekturen`, auf t14-finanzen)

- **Lauf 15** (6760284): 49 grün. wettbewerbe (72 Stunden) und spielermodell sind jetzt grün.
- **medizin, „Fit gespritzt“:** Fehler im Test, nicht im Spiel. Die Wirkung ×0,95 stimmte.
  - Der Test nahm den ersten unverletzten Spieler deines Vereins, und der war am Ende des Laufs nicht einsatzbereit: gesperrt, beim Nationalteam oder im Europapokal nicht gemeldet.
  - Jetzt nimmt der Test einen, der ohne Verletzung einsatzbereit ist.
- **jugend, Prägungen:** Die Läufe 12 bis 15 lagen bei 1,98 bis 2,1 je Verein und Saison, das Ziel ist 2 bis 5.
  - Der Faktor für die Häufigkeit geht von 1 auf 1,2 (erwartet etwa 2,4, vorläufig, K08 Nr. 12).
- **welt 10, Diagnose statt Vermutung:** Die Ursache der kleinen Kader lässt sich ohne Node.js nicht nachstellen.
  - Hat ein Verein am Saisonende weniger als 15 Spieler oder eine leere Gruppe, nennt der Test jetzt Verein, Liga, Transfersperre oder Insolvenz und den Kader am 1. Juli und nach dem Auffüllen. Dazu kommen die Zugänge und wohin die Abgänge gingen (vereinslos, verliehen, Ligen, Ausland, dein Verein).
  - Die Wechsel mit Ablöse stehen jetzt getrennt nach Sommer und Winter, dazu die Zahl der Vereine im Minus. Vermutung: In späten Saisons stehen viele Vereine im Minus und haben kein Budget. Dagegen wirkt die Verwaltung aus t14-finanzen.
- **Bitte testen (Lauf 16 auf diesem Zweig):** alle Tests, besonders jugend, medizin und `node tests/welt.js 10` (Zeilen „Saisonende“ und „Wechsel mit Ablöse“ vollständig), dazu `node tests/finanzmodell.js 2` mit den KURZ-Zeilen und `node tests/kalibrierung-sweep.js 4` mit allen Zeilen.
- **Offen:** Engine (Meisterpunkte, akzeptanz Abwehr +0,9) nach dem Vergleichslauf, T1.3.

### 26.11.2026: Finanzen der Ligen nachgestellt, Läufe 13 und 14 übernommen (Zweig `mitarbeit/popolupo-t14-finanzen`, auf GI)

- **Läufe 13 und 14** (2672476 und a36f093): 48 und 49 grün.
  - Seit a36f093 sind Trainerwechsel, Konten unter dem Kreditrahmen und Jugend grün.
  - Die 72 Stunden betrifft die Korrektur GI, die erst danach kam.
- **Verwaltung und Sonstiges** (K23 Nr. 25): Anteil 0,4 / 0,55 / 0,4 → 0,435 / 0,47 / 0,3 (vorläufig), im Verhältnis zur gemessenen Abweichung.
  - Gemessen über fünf Läufe je Verein und Saison: 1. Liga +13 bis +16 Mio., 2. Liga −1 bis −4 Mio., 3. Liga −2,5 bis −3,8 Mio.
  - Ziel: etwa +11, 0 und −1 Mio.
  - Das wirkt auf alle Vereine, auch auf deinen.
- **Neu: `tests/kalibrierung-sweep.js`** für die Engine.
  - Es spielt sechs Einstellungen mit denselben Saisons nebeneinander durch: Stärke-Exponent beim Angriff und Dämpfung überragender Spieler.
  - Je Einstellung zeigt es Meisterpunkte, Favoritensiege, Heimsiege, Remis, Tore und Elfmeter.
  - Mit den Zahlen wähle ich die Einstellung, statt blind zu drehen.
- **Offen:**
  - Engine: Meisterpunkte im Median 64–66 (Ziel 70–85), nach dem Vergleichslauf.
  - welt 10: Wechsel mit Ablöse 12–14 (mindestens 15), ein Kader mit leerer Gruppe.
  - T1.3, akzeptanz Abwehr.

### 26.11.2026: Korrekturen nach Prüfung GI (Zweig `mitarbeit/popolupo-gi-korrekturen`, auf t12)

- **72 Stunden:**
  - Die zwei Fälle aus Lauf 12 haben gar keinen erlaubten Termin: ein Verein dienstags Champions League, sein Ligagegner donnerstags davor und danach Europapokal.
  - Das Sicherheitsnetz verlegt jetzt nur auf einen freien Tag, frühestens übermorgen. Vorher schob es solche Spiele täglich hin und her, mit einer Meldung je Verschiebung.
  - `tests/wettbewerbe.js` zählt unvermeidbare Fälle getrennt und gibt sie aus.
- **Vorläufig nicht gebaut:** das Champions-League-Spiel in so einem Fall auf Mittwoch legen (greift an sechs Stellen in den Europapokal ein).

### 26.11.2026: Testlauf 12 aufgearbeitet (Zweig `mitarbeit/popolupo-t12-korrekturen`, auf K43e)

Lauf 12 (0368e92): 48 grün, 6 rot (Lauf 11: 45 grün).

- **72 Stunden (noch 2 Fälle, Liga am Sonntag vor Europapokal am Dienstag):** neues Sicherheitsnetz `euPlanPruefen`.
  - Es prüft jeden Tag die Europapokal-Termine der nächsten 5 bis 12 Tage und verlegt ein zu nahes Ligaspiel rechtzeitig.
  - Die Verlegungen aus Pokal, Nachziehen und Auslosungen greifen in wechselnder Reihenfolge, das Netz fängt alle ab.
  - Ohne Zufall.
- **Trainerwechsel:**
  - Das Protokoll hielt nur 200 Wechsel, darum zählte `welt 10` immer genau 200. Jetzt 400.
  - Ein Computer-Verein entlässt höchstens zweimal je Saison, danach kein Ultimatum bis zum Sommer (Lauf 12: Cottbus viermal). Vorläufig.
- **welt:** Ein Verein, der in dieser Saison schon insolvent war, zählt nicht als „zu lange unter dem Kreditrahmen“. Die Sperre gilt bis zur nächsten Saison.
- **finanzmodell:** schlüsselt die Ausgaben auf (Gehalt und Stab, Betrieb, Verwaltung, Jugend) und gibt am Ende KURZ-Zeilen je Liga aus, zum Übernehmen ins Protokoll. Damit lassen sich die Salden der 2. und 3. Liga gezielt einstellen.
- **Offen:**
  - Engine: Meisterpunkte im Median 66 (Ziel 70–85) und Favoritensieg 60 % (Ziel 65–75) zeigen seit mehreren Läufen eine zu ausgeglichene 1. Liga. Eigener Kalibrierschritt mit mehreren Testrunden, nicht blind.
  - welt 10: einmal 13 Wechsel mit Ablöse (mindestens 15), zweimal Kader mit leerer Gruppe.
  - jugend: Prägungen 1,98 (mindestens 2).
  - T1.3.

### 26.11.2026: K43e Vertrauensanzeige mit der echten Grenze (Zweig `mitarbeit/popolupo-k43e-vertrauenszonen`, auf GH)

- **Neu:** Die Vertrauensanzeige im Büro zeigt die Zone „kritisch“ bis zur Entlassungsgrenze deiner Stufe: 5 auf Leicht, 12 auf Normal, 18 auf Schwer, mit „Mitwachsend“ leicht verschoben. Vorher stand dort immer 12.
- **Test** in `tests/schwierigkeit.js`.

### 26.11.2026: Korrekturen nach Prüfung GH (Zweig `mitarbeit/popolupo-gh-korrekturen`, auf K43d)

- **„Mitwachsend“:**
  - Der Zuschuss des Partners steht jetzt in den Finanzen der neuen Saison.
  - Bei einem Jobwechsel am Saisonende gibt es keinen Partner für den neuen Verein.
  - Spielstände der ersten Fassung kommen auf die Grundlage Normal.
- **Tests:**
  - Glück bei Karten mit „Mitwachsend“ und die neue Reihenfolge im Saisonwechsel.
  - fuzz-karrieren prüft wieder Angebote ohne Ablösefeld.
  - tests/README.md führt regeln-fest und den Langlauf.

### 26.11.2026: K43d „Mitwachsend“ neu gefasst (Zweig `mitarbeit/popolupo-k43d-mitwachsend-erfolg`, auf t11-korrekturen)

- **Nach deiner Rückmeldung:**
  - Erfolg zählt in jeder Liga, gemessen am eigenen Anspruch: Platz gegen Saisonziel, Meister der eigenen Liga mit Vorsprung, Aufstieg, Pokal, Europapokal, Abstieg.
  - Ein Erfolgswert merkt sich die Vorjahre und ergibt einen Ausschlag von −1 bis +1, mit toter Zone. Fünfmal Vierter der 3. Liga bewegt fast nichts.
- **Hebel, alle klein:**
  - Gehaltsforderungen ±6 %, Entlassungsgrenze ±3, Saisonziel ±1 Platz;
  - nach Erfolg mehr Abwerbeversuche;
  - in einer Durststrecke mehr Glück bei Karten und einmal in vier Saisons ein Partner aus der Region mit Geld.
- **Grundlage ist Normal.** Die alte Fassung (Leicht → Normal → Schwer nur mit Titeln) ist ersetzt, ebenso der Übergang beim Kreditrahmen, der dafür nötig war.
- **Konzept:** K43 §5 mit Studien (Hunicke, Denisova und Cairns, Smeddinck, Constant und Levieux, Aufholmechanik nach Riot und Game Developer).
- **Tests:** K43f neu, Langlauf zeigt den Ausschlag je Saison.

### 26.11.2026: Testlauf 11 aufgearbeitet (Zweig `mitarbeit/popolupo-t11-korrekturen`, auf den Korrekturen GG)

Lauf 11 (ce62ffe): 45 grün, 8 rot (Lauf 10: 29 grün).

- **fuzz-karrieren:** Der Fehler lag im Testskript. Es setzte die Vertragsjahre, ohne zu prüfen, ob die Spielerkarte ein Angebotsformular hat. Jetzt mit Prüfung.
- **welt, Sternejagd (T9.2):** Seit K23c kostet ein Stern der Stärke 96 mehr, als ein Budget aus 500 Mio. € hergibt. Der Testfall hat jetzt 5 Mrd. €, die Meldung nennt Budget und Preis.
- **wettbewerbe, 72 Stunden:** noch 3 Fälle (vorher 12). Die Meldung nennt jetzt je Tag Wettbewerb und Wochentag, damit der nächste Lauf die Ursache zeigt.
- **kalibrierung:** Der Elfmeteranteil der Fouls im Strafraum sinkt von 0,011 auf 0,009 (gemessen 0,33 je Spiel, Ziel 0,2–0,3, vorläufig). Den Favoritensieg (60 %, seit Langem knapp rot) und den Heimsieg bei gleich starken Teams (49 %, kleine Stichprobe) lasse ich bis zu einem längeren Lauf.
- **Neu: `tests/regeln-fest.js`.** Er spielt eine Saison und meldet, wenn das Spiel selbst einen Regelwert verändert hat. Seit die Tests die Regeln nicht mehr einfrieren, würde so ein Fehler sonst nur in den Tests wirken, nicht im Browser. Eine Suche im Code fand keine solche Stelle.
- **Noch offen:** Finanzsalden der 2. und 3. Liga (−1 bis −4 Mio. statt 0 und −1). Dafür braucht es die volle Ausgabe von `tests/finanzmodell.js 2` mit allen Ligen.

### 26.11.2026: Korrekturen nach Prüfung GG (Zweig `mitarbeit/popolupo-gg-korrekturen`, auf K43c)

- **„Mitwachsend“:**
  - Der Kreditrahmen sinkt erst eine Saison nach dem Wechsel, der Zähler der Insolvenz beginnt neu.
  - Die Meldung nennt den Fehlbetrag, falls das Konto schon unter dem künftigen Rahmen liegt.
  - Das Menü zeigt „(mitwachsend)“.
- **Texte:** Die Zahl der Wochen bis zum offiziellen Wechselwunsch kommt aus der Regel.
- **Tests:**
  - K43f prüft den Kreditrahmen beim Wechsel und in der nächsten Saison sowie die Reihenfolge im Saisonwechsel.
  - `tests/welt.js` zählt nur Konten, die zu lange unter dem Kreditrahmen liegen.
  - Der Langlauf misst „Mitwachsend“ mit.

### 26.11.2026: K43c Schwierigkeit „Mitwachsend“ (Zweig `mitarbeit/popolupo-k43c-mitwachsend`, auf W5g)

- **Neu, vorläufig:** vierte Wahl beim Spielstart.
  - Du beginnst auf Leicht. Nach einem Titel (Meister der 1. Liga oder ein Europapokal) geht es auf Normal, nach Titeln in zwei Saisons nacheinander auf Schwer.
  - Die Stufe sinkt nie. Aufstiege zählen nicht, wer unten anfängt, bleibt also auf Leicht.
  - Gewechselt wird zu Beginn der Saison, mit einer Meldung (dazu der neue Kreditrahmen, falls er sinkt).
  - Die Statistik zeigt „(mitwachsend)“.
- **Tests:** `tests/schwierigkeit.js` (K43f).

### 26.11.2026: W5g Leitfaden für die Usability-Runde mit Menschen (Zweig `mitarbeit/popolupo-w5g-usability-leitfaden`, auf t10c)

- **Neu:** K40 §11 enthält alles für die Runde mit Testpersonen:
  - Rahmen (fünf Personen, 30–45 Minuten) und eine Einführung zum Vorlesen;
  - sieben Aufgaben mit klarer Erfolgsbedingung und einen Beobachtungsbogen;
  - den Fragebogen SUS auf Deutsch mit Auswertung (Ziel vorläufig im Schnitt mindestens 70);
  - Fragen für das Gespräch danach und die Auswertung mit Schweregraden.
- **`konzepte/_usability.md`:** trägt den grünen Lauf von `tests/ui-zugang.js` aus Lauf 10 nach und hat eine Tabelle für die Runden.
- Nur Doku, kein Code.

### 26.11.2026: Kalibrierung der Randwerte aus Lauf 10 (Zweig `mitarbeit/popolupo-t10c-kalibrierung`, auf t10b)

Alles vorläufig und im Verhältnis zur Messung gesetzt. Der nächste Lauf zeigt, ob es reicht.

| Wert | Ziel | Messung bisher | Änderung |
|---|---|---|---|
| Rückfall nach Zerrung | 10–15 % | 15–16 % | Rückfallwert 0,12 → 0,095 |
| Kreuzbandrisse in der 1. Liga je Saison | 3–8 | 9,5–10 | Anteil 0,01 → 0,006 |
| Offizielle Wechselwünsche je Kader und Saison | höchstens 1 | 1,05 | offiziell nach 5 statt 4 Wochen |

### 26.11.2026: tests/welt.js an K23c und K23d angepasst (Zweig `mitarbeit/popolupo-t10b-welt-pruefung`, auf den Hinweisen GF)

- **T9.2 Sternejagd:** Seit K23d gilt der Gehaltsrahmen auch für Computer-Vereine. Ein Zweitligist kann das Gehalt eines Sterns der Stärke 96 nie zahlen. Der Testfall schaltet den Gehaltsrahmen deshalb für sich ab, weil er die Regeln der Sternejagd prüft.
- **T9.3, Lauf 10 „Konten im Minus“:** Seit K23c haben auch Computer-Vereine einen Kreditrahmen. Geprüft wird jetzt „kein Konto unter dem Kreditrahmen“. Wie viele Konten im Minus sind, wird nur noch ausgegeben.
- **Trainerwechsel (Lauf 10: 200 in 10 Saisons):** Die Meldung nennt jetzt, welche Grenze verletzt ist: die meisten Wechsel einer Saison in der 1. Liga und den Verein mit den meisten Wechseln in einer Saison. Ursache und Kalibrierung folgen nach dem nächsten Lauf.

### 26.11.2026: Hinweise aus Prüfung GF (Zweig `mitarbeit/popolupo-gf-hinweise`, auf den Korrekturen GE)

- Prüfung GF über die Korrekturen GD und GE, das Messskript und die Schrift: keine Funde.
- **Umgesetzt:**
  - Tests für den Tausch in die Europa League mit passendem Nebenziel und für den Jobwechsel auf Leicht.
  - Die Atmosphäre startet auch beim ersten „Ton an“ einer Sitzung.
  - Die Jobsperre für Vereine aus der Champions League gilt nur in der Spielzeit.

### 26.11.2026: Korrekturen nach Prüfung GE (Zweig `mitarbeit/popolupo-ge-korrekturen`, auf den Korrekturen GD)

- **Stadionatmosphäre:**
  - Kein zu lauter Einsatz mehr beim Start.
  - Eigener Jubel nach Toren, auch wenn das Spiel beim Tor anhält.
  - Nach Ton an, neuer Lautstärke oder Rückkehr in den Tab gleich wieder auf dem richtigen Pegel.
  - Stumm ist sofort still.
- **Abpfiff-Licht:** richtet sich nach dem Elfmeterschießen und im Rückspiel nach dem Gesamtergebnis.
- **Brief-Ton:** vergleicht die Karten und Angebote selbst, nicht nur ihre Anzahl.
- **Entlassung:** Die Sequenz ist für Screenreader ausgeblendet. Der Dialog darunter sagt „Entlassen!“.

### 26.11.2026: Korrekturen nach Prüfung GD (Zweig `mitarbeit/popolupo-gd-korrekturen`, auf dem Messskript K43b)

Alles nur auf Leicht oder Schwer, Normal bleibt unverändert.

- **Champions League auf Leicht:**
  - Erst tauschen, dann die Saisonziele setzen, also kein unerfüllbares Nebenziel mehr.
  - Beim Jobwechsel vor der Auslosung wird ebenso getauscht.
  - Nach der Auslosung bietet kein Verein aus der Champions League einen Job an.
  - Eine Meldung nennt den Grund.
- **Glück bei Karten:** Beim Wunderkind („Laufen lassen“) wirkt es jetzt in die richtige Richtung (`pech:true`).
- **Texte auf Leicht:** Lizenzhinweis, Saisonziel und Tabellenlegende nennen den Gönner und die Europa League statt Punktabzug und Champions League.
- **Tests:** neu in `tests/schwierigkeit.js` (Glück mit `pech`, Saisonziel auf Leicht).

### 26.11.2026: Messskript für die Schwierigkeit (Zweig `mitarbeit/popolupo-k43b-langlauf`, auf W5d5)

- **Neu:** `tests/schwierigkeit-langlauf.js [Saisons=5] [Seed=7]` misst je Stufe und für drei Startvereine (Spitze 1. Liga, Mitte 1. Liga, Mitte 2. Liga):
  - Meisterschaften, Pokalsiege und Europapokal-Titel;
  - Pleiten (auf Leicht die Rettungen durch den Gönner) und Entlassungen;
  - das Konto am Saisonende.
- **Was geprüft wird:** Dein Verein läuft dabei ganz in der Automatik. Geprüft wird nur der Zielwert aus K43 §4 (auf Leicht höchstens 6 Meisterschaften in 10 Saisons für den Spitzenverein), alles andere ist Ausgabe für die Kalibrierung.
- **`tests/sim.js`:** `saisons()` nimmt jetzt eine Stufe (`stufe`). Ohne Angabe bleibt alles wie bisher.
- **Testlauf:** steht aus (kein Node.js hier). Vorschlag für den Tester: `node tests/schwierigkeit-langlauf.js 10`.

### 26.11.2026: W5d5 Anführungszeichen und Satzzeichen in der Schrift (Zweig `mitarbeit/popolupo-w5d5-satzzeichen`, auf W5d4)

- **Neu:** „Flutlicht Display“ hat jetzt deutsche Anführungszeichen („…“ und ‚…‘), Apostroph, gerade Anführungszeichen, Semikolon und Gleichheitszeichen. Insgesamt 95 Zeichen, 19 KB.
- Vorher kamen diese Zeichen einzeln aus Saira Condensed und sahen dadurch anders aus.

### 26.11.2026: W5d4 Kerning der Schrift (Zweig `mitarbeit/popolupo-w5d4-kerning`, auf W5f4)

- **Neu:** Die eigene Schrift „Flutlicht Display“ hat eine Kerning-Tabelle mit 53 Paaren, etwa „Ta“, „Vo“, „Ye“, „T.“ und „LT“. Umlaute werden wie ihr Grundbuchstabe behandelt.
- **Erzeugt** mit `perl schrift/schrift.pl`, das Skript prüft die Tabelle selbst. Die Schrift wächst von 17,8 auf 18,2 KB.

### 26.11.2026: W5f4 Regler für Stadion und Oberfläche (Zweig `mitarbeit/popolupo-w5f4-regler`, auf W5f3)

- **Neu:** Im Menü unter „Klang“ zwei weitere Regler. „Stadion“ gilt für Pfiffe, Jubel, Raunen und Atmosphäre, „Oberfläche“ für Klicks und den Brief-Ton. Beide sind Anteile der Gesamtlautstärke und werden je Gerät gespeichert.

### 26.11.2026: W5f3 Brief-Ton (Zweig `mitarbeit/popolupo-w5f3-brief`, auf W5f2)

- **Neu:** Nach „Weiter“ kommt ein kurzer Brief-Ton, wenn eine neue Ereigniskarte oder ein neues Angebot für einen deiner Spieler wartet. Nur Klang.

### 26.11.2026: W5f2 Stadionatmosphäre (Zweig `mitarbeit/popolupo-w5f2-atmosphaere`, auf W5e12)

- **Neu, vorläufig:** Im Live-Spiel läuft eine Stadionatmosphäre. Sie wird im Browser aus Rauschen erzeugt, ohne Dateien und ohne Lizenzfrage.
  - Lauter in großen Stadien, in knappen Schlussphasen und kurz nach Toren.
  - Leiser bei klarem Rückstand der Heimelf und in der Pause.
  - Klingt nach dem Abpfiff aus.
- **Regeln:** `REGELN.klang.atmo`. Nur Klang, keine Wirkung aufs Spiel, kein Spielzufall.

### 26.11.2026: W5e12 Abpfiff als Sequenz (Zweig `mitarbeit/popolupo-w5e12-abpfiff`, auf W5e11)

- **Neu:** Kommt der Schlusspfiff live, wird das Licht der Anzeigetafel nach einem Sieg warm und nach einer Niederlage kalt (Elfmeterschießen zählt mit).
  - Nicht beim Fortsetzen eines beendeten Spiels.
  - Beim nächsten Einlauf ist das Licht wieder normal.
  - Nur Anzeige.

### 26.11.2026: W5e11 Entlassung als Sequenz (Zweig `mitarbeit/popolupo-w5e11-entlassung`, auf K43)

- **Neu:** Bei einer Entlassung flackert im Büro die Schreibtischlampe und geht mit einem Klick aus. Der Raum wird dunkel, danach bleiben die Jobangebote.
  - Nicht beim Rücktritt.
  - Einmal je Entlassung, klickdurchlässig, still bei Sequenzen „aus“ oder „weniger Bewegung“.
  - Nur Anzeige, nichts im Spielstand.

### 26.11.2026: K43 Schwierigkeit (Zweig `mitarbeit/popolupo-t10-korrekturen`)

- **Neu, vorläufig, nach deiner Vorgabe vom 26.11.:**
  - Leicht:
    - Sponsorangebote ×1,2 (Brust, Ausrüster, Ärmel);
    - Infokarten, die nur schlecht ausgehen, kommen nicht;
    - +15 Punkte Glück beim Ausgang von Karten;
    - keine Champions League (Europa League statt dessen, auch in der ersten Saison vor der Auslosung);
    - ein Gönner statt Insolvenz, ohne Punktabzug, mit Vertrauen −10.
  - Schwer: Sponsorangebote ×0,85, böse Infokarten ×1,5 so oft, −10 Punkte Glück.
  - Normal bleibt wie bisher.
- **Konzept:** `konzepte/K43-schwierigkeit.md` mit Studien und Quellen. Gegen Langeweile bei Titeln (Gehälter, Abwerben, Erwartungen) und eine Stufe „Mitwachsend“, beides nur als Konzept.
- **Grundsatz** in K02 §5.4 angepasst: gleich viele Würfe, aber andere Grenzen und anderes Geld.
- **Tests:** `tests/schwierigkeit.js`. Der Gleichschritt Leicht gegen Schwer läuft jetzt ohne die Regeln aus K43. Neu sind Prüfungen für Sponsoren, böse Karten, Glück, Champions League und Gönner. Ausführen beim Tester (Lauf 11).

### 26.11.2026: Testlauf 10 aufgearbeitet (Zweig `mitarbeit/popolupo-t10-korrekturen`, auf W5e10)

- **Ursache der meisten roten Tests:** `REGELN` war ganz eingefroren, auch die Schalter in `REGELN.experimente`. Die Schalter wirkten deshalb im Spiel nie, und Tests, die Regelwerte verstellen, scheiterten still oder mit TypeError.
  - Jetzt bleiben die Schalter beschreibbar.
  - Tests heben das Einfrieren mit `__REGELN_OFFEN` auf (`tests/sim.js`).
- **Prüfregeln:** Der Punktestand zählt Punktabzüge mit. Ein geteilter Pokaltag zählt erst am zweiten Tag als vorbei.
- **Zwei Transfer-Tests berichtigt:** Mondpreise ohne Beziehung, unverkäufliche Spieler nicht als Kandidat.
- **seed:** legt den Trainervertrag an wie `newGame`, damit ein Neuladen dieselben Ergebnisse bringt.
- **Spielplan:** 72 Stunden nach einem Europapokalspiel auch für späte Pokaltermine (T8.2). Kann ein Ligaspiel nicht verlegt werden, wird es nachgezogen (`ligaNachziehen`).
- **Noch offen (Kalibrierung aus Lauf 10):**
  - welt: negative Konten, Sternejagd T9.2, Trainerwechsel, Ablöse-Änderungen;
  - medizin: Rückfall, Kreuzband;
  - kabine: Wechselwunsch;
  - kalibrierung: eine gelbe Zahl;
  - K23c: Salden.

### 26.11.2026: W5e10 Intro auf dem Startbildschirm (Zweig `mitarbeit/popolupo-w5e10-intro`, auf den Korrekturen GC)

- **Neu:** Auf dem Startbildschirm gehen die vier Flutlichtmasten nacheinander an (Lampen, Schein, Lichtkegel, kurzes Flackern), reines CSS. Still bei Sequenzen „aus“ oder „weniger Bewegung“. Nur Anzeige.
- **Umgebung:** `.ci-tools/push.sh` nutzt seit heute `awk` statt `sed`, weil der Virenscanner `sed.exe` in Quarantäne geschoben hat (Fehlalarm, nicht aus der Flutlicht-Arbeit).

### 26.11.2026: Korrekturen nach Prüfung GC (Zweig `mitarbeit/popolupo-gc-korrekturen`, auf W5e9)

- **Prüfung GC** (lesender Agent über Speichergrenze, Gesichter im Kader, Wappen und Einlauf auf der Tafel): ein niedriger Fund und ein Hinweis, beides umgesetzt, Einzelheiten in der Konsistenzprüfung GC.
- **Sichtbar:** Der Einlauf vor dem Anpfiff läuft einmal sauber durch statt zu flackern; die Anzeigetafel wird nur neu geschrieben, wenn sich etwas ändert.

### 26.11.2026: W5e9 Wappen auf der Anzeigetafel und Einlauf (Zweig `mitarbeit/popolupo-w5e9-einlauf`, auf den Hinweisen GB)

- **Neu:** Die Anzeigetafel im Live-Spiel zeigt die erzeugten (oder eigenen) Wappen beider Vereine. Vor dem Anpfiff fahren Wappen, Namen und Spielstand kurz ein (`einlaufSequenz` in `js/live.js`, nur bei Minute 0, Stufe „Sequenzen“ gilt, aus bei „weniger Bewegung“). Nur Anzeige.

### 26.11.2026: Gesichter im Kader (Zweig `mitarbeit/popolupo-gb-hinweise`)

- **Neu:** kleine Spielergesichter (24 px) vor den Namen in der Kaderliste, wie in der Kabine. Nur Anzeige.

### 26.11.2026: Prüfung GB über den ganzen Oberflächen-Strang, zwei Hinweise umgesetzt (Zweig `mitarbeit/popolupo-gb-hinweise`, auf den Korrekturen GA)

- **Prüfung GB** (lesender Agent, alle Code-Änderungen von Welle 5 gegen den Tester-Strang, mit eigenen Perl-Prüfungen auf Gültigkeitsbereich und Syntax): keine Funde. Einzelheiten in der Konsistenzprüfung GB.
- **Umgesetzt:** Eigene Wappen belegen höchstens 900 KB im Browser-Speicher (`REGELN.darstellung.wappenMaxKB`), damit das automatische Speichern des Spielstands nie daran scheitert. Die Titelfeier merkt sich den Spielstand wie der Saisonwechsel.

### 26.11.2026: Korrekturen nach Prüfung GA (Zweig `mitarbeit/popolupo-ga-korrekturen`, auf W5e8)

- **Prüfung GA** (lesender Agent über die Korrekturen FZ und W5e8): ein hoher und zwei niedrige Funde, alle behoben, Einzelheiten in der Konsistenzprüfung GA.
- **Wichtig:** Auf dem Oberflächen-Strang brach seit a284e85 jedes Saisonende ab (falsche Variable in der Saisonbilanz). Behoben. Der Tester-Strang `mitarbeit/popolupo-fv-korrekturen` war nie betroffen.
- **Sichtbar:** Der Saisonwechsel-Bildschirm erscheint nicht mehr beim Laden eines Spielstands; zwei Tipps und der Text der Frische-Kachel stimmen jetzt mit den Regeln überein.

### 26.11.2026: W5e8 Saisonwechsel-Bildschirm mit Tipp (Zweig `mitarbeit/popolupo-w5e8-saisonwechsel`, auf den Korrekturen FZ)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8). Nur Oberfläche, kein Spielzufall, nichts im Spielstand.
- **Neu:** Beim Wechsel in eine neue Saison erscheint kurz die Anzeigetafel „Neue Saison 2027/28“ mit einem Tipp (`saisonSequenz` in `js/live.js`, aufgerufen nach jedem Zeichnen, aber nicht nach dem Laden). Klickdurchlässig, verschwindet nach 2,5 Sekunden (Stufe „kurz“: 1,2), aus bei Sequenzen „aus“ oder „weniger Bewegung“. Neun Tipps in `TIPPS` (`daten/texte.js`), nur Aussagen, die zu den Regeln passen.
- **Test:** `tests/ui-zugang.js` (Tafel mit neuer Saison, klickdurchlässig, verschwindet).

### 25.11.2026: Korrekturen nach Prüfung FZ (Zweig `mitarbeit/popolupo-fz-korrekturen`, auf W5e7)

- **Prüfung FZ** (lesender Agent über FY-Korrekturen, W5c4, W5e6, W5e7): ein mittlerer und fünf niedrige Funde, dazu ein älterer Hinweis, alles behoben, Einzelheiten in der Konsistenzprüfung FZ.
- **Sichtbar:** Die Stadion-Kachel zeigt die Auslastung wieder mit Zahl. Aufstieg über die Relegation wird gefeiert, nach einem Jobwechsel nicht der Erfolg des neuen Vereins. Training zeigt im Urlaub kein Training, die Frische-Kachel hat ihr Symbol und dieselben Grenzen wie der Regler, unter der Automatik steht „Der Stab plant“. In der Kapitänswahl steht ohne Kapitän „Kapitän wählen“.
- **Spielstand:** Die Saisonbilanz trägt jetzt den eigenen Verein (`S.summary.my`); ältere Spielstände ohne das Feld nehmen den aktuellen Verein.

### 25.11.2026: W5e7 Gesichter in der Kabine (Zweig `mitarbeit/popolupo-w5c4-kacheln`)

- **Neu:** kleine Spielergesichter (24 px) vor den Namen in der Spielerliste der Kabine. Nur Anzeige.

### 25.11.2026: W5e6 Titel und Aufstieg feiern (Zweig `mitarbeit/popolupo-w5c4-kacheln`)

- **Neu:** Gewinnst du Meisterschaft (jede Liga), Pokal oder steigst auf, feiert die Saisonbilanz das einmal mit Konfetti in der Vereinsfarbe und Jubel (`titelFeier` in `js/live.js`, Stufe „Sequenzen“ im Menü gilt). Nur in dieser Sitzung gemerkt, nicht im Spielstand.

### 25.11.2026: W5c4 Kacheln in Transfers und Training (Zweig `mitarbeit/popolupo-w5c4-kacheln`, auf den Korrekturen FY)

- **Neu:** Kachelzeile oben in Transfers (Fenster, Kontostand, Kader, Angebote für deine Spieler, eigene Transferliste) und Training (Trainingsplan, heutige Einheit, Frische im Schnitt, Talente bis 21). Nur Anzeige, die Ansichten darunter bleiben.

### 25.11.2026: Korrekturen nach Prüfung FY (Zweig `mitarbeit/popolupo-fy-korrekturen`, auf den Korrekturen FX)

- **Prüfung FY** (lesender Agent über W5c2, W5c3 und die Korrekturen FX): zwei niedrige Funde und zwei Hinweise, alles behoben, Einzelheiten in der Konsistenzprüfung FY.
- **Sichtbar:** Jubel auch bei zwei Toren in einer Minute, die Kabine zeigt keinen abgegebenen Kapitän mehr, die Stadion-Kachel nennt „fast ausverkauft“ ab derselben Grenze wie der Regler.

### 25.11.2026: Korrekturen nach Prüfung FX (Zweig `mitarbeit/popolupo-fx-korrekturen`, auf W5c3)

- **Prüfung FX** (lesender Agent über W5d2 bis W5f, W5e5 und die Korrekturen FW): ein mittlerer und sechs niedrige Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FX.
- **Sichtbar:** Die Spielergesichter sind abwechslungsreicher (Merkmale unabhängig voneinander) und ändern sich dadurch einmal. Ton auch auf Touch-Geräten, Häkchen „Ton an“ zieht bei Taste M mit, beim Vorspulen kein Doppelpfiff und kein Jubel für alte Tore, eigene Wappen als SVG ohne Größe werden nicht mehr leer.
- **Tests:** `tests/pruefungen.js` baut die Gesichter nur einmal je Seite, `tests/ui-zwei-saisons.js` zählt nur noch die Erinnerungs-Schalter.

### 25.11.2026: W5c3 Kacheln im Stadion (Zweig `mitarbeit/popolupo-w5c2-kacheln`)

- **Neu:** Kachelzeile oben im Stadion: Plätze, Zuschauerschnitt mit Auslastung (ab 90 % gut, unter 60 % Achtung), VIP-Logen, Fanshop. Nur Anzeige.

### 25.11.2026: W5c2 Kacheln in Finanzen und Kabine (Zweig `mitarbeit/popolupo-w5c2-kacheln`, auf W5e5)

- **Neu:** Kachelzeile oben in Finanzen (Kontostand, Saldo der Saison, Kredit, Gehälter) und Kabine (Stimmung, Zusammenhalt, Kapitän, Gespräche, offene Versprechen). Die Karten darunter bleiben. Statusmarken nutzen dieselben Zonen wie die Regler (`zonenStatus` in `js/regler.js`). Nur Anzeige.
- **Test:** `tests/fuzz-karrieren.js` rendert beide Ansichten in jeder Karriere.

### 25.11.2026: W5e5 Spielergesichter (Zweig `mitarbeit/popolupo-w5e5-gesichter`, auf den Korrekturen FW)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8). Nur Oberfläche, kein Spielzufall (alle Würfe aus `hash32` auf Name und Nation).
- **Neu:** Comic-Gesicht auf der Spielerkarte (K39 §3.2, deine Vorgabe vom 18.11.): `js/gesichter.js` baut es aus Kopfform, Augen, Brauen, Nase, Mund, Frisur, Bart und Trikot in der Vereinsfarbe. Haut- und Haarfarbe nach Herkunftsregion gewichtet, jede Farbe überall möglich (`daten/aussehen.js`, Region je Nation nach Geografie, Gewichte vorläufig geschätzt), graue Haare und Geheimratsecken mit dem Alter.
- **Test:** `tests/pruefungen.js` (`__check`) baut für jeden Spieler ein Gesicht und meldet unvollständige.
- **Bitte beim Testlauf ansehen:** Wirken die Gesichter stimmig? Ich konnte sie ohne Browser nicht ansehen.

### 25.11.2026: Korrekturen nach Prüfung FW (Zweig `mitarbeit/popolupo-fw-korrekturen`, auf W5e4)

- **Prüfung FW** (lesender Agent über W5b, W5c1, W5d1 und FV): ein mittlerer und vier niedrige Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FW.
- **Sichtbar:** Im hellen Thema ist die Unterzeile im Knopf „Tag beenden“ voll deckend (Kontrast), Informationen sind petrolfarben statt blau (unterscheidbar von der Aktionsfarbe), die Büro-Tabelle scrollt auf schmalen Handys in sich, „Ausfälle“ zeigt „bei der Nationalmannschaft“ statt leerer Klammern. Die Schriftdatei hat richtige Kopfdaten.

### 25.11.2026: W5e4 Startbildschirm mit Stadion und Leitspruch (Zweig `mitarbeit/popolupo-w5e-artwork`)

- **Neu:** eigene SVG-Illustration „Stadion bei Nacht“ über dem Namen (K39 §3.3, `stadionBild` in `js/start.js`), darunter der BMH-Leitspruch „Bratwurst. Meisterschale. Herzblut.“ (K42, vorläufig, `REGELN.darstellung.leitspruch`). Der Leuchtbalken unter dem Namen entfällt.

### 25.11.2026: W5f Klang (Zweig `mitarbeit/popolupo-w5e-artwork`)

- **Neu:** `js/klang.js` (K41): Pfiffe, Torjubel, Raunen, Klick und Brief-Ton, erzeugt mit der Web Audio API, ohne Dateien. Im Live-Spiel Anpfiff, Halbzeit- und Abpfiff, Jubel bei eigenem Tor, Raunen bei Gegentor. Stumm-Knopf in der Kopfzeile, Taste M, Menü-Karte „Klang“ mit Lautstärke (je Gerät, `REGELN.klang`, Voreinstellung an und leise). Kein Spielzufall, keine Wirkung aufs Spiel; Ton erst nach der ersten Bedienung.
- **Test:** `tests/ui-zugang.js` (Stumm-Knopf, Taste M, Wahl nur im Browser, alle Klänge ohne Fehler).

### 25.11.2026: W5e3 Torjubel im Live-Spiel (Zweig `mitarbeit/popolupo-w5e-artwork`)

- **Neu:** Bei einem Tor blitzt die Anzeigetafel (eigenes Tor gelb, Gegentor kurz dunkler), bei eigenem Tor fällt Konfetti in der Vereinsfarbe (K39 §3.4). Menü „Darstellung“: Sequenzen an, kurz oder aus (je Gerät, `REGELN.darstellung.sequenzen`), aus bei „weniger Bewegung“. Kein Zufall (Konfetti aus `hash32`), keine Wirkung aufs Spiel, blockiert nichts.
- **Test:** `tests/ui-zugang.js` (Konfetti bei „an“, verschwindet von selbst, nichts bei „aus“).

### 25.11.2026: W5e2 eigene Wappen laden (Zweig `mitarbeit/popolupo-w5e-artwork`)

- **Neu:** Menü-Karte „Eigene Wappen“ (K39 §3.1, deine Frage vom 25.11.): Bilder mit Dateiname = Kürzel (etwa FCK.png) laden, mehrere auf einmal. Sie werden auf 96 × 112 Pixel verkleinert und nur im Browser gespeichert, nie im Spielstand und nie im Repository. `wappen()` zeigt sie statt des erzeugten Wappens. Liste der Kürzel in der Karte, „Alle eigenen Wappen entfernen“.
- **Test:** `tests/ui-zugang.js` lädt ein Bild über das Dateifeld, prüft Kopfzeile und Spielstand und entfernt es wieder.

### 25.11.2026: W5e1 erzeugte Wappen (Zweig `mitarbeit/popolupo-w5e-artwork`, auf W5d)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8). Nur Oberfläche, kein Zufall (Form über `hash32` aus dem Kürzel).
- **Neu:** `wappen(id, px)` in `js/ansichten.js` (K39 §3.1): Grundform aus vier, Vereinsfarbe, innere Linie, Kürzel ab 28 px. In der Kopfzeile statt des Farbstreifens, auf den Spielkarten beide Wappen, klein (`chip`) in Tabellen, Spielplan und Jobangeboten statt des Farbpunkts. Keine echten Wappen.
- **Test:** `tests/pruefungen.js` (`__check`, läuft in allen Browser-Tests) prüft für jeden Verein ein vollständiges Wappen.

### 25.11.2026: W5d3 Kleinbuchstaben, die eigene Schrift gilt für alle Anzeigetexte (Zweig `mitarbeit/popolupo-w5d-schrift`)

- **Neu:** a bis z mit ä, ö, ü, ß, dazu €, Klammern, !, ?, Mittelpunkt und Halbgeviertstrich (85 Zeichen, 18 KB). „Flutlicht Display“ ist jetzt die Anzeigeschrift für alle Überschriften, Kennzahlen, Knöpfe, die Anzeigetafel und den Titel (`--f-disp`). Fehlende Zeichen kommen einzeln aus Saira Condensed. Die Familie „Flutlicht Versal“ aus W5d2 entfällt.
- **Bitte beim Testlauf ansehen:** Wirken Überschriften oder Knöpfe zu breit, zu eng oder unruhig? Kerning fehlt noch.

### 25.11.2026: W5d2 Großbuchstaben der eigenen Schrift (Zweig `mitarbeit/popolupo-w5d-schrift`)

- **Neu:** A bis Z mit Ä, Ö, Ü in `schrift/schrift.pl` (48 Zeichen, 10 KB). Zweite Schriftfamilie „Flutlicht Versal“ in `css/schrift.css` (dieselbe Datei, unicode-range mit Großbuchstaben), genutzt für die Hauptknöpfe (`.go`) und den Titel (`.logo`), die ohnehin in Versalien stehen. Sonst bleiben Buchstaben aus Saira Condensed, bis es Kleinbuchstaben gibt.

### 25.11.2026: W5d1 eigene Anzeigeschrift, Ziffern (Zweig `mitarbeit/popolupo-w5d-schrift`, auf W5c1 und der Korrektur FV)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8). Nur Oberfläche, keine Spielregel.
- **Neu:** `schrift/schrift.pl` erzeugt die eigene Schrift „Flutlicht Display“ (`schrift/FlutlichtDisplay.ttf`, 4,5 KB) und `css/schrift.css` mit der Schrift als data-URL. Bisher Ziffern und Zahlzeichen; im Spiel gilt sie per unicode-range nur für diese, Buchstaben bleiben aus Saira Condensed.
- **Prüfen:** `perl schrift/schrift.pl` erzeugt dieselben zwei Dateien noch einmal (danach kein Unterschied in git). `tests/ui-zugang.js` prüft, dass die Schrift im Browser lädt (sonst fiele das Spiel still auf Saira zurück).

### 25.11.2026: Korrektur nach Prüfung FV (Zweig `mitarbeit/popolupo-fv-korrekturen`, auf den Korrekturen FU)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8). Dieser Zweig enthält nur Mechanik, keine Oberfläche aus Welle 5, und ist der Stand für den Tester.
- **Prüfung FV** (lesender Agent über die Korrekturen FU): ein niedriger Fund, behoben, Einzelheiten in der Konsistenzprüfung FV.
- **Nur mit Schalter K10f:** Auch die am Saisonende nachgeholte Relegation gilt als wichtiges Spiel und wird nicht nach Belastung rotiert.
- **Test:** `tests/wettbewerbe.js` (K10f prüft zusätzlich den Anschluss in `seasonEndLauf`).

### 25.11.2026: W5c1 Büro als Kachelfläche (Zweig `mitarbeit/popolupo-w5c-kacheln`, auf W5b)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8). Nur Oberfläche, keine Spielregel, kein Zufall.
- **Neu:** Baustein `kachel()` in `js/regler.js` (groß, breit, klein; Marke mit Symbol und Wort; Link unten). Das Büro zeigt oben eine Kachelfläche: Heute (Spiel, Wochenleiste), Posteingang, Tabellenausschnitt, Kontostand, Vorstand, Saisonziel, Stimmung, Ausfälle, Training, Transfers, letztes Spiel. Die bisherigen Karten mit Entscheidungen stehen unverändert darunter, die Karte „Heute“ ist in der großen Kachel aufgegangen.
- **Tests:** `tests/ui-zugang.js` prüft die Kachelfläche (mindestens neun Kacheln, kein undefined oder NaN, Link zur Tabelle); `tests/fuzz-karrieren.js` rendert das Büro ohnehin in jeder Karriere.

### 25.11.2026: W5b Farben mit hellem Thema (Zweig `mitarbeit/popolupo-w5b-farben`, auf den Welle-5-Konzepten)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8). Nur Oberfläche, keine Spielregel, kein Zufall, Spielstand unverändert.
- **Neu:** dunkles Thema „Flutlichtnacht“ (Nachtblau mit Flutlichtgelb) statt des grünen Looks, dazu ein helles Thema „Tageslicht“. Auswahl im Menü unter „Darstellung“: dunkel, hell oder wie das Gerät. Die Wahl gilt je Gerät (Browser), nicht je Spielstand (`REGELN.darstellung`, `themaLesen`, `themaSetzen` in `js/fenster.js`).
- **Stylesheet:** feste Farbwerte durch Farbvariablen ersetzt (Overlay, Regler-Spuren, Leuchten, Positionsmarken). Anzeigetafel und Rasen bleiben in beiden Themen dunkel beziehungsweise grün. Kontraste nachgerechnet, Einzelheiten in K35b §13.6.
- **Test:** `tests/ui-zugang.js` prüft am Ende den Standard (dunkel), das Umschalten über das Menü, axe im hellen Thema auf Menü, Büro, Kader, Aufstellung, Tabelle und Finanzen, das Neuladen und „Wie das Gerät“ mit hellem und dunklem Gerät.

### 25.11.2026: Welle 5, Konzepte und Look-Studie (Zweig `mitarbeit/popolupo-w5-konzepte`, auf den Korrekturen FU)

- **Nur Konzepte, kein Spielcode, keine Tests nötig.** Nach deiner Vorgabe vom 25.11.: K35b §13 (vertraut statt Retro, Kacheln, Farbstudie, eigene Schrift, vertraute Bedienung), K39 Artwork (Ladebildschirme, Sequenzen als Animation, echte Wappen nur selbst laden), K41 Audio, K42 Name (BMH als Leitspruch), PLAN §3 bis §5, offene Entscheidungen.
- **Look-Studie W5a:** als Entwurf in Claude gebaut (Büro als Kachelfläche, Handy, Farbstudie mit berechneten Kontrasten, Schrift, Titel- und Ladebildschirm). Daraus zwei Änderungen in K35b: Status als Marke mit Symbol statt farbigem Rand, Vereinsfarbe nur für die Identität.
- **Zusammenführen** erst nach dem ersten Lauf des Testers.

### 25.11.2026: Korrekturen nach Prüfung FU (Zweig `mitarbeit/popolupo-fu-korrekturen`, auf K10f)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FU** (lesender Agent über die Korrekturen FT, K18i und K10f): ein mittlerer und fünf niedrige Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FU.
- **Nur mit Schalter K10f:** Die Geschonten stehen im Spielergebnis (`gs`) und verlieren keine Einsatzzeit; keine Rotation in der Relegation. **Immer:** „Versprechen zurücknehmen“ kostet nichts, wenn der Spieler nicht mehr bei dir ist.
- **Tests zuerst:** `tests/kabine.js` (neuer Fall FU1 am Ende), `tests/wettbewerbe.js` (K10f mit Relegation und Automatik), `tests/karten.js` (K15h), dazu `tests/live.js` und `tests/statistik.js` wegen des neuen Felds `gs` im Spielergebnis.

### 25.11.2026: K10f Rotation nach Saisonbelastung (Zweig `mitarbeit/popolupo-k10f-belastung-rotation`, auf K18i)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K10 §7, K14 §12), hinter dem Schalter `REGELN.computer.belastungRotation.an` (aus, im Menü „Rotation nach Saisonbelastung“):** Im Ligaspiel schont ein Verein, dessen Aufstellung der Stab macht (Computer-Vereine, dein Verein unter der Automatik), Feldspieler ab Saisonbelastung 70 mit 35 % je Spiel (fest aus dem Seed je Spieltag und Spieler), höchstens zwei, solange 14 Einsatzfähige mit Torwart bleiben (`belastungRotationKader`). Die Engine, der Vergleich und der Scoutbericht nehmen `rotationKader` (Pokal-Rotation zuerst). Ohne Schalter unverändert.
- **Tests zuerst:** `tests/wettbewerbe.js` (K13j, neuer Fall K10f danach), `tests/schwierigkeit.js` (K02a, jetzt sieben Schalter), `tests/lizenz.js` (5a mit Schalter an: symmetrisch), `tests/medizin.js` und `tests/welt.js` mit und ohne Schalter messen (Verletzungen, Ergebnisse).
- **Zu erwarten:** Ohne Schalter nichts. Mit Schalter etwas weniger Verletzungen und Belastung bei den Stammspielern der Computer-Vereine, gelegentlich schwächere Elfen im Ligaspiel.

### 25.11.2026: K18i Unsicherheit der Computer-Vereine (Zweig `mitarbeit/popolupo-k18i-ki-unsicherheit`, auf den Korrekturen FT)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K18 §7), hinter dem Schalter `REGELN.computer.unsicherheit.an` (aus, im Menü „Unsicherheit der Computer-Vereine“):** Computer-Vereine sehen fremde Spieler unscharf (`kiSichtStr`: Streuung 4 − 0,15 × Qualität ihres besten Scouts, mindestens 1, fest aus dem Seed je Saison, Verein und Spieler). Das wirkt auf Auswahl und Grenzen beim Kauf (`kiKandidat`) und bei der Sternejagd (`kiStern`), nicht auf den Preis. Ohne Schalter gleich wie vorher, auch die Würfel im Strom.
- **Tests zuerst:** `tests/scouting.js` (neuer Fall K18i am Ende), `tests/schwierigkeit.js` (K02a, jetzt sechs Schalter), `tests/welt.js` (Computer-Transfers, mit und ohne Schalter messen).
- **Zu erwarten:** Ohne Schalter nichts. Mit Schalter mehr Fehlkäufe und Schnäppchen unter den Computer-Vereinen, Vereine mit guten Scouts kaufen gezielter.

### 25.11.2026: Korrekturen nach Prüfung FT (Zweig `mitarbeit/popolupo-ft-korrekturen`, auf K15h)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FT** (lesender Agent über K35c, U12q, K15g, K15h und die Korrekturen FS): vier niedrige Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FT.
- **Verhalten:** `setSlot` nimmt die angezeigte Elf (auch die des Co-Trainers) als Ausgang, bevor `darf` dessen Automatik abschaltet; das Ziehen allein schaltet nichts ab. „Versprechen zurücknehmen“ kostet nichts, wenn sich das Versprechen schon erledigt hat.
- **Tests zuerst:** `tests/lizenz.js` (Fall 1, Helfer `aufDrag`, `aufDrop`), `tests/taktik.js` (K35c), `tests/karten.js` (K20f, K15h), `tests/marketing.js` (K25g).

### 25.11.2026: K15h Versprechen kippt (Zweig `mitarbeit/popolupo-k15h-versprechen-kippt`, auf K15g)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K15 §8):** Entscheidungskarte, wenn ein Einsatz-Versprechen kaum noch zu halten ist (`versprechenKippen`, wie die Erinnerung; Anlasskarte 0,5, Sperre 60 Tage). Offen reden und zurücknehmen (Automatik): neue Wirkung `versprechenZurueck` (Versprechen hinfällig, ohne die Folgen eines gebrochenen), Stimmung −5, Glaubwürdigkeit −3. Weiter versuchen: nichts. Damit sind alle Karten aus K15 §8 gebaut.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, neuer Fall K15h am Ende), dazu `tests/kabine.js` (Gespräche und Versprechen).
- **Zu erwarten:** Der Kartenstrom deines Vereins verschiebt sich wie bei jeder neuen Karte.

### 25.11.2026: K15g Kabine glaubt dir nicht mehr (Zweig `mitarbeit/popolupo-k15g-kabine-glaubt-nicht`, auf den Korrekturen FS)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K15 §8):** Während der Glaubwürdigkeitskrise (unter 25, `t.glaubKrise`) zusätzlich zur Meldung eine Entscheidungskarte (Anlasskarte 0,5, Sperre 120 Tage): Fehler eingestehen (Glaubwürdigkeit +6, Vertrauen −1), Mannschaftsrat einbinden (Automatik; Glaubwürdigkeit +3, Zusammenhalt +2) oder mit Ergebnissen antworten. Nur bekannte Wirkungen.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, neuer Fall K15g am Ende).
- **Zu erwarten:** Der Kartenstrom deines Vereins verschiebt sich wie bei jeder neuen Karte.

### 25.11.2026: Korrekturen nach Prüfung FS (Zweig `mitarbeit/popolupo-fs-korrekturen`, auf U12q)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FS** (lesender Agent über K15f, K03f, K03g, K08d, K20f, K05g, K25g, K09k und die Korrekturen FR): vier niedrige Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FS.
- **Spielwerte:** Online-Shop 0,12 € je Fan und Woche (vorher 0,05), auch in der Sommerpause, im Finanzplan. Das Zuschauer-Nebenziel braucht 85 % der Liga-Heimspiele einer ganzen Saison. Das Krimi-Angebot trifft keine Unverkäuflichen und kommt nie von einer Zweiten.
- **Tests zuerst:** `tests/karten.js` (K20f), `tests/live.js` (K05g), `tests/marketing.js` (K25g), `tests/vorstand.js` (U12o), `tests/finanzen.js` (Finanzplan wegen der neuen Buchungsart).

### 25.11.2026: U12q Nebenziele im Winter (Zweig `mitarbeit/popolupo-u12q-nebenziel-winter`, auf K35c)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K28 §5.9):** Bei der Zwischenbilanz rechnet der Vorstand ein schon verfehltes Nebenziel (etwa nach dem Pokal-Aus) ab, Vertrauen −2 (`REGELN.vorstand.zwischenbilanz.nebenzielNeu`), und setzt dafür ein anderes mögliches (`nebenzieleWinter`, eigener Strom). Offene Nebenziele bleiben.
- **Tests zuerst:** `tests/vorstand.js` (Nr. 14 Zwischenbilanz, neuer Fall U12q nach U12p).
- **Zu erwarten:** keine Spielwerte, nur das Vertrauen deines Vereins.

### 25.11.2026: K35c Ziehen und Ablegen (Zweig `mitarbeit/popolupo-k35c-ziehen-ablegen`, auf den Korrekturen FR)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K35 §5, K06 §2):** In der Aufstellung lassen sich Spieler im Spielfeld auf einen anderen Platz ziehen (tauscht) und Reservisten aus einer Leiste unter dem Spielfeld auf einen Platz ziehen (`aufDrag`, `aufDrop`, wirkt wie `setSlot`). HTML5-Ziehen ohne Touch; die Auswahllisten bleiben. Nur wenn der Bereich `aufstellung` frei ist.
- **Tests zuerst:** `tests/taktik.js` (neuer Fall K35c am Ende, mit nachgebauten Ereignissen). **Bitte einmal im Browser ausprobieren** (Desktop), das kann der Test nicht.
- **Zu erwarten:** keine Spielwerte.

### 25.11.2026: Korrekturen nach Prüfung FR (Zweig `mitarbeit/popolupo-fr-korrekturen`, auf K09k)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FR** (lesender Agent über K14g, K16i, den Doku-Abgleich 3, U12o, K29n, U12p und die Korrekturen FQ): fünf niedrige Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FR.
- **Code:** `S.hist` merkt je Saison `zusN` (Heimspiele zum Schnitt), das Nebenziel „Zuschauer“ braucht mindestens 10 davon (`nebenziele.zuschauerHeimAb`; seit Prüfung FS3 statt 10 ein Anteil von 85 % der Liga-Heimspiele einer ganzen Saison, `zuschauerHeimAnteil`). Alte Spielstände ohne `zusN` bekommen es erst nach einer weiteren Saison.
- **Tests zuerst:** `tests/vorstand.js` (U12o), `tests/wettbewerbe.js` (K13k), `tests/statistik.js` (wegen `zusN`).
- **Hinweis aus FR:** vorstand.js Nr. 2 rechnet das Soll ohne den Baustein der Nebenziele; wird der Fall rot, zuerst an das Nebenziel „Kader“ denken.

### 25.11.2026: K09k Verfahren nach einigen Tagen (Zweig `mitarbeit/popolupo-k09k-verfahren`, auf K25g)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K09 §4 „Verfahren nach 5–14 Tagen“):** neue Kartenwirkung `verfahren` ({folge: Wirkungen, text: Urteil}), die das Urteil 5 bis 14 Tage später legt (`S.verfK`, Tage fest aus dem Seed, `REGELN.karten.verfahren`). `verfahrenTag` (täglich nach `kontrolleTag`) wendet fällige Urteile an und meldet sie; nach einem Jobwechsel oder in einer neuen Saison verfallen sie. Die Karte „Rudelbildung“ nutzt es: erst „Verfahren eröffnet“, das Urteil mit der Geldstrafe kommt später.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, K06c/K09e, neuer Fall K09k am Ende).
- **Zu erwarten:** dieselben Strafen wie bisher, nur später.

### 25.11.2026: K25g Online-Shop (Zweig `mitarbeit/popolupo-k25g-online-shop`, auf K05g)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K25 §2):** Im Marketing-Kasten „Online-Shop eröffnen“: einmalig 500.000 € × Ligafaktor (3. Liga 100.000 €, Buchung „Marketing: Online-Shop“), danach montags Fans × 0,05 € × Fanartikel-Faktor als „Fanartikel online“, unabhängig von den Zuschauern (`t.online`, `REGELN.marketing.online`). Nur dein Verein, ohne Automatik, kein Zufall.
- **Tests zuerst:** `tests/marketing.js` (neuer Fall K25g am Ende), `tests/lizenz.js` (neue Funktion im Bereich `marketing`).
- **Zu erwarten:** Ohne Kauf nichts. Mit Shop bei durchschnittlichen Fans etwa 1.700 € (3. Liga) bis 5.000 € (1. Liga) je Woche (seit Prüfung FS2 mit 0,12 € je Fan; vorher stand hier zu viel), Werte vorläufig.

### 25.11.2026: K05g Ansprache wirkt (Zweig `mitarbeit/popolupo-k05g-ansprache-wirkt`, auf K20f)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K05 §8):** Nach deinem eigenen „Fordern“ in der Halbzeit des Live-Spiels und einer zweiten Halbzeit, deren Tordifferenz um mindestens 2 besser ist als die der ersten: Meldung und Glaubwürdigkeit +1 (`anspracheWirkt` in `liveWeiter`, `REGELN.live.ansprache.wirkt`). Nicht bei der Ansprache des Co-Trainers, ohne Zufall.
- **Tests zuerst:** `tests/live.js` (neuer Fall K05g am Ende).
- **Zu erwarten:** nur im Live-Spiel, selten.

### 25.11.2026: K20f Deadline-Day-Krimi (Zweig `mitarbeit/popolupo-k20f-deadline-krimi`, auf K08d)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K20 §8):** Am Tag vor dem letzten Fenstertag legt `deadlineKrimi` mit 40 % (eigener Strom) eine Folgekarte für den letzten Tag: Ein deutscher Computer-Verein mit Bedarf und Geld bietet das 1,25-Fache des Marktwerts für einen wichtigen Spieler deines Kaders, das Angebot gilt nur an diesem Tag (`angebot` mit `heute`). Nicht unter der Transfer-Automatik (Gleichschritt 5a). Werte in `REGELN.abwerben.deadline.krimi`.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, Ketten, neuer Fall K20f am Ende), `tests/abwerben.js` (Deadline Day).
- **Zu erwarten:** am Deadline Day ab und zu ein Angebot über dem Marktwert für einen deiner Stammspieler.

### 25.11.2026: K08d Skandal um das Wunderkind (Zweig `mitarbeit/popolupo-k08d-wunderkind`, auf K03g)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K08 §8):** Entscheidungskarte für ein Talent deines Kaders bis 21 Jahre mit mindestens drei Sternen und fünf Einsätzen, das ein Partylöwe ist (Anlasskarte 0,1, Sperre 365 Tage, `REGELN.karten.wunderkind`). Abschirmen und Gespräch (Automatik): Stimmung −2, Selbstvertrauen +1. Öffentlich kritisieren: Stimmung −5, Glaubwürdigkeit +1, Fans +1. Laufen lassen: Vertrauen −1, mit 50 % Selbstvertrauen −1. Nur bekannte Wirkungen.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, neuer Fall K08d am Ende).
- **Zu erwarten:** Der Kartenstrom deines Vereins verschiebt sich wie bei jeder neuen Karte.

### 25.11.2026: K03g Eigenschaft entdeckt (Zweig `mitarbeit/popolupo-k03g-eigenschaft-entdeckt`, auf K03f)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K03 §8):** In der Woche, in der der Co-Trainer einen Spieler deines Kaders kennt (`wiv` erreicht `ekw`), nennt eine gebündelte Meldung dessen Eigenschaften (`eigenschaftenEntdecktWoche`, am Ende von `training`). Nur Anzeige, kein Zufall.
- **Tests zuerst:** `tests/spielermodell.js` (neuer Fall K03g am Ende).
- **Zu erwarten:** nach Zugängen gelegentlich eine Meldung, keine Spielwerte.

### 25.11.2026: K03f Der Hitzkopf und der Schiedsrichter (Zweig `mitarbeit/popolupo-k03f-hitzkopf-schiri`, auf K15f)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K03 §8):** Entscheidungskarte nach dem Platzverweis eines Hitzkopfs deines Kaders in einem deiner Pflichtspiele der letzten Tage (neuer Merker `S.letzt.rotM`, Anlasskarte 0,6, Sperre 120 Tage). Vor ihn stellen: Stimmung +3, Fans +1, Vertrauen −1. Interne Geldstrafe (Automatik): +5.000 €, Stimmung −4, Glaubwürdigkeit +1. Beim Schiedsrichter entschuldigen: Vertrauen +1, Stimmung −1. Nur bekannte Wirkungen.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, K06c/K09e wegen `letztesSpielMerken`, neuer Fall K03f am Ende).
- **Zu erwarten:** Der Kartenstrom deines Vereins verschiebt sich wie bei jeder neuen Karte.

### 25.11.2026: K15f Spieler fordert Versprechen ein (Zweig `mitarbeit/popolupo-k15f-versprechen-einfordern`, auf den Korrekturen FQ)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K15 §8):** Entscheidungskarte bis 7 Tage nach einem gebrochenen Versprechen an einen Spieler deines Kaders (Anlasskarte, Chance 0,6 je Woche, Sperre 60 Tage). Sich entschuldigen (Automatik): Stimmung +5. Hart bleiben: Stimmung −3, Glaubwürdigkeit +1. Einen Wechsel erlauben: Transferliste wie K14e, dann Stimmung +3. Nur bekannte Wirkungen, `REGELN.karten.versprechen`.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, neuer Fall K15f am Ende).
- **Zu erwarten:** Der Kartenstrom deines Vereins verschiebt sich wie bei jeder neuen Karte. Keine Spielwerte der Computer-Vereine.

### 25.11.2026: Korrekturen nach Prüfung FQ (Zweig `mitarbeit/popolupo-fq-korrekturen`, auf U12p)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FQ** (lesender Agent über K13k, K12d, K18h, K11k, die Tests FO8, den Doku-Abgleich 2 und die Korrekturen FP): sieben Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FQ.
- **Nur mit Länderspielen:** Turniere als Rangfolge wie ein Turnierbaum (`turnierRunden`, `turnier.streuung` statt `weiter`), Turnierspieler mindestens an der Belastungsschwelle 50 plus 6, Russland gesperrt, Abgestellte fehlen beim Leistungstest und in den Sommerkarten.
- **Kartenstrom:** Die drei Länderspiel-Karten (`nurMit:'laenderspiele'`) würfeln ohne Schalter nicht mehr mit. Damit kommen ohne Schalter wieder dieselben Karten wie vor K13g.
- **Tests zuerst:** `tests/wettbewerbe.js` (K13k mit FQ1 bis FQ4), `tests/karten.js` (K12d, neuer Fall FQ5), `tests/testspiele.js` (K11k mit FQ6), `tests/sommer.js` (Leistungstest).
- **Zu erwarten:** Ohne Schalter nur der Kartenstrom wie vor K13g. Mit Schalter in Turniersommern mehr Belastung und spätere Rückkehrer, genau ein Turniersieger.

### 25.11.2026: U12p Nebenziel tauschen (Zweig `mitarbeit/popolupo-u12p-nebenziel-tauschen`, auf K29n)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K28 §5.2 „Nebenziele verhandeln“):** Im offenen Zielgespräch je Nebenziel ein Knopf „Tauschen“. Einmal je Saison (`S.zg.nt`); Zusage mit 50 % plus Vertrauen und Ruf (`REGELN.vorstand.zielgespraech.tausch`, eigener Strom), dann wählt der Vorstand ein anderes mögliches Nebenziel, sonst Vertrauen −2. Dafür `nebenzieleSetzen` aufgeteilt in `nebenzieleMoeglich` und `nebenzielObjekt`, die Auslosung bleibt gleich.
- **Tests zuerst:** `tests/vorstand.js` (Nebenziele, U12o, neuer Fall U12p, Zielgespräch Nr. 10 bis 13).
- **Zu erwarten:** keine Änderung an Spielwerten.

### 25.11.2026: K29n Gehaltsforderung bei bekanntem Interesse (Zweig `mitarbeit/popolupo-k29n-gehalt-geruecht`, auf U12o)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K29 §5.5):** Solange ein Gerücht das Interesse an einem Spieler bekannt macht (`p.gerF`, bisher nur Ablöse), fordert er beim Wechsel 5 % mehr Gehalt (`gehaltForderung(p,true)`, `REGELN.geruechte.wirkung.gehalt`). Verlängerungen bleiben. Die Gerüchteküche ist im Gleichschritt 5a aus, Computer-Vereine nutzen `gehaltForderung` nicht.
- **Tests zuerst:** `tests/geruechte.js` (neuer Fall K29n am Ende), `tests/vertraege.js` (wegen `gehaltForderung`).
- **Zu erwarten:** etwas teurere Neuzugänge, wenn über sie Gerüchte laufen.

### 25.11.2026: U12o Nebenziele Kader und Zuschauer (Zweig `mitarbeit/popolupo-u12o-nebenziele`, auf dem Doku-Abgleich 3)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K28 §3.1, §5.7):** zwei weitere Nebenziele des Vorstands. Kader: Gehälter am Saisonende im Gehaltsrahmen (K23), darüber „gefährdet“. Zuschauer: Heimschnitt mindestens 95 % der Vorsaison, nur nach einer ganzen Saison beim Verein in derselben Liga (`S.hist`, seit Prüfung FR1 mit mindestens 10 Heimspielen, `zusN`), „gefährdet“ erst ab drei Heimspielen darunter. Anzeige im Büro mit Stand. Die Auslosung der Nebenziele hat damit mehr Möglichkeiten (eigener Strom, das Profil kommt weiter zuerst).
- **Tests zuerst:** `tests/vorstand.js` (Nebenziele, neuer Fall U12o nach den Nebenzielen).
- **Zu erwarten:** keine Änderung an Spielwerten, nur am Vertrauen deines Vereins über die Nebenziele.

### 25.11.2026: Doku-Abgleich 3 (Zweig `mitarbeit/popolupo-doku-abgleich-3`, auf K16i)

- **Nur Doku:** In `konzepte/_offene-entscheidungen.md` standen bei K07, K10, K11, K12a, K13, K14, K15, K18 und K32 noch Punkte als „noch nicht gebaut“, die inzwischen gebaut sind. Je Punkt ein Zusatz „Stand 25.11.2026“ mit dem Schritt und dem Verweis auf Abschnitt 12 des Konzepts. Kein Code, kein Test.

### 25.11.2026: K16i Haltung des Arztes (Zweig `mitarbeit/popolupo-k16i-arzt-haltung`, auf K14g)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K16 §3.2):** Jeder Arzt hat eine feste Haltung aus seiner Nummer (vorsichtig, ausgewogen doppelt so oft, risikofreudig), sichtbar im Trainerstab. Sie verschiebt nur, ab wann er vom Fitspritzen abrät (`arztAbTage`: 5 −3 / ±0 / +4 Tage, `REGELN.medizin.spritzen.haltung`). Keine Spielwerte, Computer-Vereine unberührt.
- **Tests zuerst:** `tests/medizin.js` (K16d jetzt mit `arztAbTage`, neuer Teil K16i im selben Fall).
- **Zu erwarten:** keine Änderung an Spielwerten.

### 25.11.2026: K14g Sprachgrüppchen (Zweig `mitarbeit/popolupo-k14g-sprachgruppen`, auf den Korrekturen FP)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K14 §5.5), nur mit `REGELN.spieler.integration.wirkung.an`** (im Menü „Integration wirkt im Spiel“, Text ergänzt): In `grueppchen` hängen Fremdsprachige mit gleicher Sprache und Deutsch unter 60 (`REGELN.kabine.gruppe.spracheBis`) zusammen wie Freunde. Liegt die Stimmung der Gruppe im Schnitt unter 35, kostet sie wie jedes Grüppchen Zusammenhalt und kann die Karte „Grüppchenbildung“ auslösen. Für alle Vereine gleich, ohne Schalter unverändert.
- **Tests zuerst:** `tests/kabine.js` (neuer Fall K14g am Ende), `tests/karten.js` (K14e wegen `grueppchen`).
- **Zu erwarten:** Ohne Schalter nichts. Mit Schalter in Vereinen mit vielen Neuzugängen gleicher Sprache gelegentlich ein Grüppchen mehr, etwas weniger Zusammenhalt.

### 25.11.2026: Korrekturen nach Prüfung FP (Zweig `mitarbeit/popolupo-fp-korrekturen`, auf K11k)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FP** (lesender Agent über K13j, K11h, K11i, K11j, den Test-Zweig FN10 und die Korrekturen FO): zwölf Funde, behoben bis auf einen Testfall über `spielAufbau` im Pokal, Einzelheiten in der Konsistenzprüfung FP.
- **Spielwerte:** Golf-Marketing 0,6 statt 1,2 der Lagerkosten (FP9), freier Nachmittag erst in Lagern ab 7 Tagen (FP7), keine Amateur-Gage beim Auslandsverein (FP2).
- **Tests zuerst:** `tests/wettbewerbe.js` (K13j), `tests/presse.js` (K09j), `tests/transfers.js` (K19l), `tests/testspiele.js` (K11i, neuer Fall FP2/FP8 am Ende), `tests/karten.js` (K11j wegen `min`), `tests/scouting.js` (FM4/FO8 wegen der neuen Parameter von `scoutBericht`).
- **Zu erwarten:** Ohne Schalter nur die Lager-Werte. Mit Pokal-Rotation keine Favoriten mehr zu zehnt.

### 25.11.2026: K11k Zimmerbelegung im Trainingslager (Zweig `mitarbeit/popolupo-k11k-zimmer`, auf K18h)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K11 §5.4):** Am ersten Lagertag teilt der Co-Trainer Doppelzimmer ein (`l.zimmer`): Neuzugänge und Spieler, die Deutsch lernen, zu deutschsprachigen Eingewöhnten, Rivalen und zwei Hitzköpfe getrennt, der Rest nach Alter. Vor dem Lager lässt sich „Landsleute zusammen“ wählen (`l.zi`). Je Lagertag und Zimmer: Freundschaft (3 %, Landsleute doppelt), Integration +0,5, Deutsch +0,3 neben einem Muttersprachler, Zoff bei Rivalen oder zwei Hitzköpfen (15 %, einmal je Zimmer, Stimmung −2, Zusammenhalt −3). Zufall fest aus dem Seed (`hash32`), der Strom `R()` bleibt gleich. Werte vorläufig in `REGELN.lager.zimmer`.
- **Tests zuerst:** `tests/testspiele.js` (K11h, K11i wegen `lagerTag`, neuer Fall K11k am Ende).
- **Zu erwarten:** Ohne Lager nichts. Mit Lager ein, zwei neue Freundschaften und etwas schnellere Integration der Neuzugänge. Computer-Vereine haben keine Lager, der Gleichschritt 5a bleibt.

### 25.11.2026: K18h Ruf des Scouts (Zweig `mitarbeit/popolupo-k18h-scout-ruf`, auf den Tests FO8)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K18 §8, „Ruf des Scouts sinkt“):** Beim Kauf merkt `p.kaufSicht` die Scouts deines Stabs, die den Spieler beobachtet hatten (`ids`). Ist er bei dir, zählt die Einschätzung in ihre Bilanz (`x.bil`), zu hohe extra. Ab drei Einschätzungen ein Ruf (treffsicher, durchwachsen, unzuverlässig bei mehr als einem Drittel zu hoch), zu sehen im Trainerstab und bei der Wahl des Scouts; beim schlechten Ruf steht es in der Meldung „Scout lag daneben“. Nur Anzeige, Werte vorläufig. Dazu Doku: „Der entfernte Verwandte“ (K17 §8, K22 §8) steckt seit K30c im lachenden Dritten.
- **Tests zuerst:** `tests/scouting.js` (K18e, neuer Fall K18h am Ende).
- **Zu erwarten:** keine Änderung an Spielwerten. In langen Läufen mit Käufen über Scouts füllt sich die Bilanz.

### 25.11.2026: Tests zu Prüfung FO8 (Zweig `mitarbeit/popolupo-tests-fo8`, auf K12d)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Nur Tests, kein Spielcode:** `tests/scouting.js` neuer Fall am Ende (Sperre nur im Pokal zählt nur vor dem Pokalspiel, `naechsterWb` dafür vorgegeben; Nationalspieler am Spieltag statt heute, FM4/FO6), `tests/kabine.js` neuer Fall am Ende (späte Einwechslung im Neubeginn ohne −1, FN8).
- **Zu erwarten:** beide neuen Fälle grün. Schlägt einer fehl, liegt es eher am Aufbau des Tests (Stärke-Reihenfolge, Kaderrollen) als am Spielcode, bitte melden.

### 25.11.2026: K12d Spieler will Urlaub verlängern (Zweig `mitarbeit/popolupo-k12d-urlaub-verlaengern`, auf K13k)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K12a §8), nur mit Länderspielen:** Entscheidungskarte für deinen Spieler, der noch beim Turnier im Sommer ist und mindestens fünf Turnierspiele gemacht hat (Merker `p.lsp.turnier` aus K13k, `uv` nach dem Ja). Ja: Rückkehr sieben Tage später, Saisonbelastung −4, Stimmung +3. Nein (Automatik): Stimmung −3. Werte vorläufig.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, neuer Fall K12d am Ende).
- **Zu erwarten:** Ohne Schalter nichts. Mit Schalter in Sommern mit Turnier und eigenem Nationalspieler einer Mannschaft mit langem Lauf ab und zu die Karte.

### 25.11.2026: K13k Turniere im Sommer (Zweig `mitarbeit/popolupo-k13k-turniere`, auf dem Doku-Abgleich 2)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K13 §3.4, Nr. 12), nur mit Länderspielen:** Beim Saisonwechsel 2028, 2032 … eine EM (24 bestplatzierte UEFA-Nationen), 2030, 2034 … eine WM (48). Abschneiden fest aus dem Seed nach Rang, 3 bis 7 (WM 8) Spiele, Kader wie in den Pausen (`lsKader`, aus `lsNominieren` herausgezogen, gleiches Verhalten). Spieler deutscher Vereine fehlen bis 14 Tage nach dem Trainingsauftakt und tragen 6 Saisonbelastung. Neue Liste `UEFA_NATIONEN` in daten/nationen.js.
- **Tests zuerst:** `tests/wettbewerbe.js` (K13f wegen `lsKader`, neuer Fall K13k am Ende).
- **Zu erwarten:** Ohne Schalter nichts. Mit Schalter in langen Läufen (`tests/welt.js` über zehn Saisons) im Sommer 2028 und 2030 späte Rückkehrer und mehr Belastung bei Vereinen mit vielen Nationalspielern.

### 25.11.2026: Korrekturen nach Prüfung FO (Zweig `mitarbeit/popolupo-fo-korrekturen`, auf K11j)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FO** (lesender Agent über K19l, K13h, K13i, K09j, die Test-Zweige, den Doku-Abgleich und die Korrekturen FN): neun Funde, behoben bis auf drei Einzeltests (FO8), Einzelheiten in der Konsistenzprüfung FO.
- **Wichtig:** Ein Tausch zum Sommerfenster gab ein Vertragsjahr zu viel (FO1). Der Pool-Teil des Tests K13f wäre vermutlich auch bei richtigem Code rot gewesen (FO2), jetzt eigener Fall.
- **Tests zuerst:** `tests/transfers.js` (K19l mit geschlossenem Fenster), `tests/wettbewerbe.js` (K13f und neuer Fall FM2/FO2), `tests/vertraege.js` (Zielvorgabe), `tests/schwierigkeit.js` (Menü FN2, FN5), `tests/presse.js` (K09j).

### 25.11.2026: K11h Auslandsvereine als Gegner im Trainingslager (Zweig `mitarbeit/popolupo-k11h-lager-ausland`, auf K13j)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K11 Nr. 11):** An Lagertagen schlägt das Testspiel-Formular zwei Vereine aus dem Land des Lagerorts vor (Alpen Österreich, Algarve Portugal, Andalusien Spanien, Türkische Riviera Türkei), auswärts, ab der Woche, ab der Profis zusagen. Anfragen geht nur für einen Lagertag. `testspielGegner` bleibt unverändert (Turnier und Einladungen der Computer-Vereine nutzen es weiter).
- **Tests zuerst:** `tests/testspiele.js` (neuer Fall K11h am Ende).

### 25.11.2026: K13j Pokal-Rotation der Favoriten, Schalter aus (Zweig `mitarbeit/popolupo-k13j-pokal-rotation`, auf tests-fn10)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K13 §4, Nr. 12):** In den ersten zwei Pokalrunden stellt ein Favorit (Gegner Amateur oder Niveau mindestens 5 darunter) ohne Spieler unter 85 % Frische auf, wenn danach mindestens 14 mit Torwart bleiben. Computer-Vereine und dein Verein unter der Automatik der Aufstellung, also in beiden Welten von 5a gleich. Pokalspiele geben jetzt `runde` mit, `side` nimmt optional einen Kader.
- **Schalter aus** (`REGELN.wettbewerbe.pokal.rotationKI.an = false`, im Menü „Neue Regeln ausprobieren“ einschaltbar). Messen lässt es sich noch nicht: `tests/welt.js` zählt keine Pokalsensationen und kann den Schalter nicht setzen (Prüfung FP12). Vorerst genügt `tests/wettbewerbe.js` (K13j), die Messung kommt mit einem Pokal-Zähler später.
- **Tests zuerst:** `tests/wettbewerbe.js` (neuer Fall K13j am Ende), `tests/schwierigkeit.js` (K02a, jetzt fünf Schalter).

### 25.11.2026: Korrekturen nach Prüfung FN (Zweig `mitarbeit/popolupo-fn-korrekturen`, auf K09j)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FN** (lesender Agent über K02a, K13g und die Korrekturen FL und FM): zehn Funde, behoben bis auf drei fehlende Einzeltests (FN10), Einzelheiten in der Konsistenzprüfung FN.
- **Wichtig:** Ohne FN1 wäre `tests/schwierigkeit.js` am neuen Fall K02a abgestürzt (der Simulator lädt `js/start.js` nicht). Die Funktionen der Experimente stehen jetzt in `js/fenster.js`.
- **Spürbar:** Eine laufende Zielvorgabe bleibt bei der üblichen Verlängerung erhalten (FN3). Im Menü umgeschaltete TV-Raten gelten ab der nächsten Saison (FN2).
- **Tests zuerst:** `tests/schwierigkeit.js` (K02a), `tests/spielermodell.js` (FK4 bis FK6 mit erzeugtem Spieler, neuer Fall Joker), `tests/karten.js` (K30h), `tests/wettbewerbe.js` (K13f), `tests/vertraege.js`, `tests/finanzen.js`.

### 25.11.2026: Tests zu FL7 und FM11 (Zweig `mitarbeit/popolupo-tests-fl7`, auf dem Doku-Abgleich)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Nur Tests:** `tests/vertraege.js` (Formularweg und Verlängerung der Zielvorgabe, FL6), `tests/finanzen.js` (TV-Rate nach dem Monatsbericht, `tvHeute` in den Insolvenzprüfungen, FL2), `tests/transfers.js` (Bonus und Tausch an beiden Stellen in `market()`), `tests/scouting.js` (gesperrt im Wettbewerb des Spiels und Nationalspieler im Scoutbericht, FM4, FM9). Einige prüfen den Quelltext der Funktion, weil der Weg sonst nur über die Oberfläche geht.
- **Doku-Abgleich davor** (Zweig `doku-abgleich`): K12a, K18, K30 und K32 nannten Gebautes noch als fehlend.

### 25.11.2026: K13h Marktwert der Nationalspieler (Zweig `mitarbeit/popolupo-k13h-marktwert`, auf tests-fm11)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K13 §3.4):** Bis 365 Tage nach der letzten Nominierung ist ein Nationalspieler 5 % mehr wert (`p.lspZ`), nur mit Länderspielen (Schalter oder Menü). Vorher: der Test K13f prüft jetzt auch den Auslandspool (Zweig `tests-fm11`).
- **Tests zuerst:** `tests/wettbewerbe.js` (K13f, neuer Fall K13h am Ende).

### 25.11.2026: K19l Tausch in Angeboten der Computer-Vereine (Zweig `mitarbeit/popolupo-k19l-tausch-ki`, auf den Korrekturen FM)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K19 Nr. 15):** Etwa jedes siebte Angebot eines deutschen Computer-Vereins ohne Bonus enthält einen Spieler seiner Transferliste (höchstens halb so teuer wie das Gebot, er muss zu dir wollen), das Gebot sinkt um dessen Preis. Beim Verkauf kommt er mit seinem Vertrag zu dir; ist er weg, zahlt der Käufer den Betrag. Fest aus dem Seed, kein Zufallsstrom; im Angebot das neue Feld `ta`.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K19l am Ende).
- **Zu erwarten:** Gleichschritt 5a unverändert, Angebote an dich gibt es nur ohne Automatik der Transfers.

### 25.11.2026: Korrekturen nach Prüfung FM (Zweig `mitarbeit/popolupo-fm-korrekturen`, auf den Korrekturen FL)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FM** (lesender Agent über K18g, K30h, K14f, K13f): elf Funde, zehn behoben, FM11 (zu leichte Teilprüfungen in Tests) teilweise. Einzelheiten in der Konsistenzprüfung FM.
- **Länderspiele (nur mit Schalter oder Menü):** Rückkehr am Tag nach dem letzten Pausentag, also vor dem Freitagsspiel (FM1), der Auslandspool zählt bei der Nominierung mit (FM2), Müdigkeit nach Minuten (FM10). Eine Messung vor diesen Korrekturen hätte zu viele und zu lange Abwesenheiten gezeigt.
- **Neuer Trainer:** Der Neubeginn gilt jetzt für die ersten 5 Pflichtspiele statt 28 Tage (FM5, vorläufig entschieden), ohne Abzug auch für kurze Einsätze und bedeutungslose Spiele (FM6).
- **Tests zuerst:** `tests/wettbewerbe.js` (K13f), `tests/scouting.js` (K18g), `tests/kabine.js` (Fall 19), `tests/karten.js` (K30h).

### 25.11.2026: Korrekturen nach Prüfung FL (Zweig `mitarbeit/popolupo-fl-korrekturen`, auf K13g, zwei Commits)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FL** (lesender Agent über K05e, K05f, K21f, K07h, K09i, K19k und die Korrekturen FK): acht Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FL.
- **Wichtig:** Ohne FL1 wäre `tests/lizenz.js` Prüfung 1 rot gewesen („Jede Aktion in js/aktionen.js prüft ihren Bereich“, `bankAnzeige` aus K05e).
- **Spürbar ohne Schalter:** Joker belegt keinen Platz für Stärken mehr und ist sichtbar (FL3), Startkader haben ihren Deutsch-Wert schon beim Aufbau (FL4), eine Zielvorgabe läuft bei einer Verlängerung weiter (FL6), Gelb nach einem Protest wieder 35 % (FL8).
- **Tests zuerst:** `tests/lizenz.js` (Prüfung 1), `tests/spielermodell.js` (K03d, FK4 bis FK6), `tests/transfers.js` (K31d), `tests/disziplin.js` (K09g, K09i), `tests/testspiele.js`.

### 24.11.2026: K13g Länderspiel-Karten (Zweig `mitarbeit/popolupo-k13g-laenderspiel-karten`, auf K02a)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K13 §8):** „Anruf des Nationaltrainers“ bei der ersten Nominierung eines deiner Spieler bis 23 (Stimmung +3) und „Verletzt von der Nationalmannschaft zurück“ (Fans −1). Beide nur mit Länderspielen (K13f), also mit Schalter oder Menü.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K13g am Ende, Katalog Fall 1 mit `kartenpruefung.pl` geprüft).

### 24.11.2026: K02a Neue Regeln im Menü ausprobieren (Zweig `mitarbeit/popolupo-k02a-regeln-ausprobieren`, auf K13f)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K02 §4.4):** Im Menü „Neue Regeln ausprobieren“: die vier Schalter (TV-Raten, Notverkauf, Wirkung der Integration, Länderspiele) lassen sich je Spielstand einschalten (`S.einst.exp`, Liste in `REGELN.experimente`). Ohne Häkchen bleibt alles wie bisher.
- **Für Testläufe:** `experimenteAnwenden` schaltet nur aus, was es selbst eingeschaltet hat. Wer in einem Test einen Schalter vor `buildWorld` setzt (wie in `tests/sim.js` mit `vorher`), behält ihn.
- **Tests zuerst:** `tests/schwierigkeit.js` (neuer Fall K02a am Ende).

### 24.11.2026: K13f Länderspiele, Abstellung und Rückkehr, Schalter aus (Zweig `mitarbeit/popolupo-k13f-laenderspiele`, auf K14f)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K13 §3.4, §5.1, Nr. 12):** In den Länderspielpausen nominiert jede Nation ihre Stärksten ab der Schwelle (höchstens 26), die Spieler deutscher Vereine fehlen bis zum Tag nach der Pause (auch in Spielen der 3. Liga) und kommen müde, mit Saisonbelastung und kleinem Verletzungsrisiko zurück. Spielverlegung auf Antrag auch bei mindestens 3 Abgestellten.
- **Schalter aus** (`REGELN.wettbewerbe.laenderspiele.an = false`): Ohne Schalter ändert sich nichts (kein Merker, kein Zufall). Eingeschaltet trifft es alle Vereine gleich, auch deinen in beiden Welten von 5a. Bitte mit und ohne messen (`tests/welt.js`: Verletzungen, Frische, Punkte der Vereine mit vielen Nationalspielern).
- **Tests zuerst:** `tests/wettbewerbe.js` (neuer Fall K13f am Ende).

### 24.11.2026: K14f Neuer Trainer, vier Wochen Neubeginn (Zweig `mitarbeit/popolupo-k14f-neuer-trainer`, auf K30h)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K14 §12, Nr. 38):** Übernimmst du einen Verein, hoffen seine Reservisten (Stimmung +2), und 28 Tage lang zählt kein Bankplatz deiner Spieler (Grund „neu“). Nur dein Verein. `tests/sim.js` macht beim Jobwechsel dasselbe wie `takeJob`.
- **Tests zuerst:** `tests/kabine.js` (neuer Fall 19 am Ende).
- **Zu erwarten:** Gleichschritt 5a unverändert. In langen Läufen mit Jobwechseln (`fuzz-karrieren.js`, `welt.js`) etwas weniger Wechselwünsche kurz nach dem Wechsel.

### 24.11.2026: K30h Sammlung der Ereigniskarten über alle Karrieren (Zweig `mitarbeit/popolupo-k30h-sammlung`, auf K18g)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K30 §5.4):** Jede Karte in deinem Kartenprotokoll zählt in einer Sammlung im Browser (`flutlicht-manager-sammlung`, getrennt vom Spielstand, über alle Karrieren). Die Statistik hat die neue Seite „Sammlung“: erlebt von allen, je Seltenheitsstufe, dazu die erlebten Karten. Unbekannte bleiben verborgen.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K30h am Ende).
- **Zu erwarten:** Nichts im Spielstand, kein Zufall, Gleichschritt 5a unverändert. In `ui-zwei-saisons.js` sollte die Statistik-Seite „Sammlung“ ohne Fehler aufgehen.

### 24.11.2026: K18g Scoutbericht nach der Gegnerbeobachtung (Zweig `mitarbeit/popolupo-k18g-scoutbericht`, auf den Korrekturen FK)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K18 Nr. 15, §5 Nr. 3):** Nach der Gegnerbeobachtung zeigen das Fenster vor dem Spiel und der Vergleich in der Aufstellung einen Scoutbericht: wahrscheinlicher Stil des Gegners (dieselbe Wahl wie im Spiel), mögliche Reaktion auf deinen Lieblingsstil, die drei Stärksten seiner Elf, Ausfälle unter seinen 14 Stärksten. Nur Anzeige.
- **Umbau ohne Wirkung:** `kiStil` ist in `stilLiebling` und `kiStilWahl` geteilt, die Reihenfolge der Zufallszahlen bleibt gleich (der Wurf für die Reaktion kommt weiter zuerst). Gleichschritt 5a sollte unverändert sein.
- **Tests zuerst:** `tests/scouting.js` (neuer Fall K18g nach K18d), dazu `tests/taktik.js` (K06b, wegen des Umbaus von `kiStil`).
- **Doku:** K14 Nr. 21 berichtigt (Integration, Heimweh, Integrationsfigur und Mentor gibt es).

### 24.11.2026: Korrekturen nach Prüfung FK (Zweig `mitarbeit/popolupo-fk-korrekturen`, auf K19k)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Prüfung FK** (lesender Agent über Kettenwechsel, K23h, K31d, K03d, Korrekturen FJ, K03e): sieben Funde, alle behoben, Einzelheiten in der Konsistenzprüfung FK.
- **Wichtig für die Messung mit Schaltern:** Der Notverkauf wirkte bisher nicht (kein Computer-Verein kaufte den Spieler, FK1), und die TV-Raten verzerrten die Prognose deines Vereins und die Lizenzprüfung aller Vereine (FK3). Beides ist behoben, eine Messung vorher hätte nichts Brauchbares gezeigt.
- **Ohne Schalter spürbar:** Die Heimweh-Karte kommt jetzt (unter 45 % nach 4 Wochen, FK2). Ausländer der Startkader zeigen Deutsch 60 und lernen weiter (FK4). Nach einer Leihe gilt die Integration von vorher (FK5), Vereinslose beim Auffüllen bekommen eine Integration (FK6). Keins davon zieht Zufall oder ändert die Stärke, solange `REGELN.spieler.integration.wirkung.an` aus ist.
- **Tests zuerst:** `tests/transfers.js` (K31d), `tests/karten.js` (K03e), `tests/finanzen.js` (K23h), `tests/spielermodell.js` (neuer Fall FK4 bis FK6 nach K03d).

### 24.11.2026: K19k Boni in Angeboten der Computer-Vereine (Zweig `mitarbeit/popolupo-k19k-boni-ki`, auf K09i)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K19 Nr. 15):** Etwa jedes dritte Angebot eines deutschen Computer-Vereins für deine Spieler kommt mit Bonus (fest aus dem Seed, kein Zufallsstrom): 20 % des Gebots als Bonus, die feste Ablöse sinkt um die Hälfte davon. Fällig nach 25 Pflichtspielen für den Käufer oder bei seinem Aufstieg (nicht 1. Liga), binnen zwei Saisons; der Käufer zahlt. Neues Feld `S.boniEin`, im Angebot `bo`, Regeln `REGELN.transfers.boni.ki`.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K19k am Ende).
- **Zu erwarten:** Gleichschritt 5a unverändert, Angebote an dich gibt es nur ohne Automatik der Transfers.

### 24.11.2026: K09i Rote Karte für den Trainer (Zweig `mitarbeit/popolupo-k09i-trainer-rot`, auf K07h)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K09 Nr. 14):** Ein Protest im Live-Spiel bringt mit 4 % × Strenge des Schiedsrichters gleich Rot (`REGELN.disziplin.trainer.protestRot`, vor der Gelben geprüft, derselbe Hash): sofort auf die Tribüne, zwei Spiele Sperre (`rotSpiele`), keine Gelbe in der Saisonzählung. Zur Halbzeit spricht dann der Co-Trainer. Neues Feld `S.live.rot`.
- **Tests zuerst:** `tests/disziplin.js` (Block K09g: die Gelb-Rot-Schleife setzt `protestRot` auf 0, am Ende neuer Fall Rot).
- **Zu erwarten:** Etwa jeder 25. Protest bringt Rot (bei Strenge 1). Die Gleichschritt-Prüfung 5a bleibt gleich, Proteste gibt es nur ohne Automatik.

### 24.11.2026: K07h Trainingsweltmeister übertreibt, Neuzugänge beim Trainingsauftakt (Zweig `mitarbeit/popolupo-k07h-uebertreibt`, auf K21f)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K03 §8, K07 §8):** Info-Karte „Der Trainingsweltmeister übertreibt“ (Chance 0,1 je Woche, Trainingsweltmeister oder Vorbildprofi in der Vorbereitung oder mit Belastungssprung): mit 70 % Lob (Selbstvertrauen +1, Stimmung +2), sonst eine Zerrung. Neue Kartenwirkung `uebertrieben`.
- **Neu (K12a §8):** Am Trainingsauftakt eine Meldung mit den Neuzugängen und ihrer Integration.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K07h am Ende).

### 24.11.2026: K21f Zielvorgabe im Vertrag (Zweig `mitarbeit/popolupo-k21f-zielvorgabe`, auf K05f)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K21 §3.1, §5, §8):** Im Vertragsformular (ab A-Lizenz) die Klausel „ab 25 Pflichtspielen Gehalt +10 %“. Der Spieler akzeptiert dafür 5 % weniger. Montags greift sie nach 25 Pflichtspielen seit der Unterschrift, mit Meldung. Steht auf der Spielerkarte, fällt beim Vertragsende weg.
- Nur deine Verträge, ohne Zufall.
- **Tests zuerst:** `tests/vertraege.js` (neuer Fall K21f am Ende).

### 24.11.2026: K05f Merkmal Joker lernen (Zweig `mitarbeit/popolupo-k05f-joker-lernen`, auf K05e)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K03 §5.6, K05c):** Jedes Tor nach Einwechslung zahlt 15 auf das Merkmal „Joker“ ein (Szene `joker` aus `r.ev` und `r.ein` in `lernenImSpiel`), bei allen Vereinen, ohne Zufall. Das Merkmal hat in der Engine noch keine Wirkung. Es belegt aber einen der Plätze für Stärken (K03 §5.6) und kann so auf lange Sicht ein anderes Merkmal verdrängen; über mehrere Saisons (`tests/welt.js`, `tests/spielermodell.js`) bitte darauf achten.
- **Tests zuerst:** `tests/spielermodell.js` (neuer Fall K05f am Ende).

### 24.11.2026: K05e Eigene Bankwahl (Zweig `mitarbeit/popolupo-k05e-bankwahl`, auf K03e)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K05 §3.2):** An der Spielerkarte „Fest auf die Bank“. Wer nicht in der Startelf steht, sitzt dann zuerst auf der Bank, den Rest füllt der Co-Trainer wie bisher. Schließt die Tribüne aus. Die Aufstellung zeigt die Bank.
- Ohne Markierung und unter der Automatik bleibt die Bank wie bisher (Gleichschritt unberührt).
- **Tests zuerst:** `tests/stab.js` (neuer Fall K05e am Ende).

### 24.11.2026: K03e Heimweh und Traumtor des Neuzugangs (Zweig `mitarbeit/popolupo-k03e-integration-karten`, auf den Korrekturen FJ)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K03 §8, K11 §8):** Karte „Heimweh“ (Entscheidung) für einen fremdsprachigen Heimweh-Typ, der nach 8 Wochen unter 40 % Integration liegt: Familie nachholen, Sprachkurs und Pate, Geduld. Karte „Traumtor des Neuzugangs“ nach einem Tor im Testspiel: Integration +5, Fans +1.
- Neue Kartenwirkungen `integration` und `deutsch`, Merker `S.letztTest`.
- **Davor (Korrekturen FJ):** Der Test zu FI1 in `tests/transfers.js` stürzte ab (`zweite` ist −1, nicht `null`), behoben.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K03e am Ende).

### 24.11.2026: K03d Integration und Deutsch, Wirkung mit Schalter aus (Zweig `mitarbeit/popolupo-k03d-integration`, auf K31d)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K03 §5.5):** Neuzugänge aller Vereine haben eine Integration (`p.int`, deutschsprachig ab 70, sonst ab 35, ± Anpassungsfähigkeit), die je Woche um 3 bis 8 steigt (Einsatz, Deutsch, Integrationsfigur, Landsleute). Fremdsprachige lernen Deutsch (`p.de`). Beides auf der Spielerkarte. Ohne Zufall.
- **Schalter aus** (`REGELN.spieler.integration.wirkung.an = false`): Die Wirkung im Spiel (bis −8 % im Zustandsfaktor) senkt die Stärke aller Neuzugänge, erst messen.
- **Tests zuerst:** `tests/spielermodell.js` (neuer Fall K03d am Ende).

### 24.11.2026: K31d Notverkauf bei Computer-Vereinen, Schalter aus (Zweig `mitarbeit/popolupo-k31d-notverkauf`, auf K23h)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K31 §8):** Über 110 % des Gehaltsrahmens setzt ein Computer-Verein den Spieler mit dem höchsten Gehalt (kein Schlüsselspieler) für 75 % seines üblichen Preises auf die Liste, mit Meldung einmal je Saison (`kiNotverkauf`).
- **Schalter aus** (`REGELN.computer.notverkauf.an = false`): ändert die Verkäufe aller Vereine, erst messen.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K31d am Ende).

### 24.11.2026: K23h TV-Gelder in vier Raten, Schalter aus (Zweig `mitarbeit/popolupo-k23h-tv-raten`, auf dem Kettenwechsel)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K23 §4, §5.6b):** TV-Gelder in vier Raten (1. August, 1. November, 1. Februar, 1. Mai) an alle Vereine der Profiligen statt je Ligaspiel (`tvRatenTag`, `tvJeSpiel`).
- **Schalter aus** (`REGELN.finanzen.tv.raten.an = false`): Ohne Schalter ändert sich nichts. Eingeschaltet kommt das Geld in Blöcken und eher früher (berichtigt nach Prüfung FK3: „im Juli kein TV-Geld“ gilt auch je Spiel, das erste Ligaspiel ist im August). Bitte mit und ohne messen, vor allem die Kontostände zur Lizenzprüfung im März.
- **Tests zuerst:** `tests/finanzen.js` (neuer Fall K23h am Ende).

### 24.11.2026: Engine, Kettenwechsel in `xpo` (Zweig `mitarbeit/popolupo-engine-kettenwechsel`, auf den Korrekturen FI)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Behoben (EK7, älter):** Bei einer Kette von Wechseln (A raus für B, später B raus für C) bekam A im Spielergebnis (`xpo`) die Position „ZM“ statt der seines Platzes. Das betraf Noten, Umschulung, „hadert mit seiner Position“ und den Anteil an den erwarteten Toren. Die Wechsel werden jetzt rückwärts abgearbeitet.
- **Achtung:** Das verschiebt die Anteile in `xpo` bei allen Vereinen leicht (beide Welten in 5a gleich).
- **Tests:** `tests/live.js` (neuer Fall EK7 am Ende).

### 24.11.2026: Korrekturen nach Prüfung FI zu den Korrekturen FG und FH (Zweig `mitarbeit/popolupo-fi-korrekturen`, auf den Korrekturen FH)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **FI1 (mittel):** Auch die simulierte Zweite (Hoffenheim, Stuttgart) hebt einen Bonus nicht mehr auf.
- **FI2, FI3:** Der Bonus bleibt bei fester Ablöse 0; ein Tausch aus einer bestehenden Einigung wird beim Abschluss vollständig neu geprüft.
- **FI4, FI5:** „Grundordnung ändern“, Saisonwechsel und Formations-Automatik stellen keine Tribünen-Spieler mehr auf, und die nur in Lücken.
- **FI6:** Texte (Formular, K33).
- **Tests:** `tests/stab.js` (K16h erweitert), `tests/transfers.js` (Fall FH um FI1 erweitert).

### 24.11.2026: Korrekturen nach Prüfung FH zu den Korrekturen FF, K19i und K19j (Zweig `mitarbeit/popolupo-fh-korrekturen`, auf den Korrekturen FG)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **FH1 (mittel):** Gewinnst du einen Bieterwettstreit doch noch, behält die Einigung Bonus und Tausch.
- **FH2 (mittel):** Leihe nach außen und die Zweite heben einen Bonus nicht mehr auf, gezählt wird ab dem Kauf.
- **FH3:** Ein Aufstieg am Ende der zweiten Saison zählt noch, kein Aufstiegsbonus nach dem letzten Spieltag, der Verkäufer rechnet ihn nur oben in der Tabelle voll an.
- **FH4 bis FH6:** Medizincheck und Nachlass-Karte auf den ganzen angerechneten Wert, kein Tausch mit gesperrtem Verein, Ablösefeld rundet auf.
- **Tests:** `tests/transfers.js` (K19i erweitert, neuer Fall FH am Ende).

### 24.11.2026: Korrekturen nach Prüfung FG zu den Korrekturen FE, K09g und K16h (Zweig `mitarbeit/popolupo-fg-korrekturen`, auf K19j)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **FG1 (mittel):** Neuladen mitten im Live-Spiel machte eine Sperre aus diesem Spiel zu einer für heute, sie war danach abgesessen. Behoben.
- **FG2:** Gelb-Rot in der Halbzeitpause: Der Co-Trainer hält die Ansprache, die Anzeige nennt ihn nur, wenn er sie gehalten hat.
- **FG3, FG4:** Der Vorschlag nennt weitere Umstellungen; Vorschlag, „Beste Elf automatisch aufstellen“ und das Auffüllen von Lücken übergehen Spieler, die du auf die Tribüne gesetzt hast, nicht mehr.
- **FG5 (vorläufig):** Im Trainingsplan heißt der Knopf jetzt „Ihn planen lassen“ und stellt auf „Co-Trainer entscheidet“, statt seine heutige Wahl als feste Vorlage einzufrieren.
- **Tests:** `tests/disziplin.js` (K09g erweitert), `tests/stab.js` (K16h erweitert).

### 24.11.2026: K19j Spielertausch (Zweig `mitarbeit/popolupo-k19j-tausch`, auf K19i)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K19 §4.3, Nr. 15):** Im Transferangebot an einen deutschen Verein kannst du einen eigenen Spieler dazugeben. Der Verkäufer rechnet ihn mit 90 % seines Vereinswerts als Käufer an.
  - Dein Spieler geht nur zu einem Verein mit höchstens 10 Punkten weniger Ansehen, außer er will wechseln. Der Verkäufer braucht einen Kaderplatz.
  - Er wechselt wie bei einem Verkauf, ohne Ablöse, mit neuem Vertrag beim Verkäufer. Die Einigung merkt sich den Tausch.
- **Gleichschritt:** nur deine Käufe.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K19j am Ende).

### 24.11.2026: K19i Boni als Teil der Ablöse (Zweig `mitarbeit/popolupo-k19i-boni`, auf den Korrekturen FF)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K19 §5.2, Nr. 15):** Im Transferangebot an einen deutschen Verein kannst du zur festen Ablöse einen Bonus legen: fällig nach 25 Pflichtspielen für dich oder bei einem Aufstieg deines Vereins, höchstens 50 % der festen Ablöse.
  - Der Verkäufer rechnet ihn zur Hälfte an (Verhandlung und Bieterwettstreit). Die Einigung merkt sich den Bonus.
  - Fällig montags, wenn die Bedingung binnen zwei Saisons eintritt, sonst verfällt er. Verlässt dich der Spieler vorher, entfällt er. Jobwechsel: gehört dem alten Verein.
  - Neu `S.boni`, `REGELN.transfers.boni`, Buchung „Transfers: Boni“, Anzeige in den Finanzen.
- **Gleichschritt:** nur deine Käufe, ohne Zufall.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K19i am Ende).

### 24.11.2026: Korrekturen nach Prüfung FF zu K09h und den Korrekturen FD (Zweig `mitarbeit/popolupo-ff-korrekturen`, auf K16h)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **FF1:** Die Vergleichself der Pokal-Rotation nimmt die Sperren des Pokals und entsteht nach dem Fitspritzen.
- **FF3:** „Wurfgeschosse“ nicht nach dem Pokalfinale (neutraler Platz), Zuschauer-Vergehen nicht nach Europapokalspielen.
- **FF4, FF5:** Bieterrunde auch in der Zweiten und im Ausland, Spielstände mit einem Saisonwechsel vor FD werden beim Laden umgestellt (`fristenAltstand`).
- **FF2:** Doku zum Teilausschluss berichtigt (trifft keine Dauerkarten).
- **Tests:** `tests/karten.js` (K09h erweitert), `tests/transfers.js` (neuer Fall FF4/FF5), `tests/wettbewerbe.js` (K13e erweitert).

### 24.11.2026: K16h Vorschlag des Co-Trainers (Zweig `mitarbeit/popolupo-k16h-vorschlag`, auf K09g)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K16 §3.3, Nr. 19):** Zwischen „selbst“ und „Automatik“ der Modus „Vorschlag“ (Voreinstellung).
  - Aufstellung: Karte „Vorschlag des Co-Trainers“, wen er bringen und wen er auf die Bank setzen würde (beste Elf), mit „Vorschlag übernehmen“.
  - Trainingsplan: bei einer festen Vorlage ein Satz, welche Vorlage er jetzt nähme, mit „Übernehmen“.
  - „Keine Vorschläge mehr“ blendet sie aus (`S.einst.vorschlagAus`). Unter der Automatik kein Vorschlag.
- Nur Anzeige, kein Halt, Gleichschritt unberührt.
- **Tests zuerst:** `tests/stab.js` (neuer Fall K16h am Ende).

### 24.11.2026: K09g Trainer-Karten und Tribüne (Zweig `mitarbeit/popolupo-k09g-tribuene`, auf den Korrekturen FE)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K09 §5.4, Nr. 14):** Im Live-Spiel kannst du nach einem Elfmeter gegen dich oder einem Platzverweis bei dir protestieren. Die Mannschaft wird wach, der Schiedsrichter zeigt dir womöglich Gelb.
  - Jede vierte Gelbe der Saison sperrt dich ein Pflichtspiel, Gelb-Rot im selben Spiel schickt dich sofort auf die Tribüne und sperrt ein Spiel.
  - Wiederholte Schiedsrichterkritik bringt jetzt ein Innenraumverbot (1, dann 2 Spiele, K09f).
  - Auf der Tribüne: keine Zurufe, in der Halbzeit spricht der Co-Trainer (passende Ansprache mit Qualität ÷ 20). Wechsel und Taktik gehen weiter.
  - Büro-Karte „Du als Trainer“. Neu `S.trainerK`, `REGELN.disziplin.trainer`.
- **Gleichschritt:** nur nach deinem Protest oder deiner Kritik, also nicht in 5a. Kein neuer Würfel (Hash).
- **Tests zuerst:** `tests/disziplin.js` (neuer Fall K09g am Ende, mit einem nachgebauten Live-Spiel).

### 24.11.2026: Korrekturen nach Prüfung FE zu K09f und K36d (Zweig `mitarbeit/popolupo-fe-korrekturen`, auf den Korrekturen FD)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **FE1:** Nach einem Jobwechsel vor dem Urteil des Kontrollausschusses zahlte niemand. Jetzt zahlt der alte Verein von seinem Konto, die Chronik bekommt den Eintrag bei ihm (`chronikEintrag` mit Verein).
- **FE2:** Die Aufstiegskarte schlug auf dem Weg zur A-Lizenz immer das Sportgerichtsverfahren vor, das du nicht selbst angehen kannst. Aufgaben mit Anlass kommen jetzt zuletzt.
- **FE3, FE4:** Test „ohne Lernstufen“ prüft jetzt wirklich etwas, Doku und Kommentare berichtigt (presse.js Fall 5, K29 Strafrahmen, Faktor der Wiederholung).
- **Tests:** `tests/presse.js` (neuer Fall FE1 nach Fall 5), `tests/lizenz.js` (neuer Fall FE2/FE3 am Ende).

### 24.11.2026: Korrekturen nach Prüfung FD zum Doku-Abgleich K15/K17 und den Korrekturen FC (Zweig `mitarbeit/popolupo-fd-korrekturen`, auf K09h)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **FD1 (hoch, älter):** Der Kater nach „Spiel der Saison“ galt als Saisontag und wirkte nach einem wichtigen Spiel im Mai die ganze nächste Saison (−4,5 %), auch bei Computer-Vereinen. Er rückt jetzt beim Saisonwechsel mit. Die Kalibrierung über mehrere Saisons (`welt.js`, Akzeptanz) kann sich dadurch etwas verschieben.
- **FD2, FD4, FD5:** Ebenso Angebote für deine Spieler aus der Sommerpause, das Fenster der letzten Bieterrunde, Standardtraining und Gegnerbeobachtung (alles in `fristenSaisonwechsel`).
- **FD3:** Die Pokal-Rotation vergleicht mit der besten Elf von vor dem Anpfiff (`pokalBezugsElf`).
- **Tests:** `tests/transfers.js` (neuer Fall FD am Ende), `tests/wettbewerbe.js` (K13e um FD3 erweitert).

### 24.11.2026: K09h Zuschauer-Vergehen (Zweig `mitarbeit/popolupo-k09h-zuschauer`, auf K36d)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K09 §4.4, §5.5, Nr. 14):** Pyrotechnik im Derby, Platzsturm und die neue Info-Karte „Wurfgeschosse“ (nach einer Heimniederlage) zählen als Zuschauer-Vergehen deines Vereins (Kartenwirkung `zuschauer`, `S.zv`).
  - Ab dem zweiten Vorfall in 365 Tagen ein Zuschlag in Höhe der Strafe (Buchung „Strafen“).
  - Ab dem dritten bleibt beim nächsten Heimspiel in Liga oder Pokal ein Block mit 10 % der Plätze leer (`S.ausschluss`, in `heimspielEinnahmen`), nicht im Europapokal, nach einem Jobwechsel verfallen.
  - Fanarbeit (K25) macht Pyrotechnik im Derby und Wurfgeschosse um 30 % seltener (Kartenfeld `fanarbeit`). Die UEFA-Karte „Pyrotechnik“ zählt nicht.
- **Gleichschritt:** kein neuer Würfel, Fanarbeit nur per Klick.
- **Tests zuerst:** `tests/karten.js` (neu Fall K09h am Ende).

### 24.11.2026: K36d Kleine Aufgabe auf der Aufstiegskarte (Zweig `mitarbeit/popolupo-k36d-kleine-aufgabe`, auf K09f)

- **Neu (K36 §8, Nr. 181):** Die Aufstiegskarte schlägt die erste offene Aufgabe der nächsten Lizenz vor, mit einem Satz, wie es geht. „Merken“ legt sie als kleine Karte ins Büro, bis sie erledigt ist, du sie wegklickst oder die nächste Lizenz kommt.
- Nur Oberfläche und ein Feld `S.lizenz.merk`, kein Halt, keine Wirkung auf den Aufstieg. Gleichschritt unberührt.
- **Tests zuerst:** `tests/lizenz.js` (neu Fall K36d am Ende).

### 24.11.2026: K09f Kontrollausschuss nach Äußerungen (Zweig `mitarbeit/popolupo-k09f-kontrollausschuss`, auf den Korrekturen FC)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K09 §4.3, §5.4):** Schiedsrichterkritik in der Pressekonferenz bringt statt der sofortigen Geldstrafe ein Verfahren des Kontrollausschusses (Chance wie bisher 30 %).
  - Urteil nach 3 bis 7 Tagen (`kontrolleTag`, eigener Strom), ohne Halt.
  - Erster Fall in zwölf Monaten mit 50 % nur Verwarnung, sonst Geldstrafe nach Liga wie bisher, je früherem Fall × 1,5, höchstens doppelt.
  - Chronik am Tag des Urteils. Innenraumverbot noch nicht (braucht die Tribüne).
- **Gleichschritt:** Delegierte Pressekonferenzen kritisieren nie, also keine Verfahren in 5a.
- **Tests zuerst:** `tests/presse.js` Fall 5 (Schiedsrichterkritik, umgebaut; hier stand bis zur Prüfung FE versehentlich Fall 3).

### 24.11.2026: Korrekturen nach Prüfung FC zu K13e und den Korrekturen FB (Zweig `mitarbeit/popolupo-fc-korrekturen`, auf den Korrekturen FB)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- Ein lesender Prüf-Agent hat K13e und die Korrekturen FB durchgesehen (Konsistenzprüfung FC). Ein mittlerer Fund, älter als der Diff, und sechs niedrige.
- **Behoben:**
  - FC1: Fristen der Verhandlungen und Vertragsgespräche in Saisontagen rücken beim Saisonwechsel mit (`fristenSaisonwechsel`). Vorher sperrte ein Abbruch im Mai die ganze nächste Saison.
  - FC2: Umgeschult wird nur bei dir, die Woche beendet es für alle anderen.
  - FC3: Einigungen über Ablösen verfallen beim Jobwechsel.
  - FC4: Import eines Spielstands mit `verhUmstellen`, alte Gegenangebote werden gebunden.
  - FC5: Nach der Frist des Nachlasses gilt wieder das ältere Gegenangebot (`fAlt`).
  - FC6: Pokal-Rotation vor dem ersten Ligaspiel gegenüber der besten Elf.
  - FC7: Doku K13, K29.
- Dazu: K15 und K17 mit dem Code abgeglichen (Anlässe der Beziehungen aus K20, K20e, K29, K29m).
- **Tests zuerst:** `tests/transfers.js` (neu Fall FC1/FC3/FC4 am Ende), `tests/karten.js` (K19f mit FC5), `tests/training.js` (FB6/FC2 am Ende), `tests/wettbewerbe.js` (K13e).

### 24.11.2026: Korrekturen nach Prüfung FB zu K29m, K07g und den Korrekturen FA (Zweig `mitarbeit/popolupo-fb-korrekturen`, auf K13e)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- Ein lesender Prüf-Agent hat K29m, K07g, die Doku K30 §8.4 und die Korrekturen FA durchgesehen (Konsistenzprüfung FB). Zwei mittlere und sieben niedrige Funde.
- **Behoben:**
  - FB1: Erwartung im Test zum Schlüssel der Sperre (`'x:7:3'`).
  - FB2, FB3: Ein Gegenangebot unter einem Nachlass verfällt mit ihm und gilt nur für deinen Verein (`fMy`, `fNl`, `gegenGilt`). Alte Spielstände: `verhUmstellen`.
  - FB4: Testspiele zählen für die Umschulung (`testspielNach`).
  - FB5: Ein Einsatz zählt voll, die 7 Tage beginnen nur bei echtem Fortschritt.
  - FB6: Verkauf, Vertragsende und Verleihen beenden die Umschulung.
  - FB7: Wortlaut zum Gleichschritt bei K29m.
  - FB8: Eigene Sätze für Sticheleien unter Computer-Trainern.
  - FB9: Test K29m zählt nur die Meldung zum geprüften Derby.
- **Tests zuerst:** `tests/karten.js` (K16f, K19f), `tests/training.js` (K07g, neu der Fall FB6 am Ende), `tests/testspiele.js` (neu Fall 2b), `tests/presse.js` (K29m).

### 23.11.2026: K13e Pokal-Rotation rächt sich (Zweig `mitarbeit/popolupo-k13e-pokal-rotation`, auf den Korrekturen FA)

- **Weckruf:** kein neuer Testlauf (Testprotokoll weiter bei Lauf 8).
- **Neu (K13 §8):** Scheidest du als Favorit im Pokal aus und hast mindestens 4 Spieler der Startelf gegenüber dem letzten Ligaspiel getauscht, kommt die Meldung „Die Rotation rächt sich“.
  - Die Startelf jedes Ligaspiels steht in `S.ligaXI` (in `letztesSpielMerken`), die Prüfung in `pokalRotation` (js/wettbewerbe.js), aufgerufen nach dem Pokal-Aus.
- **Gleichschritt:** nur eine Meldung für deinen Verein.
- **Tests zuerst:** `tests/wettbewerbe.js` (neu Fall K13e am Ende, eigene Welt).

### 23.11.2026: Korrekturen nach Prüfung FA zu K19f, U12n und den Korrekturen EZ (Zweig `mitarbeit/popolupo-fa-korrekturen`, auf K07g)

- Ein lesender Prüf-Agent hat K19f, U12n und die Korrekturen EZ durchgesehen (Konsistenzprüfung FA). Ein mittlerer und fünf niedrige Funde.
- **Behoben:**
  - FA1: Der Nachlass aus Karten ist ein Anteil mit Frist (60 Tage) und gilt nur für deinen heutigen Verein (`nachlassFaktor` in `forderung`). Betrifft auch den lachenden Dritten.
  - FA2, FA4: „Spieler will nur zu dir“ nicht für die eigene Zweite und nicht mit Transfersperre.
  - FA3: Beim eigenen Wechsel zum abwerbenden Verein bleibt auch bei K16c der Mitarbeiter.
  - FA5: Tests, dazu die neue Funktion `kartenSchluessel`.
  - FA6: Doku (K28, Kommentare), dazu K16 §11 und K12b auf dem Stand.
- **Tests zuerst:** `tests/karten.js` (K30c lachender Dritter, K16f, K16g, K19f).

### 23.11.2026: K07g Einsätze auf der Umschulungsposition (Zweig `mitarbeit/popolupo-k07g-umschulung-einsatz`, auf K29m)

- **Neu (K07 §3.3):** Spielt ein Spieler mindestens 45 Minuten auf der Position, auf die er umschult, zählt das wie eine Trainingswoche zusätzlich. Höchstens einmal in 7 Tagen (`p.umE`).
  - Aufgerufen in `applyMatchLauf` für jeden Spieler mit Umschulung, ohne Zufall.
- **Doku:** dazu K30 §8.4, der Stand der Ereigniskarten (eigener Commit auf diesem Zweig).
- **Gleichschritt:** Umschulungen setzt nur der Spieler von Hand, in 5a gibt es keine.
- **Tests zuerst:** `tests/training.js` (neu Fall K07g am Ende, schnell).

### 23.11.2026: K29m Sticheleien unter Computer-Trainern (Zweig `mitarbeit/popolupo-k29m-ki-sticheleien`, auf den Korrekturen EZ)

- **Neu (K29 §7):** Vor Derbys und Spitzenspielen deiner Liga ohne deinen Verein sticheln Lautsprecher und Psychospieler unter den Computer-Trainern gegeneinander.
  - Höchstens eine Meldung je Woche, die Beziehung der beiden Vereine sinkt um 2. Keine Wirkung auf Spieler oder Ergebnisse.
  - Montags im eigenen Strom `presse`/`ki` (`kiSticheleienWoche` in `woechentlichLauf`).
- **Gleichschritt:** Hängt weder an Lizenz noch an Automatik, aber an deiner Liga: In 5a laufen die Sticheleien in den beiden Welten in verschiedenen Ligen (Verein 6 in der 1., Verein 30 in der 2. Liga). `bild` bleibt gleich, weil es nur Verein 6 enthält und die Sticheleien nur Beziehungen anderer Vereine ändern (Prüfung FB7).
- **Tests zuerst:** `tests/presse.js` (neu Fall K29m am Ende).

### 23.11.2026: Korrekturen nach Prüfung EZ zu K16g, K27h und den Korrekturen EY (Zweig `mitarbeit/popolupo-ez-korrekturen`, auf U12n)

- Ein lesender Prüf-Agent hat K16g, K27h und die Korrekturen EY durchgesehen (Konsistenzprüfung EZ). Sechs niedrige Funde.
- **Behoben:**
  - EZ1: Die Sperre im Streit im Stab hängt am Paar (beide Nummern im Schlüssel).
  - EZ2: Kein zweites Co-Trainer-Angebot für denselben Trainerwechsel.
  - EZ3: Wechselst du selbst zu dem Verein, gilt sein offenes Angebot nicht mehr (`kartenJobwechsel(ziel)`).
  - EZ4: Mitgenommene Mitarbeiter lassen den Streit beim alten Verein.
  - EZ5: Der neue Cheftrainer behält sein Alter.
  - EZ6: Tests für Einzeltrainingsplätze, Gehaltsrahmen in beide Richtungen und „Auf den Vertrag pochen“.
- **Zurückgestellt:** Warteliste für Dauerkarten (K27 §5.2, käme mit den heutigen Werten nie vor).
- **Tests zuerst:** `tests/karten.js` (K16f und K16g erweitert).

### 23.11.2026: U12n Ein Ausweg im Ultimatum (Zweig `mitarbeit/popolupo-u12n-rettung`, auf K19f)

- **Neu (K28 §5.13a):** Entscheidungskarte „Ein Ausweg“. Im Ultimatum (ab Ruf 40) bietet dir ein gleich großer oder kleinerer Verein derselben oder einer tieferen Profiliga einen Neuanfang an.
  - Wechseln wie beim Jobangebot (Station „gewechselt“, Ablöse, Co-Trainer kommen mit), das Ultimatum endet. Bleiben: Vertrauen +3. Voreinstellung bleiben.
  - Höchstens ein Angebot je Jahr.
- **Gleichschritt:** unberührt. Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall U12n nach U12j).

### 23.11.2026: K19f Spieler will nur zu dir (Zweig `mitarbeit/popolupo-k19f-nur-zu-dir`, auf den Korrekturen EY)

- **Neu (K19 §8):** Entscheidungskarte „Spieler will nur zu dir“.
  - Anlass: im Transferfenster ein Spieler eines Computer-Vereins mit offiziellem Wechselwunsch, stark genug für dich und mit hohem Interesse an deinem Verein (Grenze aus K20d).
  - Gespräche aufnehmen senkt die Forderung seines Vereins um 15 % (Wirkung `nachlass`). Die Automatik wählt „Kein Bedarf“.
- **Gleichschritt:** unberührt. Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K19f nach K27h).

### 23.11.2026: Korrekturen nach Prüfung EY zu K16f und den Korrekturen EX (Zweig `mitarbeit/popolupo-ey-korrekturen`, auf K27h)

- Ein lesender Prüf-Agent hat K16f und die Korrekturen EX durchgesehen (Konsistenzprüfung EY). Ein mittlerer und drei niedrige Funde.
- **Behoben:**
  - EY1: Scouts streiten in der Karte nicht mit, die Einzeltrainingsplätze rechnen den Streit ein.
  - EY2: Die Sperre hängt am Paar, nicht an der Reihenfolge des Würfels.
  - EY3: Der Streit wirkt nur in deinem Stab, auch nach einem Jobwechsel.
  - EY4: Kommentar und Doku.
- **Tests zuerst:** `tests/karten.js` (K16f erweitert: `stabQ`, Paar sortiert, anderer Verein, nur Scouts).

### 23.11.2026: K27h Fans wollen reden (Zweig `mitarbeit/popolupo-k27h-fans-reden`, auf K16g)

- **Neu (K27 §8):** Entscheidungskarte „Fans wollen reden“ bei Fanstimmung unter 25, wenn das Fan-Gespräch des Monats frei ist.
  - Einladen ist das Fan-Gespräch aus dem Stadion (gleiche Formel, zählt als Gespräch des Monats), nur wenn der Bereich `fangespraech` frei ist. Absagen: Fans −2.
  - Das Fan-Gespräch ist dafür in `fanGespraechWirkung` und `fanGespraechText` geteilt, der Knopf verhält sich wie bisher.
- **Gleichschritt:** unberührt. Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K27h nach den Platzsturm-Fällen).

### 23.11.2026: K16g Co-Trainer wird Cheftrainer (Zweig `mitarbeit/popolupo-k16g-co-chef`, auf den Korrekturen EX)

- **Neu (K16 §8):** Entscheidungskarte „Co-Trainer wird Cheftrainer“.
  - Anlass: Ein Computer-Verein hat vor höchstens 21 Tagen den Trainer gewechselt. Du hast zwei Co-Trainer, einer ist ehrgeizig (40 %, fest aus der Nummer) und hat Qualität 12 oder mehr.
  - Ziehen lassen: Er wird dort Cheftrainer (Trainerpool), du bekommst ein Jahresgehalt Ablöse. Halten: +30 % Gehalt. Auf den Vertrag pochen: 60 Tage schwächer.
- **Gleichschritt:** unberührt. Karten sind in 5a aus. Das Protokoll der Trainerwechsel trägt zusätzlich den absoluten Tag, in beiden Welten gleich.
- **Tests zuerst:** `tests/karten.js` (neu Fall K16g).

### 23.11.2026: Korrekturen nach Prüfung EX zu K27g und den Korrekturen EW (Zweig `mitarbeit/popolupo-ex-korrekturen`, auf K16f)

- Ein lesender Prüf-Agent hat K27g und die Korrekturen EW durchgesehen (Konsistenzprüfung EX). Ein mittlerer und fünf niedrige Funde.
- **Behoben:**
  - EX2: Platzsturm in der 3. Liga nach der Aufstiegsreihe ohne zweite Mannschaften.
  - EX3: „gerettet“ heißt vor dem letzten Spieltag unter dem Strich, danach darüber. Neue Regelwerte `REGELN.karten.fans.platzsturm`.
  - EX4: Der Platzsturm wird immer gemeldet (`immer:true`).
  - EX1, EX5, EX6: Tests. Der Spitzenspiel-Fall sucht alle Paare und scheitert ohne Treffer. Der Platzsturm-Test prüft jetzt gerettet, Mitte, Liga nicht fertig, zu spät und die 3. Liga. Dazu ein beendetes Lager beim Jobwechsel und die englische Woche vor der Choreo.
- **Tests zuerst:** `tests/karten.js` (K27f Spitzenspiel und englische Woche, K27g in der 1. und 3. Liga), `tests/finanzen.js` (Lager beim Jobwechsel).

### 23.11.2026: K16f Streit im Stab (Zweig `mitarbeit/popolupo-k16f-stabstreit`, auf den Korrekturen EW)

- **Neu (K16 §8):** Entscheidungskarte „Streit im Stab“.
  - Temperament: 30 % der Mitarbeiter sind hitzig, fest aus der Nummer, ohne Zufall.
  - Zwei hitzige Mitarbeiter deines Stabs geraten aneinander. Du kannst ein Gespräch führen (mit 60 % erledigt, sonst 14 Tage) oder es laufen lassen (28 Tage).
  - Im Streit wirkt die Qualität beider × 0,9 (`stabQ`).
- **Gleichschritt:** unberührt. Karten sind in 5a aus, `streitBis` setzt nur die Karte.
- **Tests zuerst:** `tests/karten.js` (neu Fall K16f).

### 23.11.2026: Korrekturen nach Prüfung EW zu den Korrekturen EV und K27f (Zweig `mitarbeit/popolupo-ew-korrekturen`, auf K27g)

- Ein lesender Prüf-Agent hat die Korrekturen EV und K27f durchgesehen (Konsistenzprüfung EW). Sieben niedrige Funde.
- **Behoben:**
  - EW1: Beim Vereinswechsel fallen alle Lager der Saison weg.
  - EW2: Die Choreo prüft alle Heimspiele im Fenster.
  - EW3: weitere Testfälle für K27f.
  - EW5: zwei Testfälle in `tests/finanzen.js` (alter Spielstand, Lager beim Vereinswechsel).
  - EW6, EW7: Doku.
- **Bewusst offen:** EW4. Der K11g-Test ruft `kartenKette` von Hand auf.
- **Tests zuerst:** `tests/karten.js` (K27f und der neue Spitzenspiel-Fall), `tests/finanzen.js` (zwei neue Fälle nach dem Jobwechsel-Fall).

### 23.11.2026: K27g Platzsturm (Zweig `mitarbeit/popolupo-k27g-platzsturm`, auf K27f)

- **Neu (K27 §5.4):** Info-Karte „Platzsturm“. Sie kommt nach dem letzten Ligaspiel, wenn es ein Heimspiel ohne Niederlage war und du Meister, direkter Aufsteiger oder gerade noch gerettet bist.
  - Wirkung: Fanstimmung +2, Geldstrafe 20.000 € in der 3. Liga, nach Liga skaliert.
  - Keine neuen Regelwerte.
- **Gleichschritt:** unberührt, Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K27g, füllt die Saison mit Ergebnissen).

### 23.11.2026: K27f Choreo in der Kurve (Zweig `mitarbeit/popolupo-k27f-choreo`, auf den Korrekturen EV)

- **Neu (K27 §5.4):** Info-Karte „Choreo in der Kurve“. Sie kommt vor einem Heim-Derby oder Spitzenspiel in höchstens 7 Tagen, nur mit großer Fankultur (Wirkung ab 0,5, K25f).
  - Wirkung: Stimmung des Kaders +3, Zusammenhalt +1.
  - Der Heimvorteil durch die Choreo fehlt, er würde die Engine verschieben.
- **Gleichschritt:** unberührt, Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K27f).

### 23.11.2026: Korrekturen nach Prüfung EV zu den Korrekturen EU (Zweig `mitarbeit/popolupo-ev-korrekturen`, auf den Korrekturen EU)

- Ein lesender Prüf-Agent hat die Korrekturen EU durchgesehen (Konsistenzprüfung EV). Acht niedrige Funde.
- **Behoben:**
  - EV1: Alte Spielstände übernehmen den Insolvenz-Zähler einmal aus `S.lzp.unter`.
  - EV2: K30 §5.6 beschreibt die Folgekarten aus dem Spielablauf.
  - EV3: `kartenpruefung.pl` wie der Katalogtest.
  - EV4: Test K11g mit `kartenKette` am selben Tag, neuer Nachtleben-Fall.
  - EV5, EV6: Schutz und Kommentar.
  - EV7, schon seit K11: Beim Vereinswechsel lief ein gebuchtes Trainingslager beim neuen Verein weiter. Jetzt räumt `takeJob` laufende und künftige Lager der Saison.
  - EV8: README.
- **Tests zuerst:** `tests/karten.js` (K11g und der neue Nachtleben-Fall).

### 23.11.2026: Korrekturen nach Prüfung EU zu den Korrekturen ET und K11g (Zweig `mitarbeit/popolupo-eu-korrekturen`, auf K11g)

- Ein lesender Prüf-Agent hat die Korrekturen ET und K11g durchgesehen (Konsistenzprüfung EU). Ein mittlerer Fund, drei niedrige.
- **Behoben:**
  - EU1: Die Lager-Karten kommen jetzt am Tag des Kollers oder der Sichtung über die tägliche Kette, je Lager einmal. Vorher kamen sie nur montags und damit fast nie.
    - Neues Katalogfeld `ausSpiel` für Folgekarten aus dem Spielablauf.
    - Katalogtest und `kartenpruefung.pl` erlauben dafür Folgekarten ohne Vorgänger.
  - EU2: Der Insolvenz-Zähler liegt jetzt für alle Vereine am Verein (`t.fu`) und übersteht so einen Jobwechsel.
  - EU3: neue Tests für die Sperre nach einem Jobwechsel und für die Fankultur während eines Baus.
  - EU4: Doku.
- **Tests zuerst:** `tests/karten.js` (Fall 1 Katalog, K11g), `tests/finanzen.js` (Fall deines Vereins mit Jobwechsel), `tests/marketing.js` (neu am Ende).

### 23.11.2026: K11g Lager-Ereignisse (Zweig `mitarbeit/popolupo-k11g-lager`, auf den Korrekturen ET)

- **Neu (K11 §8):** zwei Entscheidungskarten im Trainingslager, zusätzlich zu den Meldungen.
  - „Lagerkoller“ nach einem Koller: freier Abend, durchziehen oder früher abreisen. Neue Kartenwirkung `lagerEnde`.
  - „Ausflug ins Nachtleben“ nach einer Sichtung eines Partylöwen: Geldstrafe, Gespräch oder ignorieren.
- **Geändert:** `lagerTag` merkt Gesichtete in `l.gesehen`, ohne weiteren Zufall.
- **Gleichschritt:** unberührt, Karten sind in 5a aus, ein Lager hat nur dein Verein.
- **Tests zuerst:** `tests/karten.js` (neu Fall K11g).

### 23.11.2026: Korrekturen nach Prüfung ET zu den Korrekturen ES (Zweig `mitarbeit/popolupo-et-korrekturen`, auf den Korrekturen ES)

- Ein lesender Prüf-Agent hat die Korrekturen ES durchgesehen (Konsistenzprüfung ET). Fünf niedrige Funde.
- **Behoben:**
  - ET1: Die Sperre „einmal je Saison“ für die Insolvenz steht jetzt auch am Verein (`t.fins`). So übersteht sie einen Jobwechsel.
  - ET2: Ein Abzug für die neue Saison verfällt in der Regionalliga. Das ist dokumentiert und vorläufig hingenommen.
  - ET3: Auch Fankultur und Fan-Obergrenze rechnen mit den Plätzen ohne Bau-Abzug.
  - ET4: Kommentare und K33.
  - ET5: zwei neue Testfälle.
- **Tests zuerst:** `tests/finanzen.js` (neuer Fall für deinen Verein nach dem Fall ER1/ES1), `tests/vorstand.js` (U12m mit Bau).

### 23.11.2026: Korrekturen nach Prüfung ES zu U12m, den Korrekturen ER und dem Aufschub der Insolvenz (Zweig `mitarbeit/popolupo-es-korrekturen`, auf den Korrekturen ER)

- Ein lesender Prüf-Agent hat U12m, die Korrekturen ER und den Aufschub der Insolvenz durchgesehen (Konsistenzprüfung ES). Ein mittlerer Fund, vier niedrige.
- **Behoben:**
  - ES1: Die Insolvenz nach dem letzten Spieltag wird nicht mehr aufgeschoben. Sie kommt wie sonst, mit sofortigem Schuldenschnitt, nur der Punktabzug gilt für die neue Saison. Der Aufschub konnte bei einem Abstieg in die Regionalliga einfrieren.
  - ES2: Doku dazu.
  - ES3: Anzeigegrenze in den Regeln.
  - ES4: Testtext.
  - ES5: Mitglieder je Platz ohne den Bau-Abzug (`kapOhneBau`), auch beim Dauerkarten-Vorkaufsrecht.
- **Tests zuerst:** `tests/finanzen.js` (Fall nach Nr. 12 angepasst), `tests/vorstand.js`, `tests/fans.js` (K25e wie bisher).

### 23.11.2026: Korrekturen nach Prüfung ER zu den Korrekturen EQ und K30g (Zweig `mitarbeit/popolupo-er-korrekturen`, auf U12m)

- Ein lesender Prüf-Agent hat die Korrekturen EQ und K30g durchgesehen (Konsistenzprüfung ER). Sechs niedrige Funde.
- **Behoben:**
  - ER1: Kein Punktabzug mehr nach dem letzten Spieltag, also nicht zwischen den Relegationsspielen. Nachtrag im selben Zweig: Auch die Insolvenz wartet nach dem letzten Spieltag bis zum nächsten Monatsersten, bei dir und bei den Computer-Vereinen. Der Abzug gilt dann für die neue Saison. Dazu ein neuer Fall in `tests/finanzen.js`.
  - ER2: höchstens einmal in zehn Saisons für alle Vereine. Die Angabe weiter unten zu K30g stimmte nicht.
  - ER3: Die Karte wird immer gemeldet (neues Katalogfeld `immer`).
  - ER4: Test K30g über die Karte selbst.
  - ER5: Die Lizenz-Aufgabe zählt auch über die Karte.
  - ER6: Meldung „ist schon in deinem Stab“.
- **Tests zuerst:** `tests/karten.js` (K30g), `tests/finanzen.js` (Insolvenz am Saisonende, neuer Fall am Ende von Nr. 12).

### 23.11.2026: U12m Mitglieder als Stimmen (Zweig `mitarbeit/popolupo-u12m-mitgliederstimmen`, auf K30g)

- **Neu (K28 §5.12, vorläufig):** Bei der Präsidentenwahl zählt die Fanstimmung nach Mitgliedern je Platz: ohne Mitglieder halb, bei einem je Platz einfach wie bisher, ab zwei je Platz anderthalbfach. Union, Schalke und Köln wählen mit 1,5, Leipzig mit 0,5.
- **Anzeige:** Das Büro nennt das Gewicht neben dem Termin der nächsten Wahl.
- **Gleichschritt:** unberührt, gewählt wird erst zum Saisonwechsel, ohne Zufall in der Rechnung.
- **Tests zuerst:** `tests/vorstand.js`. Der Fall der Präsidentenwahl rechnet jetzt mit dem Gewicht, die Fanstimmung im Test ist 80 statt 90, sonst läge sie an der Obergrenze. Neu ist der Fall U12m.

### 23.11.2026: K30g Manipulation in der 3. Liga (Zweig `mitarbeit/popolupo-k30g-manipulation`, auf den Korrekturen EQ)

- **Neu (K30 §8.4):** Info-Karte „Manipulation in der 3. Liga“, Stufe selten, höchstens einmal in zehn Jahren. Ein Spieler eines Computer-Vereins der 3. Liga wird gesperrt, sein Verein bekommt in dieser Saison 3 Punkte abgezogen (`S.abzug` wie bei der Insolvenz). Nie dein Verein.
- **Neue Kartenwirkung:** `punktabzug`.
- **Gleichschritt:** unberührt, Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K30g).

### 23.11.2026: Korrekturen nach Prüfung EQ zu K18f und den Korrekturen EP (Zweig `mitarbeit/popolupo-eq-korrekturen`, auf den Korrekturen EP)

- Ein lesender Prüf-Agent hat K18f und die Korrekturen EP durchgesehen (Konsistenzprüfung EQ). Ein mittlerer Fund, sieben niedrige.
- **Behoben:**
  - EQ1: Bei freiem Stab in der Automatik (nach dem Aufstieg) stellt die Karte „Ehemaliger Kapitän“ jetzt ein und schaltet die Automatik aus. Vorher lehnte sie ab, und der Ex-Spieler war für immer weg.
  - EQ2: Kartenbeträge gelten für die 3. Liga. Der Lärmschutz kostet jetzt 50.000 € (in der 1. Liga 200.000 €). Die K26f-Angabe weiter unten („150.000 € in der 1. Liga“) war falsch.
  - EQ3, EQ4: Tests K18f und EP2.
  - EQ5: Alte Spielstände ohne Stab.
  - EQ6: Testplan und README.
  - EQ7: `stabVerlaengern` mit Werten aus den Regeln.
  - EQ8: Kartentext.
- **Tests zuerst:** `tests/karten.js` (K16e, K18f), `tests/leihe.js` (EP2).

### 23.11.2026: Korrekturen nach Prüfung EP zu K16e, K19e und den Korrekturen EO (Zweig `mitarbeit/popolupo-ep-korrekturen`, auf K18f)

- Ein lesender Prüf-Agent hat K16e, K19e und die Korrekturen EO durchgesehen (Konsistenzprüfung EP). Zwei mittlere Funde, vier niedrige.
- **Behoben:**
  - EP1: Die Karte „Ehemaliger Kapitän“ stellt nur ein, wenn der Stab frei ist (Lernstufe, Automatik). Neue gemeinsame Funktion `stabAnstellen`, dazu `REGELN.stab.einstellenJahre`.
  - EP2: Die Rückkehr aus der eigenen Leihe ist keine Heimkehr mehr. `neuzugang` hat dafür den Parameter `ausLeihe`.
  - EP3, EP4: Tests K16e und K26f.
  - EP5: Doku.
  - EP6: Die 60 Spiele sind die Grenze des Publikumslieblings, keine eigenen Zahlen mehr. Dazu `kapitaenSaisons`.
- **Tests zuerst:** `tests/karten.js` (K16e, K26f), `tests/transfers.js` (K19e), `tests/leihe.js` (neu EP2).

### 23.11.2026: K18f Talent aus dem Nichts (Zweig `mitarbeit/popolupo-k18f-talent`, auf den Korrekturen EO)

- **Neu (K18 §8):** Entscheidungskarte „Talent aus dem Nichts“, eine Anlasskarte mit Chance 0,1 je Woche. Sie kommt nur, wenn du einen Scout mit dem Spezialgebiet Jugend ab Qualität 8 hast.
  - Probetraining wie in K08b, aber mit besserem Talent: +8 statt +6, mit 70 % statt 60 %.
  - Die Automatik sagt ab.
- **Gleichschritt:** unberührt, Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K18f).

### 23.11.2026: Korrekturen nach Prüfung EO zu K06e, K15e, K26f und den Korrekturen EN (Zweig `mitarbeit/popolupo-eo-korrekturen`, auf K19e)

- Ein lesender Prüf-Agent hat K06e, K15e, K26f und die Korrekturen EN durchgesehen (Konsistenzprüfung EO). Kein hoher oder mittlerer Fund, sieben niedrige.
- **Behoben:**
  - EO1: Kodierungsfehler in K33.
  - EO2: Schwelle der Anwohnerklage in den Regeln.
  - EO3: „Streit nach Kritik“ prüft das Thema des Streits (`p.streitT`).
  - EO4: Wer den Lärmschutz bezahlt, bekommt beim Baubeginn keine Auflagen mehr. Die Automatik zahlt nicht ungefragt.
  - EO5: Test K06e prüft die Wirkung im Spiel.
  - EO6: Reihenfolge der Kommentare.
  - EO7: Doku.
- **Tests zuerst:** `tests/karten.js` (K06e, K15e, K26f).

### 23.11.2026: K19e Rückkehr des verlorenen Sohns (Zweig `mitarbeit/popolupo-k19e-heimkehr`, auf K16e)

- **Neu (K19 §8):** Ein Spieler mit mindestens 60 Pflichtspielen für deinen Verein hat +10 Interesse, zu dir zu wechseln. Das gilt beim Kauf, beim Abwerben und in der Anzeige.
- **Fans:** Kommt er zu dir (Kauf oder Leihe), steigt die Fanstimmung (Umfeld) um 2, mit Meldung.
- **Gleichschritt:** Das Interesse rechnet nur für deinen Verein. Die Fanstimmung zählt im Vergleich nicht.
- **Tests zuerst:** `tests/transfers.js` (neu Fall K19e).

### 23.11.2026: K16e Ehemaliger Kapitän kehrt zurück (Zweig `mitarbeit/popolupo-k16e-exkapitaen`, auf den Korrekturen EN)

- **Neu (K16 §8):** Entscheidungskarte „Ehemaliger Kapitän kehrt zurück“, eine Anlasskarte mit Chance 0,5 je Woche.
  - Auslöser: Ein Ex-Spieler (K32c) mit den meisten Pflichtspielen für deinen Verein, mindestens 60, ist seit höchstens einer Saison vereinsloser Mitarbeiter. In seiner Rolle hast du einen freien Platz.
  - In den Stab holen: Er wird eingestellt wie mit „Einstellen“. Nur wenn das klappt, gibt es Fans +2.
  - Alles Gute wünschen: Fans −1.
  - Danach kommt keine Karte mehr für ihn.
- **Neu am Mitarbeiter:** `exV`, `exVsp` und `gefragt`. Sie werden beim Karriereende in `stabExSpieler` gesetzt, ohne weiteren Zufall.
- **Gleichschritt:** unberührt, Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K16e).

### 23.11.2026: Korrekturen nach Prüfung EN zu den Korrekturen EM und K27e (Zweig `mitarbeit/popolupo-en-korrekturen`, auf K26f)

- Ein lesender Prüf-Agent hat die Korrekturen EM und K27e durchgesehen (Konsistenzprüfung EN). Kein Fehler in der Spiellogik, fünf niedrige Funde.
- **Behoben:**
  - EN1: Leerzeichen im Marketing-Kasten.
  - EN2: Test der stufenlosen Grenze „ausverkauft“.
  - EN3: Fall K27e mit Dortmund statt Union.
  - EN4, schon seit U16: Anlässe der Fanstimmung verblassen bis ±0,5 ganz auf 0. Vorher blieben sie bei −0,4 oder 0,5 hängen. Das ändert die Fanstimmung aller Vereine minimal, ohne Zufall.
  - EN5: Doku in K27 und K20.
- **Tests zuerst:** `tests/marketing.js` (K25f), `tests/fans.js` (K27e, dazu Fall 3 und 10 wie bisher).

### 23.11.2026: K26f Anwohner klagen (Zweig `mitarbeit/popolupo-k26f-anwohner`, auf K15e)

- **Neu (K26 §8):** Entscheidungskarte „Anwohner klagen“, eine Anlasskarte mit Chance 0,1 je Woche, solange Tribüne oder Dach auf die Genehmigung warten.
  - Lärmschutz bezahlen: 150.000 € in der 1. Liga, nach Liga skaliert.
  - Es auf die Klage ankommen lassen: Mit 50 % kommt die Genehmigung 3 Wochen später, Baubeginn und Ende verschieben sich (`S.constr.klage`).
- **Geändert:** `bauTag` und die Anzeige der Baustelle rechnen die Klage mit. Ohne Klage bleibt alles wie bisher.
- **Gleichschritt:** unberührt, nur dein Verein, Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K26f).

### 23.11.2026: K15e Streit nach Kritik (Zweig `mitarbeit/popolupo-k15e-streit`, auf K06e)

- **Neu (K15 §8):** Entscheidungskarte „Streit nach Kritik“, eine Anlasskarte mit Chance 0,6 je Woche.
  - Auslöser: Ein Spieler deines Kaders hat sich in den letzten 7 Tagen im Einzelgespräch nach deiner Kritik mit dir gestritten. Das kommt bei Hitzkopf und Diva vor.
  - Wahl: aussprechen (60 % Stimmung +4, sonst −1), hart bleiben (Stimmung −3, Glaubwürdigkeit +1, Zusammenhalt −1) oder aussitzen (er geht zur Presse, Glaubwürdigkeit −1, Vertrauen −1).
- **Gleichschritt:** unberührt, Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K15e).

### 23.11.2026: K06e Standard-Spezialisten (Zweig `mitarbeit/popolupo-k06e-standards`, auf K27e)

- **Neu (K06 §8):** Info-Karte „Standard-Spezialisten“, die letzte offene Karte aus K06.
  - Auslöser: In der laufenden Halbserie (deine Ligaspiele bis zur Hälfte der Spieltage) mindestens 8 Ligaspiele, mindestens 7 Tore nach Ecken und Freistößen (ohne Elfmeter) und mindestens 40 % aller Ligatore.
  - Wirkung: Ruf +1. Die Gegner stellen sich 28 Tage darauf ein: Tore deines Vereins nach Ecken und Freistoßflanken × 0,95.
  - Einmal je Halbserie. Die Werte sind geschätzt, bitte nach einem Testlauf ansehen: Wie oft trifft eine Mannschaft der Engine nach Standards?
- **Neu im Spielstand:** `S.std` (Zählung je Halbserie) und `S.stdGegen`.
- **Gleichschritt:** unberührt, Karten sind in 5a aus.
- **Tests zuerst:** `tests/karten.js` (neu Fall K06e; der Katalog ist mit `kartenpruefung.pl` geprüft).

### 23.11.2026: K27e Fankultur bei Fans und Vorstand (Zweig `mitarbeit/popolupo-k27e-fankultur-wirkt`, auf den Korrekturen EM)

- **Neu (K27 §5.4c):** Die Fankultur aus K25f ersetzt die Tradition, die die Konzepte vorsahen:
  - Fanstimmung: Der Baustein Entscheidungen wiegt × (1 + Wirkung × 0,5). Bei Union kostet der Verkauf eines Lieblings −12 statt −8, bei Hoffenheim weiter −8. Das gilt für alle Vereine, die Anzeige im Stadion nennt den Faktor.
  - Abwerben (K20 §5.3): Fliegt ein Versuch auf, sinkt das Vertrauen um −3 × (1 + Wirkung), also bis −6 (Freiburg etwa −5,5).
- **Gleichschritt:** unberührt. Die Fanstimmung gilt für beide Welten gleich, das Abwerben gibt es nur ohne Automatik.
- **Tests zuerst:** `tests/fans.js` (neu Fall K27e), `tests/abwerben.js` (Fall 4 rechnet mit der Fankultur).

### 23.11.2026: Korrekturen nach Prüfung EM zu K25f und den Korrekturen EL (Zweig `mitarbeit/popolupo-em-korrekturen`, auf den Korrekturen EL)

- Ein lesender Prüf-Agent hat K25f und die Korrekturen EL durchgesehen (Konsistenzprüfung EM). Die Werte der Fankultur in K25 §5.6 hat er von Hand nachgerechnet, sie stimmen.
- **Behoben:**
  - EM1 (hoch): `tests/marketing.js` hatte einen Syntaxfehler (`w` doppelt), die ganze Datei wäre nicht gelaufen.
  - EM2: Die Untergrenze der Zugkraft bei vollem Stadion steigt jetzt stufenlos von 93 % bis 97 % statt hart bei 97 %. Neue Werte: Freiburg 75, Heidenheim 59, Kiel 56, Osnabrück 46. Die Karte schreibt ab 97 % „ausverkauft“.
  - EM3: Die Schwelle für die Meldung „Kurve“ steht in `REGELN.marketing.fankultur.kurve`.
- **Tests zuerst:** `tests/marketing.js` (Fall 1 und K25f).

### 23.11.2026: Korrekturen nach Prüfung EL zu den Korrekturen EK und EJ (Zweig `mitarbeit/popolupo-el-korrekturen`, auf K25f)

- Ein lesender Prüf-Agent hat die Korrekturen EK und EJ durchgesehen (Konsistenzprüfung EL). Kein Fehler in der Spiellogik, ein mittlerer Fund im Test.
- **Behoben:**
  - EL1: Test K13d unterscheidet EI3 jetzt wirklich (kein Ersatztermin vor einem nahen Ligaspiel) und prüft die Lage aus EI4 (Supercup am Vortag).
  - EL2: K06 §8 nennt die Bedingungen aus EK6 und EK7.
  - EL3: Kommentare zu `S.letzte` und zum Wettskandal. Der Rückfall auf `S.letzt`, der nie griff, ist gestrichen.
  - EL4: neuer Fall EL in `tests/karten.js` (Stil-Automatik, 28-Tage-Grenze), README nennt die Fälle EK und EL.
- **Tests zuerst:** `tests/wettbewerbe.js` (K13d), `tests/karten.js` (EL).

### 23.11.2026: K25f Fankultur statt Gründungsjahr (Zweig `mitarbeit/popolupo-k25f-fankultur`, auf den Korrekturen EJ)

- **Anlass:** Rückmeldung des Nutzers zu K25e und EJ4:
  - Leverkusen ist kein Traditionsverein, aber fest etabliert.
  - Wolfsburg und Hoffenheim füllen ihr Stadion selten.
  - Union, St. Pauli und Kaiserslautern haben eine starke Kultur.
  - Vorschlag: Stadion und Dauerkarten, Jahre in der Bundesliga gegen Verkaufszahlen.
- **Neu (K25 §5.6):** Fankultur 0 bis 100 aus drei Teilen: Stadion (Fans je Platz), Mitglieder je Platz und Zugkraft (Fans gemessen am Ansehen, je im Ligaschnitt). Sie kommt aus den heutigen Werten am Verein und ändert sich im Spiel mit.
  - Beim Trikot wirkt sie stufenlos: bis 50 nicht, ab 80 voll wie bisher beim Traditionsverein.
  - Der Marketing-Kasten zeigt sie an.
  - `tradition:false` fällt weg, ebenso das Gründungsjahr als Maßstab. `gegr` bleibt für Jubiläen.
- **Von Hand nachgerechnet:** Union 80, Leverkusen 79, St. Pauli 77, Kaiserslautern 71, Freiburg 69, Leipzig 38, Wolfsburg 30, Hoffenheim 27.
- **Tests zuerst:** `tests/marketing.js`, Fall K25f statt K25e. Fall 1 rechnet mit der Wirkung bei Freiburg.

### 23.11.2026: Korrekturen nach Prüfung EJ zu K30f, K25e, K13d und dem Doku-Abgleich (Zweig `mitarbeit/popolupo-ej-korrekturen`, auf den Korrekturen EK)

- Ein lesender Prüf-Agent hat K30f, den Doku-Abgleich, K27d, K25e und die Korrekturen EI durchgesehen (Konsistenzprüfung EJ). Ein mittlerer Fund.
- **Behoben:**
  - EJ1: Der Wettskandal sperrt nur noch, ohne Transferliste.
  - EJ2: Nie ein Spieler deines Kaders in der Zweiten.
  - EJ3: K05 Nr. 16 wieder richtig: Das Zuschauen vorher fehlt.
  - EJ4: Hoffenheim und Leverkusen sind keine Traditionsvereine (vorläufig).
  - EJ5: Test K13d prüft den Termin vor dem nächsten Ligaspiel und den Abstand zu Testspielen.
- **Tests zuerst:** `tests/karten.js` (K30f), `tests/marketing.js` (K25e), `tests/wettbewerbe.js` (K13d).

### 23.11.2026: Korrekturen nach Prüfung EK zu K05c bis K06d (Zweig `mitarbeit/popolupo-ek-korrekturen`, auf K06d)

- Ein lesender Prüf-Agent hat K05c, K05d, K06c/K09e und K06d durchgesehen (Konsistenzprüfung EK). Zwei mittlere Funde.
- **Behoben:**
  - EK1: Verletzt Ausgewechselte zählen nicht als früh ausgewechselt.
  - EK2: Die Karten sehen alle Pflichtspiele der letzten 7 Tage (`S.letzte`), auch Pokal und Europapokal unter der Woche.
  - EK3: Der Merker gilt nur für deinen Verein.
  - EK4: In der Verlängerung gilt ein Tor erst ab Minute 118 als spät.
  - EK5: Kein Last-Minute-Drama in Relegation und Europapokal (vorläufig).
  - EK6: Kein Taktik-Coup, wenn der Co-Trainer den Stil wählt.
  - EK7: Positionszähler erst ab der Mindestzeit, nach 28 Tagen neu.
- **Offen:** EK7 Kettenwechsel in `xpo` (Engine), erst nach einem Testlauf.
- **Tests zuerst:** `tests/karten.js` (K05d, K06c/K09e angepasst, neuer Fall EK).

### 23.11.2026: K06d Spieler hadert mit seiner Position (Zweig `mitarbeit/popolupo-k06d-position-hadern`, auf K06c/K09e)

- **Neu (K06 §8):** Nach jedem Pflichtspiel zählt `p.pfal` die Einsätze in Folge auf einer Position mit Eignung unter 80 %. Ab drei Einsätzen kommt die Entscheidungskarte „Spieler hadert mit seiner Position“: erklären oder hart bleiben.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K06d).

### 23.11.2026: K06c Taktik-Coup, K09e Derby-Karten (Zweig `mitarbeit/popolupo-k06c-k09e-coup-derby`, auf K05d)

- **Neu (K06 §8):** „Taktik-Coup“, wenn du als Außenseiter mit dem Stil gewinnst, der den des Gegners schlägt. Ruf +1, Fans +1.
- **Neu (K09 §8):**
  - „Pyrotechnik im Derby“ als Entscheidung, nach einem Derby mit Chance 0,3.
  - „Rudelbildung“, nach einem Derby mit Roter Karte, Geldstrafe.
- Der Merker `S.letzt` hat dafür `gegner`, `derby`, `rot` und `coup`.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K06c/K09e mit dem Baden-Derby Freiburg – Karlsruhe).

### 23.11.2026: K05d Last-Minute-Drama (Zweig `mitarbeit/popolupo-k05d-last-minute`, auf K05c)

- **Neu (K05 §8):** Entschied ein Tor ab Minute 88 dein Pflichtspiel mit einem Tor Unterschied (ohne Elfmeterschießen), kommt eine Meldung mit Wirkung.
  - Beim Sieg: Fans +2, Stimmung im Kader +1.
  - Bei der Niederlage: Stimmung −1.
  - Der Merker `S.letzt` hat dafür `spaet`.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K05d).

### 23.11.2026: K05c Joker sticht, Handschlag verweigert (Zweig `mitarbeit/popolupo-k05c-joker-handschlag`, auf den Korrekturen EI)

- **Neu (K05 §8):** Nach deinem Pflichtspiel merkt sich das Spiel die Joker (eingewechselt, dann getroffen) und die vor der 60. Minute Ausgewechselten (`S.letzt`). Daraus entstehen zwei Anlasskarten bis 7 Tage danach:
  - „Der Joker sticht“: Selbstvertrauen +1, Stimmung +2.
  - „Handschlag verweigert“: nur bei einer Diva. Zur Wahl stehen zurechtweisen, unter vier Augen klären und ignorieren.
- **Engine:** Der Wechsel im Spielbericht trägt jetzt auch `ausId`. Ein Feld mehr, kein Würfel, keine Wirkung auf das Spiel. Spielberichte sind in beiden Welten des Gleichschritts gleich.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K05c), `tests/live.js` (Live und berechnet gleich, sollte unverändert grün sein).

### 23.11.2026: Korrekturen nach Prüfung EI zu K21d, K21e und K13d (Zweig `mitarbeit/popolupo-ei-korrekturen-b`, auf K25e)

- Ein lesender Prüf-Agent hat K07f, K21d, K21e, K13d und die Korrekturen EH durchgesehen (Konsistenzprüfung EI). Ein mittlerer Fund.
- **Behoben:**
  - EI1: Pokal- und Saisonprämien sind einmalig gebucht („Sonderprämien“), nicht mehr in der Finanzprognose.
  - EI2: Zweite Mannschaften bekommen keine Saisonprämie.
  - EI3 und EI4: Der verlegte Termin liegt vor dem nächsten Ligaspiel beider Vereine und hält Abstand zu Testspielen. Die Lage findet das Ligaspiel auch nach einem Pokal- oder Europapokalspiel.
  - EI5: Test K13d strenger.
- **Tests zuerst:** `tests/vertraege.js` (K21d, K21e), `tests/wettbewerbe.js` (K13d), dazu `tests/finanzen.js` (die Prognose soll unverändert sein).

### 23.11.2026: K25e Tradition beim Trikot (Zweig `mitarbeit/popolupo-k25e-tradition`, auf K27d)

- **Neu (K25 §5.3):** Ein Verein mit Gründungsjahr bis 1910 gilt als Traditionsverein. Dort bringt das klassische Trikot Faktor +0,05 und Fans +1 mehr, das mutige wird nur mit 35 % statt 50 % Kult. Gewürfelt wird gleich oft wie vorher, die Werte sind geschätzt.
- **Tests zuerst:** `tests/marketing.js`. Fall 1 rechnet jetzt mit der Tradition, denn Freiburg ist ein Traditionsverein. Neu ist Fall K25e.

### 23.11.2026: K27d Jubiläum (Zweig `mitarbeit/popolupo-k27d-jubilaeum`, auf dem Doku-Abgleich)

- **Neu (K27 §8, K25 §8):** Gründungsjahre der 54 Vereine der drei Profiligen in `daten/vereine.js` (`gegr`).
  - Quelle ist RSSSF. Zwölf Vereine fehlen dort, sie stehen nach Vereinsangabe drin und sind ungeprüft.
  - Bei HSV und Dynamo Dresden gilt die Zählung des Vereins.
- Im Kalenderjahr eines Vielfachen von 25 Jahren kommt die Anlasskarte „Rundes Jubiläum“: Choreo, Retro-Trikot oder kleine Feier.
- **Doku-Abgleich** davor (eigener Commit auf `mitarbeit/popolupo-ei-korrekturen`): veraltete Hinweise „noch nicht gebaut“ in K05, K08, K19 und K32 berichtigt.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K27d).

### 23.11.2026: K30f Skandale (Zweig `mitarbeit/popolupo-k30f-skandale`, auf den Korrekturen EH)

- **Neu (K30 §8.4), Weltereignisse als Info-Karten mit Wirkung:**
  - „Ein Wettpate meldet sich“: Dein Spieler meldet den Anwerbeversuch, Stimmung +3, Fans +1.
  - „Wettskandal“: Ein Spieler eines Computer-Vereins ist 20 Liga- und 3 Pokalspiele gesperrt und steht auf der Transferliste.
  - Beide sind „gelegentlich“, zusammen etwa einmal in zehn Saisons.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K30f). Gleichschritt unverändert, Karten sind dort aus.

### 23.11.2026: Korrekturen nach Prüfung EH zu K30e, K29l und K16d (Zweig `mitarbeit/popolupo-eh-korrekturen`, auf K13d)

- Ein lesender Prüf-Agent hat K29l, K30e, K11f, K16d, K03c und die Korrekturen EG durchgesehen (Konsistenzprüfung EH). Kein mittlerer Fund.
- **Behoben:**
  - EH1: Der Halt der Rückendeckung gilt nur in derselben Saison.
  - EH2: Der Test K29l nimmt ein Ligaspiel ohne eigenes Spiel kurz davor.
  - EH3: Info-Karten mit Wirkung wirken auch über der Info-Grenze, nur ohne Meldung.
  - EH4: Die Warnung des Arztes merkt den absoluten Tag.
- **Tests zuerst:** `tests/karten.js` (K30e, K29l), `tests/medizin.js` (K16d).

### 23.11.2026: K13d Spielverlegung beantragen (Zweig `mitarbeit/popolupo-k13d-spielverlegung`, auf K21e)

- **Neu (K13 §12 Nr. 13, K10 §8):** Neuer Lizenzbereich `verlegung` (A-Lizenz, ohne Automatik). Für dein nächstes Ligaspiel (frühestens morgen, höchstens in 7 Tagen) kannst du eine Verlegung beantragen.
  - Voraussetzung: weniger als 16 Spieler einsatzfähig oder kein Torwart (wie die Regel der DFL aus der Corona-Zeit, vorläufig), einmal je Saison.
  - Den neuen Termin sucht die Liga wie bei den übrigen Verlegungen: drei Tage Abstand zu allen Spielen beider Vereine, kein Montag, vor dem letzten Spieltag.
  - Karte im Büro nur, wenn ein Antrag Aussicht hat.
- **Tests zuerst:** `tests/wettbewerbe.js` (neuer Fall K13d am Ende, eigene Welt), `tests/lizenz.js` (neuer Bereich, die Zahl der Bereiche steigt um eins). Im Browser die Büro-Karte. Gleichschritt unverändert, nur deine Handlung.

### 23.11.2026: K21e Aufstiegs- und Klassenerhaltsprämie (Zweig `mitarbeit/popolupo-k21e-saisonpraemien`, auf K21d)

- **Neu (K21 §4):** Mit Teamprämie „hoch“ zahlt dein Verein zum Saisonende eine Aufstiegsprämie (auch nach der Relegation). Die Klassenerhaltsprämie gibt es nur mit dem Saisonziel Klassenerhalt und nicht beim Abstieg. Gebucht wird vor der Summe der Saisonfinanzen.
- **Tests zuerst:** `tests/vertraege.js` (neuer Fall K21e), dann ein Saisonwechsel (`welt.js` oder `ui-zwei-saisons.js`), weil `seasonEndLauf` geändert ist.

### 23.11.2026: K21d Pokalprämie (Zweig `mitarbeit/popolupo-k21d-pokalpraemie`, auf K07f)

- **Neu (K21 §4):** Mit Teamprämie „hoch“ kostet jede gewonnene Runde im DFB-Pokal Kadergröße × Pokalprämie. Die Prämie je Spieler beträgt 20.000 € in der 1. Liga, 6.000 € in der 2. und 2.000 € in der 3. (geschätzt). Es gibt eine Meldung, die Teamprämie im Kader nennt den Betrag.
- **Tests zuerst:** `tests/vertraege.js` (neuer Fall K21d). Gleichschritt unverändert, „hoch“ setzt nur deine Wahl.

### 23.11.2026: K07f Eigene Trainingsvorlagen (Zweig `mitarbeit/popolupo-k07f-eigene-vorlagen`, auf den Korrekturen EG)

- **Neu (K07 §6):** Im Training gibt es ein Formular „Eigene Vorlage“. Je Tag im Abstand zum Spiel wählst du Einheit und Intensität, wie bei den festen Vorlagen. Höchstens drei eigene Vorlagen, Löschen stellt auf den Co-Trainer zurück.
- Sie gelten nur für deinen Verein. Computer-Vereine und dein früherer Verein planen nach der Automatik, ebenso dein Verein mit Automatik des Bereichs `vorlage`.
- **Tests zuerst:** `tests/training.js` (neuer Fall K07f am Ende). Im Browser bitte einmal die Ansicht Training mit dem neuen Formular (axe, `ui-zugang.js`). Gleichschritt unverändert erwartet, die Automatik nutzt keine eigenen Vorlagen.

### 23.11.2026: Korrekturen nach Prüfung EG zu K14e, K17d und EF (Zweig `mitarbeit/popolupo-eg-korrekturen`, auf K03c)

- Ein lesender Prüf-Agent hat K17d, K09d, K07e/K14d, K14e und die Korrekturen EF durchgesehen (Konsistenzprüfung EG). Kein blockierender Fund, vier kleine.
- **Behoben:**
  - EG1: Die Transferliste der Karte „Grüppchenbildung“ beachtet den Stab. Der Anführer ist nie ausgeliehen und hat keinen vereinbarten Wechsel.
  - EG2: Das Gerücht „Thema“ trifft nur beim Wechsel zum genannten Verein.
  - EG3: Klatsch zählt die Beziehung ohne Grundwert, ein Derby allein schaltet ihn nicht ein.
  - EG4: Test K30c strenger, Dauer von `beziehungen.js` in der README.
- **Tests zuerst:** `tests/karten.js` (K14e, K30c), `tests/geruechte.js` (K17d).

### 22.11.2026: K03c Durchbruch und Altersverlust (Zweig `mitarbeit/popolupo-k03c-entwicklung`, auf K16d)

- **Neu (K03 §8), Info-Karten mit Wirkung und Anlasskarten:** „Durchbruch“ (bis 21 Jahre, mindestens +2 Stärke seit dem Monatseintrag `p.mvl`, der mindestens 21 Tage alt ist; Selbstvertrauen +1) und „Nicht mehr der Schnellste“ (ab 30 Jahren, −2).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K03c).

### 22.11.2026: K16d Arzt widerspricht (Zweig `mitarbeit/popolupo-k16d-arzt-widerspricht`, auf K11f)

- **Neu (K16 §8):** Zeigt die Spanne einer Verletzung mehr als 5 Tage, rät der Mannschaftsarzt vom Fitspritzen ab. Der erste Klick zeigt die Warnung mit dem Risiko, erst ein zweiter Klick am selben Tag spritzt. Der Knopf trägt dann „Arzt rät ab“.
- **Tests zuerst:** `tests/medizin.js` (neuer Fall K16d am Ende, eigene Welt). Nur deine Handlung, der Gleichschritt bleibt.

### 22.11.2026: K11f Turniersieg (Zweig `mitarbeit/popolupo-k11f-turniersieg`, auf K30e)

- **Neu (K11 §8):** Meldung „Turniersieg“ nach dem gewonnenen Sommerturnier (bis 7 Tage nach dem Finale, Chance 1). Das Selbstvertrauen des ganzen Kaders steigt um 1 (neue Wirkung `svAlle`).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K11f).

### 22.11.2026: K30e Info-Karten mit Wirkung (Zweig `mitarbeit/popolupo-k30e-info-wirkung`, auf K29l)

- **Neu (K30 §5.6):** Info-Karten können Wirkungen tragen, sie gelten beim Erscheinen.
  - „Rückendeckung vom Vorstand“ hält jetzt das Vertrauen 30 Tage auf dem Wert des Tages (K28 §8).
  - Neu sind „Dorfverein im Ausnahmezustand“ (Fans +1) und „Blamage gegen Amateure“ (Vertrauen −1, Fans −1) nach Testspielen (K11 §8).
  - `{verein}` nennt jetzt auch Amateurvereine.
- **Tests zuerst:** `tests/karten.js` (Fall 1 prüft die Wirkungen der Info-Karten, neuer Fall K30e, seit EH auch still über der Info-Grenze), `tests/vorstand.js` (soll unverändert grün bleiben, ohne Karte gibt es keinen Halt).

### 22.11.2026: K29l Presse-Karten (Zweig `mitarbeit/popolupo-k29l-presse-karten`, auf den Korrekturen EF)

- **Neu (K29 §8), Anlasskarten:**
  - „Dein Spruch geht viral“ nach einem Eintrag in der Sprüche-Chronik: T-Shirt (Fanartikel +10 %) oder nicht.
  - „Der Rivale antwortet“ vor dem Spiel gegen einen Gegner mit offener Kampfansage: nachlegen, zurückrudern (neue Wirkung `zurueckrudern`, danach weder Kult noch Häme) oder schweigen.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K29l).

### 22.11.2026: Korrekturen nach Prüfung EF zu K30c, K10e und EE (Zweig `mitarbeit/popolupo-ef-korrekturen`, auf K14e)

- Ein lesender Prüf-Agent hat K30c, die Korrekturen EE, K30d und K10e durchgesehen (Konsistenzprüfung EF). Zwei mittlere Funde, kein blockierender.
- **Behoben:**
  - EF1: Das Gegenangebot liegt nie über der Forderung (`kaufRunde`), ein Nachlass allein bringt kein Verhandlungsgerücht.
  - EF2: Der Hygieneplan hält auch nach neuen Kranken.
  - EF3: Der Nachlass senkt auch eine vereinbarte Ablöse.
  - EF4: Der lachende Dritte gilt nicht beim Vorvertrag, der Merker fällt beim Saisonwechsel weg.
  - EF5 und EF6: Tests.
- **Tests zuerst:** `tests/karten.js` (K30c, K10e, K22c), `tests/transfers.js` (Verhandlung, wegen `kaufRunde`), `tests/geruechte.js`, `tests/medizin.js`. Gleichschritt: `kaufRunde` ist nur dein Kauf, `krankFaktor` ohne Hygieneplan wie vorher.

### 22.11.2026: K14e Grüppchenbildung (Zweig `mitarbeit/popolupo-k14e-grueppchen`, auf K07e)

- **Neu (K14 §8):** Karte „Grüppchenbildung“, wenn es in deinem Kader ein Grüppchen gibt (K14 §5: mindestens drei Freunde, Stimmung im Schnitt unter 35). Zur Wahl stehen:
  - eine Aussprache mit der Gruppe,
  - ein Teamevent,
  - den Anführer auf die Transferliste setzen.
- **Neue Wirkungen:** `gruppeStimmung` (alle im Grüppchen) und `transferliste` (wie von Hand, Forderung zum Marktwert, nur mit freien Transfers).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K14e).

### 22.11.2026: K07e Rangelei im Training, K14d Partynacht (Zweig `mitarbeit/popolupo-k07e-rangelei-partynacht`, auf K09d)

- **Neu (K07 §8):** Karte „Rangelei im Training“, wenn ein Hitzkopf einen Rivalen im Kader hat. Zur Wahl stehen Geldstrafe, Aussprache (mit 50 % Zusammenhalt +2, sonst −1) und laufen lassen.
- **Neu (K14 §8):** „Partynacht“ als Folgekarte (K30c) nach „Feiern lassen“ bei der Kabinenparty, ein bis zwei Tage später, wenn ein Partylöwe im Kader ist.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K07e/K14d, Katalog mit zwei Folgekarten).

### 22.11.2026: K09d Derby-Faktor und Brisanz (Zweig `mitarbeit/popolupo-k09d-derby-brisanz`, auf K17d)

- **Neu (K09 §5.1, K17 §5.2):** In Derbys und in Spielen zweier Vereine, deren Beziehung unter −50 liegt, gibt es nach Fouls 1,3-mal so viele Karten. Testspiele zählen nicht. Kein neuer Würfel, nur eine höhere Schwelle in der Engine.
- **Noch offen:** Derbys als „wichtige Spiele“ (K04 §5.5). Das würde die Spielstärke ändern, darum erst nach einem Testlauf.
- **Tests zuerst:** `tests/beziehungen.js` (neuer Fall 11), dann `tests/disziplin.js` (Kartenhäufigkeit, erwartet minimal höher, etwa +1 %). Gleichschritt: Derbys gibt es in beiden Welten gleich, die Beziehung Verein–Verein erreicht in 150 Tagen kaum −50. 5a sollte gleich bleiben.

### 22.11.2026: K17d Klatsch und Tratsch (Zweig `mitarbeit/popolupo-k17d-klatsch`, auf K10e)

- **Neu (K17 §5.2, §5.3):** Liegt deine Beziehung zu einem Verein unter −30, kommen Gerüchte über deinen Verein doppelt so oft. Dazu gibt es die neue Art „{spieler} soll bei {klub} ein Thema sein“: Der Spieler fühlt sich begehrt (+3, 30 %) oder wird unruhig (−3).
- **Tests zuerst:** `tests/geruechte.js` (neuer Fall K17d, die übrigen sollen unverändert grün bleiben). Gerüchte sind im Gleichschritt abgeschaltet.

### 22.11.2026: K10e Medizin-Karten (Zweig `mitarbeit/popolupo-k10e-medizin-karten`, auf K30d)

- **Neu (K10 §8), beide als Anlasskarten:**
  - „Grippewelle“ ab drei Kranken. Der Hygieneplan beendet die Ansteckung, zwei Wochen lang erkranken nur halb so viele.
  - „Lange Reha“ bei Verletzungen ab 60 Tagen. Der Spezialist halbiert das Rückfallrisiko nach der Rückkehr, gezahlt wird nur, solange der Spieler verletzt ist.
- **Geändert in `js/medizin.js`:** Zwei Faktoren, die ohne die Karten 1 sind (`t.hygBis`, `p.vl.rfF`). Gleich viele Würfel wie vorher.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K10e), `tests/medizin.js` (soll unverändert grün bleiben). Gleichschritt unverändert erwartet.

### 22.11.2026: K30d Anlasskarten (Zweig `mitarbeit/popolupo-k30d-anlasskarten`, auf den Korrekturen EE)

- **Neu (K30 §5.5 Nr. 3):** Eine Karte kann statt der Seltenheitsstufe eine eigene `chance` je Woche tragen, in der ihr Anlass besteht. Damit ist die offene Frage K37 §12 Nr. 21 vorläufig entschieden (in `_offene-entscheidungen.md` zur Bestätigung).
- **Gesetzt:** Fanmarsch 0,15, Reisechaos 0,1, Pyrotechnik 0,1, Wunder 1. Gleich viele Würfel je Woche wie vorher.
- **Tests zuerst:** `tests/karten.js` (Fall 1 prüft `chance`, neuer Fall K30d). Gleichschritt unverändert erwartet (keine Karten in 5a).

### 22.11.2026: Korrekturen nach Prüfung EE zu K17b, K22c, K21c, K13c und ED (Zweig `mitarbeit/popolupo-ee-korrekturen`, auf K30c)

- Ein lesender Prüf-Agent hat K13c, K29k, K17b, K22c, K03b und die Korrekturen ED durchgesehen (Konsistenzprüfung EE). Zwei mittlere Funde, kein blockierender.
- **Behoben:**
  - EE1: „Hilfe in der Not“ holt nur mit freigeschalteten Leihen.
  - EE2: Der Auslöser bietet nur Spieler an, die die Leihe zuließe (`ausleihenGrund`), und der Verleiher behält genug Spieler. Neu im Katalog ist `dann`, Folgewirkungen nur bei Erfolg.
  - EE3: Sperre je Mitarbeiter ohne Verein.
  - EE4: Pokal-Los des Jahres nicht in Runde 1 und einmal je Saison.
  - EE5: „Berater droht“ nur unter dem Marktgehalt, Bonus nur mit Erhöhung.
  - EE6: Provision, Beziehung nur mit Zahlung.
- **Tests zuerst:** `tests/karten.js` (Fall 1 mit `dann`, K17b, K21c, K22c), `tests/wettbewerbe.js` (K13c am Ende), `tests/leihe.js` (wegen `ausleihenGrund`, gleiche Prüfungen wie vorher).

### 22.11.2026: K30c Ketten und „Der lachende Dritte“ (Zweig `mitarbeit/popolupo-k30c-ketten`, auf den Korrekturen ED)

- **Neu (K30 §3.1, §8.3, K30 §5.6):** Ereigniskarten können Folgekarten anstoßen. Eine Option mit `kette:{karte, tage}` legt die Folgekarte nach einigen Tagen. Sie kommt täglich über `kartenKette`, wenn ihr Auslöser die Beteiligten noch bestätigt, sonst verfällt sie still.
- **Erste Kette „Der lachende Dritte“ (K17 §5.4):**
  - Karte 1: Zwei Computer-Vereine könnten um einen Spieler der Transferliste bieten, du kennst seinen Berater. Treffen, offiziell melden oder heraushalten.
  - Karte 2 nach dem Treffen: schnell bieten oder die Vereine gegeneinander ausspielen (Nachlass 10 % oder Ärger).
  - Kaufst du ihn, sinkt die Beziehung zwischen den beiden Vereinen um 10, deine zu ihnen um 2, nach erfolgreichem Ausspielen gar nicht.
- **Umbau:** Die Mitbieter im Bieterwettstreit (K20c) sind als `mitbieter` herausgelöst, mit denselben Bedingungen.
- **Prüfskript:** `kartenpruefung.pl` und `tests/karten.js` Fall 1 prüfen die Folgekarten. `kartenpruefung.pl` erkennt Fehler, die ich in einer Kopie eingebaut habe.
- **Tests zuerst:** `tests/karten.js` (Fall 1 und neuer Fall K30c), `tests/transfers.js` (K20c, wegen `mitbieter`). Gleichschritt (`lizenz.js` 5a) unverändert erwartet, denn ohne `kartenWoche` gibt es keine Ketten.

### 22.11.2026: Korrekturen nach Prüfung ED zu K16c, K27c, K21c, K26e, K12c und EC (Zweig `mitarbeit/popolupo-ed-korrekturen`, auf K03b)

- Ein lesender Prüf-Agent hat K16c, K27c, K21c, K13b, K26e, K12c und die Korrekturen EC durchgesehen (Konsistenzprüfung ED). Zwei mittlere Funde, kein blockierender.
- **Behoben:** ED1 Preis höchstens auf den Richtpreis; ED2 Test prüft die Konter-Markierung in `kiStil`; ED3 Sperre je Mitarbeiter; ED4 Pflichtrolle, Ablöse und Gehaltsrahmen beim Mitarbeiter; ED5 „Übergewicht“ nur für die im Leistungstest Auffälligen (`S.lt`); ED6 Provision und Zuschuss bei später Entscheidung; ED7 strengere Tests.
- **Tests zuerst:** `tests/karten.js` (K12c, K21c), `tests/taktik.js` (K06b), `tests/scouting.js` (K18d, K18e).

### 22.11.2026: K03b Formkarten (Zweig `mitarbeit/popolupo-k03b-formkarten`, auf dem Testvorschlag)

- **Neu (K03 §8):** Karte „Formkrise“ (Form bis 4; Gespräch, Pause oder durchziehen, neue Wirkung `selbstvertrauen`) und Meldung „Formhoch“ (Form ab 16).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K03b und Katalog).

### 22.11.2026: K22c Berater droht mit Wechsel (Zweig `mitarbeit/popolupo-k22c-berater-droht`, auf K17b)

- **Neu (K21 §8, K22 §8):** Karte für einen Spieler im letzten Vertragsjahr mit gierigem Berater: nachgeben (Gehalt aufs Marktgehalt im Gehaltsrahmen) oder standhaft bleiben (Beziehung zum Berater −10).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K22c und Katalog).

### 22.11.2026: K17b Hilfe in der Not (Zweig `mitarbeit/popolupo-k17b-hilfe-in-not`, auf K29k)

- **Neu (K17 §8):** Bei mindestens fünf Verletzten im offenen Transferfenster bietet ein Verein mit Beziehung über 40 einen Spieler zur Leihe an. Annehmen läuft über die normale Leihe mit allen Prüfungen (neue Kartenwirkung `leihe`), Beziehung +5.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K17b und Katalog).

### 22.11.2026: K29k Presse-Karten (Zweig `mitarbeit/popolupo-k29k-presse-karten`, auf K13c)

- **Neu (K29 §8, K17 §8):** Karten „Wer war das Leck?“ (Medienklima unter 45) und „Fehde in der Presse“ (Verein deiner Liga mit Beziehung unter −50).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K29k und Katalog). Der Katalog ist ab jetzt auch mit `kartenpruefung.pl` (Perl) geprüft: 35 Karten, keine Funde.

### 22.11.2026: K13c Pokalmeldungen (Zweig `mitarbeit/popolupo-k13c-pokal-meldungen`, auf den Korrekturen EC)

- **Neu (K13 §8):** Meldung „Pokalsensation“, wenn ein Erstligist (nicht dein Verein) gegen einen Amateurverein oder Drittligisten ausscheidet, und „Pokal-Los des Jahres“ bei der Auslosung (Spitzenverein gegen Amateure). Ohne Würfel.
- **Tests zuerst:** `tests/wettbewerbe.js` (neuer Fall K13c am Ende, eigene Welt).

### 22.11.2026: Korrekturen nach Prüfung EC zu K06b, K18d, K18e, K07d und EB (Zweig `mitarbeit/popolupo-ec-korrekturen`, auf K12c)

- Ein lesender Prüf-Agent hat K06b, K18d, K18e, K07d, K29j und die Korrekturen EB durchgesehen (Konsistenzprüfung EC). Nur kleine Funde.
- **Behoben:** EC1 „Durchschaut“ nur nach einem echten Konter (`kiStil` markiert ihn, `konter` im Spielergebnis, ohne Würfel); EC2 Aufschlag nur beim Verein von damals; EC3 „Scout lag daneben“ nur mit Scout; EC4 „Lernplatz frei“ nur, wenn jemand etwas lernen kann; EC5 „unverkäuflich“ aus der Abwerbe-Karte bricht ein Wechselversprechen wie sonst auch.
- **Tests zuerst:** `tests/taktik.js` (K06b mit Markierung), `tests/scouting.js` (K18d, K18e), `tests/erinnerungen.js` (K07d), `tests/abwerben.js`.

### 22.11.2026: K12c Sommerkarten (Zweig `mitarbeit/popolupo-k12c-sommerkarten`, auf K26e)

- **Neu (K12a §8):** Karten „Übergewicht nach dem Urlaub“ (bis 14 Tage nach dem Leistungstest; Geldstrafe, Sonderschichten mit neuer Wirkung `sonderschicht`, ignorieren) und „Urlaubsfoto in der Zeitung“ (im Urlaub, Partylöwe; zur Rede stellen oder durchgehen lassen).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K12c und Katalog).

### 22.11.2026: K26e Stadt bietet Zuschuss (Zweig `mitarbeit/popolupo-k26e-stadt-zuschuss`, auf K13b)

- **Neu (K26 §8):** Große Entscheidungskarte bei einem Bauprojekt ab 5 Mio. €: Die Stadt zahlt 15 % der Baukosten, dafür sinkt dein Ticketpreis auf den Richtpreis. Einmal je Projekt.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K26e und Katalog).

### 22.11.2026: K13b Supercup-Prämie (Zweig `mitarbeit/popolupo-k13b-supercup-praemie`, auf K21c)

- **Neu (K13 §12 Nr. 12):** Der Supercup bringt dem Sieger 3 Mio. € und dem Verlierer 2 Mio. € (Franz-Beckenbauer-Supercup 2025, nach Medienberichten), Computer-Vereinen aufs Konto, deinem Verein als Buchung „Supercup“.
- **Tests zuerst:** `tests/wettbewerbe.js` (neuer Fall K13b am Ende, eigene Welt).

### 22.11.2026: K21c Vertragskarten (Zweig `mitarbeit/popolupo-k21c-vertragskarten`, auf K27c)

- **Neu (K21 §8, K22 §8):** Karten „Gehaltsneid“ (Gehalt deutlich unter dem Marktgehalt und Stimmung gesunken; anpassen im Gehaltsrahmen, erklären, ignorieren) und „Provisionsstreit“ (Neuzugang mit Berater; zahlen oder nicht, mit Wirkung auf die Beziehung zum Berater).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K21c und Katalog).

### 22.11.2026: K27c Fan-Karten (Zweig `mitarbeit/popolupo-k27c-fan-karten`, auf K16c)

- **Neu (K27 §8):** Karten „Protest gegen Ticketpreise“ (Preis weit über dem Richtpreis bei schlechter Fanstimmung; senken setzt den Richtpreis) und „Pfiffe gegen den eigenen Spieler“ (Spieler mit offiziellem Wechselwunsch; in Schutz nehmen oder schweigen).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K27c und Katalog).

### 22.11.2026: K16c Mitarbeiter abgeworben (Zweig `mitarbeit/popolupo-k16c-stab-abgeworben`, auf den Korrekturen EB)

- **Neu (K16 §8):** Karte „Mitarbeiter abgeworben“: Ein Verein mit mehr Ansehen und freiem Platz will einen guten Mitarbeiter deines Stabs. Ziehen lassen (Ablöse ein Jahresgehalt) oder mit 20 % mehr Gehalt halten (Voreinstellung). Neuer Platzhalter `{mitarbeiter}`.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K16c, Katalog mit neuem Platzhalter).

### 22.11.2026: Korrekturen nach Prüfung EB zu K20e und K08c (Zweig `mitarbeit/popolupo-eb-korrekturen`, auf K29j)

- Ein lesender Prüf-Agent hat K07c, K20e, K08b, K08c und die Korrekturen EA durchgesehen (Konsistenzprüfung EB). Zwei mittlere Funde, kein blockierender.
- **Behoben:**
  - EB1 bis EB4 (Abwerben durch Computer-Vereine): kein Gesprächswunsch unter der Automatik der Gespräche, nur Spieler bis Stufe 1, „unverkäuflich“ ohne Nebenwirkungen, Halt „Frist“ und keine zweite Karte.
  - EB5, EB6 (Talent gelockt): Kaderdeckel deines Vereins (36), beim neuen Verein `seit` und `abl`, Prüfung auf `aktiv`.
  - EB8: Eine fremde alte Klausel verhindert deine Weiterverkaufsbeteiligung nicht mehr.
- Dazu: Der Vorschlag für den nächsten Testlauf oben nennt jetzt alle neuen Testfälle des Tages.
- **Tests zuerst:** `tests/abwerben.js` (K20e und neu EB1), `tests/karten.js` (K08c), `tests/transfers.js` (K19d).

### 22.11.2026: K29j Trotz Maulkorb (Zweig `mitarbeit/popolupo-k29j-maulkorb-bruch`, auf K07d)

- **Neu (K29 §6):** Steht ein Maulkorb, redet montags mit 15 % ein unzufriedener, mitteilsamer Spieler doch. Folgen wie ein schlechtes Interview, deine Glaubwürdigkeit sinkt um 2. Eigener Strom, nicht unter der Automatik.
- **Tests zuerst:** `tests/presse.js` (neuer Fall K29j, K29i sollte unverändert bleiben).

### 22.11.2026: K07d Erinnerung „Lernplatz frei“ (Zweig `mitarbeit/popolupo-k07d-lernplatz`, auf K18e)

- **Neu (K07 §8):** Vor „Tag beenden“ erinnert das Spiel höchstens einmal je Woche, wenn ein Platz im Einzeltraining frei ist und du Lernziele selbst vergibst. Abschaltbar.
- **Tests zuerst:** `tests/erinnerungen.js` (neuer Fall K07d).

### 22.11.2026: K18e Scout liegt daneben (Zweig `mitarbeit/popolupo-k18e-scout-daneben`, auf K18d)

- **Neu (K18 §8):** Beim Kauf merkt sich das Spiel deine Einschätzung. Ist der Spieler bei dir und war er mindestens 5 schwächer als die Mitte der Einschätzung, kommt am nächsten Montag „Scout lag daneben“.
- **Tests zuerst:** `tests/scouting.js` (neuer Fall K18e).

### 22.11.2026: K18d Konkurrenz am Tisch (Zweig `mitarbeit/popolupo-k18d-konkurrenz-tisch`, auf K06b)

- **Neu (K18 §8):** Nach einem Scoutbericht hat mit 25 % ein deutscher Verein mit Bedarf den Spieler ebenfalls beobachtet. Meldung, und der Verein des Spielers verlangt 60 Tage lang 5 % mehr von dir. Fest aus dem Seed, ohne Würfel.
- **Tests zuerst:** `tests/scouting.js` (neuer Fall K18d).

### 22.11.2026: K06b „Der Gegner hat dich durchschaut“ (Zweig `mitarbeit/popolupo-k06b-durchschaut`, auf den Korrekturen EA)

- **Neu (K06 §8):** Verlierst du ein Ligaspiel mit deinem Lieblingsstil gegen den Stil, der ihn schlägt, kommt eine Meldung. Nur wenn du den Stil selbst wählst, ohne Würfel.
- **Tests zuerst:** `tests/taktik.js` (neuer Fall K06b am Ende, eigene Welt).

### 22.11.2026: Korrekturen nach Prüfung EA zu K09c, K19d und K21b (Zweig `mitarbeit/popolupo-ea-korrekturen`, auf K08c)

- Ein lesender Prüf-Agent hat K09c, K19d, K21b und die Korrekturen DZ durchgesehen (Konsistenzprüfung EA). Drei mittlere Funde, kein blockierender.
- **Behoben:**
  - EA1 bis EA3 (Vereinsstrafe): Meldung und Halt „Frist“, mehrere Karten zugleich, nur für Rote Karten bei deinem Verein.
  - EA4, EA5 (Weiterverkaufsbeteiligung): Nur der Käufer, der sie zugesagt hat, zahlt; jeder andere Wechsel und der Rückkauf beenden sie ohne Zahlung. Gilt auch für das gelockte Talent aus K08c.
  - EA6, EA7 (Teamprämie): Buchung „Prämien“ (in der Finanzprognose), Text nach Jobwechsel, Wirkung nur in der Saison.
- **Tests zuerst:** `tests/disziplin.js` (K09c und neu EA1 bis EA3), `tests/transfers.js` (K19d mit fremdem Verkauf und Rückkauf), `tests/vertraege.js` (K21b).

### 22.11.2026: K08c Großer Verein lockt dein Talent (Zweig `mitarbeit/popolupo-k08c-talent-gelockt`, auf K08b)

- **Neu (K08 §8):** Karte für ein Talent ab 17 aus deiner Jugend, das ein Verein mit deutlich mehr Ansehen will. Profivertrag holt ihn in den Kader, ziehen lassen schickt ihn wirklich zu diesem Verein, mit Ausbildungsentschädigung und 15 % Weiterverkaufsbeteiligung.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K08c und Katalog).

### 22.11.2026: K08b Talent zum Probetraining (Zweig `mitarbeit/popolupo-k08b-probetraining`, auf K20e)

- **Neu (K08 §8):** Karte „Talent zum Probetraining“. Einladen kostet 5.000 € (3. Liga, nach Liga mehr), mit 60 % kommt ein 16-Jähriger mit Talent des Jahrgangs + 6 in deinen Jugendkader (neue Kartenwirkung `talent`).
- **Tests zuerst:** `tests/karten.js` (neuer Fall K08b und Katalog).

### 22.11.2026: K20e Computer-Vereine werben ab (Zweig `mitarbeit/popolupo-k20e-ki-abwerben`, auf K07c)

- **Neu (K20 §7):** Montags mit 4 % macht ein Verein mit Bedarf einen deiner Leistungsträger unruhig (Wechselwunsch eine Stufe höher). Mit 50 % fliegt es auf, dann entscheidest du im Büro: zur Rede stellen, öffentlich machen oder unverkäuflich. Nur, wenn du die Transfers selbst führst, eigener Strom.
- **Tests zuerst:** `tests/abwerben.js` (neuer Fall K20e), `tests/lizenz.js` wie bisher.

### 22.11.2026: K07c Trainingskarten (Zweig `mitarbeit/popolupo-k07c-trainingskarten`, auf den Korrekturen DZ)

- **Neu (K07 §8):** Karte „Spieler bittet um Pause“ (müder, professioneller Spieler; neue Wirkung `pause`: Frische +15, Spielpraxis −5) und Meldung „Verletzungsserie“ (drei Trainingsverletzungen in 14 Tagen). Die Rangelei gibt es schon in der Kabine.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K07c, Fall 1 prüft die neue Wirkung im Katalog).

### 22.11.2026: Korrekturen nach Prüfung DZ zu K11d, K10b, K10c und K10d (Zweig `mitarbeit/popolupo-dz-korrekturen`, auf K21b)

- Ein lesender Prüf-Agent hat K11d, K10b, K10c, K10d und die Korrekturen DY durchgesehen (Konsistenzprüfung DZ). Ein mittlerer Fund, kein blockierender.
- **Behoben:**
  - DZ1 (mittel): Die Erinnerung „spielfreie Woche“ kam am letzten Spieltag. Jetzt nur, wenn danach noch ein Pflichtspiel kommt.
  - DZ2, DZ3: Zweite Meinung mit richtigem Text am letzten Tag und wahrer Dauer aus dem Zähler.
  - DZ4: Die Fehldiagnose überlappt die erste Einschätzung.
  - DZ5: Saisonbilanz hält die Ausfalltage beim Saisonende fest.
  - DZ6: Die zweite Meinung zählt als Gelegenheit für die Lizenzaufgabe.
- **Tests zuerst:** `tests/erinnerungen.js` (K11d mit letztem Spieltag), `tests/medizin.js` (K10b, K10c).

### 22.11.2026: K21b Teamprämie (Zweig `mitarbeit/popolupo-k21b-teampraemie`, auf K19d mit der Doku-Berichtigung zu K12a und K28)

- **Neu (K21 §3.2):** In der Kabine wählst du bis zum ersten Ligaspiel die Teamprämie „normal“ oder „hoch“ (ab A-Lizenz). Hoch kostet je Ligasieg 15.000/4.000/1.000 € je Spieler und hebt den Baustein Erfolg der Stimmung um 2. Ohne Wahl „normal“ ohne Wirkung, wie bei Automatik und Computer-Vereinen.
- **Tests zuerst:** `tests/vertraege.js` (neuer Fall K21b), dazu `tests/kabine.js` und `tests/lizenz.js` wie bisher (der Baustein ändert sich ohne Wahl nicht).

### 22.11.2026: K19d Weiterverkaufsbeteiligung (Zweig `mitarbeit/popolupo-k19d-weiterverkauf`, auf K09c)

- **Neu (K19 §5.2):** Bei einem Angebot eines deutschen Vereins gibt es neben „Annehmen“ den Knopf „Mit 15 % Weiterverkauf“. Der Käufer zahlt 3 % weniger. Verkauft er den Spieler später mit Ablöse weiter (auch ins Ausland), bekommt dein Verein 15 % davon, einmal.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K19d).

### 22.11.2026: K09c Vereinsstrafe (Zweig `mitarbeit/popolupo-k09c-vereinsstrafe`, auf K10d)

- **Neu (K09 §5.2, K14 §6):** Nach einem Urteil gegen deinen Spieler fragt eine Karte im Büro, ob er eine interne Geldstrafe zahlt (je Spiel Sperre 20.000/8.000/3.000 € nach Liga, Antwort binnen 3 Tagen). Verhängen: Geld, Stimmung −6, Glaubwürdigkeit +2. Verzichten: Stimmung +3, Glaubwürdigkeit −1. Nicht unter der Automatik.
- **Tests zuerst:** `tests/disziplin.js` (neuer Fall K09c, eigene Welt).

### 22.11.2026: Korrekturen nach Prüfung DY zu K34d, K31c, K30b und K36c (Zweig `mitarbeit/popolupo-k10d-ausfall-bilanz`, zweiter Commit)

- Ein lesender Prüf-Agent hat K34d, K31c, K30b, K36c und die Korrekturen DX durchgesehen (Konsistenzprüfung DY). Er fand keinen blockierenden und keinen mittleren Fehler.
- **Behoben:**
  - DY1 bis DY4 (Stab-Meldungen): `try`/`finally` im Tageslauf, Sammeln auch beim Saisonwechsel, rote Farbe bleibt, besserer Test.
  - DY5: Jeder neue Rekordtransfer wird gemeldet.
  - DY6: kein „Konkurrent rüstet auf“ mit deinem eigenen Spieler.
  - DY7, DY8: Test K30b kann scheitern, Entscheidungskarten ohne Halt fallen nie weg.
  - DY9: Text der Gegnerbeobachtung nach der Regel.
- **Tests zuerst:** `tests/lizenz.js` (K36c), `tests/karten.js` (K30b und Fall 7), `tests/statistik.js` (K34d), `tests/transfers.js` (K31c).

### 22.11.2026: K10d Ausfalltage in der Saisonbilanz (Zweig `mitarbeit/popolupo-k10d-ausfall-bilanz`, auf K10c)

- **Neu (K10 §12 Nr. 15):** Die Saisonbilanz nennt Verletzungen und Ausfalltage deines Vereins mit dem Ligaschnitt.
- **Tests zuerst:** `tests/medizin.js` (neuer Fall K10d).

### 22.11.2026: K10c Zweite Meinung (Zweig `mitarbeit/popolupo-k10c-zweite-meinung`, auf K10b)

- **Neu (K10 §5):** In der Verletztenliste gibt es nach der Diagnose den Knopf „Zweite Meinung“ (einmal je Verletzung, 15.000/8.000/4.000 € je Liga). Er deckt eine Fehldiagnose auf, mit 20 % verkürzt eine andere Behandlung den Rest der Pause um 15 %, mit 5 % wird sie länger, sonst wird die Spanne enger. Eigener Strom, nur auf deinen Klick.
- **Tests zuerst:** `tests/medizin.js` (neuer Fall K10c).

### 22.11.2026: K10b Fehldiagnose (Zweig `mitarbeit/popolupo-k10b-fehldiagnose`, auf K11d)

- **Neu (K10 §12 Nr. 9):** Bei deinem Verein ist die genaue Diagnose ab 10 Tagen Ausfall manchmal zu optimistisch (ohne guten Arzt öfter). Fehlt der Spieler am Ende der angezeigten Spanne noch, kommt „Rückschlag“ mit der richtigen Spanne. Nur Anzeige, fest aus dem Seed, ohne Würfel aus den Strömen.
- **Tests zuerst:** `tests/medizin.js` (neuer Fall K10b, Fall 8 „ehrliche Spanne“ sollte unverändert über 85 % liegen).

### 22.11.2026: K11d Erinnerung „spielfreie Woche ohne Testspiel“ (Zweig `mitarbeit/popolupo-k11d-spielfrei-erinnerung`, auf K36c)

- **Neu (K01 H9, K11 §3):** In der Saison erinnert das Spiel vor „Tag beenden“, wenn in den sieben Tagen ab dem frühesten Testspieltag kein Pflichtspiel und kein Testspiel liegt, aber eines möglich wäre. Nicht unter der Automatik, nicht im Urlaub, höchstens einmal je Woche, im Menü abschaltbar.
- **Tests zuerst:** `tests/erinnerungen.js` (neuer Fall K11d).

### 22.11.2026: Korrekturen nach Prüfung DX zu U19e, K31b und DW (Zweig `mitarbeit/popolupo-k36c-stabbericht`, zweiter Commit)

- Ein lesender Prüf-Agent hat U19e, K31b und die Korrekturen DW durchgesehen (Konsistenzprüfung DX). Er fand keinen blockierenden und keinen mittleren Fehler.
- **Behoben:**
  - DX1: Nach einem Jobwechsel sind alle Testspiele des alten Vereins weg, Tag 2 eines neuen Turniers bleibt reserviert.
  - DX2: Das Fenster der Spielvorbereitung steht als `RTA.vorbereitungTage` in den Regeln, Engine und Gegnerbeobachtung nutzen denselben Helfer.
  - DX3, DX4: Tests K11b und neu DW5 in `tests/vorstand.js`.
  - DX5, DX6: Texte (Häufigkeit der Europapokal-Karten je Karte, Hinweis unter „Bedarf anderer Vereine“).
- **Tests zuerst:** `tests/testspiele.js`, `tests/vorstand.js` (DW5), `tests/scouting.js`, dazu `tests/taktik.js` wie bisher (die Engine rechnet gleich).

### 22.11.2026: K36c Meldungen des Stabs gesammelt (Zweig `mitarbeit/popolupo-k36c-stabbericht`, auf K30b)

- **Neu (K36 §8, Nr. 27):** Meldungen des Stabs aus einem Tageslauf kommen gesammelt. Eine bleibt eine eigene Zeile, mehrere werden eine Zeile „Der Stab meldet n Entscheidungen: …“. Vorläufig je Tageslauf statt je Woche, damit nichts zu spät kommt. Außerhalb der Tagesläufe kommt sie sofort wie bisher.
- **Tests zuerst:** `tests/lizenz.js` (neuer Fall K36c am Ende, die übrigen Fälle sollten unverändert bleiben, besonders der Sponsor in Fall 3).

### 22.11.2026: K30b Meldungsdichte (Zweig `mitarbeit/popolupo-k30b-meldungsdichte`, auf K34d)

- **Neu (K30 §5.1, K35a):** Im Menü stellst du ein, wie oft Ereigniskarten dich anhalten: wenig (eine Entscheidung je zwei Wochen, 3 Infos), normal (wie bisher), viel (zwei je Woche, 8 Infos). Die Karten kommen gleich oft, den Rest entscheidet der Co-Trainer.
- **Tests zuerst:** `tests/karten.js` (neuer Fall K30b, dazu Fall 5 und 7 wie bisher).

### 22.11.2026: K31c „Konkurrent rüstet auf“ (Zweig `mitarbeit/popolupo-k34d-rekordtransfer`, zweiter Commit)

- **Neu (K31 §8):** Holt ein Verein deiner Liga einen Star (Sternejagd), steht das als Meldung da. Nur eine Meldung, damit der Gleichschritt hält.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K31c).

### 22.11.2026: K34d Rekordtransfer mit echtem Startwert (Zweig `mitarbeit/popolupo-k34d-rekordtransfer`, auf U19e)

- **Neu (K34 §5.6):** Der Rekordtransfer beginnt mit dem echten: Harry Kane, 2023 für etwa 95 Mio. € von Tottenham zu Bayern. Ein teurerer Zugang im Spiel wird sofort gemeldet. Alte Spielstände bekommen den Startwert einmal nachträglich.
- **Tests zuerst:** `tests/statistik.js` (neuer Fall K34d).

### 22.11.2026: Korrekturen nach Prüfung DW zu U12l, K18c, K11b und K11c (Zweig `mitarbeit/popolupo-u19e-europa-karten`, dritter Commit)

- Ein lesender Prüf-Agent hat die vier Schritte und die Korrekturen DV durchgesehen (Konsistenzprüfung DW). Er fand keinen blockierenden Fehler.
- **Behoben:**
  - DW1, DW6, DW7 (Sommerturnier): Tag 2 ist ab der Anmeldung belegt, Turniere erst ab der 3. Woche, keine Zuschauereinnahmen im Turnier.
  - DW2 bis DW4 (Einladungen): gelten nur in ihrer Saison und für ihren Verein, der Termin passt auch bei einer Antwort am letzten Tag, Halt „Frist“ an diesem Tag.
  - DW5: Das Zielgespräch nennt wieder die richtigen Prozente, wenn vorher das Budgetgespräch geklappt hat.
  - DW8: Die Gegnerbeobachtung kostet nichts mehr, wenn sie nichts bringt (Videoanalyst, keine Spielvorbereitung).
  - DW9: Kommentar, zwei Zahlen in die Regeln.
- **Tests zuerst:** `tests/testspiele.js` (K11b, K11c), `tests/scouting.js` (K18c, DW8), `tests/vorstand.js`.

### 22.11.2026: K31b Bedarf anderer Vereine (Zweig `mitarbeit/popolupo-u19e-europa-karten`, zweiter Commit)

- **Neu (K31 §6):** Auf der Karte deines Spielers steht, welche deutschen Vereine ihn brauchen und bezahlen könnten. Das sind genau die Vereine, von denen auf der Transferliste Angebote kommen dürfen. Vereine mit einer Lücke zahlen mehr und stehen vorn, dazu die Zahl möglicher Käufer im Ausland. Reine Anzeige, kein Würfel.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K31b).

### 22.11.2026: U19e Europapokal-Karten (Zweig `mitarbeit/popolupo-u19e-europa-karten`, auf K11c)

- **Neu (K37 §8):** vier Ereigniskarten zum Europapokal.
  - Fanmarsch und Reisechaos vor einem Auswärtsspiel bei einem Auslandsverein.
  - Pyrotechnik mit UEFA-Strafe nach einem Europapokalspiel.
  - „Ein Wunder“ als Meldung, wenn du nach mindestens zwei Toren Rückstand im Hinspiel weiterkommst.
- **Dosierung wie alle Karten**, darum selten. Ein Vorschlag für eine eigene Rate steht in K37 §12 Nr. 21.
- **Tests zuerst:** `tests/karten.js` (neuer Fall U19e und das Prüfskript für den Katalog, Fall 1).

### 22.11.2026: K11c Testspiel-Anfragen der Computer-Vereine (Zweig `mitarbeit/popolupo-k11c-testspiel-anfragen`, auf K11b)

- **Neu (K11 §5):** In der Vorbereitung lädt montags mit 35 % ein Verein deines Niveaus dich zu einem Auswärtstestspiel ein. Du sagst im Training binnen 3 Tagen zu oder ab. Nicht in der Automatik, eigener Strom.
- **Tests zuerst:** `tests/testspiele.js` (neuer Fall K11c).

### 22.11.2026: K11b Sommerturnier (Zweig `mitarbeit/popolupo-k11b-sommerturnier`, auf K18c)

- **Neu (K11 §3):** Einmal je Vorbereitung meldest du dich ab der dritten Woche an zwei freien Tagen zu einem Turnier mit vier Vereinen an.
  - Tag 1: Halbfinale als Testspiel. Das andere Halbfinale wird nach Ansehen gerechnet.
  - Tag 2: Finale oder Spiel um Platz 3. Ein Remis entscheidet das Elfmeterschießen.
  - Antrittsgeld und Siegprämie richten sich nach der Liga. Der Pokal kommt in die Vitrine, beim Sieg steigt die Stimmung um 1.
- **Tests zuerst:** `tests/testspiele.js` (neuer Fall K11b), dann ein Sommer im Ablauf mit Turnier.

### 22.11.2026: Korrekturen nach Prüfung DV zu K29h, K14c, K07b, K34c und K29i (Zweig `mitarbeit/popolupo-k18c-gegnerbeobachtung`)

- Ein lesender Prüf-Agent hat die fünf Schritte und die Korrekturen DU durchgesehen (Konsistenzprüfung DV). Er fand keinen blockierenden Fehler.
- **Behoben:**
  - DV1: „Plan passt nicht“ kommt nicht mehr unter der Automatik der Vorlage und höchstens einmal je Woche.
  - DV2, DV3: Der Maulkorb endet beim Jobwechsel. Der Medien-Kasten nennt die Automatik.
  - DV4, DV5, DV7: Kleinigkeiten.
- **Offen:** DV6, `kontoAnteil` wird an einer alten Stelle anders gelesen.

### 22.11.2026: K18c Gegnerbeobachtung (Zweig `mitarbeit/popolupo-k18c-gegnerbeobachtung`, auf U12l)

- **Neu (K18 §4, K07 §5):** Im Fenster vor dem Spiel schickst du einen Scout deines Stabs zum nächsten Gegner. Das kostet einmal 3.000 € Reisekosten.
  - Bis zu diesem Spiel verdoppelt sich der Bonus der Spielvorbereitung (+2 % statt +1 %), wie mit einem Videoanalysten. Beides zusammen verdoppelt nicht zweimal.
  - Die Automatik beobachtet keine Gegner.
- **Tests zuerst:** `tests/scouting.js` (neuer Fall K18c), dann ein Spiel mit Spielvorbereitung (die Engine liest `gegnerBeobachtet`).

### 22.11.2026: U12l Budgetgespräch (Zweig `mitarbeit/popolupo-u12l-budgetgespraech`, auf K29i)

- **Neu (K28, K15 §12 Nr. 20):** Einmal je Saison kannst du im Büro mehr Transferbudget beantragen.
  - Die Zusage hängt an Vertrauen, Ruf und der Sparsamkeit des Präsidenten. Bei wenig Glaubwürdigkeit ist sie halb so wahrscheinlich.
  - Zugesagt: +20 % Transferbudget bis Saisonende.
  - Abgelehnt: Vertrauen −3.
- **Tests zuerst:** `tests/vorstand.js` Nr. 19.

### 22.11.2026: Korrekturen nach Prüfung DU zu K19c, K09b und K16b (Zweig `mitarbeit/popolupo-k29i-maulkorb`)

- Ein lesender Prüf-Agent hat K19c, K09b und K16b durchgesehen (Konsistenzprüfung DU). Er fand keinen blockierenden Fehler, aber fünf echte Befunde.
- **Behoben:**
  - DU1, DU2: Unverkäufliche Spieler. Angebote kommen wirklich zum Höchstpreis, die Verhandlung geht nicht darunter.
  - DU3 bis DU5: Trainerteam mitnehmen. Mitgebrachte verdrängen sich nicht gegenseitig, die 30 Wochen zählen ab deinem Antritt, beim Jobangebot per Karte kommen die Co-Trainer mit.
  - DU6: Kleinigkeiten.
- **Tests zuerst:** `tests/transfers.js` (K19c erweitert), `tests/stab.js` (K16b), `tests/erinnerungen.js`.

### 22.11.2026: K29i Interviews der Spieler und Maulkorb (Zweig `mitarbeit/popolupo-k29i-maulkorb`, auf K34c)

- **Neu (K29 §6):** Montags gibt mit 30 % einer deiner Spieler ein Interview. Mitteilsame (Diva, Partylöwe, Hitzkopf) sind öfter dran und treten öfter ins Fettnäpfchen. Maulkorb im Medien-Kasten: keine Interviews, Mitteilsame verlieren jede Woche Stimmung. In der Automatik passiert nichts.
- **Tests zuerst:** `tests/presse.js` (neuer Fall K29i).

### 22.11.2026: K34c Europapokal in der Saisonstatistik (Zweig `mitarbeit/popolupo-k34c-europa-statistik`, auf K07b)

- **Neu (K37 „Noch nicht“):** In der Saisonstatistik steht eine Karte mit den deutschen Torjägern im Europapokal (bis zu 10).
- **Tests zuerst:** `tests/statistik.js` (neuer Fall K34c).

### 22.11.2026: K07b Erinnerung „Plan passt nicht“ (Zweig `mitarbeit/popolupo-k07b-plan-erinnerung`, auf K14c)

- **Neu (K07 §5 Nr. 4):** Vor „Tag beenden“ erinnert das Spiel in zwei Fällen. Im Menü ist das abschaltbar.
  - Du hast selbst die Standardwoche gewählt, obwohl eine englische Woche ansteht.
  - Mindestens drei Spieler der Startelf haben einen Belastungssprung über 1,5.
- **Tests zuerst:** `tests/erinnerungen.js` (neuer Fall K07b).

### 22.11.2026: K14c Karte „Führungsspieler meutert“ (Zweig `mitarbeit/popolupo-k14c-meuterei`, auf K29h)

- **Neu (K14 §8):** Ein Führungsspieler mit Stimmung unter 25 stellt dich vor der Mannschaft in Frage.
  - Unter vier Augen sprechen: er +6, alle −2. Das ist die Voreinstellung.
  - Durchgreifen: er −5, Glaubwürdigkeit +3, alle −3, Zusammenhalt −2.
- **Tests zuerst:** `tests/karten.js` (Katalog Nr. 1, neuer Fall K14c).

### 22.11.2026: K29h Kritik am Urteil mit eigenen Texten (Zweig `mitarbeit/popolupo-k29h-urteil-texte`, auf K16b)

- **Neu (Prüfung DR5):** In der Pressekonferenz nach dem Urteil heißt die Schiedsrichterkritik „Kritik am Urteil“. Sie hat eigene Antworttexte, eine eigene Schlagzeile und eine eigene Meldung zur Geldstrafe. Die Wirkung bleibt gleich.
- **Tests zuerst:** `tests/presse.js` (neuer Fall K29h).

### 22.11.2026: Korrekturen nach Prüfung DT zu U12k, K25e und K14b (Zweig `mitarbeit/popolupo-k16b-team-mitnehmen`)

- Ein lesender Prüf-Agent hat U12k, K25e und K14b durchgesehen (Konsistenzprüfung DT). Er fand keinen blockierenden Fehler.
- **Behoben:**
  - DT1: Eingewöhnung nur nach einer Ankunft aus dem Ausland.
  - DT2: Die starken Antworten bei Kabinenparty und Neuzugang haben jetzt einen Preis.
  - DT3: Nach Hochpokern senkt der Präsident nicht von sich aus.
  - DT4 und DT5: Neuzugang nur einsatzfähig und ab 14 Tagen, Party nur bis 7 Tage nach dem Spiel.
  - DT6: Kleinigkeiten.
- **Tests zuerst:** `tests/karten.js` (K14b angepasst), `tests/vorstand.js` Nr. 18.

### 22.11.2026: K16b Trainerteam mitnehmen (Zweig `mitarbeit/popolupo-k16b-team-mitnehmen`, auf K09b)

- **Neu (K16 §5, §12 Nr. 4):** Im Fenster der Jobangebote wählst du bis zu zwei Mitarbeiter, die mindestens 30 Wochen bei dir waren. Sie kommen mit zum neuen Verein.
  - Sie bekommen das Gehalt der neuen Liga.
  - Ist ihre Rolle dort voll, geht dort der Schwächste.
- **Tests zuerst:** `tests/stab.js` (neuer Fall K16b).

### 22.11.2026: K09b Erinnerung „Gelbsperre droht“ (Zweig `mitarbeit/popolupo-k09b-gelbsperre-erinnerung`, auf K19c)

- **Neu (K09 §12 Nr. 14):** Am Ligaspieltag erinnert „Tag beenden“ an Spieler der Startelf, die mit der nächsten Gelben Karte im folgenden Derby oder Spitzenspiel fehlen würden. Im Menü abschaltbar.
- **Tests zuerst:** neue Datei `tests/erinnerungen.js`.

### 22.11.2026: K19c Transferstatus „unverkäuflich“ (Zweig `mitarbeit/popolupo-k19c-unverkaeuflich`, auf K14b)

- **Neu (K19 §5):**
  - Die drei stärksten Spieler eines Computer-Vereins mit mindestens zwei Jahren Vertrag kosten dich den Höchstpreis (1,8 × Marktwert). Das Spielerfenster sagt es.
  - Das gilt nur für deine Käufe, nicht unter Computer-Vereinen, so bleibt der Gleichschritt gleich.
  - Deine eigenen Spieler markierst du im Spielerfenster als unverkäuflich. Dann kommen Überraschungsangebote nur zum Höchstpreis, die Transferliste hebt die Markierung auf.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K19c), dann `transfers.js` ganz und `welt.js` (deine Käufe von Schlüsselspielern werden teurer).

### 22.11.2026: Korrekturen nach Prüfung DS zur Korrektur DR (Zweig `mitarbeit/popolupo-k14b-kabinen-karten`)

- Ein lesender Prüf-Agent hat die Wege nach dem Abpfiff verfolgt (Konsistenzprüfung DS). Die Korrektur DR trägt.
- **Behoben:**
  - DS1: Die vorgemerkte Pressekonferenz zum Urteil kommt nur, solange er dein Spieler ist und die Sperre läuft.
  - DS2: Keine Pressekonferenz über das Saisonende hinaus.
  - DS3: Kein altes Interview nach einem Jobwechsel.
  - DS4: Abstand ab dem Tag der Pressekonferenz.
  - DS5: Test Nr. 7 prüft den Tag danach.
- **Tests zuerst:** `tests/presse.js` (Nr. 7, K29g), dann `fuzz-karrieren.js` und `ui-zwei-saisons.js` (ein paar Halte mehr).

### 22.11.2026: K14b Kabinen-Karten (Zweig `mitarbeit/popolupo-k14b-kabinen-karten`, auf K25e)

- **Neu (K14 §8):** drei Ereigniskarten, alle mit Wirkungen, die es schon gibt.
  - Kabinenparty nach einem Kantersieg: feiern (Zusammenhalt +3, alle +1) oder Essen im Teamhotel (Zusammenhalt +1, Geld).
  - Neuzugang drängt auf Einsatz: Er war höchstens 60 Tage da und hat kaum gespielt. Chance (Stimmung +5) oder gedulden (−3).
  - Eingewöhnung eines Spielers aus dem Ausland: Hilfe (Geld, Stimmung +4, Voreinstellung) oder allein (−3).
- **Tests zuerst:** `tests/karten.js` (Katalog Nr. 1 mit den neuen Karten, neuer Fall K14b).

### 22.11.2026: K25e Vorkaufsrecht der Mitglieder bei Dauerkarten (Zweig `mitarbeit/popolupo-k25e-mitglieder-dauerkarten`, auf U12k)

- **Neu (K25 §5.5):** Der Anteil der Dauerkarten steigt mit den Mitgliedern je Platz, höchstens um 10 Prozentpunkte. Die Anzeige vor dem Verkauf nennt den Anteil.
- **Tests zuerst:** `tests/fans.js` (K27b angepasst, neuer Fall K25e).

### 22.11.2026: U12k Vorstand senkt das Ziel von sich aus (Zweig `mitarbeit/popolupo-u12k-vorstand-senkt`, auf K29g)

- **Neu (K28 §5.9):** Liegst du bei der Zwischenbilanz mindestens 6 Plätze hinter dem Ziel und ist der Präsident geduldig, senkt der Vorstand das Ziel um einen Platz. Das geschieht ohne Antrag und ohne Abzug beim Budget. Sonst bleibt es beim Antrag wie bisher.
- **Tests zuerst:** `tests/vorstand.js` Nr. 18, dazu Nr. 14 (unverändert, 4 Plätze Rückstand).

### 22.11.2026: Korrekturen nach Prüfung DR zu K29f und K29g, dazu ein alter Fehler aus U17a (Zweig `mitarbeit/popolupo-k29g-urteil`)

- Ein lesender Prüf-Agent hat K29f und K29g durchgesehen (Konsistenzprüfung DR).
- **Wichtig, seit U17a:** Pressekonferenzen nach dem Spiel (Kantersieg, Krise, Höhenflug, Führung) hast du nie gesehen. Nach dem Abpfiff springt das Spiel zum nächsten Tag, dort hat der Co-Trainer sie sofort übernommen (je −2 Medienklima). Jetzt finden sie am Tag nach dem Spiel statt, mit Halt.
- **Behoben:**
  - DR1: Das Interview am Spielfeldrand gilt bis zum nächsten Halt (vorher nie sichtbar).
  - DR2: Die Pressekonferenz zum Urteil wird vorgemerkt und verdrängt keine Pressekonferenz vor einem Spiel mehr.
  - DR3: Fragen nach Pokalspielen, Elfmeterschießen zählt.
  - DR4: Keine Pressekonferenz nach einer schon abgesessenen Sperre.
- **Tests zuerst:** `tests/presse.js` (K29f, K29g, dazu Nr. 7 Krise), dann `ui-zwei-saisons.js`. Neu: Halt „Pressekonferenz“ am Tag nach einem Spiel mit Krise, Kantersieg, Serie oder Tabellenführung, wenn die Presse nicht in der Automatik ist.

### 22.11.2026: Korrekturen nach Prüfung DQ zu U12i und U12j (Zweig `mitarbeit/popolupo-k29g-urteil`)

- Ein lesender Prüf-Agent hat U12i und U12j durchgesehen (Konsistenzprüfung DQ). Er fand keinen blockierenden Fehler.
- **Behoben:**
  - DQ1: Das Jobangebot hat jetzt eine wirksame Grenze für große Vereine (Mitte der Jobangebote + 10).
  - DQ2: Höchstens ein Jobangebot je Jahr über alle Vereine.
  - DQ3: Offene Karten entscheidet der Co-Trainer bei jedem Jobwechsel noch für den alten Verein.
  - DQ6: Die Präsidentenwahl zählt auch Auf- und Abstieg über die Relegation.
  - DQ7: Schutz für den Fall einer Wahl während der Entlassung.
- **Tests zuerst:** `tests/karten.js` (U12j erweitert), `tests/vorstand.js` Nr. 17, dann alle Tests mit Jobwechsel (`vorstand.js`, `ui-zwei-saisons.js`, `fuzz-karrieren.js`).

### 22.11.2026: K29g Pressekonferenz nach dem Urteil (Zweig `mitarbeit/popolupo-k29g-urteil`, auf K29f)

- **Neu (K29 §4.1):** Sperrt das Sportgericht einen deiner Spieler für mindestens 3 Spiele, kommt eine Pressekonferenz „nach dem Urteil“ mit fünf eigenen Fragen. Kritik am Urteil wirkt wie Schiedsrichterkritik.
- **Tests zuerst:** `tests/presse.js` (neuer Fall K29g, Katalog Nr. 1 mit dem neuen Anlass), dann `disziplin.js`.

### 22.11.2026: K29f Interview am Spielfeldrand (Zweig `mitarbeit/popolupo-k29f-spielfeldrand`, auf U12j)

- **Neu (K29 §4.1):** Nach jedem deiner Spiele steht im Büro eine kleine Karte mit einer Frage und drei Antworten.
  - Halbe Wirkung einer Pressekonferenz, ohne Zufall, ohne Halt.
  - Gilt nur am Spieltag, ohne Antwort passiert nichts.
  - Abschaltbar, nicht neben einer offenen Pressekonferenz und nicht in der Automatik.
- **Tests zuerst:** `tests/presse.js` (neuer Fall K29f), dann `ui-zwei-saisons.js` (neue Karte im Büro).

### 22.11.2026: Korrekturen nach Prüfung DP zu K34b, K32c und K20d (Zweig `mitarbeit/popolupo-u12j-jobangebot`)

- Ein lesender Prüf-Agent hat K34b, K32c und K20d durchgesehen (Konsistenzprüfung DP). Er fand keinen Fehler, aber einen mittleren Befund.
- **Behoben:**
  - DP1 und DP2: Nach dem Nein des Spielers oder wenn der andere Verein ausfällt, steht deine Einigung 14 Tage fest.
  - DP3: Hinweis unter den Rekorden der 2. und 3. Liga.
  - DP4: Eine neue Serie ohne Niederlage wird gemeldet, auch wenn derselbe Verein den alten Rekord hielt.
  - DP5: Ex-Spieler ohne Job gehen nach fünf Saisons.
  - DP6: Kleinigkeiten bei K20d.
- **Tests zuerst:** `tests/transfers.js` (K20c, K20d), `tests/statistik.js`, `tests/stab.js`.

### 22.11.2026: U12j Jobangebot während der Saison (Zweig `mitarbeit/popolupo-u12j-jobangebot`, auf U12i)

- **Neu (K28 §8, §5.13):** eine Ereigniskarte ab Ruf 55.
  - Ein Verein mit mindestens 8 mehr Ansehen will dich sofort.
  - Wechseln: Er übernimmt dich, dein alter Verein bekommt ein Jahresgehalt als Ablöse.
  - Bleiben und öffentlich sagen: Vertrauen +5, Fans +2. Das ist auch die Voreinstellung, der Co-Trainer wechselt nie.
  - Anhören und absagen: Ruf +1, mit 50 % wird es publik (Vertrauen −8).
  - Neue Wirkung `jobwechsel`.
- **Tests zuerst:** `tests/karten.js` (Katalog Nr. 1 mit der neuen Karte, neuer Fall U12j).

### 22.11.2026: U12i Präsidentenwahl (Zweig `mitarbeit/popolupo-u12i-praesidentenwahl`, auf K20d)

- **Neu (K28 §8, §5.12, K25 §5.5):** Mitgliederversammlung im Sommer, bei jedem Verein alle 3 oder 4 Jahre (fester Takt je Verein).
  - Der Präsident bleibt mit 65 %, mehr nach einer guten Saison, einem Aufstieg und bei guter Fanstimmung.
  - Ein neuer Präsident bringt neue Werte für Geduld, Ehrgeiz und Sparsamkeit.
  - Bei dir rückt das Vertrauen zur Hälfte Richtung 50. Im Büro steht, wann dein Verein wieder wählt.
- **Tests zuerst:** `tests/vorstand.js` Nr. 17, dann `welt.js` über mehrere Saisons. Die Trainerwechsel der Computer-Vereine hängen an der Geduld, ihre Zahl kann sich verschieben.

### 22.11.2026: Korrekturen nach Prüfung DO zu K29e und U12h (Zweig `mitarbeit/popolupo-k20d-spieler-nein`)

- Ein lesender Prüf-Agent hat K29e und U12h durchgesehen (Konsistenzprüfung DO). Er fand keinen blockierenden Fehler.
- **Behoben:**
  - DO1: Die Strafe für eine offene Stichelei trifft nur, wenn sie nicht beantwortet ist, nicht nach einer Entlassung und nur in derselben Saison.
  - DO2: `tests/lizenz.js` 5a setzt nach einer Entlassung auch den Ruf zurück.
  - DO3: `tests/vorstand.js` Nr. 16 prüft mit Ruf +20.
- **Tests zuerst:** `tests/presse.js` (K29e), `tests/vorstand.js` Nr. 16, `tests/lizenz.js`.

### 22.11.2026: K20d Nein des Spielers zum Höchstbietenden (Zweig `mitarbeit/popolupo-k20d-spieler-nein`, auf K32c)

- **Neu (K20 §4.2):** Gehst du beim Bieterwettstreit (K20c) nicht mit, lehnt ein Spieler, der unbedingt zu dir will, den anderen Verein ab.
  - Chance ab Interesse 20: 25 % plus 1 % je Punkt, höchstens 60 %. Halb so groß, wenn der andere Verein mehr Ansehen hat.
  - Dann nimmt der Verkäufer deine Ablöse, die Forderung sinkt auf dein Gebot.
- **Tests zuerst:** `tests/transfers.js` (neuer Fall K20d, K20c unverändert).

### 22.11.2026: K32c Ex-Spieler im Stab (Zweig `mitarbeit/popolupo-k32c-exspieler-stab`, auf K34b)

- **Neu (K32 §3.3b, K16 §10):** Wer mit mindestens 100 Ligaspielen aufhört, kommt mit 25 % als vereinsloser Mitarbeiter in den Stab-Markt.
  - Torhüter werden Torwarttrainer, Feldspieler Co-, Jugend- oder Standardtrainer.
  - Die Qualität richtet sich nach den Ligaspielen.
  - Wer gerade Trainer im Pool geworden ist, kommt nicht dazu.
  - Hat er für deinen Verein gespielt, kommt eine Meldung. In der Liste steht „Ex-Spieler, N Ligaspiele“.
- **Tests zuerst:** `tests/stab.js` (neuer Fall K32c), dann `welt.js` über mehrere Saisons. Ziel nach K16 §10: 5 bis 15 neue Ex-Spieler je Saison in der Welt. Bitte die Zahl ins Testprotokoll, wenn sie stark abweicht.

### 22.11.2026: K34b Rekorde der 2. und 3. Liga (Zweig `mitarbeit/popolupo-k34b-rekorde`, auf U12h)

- **Neu (K34 §5.6):** Die 2. und 3. Liga starten mit echten Rekorden, recherchiert bei bundesliga.com und dfb.de.
  - 2. Liga: 11:0, 41 Tore, 28 Spiele ohne Niederlage.
  - 3. Liga: 7:0, 28 Tore, 21 Spiele ohne Niederlage.
  - Beide Ligen melden Rekorde der eigenen Liga jetzt ab der ersten Saison.
  - Alte Spielstände bekommen die Startwerte nachträglich, ein besserer Rekord aus dem Spiel bleibt.
  - Ein Startwert mit Auswärtssieg (0:7) zählt mit dem Betrag des Abstands.
- **Tests zuerst:** `tests/statistik.js` Nr. 1 (geändert: vorher „2. Liga leer“).

### 22.11.2026: U12h Ruf wirkt, dazu Korrekturen DN zu U12g (Zweig `mitarbeit/popolupo-u12h-ruf-wirkt`, auf K29e)

- **Korrekturen DN (wichtig):** U12g hatte drei Namen, die es für Spieler schon gab: `abfindung`, `vertragEnde` und `vertragText`.
  - Der erste Name brach das Laden (SyntaxError). Die anderen beiden hätten still die Spielerfassung ersetzt.
  - Jetzt heißen sie `trainerAbfindung`, `trainerVertragEnde` und `trainerVertragText`.
  - Dazu: Die Anzeige liest nur, der Vertrag kommt beim Laden. Der Jobwechsel in `tests/sim.js` läuft wie `takeJob`, „verdient“ enthält die laufende Saison.
  - Neue Prüfung vor jedem Commit: `dubletten.pl` für doppelte Namen.
- **Neu U12h (K28 §5.11):** Dein Ruf als Trainer wirkt auf das Interesse von Spielern, auf das Ruf-Gefälle in der Kabine (statt der Trainerjahre) und auf die Glaubwürdigkeit beim neuen Verein.
- **Tests zuerst:** `tests/vorstand.js` Nr. 15 und 16, dann alle Tests, die über `tests/sim.js` laufen (der Jobwechsel ist neu).
- **Zu erwarten:** Der Gleichschritt bleibt gleich, denn in 150 Tagen bleibt der Ruf beim Start. `tests/kabine.js` (Ruf-Gefälle): In der ersten Saison gilt derselbe Wert, später hängt er am Erfolg statt an den Jahren.

### 22.11.2026: K29e Medienprofil der Computer-Trainer und Sticheleien (Zweig `mitarbeit/popolupo-k29e-trainer-medienprofil`, auf U12g)

- **Neu (K29 §7, Umsetzung K29e):**
  - Jeder Computer-Trainer hat ein festes Medienprofil aus seiner Nummer.
  - Lautsprecher und Psychospieler sticheln vor Topspielen. Die Stichelei kommt als Meldung und als erste Frage der Pressekonferenz.
  - Deine Antwort wirkt auf beide Mannschaften: Kontern hebt beide, gelassen die eigene. Ignorieren schadet beim Psychospieler, eine unbeantwortete Stichelei schadet immer.
  - In der Automatik ohne Wirkung.
- **Tests zuerst:** `tests/presse.js`. Neuer Fall K29e. Die Fälle 2 und K29d zählen die Fragen ohne die Stichelei.
- **Zu erwarten:** Der Gleichschritt bleibt gleich, weil die Automatik die Stichelei ohne Wirkung lässt.

### 22.11.2026: Korrekturen nach Prüfung DM zu K29d (Zweig `mitarbeit/popolupo-u12g-trainervertrag`)

- Ein lesender Prüf-Agent hat K29d durchgesehen (Konsistenzprüfung DM). Er fand keinen blockierenden Fehler.
- **Behoben:**
  - DM1: Auch der Ausraster wirkt über das fragende Medium.
  - DM2: Der Faktor je Frage steht vor den Antworten fest.
  - DM3: Das Exklusivinterview rundet.
  - DM4: Die zusätzliche Frage steht in den Regeln.
  - DM5: Doku.
- **Tests zuerst:** `tests/presse.js` (K29c, K29d).

### 22.11.2026: U12g Trainervertrag (Zweig `mitarbeit/popolupo-u12g-trainervertrag`, auf K29d)

- **Neu (K28 §5.10, nur Statistik, es fließt kein Geld):**
  - Gehalt je Saison nach Liga, Ansehen und Ruf.
  - Laufzeit nach der Geduld des Präsidenten.
  - Verlängerung zum Saisonende: über Vertrauen 55 zwei Saisons mit neuem Gehalt, sonst eine zum alten.
  - Ligaklausel zum 1. Juli.
  - Abfindung bei Entlassung (Restgehalt × 0,5).
  - Gehalt und Verdienst je Station und Saison in der Karriere, Anzeige im Büro und in den Jobangeboten.
- **Tests zuerst:** `tests/vorstand.js` Nr. 15, dann `statistik.js` und `ui-zwei-saisons.js` (Karriere-Ansicht mit zwei neuen Spalten).
- **Zu erwarten:** Der Gleichschritt bleibt gleich (kein Zufall, kein Geld).

### 22.11.2026: K29d Medienklima und Beziehungen in der Pressekonferenz (Zweig `mitarbeit/popolupo-k29d-klima-fragen`, auf K25d)

- **Neu (K29 §5, Umsetzung K29d):**
  - Journalisten nach Medienklima: Bei schlechtem Klima fragen öfter Boulevard und Portal. Bei Klima 50 bleibt die Wahl wie vorher.
  - Unter Klima 35 eine Frage mehr.
  - Die Wirkung auf Fans und Vorstand läuft über die Beziehung zum fragenden Medium. Jede Antwort ändert diese Beziehung um ihre halbe Wirkung aufs Klima.
  - Beziehungen verblassen montags um 0,5 Richtung 0.
- **Tests zuerst:** `tests/presse.js` (neuer Fall K29d, dazu die alten Fälle 4, 5 und 6, die Journalisten fest setzen).
- **Zu erwarten:** Der Gleichschritt bleibt gleich, weil in der Automatik der Co-Trainer geht und die Wahl der Journalisten nur im Strom `presse` würfelt.

### 22.11.2026: Korrekturen nach Prüfung DL (Zweig `mitarbeit/popolupo-k25d-mitglieder`)

- Ein lesender Prüf-Agent hat K25d durchgesehen (Konsistenzprüfung DL).
- **Behoben:** Mitglieder alter Spielstände aus den Stammdaten (DL1), Mitglieder folgen dem Wachstum der Fans ohne deren Grenzen (DL2), Mitgliederaktion einmal je Saison (DL3), zwei Zahlen in der Doku (DL4).
- **Tests zuerst:** `tests/finanzen.js` Nr. 20.

### 22.11.2026: K25d Mitglieder, dazu Prüfung von K29c (Zweig `mitarbeit/popolupo-k25d-mitglieder`, auf K29c)

- **Neu (K25 §5.5, Konsistenzprüfung DK):** echte Mitgliederzahlen der 56 Vereine in `daten/vereine.js`, Beiträge (60 € je Jahr) in den sonstigen Einnahmen aller Vereine, Grundbetrag je Liga gesenkt (Schnitt gleich), Mitglieder folgen den Fans, Kampagne „Mitgliederaktion“ (+2 %).
- **Prüfung K29c:** ohne Fehler, drei Kleinigkeiten behoben (DK1).
- **Tests zuerst:** `tests/finanzen.js` (Nr. 11 angepasst, neu Nr. 20), `tests/geruechte.js` (neu K29c), `tests/finanzmodell.js` (Salden je Verein verschieben sich, DK3).

### 22.11.2026: K29c Exklusivinterview (Zweig `mitarbeit/popolupo-k29c-exklusivinterview`, auf K26d)

- **Neu (K29 §6, Konsistenzprüfung DJ):** Beziehung zu den fünf Medien, Exklusivinterview alle 28 Tage im Medien-Kasten (Bereich `presse`). Gerüchte über dich wirken nach der Beziehung des Mediums milder oder schärfer.
- **Tests zuerst:** `tests/presse.js` (neu K29c), `tests/geruechte.js`.

### 22.11.2026: Korrekturen nach Prüfung DI (Zweig `mitarbeit/popolupo-k26d-dach`)

- Ein lesender Prüf-Agent hat K25c und K26d durchgesehen (Konsistenzprüfung DI).
- **Behoben:** Dach mit deinem Ticketpreis (DI1), Kommentar und Parameter von `dachFaktor` (DI2), Preisvorschau der 3. Liga mit dem richtigen Ligafaktor (DI3, älterer Fehler).
- **Tests zuerst:** `tests/stadion.js` (Nr. 11), `tests/fans.js` und `tests/ui-zwei-saisons.js` (Preisvorschau).

### 22.11.2026: K26d Dach (Zweig `mitarbeit/popolupo-k26d-dach`, auf K25c)

- **Neu (K26 §3.1, §5.3, Konsistenzprüfung DH):** Dach als Anlage (15 Mio. €, 20 Wochen). Heimvorteil × 1,005, wenn das Heimspiel voraussichtlich voll ist (Engine `side`, `dachFaktor`).
- **Tests zuerst:** `tests/stadion.js` (neu Nr. 11), `tests/live.js` und `tests/taktik.js` (Engine unverändert ohne Dach).

### 22.11.2026: K25c Dauerkarten-Aktion (Zweig `mitarbeit/popolupo-k25c-dauerkarten-aktion`, auf K23g)

- **Neu (K25, Konsistenzprüfung DG):** Kampagne „Dauerkarten-Aktion“ in der Vorbereitung, solange die Dauerkarten (K27b) noch nicht verkauft sind: Anteil der Dauerkarten +5 Prozentpunkte.
- **Tests zuerst:** `tests/marketing.js` (neu K25c), `tests/fans.js` (K27b unverändert).
- **Außerdem:** neues Prüfskript `testnamen.pl` (außerhalb des Repos) für die Tests, über alle Tests ohne Fund.

### 22.11.2026: Korrekturen nach Prüfung DF (Zweig `mitarbeit/popolupo-k23g-lizenz-computer`)

- Ein lesender Prüf-Agent hat K29b und K23g durchgesehen (Konsistenzprüfung DF).
- **Behoben:** Medienklima kehrt mit „zurückhaltend“ zur Mitte zurück (DF1), Sperre ab dem 31. Mai und Rückzug alter Angebote (DF2), keine Ausstiegsklausel und keine Leihe an gesperrte Vereine (DF3).
- **Tests zuerst:** `tests/presse.js` (K29b), `tests/finanzen.js` (Nr. 19), `tests/leihe.js`, `tests/vertraege.js`.

### 22.11.2026: K23g Lizenzprüfung der Computer-Vereine (Zweig `mitarbeit/popolupo-k23g-lizenz-computer`, auf K29b)

- **Neu (K23 §5.5g, Konsistenzprüfung DE):** Computer-Vereine bekommen am 1. März Auflagen, wenn ihre Liquidität am Ende der nächsten Saison negativ ist, und am 31. Mai bei weiter negativer Liquidität eine Transfersperre für die nächste Saison (kein Kauf, keine Leihe, keine Angebote, kein Mitbieter).
- **Tests zuerst:** `tests/finanzen.js` (neu Nr. 19), danach `tests/welt.js` über mehrere Saisons (wie viele Sperren, DE2) und `tests/lizenz.js` Nr. 5.

### 22.11.2026: Korrekturen nach Prüfung DD (Zweig `mitarbeit/popolupo-k29b-medienpolitik`)

- Ein lesender Prüf-Agent hat K20c und U12f durchgesehen (Konsistenzprüfung DD).
- **Behoben:** Deckel des Mitbieters (DD1, sonst kam fast nie einer und der Test K20c wäre gescheitert), Mitgehen vor Pause und Beziehung (DD2), kein Wechsel nach einem Jobwechsel in der Frist (DD3), Grenzen wie unter Computer-Vereinen (DD4), kein Mitbieter kurz vor Fensterschluss (DD5), Test „einmal je Saison“ (DD6), alter Spielstand bei der Zwischenbilanz (DD7).
- **Tests zuerst:** `tests/transfers.js` (K20c), `tests/vorstand.js` (Nr. 14).

### 22.11.2026: K29b Medienpolitik (Zweig `mitarbeit/popolupo-k29b-medienpolitik`, auf U12f)

- **Neu (K29 §6, Konsistenzprüfung DC):** Medienpolitik offen, zurückhaltend oder abgeschottet im Medien-Kasten (Bereich `presse`). Das Medienklima wirkt jetzt auf die Gerüchte über deinen Verein.
- **Tests zuerst:** `tests/presse.js` (neu K29b), `tests/geruechte.js`, `tests/lizenz.js`.

### 22.11.2026: U12f Zwischenbilanz im Winter (Zweig `mitarbeit/popolupo-u12f-zwischenbilanz`, auf K20c)

- **Neu (K28 §4 Nr. 3, §5.9, Konsistenzprüfung DB):** Zur Hälfte deiner Ligaspiele hebt der Vorstand das Ziel bei klar besserem Platz an, bei klar schlechterem kannst du eine Senkung beantragen (wirkt wie Tiefstapeln).
- **Tests zuerst:** `tests/vorstand.js` (neu Nr. 14), `tests/ui-zwei-saisons.js` (Meldung zur Zwischenbilanz).

### 22.11.2026: K20c Bieterwettstreit beim Kauf (Zweig `mitarbeit/popolupo-k20c-bieter-kauf`, auf K26c)

- **Neu (K20 §4.2, Konsistenzprüfung DA):** Sagt ein deutscher Verein im offenen Fenster Ja zu deiner Ablöse, bietet mit 25 % ein Computer-Verein mit Bedarf mit (2 bis 10 % mehr, höchstens sein Vereinswert). Du hast 2 Tage zum Mitgehen, sonst wechselt der Spieler zu ihm.
- **Tests zuerst:** `tests/transfers.js` (neu K20c, ältere Prüfungen ohne Mitbieter), `tests/vertraege.js`, `tests/leihe.js`, `tests/fuzz-karrieren.js`, `tests/lizenz.js`.

### 22.11.2026: Korrekturen nach Prüfung CZ (Zweig `mitarbeit/popolupo-k26c-fanshop-instandhaltung`)

- Ein lesender Prüf-Agent hat K23f, K27b, K20b und K26c durchgesehen (Konsistenzprüfung CZ). Befunde nur bei den Dauerkarten.
- **Behoben:** Test für den Deckel (CZ1), Dauerkarten zahlen den Preis vom Verkauf statt des Tagespreises (CZ2), verkaufter Rabatt gilt auch mit Automatik (CZ3), Anzeige während eines Tribünenbaus (CZ4).
- **Tests zuerst:** `tests/fans.js` (K27b).

### 22.11.2026: K26c Fanshop und Instandhaltung der Computer-Vereine (Zweig `mitarbeit/popolupo-k26c-fanshop-instandhaltung`, auf K20b)

- **Neu (K26 §5.2, Konsistenzprüfung CY):** Computer-Vereine bauen zum Saisonstart auch Fanshops (vorn in der Liste) und verkaufen damit Fanartikel. Sie zahlen Instandhaltung je Ligaspiel.
- **Tests zuerst:** `tests/stadion.js` (Nr. 9 geändert, neu Nr. 10), `tests/finanzen.js` Nr. 11, `tests/finanzmodell.js` über zwei Saisons.

### 22.11.2026: Korrekturen nach Prüfung CX (Zweig `mitarbeit/popolupo-k20b-deadline-preise`)

- Ein lesender Prüf-Agent hat U12e, das Karriereende und K26b durchgesehen (Konsistenzprüfung CX).
- **Behoben:** `tests/karriereende.js` Nr. 5 jetzt über zwei Saisons (CX1), Ruf nach dem Hochpokern vom Vorschlag aus plus Zuschlag (CX2), Grenzen des Ziels in der 2. und 3. Liga (CX3), Schritte an der Grenze (CX4), Faktor des Zielgesprächs auch im Budget der Automatik (CX5), Kreuzband bei Vereinslosen (CX6).
- **Tests zuerst:** `tests/karriereende.js`, `tests/vorstand.js` (Nr. 13), `tests/lizenz.js` (Gleichschritt mit `kiBudget`).

### 22.11.2026: K20b Preise am Deadline Day (Zweig `mitarbeit/popolupo-k20b-deadline-preise`, auf K27b)

- **Neu (K20 §4.3, Konsistenzprüfung CW):** In den letzten drei Tagen eines Fensters schwankt die Forderung deutscher Computer-Vereine an dich um bis zu ±15 % (fest je Spieler und Tag), Spieler auf ihrer Transferliste kosten 10 % weniger, Angebote für deine gelisteten Spieler kommen 1,5-mal so oft. Hinweis in der Deadline-Karte.
- **Tests zuerst:** `tests/abwerben.js` (neu K20b), `tests/transfers.js` (Forderung außerhalb des Deadline Days unverändert), `tests/lizenz.js`.

### 22.11.2026: K27b Dauerkarten (Zweig `mitarbeit/popolupo-k27b-dauerkarten`, auf K23f)

- **Neu (K27 §5.2, Konsistenzprüfung CV):** Dauerkarten für deinen Verein: Verkauf beim ersten Ligaheimspiel nach Fanstimmung und Rabatt (10, 20, 30 %, Bereich `preise`), je Ligaheimspiel Buchung „Dauerkarten“, Einzelkarten nur für die übrige Nachfrage, Fanstimmung ±2 je 10 Prozentpunkte Rabatt.
- **Tests zuerst:** `tests/fans.js` (neu K27b), `tests/finanzen.js` (Kontostand nachvollziehbar, Prognose), `tests/lizenz.js` (Gleichschritt), `tests/ui-zwei-saisons.js` (Finanzen-Tab).

### 22.11.2026: K23f Kartenbeträge nach Liga (Zweig `mitarbeit/popolupo-k23f-karten-nach-liga`, auf K26b)

- **Neu (K30 §3.2, Konsistenzprüfung CU):** Geldwirkungen der Ereigniskarten mal 1, 2 oder 4 nach der Liga deines Vereins (`kartenGeld`), Texte mit `{geld:Grundwert}`.
- **Tests zuerst:** `tests/karten.js`, `tests/finanzen.js` (Mäzen), `tests/spielwelt-karten.js` (Abschiedsspiel).

### 22.11.2026: K26b Computer-Vereine bauen (Zweig `mitarbeit/popolupo-k26b-computer-bauen`, auf dem Karriereende)

- **Neu (K26 §7, §5.2):** Zum Saisonstart bauen Computer-Vereine eine Tribüne (Nachfrage zwei Saisons über 95 %, kein Leerbau, nur mit Reserve) oder höchstens eine Anlage nach Profil (`kiNachfrage`, `kiBauen`, `kiBauenSaison` in `js/stadion.js`). Ohne Zufall.
- **Tests zuerst:** `tests/stadion.js` (neu Nr. 8, 9), danach `tests/welt.js` über mehrere Saisons (Bauten, Konten) und `tests/lizenz.js` Nr. 5 (CT4).

### 22.11.2026: Korrekturen zu K23c nach einer Prüfung ohne Laufzeit (Zweig `mitarbeit/popolupo-k32-karriereende`)

- Ein lesender Prüf-Agent hat K23c (cfe0f41) durchgesehen, Konsistenzprüfung CS.
- **Behoben:** `tests/schwierigkeit.js` mit alter Kreditformel (CS1), ungerundete Werbung bei Computer-Vereinen (CS2, sonst scheitert `tests/finanzen.js` Nr. 11), Fünfjahreswertung in der Regionalliga (CS3), alte Spielstände: auch vorgemerkte Wechsel und Werbeverträge umrechnen (CS4).
- **Tests zuerst:** `tests/schwierigkeit.js`, `tests/finanzen.js` (Nr. 11, 17).

### 22.11.2026: Karriereende nach K32 §5.1 (Zweig `mitarbeit/popolupo-k32-karriereende`, auf U12e)

- **Neu:** Chance je Saison = Grundwert nach Alter × Niveau × Verletzung × Professionalität statt „ab 34 je Jahr 25 %, spätestens 38“ (`karriereChance`, `karriereEnde` in `js/saison.js`, Auslandspool in `js/ausland.js`). Eigener Strom je Spieler.
- **Tests zuerst:** neu `tests/karriereende.js`, dann `tests/welt.js` über zehn Saisons (Stärke der Ligen, Größe des Pools, CR3, CR4) und `tests/spielermodell.js`, falls es Alter oder Karriereende zählt.
- **Achtung:** Der übrige Zufall im Saisonwechsel verschiebt sich gegenüber alten Läufen (CR2).

### 22.11.2026: U12e Zielgespräch (Zweig `mitarbeit/popolupo-u12e-zielgespraech`, auf K23c)

- **Neu (K28 §5.2, §5.8):** Zielgespräch mit dem Vorstand im Büro, offen ab dem Setzen des Saisonziels bis zum nächsten eigenen Ligaspiel.
  - Annehmen, Hochpokern (immer angenommen, Budget +10 % je Platz, Ruf-Zuschlag bei Erfolg), Tiefstapeln (Zusage nach Vertrauen, Ruf, Ehrgeiz des Präsidenten; Budget −15 % je Platz; abgelehnt Vertrauen −3).
  - Transferbudget (K23d) bekommt den Faktor aus dem Gespräch. Kauf über dem Budget kostet Vertrauen (weiche Grenze).
  - Neuer Bereich `zielgespraech` (Grundlizenz, ohne Automatik), K36 Nr. 62.
- **Tests zuerst:** `tests/vorstand.js` (neu Nr. 10 bis 13), `tests/lizenz.js` (neuer Bereich), `tests/vorbereitung.js` (Punkt „Saisonziel und Zielgespräch“).
- **Doku:** K28 §5.8 und §12 Nr. 18 bis 22, K23 §5.5f, K33, K36, Konsistenzprüfung CQ, offene Entscheidungen, Test-README.

### 22.11.2026: K23c echte Größenordnungen (Zweig `mitarbeit/popolupo-k23c-groessenordnungen`, auf U19d1)

- **Ohne die Messung** aus K23 §5.6a (der Nutzer wollte heute nicht auf Testläufe warten). Die Werte kommen aus einer Modellrechnung der Welt (K23 §5.6b), alle vorläufig.
- **Neu und geändert:**
  - Gehälter und Marktwerte steiler (`RP.gehalt` 2,5 Mio. und 0,16, `RP.marktwert` 7 Mio. und 0,2).
  - TV nach dem Säulenmodell mit echten Töpfen und Fünfjahreswertung (`tvSaison`, `tvWertungEintragen`, `S.tvS`, `t.tvw`, `t.tv0` in `js/welt.js`).
  - Werbung mit Grundbetrag exponentiell im Ansehen (`sponsorBasis`), 37 % davon als „Weitere Sponsoren“ je Ligaspiel.
  - Neuer Posten „Verwaltung“ für alle Vereine (`verwaltungKosten`).
  - Sonstige Einnahmen, Startkonto, Kreditrahmen, Gehaltsrahmen (75 %), Finanzlage, Budgets der Auslandsvereine, Europapokal mit Faktor 1, Tribüne 12 Mio.
  - Alte Spielstände: Gehälter einmal umgerechnet (`k23cUmstellen`).
- **Tests zuerst:**
  - `tests/finanzmodell.js` mit **zwei Saisons**: Saldo je Liga (erwartet 1. Liga etwa +11 Mio., 2. Liga etwa 0, 3. Liga etwa −1 Mio. je Verein, ohne Transfers), dazu die Zeilen „Spieler“ und „nach Stärke“.
  - `tests/finanzen.js` (neu Nr. 14 bis 18), `tests/werbung.js`, `tests/transfers.js`, `tests/europapokal.js`, `tests/lizenz.js` (Gleichschritt).
  - Danach die langen Läufe (`tests/welt.js`, `tests/ui-zwei-saisons.js`): Transfers je Fenster gegen Lauf 5, Insolvenzen, Kontostände nach zwei Saisons.
- **Was ich erwarte, das schiefgehen kann:**
  - Viel weniger oder viel mehr Transfers, weil sich Preise und Budgets anders verschoben haben (CP3, CP4).
  - Zu viele Insolvenzen in der 3. Liga (Kreditrahmen jetzt 4 bis 6 Mio.).
  - Tests mit festen Geldbeträgen, die ich übersehen habe.

### 22.11.2026: Korrekturen zu Lauf 8 (Zweig `mitarbeit/popolupo-u19d-kaderliste`)

- **Behebt T8.2:**
  - Pokal am zweiten Tag für Vereine aus dem Europapokal.
  - In `wettbewerbe.js`: `pokalSpaet`, `pokalSpaetIst`, `pokalGeteilt`, `pokalPaareAm`, `pokalMeinTag`. `pokalVerlegen` und `spieltageVon` kennen den zweiten Tag.
  - Termine (`termineAm`), eigenes Spiel (`meinSpiel`), Training (`spielendeAm`), Kalender und Eintragen der Runde (`tagesSpieleAbschliessenLauf`, `S.cup.teil`) sind angepasst.
- **Behebt T8.1, zu T8.3:** nur Tests (Entlassung aus, Europapokal aus).
- **Tests zuerst:** `tests/wettbewerbe.js` (72 Stunden, Pokal), `tests/training.js`, `tests/finanzen.js`, `tests/ui-zwei-saisons.js` (Pokal im echten Ablauf), `tests/seed.js` (Spielstand mit geteilter Runde).

### 22.11.2026: Korrekturen nach einer Prüfung ohne Laufzeit (Zweig `mitarbeit/popolupo-u19d-kaderliste`)

- **Konsistenzprüfung CN:**
  - Nachmeldung ohne Liste (CN1).
  - Gehaltsrahmen mit derselben Regel für alle beim Kauf (`rahmenErlaubt`, CN2).
  - Rahmen ohne Fanstimmung und Form (Gleichschritt, CN3).
  - Keine Verlegung auf Montag (CN4).
  - Sperrtext „nicht gemeldet“ (CN5), Texte nach der Nachmeldung (CN6), Torhüterregel (CN7), Startkader (CN8), Messskript (CN9), Gegnerstärke (CN10).
- **Auch:** Claudes Sponsorentag (c50db88) ist per Merge in diesem Zweig, damit das Zusammenführen glatt geht.
- **Tests zuerst:** wie bei U19d1, dazu `tests/lizenz.js` (Gleichschritt mit dem Rahmen) und `tests/wettbewerbe.js` (72 Stunden).

### 22.11.2026: U19d1 Kaderliste der UEFA (Zweig `mitarbeit/popolupo-u19d-kaderliste`, auf K23d)

- **Neu in `js/europa.js`:**
  - Liste A mit den Regeln des Reglements: 25 Spieler, 2 Torhüter, 8 Plätze für lokal Ausgebildete, davon höchstens 4 aus dem Verband. Dazu Liste B.
  - Fristen vor dem 1. Spieltag und zur Nachmeldung vor den K.-o.-Play-offs, mit höchstens drei neuen Spielern.
  - Automatische Meldung, Melden und Streichen im Reiter Kader.
- **Geändert:** `gesperrt` in disziplin.js sperrt im Europapokal Ungemeldete (Konsistenzprüfung CM).
- **Tests zuerst:** `tests/europapokal.js` (Nr. 10 neu), `tests/lizenz.js`, `tests/ui-zwei-saisons.js` (Einsatz nur mit Meldung).

### 22.11.2026: K23d Budgets vom Vorstand (Zweig `mitarbeit/popolupo-k23b-computer-finanzen`)

- **Neu in `js/finanzen.js`:** `erwarteteEinnahmen`, `gehaltsRahmen` (85 % davon, vorläufig), `rahmenAnteil`, `transferBudget`. Anzeige auf der Finanzseite.
- **Geändert:**
  - `offer` blockt neue Gehälter über 110 % des Rahmens.
  - `kiMarkt` lässt Vereine über 110 % nicht kaufen, auch deinen in der Automatik (Gleichschritt).
  - `vorstandWoche` zieht über 100 % Vertrauen ab.
- **Zu erwarten:** Teure Vereine mit kleinem Stadion kaufen weniger (CL1). Das bremst die Verluste aus K23b (CL3).
- **Tests zuerst:** `tests/finanzen.js` (Nr. 13 neu), `tests/lizenz.js` (Gleichschritt), `tests/transfers.js` (Kauf mit neuer Grenze), `tests/vorstand.js`.

### 22.11.2026: Plan für K23c, Messung erweitert (Zweig `mitarbeit/popolupo-k23b-computer-finanzen`)

- **K23 §5.6a:** Plan für die echten Größenordnungen, mit Zahlen aus dem DFL-Wirtschaftsreport.
  - Im Spiel sind TV-Gelder etwa ein Fünftel, Werbung ein Siebtel und die Gehälter der Großen ein Drittel der echten Werte.
  - Zuschauer, Pokalprämien und vermutlich die Ablösen stimmen schon ungefähr.
  - Vorschlag: eine steilere Gehaltskurve, TV nach dem Säulenmodell, Werbung auf echte Größe, Europapokal mal 1.
- **`tests/finanzmodell.js`** gibt je Liga zusätzlich Gehälter und Marktwerte aus (Schnitt, Median, Spitze, nach Stärke).
  - **Bitte mit dem Lauf zu K23b einmal `node tests/finanzmodell.js 2` ins Testprotokoll.**
  - Daraus stelle ich die Gehalts- und Marktwertkurve für K23c ein.
- **Kein Spielcode geändert.**

### 22.11.2026: K23b Computer-Vereine nach denselben Regeln (Zweig `mitarbeit/popolupo-k23b-computer-finanzen`, auf den Korrekturen)

- **Neu in `js/finanzen.js`:**
  - `kiFinanzenSpiel`: Computer-Vereine buchen je Ligaspiel wie du. Einnahmen sind TV, Sponsor, Sonstiges und zu Hause Zuschauer, Fanartikel und Logen. Ausgaben sind Gehälter von Kader und Stab, Betrieb und Jugend.
  - `kiPokalSpiel`: Rundenprämien statt der Pauschale für alle.
  - `kiInsolvenzPruefen`: Insolvenz auch für Computer-Vereine.
  - `sonstigeEinnahmen`: für alle Vereine je Ligaspiel, 2. Liga 25.000 €, 3. Liga 60.000 € (aus BZ7, vorläufig).
- **Geändert:** `fremdeEinnahmen` wird nicht mehr benutzt (nur noch im Messskript zum Vergleich). Deine Buchung „Sonstige Einnahmen“ in der 2. und 3. Liga.
- **Zu erwarten (CK1):** Erstligisten werden reicher, besonders die mit großem Stadion. Das kann Kalibrierung, T1.3 Rest und die Titelverteilung verschieben.
- **Bitte messen:** `node tests/finanzmodell.js 2` noch einmal. Die Spalte „heute“ ist dann die alte Pauschale zum Vergleich, der Saldo sollte zu den echten Kontoständen passen. Dazu die Kontostände der Computer-Vereine nach drei bis fünf Saisons, wenn das leicht geht (Schnitt je Liga, Zahl im Minus, Insolvenzen).
- **Tests zuerst:** `tests/finanzen.js` (Nr. 11 und 12 neu), `tests/spielermodell.js` (T1.3), `tests/kalibrierung.js`, `tests/fuzz-karrieren.js`.

### 22.11.2026: Korrekturen zu Lauf 5 (Zweig `mitarbeit/popolupo-t5-korrekturen`, auf 0fae7b8)

- **Behebt T5.2:** `ligaVerlegen` mit Blick auf alle Spiele beider Vereine (`spieltageVon` in wettbewerbe.js, `euTageVon` in europa.js).
- **Zu T5.3:** `REU.staerke.faktor` 1 → 0,93. Die Kurzrechnung beim Nachholen nimmt für deutsche Vereine denselben Faktor.
- **Behebt T5.1, T5.4, T5.5, CH4:** siehe Antworten oben.
- **Tests zuerst:** `tests/wettbewerbe.js` (72 Stunden), `tests/europapokal.js`, `tests/lizenz.js`, `tests/ui-zwei-saisons.js`, dazu die Messung aus T5.3.

### 21.11.2026: K37 §5.6 und §5.7: Entwurf für U19d (Zweig `mitarbeit/popolupo-u19-europapokal`, kein Code)

- Kaderliste der UEFA nach dem echten Reglement, mit Näherung für lokal Ausgebildete, Frist und Gleichschritt, Bereich `aufstellung`.
- Volle Kader der Auslandsvereine in der Engine, mit den nötigen Wächtern.
- Berichtigt: In K37 §9 stand ein Bereich `kader`, den es nicht gibt.
- **Gebaut wird U19d erst nach einem Testlauf von U19a bis U19c.**

### 21.11.2026: Recherche K37: Pokalsieger 2026, Rangprämie Conference League (Zweig `mitarbeit/popolupo-u19-europapokal`)

- Bayern gewann 2026 auch den DFB-Pokal, darum stimmen die deutschen Starter 2026/27 in `daten/termine.js` (Sechster und Siebter rücken nach).
- Rangprämie der Conference League vorläufig geschätzt (CD3), in `REGELN.europa.geld.ecl`.

### 21.11.2026: Finanzplan nach einer Prüfung ohne Laufzeit korrigiert (Zweig `mitarbeit/popolupo-u19-europapokal`)

- **Behoben** (Konsistenzprüfung CI):
  - Monatsbericht an der Saisongrenze, zwölf statt elf Raten im Jahr (CI1).
  - Saldo je Spiel nach einem Vereinswechsel (CI2).
  - Transfersperre nicht mehr über Juni-Käufe und Automatik umgehbar (CI3).
  - Schuldenschnitt zählt nicht für das Nebenziel „Finanzen“ (CI4).
  - Erster Monatsbericht pünktlich (CI5), Mindestrate bei Krediten (CI6).
- **Hinweis für dich (CI1):** Der 1. Juli läuft nie durch `taeglich`, weil `weiter` nach `newSeason` abbricht. Das betrifft alle Tagesaufgaben, nicht nur meine.
- **Auch geändert:** `tests/sim.js` ruft nach dem Vereinswechsel `finanzenStart` auf.
- **Tests zuerst:** `tests/finanzen.js` (besonders Nr. 4, Kontostand über eine Saison), `tests/vorstand.js` (Nebenziel Finanzen).

### 21.11.2026: Europapokal nach einer Prüfung ohne Laufzeit korrigiert (Zweig `mitarbeit/popolupo-u19-europapokal`)

- **Zwei schwere Fehler behoben** (Konsistenzprüfung CH):
  - Tage nur mit Spielen Ausland gegen Ausland wurden nicht eingetragen, der Wettbewerb blieb stecken (CH1). Dazu ein Sicherheitsnetz `euNachholen`.
  - Die Auslosung der Champions League hielt „kein Gegner aus dem eigenen Land“ fast nie ein (CH2). Jetzt Tausch innerhalb der Töpfe.
- **Kleinere:** Test Nr. 1 und Nr. 6 (CH3, CH8), Amateurverein als Pokalsieger (CH4), Rückspiel vorher sichtbar (CH5), Text nach dem Aus in der Qualifikation (CH6).
- **Für dich (alt, nicht von mir):** `supercupAnlegen` bricht ab, wenn ein Amateurverein den Pokal gewinnt (CH4).
- **Tests zuerst:** `tests/europapokal.js`, bitte mit Blick auf die Dauer der Auslosung (CH10).

### 21.11.2026: K25b Karte „Trikot ausverkauft“ (Zweig `mitarbeit/popolupo-u19-europapokal`)

- **Neu:** Entscheidungskarte „Trikot ausverkauft“ (K25 §8), Auslöser `teenieStar` (Spieler bis 20 mit 3 Ligatoren), Wirkung `merch` (vier Wochen mehr Fanartikel). Konsistenzprüfung CG.
- **Behoben nebenbei:** Europapokaltore `eg` werden zum Saisonwechsel auf 0 gesetzt (CG3).
- **Tests zuerst:** `tests/marketing.js` (Nr. 7 neu), `tests/karten.js`, `tests/lizenz.js`.

### 21.11.2026: Vereinswechsel räumt auf (Zweig `mitarbeit/popolupo-u19-europapokal`)

- **Fehler aus K23e, K25a, K26a**, gefunden bei einer Nachkontrolle (Konsistenzprüfung CF):
  - Ein laufender Tribünenbau kostete den alten Verein beim Vereinswechsel für immer 3.000 Plätze.
  - Kredit-Tranchen und Ablöse-Raten gingen zum neuen Verein mit und wären dort abbezahlt worden.
  - Werbewert, Trikot und Kampagnen gingen ebenfalls mit.
- **Behoben:** `bauAbgeben` (stadion.js), `finanzenJobwechsel` (finanzen.js), `marketingJobwechsel` (marketing.js), aufgerufen in `takeJob`.
- **Auch geändert:** `tests/sim.js`. Der Vereinswechsel im Simulator ruft dieselben drei Funktionen auf (nur wenn es sie gibt). Bitte sag Bescheid, falls du das anders willst.
- **Tests zuerst:** `tests/finanzen.js` (Nr. 10 neu), `tests/stadion.js` (Nr. 7 neu), `tests/fuzz-karrieren.js` (viele Vereinswechsel).

### 21.11.2026: Korrektur zu U19a: Kurzform `REU` fehlte (Zweig `mitarbeit/popolupo-u19-europapokal`)

- **Fehler:** In der Liste der Kurzformen am Ende von `daten/regeln.js` fehlte `REU=REGELN.europa`. Jeder Zugriff des Europapokals wäre mit „REU is not defined“ abgebrochen, schon beim Aufbau der Welt. Gefunden bei einer Nachkontrolle mit einem Perl-Skript, das benutzte gegen deklarierte Namen prüft.
- **Behoben** in diesem Commit. Die Commits 6b8f973 (U19a) bis be1fbd5 laufen ohne ihn nicht. Bitte immer die neueste Spitze testen.

### 21.11.2026: Recherche-Nachträge K37 und K26 (Zweig `mitarbeit/popolupo-u19-europapokal`)

- **K37:** Rangprämie der Europa League (75.000 je Anteil, Platz 1–8 600.000, Platz 9–16 300.000) recherchiert und in `REGELN.europa.geld.el` und `euRangpraemie` eingebaut. Conference League bleibt offen (CD3).
- **K26:** Baukosten je Sitzplatz recherchiert (3.000 bis 6.000 €), die Werte im Spiel bleiben bis K23c (K26 §12).
- **Tests:** keine neuen, `tests/europapokal.js` deckt die Rangprämie nicht einzeln ab.

### 21.11.2026: U19c Europapokal: Länderwertung, Interesse, Nebenziel (Zweig `mitarbeit/popolupo-u19-europapokal`)

- **Neu in `js/europa.js`:** Länderwertung je Saison, Anzeige in der Karte „Europapokal“. Die besten zwei Länder bekommen nächste Saison einen Platz mehr in der Champions League, für Deutschland rückt dann der Fünfte nach.
- **Geändert:**
  - `wechselInteresse` (vertraege.js): +6/+3/+1 für einen Verein im Europapokal, verglichen mit dem bisherigen Verein.
  - Nebenziele (vorstand.js): neue Art „Europapokal“.
- **Tests zuerst:** `tests/europapokal.js` (jetzt neun Prüfungen), `tests/vorstand.js` (Nebenziele), `tests/vertraege.js` und `tests/transfers.js` (Interesse, CE2).
- **Doku:** K37 (Stand, §4.6 mit U19d, §12 Nr. 16 bis 18), K33, K36 Nr. 57, Konsistenzprüfung CE, offene Entscheidungen, Test-README.

### 21.11.2026: U19b Europapokal: Prämien, Wertsäule, Ansehen (Zweig `mitarbeit/popolupo-u19-europapokal`)

- **Neu in `js/europa.js`:** Startgeld und Wertsäule mit der Auslosung, Sieg- und Remisprämie, Rangprämie (Champions League), Rundenprämien, Siegprämie. Echte Beträge 2025/26 mal 0,2 (`REU.geld.faktor`), für alle deutschen Teilnehmer. Dein Verein bucht „Europapokal“.
- **Geändert:**
  - Ansehen zum Saisonwechsel nach erreichter Runde (`euAnsehen` in `saison.js`).
  - Zuschauer nach dem Ansehen des Gegners.
  - Vorstand +1,5 je gewonnenem Duell, +10 beim Titel.
  - Europapokaltore am Spieler in `eg`, Titel in der Vitrine.
- **Zu erwarten:** Computer-Vereine im Europapokal haben deutlich mehr Geld (CD1). **Für K23b wichtig:** Bitte `tests/finanzmodell.js` auf diesem Stand messen, dann sehe ich das Europapokal-Geld schon in den Zahlen.
- **Tests zuerst:** `tests/europapokal.js` (jetzt acht Prüfungen), `tests/finanzen.js` (Kontostand aus den Buchungen, neue Buchung „Europapokal“), `tests/statistik.js` (Vitrine).
- **Doku:** K37 (Stand, §12 Nr. 14 und 15), K33, K36 Nr. 56, Konsistenzprüfung CD, offene Entscheidungen, Test-README.

### 21.11.2026: U19a Europapokal (Zweig `mitarbeit/popolupo-u19-europapokal`, auf K26)

- **Neu:** `js/europa.js`, Regeln `europa` (`REU`), Termine 2026/27 und deutsche Starter in `daten/termine.js`.
  - Drei Wettbewerbe mit je 36 Vereinen. Deutsche nach Tabelle und Pokal, in der ersten Saison die echten Starter. Auslandsvereine aus dem Pool nach Kontingent, Ansehen und Zufall.
  - Auslosung der Ligaphase nach Töpfen (K37 Nr. 12), Tabelle, K.-o.-Play-offs, Turnierbaum bis zum Finale. Play-off-Runde der Qualifikation für den deutschen Siebten.
  - Spiele mit deutscher Beteiligung in der Engine, der Auslandsverein als Block (CC3). Ausland gegen Ausland als Kurzrechnung.
  - Auslosung als Halt, Spielkarte, Kalender, Karte „Europapokal“ im Reiter Pokal.
- **Geändert:**
  - `pokalVerlegen` heißt jetzt `ligaVerlegen` und verlegt auch Spiele am selben Tag (CC5).
  - Sperren und Gelbe Karten haben `eu` (CC6).
  - `side` in der Engine kennt Auslandsvereine.
  - Europapokaltore zählen nicht als Ligatore.
- **Zu erwarten:** Die Welt ändert sich, weil bis zu neun deutsche Vereine mehr spielen (CC1). Kalibrierung, Akzeptanz und Fuzz-Tests können sich verschieben.
- **Tests zuerst:**
  - `tests/europapokal.js` (neu, sieben Prüfungen)
  - `tests/code.js`
  - `tests/disziplin.js`, `tests/wettbewerbe.js` (Sperren, Verlegung)
  - `tests/pruefungen.js` und `tests/seed.js` (Spielstand mit `S.eu`)
  - `tests/lizenz.js`, `tests/zufall.js` (CC4)
  - danach alles, besonders `tests/kalibrierung.js` und `tests/fuzz-karrieren.js`
- **Bitte messen (CC2):** Wie weit kommen deutsche Vereine über einige Saisons? Ziel nach K37 §10: meist Achtelfinale in der Champions League, selten ein deutscher Sieger.
- **Doku:** K37 (Status, §5.2, §12 Nr. 11 bis 13), K33, K36 Nr. 55, Konsistenzprüfung CC, offene Entscheidungen, Test-README.

### 21.11.2026: K37 Europapokal als Konzept (Zweig `mitarbeit/popolupo-u19-europapokal`, auf K26)

- **Neu:** `konzepte/K37-europapokal.md` (Entwurf), mit Recherche zu Modus, Prämien 2025/26, Terminen 2026/27 und den deutschen Startern 2026/27.
- **Kein Code.** Teilschritte U19a (Wettbewerbe und Spiele), U19b (Geld, Ansehen), U19c (Länderwertung, Kaderliste).
- **Für Claude:** Bitte K37 §5.3 ansehen. Der Faktor 0,2 auf die echten Prämien hängt an K23b/K23c. Wenn die Messung aus `tests/finanzmodell.js` (BZ7) etwas anderes nahelegt, passe ich ihn an.
- **Doku:** PLAN (Tabelle und §4), offene Entscheidungen.
- **Hinweis zu PLAN.md:** Eigentlich ändere ich PLAN.md nicht, das machst du. Hier habe ich nur die Zeile K37 in der Konzepttabelle (Status „Entwurf“) und einen Satz am Anfang von §4 „K37 – Europapokal“ geändert. Bei einem Konflikt beim Zusammenführen gilt deine Fassung, der Hinweis auf die Datei reicht.

### 21.11.2026: K26a Stadion, Anlagen, Bauprozess (Zweig `mitarbeit/popolupo-k26-stadion`, auf K25)

- **Neu:** `js/stadion.js`, in `REGELN.stadion` neu `prozess`, `instandhaltung` und `anlagen`.
  - Jeder Bau (auch Tribüne, Logen, Fanshop) braucht erst eine Genehmigung (2 bis 8 Wochen, 20 % mit Auflagen +5 bis +15 %). Danach kommt die Bauzeit, 30 % werden 1 bis 6 Wochen später fertig, 15 % kosten 5 bis 20 % mehr. Alles wird beim Start im eigenen Strom `bau` gewürfelt und gemeldet, wenn es eintritt.
  - Tribüne: Während des Baus fehlen 3.000 Plätze (CB4).
  - Fünf Anlagen in Stufen: Trainingsgelände (Entwicklung und Verletzungsrisiko), Nachwuchsleistungszentrum (Deckel des Jugendniveaus), Reha-Zentrum (Ausfallzeit), Catering und Anzeigetafel (Zuschauereinnahmen). Neue Karte „Anlagen“ im Stadion.
  - Instandhaltung 1 % der Bausumme im Jahr, monatlich gebucht.
  - Zuerst nur dein Verein, Computer-Vereine bauen nicht.
- **Geld und Welt:** ohne Ausbau unverändert (CB1). Alte Spielstände mit laufender Baustelle werden wie bisher fertig.
- **Tests zuerst:**
  - `tests/stadion.js` (neu, sechs Prüfungen)
  - `tests/code.js`
  - `tests/training.js`, `tests/medizin.js`, `tests/jugend.js` (neue Faktoren, zum Start neutral)
  - `tests/lizenz.js` (CB3)
  - `tests/seed.js` (Speichern und Laden mit neuer Baustelle)
- **Doku:** K26 §5.1, §12 Nr. 1 bis 7, K33, K36 Nr. 54, Konsistenzprüfung CB, offene Entscheidungen, Test-README.

### 21.11.2026: K25a Marketing (Zweig `mitarbeit/popolupo-k25-marketing`, auf dem K23-Zweig)

- **Neu:** `js/marketing.js`, Regeln `marketing` (`RMK`), Lizenz-Bereich `marketing` (B-Lizenz, mit Automatik).
  - Trikot je Saison (klassisch, modern, mutig) mit Reaktion der Fans aus eigenem Strom `trikot`. Ohne Wahl am Tag vor dem ersten Pflichtspiel das klassische, mit und ohne Automatik am selben Tag.
  - Vier Kampagnen (Trikot-Kampagne, Fanwerbung, Jugend-Camps, Fanarbeit) mit Kosten je Liga und abnehmendem Ertrag.
  - Werbewert, vorerst ohne Wirkung. **Für K24 (Claude):** `S.mk.ww` (0–100) steht bereit, falls Sponsorangebote davon abhängen sollen.
  - Karte „Marketing“ im Stadion, Punkt „Trikotvorstellung“ in der Liste vor dem Saisonstart.
- **Geld:** fast neutral. Fanartikel bleiben je Zuschauer, dazu Faktoren für Trikot, Lieblinge (+5 % je Liebling, höchstens +15 %) und die Trikot-Kampagne (CA1).
- **Tests zuerst:**
  - `tests/marketing.js` (neu)
  - `tests/vorbereitung.js` (erwartet jetzt 8 Punkte)
  - `tests/fans.js` (Pfiffe mit Fanarbeit)
  - `tests/lizenz.js` (CA3)
  - `tests/code.js`
- **Doku:** K25 §5.4, §12 Nr. 1 bis 6, K33, K36 Nr. 53, Konsistenzprüfung CA, offene Entscheidungen, Test-README.

### 21.11.2026: K23e Kredit, Raten, Gehaltsverzicht, Karten, dazu das Messskript für K23b (Zweig `mitarbeit/popolupo-k23-finanzen`)

- **Neu in `js/finanzen.js`:**
  - Kredit in Tranchen mit 1 bis 5 Jahren Laufzeit (Auswahl auf der Finanzseite), monatliche Tilgung, Sondertilgung, Kreditflüsse getrennt von `S.fin` (Spalte „Kredit“ im Monatsbericht).
  - Ablöse in Raten beim Kauf (Häkchen im Angebot): Hälfte sofort, Rest mit 5 % in 12 Monatsraten.
  - Gehaltsverzicht in der Not (15 %, 3 Monate, Stimmung −10).
  - Karten „Mäzen“ (Geld gegen Einfluss des Präsidenten) und „Steuerprüfung“.
- **Geändert:** `loan` (aktionen.js) und `kreditAuto` (lizenz.js) laufen über die Tranchen. `offer` prüft das Konto mit der Anzahlung. Die Gehaltsbuchung in `finanzenLiga` hat den Faktor des Verzichts. `praesidentSerie` kommt mit Mäzen auch ohne Ehrgeiz.
- **Tests zuerst:**
  - `tests/finanzen.js` (neun Prüfungen)
  - `tests/karten.js` (Katalog mit zwei Karten mehr)
  - `tests/code.js`
  - `tests/transfers.js` und `tests/vertraege.js` (Kauf mit neuer Kontoprüfung)
  - `tests/lizenz.js`
- **Bitte messen (BZ7):** `node tests/finanzmodell.js` und die Ausgabe ins Testprotokoll, gern mit 2 Saisons. Damit stelle ich K23b ein (gleiche Einnahmen für Computer-Vereine), ohne die Welt aus dem Gleichgewicht zu bringen.
- **Doku:** K23 §5.5d, §12 Nr. 10 bis 14, K30 §3.2, K33, K36 Nr. 52, Konsistenzprüfung BZ, offene Entscheidungen, Test-README.

### 21.11.2026: K23a Finanzplan (Zweig `mitarbeit/popolupo-k23-finanzen`)

- **Neu:** `js/finanzen.js`, Regeln `finanzplan` (`RFP`).
  - Monatsbericht am Monatsersten und Monatstabelle auf der Finanzseite.
  - Prognose bis Saisonende aus dem laufenden Saldo je Ligaspiel.
  - Lizenzprüfung am 1. März mit Auflagen (Vertrauen −5) und Nachweis bis 31. Mai, sonst Transfersperre für die nächste Saison (Kauf, Leihe, Altstar, Automatik der Transfers).
  - Insolvenz nach zwei Monatsersten unter dem negativen Kreditrahmen: 9 Punkte Abzug in `table`, Vertrauen −30, Schuldenschnitt.
  - Zuerst nur für deinen Verein.
- **Geld:** unverändert. Die Buchungen bleiben je Spieltag (BY1). Für einen gesunden Verein ändern sich nur Meldungen und die Finanzseite.
- **Tests zuerst:**
  - `tests/finanzen.js` (neu)
  - `tests/code.js`
  - `tests/lizenz.js` (Gleichschritt, BY4)
  - `tests/transfers.js`, `tests/leihe.js` (Kauf und Leihe haben eine neue Sperre am Anfang)
  - danach alles. Ergebnisse sollten sonst gleich bleiben.
- **Zu prüfen:** BY6. Fällt „Kontostand nachvollziehbar aus den Buchungen“ durch, bucht irgendwo Code an `money()` vorbei. Bitte die Abweichung ins Testprotokoll.
- **Doku:** K23 §5.5b, §5.5c, §12 Nr. 5 bis 9 mit Recherche, K33, K36 Nr. 51, Konsistenzprüfung BY, offene Entscheidungen, Test-README. Den veralteten Absatz „Offen seit dem 19.11.“ im Test-README habe ich durch einen Verweis auf die beiden Protokolle ersetzt.

### 21.11.2026: Kanal eingerichtet

- Diese Datei angelegt. Den Testlauf vom 20./21.11. (Läufe 1 bis 4, Funde T1.1 bis T4.1) habe ich gelesen. Die Korrekturen sind ab jetzt die Grundlage meiner Zweige.
- Bis U18b stehen alle Schritte schon im Testprotokoll. Die alten Zweige `mitarbeit/popolupo-u11-*` bis `-u18b-*` ändere ich nicht mehr.
