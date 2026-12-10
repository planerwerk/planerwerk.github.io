#!/usr/bin/env python3
# Paket 5 (10.12.2026, Claude, Wunsch des Nutzers: „extra Aufgabe für Comfy“, Test 5 N129): Stadien mit Wahrzeichen und neue Szenen, dazu Videos daraus.
# Schreibt stadien5.jsonl, stadien5_video.jsonl, szenen5.jsonl, szenen5_video.jsonl. paket.py arbeitet sie im Schritt „extra“ ab.
# Stil wie die Szenen im Spiel (szenen_bauen.py): Mannschaft, Fans und ihre Farben in Magenta, das Spiel färbt sie in die Vereinsfarben um.
# Wahrzeichen nur als Gebäude und Landschaft beschrieben, ohne Namen, Schrift oder Logos.
import json,os
HIER=os.path.dirname(os.path.abspath(__file__))
STIL=('flat vector illustration, thick dark navy outlines, bold flat colors, soft simple shading, friendly cartoon style like a 1990s football manager game, '
      'no text, no letters, no numbers, no logos, no watermark')
NEG=('text, letters, numbers, logo, watermark, brand names, club crest, sponsor, real person, photo, realistic, pink or purple objects except jerseys scarves flags and seats, '
     'deformed hands, extra limbs, distorted faces, blurry')
VNEG='text, letters, logo, watermark, morphing buildings, melting shapes, people appearing out of nowhere, flicker, extra limbs, deformed faces, camera shake, cuts'
FANS='fans in plain magenta scarves and shirts, magenta seats in the stands'
# Kürzel aus stadien.jsonl, Stadion und Wahrzeichen in Worten
STADIEN={
 'FCB':'a large round arena whose whole outer facade is made of diamond-shaped inflated cushions, standing on open fields at the northern edge of a big city, the Alps faint on the horizon',
 'BVB':'a huge rectangular stadium with eight tall bright yellow steel pylons standing outside the roof edges holding the roof, one gigantic steep single-tier end stand, an industrial city around it',
 'BSC':'a big classical oval stadium with a ring of light stone pillars and a blue running track, a gap in one end showing a tall square bell tower outside, a very tall slim television tower with a sphere near its top far in the city skyline',
 'FCU':'a small cosy football ground with steep standing terraces under simple roofs, completely surrounded by a dense green forest, a narrow river nearby',
 'S04':'a modern closed arena with a sliding roof, next to an old steel mining headframe tower with two big wheels on top, green parkland and old coal heaps around',
 'HSV':'a large modern stadium with a white membrane roof in a park, and in the far distance a harbour with tall container cranes and a new concert hall with a wavy glass roof',
 'STP':'a compact inner city stadium with steep stands, right next to a massive square grey concrete bunker tower, a big ferris wheel of a funfair beside it and harbour cranes behind',
 'KOE':'a rectangular stadium with four tall corner towers that hold the roof, and in the distance a huge gothic cathedral with two pointed dark spires next to a wide river and a steel arch bridge',
 'SGE':'a large stadium with a translucent membrane roof in a city forest, with a cluster of tall glass skyscrapers of a banking city skyline in the background',
 'VFB':'a big stadium in a valley next to a river, green vineyard hills around, a slim concrete television tower with a basket-shaped top standing on a wooded hill above the city',
 'SVW':'a stadium standing directly on the bank of a wide river, with solar panels covering its outer walls, tall floodlight masts, people walking along the riverside path',
 'WOB':'a modern compact arena beside a canal, and behind it a huge red brick factory power plant with four tall chimneys in a row',
 'SCF':'a modern stadium with a large solar panel roof, dark green forested mountains of a low mountain range rising right behind the city',
 'FCK':'a big stadium sitting on top of a steep wooded hill high above a small town, its stands visible from far below, red roofs of the town at the foot of the hill',
 'FCN':'a large stadium in a park by a lake, and on the horizon an old medieval castle on a sandstone rock above a city of red tiled roofs and church towers',
 'SGD':'a compact modern stadium with a glass facade, and across the river a baroque old town skyline with a big stone church dome and tall church towers',
 'F95':'a modern closed arena with a flat roof near a wide river, a slim concrete television tower with a round top platform on the riverbank in the distance',
 'DSC':'a compact stadium squeezed between houses in a city, a green wooded ridge behind it with an old castle tower on top',
 'BOC':'a classic compact stadium with four steep stands close to the pitch, and a tall green steel mining headframe tower rising behind it',
 'KSV':'a compact stadium near a long fjord of the sea with many white sailing boats and a big ferry ship, seagulls in the sky',
 'HRO':'a stadium near a harbour on the sea coast, an old brick church tower with a pointed green roof, sailing ships and cranes in the harbour',
 'RWE':'a modern compact stadium, and behind it a huge red steel colliery headframe tower with a double wheel on top, the landmark of an old coal mine',
 'AAC':'a modern stadium on the edge of a city, and in the old town an old cathedral with an octagonal dome and a tall gothic glass choir hall',
 'MSV':'a stadium near the biggest inland river port, with long rows of harbour cranes, barges on a wide river and a steel bridge',
}
ZEIT={'tag':('on a sunny match day, bright blue sky, seen at an angle from high above','day'),
      'nacht':('at night during a match, all floodlights shining bright white, the landmark lit up softly, deep blue night sky with a few stars, seen at an angle from high above','night')}
def stadien():
    bilder,videos=[],[]
    for i,(k,txt) in enumerate(STADIEN.items()):
        for zeit,(wann,_) in ZEIT.items():
            for v,seed in (('a',5000+i*10),('b',5500+i*10)):
                id_=f'stadion5_{k}_{zeit}_{v}'
                bilder.append({'id':id_,'seed':seed+(1 if zeit=='nacht' else 0),'breite':1280,'hoehe':720,
                    'prompt':f'{txt}, {wann}, {FANS}, wide establishing shot, {STIL}','negativ':NEG})
        # Video aus der Nachtfassung a und der Tagfassung a
        for zeit,bewegung in (('nacht','The camera slowly circles around the stadium like a drone, the floodlights glow, flags wave in the stands, small fans move. The buildings and the landmark stay solid and do not change. One continuous shot, no cuts.'),
                              ('tag','The camera slowly glides towards the stadium like a drone, flags wave, small fans stream to the entrances, a few clouds drift. The buildings and the landmark stay solid and do not change. One continuous shot, no cuts.')):
            videos.append({'id':f'stadion5_{k}_{zeit}_a_video','seed':7000+i*10+(1 if zeit=='nacht' else 0),'breite':1280,'hoehe':720,'bild':f'stadion5_{k}_{zeit}_a.png',
                'prompt':f'{bewegung} {STIL}','negativ':VNEG})
    return bilder,videos
# Neue Szenen für Ereigniskarten im Live-Spiel (W5j15), Gegner-Bericht (K44), Medizin und Reisen
SZENEN={
 'tor_jubel':('our players in plain magenta jerseys celebrate a goal at the corner flag, jumping on each other, arms in the air, fans cheering behind the advertising boards, night match under floodlights',
              'The players jump, hug and pile on top of each other, the fans behind them jump and wave scarves. One continuous shot, no cuts.'),
 'rote_karte':('a referee in black raises his arm high holding a plain red card towards one of our players in a plain magenta jersey who holds both hands on his head in disbelief, other players around, on the pitch',
               'The player shakes his head and slowly walks away, teammates protest, the referee keeps the card up. One continuous shot, no cuts.'),
 'verletzung':('one of our players in a plain magenta jersey sits on the grass holding his knee, two medics in white kneel beside him with a bag, a stretcher is carried onto the pitch',
               'The medics check the knee and help the player up, he limps a few steps supported by them. One continuous shot, no cuts.'),
 'elfmeter':('view from behind one of our players in a plain magenta jersey standing at the penalty spot with the ball, a goalkeeper in plain green waits on the goal line, packed stands behind the goal',
             'The player takes a short run-up and shoots, the goalkeeper dives to the wrong side, the ball hits the net. One continuous shot, no cuts.'),
 'zeitung':('a folded morning newspaper lying on a kitchen table next to a cup of coffee, the front page shows a big photo of a footballer and blank grey text columns, morning sun through the window',
            'Steam rises from the coffee, a hand picks up the newspaper and unfolds it, sunlight moves slowly. One continuous shot, no cuts.'),
 'videoanalyse':('a dark video analysis room at the training ground, a coach in a magenta training jacket and an analyst sit in front of a big screen showing a green tactics board with arrows and circles, laptop on the desk',
                 'The analyst points at the screen, the arrows on the tactics board move, the coach nods and takes notes. One continuous shot, no cuts.'),
 'scout':('a lonely football scout in a winter coat with a notebook and binoculars sitting in an almost empty small stand of a lower league ground, grey cloudy day, a match far below on the pitch',
          'The scout lifts the binoculars, watches, then writes a note in his notebook, his breath shows in the cold air. One continuous shot, no cuts.'),
 'arzt':('the club doctor in a white coat examines the knee of a player in plain magenta training kit lying on a treatment bed in a bright medical room, a physio stands beside with a tablet, anatomy poster without text',
         'The doctor gently bends the knee, the player winces a little, the physio nods. One continuous shot, no cuts.'),
 'bus':('the team bus with a plain magenta stripe drives on a German motorway at dusk, a long line of fan cars with magenta scarves out of the windows follows it, sunset over fields',
        'The bus drives along, the fan cars honk and wave scarves out of the windows, the sun sets slowly. One continuous shot, no cuts.'),
 'trainingslager':('our players in plain magenta training kit stretch on a lush green training pitch in a mountain valley, snowy alpine peaks and a wooden hotel behind, a coach with a whistle, sunny summer morning',
                   'The players stretch and jog in a circle, the coach blows the whistle, clouds pass over the peaks. One continuous shot, no cuts.'),
}
def szenen():
    bilder,videos=[],[]
    for i,(k,(bild,bewegung)) in enumerate(SZENEN.items()):
        for j,v in enumerate('abc'):
            bilder.append({'id':f'szene5_{k}_{v}','seed':8000+i*10+j,'breite':1280,'hoehe':720,'prompt':f'{bild}, {STIL}','negativ':NEG})
        for j,v in enumerate('ab'):
            videos.append({'id':f'szene5_{k}_{v}_video','seed':9000+i*10+j,'breite':1280,'hoehe':720,'bild':f'szene5_{k}_{v}.png','prompt':f'{bewegung} {STIL}','negativ':VNEG})
    return bilder,videos
def schreib(name,kopf,zeilen):
    with open(os.path.join(HIER,name),'w',encoding='utf-8') as f:
        f.write(f'# {kopf}\n');[f.write(json.dumps(z,ensure_ascii=False)+'\n') for z in zeilen]
if __name__=='__main__':
    sb,sv=stadien();zb,zv=szenen()
    schreib('stadien5.jsonl','Stadien mit Wahrzeichen (paket5_bauen.py). python comfy_stapel.py bild stadien5.jsonl',sb)
    schreib('stadien5_video.jsonl','Stadion-Videos aus den Startbildern (paket5_bauen.py). python comfy_stapel.py videobild stadien5_video.jsonl --dauer 5',sv)
    schreib('szenen5.jsonl','Neue Szenen (paket5_bauen.py). python comfy_stapel.py bild szenen5.jsonl',zb)
    schreib('szenen5_video.jsonl','Szenen-Videos aus den Startbildern (paket5_bauen.py). python comfy_stapel.py videobild szenen5_video.jsonl --dauer 5',zv)
    print(len(sb),'Stadionbilder,',len(sv),'Stadionvideos,',len(zb),'Szenenbilder,',len(zv),'Szenenvideos')
