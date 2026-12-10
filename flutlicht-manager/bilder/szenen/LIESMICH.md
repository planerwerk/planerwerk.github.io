# Szenen aus ComfyUI (K35d §8, W5d15)

- 1280×720 WebP (Kabine 1920×640), Mannschaft und Fans magenta zum Umfärben. Prompts: `konzepte/comfy/szenen_bauen.py`.
- Runde 1 (31 Bilder, ohne Endung): Vorstand, Presse, Kiosk und Abschied tragen fälschlich magenta.
- Runde 2 (475 Bilder, Endung _{Wetter}{Winkel}): Fassungen nach Wetter und Blickwinkel, magenta nur bei Mannschaft und Fans. Das Spiel wählt zufällig eine Fassung je Anlass.
- Paket 5 (10.12.2026, 125 Bilder, Prompts: `konzepte/comfy/paket5_bauen.py`):
  - `stadion5_<Kürzel>_{tag|nacht}_{a|b}`: 24 Stadien mit Wahrzeichen, je Tag und Nacht in zwei Fassungen. Sie erscheinen bei der Vereinswahl und beim Anpfiff daheim und auswärts (Sonne oder Dämmerung: Tag, Flutlicht: Nacht).
  - `szene5_<Anlass>_{a|b|c}`: Torjubel, Rote Karte, Verletzung und Elfmeter in der Ereigniskarte im Live-Spiel, in den Farben der Mannschaft, die es betrifft.
  - Außerdem: der Arzt bei der Medizin, Scout, Zeitung oder Videoanalyse im Gegner-Bericht, der Bus bei Auswärtsfahrten (abwechselnd mit dem alten) und das Trainingslager, wenn ein gebuchtes Lager beginnt.
  - `szene5_tor_jubel_a` fehlt mit Absicht: Auf der Bande steht ein Schriftzug, der einem echten Verband ähnelt.
