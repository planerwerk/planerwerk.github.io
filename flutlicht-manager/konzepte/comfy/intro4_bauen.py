#!/usr/bin/env python3
# Intro neu (K35h W5i8, N111; 6.12.2026, Claude). Aus Test 4: keine Gesänge ohne Text, keine Spieler, die plötzlich auftauchen, kein Ball, der danebengeht und doch zählt.
# Darum: 11 Einstellungen zu je 5 Sekunden, jede aus einem Startbild (Bild zu Video). Was zu sehen ist, steht schon im ersten Bild, niemand kommt dazu.
# Keine Schnitte innerhalb eines Videos. Das Tor sieht man aus dem Netz heraus: der Ball fliegt in die Bildmitte, das Netz beult sich zur Kamera.
# Der Ton der Videos fällt weg, darunter liegt der Song aus song.jsonl (ACE-Step 1.5, deutscher Text). Den Schnitt macht Claude mit ffmpeg.
# Aufruf: python intro4_bauen.py → intro4_bilder.jsonl (Startbilder, Z-Image) und intro4_video.jsonl (Bild zu Video, MiniMax H3)
import json
STIL='vibrant 2D animated film look, clean bold shapes, dark navy outlines, flat colors with soft gradients, cinematic lighting, no text, no letters, no logos, no watermark, no national flags'
NEG_B='text, letters, numbers, logo, watermark, crest, national flag, photo, realistic, deformed, extra limbs, blurry'
NEG_V='text, letters, logo, watermark, people appearing out of nowhere, extra people entering the frame, morphing bodies, flicker, extra limbs, deformed hands, distorted faces, two balls, ball changing direction in the air, ball passing through the goalkeeper, blurry, camera shake, scene cut'
SZENEN=[  # id, Startbild, Bewegung
 ('s01_daemmerung','a small German town at dusk with a football stadium at its edge, four tall floodlight masts still dark, purple and orange evening sky, wide establishing shot, no people',
  'The four floodlight masts switch on one after another from left to right, bright white light floods the stadium, the camera slowly pushes in towards the stadium. Nothing else moves, no people.'),
 ('s02_lampen','close-up of one big floodlight bank with rows of round lamps, all lamps dark, night sky behind',
  'The lamps flicker and light up row by row until every lamp glows bright white, light rays cut through a thin haze. The camera holds still.'),
 ('s03_schals','close-up of the home terrace at night seen slightly from the side, a row of fans already standing in the frame, all holding plain blue and white striped scarves above their heads, warm floodlight glow',
  'The fans stretch their scarves above their heads and sway them left and right in rhythm. Exactly the same fans the whole time, nobody enters or leaves the frame. The camera slowly pans to the right.'),
 ('s04_tunnel','inside the players tunnel, eleven players in plain white kits stand in one line seen from behind, facing the bright opening to the floodlit pitch',
  'The eleven players walk forward out of the tunnel into the bright light, the camera follows behind them at the same distance. The same eleven players the whole time, no one appears or disappears.'),
 ('s05_trainer','a football coach in a dark jacket stands alone at the touchline seen from behind, the floodlit pitch and the full stands in front of him',
  'The coach slowly raises his right fist into the air, the crowd far in the background waves. The camera slowly moves closer. He stays alone in the foreground.'),
 ('s06_anstoss','low close-up on the grass: a white football lies on the white centre spot, next to it the boot of one player in white socks, floodlit night',
  'The boot taps the ball forward for the kick-off, the ball rolls out of the frame to the right. The camera stays low and still.'),
 ('s07_dribbling','a striker in a plain white kit runs with the ball at his feet towards the camera across the floodlit pitch, two defenders in plain red kits behind him',
  'The striker dribbles past one defender with a quick step to the side and keeps the ball close to his feet. The camera tracks backwards in front of him. Exactly these three players the whole time.'),
 ('s08_schuss','seen from behind a striker in a plain white kit standing in the penalty area, the goal and a goalkeeper in a plain yellow kit in front of him, the ball at his right foot',
  'The striker shoots hard. The ball flies in a straight line high into the middle of the goal, far out of reach of the goalkeeper who dives to the left, and hits the back of the net, the net bulges. The camera stays still.'),
 ('s09_netz','view from inside the goal looking out through the white goal net towards the floodlit pitch, players far away and soft',
  'A white football flies straight towards the camera and slams into the net in the exact centre of the frame, the net bulges strongly towards the camera, then the ball drops onto the grass inside the goal.'),
 ('s10_jubel','the packed home stand at night, fans in blue and white already in place, floodlights above',
  'The fans jump and cheer with their arms in the air, blue and white paper confetti rains down, the camera slowly pulls back and rises. The same crowd the whole time, no new people appear.'),
]
# Nachtrag 7.12.: s01 bis s03 kamen im Anime-Stil, der Rest flach wie das Spiel; in s03 stand ein Ventilator im Bild („fans“). Varianten c und d mit festem Stil.
STIL2='flat vector illustration, clean geometric shapes, flat colors with simple soft shading, modern sports poster style, dark navy night sky, no anime, no manga, no text, no letters, no logos, no watermark, no national flags'
NEG2=', anime, manga, cel shading, big eyes, electric fan, desk fan, ventilator, cartoon children'
NACHTRAG=[
 ('s01_daemmerung','a small German town at dusk seen from a hill, a football stadium at the edge of town, four tall floodlight masts still dark, purple and orange evening sky, wide establishing shot, no people',SZENEN[0][2]),
 ('s02_lampen','close-up of one big rectangular stadium floodlight bank with three rows of round lamps, all lamps dark, night sky behind',SZENEN[1][2]),
 ('s03_schals','close-up of the home terrace at night seen slightly from the side, a row of adult football supporters in blue and white jackets already standing in the frame, all holding plain blue and white striped scarves above their heads, floodlights glowing above the stand',
  'The supporters stretch their scarves above their heads and sway them left and right in rhythm. Exactly the same supporters the whole time, nobody enters or leaves the frame. The camera slowly pans to the right.'),
]
SCHLUSS=('s11_schluss','start_stadion_an.png','The camera slowly drifts upward into the night sky above the floodlit stadium, the floodlights glow, a gentle haze moves. Nothing else changes.')
with open('intro4_bilder.jsonl','w',encoding='utf-8') as f:
    f.write('# Startbilder fürs Intro (intro4_bauen.py). python comfy_stapel.py bild intro4_bilder.jsonl\n')
    for i,(sid,bild,_) in enumerate(SZENEN):
        for v,seed in (('a',101+i),('b',211+i)):
            f.write(json.dumps({'id':f'intro4_{sid}_{v}','seed':seed,'breite':1280,'hoehe':720,'prompt':f'{bild}, {STIL}','negativ':NEG_B},ensure_ascii=False)+'\n')
    for i,(sid,bild,_) in enumerate(NACHTRAG):
        for v,seed in (('c',331+i),('d',457+i)):
            f.write(json.dumps({'id':f'intro4_{sid}_{v}','seed':seed,'breite':1280,'hoehe':720,'prompt':f'{bild}, {STIL2}','negativ':NEG_B+NEG2},ensure_ascii=False)+'\n')
with open('intro4_video.jsonl','w',encoding='utf-8') as f:
    f.write('# Intro-Videos aus den Startbildern (intro4_bauen.py). python comfy_stapel.py videobild intro4_video.jsonl --dauer 5\n')
    for sid,_,beweg in SZENEN:
        for v in 'ab':
            f.write(json.dumps({'id':f'intro4_{sid}_{v}_video','seed':7+ord(v),'breite':1280,'hoehe':720,'bild':f'intro4_{sid}_{v}.png','prompt':f'{beweg} One continuous shot, no cuts. {STIL}','negativ':NEG_V},ensure_ascii=False)+'\n')
    for sid,_,beweg in NACHTRAG:
        for v in 'cd':
            f.write(json.dumps({'id':f'intro4_{sid}_{v}_video','seed':7+ord(v),'breite':1280,'hoehe':720,'bild':f'intro4_{sid}_{v}.png','prompt':f'{beweg} One continuous shot, no cuts. {STIL2}','negativ':NEG_V+NEG2},ensure_ascii=False)+'\n')
    sid,bild,beweg=SCHLUSS
    for v,seed in (('a',31),('b',57)):
        f.write(json.dumps({'id':f'intro4_{sid}_{v}_video','seed':seed,'breite':1280,'hoehe':720,'bild':bild,'prompt':f'{beweg} One continuous shot, no cuts.','negativ':NEG_V},ensure_ascii=False)+'\n')
print('ok')
