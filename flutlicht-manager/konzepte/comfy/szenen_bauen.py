import json, random, os
Z = os.path.dirname(os.path.abspath(__file__)) + os.sep
STIL = ('flat vector illustration, thick dark navy outlines, bold flat colors, soft simple shading, friendly cartoon style like a 1990s football manager game, '
        'no text, no letters, no numbers, no logos, no watermark')
MAG = 'our team wears plain bright magenta jerseys, opponents wear plain grey jerseys'
NEG = ('text, letters, numbers, logo, watermark, brand names, club crest, real stadium, real person, photo, realistic, pink or purple objects except jerseys scarves and flags, '
       'deformed hands, extra limbs, distorted faces, blurry')
S = [  # id, breite, hoehe, prompt
 ('szene_stadion_tag', 1280, 720, 'a football stadium from outside on a sunny match day, crowds of fans with plain magenta scarves walk towards the entrance, food stands, flags'),
 ('szene_stadion_nacht', 1280, 720, 'a full football stadium at night seen from high in the stands, four floodlight masts shining, green striped pitch, crowd with magenta scarves'),
 ('szene_stadion_leer', 1280, 720, 'an empty football stadium on a quiet morning, a groundsman mows the green striped pitch, empty seats, soft sunlight'),
 ('szene_stadion_winter', 1280, 720, 'a football stadium covered in snow in winter, snow on the roof and seats, the pitch cleared green, warm floodlights, snowflakes'),
 ('szene_fans_jubel', 1280, 720, 'a packed fan stand cheering, fans jump with raised arms, plain magenta scarves and big plain magenta flags waving, confetti'),
 ('szene_fans_choreo', 1280, 720, 'a whole fan stand holding up coloured cards forming a big plain magenta and white pattern of stripes and a star, no writing'),
 ('szene_fans_pfiffe', 1280, 720, 'unhappy football fans in the rain, arms crossed, some turn their backs, grey sky, magenta scarves hanging low'),
 ('szene_fans_auswaerts', 1280, 720, 'a group of away fans singing in a train carriage, plain magenta scarves, drums, happy faces'),
 ('szene_news_studio_m', 1280, 720, 'a TV sports news studio, a male news presenter in a suit sits at a desk facing the viewer, a large blank screen on the wall behind him, studio lights'),
 ('szene_news_studio_w', 1280, 720, 'a TV sports news studio, a female news presenter in a blazer sits at a desk facing the viewer, a large blank screen on the wall behind her, studio lights'),
 ('szene_reporter_feld', 1280, 720, 'a TV reporter with a microphone stands at the side of a football pitch before kick-off, a camera operator next to her, stadium behind'),
 ('szene_presse_pk', 1280, 720, 'a press conference room, an empty podium with a table and many microphones, a plain magenta wall without writing behind it, journalists with cameras and notepads from behind'),
 ('szene_zeitung_kiosk', 1280, 720, 'a small newspaper kiosk on a street corner in the morning, newspapers stacked without readable writing, a man reading a newspaper'),
 ('szene_vorstand_sitzung', 1280, 720, 'a club boardroom with a long wooden table, board members in suits sit and discuss, framed photos of old teams on the wall, a trophy cabinet'),
 ('szene_vorstand_entlassung', 1280, 720, 'a club boardroom on a rainy evening, the club president stands at the window with his back to the viewer, an empty chair, a cardboard box with a coach jacket and a whistle on the table'),
 ('szene_vorstand_vertrag', 1280, 720, 'the club president smiles and holds out his hand for a handshake across a desk, a contract and a pen on the desk, camera flashes, plain magenta scarf on the chair'),
 ('szene_abschied_karton', 1280, 720, 'an emptied coach office, a cardboard box with a tactics board, a mug and a framed photo stands on the desk, the door is open, evening light'),
 ('szene_kabine_panorama', 1920, 640, 'wide panorama of a football dressing room at half time, players in plain bright magenta jerseys sit on benches along the walls, some drink water, one has an ice pack on his knee, a tactics board in the middle, an empty space in front of the board for the coach'),
 ('szene_kabine_ansprache', 1280, 720, 'view from the coach position in a football dressing room, players in plain bright magenta jerseys sit on benches and look at the viewer, listening, tense'),
 ('szene_sieg_jubel', 1280, 720, 'football players in plain bright magenta jerseys celebrate a win in front of their fan stand after the final whistle, arms up, hugging, fans cheer, floodlights'),
 ('szene_niederlage', 1280, 720, 'football players in plain bright magenta jerseys sit disappointed on the wet pitch after the final whistle, heads down, rain, opponents in grey celebrate far behind'),
 ('szene_unentschieden', 1280, 720, 'football players in plain bright magenta jerseys and opponents in plain grey shake hands after the final whistle, tired, calm evening light'),
 ('szene_tor', 1280, 720, 'a football hits the back of the net, the net bulges, the goalkeeper in grey dives too late, a striker in a plain magenta jersey turns away to celebrate'),
 ('szene_meisterschale', 1280, 720, 'the captain in a plain bright magenta jersey lifts a large round silver championship plate trophy above his head, teammates around him cheer, magenta and white confetti rains down, floodlights'),
 ('szene_pokal', 1280, 720, 'football players in plain bright magenta jerseys lift a big golden cup trophy on a stage, golden confetti, fireworks above the stadium roof'),
 ('szene_aufstieg', 1280, 720, 'football players in plain bright magenta jerseys celebrate promotion on the pitch, spraying each other with water bottles, fans run onto the pitch happily'),
 ('szene_abstieg', 1280, 720, 'a lone football player in a plain magenta jersey sits on the empty pitch of a deserted stadium at sunset, head in his hands'),
 ('szene_training', 1280, 720, 'a football training session on a sunny morning, players in plain magenta training bibs run between cones, balls on the grass, a coach in a tracksuit seen from behind'),
 ('szene_neuzugang', 1280, 720, 'a new football player holds up a plain magenta scarf in front of a plain wall, smiling, camera flashes from photographers'),
 ('szene_mannschaftsbus', 1280, 720, 'a team bus arrives at the stadium, fans with plain magenta scarves line the road and cheer, evening'),
 ('szene_sommerpause', 1280, 720, 'an empty football stadium in summer, sprinklers water the pitch, bright blue sky, workers paint the seats'),
]
V = [  # id, Bewegung (Bild zu Video, Bild aus szenen.jsonl)
 ('szene_stadion_nacht', 'the camera slowly pushes in, flags wave, floodlights flicker softly, fans move'),
 ('szene_fans_jubel', 'the fans jump and cheer, scarves and flags wave, confetti falls'),
 ('szene_news_studio_m', 'the presenter talks calmly and gestures with one hand, the camera slowly pushes in'),
 ('szene_news_studio_w', 'the presenter talks calmly and gestures with one hand, the camera slowly pushes in'),
 ('szene_kabine_panorama', 'the camera pans slowly from left to right along the benches, players breathe, drink and talk quietly'),
 ('szene_sieg_jubel', 'the players jump and hug, fans cheer, the camera slowly circles'),
 ('szene_meisterschale', 'the captain raises the trophy, confetti rains down, the camera slowly rises'),
 ('szene_vorstand_entlassung', 'rain runs down the window, the president turns his head slightly, the camera slowly pulls back'),
 ('szene_tor', 'the net bulges, the striker runs away and celebrates, slow motion'),
]
rnd = random.Random(77)
with open(Z + 'szenen.jsonl', 'w', encoding='utf-8') as d:
    d.write('# Szenen fuer das Spiel (K35d §8). Text zu Bild: python comfy_stapel.py bild szenen.jsonl\n')
    for i, b, h, p in S:
        d.write(json.dumps({'id': i, 'seed': rnd.randint(1, 99999), 'breite': b, 'hoehe': h, 'prompt': f'{p}, {MAG}, {STIL}', 'negativ': NEG}, ensure_ascii=False) + '\n')
with open(Z + 'szenen_video.jsonl', 'w', encoding='utf-8') as d:
    d.write('# Bild zu Video aus den Szenenbildern (K35d §8). Erst die Bilder aus export nach ComfyUI/input kopieren. python comfy_stapel.py <video-workflow> szenen_video.jsonl\n')
    for i, p in V:
        d.write(json.dumps({'id': i + '_video', 'seed': rnd.randint(1, 99999), 'bild': i + '.png',
                            'prompt': p + ', smooth gentle motion, flat 2D cartoon animation, thick dark navy outlines, no text, no logos'}, ensure_ascii=False) + '\n')
print(len(S), len(V))

# Runde 2 (3.12., Nutzer: „nur so wenige? warum nicht 1000?“): Fassungen je Szene. Magenta nur noch, wo Mannschaft oder Fans zu sehen sind
# (Runde 1: auch Vorstand, Presse und Kiosk trugen magenta).
TEAM = {'stadion_tag', 'stadion_nacht', 'fans_jubel', 'fans_choreo', 'fans_pfiffe', 'fans_auswaerts', 'kabine_panorama', 'kabine_ansprache', 'sieg_jubel',
        'niederlage', 'unentschieden', 'tor', 'meisterschale', 'pokal', 'aufstieg', 'abstieg', 'training', 'neuzugang', 'mannschaftsbus'}
DRAUSSEN = {'sieg_jubel', 'niederlage', 'unentschieden', 'tor', 'fans_jubel', 'fans_pfiffe', 'fans_choreo', 'training', 'aufstieg', 'mannschaftsbus', 'reporter_feld'}
WETTER = ['on a sunny afternoon', 'at night under bright floodlights', 'in heavy rain', 'in light snow', 'at dusk with an orange sky']
WINKEL = ['wide shot', 'medium shot', 'low angle shot', 'seen from high above', 'close-up on the faces']
n = 0
with open(Z + 'szenen2.jsonl', 'w', encoding='utf-8') as d:
    d.write('# Szenen Runde 2: Fassungen nach Wetter und Blickwinkel (szenen_bauen.py). python comfy_stapel.py bild szenen2.jsonl\n')
    for i, b, h, p in S:
        k = i[6:]
        wer = MAG if k in TEAM else 'everyone wears ordinary clothes in grey, blue and brown'
        neg = NEG if k in TEAM else NEG + ', magenta clothes, pink clothes'
        wetter = WETTER if k in DRAUSSEN else [None, None]
        for w_i, w in enumerate(wetter):
            for a_i, a in enumerate(WINKEL):
                extra = ', '.join(x for x in (w, a) if x)
                d.write(json.dumps({'id': f'{i}_{w_i + 1}{a_i + 1}', 'seed': rnd.randint(1, 99999), 'breite': b, 'hoehe': h,
                                    'prompt': f'{p}, {extra}, {wer}, {STIL}', 'negativ': neg}, ensure_ascii=False) + '\n')
                n += 1
print('Runde 2:', n)
