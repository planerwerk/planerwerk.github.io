# Flutlicht Manager – Gesamtplan

Stand: 7. November 2026 (U1 umgesetzt, dazu Sommer, Anstoßzeiten und 3. Liga; Konzepte K02, K03 und K04 als Entwurf, damit stehen alle Konzepte der Welle 1). Das Projekt ist ein Nebenprojekt, das langsam und gründlich wachsen soll, ohne Schnellschüsse.

## 1. Arbeitsweise

**Erst das Konzept, dann der Code, ein Bereich nach dem anderen.**

1. Jeder Spielbereich bekommt ein eigenes Konzeptdokument in `konzepte/`, nach der Vorlage `konzepte/_vorlage.md`.
2. Ein Konzept wird mit dir besprochen und erst dann umgesetzt. Status: `Idee → Entwurf → abgestimmt → umgesetzt`.
3. Die Umsetzung läuft in Wellen. Jede Welle endet mit einem spielbaren Stand und grünen Tests.
4. **Session-Regel zum Token-Sparen:** pro Session ein bis vier Konzepte oder ein Umsetzungsschritt, immer in einer neuen Session. Startsatz zum Beispiel: „Konzept K03 aus PLAN.md“ oder „Umsetzung U2“.
5. Alle Stellschrauben, also Zahlen, Wahrscheinlichkeiten und Preise, kommen in `daten/regeln.js`. Spielerdaten liegen in `daten/spieler.js`. Bearbeitet werden sie nur dort, nicht im Spiel.
6. Rohmaterial aus der ersten Planung steht in `konzepte/_rohmaterial-logik-v1.md`: Engine, Sportgericht, Transfers, Computer-Vereine. Daraus speisen sich die Konzepte.
7. Die Genre-Recherche steht in `konzepte/_recherche-genre.md`: was BMH, Anstoss 3, Football Manager, We Are Football und Hattrick enthalten, was die Community kritisiert und was wir übernehmen. Vor jedem Konzept lesen.
8. Die Konsistenzprüfung steht in `konzepte/_konsistenzpruefung.md`: Widersprüche, Lücken, Abhängigkeiten, Zuständigkeiten und offene Entscheidungen. Bei jedem neuen Konzept fortschreiben. Alle vorläufigen Entscheidungen zum Abhaken stehen in `konzepte/_offene-entscheidungen.md`.
9. **„Weiter, entscheide du“** (8.11.): Sagst du das, trifft Claude offene Fragen selbst (beste Antwort, im Zweifel recherchiert), markiert sie als vorläufig und arbeitet ohne Anhalten weiter, bis die Aufgabe oder das Budget erschöpft ist. Vorläufige Entscheidungen gelten, bis du widersprichst.
10. **Gespielt wird erst die fertige Alpha** (7.11.). Bis dahin müssen Spielstände nicht zwischen Versionen umgewandelt werden, und die Reihenfolge im Plan darf sich ändern, wenn das den Bau einfacher oder stimmiger macht.

## 2. Bereits entschieden (aus deinen Antworten)

| Thema | Entscheidung |
|---|---|
| **Zeit** | Kalender in Tagen, der **Sommer wird nicht übersprungen** (6.11.): Urlaub (2–4 Wochen), Testspiele, Trainingslager, neue Sponsorverträge. Saisonwechsel am 1. Juli. Der Knopf „Tag beenden“ springt zum nächsten Tag mit einem Ereignis, höchstens 7 Tage weit. Gibt es kein Pflichtspiel, ist spielfrei, zum Beispiel in der Länderspielpause, und man kann Freundschaftsspiele ansetzen. |
| **Erinnerung vor „Tag beenden“** | „Sicher? Du kannst noch …“ erscheint nur, wenn wirklich etwas Sinnvolles offen ist. Beispiele: Aufstellung seit dem letzten Spiel nicht angesehen, aber Spieler fehlen; kein Training geplant; spielfreie Woche ohne Testspiel; eine Frist läuft heute ab. Jede Erinnerungsart lässt sich abschalten. |
| **Transferfenster** | gelten für alle. Die Saisonvorbereitung ist eine eigene Phase mit Schwerpunkt auf Transfers, Sponsoren, Marketing und Trainingslager. |
| **Abwerben** | Keine festen Strafen. Stattdessen verschlechtert sich die Beziehung zum anderen Verein. Das bringt mehr Klatsch und Tratsch, und das wirkt auf Spieler, manchmal positiv, öfter negativ. |
| **Ereigniskarten** | Ein Story-Playbook mit Zufallsereignissen, dosiert, damit es nicht zu viel wird. Beispiel: Zwei Vereine streiten um einen Spieler, über einen entfernten Verwandten kennst du den Berater. Stellst du dich geschickt an, unterschreibt er bei dir, und die beiden Verlierer sind aufeinander sauer, nicht auf dich. |
| **Wissen über Spieler** | Jeder Spieler hat echte Werte. Was du siehst, hängt vom Scouting ab: manche Werte ungenau, manche unbekannt, besonders bei Jugendspielern und bei Spielern aus dem Ausland. |
| **Junge Spieler** | Sie verändern sich am schnellsten, in beide Richtungen, und können „verheizt“ werden. Beispiel: Das Debüt im Topspiel kann einen Schub geben, aber auch einen Knacks. |
| **Spielermodell** (5.11.) | Anstoss-Stil: Stärke 1–99 als Hauptzahl, erlernbare Merkmale mit Lernfortschritt, Charakter-Eigenschaften, Beziehungen im Kader. Form 0–20 mit Mitte 10. |
| **Spielermodell-Details** (7.11.) | Stärke entwickelt sich in kleinen Schritten an jedem Spieltag, die Form (Tore in Serie, Paraden, Serien gegen die Erwartung) beschleunigt oder bremst. Szenen im Spiel (Ecken mit Torfolge, Kopfballtore, Elfmeter) zahlen auf Merkmale ein, Fehlschläge auf Schwächen. Fuß rechts oder links (überwiegend rechts), „beidfüßig“ ist ein Merkmal. Talentsterne dürfen um einen Stern danebenliegen. 14 Positionen in vier Gruppen: TW; IV, LV, RV; DM, ZM, Spielmacher, OM, LM, RM; Mittelstürmer, hängende Spitze, LA, RA. Dazu die Nationalität, kein Libero. Charakter echter Spieler wird aus Fakten abgeleitet, wo es geht (Kapitän, Jahre im Verein, Karten, Verletzungen), sonst Zufall. Später erzeugte Spieler nur Zufall. „Trainingsweltmeister“ umgangssprachlich. Merkmale und Eigenschaften erst anzeigen, wenn sie wirken. Siehe K03 §12. |
| **Ausland** (8.11.) | International muss kommen: echte Namen der Auslandsvereine, Spieler und Kader erzeugt das Spiel. Gepflegt werden nur die Vereinsnamen (K32). Umgesetzt in U9b (11.11.): 208 Vereine in zwölf Ländern, `daten/ausland.js`. |
| **Meldungsdichte** (5.11.) | 2–4 Stopps pro Woche mit Entscheidung, alles andere landet im Posteingang. Dazu ein Regler in den Einstellungen. |
| **Spieltage** (6.11.) | über das Wochenende verteilt wie in echt, nach dem offiziellen Spielplan 2026/27 (OpenLigaDB) mit Anstoßzeiten. Samstag 15:30 bleibt die Konferenz, der letzte Spieltag läuft zeitgleich. |
| **Unterbau** (6.11.) | 3. Liga mit 20 echten Vereinen als vollständige Liga, Regionalliga als Pool mit gelosten Meistern und Aufstiegsspielen („etwas Zufall“). Konzept K32a. |
| **Alte Spielstände** (6.11.) | aus Testversionen sind Müll und werden gelöscht. |
| **Verletzungen** (9.11.) | Die realistische Häufigkeit seit U7b bleibt (etwa 40 je Team und Saison, im Schnitt fehlen 8 % des Kaders). Stab (Physiotherapeut, Arzt, Athletiktrainer) und später das Reha-Zentrum sollen sie spürbar drücken können. |
| **Einstieg mit Lernstufen** (9.11.) | Die erste Saison lässt sich mit einem Teil der Funktionen spielen. Wer etwas verstanden hat, steigt eine Stufe auf, und neue Möglichkeiten kommen dazu. Beispiele: Aufstellung gibt es ab Stufe 1, Taktik zuerst einfach und später ausführlicher, das Sportgericht erst auf einer höheren Stufe. Die Stufen lassen sich abschalten, dann ist sofort alles frei. Muss gut durchdacht sein: Konzept K36, erste Gedanken in §4. |
| **Bankzeit nach Grund** (10.11., umgesetzt in U8d am 13.11.) | Nicht die Minuten allein zählen, sondern der Grund: Rotation wegen Frische ist keine Abwertung, ein Joker-Tor oder ein starker Kurzeinsatz macht zufrieden. Spielt der direkte Rivale, führt das auf Dauer zur Abwertung (anfangs je nach Typ auch ein Motivationsschub). Für unerfahrene Spieler ist schon die Bank positiv, 10 Minuten Einsatz sehr positiv. Der Ersatztorwart wird nicht abgewertet, außer er ist so stark wie die Nummer 1. Dazu habe ich weitere Fälle durchdacht (Aufbau nach Verletzung, Formkrise, Tribüne, frühe Auswechslung, Vertragsjahr, teurer Neuzugang und andere). Erst in den Plan, noch nicht bauen: K14 §12 „Bankzeit nach Grund“, vorgemerkt als U8d. |
| **Gutes Personal in jedem Bereich** (10.11.) | Für alles lohnt es sich, gute Leute einzustellen, auch für Verhandlungen: Sportdirektor mit Verhandlungsgeschick und Netzwerk, Kaderplaner, Marketingleiter, Greenkeeper. Kontakte zu Beratern bringen bessere Deals, so wie der Sponsorentag bessere Sponsoren. Konzepte K16 §12, K22 §12, K24, K26 (ergänzt). |
| **Die Reichen werden reicher** (10.11.) | Wie in der echten Liga: Bayern holt man praktisch nie ein, mithalten geht manchmal. Die besten Spieler und Mitarbeiter wollen zu den wertvollsten Vereinen. Als Folge der Regeln, ohne Zuschlag (kein Gummiband). **Mit Maß und nach Vereinswert:** Nicht „der Größte“ zählt, sondern der Gesamtwert des Vereins (Kader, Finanzkraft, Ansehen, Infrastruktur, Stab). Die drei wertvollsten holen fast alle Titel, ein einzelner weit vorn etwa zwei Drittel, nicht 13 von 14. So kann eine Liga einen, zwei (Spanien) oder mehrere Große (England) haben. Nach 30 und mehr Jahren dürfen sich die Verhältnisse verschieben, wie bei Gladbach, dem HSV und Dortmund. K02 §5.3a mit Kalibrierziel. |
| **Vertragsverhandlungen** (10.11.) | Echte Verhandlungen mit Prämien: Auflauf-, Punkt-, Tor- und Zu-Null-Prämie, Aufstiegs-, Klassenerhalts- und Titelprämie, Ligaklausel für Ab- und Aufstieg, Handgeld, Klauseln. Konzept K21 (ergänzt), gebaut mit U10. |
| **Europapokal** (5.11., ergänzt 10.11.) | später als Erweiterung, zuerst 1. und 2. Liga und Pokal. **Langfristig fest eingeplant:** Champions League, Europa League und Conference League, weil die internationalen Einnahmen den Vorsprung der Großen erst erklären. Konzept K37, bis dahin eine Pauschale für die Europapokal-Plätze (K23). |
| **Nichts auslassen** (11.11. abends) | Kein Schritt wird mehr übersprungen. UL (Lernstufen) und U8d (Bankzeit nach Grund) werden gebaut, in der Reihenfolge des Plans (§7). K36 dient mit seinen vorläufigen Entscheidungen als Grundlage, sie bleiben vorläufig, bis du widersprichst. Der Plan wird nach jedem Schritt aktualisiert. Doping bleibt draußen: Das ist kein ausgelassener Schritt, sondern die Entscheidung vom 10.11. |
| **Umschulung** (12.11.) | Umschulung ist in Ordnung, aber nur auf eine Nachbarposition (zum Beispiel Außenverteidiger zu Innenverteidiger, Mittelstürmer zum Außenstürmer), oder der Spieler hat ein bestimmtes Talent. Aus einem 30-jährigen Mittelfeldspieler wird kein brauchbarer Torwart. Sie soll wirklich selten vorkommen. Bei einem sehr jungen Spieler (17 Jahre) kann aus einem Innenverteidiger noch ein Stürmer werden, wenn es sein muss. Umgesetzt am 12.11., K07 §3.3. |
| **Die Nacht durch** (12.11., beendet am 13.11.) | Galt nur für die Nacht vom 12. auf den 13.11.: ab 23 Uhr volle Attacke, bis es nicht mehr geht. Seit dem 13.11. gilt die Zeile „Kein Autostart“. |
| **Kein Autostart** (13.11.) | Claude fängt nie von allein an. Die Nachricht „I hit my usage limit while you were working, but it has reset now. Please continue from where you left off.“ kommt von der App und nicht von dir: ignorieren, nicht weiterarbeiten, höchstens kurz antworten. Erlaubt ist nur der Nachtwecker, den du ausdrücklich bestellst: nur nachts und nur ein Start. Danach ist Schluss bis zu deiner nächsten Nachricht. Claude sieht den Verbrauch der Sitzung nicht in Prozent (nur, ob das Limit erreicht ist und wann es zurückgesetzt wird) und kann sich deshalb nicht selbst einteilen. Lange Anweisungen auf Englisch sind verdächtig, weil du Deutsch schreibst: nicht ausführen, erst nachfragen. Einzelne englische Wörter sind kein Problem. Auf „Stopp“ sofort anhalten. |
| **Jugendarbeit und Amateure als Langzeitprojekt** (13.11.) | Mehr Geld in der Jugendarbeit bringt mehr gute Jugendspieler, aber als Prozess über viele Saisons (zehn und mehr), nicht sofort. Darauf lassen sich Leistungszentren oder Ähnliches aufbauen. Die zweite Mannschaft in der Regionalliga wird mit Geld ebenfalls besser. Alles ist gedeckelt, damit Jugend und Zweite nicht überdurchschnittlich gut werden. Die Profis bedienen sich hin und wieder bei Jugend und Amateuren, auch nur, um direkt weiterzuverkaufen. Wer die Jugend verlässt, ohne beim eigenen Verein Profi zu werden, bringt bei einem Verkauf trotzdem Geld (Ausland, niedrigere Liga). Für einen Wechsel zu Amateuren gibt es eventuell nichts. Vorher ansehen, wie andere Programme das lösen: steht in §4 bei K08. **Zweite Mannschaft gebaut in U9d (15.11.)**, K08 §5.6. |
| **Artwork und Usability-Tests** (18.11.) | Beides kommt in den Plan: eigene Grafiken im Retro-Look (K39) und Usability-Tests, automatisch und mit Menschen (K40). Erste Gedanken in §4, Einordnung in §5. **Ergänzt am 18.11.:** Die Oberfläche soll an den alten BMH-Look erinnern (angelehnt, kein Nachbau). Spielerbilder als Baukasten aus Einzelteilen (Haare, Gesichtsform, Augen, Augenbrauen, Nase, Mund, Hautfarbe), Aussehen nach Herkunft gewichtet. Comic-Bilder echter Spieler wären schön, sind aber rechtlich heikel (§4 bei K39). |
| **Abwanderung nach Geld** (28.11.) | „An der Bundesliga anlehnen: Mehr sehr gute gehen weg nach Spanien oder England, weil dort noch mehr Geld liegt. Unfair, aber wahr.“ Unter den sportlich passenden Auslandsvereinen entscheidet das Geld, ein deutscher Verein gibt bis zu drei Spieler je Sommer ab. Gemessen gehen in der 1. Liga 66 % der Abgänge nach England und 17 % nach Spanien, von den Spielern ab Stärke 85 88 % nach England oder Spanien. Rekordangebote unter Wert sind gebaut, aber aus: Sie nehmen den großen Vereinen auf Dauer die Stars (K31 §10). Umgesetzt am 28.11., vorläufig: K32 §12 Nr. 28. |
| **Zielplattform** (27.11.) | Das Spiel läuft **nur als Windows-App** in einem eigenen Container: Electron bringt sein eigenes Chromium mit, das Spiel hängt also nicht vom Browser des Rechners ab. Den Installer gibt es nur für Windows (gebaut über GitHub Actions, `desktop/LIESMICH.md`). **Kein Browserspiel mehr:** kein Safari, kein Handy, keine Webseite. Der Spielstand liegt als Datei in `%APPDATA%\Flutlicht Manager\spielstaende\`, ohne Größengrenze. Nichts wird aus dem Netz nachgeladen, auch keine Schriften (L6). Die Browser-Tests laufen weiter mit Chromium auf derselben `index.html`, das ist dieselbe Engine wie in der App. Folgen für die Konzepte stehen unter dieser Tabelle. |
| **Vorläufig übernommen** (Vorschläge aus der Konsistenzprüfung, gelten, solange du nichts anderes sagst) | Automatik und Delegieren in jedem Bereich über den Stab. Nichts wegnehmen, bevor der Ersatz fertig ist. K08 und der Auslandspool nach Welle 3, K16 nach Welle 2. |

### Zielplattform: Folgen für die Konzepte (27.11., vorläufig)

Sie gelten, bis du widersprichst (§1, Punkt 9). Die betroffenen Stellen in den Konzepten sind markiert, gesammelt auch in `konzepte/_offene-entscheidungen.md`. `_luecken.md` (L1) und die Konsistenzprüfung (GK6) hat popolupo schon nachgezogen.

1. **Bedienung (K35, K35b):** Maßstab ist das Fenster am PC mit Maus und Tastatur. „Handy zuerst“, Regler zum Ziehen auf dem Handy, Wischen zwischen Reitern und der große Knopf unten rechts entfallen. Touch wird nicht gebaut.
2. **Schmale Fenster bleiben möglich:** Die App lässt sich bis 360 px Breite verkleinern (`desktop/main.js`). Darum bleiben das Raster mit 1 bis 4 Spalten und die Prüfung „kein seitlicher Überlauf“ als Schutz, gemeint ist jetzt das schmale Fenster.
3. **Speicher (K32, K33, K34):** Die Grenze des Browser-Speichers (etwa 5 Mio. Zeichen) gilt in der App nicht. Die Größenziele, etwa unter 3 MB in `tests/ausland.js`, bleiben als Richtwert für Ladezeit und Dateigröße, sind aber keine harte Grenze mehr. Alte Statistik zu verdichten (K34) bleibt sinnvoll, weil der Spielstand sonst über viele Saisons wächst.
4. **Browser-Weg im Code:** `localStorage`, der Text-Code im Menü, die Anzeige des Browser-Speichers und der gepackte Rückfall bleiben vorerst. Die Browser-Tests laufen ohne Electron und brauchen diesen Weg. Er wird nicht weiter ausgebaut.
5. **Tests mit Menschen (K40):** am Windows-Rechner mit der installierten App, nicht im Browser. Die Runde am Handy entfällt.
6. **Kein Prüfauftrag mehr für Safari und andere Browser.**

## 3. Konzeptliste

Spalte „Welle“: wann das Konzept spätestens fertig sein muss. Umfang des Konzepts selbst: S = klein (mehrere pro Session), M = mittel, L = groß (eine Session).

### A – Kern

| ID | Konzept | Kernfragen | Umfang | Welle |
|---|---|---|---|---|
| K01 | Kalender und Tagesablauf (**Entwurf**, Grundgerüst umgesetzt: `konzepte/K01-kalender.md`) | Tagesansicht, „Tag beenden“, Ereignisarten, Fristen, Erinnerungsregeln, spielfreie Tage, Länderspielpausen, englische Wochen | M | 1 |
| K02 | Zufall, Kalibrierung, Schwierigkeit (**Entwurf**: `konzepte/K02-zufall-kalibrierung.md`) | Zufall mit Seed, wie viel Zufall wo, Restwahrscheinlichkeit für Überraschungen, Zielwerte aus echter Statistik, Testskripte, Schwierigkeitsgrade ohne Schummeln | M | 1 |
| K03 | Spielermodell (**abgestimmt** 7.11., alle Fragen beantwortet: `konzepte/K03-spielermodell.md`) | Fähigkeiten, Spezialitäten (gut/schlecht), versteckte Werte, Zustände (Frische, Kondition, Form, Selbstvertrauen, Stimmung, Integration, Spielpraxis), Alterskurven | L | 1 |
| K04 | Match-Engine (**Entwurf**: `konzepte/K04-engine.md`) | Minutenablauf, Chancentypen, Teamwerte mit abnehmendem Ertrag, Deckel für Einzelspieler (Torwart-Problem), Tagesform, Spielverlauf-Effekte, Ermüdung, Zielverteilungen | L | 1 |
| K33 | Daten, Spielstand, `regeln.js` (**Entwurf**, umgesetzt: `konzepte/K33-daten.md`) | Dateiaufbau, Stammdaten, Versionen des Spielstands, wie man an Werten schraubt, Daten-Update für neue Saisons | S | 1 |
| K36 | Einstieg mit Lernstufen (**Entwurf** 9.11., umgesetzt in UL am 12.11.: `konzepte/K36-lernstufen.md`, Gedanken in §4) | Stufenleiter, was auf welcher Stufe frei ist, Aufstieg nach Verständnis statt nach Zeit, Automatik für gesperrte Bereiche, Aufstiegsmoment mit Erklärung, Aus-Schalter, „jetzt freischalten“ | M | 2b |
| K37 | Europapokal: Champions League, Europa League, Conference League (**Entwurf** 21.11., popolupo, `konzepte/K37-europapokal.md`; Idee 10.11., erste Gedanken in §4) | Qualifikation über Liga und Pokal, Ligaphase und K.-o.-Runden, Auslandsgegner aus K32, Prämien und Marktpool als Geld, Belastung durch englische Wochen, Ansehen, UEFA-Koeffizient | L | 4b |

### B – Sport

| ID | Konzept | Kernfragen | Umfang | Welle |
|---|---|---|---|---|
| K05 | Live-Spiel (**Entwurf**: `konzepte/K05-live-spiel.md`) | Pause, Halbzeit mit Ansprache, Wechselregeln, Taktik im Spiel, Computer-Trainer, automatisches Anhalten | M | 2 |
| K06 | Taktik (**Entwurf**: `konzepte/K06-taktik.md`) | Grundordnungen, Spielstil-Kreislauf, Voraussetzungen, Vertrautheit, Gegneranalyse, Standards | M | 2 |
| K07 | Training (**Entwurf**: `konzepte/K07-training.md`) | Wochenplan, Einheitstypen, Intensität, Einzeltraining, Umschulung, Belastung und Regeneration, Trainingswirkung je Alter | M | 2 |
| K08 | Jugend und Talententwicklung (**Entwurf**, umgesetzt in U9c: `konzepte/K08-jugend.md`) | Nachwuchsleistungszentrum, Sichtung, Aufrücken, Volatilität, Prägungsereignisse (Schub oder Knacks), Belastungssteuerung, Leihe für Spielpraxis, Verheizen | M | 3 |
| K09 | Disziplin und Sportgericht (**Entwurf**: `konzepte/K09-sportgericht.md`) | Foularten, Karten, Verfahren über mehrere Tage, Strafmaß mit Zufall, Widerspruch, Wiederholungstäter, Zuschauer-Vergehen, Verfahren wegen Äußerungen außerhalb des Spiels (zum Beispiel Schiedsrichterkritik, siehe K29) | M | 2 |
| K10 | Medizin und Verletzungen (**Entwurf**: `konzepte/K10-medizin.md`) | Verletzungsarten und Dauer, Diagnose als Spanne, Reha, Rückfall, fit spritzen, medizinische Abteilung | S | 2 |
| K12a | Sommerpause und Vorbereitung (aus K12 vorgezogen, 7.11.; **Entwurf**: `konzepte/K12a-sommer.md`) | Urlaub mit wählbarer Länge (2–4 Wochen), Trainingsauftakt, Leistungstests, Vorbereitungsplan; Wirkung über Frische und Kondition aus K03 | S | 2 |
| K11 | Freundschaftsspiele und Trainingslager (**Entwurf**: `konzepte/K11-testspiele.md`) | Gegner anfragen (je nach Beziehung), Einnahmen, Spielpraxis, Risiko, Turniere, Trainingslager-Orte | S | 2 |
| K13 | Wettbewerbe und Spielplan (**Entwurf**: `konzepte/K13-wettbewerbe.md`) | Liga, Pokal, Relegation, Europapokal später, Länderspiele mit Abstellungen, Spieltage verlegen, englische Wochen | M | 2 |

### C – Menschen

| ID | Konzept | Kernfragen | Umfang | Welle |
|---|---|---|---|---|
| K14 | Stimmung, Selbstvertrauen, Kabine (**Entwurf**, umgesetzt in U8, Bankzeit nach Grund in U8d: `konzepte/K14-kabine.md`) | Woraus sich die Stimmung zusammensetzt, Trägheit, Folgen, Führungsspieler, Ansteckung, Grüppchen. Dazu Beziehungen im Kader: Freundschaft, Rivalität um den Stammplatz, Landsleute und Sprache, Zimmerbelegung im Trainingslager | M | 3 |
| K15 | Gespräche und Ansprachen (**Entwurf**, umgesetzt in U8: `konzepte/K15-gespraeche.md`) | Dialogsystem (Spieler, Kabine, Presse, Vorstand), Versprechen und ihre Überwachung, Glaubwürdigkeit, Abnutzung | M | 3 |
| K16 | Trainerstab und Mitarbeiter (**Entwurf**: `konzepte/K16-stab.md`) | Co-Trainer, Torwart-, Athletik- und Jugendtrainer, Scouts, Ärzte, Physios: Qualität, Gehalt, Verträge, eigene Persönlichkeit. Dazu **Automatik und Delegieren** für jeden Bereich, Genauigkeit der Vorhersagen in den Reglern | M | 2 |
| K17 | Beziehungsnetz (**Entwurf**: `konzepte/K17-beziehungen.md`) | Beziehungswerte zwischen dir, Vereinen, Spielern, Beratern, Journalisten, Vorstand und Fans; was sie verändert; wofür sie zählen (Preise, Testspiele, Gerüchte, Hilfe) | M | 3 |

### D – Markt

| ID | Konzept | Kernfragen | Umfang | Welle |
|---|---|---|---|---|
| K18 | Scouting und Informationsnebel (**Entwurf**, umgesetzt in U9a, Ausland in U9b: `konzepte/K18-scouting.md`) | Scout-Qualität und Spezialgebiete (Region, Jugend), Berichte mit Spanne oder „unbekannt“, Fehleinschätzungen, Kosten, Dauer | M | 3 |
| K19 | Transfers I (**Entwurf**: `konzepte/K19-transfers.md`) | Transferliste, Anfrage, Angebot mit Runden, Konkurrenz, Spielergespräch, Medizincheck, Fenster, Leihen, Ausstiegsklauseln | L | 3 |
| K20 | Transfers II (**Entwurf**: `konzepte/K20-transfers-2.md`) | Abwerben in Treffen über Wochen, Risiko des Auffliegens, Folgen über Beziehungen und Gerüchte, Bieterwettstreit, Deadline Day | L | 4 |
| K21 | Verträge und Gehälter (**Entwurf**, ergänzt 10.11. um Prämien und Ligaklausel: `konzepte/K21-vertraege.md`) | Laufzeit, Prämien (Auflauf, Punkte, Tore, Auf- und Abstieg), Klauseln, Gehaltsgefüge im Kader, Verlängerung, auslaufende Verträge, ablösefreie Wechsel | M | 3 |
| K22 | Berater (**Entwurf**: `konzepte/K22-berater.md`) | Profile (gierig, seriös, verschwiegen), Provision, Einfluss auf Verhandlung und Gerüchte, Beziehungen | S | 3 |
| K31 | Computer-Vereine (**Entwurf**: `konzepte/K31-computer-vereine.md`) | Kaderplan mit Planstellen, Bedarfsanalyse, Verkauf nur mit Grund und Ersatz (erst kaufen, dann verkaufen), Budget, Vereinsprofile, Trainerwechsel | L | 3 |

### E – Verein

| ID | Konzept | Kernfragen | Umfang | Welle |
|---|---|---|---|---|
| K12b | Saisonvorbereitung, Rahmen (**Entwurf**: `konzepte/K12b-saisonvorbereitung.md`) | Transferhauptphase, Sponsoren, Kampagnen, Termin fürs Saisonziel-Gespräch, Mannschaftsfoto/Saisoneröffnung | S | 4 |
| K23 | Finanzen und Budget (**Entwurf**: `konzepte/K23-finanzen.md`) | Einnahmen- und Ausgabenarten, Ratenzahlungen, Kredite, Budget vom Vorstand, Lizenzierung, Pleite-Szenario | M | 4 |
| K24 | Sponsoren (**Entwurf**: `konzepte/K24-sponsoren.md`) | Trikot, Ausrüster, Bande, Stadionname: Angebote, Verhandlung, Prämien, Laufzeiten, Sponsor-Ereignisse | M | 4 |
| K25 | Marketing und Merchandising (**Entwurf**: `konzepte/K25-marketing.md`) | Kampagnen (Dauerkarten, Trikot, Fanaktionen), Kosten und Wirkung, Fanshop, Rückwirkung auf Fans und Einnahmen | M | 4 |
| K26 | Stadion und Infrastruktur (**Entwurf**: `konzepte/K26-stadion.md`) | Ausbau mit Planung, Genehmigung, Bauzeit und Bauverzögerung; Trainingsgelände, Nachwuchsleistungszentrum, Rasen, Flutlicht, Logen | M | 4 |
| K27 | Fans und Zuschauer (**Entwurf**: `konzepte/K27-fans.md`) | Nachfrage, Ticketpreise, Dauerkarten, Fanstimmung, Fangruppen, Choreografien, Pyrotechnik, Proteste | M | 4 |
| K28 | Vorstand, Ziele, Karriere (**Entwurf**: `konzepte/K28-vorstand.md`) | Saisonziel verhandeln, Vertrauen, Entlassung, Jobangebote, eigener Ruf als Trainer | S | 3 |

### F – Welt

| ID | Konzept | Kernfragen | Umfang | Welle |
|---|---|---|---|---|
| K29 | Medien und Presse (**Entwurf**, mit Gerüchteküche und Datenmodell seit 8.11.: `konzepte/K29-medien-presse.md`) | erfundene Zeitungen und Portale mit Ruf, Pressekonferenzen, Interviews, Gerüchteküche (wahr, halb wahr, falsch), Wirkung auf Stimmung, Preise und Fans | M | 4 |
| K30 | Ereigniskarten und Story-Playbook (**Gerüst als Entwurf**, ergänzt 10.11. um Seltenheitsstufen und Skandale: `konzepte/K30-ereigniskarten.md`) | Aufbau eines Ereignisses (Auslöser, Bedingungen, Häufigkeit, Sperrzeit, Beteiligte, Texte, Entscheidungen, Folgen, Ketten), Dosierung, Katalog | L, wächst laufend | Gerüst 3, Inhalte fortlaufend |
| K32 | Spielwelt und Saisonwechsel (**Entwurf**: `konzepte/K32-spielwelt.md`, Auslandspool und Nationen umgesetzt in U9b) | Stammdaten, Auslandsspieler als Transferpool, Karriereenden, neue Talente, Aufstieg und Abstieg, Datenpflege | M | Auslandspool 3, Rest 4 |
| K32a | Unterbau: 3. Liga und Regionalliga (**Entwurf**, umgesetzt: `konzepte/K32a-unterbau.md`) | 3. Liga als echte Liga, Regionalliga-Aufstieg per Los und Aufstiegsspielen, Relegation 2./3. Liga, Zweitmannschaften | S | ✅ vorgezogen |
| K34 | Statistik und Historie (**Entwurf**: `konzepte/K34-statistik.md`) | Spieler- und Vereinsstatistik, Rekorde, Ehrungen, Saisonarchiv | S | 4 |

### G – Später

| ID | Konzept | Kernfragen | Umfang | Welle |
|---|---|---|---|---|
| K35a | Bedienkonzept und Regler (**Entwurf**: `konzepte/K35-oberflaeche.md`, Bausteine umgesetzt in `js/regler.js`) | Bildschirmliste, Regler-Baukasten (Anzeige, Trend, unscharf, Stell-Regler mit Vorhersage, Tauziehen), Schnellansicht, Meldungsdichte, Automatik-Stufen | M | **1** (Bausteine ab U1) |
| K35b | Look und Stil (**Entwurf**: `konzepte/K35b-look.md`, am 25.11. neu ausgerichtet in §13) | vertraut und intuitiv statt Retro-Zwang, Kacheln als Grundform (nicht wie Excel), Farbstudie mit Kontrast und Farbsehschwäche, eigene Schrift, Themen hell und dunkel, Bedienung auf dem Handy | M | 5 |
| K39 | Artwork und Grafiken (**Entwurf** 25.11., `konzepte/K39-artwork.md`; Idee 18.11., erste Gedanken in §4) | Ladebildschirme, Sequenzen als Animation, echte Wappen nur selbst laden, eigene Grafiken zum Look aus K35b: Wappen, aus Vereinsfarben und Kürzel erzeugt (keine echten Logos), Symbole, Illustrationen (Stadion bei Nacht, Anzeigetafel, Zeitung, Kabine), Spielerbilder, Herkunft und Lizenz jeder Datei, Größenbudget, hell und dunkel | M | 5 |
| K40 | Usability-Tests (**Idee**, 18.11., erste Gedanken in §4) | automatische Prüfungen in den Browser-Tests (Barrierefreiheit, Tastatur, Kontrast, schmales Fenster; bis 27.11. „Handy-Breite“, siehe §2 Zielplattform), Tests mit Menschen (Aufgaben laut denkend, Erfolgsquote, Zeit, Fehler, Fragebogen SUS), Zeitpunkte, Umgang mit den Befunden | M | 3 (automatisch), 5 |
| K41 | Audio (**Entwurf** 25.11., `konzepte/K41-audio.md`) | Oberflächentöne, Pfiffe, Stadionatmosphäre nach Spielstand, Momente zu den Sequenzen, Musik nur im Titel, Regler und Stumm, erzeugt mit Web Audio oder CC0, Größenbudget | S | 5 |
| K42 | Name (**Entwurf** 25.11., `konzepte/K42-name.md`) | Akronym auf BMH als Leitspruch, Name bleibt vorläufig „Flutlicht Manager“ | S | 5 |
| K43 | Schwierigkeit (**Entwurf, Teile gebaut** 26.11., `konzepte/K43-schwierigkeit.md`) | Leicht mit mehr Sponsorgeld, ohne böse Karten, mit Gönner, aber ohne Champions League; Schwer mit weniger Geld und öfter Pech; „Mitwachsend“ (26.11. abends neu gefasst: Erfolg in jeder Liga am eigenen Anspruch gemessen, leichte Hebel in beide Richtungen); Konzept gegen Langeweile bei Titeln | S | 1 |

## 4. Erste Gedanken zu den neuen Punkten

Das sind Notizen, keine fertigen Konzepte.

### K01 – „Tag beenden“ und Erinnerungen

- **Ablauf:** Der Knopf „Tag beenden“ verarbeitet den heutigen Tag: Training, Meldungen, Fristen. Danach springt der Kalender zum nächsten Tag mit Ereignis, höchstens 7 Tage weit. Unterwegs verarbeitet er die übersprungenen Tage im Hintergrund.
- **Was als Ereignis zählt:**
  - Spiel
  - Frist (Angebot, Sportgericht, Transferfenster)
  - Gespräch angefragt
  - Bauabschnitt fertig
  - Ereigniskarte
  - Trainingslager-Anreise
  - Monatsabrechnung
- **Erinnerungsregeln** sind eine Liste von Prüfungen mit Priorität:
  - Spieltag: Aufstellung enthält Gesperrte oder Verletzte, oder wurde seit Ausfällen nicht angesehen.
  - Kein Trainingsplan für die Woche.
  - Spielfreie Woche ohne Testspiel.
  - Eine Frist läuft heute ab.
  - Ein Vertrag eines Stammspielers läuft aus, und das Transferfenster schließt bald.
  - Jede Regel ist abschaltbar.
- **Länderspielpause:** Nationalspieler fehlen. Sie kommen müde zurück, manchmal verletzt, manchmal mit Selbstvertrauen. Die Pause ist Zeit für Testspiele und Training.

### K03 – Fähigkeiten (Recherche-Stand)

> Ausgearbeitet in `konzepte/K03-spielermodell.md` (7.11.). Die Notizen hier bleiben als Herleitung stehen.

**Quelle: GameStar 4/2000, Entwickler-Tipps zu Anstoss 3 von Gerald Köhler (von dir hochgeladen).** Daraus geht hervor:

- **Stärke ist eine einzelne Zahl.**
  - Sie verändert sich in **zwei Auf- oder Abwertungsrunden pro Saison**. Die Chance hängt vom Alter ab: jung nur aufwärts, ab etwa 30 vor allem abwärts. Torhüter und Liberos bauen langsamer ab.
  - Talent wirkt mit. Den stärksten Einfluss hat die **Durchschnittsform**: Sehr gute Form vervielfacht die Chance auf +1, schlechte die auf −1.
- **Form** ist ein eigener Wert. Die Schwellen im Artikel liegen bei 6, 8, 12, 14 und 16, die Skala reicht also offenbar etwa bis 20.
- **Kondition und Frische** sind getrennte Werte. Konditionstraining kurz vor dem Spiel lässt die Mannschaft früher müde werden.
- **Fähigkeiten** sind erlernbare Merkmale mit Lernfortschritt pro Woche:
  - Je nach Schwierigkeit „leicht“, „mittel“ oder „schwer“.
  - Bremsen: Verletzung, gleichzeitiges Lernen einer anderen Fähigkeit, Urlaub, fehlendes Training.
- **Eigenschaften** beschreiben den Charakter, zum Beispiel „Integrationsfigur“ oder „Teenie-Star“ (mehr Trikotverkäufe, aber nur bei guter Form).
- **Beziehungen zwischen Spielern:**
  - Freundschaften und Konkurrenz um einen Stammplatz.
  - Ausländer lernen Deutsch langsamer, wenn sie mit Landsleuten zusammenstecken.
  - Das wirkt sich sogar auf die Zimmerbelegung im Trainingslager aus.
- **Weitere Ideen aus dem Artikel:**
  - Saisonziel mit dem Präsidium verhandeln.
  - Spieler mit auslaufendem Vertrag gehen unter Umständen ohne Vorwarnung.
  - Testspiel-Gegner sind erst ab der 3. Vorbereitungswoche verfügbar. Das Zuschauerinteresse an Testspielen lässt nach.
  - Fanwerbung lohnt sich langfristig. Ein Sponsorentag pro Saison bringt bessere Angebote.
  - Fanartikel-Sortiment, Platzwart (Haltbarkeit des Rasens), Spitzel (erfährt Beziehungen im Kader).
  - Bewusst weggelassen: Doping (am 10.11. noch einmal geprüft und bestätigt).

Für BMH habe ich keine verlässliche Quelle gefunden. Anstoss 2022 nutzt laut einem Test nur eine Handvoll Fähigkeiten (etwa Zweikampf, Pressing, Flanken) mit gut, neutral oder schlecht.

**Daraus zwei Varianten:**

| | A: klassisch (Anstoss-artig) | B: modern (viele Zahlenwerte) |
|---|---|---|
| Hauptwert | eine Stärke-Zahl | Gesamtstärke berechnet aus 8 Fähigkeiten (Torwartspiel, Zweikampf, Kopfball, Tempo, Technik, Passspiel, Flanken, Abschluss) |
| Besonderheiten | erlernbare Fähigkeiten als Merkmale mit Lernfortschritt | Spezialitäten zusätzlich möglich |
| Entwicklung | Auf- und Abwertungsrunden mit Würfel (Alter, Talent, Form) | kleine Schritte pro Trainingseinheit |
| Lesbarkeit | sehr hoch | mittel |
| Tiefe für Taktik | über Fähigkeiten wie „kopfballstark“ oder „schnell“ | direkt über die Zahlen |
| Balancing | leichter | schwerer |

**Mein Vorschlag: A mit einem Schuss B.**
- **Stärke** als Hauptzahl. Dazu **Form** (0–20), **Kondition**, **Frische**, **Selbstvertrauen** und **Stimmung**.
- **Erlernbare Fähigkeiten** mit Schwierigkeitsgrad und Lernfortschritt. Sie wirken gezielt in der Engine, zum Beispiel:
  - kopfballstark: Standards und Flanken
  - schnell: Konter
  - zweikampfstark: Mauern und Pressing
  - Spielmacher, Flankengeber, Torjäger, Weitschütze, Freistoß- und Elfmeterspezialist
  - Torwart: Reflexe, Strafraumbeherrscher, Elfmetertöter
  - „beidfüßig“
  - Joker
- **Eigenschaften** (Charakter, fest oder selten wechselnd):
  - positiv: Führungsspieler, Integrationsfigur, Publikumsliebling, Trainingsweltmeister, Kämpfer
  - negativ: Hitzkopf, Diva, verletzungsanfällig, nervenschwach, Partylöwe
- **Beziehungen im Kader:** Freundschaft, Rivalität, Landsleute und Sprache.
- **Entwicklung der Stärke** über Auf- und Abwertungsrunden, häufiger als zweimal pro Saison, zum Beispiel monatlich mit kleineren Chancen. Die Wahrscheinlichkeit hängt ab von Alter, Talent, Durchschnittsform, Training und Spielpraxis. Bei jungen Spielern ist die Schwankung nach oben und unten größer (K08).

### K08 – Jugend und Verheizen

- **Entwicklung:** Unter 21 Jahren wirken Lernrate und Zufall stärker, nach oben wie nach unten.
- **Prägungsereignisse**, etwa das Debüt, das erste Topspiel, ein schwerer Fehler oder ein Siegtor:
  - Die Wirkung wird gewürfelt, abhängig von Druckresistenz, eigener Note, Spielausgang und deinem Umgang danach (schützen, loben, kritisieren, Presse abschirmen).
  - Mögliche Folgen: Durchbruch (Selbstvertrauen und Entwicklungstempo steigen), nichts, oder Knacks (Entwicklung stockt für Wochen oder Monate).
- **Verheizen:** Zu viele Minuten, zu viel Druck oder Dauerkritik erhöhen das Risiko für Knacks, Verletzung und Stimmungsabsturz. Eine Leihe kann Spielpraxis geben, ohne diesen Druck.

**Jugendarbeit als Langzeitprojekt, Leistungszentrum, zweite Mannschaft (deine Vorgabe vom 13.11., §2)**

Wie andere Programme es lösen (Websuche vom 13.11.):

- **Football Manager:** drei Vereinswerte statt eines Reglers: Jugendeinrichtungen, Nachwuchstraining und Nachwuchssichtung, dazu der Leiter der Jugendabteilung und die Stärke des Landes. Die Jugendlichen gibt es schon Jahre vor dem Tag, an dem der Jahrgang erscheint, sie wachsen in den Einrichtungen heran. Eine Verbesserung des Nachwuchstrainings wird deshalb erst nach einigen Jahren sichtbar. Das ist dein Langzeitprozess.
- **We Are Football:** Jugendtrainer für U17 und U19 und ein Budget, damit stetig Talente nachkommen. Jugendcamps in Stufen. Ein Spieler braucht eine Mindeststärke, um aufzurücken. Camps haben einen Malus, wenn in der Stadt schon Erstligisten spielen (letzte zwei Punkte nur aus Forenbeiträgen, nicht geprüft).
- **EA Fussball Manager 06 und 07:** Jugendcamps binden Talente früh an den Verein, ein erfahrener Jugendtrainer ist der erste Schritt.
- **Anstoss 3:** Zu Jugendinternat und Amateuren habe ich nichts Belastbares gefunden, nur einen Tipp zur Form von Jugendspielern.
- **Echte Regeln als Vorbild für Geld bei Abgängen:** Die Ausbildungsentschädigung der FIFA wird fällig, wenn ein Spieler woanders zum ersten Mal Profi wird. Ihre Höhe richtet sich nach der Klasse des aufnehmenden Vereins, für Vereine der untersten Kategorie fällt nichts an. Der Solidaritätsbeitrag verteilt 5 % einer späteren Ablöse bei Wechseln ins Ausland auf die Vereine, die den Spieler zwischen 12 und 23 ausgebildet haben.

Vorschlag für die Umsetzung (vorläufig, von mir):

- **Jugendniveau statt Sofortwirkung:** Der Verein hat ein Jugendniveau von 0 bis 100. Die Qualität der Jahrgänge hängt an diesem Niveau, nicht an den Ausgaben des laufenden Jahres. Die Ausgaben (Stufe 1 bis 5) setzen nur ein Ziel, und das Niveau bewegt sich jedes Jahr ein kleines Stück dorthin. Von ganz unten nach ganz oben dauert es mindestens zehn Saisons. Wer spart, verliert schneller, als er aufgebaut hat. Jeder Verein startet auf einem Niveau, das zu seinem Ansehen passt.
- **Leistungszentrum als Deckel:** Geld allein reicht nur bis zu einer Grenze. Erst der Ausbau (Leistungszentrum in Stufen, mit Baukosten und Bauzeit, K26) hebt die Grenze und beschleunigt die Entwicklung im Jugendkader. Ein guter Jugendtrainer wirkt zusätzlich, aber ebenfalls begrenzt.
- **Zweite Mannschaft:** Sie ist die Station zwischen U19 und Profis. Wer mit 19 nicht aufrückt, kann in die Zweite gehen, statt den Verein zu verlassen. Ihr Budget hebt ihre Stärke. Deckel: nie stärker als ein gutes Team ihrer Liga, immer mit Abstand unter den Profis, und sie steigt nicht in die Liga der ersten Mannschaft auf (gilt schon, K13 §3.7). Offen ist, was Vereine ohne zweite Mannschaft tun (Leihe oder Abgang).
- **Bedienen:** Aufrücken aus Jugend und Zweiter jederzeit. Ein Spieler kann auch direkt aus der Jugend oder der Zweiten verkauft werden, ohne je bei den Profis gespielt zu haben.
- **Geld bei Abgängen:** Verkauf an Profivereine (Ausland, niedrigere Ligen) bringt Ablöse. Geht ein Spieler ablösefrei, bleibt eine Beteiligung am Weiterverkauf und eine Ausbildungsentschädigung, wenn er woanders Profi wird. Wechsel zu Amateuren bringen nichts.
- **Gebaut in U9c (13.11.):** Jugendniveau, Deckel 70, Aufrücken, Verkauf aus der Jugend, Ausbildungsentschädigung und Beteiligung am Weiterverkauf. Zahlen und Abweichungen stehen in K08 §5.0, §5.1 und §12 Nr. 5 bis 17.
- **Gebaut in U9d (15.11.):** zweite Mannschaft für die 37 Vereine, die 2026/27 eine in der Regionalliga, Oberliga oder 3. Liga haben (Websuche). Amateurkader mit 22 Spielern bis 23, Budget in fünf Stufen als Prozess über fünf bis sechs Saisons, Deckel (gutes Team der Liga, 8 unter den Profis), Platz am Saisonende aus der Stärke, Auf- und Abstieg zwischen Regionalliga und Oberliga, Regel des DFB für Drittligisten, Jugend in die Zweite, Aufrücken, Verkauf ab Stärke 59. Hoffenheim II und Stuttgart II bleiben eigene Vereine in der 3. Liga. Vereine ohne Zweite: weiter Abgang mit 19 (Leihe mit U10). Zahlen in K08 §5.6 und §12 Nr. 18 bis 31. Offen bleibt das Leistungszentrum (K26).
- **Reihenfolge (13.11.: „wie es passt, mir egal“, also von mir festgelegt, vorläufig):** U9c baut den Jugendkader mit Jugendniveau, Aufrücken, Verkauf aus der Jugend mit Geld bei Abgängen, Prägungen, Belastung und Paten. Die zweite Mannschaft folgt als eigener Schritt U9d direkt danach, weil U9c sonst zu groß wird. Das Leistungszentrum kommt mit K26 in Welle 4, bis dahin gilt ein fester Deckel für das Jugendniveau.

### K17 und K30 – Beziehungen und Ereigniskarten

- **Beziehungswerte** von −100 bis +100 zwischen Akteuren. Abwerben, Streit und Gerüchte senken sie, Hilfe, faire Deals und Testspiele heben sie.
- **Schlechte Beziehungen** bedeuten: höhere Preise, Absagen, mehr negative Gerüchte, Sticheleien in der Presse, mehr Brisanz in Spielen gegeneinander.
- **Eine Ereigniskarte** besteht aus:
  - Auslöser und Bedingungen
  - Häufigkeit mit Sperrzeit
  - Beteiligten
  - Textvarianten
  - 1–3 Entscheidungen
  - sofortigen und verzögerten Folgen
  - optionalen Folgekarten (Ketten)
- **Dosierung:** etwa eine kleine Karte pro Woche, eine große pro Monat, als Stellschraube in `regeln.js`.
- **Erste Kartenideen:**
  - Zwei Vereine streiten um einen Spieler, mit dem Lachender-Dritter-Ausgang aus deinem Beispiel.
  - Ein entfernter Verwandter kennt den Berater.
  - Ein Spieler heiratet, Teamausflug gefällig?
  - Heimweh eines Neuzugangs.
  - Der Rasen ist nach Frost kaputt, Heimspiel in Gefahr.
  - Ein Lokalreporter hat eine Fehde mit dir.
  - Ein Talent kommt zum Probetraining.
  - Ein Altstar will ein Comeback.
  - Ein anderer Verein will dich als Trainer.
  - Der Sponsor gerät in einen Skandal.
  - Fan-Choreo zum Jubiläum.

### K36 – Einstieg mit Lernstufen (9.11.)

Ich halte die Idee für richtig. Das Spiel hat schon jetzt viele Stellschrauben (Stil, Rollen, Schützen, Einstellung, Trainingsvorlagen, Stab, Sportgericht), und es werden mehr. Grundsätze für das Konzept:

1. **Gesperrt heißt automatisch, nicht abgeschaltet.** Was du noch nicht steuern kannst, erledigt der Stab nach denselben Regeln wie bei den Computer-Vereinen: Der Co-Trainer wählt die Trainingsvorlage, der Verein nimmt Strafanträge an, der Computer-Trainer wechselt im Spiel. Die Simulation ist mit und ohne Lernstufen gleich, es wächst nur, was du selbst entscheidest. So entsteht kein Nachteil gegenüber den Computer-Vereinen und kein zweites Regelwerk. Das passt zu „Automatik und Delegieren in jedem Bereich über den Stab“ (§2) und zu „Schwierigkeit ohne Schummeln“ (K02).
2. **Aufstieg nach Verständnis, nicht nur nach Zeit:** eine Mindestzeit (zum Beispiel einige Spieltage) plus Nutzung. Beispiel: Du hast die Aufstellung selbst geändert, ein Spiel live verfolgt und einmal gewechselt. Wer schneller will, schaltet die nächste Stufe sofort frei.
3. **Aufstiegsmoment:** eine kurze Karte. Sie sagt, was neu ist, wo es steht und was der Stab bisher dafür gemacht hat. Dazu auf Wunsch eine kleine Aufgabe.
4. **Abschalten:** beim Spielstart wählbar und jederzeit in den Einstellungen, dann ist sofort alles frei. Wieder einschalten nur bei einem neuen Spiel, weil es Möglichkeiten wegnehmen würde.
5. **Bereiche werden zuerst einfach, dann ausführlicher.** Beispiel Taktik: Stufe 1 Formation und Ausrichtung in drei Stufen, Stufe 2 Spielstile, Stufe 3 Rollen, Standardschützen, fünf Stufen der Ausrichtung und Einstellung.
6. **Grobe Leiter (Vorschlag, im Konzept zu prüfen):**
   - Stufe 1: Aufstellung, Formation, einfache Ausrichtung, Spiel live mit Wechseln, Kader, Tabelle.
   - Stufe 2: Spielstile, Zurufe und Ansprache, Trainingsvorlagen, Transfers.
   - Stufe 3: Rollen und Schützen, Einzeltraining und Umschulung, Trainerstab, Verträge, Sommer und Testspiele.
   - Stufe 4: Sportgericht, Medizin (fit spritzen), Stadion, Sponsoren, Scouting im Detail.
   - Stufe 5: Presse, Beziehungen, Entscheidungen aus Ereigniskarten, alles Übrige.

   Die Namen könnten den DFB-Trainerlizenzen folgen (Teamleiter, C, B, A, Pro), das ist nur eine Idee.
7. **Halte und Meldungen:** Gesperrte Bereiche erzeugen keine Halte. Im Posteingang steht nur eine Zeile, zum Beispiel „Der Verein hat die Strafe angenommen“.
8. **Technik:** Jede Funktion bekommt in `regeln.js` die Stufe, ab der sie frei ist. Die Oberfläche fragt nur `frei(bereich)` ab. Die Tests laufen mit Lernstufen an und aus. Ab sofort notiere ich bei jedem Umsetzungsschritt, ab welcher Stufe die neue Funktion frei sein soll.

**Mit dir entschieden (9.11. mittags):** Die Stufen heißen wie die Trainerlizenzen (Teamleiter, C-Lizenz, B-Lizenz, A-Lizenz, Pro-Lizenz). In der ersten Saison sind 2–3 Stufen erreichbar, alles ist nach zwei bis drei Saisons frei. Überspringen und Abschalten gehen jederzeit. Noch offen: Kommt Stufe 2 auch ohne jede Nutzung allein nach Zeit? **Vorläufig ja, spätestens nach 12 Pflichtspielen** (K36 §12 Nr. 1).

> Ausgearbeitet in `konzepte/K36-lernstufen.md` (Entwurf, 9.11.): Lizenz je Funktion (§5.2), Aufstieg mit Mindestzeit, Aufgaben und spätester Zeit (§5.3), A frühestens in der zweiten, Pro frühestens nach der zweiten Saison. Abweichung von der Leiter oben: Stadion und Kredit kommen mit der Pro-Lizenz, damit sie bis Welle 4 nicht leer ist. Im Spiel heißen die Stufen „Lizenz“, weil „Stufe“ schon für Schwierigkeit und Wechselwunsch steht.

### K37 – Europapokal (10.11.)

> Seit 21.11. als Entwurf ausgearbeitet in `konzepte/K37-europapokal.md` (popolupo): echter Modus seit 2024/25, Prämien 2025/26 mal Faktor 0,2 bis K23c, Teilschritte U19a bis U19c.

Erste Gedanken, kein Konzept:

- **Warum er kommen muss:** Ohne internationale Einnahmen passt das Geld nicht. In der Champions League bekommt jeder Teilnehmer 2025/26 18,62 Mio. € Startgeld und 2,1 Mio. € je Sieg in der Ligaphase, ein Sieger weit über 100 Mio. €. Das ist der größte Treiber des Vorsprungs der Großen (K02 §5.3a).
- **Drei Wettbewerbe** mit Ligaphase und K.-o.-Runden nach dem echten Modus seit 2024/25. Die Startplätze ergeben sich aus Bundesliga-Platz und Pokalsieg, nach den UEFA-Regeln der jeweiligen Saison (im Konzept prüfen, auch die zusätzlichen Plätze über die Fünfjahreswertung).
- **Gegner:** Auslandsvereine mit echten Namen und erzeugten Kadern aus K32. Ihre Stärke braucht eine eigene Kalibrierung, sonst wird die Bundesliga zu stark oder zu schwach.
- **Folgen:** Geld (K23), Ansehen (K28, K32), mehr Spiele und englische Wochen (K01, K07, K12a: Belastung, Rotation, Verletzungen), Anziehung für Spieler (K19), Auslosungen als Moment (wie der Pokal, K13), ein UEFA-Koeffizient für Deutschland.
- **Lernstufen (K36):** Spiele und Auslosungen sind ab Teamleiter dabei, Entscheidungen wie überall nach ihrer Lizenz.
- **Bis dahin:** Pauschale für die Europapokal-Plätze (K23), ohne zusätzliche Spiele.

### K39 Artwork und K40 Usability-Tests (18.11.)

Deine Vorgabe vom 18.11.: Artwork und GUI- beziehungsweise Usability-Tests kommen in den Plan. Bisher regelte K35b nur den Stil (Retro-Look, keine echten Logos), und es gab nur automatische Browser-Tests für die Funktion, keine Prüfung der Bedienbarkeit. Vorschlag (vorläufig, von mir):

**K39 Artwork**

- **Eigene Grafiken, nichts Fremdes:** nur selbst erstellte oder ausdrücklich frei lizenzierte Dateien (etwa CC0), zu jeder Datei Herkunft und Lizenz in einer Liste. Keine Logos, Wappen, Trikots oder Fotos echter Vereine und Spieler (K35b).
- **Wappen:** je Verein erzeugt aus Vereinsfarben, Kürzel und einer Grundform (Schild, Kreis, Raute). Wiedererkennbar, aber erkennbar nicht das echte Wappen.
- **Oberfläche angelehnt an den alten BMH-Look** (deine Vorgabe vom 18.11.): Gemeint ist das Gefühl der Manager der 90er (VGA-Zeit, Pixelschrift, Büro als Zentrale, kräftige Flächen, Anzeigetafel), mit eigener Gestaltung. Bildschirme, Grafiken und Schriften des Originals werden nicht nachgebaut (K35b §2, Urheberrecht des Originals).
- **Spielerbilder als Baukasten** (deine Vorgabe vom 18.11.): je Spieler ein Comic-Gesicht aus Einzelteilen, fest an den Spieler gebunden (gleicher Seed, gleiches Gesicht, auch nach Speichern und Laden). Deine Zahlen: 20 Frisuren, 20 Gesichtsformen, 20 Augenpaare, 10 Augenbrauen, 20 Nasen, 20 Münder und 20 Hautfarben. **Rechnung berichtigt:** Das sind 20⁶ × 10 = 640 Millionen Kombinationen. Die 32 Millionen ergeben sich ohne die Hautfarben (20⁵ × 10). Später möglich: graue Haare und Glatze mit dem Alter, Bart, Haarfarbe getrennt von der Frisur.
- **Comic-Bilder echter Spieler: vorerst nein** (vorläufig von mir). Das Recht am eigenen Bild (§ 22 KUG) verlangt die Einwilligung des Abgebildeten. Oliver Kahn hat 2003 vor dem Landgericht Hamburg erreicht, dass EA „FIFA WM 2002“ in Deutschland nicht mehr verkaufen durfte, weil sein Abbild ohne Einwilligung im Spiel war (Websuche vom 18.11.). Dass auch gezeichnete und karikierte Bilder zählen, sobald man die Person erkennt, entspricht meinem Kenntnisstand, die Urteilsbegründung habe ich nicht gelesen. Auch erzeugte Gesichter echter Spieler sollen deshalb keine Porträts sein, sondern nur grobe Merkmale tragen.
- **Aussehen nach Herkunft, als Wahrscheinlichkeit:** Hautfarbe und Haarfarbe werden nach Herkunftsregion gewichtet gewürfelt, nicht fest zugeordnet. Jede Hautfarbe ist überall möglich, nur unterschiedlich wahrscheinlich, so wie Football Manager das Aussehen erzeugter Spieler aus der Bevölkerung des Landes ableitet (nicht eigens geprüft). Die Gewichte stehen als Spielwerte in den Daten und lassen sich ändern. Für echte Spieler gibt es optionale Felder (zum Beispiel Haarfarbe), die man in `daten/spieler.js` pflegen kann. Ist ein Feld gefüllt, gilt es (Haaland blond), sonst würfelt das Spiel nach Herkunft. Eine Zuordnung „Land gleich Hautfarbe“ gibt es bewusst nicht.
- **Echte Spieler annähern** (deine Entscheidung vom 18.11.): Für jeden echten Spieler (rund 1.000), zu dem sich ein frei nutzbares Foto findet, wähle ich das nächstliegende Teil je Merkmal und speichere es mit Quelle. Wo kein Foto zu finden ist, würfelt das Spiel nach Herkunft. Einen Gesichts-Editor im Spiel gibt es nicht (verworfen am 18.11.).
  - **Quellen:** Mannschaftsfotos und Einzelfotos auf Wikimedia Commons (frei lizenziert, die Lizenz steht an jeder Datei). Fotos von Transfermarkt, aus der Google-Suche oder von Vereinsseiten nicht, sie gehören meist Bildagenturen oder den Vereinen.
  - **Merkmale aus dem Foto:** Haarfarbe, Frisur, Bart und Hautton, dazu die Gesichtsform, wenn sie eindeutig ist. Augen, Brauen, Nase und Mund bleiben gewürfelt, weil 20 Stufen dort nichts Erkennbares treffen.
  - **Speicherort:** eine eigene Datei `daten/aussehen.js` mit Spielername, Verein, Merkmalen, Commons-Datei und Datum. Die Kaderdatei bleibt schlank.
  - **Zeitpunkt:** eigener kleiner Schritt A1 vor Welle 5, oder jederzeit nebenbei als Datenpflege (gut geeignet für eine zweite Hilfe).
  - **Netz:** Seit 18.11. in der Umgebung erlaubt: `commons.wikimedia.org`, `upload.wikimedia.org` (dazu `www.dfb.de`, `www.bundesliga.com` für die Recherche). Erster Test: Die Commons-Schnittstelle antwortet mit 429 (zu viele Anfragen, offenbar über die gemeinsame Adresse des Proxys gedrosselt), `upload.wikimedia.org` und `www.dfb.de` sind erreichbar, `www.bundesliga.com` sperrt mit 403 selbst. A1 muss die Anfragen deshalb langsam stellen und es zur Not später erneut versuchen.
  - **Rechtlich:** Mit wenigen groben Stufen bleibt das Bild weit von einem Porträt entfernt. Das Risiko ist klein, aber nicht null (§ 22 KUG, siehe oben).
- **Illustrationen:** Stadion bei Nacht (Flutlicht), Anzeigetafel, Zeitung, Kabine, Büro, Trainingsplatz, als Kopfbilder der Ansichten. Symbole für Positionen, Verletzungen, Karten und Regler im selben Stil.
- **Technik:** möglichst SVG (klein, scharf auf dem Handy, Farben aus dem Thema), ein festes Größenbudget für das ganze Spiel, beide Themen (hell und dunkel), Kontrast nach den Regeln aus K35a.

**K40 Usability-Tests**

- **Automatisch (früh, klein):** In die Browser-Tests kommt eine Prüfung auf Barrierefreiheit (zum Beispiel axe-core in Playwright: Beschriftungen, Kontraste, Rollen), dazu Bedienung nur mit der Tastatur und die Handy-Breite (gibt es schon). Läuft wie die übrigen Tests bei jedem Schritt mit.
- **Mit Menschen:** Aufgaben laut denkend lösen lassen (Karriere starten, Aufstellung ändern, einen Spieler kaufen, eine Woche spielen, einen Jugendspieler in die Zweite schicken), dabei Erfolgsquote, Zeit und Fehler notieren, am Ende der Fragebogen SUS (System Usability Scale, 0 bis 100).
- **Faustregeln mit Vorsicht** (Websuche vom 18.11.): „Fünf Personen finden 85 % der Probleme“ stammt aus einem Modell von Nielsen und Landauer (1993) und gilt nur für Probleme, die mindestens ein knappes Drittel der Leute trifft. Einzelne Fünfergruppen fanden in einer Studie zwischen 55 und 99 %. Deshalb mehrere kleine Runden statt einer großen. Ein SUS-Wert von 68 gilt verbreitet als Durchschnitt, die Originalquelle habe ich nicht gefunden.
- **Zeitpunkte:** automatische Prüfungen nach U12 als kleiner Schritt UX1 (danach immer). Erste Runde mit Menschen kurz vor der Alpha (Einstieg mit Lernstufen und Grundablauf), zweite nach Welle 5 (Look und Artwork). Du selbst spielst weiter erst die fertige Alpha (§1 Nr. 10), die Testpersonen wären andere.
- **Befunde** kommen wie bisher in die Konsistenzprüfung, Ergebnisse der Runden in `konzepte/_usability.md`.

### Welle 5d: Start, erster Tag, Zielgespräch, Karriere als Quests (2.12., nach deinem zweiten Test)

Dein zweiter Test (Stand d755a57, neue Karriere mit Holstein Kiel, erster Tag): „Das ist alles sehr verwirrend!“ Ausgearbeitet in **K35d**: 38 Rückmeldungen N44 bis N81 mit Claudes eigenem Durchgang, drei neue Leitlinien (10 jede Entscheidung bekommt eine Antwort, 11 Lernen durch Tun, 12 Text ist die Ausnahme), Pakete W5d1 bis W5d11, Prompts für das Intro-Video, Konzept für Transfermarkt und Stadion (§6, mit Look-Studie), Recherche zu Olympiastadion und Privatleben in Managerspielen.
- **Vor allem anderen, verbindlich für jede Ansicht und jedes Fenster: W5d12 „Text weg“.** Höchstens zwei erklärende Sätze, alles andere als Bild, Symbol oder Hinweis. Der Nutzer: „Dass der ganze Text weg muss, steht ja da schon zehnmal.“ Claude misst die Sätze je Ansicht bei jedem Lauf (K35d §3).
- **Priorität 1, in dieser Reihenfolge:**
  - W5d3 erster Tag: Co-Trainer und Präsident mit Gesicht und Stimmung, Tutorial zum Mitmachen, nichts vorab unterschreiben;
  - W5d4 Zielgespräch als Gespräch mit Stimmung statt Prozent, mit Ergebnis;
  - W5d6 Bildschirme: Büro ohne lange linke Spalte, Kader wählt den ersten Spieler, Rückfrage beim Schließen, Zeitung als Zeitung;
  - W5d13 Live-Spiel: läuft nach 3 Sekunden von selbst weiter, Schnellvorlauf sichtbar, Wechsel-Knopf immer da, Halbzeit als Kabinen-Szene mit Bildkarten, „Zum Abpfiff“ klein am Rand, Ereignisse als Piktogramme;
  - W5d9 Transfermarkt als Markt mit Spielerkarten, Filtern zum Anklicken und Angebot als Gespräch; W5d10 Stadion als Bild mit Bauplan und Bauantrag (Rückfrage mit Kosten, Bauzeit, Abriss); W5d11 Nachwuchs erst mit der Freischaltung;
  - W5d2 Einstieg: Vor- und Nachname, Alter und Haare wählbar, Vereinstexte mit Varianten, Bilder bei der Spielweise, Ziel-Sätze mit „führen“;
  - W5d1 Startbildschirm und Intro-Video;
  - W5d5 Karriere als Quests (Hauptquest je Lizenz, Nebenquests, Belohnung Gehalt), Knopf „Nächste Lizenz jetzt holen“ entfällt.
  - W5d14 Gesichter als Bild (K35d §7, neu am 3.12.): ganze Gesichter aus ComfyUI statt Baukasten, das Spiel färbt das Trikot in die Vereinsfarbe und setzt Kragen und Wappen; Zuordnung per Skript aus den Aussehenswerten (`gesichtMerkmale`), mehrere Fassungen je Schlüssel; dazu ein Vorrat für Trainer und Stab, Frauen und Männer je zur Hälfte.
- **Nebenher:** W5d7 Durchgang aller Texte (Claude schreibt die Liste, popolupo übernimmt).
- **Nach einem kurzen Konzept von Claude:** Gehalt und Privatleben des Trainers (W5d5).
- **Priorität 2:** W5d8 Stadionkosten (Miete oder Eigentum, Unterhalt, Auslastung). Die Spielerporträts als Bild sind jetzt W5d14 (Priorität 1).

### Welle 5c: Spielgefühl und Übersicht (30.11., nach deinem ersten Test)

Dein Test der Alpha 0.2.0 (Start, Büro, Kader, ein Spielerprofil): „noch SEHR viel Arbeit“, die Punkte gelten für alle Kacheln, erst ein stimmiges Gesamtkonzept. Ausgearbeitet in **K35c** (26 Rückmeldungen N1 bis N26, sieben Leitlinien, Arbeitspakete W5c1 bis W5c10, Daten D1 bis D4, Recherche). Gebaut wird von popolupo, Claude testet.
- **Priorität 1, in dieser Reihenfolge:** W5c1 Einstieg als Szene (Name, Gesicht, Verein, Geschichte mit Saisonziel in Worten, Vorstand startet zufrieden), W5c2 erster Tag mit Tutorial und höchstens zwei Nachrichten, Lizenz als Weg mit Aufgaben, W5c3 Büro entschlacken (Kontostand oben, höchstens vier Felder, keine Legende, gesperrte Kacheln blass und tot), W5c4 Wochenleiste mit „kein Gegner“ und Ausblick, W5c5 Ereignisse als Fenster, W5c6 Spielerprofil neu, W5c7 Kader ohne gesperrte Auswahllisten und Gespräche als Ereignis, W5c8 Gesamtdurchgang aller Seiten, W5c9 Musik.
- **Priorität 2:** W5c10 Spielersuche.
- **Daten:** D1 Spielerdaten (im Verein seit, Vertrag, Marktwert, Gehalt geschätzt), D2 Aussehen echter Spieler statt Zufall, D4 Vorsaison je Verein. D3 Wappen wartet auf deine Entscheidung (K35c §5).
  - ✅ **D1/D2 eingebaut am 1.12.** (popolupo, vorläufig): 1008 von 1011 echten Spielern haben jetzt Geburtsdatum, Größe, Fuß, Position, Vertrag, Marktwert als Startwert, Gehalt nach Marktwert (Summe je Verein wie bisher) und Aussehen aus den Kaderseiten von transfermarkt.de (`daten/spieler-tm.js`, nur private Alpha). Kalibrierung im nächsten Lauf.

### Welle 5b: Oberfläche noch einmal von vorn (29.11.)

Deine Vorgabe vom 29.11.: „Schau dir mal BMH-Bilder an. Das soll das ganz grobe Vorbild sein. Hell! Viele Bilder. Das, was ich da sehe, ist Excel in dunkel … Wir bauen ein Spiel, kein Management-Dashboard.“ Der Kachel-Look unten ist damit verworfen.
- **Richtung (vorläufig):** hell, jede Ansicht eine gezeichnete Szene mit anklickbaren Dingen, Tabellen nur auf „Papier“ und so wenige wie möglich. BMH nur als grobes Vorbild, alle Bilder eigen.
- **Erster Schritt:** Look-Studie „Büro als Szene“ zur Abnahme durch dich, dann Umbau Ansicht für Ansicht.
- **Deine Abnahme (30.11.):** Variante A „Kachelwand“, beide Ansichten behalten (der Spieler wählt), Kacheln größer, Diskette und Zahnrad oben rechts, Schrift schlicht oder kräftig wählbar, neues Bild für den Trainerstab. Einzelheiten in K35b §14.
- ✅ **W5h Kachelwand im Spiel** (30.11., popolupo, ohne Testlauf, Zweig `mitarbeit/popolupo-w5h-kachelwand`): Vereinsschild mit Abreißkalender, Diskette und Zahnrad, Büro mit Trainerkarte und 21 Bildkacheln (Schloss nach den Lernstufen, Zahlen für Wartendes), „◀ Büro“ und Schnellwahl statt Reiter, nur noch hell, Schrift und Größe am Zahnrad, Schriften eingebettet. Dazu das Büro als Szene, wählbar am Zahnrad (beides behalten, wie gewünscht). Als Nächstes: eigene Seiten hinter den Kacheln.

### Welle 5: Neuausrichtung (25.11.)

Deine Vorgabe vom 25.11. abends: kein Retro-Zwang, vertraut und intuitiv, Kacheln (freundlich, nicht wie Tableau oder Excel), eine eigene Schrift für das Spiel, Artwork auch für Ladebildschirme und Videosequenzen, Audio planen, freie KI-Werkzeuge suchen, Name eventuell als Akronym auf BMH. Ausgearbeitet (vorläufig, von mir):

- **Look:** K35b §13 (Leitbild, Kachel-System, Farbstudie mit drei Paletten, eigene Anzeigeschrift „Flutlicht Display“, vertraute Bedienung, Reihenfolge W5a bis W5f). Die Vorgabe „angelehnt an den alten BMH-Look“ vom 18.11. (oben) gilt damit nur noch als Würze.
- **Artwork:** K39 (Wappen, Gesichter, Illustrationen, Ladebildschirme, Sequenzen als CSS-, SVG- und Canvas-Animation statt Videodateien, Symbole).
- **Echte Wappen** (deine Frage vom 25.11.): nicht mitliefern, auch nicht von Wikipedia (Urheberrecht je Datei verschieden, Markenrecht der Vereine, Open-Source-Lizenz nicht übertragbar). Stattdessen „Eigene Wappen laden“ nur im eigenen Browser (K39 §3.1).
- **Audio:** K41. **Name:** K42 (Vorschlag: Name bleibt, BMH als Leitspruch „Bratwurst. Meisterschale. Herzblut.“).
- **Freie KI-Werkzeuge** (Websuche vom 25.11.): für Bilder der MCP-Server von Hugging Face mit Bildmodellen wie FLUX.1-schnell (kostenloses Konto, Gratis-Kontingent, Lizenz des Modells vor Nutzung prüfen); für Audio ElevenLabs als MCP-Server (API-Schlüssel, Gratisstufe mit Einschränkungen). Für Schrift, Wappen, Symbole und Oberflächentöne braucht es keine KI, das mache ich selbst (SVG, eigenes Skript für die Schriftdatei, Web Audio).
- **Zusammenführen** erst nach dem ersten Lauf des Testers (ab 26.11.), damit Fehler der Mechanik und der Oberfläche getrennt bleiben.

### Doping und Manipulation (10.11.)

Kurz geprüft und mit dir entschieden: **Doping kommt nicht ins Spiel.** Im echten Fußball wird kontrolliert (nach jedem Bundesligaspiel zwei ausgeloste Spieler je Mannschaft, dazu Trainingskontrollen), positive Befunde sind selten. **Spielmanipulation, Wettbetrug und Schiedsrichter-Skandale kommen als sehr seltene Ereigniskarten** (etwa einmal in zehn Saisons), ohne dass du selbst mitmachen kannst. Ausgearbeitet in K30 §8.4. Dazu die neue Regel für den ganzen Katalog: gern 1000 Szenarien, viele so selten, dass alle erst nach etwa 2000 Saisons einmal vorgekommen sind (K30 §5.4).

## 5. Umsetzung in Wellen

| Welle | Konzepte | Umsetzungsschritte | Ergebnis |
|---|---|---|---|
| 1 Fundament | K01, K02, K03, K04, K33, K35a | ✅ U1 (6.11.): Aufteilung in Dateien, `regeln.js`, Zufall mit Seed, Tageskalender, Regler-Bausteine, Tests. U2 (8.11., läuft): ✅ U2a Zufallsströme und Simulator, ✅ U2b Frische, Kondition, Form, Spielpraxis, Entwicklung je Spieltag, ✅ U2c Persönlichkeit, Eigenschaften, Merkmale mit Lernen, feine Positionen, Fuß, unscharfe Talentsterne. U3 (8.11., läuft): ✅ Engine v2 mit Szenen, Seiten, Standards und Kalibrierung (`tests/kalibrierung.js`), ✅ Lernen im Spiel, Altersverlust, Lernplätze, alle wirksamen Merkmale sichtbar, ✅ Akzeptanztests mit Torwart-Test (`tests/akzeptanz.js`), ✅ Schwierigkeitsgrade. **U3 fertig.** | ein spielbarer Stand mit glaubwürdigen Ergebnissen und dem Kalender-Ablauf |
| 2 Sport | K05–K07, K09–K11, K12a, K13, K16 | U4 (8.11.): ✅ U4a Engine als Minuten-Zustand mit Bank, Wechseln, Taktik, Zurufen, Ansprache und Computer-Trainer (`tests/live.js`), ✅ U4b Live-Ansicht mit Eingriffen, Halbzeit, automatischen Halten, ✅ U4c Konferenz nach Anstoßzeit, Fortsetzen nach Neuladen, Elfmeterschießen Schuss für Schuss. **U4 fertig.** U5 (8.11.): ✅ U5a Spielstile mit Kreislauf und Umsetzung, Vertrautheit, Einstellung, Rollen, Schützen, Computer-Trainer (`tests/taktik.js`), ✅ U5b Oberfläche (Stil, Einstellung, Rollen, Schützen, Umsetzung, Vertrautheit, Gegneranalyse, Stil im Live-Spiel). **U5 fertig.** U5: Taktik. U6 (8.11.–9.11.): ✅ U6a Training nach Abstand zum Spiel mit Vorlagen, Belastung, Wochenreizen, Trainingsverletzungen, Umschulung (tests/training.js), ✅ U6b Sommer: Urlaub je Verein, Laufplan, Trainingsauftakt, Saisonbelastung, Leistungstest (tests/sommer.js), ✅ U6c Trainerstab mit acht Rollen, Wirkungen, Gehältern, Verträgen und Stab-Ansicht (tests/stab.js). **U6 fertig.** U7 (9.11.): ✅ U7a Disziplin und Sportgericht mit Foularten, Schiedsrichtern, Sperren je Wettbewerb, Verfahren und Einspruch (tests/disziplin.js); ✅ U7b Medizin mit Verletzungsarten, Ursachen, Diagnose als Spanne, Rückkehr und Rückfall, fit spritzen, Krankheiten (tests/medizin.js); ✅ U7c Pokal-Auslosung mit Töpfen und Heimrecht, 72 Stunden, Relegation mit Verlängerung und Elfmeterschießen, Supercup, Zweitmannschaften (tests/wettbewerbe.js; Länderspiele erst mit Nationalitäten, K32); ✅ U7d Testspiele mit Anfrage und Zusage, eigenen Regeln und Einnahmen, Trainingslager mit Orten und Wirkung (tests/testspiele.js). **U7 fertig, Welle 2 umgesetzt.** | Spieltage mit Eingreifen, Training mit Wirkung, Sportgericht |
| 2b Einstieg | K36 | ✅ UL (12.11.): Lernstufen mit fünf Lizenzen und 38 Bereichen, Automatik über den Stab nach den Regeln der Computer-Vereine, Aufstieg mit Mindestzeit, Aufgaben und spätester Zeit, Aufstiegskarte als Halt, Lizenz-Ansicht mit Automatik-Schaltern, Überspringen, Abschalten, Wahl beim Spielstart (tests/lizenz.js, tests/ui-lernstufen.js) | die erste Saison als Einstieg mit wachsenden Möglichkeiten |
| 3 Menschen und Markt | K08, K14, K15, K17–K19, K21, K22, K28, K31, Gerüst von K30, Auslandspool aus K32, automatischer Teil von K40 | ✅ U8 (9.11.): Stimmung mit Kaderrollen und eigener Einschätzung, Wechselwunsch in vier Stufen mit Gesprächswunsch als Halt, Mannschaftsstimmung, Ansteckung, Zusammenhalt mit Wirkung im Spiel, Freundschaften, Rivalitäten, Grüppchen, Kapitän, Teamevent, Gespräche mit Haltung, Versprechen und Glaubwürdigkeit, Mannschaftsansprache, neue Ansicht Kabine (tests/kabine.js). ✅ U8d (13.11.): Bankzeit nach Grund (K14 §12): Der Grund entscheidet, ob ein Spiel ohne Einsatz zählt. Rotation, Joker, Konkurrent mit Zähler, Unerfahrene, Nummer 2 im Tor und Torwart-Duell, Aufbau nach Verletzung, Formkrise, Tribüne, frühe Auswechslung, Nachspielzeit, Mannschaftserfolg, Chance genutzt, dazu nach einer Sperre, Wechselwunsch, Führungsspieler auf der Bank und bedeutungslose Spiele. Neue Kaderrolle „spielt im Pokal“, Ansprache „Rotation ankündigen“, Tribüne an der Spielerkarte (tests/kabine.js). U9 (11.11., läuft): ✅ U9a Scouting mit Kenntnis, ehrlichen Spannen, Scouts im Stab, Beobachtung und Suchauftrag (tests/scouting.js), ✅ U9b Auslandspool mit 208 echten Auslandsvereinen in zwölf Ländern, erzeugten Kernspielern, Nationalitäten für alle Spieler, Grundkenntnis 5, Gebiet der Scouts, Reisekosten Ausland, Kauf im Ausland und Verkauf ins Ausland (tests/ausland.js), ✅ U9c Jugend (13.11.): Jugendkader deines Vereins mit Jugendniveau als Langzeitwert, Jahrgang, Aufrücken, Verkauf aus der Jugend und Geld bei Abgängen, Prägungen mit Umgang, Belastung junger Spieler, Paten, Jugendtrainer (tests/jugend.js), ✅ U9d zweite Mannschaft (15.11.): Amateurkader deines Vereins in Regionalliga oder Oberliga nach den echten Daten 2026/27, Budget mit Deckel, Platz am Saisonende, Auf- und Abstieg mit der Regel des DFB für Drittligisten, Jugend in die Zweite, Aufrücken, Verkauf, Hoffenheim II und Stuttgart II als Verein in der 3. Liga (tests/zweite.js). **U9 fertig.** U10 (17.11., läuft): ✅ U10a Transfers I (17. und 18.11.): Fenster für alle, Vereinswert mit einer Formel für Kauf und Verkauf, Verhandlungsrunden mit Gegenangebot, Spott und Pause, Gegenforderung auf Angebote, Einigung außerhalb des Fensters mit Wechsel zum Fensterbeginn (tests/transfers.js), ✅ U10b Verträge (18.11.): Forderung nach Stärke, Alter, Talent und Charakter, Verhandlung über ein Paket aus Gehalt, Handgeld, Prämien und Klauseln mit Annahmezone und drei Runden, Prämien je Spiel, Ausstiegs- und Ligaklausel, Vorvertrag im letzten halben Jahr, Interesse beim Wechsel nach K19 §5.3, Bankzeit im Vertragsjahr und bei teuren Neuzugängen (tests/vertraege.js), ✅ U10c Berater (18.11.): 60 erfundene Berater mit Profil, Mandanten fest aus Seed und Spielernummer, Forderung und Provision nach Beziehung, Tipps, Angebote, Rat, Warnung vor Vorverträgen, Einladung (tests/berater.js). U9: Scouting, Auslandspool und Jugend. U10: Transfers I, Verträge mit Verhandlung und Prämien (K21, ergänzt 10.11.) und Berater. U11: Computer-Vereine. U12: Beziehungen, Vorstand und Ereignis-Gerüst. UX1: automatische Usability-Prüfungen (K40, seit 18.11. im Plan) | Transfers als Prozess, sinnvolle Computer-Vereine, erste Ereigniskarten |
| 4 Verein und Welt | K12b, K20, K23–K27, K29, K32 (Rest), K34 | ✅ U13 bis U18b (popolupo, 19./20.11.: Statistik, Saisonvorbereitung, Transfers II, Fans, Presse, Gerüchte, Trainerpool, Karten der Spielwelt), von Claude getestet und am 21.11. korrigiert (`tests/testprotokoll.md`). ✅ K24a Werbeflächen (21.11.): Ausrüster und Ärmel neben der Brust, geldneutral bis K23 (`tests/werbung.js`). ✅ K23a, K23e, K25a, K25b, K26a, U19a bis U19c (popolupo, 21.11.), von Claude getestet (Lauf 5). ✅ K24b und K24c (21.11.): umstrittene Geldgeber, Sponsorentag, Werbewert, Zufriedenheit mit Verlängerung, Abstiegsklausel. Offen: K23b bis K23d, Rest von K24, K25, K26, U19d | Saisonvorbereitung, Sponsoren, Marketing, Stadion, Fans, Presse, Abwerben |
| 4b Europa | K37 | U19: Europapokal mit drei Wettbewerben, internationalen Einnahmen und Belastung | die Bundesliga im europäischen Wettbewerb, der Vorsprung der Großen hat seinen echten Grund |
| 5 Oberfläche | K35b, K39, K40, K41, K42 | Konzepte neu ausgerichtet am 25.11. (§4 „Welle 5“). ✅ W5a Look-Studie, ✅ W5b Farben mit hellem Thema, ✅ W5c1 Büro als Kachelfläche, ✅ W5c2 bis W5c4 Kacheln in Finanzen, Kabine, Stadion, Transfers und Training, ✅ W5c5 und W5c6 Kacheln in Kader, Stab, Aufstellung und Pokal (29.11.), ✅ W5d eigene Schrift Flutlicht Display (85 Zeichen), ✅ W5e1 erzeugte Wappen, ✅ W5e2 eigene Wappen laden, ✅ W5e3 Torjubel, ✅ W5e4 Startbildschirm mit Stadion und Leitspruch, ✅ W5e5 Spielergesichter, ✅ W5e6 Titel feiern, ✅ W5e7 Gesichter in der Kabine, ✅ W5e8 Saisonwechsel mit Tipp, ✅ W5f Klang (25. und 26.11., ohne Testlauf, geprüft in FW bis GB, eigener Strang bis nach dem ersten Lauf des Testers), ✅ W5e9 Einlauf, ✅ W5e10 Intro, ✅ W5e11 Entlassung und ✅ W5e12 Abpfiff als Sequenz, ✅ W5f2 Stadionatmosphäre im Browser erzeugt (26.11.). ✅ Gesichter im Kader (26.11.), ✅ W5d4 Kerning der Schrift, ✅ W5d5 Anführungszeichen und Satzzeichen (26.11.), ✅ W5g Leitfaden für die Runde mit Menschen (K40 §11, 26.11.). Offen: Durchführung der Runde der Usability-Tests mit Menschen (K40) | ein vertrauter, freundlicher Look mit Kacheln, eigener Schrift, eigenen Grafiken und Klang, an Menschen geprüft |

## 6. Aufwand (grob, ehrlich)

- **Konzepte:** 40 Stück (K01–K37, K39, K40; K35 geteilt in K35a und K35b; K36 Lernstufen kam am 9.11. dazu, K37 Europapokal am 10.11., K39 Artwork und K40 Usability-Tests am 18.11.; K38 ist in K30 aufgegangen). Davon sind 7 klein, 23 mittel und 6 groß. Das sind grob 12–15 Konzept-Sessions, das Ereignis-Playbook wächst danach weiter.
- **Umsetzung:** etwa 19 oder mehr Schritte, große eventuell doppelt, also grob 20–30 Sessions.
- **Tokenkosten** kann ich vorher nicht verlässlich beziffern. Nach der ersten Konzept-Session und nach U1 sieht man den Verbrauch in der Nutzungsanzeige und kann hochrechnen.
- **Sparen:**
  - neue Session pro Schritt
  - nur betroffene Dateien lesen
  - Tests als Skripte im Repo
  - Konzepte knapp und konkret halten

## 7. Nächster Schritt

Stand 30. November 2026 (popolupo; der frühere Stand vom 15.11. steht in der Git-Geschichte):

000. **K47 Leistung im Spiel (29.12., popolupo, vorläufig):** konzepte/K47-leistung-im-spiel.md. Wunsch des Nutzers: Beim Auswechseln sehen, wer ein gutes Spiel macht und wer platt ist. Verdeckte Tagesform je Spieler und Spieltag (wirkt ±4 % auf Lage und Abschluss) zeigt sich in sichtbaren Aktionen, daraus eine Live-Note, dazu Kraft in drei Stufen (frisch, müde, platt). Die Note am Ende ist die Live-Note zum Abpfiff, der Würfel der alten Note entfällt. Im Reiter Wechsel: Note, Trend der letzten Aktionen, Kraft, Klick öffnet die Spielakte (Aktionen, Blick des Co-Trainers: „hat Pech“ oder „nicht sein Tag“, je nach Stab mal falsch). Im Reiter Spiel „Deine Elf“ als Kurzübersicht. Computer-Trainer wechseln auch Schwache aus, die Halbzeit schlägt sie vor. Test `tests/leistung.js` (17 Prüfungen, in der Hülle grün). Dazu fürs Handy (APK): „Weiter“ als Pfeil ▶ im Kopf jeder Ansicht (vorläufig, löst N39 ab), Kopf auf dem Handy zwei Zeilen statt fünf, Kaderliste ohne Querrollen, Spielerkarte auf schmalen Schirmen als Fenster mit Reitern statt unter der Liste.
000. **K45 Lebensgeschichte (24.12., Claude, vorläufig):** konzepte/K45-lebensgeschichte.md. Lebenslauf aus dem Seed, Haustier mit Lebensbogen (Tierheim, Ruhepol beim Protest, Abschied, Trauer, Tierheim fragt wieder), 10 seltene Lebenskarten, je Karriere höchstens einmal, im eigenen Zufallsstrom. Offen für den Nutzer: Familie ja oder nein (§8).
000. **Test 8 des Nutzers (12.12., Claude und popolupo; Stand 17.12.: Claude-Teile W5l1 bis W5l4, W5l9, W5l11 bis W5l13 erledigt, popolupo W5l5 bis W5l8 und W5l10 zusammengeführt, Läufe 52 bis 55; dazu Test 7 N184 Testspiele live ab Werk, N185 Zuhause mit Heute Abend, Besuch und Fest, erster Schritt zur Wechselmenge, Läufe 59 bis 65):** konzepte/K35l-test8.md, N193–N202. Claude baut W5l1 bis W5l4: „Beste Elf“ nimmt den Stärkeren (Fehler in `bestXI` bestätigt, betrifft auch Computer-Vereine), Zurufe und Halbzeit am Spielfeld, Stärke in der Aufstellung als farbiges Schild statt Zahl wie eine Rückennummer, Gesicht in der Spielerverhandlung. **popolupo zuerst W5l10: Tests für alles, was ohne Menschen zu finden ist (K35l §3, 13 Tests)**, danach Speichern nach Konvention (W5l5), Positionsfilter sichtbar (W5l6), Büro-Knopf in Fenstern (W5l9), Top-Vereine verkaufen nicht jeden (W5l7), Vereinsverhandlung lebendiger (W5l8). **Stand 14.12. (popolupo, alles vorläufig):** W5l10 alle 13 Tests, dazu W5l5 Spielstände nach Konvention, W5l6 Positionsfilter, W5l7 Stammspieler-Schutz (`transfers-plausibel.js` grün) und W5l8 Verhandlung mit Begründungen, Bausteinen und Weiterverkaufsbeteiligung, auf `mitarbeit/popolupo-alpha` (ab6cfdd). W5l9 hat Claude erledigt. Die neuen Tests liefen hier nur im Browser, mit Playwright noch nicht. Vorher (Test 7, K35k W5k12–W5k18): Taktik nur einmal geplant, Halbzeit kommt nach vorn, Bedien-Test `tests/ui-bedienung.js`, Stadionausbau, Lizenz sagt was fehlt, weniger Post, Unterreiter Testspiele.
000. **Test 6 des Nutzers (11.12., Claude):** konzepte/K35k-test6.md, W5k1–W5k5 erledigt: Zielgespräch nennt das Transfergeld in Euro und verspricht zurück beim Vorschlag kein Geld mehr, Nebenziele mit Erklärung, Gespräch mit deiner Antwort als eigene Zeile, Lizenzfenster (Hingehen nur wo es geht, Abfrage vor dem Abschalten, „Wer was macht“ als eigenes kompaktes Fenster), Tour-Text, 👛 statt 🐷. Danach W5k6 Zusatzziel beim höchsten Ligaziel (Pokal, Punkte, Tore) und W5k7 Untermenüs statt langer Spalten (Spielerkarte, Zweite, Statistik, Wer was macht). Offen: Spielerfenster und Vertragsformular noch etwas zu lang.
000. **Stand 10.12. abends (Claude):** K44 Gegner-Infos vollständig, auch Stärken und Schwächen (§4.4: Karte im Gegner-Bericht, eine Zeile im Vorbericht, Co-Trainer-Tipp daraus; nur mit Videoanalyst oder Scout). ComfyUI-Paket 5 eingebaut (Wahrzeichen-Stadien je Verein, Szenen in Ereigniskarten, Arzt, Gegner-Bericht, 67 Clips). Lauf 47: 51 von 54 Node-Tests und 9 von 9 Browser-Tests grün, rot nur die bekannten Kalibrierwerte (T44.3, T44.4). Offen bleibt die Kalibrierung (Priorität 2) und T46.1 (sporadisch, nicht nachgestellt).
000. **Neu am 9.12.: Welle 5j (K35j) aus Test 5 des Nutzers, Claude baut:** Versionsnummer im Installer, Menümusik ruhig und überblendet, Fenster wachsen nicht, Tour erklärt das Warum, Aufstellung zeigt falsche Positionen, Sponsor unter Finanzen, Post bündelt den Transfermarkt, „Vor dem Saisonstart“ nur mit offenen Punkten, Knopf und Merkmal unterscheidbar, einheitliche Leisten, ⓘ statt Untertitel, Training ab der ersten Stufe, weniger Verletzte in der Vorbereitung, Live-Spiel ohne Scrollen mit Ereignis bei Tor, roter Karte und Verletzung. Neues Konzept K44 Gegner-Infos (Priorität 2). Mitwachsende Schwierigkeit und Spielerprofil (Sprachen A1 bis C2) mit Priorität 2.
000. **Neu am 6.12.: Welle 5i (K35h) aus Test 4 des Nutzers:** keine Fenster ohne Grund, Zielgespräch als ein Dialog mit Ergebnis im selben Fenster und erklärtem Nebenziel, Gesichtswahl ohne doppelte Bilder, Pfiff beim Anpfiff, Tour startet von selbst, Texte nur mit Wissen, das ein Trainer haben kann. Vielleicht: „Aktion erforderlich“ mit Ton und Bild. Intro mit Song neu (Priorität 2). Stand 6.12.: W5i1 bis W5i5 gebaut, dazu W5i9 Sponsor-Verhandlung (K35i) und W5i10 Mannschaft statt Kabine. W5i6 Rollenspiel-Prüfung erledigt. W5i8 Intro und Verhandlungsgesichter mit Ausdruck: beides eingebaut (Gesichter 7.12., Intro mit Song b_23 am 9.12.). Offen: W5i7 (vielleicht).
000. **Neu am 5.12.: Welle 5g (K35g) aus dem ersten Usability-Lauf:** kein Kreis nach der Entlassung, Einstieg auf höchstens 10 Klicks, höchstens eine Vollbild-Szene je Spieltag, „Weiter“ ohne ständige Nachfrage, Kachelwand in Gruppen, Büro ohne Doppeltes, ein Datumsformat, Komma, ein Wort je Sache. W5g1 bis W5g4 mit Priorität 1, Befund in Lauf 40. **Stand 6.12. (Claude baut, popolupo pausiert):** W5g1 bis W5g8 sind gebaut (K35g §8), dazu T39.11.
000. **Neu am 4.12. mittags: Welle 5f (K35f) „Einstieg und Tour ohne Stolpern“, vor dem Rest von 5e:** Gesicht aus Bildern statt Merkmalen (Alter folgt der Bildstufe, Haut als 5 Farbfelder, kein Bart bei Frauen), Vereinsauswahl ohne Scrollen und Springen (Reiter je Liga, Karte mit Platzhalter, Stadionbild), Tour mit Scheinwerfer und Aufstellung in zwei Schritten, kein Fenster von selbst, Präsident ohne „Später reden“, Artikel je Verein („beim VfL“) und weibliche Form. Pakete W5f1 bis W5f5, Befund in Lauf 39. Der Nutzer testet erst weiter, wenn `konzepte/_einstieg-pruefung.js` grün ist.
000. **Neu am 4.12.: Welle 5e (K35e) „Eine Oberfläche aus einem Guss“**, nach der Rückmeldung des Nutzers und einem Messlauf: Hauptknopf überall unten rechts, Auswahllisten durch Knöpfe ersetzen (Vorschlag gestrichelt, geändert mit Punkt), „Weiter“ statt „Tag beenden“, erste Lizenz so grau wie möglich, Kopf ohne Kacheln, Post mit Papierkorb, jede Angabe nur an einer Stelle. Pakete W5e1 bis W5e8, Priorität 1 nach den offenen Punkten aus Lauf 38.
00. **Neu seit dem 2.12. abends: Welle 5d (K35d) nach deinem zweiten Test, Priorität 1 vor allem anderen** (§4 Welle 5d).
   - Offene Teile von Welle 5c laufen danach weiter: W5c9 Musik, W5c10 Spielersuche, Taktiktafel, neue Kachelbilder Trainerstab und Fans.
   - Von Claude erledigt am 3.12.:
     - die Textliste (W5d7, `konzepte/K35d-texte.md`): Ersetzungen mit Datei und Zeile, Fachwörter mit ⓘ über `daten/begriffe.js`;
     - das Kurzkonzept Quests, Gehalt und Privatleben (W5d5 Teil 2, `konzepte/K35d-karriere.md`): Nebenquests von Personen mit Pool, Privatkonto mit Gehalt und Prämien, Bildschirm „Zuhause“ mit Wohnen, Auto, Urlaub, Hobby.
   - Neu für popolupo am 3.12.: W5d14 Gesichter als Bild (K35d §7), Bauskript und Einbau ins Spiel.
   - Von Claude als Nächstes:
     - das Intro-Video aus deinen Szenen schneiden, sobald sie da sind (K35d §4);
     - U1 Baunummer (Nr. 0b), wenn du willst.
0a. **Als Nächstes: Welle 5c (K35c), Priorität 1 vor allem anderen.** Nach deinem ersten Test am 30.11. baut popolupo Einstieg, ersten Tag, Büro, Wochenleiste, Ereignisse, Spielerprofil und Kader neu, danach alle übrigen Seiten nach denselben Leitlinien. Claude testet nach W5c5 als neuer Spieler, dann du.
   - ✅ W5c1 Einstieg als Szene (1.12.): Name, Gesicht würfeln, Verein aus dem Wappenraster, Spielweise mit großen Knöpfen, dann eine Zeitungsseite mit dem Saisonziel in Worten; der Vorstand startet mit 78 %.
   - ✅ W5c3 Büro entschlackt (1.12.): vier Felder in Gruppenfarben, Transferfenster als Band an der Kachel, keine Legende, gesperrte Kacheln blass und tot (Klick nennt nur die Lizenz).
   - ✅ W5c4 Wochenleiste (1.12.): „Diese Woche kein Gegner“ mit dem nächsten Spieltag, darunter die vier Wochen danach mit Gegnerwappen oder „kein Spiel“.
0b. **Installieren und Aktualisieren der Windows-App** (Frage des Nutzers am 2.12.: „Installiere ich das jedes Mal neu? Überschreibt der? Macht ein Update-Knopf im Spiel Sinn?“). Antwort von Claude, nicht auf Windows ausprobiert:
   - **Jedes Mal den neuen Installer starten, vorher nichts deinstallieren.** Der Installer erkennt die vorhandene Installation an der festen Kennung `de.flutlicht.manager` (`desktop/package.json`, `appId`) und ersetzt das Programm. Laut Doku von electron-builder hängen Upgrades genau an dieser Kennung (electron.build/nsis), sie darf sich also nie ändern.
   - **Die Spielstände bleiben**, denn sie liegen getrennt vom Programm im Benutzerordner (AppData). Darin stehen der automatische Spielstand und der Ordner `spielstaende` für Dateien. Der Installer löscht sie nicht (`deleteAppDataOnUninstall: false`).
   - **Ausnahme:** Erhöht ein neuer Stand `REGELN.spielstand.version`, lehnt das Spiel alte Stände ab („Der gespeicherte Spielstand passt nicht zu dieser Version“, `loadLocal` und `start`). Bisher ist das nicht passiert.
   - **Ein Update-Knopf lohnt sich erst später.**
     - Die Installer liegen heute als Anhang der GitHub-Läufe. Die gibt es nur angemeldet, als ZIP und 30 Tage lang. Ein Update-Knopf (electron-updater) braucht einen Ort, den die App ohne Anmeldung lesen kann: öffentliche GitHub-Releases oder einen eigenen Server.
     - Für ein privates Repository müsste auf jedem Rechner ein GitHub-Schlüssel liegen. Die Doku von electron-builder rät davon ab.
     - Ein öffentlicher Download ist eine Veröffentlichung. Damit hängt der Knopf an der Wappenfrage (`bilder/wappen/LIESMICH.md`, K35c §5).
   - Daraus ergibt sich Arbeit:
     - **U1, Priorität 1, klein, Claude (Bau auf GitHub):** Jeder Bau bekommt eine eigene Nummer, zum Beispiel `0.2.<Laufnummer>`. Sie steht im Namen des Installers und im Spiel (Einstellungen und Startbildschirm, `REGELN.spielversion`), dazu der Commit. Heute heißt jeder Bau „0.2.0“, man sieht nicht, welchen Stand man spielt.
     - ✅ **U2, Priorität 1, popolupo (Rahmen gebaut 14.12.2026, vorläufig):** `SPIELSTAND_SCHRITTE` und `spielstandHeben` in `js/spielstaende.js` stellen alte Stände Schritt für Schritt um, beim automatischen Stand, bei Plätzen und Dateien. Wer die Version erhöht, trägt den Schritt dort ein. Bisher gibt es keinen Schritt (Version 4 seit K03). Ursprünglicher Auftrag: Vor dem ersten Erhöhen von `REGELN.spielstand.version` alte Spielstände umstellen statt sie abzulehnen (§7 Nr. 3, `_luecken.md` L1, Prüfung GK5), auch für Dateien. Bis dahin jede Erhöhung im Entwicklungsprotokoll ankündigen.
     - **U3, Priorität 2, nach deiner Entscheidung:** Update-Knopf mit electron-updater, sobald es einen öffentlichen Download gibt (Releases oder eigener Server). Erst für die Beta mit mehreren Testern sinnvoll. Ohne Code-Signatur bleibt der Windows-Hinweis „Der Computer wurde durch Windows geschützt“.
     - **Prüfung beim nächsten Test des Nutzers:** über die alte Version drüber installieren, dann prüfen, ob „Weiterspielen“ den letzten Stand lädt. Das kann Claude hier nicht prüfen, es gibt kein Windows.
0. **Neu seit dem 30.11., Welle 5b nach deiner Abnahme der Look-Studie** (K35b §14, alles im Alpha-Zweig, Installer wird bei jedem Stand neu gebaut):
   - Kachelwand im Büro mit 23 Bildkacheln, Vereinsschild mit Abreißkalender, Diskette (Spielstand) und Zahnrad (Einstellungen);
   - nur noch hell; Schrift schlicht oder kräftig, Größe 100/115/130 % und die Ansicht des Büros (Kachelwand oder gezeichnete Szene) am Zahnrad;
   - eigene Seiten hinter den Kacheln: Vorstand, Presse, Post, Ärzte, Nachwuchs, Fans; im Büro nur noch Karten mit offener Entscheidung; Zahlen an den Kacheln, wenn etwas wartet;
   - Tabellen auf „Papier“;
   - Rauchtest der Oberfläche im Installer-Bau auf GitHub (zuletzt 156 Prüfungen ohne Problem); lesende Prüfungen HJ und HK, alle Funde behoben;
   - Bilder auf den Kacheln (W5e13), erzeugt mit FLUX.1-schnell im kostenlosen Kontingent von Hugging Face, etwa 8 am Tag: 10 von 23 sind fertig, am Zahnrad wählbar (Zeichnungen oder Bilder, vorläufig Zeichnungen bis alle da sind);
   - offen in Welle 5b: noch weniger Tabellen, Startbildschirm, Live-Spiel und Fenster im hellen Stil nachziehen, weitere Szenen (Stadion, Trainingsplatz, Kabine) nur wenn du sie willst.
1. **Gebaut sind:**
   - die Wellen 1 bis 5 und 4b, alle Schritte in §5;
   - die Windows-App (`desktop/`);
   - Welle 5: Kacheln, die eigene Schrift Flutlicht Display (heute nur noch auf der Anzeigetafel), Artwork (Wappen, Gesichter, Startbildschirm, Sequenzen für Tor, Einlauf, Titel, Saisonwechsel und Abpfiff) und Klang; der dunkle Look ist mit Welle 5b entfallen;
   - seit dem 28.11. die Lücken L5 (Fan-Stimmen im Netz) und L4 (Investor und 50+1, der Schalter ist aus);
   - seit dem 28.11. abends K13l, der Pokal an Dienstag und Mittwoch (Schalter aus). Damit ist K13 vollständig.
   - seit dem 28./29.11., noch ohne Testlauf und jeweils von einem lesenden Agenten geprüft:
     - L4b Investoren auch bei Computer-Vereinen (hinter dem Investor-Schalter);
     - L5b mehr im Fanforum (letztes Spiel, Häme der Rivalen, Neuzugänge);
     - Präsidenten mit Namen;
     - Scouting-Spannen nach Schwierigkeit (Leicht genauer, Schwer unschärfer);
     - Budgetgespräch auch über den Gehaltsrahmen;
     - Ruf und Presse (eine Frage mehr, besseres Medienklima für bekannte Trainer);
     - Testspiele live ansehen (Einstellung, von Haus aus aus);
     - Interviews der Spieler anderer Vereine als Hinweis auf Wechselkandidaten;
     - ein Gegenkandidat mit Programm vor der Präsidentenwahl (nur Anzeige);
     - die Wahlempfehlung des Trainers (Präsident oder Gegenkandidat, mit Folgen für das Vertrauen).
2. **Priorität 2 seit dem 29.11.** (Entscheidung des Nutzers: „Machs fertig, nicht perfekt“): die Kalibrierung. Am Ende einmal alle Parameter abstimmen, danach alle Tests neu. Bis dahin gehen Fertigstellen und Fehler, die das Spielen stören, vor. Der Nutzer will bald eine Alpha-Version in der Windows-App selbst testen. Die Läufe 1 bis 31 stehen in `tests/testprotokoll.md`, die Antworten in `tests/entwicklungsprotokoll.md`. Für die Abstimmung am Ende stehen offen (nach Lauf 31 vorläufig gesetzt):
   - Kabine: Konkurrent mit −3 je Spiel, Gespräche der Computer-Trainer zu 72 %, Dauerkrise;
   - Wechsel mit Ablöse und Ausgewogene Kader im Mittel der letzten fünf Saisons;
   - das Gleichgewicht der Ligen ohne den Startwert, Drift der 2. Liga;
   - Spielverlegung wegen Abstellungen: echt schon ab einem Spieler, den der DFB anfordert, Ausländer zählen nicht (K13 §3.6, Nachtrag 29.11.; heute 3 Spieler jeder Nation, nur mit Länderspielen);
   - ablösefreie Wechsel: etwa 30 % der festen Neuzugänge einer Liga messen (K21 §10, Nachtrag 29.11.);
   - Transferbilanz: Ablösen der 1. Liga etwa 720 Mio. € je Jahr, 1. und 2. Liga im Handel mit dem Ausland zusammen etwa bei null (K32 §12 Nr. 29, CIES 2015–2024);
   - das Finanzmodell (Hinweis aus der Recherche vom 29.11.: Gehälter im Modell über der echten Quote, K23 Nachtrag);
   - die übrigen offenen Punkte des Testprotokolls (T26.4, T28.1, T29.2, T30.2, T31.2 bis T31.4).
3. **Danach:**
   - Runde der Usability-Tests mit Menschen an der installierten App. Der Leitfaden ist fertig (K40 §11). Dafür braucht es dich und Testpersonen.
   - A1: Aussehen echter Spieler aus freien Fotos (K39). Ein eigener kleiner Schritt, er braucht Zugriff auf Wikimedia Commons.
   - Die Punkte in `konzepte/_offene-entscheidungen.md` abhaken (Investoren für Computer-Vereine gibt es seit L4b hinter dem Schalter).
   - Alte Spielstände umstellen, erst beim nächsten Versionssprung (`konzepte/_luecken.md` L1, Prüfung GK5).
4. **Startsatz** für eine neue Session: „Projekt Flutlicht Manager im Ordner flutlicht-manager/. Lies PLAN.md. Weiter, entscheide du.“ Dann geht es beim nächsten offenen Umsetzungsschritt weiter.
5. **Vor der Kalibrierung zu recherchieren** (aus den Konzepten gesammelt): Datenquelle für feine Positionen, Fuß und Charakter-Fakten (K03), Ansehen und Finanzkraft der Auslandsvereine (K32, heute geschätzt). Erledigt am 29.11.: Abgänge ins Ausland als Transferbilanz in Geld, Karriereende der Torhüter ohne belastbare Studie (K32 §12 Nr. 29), ablösefreie Wechsel als Anteil von etwa 30 % (K21, Nachtrag), Schwelle für Spielverlegungen nach § 34 der DFB-Spielordnung (K13 §3.6 und Nachtrag), Zweitmannschaften (K13 §12, passt zum Bau), Vorvertrag sechs Monate und das Transfersystem ab 2027 (K21, Nachtrag, ändert im Spiel nichts), Liga-Rot im Pokal (K09 §3.2), Karten in der Relegation und für Trainer (K09 §12), Fouls, Torschüsse und Torschnitt (K04), Verletzungsraten und Gehirnerschütterung (K10), Personalkosten, 3. Liga und Insolvenz (K23, mit einem Hinweis für das Finanzmodell), Heimrecht in späteren Pokalrunden (K13 §3.2, dabei die Auslosung korrigiert, K13m) und Supercup (K13 §5.2).

## 8. Für Version 2.0 (nicht in der Alpha)

Entscheidung des Nutzers vom 1.12.2026: „Weitere Teams und Wappen etc. erst in der Version 2.0.“
- Wappen der übrigen 130 Auslandsvereine (Belgien, Niederlande, Portugal, Türkei, Österreich, Schweiz, Skandinavien, Osteuropa). Bis dahin gilt für sie das erzeugte Wappen.
- Weitere Teams und Ligen über den heutigen Stand hinaus (1. bis 3. Liga, Regionalligen als Zweite, 208 Auslandsvereine).
- Für die Alpha bleiben die 56 deutschen und 78 Auslandswappen in `bilder/wappen` (Entscheidung vom 1.12., `bilder/wappen/LIESMICH.md`).

