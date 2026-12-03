#!/usr/bin/env python3
# Gesichter aus ComfyUI fürs Spiel aufbereiten (W5d14, K35d §7.4 und §7.5; 3.12.2026, popolupo, vorläufig).
# Nur Pillow (ist bei ComfyUI dabei) und die Standardbibliothek. Auf dem Rechner von popolupo nicht gelaufen (dort gibt es kein Python).
#
# Aufruf im Ordner konzepte/comfy, nachdem „python comfy_stapel.py bild gesichter.jsonl“ die Bilder nach export/ geholt hat:
#   python gesichter_webp.py                 nimmt export/, schreibt ../../bilder/gesichter/<id>.webp und ../../daten/gesichter.js
#   python gesichter_webp.py --quelle ordner andere Quelle
#   python gesichter_webp.py --nur sp_h1_f1_kurz_b0_v1,tr_w_h2_a45_jacke_v1
#
# Je Gesicht ein Streifen aus vier Feldern zu 256×256 (js/gesichter.js gesichtBild):
#   1. das Gesicht, Hintergrund und Trikot durchsichtig
#   2. die Schatten und Lichter des Trikots (schwarz oder weiß, durchscheinend)
#   3. das Trikot als Maske (dort legt das Spiel die Vereinsfarbe hin)
#   4. der Kragen als Maske (dort legt das Spiel die zweite Farbe hin)
# Das Trikot ist im Bild magenta (Farbton um 300°). Genommen werden nur magentafarbene Flächen, die am unteren Bildrand hängen (§7.2).
import os,re,sys,json,argparse,colorsys
from collections import deque
try:
    from PIL import Image
except ImportError:
    sys.exit('Pillow fehlt. Bitte mit dem Python von ComfyUI starten, zum Beispiel: ..\\..\\..\\ComfyUI\\python_embeded\\python.exe gesichter_webp.py')

GR=256                       # Kantenlänge eines Feldes
MAX_BYTES=20000              # Ziel je Bild (§7.4)
BAND=8                       # Höhe des Kragens in Pixeln
LINIE=(35,49,74)             # Farbe der Umrisse im Stil der Bilder (dunkles Marineblau)
# Namen wie in gesichter_bauen.py: sp_h1_f1_kurz_b0_v1, tr_w_h2_a45_jacke_v1, Nachtrag tr_m_schwarz_a35_anzug (ohne Fassung)
ID=re.compile(r'^(sp_h[1-5]_f[0-6]_[a-z]+_b[0-3]_v\d+|tr_[mw]_(?:h[1-5]|schwarz2?|ostasien|suedasien|nahost)_a\d\d_(?:jacke|anzug)(?:_v\d+)?)')
PHAENO_HAUT={'schwarz':5,'schwarz2':5,'ostasien':1,'suedasien':4,'nahost':3}   # Hautstufe der Nachtrag-Bilder für die Auswahl im Spiel
HIER=os.path.dirname(os.path.abspath(__file__))
SPIEL=os.path.normpath(os.path.join(HIER,'..','..'))

def hsv(c):return colorsys.rgb_to_hsv(c[0]/255,c[1]/255,c[2]/255)
def ist_magenta(c,s_min=0.3):
    # Farbton bis 354°, dazu rot und blau deutlich über grün, sonst fängt es Rot, Blau und Lippen (Prüfung ID11)
    h,s,v=hsv(c);k=20 if s_min>=0.3 else 6
    return 280/360<=h<=354/360 and s>=s_min and v>=0.2 and c[2]-c[1]>=k and c[0]-c[1]>=k
def abstand(a,b):return ((a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2)**0.5
def nachbarn(x,y):
    for nx,ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
        if 0<=nx<GR and 0<=ny<GR:yield nx,ny

def bearbeite(pfad):
    im=Image.open(pfad).convert('RGB').resize((GR,GR),Image.LANCZOS)
    roh=list(im.getdata());rgb=[roh[y*GR:(y+1)*GR] for y in range(GR)]   # rgb[y][x]
    # 1) Hintergrund: Farbe aus den oberen Ecken, von allen Rändern aus fluten (auch leichte Verläufe)
    ecken=[rgb[y][x] for y in range(6) for x in list(range(6))+list(range(GR-6,GR))]
    bg=tuple(sorted(c[i] for c in ecken)[len(ecken)//2] for i in range(3))
    hg=[[False]*GR for _ in range(GR)];q=deque()
    for i in range(GR):
        for x,y in ((i,0),(i,GR-1),(0,i),(GR-1,i)):
            if not hg[y][x] and abstand(rgb[y][x],bg)<=40:hg[y][x]=True;q.append((x,y))
    while q:
        x,y=q.popleft()
        for nx,ny in nachbarn(x,y):
            if hg[ny][nx]:continue
            c=rgb[ny][nx];d=abstand(c,bg)
            if d<=40 or (d<=75 and abstand(c,rgb[y][x])<=12):hg[ny][nx]=True;q.append((nx,ny))
    # 2) Trikot: magentafarbene Flächen, die am unteren Rand hängen
    tr=[[False]*GR for _ in range(GR)];q=deque()
    for x in range(GR):
        if not hg[GR-1][x] and ist_magenta(rgb[GR-1][x]):tr[GR-1][x]=True;q.append((x,GR-1))
    while q:
        x,y=q.popleft()
        for nx,ny in nachbarn(x,y):
            if not tr[ny][nx] and not hg[ny][nx] and ist_magenta(rgb[ny][nx]):tr[ny][nx]=True;q.append((nx,ny))
    # Saum der Kantenglättung: angrenzende Pixel mit leichtem Magenta-Stich gehören noch zum Trikot
    saum=[(x,y) for y in range(GR) for x in range(GR) if not tr[y][x] and not hg[y][x] and any(tr[ny][nx] for nx,ny in nachbarn(x,y)) and ist_magenta(rgb[y][x],0.12)]
    for x,y in saum:tr[y][x]=True
    # 3) Schatten und Lichter: Helligkeit gegen den Median des Trikots
    hell=lambda c:(max(c)+min(c))/510
    L=sorted(hell(rgb[y][x]) for y in range(GR) for x in range(GR) if tr[y][x]);lref=L[len(L)//2] if L else 0.5
    def schatten(c):
        l=hell(c)
        if l<lref:return (0,0,0,int(min(1,(lref-l)/max(lref,0.05))*235))
        return (255,255,255,int(min(1,(l-lref)/max(1-lref,0.05))*200))
    # 4) Kragen: Spalten um die Mitte, über denen kein Hintergrund liegt (Hals statt Schulter), ein Band unter der Oberkante
    oben=[next((y for y in range(GR) if tr[y][x]),None) for x in range(GR)]
    hals=[x for x in range(int(GR*0.2),int(GR*0.8)) if oben[x] is not None and oben[x]>=14 and not any(hg[y][x] or tr[y][x] for y in range(oben[x]-12,oben[x]))]
    laeufe=[]                 # zusammenhängende Spalten, davon die der Mitte am nächsten
    for x in hals:
        if laeufe and x==laeufe[-1][-1]+1:laeufe[-1].append(x)
        else:laeufe.append([x])
    beste=min(laeufe,key=lambda l:abs(sum(l)/len(l)-GR/2)) if laeufe else []
    kr=[[False]*GR for _ in range(GR)]
    for x in beste:
        for y in range(oben[x],min(GR,oben[x]+BAND)):
            if tr[y][x]:kr[y][x]=True
    # 5) Punkt fürs Wappen: rechte Brust aus Sicht des Betrachters
    ax=round(GR*0.655);ay=226
    if oben[ax] is not None:ay=min(GR-16,oben[ax]+34)
    if not tr[ay][ax]:
        nah=[(abs(x-ax)+abs(y-ay),x,y) for y in range(max(0,ay-12),min(GR,ay+13)) for x in range(max(0,ax-12),min(GR,ax+13)) if tr[y][x]]
        if nah:_,ax,ay=min(nah)
    # 6) Streifen zusammensetzen
    daten=[]
    for y in range(GR):
        reihe=[]
        for x in range(GR):   # Feld 1: Gesicht
            c=rgb[y][x]
            if hg[y][x] or tr[y][x]:reihe.append((0,0,0,0))
            elif any(tr[ny][nx] for nx,ny in nachbarn(x,y)) and ist_magenta(c,0.06):reihe.append(LINIE+(255,))   # Rest-Saum wird Umriss, sonst bleibt ein Magenta-Rand
            else:reihe.append(c+(255,))
        reihe+= [schatten(rgb[y][x]) if tr[y][x] else (0,0,0,0) for x in range(GR)]        # Feld 2
        reihe+= [(255,255,255,255) if tr[y][x] else (255,255,255,0) for x in range(GR)]    # Feld 3
        reihe+= [(255,255,255,255) if kr[y][x] else (255,255,255,0) for x in range(GR)]    # Feld 4
        daten+=reihe
    bild=Image.new('RGBA',(4*GR,GR));bild.putdata(daten)
    return bild,[ax,ay],sum(map(sum,tr))

def speichere(bild,ziel):
    for q in (82,74,66,58,50):
        bild.save(ziel,'WEBP',quality=q,method=6)
        if os.path.getsize(ziel)<=MAX_BYTES:return q
    return q

def alte_liste(pfad):
    try:
        with open(pfad,encoding='utf-8') as f:t=f.read()
        return json.loads(t.split('const GESICHTER=',1)[1].rsplit(';',1)[0])
    except Exception:return {'sp':{},'tr':[],'an':{}}

def main():
    a=argparse.ArgumentParser(description='Gesichter aus ComfyUI als WebP fürs Spiel')
    a.add_argument('--quelle',default=os.path.join(HIER,'export'))
    a.add_argument('--ziel',default=os.path.join(SPIEL,'bilder','gesichter'))
    a.add_argument('--liste',default=os.path.join(SPIEL,'daten','gesichter.js'))
    a.add_argument('--nur',default='')
    x=a.parse_args()
    nur={s.strip() for s in x.nur.split(',') if s.strip()}
    os.makedirs(x.ziel,exist_ok=True)
    # je id die neueste Datei in der Quelle (comfy_stapel.py legt Wiederholungen als <id>_2.png ab, --holen als <id>_00001_.png)
    quellen={}
    for n in os.listdir(x.quelle) if os.path.isdir(x.quelle) else []:
        m=ID.match(n)
        if not m or not n.lower().endswith(('.png','.jpg','.jpeg','.webp')):continue
        i=m.group(1);p=os.path.join(x.quelle,n)
        if nur and i not in nur:continue
        if i not in quellen or os.path.getmtime(p)>os.path.getmtime(quellen[i]):quellen[i]=p
    if not quellen:sys.exit(f'Keine Gesichter in {x.quelle} gefunden (Dateinamen wie sp_h1_f1_kurz_b0_v1.png oder tr_w_h2_a45_jacke_v1.png).')
    alt=alte_liste(x.liste);anker=dict(alt.get('an',{}));ohne=[]
    for k,(i,p) in enumerate(sorted(quellen.items()),1):
        try:bild,an,flaeche=bearbeite(p)
        except Exception as e:print(f'{i}: übersprungen ({e})');continue
        q=speichere(bild,os.path.join(x.ziel,i+'.webp'));anker[i]=an
        if i.startswith('sp_') and flaeche<800:ohne.append(i)
        print(f'[{k}/{len(quellen)}] {i}: Qualität {q}, {os.path.getsize(os.path.join(x.ziel,i+".webp"))//1024} KB, Trikot {flaeche} Pixel')
    # Liste fürs Spiel aus allen Bildern im Zielordner
    sp={};tr=[];an={};st={}
    for n in sorted(os.listdir(x.ziel)):
        m=ID.match(n)
        if not m or not n.endswith('.webp'):continue
        i=m.group(1)
        try:
            with Image.open(os.path.join(x.ziel,n)) as b:
                if b.width==4*b.height:st[i]=1   # Streifen mit vier Feldern; einfache Bilder aus ComfyUI färbt das Spiel per Filter (Prüfung ID3)
        except Exception:pass
        if i.startswith('sp_'):
            k,v=re.match(r'sp_(h\d_f\d_[a-z]+_b\d)_v(\d+)$',i).groups();sp.setdefault(k,[]).append(int(v))
        else:
            t=re.match(r'tr_([mw])_(h(\d)|[a-z0-9]+)_a(\d\d)_(jacke|anzug)',i)
            ph='' if t.group(3) else t.group(2);h=int(t.group(3)) if t.group(3) else PHAENO_HAUT.get(ph,3)
            tr.append([i,t.group(1),int(t.group(4)),h,ph,t.group(5)])
        an[i]=anker.get(i,[168,226])
    for k in sp:sp[k].sort()
    kopf=('// Gesichter als Bild (W5d14, K35d §7): welche Bilder in bilder/gesichter liegen. Erzeugt von konzepte/comfy/gesichter_webp.py, nicht von Hand bearbeiten.\n'
          '// sp: Spieler je Schlüssel (js/gesichter.js gesichtSchluessel) die vorhandenen Fassungen. tr: Trainer und Stab [id, Geschlecht, Alter, Haut, Phänotyp oder leer, Kleidung].\n'
          '// an: Punkt für das Wappen je Bild (x, y im Feld 256×256). Leer: Das Spiel zeichnet alle Gesichter wie bisher.\n')
    with open(x.liste,'w',encoding='utf-8',newline='\n') as f:
        f.write(kopf+'const GESICHTER='+json.dumps({'sp':sp,'tr':tr,'an':an,'st':st},ensure_ascii=False,separators=(',',':'))+';\n')
    print(f'Fertig: {sum(len(v) for v in sp.values())} Spielerbilder, {len(tr)} Trainerbilder in {x.ziel}, Liste in {x.liste}.')
    if ohne:print('Achtung, kaum Trikot gefunden (bitte ansehen, eventuell neu erzeugen):',', '.join(ohne))

if __name__=='__main__':main()
