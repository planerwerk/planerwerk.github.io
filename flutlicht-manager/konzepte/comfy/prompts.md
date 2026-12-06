# Prompts für ComfyUI (Flutlicht Manager)

Stand 3.12.2026, Claude. Alles in diesem Ordner: `flutlicht-manager/konzepte/comfy/`.

Drei Wege, du suchst dir einen aus:
- **A: Text zu Video.** Drei Szenen zu je 15 Sekunden für das Intro (§1).
- **B: Bild zu Video.** Startbild aus dem Spiel selbst, das Flutlicht geht an (§2).
- **C: Text zu Bild, als Stapel ohne Einzelklicks.** 43 Bilder für Kacheln, Szenen, „Zuhause“ und die Startbilder des Intros (§3).

Danach schickst du mir die Dateien, oder legst sie ins Repository. Ich schneide das Intro (Überblendungen, Titel „Flutlicht Manager“, Musik) und mache aus den Bildern WebP in der richtigen Größe.

Für alle Wege gilt: keine Schrift, keine Logos, keine echten Wappen oder Stadien. Den Titel setze ich beim Schnitt, weil Modelle Schrift verunstalten.

## 1. Text zu Video: Intro in drei Szenen zu je 15 Sekunden

**Stil, an jeden Prompt anhängen** (passt zu den Kachelbildern im Spiel):
```
, flat 2D cartoon animation in the style of a friendly 1990s football manager game, thick dark navy outlines, bold flat colors, warm floodlight yellow and deep night blue, smooth camera movement, no text, no letters, no logos
```
Wenn du es lieber wie einen Film willst, nimm stattdessen:
```
, cinematic, 35mm film look, warm floodlight orange and cool night blue, light haze, shallow depth of field, no text, no logos
```

**Negativ-Prompt:**
```
text, letters, words, logo, watermark, brand names, club crest, real stadium, deformed hands, extra limbs, distorted faces, blurry, low quality, flicker, jitter
```

**Szene 1, „Das Licht geht an“ (15 s):**
```
Night, an empty football stadium seen from high above, the camera slowly glides down towards the pitch. One by one the four floodlight masts switch on, warm beams of light cut through light fog. Then a close-up of one floodlight panel flickering to full brightness. Finally the camera glides low over the freshly mown pitch with light and dark green stripes towards the center circle.
```

**Szene 2, „Der Trainer kommt“ (15 s):**
```
A football coach in a dark coat, seen from behind, walks slowly through a concrete players tunnel towards the bright light of the pitch. Cut to the dressing room: plain jerseys on hooks, a hand draws a bold arrow on a tactics board. Cut to the stands: fans raise green and white scarves, wave big flags, confetti flies, the camera moves along the front row.
```

**Szene 3, „Anpfiff“ (15 s):**
```
Close-up of a referee blowing a whistle, breath visible in the cold night air. A boot kicks the ball off the center spot in slow motion, small pieces of grass fly. The camera rises from the pitch straight up into the night sky, the floodlights form a glowing ring of light, the stadium becomes small, ending on dark sky.
```

- **Wenn dein Modell keine 15 Sekunden am Stück schafft:** Viele schaffen etwa 5 Sekunden, zum Beispiel Wan 2.2 mit 121 Bildern bei 24 Bildern je Sekunde. Dann nimm die neun Einstellungen zu je 5 Sekunden aus `video.jsonl` (`intro_1a` bis `intro_3c`). Ich setze sie zusammen.
- **Als Stapel:** `python comfy_stapel.py workflow_api.json video.jsonl --laenge 121` (siehe §4). Für nur die drei langen Szenen hängst du `--nur intro_szene1_licht,intro_szene2_trainer,intro_szene3_anpfiff` an.

## 2. Bild zu Video: das Nachtstadion aus dem Spiel

Zwei Startbilder, gerechnet aus dem Startbildschirm des Spiels (1280×720), damit Video und Spiel gleich aussehen:
- `start_stadion_aus.png`: Flutlicht aus
- `start_stadion_an.png`: Flutlicht an

**Prompt** (mit `start_stadion_aus.png` als Startbild, Stil und Negativ wie in §1):
```
The floodlights switch on one after another, warm light beams sweep across the pitch, light fog drifts, the camera slowly pushes in towards the center circle.
```
- Kann dein Modell ein erstes und ein letztes Bild (bei Wan 2.2 heißt das „FLF2V“), dann nimm `start_stadion_aus.png` als erstes und `start_stadion_an.png` als letztes Bild. So endet das Video genau im Bild des Startbildschirms.
- Die Datei vorher nach `ComfyUI/input/` kopieren.
- Als Stapel geht es auch: `--nur startbild_licht_an` mit einem Bild-zu-Video-Workflow.

Die übrigen Szenen kannst du ebenfalls als Bild zu Video machen: erst die neun Startbilder `intro_1a` bis `intro_3c` aus §3 als Stapel, dann je Bild der passende Satz aus `video.jsonl`.

## 3. Text zu Bild als Stapel (43 Bilder, ohne Einzelklicks)

- **Stil:** wie die Kachelbilder im Spiel (`bilder/LIESMICH.md`): flache Vektor-Grafik, dicke dunkelblaue Umrisse, helle Farben, keine Schrift und keine Logos. Der Stil steht schon in jedem Prompt der Datei `bilder.jsonl`.
- **Seeds:** wie in der Datei, damit es zu den vorhandenen Bildern passt.

| Gruppe | ids | Größe | wofür |
|---|---|---|---|
| Kacheln | `kachel_stab`, `kachel_fans`, `kachel_tabelle`, `kachel_spielplan`, `kachel_pokal`, `kachel_europa`, `kachel_statistik`, `kachel_testspiele`, `kachel_transfers`, `kachel_vertraege`, `kachel_finanzen`, `kachel_sponsoren`, `kachel_stadion`, `kachel_post` | 768×528 | die 14 Kacheln, die noch kein Bild haben (Trainerstab neu ohne Handschuhe, Fans mit mehr als einem Schal) |
| Szenen | `szene_halbzeit_kabine`, `szene_pressefoto`, `szene_zuhause` | 1280×720 | Halbzeit in der Kabine (N78), Foto in der Zeitung (N52), Bildschirm „Zuhause“ |
| Zuhause | `privat_wohnung` … `privat_spende` (17) | 768×528 | Bildkarten aus K35d-karriere §5: Wohnen, Auto, Urlaub, Hobby, Spende |
| Intro | `intro_1a` … `intro_3c` (9) | 1280×720 | Startbilder für Bild zu Video (§2) |

Ein Modell mit 4 Schritten wie FLUX.1-schnell reicht, das haben auch die bisherigen Kacheln genutzt.

## 4. So läuft der Stapel (einmal einrichten, dann ein Befehl)

1. **ComfyUI starten**, deinen Workflow laden (Text zu Bild, zum Beispiel FLUX) und einmal von Hand ein Bild machen, damit du weißt, dass er läuft.
2. **Workflow im API-Format speichern:** im Menü „Workflow → Export (API)“. Ältere Fassungen: in den Einstellungen den Dev-Modus einschalten, dann „Save (API Format)“. Speichern als `workflow_api.json` in diesen Ordner.
3. **Den Befehl in diesem Ordner starten:**
   - Probe, schickt nichts, zeigt nur, was er ändern würde:
     ```bash
     python comfy_stapel.py workflow_api.json bilder.jsonl --probe
     ```
   - Alles in die Warteschlange stellen:
     ```bash
     python comfy_stapel.py workflow_api.json bilder.jsonl
     ```
   - Bei der portablen Windows-Fassung liegt Python in `python_embeded\python.exe` im ComfyUI-Ordner.
4. **Ergebnis:** Die Bilder landen in `ComfyUI/output/flutlicht/` mit der id als Dateinamen.
5. **Nur einzelne Bilder:** zum Beispiel
   ```bash
   python comfy_stapel.py workflow_api.json bilder.jsonl --nur kachel_stab,kachel_fans
   ```

Was das Skript `comfy_stapel.py` macht:
- Es sucht in deinem Workflow selbst den Prompt-Knoten, den Negativ-Knoten, Seed, Größe, Startbild und Speicher-Knoten und setzt je Zeile die Werte aus der Datei.
- Dann stellt es den Auftrag in die Warteschlange von ComfyUI (`/prompt`).
- Es braucht nur Python, keine Zusatzpakete.
- Getestet habe ich es hier mit nachgebauten Workflows (FLUX, klassisch mit KSampler, Wan Bild zu Video), nicht mit einem echten ComfyUI. Meldet es einen Fehler, schick mir die Ausgabe.

## 5. Gesichter fürs Spiel aufbereiten (W5d14, K35d §7)

Stand 3.12.2026, popolupo. Die Prompts kommen aus `gesichter_bauen.py` (Claude): `gesichter.jsonl` (190 Spieler, 160 Trainer und Stab) und `gesichter_nachtrag.jsonl` (80 Trainer und Stab nach Herkunft, die Spieler mit dunkelster Haut neu).

1. **Bilder machen** (ComfyUI läuft, im Ordner `konzepte/comfy`):
   ```bash
   python comfy_stapel.py bild gesichter.jsonl
   python comfy_stapel.py bild gesichter_nachtrag.jsonl
   ```
   Die Bilder kommen nach `export/`, zum Beispiel `sp_h1_f1_kurz_b0_v1.png`. Gibt es eine id zweimal (Nachtrag), nimmt Schritt 2 die neuere Datei.
2. **Fürs Spiel aufbereiten (freiwillig, seit 3.12. abends):** Das Spiel nimmt die Bilder auch direkt aus `export` (nach `bilder/gesichter/` kopieren) und färbt das Magenta selbst um. Das Skript stellt zusätzlich frei und setzt den Kragen:
   ```bash
   python gesichter_webp.py
   ```
   Das Skript stellt jedes Gesicht frei, nimmt das magentafarbene Trikot heraus und schreibt je Gesicht eine WebP-Datei unter 20 KB nach `bilder/gesichter/`. Dazu schreibt es die Liste `daten/gesichter.js`. Ab dann zeigt das Spiel die Bilder, das Trikot in der Vereinsfarbe, mit Kragen und Wappen.
3. **Hochladen:** den Ordner `bilder/gesichter` und die Datei `daten/gesichter.js`.

Gut zu wissen:
- **Nur einige zum Probieren:** `python comfy_stapel.py bild gesichter.jsonl --nur sp_h1_f1_kurz_b0_v1,tr_w_h2_a45_jacke_v1`, dann `python gesichter_webp.py`. Das Spiel nimmt, was da ist, und zeichnet den Rest wie bisher.
- **Ein Bild gefällt nicht:** neu erzeugen und Schritt 2 noch einmal. Meldet Schritt 2 „kaum Trikot gefunden“, war das Trikot nicht magenta, dann ebenfalls neu erzeugen.
- `gesichter_webp.py` ist auf meinem Rechner nicht gelaufen (dort gibt es kein Python). Meldet es einen Fehler, schick mir die Ausgabe. Die Anzeige im Spiel habe ich mit einem selbst gebauten Testbild geprüft.

## 6. Szenen fürs Spiel aufbereiten (W5d15, K35d §8)

Stand 3.12.2026, popolupo. Wie bei den Gesichtern, nur mit eigenem Skript:

1. **Bilder machen:** `python comfy_stapel.py bild szenen.jsonl` und, wenn du magst, `python comfy_stapel.py bild szenen2.jsonl` (Fassungen nach Wetter und Blickwinkel).
2. **Fürs Spiel aufbereiten:**
   ```bash
   python szenen_webp.py
   ```
   Das Skript nimmt die magentafarbenen Trikots, Schals und Fahnen heraus und schreibt je Szene eine WebP-Datei nach `bilder/szenen/`. Dazu schreibt es die Liste `daten/szenen.js`. Das Spiel färbt diese Flächen in die Vereinsfarbe.
3. **Hochladen:** den Ordner `bilder/szenen` und die Datei `daten/szenen.js`.

- Nur einige: `python szenen_webp.py --nur szene_tor,szene_sieg_jubel`.
- `szenen_webp.py` ist auf meinem Rechner nicht gelaufen. Meldet es einen Fehler, schick mir die Ausgabe.
