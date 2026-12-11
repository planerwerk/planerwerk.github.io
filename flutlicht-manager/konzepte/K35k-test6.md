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

## 2. Pakete (alle Claude, 11.12.2026)

- **W5k1 Geld im Zielgespräch (N164, N171), erledigt.** Der Präsident nennt das Transferbudget in Euro, vorher und nachher („Für Transfers gibt es dann mehr: … statt …“). Zurück beim Vorschlag sagt er „Für Transfers bleibt es bei …“ und verspricht kein zusätzliches Geld. Beim höheren Ziel sagt er, woher das Geld kommt: aus den Rücklagen des Vereins. Rechnung wie bisher: `transferBudget` = Vereinskonto minus Rücklage, mal Faktor des Ziels (js/finanzen.js). Sponsorgeld fließt ins Vereinskonto und erhöht so das Budget. Die +2 Mio im Test des Nutzers lassen sich ohne seinen Spielstand nicht sicher zuordnen. Am besten passt das Budgetgespräch beim Vorstand („Transferbudget +20 %“, `RV.budgetgespraech.plus`): Beim VfL sind 20 % von 10,6 Mio genau 2,1 Mio, und das Ziel bleibt dabei gleich. Das Geld kommt aus dem Vereinskonto, der Vorstand gibt nur mehr davon frei. Sonst wäre es Geld, das zwischendurch aufs Konto kam. Beides ist nicht an seinem Spielstand geprüft.
- **W5k2 Nebenziele verständlich (N167–N169), erledigt.** Neuer Name „Gehälter: am Saisonende im Gehaltsrahmen“. Unter jedem Nebenziel steht ein Satz, was es heißt, beim Gehalt mit dem aktuellen Anteil am Rahmen. Ein getauschtes Nebenziel trägt das Zeichen „neu“ in der Liste und steht in der Ergebniskarte („Neues Nebenziel: …“). Der Satz „Über die Nebenziele habt ihr schon gesprochen“ ist weg.
- **W5k3 Gespräch wie zwischen Menschen (N170), erledigt.** Deine Antwort steht als eigene Zeile („Du: Ich will mehr erreichen.“). Der Vorschlag heißt „Für diese Saison wünsche ich mir: … Trauen Sie sich das zu?“. Beim Tausch spricht der Präsident in ganzen Sätzen („In Ordnung, das verstehe ich. Dann muss es nicht sein, dass wir … Dafür wünsche ich mir, dass …“, abgelehnt: „Nein, darauf bestehe ich. Mir ist wichtig, dass …“).
- **W5k4 Lizenzfenster (N174–N177), erledigt.** Aufgaben, die nur im Live-Spiel gehen (live ansehen, wechseln, Zurufe), zeigen statt „Hingehen“ den Satz, wie es geht. Der Verlauf steht unten als „Bisher: Teamleiter (Saison 2026/27).“, der lose Satz zum Abschalten ist weg. „Lernstufen abschalten …“ fragt vorher nach („Doch nicht“ / „Ja, abschalten“, mit dem Hinweis, dass es nicht zurückgeht). Nach dem Abschalten zeigt das Fenster 🔓 statt 🏆, der Pokal bleibt für die Pro-Lizenz. „Wer was macht“ ist ein eigenes Fenster mit „Zurück zur Lizenz“, gesperrte Stufen kurz als Liste statt als Tabelle (1280 × 800: 788 px statt 1450 px hoch). In den Einstellungen steht dafür nur ein Knopf.
- **W5k5 Texte (N172, N173), erledigt.** Tour: „Hol einen Spieler von der Bank in die Startelf: Zieh ihn auf eine Position. Nimm am besten einen, der gerade gut spielt.“ Privatkonto mit 👛 statt 🐷.

## 3. Offen

- N165: „Mehr“ beim höchsten Ligaziel als Pokalziel. Vorschlag: In Liga 2 und 3 hebt „Ich will mehr erreichen“ dann das Pokal-Nebenziel um eine Runde, mit etwas mehr Geld. Gebaut wird erst nach der Antwort des Nutzers.
