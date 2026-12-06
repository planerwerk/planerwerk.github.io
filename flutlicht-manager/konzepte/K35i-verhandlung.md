# K35i Verhandlung mit Tabelle und Gesicht (Test 4, N123; 6.12.2026, Claude)

Gilt zuerst für alle Werbeflächen (Trikotbrust, Ausrüster, Ärmel, Stadionname). Später dieselbe Mechanik für Transfers und Spielerverträge.

## 1. Was der Spieler sieht

- **Angebotsliste je Fläche:** Tabelle mit Firma, pro Spieltag, pro Sieg, Laufzeit und „Verhandeln“. Kein Erklärtext. Marken: „umstritten“, „bisheriger Partner“, „letztes Angebot“.
- **Verhandlung:** links das Gesicht des Gegenübers mit Firmenname, rechts ein Satz von ihm und die Tabelle.
  - Die Tabelle hat drei Zeilen (pro Spieltag, pro Sieg, Laufzeit) und zwei Spalten: „Angebot“ und „Deine Forderung“. Die Forderung wird mit − und + eingestellt.
  - ▲ oder ▼ zeigt, ob das Angebot über oder unter dem ersten liegt.
  - Knöpfe: Aussteigen, Verhandeln, Unterschreiben.
- **Laune nur am Gesicht:** Mund, Brauen und Augen ändern sich. Kurz vor dem Abbruch läuft er rot an. Eine Geduldsanzeige gibt es nicht: Man weiß nicht, wie schnell die Mundwinkel ganz unten sind.
- **Abbruch:** „Jetzt reicht es.“ Danach steht nur noch das Notangebot da, mit Ablehnen und Unterschreiben.

## 2. Regeln

Alle Werte stehen in `REGELN.finanzen.werbung.verhandlung`.

| Größe | Wovon sie abhängt |
|---|---|
| Grenze: so viel mehr als das erste Angebot zahlt die Firma höchstens (4–28 %) | 40 % Vereinswert, 25 % Trainerwert, 35 % Glück |
| Geduld: so viele Runden über der Grenze erträgt sie (mindestens 1) | 1,5 + 2,5 × Trainerwert + 2 × Vereinswert + 2 × Glück |
| Nachgeben: so weit rückt ein Gegenangebot Richtung Grenze (25–60 % der Lücke) | 60 % Trainerwert, 40 % Glück |
| Notangebot nach dem Abbruch | 72–85 % des ersten Angebots, Glück |

- **Was die Firma rechnet:** pro Spieltag plus 35 % der Siegprämie. Jede Saison Laufzeit, die von ihrer abweicht, macht ihr das Paket 6 % teurer.
- **Forderung unter der Grenze:** Sie sagt sofort zu, unterschrieben ist aber erst nach „Unterschreiben“.
- **Forderung über der Grenze:** Gegenangebot und ein Punkt Geduld weniger. Liegt die Forderung mehr als 12 % über der Grenze, kostet es zwei Punkte.
- **Notangebot ablehnen:** Die Firma ist weg. Ist sie das letzte normale Angebot der Fläche, bleibt das Notangebot stehen.
- **Aussteigen:** Der Stand bleibt bis zum Saisonwechsel, die Geduld wächst nicht nach.
- **Glück:** im eigenen Strom je Saison, Fläche und Firma. Neuladen bringt keinen neuen Wurf, der Grundstrom des Spiels bleibt unberührt.

## 3. Versteckte Werte

- **Trainerwert `S.vhSkill` (0–95):**
  - Beim ersten Verhandeln gewürfelt (20–50).
  - Ein Abschluss 5 % über dem ersten Angebot gibt +2, ab 12 % +4. Je höher der Wert schon ist, desto weniger kommt dazu.
  - Jede Saison +1, jeder Abbruch −1.
  - Er gehört dem Trainer und bleibt bei einem Vereinswechsel.
  - Er wird nirgends angezeigt.
- **Vereinswert (0–1):** Ansehen 40 ergibt 0, Ansehen 90 ergibt 1. Dazu kommt ein fester Wurf je Verein (±0,15). Der FC Bayern liegt bei 1, ein Drittligist bei 0.
- **Messung (Test werbung 30, 40 Würfe):**

  | | Grenze | Geduld |
  |---|---|---|
  | Bayern | 20,2 % | 5,1 Runden |
  | Kleinster Verein, Trainer 30 | 10,6 % | 3,1 Runden |
  | Kleinster Verein, Trainer 90 | 14,2 % | 4,5 Runden |

## 4. Offen

- **Gesichter:** Die Bilder aus ComfyUI haben keinen Ausdruck. Für die Verhandlung ist das Gesicht deshalb gezeichnet (`gesicht({...,zeichnen:1})`), mit stärkeren Zügen. Später kann es je Gegenüber 5 Bilder mit Ausdruck geben (froh, neutral, skeptisch, verärgert, wütend); dafür sind ComfyUI-Prompts nötig.
- **Dieselbe Verhandlung für Transfers (Ablöse) und Spielerverträge:** Beispiel des Nutzers ist eine Ablöseverhandlung mit Verhandlungspartner und „Verhandeln“. Danach gilt der Trainerwert für alle Verhandlungen.
- **Zielgespräch:** Es hat schon eine sichtbare Geduld. Ob es den Trainerwert nutzt, ist noch offen.

## 5. Nachträge nach der Prüfung IL (popolupo, 6.12.2026, vorläufig)

- **Trikotsponsor mit Lernstufen:** Er bleibt wie vorher selbst wählbar (K35d N56, erste Aufgabe der Tour), jetzt mit Verhandlung. Die anderen Flächen gibt es erst ab der Lernstufe für Werbeverträge.
- **Siegprämie:** Die Firma rechnet mit der Siegquote, die sie dem Verein nach seinem Ansehen zutraut (0,2 bis 0,65), mindestens aber mit 35 % (`vhSiegQuote`). Mit festen 35 % holte ein Spitzenverein über die Siegprämie fast das Doppelte der Grenze heraus. Die Werte in §3 (Messung) sind damit für Spitzenvereine nicht mehr ganz aktuell.
- **Laufzeit:** Die Forderung geht bis zur Laufzeit der Firma, mindestens bis 3 Saisons. Der Stadionname läuft auch 5 Saisons.
- **Sponsorentag:** Er hebt auch die Grundlage einer laufenden Verhandlung.
- **Gegenangebot:** Rückt die Firma beim Geld nicht vor, bleibt auch ihre Laufzeit.
- **Bedienung:** − / + und „Verhandeln“ tauschen nur den Inhalt des Fensters. Der Fokus bleibt auf dem Knopf, und der Satz des Gegenübers wird vorgelesen.
