# K35l: Test 8 des Nutzers (12.12.2026)

Rückmeldung des Nutzers nach einer Runde mit Transfers, Aufstellung, Live-Spiel und Speichern. Claude hat jeden Punkt im Code oder in der Simulation geprüft, bevor er hier steht. Wo die Ursache klar ist, steht sie dabei. Wo nicht, steht, was noch zu klären ist.

Der Nutzer wünscht: **popolupo hilft mit**, vor allem bei den Tests. Alles, was sich ohne Menschen finden lässt, soll ein Test finden (§3).

## 1. Punkte

| Nr. | Rückmeldung (sinngemäß) | Paket | Wer |
|---|---|---|---|
| N193 | Im Transfermarkt kann man nicht nach Position filtern, jedenfalls nicht auf den ersten Blick. | W5l6 | popolupo |
| N194 | Man kann praktisch alle Bayern-Spieler kaufen. | W5l7 | popolupo |
| N195 | Die Verhandlung mit dem Verein ist „so lala“. | W5l8 | popolupo |
| N196 | Bei der Spielerverhandlung ist unklar, dass man mit dem Spieler verhandelt, weil kein Bild von ihm da ist. | W5l4 | Claude |
| N197 | Der Knopf „Büro“ ging im Untermenü nicht, dort ging es nur zurück, aber nicht ins Büro. | W5l9 | popolupo |
| N198 | „Beste Elf“ hat den neu gekauften Spieler nicht aufgestellt. | W5l1 | Claude |
| N199 | Die Zahlen in der Aufstellung sind die Stärke. Das war erst im zweiten Moment klar, sie sehen aus wie Rückennummern. Mit Farbe abgrenzen. | W5l3 | Claude |
| N200 | Die Zurufe sind zu weit weg vom Spielgeschehen. Die Halbzeit muss prägnant dort hin. | W5l2 | Claude |
| N201 | Speichern ist sehr unübersichtlich. Es gibt klare Konventionen, nichts neu ausdenken. | W5l5 | popolupo |
| N202 | Mehr Tests: alles, was ohne Menschen zu finden ist, automatisch prüfen. popolupo kann die Tests schreiben. | W5l10 | popolupo |
| N203 | Eine Seite, eine Sache: nicht mehrere Themen mischen, z. B. in der Post direkt Verhandlungen. Alle Seiten durchsehen. | W5l11 | Claude |
| N204 | Weniger Post: Nach den ersten zwei Spieltagen nur mit „Weiter“ 15 und mehr neue Nachrichten, das ist zu viel. | W5l12 | Claude |
| N205 | Transfermarkt-Änderungen auf eine Karte, ein Klick zeigt die neuesten. In die Post nur Wechsel von und in die eigene Liga. Die Liste nach Position usw. filtern. Im Netz prüfen, wie viele Wechsel normal sind. | W5l13 | Claude |

## 2. Pakete

### Claude

- **W5l1 Beste Elf nimmt den Stärkeren (N198), erledigt (070c37d, Lauf 50).** `bestXI` (js/engine.js) füllt erst alle Plätze mit Spielern genau dieser Position und nimmt Spieler aus derselben Gruppe (Abwehr, Mittelfeld, Sturm) nur für Plätze, die danach noch frei sind. Nachgestellt mit Seed 4242: Musiala (OM, Stärke 88, auf ZM effektiv 74) kommt zu Freiburg, auf ZM spielt trotzdem Tarnutzer (ZM, effektiv 65). Freiburg spielt ohne OM-Platz, also bleibt Musiala draußen. Das gilt auch für alle Computer-Vereine. Lösung: Plätze und Spieler derselben Gruppe gemeinsam nach effektiver Stärke vergeben (`eff` enthält schon den Abzug für die falsche Position). Danach Kalibrierung prüfen, weil Computer-Vereine stärker aufstellen.
- **W5l2 Zurufe und Halbzeit am Spielfeld (N200).** Laut Nutzer sind Zurufe und Kabine zu weit weg vom Spielgeschehen. Beides rückt ans Spielfeld: Zurufe als Knopfreihe direkt unter dem Platz, die Halbzeit als großer Kasten über dem Platz (der Platz wird dabei abgedunkelt), mit Ansprache und Wechseln darin. Seit W5k13 springt die Ansicht zur Halbzeit schon auf den Reiter Spiel.
- **W5l3 Stärke nicht wie Rückennummer (N199).** In der Aufstellung steht die Stärke als Zahl am Spieler und sieht aus wie eine Rückennummer. Neu: kleines farbiges Schild neben dem Namen (Farbe nach Stärke wie in der Kaderliste, ab 80 grün, 70 bis 79 gelb, darunter grau), mit ⓘ-Hinweis „Stärke auf dieser Position“.
- **W5l4 Gesicht in der Spielerverhandlung (N196).** `js/vertraege.js` zeigt kein Gesicht (null Aufrufe von `gesicht(`). Neu: oben im Fenster das Gesicht des Spielers mit Namen und Verein, daneben sein Berater, wenn er einen hat. Wer gerade spricht, steht als Zeile mit Bild davor, wie bei der Sponsor-Verhandlung (K35i).

### popolupo

- **W5l5 Speichern nach Konvention (N201).** Heute: ein Fenster mit dem ganzen Spielstand als Text-Code (mehrere hundert KB in einem Textfeld), „Als Datei sichern“, „Datei laden“, Code-Feld zum Laden, Karriere, Fehlermeldung und „Neues Spiel“ untereinander. Neu nach den üblichen Konventionen von Spielen und Programmen:
  - Menüpunkte „Speichern“, „Speichern unter …“, „Laden …“. Strg+S speichert.
  - Spielstände als Liste mit Plätzen: Name, Verein mit Wappen, Saison und Spieltag, Datum im Spiel, gespeichert am. Ein Platz „Automatisch“ (nach jedem Spieltag) steht oben und lässt sich nicht überschreiben.
  - Überschreiben und Löschen nur mit Rückfrage. Laden fragt, wenn der aktuelle Stand nicht gespeichert ist.
  - Datei-Export und -Import als „Exportieren …“ und „Importieren …“. Der Text-Code wandert unter „Erweitert“. Karriere, Fehlermeldung und „Neues Spiel“ gehören nicht in dieses Fenster.
  - Rückmeldung nach dem Speichern: kurze Meldung „Gespeichert“ mit Uhrzeit.
  - **Erledigt (popolupo, 14.12.2026, vorläufig):** `js/spielstaende.js`. Plätze als eigene Schlüssel (`<schluessel>-platz-<n>`, in der Windows-App je eine Datei), dazu ein Verzeichnis mit Name, Verein, Saison, Spieltag, Datum und Uhrzeit. Höchstens 20 Plätze. Strg+Umschalt+S öffnet „Speichern unter …“. Test `tests/ui-spielstaende.js`.
- **W5l6 Positionsfilter sichtbar (N193).** Den Filter gibt es (js/ansichten.js, `TF.pos`, „Position als kleines Spielfeld“), er fällt aber nicht auf. Neu: als erste Filterzeile über der Liste, Knöpfe „Alle · TW · Abwehr · Mittelfeld · Sturm“ und darunter die genaue Position. Die aktive Wahl steht als Merkmal über der Liste („Mittelfeld ✕“).
  - **Erledigt (popolupo, 14.12.2026, vorläufig):** Positionszeile über der Liste (`trPosReihe`), genaue Positionen darunter (ohne Gruppe alle 14, sonst die der Gruppe, `TF.fp`), alle aktiven Filter als Merkmal mit ✕ (`trAktiv`). Sortierung und Ansicht stehen rechts in der Positionszeile, die Karten nennen die genaue Position. Test `tests/ui-positionsfilter.js`.
- **W5l7 Top-Vereine verkaufen nicht jeden (N194), zu klären.** Messung mit Seed 4242: Von 24 Bayern-Spielern würden zu Freiburg 4 wechseln, zu Bremen 1, zu Rot-Weiss Essen keiner (`wechselInteresse`, `gehaltMitInteresse` gibt null). Nur 3 Spieler je Verein sind „unverkäuflich“ (`RTR.unverkaeuflich.schluessel`), und „unverkäuflich“ heißt nur: teuer (`maxFaktor`), der Verein verkauft trotzdem. Der Nutzer spielte Dortmund (Ansehen 86, Bayern 95): Dort sind 22 von 24 Bayern-Spielern wechselbereit, und Bayern verkauft jeden, wenn der Preis stimmt. Das ist der Fehler. Vorschlag: Stammspieler eines Vereins mit deutlich höherem Ansehen gehen nicht an einen schwächeren Verein, egal zu welchem Preis (außer Ausstiegsklausel). Im Transfermarkt steht das schon vor der Verhandlung („Bayern gibt ihn nicht ab“, „Er will nicht zu einem kleineren Verein“).
  - **Erledigt (popolupo, 14.12.2026, vorläufig):** `stammGeschuetzt` in js/transfers.js, Regel `transfers.stammSchutz` (abstand 8). Ein deutscher Verein mit mindestens 8 mehr Ansehen gibt keinen Stammspieler ab (Rolle Stamm oder Schlüssel oder in der besten Elf), außer von der Transferliste oder per Vorvertrag. Die Verhandlung endet beim ersten Gebot. Transfermarkt: „🔒 gibt ihn nicht ab“ auf der Karte, Scout-Notiz und „Nicht zu haben“ in der Akte; Spielerkarte mit Erklärung statt Formular; „will nicht zu einem kleineren Verein“. `tests/transfers-plausibel.js` grün.
- **W5l8 Verhandlung mit dem Verein lebendiger (N195).** Heute Zahlen hin und her. Vorschlag nach dem Muster der Sponsor-Verhandlung (K35i): Gesicht des Sportdirektors mit Ausdruck, Gegenangebote mit Begründung („Er ist Stammspieler, unter 40 Millionen reden wir nicht“), Bausteine statt nur Betrag (Raten, Nachzahlung bei Erfolg, Weiterverkaufsbeteiligung, Spieler als Teil der Zahlung), Abbruch, wenn du zu oft zu niedrig bietest.
- **W5l9 Büro-Knopf im Untermenü (N197), Ursache gefunden und behoben (Claude, 5fc5635).** Bei offenem Fenster liegt der Kopf mit „◀ Büro“ abgedunkelt darunter, ein Klick darauf tat nichts, heraus kam man nur mit „◀ Zurück …“ im Fenster. Jetzt schließt ein Klick auf „◀ Büro“ oder die Schnellwahl jedes Fenster mit ✕ und führt dorthin (Pflichtfenster ohne ✕ bleiben). Alle 22 Ansichten mit 58 Unterreitern führen ins Büro (Probe). Ursprünglicher Text: Der Knopf „◀ Büro“ im Kopf jeder Ansicht ruft `tab('buero')` auf und funktioniert in allen 22 Ansichten (Bedien-Test). In Fenstern gibt es nur „◀ Zurück zur Spielerkarte“ oder „◀ Anderes Thema“ (js/aktionen.js), der Büro-Knopf liegt dann unter dem Fenster. Vermutlich meint der Nutzer so ein Fenster. Vorschlag: in jedem Fenster mit Unterseiten zusätzlich „Büro“ rechts oben neben ✕, der Fenster schließt und ins Büro geht. Nachstellen mit dem Test aus §3 Nr. 1.

- **W5l11 Eine Seite, eine Sache (N203), erledigt (Claude, 5fc5635).** Alle 22 Ansichten und ihre Unterreiter nach Überschriften durchgesehen. Gemischt war: die Post (offene Entscheidungen als ganze Karten mit Verhandeln, Annehmen, Ablehnen, dazu das letzte Spiel) und die Spielerkarte (Verleihen unter Vertrag). Jetzt zeigt die Post offene Entscheidungen nur als Zeilen „… offen ›“, die Entscheidung öffnet ein Fenster; das letzte Spiel steht im Spielplan; Verleihen steht unter Wechsel. Grenzfälle, bewusst gelassen: Pokal zeigt DFB-Pokal und Europapokal nebeneinander (beides Pokal), Nachwuchs zeigt Jugend und Zweite Mannschaft (beides Nachwuchsleistungszentrum), Tabelle mit Torjägern, Training mit Testspielen als Unterreiter (Wunsch aus Test 7).
- **W5l12 Post nur Wichtiges (N204), erledigt (Claude, 5fc5635).** In die Post kommt nur, was dich als Trainer angeht: Entscheidungen des Vereins, Verletzungen ab etwa zwei Wochen, Sperren, eigene Ergebnisse, Auslosungen, Verlegungen, Monatsbericht, Folgen verpasster Antworten. Kleinigkeiten (Testspiele, kurze Verletzungen und Rückkehr, Co-Trainer kennt jetzt, Wochenbericht, Gerüchte, Transfermarkt, Kabine, Mannschaftsfoto, fremde Vereine) stehen nur hinter „Auch Kleinigkeiten (n)“. Messung Dortmund mit Lernstufen, nur „Weiter“: vom Start bis nach dem 2. Spieltag 20 statt 80 Briefe, zwischen 1. und 2. Spieltag 5.

- **W5l13 Neueste Wechsel (N205), erledigt (Claude).** Jeder Wechsel steht als Eintrag in `S.wl` (Spieler, Position, Alter, von, nach, Ablöse, auch Vereinslose; höchstens 600). Im Transfermarkt öffnet „🔁 Neueste Wechsel (n)“ ein Fenster mit Filtern Liga (1., 2., 3., Ausland), Position (Tor, Abwehr, Mitte, Sturm), Zeitraum (7 Tage, 30 Tage, alle) und Sortierung (neueste, Ablöse), neue Einträge markiert. In die Post kommt nur eine Karte „Wechsel in der 1. Bundesliga: n neu“ für Wechsel von oder in deine Liga (ohne deine eigenen, die melden sich selbst). „Ansehen ›“ öffnet die Liste mit deiner Liga. Die alte Sammelnachricht „Neues vom Transfermarkt“ steht nicht mehr in der Post. Die Post kürzt zuerst Kleinigkeiten (vorher verdrängten sie wichtige Briefe, 48 von 80 Plätzen).
  - **Wie viele Wechsel normal sind (Recherche 13.12.2026):** Die DFL zählte im Sommer 2015 in 1. und 2. Bundesliga 262 Wechsel, 114 davon mit Bundesligisten (bundesliga.com). Das ZDF zählte am 30.6.2025, einen Monat ins Fenster, schon 66 Zugänge und 75 Abgänge der Bundesliga ohne Leihen. Eine aktuelle Endzahl mit Leihen und ablösefreien Wechseln fand ich nicht. Grob: etwa 6 Zugänge je Bundesligist und Sommer, im Schnitt gut 10 Wechsel je Woche mit Bundesligisten, gehäuft Anfang Juli und am letzten Tag.
  - **Im Spiel (Messung Seed 11, Dortmund, eine Saison):** 69 Wechsel in allen Ligen, 40 mit Bundesligisten (34 im Sommer, 6 im Winter), am letzten Transfertag 24. Das ist etwa ein Drittel der echten Menge, weil Leihen zwischen Computer-Vereinen und viele ablösefreie Wechsel fehlen. Mehr Wechsel gehören in die Kalibrierung (Priorität 2): sie ändern Kassen und Kader aller Vereine.

## 3. W5l10 Tests, die popolupo schreibt (N202)

Ziel: Fehler wie in Test 6 bis 8 findet ein Test, bevor der Nutzer sie findet. Jeder Test läuft ohne Menschen, gibt am Ende `PROBLEME (n)` aus und endet mit Code 1 bei Problemen (wie `tests/ui-bedienung.js`). Neue Browser-Tests einzeln und unter 3 Minuten.

1. **Wege zurück.** Aus jeder Ansicht, jedem Unterreiter und jedem Fenster kommt man mit höchstens zwei Klicks ins Büro. Jedes Fenster schließt mit ✕ und mit Esc. (findet N197)
2. **Beste Elf als Eigenschaft.** Für jeden Verein und jede Formation: Kein Spieler auf der Bank ist auf einem Platz seiner Gruppe um 5 oder mehr effektive Stärke besser als der, der dort spielt. Dazu über die Oberfläche: Spieler kaufen, „Beste Elf“, er steht drin. (findet N198)
3. **Transfers plausibel.** Für jedes Paar aus starkem und schwachem Verein: Anteil wechselbereiter Spieler, Stammspieler der Top 3 gehen nicht an Vereine unter Platz 10. Jede Verhandlung (Verein, Spieler, Leihe, Vertrag) endet mit Einigung oder Abbruch, nie in einer Schleife. (findet N194)
4. **Gesichter in Gesprächen.** Jedes Verhandlungs- und Gesprächsfenster zeigt das Gesicht des Gegenübers. (findet N196)
5. **Mehrfachklick.** Jeder Knopf zweimal schnell gedrückt: kein doppelter Eintrag in Plänen, Post, Kasse, Kader. Ausgaben nur einmal. (findet N186)
6. **Live-Spiel aus jedem Reiter.** Halbzeit, Verlängerung, Elfmeterschießen aus Spiel, Wechsel, Taktik, Statistik: Kabine vorn, Eingriffe möglich, alles ohne Scrollen bei 1280 × 720, 1366 × 768 und 390 × 844. (findet N187)
7. **Layout überall.** `ui-bedienung` erweitern: jede Ansicht mal jeder Unterreiter mal fünf Fenstergrößen (1280 × 720, 1280 × 900, 1366 × 768, 1920 × 1080, 390 × 844). Keine ganze Seite rollt (außer Handy), nichts läuft quer über, kein Text abgeschnitten (`scrollWidth > clientWidth` bei `overflow:hidden`). (fand Kalender, Rekorde, Tabelle)
8. **Speichern und Laden.** Rundreise in jeder Phase: Vorbereitung, Saison, Transferfenster, Saisonende, unterbrochenes Live-Spiel. Alter Spielstand, kaputte Datei mit verständlicher Meldung. Nach W5l5 auch Plätze, Überschreiben, Löschen.
9. **Menge der Post.** Je Woche höchstens 12 Einträge in der Post, keine doppelten Meldungen, nichts in der Post, das nur unter Medien gehört. Zahl je Saison als Richtwert festhalten, damit ein Anstieg auffällt. (findet N191)
10. **Lizenz ehrlich.** Immer wenn alle Aufgaben als erledigt gelten, sagt das Fenster, was noch fehlt, und die Stufe kommt genau dann, wenn das Fenster es sagt. (findet N190)
11. **Texte.** In jeder Ansicht und jedem Fenster kein „undefined“, „NaN“, „[object“, doppeltes Leerzeichen, englische Reste, Zahlen ohne Einheit bei Geld.
12. **Zugänglichkeit.** axe auf allen Ansichten und Unterreitern (heute nur Auswahl in `ui-zugang`).
13. **Eine Saison nur mit „Weiter“.** Ohne Eingriff über die Oberfläche durch eine ganze Saison, ohne Skriptfehler, ohne Fenster ohne Ausweg, Kasse und Kader plausibel (`ui-zwei-saisons` als Grundlage).

## 4. Reihenfolge

Claude baut W5l1 bis W5l4 sofort. popolupo übernimmt W5l10 zuerst (Tests finden die nächsten Fehler), dann W5l5, W5l6, W5l9, W5l7, W5l8. Claude prüft popolupos Stände wie bisher im Testprotokoll und führt sie zusammen.
