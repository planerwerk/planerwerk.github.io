#!/usr/bin/env python3
# Szenen aus ComfyUI fürs Spiel aufbereiten (W5d15, K35d §8; 3.12.2026, popolupo, vorläufig).
# Nur Pillow (ist bei ComfyUI dabei) und die Standardbibliothek. Auf dem Rechner von popolupo nicht gelaufen (dort gibt es kein Python).
#
# Aufruf im Ordner konzepte/comfy, nachdem „python comfy_stapel.py bild szenen.jsonl“ (und szenen2.jsonl) die Bilder nach export/ geholt hat:
#   python szenen_webp.py                schreibt ../../bilder/szenen/<id>.webp und ../../daten/szenen.js
#   python szenen_webp.py --nur szene_tor,szene_stadion_tag_11
#
# Je Szene ein Streifen aus drei Feldern untereinander (js/szenen.js szeneSvg):
#   1. das Bild, magentafarbene Flächen durchsichtig
#   2. Schatten und Lichter dieser Flächen (schwarz oder weiß, durchscheinend)
#   3. die Flächen als Maske (dort legt das Spiel die Vereinsfarbe hin)
# Magenta sind nur unsere Trikots, Schals und Fahnen (Prompt in szenen_bauen.py). Alles mit Pillow-Bordmitteln, darum schnell.
import os,re,sys,argparse
try:
    from PIL import Image,ImageChops,ImageFilter,ImageStat
except ImportError:
    sys.exit('Pillow fehlt. Bitte mit dem Python von ComfyUI starten, zum Beispiel: ..\\..\\..\\ComfyUI\\python_embeded\\python.exe szenen_webp.py')

MAX_BREITE=1920
MAX_BYTES=260000
ID=re.compile(r'^(szene_[a-z_]+?)(?:_(\d\d))?(?:_\d+)?(?:_\d{5}_)?\.(png|jpe?g|webp)$',re.I)
HIER=os.path.dirname(os.path.abspath(__file__))
SPIEL=os.path.normpath(os.path.join(HIER,'..','..'))

def schwelle(kanal,lo,hi=255):return kanal.point(lambda x:255 if lo<=x<=hi else 0)

def bearbeite(pfad):
    im=Image.open(pfad).convert('RGB')
    if im.width>MAX_BREITE:im=im.resize((MAX_BREITE,round(im.height*MAX_BREITE/im.width)),Image.LANCZOS)
    w,h=im.size
    H,S,V=im.convert('HSV').split()           # Farbton 0–255 entspricht 0–360°
    # Magenta: Farbton 280° bis 358°, kräftig und nicht zu dunkel
    R,G,B=im.split()
    # Magenta: Farbton 280° bis 354°, kräftig, nicht zu dunkel, dazu rot und blau deutlich über grün (sonst auch Rot und Blau, Prüfung ID11)
    kern=ImageChops.multiply(ImageChops.multiply(schwelle(H,199,251),schwelle(S,89)),schwelle(V,51))
    kern=ImageChops.multiply(kern,ImageChops.multiply(schwelle(ImageChops.subtract(B,G),20),schwelle(ImageChops.subtract(R,G),20)))
    # Saum der Kantenglättung: Nachbarn mit leichtem Magenta-Stich
    saum=ImageChops.multiply(ImageChops.multiply(kern.filter(ImageFilter.MaxFilter(3)),schwelle(H,192,255)),schwelle(S,31))
    maske=ImageChops.lighter(kern,saum)
    # Schatten und Lichter gegen den Median der Helligkeit in der Maske
    L=im.convert('L');flaeche=ImageStat.Stat(maske).sum[0]/255
    lref=int(ImageStat.Stat(L,maske).median[0]) if flaeche>50 else 128
    dunkel=L.point(lambda x:int(min(1,(lref-x)/max(lref,1))*235) if x<lref else 0)
    hell=L.point(lambda x:int(min(1,(x-lref)/max(255-lref,1))*200) if x>lref else 0)
    schatten=Image.new('RGBA',(w,h),(0,0,0,0))
    schatten.paste(Image.new('RGBA',(w,h),(0,0,0,255)),(0,0),ImageChops.multiply(dunkel,maske))
    schatten.paste(Image.new('RGBA',(w,h),(255,255,255,255)),(0,0),ImageChops.multiply(hell,maske))
    bild=im.convert('RGBA');bild.putalpha(ImageChops.invert(maske))
    weiss=Image.new('RGBA',(w,h),(255,255,255,0));weiss.putalpha(maske)
    streifen=Image.new('RGBA',(w,h*3),(0,0,0,0))
    streifen.paste(bild,(0,0));streifen.paste(schatten,(0,h));streifen.paste(weiss,(0,2*h))
    return streifen,(w,h),int(flaeche)

def speichere(bild,ziel):
    for q in (80,72,64,56):
        bild.save(ziel,'WEBP',quality=q,method=6)
        if os.path.getsize(ziel)<=MAX_BYTES:return q
    return q

def main():
    a=argparse.ArgumentParser(description='Szenen aus ComfyUI als WebP fürs Spiel')
    a.add_argument('--quelle',default=os.path.join(HIER,'export'))
    a.add_argument('--ziel',default=os.path.join(SPIEL,'bilder','szenen'))
    a.add_argument('--liste',default=os.path.join(SPIEL,'daten','szenen.js'))
    a.add_argument('--nur',default='')
    a.add_argument('--nur-liste',action='store_true',help='nichts umwandeln, nur daten/szenen.js aus den Ordnern neu schreiben (Paket 5: fertige WebP)')
    x=a.parse_args()
    nur={s.strip() for s in x.nur.split(',') if s.strip()}
    os.makedirs(x.ziel,exist_ok=True)
    # je id (Name und Fassung) die neueste Datei
    quellen={}
    for n in os.listdir(x.quelle) if os.path.isdir(x.quelle) else []:
        m=ID.match(n)
        if not m:continue
        i=m.group(1)+('_'+m.group(2) if m.group(2) else '');p=os.path.join(x.quelle,n)
        if nur and i not in nur:continue
        if i not in quellen or os.path.getmtime(p)>os.path.getmtime(quellen[i]):quellen[i]=p
    if not quellen and not x.nur_liste:sys.exit(f'Keine Szenen in {x.quelle} gefunden (Dateinamen wie szene_tor.png oder szene_stadion_tag_11.png).')
    for k,(i,p) in enumerate(sorted(quellen.items()) if not x.nur_liste else [],1):
        try:bild,gr,fl=bearbeite(p)
        except Exception as e:print(f'{i}: übersprungen ({e})');continue
        z=os.path.join(x.ziel,i+'.webp');q=speichere(bild,z)
        print(f'[{k}/{len(quellen)}] {i}: {gr[0]}×{gr[1]}, Qualität {q}, {os.path.getsize(z)//1024} KB, Magenta {fl} Pixel')
    # Liste fürs Spiel aus allen Bildern im Zielordner
    v={};gr={};st={}
    for n in sorted(os.listdir(x.ziel)):
        # Paket 5 (10.12.): Stadien je Verein (stadion5_FCB_tag_a: Fassungen tag_a, tag_b, nacht_a, nacht_b) und neue Szenen (szene5_arzt_a: Fassungen a bis c)
        m=re.match(r'^(szene_[a-z_]+?)(?:_(\d\d))?\.webp$',n) or re.match(r'^(stadion5_[A-Z0-9]+)_((?:tag|nacht)_[a-z])\.webp$',n) or re.match(r'^(szene5_[a-z_]+?)_([a-z])\.webp$',n)
        if not m:continue
        name=m.group(1);v.setdefault(name,[]).append(m.group(2) or '')
        try:
            with Image.open(os.path.join(x.ziel,n)) as b:
                # Streifen (drei Felder untereinander, jedes breiter als hoch; das Panorama ist als Streifen quadratisch, Prüfung IE6) oder einfaches Bild aus ComfyUI (ID3)
                streifen=b.height%3==0 and b.width/(b.height/3)>1.6 and b.width/b.height<1.2;w,h=(b.width,b.height//3) if streifen else (b.width,b.height)
                if streifen:st[name+('_'+m.group(2) if m.group(2) else '')]=1
                if (w,h)!=(1280,720):gr[name]=[w,h]
        except Exception:pass
    import json
    # Clips und Intro (bilder/videos), sonst fielen sie beim Schreiben der Liste weg
    vd=os.path.join(SPIEL,'bilder','videos');vid={}
    for n in sorted(os.listdir(vd)) if os.path.isdir(vd) else []:
        m=re.match(r'^(szene_[a-z_]+|intro|stadion5_[A-Z0-9]+_(?:tag|nacht)_[a-z]|szene5_[a-z_]+_[a-z])\.webm$',n) # Paket 5: Clip je Fassung
        if m:vid[m.group(1)]=1
    kopf=('// Szenen als Bild (W5d15, K35d §8): welche Bilder in bilder/szenen liegen. Erzeugt von flutlicht-tools/bilderliste.pl oder konzepte/comfy/szenen_webp.py, nicht von Hand bearbeiten.\n'
          "// v: je Szene die Fassungen ('' Grundfassung, sonst Wetter und Blickwinkel wie '11'). gr: Größe, wenn nicht 1280×720. st: Streifen mit drei Feldern (szenen_webp.py), sonst einfache Bilder. vid: Clips in bilder/videos.\n"
          '// Paket 5: stadion5_<Kürzel> (Fassungen tag_a … nacht_b) und szene5_<Anlass> (a bis c); vid auch je Fassung (szene5_arzt_a).\n')
    with open(x.liste,'w',encoding='utf-8',newline='\n') as f:
        f.write(kopf+'const SZENEN='+json.dumps({'v':v,'gr':gr,'st':st,'vid':vid},ensure_ascii=False,separators=(',',':'))+';\n')
    print(f'Fertig: {sum(len(l) for l in v.values())} Bilder zu {len(v)} Szenen in {x.ziel}, Liste in {x.liste}.')

if __name__=='__main__':main()
