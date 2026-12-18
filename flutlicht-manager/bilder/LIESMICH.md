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
| stab.webp | Trainerstab | 21 | a football coaching staff of three people standing together on a training pitch, head coach in a plain navy tracksuit holding a clipboard, assistant coach with a whistle, goalkeeper coach in a plain grey sweater with big yellow gloves |
| kabine.webp | Kabine | 21 | a football locker room with wooden benches, plain red jerseys hanging on hooks, boots on the floor, an empty green chalkboard on the wall |
| kader.webp | Kader | 7 | a football squad of eleven players in plain red jerseys standing in two rows for a team photo on a green pitch |
| aufstellung.webp | Aufstellung | 7 | a magnetic tactics board on an easel showing red and blue round magnets arranged in a football formation on a green pitch drawing |
| taktik.webp | Taktik | 7 | a football coach drawing arrows with a marker on a small whiteboard with a green pitch, close up |
| nachwuchs.webp | Nachwuchs | 7 | young teenage football players in red training bibs practising with balls and cones, a youth coach cheering them on |

Ab „stab“ (1.12.) mit dem vollen Stiltext erzeugt. Abgelehnt am 1.12. wegen Fantasieschrift: Tabelle und Spielplan (Seed 7). Sie entstehen neu mit Seed 31 und einem Motiv ohne Schrift (`flutlicht-tools/bild-motive.txt`).

Abgelehnt am 2.12. nach dem Test des Nutzers (K35c N40): stab.webp, die Trainer wirkten wie mit gelben Boxhandschuhen (das Motiv nannte „big yellow gloves“). Die Datei ist entfernt, die Kachel zeigt die Zeichnung. Neues Motiv mit Seed 23 ohne Handschuhe, dazu fans.webp (N42) als Kurve mit mehreren Schals, Fahne und Konfetti, Seed 11. Beide entstehen beim nächsten Lauf von `bild-stapel.pl` (Kontingent am 3.12. aufgebraucht).

Die ersten vier entstanden noch ohne den Zusatz „plain clothing without brand logos, no numbers“ und wurden auf Logos und Schrift geprüft.

## Noch offen

Die übrigen 13 Kacheln (Stand 1.12.), danach der Startbildschirm und Bilder für die Seiten (Kopf der Ansichten). Bis alle Kacheln ein Bild haben, steht die Einstellung „Kacheln“ auf „Zeichnungen“ (vorläufig).

## Zuhause (bilder/zuhause/)

59 Bilder aus ComfyUI-Paket 6 (18.12.2026), Aufträge und Seeds in `konzepte/comfy/zuhause6.jsonl` (`paket6_bauen.py`). Je Motiv zwei Varianten `_a`/`_b`; das Spiel wählt je Saison fest aus dem Spielstand (`zhBild` in js/zuhause.js).

- `haus_{wohnung,reihenhaus,garten,villa}_{sommer,winter}`: Szene im Zuhause (1280 × 800)
- `auto_*`, `urlaub_*`, `hobby_*`: Karten zum Kaufen (1024 × 640)
- `abend_*`, `besuch_*`, `fest_*`: Heute Abend, Besuch, Fest (1024 × 640)

Nicht übernommen, weil Schrift im Bild: `abend_stammtisch_a`, `hobby_oldtimer_a`, `besuch_reporter_a`. Bei `besuch_kapitaen_a/b` waren Markenlogos auf der Jacke, die sind wegretuschiert (mit Jackenfarbe übermalt).
