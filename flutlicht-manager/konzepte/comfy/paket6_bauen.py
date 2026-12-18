#!/usr/bin/env python3
# Paket 6 (18.12.2026, Claude, Test 7 N185 „Zuhause sieht schlimm aus, da muss noch viel Spaß passieren“): Bilder für Zuhause.
# Schreibt zuhause6.jsonl. paket.py arbeitet es im Schritt „zuhause“ ab (Z-Image, nur Bilder, keine Videos).
# Stil wie Szenen und Stadien (paket5_bauen.py). Vereinsfarbe als Magenta (Fahne, Schal, Trikots), das Spiel färbt sie um wie bei den Szenen.
# Keine echten Personen, keine Schrift, keine Marken.
import json,os
HIER=os.path.dirname(os.path.abspath(__file__))
STIL=('flat vector illustration, thick dark navy outlines, bold flat colors, soft simple shading, friendly cartoon style like a 1990s football manager game, '
      'no text, no letters, no numbers, no logos, no watermark')
NEG=('text, letters, numbers, logo, watermark, brand names, car brand logo, license plate text, club crest, sponsor, real person, photo, realistic, '
     'pink or purple objects except flags scarves shirts and balloons, deformed hands, extra limbs, distorted faces, blurry')
KLUB='a magenta football club flag on a flagpole, a magenta scarf hanging in one window'
# Wohnen: Hintergrund der Szene, Sommer und Winter, Tür gut sichtbar in der Mitte (dort stehen Trainer und Besuch)
HAUS={'wohnung':'a friendly four-storey city apartment building with small balconies, one ground floor entrance door in the middle, a small parking space, street trees',
      'reihenhaus':'a cosy terraced house in a row of similar houses, a small front garden with a low hedge, a carport on the left side',
      'garten':'a detached family house with a pitched roof and a big green lawn garden, a tree, a barbecue grill, a garage on the left side',
      'villa':'a large modern villa with big glass windows and a flat roof, a swimming pool, plants in big pots, a wide driveway and a double garage on the left side'}
ZEIT={'sommer':'on a sunny summer afternoon, bright blue sky with a few white clouds',
      'winter':'on a winter evening, snow on the roofs and on the ground, warm yellow light in the windows, snowflakes falling, dark blue sky'}
AUTO={'klein':'a small cheap hatchback car','kombi':'a practical family station wagon','elektro':'a modern electric car plugged into a wall charger',
      'sport':'a shiny low red sports car'}
URLAUB={'ostsee':'a wide sandy Baltic Sea beach with wicker beach chairs, grassy dunes and a lighthouse',
        'berge':'a wooden alpine hut in green mountains with a clear lake and snowy peaks',
        'mallorca':'a Mediterranean beach with turquoise water, white houses on a hill, a sun lounger with a magenta towel',
        'karibik':'a Caribbean white sand beach with palm trees, turquoise water, a hammock and a cocktail'}
HOBBY={'angeln':'a quiet lake at dawn, a fishing rod on a wooden jetty, a tackle box and a thermos flask, mist on the water',
       'kochen':'a bright cooking class kitchen, fresh vegetables, pots on the stove, a chef hat and an apron on the counter',
       'golf':'a sunny golf course green with a flag, a golf bag and a small golf cart',
       'oldtimer':'a garage workshop with a 1960s classic car, bonnet open, tools on the wall, a magenta club pennant on the wall'}
ABEND={'tv':'a cosy living room at night, a big television showing a football match, a notepad with tactics drawings and snacks on the coffee table',
       'stammtisch':'a traditional pub with wooden tables and beer glasses, magenta club scarves and pennants on the walls, cheerful fans in magenta shirts',
       'praesident':'an elegant restaurant table for two by candlelight, wine glasses, a view over the city lights at night through a big window',
       'couch':'a warm living room, a family board game on the coffee table, pizza boxes, a cat sleeping on the sofa, warm lamp light'}
BESUCH={'kapitaen':'a young football player in a magenta training jacket standing at a front door, holding two coffee cups, friendly smile, seen from inside the house',
        'kind':'a happy ten year old child in a magenta football shirt at a front door, holding an autograph card and a pen, seen from inside the house',
        'reporter':'a friendly local newspaper reporter with a notepad and a small camera at a front door, seen from inside the house'}
FEST={'kneipe':'a team party in a cosy pub, football players in casual clothes with magenta scarves cheering with glasses, paper garlands',
      'garten':'a summer garden party at a family house, barbecue, a long table, string lights, football players in casual clothes, magenta balloons',
      'villa':'a pool party at a modern villa at dusk, string lights, football players in casual clothes, magenta balloons, one player jumping into the pool',
      'weihnachten':'a christmas party in a big living room with a decorated christmas tree, football players in christmas sweaters, magenta baubles, snow outside the window'}
def eintrag(i,seed,b,h,motiv):return {'id':i,'seed':seed,'breite':b,'hoehe':h,'prompt':f'{motiv}, {STIL}','negativ':NEG}
def main():
    z=[];s=9000
    for k,m in HAUS.items():
        for zeit,zt in ZEIT.items():
            for f in 'ab':z.append(eintrag(f'zh6_haus_{k}_{zeit}_{f}',s,1280,800,f'{m}, {zt}, {KLUB}, wide shot from the street, the whole house in view, no people'));s+=1
    for gruppe,d,b,h,zusatz in (('auto',AUTO,1024,640,'parked in a driveway in front of a house, side view, no people'),('urlaub',URLAUB,1024,640,'holiday postcard view, no people'),
                                ('hobby',HOBBY,1024,640,'no people'),('abend',ABEND,1024,640,'cosy mood'),('besuch',BESUCH,1024,640,'medium shot'),('fest',FEST,1024,640,'happy mood, wide shot')):
        for k,m in d.items():
            for f in 'ab':z.append(eintrag(f'zh6_{gruppe}_{k}_{f}',s,b,h,f'{m}, {zusatz}'));s+=1
    with open(os.path.join(HIER,'zuhause6.jsonl'),'w',encoding='utf-8',newline='\n') as o:
        o.write('# Bilder für Zuhause (paket6_bauen.py). python comfy_stapel.py bild zuhause6.jsonl\n')
        for e in z:o.write(json.dumps(e,ensure_ascii=False)+'\n')
    print(len(z),'Aufträge')
if __name__=='__main__':main()
