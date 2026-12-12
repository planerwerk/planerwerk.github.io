# K35k Test 6 des Nutzers (11.12.2026)

Der Nutzer hat den Windows-Installer vom 10.12. (d1cf5c0) gespielt, mit Lernstufen, VfL in der 2. Liga, bis ins Zielgespräch und in die Lizenz. Claude baut, popolupo pausiert.

## 1. Rückmeldung

| Nr. | Rückmeldung | Paket |
|---|---|---|
| N164 | Ziel Aufstieg. Erst „zu viel“, dann „Ich will mehr erreichen“: Der Präsident verspricht mehr Geld, obwohl das Ziel nur wieder beim Vorschlag ist. Beim höchsten Ziel darf es nicht mehr Geld geben. | W5k1 |
| N165 | Idee: Beim höchsten Ligaziel könnte „mehr“ den DFB-Pokal betreffen (in den unteren Ligen etwas Besonderes). | offen, Frage an den Nutzer |
| N166 | Immer wieder „weniger“ und „mehr“: irgendwann geht nichts mehr. Das ist in Ordnung. | – |
| N167 | Das Nebenziel ist unverständlich („Kader: Gehälter am Saisonende im Rahmen des Vorstands“). | W5k2 |
| N168 | Die Info, dass das Nebenziel getauscht wurde, ist für Kinder zu schnell weg. | W5k2 |
| N169 | Warum steht da noch „Über die Nebenziele habt ihr schon gesprochen“? | W5k2 |
| N170 | Das ganze Gespräch soll mehr wie ein Dialog zwischen Menschen klingen. | W5k3 |
| N171 | Das Transferbudget ist um 2 Mio gestiegen, obwohl dasselbe Ziel dasteht. Woher kommt das Geld? Kommt es nicht von Sponsoren? | W5k1, Antwort |
| N172 | Tour: „Bring einen Spieler in Form von der Bank“: Was heißt „in Form“? | W5k5 |
| N173 | Das Sparschwein beim Privatgeld war als Sparschwein nicht zu erkennen. | W5k5 |
| N174 | „Hingehen“ in der Hauptquest ist super, ergibt aber nicht bei jeder Aufgabe Sinn. | W5k4 |
| N175 | Lizenzfenster unten: „Teamleiter 2026/27“ und „Abschalten gilt sofort …“ sind schlecht formatiert. | W5k4 |
| N176 | Lernstufen abschalten: vorher fragen, ob man sicher ist. Danach passt kein Pokal, man hat ja nichts erreicht. | W5k4 |
| N177 | „Wer was macht“: Man landet mitten in den Einstellungen, ohne gescrollt zu haben, und muss immer noch zu viel scrollen. | W5k4 |
| N178 | Beim Beenden der App fragt sie nur „Speichern und beenden“ oder „Weiterspielen“. Gut so. | – |
| N179 | Antwort zu N165: ja, so bauen, gern auch mit Punkten, Toren usw. Außer den Optionen soll alles ohne oder mit sehr wenig Scrollen gehen, sonst lieber ein Untermenü. | W5k6, W5k7 |
| N180 | Den Installer auf einem anderen Rechner ohne Anmeldung herunterladen. Artefakte von GitHub Actions brauchen eine Anmeldung, also eine öffentliche Download-Seite. | W5k8 |
| N181 | In der Post stehen wieder Verhandlungen. Warum? | W5k9 |
| N182 | Der Jubel beim Spiel klingt wie ein kaputter Düsenjet. | W5k10 |
| N183 | Beim Wechsel fehlt ein „Sicher?“. | W5k11 |
| N184 | Es fangen keine Freundschaftsspiele an. Bug? | offen (Antwort) |
| N185 | Zuhause sieht schlimm aus, die Menüs sind mäh, da muss noch viel passieren. | offen (Konzept) |

## 2. Pakete (alle Claude, 11.12.2026)

- **W5k1 Geld im Zielgespräch (N164, N171), erledigt.** Der Präsident nennt das Transferbudget in Euro, vorher und nachher („Für Transfers gibt es dann mehr: … statt …“). Zurück beim Vorschlag sagt er „Für Transfers bleibt es bei …“ und verspricht kein zusätzliches Geld. Beim höheren Ziel sagt er, woher das Geld kommt: aus den Rücklagen des Vereins. Rechnung wie bisher: `transferBudget` = Vereinskonto minus Rücklage, mal Faktor des Ziels (js/finanzen.js). Sponsorgeld fließt ins Vereinskonto und erhöht so das Budget. Die +2 Mio im Test des Nutzers lassen sich ohne seinen Spielstand nicht sicher zuordnen. Am besten passt das Budgetgespräch beim Vorstand („Transferbudget +20 %“, `RV.budgetgespraech.plus`): Beim VfL sind 20 % von 10,6 Mio genau 2,1 Mio, und das Ziel bleibt dabei gleich. Das Geld kommt aus dem Vereinskonto, der Vorstand gibt nur mehr davon frei. Sonst wäre es Geld, das zwischendurch aufs Konto kam. Beides ist nicht an seinem Spielstand geprüft.
- **W5k2 Nebenziele verständlich (N167–N169), erledigt.** Neuer Name „Gehälter: am Saisonende im Gehaltsrahmen“. Unter jedem Nebenziel steht ein Satz, was es heißt, beim Gehalt mit dem aktuellen Anteil am Rahmen. Ein getauschtes Nebenziel trägt das Zeichen „neu“ in der Liste und steht in der Ergebniskarte („Neues Nebenziel: …“). Der Satz „Über die Nebenziele habt ihr schon gesprochen“ ist weg.
- **W5k3 Gespräch wie zwischen Menschen (N170), erledigt.** Deine Antwort steht als eigene Zeile („Du: Ich will mehr erreichen.“). Der Vorschlag heißt „Für diese Saison wünsche ich mir: … Trauen Sie sich das zu?“. Beim Tausch spricht der Präsident in ganzen Sätzen („In Ordnung, das verstehe ich. Dann muss es nicht sein, dass wir … Dafür wünsche ich mir, dass …“, abgelehnt: „Nein, darauf bestehe ich. Mir ist wichtig, dass …“).
- **W5k4 Lizenzfenster (N174–N177), erledigt.** Aufgaben, die nur im Live-Spiel gehen (live ansehen, wechseln, Zurufe), zeigen statt „Hingehen“ den Satz, wie es geht. Der Verlauf steht unten als „Bisher: Teamleiter (Saison 2026/27).“, der lose Satz zum Abschalten ist weg. „Lernstufen abschalten …“ fragt vorher nach („Doch nicht“ / „Ja, abschalten“, mit dem Hinweis, dass es nicht zurückgeht). Nach dem Abschalten zeigt das Fenster 🔓 statt 🏆, der Pokal bleibt für die Pro-Lizenz. „Wer was macht“ ist ein eigenes Fenster mit „Zurück zur Lizenz“, gesperrte Stufen kurz als Liste statt als Tabelle (1280 × 800: 788 px statt 1450 px hoch). In den Einstellungen steht dafür nur ein Knopf.
- **W5k5 Texte (N172, N173), erledigt.** Tour: „Hol einen Spieler von der Bank in die Startelf: Zieh ihn auf eine Position. Nimm am besten einen, der gerade gut spielt.“ Privatkonto mit 👛 statt 🐷.

- **W5k6 Zusatzziel beim höchsten Ligaziel (N165, N179), erledigt.** Steht das Ligaziel schon ganz oben (1. Liga Meister, 2. und 3. Liga Aufstieg), bleibt „Ich will mehr erreichen“ da. Jede Stufe bringt ein Zusatzziel: zuerst Pokal eine Runde weiter als sonst (nur wenn du noch drin bist), dann Punkte, dann Tore in der Liga, je so viele wie im Schnitt der Erste der Liga (gemessen, `RV.zielgespraech.zusatz`). Jede Stufe zählt beim Transferbudget wie ein Platz mehr (+10 %), höchstens zwei Stufen zusammen mit den Plätzen. „Das ist zu viel“ nimmt zuerst das letzte Zusatzziel zurück. Erst der Handschlag macht daraus Nebenziele (Stand und Vertrauen am Saisonende wie bei den anderen), läuft das Gespräch ab, gilt nichts davon. Ergebniskarte: „Zusatzziel: …“. Prüfung in `tests/vorstand.js` (10c).
- **W5k7 Wenig scrollen (N179), erledigt.** Gemessen bei 1280 × 860 (Fenster der App), alle Ansichten und die wichtigsten Fenster. Keine Ansicht scrollt als Ganzes. Lange Spalten bekommen ein Untermenü: Spielerkarte in der Kader-Ansicht (Überblick, Profil, Stimmung, Wechsel, Vertrag, Statistik; vorher 1300 px, jetzt 0 bis 110 px, kompakter Kopf), Zweite Mannschaft (Budget, Stärke, Kader; vorher 1480 px; Budget zuerst, dort entscheidest du), Statistik (Bestenliste die ersten 10, Europapokal als eigener Knopf; vorher 1070 px). „Wer was macht“ in drei Spalten mit kurzen Knöpfen („Abgeben“, „Selbst“), Bereiche ohne Automatik als kurze Liste (ohne Lernstufen 1280 → 18 px).
- **W5k8 Öffentliche Download-Seite (N180), eingebaut.** Jeder Installer-Bau auf `claude/eager-tesla-glelt2` legt zusätzlich ein Release an, ohne Anmeldung herunterladbar: https://github.com/planerwerk/planerwerk.github.io/releases/latest (Datei unter „Assets“). Die letzten 3 Fassungen bleiben stehen. Eigener Job mit Schreibrecht, der Bau selbst (npm ci) darf weiter nur lesen (GL11).
- **W5k9 Keine Verhandlungen in der Post (N181, wie N136), erledigt.** Ursache: W5j5 hatte nur den Klick umgelenkt. Die Spalte „Offen“ der Post zeigte weiter jede offene Entscheidung als ganze Karte, also auch Trikotsponsor und Werbeangebote mit „Verhandeln“. Jetzt steht dort für beide nur ein kurzer Hinweis mit „Zu den Sponsoren“ (`EV_SEITE`, `ereignisPostKarte` in js/ereignisse.js). Werbeangebote aus Post oder Büro öffnen zuerst die Seite Sponsoren, das Fenster geht dort auf. Andere Entscheidungen (Angebote für deine Spieler, Zielgespräch usw.) bleiben in der Post.
- **W5k10 Torjubel ohne Rauschen (N182), erledigt.** Bei einem eigenen Tor liefen drei Klänge übereinander: ein erzeugtes Rauschen (2,6 s, Bandpass 900 Hz), das hochgedrehte Stadionrauschen und die Fan-Aufnahme aus dem Klang-Paket. Gibt es die Aufnahme, läuft jetzt nur sie, etwas lauter (`REGELN.klang.datei.torMal` 1,6). Das Rauschen bleibt nur als Ersatz ohne Aufnahme. Ob die Aufnahme selbst gut klingt, muss der Nutzer hören.
- **W5k11 Wechsel mit Rückfrage (N183), erledigt.** Im Live-Spiel steht nach Spieler vom Platz und von der Bank (Reihenfolge egal) „X kommt für Y. Sicher?“ mit „Wechseln“ (Fokus) und „Abbrechen“. Erst dann gilt der Wechsel. Der Vorschlag bei Verletzung oder Rot bleibt ein Klick, weil der Knopf beide Namen nennt.
  Bleibt: reine Listen scrollen in ihrem Kasten (Post, Transfermarkt, Kader, Spielplan, Jugendkader, Bank in der Aufstellung). Das Vertragsformular in der Kader-Ansicht ist seit Lauf 49 zweispaltig (Gehalt und Handgeld nebeneinander, 435 → 339 px), das Spielerfenster (aus Transfers, Suche) ist noch etwa 330 px zu lang. Dort prüft der große Browser-Test viele Knöpfe, ein Untermenü kommt mit dem nächsten Schritt.

## 3. Offen

- Spielerfenster und Vertragsformular ohne Scrollen (W5k7, Rest).
