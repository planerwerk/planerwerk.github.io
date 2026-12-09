#!/usr/bin/env python3
# Prompts für die Gesichter der Verhandlungspartner (K35i §4, 6.12.2026, Claude): 48 Personen in drei Rollen, je zwei Seeds, je sechs Ausdrücke.
# Gleicher Seed und gleiche Beschreibung, nur der Ausdruck wechselt, damit es dieselbe Person bleibt. verhandlung_webp.py nimmt je Person den Seed,
# bei dem sich die sechs Bilder außerhalb des Gesichts am wenigsten unterscheiden.
# Aufruf: python verhandlung_bauen.py  → verhandlung.jsonl
import json,random
STIL=('plain light pale blue background, flat vector illustration, thick dark navy outlines, bold flat colors, simple clean shapes, '
      'friendly cartoon style like a 1990s football manager game, no text, no letters, no numbers, no logos, no watermark')
NEG='text, letters, numbers, logo, watermark, badge, crest, real person, photo, realistic, deformed face, extra eyes, blurry, hands, two people, profile view'
AUSDRUCK=[  # e1 strahlend … e6 wütend; im Spiel nach der Laune von +1 bis −1
 'beaming with joy, big open happy smile showing teeth, raised eyebrows, sparkling eyes',
 'friendly polite smile with closed lips, relaxed eyebrows',
 'neutral businesslike expression, closed mouth, straight eyebrows, calm eyes',
 'skeptical expression, one eyebrow raised, slight frown, lips pressed to one side',
 'annoyed expression, eyebrows pulled together, mouth corners turned down, tight lips, narrowed eyes',
 'furious angry expression, bright red face, deeply furrowed eyebrows, gritted teeth, mouth corners pulled far down, a vein on the forehead']
HAUT=['light','light tan','medium brown','dark brown','deep dark brown']
HAAR_M=['short dark hair','short grey hair','a bald head with a grey fringe','neatly combed brown hair','short blond hair','slicked-back black hair','curly dark hair','a shaved head','thinning red hair','wavy grey hair']
HAAR_W=['a dark brown bob','long blonde hair in a ponytail','short grey pixie haircut','shoulder-length black hair','auburn hair in a bun','curly dark hair','straight silver hair to the chin','long brown wavy hair']
EXTRA=['round glasses','rectangular glasses','no glasses','no glasses','a neat beard','a moustache','no glasses','thin metal glasses']
ROLLE={
 'sponsor':('a sponsor manager from a company','a dark navy suit, white shirt and a plain {f} tie','a dark navy blazer over a white blouse with a plain {f} scarf'),
 'verein':('a football club director','a grey suit, light blue shirt and a plain {f} tie','a grey blazer over a light blue blouse with a plain {f} scarf'),
 'berater':('a flashy football player agent','an open-collar shiny {f} shirt under a cream jacket, a thin gold chain, sunglasses pushed up on the head','a shiny {f} blouse under a cream jacket, gold earrings, sunglasses pushed up on the head')}
FARBE=['dark red','dark green','orange','purple','teal','mustard yellow','burgundy','royal blue']
r=random.Random(20261206);zeilen=[];personen=[]
for rolle,(wer,anz_m,anz_w) in ROLLE.items():
    for n in range(16):
        w=n%3==2   # etwa ein Drittel Frauen
        alter=r.choice([32,38,44,50,56,62]);haut=r.randrange(5);f=r.choice(FARBE)
        haar=r.choice(HAAR_W if w else HAAR_M);ex=r.choice([e for e in EXTRA if not (w and ('beard' in e or 'moustache' in e))])
        pid=f"vh_{rolle}_{'w' if w else 'm'}{n+1:02d}";personen.append({'id':pid,'rolle':rolle,'w':int(w),'alter':alter,'haut':haut+1})
        anzug=(anz_w if w else anz_m).format(f=f)
        for s in range(2):
            seed=r.randrange(1,99999)
            for e,aus in enumerate(AUSDRUCK,1):
                p=(f"portrait of {wer}, head and shoulders, facing the viewer, {'a woman' if w else 'a man'} about {alter} years old with {HAUT[haut]} skin, "
                   f"{haar}, {ex}, wearing {anzug}, {aus}, {STIL}")
                zeilen.append({'id':f'{pid}_s{s+1}_e{e}','seed':seed,'breite':512,'hoehe':512,'prompt':p,'negativ':NEG})
with open('verhandlung.jsonl','w',encoding='utf-8') as f:
    f.write('# Erzeugt von verhandlung_bauen.py (K35i). 48 Personen × 2 Seeds × 6 Ausdrücke. python comfy_stapel.py bild verhandlung.jsonl\n')
    for z in zeilen:f.write(json.dumps(z,ensure_ascii=False)+'\n')
with open('verhandlung_personen.json','w',encoding='utf-8') as f:json.dump(personen,f,ensure_ascii=False,indent=0)
print(len(zeilen),'Prompts,',len(personen),'Personen')
