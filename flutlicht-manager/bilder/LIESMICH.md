# Bilder im Spiel (Welle 5e, ab W5e13)

## Herkunft und Lizenz

- Erzeugt mit **FLUX.1-schnell** von Black Forest Labs. Das Modell steht unter der Lizenz Apache 2.0, die Bilder dürfen frei im Spiel verwendet werden.
- Erzeugt über den öffentlichen Space `black-forest-labs/FLUX.1-schnell` auf Hugging Face, nur im kostenlosen Kontingent (etwa 8 Bilder am Tag).
- Jedes Bild wird vor dem Einbau angesehen. Abgelehnt werden Bilder mit Markenzeichen (zum Beispiel Sportartikel-Logos), Schrift oder Fantasiebuchstaben.
- Format: WebP, 768 × 528 Pixel, je unter 80 KB. Die Prüfung `tests/offline.js` (4b) sieht nach, ob jede Datei aus `KACHELBILDER` (js/kachelwand.js) da ist.
- Die App nimmt den Ordner mit (`desktop/kopieren.js`). Markdown-Dateien bleiben draußen.

## Einheitlicher Stil

Jeder Prompt endet mit demselben Stiltext, damit die Bilder zusammenpassen:

> flat vector illustration, thick dark navy outlines, bold flat colors, light pale blue background, simple clean shapes, friendly cartoon style like a 1990s football manager game, plain clothing without brand logos, no text, no letters, no numbers, no logos, no watermark

Einstellungen: 4 Schritte, Größe 768 × 528, Startwert (Seed) wie in der Tabelle.

## Kacheln (bilder/kacheln/)

| Datei | Kachel | Seed | Motiv (Anfang des Prompts) |
|---|---|---|---|
| training.webp | Training | 7 | football players doing training drills between orange cones on a green pitch, coach with whistle watching |
| medizin.webp | Ärzte | 7 | a team doctor treating a football player's knee on a treatment table in a bright physio room |
| presse.webp | Presse | 7 | a press conference, football coach sitting at a table with many microphones, journalists with cameras in front |
| vorstand.webp | Vorstand | 7 | a football club board meeting, three people in suits at a long table in a wood panelled office with a trophy cabinet |

Die ersten vier entstanden noch ohne den Zusatz „plain clothing without brand logos, no numbers“ und wurden auf Logos und Schrift geprüft.

## Noch offen

Die übrigen 19 Kacheln, danach der Startbildschirm und Bilder für die Seiten (Kopf der Ansichten). Bis alle Kacheln ein Bild haben, steht die Einstellung „Kacheln“ auf „Zeichnungen“ (vorläufig).
