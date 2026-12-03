# Baut gesichter.jsonl aus den Aussehenswerten des Spiels (K35d §7, W5d14). Nur Python, keine Zusatzpakete.
# Aufruf im Ordner konzepte/comfy: python gesichter_bauen.py   (liest ../../daten/spieler-tm.js)
# Schlüssel Spieler: sp_h{Haut 1-5}_f{Haarfarbe 0-6}_{Frisur}_b{Bart 0-3}_v{Fassung}
#   Haut aus 0-7: 0,1→1 2→2 3,4→3 5→4 6,7→5. Haarfarbe: 0 schwarz, 1 dunkelbraun (auch braun), 2 hellbraun, 3 dunkelblond, 4 blond, 5 rot, 6 grau.
#   Frisur: glatze rasiert kurz lockenkurz mittel locken afro lang dutt zoepfe iro. Bart: 0 kein, 1 Stoppeln, 2 Schnauzer/Ziegenbart, 3 Vollbart.
#   Fassungen je Schlüssel: 1 + Spieler/15, höchstens 8. Dazu ein Grundraster als Rückfall (jede Haut × Haarfarbe, kurz, ohne Bart; Glatze je Haut).
# Schlüssel Trainer und Stab: tr_{m|w}_h{1-5}_a{35|45|55|65}_{jacke|anzug}_v{1-2}
import json, os, re, random
HIER = os.path.dirname(os.path.abspath(__file__))
QUELLE = os.path.join(HIER, '..', '..', 'daten', 'spieler-tm.js')
STIL = ('plain light pale blue background, flat vector illustration, thick dark navy outlines, bold flat colors, simple clean shapes, '
        'friendly cartoon style like a 1990s football manager game, no text, no letters, no numbers, no logos, no watermark')
NEG = 'text, letters, numbers, logo, watermark, badge, crest, stripes on the shirt, real person, photo, realistic, deformed face, extra eyes, blurry, old, wrinkles'
HAUT = {1: 'light skin', 2: 'light tan skin', 3: 'medium brown skin', 4: 'brown skin', 5: 'deep dark brown skin'}
FARBE = ['black', 'dark brown', 'light brown', 'dark blond', 'blond', 'red', 'grey']
FRISUR = {'glatze': 'a completely bald head', 'rasiert': 'very short buzz cut {f} hair', 'kurz': 'short neat {f} hair',
          'lockenkurz': 'short curly {f} hair', 'mittel': 'medium length {f} hair', 'locken': 'medium length curly {f} hair',
          'afro': '{f} afro hair', 'lang': 'long {f} hair, masculine face', 'dutt': '{f} hair tied back in a man bun, masculine face',
          'zoepfe': '{f} braided hair, masculine face', 'iro': '{f} mohawk hairstyle'}
BART = ['clean shaven, smooth face', 'light stubble', 'a small moustache and goatee in {f}', 'a full beard in {f}']

def schluessel(a):
    h = [1, 1, 2, 3, 3, 4, 5, 5][a[0]] if a[0] is not None else 1
    f = {None: 1, 0: 0, 1: 1, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 7: 6}[a[1]]
    L, St, E = a[2], a[3], a[4]
    if E == 4: fr = 'iro'
    elif E == 2: fr = 'dutt'
    elif E == 3: fr = 'zoepfe'
    elif L is None or L == 2: fr = 'lockenkurz' if (St or 0) >= 2 else 'kurz'
    elif L == 0: fr = 'glatze'
    elif L == 1: fr = 'rasiert'
    elif L == 3: fr = 'afro' if St == 3 else 'locken' if St == 2 else 'mittel'
    else: fr = 'afro' if St == 3 else 'lang'
    if fr == 'glatze': f = 0
    b = {None: 0, 0: 0, 1: 1, 2: 2, 3: 2, 4: 2, 5: 2, 6: 3}[a[6]]
    return h, f, fr, b

def spieler_prompt(h, f, fr, b, alt):
    fn = FARBE[f]
    alter = 'about 34 years old with prematurely grey hair but a youthful face' if f == 6 else ('about 29 years old' if alt else 'about 22 years old, youthful face')
    haar = FRISUR[fr].format(f=fn)
    return (f'portrait of a football player, head and shoulders, facing the viewer, a young man {alter} with {HAUT[h]}, {haar}, '
            f'{BART[b].format(f=fn)}, friendly calm expression, wearing a plain bright magenta football jersey with a round collar, {STIL}')

def main():
    text = open(QUELLE, encoding='utf-8').read()
    zahl, alt = {}, {}
    for jahr, inner in re.findall(r'":\["(\d{4})-[^\[\]]*\[([^\]]*)\]', text):
        a = [None if x.strip() == 'null' else int(x) for x in inner.split(',')]
        k = schluessel(a)
        zahl[k] = zahl.get(k, 0) + 1
        alt[k] = alt.get(k, 0) + (1 if 2026 - int(jahr) >= 30 else 0)
    for h in range(1, 6):
        for f in range(6):
            zahl.setdefault((h, f, 'kurz', 0), 0)
        zahl.setdefault((h, 0, 'glatze', 0), 0)
    rnd = random.Random(2026)
    zeilen = []
    for (h, f, fr, b), n in sorted(zahl.items()):
        for v in range(1, min(8, 1 + n // 15) + 1):
            alt_ = alt.get((h, f, fr, b), 0) * 2 > n and v % 2 == 0
            zeilen.append({'id': f'sp_h{h}_f{f}_{fr}_b{b}_v{v}', 'seed': rnd.randint(1, 99999), 'breite': 512, 'hoehe': 512,
                           'prompt': spieler_prompt(h, f, fr, b, alt_), 'negativ': NEG})
    haar_m = {35: ['short neat dark brown hair', 'short black hair, light stubble'], 45: ['short dark hair with grey temples', 'a completely bald head, short grey beard'],
              55: ['short grey hair, receding hairline', 'short salt and pepper hair, glasses'], 65: ['short white hair', 'bald with a grey fringe, glasses']}
    haar_w = {35: ['shoulder length brown hair', 'blond hair in a ponytail'], 45: ['short dark bob haircut', 'medium length auburn hair, glasses'],
              55: ['short grey pixie haircut', 'chin length blond hair, glasses'], 65: ['short white hair', 'grey hair in a low bun, glasses']}
    kleid = {'jacke': 'wearing a plain bright magenta zip-up training jacket', 'anzug': 'wearing a dark navy suit, white shirt and a plain magenta tie'}
    kleid_w = {'jacke': kleid['jacke'], 'anzug': 'wearing a dark navy blazer over a white blouse with a plain magenta scarf'}
    for g, wer, haare in (('m', 'a man', haar_m), ('w', 'a woman', haar_w)):
        for h in range(1, 6):
            for a in (35, 45, 55, 65):
                for k in ('jacke', 'anzug'):
                    for v in (1, 2):
                        p = (f'portrait of a football coach, head and shoulders, facing the viewer, {wer} about {a} years old with {HAUT[h]}, '
                             f'{haare[a][v - 1]}, confident friendly expression, {(kleid if g == "m" else kleid_w)[k]}, {STIL}')
                        zeilen.append({'id': f'tr_{g}_h{h}_a{a}_{k}_v{v}', 'seed': rnd.randint(1, 99999), 'breite': 512, 'hoehe': 512,
                                       'prompt': p, 'negativ': NEG.replace(', old, wrinkles', '')})
    ziel = os.path.join(HIER, 'gesichter.jsonl')
    with open(ziel, 'w', encoding='utf-8') as d:
        d.write('# Erzeugt von gesichter_bauen.py (K35d §7). Spieler sp_…, Trainer und Stab tr_…. Alles: python comfy_stapel.py bild gesichter.jsonl\n')
        for z in zeilen:
            d.write(json.dumps(z, ensure_ascii=False) + '\n')
    nachtrag(rnd, kleid, kleid_w)
    sp = sum(1 for z in zeilen if z['id'].startswith('sp_'))
    print(f'{len(zahl)} Schlüssel, {sp} Spielerbilder, {len(zeilen) - sp} Trainerbilder → {ziel}')

# Nachtrag 3.12. (Nutzer): Trainer und Stab hatten nur Hauttöne, aber keine typischen Frisuren und Gesichtszüge.
# Nur die fehlenden Phänotypen, als eigene Datei: tr_{m|w}_{phaenotyp}_a{Alter}_{jacke|anzug}
PHAENO = {
  'schwarz': ('a Black {wer} with deep dark brown skin and African features',
              {'m': {35: 'short black coily hair and a short beard', 45: 'black locs tied back', 55: 'a short grey afro and a grey beard', 65: 'a bald head and a white beard'},
               'w': {35: 'long black box braids', 45: 'a black afro', 55: 'black locs in a bun with grey strands', 65: 'short natural grey coily hair'}}),
  'schwarz2': ('a Black {wer} with dark brown skin and African features',
               {'m': {35: 'black cornrows', 45: 'a black high top fade', 55: 'short black hair with grey temples and a goatee', 65: 'short white coily hair'},
                'w': {35: 'black braids in a high bun', 45: 'short black natural hair', 55: 'shoulder length black twists', 65: 'a short grey afro'}}),
  'ostasien': ('an East Asian {wer} with light skin',
               {'m': {35: 'short straight black hair', 45: 'black hair with a side part, glasses', 55: 'short grey hair', 65: 'thin white hair, glasses'},
                'w': {35: 'long straight black hair', 45: 'a black bob haircut', 55: 'short black hair with grey strands, glasses', 65: 'short grey hair'}}),
  'suedasien': ('a South Asian {wer} with brown skin',
                {'m': {35: 'short black hair and a trimmed black beard', 45: 'wavy black hair', 55: 'grey hair and a grey moustache', 65: 'white hair, glasses'},
                 'w': {35: 'long black hair in a braid', 45: 'black hair in a low bun', 55: 'black hair with grey strands, glasses', 65: 'grey hair in a bun'}}),
  'nahost': ('a Middle Eastern {wer} with olive skin',
             {'m': {35: 'short black hair and a full black beard', 45: 'black hair and a short beard with grey', 55: 'grey hair, receding hairline', 65: 'white hair and a white beard'},
              'w': {35: 'long dark wavy hair', 45: 'a plain dark headscarf', 55: 'dark hair with grey strands, glasses', 65: 'a plain light headscarf, glasses'}}),
}

def nachtrag(rnd, kleid, kleid_w):
    ziel = os.path.join(HIER, 'gesichter_nachtrag.jsonl')
    n = 0
    with open(ziel, 'w', encoding='utf-8') as d:
        d.write('# Nachtrag Trainer und Stab: fehlende Phänotypen (gesichter_bauen.py). python comfy_stapel.py bild gesichter_nachtrag.jsonl\n')
        for ph, (wer_t, haare) in PHAENO.items():
            for g, wer in (('m', 'man'), ('w', 'woman')):
                for a in (35, 45, 55, 65):
                    for k in ('jacke', 'anzug'):
                        p = (f'portrait of a football coach, head and shoulders, facing the viewer, {wer_t.format(wer=wer)}, about {a} years old, '
                             f'{haare[g][a]}, confident friendly expression, {(kleid if g == "m" else kleid_w)[k]}, {STIL}')
                        d.write(json.dumps({'id': f'tr_{g}_{ph}_a{a}_{k}', 'seed': rnd.randint(1, 99999), 'breite': 512, 'hoehe': 512,
                                            'prompt': p.replace('bright magenta', 'vivid magenta pink'), 'negativ': NEG.replace(', old, wrinkles', '') + ', red clothes'}, ensure_ascii=False) + '\n')
                        n += 1
        # Spieler mit Haut 5 kamen im ersten Lauf nur mittelbraun heraus: gleiche ids neu, eindeutig schwarz
        for l in open(os.path.join(HIER, 'gesichter.jsonl'), encoding='utf-8'):
            if l.startswith('{"id": "sp_h5_'):
                z = json.loads(l)
                z['prompt'] = z['prompt'].replace('with deep dark brown skin', 'with very dark brown skin and African features, a Black man')
                d.write(json.dumps(z, ensure_ascii=False).replace('bright magenta', 'vivid magenta pink') + '\n')
                n += 1
    print(f'Nachtrag: {n} Trainerbilder → {ziel}')

if __name__ == '__main__':
    main()
