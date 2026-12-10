# K35e – Eine Oberfläche aus einem Guss (Welle 5e)

Stand 4.12.2026, Claude. Grundlage: Rückmeldung des Nutzers vom 4.12. und ein Messlauf auf popolupo-alpha ebf06a9 (`konzepte/_design-audit.js`, 1280×720, Werder Bremen, erste Lizenz). Bau: popolupo. Test: Claude.

## 1. Rückmeldung (N87 bis N96)

- **N87 Hauptknopf:** Ist „Weiter“ auf jeder Unterseite an derselben Stelle und in derselben Farbe?
- **N88 Schließen:** Ist das ✕ für „zurück“ überall an derselben Stelle?
- **N89 Gestaltung:** Sind die übrigen Bauteile gleich? Sind Daten und Fakten, die man nicht ändern kann, überall gleich gesetzt?
- **N90 Bedienelemente:** Fällt eine Auswahl auf, wenn man sie ändern kann und noch nicht geändert hat? Und wenn sie schon geändert ist?
- **N91 Piktogramme:** Ist Text, wo möglich, durch Piktogramme ersetzt?
- **N92 „Tag beenden“:** Stimmt der Name? Oder besser „Zum Anpfiff“ oder „Woche beenden“?
- **N93 Doppelte Daten:** Dieselben Angaben stehen an vielen Stellen.
- **N94 Post:** Gelesene Nachrichten soll man löschen können (Papierkorb).
- **N95 Erste Lizenz:** so viel wie möglich grau. Nachwuchs, Amateure, Fanartikel und Stadionausbau kommen erst nach dem ersten Aufstieg der Lizenz.
- **N96 Kopf:** Speichern und Einstellungen sehen wieder aus wie Kacheln.
- **Fehler aus dem Bild des Nutzers:** In der Post steht „Klassenerhalt (Platz 13 oder besser)“, auf dem gelben Zettel daneben „(Platz 3 oder besser)“. Auf ebf06a9 gibt es diesen Zettel nicht mehr (der Text „Erstes Pflichtspiel:“ kommt im Code nicht vor), nachstellen ließ es sich darum nicht. Vermutlich wurde die „1“ am rechten Rand abgeschnitten, weil die Zeile genau dort umbricht. Regel R3 deckt das ab: Zahlen nie trennen, nichts abschneiden.

## 2. Befund (gemessen und aus den Bildschirmfotos von Lauf 38)

| Punkt | Stand ebf06a9 |
|---|---|
| ✕ Schließen | ✅ In allen vier gemessenen Fenstern (Lizenz, Spielerkarte, Trainervertrag, Sponsorentag) gleich: oben rechts, 42×34, dunkelblau ohne Fläche. Es ist nicht rot. |
| Hauptknopf im Einstieg und bei Co-Trainer und Tour | ✅ unten rechts, gelb, mit ▶ („Weiter ▶“, „Anpfiff!“, „Verstanden“) |
| Hauptknopf in Angebot, Bauantrag, Vorstand, Post, Hauptquest | ❌ unten **links** („Bieten“, „Bauen lassen“, „🤝 Einverstanden“). Beim Präsidenten steht „Später reden“ (ein Nebenknopf) unten rechts, wo sonst der Hauptknopf steht. |
| Auswahllisten und Zahlenfelder | ❌ noch in Kader, Aufstellung, Taktik, Training, Kabine, Spielplan, Testspiele, Verträge, Finanzen (Schieberegler) und im Vertragsteil der Spielerkarte. Sie haben einen blassen Rand (#c6d5e2) auf Weiß, fallen also kaum auf. Ob ein Wert schon geändert wurde, sieht man nicht. |
| Kopf | ❌ Post, Speichern und Einstellungen stehen als kleine Kacheln mit Rahmen rechts oben (N96) |
| Kachelleiste | ⚠ Die Kachel „Tabelle“ heißt in der Leiste nur „1“ (der Tabellenplatz steht statt des Namens). |
| „Tag beenden“ | ⚠ Der Knopf zeigt „Tag beenden ▶ weiter bis Mo 6.7.“. Er beendet also nicht den Tag, sondern springt bis zum nächsten Halt (`fenster.js`, K01). Name und Wirkung passen nicht zusammen. |
| Erste Lizenz | ⚠ Gesperrt und blass: Training, Trainerstab, Testspiele, Transfers, Verträge, Sponsoren, Stadion, Fans, Medien. Offen: Kader, Aufstellung, Taktik, Kabine, Medizin, Tabelle, Spielplan, DFB-Pokal, **Europapokal** (auch für einen Zweitligisten), Statistik, **Finanzen**, Vorstand, Post, Zuhause, U19. |
| Ziel des Vorstands | ❌ steht an fünf Stellen: Zeitung, Post, Vorstand-Kachel, Saisonziel-Karte, Saisonnachricht. |

## 3. Regeln für jede Ansicht und jedes Fenster

- **R1 Hauptknopf:**
  - Immer unten rechts im Fenster, gelb (`--signal`), 44 px hoch, mit Symbol (▶, 🤝, 🏗️ …).
  - Je Fenster genau einer.
  - Nebenknöpfe („Doch nicht“, „Später“, „Lieber nicht“) links daneben, weiß mit Rand.
  - Gesperrt heißt blass, mit dem Grund daneben als Symbol und Zahl, zum Beispiel „🪙 fehlen 5,2 Mio €“.
- **R2 Schließen:** ✕ oben rechts, so wie es jetzt ist. Im Einstieg bleibt „◀ Zurück“ oben links, weil es dort ein Schritt zurück ist und kein Schließen.
- **R3 Fakten:**
  - Was man nicht ändern kann, ist reiner Text ohne Rahmen, Zahlen rechtsbündig mit Einheit.
  - Überall dieselben Formate: 1,23 Mio €, 500 Tsd €, Sa 22.8., Platz 13.
  - Zahlen werden nie getrennt, nichts wird abgeschnitten (Zettel-Fehler oben).
- **R4 Was man ändern kann:**
  - Keine nackten Auswahllisten und Zahlenfelder. Stattdessen Knöpfe zum Antippen (wie Lernziel und Kaderrolle seit Lauf 38) oder ein Regler mit − und +.
  - **Noch nicht geändert:** gestrichelter gelber Rand und das Wort „Vorschlag“ klein darunter.
  - **Geändert:** voller gelber Rand und ein Punkt ● am Wert. Ein Klick auf ↺ stellt den Vorschlag wieder her.
  - Gesperrt (Lizenz): blass mit 🔒 und der Lizenz.
- **R5 Piktogramme:** Leitlinie 12 gilt weiter. Neu für Knöpfe: ein Symbol plus höchstens zwei Wörter.
- **R6 „Tag beenden“ wird „Weiter“** (N92). Der Knopf heißt, was er tut, mit dem Ziel als kleine Zeile:
  - **normaler Tag:** „Weiter ▶“, darunter „bis Mo 6.7. · Trainingsauftakt“;
  - **Spieltag:** „⚽ Zum Anpfiff“;
  - **Termin, der wartet** (Zielgespräch, Vertrag läuft aus): „Weiter ▶“, darunter „bis morgen · 🤝 Zielgespräch“.
  - „Woche beenden“ passt nicht, weil die Halte nicht wöchentlich kommen. Die Tour (K35c) und `ui-zwei-saisons` sprechen den Knopf über `header .go` an, daran ändert sich nichts.
- **R7 Jede Angabe hat ein Zuhause** (N93):
  - Das Ziel des Vorstands steht nur beim Vorstand. Woanders steht 🎯 mit „Platz 13“, und ein Klick führt hin.
  - Die Zeitung darf es einmal zum Einstieg melden, die Post nicht noch einmal.
  - Dasselbe gilt für Kontostand (Kopf), Tabellenplatz (Tabelle) und nächstes Spiel (Spielplan).
  - Claude prüft bei jedem Lauf, ob das Ziel mehr als zweimal sichtbar ist.
- **R8 Post** (N94):
  - Gelesene Nachrichten bekommen rechts ein 🗑.
  - Oben steht „🗑 Gelesene löschen“.
  - Nachrichten mit offener Entscheidung kann man erst löschen, wenn sie erledigt sind.
- **R9 Kopf** (N96): Post, Speichern und Einstellungen werden runde Symbolknöpfe, 36 px, ohne Kachelrahmen. Die Kachelleiste enthält nur Bereiche des Vereins.
- **R10 Erste Lizenz so grau wie möglich** (N95):

| Lizenz | offen |
|---|---|
| Teamleiter | Kader, Aufstellung, Taktik, Kabine (ansehen), Medizin, Tabelle, Spielplan, DFB-Pokal, Vorstand, Post, Zuhause |
| neu grau bis C-Lizenz | Statistik, Finanzen (es gibt nichts zu entscheiden), Europapokal (nur offen, wenn der Verein dort spielt) |
| wie bisher ab C bis Pro | Training, Trainerstab, Testspiele, Transfers, Verträge, Sponsoren, Fans, Medien, Nachwuchs (U19), Zweite Mannschaft, Stadionausbau |
| neu als eigener Lizenzbereich | Fanartikel (Fanshop in `js/marketing.js`, heute ohne eigene Sperre) ab B-Lizenz, zusammen mit Nachwuchs und Zweiter |

- Nachwuchs, Amateure, Fanartikel und Stadionausbau kommen damit alle erst nach dem ersten Aufstieg (N95). Bisher gilt: Nachwuchs und Zweite ab B-Lizenz, Stadionausbau ab Pro-Lizenz. Ob sie früher kommen sollen (gleich ab C), entscheidet der Nutzer, siehe §6.

## 4. Pakete (Welle 5e)

| Paket | Inhalt | Priorität |
|---|---|---|
| W5e1 Hauptknopf überall unten rechts | R1, alle Fenster (Angebot, Bauantrag, Vorstand, Post, Hauptquest, Präsident) | 1 |
| W5e2 Bedienelemente | R4: Auswahllisten und Zahlenfelder durch Knöpfe und Regler ersetzen, Vorschlag gestrichelt, geändert mit Punkt. Nachtrag 10.12. (popolupo, T41.5): Geldfelder mit `data-spanne` bekommen einen Schieberegler unter „− Wert +“, mit sichtbarem Minimum und Maximum. Die Spanne kommt aus dem Vorschlag (`spanneUm`), das Zahlenfeld bleibt die Quelle. | 1 |
| W5e3 „Weiter“ statt „Tag beenden“ | R6 | 1 |
| W5e4 Erste Lizenz grau | R10, Fanartikel als Bereich | 1 |
| W5e5 Kopf | R9, Kachel „Tabelle“ richtig beschriften | 1 |
| W5e6 Post mit Papierkorb | R8 | 1 |
| W5e7 Jede Angabe ein Zuhause | R7, zuerst das Ziel des Vorstands | 2 |
| W5e8 Fakten und Formate | R3 einheitlich, kein Abschneiden | 2 |

Reihenfolge: W5e1, W5e3, W5e5 und W5e6 sind klein und sofort sichtbar, dann W5e4 und W5e2. W5d12 („Text weg“) gilt weiter für alles.

## 5. Tests (Claude)

- `konzepte/_design-audit.js` läuft bei jedem Lauf. Es misst:
  - Lage, Farbe und Größe von Haupt- und Schließen-Knöpfen in allen Ansichten und Fenstern;
  - die verbliebenen Auswahllisten und Zahlenfelder;
  - Kopf und Kachelleiste.
- Neu dazu: Wie oft das Ziel des Vorstands auf einmal sichtbar ist, und welche Kacheln mit der ersten Lizenz offen sind.

## 6. Offen für den Nutzer (nicht blockierend)

- Nachwuchs, Zweite Mannschaft und Fanartikel ab B-Lizenz, Stadionausbau ab Pro-Lizenz, wie bisher? Oder alles schon ab C-Lizenz? Vorschlag: so lassen, die erste Lizenz wird trotzdem deutlich grauer.

## 7. Stand des Baus (popolupo, 4.12.2026, vorläufig)

Alle Pakete W5e1 bis W5e8 sind gebaut, Commits 3728480 bis 7a782bc auf `mitarbeit/popolupo-w5c-daten` und `mitarbeit/popolupo-alpha`. Einzelheiten stehen im Entwicklungsprotokoll (Changelog 4.12.).

- **§6:** so gelassen wie vorgeschlagen. Nachwuchs und Zweite kommen ab B, Stadionausbau ab Pro. Fanartikel sind über Marketing (B) und Fanshop-Bau (Pro) schon gesperrt.
- **R4:**
  - Ein Bauteil für alle Auswahllisten (`wahlAufbauen` in `js/regler.js`).
  - Vorschläge (`data-vorschlag`) gibt es bisher für Rollen, Kapitän und Eintrittspreis. Weitere Stellen bekommen ihn, sobald es dort einen klaren Vorschlag gibt, zum Beispiel Vertragslaufzeit oder Trainingsvorlage.
- **R7:** Das offene Zielgespräch zeigt das Ziel weiter ausführlich, auch wenn es in der Post steht. Es ist das Gespräch mit dem Vorstand selbst.
- **R3:** Einheitlich ist bisher nur das Umbruchverbot zwischen Zahl und Einheit (`fmt`). „Reiner Text ohne Rahmen, rechtsbündig“ für alle Fakten ist noch nicht durchgesehen.
- **Tests:** Node-Tests sind nicht gelaufen. Bitte `_design-audit.js` laufen lassen. Für R1 sollte es jetzt in allen gemessenen Fenstern den Hauptknopf rechts finden.

## 8. Nachtrag 10.12.2026 (popolupo)

- **R1, automatisch geprüft:** Ein Messskript öffnet jedes Ereignis einer ganzen Saison (FCB und RWE) und dazu die wichtigsten Fenster:
  - Spielerkarte eigen und fremd, Gespräch, Einstellungen, Menü und Stab-Markt;
  - Rücktritt, Neues Spiel, Karriere-Abschluss, Lizenz, Bauantrag und Zuhause;
  - Vorbericht, Saisonbilanz und Jobangebote.

  Es meldet jeden Hauptknopf (`.go`), hinter dem noch ein Knopf steht oder der nicht rechts sitzt.
  - **Ergebnis:** Nach den Änderungen vom 10.12. sitzt der Hauptknopf überall rechts.
  - **Geändert:** „Doch nicht“ statt „Abbrechen“ bei Laden, Neuem Spiel und Rücktritt. „Laden und ersetzen“ ist jetzt der gelbe Hauptknopf. In der Saisonbilanz steht „Später“ links. Im Vorbericht ist die Reihe rechtsbündig.
  - **Ausnahme mit Absicht:** Im Zielgespräch stehen die Antworten als Liste untereinander, die Zusage oben. Das ist eine Antwortwahl und keine Knopfreihe.
- **Kopf:** Er bleibt bei 1280 px einzeilig. Der Vereinsblock bricht zuerst seine Unterzeile um. Vorher rutschten bei FCB, BMG und B04 die Symbole rechts oben in eine zweite Zeile, sobald der 💡-Knopf da war. Dann rollten alle Ansichten.
- **R4:** Einen Vorschlag haben jetzt auch die Vertragslaufzeit (`vtLaufzeitVorschlag`) und die Felder in js/vertraege.js, nicht nur Rollen, Kapitän und Eintrittspreis.
- **Barrierefreiheit:** Kein Knopf, Kästchen, Regler und keine Liste ohne Namen gefunden. Geprüft in allen 22 Ansichten sowie in Spielerkarte, Gespräch, Einstellungen, Menü, Stab-Markt und Lizenz.
