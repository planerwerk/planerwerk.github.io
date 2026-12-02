# K35c Spielgefühl und Übersicht (Welle 5c)

Stand 30. November 2026 (Claude, vorläufig). Grundlage ist der erste eigene Test des Nutzers mit der Alpha 0.2.0 (3754835): Startbildschirm, Büro, Kader, ein Spielerprofil. Gebaut wird von popolupo, getestet von Claude. Die Spielmechanik bleibt unverändert, es geht um Einstieg, Übersicht, Bilder, Schrift und Daten.

Das Urteil des Nutzers: „Bisher hab ich nur Startseite und Kader und einen Spieler angeschaut und noch SEHR viel Arbeit gesehen.“ Und: „Die Änderungen an Übersichtlichkeit, Farbe, Schrift (weniger Text!) treffen ganz sicher auch auf die anderen Kacheln zu. Das muss erstmal alles angepasst werden und zu einem stimmigen Gesamtkonzept.“

## 1. Rückmeldung des Nutzers (Test 1, 30.11.)

Nummeriert, damit Commits und Prüfungen darauf verweisen können (N1 bis N26).

**Start und Einstieg**
- N1: Musik fehlt auf dem Startbildschirm.
- N2: Kein Tutorial beim ersten Start.
- N3: Kein Formular. Stattdessen durchführen: Wie heißt du? Welcher Verein? Wie siehst du aus? Für die Alpha reichen zufällige Gesichter, mit Vor und Zurück, bis eines passt.
- N4: Vor dem Start eine kurze Geschichte als Schlagzeile, wie man zum Verein gekommen ist. Je nach Lage ein realistisches Saisonziel, zum Beispiel Wolfsburg als Absteiger: zurück in die Bundesliga. Sonst etwa Meisterschaft, gesichertes Mittelfeld oder Klassenerhalt.
- N5: Beim allerersten Start warten 9 Nachrichten. „Wer tut das?“
- N6: Der Vorstand hat dich gerade geholt und ist nur zu 60 % zufrieden. „Dann hat er eine schlechte Wahl getroffen.“

**Büro und Kachelwand**
- N7: Die grauen, gesperrten Kacheln sind zu dominant. Sie sollen blasser sein und keine Animation beim Überfahren mit der Maus haben, „die Kachel ist tot“.
- N8: Die Legende (welche Farbe für welches Thema) weglassen.
- N9: Hat man in den nächsten 7 Tagen kein Spiel, steht für die Woche „kein Gegner“. Dazu, etwas dünner, ein Kalender für die nächsten Wochen. So sieht man gleich, dass 2 bis 3 Wochen kein Spiel kommt und wann das erste ist.
- N10: Der Kontostand gehört nach oben.
- N11: Zu viele Felder, alle in fast derselben Farbe, unübersichtlich. „Transferfenster offen“ braucht kein eigenes Feld, das muss anders dargestellt werden.
- N12: Das Zielgespräch mit dem Vorstand ist ein Ereignis. Es soll auch als Ereignis auftauchen und nicht einfach unten angehängt sein.

**Lizenz**
- N13: Die Lizenz ist gut, aber farblich nicht abgestimmt. Für einen neuen Spieler ist der Weg nicht klar, die Aufgaben („Questziele“) müssen klarer werden. Dass „Teamleiter“ eine Rolle ist, die ausgebaut werden kann, ist unklar.

**Kader und Spielerprofil**
- N14: Das Spielerprofil ist unübersichtlich: Schrift zu klein, Balken im Verhältnis zu groß, zu weit auseinander, alle in derselben Farbe.
- N15: Gelbe Karten sind extra aufgeführt, rote nicht. Warum zwei Arten von Gelben Karten? Heute steht dort „Gelbe Karten: Liga · Pokal · …“ als Zähler für Sperren.
- N16: Im Kopf ist der Text so groß, dass er unnötig umbricht.
- N17: „Ligatore“ als Piktogramm. Warum gibt es Ligatore, aber keine Pokaltore und keine internationalen Tore? Leistungsdaten gehören je Wettbewerb in eine Tabelle, wie auf bekannten Profilseiten im Netz. Als Beispiel hat der Nutzer eine Profilseite von Mattias Svanberg geschickt: Kopf mit Bild, Verein, Vertrag und Marktwert, darunter Leistungsdaten je Wettbewerb mit Piktogrammen, Spielerdaten, Position auf einem kleinen Spielfeld, Transferhistorie.
- N18: Die Untertitel bei Form usw. müssen weg. Eventuell als Hinweis beim Überfahren mit der Maus, dann aber schön geschrieben und nicht wie eine Anmerkung.
- N19: Die Felder (Profil, Stimmung …) müssen sich voneinander abheben, mehr mit Bildern arbeiten.
- N20: „Erwartet 15 %“ geht gar nicht, und es ist nicht klar, was es bedeuten soll. Heute: „Einsatzzeit 12 % (erwartet 15 %)“ in `js/ansichten.js`.
- N21: Bedienbare und nicht bedienbare Auswahllisten stehen nebeneinander, für einen neuen Spieler „absolut unübersichtlich“. Dazu drei Fragen: Warum hat ein absoluter Anfänger darauf Zugriff? Warum steht das unter Kader und nicht beim Co-Trainer oder einem Personalgespräch? Warum soll man das „dauerhaft einstellen“? Wenn ein Spieler reden will, überlegt man sich vorher, was man sagt, oder spricht ihn selbst an.

**Daten**
- N22: Gesichter: Yannick Gerhardt ist im Spiel schwarz. „Nicht schlimm, aber schlicht falsch.“ Vorher prüfen.
- N23: Mattias Svanberg kam vor drei, vier Jahren und ist mit abgestiegen, sein Gehalt ist sicher zu niedrig. Prüfen, ob offene Daten die Spieler realistischer machen können.
- N24: Der Marktwert ist offenbar auch falsch. Auf der Beispielseite steht bei Svanberg 5,00 Mio. €.
- N25: Die Wappen sind falsch: „Bitte einfach die richtigen bei Wikipedia ziehen.“ Siehe §5, das braucht eine Entscheidung.

**Neu**
- N26: Eine allgemeine Spielersuche.

## 2. Leitlinien für das Gesamtkonzept

Sie gelten für jede Ansicht, nicht nur für Büro und Kader.

1. **Weniger Text, mehr Bild.** Jede Zahl und jeder Satz muss sich seinen Platz verdienen. Erklärungen stehen nicht als Untertitel unter dem Wert, sondern im Hinweis beim Überfahren mit der Maus (am Handy beim Antippen), als ganzer, freundlicher Satz. Wo ein Piktogramm reicht (Tore, Karten, Spiele, Minuten, Vertrag, Verletzung), steht ein Piktogramm.
2. **Farbe hat Bedeutung.** Grün für gut, Gelb für Achtung, Rot für schlecht, dazu je Bereich eine Grundfarbe (wie die Kachelgruppen). Benachbarte Felder unterscheiden sich in Farbe, Form oder Bild. Keine Wand aus gleich aussehenden Kästen.
3. **Schrift groß genug, keine Umbrüche im Kopf.** Fließtext mindestens 15 px, Zahlen groß. Köpfe und Überschriften so kurz, dass sie in eine Zeile passen.
4. **Nur zeigen, was man jetzt bedienen kann.** Was die Lernstufe noch nicht erlaubt, erscheint nicht als graues Bedienelement. Gesperrte Kacheln bleiben als Ausblick sichtbar, aber blass, ohne Bewegung beim Überfahren, und ein Klick zeigt nur kurz, mit welcher Lizenz sie kommen.
5. **Ereignisse sind Ereignisse.** Was eine Entscheidung braucht (Zielgespräch, Pressekonferenz, Angebot, Gesprächswunsch, Vertragsfrage), erscheint in dem Moment als eigenes Fenster mit Bild, wie die Ereigniskarten. Danach liegt es im Posteingang, bis es erledigt ist. Unter der Kachelwand steht nichts angehängt.
6. **Vom Überblick ins Detail.** Kachel → Seite → Karte, jede Stufe zeigt mehr. Wichtiges wird nicht hinter zusätzlichen Klicks versteckt, nur Nebensächliches. (Recherche §6: So arbeitet auch FM26 mit Kacheln, die sich zu Karten öffnen.)
7. **Ein Spiel, kein Formular.** Einstieg, Gespräche und Entscheidungen sind kleine Szenen mit Bild und wenigen Knöpfen, keine Eingabemasken.

## 3. Arbeitspakete für popolupo

Priorität 1 heißt hier: vor weiteren Funktionen und vor der Kalibrierung. Jedes Paket nennt die Rückmeldungen, die es löst, und woran Claude es prüft. Die Reihenfolge ist ein Vorschlag.

### W5c1 Einstieg als Szene (N1, N3, N4, N6), Priorität 1

✅ **Gebaut am 1.12.** (popolupo, vorläufig, ohne Testlauf):
- Ablauf: Start, dann Name, Gesicht (◀ ▶), Verein (Wappenraster mit Karte), Spielweise, danach die Zeitung „Flutlicht-Kurier“ mit Schlagzeile und Saisonziel in Worten.
- Auf- und Absteiger kommen vorläufig aus dem Feld `vor` in `daten/vereine.js`, bis D4 da ist.
- Der Vorstand startet mit 78 statt 60 (`REGELN.vorstand.neuerTrainer`).
- Musik folgt mit W5c9.
- Einzelheiten stehen im Entwicklungsprotokoll.

- Ablauf statt Formular, je Schritt ein Bildschirm mit großem Bild, Weiter und Zurück:
  1. Startbild mit Musik (W5c9), „Neue Karriere“ oder „Weiterspielen“.
  2. „Wie heißt du?“ (ein Feld).
  3. „Wie siehst du aus?“: Trainergesicht aus dem vorhandenen Baukasten, ◀ ▶ würfelt ein neues, bis eines passt. Wird im Spielstand gemerkt und erscheint auf Trainerkarte, Pressekonferenz und Zeitung.
  4. „Welcher Verein?“: Wappen als Raster, getrennt nach 1. und 2. Liga. Ein Klick zeigt eine kurze Karte mit Lage, Stadion, Erwartung und Schwierigkeit in einem Satz.
  5. Schwierigkeit und Einstieg mit zwei, drei großen Bildknöpfen, Lernstufen vorausgewählt. Der Seed steht unter „Mehr“.
  6. Die Geschichte: eine Zeitungsseite mit Schlagzeile, zum Beispiel „Alpha soll den VfL Wolfsburg sofort zurück in die Bundesliga führen“, mit Foto (Trainergesicht und Wappen) und zwei, drei Sätzen. Das Saisonziel steht in Worten, nicht als Platz.
- Saisonziel in Worten nach der Lage des Vereins: Absteiger → Wiederaufstieg, Aufsteiger → Klassenerhalt, Spitze → Meisterschaft oder Champions League, Mitte → gesichertes Mittelfeld, Pokalsieger → Europapokal überstehen usw. Dafür braucht jeder Verein den Platz der Vorsaison 2025/26 und ob er auf- oder abgestiegen ist (Daten D4).
- Vertrauen des Vorstands zum Start höher, zum Beispiel 75 bis 80 („er hat dich gerade geholt“), danach wie bisher. Die Zahl bitte in `regeln.js` mit Begründung.
- **Prüfung durch Claude:** Ablauf im Browser und in der App per Klick, Bildschirmfotos jedes Schritts, Rückweg funktioniert, das Gesicht ist gespeichert.

### W5c2 Erster Tag mit Führung (N2, N5, N13), Priorität 1

✅ **Teil 1 gebaut am 1.12.** (popolupo, vorläufig; N5 nach dem Wunsch des Nutzers vom 1.12.: „die dürfen gern aufgehen und müssen eine nach der anderen weggeklickt werden, vielleicht müssen es nicht 9 sein“):
- Statt 9 Meldungen gibt es am ersten Tag 3. Sie gehen nach der Zeitung nacheinander als Fenster auf und werden mit „Weiter“ weggeklickt:
  1. Der Vorstand mit dem Saisonziel, mit Gesicht des Präsidenten.
  2. Der Co-Trainer mit Lizenz und Tipp in einem.
  3. „Der Stab hat schon erledigt“ als Liste der Werbeverträge und des Sponsors, ohne doppelte Sponsormeldung.
- Danach gelten sie als gelesen.
- Der Mechanismus (`S.auf`, `aufgehenZeigen`) ist allgemein und kann in W5c5 auch für Ereignisse dienen.
- ✅ **Teil 2 am 1.12.:** Führung durchs Büro (N2) und Lizenz als Weg (N13).
  - **Führung:**
    - Nach den drei Meldungen fragt der Co-Trainer „Kurze Führung?“ (Überspringen oder „Ja, zeig’s mir“).
    - Dann fünf Schritte, jeweils mit dem gezeigten Teil im Lichtkegel und der übrigen Seite abgedunkelt: Kachelwand, Tag beenden, Aufstellung, Trainerkarte, Speichern und Einstellungen.
    - „Führung beenden“ geht in jedem Schritt. Am Zahnrad gibt es „Führung starten“.
  - **Lizenz als Weg:**
    - Die Trainerkarte zeigt Teamleiter → C → B → A → Pro mit dem aktuellen Schritt.
    - Darunter stehen die Aufgaben für die nächste Lizenz mit Haken, „x von y Aufgaben“, die fehlenden Pflichtspiele und die Bilder der Kacheln, die dann dazukommen.
    - Ein Klick zeigt wie bisher den ganzen Weg.

- Kurzes Tutorial beim ersten Start, überspringbar und später im Zahnrad wieder aufrufbar. Vier bis sechs Schritte mit Hervorhebung: „Hier beendest du den Tag“, „Das ist deine Kachelwand“, „Hier stellst du die Elf auf“, „Das ist deine Lizenz mit den nächsten Aufgaben“, „Hier speicherst du“.
- Am ersten Tag höchstens zwei Nachrichten: die Begrüßung des Vorstands (mit dem Ziel aus W5c1) und ein Hinweis des Co-Trainers. Die übrigen kommen über die ersten Tage verteilt oder gesammelt als eine Nachricht.
- Lizenz als Weg (N13): Die Trainerkarte zeigt „Teamleiter → C → B → A → Pro“ als Leiste mit dem aktuellen Schritt. Darunter „Deine nächsten Aufgaben“ mit Haken und Fortschritt (zum Beispiel „Gewinne 3 Ligaspiele: 1 von 3“) und was die nächste Lizenz freischaltet, mit den Kachelbildern. Farben passend zu den Kachelgruppen.
- **Prüfung:** neue Karriere, erster Tag, Zahl der Nachrichten, Tutorial durchklicken und überspringen.

### W5c3 Büro entschlacken (N7, N8, N10, N11), Priorität 1

✅ **Gebaut am 1.12.** (popolupo, vorläufig, ohne Testlauf):
- Im Büro stehen vier Felder in den Gruppenfarben: Posteingang, Tabelle, „Vorstand und Ziel“ und „Mannschaft“.
- Der Kontostand steht nur noch im Vereinsschild.
- Das Transferfenster ist ein Band an der Kachel Transfers.
- Die Legende ist weg.
- Gesperrte Kacheln sind blass, haben keine Bewegung und melden beim Klick nur die Lizenz.
- T32.5 (Liste „Vor dem Saisonstart“ einen Tag zu lang) ist noch offen.

- Kontostand ins Vereinsschild oben, neben Datum und Diskette.
- Unter der Kachelwand höchstens vier Statusfelder, jedes mit eigenem Bild und eigener Farbe. „Transferfenster offen“ wird ein Band oder eine Plakette am Vereinsschild bzw. an der Kachel Transfers („Fenster offen bis 1.9.“), kein eigenes Feld.
- Legende der Farbgruppen weg.
- Gesperrte Kacheln: deutlich blasser, keine Bewegung beim Überfahren, kein Zeiger als Hand. Ein Klick zeigt nur kurz „Kommt mit der B-Lizenz“.
- **Prüfung:** Bildschirmfotos in drei Größen, Überlauf-Finder, Zahl der Felder, Verhalten gesperrter Kacheln.

### W5c4 Wochenleiste und Ausblick (N9), Priorität 1

✅ **Gebaut am 1.12.** (popolupo, vorläufig, ohne Testlauf):
- Ohne eigenes Spiel in den nächsten 7 Tagen steht unter der Wochenleiste als Notiz: „Diese Woche kein Gegner. Das nächste Spiel ist am …“.
- Darunter schmal die vier Wochen danach. Je Woche stehen die eigenen Spiele mit dem Wappen des Ligagegners (Pokal, Test und Europapokal als Kürzel) oder „kein Spiel“; der Hinweis beim Überfahren nennt Tag und Spiel.
- Der Rauchtest prüft den Ausblick am ersten Tag.

- Die Wochenleiste im Büro zeigt für jede der nächsten 7 Tage Spiel oder Training. Ist kein Spiel darunter, steht deutlich „Diese Woche kein Gegner“.
- Darunter, schmaler, die nächsten 3 bis 4 Wochen als Streifen: je Woche ein Feld mit dem Gegner (Wappen) oder „kein Spiel“. So sieht man im Sommer gleich: drei Wochen Vorbereitung, dann der Pokal.
- **Prüfung:** Sommerpause, englische Woche, Länderspielpause.

### W5c5 Ereignisse als Ereignisse (N12), Priorität 1

✅ **Gebaut am 2.12.** (popolupo, vorläufig, Bildschirmfotos):
- Neue Datei `js/ereignisse.js`.
- **Was geht als Fenster auf:** 17 Entscheidungen, jeweils einmal, sobald sie anstehen und das Büro zu sehen ist.
  - Lizenz, Ereigniskarte, Presse, Zielgespräch, Zwischenbilanz, Ultimatum, Gesprächswunsch, Trikotsponsor, Werbeangebote, Angebote, Abwerbeversuch, Transferschluss, Pokal-Los, Sportgericht, Vereinsstrafe, Trainerkarte, Spielverlegung.
  - Das Fenster hat Bild, Titel und die bisherige Karte. „Später“ schließt es.
  - Nach einer Entscheidung zeichnet es sich neu oder geht zu.
- **Wo offene Entscheidungen stehen:** als Zeilen oben im Posteingang des Büros, als Karten unter „Offen“ oben auf der Seite Post und als Zahl an der Kachel Post.
- „Vor dem Saisonstart“, „Deine Lizenz“ und Hinweise gehen nicht auf, sie stehen nur in der Post.
- Unter der Kachelwand hängt nichts mehr.
- Telefon in der Szene und die Kachel Sponsoren öffnen das passende Fenster.
- Die UI-Tests schließen Ereignisfenster mit „Später“ (`evWeg` in `tabClick`, im Tagesablauf von ui-zwei-saisons).

- Zielgespräch, Pressekonferenz, Angebote, Gesprächswünsche, Vertragsfragen und Sportgericht erscheinen beim Auftreten als Ereignisfenster mit Bild (Kachelbild oder eigenes) und den Antworten als Knöpfen. „Später“ legt es in den Posteingang. Die Post zeigt offene Ereignisse oben.
- Unter der Kachelwand steht dann nichts mehr angehängt.
- **Prüfung:** erster Tag (Zielgespräch), erste Pressekonferenz, erstes Angebot.

### W5c6 Spielerprofil neu (N14 bis N20, N24), Priorität 1

✅ **Gebaut am 1.12.** (popolupo, vorläufig, mit Bildschirmfotos geprüft):
- **Kopf in einer Zeile:**
  - großes Gesicht, Position, Name;
  - Position ausgeschrieben, Land, Alter, Größe, Fuß, Talentsterne;
  - darunter Marken für den Zustand: Verletzung, Sperre, „Noch 1 Gelbe bis zur Sperre“ nur wenn sie droht, Form, Selbstvertrauen, Integration, Deutsch, Berater, letzte Note;
  - rechts Wappen, Verein, Vertrag bis und seit wann, groß der Marktwert, darunter das Gehalt.
- **Leistung der Saison** als Tabelle mit Symbolen (Spiele, Tore, Vorlagen, Gelb, Rot, Minuten) für Liga, Pokal und Gesamt. „Ligatore“ und die doppelten Gelben Karten sind weg.
- **Fähigkeiten und Zustand** als schmale Balken dicht untereinander, rot, gelb oder grün nach Höhe. Die Erklärung steht als Satz im Hinweis.
- Profil, Transferliste und Vertrag (braun), Stimmung (rot) und Statistik (blau) haben farbige Köpfe.
- Einsatzzeit: kein „erwartet 15 %“ mehr. Nur wenn er deutlich weniger spielt als erwartet, steht „Er erwartet mehr Spielzeit.“
- Noch offen:
  - Europapokal-Zeile, die Daten je Spieler fehlen;
  - Transferhistorie, die Daten fehlen;
  - Kader und Gespräche (W5c7).

Vorbild für die Ordnung, nicht für das Aussehen, ist die Beispielseite des Nutzers (§1 N17). Aufbau:
- **Kopf:** Gesicht groß, Nummer, Name, Position als Piktogramm, Flagge, Alter, Größe, Fuß. Rechts Wappen, Vertrag bis, im Verein seit, Marktwert groß. Alles einzeilig, ohne Umbruch.
- **Leistungsdaten** als kleine Tabelle mit Piktogrammen in den Spalten (Spiele, Tore, Vorlagen, Gelb, Gelb-Rot, Rot, Minuten) und einer Zeile je Wettbewerb (Liga, Pokal, Europapokal) plus Summe. Damit entfallen „Ligatore“ als eigener Wert und die zwei Arten von Gelben Karten. Die Zähler für Sperren stehen nur, wenn eine Sperre droht, als Warnung („noch 1 Gelbe bis zur Sperre“).
- **Fähigkeiten:** kürzere, schmalere Balken, eng beieinander, Farbe nach Höhe (rot, gelb, grün). Talent als Sterne.
- **Zustand:** Form, Frische, Stimmung als Bild oder Gesicht mit Farbe statt Zahl mit Untertitel. Den Wert gibt es im Hinweis beim Überfahren, als Satz („In guter Form, die letzten drei Spiele über seinem Schnitt“).
- **Einsatzzeit:** kein „erwartet 15 %“. Stattdessen, wenn es wichtig wird, ein Satz („Er erwartet mehr Spielzeit“) oder ein Gesicht in der Stimmung.
- **Abschnitte** (Profil, Leistung, Zustand, Vertrag, Verlauf) als eigene Karten mit eigener Farbe und eigenem Kopfbild, klar voneinander abgesetzt.
- **Verlauf:** bisherige Vereine mit Jahren und Ablöse, so weit bekannt (Daten D1).
- **Prüfung:** Bildschirmfotos von drei Spielern (eigener Stammspieler, Leihspieler, Spieler eines anderen Vereins), Überlauf-Finder, Schriftgrößen.

### W5c7 Kader und Gespräche (N21), Priorität 1

✅ **Gebaut am 1.12.** (popolupo, vorläufig, mit Bildschirmfotos geprüft):
- **Spielerkarte ohne graue Bedienelemente:** Ist ein Bereich nach der Lizenz noch gesperrt, erscheint statt Auswahlliste oder Formular ein Satz, wer es übernimmt und ab welcher Lizenz es frei wird, zum Beispiel „Seine Rolle im Kader (Ergänzung) legt der Co-Trainer fest, bis du die B-Lizenz hast.“. Das gilt für:
  - Kaderrolle, Tribüne und Bank;
  - Lernziel und Umschulung;
  - Gespräche;
  - Transferliste, Vertrag und Verleihen bei eigenen Spielern;
  - Angebot und Ausleihen bei fremden Spielern.
- **Gespräch als Fenster:**
  - „Gespräch führen“ öffnet ein kleines Gespräch mit Gesicht.
  - Zuerst wählst du das Thema als große Knöpfe, mit dem Hinweis, wann es passt, und „Gerade gibt es keinen Anlass dafür“.
  - Dann die Haltung, dann kommt seine Antwort.
  - Zusagen erscheinen erst, wenn die Lizenz sie erlaubt. Nichts wird „dauerhaft eingestellt“.
- **Entscheidung:** Die Gespräche bleiben auf der Spielerkarte, nicht beim Co-Trainer und nicht in einer eigenen Seite. So spricht man den Spieler dort an, wo man ihn sieht. Will ein Spieler reden, kommt die Karte im Büro wie bisher. Als Ereignisfenster folgt das mit W5c5.
- Der UI-Test `ui-zwei-saisons` geht den neuen Weg: Thema per `[data-thema]`, Haltung per `[data-haltung]`, Antwort in `#gmsg`.

- Rolle, Gespräch und ähnliche Einstellungen im Kader nur zeigen, wenn die Lernstufe sie erlaubt. Für Anfänger übernimmt sie der Co-Trainer. Es gibt keine sichtbaren gesperrten Auswahllisten.
- Gespräche nicht „dauerhaft einstellen“. Ein Gespräch ist ein Ereignis (W5c5): Will ein Spieler reden, kommt ein Fenster mit seinem Gesicht und den Antworten. Wer selbst reden will, findet in der Spielerkarte den Knopf „Gespräch führen“.
- Ob die Gespräche zum Co-Trainer gehören oder in ein eigenes „Personalgespräch“, entscheidet popolupo nach dem Funktionsinventar. Der Nutzer hat beides genannt.
- **Prüfung:** Kader mit Lernstufen (Teamleiter, C, B), Gesprächswunsch auslösen.

### W5c8 Gesamtdurchgang aller Ansichten (N14, N18, N19, Leitlinien), Priorität 1, nach W5c1 bis W5c7

- Jede Seite hinter den Kacheln nach den Leitlinien aus §2: Schrift, weniger Text, Farben mit Bedeutung, Bilder, nur Bedienbares. Vorgehen je Seite mit dem Funktionsinventar, damit keine Bedienung verloren geht.
- **Prüfung:** Claude macht je Seite Bildschirmfotos in drei Größen und einen Alpha-Check als neuer Spieler.

### W5c9 Musik (N1), Priorität 1

- Titelmusik auf dem Startbildschirm, leise und abschaltbar, später auch im Stadion (Einlauf, Abpfiff). Lizenz vorher klären: entweder frei nutzbare Musik (CC0 oder CC-BY mit Nennung) oder selbst erzeugt. Herkunft und Lizenz in `bilder/LIESMICH.md` bzw. einem eigenen `musik/LIESMICH.md`.

### W5c10 Spielersuche (N26), Priorität 2

- Eine Suche über alle Spieler (Name, Position, Alter, Stärke, Verein, Liga, Marktwert, Vertrag bis), aufrufbar über eine Lupe im Vereinsschild und aus den Transfers. Ein Treffer öffnet die Spielerkarte. Die Lernstufe bestimmt, ob Kaufen schon geht.

## 4. Daten (N22 bis N24, N4)

Hier kann Claude vorarbeiten, eingebaut wird es zusammen mit popolupo.

- **D1 Spielerdaten erweitern.** Heute kennt das Spiel je Spieler nur Name, Position, Alter, Stärke und Nation (`daten/spieler.js`, zum Beispiel `["Mattias Svanberg","MF",27,65,"SWE"]`). Gehalt, Marktwert, Vertragsende und „im Verein seit“ rechnet es aus der Stärke aus. Daher die falschen Werte bei Svanberg. Vorschlag für neue Felder: Geburtsdatum, Größe, Fuß, im Verein seit, Vertrag bis, Marktwert als Bezug, bisherige Vereine.
  - Offen und frei: **Wikidata** (CC0) hat für viele Spieler Geburtsdatum, Größe, Nationalität und die Vereine mit Jahren. Vertragsende und Marktwert fehlen dort meist.
  - **Marktwerte:** Der Datensatz `transfermarkt-datasets` (GitHub dcaribou, Kaggle „player-scores“) steht laut Repository unter CC0 und enthält aktuelle und höchste Marktwerte, wöchentlich erneuert. Die Daten stammen aber von Transfermarkt. Ob dessen Datenbankrecht eine Weitergabe im Spiel erlaubt, ist nicht geklärt. Für eine private Alpha ist das Risiko klein, vor einer Veröffentlichung muss es geklärt sein.
  - **Gehälter:** Dafür habe ich keine offene Quelle gefunden, in Deutschland werden sie nicht veröffentlicht. Vorschlag: Gehalt aus Marktwert, Liga, Alter und Vertragsjahr schätzen, mit einer Formel in `regeln.js`. Damit hätte Svanberg als früherer 9,5-Millionen-Einkauf ein Erstliga-Gehalt aus dem alten Vertrag.
- **Entscheidung des Nutzers vom 30.11. zu D1 und D2:** echte Marktwerte von Transfermarkt, per Claude in Chrome auf seinem Rechner. Dabei gleicht dieselbe Sitzung das Aussehen grob ab („muss nicht gleich aussehen, aber ähnlich wäre nett“).
  - Ablauf: eine lokale Sitzung liest die 36 Kaderseiten 2026/27 (je Verein eine Seite, erweiterte Ansicht). Sie schreibt `daten/quellen/tm-kader-2026.csv` mit Geburtsdatum, Position, Nation, Größe, Fuß, im Team seit, Vertrag bis und Marktwert, dazu Hautton (0 bis 7), Haarfarbe (0 bis 6), Glatze, grau und Bart in den Stufen von `daten/aussehen.js`. Nur für die private Alpha, vor einer Veröffentlichung ist die Rechtslage zu klären.
  - Rückfall, falls die Seiten nicht lesbar sind: der offene Datensatz (Bewertungen bis 12.06.2026). Er deckt 739 von 1011 Spielern im Spiel ab, Lücken fast nur in der 2. Liga, und wird je Verein auf die heutigen Gesamtmarktwerte umgerechnet, die der Nutzer am 30.11. geschickt hat.
  - Einbau: Claude macht daraus einen Vorschlag für `daten/spieler.js` (neue Felder) und gleicht Namen und Geburtsjahre ab. popolupo baut die Felder ins Spiel ein (Marktwert als Startwert, Vertrag, im Verein seit, Aussehen vor dem Würfeln, Gehalt geschätzt aus Marktwert, Liga und Alter).
  - ✅ **Eingebaut am 1.12. (popolupo, Zweig `mitarbeit/popolupo-w5c-daten`, vorläufig, ohne Testlauf):** Abgleich und Einbau hat popolupo gleich mit übernommen.
    - Werkzeug ist `flutlicht-tools/tm-abgleich.pl`. Es erzeugt `daten/spieler-tm.js` und ordnet 1008 von 1011 echten Spielern zu, nach Name (ohne Akzente, auch mit anderer Umschrift wie Lotschoschwili/Lochoshvili) und Alter. 16 ähnliche Namen sind von Hand geprüft.
    - Nicht zugeordnet sind Naba Mensah (B04), Ivan Knežević (FCK) und Tristan Spranger (TSG).
    - Zwei Einträge in `daten/spieler.js` waren Herkunftsvereine statt Namen. Sie sind korrigiert: Ben Schmit (KSV) und Aaron Reschke (FCE).
    - Im Spiel (Schalter `REGELN.welt.echteDaten`):
      - Alter aus dem Geburtsdatum. Das korrigiert zum Beispiel Lidberg (20 → 27), Mathisen (25 → 30), Rasmussen (26 → 29) und Onyeka (22 → 19).
      - Restlaufzeit aus „Vertrag bis“.
      - Feine Position und starker Fuß; „beidfüßig“ wird das Merkmal beidfuessig.
      - Aussehen vor dem Würfeln (Gerhardt jetzt hell mit hellbraunen Haaren).
      - Echter Marktwert als Startwert. Er geht als Faktor in die Formel ein: in der ersten Saison voll, danach je Saison halb so stark. Svanberg hat damit 5,00 Mio. €.
      - Gehalt nach dem Marktwert gewichtet und je Verein auf die Summe des Modells umgerechnet, damit die Personalkosten jedes Vereins gleich bleiben.
      - Die Spielerkarte zeigt Geboren, Größe und „im Verein seit“.
    - Die Kalibrierung prüft der nächste Testlauf: Echte Marktwerte der 1. Liga sind zusammen etwa 28 % höher als im Modell, die der 2. Liga 9 % niedriger.
- **D2 Aussehen echter Spieler (N22).** Die Gesichter würfeln Haut- und Haarfarbe nach der Herkunftsregion (`daten/aussehen.js`). Bei echten Spielern ist das manchmal falsch, Beispiel Gerhardt. Vorschlag: ein Feld für das Aussehen je echtem Spieler (Hautton und Haarfarbe in wenigen groben Stufen), gefüllt aus freien Fotos auf Wikimedia Commons (Schritt A1 aus dem Plan) oder per Hand. Der Zufall gilt dann nur noch für erfundene Spieler. Rechtlich bleibt es wie in K39 besprochen: grobe Stufen, kein Porträt.
- **D3 Wappen (N25):** siehe §5, zuerst die Entscheidung des Nutzers.
- **D4 Vorsaison je Verein (für W5c1):** Platz 2025/26, auf- oder abgestiegen, Pokalsieger. Quelle: Wikipedia-Tabellen der Saison 2025/26.

## 5. Wappen: Was dagegen spricht, sie mitzuliefern

Der Nutzer möchte die richtigen Wappen von Wikipedia. Zur Einordnung, bevor er entscheidet:
- Commons nimmt nur frei lizenzierte oder gemeinfreie Dateien. Viele Vereinswappen stehen dort als „keine Schöpfungshöhe“, also ohne Urheberrecht. Ob das stimmt, entscheidet im Zweifel ein Gericht, Commons löscht bei ernsten Zweifeln.
- Unabhängig davon sind Vereinswappen Marken. Eine freie Lizenz auf Commons regelt nur das Urheberrecht, nicht das Markenrecht. Die Verantwortung liegt laut Commons beim Nutzer. Es gibt Abmahnungen wegen Vereinslogos, auf Merchandising bezogen.
- Für eine **private Alpha**, die nur der Nutzer spielt, ist das Risiko gering. Für eine **Veröffentlichung** wäre es ein echtes Risiko.
- **Vorschlag:** Die echten Wappen kommen nicht ins Repository und nicht in den Installer. Claude stellt ein Paket zusammen, das der Nutzer über das schon vorhandene „Eigene Wappen laden“ selbst einspielt. Es wirkt nur auf seinem Rechner. Das ist zu entscheiden.

## 6. Recherche: Anregungen aus anderen Spielen (30.11., Websuche)

Nur Muster, kein Nachbau:
- **Football Manager 26:** Kacheln als Momentaufnahme, ein Klick öffnet eine Karte mit mehr Inhalt. Grundsätze: Effizienz, Vertrautheit, Vorhersagbarkeit. Die Suche findet auch Kacheln, Nachrichten und Anleitungen, dazu gibt es ein Glossar für Begriffe. FM27 bietet zwei Dichten („Detailed“ und „Condensed“). Kritik der Spieler an FM26: Im Spielerprofil fehlten wichtige Angaben (Spielzeit, Pläne), wichtige Daten also nicht verstecken.
- **Football Club Owner:** Spielerkarten auf einen Blick lesbar, eigene Farben je Zustand (Orange für leichte Verletzung, Gelb nur für auslaufende Verträge).
- **EA FC 26:** Beim Einstieg wird zuerst das Profil des Managers angelegt.

Quellen: footballmanager.com (FM26 „Reimagined User Interface“, FM27 „Clearer Interface“), sortitoutsi.net (Kritik am FM26-Profil), Patch-Notizen von Football Club Owner (Formation Games), ea.com (FC 26 Career Mode). Wikimedia Commons (Lizenzen, Schöpfungshöhe), rosepartner.de (Abmahnung wegen Vereinslogo), GitHub dcaribou/transfermarkt-datasets.

## 7. Abnahme

- Nach W5c1 bis W5c5 macht Claude einen Alpha-Check als neuer Spieler mit Bildschirmfotos. Danach testet der Nutzer wieder selbst.
- W5c6 bis W5c8 folgen. Der Nutzer will nach diesem Durchgang ein stimmiges Gesamtbild sehen, nicht einzelne Flicken.
- Die Kalibrierung bleibt Priorität 2 (Entscheidung vom 29.11.).

## 8. Rückmeldung des Nutzers, Runde 2 (1.12., Spielerkarte im Stand 2acc42f)

Der Nutzer hat den neuen Stand gespielt und zur Spielerkarte eines eigenen Stammspielers geschrieben (zwei Bildschirmfotos: Profil, Stimmung und Gespräch, Bedarf anderer Vereine, Vertrag):

- **N27 Immer noch eine Textwand.** Unter fast jedem Wert steht ein Satz („Was er lernt, entscheidet der Co-Trainer …“, „Gerade nichts zu lernen.“, „Lernplätze im Verein: 0 von 5 belegt“, „0–100, bewegt sich langsam zum Ziel 61“, „Gründe: Umfeld (Kapitän, Urlaub) +1“).
- **N28 „Bedarf anderer Vereine“ ist nicht gut gelöst.** Die Karte listet Vereine mit „(Lücke, zahlt mehr)“, dazu „und 40 weitere“ und „154 Vereine im Ausland, die ihn bezahlen könnten“. Das sei „völlig sinnlos“. Der Nutzer schlägt zwei Wege vor: Meldungen „aus der Zeitung“ („der und der spricht mit dem und dem“) oder ein Barometer („hier oder da gibt es Gerüchte, oder keine“).
- **N29 Wieder ein Hinweis als Satz statt beim Überfahren:** „Verträge verlängert der Verein, bis du die B-Lizenz hast.“ Ebenso „Seine Rolle im Kader legt der Co-Trainer fest …“ und „Gespräche mit den Spielern führt der Co-Trainer …“.
- **N30 Fehler: Die Seite springt nach oben,** wenn man ein Häkchen setzt („Tribüne“, „Fest auf die Bank“).
- **N31 Stimmung und Ziel sind wirr.** Der Balken mit Ziel-Marke, „bewegt sich langsam zum Ziel 61“, die Farbbänder darunter, „zufrieden“ und die Gründe ergeben für den Nutzer keinen Sinn: „Warum ist das Ziel … alles komisch, nochmal schauen, was das soll.“

### W5c11 Spielerkarte, Runde 2 (N27, N29, N30, N31), Priorität 1

✅ **Gebaut am 2.12.** (popolupo, vorläufig, mit Bildschirmfotos geprüft):
- **Schlösser statt Lizenz-Sätzen:** Ein 🔒 neben der Überschrift (Profil, Stimmung, Vertrag) oder neben „Rolle“, der Satz steht nur beim Überfahren (`lzSchloss`). Gesperrte Transferkarten bei fremden Spielern fallen ganz weg.
- „Gerade nichts zu lernen“ ist weg, „Lernplätze 0/6“ ist eine Marke, „lernt … 40 %“ ebenso.
- **Stimmung:**
  - ein Gesicht in Grün, Gelb oder Rot mit „gute, gemischte oder schlechte Stimmung“;
  - darunter „▲ steigt“, „▶ bleibt“ oder „▼ sinkt“ als Richtung zum internen Ziel;
  - der Wechselwunsch als farbige Marke;
  - bis zu drei Gründe als Marken mit ▲ oder ▼ (Spielzeit, Erfolg, Form, Vertrag, Trainer, Umfeld), der Satz dazu im Hinweis;
  - kein Balken mit Ziel-Marke mehr.
- „Rolle: Ergänzung“ und, wenn es abweicht, „sieht sich als Stammspieler“ stehen in einer Zeile. „Pflichtspiele“ steht jetzt im Profil. Freunde und Rivalen sind Marken.
- „Gespräch führen“ zeigt die Gespräche der Woche und die Glaubwürdigkeit als Marke daneben.
- **N30:** Häkchen (Tribüne, Bank), Kaderrolle, Umschulung und Pate zeichnen die Karte neu, ohne nach oben zu springen (`openPHalten`).

- **Ein Satz höchstens, sonst Symbol.** Hinweise, wer etwas bis zu welcher Lizenz führt, erscheinen als kleines Schloss neben der Überschrift, der Satz nur beim Überfahren mit der Maus. Sätze ohne Inhalt („Gerade nichts zu lernen“, „0 von 5 belegt“) fallen weg oder werden ein Symbol mit Zahl.
- **Stimmung neu (N31).** Der Spieler sieht ein Gesicht in der Farbe der Stimmung (rot, gelb, grün) mit Pfeil für die Richtung (steigt, bleibt, sinkt). Daneben stehen bis zu drei Gründe als Symbole mit Plus oder Minus (Einsatzzeit, Rolle, Kapitän, Urlaub, Vertrag, Umfeld), der Satz dazu nur beim Überfahren. Der Zielwert der Mechanik (`zielStimmung`) bleibt intern. Er erklärt nur, wohin sich die Stimmung bewegt, und das zeigt der Pfeil. Kein Balken mit Ziel-Marke, keine Farbbänder darunter.
- **Ordnung der Karte:** Rolle („Stammspieler“) und „Sieht sich als“ in einer Zeile, nur wenn sie sich unterscheiden mit Hinweis. „Profi-Pflichtspiele“ gehört zu Profil oder Leistung, nicht zur Stimmung. Wechselwunsch als Stufe mit Symbol (zufrieden, grummelt, will reden, will weg).
- **Häkchen ohne Sprung (N30).** Nach Tribüne oder Bank bleibt die Karte an derselben Stelle (Scrollposition des Fensters halten oder nur den betroffenen Teil neu zeichnen).
- **Prüfung:** Claude macht Bildschirmfotos der Karte (eigener Stammspieler, Reservist mit Wechselwunsch, fremder Spieler), setzt die Häkchen und misst die Scrollposition.

### W5c12 Gerüchte statt „Bedarf anderer Vereine“ (N28), Priorität 1

✅ **Gebaut am 2.12.** (popolupo, vorläufig, mit Bildschirmfotos geprüft):
- Die Karte heißt „Interesse“, mit einem Barometer aus drei Flammen: kein, leises, spürbares oder heißes Interesse. Der Satz dazu steht im Hinweis.
- Die Stufe kommt grob aus dem, was die Mechanik ohnehin rechnet: deutsche Vereine mit Bedarf und Geld, davon mit Lücke, Auslandsvereine, die ihn bezahlen könnten, offene Angebote und Gerüchte der letzten 30 Tage. Schwellen in `REGELN.transfers.interesse`.
- Darunter stehen höchstens zwei Zeitungsschnipsel aus der Gerüchteküche mit dem Namen der Zeitung. Gerüchte dürfen falsch sein.
- Keine Vereinsliste, keine Zahl der Auslandsvereine, keine Rechenhinweise mehr. `bedarfAndereText` bleibt für den Test `transfers` erhalten.

- Die Karte „Bedarf anderer Vereine“ entfällt in dieser Form. Keine Vereinslisten, keine Zahl der Auslandsvereine, keine Rechenhinweise (Marktwert, Bedarf, Budget).
- Stattdessen **„Interesse“** mit einem Barometer in vier Stufen (keins, leise, spürbar, heiß), zum Beispiel als Thermometer oder Flammen. Die Stufe folgt aus dem, was die Mechanik heute schon rechnet: deutsche Vereine mit Lücke und Geld, Auslandsvereine nach Stärke und Budget, Angebote und Anfragen. Nur grob, damit es kein Rechenblatt wird.
- Darunter höchstens zwei **Zeitungsschnipsel** aus dem vorhandenen Gerüchte-System (K17, `js/geruechte.js`), mit Zeitungsname und Datum: „Ballwoche, 3.9.: St. Pauli soll sich nach ihm erkundigt haben.“ Gerüchte dürfen falsch sein, wie heute auch. Gibt es keins, steht nur das Barometer.
- Wie genau das Barometer ist, kann vom Scouting und vom Berater abhängen (später, nicht nötig für die Alpha).
- **Prüfung:** Karte bei einem begehrten Spieler, einem Ersatzspieler ohne Interesse und einem Spieler mit Gerücht.

## 9. Rückmeldung des Nutzers, Runde 3 (1.12.): ein Bildschirm je Ansicht, AUTO-Knöpfe

Der Nutzer zur Taktik: „endloses Scrollen? Auch das ist schlecht gelöst.“ Er hat fünf Bildschirmfotos aus BMH geschickt (Taktiktafel, Aufstellung, Training, Stadion, Mannschaftsumfeld, prognostizierte Bilanz), ausdrücklich „nicht kopieren, nur als Anregung“: „Alles hat auf eine Seite gepasst. Man kann Scrollen machen, so wie du es gebaut hast, schön ist das aber vielleicht nicht.“ Und: „Auto-Buttons waren auch gut bei BMH.“

- **N32 Endloses Scrollen.** Gemessen auf 2acc42f mit „Alles frei“, Höhe der Seite in Bildschirmen:

| Ansicht | 1280×720 | 1920×1080 |
|---|---|---|
| Transfers | 6,3 | 4,2 |
| Trainerstab | 5,5 | 3,7 |
| Büro | 4,6 | 3,1 |
| Sponsoren | 4,6 | 3,1 |
| Kabine | 3,5 | 2,3 |
| Aufstellung, Taktik | 3,4 | 2,3 |
| Training, Testspiele | 2,8 | 1,8 |
| Kader, Verträge, Stadion | 2,4 | 1,6 |
| Statistik, Spielplan, Finanzen, Nachwuchs | 2,2 bis 2,3 | 1,4 bis 1,5 |
| Ärzte, Pokal, Europapokal, Fans, Vorstand, Presse, Post | 1,0 bis 1,1 | 1,0 |

- **N33 AUTO-Knöpfe.** Je Bereich ein Knopf „AUTO“, der ihn dem Stab überlässt (Aufstellung, Taktik, Training, Verträge …). Das passt zu den Lernstufen, die schon eine Automatik über den Stab haben. Der Knopf macht sie sichtbar und schaltbar, wo die Lizenz es erlaubt.
- **N34 Anregungen aus den Bildern** (Muster, kein Nachbau):
  - Taktik als Tafel mit gezeichneten Laufwegen.
  - Aufstellung: links eine kompakte Liste, rechts das Spielfeld zum Ziehen, kleine Formationsbilder zum Wählen, Wappen und Knöpfe in einer Leiste.
  - Training: je Bereich eine Zeile mit Symbol und Stärke in Punkten, dazu AUTO.
  - Stadion: das Stadion als Bild mit anklickbaren Blöcken, rechts die Blöcke als Liste, unten Bildkacheln für die Anlagen.
  - Mannschaftsumfeld: das Wappen in der Mitte, rundherum Bildkacheln für Arzt, Physio, Jugend usw. mit Kosten und Sternen.
  - Bilanz: Einnahmen und Ausgaben nebeneinander auf einer Seite.

**Neue Leitlinien** (Ergänzung zu §2):
8. **Ein Bildschirm je Ansicht.** Jede Ansicht passt bei 1280×720 ohne Scrollen der Seite auf den Bildschirm. Lange Listen (Kader, Transfermarkt, Tabelle) scrollen in ihrem eigenen Rahmen, der Rest bleibt stehen. Was nicht passt, wandert in ein Fenster, auf eine zweite Ebene (Reiter innerhalb der Ansicht) oder fällt weg. Am Handy darf gescrollt werden, die App ist aber für Windows gedacht.
9. **AUTO je Bereich.** Ein sichtbarer Knopf übergibt den Bereich dem Stab oder holt ihn zurück. Gesperrte Bereiche zeigen statt AUTO das Schloss.

### W5c13 Bildschirme statt Seiten (N32 bis N34), Priorität 1, ersetzt die Vorgehensweise von W5c8

✅ **Teil 12 gebaut am 3.12.: Spielplan** (popolupo, vorläufig): Die eigenen Spiele und der gewählte Spieltag stehen als zwei Spalten nebeneinander, jede scrollt für sich (`.zwei-schirm`). Noch nicht umgebaut: die Statistik (Unterseiten mit langen Listen) und die Seiten, die schon etwa einen Bildschirm hoch sind.

✅ **Teil 11 gebaut am 3.12.: Nachwuchs** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Drei Spalten, die für sich scrollen: Jugendarbeit, Jugendkader mit Aufrücken und Verkauf, zweite Mannschaft und Talente bis 21. Die Karten selbst sind unverändert.

✅ **Teil 10 gebaut am 3.12.: Stadion** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Kopf: Plätze, Zuschauerschnitt mit Auslastung, Logen, Fanshop, Baustelle.
- Links das Stadion als schematische Zeichnung (Anregung aus N34): Die vier Tribünen sind nach dem Ausbau blau gefüllt, Logen gelb, das Dach gestrichelt, dazu Shop und Baustelle. Darunter die Auslastung und die drei Ausbauten.
- Rechts die Anlagen. Gesperrt: Schloss, keine Knöpfe.
- Offen: anklickbare Blöcke im Bild statt der Knöpfe darunter.

✅ **Teil 9 gebaut am 3.12.: Finanzen** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Kopf: Konto, Saldo der Saison, Prognose zum Saisonende, AUTO für Eintrittspreis und Kredit, die Monate als Fenster.
- Links die Saisonbilanz mit Einnahmen und Ausgaben nebeneinander (Anregung aus N34), darunter die TV-Gelder.
- Mitte der Eintrittspreis mit Regler und Vorschau, rechts Konto, Kredit, Prognose, Gehaltsrahmen und Lizenz.
- Die Werbeverträge stehen nur noch bei den Sponsoren.

✅ **Teil 8 gebaut am 2.12.: Kader** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Wie der Transfermarkt: links die Liste mit Alter, Stärke, Frische, Stimmung, Status und Vertragsende (scrollt für sich), rechts die Karte des gewählten Spielers.
- Kopf: Zahl der Spieler, Altersschnitt, Ausfälle, endende Verträge, Gehälter im Verhältnis zum Rahmen, Sortierung, die UEFA-Liste als Fenster.
- Ein Klick auf einen Spielernamen anderswo im Kader öffnet kein zweites Fenster, sondern wählt ihn rechts aus.

✅ **Teil 7 gebaut am 2.12.: Training** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Kopf: Einheit von heute, Frische im Schnitt, AUTO „Co-Trainer plant“ (gesperrt mit Schloss), die eigene Vorlage als Fenster.
- Links die Vorlagen als Liste.
- Mitte die nächsten sieben Tage als Leiste mit Einheit und Intensität in Punkten (0 bis 3), darunter Belastung und Einzeltraining.
- Rechts Sommerpause, Testspiele und Trainingslager als Karten, so bleiben sie Sprungziele der Kachel Testspiele.
- Offen: Zeilen je Trainingsbereich mit eigener Intensität (N34). Das braucht ein anderes Trainingsmodell als die Vorlagen nach Abstand zum Spiel, also eine Entscheidung des Planers.

✅ **Teil 6 gebaut am 2.12.: Kabine** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Kopf: Gespräche der Woche, AUTO für Kapitän, Gespräche und Rollen (gesperrt mit Schloss), Fenster für Gesprächswünsche, Teamprämie, Zusagen und Beziehungen mit Grüppchen.
- Links Stimmung, Zusammenhalt und Glaubwürdigkeit, darunter die Ansprache als kleine Knöpfe (Erklärung im Hinweis), Teamevent und Kapitän.
- Rechts die Spieler mit Rolle, Selbstbild, Einsatz, Stimmung, Wechselwunsch und Grund, die schlechteste Stimmung zuerst; die Liste scrollt für sich.
- Die vier Kacheln oben und die Hinweissätze zu gesperrten Bereichen sind weg.

✅ **Teil 5 gebaut am 2.12.: Sponsoren** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Eigener Bildschirm statt einer Karte in den Finanzen. Die Kachel Sponsoren führt dorthin; liegen Angebote offen, geht darüber das Ereignisfenster auf.
- Kopf: feste Summe je Spieltag, AUTO für Werbung und Marketing (gesperrt mit Schloss), Angebote, Nachverhandeln und Sponsorentag als Fenster, nur wenn Angebote offen sind.
- Links die vier Werbeflächen als Kacheln: Partner, Betrag je Spieltag, Siegprämie, Laufzeit, Zufriedenheit, umstritten oder Skandal mit „Kostenlos kündigen“. Freie Flächen gestrichelt mit „Angebote ansehen“.
- Mitte Werbewert, Mitglieder, Fankultur, Trikot der Saison und Online-Shop; rechts die Kampagnen. Das Marketing stand bisher im Stadion.

✅ **Prüfung HO behoben am 2.12.** (siehe `_konsistenzpruefung.md`): Jedes neue Angebot, Verfahren oder jede neue Karte geht wieder als Fenster auf. Reine Hinweise wie die Trainerkarte stehen nur in der Post. In der Aufstellung hat jeder Bereich einen kleinen AUTO-Schalter in der Überschrift.

✅ **Teil 4 gebaut am 2.12.: Trainerstab** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Wie ein Mannschaftsumfeld: das Wappen in der Mitte mit Gehältern und Plätzen fürs Einzeltraining.
- Rundherum hat jeder der 16 Plätze eine Kachel: Rolle mit Bild, Name, Qualität, Gehalt und Vertrag, dazu Verlängern und Entlassen.
- Freie Plätze sind gestrichelt und haben „Besetzen“. Eine fehlende Pflichtrolle ist rot umrandet.
- Der Markt der vereinslosen Mitarbeiter ist ein Fenster, gefiltert nach der Rolle, wenn man über „Besetzen“ kommt. Nach dem Einstellen schließt es.
- Was eine Rolle bewirkt, steht im Hinweis der Kachel.

✅ **Teil 3 gebaut am 2.12.: Transfers** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Kopf mit Transferfenster und Kader. Dazu Knöpfe für Angebote (Ereignisfenster), deine Transferliste, Wechselwünsche, Berater und Suchauftrag, jeweils als Fenster und nur, wenn es etwas zu zeigen gibt.
- Links Filter und Trefferliste, die Liste scrollt für sich.
- Rechts die Karte des gewählten Spielers, eingebettet (`spielerHtml(id,true)`): Klick auf eine Zeile wählt ihn, das Kreuz hebt die Wahl auf.
- Dabei behoben: Der geschätzte Marktwert fremder Spieler (`wertSicht`) rechnete bei echten Spielern die Stärke-Schätzung und den echten Marktwert doppelt. Schlotterbeck zeigte 150 Mio. € statt 55 Mio. €. Zum Start gilt jetzt der echte Wert als öffentliche Schätzung.

✅ **Teil 2 gebaut am 2.12.: Büro** (popolupo, vorläufig, Bildschirmfoto bei 1280×720):
- Zwei Spalten, die Seite scrollt nicht.
  - Links Trainerkarte (Gesicht, Lizenzweg, Aufgaben), nächstes Spiel mit Woche und Ausblick, Posteingang mit offenen Entscheidungen.
  - Rechts die Kachelwand mit acht Kacheln je Reihe (drei Reihen) und drei schmale Felder: Tabelle (Platz, Punkte), Vorstand (Vertrauen, Ziel), Mannschaft.
- Die Entscheidungen gehen als Fenster auf (W5c5). Darum hängt unter der Wand nichts mehr.
- Offen aus der Studie: Kasse mit Eintrittsregler im Kopf, anpassbare Kachelwand, Leiste mit weiteren Funktionen.

✅ **Teil 1 gebaut am 2.12.: Aufstellung und Taktik** (popolupo, vorläufig, Bildschirmfotos bei 1280×720):
- Kopf: nächstes Spiel mit Wappen des Gegners, „AUTO: Co-Trainer stellt auf“ als Schalter (über die vorhandene Automatik der Lernstufen, `lizenzAuto`), „Beste Elf“, dazu Fenster für Schützen, Erklärung (Umsetzung, Vertrautheit, Bank) und den Vorschlag des Co-Trainers.
- Drei Spalten, die Seite scrollt nicht, jede Spalte für sich:
  - links die Startelf als kompakte Liste (Platz, Rolle, Spieler), darunter Bank und „Nicht im Kader“ mit Stärke und Frische, zum Ziehen;
  - Mitte das Spielfeld zum Ziehen und der Vergleich mit dem Gegner;
  - rechts die zehn Formationen als kleine Bilder, Ausrichtung, Einsatz, Spielweise und Einstellung als Schalter.
- Gesperrtes erscheint als Wert mit Schloss, ohne graue Auswahl.
- Die vier Kacheln oben und die langen Hinweistexte sind weg. Taktiktafel mit Laufwegen und die Stärke je Mannschaftsteil folgen später.
- Die UI-Tests nutzen jetzt `[data-form]`, `[data-tac]`, `[data-ein]`, `[data-stil]`, `[data-einst]` und „Beste Elf“.

- Jede Ansicht wird als fester Bildschirm entworfen: Kopf (Vereinsschild), darunter zwei oder drei Zonen nebeneinander (zum Beispiel Liste, Bild, Bedienung), unten höchstens eine Leiste mit Knöpfen. Ziel: bei 1280×720 keine Scrollleiste der Seite.
- **Reihenfolge nach Schwere:** Aufstellung und Taktik (der Nutzer hat sie genannt), Büro, Transfers, Trainerstab, Sponsoren, Kabine, Training, danach die übrigen.
- **Aufstellung und Taktik:** ein Bildschirm. Links die Elf und die Bank als kompakte Liste (Position, Name, Stärke, Form, Frische als Symbole), in der Mitte das Spielfeld zum Ziehen, rechts die Formation als kleine Bilder, Ausrichtung, Einsatz und Spielstil als große Schalter, AUTO und „Beste Elf“. Rollen, Schützen und Gegneranalyse als eigene Fenster.
- **Training:** Zeilen je Bereich mit Symbol und Intensität in Punkten (0 bis 3) und AUTO. Die Wochenvorlage als Leiste mit sieben Tagen. Einzeltraining in der Spielerkarte.
- **Transfers:** Suche und Liste links, die Karte des gewählten Spielers rechts, Angebote als Fenster.
- **Trainerstab:** wie ein Mannschaftsumfeld, das Wappen in der Mitte, rundherum je Rolle eine Bildkachel mit Name, Stärke, Gehalt.
- **Sponsoren, Kabine, Büro:** bisherige Karten zu wenigen Zonen zusammenfassen, Nebensächliches in Fenster.
- **Prüfung:** Claude misst je Ansicht die Höhe in 1280×720 und 1920×1080 (Ziel 1,0) und macht Bildschirmfotos.

## 10. Anregungen aus der BMH-Rezension (Link des Nutzers, 1.12.)

Quelle: produkt-rezensionen.blogspot.com, „Bundesliga Manager Hattrick (BMH)“, Februar 2014, mit 23 Bildschirmfotos. Nur Muster, kein Nachbau von Grafiken, Aufteilung oder Symbolen.

- **Hauptbildschirm auf einer Seite** (Bildschirmfoto „Menü, Hauptmenü“):
  - Oben eine Leiste mit Abreißkalender, Kontostand mit Geldbündel und dem Eintrittspreis direkt als Regler, Vereinsname, einem Meldungsfeld, Trainergesicht, Wappen und einem Computer-Symbol für die Automatik.
  - Rechts ein großer Knopf „Anstoß“.
  - Darunter drei Reihen mit je neun kleinen, gleich großen Bildkacheln (Bild und ein Wort).
  - Ganz unten eine Leiste mit allen Funktionen als kleine Symbole.
- **Selbst gestaltbar:** Laut Rezension lassen sich alle Schaltflächen frei bewegen. Funktionen kommen aus der unteren Leiste auf den Hauptbildschirm, unerwünschte wandern in den Papierkorb. Beispiel aus dem Text: Stärke und Tabellenplatz des eigenen Teams und des nächsten Gegners direkt auf den Hauptbildschirm legen.
  - Für uns: Die Kachelwand ist anpassbar (Kacheln verschieben, ausblenden, aus einer Leiste wieder holen). Zusätzlich gibt es kleine Info-Kacheln: nächster Gegner mit Stärke und Platz, Form der letzten Spiele als Punkte, Kasse mit Eintrittspreis.
- **Automatik überall:** Die Rezension lobt, dass es „stets die Wahl zwischen automatischen und manuellen Einstellungen“ gibt, etwa beim Training für Team und Einzelspieler, beim Auswechseln und bei der besten Elf (Computer-Symbol). Das stützt Leitlinie 9 (AUTO je Bereich).
- **Start:** Beim Start „ertönt die nostalgische Musik“ (stützt W5c9). Bei der Vereinswahl wählt man auch Startliga und Stärke des Teams, der Schwierigkeitsgrad hat zehn Stufen mit klar beschriebenen Folgen (Entwicklung der Spieler, Sponsorengeld, Zuschauer bei Misserfolg).
- **Umfeld als Bild:** Jugend, Arzt und Physio mit Geld fördern und die Wirkung sehen (Nachwuchsspieler, weniger Verletzungen). Bei uns: Trainerstab und Anlagen als Bildkacheln rund um das Wappen (W5c13).
- **Stadion und Umgebung wachsen sichtbar:** Fanshops, Imbiss, Restaurant, Vereinsheim, Parkplatz und Straßenanbindung in drei Stufen. Bei uns: Stadionbild, das mit jedem Ausbau wächst (Anlagen aus K26 als Bildteile).
- **Spiel:** Blick von der Haupttribüne auf eine große Anzeigetafel, Szene für Szene mit kurzen Texten, dazu Raunen und Jubel. Unser Live-Spiel hat Anzeigetafel und Klang schon, die Szenen sind ein späterer Schritt.
- **Bilanz:** Prognose und tatsächliche Werte im Vergleich zur Vorperiode, auf einer Seite.


## 11. Rückmeldung des Nutzers, Runde 4 (2.12., Look-Studie „Bildschirme“, Version 3)

Der Nutzer: „Sonst gefällt das schon sehr.“ Die Studie ist nachgezogen (Version 4, `konzepte/look-hell/bildschirme.html`). Die Punkte gelten auch für das Spiel:

- **N35 Kein Eintritt im Kopf.** „Euro bei Eintritt, nett, ich weiß nicht, ob das optimal ist, das auf der Startseite ‚täglich‘ anzufassen. Dass es gleich Fans ist, ist sehr ungünstig: Wie viele Fans kommen, weiß man erst nach dem letzten Spiel. Darf gern unter Stadion oder Finanzen auftauchen, aber nicht auf der Startseite.“
  - Der Kopf zeigt die Kasse und darunter das Transferbudget.
  - Der Eintrittspreis steht nur in den Finanzen (Teil 9 hat ihn dort) und darf im Stadion stehen, ohne Vorschau der Zuschauerzahl als feste Zahl.
  - Der offene Punkt „Kasse mit Eintrittsregler im Kopf“ aus Teil 2 entfällt.
- **N36 Form ohne Zusatz.** „Form finde ich gut, Testspiele in Klammern ist verwirrend.“ Die Form zeigt die letzten fünf Pflichtspiele. Vor dem ersten Pflichtspiel fehlt die Zeile.
- **N37 Ausblick über vier Wochen.** „Kalender mit mehreren Wochen ist super, aber die Formatierung geht noch besser: ‚in 1, 2, 3, 4 Wochen‘ steht unter den Feldern, und wer oder was steht dann im Feld.“
  - Jedes Feld hat den Zeitpunkt oben als Kopfzeile („in 1 Woche“ bis „in 4 Wochen“).
  - Darunter stehen das Wappen (beim Pokal das Pokalsymbol), der Gegner und klein der Ort („zu Hause“, „auswärts“, „Pokal, auswärts“).
  - Eine Woche ohne Spiel ist gestrichelt und nennt den Grund (Länderspiele, Winterpause, Sommerpause).
  - Im Spiel betrifft das die Zeilen „ab 8.7. kein Spiel“ unter der Woche im Büro.
- **N38 Lizenzweg ab Pro weg.** „Das Aufstiegsfeld, also wann man welche Lizenz hat, muss dann ab Pro verschwinden.“ Mit der Pro-Lizenz (oder ohne Lernstufen) entfällt das Feld mit Stufen und Aufgaben. Der Platz geht an das nächste Feld.
- **N39 „Tag beenden“ nur im Büro.** „Tag beenden nur auf der Startseite, nicht unter Taktik.“
  - Auf allen anderen Bildschirmen zeigt der Kopf keinen „Tag beenden“-Knopf, nur „Büro“ (zurück) und den Titel.
  - Folge für die Tests: Wer `header .go` klickt, muss vorher ins Büro (`tab('buero')`). Der Alpha-Check macht das schon.
- **N40 Trainerstab-Bild.** „Die Trainer sehen aus, als würden sie gelbe Boxhandschuhe tragen.“ Gemeint ist `bilder/kacheln/stab.webp`. Bitte neu erzeugen: zwei Trainer mit Klemmbrett und Pfeife, Hände frei oder mit Stift, keine Handschuhe. Bis dahin zeigt die Kachel die Zeichnung (`stab` aus `KACHELBILDER` nehmen).
- **N41 „Medizin“ statt „Ärzte“.** „Ärzte in medizinische Abteilung umbenennen (ist zu lang, dann anders, Ärzte klingt aber doof).“ Kachel und Titel heißen „Medizin“. Die interne Ansicht `aerzte` darf bleiben.
- **N42 Fans mit mehr als einem Schal.** „Fans braucht mehr als einen Schal, im Zweifel ein anderes Modell nehmen.“
  - Die Studie zeichnet jetzt eine Kurve: drei Fans vorn, zwei dahinter, ein hochgehaltener Schal, eine Fahne, eine Faust und Konfetti.
  - Für das Spiel ein Kachelbild `bilder/kacheln/fans.webp` im Stil der anderen (Kurve mit Fahnen und Schals), sonst diese Zeichnung.
- **N43 Presse und Zeitung in einer Kachel.** „Presse und Zeitung lieber in einer Kachel?“ Ja.
  - Die Studie hat eine Kachel „Medien“, freigewordener Platz: Testspiele.
  - Im Spiel gibt es schon nur die Kachel „Presse“. Sie heißt künftig „Medien“ und führt zu Pressekonferenz, Interviews und Zeitung (Schlagzeilen der Ballwoche, Gerüchteküche). Die Post bleibt eigene Kachel.

### W5c14 Runde 4 (N35 bis N43), Priorität 1, klein

✅ **Teil 1 gebaut am 3.12.** (popolupo, vorläufig, Bildschirmfotos bei 1280×720):
- N39: „Tag beenden“ steht nur im Büro. Die Tests wechseln vorher ins Büro und schließen offene Entscheidungen (`tests/vor-tag-ende.js`).
- N35: Unter dem Kontostand steht das Transferbudget. Im Kopf ist kein Eintrittspreis.
- N41, N43: Die Kacheln heißen „Medizin“ und „Medien“. Die Seite Medien hat jetzt eine Zeitung mit den Schlagzeilen über deinen Verein (Ballwoche, Tagesblitz …) neben Pressekonferenz und Gerüchten.
- N37: Jedes Feld im Ausblick hat „in 1 Woche“ bis „in 4 Wochen“ oben, darunter Wappen (Pokal: Pokal), Gegner und Ort. Eine Woche ohne Pflichtspiel ist gestrichelt und nennt den Grund.
- N38: Der Lizenzweg verschwindet mit der Pro-Lizenz.
- N36: Im Feld „nächstes Spiel“ steht die Form der letzten fünf Ligaspiele als S, U, N. Testspiele zählen nicht, vor dem ersten Ligaspiel fehlt die Zeile.
- N40: Die Kachel Trainerstab zeigt wieder die Zeichnung, bis ein neues Bild erzeugt ist. N42 (Fans) folgt mit den Bildern.
- T35.5: Die Startelf ist eine Liste von Zeilen wie die Bank, mit ganzer Stärke wie auf dem Spielfeld. Platz anklicken, dann einen Spieler (oder umgekehrt, oder ziehen); zwei Plätze nacheinander tauschen. Auf fremder Position steht ⚠ mit der Stärke dort im Hinweis.
- Dazu aus Lauf 35: T35.1 bis T35.4 (Tests), T35.6 („0 von 3 Aufgaben, frei wählbar aus 4“), T35.7 („Vorstand“ statt „Vorstand und Ziel“), Kaderstärke ohne Kommastellen.

Reihenfolge: N39 (Tag beenden), N35 (Kopf), N41 und N43 (Namen), N37 (Ausblick), N38 (Lizenzweg), N36 (Form), danach die Bilder N40 und N42. Die Studie zeigt den gewünschten Stand für den Kopf, den Ausblick und die Kacheln.
