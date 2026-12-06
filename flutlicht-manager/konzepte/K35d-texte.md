# K35d-texte – Durchgang aller Texte (W5d7, N67)

Stand: popolupo-alpha f3da51a, 3.12.2026, Claude. Wunsch des Nutzers: „Schau mal über alle Zeitungstexte drüber, ob das ‚ordentlich‘ klingt, aber auch für Kinder verständlich.“

## 1. Was geprüft wurde

- **Alle Meldungen** (`news(…)` in `js/*.js`): 323 Vorlagen.
- **Pressekonferenzen, Medien, Schlagzeilen, Sticheleien** (`daten/presse.js`).
- **Ereigniskarten** (`daten/karten.js`): 124 Titel und Texte.
- **Feste Texte** (`daten/texte.js`).
- Dazu Stichproben aus dem eigenen Durchgang in Lauf 37 (Begrüßung, Co-Trainer, Tour, Zielgespräch, Zeitung).

**Maßstab:**
- richtiges Deutsch und vollständige Sätze;
- kurze Sätze;
- keine Mundart und keine Umgangssprache, die ein Kind nicht kennt;
- Fachwörter nur, wenn sie zum Fußball gehören, und dann mit Erklärung;
- Boulevard darf laut sein, aber nicht gemein;
- jede Meldung sagt, was passiert ist und was es für dich heißt.

## 2. Ergebnis in Kürze

- Die Texte sind überwiegend ordentlich und kurz. Ein Messlauf über alle Meldungen und Karten fand nur einen Satz mit mehr als 22 Wörtern, und der ist ein Zitat.
- Probleme gibt es an vier Stellen:
  - **Fachwörter aus Recht und Finanzen** ohne Erklärung: Kontrollausschuss, Gläubiger, Liquidität, Auflagen, Prognose, Saldo, Insolvenz.
  - **Umgangssprache und Mundart:** „watscht ab“, „Dünnhäutig“, „lässt kein gutes Haar“, „hineinretuschiert“, „dubiose Geschäfte“.
  - **Englische Begriffe:** „Deadline Day“, „Teamevent“, „Joker“.
  - **Ein Satz passt nicht immer:** „Wir fahren da nicht hin“ vor einem Heimspiel. Geprüft und in Ordnung ist „morgen“ in den Pressekonferenzen vor Derby und Pokal: Sie finden am Tag vor dem Spiel statt (`presseTag`, `meinSpiel(d+1)`).
- **Vorschlag für Fachwörter, die zum Fußball gehören** (Relegation, Ausstiegsklausel, Ligaklausel, Kaufoption, Vorvertrag): Sie bleiben, bekommen aber beim ersten Auftreten ein ⓘ mit einem Satz Erklärung. Das ⓘ gibt es seit W5d12 schon. Eine kleine Liste `daten/begriffe.js` reicht: Wort und Satz, das Spiel setzt das ⓘ selbst.

## 3. Schlagzeilen und Pressekonferenz (`daten/presse.js`)

| Stelle | alt | neu |
|---|---|---|
| `schlagzeilen.kritikSpieler` | „{trainer} watscht {spieler} ab“ | „{trainer} kritisiert {spieler} scharf“ |
| `schlagzeilen.angriffMedien` | „Dünnhäutig: {trainer} geht auf Reporter los“ | „{trainer} schimpft über die Reporter“ |
| `schlagzeilen.ausraster` | „WUTREDE! {trainer} explodiert“ | bleibt (Boulevard darf laut sein) |
| `schlagzeilen.floskel` | „Pressekonferenz bei {verein}: die üblichen Sätze“ | bleibt |
| `antworten.ankuendigung` | „Wir fahren da nicht hin, um zu verlieren.“ | Für ein Heimspiel eine eigene Fassung: „Hier vor unseren Fans verlieren wir nicht.“ Sonst den Satz nur bei Auswärtsspielen nehmen |
| `antworten.provokation` | „Vor {gegner} habe ich so viel Respekt wie vor dem Wetter von gestern.“ | bleibt, gutes Bild |
| `antworten.floskel` | „Am Ende zählt nur das Ergebnis. Und das Ergebnis zählt am Ende.“ | bleibt (gewollt leer) |

## 4. Meldungen (`news` in `js/*.js`)

| Datei:Zeile | alt | neu |
|---|---|---|
| `ablauf.js:48` | „Achtung: 3 Vertrag/Verträge enden zum Saisonende …“ | Ein- und Mehrzahl ausschreiben: „Achtung: 3 Verträge enden …“ bzw. „1 Vertrag endet …“ |
| `ablauf.js:105`, `fans.js:122` | „Teilausschluss: Ein Block blieb leer …“ | „Strafe für die Fans: Ein Block blieb leer …“ |
| `abwerben.js:41` | „Deadline Day: Heute schließt das Transferfenster …“ | „Letzter Transfertag: Heute schließt das Transferfenster …“ |
| `aktionen.js:136` | „{spieler} wird für heute fit gespritzt.“ | „{spieler} bekommt eine Spritze und kann heute spielen.“ |
| `disziplin.js:51` | „… Der Kontrollausschuss beantragt in ein bis zwei Tagen eine Strafe.“ | „… In ein bis zwei Tagen sagt der DFB, wie lange er gesperrt ist.“ |
| `disziplin.js:97`, `116`, `120`, `122` | „Kontrollausschuss …“ | „Der DFB …“ oder Wort behalten mit ⓘ („Der Kontrollausschuss des DFB prüft Fouls und Strafen.“) |
| `fans.js:106` | „Dauerkarten: … Die Inhaber zahlen in jedem Ligaheimspiel, auch wenn weniger kommen.“ | „Dauerkarten: … verkauft. Das Geld kommt verteilt auf die Heimspiele, egal wie viele dann wirklich da sind.“ |
| `fans.js:121` | „Wiederholungstäter: das 3. Zuschauer-Vergehen in zwölf Monaten …“ | „Schon zum 3. Mal in zwölf Monaten haben Fans Ärger gemacht. Das Sportgericht erhöht die Strafe um …“ |
| `fenster.js:293` | „… Im Browser kann er verloren gehen, die Windows-App speichert ihn ohnehin als Datei.“ | In der Windows-App den Satz weglassen (dort ist die Meldung unnötig), im Browser behalten |
| `finanzen.js:53`, `109` | „Insolvenz: … ist zahlungsunfähig. 9 Punkte Abzug, die Gläubiger verzichten auf die Schulden …“ | „Pleite: … kann seine Rechnungen nicht mehr bezahlen. 9 Punkte Abzug. Wer dem Verein Geld geliehen hat, verzichtet darauf …“ |
| `finanzen.js:59`, `61` | „Lizenzprüfung für …: Auflagen. Nach der Prognose fehlen am Ende der nächsten Saison …“ | „Die Liga prüft das Geld: Am Ende der nächsten Saison fehlen voraussichtlich … Bis 31. Mai musst du Spieler verkaufen oder sparen, sonst darfst du nächste Saison niemanden kaufen.“ |
| `finanzen.js:125` | „… Die Mehrheit bleibt nach 50+1 beim Verein.“ | „… Die Mehrheit bleibt beim Verein (50+1-Regel).“ mit ⓘ |
| `finanzen.js:142` | „… (Liquidität nicht nachgewiesen).“ | „… weil der Verein nicht zeigen konnte, dass genug Geld da ist.“ |
| `finanzen.js:40` und Finanzen-Ansicht | „Saldo“ | „Plus/Minus“ oder „Bilanz“; im Kopf der Finanzen geht ein Symbol ▲▼ |
| `presse.js:204` | „… lässt kein gutes Haar an der Lage im Verein …“ | „… schimpft über die Lage im Verein …“ |
| `vorbereitung.js:27` | „… wird er nachträglich hineinretuschiert.“ | „… wird er nachträglich ins Foto gesetzt.“ |
| `vorstand.js:254` | „… zum alten Gehalt. Eine Bewährung.“ | „… zum alten Gehalt. Du musst dich erst bewähren.“ |
| `werbung.js:82` | „Skandal um …: Die Presse berichtet über dubiose Geschäfte deines Geldgebers …“ | „Skandal um …: Die Presse berichtet, dass dein Geldgeber unehrliche Geschäfte macht …“ |
| `vorstand.js:117` bis `120` | „Zielgespräch: Du versprichst mehr …“ | bleibt, passt zum neuen Zielgespräch. Siehe aber T37.4 (Satz „weniger Geld“ bei gleichem Budget) |
| `start.js:130` | „Co-Trainer …: Schön, dass du da bist, Boss!“ | bleibt |

## 5. Englische Wörter

| Wort | Vorschlag |
|---|---|
| Deadline Day | Letzter Transfertag |
| Teamevent | Mannschaftsausflug (in Kabine, Karten, Kacheln) |
| Joker | bleibt, im Fußball üblich, mit ⓘ („Einwechselspieler, der oft trifft“) |
| Choreo (Karte „Die Choreo bezahlen“) | bleibt, mit ⓘ („großes Bild, das die Fans im Stadion zeigen“) |

## 6. Ereigniskarten (`daten/karten.js`)

Die Titel sind kurz und verständlich. Mit ⓘ erklären, weil Kinder sie kaum kennen:
- **Mäzen:** „Jemand, der dem Verein Geld schenkt.“
- **Provisionsstreit:** „Streit ums Geld für den Berater.“
- **Rudelbildung:** „Viele Spieler gehen auf den Schiedsrichter los.“
- **Wurfgeschosse:** besser gleich „Fans werfen Gegenstände“.
- **Charterflug:** „eigenes Flugzeug nur für die Mannschaft.“

## 7. Fachwörter mit ⓘ (Liste für `daten/begriffe.js`)

| Begriff | Erklärung (ein Satz) |
|---|---|
| Relegation | Zwei Spiele zwischen zwei Ligen entscheiden, wer oben spielt. |
| Ausstiegsklausel | Ein anderer Verein darf den Spieler für diesen festen Preis holen. |
| Ligaklausel | Steigt der Verein ab, verdient der Spieler weniger. |
| Abstiegsklausel | Steigt der Verein ab, zahlt der Sponsor weniger. |
| Kaufoption | Der Verein darf einen Leihspieler am Ende für einen festen Preis behalten. |
| Vorvertrag | Der Spieler hat schon bei einem anderen Verein für später unterschrieben. |
| Kontrollausschuss | Der Teil des DFB, der Fouls und Strafen prüft. |
| Sportgericht | Entscheidet, wie lange ein Spieler gesperrt ist. |
| Lizenz (des Vereins) | Die Erlaubnis der Liga, in der nächsten Saison mitzuspielen. |
| Transferfenster | Die Wochen, in denen Vereine Spieler kaufen und verkaufen dürfen. |
| Notenschnitt | Die Durchschnittsnote aus den Spielen, 1 ist am besten. |
| Insolvenz | Der Verein kann seine Rechnungen nicht mehr bezahlen. |
| 50+1-Regel | Die Mehrheit der Stimmen bleibt beim Verein, nicht beim Geldgeber. |

## 8. Was popolupo tun soll

1. Die Ersetzungen aus §3 bis §6 übernehmen. Gefundene Stellen tragen Datei und Zeile von f3da51a.
2. `daten/begriffe.js` anlegen (§7). Beim ersten Auftreten eines Begriffs in einer Meldung, Karte oder Ansicht setzt das Spiel ein ⓘ mit dem Satz (wie `erklaerungenFalten`).
3. Neue Texte gegen den Maßstab aus §1 prüfen. Claude misst bei jedem Lauf weiter die Sätze je Ansicht.

## 9. Umgesetzt (3.12.2026, popolupo, vorläufig)

- §3 bis §6 übernommen: „kritisiert scharf“, „schimpft über die Reporter“, „Wir spielen nicht, um zu verlieren“ (neutral für Heim und Auswärts statt zweier Fassungen), Ein- und Mehrzahl der Verträge, „Strafe für die Fans“, „Letzter Transfertag“ (Meldung, Ereignis, Halt, Karte, Erinnerung), Spritze, DFB statt Antrag des Kontrollausschusses, Dauerkarten, Wiederholung der Fans, Browser-Satz nur im Browser, „Pleite“ statt Insolvenz und Gläubiger, Lizenzprüfung als „Die Liga prüft das Geld“, 50+1-Regel, „nicht zeigen konnte, dass genug Geld da ist“, „schimpft über die Lage“, „ins Foto gesetzt“, „Du musst dich erst bewähren“, „unehrliche Geschäfte“, „Mannschaftsausflug“ in der Kabine (der Buchungsposten in den Finanzen bleibt „Teamevent“, sonst teilten sich alte Spielstände), Karte „Fans werfen Gegenstände“, „Bilanz ▲▼“ statt „Saldo“ in den Finanzen.
- §7: `daten/begriffe.js` mit den 13 Begriffen und Joker, Choreo, Mäzen, Provisionsstreit, Rudelbildung, Charterflug. `begriffeMarkieren` (js/fenster.js) setzt beim ersten Auftreten in Ansicht oder Fenster ein ⓘ hinter das ganze Wort, nicht in Überschriften, Knöpfen, Feldern und Bildern.
