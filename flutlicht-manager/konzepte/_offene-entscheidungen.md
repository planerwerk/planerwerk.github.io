# Offene und vorläufige Entscheidungen

Stand: 10. November 2026. Automatisch aus Abschnitt 12 aller Konzepte zusammengestellt.

**Alle Punkte gelten, bis du widersprichst** (PLAN §1, Punkt 9). Keiner blockiert die Arbeit.

Am 7.11. habe ich viele Konzepte ohne Rücksprache geschrieben. Wo eine Entscheidung nötig war, habe ich sie getroffen und als „vorläufig“ markiert. Hier stehen alle an einem Ort. Ein kurzes „passt“ oder eine Änderung je Punkt reicht.

**Am wichtigsten, weil sie deine eigenen Regeln oder viel Datenarbeit berühren:**

1. **K12a, Frage 1:** Im Urlaub ohne 7-Tage-Grenze springen (Ausnahme von deiner Regel in PLAN §2).
2. ~~K32, Frage 1~~ **entschieden 8.11.:** echte Auslandsvereinsnamen, Spieler erzeugt.
3. **K02, Frage 1:** Zufall getrennt nach Spiel, Tag und Bereich, damit Neuladen kein neues Glück bringt.
4. **K06, Frage 1:** Seiten links und rechts in der Engine getrennt.
5. **K31, Frage 4:** Schwelle „lange schwach“ für deine Verkaufsregel: Notenschnitt 4,5 über die letzten 10 Einsätze.
6. **K09, Frage 1:** Kein „bewusst Gelb abholen“ als Spieleroption.

## K02 – Zufall, Kalibrierung, Schwierigkeit
Datei: `konzepte/K02-zufall-kalibrierung.md`

1. **Zufallsströme nach Spiel, Tag und Bereich** statt eines einzigen Stroms. Vorteil: Neuladen bringt kein neues Glück, Bereiche stören sich nicht, Tests werden genauer. Nachteil: etwas Umbau in `js/zufall.js` und an allen Stellen, die würfeln. Weil alte Spielstände ohnehin nicht weiterleben müssen (PLAN §1, Punkt 9), ist jetzt der günstigste Zeitpunkt.
2. **Drei Stufen** (Leicht, Normal, Schwer). Eine vierte („Legende“, ohne Erinnerungen und mit sehr ungeduldigem Vorstand) kann später dazukommen.
3. **Seed eingeben** beim Start als Option für Fortgeschrittene, versteckt im Startbildschirm.
4. **Rangkorrelation 0,6–0,8** als Maß für „Glück gleicht sich aus“ ist ein geschätzter Startwert. Er sollte mit echten Daten geprüft werden (Marktwert-Rang vor der Saison gegen Abschlusstabelle).

**Mit dir entschieden (10.11.): Die Reichen werden reicher, aber mit Maß** (K02 §5.3a), als Folge der Regeln ohne Zuschlag. Die Titel folgen dem Vereinswert (Kader, Finanzkraft, Ansehen, Infrastruktur, Stab): mindestens 85 % an die drei wertvollsten, ein einzelner weit vorn etwa zwei Drittel. Über Jahrzehnte dürfen sich die Verhältnisse verschieben. Champions League, Europa League und Conference League kommen langfristig ins Spiel (K37). Vorläufig: Europapokal-Pauschale bis dahin, Gründe für Machtwechsel (Ansehen sinkt ohne Erfolg, Fehler der Computer-Vereine, Talent-Jahrgänge), Langzeitziel mindestens drei verschiedene Meister in 30 Saisons.

## K03 – Spielermodell (Umsetzung U3)

1. **Platz für Stärken nach Klasse:** Ein Spieler hat bis Stärke 64 Platz für 1 Stärke, bis 74 für 2, bis 84 für 3, darüber für 4 (`lernen.platz`). Ohne diese Grenze stieg die Zahl der Stärken in sechs Saisons von 0,9 auf 3,2 pro Spieler, weil alle Vereine lernen und niemand verlernt. Mit der Grenze pendelt sie sich bei etwa 1,8 ein.
2. **Startverteilung im Gleichgewicht:** Neue Spieler bekommen gleich so viele Stärken, wie sich auf Dauer einstellen (etwa 1 bis Stärke 64, 2 bis 74, 3 bis 84, sonst 3–4). Sonst würde die Welt in den ersten Saisons merklich „besser“.
3. **Lerntempo halbiert:** leicht 6 %, mittel 3 %, schwer 1,5 % pro Woche (etwa 17, 33 und 67 Wochen). So haben aufstrebende Spieler länger etwas zu lernen und das Lernziel bleibt eine echte Entscheidung.
4. **Fünf Lernplätze je Verein** (K07 §12 Nr. 4) auch für Computer-Vereine. Der Co-Trainer gibt freie Plätze den jüngsten Spielern. Wählst du selbst ein Ziel und alle Plätze sind belegt, gibt der Spieler mit dem geringsten Fortschritt unter den vom Co-Trainer gewählten seinen Platz ab.
5. **Lernen im Spiel:** Ein Erfolg baut auch den Fortschritt zur passenden Schwäche ab. Fortschritt zu einer Schwäche verjährt um 1 % pro Woche. Sonst wurde fast jeder Spieler mit vielen Karten über die Jahre „ungestüm“.
6. **Fehlerkonto nur dort, wo Fehlschläge selten sind:** Es sinkt bei verschossenen Elfmetern (−25), verlorenen Kopfballduellen vor einem Gegentor (−10), Fehlgriffen des Torwarts (−25) und vergebenen Großchancen (−5). Bei Freistößen und Fernschüssen geht der Großteil daneben, dort kostet ein Fehlschuss nichts.
7. **Kopfballduell vor einem Gegentor** verliert der schwächste Verteidiger auf dem Platz. Einen Fehlgriff des Torwarts gibt es bei 30 % der Kopfballgegentore.
8. **Altersverlust:** Professionalität wirkt mit dem Faktor 1,5 − 0,05 × P (P 20: halb so oft, P 10: wie beschrieben). „langsam“ kommt ab 33 nur bei Feldspielern ohne „schnell“.

## K04 – Match-Engine
Datei: `konzepte/K04-engine.md`

1. **Links und rechts** (geändert durch K06 §5.7: Seiten getrennt, ohne zusätzliche Regler). Ursprünglich: ein gemeinsamer Bereich „außen“. Getrennte Seiten (unser linker Flügel gegen ihren rechten Verteidiger) wären tiefer, aber teurer im Balancing. Vorschlag: K06 entscheidet, wenn die Grundordnungen stehen.
2. **Schiedsrichter** bekommen vorläufig nur einen Strengefaktor je Spiel. Echte Profile mit Namen und Ruf kommen mit K09, wenn das Sportgericht gebaut wird.
3. **Videobeweis** nur als seltenes Ereignis „Tor aberkannt“ (etwa 3 % der Tore, Zahl prüfen). Keine eigene Mechanik.
4. **Wetter und Rasen** später mit K26 (Rasenqualität, Platzwart). Bis dahin kein Wetter.
5. **Abseits** zählt nur als Statistik und als „Tor aberkannt“, ohne Taktik (Abseitsfalle vielleicht in K06).
6. **Heimvorteil** niedriger als heute (×1,03 statt ×1,04/1,03), weil er in den letzten Jahren gesunken ist. Kalibrierung in K02 entscheidet den Endwert.

## K05 – Live-Spiel
Datei: `konzepte/K05-live-spiel.md`

1. **Konferenz nur bei gleicher Anstoßzeit,** frühere Spiele des Tages optional als Zuschauer vorher (löst I6).
2. **Kein Wechsel für Gehirnerschütterung** in der Bundesliga, bis eine Einführung belegt ist. Stellschraube vorhanden.
3. **Augenzwinkernde Ansprache** als eigene Tonlage mit halber Wirkung, aber besserer Stimmung (We-Are-Football-Idee, eigene Texte).
4. **Live-Stand wird bei jeder Pause gespeichert.**

Bei der Umsetzung (U4a):
5. **Keine Nachspielzeit** als eigene Minuten. Die Anzeige kann sie später zeigen, gespielt werden 90 (bzw. 120) Minuten. „Zeit schinden“ wirkt deshalb nur über weniger Angriffe und Gelbe Karten.
6. **In der Halbzeit** wirken Ausrichtung und Einsatz sofort, die Grundordnung nach 5 Minuten, mit „Taktik betonen“ ebenfalls sofort.
7. **„Sehr offensiv“ und „offensiv“ greifen auch öfter an** (×1,10 bzw. ×1,05, defensiv entsprechend seltener), nicht nur gefährlicher. Sonst brachte „alles nach vorn“ bei 0:1 in der 70. Minute nur 2 Prozentpunkte mehr Punktchance (Ziel 3–8), jetzt etwa 5.
8. **Computer-Trainer** wechselt im Fenster 55.–86. Minute mit 13 % je Minute bis zu zwei Spieler je Gelegenheit: zuerst Verletzte (sofort), dann Müde (Frische unter 65 %), Spieler mit Gelb, und frische Beine (Frische unter 93 %), aber nur, wenn der Ersatz höchstens 6 Punkte schlechter ist als der müde Spieler auf dem Platz. Ergebnis: 4,3–4,5 Wechsel je Team, 98 % zwischen der 55. und 85. Minute. Die Bundesliga lag 2023/24 bei etwa 9,1 Wechseln je Spiel, also gut 4,5 je Team (The Analyst, Stand März 2024).
9. **Verletzte humpeln** bis zum Wechsel weiter (Frische höchstens 30 %). Ohne freien Wechsel spielen sie verletzt zu Ende.
10. **Zuruf an einen Spieler** (bis K15): Lob +2 % für 10 Minuten und Selbstvertrauen +0,3. Kritik: Kämpfer +3 %, Diva oder nervenschwach −2 % und Selbstvertrauen −0,3, Hitzkopf +1 % und 50 % mehr Fouls, alle anderen +1 % und Selbstvertrauen −0,15.
11. **Kurzeinsätze unter 20 Minuten** bekommen keine Note und ändern die Form nicht, zählen aber als Einsatz und für die Spielpraxis.
12. **Vorspulen** („bis zur Halbzeit“, „zum Abpfiff“) übergibt deine Entscheidungen für diese Zeit an den Co-Trainer. Er wechselt dann auch Verletzte und Müde.
13. **Elfmeter halten erst nach der Ausführung an** (Treffer über „Tor“, Fehlschuss über „Elfmeter“). Den Schützen vorher zu ändern, braucht die Schützenliste aus K06 (U5).
14. **Gelb-Rot-Gefahr** hält nur bei verwarnten Abwehrspielern, Sechsern, Ungestümen und Hitzköpfen an. Mit jeder Gelben Karte wären es im Schnitt 6 Halte pro Spiel, jetzt etwa 5,5 (Ziel 3–6).
15. **Halbzeit-Einschätzung des Co-Trainers:** schwächster und stärkster Bereich im Vergleich zum Gegner und wer schon platt ist, immer zutreffend, bis K16 die Genauigkeit an seine Qualität bindet.
16. **Frühere Spiele des Tages als Zuschauer** (4.1) sind noch nicht gebaut. Sie erscheinen in der Konferenz mit Endstand.
17. **Elfmeterschießen** endet, sobald eine Mannschaft uneinholbar führt (wie im echten Spiel). Vorher wurden immer fünf Schüsse je Seite gerechnet.

## K06 – Taktik
Datei: `konzepte/K06-taktik.md`

1. **Seiten getrennt** (5.7). Das ändert die vorläufige Entscheidung in K04 §12, Punkt 1. Grund: Der Fuß und die Positionen links und rechts aus K03 bekommen erst so eine echte Bedeutung, und es kostet keine zusätzlichen Regler.
2. **Keine getrennte Ordnung mit und ohne Ball** wie in FM26. Zu viel Bedienung für den Nutzen.
3. **Vertrautheit je Mannschaft,** nicht je Spieler. Neuzugänge senken sie pauschal. Je Spieler wäre genauer, aber schwer lesbar.
4. **Fünf Stufen der Ausrichtung** statt drei. „Konter“ wandert von der Ausrichtung zum Spielstil.
5. **„Spiel der Saison“ ohne Höchstzahl,** gebremst durch den Kater.
6. **Weggelassen:** Raum- oder Manndeckung, Abseitsfalle, Standardvarianten. Kann später kommen, wenn es sich den Platz verdient.

Bei der Umsetzung (U5a):
7. **Felder im Spielstand:** `form`, `tac`, `ein` bleiben, dazu am Verein `stil`, `vt` (Vertrautheit), `rollen` (je Grundordnung), `einstellung`, `schuetzen`, `kater`, im Spielstand `stilVerlauf`. Ein gemeinsames Objekt `t.taktik` wie in 3.5 hätte nur umbenannt.
8. **Stile ausbalanciert** mit einer Stil-Matrix (gleich starke Teams, volle Umsetzung): Ballbesitz Kontrolle 1,13 und Angriffe 0,90, Pressing Angriffe 1,07 und Konter gegen sich 1,35, Mauern Kontrolle 0,88, Angriffe 0,85, eigene Konter 1,0, Abwehr 1,10, Konter mit eigenen Kontern 2,1 und Angriffen 0,88, Flügelspiel +15 statt +25 Prozentpunkte außen. Mit den Startwerten war Ballbesitz klar am stärksten, Konter schlug Pressing nicht.
9. **Kreislauf mit Dämpfung:** Wer im Kreislauf verliert, verliert zusätzlich 80 % seiner Stil-Vorteile (× Umsetzung des Siegers). Mit nur +6 % Chancen für den Sieger gewann Pressing gegen Ballbesitz nicht öfter als gegen Pressing.
10. **Kreislauf-Test** als Mittel über die vier Paare (Ziel 3–8 Prozentpunkte, jedes Paar positiv), weil die Stile verschieden stark sind und ein einzelnes Paar die Grundstärke mitmisst. Ergebnis etwa +7.
11. **Kater:** 10 Tage und ×0,955, damit er das nächste Wochenendspiel trifft. Mit 7 Tagen und ×0,97 hätte „Spiel der Saison“ jede Woche nichts gekostet.
12. **Computer-Trainer** wählen zwischen den Stilen ihrer Lage nach Umsetzung und Kreislauf gegen den Stil des Gegners (Gewicht 0,3). Ohne das mauerten Außenseiter gegen Ballbesitz und verloren den Kreislauf, die Favoriten gewannen 80 % gegen die Letzten. Ihre Grundordnung prüfen sie alle vier Wochen, nicht jede Woche (Rechenzeit). „Spiel der Saison“ im Pokal ab dem Viertelfinale und in der Relegation, Derbys folgen mit K31.
13. **Lieblingsstil** jedes Vereins per Zufall (ausgewogen dreifach gewichtet), bis K31 Vereinsprofile bringt. Dein Verein startet mit seinem Lieblingsstil (Vertrautheit 70).
14. **Neuzugang** senkt die Vertrautheit nur, wenn er mindestens Teamniveau − 2 hat (also wahrscheinlich Stammspieler wird).
15. **Einstellung zum Spiel** gilt nur für das nächste Spiel und springt danach auf „normal“ zurück.
16. **Wunder-Ordnung-Test** mit Kunst-Elf: je Grundordnung elf gleich starke Spieler auf ihren Stammpositionen mit passendem Fuß. Mit dem echten Kader gewinnt sonst die Ordnung, die zu den vorhandenen Positionen passt.

## K07 – Training
Datei: `konzepte/K07-training.md`

1. **Plan nach Abstand zum Spiel** statt nach Wochentagen. Grund: Spieltage über das Wochenende verteilt und englische Wochen.
2. **Eine Einheit pro Tag,** Doppeleinheiten nur in Vorbereitung und Pausen.
3. **Belastungssprung** als Verletzungsursache, kein „optimaler Bereich“ (Studienlage, siehe 5.4).
4. **Fünf Einzeltrainingsplätze** bis zum Trainerstab (K16).
5. **Trainingsspiel** als eigene Einheit, weil es Reservisten Spielpraxis gibt und in der Community gewünscht wird.

Bei der Umsetzung (U6a):
6. **Belastung als gleitendes Mittel** über 7 und 28 Tage (zwei Zahlen je Spieler) statt 28 einzelner Tageswerte. Gewohnte Last mindestens 2 pro Tag, sonst wäre nach dem Urlaub jeder erste Trainingstag ein riesiger Sprung (Risiko ×35).
7. **Regeneration** bringt netto +1 Frische. „+4 statt Verlust“ ist als Unterschied zu einer normalen Einheit gelesen. Dazu Grunderholung 2,1 statt 3 pro Tag: Sonst waren Spieler nach drei Spielen in acht Tagen wieder bei 86 % statt 72–82 %. Die Standardwoche endet dadurch bei etwa 97 % Frische vor dem Spiel (statt 100 %), das kostet unter 1 % Stärke für alle gleich.
8. **Standardwoche** mit den mittleren Tagen Taktik, Kondition, Technik (in dieser Reihenfolge). Bei sieben Tagen Abstand bleiben zwei mittlere Tage, so gibt es zwei Taktik-Einheiten wie in 5.3 vorgesehen. Der Entwicklungsreiz dieser Woche (1,5) ist der Normalwert (Faktor 1), die Spanne 0,5 bis 1,25.
9. **Kondition wirkt stärker auf die Ermüdung** (im Spiel und nach dem Spiel): Kondition 68 ermüdet etwa 25 % schneller als 84. Vorher brachte Training gegenüber „Schonen“ kaum etwas.
10. **Trainingsverletzungen:** Grundrate 0,00026 je Einheit, damit 40–55 % aller Verletzungen im Training passieren. Das passt zur UEFA-Studie (Spiel 27,5, Training 4,1 Verletzungen je 1000 Stunden) bei üblichen Trainings- und Spielstunden.
11. **„Training wirkt“ wird über die Wirkung geprüft** (Startelf stärker, Kondition höher, nicht mehr Ausfälle), nicht über Punkte: Punkte schwanken über wenige Saisons um ±7 je Saison. Gemessen: Startelf +0,4 bis +0,5 stärker als mit „Schonen“, also etwa +1 Punkt im ersten Jahr und mehr danach.
12. **Vorbereitung** als Vorlage mit vier Wochen (normal, hart, hart, Taktik). Der Co-Trainer nutzt sie bis zum ersten Pflichtspiel. Doppeleinheiten, Leistungstests und Testspiele kommen mit K11 und K12a.
13. **Umschulung nach deiner Entscheidung vom 12.11.:** nur Nachbarpositionen, entfernte nur sehr jung oder vielseitig, nie Torwart, nach Alter gestaffelt, selten. Vorläufig von mir: Nachbarn sind die verwandten Paare der Eignungstabelle, „sehr jung“ bis 19 Jahre, Torwart auch für Junge ausgeschlossen, Tempo ×1,25 bis ×0,4 und Höchstwert 90 bis 82 % nach Alter, eine Umschulung je Laufbahn (zwei mit „vielseitig“). Vorher: **Umschulung** belegt einen der fünf Einzeltrainingsplätze. Verwandt heißt: Eignung ohne Fußabzug mindestens 75 %. Der Fuß bleibt nach der Umschulung ein Nachteil (außer bei beidfüßigen).
14. **Noch nicht gebaut:** eigene Vorlagen speichern, Erinnerung „Plan passt nicht“, Ereignisse aus §8, eigenes Torwarttraining (K16), Bonus +2 % mit Gegneranalyse (K18). **Stand 25.11.2026:** Gebaut sind eigene Vorlagen (K07f), die Erinnerung „Plan passt nicht“ (K07b), der Bonus mit Gegnerbeobachtung (K18c) und die Ereignisse aus §8 (K07c, K07e, K07h, Meldungen für Lernziel und Umschulung). Offen bleibt das eigene Torwarttraining. Einzelheiten in K07 Nr. 14.

## K08 – Jugend und Talententwicklung
Datei: `konzepte/K08-jugend.md`

1. **Jugendkader ohne simulierte Spiele.** Entwicklung über Training. Spart Rechenzeit und Halte.
2. **Aufrücken spätestens mit 19,** sonst endet der Vertrag.
3. **Leihmanager** als zusätzliche Rolle im Stab in Welle 3 (Community-Wunsch), K16 wird ergänzt.
4. **Talentwerte des Jahrgangs** sind Spielwerte und werden mit K32 so kalibriert, dass die Welt im Gleichgewicht bleibt.

## K09 – Disziplin und Sportgericht
Datei: `konzepte/K09-sportgericht.md`

1. **Kein „bewusst Gelb abholen“** als Spieleroption. Es wäre ein Exploit und ist im echten Fußball strafbar.
2. **Liga-Rotsperren gelten vorläufig nur in der Liga,** Pokal-Rotsperren nur im Pokal (auch in der nächsten Pokalsaison). Ob eine Liga-Rotsperre auch für den Pokal gilt, muss noch geprüft werden. **Belegt am 29.11.2026:** Sie gilt nur in der Liga (K09 §3).
3. **Relegation** zählt vorläufig zur Liga: Gelbe Karten und Sperren aus der Liga gelten dort (prüfen).
4. **Trainer-Karten** mit Sperre nach der 4. Gelben (Zahl prüfen) und Tribüne als Folge.
5. **Einspruch-Ausgänge** sind Spielwerte, nicht recherchiert.

Bei der Umsetzung (U7a):
6. **Rote Karten in Liga und Pokal getrennt** (Nr. 2 bestätigt): Laut 90min.de werden Platzverweise in Bundesliga und DFB-Pokal getrennt behandelt und nur im eigenen Wettbewerb abgesessen. Das ist ein Fachartikel, das DFB-Regelwerk selbst habe ich nicht eingesehen.
7. **Die Gelbe vor einer Gelb-Roten Karte zählt nicht** für die Gelbsperre. Nicht belegt, prüfen.
8. **Gelbsperren verfallen am Saisonende,** Rot- und Gelb-Rot-Sperren laufen in die nächste Saison weiter, in Liga und Pokal. Belegt nur über Forenbeiträge, die die DFL-Spielordnung zitieren („Eine Übertragung auf das neue Spieljahr ist ausgeschlossen“). Den Originaltext habe ich nicht gefunden.
9. **„Rückstand in der Schlussphase ×1,2“ (5.1) ist vorläufig aus** (Stellschraube `faktoren.rueckstand` = 1,0). In der Simulation verschob der Faktor die Form zugunsten der schwachen Kader (Test „Keine Formspirale“ auf drei Seeds um etwa 0,6 Punkte). Die Ursache ist noch nicht geklärt.
10. **Foularten kalibriert:** Mit den Rohwerten aus 3.1 gäbe es etwa doppelt so viele Rote Karten. Gebaut sind normal 80 % (Gelb 2,2 %), taktisch 12 % (Gelb 56 %), rücksichtslos 7,7 % (Gelb 80 %, Rot 2,2 %), brutal 0,06 %, Notbremse 0,12 %. Dazu kommen Meckern (0,15 Gelb je Spiel und Team, 2 % davon Rot wegen Beleidigung) und Tätlichkeiten (0,0016 je Spiel und Team, 5 % davon schwer). Die Notbremse ist eine Foulart, keine eigene Konter-Szene.
11. **Strafmaß ohne Verletzungsfolge:** Verletzungen aus der Engine sind noch nicht mit dem Foul verknüpft. Kommt mit K10.
12. **Einspruch:** Ausgang nach Lage. Eine harte Entscheidung (erste Rote Karte, kein Tätlichkeitsfall) wird zu 35 % gemindert und zu 5 % erhöht, eine eindeutige (Tätlichkeit) zu 10 % gemindert und zu 15 % erhöht, sonst 25 % und 10 %. Im Mittel sind es so etwa 30 % gemindert. Bei einem Antrag von nur einem Spiel ist kein Einspruch möglich. Computer-Vereine legen Einspruch ein, wenn ein Stammspieler hart bestraft wurde (60 %), sonst nur selten (10 %).
13. **Zweite Rote Karte vor dem Urteil:** Es bleibt ein Verfahren, gewertet wird das schwerere Vergehen.
14. **Noch nicht gebaut:** Videobeweis, Karten für Computer-Trainer. Seit K09g (24.11., vorläufig): Protest im Live-Spiel kann dir Gelb bringen (35 % × Strenge), jede vierte Gelbe der Saison und Gelb-Rot sperren ein Spiel, wiederholte Schiedsrichterkritik bringt ein Innenraumverbot (1, dann 2 Spiele), auf der Tribüne keine Zurufe und die Halbzeitansprache vom Co-Trainer. Die Kader-Ansicht zeigt nur einen Hinweis bei 4, 9 oder 14 Gelben. Inzwischen gebaut (Stand 24.11., Einzelheiten in K09 Nr. 14): Geldstrafen für Spieler (K09c), Derby-Faktor (K09d), Erinnerung „Gelbsperre droht“ (K09b), Rudelbildung als Karte (K09e), Kontrollausschuss (K09f), Zuschauer-Vergehen mit Zuschlag und Teilausschluss (K09h, Werte vorläufig: Zuschlag in Höhe der Strafe ab dem zweiten Vorfall in 365 Tagen, ab dem dritten ein Block mit 10 % der Plätze leer, Fanarbeit −30 %, die UEFA-Karte zählt nicht).
15. **Lernstufen (K36):** Information ab Teamleiter, Strafe annehmen oder Einspruch ab der A-Lizenz. Davor entscheidet der Verein nach `kiEinspruch`.

## K10 – Medizin und Verletzungen
Datei: `konzepte/K10-medizin.md`

1. **Krankheiten** zählen als eigener Ausfall mit Ansteckung, getrennt von den Verletzungszielen.
2. **Fit spritzen** nur bei wenigen Arten, mit Verschlimmerungsrisiko statt festem Verbot.
3. **Verletzungsverlauf** wird zwei Jahre gespeichert. Das reicht für Rückfälle und Hinweise, ohne den Spielstand aufzublähen.

Bei der Umsetzung (U7b):
4. **Häufigkeit nach der UEFA-Studie:** Laut einer Aspetar-Zusammenfassung der UEFA Elite Club Injury Study hat ein 25er-Kader etwa 50 Verletzungen mit Ausfall pro Saison, etwa 15 davon im Muskel (Ø 16 Tage), und im Schnitt fehlen 12–14 % des Kaders. Kalibriert auf etwa 40 Verletzungen pro Team und Saison (Ziel 30–50) und 8 % fehlende Spieler an Spieltagen. Vorher waren es etwa 7 Verletzungen und ein halber fehlender Spieler je Team. Verletzungen sind damit deutlich häufiger, im Schnitt aber kürzer (Zerrung Ø 15 Tage, viele Prellungen von 1–7 Tagen).
5. **Quellen im Spiel:** Foul (je erlittenem Foul 1,2 % nach Schwere der Foulart: taktisch ×0,5, rücksichtslos ×4, brutal ×10, harter Einsatz ×1,5), Zweikampf ohne Foul (je Minute und Team 0,16 %) und Überlastung (je Minute und Team 0,22 %, nach Frische, Alter ab 30, Pressing und Konter, Rückfallfenster). Dazu kommt das Training (Grundrate 0,0016 statt 0,00032). Die Werte aus 5.1 (je Spieler und Minute 0,0003) hätten etwa zehnmal zu viele Verletzungen ergeben.
6. **Art nach Quelle:** Jede Art hat einen Kontaktanteil k. Kontakt zieht anteil × k, Überlastung anteil × (1 − k), das Training alle Arten nach anteil (Trainingsspiel, Zweikämpfe). Ergebnis: 35 % Muskel, 25 % Zerrung, 44 % im Training.
7. **Spiel gegen Training je Stunde:** etwa 20-mal statt 3- bis 6-mal (UEFA-Studie etwa 7-mal). Beides zugleich geht mit unserer Trainingszeit (jeder Spieler fast täglich 1,5 Stunden) nicht: Bei einem Training-Anteil von 40–55 % wird das Verhältnis groß. Der Test prüft nur „mindestens dreimal“. Prüfen, wenn K11 und die Trainingsdauer genauer sind.
8. **Zerrung 8–30 Tage** statt 7–28, weil der Physiotherapeut (K16) die Dauer zusätzlich verkürzt. Rückfall: Im Fenster von acht Wochen ist das Risiko ×(1 + 7 × Rückfallwert), und 35 % der Verletzungen in dieser Zeit sind dieselbe Art. Das ergibt etwa 14 % Rückfälle nach einer Zerrung.
9. **Diagnose:** Verdacht nur als Gruppe (Muskel-, Band-, Knieverletzung …) mit Spanne ±60 %, nach der Untersuchung die genaue Art mit ±25 %. Mit Mannschaftsarzt (K16) geht es schneller und genauer: Qualität 10 entspricht dem Durchschnitt, ohne Arzt ist die Spanne doppelt so breit und die Untersuchung dauert 3 Tage. Die Spanne enthält immer die wahre Dauer. Eine Fehldiagnose ist noch nicht gebaut.
10. **Krankheiten:** 0,06 % je Spieler und Tag statt 0,15 %, Ansteckung ×2 für 5 Tage statt ×3 für 7 Tage. Mit den Werten aus dem Entwurf schaukelte sich die Ansteckung auf 35 Krankheiten pro Team und Saison hoch, jetzt sind es etwa 7. Das ist ein Spielwert, nicht recherchiert.
11. **Verletzungen laufen über den Saisonwechsel weiter** (vorher wurden sie am 1. Juli gelöscht). Ein Kreuzbandriss im April kostet also auch die Vorbereitung.
12. **Fit spritzen** geht nur am Spieltag. Computer-Vereine spritzen nur in wichtigen Spielen (Pokal ab Runde 3, Relegation) und nur Stammspieler mit höchstens 10 Tagen Ausfall. Verschlimmerung: Prellung → Faserriss, Bänderdehnung → Bänderriss, Rücken/Leiste → Zerrung, Bruch (Nase) bekommt 7 Tage mehr.
13. **Robustheit und „verletzungsanfällig“** wirken beide (1,6 − 0,06 × Robustheit und ×1,6), wie in 5.1. Ein Anfälliger (Robustheit 1–4) verletzt sich damit gut doppelt so oft wie der Durchschnitt, nicht nur 60 % öfter, wie der Merkmalstext sagt. Prüfen.
14. **Lernstufen (K36):** Verletztenliste und Diagnose ab Stufe 1 (nur Information), fit spritzen und früher zurückholen ab Stufe 4. Davor entscheidet der Arzt nach den Regeln der Computer-Vereine.
15. **Noch nicht gebaut:** zweite Meinung, Fehldiagnose, Pflichtwechsel und Zusatzwechsel bei Gehirnerschütterung, Ereignisse aus §8, Saisonbilanz der Ausfalltage in der Saisonzusammenfassung (die Bilanz steht in der Verletztenliste im Kader), Reha-Zentrum (K26), Rotation der Computer-Vereine nach Saisonbelastung. **Stand 25.11.2026:** Gebaut sind die Fehldiagnose (K10b), die zweite Meinung (K10c), die Ausfalltage in der Saisonbilanz (K10d), Grippewelle und lange Reha (K10e), „Arzt widerspricht“ (K16d) mit der Haltung des Arztes (K16i). Offen bleiben Pflicht- und Zusatzwechsel bei Gehirnerschütterung, „Spieler verheimlicht Verletzung“, das Reha-Zentrum (K26). Die Rotation der Computer-Vereine nach Saisonbelastung gibt es seit K10f hinter einem Schalter (aus). Einzelheiten in K10 Nr. 15 (berichtigt nach Prüfung FR4).

## K11 – Freundschaftsspiele und Trainingslager
Datei: `konzepte/K11-testspiele.md`

1. **Testspiele ohne Halt** als Standard, live nur auf Wunsch.
2. **Erfundene Gegner** für Amateure, Auslandsvereine und Turniere. Echte Profivereine aus 1. bis 3. Liga als Testspielgegner, weil sie ohnehin im Spiel sind.
3. **Reale Regionen** als Lager-Orte (Alpen, Algarve und so weiter), aber keine echten Hotels oder Marken.
4. **Alle Geldbeträge sind Spielwerte,** nicht recherchiert. Kalibrierung mit K23.

Bei der Umsetzung (U7d):
5. **Testspiele anfragen** in der Trainingsansicht: Tag (frühestens in vier Tagen, bis sechs Wochen voraus, zwei Tage Abstand zu eigenen Pflichtspielen, höchstens zwei pro Woche) und Gegner. Vorgeschlagen werden zwei Amateurvereine und die acht Profivereine aus der 1. bis 3. Liga, die im Niveau am nächsten sind (gleiche Region zuerst). Gegen Amateure spielst du auswärts, gegen Profis zu Hause. Die Antwort kommt nach 1–3 Tagen als Nachricht.
6. **Zusage:** Grundwert 0,6 × Niveau (stärker ab 4 Punkten Kaderstärke ×0,4, schwächer ×1,3) × Kalender (Pflichtspiel des Gegners in zwei Tagen ×0,2) × Region (gleiche ×1,2) × Phase (Vorbereitung ×1,2, Saison ×0,7), begrenzt auf 5–95 %. Amateure sagen zu 95 % zu. „Weit weg ×0,8“ ist noch nicht gebaut, weil die Regionen grob sind. Profis sagen in der Vorbereitung vor der 3. Woche nie zu.
7. **Im Testspiel:** bis zu 11 Wechsel ohne Grenze der Gelegenheiten, keine Sperren und keine Karten in der Zählung (auch gesperrte Spieler dürfen spielen), Ermüdung, Belastung und Saisonbelastung ×0,7, Verletzungsrisiko ×0,6, Spielpraxis 60 %, Form zu 30 %, Vertrautheit +2, Lernen im Spiel zur Hälfte (jede zweite Szene). Testspiele zählen nicht als Einsatz, ihre Tore nicht zur Torjägerliste. Sie laufen immer ohne Halt und ohne Live-Ansicht.
8. **Geld:** Als Gastgeber kommen in der 3. Vorbereitungswoche 12 % der Ligaspiel-Nachfrage (Entwurf: 25 %), danach je Woche 1,5 Prozentpunkte weniger, mindestens 4 %, gegen einen großen Namen (Ansehen ab 80) doppelt so viele. Beim Amateurverein gibt es eine Gage von 10.000 bis 80.000 € nach Ansehen. Auswärts bei Profis gibt es nichts. Die Lagerkosten sind um 60 % höher als im Entwurf (Alpen 40.000 €, Schwarzwald 25.000 € pro Tag in der 1. Liga). Mit den Entwurfswerten brachten drei Heim-Testspiele einem Zweitligisten das Siebenfache der Lagerkosten, jetzt etwa das Doppelte. Alles Spielwerte.
9. **Trainingslager** in der Trainingsansicht: Ort, Beginn (in der Vorbereitung oder bis eine Woche vor und während der Winterpause der eigenen Liga), 5–10 Tage, Kosten sofort. Im Lager wirkt das Training ×1,15 (Alpen: Kondition ×1,15 mehr), die Vertrautheit ×1,25. Bis zum 7. Tag bekommen alle +0,1 Selbstvertrauen pro Tag (bis K14 statt Zusammenhalt). Ab dem 8. Tag gibt es mit 13 % pro Tag Lagerkoller (−0,5 Selbstvertrauen für 3–5 Spieler), damit es bei zehn Tagen in etwa einem Drittel der Fälle passiert (mit 10 % wären es nur 27 %). Riviera: Partylöwen fallen nachts auf. Heimat im Winter: 20 % pro Tag fällt das Training aus. Ein Lager pro Pause.
10. **Widerspruch in §10:** „Sieben Tage Lager bringen etwa eine Woche Vorsprung in der Vertrautheit“ passt nicht zu ×1,25 aus 5.3. Gebaut ist ×1,25, der Test prüft 15–35 % mehr Vertrautheitsgewinn. Soll das Lager stärker wirken, muss der Wert hoch.
11. **Noch nicht gebaut:** Testspiele der Computer-Vereine und deren Anfragen an dich, Turniere, Auslandsvereine als Gegner im Lager (kommen mit K32 und den echten Vereinsnamen), Zimmerbelegung (K14), Lager-Ereignisse mit Entscheidung, Marketing der Golfregion (K25), Erinnerung „spielfreie Woche ohne Testspiel“ (K01 H9), Testspiel live ansehen. **Stand 25.11.2026:** Gebaut sind die Anfragen der Computer-Vereine an dich (K11c), das Sommerturnier (K11b), die Erinnerung (K11d), Lagerkoller und Nachtleben (K11g), Auslandsvereine im Lager (K11h), das Marketing der Golfregion (K11i), der freie Nachmittag (K11j) und die Zimmerbelegung (K11k). Offen bleiben Testspiele der Computer-Vereine untereinander und das Testspiel live. Einzelheiten in K11 Nr. 11.
12. **Lernstufen (K36):** Testspiele ab Stufe 3 (davor plant der Co-Trainer zwei Testspiele gegen Amateure), Trainingslager ab Stufe 3 (davor fährt der Verein nicht ins Lager). Die Automatik dafür kommt mit UL.

## K12a – Sommerpause und Vorbereitung
Datei: `konzepte/K12a-sommer.md`

1. **Springen im Sommer ohne 7-Tage-Grenze.** Das weicht von deiner Regel „höchstens 7 Tage“ (PLAN §2) ab, aber nur in Urlaub und Laufplan, und es hält trotzdem bei jedem Ereignis. **Das solltest du bestätigen,** weil es eine deiner Entscheidungen berührt.
2. **Saisonbelastung** als neuer verdeckter Wert in K03. Ohne ihn hat die Urlaubslänge vor K14 kaum Folgen.
3. **Urlaub für die ganze Mannschaft,** nicht je Spieler. Ausnahme: Turnierteilnehmer.
4. **Laufplan** passiert automatisch und hängt an der Professionalität. Keine eigene Planung.

Bei der Umsetzung (U6b):
5. **Urlaub je Verein:** Er beginnt zwei Tage nach dem letzten eigenen Pflichtspiel (Liga, Pokal, Relegation), also für viele Vereine schon im Mai. Computer-Vereine nehmen immer drei Wochen.
6. **Trainingsauftakt** eine Woche früher, Standard oder eine Woche später (statt eines freien Datums im Fenster). Das deckt die Wahl ab und bleibt in jeder Saison gültig.
7. **Saisonbelastung wird mitgenommen:** Sie sinkt nur im Urlaub (4 pro Tag) und steigt mit jeder Spielminute. Nach zwei Wochen Urlaub startet ein Stammspieler mit Belastung 90 in die neue Saison mit etwa 26 statt 0 und liegt damit schon im Herbst über 50 (langsamere Erholung, mehr Verletzungen). Die Rechnung in 5.1 („Wirkung im Herbst nur bei Belastung über 74“) ging von einer Wirkung direkt nach dem Urlaub aus, die es mit der Schwelle 50 nie gäbe.
8. **Urlaubslänge auch im laufenden Urlaub änderbar** (Training und Saisonbilanz). Bereits vergangene Urlaubstage zählen.
9. **Formänderung je Notenpunkt 2,3 statt 2,5** und 11 % statt 10 % pro Woche zurück zur Mitte. Mit dem neuen Saisonablauf lagen sonst 6,5 % der Spieler bei Form ≤ 4 oder ≥ 16 (Ziel höchstens 5 %).
10. **Noch nicht gebaut:** Nationalspieler mit Turnier (K13), Ereignisse aus §8, Stimmung aus der Urlaubslänge (K14), Testspiele und Trainingslager (K11). **Stand 25.11.2026:** Gebaut sind die Stimmung aus der Urlaubslänge (U8), Testspiele und Trainingslager (K11), die Ereignisse aus §8 (K12c, K07h, K12d) und Turniere im Sommer (K13k, nur mit Länderspielen). Einzelheiten in K12a Nr. 10.

## K12b – Saisonvorbereitung (Rahmen)
Datei: `konzepte/K12b-saisonvorbereitung.md`

Liste statt Pflichtschritte, Automatik für Unerledigtes, Saisoneröffnung als kleines Fest.

**Mit U14 von mir vorläufig entschieden (20.11.2026, K12b §12 Nr. 1 bis 7):**

- Die Liste gibt es ab dem 1. Juli, nicht schon ab dem Saisonabschluss.
- Sie enthält nur Punkte, deren Funktion es schon gibt.
- Jeder Punkt hat drei Zustände: von dir erledigt, vom Stab erledigt, offen.
- Keine eigene Lizenz für die Liste.
- Saisoneröffnung am letzten Samstag vor dem ersten Pflichtspiel, für alle Vereine.
- Regen mit 20 %, dann gibt es 60 % der Einnahme.
- Das Mannschaftsfoto kommt in die Statistik. Nachzügler bekommen eine Meldung.

Offen: Sponsorentag (K24), Trikotvorstellung (K25), Zielgespräch (K28), Fanstimmung (K27).

## K13 – Wettbewerbe und Spielplan
Datei: `konzepte/K13-wettbewerbe.md`

1. **Supercup** kommt dazu, weil er klein ist und den Saisonstart belebt.
2. **Pokal-Heimrecht** für Unterklassige bis einschließlich Halbfinale (für Runde 1 belegt, spätere Runden prüfen).
3. **Spielverlegung ab 3 Abgestellten** als Spielwert (echte Schwelle nicht gefunden).
4. **Zweitmannschaft muss absteigen,** wenn die erste in ihre Liga fällt (echte Regel prüfen).
5. **Nationen-Tabelle** als neue Datei, grob nach Weltrangliste, gepflegt wie die anderen Stammdaten.

Bei der Umsetzung (U7c):
6. **Pokal-Auslosung nach den echten Töpfen:** In Runde 1 kommen die 18 Erstligisten und die 14 besten Zweitligisten der Vorsaison in den Profitopf, alle anderen in den Amateurtopf mit Heimrecht. Ab Runde 2 bis zum Halbfinale werden zuerst Amateure (3. Liga und darunter) gegen Profis gelost, die Amateure spielen zu Hause, die übrigen Paarungen kommen aus einem Topf. Für Runde 1 und 2 ist das belegt (diefalsche9.de), für Achtelfinale bis Halbfinale nicht: Die Quellen sagen „ein Topf, der Erstgezogene hat Heimrecht“. Das Heimrecht der Amateure bis zum Halbfinale bleibt also eine Annahme (Nr. 2).
7. **Auslosung als Halt:** 14 Tage vor der Runde, frühestens am Tag nach der Vorrunde. Im Büro steht eine Karte mit allen Paarungen, deine hervorgehoben, dazu eine Nachricht. Gezogene Kugeln als Animation gibt es noch nicht.
8. **72 Stunden:** Nach der Auslosung verlegt die Liga Spiele der Pokalteilnehmer, die weniger als drei Tage vor oder nach der Runde liegen (Sonntag → Samstag davor), mit Nachricht an dich. Der Pokal spielt vorläufig an einem Tag je Runde, nicht an Dienstag und Mittwoch (seit K13l mit Schalter auch an zwei Tagen, siehe Nr. 12). In den erzeugten Folgesaisons repariert der Spielplan-Generator englische Wochen (Dienstag → Mittwoch, Freitag → Samstag, sonst das Spiel davor nach vorn). Ergebnis: kein Verein spielt zweimal innerhalb von drei Tagen.
9. **Relegation:** Das Rückspiel hat bei Gleichstand in der Summe Verlängerung und Elfmeterschießen aus der Engine, auch live. Das Los bleibt nur für alte Spielstände. Echt setzt sich der Bundesligist seit 2009 in etwa 80 % durch (13 von 16 bis 2024, Sky), im Spiel sind es etwa 50 %, weil der 16. der 1. Liga und der 3. der 2. Liga in unserer Welt fast gleich stark sind (Konsistenzprüfung AI5).
10. **Supercup** ab der zweiten Saison (für die erste fehlt die Vorsaison im Spiel): Meister gegen Pokalsieger am Samstag vor dem 1. Spieltag beim Meister, sonst gegen den Vizemeister, wie 2024 Leverkusen gegen Stuttgart. Bei Gleichstand direkt Elfmeterschießen, seit 2010 gibt es keine Verlängerung. Karten und Sperren zählen wie im Pokal, Tore nicht zur Torjägerliste. Noch ohne Prämie (K23).
11. **Zweitmannschaften:** Spielt die erste Mannschaft in derselben Liga, muss die Zweite eine Liga tiefer, und der beste Absteiger dieser Liga bleibt drin. Die echte Regel ist weiter nicht geprüft (Nr. 4).
12. **Länderspiele noch nicht gebaut:** Seit U9b haben alle Spieler eine Nationalität, die Nationen-Tabelle liegt vor. Vorher: Spieler haben noch keine Nationalität (kommt mit K32 und dem Auslandspool, K03). Ohne sie gibt es keine Nominierung. Ebenfalls offen: Spielverlegung auf Antrag, Rotation der Favoriten in Runde 1 und 2, Pokal an Dienstag und Mittwoch, Prämien für den Supercup. **Stand 25.11.2026:** Länderspiele gibt es seit K13f (Schalter aus, im Menü einschaltbar) mit Karten (K13g), Marktwert (K13h), Anzeige (K13i) und Turnieren (K13k); Spielverlegung seit K13d, Pokal-Rotation seit K13e (Meldung, wenn deine Rotation schiefgeht) und K13j (Favoriten unter den Computer-Vereinen, Schalter aus), Prämie für den Supercup seit K13b. Den Pokal an Dienstag und Mittwoch gibt es seit K13l (28.11.2026, popolupo, vorläufig, Schalter aus: etwa die Hälfte der Runde am zweiten Tag, fest aus dem Seed, nur mit drei Tagen Abstand). Einzelheiten in K13 Nr. 8 und 12.
13. **Lernstufen (K36):** Pokal, Relegation und Supercup laufen ab Stufe 1 (nur Termine und Ergebnisse). Die Auslosung ist ab Stufe 1 ein Moment. Spielverlegung beantragen kommt später auf Stufe 4, wenn es sie gibt.

## K14 – Stimmung, Selbstvertrauen, Kabine
Datei: `konzepte/K14-kabine.md`

1. **Kaderrollen** mit fester Erwartung an Einsatzzeit und eigener Einschätzung des Spielers. Das macht Unzufriedenheit nachvollziehbar.
2. **Zusammenhalt** als eigener Teamwert neben der taktischen Vertrautheit (K06): das eine ist Chemie, das andere Taktik.
3. **Stimmung wirkt wenig auf die Leistung** (−3 % bis +2 %), aber stark auf Training, Verträge und Wechselwünsche.
4. **Teamevent** als einfacher Hebel mit Abnutzung.

Bei der Umsetzung (U8):
5. **Einsatz als absolute Lücke** ((Anteil − Erwartung) × 40, Ehrgeiz verstärkt), Spanne −28 bis +10 statt −25.
6. **Rollen nach der besten Elf ohne Ausfälle**, nicht nach dem Rang der Stärke. Ehrgeiz ab 15: Einschätzung eine Stufe höher.
7. **Erwartung bei zu niedriger Rolle:** Mitte der beiden Anteile. Rolle unter der Einschätzung kostet nur, wenn du sie selbst vergeben hast.
8. **Schwellen:** Grummeln unter 45 seit zwei Wochen, Gesprächswunsch unter 40 seit zwei Wochen, offiziell nach vier Wochen auf Stufe 2, öffentlich mit 10 % pro Woche (Diva, Söldner 30 %). Trägheit 20 %, höchstens ±8 pro Woche.
9. **Bausteine:** Erfolg aus Platz und Serie, Leistung aus der Form, Vertrag aus dem Gehalt (vorläufig höchstens −8 bis K21), Trainer aus Gesprächen und Rolle, Umfeld aus Kapitän und Urlaub.
10. **Bankplatz-Test auf zwölf Wochen** statt sechs.
11. **Ruf-Gefälle** nur bei deinen Spielern, Ruf des Trainers bis K28 aus Ansehen und Trainerjahren.
12. **Zusammenhalt:** neuer Stammspieler −5, Zug zur Mitte 4 % pro Woche, Lager +1 pro Tag statt Selbstvertrauen.
13. **Beziehungen:** Freundschaften und Rivalitäten nach festen Wahrscheinlichkeiten, Rangeleien der Hitzköpfe. Landsleute, Sprache und Zimmer fehlen bis K32.
14. **Kapitän** wählst du, sonst der Co-Trainer nach Führung, Vereinsjahren und Stärke. Absetzen kostet, außer in den ersten 14 Tagen bei einem Verein.
15. **Folgen:** Lernen ×0,7 unter 30, Verlängern unter 40 teurer, unter 25 gar nicht, offizieller Wechselwunsch −10 % Marktwert.
16. **Computer-Vereine:** Gespräch beim Gesprächswunsch gelingt zu 55 %.
17. **Teamevent:** +5 Stimmung, +5 Zusammenhalt, 50.000/25.000/10.000 € je Liga.
18. **Neuanfang beim Vereinswechsel:** Wechselwunsch null, Stimmung mindestens Startwert.
19. **Diva und Söldner** sichtbar und wirksam.
20. **Lernstufen (K36):** Stimmung sehen ab Teamleiter, Kapitän ab C, Kaderrollen und Teamevent ab B.
21. **Noch nicht gebaut:** Ereignisse aus §8 außer dem Gesprächswunsch, Geldstrafen erlassen, Prämien, Integration und Heimweh, Integrationsfigur und Mentor. **Stand 25.11.2026:** Gebaut sind die Ereignisse aus §8 (K14b bis K14e), Geldstrafen (K09c), Prämien (K21b, K21d, K21e), Integration und Heimweh (K03d, K03e), Integrationsfigur und Mentor, dazu Sprachgrüppchen (K14g, nur mit dem Schalter der Integration). Einzelheiten in K14 Nr. 21.

**Umgesetzt in U8d (13.11.), vorläufig von mir (K14 §12 Nr. 22–38):** Rotation höchstens zwei Spiele in Folge (angekündigt drei). Rivalen-Zähler kommt zur Spanne des Bausteins dazu (bis −38), der feste Faktor 1,5 entfällt. „Entschlossene“ sind Vorbildprofis. Karriere-Spiele der vorhandenen Spieler sind geschätzt. Torwart-Duell endet durch eine Kaderrolle von dir oder fünf Spiele in Folge. Rolle „spielt im Pokal“ erwartet 90 % der Pokalspiele. Aufbau 21 Tage nach Verletzungen ab 14 Tagen. Tribüne setzt du an der Spielerkarte, die Bank wählt sonst der Co-Trainer. Über die Baustufe hinaus gebaut: nach einer Sperre, Wechselwunsch, Führungsspieler auf der Bank, bedeutungslose Spiele. „Rotation ankündigen“ als fünfte Ansprache.

**Mit dir entschieden (10.11.): Bankzeit nach Grund** (K14 §12, umgesetzt in U8d). Rotation wegen Frische keine Abwertung, Kurzeinsatz mit Tor oder guter Note positiv, Rivale spielt auf Dauer negativ (anfangs je nach Typ Schub), Unerfahrene freuen sich über Bank und Kurzeinsatz, Ersatztorwart neutral, außer er ist so stark wie die Nummer 1. Meine Vorschläge dazu (vorläufig): Schonung zählt wie Verletzung, Joker mit Tor oder Note bis 2,5 +3, Rivalen-Zähler ab dem vierten Spiel −1 bis −10, Unerfahrene (unter zehn Profi-Pflichtspielen) +1 für den Kader, +3 für 10 Minuten, +5 für das Debüt, Torwart-Rivalität ab 2 Punkten Abstand. Weitere Fälle von mir (vorläufig, K14 §12): Pokaltorwart und Pokalelf als Rolle, Aufbau nach Verletzung, Platz verloren während der Verletzung, nach einer Sperre, Formkrise, passt nicht ins System, teurer Neuzugang, Kapitän und Altstar auf der Bank, Vertragsjahr, Tribüne statt Bank, früh ausgewechselt, Einwechslung in der Nachspielzeit, Wunsch nach Leihe, bedeutungslose Spiele, Mannschaftserfolg, Chance genutzt, neuer Trainer, Wechselwunsch und Bank, Länderspiele. Dazu sechs Grundsätze (Grund vor Minuten, kurz verständnisvoll und auf Dauer die Summe, der Typ bestimmt die Richtung, Leistung schafft Anspruch, Erklären hilft, Erfolg macht genügsam).

## K15 – Gespräche und Ansprachen
Datei: `konzepte/K15-gespraeche.md`

1. **Kurze Gespräche:** Thema, Haltung, höchstens eine Rückfrage. Keine Dialogbäume.
2. **Drei Einzelgespräche pro Woche** als Grenze gegen Dauerklicken.
3. **Glaubwürdigkeit je Mannschaft,** nicht je Spieler. Gebrochene Versprechen sprechen sich herum.
4. **Computer-Vereine** nur vereinfacht.

Bei der Umsetzung (U8):
5. **Sieben Themen** gebaut, ohne „Stimmung erfragen“ (Gründe stehen auf der Spielerkarte), „Position erklären“, „Verlängerung anbieten“ und „Persönliches“.
6. **Ohne Anlass keine Wirkung und keine Zusage**, damit sich Glaubwürdigkeit nicht mit leichten Versprechen sammeln lässt.
7. **Zusagen konkret:** Einsatz 60 % der Minuten in fünf Pflichtspielen, Geduld ein Startelfeinsatz in sechs Wochen, Wechsel zum Marktwert auf die Transferliste (vier Monate), keine Konkurrenz vier Monate. Grundwirkung „keine Konkurrenz“ +6.
8. **Schädliche Gespräche:** Haltungsfaktor umgekehrt (Schaden × (2 − Faktor), 0,4–1,6).
9. **Mehrere Eigenschaften:** Faktoren multipliziert, für Kritik zählt die erste nach Vorrang. Streit bei Diva (bestimmt 30 %) und Hitzkopf (bestimmt oder Kritik 20 %).
10. **Persönlichkeit:** Anpassungsfähigkeit ±2 % je Punkt.
11. **Wirkung** sofort (±10) und zur Hälfte im Baustein „Trainer“.
12. **Gesprächswunsch gelöst** mit 15 % + 4 % je Punkt Wirkung, gescheitert heißt sofort offizieller Wechselwunsch.
13. **Lob ab Note 4,5 und Kritik bis 2,5 unpassend.**
14. **Mannschaftsansprache** mit festen Bedingungen je Art, Abnutzung je Art über vier Wochen.
15. **Halbzeitansprache:** Wirkung × Glaubwürdigkeit, Glaubwürdigkeit ändert sich nur bei Ansprachen mit Anlass.
16. **Glaubwürdigkeitskrise** unter 25: einmal −3 beim Vorstand.
17. **Erinnerung** „Versprechen droht zu kippen“ am Spieltag, abschaltbar.
18. **Vereinswechsel:** offene Zusagen hinfällig.
19. **Lernstufen (K36):** Gespräche und Mannschaftsansprache ab C, Versprechen ab B.
20. **Noch nicht gebaut:** Gespräche mit dem Vorstand, öffentliche Kritik und Presse, Karten aus §8. **Stand 25.11.2026:** Das Budgetgespräch mit dem Vorstand gibt es seit U12l, öffentliche Kritik in der Pressekonferenz seit U17a, „Streit nach Kritik“ seit K15e und „Spieler fordert Versprechen ein“ seit K15f als Karten. „Kabine glaubt dir nicht mehr“ seit K15g auch als Karte. „Versprechen kippt“ seit K15h ebenfalls, damit alle Karten aus §8. Einzelheiten in K15 Nr. 20 (berichtigt nach Prüfung FR4).

## K16 – Trainerstab und Mitarbeiter
Datei: `konzepte/K16-stab.md`

1. **Acht Rollen in Welle 2** (Co-Trainer, Torwart-, Athletik-, Standardtrainer, Arzt, Physiotherapeut, Videoanalyst, Psychologe). Scouts, Jugend, Sportdirektor und Pressesprecher kommen mit ihren Konzepten.
2. **Kein Ernährungsberater, kein Platzwart** als eigene Rolle. Der Platzwart gehört zu K26 (Rasen), Ernährung steckt im Athletiktrainer.
3. **Co-Trainer ist Pflicht.** Ohne ihn gäbe es keine Automatik und keine Halbzeit-Einschätzung.
4. **Trainerteam mitnehmen** bis zu zwei Personen.
5. **Gehälter sind Spielwerte,** Kalibrierung mit K23.

Bei der Umsetzung (U6c):
6. **Gebaut sind die acht Rollen aus Welle 2** mit Qualität 1–20, Gehalt und Vertrag, Start nach Ansehen (Qualität ≈ Ansehen × 0,2 ± 3; Videoanalyst, Standardtrainer und Psychologe erst ab Ansehen 55–65, zweiter Co-Trainer ab 70) und 40 vereinslosen Mitarbeitern.
7. **Wirkungen nach 5.3:** Co-Trainer (Lernen, Umschulung, Vertrautheit, Einzeltrainingsplätze, Talentsterne genauer), Athletiktrainer (Trainingsrisiko, Konditionsreiz), Torwarttrainer (Entwicklung und Lernen der Torhüter), Physiotherapeut (Ausfallzeit, höchstens −25 %), Videoanalyst (Spielvorbereitung doppelt ab Qualität 10), Standardtrainer (Standard-Einheiten stärker), Psychologe (Selbstvertrauen unter 0 erholt sich schneller, nervenschwach wirkt schwächer). Der Arzt wirkt erst mit K10.
8. **Einstellen geht sofort** (Vertrag zwei Jahre), nicht nach 1–3 Tagen Bedenkzeit. Verlängern: zwei Jahre, 10 % mehr Gehalt. Entlassen: halbes Restgehalt als Abfindung. Ein Co-Trainer ist Pflicht.
9. **Gehälter** werden wie die Spielergehälter je Ligaspiel gebucht. Ein Erstligist wie Freiburg zahlt so etwa 3 Mio. € pro Jahr, ein kleiner Drittligist mit nur einem Co-Trainer etwa 35.000 €. Spielwerte, Abgleich mit K23 und dem Stab-Budget aus K28.
10. **Computer-Vereine** besetzen einen fehlenden Co-Trainer wöchentlich aus dem Pool nach und verlängern auslaufende Verträge zu 70 %.
11. **Noch nicht gebaut:** Automatik mit Rauschen, Haltung und Spezialgebiet (5.1), Bänder für Vorhersagen außer der Qualität selbst. Ex-Spieler als Mitarbeiter seit K32c. Inzwischen gebaut (Stand 24.11., Einzelheiten in K16 Nr. 11 und 19): Abwerbung (K16c), Mitnehmen beim Vereinswechsel (K16b), Ereignisse aus §8 (K16d bis K16g), Modus „Vorschlag“ für Aufstellung und Trainingsplan (K16h, vorläufig: Voreinstellung an, abschaltbar, Vorschlag ohne Rauschen).

**Mit dir entschieden (10.11.): Für jeden Bereich lohnt sich gutes Personal**, auch für Verhandlungen.
12. **Der Verhandler ist der Sportdirektor:** Verhandlungsgeschick (Forderungen bis −8 %, Ablösen ±5 %) und Netzwerk (Kontakte zu zwei bis sechs Beratern).
13. **Kaderplaner** als Zuarbeiter (Kostenvorschau, Fristen, Gehaltsgefüge).
14. **Marketingleiter:** Sponsorangebote bis +10 %, mit Sponsorentag höchstens +18 %.
15. **Greenkeeper (Platzwart)** als Rolle im Stab (vorher in K26).
16. **Deckel:** Alle Verhandlungsboni zusammen höchstens −15 %.
17. **Die Besten wollen zu den Besten:** Mitarbeiter wählen ihren Verein wie Spieler, große Vereine werben ab.
18. **Computer-Vereine** stellen nach denselben Regeln ein.

## K17 – Beziehungsnetz
Datei: `konzepte/K17-beziehungen.md`

1. **Persönliche Beziehungen wandern mit dir,** die des Vereins bleiben beim Verein.
2. **Derbys als Stammdaten** mit festem Grundwert −30.
3. **Keine Beziehung zu einzelnen Fans oder Fangruppen hier,** das gehört zu K27.

## K18 – Scouting und Informationsnebel
Datei: `konzepte/K18-scouting.md`

1. **Kenntnis je Spieler gespeichert,** nur wenn über dem Grundwert. Das hält den Spielstand klein.
2. **Ehrliche Spannen** auch bei schlechten Scouts: breiter statt falsch.
3. **Lieblingstyp der Scouts** als kleine Persönlichkeit.
4. **Kosten sind Spielwerte,** Kalibrierung mit K23.

Bei der Umsetzung (U9a):
5. **Spannen kalibriert** (andere deutsche Liga ohne Scouting etwa ±5, mit gutem Scout etwa ±2), Grundfehler eines Scouts 0,15 × (21 − Qualität), Lieblingstyp +1 bis +3.
6. **Fehler aus dem Seed,** fest je Spieler und Scout, Spanne 1,4-mal die Streuung.
7. **Grundkenntnis:** eigene Liga 40, andere deutsche Profiliga 25, Regionalliga und vereinslos 15, je Spiel gegen dich +5.
8. **Fremde Spieler:** Stärke als Spanne, Merkmale nach Kenntnis, Form, Frische und Kondition nur bei eigenen Spielern.
9. **Marktwert fremder Spieler** als öffentliche Schätzung.
10. **Transfermarkt nach Einschätzung sortiert.**
11. **Beobachten** 1–3 Wochen, **Suchauftrag** mit vier neuen Namen je Woche und bis zu acht Kandidaten, 3.000 € je Woche.
12. **Scouts im Stab:** vier Plätze, Start nach Ansehen (1, ab 60 zwei, ab 80 drei).
13. **Kenntnis gehört dem Verein,** beim Jobwechsel beginnst du neu.
14. **Lernstufen:** Beobachten ab C, Scouts ab B, Suchauftrag ab A.
15. **Noch nicht gebaut:** Unsicherheit der Computer-Vereine, Gegnerbeobachtung, Ereignisse, Jugend. Ausland seit U9b gebaut. **Stand 25.11.2026:** Gebaut sind die Gegnerbeobachtung (K18c) mit Scoutbericht (K18g), Jugend (U9c), die Ereignisse aus §8 (K18d, K18e, K18f, Geheimtipp) und der Ruf des Scouts (K18h). Die Unsicherheit der Computer-Vereine gibt es seit K18i hinter einem Schalter (aus). Einzelheiten in K18 Nr. 15.

Bei der Umsetzung (U9b), ausführlich in K18 §12 Nr. 17–24:
17. **Grundkenntnis Ausland 5,** Spanne ohne Scout etwa ±10, Merkmale unbekannt.
18. **Gebiet der Scouts wirkt:** im eigenen Gebiet 1,3-fach, außerhalb 0,8-fach. Das Gebiet steht in der Stab-Ansicht.
19. **Reisekosten Ausland** 15.000 € je Woche, auch für den Suchauftrag im Ausland.
20. **Suchauftrag mit Region** (Inland oder Ausland).
21. **Ausland als eigener Filter** im Transfermarkt, nicht in der Liste „alle“.
22. **Nationalität** auf jeder Spielerkarte und im Transfermarkt.
23. **Lernstufen:** im Ausland beobachten und kaufen ab B, Suchauftrag Ausland ab A.
24. **Offen:** Die Ablöseforderung verrät den wahren Wert (U10).

## K19 – Transfers I
Datei: `konzepte/K19-transfers.md`

1. **Eine Formel für alle Vereine** beim Kaufen und Verkaufen, Ausreißer nur aus Schätzfehlern.
2. **Unverkäuflich ist nie absolut:** ab dem 1,8-Fachen wird verhandelt. Seit K19c (22.11., popolupo, vorläufig): bei Computer-Vereinen die drei Stärksten mit mindestens zwei Jahren Vertrag, für dich zum Höchstpreis 1,8 × Marktwert (der Vereinswert lag ohnehin unter dieser Grenze). Eigene Spieler markierst du selbst.
3. **Fenster** nach den echten Terminen 2026/27, danach verschoben wie die übrigen Termine.
4. **Abwerben, Bieterwettstreit im Detail und Deadline Day** bleiben in K20 (Welle 4).

## K20 – Transfers II: Abwerben, Bieterwettstreit, Deadline Day
Datei: `konzepte/K20-transfers-2.md`

**Noch zu recherchieren:** Anteil der Wechsel in den letzten Tagen eines Fensters (am 20.11. gesucht, keine Zahl gefunden).

**Mit U15 von mir vorläufig entschieden (20.11.2026, K20 §12 Nr. 1 bis 7):**

- Abwerben nur bei deutschen Computer-Vereinen, ab der A-Lizenz, ohne Automatik.
- Feste Kosten je Ort.
- Berater-Profile aus K22 zugeordnet. Ohne Berater ist es etwas riskanter.
- Fliegt es auf, steigt die Ablöse bis zum Saisonende um 15 %, und das Abwerben dieses Spielers ist für die Saison vorbei.
- Deadline Day mit Übersicht, Halt am letzten Tag und einem zusätzlichen Markttag. Die Preise schwanken noch nicht. Seit K20b (22.11., popolupo, vorläufig) schwanken die Forderungen an dich um bis zu ±15 % je Tag, die Transferliste ist 10 % billiger, Angebote für deine Spieler kommen 1,5-mal so oft.
- Bieterrunde nur beim Verkauf. Seit K20c (22.11., popolupo, vorläufig) bietet beim Kauf mit 25 % ein Computer-Verein mit Bedarf mit (2 bis 10 % mehr, höchstens 1,8 × Marktwert, Frist 2 Tage), danach wechselt der Spieler zu ihm, wenn du nicht mitgehst. Seit K20d (22.11., popolupo, vorläufig) lehnt ein Spieler mit Interesse an dir ab 20 den anderen Verein mit 25 % ab (+1 % je Punkt, höchstens 60 %, halb so oft, wenn der andere mehr Ansehen hat), dann nimmt der Verkäufer deine Ablöse.
- Computer-Vereine werben noch nicht ab.

## K21 – Verträge und Gehälter
Datei: `konzepte/K21-vertraege.md`

1. **Höchstens drei Verhandlungsrunden,** danach vier Wochen Pause.
2. **Teamprämien** legt der Verein für alle fest, individuelle Prämien stehen im Vertrag.
3. **Abstiegsklausel** in zwei Formen (Kürzung oder Ausstiegsrecht).
4. **Weiterverkaufsbeteiligung** kommt mit K19.

**Mit dir entschieden (10.11.):** echte Vertragsverhandlungen mit Prämien, gebaut mit U10.
5. **Auflaufprämie statt Einsatzprämie,** dazu Punkt-, Tor-, Zu-Null-, Aufstiegs-, Klassenerhalts- und Titelprämie, Handgeld bei jeder Unterschrift, Treueprämie. Vorlagenprämie erst mit Vorlagen in der Engine.
6. **Ligaklausel:** Gehalt je Liga, Abstieg −20 bis −50 %, Aufstieg +20 bis +100 %.
7. **Prämien nach Erwartungswert mit Abschlag nach Sicherheitsbedürfnis,** Wichtigkeit der Vertragsteile nach Charakter.
8. **Punktprämie bei Schonung** nur, wenn sie im Vertrag steht.
9. **Lernstufen (K36):** Laufzeit und Grundgehalt ab B, Prämien und Klauseln ab A.

## K22 – Berater
Datei: `konzepte/K22-berater.md`

1. **Fünf Profile,** darunter Strippenzieher und Familienberater als eigene Typen.
2. **Provisionen als Spielwerte.** Die echten Regeln (FIFA-Beraterreglement, Rechtsstreit um Obergrenzen) sind nicht geprüft und für das Spiel nicht nötig.

**Mit dir entschieden (10.11.): Kontakte zu Beratern bringen bessere Deals.** Vorläufig:
3. **Beziehung aufbauen:** faire Abschlüsse, Mandanten gut behandeln und entwickeln, einen wechselwilligen Mandanten zu einem guten Preis gehen lassen, jungen Mandanten Chancen geben, Einladung in die Loge oder zum Essen (einmal im Monat, nutzt sich ab), großzügigere Provision, Sportdirektor mit Netzwerk.
4. **Beschädigen:** harte Verhandlungen, gebrochene Zusagen an Mandanten, Mandant dauerhaft gegen seine Rolle auf der Bank, Verkauf gegen seinen Willen, aufgeflogenes Abwerben. Ohne Kontakt verblasst die Beziehung.
5. **Nutzen:** Forderungen bis −10 %, Tipps, Erstzugriff ab +60, Fürsprache beim Spieler, Warnung vor Vorverträgen.
6. **Deckel** zusammen mit dem Sportdirektor −15 %.
7. **Berater-Klüngel** ab fünf Mandanten im Kader.
8. **Bestechung und Schwarzgeld** bewusst weggelassen.
9. **Computer-Vereine** nach denselben Regeln.

## K23 – Finanzen und Budget
Datei: `konzepte/K23-finanzen.md`

1. **Monatsabrechnung** statt Buchung je Spieltag.
2. **Echte Größenordnungen** für alle Geldwerte, umgestellt in einem Schritt mit Gehältern und Ablösen (U13).
3. **Gehaltsrahmen 50 %** der erwarteten Einnahmen ohne Transfers (Spielwert).
4. **Insolvenz mit 9 Punkten Abzug** (vorläufig, prüfen).

**Mit K23a von popolupo vorläufig entschieden (21.11.2026, K23 §12 Nr. 5 bis 9):**

- K23 kommt in Teilschritten, K23a bis K23e.
- Bis K23c bucht das Spiel weiter je Spieltag, der Monatsbericht fasst nur zusammen.
- Die Prognose rechnet mit dem laufenden Saldo je Ligaspiel.
- Lizenzprüfung am 1. März, Nachweis bis 31. Mai, sonst Transfersperre.
- Insolvent ist ein Verein nach zwei Monatsersten unter dem negativen Kreditrahmen. Folgen: 9 Punkte Abzug, Vertrauen −30, Schuldenschnitt.

**Mit K23e von popolupo vorläufig entschieden (21.11.2026, K23 §12 Nr. 10 bis 14):**

- K23e kommt vor K23b bis K23d.
- Kredite laufen in Tranchen mit 1 bis 5 Jahren Laufzeit und werden monatlich getilgt. Kreditflüsse stehen nicht in `S.fin`.
- Ablöse in Raten: die Hälfte sofort, der Rest mit 5 % Aufschlag in 12 Raten.
- Gehaltsverzicht: 15 % für drei Monate, Stimmung −10, nur in der Not.
- Die Karten Mäzen und Steuerprüfung haben feste Beträge.

**Mit K23b von popolupo vorläufig entschieden (22.11.2026, K23 §12 Nr. 15 bis 18):**

- Computer-Vereine buchen je Ligaspiel nach deinem Modell, mit Zuschauern aus dem Erwartungswert ohne Würfel.
- Sonstige Einnahmen je Ligaspiel für alle Vereine: 1. Liga 0, 2. Liga 25.000 €, 3. Liga 60.000 €, bis K23c.
- Insolvenz auch für Computer-Vereine. Die Lizenzprüfung bekommen sie erst mit K23d.
- Das Säulenmodell der TV-Gelder kommt mit K23c.

**Mit K23d von popolupo vorläufig entschieden (22.11.2026, K23 §12 Nr. 19 und 20):**

- K23d kommt vor K23c.
- Der Gehaltsrahmen ist 85 % der erwarteten Einnahmen, bis K23c. Über 100 % sinkt das Vertrauen, über 110 % gibt es keine neuen Gehälter, für dich und die Computer-Vereine.

**Mit K23g von popolupo vorläufig entschieden (22.11.2026, K23 §5.5g, ohne Testlauf):**

- Computer-Vereine bekommen dieselbe Lizenzprüfung wie du (Auflagen am 1. März, Transfersperre nach dem 31. Mai), ohne Gespräch und ohne Zufall, mit der Liquidität aus ihrem Einnahmenmodell.
- Die Sperre verbietet Kauf, Leihe und Angebote, Verkaufen geht.

**Mit K23c von popolupo vorläufig entschieden (22.11.2026, K23 §5.6b, §12 Nr. 21 bis 30, ohne Testlauf):**

- K23c ohne die Messung, mit Werten aus einer Modellrechnung der Welt. Ein voller Testlauf soll sie bestätigen.
- Gehälter und Marktwerte steiler (2,5 Mio. und 0,16, 7 Mio. und 0,2), damit die Ligen so weit auseinanderliegen wie in echt.
- TV-Gelder nach dem Säulenmodell mit echten Töpfen und Fünfjahreswertung. Die Nachwuchs-Säule steckt in der Gleichverteilung.
- Werbung wächst exponentiell mit dem Ansehen, 37 % davon zahlen weitere Sponsoren ohne Verhandlung.
- Neuer Posten Verwaltung (40, 55 oder 40 % von TV, Werbung und Sonstigem), sonst lägen alle Ligen weit im Plus.
- Startkonto und Kreditrahmen wachsen exponentiell mit dem Ansehen, Gehaltsrahmen 75 %, Europapokal mit echten Beträgen.
- Alte Spielstände: nur die Gehälter werden einmal umgerechnet.
- Karten, Kampagnen, Fanartikel, Logen, Stab und die übrigen Bauten erst nach dem Testlauf.

## K24 – Sponsoren
Datei: `konzepte/K24-sponsoren.md`

**Noch zu recherchieren:** Ärmel- und Namensrechte-Erlöse in der Bundesliga, Sponsoring in 2. und 3. Liga.

**Ergänzt 10.11.:** Ein guter Marketingleiter bringt bis zu 10 % bessere Angebote, zusammen mit dem Sponsorentag höchstens 18 %.

## K25 – Marketing und Merchandising
Datei: `konzepte/K25-marketing.md`

sechs Kampagnen, drei Trikotdesigns je Saison, Sortiment in drei Stufen, Online-Shop ohne eigene Steuerung. Alle Beträge sind Spielwerte (Kalibrierung mit K23).

**Mit K25a von popolupo vorläufig entschieden (21.11.2026, K25 §12 Nr. 1 bis 6):**

- Der Fanartikel-Erlös bleibt geldneutral: Faktoren auf den heutigen Erlös statt der neuen Formel.
- Die Fans reagieren auf das Trikot nach einem Würfel aus eigenem Strom, ohne Tradition. Voreinstellung ist das klassische Trikot.
- Vier von sechs Kampagnen. Dauerkarten und Mitglieder warten.
- Fanarbeit wirkt auf die Pfiffe.
- Der Werbewert hat noch keine Wirkung.
- Bereich `marketing` ab der B-Lizenz mit Automatik.

**Mit K25c und K25d von popolupo vorläufig entschieden (22.11.2026, K25 §5.4, §5.5, ohne Testlauf):**

- Dauerkarten-Aktion als Sommer-Kampagne vor dem Verkauf, +5 Prozentpunkte Dauerkarten.
- Echte Mitgliederzahlen je Verein (Stand Winterpause 2025/26, drei Drittligisten geschätzt), Beiträge 60 € je Jahr in den sonstigen Einnahmen aller Vereine, Grundbetrag je Liga so, dass der Schnitt gleich bleibt.
- Mitglieder folgen den Fans, Mitgliederaktion +2 %.
- Seit K25e (22.11., popolupo, vorläufig): Vorkaufsrecht der Mitglieder bei Dauerkarten, Anteil + 10 % × Mitglieder je Platz (höchstens 10 Punkte). Kein eigener Rabatt für Mitglieder.

## K26 – Stadion und Infrastruktur
Datei: `konzepte/K26-stadion.md`

**Noch zu recherchieren:** echte Baukosten je Platz, Stehplatzanteile der Bundesliga-Stadien, Eigentumsverhältnisse der Stadien. (Baukosten am 21.11. nachgetragen in K26 §12: 3.000 bis 6.000 € je Sitzplatz. Stehplätze und Eigentum nur teilweise, vorläufig 15 bis 25 % Stehplätze und Eigentum als Stammdatum für einen späteren Schritt K26b.)

**Mit K26a von popolupo vorläufig entschieden (21.11.2026, K26 §12 Nr. 1 bis 7):**

- Bauprozess mit Genehmigung, Auflagen, Verzögerung und Mehrkosten für alle Bauten, gewürfelt beim Start.
- Trainingsgelände ab Stufe 2 mit neutraler Wirkung dort.
- Das Nachwuchsleistungszentrum hebt den Deckel des Jugendniveaus.
- Reha-Zentrum und Physio zusammen höchstens −25 % Ausfallzeit.
- Catering +5 %, Anzeigetafel +3 % auf die Zuschauereinnahmen.
- Instandhaltung 1 % der Bausumme im Jahr.
- Computer-Vereine bauen noch nicht.

**Mit K26b von popolupo vorläufig entschieden (22.11.2026, K26 §5.2, §12 Nr. 8 bis 11, ohne Testlauf):**

- Computer-Vereine bauen zum Saisonstart, ohne Zufall und ohne Bauzeit.
- Tribüne nach zwei Saisons mit Nachfrage über 95 %, höchstens bis 105 % der Nachfrage, nur mit Reserve.
- Höchstens eine Anlage je Saison nach Profil, Ausbildungsvereine zuerst das Trainingsgelände.
- Dein Verein baut nicht von selbst.

**Ergänzt 10.11.:** Greenkeeper (Platzwart) im Stab (K16), Rasenqualität 0–100 je Platz mit kleiner Wirkung auf Ballbesitzstile, Verletzungsrisiko und Heimvorteil (K26 3.2a, Spielwerte).

## K27 – Fans und Zuschauer
Datei: `konzepte/K27-fans.md`

**Noch zu recherchieren:** Dauerkartenanteile, Zuschauerschnitt der 1. und 3. Liga als Vollsaison, Zahl der Pyro-Verfahren.

**Mit U16 von mir vorläufig entschieden (20.11.2026, K27 §12 Nr. 1 bis 8):**

- Fanstimmung für alle Vereine. Sie wirkt vorerst nur bei dir.
- Die Gewichte der Bausteine sind geschätzt.
- Publikumsliebling über Pflichtspiele für den Verein oder als Eigengewächs.
- Ein neues Kennzeichen markiert Eigengewächse.
- Der Zuschauerfaktor ist bei 60 neutral.
- Der Vorstand hat eine tote Zone von 45 bis 75.

**Mit K27b von popolupo vorläufig entschieden (22.11.2026, K27 §5.2, §12 Nr. 9, ohne Testlauf):**

- Dauerkarten nur für deinen Verein, verkauft beim ersten Ligaheimspiel, Rabatt 10, 20 oder 30 % (Bereich `preise`).
- Die Inhaber zahlen je Ligaheimspiel statt auf einmal, damit die Prognose stimmt.
- Fanstimmung ±2 je 10 Prozentpunkte Rabatt gegenüber dem Standard.
- Fan-Gespräch ab der C-Lizenz.
- Dauerkarten, Gästeblock, Ultras, Tradition, Choreo, Pyro, Platzsturm und Heimvorteil kommen später.

## K28 – Vorstand, Ziele, Karriere
Datei: `konzepte/K28-vorstand.md`

1. **Ultimatum vor der Entlassung** statt sofortigem Rauswurf an der Grenze.
2. **Vertrauen mit Bausteinen und Trägheit,** die Werte je Spiel bleiben mit halbem Gewicht.
3. **Nach dem Aufstieg immer Klassenerhalt** als Standardziel.
4. **Trainergehalt nur als Statistik.**

## K29 – Medien und Pressekonferenzen
Datei: `konzepte/K29-medien-presse.md`

1. **Nur den Ton zeigen,** nicht die erwartete Wirkung. Das Zeitungsecho zeigt die Wirkung danach.
2. **Humor bleibt eine Spielart von ○**, im Text erkennbar markiert. Keine vierte Kategorie.
3. **Keine wörtlichen Zitate echter Kultsprüche** und keine Namen echter Personen. Erlaubt sind eigene Sprüche, die an den Ton berühmter Momente erinnern.
4. **Interviews von Spielern** kommen mit K14 und K15 (Welle 3): Führungsspieler und Diven sprechen, mit Wirkung auf Stimmung und Glaubwürdigkeit.
5. **Weitere Recherche** bei der Umsetzung (U17), nicht jetzt.
6. **Gerüchteküche und Datenmodell** ergänzt (3.4, 4.3), damit sind B3 und B4 erledigt.

**Mit U17a von mir vorläufig entschieden (20.11.2026, K29 §12 Nr. 7 bis 14):**

- Erst die Pressekonferenzen, dann die Gerüchteküche (U17b).
- Dreizehn Anlässe, höchstens 20 je Saison, Sperre 21 Tage je Art.
- Zwei bis drei Fragen je Pressekonferenz.
- Neuer Halt „Pressekonferenz“. Ohne Antwort geht der Co-Trainer.
- Lizenz `presse` ab der C-Lizenz mit Automatik.
- Wirkungen als Spielwerte nach der Tendenz aus K29 §5.1.
- Das Medienklima ist ein eigener Wert und wird vorerst nur angezeigt. Seit K29b (22.11., popolupo, vorläufig) wirkt es auf die Gerüchte über deinen Verein (×1,5 bei 0 bis ×0,5 bei 100), und die Medienpolitik (offen, zurückhaltend, abgeschottet) zieht es je Woche Richtung 70, 50 oder 30.
- Seit K29c (22.11., popolupo, vorläufig): Beziehung zu den fünf Medien (−30 bis +30), Exklusivinterview alle 28 Tage (+10 für das Medium, −3 für die anderen), Gerüchte über dich wirken nach der Beziehung milder oder schärfer.
- Seit K29d (22.11., popolupo, vorläufig): Bei schlechtem Medienklima fragen öfter Boulevard und Portal (bei 0 etwa 60 % statt einem Drittel), unter 35 eine Frage mehr. Antworten wirken auf Fans und Vorstand nach der Beziehung zum fragenden Medium und ändern sie um die halbe Wirkung aufs Klima. Beziehungen verblassen je Woche um 0,5.
- Seit K29e (22.11., popolupo, vorläufig): Computer-Trainer haben ein festes Medienprofil (diplomatisch 40 %, Floskelkönig 25 %, Lautsprecher 20 %, Psychospieler 15 %). Lautsprecher (60 %) und Psychospieler (50 %) sticheln vor Topspielen. Kontern hebt beide Mannschaften um 1, gelassen die eigene um 1, eine unbeantwortete Stichelei kostet −1 oder −2. In der Automatik ohne Wirkung.
- Seit K29f (22.11., popolupo, vorläufig): Interview am Spielfeldrand nach jedem deiner Spiele, freiwillig und abschaltbar, halbe Wirkung einer Pressekonferenz, ohne Zufall, nicht in der Automatik.
- Seit K29g (22.11., popolupo, vorläufig): Pressekonferenz nach dem Urteil, wenn einer deiner Spieler mindestens 3 Spiele gesperrt wird. Kritik am Urteil wirkt wie Schiedsrichterkritik.
- Seit K29i (22.11., popolupo, vorläufig): Montags mit 30 % ein Interview eines deiner Spieler, Diven, Partylöwen und Hitzköpfe dreimal so oft und mit mehr Fettnäpfchen. Maulkorb: keine Interviews, Mitteilsame −1 Stimmung je Woche. Nicht in der Automatik.
- Zum Start 54 Fragen, 30 Antworten und 22 Schlagzeilen.

**Mit U17b von mir vorläufig entschieden (20.11.2026, K29 §12 Nr. 15 bis 19):**

- Ein bis drei Gerüchte je Woche, höchstens eins über deinen Verein.
- Sieben Quellen mit festem Wahrheitsgehalt. Erfundene Gerüchte kommen nur von Boulevard und Portal.
- Wirkung auf Stimmung, Fans, Vertrauen und Ablöse. Die Werte sind geschätzt.
- Jedes Medium hat eine Treffsicherheit. Sie wird nach 30 Tagen geprüft.
- Neuer Anlass „Gerüchte“ für die Pressekonferenz.

## K30 – Ereigniskarten und Story-Playbook (Gerüst)
Datei: `konzepte/K30-ereigniskarten.md`

1. **Computer-Vereine ohne Karten,** ihre Geschichten kommen über die Presse.
2. **Entscheidungskarten über dem Budget** kommen als Info, der Mitarbeiter entscheidet (Automatik).
3. **Katalog wächst mit den Konzepten,** K30 hält nur die Übersicht.

**Mit dir entschieden (10.11.):** Ziel 1000 Szenarien, viele so selten, dass alle erst nach etwa 2000 Saisons vorgekommen sind. Manipulation und Wettbetrug als sehr seltene Weltereignisse (etwa einmal in zehn Saisons). Doping kommt nicht ins Spiel.
Vorläufig: Kategorie, Szenario und Varianten; vier Stufen (etwa einmal in 3, 20, 100 und 400 Saisons je Szenario, nachgerechnet: alle gesehen nach etwa 2.200 Saisons); sehr seltene höchstens einmal je Karriere; keine eigene Entscheidung zum Mitmachen bei Manipulation; Sammlung erlebter Szenarien über alle Karrieren.

## K31 – Computer-Vereine
Datei: `konzepte/K31-computer-vereine.md`

1. **Planstellen nach Gruppen** der 14 Positionen statt je einzelner Position.
2. **Sechs Profile,** je Verein ein bis zwei, als Stammdaten.
3. **Klugheit gilt für alle Computer-Vereine gemeinsam** (eine Stufe je Spielstand, K02).
4. **„Note über 10 oder mehr Einsätze schlechter als die Schwelle“** aus deinen Vorgaben: Schwelle vorläufig 4,5 im Notenschnitt der letzten 10 Einsätze.

Dazu seit U11a (19.11.) K31 §12 Nr. 5 bis 17, siehe unten „K31 Computer-Vereine, U11a“.

## K36 – Einstieg mit Lernstufen (Umsetzung UL, 12.11.)
Datei: `konzepte/K36-lernstufen.md`, ausführlich in §12 Nr. 1–29. Die Nummern 1–13 stammen aus dem Entwurf vom 9.11. und gelten weiter als vorläufig.

14. **Gesperrt und Automatik sind derselbe Code,** dein Verein wird dann wie ein Computer-Verein behandelt.
15. **38 Bereiche,** neu `jugend` (B). Aufstellung und Grundordnung mit freiwilliger Automatik.
16. **Automatik nach der Regel der Computer-Vereine,** auch bei Einstellung und Sommer (statt der klügeren Vorschläge aus der Tabelle).
17. **Transfers in der Automatik:** Dein Verein handelt am Markt der Computer-Vereine, keine Angebote an dich.
18. **Zwei Testspiele gegen Amateure** plant der Co-Trainer nur für dich, Computer-Vereine spielen weiter keine.
19. **Gegner reagieren nicht auf den Stil des Co-Trainers.**
20. **Neu freie Bereiche bleiben in der Automatik,** Eingreifen übernimmt.
21. **Abschalten** lässt bisher Gesperrtes in der Automatik. „Alles frei“ beim Spielstart führt alles von Hand.
22. **Aufstiegskarte** als Halt am Tag des Aufstiegs, nie am Spieltag.
23. **„Live bis zum Abpfiff“** zählt ohne Vorspulen bis zum Ende.
24. **Zusagen** erst mit dem Bereich Versprechen (B).
25. **Sponsor, Preis, Kredit:** höchstes festes Angebot, Richtpreis, Tilgung am Saisonende.
26. **Gesperrtes ist sichtbar, aber aus,** mit Hinweis.
27. **Meldungen des Stabs** einzeln im Posteingang.
28. **Test „kein Nachteil“** ergänzt um den Gleichschritt über 150 Tage.
29. **Noch nicht gebaut:** Rauschen nach Qualität des Stabs, Testspiele und Kredit der Computer-Vereine, Sammlung im Wochenbericht.

## K32 – Spielwelt und Saisonwechsel
Datei: `konzepte/K32-spielwelt.md`

1. ~~Vereinsgruppen~~ **Entschieden am 8.11.:** echte Auslandsvereinsnamen, erzeugte Spieler, nur die Namen werden gepflegt.
2. **Keine automatische Nachregelung** der Weltstärke im Spiel. Das Gleichgewicht wird über Tests kalibriert (K02: kein Gummiband).
3. **Zwölf Länder** im Pool, Nationen-Tabelle für alle Länder der Welt (für Nationalitäten der Spieler).

Bei der Umsetzung (U9b, 11.11.), ausführlich in K32 §12 Nr. 4–20:
4. **208 echte Vereine in zwölf Ländern:** zehn Länder mit der vollständigen höchsten Liga 2026/27, Skandinavien und Osteuropa als Auswahl. Stufe, Ansehen und Finanzkraft von mir geschätzt.
5. **Kern je Verein** 10, 8 oder 6 Spieler nach Stufe, mit festen Plätzen je Position und ein bis zwei Talentplätzen. Zusammen 1.664 Poolspieler.
6. **Stärke und Talent nach Ansehen** des Vereins, Talent begrenzt (Kernspieler höchstens Grundstärke + 6), damit Weltklasse selten bleibt.
7. **Pool getrennt gespeichert** (`S.ausland.pl`, eigener Nummernkreis), nicht in `S.pl`.
8. **Eigener Zufallsstrom:** Die deutsche Welt ist mit und ohne Pool gleich.
9. **Vorlauf von sechs Saisons** beim Aufbau, damit der Pool im Gleichgewicht startet.
10. **Entwicklung** nach K03 mit fester Spielpraxis (80, Talente 45), Form wandert um die Mitte.
11. **Saisonwechsel des Pools:** Karriereende, Abgang aus dem Kern (zu schwach ab 24, Los ab 31), Wechsel zu größeren Auslandsvereinen, Lücken aus dem übrigen Kader.
12. **Nationalität im Pool:** einheimisch 45, 60 oder 72 % je Stufe, Namen je Sprachraum.
13. **Kauf im Ausland:** Ablöse = Marktwert × (0,8 + 0,6 × Finanzkraft/100), Wechselbereitschaft −5, Deutsche im Ausland +10.
14. **Verkauf ins Ausland:** 30 % der Angebote für deine Spieler kommen aus dem Ausland, Budget = Finanzkraft² × 12.000 €.
15. **Erfundene Spieler deutscher Vereine:** Nationalität aus dem Nachnamen (deutscher Name 93 % Deutschland, fremder Name 50 % Herkunftsland).
16. **Echte Spieler:** Nationalität aus den Wikipedia-Kadern, bei Doppelstaatlern die Flagge der Kadertabelle. Vier Bielefelder mit zwei Flaggen als Deutsche.
17. **Nationen-Tabelle** mit 148 Nationen und dem Rang vom 7. Oktober 2026, nicht alle Länder der Welt.
18. **Poolspieler schlank gespeichert** (ohne Sperren, Karten, berechnete Eigenschaften), Spielstand unter 3 MB.
19. **Lernstufen:** Auslandsmarkt ansehen frei, im Ausland beobachten und kaufen ab B, Suchauftrag Ausland ab A.
20. **Noch nicht gebaut:** Handel der Computer-Vereine mit dem Ausland (U11), Integration, Deutschkenntnisse, Heimweh, Landsleute, Länderspiele, Ereignisse, Europapokal. **Stand 25.11.2026:** Gebaut sind Integration, Deutschkenntnisse und Landsleute (K03d), Heimweh (K03e), Länderspiele (K13f, Schalter aus), die Ereignisse (U18b) und der Europapokal (U19a bis U19e). Offen bleibt der Handel der Computer-Vereine mit dem Ausland. Einzelheiten in K32 Nr. 20.

Bei der Umsetzung (U18a, 20.11.), ausführlich in K32 §12 Nr. 21–25:
21. **Erfundene Cheftrainer** für alle Computer-Vereine, keine echten.
22. **Nachfolger ohne Zufall** nach dem Ruf, der zum Ansehen passt.
23. **Ruf der Computer-Trainer** zum Saisonende nach Platz gegen Erwartung, Meister und Abstieg.
24. **Ex-Spieler als Trainer** mit 15 % ab 150 Ligaspielen, nur erfundene Spieler. Seit K32c (22.11., popolupo, vorläufig) auch im Stab: ab 100 Ligaspielen mit 25 % als vereinsloser Mitarbeiter, hier auch echte Spieler, weil Mitarbeiter nicht in Pressekonferenzen reden.
25. **Pool mit mindestens 12 freien Trainern.**
26. **Ereignisse aus §8 als Ereigniskarten** (U18b): Altstar, Abschiedsspiel, Heimweh, England ruft. Das Karriereende nach §5.1 wartet auf einen Testlauf.
27. **Karriereende nach §5.1 gebaut ohne Testlauf** (22.11., popolupo): Stützstellen linear, Ligaschnitt aus den Kaderstärken, Vereinslose gegen die 3. Liga, „zu schwach“ vor „Stammspieler“, eigener Strom je Spieler, Auslandspool ohne Niveau.

## K34 – Statistik und Historie
Datei: `konzepte/K34-statistik.md`

Elf des Jahres in 4-3-3, volle Details drei Saisons lang, Sprüche-Chronik bis 100 Einträge.

**Mit U13 von mir vorläufig entschieden (20.11.2026, K34 §12 Nr. 1 bis 16):**

- Statistik ab Spielbeginn. Eine Zeile je Saison und Verein.
- Monatsverlauf nur für den eigenen Kader.
- Vorlagen nach dem Spiel mit eigenem Strom. Die Anteile je Torart sind geschätzt.
- Ehrungen für alle drei Ligen, Meldungen für die 1. Liga und eigene Leute.
- Feste Gewichte für Spieler und Talent der Saison. Trainer der Saison nach Punkten über der Erwartung.
- Marktwert +5 % nach einer Ehrung, für dich Ruf +5 als Trainer der Saison.
- Echte Bundesliga-Rekorde als Startwert. 2. und 3. Liga beginnen leer, kein Startwert für den Rekordtransfer.
- Ehemalige ab 150 Ligaspielen, mit Ehrung oder mit 30 Spielen für einen deiner Vereine. Jubiläen ab Spielbeginn.
- Vergleich über „Vergleichen“ auf der Spielerkarte.
- Lizenz `statistik` ab der ersten Stufe.

Offen: Sprüche-Chronik (K29), Turnierpokale (K11), Gehalt in der Karriere (K28), Rekord-Startwerte der 2. und 3. Liga.

## K35b – Look und Stil
Datei: `konzepte/K35b-look.md`

dunkles Flutlicht-Thema als Standard, Systemschriften, keine Vereinslogos, Bewegung sparsam und abschaltbar.

## K36 – Einstieg mit Lernstufen
Datei: `konzepte/K36-lernstufen.md`

Mit dir entschieden (9.11.): Namen nach den Trainerlizenzen, 2–3 Stufen in der ersten Saison, alles frei nach 2–3 Saisons, Überspringen und Abschalten jederzeit, Gesperrtes über den Stab.

1. **Die C-Lizenz kommt auch ohne jede Nutzung,** spätestens nach 12 Pflichtspielen. Alle späteren Lizenzen haben ebenfalls eine späteste Zeit.
2. **Mindestzeit plus Aufgaben,** eine Aufgabe heißt nur „einmal selbst gemacht“.
3. **A-Lizenz frühestens in der zweiten Saison, Pro-Lizenz frühestens nach der zweiten Saison.**
4. **Pro bringt heute Stadion und Kredit,** damit die Stufe bis Welle 4 nicht leer ist.
5. **Gesperrte Bereiche sind sichtbar** mit Hinweis „Macht der Co-Trainer · frei ab …“.
6. **Neu freie Bereiche bleiben zuerst in der Automatik,** bis du eingreifst.
7. **Informationen sind nie gesperrt,** nur Entscheidungen.
8. **Die Lizenz gehört dir** und bleibt beim Vereinswechsel.
9. **Keine Wirkung auf Jobangebote,** obwohl echt die Pro-Lizenz für die 1. bis 3. Liga Pflicht ist.
10. **Ausrichtung zuerst mit drei Stufen,** fünf ab der B-Lizenz.
11. **Zurufe an einzelne Spieler ab B,** an die Mannschaft ab C.
12. **Automatik mit Klugheit „normal“,** bis K16 §5.1 gebaut ist.
13. **Der Aufstieg zählt nicht in das Halte-Budget.**

## K08 Jugend, umgesetzt in U9c (13.11.), vorläufig von mir

Nach deiner Vorgabe vom 13.11. (Jugendarbeit als Langzeitprozess). Vorläufig von mir, im Einzelnen in K08 §12 Nr. 5 bis 17:

- **Jugendniveau:** Ziele je Stufe 15, 35, 55, 75, 95, Aufbau höchstens 6 und Abbau bis 10 Punkte je Saison, Startwert 10 + 0,5 × Ansehen, Deckel 70 bis zum Leistungszentrum.
- **Deckel für Talente:** höchstens Grundstärke des Vereins + 12.
- **Nur dein Verein** hat einen Jugendkader, Computer-Vereine behalten zwei Aufrücker je Sommer.
- **Geld bei Abgängen:** halber Marktwert beim Verkauf ab 16, 60 % davon mit 19, nichts unter 100.000 €, 15 % Beteiligung am Weiterverkauf über fünf Jahre.
- **Belastung** wirkt auf Stimmung und Verletzungen nur bei deinem Verein.
- **Führst du den Jugendkader selbst, rückt niemand von allein auf.** Das gilt auch für alte Spielstände ohne Lernstufen: Dort kamen bisher jeden Sommer zwei Spieler von selbst.

## K08 Zweite Mannschaft, umgesetzt in U9d (15.11.), vorläufig von mir

Nach deiner Vorgabe vom 13.11. (Zweite wird mit Geld besser, alles gedeckelt, die Profis bedienen sich). Vorläufig von mir, im Einzelnen in K08 §5.6 und §12 Nr. 18 bis 31:

- **Wer eine Zweite hat:** Stand 2026/27 nach Websuche, 20 in der Regionalliga, 15 in der Oberliga, Hoffenheim II und Stuttgart II als Verein in der 3. Liga. Ohne Zweite (etwa Leverkusen, Leipzig, Union, Wolfsburg, Heidenheim) bleibt es beim Abgang mit 19. Eine Zweite gründen geht nicht.
- **Nur dein Verein** hat einen Amateurkader (22 Spieler bis 23 Jahre), ohne simulierte Spiele. Am Saisonende wird der Platz aus der Stärke über die Saison ausgespielt.
- **Deckel:** gewertet höchstens wie ein gutes Team der Liga (Regionalliga 60, Oberliga 54) und mindestens 8 unter den Profis. Auch das Talent der Neuen ist gedeckelt.
- **Budget** in fünf Stufen (15.000 bis 120.000 € je Ligaspieltag, Oberliga 30 %), wirkt über die Neuen jedes Sommers: Von Stufe 1 auf 5 dauert es fünf bis sechs Saisons.
- **Regionalliga-Meister verzichtet** auf die 3. Liga, bis die Regionalliga simuliert wird. Die Oberliga ist der Boden.
- **Regel des DFB:** Die Zweite eines Drittligisten muss in die Oberliga.
- **Verkauf aus der Zweiten** nur ab Stärke 59, zum halben Marktwert. Mit 24 geht ein Amateur ohne Geld.
- **Profis in die Zweite abstellen** kommt mit der Leihe (U10).
- **Automatik:** brauchbare 19-Jährige in die Zweite, je Sommer höchstens einer aus der Zweiten zu den Profis.

## K19 Transfers I, umgesetzt in U10a (17.11.), vorläufig von mir

Im Einzelnen in K19 §12 Nr. 5 bis 15:

- **Fenster:** 1.7. bis 1.9. und 1.1. bis 1.2., jedes Jahr dieselben Kalendertage. Außerhalb: Einigung und Geld sofort, Wechsel zum Fensterbeginn. Auch fürs Ausland.
- **Computer-Vereine** wechseln nur im Fenster, 2 bis 5 je Woche (etwa so viele je Saison wie vorher).
- **Vereinswert** ohne Beziehung und ohne Scouting-Schätzung (kommt mit U11, U12). Der Marktwert bleibt ohne Restlaufzeit.
- **Bedarf** statt Kaderplanung: Computer-Vereine bieten nur, wenn dein Spieler mindestens so gut ist wie ihr schwächster Stammspieler auf der Position.
- **Antworten sofort,** Geduld für zwei Spottangebote, höchstens vier Runden beim Kauf und drei beim Verkauf, vier Wochen Pause nach einem Abbruch.

## K21 Verträge, umgesetzt in U10b (18.11.), vorläufig von mir

Im Einzelnen in K21 §12 Nr. 10 bis 19, dazu K19 §12 Nr. 16 und K14 §12 Nr. 40:

- **Kein Liga-Faktor** in der Gehaltsforderung, weil die Kurve nach Stärke die 2. Liga schon günstiger macht.
- **Gebaut:** Handgeld, Auflauf-, Punkt-, Tor- und Zu-Null-Prämie, Ausstiegsklausel, Ligaklausel (Kürzung bei Abstieg). Noch nicht: Erfolgsprämien für Aufstieg, Klassenerhalt und Titel, Treueprämie, Teamprämien, Zielvorgaben, Gehaltsgefüge.
- **Annahmezone ±3 %,** drei Runden, je Absage −2 Stimmung, dann vier Wochen Pause. Leere Felder sind die obere Kante der Zone.
- **Vorvertrag ab 1. Januar:** Ohne Gespräch in den letzten acht Wochen können eigene Spieler im letzten Jahr woanders unterschreiben. Fremde Spieler im letzten Jahr kommen ohne Ablöse zum Sommer. Die Sechs-Monats-Regel stammt aus dem Gedächtnis.
- **Ausstiegsklausel** ziehen nur Vereine mit mindestens deinem Ansehen, nur im Fenster.
- **Prämien und Klauseln** erst ab der A-Lizenz.

## K22 Berater, umgesetzt in U10c (18.11.), vorläufig von mir

Im Einzelnen in K22 §12 Nr. 10 bis 18:

- **60 erfundene Berater** mit fünf Profilen. Wer welchen Berater hat, steht fest (aus Seed und Spielernummer), etwa 60 % der Profis und über 90 % der Stars.
- **Gute Beziehung senkt Forderung und Provision.** Die Provision kam dazu, weil sich Kontakte sonst kaum gelohnt hätten (2 % statt 3–6 % je Transfer).
- **Beziehung** durch zügige Abschlüsse, Verkauf wechselwilliger Mandanten und Einladungen (einmal im Monat), schlechter durch harte Verhandlungen, jede Saison verblasst ein Viertel.
- **Ab +40 Tipps, ab +60 Angebote, Rat an den Spieler und Warnung vor Vorverträgen.**
- **Noch nicht:** Gerüchte, Pakete, Familien-Emotionen, Abwerben, Beziehungen der Computer-Vereine, Antwort mit Verzögerung.

## Leihe, Profis in der Zweiten, Medizincheck, umgesetzt in U10d (18.11.), vorläufig von mir

Im Einzelnen in K08 §5.5, §12 Nr. 29 und K19 §12 Nr. 17:

- **Leihen nur im Fenster, immer bis zum Saisonende.** Gehaltsanteil nach Bereitschaft des Leihvereins (100, 50 oder 0 %), Einsatzgarantie mit Meldung, Rückruf im Winter, Kaufoption.
- **Ausleihen nur von Reservisten,** die bei dir mindestens Rotation wären. Du zahlst das Gehalt, eine Leihgebühr gibt es nicht.
- **Profis bis 23 in die Zweite:** Vertrag und Gehalt bleiben, mit 24 automatisch zurück.
- **Medizincheck:** 5.000 € je Kauf, bei Befund 10 bis 30 % weniger Ablöse und ein zweiter Klick.

## K31 Computer-Vereine, U11a (19.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K31 §5.6 und §12 Nr. 5 bis 17. **Alle Zahlen sind ungeprüft,** weil auf dem Rechner kein Node.js lief.

- **Teilschritte:** U11a Kaderplan, Bedarf, Kauf und Verkauf, Budget (gebaut). U11b Profile und Sternejagd, U11c Verträge nach Rang, U11d Leihen, Klugheit, Trainerwechsel.
- **Kaderplan:** sechs Gruppen, 24 Planstellen, die Grundordnung verschiebt sie zur Hälfte. Anspruch = Kaderstärke, mindestens die Grundstärke nach dem Ansehen.
- **Bedarf:** offene Planstelle, Stammspieler mehr als 6 unter dem Anspruch, lange verletzt, Wechselwunsch, zu wenige Talente. Je Woche höchstens ein Kauf, im Sommer höchstens 4, im Winter 2.
- **Verkauf:** nur aus einer überbesetzten Gruppe (Regel B), mit Grund (Wechselwunsch, Überhang, deutlich zu schwach). Der Grund „Note“ fehlt, weil das Spiel keine Noten speichert.
- **Budget:** 50 % des Kontos im Sommer, 25 % im Winter, fest am Anfang des Fensters. Kein Gehaltsrahmen.
- **Für dich ändert sich:** Auf der Transferliste stehen jetzt die Überzähligen aller Vereine, zum Vereinswert ohne Aufschlag. Regel B und das Angebot über 150 % gelten für dich noch nicht (weiter K19).
- **Unverändert:** Angebote an dich, Leihe, Ausstiegsklausel und Vorvertrag fragen weiter den Bedarf aus U10a.
- **Sicherheitsnetz:** Mindestkader am 1. Juli wie bisher, offene Planstellen werden in der letzten Woche des Sommerfensters aufgefüllt.

## K31 Computer-Vereine, U11b (19.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K31 §5.7 und §12 Nr. 18 bis 22.

- **Profile:** „ehrgeizig“ sind die ersten vier nach Ansehen in der 1. Liga, die ersten drei in der 2. und 3. Liga und jeder Aufsteiger. Das zweite Profil wird gelost, nicht je echtem Verein gepflegt (Abweichung von Nr. 2 oben).
- **Wirkung nur auf Transfers:** Qualitätsziel, Budget, Zahlungsbereitschaft, Talente, Alter der Zugänge. Malocher ist noch wirkungslos.
- **Sternejagd:** ehrgeizige Vereine, einmal je Sommer, Spieler mindestens 2 über dem eigenen Niveau von einem Verein mit mindestens 5 weniger Ansehen, für 150 % des Marktwerts.
- **Dein Verein in der Automatik** folgt denselben Profilen. Als ehrgeiziger Verein gibt er bis zu 70 % des Kontos aus. **Vorläufig entschieden: bleibt so** (Konsistenzprüfung BH8, K31 §12 Nr. 22). Der alte Markt gab sogar bis zu 100 % aus.

## K31 Computer-Vereine, U11c (19.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K31 §5.8 und §12 Nr. 23 und 24.

- **Verträge nach Rang:** Computer-Vereine (und dein Verein, wenn der Verein die Verträge führt) verlängern Stammspieler, Herausforderer und Talente schon von Oktober bis Dezember (15 % je Woche). Beim Saisonwechsel bleiben Gebrauchte zu 90 %, junge Ergänzung zu 50 %, alle anderen zu 10 %. Vorher 70 % für alle.
- **Folge für dich:** weniger ablösefreie Vorverträge bei Stammspielern anderer Vereine, mehr Vereinslose im Sommer.
- **Vorverträge und Ausstiegsklauseln unter Computer-Vereinen** rutschen nach U11d.

## K31 Computer-Vereine, U11d1 Leihen (19.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K31 §5.9 und §12 Nr. 25 bis 32.

- **Computer-Vereine leihen untereinander:** Überzählige bis 23 Jahre (der Ausbildungsverein auch Talente) gehen an Vereine mit einer Lücke. Bei einem lange verletzten Stammspieler kommt zuerst eine Leihe, bei einer offenen Planstelle nur, wenn kein Kauf geht. Ohne Geld, ohne Meldung, zurück am Saisonende.
- **Leihkontingent für alle, auch für dich** (FIFA seit 2024/25, DFL im Inland): höchstens 6 verliehen, 6 ausgeliehen, 3 an denselben Verein, Spieler bis 21 zählen nicht.
- **Dein Verein leiht nie von selbst:** Der Bereich `leihe` bleibt ohne Automatik, Computer-Vereine leihen nicht bei dir aus.
- **Rest von U11d wartet:** Klugheit (braucht die Klugheitsstufe, K02), Vorverträge und Klauseln unter Computer-Vereinen (brauchen ein Vertragspaket). Der Trainerwechsel kam gleich danach als U11d2.

## K31 Computer-Vereine, U11d2 Trainerwechsel (19.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K31 §5.10 und §12 Nr. 33 bis 39.

- **Computer-Vereine entlassen Trainer:** Das Vertrauen kommt aus Tabellenplatz gegen Erwartung, den letzten fünf Ligaspielen und dem Konto. Unter 20 gibt es ein Ultimatum über zwei Spiele, danach die Entlassung nach der Geduld des Präsidenten oder ein zweites, letztes Ultimatum. Wer sein Ziel weit verfehlt, wechselt im Sommer.
- **Der neue Trainer** bringt einen neuen Lieblingsstil und +5 Stimmung. Die Grundordnung wählt der Computer-Trainer wie bisher jeden Monat. Noch ohne Namen und ohne Trainerpool.
- **Ziel:** 4 bis 10 Wechsel je Saison in der 1. Liga (recherchiert). Ob es passt, zeigt erst ein Testlauf.
- **Dein Vorstand ist unverändert** bis U12. Neu für dich ist nur die Meldung „Großer Umbruch“ aus deiner Liga.

## K28 Vorstand, U12a (20.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K28 §5.6 und §12 Nr. 5 bis 12.

- **U12 in vier Teilen:** U12a Vertrauen, Ultimatum, Ruf. U12b Zielgespräch und Nebenziele (mit Rücktritt). U12c Beziehungen (K17). U12d Ereignis-Gerüst (K30).
- **Vertrauen:** Siege und Niederlagen zählen nur noch halb. Dazu bewegt es sich jeden Montag ab dem 5. Ligaspiel um 20 % auf ein Ziel aus Platz gegen Saisonziel, Serie, Konto, Kredit und Glaubwürdigkeit zu.
- **Ultimatum statt sofortiger Entlassung:** zwei Ligaspiele Zeit. Danach entscheidet die Geduld des Präsidenten, ob es ein letztes Ultimatum gibt.
- **Ruf als Trainer** (Start 30) steigt mit übertroffenen Zielen und Titeln und sinkt mit Abstieg und Entlassung. Er bestimmt, wie gute Vereine dir Jobs anbieten. Im Büro siehst du Ruf, Präsident und ein laufendes Ultimatum.

## K28 Vorstand, U12b (20.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K28 §5.7 und §12 Nr. 13 bis 17.

- **Nebenziele:** Der Vorstand setzt eins, ein ehrgeiziger Präsident zwei. Zur Wahl stehen Pokalrunde, Einsätze für Spieler bis 21 und eine Saison ohne Verlust (seit U19c auch der Europapokal, seit U12o Gehälter im Rahmen und der Heimschnitt der Vorsaison; berichtigt nach Prüfung FR5). Das Profil deines Vereins bestimmt, welches zuerst kommt. Sie wirken auf das Vertrauen, während der Saison und zum Saisonende.
- **Rücktritt:** jederzeit während der Saison, Ruf −5 statt −8 bei einer Entlassung, danach Jobangebote. Grundlizenz.
- **Zielgespräch** mit Tiefstapeln und Hochpokern wartet auf Budgets und Prämien (K23). Gebaut am 22.11. in U12e (nächster Abschnitt).

## K28 Vorstand, U12e Zielgespräch (22.11.), vorläufig von popolupo, gebaut ohne Testlauf

Im Einzelnen in K28 §5.8 und §12 Nr. 18 bis 22.

- **Ablauf:** Vorschlag mit dem Saisonziel, verhandeln bis zum nächsten eigenen Ligaspiel, eine Entscheidung je Saison, ohne Entscheidung gilt der Vorschlag.
- **Hochpokern** (1 bis 2 Plätze): immer angenommen, Transferbudget +10 % je Platz, Ruf +2 je Platz, wenn das Ziel erreicht ist.
- **Tiefstapeln:** Zusage nach Vertrauen, Ruf, Plätzen und Ehrgeiz des Präsidenten, dann Budget −15 % je Platz und weniger Ruf. Abgelehnt: Vertrauen −3.
- **Transferbudget als weiche Grenze:** darüber kaufen kostet Vertrauen, sperrt aber nicht.
- **Prämie als Ruf,** weil es kein Trainergehalt gibt. Grundlizenz, ohne Automatik.
- **Seit U12f (K28 §5.9, §12 Nr. 23, 24):** Zwischenbilanz zur Hälfte der eigenen Ligaspiele. Der Vorstand hebt bei 4 Plätzen Vorsprung um einen Platz an, bei 4 Plätzen Rückstand kannst du eine Senkung beantragen (wirkt wie Tiefstapeln). Seit U12k senkt ein geduldiger Präsident ab 6 Plätzen Rückstand von sich aus, ohne Abzug beim Budget.
- **Seit U12g (K28 §5.10, §12 Nr. 25, 26):** Trainervertrag nur als Statistik: Gehalt nach Liga, Ansehen und Ruf (Bayern etwa 7 Mio., 3. Liga etwa 0,14 Mio. je Saison, geschätzt), Laufzeit nach der Geduld des Präsidenten, Verlängerung über Vertrauen 55, sonst ein Jahr Bewährung, Abfindung Restgehalt × 0,5. Kein Abschied bei Vertragsende.
- **Seit U12h (K28 §5.11):** Dein Ruf als Trainer wirkt auf das Interesse von Spielern (+0,2 je Punkt über 30), auf das Ruf-Gefälle in der Kabine (statt der Trainerjahre) und auf die Glaubwürdigkeit beim neuen Verein (60 + 0,3 je Punkt).
- **Seit U12i (K28 §5.12, §12 Nr. 27):** Präsidentenwahl auf der Mitgliederversammlung alle 3 oder 4 Jahre. Der Präsident bleibt mit 65 % (± Punkte, Auf- und Abstieg, Fanstimmung). Ein neuer bringt neue Werte, dein Vertrauen rückt zur Hälfte Richtung 50.
- **Seit U12j (K28 §5.13, §12 Nr. 28):** Jobangebot während der Saison als Karte ab Ruf 55 von einem Verein mit mindestens 8 mehr Ansehen (höchstens Ruf + 40). Wechseln nur auf deine Wahl, der alte Verein bekommt ein Jahresgehalt als Ablöse.
- **Seit U12l (K28 §5.14):** Budgetgespräch einmal je Saison: Zusage nach Vertrauen, Ruf und Sparsamkeit des Präsidenten (bei wenig Glaubwürdigkeit halb so oft), dann Transferbudget +20 % bis Saisonende; abgelehnt Vertrauen −3.

## K17 Beziehungen, U12c (20.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K17 §5.5 und §12 Nr. 4 bis 10.

- **Zwei Arten:** Verein–Verein und du–Verein (wandert mit dir). Für deine Geschäfte zählt die Summe.
- **Derbys (−30) und Rivalitäten (−15)** nur mit Quelle, 20 Derbys und 3 Rivalitäten.
- **Anlässe:** fairer Kauf und Verkauf +5, Spottangebot −3, gezogene Ausstiegsklausel −8, Testspiel +3, Leihe mit gehaltener Absprache +5 (sonst −5), Wechsel unter Computer-Vereinen +5, Derby mit Sieger −2.
- **Wirkung:** Ablöse ±15 %, unter −50 oft kein Gespräch, Zusage zu Testspielen, Computer-Vereine kaufen und leihen nicht unter −50.
- **Vergessen:** 5 % je Monat. Anzeige im Büro und auf der Spielerkarte.

## K30 Ereigniskarten, U12d (20.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in K30 §5.5 und §12 Nr. 4 bis 9.

- **Gerüst:** Katalog als Daten (`daten/karten.js`), Auslöser als benannte Prüfungen im Code, eigener Zufallsstrom, Sperrzeiten, Seltenheitsstufen, Budget für Infos, Entscheidungen und Halte.
- **Entscheidungen** halten an und stehen im Büro. Ohne Antwort wählt der Co-Trainer vor dem Anpfiff die Voreinstellung. Wer will, schaltet die Automatik ein (neuer Bereich `ereignisse`, Grundlizenz).
- **Erste fünf Karten:** Der Präsident mischt sich ein, Rückendeckung vom Vorstand, Versöhnung, ein Spieler heiratet, Geheimtipp.
- **Noch nicht:** Ketten, verzögerte Folgen, Meldungsdichte, Chronik, Skandale.
- **Seit K23f (22.11., popolupo, vorläufig):** Geldbeträge der Karten gelten für die 3. Liga, mal 2 in der 2. Liga, mal 4 in der 1. Liga. Texte mit Platzhalter `{geld:Grundwert}`.
- **Seit K30c (22.11., popolupo, vorläufig):** Ketten (Folgekarten nach einigen Tagen), erste Kette „Der lachende Dritte“ (K30 §5.6).
- **Seit K30d (22.11., popolupo, vorläufig, bitte bestätigen):** Anlasskarten mit eigener Chance je Woche statt der Seltenheitsstufe (K30 §5.5 Nr. 3, K37 §12 Nr. 21). Ohne diese Regel kämen Karten zu seltenen Anlässen (Europapokal, Grippewelle, lange Reha) praktisch nie. In K37 stand die Frage als „braucht deine Entscheidung“. Ich habe sie nach deiner Vorgabe für den Tag selbst beantwortet.

## K37 – Europapokal (Entwurf 21.11.2026, popolupo)
Datei: `konzepte/K37-europapokal.md`

**Vorläufig entschieden (K37 §12 Nr. 1 bis 10):**

- Echter Modus seit 2024/25 mit Ligaphase und K.-o.-Runden. Eine Qualifikation spielt nur der deutsche Siebte.
- Sieben feste deutsche Plätze (4/2/1). Die Länderwertung mit dem fünften Platz kommt später (U19c).
- Auslandsvereine nach Kontingent je Land, Ansehen und Zufall, weil die Auslandsligen nicht gespielt werden.
- Spiele mit deutscher Beteiligung in der vollen Engine, Ausland gegen Ausland als Kurzrechnung.
- Auslandsspieler ohne Folgen aus dem Spiel.
- Echte Prämien 2025/26 mal Faktor 0,2, bis K23c alle Geldwerte auf echte Größenordnungen bringt.
- Wertsäule nach dem Rang des Ansehens unter den Teilnehmern.
- Ein Finale nach dem Saisonende rückt auf den letzten Spieltag vor.
- Ein deutscher Titelverteidiger nimmt keinen Bundesliga-Platz weg.
- Kein neuer Lizenz-Bereich in U19a und U19b.
- Mit U19a (21.11.): Auslandsvereine spielen in der Engine vorerst als Block mit Teamstärke (volle Kader in U19c). Die Auslosung folgt einem festen Bauplan mit gezogenen Plätzen im Topf. Gelbsperre im Europapokal nach der 3., 5., 7. und 9. Gelben.
- Mit U19b (21.11.): Vorstand +1,5 je gewonnenem Duell und +10 beim Titel, kein Abzug beim Ausscheiden. Startgeld und Wertsäule mit der Auslosung, Rangprämie nach der Ligaphase, Rundenprämien beim Erreichen.
- Mit U19d1 (22.11.): Kaderliste der UEFA nach dem Reglement, lokal ausgebildet als Näherung (eigene Jugend, sonst Deutsche), Bereich `aufstellung`, ohne Meldung meldet der Verein zur Frist. Stärke der Auslandsvereine 0,93 (T5.3).
- Mit U19c (21.11.): Länderwertung nur aus der laufenden Saison, die besten zwei Länder bekommen einen Platz mehr in der Champions League. Wechselinteresse +6/+3/+1. Nebenziel „Europapokal“ (K.-o.-Play-offs, ab Ansehen 85 Achtelfinale).

**Noch zu recherchieren:** amtliche Rangprämie der Conference League (vorläufig geschätzt), Zulassungsliste 2026/27 für die Länderkontingente, Termine der Conference-League-Ligaphase 2026/27. Erledigt am 21.11.: Rangprämie der Europa League, deutsche Starter 2026/27 (Bayern holte das Double, Sechster und Siebter rücken nach).

## K40 Usability, UX1 (20.11.), vorläufig von mir, gebaut ohne Testlauf

Im Einzelnen in `konzepte/K40-usability.md` (neu, aus dem Vorschlag in PLAN §4).

- **Eigenes Testskript** `tests/ui-zugang.js`: axe-core auf allen Ansichten, Spielerkarte und Menü, nur schwere Verstöße zählen. Dazu Tastatur: „Tag beenden“ mit Tab und Enter, Fokus sichtbar.
- **Kleine Änderung im Spiel:** Escape schließt Fenster mit Schließen-Knopf, beim Öffnen springt der Fokus ins Fenster (nicht auf die erste Option).
- **axe-core kommt aus der Installation des Testers,** wie Playwright.

## Welle 5: Look, Artwork, Audio, Name (25.11.), vorläufig von popolupo, nur Konzepte

Neu ausgerichtet nach deiner Vorgabe vom 25.11. Im Einzelnen in K35b §13, K39, K41 und K42, Überblick in PLAN §4 „Welle 5“.

- **Look:** Kacheln als Grundform (groß, breit, klein), Büro als Kachelfläche. Palette A „Flutlichtnacht“ als dunkles Standardthema, C „Tageslicht“ als helles Thema, B „Rasen“ entfällt. Kontrast nach WCAG AA, Gut und Schlecht immer mit Symbol.
- **Schrift:** eigene Anzeigeschrift „Flutlicht Display“ (aus Rasterformen per eigenem Skript erzeugt), Fließtext in einer freien OFL-Schrift als Datei.
- **Artwork:** keine Videodateien, Sequenzen als Animation. Wappen, Gesichter und Symbole als SVG von mir. Echte Wappen nicht mitliefern, nur „Eigene Wappen laden“ im eigenen Browser.
- **Audio:** Ton an und leise, Musik aus. Oberflächentöne mit Web Audio erzeugt, Atmosphäre aus CC0, keine Stimme, keine echten Fangesänge.
- **Name:** bleibt „Flutlicht Manager“, Leitspruch „Bratwurst. Meisterschale. Herzblut.“ (BMH).

**Für dich:** KI-Bilder über Hugging Face nutzen (Konto und MCP-Server nötig)? Musik ja oder nein? Welcher BMH-Leitspruch?

## K43 Schwierigkeit (26.11.), vorläufig von popolupo, gebaut ohne Testlauf

Nach deiner Vorgabe vom 26.11. Im Einzelnen in `konzepte/K43-schwierigkeit.md`, mit Quellen.

- **Drei Stufen bleiben** (Leicht, Normal, Schwer), Wahl am Spielstart. „Normal“ verhält sich wie bisher, alte Spielstände gelten als „Normal“.
- **Leicht:**
  - Sponsorangebote ×1,2;
  - böse Infokarten kommen nicht;
  - +15 Punkte Glück bei Karten;
  - keine Champions League (Europa League statt dessen, auch in der ersten Saison);
  - ein Gönner statt Insolvenz (kein Punktabzug, Vertrauen −10).
- **Schwer:** Sponsorangebote ×0,85, böse Infokarten ×1,5 so oft, −10 Punkte Glück bei Karten.
- **Grundsatz neu** (K02 §5.4): Spielerwerte und Spielstärke gleich, gleich viele Würfe, nur einige Grenzen und das Geld verschieben sich. Kein Gummiband.
- **Nur Konzept:**
  - Folgen von Titeln in Folge (Gehälter, Abwerben, Erwartungen), immer mit Meldung;
  - ~~Stufe „Mitwachsend“, die nur mit Titeln steigt, nicht mit Aufstiegen.~~ Seit 26.11. gebaut (siehe unten).

**Entschieden am 26.11. (vorläufig, von mir, weil die Frage offen blieb):** „Mitwachsend“ ist gebaut, als vierte Wahl beim Spielstart (K43 §5).

**Neu gefasst nach deiner Rückmeldung vom 26.11. abends** (K43 §5):
- Erfolg zählt in jeder Liga und wird am eigenen Anspruch gemessen: Platz gegen Ziel, Meister, Vorsprung, Aufstieg, Pokal, Europapokal, Abstieg.
- Die Anpassung wirkt in beide Richtungen und nur leicht: Gehaltsforderungen ±6 %, Vorstand ±3 Punkte, Saisonziel ±1 Platz, mehr Abwerbeversuche nach Erfolg, mehr Glück bei Karten und ein Partner mit Geld in einer Durststrecke.
- Grundlage ist Normal. Spielstärke, Würfel und Spielerwerte bleiben unberührt.
- Die Stärke der Hebel wird erst nach Messung im Langlauf und einer Runde mit Menschen eingestellt.

## Abwanderung nach Geld (K32 §12 Nr. 28, 28.11.)

- **Rekordangebote einschalten?** Der Nutzer wünscht, dass mehr sehr gute Spieler nach England oder Spanien gehen. Gebaut ist ein Rekordangebot (`RW.ausland.abwanderung.kaeufer.rekord`): Spieler, die kein Auslandsverein bezahlen kann, gehen trotzdem, für das ganze Budget eines der reichsten Vereine. Eingeschaltet verletzt es über zehn Saisons K31 §10 (Langzeit-Spannung Ø Platz 8,4, Grenze 8; Stars bei großen Vereinen 1 von 2). Darum ab Werk aus. Entscheiden: K31 §10 lockern und einschalten, oder aus lassen. Ohne Rekordangebot gehen etwa so viele Spieler ab Stärke 85 wie vorher, nur öfter nach England und Spanien.

## Zielplattform (PLAN §2, 27.11.)

Entschieden hast du: nur Windows-App in einem eigenen Container, kein Browserspiel mehr. Die Folgen habe ich vorläufig so festgelegt (PLAN §2, „Zielplattform: Folgen für die Konzepte“):

1. **Bedienung am PC** mit Maus und Tastatur. „Handy zuerst“, Wischen zwischen Reitern und der große Knopf für das Handy entfallen (K35, K35b). Touch wird nicht gebaut.
2. **Schmale Fenster bis 360 px bleiben möglich**, darum bleiben das Raster mit 1 bis 4 Spalten und die Prüfung „kein seitlicher Überlauf“.
3. **Größenziele des Spielstands** (K32, K33, K34) sind Richtwerte, keine harte Grenze mehr.
4. **Der Browser-Weg im Code** (`localStorage`, Text-Code, Anzeige des Browser-Speichers, gepackter Rückfall) bleibt für die Browser-Tests und wird nicht weiter ausgebaut.
5. **Tests mit Menschen** (K40) am Windows-Rechner mit der installierten App.

## Lücken L4 und L5 (28.11.), vorläufig von popolupo, gebaut ohne Testlauf

Beide standen in `konzepte/_luecken.md` ohne Entscheidung. Gebaut habe ich sie, während ich auf Lauf 30 gewartet habe.

1. **L5 Fan-Stimmen im Netz** (K27 §5.4f):
   - In der Fan-Karte im Stadion stehen drei Beiträge aus dem Fanforum.
   - Die Beiträge zeigen die Fanstimmung, sie wirken aber auf nichts.
   - Ein- und ausschalten lassen sie sich über `REGELN.fanstimmung.stimmen.an`, eingeschaltet sind sie.
2. **L4 Investor und 50+1** (K23 §5.7):
   - Es gibt eine Ereigniskarte nur für deinen Verein, hinter einem Schalter, der aus ist (Menü „Neue Regeln ausprobieren“).
   - Das Angebot lautet 49 oder 20 % der Anteile gegen Geld. Die Mehrheit bleibt beim Verein, und je Verein gibt es nur einen Investor.
   - Die Fans sind dagegen. Ab 25 % redet der Investor mit wie ein ehrgeiziger Präsident.
   - Zu entscheiden: Sollen auch Computer-Vereine Investoren bekommen? So könnten sich die Kräfte über Jahrzehnte verschieben (K02 §5.3a), es verschiebt aber die Kalibrierung. Vorschlag: erst nach der Kalibrierung der Konten.
   - **Entschieden (vorläufig, 28.11. spät, ohne Rückfrage):** Ja, hinter demselben Schalter (L4b, K23 §5.7). Die Konten sind seit Lauf 30 grün. Etwa ein Angebot je Saison, die Kasse entscheidet über 49 %, 20 % oder Absage, ab 25 % will der Investor stärkere Neuzugänge. Ohne Schalter ändert sich nichts.

## Schritte vom 28. und 29.11., vorläufig von popolupo, gebaut ohne Testlauf

Gebaut, während Lauf 31 und 32 liefen. Jeder Schritt ist von einem lesenden Agenten geprüft, aber noch von keinem Testlauf. Ein kurzes „passt“ oder eine Änderung je Punkt reicht.

1. **Pokal an Dienstag und Mittwoch** (K13l, Schalter aus): Etwa die Hälfte einer Runde spielt am zweiten Tag, nur Paarungen mit drei Tagen Abstand. Vorschlag: nach der Kalibrierung einschalten.
2. **Investoren bei Computer-Vereinen** (L4b, hinter dem Investor-Schalter): etwa ein Angebot je Saison, die Kasse entscheidet, Mitsprache macht den Verein ehrgeiziger (+2 Niveau im Kaderplan).
3. **Mehr im Fanforum** (L5b, nur Anzeige): letztes Spiel mit Ergebnis, Häme der Rivalen nach einem Derby, Neuzugänge mit Namen.
4. **Präsidenten mit Namen** (K28): Vorerst nur männliche Vornamen, weil alle Texte „der Präsident“ sagen. Zu entscheiden: Sollen auch Präsidentinnen vorkommen? Dann müssen Karten und Meldungen angepasst werden.
5. **Scouting nach Schwierigkeit** (K02 §5.4): Leicht ×0,7, Schwer ×1,3 auf die Unschärfe deiner Scoutberichte, Normal unverändert.
6. **Budgetgespräch über den Gehaltsrahmen** (K28 §5.14, GESCHÄTZT): +10 % bis Saisonende, Zusage 10 Punkte seltener als beim Transferbudget. Die damit geschlossenen Verträge bleiben, danach kann der Rahmen überschritten sein.
7. **Ruf und Presse** (K28, GESCHÄTZT): ab Ruf 70 eine Frage mehr je Pressekonferenz, das Medienklima zieht bis 5 Punkte höher.
8. **Testspiele live ansehen** (K11): eine Einstellung, von Haus aus aus. Vorschlag: aus lassen, bis jemand es in der App ausprobiert hat.
9. **Interviews der Spieler anderer Vereine** (K29o, nur Meldung): montags mit 30 % ein starker Spieler der 1. oder 2. Liga, der weg will oder unzufrieden ist.
10. **Nach Lauf 31** (Kabine): Konkurrent −3 je Spiel statt −2, Gespräche der Computer-Trainer gelingen zu 72 statt 65 %. Lauf 32 misst, ob Konkurrent und Dauerkrise damit beide passen.
11. **Prüfungen über Saisons gemittelt** (`welt`): Ausgewogene Kader und Wechsel mit Ablöse im Mittel der letzten fünf Saisons, dazu mindestens 12 Wechsel je Saison. Das Gleichgewicht der Ligen zählt ohne die erste Saison. Grund: Die Werte schwankten je Saison um die Grenze.
12. **Kandidat mit Programm** (K28 §5.15, nur Anzeige): In der Saison vor der Präsidentenwahl nennt das Büro den Gegenkandidaten, sein Programm und wer vorn liegt.
13. **Wahlempfehlung** (K28 §5.16, GESCHÄTZT): Du kannst einen der beiden öffentlich unterstützen. Dein Ruf verschiebt die Chance um bis zu 8 Punkte, der Herausforderer kostet sofort 3 Vertrauen, danach +5 oder −10. Zu entscheiden: Sind die Werte so recht, oder soll die Verschiebung kleiner sein?
