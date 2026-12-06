#!/usr/bin/env python3
# Gesichter der Verhandlungspartner fürs Spiel aufbereiten (K35i §4; 6.12.2026, Claude). Nur Pillow (ist bei ComfyUI dabei) und die Standardbibliothek.
# Nimmt aus export/ die Bilder vh_<rolle>_<m|w><nr>_s<seed>_e<1–6>.png, wählt je Person den Seed, bei dem die sechs Ausdrücke außerhalb des Gesichts
# am ähnlichsten sind (dieselbe Person, dieselbe Kleidung), und schreibt:
#   <ziel>/bilder/verhandlung/<person>_e<1–6>.webp   (256×256)
#   <ziel>/daten/verhandlung.js                       (VH_GESICHTER: Personen mit Rolle, Geschlecht, Alter, Haut und Wert der Ähnlichkeit)
#   <ziel>/uebersicht_verhandlung.jpg                 (alle gewählten Personen, je Zeile die sechs Ausdrücke, zum Ansehen)
# Aufruf: python verhandlung_webp.py [--quelle export] [--ziel fertig]
import os,re,sys,json,argparse
try:
    from PIL import Image,ImageChops,ImageStat
except ImportError:
    sys.exit('Pillow fehlt. Bitte mit dem Python von ComfyUI starten (START.bat macht das von selbst).')
HIER=os.path.dirname(os.path.abspath(__file__))
NAME=re.compile(r'^(vh_[a-z]+_[mw]\d\d)_s(\d)_e([1-6])(?:_\d+)?\.(png|jpg|jpeg|webp)$')

def rand(img):
    # Bild ohne die Gesichtsmitte (Ausdruck), klein und grau: Haare, Kleidung und Hintergrund sollen bei allen sechs gleich sein
    k=img.convert('L').resize((32,32))
    for x in range(10,22):
        for y in range(8,22):k.putpixel((x,y),0)
    return k

def abstand(a,b):return sum(ImageStat.Stat(ImageChops.difference(a,b)).mean)

def main():
    a=argparse.ArgumentParser();a.add_argument('--quelle',default=os.path.join(HIER,'export'));a.add_argument('--ziel',default=os.path.join(HIER,'fertig'))
    x=a.parse_args()
    if not os.path.isdir(x.quelle):sys.exit(f'Kein Ordner {x.quelle}')
    gruppen={}
    for n in sorted(os.listdir(x.quelle)):
        m=NAME.match(n)
        if m:gruppen.setdefault(m.group(1),{}).setdefault(int(m.group(2)),{})[int(m.group(3))]=os.path.join(x.quelle,n)
    personen={}
    try:
        for p in json.load(open(os.path.join(HIER,'verhandlung_personen.json'),encoding='utf-8')):personen[p['id']]=p
    except Exception:pass
    out_b=os.path.join(x.ziel,'bilder','verhandlung');os.makedirs(out_b,exist_ok=True);os.makedirs(os.path.join(x.ziel,'daten'),exist_ok=True)
    liste=[];zeilen=[]
    for pid,seeds in sorted(gruppen.items()):
        best=None
        for s,bilder in seeds.items():
            if len(bilder)<6:continue
            imgs={e:Image.open(f).convert('RGB') for e,f in bilder.items()};r0=rand(imgs[3])
            wert=sum(abstand(rand(imgs[e]),r0) for e in imgs if e!=3)/5
            if best is None or wert<best[0]:best=(wert,s,imgs)
        if not best:print(f'{pid}: keine vollständige Reihe mit sechs Ausdrücken, übersprungen');continue
        wert,s,imgs=best
        for e,img in imgs.items():
            klein=img.resize((256,256),Image.LANCZOS);klein.save(os.path.join(out_b,f'{pid}_e{e}.webp'),'WEBP',quality=82,method=6)
        info=dict(personen.get(pid,{'id':pid}));info['id']=pid;info['seed']=s;info['aehnlich']=round(wert,1);liste.append(info)
        zeilen.append([imgs[e].resize((128,128)) for e in range(1,7)])
        print(f'{pid}: Seed {s}, Unterschied außerhalb des Gesichts {wert:.1f}')
    with open(os.path.join(x.ziel,'daten','verhandlung.js'),'w',encoding='utf-8') as f:
        f.write('// Gesichter der Verhandlungspartner (K35i §4), erzeugt von konzepte/comfy/verhandlung_webp.py. Je Person sechs Ausdrücke e1 (strahlend) bis e6 (wütend).\n')
        f.write('const VH_GESICHTER='+json.dumps(liste,ensure_ascii=False)+';\n')
    if zeilen:
        bogen=Image.new('RGB',(6*128,len(zeilen)*128),'white')
        for i,z in enumerate(zeilen):
            for j,b in enumerate(z):bogen.paste(b,(j*128,i*128))
        bogen.save(os.path.join(x.ziel,'uebersicht_verhandlung.jpg'),quality=80)
    print(f'{len(liste)} Personen nach {out_b}')

if __name__=='__main__':main()
