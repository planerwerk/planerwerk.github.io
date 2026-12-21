# Konsistenzprüfung der Pläne

Stand: 5. November 2026.

Geprüft habe ich:
- `PLAN.md`
- `konzepte/_rohmaterial-logik-v1.md` (im Folgenden „Rohmaterial“)
- `konzepte/_recherche-genre.md`
- `konzepte/K29-medien-presse.md`
- `konzepte/_vorlage.md`
- zum Vergleich das laufende Spiel `index.html`

**Status je Befund:**
- ✅ = in diesem Schritt korrigiert
- 🔶 = Vorschlag, braucht deine Entscheidung
- 📌 = Hinweis für das jeweilige Konzept

## Ergebnis in Kürze

- **5 echte Widersprüche** zwischen dem Rohmaterial und späteren Entscheidungen. Der wichtigste: Es gibt drei verschiedene Fähigkeiten-Modelle.
- **6 Abhängigkeitsfehler:** Konzepte stehen in einer früheren Welle als das, worauf sie aufbauen.
- **6 Überschneidungen,** bei denen unklar ist, welches Konzept zuständig ist.
- **5 Lücken,** die in keinem Konzept stehen. Die wichtigsten: ein Gesamt-Budget für Unterbrechungen und Automatik- bzw. Delegationsmodi.
- **Formale Fehler:** Zählung der Konzepte, veraltete Formulierungen, zwei Nummerierungen für die Schritte.

**Der größte Engpass ist K03.** Solange das Fähigkeiten-Modell offen ist, hängen die Engine (K04), die Taktik (K06), das Training (K07) und das Scouting (K18) in der Luft.

---

## A. Widersprüche

| # | Thema | Wo | Konflikt | Lösung |
|---|---|---|---|---|
| A1 | **Fähigkeiten-Modell** | Rohmaterial 4.1 · PLAN K03 Variante B · PLAN K03 Vorschlag | **Drei verschiedene Modelle:** 5 Zahlenwerte (Technik, Tempo, Zweikampf, Abschluss, Spielintelligenz), 8 Zahlenwerte, und „Stärke + erlernbare Merkmale“ (Anstoss-Stil). Das Rohmaterial baut darauf auf: Spielstil-Kreislauf (11), Training (10), Scouting-Spannen (4.5, „Technik 70–80“), Mittelfeld-Duell (5.1). | 🔶 **Entscheidung K03.** Wird es der Anstoss-Stil, müssen die Voraussetzungen des Kreislaufs, die Trainingseinheiten und die Scouting-Spannen neu formuliert werden, über Stärke, Merkmale und Kondition. Die Abhängigkeiten stehen in Abschnitt C. |
| A2 | **Skala der Form** | Rohmaterial 4.3: −3 bis +3 · PLAN K03: 0–20 · Spiel heute: 0–10 | drei Skalen | 🔶 Vorschlag: **0–20** wie bei Anstoss 3, mit 10 als Mitte. Selbstvertrauen bekommt eine eigene Skala, zum Beispiel −3 bis +3. |
| A3 | **Entwicklung der Stärke** | Rohmaterial 10: kleine Schritte pro Trainingseinheit · PLAN K03: Auf- und Abwertungsrunden | zwei Mechaniken | 🔶 Vorschlag: **Stärke** über Würfelrunden, monatlich. **Merkmale** über Lernfortschritt. **Training** verändert beides, also die Chancen in den Runden und das Lerntempo, plus Kondition. Gehört in K03 und K07. |
| A4 | **Strafe fürs Abwerben** | Rohmaterial 12.3 und 12.6: Beschwerde beim Verband und Geldstrafe | PLAN §2: **keine festen Strafen**, stattdessen Beziehung und Klatsch | ✅ Im Rohmaterial als überholt markiert. K20 folgt PLAN §2. |
| A5 | **Zeitsprung** | Rohmaterial 3: „Weiter“ wahlweise bis zum Ereignis, Tag für Tag oder bis zum Spiel | PLAN §2: „Tag beenden“, **höchstens 7 Tage** | ✅ Im Rohmaterial als überholt markiert. K01 folgt PLAN §2. |

## B. Lücken (in keinem Konzept)

| # | Lücke | Warum wichtig | Vorschlag |
|---|---|---|---|
| B1 | **Gesamt-Budget für Unterbrechungen** | Pro Saison kämen zusammen: Ereigniskarten (etwa 40 kleine und 10 große), 12–20 Pressekonferenzen, Interviews nach jedem Spiel, Gerüchte, Angebote, Erinnerungen und Sportgericht. Mit 7-Tage-Sprüngen hält das Spiel dann fast jeden Tag an. Das widerspricht deinem „nicht zu viel“ und der Lehre aus CM 01/02, dass Tempo eine Qualität ist. | 🔶 Unterscheiden zwischen **„hält an“** (Entscheidung nötig) und **„landet im Posteingang“** (nur Info). Dazu ein Ziel für die Unterbrechungen pro Woche, etwa 2–4, als Stellschraube in K01 und K02. |
| B2 | **Automatik und Delegieren** | Die Recherche sagt deutlich: „Tiefe bei hohem Tempo“, sonst zu zeitaufwendig wie FM. Das steht bisher nur verstreut in den Plänen: Co-Trainer zur Pressekonferenz, Automatik beim Training. | 🔶 Grundsatz: **Jeder Bereich hat einen Automatik-Modus über eine Person aus dem Stab,** zum Beispiel Co-Trainer für Training und Aufstellung, Sportdirektor für Verträge und Kader, Pressesprecher für Medien. Ihre Qualität und ihr Charakter bestimmen das Ergebnis. Zuständig: K16, das dafür von klein auf mittel wächst und in Welle 2 rückt. |
| B3 | **Gerüchteküche** | PLAN K29 verspricht „Gerüchte (wahr, halb wahr, falsch)“, der Entwurf K29 behandelt aber nur Pressekonferenzen. Das Rohmaterial 12.5 hat Ansätze. | 📌 In K29 ein eigenes Kapitel „Gerüchte“ ergänzen, oder ein eigenes Konzept K29b. |
| B4 | **Datenmodell in K29** | Der Vorlage nach gehört ein Abschnitt „Begriffe und Daten“ dazu: Journalist, Medium, Gedächtnis der Aussagen, Sprüche-Chronik. Er fehlt, an seiner Stelle steht die Auswertung. | 📌 Bei der Überarbeitung von K29 nachtragen. |
| B5 | **Übergang vom laufenden Spiel** | Das heutige Spiel hat Sponsorwahl, einfachen Stadionbau, Kredit, Gelbsperren, Verträge und anderes. Lehre aus FM26: **nichts wegnehmen, bevor der Ersatz fertig ist.** | 🔶 Grundsatz: Eine bestehende Funktion bleibt, bis ihr Nachfolger umgesetzt ist. U1 baut nur um und streicht nichts, außer dem Bearbeiten im Spiel, das du so wolltest. |

## C. Abhängigkeiten

| # | Konzept (Welle) | braucht | in Welle | Problem | Vorschlag |
|---|---|---|---|---|---|
| C1 | K08 Jugend (2) | K14 Stimmung (3), K18 Scouting (3), K19 Leihe (3), K29 Presse abschirmen (4) | später | Wesentliche Teile fehlen in Welle 2 | 🔶 **K08 in Welle 3 verschieben,** oder in Welle 2 nur den Kern bauen: Volatilität und Prägung, Leihe und Presse später. |
| C2 | K11 Testspiele (2) | K17 Beziehungen (3) | später | „Gegner anfragen je nach Beziehung“ | 📌 In Welle 2 ohne Beziehungen umsetzen, nach Vereinsniveau und Kalender. Beziehungen kommen in Welle 3 dazu. |
| C3 | K05 Live-Spiel (2) | K14 und K15 für die Halbzeitansprache (3) | später | Die Ansprache wirkt auf Stimmung und Glaubwürdigkeit | 📌 In Welle 2 wirkt die Ansprache nur auf das Selbstvertrauen (aus K03). Stimmung und Glaubwürdigkeit folgen in Welle 3. |
| C4 | K18 Scouting (3) | K32 Auslandsspieler (4) | später | Laut §2 sind besonders Spieler aus dem Ausland unbekannt, aber ausländische Ligen gibt es erst mit K32 | 🔶 **Den Auslandspool aus K32 in Welle 3 vorziehen** (nur Spieler, keine Ligen). |
| C5 | K04, K06, K07, K18 (1 bis 3) | K03 Fähigkeiten (1) | gleich | siehe A1 | 📌 K03 als erstes großes Konzept fertig machen. |
| C6 | K12 Saisonvorbereitung (4) | K19 (3), K24 (4), K28 (3) | passt | Die Saisonvorbereitung ist der Rahmen für Transfers und Ziele | 📌 Keine Änderung. Aber K19 und K28 sollten die Vorbereitung als Haupt-Zeitraum schon mitdenken. |

## D. Überschneidungen (wer ist zuständig?)

| # | Thema | taucht auf in | Vorschlag: zuständig |
|---|---|---|---|
| D1 | Glaubwürdigkeit, Versprechen, Abnutzung | K15 und K29 | **K15** führt die Werte, K29 nutzt sie |
| D2 | Halbzeitansprache | K05 und K15 | **K05** für Ablauf und Zeitpunkt, **K15** für die Wirkung |
| D3 | Saisonziel-Gespräch | K12 und K28 | **K28** für das Gespräch, **K12** legt nur den Termin fest |
| D4 | Nachwuchs-Jahrgang | K08 und K32 („neue Talente“) | **K08** für den eigenen Nachwuchs, **K32** für neue Spieler in der übrigen Welt |
| D5 | Verfahren wegen Äußerungen, etwa Schiedsrichterkritik | K29 und K09 | **K09** für Verfahren und Strafmaß. Die Zeile von K09 in PLAN.md um „Äußerungen außerhalb des Spiels“ ergänzen ✅ |
| D6 | Sprüche-Chronik | K29 und K34 | **K34** für die Speicherung, **K29** für den Inhalt. Im Kopf von K29 als Abhängigkeit vermerken 📌 |

## E. Formales

| # | Befund | Status |
|---|---|---|
| E1 | PLAN §6 nennt „34 Konzepte, 8 klein, 20 mittel, 6 groß“. Tatsächlich sind es **35** (K01–K35): **7 klein, 22 mittel, 6 groß**. | ✅ korrigiert |
| E2 | PLAN §7 sagt „idealerweise mit deinem Material zu BMH und Anstoss, falls vorhanden“. Das Anstoss-Material liegt aber schon vor. | ✅ korrigiert |
| E3 | Das Rohmaterial nummeriert die Stufen **L0–L11**, PLAN die Schritte **U1–U19**. Das verwechselt man leicht. | ✅ Im Rohmaterial als überholt markiert |
| E4 | In den Umsetzungsschritten der Welle 3 fehlen K22 (Berater) und K28 (Vorstand). | ✅ ergänzt |
| E5 | Skala der Stärke nicht festgelegt. Das Spiel nutzt heute 1–99, und so sind auch die Wikipedia-Daten geschätzt. Anstoss 3 hatte etwa 5–13 mit Nachkommastelle. | 🔶 Vorschlag: **1–99 behalten**, damit die vorhandenen Daten weiter passen |

## F. Querverweise, die stimmen (zur Kontrolle)

- Seed-Zufall, `regeln.js` und Testskripte stehen überall gleich.
- Torwart-Deckel von ±15 % passt zum Recherche-Wert von 0,1–0,3 verhinderten Toren pro Spiel und zum Akzeptanztest (+4–6 Punkte).
- Transferfenster für alle, verhandeln jederzeit, wirksam im Fenster: PLAN und Rohmaterial stimmen überein.
- Verkaufsregel der Computer-Vereine (erst kaufen, dann verkaufen) gleich in PLAN K31, Rohmaterial 13.3 und Recherche.
- Live-Spiel nur für das eigene Spiel, die Konferenz vorab berechnet: gleich in Rohmaterial 8 und PLAN K05.
- Neu als Prüfpunkt aus der Recherche (FM-Arena): Tempo steckt in zwei Spielstilen des Kreislaufs (Pressing, Konter). Der Sensitivitätstest muss gezielt prüfen, dass Tempo nicht zur Allzweckwaffe wird. 📌 K04, K06

## G. Was ich von dir brauche

1. **K03:** Spielermodell im Anstoss-Stil (Stärke + erlernbare Merkmale + Charakter) oder Zahlenwerte? Mein Vorschlag ist der Anstoss-Stil.
2. **Skalen:** Stärke 1–99 und Form 0–20, einverstanden?
3. **Unterbrechungs-Budget:** „hält an“ gegenüber „Posteingang“, mit etwa 2–4 Unterbrechungen pro Woche?
4. **Automatik und Delegieren** als Grundsatz für alle Bereiche, über Personen im Trainerstab?
5. **Wellen umstellen:** K08 nach Welle 3, den Auslandspool aus K32 nach Welle 3, K16 nach Welle 2?
6. **„Nichts wegnehmen, bevor der Ersatz fertig ist“** als Grundsatz?
7. **Europapokal:** ja oder nein? Davon hängen Kalender, englische Wochen und Finanzen ab (K13).

**Entschieden am 5. November 2026:**
- Zu 1: Anstoss-Stil.
- Zu 2: Form 0–20, Stärke bleibt 1–99.
- Zu 3: 2–4 Stopps pro Woche.
- Zu 7: Europapokal später.
- Punkte 4–6 sind vorläufig übernommen (siehe PLAN §2).

Damit sind A1 bis A3 und E5 aufgelöst: K03 setzt den Anstoss-Stil um, und der Kreislauf, das Training und die Scouting-Spannen werden darauf umgestellt.

---

## H. Nachtrag nach U1 (6. November 2026)

Geprüft: K01, K33 und die Umsetzung U1 gegen PLAN.md, K35 und die übrigen Konzepte.

| # | Befund | Status |
|---|---|---|
| H1 | **Spielplan-Daten:** Die Rahmentermine stehen jetzt in `daten/termine.js` (K01). K13 behandelt laut PLAN ebenfalls den Spielplan. | 📌 Vorschlag zur Zuständigkeit: **K13** pflegt die Termin-Daten (echte Spieltage, Verlegungen, Anstoßzeiten), **K01** den Tagesablauf. |
| H2 | **Geschätzte Termine:** Gesichert sind nur die Eckdaten. Die übrigen Spieltage der 2. Liga und die englischen Wochen der 1. Liga habe ich passend geschätzt. | 📌 K13: offiziellen Spielplan nachtragen. |
| H3 | **Ausfälle in Tagen:** Verletzungen zählen jetzt Tage, Sperren weiter Spiele der eigenen Mannschaft, über alle Wettbewerbe zusammen. | 📌 K09 trennt Sperren nach Wettbewerb, K10 baut Reha auf den Tagen auf. |
| H4 | **43 statt 40 Wochenschritte** pro Saison: Entwicklung, Alterung und Transfermarkt laufen dadurch etwa 7 % öfter. | 📌 K02 und U3 berücksichtigen das bei der Kalibrierung. |
| H5 | **Relegation als echte Spiele:** Sie haben jetzt Folgen für Fitness, Karten, Verletzungen und Noten. Ihre Tore zählen nicht zur Torjägerliste. Bei Gleichstand in der Summe entscheidet weiter ein Los, angezeigt als Elfmeterschießen. | 📌 K13: Verlängerung und Elfmeterschießen im Rückspiel richtig abbilden. |
| H6 | **Transferfenster** stehen in K01 nur als Ereignisart. Wechsel gehen weiter jederzeit, nach dem Grundsatz „nichts wegnehmen, bevor der Ersatz fertig ist“. | 📌 K19 führt die Fenster ein. |
| H7 | **Finanzen** buchen weiter je Ligaspieltag, nicht monatlich. | 📌 K23 (Monatsabrechnung). |
| H8 | **Vorhersage-Bänder** (Ticketpreis) haben noch eine feste Genauigkeit, weil es keinen Stab gibt. | 📌 K16 macht die Breite vom Stab abhängig, wie in K35 vorgesehen. |
| H9 | **Erinnerungen** „kein Trainingsplan“ und „spielfreie Woche ohne Testspiel“ fehlen, weil Trainingsplan und Testspiele noch nicht existieren. | ✅ bewusst, kommen mit K07 und K11 |
| H10 | **Alte Spielstände** (Version 1, Wochenkalender) lehnt das Spiel ab, weil die Ligen jetzt an verschiedenen Tagen spielen. Sie bleiben im Browser gespeichert. | 🔶 Entscheidung K33, Frage 1 |
| H11 | **Sommerpause:** Juni und Juli werden übersprungen, jede Saison beginnt in der Woche vor dem 1. Spieltag der 2. Liga. | 🔶 Entscheidung K01, Frage 1. K12 füllt die Vorbereitung später. |

**Was ich von dir brauche (neu):** die offenen Fragen am Ende von K01 (Sommer, ein Tag je Spieltag, geschätzte Termine, Erinnerungen ab Werk) und K33 (alte Spielstände, eigene Datensätze, Durchsicht der Stärkewerte).

---

## I. Nachtrag nach deinen Entscheidungen (6./7. November 2026)

| # | Befund | Status |
|---|---|---|
| I1 | H1/H2 erledigt: Der offizielle Spielplan 2026/27 steht in `daten/spielplan-2026.js`. K13 pflegt ihn künftig, K01 regelt den Ablauf. | ✅ |
| I2 | H10 erledigt: Alte Spielstände werden gelöscht. H11 erledigt: Der Sommer wird gespielt. | ✅ |
| I3 | **Leerer Sommer:** Bis K11 und K12 umgesetzt sind, besteht der Sommer aus Urlaub, Transfermarkt und Sponsorwahl, etwa zehn Halte ohne viel Inhalt. | 🔶 Vorschlag: K11 und den Sommerteil von K12 in Welle 2 ziehen (PLAN §7). |
| I4 | **Finanzen der 3. Liga** sind grob: Gehälter richten sich nur nach der Stärke, kleine Drittligisten machen dadurch Verlust. Deshalb ist die 3. Liga zum Start noch nicht wählbar. | 📌 K21 und K23. Offene Frage K32a/1. |
| I5 | **Zweitmannschaften:** Kein Aufstieg in die 2. Liga, kein Pokal. Noch nicht geregelt: Erste und Zweite Mannschaft in derselben Liga (wäre nur nach zwei Abstiegen möglich). | 📌 K13 |
| I6 | **Konferenz:** Spiele mit anderer Anstoßzeit am selben Tag laufen in der Konferenz parallel mit. | 📌 K05 (Live-Spiel) |
| I7 | **Regionalliga:** Wechsel des direkten Aufstiegsplatzes abgeleitet, Kapazitäten der Pool-Vereine aus dem Gedächtnis. | 📌 K32a, Fragen 3 und 4 |
| I8 | **Urlaubslänge 2–4 Wochen** ist noch fest, weil es ohne Frische und Stimmung keinen Grund für einen langen Urlaub gibt. | 📌 K03, K12, K14 |
| I9 | **Fehler gefunden und behoben:** Die Aufstellungsansicht änderte beim Anzeigen die gespeicherte Startelf, ohne zu speichern. Nach dem Neuladen wich der Spielstand ab. | ✅ |
| I10 | Entschieden 7.11.: Plan-Reihenfolge nur ändern, wenn es den Bau einfacher oder stimmiger macht. Daher K12a (Sommer) nach Welle 2. Urlaubswahl kommt mit K12a, sobald Frische und Kondition (K03) wirken. Erledigt sind damit I3 und I8. | ✅ |
| I11 | Regionalliga-Aufstieg nach deiner Vorgabe gewichtet: ewige Tabelle der 3. Liga und frische Absteiger. Zwei Fehlzuordnungen aus Wikipedia korrigiert (Bayern-Amateure und Werder II zählten für die ersten Mannschaften). | ✅ |

---

## J. Nachtrag zu K03 (7. November 2026)

Geprüft: `K03-spielermodell.md` gegen PLAN.md, Rohmaterial, Recherche, K01, K29, K35 und den Code (`js/engine.js`, `js/ablauf.js`, `daten/regeln.js`).

| # | Befund | Status |
|---|---|---|
| J1 | **Formspirale im heutigen Code:** Die Note enthält `−(Stärke − 72)/25`. Starke Spieler bekommen also allein wegen ihrer Stärke bessere Noten, dadurch bessere Form, und künftig damit auch mehr Aufwertungen. Das ist die Rückkopplung aus Rohmaterial 1.1. | 📌 **K04** muss die Note gegenüber einer erwarteten Note messen (K03 §5.2). Akzeptanztest „Keine Formspirale“ in K03 §10. |
| J2 | **„Fitness“ vermischt Frische und Kondition.** Deshalb sinkt sie heute im Urlaub, obwohl der Spieler ausgeruht ist. | ✅ K03 trennt beide (§3.2, §5.3). U2 setzt um. Damit wird die Urlaubslänge in K12a eine echte Wahl (I8). |
| J3 | **A1 bis A3 aufgelöst:** Rohmaterial 4.1 (Zahlenwerte), 4.3 (Form −3 bis +3), 4.5 (Scouting-Spannen „Technik 70–80“), 10 (Training je Fähigkeit) und 11 (Kreislauf „braucht Technik“) passen nicht mehr zum Anstoss-Stil. | ✅ Neue Kreislauf-Voraussetzungen und Scouting-Spannen in K03 §9. Rohmaterial im Kopf als ersetzt markiert. |
| J4 | **„Trainingsweltmeister“** steht in PLAN §4 als positive Eigenschaft. Umgangssprachlich meint das meist spöttisch einen, der im Training glänzt und im Spiel nicht. | ✅ Entschieden 7.11.: umgangssprachliche Bedeutung, dazu „Vorbildprofi“ für den reinen Profi. |
| J5 | **Zuständigkeit Beziehungen im Kader:** PLAN §2 nennt sie beim Spielermodell, die Konzeptliste bei K14. | ✅ K03 legt nur die Daten fest (Paarliste `S.bz`), **K14** Entstehung und Wirkung. Integration und Deutsch rechnet K03. |
| J6 | **Stimmung:** Rohmaterial 9 und K03 nennen sie. | ✅ **K14** rechnet, K03 speichert den Wert und nutzt ihn als Bremse beim Lernen. |
| J7 | **Wochenschritte (H4):** Die Entwicklung lief bisher an 43 Wochenschritten pro Saison. | ✅ Entschieden 7.11.: Entwicklung in kleinen Schritten an jedem Spieltag, berechnet für die Tage seit der letzten Verbuchung. Sie hängt also nicht an der Zahl der Spiele oder Wochen. Form, Lernen und Kondition laufen weiter wöchentlich (K02 beachten). |
| J8 | **Talentsterne sind exakt.** `stars()` rechnet aus dem echten Talent. Das widerspricht dem Informationsnebel aus PLAN §2. | ✅ Entschieden 7.11.: Sterne dürfen um einen Stern danebenliegen, nach zwei Jahren im Verein meist genau, ab K16 abhängig vom Co-Trainer. |
| J9 | **Nationalität fehlt in `spieler.js`.** Ohne sie gibt es keine Landsleute, kein Deutsch und keine Herkunft bei der Integration (K03, K14, K18). | ✅ Entschieden 7.11.: Feld `nat` wird festgelegt, Zeitpunkt der Datenpflege offen. Datenquelle: K03 §12, Frage 3. |
| J10 | **Marktwert und Gehalt** hängen heute nur an Stärke, Alter und Talent. | 📌 K19 und K21 nehmen Merkmale und Charakter (Loyalität, Söldner, vereinstreu) dazu. Bis dahin bleibt die heutige Formel. |
| J11 | **Charakter echter Spieler:** Feste negative Eigenschaften in den Daten würden realen Profis einen Stempel aufdrücken. | ✅ Entschieden 7.11.: aus öffentlichen Fakten ableiten (Kapitän, Jahre im Verein, Karten, Verletzungstage), nie aus Klatsch. Der Rest per Zufall (K03 §5.9). |
| J12 | **Abhängigkeit K03 → K04:** Die Form braucht die erwartete Note aus K04, die Merkmale brauchen Haken in K04. | 📌 Vorschlag PLAN §7: K04 als Konzept vor U2, dann U2 und U3 gemeinsam planen. |
| J13 | **Halte-Budget:** K03 erzeugt keine eigenen Halte, nur Infos und höchstens eine Karte mit Entscheidung pro Woche. | ✅ passt zu B1 und PLAN §2 (2–4 Stopps pro Woche). |
| J14 | **Positionen (7.11.):** 14 feine Positionen statt vier Gruppen. Die Engine plant bisher nur Plätze TW/AB/MF/ST, die Formationen in `regeln.js` auch. | 📌 K04 und K06: Plätze und Grundordnungen auf die 14 Positionen umstellen. Bis dahin bestimmt die feine Position nur die Gruppe. Das Merkmal „Spielmacher“ entfällt, weil es jetzt eine Position ist. |
| J15 | **Fuß und Seite** sind neu. Ohne Seiten in der Engine wirken „beidfüßig“ und die Strafe für die falsche Seite erst mit K04/K06. | 📌 K04, K06. Nach „erst zeigen, wenn es wirkt“ erscheint „beidfüßig“ erst dann. |
| J16 | **Lernen im Spiel braucht Szenen aus der Engine:** Ecken, Flanken, Kopfballduelle, Freistöße, Elfmeter, Distanzschüsse, Großchancen, Paraden, Patzer, jeweils mit beteiligtem Spieler. Die heutige Engine kennt nur Tor, Chance, Karte und Verletzung. | 📌 **K04** muss Chancentypen mit Beteiligten liefern. **K06** führt Standardschützen ein. |
| J17 | **Serienbonus und Rückkopplung:** Eine Siegesserie hebt die Form und damit das Wachstum. Ohne Bezug auf die Erwartung würden die Großen immer schneller wachsen. | ✅ K03 §5.2 misst Serien gegen die erwartete Punktzahl aus K04. Test „Serien der Großen“ in K03 §10. |
| J18 | **Paraden und Noten für Torhüter:** Die Form des Torwarts soll an Paraden hängen. Heute bekommt der Torwart eine Note wie jeder andere, ohne Paraden. | 📌 K04: Torwart-Note aus Paraden und verhinderten Toren gegenüber der Erwartung. |

---

## K. Nachtrag zu K04 (7. November 2026)

Geprüft: `K04-engine.md` gegen K03, PLAN.md, Rohmaterial 5–8, Recherche und `js/engine.js`.

| # | Befund | Status |
|---|---|---|
| K1 | **J1, J16, J18 aufgelöst:** K04 misst die Note gegen eine erwartete Note, liefert Szenen mit Beteiligten und gibt dem Torwart eine Note aus verhinderten Toren. | ✅ K04 §5.9, §3.4 |
| K2 | **Torwart-Deckel:** Rohmaterial 5.1 nennt ±15 %, F nennt den Akzeptanztest +4–6 Punkte. K04 übernimmt ±15 % und legt den Test auf 0,08–0,25 Gegentore und +2 bis +6 Punkte. Die Untergrenze ist neu: Ein besserer Torwart muss auch etwas bringen. | ✅ K04 §10 |
| K3 | **Heimvorteil:** Rohmaterial 5.4 erwartet 43–46 % Heimsiege. 2024/25 waren es 38,6 % (118 Heim-, 111 Auswärtssiege in 306 Spielen). Der Heimvorteil ist gesunken. | ✅ K04 setzt das Ziel auf 40–46 % und den Heimfaktor niedriger. Endwert in K02. |
| K4 | **Positionen in der Engine:** K04 rechnet mit den 14 Positionen aus K03 über Anteile an sechs Teamwerten. Die Grundordnungen in `regeln.js` kennen nur AB, MF, ST. | 📌 K06 stellt die Grundordnungen um. Bis dahin Mischanteile (K04 §3.2). |
| K5 | **Seiten:** K03 hat Fuß und Seitenstrafe, K04 nur einen gemeinsamen Bereich „außen“. | 🔶 vorläufig: gemeinsamer Bereich, K06 entscheidet über getrennte Seiten (K04 §12, Punkt 1) |
| K6 | **Standardschützen** braucht K04 (Ecken, Freistöße, Elfmeter), K03 (Lernen im Spiel) und K06 (Einteilung). | 📌 K06 führt die Einteilung ein. Bis dahin wählt die Engine den Besten. |
| K7 | **Erwartung vor dem Spiel** (Poisson-Näherung) wird von drei Stellen genutzt: Tauziehen (K35a), Serien (K03), Spielbericht (K04). | ✅ eine Funktion, eine Quelle (K04 §5.8) |
| K8 | **Noch unbelegte Zielwerte:** Elfmeter, Fouls, Rote Karten, Torschüsse pro Spiel, Anteil der Tore in der zweiten Halbzeit, Torschnitt 2. und 3. Liga. | 📌 K02 recherchiert vor der Kalibrierung. |
| K9 | **Rote Karte und Sportgericht:** K04 erzeugt Fouls mit Ort und Schwere, die Kartenregeln und Sperren bleiben bis K09 wie heute (Sperre über alle Wettbewerbe, H3). | 📌 K09 |

---

## L. Nachtrag zu K02 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| L1 | **Spielstand:** K02 ersetzt den einen Zufallsstrom `S.zufall` durch Ströme nach Spiel, Tag und Bereich mit Zählern `S.zz`. K33 beschreibt noch `S.zufall`. | 📌 K33 bei U2 anpassen. Alte Spielstände müssen nicht umgewandelt werden (PLAN §1, Punkt 9). |
| L2 | **Seed-Test** prüft heute nur gleichen Verlauf und Speichern/Laden. | 📌 U2 erweitert ihn um „Neuladen bringt nichts“ und „Bereiche unabhängig“ (K02 §10.3). |
| L3 | **Geduld des Vorstands** (`entlassenUnter`, `schonfristSpieltage`) hängt künftig an der Schwierigkeitsstufe. | ✅ K02 §5.4. K28 baut darauf auf. |
| L4 | **Klugheit der Computer-Vereine** als Stufe braucht Entscheidungsregeln mit Qualität. | 📌 K31 |
| L5 | **Talentsterne:** K03 legt „bis 1 Stern daneben“ fest. K02 übernimmt das für „Normal“, „Leicht“ zeigt sie genau. | ✅ passt zu deiner Entscheidung vom 7.11. |
| L6 | **Simulation ohne Browser:** Die Spiellogik ist fast frei von Oberfläche. `welt.js`, `saison.js` und `hilfen.js` rufen an wenigen Stellen `render()` oder `document` auf, `aktionen.js` häufig. | 📌 U2: `tests/sim.js` mit kleinen Attrappen für `render()` und `document`. Aktionen bleiben im Browser-Test. |
| L7 | **Rangkorrelation** Stärke gegen Abschlusstabelle als Maß für die Dosis Zufall ist geschätzt (0,6–0,8). | 📌 vor der Kalibrierung mit echten Daten prüfen |

---

## M. Nachtrag zu K06 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| M1 | **K4 und K5 aufgelöst:** Grundordnungen auf den 14 Positionen mit wählbaren Rollen (K06 §3.1), Seiten getrennt (K06 §5.7). K04 §12 Punkt 1 ist entsprechend geändert. | ✅ |
| M2 | **K6 aufgelöst:** Standardschützen je Art und Reihenfolge im Elfmeterschießen (K06 §5.8). | ✅ |
| M3 | **Konter** ist heute eine Ausrichtung (`tac:'K'`), künftig ein Spielstil. Die Ausrichtung bekommt fünf Stufen. | 📌 U3 baut um. Alte Spielstände müssen nicht umgewandelt werden. |
| M4 | **Tempo als Allzweckwaffe:** „schnell“ ist Voraussetzung für Pressing und Konter. | 📌 Sensitivitätstest in K03 §10 und K04 §10 prüft „schnell“ gesondert. Gegenmittel sind eingebaut: „stellungssicher“ halbiert den Vorteil, Mauern schlägt Konter. |
| M5 | **Spieler hadert mit Position** braucht Gespräche (K15) und Stimmung (K14), beides Welle 3. | 📌 Bis dahin nur als Info ohne Entscheidung. |
| M6 | **Taktiktraining:** K06 rechnet bis K07 mit +5 Vertrautheit pro Woche aus dem normalen Training. | 📌 K07 ersetzt das durch Taktik-Einheiten. |
| M7 | **KI reagiert auf den Spieler** (Kontern des Lieblingsstils) hängt an der Klugheitsstufe aus K02. | ✅ passt zu K02 §5.4 |

---

## N. Nachtrag zu K07 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| N1 | **Trainingsstufe** (locker, normal, hart) steckt heute in K03 (Entwicklung, Kondition, Frische) und K06 (Vertrautheit). K07 ersetzt sie durch Einheiten. | ✅ K07 §5.1–5.3 nennt die Ersatzformeln. K03 und K06 verweisen „bis K07“ auf die Stufe. |
| N2 | **Vertrautheit:** K06 hatte mit „etwa +6 je Taktik-Einheit“ gerechnet, K07 legt +2/+3 fest. | ✅ K06 angepasst, Zeitbedarf einheitlich 6–8 Wochen |
| N3 | **Erinnerung „kein Trainingsplan“** aus K01 (H9) ist mit Vorlagen nie fällig. | ✅ K07 ersetzt sie durch „Plan passt nicht“. K01 bei Umsetzung anpassen. |
| N4 | **Verletzungen** entstehen künftig aus Belastungssprung, Frische und Robustheit. Arten und Dauer fehlen noch. | 📌 K10 |
| N5 | **Plan nach Abstand zum Spiel** braucht den Spielplan mit allen Wettbewerben, auch Pokal und Testspiele. | ✅ gibt es seit U1 (K01, `daten/spielplan-2026.js`). Testspiele kommen mit K11. |
| N6 | **Anteil der Trainingsverletzungen** ist geschätzt (30–50 %). | 📌 vor der Kalibrierung recherchieren |

---

## O. Nachtrag zu K12a (7. November 2026)

| # | Befund | Status |
|---|---|---|
| O1 | **I3 und I8 aufgelöst:** Die Urlaubslänge wirkt über Kondition und die neue Saisonbelastung, der Sommer bekommt weniger leere Halte. | ✅ K12a |
| O2 | **7-Tage-Regel:** K12a schlägt vor, im Urlaub und Laufplan ohne Grenze bis zum nächsten Halt zu springen. Das berührt PLAN §2 („höchstens 7 Tage weit“). | 🔶 **deine Entscheidung** (K12a §12, Frage 1) |
| O3 | **Saisonbelastung** ist ein neuer verdeckter Wert. In K03 §3.2 nachgetragen. | ✅ |
| O4 | **Heutiger Urlaub** dauert vom Saisonende bis zum Trainingsauftakt (etwa fünf Wochen) und senkt die „Fitness“. K12a teilt in Urlaub (2–4 Wochen) und Laufplan. | 📌 Umsetzung mit U6 (Training, Sommer). `training.urlaubAbbau` und `urlaubMin` fallen dann weg. |
| O5 | **Turnierteilnehmer** brauchen Länderspiele und Nominierungen. | 📌 K13 |

---

## P. Nachtrag zu K10 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| P1 | **N4 aufgelöst:** Arten, Dauer, Diagnose, Reha, Rückfall und fit spritzen stehen in K10. | ✅ |
| P2 | **Anteil Trainingsverletzungen:** K07 nannte 30–50 %, K10 leitet 40–55 % aus den UEFA-Raten ab. | ✅ K07 angepasst, bleibt „prüfen“ |
| P3 | **Gehirnerschütterungs-Wechsel:** Ob es in Bundesliga und Pokal einen zusätzlichen Wechsel gibt, ist nicht geprüft. | 📌 K05, vor der Umsetzung nachschlagen |
| P4 | **Quellen:** Die Verletzungszahlen stammen aus Zusammenfassungen. Die Zuordnung einzelner Zahlen zu Links ist nicht am Volltext geprüft. | 📌 vor der Kalibrierung (K02) prüfen |
| P5 | **Verletzungsverlauf** `vh` dient später auch der Ableitung der Robustheit bei echten Spielern (K03 §5.9). | ✅ passt zusammen |
| P6 | **Schwere des Fouls** erhöht das Verletzungsrisiko und umgekehrt die Verletzung das Strafmaß. | 📌 K09 |

---

## Q. Nachtrag zu K05 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| Q1 | **I6 aufgelöst:** Konferenz nur für Spiele derselben Anstoßzeit, frühere Spiele optional vorher als Zuschauer. | ✅ K05 §4.1 |
| Q2 | **P3 teilweise:** Gehirnerschütterungs-Wechsel in der Bundesliga nicht belegt (2021 abgelehnt, IFAB erlaubt seit 2024). | ✅ vorläufig aus, Stellschraube vorhanden |
| Q3 | **C3 und D2 eingehalten:** Halbzeitansprache wirkt in Welle 2 nur auf Selbstvertrauen und Leistung, K15 übernimmt später die Wirkung, K05 behält Ablauf und Zeitpunkt. | ✅ |
| Q4 | **Zurufe an Spieler** brauchen die Reaktionstabelle nach Charakter aus K15. | 📌 K05 nutzt bis dahin eine vereinfachte Form |
| Q5 | **Weiterspielen nach Neuladen** setzt die festen Würfe je Minute aus K02 voraus. | ✅ passt zu K02 §3.1 |
| Q6 | **Noch zu prüfen:** Bankgröße, Zusatzwechsel in der Verlängerung im Pokal, durchschnittliche Zahl der Wechsel. | 📌 vor der Umsetzung (U4) |

---

## R. Nachtrag zu K09 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| R1 | **H3 aufgelöst:** Sperren je Wettbewerb (Liga, Pokal), Gelbsperren nach der 5., 10. und 15. Karte in der Liga, nach der 5. im Pokal, Gelb-Rot ein Spiel, Rot per Verfahren. | ✅ K09 §3.2 |
| R2 | **K9 aufgelöst:** Fouls mit Art und Schwere, Schiedsrichter-Pool ersetzt den vorläufigen Strengefaktor aus K04. | ✅ |
| R3 | **P6 aufgelöst:** Verletzungsfolge erhöht das Strafmaß um ein Spiel. | ✅ K09 §5.2 |
| R4 | **D5 eingehalten:** Verfahren wegen Äußerungen liegen bei K09, der Inhalt bei K29. | ✅ |
| R5 | **Halte-Budget:** Einspruch-Entscheidungen sind Fristen, etwa eine alle zwei Monate pro Team. | ✅ passt zu PLAN §2 |
| R6 | **Noch zu prüfen:** Liga-Rot im Pokal, Karten in der Relegation, aktuelle Trainer-Kartenregel, echte Geldstrafen. Am 29.11.2026 recherchiert (K09 §3.2 und §12), offen sind nur noch die Geldstrafen. | 📌 vor der Umsetzung (U7) |

---

## S. Nachtrag zu K11 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| S1 | **C2 eingehalten:** Zusagen in Welle 2 nur nach Niveau, Kalender, Region und Phase. K17 ergänzt Beziehungen. | ✅ |
| S2 | **I3 weiter aufgelöst:** Testspiele und Lager füllen den Sommer, ohne viele Halte (Testspiele standardmäßig ohne Halt). | ✅ |
| S3 | **Erinnerung „spielfreie Woche ohne Testspiel“** (H9) wird mit K11 aktiv. | 📌 K01 bei Umsetzung |
| S4 | **Zusammenhalt und Zimmerbelegung** brauchen K14. Bis dahin wirken nur Selbstvertrauen und Deutsch. | 📌 K14 |
| S5 | **Geldbeträge** sind Spielwerte. | 📌 K23 kalibriert |

---

## T. Nachtrag zu K13 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| T1 | **H5 aufgelöst:** Relegation ohne Auswärtstorregel, mit Verlängerung und Elfmeterschießen aus der Engine statt Los. | ✅ K13 §3.3 |
| T2 | **I5 vorläufig gelöst:** Zweitmannschaft muss eine Liga tiefer als die erste, echte Regel noch zu prüfen. | 🔶 K13 §12, Punkt 4 |
| T3 | **O5 aufgelöst:** Länderspiele, Nominierung über Nationalität und Schwelle, Turniere im Sommer. | ✅ K13 §3.4. Braucht die Nationalität aus K03 und eine neue Datei `daten/nationen.js`. |
| T4 | **Nominierungen ausländischer Spieler** brauchen den Auslandspool (K32), sonst werden kleine Nationen nur aus unserer Welt besetzt. | 📌 K32 in Welle 3 |
| T5 | **Supercup** ist neu. Termin vor dem 1. Spieltag kollidiert nicht mit der 1. Pokalrunde (22.8.2026, 1. Spieltag 28.8.2026), wenn er am 22. oder 23.8. nicht liegt. | 📌 bei Umsetzung Termin prüfen |
| T6 | **Spielverlegung** wird eine neue Frist-Entscheidung. Selten, belastet das Halte-Budget kaum. | ✅ |

---

## U. Nachtrag zu K16 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| U1 | **B2 umgesetzt:** Automatik und Delegieren je Bereich über eine Person im Stab, Qualität und Haltung bestimmen das Ergebnis. | ✅ K16 §3.3, §5.1 |
| U2 | **H8 aufgelöst:** Breite der Vorhersage-Bänder hängt an der Qualität des zuständigen Mitarbeiters, zusätzlich an der Schwierigkeit (K02). | ✅ K16 §5.2 |
| U3 | **Verweise geprüft:** K07 (Faktor 0,85–1,15, Einzelplätze 5 bei Qualität 10, Athletiktrainer bis −20 %), K10 (Physiotherapeut bis −20 %, mit Reha-Zentrum höchstens −25 %), K03 (Talentsterne), K05 (Halbzeit-Einschätzung) passen zu den Formeln in K16 §5.3. | ✅ |
| U4 | **Ex-Spieler als Mitarbeiter** brauchen Karriereenden aus K32. | 📌 K32 |
| U5 | **Budget für den Stab** kommt mit K28 (Vorstand) und K23 (Finanzen). | 📌 |
| U6 | **K03 abgestimmt:** Alle Fragen sind beantwortet, offen ist nur die Recherche nach einer Datenquelle. Status in PLAN und K03 auf „abgestimmt“ gesetzt. | ✅ |

---

## V. Nachtrag zu K14 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| V1 | **Zusammenhalt** (Mannschaftsgefüge aus Rohmaterial 4.4) ist ein eigener Teamwert. Er war in K11 als Platzhalter (Selbstvertrauen) und in K03 nicht enthalten. | ✅ K14 §5.6. K11 und K06 verweisen darauf. |
| V2 | **Beziehungen:** K03 legt die Daten fest, K14 Entstehung und Wirkung (J5). | ✅ |
| V3 | **Urlaubslänge** wirkt jetzt auch über die Stimmung (K12a, I8). | ✅ K14 §5.1 |
| V4 | **Ruf des Trainers** braucht K28. Bis dahin aus dem Ansehen des Vereins und der Zahl der Trainerjahre. | 📌 K28 |
| V5 | **Kaderrollen** braucht auch K21 (Rolle im Vertrag versprochen). | 📌 K21 |
| V6 | **Stimmung im Zustandsfaktor** (K03 §5.8) bleibt im Deckel 0,80–1,08 zusammen mit Form, Frische und anderen. | ✅ |

---

## W. Nachtrag zu K15 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| W1 | **D1 und D2 umgesetzt:** Glaubwürdigkeit gehört K15, K29 nutzt sie. Halbzeitansprache: Ablauf in K05, Wirkung in K15 §5.5. | ✅ |
| W2 | **Q4 aufgelöst:** Reaktionstabelle nach Charakter für Zurufe, Lob, Kritik und Haltung (K15 §5.2). | ✅ |
| W3 | **M5 aufgelöst:** „Spieler hadert mit Position“ wird zum Gespräch mit Umschulung oder Rückkehr auf seine Position. | ✅ |
| W4 | **Versprechen „kein Konkurrent“** schränkt Transfers ein und muss in K19 geprüft werden, bevor ein Angebot rausgeht. | 📌 K19 |
| W5 | **Gespräche mit dem Vorstand** sollen dieselbe Mechanik nutzen. | 📌 K28 |

---

## X. Nachtrag zu K08 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| X1 | **C1 erledigt:** K08 liegt in Welle 3 zusammen mit K14, K18, K19. Prägung, Verheizen und Leihe sind vollständig beschrieben. | ✅ |
| X2 | **D4 eingehalten:** K08 für den eigenen Nachwuchs, K32 für neue Spieler in der übrigen Welt. | ✅ |
| X3 | **Startstärke des Jahrgangs** zunächst zu niedrig angesetzt (Talent −30 bis −40), passte nicht zur Wachstumsrate aus K03. Korrigiert auf Talent −15 bis −25. | ✅ |
| X4 | **Leihmanager** als neue Rolle im Stab vorgeschlagen. | 📌 K16 in Welle 3 ergänzen |
| X5 | **Belastung junger Spieler** ist ein weiterer Wert neben Frische, Saisonbelastung und Belastungssprung (K07). Vier Belastungsbegriffe können verwirren. | 📌 K35a: auf der Spielerkarte zu einer Anzeige „Belastung“ mit Unterpunkten bündeln |

---

## Y. Nachtrag zu K18 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| Y1 | **A1-Folge erledigt:** Scouting-Spannen über Stärke, Talentsterne, Merkmale und Eigenschaften statt „Technik 70–80“ (K03 §9). | ✅ K18 §3.2 |
| Y2 | **C4:** Der Auslandspool aus K32 ist für Welle 3 vorgezogen (PLAN §2). K18 rechnet mit Grundkenntnis 5 für Auslandsspieler. | 📌 K32 |
| Y3 | **Ehrlichkeit der Spannen** (K35a §10) gilt auch für Scouts: Der Fehler steckt in der Breite. | ✅ |
| Y4 | **Computer-Vereine bewerten unscharf** und können sich irren. Das ist wichtig gegen die Community-Kritik an unfairer KI-Bewertung (Recherche 4) und muss in K31 so umgesetzt werden, dass die Fehler beidseitig sind. | 📌 K31 |

---

## Z. Nachtrag zu K28 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| Z1 | **V4 aufgelöst:** Ruf des Trainers als eigener Wert (K28 §5.4) für das Ruf-Gefälle in K14. | ✅ |
| Z2 | **W5 aufgelöst:** Vorstandsgespräche nutzen die Mechanik aus K15. | ✅ |
| Z3 | **D3 eingehalten:** K28 führt das Zielgespräch, K12b legt nur den Termin fest. | ✅ |
| Z4 | **L3 passt:** Ultimatum-Grenze und Schonfrist kommen aus der Schwierigkeitsstufe (K02). | ✅ |
| Z5 | **Trainerpool** für Computer-Vereine braucht K31 und K32. | 📌 |

---

## AA. Nachtrag zu K21 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| AA1 | **V5 aufgelöst:** versprochene Rolle als Vertragsklausel, gekoppelt an K14 und K15. | ✅ |
| AA2 | **I4 teilweise:** Gehaltsforderungen hängen jetzt an der Liga des neuen Vereins (2. Liga ×0,45, 3. Liga ×0,2). Das entschärft die Verluste kleiner Drittligisten. | 📌 mit K23 kalibrieren, danach 3. Liga als Startverein freigeben (K32a Frage 1) |
| AA3 | **Vorvertrag nach sechs Monaten** ist nicht am FIFA-Text geprüft, und die FIFA plant ab 2027 Änderungen. | 📌 vor der Umsetzung prüfen |
| AA4 | **Felder:** `ct` und `sal` gehen in `vertrag` auf. Betrifft viele Stellen im Code (Gehälter, Marktwert, Ansichten). | 📌 Umsetzung mit U10 |

---

## AB. Nachtrag zu K17, K19, K22 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| AB1 | **H6 aufgelöst:** Transferfenster gelten mit K19, verhandeln geht immer, wirksam nur im Fenster, Vereinslose jederzeit. | ✅ K19 §5.6 |
| AB2 | **W4 aufgelöst:** Das Versprechen „kein Konkurrent“ (K15) wird vor einem Angebot geprüft. | ✅ K19 §9 |
| AB3 | **C2 schließt sich:** Testspiel-Zusagen nach Beziehung (K17 §5.2), wie in K11 vorgesehen. | ✅ |
| AB4 | **Faire KI-Bewertung:** gleiche Formel beim Kaufen und Verkaufen (K19 §5.1), Ausreißer nur aus Schätzfehlern (K18). Passt zu Y4. | ✅, Umsetzung in K31 |
| AB5 | **Derby-Paare** brauchen eine neue Liste in `daten/vereine.js` (K17). | 📌 Umsetzung |
| AB6 | **A4 eingehalten:** keine festen Strafen fürs Abwerben, nur Beziehung und Klatsch (K17). Das Abwerben selbst folgt in K20. | ✅ |

---

## AC. Nachtrag zu K31 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| AC1 | **Verkaufsregeln** (Rohmaterial 13.3, deine Vorgaben) unverändert übernommen, Planstellen auf die 14 Positionen umgestellt. | ✅ |
| AC2 | **Y4 und AB4 umgesetzt:** Computer-Vereine bewerten mit derselben Formel und eigener Schätzung. | ✅ |
| AC3 | **L4 umgesetzt:** Klugheitsstufen mit konkreten Entscheidungsregeln. | ✅ K31 §5.4 |
| AC4 | **Profile als Stammdaten** brauchen eine Ergänzung in `daten/vereine.js` (je Verein ein bis zwei Profile, Lieblingsstil). | 📌 Umsetzung (U11) |
| AC5 | **Neues Testskript** `tests/welt.js` für die Langzeit-Spannung. | 📌 Umsetzung |
| AC6 | **Vorgabe „Note über 10 oder mehr Einsätze schlechter als die Schwelle“** ist im Rohmaterial ohne Zahl. Vorläufig Notenschnitt 4,5 über die letzten 10 Einsätze. | 🔶 bitte bestätigen |

---

## AD. Nachtrag zu K30 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| AD1 | **B1 umgesetzt:** Halte-Budget, Grenzen für Entscheidungskarten je Woche, Monat und Bereich, Regler Meldungsdichte. | ✅ K30 §5.1 |
| AD2 | **Katalog:** etwa 100 Karten aus 20 Konzepten, dazu 8 Ideen aus PLAN §4. Drei davon gehören zu Konzepten der Welle 4 (K24, K26, K27). | ✅ Übersicht in K30 §8 |
| AD3 | **Erlaubte Wirkungen** sind festgelegt. Ein Prüfskript soll jede Karte dagegen prüfen. | 📌 Umsetzung (U12) |
| AD4 | **Lachender Dritter** als Beispiel einer Kette ausgearbeitet (K17, K22, K30). Braucht das Abwerben aus K20 (Welle 4) für die Variante „Treffen“. | 📌 bis K20 ohne Treffen-Option |

---

## AE. Nachtrag zu K32 und Abschluss Welle 3 (7. November 2026)

| # | Befund | Status |
|---|---|---|
| AE1 | **C4, T4, Y2 aufgelöst:** Auslandspool mit Vereinsgruppen je Land, vereinfacht handelnd nach K31. | ✅ K32 §3.1 |
| AE2 | **U4, Z5 aufgelöst:** Ehemalige Spieler werden Mitarbeiter oder Trainer, Trainerpool für Computer-Vereine. | ✅ K32 §3.3, §4.1 |
| AE3 | **Gleichgewicht der Welt** wird nur über Tests kalibriert, nicht im Spiel nachgeregelt (passt zu K02 §5.3). | ✅ |
| AE4 | **Echte Auslandsvereine oder Vereinsgruppen** ist eine Entscheidung mit viel Datenaufwand. | 🔶 deine Entscheidung (K32 §12, Frage 1) |
| AE5 | **Neue Stammdaten-Dateien** aus den Konzepten: `daten/nationen.js` (K13, K32), `daten/ausland.js` (K32), `daten/karten.js` (K30), Ergänzungen in `daten/vereine.js` (Derbys K17, Profile K31) und `daten/spieler.js` (Nationalität, feine Position, Fuß, Fakten für Charakter, K03). | 📌 K33 bei der jeweiligen Umsetzung fortschreiben |
| AE6 | **Übersicht:** Alle vorläufigen Entscheidungen stehen gesammelt in `konzepte/_offene-entscheidungen.md`. | ✅ |

---

## AF. Nachtrag zu K23 (8. November 2026)

| # | Befund | Status |
|---|---|---|
| AF1 | **H7 aufgelöst:** Monatsabrechnung mit Monatsbericht statt Buchung je Ligaspieltag. | ✅ K23 §4 |
| AF2 | **Größenordnung:** Die Geldwerte im Spiel sind heute deutlich kleiner als echte (TV etwa 10 Mio. € pro Saison statt etwa 50 Mio. € im Schnitt der 1. Liga). Alle Geldwerte (Medien, Gehälter, Ablösen, Sponsoren, Bau) müssen gemeinsam umgestellt werden. | 📌 U13 in einem Schritt |
| AF3 | **I4, AA2:** Mit gleichem Einnahmenmodell für alle und Gehältern nach Liga (K21) sollte die 3. Liga wirtschaftlich tragfähig werden. | 📌 Kalibrierung, dann 3. Liga als Startverein freigeben |
| AF4 | **Computer-Vereine:** Pauschaleinnahmen (`fremdeEinnahmen`) entfallen zugunsten des gleichen Modells. | ✅ passt zu K02 §5.3 und K31 |
| AF5 | **Säulengewichtung, 3.-Liga-Topf, Insolvenz-Punktabzug** nicht abschließend belegt. | 📌 vor U13 prüfen |

---

## AG. Nachtrag zu K24–K27 (8. November 2026)

| # | Befund | Status |
|---|---|---|
| AG1 | **Sponsoren** jetzt mit begrenzten Flächen, die heutige Wahl aus drei Angeboten bleibt als Grundform für die Brust. | ✅ K24 |
| AG2 | **Reichweite der Sponsoren:** Exponent 2 ergab eine viel zu enge Spanne (1 zu 5), korrigiert auf 4 (etwa 1 zu 23, wie die echten Hauptsponsoren). | ✅ |
| AG3 | **Fanstimmung** ist ein neuer Teamwert neben den Fans. Sie wirkt auf Nachfrage, Heimvorteil, Vorstand (K28 Umfeld), Sponsoren und Spieler. | ✅ K27 |
| AG4 | **Jugendarbeit** (Stufe 1–5, heute laufende Kosten) wird mit K26 zum Bauwerk „Nachwuchsleistungszentrum“. K08 rechnet mit derselben Stufe. | ✅ |
| AG5 | **Neue Stammdaten:** Ultra-Szene und Tradition (K27), Stadion eigen oder gepachtet und Stehplatzanteil (K26). | 📌 K33 bei Umsetzung |
| AG6 | **Alle Geldbeträge** in K24–K26 sind Spielwerte und werden mit K23 auf echte Größenordnung kalibriert. | 📌 U13 |

---

## AH. Nachtrag zu K12b, K20, K29, K34, K35b (8. November 2026)

| # | Befund | Status |
|---|---|---|
| AH1 | **B3 und B4 erledigt:** K29 hat jetzt Datenmodell (3.4) und Gerüchteküche (4.3). Offene Fragen in K29 vorläufig entschieden. | ✅ |
| AH2 | **A4 eingehalten:** Abwerben in K20 ohne Geldstrafen und Verfahren, nur Beziehung, Klatsch, Vorstand, Fans. | ✅ |
| AH3 | **D6 eingehalten:** K34 speichert die Sprüche-Chronik, K29 liefert sie. | ✅ |
| AH4 | **D3 eingehalten:** K12b legt nur Termine fest, das Zielgespräch bleibt bei K28. | ✅ |
| AH5 | **Alle Konzepte K01–K35b stehen.** PLAN §7 neu geordnet: nächster Schritt ist U2. | ✅ |
| AH6 | **Speicher:** K32 (rund 2.000 Poolspieler) und K34 (Statistik bis 1 MB) zusammen könnten den Browser-Speicher belasten. | 📌 K33: Größe des Spielstands bei U2 und später messen, Ziel unter 3–4 MB |

---

## AI. Nachtrag zur Umsetzung U2 und U3 (8. November 2026)

| # | Befund | Status |
|---|---|---|
| AI1 | **AH6 gemessen:** Spielstand nach drei Saisons rund 0,9 MB, davon 0,83 MB Spieler. Er wächst von Saison zu Saison nicht. | ✅ unter dem Ziel von 3–4 MB, mit K32 und K34 erneut messen |
| AI2 | **K04 §10 und K02:** Die Kalibrierung liegt in `tests/kalibrierung.js`, nicht in `tests/engine.js`. K04 ist angepasst. | ✅ |
| AI3 | **K04 §12 Nr. 6:** Heimvorteil nach Kalibrierung ×1,04. | ✅ in K04 §13 |
| AI4 | **K09 und K04:** Verwarnte Spieler foulen vorsichtiger. Das gehört fachlich zu K09 (Sportgericht, Karten) und steht als Regel in `REGELN.engine.fouls.mitGelb`. | 📌 K09 bei U7 übernehmen |
| AI5 | **K32 und K04:** Wie stark die Favoriten gewinnen, hängt auch am Abstand der Kader in der Welt. In einer Testwelt war er zu klein. | 📌 bei K32 (Weltaufbau) prüfen |
| AI6 | **K03 und K07:** Die fünf Lernplätze aus K07 §12 Nr. 4 sind gebaut, für alle Vereine. K16 ändert später die Zahl über den Co-Trainer (`lernPlaetze`). | ✅ |
| AI7 | **K03 §5.6:** Ohne Grenze wuchsen die Merkmale ungebremst. Neu: Platz für Stärken nach Klasse, Startverteilung im Gleichgewicht, Lerntempo halbiert. Test „Merkmale stabil“ in `tests/spielermodell.js`. | ✅ vorläufig, K03 §12 |
| AI8 | **K08 und K32:** Die 2. Liga startet etwa einen Punkt unter ihrem Gleichgewicht und steigt in den ersten Saisons. Spanne im Test vorläufig 2,0 statt 1,5. | 📌 bei K32 (Weltaufbau) und K08 (Nachwuchs) prüfen |
| AI9 | **Rohmaterial 5.6 und K04 §10:** Torwart-Test bestanden (Spitzentorwart 72 → 84: 0,17 Gegentore weniger, +3,9 Punkte). Rohmaterial verlangte höchstens +4 bis +6 Punkte und höchstens 0,25 Gegentore weniger. | ✅ |
| AI10 | **K04 §12 Nr. 6:** Heimvorteil nach den Akzeptanztests wieder ×1,03, also wie ursprünglich vorgeschlagen. AI3 ist damit überholt. | ✅ |
| AI11 | **K02 §5.4 und K18, K31, K35a:** Schwierigkeit gebaut. Vorhersage-Bänder, Scouting-Spannen und Klugheit der Computer-Vereine greifen erst, wenn K35a, K18 und K31 gebaut sind. Die Werte stehen dann in `REGELN.schwierigkeit.stufen`. | 📌 bei U-Schritten zu K18, K31, K35a ergänzen |

---

## AJ. Nachtrag zur Umsetzung U4a (8. November 2026)

| # | Befund | Status |
|---|---|---|
| AJ1 | **K06 §5.5 und K04:** Die Ausrichtung hat jetzt die fünf Stufen aus K06 (sehr defensiv bis sehr offensiv). Die alte Stufe „Konter“ ist entfallen, sie gehört als Spielstil zu K06 §5.1 (U5). Alte Spielstände mit „Konter“ spielen „ausgewogen“. | ✅ |
| AJ2 | **K03 und K05:** Eingewechselte bekommen Spielpraxis nach Minuten. Die 5 Spielpraxis pro Trainingswoche aus U2b (Ersatz, weil die Engine keine Wechsel kannte) bleiben, bis K07 das Training neu regelt. | 📌 bei U6 (K07) prüfen |
| AJ3 | **K16:** Der Co-Trainer entscheidet beim Sofort-Berechnen nach denselben Regeln wie die Computer-Trainer, noch ohne Qualität. | 📌 bei U6 (K16) |
| AJ4 | **K15:** Zurufe an Spieler und Halbzeitansprache wirken in vereinfachter Form (K05 §12 Nr. 10). Glaubwürdigkeit und Stimmung fehlen noch. | 📌 bei U8 (K14, K15) |
| AJ5 | **K19/K31 und Markt:** Computer-Vereine gaben im Sommer Spieler ab, bis der Kader unter 15 fiel (Datenprüfung im UI-Test, FC Augsburg mit 12). Neu: Verkäufer behalten mindestens 20 Spieler (`markt.verkaeufer.kaderMin`). | ✅ vorläufig, K31 regelt Kaderplanung später |
| AJ6 | **K06 und K05:** Elfmeter-Halt vor der Ausführung und Schützenwahl im Spiel brauchen die Schützenliste aus K06. | 📌 bei U5 |

---

## AK. Nachtrag zur Umsetzung U5a (8. November 2026)

| # | Befund | Status |
|---|---|---|
| AK1 | **K06 §3.5 und K33:** Statt eines Objekts `t.taktik` neue Felder am Verein (`stil`, `vt`, `rollen`, `einstellung`, `schuetzen`, `kater`). K33 ist ergänzt. | ✅ |
| AK2 | **K07 §5.3 und K06 §5.4:** Vertrautheit steigt bis K07 pauschal um 5 pro Woche. Mit K07 kommen Taktik-Einheiten. | 📌 bei U6 |
| AK3 | **K31 und K06 §7:** Lieblingsstil per Zufall, „Spiel der Saison“ ohne Derbys. Vereinsprofile und Derbys kommen mit K31. | 📌 bei U11 |
| AK4 | **K02 §5.4 und K06 §7:** Die Reaktion auf deinen Lieblingsstil nutzt fest die Stufe „normal“ (25 %). Mit der Klugheit der Computer-Vereine (K31) hängt sie an der Schwierigkeit. | 📌 bei U11 |
| AK5 | **K04 §10:** Ballbesitz-Spanne mit Stilen 36–62 %, ein Seed bis 33–60 %. Ziel 15–25 Punkte, also am oberen Rand. | beobachten |
| AK6 | **K13 und Pokal-Auslosung:** In der 1. Runde wurden zwei Bundesligisten gegeneinander gelost (beobachtet: SC Freiburg gegen Borussia Dortmund). Im echten DFB-Pokal treffen in Runde 1 die Profis auf Amateure und Unterklassige. | 📌 bei U7 (K13) |

---

## AL. Nachtrag zur Umsetzung U6a (8. November 2026)

| # | Befund | Status |
|---|---|---|
| AL1 | **AJ2 erledigt:** Die pauschalen +5 Spielpraxis pro Woche sind weg. Reservisten bekommen Spielpraxis aus dem Trainingsspiel am Tag nach dem Spiel. | ✅ |
| AL2 | **AK2 erledigt:** Vertrautheit wächst aus Taktik-Einheiten und Spielvorbereitung (K07 §5.3), das Vergessen bleibt wöchentlich. | ✅ |
| AL3 | **K03 §5.3 und K07:** Die Trainingsstufe ist entfallen. Frischekosten und Konditionsziel kommen aus den Einheiten. Grunderholung 2,1 statt 3 (K07 §12 Nr. 7). | ✅ |
| AL4 | **K10:** Trainingsverletzungen nutzen bis K10 die alten Ausfallzeiten (1–3 Wochen). | 📌 bei U7 (K10) |
| AL5 | **K16:** `stabFaktor` ist vorbereitet (Co-Trainer für Lernen, Umschulung, Vertrautheit; Athletiktrainer für das Verletzungsrisiko), liefert aber noch 1. | 📌 bei U6c |
| AL6 | **K33:** Neue Felder am Verein `vorlage`, `vbTag`, `stdTag`, am Spieler `la`, `lc` (Last), `wk`, `we`, `wt`, `wl` (Wochenreize), `trf` (Trainingsfaktor), `eig` und `um` (Umschulung), `ltag`, `lmin` (letztes Spiel), `tinj` (Trainingsverletzungen der Saison). | ✅ in K33 |
| AL7 | **K12a und K03:** Neuer verdeckter Wert Saisonbelastung `sb` am Spieler, dazu `koVor` (Kondition vor dem Urlaub). Am Verein `urlaub`, `urlaubGesamt`, `urlaubAb`, `urlaubFertig`, im Spielstand `sommer` (Urlaubswochen, Versatz des Auftakts). | ✅ in K33 |
| AL8 | **PLAN §2 (höchstens 7 Tage je „Tag beenden“) und K12a §12 Nr. 1:** Im Urlaub und Laufplan springt der Kalender bis zum nächsten echten Halt. Im Test sind es zwei Halte vom Saisonende bis zum Auftakt. | ✅ vorläufig, bitte bestätigen |
| AL9 | **K03 §10 Form:** Form je Notenpunkt 2,3, Ausgleich 11 % pro Woche (K12a §12 Nr. 9). | ✅ |

---

## AM. Nachtrag zur Umsetzung U6c (9. November 2026)

| # | Befund | Status |
|---|---|---|
| AM1 | **AL5 erledigt:** `stabFaktor` liefert jetzt die Wirkungen des Stabs (Co-Trainer, Athletik-, Torwart-, Standardtrainer, Physiotherapeut, Videoanalyst, Psychologe). | ✅ |
| AM2 | **K07 §12 Nr. 4:** Einzeltrainingsplätze kommen vom Co-Trainer (3 + Qualität/5 je Co-Trainer, höchstens 10), nicht mehr fest 5. | ✅ |
| AM3 | **K23 und K28:** Stabsgehälter sind neue Kosten (Erstligist etwa 3 Mio. € pro Jahr). Ein Budget für den Stab und der Abgleich mit den Einnahmen fehlen noch. | 📌 bei K23 und K28 (Welle 3/4) |
| AM4 | **K10:** Der Mannschaftsarzt hat noch keine Wirkung, der Physiotherapeut verkürzt die alten Ausfallzeiten. | 📌 bei U7 (K10) |
| AM5 | **K33:** Neue Felder im Spielstand `stab` (alle Mitarbeiter), `stabId`, `stabVersion`. | ✅ in K33 |
| AM6 | **K07:** Trainingsverletzungen mit Athletiktrainer nachgestellt (Grundrate 0,00032), Anteil weiter 40–45 %. | ✅ |

---

## AN. Nachtrag zur Umsetzung U7a (9. November 2026)

| # | Befund | Status |
|---|---|---|
| AN1 | **H3 und K9 erledigt:** Sperren gelten je Wettbewerb (Liga mit Relegation, Pokal), Rot läuft über das Sportgericht. `engine.gelbSperreAb`, `engine.rotSperre` und die Kartenquoten in `engine.fouls` gehen in `REGELN.disziplin` auf. `engine.karten` bleibt nur für Amateurklubs. | ✅ |
| AN2 | **AI4 erledigt:** Die Regel für verwarnte Spieler steht jetzt in `REGELN.disziplin.faktoren.mitGelb`. | ✅ |
| AN3 | **K04 §5.11:** Die vorläufige Strenge je Spiel ist durch den Schiedsrichter-Pool ersetzt (Strenge 0,85–1,15, Elfmeterneigung 0,9–1,1). | ✅ |
| AN4 | **K10:** Verletzungsfolge im Strafmaß (+1 bei vier Wochen Ausfall des Gegners) braucht Verletzungen, die mit dem Foul verknüpft sind. | 📌 bei U7b (K10) |
| AN5 | **K09 §5.1:** Der Faktor „Rückstand in der Schlussphase“ verschob die Form zugunsten schwacher Kader und ist vorläufig aus (K09 §12 Nr. 9). Die Ursache ist zu klären, bevor er wieder an geht. | 📌 offen |
| AN6 | **Tests mit kleiner Stichprobe schwanken:** In `kalibrierung.js` (Favoritensiege bei n=72, Heimsieg bei Gleichstarken bei n=226), `taktik.js` (Kreislauf-Mittel) und `training.js` (Verletzungen „dauerhaft hart“) reißen einzelne Seeds, im alten wie im neuen Stand. Über fünf Seeds liegen die Mittel im Ziel (Favoritensiege 71 %, Heimsieg 43 %). Diese Tests sollten über mehrere Seeds mitteln. | 📌 bei der nächsten Testpflege |
| AN7 | **K33:** Neue Felder `schiri`, `verfahren`, `verfahrenId`, `sgArchiv`, am Spieler `sperre`, `kt`, `vg`. Alte Spielstände werden beim ersten Zugriff übernommen (`sus` wird zu `sperre.liga.rot`, `yc` zu `kt.liga`). | ✅ in K33 |

---

## AO. Nachtrag zur Umsetzung U7b (9. November 2026)

| # | Befund | Status |
|---|---|---|
| AO1 | **AM4 und AN4 erledigt:** Der Mannschaftsarzt wirkt auf Diagnose und Spanne. Die Verletzungsfolge (Gegner fällt mindestens 28 Tage aus) erhöht den Strafantrag um ein Spiel. | ✅ |
| AO2 | **K07 und K10:** `engine.verletzung` ist in `REGELN.medizin` aufgegangen. `training.verletzung` behält Grundrate, Belastungssprung und Frische, Art und Dauer kommen aus K10. Die Grundrate im Training ist fünfmal so hoch (0,0016). | ✅ |
| AO3 | **Spielgefühl:** Verletzungen sind etwa fünfmal so häufig wie vorher, aber kürzer. Im Schnitt fehlen 8 % des Kaders statt etwa 2 %. Kaderbreite zählt damit mehr, auch für die Computer-Vereine (K31: Kaderplan). | 📌 beim Spielen beobachten |
| AO4 | **K03:** Der Text von „verletzungsanfällig“ („60 % öfter“) passt nicht mehr, weil dazu die niedrige Robustheit wirkt. | 📌 Text prüfen |
| AO5 | **K10 §10:** Das Verhältnis Spiel zu Training je Stunde (Ziel 3–6) passt nicht zu einem Training-Anteil von 40–55 % bei fast täglichem Training (K10 §12 Nr. 7). | 📌 bei K11 und der Trainingsdauer klären |
| AO6 | **K33:** Neue Felder `vstat`, `krankBis`, am Spieler `vl`, `vh`, `rf`, `spritze`. Alte Verletzungen ohne `vl` laufen als reine Ausfalltage weiter. | ✅ in K33 |
| AO7 | **Akzeptanztest:** Das Tempo (höchstens 4 ms pro Spiel) reißt auf dieser Maschine im Moment auch der Stand vor U7b (5,35 ms). Der direkte Vergleich gibt alt und neu gleich schnell (4,3–4,4 ms). Die Sensitivität der Abwehr (+0,8 bis +1,4) schwankt je Seed wie vorher, im Mittel ist sie etwa 0,1 Punkte kleiner, weil Spieler im Spiel öfter verletzt ausfallen. | 📌 wie AN6: über mehrere Seeds mitteln, Tempo-Grenze an die Maschine binden |

---

## AP. Nachtrag zur Umsetzung U7c (9. November 2026)

| # | Befund | Status |
|---|---|---|
| AP1 | **AK6 erledigt:** Runde 1 wird aus Profitopf und Amateurtopf gelost, zwei Erstligisten treffen dort nie aufeinander. | ✅ |
| AP2 | **H5, T1 erledigt:** Die Relegation hat Verlängerung und Elfmeterschießen im Rückspiel, kein Los mehr. | ✅ |
| AP3 | **T2:** Die Regel für Zweitmannschaften ist gebaut (eine Liga tiefer, der beste Absteiger bleibt), die echte Regel ist weiter nicht geprüft. | 🔶 K13 §12 Nr. 11 |
| AP4 | **72 Stunden:** Der feste Pokaltag je Runde ergab bis zu 124 Spiele mit weniger als drei Tagen Abstand in drei Saisons, der Spielplan-Generator in den Folgesaisons weitere 50. Behoben durch Spielverlegungen nach der Auslosung und `planReparieren`. | ✅ |
| AP5 | **AI5 und K13 §10:** In der Relegation setzt sich der Erstligist im Spiel nur in etwa 50 % durch, echt sind es etwa 80 %. Grund ist der zu kleine Abstand der Kader zwischen dem Ende der 1. und der Spitze der 2. Liga. | 📌 bei K32 (Weltaufbau) |
| AP6 | **K03, K32:** Länderspiele brauchen Nationalitäten. | 📌 bei K32 und dem Auslandspool |
| AP7 | **UI-Test:** Der Knopf „Annehmen“ beim Sportgericht (U7a) wurde mit dem eines Transferangebots verwechselt. Er heißt jetzt „Strafe annehmen“. | ✅ |
| AP8 | **K33:** Neue Felder `supercup`, `cup.los`, `relSp[].pen`, am Spieler `spritzeAm` (Tag der letzten Spritze, für die Prüfung der Einsätze). | ✅ in K33 |

---

## AQ. Nachtrag zur Umsetzung U7d (9. November 2026)

| # | Befund | Status |
|---|---|---|
| AQ1 | **K11 §10 und §5.3:** Das Ziel „eine Woche Vorsprung“ passt nicht zur Vertrautheit ×1,25 im Lager. Gebaut ist ×1,25 (K11 §12 Nr. 10). | 📌 bei Bedarf Wert erhöhen |
| AQ2 | **K11 §10:** Lagerkoller 10 % pro Tag ergibt bei zehn Tagen nur 27 % statt „mindestens ein Drittel“. Jetzt 13 %. | ✅ |
| AQ3 | **Computer-Vereine** spielen noch keine Testspiele und fahren in kein Lager. Ihre Spieler haben im Sommer daher weniger Spielpraxis als deine. | 📌 bei K31 (Computer-Vereine) oder UL |
| AQ4 | **K32:** Auslandsvereine als Gegner im Trainingslager kommen mit den echten Vereinsnamen (PLAN §2, 8.11.). | 📌 bei K32 |
| AQ5 | **K33:** Neue Felder `testspiele`, `testId`, `lager`. | ✅ in K33 |
| AQ6 | **K07:** In der Vorbereitung plant die Automatik meist „Aufbau“ ohne Taktik-Einheiten. Die Vertrautheit wächst dort nur über Spiele, und der Lager-Bonus für Vertrautheit greift nur mit einer Vorlage mit Taktik (zum Beispiel „Standard“). Die Vorlage „Vorbereitung“ mit Taktik-Einheiten kommt selten zum Zug. | 📌 bei K07 prüfen |
| AQ7 | **Kalibrierung nach Welle 2:** Über neun Seeds liegen die Favoritensiege (Top 3 gegen Letzte 3) bei 75,6 % (vor U7b 73,0 %, Ziel 65–75 %), der Heimsieg bei gleich Starken bei 43,8 %, Remis bei 23,9 %. Mehr Verletzungen (U7b) treffen vermutlich die schwächeren Kader stärker. Der Unterschied liegt im Rauschen, aber beide Werte sitzen am oberen Rand. | 📌 einmal gesamt nachkalibrieren (mit AN6, über mehrere Seeds) |
| AQ8 | **Kalender:** Relegation (Donnerstag, Montag) und Pokalfinale (Samstag dazwischen) liegen wie im echten Plan so dicht, dass ein Verein in beidem dreimal in fünf Tagen spielt. Die 72-Stunden-Prüfung nimmt diesen Fall aus. | 📌 echte Regel bei einem solchen Zusammentreffen prüfen |

---

## AR. Nachtrag zu K36 (9. November 2026)

| # | Befund | Status |
|---|---|---|
| AR1 | **Wort „Stufe“ dreifach belegt:** Schwierigkeit (K02, im Code `stufe()`), Wechselwunsch (K14) und Lernstufen. Die Lernstufen heißen deshalb im Spiel und im Code „Lizenz“ (`S.lizenz`, `REGELN.lizenz`, `frei()`). | ✅ K36 §3 |
| AR2 | **K09 hatte keine Lernstufen-Notiz.** Nachgetragen als K09 §12 Nr. 15 (Sportgericht ab A-Lizenz, nach PLAN §4). | ✅ |
| AR3 | **PLAN §4 gegen K36:** Stadion steht in PLAN §4 bei Stufe 4, in K36 bei Pro (5), dazu der Kredit. Grund: Die Pro-Lizenz wäre bis Welle 4 sonst leer (K36 §12 Nr. 4). | ✅ vorläufig |
| AR4 | **Automatik braucht Regeln der Computer-Vereine** für Testspiele (AQ3), Vertragsverlängerungen eigener Spieler und Kredit. Ohne sie wäre die Automatik für dich ein zweites Regelwerk. | 📌 UL |
| AR5 | **K16 §5.1 (Automatik mit Rauschen nach Qualität)** ist noch nicht gebaut. Bis dahin nutzt die Automatik die Klugheit „normal“. | 📌 K16 / UL |
| AR6 | **K01 Erinnerungen:** Erinnerungen zu gesperrten Bereichen (zum Beispiel „Kein Sponsor gewählt“ vor der A-Lizenz) müssen entfallen. | 📌 UL |
| AR7 | **U8 schon mit Lizenz je Funktion:** Stimmung sehen ab Teamleiter, Gespräche, Mannschaftsansprache und Kapitän ab C, Kaderrollen, Versprechen und Teamevent ab B (K36 §5.2). | ✅ K14 §12 Nr. 20, K15 §12 Nr. 19 |

---

## AS. Nachtrag zur Umsetzung U8 (9. November 2026)

| # | Befund | Status |
|---|---|---|
| AS1 | **K14 §5.1 gegen §10:** Mit der relativen Einsatz-Lücke (Anteil gegen Erwartung in Prozent der Erwartung) bekam jeder Ergänzungsspieler ohne Minuten die vollen −25, es gab etwa fünf offizielle Wechselwünsche je Kader und Saison (Ziel höchstens einer). Gebaut ist die absolute Lücke mit Spanne −28 bis +10 (K14 §12 Nr. 5). | ✅ |
| AS2 | **K14 §3.1:** „Rang nach Stärke auf seiner Position“ passt nicht zur Aufstellung, die nach Feinposition und Eignung wählt. Stammspieler sind jetzt die Spieler der besten Elf ohne Ausfälle (K14 §12 Nr. 6). | ✅ |
| AS3 | **K14 §10 Bankplatz:** „nach sechs Wochen“ ist mit 20 % Trägheit nicht erreichbar. Test auf zwölf Wochen (K14 §12 Nr. 10). | ✅ vorläufig |
| AS4 | **K11 und K14:** Der Platzhalter „Selbstvertrauen im Lager“ ist durch den Zusammenhalt ersetzt (+1 pro Tag bis zum 7. Tag). | ✅ |
| AS5 | **K15 §5.1 und §5.3:** Ein Einsatz-Versprechen an einen Stammspieler, der ohnehin spielt, wäre leicht zu halten und brächte Glaubwürdigkeit. Jedes Thema braucht deshalb einen Anlass (K15 §12 Nr. 6), der Test prüft das. | ✅ |
| AS6 | **K15 §5.5:** „Passende Halbzeitansprache +1“ hätte mit der immer passenden Ansprache „Taktik“ Glaubwürdigkeit verschenkt. Nur Ansprachen mit Anlass zählen (K15 §12 Nr. 15). | ✅ |
| AS7 | **K28:** Ruf des Trainers für das Ruf-Gefälle und die Glaubwürdigkeitskrise beim Vorstand sind Platzhalter (K14 §12 Nr. 11, K15 §12 Nr. 16). | 📌 K28 |
| AS8 | **K21:** Der Baustein „Vertrag“ ist vorläufig auf −8 begrenzt, weil Gehälter nur beim Verlängern steigen. Wer sich stark verbessert, ist sonst dauerhaft unzufrieden. | 📌 K21 |
| AS9 | **K32:** Landsleute, Sprache und „Nationalspieler sieht sich mindestens als Stammspieler“ brauchen Nationalitäten. | 📌 K32 |
| AS10 | **K02:** Computer-Trainer lösen Gesprächswünsche mit 55 % (Klugheit „normal“), bis es Klugheitsstufen gibt. | 📌 K02 |
| AS11 | **Engine:** Zusammenhalt (±3 %) und Endspiel-Rede (+2 % für ein Spiel) wirken über den Faktor je Spieler in der Minute (`G.bonus`), nicht über die erwarteten Tore vor dem Spiel. Die Note gegen die Erwartung (Form) misst so auch den Zusammenhalt mit. Vergleich vor und nach U8 über vier Seeds (je drei Saisons): Heimsiege 42,75 % gegen 42,75 %, gleich Starke 43,25 % gegen 42,75 %, Favoritensiege 73 % gegen 75 % (n = 54 je Seed, im Rauschen, aber weiter am oberen Rand, AQ7). `tests/kalibrierung.js` zeigt schon vor U8 in jedem Seed rote Werte. | 📌 bei der Gesamtkalibrierung prüfen |
| AS13 | **`tests/sommer.js`, Kondition zum ersten Ligaspiel (Ziel 80–88):** Der Wert schwankt je Seed um mehrere Punkte. Seed 5: vor U8 82,6, danach 79,5; Seed 8: vor U8 76,9, danach 81,2; Mittel über vier Seeds vor U8 80,95, danach 80,85. Kein Effekt von U8, aber der Test ist mit einem Seed zu knapp. | 📌 Test über mehrere Seeds mitteln oder Spanne prüfen |
| AS14 | **`tests/medizin.js`, Rückfall nach einer Zerrung (Ziel 10–15 %):** nach U8 je Seed 16 % (Seed 4), 14 % (5), 13 % (6), 17 % (7), vor U8 mit Seed 4 14 %. U8 berührt Verletzungen nicht, der Wert liegt im Mittel an der oberen Grenze. | 📌 mit K10 nachkalibrieren oder über mehrere Seeds prüfen |
| AS15 | **`tests/akzeptanz.js`, Sensitivität der Abwehr (+0,8 statt 1–3 Punkte):** wie schon in AO7 vor U8. Der Test spielt nur Einzelspiele mit Startwerten, in denen Stimmung und Zusammenhalt noch nicht wirken. | 📌 wie AO7 |
| AS12 | **K33:** Neue Felder für Stimmung, Rollen, Wechselwunsch, Beziehungen, Versprechen, Glaubwürdigkeit und Zusammenhalt (K33 §3). Version bleibt 4, Felder entstehen beim ersten Gebrauch. | ✅ in K33 |

---

## AT. Nachtrag zu deinen Entscheidungen vom 10. November 2026 (Bankzeit, Verträge)

| # | Befund | Status |
|---|---|---|
| AT1 | **K14 Bankzeit nach Grund ersetzt die Einsatz-Lücke aus U8** (K14 §12 Nr. 5): Heute zählt Rotation wegen Frische als fehlende Einsatzzeit, die Nummer 2 im Tor und Talente haben eine kleine Erwartung (15 %) und verlieren leicht, Joker-Tore zählen nicht. | 📌 U8d |
| AT2 | **Neue Daten für U8d:** Spieltagskader je Pflichtspiel (die Bank gibt es in der Engine), Grund des Bankplatzes, Rivalen-Zähler, Profi-Pflichtspiele über die Karriere (heute zählt `apps` nur die Saison). | 📌 U8d, K33 |
| AT3 | **K08 Prägungsereignisse** (Debüt, erstes Topspiel) bauen auf „Unerfahrene freuen sich über Kurzeinsätze“ auf. Beides muss zusammenpassen. | 📌 K08 / U9 |
| AT4 | **K21 Vorlagenprämie** braucht Torvorlagen in der Engine, die es noch nicht gibt. | 📌 U10 oder K34 (Statistik) |
| AT5 | **K21 und K23:** Prämien müssen je Spieltag und am Saisonende gebucht werden. Die Ligaklausel senkt beim Abstieg die Gehaltssumme. Ohne sie bleibt das volle Gehalt, das größte Abstiegsrisiko (K23). | 📌 U10 |
| AT6 | **K21 und K14:** Prämien hängen am Einsatz. Bankplätze kosten Prämien und damit Stimmung (Söldner doppelt). Das gehört in den Baustein „Vertrag“, sobald es Prämien gibt. | 📌 U10 |
| AT7 | **K36:** Prämien und Klauseln ab der A-Lizenz, Verlängern mit Laufzeit und Grundgehalt ab B (K36 §5.2, „später dazu“). | ✅ |

---

## AU. Nachtrag zu deinen Anregungen vom 10. November 2026 (Bankzeit, Personal, Reiche werden reicher)

| # | Befund | Status |
|---|---|---|
| AU1 | **K14 Bankzeit nach Grund** ist auf 25 Fälle erweitert. Einige brauchen andere Konzepte: „Position erklären“ (K15, war ausgelassen) mit dem Fall „passt nicht ins System“ (K06), teurer Neuzugang und Vertragsjahr (K19, K21), Mentor (K08), Leihwunsch (K08, K19), neuer Trainer (K28), Länderspiele (K13, K32). | 📌 U8d und die jeweiligen Konzepte |
| AU2 | **Neue Kaderrolle „Pokal“** (Pokaltorwart, Pokalelf) ergänzt die fünf Rollen aus K14 §3.1. | 📌 U8d |
| AU3 | **K16 Nr. 2 geändert:** Der Platzwart ist jetzt als Greenkeeper eine Rolle im Stab, nicht mehr nur Teil von K26. | ✅ K16, K26 |
| AU4 | **Verhandlungsboni stapeln sich** (Sportdirektor, Berater-Beziehung, Klauseln, Marketingleiter beim Sponsor): Deckel −15 % auf Forderungen, +18 % auf Sponsorangebote. | ✅ K16 §12 Nr. 14, 16 |
| AU5 | **K02 §5.3 bleibt gültig:** Der Vorsprung der Großen entsteht nur aus Regeln (Geld, Anziehung, Personal, Kontakte, Infrastruktur, Talente, Ansehen), nicht aus Zuschlägen. | ✅ K02 §5.3a |
| AU6 | **Kalibrierung:** Heute wird Bayern in neun simulierten Saisons viermal Meister (häufigster Meister). Ziel nach deiner Entscheidung: etwa zwei Drittel (55–75 % über 20 Saisons), nicht 13 von 14 wie zuletzt in echt. Ohne Markt (U10, U11), Geld in echter Größenordnung (U13) und Europapokal (K37) lässt sich das nicht sinnvoll einstellen. | 📌 Test nach U11 |
| AU7 | **Europapokal-Pauschale** (K23) bis zum echten Europapokal: nur Geld, keine zusätzlichen Spiele. Die Belastung durch englische Wochen fehlt damit den Großen, das macht sie etwas stärker als in echt. | 📌 bei der Kalibrierung beachten |
| AU8 | **K26 Logen** bekommen eine zweite Aufgabe: Einladungen für Berater (K22). | ✅ K22 §12 Nr. 3 |
| AU9 | **Machtwechsel über Jahrzehnte:** Ansehen muss sinken können, Computer-Vereine müssen Fehler machen dürfen (Schulden, falsche Käufe, Trainerwechsel), Talent-Jahrgänge müssen schwanken. Sonst bleibt die Rangfolge über 30 Saisons starr. Betrifft K08, K23, K28, K31, K32. | 📌 Langzeittest über 30 Saisons nach U11 |
| AU10 | **Europapokal** ist jetzt fest eingeplant (K37, Welle 4b), nicht mehr nur „später“. Er braucht die Auslandsvereine aus K32, eine eigene Kalibrierung ihrer Stärke, mehr Termine im Kalender (K01, K13) und die Belastung (K07, K12a). Die Pauschale aus K23 fällt dann weg. | 📌 K37 |
| AU11 | **Vereinswert statt Ansehen:** Das Kalibrierziel folgt jetzt dem Vereinswert (Kader, Finanzkraft, Ansehen, Infrastruktur, Stab). K19 (Wahl des Vereins durch Spieler) und K16 (durch Mitarbeiter) sollen ihn statt des reinen Ansehens nutzen. Der Wert muss in K23 oder K28 definiert werden. | 📌 K19, K23, K28 |
| AU12 | **Doping weggelassen, Manipulation als sehr seltene Ereigniskarte** (entschieden 10.11.): K30 §8.4 braucht vom Sportgericht (K09) Wiederholungsspiele und Annullierungen, vom Kalender (K13) Nachholtermine und eine Tabelle, die gestrichene Ergebnisse verträgt. Das ehemalige Ideen-Konzept K38 ist darin aufgegangen. | 📌 K09, K13, K30 |
| AU13 | **K30 Seltenheitsstufen:** Mit 1000 Szenarien in vier Stufen kommen etwa 69 Karten pro Saison, die meisten als Info. Das Budget für Halte und Entscheidungen (K30 §5.1) bleibt die Grenze. Ein Kartenlabor muss die Raten prüfen, weil Bedingungen die echte Häufigkeit senken. | 📌 Gerüst K30 (U12) |

---

## AV. Nachtrag zur Umsetzung U9a (11. November 2026)

| # | Befund | Status |
|---|---|---|
| AV1 | **K18 §3.2 und §5.2 gegen §10:** Mit ±8 bei Kenntnis 20–39 und einem Scout-Fehler von 0,3 × (21 − Qualität) wäre jeder Kauf eines „Besten aus zehn“ in der Mehrzahl der Fälle ein Fehlkauf gewesen, und ein durchschnittlicher Scout hätte die Spanne verbreitert. Kalibriert (K18 §12 Nr. 5). | ✅ |
| AV2 | **K31, K19:** Computer-Vereine kennen noch alle wahren Werte. K18 §7 verlangt, dass auch sie mit Unsicherheit bewerten (glaubwürdige Fehlkäufe und Schnäppchen). | 📌 U11 |
| AV3 | **K32, K08:** Grundkenntnis für Ausland (5) und Jugendspieler (0) ist vorbereitet, aber ohne Auslandspool und Jugendkader noch ohne Spieler. | 📌 U9b, U9c |
| AV4 | **K36:** Neue Bereiche `beobachten` (C) und `suchauftrag` (A) in §5.2 eingetragen. | ✅ |
| AV5 | **Kaderstärke der Gegner** (Vorbericht, Spielkarte) bleibt ein genauer öffentlicher Wert. Wer will, kann daraus grob auf einzelne Spieler schließen. | 📌 mit der Gegnerbeobachtung prüfen |
| AV6 | **Talent fremder Spieler:** Die Sterne haben ihren Schätzfehler wie bisher, aber die Kenntnis macht sie noch nicht genauer (K18 §3.2 sieht das vor). | 📌 U9c (Jugend) |
| AV7 | **K33:** neue Felder `kenntnis`, `auftraege`, Rolle `scout`. | ✅ in K33 |
| AV8 | **Tempo der Engine** (`tests/akzeptanz.js`, höchstens 4 ms je Spiel): diesmal 4,79 ms. U9a ändert die Engine nicht, eine direkte Messung vor und nach U9a auf derselben Maschine ergibt beide Male etwa 6 ms (andere Messart). Die Maschine schwankt (wie AO7). | 📌 wie AO7 |
| AV9 | **Fehler aus U8, gefunden vom Zufallstest:** Nach dem Saisonwechsel blieb ein Gesprächswunsch stehen, wenn der Vertrag des Spielers ausgelaufen war. Behoben (`kabineNachSaisonwechsel`). | ✅ |

---

## AW. Nachtrag zur Umsetzung U9b (11. November 2026)

| # | Befund | Status |
|---|---|---|
| AW1 | **K32 §3.1 gegen den Code:** „Gespeichert in `S.pl`“ hätte jede Schleife über die Ligaspieler getroffen (Training, Spieltag, Kabine, Markt setzen einen deutschen Verein voraus). Der Pool liegt getrennt in `S.ausland.pl`, mit eigenem Nummernkreis und eigenen Zufallsströmen. Zwei simulierte Saisons liefern nach U9b dieselben Ergebnisse wie davor. | ✅ K32 §12 Nr. 7, 8 |
| AW2 | **K32 §3.1 gegen §10 (Pool stabil, Gleichgewicht):** Ein frisch erzeugter Pool ist nicht im Gleichgewicht. Alle Talente waren gleich jung und wuchsen zusammen hoch: Spieler ab Stärke 85 stiegen von 100 auf 167 und fielen auf 87, über 13 Saisons. Jetzt läuft der Pool beim Aufbau sechs Saisons vor. | ✅ K32 §12 Nr. 9 |
| AW3 | **K32 §5.2 (Talent nach Ansehen) gegen K03 (Talent = Stärke + Zufall):** Mit der Talent-Tabelle aus K03 allein wuchsen bei den Spitzenvereinen rund 30 Spieler ab Stärke 90 heran, bis 97. Im Pool hängt das Talent deshalb am Verein (höchstens Grundstärke + 6, Talente + 8). | ✅ K32 §12 Nr. 6 |
| AW4 | **K32 §3.1, §7, §10:** „Auslandsvereine kaufen und verkaufen wie Computer-Vereine“ gilt bisher nur gegenüber dir (Kauf, Angebote für deine Spieler) und innerhalb des Pools (Wechsel zu größeren Vereinen im Sommer). Computer-Vereine kaufen noch nicht im Ausland, Auslandsvereine nicht bei ihnen. Die Tests „Abwanderung“ und „Rückkehrer“ aus K32 §10 fehlen deshalb. | 📌 U11 (K31), `tests/welt.js` |
| AW5 | **K32 §12 Nr. 3:** Die Nationen-Tabelle hat 148 Nationen statt aller Länder der Welt (alle mit abrufbarem Rang und alle, die im Spiel vorkommen). | ✅ vorläufig, K32 §12 Nr. 17 |
| AW6 | **AS9 teilweise erledigt:** Alle Spieler haben eine Nationalität, `landsleute()` und `gleicheSprache()` stehen bereit. Die Wirkung fehlt: Integration und Deutschkenntnisse (K03 §5.5), Heimweh, Grüppchen und Freundschaft unter Landsleuten (K14). „Nationalspieler sieht sich mindestens als Stammspieler“ braucht Nominierungen (K13). | 📌 K03, K14, K13 |
| AW7 | **K13:** Nationen-Tabelle und Nationalitäten sind da, Nominierung, Abstellung und Rückkehr nicht. Der Auslandspool liefert die Spieler ausländischer Ligen dafür. | 📌 eigener Schritt |
| AW8 | **K18 §12 Nr. 9 verschärft sich im Ausland:** Die Ablöseforderung beruht auf dem wahren Wert. Bei Grundkenntnis 5 (Spanne ±10) verrät sie mehr als die Spanne. | 📌 U10 (Verhandlung, Preis als Signal) |
| AW9 | **K16, K18:** Das Gebiet eines Scouts ergibt sich aus seiner Nummer (etwa die Hälfte Inland, je ein Viertel Jugend und Ausland). Seit U9b zählt es, deshalb steht es jetzt in der Stab-Ansicht. Vereine mit einem Scout haben oft keinen für das Ausland. Computer-Vereine nutzen ihre Scouts noch nicht. | ✅ sichtbar, 📌 U11 |
| AW10 | **K36:** neuer Bereich `ausland` (B-Lizenz), Suchauftrag im Ausland mit `suchauftrag` (A), Angebote aus dem Ausland mit `transfers` (C), Auslandsmarkt ansehen frei. | ✅ K36 §5.2 |
| AW11 | **K33:** neue Dateien (`daten/ausland.js`, `daten/nationen.js`, `js/ausland.js`), neue Felder (`nat`, `ausland`, `krit.region`). Spielstand: zum Start 1,7 MB (Pool 0,74 MB), nach einer Saison 2,4 MB, höchstens 2,53 MB in sechs Saisons. Der Zuwachs kommt von den Ligaspielern (von 1,0 auf 1,6 MB, viele Felder mit langen Nachkommastellen aus U6–U8), nicht vom Pool. Das Ziel 3 MB hält, die Reserve ist klein. | ✅ in K33, 📌 Werte der Ligaspieler runden |
| AW12 | **K23:** Reisekosten Ausland, Budget der Auslandsvereine (Finanzkraft² × 12.000 €) und der Ablösefaktor sind Spielwerte. | 📌 K23 |
| AW13 | **K37 (AU10):** Ansehen und Finanzkraft der Auslandsvereine sind von mir geschätzt, die Teamstärke ist die Grundstärke aus dem Ansehen. Für den Europapokal braucht das eine eigene Kalibrierung. | 📌 K37 |
| AW14 | **Datenpflege:** Die Websuche hat mehrere Annahmen korrigiert, die ich ohne Prüfung getroffen hätte (West Ham, Girona und Nantes abgestiegen, Belgien mit 18 Vereinen, Coventry, Hull, Le Mans und Vaduz aufgestiegen). Die Vereinsliste gilt für 2026/27 und veraltet mit jeder Saison (K32 §4.2). Die Nationalitäten stammen aus maschinell gelesenen Wikipedia-Tabellen. Drei ungewöhnliche Einträge (zwei Nachwuchsspieler von Hertha BSC, einer von Energie Cottbus) habe ich ein zweites Mal abgerufen und so belassen. | 📌 Datenpflege je Saison |
| AW15 | **Tests, die schon vor U9b rot waren, sind unverändert.** Gemessen auf derselben Maschine mit dem Stand vor U9b in einem zweiten Ordner: `tests/kalibrierung.js` Ausgabe Zeile für Zeile gleich (vier rote Werte: Elfmeter pro Spiel, Sieg des Favoriten, Heimsieg gleich starker Teams, Spanne Ballbesitz), `tests/medizin.js` gleich (Rückfall nach Zerrung 17 % von 930), `tests/akzeptanz.js` gleich bis auf das Tempo (Abwehr +0,8; Tempo 3,76 ms nach U9b, 3,56 ms davor, beide grün). | 📌 wie AS13–AS15, AV8 |
| AW16 | **`tests/README.md`:** „etwa 1 s je Saison“ für `tests/sim.js` war veraltet. Gemessen sind 18 s je Saison, vor und nach U9b gleich. | ✅ berichtigt |
| AW17 | **Aufbau einer neuen Welt:** etwa 0,3 statt 0,12 Sekunden (Pool mit Vorlauf). Die Spielererzeugung ist dafür beschleunigt (41 statt 76 Mikrosekunden je Spieler, gleiche Welt: Prüfsumme vor und nach der Änderung gleich). | ✅ |
| AW18 | **Alte Spielstände** haben keinen Pool und keine Nationalität (Anzeige „unbekannt“). Die Version bleibt 4, wie bei U8 und U9a (PLAN §1 Nr. 10). | ✅ |

---

## AX. Nachtrag zur Umsetzung UL (12. November 2026)

| # | Befund | Status |
|---|---|---|
| AX1 | **K36 §5.2 gegen §5.1 Nr. 1:** Die Tabelle sah für Einstellung („normal“) und Sommer (Urlaub nach Belastung) eigene Regeln der Automatik vor. Grundsatz 1 verlangt aber dieselbe Regel wie bei den Computer-Vereinen. Gebaut ist die Regel der Computer-Vereine („Spiel der Saison“ in wichtigen Spielen, übliche Urlaubslänge). | ✅ K36 §12 Nr. 16 |
| AX2 | **K36 §7, AR4, AQ3:** Computer-Vereine spielen weiter keine Testspiele. Die Automatik plant sie nur für dich (zwei gegen Amateure). Über sechs Seeds holt der Verein damit 52,2 Punkte, ohne die Testspiele 53,5, als Computer-Verein 53,7. Der Unterschied liegt im Rauschen, zeigt aber in die falsche Richtung. | 📌 K11, U11: Testspiele für alle oder Automatik ohne |
| AX3 | **K06 §7 gegen K36:** Computer-Trainer konterten mit 25 % „deinen Lieblingsstil“, auch wenn ihn dein Co-Trainer gewählt hatte. Das war ein Nachteil nur für deinen Verein (Seed 15: 39 statt 47 Punkte). Die Reaktion gilt jetzt nur, wenn du den Stil selbst wählst. | ✅ |
| AX4 | **K23 gegen K36 §10 (gleiche Welt wie ein Computer-Verein):** Dein Verein hat echte Buchhaltung, Computer-Vereine bekommen Einnahmen nach Formel. Dadurch unterscheidet sich das Konto, später der Transfermarkt, und über den gemeinsamen Tageszufall irgendwann auch dein Kader (Seed 15: nach 206 Tagen, ein Spieler nach einer Krankheit mit 72 statt 76 % Frische). Bis dahin sind beide Welten Tag für Tag gleich. | 📌 K23, U11 (eine Buchhaltung für alle) |
| AX5 | **K36 §10 „kein Nachteil“:** Eine einzelne Saison schwankt um mehrere Punkte, sechs Seeds tragen das Ziel „höchstens 2 Punkte“ nur knapp (gemessen −1,5). Der Test ist ergänzt um den Gleichschritt über 150 Tage, der die Gleichheit der Regeln genau prüft. | ✅ K36 §12 Nr. 28 |
| AX6 | **AR6 erledigt:** Erinnerungen und Halte aus Bereichen, die der Stab führt, entfallen (Sportgericht-Frist, Verträge, Gesprächswunsch, Angebote). In der ersten Saison gibt es mit Lernstufen 39 Halte, ohne 54 (Seed 5). | ✅ |
| AX7 | **AR5 bleibt offen:** K16 §5.1 (Rauschen der Automatik nach Qualität des Mitarbeiters) ist nicht gebaut. Die Automatik entscheidet wie ein Computer-Verein, unabhängig von der Qualität deines Stabs. | 📌 K16 |
| AX8 | **K36 §8:** Meldungen des Stabs stehen einzeln im Posteingang, die Sammlung im Wochenbericht fehlt. Die „kleine Aufgabe“ auf der Aufstiegskarte ist die Liste der Aufgaben der nächsten Lizenz. | 📌 klein |
| AX9 | **Lücke in K36 §5.2:** Die Stufe der Jugendarbeit hatte keine Lizenz. Neu `jugend` (B). Aufstellung und Grundordnung haben eine freiwillige Automatik. | ✅ K36 §12 Nr. 15 |
| AX10 | **Fehler aus früheren Schritten, beim Lesen gefunden (K07, K03):** Das Feld `eig` am Spieler ist doppelt belegt. `js/spieler.js` speichert dort die Liste der Eigenschaften, `js/training.js` den Fortschritt einer Umschulung je Position (`p.eig[pos]`), `eignung()` liest ihn von dort. Der Fortschritt hing damit an einer Liste, ging beim Speichern und Laden verloren und wurde am 1. Juli überschrieben (nachgemessen: 60 % Eignung nach fünf Wochen, nach dem Laden wieder der Grundwert). Behoben: Die Umschulung hat das eigene Feld `ue`, `tests/training.js` prüft den Fortschritt nach Speichern, Laden und Saisonwechsel. Der Test hatte den Fehler verdeckt, weil er das Feld vor der Messung selbst ersetzte. | ✅ behoben |
| AX11 | **K35a:** Rolle und Spieler standen in einem Beschriftungsblock (zwei Auswahlfelder in einem `label`). Ein gesperrtes Rollenfeld blockierte dort die Spielerauswahl für Bedienhilfen und den Browser-Test. Gesperrte Rollen stehen jetzt nur als Kürzel da. Allgemein gilt: ein Bedienelement je Beschriftung. | ✅, 📌 K35b |
| AX12 | **Beim Bau selbst verursacht und behoben:** Vier Kommentare am Zeilenende hatten Code auf derselben Zeile auskommentiert (Angebotsprüfung im Markt, Startelf beim Spielstart, Reaktion der Gegner in der Taktik, Rollenwahl in der Aufstellung). Gefunden über den Browser-Test und eine Suche, vor dem Commit behoben. | ✅ |
| AX13 | **Tests, die schon vorher rot waren, sind unverändert:** `tests/kalibrierung.js` Ausgabe Zeile für Zeile wie vor U9b und UL (vier rote Werte), `tests/medizin.js` Rückfall nach Zerrung 17 % von 930, `tests/akzeptanz.js` gleich bis auf das Tempo (Abwehr +0,8; Tempo 3,09 ms, grün). Ohne Lernstufen ist die simulierte Saison dieselbe wie vor UL. | 📌 wie AS13–AS15, AW15 |
| AX14 | **K33:** neues Feld `lizenz`, neue Datei `js/lizenz.js`. Version bleibt 4. | ✅ in K33 |

---

## AY. Nachtrag zur Umschulung (Entscheidung vom 12. November 2026)

| # | Befund | Status |
|---|---|---|
| AY1 | **K07 §3.3 gegen deine Entscheidung:** Bisher ließ sich jeder Feldspieler auf jede Feldposition umschulen, bis 90 %, in jedem Alter. Jetzt: nur Nachbarpositionen, entfernte nur bis 19 Jahre oder mit „vielseitig“, Torwart nie, Tempo und Höchstwert nach Alter, eine Umschulung je Laufbahn. | ✅ K07 §3.3, §12 Nr. 13 |
| AY2 | **„Nachbarposition“ war nirgends festgelegt.** Sie folgt jetzt der Eignungstabelle aus K03 §3.1a (`REGELN.engine.eignung.nah`): Nachbarn sind die Paare, die dort als verwandt stehen. Wer die Tabelle ändert, ändert auch die Umschulung. | ✅ vorläufig |
| AY3 | **„Bestimmtes Talent“** ist das Merkmal „vielseitig“. Ein eigenes Talent je Zielposition gibt es nicht. | ✅ vorläufig, 📌 K03 falls du ein eigenes Merkmal willst |
| AY4 | **K31:** Computer-Vereine schulen nicht um („nur bei Mangel auf einer Position“ aus K07 §7 ist nicht gebaut). Mit den strengeren Regeln bleibt das selten, wenn es kommt. | 📌 U11 |
| AY5 | **K07 §3.3:** „Einsätze auf der neuen Position zählen wie eine Trainingswoche zusätzlich“ ist weiter nicht gebaut. | 📌 klein |

---

## AZ. Nachtrag zu U8d Bankzeit nach Grund (13. November 2026)

| # | Befund | Status |
|---|---|---|
| AZ1 | **K14 §5.1 gegen §12:** Der Baustein „Einsatz“ hat die Spanne −28 bis +10, der Rivalen-Zähler kommt mit bis zu −10 dazu. Innerhalb der Spanne war der Test „zehn Spiele hinter dem Rivalen führen zum Gesprächswunsch“ nicht erreichbar (Trägheit 20 % pro Woche). | ✅ K14 §12 Nr. 25, vorläufig |
| AZ2 | **K14 §12 Nr. 13 (U8):** Der feste Faktor 1,5 gegen erklärte Rivalen entfällt, der Zähler ersetzt ihn. Ein erklärter Rivale in der Startelf zählt wie ein Konkurrent mit höchstens 3 Punkten Abstand. | ✅ |
| AZ3 | **K05 §3.2:** Die Bank wählt der Co-Trainer, eine eigene Bankwahl gibt es nicht. Der Fall „Tribüne“ wäre für dich nie eingetreten. Neu: Tribüne an der Spielerkarte. Eine volle Bankwahl bleibt offen. | ✅ klein, 📌 K05 |
| AZ4 | **K15 §5.4:** „Rotation ankündigen“ hieß in K14 „vierte Mannschaftsansprache“, es ist die fünfte (nach Rückendeckung, Weckruf, Ziel, Endspiel). | ✅ K15 §5.4, K14 §12 Nr. 36 |
| AZ5 | **K31:** Computer-Vereine rotieren kaum (etwa 25 Fälle je Saison), weil ihre Aufstellung die Frische nur über die Stärke kennt. Sie kennen weder die Rolle „spielt im Pokal“ noch die Ankündigung. Offen aus U8 bleibt die Wochen-Stammelf mit Rotation nach Rollen. | 📌 U11 |
| AZ6 | **K06, K36:** Stellt der Co-Trainer für dich auf (Automatik), spielt er die beste Elf auch im Pokal. Eine Rolle „spielt im Pokal“ wird dann enttäuscht. | 📌 K06 oder U11 |
| AZ7 | **K03, K04:** „Profi-Pflichtspiele über die Karriere“ gab es nicht. Für vorhandene Spieler sind sie aus dem Alter geschätzt (bis 18 Jahre null). Echte Laufbahndaten kommen mit der Historie (K34). | ✅ vorläufig, 📌 K34 |
| AZ8 | **K14 §12, Fälle für spätere Schritte:** teurer Neuzugang und Vertragsjahr (U10, K19, K21), Altstar, Mentor und Leihwunsch (U9c, U10), passt nicht ins System mit dem Gespräch „Position erklären“ (K06, K15), neuer Trainer (K28, U12), Länderspiele (K13). Im PLAN §7 bei den Schritten vermerkt. | 📌 |
| AZ9 | **K10:** Rückkehrer haben Frische 70 bis 80 %. Damit greift bei Stammspielern nach dem Aufbau oft zuerst die Rotation. Beides entschuldigt die Bank, das passt zusammen. | ✅ |
| AZ10 | **K13 §5.2 Supercup gegen 72 Stunden:** Der Termin wurde nur gegen den 1. Spieltag der Bundesliga und die erste Pokalrunde geprüft. Ein Pokalsieger aus der 2. Liga hatte am Tag danach ein Ligaspiel (tests/wettbewerbe.js, sichtbar geworden durch andere Ergebnisse nach U8d). Jetzt hält der Supercup Abstand zu den Ligaspielen beider Teilnehmer und rückt sonst wochenweise vor. | ✅ |
| AZ11 | **tests/training.js „dauerhaft hart“:** Die Prüfung verglich einen einzelnen Verein (etwa 14 Trainingsverletzungen je Saison). Das Rauschen war größer als die Wirkung (+12 bis +17 %, gemessen an allen Vereinen), die Prüfung fiel je nach Lauf rot oder grün aus. Jetzt trainieren im Vergleichslauf alle Vereine hart, verlangt sind mindestens 5 % mehr. | ✅ |
| AZ12 | **K36 §10 „Kein Nachteil“ nach U8d:** Der Test fiel auf −4,7 Punkte (sechs Seeds), vorher −1,5. Nachgemessen über 18 Seeds auf dem alten und dem neuen Stand: −1,2 ± 1,7 gegen −2,5 ± 1,6, gepaart −1,3 ± 1,3. Ein Rückschritt durch U8d ist nicht nachweisbar, der Gleichschritt-Test (150 Tage Tag für Tag gleich) ist grün. Der feste Vergleich des Mittels mit −2 war bei dieser Streuung ein Münzwurf. Der Test prüft jetzt, ob ein Nachteil von mehr als 2 Punkten nachweisbar ist. Das Ziel selbst bleibt unbelegt. | ✅ Test, 📌 U11 (Buchhaltung, Testspiele) |
| AZ13 | **Kalibrierung nach U8d:** weiter vier rote Werte, einer hat gewechselt. „Heimsieg gleich starker Teams“ ist grün, „Bundesligist kommt im Pokal gegen Amateure weiter“ ist rot (97 % bei 61 Spielen, Ziel 88 bis 94 %, vorher 90 % bei 67). Favoritensiege 85 % statt 82 % (72 Spiele). Bei diesen Fallzahlen passt das zu Rauschen, die Kabine wirkt auf Amateure nicht. Beobachten. | 📌 beobachten |
| AZ14 | **K31, K19 (Fund des Fuzz-Tests):** Wer einen Verein mit zu kleinem Kader verließ (hier 13 Spieler nach vielen Vertragsauflösungen), hinterließ einen Computer-Verein, der erst im Sommer auffüllte. Jetzt füllt der alte Verein beim Vereinswechsel sofort auf, nach derselben Regel wie im Sommer. | ✅ |

---

## BA. Nachtrag zu U9c Jugend (13. November 2026)

| # | Befund | Status |
|---|---|---|
| BA1 | **K08 §5.1 gegen deine Vorgabe vom 13.11.:** Der Entwurf hing das Talent des Jahrgangs an die Stufe der Ausgaben im selben Jahr. Jetzt hängt es am Jugendniveau, das den Ausgaben über viele Saisons folgt (§5.0). | ✅ K08 §5.0, §5.1 |
| BA2 | **K08 §5.1 gegen die Welt:** Der Entwurf rechnete mit einer festen Basis je Liga (54, 50, 46). Die Aufrücker der Computer-Vereine hängen aber an der Grundstärke des Vereins. Gebaut ist die Grundstärke, sonst wären Jugendspieler eines Spitzenvereins zu schwach und die eines Aufsteigers zu stark. | ✅ vorläufig |
| BA3 | **K08 §7 „gleiche Regeln für Computer-Vereine“:** Nur dein Verein hat einen Jugendkader. Abschlag und Abstand sind so kalibriert, dass die zwei Besten eines Jahrgangs den zwei Aufrückern eines Computer-Vereins entsprechen. Computer-Vereine haben kein Jugendniveau und verkaufen keine Jugendspieler. | ✅ vorläufig, 📌 K31 |
| BA4 | **K36 und alte Spielstände:** Bisher kamen bei deinem Verein jeden Sommer zwei Spieler von selbst. Jetzt nur noch mit der Automatik `jugendkader`. Ohne Lernstufen musst du selbst aufrücken lassen, eine Nachricht erinnert vier Wochen vor Saisonende. Der Simulator der Tests holt deshalb selbst zwei Spieler je Sommer. | ✅, Hinweis in den offenen Entscheidungen |
| BA5 | **K08 §5.4 gegen K31:** Die Belastung junger Spieler kostet Stimmung und erhöht das Verletzungsrisiko nur bei deinem Verein. Computer-Trainer achten nicht darauf, sonst hätten ihre jungen Stammspieler dauernd Frust. | 📌 U11 |
| BA6 | **K08 §5.3:** „Öffentlich kritisieren“ und „Presse abschirmen“ fehlen (K29). Dafür zählt Kritik im Einzelgespräch mit ×1,5. Das Derby als Topspiel fehlt (K27). | 📌 K29, K27 |
| BA7 | **K16:** Der Jugendtrainer ist als Rolle gebaut, der Jugendleiter und der Leihmanager nicht. Jugendtrainer kommen wie die Scouts mit eigenem Zufallsstrom zum Stab, damit der übrige Stab unverändert bleibt. | ✅, 📌 U10 (Leihmanager) |
| BA8 | **K03:** Die Eigenschaft „Mentor“ ist jetzt sichtbar, weil sie eine Wirkung hat (Pate, Bankplatz). „Integrationsfigur“, „vereinstreu“ und „Heimweh-Typ“ bleiben unsichtbar. | ✅ |
| BA9 | **K23 Finanzen:** Neue Einnahme „Jugend: Abgänge“. Bei einem Spitzenverein kann ein starker 19-Jähriger ohne Profivertrag etwa 2 Mio € Ausbildungsentschädigung bringen. Das ist viel und gehört in die Kalibrierung der Finanzen. | 📌 K23 |
| BA10 | **K08 §10 „Spätzünder“** (etwa 5 % der Zwei-Sterne-Talente) ist nicht gemessen. Der Mechanismus ist da (ein Schub hebt mit 25 % das Talent um 2 bis 6). Die Messung braucht viele Saisons. | 📌 mit der Kalibrierung |
| BA11 | **tests/medizin.js nach U9c:** „Kreuzbandrisse in der 1. Liga 3–8 pro Saison“ ist beim Standard-Seed rot (8,5, vorher 6,5). Gegengeprüft mit drei Seeds auf dem Stand vor und nach U9c: 6,5 / 8,5 / 5,5 gegen 8,5 / 8,5 / 6,0. Schon vorher lag ein Seed über der Grenze. Der Unterschied (41 gegen 46 Risse in sechs Saisons) liegt im Rauschen, U9c hebt das Risiko nur bei eigenen jungen Spielern über der Belastungsgrenze. Die obere Grenze 8 ist für zwei Saisons zu knapp. | 📌 beobachten, Grenze mit der Kalibrierung prüfen |
| BA12 | **tests/akzeptanz.js Tempo nach U9c:** 4,88 ms pro Spiel bei einer Grenze von 4 ms. Direkt nacheinander gemessen rechnet der Stand vor U9c auf derselben Maschine gleich schnell (4,2 bis 4,4 ms gegen 4,3 bis 4,5 ms), die Maschine war an diesem Abend langsamer als sonst (sonst 2,9 bis 3,8 ms). Eine ganze Saison im Simulator dauert mit U9c etwa 7 % länger (Jugendkader, Prägungen). | ✅ kein Rückschritt der Engine, 📌 Tempo beobachten |
| BA13 | **tests/spielermodell.js und tests/pruefungen.js:** „Niemand überschreitet sein Talent“ verglich mit dem Talent vom Saisonbeginn. Ein Schub darf das Talent heben, verglichen wird jetzt mit dem höheren Wert. Die Datenprüfung der Browser-Tests kennt jetzt den Jugendkader. Nach einem Knacks konnte das Talent um bis zu einen halben Punkt unter die Stärke fallen, das ist behoben. | ✅ |

---

## BB. Nachtrag zu U9d Zweite Mannschaft (15. November 2026)

| # | Befund | Status |
|---|---|---|
| BB1 | **PLAN §4 (K08) „Zweite Mannschaft in der Regionalliga“ gegen die echten Daten:** Nur 20 Vereine aus der 1. und 2. Liga haben 2026/27 eine Zweite in der Regionalliga, zwei in der 3. Liga, 15 Vereine (auch Drittligisten) eine in der Oberliga. Leverkusen, Wolfsburg, Union, Leipzig und Heidenheim haben keine. Die Zweite hängt deshalb an den Daten (`zw`), nicht an der Liga. | ✅ K08 §5.6, §12 Nr. 19 |
| BB2 | **K13 §12 Nr. 4 und 11 (Regel für Zweitmannschaften, „echte Regel prüfen“):** Laut Websuche dürfen Zweite von Drittligisten nicht in der Regionalliga spielen (Düsseldorf II 2026 in die Oberliga). Die bisherige Regel „eine Liga tiefer“ war zu mild. Für die Zweite deines Vereins gilt jetzt die echte Regel, Hoffenheim II und Stuttgart II nehmen als Zweite eines Drittligisten nicht an der Aufstiegslosung teil. Den Wortlaut der Spielordnung habe ich nicht gelesen (dfb.de aus dieser Sitzung nicht erreichbar). | ✅ K13 §12 Nachtrag, K32a §12 |
| BB3 | **K13 §3.7, K32a:** Hoffenheim II und Stuttgart II im Regionalliga-Pool stehen weiter in Liga 4, auch wenn ihre erste Mannschaft in der 3. Liga spielt (eigentlich Oberliga, die es im Spiel nicht gibt). Sie werden nur nicht gelost. | 📌 mit dem Ausbau des Unterbaus |
| BB4 | **K08 §5.6 gegen K32a §4.4:** Die Zweite deines Vereins (außer Hoffenheim und Stuttgart) steht nicht im Regionalliga-Pool. Als Meister der Regionalliga verzichtet sie auf die 3. Liga. Sonst hätten 20 neue Pool-Einträge die Losgewichte und damit die Welt verändert. | ✅ vorläufig, K08 §12 Nr. 25 |
| BB5 | **Exploit beim Bau gefunden:** Mit dem Mindestwert der Jugend (100.000 €) ließ sich fast jeder Amateur verkaufen, ein 23-Jähriger mit Stärke 40 brachte rund 210.000 €. Mit 22 kostenlosen Neuen je Sommer wäre die Zweite eine Geldquelle gewesen. Verkauf jetzt nur ab Stärke 59 (Kaderspieler der 3. Liga), zum halben Marktwert. | ✅ K08 §12 Nr. 27 |
| BB6 | **K23 (wie BA9):** Der Marktwert ist im unteren Bereich hoch: Ein Spieler mit Stärke 58 und 21 Jahren ist rund 2 Mio € wert, echte Regionalligaspieler eher 100.000 bis 500.000 €. Das betrifft Jugend, Zweite und 3. Liga gleich und gehört in die Kalibrierung der Finanzen. | 📌 K23 |
| BB7 | **Talent der Neuen ohne Deckel:** Im ersten Entwurf war nur ihre Stärke gedeckelt. Sie wuchsen mit Spielpraxis in einer Saison auf 63 bis 65 (Drittliga-Niveau), weit über ein gutes Team der Regionalliga. Jetzt ist das Talent gedeckelt (Deckel + 2), die Stärke folgt. | ✅ K08 §12 Nr. 22 |
| BB8 | **Erster Kader zu schwach:** Ohne Vorlauf war der erste Kader ein ganzer Jahrgang von Neuen. Im ersten Simulator-Lauf stieg Gladbach II in der ersten Saison ab (Platz 17). Die Älteren wachsen jetzt beim Aufbau ihre Jahre in der Zweiten nach, wie beim ersten Jugendkader. Gemessen bei Stufe 3: erste Saison im Schnitt 56,2, spätere Saisons 57,2. | ✅ K08 §12 Nr. 24 |
| BB9 | **K36:** zwei neue Bereiche `zweite` und `zweitekader` (B-Lizenz, mit Automatik), 42 Bereiche. | ✅ K36 §5.2, §12 Nr. 32 |
| BB10 | **K33:** neue Felder `zw`, `zwV`, `zwL`, `zwSt`, `zwErg`, `zwHist`, `zid`, am Verein `zws`, am Spieler `zwJ`, in den Daten `zw` und `ol`, neue Datei `js/zweite.js`. Version bleibt 4, alte Spielstände bekommen die Zweite beim ersten Zugriff. | ✅ K33 |
| BB11 | **Offen aus PLAN §4 (K08):** „Was tun Vereine ohne Zweite (Leihe oder Abgang)?“ Bis U10 bleibt es beim Abgang mit 19. Profis in die Zweite abstellen kommt ebenfalls mit U10, weil es dieselben Aufräumarbeiten braucht wie die Leihe. | 📌 U10 |
| BB12 | **Neu gefunden:** Die DFL führt 2026/27 mit der „Bundesliga Talent Series“ einen freiwilligen U21-Wettbewerb ein (laut Suchergebnissen 26 Teams aus 1. und 2. Liga, ohne Leverkusen, Stuttgart, Freiburg, Augsburg, Hoffenheim, Köln und Mainz). Er ist nicht im Spiel. Für Vereine ohne Zweite wäre er die naheliegende Spielpraxis. | 📌 Idee, mit dir abstimmen |
| BB13 | **Gleiche Welt:** Die Zweite würfelt mit eigenen Strömen. `tests/kalibrierung.js` und `tests/medizin.js` geben nach U9d Zeile für Zeile dasselbe aus wie vorher (gemessen mit dem Stand vor U9d in einem zweiten Ordner), `tests/akzeptanz.js` bis auf das Tempo ebenso. | ✅ |
| BB14 | **Tests, die schon vorher rot waren, sind nicht schlimmer geworden:** `tests/kalibrierung.js` drei rote Werte wie vorher (Elfmeter pro Spiel, Heimsieg gleich starker Teams, Spanne Ballbesitz; der Favoritensieg ist bei diesem Seed nicht rot), `tests/medizin.js` wie vorher (Rückfall nach Zerrung 15 % von 952, Kreuzbandrisse 8,5), `tests/akzeptanz.js` wie vorher (Abwehr +0,8, Verhältnis der Bereiche, Tempo). Tempo 5,88 ms nach U9d gegen 5,44 ms vorher, beide über der Grenze 4 ms. Direkt nacheinander gemessen (Liga 1, 306 Spiele, dreimal im Wechsel) vorher 5,56 / 5,47 / 7,21 ms, nachher 6,30 / 5,81 / 6,42 ms: kein messbarer Unterschied, U9d ändert die Engine nicht. Die Maschine schwankt (wie AO7, AV8, BA12). | 📌 wie AS13–AS15, BA11, BA12 |
| BB15 | **`tests/lizenz.js` „Kein Nachteil“:** −3,2 ± 3,4 Punkte über sechs Seeds (ein Seed 37:53), der Test ist grün (ein Nachteil über 2 Punkte ist nicht nachweisbar). Der Stand vor U9d liefert exakt dieselben sechs Paare. Die große Streuung stammt also nicht aus U9d. | 📌 wie AZ12, U11 |
| BB16 | **Alle übrigen Tests grün:** `zweite`, `jugend`, `spielermodell`, `schwierigkeit`, `live`, `taktik`, `training`, `sommer`, `testspiele`, `wettbewerbe`, `disziplin`, `stab`, `scouting`, `lizenz`, `ausland`, `kabine`, `zufall`, dazu einzeln die Browser-Tests `ui-zwei-saisons` (mit dem neuen Schritt für die Zweite), `fuzz-karrieren`, `live-neuladen`, `ui-lernstufen` und `seed`. | ✅ |

---

## BC. Nachtrag zu U10a Transfers I (17. und 18. November 2026)

| # | Befund | Status |
|---|---|---|
| BC1 | **K19 §5.6 gegen den bisherigen Code (H6):** Wechsel gingen jederzeit. Jetzt gelten die Fenster für alle (1.7. bis 1.9., 1.1. bis 1.2.). Außerhalb wird verhandelt und bezahlt, gewechselt wird zum Fensterbeginn. Computer-Vereine wechseln nur im Fenster (26 je Saison gemessen, vorher 29 über das ganze Jahr). | ✅ K19 §12 Nr. 5 bis 7 |
| BC2 | **K19 §3 gegen K19 §5.1:** §3 erweitert den Marktwert um Restlaufzeit und Merkmale, §5.1 nimmt die Restlaufzeit in den Vereinswert. Doppelt gezählt wäre falsch. Gebaut: Marktwert unverändert, Restlaufzeit nur im Vereinswert. Merkmale (+4 % je Merkmal) sind nicht gebaut. | ✅ vorläufig, K19 §12 Nr. 8 |
| BC3 | **K19 §10 „faire Angebote“:** Am reinen Marktwert liegen 57 % der Angebote zwischen 80 und 120 %, bereinigt um die Restlaufzeit 98 %. Spieler mit einem Jahr Restvertrag bringen 60 % (K19 §5.1). Der Test misst bereinigt. | ✅ vorläufig |
| BC4 | **Beim Bau gefunden (tests/ausland.js):** Inländische Bieter brauchten Bedarf und einen Vereinswert von mindestens 80 % der Forderung, Auslandsvereine rechneten ohne Restlaufzeit. Bei kurzen Verträgen blieben fast nur Auslandsvereine, der Anteil stieg von 30 auf 48 bis 72 %. Jetzt bieten alle mit derselben Formel (Marktwert × Restlaufzeit, im Inland dazu Bedarf und Finanzlage), ein Gebot darf unter der Forderung liegen. Anteil wieder 27 bis 30 %. | ✅ |
| BC5 | **K31 und K19 §5.4:** „Bedarf“ ist ein Ersatz für die Kaderplanung der Computer-Vereine (schwächster Stammspieler der Positionsgruppe). Computer-Vereine kaufen untereinander weiter nach der alten Regel (Transferliste, Niveau, Kader), nur im Fenster. | 📌 U11 |
| BC6 | **K17, K18 im Vereinswert:** Beziehung (±15 %) und Schätzung über das eigene Scouting fehlen. Computer-Vereine bewerten mit wahren Werten (wie AV2). | 📌 U11, U12 |
| BC7 | **K19 §4.1:** Antworten kommen sofort statt nach einem bis fünf Tagen, Konkurrenz um denselben Spieler gibt es nicht (K20). Bestandteile (Raten, Boni, Weiterverkauf) und Tausch fehlen. | 📌 K20, später |
| BC8 | **Ausland:** Die echten Fenster im Ausland weichen ab (England schließt teils früher, die Türkei und Saudi-Arabien später). Im Spiel gelten die deutschen Fenster auch für Käufe und Verkäufe ins Ausland. | ✅ vorläufig |
| BC9 | **Kalibrierung nach U10a:** Im Standardlauf (vier Saisons, Seed 5) vier Problemwerte statt drei: Elfmeter pro Spiel, Favoritensieg, Heimsieg gleich starker Teams, Bundesligist gegen Amateure im Pokal; die Spanne beim Ballbesitz ist dafür im Ziel. Gegengeprüft mit drei Seeds auf dem Stand vor und nach U10a (je drei Saisons): vorher 3, 2 und 3 Problemwerte, nachher 3, 0 und 2. Kein Rückschritt, die Werte schwanken mit der Welt, die sich durch die Fenster verändert. | ✅ Rauschen, 📌 wie AZ13 |
| BC10 | **K33:** neue Felder `wechsel`, `verh`, am Spieler `wech`, am Angebot `max` und `r`, neue Datei `js/transfers.js`. Aus `markt` entfernt: `forderung`, `wechsel`, `ernstAb`, die Beträge der Angebote (jetzt `transfers.angebotKI`). | ✅ K33 |
| BC11 | **K36:** keine neuen Bereiche. Verhandeln, Gegenforderung und Annehmen hängen am Bereich `transfers`. | ✅ |
| BC12 | **Alle Tests am 18.11.:** grün sind `transfers`, `zweite`, `jugend`, `medizin` (seit U10a auch Rückfall und Kreuzbandrisse im Ziel), `schwierigkeit`, `spielermodell`, `live`, `training`, `testspiele`, `sommer`, `taktik`, `disziplin`, `scouting`, `wettbewerbe`, `stab`, `kabine`, `zufall`, `ausland`, `lizenz` und einzeln die Browser-Tests `ui-zwei-saisons` (Kauf im Ausland im September als vereinbarter Wechsel zum Winter), `fuzz-karrieren`, `live-neuladen`, `ui-lernstufen`, `seed`. Vorher schon rot: `kalibrierung` (BC9) und `akzeptanz` mit Abwehr +0,8 und dem Verhältnis der Bereiche. Das Tempo ist diesmal im Ziel. | ✅ |

---

## BD. Nachtrag zu U10b Verträge (18. November 2026)

| # | Befund | Status |
|---|---|---|
| BD1 | **K21 §5.1 (Liga-Faktor 1, 0,45, 0,2) gegen die Gehaltskurve:** `salaryFor` hängt an der Stärke und gibt der 2. Liga schon etwa 40 % der Bundesliga. Mit dem Liga-Faktor wären Zweitligagehälter auf etwa 18 % gefallen, und neue Verträge hätten nicht zu den bestehenden gepasst. Gebaut ohne Liga-Faktor. | ✅ vorläufig, K21 §12 Nr. 10 |
| BD2 | **K21 §3.1 (Objekt `vertrag`) gegen den Bestand:** `p.ct` und `p.sal` werden an über 30 Stellen gelesen. Prämien und Klauseln stehen deshalb in eigenen Feldern (`vp`, `ak`, `lk`), Gehalt und Laufzeit bleiben, wo sie sind. | ✅ vorläufig, K21 §12 Nr. 11 |
| BD3 | **K19 §5.3 und K21 §5.1 überschneiden sich beim Geld:** Das Interesse enthielt einen Baustein „Geld“, die Forderung ist aber schon das Gehalt. Gebaut: Interesse ohne Geld, fehlendes Interesse bis −10 macht die Forderung um 3 % je Punkt teurer. | ✅ vorläufig, K19 §12 Nr. 16 |
| BD4 | **K21 §4.3 Vorvertrag gegen K36 und K31:** Computer-Vereine verlieren keine Spieler über Vorverträge, und führt der Verein deine Verträge, passiert es dir auch nicht. Sonst hätte die Automatik einen Nachteil, den die Computer-Vereine nicht haben. Im Simulator ohne Lernstufen redet niemand über Verträge, dort gab es im Zwei-Saisons-Lauf von `tests/vertraege.js` sechs Meldungen zu Vorverträgen. | ✅ vorläufig, 📌 U11 (Vorverträge unter Computer-Vereinen) |
| BD5 | **K21 §4.3 (sechs Monate):** Die Regel stammt aus dem Gedächtnis. Die Websuche fand den Wortlaut von Art. 18 nicht, `www.kaufcan.com` (Quelle in K21) ist aus dieser Sitzung gesperrt. Die neue FIFA-Fassung gilt ab 1. Januar 2027 und kann Art. 18 betreffen. | 📌 prüfen |
| BD6 | **K14 §12:** Vertragsjahr und teurer Neuzugang sind gebaut (Faktor auf das Tempo, mit dem ein Bankplatz die Einsatzerwartung senkt). „Die Presse fragt nach“ fehlt (K29). | ✅, 📌 K29 |
| BD7 | **K21 §10 „Konsistenz“ und „Verlängerung“:** gleich starke, gleich alte Spieler fordern innerhalb von ±15 % (gemessen: Spanne 1,10), zufriedene Spieler nehmen ein faires Angebot in mindestens 80 % der Fälle an (gemessen: alle). „Ablösefreie Wechsel je Liga 15 bis 35“ und „Ausstiegsklauseln 1 bis 5 je Saison ligaweit“ sind nicht messbar, solange Computer-Vereine weder Vorverträge noch Klauseln kennen. | ✅, 📌 U11 |
| BD8 | **K23:** neue Ausgaben „Prämien“ und mehr „Handgelder“ (jetzt bei jeder Unterschrift möglich). Computer-Vereine zahlen keine Prämien (Einnahmen nach Formel, wie AX4). | 📌 K23 |
| BD9 | **K36:** neuer Bereich `praemien` (A-Lizenz, ohne Automatik), 43 Bereiche. | ✅ K36 §5.2, §12 Nr. 33 |
| BD10 | **Medizin nach U10b:** Im Standardlauf Kreuzbandrisse 10,0 je Saison (Grenze 8) und Rückfall nach Zerrung 15 %. Gegengeprüft mit drei Seeds vor und nach U10b (je zwei Saisons): Kreuzbandrisse 4,5 / 7,5 / 7,0 gegen 6,0 / 10,0 / 5,5 (38 gegen 43 Risse), Rückfall 15 / 14 / 13 gegen 16 / 15 / 14 %. U10b ändert an Verletzungen nichts, die Welt verschiebt sich nur durch Vorverträge im Simulator. Rauschen, die obere Grenze bleibt zu knapp (BA11). | 📌 wie BA11 |
| BD11 | **Kalibrierung nach U10b:** zwei Problemwerte (Favoritensieg, Spanne Ballbesitz), weniger als nach U10a. | ✅ |
| BD13 | **Beim Testlauf gefunden und behoben:** (1) Unterschrieb ein Spieler woanders einen Vorvertrag, blieb ein offenes Angebot für ihn stehen (`tests/fuzz-karrieren.js`, Datenprüfung). (2) Bei einem unzufriedenen Spieler fehlte das Laufzeitfeld, weil das ganze Formular ausgeblendet war (`tests/ui-zwei-saisons.js`). Das Feld steht jetzt immer da, „Verlängern“ meldet die Absage. (3) Ein Kommentar am Zeilenende im Browser-Test hatte den Rest der Zeile auskommentiert (wie AX12), vor dem Lauf bemerkt. | ✅ |
| BD14 | **Alle Tests nach U10b:** grün sind `vertraege`, `transfers`, `zweite`, `jugend`, `schwierigkeit`, `spielermodell`, `live`, `sommer`, `taktik`, `testspiele`, `training`, `disziplin`, `scouting`, `wettbewerbe`, `stab`, `kabine`, `zufall`, `ausland`, `lizenz` und einzeln die Browser-Tests `ui-zwei-saisons`, `fuzz-karrieren`, `live-neuladen`, `ui-lernstufen`, `seed`. Bekannt rot: `kalibrierung` (BD11), `medizin` (BD10), `akzeptanz` (Abwehr +0,8, Verhältnis der Bereiche, Tempo 4,81 ms, wie vorher schwankend). | ✅ |
| BD12 | **`tests/lizenz.js` „Kein Nachteil“:** jetzt +2,5 ± 2,5 Punkte für die Automatik (vorher −3,2 ± 3,4). Die Welt hat sich durch U10a und U10b verschoben. Das bestätigt BC: Die Streuung je Seed ist größer als jeder Unterschied der Regeln. | ✅ |

---

## BE. Nachtrag zu U10c Berater (18. November 2026)

| # | Befund | Status |
|---|---|---|
| BE1 | **K22 §5 gegen §10:** Die Beziehung senkt laut §5 nur die Gehaltsforderung. Bei Ablöse, drei Jahresgehältern und Provision ergab das 2 % Ersparnis bei +70, das Ziel „3–6 %“ war mit der Regel nicht erreichbar. Gebaut: Die Beziehung senkt auch die Provision. | ✅ vorläufig, K22 §12 Nr. 13 |
| BE2 | **K22 §3.2 (am Spieler `berater`) gegen „gleiche Welt“:** Eine gespeicherte Zuordnung hätte beim Aufbau Zufall gebraucht. Gebaut: Zuordnung aus Seed und Spielernummer per Hash, nichts gespeichert, kein Zufall verbraucht (geprüft in `tests/berater.js`). Folge: Ein Spieler wechselt nie den Berater. | ✅ vorläufig, 📌 Ereignis Berater-Wechsel (K30) |
| BE3 | **K22 §4 Nr. 1 (Antwort nach 1–3 Tagen):** nicht gebaut, Verhandlungen bleiben sofort (wie BC7). | 📌 mit K20 |
| BE4 | **K22 §12 Nr. 5 „Interesse +10 %“:** Das Interesse ist eine Punktzahl, nicht in Prozent. Gelesen als +5 Punkte. | ✅ vorläufig |
| BE5 | **K14, K29, K20, K16:** gierige Berater und Wechselwunsch, Gerüchte, Abwerben über den Berater, Sportdirektor mit Netzwerk fehlen noch, ebenso Beziehungen der Computer-Vereine (K22 §12 Nr. 9). | 📌 mit ihren Konzepten |
| BE6 | **K36:** neuer Bereich `berater` (B-Lizenz), 44 Bereiche. | ✅ |
| BE7 | **K33, K23:** neues Feld `ber`, am Spieler `vvW`, neue Ausgaben „Beraterprovision“ und „Kontaktpflege“. | ✅ K33, 📌 K23 |
| BE8 | **Alle Tests nach U10c:** grün sind `berater`, `vertraege`, `transfers`, `zweite`, `jugend`, `schwierigkeit`, `spielermodell`, `live`, `sommer`, `testspiele`, `training`, `taktik`, `disziplin`, `scouting`, `wettbewerbe`, `stab`, `kabine`, `zufall`, `ausland`, `lizenz` und einzeln `ui-zwei-saisons`, `fuzz-karrieren`, `live-neuladen`, `ui-lernstufen`, `seed`. `medizin` und `kalibrierung` geben dieselben Werte wie nach U10b (die Berater ändern die Welt nicht), `akzeptanz` wie bekannt (Abwehr, Verhältnis, Tempo 4,31 ms). | ✅ |

---

## BF. Nachtrag zu U10d Leihe, Profis in der Zweiten, Medizincheck (18. November 2026)

| # | Befund | Status |
|---|---|---|
| BF1 | **K08 §5.5 (Leihvertrag mit Liga, Mindestspielzeit, Rückruf) gegen K19 §3 (Dauer, Gehaltsanteil, Kaufoption oder -pflicht):** Gebaut ist die Schnittmenge: Gehaltsanteil, Einsatz als Stammspieler oder Rotation, Rückruf im Winter, Kaufoption. Dauer immer bis zum Saisonende. Liga als Bedingung, Kaufpflicht und Leihgebühr fehlen. | ✅ vorläufig, K08 §5.5 |
| BF2 | **Gehalt bei Leihen:** Der Vertrag bleibt beim abgebenden Verein, der Leihverein übernimmt einen Anteil. Computer-Vereine haben Einnahmen nach Formel (AX4), ihr Anteil kostet sie also nichts. Für dich zählt nur dein Rest. | ✅, 📌 K23 |
| BF3 | **Profis in der Zweiten (K08 §12 Nr. 29):** Sie verlassen den Profikader (Aufstellung, Kabine, Angebote), behalten aber Vertrag und Gehalt. Freundschaften bleiben bestehen, Zusagen werden hinfällig. Ihr Vertrag läuft in der Zweiten weiter und kann dort enden. | ✅ vorläufig |
| BF4 | **K19 §5.5 Medizincheck:** Befund und Abschlag sind je Spieler fest (kein neuer Zufall). Die Leistungsklausel als zweite Wahl fehlt, ebenso eine genauere Diagnose (K10). Die Kosten fallen beim ersten Prüfen an, auch wenn der Kauf danach platzt. | ✅ vorläufig |
| BF5 | **Bestehende Tests:** Käufe in `tests/transfers.js`, `tests/vertraege.js` und `tests/ausland.js` klicken bei einem Befund ein zweites Mal. | ✅ |
| BF6 | **K16 Leihmanager, K17 Beziehung zum Leihverein, K31 Leihen unter Computer-Vereinen** fehlen. | 📌 K16, U11, U12 |
| BF7 | **K36:** neuer Bereich `leihe` (B-Lizenz), 45 Bereiche. **K33:** Felder `leihe`, `zwP`, `verh.mc`, neue Datei `js/leihe.js`. | ✅ |
| BF8 | **Fehler beim Bau, gefunden von `tests/stab.js`:** Ein Kommentar am Zeilenende (Gehälter verliehener Spieler) hatte auf derselben Zeile die Buchung der Stab-Gehälter auskommentiert. Seit dem ersten Commit von U10d wurden die Gehälter des Trainerstabs nicht gebucht. Behoben, danach Node-Tests und die großen Browser-Tests erneut. Derselbe Fehler wie AX12 und BD13. | ✅ |
| BF9 | **Neuer Wächter `tests/code.js`:** sucht in `js/`, `tests/` und `daten/regeln.js` Kommentare am Zeilenende, hinter denen noch Code steht. Gegenprobe mit der fehlerhaften Fassung: Die Zeile wird gefunden. Läuft ab jetzt bei jedem Testlauf mit. | ✅ |

---

## BG. Nachtrag zu U11a Computer-Vereine: Kaderplan, Bedarf, Kauf und Verkauf (19. November 2026, ohne Testlauf)

**Wichtig:** U11a entstand auf einem Rechner ohne Node.js und ohne Playwright. Kein Test ist gelaufen, auch `tests/welt.js` nicht. Geprüft sind nur die Klammern der geänderten Dateien (Hilfsskript) und der Code von Hand. Alle Zahlen in `REGELN.computer` sind Schätzungen.

| # | Befund | Status |
|---|---|---|
| BG1 | **Fehler aus U10d gefunden und behoben:** In `js/ablauf.js` (`finanzenLiga`) stand die Buchung „Trainerstab“ seit U10d in derselben Zeile hinter einem `//`-Kommentar und lief nicht mehr (wie AX12 und BD13). Eigener Commit, `tests/stab.js` muss es bestätigen. | ✅ ohne Testlauf |
| BG2 | **K31 §3.1 (Planstellen fest je Gruppe) gegen K06 (zehn Grundordnungen):** Ein 4-3-3 hat kein offensives Mittelfeld, ein 3-5-2 drei Innenverteidiger. Gebaut: Planstellen = Mittel aus dem Standard und dem Doppelten der Plätze in der Ordnung. Das ergibt immer 24. | ✅ vorläufig, K31 §12 Nr. 6 |
| BG3 | **K31 §3.1 („Vereinsniveau“) ist nicht definiert.** Gebaut: Anspruch = Kaderstärke, mindestens die Grundstärke nach dem Ansehen. | ✅ vorläufig, K31 §12 Nr. 7 |
| BG4 | **K31 §5.1 gegen §3.1:** „Stammspieler mehr als 3 unter dem Qualitätsziel“ kann 3 oder 6 unter dem Anspruch heißen. Gebaut: 6 (wörtlich). | ✅ vorläufig, K31 §12 Nr. 8 |
| BG5 | **K31 §5.2 Grund „Note“ gegen K33:** Das Spiel speichert keine Noten der letzten Einsätze. Gebaut ist nur „Stärke deutlich unter der Planstelle“. | 📌 K34 oder U11c |
| BG6 | **K31 §5.2 (Angebot über 150 %) gegen K19 §5.1 (Käufer zahlt höchstens das 1,2-Fache):** Unter Computer-Vereinen kommt so nie ein Kauf über 150 % zustande. Gebaut: nur Spieler der Transferliste und Vereinslose. Mehr zahlen erst ehrgeizige Vereine (Sternejagd). | 📌 U11b |
| BG7 | **K31 §5.2 Regel B gegen K19 (dein Kauf):** Für dich gilt weiter der Preis nach Kaderrolle. Du kannst einen Spieler aus einer voll besetzten Gruppe kaufen, der Verein sucht danach Ersatz. | ✅ vorläufig, K31 §12 Nr. 11 |
| BG8 | **BC5 nur zum Teil erledigt:** Der Kaderplan steuert Käufe und Verkäufe unter Computer-Vereinen. `hatBedarf` (Angebote an dich, Leihe, Ausstiegsklausel, Vorvertrag) ist unverändert. Die Umstellung ändert die Häufigkeit der Angebote und braucht `tests/transfers.js`, `tests/leihe.js`, `tests/vertraege.js` und `tests/ausland.js`. | 📌 mit dem ersten Testlauf |
| BG9 | **K03 (feine Positionen per Zufall) gegen den Kaderplan:** Die Hälfte der Mittelfeldspieler landet außen oder offensiv, der Plan will dort zwei bis vier von neun. Echte Kader (im Schnitt 28 Spieler, 6 Stürmer) haben dazu mehr Stürmer als Planstellen. Erwartung für die erste Saison: viele Überzählige auf der Liste, die niemand braucht, und zu wenige zentrale Mittelfeldspieler. | 📌 K03 Daten, messen mit `tests/welt.js` |
| BG10 | **K31 („`saison.kaderSoll` geht im Kaderplan auf“):** nicht ganz. `kaderSoll` bleibt als Mindestkader am 1. Juli, damit jeder Verein spielfähig ist. Offene Planstellen füllt der Verein erst in der letzten Woche des Sommerfensters auf (Vereinslose oder erzeugte Spieler der Gruppe). | ✅ vorläufig, K31 §12 Nr. 12 |
| BG11 | **K36 Gleichschritt (`tests/lizenz.js`):** Der alte Markt hing nur über „Konto größer als der Preis“ am Geld. Der neue hat ein Budget. Damit dein Verein in der Automatik und derselbe Verein als Computer-Verein gleich entscheiden, steht das Budget am ersten Montag des Fensters fest. Die Finanzlage (K19, Konto unter 1,5 oder ab 20 Mio €) hängt weiter am laufenden Konto. | ⚠️ nicht nachgeprüft |
| BG12 | **K23:** Computer-Vereine zahlen weiter keine Gehälter (AX4). Ein Gehaltsrahmen (K31 §3.3) fehlt. Bei deinem Verein in der Automatik kosten Zugänge echtes Gehalt, begrenzt nur durch das Budget für die Ablöse. | 📌 K23 |
| BG13 | **K29 Meldungsdichte:** Jeder Wechsel mit Ablöse steht im Posteingang. Vorher waren es 2 bis 5 je Fensterwoche, jetzt können es in der ersten Juliwoche deutlich mehr sein. | 📌 K29, messen |
| BG14 | **Erwartete Verschiebungen in bestehenden Tests** (nicht gemessen): `tests/transfers.js` Nr. 1 (mindestens 15 Wechsel je Saison, jetzt aus dem Kaderplan statt 2 bis 5 je Woche), `tests/ausland.js` (Anteil der Auslandsangebote: Computer-Vereine geben im Fenster bis zur Hälfte ihres Kontos aus, also bieten weniger deutsche Vereine), `tests/kalibrierung.js` und alle Tests über mehrere Saisons (andere Welt). `tests/pruefungen.js` verlangt Kader von 15 bis 36: Der Markt hält 21 bis 30 ein. | ⚠️ offen |
| BG15 | **K33:** neues Feld `tb` am Verein, neue Datei `js/computer.js`, `mkPlayer` mit `fp`. **K36:** kein neuer Bereich. | ✅ |
| BG16 | **Nicht gebaut aus K31:** Profile und Sternejagd (§3.2, §5.3), Klugheit (§5.4), Verträge nach Rang (§4 Nr. 4, dazu BD4 und BD7), Leihen unter Computer-Vereinen (BF6), Trainerwechsel (§5.5), Gehaltsrahmen und Notverkauf (§3.3, §8), Ereignisse (§8), Käufe im Ausland, Anzeige des Bedarfs anderer Vereine (§6), Schätzung über das eigene Scouting (BC6). | 📌 U11b bis U11d, U12 |
| BG17 | **Alle Tests nach U11a: stehen aus.** Zuerst `node tests/welt.js`, dann `tests/stab.js` (BG1), `tests/transfers.js`, `tests/lizenz.js` (Gleichschritt, „kein Nachteil“), `tests/leihe.js`, `tests/vertraege.js`, `tests/ausland.js`, dann die ganze Liste aus `tests/README.md`, die Browser-Tests einzeln. Der volle Testlauf nach U10d steht ebenfalls noch aus (kein Eintrag in BF). | ⚠️ offen |

---

## BH. Nachtrag zu U11b Computer-Vereine: Vereinsprofile und Sternejagd (19. November 2026, ohne Testlauf)

Wie BG: kein Test gelaufen, alle Zahlen geschätzt.

| # | Befund | Status |
|---|---|---|
| BH1 | **K31 §3.2 und §12 Nr. 2 (Profile als Stammdaten) gegen die Regel „Fakten vorher prüfen“:** Ein Profil je echtem Verein wäre eine Behauptung über echte Vereine. Gebaut: „ehrgeizig“ aus der Lage (Erste nach Ansehen je Liga, Aufsteiger), das zweite Profil gelost. Das Feld `profil` in `daten/vereine.js` ist vorbereitet, aber leer. | ✅ vorläufig, K31 §12 Nr. 18 |
| BH2 | **K06 §7 (`t.stil`, Lieblingsstil „bis K31“):** bleibt, wie er ist. Das zweite Profil hat einen eigenen Zufallsstrom (`vereinsprofil`), die übrige Welt ändert sich durch das Losen nicht. | ✅ |
| BH3 | **K31 §11 (`sterneJagd.ueberNiveau:5`):** gebaut mit 2. Bei 5 fände ein Spitzenverein im Inland fast niemanden, und Käufe im Ausland gibt es für Computer-Vereine noch nicht (K32). | ✅ vorläufig, 📌 K32 |
| BH4 | **BG6 erledigt für ehrgeizige Vereine:** Auf der Sternejagd zahlt der Käufer das außergewöhnliche Angebot (150 % × Restlaufzeit, mindestens die Forderung nach K19). Der Verkäufer gibt ab, auch wenn Regel B verletzt ist, und sucht Ersatz. Alle anderen Vereine kaufen weiter nur von der Liste. | ✅ |
| BH5 | **K02 §5.3a („Die Reichen werden reicher, mit Maß“):** Die Sternejagd zieht starke Spieler zu den Vereinen mit dem höchsten Ansehen, 70 % des Kontos als Budget verstärken das. Ob die drei Wertvollsten dadurch zu oft Meister werden, zeigt erst eine Messung über viele Saisons (Kalibrierziel nach U11, PLAN §7). | ⚠️ messen |
| BH6 | **Profile ohne Wirkung oder mit halber Wirkung:** Malocher (K07), Ausbildungsverein verleiht nicht (U11d), Spekulant verkauft nicht mit Gewinn (Regel B), „sparsam verkauft eher“ fehlt. Profile ändern sich nicht mit der Zeit, außer „ehrgeizig“. | 📌 U11d, K07 |
| BH7 | **K35, K36:** Profile sind für dich nicht sichtbar, kein neuer Bereich. **K33:** Felder `profil` und `tb.s`. | ✅, 📌 K35 |
| BH8 | **Dein Verein in der Automatik** hat wie jeder Verein ein gelostes zweites Profil und kann „ehrgeizig“ sein. Dann geht der Verein mit 70 % deines Kontos auf den Markt und auf Sternejagd. **Entschieden (19.11., vorläufig, von mir auf dein „mach wie du denkst“):** bleibt so. Gründe: K36 Grundsatz 1 (kein zweites Regelwerk), der Gleichschritt in `tests/lizenz.js` verlangt dieselbe Regel, und der alte Markt war strenger: Er kaufte, solange das Konto größer war als der Preis, also mit bis zu 100 % des Kontos. Bleibt ein Unterschied: Dein Verein zahlt für Zugänge echtes Gehalt, Computer-Vereine nicht (AX4, BG12). | ✅ vorläufig, K31 §12 Nr. 22 |
| BH9 | **`tests/welt.js`** prüft dazu: Profile (Verteilung, Wirkung auf Qualitätsziel, Talente, Budget), Sternejagd an einem gebauten Fall und im Ablauf. Nie gelaufen. | ⚠️ offen |

---

## BI. Nachtrag zu U11c Computer-Vereine: Verträge nach Rang (19. November 2026, ohne Testlauf)

Wie BG und BH: kein Test gelaufen, die Zahlen sind geschätzt.

| # | Befund | Status |
|---|---|---|
| BI1 | **K31 §4 Nr. 4 gegen den bisherigen Code:** Computer-Vereine verlängerten beim Saisonwechsel jeden auslaufenden Vertrag mit 70 %, egal ob Stammspieler oder Überzähliger. Jetzt nach Rang im Kaderplan: Gebrauchte 90 %, junge Ergänzung 50 %, sonst 10 %. Gebrauchte werden schon von Oktober bis Dezember gebunden. | ✅ vorläufig, K31 §5.8 |
| BI2 | **K21 §4.3 (Vorvertrag fremder Spieler ohne Ablöse):** Für dich gibt es weniger ablösefreie Gelegenheiten bei Stammspielern anderer Vereine, mehr bei Überzähligen. Das entspricht K31 §1 („plant wie ein echter Verein“). | ✅ vorläufig, K31 §12 Nr. 24 |
| BI3 | **K36 Gleichschritt:** Das frühe Verlängern läuft im Markt-Strom für alle Vereine, deren Verträge nicht du führst, also im Gleichschritt-Test für beide Welten gleich. Nicht nachgeprüft. | ⚠️ messen |
| BI4 | **Saisonwechsel:** Der Kaderplan je Verein wird vor dem Altern und vor den Karriereenden berechnet, ohne Zufall. Die Zahl der Würfe bleibt gleich (ein Wurf je auslaufendem Vertrag), die Welt ändert sich trotzdem, weil andere Spieler bleiben. | ✅ |
| BI5 | **Mehr Vereinslose im Sommer:** Überzählige gehen jetzt meist. Der Deckel `saison.vereinsloseMax` (90) schneidet den Rest ab. Ob der Markt im Juli genug Vereinslose für offene Planstellen hat, zeigt erst `tests/welt.js`. | ⚠️ messen |
| BI6 | **BD4 und BD7 bleiben offen:** Vorverträge und Ausstiegsklauseln unter Computer-Vereinen fehlen weiter (jetzt U11d). | 📌 U11d |
| BI7 | **`tests/welt.js` Nr. 6c:** Chance je Rang, früh verlängern (zwölf Herbstwochen, etwa 86 %), nicht im März, deine Spieler unberührt, dazu im Ablauf der Anteil der Gebrauchten mit auslaufendem Vertrag (nur Ausgabe). Nie gelaufen. | ⚠️ offen |

---

## BJ. Nachtrag zu U11d1 Computer-Vereine: Leihen unter Computer-Vereinen, Leihkontingent (19. November 2026, ohne Testlauf)

Wie BG bis BI: kein Test gelaufen. Das Kontingent ist recherchiert (FIFA, DFL), die übrigen Zahlen sind geschätzt.

| # | Befund | Status |
|---|---|---|
| BJ1 | **Fehler aus U10d gefunden:** Die Spielerkarte nahm an, jede Leihe betreffe dich. Bei einer Leihe zwischen zwei anderen Vereinen hätte dort „Du zahlst sein Gehalt“ gestanden. Mit U11d1 gab es solche Leihen zum ersten Mal, die Karte zeigt jetzt „X hat ihn von Y ausgeliehen“. | ✅ behoben |
| BJ2 | **Andere Stellen, die Leihen nur bei dir erwarten:** `leiheGehaelter` und `leiheWoche` prüfen `von === S.my`. `leiheEnde` gibt jede Leihe zurück, egal von wem. Kauf geliehener Spieler ist gesperrt (`aktionen.js`, „gerade ausgeliehen“), ebenso bei `kiKandidat` und `kiStern`. Passt. | ✅ |
| BJ3 | **Berater-Tipps (K22) können einen geliehenen Spieler nennen** (`berater.js` filtert nur `wech`). Der Kauf scheitert dann mit „gerade ausgeliehen“. Klein, nicht geändert. | 📌 klein |
| BJ4 | **Leihen zählen zur Obergrenze des Fensters** (4 im Sommer, 2 im Winter). Dadurch gibt es etwas weniger Käufe. `tests/transfers.js` Nr. 1 (mindestens 15 Wechsel mit Ablöse je Saison) kann sich verschieben, ebenso `tests/welt.js` Nr. 7. | ⚠️ messen |
| BJ5 | **Zufall:** Die Suche nach Leihspielern würfelt im Markt-Strom (Schätzfehler). Die Welt nach dem ersten Fenster ist eine andere als mit U11c. | ✅ erwartet |
| BJ6 | **Kontingent auch für dich:** `verleihen`, `ausleihen` und die Liste der Leihvereine prüfen es. `tests/leihe.js` verleiht zwei Spieler und leiht einen aus, das bleibt unter 6. Nicht nachgeprüft. | ⚠️ messen |
| BJ7 | **Leihe am 1. Juli:** Der Markt läuft montags. Fiele ein Montag mit offenem Fenster vor den Saisonwechsel, endete eine Leihe sofort wieder. Deshalb leihen Computer-Vereine nur in der Spielphase (`S.phase === 'play'`). | ✅ vorbeugend |
| BJ8 | **Nicht gebaut:** Leihgebühr, Kaufoption und Rückruf unter Computer-Vereinen, Entwicklung beim Leihverein über dessen Stab (K08 §5.5), Leihen ins und aus dem Ausland, die Ausnahmen „vom Verein ausgebildet“ und die der DFL für junge deutsche Spieler. | 📌 später |
| BJ9 | **`tests/welt.js` Nr. 6d und Nr. 7:** Leihbar, Leihkandidat, Leihe ohne Geld, Kontingent (6, 3, bis 21 frei), Rückkehr am Saisonende. Im Ablauf wird jede Leihe geprüft (Fenster, Bedarf, leihbar, Kontingent, nie dein Verein), nach jedem Saisonwechsel ist niemand mehr verliehen. Nie gelaufen. | ⚠️ offen |

---

## BK. Nachtrag zu U11d2 Computer-Vereine: Vorstand und Trainerwechsel (19. November 2026, ohne Testlauf)

Wie BG bis BJ: kein Test gelaufen. Recherchiert ist nur der Zielwert (4 bis 10 Wechsel je Saison in der 1. Liga), alle Stellschrauben sind geschätzt.

| # | Befund | Status |
|---|---|---|
| BK1 | **K31 §5.5 hing an K28.** Gebaut ist nur der Teil für Computer-Vereine (K28 §7). Dein Vorstand rechnet weiter wie bisher (Werte je Spiel, Entlassung unter 12 nach der Schonfrist). Zwei verschiedene Modelle bis U12. | 📌 U12 |
| BK2 | **Kalibrierung offen:** Ob mit Grenze 20, Trägheit 0,2 und Sport 5 je Platz 4 bis 10 Wechsel je Saison in der 1. Liga herauskommen, zeigt erst `tests/welt.js` (Nr. 7 gibt die Zahl je Liga aus, gewertet wird nur „nicht absurd“). | ⚠️ messen |
| BK3 | **Neuer Stil mitten in der Saison:** `t.stil` ändert sich. Ob der Computer-Trainer im Spiel (K06, U5a) und die Gegneranalyse ihn ohne Zwischenspeicher lesen, habe ich nicht nachgeprüft. Die Vertrautheit mit dem neuen Stil ist niedrig, weil `vertrautheitWoche` in `training` jede Woche für jeden aktiven Verein die Werte aller anderen Stile speichert (mindestens 30). Ohne gespeicherten Wert gäbe `vertraut` dem neuen Lieblingsstil den Startwert 70. | ⚠️ prüfen |
| BK9 | **Grundordnung:** Zuerst geplant war eine neue Ordnung mit 50 %. Gestrichen, weil `kiOrdnung` die Ordnung der Computer-Vereine jeden Monat neu nach dem Kader wählt (in `training`). Die mitgebrachte Ordnung wäre nach spätestens vier Wochen wieder weg. | ✅ gestrichen |
| BK4 | **Eigene Zufallsströme** (`vorstandKI` je Woche und zum Saisonwechsel). Die übrigen Ströme bleiben gleich, die Welt ändert sich trotzdem, weil Stil und Ordnung die Spiele ändern. | ✅ |
| BK5 | **Saisonwechsel:** `kiVorstandSaison` läuft vor Auf- und Abstieg und vor `setTarget`, damit erwarteter und letzter Platz zur alten Saison gehören. Die Schonfrist zählt die Ligaspiele der Tabelle, die bei null beginnt, darum steht `ab` dann auf 0. | ✅ |
| BK6 | **Dein alter Verein:** Wirst du entlassen oder wechselst du, ist er ab dann ein Computer-Verein. Sein Vorstand beginnt mit 55, er hat Schonfrist bis zum siebten Ligaspiel der Saison. | ✅ |
| BK7 | **`tests/welt.js` Nr. 6e und Nr. 7:** Präsident, Niederlagenserie mit Ultimatum, Entlassung spätestens nach dem zweiten Ultimatum, Stimmungsschub, Wechsel im Sommer, Rückkehr zum Start. Im Ablauf die Zahl je Liga und Saison. Nie gelaufen. | ⚠️ offen |
| BK8 | **`tests/fuzz-karrieren.js`, `tests/schwierigkeit.js`, `tests/lizenz.js`** prüfen deinen Vorstand. Er ist unverändert, die Gegner spielen aber anders. Kann Werte verschieben. | ⚠️ messen |

---

## BL. Nachtrag zu U12a Vorstand: Vertrauen mit Bausteinen, Ultimatum, Ruf (20. November 2026, ohne Testlauf)

Eigener Zweig `mitarbeit/popolupo-u12-vorstand`, baut auf U11 auf (Präsident aus U11d2). Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BL1 | **Weniger Entlassungen, später:** Statt sofort an der Grenze gibt es zwei Ligaspiele Ultimatum, oft ein zweites. Der träge Anteil zieht das Vertrauen dabei zum Ziel, wer an der Grenze knapp unter dem Ziel liegt, übersteht das Ultimatum meist. `tests/fuzz-karrieren.js` und alle Läufe über mehrere Saisons sehen weniger Jobwechsel. | ⚠️ messen |
| BL2 | **`tests/schwierigkeit.js` angepasst:** Vertrauen 10 nach 7 Spieltagen gibt auf Schwer ein Ultimatum statt der Entlassung. Der Gleichschritt Leicht gegen Schwer bleibt gültig: Das Ultimatum hat keinen eigenen Halt, und der Würfel liegt in einem eigenen Strom (`ultimatum`). | ✅ angepasst |
| BL3 | **`tests/ui-zwei-saisons.js` angepasst:** Vertrauen 5 hätte nicht mehr sicher zur Entlassung geführt. Jetzt Vertrauen 0 und ein abgelaufenes letztes Ultimatum, dann entlässt die nächste Prüfung. | ✅ angepasst |
| BL4 | **Gleich viele Würfe im Strom „woche“:** Die Meldung bei Konto im Minus würfelt wie bisher nur bei Konto im Minus. Die Entlassungschance würfelt im eigenen Strom. Der Rest der Welt bleibt gleich, bis eine Entlassung anders fällt. | ✅ |
| BL5 | **Zwei Modelle angeglichen:** Dieselbe Formel (`vertrauenZiel`) für dich und die Computer-Vereine, mit verschiedenen Werten (dein Soll ist das Saisonziel, du hast zusätzlich Umfeld und Kredit, die Grenze kommt aus der Schwierigkeit). | ✅ |
| BL6 | **`tests/lizenz.js` und `tests/sim.js`** setzen bei einem Jobwechsel `S.fired`, `S.trust` usw. von Hand, aber nicht `S.ult`. Das Ultimatum merkt sich den Verein und verfällt beim Wechsel von selbst. | ✅ |
| BL7 | **Platz je Spiel entfällt:** Bisher gab jedes Ligaspiel ab dem 5. Spieltag −2 bis +0,6 für den Tabellenplatz. Das steckt jetzt im Baustein Sport (montags, träge). Wer weit unter dem Ziel steht, verliert Vertrauen langsamer, aber stetig. Kalibrierung offen. | ⚠️ messen |
| BL8 | **Ruf bei alten Spielständen:** fehlt, gilt als 30. | ✅ |
| BL9 | **`tests/vorstand.js`:** Formel, träger und schneller Anteil, Ultimatum (aufgehoben, letztes, Entlassung, nur beim eigenen Verein), Ruf, Jobangebote. Nie gelaufen. | ⚠️ offen |

---

## BM. Nachtrag zu U12b Vorstand: Nebenziele und Rücktritt (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u12-vorstand`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BM1 | **Zielgespräch (K28 §5.2) verschoben:** Ohne Transferbudget und Prämie (K23) hätte Tiefstapeln keinen Preis. | 📌 mit K23 |
| BM2 | **`setTarget` setzt jetzt auch die Nebenziele.** Es wird beim Spielstart, zum Saisonwechsel, beim Jobwechsel und beim Wechsel der Schwierigkeit gerufen. Eigener Strom je Saison und Verein, darum ändert mehrfaches Rufen nichts und verschiebt keinen anderen Strom. | ✅ |
| BM3 | **Pokal-Runden:** Der Stand liest `S.cup.hist` (eine Liste je gespielter Runde) und `S.cup.alive`. Annahme: `hist[r]` ist Runde r (0 = 1. Runde). So legt `ablauf.js` die Runden an. | ✅ angenommen |
| BM4 | **Einsätze statt Minuten:** `p.apps` zählt jedes Spiel mit Einsatz, auch im Pokal. Ob Testspiele mitzählen, habe ich nicht geprüft. Wenn ja, ist das Jugendziel leichter. | ⚠️ prüfen |
| BM5 | **Nebenziele im Vertrauen:** höchstens ±10 je Woche im Ziel, zum Saisonende ±5 je Nebenziel. Ein verfehltes Nebenziel kann damit über die Entlassung zum Saisonende (Vertrauen unter 15) mitentscheiden. | ⚠️ messen |
| BM6 | **Rücktritt nutzt den Weg der Entlassung** (`S.fired`, Jobangebote, Halt „Entlassen“). Das Fenster sagt „Zurückgetreten“. In den Tests mit Jobwechsel (`sim.js`, `lizenz.js`) wird `S.ruecktritt` nicht zurückgesetzt, dort tritt aber niemand zurück. | ✅ |
| BM7 | **Neuer Knopf im Büro** („Zurücktreten …“, mit Rückfrage). Die Browser-Tests klicken Knöpfe gezielt nach Text, keiner klickt zufällig. | ✅ |
| BM8 | **`tests/vorstand.js` Nr. 7 bis 9:** Nebenziele setzen, Stand, Baustein, Saisonende, Rücktritt mit Jobwechsel. Nie gelaufen. | ⚠️ offen |

---

## BN. Nachtrag zu U12c Beziehungsnetz (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u12-vorstand`. Kein Test gelaufen. Derbys recherchiert, alle anderen Zahlen aus K17 §11.

| # | Befund | Status |
|---|---|---|
| BN1 | **Ablöse mit Beziehung nur für dich:** `forderungDu` statt `forderungBasis` in `forderung` und `schmerzgrenze`. Die Sternejagd der Computer-Vereine nutzt weiter `forderungBasis` ohne Beziehung. | ✅ |
| BN2 | **Tests mit Käufen bei Derby-Rivalen:** `tests/transfers.js` und andere spielen oft mit Freiburg (Nr. 6). Freiburg hat das Baden-Derby gegen Karlsruhe. Ein Kauf in Karlsruhe ist jetzt etwa 4,5 % teurer. Ob ein Test genau dort kauft, habe ich nicht geprüft. | ⚠️ messen |
| BN3 | **Zufall:** Gewürfelt wird nur bei einer Beziehung unter −50 (Ablehnung), im Grundstrom, weil es deine Handlung ist. Alle anderen Änderungen sind fest. Die Welt bleibt gleich, solange niemand unter −50 fällt. | ✅ |
| BN4 | **Derby-Gleichgewicht:** Zwei Derbys je Saison mit Sieger geben −4, das Vergessen holt im Jahr etwa 46 % der Abweichung zurück. Ein Derby pendelt sich bei etwa −39 ein und bleibt über −50, blockiert also keine Wechsel. | ✅ gerechnet |
| BN5 | **Größe des Spielstands:** Jeder Wechsel unter Computer-Vereinen speichert eine Beziehung (+5). Gelöscht wird erst unter 2 Abstand, nach etwa 18 Monaten. Geschätzt einige Hundert Einträge mit je bis zu fünf Gründen, grob 50 KB. | ⚠️ messen |
| BN6 | **Testspiele:** Jedes gespielte Testspiel gibt +3, das erhöht die Zusage beim nächsten Mal leicht. `tests/testspiele.js` prüft Zusagen. Bei Beziehung 0 gilt der alte Wert genau. | ⚠️ messen |
| BN7 | **Nicht gebaut:** Abwerben (K20), Gerüchte und Fehden (K29), Brisanz im Spiel (K09), Hilfe in der Not, Versöhnung und lachender Dritter (K30), Partnervereine (keine Quelle), Rheinland-Derby als Gruppe. | 📌 später |
| BN8 | **`tests/beziehungen.js`:** Grundwerte, Verlauf, Vergessen, Ablöse, Gesprächsbereitschaft, Testspiele, Derby, fairer Kauf, Computer-Vereine meiden −50, Anzeige. Nie gelaufen. | ⚠️ offen |

---

## BO. Nachtrag zu U12d Ereigniskarten: Gerüst und die ersten fünf Karten (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u12-vorstand`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BO1 | **Gleichschritt mit und ohne Automatik (`tests/lizenz.js`, K36 §10):** Wer nicht antwortet, bekommt die Voreinstellung, und zwar vor den Spielen desselben Tages (`kartenAuto` am Anfang von `tagesSpieleVorbereiten`). In der Automatik geschieht das schon montags am Ende der Woche. Dazwischen liegt nichts, was Spiele beeinflusst. Der Würfel einer Karte hängt nur an Karte, Saison und Tag. | ✅ entworfen |
| BO2 | **Neuer Halt „Ereignis“** (K01): nur bei einer Entscheidung im Budget, höchstens eine kleine je Woche, mit den Spielen der Woche höchstens 4 Halte. `tests/lizenz.js` zählt Halte, der neue Grund ist dort nicht verboten. | ⚠️ messen |
| BO3 | **Eigener Strom `ereignisse`:** jede Woche fünf Würfe (einer je Karte), danach Auslöser. Keine Verschiebung anderer Ströme. | ✅ |
| BO4 | **Häufigkeit:** Mit 1 zu 120 je Woche und Karte kommen pro Saison grob ein bis zwei Karten, weil die Hochzeit fast immer auslösbar ist und der Geheimtipp oft. Das ist weit unter „15–30 Entscheidungen je Saison“ (§10), der Katalog ist aber erst fünf Karten groß. | 📌 wächst mit dem Katalog |
| BO5 | **Keine Ketten, keine verzögerten Folgen, keine Merker** (§3.1). Die erste Karte, die sie braucht, ist der lachende Dritte (§8.3, K17 §5.4). | 📌 später |
| BO6 | **„Ultimatum“ (K28 §8) ist keine Karte**, sondern seit U12a eine Meldung mit Frist (`vorstandPruefen`). Ob es in den Katalog wandert, entscheidet sich mit der Priorität „Fristen und Pflichten“ (§5.2). | 📌 offen |
| BO7 | **`tests/karten.js`:** Prüfskript für den Katalog, Auslöser, Entscheidung mit Halt, Automatik ohne Antwort, Budget, gleicher Würfel, Woche. Nie gelaufen. | ⚠️ offen |

---

## BP. Nachtrag zu UX1 automatische Usability-Prüfungen (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u12-vorstand` (UX1 folgt laut PLAN §7 direkt auf U12). Konzept neu: `konzepte/K40-usability.md`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BP1 | **Neue Abhängigkeit für Tester:** axe-core (`npm i axe-core`), wie Playwright nicht im Repo. Ohne axe-core prüft das Skript nur die Tastatur und sagt das. | ✅ dokumentiert |
| BP2 | **Fokus beim Öffnen eines Fensters** liegt jetzt auf dem Schließen-Knopf oder dem Fenster selbst. Die Browser-Tests klicken und füllen Felder gezielt, der Fokus stört sie nicht. Nicht nachgeprüft. | ⚠️ messen |
| BP3 | **Escape schließt Fenster mit Schließen-Knopf** (Spielerkarte, Menü, Jugend, Zweite, Lizenz). Entlassung und Saisonbilanz haben keinen und bleiben offen. | ✅ |
| BP4 | **Erster Lauf wird Verstöße finden** (zum Beispiel Kontraste der Regler oder Tabellen ohne Überschriften). Sie kommen nach `konzepte/_usability.md`, abgearbeitet wird danach. | 📌 erwartet |
| BP5 | **Nicht nachgeprüft:** `axe.source` und das Feld `impact` (K40 §12). Das Skript meldet, wenn `axe.source` fehlt. | ⚠️ prüfen |

---

## BQ. Nachtrag zu U13 Statistik und Historie (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u13-statistik` (baut auf U12 auf). Konzept: K34 §5.3 bis §5.9 und §12. Neue Datei `js/statistik.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BQ1 | **Vorlagen mit eigenem Strom `vorlagen` je Spiel**, nach dem Spiel verteilt. Ergebnisse, Noten und alle anderen Ströme bleiben gleich. `tests/statistik.js` vergleicht eine Saison mit und ohne Statistik. | ✅ entworfen |
| BQ2 | **Marktwert +5 % für Geehrte** (bis zum Ende der folgenden Saison) ändert Preise und damit ab der zweiten Saison den Transfermarkt. Läufe über mehrere Saisons (`tests/welt.js 10`, `tests/fuzz-karrieren.js`) sehen andere Wechsel. Je Liga und Saison sind das etwa 15 Spieler. | ⚠️ messen |
| BQ3 | **Speicher:** geschätzt 1700 aktive Spieler mit im Schnitt 6 Zeilen zu 45 Zeichen, dazu Archiv (etwa 2 KB je Saison) und Ehemalige (höchstens 400). Grob 500 KB nach 20 Saisons. Der Test misst anteilig. | ⚠️ messen |
| BQ4 | **Meldungen:** Bundesliga-Rekorde kommen fast nie (echte Startwerte). Rekordtransfer und Rekorde der eigenen Liga melden erst ab der zweiten Saison, Vereinsrekorde nur beim Übertreffen eines alten Werts. In den ersten Saisons nach dem Start kann der Rekordtransfer trotzdem mehrmals fallen. | ⚠️ messen |
| BQ5 | **Gleichschritt (`tests/lizenz.js`, `tests/schwierigkeit.js`):** Die Statistik würfelt nur im eigenen Strom. Der Ruf +5 für den Trainer der Saison wirkt nur auf deine Jobangebote. | ✅ entworfen |
| BQ6 | **Rechenzeit der Ansicht:** Die Seite „Saison“ läuft bei jedem Aufbau über alle Spieler (Ligen, Ausland, Jugend, Zweite). Im Browser nicht gemessen. | ⚠️ messen |
| BQ7 | **Browser-Tests:** `tests/ui-zugang.js` und `tests/ui-zwei-saisons.js` prüfen jetzt auch die Ansicht Statistik. Der Vergleich hat eine leere Kopfzelle oben links, axe kann das als kleinen Verstoß melden (zählt nicht, nur schwere Verstöße zählen). | ⚠️ messen |
| BQ8 | **Alte Spielstände:** `S.stat`, `p.sst` und `p.kar` entstehen beim ersten Spiel. Die Statistik beginnt dann mit der laufenden Saison. `tests/statistik.js` prüft das. | ✅ |
| BQ9 | **Zwei Torjägerlisten:** Die Tabelle zeigt weiter `topScorers` (Ligatore nach dem heutigen Verein), die Statistik zählt je Liga aus den Zeilen. Bei einem Wechsel zwischen den Ligen im Winter können sie sich unterscheiden. Die Ehrung folgt der Statistik. | 📌 später angleichen |
| BQ10 | **Nicht gebaut:** Sprüche-Chronik (wartet auf K29), Turnierpokale (K11), Gehalt des Trainers (K28), Startwerte der Rekorde für die 2. und 3. Liga, Linien für Form und Marktwert (gespeichert, angezeigt wird nur die Stärke). | 📌 später |
| BQ11 | **`tests/statistik.js`:** sechs Prüfungen, siehe Test-README. Nie gelaufen. Dafür hat `tests/sim.js` die Option `vorher` bekommen (läuft vor dem Welt-Aufbau). | ⚠️ offen |

---

## BR. Nachtrag zu U14 Saisonvorbereitung (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u14-saisonvorbereitung` (baut auf U13 auf). Konzept: K12b §5.1 bis §5.3 und §12. Neue Datei `js/vorbereitung.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BR1 | **Geld für Computer-Vereine:** Jeder Verein bekommt zur Saisoneröffnung Ansehen × 2.000 € (Erstligist mit Ansehen 70: 140.000 €). Das ändert ihre Konten und damit Käufe ab dem ersten Sommer. `tests/welt.js` prüft Budgets und Wechselzahlen, die Größenordnung ist klein gegen die Einnahmen je Spieltag. | ⚠️ messen |
| BR2 | **Eigener Strom `eroeffnung`** je Verein und Saison, nur für den Regen. Der Tagesstrom bleibt gleich. | ✅ |
| BR3 | **Gleichschritt (`tests/lizenz.js`):** Die Eröffnung hängt nicht an Lernstufen oder Automatik, nur am Spielplan. Die Liste ist reine Anzeige. Die neue Erinnerung ist kein Halt. | ✅ entworfen |
| BR4 | **Erinnerung auf „Schwer“:** Die neue Art `vorbereitung` steht in `RK.erinnerungen`, also schaltet „Schwer“ sie zum Spielstart ab wie die anderen. Alte Spielstände auf „Schwer“ haben sie an (die Abschaltung läuft nur beim Start). | 📌 klein |
| BR5 | **Liste erst ab 1. Juli** statt ab Saisonabschluss (K12b §12 Nr. 1). In der Phase „Saisonende“ zeigt das Büro keine Liste. | 📌 vorläufig |
| BR6 | **Nicht gebaut:** Sponsorentag und weitere Werbeflächen (K24), Trikotvorstellung (K25), Zielgespräch (K28), Fanstimmung +3 (K27), Presse-Anekdote zum Foto (K29). Die Liste bekommt die Punkte mit ihren Konzepten. | 📌 später |
| BR7 | **Mannschaftsfotos** liegen in `S.stat.foto` (höchstens 30) und stehen auf der Statistik-Seite Karriere. | ✅ |
| BR8 | **`tests/vorbereitung.js`:** sieben Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## BS. Nachtrag zu U15 Transfers II: Abwerben, Deadline Day, Bieterrunde (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u15-transfers2` (baut auf U14 auf). Konzept: K20 §5.4 und §12. Neue Datei `js/abwerben.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BS1 | **Zusätzlicher Markttag am letzten Tag jedes Fensters** für alle Computer-Vereine (eigener Strom `deadline`). Die Obergrenzen je Fenster (`computer.kauf.jeFenster` 4 und 2) gelten weiter, weil `kiBudget` je Fenster zählt. `tests/welt.js` sieht mehr Wechsel zum Fensterende, die Zahl je Saison steigt etwas. | ⚠️ messen |
| BS2 | **Neuer Halt „Deadline Day“** zweimal je Saison. `tests/lizenz.js` und `tests/karten.js` zählen Halte, beide Läufe haben ihn gleich. Auf „Schwer“ ist er wie alle Erinnerungen beim Start aus. | ✅ entworfen |
| BS3 | **Abwerben würfelt im Grundstrom**, weil es deine Handlung ist (wie Ablehnungen in K17, BN3). Ohne Abwerben ändert sich nichts. | ✅ |
| BS4 | **Ablöse +15 % nach Auffliegen** steckt in `forderungDu`, also nur für dich. Die Computer-Vereine untereinander sind nicht betroffen. | ✅ |
| BS5 | **Computer-Vereine setzen gelistete Spieler zurück:** `kiListe` (computer.js) nimmt Spieler von der Liste, die nicht mehr im Abgabeplan stehen. Ein abgeworbener Spieler kann so wieder von der Liste fallen, sein Wechselwunsch (Ablöse −10 %) bleibt. Gilt schon für jeden Wechselwunsch Stufe 3 seit U8. | 📌 später prüfen |
| BS6 | **Nicht gebaut:** Computer-Vereine werben deine Spieler ab (§7), Bieterwettstreit beim Kauf, Spieler lehnt das höchste Gebot ab, Preise ±15 % am Deadline Day, Fans und Presse beim Auffliegen (K27, K29), Nationalspieler im Risiko. | 📌 später |
| BS7 | **`tests/abwerben.js`:** sieben Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## BT. Nachtrag zu U16 Fans (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u16-fans` (baut auf U15 auf). Konzept: K27 §5.4b und §12. Neue Datei `js/fans.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BT1 | **Zuschauer und Einnahmen:** Am Start ist die Stimmung 60 und der Faktor genau 1. Danach schwankt er zwischen 0,85 und 1,10. Wer erfolgreich ist und faire Preise nimmt, hat bis zu 10 % mehr Zuschauer, auch in der Vorhersage am Ticketpreis. Ein eigenes Finanz-Prüfskript gibt es nicht. `tests/testspiele.js` (Zuschauer im Testspiel), `tests/schwierigkeit.js` (Konten) und `tests/ui-zwei-saisons.js` können abweichen. | ⚠️ messen |
| BT2 | **Vorstand mit toter Zone:** Zwischen 45 und 75 wirkt die Fanstimmung nicht. `tests/vorstand.js` rechnet das Ziel ohne Fans nach. Das stimmt, solange die Stimmung in der Zone bleibt, am Start also immer. | ✅ entworfen |
| BT3 | **Pfiffe** ändern das Selbstvertrauen (−0,2 je Heimspiel unter 30) und damit die Torchance (`abschluss` nutzt `sv`). Ergebnisse ändern sich erst, wenn eine Stimmung unter 30 fällt. | ⚠️ messen |
| BT4 | **Ohne Zufall:** Fanstimmung, Anlässe und Fan-Gespräch würfeln nicht. Kein Strom verschiebt sich. | ✅ |
| BT5 | **Publikumslieblinge ab Spielbeginn:** In der ersten Saison gibt es kaum welche (60 Pflichtspiele), die Identifikation steigt erst ab der zweiten. Eigengewächse kennt das Spiel nur für Aufrücker ab U16. | 📌 vorläufig |
| BT6 | **Rechenzeit:** Montags für 56 Vereine Tabelle und Lieblinge (Zeilen der Statistik). Nicht gemessen. | ⚠️ messen |
| BT7 | **Nicht gebaut:** Dauerkarten, Gästeblock (K23), Ultras und Tradition (keine Quellen je Verein), Choreo, Pyro, Platzsturm (K09, K30), Heimvorteil durch Fans, Wirkung auf den Vorstand der Computer-Vereine, Presse (K29), der negative Teil der Identifikation. | 📌 später |
| BT8 | **`tests/fans.js`:** zehn Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## BU. Nachtrag zu U17a Pressekonferenzen (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u17-presse` (baut auf U16 auf). Konzept: K29 §5.4 und §12 Nr. 7 bis 14. Neue Dateien `daten/presse.js` und `js/presse.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BU1 | **Gleichschritt (`tests/lizenz.js`):** Mit Lernstufen geht bis zur C-Lizenz sofort der Co-Trainer, danach bleibt die Pressekonferenz einen Tag offen und der Co-Trainer geht am nächsten Tag. Ohne Lernstufen mit Automatik geht er sofort. Der Co-Trainer würfelt nicht und ändert nur das Medienklima, das nirgends wirkt. Ergebnisse bleiben gleich. | ✅ entworfen |
| BU2 | **Neuer Halt „Pressekonferenz“:** höchstens 20 je Saison, mindestens 4 Tage Abstand. Der Vergleich „mit Lernstufen nicht mehr Halte als ohne“ (`tests/lizenz.js`) hält, weil die Lernstufen bis zur C-Lizenz keine Pressekonferenz-Halte haben. | ✅ entworfen |
| BU3 | **Eigener Strom `presse`** für Anlass und Fragen, deine Antworten im Grundstrom. Wer nicht antwortet, verschiebt keinen Strom. | ✅ |
| BU4 | **Wirkung auf Stimmung, Vorstand, Fans:** nur durch deine Antworten. Im Test-Lauf ohne Oberfläche antwortet niemand, also keine Wirkung außer Medienklima. Was die Antworten im Spiel bewegen, zeigt erst das Spielen mit Oberfläche. | ⚠️ messen (Testrunde mit Menschen) |
| BU5 | **Kein Ton dominiert (K29 §10):** Der Test mit fünf Strategien über viele Saisons fehlt noch, weil die Simulation keine Antworten wählt. Die Werte sind so gesetzt, dass jede Art einen Preis hat. | 📌 Test später |
| BU6 | **Katalog klein:** 54 Fragen, 30 Antworten, 22 Schlagzeilen. Wiederholungen kommen öfter als in K29 §10 verlangt. | 📌 wächst |
| BU7 | **Kampfansagen ohne Gegner** (Antritt, Auftakt ohne Ligaspiel) werden nicht geprüft. | 📌 klein |
| BU8 | **Nicht gebaut:** Gerüchteküche (U17b), Medienpolitik, Exklusivinterview, Maulkorb, Interviews der Spieler, Interview am Spielfeldrand, Computer-Trainer mit Medienprofil, Journalisten mit Beziehung, Pressekonferenz nach Urteilen. | 📌 später |
| BU9 | **`tests/presse.js`:** sieben Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## BV. Nachtrag zu U18a Trainerpool (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u18-trainerpool` (baut auf U17 auf). Konzept: K32 §3.3b und §12 Nr. 21 bis 25. Neue Datei `js/trainerpool.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BV1 | **Trainerwechsel würfelt den Stil nicht mehr:** Der Nachfolger bringt seinen Lieblingsstil mit, `profilStil()` fällt im Strom `vorstandKI` weg. Damit verschieben sich die späteren Würfe dieses Stroms, und die Stile der Vereine nach einem Wechsel sind andere. Ergebnisse ab dem ersten Trainerwechsel weichen von U17 ab. Gleichschritt-Tests vergleichen Läufe desselben Stands und bleiben gültig. | ⚠️ messen |
| BV2 | **Eigener Strom `trainerpool`** für Aufbau, neue Trainer und Ex-Spieler. Der Aufbau passiert beim ersten Zugriff (Trainerwechsel, Saisonende, Jobwechsel oder Anzeige). Weil er nur im eigenen Strom würfelt, ist der Zeitpunkt egal. | ✅ |
| BV3 | **Verteilung der Stile:** Freie Trainer bekommen ihren Stil aus `profilStil()` wie bisher die Nachfolger. Die Verteilung über viele Wechsel bleibt gleich. | ✅ entworfen |
| BV4 | **Keine echten Personen:** Cheftrainer haben erfundene Namen. Ex-Spieler werden nur Trainer, wenn ihr Name nicht in `daten/spieler.js` steht. | ✅ |
| BV5 | **Ruf der Computer-Trainer** wirkt noch nirgends außer bei der Wahl des Nachfolgers. Später: Jobangebote für dich gegen Konkurrenz, Medienprofil (K29). | 📌 später |
| BV6 | **Nicht gebaut:** Ex-Spieler als Mitarbeiter im Stab (K16), Karriereende nach K32 §5.1, Ereignisse aus K32 §8 (Altstar, Abschiedsspiel, Rückkehrer, England ruft). | 📌 später |
| BV7 | **`tests/trainerpool.js`:** fünf Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## BW. Basisstand mit Testlauf übernommen, Gerüchteküche U17b (20. November 2026, U17b ohne Testlauf)

| # | Befund | Status |
|---|---|---|
| BW1 | **Testlauf auf dem Basisstand:** Der Commit e8ea42d auf `claude/compassionate-galileo-bsbua4` meldet für U10d „alle Tests gelaufen“ und behebt dieselbe verschluckte Buchung der Stab-Gehälter wie mein Commit a789c0a auf U11 (BF8). Ich habe e8ea42d in U11 zusammengeführt (Konflikt in `ablauf.js` zugunsten der Fassung mit `/* */`) und von dort nacheinander in U12 bis U18. Meine Zweige U11 bis U18 selbst sind weiter ungetestet. | ✅ zusammengeführt |
| BW2 | **Wächter `tests/code.js` (BF9) auf meinen Zweigen:** Ohne Node.js habe ich ihn in Perl nachgebaut (gleiche Regeln) und über U11 bis U18 und U17b laufen lassen. Keine Zeile, in der ein Kommentar Code verschluckt. Gegenprobe mit der fehlerhaften Fassung von `ablauf.js`: wird gefunden. | ✅ |
| BW3 | **Gerüchteküche im eigenen Strom `geruechte`.** Wirkungen: Stimmung −3 bei Wechselgerüchten über deine Spieler, Vertrauen −2 bei Gerüchten über dich, Fans −2 beim Liebling, Ablöse und Gebote ×1,1 oder ×1,15 für 30 Tage. Die Stimmung ändert sich auch im Lauf ohne Oberfläche, also auch die Ergebnisse (wenig). | ⚠️ messen |
| BW4 | **Gleichschritt (`tests/lizenz.js`):** Die Gerüchte hängen nur an Dingen, die in beiden Läufen gleich sind (Verhandlungen gibt es im Test nicht, Wechselwunsch, Berater, Ultimatum, Beziehungen, Listen). Die Pressekonferenz dazu fällt unter BU1. | ✅ entworfen |
| BW5 | **Gebote bei bekanntem Interesse:** `gebotFuer` multipliziert Gebot und Grenze der Transferliste, nicht die Obergrenze `max` für deine Gegenforderung. Wer mehr fordert, kommt also nicht weiter als ohne Gerücht. | 📌 klein |
| BW6 | **Nicht gebaut:** Medienpolitik, Exklusivinterview, Gerüchte unter Computer-Vereinen mit Wirkung auf deren Spieler, Gehaltsforderung bei bekanntem Interesse. | 📌 später |
| BW7 | **`tests/geruechte.js`:** sechs Prüfungen, siehe Test-README. Nie gelaufen. `tests/presse.js` kennt den neuen Platzhalter `{medium}` und 14 Anlässe. | ⚠️ offen |

---

## BX. Nachtrag zu U18b Ereigniskarten der Spielwelt (20. November 2026, ohne Testlauf)

Zweig `mitarbeit/popolupo-u18b-spielwelt-karten` (baut auf U17b auf). Konzept: K32 §8 und §12 Nr. 26, K30 §3.2. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BX1 | **Mehr Würfe im Strom `ereignisse`:** Jede Woche ein Wurf mehr je neuer Karte (vier mehr) und eine längere Mischung. Alle späteren Karten fallen dadurch anders als in U17b. Kein anderer Strom ist betroffen. | ✅ bekannt |
| BX2 | **Gleichschritt (`tests/lizenz.js`):** Die Auslöser schauen nicht auf Lizenz oder Automatik, sonst zögen die Läufe mit und ohne Lernstufen verschiedene Karten (ein erster Entwurf tat das, vor dem Commit korrigiert). Die Lizenz prüft erst die Wirkung: „verpflichten“ geht nur, wenn `transfers` frei ist, sonst eine Meldung. Die Voreinstellungen sind in beiden Läufen gleich. | ✅ entworfen |
| BX3 | **Abschiedsspiel braucht Ehemalige** aus K34 (`S.stat.ehem`). Die gibt es erst nach dem ersten Saisonwechsel, und nur mit 60 Pflichtspielen für deinen Verein ab Spielbeginn. In den ersten zwei Saisons kommt die Karte also kaum. | 📌 vorläufig |
| BX4 | **Karriereende nach K32 §5.1** bleibt offen, bis ein Testlauf zeigt, wie stabil die Welt ist (es verschiebt Alter und Zahl der Spieler). | 📌 nach Testlauf |
| BX5 | **`tests/spielwelt-karten.js`:** vier Prüfungen. Den Katalog prüft `tests/karten.js` mit (erlaubte Wirkungen, Platzhalter, Auslöser). Nie gelaufen. | ⚠️ offen |

---

## BY. Nachtrag zu K23a Finanzplan: Monatsbericht, Prognose, Lizenzprüfung, Insolvenz (21. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k23-finanzen` (auf 362fa12, Testlauf 4). Konzept: K23 §5.5b, §5.5c, §12 Nr. 5 bis 9. Neue Datei `js/finanzen.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| BY1 | **Kein Geld verschoben:** Die Buchungen bleiben je Spieltag, der Monatsbericht fasst nur zusammen. Für einen gesunden Verein ändert K23a nichts außer Meldungen und der Finanzseite. Ergebnisse aller übrigen Tests sollten gleich bleiben. | ✅ entworfen |
| BY2 | **Ohne Zufall:** Bericht, Prognose, Lizenz und Insolvenz würfeln nicht. Kein Strom verschiebt sich. | ✅ |
| BY3 | **Punktabzug in `table`:** wirkt nur, wenn `S.abzug` für die Saison einen Eintrag hat. Sonst unveränderte Tabelle. | ✅ |
| BY4 | **Transfersperre** sperrt deine Käufe (`offer`), Leihen (`ausleihen`), den Altstar aus den Karten und die Automatik der Transfers für deinen Verein (`kiMarkt`). In der Automatik fallen damit Würfe im Strom `markt` weg, beide Läufe des Gleichschritts haben aber dieselben Finanzen und damit dieselbe Sperre. | ✅ entworfen |
| BY5 | **Liquidität zählt den freien Kreditrahmen mit.** Darum hilft ein neuer Kredit bei den Auflagen nicht (Kontostand steigt, freier Rahmen sinkt gleich viel). Nachweis nur über Verkäufe oder geringere Kosten. | 📌 vorläufig |
| BY6 | **Kontostand nachvollziehbar (K23 §10):** `tests/finanzen.js` prüft über eine Saison, ob Startstand plus Summe der Monatssalden den Kontostand ergibt. Fällt die Prüfung durch, ändert irgendwo Code dein Konto ohne `money()`. Bekannt ist der Kredit (`loan`), er bucht nicht in `S.fin`. | ⚠️ messen |
| BY7 | **Computer-Vereine** bekommen Lizenz und Insolvenz erst mit K23b (heute keine Ausgaben). | 📌 K23b |
| BY8 | **Nummern der Nachträge:** popolupo nimmt in der Konsistenzprüfung die nächsten freien Buchstaben (BY, BZ, CA …). Sollte Claude gleichzeitig einen Nachtrag anhängen, gibt es beim Zusammenführen einen Konflikt am Dateiende. Dann einfach umbenennen. | 📌 Absprache |
| BY9 | **`tests/finanzen.js`:** fünf Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## BZ. Nachtrag zu K23e: Kredit mit Laufzeit, Ablöse in Raten, Gehaltsverzicht, Karten Mäzen und Steuerprüfung (21. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k23-finanzen`. Konzept: K23 §5.5d, §12 Nr. 10 bis 14. Kein Test gelaufen. Dazu das Messskript `tests/finanzmodell.js` für K23b.

| # | Befund | Status |
|---|---|---|
| BZ1 | **Monatliche Tilgung verschiebt dein Konto:** Wer einen Kredit hat, zahlt jetzt jeden Monat ab (vorher nur auf Knopfdruck oder in der Automatik am Saisonende). Im Simulator nimmt niemand Kredit, die Tests ohne Kredit bleiben gleich. Alte Spielstände mit Kredit bekommen beim ersten Zugriff eine Tranche über drei Jahre. | ⚠️ messen |
| BZ2 | **Kreditflüsse außerhalb von `S.fin`:** Saisonbilanz, Nebenziel „Finanzen“ (K28) und die Ergebnisse in der Statistik (K34) sehen Kredite wie bisher nicht. Der Monatsbericht und `tests/finanzen.js` rechnen sie getrennt mit (`k`). | ✅ |
| BZ3 | **Raten aus Ablösen:** Der Verkäufer bekommt alles sofort, du zahlst die Hälfte sofort und den Rest mit 5 % Aufschlag. Computer-Vereine nutzen keine Raten. Die Prognose zieht offene Raten und Tilgungen ab. | ✅ vorläufig |
| BZ4 | **Gehaltsverzicht** senkt die Buchung „Gehälter“ für 90 Tage um 15 %. Die Prämien (K21) bleiben. | ✅ |
| BZ5 | **Neue Karten im Strom `ereignisse`:** zwei Würfe mehr je Woche (BX1 gilt weiter). Der Mäzen kommt nur in der Not (Kontostand im Minus oder offene Auflagen), in beiden Läufen des Gleichschritts gleich. | ✅ entworfen |
| BZ6 | **Beträge der Karten** (1,5 Mio. €, 250.000 €, 400.000 €) sind feste Werte in der heutigen Größenordnung. Nach K23c müssen sie mit. | 📌 K23c |
| BZ7 | **`tests/finanzmodell.js` (Messung für K23b):** rechnet in einer normalen Saison für jeden Verein aus, was Einnahmen und Ausgaben nach dem vollen Modell wären, und vergleicht mit der heutigen Pauschale. Keine Prüfung, nur Zahlen. Bitte die Ausgabe ins Testprotokoll, danach stelle ich K23b ein. | ⚠️ bitte laufen lassen |
| BZ8 | **`tests/finanzen.js`** hat vier Prüfungen mehr (Kredit, Raten, Gehaltsverzicht, Mäzen), zusammen neun. Nie gelaufen. | ⚠️ offen |

---

## CA. Nachtrag zu K25a Marketing: Trikot, Kampagnen, Werbewert (21. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k25-marketing` (baut auf `mitarbeit/popolupo-k23-finanzen` auf). Konzept: K25 §5.4, §12 Nr. 1 bis 6. Neue Datei `js/marketing.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| CA1 | **Fast geldneutral:** Der Fanartikel-Erlös bleibt je Zuschauer, dazu Faktoren. Das Trikot liegt im Schnitt bei etwa 1,0. Neu sind +5 % je Publikumsliebling (höchstens +15 %). In der ersten Saison gibt es kaum Lieblinge (K27 BT5), danach etwas mehr Fanartikel-Erlös als bisher. | ⚠️ messen |
| CA2 | **Eigener Strom `trikot`** je Saison und Verein, ein Wurf (beim mutigen Design Kult oder Spott, sonst die Stelle in der Spanne). Kein anderer Strom verschiebt sich. | ✅ |
| CA3 | **Gleichschritt (`tests/lizenz.js`):** Ohne Wahl nimmt der Verein am Tag vor dem ersten Pflichtspiel das klassische Trikot, mit und ohne Automatik am selben Tag. Kampagnen startet nur der Mensch. | ✅ entworfen |
| CA4 | **Liste vor dem Saisonstart** (K12b) hat jetzt acht Punkte. `tests/vorbereitung.js` erwartet 8. | ✅ |
| CA5 | **Fanarbeit wirkt auf die Pfiffe** (K27), weil es noch keine Pyrotechnik gibt (K09). | 📌 vorläufig |
| CA6 | **Nicht gebaut:** Dauerkarten-Aktion, Mitgliederaktion, Online-Shop, Sortiment in Stufen, Kampagnen der Computer-Vereine, Karten aus K25 §8 (Retro-Trikot zum Jubiläum, Trikot ausverkauft), Tradition als Stammdatum. | 📌 später |
| CA7 | **`tests/marketing.js`:** sechs Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## CB. Nachtrag zu K26a Stadion: Bauprozess, Anlagen, Instandhaltung (21. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k26-stadion` (baut auf `mitarbeit/popolupo-k25-marketing` auf). Konzept: K26 §5.1, §12 Nr. 1 bis 7. Neue Datei `js/stadion.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| CB1 | **Welt neutral zum Start:** Das Trainingsgelände beginnt auf Stufe 2 mit Faktor 1, Nachwuchsleistungszentrum und Reha-Zentrum auf Stufe 0 (Deckel 70 wie bisher, Faktor 1). Catering und Anzeigetafel fehlen zum Start. Ohne Ausbau ändert sich nichts an Training, Jugend, Verletzungen und Zuschauereinnahmen. | ✅ entworfen |
| CB2 | **Eigener Strom `bau`** je Saison, Tag und Bauteil. Alle Würfe (Genehmigung, Auflagen, Verzögerung, Mehrkosten) fallen beim Start. Kein anderer Strom verschiebt sich. | ✅ |
| CB3 | **Gleichschritt (`tests/lizenz.js`):** Bauen startet nur der Mensch, `stadion` hat keine Automatik. Ohne Bau läuft `bauTag` leer. | ✅ entworfen |
| CB4 | **Tribüne:** Während des Baus fehlen 3.000 Plätze, danach kommen 6.000 dazu, zusammen +3.000 wie bisher. Bei einer laufenden alten Baustelle ohne Phase kommen wie bisher 3.000 dazu. | ✅ entworfen |
| CB5 | **Reha und Physio zusammen höchstens −25 %** Ausfallzeit. Der Physio allein schafft höchstens −25 % (`stab.physio.max`), die Untergrenze ändert für Vereine ohne Reha-Zentrum nichts. | ✅ |
| CB6 | **Computer-Vereine bauen noch nicht.** Ihre Anlagen stehen auf der Startstufe, Instandhaltung zahlen sie nicht. | 📌 vorläufig |
| CB7 | **`startBuildAlt`** in `js/aktionen.js` bleibt als alter Ablauf stehen, wird aber nicht mehr aufgerufen. Kann weg, sobald `tests/stadion.js` gelaufen ist. **Entfernt am 22.11. (T5.5).** | ✅ |
| CB8 | **Nicht gebaut:** neues Stadion als Großprojekt, Stehplätze und Sitzplätze, Rasenqualität und Rasenheizung, Flutlicht, Parkplätze, Namensrechte, Zuschuss der Stadt. | 📌 später |
| CB9 | **`tests/stadion.js`:** sechs Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## CC. Nachtrag zu U19a Europapokal: Teilnehmer, Ligaphase, K.-o.-Runden, Spiele (21. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-u19-europapokal` (baut auf `mitarbeit/popolupo-k26-stadion` auf). Konzept: K37, §12 Nr. 1 bis 13. Neue Datei `js/europa.js`. Kein Test gelaufen.

| # | Befund | Status |
|---|---|---|
| CC1 | **Die Welt ändert sich:** Bis zu neun deutsche Vereine spielen 6 bis 17 Spiele mehr. Frische, Verletzungen und Training (über `spielendeAm`) ändern sich bei ihnen, damit auch Liga-Ergebnisse. Kalibrierung, Akzeptanz und Fuzz-Tests können sich verschieben. | ⚠️ messen |
| CC2 | **Stärke der Auslandsvereine** (AW13): Mittel der elf Besten aus Kernspielern und `avStaerke`, Faktor `REU.staerke.faktor` = 1. Ob deutsche Vereine zu oft oder zu selten weiterkommen, zeigt erst ein Lauf über viele Saisons (K37 §10). | ⚠️ messen |
| CC3 | **Block statt Kader** (K37 §5.2, Nr. 11): Gegen einen Auslandsverein laufen die Angriffe wie gegen Amateure (`amateurAngriff`), Stil und Taktik wirken weniger. Fouls und Verletzungen gibt es nur auf deiner Seite. | 📌 vorläufig, U19c |
| CC4 | **Eigene Ströme** `europa` (Teilnehmer), `eulos` (Auslosungen je Wettbewerb und Runde), `eukurz` (Kurzrechnung je Termin). Die Engine-Spiele haben ihren Strom je Spiel wie bisher. Im Grundstrom würfelt nichts Neues. | ✅ |
| CC5 | **72 Stunden:** `pokalVerlegen` heißt jetzt `ligaVerlegen` mit Grund im Text. Neu verlegt es auch ein Ligaspiel am selben Tag (vorher nur davor oder danach). Das kann beim Pokal einen alten, nie bemerkten Doppeltermin eines Drittligisten auflösen. | ✅ entworfen |
| CC6 | **Sperren je Wettbewerb:** `eu` neben `liga` und `pokal`, beim ersten Zugriff angelegt. Gelbsperre nach der 3., 5., 7. und 9. Gelben. `tests/pruefungen.js` prüft `eu`, wenn es da ist. | ✅ entworfen |
| CC7 | **Finale nach dem Saisonende:** 2027 liegen das Finale der Champions League (5.6.) und der Conference League (2.6.) nach dem letzten Spieltag. Beide rücken auf den 1.6. | 📌 vorläufig |
| CC8 | **Ausland gegen Ausland** ist eine Kurzrechnung ohne Minuten (etwa 450 von 530 Spielen je Saison). Diese Spiele erscheinen nur in Tabelle und Baum, nicht in der Statistik. | 📌 vorläufig |
| CC9 | **Noch kein Geld außer Zuschauern** bei deinen Heimspielen, keine Prämien für Computer-Vereine, kein Ansehen, keine Statistik der Europapokaltore (`p.g` zählt sie nicht). Kommt mit U19b. | 📌 U19b |
| CC10 | **`tests/europapokal.js`:** sieben Prüfungen, siehe Test-README. Nie gelaufen. | ⚠️ offen |

---

## CD. Nachtrag zu U19b Europapokal: Prämien, Wertsäule, Ansehen (21. November 2026, popolupo, ohne Testlauf)

Gleicher Zweig wie CC. Konzept: K37 §5.3, §5.4, §12 Nr. 14 und 15.

| # | Befund | Status |
|---|---|---|
| CD1 | **Geld für die Großen:** Ein deutscher Verein in der Champions League bekommt mit Faktor 0,2 etwa 3,7 Mio. Startgeld, 2 bis 9 Mio. Wertsäule und 0,4 Mio. je Sieg, mit Achtelfinale und Viertelfinale zusammen grob 15 bis 20 Mio. Spielgeld. Das ist mehr als die TV-Gelder der Saison im Spiel (Bayern etwa 12 Mio.). So ist es gewollt (K02 §5.3a), aber es verschiebt die Konten der Computer-Vereine und damit K23b. | ⚠️ messen |
| CD2 | **Faktor 0,2 ist uneinheitlich mit dem Pokal:** Die Pokalprämien im Spiel (0,2 bis 4,5 Mio.) sind schon echte Beträge, TV-Gelder und Gehälter etwa ein Fünftel. Der Europapokal folgt TV und Gehältern. K23c bringt alles auf eine Größenordnung. | 📌 K23c |
| CD3 | **Rang- und Play-off-Prämie** nur in der Champions League, in Europa League und Conference League nicht recherchiert und darum 0. **Nachtrag 21.11.:** Europa League recherchiert (75.000 je Anteil, Platz 1–8 600.000, 9–16 300.000) und eingebaut. Conference League aus Salary Sport geschätzt (28.000 € je Anteil, Platz 1–8 400.000, 9–16 200.000), nicht amtlich. | 📌 amtliche Werte offen |
| CD4 | **Ansehen** steigt zum Saisonwechsel um höchstens 4 (Champions-League-Sieg), zusammen mit dem Ansehen aus der Liga ohne eigene Obergrenze. Die Fans folgen über `Z.fans.faktor`. | ✅ entworfen |
| CD5 | **Zuschauer:** Der Gegner zählt mit seinem Ansehen wie ein Bundesligist, das Spiel gilt als Pokalspiel (`cup`). | ✅ |
| CD6 | **Nicht gebaut:** Ziele des Vorstands mit Europapokal (K28), Interesse der Spieler (K19), Europapokal in der Saisonstatistik (K34). | 📌 später |
| CD7 | **`tests/europapokal.js`** hat jetzt acht Prüfungen (dazu Geld und Ansehen). Nie gelaufen. | ⚠️ offen |

---

## CE. Nachtrag zu U19c Europapokal: Länderwertung, Interesse, Nebenziel (21. November 2026, popolupo, ohne Testlauf)

Gleicher Zweig wie CC. Konzept: K37 §12 Nr. 16 bis 18.

| # | Befund | Status |
|---|---|---|
| CE1 | **Länderwertung ohne die übrigen Länder:** Nur die 18 Länder des Pools und Deutschland. Länder mit vielen Vereinen in Europa League und Conference League verlieren im Schnitt, weil dort weniger gewonnen wird als bei den Großen. Ob Deutschland zu oft oder zu selten den fünften Platz holt, zeigt erst ein Lauf über viele Saisons (echt: Für 2024/25 bekam Deutschland den Platz, für 2026/27 nach einer Überschrift bei ran vom Frühjahr 2026 nicht, Websuche 21.11.). | ⚠️ messen |
| CE2 | **Wechselinteresse** steigt für deinen Verein im Europapokal um bis zu 6. Das ändert Ergebnisse in `tests/vertraege.js` und `tests/transfers.js`, wenn dein Testverein international spielt (Freiburg in der Qualifikation der Conference League). | ⚠️ messen |
| CE3 | **Nebenziel „Europapokal“** kommt in den Topf der möglichen Nebenziele, wenn dein Verein schon in der Ligaphase steht. Die Auslosung der Nebenziele im Strom `nebenziele` ändert sich dann, sonst nicht. | ✅ |
| CE4 | **`tests/europapokal.js`** hat jetzt neun Prüfungen. Nie gelaufen. | ⚠️ offen |

---

## CF. Vereinswechsel räumt auf: Bau, Finanzplan, Marketing (21. November 2026, popolupo, ohne Testlauf)

Bei einer Nachkontrolle von K23e, K25a und K26a gefunden. Diese Zustände hängen am Spieler, nicht am Verein, und gingen bisher beim Vereinswechsel mit.

| # | Befund | Status |
|---|---|---|
| CF1 | **Tribüne (K26a):** `takeJob` löschte `S.constr`. Lief gerade ein Tribünenbau, fehlten dem alten Verein danach für immer 3.000 Plätze. Jetzt baut der alte Verein fertig (`bauAbgeben`), die Wirkung kommt sofort, Auflagen und Mehrkosten fallen weg. | ✅ behoben |
| CF2 | **Kredit und Raten (K23e):** `takeJob` setzte nur `S.loan` auf 0, die Tranchen in `S.kredite` und die Ablöse-Raten in `S.raten` blieben. Der neue Verein hätte sie monatlich abbezahlt. Jetzt setzt `finanzenJobwechsel` Tranchen, Raten, Verzicht, Monatsberichte, Lizenzprüfung (auch eine Transfersperre), Schnitt und Mäzen zurück. Die Schulden des alten Vereins verschwinden wie bisher. | ✅ behoben |
| CF3 | **Marketing (K25a):** Werbewert, Trikot und Kampagnen gingen zum neuen Verein mit. Jetzt beginnt dort alles neu (`marketingJobwechsel`). | ✅ behoben |
| CF4 | **Simulator:** `tests/sim.js` ahmt `takeJob` nach und ruft jetzt dieselben drei Funktionen auf, wenn es sie gibt. | ✅ |
| CF5 | **Tests:** `tests/stadion.js` Nr. 7 (Tribüne beim Wechsel), `tests/finanzen.js` Nr. 10 (nichts geht mit, der neue Verein zahlt nichts). Nie gelaufen. | ⚠️ offen |

---

## CG. Nachtrag zu K25b: Karte „Trikot ausverkauft“ (21. November 2026, popolupo, ohne Testlauf)

Konzept: K25 §8. Gleicher Zweig wie CC.

| # | Befund | Status |
|---|---|---|
| CG1 | **Mehr Würfe im Strom `ereignisse`:** Eine Karte mehr im Katalog, darum fallen die späteren Karten anders als vorher (wie BX1). | ✅ erwartet |
| CG2 | **Gleichschritt:** Der Auslöser schaut nur auf Alter und Ligatore, nicht auf Lizenz oder Automatik. | ✅ |
| CG3 | **Europapokaltore** (`eg`, U19b) wurden zum Saisonwechsel nicht zurückgesetzt. Jetzt wie `g` und `pg`. | ✅ behoben |
| CG4 | **Tests:** `tests/marketing.js` Nr. 7, `tests/karten.js` prüft den Katalog. Nie gelaufen. | ⚠️ offen |

---

## CH. Prüfung des Europapokals ohne Laufzeit (21. November 2026, popolupo)

Ein zweiter Durchgang hat `js/europa.js` und alle Anschlüsse nur gelesen (eigener Prüf-Agent, ohne meine Annahmen). Funde und was daraus wurde:

| # | Befund | Status |
|---|---|---|
| CH1 | **Tage nur mit Spielen Ausland gegen Ausland gingen verloren:** `tagesSpieleAbschliessenLauf` brach ohne Engine-Spiele früh ab, die Kurzrechnung wurde nie eingetragen. Folge: Ligaphase unvollständig, keine Play-offs, kein Sieger (zum Beispiel Conference League ohne deutschen Verein, Spieltag 6 am 17.12.). Jetzt werden diese Gruppen vor dem Abbruch eingetragen. Dazu ein Sicherheitsnetz `euNachholen`: Jeden Morgen holt es Spiele vor dem Tag nach, die noch offen sind (Kurzrechnung, deutsche Vereine mit ihrer Kaderstärke). | ✅ behoben |
| CH2 | **Kein Gegner aus dem eigenen Land hielt in der Champions League fast nie:** Die Auslosung zog ganze Baupläne neu und prüfte erst danach. Bei rund 35 Paaren aus demselben Land war eine gültige Auslosung sehr unwahrscheinlich, übrig blieb die letzte ungültige (etwa Bayern gegen Dortmund). Jetzt tauscht sie Vereine innerhalb der Töpfe (lokale Suche), bis die Konflikte weg sind. | ✅ behoben |
| CH3 | **`tests/europapokal.js` Nr. 1** hätte immer versagt (zwei `null` aus der Qualifikation zählten als Doppelte). | ✅ behoben |
| CH4 | **Amateurverein als Pokalsieger** (Kennung ab 1000) hätte `euDeutsche` abstürzen lassen. Jetzt geht sein Platz an die Liga. **Schon vorher da:** `supercupAnlegen` in `js/wettbewerbe.js` greift für den Pokalsieger ebenfalls auf `S.teams[id]` zu und würde dort zuerst abbrechen. Nicht von mir geändert. | ✅ behoben / ⚠️ alt, für dich |
| CH5 | **Rückspiel erst nach dem Hinspiel als dein Spiel sichtbar:** Für Planung, nächstes Spiel und englische Wochen fehlte es. Jetzt ist es vorher sichtbar, gespielt wird es erst nach dem Hinspiel. | ✅ behoben |
| CH6 | **Nach dem Aus in der Qualifikation** zeigte die Karte noch „Dein Verein spielt in der Conference League“. Jetzt zählt die Qualifikation nur, solange sie offen ist. | ✅ behoben |
| CH7 | **Europapokaltore** wurden nicht zurückgesetzt. Schon mit CG3 behoben. | ✅ |
| CH8 | **`tests/europapokal.js` Nr. 6** brach bei fehlender Runde mit einem Fehler ab statt sauber zu scheitern. | ✅ behoben |
| CH9 | **Ohne Befund geprüft:** Datenformen von Hin- und Rückspiel in allen Lese- und Schreibstellen, Bauplan der Ligaphase (je Spieltag ein Spiel, Heimspiele, Gegner je Topf), Turnierbaum und Termine, Terminindex, alle Spielpfade mit Auslandsvereinen, Zufall nur über Ströme, `F.` gegen `ev(...)` in den Tests. | ✅ |
| CH11 | **Zweite Prüfung, Finanzplan, Marketing, Stadion:** siehe CI. | ✅ |
| CH10 | **Laufzeit der Auslosung:** im schlechtesten Fall 30 Baupläne mit je 3.000 Tauschversuchen, grob eine bis zwei Sekunden. Meist reicht der erste Bauplan. Bitte beim Testlauf auf die Dauer achten. | ⚠️ messen |

---

## CI. Prüfung von K23a, K23e, K25a, K26a ohne Laufzeit (21. November 2026, popolupo)

Wieder ein eigener Prüf-Agent, nur lesend. Keine Laufzeitfehler gefunden, aber diese Fehler:

| # | Befund | Status |
|---|---|---|
| CI1 | **Der 1. Juli läuft nie durch `taeglich`** (`weiter` bricht nach `newSeason` ab). Folgen im Finanzplan: Der Bericht am 1. August hieß „Juni“, enthielt aber den Juli. Der Juni wurde nie berichtet, Tilgung und Raten liefen nur elfmal im Jahr. Jetzt schließt `newSeasonLauf` den Juni mit `finanzenMonat(…, true)`, und `finanzenSaisonstart` bucht Tilgung, Raten und Instandhaltung des 1. Juli in die neue Saison. **Allgemein für dich:** Auch andere Tagesaufgaben laufen am 1. Juli nicht. Bisher ist mir dort nichts aufgefallen. | ✅ behoben / ⚠️ Hinweis |
| CI2 | **Saldo je Spiel nach einem Vereinswechsel mitten in der Saison:** `S.fin` beginnt beim Wechsel neu, gezählt wurden aber alle Ligaspiele des neuen Vereins. Jetzt zählen nur die Spiele seit dem Wechsel (`S.finSp0`, `finanzenStart`). | ✅ behoben |
| CI3 | **Transfersperre umgehbar:** Nach dem verfehlten Nachweis am 31. Mai ging im Juni noch ein Kauf, vollzogen zum Saisonwechsel. Die Automatik füllte den Kader beim Saisonwechsel ebenfalls auf. Jetzt sperrt `offer` ab dem Urteil (`transferSperreNaechste`), und die Automatik füllt deinen Kader dann nicht auf. Wechsel, die vor dem Urteil vereinbart wurden, bleiben gültig (vorläufig, sonst müsste Geld zurück). | ✅ behoben |
| CI4 | **Schuldenschnitt als Einnahme:** Er stand in `S.fin` und machte das Nebenziel „Finanzen“ durch eine Insolvenz erfüllbar. Jetzt zählt er dort nicht mit. | ✅ behoben |
| CI5 | **Erster Monatsbericht kam einen Monat zu spät** (neues Spiel, Vereinswechsel). Ohne Stand gilt jetzt `S.fin` seit dem Anfang als Grundlage. | ✅ behoben |
| CI6 | **Rate 0 bei sehr kleinen Krediten:** Die Tranche wäre nie kleiner geworden. Rate jetzt mindestens 1 €, aufgerundet. | ✅ behoben |
| CI7 | **Alter Spielstand, Bau im alten Format** mit Fertigtag nach dem Saisonende wird nie fertig. War schon vorher so. Nicht geändert. | 📌 alt |
| CI8 | **Ohne Befund geprüft:** Kredite (Summe der Tranchen gleich `S.loan` auf allen Wegen), Monatsbericht innerhalb der Saison, Termine der Lizenzprüfung, Bauprozess mit Tribüne, alle `S.teams`-Zugriffe der Anlagen, Zufall nur über Ströme, Erwartungswerte in den Tests. | ✅ |

---

## CJ. Korrekturen zu Lauf 5 (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-t5-korrekturen` (auf 0fae7b8). Funde aus `tests/testprotokoll.md`, Lauf 5.

| # | Befund | Status |
|---|---|---|
| CJ1 | **T5.2, 72 Stunden:** Jede Verlegung schaute nur auf den Anlass (Pokal oder Europapokal). Eine spätere Pokalverlegung konnte ein schon verlegtes Spiel neben den Europapokal zurückschieben. `ligaVerlegen` prüft jetzt alle Termine beider Vereine (`spieltageVon`). Passt kein Kandidat (drei Tage in Richtung des alten Termins, zwei in die andere), gilt die alte Regel. | ✅ behoben |
| CJ2 | **T5.3, Stärke der Auslandsvereine:** Teamwerte einer Elf liegen in der Engine bei etwa 0,93 × Stärke (Zustand mit Frische um 90, Anteile je Position etwa 0,97, 20 % Gewicht auf dem Schwächsten). Der Block der Auslandsvereine hatte die volle Stärke. Faktor jetzt 0,93. Ob das „meist Achtelfinale“ ergibt, zeigt erst die nächste Messung. | ⚠️ messen |
| CJ3 | **T5.1, T5.4:** nur Tests angepasst (Karten aus dem Gleichschritt, Sperre `eu` im Browser-Test). | ✅ |
| CJ4 | **T5.5, CB7:** `startBuild` prüft die Lizenz selbst, `startBuildAlt` ist weg. | ✅ |
| CJ5 | **CH4:** `supercupAnlegen` nimmt bei einem Amateur-Pokalsieger den Vizemeister. | ✅ behoben |

---

## CK. Nachtrag zu K23b: Computer-Vereine nach denselben Regeln (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k23b-computer-finanzen` (auf den Korrekturen zu Lauf 5). Konzept: K23 §5.5e, §12 Nr. 15 bis 18. Grundlage: Messung BZ7.

| # | Befund | Status |
|---|---|---|
| CK1 | **Die Welt verschiebt sich:** Erstligisten haben im Schnitt etwa doppelt so viel Geld wie mit der Pauschale (+10 statt +5 Mio. je Saison), Vereine mit großem Stadion noch mehr (Dortmund, Schalke, HSV +20 bis +30 Mio.), Leverkusen mit kleinem Stadion und hohen Gehältern ein Minus. Mehr Geld heißt mehr Käufe (Budget 70 % des Kontos). Das kann T1.3 Rest und die Dominanz der Großen (K02 §5.3a) in beide Richtungen verschieben. | ⚠️ messen |
| CK2 | **Sonstige Einnahmen auch für dich:** In der 2. Liga 0,85 Mio., in der 3. Liga 2,3 Mio. mehr je Saison. Das macht deinen Start in den unteren Ligen leichter als bisher. | 📌 vorläufig bis K23c |
| CK3 | **Kein neuer Zufall:** Zuschauer der Computer-Vereine aus dem Erwartungswert, keine Würfe im Strom `spieltagEnde`. | ✅ |
| CK4 | **Insolvenzen der Computer-Vereine** sind selten (Kreditrahmen in der 3. Liga rund 12 Mio.). Erst eine lange Verlustreihe führt dorthin. Bitte über viele Saisons zählen. | ⚠️ messen |
| CK5 | **Pokal:** Die Pauschale ging an alle Vereine, auch ohne Spiel. Jetzt bekommen nur Teilnehmer Geld, dafür mehr (Rundenprämien 0,2 bis 4,5 Mio.). | ✅ |
| CK6 | **`tests/finanzen.js` Nr. 11 und 12:** Buchung je Spiel, Insolvenz. Nie gelaufen. | ⚠️ offen |

---

## CL. Nachtrag zu K23d: Budgets vom Vorstand (22. November 2026, popolupo, ohne Testlauf)

Gleicher Zweig wie CK. Konzept: K23 §5.5f, §12 Nr. 19 und 20.

| # | Befund | Status |
|---|---|---|
| CL1 | **Kaufstopp über 110 % des Rahmens** trifft Vereine mit hohen Gehältern und kleinem Stadion. Nach BZ7 wäre Leverkusen ein Kandidat. Wer als dein Verein dort startet, muss vielleicht erst verkaufen. | ⚠️ beobachten |
| CL2 | **Gleichschritt:** Die Regel gilt für deinen Verein in der Automatik genauso wie für Computer-Vereine, ohne Zwischenspeicher, aus dem aktuellen Zustand. Beide Läufe entscheiden gleich. | ✅ entworfen |
| CL3 | **Stabilisiert K23b:** Ein Computer-Verein mit zu hohen Gehältern kauft nicht mehr nach. Verkäufe und auslaufende Verträge senken die Gehälter mit der Zeit. Schneller geht es erst mit Notverkäufen, die gibt es noch nicht. | 📌 später |
| CL4 | **Anteil 85 % vorläufig:** Er passt zu den heutigen Größenordnungen (Gehälter bei 70 bis 85 % der Einnahmen). Mit K23c auf echte Werte senken. | 📌 K23c |
| CL5 | **`tests/finanzen.js` Nr. 13.** Nie gelaufen. | ⚠️ offen |

---

## CM. Nachtrag zu U19d1: Kaderliste der UEFA (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-u19d-kaderliste` (auf K23d). Konzept: K37 §5.6, §12 Nr. 19.

| # | Befund | Status |
|---|---|---|
| CM1 | **Lokal ausgebildet als Näherung:** Die Laufbahn vor dem Spielstart fehlt. Vereinsausgebildet ist nur, wer aus der eigenen Jugend kommt (`p.ej`), verbandsausgebildet sind die übrigen Deutschen. Echte Eigengewächse der Startkader zählen deshalb nur als verbandsausgebildet. Die Höchstzahl sinkt bei wenigen lokal Ausgebildeten, wie im Reglement. | 📌 vorläufig |
| CM2 | **Liste B** nur für Spieler bis 21 aus der eigenen Jugend oder seit zwei Jahren im Verein (`p.seit`). Echte junge Spieler der Startkader haben kein `p.seit` und brauchen zuerst eine Meldung auf Liste A. | 📌 vorläufig |
| CM3 | **Gleichschritt:** Zur Frist meldet der Verein ohne gültige Liste automatisch, mit Automatik immer. Beide Läufe melden am selben Tag dieselbe Liste. | ✅ entworfen |
| CM4 | **Neuzugänge nach der Frist** dürfen erst nach der Nachmeldung im Europapokal spielen, wie in echt. | ✅ |
| CM5 | **`tests/europapokal.js` Nr. 10.** Nie gelaufen. | ⚠️ offen |
| CM6 | **Startkader:** Ohne Laufbahn hätte kein Verein in den ersten Jahren mehr als 21 Spieler auf Liste A gehabt (höchstens 4 lokal Ausgebildete). Jetzt gelten Deutsche der Startkader ohne Wechsel, die zum Spielstart höchstens 21 waren, als vereinsausgebildet. | 📌 vorläufig |

---

## CN. Prüfung der Änderungen vom 22.11. ohne Laufzeit (popolupo)

Dritter Prüf-Agent, nur lesend, über T5-Korrekturen, K23b, K23d und U19d1. Keine Laufzeitfehler, diese Funde:

| # | Befund | Status |
|---|---|---|
| CN1 | **Nachmeldung ohne Liste:** Ein Verein ohne Liste (alter Spielstand) hätte zur Nachmeldung nur drei Spieler behalten, alle übrigen wären gesperrt gewesen. Jetzt bekommt er die volle automatische Meldung. | ✅ behoben |
| CN2 | **Gehaltsrahmen nicht gleich für alle:** Computer-Vereine wurden vor dem Kauf ohne das neue Gehalt geprüft, und ihre Leihen waren ebenfalls gesperrt. Bei dir war die Karte „verpflichten“ ungeprüft. Jetzt gilt überall `rahmenErlaubt(Verein, neues Gehalt)` beim Kauf (Angebot, Karte, `kiMarkt` mit dem Gehalt des Kandidaten). Leihen sind für alle frei. | ✅ behoben |
| CN3 | **Gleichschritt-Risiko:** Der Rahmen hing an der Fanstimmung, die sich durch die Trikotvorstellung nur bei deinem Verein ändert. Jetzt rechnet er mit neutraler Fanstimmung und Form. | ✅ behoben |
| CN4 | **Verlegung auf Montag:** Montag abends vor einem Donnerstag wären keine 72 Stunden. Montage sind jetzt keine Kandidaten mehr. | ✅ behoben |
| CN5 | **Leeres rotes Etikett im Kader** für nicht gemeldete Spieler vor einem Europapokalspiel. `sperrText` nennt jetzt „nicht gemeldet (Europapokal)“ und Europapokal-Sperren. | ✅ behoben |
| CN6 | **Text nach der Nachmeldung** sprach von einer Nachmeldung in der Vergangenheit. Neue Phase „ko“ mit eigenem Text. | ✅ behoben |
| CN7 | **Torhüterregel:** Mit nur einem Torhüter außerhalb von Liste B konnte keine Liste gültig werden. Jetzt kommen Torhüter von Liste B auf Liste A, und die Regel verlangt nur so viele Torhüter, wie der Kader hat. | ✅ behoben |
| CN8 | **Startkader und Liste A** (CM6). | ✅ behoben (Näherung) |
| CN9 | **`tests/finanzmodell.js`** rechnete die Zeile „nach dem Modell“ anders als das Spiel. Jetzt mit `kiHeimEinnahmen` und `sonstigeEinnahmen`. | ✅ behoben |
| CN10 | **Anzeige der Gegnerstärke** zeigte den Block mit 0,93 neben deiner ungeteilten Kaderstärke. Jetzt beide auf derselben Skala. | ✅ behoben |

---

## CO. Korrekturen zu Lauf 8 (22. November 2026, popolupo, ohne Testlauf)

| # | Befund | Status |
|---|---|---|
| CO1 | **T8.2, Donnerstag → Samstag:** In einer Pokalwoche (Europapokal am Donnerstag, Pokal am Dienstag) passt kein Ligaspiel mit drei Tagen Abstand zu beiden. Wie beim DFB spielen solche Vereine den Pokal jetzt einen Tag später, ihre Gegner mit ihnen. In Runde 1 (Samstag) heißt das Sonntag, nach der Qualifikation zur Conference League am Donnerstag. `S.cup.spaet[Runde]` hält die Vereine fest. Die Runde wird erst nach dem zweiten Tag in `S.cup.hist` eingetragen, bis dahin liegt der erste Tag in `S.cup.teil`. | ✅ behoben |
| CO2 | **Eingriff in den Pokal (K13):** `termineAm`, `meinSpiel`, `spielendeAm`, `kalTermin` und das Eintragen der Runde kennen jetzt zwei Tage. Das Finale und alte Spielstände ohne `S.cup.spaet` spielen wie bisher an einem Tag. | ⚠️ bitte im Browser-Test ansehen |
| CO3 | **T8.1, T8.3:** nur Tests. `tests/finanzen.js` ohne Entlassung, `tests/training.js` Nr. 4 ohne Europapokal (die englischen Wochen eines Europapokal-Vereins verschieben Kondition und Ausfälle). | ✅ |

---

## CP. Nachtrag zu K23c: echte Größenordnungen (22. November 2026, popolupo, ohne Testlauf)

Ausführlich in K23 §5.6b. Gebaut ohne die Messung aus K23 §5.6a, mit einer eigenen Modellrechnung der Welt (Perl, außerhalb des Repos).

| # | Befund | Status |
|---|---|---|
| CP1 | **Alle Geldwerte auf einmal:** Gehälter, Marktwerte, TV (Säulenmodell), Werbung, Sonstiges, neuer Posten Verwaltung, Startkonto, Kreditrahmen, Gehaltsrahmen, Finanzlage beim Vereinswert, Budgets der Auslandsvereine, Europapokal (Faktor 1), Tribüne. Nach der Modellrechnung stehen die Ligen im Schnitt wie vorher (1. Liga etwa +11 Mio., 2. Liga 0, 3. Liga −1 Mio. je Verein und Saison), nur in echter Größe. | ⚠️ bitte mit `tests/finanzmodell.js` (zwei Saisons) nachmessen |
| CP2 | **Gleichschritt (K36, `tests/lizenz.js` 5a):** Die TV-Gelder hängen vom Ansehen ab. Damit beide Läufe gleich rechnen, werden sie zu Saisonbeginn festgelegt (`tvSaison` in `newSeason` und `buildWorld`), nicht beim ersten Gebrauch. Neu berechnet wird nur, wenn sich eine Liga geändert hat. | ✅ so gebaut |
| CP3 | **Wer kauft noch?** Der Gehaltsrahmen (75 %) sperrt nach der Modellrechnung anfangs nur Leverkusen und die kleinsten Drittligisten. Leverkusen hat den zweitteuersten Kader, liegt ohne Champions League im Minus und muss erst Gehalt abbauen. | ⚠️ im Testlauf ansehen: Zahl der Käufe je Fenster gegen Lauf 5 |
| CP4 | **Wirkung auf Transfers:** Gute Spieler werden viel teurer (Stärke 85: 52 statt 22 Mio.), schwache viel billiger (Stärke 60: 0,35 statt 1,8 Mio.). Drittligisten haben im Verhältnis zu den Preisen mehr Geld als vorher, der Gehaltsrahmen bremst sie. Jugendverkäufe bringen weniger. | ⚠️ im Testlauf ansehen |
| CP5 | **Alte Spielstände:** Gehälter einmal auf die neue Kurve umgerechnet (`k23cUmstellen` beim Laden, Import und Live-Update, Merker `S.k23c`). Kontostände bleiben, die TV-Wertung startet aus Liga und Ansehen. | ✅ |
| CP6 | **Tests angepasst:** `tests/werbung.js` Nr. 1 (drei Flächen zusammen 63 % des Grundbetrags), `tests/finanzen.js` Nr. 11 (mit Verwaltung) und neu Nr. 14 bis 18, `tests/transfers.js` (reich ab `finanzlage.reichAb`), `tests/europapokal.js` Nr. 6 (Startgeld mit dem Faktor aus den Regeln), `tests/finanzmodell.js` (Werbung und Verwaltung wie im Spiel). | ✅ ungetestet |
| CP7 | **Noch nicht umgestellt:** feste Beträge der Karten, Kampagnen (K25), Fanartikel, Logen, Stab, übrige Bauten. Fanartikel der Computer-Vereine fehlen ganz. | offen, nach dem Testlauf |

---

## CQ. Nachtrag zu U12e: Zielgespräch (22. November 2026, popolupo, ohne Testlauf)

Ausführlich in K28 §5.8. Zweig `mitarbeit/popolupo-u12e-zielgespraech`, auf K23c.

| # | Befund | Status |
|---|---|---|
| CQ1 | **Zeitpunkt:** `zielgespraechStart` hängt am Ende von `setTarget` (Saisonstart, Jobwechsel, neues Spiel). Offen, solange die Zahl deiner gespielten Ligaspiele gleich der beim Setzen ist. Ein Jobwechsel mitten in der Saison öffnet ein neues Gespräch beim neuen Verein. | ✅ |
| CQ2 | **Gleichschritt (K36):** Gewürfelt wird nur beim Tiefstapeln (Strom `zielgespraech`), also nur nach deinem Klick. Ohne Eingriff bleibt alles wie vorher, auch das Transferbudget (Faktor 1). | ✅ |
| CQ3 | **Transferbudget weich:** `zgUeberBudget` steht in `offer` direkt vor der Zahlung der Ablöse. Käufe über die Automatik (Computer-Regeln) laufen nicht durch `offer` und kosten nichts. Vorher konnte man das ganze Konto ausgeben, das geht weiter, nur mit Vertrauen. | ⚠️ im Spiel ansehen, ob die Meldung zu oft kommt (das Budget ist das Konto über 10 % der erwarteten Einnahmen) |
| CQ4 | **Ruf:** `rufSaison` rechnet „übertroffen“ nach dem Tiefstapeln vom Vorschlag aus, „deutlich verfehlt“ weiter vom verhandelten Ziel. Ein hochgepokertes, erreichtes Ziel bringt den Zuschlag dazu. Alte Spielstände ohne `S.zg`: alles wie bisher. | ✅ |
| CQ5 | **Vorbereitungsliste (K12b):** Der Punkt „Saisonziel“ heißt jetzt „Saisonziel und Zielgespräch“. Er bleibt ohne Entscheidung „Standard“ (nicht „offen“), damit die Erinnerung vor „Tag beenden“ nicht öfter kommt als bisher. | ✅ |

---

## CR. Nachtrag zum Karriereende nach K32 §5.1 (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k32-karriereende`, auf U12e. Ausführlich in K32 §5.1 (Umsetzung) und §12 Nr. 27.

| # | Befund | Status |
|---|---|---|
| CR1 | **Formel statt Pauschale:** Grundwert nach Alter (32: 10 %, 34: 25 %, 36: 50 %, 38: 90 %, linear dazwischen, ab 39 sicher), Torhüter zwei Jahre später, ×1,5 zu schwach für die Liga, ×0,7 Stammspieler, ×1,5 Kreuzbandriss in zwölf Monaten, ×0,8 Vorbildprofi. | ✅ |
| CR2 | **Zufall:** vorher im Strom des Saisonwechsels, jetzt eigener Strom je Spieler und Saison. Dadurch verschiebt sich der übrige Zufall des Saisonwechsels einmal gegenüber früheren Läufen (andere Anzahl Würfe). Vergleiche mit alten Läufen gleichen Seeds stimmen ab dem ersten Saisonwechsel nicht mehr. | ⚠️ bekannt |
| CR3 | **Gleichgewicht (K32 §5.3, K03 §10):** Mit 32 und 33 hören jetzt einige auf, mit 35 bis 37 weniger als vorher. Die Ligen könnten über zehn Saisons etwas jünger und anfangs etwas schwächer werden. | ⚠️ `tests/welt.js` über zehn Saisons ansehen |
| CR4 | **Auslandspool:** gleiche Chance ohne Niveau, im Strom des Pools. Der Pool verliert ab 32 etwas mehr Spieler, seine eigenen Regeln bleiben. | ⚠️ Größe des Pools über zehn Saisons (K32 §10: ±15 %) |

---

## CS. Prüfung von K23c ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat den Commit cfe0f41 gelesen (nichts ausgeführt). Die Korrekturen liegen auf dem Zweig `mitarbeit/popolupo-k32-karriereende` (der neuesten Spitze), nicht auf dem K23c-Zweig.

| # | Befund | Status |
|---|---|---|
| CS1 | **`tests/schwierigkeit.js` Nr. 1** rechnete den Kreditrahmen noch mit der alten Formel (`jeAnsehen` fehlt seit K23c, Soll NaN). Jetzt mit der Formel aus den Regeln. | ✅ behoben |
| CS2 | **Werbung ungerundet:** `sponsorBasis` gab Kommazahlen zurück, dadurch wurden die Kontostände der Computer-Vereine krumm und `tests/finanzen.js` Nr. 11 wäre fast immer an der letzten Binärstelle gescheitert. `sponsorBasis` rundet jetzt auf ganze Euro. | ✅ behoben |
| CS3 | **Fünfjahreswertung in der Regionalliga:** Vereine in der Regionalliga bekamen keine Saison eingetragen, ihre alten Saisons rückten nicht nach. Jetzt zählt eine Saison dort mit 0 Punkten. | ✅ behoben |
| CS4 | **Alte Spielstände:** Vorgemerkte Wechsel (`p.wech.sal`) und deine Werbeverträge blieben auf der alten Größe, während Gehälter und Verwaltung neu rechnen (grob −8 Mio. € je Saison für einen Erstligisten). Jetzt rechnet `k23cUmstellen` beides mit um (Verträge: mal neuer durch alten Grundbetrag der Fläche, alte Werte in `RF.sponsorAlt`). `tests/finanzen.js` Nr. 17 prüft es mit. | ✅ behoben |
| CS5 | **Nicht geprüft werden konnte:** `tests/transfers.js` Nr. 4, 5 und 9 erkennen „kein Interesse“ am Text. Eine Absage wegen des Gehaltsrahmens würde dort als Erfolg zählen. Nach Schätzung bleibt genug Spielraum. | ⚠️ im Lauf ansehen |
| CS6 | Ohne Befund: Laufzeitfehler, alte Schlüssel im übrigen Code, Gleichschritt (TV hängt nur an Ansehen, Liga und Wertung, alle vor `tvSaison` gesetzt), Rangfolge der Wertung, Kommentare mitten in der Zeile, die neuen Tests 14 bis 16 und 18 (18 nur grob). | ✅ |

---

## CT. Nachtrag zu K26b: Computer-Vereine bauen (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k26b-computer-bauen`, auf dem Karriereende. Ausführlich in K26 §5.2.

| # | Befund | Status |
|---|---|---|
| CT1 | **Zeitpunkt:** `kiBauenSaison` läuft in `newSeason` nach `tvSaison` und `finanzenSaisonstart`, also mit den Ligen und TV-Geldern der neuen Saison. Ohne Zufall. | ✅ |
| CT2 | **Nachfrage:** `zuschauerErwartung` hat einen neuen fünften Parameter `frei` (ohne Deckel durch die Plätze). Alle bisherigen Aufrufe bleiben gleich. | ✅ |
| CT3 | **Geld:** Tribüne 12 Mio. € (K23c), Anlagen nach `anlageKosten`. Gebaut wird nur mit der Reserve aus K23d, Anlagen mit dreifacher Reserve. Das Transferbudget der Computer-Vereine (Anteil des Kontos zum Fensterbeginn, K31) sinkt dadurch im Sommer nach einem Bau. | ⚠️ im Testlauf ansehen: Bauten je Saison, Kontostände, Käufe im Sommer |
| CT4 | **K36 „Kein Nachteil“:** Nur der Computer-Lauf baut. Ab der zweiten Saison kann er dadurch etwas besser dastehen (Trainingsgelände). Bisher war die Grenze 2 Punkte im Schnitt. | ⚠️ `tests/lizenz.js` Nr. 5 ansehen |
| CT5 | **Instandhaltung** zahlen Computer-Vereine noch nicht, ihre Bausumme wird aber gezählt. | offen |

---

## CU. Nachtrag zu K23f: Kartenbeträge nach Liga (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k23f-karten-nach-liga`, auf K26b. Erledigt CP7 zum Teil (Karten), K30 §3.2.

| # | Befund | Status |
|---|---|---|
| CU1 | **Beträge:** Die Werte in `daten/karten.js` gelten für die 3. Liga, mal 2 in der 2. und mal 4 in der 1. Liga, auf 1.000 € gerundet. Auch der schlechte Ausgang (Einspruch bei der Steuerprüfung). Ein Ausgang mit 0 € bucht nichts mehr (vorher eine Buchung über 0 €). | ✅ |
| CU2 | **Texte:** Platzhalter `{geld:Grundwert}`, ersetzt in `kartenText` (auch im Ausgang). Das Prüfskript in `tests/karten.js` erkennt ihn nicht als unbekannten Platzhalter, weil es nur `{wort}` sucht. | ✅ |
| CU3 | **Tests angepasst:** `tests/karten.js` (Teamausflug), `tests/finanzen.js` (Mäzen), `tests/spielwelt-karten.js` (Abschiedsspiel) rechnen mit `kartenGeld`. Der Testverein spielt in der 1. Liga, die Beträge sind dort viermal so hoch. | ✅ ungetestet |
| CU4 | **Noch offen aus CP7:** Kampagnen (haben schon einen Ligafaktor, K25a), Fanartikel und Logen, Fanartikel der Computer-Vereine. | offen |

---

## CV. Nachtrag zu K27b: Dauerkarten (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k27b-dauerkarten`, auf K23f. Ausführlich in K27 §5.2 (Umsetzung).

| # | Befund | Status |
|---|---|---|
| CV1 | **Einnahmen:** `heimspielEinnahmen` bucht in der Liga „Dauerkarten“ (alle Inhaber, Preis × (1 − Rabatt)) und „Zuschauer“ nur für die übrige Nachfrage. Die gezählten Zuschauer sind mindestens die Zahl der Dauerkarten. Bei vollem Stadion und 20 % Rabatt sinken die Spieltagseinnahmen gegenüber vorher um etwa 9 bis 12 %. | ⚠️ im Testlauf ansehen, ob die Prognose und das Nebenziel Finanzen damit kippen |
| CV2 | **Gleichschritt:** In der Automatik gilt der Standardrabatt, der Baustein der Fanstimmung bekommt +0. Der Würfel der Zuschauer bleibt (ein Wurf je Heimspiel wie vorher). Nur das Geld deines Vereins ändert sich, und das trennt die Läufe ohnehin. | ✅ |
| CV3 | **Computer-Vereine** haben keine Dauerkarten. Ihre Einnahmen sind ohnehin der Erwartungswert ohne Würfel (K23b). | bewusst |
| CV4 | **Alte Spielstände:** ohne `S.dk` verkauft der Verein beim nächsten Ligaheimspiel, auch mitten in der Saison. | ✅ |

---

## CW. Nachtrag zu K20b: Preise am Deadline Day (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k20b-deadline-preise`, auf K27b. Erledigt den offenen Punkt aus K20 §4.3.

| # | Befund | Status |
|---|---|---|
| CW1 | **Forderung:** `deadlinePreis` steckt in `forderungDu`, also nur in Forderungen deutscher Computer-Vereine an dich. Fest je Spieler und Tag (Strom `deadlinePreis`), darum zeigt jede Ansicht am selben Tag denselben Preis. Laufende Verhandlungen behalten ihre niedrigere Forderung (`Math.min` mit `v.f`). | ✅ |
| CW2 | **Angebote an dich:** Die Chance je Markttag für Spieler auf deiner Transferliste ist in den letzten drei Tagen 1,5-mal so hoch. Gleich viele Würfe wie vorher, nur die Schwelle ändert sich. | ✅ |
| CW3 | **Gleichschritt:** Die Regeln der Computer-Vereine (`kiPreis`, `kiZahlt`, `kiSternPreis`) und die Automatik rechnen ohne Schwankung. | ✅ |
| CW4 | **Noch nicht:** Computer-Vereine untereinander mit Schwankung, Bieterwettstreit beim Kauf (K20 §4.2). | offen |

---

## CX. Prüfung von U12e, Karriereende und K26b ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat a764c13, d7b48e2 und e3322cf gelesen (nichts ausgeführt). Korrekturen auf der neuesten Spitze `mitarbeit/popolupo-k20b-deadline-preise`.

| # | Befund | Status |
|---|---|---|
| CX1 | **`tests/karriereende.js` Nr. 5:** `sommerpause` setzt nur die Phase, die neue Saison beginnt erst mit `weiter`. Der Test maß deshalb vor dem Altern. Jetzt zwei Saisons im Simulator, gemessen zum Start der zweiten. | ✅ behoben |
| CX2 | **Ruf nach dem Hochpokern** war kleiner als nach dem Annehmen („übertroffen“ zählte vom höheren Ziel, −3 je Platz, der Zuschlag gab nur +2 zurück). Jetzt zählt „übertroffen“ nach jeder Verhandlung vom Vorschlag aus, der Zuschlag kommt dazu. `tests/vorstand.js` Nr. 13 prüft den neuen Wert. | ✅ behoben |
| CX3 | **Grenzen des Ziels:** In der 2. und 3. Liga ließ sich auf Platz 1 hochpokern, `setTarget` erlaubt dort höchstens Platz 2. Jetzt dieselbe Grenze. | ✅ behoben |
| CX4 | **Schritte an der Grenze:** Ein Schritt um zwei, der nur einen Platz verschiebt, zeigte doppeltes Budget und würfelte mit der Chance für zwei Plätze. Jetzt zählen die tatsächlich verschobenen Plätze, doppelte Knöpfe fallen weg. | ✅ behoben |
| CX5 | **Budget in der Automatik:** Mit Lizenz 1 führt der Verein die Transfers, sein Budget (`kiBudget`) kannte den Faktor aus dem Gespräch nicht. Jetzt schon. Ohne Verhandlung ist der Faktor 1, der Gleichschritt bleibt. | ✅ behoben |
| CX6 | **Kreuzband bei Vereinslosen:** Ein entlassener Spieler mit Kreuzbandriss behielt `p.vl` für immer und bekam jede Saison ×1,5. Jetzt zählt ein laufender Riss nur mit `p.inj > 0`. | ✅ behoben |
| CX7 | Ohne Befund: Laufzeitfehler, Regelpfade, alte Spielstände, Fenster des Gesprächs, Formel des Karriereendes, Bauen der Computer-Vereine (K26b), Zufall und Gleichschritt, Kommentare mitten in der Zeile. | ✅ |

---

## CY. Nachtrag zu K26c: Fanshop und Instandhaltung der Computer-Vereine (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k26c-fanshop-instandhaltung`, auf K20b mit den Korrekturen CX. Erledigt CT5 und einen Teil von CU4.

| # | Befund | Status |
|---|---|---|
| CY1 | **Fanshop:** `kiBauen` kennt neben den Anlagen den Eintrag `shop` (Stufe `t.shop`, Kosten `RB.fanshop.kosten`). Die Einnahmen daraus rechnet `kiHeimEinnahmen` schon seit K23b (Zuschauer × Fanartikel je Stufe). Ein Fanshop der Stufe 1 bringt einem Erstligisten etwa 1 Mio. € je Saison und kostet 1,5 Mio. €. | ✅ |
| CY2 | **Instandhaltung:** `kiFinanzenSpiel` zieht je Ligaspiel 1 % der Bausumme je Saison anteilig ab, wie bei dir monatlich. Gezählt werden nur Bauten ab K26b. | ✅ |
| CY3 | **Wirkung auf die Salden (K23 §5.6b):** Die Computer-Vereine gewinnen mit dem Fanshop etwas dazu, die Modellrechnung ohne Fanartikel unterschätzt das. Im Testlauf mit `tests/finanzmodell.js` ansehen. | ⚠️ |
| CY4 | **`tests/stadion.js` Nr. 9** prüft jetzt den Fanshop als erste Anlage, neu Nr. 10 die Instandhaltung. | ✅ ungetestet |

---

## CZ. Prüfung von K23f, K27b, K20b und K26c ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 5559cf4, 183ed6e, ba38849 und 32b75fc gelesen (nichts ausgeführt). Korrekturen auf der neuesten Spitze `mitarbeit/popolupo-k26c-fanshop-instandhaltung`.

| # | Befund | Status |
|---|---|---|
| CZ1 | **`tests/fans.js` (K27b):** Der Deckel von 90 % war mit Fanstimmung 100 und 30 % Rabatt nicht erreichbar (0,65). Jetzt prüft der Test ihn mit 100 % Rabatt (Rechnung 1,0, gedeckelt 0,9). | ✅ behoben |
| CZ2 | **Ausnutzbar:** Die Inhaber zahlten den Ticketpreis des Tages. Nach dem Verkauf den Preis auf 150 € setzen brachte für die Dauerkarten fast das Doppelte eines ausverkauften Stadions, ohne dass sie wegbleiben. Jetzt gilt der Preis vom Verkauf (`S.dk.p`), höchstens der heutige. Der Test setzt den Preis danach hoch und erwartet dieselbe Buchung. | ✅ behoben |
| CZ3 | **Rabatt nach dem Verkauf:** Wurde danach die Automatik eingeschaltet, rechnete die Fanstimmung mit dem Standardrabatt statt dem verkauften. Jetzt gilt nach dem Verkauf immer der verkaufte Rabatt. | ✅ behoben |
| CZ4 | **Anzeige:** Der Betrag je Heimspiel zählte während eines Tribünenbaus zu viele Plätze. Jetzt wie die Buchung höchstens die Plätze. | ✅ behoben |
| CZ5 | Ohne Befund: K23f (Rundung, alle Textwege mit Platzhalter, Tests), K20b (Grenzen, verschachtelter Strom, Gleichschritt, kein anderer Test an einem Deadline-Tag), K26c (Fanshop-Stufen und Kostenliste, Instandhaltung, Tests 9 und 10), Laufzeit, Kommentare mitten in der Zeile. | ✅ |

---

## DB. Nachtrag zu U12f: Zwischenbilanz im Winter (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-u12f-zwischenbilanz`, auf K20c. Ausführlich in K28 §5.9.

| # | Befund | Status |
|---|---|---|
| DB1 | **Zeitpunkt:** `zwischenbilanzWoche` läuft montags nach `vorstandWoche`, ab der Hälfte der eigenen Ligaspiele, einmal je Saison und Verein (`S.zb`). Ein Jobwechsel nach der Hälfte bringt beim neuen Verein sofort eine Bilanz. | ✅ |
| DB2 | **Zusammenspiel mit dem Zielgespräch (U12e):** Anheben verschiebt den Vorschlag mit (der Ruf rechnet vom neuen Ziel), ein zugesagter Antrag erhöht `stufe` wie Tiefstapeln (Budget −15 %, „übertroffen“ vom alten Vorschlag). Ohne Zielgespräch in der Saison (alter Spielstand) ändert sich nur das Ziel. | ✅ |
| DB3 | **Gleichschritt:** Die Bilanz liegt nach den 150 Tagen des Tests, würfelt nur beim Antrag und ändert nur Ziel und Vertrauen deines Vereins. | ✅ |
| DB4 | **Kommentar-Wächter:** Ein Kommentar mit `);` am Zeilenende wurde als verschluckter Code gemeldet (Fehlalarm), umformuliert. | ✅ |

---

## DC. Nachtrag zu K29b: Medienpolitik und Wirkung des Medienklimas (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k29b-medienpolitik`, auf U12f. Ausführlich in K29 (Umsetzung K29b).

| # | Befund | Status |
|---|---|---|
| DC1 | **Medienklima wirkt:** Bisher wurde es nur angezeigt (K29 §12 Nr. 13). Jetzt verändert es die Schwellen für Gerüchte über deinen Verein in `geruechteWoche`, gleich viele Würfe. Pressekonferenzen, die das Klima bewegen, haben damit erstmals eine Folge über die Anzeige hinaus. | ✅ |
| DC2 | **Ältere Tests:** Mit Klima 50 und „zurückhaltend“ sind alle Faktoren 1. Bewegen Pressekonferenzen im Test das Klima, ändert sich die Zahl der Gerüchte über dich leicht. | ⚠️ `tests/geruechte.js` ansehen |
| DC3 | **Gleichschritt:** Automatik heißt „zurückhaltend“, die Gerüchteküche ist im Test 5a ohnehin aus. | ✅ |

---

## DD. Prüfung von K20c und U12f ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat bf2de5e und 2c36bd0 gelesen (nichts ausgeführt). Korrekturen auf der neuesten Spitze `mitarbeit/popolupo-k29b-medienpolitik`.

| # | Befund | Status |
|---|---|---|
| DD1 | **Mitbieter kam fast nie:** Sein Gebot war durch seinen Vereinswert gedeckelt (höchstens etwa 1,32 × Marktwert), deine Ablöse für Stamm- und Schlüsselspieler liegt aber bei 1,5 bis 1,8 × Marktwert. Der Test K20c wäre gescheitert. Jetzt gedeckelt durch 1,8 × Marktwert und 80 % seines Kontos. Der Test nimmt einen Spieler von der Transferliste. | ✅ behoben |
| DD2 | **Mitgehen blockiert:** Vor dem Gegenangebot liefen Pause und die Prüfung der Beziehung, bei schlechter Beziehung konntest du nicht mitgehen. Jetzt zählt das Gegenangebot zuerst. | ✅ behoben |
| DD3 | **Jobwechsel in der Frist:** Führst du danach den Mitbieter oder den Verkäufer, lief der Wechsel trotzdem. Jetzt nicht mehr. | ✅ behoben |
| DD4 | **Grenzen der Computer-Vereine:** Mitbieter jetzt nur bis 30 Ansehen unter dem Verkäufer und für Spieler bis 32, der Verkäufer behält seine Mindestgröße. Budget und Zahl der Käufe je Fenster des Mitbieters zählen noch nicht mit. | ✅ behoben, Budget offen |
| DD5 | **Gebot kurz vor Fensterschluss:** wirkte nicht (der Wechsel braucht ein offenes Fenster). Jetzt gibt es dann keinen Mitbieter. | ✅ behoben |
| DD6 | **`tests/vorstand.js` Nr. 14:** Die Prüfung „einmal je Saison“ lief vor der Hälfte der Spiele und prüfte nichts. Jetzt nach der Hälfte. | ✅ behoben |
| DD7 | **Alter Spielstand ohne Zielgespräch:** Ein zugesagter Antrag in der Zwischenbilanz senkte nur das Ziel. Jetzt legt er das Zielgespräch wie nach dem Tiefstapeln an (Budget, Ruf). | ✅ behoben |
| DD8 | Ohne Befund: Laufzeit, Ablauf nach dem Mitgehen, Tagesreihenfolge, Gleichschritt, Logik der Zwischenbilanz, Kommentare. | ✅ |

---

## DE. Nachtrag zu K23g: Lizenzprüfung der Computer-Vereine (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k23g-lizenz-computer`, auf K29b. Ausführlich in K23 §5.5g.

| # | Befund | Status |
|---|---|---|
| DE1 | **Ablauf:** `kiLizenzPruefen` hängt in `finanzenTag` an denselben Tagen wie deine Prüfung (1. März Auflagen, 31. Mai Sperre). Die Sperre (`kiTransferSperre`) greift in `kiMarkt` (Kauf, Leihe, Sternejagd), in `market` (Angebote für deine Spieler) und bei Mitbietern (K20c). | ✅ |
| DE2 | **Modell der Liquidität:** derselbe erwartete Saldo wie in `kiFinanzenSpiel`. Pokal, Europapokal und Transfers fehlen darin, große Vereine im Europapokal stehen dadurch schlechter da als in Wirklichkeit. Nach der Modellrechnung (K23 §5.6b) reicht ihr Konto trotzdem. | ⚠️ im Testlauf über mehrere Saisons ansehen, wie viele Sperren es gibt |
| DE3 | **K36 „Kein Nachteil“:** Dein Verein in der Automatik läuft durch deine Prüfung, derselbe Verein als Computer-Verein durch diese. Über mehrere Saisons kann das auseinanderlaufen. | ⚠️ `tests/lizenz.js` Nr. 5 |

---

## DF. Prüfung von K29b und K23g ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 8fe3f70 und ab898d3 gelesen (nichts ausgeführt). Korrekturen auf der neuesten Spitze `mitarbeit/popolupo-k23g-lizenz-computer`.

| # | Befund | Status |
|---|---|---|
| DF1 | **Medienklima in der Automatik:** Der Co-Trainer senkt es bei jeder Pressekonferenz um 2, nichts hob es wieder. Seit K29b kostet ein schlechtes Klima Gerüchte. Jetzt zieht auch „zurückhaltend“ (Standard und Automatik) das Klima je Woche um 0,5 zur Mitte, in beide Richtungen. | ✅ behoben |
| DF2 | **Lücke der Sperre:** Vom 31. Mai bis zum 1. Juli kamen noch Angebote gesperrter Vereine, ein angenommenes führte am 1. Juli zum Wechsel. Jetzt gilt die Sperre ab dem 31. Mai, und `verkaufAbschluss` lehnt Angebote gesperrter Vereine ab. | ✅ behoben |
| DF3 | **Andere Wege:** Ausstiegsklausel (`vertraege.js`) und Leihe an einen gesperrten Verein (`leihVereine`) gingen noch. Jetzt nicht mehr. Vereinslose zum Auffüllen bleiben bewusst erlaubt. Kaufoption aus einer Leihe und Vorverträge gelten wie bei dir weiter. | ✅ behoben, Rest bewusst |
| DF4 | Ohne Befund: Laufzeit, Grenzen und Rundung des Klimas, gleich viele Würfe, Modell der Liquidität, Zeitpunkte, Gleichschritt, beide Tests, Kommentare. | ✅ |

---

## DG. Nachtrag zu K25c: Dauerkarten-Aktion (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k25c-dauerkarten-aktion`, auf K23g mit den Korrekturen DF.

| # | Befund | Status |
|---|---|---|
| DG1 | **Kampagne:** neuer Eintrag in `REGELN.marketing.kampagnen` (Sommer, 100.000 € mal Ligafaktor). Die Karte im Marketing listet sie wie die übrigen. Nach dem Verkauf der Dauerkarten lehnt `kampagneStarten` sie ab. | ✅ |
| DG2 | **Wirkung:** `dkAnteil` addiert für deinen Verein 0,05 mal Abnutzung, wenn die Aktion in dieser Saison lief. Der Deckel von 90 % bleibt. | ✅ |
| DG3 | **Prüfskript für Tests (neu, außerhalb des Repos):** `testnamen.pl` prüft alle Tests: `F.name(...)` nur für function-Deklarationen, `ev('name')` nur für vorhandene Namen, `ev('name=…')` nicht für const. Über alle Tests 0 Funde. | ✅ |

---

## DH. Nachtrag zu K26d: Dach (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k26d-dach`, auf K25c. Ausführlich in K26 §5.3.

| # | Befund | Status |
|---|---|---|
| DH1 | **Engine:** `side` setzt `sd.dach` einmal je Spiel (nur für den Gastgeber), `teamWerte` multipliziert den Heimvorteil damit. Seiten, die anderswo gebaut werden, haben kein `dach` und rechnen mit 1. | ✅ |
| DH2 | **Schätzung der Auslastung:** ohne den konkreten Gegner (die Seite kennt ihn nicht), also etwas vorsichtig. Ohne Würfel. | ✅ |
| DH3 | **Gleichschritt:** Nur dein Verein kann bauen, die Automatik baut nicht. | ✅ |

---

## DI. Prüfung von K25c und K26d ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 8a94e04 und 0f01091 gelesen (nichts ausgeführt). Korrekturen auf der neuesten Spitze `mitarbeit/popolupo-k26d-dach`. K25c ohne Befund.

| # | Befund | Status |
|---|---|---|
| DI1 | **Dach ohne Ticketpreis:** Die Schätzung der Auslastung kam aus dem Modell der Computer-Vereine (Richtpreis). Bei doppeltem Preis bekam ein halb leeres Stadion den Bonus, bei Kampfpreisen ein ausverkauftes keinen. Jetzt mit deinem Preis (`preisFaktor`, dieselbe Formel wie `attendance`). `tests/stadion.js` Nr. 11 prüft beide Fälle. | ✅ behoben |
| DI2 | **Kommentar:** `dachFaktor` hatte einen ungenutzten Parameter für den Gegner. Entfernt, Kommentar richtig gestellt. | ✅ behoben |
| DI3 | **Älterer Fehler:** Die Preisvorschau (`zuschauerSpanne`) rechnete die 3. Liga mit dem Faktor der 2. Liga (0,82 statt 0,7) und zeigte etwa 17 % zu viele Zuschauer. Jetzt wie `attendance`. | ✅ behoben |
| DI4 | Ohne Befund: Bau des Dachs über die allgemeinen Abläufe, Computer-Vereine bauen es nicht, `zuschauerErwartung` aus `side` ohne Zufall und nur mit Dach, Gleichschritt, Tests, K25c. | ✅ |

---

## DJ. Nachtrag zu K29c: Exklusivinterview (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k29c-exklusivinterview`, auf K26d mit den Korrekturen DI. Ausführlich in K29 (Umsetzung K29c).

| # | Befund | Status |
|---|---|---|
| DJ1 | **Beziehungen je Medium** (`S.mb`) und Exklusivinterview mit Sperrfrist (`S.exkl`), ohne Zufall. Die Wirkung von Gerüchten über dich wird mit der Beziehung des berichtenden Mediums gewichtet (`medienWirkung`), gleich viele Würfe. | ✅ |
| DJ2 | **Stimmung mit Kommastellen:** −3 × 1,5 gibt −4,5. Das gab es schon durch die Streuung der Pressekonferenzen. | ✅ |
| DJ3 | **Gleichschritt:** nur nach deinem Klick, die Gerüchteküche ist im Test 5a aus. | ✅ |

---

## DK. Prüfung von K29c und Nachtrag zu K25d: Mitglieder (22. November 2026, popolupo, ohne Testlauf)

Zweig `mitarbeit/popolupo-k25d-mitglieder`, auf K29c. K25d ausführlich in K25 §5.5.

| # | Befund | Status |
|---|---|---|
| DK1 | **Prüfung K29c (Agent, nur lesend):** ohne Fehler. Drei Kleinigkeiten behoben: Die Wirkung der Beziehung auf ein Gerücht hat jetzt einen eigenen Test (`tests/geruechte.js` K29c), der Block `exklusiv` steht in `daten/regeln.js` unter seinem Kommentar und nicht mehr zwischen Kommentar und `medienpolitik`, die Anzeige nennt die verbleibenden Tage bis zum nächsten Interview. | ✅ |
| DK2 | **Mitglieder (K25d):** Stammdatum aus `daten/vereine.js` (56 Vereine, Quellen dort), Beiträge (60 € je Jahr) in den sonstigen Einnahmen aller Vereine, Grundbetrag je Liga gesenkt, so dass der Schnitt je Liga gleich bleibt. Mitglieder folgen beim Saisonwechsel den Fans, Mitgliederaktion +2 %. | ✅ |
| DK3 | **Verschiebung innerhalb der Ligen:** Mitgliederstarke Vereine bekommen mehr (Bayern etwa +19,5 Mio. € je Saison gegenüber K23c, nach 40 % Verwaltung etwa +11,7 Mio. €), mitgliederschwache weniger (Leipzig, Elversberg, Paderborn etwa −6 Mio. €). Das ändert die Salden aus K23 §5.6b je Verein, nicht im Schnitt. | ⚠️ `tests/finanzmodell.js` ansehen |
| DK4 | **`tests/finanzen.js` Nr. 11** rechnet die sonstigen Einnahmen jetzt mit `sonstigeEinnahmen` statt dem festen Wert, neu Nr. 20 für Mitglieder und Beiträge. | ✅ |

---

## DL. Prüfung von K25d ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 902200f gelesen (nichts ausgeführt). Korrekturen auf `mitarbeit/popolupo-k25d-mitglieder`.

| # | Befund | Status |
|---|---|---|
| DL1 | **Alte Spielstände:** Ohne `t.mitglieder` rechnete das Spiel mit 30 % der Fans, in der 1. Liga liegen die echten Zahlen aber beim 2,5-Fachen der Fans (sonstige Einnahmen etwa 132.000 statt 300.000 € je Ligaspiel). Jetzt rechnet `mitgliederUmstellen` beim Laden einmal aus den Stammdaten um, im Verhältnis der heutigen zu den Start-Fans. | ✅ behoben |
| DL2 | **Sprung bei kleinen Vereinen:** Großaspach, Havelse und die Zweiten haben weniger Fans als die Mindestzahl, die Mitglieder wären beim ersten Saisonwechsel um 50 % gesprungen. Jetzt folgen die Mitglieder dem Wachstumsfaktor der Fans ohne deren Grenzen. | ✅ behoben |
| DL3 | **Mitgliederaktion wiederholbar:** alle vier Wochen, mit dauerhafter Wirkung. Jetzt einmal je Saison (`einmal` in den Kampagnen). | ✅ behoben |
| DL4 | **Doku:** Bayern bekommt gegenüber K23c etwa +19,5 Mio. € (nicht +15), das Minimum der 2. Liga ist Greuther Fürth (nicht Elversberg). | ✅ behoben |
| DL5 | Ohne Befund: Werte der Tests von Hand nachgerechnet, `S.fx` bei jedem Aufruf vorhanden, Zweite mit 0 Mitgliedern, Zeile in `saison.js`, `vereine.js` (56 Vereine, Zeilenenden), alle Nutzer von `sonstigeEinnahmen`, Gleichschritt, Kommentare. | ✅ |

---

## DM. Prüfung von K29d ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat dc13074 gelesen (nichts ausgeführt). Kein blockierender Fehler. Die Korrekturen liegen auf `mitarbeit/popolupo-u12g-trainervertrag`, mit U12g zusammen.

| # | Befund | Status |
|---|---|---|
| DM1 | **Ausraster ohne Medium:** Bruch (Vorstand −3) und Kult (Fans +6) gingen am Faktor der Beziehung vorbei, obwohl die Doku „jede Antwort“ sagt. Jetzt auch über das fragende Medium. Kein zusätzlicher Wurf. | ✅ behoben |
| DM2 | **Reihenfolge:** Der Faktor wurde je Antwort neu gelesen, nachdem frühere Antworten derselben Pressekonferenz die Beziehung schon geändert hatten. Jetzt steht der Faktor je Frage vor den Antworten fest. | ✅ behoben |
| DM3 | **Exklusivinterview ohne Rundung:** Ganze Zahlen auf jetzt gebrochene Beziehungen, ohne `fanZahl`. Jetzt über `medienBezAendern`, mit Rundung und Grenzen. | ✅ behoben |
| DM4 | Die zusätzliche Frage stand als 1 im Code, jetzt `klimaFragen.bohrenPlus`. | ✅ behoben |
| DM5 | **Doku:** „Noch nicht“ von K29c ist veraltet. Die Beziehung steigt auch bei Kritik und Provokation (Klima +1), mit Abnutzung weniger. Im Changelog sind es die Fälle 4, 5 und 6. | ✅ behoben |
| DM6 | Ohne Befund: gleiche Wahl bei Klima 50 auch an den Grenzen (R() liefert k/2^32, ×9 exakt), Anteile 0,6 und 1/7, Würfe nur im Strom `presse`, Gleichschritt (Co-Trainer sofort, `S.mb` bleibt leer), Zuordnung Antwort zu Frage, Deckel nach dem Faktor, Rundung und −0 beim Verblassen, alle Testwerte von Hand. | ✅ |

---

## DN. Prüfung von U12g ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 3286ff9 gelesen (nichts ausgeführt). **Ein blockierender Fehler.** Die Korrekturen liegen auf `mitarbeit/popolupo-u12h-ruf-wirkt`. Die Zweige `u12g` und `k29e` laden für sich allein nicht, getestet werden soll die Spitze.

| # | Befund | Status |
|---|---|---|
| DN1 | **`abfindung` doppelt:** In `aktionen.js` gibt es `const abfindung` für Spieler, U12g legte `function abfindung` dazu. Der Browser meldet einen SyntaxError und lädt `aktionen.js` nicht, die Node-Tests scheitern beim Laden. Jetzt `trainerAbfindung`. | ✅ behoben |
| DN2 | **`vertragEnde` doppelt:** Die Trainerfassung überschrieb still die Spielerfassung aus `vertraege.js`. Jeder Verkauf hätte eine Trainerabfindung gebucht, und Prämien wie Klauseln wären am Spieler geblieben. Jetzt `trainerVertragEnde`. | ✅ behoben |
| DN3 | **`vertragText` doppelt:** Das Spielerfenster hätte deinen Trainervertrag gezeigt. Jetzt `trainerVertragText`. | ✅ behoben |
| DN4 | Die Anzeige legte den Vertrag beim Zeichnen an. Jetzt liest sie nur, alte Spielstände bekommen den Vertrag beim Laden (`vertragUmstellen`). | ✅ behoben |
| DN5 | Der Jobwechsel in `tests/sim.js` nahm weder Station noch Vertrag mit. Jetzt wie `takeJob` (Station, Vertrag, Glaubwürdigkeit). | ✅ behoben |
| DN6 | „verdient“ zeigte die laufende Saison erst am Saisonende. Jetzt anteilig bis heute, nur in der Anzeige. | ✅ behoben |
| DN7 | Ein Kommentar stand an der falschen Stelle. | ✅ behoben |
| DN8 | Ohne Befund: Ablauf bei Spielbeginn, Jobwechsel in der Saison und nach dem Saisonende, Entlassung in der Saison und am Saisonende, Rücktritt, Verlängerung, Ligaklausel, keine doppelte oder verlorene Buchung, keine anderen Wege aus dem Job, Test Nr. 15 von Hand nachgerechnet, Spaltenzahlen, Zahlen in der Doku. | ✅ |

**Neue Prüfung vor jedem Commit:** `perl C:\Users\siegemund.gerry\projekte\flutlicht-tools\dubletten.pl flutlicht-manager` meldet Namen, die auf oberster Ebene in zwei Dateien deklariert sind. Alle Skripte teilen sich einen Namensraum. Für den Kommentar-Wächter (`tests/code.js`) wäre dieselbe Prüfung nützlich.

---

## DO. Prüfung von K29e und U12h ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 69be27f und 569fb0d gelesen (nichts ausgeführt, nur `dubletten.pl` und `codewaechter.pl`, beide ohne Befund). Kein blockierender Fehler. Korrekturen auf `mitarbeit/popolupo-k20d-spieler-nein`.

| # | Befund | Status |
|---|---|---|
| DO1 | **Strafe für eine offene Stichelei zu oft:** Sie traf auch, wenn du die Stichelei (immer Frage 1) schon beantwortet und dann den Co-Trainer geschickt hattest, nach einer Entlassung (dann die Mannschaft des alten Vereins) und bei einer Pressekonferenz aus der alten Saison. Jetzt nur ohne Antwort, nicht nach einer Entlassung, nur in derselben Saison. | ✅ behoben |
| DO2 | **Gleichschritt nach einer Entlassung:** `tests/lizenz.js` 5a setzt nach einer Entlassung `fired` und `trust` zurück, aber nicht den Ruf. Seit U12h wirkt der Ruf in der Kabine, Lauf A wäre dann abgewichen. Der Test setzt jetzt auch `S.ruf` zurück. | ✅ behoben |
| DO3 | **Test Nr. 16 zu schwach:** Mit Ruf +50 lag die Kabine bei der Obergrenze 95, jeder Faktor ab 0,47 hätte bestanden. Jetzt Ruf +20 (erwartet 81,6). | ✅ behoben |
| DO4 | Hinweis: In allen `saisons()`-Läufen ohne Lernstufen geht der Co-Trainer am Tag danach. Der Sim-Verein verliert vor Topspielen mit stichelnden Trainern also 1 oder 2 Stimmung. Kein Test mit festen Erwartungen bricht. | zur Kenntnis |
| DO5 | Ohne Befund: Würfe nur im Strom `presse`, nichts für Diplomaten und Floskelkönige, keine Abstürze (Amateure, Ausland, ohne Trainer, alte offene Pressekonferenzen), Gleichschritt unter Automatik, Deckel, Platzhalter, Testwerte von Hand (Anteile, Sticheleien, 51/51, 48), alle Umbenennungen aus DN, `vertragUmstellen` auf allen drei Ladewegen, `gehaltLaufend`, Doku. | ✅ |

---

## DP. Prüfung von K34b, K32c und K20d ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat e4dcccf, 39d3e7c, 8454a66 und d66cdc7 gelesen (nichts ausgeführt, `dubletten.pl` und `codewaechter.pl` ohne Befund). Kein Fehler, ein mittlerer Befund. Korrekturen auf `mitarbeit/popolupo-u12j-jobangebot`.

| # | Befund | Status |
|---|---|---|
| DP1 | **K20d, Nein ohne feste Einigung:** Nach dem Nein des Spielers sank nur die Forderung. Dein nächstes Angebot lief noch einmal durch die Runde mit dem Verkäufer, dort konnte die schlechte Beziehung (unter der Gesprächsgrenze) ablehnen und eine Pause setzen, obwohl der Verkäufer schon Ja gesagt hatte. Jetzt steht die Einigung 14 Tage fest (`einig`, wie nach einem Ja). | ✅ behoben |
| DP2 | **K20d, Mitbieter fällt aus:** Kann der andere Verein nicht mehr kaufen (Geld, Kader, nicht aktiv), ging das Ja zu deinem Gebot verloren. Jetzt bleibt der Verkäufer dabei. | ✅ behoben |
| DP3 | **K34b, Hinweis unter den Rekorden:** Bei der 2. und 3. Liga stand noch „Rekorde seit Spielbeginn“. Jetzt „Startwerte sind die echten Rekorde der …“. | ✅ behoben |
| DP4 | **Serie ohne Niederlage (alt, seit U13):** Erreichte ein Verein mit einer neuen Serie seinen alten Rekord plus eins, galt sie als dieselbe Serie, und es kam keine Meldung. Jetzt merkt sich die Serie ihren Beginn. | ✅ behoben |
| DP5 | **K32c, Ex-Spieler häufen sich:** Computer-Vereine holen nur Co-Trainer, also blieben Ex-Spieler bis 68 in der Liste und zählten beim Auffüllen mit. Jetzt gehen sie nach fünf Saisons ohne Job und zählen beim Auffüllen nicht mit. | ✅ behoben |
| DP6 | **K20d, Kleinigkeiten:** Das Nein gilt nur für den Verein, den du beim Gebot geführt hast. Die Meldung beim Gebot nennt das mögliche Nein. Der Hinweis erscheint nicht bei alten Gegenangeboten ohne deine Ablöse. | ✅ behoben |
| DP7 | Ohne Befund: Startwerte für neue und alte Spielstände (gleich gut: der echte bleibt), echte Rekorde werden nie still verlängert, 0:7 als Startwert, kein Meldungsschwall, Ströme in K32c, Reihenfolge im Saisonwechsel, Meldung nur für eigene Ehemalige, Ausschluss neuer Trainer, alle Testwerte von Hand, Gleichschritt. | ✅ |

---

## DQ. Prüfung von U12i und U12j ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 86ef44d und a3b1902 gelesen (nichts ausgeführt, `dubletten.pl` und `codewaechter.pl` ohne Befund). Kein blockierender Fehler. Korrekturen auf `mitarbeit/popolupo-k29g-urteil`.

| # | Befund | Status |
|---|---|---|
| DQ1 | **Jobangebot ohne wirksame Grenze:** Ruf + 40 lag ab Ruf 55 immer bei mindestens 95, ein Drittligatrainer konnte also Bayern angeboten bekommen. Jetzt höchstens die Mitte der Jobangebote nach einer Entlassung (`mkJobs`) plus 10. | ✅ behoben |
| DQ2 | **„Einmal je Jahr“ nur je Verein:** Die Sperre hing am Schlüssel mit dem Verein, ein anderer Verein konnte in der nächsten Woche anrufen. Jetzt prüft der Auslöser alle Jobangebote der letzten 365 Tage. | ✅ behoben |
| DQ3 | **Offene Karten wanderten mit:** Nach einem Jobwechsel entschied der Co-Trainer offene Karten des alten Vereins für den neuen (Geld, Fans, Vertrauen, Verpflichtung). Jetzt entscheidet er sie am Anfang von `takeJob` noch für den alten Verein (`kartenJobwechsel`), für jeden Jobwechsel. | ✅ behoben |
| DQ4 | Kredite und Raten verschwinden beim Jobwechsel wie bisher (auch bei Rücktritt und Entlassung), Computer-Vereine führen keine Kredite. Jetzt in K28 §5.13 genannt. | dokumentiert |
| DQ5 | Die Ablöse für den Trainervertrag steht nicht in den Finanzen, nur in der Meldung (`takeJob` leert `S.fin`). | dokumentiert |
| DQ6 | **Präsidentenwahl ohne Relegation:** Auf- und Abstieg über die Relegation zählten nicht. Jetzt wie in `rufSaison`. | ✅ behoben |
| DQ7 | Wahl bei deinem Verein, während du entlassen bist: keine Meldung, kein Vertrauen (im Spiel kaum möglich, Schutz). | ✅ behoben |
| DQ8 | Hinweis: Jeder neue Präsident bekommt eine andere Geduld (101 × Multiplikator ergibt modulo 20 immer 9). So gewollt, fest. | zur Kenntnis |
| DQ9 | Ohne Befund: gleiche Werte ohne Wechsel, Wahl vor Auf- und Abstieg mit der fertigen Tabelle, eigener Strom, Zielgespräch und Nebenziele mit dem neuen Präsidenten, „Sommer s+1“, Automatik bleibt immer, Reihenfolge beim Wechsel (Gehalt, Ablöse, Station „gewechselt“), Pressekonferenz, Ultimatum und Vertrag werden zurückgesetzt, Testwerte von Hand, Gleichschritt. | ✅ |

---

## DR. Prüfung von K29f und K29g ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 30a8575 und 3ef6aa5 gelesen (nichts ausgeführt, `dubletten.pl` und `codewaechter.pl` ohne Befund). **Ein schwerer Befund**, dazu ein alter Fehler aus U17a mit derselben Ursache. Korrekturen auf `mitarbeit/popolupo-k29g-urteil`.

| # | Befund | Status |
|---|---|---|
| DR1 | **Interview am Spielfeldrand nie sichtbar:** Nach dem Abpfiff ruft das Spiel sofort `weiter()` auf, der Tag springt weiter, die Karte galt nur am Spieltag. Jetzt gilt sie bis zum nächsten Halt (`spielfeldrandWeiter` am Anfang von `weiter`). **Derselbe Fehler seit U17a:** Pressekonferenzen nach dem Spiel (Kantersieg, Krise, Höhenflug, Führung) übernahm im selben Schritt der Co-Trainer, du hast sie nie gesehen (je −2 Medienklima). Jetzt finden sie am Tag danach statt, mit Halt. | ✅ behoben |
| DR2 | **Urteil verdrängt Spiel-Pressekonferenzen:** Das Sportgericht läuft im Tageslauf vor `presseTag`, die Pressekonferenz zum Urteil blockierte Derby, Spitzenspiel, Pokal oder Saisonauftakt. Jetzt vorgemerkt und in `presseTag` nach diesen Anlässen geöffnet, verfällt nach 7 Tagen. | ✅ behoben |
| DR3 | **Remis-Frage nach Pokalspielen:** Ein Elfmeterschießen galt als Remis („Zufrieden mit dem Punkt?“). Jetzt zählt der Sieger, ein Remis außerhalb der Liga bekommt eine eigene Frage. | ✅ behoben |
| DR4 | **Pressekonferenz nach abgesessener Sperre:** Jetzt nur, solange die Sperre noch läuft. | ✅ behoben |
| DR5 | Die Antworten zur Kritik am Urteil waren die Texte der Schiedsrichterkritik. Seit K29h eigene Texte, Name und Schlagzeile. | ✅ behoben (K29h) |
| DR6 | Test K29f hing am Tag (Frage reihum). Jetzt mit festem Tag. Doku: bei schlechtem Klima bis zu vier Fragen. | ✅ behoben |
| DR7 | Ohne Befund: Interview für Liga, Pokal (auch geteilte Runden), Supercup, Europapokal und Relegation, nicht für Testspiele; Speichern und Laden, alte Spielstände ohne `einst`, keine Wirkung in der Automatik, keine Würfe, Platzhalter; alle Wege zum Urteil, Ströme, Gleichschritt, Katalog. | ✅ |

---

## DS. Prüfung der Korrektur DR (Ablauf nach dem Abpfiff) ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat ef6619c gelesen und die drei Wege nach dem Abpfiff Schritt für Schritt verfolgt (Konferenz, Live-Spiel, Spiel in `weiter`). Die Korrektur trägt: Die Pressekonferenz nach dem Spiel kommt am Tag danach mit Halt, das Interview steht beim nächsten Halt. Korrekturen auf `mitarbeit/popolupo-k14b-kabinen-karten`.

| # | Befund | Status |
|---|---|---|
| DS1 | **Vorgemerktes Urteil ohne Prüfung des Spielers:** Nach einem Verkauf oder Jobwechsel binnen 7 Tagen kam die Pressekonferenz zu einem fremden Spieler (mit Glaubwürdigkeitsverlust nach Rückendeckung). Jetzt nur, solange er dein Spieler ist und die Sperre läuft; `takeJob` löscht die Vormerkung. | ✅ behoben |
| DS2 | **Saisonende:** Eine Pressekonferenz nach dem letzten Spiel lag bis in die neue Saison und kostete dann 2 Punkte Medienklima. Jetzt nie über das Saisonende hinaus, eine alte aus der Vorsaison fällt still weg. | ✅ behoben |
| DS3 | **Interview nach einer Entlassung** (alt): Beim neuen Verein stand noch das Interview zum letzten Spiel. `takeJob` löscht es. | ✅ behoben |
| DS4 | Abstand und Sperre der Pressekonferenzen zählen jetzt ab ihrem Tag, nicht ab dem Spieltag. Die Vormerkung zum Urteil gilt jetzt genau 7 Tage. | ✅ behoben |
| DS5 | Test Nr. 7 prüft jetzt Tag danach, Halt, Bleiben und Übernahme durch den Co-Trainer. | ✅ behoben |
| DS6 | Hinweis: `fuzz-karrieren.js` und `ui-zwei-saisons.js` bekommen ein paar Halte mehr je Saison, ihre Grenzen bitte im Blick behalten. | zur Kenntnis |
| DS7 | Ohne Befund: alle drei Wege, Spiel am Tag danach (ein Halt), Erinnerungen, `naechsterHalt` nach dem Laden, Interview in allen Wegen bis zum nächsten `weiter`, Urteil am selben Tag, Gleichschritt 5a, Test 4 in `lizenz.js`, `schwierigkeit.js`. | ✅ |

---

## DT. Prüfung von U12k, K25e und K14b ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 6fd507f, 9a8696d und 9d4e16d gelesen (nichts ausgeführt, `dubletten.pl` und `codewaechter.pl` ohne Befund). Kein blockierender Fehler. Korrekturen auf `mitarbeit/popolupo-k16b-team-mitnehmen`.

| # | Befund | Status |
|---|---|---|
| DT1 | **Eingewöhnung für jeden Ausländer:** Auch wer von einem deutschen Verein kam, „tat sich schwer im neuen Land“. Jetzt nur nach einer Ankunft aus dem Ausland (`p.ausAb`, gesetzt in `ausDemAusland`). | ✅ behoben |
| DT2 | **Eine Antwort immer besser:** Kabinenparty „feiern“ und Neuzugang „Chance“ kosteten nichts. Jetzt: Bei der Party werden mit 30 % Fotos publik (Vertrauen −3). Die Chance für den Neuzugang kostet Zusammenhalt −1. Der Text verspricht keine Folge mehr, die es nicht gibt. | ✅ behoben |
| DT3 | **U12k nach Hochpokern:** Die freiwillige Senkung behielt das höhere Budget und den Ruf-Zuschlag. Jetzt senkt der Präsident nach Hochpokern nicht von sich aus, dann bleibt der Antrag. | ✅ behoben |
| DT4 | Neuzugang: nur einsatzfähig und frühestens nach 14 Tagen im Verein. Die Zahl 2 (Stärke) steht jetzt in den Regeln. | ✅ behoben |
| DT5 | Kabinenparty nur bis 7 Tage nach dem Kantersieg (nicht nach der Winterpause). | ✅ behoben |
| DT6 | Kleinigkeiten: Kommentare, `gesenkt` in K33, „Prozentpunkte“ in der Anzeige der Dauerkarten. | ✅ behoben |
| DT7 | Ohne Befund: U12k bei alten Spielständen und am Rand der Liga, Vertrauen danach, Test 18 und 14; K25e bei 0 Mitgliedern und Kapazität 0, Freiburg genau +10 Punkte, Tests K27b und K25e; `S.res` nur Liga, `p.seit` auf allen Wegen, Katalog, Test K14b, Gleichschritt. Hinweis: Fast jeder Erstligist bekommt die vollen 10 Punkte Vorkaufsrecht. | ✅ |

---

## DU. Prüfung von K19c, K09b und K16b ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 4659aa2, e418ef8 und f7f7716 gelesen (nichts ausgeführt, `dubletten.pl` und `codewaechter.pl` ohne Befund). Kein blockierender Fehler, fünf echte Befunde. Korrekturen auf `mitarbeit/popolupo-k29i-maulkorb`.

| # | Befund | Status |
|---|---|---|
| DU1 | **Unverkäuflich ohne Angebote:** Ein Überraschungsangebot erreicht höchstens etwa 1,5 × Marktwert, die Grenze 1,8 × also nie. Jetzt hebt der Bieter auf den Höchstpreis, wenn er ihn zahlen kann (ohne zusätzlichen Wurf). | ✅ behoben |
| DU2 | **Verhandlung unter den Höchstpreis:** Die Schmerzgrenze lag bei etwa 1,49 × Marktwert. Jetzt bei unverkäuflichen Schlüsselspielern gleich dem Höchstpreis. | ✅ behoben |
| DU3 | **Mitgebrachte verdrängten sich:** Der zweite Mitgebrachte konnte den ersten verdrängen. Jetzt geht nur ein Mitarbeiter, der schon dort war, mit Meldung. | ✅ behoben |
| DU4 | **„30 Wochen bei dir“ zählte ab Eintritt beim Verein:** `wiv` lief weiter, wenn du kamst. Jetzt beginnen die übrigen Mitarbeiter des neuen Vereins bei 0 Wochen mit dir. | ✅ behoben |
| DU5 | **Jobangebot per Karte ohne Wahl:** Jetzt kommen dort die mitnehmbaren Co-Trainer mit. | ✅ behoben |
| DU6 | Kleinigkeiten: Wahl des Trainerteams über den Jobangeboten, Gelbsperre-Erinnerung nicht unter der Automatik der Aufstellung und nicht für schon Gesperrte, `S.unv` wird beim Jobwechsel geleert. Die Aufschläge in `forderungDu` (Beziehung, Abwerben, Gerüchte, Deadline Day) können den Höchstpreis noch übersteigen, das ist gewollt. | ✅ behoben |
| DU7 | Ohne Befund: kein Durchsickern in Wechsel unter Computer-Vereinen, Würfe im Markt unverändert, Gleichschritt, Hinweis im Spielerfenster, `askPrice`; nächstes Ligaspiel auch mit Pokal dazwischen, Spitzenspiel wie in der Presse, Menü der Erinnerungen, Derby BVB–S04 im Test; Eigentum, Gehalt, `stabGeaendert`, Aufräumen von `S.mitnehmen`, Tests K19c und K16b. | ✅ |

---

## DV. Prüfung von K29h, K14c, K07b, K34c, K29i und der Korrekturen DU ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat a7ed216, 8eb2597, 7c90478, f6a2692, 8a92d9e und bfb2f69 gelesen (nichts ausgeführt, `dubletten.pl` und `codewaechter.pl` ohne Befund). Kein blockierender Fehler. Korrekturen auf `mitarbeit/popolupo-k18c-gegnerbeobachtung`.

| # | Befund | Status |
|---|---|---|
| DV1 | **„Plan passt nicht“ unter Automatik und täglich:** Der Belastungssprung lag in der Vorbereitung bei vielen über 1,5. Die Erinnerung hätte jeden Tag „Tag beenden“ aufgehalten, auch wenn die Vorlage beim Stab liegt. Jetzt nicht unter der Automatik der Vorlage und höchstens einmal je Woche. | ✅ behoben |
| DV2 | Der Maulkorb blieb beim Jobwechsel bestehen. Jetzt hebt `takeJob` ihn auf. | ✅ behoben |
| DV3 | Der Medien-Kasten versprach unter der Automatik Interviews. Jetzt steht dort, dass der Co-Trainer die Linie vorgibt. | ✅ behoben |
| DV4 | Die englische Woche hatte eine eigene Zahl neben `RT.englischBis`. Jetzt gilt dieselbe. | ✅ behoben |
| DV5 | Ein Kommentar stand an der falschen Zeile. | ✅ behoben |
| DV6 | `kontoAnteil` wird im Markt bei Spielern auf der Transferliste anders gelesen (Konto über 0,8 × Preis) als im Mitbieter und bei Unverkäuflichen (0,8 × Konto über dem Preis). Die Stelle ist alt, sie bleibt vorerst so und ist hier vermerkt. | offen |
| DV7 | Überschrift „Torjäger deutscher Vereine“ statt „deutsche Torjäger“. | ✅ behoben |
| DV8 | Ohne Befund: Ströme in K29i (eigener Strom, keine zusätzlichen Würfe im Wochenstrom), Gleichschritt 5a (Presse in beiden Läufen in der Automatik), K29h, K14c, Korrekturen DU, alle neuen Tests von Hand nachgerechnet. | ✅ |

## DW. Prüfung von U12l, K18c, K11b, K11c und der Korrekturen DV ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat a97ce26, dc5ccd6, 8b6873a, 3d6b3ea und 574aca0 gelesen (nichts ausgeführt). Kein blockierender Fehler, keine Namenskonflikte, `${}` nur in Backticks, jeder neue Würfel im eigenen Strom, alte Spielstände ohne die neuen Felder laufen. Korrekturen auf `mitarbeit/popolupo-u19e-europa-karten`.

| # | Befund | Status |
|---|---|---|
| DW1 | **Tag 2 des Sommerturniers war nicht reserviert:** Das zweite Spiel steht erst nach dem Halbfinale in `S.testspiele`. Bis dahin bot `testspielTage` den Tag noch an, für eine Anfrage bei einem Amateurverein oder eine Einladung (K11c), und die Woche bekam drei Testspiele. Jetzt zählt `testspielBelegt` den Tag mit, solange das Turnier läuft. Liegen beide Turniertage in einer Woche, zählen sie zusammen zu `maxProWoche`. | ✅ behoben |
| DW2 | **Einladung ohne Saison und Verein:** `S.tsKI` verfiel nur mit der Antwort. Weil die Tage jede Saison neu zählen, kam eine unbeantwortete Einladung in der nächsten Saison wieder, und nach einem Jobwechsel galt sie für den neuen Verein (im schlimmsten Fall gegen sich selbst). Jetzt mit `s` und `my`, geprüft über `tsKIOffen`, gelöscht in `newSeasonLauf` und `takeJob`. `takeJob` löscht auch `S.turnier` und die noch nicht gespielten Testspiele des alten Vereins (das Letzte war schon vor K11b so). | ✅ behoben |
| DW3 | **Frist versprach mehr als möglich:** Der Termin konnte vier Tage nach der Einladung liegen, die Zusage prüft aber noch einmal mit dem Vorlauf. Eine Zusage am Dienstag scheiterte mit „An diesem Tag geht es nicht mehr“. Jetzt liegt der Termin mindestens Antwortfrist + Vorlauf hinter der Einladung. | ✅ behoben |
| DW4 | **Einladung verfiel ungesehen:** In der Vorbereitung gibt es kaum Halte, „Tag beenden“ springt bis zu sieben Tage. Jetzt hält das Spiel am letzten Tag der Frist an („Frist“, wie bei Angeboten), nicht unter der Automatik der Testspiele. | ✅ behoben |
| DW5 | **Falsche Prozente im Zielgespräch:** `zgBudgetFaktor` enthält seit U12l das Budgetgespräch. Nach einer Zusage im Budgetgespräch stand im Zielgespräch „32 % mehr“ statt 10 %. Die Meldungen rechnen jetzt ohne den Faktor des Budgetgesprächs. | ✅ behoben |
| DW6 | **Turnier vor der 3. Woche:** `turnierMoeglich` bot Tage in Woche 1 und 2 an, dort sagen aber keine Profis zu („keine drei Gegner“). Jetzt erst ab `RTS.abWoche`, wie K11 §12 sagt. | ✅ behoben |
| DW7 | **Zuschauer im Turnier doppelt:** Beide Turnierspiele sind Heimspiele, `testspielNach` buchte dazu Zuschauereinnahmen. Entschieden (vorläufig): im Turnier nur Antrittsgeld und Siegprämie, die Zuschauer gehören dem Ausrichter. | ✅ behoben, vorläufig |
| DW8 | **Gegnerbeobachtung ohne Wirkung kostete Geld:** Mit Videoanalyst oder am Spieltag ohne Spielvorbereitung der letzten zwei Tage verdoppelt die Beobachtung nichts. Jetzt steht dort ein Hinweis statt des Knopfs, und `gegnerBeobachten` bucht nichts. Nach dem Klick zeichnet das Spiel das Fenster vor dem Spiel neu (`render` tat das nicht). | ✅ behoben |
| DW9 | Ein Kommentar zu `jobangebot.rufSpanne` war an die Zeile `budgetgespraech` gerutscht, `bgChance` nutzte die Zahlen 50 und 10 im Code (jetzt `vertrauenMitte`, `sparsamMitte`). Unter der Automatik der Transfers merkt sich `kiBudget` das Budget je Fenster, das Plus aus dem Budgetgespräch wirkt dann erst ab dem nächsten Fenster. Das bleibt so und ist hier vermerkt. | ✅ behoben, Rest dokumentiert |
| DW10 | **Tests:** K11b prüfte „einmal je Saison“ an einem Tag, der auch aus anderen Gründen nicht ging. Jetzt an allen Tagen, an denen ohne das erste Turnier eines ginge, dazu Siegprämie, reservierter Tag 2 und keine Turniere vor der 3. Woche. K11c läuft jetzt über den Montag in `testspieleTag`, antwortet am letzten Tag der Frist und prüft Halt, Saison und Verein. Neu `tests/scouting.js` DW8. Offen: das Elfmeterschießen im Turnier und die Wochengrenze von „Plan passt nicht“ in `tests/erinnerungen.js`. | teils offen |
| DW11 | Ohne Befund: Korrekturen DV, Gleichschritt 5a (die Einladung entsteht dort, weil `auto.testspiele` fehlt, wirkt aber nicht und würfelt im eigenen Strom), Budgetgespräch und Turnier nur per Knopf. | ✅ |

## DX. Prüfung von U19e, K31b und der Korrekturen DW ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat a10719d, 832e7f5 und 9d726b3 gelesen (nichts ausgeführt). Kein blockierender und kein mittlerer Fehler. Geprüft und ohne Befund: Datenform von `euMeineSpiele` (Hin- und Rückspiel, Elfmeterschießen, Finale), Zeitfenster der Europapokal-Karten mit dem Montag, die Liste in K31b gleich den Bietern im Markt, der Halt „Frist“, Gleichschritt 5a, `showPre` nach der Gegnerbeobachtung, DW5. Korrekturen auf `mitarbeit/popolupo-k36c-stabbericht`.

| # | Befund | Status |
|---|---|---|
| DX1 | Nach einem Jobwechsel blieben die gespielten Testspiele des alten Vereins, auch Tag 2 eines gespielten Turniers. `testspielBelegt` erkannte daran den Tag 2 eines neuen Turniers als schon eingetragen (DW1 kam auf diesem Weg zurück), und die alten Spiele zählten beim neuen Verein zur Woche, zur Automatik und zur Vorbereitungsliste. Jetzt löscht `takeJob` alle Testspiele, und Tag 2 muss genau der Tag nach dem Turnierbeginn sein. | ✅ behoben |
| DX2 | Das Fenster der Spielvorbereitung (2 Tage) stand doppelt im Code (taktik.js, scouting.js). Jetzt `RTA.vorbereitungTage` und ein Helfer `vorbereitungWirkt` für beide. | ✅ behoben |
| DX3 | Der Test K11b „einmal je Saison“ war bestanden, wenn es keinen prüfbaren Tag gab. Jetzt muss es einen geben. | ✅ behoben |
| DX4 | Das Changelog zu DW nannte `tests/vorstand.js`, dort fehlte aber ein Fall zu DW5. Jetzt Fall DW5 (Prozente im Zielgespräch nach einem zugesagten Budgetgespräch). | ✅ behoben |
| DX5 | Die Häufigkeit der Europapokal-Karten stand in K37 §8 für alle gleich. Jetzt je Karte (Pyrotechnik etwa alle 12 bis 15 Saisons, Fanmarsch und Reisechaos 25 bis 30, Wunder fast nie). | ✅ behoben |
| DX6 | Der Hinweis unter „Bedarf anderer Vereine“ war ungenau (Auslandsvereine bieten ohne Bedarf, unter der Automatik kommen keine Angebote). Jetzt steht beides da. Der Test K31b vergleicht mit einer Kopie des Filters aus `market()`, nicht mit `market()` selbst. Das bleibt so und ist hier vermerkt. | ✅ behoben, Rest dokumentiert |

## DY. Prüfung von K34d, K31c, K30b, K36c und der Korrekturen DX ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 78704ea, ffad7fa, 5e3b8a1, f9fea58 und 1a8a508 gelesen (nichts ausgeführt). Kein blockierender und kein mittlerer Fehler. Ohne Befund: neue Namen nur einmal, `${}` nur in Backticks, `RTA` und Ladereihenfolge, Gleichschritt 5a (keine neuen Würfel, `news` und `S.stabT` ändern nichts, was 5a vergleicht), alte Spielstände, die Korrekturen DX. Korrekturen auf `mitarbeit/popolupo-k10d-ausfall-bilanz`.

| # | Befund | Status |
|---|---|---|
| DY1 | `tagBeginn` und `tagEnde` gaben die gesammelten Stab-Meldungen nur am Ende aus. Nach einem Fehler im Tageslauf blieb `S.stabT` liegen, spätere Meldungen (etwa beim Jobwechsel) kamen erst einen Tag später. Jetzt `try`/`finally`, und beim Laden eines Spielstands wird `S.stabT` gelöscht. | ✅ behoben |
| DY2 | Der Saisonwechsel läuft außerhalb von `tagBeginn`. Die vielen Verlängerungen kamen dort weiter einzeln. Jetzt sammelt `weiter` auch um `newSeason`. | ✅ behoben |
| DY3 | Eine schlechte Meldung (etwa vom Sportgericht) verlor in der Sammelzeile ihre rote Farbe. Jetzt färbt eine schlechte Meldung die ganze Zeile. | ✅ behoben |
| DY4 | Der Test K36c prüfte nur, dass der Sammler weg ist. Jetzt zwei Meldungen aus einem echten `tagBeginn` (genau eine Zeile, rot) und eine Meldung vor einem Fehler im Tageslauf. | ✅ behoben |
| DY5 | Mit dem echten Startwert meldete das Spiel in der ersten Saison nur den ersten neuen Rekordtransfer, einen zweiten nicht mehr (Sperre `meldenAb`). Mit Startwert braucht es die Sperre nicht mehr, jetzt wird jeder neue Rekord gemeldet. | ✅ behoben |
| DY6 | „Konkurrent rüstet auf“ kam auch, wenn der Rivale unter deiner Automatik der Transfers einen Spieler von dir holte („holt mit deinem Spieler einen Star …“). Jetzt nicht, wenn der Spieler von dir kommt. | ✅ behoben |
| DY7 | Der Test K30b setzte die Entscheidungen vor dem Sprung über eine Woche auf 0 und konnte darum nicht scheitern. Jetzt bleibt es 1, erwartet wird trotzdem 0. | ✅ behoben |
| DY8 | Entscheidungskarten ohne Halt zählten zur Info-Grenze. Unter „wenig“ (3 Infos) konnten sie wegfallen, obwohl der Menütext sagt, die Karten kämen gleich oft. Jetzt zählen nur Info-Karten zur Info-Grenze, Entscheidungen ohne Halt entscheidet der Co-Trainer immer. Das gilt auch für „normal“, die Grenze greift bei etwa 0,13 Karten je Woche aber fast nie. Dazu in den Regeln: `wochen` ist 1 oder 2. | ✅ behoben |
| DY9 | Der Text der Gegnerbeobachtung nannte „zwei Tage“ fest, jetzt `RTA.vorbereitungTage`. | ✅ behoben |

## DZ. Prüfung von K11d, K10b, K10c, K10d und der Korrekturen DY ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 8702394, fc41bed, 0314438, 684a255 und 5c55511 gelesen (nichts ausgeführt). Kein blockierender Fehler, ein mittlerer. Ohne Befund: Namen, `${}`, Zahlen in den Regeln, keine neuen Würfel in geteilten Strömen, alte Spielstände, Gleichschritt 5a (die Fehldiagnose ändert nur `p.vl.sd/sk/fehl` und Meldungen, keine Entscheidung liest `sd`), die Korrekturen DY. Korrekturen auf `mitarbeit/popolupo-dz-korrekturen`.

| # | Befund | Status |
|---|---|---|
| DZ1 | **Mittel: „spielfreie Woche“ am letzten Spieltag.** Nach dem letzten Ligaspiel liegen bis zum Urlaub keine Pflichtspiele, Testspieltage gibt es aber noch. Die Erinnerung kam darum vor dem letzten Spiel fast jeder Saison (auch beim 16. vor einer noch offenen Relegation). Jetzt nur, wenn nach dem Zeitraum noch ein Pflichtspiel kommt. Test K11d prüft den letzten Spieltag ohne Pokalfinale. | ✅ behoben |
| DZ2 | Zweite Meinung am letzten Tag einer Verletzung: Bei „bessere Behandlung“ und `p.inj` 1 änderte sich nichts, der Text sagte aber „die Pause wird länger“. Jetzt entscheidet die tatsächliche Änderung über den Text, ohne Änderung heißt es „bestätigt“. | ✅ behoben |
| DZ3 | Nach einer Spritze, die die Verletzung verschlimmert, bleibt `p.inj` beim alten Rest, `v.t` passt nicht mehr. Die zweite Meinung nimmt die wahre Dauer jetzt aus dem Zähler (`seit + p.inj − 1`), die Spanne enthält sie danach immer. Die Ursache in `nachSpritze` bleibt (älter als K10). | ✅ behoben, Ursache dokumentiert |
| DZ4 | Die Fehldiagnose lag oft ganz unter der ersten Einschätzung und fiel so sofort auf. Jetzt reicht ihre Obergrenze bis zur Untergrenze der ersten Einschätzung (höchstens wahre Dauer − 1). | ✅ behoben |
| DZ5 | Nach einem Jobwechsel in der Phase „Saisonende“ zeigte die Saisonbilanz die Verletzungen des neuen Vereins. Jetzt hält `seasonEnd` den Text in der Bilanz fest. | ✅ behoben |
| DZ6 | Die zweite Meinung erfüllt die Lizenzaufgabe `medizin`, die Gelegenheit dafür zählte sie aber nicht. Jetzt zählt eine mögliche zweite Meinung als Gelegenheit. | ✅ behoben |

## EA. Prüfung von K09c, K19d, K21b und der Korrekturen DZ ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 54e3a1e, 0a9841b, 838821e, 0dd110f und 464e56d gelesen (nichts ausgeführt). Kein blockierender Fehler, drei mittlere. Ohne Befund: Doku-Berichtigung, Korrekturen DZ (`naechstesSpiel` sucht bis zum Saisonende, `v.t` passt zum Zähler), Geldfluss der Weiterverkaufsbeteiligung auf allen Wegen, Gleichschritt, Namen, `${}`. Korrekturen auf `mitarbeit/popolupo-ea-korrekturen`.

| # | Befund | Status |
|---|---|---|
| EA1 | **Mittel: Vereinsstrafe verfällt ungesehen.** Das Urteil kommt im Tageslauf ohne Halt, „Tag beenden“ springt bis zu sieben Tage, die Frist ist drei. Jetzt Meldung „Im Büro: …“ beim Urteil und Halt „Frist“ am letzten Tag. | ✅ behoben |
| EA2 | Ein zweites Urteil innerhalb der Frist löschte die erste Karte. Jetzt eine Liste (alte Spielstände mit einem Objekt werden umgewandelt), je Spieler eine Karte. | ✅ behoben |
| EA3 | Die Karte kam auch für eine Rote Karte bei einem anderen Verein (gekaufter Spieler mit laufendem Verfahren, Rückkehr von einer Leihe). Jetzt nur, wenn das Verfahren deinem Verein gehört. Text „wurde gesperrt“ statt „ist gesperrt“. | ✅ behoben |
| EA4 | **Mittel: Weiterverkaufsbeteiligung hing am Spieler, nicht am Käufer.** Nach einem ablösefreien Wechsel zahlte der nächste Verein, der nichts zugesagt hatte; ein eigener Rückkauf und Weiterverkauf ohne Klausel zahlte trotzdem; eine alte Klausel konnte überschrieben werden. Jetzt `p.wvb.von` = der Verein, der sie schuldet. Nur er zahlt, jeder andere Wechsel mit Ablöse beendet sie ohne Zahlung. Hat der Spieler schon eine Klausel, gibt es keine neue (der Knopf fehlt dann). | ✅ behoben |
| EA5 | Kaufte dein Verein den Spieler zurück, zahlte der Verkäufer dir 15 % deiner eigenen Ablöse. Jetzt endet sie beim Rückkauf ohne Zahlung. | ✅ behoben |
| EA6 | **Mittel: Teamprämie nicht in der Finanzprognose.** Gebucht unter „Prämien: Mannschaft“, das nicht in `RFP.finanzplan.laufend` steht. Jetzt unter „Prämien“ (in der Prognose). | ✅ behoben |
| EA7 | Nach einem Jobwechsel oder im Sommer hieß es „Für diese Saison festgelegt“, auch ohne Wahl bei diesem Verein, und „hoch“ wirkte bis zum 1. Juli auf die Stimmung. Jetzt eigener Text und Wirkung nur in der Saison. | ✅ behoben |

## EB. Prüfung von K07c, K20e, K08b, K08c und der Korrekturen EA ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 34b1633, 53d8da8, 956fc85, 72a06c1 und 5497208 gelesen (nichts ausgeführt). Kein blockierender Fehler, zwei mittlere. Ohne Befund: K07c (Wirkung `pause` prüft den Verein beim Entscheiden), K08b, die Korrekturen EA (Liste der Vereinsstrafen, Halt, Weiterverkauf: zahlt im Normalfall genau einmal), Gleichschritt (Abwerben nur ohne Automatik der Transfers, eigener Strom). Korrekturen auf `mitarbeit/popolupo-eb-korrekturen`.

| # | Befund | Status |
|---|---|---|
| EB1 | **Mittel: Abwerbeversuch erzeugte einen Gesprächswunsch auch unter der Automatik der Gespräche.** `wwHoeher` fragt die Automatik nicht. Wer die Transfers schon selbst führt, die Gespräche aber noch nicht, bekam Halt und Karte aus einem Bereich des Co-Trainers, und niemand sprach mit dem Spieler. Jetzt `kiAbwUnruhig`: auf Stufe 2 wie im Wochenlauf, unter der Automatik spricht der Co-Trainer. | ✅ behoben |
| EB2 | Ein Spieler auf Stufe 2 sprang durch einen Abwerbeversuch direkt zum offiziellen Wechselwunsch (Stufe 3). Jetzt nur Spieler bis Stufe 1. | ✅ behoben |
| EB3 | „Unverkäuflich machen“ rief `setUnverkaeuflich` auf: Spielerfenster über dem Büro, zweite Meldung und `versprechenAngebot`, das ein offenes Wechselversprechen brechen konnte. Jetzt setzt die Antwort den Status still selbst. | ✅ behoben |
| EB4 | Die Frist des Abwerbeversuchs hatte keinen Halt, ein zweiter aufgeflogener Versuch überschrieb den ersten. Jetzt Halt „Frist“ am letzten Tag, und solange eine Karte offen ist, macht ein neuer Versuch den Spieler nur unruhig, ohne neue Karte. | ✅ behoben |
| EB5 | **Mittel: Profivertrag aus der Karte am falschen Kaderdeckel.** `RS.kaderMax` (28, Deckel der Computer-Vereine) statt `RM.kaderMax` (36, dein Kader). Jetzt `RM.kaderMax` wie beim Aufrücken. | ✅ behoben |
| EB6 | Das gelockte Talent bekam beim neuen Verein kein `p.seit`/`p.abl` (galt dort als vereinsausgebildet), und der Verein wurde beim Entscheiden nicht auf `aktiv` geprüft. Jetzt beides. Den Kaderdeckel des Käufers prüft die Karte nicht (ein Talent mehr ist vertretbar). | ✅ behoben, Rest dokumentiert |
| EB7 | Profivertrag und Abgang aus der Karte wirken auch, wenn der Bereich `jugendkader` noch gesperrt ist. Entschieden (vorläufig): gewollt, das entspricht dem Aufrücken durch den Co-Trainer unter der Automatik. | dokumentiert |
| EB8 | Eine fremde, veraltete Klausel (Spieler ablösefrei geholt) verhinderte deine neue Weiterverkaufsbeteiligung. Jetzt blockiert nur eine Klausel, die deinen Verein bindet (oder eine alte ohne `von`). | ✅ behoben |

## EC. Prüfung von K06b, K18d, K18e, K07d, K29j und der Korrekturen EB ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 7a5808c, c35cbc9, 6b31038, 3f2e209, a9de4dc und a032948 gelesen (nichts ausgeführt). Kein blockierender und kein mittlerer Fehler. Ohne Befund: K29j, Namen, `${}`, Zahlen, alte Spielstände, keine neuen Würfel in geteilten Strömen, Gleichschritt, `kiAbwUnruhig` gleich dem Wochenlauf, `kiAbwFrist` für alte Spielstände. Korrekturen auf `mitarbeit/popolupo-ec-korrekturen`.

| # | Befund | Status |
|---|---|---|
| EC1 | „Durchschaut“ nahm den Lieblingsstil aus einem Verlauf, der das gerade gespielte Spiel schon enthielt, und kam auch, wenn der Gegner gar nicht reagiert hatte (schon nach dem ersten Spiel). Jetzt markiert `kiStil` seine Reaktion (`konter` im Ergebnis, ohne Würfel), und die Meldung kommt nur damit und nur, wenn sein Stil deinen schlägt. | ✅ behoben |
| EC2 | Der Aufschlag „Konkurrenz am Tisch“ galt auch nach einem Wechsel des Spielers zu einem anderen Verein. Jetzt nur beim Verein von damals (`kTisch.von`). Die Prüfung `!p` steht jetzt vor dem Zugriff. | ✅ behoben |
| EC3 | „Scout lag daneben“ kam auch ohne Scout (die Einschätzung war nur Grundwissen). Jetzt merkt sich der Kauf, ob ein Scout den Spieler gesehen hat; ohne Scout heißt es „Einschätzung lag daneben“. | ✅ behoben |
| EC4 | „Lernplatz frei“ konnte jede Woche kommen, obwohl niemand etwas lernen konnte (die Automatik der Lernplätze füllt sonst alle). Jetzt nur, wenn ein Spieler ohne Ziel ein Merkmal lernen oder umgeschult werden kann. | ✅ behoben |
| EC5 | „Unverkäuflich“ aus der Abwerbe-Karte umging ein offenes Wechselversprechen (EB3 hatte `versprechenAngebot` entfernt). Jetzt wieder mit `versprechenAngebot`, nur ohne Spielerfenster und zweite Meldung. | ✅ behoben |

## ED. Prüfung von K16c, K27c, K21c, K13b, K26e, K12c und der Korrekturen EC ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 4a991fb, e5a65f5, fc1bf59, 9d07188, 7f00d5f, ffa480a und 65c8e73 gelesen (nichts ausgeführt). Kein blockierender Fehler, zwei mittlere. Ohne Befund: K13b (Supercup, nicht in den 150 Tagen von 5a), `kiStil`/`sd.konter` (neues `sd` je Spiel, kein zusätzlicher Würfel), Dauerkarten bei gesenktem Preis, Namen, `${}`, alte Spielstände. Korrekturen auf `mitarbeit/popolupo-ed-korrekturen`.

| # | Befund | Status |
|---|---|---|
| ED1 | **Mittel: `preisRichtwert` konnte den Preis erhöhen.** Wer unter dem Richtpreis lag, bekam mit dem Zuschuss (Text „Die Ticketpreise sinken“) einen höheren Preis. Jetzt höchstens auf den Richtpreis, nie hinauf. | ✅ behoben |
| ED2 | **Mittel (Test): Die Markierung des Konters wurde nicht geprüft.** Der Test gab `konter` direkt vor. Jetzt ruft er `kiStil` mit sicherer Reaktion auf und prüft `sd.konter`. Das Kopieren in `r.taktik` in der Engine ist eine Zeile und bleibt ohne eigenen Test. | ✅ behoben, Rest dokumentiert |
| ED3 | Die Sperre von „Mitarbeiter abgeworben“ galt je Verein, nicht je Mitarbeiter (der Schlüssel kannte `stab` nicht). Jetzt ist der Mitarbeiter Teil des Schlüssels. | ✅ behoben |
| ED4 | `karteStab`: Pflichtrolle erst beim Entscheiden prüfen (sonst konnte der letzte Co-Trainer gehen), Ablöse höchstens das Konto des Vereins, „halten“ im Gehaltsrahmen (sonst geht er). | ✅ behoben |
| ED5 | „Übergewicht“ nahm die Kondition von heute statt des Tests (Altstar mit −20, nach dem Test Geheilte). Jetzt merkt sich `leistungstest` die Auffälligen (`S.lt`), nur sie kommen infrage. | ✅ behoben |
| ED6 | Späte Entscheidungen: „Provision zahlen“ zahlte auch für einen Spieler, der weg ist (jetzt Wirkung `provisionZahlen` mit Prüfung), „Zuschuss“ konnte ein neueres Projekt treffen (jetzt an `S.constr.ab` gebunden). | ✅ behoben |
| ED7 | Tests: K21c jetzt sicher im Gehaltsrahmen und mit `beraterBez`, K12c mit `S.lt`, K18d mit `kTisch.von` (EC2), K18e mit dem Weg ohne Scout (EC3). Weiter ohne eigenen Test: EC4, EC5, Urlaubsfoto positiv, `b0.stab` in K16c. | teils offen |

## EE. Prüfung von K13c, K29k, K17b, K22c, K03b und der Korrekturen ED ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat dcf771d, 4188cdc, 276ad82, 829e909, 5faa5fd, 3178f67 und 02f4cbf gelesen (nichts ausgeführt). Kein blockierender Fehler, zwei mittlere, beide in K17b.

**Ohne Befund:**

- K29k: `presseS()` legt `klima` auch in alten Spielständen an.
- K03b: `pause` und `selbstvertrauen` sind unabhängig.
- K13c: `winner()` mit Elfmeterschießen, Amateure über `tn`, eine Auslosung je Runde, auch bei geteilter Runde keine doppelte Meldung.
- ED: `karteStab` ohne Schleife, `S.lt` nach Saison, Verein und Tag geschützt, `S.constr.ab` ändert sich nie.
- Gleichschritt 5a: Die neuen Teile außerhalb der Karten schreiben nur Meldungen oder `S.lt`.

Korrekturen auf `mitarbeit/popolupo-ee-korrekturen` (auf K30c).

| # | Befund | Status |
|---|---|---|
| EE1 | **Mittel: „Hilfe in der Not“ umging die Lizenz der Leihen.** Die Wirkung `leihe` rief `ausleihen` direkt auf, Karten brauchen nur den Bereich `ereignisse` (Stufe 1), Leihen sind erst ab Stufe 3 frei. Jetzt prüft die Wirkung `frei('leihe')` wie `verpflichten` die Transfers („Die Leihen führt noch der Verein.“). Der Auslöser bleibt ohne Lizenzprüfung. | ✅ behoben |
| EE2 | **Mittel: Der Auslöser bot Spieler an, die die Leihe ablehnt, und die Beziehung +5 kam auch ohne Leihe.** Die Prüfungen von `ausleihen` stehen jetzt in `ausleihenGrund` (ohne Wirkung). Der Auslöser nimmt nur Spieler ohne Grund, nicht aus der Zweiten (`zwP`), und nur, wenn der Verleiher mehr als `kaderMin` Spieler behält (wie `kiLeihbar`). Neu im Katalog: `dann`, Folgewirkungen nur bei Erfolg (`KARTEN_MIT_ERFOLG`: `leihe`, `gehaltAnpassen`, `provisionZahlen`) mit dem Text `gut`. Die Beziehung +5 steht jetzt in `dann`. Der Test K17b prüft die Leihe, die +5 und den Fall mit Lizenz streng. | ✅ behoben |
| EE3 | Die Sperre von „Mitarbeiter abgeworben“ galt je Mitarbeiter **und** Verein. Ein anderer Verein konnte denselben Mitarbeiter gleich wieder abwerben. Jetzt ohne den Verein, wenn ein Mitarbeiter beteiligt ist. Sperren aus alten Spielständen (Schlüssel mit Verein) gelten einmal nicht mehr. | ✅ behoben |
| EE4 | „Pokal-Los des Jahres“ kam fast jede Saison schon in Runde 1 (dort ziehen alle Profis Amateure) und konnte sich wiederholen. Jetzt nicht in Runde 1 und höchstens einmal je Saison (`S.cup.losJahr`). Test K13c erweitert. | ✅ behoben |
| EE5 | „Berater droht“: „Nachgeben“ kostete nichts, wenn der Spieler schon das Marktgehalt bekam, und Beziehung und Stimmung kamen auch, wenn der Vorstand ablehnte. Jetzt nur unter dem Marktgehalt, und Beziehung und Stimmung kommen nur mit Erhöhung (`dann`), sonst nennt die Karte den Grund. Ebenso „Gehaltsneid“. Test K22c erweitert. | ✅ behoben |
| EE6 | „Provisionsstreit“: Die Beziehung +5 kam auch, wenn der Spieler weg war und nichts gezahlt wurde. Jetzt in `dann`. Test K21c erweitert. | ✅ behoben |

## EF. Prüfung von K30c, der Korrekturen EE, K30d und K10e ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 740c1b9, fd53169, 23a16ef und 365d5e6 gelesen (nichts ausgeführt). Kein blockierender Fehler, zwei mittlere.

**Ohne Befund:**

- `mitbieter`: gleiche Bedingung und Reihenfolge wie vorher in `konkurrenzKauf`.
- Gleichschritt: `kartenKette` nur mit Einträgen und im eigenen Strom, die Faktoren in `medizin.js` ohne Karten genau 1, gleich viele Würfel. `ausleihenGrund` wirkt wie vorher.
- Halt „Ereignis“ für Folgekarten.
- Wochenbudget: Die Wochen laufen von Donnerstag bis Mittwoch (`absTag` ab 1.1.1970). Eine Folgekarte 3 bis 7 Tage nach einem Montag liegt immer in der nächsten Woche.
- Keine Ketten über Saison, Entlassung oder Vereinswechsel hinweg.
- `else if`-Kette in `kartenWirkung` intakt, `erfolg` in allen Zweigen richtig.
- K30d ohne Befund.

Korrekturen auf `mitarbeit/popolupo-ef-korrekturen` (auf K14e).

| # | Befund | Status |
|---|---|---|
| EF1 | **Mittel: Nach dem Nachlass konnte das Gegenangebot über der eigenen Forderung liegen.** Die Schmerzgrenze rechnet mit der aktuellen Forderung, der Nachlass senkte nur `v.f`. Stieg die Forderung danach (zum Beispiel bekanntes Interesse aus einem Verhandlungsgerücht, das der Nachlass selbst auslöste), lag das Gegenangebot über dem Nachlass, und der Nachlass war weg. Jetzt ist das Gegenangebot in `kaufRunde` höchstens die aktuelle Forderung. Ein Nachlass allein zählt nicht mehr als Verhandlung für die Gerüchteküche (`v.nl`). Test K30c mit Gegenangebot unter bekanntem Interesse. | ✅ behoben |
| EF2 | **Mittel: Der Hygieneplan endete mit dem ersten neuen Kranken.** Jede neue Krankheit setzte die Ansteckung wieder, dann galt ×2 × 0,5 = 1. Jetzt gilt während des Plans sein Faktor statt der Ansteckung (`krankFaktor`). Test K10e mit einem neuen Kranken. | ✅ behoben |
| EF3 | Der Nachlass senkte keine schon vereinbarte Ablöse (`v.einig.fee`). Jetzt auch die. Test K30c. | ✅ behoben |
| EF4 | `dritterKauf` wirkte auch beim Vorvertrag, obwohl der Spieler erst in der nächsten Saison wechselt. Jetzt nicht beim Vorvertrag. Der Merker `p.ld3` fällt beim Saisonwechsel weg. | ✅ behoben |
| EF5 | Test K22c: Der Gehaltsrahmen konnte die Erhöhung ablehnen. Jetzt verdient der ganze Kader die Hälfte des Marktgehalts, wie in K21c. | ✅ behoben |
| EF6 | Test: Das Gegenangebot nach dem Nachlass war ungeprüft. Jetzt in K30c (EF1). | ✅ behoben |

## EG. Prüfung von K17d, K09d, K07e/K14d, K14e und der Korrekturen EF ohne Laufzeit (22. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat e2e0339, ad4674f, 27a273b, bced550 und 090e8ca gelesen (nichts ausgeführt). Kein blockierender Fehler, vier kleine.

**Ohne Befund:**

- **K09d:** `G.brisant` in `spielAufbau` für alle Wege des Spiels. Testspiele und Turniere tragen `test`. Auslands- und Amateurvereine sind nie brisant. Es gibt keinen neuen Würfel. Im Gleichschritt kann die Beziehung Verein–Verein in 150 Tagen nicht unter −50 sinken.
- **K07e/K14d:** Die Partynacht funktioniert auch mit leeren Beteiligten.
- **Korrekturen EF:** Die Deckelung in `kaufRunde` schadet außerhalb des Nachlasses nicht (schließen zum Preis `F` war schon vorher möglich). `krankFaktor`, `v.nl`, `p.ld3` und der Vorvertrag sind ohne Befund.
- **Insgesamt:** keine doppelten Namen, alte Spielstände sicher.

Korrekturen auf `mitarbeit/popolupo-eg-korrekturen` (auf K03c).

| # | Befund | Status |
|---|---|---|
| EG1 | Die Karte „Grüppchenbildung“ hatte zwei Lücken:<br>– Die Transferliste beachtete nicht, dass der Stab die Transfers führen kann. Er hätte die Liste wieder geräumt, die Strafen wären geblieben.<br>– Anführer konnte ein ausgeliehener Spieler oder einer mit vereinbartem Wechsel sein.<br>Jetzt lehnt die Karte mit Stab ab („Die Transfers führt der Stab“). Der Anführer ist nie ausgeliehen und hat keinen vereinbarten Wechsel. Für solche Spieler gibt es einen eigenen Text. | ✅ behoben |
| EG2 | Das Gerücht „Thema“ galt als eingetreten, wenn der Spieler zu irgendeinem Verein wechselte. Jetzt zählt nur ein Wechsel zum genannten Verein (auch vereinbart). | ✅ behoben |
| EG3 | Die Schwelle für Klatsch (−30) war gleich dem Grundwert eines Derbys. Ein einziges entschiedenes Derby hat den Klatsch eingeschaltet. Jetzt zählt die Beziehung ohne ihren Grundwert (vorläufig). | ✅ behoben |
| EG4 | Test K30c: Die Prüfung des Gegenangebots lief ohne Gegenangebot durch. Jetzt muss es eins geben. Außerdem steht in der README die Dauer von `beziehungen.js` mit 600 Spielen (unter 60 s). | ✅ behoben |

## EH. Prüfung von K29l, K30e, K11f, K16d, K03c und der Korrekturen EG ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat b610d0d, d02df69, 9128d11, 1c1c14c, c91b512 und 1f513c3 gelesen (nichts ausgeführt). Kein blockierender und kein mittlerer Fund, drei kleine und eine Kleinigkeit.

**Ohne Befund:**

- K11f, K03c und die Korrekturen EG.
- Vergleiche mit dem Saisontag sind sicher:
  - Die Chronik prüft die Saison.
  - Testspiele und Turnier werden zum Saisonwechsel und beim Vereinswechsel geleert.
  - `p.mvl` prüft die Saison.
- `kampfansageRivale` funktioniert für alle Arten von Spielen.
- `zurueckrudern` verhindert Kult und Häme.
- Test K16d: Lizenz und Spieltag stimmen.
- Gleichschritt unverändert.

Korrekturen auf `mitarbeit/popolupo-eh-korrekturen` (auf K13d).

| # | Befund | Status |
|---|---|---|
| EH1 | Der Halt aus „Rückendeckung“ galt bis zu einem absoluten Tag, ohne Saison. In einem Jahr, in dem die Karte am letzten Montag kommt, hätte er am ersten Tag der neuen Saison das Vertrauen über die Strafe für das verfehlte Ziel gehoben. Jetzt gilt er nur in derselben Saison (`s`). Test K30e. | ✅ behoben |
| EH2 | Test K29l: Freiburg (Verein 6) spielt vor dem ersten Ligaspiel die Qualifikation zur Conference League. Die Prüfung „zu früh“ lief über dieses Spiel und nicht über den Abstand. Jetzt nimmt der Test ein Ligaspiel ohne eigenes Spiel in den 8 Tagen davor. | ✅ behoben |
| EH3 | Info-Karten mit Wirkung fielen über der Info-Grenze der Meldungsdichte ganz weg, mit ihrer Wirkung. So hätte eine Anzeige-Einstellung den Spielstand geändert (gegen K30 §5.1 und DY8). Jetzt wirkt die Karte trotzdem, nur die Meldung entfällt. Test K30e. | ✅ behoben |
| EH4 | `p.spritzeWarn` merkte den Saisontag, in einer späteren Saison am selben Tag wäre die Warnung ausgefallen. Jetzt der absolute Tag. | ✅ behoben |

## EI. Prüfung von K07f, K21d, K21e, K13d und der Korrekturen EH ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 1a73ead, 76c57cc, 8c35b79, dae3c5c und 3a436fc gelesen (nichts ausgeführt). Kein blockierender Fehler, ein mittlerer.

**Ohne Befund:**

- **K07f:** Vorlagen nur über `vorlageDef`, Name überall maskiert, Vorbereitung wie bei den festen Vorlagen.
- **Korrekturen EH:** Eine stumme Karte setzt Sperre und Variante, verbraucht aber keine Info.
- **Gleichschritt:** unberührt.
- **Lizenztest:** findet den neuen Bereich `verlegung`.

Korrekturen auf `mitarbeit/popolupo-ei-korrekturen-b` (auf K25e). Davor steht auf `mitarbeit/popolupo-ei-korrekturen` nur der Doku-Abgleich.

| # | Befund | Status |
|---|---|---|
| EI1 | **Mittel: Pokal-, Aufstiegs- und Klassenerhaltsprämie liefen als „Prämien“ in die Prognose.** Die Prognose rechnet „Prämien“ als laufende Kosten (`RFP.laufend`). Drei gewonnene Pokalrunden hätten den Saldo je Spiel um etwa 73.000 € gedrückt und die Lizenzprüfung um Millionen zu schlecht gerechnet. Jetzt sind sie einmalig gebucht („Sonderprämien“). Die Siegprämie der Liga bleibt laufend. | ✅ behoben |
| EI2 | K21e prüft Auf- und Abstieg vor den Regeln für zweite Mannschaften. Eine zweite Mannschaft, die du als Trainer führst, bekam die Prämie. Jetzt nie für zweite Mannschaften. Ein Verein, der wegen einer zweiten Mannschaft doch drinbleibt, bekommt vorläufig keine Klassenerhaltsprämie. | ✅ behoben, Rest vorläufig |
| EI3 | K13d: Der neue Termin konnte nach dem nächsten Ligaspiel liegen, etwa bei Vereinen im Europapokal. Danach hätten Gelbsperren-Hinweis und Saisonstart das falsche Spiel genommen. Jetzt liegt er vor dem nächsten Ligaspiel beider Vereine, mit drei Tagen Abstand. | ✅ behoben |
| EI4 | K13d: Kam vorher ein Pokal- oder Europapokalspiel, war das Ligaspiel nie verlegbar. Jetzt sucht die Lage das nächste Ligaspiel in den 7 Tagen. Der neue Termin hält drei Tage Abstand zu deinen Testspielen. | ✅ behoben |
| EI5 | Test K13d: Der zweite Antrag galt bei jeder Ablehnung als richtig. Jetzt muss der Grund „schon eine Verlegung“ sein. | ✅ behoben |

## EJ. Prüfung von K30f, dem Doku-Abgleich, K27d, K25e und der Korrekturen EI ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 4c5af2a, 5cedb2c, 6b57f75, ef4195a und 63acbe0 gelesen (nichts ausgeführt, zweiter Anlauf nach einem Netzwerkfehler). Kein blockierender Fehler, ein mittlerer.

**Ohne Befund:**

- **K27d:** Kennungen der Vereine sind die Indizes von `VEREINE`, `t.sh` ist das Kürzel. Zweite Mannschaften und Regionalliga ohne Jubiläum.
- **Korrekturen EI:** „Sonderprämien“ stehen in Finanzansicht, Vorstand und Saisonbilanz, nicht in der Prognose. Die Grenze `weiter` stimmt. K13d findet für Freiburg den Mittwoch 2. September.
- **K25e:** gleich viele Würfel, Fall 1 hält für Freiburg.
- **Gleichschritt:** unberührt.

Korrekturen auf `mitarbeit/popolupo-ej-korrekturen` (auf den Korrekturen EK).

| # | Befund | Status |
|---|---|---|
| EJ1 | **Mittel: Die Transferliste aus dem Wettskandal hielt nur eine Woche.** `kiListe` räumt montags alle, die nicht im Abgabeplan stehen. Computer-Käufer nahmen ihn ohnehin nicht. Jetzt gibt es nur die Sperre, die Texte sprechen nicht mehr von der Transferliste. | ✅ behoben |
| EJ2 | Der Skandal konnte einen Spieler deines Kaders treffen, der in der zweiten Mannschaft spielt (`zwP`, eigener Verein in der 3. Liga). Jetzt nie. Test K30f. | ✅ behoben |
| EJ3 | Der Doku-Abgleich zu K05 Nr. 16 war falsch: Gemeint ist das Zuschauen vorher, gebaut ist nur der Endstand. Berichtigt, dazu der Hinweis auf die Live-Ansicht. | ✅ behoben |
| EJ4 | Nach dem Gründungsjahr wären Hoffenheim (1899) und Leverkusen (1904) Traditionsvereine. In der Fankultur gelten sie als Gegenbeispiele. Jetzt `tradition:false` in `VEREINE` (vorläufig). Test K25e. Seit K25f überholt: Fankultur aus Stadion, Mitgliedern und Zugkraft statt Gründungsjahr, `tradition:false` entfernt. | ✅ behoben, vorläufig |
| EJ5 | Test K13d konnte EI3 und EI4 nicht vom alten Code unterscheiden. Jetzt prüft er den Termin vor dem nächsten eigenen Ligaspiel und den Abstand zu einem Testspiel. Hinweis zum Entwurf: In einer normalen Woche bleiben nur Dienstag und Mittwoch, mit Spielen unter der Woche gibt es oft keinen Ersatztermin. Das bleibt so, bis die Reihenfolge der Spieltage nach Datum gilt. | ✅ behoben, 📌 Entwurf |

## EK. Prüfung von K05c, K05d, K06c/K09e und K06d ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 066a25b, f74e03d, 50542cb und c1ef342 gelesen (nichts ausgeführt). Kein blockierender Fehler, zwei mittlere. Prüfung EJ (K30f bis zu den Korrekturen EI) war am 23.11. an einem Netzwerkfehler abgebrochen und läuft neu.

**Ohne Befund:**

- Testspiele kommen nie bei `out.mine` an.
- Die eigene Seite stimmt auswärts und im Finale.
- `r.taktik` gibt es auch im Live-Spiel.
- Die Richtung des Kreislaufs beim Coup stimmt.
- `xpo` hat die Positionscodes, die `eignung` erwartet.
- Gleichschritt unberührt. `ausId` steht in beiden verglichenen Läufen.
- Alte Spielstände sind sicher.

Korrekturen auf `mitarbeit/popolupo-ek-korrekturen` (auf K06d).

| # | Befund | Status |
|---|---|---|
| EK1 | **Mittel: Verletzte zählten als früh ausgewechselt.** Der Co-Trainer nimmt Verletzte sofort vom Platz, „Handschlag verweigert“ hätte dann von einer Diva erzählt, die verletzt ging. Jetzt zählen Verletzte (`r.inj`) nicht. | ✅ behoben |
| EK2 | **Mittel: Spiele unter der Woche gingen verloren.** Der Merker hielt nur das letzte Spiel, die Karten prüfen montags. Das Ligaspiel am Wochenende überschrieb Pokal- und Europapokalspiele. Jetzt hält `S.letzte` die Spiele der letzten 7 Tage (höchstens 4), die Auslöser schauen in alle. | ✅ behoben |
| EK3 | Der Merker überlebte einen Vereinswechsel. Jetzt trägt er deinen Verein (`t`) und gilt nur für ihn. | ✅ behoben |
| EK4 | Jedes Tor der Verlängerung galt als „spät“. Jetzt ab Minute 88 bis 90 oder ab Minute 118. | ✅ behoben |
| EK5 | Bei Hin- und Rückspiel sagt das einzelne Spiel nichts über das Weiterkommen. Last-Minute-Drama jetzt vorläufig nicht in Relegation und Europapokal. | ✅ behoben, vorläufig |
| EK6 | Der Taktik-Coup zählte auch einen Stil, den der Co-Trainer gewählt hatte. Jetzt nur ohne Automatik des Stils. | ✅ behoben |
| EK7 | Der Zähler `p.pfal` veraltete und zählte auch Kurzeinsätze. Jetzt erst ab der Mindestzeit für eine Note. Ein Zähler älter als 28 Tage beginnt neu (`p.pfalT`), die Karte verlangt einen frischen Zähler. Nicht behoben: Bei einer Kette von Wechseln (A für B, dann B für C) bekommt A in `xpo` die Position „ZM“ (vorhandener Fehler in der Engine). Die Korrektur verschiebt die Anteile in `xpo` für alle Vereine und gehört zu einem Schritt mit Testlauf. Seit 24.11. behoben (Zweig `mitarbeit/popolupo-engine-kettenwechsel`): Die Wechsel werden rückwärts abgearbeitet, Test am Ende von `tests/live.js`. | ✅ behoben (ungetestet) |

## EL. Prüfung der Korrekturen EK und EJ ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat ba1811d und 994a64c gelesen (nichts ausgeführt). Kein Fehler in der Spiellogik. Ein mittlerer Fund in einem Test, drei niedrige.

**Ohne Befund (im Code nachgeprüft):**

- **EK1 bis EK5:** Jeder Test würde mit dem alten Code scheitern.
- **EK2:** Die Karten prüfen vor den Spielen des Tages, jedes Spiel zählt genau einmal.
- **EK6, EK7:** Der Bereich `stil` existiert. `xpo[3]` sind die Minuten.
- **EJ1 bis EJ4:** stimmen, auch der Index von `S.teams` gleich `VEREINE`.
- **Gleichschritt und Projektregeln:** unberührt.

Korrekturen auf `mitarbeit/popolupo-el-korrekturen` (auf K25f).

| # | Befund | Status |
|---|---|---|
| EL1 | **Mittel: Der Test K13d unterschied EI3 immer noch nicht vom alten Code.** Findet der neue Code einen Tag, findet der alte denselben. Jetzt rückt der Test das nächste eigene Ligaspiel auf drei Tage plus einen nach dem alten Termin und erwartet „kein Ersatztermin“. Neu geprüft wird auch die Lage aus EI4: Ein Supercup am Vortag versperrt das Ligaspiel nicht mehr. | ✅ behoben |
| EL2 | K06 §8 nannte die Bedingungen aus EK6 (nur ohne Stil-Automatik) und EK7 (ab 20 Minuten, Verfall nach 28 Tagen) nicht. Ergänzt. | ✅ behoben |
| EL3 | Kommentare nannten noch `S.letzt` statt `S.letzte` und beim Wettskandal noch die Transferliste. Der Rückfall auf `S.letzt` aus alten Spielständen griff wegen des Filters auf den Verein nie und ist gestrichen. In der laufenden Woche fehlen dann die Spielkarten, harmlos. | ✅ behoben |
| EL4 | Testlücken: EK6 (Stil-Automatik) und die 28-Tage-Grenze aus EK7 waren ungetestet, `tests/README.md` nannte den Fall EK nicht. Neuer Fall EL in `tests/karten.js`, README ergänzt. | ✅ behoben |

## EM. Prüfung von K25f und der Korrekturen EL ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 524411c und bda526c gelesen (nichts ausgeführt). Ein hoher Fund, ein Syntaxfehler im Test, dazu zwei niedrige.

**Ohne Befund:**

- **Formel gegen K25 §5.6:** Bereiche, Gewichte, Ligaschnitt ohne zweite Mannschaften und Rundung stimmen.
- **Tabelle in §5.6:** Alle Werte und Aussagen sind von Hand nachgerechnet.
- **Würfel und Gleichschritt:** Die Zahl der Würfe bleibt gleich, der Gleichschritt ist unberührt.
- **Randfälle:** Plätze 0, Ligaschnitt 0 und alte Spielstände sind abgesichert.
- **Reste:** Keine Reste von `traditionsverein` oder `tradition:false` im Code.
- **Korrekturen EL:** Die Tests unterscheiden jetzt wirklich vom alten Code, die Kommentare stimmen.

Korrekturen auf `mitarbeit/popolupo-em-korrekturen` (auf den Korrekturen EL).

| # | Befund | Status |
|---|---|---|
| EM1 | **Hoch: Syntaxfehler in `tests/marketing.js`.** Fall 1 deklarierte `w` zweimal im selben Block (Wirkung und zweite Welt), Node hätte die ganze Datei abgelehnt. Die Wirkung heißt jetzt `wk`. | ✅ behoben |
| EM2 | An der Grenze „ausverkauft“ (97 %) sprang die Fankultur hart: Freiburg (96,5 %) mit 170 Fans mehr von 69 auf 78. Die Karte zeigte gerundet „97 %“, obwohl die Grenze nicht erreicht war. Jetzt steigt die Untergrenze der Zugkraft stufenlos von 93 % bis 97 % (`ausverkauft:[0.93,0.97]`). Die Karte rundet ab und schreibt ab 97 % „ausverkauft“. Neue Werte: Freiburg 75, Heidenheim 59, Kiel 56, Osnabrück 46 (vorher 69, 42, 43, 42), die übrigen unverändert. | ✅ behoben, vorläufig |
| EM3 | Die Schwelle 0,5 für die Meldung „Kurve“ stand als Zahl im Code. Jetzt `RMK.fankultur.kurve`. | ✅ behoben |

## EN. Prüfung der Korrekturen EM und von K27e ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat db519e4 und b07996e gelesen, nichts ausgeführt. Die Fankultur hat er mit einem eigenen Perl-Skript nachgerechnet. Kein Fehler in der Spiellogik, fünf niedrige Funde.

**Ohne Befund:**

- **Werte nach EM2 stimmen:** Freiburg 75 (Abwerben −5,5), Heidenheim 59, Kiel 56, Osnabrück 46, alle anderen unverändert.
- **`daten/regeln.js`:** Kein Kommentar schluckt Code.
- **K27e:** gerechnet beim Ziel, das Gedächtnis bleibt unverändert, Grenzen nach der Multiplikation.
- **Tests:** Die neuen Tests scheitern mit dem alten Code.
- **Gleichschritt:** unberührt.

Korrekturen auf `mitarbeit/popolupo-en-korrekturen` (auf K26f).

| # | Befund | Status |
|---|---|---|
| EN1 | Im Marketing-Kasten fehlte seit EM2 das Leerzeichen nach dem Komma („der Plätze,2,3 Mitglieder“). | ✅ behoben |
| EN2 | Die stufenlose Grenze aus EM2 war ungetestet. Fall K25f prüft jetzt Freiburg zwischen 72 und 77 und dass 170 Fans mehr höchstens 4 Punkte ändern, mit harter Grenze waren es 9. | ✅ behoben |
| EN3 | Der Fall K27e nahm Union, das genau auf 80 liegt (roh 79,96). Jetzt Dortmund (100). | ✅ behoben |
| EN4 | **Schon seit U16:** Anlässe der Fanstimmung verblassten nie ganz (Rundung auf eine Stelle blieb bei −0,4 oder 0,5 hängen). Mit K27e stand dann der Faktor der Fankultur für immer in der Anzeige. Jetzt geht ein Anlass bis ±0,5 auf 0 (`RFS.anlassMin`). Getestet in Fall K27e. | ✅ behoben |
| EN5 | K27 §5.4b sagte, die Fanstimmung der Computer-Vereine wirke nirgends. Seit K23b/K23c wirkt sie auf ihre Heimeinnahmen, seit U12i auf die Präsidentenwahl. K20 §5.3 nannte K27e nicht. Beides berichtigt. | ✅ behoben |

## EO. Prüfung von K06e, K15e, K26f und der Korrekturen EN ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 9e16a38, 6294b81, 4bd2343 und 7ae50b5 gelesen (nichts ausgeführt). Kein hoher oder mittlerer Fund, sieben niedrige.

**Ohne Befund (im Code nachgeprüft):**

- **Tore in der Engine:** `art` ist `ecke`, `freistossFlanke`, `freistoss`, `elfmeter` oder der Schusstyp. Eigentore gibt es nicht, das Elfmeterschießen zählt nicht.
- **Zählung K06e:** Nur Ligaspiele haben `r.lg`, auch live. Die Halbserie wechselt nach Spiel 17 (bei 34 Spieltagen). Jobwechsel, neue Saison und alte Spielstände sind abgedeckt.
- **Klage K26f:**
  - `ab` bleibt die Kennung des Projekts.
  - Alle Leser von `ab` und `bis` rechnen die Klage mit.
  - Der Vereinswechsel räumt die Baustelle.
- **`fanVerblasst`:** gleich für alle Vereine. Die Fälle 3, 5 und 10 halten.
- **Gleichschritt:** unberührt.
- **Tests:** Alle neuen Tests scheitern mit dem alten Code.

Korrekturen auf `mitarbeit/popolupo-eo-korrekturen` (auf K19e).

| # | Befund | Status |
|---|---|---|
| EO1 | In K33 stand „VerzÃ¶gerung“, ein Kodierungsfehler aus einem Perl-Einzeiler. | ✅ behoben |
| EO2 | Die Schwelle „mindestens eine Woche Genehmigung übrig“ stand als 7 im Code. Jetzt `REGELN.karten.stadion.anwohnerRest`. | ✅ behoben |
| EO3 | „Streit nach Kritik“ erkannte die Kritik nur am Datum. Kritik ohne Streit und danach Streit nach Lob am selben Tag hätte die Karte ausgelöst. Jetzt merkt das Gespräch das Thema des Streits (`p.streitT`). Test K15e. | ✅ behoben |
| EO4 | „Lärmschutz bezahlen“ änderte am Bau nichts. Beim Baubeginn konnten trotzdem Auflagen für Lärmschutz kommen, man hätte doppelt bezahlt. Zudem zahlte die Automatik ungefragt. Jetzt entfallen die Auflagen (`bauAuflage`), und die Automatik lässt es auf die Klage ankommen. Test K26f. | ✅ behoben |
| EO5 | Test K06e prüfte nur den Faktor, nicht die Wirkung im Spiel. Jetzt prüft er `stdF` in `spielAnlegen`: dein Verein 0,95, der Gegner 1. | ✅ behoben |
| EO6 | In `letztesSpielMerken` stand der K06e-Block zwischen dem Kommentar zu K06d und dessen Code. Umgestellt. | ✅ behoben |
| EO7 | Die Feldliste von `S.constr` in `stadion.js` nannte `zuschuss` und `klage` nicht. Die README nannte die Freiburg-Prüfung aus EN2 nicht. Beides ergänzt. | ✅ behoben |

## EP. Prüfung von K16e, K19e und der Korrekturen EO ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat b957f3b, 2ddcb86 und ba0974c gelesen, nichts ausgeführt. Kein hoher Fund, zwei mittlere, vier niedrige.

**Ohne Befund:**

- **Saisonzählung K16e:** `stabExSpieler` läuft vor `S.season++`. Damit passt „seit höchstens einer Saison“.
- **`statSumme().ver`:** ohne Zufall.
- **K19e:** Alle Aufrufer von `wechselInteresse` gehören nur zu deinem Verein. Computer- und Automatik-Käufe nutzen es nicht.
- **Gleichschritt:** In 5a ist niemand 60 Spiele beim Verein.
- **`spielAnlegen`:** gibt `G.Ss` zurück, `stdF` wird beim Anlegen gesetzt.
- **EO-Korrekturen:** stimmen.

Korrekturen auf `mitarbeit/popolupo-ep-korrekturen` (auf K18f).

| # | Befund | Status |
|---|---|---|
| EP1 | **Mittel: „Ihn in den Stab holen“ prüfte die Lernstufe nicht.** Der Bereich `stab` ist erst ab Stufe 3 frei, Karten kommen ab Stufe 1. Jetzt stellt die Wirkung nur ein, wenn der Bereich frei und nicht in der Automatik ist. Eingestellt wird über `stabAnstellen`, das auch das Einstellen von Hand nutzt. Der Vertrag steht als `einstellenJahre` in den Regeln. Ist der Ex-Spieler inzwischen woanders angestellt, sagt die Meldung das jetzt richtig. Test K16e. | ✅ behoben |
| EP2 | **Mittel: Rückkehr aus der eigenen Leihe galt als Heimkehr.** `leiheEnde` ruft `neuzugang` auch für deinen verliehenen Spieler auf. Ein Stammspieler mit 60 Spielen brachte nach der Leihe „… kehrt zurück!“ und Fans +2. Jetzt übergibt `leiheEnde` `ausLeihe`, dann keine Heimkehr. Neuer Fall in `tests/leihe.js`. | ✅ behoben |
| EP3 | Im Test K16e war die Rolle nach dem Einstellen voll. Die Sperre über `gefragt` wurde deshalb nie wirklich geprüft. Jetzt wird der Platz vorher wieder frei. | ✅ behoben |
| EP4 | Im Test K26f stand `erlassen` nicht in der Meldung. Ergänzt. | ✅ behoben |
| EP5 | K19 und `vertraege.js` sprachen von einer „Karriere vor dem Spielstand“, die gibt es nicht. Gezählt wird ab Spielbeginn. Dazu nennt K19 jetzt `spielerLehntAb`, und der Kommentar zu `gespraech` in den Regeln nennt `p.streitT`. | ✅ behoben |
| EP6 | `heimkehrAb` und `exSpieler.vereinAb` waren Kopien der 60 Spiele des Publikumslieblings. Jetzt gilt `fanstimmung.ident.lieblingSpiele` direkt. Die 1 Saison der Karte steht als `kapitaenSaisons` in den Regeln. | ✅ behoben |

## EQ. Prüfung von K18f und der Korrekturen EP ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 44e47a8 und f84c6af gelesen, nichts ausgeführt. Ein mittlerer Fund (aus der Korrektur EP1), sieben niedrige.

**Ohne Befund:**

- **Auslöser und Karte K18f:** stimmen. Die Schleife im Test endet, die längste Folge ohne Jugendscout ist 6 lang.
- **`stabAnstellen`:** verhält sich wie vorher.
- **`neuzugang`:** Nur `leiheEnde` braucht `ausLeihe`.
- **Reste von `heimkehrAb` und `vereinAb`:** keine im Code.
- **Gleichschritt:** unberührt.

Korrekturen auf `mitarbeit/popolupo-eq-korrekturen` (auf den Korrekturen EP).

| # | Befund | Status |
|---|---|---|
| EQ1 | **Mittel: Die Korrektur EP1 lehnte auch bei freiem Stab in der Automatik ab.** Nach dem Aufstieg steht jeder neu freie Bereich zunächst in der Automatik. Die Karte lehnte dann ab, setzte aber `gefragt`, und der Ex-Spieler war für immer weg. Jetzt wie `darf`: Nur ein gesperrter Bereich verhindert das Einstellen, die Automatik wird ausgeschaltet. `gefragt` gibt es nur nach einer endgültigen Antwort. Test K16e. | ✅ behoben |
| EQ2 | K18 und K26 nannten die Kartenbeträge als Beträge der 1. Liga. Der Katalog gilt aber für die 3. Liga (× 4 in der 1. Liga). Der Lärmschutz kostet jetzt 50.000 € in der 3. Liga (200.000 € in der 1.) statt 150.000 € (600.000 €). | ✅ behoben |
| EQ3 | Der Test K18f prüfte einen guten Scout eines anderen Gebiets und einen schwachen Jugendscout nicht wirklich. Jetzt nacheinander: kein guter Scout, guter Inlandsscout, schwacher Jugendscout (alle ohne Karte), dann der gute. | ✅ behoben |
| EQ4 | Der Fall EP2 in `tests/leihe.js` prüfte nicht, ob das Verleihen geklappt hat. Ergänzt. | ✅ behoben |
| EQ5 | `talentEntdeckt` stürzte bei sehr alten Spielständen ohne `S.stab` ab. Jetzt `null`. | ✅ behoben |
| EQ6 | Der Testplan nannte `leihe.js` nicht, die README nannte EP2 und die Sperre bei K16e nicht. Ergänzt. | ✅ behoben |
| EQ7 | `stabEinstellen` hatte eine ungenutzte Variable. Schon vorher: `stabVerlaengern` rechnete mit festen Zahlen. Jetzt `einstellenJahre` und `verlaengernGehalt` aus den Regeln. | ✅ behoben |
| EQ8 | Der Kartentext „Dein Jugendscout {mitarbeiter}“ wurde zu „Dein Jugendscout Name (Scout)“. Jetzt „Dein Scout {mitarbeiter}“. | ✅ behoben |

## ER. Prüfung der Korrekturen EQ und von K30g ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 935189f und 3e0dcea gelesen, nichts ausgeführt. Kein hoher oder mittlerer Fund, sechs niedrige.

**Ohne Befund:**

- **Klammern in `stabHolen`:** mit einem Perl-Zähler nachgezählt.
- **`gefragt`:** Die Karte kommt bei gesperrtem Stab nur bis `kapitaenSaisons` wieder.
- **Tests K16e, K18f und EP2:** Sie scheitern mit dem alten Code, die Schleife endet.
- **Punktabzug:** Er wird nur in `table()` gelesen und gilt für das Archiv, die ewige Tabelle sowie Auf- und Abstieg vor dem Saisonwechsel. Er hängt an der Saison.
- **Gleichschritt:** unberührt.

Korrekturen auf `mitarbeit/popolupo-er-korrekturen` (auf U12m).

| # | Befund | Status |
|---|---|---|
| ER1 | Der Punktabzug konnte zwischen den Relegationsspielen 2./3. Liga kommen. Dann hätte das Rückspiel ein anderer Verein bestritten als das Hinspiel. Jetzt nicht mehr nach dem letzten Spieltag der 3. Liga (`ligaFertig(3)`). Bei der Insolvenz am 1.6. gab es dasselbe schon länger. Seit dem Nachtrag gilt ihr Abzug nach dem letzten Spieltag für die neue Saison, bei dir und bei den Computer-Vereinen (Test in `tests/finanzen.js`, seit ES1 sofort gebucht statt aufgeschoben). | ✅ behoben |
| ER2 | „Höchstens einmal in zehn Jahren“ stimmte nicht. `sperrTage` sperrt nur denselben Spieler beim selben Verein. Jetzt sperrt `S.skandal3` mit `RKT.skandal.abstand` (10 Saisons) für alle. Die Stufe selten ergibt etwa einmal in 100 Saisons. | ✅ behoben |
| ER3 | Über der Info-Grenze der Woche wurde der Abzug ohne Meldung gebucht. Neues Katalogfeld `immer`, die Karte wird immer gemeldet. | ✅ behoben |
| ER4 | Der Test K30g stürzte ab, wenn der Auslöser nichts fand, und prüfte den Katalogeintrag nicht. Jetzt über `kartenZeigen`, abgesichert, dazu ER1 und ER2. | ✅ behoben |
| ER5 | Die Karte „Ehemaliger Kapitän“ zählte die Lizenz-Aufgabe „Mitarbeiter eingestellt“ nicht. Jetzt wie beim Einstellen von Hand. | ✅ behoben |
| ER6 | Wer den Ex-Spieler vorher von Hand eingestellt hatte, bekam „hat anderswo zugesagt“. Jetzt „ist schon in deinem Stab“. | ✅ behoben |

## ES. Prüfung von U12m, der Korrekturen ER und des Aufschubs der Insolvenz ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat c6bf417, 0e4656a und 7823165 gelesen, nichts ausgeführt. Ein mittlerer Fund, vier niedrige.

**Ohne Befund:**

- **U12m:** Formel und Beispiele stimmen: Union 3,24, Schalke 3,28 und Köln 3,10 Mitglieder je Platz ergeben 1,5, Leipzig 0,51.
- **Testwerte:** bleiben in den Grenzen.
- **`manipulation3`:** Die Wächter stehen vor dem Würfel.
- **Feld `immer`:** stimmt.
- **`stabHolen` mit `aufgabe`:** wie `darf`.
- **Test K30g:** stimmt.
- **`ligaFertig`:** bekommt nie Liga 4.
- **Gleichschritt:** unberührt.

Korrekturen auf `mitarbeit/popolupo-es-korrekturen` (auf den Korrekturen ER).

| # | Befund | Status |
|---|---|---|
| ES1 | **Mittel: Der Aufschub der Insolvenz aus ER1 konnte einfrieren.** Ein Drittligist mit Aufschub, der in die Regionalliga absteigt, wird dort nicht mehr geprüft. Zähler und Schulden blieben stehen, Jahre später nach dem Wiederaufstieg kam sofort der Abzug. Jetzt kein Aufschub mehr: Nach dem letzten Spieltag kommt die Insolvenz wie sonst, mit sofortigem Schuldenschnitt, nur der Abzug geht in `S.abzug` der nächsten Saison (`insolvenzSaison`). Test angepasst. | ✅ behoben |
| ES2 | Die Doku sprach vom „nächsten Monatsersten“, tatsächlich wäre es erst der 1. August gewesen. Mit ES1 entfällt der Aufschub, die Texte nennen jetzt den Abzug in der neuen Saison. | ✅ behoben |
| ES3 | Die Anzeigegrenze 0,05 für das Wahlgewicht stand im Code. Jetzt `wahl.anzeigeAb`. | ✅ behoben |
| ES4 | Der Testtext sagte „Fans 90“, gerechnet wird mit 80. | ✅ behoben |
| ES5 | Während eines Tribünenbaus fehlen 3.000 Plätze in `t.cap`, das hob kurz die Mitglieder je Platz (Wahlgewicht, auch Dauerkarten-Vorkaufsrecht). Neu `kapOhneBau` für beide. | ✅ behoben |

## ET. Prüfung der Korrekturen ES ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 6d359b5 gelesen, nichts ausgeführt. Fünf niedrige Funde.

**Ohne Befund:**

- **„Einmal je Saison“ ohne Jobwechsel:** Nach dem letzten Spieltag liegt nur der 1.6., eine zweite Insolvenz ist unmöglich.
- **Auf- und Abstieg:** Der Abzug wirkt in der neuen Liga.
- **Phase:** Geprüft wird nur in der Phase `play`.
- **Ladereihenfolge:** keine Probleme.
- **`kapOhneBau`:** Nur dein Verein baut mit Bauzeit, ein Abriss existiert nicht.
- **Gleichschritt:** unberührt.

Korrekturen auf `mitarbeit/popolupo-et-korrekturen` (auf den Korrekturen ES).

| # | Befund | Status |
|---|---|---|
| ET1 | Bei deinem Verein stand die Sperre „einmal je Saison“ nur in `S.lzp.ins`, und das löscht der Jobwechsel. Seit ES1 bucht der 1.6. schon in die nächste Saison. Übernimmst du dann einen Verein, der am 1.6. insolvent wurde, war eine zweite Insolvenz in derselben Saison möglich, auch umgekehrt. Jetzt setzt und prüft auch `insolvenzPruefen` `t.fins`. | ✅ behoben |
| ET2 | Bei einem Abstieg in die Regionalliga verfällt ein Abzug für die neue Saison, denn dort gibt es keine Tabelle. In K23 festgehalten, vorläufig hingenommen. | ✅ dokumentiert, vorläufig |
| ET3 | ES5 war unvollständig. Auch die Fankultur (`fankulturTeile`) und die Obergrenze der Fans beim Saisonwechsel (`saison.js`) rechneten mit den Plätzen ohne Bau. Jetzt beide mit `kapOhneBau`. | ✅ behoben |
| ET4 | `ins` und `fins` hießen „Saison der letzten Insolvenz“, gemeint ist jetzt die Saison des Abzugs. Kommentar und K33 angepasst. | ✅ behoben |
| ET5 | ES5 und der Weg über deinen Verein in ES1 waren ungetestet. Neue Fälle in `tests/vorstand.js` (U12m) und `tests/finanzen.js`. | ✅ behoben |

## EU. Prüfung der Korrekturen ET und von K11g ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 74a07e5 und a41a498 gelesen, nichts ausgeführt. Ein mittlerer Fund, drei niedrige.

**Ohne Befund:**

- **`kapOhneBau`:** wird beim Laden nicht aufgerufen. Im Saisonwechsel ist `S.constr` noch dein Bau.
- **Vertrauen bei der Insolvenz:** 60 → 30 stimmt.
- **Leser von `l.bis`:** alle ohne Fehler. Rückzahlung gibt es keine.
- **`l.gesehen`:** kein zusätzlicher Zufall.
- **Karten:** Voreinstellungen, Geldstrafe und Sperrschlüssel stimmen.
- **Gleichschritt:** unberührt, ein Lager bucht nur die Oberfläche.

Korrekturen auf `mitarbeit/popolupo-eu-korrekturen` (auf K11g).

| # | Befund | Status |
|---|---|---|
| EU1 | **Mittel: Die Karte „Lagerkoller“ kam fast nie.** Ein Lager dauert 5 bis 10 Tage, der Koller beginnt erst an Tag 8, Karten kommen montags. Bei 7 Tagen (Voreinstellung) nie, bei 10 Tagen in etwa 3 % der Lager. Jetzt legt `lagerTag` die Karte am Tag des Kollers oder der Sichtung in die tägliche Kette (`kartenKetteHeute`), je Lager einmal (`kollerK`, `nachtK`). Die Karten sind Folgekarten aus dem Spielablauf (`nurKette`, `ausSpiel`). Katalogtest und `kartenpruefung.pl` erlauben dafür Folgekarten ohne Vorgänger. | ✅ behoben |
| EU2 | **Schon seit K23b:** Der Zähler der Monatserste unter dem Rahmen stand bei deinem Verein in `S.lzp.unter`, bei Computer-Vereinen in `t.fu`. Nach einem Jobwechsel stimmten beide nicht mehr, eine Insolvenz konnte nach einem Monat kommen. Jetzt zählt `t.fu` für alle Vereine. | ✅ behoben |
| EU3 | Die Tests prüften nicht, ob die Sperre aus ET1 eine zweite Insolvenz nach einem Jobwechsel verhindert, und ET3 (Fankultur beim Bau) gar nicht. Beides ergänzt (`tests/finanzen.js`, `tests/marketing.js`). | ✅ behoben |
| EU4 | K11 Nr. 11 nannte die Lager-Ereignisse noch als fehlend. K33 erklärte `fins` durch sich selbst. Die README nannte die ET5-Fälle nicht. Berichtigt. | ✅ behoben |

## EV. Prüfung der Korrekturen EU ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 3637fe6 gelesen, nichts ausgeführt. Kein hoher oder mittlerer Fund, acht niedrige.

**Ohne Befund:**

- **Reihenfolge:** `lagerTag` läuft vor `kartenKette` am selben Tag, `kartenKetteHeute` würfelt nicht.
- **Budget und Halt:** wie bei allen Ketten.
- **„Früher abreisen“:** lässt keine Einträge übrig.
- **Wochenpool:** filtert `nurKette` weiter heraus.
- **`t.fu`:** keine Doppelzählung, sonst las niemand `lzp.unter`.
- **Gleichschritt:** In 5a gibt es kein Lager. `kartenKette` läuft zwar, bekommt aber keine Einträge.

Korrekturen auf `mitarbeit/popolupo-ev-korrekturen` (auf den Korrekturen EU).

| # | Befund | Status |
|---|---|---|
| EV1 | Alte Spielstände: `S.lzp.unter` wurde mit EU2 ignoriert, `t.fu` deines Vereins konnte noch aus seiner Zeit als Computer-Verein stammen. Jetzt wird `L.unter` einmal nach `t.fu` übernommen. | ✅ behoben |
| EV2 | K30 §5.6 nannte die Ausnahme `ausSpiel` und den Weg über `kartenKetteHeute` nicht. Ergänzt. | ✅ behoben |
| EV3 | `kartenpruefung.pl` führte `ausSpiel`-Karten nicht als `nurKette`. Wäre so eine Karte Ziel einer Kette geworden, hätte das Werkzeug fälschlich gemeldet. Jetzt wird nur die Vorgänger-Prüfung übersprungen, wie im Katalogtest. | ✅ behoben |
| EV4 | Der Test K11g prüfte nur, dass die Karte gelegt wird, nicht, dass sie am selben Tag kommt. Die Nachtleben-Karte war ungetestet. Ein unvollständiges `S.karten` hätte `kartenKette` abbrechen lassen. Jetzt mit `karten()`, `kartenKette` und einem eigenen Nachtleben-Fall. | ✅ behoben |
| EV5 | `nachtleben(b)` las `b.lager` ohne Schutz. Jetzt `b&&`. | ✅ behoben |
| EV6 | `sperrTage` wirkt bei Kettenkarten nicht. Kommentar im Katalog. | ✅ behoben |
| EV7 | **Schon seit K11:** Beim Vereinswechsel blieb ein gebuchtes oder laufendes Trainingslager stehen und lief für den neuen Verein weiter. Jetzt räumt `takeJob` laufende und künftige Lager der Saison. | ✅ behoben |
| EV8 | Die README nannte den neuen Marketing-Fall nicht. Ergänzt. | ✅ behoben |

## EW. Prüfung der Korrekturen EV und von K27f ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat e05bb44 und eaba5a3 gelesen, nichts ausgeführt. Sieben niedrige Funde. Ohne Befund: EV1 (einmalige Übernahme), die übrigen Folgen von EV7 (Kette beim Jobwechsel leer, Kosten bezahlt), die Tests K11g und Nachtleben (`inj:0` aus `mkPlayer`), der Test K27f (Derbys innerhalb einer Liga gibt es), die Regeln.

Korrekturen auf `mitarbeit/popolupo-ew-korrekturen` (auf K27g).

| # | Befund | Status |
|---|---|---|
| EW1 | EV7 ließ beendete Lager der Saison stehen. Sie sperrten beim neuen Verein dieselbe Pause. Jetzt fallen alle Lager der Saison weg. | ✅ behoben |
| EW2 | Die Choreo prüfte nur das nächste Ligaspiel. Nach einer englischen Woche verdeckte das Spiel am Dienstag das Derby am Samstag. Jetzt zählen alle Heimspiele im Fenster. | ✅ behoben |
| EW3 | Der Test K27f prüfte nur die Extreme. Ergänzt: Fenster `choreoTage`, Schwelle `choreoAb`, ein Spitzenspiel ohne Derby. | ✅ behoben |
| EW4 | Der Test K11g ruft `kartenKette` von Hand auf und hängt so nicht an der Reihenfolge in `taeglichLauf`. Bewusst so gelassen: Ein ganzer Tageslauf im Kartentest wäre schwer und anfällig. Die Reihenfolge steht in K30 §5.6. | 📌 bewusst offen |
| EW5 | EV1 und EV7 waren ungetestet. Zwei neue Fälle in `tests/finanzen.js`. | ✅ behoben |
| EW6 | In K33 stand der K27f-Satz mitten im K11g-Satz. Umgestellt, dazu EV1 genannt. | ✅ behoben |
| EW7 | K27 nannte die Choreo noch als „noch nicht“. §5.4d sagte nichts zur fehlenden Presse, K11 nichts zum Lager beim Vereinswechsel. Ergänzt. | ✅ behoben |

## EX. Prüfung von K27g und der Korrekturen EW ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat d6fdf25 und 302bbf2 gelesen, nichts ausgeführt. Ein mittlerer und fünf niedrige Funde. Ohne Befund: der letzte Spieltag (verlegte Spiele behalten ihren Spieltag, er ist zeitgleich), die Sperre einmal je Saison, die Wirkung und ihr Betrag nach Liga.

Korrekturen auf `mitarbeit/popolupo-ex-korrekturen` (auf K16f).

| # | Befund | Status |
|---|---|---|
| EX1 | Der Spitzenspiel-Fall aus EW3 prüfte in der Testwelt nie etwas. FCB empfängt BVB schon am 8. Spieltag, vor `spitzeAb`, und der Fall galt dann als „übersprungen“. Jetzt sucht er alle Paare der oberen Plätze ohne Derby und scheitert, wenn er keines findet. | ✅ behoben |
| EX2 | In der 3. Liga zählte der rohe Tabellenplatz. Ein Dritter hinter einer zweiten Mannschaft bekam keine Karte, eine zweite Mannschaft auf Platz 2 schon. Jetzt gilt die Aufstiegsreihe ohne zweite Mannschaften (`aufstiegsReihe3`), eine zweite Mannschaft steigt nie auf. | ✅ behoben |
| EX3 | „Gerade noch gerettet“ hieß nur genau Platz 15 (3. Liga: 16). Wer am letzten Spieltag von Platz 17 auf 14 sprang, bekam nichts, wer seit Wochen auf 15 stand, schon. Jetzt: vor dem letzten Spieltag unter dem Strich, danach darüber. Neue Regelwerte `REGELN.karten.fans.platzsturm` (`aufstieg`, `unterStrich`). | ✅ behoben |
| EX4 | Über der Grenze für Info-Karten der Woche lief der Platzsturm stumm, in der 1. Liga gingen 80.000 € ohne Meldung ab. Jetzt `immer:true` wie bei `manipulation3`. | ✅ behoben |
| EX5 | Der Test K27g prüfte als „Mitte“ nur Platz 18 und hatte keinen positiven Fall für „gerettet“. Neu in der 1. Liga: gerettet, unten geblieben, echte Mitte, Liga nicht fertig, zu spät. Neu in der 3. Liga: Dritter mit und ohne zweite Mannschaft davor, zweite Mannschaft auf Platz 2. | ✅ behoben |
| EX6 | Der Lager-Test aus EW5 bestand auch mit dem alten Filter, weil das Lager noch nicht beendet war. Jetzt mit einem beendeten Lager dieser Saison und einem aus der Vorsaison, das bleiben muss. Dazu ein Fall für EW2: ein Heimspiel ohne Anlass zwei Tage vor dem Heim-Derby verdeckt die Choreo nicht. | ✅ behoben |

## EY. Prüfung von K16f und der Korrekturen EX ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 8e67149 und edd3c22 gelesen, nichts ausgeführt. Ein mittlerer und drei niedrige Funde. Ohne Befund: der Platzsturm in allen drei Ligen (Strich wie beim Saisonende, Punktabzug in beiden Tabellen gleich, verlegte Spiele, 3. Liga nach `aufstiegsReihe3`, `immer`), die neuen Tests (Tabellen nachgerechnet, die Fälle englische Woche und Lager fielen mit dem alten Code durch), ein Streit mit einem Mitarbeiter, der nicht mehr da ist, der Gleichschritt.

Korrekturen auf `mitarbeit/popolupo-ey-korrekturen` (auf K27h).

| # | Befund | Status |
|---|---|---|
| EY1 | Der Streit traf auch Scouts, die nicht über `stabQ` wirken, und die Einzeltrainingsplätze rechneten ohne den Streit. Jetzt streiten Scouts in der Karte nicht mit, `stabPlaetze` rechnet den Streit ein. Der Test prüft jetzt auch `stabQ`. | ✅ behoben |
| EY2 | Die Sperre hing am zuerst gezogenen Mitarbeiter. Dasselbe Paar konnte nach einem gelungenen Gespräch gleich wieder streiten, wenn der Würfel den anderen zuerst zog. Jetzt kommt das Paar sortiert. | ✅ behoben |
| EY3 | Der Faktor galt für jeden Verein. Nach einem Jobwechsel (offene Karte automatisch entschieden) oder einem Wechsel über K16c war der Stab eines Computer-Vereins schwächer. Jetzt nur bei `x.team===S.my`. | ✅ behoben |
| EY4 | Der Kommentar zum Platzsturm nannte noch den alten Strich, die Tabelle in K16 §8 „−10 %“. Beides angepasst, K16f erklärt die kleinere Wirkung (Sockel und Schwellen). | ✅ behoben |

## EZ. Prüfung von K16g, K27h und der Korrekturen EY ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 2ba03b1, b695aa0 und 64ea61e gelesen, nichts ausgeführt. Sechs niedrige Funde. Ohne Befund: der absolute Tag im Protokoll der Trainerwechsel (auch im Sommer), der eigene Strom für den neuen Cheftrainer, Trainerpool, Lieblingsstil und Ablöse, der Gehaltsrahmen mit dem Stab, offene Karten mit einem Mitarbeiter, der weg ist, das Fan-Gespräch mit Lernstufe und ohne doppeltes Gespräch, Computer-Vereine und K16c nach EY3, alle Namen in den Tests.

Korrekturen auf `mitarbeit/popolupo-ez-korrekturen` (auf U12n).

| # | Befund | Status |
|---|---|---|
| EZ1 | Seit EY2 hing die Sperre an der kleineren Nummer des Paars, nicht am Paar. Jetzt stehen beide Nummern im Schlüssel. | ✅ behoben |
| EZ2 | Nach „Ziehen lassen“ konnte für denselben Trainerwechsel noch ein Angebot kommen, das deinen früheren Co-Trainer nach wenigen Tagen wieder in den Pool schickte. Jetzt nicht, wenn dort schon dein früherer Co-Trainer sitzt. | ✅ behoben |
| EZ3 | Wechselst du selbst zu dem Verein, entschied der Jobwechsel die offene Karte noch für den alten Verein. Ohne Freigabe ging der Co-Trainer zum Verein, der dich gerade holt, und landete gleich im Pool. Jetzt kennt der Jobwechsel sein Ziel, das Angebot gilt dann nicht mehr. | ✅ behoben |
| EZ4 | Ein mitgenommener Mitarbeiter trug den Streit zum neuen Verein. Jetzt endet er beim Mitnehmen. Dass der Partner allein weiterstreitet, wenn einer über K16c oder K16g geht, steht in K16. | ✅ behoben |
| EZ5 | Der neue Cheftrainer bekam ein zufälliges Alter statt seines Alters aus dem Stab. | ✅ behoben |
| EZ6 | Tests: Die Einzeltrainingsplätze im Streit waren ungeprüft. Der Gehaltsrahmen war im Test nicht erzwungen, „ohne Freigabe geht er“ und „Auf den Vertrag pochen“ fehlten. Alles ergänzt. | ✅ behoben |

Nebenbei geprüft: Eine Warteliste für Dauerkarten (K27 „Noch nicht“) käme mit den heutigen Werten nie vor, die Nachfrage erreicht höchstens 80 % der Plätze. Zurückgestellt, Begründung in K27 §5.2.

## FA. Prüfung von K19f, U12n und der Korrekturen EZ ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat c90038f, 5256099 und 7b89219 gelesen, nichts ausgeführt. Ein mittlerer und fünf niedrige Funde. Ohne Befund: die Kaufbarkeit bei K19f (Ausland, Leihe, vereinbarte Wechsel, Jugend), die Laufzeit des Auslösers, alle Folgen des Wechsels bei U12n (Station, keine Abfindung, kein Rufverlust, das Ultimatum endet), kein offenes Angebot nach Entlassung oder Saisonende, `KARTEN_ZIEL` mit try/finally, der Gleichschritt, die Namen in den Tests.

Korrekturen auf `mitarbeit/popolupo-fa-korrekturen` (auf K07g).

| # | Befund | Status |
|---|---|---|
| FA1 | Der Nachlass aus einer Karte stand als fester Betrag in der Verhandlung und verfiel nie, auch nicht nach Jahren oder einem Jobwechsel. Jetzt ein Anteil mit Frist (60 Tage) und Verein (`nlF`, `nlBis`, `nlMy`), angewandt in `forderung`. Gilt auch für den lachenden Dritten (K30c). | ✅ behoben |
| FA2 | „Spieler will nur zu dir“ konnte einen Spieler deiner eigenen Zweiten nennen. Jetzt nicht die eigene Zweite und keine dorthin abgestellten Profis. | ✅ behoben |
| FA3 | Der Schutz aus EZ3 fehlte bei „Mitarbeiter abgeworben“ (K16c). Jetzt auch dort. | ✅ behoben |
| FA4 | Mit Transfersperre kam „Spieler will nur zu dir“ trotzdem. Jetzt nicht. | ✅ behoben |
| FA5 | Tests: `x4` fehlte in der Bedingung, der Schlüssel der Sperre war ungeprüft, der Nachlass nach einem Abbruch auch. Der Schlüssel ist jetzt eine eigene Funktion (`kartenSchluessel`) und geprüft. Der Test zum lachenden Dritten vergleicht das Gegenangebot mit der Forderung im Moment des Angebots. | ✅ behoben |
| FA6 | K28 führte die Rettung noch unter „Noch nicht“, zwei Kommentare nannten §5.13 statt §5.13a. Berichtigt. Dazu K16 §11 und K12b auf den Stand gebracht. | ✅ behoben |

## FB. Prüfung von K29m, K07g, der Doku K30 §8.4 und der Korrekturen FA ohne Laufzeit (23. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 7b89219..b1a0cec gelesen, nichts ausgeführt. Zwei mittlere und sieben niedrige Funde. Ohne Befund: bei K29m der Strom, das Zeitfenster montags ohne Lücke und ohne Doppel, verlegte Spiele, nur Liga; bei K07g die Positionen aus `slotsVerein`, Minuten mit Verlängerung, keine Umschulung in der Automatik; bei FA `nachlassFaktor`, die Gerüchte, `askPrice`, `mitbieter`, die Transfersperre; die Doku K30 §8.4 (79 Karten), K33, K36 Nr. 177 und 178.

Korrekturen auf `mitarbeit/popolupo-fb-korrekturen` (auf K13e). Die Sitzung brach am 23.11. mitten in den Korrekturen ab (Fehlalarm des Virenscanners), die Teständerungen zu FB1 und FB2 sind am 24.11. neu geschrieben.

| # | Befund | Status |
|---|---|---|
| FB1 | Der Test erwartete für den Schlüssel der Sperre mit Spieler `'x:7:'`, der Code liefert richtig `'x:7:3'` (Karte:Spieler:Verein). Erwartung und Kommentar berichtigt. | ✅ behoben |
| FB2 | FA1 war unvollständig: Ein Gegenangebot, das unter dem Nachlass entstand, galt nach der Frist und nach einem Jobwechsel weiter. Jetzt tragen Gegenangebote `fMy` und `fNl`, geprüft in `gegenGilt` (Forderung, Anzeige, Übersicht der Verhandlungen, Gerüchte). | ✅ behoben |
| FB3 | Alte Spielstände behielten den festen Nachlass in `f`. Jetzt `verhUmstellen` beim Laden. | ✅ behoben |
| FB4 | K07 sagte „auch Testspiele“, `testspielNach` rief `umschulungEinsatz` aber nicht auf. Aufruf ergänzt, die Doku stimmt damit. | ✅ behoben |
| FB5 | Ein Einsatz zählte je nach Wochentag halb oder voll, und ein Einsatz ohne Fortschritt (verletzt, Umschulung nicht mehr möglich) verbrauchte die 7 Tage. Jetzt immer voll, die Sperre nur bei echtem Fortschritt. | ✅ behoben |
| FB6 | Verkaufte und verliehene Spieler schulten beim neuen Verein weiter um. `vertragEnde` und `verleihen` löschen `um` und `umE`. | ✅ behoben |
| FB7 | K29 und das Entwicklungsprotokoll sagten, in beiden Welten aus 5a passiere dasselbe. Die Sticheleien laufen dort aber in verschiedenen Ligen. Umformuliert: `bild` bleibt trotzdem gleich. | ✅ behoben |
| FB8 | Die Sätze passten unter Computer-Trainern nicht („morgen“ bei bis zu 7 Tagen, „Wir fahren da hin“ vom Heimtrainer). Eigene Sätze in `PRESSE.kiSticheleien`. | ✅ behoben |
| FB9 | Der Test K29m konnte an anderen Spielen im Zeitfenster scheitern. Jetzt zählt nur die Meldung zu genau diesem Derby, `ki.max` ist im Test hoch. | ✅ behoben |

## FC. Prüfung von K13e und der Korrekturen FB ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat b1a0cec..ca8c6bc gelesen, nichts ausgeführt. Ein mittlerer Fund (älter als der Diff) und sechs niedrige, kein Laufzeitfehler. Ohne Befund: der Ablauf von K13e (`pokalRotation` vor `letztesSpielMerken`, nur Ligaspiele setzen `S.ligaXI`, `xi` auch im Live-Spiel), alle Stellen, die `v.f` lesen oder setzen, die Tests der Korrekturen FB (Zahlen nachgerechnet), der Gleichschritt 5a, Namen, Zufall und Zahlen.

Korrekturen auf `mitarbeit/popolupo-fc-korrekturen` (auf den Korrekturen FB).

| # | Befund | Status |
|---|---|---|
| FC1 | Älter als der Diff: Die Fristen der Verhandlungen (`pause`, `druck`, `einig.bis`, `konk.bis`), die Vertagung der Vertragsgespräche und der Tag des letzten Vertragsgesprächs stehen in Saisontagen, `S.tag` beginnt jede Saison neu. Ein Abbruch im Mai sperrte so die ganze nächste Saison, eine alte Einigung lebte wieder auf. Jetzt rücken sie beim Saisonwechsel um die Länge der alten Saison zurück (`fristenSaisonwechsel`). | ✅ behoben |
| FC2 | FB6 war lückenhaft: Nach einem ausgelaufenen Vertrag, einer beendeten Leihe und deinem Jobwechsel schulte der Spieler weiter um. Jetzt löscht die Woche die Umschulung bei jedem, der nicht bei dir ist, und Einsätze zählen nur bei dir. | ✅ behoben |
| FC3 | Eine Einigung über die Ablöse galt nach deinem Jobwechsel weiter, samt Nachlass des alten Vereins. Sie verfällt jetzt beim Jobwechsel (`verhJobwechsel`). | ✅ behoben |
| FC4 | Der Import eines Spielstands rief `verhUmstellen` nicht auf, und Gegenangebote aus Spielständen vor FB galten ohne Bindung. Beides ergänzt. | ✅ behoben |
| FC5 | Ein Gegenangebot unter dem Nachlass überschrieb ein älteres ohne Nachlass, nach der Frist galt die volle Forderung. Jetzt gilt danach wieder das ältere (`fAlt`). | ✅ behoben |
| FC6 | In der 1. Liga liegt die 1. Pokalrunde vor dem Ligastart, die Rotation griff dort nie. Ohne Ligaspiel dieser Saison zählt jetzt die beste Elf. | ✅ behoben |
| FC7 | Drei Sätze in K29 und K13 passten nicht mehr zum Code. Berichtigt. | ✅ behoben |

## FD. Prüfung des Doku-Abgleichs K15/K17 und der Korrekturen FC ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat ca8c6bc..32c234b gelesen, nichts ausgeführt. Ein hoher und ein mittlerer Fund, beide älter als der Diff und von derselben Art wie FC1, dazu drei niedrige. Ohne Befund: Vorzeichen und Größe von `dt` in `fristenSaisonwechsel`, die übrigen Felder mit Saisontagen (`S.kiAbw`, `S.kapFrei`, `S.verfahren` u. a.), `gegenFrist`, FC2 bis FC6 samt Tests, Gleichschritt 5a, Doku K07, K13, K15, K17, K29, K33.

Korrekturen auf `mitarbeit/popolupo-fd-korrekturen` (auf K09h).

| # | Befund | Status |
|---|---|---|
| FD1 | **Hoch, älter als der Diff:** Der Kater nach „Spiel der Saison“ (`t.kater`, Saisontag) rückte beim Saisonwechsel nicht mit. Wer im Mai ein wichtiges Spiel hatte (Relegation, Pokalfinale, Halbfinale), spielte die ganze nächste Saison mit −4,5 %, Computer-Vereine eingeschlossen. `fristenSaisonwechsel` rückt `kater` jetzt bei allen Vereinen mit, auch bei den Auslandsvereinen. Die Kalibrierung über mehrere Saisons kann sich dadurch etwas verschieben. | ✅ behoben |
| FD2 | Angebote für deine Spieler aus der Sommerpause (`S.offers[].bis`) verfielen nie, der Spieler bekam kein neues Angebot mehr. Rückt jetzt mit. | ✅ behoben |
| FD3 | Die Pokal-Rotation verglich mit der besten Elf nach dem Spiel (müde, verletzt, gesperrt) und meldete Rotation, wo keine war. Die Vergleichself wird jetzt vor dem Anpfiff festgehalten (`pokalBezugsElf`, `bxi` im Ergebnis). | ✅ behoben |
| FD4 | Das Fenster der letzten Bieterrunde (`p.bieterF`, Saisontag) sperrte dasselbe Fenster in allen späteren Saisons. Rückt jetzt mit. | ✅ behoben |
| FD5 | Standardtraining (`t.stdTag`) und Gegnerbeobachtung (`t.gb.bis`) wirkten in die nächste Saison hinein. Rücken jetzt mit. | ✅ behoben |

## FE. Prüfung von K09f und K36d ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 32c234b..fc1ebbe gelesen, nichts ausgeführt. Vier niedrige Funde, kein Laufzeitfehler. Ohne Befund: absolute Tage in `S.kontrolle` (halten über den Saisonwechsel), alte Spielstände, Import, mehrere Tage am Stück, Entlassung, die Zählung über zwölf Monate, Zufall nur in eigenen Strömen (Gleichschritt 5a unberührt), Test presse Fall 5, für K36d alle 16 Aufgaben mit Ort und existierendem Bereich, ohne `S.lizenz`, letzte Lizenz, Import.

Korrekturen auf `mitarbeit/popolupo-fe-korrekturen` (auf den Korrekturen FD).

| # | Befund | Status |
|---|---|---|
| FE1 | Nach einem Jobwechsel vor dem Urteil zahlte niemand, obwohl Meldung und K09 „der alte Verein“ sagen, und die Chronik (samt Karte „Dein Spruch geht viral“) landete beim neuen Verein. Jetzt zahlt der alte Verein von seinem Konto, `chronikEintrag` nimmt den Verein mit. | ✅ behoben |
| FE2 | Auf dem Weg zur A-Lizenz schlug die Karte immer „Sportgerichtsverfahren selbst entschieden“ vor, das du nicht selbst angehen kannst. Aufgaben aus `ohneGelegenheit` kommen jetzt zuletzt. | ✅ behoben |
| FE3 | Der Testteil „ohne Lernstufen“ war immer grün (nach dem Aufstieg war die Merkkarte ohnehin leer). Neuer Fall mit Gegenprobe, `S.lizenz=null` und Vorschlag. | ✅ behoben |
| FE4 | Entwicklungsprotokoll nannte presse.js Fall 3 statt Fall 5, K29 den alten Strafrahmen, Kommentare den Faktor der Wiederholung ungenau. Berichtigt. | ✅ behoben |

## FF. Prüfung von K09h und der Korrekturen FD ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat fc1ebbe..854f95b gelesen, nichts ausgeführt. Fünf niedrige Funde, kein Laufzeitfehler. Ohne Befund: `zuschauerVorfall` läuft je Karte genau einmal (auch mit Automatik, Co-Trainer, Einspruch), `wurf` und `platzsturm` sind nie stumm, `m.eu` ist live und simuliert gesetzt, Zuschlag immer vom Grundwert, alte Spielstände, Import, Saisonwechsel und Entlassung bei `S.zv`/`S.ausschluss`, die Tests K09h, FD und FD3, Gleichschritt 5a, `bxi` wird nicht gespeichert.

Korrekturen auf `mitarbeit/popolupo-ff-korrekturen` (auf K16h).

| # | Befund | Status |
|---|---|---|
| FF1 | Die Vergleichself der Pokal-Rotation sah die Sperren des nächsten Wettbewerbs (Liga) statt des Pokals und entstand vor dem Fitspritzen. Jetzt `mitWettbewerb('pokal')`, berechnet im Helfer `spiel` nach `kiSpritzen`. | ✅ behoben |
| FF2 | Doku und Kommentar sagten, der Teilausschluss treffe auch Dauerkarten. Die gibt es höchstens für 90 % der Plätze, der Block kommt aus dem Rest. Berichtigt. | ✅ behoben |
| FF3 | „Wurfgeschosse“ nach dem Pokalfinale (neutraler Platz) als „Heimniederlage“, Zuschauer-Vergehen nach Europapokalspielen beim DFB. Das Pokalfinale trägt jetzt `neutral`, der Merker `eu`, beide Karten kommen dort nicht. | ✅ behoben |
| FF4 | `bieterF` rückte nur in `S.pl` mit, nicht in der Zweiten und im Ausland. Jetzt alle, jeder Spieler einmal. | ✅ behoben |
| FF5 | Spielstände mit einem Saisonwechsel vor FD behielten falsche Fristen. `fristenAltstand` (in `verhUmstellen`, also beim Laden und Import) räumt zu weit voraus liegende Werte ab. | ✅ behoben |

## FG. Prüfung der Korrekturen FE, K09g und K16h ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 854f95b..98d4c78 gelesen, nichts ausgeführt. Ein mittlerer und fünf niedrige Funde, kein Laufzeitfehler. Ohne Befund: die Korrekturen FE samt Tests, `G.m` ist in der Halbzeit 45, `art:'elfmeter'` bei Toren und Fehlschüssen, die Sperre ohne Neuladen in allen Wettbewerben, bei „Sofort berechnen“, Testspieltagen, Jobwechsel, Entlassung, Saisonwechsel und alten Ständen, kein neuer Würfel, eindeutige Namen, Tests K09g und K16h.

Korrekturen auf `mitarbeit/popolupo-fg-korrekturen` (auf K19j).

| # | Befund | Status |
|---|---|---|
| FG1 | **Mittel:** Neuladen mitten im Live-Spiel setzte `heute` neu, eine Sperre aus diesem Spiel (vierte Gelbe, Gelb-Rot) galt dann schon im selben Spiel und war danach abgesessen. `trainerVorSpiel` tut beim Fortsetzen nichts mehr. | ✅ behoben |
| FG2 | Gelb-Rot in der Halbzeitpause ließ die Ansprache ausfallen, eine eigene Ansprache wurde danach dem Co-Trainer zugeschrieben. Jetzt spricht er in diesem Fall, und `S.live.anspCo` merkt, wer gesprochen hat. | ✅ behoben |
| FG3 | Der Vorschlag nannte bei neuen Spielern die übrigen Umstellungen nicht. Jetzt mit Zahl der weiteren Plätze. | ✅ behoben |
| FG4 | Vorschlag und „Beste Elf automatisch aufstellen“ übergingen die Tribüne (`p.trib`), `myXI` füllte Lücken mit genau diesen Spielern (älter). Jetzt `besteElfDu` und zweistufiges Auffüllen. | ✅ behoben |
| FG5 | „Übernehmen“ im Trainingsplan fror die heutige Wahl des Co-Trainers als feste Vorlage ein. Jetzt „Ihn planen lassen“ (Vorlage „Co-Trainer entscheidet“). | 📌 vorläufig |
| FG6 | Verweis in K16 §3.3 und das Innenraumverbot in K29 berichtigt. | ✅ behoben |

## FH. Prüfung der Korrekturen FF, K19i und K19j ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 98d4c78..b5e1927 gelesen, nichts ausgeführt. Zwei mittlere und vier niedrige Funde, kein Laufzeitfehler. Ohne Befund: FF1 bis FF5, alle übrigen Pfade von `offer` (Einigung, Gegenangebot, Mitgehen, Medizincheck mit zweitem Klick, gescheiterter Vertrag, Vorvertrag, Ausland, Vereinslose, reiner Tausch mit fee 0), der Tauschspieler gegen Zwischenfälle, Jobwechsel und Altstände beim Bonus, Gleichschritt 5a, die Tests.

Korrekturen auf `mitarbeit/popolupo-fh-korrekturen` (auf den Korrekturen FG).

| # | Befund | Status |
|---|---|---|
| FH1 | **Mittel:** Gewann der Spieler den Bieterwettstreit doch noch, stand der ganze angerechnete Wert als feste Ablöse in der Einigung, Bonus und Tausch fielen weg. `konkurrenzKauf` merkt sich die Teile (`konk.teile`), die Zusage übernimmt sie. | ✅ behoben |
| FH2 | **Mittel:** Leihe und Zweite galten als Abgang, der Bonus ließ sich so aushebeln; Spiele vor dem ersten Montag zählten nicht. Jetzt `bonusBeiDir`, `st` beim Kauf, „noch nicht da“ nur bei vereinbartem Wechsel zu dir. | ✅ behoben |
| FH3 | Der Aufstiegsbonus verfiel am Montag, an dem der Aufstieg der zweiten Saison sichtbar wurde; im Juni war ein feststehender Aufstieg sicher, nach einem Abstieg einer praktisch nie. Jetzt Bedingung vor Verfall, kein Aufstiegsbonus nach dem letzten Spieltag, Wert beim Verkäufer nur bis Platz 6 voll, sonst ein Fünftel. | ✅ behoben |
| FH4 | Medizincheck und Nachlass-Karte senkten nur die feste Ablöse. Jetzt auf den ganzen angerechneten Wert, abgezogen von der festen Ablöse. | ✅ behoben |
| FH5 | Ein Verein mit Transfersperre bekam per Tausch einen Spieler. `tauschPruefen` prüft `kiTransferSperre`. | ✅ behoben |
| FH6 | Älter: Das Ablösefeld rundete mit `toFixed(2)` ab, der Vorschlag lag knapp unter der Forderung. Jetzt `mioAuf` (aufrunden). | ✅ behoben |

## FI. Prüfung der Korrekturen FG und FH ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat b5e1927..862337e gelesen, nichts ausgeführt. Ein mittlerer und fünf niedrige Funde, kein Laufzeitfehler. Ohne Befund: `trainerVorSpiel` mit einem `S.live` vom Vortag, `rank` in `bonusWert` jederzeit aufrufbar, Bonus genau einmal bezahlt oder sauber verfallen, feste Ablöse steigt nie, Gleichschritt 5a, die Tests für FG1, FG4, FG5, FH1, FH5, FH6 und `knapp`.

Korrekturen auf `mitarbeit/popolupo-fi-korrekturen` (auf den Korrekturen FH).

| # | Befund | Status |
|---|---|---|
| FI1 | **Mittel:** FH2 war unvollständig: Die simulierte Zweite (Hoffenheim, Stuttgart, eigener Verein in der 3. Liga) galt als Abgang, der Bonus ließ sich dort weiter aushebeln. `bonusBeiDir` erkennt sie über `zweiteSim` und `p.zwP`. | ✅ behoben |
| FI2 | Senkten Medizincheck oder Nachlass die feste Ablöse auf 0, fiel der Bonus still weg. Er wird jetzt auch dann vereinbart. | ✅ behoben |
| FI3 | Ein Tausch aus einer bestehenden Einigung wurde nur auf Verfügbarkeit geprüft (nicht Transfersperre, Wechselwunsch, Ansehen, Kaderplatz). Jetzt `tauschPruefen` beim Abschluss. | ✅ behoben |
| FI4 | „Grundordnung ändern“, Saisonwechsel und Formations-Automatik stellten Tribünen-Spieler auf. Jetzt alle über `besteElfDu`. | ✅ behoben |
| FI5 | `besteElfDu` nahm bei einer Lücke wieder alle Spieler. Jetzt füllen Tribünen-Spieler nur die Lücken. | ✅ behoben |
| FI6 | Das Formular nennt den geringeren Wert des Aufstiegsbonus, K33 nennt `S.live.anspCo`. | ✅ behoben |

## FJ. Prüfung der Korrekturen FI ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 862337e..62a41f3 gelesen, nichts ausgeführt. Der Spielcode ist ohne Befund (Ladereihenfolge von `zweiteSim`, `besteElfDu` in Saisonwechsel und Training, keine falschen Verwerfungen in `tauschPruefen`, Gleichschritt 5a). Ein Fund im Test.

Korrekturen auf `mitarbeit/popolupo-fj-korrekturen` (auf K03d).

| # | Befund | Status |
|---|---|---|
| FJ1 | **Mittel, Test:** Der Fall FI1 in `tests/transfers.js` suchte einen Verein mit `zweite==null`, `buildWorld` setzt dort aber −1. Das `find` fand nichts, der Test stürzte ab und nahm FH1, FH5 und FH6 mit. Jetzt `!(zweite>=0)` und −1 zurückschreiben. Nebenbei die Meldung beim verworfenen Tausch ohne doppelten Punkt. | ✅ behoben |

## FK. Prüfung von Kettenwechsel, K23h, K31d, K03d, den Korrekturen FJ und K03e ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 62a41f3..c395a88 gelesen, nichts ausgeführt. Kein Laufzeitfehler, kein doppelter Name, Ladereihenfolge in Ordnung, ausgeschaltete Schalter ändern weder Verhalten noch Zufall. Ohne Befund: der Kettenwechsel (rückwärts ist für jede Kette gültig, Test EK7 wäre mit dem alten Code rot), die Startkader ohne Integration, die Kosten von `integrationWoche`, Zeitpunkt und Summe der TV-Raten, die Auslöser von K03e. Drei mittlere, vier niedrige Funde.

Korrekturen auf `mitarbeit/popolupo-fk-korrekturen` (auf K19k).

| # | Befund | Status |
|---|---|---|
| FK1 | **Mittel, nur mit Schalter:** Den Spieler aus dem Notverkauf kaufte kein Computer-Verein, `kiKandidat` nahm nur Spieler mit Abgabegrund und zahlte `kiPreis`. Jetzt Merker `p.nv` (Saison, von `kiListe` jede Woche gelöscht, vom Notverkauf neu gesetzt), `kiKandidat` kauft ihn auch ohne Abgabegrund zum Notpreis `p.ask`. Der Notverkauf gilt wie `kiListe` auch für deinen Verein, wenn dein Stab die Transfers führt; so stimmt K36 Nr. 187 (in beiden Welten von 5a gleich). Test K31d prüft den Merker und deinen Verein. | ✅ behoben |
| FK2 | **Mittel:** Die Heimweh-Karte konnte nie kommen: Ein Heimweh-Typ startet bei 22 bis 26 und gewinnt je Woche mindestens 3, nach 8 Wochen lag er nie unter 40. Jetzt unter 45 nach 4 Wochen (trifft Heimweh-Typen ohne Einsatz und ohne Landsmann). Der Test K03e stellt den Zustand zusätzlich über `integrationStart` und echte Wochenschritte her. | ✅ behoben |
| FK3 | **Mittel, nur mit Schalter:** Die TV-Raten zählten im Saldo je Ligaspiel mit (die Rate vom 1. August kommt vor dem ersten Spiel), die Prognose lag in der 1. Liga nach dem dritten Spieltag rund 84 Mio. zu hoch, zur Lizenzprüfung etwa 11 Mio. Jetzt Buchung „TV-Raten“ außerhalb von `laufend`; `finPrognose`, Warnung vor dem Kreditrahmen und `kiLiquiditaet` setzen die offenen Raten an (`tvOffen`, `tvRatenOffen`, `S.tvRT`). Die Rate wird nach dem Monatsbericht gebucht, die Finanzansicht zeigt „in 4 Raten je …“. Die Begründung in K23 und im Entwicklungsprotokoll („im Juli fehlt das TV-Geld“) ist berichtigt. | ✅ behoben |
| FK4 | **Niedrig:** Ausländer der Startkader ohne `p.de` lernten nie Deutsch und standen bei 20. Jetzt gelten Fremdsprachige deutscher Vereine ohne eigenen Wert und ohne laufende Integration mit `deutsch.kader` 60 und lernen weiter (im Ausland nicht). Beim Zugang gilt ohne Wert weiter 20. | ✅ behoben |
| FK5 | **Niedrig:** Nach einer Leihe behielt der Spieler die Integration des Leihvereins. Jetzt merkt `neuzugang` beim Verleihen den alten Stand in `p.leihe.i0`, `leiheEnde` und `zurueckholen` schreiben ihn zurück (angekommen bleibt angekommen). | ✅ behoben |
| FK6 | **Niedrig:** Vereinslose aus `kaderAuffuellen` bekamen keine Integration. Jetzt `integrationStart` wie bei `planAuffuellen`, ohne Zufall. | ✅ behoben |
| FK7 | **Niedrig, Doku:** K03 §5.5 führte die Heimweh-Karte noch unter „Noch nicht“, K11 widersprach sich zum Traumtor, Schritt 1 des Testlaufs im Entwicklungsprotokoll nannte die neuen Fälle nicht. Alles angepasst. | ✅ behoben |

## FL. Prüfung von K05e, K05f, K21f, K07h, K09i, K19k und den Korrekturen FK ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat c395a88..07ccf03 gelesen, nichts ausgeführt. Kein Laufzeitfehler, kein doppelter Name, kein unbeabsichtigter Zufallsverbrauch, Gleichschritt 5a und ausgeschaltete Schalter unberührt. Nachgerechnet ohne Befund: Heimweh 37 bis 41 nach 4 Wochen, Rot 3,4 bis 4,6 %, Bonus 30 % mit 9 + 2 Mio., Zielvorgabe nach 25 Spielen; der Ablauf in der Oberfläche bei Abschluss, Verlängerung, nach dem Spiel und beim Neuladen. Ein roter Test, zwei mittlere, fünf niedrige Funde.

Korrekturen auf `mitarbeit/popolupo-fl-korrekturen` (auf K13g).

| # | Befund | Status |
|---|---|---|
| FL1 | **Mittel, Test rot:** `bankAnzeige` (K05e) stand in `js/aktionen.js` ohne `darf(`, `tests/lizenz.js` Prüfung 1 wäre rot. Die Funktion ist eine Anzeige und steht jetzt in `js/ansichten.js`. | ✅ behoben |
| FL2 | **Mittel, nur mit Schalter:** Seit FK3 wird die TV-Rate nach `finanzenTag` gebucht; die Insolvenzprüfung am Monatsersten sah sie nicht und traf Vereine am Tiefpunkt des Quartals. Jetzt zählen `insolvenzPruefen` und `kiInsolvenzPruefen` die heute fällige, noch nicht gebuchte Rate mit (`tvHeute`). | ✅ behoben |
| FL3 | **Mittel:** Joker (K05f) zählte im Testspiel voll und belegte unsichtbar einen Platz für Stärken (ein laufendes Lernziel konnte still verfallen). Jetzt zur Hälfte im Testspiel, kein Platz (`platz:false`), sichtbar (`zeigen`). | ✅ behoben |
| FL4 | **Niedrig:** Startkader-Ausländer zeigten „Deutsch 60“, bei einem Wechsel in der ersten Woche gab `integrationStart` aber 20. Jetzt setzt der Aufbau der Welt `p.de`. | ✅ behoben |
| FL5 | **Niedrig:** In `kaderAuffuellen` bekamen erzeugte Spieler keine Integration. Jetzt wie in `planAuffuellen`. | ✅ behoben |
| FL6 | **Niedrig:** Jede Verlängerung setzte die Zielvorgabe zurück, der Nachlass von 5 % ließ sich immer neu holen. Jetzt läuft eine bestehende weiter ohne neuen Nachlass, wer sie streicht, zahlt die 5 %. | ✅ behoben |
| FL7 | **Niedrig, Tests:** Der Fall „im Ausland“ suchte in `S.pl` statt `S.ausland.pl`; der Test K31d prüfte den Kauf zum Notpreis nicht. Beides ergänzt. Seit dem Zweig `mitarbeit/popolupo-tests-fl7` haben auch die Reihenfolge bei FK3 (mit `tvHeute`), der Formularweg von K21f (mit FL6) und `bonusKI`/`tauschKI` in `market()` eigene Prüfungen. | ✅ behoben |
| FL8 | **Niedrig, Doku:** K36 Nr. 193 nannte den Bereich `live` statt `zurufe`; K21 Nr. 12 führte die Zielvorgabe unter „Nicht gebaut“; Gelb nach einem Protest kam seit K09i nur mit etwa 31 % statt 35 % (jetzt im Code berichtigt: Gelb bis (Rot + Gelb) × Strenge); `zv` stand in K33 für zwei Dinge (jetzt erklärt). | ✅ behoben |

## FM. Prüfung von K18g, K30h, K14f und K13f ohne Laufzeit (24. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 07ccf03..e404bd5 gelesen, nichts ausgeführt. Kein Laufzeitfehler, kein hoher Fund. Der Umbau von `kiStil` ändert weder Verhalten noch die Reihenfolge der Zufallszahlen; K13f ändert mit Schalter aus nichts; der Gleichschritt 5a bleibt unberührt, auch mit Schalter (K14f greift dort nicht, 5a ruft kein `takeJob`). Die Vorbedingungen der vier neuen Tests stimmen.

Korrekturen auf `mitarbeit/popolupo-fm-korrekturen` (auf den Korrekturen FL).

| # | Befund | Status |
|---|---|---|
| FM1 | **Mittel, nur mit Schalter:** Alle Länderspielpausen enden donnerstags; mit `bis = Ende + 1` fehlten die Nationalspieler am Freitag, an dem die 1. und 2. Liga wieder spielen, und Erst- und Zweitligisten bekamen eine Verlegung. Jetzt zurück am Tag nach dem letzten Pausentag. Test angepasst. | ✅ behoben |
| FM2 | **Mittel, nur mit Schalter:** `lsNominieren` ging nur über `S.pl`, der Auslandspool (`S.ausland.pl`) zählte nie mit, es wurden zu viele Spieler deutscher Vereine nominiert. Jetzt beide. | ✅ behoben |
| FM3 | **Niedrig:** Im Fenster vor dem Spiel stand der Scoutbericht doppelt. Jetzt nur im Vergleich. Test prüft beides. | ✅ behoben |
| FM4 | **Niedrig:** `scoutBericht` rechnete ohne den Wettbewerb des nächsten Spiels, im Pokal konnte ein Gesperrter zugleich unter „Gefährlich“ stehen. Jetzt mit `mitWettbewerb`. Der neutrale Platz (Pokalfinale) fehlt weiter. | ✅ behoben |
| FM5 | **Niedrig, Entwurf (vorläufig entschieden):** 28 Kalendertage Neubeginn liefen bei einer Übernahme im Sommer vor dem ersten Spiel ab. Jetzt die ersten 5 Pflichtspiele (`rest`), alte Stände mit `bis` laufen weiter. | ✅ behoben |
| FM6 | **Niedrig:** „Keine Abwertung“ hatte Lücken (kurze Einsätze, bedeutungslose Spiele). Beides jetzt ohne Abzug. Kleine Pluswirkungen der Bank entfallen im Neubeginn weiter. | ✅ behoben |
| FM7 | **Niedrig:** Die Sammlung zählte stumme Info-Karten, die du nie gesehen hast. Jetzt nicht mehr. | ✅ behoben |
| FM8 | **Niedrig, Anzeige:** Über der Seite „Sammlung“ stand „seit Beginn deines Spielstands“, jetzt nicht mehr. Zwei Kartenpaare mit gleichem Titel unterscheidet die Liste am Bereich. | ✅ behoben |
| FM9 | **Niedrig, nur mit Schalter:** Der Scoutbericht nannte Abgestellte nicht als fehlend. Jetzt mit „Nationalmannschaft“. | ✅ behoben |
| FM10 | **Niedrig, nur mit Schalter:** Saisonbelastung ohne Obergrenze, eine Minute im Länderspiel zählte voll. Jetzt höchstens 100, ein Spiel zählt ab 10 Minuten, die Frische sinkt nach den Minuten. | ✅ behoben |
| FM11 | **Niedrig, Tests:** Einige Teilprüfungen sind schon durch den Aufbau wahr (`fremd`, `gleich`, `max`). FM1 und FM3 prüfen die Tests jetzt, FM2 seit dem Zweig `mitarbeit/popolupo-tests-fm11` auch (ein starker Spieler des Auslandspools verdrängt den Letzten seiner Nation), FM4 und FM9 seit `mitarbeit/popolupo-tests-fl7` (gesperrt im Wettbewerb des Spiels, Nationalmannschaft). Dabei die verstümmelte Meldung des Tests K13f („Ende /-e“) berichtigt. | ✅ behoben |

## FN. Prüfung von K02a, K13g und den Korrekturen FL und FM ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat e404bd5..b26e659 gelesen, nichts ausgeführt. Kein Laufzeit- oder Syntaxfehler im Spielcode, kein unbeabsichtigter Zufall, Gleichschritt 5a unberührt, ausgeschaltete Schalter ändern nichts. Ohne Befund: Reihenfolge von `EXP_AN` gegenüber `start()`, die vier Pfade der Experimente, die Karten K13g (Pausen beginnen montags vor der Kartenprüfung), FL1, FL4, FL5, FL8, FM1, FM2, FM3, FM5, FM7, FM8. Ein hoher, zwei mittlere, sieben niedrige Funde.

Korrekturen auf `mitarbeit/popolupo-fn-korrekturen` (auf K09j).

| # | Befund | Status |
|---|---|---|
| FN1 | **Hoch, Test:** `tests/sim.js` lädt `js/start.js` nicht, der Test K02a wäre an `expObjekt` abgestürzt. Der Block der Experimente steht jetzt in `js/fenster.js`. | ✅ behoben |
| FN2 | **Mittel, nur über das Menü:** TV-Raten mitten in der Saison umgeschaltet gaben Geld doppelt oder zu wenig; `S.tvRT` war ein Tag relativ zur Saison. Jetzt gilt die neue Art ab der nächsten Saison (`S.tvModus`), `S.tvRT` ist absolut, der Menütext sagt es. | ✅ behoben |
| FN3 | **Mittel:** Bei der üblichen Verlängerung (Felder zu) ging eine laufende Zielvorgabe verloren und kostete 5 %. Jetzt bleibt sie, die Auswahl ist vorbelegt. | ✅ behoben |
| FN4 | **Niedrig:** Die Sperre aus FL6 griff auch beim Kauf; eine alte Vorgabe blieb mit falschem Zählstand. Jetzt nur bei Verlängerungen. | ✅ behoben |
| FN5 | **Niedrig:** Länderspiele mitten in der Pause ausgeschaltet ließen `p.lsp` stehen. Jetzt sofort zurück, veraltete Abstellungen verfallen ohne Folgen. | ✅ behoben |
| FN6 | **Niedrig:** Die Balken des Vergleichs rechneten ohne den Wettbewerb, „Nationalmannschaft“ mit dem heutigen Tag. Beides berichtigt. | ✅ behoben |
| FN7 | **Niedrig:** `p.lspN` zählte nicht im Auslandspool. Jetzt schon. | ✅ behoben |
| FN8 | **Niedrig:** Im Neubeginn kostete eine späte Einwechslung weiter −1. Jetzt nicht. | ✅ behoben |
| FN9 | **Niedrig, Doku:** Kommentare in `kabine.js` und `wettbewerbe.js`, im Test K13f und die Tabelle in K14 waren veraltet. Berichtigt; die Meldung „Ende /-e“ war schon auf `tests-fm11` berichtigt. | ✅ behoben |
| FN10 | **Niedrig, Tests:** Ohne Test waren FL2, FL3, FL6, FM6, FM7, FM9, FM10, das Setzen von `lspN`/`lspV`, und der Test zu FL5 deckte nur Vereinslose ab. FL2, FL6 und FM9 haben seit `tests-fl7` Tests, jetzt dazu FL3 (Joker), FL5 (erzeugter Spieler), FM7 (stumme Karte) und `lspN`/`lspZ`. FM10, `lspV` und FN5 seit `mitarbeit/popolupo-tests-fn10`; nur FM6 (kurzer Einsatz im Neubeginn) bleibt ohne eigenen Test. | ✅ behoben bis auf FM6 |

## FO. Prüfung von K19l, K13h, K13i, K09j, den Test-Zweigen, dem Doku-Abgleich und den Korrekturen FN ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat b26e659..83482bf gelesen, nichts ausgeführt. Kein Laufzeit- oder Syntaxfehler, kein unbeabsichtigter Zufall, keine verstümmelten Template-Strings, Gleichschritt 5a und ausgeschaltete Schalter unberührt. Ohne Befund: Zufall und Gleichschritt bei K19l, Wegfall des Tauschspielers bis zum Fenster, K13h, K13i, K09j, FN1 bis FN5 und FN8, die übrigen neuen Tests, der Doku-Abgleich. Zwei mittlere, sieben niedrige Funde.

Korrekturen auf `mitarbeit/popolupo-fo-korrekturen` (auf K11j).

| # | Befund | Status |
|---|---|---|
| FO1 | **Mittel:** Ein Tausch zum Sommerfenster gab ein Vertragsjahr zu viel (`ct` mit der laufenden Saison vorgemerkt, `wechselVollziehen(true)` addiert eins). Jetzt `ct − 1`; läuft der Vertrag dann aus, gibt es Geld statt Tausch. Test im geschlossenen Fenster. | ✅ behoben |
| FO2 | **Mittel, Test:** Der Pool-Teil des Tests K13f übersah Poolspieler derselben Nation und Verletzte aus der Rückkehr. Jetzt eigene Welt mit der vollständigen Rangfolge wie in `lsNominieren`. | ✅ behoben |
| FO3 | **Niedrig:** Der Tausch umging Transfersperre und Gehaltsrahmen. Jetzt Geld statt Tausch. | ✅ behoben |
| FO4 | **Niedrig:** Bei Geld statt Tausch nannte „Verkauft“ den Spieler, Ablöse und Statistik rechneten ohne den Betrag; im offenen Fenster fehlte `versprechenKauf`. Berichtigt. Dass der Spieler bei der Annahme noch auf der Liste steht, prüft das Spiel bewusst nicht (das Angebot gilt). | ✅ behoben |
| FO5 | **Niedrig:** K09j zählte je Tag statt je Spieltag, der Text sprach nur von Rot. Jetzt `S.kiSchiri` je Spieltag, Text „Platzverweis“. | ✅ behoben |
| FO6 | **Niedrig:** „Gefährlich“ und die Balken rechneten die Nationalmannschaft mit dem heutigen Tag. Jetzt `mitLsTag` mit dem Spieltag. | ✅ behoben |
| FO7 | **Niedrig:** `lspN`/`lspZ` fehlten in `POOL_FELDER`, Poolspieler bekamen kein `lspZ`. Beides ergänzt. | ✅ behoben |
| FO8 | **Niedrig, Tests:** Neu getestet: FN2 und FN5 über das Menü, FN3 (Feld fehlt), FN4 (Kauf), Tausch im geschlossenen Fenster, Pool mit `lspN`. Die letzten drei (FM4 im Pokal, FN6/FO6 mit Spieltag, FN8) haben seit dem Zweig `tests-fo8` (25.11.) eigene Tests in `scouting.js` und `kabine.js`. | ✅ behoben |
| FO9 | **Niedrig, Doku:** K33 (`tvModus`, `tvRT`), K36 (K13h, K13i jetzt Nr. 207), Kommentar in `takeJob`, Testliste im Protokoll. Berichtigt. | ✅ behoben |

## FP. Prüfung von K13j, K11h, K11i, K11j, dem Test-Zweig FN10 und den Korrekturen FO ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 83482bf..da83362 gelesen, nichts ausgeführt. Kein Laufzeit- oder Syntaxfehler, keine verstümmelten Template-Strings, ausgeschaltete Schalter und Gleichschritt 5a unberührt. Ohne Befund: K13j mit Schalter aus (gleiches Verhalten, gleicher Zufall), dein Verein mit eigener Aufstellung, die Bank im Pokal, der Ablauf eines Testspiels beim Auslandsverein, K11i, K11j (bis auf FP7), FO1 und FO3 bis FO7, die neuen Tests, alte Spielstände.

Korrekturen auf `mitarbeit/popolupo-fp-korrekturen` (auf K11k).

| # | Befund | Status |
|---|---|---|
| FP1 | **Mittel (nur mit Schalter):** `pokalRotationKader` zählte Verletzte, Gesperrte und Abgestellte zum Restkader und zur Torwartprüfung, der Favorit konnte zu zehnt oder ohne Torwart spielen. Jetzt nur Einsatzfähige (`avail`), Test mit Verletztem und ohne Torwart. | ✅ behoben |
| FP2 | **Mittel:** Ein Testspiel beim Auslandsverein brachte die Amateur-Gage. Jetzt nur bei Amateurvereinen (`r.h<AV0`). | ✅ behoben |
| FP3 | **Niedrig:** Meldung „Blamage gegen einen Amateurverein“ und Kalender „Test Amat.“ auch beim Auslandsverein. Jetzt nur bei Amateuren, im Kalender „Test Ausl.“. | ✅ behoben |
| FP4 | **Niedrig:** Die Auswahl der Auslandsgegner verglich `euStaerke` (mit dem Faktor der Engine) mit `teamLevel` (ohne). Jetzt mit `euSt(S.my)`. | ✅ behoben |
| FP5 | **Niedrig:** Das Formular nahm für Auslandsgegner den ersten Lagertag, auch wenn der vor der 3. Vorbereitungswoche lag, und meldete nur „Dieser Tag geht nicht.“. Jetzt der erste Lagertag mit Gegnern und eine eigene Meldung. | ✅ behoben |
| FP6 | **Mittel, Test:** Der Test K09j lief seit FO5 mit dem Zähler des ersten Falls, die Fälle ohne Meldung waren immer grün; „je Spieltag“ war nicht getestet; ein Nachholspiel konnte den Zähler zurücksetzen. Jetzt je Fall ein Spieltag, ein Fall für „je Spieltag“ und Nachholspiel, Zähler `S.kiSchiri` je Liga und Spieltag der Saison, Kommentar berichtigt. | ✅ behoben |
| FP7 | **Niedrig:** „Freier Nachmittag ab 5 Tagen“ traf jedes Lager (Lager dauern 5 bis 10 Tage). Jetzt ab 7 Tagen (`lagerFreizeit.min`). | ✅ behoben |
| FP8 | **Niedrig:** Nach vorzeitiger Abreise (Karte „Lagerkoller“) fielen die Meldung zum Lagerende und das Golf-Marketing weg. Jetzt `lagerAbschluss` auch aus der Wirkung `lagerEnde`, einmal je Lager (`l.ende`), mit Test. | ✅ behoben |
| FP9 | **Niedrig, Spielwert:** Das Golf-Marketing brachte das 1,2-Fache der Lagerkosten, Golf machte Gewinn. Jetzt 0,6 (vorläufig). | ✅ behoben |
| FP10 | **Niedrig (nur mit Schalter):** Vergleich und Scoutbericht zeigten im Pokal die nicht rotierte Elf. Jetzt mit `pokalRotationKader` wie im Spiel (Frische von heute) und einem Hinweis, wenn der Co-Trainer schont. | ✅ behoben |
| FP11 | **Niedrig, Tests:** K13j prüfte deinen Verein nur ohne Automatik, K19l lief im offenen Fenster mit dem echten Gehaltsrahmen. Jetzt beide Zweige (mit `lizenzStart`) und `sperreAb` am Anfang des Falls. Ein Fall über `spielAufbau` im Pokal fehlt weiter (der Anschluss ist über den Quelltext geprüft). | ✅ behoben bis auf den Fall über `spielAufbau` |
| FP12 | **Niedrig, Doku:** Die Anleitung „Pokalsensationen mit tests/welt.js messen“ ging nicht, der Kommentar im K13j-Test war verstümmelt. Beides berichtigt. | ✅ behoben |

## FQ. Prüfung von K13k, K12d, K18h, K11k, den Tests FO8, dem Doku-Abgleich 2 und den Korrekturen FP ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat da83362..7098595 gelesen, nichts ausgeführt. Kein Laufzeit- oder Syntaxfehler, keine verstümmelten Template-Strings, Gleichschritt 5a unberührt, mit ausgeschalteten Schaltern im Hauptstrom keine Änderung. Ohne Befund: K18h, die übrigen Teile von K11k und K12d, die Korrekturen FP1 bis FP12, alte Spielstände, K33, K36 Nr. 208 bis 211, die Namen.

Korrekturen auf `mitarbeit/popolupo-fq-korrekturen` (auf U12p).

| # | Befund | Status |
|---|---|---|
| FQ1 | **Mittel (nur mit Länderspielen):** Die Turnierbelastung wirkte praktisch nie: Der Urlaub ist am 1. Juli schon vorbei, Turnierspieler starteten fast bei 0 und blieben mit +6 unter der Schwelle 50. Jetzt mindestens die Schwelle `sommer.belastung.ab`, dazu `turnier.belastung`; damit wirkt auch das −4 der Karte K12d. | ✅ behoben |
| FQ2 | **Mittel (nur mit Länderspielen):** Jede Nation würfelte ihre Runden für sich, oft gab es mehrere „Titel“, der Sieger passte nicht zur Meldung. Jetzt eine Rangfolge wie ein Turnierbaum (`turnierRunden`: Rang minus Zufall aus dem Seed, Platz 1 Titel, 2 Finale, 3–4 Halbfinale …), ohne R(). Test mit genau einem Titel. | ✅ behoben |
| FQ3 | **Niedrig:** Turnierspieler zählten beim Trainingsauftakt als anwesend (Leistungstest, Neuzugänge, Karten „Übergewicht“ und „Urlaubsfoto“). Jetzt jeweils ohne `beiNationalteam`. | ✅ behoben |
| FQ4 | **Niedrig:** Russland war bei der WM dabei. Jetzt `turnier.gesperrt` für EM und WM. | ✅ behoben |
| FQ5 | **Niedrig:** Die Länderspiel-Karten würfelten auch ohne Schalter mit und verschoben den Kartenstrom deines Vereins. Jetzt das Feld `nurMit:'laenderspiele'` im Katalog, `kartenSchalterAn` filtert vor dem Mischen (betrifft auch `bundestrainer` und `lsVerletzung`). | ✅ behoben |
| FQ6 | **Niedrig, Test:** Im Test K11k war die Trennung der Rivalen trivial grün. Jetzt ein Kader ohne die Fremdsprachigen: Der Co-Trainer trennt die Rivalen, „Landsleute“ nicht. | ✅ behoben |
| FQ7 | **Niedrig, Doku:** K13 und K12a nannten K12d und K13k noch als offen, K18 und das Protokoll „ab einem Drittel“ bei der Grenze 0,34. Berichtigt („mehr als ein Drittel“). | ✅ behoben |

## FR. Prüfung von K14g, K16i, dem Doku-Abgleich 3, U12o, K29n, U12p und den Korrekturen FQ ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 7098595..c2f814d gelesen, nichts ausgeführt. Kein Laufzeit- oder Syntaxfehler, nichts Hohes oder Mittleres, Gleichschritt 5a unberührt, im Hauptstrom kein zusätzliches R(). Ohne Schalter ändern sich nur die beschriebenen Dinge (Auslosung der Nebenziele, Kartenstrom wie vor K13g). Ohne Befund: K14g, K16i, K29n, U12p (Auslosung gleich), die Korrekturen FQ, die Namen. Hinweis: vorstand.js Nr. 2 rechnet das Soll ohne den Baustein der Nebenziele; das stimmt, solange „Kader“ dort „offen“ ist.

Korrekturen auf `mitarbeit/popolupo-fr-korrekturen` (auf K09k).

| # | Befund | Status |
|---|---|---|
| FR1 | **Niedrig:** Das Nebenziel „Zuschauer“ gab es auch nach einer Teilsaison (Jobwechsel mitten in der Saison, Schnitt aus wenigen Heimspielen). Jetzt `zusN` in `S.hist` und mindestens `nebenziele.zuschauerHeimAb` (10) Heimspiele. | ✅ behoben |
| FR2 | **Niedrig, Test:** Der Teil „gesetzt“ im Test U12o war meist trivial grün. Jetzt direkt über `nebenzieleMoeglich` und `nebenzielObjekt`, mit Gegenprobe ohne Vorsaison und mit Teilsaison. | ✅ behoben |
| FR3 | **Niedrig, Test:** Im Test K13k war „ohne Russland“ trivial grün (kein Russe in den Kadern), der Leistungstest hing am Kader von Verein 6. Jetzt ein starker Russe eines deutschen Vereins (steht im Kader seiner Nation, fährt nicht zur WM) und der Verein eines Abgestellten. | ✅ behoben |
| FR4 | **Niedrig, Doku:** Im Doku-Abgleich 3 fehlten bei K10 Fehldiagnose und zweite Meinung samt Offenem, bei K15 das Offene; das Protokoll sagte „zehn“ statt neun. Berichtigt (K15 mit K15f). | ✅ behoben |
| FR5 | **Niedrig, Doku:** K28 §12 Nr. 14 und `_offene-entscheidungen.md` nannten nur drei Nebenziele. Ergänzt um Europapokal, Kader und Zuschauer. | ✅ behoben |

## FS. Prüfung von K15f, K03f, K03g, K08d, K20f, K05g, K25g, K09k und den Korrekturen FR ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat c2f814d..5accaef gelesen, nichts ausgeführt. Kein Laufzeit- oder Syntaxfehler, kein zusätzlicher Verbrauch des Hauptstroms, Gleichschritt 5a unberührt, keine älteren Tests rot. Ohne Befund: K15f, K03f, K03g, K08d, K05g, K09k, die Reihenfolge und Sichtbarkeit des Krimi-Angebots (Halt „Frist“, „gilt nur noch heute“), der Katalog (91 Karten), alte Spielstände, die Namen. Hinweis: `verfahrenTag` lief im Tagesstrom; jetzt im eigenen Strom, falls eine Folgewirkung würfelt.

Korrekturen auf `mitarbeit/popolupo-fs-korrekturen` (auf U12q).

| # | Befund | Status |
|---|---|---|
| FS1 | **Niedrig:** Das Krimi-Angebot konnte einen unverkäuflichen Spieler treffen, von deiner eigenen Zweiten kommen, und nach einem Wochenmarkt-Angebot desselben Vereins kam die Meldung ohne eigenes Angebot. Jetzt ohne Unverkäufliche, ohne Zweite Mannschaften, und der Auslöser verlangt, dass für den Spieler noch kein Angebot liegt. | ✅ behoben |
| FS2 | **Niedrig, Spielwerte:** Der Online-Shop brachte bei durchschnittlichen Fans nur 700 bis 2.100 € je Woche (Changelog zu hoch), fehlte im Finanzplan und ruhte im Sommer. Jetzt 0,12 € je Fan, „Fanartikel online“ in `finanzplan.laufend`, Abrechnung auch in der Sommerpause. | ✅ behoben |
| FS3 | **Niedrig:** Die Schwelle von 10 Heimspielen (FR1) zählte Pokal und Europapokal mit, eine Rückrunde reichte oft. Jetzt 85 % der Liga-Heimspiele einer ganzen Saison (`zuschauerHeimAnteil`, `zuschauerHeimSoll`). | ✅ behoben |
| FS4 | **Niedrig, Tests:** K20f prüfte mit einem eigenen Wirkungsobjekt, K05g den Ausschluss des Co-Trainers nicht, K25g nicht die Abrechnung über `marketingTag`. Jetzt mit der Katalogkarte und der Reihenfolge im Tageslauf, mit dem Ausschluss über den Quelltext und mit `marketingTag` montags und an einem anderen Tag. | ✅ behoben |

## FT. Prüfung von K35c, U12q, K15g, K15h und den Korrekturen FS ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 5accaef..de29719 gelesen, nichts ausgeführt. Kein Laufzeit- oder Syntaxfehler, kein zusätzlicher Verbrauch des Hauptstroms, Gleichschritt 5a unberührt, keine älteren Tests rot. Ohne Befund: Ziehen im Browser plausibel (Ereignisse, `text/plain`, `preventDefault`), Lizenz-Test 1, U12q, `marketingTag` in den Phasen `play` und `sommer`, `zuschauerHeimSoll`, `verfahrenTag`, K15g, Doku, Namen.

Korrekturen auf `mitarbeit/popolupo-ft-korrekturen` (auf K15h).

| # | Befund | Status |
|---|---|---|
| FT1 | **Niedrig:** `aufDrag` rief `darf` schon beim Anfassen; ein abgebrochenes Ziehen schaltete die Automatik der Aufstellung still ab, danach rechnete `setSlot` mit `S.lineup` statt der angezeigten Elf. Jetzt prüft das Ziehen nur `frei`, `aufDrag` und `aufDrop` sind Helfer (Lizenz-Test 1), und `setSlot` sichert die angezeigte Elf vor `darf`. | ✅ behoben |
| FT2 | **Niedrig:** „Versprechen zurücknehmen“ kostete auch dann, wenn sich das Versprechen bis zur Entscheidung schon erledigt hatte (etwa durch einen Verkauf). Jetzt meldet `versprechenZurueck` Erfolg (`KARTEN_MIT_ERFOLG`), Stimmung und Glaubwürdigkeit kommen als `dann`. | ✅ behoben |
| FT3 | **Niedrig, Tests:** FS1 (Unverkäufliche, Zweite, schon vorhandenes Angebot) und „Fanartikel online“ im Finanzplan waren ungetestet. Ergänzt in den Fällen K20f und K25g. | ✅ behoben |
| FT4 | **Niedrig, Doku:** Das Protokoll nannte K15g und K15h nicht unter den noch nicht durchgesehenen Schritten. Berichtigt. | ✅ behoben |

## FU. Prüfung der Korrekturen FT, K18i und K10f ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat de29719..41604cc gelesen, nichts ausgeführt. Kein Laufzeit- oder Syntaxfehler. Mit beiden neuen Schaltern aus ändert sich nichts (gleiche Auswahl, gleiche Zahl und Reihenfolge der R()-Aufrufe, gleiche Kader und Vorschau), der Gleichschritt 5a bleibt auch mit Schaltern an symmetrisch, K02a bleibt generisch. Ohne Befund: die Korrekturen FT, die neuen Tests bis auf FU5, ältere Tests, Doku, Namen.

Korrekturen auf `mitarbeit/popolupo-fu-korrekturen` (auf K10f).

| # | Befund | Status |
|---|---|---|
| FU1 | **Mittel (nur mit Schalter):** Wer nach Saisonbelastung geschont wurde, saß mit voller Frische einen gezählten Bankplatz ab (Stimmung, Rivale). Jetzt trägt der Kader die Geschonten (`geschont`), das Spielergebnis `gs`, und `bankFall` entschuldigt sie als Rotation. | ✅ behoben |
| FU2 | **Niedrig (nur mit Schalter):** Auch die Relegation (ohne `wb`) wurde rotiert, die Vorschau zeigte die volle Elf. Jetzt nicht bei `o.wichtig`. | ✅ behoben |
| FU3 | **Niedrig:** FT2 griff im Spiel kaum, weil das Versprechen bis zur Entscheidung offen bleibt. Jetzt kostet das Zurücknehmen auch nichts, wenn der Spieler nicht mehr bei dir ist. | ✅ behoben |
| FU4 | **Niedrig, Doku:** K18i wirkt nur auf die Stärke, das Talent bei Talentlücken sehen die Vereine genau. So festgehalten (K18, Regeln). | ✅ behoben |
| FU5 | **Niedrig, Test:** Der Teil „dein Verein ohne Automatik“ im Test K10f war immer grün. Jetzt mit Belastung und mit dem Fall unter der Automatik. | ✅ behoben |
| FU6 | **Niedrig, Doku:** K10f verwies auf K10 §5 statt §7. Berichtigt. | ✅ behoben |

## FV. Prüfung der Korrekturen FU ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 41604cc..bad3ab0 gelesen, nichts ausgeführt. FU1 bis FU6 sind vollständig behoben. Kein Laufzeit- oder Syntaxfehler. Mit Schalter aus ändert sich nichts (`gs` bleibt leer, kein neuer R()-Aufruf), der Gleichschritt 5a bleibt symmetrisch. Die anderen Leser des Spielergebnisses (Statistik, Versprechen, Prämien, Live-Spiel, Speichern, Tests mit JSON-Vergleich) brauchen `gs` nicht. Bericht: `flutlicht-tools/pruefung-fv.md`.

Korrekturen auf `mitarbeit/popolupo-fv-korrekturen` (auf den Korrekturen FU, ohne die Welle-5-Zweige).

| # | Befund | Status |
|---|---|---|
| FV1 | **Niedrig (nur mit Schalter):** Die am Saisonende nachgeholte Relegation (Sicherheitsnetz für ältere Spielstände, `seasonEndLauf`) lief ohne `wichtig` und wurde wie ein Ligaspiel nach Belastung rotiert. Jetzt mit `wichtig` wie am Relegationstag (`js/ablauf.js`). Test K10f prüft den Anschluss. | ✅ behoben |
| – | Anmerkung ohne Befund: Ein geschontes Spiel deines Vereins unter der Automatik zählt gegen ein Einsatz-Versprechen, wie bei der Pokal-Rotation K13j und der Aufstellung durch den Stab. | so gewollt |

## FW. Prüfung von W5b, W5c1, W5d1 und der Korrektur FV ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat bad3ab0..954b5cf gelesen (Code, Stile, Tests, Schrift-Skript), nichts ausgeführt außer Perl zum Lesen der Schriftdatei. Kein Laufzeit- oder Syntaxfehler. FV1 richtig umgesetzt. Alle Farbvariablen definiert, alle Textfarben halten in beiden Themen 4,5 : 1 auf Grundfläche, Kachel und Knopf. Die Schriftdatei würde der Schrift-Prüfer OTS in Chrome und Firefox annehmen (Tabellengrößen, Verzeichnis, Prüfsummen, cmap, glyf geprüft). `V.buero()` liefert in keinem Zustand undefined, NaN oder null. Bericht: `flutlicht-tools/pruefung-fw.md`.

Korrekturen auf `mitarbeit/popolupo-fw-korrekturen` (auf W5e4, Welle-5-Strang).

| # | Befund | Status |
|---|---|---|
| FW1 | **Mittel:** Im hellen Thema hatte die Unterzeile im Knopf „Tag beenden“ durch `opacity:.8` nur 3,89 : 1. Jetzt Deckkraft als Farbvariable `--go-unter` (dunkel 0,8, hell 1), damit 5,17 : 1. | ✅ behoben |
| FW2 | **Niedrig:** Im hellen Thema waren Aktion (`--amber`) und Information (`--blue`) fast dasselbe Blau (Druckleiste ohne Teilung, Nachrichtenränder gleich). Information jetzt Petrol `#0e7490` (4,9 : 1 auf der Grundfläche), dein Wert in Reglern ebenso. Rote Karten auf der Anzeigetafel fest `#ff6b6b`, weil die Tafel in beiden Themen dunkel ist. | ✅ behoben |
| FW3 | **Niedrig:** Die Tabelle in der Büro-Kachel stand ohne Scroll-Hülle, bei 360 px und langen Vereinsnamen hätte die Seite seitlich gescrollt. Jetzt in `.tw`. | ✅ behoben |
| FW4 | **Niedrig:** Spieler bei der Nationalmannschaft erschienen in „Ausfälle“ und „Hinweise“ als „Name ()“. Jetzt `ausfallKurz` mit „bei der Nationalmannschaft“. | ✅ behoben |
| FW5 | **Niedrig, ohne Wirkung im Browser:** In der Schrift stand `head.xMin` 0 statt der echten Box, `fontRevision` 1.0 statt 0.1. Berichtigt, Datei neu erzeugt. | ✅ behoben |

## FX. Prüfung von W5d2, W5d3, W5e1 bis W5e5, W5f und den Korrekturen FW ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 954b5cf..7ec7f00 gelesen, nichts ausgeführt außer Perl (Schriftdatei, Streuung der Gesichtsmerkmale an 520 Namen). Kein Laufzeit- oder Syntaxfehler, alle Skripte laden im Simulator, `wappen()` und `gesicht()` liefern in keinem Fall undefined oder NaN. Nichts berührt `R()`, `Math.random` oder den Spielstand, Bilder und Einstellungen bleiben im Browser. Der Filter für eigene Wappen lässt keine Einschleusung zu. Schrift ohne Lücken, Tabellen nach Spezifikation. Bericht: `flutlicht-tools/pruefung-fx.md`.

Korrekturen auf `mitarbeit/popolupo-fx-korrekturen` (auf W5c3).

| # | Befund | Status |
|---|---|---|
| FX1 | **Mittel:** Die Gesichtsmerkmale kamen aus `hash32` ohne Nachmischen und hingen stark zusammen (Augen, Brauen, Nase, Mund lagen je Spieler fast gleich, Kopfbreite und -höhe ebenso). Jetzt mit `mix32` nachgemischt wie in `hashNormal`. Die Gesichter ändern sich dadurch einmal. | ✅ behoben |
| FX2 | **Niedrig:** Der Ton wurde nur beim ersten `pointerdown` freigeschaltet, das ist auf Touch-Geräten keine Nutzeraktivierung. Jetzt bei `click`, `keydown` und `touchend`, bis der Ton läuft. | ✅ behoben |
| FX3 | **Niedrig:** Taste M bei offenem Menü ließ das Häkchen „Ton an“ stehen. Jetzt `klangSetzen` mit festem Wert, das Häkchen zieht mit. | ✅ behoben |
| FX4 | **Niedrig, Doku:** K41 verlangte Ton aus bei „weniger Bewegung“. Die Einstellung betrifft nur Animationen, K41 §4 entsprechend berichtigt (vorläufig). | ✅ behoben |
| FX5 | **Niedrig:** Beim Vorspulen liefen An- und Schlusspfiff gleichzeitig, Jubel und Konfetti auch bei einer Niederlage. Jetzt holt das Spiel nach einem Sprung keine Einzelmomente nach, nur der Schlusspfiff kommt; Jubel bei eigenem Tor (seit FY1 auch bei zwei Toren in einer Minute). | ✅ behoben |
| FX6 | **Niedrig:** Ein eigenes Wappen als SVG ohne Größenangabe ergab ein leeres Bild. Jetzt füllt es die ganze Fläche. | ✅ behoben |
| FX7 | **Niedrig, Test:** `__check` baute bei jedem Aufruf alle Gesichter neu (Minuten im Fuzz-Test). Jetzt einmal je Seite. Dazu der Hinweis ohne Fund: `tests/ui-zwei-saisons.js` zählte alle Schalter im Menü statt nur der Erinnerungen; jetzt nur `erinnerungAus`. | ✅ behoben |

## FY. Prüfung von W5c2, W5c3 und den Korrekturen FX ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 3dcf15e..c0e89e4 gelesen. Kein Laufzeitfehler, kein undefined, NaN oder null in den neuen Kacheln, alles lädt im Simulator. FX1 bis FX7 sind behoben (FX1 mit Perl an 3.600 Namen nachgerechnet: Merkmale jetzt unabhängig). Die Sprung-Logik im Live-Spiel erkennt alle Wege, die Event-Listener werden richtig entfernt. Kein Zugriff auf Spielzufall oder Spielstand. Bericht: `flutlicht-tools/pruefung-fy.md`.

Korrekturen auf `mitarbeit/popolupo-fy-korrekturen` (auf den Korrekturen FX).

| # | Befund | Status |
|---|---|---|
| FY1 | **Niedrig:** Bei zwei Toren in einer Minute gab es weder Jubel noch Raunen (Bedingung „genau ein Tor“). Für das Vorspulen ist sie unnötig, das deckt der Sprung ab. Jetzt wieder Jubel, sobald du getroffen hast, sonst Raunen. | ✅ behoben |
| FY2 | **Niedrig:** Die Kabine zeigte einen abgegebenen Kapitän bis zum nächsten Wochenlauf weiter als Kapitän. Jetzt zählt er nur, solange er bei dir spielt (wie in `js/vorbereitung.js`). | ✅ behoben |
| – | Hinweise: K41 §4 versprach beim Vorspulen noch Tore, jetzt richtig „nur der Abpfiff“. Die Stadion-Kachel nannte „gut“ ab 90 % Auslastung, der Regler ab `RU.ausverkauftAb`; jetzt beide gleich. | ✅ behoben |

## FZ. Prüfung der Korrekturen FY, W5c4, W5e6 und W5e7 ohne Laufzeit (25. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat c0e89e4..6a8e4fe gelesen. Kein Laufzeitfehler, kein undefined, NaN oder null im Text, kein Zufall, keine Änderung am Spielstand. FY1 und FY2 behoben, die kleinen Gesichter in der Kabine sind auch bei der Leistung unbedenklich. Bericht: `flutlicht-tools/pruefung-fz.md`.

Korrekturen auf `mitarbeit/popolupo-fz-korrekturen` (auf W5e7).

| # | Befund | Status |
|---|---|---|
| FZ1 | **Mittel:** Die Stadion-Kachel zeigte „Auslastung %“ ohne Zahl (beim Ersetzen in FY ging der Wert verloren). Berichtigt. | ✅ behoben |
| FZ2 | **Niedrig:** Ein Aufstieg über die Relegation wurde nicht gefeiert. Jetzt zählt er mit (`sm.rw` gleich `sm.rel[1]`, ebenso für die 3. Liga). | ✅ behoben |
| FZ3 | **Niedrig:** Nach einer Entlassung am Saisonende zeigte die Bilanz nach dem Jobwechsel den Erfolg des neuen Vereins. Die Bilanz merkt sich jetzt deinen Verein (`sm.my`), gefeiert wird einmal je Karriere und Saison. | ✅ behoben |
| FZ4 | **Niedrig:** Die Kachel „Heute“ nannte im Urlaub eine Trainingseinheit. Jetzt „Urlaub, kein Training“. | ✅ behoben |
| FZ5 | **Niedrig:** Der Kachel „Frische“ fehlte das Symbol. Ergänzt; dazu nutzt sie jetzt die Zonen des Frische-Reglers (`RU.zonenFitness`). | ✅ behoben |
| FZ6 | **Niedrig:** Training- und Büro-Kachel zeigten die eigene Vorlage auch, wenn der Stab unter der Automatik plant. Jetzt „Der Stab plant (Automatik)“. | ✅ behoben |
| – | Hinweis, schon vorher: In der Kapitänswahl ließ sich ohne gültigen Kapitän der erste Spieler nicht wählen. Jetzt steht dann „Kapitän wählen“ als erste, nicht wählbare Zeile da. | ✅ behoben |

## GA. Prüfung der Korrekturen FZ und von W5e8 ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 6a8e4fe..127cb98 gelesen. FZ1, FZ2, FZ5, FZ6 und der Platzhalter der Kapitänswahl sind behoben, `autoB` ohne Nebenwirkung, Lizenz-Test 1 unberührt. Der Saisonwechsel-Bildschirm erscheint nur nach `newSeason` und lässt Klicks durch. Bericht: `flutlicht-tools/pruefung-ga.md`.

Korrekturen auf `mitarbeit/popolupo-ga-korrekturen` (auf W5e8). Der Tester-Strang war nicht betroffen.

| # | Befund | Status |
|---|---|---|
| GA1 | **Hoch:** Die FZ3-Korrektur las in der Saisonbilanz `my:m`, aber `m` gilt nur im Block davor. Jedes Saisonende brach mit einem ReferenceError ab, die Karriere stand. Jetzt `my:S.my`. Ursache: Ersetzung per Skript ohne Blick auf den Gültigkeitsbereich. | ✅ behoben |
| GA2 | **Niedrig:** Der Saisonwechsel-Bildschirm erschien auch beim Laden eines älteren Spielstand-Codes derselben Karriere oder bei einem neuen Spiel mit demselben Seed. Jetzt merkt er sich das Spielstand-Objekt und beginnt bei jedem neuen von vorn. | ✅ behoben |
| GA3 | **Niedrig:** Zwei Tipps passten nicht zum Code: Rotation ankündigen hilft nur vor einer englischen Woche, sonst ärgert es die Stammspieler; die Frische-Kachel zählt alle nicht frischen Spieler, nicht nur die deutlich geschwächten. Tipps und Kachel-Text berichtigt. | ✅ behoben |

## GB. Prüfung des ganzen Oberflächen-Strangs auf Fehler im Spielablauf (26. November 2026, popolupo, Prüf-Agent nur lesend)

Anlass: GA1 (Saisonende brach ab) wurde erst in einer Prüfung gefunden. Ein Agent hat 62ef689..c2a1b69 gelesen (alle Code-Änderungen von Welle 5 gegenüber dem Tester-Strang) und mit eigenen Perl-Prüfungen nach Gültigkeitsbereich, doppelten Namen, Syntax und dem Kommentar-Wächter abgesucht, jede mit Gegenprobe (sie findet GA1 im alten Stand). **Keine Funde.** Kein Weg durch das Spiel wirft (Start, Laden, neues Spiel, alle Zustände von `render`, Saisonende, neue Saison, Live-Spiel mit Fortsetzen, Menü, Spielerkarten), der Simulator lädt, kein Spielzufall und kein Spielstandfeld außer `S.summary.my`; Test 5a und alle Node-Tests gehen auf beiden Strängen gleich aus. Bericht: `flutlicht-tools/pruefung-gb.md`.

Umgesetzte Hinweise auf `mitarbeit/popolupo-gb-hinweise`:

| # | Hinweis | Status |
|---|---|---|
| GB-H1 | Eigene Wappen teilen sich den Browser-Speicher mit dem Spielstand. Jetzt höchstens `REGELN.darstellung.wappenMaxKB` (900 KB), sonst wird nichts gespeichert und eine Meldung erklärt warum. | ✅ umgesetzt |
| GB-H2 | Die Titelfeier merkte sich nur Seed und Saison. Jetzt je Spielstand-Objekt wie der Saisonwechsel. | ✅ umgesetzt |
| – | Weitere Hinweise ohne Wirkung im Spiel (Attrappe im Simulator ohne `setAttribute`, `stimmung()` setzt beim Zeichnen Startwerte wie schon auf dem Tester-Strang, Urlaub-Anzeige bei Relegationsteilnehmern am Saisonende) | vorgemerkt |

## GC. Prüfung von 36666e5, 8585589 und W5e9 ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 2ef156c..9e2391b gelesen. Kein Laufzeitfehler, kein Name außerhalb seines Gültigkeitsbereichs, kein fehlender Wert in Template-Strings. Wappen auf der Tafel für Amateur- und Auslandsvereine grau ohne Kürzel, ohne Fehler. Kein Test liest den Text der Tafel. Die Speichergrenze für eigene Wappen berührt den Browser-Test nicht. Kaderliste ohne Überlauf. Bericht: `flutlicht-tools/pruefung-gc.md`.

Korrekturen auf `mitarbeit/popolupo-gc-korrekturen` (auf W5e9).

| # | Befund | Status |
|---|---|---|
| GC1 | **Niedrig, nur Anzeige:** `liveRender` schrieb die Anzeigetafel bei jedem Takt neu, dadurch startete der Einlauf in den ersten 1,3 Sekunden neu und flackerte. Jetzt schreibt es die Tafel nur, wenn sich ihr Inhalt ändert. | ✅ behoben |
| – | Hinweis: Die Titelfeier hielt das alte Spielstand-Objekt im Speicher fest. Jetzt `WeakMap`. | ✅ umgesetzt |

## GD. Prüfung der Korrekturen zu Testlauf 10 und von K43 ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 566ae45..7a3c747 gelesen.

- Kein Laufzeitfehler, kein Name außerhalb seines Gültigkeitsbereichs, kein fehlender Wert in Template-Strings.
- „Normal“ verhält sich genau wie vorher, die Gleichschritt-Tests brechen nicht.
- Im Europapokal bleiben es 36 Teilnehmer je Wettbewerb, auch für Titelverteidiger, in der Qualifikation und ohne deutschen Verein in der Europa League.
- `karteNurSchlecht` trifft fünf Karten, alle gehen wirklich nur schlecht aus, keine Kette hängt an ihnen.

Bericht: `flutlicht-tools/pruefung-gd.md`.

Korrekturen auf `mitarbeit/popolupo-gd-korrekturen` (auf dem Messskript K43b).

| # | Befund | Status |
|---|---|---|
| GD1 | **Mittel, nur Leicht:** In der ersten Saison setzte `setTarget` die Nebenziele vor dem Tausch in die Europa League. Ein Champions-League-Starter konnte ein unerfüllbares Nebenziel „Champions League“ bekommen. Jetzt wird erst getauscht. | ✅ behoben |
| GD2 | **Mittel, nur Leicht:** Nach einem Jobwechsel zu einem Verein in der Champions League spielte man sie doch. Jetzt (vorläufig): Vor der Auslosung tauscht `takeJob` wie beim Spielstart. Nach der Auslosung bieten solche Vereine auf Leicht keinen Job an (`euClFest` in mkJobs, Jobangebot und Rettung). | ✅ behoben |
| GD3 | **Niedrig, Leicht und Schwer:** Beim Wunderkind („Laufen lassen“) ist die Chance die des schlechten Ausgangs, das Glück wirkte dort verkehrt herum. Neues Merkmal `pech:true` an der Wirkung dreht das Glück um. Der Trainingsweltmeister bleibt ein Kartenausgang mit Glück (K43 §3.4 präzisiert). | ✅ behoben |
| GD4 | **Niedrig, nur Leicht:** Texte nannten Punktabzug und Champions League. Jetzt nennen Lizenzhinweis, Saisonziel und Tabellenlegende den Gönner und die Europa League, und der Tausch kommt mit einer Meldung samt Grund. | ✅ behoben |
| – | Hinweis: Fehlt `kartenNegativ` in einer Stufe, fielen böse Karten still weg. Jetzt gilt ohne Angabe 1. | ✅ umgesetzt |
| – | Hinweis: Tests frieren REGELN nicht mehr ein. Bewusst so, damit Tests Regelwerte verstellen können; im Browser bleibt REGELN eingefroren. | entschieden |
| – | Hinweis: Alte Spielstände auf Leicht bekommen die Regeln aus K43 sofort. Gewollt, die Stufe gilt für den ganzen Spielstand. | entschieden |

## GE. Prüfung von W5e11, W5e12, W5f2, W5f3 und W5f4 ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 7a3c747..98c4191 gelesen.

- Kein Laufzeitfehler, auch nicht in Node.
- Die Atmosphäre läuft nie doppelt und stoppt auf allen Wegen aus dem Live-Fenster.
- Die Abpfiff-Klasse bleibt nicht am nächsten Spiel hängen. Die Entlassung erscheint einmal, lässt Klicks durch und fehlt bei „weniger Bewegung“.
- Alte Klang-Einstellungen funktionieren weiter. Weder Spielzufall noch Spielstand ändern sich.

Bericht: `flutlicht-tools/pruefung-ge.md`.

Korrekturen auf `mitarbeit/popolupo-ge-korrekturen` (auf den Korrekturen GD).

| # | Befund | Status |
|---|---|---|
| GE1 | **Mittel, nur Klang:** Die Atmosphäre setzte bei jedem Start etwa 2 Sekunden lang viel zu laut ein (der erste Pegel begann beim Grundwert 1 des Knotens), auch bei Stadion 0. Jetzt Startwert direkt am Knoten, Pegel vom aktuellen Wert aus (`atmoHalten`), kein Start bei Stadion 0. | ✅ behoben |
| GE2 | **Niedrig, nur Anzeige:** Das Abpfiff-Licht folgte dem Spielstand, auch wenn das Elfmeterschießen oder das Gesamtergebnis im Rückspiel anders entschied. Jetzt erst Elfmeterschießen, dann Gesamtergebnis, dann Spielstand. | ✅ behoben |
| GE3 | **Niedrig, nur Klang:** Mit „bei Tor anhalten“ wurde die Menge nach einem Tor nicht lauter, und nach Ton an oder Rückkehr in den Tab blieb es in Spielpausen still. Jetzt ein eigener Jubel-Zweig (`atmoTor`), leiser nur vor dem Anpfiff und in der Halbzeit, und `atmoNachfuehren` bei Ton an, Lautstärke und Rückkehr in den Tab. | ✅ behoben |
| GE4 | **Niedrig, nur Klang:** Der Brief-Ton verglich nur Anzahlen. Jetzt vergleicht er die Karten und Angebote selbst. | ✅ behoben |
| – | Hinweise: Stumm und versteckter Tab jetzt sofort still. Klangaufrufe in `liveRender` mit try/catch. Entlassung als reines Bild (`aria-hidden`), der Dialog sagt „Entlassen!“. Attrappe in tests/sim.js mit `setAttribute` und `remove`. | ✅ umgesetzt |
| – | Hinweis: Ein Teilausschluss (leerer Block) wirkt nicht auf die Atmosphäre. | später |

## GF. Prüfung der Korrekturen GD und GE, des Messskripts K43b und der Schrift W5d4/W5d5 ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 98c4191..b06cbf4 gelesen. **Keine Funde.**

- GD1 bis GD4 und GE1 bis GE4 sind behoben, ohne neue Fehler. „Normal“ ist unverändert, auch die Zahl der R()-Aufrufe.
- Das Messskript würde nach dem Lesen laufen und richtig zählen.
- Die kern-Tabelle entspricht der Spezifikation (Format 0), auch in der eingecheckten Schriftdatei.

Bericht: `flutlicht-tools/pruefung-gf.md`.

Hinweise umgesetzt auf `mitarbeit/popolupo-gf-hinweise` (auf den Korrekturen GE):

| # | Hinweis | Status |
|---|---|---|
| 1 | Tests für GD1 (Nebenziel passt zum Wettbewerb) und GD2 (Jobwechsel vor und nach der Auslosung) in tests/schwierigkeit.js | ✅ umgesetzt |
| 2 | Erstes „Ton an“ der Sitzung: Atmosphäre nach `resume` nachführen. Bei einem Tor erst die Schleife, dann der Jubel. | ✅ umgesetzt |
| 3 | `euClFest` nur in der Spielzeit (`play`), nicht in der Sommerpause | ✅ umgesetzt |
| 4 | Rücktritt auf Leicht vor der Auslosung: Der alte Verein bleibt in der Europa League. Selten, so gelassen (K43 §3.2). | entschieden, vorläufig |
| 5 | K43 §6 nennt die neuen Tests | ✅ umgesetzt |

## GG. Prüfung von 266247b, der Prüfregeln in tests/welt.js, der Kalibrierung und von „Mitwachsend“ ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat b06cbf4..6259798 gelesen.

- „Mitwachsend“ wertet die abgelaufene Saison richtig. Die Folge beginnt ohne Titel neu, die Stufe sinkt nie, und der Wechsel kommt vor der Einteilung des Europapokals.
- Kein Laufzeitfehler. Auf den festen Stufen unveränderte Würfe. Kein Test wird sicher rot.

Bericht: `flutlicht-tools/pruefung-gg.md`.

Korrekturen auf `mitarbeit/popolupo-gg-korrekturen` (auf K43c).

| # | Befund | Status |
|---|---|---|
| GG1 | **Mittel, nur „Mitwachsend“:** Der Kreditrahmen sank beim Wechsel sofort, das konnte ohne Warnung zur Insolvenz mit Punktabzug führen. Jetzt gilt in der Saison des Wechsels noch der alte Rahmen (`kreditFaktor`), der Zähler der Insolvenz beginnt neu, und die Meldung nennt beide Rahmen und den Fehlbetrag, falls das Konto schon darunter liegt. | ✅ behoben |
| GG2 | **Niedrig, Text:** Zwei Texte nannten noch vier Wochen bis zum offiziellen Wechselwunsch. Die Kabine nimmt die Zahl jetzt aus der Regel, der Tipp sagt „einige Wochen“. | ✅ behoben |
| – | Hinweise: Menü zeigt „(mitwachsend)“. Saisonziel und Talentsterne wechseln mit der Stufe, gewollt und in K43 §5 genannt. Test für die Reihenfolge im Saisonwechsel (Quelltext) und den Kreditrahmen nächste Saison. tests/welt.js zählt nur Konten, die länger unter dem Kreditrahmen liegen, als die Regeln bis zur Insolvenz erlauben. Der Langlauf misst „Mitwachsend“ mit. | ✅ umgesetzt |

## GH. Prüfung der Korrekturen zu Lauf 11 und des neuen „Mitwachsend“ ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat d38f98d..0368e92 gelesen.

- Kein Laufzeitfehler, auch mit Spielständen der ersten Fassung.
- Die Bewertung wertet Ziel, Meister mit Vorsprung, Aufstieg, Abstieg samt Relegation, Pokal und Europapokal richtig. Tote Zone und Grenze stimmen mit K43 §5.3.
- Ohne „Mitwachsend“ sind alle Hebel exakt neutral, mit gleich vielen Würfen. Die Hebel wirken nur auf deinen Verein und bleiben in ihren Grenzen.
- K43f nachgerechnet, geht auf.

Bericht: `flutlicht-tools/pruefung-gh.md`.

Korrekturen auf `mitarbeit/popolupo-gh-korrekturen` (auf K43d).

| # | Befund | Status |
|---|---|---|
| GH1 | **Niedrig:** Der Zuschuss des Partners stand in keiner Finanzübersicht, weil er vor dem Zurücksetzen der Saisonfinanzen gebucht wurde. Die Bewertung läuft jetzt nach `finanzenSaisonstart`. Die Europapokal-Titel der alten Saison merkt sich `newSeasonLauf` vor `europaAnlegen`. Der Test zur Reihenfolge ist angepasst. | ✅ behoben |
| GH2 | **Niedrig, Test:** fuzz-karrieren gab Angebote nur mit Ablösefeld ab und prüfte Vereinslose, Vorverträge und vereinbarte Ablösen nicht mehr. Jetzt genügt das Feld für die Jahre. | ✅ behoben |
| – | Hinweise: Partner nur für den Verein der Durststrecke, nicht nach einem Jobwechsel am Saisonende. Spielstände der ersten Fassung kommen auf die Grundlage Normal. Test für das Glück bei Karten mit „Mitwachsend“. Kommentare und tests/README.md nachgezogen, regeln-fest und der Langlauf eingetragen. | ✅ umgesetzt |
| – | Hinweis: Die Vertrauensanzeige im Büro zeigte die Grenze fest. Seit K43e nimmt sie die echte Grenze (`zonenVertrauen`). | ✅ umgesetzt (K43e) |

## GI. Prüfung von K43e und der Korrekturen zu Lauf 12 ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 824337d..a36f093 gelesen.

- `euPlanPruefen` rechnet in den richtigen Tageseinheiten, legt nie auf einen vergangenen Tag und lässt fremde Spiele der 2. und 3. Liga in Ruhe. Es würfelt nicht und kostet wenig.
- `maxJeSaison` zählt richtig: Ein Wechsel im Sommer zählt zur alten Saison, je Verein und Saison sind es höchstens 3.
- `zonenVertrauen` stimmt für alle Stufen und für „Mitwachsend“.

Bericht: `flutlicht-tools/pruefung-gi.md`.

Korrekturen auf `mitarbeit/popolupo-gi-korrekturen` (auf t12).

| # | Befund | Status |
|---|---|---|
| GI1 | **Mittel:** Die zwei Fälle aus Lauf 12 haben keinen erlaubten Tag: dein Verein dienstags Champions League, der Ligagegner donnerstags davor und danach Europapokal. Das Sicherheitsnetz griff dann zur Notregel und schob das Spiel täglich zwischen Samstag und Sonntag hin und her. Jetzt verlegt das Netz nur auf einen freien Tag (`ligaVerlegen` mit `nurFrei`). Unvermeidbare Fälle zählt `tests/wettbewerbe.js` getrennt und nicht als Fehler. Das Champions-League-Spiel auf Mittwoch zu legen, griffe an sechs Stellen in den Europapokal ein und bleibt vorerst aus (vorläufig). | ✅ behoben (vorläufig) |
| GI2 | **Niedrig:** Das Netz konnte auf morgen oder heute verlegen. Jetzt frühestens übermorgen (`ab`). | ✅ behoben |

## GJ. Prüfung der Ligaklausel der Computer-Vereine und der Messskripte ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat ba186df gelesen.

- `lastLg` ist zum Zeitpunkt der Kürzung für alle Vereine die Liga der Vorsaison. Die Kürzung läuft je Saisonwechsel genau einmal und würfelt nicht.
- Gleichschritt 5a und `tests/schwierigkeit.js` erreichen keinen Saisonwechsel.
- Test 4b, `finanzmodell` und `kalibrierung` sind ohne Syntax- oder Bereichsfehler.

Bericht: `flutlicht-tools/pruefung-gj.md`.

Korrekturen auf `mitarbeit/popolupo-gj-korrekturen` (auf t18-ligaklausel).

| # | Befund | Status |
|---|---|---|
| GJ1 | **Mittel:** Ob gekürzt wurde, hing davon ab, wer den Verein am 1. Juli führt, nicht davon, wer den Vertrag geschlossen hat. Dein Startkader blieb nach einem Abstieg ungekürzt. Jetzt gilt für alle Vereine dieselbe Regel: Was du aushandelst, steht in `p.lk`, „keine“ ausdrücklich als 0. Alles andere hat die übliche Klausel. Verlängerung durch den Verein und Vertragsende setzen auf die übliche zurück. | ✅ behoben |
| GJ2 | **Mittel:** Die Kürzung blieb bis zum Vertragsende, auch nach dem Wiederaufstieg, und die Stimmung sah einen unterbezahlten Spieler. Jetzt gilt das Gehalt je Liga: `p.lkAlt` merkt das alte Gehalt, nach dem Wiederaufstieg gilt es wieder, ein zweiter Abstieg kürzt nicht noch einmal. Stimmung und Neid-Karte messen das Vertragsgehalt (`gehaltVertrag`). | ✅ behoben |
| GJ3 | **Niedrig:** „neu in der Liga“ mischte Absteiger und Aufsteiger. Jetzt drei Gruppen. | ✅ behoben |
| GJ4 | **Niedrig:** Die Ausnahme für Leihen und vereinbarte Wechsel griff nie, weil beide vorher schon abgewickelt sind. Jetzt wird nicht gekürzt, wer am Tag des Saisonwechsels kam (`p.seit`). Leihen waren schon richtig. | ✅ behoben |

## GK. Prüfung des Sicherns als Datei (L1) ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat cb7ea4b und 070ff70 gelesen (gebaut von Claude, Lücke L1).

- Die Datei enthält genau dasselbe wie `save()`. Beim Laden laufen dieselben Umstellungen wie bei `loadLocal`.
- Leere Datei, kein JSON und eine andere Version ändern nichts.
- Der Dateiname ist sicher, alle neuen Zugriffe auf den Browser-Speicher stehen in try/catch, der Merker liegt nicht im Spielstand.
- Die Erinnerung verbraucht keinen Zufall und kommt höchstens einmal je Saison.

Bericht: `flutlicht-tools/pruefung-gk.md`.

Korrekturen auf `mitarbeit/popolupo-k24-antworten` (auf `claude/compassionate-galileo-bsbua4`).

| # | Befund | Status |
|---|---|---|
| GK1 | **Hoch:** „Datei laden“ ersetzte die laufende Karriere sofort, auch im Browser-Speicher, ohne Rückfrage. Auf dem Startbildschirm auch die gespeicherte hinter „Weiterspielen“. Jetzt fragt das Spiel nach und nennt beide Stände. Vorher lässt sich der aktuelle Stand als Datei sichern. | ✅ behoben |
| GK2 | **Mittel:** Die Prüfung war zu dünn. `{"v":4,"teams":[],"pl":[]}` überschrieb den Browser-Speicher, erst danach stürzte das Zeichnen ab. Jetzt prüft `spielstandFehler` gründlich, und `spielstandUebernehmen` speichert erst nach erfolgreichem Zeichnen. Bei einem Fehler kommt der alte Stand zurück. | ✅ behoben |
| GK3 | **Mittel:** „gesichert“ kam, bevor feststand, dass eine Datei entstand. Die Adresse wurde nach 1 s freigegeben. Jetzt nach 60 s, und die Meldung sagt ehrlich, dass man im Download-Ordner nachsehen soll. | ✅ behoben (Gerätetest offen) |
| GK4 | **Mittel:** Der Merker galt je Gerät statt je Karriere. Jetzt mit Seed und Trainername. | ✅ behoben |
| GK5 | **Mittel, später:** Nach einem Versionssprung passen alte Dateien nicht mehr. Die Meldung für neuere Dateien ist jetzt richtig, die Umstellung für Dateien steht als offen in `_luecken.md`. | ✅ seit 14.12.2026: Rahmen zum Umstellen (`SPIELSTAND_SCHRITTE`, `spielstandHeben`, PLAN U2) für automatischen Stand, Plätze und Dateien |
| GK6 | **Mittel:** Die Prozentanzeige zählte nur den Spielstand. Jetzt mit Wappen und Einstellungen. Der Rest zu Safari entfällt: Zielplattform ist die Windows-App mit Chromium (Entscheidung des Nutzers, 27.11.), siehe `_luecken.md`. | ✅ |
| GK7 | **Niedrig:** Die Meldung bei vollem Speicher nennt jetzt die Datei. Wirft der Browser-Speicher einen Fehler, kommt die Erinnerung trotzdem. | ✅ behoben |
| GK8 | **Test:** `instanceof Map/Set/Date` griff über die vm-Grenze nie. Jetzt `Object.prototype.toString`. | ✅ behoben |
| GK9 | **Test:** `tests/ui-sicherung.js` prüft jetzt Rückfrage und Abbrechen, einen Stand mit leeren Listen, die Meldung bei einer Datei mit Syntaxfehler und den Startbildschirm mit gespeicherter Karriere. | ✅ behoben |
| GK10 | **Niedrig, älter:** Der Stab-Index (`STAB_IX`) wurde beim Laden nicht geleert. Jetzt in `spielstandUebernehmen` und `loadLocal`. | ✅ behoben |

## GL. Prüfung der Windows-App und des Stadionnamens (K24d) ohne Laufzeit (26. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 4954d44 (Windows-App mit Electron, von Claude) und f19c6b6 (K24d, von Claude) gelesen.
- Die App ist abgesichert: `contextIsolation`, `sandbox` und kein `nodeIntegration`. Das Muster für den Namen verhindert Schreiben außerhalb des Ordners.
- Die Paketversionen sind fest, die Lockdatei hat Prüfsummen.
- Computer-Vereine buchen weiter die volle Werbung, der Posten „Stadionname“ steht in `RFP.laufend`.
- Nach dem Zusammenführen geht nichts mehr am Spielstand direkt über `localStorage`.

Bericht: `flutlicht-tools/pruefung-gl.md`.

Korrekturen auf `mitarbeit/popolupo-t19-korrekturen` (auf `claude/compassionate-galileo-bsbua4`, mit GK).

| # | Befund | Status |
|---|---|---|
| GL1 | **Mittel:** Ohne eigene Wahl wechselte der Stadionname jede Saison (Einjahresangebot), jedes Mal mit Fanärger, auch bei derselben Firma. Jetzt laufen die Angebote drei, drei und fünf Saisons. Strafe nur bei neuem Namen, Automatik und Vorstand nehmen eine Verlängerung. | ✅ behoben |
| GL2 | **Mittel:** Der Traditionsname galt nach einem Jobwechsel für den neuen Verein weiter. Jetzt setzt `werbungNeuerVerein` ihn zurück. | ✅ behoben |
| GL3 | **Niedrig:** Offene Angebote aus einem alten Stand behalten nach dem Aufstieg den Preis der alten Liga. | offen (selten) |
| GL4 | **Niedrig:** Brust und Stadion bekamen denselben umstrittenen Geldgeber. Jetzt ein Name je Fläche. | ✅ behoben |
| GL5 | **Niedrig:** Die Fankultur zählte doppelt (−3 bis −9). Jetzt gebucht −3 − 1 × Fankultur, insgesamt −3 bis −6. | ✅ behoben |
| GL6 | **Niedrig:** Schwierigkeit und Werbewert wirken auf die 12 %. Entschieden: gewollt wie bei den anderen Flächen (K24 „Nach Prüfung GL“). | ✅ entschieden |
| GL7 | **Mittel:** Speichern in der App war nicht sicher gegen Stromausfall (kein fsync, Kopie statt Umbenennen). Jetzt: fsync, dann umbenennen. Eine leere Hauptdatei wird nicht zur Sicherung. | ✅ behoben |
| GL8 | **Mittel:** Unter Windows scheiterte das Umbenennen gelegentlich (EPERM, EBUSY). Jetzt bis zu fünf Versuche, der Fehlercode steht in der Konsole. | ✅ behoben |
| GL9 | **Niedrig, ungemessen:** Synchrones Schreiben von 3–4 MB bei fast jeder Aktion. Jetzt schreibt die App einen unveränderten Stand nicht noch einmal (ein Textvergleich, `tests/spielstand.js` Nr. 6). Ob das Schreiben geänderter Stände auf langsamen Platten stört, ist weiter ungemessen. | ✅ teilweise |
| GL10 | **Niedrig:** Eine auf das Fenster gezogene Datei ersetzte das Spiel. Jetzt darf nur das Spiel selbst geladen werden. | ✅ behoben |
| GL11 | **Niedrig:** Der Workflow hatte keine `permissions`, und der Checkout behielt den Token. Jetzt `contents: read` und `persist-credentials: false`, dazu `schrift/**` in den Pfaden. | ✅ behoben |

## GM. Prüfung von Nachverhandeln (K24e) und Ausstieg (K24f) ohne Laufzeit (27. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 0d012ff und 201f8b5 (beide von Claude) im zusammengeführten Stand 5cf61eb gelesen.
- Zufall nur aus eigenen Strömen, Neuladen bringt keinen neuen Wurf, Sperren für umstrittene Angebote, Verlängerungen und Automatik greifen.
- Das Geld ist auf allen Flächen gleich erhöht, die Schwierigkeit wirkt einmal.
- Zeitpunkt des Ausstiegs, Abstiegsjahr und Meldung stimmen, alte Spielstände sind abgedeckt.

Bericht: `flutlicht-tools/pruefung-gm.md`. Korrekturen auf `mitarbeit/popolupo-t20-zusammen`.

| # | Befund | Status |
|---|---|---|
| GM1 | **Mittel:** Nach dem Nachverhandeln konnte vorne der umstrittene Geldgeber stehen, und der Vorstand nahm das erste Angebot. Jetzt nimmt er das erste nicht umstrittene (`ersteNormale`), auch bei der Brust (`ablauf.js`). | ✅ behoben |
| GM2 | **Mittel:** Bei einem Spielraum von 3–15 % gelangen +15 % und +20 % nie. Jetzt 3–22 %: +5 % etwa 89 %, +10 % 63 %, +15 % 37 %, +20 % 11 %. | ✅ behoben (vorläufig) |
| GM3 | **Niedrig:** Nach einer Saison mit Traditionsnamen kostete die Rückkehr des alten Namens keine Fanstimmung. Jetzt setzt `stadionBehalten` den Merker zurück. | ✅ behoben |
| GM4 | **Niedrig:** Wer über die Ausstiegsklausel ging, konnte gleich wieder anbieten. Jetzt merkt `S.werbWeg` ihn für die Saison, auch bei der Brust. | ✅ behoben |
| GM5 | **Niedrig:** Offene Angebote überlebten den Saisonwechsel, und der Spielraum wurde neu gewürfelt. Jetzt verfallen sie in `werbungSaison` (behebt auch GL3). | ✅ behoben |
| GM6 | **Test:** Neu ist `tests/werbung.js` Nr. 32: Der Vorstand nimmt nie den umstrittenen Geldgeber, Nachverhandeln lässt `S.zufall` unberührt, offene Angebote verfallen. Nr. 31 prüft zusätzlich, dass dieselbe Firma nicht gleich wieder anbietet. | ✅ behoben |
| GM7 | **Niedrig:** K24 §12 widersprach sich zum Ausstieg. | ✅ behoben |

## GN. Prüfung des gepackten Spielstands ohne Laufzeit (27. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 2ef1b7f gelesen. Er hat den Packer von Hand durchgerechnet und in Perl nachgebaut.
- LZW läuft auf beiden Seiten gleich, auch an der Grenze und im Fall KwKwK.
- Die Bits laufen nie über, und die Zeichen liegen in 32 bis 32799.
- UTF-8 geht hin und zurück, auch mit `%`, Emoji und Umlauten.
- Ein abgelehntes Speichern lässt den alten Stand stehen.
- Text-Code, Datei und Windows-App bleiben ungepackt.

Bericht: `flutlicht-tools/pruefung-gn.md`. Korrekturen auf `mitarbeit/popolupo-t20-zusammen`.

| # | Befund | Status |
|---|---|---|
| GN1 | **Mittel, ungemessen:** Im gepackten Modus packt und prüft jedes `save()` den ganzen Stand, auf dem Handy grob eine Sekunde je Klick. Jetzt wird nach 1,5 s Ruhe gespeichert, sofort beim Verlassen der Seite. Unveränderte Stände werden nicht neu gepackt, nach einem Fehlschlag erst am nächsten Spieltag wieder. | ✅ behoben |
| GN2 | **Test:** Zweites Speichern im gepackten Modus und „auch gepackt zu groß“ (alter Stand bleibt, Meldung kommt) fehlten. Jetzt in `tests/spielstand.js` Nr. 5, dazu das alte Format FLZ1. | ✅ behoben |
| GN3 | **Niedrig, Risiko:** Das feste Wörterbuch lernte nur aus den ersten 200 bis 300 KB. Jetzt beginnt es neu, wenn es voll ist (FLZ2). | ✅ behoben |

## GO. Prüfung von Gehaltsrahmen bei Verlängerungen und Auffüllen nach dem Jobwechsel ohne Laufzeit (27. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat b16a7bd und 87ac333 gelesen und von Hand nachgerechnet.
- `verlaengerGehalt` rechnet richtig: Die Erhöhung geht gegen den Rahmen, ein sinkendes Gehalt gilt immer. Dein Verein ist nur in der Automatik betroffen, mit derselben Regel wie beim Kauf.
- Der Zufall bleibt deterministisch, auch im Gleichschritt-Test `lizenz` Nr. 5a.
- Die geänderten Tests und `tests/akzeptanz-sweep.js` sollten fehlerfrei laufen.

Bericht: `flutlicht-tools/pruefung-go.md`. Korrekturen auf `mitarbeit/popolupo-t24-abwehr`.

| # | Befund | Status |
|---|---|---|
| GO1 | **Mittel:** Verlängerte ein Verein nach dem Abstieg zum gekürzten Gehalt, blieb der Merker der Ligaklausel stehen. Nach dem Wiederaufstieg sprang das Gehalt ohne Gehaltsrahmen zurück, Stimmung und Gehaltsneid sahen bis dahin das alte Gehalt. Jetzt löscht jeder neue Vertrag den Merker (Verlängerung zum Saisonende, frühe Verlängerung, Unterschrift). Test `vertraege` Nr. 4d. | ✅ behoben |
| GO2 | **Niedrig:** Die Einstellung „Innenverteidiger 0,95 zur Abwehr Mitte“ im Vergleichsskript senkt auch den Anteil an der Abwehr außen von 0,10 auf 0,05. Name, Kopf und README sagen das jetzt. | ✅ behoben |
| GO3 | **Niedrig, Test:** `tests/welt.js` Nr. 7 zählte das Auffüllen des alten Vereins nach einem Jobwechsel als Auffüllen am Ende des Sommerfensters. Das verfälschte nur die Diagnose kleiner Kader. Jetzt zählt es nicht mehr mit. | ✅ behoben |

## GP. Prüfung von Abwehrdruck, Geldmessung und Kauf im Ausland ohne Laufzeit (27. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 26cfe3b und e0958f3 gelesen und von Hand nachgerechnet.
- Der Kauf im Ausland bricht nichts. Ein Poolspieler hat danach alle Felder, die Kader, Kabine, Training, Aufstellung und Spielstand brauchen. Vereinbarte Wechsel sind geschützt.
- Budget, Vereinswert, Gehaltsrahmen, Obergrenze je Fenster, Kadergröße und Transfersperre gelten auch im Ausland. Der Zufall bleibt deterministisch, `lizenz` Nr. 4 und 5a bleiben gleich.
- Die Geldmessung in `welt` Nr. 7 ändert den Lauf nicht und zählt nichts doppelt.
- Hinweis ohne Fehler: Bei einer Suche im Ausland stünden rund 1.660 Poolspieler gegen die Handvoll Gelisteter im Inland. Fast jede Suche endete dann im Ausland. Jetzt beobachtet ein Verein je Suche 5 / 3 / 2 zufällige Auslandsvereine (`RCV.ausland.vereine`), der Abschlag in der Wahl ist 2 statt 1.

Bericht: `flutlicht-tools/pruefung-gp.md`. Korrekturen auf `mitarbeit/popolupo-t25-geld`.

| # | Befund | Status |
|---|---|---|
| GP1 | **Mittel, Entscheidung:** Führt der Stab deine Transfers, kaufte er schon vor der B-Lizenz im Ausland, K36 sagte „nur im Inland“. Entschieden (vorläufig): Der Stab kauft wie die Computer-Vereine, die Lizenz gilt für dich. So bleiben beide Welten im Gleichschritt-Test gleich. K36 und K32 Nr. 19 angepasst. | ✅ entschieden |
| GP2 | **Niedrig:** Die Sperre gegen den Rückkauf galt nur nach der Abwanderung. Jetzt setzt `insAusland` sie bei jedem Wechsel ins Ausland, auch wenn du verkaufst. | ✅ behoben |
| GP3 | **Niedrig:** Die Abwanderung konnte einen Spieler verkaufen, der im selben Sommer aus dem Ausland kam. Jetzt wandert niemand ab, der vor weniger als 180 Tagen kam (`abwanderung.sperreTage`). | ✅ behoben |
| GP4 | **Test:** Die Prüfung der Rückkaufsperre in `welt` Nr. 4b wäre auch ohne Sperre grün gewesen. Jetzt mit Gegenprobe: ohne Sperre ist der Spieler der Kandidat, mit Sperre keiner. | ✅ behoben |
| GP5 | **Test:** `transfers` zählte als „Wechsel unter Computer-Vereinen“ jede Meldung „Wechsel perfekt“, also auch Abwanderung und Käufe im Ausland. Jetzt zählt nur ein Wechsel mit deutschem Verkäufer. | ✅ behoben |
| GP6 | **Doku:** Der Nachtrag in K04 las sich, als lägen die Auswärtssiege im Ziel, Lauf 25 meldete sie aber rot. Dazu stand „noch nie gelaufen“ bei Skripten, die längst liefen. Berichtigt. Der Heimvorteil sinkt gleichzeitig von ×1,03 auf ×1,025 (vorläufig). | ✅ behoben |

## GQ. Prüfung von Jahresabschluss, Zufall je Spieler und den Werten aus Lauf 26 bis 29 (28. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 631c67b..839760f gelesen und von Hand nachgerechnet.
- `kiUeberschuss` lässt deinen Verein aus und senkt kein Konto unter die Rücklage. Mit `an:false` ändert sich nichts. Die Abbuchung läuft nach Auf- und Abstieg und Fernsehgeld, aber vor dem ersten Sommerbudget, und `welt` Nr. 7 zählt sie nicht doppelt.
- Zufall je Spieler und je Verein: `mitStrom` stellt den alten Strom auch bei einem Fehler wieder her, auch wenn Aufrufe ineinanderstecken. In den vier Stellen zieht nichts aus `Math.random`. Spieler-Nummern sind eindeutig und werden gespeichert. Der aktive Strom liegt nie im Spielstand, deshalb zieht ein Spiel nach dem Laden dieselben Zahlen wie ohne Laden.
- Hinweis ohne Fehler: Spätere Ziehungen aus den Strömen „Tag“ und „Training“ bekommen jetzt andere Zahlen. Das schadet nichts, aber Werte zu einem festen Seed (etwa Seed 5 in `kabine`) verschieben sich in Lauf 30.
- Die drei neuen Werte (`ausland.chance`, `kabine.ki.gelingt`, `bank.rivale.je`) werden genau dort gelesen, wo die Kommentare es sagen.
- Tests: `kabine` 14 und 16, `zweite` Nr. 11 (`entlassen` abgeschaltet, `ruecktritt` geht nur über einen Knopf), `welt` und `spielstand` sind richtig.

Bericht: `flutlicht-tools/pruefung-gq.md`. Korrektur auf `mitarbeit/popolupo-gq-korrekturen`.

| # | Befund | Status |
|---|---|---|
| GQ1 | **Niedrig:** Mit `bank.rivale.je` 1,5 sinkt die Stimmung in halben Schritten. Die Spielerkarte rundete auf ganze Zahlen und zeigte im 4. Spiel „−2“ statt „−1,5“. Jetzt zeigt sie eine Nachkommastelle, wenn der Wert eine hat. | ✅ behoben |

## GR. Prüfung von Fan-Stimmen (L5) und Investor (L4) (28. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat cba66b7..c10923d gelesen und von Hand nachgerechnet.
- **Fan-Stimmen:**
  - Sie schreiben nichts in den Spielstand und ziehen keine Zufallszahl. Gefüllt werden nur Zwischenspeicher außerhalb des Spielstands.
  - Ohne Spielplan, im Sommer, nach einer Entlassung und bei Pokal, Relegation, Amateuren oder Auslandsvereinen stürzt nichts ab.
  - Texte und Namen sind geschützt.
- **Investor:**
  - Mit Schalter aus bleibt die Karte aus dem Mischen, der Kartenstrom ändert sich nicht.
  - Das Menü funktioniert mit dem Pfad `finanzen.investor`.
  - Die Bewertung bleibt bei offener Karte erhalten, auch nach dem Laden.
  - Beim Jobwechsel wird die offene Karte vorher abgelehnt.
  - Keine Wirkung kommt doppelt, mehr als 49 % gibt es nicht.
- Beide Tests sind logisch richtig.

Bericht: `flutlicht-tools/pruefung-gr.md`. Korrekturen auf `mitarbeit/popolupo-t30-feinschliff`.

| # | Befund | Status |
|---|---|---|
| GR1 | **Niedrig:** Die Forumstexte zu „Entscheidungen“ sprachen nur vom Verkauf von Lieblingen, die zum „Umfeld“ nur vom Fan-Gespräch. Beide Bausteine haben aber viele Anlässe. Jetzt sind die Texte allgemein, vom Gespräch ist nur in den 30 Tagen danach die Rede. | ✅ behoben |
| GR2 | **Niedrig:** Saldo-Kachel, Saisonbilanz, Monatsbericht und Saisonarchiv zählten das Geld vom Investor als Ergebnis, das Nebenziel nicht. Jetzt gilt überall dieselbe Regel (`finErgebnis`): Die Einlage steht unter dem Saldo und im Monatsbericht getrennt. | ✅ behoben |
| GR3 | **Niedrig:** Die Sperre von zwei Jahren galt je Trainer statt je Verein. Jetzt trägt die Karte den Verein, und die Wirkung greift nur bei diesem Verein. | ✅ behoben |
| GR4 | **Hinweis:** Vom 1. Juli bis zum ersten Pflichtspiel kamen Texte wie „Samstag zählt nur eins“. Jetzt kommen dort die Sommertexte. | ✅ behoben |
| GR5 | **Hinweis:** Die Namen wählte das Spiel mit dem Abstand 7, das hing an der Zahl der Namen. Jetzt kommen sie der Reihe nach. | ✅ behoben |
| GR6 | **Hinweis:** Wird der Schalter nach einem Verkauf ausgeschaltet, bleibt der Investor beteiligt. Entschieden (vorläufig): So bleibt es, der Schalter verhindert nur neue Angebote (K23 §5.7). | ✅ entschieden |
| GR7 | **Hinweis:** Die Texte nennen fest 49 und 20 %. Im Katalog und in K23 §5.7 steht jetzt, dass `max` nicht unter 0,49 sinken darf. | ✅ vermerkt |
| GR8 | **Hinweis:** War das Wochenbudget der Entscheidungen voll, lehnte der Co-Trainer das seltene Angebot still ab. Jetzt hält die Karte immer (`halt:'immer'`). | ✅ behoben |
| GR9 | **Test:** L5 prüft jetzt ohne Vorlauf und hat einen eigenen Fall für das Derby. Jobwechsel und Laden bei offener Investor-Karte hat der Agent im Code geprüft, Tests dafür gibt es nicht. | ✅ ergänzt |

## GS. Prüfung der Korrekturen zu Lauf 30 und GR (28. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 892ead7..505b5ae gelesen und von Hand nachgerechnet.
- **Konkurrent:** Der Abzug je Spiel kommt genau einmal je Spiel und nie in einem entschuldigten Fall. Für deinen Verein gilt derselbe Weg wie für Computer-Vereine, der Gleichschritt bleibt.
- **Nachfolger für Ersatzspieler:** Es gibt keine Endlosschleife. `min` ist immer bestimmt, die Fälle in `welt` Nr. 48 bis 57 und der neue Fall stimmen.
- **Vorlage, Einlage, Investor-Karte, Forum:** Die Vorlage ist gültig. Keine weitere Summe zählt die Einlage mit. Sperre je Verein, Jobwechsel und `halt:'immer'` sind in Ordnung. `ersterPflichttermin` wirft nicht und schreibt nichts, der Derby-Test ist richtig.

Bericht: `flutlicht-tools/pruefung-gs.md`. Korrekturen auf `mitarbeit/popolupo-t30-feinschliff`.

| # | Befund | Status |
|---|---|---|
| GS1 | **Mittel:** Ein junger Ersatzspieler mit Wechselwunsch bekam einen Nachfolger. Nach dem Kauf wurde er zum Talent, und Regel B überspringt Talente. So stand er nie zum Verkauf, und das Geld war umsonst ausgegeben. Jetzt überspringt Regel B Talente nur ohne Wechselwunsch. Test in `welt`. | ✅ behoben |
| GS2 | **Niedrig:** Der Nachfolger musste nur den Rang erreichen und konnte schwächer sein als der Spieler, der weg will. Dann stand er gleich wieder als Überhang zum Verkauf. Jetzt muss er stärker sein (`statt`). | ✅ behoben |
| GS3 | **Niedrig:** Auf der Tribüne hinter dem Konkurrenten kamen beide Abzüge zusammen, eine Diva verlor −8 je Spiel. Jetzt gilt dort nur der Abzug der Tribüne. | ✅ behoben |
| GS4 | **Niedrig:** Die Monatszeile kannte die Einlage nicht, der Kontostand sprang ohne Erklärung. Auch `finanzen` Nr. 5 wäre mit eingeschaltetem Investor gescheitert. Jetzt trägt die Zeile `inv`, die Tabelle zeigt es, und der Test rechnet es mit. | ✅ behoben |
| GS5 | **Niedrig:** Leihspieler und abgestellte Profis mit Wechselwunsch lösten einen Kauf aus, stehen aber nie auf der Liste. Jetzt bekommen sie keinen Nachfolger, auch nicht als Stammspieler. | ✅ behoben |
| GS6 | **Hinweis:** Eine kurze Einwechslung zählt den Zähler weiter, kostet aber nichts sofort. So gewollt: Er hat gespielt. | ✅ so gewollt |
| GS7 | **Hinweis:** Der Abzug je Spiel gilt für alle Vereine, die Dauerkrise in `kabine` Nr. 1 kann steigen. Das misst Lauf 31. | offen, Lauf 31 |
| GS8 | **Hinweis:** `ersterPflichttermin` kennt die Qualifikation zur Conference League nicht. Das Forum zeigt dann zwei Tage nach einem Europapokalspiel noch Sommertexte. Das bleibt so, es betrifft nur die Anzeige. | offen, klein |
| GS9 | **Hinweis:** Der Test L5 ohne Vorlauf setzt voraus, dass `S.plan.eu` schon besteht. Die Testwelt setzt es beim Aufbau. | ✅ vermerkt |
| GS10 | **Hinweis:** Der Schuldenschnitt zählt in Kachel und Archiv, im Nebenziel nicht. Das war schon vorher so und ist gewollt: Er ist Teil der Saison, das Nebenziel misst nur das eigene Wirtschaften. | ✅ so gewollt |
| GS11 | **Hinweis:** Das Fan-Gespräch hängt am Trainer, nicht am Verein. Nach einem Wechsel kann das Forum des neuen Vereins ein Gespräch erwähnen. Das bleibt so, es betrifft nur die Anzeige. | offen, klein |

## GT. Prüfung von K13l, Pokal an zwei Tagen (28. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat f2e4bf2 gelesen.
- **72 Stunden:** Kein Weg gefunden, auf dem ein Verein zweimal in drei Tagen spielt. Die Auswahl prüft beide Vereine einer Paarung, `pokalVerlegen` kennt den zweiten Tag schon. Runde 1, Supercup, Finale und Relegation sind nicht betroffen.
- **Schalter aus:** Alles bleibt gleich. Keine Zufallszahl, dieselbe Liste in `S.cup.spaet`. Sichtbar ist nur die gewollte Anzeige beider Tage bei Runden, die schon nach T8.2 geteilt sind.
- **Oberfläche:** Keine Fehler in den Vorlagen, Namen laufen weiter durch `esc`.

Korrekturen auf `mitarbeit/popolupo-l4b-investor-ki`.

| # | Befund | Status |
|---|---|---|
| GT1 | **Niedrig:** Die Auswahl übersah ein anderes Spiel am Pokaltag selbst (`x!==d`). Mit dem heutigen Kalender kommt das nicht vor. Jetzt zählt `spieltageVon(id,null,r)` die Runde selbst nicht mit, jedes andere Spiel am Tag `d` aber schon. | ✅ behoben |
| GT2 | **Niedrig:** Spielte dein Verein in Runde 1 am zweiten Tag, endeten Vorbereitung, Karte „Vor dem Saisonstart“, Trikotvorstellung und Sommertexte im Forum einen Tag zu früh. Jetzt rechnen `ersterPflichttermin` und `ersterPflichttag` den zweiten Tag mit. | ✅ behoben |
| GT3 | **Niedrig:** Wer am ersten Tag einer geteilten Runde ausschied, galt bis zum zweiten noch als im Pokal: Pokal-Ansicht, Kalender ohne Ergebnis, Rolle „spielt im Pokal“. Das gab es schon mit T8.2, mit dem Schalter trifft es fast jede Runde. Jetzt kennt `imPokal` die Verlierer in `S.cup.teil`, der Kalender zeigt das Ergebnis des ersten Tages. | ✅ behoben |
| GT4 | **Niedrig:** Der Test prüfte weniger, als er sagte. Jetzt prüft er auch, dass keine Zufallszahl gezogen wird und dass Runde 1 genau die Hälfte bringt. Die Paarungen werden mit `mix32` nachgemischt, sonst wären es jede Saison ähnliche (wie GU1). | ✅ behoben |

## GU. Prüfung von L4b, Investoren bei Computer-Vereinen (28. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat a93d3e1 gelesen und die Hash-Werte von Hand nachgerechnet.
- **Schalter aus:** Alles bleibt gleich, auch das Niveau im Kaderplan.
- **Saisonstart:** Auf- und Abstieg, TV-Geld und Bauen laufen vorher, die Einnahmen stimmen für die neue Saison.
- **Kaderplan:** Das höhere Niveau führt nicht zu Kauf- und Verkaufsschleifen. Lizenz und Insolvenz der Computer-Vereine sehen nur die Kasse. Beim Wechsel zu so einem Verein kommt der Investor mit, Geld erscheint nicht als deine Einlage.

Korrekturen auf `mitarbeit/popolupo-l4b-investor-ki`.

| # | Befund | Status |
|---|---|---|
| GU1 | **Hoch, nur mit Schalter:** Der rohe `hash32` hängt in den oberen Bits kaum von der Vereinsnummer ab. Die Angebote kamen gebündelt, bei Seed 4711 zwölf in einer Saison und neun Saisons keins. Jetzt mit `mix32` nachgemischt, wie bei FX1. | ✅ behoben |
| GU2 | **Niedrig:** Der Test „fest aus dem Seed“ verglich zwei leere Ergebnisse. Jetzt läuft er mit Chance 0,3, verlangt Angebote und prüft, dass sie nicht alle zusammen kommen. | ✅ behoben |
| GU3 | **Niedrig:** Nach einer Absage fehlte nur eine Saison ein Angebot, die Doku sagte zwei. Jetzt sind es zwei (`invSp` ist die erste Saison mit neuem Angebot). | ✅ behoben |
| GU4 | **Niedrig:** Das höhere Niveau erschwerte die Sternsuche (`kiStern`). Jetzt sucht sie mit dem Niveau ohne den Anspruch des Investors. | ✅ behoben |
| GU5 | **Hinweis:** Ein Verein mit Transfersperre aus der Lizenzprüfung kann das Geld im Sommer nicht ausgeben, der nächste Jahresabschluss nimmt dann einen Teil. Das bleibt so: Die Sperre ist gewollt, das Geld hilft trotzdem gegen die Insolvenz. | ✅ so gewollt |

## GV. Prüfung von L5b, mehr im Fanforum (28. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat eb68db3 gelesen.
- **Inhalt:** Nichts wirft, alle Platzhalter werden ersetzt, das Ergebnis steht aus der richtigen Sicht (auch im Elfmeterschießen und für den Rivalen). Amateure laufen über `tn`.
- **Spielstand und Zufall:** Das Forum zieht weiter keine Zufallszahl und schreibt nichts. Der Aufwand je Anzeige ist klein.
- **Tests:** L5 und L5 Derby bleiben grün, L5b läuft wie geschrieben. Escaping ist da.

Korrekturen auf `mitarbeit/popolupo-t31-feinschliff`.

| # | Befund | Status |
|---|---|---|
| GV1 | **Mittel, Fund im Spiel:** Ablösefreie Wechsel ließen die alte Ablöse stehen (Vorvertrag, verzögerter Tausch, Karte „Verpflichten“). Das Forum nannte so einen Spieler „teuer“, und die Bankzeit für teure Neuzugänge (K21) galt für ihn. Jetzt `p.abl=w.preis||0` und `p.abl=0` bei der Karte. | ✅ behoben |
| GV2 | **Niedrig:** Am ersten Tag einer geteilten Pokalrunde fehlte das Pokalspiel, das Forum schrieb über das Ligaspiel davor. Jetzt liest es auch `S.cup.teil`. | ✅ behoben |
| GV3 | **Niedrig:** Nach einer gezogenen Kaufoption hieß ein Spieler, der die ganze Saison da war, zwei Wochen „Neuzugang“. Jetzt merkt sich die Leihe den Tag (`p.seitLeihe`). | ✅ behoben |
| GV4 | **Niedrig:** Ein Pokalfinale gegen einen Derby-Rivalen zeigte nur den Derbytext. Jetzt geht das Finale vor. | ✅ behoben |
| GV5 | **Niedrig:** Nach einem Europapokalspiel schrieb das Forum noch über das Spiel davor. Jetzt gibt es dann keinen Spielbeitrag. | ✅ behoben |
| GV6 | **Niedrig, Test:** Die Prüfung „Spielstand unberührt“ galt nur für den ersten Weg, der Name des Rivalen-Fans wurde nicht geprüft. Beides ergänzt, dazu der Fall nach der Kaufoption. | ✅ behoben |

## GW. Prüfung von Präsidentennamen, Scouting-Spannen und den Korrekturen zu Lauf 31 (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat f2419fb, 2da26e9 und bfd1bbc gelesen.
- **Scouting-Spannen:** Auf Normal bleibt alles gleich. `staerkeSicht` dient nur deiner Anzeige und dem Scoutbericht; Computer-Vereine und die Automatik des Stabs rechnen mit `kiSichtStr`. Keine Zufallszahl.
- **Ablöse 0 bei ablösefreien Wechseln (GV1):** `p.abl` lesen nur das Forum und `teuerNeu`. Forderungen, Berater, Statistik und Weiterverkauf bekommen die Ablöse als Argument.
- **Kabine, Forum, Tests:** Der Merker gegen den doppelten Abzug, `p.seitLeihe` und die Gültigkeitsbereiche in `welt` sind in Ordnung.

Korrekturen auf `mitarbeit/popolupo-t31-feinschliff` (05e583a).

| # | Befund | Status |
|---|---|---|
| GW1 | **Hoch:** `praesidentText` hatte `returng` statt `return g`. Die Zeile ist gültig, wirft aber beim Aufruf: Büro und jeder Saisonwechsel mit einer Präsidentenwahl deines Vereins brachen ab, auch alle Langläufe. Keine der Perl-Prüfungen sah es; neu ist `flutlicht-tools/schluesselwort.pl`. | ✅ behoben |
| GW2 | **Mittel, Test:** Das Mittel der Wechsel mit Ablöse galt auch bei zwei Saisons, also fast wie die alte Grenze je Saison. Jetzt erst ab fünf Saisons. | ✅ behoben |
| GW3 | **Niedrig, alt:** In `teuerNeu` wurde eine Grenze 0 zu „unendlich“: Kosteten weniger Spieler eine Ablöse als das obere Viertel, galt niemand als teuer. GV1 machte das häufiger. Jetzt zählt dann jeder mit Ablöse. | ✅ behoben |
| GW4 | **Hinweis:** Diven und Nervenschwache bekommen in den ersten drei Spielen hinter dem Konkurrenten den Soforteffekt und in bedeutungslosen Spielen trotzdem den Abzug für Reservisten. Das bleibt so: Der Soforteffekt ist ihre Empfindlichkeit, kein Abzug je Spiel. | ✅ so gewollt |
| GW5 | **Hinweis:** Die Forumsfälle geteilte Pokalrunde, Europapokal danach und Finale vor Derby sowie GV1 hatten keinen eigenen Test. Jetzt in `fans` L5b und `transfers` Nr. 5b (mit GW3). | ✅ behoben |

## GX. Prüfung des Budgetgesprächs über den Gehaltsrahmen und der Tests zu GW5 (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat f6d808c und b792add gelesen. Keine Fehler.
- **Gehaltsrahmen:** Alte Spielstände ohne `art` bekommen wie bisher mehr Transferbudget. Der Aufschlag gilt nur für deinen Verein, in Vertragsfreigabe, Finanzansicht, Wochenprüfung des Vorstands und Nebenziel „Kader“. Test 19 und 19b laufen.
- **Tests:** `transfers` 5b und die neuen Schritte in `fans` L5b laufen in der Testwelt und würden ohne die jeweilige Korrektur scheitern.

| # | Befund | Status |
|---|---|---|
| GX1 | **Hinweis:** Mit zugesagtem Rahmen lassen sich Verträge bis etwa 121 % des normalen Rahmens schließen. Zum Saisonwechsel fällt der Rahmen zurück, die Verträge bleiben: dann keine neuen Freigaben und Abzug beim Vertrauen. Das ist gewollt (der Vorstand gibt nur für diese Saison mehr), steht jetzt aber schon auf dem Knopf. | ✅ so gewollt, Text ergänzt |

## GY. Prüfung von Ruf und Presse (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 5ef3b41 gelesen. Keine hohen oder mittleren Befunde.
- **Medienklima:** Alle drei Medienpolitiken bewegen das Klima nur in ihre Richtung, das höhere Ziel lässt nichts hin- und herspringen. Mit dem Co-Trainer gilt die Standardpolitik mit Aufschlag.
- **Fragen:** Nie mehr als vorhanden, die zusätzlichen Würfe bleiben im Strom der Pressekonferenz. Budget, Abstand und Sperre zählen Pressekonferenzen, nicht Fragen.

| # | Befund | Status |
|---|---|---|
| GY1 | **Niedrig:** Bei einem Aufschlag von 1 hieß es „um 1 Punkte höher“. | ✅ behoben |
| GY2 | **Niedrig, Test:** Ruf 80 ergibt genau die Obergrenze 5, eine kaputte Deckelung wäre nicht aufgefallen. Jetzt auch Ruf 100 (ungedeckelt 7), und alle drei Anlässe müssen eine Frage mehr zeigen. | ✅ behoben |

## GZ. Prüfung von „Testspiel live ansehen“ (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 12d2f70 gelesen (der erste Versuch brach beim Netzausfall ab).
- **Ohne Einstellung:** Alles bleibt gleich, kein neuer Halt, keine Zufallszahl.
- **Mit Einstellung:** Das Testspiel läuft live mit den Regeln des Testspiels und wird danach wie sonst eingetragen (Ergebnis, Geld, Müdigkeit, Verletzungen, Turnier). Keine Liga-, Pokal-, Presse- oder Fanfolgen. Nach Neuladen geht es weiter. Der Halt kann dich nicht festhalten.

Korrekturen auf `mitarbeit/popolupo-k29k-fremde-interviews`.

| # | Befund | Status |
|---|---|---|
| GZA | **Mittel:** Fiel ein Testspiel auf den Tag eines Pflichtspiels (etwa eine Relegation oder ein spät ausgeloster Europapokaltermin), überschrieb das Pflichtspiel das Live-Testspiel, und beim Eintragen warf es. Das Ergebnis des Pflichtspiels ging verloren. Jetzt gibt es je Tag ein Live-Spiel, ein Testspiel nur ohne Pflichtspiel. | ✅ behoben |
| GZB | **Mittel:** Die Halbzeitansprache im Testspiel brachte Glaubwürdigkeit und zählte zur Abnutzung der Ansprachen. Jetzt nicht mehr. | ✅ behoben |
| GZC | **Niedrig:** Die Anzeige der Wechsel nannte im Testspiel 5 als Höchstzahl, erlaubt sind mehr. | ✅ behoben |
| GZD | **Niedrig:** „Sofort berechnen“ zeigte das Ergebnis nur im Posteingang. Jetzt kommt eine kurze Meldung. | ✅ behoben |
| GZE | **Niedrig:** Der Knopf nannte am Testspieltag „weiter bis …“. Jetzt „heute: Testspiel“. | ✅ behoben |
| GZF | **Niedrig, Test:** Der Test spielte das Testspiel nicht zu Ende. Jetzt bis zum Abpfiff mit Eintragen, dazu der Tag mit einem Pflichtspiel. | ✅ behoben |

## HA. Prüfung der Interviews anderer Vereine, K29o (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat c21a769 gelesen. Keine hohen oder mittleren Befunde: keine Zufallszahl, nichts außer der Meldung, einmal je Woche, nie dein Verein, keine Leihspieler, Vereinslosen oder Ausländer.

| # | Befund | Status |
|---|---|---|
| HA1 | **Niedrig:** Ein Spieler mit schon vereinbartem Wechsel (auch zu dir) konnte noch Monate als „will weg“ gemeldet werden. Jetzt nicht mehr. | ✅ behoben |
| HA2 | **Niedrig, Sprache:** „Abschied von SC Freiburg“ ohne Artikel. Jetzt steht der Verein nur in Klammern. | ✅ behoben |
| HA3 | **Niedrig, Test:** Er verglich nur Spieler und Zufall, nicht den ganzen Spielstand. Jetzt ganz (ohne Meldungen), dazu der vereinbarte Wechsel. | ✅ behoben |

## HB. Prüfung des Kandidaten mit Programm, K28 §5.15 (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 3ab413c gelesen. Keine hohen oder mittleren Befunde: Der Kandidat im Büro ist genau der spätere Präsident (Name und Werte hängen nur an Verein und Zahl der Wechsel), die Anzeige gilt in Saison, Saisonende und Sommerpause vor der Wahl, nicht nach einer Entlassung, ohne Zufallszahl und ohne Schreiben in den Spielstand. Test 17c sollte grün werden.

| # | Befund | Status |
|---|---|---|
| HB1 | **Niedrig, Sprache:** Bei unabhängigen Werten widersprach sich das Programm etwa in jedem achten Fall („will um Titel und Pokale mitspielen und kündigt einen Sparkurs an“, „verspricht Ruhe … und verlangt schnelle Erfolge“). Jetzt mit „aber“ und Komma. Der Test prüft beide Fälle. | ✅ behoben |
| HB2 | **Niedrig, Kommentar:** In `regeln.js` stand „ohne Auf- und Abstieg“. Nach dem Saisonende zählt die Bilanz mit Auf- und Abstieg mit. | ✅ behoben |

## HC. Prüfung der Wahlempfehlung, K28 §5.16 (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 0962edf gelesen. Keine hohen oder mittleren Befunde: Die vier Fälle (Präsident oder Gegenkandidat unterstützt, er gewinnt oder verliert) rechnen richtig, auch mit dem Rücken zur Mitte. Nichts setzt das Vertrauen danach im Saisonwechsel zurück. Gesperrt außerhalb der Wahlsaison, ein zweites Mal, nach einer Entlassung und ohne Verein. Nach einem Vereinswechsel gilt die Empfehlung nicht mehr. Ohne Empfehlung kein Unterschied und keine Zufallszahl. Test 17d sollte grün werden.

| # | Befund | Status |
|---|---|---|
| HC1 | **Niedrig, Meldung:** Gewann der unterstützte Gegenkandidat, war die Meldung rot und sagte „Er muss sich erst ein Bild von dir machen. Er weiß, dass du ihn unterstützt hast.“ Jetzt grün, wenn dein Kandidat gewinnt, rot, wenn er verliert, und der neue Präsident „rechnet mit dir“. Der Test prüft das. | ✅ behoben |
| HC2 | **Niedrig, Sprache:** Bei kleinem Ruf stand „um 1 Punkte“ oder „um 0 Punkte“. Jetzt „1 Punkt“, unter einem Punkt „Dein Ruf ist zu klein, um die Wahl zu verschieben“. | ✅ behoben |
| HC3 | **Hinweis:** Die Stärke rechnet mit dem Ruf am Tag der Wahl, nach der Ruf-Bilanz des Saisonendes. Gewollt, steht jetzt im Konzept und im Hinweis. | ✅ dokumentiert |

## HD. Prüfung der Kacheln in Kader und Stab, W5c5 (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 3d4806f gelesen. Keine hohen oder mittleren Befunde: Alle Hilfsfunktionen sind da, kein NaN bei leerem Kader, Rahmen 0 oder Spielstand ohne Stab, Vertragsende wie im Büro, der Link zum Markt passt, der Test in `ui-zugang` sollte grün werden.

| # | Befund | Status |
|---|---|---|
| HD1 | **Niedrig:** Die Kachel „Gehälter“ im Kader rechnet wie die Finanzen den Stab mit (Gehaltssumme gegen den Rahmen), die Zeile unter der Kadertabelle nur die Spieler. Die Kachel sagt jetzt „Kader und Stab“. | ✅ behoben |
| HD2 | **Niedrig, Sprache:** Beim Stab hieß es „läuft noch höchstens ein Jahr“, gemeint ist das Saisonende. Jetzt wie beim Kader. | ✅ behoben |

## HE. Prüfung der Kacheln in Aufstellung und Pokal, W5c6 (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 8ea41d0 gelesen. Kein Absturzpfad: Sommer, Saisonende, Karrierestart und Entlassung zeigen sinnvolle Werte, die Indizes der Pokalrunden sind geschützt. Zwei falsche Anzeigen und drei Kleinigkeiten, alle behoben:

| # | Befund | Status |
|---|---|---|
| HE1 | **Mittel, Anzeige:** Nach einem Sieg am ersten Tag einer geteilten Pokalrunde zeigten die Kacheln noch dieselbe Runde als „nächste“. Jetzt die folgende Runde mit ihrem Termin. | ✅ behoben |
| HE2 | **Mittel, Anzeige:** Die Startelf-Kachel kannte keine Ausfälle, weil die angezeigte Elf nur Einsatzbereite enthält. Jetzt nennt sie wie die Erinnerung „Aufstellung“, wer aus deiner gespeicherten Elf ersetzt wird. | ✅ behoben |
| HE3 | **Niedrig:** Vereine ohne Pokalteilnahme (Drittligisten außerhalb der Qualifikation, Zweite Mannschaften) hießen „ausgeschieden, nächste Saison wieder“. Jetzt „nicht dabei“ mit Grund. Ausgeschiedene sehen die Runde des Ausscheidens, Verlierer des Finales heißen „Finalist“. | ✅ behoben |
| HE4 | **Niedrig, Text:** „Gegner offen“ jetzt „Gegner wird ausgelost“ wie im Büro. Pokalfinale „in Berlin“, Europapokal-Finale „neutraler Platz“ statt zu Hause oder auswärts. | ✅ behoben |
| HE5 | **Niedrig, Text:** „Ausgewogen · Ausgewogen“ bei den Standardwerten. Jetzt „Ausrichtung … · Spielstil …“, „Alle einsatzbereit“ groß wie in den anderen Kacheln. | ✅ behoben |

## HF. Gesamtprüfung der Schritte vom 29.11. (c40ef25 bis 79fe835, popolupo, Prüf-Agent nur lesend)

Ein Agent hat alle Schritte des Tages zusammen gelesen: Kandidat mit Programm, Wahlempfehlung, Kacheln in Kader, Stab, Aufstellung und Pokal, neue Tipps. Keine Fehler im Zusammenspiel: „Stand heute“ und der Hinweis zur Wahlempfehlung zählen die Verschiebung nicht doppelt, die Tests 17c und 17d stören sich nicht, keine Namenskonflikte. Sechs Kleinigkeiten, alle erledigt:

| # | Befund | Status |
|---|---|---|
| HF1 | In den offenen Entscheidungen standen Nr. 9 und 10 in einer Zeile (Zeilenumbruch beim Einfügen von Nr. 12 verloren). | ✅ behoben |
| HF2 | Tipp zum Gehaltsrahmen: Die Grenze von 10 % gilt mit dem Gehalt des Neuzugangs, Verlängerungen prüft sie nicht. Tipp genauer gefasst. | ✅ behoben |
| HF3 | Tipp und Hinweis zur Wahlempfehlung: Gewinnt der unterstützte Gegenkandidat, beginnt der neue Präsident nahe 50, das Vertrauen kann also trotz Bonus sinken. Steht jetzt in beiden. | ✅ behoben |
| HF4 | Tipp zu Testspielen live ohne Ort und gegen den Vorschlag in Nr. 8 (aus lassen, bis es jemand in der App ausprobiert hat). Tipp vorerst entfernt. | ✅ behoben |
| HF5 | Im Büro „Gegenkandidat ist …“, dann „Der Herausforderer liegt vorn“. Jetzt überall „Gegenkandidat“, auch im Test und im Konzept. | ✅ behoben |
| HF6 | Kommentar zur Lage der Wahlempfehlung im Büro stimmte nicht. | ✅ behoben |

## HG. Prüfung der Pokal-Töpfe, K13m (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 6af3ff9 gelesen. Keine hohen oder mittleren Befunde: Jeder Verein kommt in der Auslosung genau einmal vor, Amateure (Nummern ab 1000) werden ohne Abfrage der Profivereine erkannt, zwei Amateurklubs gegeneinander laufen durch Engine, Nachbereitung, Pokalmeldungen, Einnahmen, Anzeige, Europapokal und Supercup ohne Absturz. Der Test K13m kann praktisch nicht zufällig scheitern.

| # | Befund | Status |
|---|---|---|
| HG1 | **Niedrig, Doku:** K13 §3.2 sagte noch „ab Runde 2 ein Topf“. Jetzt Runde 1 und 2 mit zwei Töpfen, ab dem Achtelfinale einer. | ✅ behoben |
| HG2 | **Niedrig, Doku:** Heimrecht gilt gegen Erst- und Zweitligisten, nicht gegen jeden Höherklassigen. | ✅ behoben |
| HG3 | **Niedrig, Kommentar** in `pokalAuslosen`: übrig bleiben können auch Amateure, Amateure gegen Profis „zu Hause“ ergänzt. | ✅ behoben |
| HG4 | **Niedrig, alt, jetzt etwas wahrscheinlicher:** Gewann ein Amateurklub den Pokal, zeigte das Archiv „Pokalsieger: ?“. Jetzt mit Namen. | ✅ behoben |

## HH. Prüfung der Korrekturen zum Alpha-Check AC1 bis AC10 (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat c164b49 gelesen. Nichts davon kann beim Zeichnen werfen. Menü im Kopf, Tests, Start oben, Artikel und Saisonbilanz sind in Ordnung. Zwei Fehler und eine Kleinigkeit, alle behoben:

| # | Befund | Status |
|---|---|---|
| HH1 | **Mittel, Anzeige:** `label>*{min-width:0}` ließ die Häkchen in `label.pick` (Flex) schrumpfen, sobald der Text daneben umbricht, etwa unter „Neue Regeln ausprobieren“, bei Handybreite bis auf 2 bis 3 px. Jetzt nur noch für Labels ohne `.pick`. | ✅ behoben |
| HH2 | **Mittel:** `ov()` blendete auch Hinweise ab, die derselbe Klick direkt davor zeigte, etwa die Antwort bei der Vertragsverlängerung („lehnt ab, ihm fehlen etwa …“) oder die Meldung zu eigenen Wappen. Jetzt nur Hinweise aus einer früheren Aktion (`toast.neu`). | ✅ behoben |
| HH3 | **Niedrig, Anzeige:** Die OM-Reihe richtete sich nach den Rollen am Platz statt nach der Grundordnung. Mit einem ZM in der Rolle OM rutschten im 4-3-3 LA und RA nach unten. Jetzt nach der Grundordnung (`slots(t.form)`). | ✅ behoben |

## HI. Prüfung des Knopfs für Fehlermeldungen und der Reihen auf dem Spielfeld (29. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat cd14e3d gelesen. Kein Fehler: Der Text für die Fehlermeldung wirft in keinem Zustand, die Zwischenablage geht in der App (file://, keine Sperre), sonst wird der Text markiert. Ziehen und Ablegen nutzt weiter den Index des Platzes. Zwei Kleinigkeiten der Anzeige, beide älter als der Commit, umgesetzt:

| # | Befund | Status |
|---|---|---|
| HI1 | Ein einzelner DM stand links neben den ZM („DM ZM ZM“). Jetzt steht er in der Mitte („ZM DM ZM“, im 4-1-4-1 „LM ZM DM ZM RM“). | ✅ behoben |
| HI2 | LS und RS standen in der Abwehrreihe, ein 3-5-2 sah aus wie ein 5-3-2. Jetzt stehen sie im Mittelfeld. Nur Anzeige, die Engine rechnet sie weiter zur Abwehr. | ✅ behoben |

## HJ. Prüfung der Kachelwand, W5h (30. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 146a35c gelesen (Kachelwand, Vereinsschild, Einstellungen, Tests) und den Folgeschritt 2c6c5d6 mitbedacht. Keine Laufzeitfehler: Alle benutzten Funktionen gibt es, alle Bereiche der Schlösser stehen in den Regeln, keine Probleme mit der Ladereihenfolge, alle Selektoren der Tests passen zum neuen Aufbau.

| # | Befund | Status |
|---|---|---|
| HJ1 | Nach dem Laden eigener Wappen öffnete sich der Spielstand statt der Einstellungen. | ✅ behoben (`menu('einst')`) |
| HJ2 | Der Sprung zur Karte traf zuerst die Kacheln der Übersicht („Vorstand“ landete auf der Kachel „Saisonziel“, „Fans“ auf „Fanshop“). | ✅ behoben: nur Karten, ganzes Wort |
| HJ3 | Wartet eine Pressekonferenz, heißt die Karte nach ihr, die Kachel „Presse“ fand nichts. | ✅ behoben: mehrere Anfänge je Kachel |
| HJ4 | Weiße Schrift auf den Kacheln und der Legende unter 4,5 : 1, gesperrte Kacheln zusätzlich durchsichtig. | ✅ behoben: Farben dunkler (Weiß hält 4,5 : 1 auf beiden Enden des Verlaufs), gesperrt nur grau |
| HJ5 | Zwei Meldungen bei misslungenem Speichern nannten noch das „Menü“. | ✅ behoben (Diskette oben rechts) |
| HJ6 | Drei Tipps beim Saisonwechsel und die Anleitung der App nannten das Menü und die Themenwahl. | ✅ behoben |
| HJ7 | „Sponsoren“ führte in die Finanzen, die offenen Entscheidungen stehen im Büro. | ✅ behoben: mit offener Wahl ins Büro zur Karte, Zahl am Rand |
| HJ8 | „Testspiele“ fand in der Sommerpause keine Karte. | ✅ behoben: dann Sommerpause oder Trainingslager |
| HJ9 | Nach jeder Wahl in den Einstellungen sprang der Fokus auf „Schließen“. | ✅ behoben: Fokus bleibt auf dem gewählten Knopf |
| HJ10 | Die Größe über CSS-zoom ändert die Umbrüche für schmale Fenster nicht. | ✅ in der App behoben (echter Seitenzoom über `preload.js`), im Browser bleibt CSS-zoom |
| HJ11 | Diskette und Zahnrad rutschten bei schmalem Fenster nach links. | ✅ behoben (`margin-left:auto`) |
| HJ12 | Ton an oder aus auf dem Startbildschirm zeichnete ihn neu, Eingaben gingen verloren. | ✅ behoben (ohne Spielstand kein Neuzeichnen) |

## HK. Prüfung der eigenen Seiten und der Büro-Szene, W5h2 und W5h3 (30. November 2026, popolupo, Prüf-Agent nur lesend)

Ein Agent hat 2c6c5d6 (Szene), afd31cf (Vorstand, Presse, Post) und 4d2fc5c (Ärzte, Nachwuchs, Fans) gelesen. Kein Code springt nach einer Aktion noch zum alten Ort, alle Entscheidungskarten stehen weiter im Büro, das Markup ist ausgeglichen. Der Rauchtest auf GitHub lief für 4d2fc5c mit 156 Prüfungen ohne Problem.

| # | Befund | Status |
|---|---|---|
| HK1 | Test 17b suchte den Präsidentennamen im Quelltext von V.buero, er steht jetzt in `saisonzielKarte`. | ✅ behoben |
| HK2 | Wahlempfehlung und Ultimatum standen nur noch beim Vorstand, ohne Hinweis im Büro. | ✅ behoben: Karte „Ultimatum des Vorstands“ im Büro, Zahl an der Kachel Vorstand, Links an den Übersichtskacheln |
| HK3 | Der Zwei-Saisons-Test kannte die sechs neuen Seiten nicht (Texte, Überlauf bei 390 Pixeln). | ✅ behoben |
| HK4 | Die Meldung zum Jugendkader verwies auf „Training & Jugend“. | ✅ behoben (Seite Nachwuchs) |
| HK5 | Drei Tipps nannten Büro und Stadion statt Vorstand und Fans. | ✅ behoben |
| HK6 | Übersichtskacheln „Letztes Spiel“, „Ausfälle“ im Kader und „Talente“ ohne Weg zur neuen Seite. | ✅ behoben (Links zu Post, Ärzten, Nachwuchs) |
| HK7 | Das Telefon in der Szene blinkte bei Angeboten, führte aber zum Transfermarkt. | ✅ behoben: mit Angeboten zu den Angeboten im Büro, Zahl im Namen; Aktenschrank heißt „Finanzen“ |
| HK8 | Das Kürzel auf dem Wimpel war auf dem Wimpel kaum lesbar. | ✅ behoben: auf dem Körper des Wimpels, Farbe nach Helligkeit |
| HK9 | Nach der Entlassung zeigte die Szene noch das nächste Spiel und blinkte. | ✅ behoben |
| HK10 | Die Dinge der Szene hatten Name und Titel doppelt. | ✅ behoben: nur noch der Titel (Name und Tooltip) |
| HK11 | Die Zahl an der Post zählte nur Nachrichten mit heutigem Datum und sank nach dem Lesen nicht. | ✅ behoben: ungelesene seit dem letzten Öffnen (`S.newsZ`, `S.postGesehen`, ältere Spielstände beginnen bei 0) |
| HK12 | Veraltete Kommentare und Testtexte. | ✅ teils behoben (Jugend, Test-Kopf), der Rest sind nur Kommentare |

## HL. Prüfung der Papiertabellen und der Kachelbilder, W5e13 (30. November 2026, popolupo, Prüf-Agent nur lesend)

Bereich 6c5fbeb..4807aec. Keine Abstürze, Pfade in der App stimmen, Regex in offline.js 4b passt, Kontrast der Kopfzeile 5,49:1.

| Nr. | Fund | Stand |
|---|---|---|
| HL1 | Mit Bildern standen in einer Reihe Bild- und Zeichnungskacheln verschieden hoch, die Namen lagen nicht auf einer Linie. | ✅ behoben: gleich hohe Bildfläche (Seitenverhältnis des Bildes) |
| HL2 | Die Zeile unter der Maus sah in den Papiertabellen fast aus wie die Zeile deines Vereins. | ✅ behoben: hellblau, deine Zeile bleibt gelb |
| HL3 | Prüfung 4b wäre ohne Fund der Liste mit 0 Bildern durchgegangen. | ✅ behoben: ohne Fund oder leer schlägt sie fehl |
| HL4 | Kommentar der Spielergesichter fälschlich auf W5e13 umbenannt. | ✅ behoben (W5e5) |
| HL5 | PLAN nannte 21 statt 23 Kacheln. | ✅ behoben |
| HL6 | K39 und Protokoll widersprachen sich beim Rauchtest. | ✅ behoben: Anmerkung des Laufs gelesen, 159 Prüfungen ohne Problem |

## HM. Prüfung der echten Spielerdaten, K35c D1/D2 (1. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Commit 34ea402. Keine Namenskonflikte (`p.seit` ist richtig gemieden), kein zusätzlicher oder fehlender Zufallswurf, `echtFaktor` sicher ohne Daten, Rauchtest sollte bestehen (im Bau dann 165 Prüfungen ohne Problem).

| Nr. | Fund | Stand |
|---|---|---|
| HM1 | Mittel: Zufriedenheit (Vertrag), Gehaltsneid, Berater, Forderungen und Verlängerungen messen weiter an `salaryFor(p.str)`. Umverteilte Spieler wären sofort „unterbezahlt“, Svanberg fiele nach einer Saison aufs alte Gehalt zurück. | ✅ behoben: `marktGehalt(p)` mit dem Gehaltsfaktor vom Start (`p.gf`), der wie der Marktwert je Saison halb so stark wird; in kabine, karten, vertraege, computer, transfers und extDemand |
| HM2 | Beidfüßige Torhüter bekamen das Merkmal beidfuessig, auch ohne freien Platz. | ✅ behoben: nur AB, MF, ST und mit freiem Platz |
| HM3 | „Im Verein seit“ zeigte nach Verkauf und Rückkehr das alte Datum. | ✅ behoben: nur ohne Wechsel im Spiel (`p.seit` leer) |
| HM4 | Grau wurde bei vorhandenem Aussehen ohne Wert nicht gewürfelt. | ✅ behoben |
| HM5 | `jungeEchte` hing am echten statt am Listenalter (heute ohne Wirkung). | ✅ behoben |
| HM6 | Die Rohdaten (CSV) kämen in den Installer. | ✅ behoben: `desktop/kopieren.js` lässt *.csv weg. Offen: Das Repository ist öffentlich, die Daten liegen damit schon im Netz (dem Nutzer gemeldet) |

## HN. Prüfung von W5c1 bis W5c7: Einstieg, Büro, Wochenleiste, Meldungen, Spielerprofil, Gespräche (1. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 34ea402..73e5d14. Keine Laufzeitfehler, keine doppelten Namen, `S.auf` endet immer, Post-Zähler stimmen.

| Nr. | Fund | Stand |
|---|---|---|
| HN1 | Hoch: `ui-lernstufen` fragte `#lernstufen` auf dem Startbildschirm ab, den es nicht mehr gibt. | ✅ behoben: geprüft bei der Spielweise (`#ln-1` gedrückt) |
| HN2 | Gesperrte Kacheln tragen `aria-disabled`, Playwright klickt sie nicht. | ✅ behoben: `tabClick` öffnet gesperrte über `kachelOeffnen` |
| HN3 | Die Kachel Stadion wird mit Marketing schon ab der B-Lizenz frei, der Test erwartete die Pro-Lizenz. | ✅ behoben (Test) |
| HN4 | `ui-zugang` erwartete mindestens neun Felder im Büro, jetzt sind es vier. | ✅ behoben |
| HN5 | `ui-zwei-saisons` suchte die Beschriftung „Nationalität“. | ✅ behoben: sucht den Ländernamen |
| HN6 | `ui-zwei-saisons` zählte nur die großen Regler. | ✅ behoben: Regler und Balken |
| HN7 | Meldungen wurden erst beim nächsten Speichern gemerkt, nach dem Neuladen begannen sie von vorn. | ✅ behoben: speichern bei jedem „Weiter“ |
| HN8 | Kommentare widersprachen dem Code (Esc, gesperrte Kacheln, „Informationen sind immer frei“). | ✅ behoben. Entscheidung (vorläufig, nach K35c §2.4): Gesperrte Seiten sind nicht mehr zu sehen, was der Stab tut, steht in der Post |
| HN9 | Die Schnellwahl zeigte gesperrte Bereiche wie offene, die Meldung war für Screenreader stumm. | ✅ behoben: blass, `aria-disabled`, Lizenz im Namen, `#toast` mit `role="status"` |
| HN10 | Nach „Weiter“ im Einstieg lag der Fokus nirgends. | ✅ behoben: Fokus auf der Frage |
| HN11 | Die Paten-Auswahl erschien noch gesperrt. | ✅ behoben: Satz statt Liste |

## HO. Prüfung von W5c11, W5c12, W5c13 Aufstellung und W5c5 Ereignisse (2. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 445a6d4..4af7704. Nichts gelaufen (kein Node.js), die Zeilen sind gegen 4af7704 geprüft.

| Nr. | Fund | Stand |
|---|---|---|
| HO1 | Hoch: Die Schleifen in `ui-lernstufen` und `ui-zwei-saisons` klickten „Tag beenden“, während ein Ereignisfenster offen war. Das Fenster liegt über allem, Playwright wartet bis zum Abbruch. | ✅ behoben: vorher Ereignisse schließen, die Lizenzkarte bleibt als Halt (`evWegLz`) |
| HO2 | Hoch: `ui-lernstufen` meldete „Keine Karte nach dem Überspringen“, weil `tabClick` das aufgegangene Lizenzfenster mit „Später“ schließt. | ✅ behoben: öffnet die Karte danach über `ereignisOeffnen('lizenz')` |
| HO3 | Hoch: Die neue Aufstellung brach vier Prüfungen (Hinweis „gesperrt“, „Automatik“, Kachelzeile, Sprung der Kachel Taktik). | ✅ behoben: AUTO-Schalter je Bereich klein in der Überschrift (Formation, Spielweise, Einsatz, Rollen), `ankerZeigen` kennt die Spalten, Taktik springt zur Formation; Tests auf Schloss, Schalter, Spalten und Stab-Kacheln umgestellt |
| HO4 | Mittel: Das Sportgericht blieb mit dem Archiv für immer offen, die Trainerkarte bis zur nächsten Gelben, Werbung lief doppelt mit dem Trikotsponsor. Ein neues Angebot ging nicht auf, solange ein älteres offen war. | ✅ behoben: Sportgericht nur bei Antrag mit Frist, Werbung nur bei offenen Flächen, Trainerkarte als Warnung nur in der Post. `S.evGes` merkt sich den Anlass, ein neuer Fall geht wieder auf |
| HO5 | Mittel: „Zum Vorstand“ oder „Hingehen“ in einem Ereignisfenster wechselten die Seite, das Fenster blieb offen. | ✅ behoben: `tab()` schließt ein offenes Ereignisfenster |
| HO6 | Mittel: Erinnerungen vor „Tag beenden“ und die Kachel „Angebote“ führten ins Büro, wo die Karten nicht mehr stehen. | ✅ behoben: Erinnerungen öffnen das Ereignis (`ev`), die alte Kachelzeile der Transfers ist weg |
| HO7 | Niedrig: `ui-zwei-saisons` suchte Sponsorwahl, Angebote, Gesprächswunsch und Schützen dort, wo sie nicht mehr stehen. | ✅ behoben: sucht in der Post und im Fenster Schützen |
| HO8 | Niedrig: Lernziel und Umschulung sprangen in der Spielerkarte nach oben; der Vorschlag des Co-Trainers blieb nach „Übernehmen“ alt; gesperrte Schützen erschienen als graue Auswahl. | ✅ behoben: `openPHalten`, Fenster der Aufstellung wird nach jedem Zeichnen erneuert, Schloss mit Satz |
| HO9 | Niedrig: Nach jeder Entscheidung im Ereignisfenster ging der Fokus verloren; ein Ereignis, das sofort von einem anderen Fenster verdeckt wurde, galt als gesehen. | ✅ behoben: `fensterInhaltSetzen` erneuert nur bei Änderung und hält den Fokus; ein verdrängtes Ereignis geht später wieder auf |

Nebenbei: `stabKacheln`, `aufstKacheln` und `transferKacheln` wurden nicht mehr aufgerufen und sind entfernt.

## HP. Prüfung von W5c13 Büro, Transfers und Trainerstab (2. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 97f520e..f0fbfc6. Keine Laufzeitfehler, keine doppelten Namen, Anker und Bilder stimmen, `wertSicht` ist schlüssig, Gehälter und Plätze im Stab stimmen.

| Nr. | Fund | Stand |
|---|---|---|
| HP1 | Hoch: Auf dem Transfermarkt gab es die Spielerkarte zweimal (eingebettet und als Fenster) mit denselben ids. Angebot und Verlängerung lasen die Felder der eingebetteten Karte, also Ablöse und Gehalt des falschen Spielers. | ✅ behoben: `openP` wählt auf dem Transfermarkt den Spieler rechts aus (`trWahl`), es gibt nur eine Karte |
| HP2 | Mittel: Jede Auswahl und jede Aktion setzte beide Spalten nach oben, der Fokus fiel auf die Seite. | ✅ behoben: `render()` behält die Stelle aller Spalten; ein neuer Spieler beginnt oben, der Fokus liegt auf seinem Namen |
| HP3 | Mittel: Die Fenster Suchauftrag, Berater, Wechselwünsche und Transferliste zeigten nach einer Aktion den alten Stand. | ✅ behoben: über `dialogZeigen` mit erneuertem Inhalt |
| HP4 | Mittel: `ui-zwei-saisons` suchte Suchauftrag und Markttabelle an alter Stelle, las die falsche Spalte und das leere `#msg` der eingebetteten Karte als Ablehnung; der Rauchtest zeigte die Karte nie. | ✅ behoben (Tests), Rauchtest mit `TF.sel` und den vier Fenstern |
| HP5 | Niedrig: Im Stab hießen bis zu 16 Knöpfe nur „Entlassen“ oder „Besetzen“; was eine Rolle tut, stand nur im `title`. Der Auslandshinweis stand nur im `title`. | ✅ behoben: Knöpfe mit Rolle und Name, Kacheln als Gruppe, Fenster „Was die Rollen tun“, Hinweis sichtbar |
| HP6 | Niedrig: `TF.sel` überlebte Laden, neues Spiel und Vereinswechsel. | ✅ behoben |

Nebenbei: Beim Sponsoren-Bildschirm (b2d5b04) ging `display:grid` beim Transfermarkt verloren, er stand einspaltig. Behoben.

## HQ. Prüfung von Sponsoren, Kabine und den Korrekturen HO und HP (2. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 00256d2^..6919185. Keine doppelten Namen, keine unbekannten Namen, Rauchtest und Testauswahl passen zum Markup, Sperren in Kabine und Sponsoren sind schlüssig.

| Nr. | Fund | Stand |
|---|---|---|
| HQ1 | Hoch: Ein Ereignis ging wieder auf, wenn einer seiner Fälle wegfiel (eine Fläche vergeben, ein Angebot abgelehnt oder abgelaufen), weil sich der Anlass änderte. | ✅ behoben: Nur ein neuer Teil im Anlass lässt es aufgehen (`ereignisNeu`); fällt etwas weg, merkt sich das Spiel den kleineren Anlass, auch bei offenem Fenster |
| HQ2 | Mittel: Fenster, die man selbst aus einem Ereignis öffnet (Zum Gespräch, Hingehen, Nachverhandeln), machten es wieder „ungesehen“. | ✅ behoben: verdrängt gilt nur, wenn der Fokus nicht im Ereignisfenster lag |
| HQ3 | Mittel: Laufende Verfahren, vorläufige Sperren und die letzten Urteile des Sportgerichts waren nirgends mehr zu sehen. | ✅ behoben: stehen in der Post, solange kein Antrag als Ereignis offen ist |
| HQ4 | Mittel: „Hingehen“ zu Trikot, Marketing und Werbeverträgen führte zum Stadion oder ins Büro. | ✅ behoben: führt zu den Sponsoren (`regeln.js` `tab`, Vorbereitungsliste) |
| HQ5 | Niedrig: Drei AUTO-Schalter hießen gleich, die Knöpfe der Werbeflächen nannten die Fläche nicht. | ✅ behoben: Bereich und Fläche im Namen, Flächen als Gruppe |
| HQ6 | Niedrig: Aufschlüsselung der Fankultur mit dem Trikot-Hinweis, „Sponsorentag schon veranstaltet“ und die Erklärungen zu Stimmung und Glaubwürdigkeit fehlten. | ✅ behoben |

## HR. Prüfung von Training, Kader, Finanzen und den Korrekturen HQ (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 6919185..c75fa63. Keine zweite Spielerkarte mehr möglich, Sperren schlüssig, die Testauswahl passt, `ereignisNeu` geht auch mit alten Ständen.

| Nr. | Fund | Stand |
|---|---|---|
| HR1 | Hoch: Die Karte im Kader zeigte einen abgegebenen Spieler weiter, nach „In die Zweite“ sogar mit „Verpflichten“, das ihn in keinen Kader zurückholte. | ✅ behoben: Auswahl nur für Spieler im Kader; ein fremder Spieler aus dem Kader öffnet sich auf dem Transfermarkt |
| HR2 | Mittel: Ein Ereignis, das sofort von der Saisonbilanz, dem Vereinswechsel oder der Führung verdrängt wurde, galt als gesehen, weil der Fokus schon im Fenster lag. | ✅ behoben: entscheidet der Klick (`window.event`), nicht der Fokus |
| HR3 | Mittel: Die Finanzen sagten immer „Der erste Monatsbericht kommt …“. | ✅ behoben |
| HR4 | Mittel: Der Trainingsstreifen zeigte im Urlaub nach dem letzten Spiel Einheiten, in der Sommerpause stand er leer da. | ✅ behoben: Urlaubstage als „Urlaub“, in der Sommerpause ein Satz |
| HR5 | Niedrig: Jede Aktion in der eingebetteten Karte warf den Tastaturfokus an den Seitenanfang. | ✅ behoben: `render()` gibt den Fokus an dasselbe Element zurück, sonst an den Namen in der Karte |
| HR6 | Niedrig: Nach Marktwert sortiert, ohne ihn zu sehen; die Einlage fehlte, wenn sie die einzige Buchung war. | ✅ behoben: Marktwert statt Stimmung bei dieser Sortierung, Einlage außerhalb der Bilanz |

## HS. Prüfung von Stadion, Nachwuchs, Spielplan und den Korrekturen HR (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich c75fa63..93e5163. Keine Laufzeitfehler, das Stadionbild hält auch Grenzfälle aus, die Urlaubslogik stimmt, keine neuen Namen doppelt, Testauswahl passt.

| Nr. | Fund | Stand |
|---|---|---|
| HS1 | Mittel: Nachwuchs und Spielplan sprangen bei jeder Aktion an den Anfang ihrer Spalten. | ✅ behoben: `render()` merkt sich alle Spalten (`SPALTEN`), auch Post |
| HS2 | Niedrig: Ein fremder Spieler aus dem Kader öffnete den gesperrten Transfermarkt. | ✅ behoben: nur bei offener Kachel, sonst als Fenster |
| HS3 | Niedrig: Die eigene Spielplan-Karte scrollte, ohne mit der Tastatur erreichbar zu sein (axe `scrollable-region-focusable`). | ✅ behoben, ebenso die Nachrichten der Post |
| HS4 | Niedrig: Am Saisonende zeigte der Trainingsstreifen nach dem Urlaub Einheiten statt Laufplan. | ✅ behoben |
| HS5 | Niedrig: Das Schloss im Stadion sagte „übernimmt der Co-Trainer“ für einen Bereich ohne Automatik. | ✅ behoben: „… kommt mit der Pro-Lizenz“ |

## HT. Prüfung des ersten Tages (W5d3), der Tour und der kleinen Punkte aus K35d (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich a03da28..1af5a41. N55 hat nur Texte geändert, keine neuen Namen doppelt, alte Spielstände laufen, das Vertrauen im Begrüßungsgespräch lässt sich nicht hochtreiben, der Stadionname wird nie verkauft, kein Saisonstart ohne Trikotsponsor.

| Nr. | Fund | Stand |
|---|---|---|
| HT1 | Hoch: Nach dem Sponsor und nach dem Zielgespräch übersprang die Tour einen Schritt, weil Meldung und Zeichnen beide weiterschalteten. | ✅ behoben: `tourBald` schaltet je Schritt nur einmal |
| HT2 | Hoch: Entscheidungsfenster gingen über der Tour auf und verdeckten die Kachel, auf die sie zeigte. | ✅ behoben: Während der Tour öffnen sie sich nicht von selbst |
| HT3 | Mittel: Mit Lernstufen ging „Werbeangebote“ auf, obwohl alle Knöpfe gesperrt waren; Karte und Text des Trainerstabs stimmten nicht mehr. | ✅ behoben: nur, wenn der Bereich frei ist; Texte neu |
| HT4 | Mittel: Nach „Neues Spiel“ oder Laden konnte die Sprechblase der Tour stehen bleiben. | ✅ behoben |
| HT5 | Mittel: Ab einer vollen Nachrichtenliste fasste `werbungVorSpiel` nichts mehr zusammen; der Trikotsponsor kam extra. | ✅ behoben: Zählung über `newsZ`, Trikot und Flächen in einer Meldung (`werbungVorDemSpiel`) |
| HT6 | Niedrig: `ui-lernstufen` meldete den offenen Sponsor beim Start als Fehler. | ✅ behoben |
| HT7 | Niedrig: Die Tour endete schon, wenn „Tag beenden“ nur die Erinnerungen zeigte. | ✅ behoben: Meldung erst in `weiterUI` |
| HT8 | Niedrig: Die Rückfrage beim Schließen konnte doppelt kommen oder hängen. | ✅ behoben: nur einmal, Speichern höchstens drei Sekunden |
| HT9 | Niedrig: Im Transfermarkt war beim ersten Öffnen die gewählte Zeile nicht markiert; das ✕ der eingebetteten Karte wählte nur wieder den ersten. | ✅ behoben, ✕ weg |
| HT10 | Niedrig: „Wir erwarten dass …“ ohne Komma. | ✅ behoben |

## HU. Prüfung des Zielgesprächs (W5d4), des Büros (W5d6) und von „Text weg“ (W5d12) (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 1af5a41..7b81dfe. Keine doppelten Namen, alte Spielstände laufen, die Tour schaltet je Schritt nur einmal (HT1 hält).

| Nr. | Fund | Stand |
|---|---|---|
| HU1 | Hoch: Das Falten nahm auch Statuszeilen weg, etwa die Gehaltsforderung, die Trefferzahl im Transfermarkt, die belegten Plätze im Einzeltraining, die Pokaltermine und „Aufrücken geht ab 17 Jahren“. | ✅ behoben: gefaltet wird nur bei zwei Sätzen oder ab 80 Zeichen, und nur mit einem Buchstaben vor dem Punkt. Statuszeilen tragen `data-bleibt`; Forderung, Trefferzahl und Jugendkader stehen in eigener Zeile |
| HU2 | Hoch: Im Zielgespräch wirkte „Ich will mehr erreichen“ sofort auf Ziel und Budget und ließ sich mit „Das ist zu viel“ zurücknehmen, nachdem man das höhere Budget schon ausgegeben hatte. | ✅ behoben: Das Angebot steht in `z.ziel` und gilt erst mit dem Handschlag (`zgAbschluss`); läuft das Gespräch ab, gilt der Vorschlag. Test 10b in `tests/vorstand.js` |
| HU3 | Mittel: Sagte der Präsident mit der letzten Geduld zu, endete das Gespräch trotzdem als „genug verhandelt“ mit Vertrauensstrafe. | ✅ behoben: Zusage mit Geduld 0 ist eine Einigung; die Strafe gibt es nur nach einer Absage |
| HU4 | Niedrig: Vertrauen und Budget „vorher“ wurden schon beim Zeichnen der Karte gemerkt, nicht beim Gespräch. | ✅ behoben: Vertrauen bei der ersten Antwort, Budget direkt vor dem Handschlag |
| HU5 | Mittel: Wer die Tour nicht zu Ende klickte, bekam wochenlang keine Entscheidungsfenster, weil die Tour sie zurückhält. | ✅ behoben: Mit dem nächsten Tag endet die Tour (`tourTag`), im letzten Schritt mit Lob; dazu „Schritt überspringen“ |
| HU6 | Niedrig: Die Klasse `.info` des ⓘ traf auch `.pk-chip.info` (Chip „bei der Nationalmannschaft“), der dann wie ein ⓘ aussah und Hinweise auslöste. | ✅ behoben: eigene Klasse `.erkl-i` |
| HU7 | Niedrig: Das ⓘ in der Überschrift änderte ihren Namen für Screenreader und für die UI-Tests (`h2:text-is("Jugendkader")`). | ✅ behoben: Das ⓘ steht neben der Überschrift; „16 Spieler“ wieder in einer eigenen Zeile |
| HU8 | Niedrig: Die Karte des Zielgesprächs hatte auf der Vorstandsseite und in der Post keine Überschrift. | ✅ behoben: Überschrift „Zielgespräch“, im Entscheidungsfenster ausgeblendet (dort steht sie schon im Kopf) |

## HV. Prüfung des Live-Spiels (W5d13) und der Korrekturen HU (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 7b81dfe..ee46508. Zeitgeber werden bei Laden, Weiter, Vorspulen, Verlängerung und Elfmeterschießen sauber beendet, keine doppelten Namen, die UI-Tests finden ihre Knöpfe. Falten, `.erkl-i`, Tour und Test 10b ohne Fund.

| Nr. | Fund | Stand |
|---|---|---|
| HV1 | Mittel: Verletzte sich dein Spieler in einer Minute, in der danach noch etwas passierte (Foul mit Rot, Elfmeter, Tor), gewann das letzte Ereignis. Das Spiel lief nach drei Sekunden weiter, der Verletzte blieb drin. | ✅ behoben: Eine Verletzung hält immer an, die anderen Meldungen der Minute hängen sich an |
| HV2 | Mittel: Im Reiter Wechsel verrutschten alle Spalten, weil das Gesicht eine Spalte mehr brauchte. | ✅ behoben: Spalte für das Gesicht, auch schmal |
| HV3 | Mittel: „Alle Ereignisse“ klappte bei jeder Spielminute wieder zu, der Fokus ging verloren. | ✅ behoben: offen bleibt offen, der Fokus bleibt auf der Zusammenfassung |
| HV4 | Mittel: Das allein Weiterlaufen nach drei Sekunden ließ sich nicht aufhalten; wer gerade einen Spieler zum Auswechseln wählte, sah das Spiel wieder laufen, zwei Wechsel konnten zwei Wechselfenster kosten. | ✅ behoben: Reiter wechseln und „raus“ halten es an, solange es wartet, zeigt die Leiste „Pause“ |
| HV5 | Niedrig: „⇄ 2“ war auch ohne freies Wechselfenster oder ohne Bank anklickbar. | ✅ behoben: dann 0 und gesperrt |
| HV6 | Niedrig: Bei „sehr schnell“ sicherte das Spiel etwa jede Sekunde den ganzen Spielstand. | ✅ behoben: das Sichern alle zehn Minuten höchstens alle zehn Sekunden |
| HV7 | Niedrig: In den Statistikbalken war Grün immer die Heimmannschaft, auch wenn du auswärts spielst. | ✅ behoben: Grün ist deine Seite |
| HV8 | Niedrig: Verschob die Zwischenbilanz Ziel und Vorschlag, während nach einem Vereinswechsel das Zielgespräch offen war, galt beim Handschlag das alte Angebot (`z.ziel`), ein „gesenkt“ zählte dann als Hochpokern. | ✅ behoben: Das Angebot wandert mit; kein Senken von sich aus, solange am Tisch mehr versprochen ist |

## HW. Prüfung des Transfermarkts (W5d9 Teil 1 und 2) und der Korrekturen HV (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich ee46508..5592ee4. Das Gespräch mit dem Verein folgt denselben Regeln wie „Angebot abgeben“ (Prüfungen, Kontostand, Gegenangebot, Bieterwettstreit, Einigung mit Raten), alte Spielstände laufen, keine doppelten Namen, die Tests finden ihre Knöpfe.

| Nr. | Fund | Stand |
|---|---|---|
| HW1 | Mittel: Die Wächter für das Angebot am Tisch (`z.ziel`) galten auch nach dem Ablauf des Zielgesprächs; ein nie angenommenes „mehr“ verhinderte später das Senken durch den Präsidenten. Verschoben wurde ohne Grenze (Ziel 16 bei schlechtestem 15). | ✅ behoben: nur solange das Gespräch offen ist (`zgOffen`), verschoben mit `zgZielGrenze` |
| HW2 | Mittel: Filterknöpfe, Sortierung, Ansicht, „Beobachtet“ und „Alles zurücksetzen“ verloren mit der Tastatur nach jedem Klick den Fokus (ohne `id`). | ✅ behoben: feste `id`s, ebenso Reiter und Bauplan im Stadion |
| HW3 | Niedrig: In der Listenansicht ließ sich mit der Tastatur weder scrollen noch ein Spieler wählen. | ✅ behoben: Liste als Bereich mit `tabindex`, Namen als Knöpfe |
| HW4 | Niedrig: „Beobachtet“ wandte nur einen Teil der Filter an; die Zahl am Knopf passte nicht zur Liste. | ✅ behoben: die Beobachtungsliste zeigt alle Beobachteten ohne Filter (Filter blass), ein Filter oder die Suche beendet sie |
| HW5 | Niedrig: Nach dem Kauf konnte die Akte den eigenen Spieler mit wirkungslosen Knöpfen zeigen. | ✅ behoben |
| HW6 | Niedrig: Schon das Öffnen des Gesprächs zählte als Lizenzaufgabe „Gespräch oder Transfer“. | ✅ behoben: zählt erst beim Bieten |
| HW7 | Niedrig: Bei normalem Tempo fiel das Sichern alle zehn Minuten oft aus. | ✅ behoben: wird nachgeholt, sobald zehn Sekunden um sind |

## HX. Prüfung von Stadion (W5d10), Nachwuchs später (W5d11), Zeitung (N52), Einstieg (W5d2) und den Korrekturen HW (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 5592ee4..e952c3a. Kein Bau ohne Bauantrag auf keinem Weg, alle zehn Frisuren und fünf Bärte zeichnen sich wie benannt, keine doppelten Namen, die Tests kommen mit der versteckten Kachel und dem Nachnamenfeld zurecht.

| Nr. | Fund | Stand |
|---|---|---|
| HX1 | Hoch: `trainerGesicht` und `ueberDasSpiel` standen in `js/start.js`, das der Rauchtest nicht lädt; Büro, Trainerkarte und Einstellungen brachen dort ab (CI cc5c53a: 10 Probleme). | ✅ behoben: `trainerGesicht` in `js/gesichter.js`, `ueberDasSpiel` in `js/fenster.js` |
| HX2 | Mittel: Ganz ausgebaute Teile im Stadionbild ließen sich anklicken; der Bauantrag zeigte beim vollen Fanshop „NaN €“ und eine Stufe, die es nicht gibt. | ✅ behoben: nicht mehr klickbar, der Antrag zeigt nur „Ganz ausgebaut“ |
| HX3 | Mittel: Die klickbaren Teile steckten in einer Grafik (`role="img"`), Screenreader sahen die Knöpfe nicht. | ✅ behoben: mit klickbaren Teilen ist das Bild eine Gruppe |
| HX4 | Niedrig: Nach einer Klage der Anwohner zeigte der Fortschritt schon am ersten Bautag 40 %. | ✅ behoben: gezählt ab dem echten Baubeginn; alte Baustellen ohne Phase zeigen „im Bau“ |
| HX5 | Niedrig: Lange Namen wurden im Einstieg und im Spiel verschieden gekürzt (Gesicht und Schlagzeile passten nicht). | ✅ behoben: eine Grenze von 40 Zeichen, Felder 18 und 21 |
| HX6 | Niedrig: Im ersten Schritt stand der Fokus im Nachnamen. | ✅ behoben: im Vornamen |
| HX7 | Niedrig: Die Beobachtungsliste blieb nach Stärke sortiert; die Lizenzaufgabe zählte schon ein Gebot, das am Kontostand scheiterte. | ✅ behoben: sortiert wie gewählt; die Aufgabe zählt nach dem Gebot, die Automatik geht erst beim Bieten aus |
| HX8 | Niedrig: „Nachher“ der Tribüne kappte bei 90.000, die Einnahmen je Heimspiel ließen den Fanartikel-Faktor weg, der Kran über dem Dach lag außerhalb des Bildes. | ✅ behoben |

## HY. Prüfung von Startbildschirm (W5d1), Hauptquest (W5d5 Teil 1) und den Korrekturen HX (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich e952c3a..d28cd9e. Startbildschirm ohne Spielstand stabil, Hauptquest bei abgeschalteten Lernstufen und Pro ohne Absturz, Feier nur für Aufgaben der nächsten Lizenz, Tests finden ihre Knöpfe, keine doppelten Namen.

| Nr. | Fund | Stand |
|---|---|---|
| HY1 | Mittel: Die Schalter „Selbst machen“ und „Dem Trainerstab geben“ unter „Über das Spiel“ zeichneten nicht neu; ein zweiter Klick schaltete nicht zurück, „Alles Freie selbst machen“ sprang in die Hauptquest. | ✅ behoben: Einstellungen zeichnen neu, die Tabelle bleibt offen, der Fokus bleibt auf dem Knopf; „Wer was macht“ öffnet die Tabelle aufgeklappt |
| HY2 | Mittel: Nach „Lernstufen abschalten“ und bei Pro fehlte die Übersicht der Automatik. | ✅ behoben: Tabelle auch ohne Lernstufen, „Wer was macht“ auch bei Pro |
| HY3 | Niedrig bis Mittel: Der Hinweis, dass Abschalten nicht zurückgeht, fehlte. | ✅ behoben: steht wieder unter dem Knopf |
| HY4 | Niedrig: Die Feier der Hauptquest wurde von der Einblendung der Aktion überschrieben; Testspiel, Trainingslager, Stab und Vertrag zählten schon den Versuch. | ✅ behoben: Feier kommt nach der Einblendung; die vier Aufgaben zählen erst nach dem Erfolg (Vertrag: wenn verhandelt wird) |
| HY5 | Niedrig: Mehrere gleiche „Hingehen ›“ ohne Ziel im Namen. | ✅ behoben |

## HZ. Prüfung von Text weg (W5d12 Teil 2 und 3), N59 und den Korrekturen HY (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich d28cd9e..87070c4. Alle geänderten Zeilen bleiben gültiges JS, kein Test sucht die alten Texte, das Ergebnisfenster kommt nicht bei Tageswechsel oder Spiel, kein doppeltes Ergebnis mit dem Zielgespräch, die Tests schließen es, keine doppelten Namen.

| Nr. | Fund | Stand |
|---|---|---|
| HZ1 | Mittel: „Vor dem Saisonstart“ teilte den Text am Punkt nach der Tageszahl („Trainingsauftakt am Mo 6“, ⓘ „Juli 2026.“). | ✅ behoben: geteilt nur nach einem Satzende vor einem Großbuchstaben |
| HZ2 | Niedrig: Die Knöpfe der Lizenzkarte („Später“, „Ansehen“) zeigten „Erledigt: Neue Lizenz“. | ✅ behoben: die Lizenzkarte ist keine Entscheidung |
| HZ3 | Niedrig: „Alles Freie selbst machen“ verlor den Fokus (der Knopf verschwindet). | ✅ behoben: Fokus auf der Tabelle |
| HZ4 | Niedrig: Nach „Alles klar“, ✕ und „Später“ stand der Tastaturfokus im Leeren. | ✅ behoben: Fokus auf dem Posteingang oder der Überschrift |

## IA. Prüfung von Lauf 37 (T37.1 bis T37.7) und den Texten W5d7 (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich f3da51a..3aef173. Keine Backslashes verloren (die einzige Zeile mit Backslashes ist korrekt), alle Template-Strings vollständig, `begriffeMarkieren` mit Umlauten, „50+1-Regel“ und Ausschlüssen sauber, keine doppelten Namen, `TF.bez` lässt die Tests Karten finden.

| Nr. | Fund | Stand |
|---|---|---|
| IA1 | Hoch: `ui-zwei-saisons` suchte noch „Teamevent“, `#krsel` als Auswahlliste, `#tribchk` als Häkchen und die Umschulung als Auswahlliste. | ✅ behoben: Knöpfe `#pk-kr-*`, `#pk-um-*`, `#tribchk` per Klick, „Mannschaftsausflug“ |
| IA2 | Hoch: `tests/karten.js` suchte „Wiederholungstäter“, der Text heißt jetzt „Schon zum N. Mal“. | ✅ behoben |
| IA3 | Mittel: Die Tour schaltete schon beim Öffnen der Hauptquest weiter, das Zielgespräch ersetzte sie sofort. | ✅ behoben: Schritt 5 zählt, wenn die Hauptquest gesehen und wieder zu ist |
| IA4 | Niedrig: Nach dem Schließen eines Fensters blieb die Sprechblase versteckt bis zum nächsten Zeichnen. | ✅ behoben: `closeOv` zeichnet die Blase |
| IA5 | Niedrig: War das Lernziel nicht mehr wählbar, stand „Co-Trainer“ als gewählt da, ein Klick löschte den Fortschritt. | ✅ behoben: aktuelles Lernziel als eigener Knopf, ein gewählter Knopf tut nichts |
| IA6 | Niedrig: Das ⓘ der Begriffe stand im Text, den der UI-Test vergleicht. | ✅ behoben im Test |
| IA7 | Niedrig: Reste aus K35d-texte (Saldo im Monatsbericht, „Teamevent“ in Meldung, Lizenztabelle und Karte, „Auflagen“ beim Nachweis). | ✅ behoben |

## IB. Prüfung von Quests, Privatkonto und Zuhause (W5d5 Teil 2 und 2b) (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 3aef173..791d8b7. Ohne Befund: Zufall (eigener Strom), keine doppelten Namen, nichts hängt an `start.js`, keine doppelten Zahlungen, kein Gehalt nach der Entlassung, Abfindung einmal, alte Spielstände.

| Nr. | Fund | Stand |
|---|---|---|
| IB1 | Mittel: Das Juli-Gehalt fehlte, der 1. Juli läuft nicht durch `finanzenTag` (11 statt 12 Gehälter). | ✅ behoben: `finanzenSaisonstart` und `newGame` buchen es |
| IB2 | Mittel: Nebenquests blieben beim Vereinswechsel (Strafen beim neuen Verein, alte Spieler-ids). | ✅ behoben: `takeJob` leert aktive Quests und das Angebot |
| IB3 | Mittel: Quests kamen, die nicht mehr zu schaffen waren (Derby schon gespielt, Pokal schon gewonnen, zu wenige Heimspiele), offene Angebote überdauerten die Saison, Angebote hielten 14 statt 7 Tage. | ✅ behoben: `geht` prüft die restlichen Spiele (`nqRest`), Frist muss in die Saison passen, `questSaisonEnde` zum Saisonende, Verfall mit `>=` |
| IB4 | Mittel: Urlaub, Spende und Elektroauto ließen sich wiederholen und ihre Wirkung sammeln. | ✅ behoben: ein Urlaub je Saison, Spende wirkt einmal je Saison, Elektroauto-Bonus einmal |
| IB5 | Mittel: Die Lizenz-Erhöhung ging bei der Verlängerung verloren, die bisherigen Tage zählten zum neuen Gehalt. | ✅ behoben: `lizenzGehaltFaktor` in `trainerGehalt`, `gehaltBuchen` vor der Erhöhung |
| IB6 | Mittel (Test): `tests/karriere.js` rechnete ohne Miete, Test 2 prüfte nichts. | ✅ behoben |
| IB7 | Niedrig: „Wir wollen feiern“ zählte Siege vor der Annahme. | ✅ behoben |
| IB8 | Niedrig: „Privatkonto danach“ falsch beim Wechsel nach unten; kein Hinweis bei Minus. | ✅ behoben: Konto plus Erlös minus Preis, Meldung bei Minus |
| IB9 | Niedrig: Tour-Schritt 5 ließ sich überspringen, wenn die Trainerkarte schon offen war. | ✅ behoben: Merker zuerst zurücksetzen |
| IB10 | Niedrig: Stellen im Haus ohne id, Trainerkarte verschwieg Quests und Privatkonto. | ✅ behoben |

## IC. Prüfung von Stadion, Halbzeit, Statistik, Gesichtern als Bild und den IB-Korrekturen (3. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Bereich 791d8b7..0923414, dazu b04fc1b und die Gesichter in fbd7a84. Ohne Befund: das gezeichnete Gesicht ist nach dem Umbau gleich, der Schlüssel für echte Spieler stimmt mit `schluessel()` in `gesichter_bauen.py` überein (alle 1008 Datensätze geprüft), der Rückfall endet immer im Grundraster, ids und Dateinamen passen zu `comfy_stapel.py`, kein Spielzufall, keine doppelten Namen, IB-Korrekturen.

| Nr. | Fund | Stand |
|---|---|---|
| IC1 | Mittel: Der Merker für den Schlüssel hielt `null` fest, wenn die Liste später kam (der neue Test schlug fehl). | ✅ behoben: Merker gilt nur für dieselbe Liste |
| IC2 | Mittel: Frauenbilder für Trainer und Stab konnten nie erscheinen, es gab kein Geschlecht im Spiel. | ✅ behoben: 30 % der neuen Stabsleute sind Frauen (fest über hash32, Vorname aus `VORNAMEN_W`, „Co-Trainerin“ und so weiter über `stabRolle`), Wahl „Mann oder Frau“ beim Einstieg (`S.mgrW`). Präsidenten bleiben vorläufig Männer |
| IC3 | Mittel: Mit Bildern reagierte das eigene Gesicht nur auf Haut und Alter, „Zufall“ änderte nichts. | ✅ behoben: Haarfarbe, Frisur und Bart je Trainerbild (`GS_TR_HAAR`, aus den Prompts) zählen mit, `gs` im Hash |
| IC4 | Mittel: Bilder zeigten keine Stimmung (`p.laune`). | ✅ behoben: kleines Stimmungsgesicht unten links |
| IC5 | Mittel: „Einer von uns“ zählte später Hochgeholte nicht. | ✅ behoben |
| IC6 | Niedrig: „Bleib cool“ kam auch ohne genug Pressekonferenzen. | ✅ behoben: `geht` mit `RPK.budget` |
| IC7 | Niedrig: Verpasste Quests kamen vor der Prüfung auf Entlassung. | ✅ behoben: danach |
| IC8 | Niedrig: Statistik blieb auf schmalen Fenstern zweispaltig. | ✅ behoben |
| IC9 | Niedrig: Masken-ids doppelt, wenn dasselbe Bild zweimal da ist. | ✅ behoben: Zähler je Bild, auch bei Szenen |
| IC10 | Niedrig: Stadion-Beschriftung mit angenommener Auslastung. | ✅ behoben: nur mit echtem Schnitt |
| IC11 | Niedrig: Grau fiel auf Hellbraun zurück. | ✅ behoben im Spiel: erst jede Frisur mit derselben Haarfarbe. Vorschlag an Claude: in `gesichter_bauen.py` das Grundraster mit `range(7)`, dann gibt es auch „grau, kurz“ |
| IC12 | Niedrig: ungenutztes Muster, viele Fan-Kreise bei jedem Zeichnen, Halbzeit überlappt auf schmalen Fenstern. | ✅ behoben: Muster weg, Fans zwischengespeichert, Halbzeit untereinander unter 700 px |

## ID. Prüfung der Szenen, der IC-Korrekturen und des Farbfilters für einfache Bilder (3. Dezember 2026 abends, popolupo, Prüf-Agent nur lesend)

Bereich fbd7a84..dcc9634. Ohne Befund: keine doppelten Namen, kein Spielzufall in Szenen und Gesichtern, `stabNeu` würfelt wie vorher (seed bleibt), die Tastenabfrage greift nur bei offener Szene, Szenen stapeln sich nicht, alte Spielstände, ids und Filter gültig, die Tabelle der Trainerhaare passt zu den Prompts.

| Nr. | Fund | Stand |
|---|---|---|
| ID1 | Mittel: Beim Anpfiff lief die Uhr unter der Szene weiter (bei „sehr schnell“ fast 30 Minuten). | ✅ behoben: Einlauf und Uhr starten, wenn die Szene zu ist (`danach`) |
| ID2 | Mittel: Die Szene zur Entlassung kam bei jedem Häkchen „Trainerteam mitnehmen“ wieder. | ✅ behoben: einmal je Tag |
| ID3 | Mittel: Die Python-Skripte schrieben kein `st`, ihre Streifen wären als einfache Bilder gezeigt worden. | ✅ behoben: beide schreiben `st`; eine Liste ohne `st` gilt als Streifen |
| ID4 | Mittel (Test): `tests/gesichter-bild.js` erwartete Streifen. | ✅ behoben: einfache Bilder und Streifen getrennt geprüft, Alter ±10 Jahre |
| ID5 | Niedrig: Zähler in den Masken-ids machten jeden Fensterinhalt „neu“ (Fokus, Flackern, Meldung). | ✅ behoben: Vergleich ohne Zähler (`htmlOhneNr`) |
| ID6 | Niedrig: Szenen verdeckten Konfetti und die Lampe der Entlassung. | ✅ behoben: sie kommen nach der Szene |
| ID7 | Niedrig: verlorene Relegation ohne Abstiegsszene, Rückspiel nach Einzelergebnis. | ✅ behoben |
| ID8 | Niedrig: Fokus nach der Szene weg. | ✅ behoben: kommt zurück |
| ID9 | Niedrig: Fehler in Szenen hätten Konferenz oder Live-Spiel ohne „Weiter“ gelassen. | ✅ behoben: Szenen fangen jeden Fehler ab, neuer Job zeigt die Szene am Ende |
| ID10 | Niedrig: Szenen liefen im Simulator, Playwright hätte auf das Vollbild gewartet. | ✅ behoben: nur im echten Browser und nicht unter Testautomatik |
| ID11 | Niedrig: Die Farbmaske fing auch Rot, Blau und Lippen. | ✅ behoben: rot und blau müssen beide über grün liegen, auch in den Python-Skripten |
| ID12 | Niedrig: Reste beim Stab (Texte, Cheftrainerin mit Männergesicht, Bart bei Frauen). | ✅ behoben |
| ID13 | Niedrig: Auswärtsspiel ohne Szene. | ✅ behoben: Heimspiel Stadion, auswärts der Bus |
| ID14 | Niedrig: Rückfall mit gleicher Haarfarbe alphabetisch (Afro vor kurz). | ✅ behoben: nach Nähe der Frisur |
| ID15 | Niedrig: Kommentar in regeln.js an falscher Zeile, `w:0` gespeichert. | ✅ behoben |

## IE. Prüfung von UI-Test, ID-Korrekturen und Szenen-Wetter (3. Dezember 2026 abends, popolupo, Prüf-Agent nur lesend)

Geprüft wurde cc7bb96..82a4a66. Ohne Befund blieben:
- ID1: Das Live-Spiel wartet auf die Szene.
- ID2 und ID6: Entlassung einmal je Tag, Konfetti danach.
- Die Farbmaske aus zwei Kanälen und `htmlOhneNr`.
- `szeneWetter`: kein Absturz in Sommerpause, Saisonende, nach Entlassung oder mit alten Spielständen, kein Spielzufall.
- Die Trainingsauftakt-Szene: nur beim Überschreiten des Tages.
- `stabNeu` würfelt wie vorher. Die Texte für Frauen stimmen.
- Alle 506 Bilder in der Liste sind da. Die Tests passen.

| Nr. | Fund | Stand |
|---|---|---|
| IE1 | **Hoch:** `karteChef` nutzte `R0`, das es nur in `karteStab` gibt. Mit nur noch einem Co-Trainer stürzte „Ziehen lassen“ ab (auch die Automatik beim Anpfiff). Die ID12-Korrektur hatte das eingebaut. | ✅ behoben: Name der Rolle aus `RST`. Test K16g ergänzt (nur ein Co-Trainer), im Browser geprüft |
| IE2 | Mittel: In der Konferenz zeigte die Szene zum Abpfiff das Ergebnis des Einzelspiels, nicht das Gesamtergebnis oder das Elfmeterschießen. | ✅ behoben: Hinspiel (`agg`) im Ergebnis, Rechnung wie im Live-Spiel. Testspiele ohne Szene |
| IE3 | Niedrig: Nach dem Eintragen des Ergebnisses (Pokal, Europapokal) wechselte das Wetter von Flutlicht auf Tag. | ✅ behoben: Anstoßzeit aus dem letzten Spieltag (`LAST`) |
| IE4 | Niedrig: Bei Regen oder Dämmerung zeigte der Anpfiff zu Hause das sonnige Stadion. | ✅ behoben: Fan-Choreo im passenden Wetter |
| IE5 | Niedrig: Nach der Szene ging der Fokus hinter ein inzwischen geöffnetes Fenster. | ✅ behoben: Er geht nur zurück, wenn er noch in der Szene war |
| IE6 | Niedrig: `szenen_webp.py` hätte den Panorama-Streifen als einfaches Bild gelesen. | ✅ behoben: gleiche Prüfung wie `bilderliste.pl` |
| IE7 | Niedrig: Unter Playwright fehlten auch die Kopfbilder, die UI-Tests sahen sie nie. | ✅ behoben: Testautomatik schaltet nur die Vollbilder ab |

## IF. Prüfung von Videos, Lauf 38 und Welle 5e (4. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Geprüft wurde ebf06a9..7a782bc. Ohne Befund blieben:
- `t` ist überall definiert, wo es gebraucht wird (Kapitän, Bauantrag, Kauf).
- Es gibt keine doppelten Namen.
- In den Node-Tests steigt `wahlAufbauen` früh aus. `haltGrund(naechsterHalt())` ist in allen Phasen sicher.
- Kein Test hängt an „Tag beenden“, „Ziel:“, „Mio €“ mit normalem Leerzeichen oder an der Reihenfolge der Knöpfe.
- `selectOption` geht weiter auf die unsichtbare Liste, und `ui-lernstufen` findet „C-Lizenz“ in der Meldung.
- Der Clip zur Entlassung ist da.

| Nr. | Fund | Stand |
|---|---|---|
| IF1 | **Hoch:** Die Klasse `.wahl` gab es schon (Auswahl in der Aufstellung, Knöpfe der Sommerpause). Die neuen Regeln nahmen der gewählten Zeile das Raster. | ✅ behoben: Das Bauteil heißt jetzt `wahl-feld` |
| IF2 | Mittel: Bei Feldern in einem `<label>` war der neue Knopf „−“ das Ziel des Labels. Ein Klick auf „Lautstärke“ senkte die Lautstärke, und `#ask`, `#fee` und `#bonus` hatten keinen Namen. | ✅ behoben: Das Label zeigt per `for` auf das Feld (bei Bedarf mit erzeugter id) |
| IF3 | Mittel: Der Name einer Liste im Label enthielt alle Möglichkeiten („Elfmeter 1 automatischMax …“). | ✅ behoben: `wahlName` liest das Label ohne Listen, Ausgaben und Knöpfe |
| IF4 | Mittel: Nach einer Wahl in einem Fenster, das sich neu zeichnet (Schützen), ging der Fokus auf das Fenster. Beim Preis mit − und + ging er auf die Seite. | ✅ behoben: Feste ids an den erzeugten Knöpfen. `fensterInhaltSetzen` lässt einen Fokus im Fenster stehen. `WAHL_FOKUS` merkt sich den Bereich (Fenster oder Seite) |
| IF5 | Mittel: In der Sommerpause zeigte „Weiter“ ein Ziel nach 7 Tagen, der Sprung ging aber bis zum Auftakt. Saisonende und neue Saison hatten keinen Grund. | ✅ behoben: `naechsterHalt` sucht im Sommer bis zum Ende, Grund „🏁 Saisonende“ oder „📅 Neue Saison“ |
| IF6 | Mittel: „🗑 Gelesene löschen“ leerte auch die Zeitung und die Post im Büro. | ✅ behoben: Löschen markiert nur (`weg`), Post und Büro blenden es aus, die Zeitung liest weiter alles. Der Fokus geht auf das nächste 🗑 ohne Sprung |
| IF7 | Niedrig: R1 fehlte noch bei Zur Spielerkarte, Rücktritt, Lizenzkarte, Pressekonferenz, Neues Spiel und „Trotzdem weiter“. | ✅ behoben |
| IF8 | Niedrig: Die neue Regel für die Zahl an der Post wirkte nicht (gleicher Selektor davor). | ✅ behoben: `header .ecke …` |
| IF9 | Niedrig: Wegen „🎯 Platz 13.“ wanderte der Satz in der Vorbereitung nicht mehr ins ⓘ. | ✅ behoben: „🎯 Platz 13 (Saisonziel).“ |
| IF10 | Niedrig: ◀ und ▶ übersprangen gesperrte Möglichkeiten nicht. Ohne Kapitän galt der Platzhalter als „geändert“. | ✅ behoben |

Im Browser geprüft (jslauf):
- Die Aufstellungszeile behält ihr Raster.
- Beim Preis mit + bleibt der Fokus auf dem Knopf.
- Ein Klick auf das Label „Lautstärke“ ändert nichts.
- Der Name der Liste ist „Laufzeit“.
- Bei den Schützen bleibt der Fokus auf ▶ im Fenster.
- Die Zeitung bleibt nach dem Löschen, das nächste 🗑 bekommt den Fokus.

**Node-Tests sind nicht gelaufen.**

## IG. Prüfung von Welle 5f (5. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Geprüft wurde 5a9c3fd..a00fbb8. Ohne Befund blieben:
- Altersstufen, Hautstufen (`EIN_HAUT` passt zu `GS_HAUT`), Würfel und `p.bild` in `gesichtAlsBild`; alte Spielstände ohne `S.mgrBild`.
- Präsident: Fokus und Esc.
- Schritt 3b der Tour: Die Bank steht in `.as-liste`, Ziehen und Ablegen wird nicht gesperrt.
- Die Wächter für Node in `tour.js`, `hilfen.js` und `lizenz.js`. Es gibt keine doppelten Namen.
- `lizenzName` mit „Teamleiterin“ und `mitVerein` mit `esc()` in HTML.
- `art` und `dat` der deutschen Vereine.

| Nr. | Fund | Stand |
|---|---|---|
| IG1 | **Hoch:** Mit Lernstufen (Standard) ist die Kachel Sponsoren gesperrt. Die Tour zeigte darauf und sperrte jeden anderen Klick. Nur ✕ half. | ✅ behoben: Ist die Kachel gesperrt, führt die Tour über die Post im Kopf zur Karte „Trikotsponsor wählen“ (`.sp-wahl`) |
| IG2 | Mittel: Unter 900 px ist die Schnellwahl ausgeblendet. Ziel mit Größe 0, Scheinwerfer bei 0,0, alle Klicks gesperrt. | ✅ behoben: Ausgeblendete Ziele zählen nicht, und Aufstellung und Sponsoren gehen dann über die Kachel im Büro (`tourZumBuero`) |
| IG3 | Niedrig: Einspaltig (unter 900 px) hatte die Karte des Vereins keine Höhe. | ✅ behoben: `.ein-vrechts{min-height:330px}` |
| IG4 | Niedrig: „wechselt zu …“ mit `wechselZiel` an vier Stellen ohne Artikel. | ✅ behoben: `wechselZu` („zum VfL“, „ins Ausland“) |
| IG5 | Niedrig: „✓ Gut!“ lief, während das Ergebnisfenster offen war, und war so nie zu sehen. | ✅ behoben: Die Zeit läuft erst, wenn kein Fenster mehr darüber liegt (`tourGutUhr`) |
| IG6 | Niedrig: Nach dem Laden stand die Tour im Büro ohne Ziel. Alte Spielstände hatten die alte Nummerierung. | ✅ behoben: `tourNachLaden` beginnt den Schritt neu. `S.tour.v` beendet Touren der alten Fassung |
| IG7 | Niedrig: Die Faustregel für Vereine aus dem Ausland lag oft daneben („beim AS Rom“, „bei OSC Lille“). | ✅ behoben: weitere Kürzel und Endungen. Alle Vereine aus `daten/ausland.js` sind durchgesehen |

Im Browser geprüft (jslauf):
- Die Tour läuft mit und ohne Lernstufen bis zu „👉 Klick auf Weiter“. Mit Lernstufen geht sie über die Post.
- „✓ Gut!“ erscheint nach dem Schließen des Ergebnisfensters.
- Die Vereinskarte ist bei 390 px 330 px hoch.

## IH. Prüfung der Nachträge zu Welle 5f und der IG-Korrekturen (5. Dezember 2026, popolupo, Prüf-Agent nur lesend)

Geprüft wurde a00fbb8..9ca190f. Es gab keinen Fund mit hoher oder mittlerer Schwere. Ohne Befund blieben:
- Die Uhr für „✓ Gut!“: höchstens ein Zeitgeber, kein doppelter Schritt, sicher bei ✕ und beim Tageswechsel.
- Der Sponsor über die Post und das Ergebnisfenster. Alte Touren enden.
- Der Test-Simulator, die Artikel aller Vereine aus dem Ausland, die Sätze der Zeitung, das CSS.
- Wächter und Zeitgrenzen in `ui-zwei-saisons`.

| Nr. | Fund | Stand |
|---|---|---|
| IH1 | Niedrig: Die Meldung zum Transferfenster sagte noch „wechselt wie vereinbart zu VfL Wolfsburg“. | ✅ behoben: `wechselZu` |
| IH2 | Niedrig: Schritt 1 der Tour (Kader) hatte unter 900 px kein Ziel. | ✅ behoben: `tourZumBuero('kader')` |
| IH3 | Niedrig: Nach dem Laden über Code oder Datei begann die Tour ihren Schritt nicht neu. | ✅ behoben: `spielstandUebernehmen` ruft `tourNachLaden` |
| IH4 | Niedrig (noch nicht zu sehen): „Der Hallescher FC“ und „den Hallescher FC“. | ✅ behoben: `nom` in `daten/vereine.js`, im Akkusativ gilt `dat` |

## II. Prüfung von Vorschlägen im Vertrag, Spielersuche, Titelmusik, Taktiktafel und den IH-Korrekturen (5. Dezember 2026 nachts, popolupo, Prüf-Agent nur lesend)

Geprüft wurde 9ca190f..61edd6f. Nichts stürzt ab, und die Node-Tests sind nicht betroffen. Ohne Befund blieben:
- Es gibt keine doppelten Namen.
- Die Musik spielt nicht im Spiel und nicht unter dem Intro. Sie startet nicht bei jedem Zeichnen neu, und jeder Oszillator wird gestoppt.
- Die Laufzeit 3 ist ohne Abschlag. Die Tests setzen `ext` und `yrs` selbst.
- In der Suche steht kein Spieler doppelt, und „Vertrag bis“ stimmt auch im Ausland.
- Die Tafel nimmt keine Klicks und keine Zelle weg.
- Die IH-Korrekturen stimmen.

| Nr. | Fund | Stand |
|---|---|---|
| II1 | Mittel: Die Suche zeigte bei fremden Spielern den echten Marktwert (aus der wahren Stärke), die Spielerkarte zeigt die Schätzung. | ✅ behoben: `≈ wertSicht(p)`, nur bei eigenen `value(p)` |
| II2 | Mittel: Die Stärke je Reihe lag über dem rechten Spieler (4 oder 5 in einer Reihe) und nahm dort auch das Ablegen weg. | ✅ behoben: eigener Rand rechts im Spielfeld |
| II3 | Niedrig: Lautstärke von 0 hochgezogen: Die Titelmusik begann nicht. | ✅ behoben |
| II4 | Niedrig: Die Zahl der Treffer wurde mit jeder Eingabe neu eingefügt, darum lasen Screenreader sie nicht vor. | ✅ behoben: `aria-live` am festen `#ps_erg` |

## IJ. Prüfung von Taktiktafel, Titelmusik, Suche und Welle 5g des Planers (6. Dezember 2026 mittags, popolupo, Prüf-Agent nur lesend)

Geprüft wurde 61edd6f..bb50d5d mit Welle 5g (K35g). Es stürzt nichts ab. Bei 1280 × 720 und 390 px fand die Prüfung keinen CSS-Bruch.

| Nr. | Fund | Stand |
|---|---|---|
| IJ1 | Hoch: Die 💡-Hinweise (Plan, Lernplatz, spielfreie Woche, Vorbereitung) merkten sich schon beim Zeichnen des Kopfs „heute gezeigt“. Ein Klick auf 💡 öffnete dann ein leeres Fenster, nach dem nächsten Zeichnen war 💡 weg und der Hinweis sieben Tage gesperrt. | ✅ behoben: 💡 und „Sicher?“ sehen nur nach (`erinnerungenAnsehen`). Gemerkt wird erst, wenn der Tag weitergeht (`tagBeenden`). Im Browser geprüft: 💡 bleibt nach zweimal Zeichnen |
| IJ2 | Mittel: „Weiter ▶“ im 💡-Fenster übersprang „Sicher?“ (`tagBeenden(1)`), etwa bei einem Angebot, das heute abläuft. | ✅ behoben: ohne Argument. Dazu „Schließen“ statt „Abbrechen“ und ✕, Escape schließt |
| IJ3 | Mittel: Derby-Szenen kamen nie, weil nur Europapokal-Termine h und a tragen. Pokal-Szenen ohne Live-Spiel fehlten auch: Nach dem Abpfiff kennt `meinSpiel` das Pokalspiel nicht mehr, und K.o. stand nicht im Ergebnis. | ✅ behoben: Der Gegner kommt aus `paarung` oder aus dem Spiel selbst, der Wettbewerb aus `cup`, `supercup`, `eu` und `rel`. Pokal und Supercup gelten als K.o. |
| IJ4 | Niedrig: Die Suche las bei jedem Tastendruck die ganze Tabelle vor (`aria-live` am Ergebnis). | ✅ behoben: eine feste Zeile `#ps_ansage` nur mit der Trefferzahl |
| IJ5 | Niedrig: Nach dem Karriereende lag der Fokus auf „Doch weitermachen“, und oben stand „Weiter ▶ bis morgen“, obwohl der Knopf den Abschluss zeigt. | ✅ behoben: Fokus auf ✕ wie in jedem Fenster, Knopf „Karriere-Abschluss ▶“ |
| IJ6 | Niedrig: Die Zeitung schrieb, der Vorstand wolle das Saisonziel „in den nächsten Tagen“ besprechen. Seit W5g2 geht das Gespräch sofort auf. | ✅ behoben: „gleich nach der Vorstellung“ |
| IJ7 | Niedrig: Nach „Abgemacht!“ ging der Fokus verloren, wenn kein weiteres Fenster aufging. | ✅ behoben: `ereignisFokus()` |

**Usability-Nachtrag (popolupo, gemessen im Browser):**
- **Scrollbalken bei 1280 × 720:** Kader (+2059 px), Training (+256) und Kabine (+37) scrollten als ganze Seite. Ursache war die unsichtbare Auswahl hinter einem Regler (`.wahl-quelle`, absolut gesetzt): Sie ragte aus den scrollenden Spalten heraus. Behoben mit `position:relative` an allen scrollenden Spalten.
- **Fans und Tabelle:** Fans hatte die Überschrift doppelt, das Kopfbild ist bei niedrigem Fenster etwas flacher. Die Tabelle hat bei niedrigem Fenster engere Zeilen und kleine Liga-Knöpfe, alle 18 Vereine passen jetzt.
- **Schmales Fenster (390 px, T41.4):** Kader (+254 px), Kabine (+459) und Statistik (+75) liefen seitlich über. Einspaltige Bildschirme nutzen jetzt `minmax(0,1fr)`, die Kaderliste rollt in ihrem Kasten. Alle 24 Ansichten passen.
- **Fachwörter:** In wörtlicher Rede („…“) setzt das Spiel kein ⓘ mehr, vorher etwa im Fanforum „Ich halt das Transferfenster ⓘ kaum aus“.

## IK. Prüfung der Usability-Änderungen vom 6.12. und der IJ-Korrekturen (6. Dezember 2026 nachmittags, popolupo, Prüf-Agent nur lesend)

Geprüft wurde bb50d5d..7a55675. Es stürzt nichts ab. Ohne Befund blieben:
- die Merkzeiten in `erinnerungenAnsehen`, auch ohne `S.vb`;
- die harten Erinnerungen;
- `ztSchlag` und der Gerüchtefilter der Zeitung;
- die Ansage der Trefferzahl;
- `position:relative` an den Spalten (geprüft gegen jede absolut gesetzte Regel; `.wahl-liste` hängt weiter an `.wahl-feld`).

| Nr. | Fund | Stand |
|---|---|---|
| IK1 | Mittel: Zwischen 981 und 1000 px Breite war die Aufstellung schon einspaltig, aber noch in fester Höhe. Drei Spalten zu je etwa 150 px scrollten einzeln. | ✅ behoben: `.as-schirm` bleibt bei der Grenze 980 px, dort mit `minmax(0,1fr)` |
| IK2 | Mittel: Ein offenes `<details>` meldet schon beim Zeichnen ein `toggle`. Darum blieb jede einmal vorgeschlagene Runde offen, auch in der nächsten Saison. | ✅ behoben: Gemerkt wird nur, was vom Vorschlag abweicht. Der Schlüssel enthält die Saison |
| IK3 | Niedrig: Die 💡-Hinweise galten schon als gesehen, wenn man am Spieltag „Weiter“ drückte und im Vorbericht „Aufstellung ändern“ wählte. | ✅ behoben: Markiert wird erst in `weiterUI`, wenn der Tag wirklich weitergeht |
| IK4 | Niedrig: Das ✕ im 💡-Fenster stand als breiter Balken über der Überschrift. | ✅ behoben: Kopfzeile `.phead` wie in jedem Fenster |
| IK5 | Niedrig: Die schmaleren Knöpfe der Kopfleiste machten die Chips der Statistik größer. | ✅ behoben: nur `.as-kopf>button:not(.tm-chip)` |
| IK6 | Niedrig: Wer das Europapokalfinale ohne Live-Spiel verlor, sah keine Szene zur Niederlage. | ✅ behoben: Rückspiel und Finale tragen `ko` im Ergebnis |

## IL. Prüfung von Welle 5i des Planers und der IK-Korrekturen (6. Dezember 2026 abends, popolupo, Prüf-Agent nur lesend)

Geprüft wurde bb50d5d..eceae04 (Welle 5i) und 7a55675..9b34865. Das zusammengeführte `weiterUI` stimmt: erst `erinnerungen()`, nach `weiter()` dann `ereignisWeiter()`. Es gibt kein neues `Math.random` und keine undefinierten Namen.

| Nr. | Fund | Stand |
|---|---|---|
| IL1 | Hoch: Mit Lernstufen (Standard) ließ sich kein Trikotsponsor mehr wählen. „Verhandeln“ war gesperrt, weil Werbeverträge erst ab Stufe 4 frei sind. Schritt 5 der Tour ging nicht. | ✅ behoben: Die Trikotbrust geht wie früher bei `pickSponsor` immer. Im Browser geprüft: verhandelt, unterschrieben, Meldung an die Tour |
| IL2 | Mittel: Die Laufzeit der Forderung ging nur bis 3 Saisons, der Stadionname läuft 5. Ein Klick verkürzte sie und kostete Geduld. | ✅ behoben: bis `max(3, Laufzeit der Firma)` |
| IL3 | Mittel: Der Sponsorentag hob das Angebot, aber nicht die laufende Verhandlung. Eine alte Forderung lag danach unter dem neuen Angebot. | ✅ behoben |
| IL4 | Mittel: Ein Gegenangebot übernahm immer deine Laufzeit, auch ohne Bewegung beim Geld, und lag dann über der Grenze der Firma. | ✅ behoben |
| IL5 | Mittel: Nach „Weiter“ ging nur das erste dringende Ereignis auf, ein zweites am selben Tag blieb in der Post. | ✅ behoben: `EV_WEITER` bleibt, bis keins mehr neu ist |
| IL6 | Niedrig: Jedes − / + baute das Verhandlungsfenster neu, der Fokus sprang auf ✕, der Satz wurde nicht vorgelesen. Das Ergebnis des Zielgesprächs hatte keinen Fokus auf „Weiter ▶“. | ✅ behoben: Nur der Inhalt wird getauscht, die Knöpfe haben ids. `fensterInhaltSetzen` fokussiert `#ev-ok`. Im Browser geprüft |
| IL7 | Niedrig: Die Siegprämie zählte immer zu 35 %, ein Spitzenverein holte darüber fast das Doppelte der Grenze. | ✅ behoben (vorläufig): Siegquote nach Ansehen, mindestens 35 %. `tests/werbung.js` 28 rechnet mit `vhSiegQuote` |
| IL8 | Niedrig: Reste. „Die Zusage ist eine Schätzung“ ohne Prozente, zwei Aufgaben sagten noch „Kabine“, der Ausflug kostete Geld, ohne den Betrag zu zeigen. | ✅ behoben: Satz weg, „Mannschaft“, Kosten auf dem Bildknopf |

## IM. Prüfung der Änderungen vom 6.12. abends (popolupo, Prüf-Agent nur lesend)

Geprüft wurde 9b34865..0d75fb5. Kein Laufzeitfehler, alle Aufrufe von `vhDarf` und `vhAus` geben die Fläche mit. `EV_WEITER` wird spätestens beim nächsten Zeichnen ohne neues Ereignis oder beim Wechsel der Ansicht zurückgesetzt.

| Nr. | Fund | Stand |
|---|---|---|
| IM1 | Niedrig: Bei 390 px brach „− Betrag +“ in der Verhandlung um, weil `.vh-tab td{white-space:normal}` stärker war als `.vh-ford`. | ✅ behoben, im Browser geprüft: alle drei in einer Zeile |
| IM2 | Niedrig: Im Europapokal stand der Sieger einer Paarung nur fett, das liest ein Screenreader nicht vor. | ✅ behoben: „(weiter)“ für Vorleser |
| IM3 | Niedrig: Runde und Hin- oder Rückspiel standen in „Deine Spiele“ nur im Tooltip. | ✅ behoben: sichtbar neben dem Datum |
| IM4 | Niedrig: Sagte die Firma zweimal denselben Satz, las der Screenreader die zweite Antwort nicht vor. | ✅ behoben: Nach „Verhandeln“ wird der Satz immer neu gesetzt |

## IN. Prüfung der Änderungen vom 9.12. (popolupo, Prüf-Agent nur lesend)

Geprüft wurde 17c1a73..8d78249: das Zusammenführen mit dem Planer 07affa4 (Gesichter in `vhFenster`) und die Usability spät in der Saison.
- Kein Laufzeitfehler.
- In Ordnung: `euMeinAus` (alle K.-o.-Runden samt Play-offs, Finale, Ligaphase erst nach `euLigaFertig`), `elfText` und die CSS-Wahl. `.pk-schirm`, `.lg-tab`, `.as-geg` und `.grid:has(>.ifr-karte)` greifen nur dort, wo sie sollen.

| Nr. | Fund | Stand |
|---|---|---|
| IN1 | Mittel: Nach dem Aus in der Play-off-Runde der Qualifikation hieß es „Dein Verein ist diese Saison nicht im Europapokal“. Die Karte zeigte die Champions League, deine beiden Spiele fehlten. `euMeinAus` kannte das Aus in der Qualifikation nicht. | ✅ behoben: Die Karte bleibt beim Wettbewerb der Qualifikation. Im Browser nachgestellt: „Dein Verein ist in der Conference League ausgeschieden (Play-off-Runde der Qualifikation)“, „Deine Spiele · 2“, keine UEFA-Liste. `euMeinWb` bleibt unverändert, Kaderliste und Nebenziel hängen daran |
| IN2 | Niedrig: Die Gerüchteküche scrollt bei offenem Interview, war mit der Tastatur aber nicht erreichbar (axe: scrollable-region-focusable). | ✅ behoben: dann `tabindex="0" role="region"` wie Spielplan und Nachrichten |
| IN3 | Niedrig: Das Elfmeterschießen stand noch an vier Stellen anders da: Relegation in der Saisonbilanz, Aufstiegsspiele der Regionalliga, Kalender bei der Relegation (ohne „i.E.“), „Letztes Spiel“ (ohne Elfmeterschießen). | ✅ behoben: überall `elfText`, im Kalender „i.E.“ |

## IO. Prüfung der Änderungen vom 9. und 10.12. (popolupo, Prüf-Agent nur lesend)

Geprüft wurden 9710b28, 12e88c7, eae0bf6, das Zusammenführen mit dem Planer 0dc1337 (df52371) und das Live-Fenster mit fester Höhe (581d696). Gemessen mit `jslauf.pl` in Edge headless.
- **Zusammenführen ohne Verlust:**
  - Teamprämie vor ihrer Lizenz gesperrt.
  - Post mit `NW_ART`, ungelesen und Sammelnachricht.
  - Jingles in `szeneAbpfiff` und `szeneAnpfiff`, dazu `szeneSpielArt(m)` aus IJ3.
  - Stubs in `tests/lizenz.js`.
  - Das HTML der Mannschaft-Kopfzeile ist ausgeglichen.
- **In Ordnung:**
  - `euMeinAus` und `europaKarte` mit der Qualifikation.
  - `elfText` in Relegation und Aufstiegsspielen.
  - Die neuen Sätze des Co-Trainers in allen sieben Bereichen.

| Nr. | Fund | Stand |
|---|---|---|
| IO1 | Mittel: Mit fester Höhe schrumpfte nur der Inhalt, bis auf 0 px. Bei 492 × 508 CSS-px (Full HD mit 150 % Windows-Skalierung, halbes Fenster, 130 % Spielgröße) war die Schützenliste im Elfmeterschießen 0 px hoch, Reiter und Meldung wurden gequetscht. Vorher wuchs das Fenster mit, und alles war erreichbar. | ✅ behoben: feste Höhe nur ab 561 × 560 px, darunter wächst das Fenster wie früher. Kopf, Reiter, Meldung und Steuerleiste schrumpfen nie, der Inhalt hat mindestens 180 px. Die Schützen stehen in zwei Spalten. Gemessen: bei 492 × 508 Liste 434/434 px sichtbar, bei 1280 × 720 347/347 px ohne Rollen |
| IO2 | Niedrig: Die Vorstand-Kachel hängte „Danach droht die Entlassung“ an das Platzziel. Sie zeigte „Ultimatum“ schon, wenn das Vertrauen unter der Grenze lag, auch in der Schonfrist ohne Ultimatum. Das Ultimatum betrifft aber das Vertrauen. | ✅ behoben: `ultimatumRest()` wie `ultimatumText`. „Ultimatum“ mit „noch n Ligaspiele, sonst droht die Entlassung“ nur, wenn es läuft. Sonst „sehr unzufrieden“ |

## IP. Prüfung der Änderungen vom 10.12. (popolupo, Prüf-Agent nur lesend)

Geprüft wurden cf5709f, 2b56eaf, 9ebbd64, 2eb617f, 86edd26 und 431c2b3: Aufstellung, Geldfelder mit Regler, „Aktion erforderlich“, Zielgespräch, Satzpunkte nach dem Datum und Prüfung IO. Gemessen mit `jslauf.pl` in Edge headless, für die Namen mit `computedName`.
- **In Ordnung:**
  - Gelb und ⚠ in der Aufstellung kommen nur aus `posFit`.
  - Feld und Regler laufen gleich bei −, +, ↺, Tippen, Ziehen, leerem Feld und neu gezeichnetem Formular. Es gibt ein `input` je Bewegung und ein `change` beim Loslassen.
  - `ultimatumRest` stimmt, in der Schonfrist steht „sehr unzufrieden“.
  - `spanneText` gibt nie „0–1 Tage“ oder „2–2 Wochen“ aus.

| Nr. | Fund | Stand |
|---|---|---|
| IP1 | Mittel: Nach einem Gegenangebot oder im Bieterwettstreit setzte `offer()` die Ablöse ohne Ereignis. Der Regler blieb auf dem alten Wert stehen (Feld 0,83, Regler 0,79). | ✅ behoben: neu `wahlWert(e,v)` in `js/regler.js` setzt den Wert und löst `input` aus. Gemessen: Feld und Regler 0,83 |
| IP2 | Niedrig: Der Regler liegt im `<label>`. Chromium hängte seinen Wert an den Namen des Zahlenfelds an („… Vorschlag wiederherstellen 1.5“), nach IP1 sogar den veralteten. | ✅ behoben: `wahlZahl` gibt dem Feld `aria-label` aus `wahlName`. Gemessen: „Dein Angebot (Mio €)“, der Regler heißt „…: Regler“ |
| IP3 | Niedrig: Ein Klick auf ⓘ im Bonus-Label setzte den Fokus über das Label auf das Feld, der Hinweis verschwand. | ✅ behoben: Das ⓘ steht in `.erkl-halt` mit `preventDefault`. Gemessen: Der Fokus bleibt auf ⓘ, der Hinweis bleibt sichtbar |
| IP4 | Niedrig: Die sichtbaren Enden hatten eine Nachkommastelle, die Spanne zwei: „0,5“ angezeigt, ganz links landete 0,46. | ✅ behoben: Die Enden haben so viele Stellen wie die Spanne. Ablöse, Gehalt und Handgeld runden auf 0,1 |
| IP5 | Niedrig: Ging ein Ereignis von selbst auf, klang der Brief-Ton zugleich mit Gong oder Alarm. | ✅ behoben: kein Brief, wenn nach `weiterUI` ein `.ev-dlg` offen ist. Gemessen: nur „termin“ |
| IP6 | Niedrig: An 8 Stellen stand nach dem Datum noch ein zweiter Punkt (Transferfenster, Vertagt bis, Bieterwettstreit zweimal, Trainingsauftakt zweimal, Erstes Pflichtspiel, Verhandlung abgebrochen). Dazu „… .“ in der Büro-Kachel bei mehr als drei Ausfällen. | ✅ behoben |

## IQ. Prüfung der Änderungen vom 10.12. nachmittags (popolupo, Prüf-Agent nur lesend)

Geprüft wurden 9279d7d (Prüfung IP behoben, Saisonstart ohne Seitenrollen, interne Codes), 366f866 (Textprüfung, 31 Korrekturen) und f2232cf (Planer af36603).
- **In Ordnung:**
  - `nWort` bei 0 und 1.
  - Trainerin mit `S.mgrW`.
  - Kein `${…}` in einfachen Anführungszeichen.
  - Geschützte Leerzeichen.
  - „Vertrag bis Juni“: `v.bis` ist die letzte Saison des Vertrags, `p.ct` passt zu `js/welt.js`.
  - `wahlWert` auch in Node, wo `Event` fehlt.
  - Beim Zusammenführen ging nichts verloren, der Planer hat nur `konzepte/comfy` geändert.

| Nr. | Fund | Stand |
|---|---|---|
| IQ1 | Niedrig: Mit `row between` rutschte ein gefaltetes ⓘ (Wahlempfehlung) in die Mitte zwischen „Saisonziel“ und „Zurücktreten …“. | ✅ behoben: `justify-content:flex-start`, der Knopf mit `margin-left:auto`. Gemessen: ⓘ direkt hinter der Überschrift |
| IQ2 | Niedrig: Mit offenen Angeboten für die Brust war die Spalte „Kampagnen“ 314 px breit, die Tabelle brauchte 325 px: waagrechter Balken, „Starten“ abgeschnitten. | ✅ behoben: Die Zellen dürfen umbrechen, die Knöpfe sind kleiner. Gemessen: 318/318 px |
| IQ3 | Niedrig: Das feste `aria-label` aus `wahlName` lautete „EintrittspreisØ pro Platz“, weil `<small>` ohne Leerzeichen folgt. | ✅ behoben: `wahlName` setzt vor jedes `small` ein Leerzeichen |
| IQ4 | Niedrig: `tests/medizin.js` K10d prüfte „${b.n} Verletzungen, …“ wörtlich, bei genau einer Verletzung wäre der Test rot. | ✅ angepasst: Einzahl bei 1 wie `nWort` |
| IQ5 | Niedrig, älter: noch zwei „..“ nach einem Datum (Auslosung DFB-Pokal, „Gespielt am“ im Pokal). | ✅ behoben: Ein Punkt steht nur noch hinter der Klammer |
| IQ6 | Niedrig, älter: Fan-Satz „Wieder nur leere Worte vom Trainer“ auch bei einer Trainerin. | ✅ behoben: „Wieder nur leere Worte.“ |

## IR. Prüfung der Fenster bei 1280×720 (popolupo, Prüf-Agent nur lesend)

Geprüft wurden cc0c6db (Spielerkarte in Spalten), 121560e (Einstellungen), 20e160f (Werbeangebote, Fokus „Später“), d1a9d22 (Gesprächsthemen), 1b69d0e (Saisonbilanz) und 526e1c3 (Pokal-Auslosung).
- **In Ordnung:**
  - Kader- und Transferkarte bleiben ohne Spalten.
  - Unter 1200 px und bei 115/130 % gilt das alte Layout.
  - Die Tab-Folge bleibt in DOM-Reihenfolge.
  - `verleihenUI` findet die Felder auch im zugeklappten `details`.
  - Kein Test ist betroffen.

| Nr. | Fund | Stand |
|---|---|---|
| IR1 | Mittel: In der 3. Spalte der Spielerkarte ragten Ausklapplisten (Leihverein, Heimlich treffen, Scouting) bis zu 125 px aus dem Fenster: Querrollen, rechte Möglichkeiten abgeschnitten. | ✅ behoben: `listeEinpassen` (js/regler.js) setzt die Liste rechtsbündig ans Feld, wenn sie rechts hinausragt. Gemessen: 667–1187 px bei Fensterrand 1225, keine Querrolle |
| IR2 | Mittel: Die aufgeklappte Lernstufen-Tabelle in den Einstellungen war in der schmalen Spalte 342 px breit, 28 von 29 Knöpfen nur mit Querrollen erreichbar. | ✅ behoben: Aufgeklappt läuft die Karte über alle drei Spalten. Gemessen: 1129 px, 0 von 29 Knöpfen außerhalb |
| IR3 | Niedrig: Vereinsnamen in der Statistik der Spielerkarte gekürzt, ohne den vollen Namen. | ✅ behoben: Die Zelle hat den vollen Namen als `title` |
| IR4 | Niedrig, älter: Ein Klick auf Urlaub oder Trainingsauftakt in der Saisonbilanz zeichnete das Fenster neu: Es sprang nach oben, der Fokus ging verloren. | ✅ behoben: `bilanzNeu` behält die Rollposition und den Fokus auf dem gedrückten Knopf |

## IS. Prüfung der Abend-Änderungen (popolupo, Prüf-Agent nur lesend)

Geprüft wurden 63bda18 (Kopf einzeilig), 2c5fb68 (Werbeangebote in Spalten), 23ad833 (Rückfragen nach R1) und e9acb86 (Prüfung IR).
- **In Ordnung:**
  - Kopf bei 1366×768, 1920×1080 und 115 %.
  - Werbeangebote mit 2 und 3 Flächen (4 kommen nicht vor), die Tab-Folge in Lesereihenfolge.
  - `bilanzNeu` löst kein zweites Konfetti, keine zweite Szene und keinen zweiten Ton aus.
  - Kein Test hängt an „Abbrechen“, an der alten Reihenfolge oder an „Weiter“ ohne Pfeil.

| Nr. | Fund | Stand |
|---|---|---|
| IS1 | Hoch: `listeEinpassen` setzte eine Liste rechtsbündig, ohne zu prüfen, ob sie dann links hinausragt. Auf Seiten nahm es das Dokument als Rahmen statt der rollenden Spalte. Training: 27 von 38 Testspiel-Tagen nicht mehr klickbar. | ✅ behoben: Als Rahmen gilt der nächste Vorfahr, der abschneidet oder rollt, mit seinem Innenbereich ohne Bildlaufleiste. Die Liste wird höchstens so breit wie der Rahmen (`border-box`) und so weit verschoben, dass sie links und rechts drin bleibt. Gemessen: alle 30 Listen in Fenstern und auf Seiten im Rahmen, bei 1256 und bei 529 px. Auch die älteren Fälle Spielplan (`daysel`, 280 px hinaus) und Kabine (`kapsel`, 216 px) sind behoben |
| IS2 | Mittel: Bei 130 % (966 px) wurde der Vereinsblock schmaler als „Mönchengladbach“, und der Kopf wurde höher. | ✅ behoben: Die Regel gilt erst ab 1001 px und nie schmaler als das längste Wort. Bei 966 px ist der Kopf wieder wie vorher, bei 1280 px bleibt er einzeilig |
| IS3 | Mittel: Urlaub oder Auftakt auf der Training-Seite öffneten die geschlossene Saisonbilanz wieder, und die Seite zeigte den alten Wert. | ✅ behoben: `bilanzNeu` nur bei offener Bilanz, sonst `render`. Gemessen: Die Bilanz bleibt zu, die Seite zeigt „3 Wochen“ |
| IS4 | Niedrig: Das Aufklappen der Lernstufen-Tabelle ordnete die ganzen Einstellungen um. | ✅ behoben: Die Tabelle ist eine eigene letzte Karte über alle Spalten. Gemessen: kein Sprung, die Spalten bleiben, 1129/1129 px |
| IS5 | Klein: Ein `style` am `h4` überstimmte `.wb-raster h4`. | ✅ entfernt |

Dazu aus den Hinweisen: Die Rückfrage „Trotzdem weiter“ (js/fenster.js:180) hat jetzt auch „Doch nicht“. „Weiter in die Sommerpause“ bleibt ohne ▶, weil `tests/ui-zwei-saisons.js:178` den Text mit `text-is` sucht.

## IT. Prüfung der Änderungen bis 5c6c6aa (popolupo, Prüf-Agent nur lesend)

Geprüft wurden 35fece5 (Menü in Spalten), ba970f1 (Stabmarkt nach Rollen, Rollen-Tabelle, Karriere-Abschluss), 72cdf6c (Vorbericht nach R1), 36ad4e0 (Vorstand in zwei Spalten), c39ba5d (Prüfung IS) und 5c6c6aa (Medizin). Gemessen in Edge headless bei 1280×720, 1000 px und 966×554 (130 %).
- **In Ordnung:**
  - `stabMarkt` mit 0 bis 12 Freien, bei gesperrtem Stab und vollen Rollen.
  - `listeEinpassen` bei 43 Listen in Fenstern, Spalten und Seiten, auch beim zweiten Öffnen.
  - Die Einstellungen mit der Lernstufen-Tabelle als letzter Karte.
  - Vorbericht, „Doch nicht“, `bilanzOffen()`.
  - Kein Test hängt an `.grid` oder `.card` der Vorstand-Seite.

| Nr. | Fund | Stand |
|---|---|---|
| IT1 | Mittel: Vorstand und Medizin verloren bei jedem `render()` die Rollposition ihrer Spalten. `SPALTEN` kannte die neuen Bereiche nicht. | ✅ behoben: `SPALTEN` umfasst jetzt auch Vorstand, Medizin, Fans, Medien, Post, Pokal, Transferliste und Akte. Die Stellen werden nach Klasse und Platz unter Gleichen zugeordnet statt nach der Reihenfolge aller Bereiche. Gemessen in 11 Ansichten mit rollenden Bereichen: alle Stellen bleiben. |
| IT2 | Mittel: Am Saisonstart war die rechte Vorstand-Spalte bei 53 Vereinen leer (keine Beziehungen), links rollte das Saisonziel weg (bis 454 px). | ✅ behoben: Die Karten werden nach Inhalt verteilt. Links stehen Zielgespräch und Zwischenbilanz, rechts Saisonziel und Beziehungen. Ohne die ersten beiden steht das Saisonziel links, ohne rechte Karten gibt es eine Spalte. Gemessen bei FCB, B04, RWE und KSV am Saisonstart und spät: Die Seite rollt nie, höchstens die rechte Spalte bei FCB (99 px). |
| IT3 | Niedrig: Das Menü rollte ab der 3. Saison, weil „Deine Karriere“ unter die hohe Karte „Spielstand sichern“ rutschte. | ✅ behoben: „Spielstand sichern“ läuft über zwei Zeilen, die Karriere-Liste hat eine Höchsthöhe und rollt für sich. In der App rollt es bei 0 bis 8 Saisons nicht mehr (1280×720 und 1920×1080). |
| IT4 | Niedrig: Die Schwelle in `stabMarkt` (12) war zu hoch, die Tabelle mit 11 oder 12 Freien rollte. | ✅ behoben: Die Gruppen kommen ab 11 Freien. Gemessen: 10 Freie als Tabelle 650 px, 11 und 12 als Gruppen 349 px. |
| IT5 | Niedrig: Nach „◀ Alle Rollen“ stand der Fokus auf ✕. | ✅ behoben: Der Fokus geht zurück auf „alle N ›“ der Rolle, aus der man kam. |
| IT6 | Niedrig: Bei 130 % lag „Weitermachen“ im Karriere-Abschluss mit dem Fokus außerhalb des Bildes. | ✅ behoben: Liegt der Knopf außerhalb, rollt das Fenster, bis er in der Mitte steht. Gemessen bei 966×554: y 468 bis 506 statt 553 bis 591. |

Ohne Rückschritt, offen gelassen: Wird das Fenster bei offener Ausklappliste kleiner, behält die Liste ihre Lage bis zum nächsten Öffnen. Das war vor IS1 genauso.

## IU. Prüfung der Änderungen bis ebe203a (popolupo, Prüf-Agent nur lesend)

Geprüft wurden die Commits 5c6c6aa..ebe203a: eine Werbefläche, R1-Pfeile, Fans und Medien, `--kopf-h`, Pressekonferenz, Escape wie ✕ und die Behebung von IT.
- **In Ordnung:**
  - `--kopf-h` beim Wechsel der Ansichten, bei Größenänderung und mit 💡.
  - Escape: alle ✕ ohne Nebenwirkung und nirgends doppelt; Live-Spiel, Konferenz und `zgGruss` wie vorher.
  - Der Vorstand in allen Phasen, mit und ohne Lernstufen.
  - Die Pressekonferenz mit 3 und 4 Antworten.
  - Die Tests: Nur `ui-zwei-saisons.js:178` hing an den Texten und ist angepasst.

| Nr. | Fund | Stand |
|---|---|---|
| IU1 | Mittel: Beim Wechsel des Spielers im Transfermarkt behielt die Akte die Rollstelle des vorigen. Der Name stand außerhalb des Bildes, der Fokus darauf. | ✅ behoben: Jeder Rollbereich trägt `data-roll` mit einem Schlüssel für seinen Inhalt (Akte: Spieler-id), `rollStellen` übernimmt die Stelle nur bei gleichem Schlüssel. Dazu setzt `trWahl` die Akte selbst auf 0. Gemessen: A bleibt beim Neuzeichnen bei 88, B beginnt bei 0. |
| IU2 | Mittel: Nach Filter, Sortierung oder Wechsel zwischen Karten und Liste blieb die Transferliste an der alten Stelle, der erste Treffer war nicht zu sehen. | ✅ behoben: Liste und Karten tragen Filter und Sortierung als `data-roll`. Die Kaderliste trägt die Sortierung, die Kaderkarte den gewählten Spieler. Gemessen: Nach „1. Liga“ steht die Liste bei 0. Neuzeichnen ohne Änderung behält die Stelle in allen 11 Ansichten. |
| IU3 | Mittel (älter): Unter etwa 1200 px Breite oder bei 115 % wurde der Ansichtskopf zweizeilig (87 statt 43 px), dann rollten fast alle Unterseiten (Pokal bis 198 px). | ✅ behoben in drei Schritten. (1) Der Ansichtskopf bleibt ab 901 px einzeilig, die Schnellwahl-Knöpfe werden bei Bedarf schmaler (mindestens 22 px). (2) `kopfHoeheMerken` läuft am Ende von `render`, rechnet die Mehrhöhe des Ansichtskopfs ein und gleicht einen verbleibenden Überstand aus; die Mindesthöhen der Seiten sind 400 bzw. 410 statt 470 bzw. 480 px. (3) Pokal-Kacheln in einer Reihe und Medien in drei Spalten ab 1001 px, Wappen neben dem Text im Stab bis 1200 px. Gemessen am Tag 250 (FCB): alle 22 Ansichten ohne Rollen bei 1026×720, 1099×748, 1126×720, 1256×720 und 1920×1080. |

## IV. Prüfung der Änderungen ebe203a..afe6f37 (popolupo, Prüf-Agent nur lesend)

Geprüft wurden Fokus zurück, Tab-Falle, Kontrast, Talentsterne, Lizenzkarte mit `evSpaeterEigen`, `data-roll`, der einzeilige Ansichtskopf und `kopfHoeheMerken`.
- **In Ordnung:**
  - Tab-Falle in Live-Fenster, Einstellungen (73 Elemente) und Lizenz; ein leeres Fenster hält den Fokus.
  - Fokus zurück bei Menü, Kaderkarte, Transfer, Suche, Konferenz und Abpfiff; die Rollstände bleiben.
  - `data-roll` bei Kauf, Merken und Gespräch.
  - Die Schnellwahl bei 901 bis 1001 px.
  - Die Lizenzkarte in allen Stufen, mit genau einem `#ev-spaeter`.
  - Die Tests: ui-lernstufen und vor-tag-ende.

| Nr. | Fund | Stand |
|---|---|---|
| IV1 | Niedrig: Das ⓘ der Lizenzbereiche las „Bisher der Co-Trainer wählt …“. | ✅ behoben: „Spielstil: Der Co-Trainer wählt den Stil gegen jeden Gegner neu. Das bleibt so, bis du eingreifst.“ |
| IV2 | Niedrig: Der Satz, was die ⓘ bedeuten, wurde selbst in ein ⓘ gefaltet und war nirgends sichtbar. | ✅ behoben: ein Satz mit `data-bleibt` („Was mit ⓘ markiert ist, übernimmt der Trainerstab, bis du selbst eingreifst.“). Gemessen: sichtbar. |
| IV3 | Niedrig: Talentsterne ohne Namen für Bildschirmleser in den Karten von Jugend und Zweiter sowie in der Scoutstärke. | ✅ behoben: überall `sterneHtml(p)`. |
| IV4 | Niedrig: Tab führte aus einer Szene (Vollbild) unsichtbar ins Fenster darunter. | ✅ behoben: Der Tasten-Fänger der Szenen hält Tab auf dem Knopf der Szene. |
| IV5 | Niedrig: Bei `closeOv();ov(…)` ging der Ursprung verloren, zum Beispiel Suche → Spielerkarte → Esc landete auf body. | ✅ behoben: `OV_ALT` hält den Ursprung bis zum Microtask. Gemessen: Esc führt zurück auf den Suchknopf. |
| IV6 | Niedrig: Brachte der Ausgleich in `kopfHoeheMerken` nichts, kostete jedes `render` zwei Layouts mehr (Kader 45 → 68 ms). | ✅ behoben: Ein Fehlschlag wird je Ansicht, Größe und Überstand gemerkt. Gemessen: gleiche Zeit mit und ohne. Dazu passen bei 1280×720 mit 115 % (innen 1113×630) jetzt 21 von 22 Ansichten: Mindesthöhen 340/350, kompakter Stab, Tabelle und Pokal unter 680 px Höhe. Die Kabine rollt nur bei offenem Ereignisfenster um 3 px. |

## IW. Prüfung der Änderungen afe6f37..bae90ee (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- breite Fenster ab 1001 px;
- die Kopfzeile von 1001 bis 1199 px;
- die Mindesthöhen 340/350;
- die Regeln für niedrige Fenster;
- die Behebung von IV (`OV_ALT`, Tab in Szenen, Merker in `kopfHoeheMerken`, Lizenz-ⓘ, Sterne).

In Ordnung:
- Spielerkarte, Einstellungen, Werbung, Saisonbilanz und Tab-Folge.
- 1920×1080 und 1256×720 unverändert. Nur das Büro wird bei hohem Kopf kleiner, statt zu rollen; das ist gewollt.
- `main .grid.wide` trifft nur Tabelle und Kalender.
- `OV_ALT` behält keinen falschen Ursprung.
- Der Merker hat in etwa 700 `render` nie einen nötigen Ausgleich verhindert.
- Die Tests hängen nicht an den Änderungen.

| Nr. | Fund | Stand |
|---|---|---|
| IW1 | Mittel: Vereinslose Mitarbeiter ab 1001 px in drei Spalten, die Tabellen ragten bis 82 px in die Nachbarspalte. | ✅ behoben: Namen brechen um, Zellen und Knöpfe enger. Kein Überstand mehr von 1001 bis 1240 px. Das Fenster ist dafür unter 1200 px höher und rollt dort. |
| IW2 | Niedrig bis mittel: Tab während einer Szene über einem Fenster (Saisonbilanz, Live-Abpfiff) setzte den Fokus danach hinter das Fenster oder auf body. | ✅ behoben: Der Tab-Zweig merkt sich das Element unter der Szene als `SZ_FOKUS`. Gemessen: Der Fokus kehrt ins Fenster bzw. auf `#lv-weiter` zurück. |
| IW3 | Niedrig: „Nächste Lizenz: …“ wurde in das ⓘ der letzten Bereichsgruppe gefaltet und schob „Hingehen“ aus dem Kasten. | ✅ behoben: `data-bleibt`. |
| IW4 | Niedrig: „übernimmt der Trainerstab“ stimmte nicht, die Hälfte der ⓘ nennt den Verein. | ✅ behoben: „Was mit ⓘ markiert ist, läuft bisher ohne dich, bis du selbst eingreifst. Das ⓘ sagt, wer es erledigt.“ |
| IW5 | Niedrig: Mit Hinweisknopf und langem Weiter-Untertext wurde der Kopf bei 1026 px zweizeilig (42 von 120 Kombinationen). | ✅ behoben: 💡 steht als erster in der Ecke (Tab-Folge gleich), im 3×2-Raster unten links. Der Post-Zähler bleibt oben frei. Der Untertext des Weiter-Knopfs bricht bis 1199 px um. Jetzt 4 von 120 (Karriereende mit 719 Mio €). |
| IW6 | Niedrig: Pokal-Auslosung und Statistik rollten knapp über 1000 px um 2 bis 11 px quer. | ✅ behoben: engere Zellen bis 1100 bzw. 1040 px. |
| IW7 | Niedrig: Stab bei 1113×630 rollte mit „Borussia Mönchengladbach“ um 9 px. | ✅ behoben: In niedrigen Fenstern sind Name und Wappen in der Mitte kleiner. Gemessen: FCB, BMG, FCK und SCF ohne Rollen. |

## IX. Prüfung der Änderungen bae90ee..ab1481b (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- Tastatur in Tabellenzeilen (`zeilenFokussierbar`);
- die Fokussuche über `onclick` in `render`;
- `dialogBenennen`, `document.title`, `prefers-reduced-motion`, `forced-colors`;
- der Toast;
- 💡 in der Kopf-Ecke;
- das Lizenz-Fenster;
- die Behebung von IW.

In Ordnung:
- Zeilen in Medizin und 2. Mannschaft.
- Enter öffnet ein Fenster, der Fokus kehrt zurück.
- Eingabefelder in Zeilen, Tab-Fänger, HR5.
- Kein Code wartet auf Animationsenden.
- Der Toast hatte keine Klicks.
- `desktop/main.js` hält den Fenstertitel nicht fest.
- Die Tab-Folge im Kopf ist bei 1099, 1256 und 1920 px richtig.
- Keine Tests hängen an den Änderungen.

| Nr. | Fund | Stand |
|---|---|---|
| IX1 | Mittel: Transferliste mit doppelten Tab-Halten. Die Zeile und der Namensknopf (`event.stopPropagation();trWahl(id)`) haben dieselbe Aktion, der Textvergleich erkannte das nicht. 162 Halte für 80 Spieler. | ✅ behoben: Ein führendes `event.stopPropagation();` wird vor dem Vergleich abgeschnitten. 82 Halte, kein Zeilen-Halt mehr. |
| IX2 | Klein bis mittel: Das Live-Fenster blieb ohne Namen, weil der Titel erst nach `ov()` gesetzt wird. | ✅ behoben: `dialogBenennen()` nach dem Titel. |
| IX3 | Klein: Nach „Neues Spiel beginnen“ blieb der Fenstertitel der letzten Ansicht stehen. | ✅ behoben: Der Startbildschirm setzt „Flutlicht Manager“. |
| IX4 | Mittel: Kaderliste mit der Tastatur. Jede Wahl schob den Fokus auf die Karte, 19× Umschalt+Tab bis zur nächsten Zeile. | ✅ behoben: `perTaste()` erkennt den Tastatur-Klick (`detail` 0) aus einer Zeile, der Fokus bleibt dann in der Liste. Ein Mausklick führt wie bisher auf die Karte, Test ui-zugang.js:59 unverändert. |
| IX5 | Klein: Bei gleicher Aktion zweimal auf der Seite sprang der Fokus auf das erste Element. | ✅ behoben: `aktionsNr`/`aktionsListe` merken den Platz, in `render` und in `fokusZurueck`. Gemessen: Statistik Zeile 2 von 2. |
| IX6 | Klein: Nebenquest-Karten im breiten Lizenz-Fenster. Der Fortschrittsbalken war 0 px breit (schon vorher) und rutschte unter das Bild. Mit 2 Nebenquests rollte das Fenster 2 px. | ✅ behoben: Bild über 4 Zeilen, Balken volle Breite (477 px), Karten 97 statt 119 px. Mit 2 Nebenquests kein Rollen. Offen: 3 Nebenquests zugleich in Stufe 2 rollen 69 px (selten). |
| IX7 | Klein: Nach dem letzten Ereignis lag der Fokus auf der unsichtbaren Büro-Überschrift. | ✅ behoben: `main h1:not(.sr)`, der Fokus liegt wieder auf „Tabelle · 1. Liga“. |
| IX8 | Klein: „Karriere-Abschluss ▶“ brach bei 1001–1199 px zweizeilig um. | ✅ behoben: Die Hauptzeile bricht nicht mehr, nur der Untertext ist auf 166 px begrenzt. Bei 1026 px sind 6 von 120 Extremfällen zweizeilig (Karriereende, 719 Mio €, langer Vereinsname); vorher 4, dafür war der Knopf in jedem Karriereende zweizeilig. |

**Dazu (popolupo, 10.12. Nachmittag):**
- **Größenwahl in den Einstellungen:** Sie warnt jetzt, welche Stufe (115 %, 130 %) in diesem Fenster nicht mehr auf eine Seite passt.
  - Das gilt nur in der Windows-App.
  - Grenzen in `REGELN.darstellung.groesse.passt`: 1001 × 625 px. Darunter gilt die einspaltige Anordnung, oder Tabelle und Büro rollen (sie brauchen etwa 621 px).
- **Sehr niedrige Fenster (bis 650 px Höhe):**
  - Mindesthöhe der Bildschirme 300 statt 340 px. Die Kabine rollte sonst mit zweizeiligem Kopf.
  - Tabelle und Stab sind etwas enger.
  - Fenster: Rahmen schmaler, Ereignisse oben, Pokal-Auslosung und Lizenzkarten enger.
    - Tabellen in Fenstern sind enger.
    - Das Lizenz-Fenster passt in Stufe 1 bis 4.
    - Bei 1113×626 rollen innen nur noch Werbung (+22), die Einstellungen und 3 Nebenquests zugleich in Stufe 2.
    - Diese Fenster rollen nur innen, die Seite nicht.

## IY. Prüfung der Änderungen ab1481b..edfe2cb (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- Pokal-Auslosung;
- „wer was macht“ in Spalten;
- die Behebung von IX;
- der Größenhinweis;
- die Regeln bis 650 px Höhe.

In Ordnung:
- `perTaste` auf allen gefragten Wegen: Enter, Leertaste, Namensknopf, Maus, Tests mit `pg.click`.
- `aktionsNr` kostet 0,02 bis 0,06 ms.
- Die Regeln bis 650 px treffen nur Tabelle, Kalender und Stab.
- `.lz-grs` trennt keine Überschrift von ihrer Tabelle, nirgends Querrollen.
- Nebenquests unter 1001 px sind unverändert.
- Die Kopfhöhe mit echten Weiter-Texten ist gleich.

| Nr. | Fund | Stand |
|---|---|---|
| IY1 | Mittel: Der Größenhinweis wurde direkt nach dem Klick gerechnet, mit der neuen Stufe, aber der alten Fensterbreite. Danach war er falsch oder fehlte, bis man die Einstellungen neu öffnete. Strg+Plus aus dem Electron-Menü änderte den Zoom an der Stufe vorbei. | ✅ behoben: Der Hinweis hat ein festes Element `#gr-hinweis`. Nach einem Stufenwechsel wartet er auf den `resize` des Zoomwechsels (Notfall nach 800 ms) und wird dann neu gerechnet, ebenso bei jeder Fenstergröße. Der Faktor kommt aus `flutlichtApp.zoomJetzt()` (`webFrame.getZoomFactor`, neu in desktop/preload.js). |
| IY2 | Niedrig: `perTaste` prüfte nicht, ob der Klick die fokussierte Zeile traf. Bei Klick per Sprachzugriff auf Zeile B mit Fokus auf A sprang der Fokus zurück auf A. | ✅ behoben: Nur wenn das Ziel des Klicks in derselben Zeile liegt wie der Fokus. Gemessen: Der Fokus geht dann auf die Karte. |

**Randnotiz des Prüfers:** Die Ansicht Medien mit offener Interview-Karte rollt bei 1113×626 um 97 px und bei 1026×720 um 31 px. Siehe Nachtrag darunter.

**Nachtrag (popolupo):** Medien mit Interview-Karte.
- Alle Karten darunter (Pressekarte, Zeitung, Gerüchte) sind jetzt gleich hoch begrenzt und rollen in sich.
- Gemessen bei 1026×720, 1113×626 und 1256×720: Die Seite rollt nicht mehr (vorher +31 und +97 px).

**Nachtrag (popolupo):** Werbeangebote bei 1113×626.
- Bis 650 px Höhe ist das Bild im Kopf der Ereignisfenster (`.ovb .ag-kopf>.ag-bild`) 58 statt 84 px groß.
- Die Werbung rollte vorher um 22 px, jetzt passt sie. Alle Ereignisse einer Saison neu gemessen: keines rollt bei 1113×626.

**Nachtrag (popolupo):** Lizenz-Fenster (Hauptquest) bei 1280×720 mit 100, 115 und 125 %.
- Vorher rollte es bei 1026×720 in Stufe 2 schon ohne Nebenquests (+40), mit zwei Nebenquests in Stufe 1 (+31), mit drei in Stufe 2 um 142 px. Bei 1256×720 mit drei um 69 px.
- **Belohnung:** eine Liste (`ul.qs-lohn`) im Fließtext neben der Überschrift statt bis zu 22 Chips (8 Zeilen bei 1026 px). Die Namen sind gelb unterlegt, die Trennpunkte stehen am Zeilenende, ab 641 px bricht kein Name in sich um. Der Bildschirmleser hört eine Liste.
- **Fußzeile `.lz-unten`:** Knöpfe, Hinweis zum Abschalten (kleiner, darf zweizeilig werden) und Verlauf in einer Zeile. Die Klasse `.lz-fuss` gab es schon für die Lizenzkarte im Büro.
- **Schritte ab 1001 px:** Symbol 26 statt 30 px, Text 14 px. „Einzelgespräch geführt oder Transferangebot abgegeben“ braucht drei statt vier Zeilen.
- Gemessen bei 1026×720, 1113×626, 1256×720, 1366×698 und 1920×1080, Stufe 1 bis 3, ohne und mit Nebenquests: Nichts rollt. Bei 985×554 (130 %) rollt es, dort warnt die Größeneinstellung.

## IZ. Prüfung der Änderungen edfe2cb..9621916 (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- die Regeln für Fenster bis 650 px Höhe (3739ba6, 26cdcff, c3db532);
- die Behebung von IY (Größenhinweis, `perTaste`, `zoomJetzt`);
- Medien mit Interview-Karte (9621916).

Gemessen auf einer Kopie von 9621916, jedes Fenster einmal mit und einmal ohne die neuen Regeln (Zustand edfe2cb).

In Ordnung:
- Bei 1113×626 und 1188×613 rollt kein Fenster neu oder mehr, alle Werte gleich oder kleiner. Neu ohne Rollen sind zum Beispiel Karten (vorher +41), Pokal-Auslosung (+61) und Lizenz Stufe 2 und 3 (+83, +41).
- Kein Querrollen, nichts neu abgeschnitten. Mit `.ovb table{line-height:1.2}` ist keine Tabellenzeile höher geworden.
- Spezifität und Reihenfolge stimmen, `.card.qs` gibt es nur im Lizenz-Fenster.
- Medien: Über alle 35 Gegner, 3 Ausgänge und 6 Textvarianten rollt die Seite bei 1113×626, 1026×720 und 1256×720 nicht. Der Selektor trifft nur die Medien-Ansicht, die Karten sind per Tastatur erreichbar, der Rollstand bleibt.
- Größenhinweis: Stufenwechsel, zwei schnelle Klicks, Strg+Plus bei offenen Einstellungen und Schließen vor 800 ms gehen. Ohne `flutlichtApp` bleibt er leer, es gibt nie zwei `#gr-hinweis`, und der resize-Listener ist nur einmal angemeldet.
- `perTaste`: Fokus und Klick auf derselben Zeile ergeben true, auf einer anderen Zeile oder per Maus false.

| Nr. | Fund | Stand |
|---|---|---|
| IZ1 | Niedrig: Nach Strg+Plus (echter Zoom 1,25, Stufe 100 gespeichert) und Klick auf dieselbe Stufe 100 wartete der Hinweis nicht. Er rechnete sofort mit Zoom 1,0 und der alten Fensterbreite und war bis zum resize leer statt „Mit 130 % …“. | ✅ behoben: `groesseSetzen` wartet, wenn sich der echte Zoom ändert (`zoomEcht()`, neu in js/fenster.js), nicht wenn sich die gespeicherte Stufe ändert. |
| IZ2 | Niedrig: Umgekehrt, Stufe 115 gespeichert und mit Strg+0 auf Zoom 1,0: Ein Klick auf 100 wartete auf einen resize, der nie kam. Der Hinweis blieb 800 ms leer. | ✅ behoben wie IZ1. Gemessen mit dem Skript des Prüfers: Klick auf die schon echte Stufe zeigt den Hinweis sofort, nach Strg+Plus wartet er auf den resize und stimmt dann. |

**Randnotiz des Prüfers:** `min-height:200px` streckt die kurze Ersatzkarte „Gerüchte“ in den Medien auf 200 px. Das ist nur Leerraum, nichts rollt.

**Nachtrag (popolupo):** Saisonbilanz bei 1280×720 mit 115 und 125 %.
- Am Saisonende rollte sie bei 1026×720 um 191 px, bei 1113×626 um 40 px, bei 1366×698 um 2 px.
- Ab 1001 px stehen alle Kennzahlen in einer Zeile (`minmax(100px,1fr)`), und die Ergebnisabsätze haben 14 px.
- Die Karte Sommerpause (`sommerKarte`, auch im Training) hat Urlaub und Trainingsauftakt in `.so-wahl` nebeneinander, wenn Platz ist. Die Erklärung zum Auftakt steht vor den Knöpfen und wandert wie vorher ins ⓘ.
- Gemessen bei 1026×720, 1113×626, 1256×720 und 1366×698, mit und ohne Lernstufen: Nichts rollt.
- **Bewusst weiter rollbar:** die Spielerkarte (bei 1256×720 eigen +473, fremd +534) und die Einstellungen, siehe Entwicklungsprotokoll („Bewusst gelassen“).

**Nachtrag (popolupo):** Werbeangebote bei 1026×720 (125 %).
- Sie rollten um 207 px: `.wb-raster{columns:2 480px}` braucht 982 px, bei 1026 px ist der Inhalt 905 px breit, also nur eine Spalte.
- Jetzt `columns:2 420px`. Zwischen 1001 und 1199 px haben die Tabellen 13,5 px Schrift, 11 px Kopf und Zellen mit 4 px Abstand.
- Das kleine Bild im Ereigniskopf (58 px) gilt jetzt bis 760 px Fensterhöhe, also auch bei 1280×720 mit 100 und 125 %.
- Alle Ereignisse einer Saison bei 1026×720, 1113×626, 1256×720 und 1366×698 gemessen: keines rollt, nichts rollt quer.

**Nachtrag (popolupo):** „Wer was macht ›“ aus dem Lizenz-Fenster.
- Vorher schloss der Knopf die Lizenz und öffnete die ganzen Einstellungen mit aufgeklappter Tabelle ganz unten (bei 1256×720 3324 px hoch).
- Jetzt öffnet `lizenzWerWas(fokus)` ein eigenes Fenster `#lz-werwas`: Überschrift, die Tabelle (ihr `summary` ist dort ausgeblendet), ab 1001 px bis drei Spalten (`columns:3 300px`), links „‹ Zurück zur Lizenz“. Bei 1256×720 ist es 1280 px hoch und rollt weiter, die Tabelle hat rund 60 Zeilen.
- `lizenzAuto` und `lizenzAllesSelbst` zeichnen dieses Fenster neu, wenn es offen ist, und setzen den Fokus auf den Schalter. In den Einstellungen bleibt alles wie bisher (zwei Spalten).

**Nachtrag (popolupo):** Kalender bei 1113×626.
- Monate mit sechs Wochenzeilen rollten um 49 px (zweite Saison, Januar 2028).
- In der Regel bis 650 px Höhe: `main .kt` mindestens 48 px, Abstand 3 px, Zeilenhöhe 1.2.
- 25 Monate (`KMON` −12 bis 12) bei 1026×720, 1113×626, 1256×720 und 1366×698 gemessen, auch mit Lernstufen: Nichts rollt.

**Nachtrag (popolupo):** Tabelle bei 1113×626, spät in der Saison.
- Die 3. Liga (20 Vereine, Legende in zwei Zeilen) rollte um 47 px, die 2. Liga um 12 px.
- Die Zeilenhöhe kam vom Wappen (16 px, `vertical-align:-3px`). Bis 650 px Höhe: `main .lg-tab .wp` 12×14 px, Legende 12 px mit kleinerem ⓘ, h2 der Kopfzeile ohne unteren Rand.
- Versucht und verworfen: die Legende als eigene Karte unter den Torjägern. Dann war die rechte Spalte zu hoch, auch die 1. Liga rollte.
- RWE, KSC und FCB an Tag 120 und 250 gemessen: alle 22 Ansichten passen.

## JA. Prüfung der Änderungen 9621916..546f8cd (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- das kleine Ereignisbild;
- Werbeangebote, Lizenz-Fenster, Saisonbilanz und Sommerkarte;
- das neue Fenster „Wer was macht“;
- `zoomEcht`.

Gemessen auf einer Kopie von 546f8cd gegen 9621916, bei 1026×720, 1113×626, 1256×720 und 1366×698, dazu bei 600 und 492 px Breite.

In Ordnung:
- Das Lizenz-Fenster rollt in Stufe 1 bis 5, ohne und mit drei Nebenquests, auch bei „Lernstufen aus“ und „Alle geschafft“, nirgends mehr (vorher bis +142 px). Schmal ist es kürzer als vorher.
- Die Belohnung bleibt für den Bildschirmleser eine Liste. Der Kontrast auf der gelben Unterlegung ist etwa 8,2 : 1.
- Die Saisonbilanz und die Werbeangebote (FCB, KSC, RWE, SCP) rollen weder nach unten noch quer.
- Die Regel für das Ereignisbild trifft nur `.ovb .ag-kopf`.
- „Wer was macht“: Fokus, Schalter, Escape, „Zurück zur Lizenz“, ohne `S.lizenz` und nach dem Neuladen gehen.
- `zoomEcht` ist richtig, die Prüfwerkzeuge melden nichts.

| Nr. | Fund | Stand |
|---|---|---|
| JA1 | Mittel: Im Fenster „Wer was macht“ waren drei Spalten (`columns:3 300px`) zu schmal für Tabellen mit Schalter (mindestens 388 px). Sie rollten quer (1026 px: +92, 1366 px: +5), „Dem Trainerstab geben“ war abgeschnitten. | ✅ behoben: zwei Spalten wie in den Einstellungen. Gemessen bei allen vier Größen: keine Tabelle rollt quer. |
| JA2 | Niedrig: „Wer was macht“ setzte `LZT.offen`. Danach öffneten sich die Einstellungen mit aufgeklappter Tabelle (bei 1256×720 +2341 statt +784 px). | ✅ behoben: `lizenzTabelle(fest)` zeichnet die Tabelle im eigenen Fenster immer offen, ohne `LZT` und ohne `ontoggle`. Gemessen: Die Einstellungen gehen danach zugeklappt auf. |
| JA3 | Niedrig: `.so-wahl` hatte 8 px Zeilenabstand. In der schmalen rechten Spalte des Trainings rollte die Spalte dadurch 8 px mehr. | ✅ behoben: Zeilenabstand 0 wie vorher, nur nebeneinander 28 px. |

**Nachtrag (popolupo):** Live-Spiel bei 1113×626 und 1366×698.
- Das Fenster hat eine feste Höhe, der Inhalt rollte in sich: Elf +56, Taktik +27, Halbzeitansprache +48, Elf zur Halbzeit +78 px; bei 1366×698 Halbzeit +14 und +18.
- Neue Regel `(min-width:1001px) and (max-height:700px)` nach den Live-Regeln:
  - Tafel 28 px statt 34 px;
  - Kopf und Reiter enger;
  - Spielerzeilen mindestens 22 statt 26 px, Gesichter 17×20 px;
  - die Halbzeitkarte `.lv-hz.lv-kabine` als Raster: Kabinenbild links, Antworten oder Hinweis rechts.
- Gemessen vor dem Anpfiff, in der 44. Minute, zur Halbzeit und nach dem Abpfiff bei 1026×720, 1113×626, 1256×720 und 1366×698: Es rollt nur noch die Konferenz am Pokaltag mit 31 anderen Spielen, wie gewollt.

## JB. Prüfung der Änderungen 546f8cd..24886bb (popolupo, Prüf-Agent nur lesend)

Geprüft wurden Kalender, Ligatabellen und Live-Spiel bei niedrigen Fenstern sowie die Behebung von Prüfung JA. Gemessen wurde der alte Stand 546f8cd gegen den neuen, bei 1026×720, 1113×626, 1256×720 und 1366×698, die Halbzeit dazu bei 1024×570.

In Ordnung:
- `.kt` gibt es nur im Kalender, `.lg-tab` nur in der Tabellen-Ansicht, `.lv-sp2` nur im Reiter Wechsel.
- Kalender: Alle Monate mit sechs Wochenzeilen passen bei 1113×626. Kein Zellinhalt ragt heraus.
- Ligatabellen: Die Wappen sind nicht verzerrt. Die 3. Liga passt jetzt bei 1113×626 (vorher +47) und 1366×698 (vorher +1).
- Halbzeit:
  - Die Spalten sind richtig belegt, die Sprechblase bleibt im Bild.
  - Die Tab-Reihenfolge läuft nur über die sieben Ansprache-Knöpfe.
- `lizenzTabelle(true)`: Schalter, Fokus und „Zurück“ gehen. JA2 ist behoben.

| Nr. | Fund | Stand |
|---|---|---|
| JB1 | Niedrig: `.so-wahl` ohne Zeilenabstand. In der schmalen Trainingsspalte klebten die Urlaub- und die Auftakt-Knöpfe aneinander (0 px, vorher 8 px), der Knopfschatten lag auf der Reihe darunter. Die Spalte rollt dort ohnehin, die 8 px sparten also kein Rollen (JA3 war ein Fehlschluss). | ✅ behoben: wieder 8 px Zeilenabstand, nebeneinander 28 px. Saisonbilanz bei 1026, 1113 und 1366 px weiter ohne Rollen. |
| JB2 | Niedrig: `main .lg-tab td{line-height:1.15}` im 650er-Block wirkte nie, weil `main .grid.wide td` spezifischer ist. | ✅ behoben: Regel entfernt. |
| JB3 | Niedrig: Live-Spiel bei 1113×626, Restüberlauf: Taktik mit Meldung +23 px, Halbzeit mit Lernstufen-Hinweis +3 px. | ✅ behoben: Bis 700 px Höhe haben die Überschriften im Reiter Taktik 2 px Rand, die Aufstellungsbilder sind 36 statt 44 px breit, die Halbzeitkarte hat 10 px Innenabstand oben und unten. Jetzt rollt bei 1113×626 und 1366×698, mit und ohne Lernstufen, nur noch die Konferenz. |
| JB4 | Niedrig (schon vorher so): Nach „Alles Freie selbst machen“ im Fenster „Wer was macht“ landete der Fokus auf ✕, weil es den Knopf danach nicht mehr gibt. | ✅ behoben: Fokus auf den ersten Schalter. |

**Nachtrag zu JB3 (popolupo):** Bei 1026×720 und 1256×720 rollte die Halbzeit mit Lernstufen-Hinweis noch +12 px, weil die Antworten dort unter dem Kabinenbild standen. Das Raster der Halbzeitkarte gilt jetzt ab 1001 px Breite in jeder Höhe. Gemessen bei 1026×720, 1113×626, 1256×720, 1366×698 und 1920×1080, mit und ohne Lernstufen: Die Halbzeit rollt nirgends, kein Knopf ist abgeschnitten.

**Nachtrag (popolupo):** Kontrastmodus von Windows, erstmals angesehen.
- **Wie:** Der Test-Edge kann ihn mit `--force-high-contrast` nachstellen, `matchMedia('(forced-colors: active)')` ist dann wahr. Ein echter Windows-Kontrastmodus ist weiter nicht angesehen.
- **Balken:** Im Kontrastmodus fallen Hintergrundfarben und Verläufe weg. Vorstand im Kopf, Zuschauer, Frische im Wechsel-Reiter, Druck und die Spielstatistik waren deshalb leer.
  - Jetzt gilt für `.rg-fill`, `.rg-tug-bar>.a` und alle `<i style="width:…">` `forced-color-adjust:none` mit `background:Highlight!important`. Das `!important` ist nötig, weil sonst `.rg-fill.good` und `.lv-sb.gast i` gewinnen.
  - Die Spuren `.meter`, `.mb-bar`, `.tm-balken`, `.ba-balken`, `.lv-sb` und `.lv-zeit-bahn` haben einen Rahmen in CanvasText.
- **Ligatabelle:** Die Zonen waren ein farbiger Schatten (`td.z1`–`z4`) und fehlten ganz, die Legende nannte nur Farben.
  - Jetzt stehen im Kontrastmodus ▲ △ ◆ ▼ vor dem Platz.
  - Die Legende hat einen zweiten Teil `.nur-hk` mit denselben Zeichen, der Farbteil `.ohne-hk` ist dort versteckt.
  - `begriffeMarkieren` überspringt den jeweils versteckten Teil, sonst fehlte das ⓘ zu „Relegation“ im Kontrastmodus.
- Ohne Kontrastmodus ist alles unverändert (Bildvergleich Tabelle). Alle Ansichten passen bei 1113×626 weiter.

## JC. Prüfung der Änderungen 24886bb..7205b73 (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- die Behebung von JB;
- die Halbzeitkarte als Raster;
- der Kontrastmodus: Balken, Tabellenzonen und Legende.

Alt gegen neu gemessen, den Kontrastmodus mit `--force-high-contrast` nachgestellt.

In Ordnung:
- `i[style*="width:"]` trifft nur leere Balkenfüllungen.
- Live-Spiel und Tabelle sind im Kontrastmodus lesbar.
- Der Bildschirmleser hört genau eine Legende.
- Die Halbzeit rollt bei keiner Größe mehr (1026 bis 1920 px, mit und ohne Lernstufen, Tribüne und Co-Trainer).
- JB4 ist gemessen.
- Die Prüfwerkzeuge melden nichts.

| Nr. | Fund | Stand |
|---|---|---|
| JC1 | Niedrig: Der Mittelstrich im Tauziehen (`.rg-tug-bar>.mid`) war im Kontrastmodus Canvas auf Canvas, also unsichtbar, wenn der eigene Anteil unter 50 % lag. | ✅ behoben: CanvasText. |
| JC2 | Niedrig: Wurde der Kontrastmodus bei offener Tabelle umgeschaltet, fehlte das ⓘ zu „Relegation“ bis zum nächsten Zeichnen. | ✅ behoben: Ein Listener auf `(forced-colors: active)` zeichnet neu. |
| JC3 | Mittel (schon vorher): Die Form im Gegnerbericht (`.gi-kreis`) war nur Farbe, im Kontrastmodus fünf leere Kreise. | ✅ behoben: S, U oder N im Kreis wie in der Form-Leiste im Büro, `role="img"` mit Namen. |
| JC4 | Mittel (schon vorher): Die Stufen von Jugendarbeit und Zweiter Mannschaft hatten nur `.on`. Die gewählte war im Kontrastmodus und für den Bildschirmleser nicht erkennbar. | ✅ behoben: `aria-pressed`, dann greift der Rahmen in Highlight. |
| JC5 | Mittel (schon vorher): Gelbe Karte, Rote Karte und Verletzung im Reiter Wechsel waren leere `<i>` mit Hintergrundfarbe. | ✅ behoben: `role="img"` mit Namen und Tooltip, `.ic` behält im Kontrastmodus seine Farbe. |
| JC6 | Niedrig (schon vorher): „Heute“ in Kalender und Wochenleiste war nur Rahmenfarbe und Schatten. | ✅ behoben: Im Kontrastmodus Rahmen in Highlight. |
| JC7 | Niedrig (schon vorher): Die Ausbaustufe im Bauplan (`.ba-stufe i.an`) war nur Hintergrund. | ✅ behoben: Im Kontrastmodus gefüllt in Highlight, die übrigen mit Rahmen. |
| JC8 | Niedrig (schon vorher): Der aktive Live-Reiter hatte nur `.on`. | ✅ behoben: `aria-pressed` beim Zeichnen und beim Umschalten. |
| JC9 | Niedrig (schon vorher): Warnzonen `.rg-zone` verschwanden, Marken `.rg-mk` (Ziel, Deckel) waren nur Lücken. | ✅ behoben: Im Kontrastmodus Zonen in CanvasText (gut in Highlight), Marken in CanvasText. Gut, Achtung und kritisch bei `.mb-bar` und `.meter` bleiben einheitlich. Die Zahl steht daneben. |
| JC10 | Niedrig (schon vorher): Bei 1000×720 rollte die Halbzeit mit Lernstufen 12 px. | ✅ behoben: Das Raster gilt schon ab 961 px Breite. Schmaler wären es fünf Knopfzeilen (880 px: +80 statt +53), deshalb nicht noch tiefer. |

**Nachtrag zu JC9 (13.12.2026):**
- Die Regeln für `.rg-zone` und `.rg-mk` im Kontrastmodus wirkten nicht. `css/regler.css` wird nach `css/spiel.css` geladen, und `.rg-zone.bad`, `.rg-zone.warn` und `.rg-zone.good` sind spezifischer.
- Jetzt mit `!important`:
  - kritisch durchgezogen in CanvasText;
  - Achtung gestrichelt;
  - gut in Highlight;
  - Marken in CanvasText.
- Im Kontrastmodus nachgezogen:
  - `.rg-rec.fuzzy`: gestrichelter Rahmen statt Verlauf;
  - `.zg-geduld i.an` und `.st-fig i.an`: gefüllt wie `.ba-stufe`.
- Ebenfalls gefunden: `.ba-stufe` lief bei 12 Stufen (VIP-Logen) um 43 px aus der Karte. Die Stufen sind jetzt `flex:0 1 14px`.

## JD. Prüfung der Änderungen 7205b73..761f179 (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- die Behebung von JC (Gegnerbericht-Form, `aria-pressed` an Stufen und Live-Reitern, Kartensymbole, Kontrastmodus);
- das Halbzeit-Raster ab 961 px;
- die Bürokacheln bei großem Bildschirm;
- die Tooltips im Europapokal;
- der Stab bei 1280×642.

Gemessen mit einer Kopie von jslauf mit `--force-high-contrast`.

In Ordnung:
- Buchstaben und Farben der `.gi-kreis` (alle mindestens 5,7:1);
- `aria-pressed` bleibt nach jedem Umschalten richtig;
- der Listener zeichnet nur mit Spielstand neu;
- Halbzeit bei 961, 980 und 1000 px mit Lernstufen ohne Rollen;
- Kacheln bei 1700×1200;
- Prüfwerkzeuge ohne Befund.

| Nr. | Fund | Stand |
|---|---|---|
| JD1 | Mittel: Die Zonen- und Markenregeln aus JC9 verloren gegen `css/regler.css` (wird später geladen). In dunklen Kontrastthemen waren Ziel und Deckel kaum sichtbar (1,3 bis 1,6:1), die Zonen wieder rot, braun und grün. | ✅ schon in 8c59abe behoben (`!important`, Achtung gestrichelt), siehe Nachtrag zu JC9. |
| JD2 | Niedrig: `.tabs` ist ein Rollbereich und schnitt den Rahmen des gedrückten Live-Reiters oben und unten ab. | ✅ behoben: Im Kontrastmodus liegt der Rahmen in `.tabs` innen (`outline-offset:-4px`). |
| JD3 | Niedrig: `.ic{forced-color-adjust:none}` galt für alle Tickersymbole. Der Wechsel (`.ic.S`) verlor seinen Rahmen in CanvasText, Anpfiff und Halbzeit (`.ic.K`) hatten auf hellem Grund nur 1,5:1. | ✅ behoben: nur noch `.ic.Y`, `.ic.R`, `.ic.I`. |
| JD4 | Niedrig (schon vorher): U in der Form-Leiste im Büro war weiß auf #8a94a6, nur 3,1:1. Der Kommentar zu `.gi-kreis` behauptete gleiche Farben. | ✅ behoben: #5f6b7f (5,4:1), Kommentar richtiggestellt. |
| JD5 | Niedrig (schon vorher, Randbemerkung): `.ba-stufe` hatte ein `aria-label` ohne Rolle. „Heute“ in Wochenleiste und Kalender war für Bildschirmleser nicht erkennbar. | ✅ behoben: `role="img"`, `aria-current="date"`. |

## JE. Prüfung der Änderungen 761f179..a6cf480 (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- „Letztes Spiel“ im Spielstand (Live-Weg, Testspiele, Elfmeterschießen, Europapokal, Vereinswechsel, Saisonwechsel, Speichern und Laden);
- der Vorschlag im Trainingsplan;
- die Kontrastregeln aus JD.

Die Tests unter `tests/` wurden gelesen. Keiner bricht.

| Nr. | Fund | Stand |
|---|---|---|
| JE1 | Niedrig: „Vorschlag“ in eigener Zeile machte den Knopf 57 statt 38 px hoch. Die linke Spalte im Training rollte bei 1280×720 um 9 px. | ✅ behoben: „Vorschlag“ steht in derselben Zeile wie der Name. Die Spalte misst 458 von 458 px. |
| JE2 | Niedrig: Nach JD3 waren im Kontrastmodus Tor, Chance, Anpfiff und die übrigen Tickersymbole Canvas auf Canvas. | ✅ behoben: Tor gefüllt in Highlight, die übrigen mit Rahmen in CanvasText. Wechsel, Gelb, Rot und Verletzung bleiben wie bisher. |
| JE3 | Niedrig (schon vorher): Bei AUTO „Trainingsvorlage“ und noch gespeicherter fester Vorlage plante der Co-Trainer, gedrückt war aber die feste Vorlage. | ✅ behoben: Unter AUTO gilt in der Ansicht „Co-Trainer entscheidet“, mit „nimmt zurzeit“. |
| JE4 | Niedrig: Nach dem Saisonwechsel zeigte die Post das letzte Spiel der alten Saison ohne Hinweis. | ✅ behoben: „letzte Saison“, bei älteren „Saison 2024/25“. |
| JE5 | Niedrig: Im Kontrastmodus sah der unscharfe Vorschlag am Regler aus wie der scharfe. | ✅ behoben: unscharf gepunktet und 2 px stark, scharf gestrichelt. |

Nebenbei gemeldet: Zwei gleichzeitige Läufe von `jslauf.pl` stören sich, weil sie Profil und Ordner teilen. Das ist kein Spielfehler. Prüf-Agenten nehmen eigene Kopien.

## JF. Prüfung der Änderungen a6cf480..a9aadd2 (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- der Ton-Knopf im Live-Spiel;
- der Fokus in der Live-Leiste, im Live-Inhalt und nach `render()`, auch der neue Rückfall auf die Überschrift;
- die Behebungen aus JE.

Der Prüf-Agent nahm eine eigene Kopie von `jslauf.pl`. Die Tests unter `tests/` wurden gelesen. Keiner bricht.

| Nr. | Fund | Stand |
|---|---|---|
| JF1 | Mittel: Das laufende Live-Spiel schrieb Inhalt und Pausenkarte bei jedem Tick neu. Die ⓘ in Taktik und Zurufe hat weder id noch onclick, deshalb sprang der Fokus nach jedem Tick auf den Reiter zurück. Mit der Tastatur kam man nicht bis zu den Grundordnungen und Zurufen. | ✅ behoben: Inhalt und Pausenkarte werden nur neu geschrieben, wenn sich etwas geändert hat. Elemente ohne id und onclick werden über ihre Stelle in der Liste wiedergefunden. Gemessen: Der Fokus bleibt nach drei Ticks auf der ⓘ. |
| JF2 | Mittel: Bei offener Ereigniskarte holte jedes Neuzeichnen der Leiste (Ton, Taste M, Tempo) den Fokus auf „Weiter ▶“. Nach dem Abpfiff holte Taste M ihn auf „Weiter ▶“. Ein Enter danach ließ das Spiel weiterlaufen oder schloss das Live-Spiel. | ✅ behoben: „Weiter ▶“ bekommt den Fokus nur, wenn die Karte neu ist oder beim Abpfiff selbst. Danach bleibt er, wo er war. |
| JF3 | Niedrig (schon vorher): Verschwand ein Knopf der Leiste durch seine eigene Aktion („Protestieren“, „Bis zur Halbzeit“), fiel der Fokus auf die Seite. | ✅ behoben: Er geht dann auf den Hauptknopf (Anpfiff oder Pause). |
| JF4 | Niedrig (schon vorher): Unter AUTO „Trainingsvorlage“ nannte der Vorstand noch die gespeicherte feste Vorlage. Das Fenster „Eigene Vorlage“ ging von ihr aus. | ✅ behoben: Eine gemeinsame Regel `vorlageAkt()` für Training, Vorstand und das Fenster. |
| JF5 | Niedrig (schon vorher): Der AUTO-Schalter änderte seinen onclick mit dem Zustand. Nach dem Umschalten fiel der Fokus auf die Seite. | ✅ behoben: gleicher onclick in beiden Zuständen (`lizenzAutoKlick`). Der Fokus bleibt auf dem Schalter. |

Kleinigkeit: Der Ton-Knopf war 27 px hoch, die Tempo-Knöpfe 31 px. Jetzt sind alle gleich hoch.

## JG. Prüfung der Änderungen 002f656..970c4df (popolupo, Prüf-Agent nur lesend)

Geprüft wurden die Rückfälle für den Fokus: beim Wechsel der Ansicht, nach dem Neuzeichnen, nach dem Schließen eines Fensters und am Zahlenfeld. Der Prüf-Agent nahm eine eigene Kopie von `jslauf.pl`. Er ließ 70 Tage „Weiter“ nur mit der Tastatur laufen, dazu Live-Spiel, Zielgespräch, Saisonbilanz und Tour. Die Tests unter `tests/` wurden gelesen. Keiner hängt am Fokus.

| Nr. | Fund | Stand |
|---|---|---|
| JG1 | Mittel (schon vorher): Verschwand der Auslöser eines Fensters durch dessen Aktion (Post → Verhandeln → Unterschreiben, Spielerkarte → Vertrag auflösen), blieb der Fokus nach dem Schließen auf der Seite. | ✅ behoben: Fenster merken sich die Stelle des Auslösers in der Tab-Reihenfolge. Danach kommt das Element an dieser Stelle dran, sonst die Überschrift der Ansicht (`fokusRueckfall`). |
| JG2 | Niedrig (schon vorher): Ging direkt nach `closeOv();render()` eine Szene auf, fand niemand mehr den Auslöser. Nach der Szene lag der Fokus auf der Seite, auch wenn darunter ein Fenster offen war. | ✅ behoben: Das Fenster gibt sein Ziel an die Szene weiter. Nach der Szene geht der Fokus ins offene Fenster, sonst an die Stelle oder auf die Überschrift der Ansicht. |
| JG3 | Niedrig (schon vorher): Eine Karte, auf die `ankerZeigen` den Fokus setzt, verlor ihn beim nächsten Neuzeichnen an die Überschrift der vorigen Karte oder an die Seite. | ✅ behoben: Sie wird über ihre eigene Überschrift wiedergefunden. Der letzte Rückfall greift jetzt für jeden Fokus in `main`. |
| JG4 | Niedrig: Bei schmalem Fenster lag die Kachel, auf die man zurückkam, außerhalb des Bildes. | ✅ behoben: Sie wird ins Bild gerollt. |
| JG5 | Niedrig: Vom Kalender zurück ins Büro landete der Fokus auf der ersten Kachel. Bei laufender Tour lag er auf irgendeiner Kachel statt auf ihrem Ziel. | ✅ behoben: Er geht auf den Kalender im Kopf beziehungsweise auf das Ziel der Tour. |
| JG6 | Niedrig (schon vorher): Nach „Später“ bei einem Ereignis, das nach „Weiter“ von selbst aufging, landete der Fokus auf „Tabelle · 1. Liga“ statt auf „Weiter“. | ✅ behoben: `ereignisFokus` geht zuerst zum Auslöser des Fensters zurück. |
| JG7 | Kleinigkeit: h4 und Spalten mit `tabindex=-1` hatten den Standardring des Browsers. | ✅ behoben: derselbe Ring wie bei den Knöpfen. |
| JG8 | Kleinigkeit: Der Kommentar zu `tab()` stand nach dem Verschieben bei `ansichtKopfFokus`. | ✅ behoben |

Gemessen: `fliste()` braucht höchstens 0,2 ms, `render()` 8 bis 74 ms. Kein `oninput` ruft `render` auf.
## JH. Prüfung der Änderungen b41427e bis ab6cfdd (popolupo, Prüf-Agent nur lesend)

Geprüft wurden:
- der Fokus (b41427e, 94bf3fa, d532f58);
- der Doppelklick-Schutz (f032b4f);
- die Kleinigkeiten in der Post (01dbc1f) und der Lizenztext (ec38f2d);
- die Spielstände mit Plätzen und Strg+S (4af5703);
- der Positionsfilter (347dbbd);
- der Stammspielerschutz der Top-Vereine (d834824);
- die lebendigere Verhandlung mit Bausteinen und Weiterverkaufsbeteiligung (ab6cfdd).

Der Prüf-Agent nahm eine eigene Kopie von `jslauf.pl` mit eigenem Edge-Profil und stellte die Funde headless im Spiel nach. Ohne Befund blieben:
- der Fokus;
- der Lizenztext;
- der Positionsfilter (`TF` ist nur Oberfläche);
- `STAMM_MERK`;
- die Weiterverkaufsbeteiligung bei verschobenem Wechsel, Medizincheck, geplatztem Wechsel, Verkauf ins In- und Ausland und Rückverkauf;
- vier gepackte Plätze neben dem automatischen Stand im Browser-Speicher.

| Nr. | Fund | Stand |
|---|---|---|
| JH1 | Hoch: Der Doppelklick-Schutz und der Klick durch das Fenster auf die Schnellwahl standen in `ov()`. Jedes Fenster hängte zwei weitere Listener an. Nach 21 Fenstern löste ein Klick auf die Schnellwahl 22-mal `render()` aus. Vor dem ersten Fenster wirkte der Schutz gar nicht, danach blockte er erlaubte zweite Klicks (Plus und Minus in Fenstern). | ✅ behoben: Beide Listener stehen einmal auf oberster Ebene. `tests/mehrfach-seite.js` prüft nach zehn Fenstern, dass ein Klick auf die Schnellwahl `tab()` einmal aufruft (vorher 19-mal), und dass ein Doppelklick auf einen anderen Knopf einmal zählt. |
| JH2 | Mittel: Ohne eigenen Platz legte Strg+S „Speichern unter …“ über jedes Fenster: Live-Spiel, Konferenz, Entlassung, Ereignisse. Laden danach übernahm die laufende Konferenz des alten Stands. ✕ im über Strg+S geöffneten Dialog führte zu „Spielstand“. | ✅ behoben: Über Live-Spiel, Konferenz und Szene speichert Strg+S nicht (Hinweis: das Spiel speichert nach dem Abpfiff). Über einem fremden Fenster speichert es nur auf den eigenen Platz, sonst kommt der Hinweis „Erst dieses Fenster schließen“. Laden beendet Konferenz, Sperre und Gespräch. ✕ führt zurück, woher man kam. Geprüft in `tests/spielstaende-seite.js` (vorher 5 Probleme). |
| JH3 | Mittel: Die „beste Elf“ für den Stammspielerschutz rechnete mit Verletzten, Sperren und Länderspielreisen. Ersatzleute rutschten täglich hinein und wieder hinaus, eine schon erreichte Einigung kam dann nicht mehr zustande. Spieler mit vorgemerktem Wechsel hatten das 🔒. | ✅ behoben: Die beste Elf zählt alle als gesund und spielberechtigt. Bei gültiger Einigung und bei vorgemerktem Wechsel gilt der Schutz nicht. Geprüft in `tests/verhandlung-seite.js`: drei Verletzte bei Bayern ändern nichts (vorher bei drei Spielern), eine Einigung gilt. |
| JH4 | Mittel: Der Regler im Gespräch begann bei der halben Forderung, auch mit Bonus oder Tausch. Mit einem Tauschspieler zahlte man zwangsweise zu viel, und der Sportchef nannte feste Ablösen, die der Regler nicht zuließ. | ✅ behoben: Bonus und Tausch senken Untergrenze und Startwert. Ändert man sie, wird die Untergrenze neu gesetzt (nicht beim Ziehen). Geprüft: Mit Tausch beginnt der Regler unter der halben Forderung. |
| JH5 | Niedrig bis mittel: Nach Schließen und neuem Öffnen des Gesprächs stand der Regler unter dem letzten Gebot. „Bieten“ ohne Verschieben galt dann als Stillstand und kostete Geduld. `v.letzt` blieb nach Abbruch durch den Schutz, Jobwechsel und Einigung stehen. | ✅ behoben: Der Regler steht eine Stufe über dem letzten Gebot, auch nach neuem Öffnen (aus `v.letzt`). `v.letzt` wird bei Abbruch, Einigung und Jobwechsel gelöscht. Geprüft: nach neuem Öffnen kein Stillstand (vorher „Sie bewegen sich ja gar nicht“). |
| JH6 | Niedrig: Dieselbe Karte sagte „gibt ihn nicht ab, zu keinem Preis“ und „würde ihn bis zum Saisonende abgeben“ (Leihe). | ✅ behoben: `ausleihenGrund` prüft den Stammspielerschutz auch. |
| JH7 | Niedrig: `aufPlatzSpeichern` setzte `S.platz` vor dem Schreiben. Scheiterte das Verzeichnis, hieß es trotzdem „Gespeichert“, und ein unsichtbarer Platz blieb liegen. | ✅ behoben: `S.platz` erst nach Erfolg. Scheitert das Verzeichnis, wird der Platz wieder entfernt, und eine Meldung erscheint. Geprüft mit vollem Verzeichnis. |
| JH8 | Kleinigkeit: Im Bieterwettstreit stand „Dein Bonus zählt“, auch wenn nur die Weiterverkaufsbeteiligung oder nur der Tausch dabei war. | ✅ behoben: `bausteinWort` nennt, was dabei ist. |
| JH9 | Kleinigkeit: `fremdesSaisonende` hielt „SC Freiburg II“ für den eigenen Verein. Der Prüf-Agent meinte außerdem, die Einstufung geschehe erst beim Anzeigen. | ✅ behoben für die zweite Mannschaft. Die Einstufung geschieht schon beim Anlegen (`news` setzt `m`), dort ist nichts zu tun. |
## JI. Prüfung der Korrekturen aa52314 und 3e78b14 (popolupo, Prüf-Agent nur lesend)

Geprüft wurden die Korrekturen aus JH: Klick-Listener, Strg+S, `aufPlatzSpeichern`, Stammspielerschutz, Gebotsregler, Leihe und die neuen Prüfungen. Der Prüf-Agent nahm eine eigene Kopie von `jslauf.pl` mit eigenem Edge-Profil, als Freiburg ab Tag 26.

Ohne Befund blieben:
- `ov()`: Es fehlt nichts, und die Listener gibt es einmal. Der Schutz lässt Plus, Minus und Monat ◀ frei.
- `spielstandUebernehmen`.
- die Prüfung auf ein fremdes Fenster.
- `stammGeschuetzt` mit `p.wech` und Einigung, das Löschen von `v.letzt` und `bausteinWort`.
- Untergrenze und `trGebotAnzeigen(1)`.
- „ II“ in `fremdesSaisonende`.
- Die neuen Prüfungen stellen her, was sie anfassen.

| Nr. | Fund | Stand |
|---|---|---|
| JI1 | Mittel: JH3 war nur halb behoben. Die beste Elf rechnete weiter mit Frische, Form und Spielpraxis. Nach jedem Spiel fielen müde Stammkräfte heraus. Gemessen: 170 Wechsel des Schutzes in 40 Tagen bei 4 Vereinen. Ein Gespräch begann, das zweite Gebot hieß dann „zu keinem Preis“. | ✅ behoben: Die Kopien für die beste Elf sind auch frisch, in mittlerer Form, mit Spielpraxis, ohne Stimmung und Integration (gemessen vom Prüf-Agenten: 6 statt 170 Wechsel). `tests/verhandlung-seite.js` prüft jetzt auch müde Spieler außer Form (vorher bei Bayern 7 Spieler mit wechselndem Schutz). `tests/transfers-plausibel.js` nimmt als Stammspieler jetzt dieselbe Elf (`stammElf`), sonst galt Terrier (Leverkusen) wegen seiner Tagesform als Stammspieler. |
| JI2 | Niedrig: JH6 war nur in `ausleihenGrund` behoben. Die Karte „Ausleihen“ bot einen geschützten Ergänzungsspieler weiter an, erst der Klick lehnte ab (Baku, Seiwald). | ✅ behoben: `leiheKarte` prüft den Schutz auch. Geprüft mit einem geschützten Spieler, dessen Rolle sonst ausleihbar wäre. |
| JI3 | Niedrig: Nach neuem Öffnen stand der Regler eine Stufe über dem letzten Gebot, auch wenn die Forderung inzwischen gesunken war (Nachlass, Deadline Day, Liste). „Bieten“ ohne Verschieben zahlte dann zu viel. | ✅ behoben: Der Startwert liegt nie über der Forderung (außer im Bieterwettstreit). Geprüft. |
| JI4 | Niedrig: Beim Überschreiben eines Platzes war der neue Stand schon geschrieben, wenn das Verzeichnis scheiterte. Die Meldung sagte „nicht gespeichert“, der alte Stand war aber weg. | ✅ behoben: Der alte Inhalt wird vorher roh gelesen (ohne Entpacken) und bei Fehler zurückgeschrieben. Geprüft. |
| JI5 | Kleinigkeit: Die JH6-Prüfung griff nicht, sie nahm Manuel Neuer (Rolle Stamm), der ohnehin „gesetzt“ ist. | ✅ behoben: Die Prüfung sucht einen geschützten Spieler mit ausleihbarer Rolle und prüft Grund und Karte. |
| JI6 | Kleinigkeit: Strg+S in „Speichern unter …“ zeichnete das Fenster neu, der eingetippte Name war weg und ✕ führte woandershin. | ✅ behoben: Strg+S speichert dort mit dem eingetippten Namen. Aus „Speichern unter …“ und „Laden …“ bleibt das Ziel von ✕. Geprüft. |
| JI7 | Kleinigkeit: „Gespeichert wird nach dem Abpfiff“ stand auch über Szenen ohne Spiel und nach dem Abpfiff. | ✅ behoben: eigene Texte für Live-Spiel, nach dem Abpfiff, Rechnen und Szene. |
## JJ. Prüfung von 6ef5d33 (PLAN U2) und 0b9fac2 (Korrekturen aus JI) (popolupo, Prüf-Agent nur lesend)

Geprüft wurden das Umstellen alter Spielstände, die Korrekturen aus JI und die neuen Prüfungen. Der Prüf-Agent nahm eine eigene Kopie von `jslauf.pl` mit eigenem Edge-Profil.

Ohne Befund blieben:
- Alle Ladewege laufen über `spielstandHeben`: „Weiterspielen“, „Automatisch“ in „Laden …“, `start()`, Datei, Text-Code und Platz. Die Windows-App nimmt denselben Weg.
- Fehlt ein Schritt oder scheitert er, bleibt der automatische Stand unverändert. Zwei Schritte laufen in der richtigen Reihenfolge.
- Mit den neutralen Kopien hängt die beste Elf nur noch an Stärke und Position.
- `leiheKarte`, die Obergrenze des Reglers und JI4 (auch nachgebaut mit der Logik der Windows-App).
- Die Gegenproben der neuen Prüfungen auf 6ef5d33 schlagen an wie angegeben.

| Nr. | Fund | Stand |
|---|---|---|
| JJ1 | Niedrig: Alle 20 Plätze belegt, der Stand auf keinem eigenen Platz: Das zweite Strg+S legte über `spNeu` Platz 21 an. | ✅ behoben: `spNeu` speichert nur mit Namensfeld und freiem Platz, sonst kommt ein Hinweis. |
| JJ2 | Niedrig: Scheiterte bei „Weiterspielen“ der Aufbau, blieb der halbe Stand in `S`. Ein späteres `save()` (etwa „Speichern und beenden“ der Windows-App) hätte den automatischen Stand überschrieben. Das gab es schon vorher, mit U2 läuft das Umstellen aber genau hier. | ✅ behoben: Im Fehlerfall ist `S` wieder leer und der Startbildschirm steht. |
| JJ3 | Kleinigkeit: „Weiterspielen“ meldete ältere und neuere Stände gleich und prüfte die Struktur nicht. | ✅ behoben: `loadLocal` nimmt `spielstandFehler(d,'auto')`, mit eigener Meldung für neuere Stände und für einen beschädigten automatischen Stand. |
| JJ4 | Kleinigkeit: Mit eigenem Platz speicherte Strg+S in „Speichern unter …“ auf den eigenen Platz und überging den eingetippten Namen. | ✅ behoben: In „Speichern unter …“ wirkt Strg+S immer wie Enter (neuer Platz mit dem Namen). |
| JJ5 | Kleinigkeit: Nach dem Abpfiff der Konferenz hieß es „Auf einen Platz geht es nach dem Abpfiff“. | ✅ behoben: Dann kommt „Erst mit ‚Weiter‘ das Spiel abschließen, dann speichern.“ |
| JJ6 | Kleinigkeit: Aus „Laden …“ übernahm Strg+Umschalt+S ein veraltetes Ziel für ✕ (schon vorher so). | ✅ behoben: „Laden …“ zählt wie das Spielstand-Fenster, ✕ führt dorthin zurück. |
| JJ7 | Kleinigkeit: `tests/spielstaende-seite.js` ließ einen geladenen Stand mit `probeU2` und einen um einen Tag weiteren Stand im automatischen Speicher. | ✅ behoben: Am Ende kommen der Stand vom Anfang und sein Tag zurück und werden gespeichert. |
| JJ8 | Kleinigkeit: In `tests/verhandlung-seite.js` ließ Prüfung 9 die verstellte Verhandlung stehen und fiel ohne Logzeile weg. Die Leihe-Prüfung schlug außerhalb des Transferfensters fälschlich an. | ✅ behoben: Die Verhandlung wird zurückgesetzt, das Überspringen steht im Log, und „auch nicht leihweise“ wird nur im Fenster erwartet. |
## JK. Prüfung von 27fa063 (Korrekturen aus JJ) (popolupo, Prüf-Agent nur lesend)

Geprüft wurde nur durch Lesen. Ohne Befund blieben:
- `spielstandFehler` mit `'auto'` lehnt keinen gültigen automatischen Stand ab, denn die Plätze prüfen dieselbe Struktur.
- Der Strg+S-Handler in allen Fensterlagen.
- `spNeu` bei vollem Verzeichnis.
- Die Filter in `tests/transfers.js` und die Leihe-Prüfung im Transferfenster.

| Nr. | Fund | Stand |
|---|---|---|
| JK1 | Mittel: Der `catch` in `loadLocal` leerte `S` bei jedem Fehler, auch nach dem vollständigen Aufbau, etwa in `tourNachLaden` oder `liveFortsetzen`. Ein Fehler in einem Zusatzschritt machte „Weiterspielen“ dauerhaft unmöglich, obwohl derselbe Stand als Platz lud. Ein Live-Fenster konnte über dem Startbildschirm stehen bleiben. | ✅ behoben: Nur ein Fehler beim Aufbau (Heben, Prüfen, Umstellen) leert `S`, schließt das Fenster und zeigt den Start. Scheitert erst das Zeichnen oder ein Schritt danach, bleibt der vollständige Stand mit eigener Meldung. |
| JK2 | Niedrig: `speicherJetzt` schrieb auch ohne Spielstand. Ein laufender Speicher-Zeitgeber im gepackten Modus hätte nach einem gescheiterten Laden (oder nach „Neues Spiel“) „null“ über den automatischen Stand geschrieben. | ✅ behoben: Ohne `S` schreibt `speicherJetzt` nichts. |
| JK3 | Kleinigkeit: Bei einem unvollständigen Platz oder automatischen Stand sprach die Meldung von einer Datei. | ✅ behoben: Die Meldung richtet sich nach der Herkunft. |
| JK4 | Kleinigkeit: Ein Zweig im Strg+S-Handler war tot. Dass Strg+S in „Speichern unter …“ bei vollem Verzeichnis nur den Hinweis zeigt, ist gewollt (JJ4). | ✅ vereinfacht |
| JK5 | Kleinigkeit: `tests/spielstaende-seite.js` löschte vorhandene Plätze 1 und 2 und zeichnete nach dem Aufräumen nicht neu. In `tests/verhandlung-seite.js` war das Sichern der Verhandlung toter Code, und die Logzeile unterschied nicht, ob überhaupt verhandelt wurde. | ✅ behoben: Vorhandene Plätze kommen roh zurück, danach wird neu gezeichnet. Die Logzeile nennt den Grund. |

Neue Prüfung in `tests/speichern-seite.js` zu JJ2, JK1 und JK2: Scheitert der Aufbau (`experimenteAnwenden` wirft), bleibt `S` leer, und es kommt eine Meldung. Ein Speichern ohne Stand ändert den automatischen Stand nicht. Scheitert nur das Zeichnen, bleibt der Stand.
## JL. Prüfung von f2d6b53 (Korrekturen aus JK) (popolupo, Prüf-Agent nur lesend)

Die Spielteile von JK sind richtig. `speicherJetzt` ohne Stand brauchte kein Weg: Der Schließ-Haken der Windows-App prüft `S` selbst, und „Neue Karriere“ behält `S` bis `newGame`. `closeOv()` im Aufbau-Fehler kann nicht vor `renderStart()` scheitern. Der Aufbau öffnet weder Fenster noch Live-Spiel.

| Nr. | Fund | Stand |
|---|---|---|
| JL1 | Niedrig: `tests/spielstaende-seite.js` sicherte nur die Plätze 1 und 2, Prüfung 9 schreibt und löscht aber Platz 3. Ein echter Platz 3 wäre danach weg gewesen, das zurückgeschriebene Verzeichnis hätte ihn noch gezeigt. | ✅ behoben: Plätze 1 bis 3 kommen roh zurück. |
| JL2 | Niedrig: Dieselbe Prüfung leerte und entfernte das Verzeichnis nur im Browser-Speicher, in der Windows-App wirkungslos. | ✅ behoben: über `platzWeg`, wie das Spiel selbst |
| JL3 | Niedrig: Scheiterte beim „Weiterspielen“ das Zeichnen im fortgesetzten Live-Spiel, blieb ein halbes Live-Fenster ohne Ausweg. Strg+S lehnte ab, solange `LIVE` stand. Daten gingen nicht verloren. | ✅ behoben: Im Fehlerfall wird das Live-Spiel angehalten, das Fenster geschlossen und neu gezeichnet. |
| JL4 | Kleinigkeit: Die neue Probe in `tests/speichern-seite.js` prüfte die Meldung nach dem Zeichenfehler nicht. Kam der Stand nicht zurück, warf das Aufräumen. | ✅ behoben |
| JL5 | Kleinigkeit: Im gepackten Modus verwarf „Ja, neues Spiel“ ein noch wartendes Speichern. Seit JK2 fielen damit die letzten Änderungen des alten Spiels still weg (vorher wurde „null“ geschrieben, schlimmer). | ✅ behoben: Ein wartendes Speichern wird vorher geschrieben. |
## JM. Prüfung von 65b1d03 und dd5359f, dazu alle Modulvariablen, die nach Laden oder neuem Spiel Altes behalten (popolupo, Prüf-Agent nur lesend)

`S` wird nur durch Zuweisen eines neuen Objekts ersetzt, nie an Ort und Stelle. Die Prüfung auf denselben Spielstand trifft also nur, wenn wirklich ein anderer installiert ist. Sie kostet je Aufruf einen Vergleich. Ohne Befund blieben unter anderem:
- `BZI`, `TAGINDEX`, `EUINDEX`, die WeakMaps in `js/live.js` und `js/gesichter.js`, `TG`, `CONF`, `LIVE`, `BUSY`, `TOUR_GUT`;
- die festen Verzeichnisse (`NAT_IX`, `NAMEN_IX`, `DERBY_MAP`, …);
- die mit `try/finally` begrenzten (`WB`, `LS_TAG`, `ZS`, `KARTEN_ZIEL`, `STAMM_MERK`).

| Nr. | Fund | Stand |
|---|---|---|
| JM1 | Mittel: `LAST` wurde beim Installieren eines Spielstands nie geleert. Nach „Neues Spiel“ zeigte die Tabelle unter „Letztes Spiel“ das Ergebnis des alten Spiels mit fremden Spielern, bis zum ersten eigenen Spiel. Auch `TDAY` und `TLG` blieben stehen. | ✅ behoben: `standGewechselt()` (js/hilfen.js) läuft in `buildWorld`, `loadLocal`, `start` und `spielstandUebernehmen` und leert diese Werte. |
| JM2 | Niedrig: Der Spielervergleich (`VGL`) behielt die IDs des alten Spiels und zeigte nach dem Laden fremde Spieler. | ✅ behoben (wie JM1) |
| JM3 | Niedrig: Eine halbe Auswahl in der Aufstellung (`AS_WAHL`) überlebte das Laden. Der erste Klick ersetzte dann still einen Spieler. | ✅ behoben (wie JM1) |
| JM4 | Niedrig: `naechsterWb` kannte den eigenen Verein nicht. Nach einem Jobwechsel am selben Tag galten bis zum nächsten Tag die Sperren des alten Wettbewerbs. | ✅ behoben: `S.my` im Schlüssel |
| JM5 | Niedrig: Eine Verlegung am selben Tag setzte nur `TAGINDEX` zurück. Abstand zum nächsten Spiel und Wettbewerb für Sperren galten bis zum Abend weiter. | ✅ behoben: `planGeaendert()` (js/kalender.js) verwirft alles, was am Plan hängt. |
| JM6 | Niedrig: `LETZTER` hielt über `s:S` einen ersetzten Spielstand bis zum Saisonende des neuen im Speicher. | ✅ behoben: Alle Zwischenspeicher vergleichen jetzt die Nummer `STAND_NR` statt `S`. |
| JM7 | Niedrig: Scheiterte beim „Weiterspielen“ das Fortsetzen des Live-Spiels, versuchte jedes „Weiter“ es erneut, und der Tag ließ sich nicht beenden. | ✅ behoben (vorläufig): In diesem Fall wird `S.live` verworfen, das Spiel läuft dann normal. |
| JM8 | Niedrig: Die Merker für gescheitertes Speichern (`SPEICHER_FEHLER`, `PACK_FEHL_TAG`) blieben nach Laden oder neuem Spiel stehen. Scheiterte das Speichern weiter, kam keine Meldung mehr. Unter „Spielstand“ stand die Uhrzeit des alten Spiels. | ✅ behoben (wie JM1) |
| JM9 | Kleinigkeit: `euStaerke` und `eroeffnungTag` waren nach Seed geschlüsselt, nicht nach Spielstand. | ✅ behoben: `STAND_NR` im Schlüssel |

Die Prüfung in `tests/stab.js` („Neues Spiel ohne Neuladen“) prüft jetzt auch, dass letztes Spiel, Vergleich, Auswahl und Speicherfehler weg sind.
## JN. Prüfung von 50f1cd2 (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- `buildWorld` läuft nur aus `newGame` (auch über `karriereNeu` → `einstieg`) und aus Tests. Es gibt keine Vorschau- oder Hintergrundwelt; jedes `S=` ist ein echter Wechsel.
- Was `LAST` liest, verträgt `null`.
- Ein leeres `LETZT_GESCHRIEBEN` kostet nach dem Wechsel nur ein Schreiben mehr.
- Alle Aufrufer laufen nach dem Laden aller Skripte.
- `planGeaendert` erreicht die `let`-Namen der anderen Dateien.
- Nach `S.live=null` wird das Spiel genau einmal gespielt.

| Nr. | Fund | Stand |
|---|---|---|
| JN1 | Niedrig: Der Schutz aus JM7 galt nur für `loadLocal`. Beim Laden von Platz, Datei oder Text-Code und in `start()` blieb ein halbes Live-Fenster oder `S.live` stehen. Jedes „Weiter“ scheiterte dann erneut. | ✅ behoben: `liveFortsetzen` (js/live.js) schützt sich selbst. Scheitert das Fortsetzen, räumt es das Live-Fenster ab, verwirft `S.live` und meldet „Es wird neu angepfiffen“. Der Sonderweg in `loadLocal` ist entfallen. |
| JN2 | Niedrig: Wird `S.live` verworfen, bleibt, was im abgebrochenen Spiel schon wirkte (etwa Trainersperre und Gelb nach Protest). Die Sperre gilt dann für die Neuauflage desselben Spiels. | offen, bewusst (vorläufig): seltener Doppelfehler (App zu im Spiel und Fortsetzen scheitert). Das ist besser als ein Tag, der sich nicht beenden lässt. Steht als Kommentar in `liveFortsetzen`. |
| JN3 | Niedrig: Scheiterte das Übernehmen eines Spielstands, kam der alte zurück, aber ohne seine Reste (letztes Spiel, Vergleich, „zuletzt gespeichert“, Speicherfehler-Merker). | ✅ behoben: `standGewechselt()` gibt einen Rückweg zurück, den der `catch` in `spielstandUebernehmen` aufruft. Er ist in `tests/stab.js` geprüft. |
| JN4 | Kleinigkeit: `KF.w`, `TF.selW` und `SAISON_STAND` hielten noch den alten Spielstand fest. Der Test prüfte `TLG` und `PACK_FEHL_TAG` nicht. | ✅ behoben: Alle drei vergleichen `STAND_NR`, auch in `js/fenster.js` und `tests/ansichten-rauch.js`. Der Test prüft beide Werte. |
## JO. Prüfung von a6cb71d (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- Nach einem abgefangenen Fehler in `liveFortsetzen` führt `tagBeenden` zum Spieltag-Fenster des eigenen Spiels. Es wird nichts ohne dich simuliert und nichts doppelt gezählt (`liveAbpfiff` trägt nichts ein).
- Das `closeOv` im `catch` schadet in keinem der vier Aufrufer.
- Die Zuweisung `({LAST,…}=alt)` an die `let`-Namen ist gültig.
- Jede Zuweisung an `S` zählt `STAND_NR` hoch. Die Startwerte treffen die Nummer nie.

| Nr. | Fund | Stand |
|---|---|---|
| JO1 | Niedrig: Die automatische Wahl im Kader setzte noch `KF.w=S`. Änderte man die Sortierung, ohne jemanden angeklickt zu haben, sprang die Karte auf den neuen Ersten. | ✅ behoben: `KF.w=STAND_NR` |
| JO2 | Niedrig: Scheiterte das Übernehmen einer Datei, nachdem eine laufende Tour schon gespeichert hatte, lag die „nicht geladene“ Datei im automatischen Speicher. Der Rückweg setzte zudem den Merker „zuletzt geschrieben“ zurück, sodass der bisherige Stand nicht neu geschrieben wurde. Beim nächsten „Weiterspielen“ kam die Datei. | ✅ behoben: Im `catch` wird der bisherige Stand sofort wieder geschrieben. |
| JO3 | Niedrig, älter: Scheiterte `tagesSpieleVorbereiten` nach `S.gespielt=d`, blieb der Tag als gespielt markiert. „Weiter“ übersprang dann still den ganzen Spieltag, samt deinem Spiel. | ✅ behoben (vorläufig): Bei einem Fehler kommt `S.gespielt` zurück, der Fehler geht weiter. Neue Prüfung in `tests/live.js`, die auf dem alten Stand rot ist. |
| JO4 | Kleinigkeit: Scheitert das Übernehmen und danach das Fortsetzen des alten Live-Spiels, überschreibt die zweite Meldung die erste. | offen, bewusst: Die stehende Meldung („Datei ließ sich nicht laden“) ist die wichtigere. |
| JO5 | Kleinigkeit: Der Rückweg zählt `STAND_NR` weiter hoch, statt die alte Nummer zurückzusetzen. Die Auswahl im Kader und auf dem Transfermarkt geht dabei verloren. | offen, bewusst: Die alte Nummer zurückzusetzen wäre falsch. Das nächste Laden bekäme sonst dieselbe Nummer wie der gescheiterte Versuch, dessen Zwischenspeicher dann als gültig gälten. |
| JO6 | Kleinigkeit (nur die Hülle): `nodehuelle.pl` setzte `STAND_NR` je Welt auf 0 zurück, die Auswahl in `KF` und `TF` aber nicht. | ✅ behoben: `STAND_NR` steigt in der Hülle nur, wie im Spiel. |

Neu ist dazu der Seitentest `tests/seed-seite.js`. Er prüft die Wiederholbarkeit in einer Seite ohne Neuladen: neues Spiel, `loadLocal` und `spielstandUebernehmen`, jeweils mit gleichem Verlauf. Er ist grün und auf `65b1d03` (vor der Stab-Korrektur) rot in den Läufen D und E.
## JP. Prüfung von 464ac76 (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieb der zweite Versuch nach JO3. Vor dem `try` läuft nur `kartenAuto`, und das ist beim zweiten Aufruf wirkungslos. Ergebnisse trägt erst der Abschluss ein. Jeder Aufruf zieht frische Zufallsströme, also ergibt ein zweiter Versuch dasselbe.

| Nr. | Fund | Stand |
|---|---|---|
| JP1 | Mittel: Seit JO3 blockierte ein Fehler, der jedes Mal kommt (etwa in einem Pokalspiel anderer Vereine), „Weiter“ für immer, auch nach dem Neuladen. Vorher fiel der Tag still aus und die Karriere lief weiter. | ✅ behoben (vorläufig): Beim ersten Fehler bleibt der Tag ungespielt. Beim zweiten Fehler am selben Tag fällt er aus wie früher, mit Meldung in der Post („… ließ sich nicht berechnen und fällt aus …“). Neue Prüfung in `tests/live.js`. |
| JP2 | Niedrig: Scheiterte `kickoff`, ging es sofort mit `weiterUI()` in denselben Tag. Es kamen zwei Fehlermeldungen, und dein Spiel lief womöglich ohne Konferenz. | ✅ behoben: Bei einem Fehler bleibt der Vorbericht stehen. |
| JP3 | Niedrig: `tests/seed-seite.js` beachtete die Schalter „Neue Regeln ausprobieren“ nicht. Mit einem Schalter an meldeten D und E falsch einen anderen Verlauf, und das Spiel der Seite lief danach ohne Schalter weiter. | ✅ behoben: `experimenteAnwenden()` nach jedem Aufbau und beim Zurückholen |
| JP4 | Niedrig: Lief `seed-seite` vom Startbildschirm aus, blieb das Testspiel stehen. | ✅ behoben: Zurück zum Startbildschirm, ohne Spielstand |
| JP5 | Kleinigkeit: Ein wartendes Speichern (gepackter Modus) schrieb nach dem Test die Testwelt. | ✅ behoben: Der Timer wird vorher gelöscht. |
| JP6 | Kleinigkeit: Reiter und Platz-Merker kamen nach dem Test nicht zurück. | ✅ behoben (`TAB`, `PLATZ_J`). Letztes Spiel, Vergleich und Tour bleiben weg; die Seitentests stellen sie selbst ein. |
| JP7 | Kleinigkeit: Beim zweiten Versuch eines Tages kommt die Meldung „Der Mannschaftsarzt spritzt … fit“ doppelt. | offen, bewusst: nur im Fehlerfall |
| JP8 | Kleinigkeit: Ein Fehler beim Speichern im Rückweg hätte Zeichnen und Fortsetzen übersprungen. | ✅ behoben: eigenes `try` |

**Fuzz-Lauf (14.12.):** `tests/fuzz-karrieren.js` lief zum ersten Mal, über einen Nachbau für Edge. Es waren 13 Vereine mit je zwei Saisons und zufälligen Aktionen, dazu die Datenprüfungen jedes Tages und Texte ohne `undefined`/`NaN`. Ergebnis: keine Fehler, keine Seitenfehler. Aufgefallen ist St. Pauli: Nach Verkäufen standen nur 7 Spieler im Kader, die Mannschaft trat 7 gegen 11 an, und keine Erinnerung warnte. Neu (vorläufig): Am Spieltag erinnert das Spiel, wenn weniger als elf Spieler einsatzfähig sind („Zum Transfermarkt“). Die Prüfung steht in `tests/erinnerungen.js`.
## JQ. Prüfung von 51e7bb8 (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- Ein ausgefallener Tag wirkt wie ein Tag ohne Spiele. Finanzen, Verletzungen und Fristen laufen in `taeglich` weiter.
- Die Konferenz wird mit leerer Liste nicht geöffnet.
- Den Europapokal holt `euNachholen` nach.
- Das Saisonende hängt nicht daran, dass alle Spiele gespielt sind.
- Zur neuen Erinnerung:
  - Testspiele, Liga-Sperren an Pokaltagen und verliehene Spieler zählen richtig.
  - Die Spiel-Engine wählt aus derselben Menge.
  - Vereinslose lassen sich auch außerhalb des Transferfensters holen.

| Nr. | Fund | Stand |
|---|---|---|
| JQ1 | Mittel, Rückschritt durch JP2: Scheiterte der Abschluss eines Spieltags, blieb der Vorbericht stehen. Ein zweiter Klick („Sofort berechnen“ oder „Live“) rechnete den Tag noch einmal; Ergebnisse, Tabelle und Finanzen kamen doppelt. | ✅ behoben: `kickoff` und `kickoffLive` prüfen zuerst, ob der Tag schon eingetragen ist, und gehen dann weiter wie früher. Scheitert `kickoff`, nachdem schon etwas eingetragen ist, geht es ebenfalls weiter. Neue Prüfung in `tests/live.js`, die auf dem alten Stand rot ist. |
| JQ2 | Mittel: Fällt ein Spieltag aus, fehlen seine Spiele für immer. Ohne gespielte Liga gibt es keine Relegation (dein Relegationsspiel wird zum Saisonende still simuliert), und Aufstiegsprämie sowie Platzsturm-Karte stimmen nicht. Ein Pokal bleibt hängen, und bei geteilter Runde scheiden die Sieger des ausgefallenen Tags aus. Nur der Europapokal hat `euNachholen`. | offen, bewusst (vorläufig): Der Ausfall tritt nur ein, wenn derselbe Spieltag zweimal an einem Programmfehler scheitert. Vor JO3 fiel er beim ersten Mal still aus, jetzt mit Meldung. Ein Nachholen hätte vermutlich denselben Fehler. Kommt der Fall vor, ist der Programmfehler zu beheben. |
| JQ3 | Niedrig: Der Merker für den ersten Fehler galt über das Laden hinweg und wurde nach Erfolg nicht gelöscht. Das gescheiterte Fortsetzen eines Live-Spiels verbrauchte still den ersten Versuch. | ✅ behoben: Schlüssel mit `STAND_NR`, gelöscht nach Erfolg und nach dem Fortsetzen. |
| JQ4 | Niedrig: Der Ausfall stand nur als neutrale Meldung in der Post. | ✅ behoben: rote Meldung und Hinweis am unteren Rand |
| JQ5 | Niedrig: Die neue Erinnerung teilte sich die Art „aufstellung“. Abschalten der Startelf-Erinnerung schaltete sie mit ab. Zugleich sagte die Startelf-Erinnerung „stellt automatisch Ersatz auf“, was bei unter elf Spielern nicht stimmt. | ✅ behoben: eigene Art „kader“ („Zu wenige Spieler für eine Elf“ in `daten/regeln.js`), einzeln abschaltbar. Der Satz zum Ersatz entfällt, wenn weniger als elf Spieler einsatzfähig sind. Sie bleibt ein 💡-Hinweis und hält „Weiter“ nicht an (vorläufig). |
| JQ6 | Niedrig: Verletzte, die der Arzt vor wichtigen Spielen fit spritzt, zählten als nicht einsatzfähig. An Europapokal-Abenden zählen Spieler ohne UEFA-Meldung nicht, und „Zum Transfermarkt“ hilft dann nicht. | ✅ teilweise: Wer fit gespritzt werden kann, zählt mit. Der Europapokal-Fall bleibt (die Warnung stimmt, nur der Knopf hilft wenig). |
| JQ7 | Kleinigkeit: Ein Fehler in `kartenAuto` vor dem `try` blockierte „Weiter“ weiter für immer. | ✅ behoben: eigenes `try`, die Karte hält den Spieltag nicht auf. |

**Zweiter Fuzz-Lauf (Versatz 5000, Seeds 6000 bis 6050):** 13 Vereine mit je zwei Saisons, keine Fehler, keine Seitenfehler.
## JR. Prüfung von 43d7c33 (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieb die Sperre aus JQ1. Alle Spiele eines Tages entstehen in einer Vorbereitung, also ist nach „eingetragen“ kein Spiel mehr offen. Vorbericht und Testspiel-Vorbericht setzen ohnehin einen ungespielten Tag voraus. Die neue Art „kader“ behandeln Menü, Stufe „Schwer“ (bei neuen Spielen), Hinweisfenster und Tests allgemein.

| Nr. | Fund | Stand |
|---|---|---|
| JR1 | Mittel, Rückschritt durch JQ6: Leicht Verletzte, die der Arzt fit spritzen könnte, zählten immer als einsatzfähig. Der Arzt spritzt aber nur vor wichtigen Spielen (ab Pokalrunde 3, Supercup, Relegation, K.-o.-Spiele im Europapokal) und nur Stammkräfte. Am häufigsten Fall, einem Ligaspiel mit 9 Gesunden und 2 leicht Verletzten, blieb die Warnung weg. | ✅ behoben: Gezählt wird wieder wie bei der Aufstellung (`avail`). Wer gespritzt werden könnte, nennt nur der Text („dazu 2 leicht verletzte, die der Arzt vor wichtigen Spielen fit spritzen kann“). |
| JR2 | Niedrig: Ein Gesperrter mit leichter Verletzung zählte mit. | ✅ behoben (wie JR1; im Text nur ohne Sperre und Länderspiel) |
| JR3 | Niedrig: Der Hinweis „Spieltag fällt aus“ am unteren Rand wird meist gleich von „n Tage weiter“ überschrieben. | offen, bewusst: Die rote Meldung in der Post bleibt. |
| JR4 | Niedrig: Neue Erinnerungsarten erschienen in alten Spielständen auf einer Stufe ohne Erinnerungen („Schwer“). | ✅ behoben: `erinnerungenUmstellen()` (js/kalender.js) läuft auf allen Ladewegen. Es schaltet dort unbekannte Arten aus und merkt sich die bekannten. Was der Spieler selbst wieder einschaltet, bleibt an. Neue Prüfung in `tests/erinnerungen.js`. |
| JR5 | Kleinigkeit: Der Vorbericht sagte auch bei unter elf Spielern „werden automatisch ersetzt“. | ✅ behoben: dann „für eine volle Elf fehlen Spieler“ |
| JR6 | Kleinigkeit: Der neue Test deckt nur die Sperre ab, nicht den Weg über den Fehler im Abschluss. | offen, bewusst |
**Fuzz-Befund nach JR (14.12.):** Lange Karrieren (fünf Saisons, Versatz 9000) fanden bei Freiburg (Seed 10006) nach dem Saisonwechsel ein abgelaufenes Angebot. Ursache: Der erste Tag jeder Saison läuft ohne die tägliche Routine (`newSeason`, dann `break` in `weiter`). Ein Angebot mit Frist 30. Juni stand deshalb bis zum 2. Juli in der Liste und ließ sich am 1. Juli noch annehmen. ✅ behoben in `newSeasonLauf` (js/saison.js): Nach dem Verschieben der Fristen gehen abgelaufene Angebote, sie zählen wie abgelehnt. Neue Prüfung in `tests/sommer.js`, die auf dem alten Stand rot ist.
## JS. Prüfung von 089a842 und 4bb1f7a, dazu der erste Tag jeder Saison (popolupo, Prüf-Agent nur lesend)

Der erste Tag jeder neuen Saison (1. Juli) lief ohne Tagesroutine: In `weiter` folgte auf `newSeason()` sofort `break`. Seit 4bb1f7a ist bekannt, dass dadurch abgelaufene Angebote stehen blieben. Die Prüfung fand mehr.

Ohne Befund blieben:
- `versprechenAngebot` beim Saisonwechsel;
- Fristen, die `fristenSaisonwechsel` verschiebt (alle mit `>`, `>=`, `<=` verglichen, nie mit `===`);
- was `newSeasonLauf` schon erledigt (`wechselVollziehen`, `leiheEnde`, `lizenzNachweis`, Finanzbuchungen);
- `erinnerungenUmstellen` auf allen drei Ladewegen.

| Nr. | Fund | Stand |
|---|---|---|
| JS1 | Hoch, älter: „Trainingsauftakt eine Woche früher“ lag 2026 bis 2028 und ab 2031 vor dem 1. Juli, 2030 genau auf dem 1. Juli. Er kam also nie. Folgen: Die Mannschaft blieb in den letzten 60 Tagen im Laufplan. `imUrlaub()` stimmte, sodass etwa 8 Wochen lang für alle Spieler kein Training lief. Es gab keinen Leistungstest, keine Integration der Neuzugänge und im nächsten Jahr keinen Urlaub. | ✅ behoben (vorläufig): Der Auftakt ist frühestens am 2. Juli (Tag 1). Läuft der Urlaub über den Termin hinaus, kommt der Auftakt danach, vor der Schlussphase der Saison. Der Leistungstest folgt dem tatsächlichen Auftakt. Neue Prüfung in `tests/sommer.js`, die auf dem alten Stand rot ist. |
| JS2 | Mittel: Fiel der 1. Juli auf einen Montag (2030, 2041), entfiel die ganze Wochenroutine einmal. Betroffen waren Markt (erste Woche des Sommerfensters), Scouting, Verträge, Berater, Kabine, Jugend, Zweite, Fans, Presse, Vorstand, Ereigniskarten und Monatsstatistik. | ✅ behoben: Nach `newSeason()` läuft `tagBeginn` für den 1. Juli wie für jeden Tag. Nur `finanzenTag` entfällt an Tag 0, denn Monatsabschluss, Raten und Unterhalt bucht schon der Saisonwechsel. |
| JS3 | Niedrig: Jede Saison fehlte der 1. Juli bei den täglichen Zählern: Verletzungen, Urlaubstage, Tageswerte, Krankheitswürfe. | ✅ behoben (wie JS2) |
| JS4 | Niedrig: Monatliche Wirkungen für Juli fehlten: Fan-Abzug bei umstrittenem Sponsor, Rückgang des Werbewerts. | ✅ behoben (wie JS2). `kiInsolvenzPruefen` hängt an `finanzenTag` und bleibt für Juli aus, wie vorher. |
| JS5 | Niedrig: Die Bereinigung aus 4bb1f7a lief vor dem Abgleich mit dem Kader. Ging ein Spieler mit Versprechen „Wechsel“ zum Saisonwechsel und war sein Angebot am 30. Juni abgelaufen, galt das Versprechen als gebrochen. | ✅ behoben: `newSeasonLauf` entfernt nur still die Angebote für gegangene Spieler. Den Rest erledigt die Tagesroutine des 1. Juli. |
| JS6 | Mittel: „Mitwachsend“ wechselt mit der Pro-Lizenz auf „Schwer“. Beim nächsten Laden hätte `erinnerungenUmstellen` nur „kader“ abgeschaltet. | ✅ behoben: Bei „mitwachsend“ schaltet das Laden nie ab. Auf allen Stufen mit Erinnerungen bleibt der Stand beim Laden unberührt. Ein erster Versuch, `bekannt` immer zu schreiben, machte den Rundlauf in `seed-seite` rot; der Test fing das. |
| JS7 | Niedrig: Neue Spiele auf „Schwer“ galten beim ersten Laden als alte Stände. | ✅ behoben: `stufeAnwenden` merkt die bekannten Arten. |
| JS8 | Kleinigkeit: Der Hinweis auf gespritzte Spieler kommt nur bei Arzt-Automatik. Die Regel „nur Stammkräfte“ fehlt im Text. | ✅ behoben (15.12.): Mit Arzt-Automatik werden nur Stammkräfte mit kurzer Verletzung gezählt, wie in `kiSpritzen`. Entscheidest du selbst, nennt die Erinnerung die Spieler, die du heute in der Medizin fit spritzen lassen kannst. Neue Prüfung in `tests/erinnerungen.js`; auf dem alten Stand rot. |
| JS9 | Kleinigkeit: Der Test in `tests/sommer.js` konnte einen Spieler mit auslaufendem Vertrag nehmen und dann auch ohne die Korrektur grün sein. | ✅ behoben: Spieler mit Vertrag über die Saison hinaus |
## JT. Prüfung von d5c8ab6 (popolupo, Prüf-Agent nur lesend)

Seit JS kommt der Trainingsauftakt auch nach dem geplanten Termin, wenn der Urlaub darüber lief. Der 1. Juli läuft durch die Tagesroutine. Die Prüfung fand Folgefehler daraus.

Ohne Befund blieben:
- keine doppelten Buchungen oder Meldungen am 1. Juli;
- Zustand nach `newSeason` (Phase, Plan, Spielplan, Pokal und Europapokal sind neu, bevor die Tagesroutine läuft);
- alles, was an `d>0` oder am Vortag hängt;
- Computervereine beim späten Auftakt;
- `Math.max(1,…)` bei „Standard“ und „später“.

| Nr. | Fund | Stand |
|---|---|---|
| JT1 | Mittel, neu durch JS: Wird der Auftakt nach dem Auftakt noch verlegt (Sommerkarte im Training, Automatik, Jobwechsel), kam ein zweiter Auftakt mit zweitem Leistungstest. Die Tage dazwischen galten als Urlaub, ohne Entwicklung und ohne Testspiele. | ✅ behoben: Der Auftakt kommt einmal je Saison (`auftaktAm`). Neue Hilfsfunktion `auftaktIst(t)`: der tatsächliche Auftakt dieser Saison, sonst der geplante, bei Urlaub über den Termin der Tag, an dem er endet. `imUrlaub` und `sommerStatus` nutzen sie. |
| JT2 | Niedrig: Kam der Auftakt zwei oder mehr Tage zu spät, lief ein Leistungstest mitten im Urlaub und ein zweiter nach dem Auftakt. | ✅ behoben: Der Leistungstest folgt nur dem tatsächlichen Auftakt. Ältere Spielstände ohne `auftaktAm` testen wie geplant, wenn der Auftakt schon war. |
| JT3 | Niedrig: Spielstände von vor JS mit „früher“ hatten die ganze Saison „Urlaub fertig“. Beim Laden kam mitten in der Saison ein Auftakt mit Meldung, Neuzugangs-Liste und Leistungstest. | ✅ behoben, mit JU1 ersetzt: Die stille Nachholung im Tageslauf (über 28 Tage) ist entfallen; das erledigt jetzt `auftaktUmstellen` beim Laden. |
| JT4 | Niedrig: Halt, Kalender, Tagestext, Vorschau, Trainingsszene, Testspieltage, Vorbereitungswochen, Karten, Lizenzpunkte und die Meldung zum Saisonstart nutzten den geplanten Tag, nicht den tatsächlichen. | ✅ behoben: Alle nutzen `auftaktIst`. Nur der Auslöser in `taeglich` und die Rückkehr von Turnierspielern (`wettbewerbe.js`) bleiben beim Plan. |
| JT5 | Kleinigkeit: „eine Woche früher“ heißt wegen des 2. Juli oft weniger als eine Woche (2028 nur einen Tag). | ✅ behoben: Die Knöpfe heißen „früher“, „Standard“ und „später“, jeweils mit dem Datum (diese Saison, solange der Auftakt noch nicht war, sonst die nächste). |
| JT6 | Kleinigkeit: Am 1. Juli kamen zwei Bündel Stabsmeldungen (Saisonwechsel und Tagesroutine). | ✅ behoben: ein Bündel; bei einem Fehler im Saisonwechsel wird wie vorher sofort gemeldet. |
| JT7 | Kleinigkeit: Kommentare in `finanzen.js` und `saison.js` sagten noch, der 1. Juli laufe nie durch `taeglich`. | ✅ behoben |
## JU. Prüfung von 55933bd (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- die Vorhersage `max(Plan, heute + Resturlaub)` nach `sommerTag`;
- die Halte (kein doppelter, kein fehlender);
- die Phasen „end“ und „sommer“;
- Aufrufe ohne Verein;
- die Reihenfolge in `taeglich`;
- alle umgestellten Aufrufstellen;
- die Sperre gegen einen zweiten Auftakt bei Jobwechsel, neuem Spiel und Auf- oder Abstieg;
- `planFuer` in `auftaktDatum`, das ohne Zufall und ohne Nebenwirkung rechnet;
- das Stabsbündel am 1. Juli.

| Nr. | Fund | Stand |
|---|---|---|
| JU1 | Mittel: Die stille Nachholung aus JT3 galt nur bis zur Schlussphase. Alte Stände, die von April bis Juni geladen wurden, behielten den Fehler aus JS1: Laufplan, kein Training, keine Entwicklung für alle Spieler, kein Urlaub. | ✅ behoben: Neue Funktion `auftaktUmstellen()` läuft auf allen drei Ladewegen. Sie trägt bei Ständen ohne `auftaktAm` den Auftakt still nach: Hing ein Verein fest (Urlaub fertig nach dem Termin, kein Saisonend-Urlaub angesetzt), kommt der Auftakt am geplanten Tag. War er schon, wird er eingetragen. Die Nachholung im Tageslauf ist entfallen, `RSO.auftaktSpaetMax` gestrichen. |
| JU2 | Niedrig: Vor `sommerTag` des Tages lag die Vorhersage einen Tag zu spät. Betroffen waren die Meldung zum Saisonstart und Testspielanfragen in der verlängerten Urlaubszeit. | ✅ behoben: Das Urlaubsende wird absolut gemerkt (`t.urlaubEnde`, gesetzt beim Urlaubsbeginn und in `setUrlaub`). `urlaubEndeTag(t)` rechnet daraus; alte Stände rechnen ab heute. |
| JU3 | Niedrig: Alte Stände ohne `auftaktAm` hatten JT1, JT2 und JT4 noch für die laufende Vorbereitung. | ✅ behoben (wie JU1) |
| JU4 | Niedrig: Stände, die innerhalb von 28 Tagen nach dem Termin geladen wurden, bekamen einen lauten Auftakt mit Meldung und Leistungstest. | ✅ behoben (wie JU1, immer still) |
| JU5 | Niedrig: Der Test in `tests/sommer.js` war zu großzügig. | ✅ behoben: Neue Prüfung für 2026 („früher“ ergibt Tag 1). Halt „Trainingsauftakt“ nur am tatsächlichen Tag. Verlegt an Tag 3, Plan danach Tag 11. Neue Prüfung für die Umstellung beim Laden. |
| JU6 | Kleinigkeit: Die Knöpfe ignorierten einen laufenden Urlaub. Bei Automatik war der eigene Versatz markiert. | ✅ behoben: Das Datum berücksichtigt das Urlaubsende, bei Automatik ist „Standard“ markiert. |
| JU7 | Kleinigkeit, älter: Wird der Auftakt auf einen schon vergangenen Tag verlegt, zeigen die Anzeigen den vergangenen Tag; der Auftakt kommt am nächsten Tag. | offen, bewusst: Ein Versuch („kommt morgen“) machte `tests/testspiele.js` (4) und `tests/erinnerungen.js` (1) rot. Diese Tests setzen den Tag direkt ohne Auftakt. |
## JV. Prüfung von 38be7c0 und 8507a12 (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- die Ladereihenfolge: `auftaktUmstellen` liest nur Felder aus dem Stand und läuft auf allen Ladewegen, beliebig oft ohne weitere Wirkung;
- aktuelle Stände in späteren Saisons und in den Phasen „end“ und „sommer“;
- `urlaubEnde` beim Urlaubsbeginn, in `setUrlaub` und über den Saisonwechsel (absolut, braucht keine Verschiebung);
- das Speichern: Der ganze Stand geht durch `JSON.stringify`, es gibt keine Feldliste, also werden `urlaubEnde` und `auftaktAm` mitgespeichert;
- der Leistungstest bei neuem Spiel, Jobwechsel und Laden am Auftakttag;
- die Ersatzfunktionen im Test laufen in eigenem Kontext;
- 38be7c0.

| Nr. | Fund | Stand |
|---|---|---|
| JV1 | Mittel: `auftaktUmstellen` traf auch aktuelle Stände in der ersten Saison eines neuen Spiels. Wurde dort der Auftakt vor dem ersten Termin auf heute oder früher verlegt und dann neu geladen, kam er still: ohne Meldung, ohne Halt, ohne Leistungstest. Ohne Neuladen war er laut, also derselbe Spielverlauf mit und ohne Laden verschieden. | ✅ behoben: Neue Marke `S.auftaktNeu`, gesetzt von `buildWorld` und von der Umstellung selbst. Umgestellt werden nur Stände ohne Marke. |
| JV2 | Niedrig: Ein Urlaub über den 1. Juli hinterlässt ein altes `urlaubAb`. Ein alter, festhängender Verein mit diesem Wert wurde übersprungen. | ✅ behoben: Übersprungen wird nur ein offener Saisonend-Urlaub (`urlaubAb` ohne „fertig“). |
| JV3 | Niedrig: Alte Stände, die in Saisonbilanz oder Sommerpause geladen wurden, behielten den festhängenden Verein: kein Urlaub, Saisonbelastung nicht abgebaut. | ✅ behoben: Auch dort wird umgestellt (fertig ohne angesetzten Urlaub). Der Saisonend-Urlaub kann dann beginnen. |
| JV4 | Kleinigkeit: Ein Auftakt, der vor einem später verlegten Termin schon war, wurde auf gestern gesetzt. Die automatischen Testspiele zählten frühere Testspiele dann nicht mit. | ✅ behoben: Tag 0 |
| JV5 | Niedrig: Der Test setzte `urlaubEnde` von Hand, das Merken in `sommerTag` und `setUrlaub` war ungeprüft. | ✅ behoben: Neue Prüfung; rot, wenn `sommerTag` es nicht setzt. |
| JV6 | Kleinigkeit: Die Prüfung der Umstellung war schwach, unter anderem fehlte „aktueller Stand bleibt unberührt“. | ✅ behoben: Die Prüfung umfasst jetzt einen Stand mit Marke; rot, wenn die Marke nicht beachtet wird. |
## JW. Gesamtprüfung von Sommerurlaub und Trainingsauftakt auf 976ebac (popolupo, Prüf-Agent nur lesend)

Geprüft wurden alle Zustände und Übergänge je Verein (Laufplan, Saison, Urlaub angesetzt, Urlaub, Urlaub fertig), dazu Saisonwechsel, Jobwechsel, Auf- und Abstieg zwischen 3. Liga und Regionalliga, Automatik, neues Spiel und Laden in jeder Phase.

Ohne Befund blieben:
- ein Auftakt je Saison;
- die Vorhersage für Halt, Kalender, Tagestext, Vorschau und Sommerkarte;
- jeder Urlaub beginnt und endet;
- Relegation 2./3. Liga für den Zweitligisten, Europapokal- und Pokalfinale;
- `auftaktUmstellen` auf allen Ladewegen;
- alle anderen Leser von `urlaub`, `urlaubFertig`, `imUrlaub()` und `sommerStatus()`.

| Nr. | Fund | Stand |
|---|---|---|
| JW1 | Mittel: Der 16. der 1. Liga und der Relegationskandidat der 3. Liga gingen zwei Tage vor der Relegation in den Urlaub. `spielendeAm` kannte Relegationsteilnehmer erst, wenn beide Ligen fertig waren, und die 2. Liga endet einen Tag später. In der Relegation dann kein Training, Kondition sinkt, Entwicklung aller Spieler angehalten. | ✅ behoben: Wer schon feststeht, zählt an den Relegationstagen als spielend. Neue Prüfung in `tests/sommer.js`; auf dem alten Stand rot (zwei Vereine im Urlaub an Tag 334). |
| JW2 | Hoch, selten: Kam die erste Mannschaft in die 3. Liga, musste die eigene Zweitmannschaft in die Regionalliga. Es gab keine Entlassung. Der Kader wurde frei, der Verein war inaktiv, und Büro und Wochenroutine brachen ab (`table(4)`). Solche Vereine standen auch in den Jobangeboten. Umgekehrt wurde der beste Absteiger der 3. Liga entlassen, obwohl er wegen der Zweitmannschaft drin blieb. | ✅ behoben: Neue Funktion `ligenNaechste(sm)` (wettbewerbe.js) rechnet die Ligen der nächsten Saison zum Saisonende vor, wie `newSeasonLauf` und `zweiteRegeln`. Entlassung und Jobangebote nutzen sie. Zwei neue Prüfungen: Probelauf gleich echtem Saisonwechsel; konstruierter Fall Hoffenheim II. |
| JW3 | Niedrig: Testspiele und Trainingslager konnten in Urlaub oder Laufplan fallen: am Saisonende nach dem letzten Pflichtspiel, oder wenn der Auftakt nach der Buchung nach hinten verlegt oder der Urlaub verlängert wurde. | ✅ behoben: Nach dem letzten Pflichtspiel der Saison sind keine Testspieltage mehr wählbar. Liegt ein angesetztes Testspiel oder Trainingslager vor dem neuen Termin, lassen sich Auftakt und Urlaub nicht dahinter verlegen; ein Hinweis sagt, was zuerst abzusagen ist (`auftaktKonflikt`). Neue Prüfung; auf dem alten Stand rot. |
| JW4 | Niedrig: Zweimal `setUrlaub` während des Urlaubs konnte ihn über vier Wochen strecken. | ✅ behoben: Gesamt = schon genommen + Rest |
| JW5 | Niedrig: Sommerkarte und Checkliste zeigten die Wahl, nicht den laufenden Urlaub (etwa nach Jobwechsel im Sommer). | ✅ behoben: `urlaubWochenIst(t)` |
| JW6 | Kleinigkeit: Ein alter Stand, am letzten Sommertag geladen, ließ den Sommerurlaub aus. | ✅ behoben: In der Sommerpause beginnt der Urlaub bei der Umstellung sofort. |
| JW7 | Kleinigkeit: Stände vom 14.12. (55933bd bis 8507a12) haben `auftaktAm`, aber keine Marke, und werden einmal umgestellt. | offen, bewusst: betrifft nur Teststände eines Tages |
| JW8 | Kleinigkeit: Das Datum auf der Sommerkarte übersah einen angesetzten, noch nicht begonnenen Urlaub. | ✅ behoben |
| JW9 | Kleinigkeit: Wochenleiste im Büro und Trainingsvorschau zeigten Urlaub und Laufplan verschieden. | ✅ behoben: gemeinsame Funktion `urlaubArt(t,d)` |
## JX. Prüfung von 7b2ca39 (Prüfung JW) (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- `ligenNaechste` ist genau gleich wie `newSeasonLauf` mit `zweiteRegeln`: Reihenfolge, Tausch nach der Relegation und der Durchlauf der Zweitmannschaften.
- Zeitpunkt von `mkJobs`.
- Die Relegationsteilnehmer stehen fest, sobald ihre Liga fertig ist, und kein Relegationstag fällt auf einen Spieltag.
- Die Caches.
- `testspielTage` schließt keinen gültigen Tag aus.
- Der Zustand wird beim Sperren vollständig zurückgesetzt.
- `toast` gibt es überall, wo es gebraucht wird.

| Nr. | Fund | Stand |
|---|---|---|
| JX1 | Mittel: Der Hinweis der Sperre verlangte eine Absage („Sag es zuerst ab“), aber Testspiele und Trainingslager lassen sich im Spiel nicht absagen. | ✅ behoben: Der Hinweis nennt nur die Grenze („Der Trainingsauftakt kann nicht dahinter liegen.“, „Der Urlaub muss vorher enden.“). |
| JX2 | Mittel, selten: Ein Absteiger aus der 3. Liga, der drin bleibt, weil eine Zweitmannschaft runter muss, wurde nicht mehr entlassen. Saisonbilanz, Szene „Abgestiegen“, Ruf, Sponsoren, Präsidentenwahl, Mitwachsend und Trainerruf behandelten ihn aber weiter als Absteiger. | ✅ behoben: `ligenFolge(sm)` (wettbewerbe.js) legt zum Saisonende `sm.bleibt`, `sm.zweiteRunter` und `sm.naechste` fest. `abgestiegen(sm,id)` gilt in allen Lesern. Die Saisonbilanz nennt den Grund („Zweite Mannschaften dürfen nicht in derselben Liga spielen wie die erste: … muss eine Liga tiefer, dafür bleibt … drin“). Neue Prüfung im konstruierten Fall Hoffenheim II. Die Klassenerhalt-Prämie bleibt aus, wie bei EI2. |
| JX3 | Niedrig: Die Automatik für den Sommer umging die Sperre. Mit einem Konflikt war außerdem jede Änderung gesperrt, auch „früher“. | ✅ behoben: `auftaktSperre(vorher,…)` sperrt nur, wenn der Auftakt später käme. Sie gilt für Urlaub, Auftakt, das Einschalten der Automatik und „Alles selbst machen“ (dabei bleibt die Sommerplanung bei der Automatik). Neue Prüfung: auf dem alten Stand rot (Hinweis mit „Sag es zuerst ab“, früher gesperrt, Automatik an). |
| JX4 | Niedrig: Einen Tag lang (So 23.5.) zeigt die Trainingsvorschau für einen schon feststehenden Relegationsteilnehmer „Spiel“, das Büro noch „kein Gegner“. | offen, bewusst: einen Tag, danach stimmen beide |
| JX5 | Kleinigkeit: `spielendeAm` baute an Relegationstagen bei jedem Aufruf Tabellen. | ✅ behoben: Die Tabellen kommen erst, wenn eine der beiden Ligen fertig ist. |
| JX6 | Kleinigkeit: Ein Urlaub, der kürzer gewählt wird als schon genommen, zeigte weiter die längere Wahl ohne Erklärung. | ✅ behoben: Hinweis „Die Mannschaft hatte schon … Tage Urlaub. Er endet morgen.“ |
| JX7 | Kleinigkeit: Nach dem Urlaub zeigten Büro und Vorschau im Juli bis zum Auftakt „Urlaub“, die Sommerkarte „Laufplan“. | ✅ behoben: nach dem Urlaub „Laufplan“, auch im Juli und nach einem laufenden Urlaub in der Sommerpause |
| JX8 | Kleinigkeit: Ein alter Stand, in der Sommerpause geladen, meldet beim Laden „Die Mannschaft geht in den Urlaub“. | offen, bewusst: Die Meldung stimmt, der Urlaub beginnt in dem Moment. |
| JX9 | Kleinigkeit: Nach dem letzten Pflichtspiel nannte die Testspielkarte als Grund „Abstand zu Pflichtspielen“. | ✅ behoben: „Die Saison geht zu Ende: Nach dem letzten Pflichtspiel beginnt der Urlaub …“ |
## JY. Prüfung von 5869bcc (Spielerfenster) und 1156a39 (Prüfung JX) (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- Akte und Handlung in allen Zweigen (Leihe, vereinbarter Wechsel, geschützter Stammspieler, Ausland, gesperrt).
- Ids im Fenster, Tour und Quests, Wahl-Bausteine, Beziehung, Treffen und Scouting aus der Akte.
- CSS von Jugend und Zweite, schmale Fenster, Barrierefreiheit (Fokus, verborgene Teile).
- `ligenFolge` am richtigen Zeitpunkt.
- `abgestiegen` ist gleichwertig zu allen ersetzten Bedingungen.
- Kein Leser des Abstiegs fehlt, kein anderer Weg verschiebt den Auftakt.
- `urlaubArt`.

| Nr. | Fund | Stand |
|---|---|---|
| JY1 | Mittel (Test): `tests/ui-zwei-saisons.js` klickte an drei weiteren Stellen auf Knöpfe in verborgenen Teilen: Gespräch, Rolle und Tribüne, Umschulung. | ✅ behoben: vorher `akteTeil(…)` (hier nicht gelaufen, Playwright) |
| JY2 | Mittel: Knöpfe mit Ziel öffneten das Fenster beim Überblick, das Ziel war verborgen. Betroffen: „Zum Gespräch“, die Kabinenliste, Einzeltraining („Ändern in der Spielerkarte“) und „Zurück zur Spielerkarte“ aus dem Gespräch. | ✅ behoben: `openP(id, teil)`. Gespräch, Kabine und „Zurück“ öffnen die Stimmung, Einzeltraining das Profil. In der Kader-Ansicht gilt der Teil auch. Neue Prüfungen in `tests/spielerfenster-seite.js`. |
| JY3 | Mittel: Die Spaltentrennung im Angebot griff nicht. Das „Vertrag mit ihm“ mit ⓘ ist inline, `break-before` wirkt dort nicht. Beim Vorvertrag rutschte der Vertrag nach links, sonst Tausch oder Weiterverkauf nach rechts. | ✅ behoben: Ablöse (`.pk-ab`) und Vertrag (`.pk-vt`) sind je ein Block in einem Raster. Neue Prüfung: Ablöse, Tausch und Weiterverkauf links, Vertrag oben rechts. |
| JY4 | Mittel: Die Sperre aus JX3 ließ sich umgehen. `darf()` schaltet die Automatik vor dem Vergleich ab, dadurch galt ein gespeichertes „später“ wieder, ohne Prüfung. | ✅ behoben: Der alte Auftakt wird vor `darf()` gelesen, bei Ablehnung ist die Automatik wieder an. Neue Prüfung in `tests/sommer.js`, auf dem alten Stand rot. |
| JY5 | Niedrig: Tagestext im Büro und Kopf im Training sagten „Urlaub“, die Wochenleiste „Laufplan“. | ✅ behoben: „Laufplan bis zum Trainingsauftakt am …“, in der Sommerpause „Laufplan bis zur neuen Saison“, Kopf „Heute: Laufplan“. Der Sommerurlaub nennt sein eigenes Ende. |
| JY6 | Niedrig: Der Trainerruf der Computer-Trainer zählte die verlorene Relegation nicht als Abstieg. | ✅ behoben: auch dort `abgestiegen()` |
| JY7 | Frage: Ein Verein, der wegen einer Zweitmannschaft drin bleibt, hat sein Ziel nach Tabellenplatz trotzdem verfehlt (Vertrauen, Saisonziel). | offen, bewusst (vorläufig): Das Ziel gilt dem Platz, der Klassenerhalt kam durch Glück. Wie EI2. |
| JY8 | Niedrig: Bei Spielern aus dem Ausland landete das ⓘ zur Stärke an der Überschrift „Profil“ in einem verborgenen Teil. | ✅ behoben: Ein Teil der Akte ist die Grenze für `erklaerungenFalten`, ohne Überschrift steht das ⓘ an Ort und Stelle. |
| JY9 | Kleinigkeit: Aufgeklapptes „Verleihen“ ließ den Vertrag in die andere Spalte springen. | ✅ behoben: Die Handlung hat feste Spalten, links Wechsel und Verleihen, rechts der Vertrag. |
| JY10 | Kleinigkeit: Text „Die Saison geht zu Ende“ für einen Verein, der noch in die Relegation kommen kann. Das ist dasselbe Fenster wie JX4. | offen, bewusst |
## JZ. Prüfung von 5bdc035 (Prüfung JY) (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- Die Blöcke im Angebot sind in allen Zweigen ausgeglichen (Vorvertrag, vereinbarte Ablöse, Ausland, vereinslos).
- Das Angebot gibt es nur im Fenster. Keine Regel und kein Skript hängt an direkten Kindern von `.form`.
- `openP(id, teil)`: Kein Aufruf gibt aus Versehen einen zweiten Wert mit, `PK_OV.next` bleibt nirgends stehen. Die Teile `stimmung` und `profil` gibt es auch in der Kader-Ansicht.
- `auftaktIst` vor `darf()` wirft nicht. Ist der Bereich gesperrt, bleibt die Automatik unverändert.
- `tagesText` wird nur mit dem heutigen Tag aufgerufen.
- Der Halt in `erklaerungenFalten` greift nur bei Spielern aus dem Ausland.

| Nr. | Fund | Stand |
|---|---|---|
| JZ1 | Mittel: Mit „Prämien und Klauseln“ (bleibt für die Sitzung offen) wurde die Vertragsspalte etwa 810 px lang. Der vereinslose Spieler hatte nur noch eine Spalte, das Fenster rollte, „Verpflichten“ lag unter dem Rand. | ✅ behoben: Prämien und Klauseln sind ein eigener Block (`.vt-detail`), im Fenster eine eigene Spalte. Laufzeit und Knopf stehen im Abschluss-Block unter dem Vertrag. Beim fremden Spieler gibt es drei Spalten, die Akte rückt etwas zusammen, die Zahlenfelder im Angebot dürfen schrumpfen. Der vereinslose Spieler hat immer zwei Spalten. Gemessen bei 1280 × 860: fremder Spieler 801 px mit und ohne Prämien, vereinsloser Spieler 714 px. Neue Prüfungen in `tests/spielerfenster-seite.js`. |
| JZ2 | Niedrig: Mit Automatik zeigt die Sommerkarte Standard, eine ältere Wahl („später“, andere Wochen) bleibt gespeichert. Der erste Klick (`darf()` schaltet die Automatik ab) ließ sie still wieder gelten: Der Auftakt rückte ohne Hinweis eine Woche nach hinten. Mit Testspiel dazwischen wurde sogar ein kürzerer Urlaub abgelehnt. | ✅ behoben: War die Automatik an, fallen ältere Wahlen weg (`sommerOhneAuto`). Es gilt, was die Karte zeigte. Die Prüfung in `tests/sommer.js` deckt beide Fälle ab und ist auf dem alten Stand rot. |
| JZ3 | Niedrig, schon vorher da: Hinweise zur Ablöse landeten im ⓘ an „Vertrag mit ihm“ in der anderen Spalte. Betroffen waren „Das Transferfenster ist zu …“ und „Schlüsselspieler … unverkäuflich“. | ✅ behoben: Das geschlossene Transferfenster bleibt als Zeile sichtbar (`data-bleibt`). Andere Hinweise aus dem Ablöse-Block gehen an „Transferangebot“. Neue Prüfung mit einem Tag ohne offenes Fenster. |
## KA. Prüfung von 7bcea47 (Prüfung JZ) (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- Das Herausschneiden von `.vt-detail` (im Block steht kein weiteres `div`). Beide Aufrufer von `vertragFormular` und alle Leser der Felder.
- Die Rasterflächen in allen Zweigen (Verein oder vereinslos, Prämien offen oder zu). Die Reihenfolge unter 1001 px.
- `sommerOhneAuto`: Die Automatik schreibt `S.sommer` nie, ein laufender Urlaub steht in `t.urlaub`.
- `erklaerungenFalten` springt nur im Angebot zur Karte.
- Das `:has()` trifft nur fremde Vereinsspieler mit offenen Prämien.
- Die Prüfungen aus JZ sind auf 5bdc035 alle rot.

| Nr. | Fund | Stand |
|---|---|---|
| KA1 | Mittel: Bei geschlossenem Transferfenster blieb der lange Hinweis sichtbar, so war das Fenster mit Prämien 839 px hoch (gemessen, erlaubt 830). | ✅ behoben: Im Angebot an einen Vereinsspieler steht kurz „Das Transferfenster ist zu. Einigungen gelten ab …“. Der Satz zu Vereinslosen gehört nicht zu diesem Spieler. Neue Prüfung der Höhe an einem Tag ohne offenes Fenster. |
| KA2 | Mittel (geschätzt): Die schmalere Akte bei drei Spalten könnte die Tabellen quer rollen lassen. | geprüft, kein Fehler: Alle Teile der Akte wurden bei 1280 × 860 mit Prämien gemessen. Keine Tabelle rollt quer. Das Einzige mit Überlauf (`wahl-wert` im Teil „Verein“) läuft ohne Prämien genauso über. |
| KA3 | Niedrig: „Selbst machen“ auf der Sommerkarte (`lizenzAuto`) und „Alles selbst“ ließen die alte Sommerwahl wieder gelten, wie in JZ2. | ✅ behoben: Beide lassen `versatz` und `urlaub` fallen, wenn die Automatik an war. Bei einer Ablehnung kommt die alte Wahl zurück. Neue Prüfungen in `tests/sommer.js`. |
| KA4 | Niedrig (Test): Die Hälfte von JZ2 mit `urlaub` war ungeprüft. | ✅ behoben: `setAuftakt` mit altem Urlaub wird geprüft. Rot, wenn `delete s.urlaub` fehlt. |
| KA5 | Kleinigkeit: In der Kader-Karte dehnten sich gepaarte Prämienfelder mit unterschiedlich hoher Beschriftung. | ✅ behoben: `align-items:start` wie bei `.kd-karte .form`. |
| KA6 | Kleinigkeit (Test): `VT_DETAIL` und `S.tag` kamen nach einem Fehler im Seitentest nicht zurück. | ✅ behoben: Beide werden im `finally` zurückgesetzt. |
| KA7 | Kleinigkeit: Vorvertrag und vereinbarte Ablöse bekamen mit Prämien drei Spalten und eine schmale Akte, obwohl im Ablöse-Block nur ein kurzer Text steht. | ✅ behoben: Klasse `ab-kurz`. Der Text steht quer darüber, darunter Vertrag und Prämien in zwei Spalten, die Akte bleibt breit. Neue Prüfung mit einem Vorvertrag. |
| KA8 | Mittel, gefunden mit der neuen Prüfung zu KA7, schon seit 5869bcc da: Bei fremden Ergänzungsspielern, die ihr Verein abgeben würde, stand die Karte „Ausleihen“ unter dem Angebot. Das Fenster war 835 bis 843 px hoch, mit Prämien 943 bis 952 px. Der Test hatte nur starke Spieler gemessen. | ✅ behoben: „Ausleihen“ steht links unter der Akte und bleibt bei jedem Teil sichtbar. Gemessen 792 px mit und ohne Prämien, Vorvertrag 797 px. Neue Prüfung in `tests/spielerfenster-seite.js`. |
## KB. Prüfung von f562d4a (Prüfung KA) (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- `leiheKarte` ist bei jedem Aufruf gleich.
- Die Karte „Ausleihen“ kann nicht allein in der Handlung stehen.
- Eingebettete Karten erreichen den neuen Code nicht.
- Kein Rundgang, keine Kachel und kein Playwright-Test hängt an `.pk-handlung`.
- Die CSS-Reihenfolge und das `:has()` sind richtig.
- `ab-kurz` gibt es nie ohne Verein.
- `lizenzAuto` für andere Bereiche ist unverändert. `sommerOhneAuto` wird nur aus Klicks aufgerufen, nie beim Laden.
- Kein anderer Weg schaltet die Sommer-Automatik ab.
- `naechstesFenster` stimmt auch am Saisonende.

| Nr. | Fund | Stand |
|---|---|---|
| KB1 | Mittel: Bei jedem fremden Spieler in einer Leihe ist die Leihe-Karte die ganze Handlung. Sie wanderte unter die Akte, rechts blieb eine leere Spalte (gemessen 0 px). Gilt auch für eigene verliehene Spieler, deren Rückruf vereinbart ist. | ✅ behoben: Nur Spieler ohne Leihe, und nur wenn die Handlung danach nicht leer ist. Neue Prüfung mit einem ausgeliehenen fremden Spieler. |
| KB2 | Niedrig: „Selbst machen“ und „Alles selbst“ legten ohne frühere Wahl eine leere Sommerwahl an. Die Vorbereitung hielt „Urlaub und Trainingsauftakt“ dann für erledigt und erinnerte nicht mehr. | ✅ behoben: `sommerAutoAus` löscht `S.sommer`, wenn nach dem Wegfall nichts bleibt. Neue Prüfungen in `tests/sommer.js`. |
| KB3 | Mittel (geschätzt): Mit Lizenz steht in der Karte „Ausleihen“ der Hinweis zur Automatik. | ✅ gemessen und behoben: 820 bis 832 px, in jedem Teil der Akte. Die Karte unter der Akte ist jetzt kompakter (weniger Innenabstand, Hinweis kleiner): höchstens 829 px. Neue Prüfung mit B-Lizenz über alle Teile der Akte. |
| KB4 | Niedrig (geschätzt): Die vereinbarte Ablöse mit Prämien war nicht gemessen. | ✅ gemessen und behoben: Gestapelt (Text quer darüber, aus KA7) waren es 826 px mit Freiburg und 834 px mit Bayern. Mit dem Text links über dem Vertrag waren es sogar 854 px. Mit Prämien gelten deshalb auch für Vorvertrag und vereinbarte Ablöse die drei Spalten wie sonst: 778 px, Vorvertrag 793 px. Ohne Prämien bleibt der kurze Text quer darüber (Vorvertrag 688 px). Neue Prüfungen für beide Fälle. |
| KB5 | Niedrig (Test): Die Prüfung „Ausleihen“ meldete einen falschen Grund beim Überspringen, fand eine doppelte Karte nicht und hatte keinen Fall mit Leihe. | ✅ behoben: eigener Grund für gesperrte Leihen. „Ausleihen“ muss genau einmal vorkommen. Fall mit Leihe (KB1). |
| KB6 | Kleinigkeit (Test): KA1 und KA7 prüften nicht, ob die Prämien frei sind. KA1 prüfte nicht, ob der Testspieler das geschlossene Fenster zeigt. | ✅ behoben: Meldung, wenn die Prämien gesperrt sind. KA1 prüft den Text. `S.lizenz` kommt im `finally` zurück. |
## KC. Prüfung von 1b20239 und 5472b12 (Prüfung KB) (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- Jeder Leser von `S.sommer` prüft vorher, ob es da ist. Eine fehlende Sommerwahl ist der normale Zustand neuer Spiele, also klappt Speichern und Laden.
- `sofort()` in `tests/spielstand.js` verhält sich in Node genau wie das alte `save()`: Dort gibt es kein `window.addEventListener`, also kein verzögertes Speichern.
- Alle Zweige des Angebots haben ihr Raster.
- `.pk-ausleihen` trifft keine andere Karte.
- Kein Weg zeigt „Ausleihen“ doppelt oder gar nicht.
- Das Zurücksetzen in den Tests ist vollständig.

| Nr. | Fund | Stand |
|---|---|---|
| KC1 | Mittel: Die Prüfung mit Lizenz nutzte die B-Lizenz, dort sind die Prämien gesperrt. Der schlimmste Fall war damit nie gemessen: A-Lizenz, Prämien offen, drei Spalten, schmale Akte (288 px) mit „Ausleihen“ und dem langen Automatik-Satz (fünf Zeilen). | ✅ gemessen und behoben: bis 929 px (Teil Verein). Mit Transfer-Automatik waren es auch ohne Prämien 848 px, weil der Hinweis als eigene Zeile unter dem Angebot stand. Jetzt hat `lzHinweis(b,kurz)` eine Kurzform „Automatik · Macht der Verein ⓘ [Selbst machen]“, der Satz steht im ⓘ. Der Transfer-Hinweis steht in der Titelzeile des Angebots. „Ausleihen“ hat Titel und Knopf in einer Zeile und einen kürzeren Text. Höchstens 820 px. Die Prüfung läuft jetzt auch mit A-Lizenz und beiden Automatiken. |
| KC2 | Niedrig: Die Prüfung „Ausleihen“ lag nur 1 px unter der Grenze und prüfte nur den ersten Spieler. Ein anderer Verein mit längerem Namen könnte die Grenze reißen. | ✅ bestätigt und behoben. Die Prüfung nimmt jetzt bis zu drei Spieler aus verschiedenen Vereinen, die längsten Vereinsnamen zuerst. Damit zeigte sich ein alter Fehler: Bei langen Namen (Mönchengladbach, Sonnenhof Großaspach) war das Fenster auch ohne „Ausleihen“ bis 853 px hoch. Der Vereinsname stand zweimal in der schmalen Ablösespalte und brach um. Jetzt steht dort „Ablöseforderung: etwa …“ (wie „Forderung“ beim Vertrag) und „Weiterverkaufsbeteiligung: 15 % für den Verein …“, der Name steht ja groß oben rechts. Unter gesperrten Prämien steht statt einer eigenen Zeile ein Schloss mit dem Satz beim Überfahren, wie an den anderen gesperrten Stellen im Fenster. Das ⓘ hinter „Transferangebot“ steht in der Titelzeile. Ergebnis: Lange Namen ohne Lizenz 801 px, B-Lizenz 801 px, geschlossenes Fenster mit Prämien 811 px. |
| KC3 | Niedrig: Stände von f562d4a können eine leere Sommerwahl `{}` enthalten. Die Vorbereitung hält den Punkt dann für erledigt. | ✅ behoben: `auftaktUmstellen` (beim Laden) löscht eine leere Sommerwahl. Neue Prüfung in `tests/sommer.js`, auch dass eine gewählte Sommerwahl bleibt. |
| KC4 | Kleinigkeit (Test): Die Prüfung KB1 hatte nur eine Leihe zwischen zwei Computer-Vereinen. | ✅ behoben: auch ein von dir verliehener Spieler, mit „Im Winterfenster zurückholen“ in der Handlung. |
| KC5 | Kleinigkeit (Test): Liegt die Testwelt im Januar, fällt der erste geschlossene Tag in die Vorvertragszeit. Die Prüfung KA1 hätte dann den Vorvertrag als Fehler gemeldet. | ✅ behoben: Die Prüfung erwartet dann den Vorvertrag. |
## KD. Prüfung von c436641 (Prüfung KC) (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- `lvI` ist bei jedem Aufruf da, auch in der Node-Hülle (`tests/sim.js` lädt `js/live.js`).
- Es gibt keinen anderen Einstieg ohne `live.js`.
- Kein Text wird doppelt maskiert.
- Das `.replace` in `fenster.js` trifft immer und enthält kein `$`.
- `.pk-angebot` gibt es nur einmal. Nur Titel, ⓘ und Automatik-Hinweis teilen sich die erste Zeile.
- Kein Test, Rundgang und Hilfetext hängt an den alten Sätzen.
- Alle drei Ladewege rufen `auftaktUmstellen` auf.

| Nr. | Fund | Stand |
|---|---|---|
| KD1 | Niedrig: Der neue Schloss-Satz an den Prämien lautete „Prämien und Klauseln in Verträgen kommt mit der A-Lizenz.“ (Mehrzahl mit „kommt“). | ✅ behoben: „…: frei ab der A-Lizenz.“, ohne Verb, für alle Schlösser ohne Automatik. Derselbe Satzbau stand an den Kacheln: „Transfers kommt mit der C-Lizenz“, ebenso bei jeder gesperrten Kachel mit einem Namen in der Mehrzahl (Finanzen, Sponsoren …). Meldung und Beschriftung sagen jetzt „Transfers: frei ab der C-Lizenz“. |
| KD2 | Niedrig: „der Verein“ meinte in einer Karte zwei Vereine: „Automatik · Macht der Verein“ (dein Verein) und „15 % für den Verein“ (der Verkäufer). | ✅ behoben: „Weiterverkaufsbeteiligung: 15 % für den abgebenden Verein“. |
| KD3 | Niedrig (Test): Kein Node-Test lief durch die neuen Wege (Kurzform, „Ausleihen“ unter der Akte, Schloss an den Prämien). Die Welt mit Lernstufen steht nach 10 Tagen noch auf der Kreisliga-Lizenz. | ✅ behoben: Der Rauchtest hat eine Welt mit B-Lizenz und Automatik für Transfers und Leihen. Er prüft die Kurzform in der Titelzeile, die Kurzform unter der Akte und das Schloss mit „A-Lizenz“. |
| KD4 | Kleinigkeit (Test): Die Lizenzfälle der Seitenprüfung fielen still weg, wenn die Welt mit Lernstufen unter der B-Lizenz startet. Die Lage der Hinweise war nicht geprüft. | ✅ behoben: Die Sperre wird je Fall geprüft. Die Prüfung verlangt die Kurzform unter der Akte und in der Titelzeile des Angebots. |
| KD5 | Kleinigkeit: „Prämien und Klauseln“ war im neuen `div.vt-knopf` nur noch so breit wie sein Text. | ✅ behoben: Der Knopf ist wieder so breit wie die Spalte, das Schloss steht daneben. |
| KD6 | Kleinigkeit (Test): Die Kommentarprüfung las auch den Spielstand im Textfeld. Das letzte Fenster blieb zwischen zwei Prüfungen stehen. | ✅ behoben: ohne `textarea`. Das Fenster wird vor jeder Prüfung geleert, ein leeres Fenster wird gemeldet. |
## KE. Prüfung von ed4e3a0 (Prüfung KD) und Durchsicht der Textvorlagen auf Fall und Zahl (popolupo, Prüf-Agent nur lesend)

Teil 1 ohne Befund:
- Die Schloss-Sätze lesen sich an allen 28 Stellen.
- `.vt-knopf` stört die Vertragskarte im Kader nicht.
- Der verschobene Testblock ist richtig.

Teil 2: Die Durchsicht der Textvorlagen fand vor allem Vereinsnamen ohne Artikel. Das Spiel hat dafür `mitVerein` (bei/zu/von/mit, nom/akk/dat), viele Texte nutzten es aber nicht.

| Nr. | Fund | Stand |
|---|---|---|
| KE1 | Mittel: In `daten/karten.js` stand `{verein}` roh in etwa 25 Texten: „Der Präsident von FC Schalke 04“, „Sein Mandant will FC Bayern München verlassen“, „Beim Testspiel in TSV Rheinau“. | ✅ behoben: Neue Funktion `platzhalter` (`js/hilfen.js`). „bei/von/zu/mit {verein}“ bekommt den Artikel von selbst, Objekte stehen als `{verein:akk}`/`{verein:dat}`, Satzanfänge als `{verein:Nom}`. `mitVerein` kennt zusätzlich „an“ (Akkusativ) und „am“ (Dativ). |
| KE2 | Mittel: Dasselbe in `daten/presse.js` (Fragen, Antworten, Schlagzeilen, Interviews, Gerüchte): „Was hat Sie an FC Schalke 04 gereizt?“, „Respekt vor FC Bayern München?“, „X darf TSG Hoffenheim verlassen“. | ✅ behoben: `pkText` und `gerText` laufen über `platzhalter`, die Texte haben die Fälle. Schlagzeilen-Anfänge und „gegen {gegner}“ bleiben ohne Artikel (vorläufig: so schreibt das Spiel überall). |
| KE3 | Mittel: „Angebot von FC Schalke 04, TSG Hoffenheim“ auf der Karte „Interesse anderer Vereine“. | ✅ behoben: „Angebote vom FC Schalke 04 und von der TSG Hoffenheim“. |
| KE4 | Mittel: „Mit FC Schalke 04 einig über …“ (Spielerfenster) und „Einigung mit TSG Hoffenheim über …“. | ✅ behoben: „Mit dem FC …“, „mit der TSG …“. |
| KE5 | Niedrig: Rekordtransfer „von FC Bayern München zu TSG Hoffenheim“, auch dauerhaft unter Statistik → Rekorde, „Trainer von …“. | ✅ behoben („vom … zur …“), erst mit KF2: Die Änderung war im Commit von KE verloren gegangen. Schon gespeicherte Rekorde behalten ihren alten Text. |
| KE6 | Niedrig: „Auswärtsspiel in FC Bayern München“ in der Stadion-Szene. | ✅ behoben: „Auswärtsspiel beim …“. |
| KE7 | Niedrig: „an“ + Name: „Verliehen an FC Schalke 04“, automatische Leihen und Verkäufe, Boni, Europapokal-Platz, Partner. | ✅ behoben: „an den …“/„an die …“. |
| KE8 | Niedrig: Bonus-Meldungen „mit SpVgg Greuther Fürth aufgestiegen“, „Der Bonus von FC …“, „hat FC … verlassen“. | ✅ behoben. |
| KE9 | Niedrig: Verein als Objekt ohne Artikel: Rücktritt, Pokalsensation, Scout, Treffen verraten, Trainer-Ablöse, Gönner. | ✅ behoben. |
| KE10 | Niedrig: „Bauverzögerung: 10 VIP-Logen wird … fertig“. | ✅ behoben: „werden“ bei Zahlen ab 2. |
| KE11 | Niedrig: „aus der Rücken- oder Leistenprobleme mehr geworden“. | ✅ behoben: „X fällt länger aus als gedacht (…, vorher: …)“. |
| KE12 | Kleinigkeit: „Form der letzten 1 Ligaspiele“ (Vorlesetext). | ✅ behoben: „Form im letzten Ligaspiel“. |
| KE13 | Kleinigkeit: „1 eigene Wappen geladen“. | ✅ behoben: „1 eigenes Wappen“. |
| KE14 | Kleinigkeit: „1 Paraden“ in der Statistik. | ✅ behoben mit `nWort`. |
| KE15 | Kleinigkeit: Kachel Trainerstab: „Bis dahin erledigt das der Trainerstab.“ | ✅ behoben: Dort heißt es „der Verein“. |
| KE16 | Kleinigkeit: „Vergleich mit FC Schalke 04“ in der Spielvorschau. | ✅ behoben: „Vergleich mit dem …“. |

Neue Prüfung in `tests/presse.js`: Sie setzt alle Karten-, Presse- und Gerüchtetexte mit vier schwierigen Namen ein (FC Schalke 04, TSG Hoffenheim, Würzburger Kickers, Hallescher FC). Gesucht wird nach Präposition oder Verb plus Name ohne Artikel und nach übrig gebliebenen Platzhaltern, dazu vier feste Proben.
## KF. Prüfung von a1094a0 (Prüfung KE) (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- Jeder Wert für verein/gegner/klub ist ein schlichter, nicht maskierter Vereinsname. Maskiert wird beim Anzeigen wie vorher.
- Kein doppelter Artikel: In `daten/` steht kein „vom/beim/am {verein}“.
- Alle Fälle in den Daten sind grammatisch richtig. `{x:Nom}` steht nur am Satzanfang oder nach einem Doppelpunkt.
- In den Daten fehlt kein Objekt oder Präpositionalfall mehr.
- Die Liste „Angebote vom …, von der … und vom …“ wird einmal maskiert.
- Die Bonus-Meldungen betreffen nur deutsche Vereine.
- Die Tabellen für „an“/„am“ stimmen.
- In Node erreicht `F` die globalen Funktionen und `W.ev('KARTEN')` die Konstante.
- Kein Test vergleicht einen geänderten Text wörtlich.

| Nr. | Fund | Stand |
|---|---|---|
| KF1 | Hoch: Fehler durch KE. Ohne Gegner (Antritts-Pressekonferenz, Tabellenführer) erkannte `pkOffen` die neue Form `{gegner:Nom}` nicht als offen. In zwei von drei Fällen stand als Antwort „{gegner:Nom} redet viel. Wir lassen den Ball sprechen.“ auf der Karte, die Schlagzeile hieß dann „… provoziert {gegner:akk}“. | ✅ behoben: `pkOffen`, der Rest in `pkWahl` und der Fragenfilter in `presseAnlass` (KF3) kennen `{x:Fall}`. Neue Prüfung: Ohne Gegner bleibt nur die Antwort ohne Platzhalter. |
| KF2 | Mittel: KE5 war als behoben markiert, aber `js/statistik.js` war unverändert. Mein Skript las die Datei für eine spätere Ersetzung neu ein und verwarf so die ersten vier. | ✅ behoben: Rekordtransfer „vom … zum …“, Vereinsrekorde, „Trainer vom …“. Meine Skripte lesen jede Datei nur noch einmal ein. |
| KF3 | Niedrig: Der Fragenfilter in `presseAnlass` suchte `{gegner}` wörtlich und übersah `{gegner:dat}`. | ✅ behoben (mit KF1). |
| KF4 | Niedrig: Vereine mit Namen in der Mehrzahl (Würzburger Kickers, Stuttgarter Kickers): „Die Würzburger Kickers steht ganz oben“. Das war auch ohne Artikel falsch, mit Artikel fällt es auf. | ✅ vorläufig: Als Subjekt (`{x:Nom}`, `{x:nom}`) stehen solche Namen ohne Artikel, wie vorher. Die Verben der Texte stehen in der Einzahl. |
| KF5 | Niedrig: KE15 war nur halb behoben. Andere Kacheln sagten „Bis dahin erledigt das der Trainerstab“, auch Stadion und Fans ohne jede Automatik. | ✅ behoben: `kwWer` nennt, wer den Bereich laut Regeln übernimmt. Ohne Automatik steht der Satz nicht da. |
| KF6 | Niedrig: Übersehen: „FC X hat ihn … ausgeliehen“, „. FC X zahlt 50 %“ (Leihe-Karte), „X an FC …“ (Boni in den Finanzen), „FC X rechnet ihn zur Hälfte an“ (ⓘ). | ✅ behoben. |
| KF7 | Niedrig (Test): `\büber` traf nie (ohne u-Flag ist „ü“ kein Wortzeichen). Ein Tippfehler wie `{verein:akkk}` fiel nicht auf. Es gab keine Probe ohne Gegner. | ✅ behoben: Grenze ausdrücklich, Prüfung auf bekannte Fälle, Probe ohne Gegner. |
| KF8 | Kleinigkeit: „(Zerrung, …, vorher: Zerrung)“, wenn die Verletzung nicht wechselt. | ✅ behoben: „vorher“ nur bei neuer Art. |
| KF9 | Kleinigkeit: Ohne Verein wurde aus jedem `{verein:…}` „ein Verein“, auch am Satzanfang und als Objekt. | ✅ behoben: „Ein Verein“, „einen Verein“, „von einem Verein“ … |
## KG. Prüfung von cfb83c3 (Prüfung KF) und Suche nach fehlenden weiblichen Formen (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- `pkOffen`, `pkWahl` und der Filter in `presseAnlass` sind richtig.
- Die Namen aus `kwWer` stehen alle in der Einzahl.
- Der Ersatz „einem Verein“ in den Karten ist richtig.
- Statistik, Finanzen, Medizin und die Wortgrenze im Test sind richtig.
- Diese Stellen nutzen `trainerIn` oder `S.mgrW` schon richtig: Ruf, Disziplin, Trainerkarte, Karriere, Live-Spiel, Vorstand, Lizenznamen, „Cheftrainerin“ in der Zeitung zum Start.
- Die Fragen und Antworten der Presse siezen oder stehen in der ersten Person und brauchen deshalb keine weibliche Form.

| Nr. | Fund | Stand |
|---|---|---|
| KG1 | Mittel: KF1 war nur halb behoben. Ohne Gegner war die Antwort richtig, die Schlagzeile im Zeitungsecho hieß aber „Anna Berger stichelt gegen “, weil beide Texte einen Gegner brauchen. | ✅ behoben: dritte Schlagzeile ohne Gegner („{trainer} teilt aus: …“). Neue Prüfung über alle Schlagzeilen mit Gegner. |
| KG2 | Niedrig: Die Regel aus KF4 für Vereinsnamen in der Mehrzahl galt nur in `platzhalter`. Direkte Aufrufe ergaben „Die Würzburger Kickers hat ihn … ausgeliehen“. | ✅ vorläufig: Die Regel steht jetzt in `mitVerein` selbst. |
| KG3 | Kleinigkeit: Die Kachel Testspiele sagte „Bis dahin erledigt das der Co-Trainer“, das Trainingslager bucht aber niemand. Ein Kommentar stand an der falschen Zeile. | ✅ behoben: `kwWer` nennt nur jemanden, wenn alle Bereiche der Kachel dieselbe Automatik haben. |
| KG4 | Kleinigkeit (Test): Keine Prüfung für Schlagzeilen ohne Gegner und für den Fragenfilter. Die Katalogprüfung übersah `{gegnr:dat}`. | ✅ behoben. |
| KG5 | Mittel: „Danke, Trainer. Das wollte ich hören.“ (Spielergespräch) | ✅ „Trainerin“ für Frauen. |
| KG6 | Mittel: Schlagzeile „Ohne den Chef: Co-Trainer spricht für …“. Bis zur C-Lizenz geht der Co-Trainer zu jeder Pressekonferenz. | ✅ `{w:den Chef\|die Chefin}`: Neuer Platzhalter `{w:männlich\|weiblich}` in `platzhalter` für Karten und Presse. |
| KG7 | Mittel: „{trainer} rechnet mit seiner Mannschaft ab“ | ✅ „mit der eigenen Mannschaft“ |
| KG8 | Niedrig: „Trainer gegen {spieler}: Zoff bei …“ | ✅ `{w:Trainer\|Trainerin}` |
| KG9 | Niedrig: Karte Rückendeckung: „Der Trainer hat unser volles Vertrauen“ | ✅ `{w:Der Trainer\|Die Trainerin}` |
| KG10 | Niedrig: „die Kabine sieht einen klaren Trainer“ | ✅ „eine klare Linie“ |
| KG11 | Niedrig: Medien: „Als bekannter Trainer bekommst du … eine Frage mehr“ | ✅ „Dein Ruf bringt dir … eine Frage mehr“ |
| KG12 | Niedrig: „Trainer der Saison“ in der Meldung, der Vitrine und der Karriere | ✅ „Trainerin der Saison“ für Frauen. |
| KG13 | Niedrig: Bankgrund „neuer Trainer, jeder bekommt seine Chance“ | ✅ „neue Trainerin“ für Frauen. |
| KG14 | Niedrig: Nebenaufgabe „Bleib cool“: „Das war nicht cool, Trainer.“ | ✅ „Coach“ |
| KG15 | Niedrig: Stimmungsbaustein „▲ Trainer“, „Trainer (Rolle, Gespräche) hebt seine Stimmung“ | ✅ „Trainerin“ für Frauen. |
| KG16 | Kleinigkeit: Tipp „Ein bekannter Trainer bekommt …“ | ✅ „Ab Ruf 70 bekommst du …“ |
| KG17 | Kleinigkeit: Der Würfel für den Namen schlug nur Männernamen vor, der Platzhalter hieß „etwa Jonas“. | ✅ Mit Frau gewählt: Frauennamen und „etwa Lena“. Die Wahl Mann oder Frau kommt erst nach dem Namen. Wer zurückgeht, bekommt passende Vorschläge. |
## KH. Prüfung von 6dd3b68 (Prüfung KG) und Suche nach Zahl und Mehrzahl (popolupo, Prüf-Agent nur lesend)

Ohne Befund blieben:
- Alle drei `{w:…}` laufen über `platzhalter`. Ohne `S` gilt die männliche Form.
- Die neuen Getter werden nirgends kopiert oder gespeichert und nur beim Zeichnen gelesen.
- Der Namenswürfel funktioniert.
- Diese Zählungen sind schon richtig oder immer mindestens 2: Fragen der Pressekonferenz, Urlaubswochen, Bauzeiten, Gelbsperren, Lizenzaufgaben, Serien, „1 fehlt“ auf der Kachel, „Angebot/Angebote“, „Pressekonferenz(en)“.

| Nr. | Fund | Stand |
|---|---|---|
| KH1 | Mittel (Test): Der Test aus KF rief `F.pkOffen` auf. `pkOffen` ist eine `const` und in Node nicht auf `F`. Die Testdatei wäre dort abgebrochen, und die neuen Prüfungen aus KG wären nie gelaufen. Die Testhülle in Edge merkt das nicht. | ✅ behoben: `W.ev('pkOffen')`. |
| KH2 | Niedrig: Zeitung zum Start: „Würzburger Kickers haben eine neue Cheftrainerin“ ohne Artikel, seit `mitVerein` die Regel aus KG2 kennt. | ✅ behoben: Mit Verb in der Mehrzahl steht „Die … haben“. |
| KH3 | Kleinigkeit: Die Kachel Transfers nannte seit KG3 niemanden mehr, obwohl der Verein die Transfers übernimmt. | ✅ behoben: Die Kachel nennt genau, was automatisch läuft: „Bis dahin automatisch: Transfers (der Verein).“, „Testspiele (der Co-Trainer)“. |
| KH4 | Kleinigkeit (Test): Die männliche Form des Stimmungsbausteins wurde nicht geprüft. `{w:…}` in Kartentiteln oder Knöpfen, die das Spiel ohne `platzhalter` zeigt, wäre durchgerutscht. | ✅ behoben. |
| KH5 | Kleinigkeit: Anführungszeichen doppelt: „X teilt aus: „Die sollen …““ | ✅ innen ‚…‘ |
| KH6 | Mittel: Kader: „1 fallen aus“ | ✅ „1 fällt aus“; ohne auslaufende Verträge „kein Vertrag endet“ statt „0 Verträge enden“ (KH24). |
| KH7 | Mittel: Vor dem Spiel: „Fehlen: Müller – werden automatisch ersetzt.“ | ✅ „Fehlt: Müller – wird automatisch ersetzt.“ |
| KH8 | Mittel: Erinnerung: „In deiner Startelf fehlen Müller.“ | ✅ „fehlt“ |
| KH9 | Niedrig: „Die Verträge von Müller enden … Danach sind sie weg.“ | ✅ „Der Vertrag von Müller endet … Danach ist er weg.“ |
| KH10 | Niedrig: Co-Trainer: „und 1 weitere Platz anders besetzen“ | ✅ „einen weiteren Platz“ |
| KH11 | Niedrig: Dauerkarten: „+1 Prozentpunkte“, „+0 Prozentpunkte“ | ✅ „+1 Prozentpunkt“, bei 0 entfällt der Satzteil. |
| KH12 | Niedrig: Medizin: „Ligaschnitt 1 mit 1 Tagen“, „Ligaschnitt 0 mit 0 Tagen“ | ✅ „Ligaschnitt 1 Verletzung mit 10 Ausfalltagen“, am Anfang „noch keine“. |
| KH13 | Niedrig: Vorbereitung: „Es fehlen 1 TW“ | ✅ „Es fehlt 1 TW“ |
| KH14 | Niedrig: Gegnerbericht: „Es fehlen: Müller (verletzt).“ | ✅ „Es fehlt“ |
| KH15 | Niedrig: Ligaklausel: „verdienen 1 Spieler weniger“, „verdienen Müller wieder ihr volles Gehalt“ | ✅ Einzahl |
| KH16 | Niedrig: EM/WM: „Aus deinem Kader dabei: Müller. Sie kommen später …“ | ✅ „Er kommt“ |
| KH17 | Niedrig: Zweite Mannschaft: „1 Neue aus der Region (Stärke 54 bis 54)“ | ✅ „ein Neuer aus der Region (Stärke 54)“ |
| KH18 | Niedrig: Erinnerung „dazu 1 leicht verletzte Stammkräfte“ | ✅ „eine leicht verletzte Stammkraft“, „ein leicht Verletzter, den du …“ |
| KH19 | Niedrig: Hinweise: „Verträge enden zum Saisonende: Müller.“ | ✅ „Vertrag endet“ |
| KH20 | Kleinigkeit: Gespräch: „1 Minuten“ | ✅ |
| KH21 | Kleinigkeit: Europa: „1 lokal Ausgebildete“ | ✅ |
| KH22 | Kleinigkeit: Vorlesetext „Zeitstrahl: 1 Ereignisse“ | ✅ |
| KH23 | Kleinigkeit: Lizenz-Rückblick „sind 1 von 3 nötigen Aufgaben erledigt“ | ✅ „ist“ |
| KH24 | Kleinigkeit: Nullen: „0 Verträge enden“, „Ligaschnitt 0 mit 0 Tagen“, „+0 Prozentpunkte“ | ✅ mit KH6, KH11, KH12 |

Neu im Rauchtest: Er meldet auf allen Seiten und in allen Fenstern eine Mehrzahl nach „1“, etwa „1 fallen aus“ oder „1 Spiele“. Geprüft werden Text, Tooltips und Vorlesetexte.
## KI. Prüfung von 4f6e2fb (Prüfung KH) und Suche nach Verweisen auf Seiten und Knöpfe (popolupo, Prüf-Agent nur lesend; dazu Testzugriff selbst)

Ohne Befund blieben:
- Die Texte aus KH stimmen für 0, 1 und mehr.
- Variablen und `esc()` sind wie vorher.
- `kwWer` kann nicht werfen.
- Jede Ansicht in `tab:'…'`, `tab('…')` und den Lizenzbereichen existiert, ebenso jede Kachel, jedes Bild und jeder Dialog. Kein Knopf ist tot.
- Richtig gesperrt sind schon: Gang zu den Transfers aus dem Spielerfenster, Sponsorfenster, Erinnerungen für Trainingsplan, Lernplatz, Vertrag, Gelbsperre und Sportgericht.
- Seitennamen in Texten passen zur Oberfläche.

| Nr. | Fund | Stand |
|---|---|---|
| KI1 | Kleinigkeit: aus KH18: „dazu ein leicht Verletzter, den du …“ (Objekt, also Akkusativ) | ✅ „einen leicht Verletzten“ |
| KI2 | Niedrig: Gesperrte Kachel Sponsoren: „Werbeverträge (Trikotbrust, Ausrüster, Ärmel, Stadionname), Marketing (…) (der Verein)“. Zwei Klammern hintereinander, und den Stadionnamen verkauft der Verein gar nicht. (Die Trikotbrust unterschreibt er sehr wohl, `sponsorAuto`; berichtigt mit KJ2.) | ✅ „Bis dahin übernimmt der Verein: Werbeverträge, Marketing.“ Namen ohne Klammerzusatz. |
| KI3 | Kleinigkeit (Test): „1 Wappen“ ist richtig und wäre gemeldet worden. „<b>1</b> Spiele“ und „1&nbsp;Spiele“ fielen durch. | ✅ behoben. |
| KI4 | Mittel: Erinnerung „Zu wenige Spieler“ führte mit „Zum Transfermarkt“ auf die Seite Transfers, auch wenn sie gesperrt ist. Dort war alles ausgegraut. | ✅ Mit gesperrten Transfers „Zum Kader“, sonst „Zu den Transfers“. Neue Hilfe `kachelZu(id)`. |
| KI5 | Mittel: Erinnerung Sponsor: „Sonst nimmt der Vorstand das erste Angebot“ war mit Automatik falsch, da nimmt der Verein das höchste feste Angebot. Für Ausrüster und Ärmel erinnerte sie, obwohl du sie noch nicht wählen darfst. Der Knopf führte auf eine gesperrte Seite und ein leeres Fenster. Das kam bei Lernstufen wohl an jedem ersten Spieltag. | ✅ Text nach Automatik. Ohne Wahl keine Erinnerung für die Flächen. |
| KI6 | Mittel: Meldung nach dem 25. Spieltag „Verlängern: im Kader auf den Spieler klicken“, auch wenn der Verein verlängert und der Knopf gesperrt ist. | ✅ Dann „Der Verein verlängert, wen er braucht.“ |
| KI7 | Niedrig: Post-Karte Sponsor: „Die Angebote stehen auf der Seite Sponsoren“, auch ohne Lizenz dafür. | ✅ Ohne Lizenz zeigt die Post das Angebot selbst (Trikotbrust), sonst nichts. |
| KI8 | Niedrig: „Vergleichen“ auf der Spielerkarte meldet „Der Vergleich steht in der Statistik“, die bei der Teamleiter-Lizenz gesperrt ist. | ✅ Knopf nur, wenn die Statistik offen ist. |
| KI9 | Niedrig: „Zu den Testspielen“ (Erinnerung, Vorbereitung) öffnete das Training im zuletzt gewählten Reiter, etwa Trainingslager. | ✅ Über die Kachel, sie öffnet den Reiter Testspiele. Erinnerungen kennen dafür `kachel:`. |
| KI10 | Niedrig: Büro, Feld Mannschaft: Der Link „Medizin“ kam auch, wenn nur Gesperrte oder Nationalspieler fehlen. Die Medizin sagte dann „Alle fit“. | ✅ „Medizin“ nur bei Verletzten. |
| KI11 | Niedrig: Hinweise „verpflichte Verstärkung“ und „Kredit aufnehmen“ ohne Lizenz dafür. | ✅ Nur, was du schon darfst, sonst „der Verein holt Verstärkung“ oder „Spieler verkaufen“. |
| KI12 | Niedrig: Tipps nannten die Kacheln „Frische“ und „Gehälter“, die es nicht gibt. | ✅ „Im Training steht oben …“, „Im Kader steht oben …“ |
| KI13 | Niedrig: Die Karte „Neue Lizenz“ nannte die Seiten nicht, die mit der C-Lizenz zum Ansehen aufgehen (Finanzen, Statistik, Europapokal). | ✅ „Neu offen:“ mit einem Knopf je Seite. |
| KI14 | Niedrig: Karte „England ruft“: Das Angebot kommt auch ohne Lizenz für Transfers. Die Knöpfe im Angebot sind dann gesperrt. Selten (Spieler ab Stärke 78). | ✅ Mit Transfer-Automatik kommt die Karte nicht. So halten es auch die normalen Angebote für deine Spieler (`ablauf.js`). |
| KI15 | Kleinigkeit: Finanzen: „Einzelheiten bei den Sponsoren“, auch wenn die Seite noch zu ist. | ✅ |
| KI16 | Kleinigkeit: Gemerkte Aufgabe, die nur im Spiel geht (live ansehen, wechseln, zurufen): „Hingehen“ führte ins Büro. | ✅ Kein „Hingehen“, der Satz sagt, wie es geht. |
| KI17 | Kleinigkeit: „Hingehen“ auf der Lizenzkarte ließ das „Neu!“ an der Kachel stehen. | ✅ Über die Kachel (`lzTabHin`). |
| KI18 | Kleinigkeit: Die Schubladen im Büro heißen FINANZEN, VERTRÄGE und SPONSOREN, öffnen aber nur Finanzen. | bleibt: Teil des Bildes. |

Dazu selbst geprüft, weil KH1 durchgerutscht war:
- `testzugriff.pl` und die Hülle: `tests/beste-elf.js` und `tests/transfers-plausibel.js` (beide vom 14.12., hier nie in Node gelaufen) riefen `F.squad` und `F.aktiv` auf. Das sind `const`, in Node `undefined`, beide Tests wären abgebrochen. ✅ `W.ev(…)`. In `tests/vertraege.js` stand ein toter, abgesicherter Aufruf. ✅ entfernt.
- Die Testhülle in Edge (`nodehuelle.pl`) gibt für `F.<const>` jetzt wie Node `undefined` zurück und meldet „✗ Testzugriff“. Bisher fand sie die Konstante über `eval` und verdeckte so den Fehler.
- Weitere Werkzeuge ohne neuen Fund: `codewaechter`, `doppeltdeklariert`, `global-doppelt`, `platzhalter`, `schluesselwort`, `testnamen`, `regelpfade`, `kartenpruefung`. Gemeldet wurden nur bekannte Fehlalarme.
## KJ. Prüfung von d262c8a (Prüfung KI) und alte Spielstände (popolupo, Prüf-Agent nur lesend; dazu Gegenprobe im Spiel)

Ohne Befund blieben:
- Alle Bedingungen aus KI stimmen ohne Lernstufen, bei gesperrter Stufe und bei freier Stufe mit Automatik.
- `kachelZu` geht in Node und vor `S.lizenz`.
- Die Teständerungen stimmen.

Alte Spielstände:
- Die Version ist seit dem 8.11. 4. Es gibt keine Hebeschritte.
- Verträglich bleiben alte Stände durch Vorgaben beim Lesen (`||`, `&&`, `presseS`, `privatS`, `nqS` …) und durch die Kette nach jedem Laden (`reindex`, `verhUmstellen` … `auftaktUmstellen`).
- Der Prüf-Agent hat jedes Feld nachverfolgt, das seit dem 24.11. in S, in Spielern, Vereinen, Angeboten, Lizenz, Zielgespräch und Live-Spiel dazukam. Jedes ist abgesichert, kein Absturz beim Laden, auf den häufigen Seiten oder am nächsten Tag.

| Nr. | Fund | Stand |
|---|---|---|
| KJ1 | Niedrig (schon vor KI): Erinnerung Werbung: Ist nur der Stadionname offen, hieß es „Für Ausrüster oder Ärmel ist noch kein Werbevertrag gewählt. Sonst nimmt der Vorstand das erste Angebot.“ Den Stadionnamen verkauft aber niemand automatisch. | ✅ `werbungErinnerText` nennt die offenen Flächen. Beim Stadionnamen steht „Ohne Wahl bleibt der Traditionsname“. Test in `tests/erinnerungen.js`. |
| KJ2 | Niedrig (Doku): KI2 behauptete, die Trikotbrust laufe nicht automatisch. `sponsorAuto` unterschreibt sie. | ✅ Satz berichtigt. |
| KJ3 | Kleinigkeit: Der Kommentar zu `kwWer` stand über `kachelZu`. | ✅ verschoben. |

Gegenprobe im Spiel mit dem neuen Werkzeug `flutlicht-tools/altstand.pl`:
- Mit dem Code vom 26.11. (71d9702), 5.12. (63c8fff) und 10.12. (6e4372a) jeweils ein neues Spiel angelegt (Schalke, Lernstufen) und bis Tag 72 gespielt.
- Jeden Stand im heutigen Code geladen und alle 22 Seiten und zwei Spielerfenster geöffnet. Dann über das Saisonende (`sommerpause` wie im Fuzz-Lauf) bis Tag 30 der nächsten Saison gespielt und alle Seiten noch einmal geöffnet.
- Ergebnis: dreimal „keine Fehler“ (kein Skriptfehler, kein `console.error`, keine Ausnahme).
## KK. Prüfung von 485d100 (Prüfung KJ) und Vereinsnamen ohne Artikel im übrigen Code (popolupo, Prüf-Agent nur lesend; dazu Sweep im Spiel)

KE hatte Karten, Presse, Gerüchte und rund 30 Meldungen umgestellt. KK hat den übrigen Code durchsucht: Name nach „bei“, „von“, „für“ …, als Satzsubjekt oder als Objekt.

| Nr. | Fund | Stand |
|---|---|---|
| KK1 | Niedrig (aus KJ): Die Werbe-Erinnerung sagte „Ohne Wahl bleibt der Traditionsname“. Liegt eine Verlängerung des bisherigen Namensgebers vor, unterschreibt der Vorstand sie aber. | ✅ Text unterscheidet beide Fälle. Test in `tests/erinnerungen.js`. |
| KK2 | Kleinigkeit: „liegt ein Angebot vor“, es sind immer mehrere. | ✅ „liegen Angebote vor“. |
| KK3 | Mittel: Spielplan, Kalender, Termine, Europapokal, Testspiele: „bei FC Schalke 04“. | ✅ `mitVerein('bei', …)`: „beim FC Schalke 04“, „bei der TSG Hoffenheim“. |
| KK4 | Mittel: Vor jedem Spiel: „FC Schalke 04 (Trainer …) spielte zuletzt“. | ✅ „Der FC Schalke 04 …“. |
| KK5 | Mittel: Kaufverhandlung: „FC Schalke 04 bricht die Verhandlung ab“, „verkauft FC Schalke 04 keinen Stammspieler“, Notiz des Scouts, „X sagt Ja, aber …“. | ✅ Nom/nom. |
| KK6 | Mittel: Angebote für eigene Spieler: „Angebot: FC Schalke 04 bietet …“, Karte im Büro, „zieht zurück“, „erhöht auf“. | ✅ Nom. |
| KK7 | Niedrig: „für FC Schalke 04“ (Bonus nach Pflichtspielen, Jubiläum, Weiterverkauf). | ✅ Neue Form `mitVerein('für', …)`: „für den Halleschen FC“, „für die TSG“. |
| KK8 | Niedrig: „übernimmt FC Schalke 04“ beim Jobwechsel. | ✅ akk. |
| KK9 | Niedrig: Fanstimmen ersetzten `{g}` roh: „Erst mal FC Schalke 04 raus“, „Fans von FC Schalke 04“. | ✅ `fanText` kennt `{g:Fall}`: `{g:Nom}`, `{g:akk}`, `{g:von}`. Test in `tests/presse.js`. |
| KK10 | Niedrig: Testspiele (Zusage, Absage, Anfrage, Turnier „mit FC …“). | ✅ Nom, dat. |
| KK11 | Niedrig: Abwerben (Transferliste, „ärgert sich“, „Aufgeflogen“, „ist verärgert“). | ✅ Nom/nom. |
| KK12 | Niedrig: Leihe („hat keinen Bedarf“, „gibt nicht ab“, „hält die Absprache nicht“). | ✅ Nom. |
| KK13 | Niedrig: KI-Vereine (Notverkauf, „Konkurrent rüstet auf“, „Großer Umbruch … von seinem Trainer“). | ✅ Nom, „von dem bisherigen Trainer“ ohne Geschlecht des Vereins. |
| KK14 | Niedrig: weitere Transfertexte (Weiterverkauf, Transfersperre, kein Platz im Kader, Ausstiegsklausel, Vorvertrag). | ✅ Nom/nom. |
| KK15 | Niedrig: „Pleite: FC … kann seine Rechnungen …“ (seine falsch bei die/pl), Lizenz-Transfersperre. | ✅ Nom, „die Rechnungen“. |
| KK16 | Niedrig: Supercup, Relegation (Meldung und Saisonbilanz), Pokalsensation (Subjekt), Serien-Rekord („länger als …“). | ✅ Nom/nom. |
| KK17 | Niedrig: eigener Verein und zweite Mannschaft als Subjekt (Entlassung, Abstieg, Saisoneröffnung, keine zweite Mannschaft, Ab- und Aufstieg der Zweiten). | ✅ Nom. |
| KK18 | Niedrig: Taktik („durchschaut“), Scoutbericht („Von seinen Stammkräften“), Tribünenausbau, Schuldzuweisung, Disziplinarstrafe („Zahlen muss …“). | ✅ Nom/nom, „Von den Stammkräften“. |
| KK19 | Kleinigkeit: Schlagzeilen „X gewinnt den DFB-Pokal!“, „X ist Deutscher Meister!“. | Bleibt wie in KE2 entschieden: Schlagzeile ohne Artikel. |

Gegenprobe im Spiel mit dem neuen Werkzeug `flutlicht-tools/artikelsweep.pl`:
- Neues Spiel ohne Lernstufen. Gespielt wird bis Tag 60 der nächsten Saison.
- Gesammelt werden alle Meldungen, Toasts, Seitentexte aller Reiter alle 25 Tage, `title` und `aria-label`.
- Verdächtig ist ein Vereinsname mit Artikel nach einer Präposition, oder am Satzanfang, wenn ein Verb folgt.
- Hoffenheim (1. Liga, rund 7700 Texte) und Schalke (2. Liga): nur noch die Pokal-Schlagzeile (KK19).
- Mit dem Code von 485d100: 47 verdächtige Muster (Kalender „bei 1. FC Köln“, Testspiel-Anfrage, Saisoneröffnung, Umbruch, Supercup, Relegation …).
## KL. Prüfung von a784c14 (Prüfung KK), Fürwörter zu Vereinen und männliche Formen für Frauen (popolupo, Prüf-Agent nur lesend; dazu Sweep im Spiel)

Ohne Befund blieben:
- Alle rund 60 Stellen aus KK haben den richtigen Fall, keinen doppelten Artikel und die richtige `esc`-Reihenfolge.
- Kein Verein als Subjekt hat mehr „sein/seine“ hinter sich.
- Texte über die Spielerin selbst (Vorstand, Entlassung, Jobwechsel, Karriere, Presse mit `{w:…}`, Kabine, Statistik-Meldungen) stimmen.

| Nr. | Fund | Stand |
|---|---|---|
| KL1 | Niedrig: Titel im Verhandlungsfenster „FC Schalke 04 sagt Ja“, „… hat genug“, darunter schon „Der FC Schalke 04 will …“. | ✅ Nom. |
| KL2 | Kleinigkeit: In der Klammer mitten im Satz „(Der FC … zahlt …)“. | ✅ nom. |
| KL3 | Kleinigkeit: `\w` kennt kein „ü“, `{g:für}` und `{verein:für}` blieben roh stehen. | ✅ Fall mit Umlaut in `fanText` und `platzhalter`. Test. |
| KL4 | Niedrig: Ehrungen-Seite „Trainer der Saison“ auch für die Spielerin. | ✅ Ehrung merkt das Geschlecht, die Seite zeigt „Trainerin der Saison“. |
| KL5 | Niedrig: Jobkarten „sucht einen neuen Trainer“ bei einer Spielerin. | ✅ `{w:einen neuen Trainer\|eine neue Trainerin}`. |
| KL6 | Kleinigkeit: „Der FC … soll zeigen, dass sie mithalten können“. | ✅ „dass die Mannschaft mithalten kann“. |
| KL7 | Mittel: Stab-Karten (Abwerben, Co-Trainer wird Cheftrainer) mit „ihm“, „er“, „Dein Co-Trainer“, auch für Mitarbeiterinnen (30 % des Stabs). | ✅ Neuer Platzhalter `{mw:er\|sie}` nach dem Mitarbeiter der Karte. Test in `tests/presse.js`. |
| KL8 | Niedrig: „sein Ruf leidet“ auch bei einer Scoutin. | ✅ „ihr Ruf“. Test in `tests/scouting.js` (die Scoutin dort ist eine Frau). |
| KL9 | Kleinigkeit: Computer-Trainerinnen (befördert aus dem Stab) als „Trainer …“ vor dem Spiel, „Ihr Kollege“ in der Presse. | ✅ „Trainerin“ nach `c.w`, „Ihr Gegenüber“. |
| KL10 | Mittel: Der Co-Trainer heißt an rund 60 Stellen „der Co-Trainer … er“, auch wenn es eine Frau ist. | Vorläufig entschieden in KM: „der Co-Trainer“ bleibt als Rolle. Umgestellt sind die Stellen, die eine bestimmte Person meinen. |

Sweep im Spiel (`flutlicht-tools/artikelsweep.pl`, erweitert):
- Neu: Textreste („undefined“, „NaN“, „null“, offene Platzhalter, „[object“, doppelter Artikel, Leerzeichen vor Satzzeichen).
- Neu: `ARTIKEL_FRAU=1` (Spielerin; Sätze mit ihrem Namen und „er/sein/der Trainer“), `ARTIKEL_LERN=1` (Lernstufen), Jobwechsel nach einer Entlassung.
- Hoffenheim, Schalke, Würzburger Kickers (mit Entlassung und Jobwechsel), Bochum und Freiburg (Spielerin, Lernstufen): keine Textreste, keine männliche Form neben ihrem Namen.
## KM. Co-Trainer und Co-Trainerin (popolupo, aus KL10)

Vorläufige Entscheidung:
- Fast alle der rund 200 Stellen meinen die Rolle, die für dich entscheidet: „AUTO: der Co-Trainer übernimmt“, „Co-Trainer stellt auf“, „Die Halbzeitansprache hält der Co-Trainer“, „Tipp vom Co-Trainer“. Das ist wie „der Vorstand“ oder „der Verein“.
- Ein Verein kann zwei Co-Trainer haben (`RST.rollen.co.plaetze` 2). Für die Rolle gibt es also kein eindeutiges Geschlecht.
- Deshalb bleibt die Rolle „der Co-Trainer“.
- Nach dem Geschlecht richten sich alle Stellen, die eine bestimmte Person mit Namen meinen:
  - Stab-Seite und Meldungen über `stabRolle` (schon vorher);
  - Stab-Karten über `{mw:…}` (KL7);
  - Scoutin (KL8);
  - neu: „X wird Cheftrainerin beim …“ (Beförderung aus dem Stab) und „Nachfolgerin X setzt auf …“ (Trainerwechsel eines Computer-Vereins).
- Test in `tests/karten.js`: Die Co-Trainerin wird Cheftrainerin, Meldung und Trainer im Pool als Frau. Gegenprobe auf 105f3b4: rot.
## KN. Prüfung von 0c77ddf (KM) und Jobwechsel: was am alten Verein hängt (popolupo, Prüf-Agent nur lesend; dazu Probe im Spiel)

`takeJob` wird von `showFired` (nach der Entlassung) und von `karteJobwechsel` (Karten „jobangebot“ und „rettung“) aufgerufen. Viele Felder waren schon richtig zurückgesetzt oder tragen Verein und Saison als Stempel, darunter Angebote, Verhandlungen, Aufträge, Boni, Kredite, Testspiele, Trainingslager, Presse-Termine, Werbung, Bau, Zielgespräch, Standards, Liga-Elf und Abwerben. Die Lernstufen bleiben bei dir, so ist es gewollt.

| Nr. | Fund | Stand |
|---|---|---|
| KN1 | Hoch: Weiterverkaufsanteile der eigenen Jugend (`S.jgAb`, ohne Verein gespeichert) zahlten nach dem Wechsel bis zu fünf Jahre an den neuen Verein. | ✅ Verfallen beim Wechsel, sie gehören dem alten Verein. |
| KN2 | Hoch: Spieler, die du an deinen künftigen Verein verliehen hattest: Am Saisonende zog „dein“ Verein still die Kaufoption, ohne Buchung und ohne dich. Dazu zahlte er das volle Gehalt, obwohl der Anteil vereinbart war. | ✅ Beim Wechsel wird daraus eine normale Leihe zu dir: volles Gehalt, keine Kaufoption. `leiheEnde` zieht für deinen Verein nie still eine Option. |
| KN3 | Hoch: Profis, die du in die Zweite geschickt hattest, verschwanden beim nächsten Neuaufbau der Zweiten aus der Welt (Amateur-Zweite). Bei Hoffenheim II oder Stuttgart II blieben sie für immer dort. | ✅ Sie gehen beim Wechsel an den alten Verein zurück. |
| KN4 | Mittel: Offene Presse-Aussagen (Rückendeckung, Kampfansage) wurden beim neuen Verein abgerechnet: „Jetzt ist er weg“, Glaubwürdigkeit, Fans. | ✅ Offene Aussagen verfallen, erledigte bleiben. |
| KN5 | Mittel: Die Lizenz-Transfersperre des neuen Vereins galt für dich nicht, die des alten fiel weg. | ✅ Die alte Sperre bleibt beim alten Verein (`finanzenJobwechsel`), die des neuen gilt für dich. |
| KN6 | Niedrig: Der alte Verein behielt den Vorstandsstand von vor deiner Zeit, mit Ultimatum, und deinen Stil. Der neue Computer-Trainer konnte sofort wieder fliegen. | ✅ Frischer Vorstand und der Stil des neuen Trainers wie bei `kiTrainerWechsel`. |
| KN7 | Niedrig: Fangespräch, Sponsorentag und Spielverlegungen waren beim neuen Verein gesperrt, weil sie ohne Verein gezählt wurden. | ✅ Beim Wechsel frei. |

Alles läuft in der neuen Hilfe `vereinsDatenJobwechsel(alt,neuId)` (js/saison.js), aufgerufen vor `S.my=id`.

Tests und Gegenproben:
- Neuer Test `tests/jobwechsel.js`, 8 Prüfungen: Amateur-Zweite und simulierte Zweite. Gegenprobe auf 0c77ddf: alle 8 rot.
- Probe im Spiel: Hoffenheim mit Lernstufen, an Tag 120 Wechsel zu einem Drittligisten. Danach alle Seiten und 60 Tage weiterspielen: keine Fehler.
## KO. Prüfung von c9d3011 (KN) und Geld des eigenen Vereins an den Büchern vorbei (popolupo, Prüf-Agent nur lesend; dazu Kassenprobe im Spiel)

Alle 31 direkten Änderungen von `.cash` im Code sind abgesichert: Schleifen über alle Vereine lassen dich aus, Käufer und Verkäufer sind geprüft, Kredite stehen bewusst außerhalb von `S.fin`. Kein `money()` hat ein falsches Vorzeichen.

Gegenprobe im Spiel mit dem neuen Werkzeug `flutlicht-tools/kasse.pl`:
- Nach jedem Schritt wird die Änderung der Kasse mit der Änderung aller Buchungen verglichen. Beim Saisonwechsel zählen die alten Buchungen weiter.
- Hoffenheim, Würzburger Kickers (mit Jobwechsel) und HSV (mit Lernstufen), je 1,3 Saisons: keine Abweichung.

| Nr. | Fund | Stand |
|---|---|---|
| KO1 | Mittel: Was am 1. Juli bucht, fiel zwischen zwei Saisons: gezogene Kaufoptionen, Ausbildungsentschädigung und Weiterverkaufsanteile der Jugend. Es wurde in die alte Saison gebucht, nach deren Abschluss, und gleich danach mit `S.fin={}` gelöscht. Es fehlte in Finanzübersicht, Saisonbilanz, Archiv und Nebenziel. | ✅ Der Juni-Bericht kommt jetzt zuerst. Was danach am 1. Juli bucht, steht in der neuen Saison, und der Juli-Stand rechnet es heraus (BY6 gilt weiter). Probe im Spiel: Kaufoption 6,76 Mio € steht in der neuen Saison, auf c9d3011 fehlte sie. Test in `tests/finanzen.js`. |
| KO2 | Mittel: Jobwechsel zwischen 1. März und 31. Mai: Offene Lizenzauflagen gingen verloren, beim alten wie beim neuen Verein. | ✅ Die Auflage des alten Vereins bleibt dort, die des neuen gilt für dich, mit Meldung. Test in `tests/jobwechsel.js`. |
| KO3 | Niedrig: In alten Spielständen konnte die Zweite noch einem früheren Verein gehören. Dann gingen ihre Profis an den falschen Verein. | ✅ An den Verein, dem die Zweite gehört (`S.zwV`). |
| KO4 | Niedrig: Die Monatsliste der Finanzen wurde nie neu begonnen und zeigte alle Monate seit Spielbeginn. | ✅ Neu ab Juli. |
| KO5 | Kleinigkeit: Die Sponsorentag-Belohnung buchte in die eigene Kategorie „Sponsoren“ neben „Sponsor“. | ✅ „Ereignisse“. |
| KO6 | Kleinigkeit: In `tests/README.md` fehlte bei der Zeile zu `jobwechsel.js` eine Spalte. | ✅ |
## KP. Prüfung von 2af3078 (KO) und Saisonwechsel: was je Saison gilt (popolupo, Prüf-Agent nur lesend; dazu Messung des Spielstands)

Ohne Befund blieben:
- Die Übernahme der Buchungen vom 1. Juli; Saisonbilanz und Archiv entstehen schon am Saisonende.
- Fast alle Felder je Saison tragen die Saison als Stempel oder werden in `newSeasonLauf` zurückgesetzt.
- Die Reihenfolge im Saisonwechsel: Altern vor dem Aufrücken, Europapokal und Supercup aus der Bilanz.

| Nr. | Fund | Stand |
|---|---|---|
| KP1 | Mittel (Fehler aus KO2): Der Nachweis am 31. Mai löschte die Auflage eines Computer-Vereins nicht. Ein Jobwechsel im Juni brachte eine längst erledigte Auflage mit, schlimmstenfalls mit einer Transfersperre für einen Verein, der bestanden hatte. | ✅ `kiLizenzPruefen(true)` erledigt die Auflage. Übergabe in beide Richtungen nur, solange gespielt wird. Test in `tests/jobwechsel.js`. |
| KP2 | Niedrig: Der Insolvenzzähler am 1. Juli zählt jetzt vor den Buchungen des 1. Juli. | Bleibt (vorläufig entschieden): Was am 1. Juli bucht, gehört zum Juli, wie in KO1. |
| KP3 | Niedrig: Der KO-Test in `tests/finanzen.js` ruft den Übertrag nicht selbst auf. | Bleibt: Den Übertrag prüft die Probe im Spiel aus KO1 (Kaufoption über den 1. Juli). |
| KP4 | Niedrig: Kampagnen hoben die Anhänger zum Saisonwechsel über 1,4 je Platz, den Deckel im Saisonwechsel. | ✅ Gleicher Deckel. Test in `tests/marketing.js`. |
| KP5 | Niedrig: Ein als unverkäuflich markierter Spieler, der ging und später zurückkam, war wieder still unverkäuflich. | ✅ Merker fällt bei der Rückkehr. Test in `tests/marketing.js`. |
| KP6 | Niedrig (Spielstand): Einige Felder wachsen je Saison ohne Deckel (Kartensperren, Trainingslager, Presse-Zähler …), zusammen 2–4 KB je Saison. | Bleibt: Messung im Spiel, siehe unten. |

Messung im Spiel (Hoffenheim, vier Saisons, Länge des Spielstands in Zeichen):

| Zeitpunkt | Spielstand |
|---|---|
| Start 2026 | 1,94 Mio |
| 2027 | 2,90 Mio |
| 2028 | 3,17 Mio |
| 2029 | 3,22 Mio |
| 2030 | 3,23 Mio |

- Der Sprung im ersten Jahr kommt von den Spielerakten (`pl`). Danach wächst der Spielstand kaum noch.
- Die Transferliste `wl` ist auf 600 Einträge gedeckelt.

Dazu:
- Alte Spielstände von 485d100 und 63c8fff laden im heutigen Code und laufen ohne Fehler über den Saisonwechsel.
- Fuzz-Lauf mit Leverkusen, Wolfsburg, Fürth und Ingolstadt bis 2032 mit 21 Jobwechseln: keine Fehler.
## KQ. Prüfung von 81d8c96 (KP) und Spieler, die verloren gehen, doppelt sind oder an zwei Orten stehen (popolupo, Prüf-Agent nur lesend; dazu Probe im Spiel)

Ohne Befund blieben:
- `PIX`: keine Kopien von Spielerobjekten, `reindex` nach jedem Entfernen.
- Keine doppelte Mitgliedschaft zwischen Liga, Jugend, Zweiter und Ausland.
- Aufstellung, Bank, Standards und Kapitän werden bei jeder Verwendung gegen den Kader geprüft.
- Alle Wege, auf denen ein Spieler geht (Verkauf, Klausel, Tausch, Freigabe, Vertragsende, Karriereende, Ausland, Jobwechsel).
- Leihen: `leiheEnde` vor Auf- und Abstieg.
- Ob `neuzugang` den Merker „unverkäuflich“ auf jedem Rückweg löscht (aus KP5).

Probe im Spiel (neu, nach jedem Schritt):
- Jeder Spieler steht an genau einem Ort, `PIX` zeigt auf dasselbe Objekt.
- `p.team` ist gültig, keine Leihe an sich selbst, keine fremden Spieler in der Aufstellung.
- Hoffenheim (dazu mit zwei abgestellten Profis), Würzburger Kickers (mit Jobwechsel) und Schalke, je zwei Saisons: keine Auffälligkeit.

Die Funde betreffen fast alle die abgestellten Profis in der Zweiten (`zwP`). Den Weg in die Zweite und zurück gab es, aber Auf- und Abstieg der Zweiten, Verkauf und Vertragsende kannten sie nicht.

| Nr. | Fund | Stand |
|---|---|---|
| KQ1 | Mittel (zu KP1): Die Saison endet wegen der Wochenverschiebung manchmal schon am 30. Mai. Ein Jobwechsel dann verlor offene Lizenzauflagen, weil die Übergabe an die Phase „Spiel“ gebunden war. | ✅ Übergabe nach Datum, vor dem 31. Mai (`lizenzVorNachweis`). Test in `tests/jobwechsel.js`. |
| KQ2 | Hoch: Stieg die simulierte Zweite (Hoffenheim II, Stuttgart II) ab, bekamen abgestellte Profis bis 22 einen Amateurvertrag mit einem Jahr und verschwanden am 1. Juli aus dem Spiel. Ältere wurden still vereinslos. | ✅ Vor dem Abstieg kehren alle abgestellten Profis mit Vertrag in den Profikader zurück, mit Meldung. Test in `tests/zweite.js`. |
| KQ3 | Mittel: In der simulierten Zweiten entschied beim Saisonwechsel deren Computer-Verein über ihren Vertrag, still. Mit 24 kehrten sie nie zurück. | ✅ Endet der Vertrag oder werden sie zu alt, kehren sie vor dem Saisonwechsel zurück. Dann gilt für sie, was für alle deine Spieler gilt. Test in `tests/zweite.js`. |
| KQ4 | Mittel: Stieg die Amateur-Zweite in die 3. Liga auf, bekamen abgestellte Profis einen neuen Vertrag über drei Jahre zum halben Gehalt beim neuen Verein. | ✅ Sie bleiben deine Spieler, mit ihrem Vertrag. Test in `tests/zweite.js`. |
| KQ5 | Mittel: „In die Zweite“ bei voller Zweiter änderte den Spieler trotzdem: Abschied in der Kabine, Versprechen hinfällig, Merker `zwP`. | ✅ „Voll“ wird vorher geprüft. Test in `tests/zweite.js`. |
| KQ6 | Mittel: Abgestellte Profis ließen sich auf der Karte der Zweiten als Amateure verkaufen, zum halben Wert, ohne Weiterverkaufsanteil des früheren Vereins. Die Karte versprach beim Aufrücken einen neuen Vertrag. | ✅ Kein Verkauf, die Karte nennt den bestehenden Vertrag. Test in `tests/zweite.js` (auf 81d8c96: Verkauf für 1,5 Mio €). |
| KQ7 | Mittel: Aufrücken eines Spielers, den die simulierte Zweite nur geliehen hat. Die Leih-Automatik konnte Spieler an die eigene Zweite verleihen. | ✅ Leihspieler rücken nicht auf (Hinweis). Keine Leihen zwischen einem Verein und seiner Zweiten. |
| KQ8 | Niedrig: Tribüne und feste Bank blieben über den Weg in die Zweite und zurück gesetzt. | ✅ Fallen weg. Test in `tests/zweite.js`. |

Gegenprobe auf 81d8c96: alle neuen Prüfungen rot.

Messung des Spielstands (zu KP6), Hoffenheim:
- Die Spielerakten wachsen im ersten Jahr von 680 auf 1.300 Zeichen je Spieler. Dazu kommen Verletzungsverlauf, Saisonzeile, Karriere, Rückfallrisiko und Trainingswerte.
- Danach wächst kaum noch etwas. Der Verletzungsverlauf ist auf `RMD.verlaufTage` begrenzt.
- Die Windows-App schreibt in eine Datei, der Browser packt bei Bedarf. Keine Änderung.

Kassenprobe nach KO1 (Werkzeug angepasst: Übertrag am 1. Juli nicht doppelt zählen): drei Vereine, keine Abweichung.

Breite Testreihe auf 81d8c96 (33 Tests): grün bis auf den bekannten Fehlalarm in `kabine` („Konkurrent“). `lizenz`, `code`, `gegnerinfo`, `pruefungen` und `vor-tag-ende` laufen in der Hülle nicht (sie brauchen `fs`), unter Node hier nicht gelaufen.
## KR. Prüfung von 034b37f (KQ) (popolupo, Prüf-Agent nur lesend; dazu Proben im Spiel)

Ohne Befund blieben:
- Altern und Vertragslauf der zurückgekehrten Profis: je einmal.
- Die übrigen Aufrufer von `zweiteHoch`, `kabineInit`.
- `lizenzVorNachweis` in allen Phasen; die Texte.

| Nr. | Fund | Stand |
|---|---|---|
| KR1 | Mittel: Die Leih-Sperre aus KQ7 stand im Sternkauf `kiStern` statt in der Leihsuche `kiLeihKandidat` (der Suchausdruck traf die erste gleiche Zeile). | ✅ An der richtigen Stelle, der Sternkauf wie vorher. Test in `tests/zweite.js`. |
| KR2 | Mittel: Stieg Hoffenheim II ab, kürzte die Ligaklausel vorher das Gehalt der abgestellten Profis, dauerhaft. Die Meldung sagte „Vertrag und Gehalt bleiben“. | ✅ Die Ligaklausel gilt nicht für abgestellte Profis. Test in `tests/zweite.js`. |
| KR3 | Mittel: Die Rückkehr vor dem Vertragsende kam am 1. Juli, im selben Schritt lief der Vertrag aus. Keine Erinnerung, keine Verlängerung. | ✅ Rückkehr zu Beginn des letzten Vertragsjahres. Test in `tests/zweite.js`. |
| KR4 | Niedrig: In der Amateur-Zweiten verschwanden Profis mit auslaufendem Vertrag aus dem Spiel. Die Karte versprach 23-Jährigen die Rückkehr. | ✅ Im letzten Vertragsjahr zurück zu dir. Läuft der Vertrag doch aus, wird der Profi vereinslos wie jeder andere. Probe im Spiel (Gladbach): Der Profi wurde vereinslos und vom FC St. Pauli verpflichtet. Test in `tests/zweite.js`. |
| KR5 | Niedrig: Die Automatik der Zweiten meldete das Aufrücken eines Leihspielers, der nicht aufrücken darf, und verbrauchte damit ihren Platz. | ✅ Leihspieler sind ausgenommen. |
| KR6 | Niedrig: Profis, die nach der Saisonschleife zurückkehren, behielten Tore, Einsätze und Gelbe Karten der alten Saison. | ✅ Saisonwerte werden zurückgesetzt (`zweiteSaisonWerte`). |
| KR7 | Niedrig: Ein zurückkehrender eigener Profi galt als Neuer, seine Eigenschaften waren wieder unbekannt. | ✅ Nur echte Neue fangen bei null an. |
| KR8 | Niedrig: Die Liste der Zweiten zeigte für abgestellte Profis einen Verkaufswert. | ✅ „–“. |
| KR9 | Test: Die neuen Blöcke legten den Vertrag nicht fest und prüften das Ergebnis von `inDieZweite` nicht. | ✅ |

Gegenprobe auf 034b37f: beide geänderten Prüfungen rot.

Dazu:
- Fuzz-Lauf mit Stuttgart, Hoffenheim, Freiburg und Mainz (beide Vereine mit Zweiter in der 3. Liga) bis 2031, 15 Jobwechsel: keine Fehler.
- Spielerprobe mit zwei abgestellten Profis (Hoffenheim, Gladbach), je zwei Saisons: keine Auffälligkeit.
## KS. Prüfung von ba60ad5 (KR) (popolupo, Prüf-Agent nur lesend, kurz)

Ohne Befund blieben:
- Kein doppeltes Altern und kein doppelter Vertragslauf.
- Vereinslose aus der Zweiten sind gültige Vereinslose.
- `disziplinSaison` lässt sich mehrfach aufrufen, ohne Schaden.
- Der KR4-Test läuft unter Node und prüft das Richtige.

| Nr. | Fund | Stand |
|---|---|---|
| KS1 | Mittel: Neue Vereinslose aus der Zweiten behielten den Trainingstag der Zweiten (`p.ent`), den Trainingsplan und die Saisonwerte, auch Gelbe Karten. | ✅ Alles wie bei jedem Vereinslosen. Test in `tests/zweite.js`. |
| KS2 | Niedrig: Spieler der Amateur-Zweiten, die später aufrücken (Automatik am 1. Juli, von Hand im Herbst), brachten Saisonwerte der alten Saison mit. | ✅ Am 1. Juli werden die Saisonwerte aller Spieler der Zweiten zurückgesetzt, wie in der Saisonschleife. |
| KS3 | Mittel: Ein Profi im letzten Vertragsjahr ging in der Amateur-Zweiten am 1. Juli ohne die Verlängerung, die jeder andere eigene Spieler bekommen kann. | ✅ In die Zweite nur mit mehr als einem Jahr Vertrag („Verlängere erst“). Test in `tests/zweite.js`. |
| KS4 | Niedrig: Die Karte versprach 23-Jährigen die Rückkehr auch bei auslaufendem Vertrag und sagte nicht, wann ein Profi zurückkommt. | ✅ Die Karte nennt, was im Sommer geschieht: zurück zu Beginn des letzten Vertragsjahres oder vereinslos. |

Gegenprobe auf ba60ad5: die erweiterte Prüfung rot. Spielerprobe mit Gladbach über zwei Saisons: keine Auffälligkeit. Tests, die einen Spieler mit beliebigem Vertrag in die Zweite schicken (`jobwechsel`, `leihe`, `zweite`), legen den Vertrag jetzt fest.
## KT. Prüfung von cd536a1 (KS) und Textprüfung mit Trainerin (popolupo, Prüf-Agent nur lesend, kurz)

Ohne Befund blieben:
- „In die Zweite“: Die Absage zeigt einen Hinweis, keine Automatik versucht es wieder.
- Die Statistik der Zweiten entsteht vor dem Zurücksetzen der Saisonwerte.
- Die Karte der Zweiten in allen Fällen.

| Nr. | Fund | Stand |
|---|---|---|
| KT1 | Kleinigkeit (Textprüfung `artikelsweep`, Gladbach mit Trainerin): Die Schlagzeilen zu Meister und Pokalsieger standen ohne Artikel („SC Freiburg ist Deutscher Meister“). Für Vereine im Plural stimmte das Verb nicht. | ✅ „Der SC Freiburg ist Deutscher Meister“, „Würzburger Kickers gewinnen den DFB-Pokal“. Probe im Spiel mit beiden Vereinsarten. Die Erkennung der Meister-Meldung (`hilfen.js`) kennt beide Formen. |

Grün: `wettbewerbe`, `statistik`, Seitentest `texte`. Danach meldet die Textprüfung für Gladbach 0 verdächtige Muster und 0 Textreste, mit Trainerin keine männlichen Formen.
## KU. Prüfung der UX-Arbeit UX2 bis UX5 (18.12.2026, popolupo)

Geprüft wurde der Unterschied dbb38a1..061ffb8 auf Fehler: Unterreiter, Statuszeichen, Umschalter, Klickflächen, Zeichenreihenfolge, Zurückholen, Kontostand-Knopf, „bezahlbar“ und die Rückmeldung beim Tausch. Ohne Fund blieben die Zeichenreihenfolge, das Zurücksetzen beim Laden, `setSlot` (mit `darf(` in der ersten Zeile), der Filter „bezahlbar“, `RES_WORT`, `vorstandZone` und die aria-Angaben.

| Nr. | Fund | Stand |
|---|---|---|
| KU1 | Ein anderer Unterreiter übernahm die Rollstelle des vorigen Teils, weil die Spalten gleich hießen. Beispiel: Jugendkader weit unten, dann „Zweite Mannschaft“, die schon unten begann. | behoben: `seiteTeil` zeichnet wie eine neue Ansicht. Der Seitentest `layout` prüft jeden Unterreiter auf den Anfang oben (auf 061ffb8 rot) |
| KU2 | Bei 1001–1100 px (115 % auf 1280) rollte der Pokal wieder, weil die Leiste zwischen Kacheln und Bildschirm steht und `:has(+ .pk-schirm)` nicht mehr griff. | behoben: `:has(~ .pk-schirm)`. Layout bei 1100 px ohne Fund im Pokal |
| KU3 | Zwei Browser-Tests kannten die Unterreiter nicht: `ui-zwei-saisons` (Zweite und Jugendkader) und `ui-bedienung` (Offenes in der Post). | behoben: Sie klicken den Unterreiter. Unter Node mit Playwright hier nicht gelaufen |
| KU4 | Pokal- und Europapokal-Ergebnisse im Kalender hatten nur Farbe. | behoben: S, U oder N wie in der Liga |
| KU5 | Der Kontostand war auch bei gesperrten Finanzen (Lernstufen) ein Knopf und meldete nur „frei ab …“. | behoben: bei Sperre kein Knopf. Der Rauchtest prüft es mit Lernstufen (auf 061ffb8 rot) |
| KU6 | Ein gekürzter Sperrtext im Kader hatte keinen Hinweis mit dem ganzen Text. | behoben |
| KU7 | Der Lizenz-Knopf im Kopf war etwa 21 px hoch. | behoben: mindestens 24 px. Layout mit Lernstufen ohne Fund |
| KU8 | Nebenfund: Ab dem ersten Spiel rollte der Spielplan als ganze Seite (bei 1280 px um 58 px, bei 1100 px um 80 px). Ursache war die versteckte Auswahlliste „Spieltag ansehen“, die außerhalb der rollenden Spalte lag. Die Statistik-Seiten Rekorde und Karriere waren höher als der Bildschirm (+112 px). Den Layout-Test am Tag 26 traf beides nicht. | behoben: Die Spalte ist Bezugsrahmen der Liste. Ehrungen, Rekorde, Archiv, Karriere und Sammlung rollen unter der Kopfkarte. Layout am Tag 70 bei 1280 und 1100 px ohne Fund (vorher 2 und 3 Funde) |

## KV. Prüfung der Funde aus KU und des Merges von Lauf 69 (21.12.2026, popolupo)

Geprüft wurde 061ffb8..7a7397d (die Behebungen KU1 bis KU8) und die Konfliktlösung in der Aufstellung aus dem Merge 88b0f370 (Lauf 69). Ohne Fund blieben `seiteTeil` mit `render.tab=null`, der Kontostand-Knopf mit `kwSperre`, der Sperrtext-Hinweis, `:has(~ .pk-schirm)`, die Spalte des Spielplans als Bezugsrahmen und die Konfliktlösung (Stärke-Farbbänder und Zeichen ✕/! stehen beide da, der Hinweistext ist der neue).

| Nr. | Fund | Stand |
|---|---|---|
| KV1 | Ein Europapokalspiel mit Elfmeterschießen (Finale oder Rückspiel) stand im Kalender als U, im DFB-Pokal aber als S oder N. Grund: `euKalTermin` verglich nur die Tore. | behoben: Das Elfmeterschießen entscheidet wie im DFB-Pokal. Der Rauchtest prüft ein verlorenes Finale (auf 7a7397d rot) |
| KV2 | Die Statistik-Seiten rollen seit KU8 in einem eigenen Bereich. Er hieß auf jeder Seite gleich, darum begann zum Beispiel „Rekorde“ an der Stelle, bis zu der man im „Archiv“ gerollt hatte. | behoben: `data-roll` mit der gewählten Statistik, eine andere Seite beginnt oben. Der Rauchtest prüft es (auf 7a7397d rot) |
| KV3 | Die Erklärung am Spielfeld (aus dem Merge) sprach nur von einem farbigen Ring. Seit UX3 steht dort ! oder ✕. | behoben: Die Erklärung nennt beide Zeichen |
| KV4 | Nebenfund im Artikelsweep mit Trainerin und Lernstufen (Werder Bremen): Der Besuch im Zuhause (N185, aus Lauf 62) fragte „wie wohnt der Trainer?“, der Kapitän sagte „Trainer, haben Sie kurz Zeit?“. | behoben: weibliche Form über `trainerIn`. Sweep danach 0 Sätze mit männlicher Form (vorher 1) |

Tests: ansichten-rauch (231 Prüfungen, 0 Probleme), europapokal, statistik, Seitentest layout TSG am Tag 70 grün. Die Gegenprobe auf einer Kopie von 7a7397d meldet 9 Probleme (KV1 und KV2 in drei Welten).

Weitere Läufe am 21.12. auf dem Stand mit Lauf 69: Ein Spielstand der Alpha vom 14.12. (ab6cfdd) lädt fehlerfrei und spielt bis in die nächste Saison (altstand.pl). Vier Karrieren (Leipzig, Köln, Bochum, Regensburg) laufen bis 2031 ohne Fehler, mit 12 Jobwechseln, Auf- und Abstiegen. Der Artikelsweep mit Würzburger Kickers (Plural) findet nichts, mit Trainerin nur KV4. Vier weitere Karrieren mit Trainerin und Lernstufen (Frankfurt, Hertha, Cottbus, Verl) laufen bis 2030 ohne Fehler, mit 15 Jobwechseln.

**KW (21.12.2026, popolupo):** KV1 bis KV4 nachgeprüft, ohne Fund. Das Elfmeterschießen zählt aus Sicht des Heimvereins des jeweiligen Spiels, im Finale wie im Rückspiel; `data-roll` ist maskiert; `trainerIn` und der Artikel folgen `S.mgrW`.

