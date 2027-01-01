# K47 Live-Spiel auf einem Bildschirm

Stand 1.1.2027, Claude. **Gebaut wird von popolupo** (Wunsch des Nutzers), Claude testet und führt zusammen. Zweig: `mitarbeit/popolupo-k47-live`. Alles vorläufig, bis der Nutzer getestet hat.

## 1. Anlass

Der Nutzer nach dem Spielen mit der Android-App (27.12.2026):

> „Das Spiel selber ist immer noch komisch durch diese zig Reiter – man hat nie das Gefühl, die Kontrolle über das Spiel selbst zu haben, es gibt 1000 Knöpfe, die man nicht spontan auswählen kann – das ganze Konzept muss anders.“

Den Entwurf unten hat er gesehen und gesagt: „Schreib die Aufgaben in den Plan, lass es popolupo machen.“

## 2. Befund (Stand fd54645)

- Das Live-Spiel hat **6 Reiter**: Spiel, Wechsel, Taktik, Zurufe, Statistik, Konferenz (`LV_TABS`, js/live.js).
- Die Zahl der sichtbaren Knöpfe hängt am Reiter. Ohne die Leiste unten sind es: Spiel 1, Wechsel 16, Taktik 25, Zurufe 27 (gezählt auf 412 × 915).
- Was man im Spiel am häufigsten will, liegt in verschiedenen Reitern:
  - Ausrichtung unter „Taktik“, zwischen 10 Grundordnungen, Einsatz und Spielstil;
  - Zurufe unter „Zurufe“ zusammen mit Lob und Kritik für jeden Spieler;
  - Wechsel unter „Wechsel“.
- Wer im Reiter Taktik ist, sieht das Spiel nicht mehr. Auf dem Handy stehen die Reiter in zwei Zeilen.
- **Schon gut, bleibt:**
  - die Ereigniskarte bei Tor, Rot und Verletzung mit Wechselvorschlag (`liveVorschlag`, `liveEreignisKarte`);
  - Halbzeit und Elfmeterschießen als eigene Karte;
  - die Druckleiste;
  - Wechsel mit Rückfrage;
  - Lernstufen-Sperren (`darf`, `lzAus`);
  - Tribüne nach Rot für den Trainer.

## 3. Ziel

Ein Bildschirm, keine Reiter. Das Spiel ist immer zu sehen. Was man spontan braucht, ist mit einem Tipp da, mit dem Daumen erreichbar. In wichtigen Momenten fragt der Co-Trainer, und man entscheidet mit einem Tipp. Alles Feine liegt unter „Mehr“. Für große Umbauten ist die Halbzeit da.

Entwurf: `konzepte/look-hell/live-ein-bildschirm.html` (412 × 915; nur eine Skizze, Namen und Werte sind Platzhalter).

```
┌ Tafel: Heim 1:1 Gast, Minute ─────────────┐
│ Druckleiste                               │
├ Spielgeschehen ───────────────────────────┤
│ letzte Ereignisse (3–5), „Alle Ereignisse“│
│ [Moment: Co-Trainer-Vorschlag / Ereignis] │
│ (Halbzeit- und Elfmeterkarte hier)        │
├ Bedienleiste (fest unten) ────────────────┤
│ Ausrichtung  [SD][D][A][O][SO]            │
│ Zuruf        [..][..][..]                 │
│ [⇄ Wechsel 2 von 5]   [⚙ Mehr]            │
│ [⏸/▶]   Tempo · Zum Abpfiff      [⏩]      │
└───────────────────────────────────────────┘
```

**Maß:** Im normalen Spielverlauf sind höchstens **12 Bedienelemente** zu sehen, Leiste und Moment zusammengezählt. Auf 412 × 915 und 1280 × 720 ist alles ohne Scrollen erreichbar.

## 4. Entscheidungen (Claude, vorläufig)

1. **Wörter bleiben die des Spiels:**
   - Ausrichtung: Sehr defensiv, Defensiv, Ausgewogen, Offensiv, Sehr offensiv.
   - Zurufe: `ZURUF_TEXT`.
   - Der erste Entwurf hatte andere Wörter („Mauern“ ist schon ein Spielstil). Ein Wort je Sache gilt weiter (W5g).
2. **Ausrichtung als Regler**, ein Tipp wirkt, wie heute `liveTaktik('aus',…)`. Mit der Lernstufe `ausrichtung3` (ab Stufe 1) sind nur drei Stufen da, mit `ausrichtung5` (ab Stufe 3) fünf.
3. **Zurufe nach Lage:** höchstens 3 Knöpfe aus `ZURUFE`.
   - „Zeit schinden!“ erscheint nur bei Führung und nimmt dann den Platz von „Druck machen!“ ein. Bei Rückstand gibt es kein „Zeit schinden!“.
   - Ein laufender Zuruf ist markiert und zeigt, bis wann er wirkt (wie `liveFeldRufe`).
   - Lob und Kritik für einzelne Spieler wandern nach „Mehr“.
4. **Co-Trainer-Momente** erweitern `liveVorschlag`. Jeder Moment hat einen Vorschlag und zwei Knöpfe: „Machen“ und „Lassen“.
   - **Zeitlupe statt Anhalten** (Wunsch des Nutzers, 1.1.2027): Kommt ein Moment, läuft das Spiel weiter, aber langsamer. Nach einer Antwort oder nach ein paar Spielminuten ohne Antwort läuft es wieder im gewählten Tempo.
   - Unter Mehr → Optionen lässt sich einstellen, dass das Spiel einfach im Tempo weiterläuft.
   - Tor, Rot, Verletzung und Elfmeter halten weiter an wie heute (`liveEinst().anhalten`).
5. **Wechsel und Mehr sind Blätter**, keine Reiter. Sie gleiten von unten über die Leiste. Das Spielgeschehen oben bleibt sichtbar, das Spiel hält an, solange ein Blatt offen ist (wie heute beim Wechseln). Zu gehen sie mit ✕, Escape oder der Zurück-Taste (`appZurueck` in js/handy.js kennt Fenster mit ✕ schon).
6. **Statistik und Konferenz** stehen unter „Mehr“, nicht mehr als Reiter.
7. **Am Computer** (ab etwa 900 px Breite) steht die Bedienleiste rechts neben dem Spielgeschehen statt darunter.

## 5. Aufgaben für popolupo

Reihenfolge nach Nummer. Nach jeder Aufgabe committen und pushen. Claude testet jeweils den Stand des Zweigs.

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| **W47.1** | **Gerüst ohne Reiter.** `LV_TABS`, `liveTab` und die Reiterzeile fallen weg. `liveRender` zeichnet Tafel, Druckleiste, Spielgeschehen und Bedienleiste. Im Spielgeschehen stehen die letzten 3–5 Ereignisse (wie `liveTicker`), darunter „Alle Ereignisse“ zum Aufklappen, darunter der Moment. Ereigniskarte, Halbzeit (`liveHalbzeit`) und Elfmeter (`liveElfmeter`) erscheinen an dieser Stelle. Die Fokus-Rettung in `liveRender` bleibt. | Kein `lv-tab-*` mehr im Code. Das Live-Spiel startet, läuft, hält bei Ereignissen an und endet wie bisher. |
| **W47.2** | **Ausrichtung als Regler** in der Leiste, 3 oder 5 Stufen nach Lernstufe (§4 Nr. 2). Die aktive Stufe ist markiert (`aria-pressed`). Die Meldung „gilt ab sofort“ oder „greift ab der x. Minute“ steht wie heute in `lv-meldung`. | Ein Tipp ändert `G.plan` wie `liveTaktik('aus',…)`. Die Sperren aus `darf` und `lzAus` greifen. |
| **W47.3** | **Zurufe nach Lage** (§4 Nr. 3): höchstens 3 Knöpfe, „Zeit schinden!“ nur bei Führung, der laufende Zuruf ist markiert. Auf der Tribüne sind die Zurufe gesperrt, mit `TRIBUENE_TEXT` als Hinweis. | Dieselbe Wirkung wie `liveZuruf`, Abnutzung wie bisher. |
| **W47.4** | **Wechsel-Knopf und Wechsel-Blatt.** Der Knopf zeigt „⇄ Wechsel“ und „x von y übrig“ (`liveWechselRest`). Das Blatt enthält den heutigen Inhalt von `liveElf()`: Spieler vom Platz, Bank, Rückfrage „X kommt für Y. Sicher?“. Die Spieler auf dem Platz sind nach Frische sortiert, die Müdesten oben, Gelb markiert. | Wechseln geht mit höchstens 3 Tipps plus Rückfrage. Ohne freies Fenster oder ohne Bank ist der Knopf gesperrt (wie heute). |
| **W47.5** | **Co-Trainer-Momente.** `liveVorschlag` bekommt neben Verletzung und Rot weitere Anlässe, alle mit Vorschlag, „Machen“ und „Lassen“ (Zahlen in `REGELN.live.momente` (neu, daten/regeln.js)): <br>(a) **Gelb und müde:** Spieler mit Gelb und wenig Frische → Wechsel auf derselben Position. Das Spiel hält dafür schon heute an (`anhalten.gelbRotGefahr`), es fehlt nur der Vorschlag. <br>(b) **Gegentor bei Rückstand ab der 60. Minute** → Ausrichtung eine Stufe offensiver. <br>(c) **Gegner drückt** (Druckleiste über 65 % fünf Minuten lang) → „Konzentration!“ oder eine Stufe defensiver. <br>(d) **Knappe Führung ab der 80. Minute** → „Zeit schinden!“ oder eine Stufe defensiver. <br>(e) **Müde Spieler** (Frische unter `RL.anhalten.frischeUnter`, hält heute schon an) → Wechsel mit Vorschlag. <br>Die Vorschläge kommen vom Co-Trainer mit Namen, wenn es einen gibt (`stabVon(S.my,'co')`), sonst ohne Namen. Höchstens ein Moment je 10 Spielminuten, Verletzung und Rot ausgenommen. **Zeitlupe:** Ein Moment hält das Spiel nicht an. Er setzt den Takt auf `REGELN.live.momente.zeitlupeMs` je Spielminute (Vorschlag 2500; zum Vergleich: normal 1000, schnell 300, sehr schnell 110 in `RL.tempo`). Dazu kommt ein sichtbares Zeichen, zum Beispiel „🐢 Zeitlupe“ an der Uhr, gedämpfter Ton und der Moment hervorgehoben. „Machen“, „Lassen“ oder `zeitlupeMinuten` Spielminuten ohne Antwort (Vorschlag 4) beenden die Zeitlupe. Dann ist der Moment weg und das gewählte Tempo gilt wieder. Pause, Vorspulen und „Zum Abpfiff“ beenden die Zeitlupe ebenfalls; der Moment verfällt dabei. Wird das Tempo während der Zeitlupe geändert, gilt es nach der Zeitlupe. <br>**Einstellung** unter Mehr → Optionen (neben den Schaltern aus `liveAnhaltenKarte`): „Vorschläge des Co-Trainers: in Zeitlupe (Standard) / einfach weiterlaufen“. Bei „einfach weiterlaufen“ steht der Vorschlag im gewählten Tempo im Spielgeschehen, bis er beantwortet ist oder die Minuten um sind. Die Einstellung wird in `S.einst.live` gespeichert (wie `liveEinstSetzen`). <br>Auf der Tribüne fragt der Co-Trainer trotzdem, er ist ja am Platz. | Jeder Anlass ist in einem Node-Test nachgestellt. „Lassen“ ändert nichts. „Machen“ wirkt wie der entsprechende Knopf. Browser-Test: Während der Zeitlupe läuft die Uhr weiter, aber langsamer. Nach der Antwort oder nach Ablauf der Minuten gilt das alte Tempo. Mit „einfach weiterlaufen“ ändert sich das Tempo nicht. |
| **W47.6** | **Mehr-Blatt** mit aufklappbaren Abschnitten (keine Reiter): Grundordnung, Spielstil, Einsatz (heute `liveTaktikAnsicht`), Spieler loben und kritisieren (aus `liveZurufeAnsicht`), Statistik (`liveStat`), Konferenz (`liveKonf`), Anhalten und Ton. Die Lernstufen-Sperren bleiben sichtbar wie heute (Schloss und Hinweis). | Alles, was es heute in den Reitern gibt, ist über „Mehr“ erreichbar. Nichts geht verloren. |
| **W47.7** | **Steuerzeile** unten: Pause/Weiter als großer Knopf, Tempo (aufklappbar), „Bis zur Halbzeit“ oder „Zum Abpfiff“, Protestieren nur, wenn es offen ist (`protestOffen`). Nach dem Abpfiff wie heute nur „Weiter ▶“. Der Hauptknopf bleibt unten rechts. | Alles ist mit Tab erreichbar, M schaltet den Ton wie bisher (js/klang.js). Der Fokus bleibt nach jedem Tipp am selben Knopf (wie `liveSteuer` heute). |
| **W47.8** | **Halbzeit** bleibt die Karte mit Ansprache und Vorschlag (`liveHalbzeit`, `liveHzVorschlag`). Dazu kommt „Umstellen …“, das das Mehr-Blatt mit offener Grundordnung öffnet. | Große Umbauten gehen in der Halbzeit ohne Suchen. |
| **W47.9** | **Computer-Ansicht:** ab etwa 900 px zwei Spalten, links das Spielgeschehen, rechts die Leiste. Die Blätter öffnen als Fenster rechts. | 1280 × 720, 1366 × 768 und 1920 × 1080 ohne Scrollen. |
| **W47.10** | **Tests.** <br>`tests/ui-live-reiter.js` und `tests/live-seite.js` auf „Live aus jedem Zustand“ umbauen: Spiel, Wechsel-Blatt offen, Mehr-Blatt offen, Moment offen, je mit K.-o.-Spiel, Halbzeit, Verlängerung und Elfmeterschießen. <br>Anpassen: `ui-testspiel-live`, `ui-handy` (Zurück schließt Blätter), `ui-axe`, `ui-layout`, `live.js` (Node) und `ansichten-rauch`. <br>**Neu: `tests/ui-live-ein-bildschirm.js`:** <br>– keine Reiter; <br>– höchstens 12 sichtbare Bedienelemente im normalen Verlauf; <br>– Leiste ohne Scrollen auf 412 × 915 und 1280 × 720; <br>– Ausrichtung wirkt; <br>– Zurufe nach Lage (Zeit schinden nur bei Führung); <br>– Moment bei Verletzung und bei Gegentor; <br>– Zeitlupe bei einem Moment und zurück ins alte Tempo, mit der Einstellung „einfach weiterlaufen“ ohne Zeitlupe; <br>– Sperren nach Lernstufe; <br>– Fokus bleibt nach Tippen in der Leiste. <br>Eine Gegenprobe mit dem alten Stand muss rot sein. | Alle Tests grün. Lauf im Testprotokoll schreibt Claude. |
| **W47.11** | **Texte und Hilfe:** Tour, Hilfe und K05 (`konzepte/K05-live-spiel.md`) erwähnen keine Reiter mehr (`grep -n "Reiter" js/*.js`). In K05 steht ein Verweis auf K47. | `ui-texte` grün, kein Text nennt die alten Reiter. |

## 6. Nicht in K47

- Keine neue Spiel-Engine. Alles wirkt über das, was `G.taktik`, `G.zuruf`, `G.spielerZuruf` und die Wechsel heute schon können.
- Kein Spielfeld mit Punkten oder 2D-Szene. Das wäre ein eigenes Konzept, falls der Nutzer es später will.
- Autosave: erledigt am 28.12.2026 (Lauf 74). Während das Live-Spiel läuft, sichert es sich selbst (`liveSichern`).

## 7. Offen für den Nutzer

- Nichts. Geklärt am 1.1.2027: Co-Trainer-Momente in Zeitlupe, abschaltbar auf „einfach weiterlaufen“ (§4 Nr. 4, W47.5).
