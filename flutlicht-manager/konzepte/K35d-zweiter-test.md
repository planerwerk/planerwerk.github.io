# K35d – Zweiter Test des Nutzers (2.12.2026): Start, erster Tag, Zielgespräch, Karriere als Quests

Stand: popolupo-alpha d755a57 (Windows-App). Der Nutzer hat eine neue Karriere mit Holstein Kiel begonnen und den ersten Tag gespielt. Seine Rückmeldung steht unten Punkt für Punkt (N44 bis N68), dazu, was Claude beim eigenen Durchgang am selben Stand gefunden hat (mit „Claude“ markiert). Fortsetzung von K35c (N1 bis N43).

Sein Fazit zum Zielgespräch: „Das ist alles sehr verwirrend!“ Zum Lizenzweg: „Das hab ich jetzt schon mehrfach geschrieben. Wann passiert das? Keine Seite kann aufgehen und dann muss man einen Roman lesen! Die Seiten müssen selbsterklärend sein, viele Bildchen, und nicht jede Entscheidung muss klar positiv oder negativ sein, der Ausgang kann auch versteckt sein.“

## 1. Rückmeldung

### A. Start und Einstieg

- **N44 Text auf dem Startbildschirm.** „Was soll der ganze Text?“ Gemeint ist der Absatz über die Datenquellen („Kader aller 36 Vereine: deutsche Wikipedia …“, `renderStart` in `js/start.js`). Er wandert nach „Über das Spiel“ am Zahnrad.
- **N45 Startbildschirm und Intro-Video.** „Start-Bildschirm sieht wirklich schlimm langweilig aus, da muss noch Arbeit rein.“ Ein Intro-Video muss her.
  - Der Nutzer erzeugt die Szenen selbst mit ComfyUI, je höchstens 15 Sekunden. Claude schreibt die Prompts (§4) und fügt die Szenen zusammen.
  - Das Video läuft beim Start einmal, lässt sich mit Klick oder Taste überspringen und ist am Zahnrad abschaltbar.
  - Danach steht ein lebendiger Startbildschirm: das Stadion als Bild oder als kurze Schleife aus dem Video, Logo, drei große Knöpfe (Weiterspielen, Neue Karriere, Laden).
- **N46 Name.** „Beispielname ist Trainer. Wenn ich da reinklicke und schreibe, muss der verschwinden, ich möchte den nicht erst löschen.“
  - Das Feld ist leer, das Beispiel steht nur als Platzhalter (`placeholder`).
  - Zwei Felder, Vorname und Nachname. „Das liest sich dann vermutlich besser in den Medien.“ Die Zeitung nennt meist den Nachnamen („Brandt soll Kiel …“).
  - Claude: Ohne Eingabe heißt der Trainer heute „Trainer“, die Zeitung schreibt dann „Holstein Kiel: Trainer soll …“. Leere Eingabe darf nicht weitergehen, oder es gibt einen zufälligen Namen mit Würfel.
- **N47 Aussehen.** „Alle Trainer sind grauhaarig? Oder haben eine Glatze?“
  - Claude: Grund gefunden. Der Einstieg zeichnet jedes Gesicht mit Alter 45 (`gesicht({…age:45…})` in `einstiegZeigen`), ab dem Alter werden Haare grau oder fallen aus.
  - Lösung: Alter wählbar (etwa 30 bis 60), dazu Haarfarbe, Frisur und Bart einzeln (Pfeile je Merkmal statt nur „nächstes Gesicht“).
- **N48 Vereinstexte.** „Die Texte bei den Mannschaften sind super. Sie sollten sich aber nicht gleichen.“
  - Heute gibt es vier Sätze für alle 36 Vereine („Solide Mitte: Mit Geduld geht mehr.“).
  - Lösung: je Lage mehrere Varianten, dazu ein Satz aus den Daten des Vereins (Tradition, Region, Stadion, gerade auf- oder abgestiegen, Rivale).
  - Claude: Hertha BSC heißt „Einer der Favoriten der Liga: viel Geld, hohe Erwartungen“, die Erwartung darunter ist aber „gesichertes Mittelfeld“. In der 2. Liga gilt jedes Ziel von Platz 4 bis 14 als „gesichertes Mittelfeld“ (`zielKurz`). Die Stufen müssen feiner werden (Platz 3 bis 6 etwa „oben mitspielen“), und Lage und Erwartung dürfen sich nicht widersprechen.
- **N49 „Wie willst du spielen?“ mit Bildern.**
  - Der Nutzer hat ein Bild aus BMH geschickt: Schwierigkeit als Reihe von Bällen, Spieldauer als Symbol, Mitspieler als Figur, Plus und Minus daneben. Nur als Anregung, nichts nachbauen.
  - Für uns: Schwierigkeit als Bildkarte (zum Beispiel ein bis drei Bälle oder ein Wetter-Bild), dazu ein Satz. Die Liste der Folgen steht im Hinweis beim Überfahren.
  - „Mit Lernstufen“ und „Alles frei“ ebenfalls mit Bild.
- **N50 Startknopf.** „‚Anpfiff zur Karriere‘, da reicht ‚Anpfiff‘. Oder auch ein Bild? Ein pfeifender Fußball?“ Knopf „Anpfiff!“ mit Pfeife.
- **N51 Satzbau der Ziele.** „X soll ins gesicherte Mittelfeld: schlecht geschrieben. Der Trainer soll da nicht hin, sondern er soll die Mannschaft dahin führen.“
  - `ZIEL_SATZ` neu mit Verb, zum Beispiel:
    - „Brandt soll Kiel ins gesicherte Mittelfeld führen“
    - „Brandt soll den Klassenerhalt schaffen“
    - „Brandt soll Kiel in die Bundesliga führen“
  - Gleiches gilt für alle Stellen, die `ZIEL_SATZ` oder `targetText` in Sätze setzen.
- **N52 Zeitung sieht nach Zeitung aus.** „Die Zeitung darf ruhig nach Zeitung aussehen, muss keine Vektorgrafik sein, das ist etwas langweilig.“
  - Papier mit Struktur, Spalten, Zeitungsschrift, ein Foto statt Zeichnung (Bild des Trainers und des Stadions, erzeugt wie die Kachelbilder).
  - Das gilt auch für die Spielerporträts. „Ist aber hier kein Muss, das können wir noch aufschieben.“ Porträts darum Priorität 2.

### B. Erster Tag

- **N53 Vorstand.** „Vorstandsnachricht ist super, muss aber auch etwas hübscher werden, nicht nur eine Mitteilung, vielleicht auch direkt noch eine kleine Diskussion?“
  - Die Begrüßung wird ein kurzes Gespräch: zwei, drei Wortwechsel mit Antworten zum Anklicken, die leicht auf das Vertrauen wirken.
  - Bild: „Vorstand ist auch nur ‚einer‘, also auf dem Bild ist nur eine grimmig schauende Person?!“ Der Präsident bekommt ein eigenes Gesicht mit Namen. Augenbrauen und Mund folgen dem Vertrauen. Beim ersten Start schaut er mindestens leicht freundlich.
- **N54 Co-Trainer stellt sich vor.** „Wenn eine Nachricht vom Co-Trainer kommt, sollte was über ihn drinstehen: was er gut und schlecht kann, ‚Stats‘ sozusagen, aber nur, wenn es nicht gleich zu viel ist. Eine Nachricht direkt nach dem Start ist einfach: ‚Hey Boss, schön, dass du da bist, ich hab mich schon um XY gekümmert.‘“
  - Erste Nachricht: Gesicht, Name, zwei Stärken, eine Schwäche (aus seinen Werten im Trainerstab), ein Satz im Ton von oben.
  - Keine Erklärung der Lizenz in der Begrüßung. Die kommt im Tutorial (N57).
- **N55 „Trainerstab“ statt „Stab“.** „‚Stab‘ klingt auch komisch.“ Überall in Texten und Meldungen „Trainerstab“ oder die konkrete Person („Dein Co-Trainer hat …“).
  - Zur Frage „Haben wir TW-Trainer?“: Ja, der Trainerstab hat einen Platz für den Torwarttrainer (`REGELN.stab`).
- **N56 Zu viel schon erledigt.** Zum Start meldet das Spiel:
  - der Trikotsponsor ist unterschrieben;
  - drei Werbeverträge (Ausrüster, Ärmel, Stadionname) sind unterschrieben;
  - „Das Stadion heißt jetzt Lindenhof-Arena. Viele Fans hängen am alten Namen.“

  Der Nutzer: „Warum macht das der Stab schon vorher? Sollte auch das ins Tutorial?“
  - Vor dem Start wird nichts unterschrieben.
  - Der Trikotsponsor ist die erste kleine Aufgabe im Tutorial, der Co-Trainer zeigt die Angebote.
  - Die übrigen Werbeflächen kommen in der Vorbereitung als eigene Entscheidung. Mit Lernstufen erledigt sie der Trainerstab, aber erst kurz vor dem ersten Pflichtspiel und als eine Meldung.
  - Der Stadionname wird nie automatisch verkauft.
- **N57 Tutorial durch den Co-Trainer, zum Mitmachen.** „Der Co-Trainer zeigt dir alles, er redet auch mit dir auf die Art: ‚Hey Boss, soll ich dir eine Tour geben?‘ Nicht passiv.“ Heute ist die Führung fünf Lesefenster, „ohne dass man etwas klicken MUSS (was doof ist)“.
  - Jeder Schritt zeigt mit Pfeil und Hervorhebung auf eine Stelle und wartet, bis du dort klickst.
  - Vorschlag für die Schritte, jeder in einem Satz des Co-Trainers:
    1. „Komm, wir schauen uns die Jungs an.“ Kachel Kader anklicken.
    2. „Klick mal auf unseren Kapitän.“ Einen Spieler anklicken, die Karte geht rechts auf.
    3. „Jetzt die Aufstellung. Wer spielt am Samstag?“ Zur Aufstellung, einen Spieler tauschen.
    4. „Der Verein braucht einen Trikotsponsor. Such dir einen aus.“ Ein Angebot wählen (N56).
    5. „Du bist neu als Teamleiter. Um den Rest kümmere ich mich, bis du deine C-Lizenz hast. So kommst du hin.“ Die erste Hauptquest erscheint (N60).
    6. „Alles erledigt? Dann ab zum Vorstand, der will mit dir über das Ziel reden.“ Zielgespräch (N58).
    7. „Und jetzt: Tag beenden.“ Auf den Knopf zeigen.
  - Überspringen geht jederzeit, am Zahnrad lässt sich die Tour wiederholen.
- **N58 Zielgespräch komplett neu.** Was der Nutzer beschreibt:
  - eine Textwand, schlecht formatiert;
  - man weiß nicht, was die Knöpfe bewirken;
  - man sieht nicht, ob der Vorstand noch zufrieden ist oder gleich abbricht;
  - man weiß nicht, warum man das jetzt verhandeln muss: „Ich bin doch schon Trainer, ich dachte, das Ziel steht schon vorher fest“;
  - „Zusage etwa 54 %, was soll das?“;
  - „Wo kommt das extra Budget her? Ich dachte, ich muss das einnehmen?“;
  - „Jetzt habe ich auf Hochpokern geklickt und das Fenster geht einfach zu, kein Ack, keine Info, was passiert ist.“

  Neu:
  - **Reihenfolge:** Zeitung und Vorstand sagen vorher nur, was der Vorstand ungefähr erwartet und dass er darüber reden will, keine feste Platzzahl.
    - Claude: Heute nennen Zeitung („Saisonziel: Platz 13 oder besser“) und die Begrüßung des Vorstands schon das feste Ziel, danach kommt die Verhandlung darüber. Daher die Verwirrung.
  - **Als Gespräch am Tisch:**
    - Der Präsident (Gesicht mit Stimmung, N53) macht ein Angebot in einem Satz.
    - Du antwortest mit drei Knöpfen: „Einverstanden“, „Ich will mehr erreichen“, „Das ist zu viel“.
    - Er reagiert mit einem Satz und neuem Gesicht. Höchstens drei Runden.
  - **Stimmung statt Prozent:** Eine Leiste „Geduld des Vorstands“ oder sein Gesicht zeigt, ob er noch mitgeht. Keine Prozentzahlen.
  - **Folgen als Symbole** am Knopf (Budget, Druck, Ruf), nicht jede genau beziffert. Der Ausgang darf teils versteckt bleiben.
  - **Budget erklärt:** Mehr Transferbudget gibt der Vorstand aus den Rücklagen frei, weil er an den Erfolg glaubt. Bei Misserfolg fehlt es im nächsten Jahr. Ein Satz im Gespräch reicht.
  - **Ergebnis:** Nach der Einigung ein Abschlussbild mit Handschlag, dem vereinbarten Ziel, Budget vorher und nachher und dem Vertrauen (hoch, gleich, runter).
- **N59 Jede Entscheidung bekommt eine Antwort.** Kein Fenster schließt nach einer Entscheidung ohne Rückmeldung (siehe Leitlinie 10).

### C. Lizenz, Quests, Gehalt

- **N60 Karriere als Quests.** „‚Deine Lizenz: Teamleiter‘, wieder sehr lange Liste, wie Excel, Dinge zum Abhaken. Das ist einfach nicht spielelike, da muss der Spieler durchgeführt werden und der ganze Text muss weg. Die Seite sieht aus wie das, was ich unter ‚Optionen‘ erwarten würde. Mach das wie eine Quest: Main Quest, Side Quests. Wenn abgeschlossen, mehr Gehalt.“
  - **Hauptquest** je Lizenz, zum Beispiel „Werde C-Trainer“, mit drei Schritten als Bildkarten (Stell deine Elf selbst auf, Sieh ein Spiel live bis zum Abpfiff, Wechsle im Spiel). Ein Haken mit kleiner Feier, wenn ein Schritt erfüllt ist.
  - **Nebenquests** kommen im Laufe der Saison, höchstens zwei gleichzeitig. Beispiele:
    - Gewinne das Derby.
    - Bring einen Jugendspieler in fünf Spielen.
    - Bleib drei Spiele ohne Gegentor.
    - Verkaufe einen Spieler mit Gewinn.
  - **Belohnung:** mehr Gehalt (N62), Ruf und bei der Hauptquest die nächste Lizenz mit dem, was sie freischaltet (als Bilder).
  - **Was der Trainerstab übernimmt**, zeigt jede Kachel selbst mit dem Schloss (gibt es schon). Die Tabelle aller Bereiche fällt weg. Wer sie sucht, findet sie unter „Über das Spiel“.
  - Die Trainerkarte im Büro zeigt nur die aktive Hauptquest (Titel, drei Symbole mit Haken), keine Liste.
- **N61 „Nächste Lizenz jetzt holen“.** „Ich hab jetzt fünfmal auf ‚Nächste Lizenz holen‘ geklickt und bin jetzt A-Trainer. Ist ein Bug vermutlich.“
  - Claude: Kein Bug. Der Knopf (`lizenzHolen` in `js/lizenz.js`) gibt die nächste Lizenz sofort und ohne Gegenleistung, beliebig oft.
  - Neu: Der Knopf fällt weg. Wer alles frei haben will, schaltet am Zahnrad die Lernstufen ab, mit einer Rückfrage.
- **N62 Gehalt und Privatleben.** „Ja, ich möchte Gehalt und mir privat auch was gönnen. Google mal, bei anderen Spielen gab es das auch.“
  - **Recherche (2.12.):**
    - Anstoss 3 hatte einen Privat-Kontostand des Managers, getrennt vom Vereinskonto (GameStar, Cheat-Seite).
    - Im Forum der Anstoss-Jünger wünschen sich Spieler ein Privatleben mit Villa, Autos oder Aktien für mehr Gefühl, Manager zu sein.
    - Wie weit Anstoss das Privatleben ausgebaut hatte (Haus, Auto, Familie), war in den Treffern nicht belegt.
  - **Vorschlag:**
    - Der Trainer hat einen Vertrag mit Gehalt (nach Liga, Lizenz und Ruf) und ein Privatkonto.
    - Quests und Erfolge bringen Prämien, eine Entlassung bringt eine Abfindung.
    - Ausgaben in wenigen Stufen, als Bilder: Wohnung, Haus, Villa; Auto; Urlaub in der Sommer- oder Winterpause; ein Hobby.
    - Kleine Wirkung: Ruf in den Medien (Protz kann auch schaden), Erholung des Trainers, Laune.
    - Kein Einfluss auf das Vereinsgeld.
  - Braucht ein eigenes kurzes Konzept, bevor gebaut wird (W5d5).

### D. Bildschirme

- **N63 Büro-Aufteilung.** Bild 3 des Nutzers (etwa 1440×1100): Links steht eine lange Spalte mit eigenem Scrollbalken (Trainerkarte, Woche, Ausblick, Posteingang), rechts ist unter der Kachelwand viel frei. „Sehr unschön! Passt auch nicht zu der Studie.“
  - Wie in der Studie: links nur nächstes Spiel mit Woche und Ausblick, darüber eine schmale Trainerkarte mit der Hauptquest (N60).
  - Der Posteingang wandert in den Kopf (Umschlag mit Zahl wie in der Studie).
  - Die Kachelwand füllt die freie Fläche (größere Kacheln oder mehr Reihen je nach Fensterhöhe).
  - Ziel: keine Scrollleiste im Büro ab 1280×720, die Fläche ist bei jeder Fenstergröße gefüllt.
- **N64 Kader: ersten Spieler wählen.** „Rechte Seite leer, ‚Wähle einen Spieler‘. Ja, dann selektiere doch einfach den ersten, wenn das Fenster neu aufgeht. Und wenn ich schon einen hatte, geht der beim Wiederöffnen wieder auf.“
  - Claude hatte das in Lauf 35 als „genügt“ eingetragen, das war falsch.
  - Gleiches gilt für den Transfermarkt.
- **N65 Fragen vor dem Schließen.** „Hab gerade das X verfehlt und scheinbar das Spiel direkt beendet. Auch hier: fragen, bevor man das Spiel schließt.“
  - In der Windows-App (`desktop/main.js`, Ereignis `close`) eine Rückfrage „Spiel beenden?“.
  - Vorher speichern, dann schließen. Das Spiel speichert zwar oft von selbst, die Frage verhindert aber das versehentliche Ende.
- **N66 Keine Seite mit Roman.** Siehe Leitlinie 12. Betrifft besonders Lizenz, Zielgespräch, Medien (Medienpolitik mit drei Absätzen), Spielerkarte und alle Fenster.

### E. Texte

- **N67 Zeitungstexte ordentlich und für Kinder verständlich.** „Schau mal über alle Zeitungstexte drüber, ob das ‚ordentlich‘ klingt, aber auch für Kinder verständlich.“
  - Claude geht alle Textvorlagen durch: `daten/presse.js`, `daten/texte.js`, `daten/karten.js` und die Meldungen in `js/*.js`.
  - Ergebnis ist eine Liste mit alt und neu in `konzepte/K35d-texte.md`, popolupo übernimmt sie.
  - Maßstab:
    - richtiges Deutsch und vollständige Sätze;
    - keine Mundart und kein Fachjargon ohne Not (zum Beispiel „watscht ab“, „Dünnhäutig“);
    - kurze Sätze;
    - Boulevard darf laut sein, aber nicht gemein;
    - jede Meldung sagt, was passiert ist und was es für dich heißt.

### F. Stadion (Frage des Nutzers zu Hertha)

- **N68** „Mir ist das Stadion von Hertha aufgefallen. Wie ist das in der realen Welt, nehmen die durch das riesige Stadion deutlich mehr Geld ein, oder ist der Unterhalt auch ein Problem?“
  - **Recherche (2.12.):**
    - Hertha ist Mieter im Olympiastadion, das dem Land Berlin gehört und von der Olympiastadion Berlin GmbH betrieben wird.
    - Die Miete lag vor 2016 bei drei bis vier Mio. € im Jahr und sollte mit dem neuen Vertrag auf fünf bis sechs Mio. € steigen (Tagesspiegel 2016).
    - In der Bundesliga waren je Heimspiel etwa 300.000 € Miete fällig. 2024 hat der Senat die Miete für die Zweitligasaison gestundet, etwa 2,9 Mio. € (kicker).
    - Zuschauer 2024/25 im Schnitt 51.500, Platz 3 der 2. Liga (Lagebericht der Olympiastadion GmbH 2025). Eine Quelle nennt eine Auslastung von etwa 69 %, das zweitschlechteste der Liga trotz des größten Stadions.
    - Also beides: deutlich mehr Eintritt als die Konkurrenz, aber eine hohe feste Miete, und ein halb leeres Rund drückt die Stimmung.
  - **Im Spiel heute** (berichtigt am 2.12., Claude hatte zuerst „kein Unterhalt“ geschrieben):
    - Es gibt Betriebskosten je Platz: 1 € je Platz und Ligaspieltag (`RF.betrieb`), bei Hertha mit 74.475 Plätzen rund 2,5 Mio. € in der Saison.
    - Für Neubauten kommt Instandhaltung hinzu: 1 % der Bausumme im Jahr.
    - Es fehlen Miete oder Eigentum je Verein und ein Nachteil bei geringer Auslastung.
  - **Vorschlag:**
    - Je Verein Eigentum oder Miete.
    - Betriebskosten je Platz nachmessen, Miete je Heimspiel.
    - Weniger Heimvorteil und Fan-Stimmung bei niedriger Auslastung.
  - Gehört in die Kalibrierung des Finanzmodells (Priorität 2, PLAN §7 Nr. 2).

### G. Nachtrag am selben Abend: Nachwuchs, Transfermarkt, Stadion

- **N69 Nachwuchs am Anfang ausblenden.** „Nachwuchs braucht man ganz am Anfang nicht.“
  - Mit Lernstufen erscheint die Kachel erst, wenn eine Quest sie freischaltet. Sie kommt mit einem kleinen „Neu!“.
  - Ohne Lernstufen steht sie am Ende der Wand.
- **N70 Transfermarkt sieht anders aus als Aufstellung und Kader.** „Transfermarkt sollte etwas anders aussehen als die Aufstellung.“ Heute sind Kader und Transfermarkt dieselbe Tabelle mit Karte rechts. Neu siehe §6.1.
- **N71 Filter zum Anklicken.** „Filter noch einfach anklickbar.“ Heute sind es drei Auswahllisten, ein Suchfeld und ein Häkchen. Neu: große Knöpfe und Bilder (§6.1).
- **N72 Abgeschnittener Text in der Spielerkarte.** „Elvis Rexhbeçaj, zentrales Mittelfeld · Kosovo · 28 Jahre · 1,82 m · Link…“
  - Die Zeile unter dem Namen wird abgeschnitten, sobald die Position lang ist.
  - Lösung: Zeile umbrechen lassen oder Position als kurzes Kürzel mit Hinweis beim Überfahren. Fuß und Größe als kleine Symbole.
- **N73 Stadion: Rückfrage vor dem Bau.** „Stadion, bevor was gebaut wird, fragen, ob man das wirklich will. Auch wenn dafür was abgerissen werden muss, Bauzeit etc.“
  - Heute baut jeder Knopf sofort („Tribüne ausbauen +3.000 Plätze · 12,0 Mio € · 6 Wochen“).
  - Neu: ein Bauantrag als Fenster (§6.2).
- **N74 Kein Excel.** „Auch hier mach nochmal ein vernünftiges Konzept, sieht alles aus wie Excel.“ Gilt für Transfermarkt und Stadion (§6).

### H. Nachtrag: Live-Spiel, und der Text muss überall weg

- **N75 Spiel läuft von selbst weiter.** „Wenn das Spiel läuft, nicht immer weiter drücken müssen, 3 s warten, dann weiter.“
  - Heute hält das Spiel bei Chancen, Toren und Karten an und wartet auf einen Klick (`RL.anhalten`).
  - Neu: Es zeigt die Szene etwa 3 Sekunden und läuft dann allein weiter. Anhalten nur bei Dingen, die eine Entscheidung brauchen: Verletzung, Halbzeit, Elfmeterschießen.
- **N76 Wann kann man wechseln?**
  - Heute stecken die Wechsel im Reiter „Aufstellung & Wechsel“.
  - Neu: Ein immer sichtbarer Wechsel-Knopf mit Pfeilen und der Zahl der übrigen Wechsel (zum Beispiel „3“). Ein Klick hält das Spiel an und zeigt Bank und Elf als Bilder.
  - Verletzte und müde Spieler blinken mit einem Symbol.
- **N77 Schnellvorlauf.** „Schnell-Vorlaufknopf, damit das Spiel schneller läuft.“
  - Tempo als Symbole sichtbar statt in „Tempo und automatisches Anhalten“ versteckt: ▶ normal, ▶▶ schnell, ▶▶▶ sehr schnell.
- **N78 Halbzeit in der Kabine.** „In der Halbzeit-Szene in der Kabine weg von der 08/15-Ansicht.“
  - Die Kabine als Bild: Spieler auf der Bank, Taktiktafel, du in der Mitte. Die Ansprache wählst du über drei, vier Bildkarten (loben, aufrütteln, ruhig bleiben, Taktik ändern).
  - Die Reaktion zeigen die Gesichter der Spieler.
- **N79 „Zur Halbzeit“ und „Zum Abpfiff“ an den Rand.** Klein in eine Ecke, nicht so prominent.
- **N80 Bilder statt Text im Spiel.** „Auch hier, warum ist das immer Text?! Piktogramme for the win!“
  - Ereignisse als Symbole im Zeitstrahl: Tor, Karte, Wechsel, Verletzung, Chance.
  - Statistik als Balken mit Symbol, der Ticker nur noch eine Zeile.
- **N81 Für alle Seiten.** „Alle diese Infos müssen auf alle Seiten übertragen werden. Dass der ganze Text weg muss, steht ja da schon zehnmal.“ Siehe W5d12.

## 2. Neue Leitlinien (Ergänzung zu K35c §2 und §9)

10. **Jede Entscheidung bekommt eine Antwort.** Nach jedem Klick, der etwas entscheidet, zeigt ein kurzes Ergebnis mit Bild, was passiert ist (oder dass es sich erst später zeigt). Nie schließt sich ein Fenster kommentarlos.
11. **Lernen durch Tun.** Das Tutorial und die Quests verlangen Klicks im Spiel, nicht nur Lesen.
12. **Text ist die Ausnahme.** Eine Ansicht oder ein Fenster zeigt höchstens zwei kurze Sätze. Der Rest steckt in Bildern, Symbolen, Gesichtern und im Hinweis beim Überfahren. Nicht jede Folge wird verraten.

## Stand der Umsetzung (popolupo)

✅ **3.12., kleine Punkte:** N55 („Trainerstab“ in allen Texten), N61 (Knopf weg), N64 (Kader und Transfermarkt mit gewähltem Spieler), N65 (Rückfrage beim Schließen, vorher speichern), N72 (Zeile und Name brechen um), dazu aus Lauf 36 T32.1, T32.2, T35.2, T36.1 bis T36.4.

✅ **3.12., W5d3 Teil 1, erster Tag** (vorläufig, Bildschirmfotos bei 1280×720):
- N56: Beim Start ist nichts unterschrieben. Den Trikotsponsor wählst du selbst, auch mit Lernstufen. Ohne Wahl unterschreibt vor dem ersten Pflichtspiel der Trainerstab (Automatik) oder der Vorstand alles zusammen in einer Meldung. Den Stadionnamen verkauft niemand automatisch.
- N53: Der Präsident begrüßt dich mit Gesicht und Namen in einem kurzen Gespräch: zwei Wortwechsel mit drei Antworten zum Anklicken, je ±1 Vertrauen. Sein Mund und seine Brauen folgen der Laune. Er nennt nur ungefähr, was er erwartet, das genaue Ziel kommt im Zielgespräch.
- N54: Der Co-Trainer stellt sich vor: Gesicht, Name, zwei Stärken, eine Schwäche, Qualität, ein Satz „Hey Boss …“. Keine Erklärung der Lizenz.
- N57: Tour zum Mitmachen (`js/tour.js`), sieben Schritte wie vorgeschlagen. Jeder zeigt mit einem pulsierenden Rahmen und einer Sprechblase auf die Stelle und geht weiter, wenn du dort geklickt hast. Am Zahnrad startet sie neu.
- ✅ 3.12. spät, N59 für alle übrigen Entscheidungen (vorläufig): Verschwindet ein Ereignis nach deinem Klick (Sponsor, Werbung, Angebote, Abwerben, Karten, Sportgericht, Verlegung …), zeigt ein kurzes Ergebnis mit dem Bild des Ereignisses die Meldungen, die daraus entstanden sind (höchstens drei, ✅ gut, ⚠️ schlecht). Ohne Meldung kommt „Erledigt“ als Einblendung. Bleibt das Ereignis offen (eines von mehreren Angeboten entschieden), erscheint die neueste Meldung als Einblendung. Fenster mit eigenem Ergebnis (Zielgespräch, Angebot als Gespräch, Bauantrag) überdecken es. „Später“ schließt ohne Ergebnis.

✅ **3.12., W5d4 Zielgespräch neu** (vorläufig, Bildschirmfotos bei 1280×720):
- Zeitung und Präsident nennen vorher nur ungefähr, was erwartet wird. Die Schlagzeile hat ein Verb (N51: „Brandt soll Holstein Kiel ins gesicherte Mittelfeld führen“). Das Büro zeigt „Ziel: kommt im Zielgespräch“.
- Das Gespräch am Tisch: Gesicht und Satz des Präsidenten, drei Antworten („Einverstanden“, „Ich will mehr erreichen“, „Das ist zu viel“) mit Symbolen für Geld und Druck, höchstens drei Runden. Seine Geduld steht als Leiste mit drei Feldern da, Prozentzahlen gibt es keine mehr. Eine Ablehnung kostet zwei Felder, ist die Geduld aufgebraucht, endet das Gespräch mit Vertrauensverlust.
- Mehr Budget erklärt er in einem Satz: aus den Rücklagen.
- Ergebnis mit Handschlag (oder Ärger), Ziel, Transferbudget vorher und nachher und Vertrauen. Auch der Tausch eines Nebenziels bekommt eine Antwort.
- Die Mechanik ist dieselbe wie vorher (`zielVerhandeln` bleibt für die Tests).

✅ **3.12., W5d6 Teil 1, Büro (N63)** (vorläufig, Bildschirmfotos bei 1280×720 und 1440×1100):
- Der Posteingang ist ein Umschlag mit Zahl im Kopf (auf allen Seiten). Links stehen nur noch eine schmale Trainerkarte und das nächste Spiel mit Woche und Ausblick.
- Die Trainerkarte zeigt die nächste Lizenz als Symbole mit Haken, „0/3“ und die noch nötigen Pflichtspiele. Die Sätze stehen im Hinweis. Die Hauptquest aus N60 kommt mit W5d5.
- Die Kachelwand passt Spaltenzahl und Kachelgröße an die freie Fläche an (`wandAnpassen`, auch beim Ändern der Fenstergröße). Das Spiel nutzt bis 1600 Pixel Breite.
- ✅ 3.12., N52 Zeitung als Zeitung (vorläufig): Zeitungspapier mit Korn und Knick, Titel „Flutlicht-Kurier“ in Fraktur, Ausgabezeile mit Wochentag, Datum und Preis, Rubrik und Dachzeile, Pressefoto vor der Sponsorenwand im Druckraster mit Bildunterschrift, Blocksatz mit Initiale. In den Medien ist die Zeitung eine Seite: die neueste Schlagzeile groß, die übrigen in zwei Spalten. Ein erzeugtes Pressefoto (Hugging Face) kann später das gezeichnete ersetzen.

✅ **3.12., W5d13 Live-Spiel** (vorläufig, Bildschirmfotos):
- N75: Tor, Karte, Elfmeter und Gelb-Rot-Gefahr zeigt das Spiel drei Sekunden (`RL.weiterNach`), dann läuft es allein weiter. Anhalten zum Entscheiden nur bei Verletzung, Halbzeit, Verlängerung und Elfmeterschießen. Müde Spieler halten das Spiel nicht mehr an, sie blinken.
- N76: Wechsel-Knopf „⇄ 5“ immer in der Steuerleiste, er hält an und öffnet den Reiter Wechsel. Dort Gesichter, verletzte (✚) und müde (🔋) Spieler blinken.
- N77: Tempo als ▶, ▶▶, ▶▶▶ (neu „sehr schnell“) direkt in der Leiste.
- N78: Halbzeit als Kabinen-Szene: Bild der Kabine, Co-Trainer mit Einschätzung, Gesichter der Spieler (nach der Ansprache zufrieden oder unzufrieden), Ansprachen als Bildkarten.
- N79: „Bis zur Halbzeit“ und „Zum Abpfiff“ klein am rechten Rand.
- N80: Ereignisse als Symbole auf einem Zeitstrahl (oben deine, unten die des Gegners), eine Zeile Ticker, alle Ereignisse aufklappbar, Statistik als Balken mit Symbol.

✅ **3.12., W5d9 Teil 1, Transfermarkt als Markt (N70, N71)** (vorläufig, Bildschirmfotos bei 1280×720):
- Kopf: Fenster als Uhr („noch 63 Tage“), Budget als Geldbörse mit Balken (Anteil am Kontostand, den du für Ablösen ausgeben darfst), Kader als Trikot („27 / 36“), Knöpfe „Beobachtet“ mit Zahl, Angebote, Transferliste, Wechselwünsche, Berater, Suchauftrag.
- Filter als Knöpfe ohne Auswahllisten: Position als kleines Spielfeld, Preis (bis 1, 5, 20 Mio), Alter (jung, beste Jahre, erfahren), Herkunft (1. bis 3. Liga, Ausland, vereinslos), „nur Transferliste“, im Ausland die Länder. Gewählt ist gelb, noch einmal klicken hebt auf, „Alles zurücksetzen“ neben der Suche.
- Mitte: Spielerkarten im Raster (höchstens `RU.transferKarten` = 40, das Raster scrollt für sich) mit Gesicht, Position und Alter im Band, Wappen, Sternen, Preisschild und bis zu zwei Stärken als Symbol. Sterne im Vergleich zu deiner Stammelf: ★★★ so gut wie sie, je 4 Punkte ein Stern; bei fremden Spielern blass die Spanne. Sortieren nach Stärke, Preis oder Alter; „Karten | Liste“ schaltet auf die bisherige Tabelle.
- Rechts die Akte: Foto mit Klammer, Notiz des Scouts in Handschrift (zwei Sätze aus seiner auffälligsten Stärke und seiner Lage), Ablöse, Vertrag, Gehalt und ob er wechseln würde (Gesicht). Darunter „Angebot machen“ (bei Vereinslosen „Zum Gespräch“), „Beobachten“ und „ganze Spielerkarte“.
- Beobachten setzt ihn auf die Beobachtungsliste (`S.merk`); ist ein Scout frei, sieht er ihn sich zwei Wochen an. „Beobachtet“ im Kopf zeigt nur diese Spieler.
- **Teil 2, Angebot als Gespräch:** Der Sportchef des Vereins (Gesicht mit Laune) nennt seine Forderung, du bietest mit einem Schieber, auf Wunsch in Raten; darunter, was vom Transferbudget bleibt. Geduld als Leiste, „Runde 2 von 4“. Dahinter dieselbe Verhandlung wie in der Karte (Gegenangebot, Spottangebot, Abbruch mit Pause, Bieterwettstreit). Am Ende ein Ergebnis: Einigung mit Ablöse, Zahlung und Frist, dann „Weiter zum Vertrag“ (der Vertrag mit dem Spieler steht wie bisher in der Karte, die Raten sind dort vorbelegt), oder „Gespräch beendet“ bzw. Bieterwettstreit. Ohne Verein, beim Vorvertrag oder schon einig geht es gleich zum Vertrag. Bonus und Tausch bleiben in der ganzen Karte.

✅ **3.12., W5d10 Stadion als Bild mit Bauantrag (N73, N74)** (vorläufig, Bildschirmfotos bei 1280×720):
- Kopf als Symbole: Plätze, Zuschauer mit zehn Figuren für die Auslastung (vor dem ersten Heimspiel die erwarteten), Einnahmen je Heimspiel etwa, Stimmung der Fans mit Gesicht.
- Links das Stadion als Bild, Reiter „Stadion | Gelände“. Tribünen, Logen, Fanshop, Anzeigetafel, Imbiss und Dach lassen sich anklicken (öffnen den Bauantrag); Fehlendes ist gestrichelt. Das Vereinsgelände zeigt Trainingsplätze, Nachwuchszentrum und Reha-Zentrum mit Stufen. Eine Baustelle zeigt Kran, Bauzaun und Fortschritt in Prozent (vorher „Genehmigung“).
- Rechts der Bauplan als Bildkarten: Name, Stufen, Preis als Münze, Bauzeit als Kalender, ein bis zwei Wirkungen. Fertig grün mit Haken, laufend mit Balken, gesperrt mit Schloss (ohne Knopf).
- Bauantrag (N73) statt sofort bauen: vorher und nachher als Bild mit Zahl, Kosten gegen den Kontostand als Balken, Bauzeit mit Monat, laufende Kosten, was während des Baus fehlt (Tribüne: 3.000 Plätze), Wirkung; Zuschuss der Stadt und Verzögerung in einem Satz. „Bauen lassen“ oder „Doch nicht“, danach ein Ergebnis mit Kran, Baubeginn und Fertigstellung. Jeder Bau geht über dieses Fenster, die alte Anlagen-Karte mit direkten Knöpfen ist weg.
- Abriss kennt das Modell nicht, der Punkt fehlt (wie im Konzept vorgesehen).

✅ **3.12., W5d11 Nachwuchs später (N69)** (vorläufig): Mit Lernstufen fehlt die Kachel Nachwuchs auf der Wand und in der Schnellwahl, bis ihr Bereich frei ist. Dann erscheint sie mit „Neu!“, bis du sie öffnest (`S.kwNeu`). Sobald es Quests gibt (W5d5), schaltet eine Quest sie frei. Ohne Lernstufen steht sie am Ende der Wand.

✅ **3.12., W5d2 Einstieg (N46 bis N50)** (vorläufig, Bildschirmfotos):
- N46: Vorname und Nachname in zwei leeren Feldern, das Beispiel steht nur als Platzhalter. Ohne Nachnamen bleibt „Weiter“ gesperrt, der Würfel schlägt einen Namen vor.
- N47: Alter (30 bis 60), Hautton, Haarfarbe (auch grau), Frisur (zehn) und Bart (fünf) einzeln mit Pfeilen, dazu „Zufall“. Gespeichert als festes Aussehen (`S.mgrAus`, `S.mgrAlter`), gilt im Büro und in der Zeitung; graue Haare nur, wenn du sie wählst.
- N48: Lage des Vereins in drei Varianten je Stufe, fest je Verein; statt der Regionalliga-Staffel Gründungsjahr und Mitglieder. In der 2. Liga heißt ein Ziel von Platz 3 bis 6 jetzt „oben mitspielen“, damit Lage und Erwartung zusammenpassen (Hertha).
- N49: Schwierigkeit als Bildkarten mit Bällen (Mitwachsend mit Kurve), Einstieg mit Leiter und offenem Schloss, je ein kurzer Satz; die Folgen stehen im Hinweis.
- N50: Der letzte Knopf heißt „Anpfiff!“, mit Pfeife.

✅ **3.12., W5d1 Teil 1, Startbildschirm (N44, N45 ohne Video, N50)** (vorläufig, Bildschirmfoto bei 1280×720): Das Stadion bei Nacht steht groß mit dem Logo darüber, leichter Nebel zieht durchs Flutlicht (aus bei „weniger Bewegung“). Darunter drei große Knöpfe: Weiterspielen (mit Spielstand), Neue Karriere, Spielstand laden (klappt Datei und Code auf). Der Text über die Datenquellen steht unter „Über das Spiel“ am Zahnrad. **Offen:** das Intro-Video. Es kommt, sobald die Szenen aus ComfyUI da sind (Prompts §4); dann läuft es einmal vor dem Startbildschirm, ist überspringbar und am Zahnrad abschaltbar.

✅ **3.12., W5d5 Teil 1, Hauptquest (N60)** (vorläufig, Bildschirmfoto): Der Lizenz-Chip und die Trainerkarte öffnen „Hauptquest: Weg zur C-Lizenz“. Die Aufgaben stehen als Bildkarten mit Symbol, Haken („geschafft“) und „Hingehen“, darüber „1 von 3 Schritten“. Die Pflichtspiele stehen als Balken, die Belohnung (was die Lizenz freischaltet) als gelbe Marken. Ist ein Schritt geschafft, gibt es eine kleine Feier („✓ Hauptquest: … geschafft (1 von 3)“). Die Tabelle aller Bereiche mit den Schaltern für den Trainerstab steht unter „Über das Spiel“ am Zahnrad (Knopf „Wer was macht“). **Offen für Teil 2 (Konzept des Planers):** Nebenquests, Gehalt, Privatkonto und Ausgaben; Belohnung „mehr Gehalt“ kommt mit dem Gehalt.

✅ **3.12. spät, W5d12 Teil 3, Fenster** (vorläufig): Neues Messwerkzeug `flutlicht-tools/fensterdichte.pl` zählt Sätze im Fenster nach dem Öffnen (Spielerkarten, Einstellungen, Spielstand, Hauptquest, Bauantrag, Angebot als Gespräch, jedes offene Ereignis). Vorher: Einstellungen 11, „Vor dem Saisonstart“ 10, fremde Spielerkarte 4. Jetzt höchstens 3: Datenquellen unter „Über das Spiel“ aufklappbar, Erklärsätze im ⓘ, in „Vor dem Saisonstart“ steht je Punkt der Stand, die Erklärung im ⓘ.

✅ **3.12. spät, W5d12 Teil 2** (vorläufig): Seit Prüfung HU faltet das Spiel nur echte Erklärungen (zwei Sätze oder ab 80 Zeichen); kurze Statuszeilen bleiben stehen. Damit sie nicht als Sätze zählen, stehen Leerstand und Status ohne Satzpunkt („Noch keine Tore“, „Noch kein Pflichtspiel“, „Forderung: etwa … pro Jahr“, „Keine Umschulung für Torhüter“); die Leihen-Regel steht im ⓘ. Neu gemessen mit `flutlicht-tools/textdichte.pl` bei 1280×720: alle Ansichten höchstens 3 Sätze (Büro, Fans, Pokal 3; Kader, Transfers, Training, Finanzen 2; die übrigen 0 bis 1), ausgenommen wie vorgesehen Spielplan (20) und Post (14).

✅ **3.12. abends, N78 Halbzeit als Szene** (Lauf 37, vorläufig): Die Kabine ist ein Bild: Spinde mit Trikots in der Vereinsfarbe, Taktiktafel mit Spielzug, Holzbank. Darauf steht der Co-Trainer mit Sprechblase (seine Einschätzung), deine Spieler sitzen mit Gesicht auf der Bank, ihr Gesicht folgt der Ansprache. Die Ansprachen bleiben Bildkarten darunter.

✅ **3.12. abends, N74 Stadion als Zeichnung** (Lauf 37, vorläufig): Das Stadion ist jetzt nach der Look-Studie (Bildschirm D) schräg von oben gezeichnet, mit Rängen voller Fans in der Vereinsfarbe (so dicht wie die Auslastung), Masten, Dach über der Gegengerade, Logen, Anzeigetafel, Fanshop und Imbiss; fehlende Teile stehen als „+ Tafel“, „+ Shop“, „+ Imbiss“ da. Ab 20.000 und 35.000 Plätzen kommen äußere Ränge dazu, die Sitzreihen wachsen mit den Plätzen. Bei einer Baustelle steht ein großer Kran mit Fortschritt im Bild. Die Teile öffnen den Bauantrag; vorher und nachher zeigen dieselbe Zeichnung.

✅ **3.12., W5d12 Teil 1, Text weg** (vorläufig):
- Erklärende Absätze (`p.dim` mit ganzen Sätzen) wandern beim Zeichnen in ein ⓘ an der Überschrift ihrer Karte, Spalte oder ihres Fensters (`erklaerungenFalten` nach `render`, `ov` und beim Erneuern eines Fensters). Ohne Überschrift steht das ⓘ an Ort und Stelle. Der Text erscheint als schwebendes Feld beim Überfahren und mit der Tastatur.
- Weitere Erklärungen wurden zu solchen Absätzen oder in den Hinweis verschoben (Vorlagen im Training, Vertrag, Jugendarbeit, Jugendkader, zweite Mannschaft, Pokal, Europapokal, Dauerkarten, Sommer).
- Messung wie `konzepte/_textdichte-messung.js`, hier mit Edge ohne Node (`flutlicht-tools/textdichte.pl`), Sätze je Ansicht bei 1280×720:

| Sätze | Ansichten |
|---|---|
| 20, 15 | Spielplan, Post (Spielzeilen und Nachrichten, ausgenommen) |
| 3 | Büro (davon „Aug.“), Fans (Forum) |
| 2 | Transfers, Finanzen, DFB-Pokal, Europapokal (gezählt werden auch „Max.“ und „ca.“) |
| 1 | Kader, Verträge, Training, Testspiele, Vorstand, Medien, Medizin |
| 0 | Kabine, Nachwuchs, Aufstellung, Taktik, Statistik, Stadion, Trainerstab, Sponsoren |

## 3. Pakete (Welle 5d)

| Paket | Inhalt | Wer | Priorität |
|---|---|---|---|
| W5d1 Start und Intro | N44, N45, N50; Startbildschirm neu, Video einbinden (überspringbar, abschaltbar) | popolupo; Video: Nutzer erzeugt, Claude schneidet | 1 |
| W5d2 Einstieg | N46 bis N49, N51 | popolupo | 1 |
| W5d3 Erster Tag und Tutorial | N53 bis N57, N59; Co-Trainer und Präsident mit Gesicht und Stimmung | popolupo | 1 |
| W5d4 Zielgespräch neu | N58 | popolupo | 1 |
| W5d5 Karriere als Quests, Gehalt, Privatleben | N60 bis N62; erst ein kurzes Konzept von Claude (Quests, Belohnungen, Gehalt, Privatkonto, Ausgaben), dann der Bau | Claude (Konzept), popolupo (Bau) | 1 (Quests, Knopf weg), Privatleben nach dem Konzept |
| W5d6 Bildschirme | N63 bis N66; Zeitung als Zeitung (N52) | popolupo | 1; Spielerporträts als Bild 2 |
| W5d7 Texte | N67; Liste von Claude, Übernahme durch popolupo | Claude, popolupo | 1 |
| W5d8 Stadionkosten | N68 | popolupo | 2 (Kalibrierung) |
| W5d9 Transfermarkt neu | N70 bis N72, §6.1 | popolupo | 1 |
| W5d10 Stadion neu mit Bauantrag | N73, N74, §6.2 | popolupo | 1 |
| W5d11 Nachwuchs später | N69 | popolupo | 1, klein |
| W5d12 Text weg auf allen Bildschirmen | N66, N74, N80, N81, Leitlinie 12; verbindlich für jede Ansicht und jedes Fenster, siehe unten | popolupo; Claude misst bei jedem Lauf | 1, vor jedem neuen Bildschirm |
| W5d13 Live-Spiel | N75 bis N80 | popolupo | 1 |
| W5d14 Gesichter als Bild | N82 bis N84, §7; ganze Gesichter aus ComfyUI, Trikotfarbe, Kragen und Wappen setzt das Spiel; Zuordnung per Skript aus den Aussehenswerten; Trainer- und Stab-Vorrat mit Frauen | popolupo (Skript und Spiel), Nutzer (ComfyUI), Claude (Test) | 1 |

**W5d12 im Einzelnen (verbindlich).** Der Nutzer hat es nach eigener Zählung zehnmal geschrieben. Darum gilt ab jetzt:
- Jede Ansicht und jedes Fenster wird vor dem Commit gegen Leitlinie 12 geprüft: höchstens zwei erklärende Sätze sichtbar, alles andere als Bild, Symbol, Zahl oder Hinweis beim Überfahren.
- Erklärungen, die heute als Absatz unter einer Karte stehen, kommen in den Hinweis (ⓘ) oder weg.
- Claude misst bei jedem Lauf die Sätze je Ansicht (Skript `konzepte/_textdichte-messung.js`, Hauptbereich bei 1280×720) und trägt sie im Testprotokoll ein. Nachrichten in der Post zählen nicht als Erklärung.
- Stand d755a57 (Sätze, wie gemessen; bei Post und Spielplan sind es Nachrichten und Spielzeilen):

| Sätze | Ansichten |
|---|---|
| 31 | Training, Testspiele |
| 26 | Post |
| 21 | Spielplan |
| 17 | Nachwuchs |
| 12 | Finanzen |
| 10 | Vorstand, DFB-Pokal, Europapokal |
| 9 | Kabine, Sponsoren |
| 8 | Statistik |
| 7 | Medien |
| 3 bis 5 | Transfers, Kader, Verträge, Stadion, Büro, Fans, Medizin |
| 0 bis 2 | Trainerstab, Aufstellung, Taktik, Tabelle |

  Ziel: höchstens 2 je Ansicht, ausgenommen Post und Spielplan.

Reihenfolge: W5d3 und W5d4 zuerst, weil der erste Tag den ersten Eindruck macht, dann W5d6 (Büro, Kader, Schließen), W5d2, W5d1, W5d5. W5d7 läuft nebenher. Die offenen Punkte aus Lauf 36 (T36.1 bis T36.4, T32.2) bitte mitnehmen, wo die Pakete die Stellen anfassen.

## 4. Intro-Video: Prompts für ComfyUI

Annahmen: ein Text-zu-Video-Modell in ComfyUI, zum Beispiel Wan 2.2. Die offiziellen Beispiele rechnen in Bildern, etwa 121 Bilder bei 24 Bildern je Sekunde, also rund 5 Sekunden je Durchgang. Darum ist jede Szene in drei Einstellungen zu je etwa 5 Sekunden geteilt. Wer 15 Sekunden am Stück erzeugen kann, nimmt die drei Prompts einer Szene als Ablauf in einem Prompt. Claude fügt die Teile mit ffmpeg zusammen (Überblendungen, Titel, Musik aus W5c9) und liefert ein WebM für die App.

Regeln für alle Prompts:
- Keine echten Wappen, Marken, Stadien oder Gesichter bekannter Personen.
- Keine Schrift im Bild. Modelle verunstalten Text, den Titel „Flutlicht Manager“ setzt Claude beim Schnitt.
- Gleicher Stil-Zusatz an jedem Prompt, damit die Teile zusammenpassen.

**Stil-Zusatz** (zwei Varianten, eine wählen):
- A, gezeichnet passend zu den Kachelbildern: `bright stylized 3D animation, painterly textures, warm floodlight orange and deep night blue, soft haze, friendly cartoon proportions, cinematic lighting`
- B, wie ein Film: `cinematic, 35mm film look, warm floodlight orange and cool night blue, light haze, shallow depth of field, anamorphic lens flares`

**Negativ-Prompt:** `text, letters, words, logo, watermark, brand names, club crest, real stadium, deformed hands, extra limbs, distorted faces, blurry, low quality, flicker`

**Szene 1 „Das Licht geht an“ (0 bis 15 s)**
1. `Night, an empty football stadium seen from high above, the camera slowly glides down toward the pitch. One by one the four floodlight masts switch on with a heavy click, beams of light cut through light fog.`
2. `Close-up of a large floodlight panel flickering on to full brightness, glowing bulbs, dust and fog particles drifting through the light beams, lens flare.`
3. `Low camera gliding over a freshly mown football pitch with light and dark green stripes, glowing under floodlights, the camera moves slowly toward the center circle, mist over the grass.`

**Szene 2 „Der Trainer kommt“ (15 bis 30 s)**
1. `A football coach in a dark coat seen from behind walks slowly through a concrete players' tunnel toward the bright light of the pitch, silhouette, echoing footsteps, the camera follows at shoulder height.`
2. `Dressing room before a match, plain jerseys without logos hanging on hooks, a tactics board with magnets, a hand draws a bold arrow on the board with a marker, warm light.`
3. `Fans in the stands at night raise scarves and wave large flags in green and white, confetti in the air, singing and clapping, the camera moves along the front row at pitch level.`

**Szene 3 „Anpfiff“ (30 bis 45 s)**
1. `Close-up of a referee's whistle at the lips, breath visible in the cold night air, he blows hard, background softly blurred stadium lights.`
2. `A football on the center spot, a boot kicks it off in slow motion, small pieces of grass fly up, floodlights in the background.`
3. `The camera rises from the pitch straight up into the night sky above the stadium, the floodlights form a glowing ring of light, the stadium becomes small, ending on dark sky.`

Zum Schluss setzt Claude auf den dunklen Himmel den Titel „Flutlicht Manager“ und den Leitspruch. Bitte die Szenen als MP4 oder WebM schicken (gleiche Auflösung, gleiche Bildrate). Länge des fertigen Intros: etwa 30 bis 45 Sekunden, mit Überspringen nach einer Sekunde.

## 5. Quellen der Recherche (2.12.2026)

- Olympiastadion und Hertha:
  - [Tagesspiegel 2016: Mitgliederversammlung, Mietvertrag](https://tagesspiegel.de/sport/mitgliederversammlung-bei-hertha-bsc-ein-kompromiss-viel-geld-und-eine-klare-wahl/13631898.html)
  - [kicker: Senat stundet Hertha die Miete](https://www.kicker.de/senat-stundet-hertha-die-miete-fuers-olympiastadion-957555/artikel)
  - [kicker: Hertha bleibt mindestens bis 2030 im Olympiastadion](https://www.kicker.de/hertha-bleibt-mindestens-bis-2030-im-olympiastadion-925681/artikel)
  - [Olympiastadion Berlin, Lagebericht 2025](https://olympiastadion.berlin/wp-content/uploads/2026/06/2025-lagebericht.pdf)
  - [Berliner Zeitung: Zuschauerschwund](https://www.berliner-zeitung.de/article/hertha-leidet-an-zuschauerschwund-und-heimschwaeche-10035702)
- Privatleben in Managerspielen:
  - [GameStar: Anstoss 3, Privat-Kontostand](https://www.gamestar.de/spieletipps/geld-cheat,6949.html)
  - [Anstoss-Jünger: „Mehr Privatleben“, warum eigentlich?](https://www.anstoss-juenger.de/index.php?topic=5081.0)
- Video in ComfyUI:
  - [ComfyUI: Wan 2.2](https://docs.comfy.org/tutorials/video/wan/wan2_2)
  - [RunComfy: Wan 2.2, Länge 121 Bilder bei 24 fps](https://www.runcomfy.com/comfyui-workflows/wan-2-2-comfyui-leading-ai-video-generation-2025?action=run-workflow)

## 6. Transfermarkt und Stadion neu (N70 bis N74)

Die Look-Studie zeigt beide Bildschirme: `konzepte/look-hell/bildschirme.html`, Bildschirme C und D. Wie bisher ist sie nur ein Muster für Aufteilung und Bildsprache, die Werte sind Beispiele.

### 6.1 Transfermarkt: ein Markt, keine Tabelle

Der Kader zeigt deine Spieler als Liste. Der Transfermarkt soll sich anders anfühlen, wie ein Scoutingbüro mit Spielerkarten auf dem Tisch.

- **Kopf:**
  - das Transferfenster als Uhr mit „noch 62 Tage“;
  - das Transferbudget als Geldbörse mit Balken;
  - die Kaderplätze als Trikots (31 von 36);
  - Knöpfe „Beobachtet“ (Zahl), „Berater“, „Suchauftrag“, „Meine Angebote“.
- **Filter oben als Knöpfe**, ohne Auswahllisten:
  - **Position** als kleines Spielfeld: Tor, Abwehr, Mittelfeld oder Sturm anklicken, noch einmal klicken hebt die Wahl auf.
  - **Preis** als vier Preisschilder: bis 1 Mio., bis 5 Mio., bis 20 Mio., egal.
  - **Alter:** jung (bis 21), beste Jahre (22 bis 29), erfahren (30+).
  - **Herkunft:** 1. Liga, 2. Liga, 3. Liga, Ausland, vereinslos.
  - Daneben das Suchfeld für Namen und Vereine.
  - Jede Wahl ist sofort sichtbar (gelb), ein Knopf „Alles zurücksetzen“.
- **Mitte:**
  - Spielerkarten in einem Raster (vier bis fünf je Reihe, das Raster scrollt für sich). Jede Karte zeigt Gesicht, Positionsmarke, Stärke als Sterne (bei fremden Spielern als Spanne „★★★☆ bis ★★★★“), Alter, Wappen des Vereins und ein Preisschild.
  - Stärken als kleine Symbole, zum Beispiel Kopfball, Tempo, Technik. Höchstens zwei.
  - Sortieren über drei Knöpfe: Stärke, Preis, Alter.
- **Rechts:**
  - die Akte des gewählten Spielers: eine Mappe mit angeheftetem Foto, Notizen des Scouts in Handschrift (zwei Sätze), Preis, Vertrag, Interesse („Würde wechseln“ als Gesicht).
  - Darunter groß „Angebot machen“ und „Beobachten“.
  - Die volle Spielerkarte (Leistung, Werte) geht nur auf Wunsch als Fenster auf.
- **Angebot machen** ist ein Gespräch wie das Zielgespräch (N58):
  - Der andere Verein nennt eine Forderung, du bietest mit Schiebern für Ablöse und Raten.
  - Sein Gesicht zeigt, ob er mitgeht.
  - Am Ende kommt ein Ergebnisfenster (Leitlinie 10).
- **Liste als Schalter:** Wer lieber eine Tabelle sieht, schaltet oben „Karten | Liste“ um. Voreinstellung: Karten.

### 6.2 Stadion: ein Bild zum Ausbauen

- **Oben links:** das eigene Stadion als großes Bild (gezeichnet, schräg von oben). Es wächst mit jedem Ausbau: Tribünen, Dach, Logen, Anzeigetafel, Fanshop, Imbiss.
  - Teile im Bild lassen sich anklicken und zeigen, was dort geht.
  - Eine laufende Baustelle sieht man im Bild: Kran, Bauzaun, Fortschritt in Prozent.
- **Kennzahlen als Symbole:**
  - Plätze;
  - Zuschauerschnitt als Reihe von Figuren, die sich füllen (Auslastung);
  - Einnahmen je Heimspiel;
  - Stimmung der Fans.
- **Rechts der Bauplan:** jedes Bauprojekt als Bildkarte.
  - Inhalt der Karte: Bild, Name, Preis als Münzen, Bauzeit als Kalender, Wirkung als ein oder zwei Symbole.
  - Gesperrtes zeigt das Schloss mit der Lizenz.
  - Fertiges ist grün mit Haken, Laufendes zeigt den Fortschritt.
- **Unten:** das Vereinsgelände (Trainingsplatz, Nachwuchszentrum, Reha) als zweite Ansicht hinter einem Reiter „Gelände“, ebenfalls als Bild mit Gebäuden.
- **Bauantrag (N73):** Ein Klick auf ein Projekt baut nicht, sondern öffnet ein Fenster.
  - **Vorher und nachher** als zwei kleine Bilder.
  - **Kosten** im Vergleich zum Kontostand als Balken, mit Satz, ob die Stadt etwas zuschießt.
  - **Bauzeit:** Genehmigung 2 bis 8 Wochen, Bau x Wochen, „fertig etwa im Oktober“. Ein Hinweis, dass etwa ein Drittel später fertig wird.
  - **Was während des Baus fehlt**, zum Beispiel „Die Nordtribüne ist sechs Wochen gesperrt: 3.000 Plätze weniger“. Ob das Modell das heute kennt, prüft popolupo. Sonst bleibt der Punkt weg.
  - **Abriss**, wenn etwas weichen muss, mit Bild und Zahl. Beispiel: „Für die Logen werden 400 Stehplätze abgerissen.“
  - **Laufende Kosten:** Instandhaltung im Jahr, mehr Betriebskosten je Platz.
  - **Knöpfe:** „Bauen lassen“ und „Doch nicht“.
  - Danach kommt ein Ergebnis: Das Bild zeigt den Kran, eine Meldung nennt den Termin (Leitlinie 10).
- **Kein Bau ohne Rückfrage**, auch nicht über andere Wege, zum Beispiel aus einer Meldung oder Karte.

## 7. Gesichter aus ComfyUI (W5d14, N82 bis N84)

Stand 3.12.2026, Claude. Bau: popolupo. Bilder: der Nutzer mit ComfyUI. Test: Claude.

### 7.1 Rückmeldung

- **N82:** Die gezeichneten Gesichter sehen seltsam aus. Graue Haare und Geheimratsecken liegen wie eine Haube auf dem Kopf, der Stoppelbart ist eine einfarbige Fläche.
- **N83, zum Test mit 12 Bildern aus ComfyUI** (`konzepte/comfy/gesichter.jsonl`, Z-Image Turbo, 512×512):
  - Der Stil passt.
  - Bild 6 (rote Haare mit Dutt) wirkt wie eine Frau. Gemeint war ein Mann.
  - Trikots in anderen Farben sollen gehen.
  - Spieler dürfen nicht zu alt aussehen. Bild 2 (graue Haare, grauer Vollbart) ist als Spieler zu alt, als Trainer passt es.
  - Bei Trainern gern mehr Frauen.
- **N84:** Frage des Nutzers, ob ComfyUI nur Teile macht (Haare, Augen) und das Spiel den Kopf mit Trikotfarbe und Wappen zusammensetzt. Und: Zuordnung per Skript aus der Tabelle, „wenn 1 0 3 4 5, dann dieses Gesicht“.

### 7.2 Entscheidung

- **Das Gesicht kommt ganz aus ComfyUI, nicht in Teilen.** Einzeln erzeugte Haare, Augen und Bärte passen nicht zusammen (Lage, Strichstärke, Perspektive). Genau das ist der heutige Baukasten in `js/gesichter.js`, und daher kommt die Haube.
- **Das Spiel setzt zusammen, was zum Verein gehört:**
  - Trikotfarbe: Das Trikot ist im Bild magenta, das Spiel färbt es in die Vereinsfarbe um und behält die Schatten.
  - Kragen in der zweiten Farbe (weiß bei dunkler, dunkel bei heller Vereinsfarbe).
  - Wappen auf der Brust: echtes Wappen (`bilder/wappen/de`) oder das erzeugte.
  - Hintergrund: freigestellt, das Spiel legt seinen eigenen dahinter.
- **Gemessen an den 12 Testbildern:** Das Trikot liegt in allen zwölf im Farbton 296° bis 352°, hell (Helligkeit 0,84 bis 0,94). Haut und rote Haare liegen deutlich daneben. Das Umfärben über den Farbton geht also. Am sichersten ist es, nur Flächen zu nehmen, die am unteren Bildrand hängen.

### 7.3 Zuordnung per Skript (N84)

- **Die Tabelle gibt es schon:** `daten/spieler-tm.js` hat für alle 1008 echten Spieler 13 Aussehenswerte (Haut, Haarfarbe, Länge, Struktur, Extra, Bart …). Erfundene Spieler würfelt das Spiel nach `daten/aussehen.js`.
- **Schlüssel je Gesicht:** Haut (5 Stufen) | Haarfarbe | Frisur | Bart (kein, Stoppeln, Schnauzer oder Ziegenbart, Vollbart).
  - Eine Probe von Claude mit dieser Einteilung ergab 139 verschiedene Schlüssel für die 1008 Spieler.
  - Der häufigste Schlüssel (helle Haut, dunkelbraun, kurz, kein Bart) trifft 114 Spieler. Darum gibt es je Schlüssel mehrere Fassungen (andere Seeds), je mehr Spieler, desto mehr, zum Beispiel eine je 15 Spieler, höchstens 8.
  - Im selben Kader bekommt kein Gesicht zwei Spieler, solange es Fassungen gibt.
- **Eine Funktion für beides:** `gesichtMerkmale(p)` in `js/gesichter.js` liefert den Schlüssel, für echte Spieler aus `p.aus`, für erfundene aus dem Würfel. Das Bauskript und das Spiel nutzen dieselbe Funktion, damit sie nie auseinanderlaufen.
- **Rückfall, wenn ein Schlüssel fehlt:** erst den Bart weglassen, dann die Frisur vergröbern, dann die Haarfarbe. Ohne Bild bleibt das gezeichnete Gesicht.
- Weiter kein Porträt echter Personen: Die Merkmale sind dieselben groben Stufen wie heute.

### 7.4 Bilder

- **Spieler:** Männer, Alter im Prompt „about 22 years old, youthful face“. Grau nur ab 33 Jahren und dann ebenfalls jugendlich. Dutt und lange Haare mit „masculine face“, damit sie nicht wie Frauen wirken (N83).
- **Trainer und Stab (neu):** ein eigener Vorrat für das eigene Gesicht beim Einstieg, die Trainer der anderen Vereine und den Stab (Co-Trainer, Präsident, Jugendtrainer).
  - Frauen und Männer je zur Hälfte (N83: „gern mehr Frauen“).
  - Alter 35, 45, 55 und 65, mit grauen Haaren und Glatze.
  - Kleidung: Trainingsjacke in Magenta (wird Vereinsfarbe) oder dunkler Anzug.
- **Das Bauskript** (`konzepte/comfy/gesichter_bauen.py`, von Claude fertig am 3.12., 350 Bilder: 190 Spieler, 160 Trainer und Stab) liest die Daten und schreibt:
  - `konzepte/comfy/gesichter.jsonl` für den Stapel. Sie ersetzt die heutige Datei mit 420 Gesichtern nach Raster.
  - die Liste der vorhandenen Schlüssel und Fassungen für das Spiel (`daten/gesichter.js`).
- **Danach:** Der Nutzer startet einen Befehl (`python comfy_stapel.py bild gesichter.jsonl`), das Skript holt die Bilder nach `export`. Ein zweites kleines Skript macht daraus WebP, 256×256, unter 20 KB je Bild, nach `bilder/gesichter/`. Pillow ist bei ComfyUI dabei, Python von dort reicht.

### 7.5 Im Spiel

- Umfärben und Wappen einmal je Spieler und Verein auf einem Canvas, dann zwischenspeichern. Wechselt der Spieler den Verein, neu färben.
- Wo heute `gesicht(p)` steht, kommt das Bild. Fehlt es, bleibt das SVG.
- Kein Einfluss auf den Zufall des Spiels (der Test `seed` bleibt grün).

### 7.6 Tests (Claude)

- Jeder Spieler aller Kader bekommt ein Bild oder den Rückfall, und kein Kader hat ein Gesicht doppelt, solange Fassungen da sind.
- Trikot in fünf Vereinsfarben (hell, dunkel, gelb, weiß, schwarz) ohne magentafarbene Ränder.
- Spielerkarte, Kader, Aufstellung und Einstieg mit Bildschirmfoto, dazu die Ladezeit.

### 7.7 Stand des Baus (3.12.2026, popolupo, vorläufig)

- **Im Spiel gebaut** (`js/gesichter.js`), mit den Namen aus `gesichter_bauen.py`:
  - `gesichtMerkmale` liefert den Schlüssel `h_f_Frisur_b`. Bei echten Spielern (13 Werte) rechnet es genau wie `schluessel()` im Python-Skript, bei erfundenen aus den Würfeln des gezeichneten Gesichts (`gesichtZuege`, eine Stelle für beides).
  - Rückfall wie §7.3: ohne Bart, dann Frisur gröber (zum Beispiel locken → lockenkurz → kurz), dann Grau → hellbraun. Am Ende steht immer „kurz, ohne Bart“ oder die Glatze aus dem Grundraster. Die Haut bleibt.
  - Fassung fest über den Namen; im selben Kader weicht ein Spieler auf die nächste freie Fassung aus.
  - Trainer und Stab: gleiches Geschlecht, dann Haut, Alter und Kleidung (Präsident im Anzug). Die Bilder aus dem Nachtrag passen zur Herkunft: Ostasien nur für Ostasien, Nahost für Nahost, „schwarz“ für dunkle Haut.
  - Das Bild ist ein SVG aus vier Feldern: Vereinsfarbe unter die Trikot-Maske, Kragen in der zweiten Farbe, Schatten, Gesicht, Wappen auf die Brust. Schalter `REGELN.darstellung.gesichtBilder`.
- **Aufbereiten:** `konzepte/comfy/gesichter_webp.py` (popolupo, nicht gelaufen) macht aus `export/` die WebP-Streifen und schreibt `daten/gesichter.js` aus den Bildern, die es wirklich gibt.
- **Abweichung von §7.4 und §7.5 (vorläufig):**
  - Die Liste fürs Spiel schreibt `gesichter_webp.py`, nicht das Bauskript. So zeigt das Spiel nie ein fehlendes Bild.
  - Umfärben ohne Canvas über SVG-Masken. Grund: Canvas kann Bilder aus `file://` je nach Electron-Einstellung nicht auslesen. Masken gehen immer und brauchen keinen Zwischenspeicher.
  - Mein eigenes Bauskript (`gesichter_bauen.js`) ist zurückgenommen, es gilt das Python-Skript des Planers.
- **Geprüft im Browser** (`flutlicht-tools/jslauf.pl`, Seed 4711, mit den ids aus beiden jsonl-Dateien):
  - 1532 Spieler, alle mit Bild; alle 1008 echten Spieler treffen genau ihren Schlüssel.
  - Kein Gesicht doppelt im Kader, solange Fassungen frei sind.
  - Trainerwahl: Mann 44 → `tr_m_h3_a45_jacke`, Präsident → `…_anzug`, Japan → `tr_m_ostasien_a45_jacke`, Senegal (Frau) → `tr_w_schwarz_a45_jacke`.
  - Bildschirmfoto mit Testbild in fünf Vereinsfarben, in Kader und Spielerkarte.
- **Noch offen:**
  - Erledigt nach Prüfung IC: Frauen im Stab (30 %, eigene Vornamen, „Co-Trainerin“), Wahl „Mann oder Frau“ beim Einstieg, Trainerbilder nach Haaren und Bart, Stimmung als kleines Gesicht. Präsidentinnen fehlen noch (alle Texte sagen „der Präsident“).
  - Tests: `tests/gesichter-bild.js` (Node, nicht gelaufen).

## 8. Szenen und Überblendungen (W5d15, N85)

Stand 3.12.2026, Claude. Wunsch des Nutzers: „Mach das Spiel interaktiv, aber immer mal mit Szene oder Überblendung.“ Genannt: Stadion, Fans, Medien (Nachrichtensprecher bei Ereigniskarten), Vorstand feuert oder stellt ein, Spielende gewonnen, Meisterschale, Halbzeit als Schwenk durch die Kabine.

- **Bilder:** `konzepte/comfy/szenen.jsonl`, 31 Szenen, erzeugt von `szenen_bauen.py`. Stil wie Kacheln und Gesichter. Unsere Mannschaft, Schals und Fahnen sind magenta, das Spiel färbt sie in die Vereinsfarbe wie bei den Gesichtern (§7.2). Der eigene Trainer ist nie von vorn zu sehen, das Spiel legt sein Gesicht als Karte darüber.
- **Videos (später):** `szenen_video.jsonl`, 9 kurze Clips aus diesen Bildern, sobald der Video-Workflow 15 Sekunden kann.
- **Wann welche Szene** (popolupo, höchstens eine Szene je Klick, immer überspringbar mit Klick oder Leertaste):

| Anlass | Szene | Bewegung im Spiel |
|---|---|---|
| Heimspieltag, Spielstart | `szene_mannschaftsbus`, `szene_stadion_tag` oder `_nacht` (Anstoßzeit) | Überblendung, langsamer Zoom |
| Halbzeit | `szene_kabine_panorama` (1920×640) | Schwenk von links nach rechts, dann die Bildkarten zur Ansprache |
| Abpfiff | `szene_sieg_jubel`, `szene_unentschieden`, `szene_niederlage` | Überblendung, 3 Sekunden, dann das Ergebnis |
| Tor im Live-Spiel | `szene_tor` | kurz einblenden, eine Sekunde |
| Meister, Pokal, Aufstieg, Abstieg | `szene_meisterschale`, `szene_pokal`, `szene_aufstieg`, `szene_abstieg` | groß, Konfetti vom Spiel darüber |
| Ereigniskarte, Meldung mit Gewicht | `szene_news_studio_m` oder `_w`, auf dem leeren Bildschirm das Bild der Karte | Sprecher links, Karte rechts |
| Pressekonferenz | `szene_presse_pk`, Trainergesicht am Pult | Überblendung |
| Vorstand: Sitzung, neuer Vertrag, Entlassung | `szene_vorstand_sitzung`, `_vertrag`, `_entlassung`, danach `szene_abschied_karton` | langsamer Zoom |
| Fans: Stimmung gut, schlecht, Choreo, Auswärtsfahrt | `szene_fans_jubel`, `_pfiffe`, `_choreo`, `_auswaerts` | im Fan-Bildschirm als Kopfbild nach Stimmung |
| Neuzugang, Training, Winter- und Sommerpause | `szene_neuzugang`, `szene_training`, `szene_stadion_winter`, `szene_sommerpause` | Kopfbild oder kurze Überblendung |

- Jede Szene höchstens einmal je Woche als Vollbild, sonst nur als Kopfbild. Schalter in den Einstellungen: „Szenen zeigen“.
- **Nachtrag Gesichter (N86):** Trainer mit dunkler Haut kamen mittelbraun und mit glatten Haaren heraus, Spieler mit Haut 5 ebenso zu hell. `gesichter_nachtrag.jsonl` ergänzt Trainer und Stab um schwarze, ostasiatische, südasiatische und nahöstliche Frauen und Männer (Zöpfe, Locs, Afro, Cornrows, Kopftuch) und rechnet die Spieler mit Haut 5 unter denselben ids neu. Einige Jacken kamen rot statt magenta: Im Nachtrag steht „vivid magenta pink“. Bei Spielern fehlt ein Merkmal für ostasiatische Gesichtszüge; dafür bräuchte die Aussehenstabelle einen Wert (offen).

### 8.1 Stand des Baus (3.12.2026, popolupo, vorläufig)

- **Gebaut** (`js/szenen.js`, `daten/szenen.js`, `konzepte/comfy/szenen_webp.py`):
  - Szene als Vollbild über allem mit Überblendung und langsamem Zoom, „Weiter ▸“, Klick, Leertaste, Esc oder Enter beenden sie, nach 3,2 Sekunden geht sie von selbst.
  - Jede Szene höchstens einmal je Woche als Vollbild (`S.szW`), Titel, Entlassung und neuer Job immer.
  - Schalter „Szenen“ in den Einstellungen (Darstellung, je Gerät).
  - Fassung je Tag fest über `hash32`, kein Spielzufall. Ohne Bilder passiert nichts.
  - Umfärben wie bei den Gesichtern: Streifen aus drei Feldern (Bild mit Löchern, Schatten, Maske), Vereinsfarbe unter der Maske.
- **Eingebaut an diesen Stellen:**
  - Abpfiff in der Konferenz und im Live-Spiel (nicht bei Testspielen): Sieg, Unentschieden oder Niederlage.
  - Saisonende: Meisterschale, Pokal, Aufstieg oder Abstieg, einmal je Saisonbilanz.
  - Entlassung (`szene_vorstand_entlassung`), Rücktritt (`szene_abschied_karton`), neuer Job (`szene_vorstand_vertrag`).
  - Halbzeit: das Kabinenpanorama als Bild mit Schwenk statt der Zeichnung, die Bildkarten zur Ansprache bleiben darunter.
  - Fan-Seite: Kopfbild nach Stimmung (ab 60 Jubel, bis 35 Pfiffe, sonst Choreo).
- **Geprüft** mit selbst gebauten Testbildern: Vollbild über der Fan-Seite in Dortmund-Gelb, Kopfbild der Fan-Seite.
- **Teil 2 (3.12., popolupo):** Tor im Live-Spiel (1,1 Sekunden, nur eigene Tore), Anpfiff eines Heimspiels im Live-Spiel (Stadion bei Tag oder Nacht nach der Anstoßzeit, sonst der Bus), Neuzugang mit Namen, Pressekonferenz mit Saal als Kopfbild und deinem Gesicht am Pult.
- **Teil 3 (3.12. abends):** Ereigniskarte im Fenster mit dem Nachrichtenstudio als Kopfbild (Sprecherin oder Sprecher fest je Tag), Bild und Titel der Karte auf dem Bildschirm rechts; Winterpause (`szene_stadion_winter`, wenn der Tag über den Beginn springt) und Sommerpause (`szene_sommerpause` beim Knopf) als Vollbild.
- **Noch offen:**
  - ~~Training als Kopfbild~~: Die Trainingsseite ist voll, darum kommt `szene_training` als kurze Überblendung zum Trainingsauftakt (siehe 8.3).
  - Videos (`szenen_video.jsonl`), wenn sie da sind.

### 8.2 Die Bilder des Nutzers sind im Spiel (3.12.2026 abends, popolupo)

- **Da:** 430 Gesichter und 31 Szenen (Commit 6ecd7d0) als einfache WebP-Bilder, wie sie aus ComfyUI kommen.
- **Ohne Zwischenschritt:** Das Spiel nimmt diese Bilder direkt. Ein SVG-Filter färbt Magenta in die Vereinsfarbe und behält die Helligkeit als Schatten. Python ist dafür nicht nötig.
  - Die Streifen aus `gesichter_webp.py` und `szenen_webp.py` (freigestellt, mit Kragen) gehen weiter und haben Vorrang, wenn es sie gibt.
- **Die Listen** `daten/gesichter.js` und `daten/szenen.js` schreibt `flutlicht-tools/bilderliste.pl` aus den Ordnern: 152 Schlüssel, 190 Spielerbilder, 240 Trainerbilder, 31 Szenen. Neue Bilder: in den Ordner legen, Skript laufen lassen.
- **Geprüft:** Kader von Dortmund (gelbe Trikots mit Wappen, jeder Spieler mit eigenem Gesicht), Sieg-Szene in Freiburg-Rot.
- **Gesehen:** Der Hintergrund der Gesichter bleibt hellblau (nicht freigestellt), das passt zur Karte. Runde 1 der Szenen färbt auch die versehentlich magentafarbenen Dinge (Vorstand, Presse) in die Vereinsfarbe, das ersetzt Runde 2.

### 8.3 Szenen Runde 2 mit Wetter (3.12.2026 abends, popolupo)

- **Da:** 475 Fassungen (Commit d5a16e4), zusammen 506 Szenenbilder. Endung `_{Wetter}{Winkel}`:
  - Draußen (Sieg, Niederlage, Unentschieden, Tor, Fans, Training, Aufstieg, Bus, Reporter): Wetter 1 Sonne, 2 Flutlicht, 3 Regen, 4 Schnee, 5 Dämmerung, je fünf Blickwinkel.
  - Drinnen: 1 und 2 sind nur zwei Fassungen je Blickwinkel.
- **Runde 1 fällt weg**, sobald es Runde 2 gibt. Dort trugen Vorstand, Presse, Kiosk und Abschied fälschlich magenta.
- **Wetter des Tages** (`szeneWetter`, fest je Tag, kein Spielzufall), damit Anpfiff, Tor und Abpfiff zusammenpassen:
  - Flutlicht bei Anstoß ab 18 Uhr, von April bis September erst ab 20 Uhr (davor Abendsonne). Pokal, Relegation und Supercup ohne Uhrzeit gelten als Abendspiel.
  - Schnee nur von November bis Februar (30 % der Tage), Regen im Winterhalbjahr 25 %, sonst 12 %.
  - Dämmerung am späten Nachmittag im Winterhalbjahr.
  - Werte in `REGELN.darstellung.szenen.wetter`.
- **Anpfiff zu Hause:** bei Flutlicht das Stadion bei Nacht, bei Schnee das Stadion im Winter, sonst bei Tag.
- **Trainingsauftakt:** `szene_training` als kurze Überblendung, einmal je Saison.
- **Geprüft** im Browser über eine ganze Saison: 217 Tage Sonne, 18 Flutlicht, 58 Regen, 40 Schnee, 4 Dämmerung. Abendspiele im Winter mit Flutlicht. Sieg-Szene in Dortmund-Gelb.
- **Gesehen:** Manche Fassungen zeigen das Wetter nicht. Beispiel: `szene_sieg_jubel_44` soll Schnee zeigen, ist aber sonnig. ComfyUI hat den Wetterteil des Prompts überhört. Bei einer Runde 3 hilft das Wetter vorn im Prompt oder ein höheres Gewicht, etwa `(light snow falling:1.3)`.

### 8.4 Intro-Video und Clips (3.12.2026 abends, popolupo)

- **Da** (Commit 7badb4c):
  - `bilder/videos/intro.webm`, 46 s: Flutlicht, Tunnel, Schiri, Titel.
  - 11 Clips zu je 5 s. Die Szenen-Clips haben Trikots in Magenta, die Intro-Clips nicht.
- **Intro** (N45, W5d1), `introZeigen` in `js/szenen.js`:
  - Läuft einmal je Programmstart vor dem Startbildschirm.
  - Ton nach den Klang-Einstellungen, sonst stumm.
  - Überspringen nach einer Sekunde mit Klick, Leertaste, Esc, Enter oder dem Knopf. Danach liegt der Fokus auf dem ersten Startknopf.
  - Am Zahnrad: „Intro beim Start“ oder „Kein Intro“, dazu der Knopf „Intro ansehen“.
  - Kein Intro bei „weniger Bewegung“, unter Testautomatik oder ohne Datei. Lädt das Video nicht, geht es sofort weiter.
- **Clips statt Standbild** (`REGELN.darstellung.szenen.videos`):
  - Sieg: nur bei Sonne, an 60 % der Tage.
  - Anpfiff bei Nacht: an 60 % der Tage.
  - Meisterschale: immer.
  - Die Vereinsfarbe kommt über denselben SVG-Filter wie bei den Bildern, hier als CSS-Filter auf dem Video.
  - Die Szene endet mit dem Clip. Lädt er nicht, kommt das Standbild.
  - Stumm, nicht beim Tor (die Szene dauert nur 1,1 s) und nicht bei „weniger Bewegung“.
- **Nicht genommen:**
  - Studio: Publikum in Magenta, auf dem Bildschirm der Sprecherin Fantasieschrift.
  - Kabine: 16:9 statt Panorama, und die Halbzeit zeichnet ständig neu.
  - Fans: nur als Kopfbild, das bei jedem Zeichnen neu starten würde.
  - Der Clip zum Entlassungsgespräch fehlt noch (LIESMICH).
- **Geprüft** im Browser:
  - Intro: läuft, ein Klick in der ersten Sekunde bleibt ohne Wirkung, Esc danach überspringt.
  - Sieg-Clip: läuft 5,2 s und schließt dann.
  - Standbild aus dem Clip mit Filter in Dortmund-Gelb.
  - Zeile am Zahnrad.
- **Offen:** Startbildschirm als Schleife aus dem Video. Der Startbildschirm bleibt vorerst die Zeichnung mit Nebel.
