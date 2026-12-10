# Videos aus ComfyUI (MiniMax H3 mit Pika, Rechner des Nutzers, 3.12.2026)

- `intro.webm`: Intro, 46 s (9.12., W5i8): 11 Einstellungen aus `konzepte/comfy/intro4_bauen.py` (Dämmerung, Lampen, Schals, Tunnel, Trainer, Anstoß, Dribbling, Schuss, Netz, Jubel, Schluss), geschnitten mit `konzepte/comfy/intro_schnitt.py`, 0,4 s Überblendung. Ton: Song b_23 aus `song.jsonl` (ACE-Step 1.5, deutscher Text „Flutlicht an“), am Ende ausgeblendet. Seit 9.12. abends (Test 5 N127, W5j14) ohne die Einstellung „Schuss“ (Ball aus einem Meter am Torwart vorbei): Das Dribbling läuft stattdessen in Zeitlupe (2,1-fach, Bilder überblendet), dann folgt das Netz. Länge und Song bleiben gleich; geschnitten aus der alten Datei mit ffmpeg (`trim`, `setpts`, `minterpolate`, `xfade`).
- `intro_szene*.webm`: Teile des alten Intros vom 4.12.
- `szene_*.webm`: 5 s je Szene für Überblendungen im Spiel (K35d §8).
- `szene_news_studio_w.webm`, `szene_news_studio_m.webm` (4.12., Startbild aus Runde 2, Publikum ohne Magenta): auf dem Bildschirm hinter der Person erscheint nach etwa einer Sekunde Fantasieschrift. Nur mit dem Kartenbild über dem ganzen Bildschirm zeigen.
- `szene_vorstand_entlassung.webm` (4.12.): Präsident von hinten am Fenster, Regen, Vorstand in normaler Kleidung. Neu, fehlt noch in `daten/szenen.js` (vid).
