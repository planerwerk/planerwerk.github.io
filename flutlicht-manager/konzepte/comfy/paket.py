#!/usr/bin/env python3
# Ein Klick für alles (K35h W5i8 und K35i §4; 6.12.2026, Claude). START.bat ruft dieses Skript mit dem Python von ComfyUI auf.
# Reihenfolge: 1. Gesichter der Verhandlungspartner (Z-Image), 2. Intro-Song (ACE-Step 1.5, lädt das Modell bei Bedarf selbst),
# 3. Startbilder fürs Intro (Z-Image), 4. Intro-Videos (MiniMax H3, Bild zu Video), 5. Gesichter in WebP umwandeln, 6. alles in FERTIG_fuer_Claude.zip.
# Was schon fertig ist, wird beim nächsten Start übersprungen (--fehlende). Fehlt ein Modell oder ein Knoten, fällt nur dieser Schritt aus.
# Nur Standardbibliothek (dazu Pillow für Schritt 5, ist bei ComfyUI dabei).
import os,sys,json,time,shutil,zipfile,subprocess,urllib.request,urllib.error
HIER=os.path.dirname(os.path.abspath(__file__));EXPORT=os.path.join(HIER,'export');FERTIG=os.path.join(HIER,'fertig')
LOG=open(os.path.join(HIER,'paket_log.txt'),'a',encoding='utf-8')
def sag(*t):
    s=' '.join(str(x) for x in t);print(s,flush=True);LOG.write(s+'\n');LOG.flush()
ACE='ace_step_1.5_turbo_aio.safetensors'
ACE_URL=os.environ.get('ACE_URL') or 'https://huggingface.co/Comfy-Org/ace_step_1.5_ComfyUI_files/resolve/main/checkpoints/'+ACE
ZIMAGE='z_image_turbo_int8_convrot.safetensors'
MINIMAX='minimax_h3_fl2va_pruned_int8_convrot.safetensors'

def hole(server,pfad,timeout=30):
    with urllib.request.urlopen(server+pfad,timeout=timeout) as r:return json.loads(r.read().decode('utf-8'))

def finde_server():
    kandidaten=[a for a in sys.argv[1:] if a.startswith('http')]+[os.environ.get('COMFY_SERVER','')]+[f'http://127.0.0.1:{p}' for p in (8188,8000,8001,8189,8080)]
    for runde in range(60):
        for s in [k.rstrip('/') for k in kandidaten if k]:
            try:hole(s,'/system_stats',3);return s
            except Exception:pass
        if runde==0:sag('ComfyUI antwortet noch nicht. Bitte ComfyUI starten, ich warte bis zu 10 Minuten und versuche es alle 10 Sekunden.')
        time.sleep(10)
    sag('ComfyUI nicht gefunden (Ports 8188, 8000, 8001, 8189, 8080). Abbruch.');return None

def hat(menge,name):return not menge or any(m.replace('\\','/').split('/')[-1]==name for m in menge)  # leere Liste: nicht prüfbar, dann versuchen

def modelle(server,ordner):
    try:return set(hole(server,f'/models/{ordner}'))
    except Exception:return set()

def auswahl(oi,knoten,feld):
    # Dateiliste eines Lade-Knotens aus /object_info (genauer als /models, enthält Unterordner)
    try:
        art=oi[knoten]['input']['required'][feld]
        return set(art[0] if isinstance(art[0],list) else art[1].get('options',[]))
    except Exception:return set()

def pillow_da():
    return subprocess.run([sys.executable,'-c','import PIL'],capture_output=True).returncode==0

def pillow_holen():
    if pillow_da():return True
    sag('Pillow fehlt in diesem Python, ich installiere es nach (pip install pillow) …')
    for befehl in ([sys.executable,'-m','pip','install','--quiet','pillow'],[sys.executable,'-m','pip','install','--quiet','--user','pillow'],[sys.executable,'-m','ensurepip','--user']):
        try:subprocess.run(befehl,capture_output=True,timeout=600)
        except Exception:pass
        if pillow_da():sag('Pillow ist jetzt da.');return True
    try:subprocess.run([sys.executable,'-m','pip','install','--quiet','--user','pillow'],capture_output=True,timeout=600)
    except Exception:pass
    return pillow_da()

def stapel(server,wf,jsonl,*extra):
    if not offen(jsonl):sag(f'\n=== {jsonl} === nichts offen');return True  # leeres --nur hieße sonst „alle“ (18.12.)
    befehl=[sys.executable,'-u',os.path.join(HIER,'comfy_stapel.py'),wf,os.path.join(HIER,jsonl),'--server',server,'--ziel',EXPORT,'--fehlende','--nur',','.join(offen(jsonl)),*extra]
    sag(f'\n=== {jsonl} ===')
    p=subprocess.Popen(befehl,cwd=HIER,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,encoding='utf-8',errors='replace')
    for z in p.stdout:sag(z.rstrip())
    p.wait();return p.returncode==0

def lade_ace(server):
    try:
        fp=hole(server,'/internal/folder_paths')['checkpoints']
        ordner=fp[0] if isinstance(fp[0],str) else fp[0][0]
    except Exception as e:
        sag(f'Ordner für Checkpoints nicht gefunden ({e}). Bitte {ACE} von {ACE_URL} in ComfyUI/models/checkpoints legen.');return False
    ziel=os.path.join(ordner,ACE);teil=ziel+'.teil';start=os.path.getsize(teil) if os.path.exists(teil) else 0
    sag(f'Lade das Musikmodell {ACE} nach {ordner} (einmalig, einige GB) …')
    try:
        req=urllib.request.Request(ACE_URL,headers={'Range':f'bytes={start}-'} if start else {})
        with urllib.request.urlopen(req,timeout=60) as r,open(teil,'ab' if start else 'wb') as f:
            gesamt=start+int(r.headers.get('Content-Length') or 0);schritt=0
            while True:
                b=r.read(1<<22)
                if not b:break
                f.write(b);start+=len(b)
                if gesamt and start*20//gesamt>schritt:schritt=start*20//gesamt;sag(f'  {schritt*5} % ({start>>20} von {gesamt>>20} MB)')
        os.replace(teil,ziel);sag('Musikmodell fertig geladen.');return True
    except Exception as e:
        sag(f'Download abgebrochen ({e}). Beim nächsten Start geht es an derselben Stelle weiter.');return False

NUR={a.lower() for a in sys.argv[1:] if not a.startswith('http')}
# Ein Klick für alles (9.12.2026): bei_claude.txt nennt alle Aufträge, deren Ergebnis Claude schon hat. START.bat macht nur den Rest und packt nur das Neue ein,
# egal in welchem Ordner das Paket liegt. SCHRITTE: welche Auftragslisten zu welchem Schritt gehören.
SCHRITTE={'gesichter':['verhandlung.jsonl'],'song':['song.jsonl'],'klang':['klang.jsonl'],'intro':['intro4_bilder.jsonl','intro4_video.jsonl'],
          'extra':['stadien5.jsonl','szenen5.jsonl','stadien5_video.jsonl','szenen5_video.jsonl'], # extra: Paket 5 vom 10.12. (paket5_bauen.py)
          'zuhause':['zuhause6.jsonl']} # zuhause: Paket 6 vom 18.12. (paket6_bauen.py), nur Bilder
def _bei_claude():
    try:return {z.strip() for z in open(os.path.join(HIER,'bei_claude.txt'),encoding='utf-8') if z.strip() and not z.startswith('#')}
    except OSError:return set()
BEI=_bei_claude()
def offen(jsonl):
    ids=[]
    try:
        for z in open(os.path.join(HIER,jsonl),encoding='utf-8'):
            z=z.strip()
            if z.startswith('{'):
                i=json.loads(z).get('id')
                if i and i not in BEI:ids.append(i)
    except OSError:pass
    return ids
def mache(schritt):return (not NUR or schritt in NUR) and any(offen(j) for j in SCHRITTE[schritt])

def main():
    sag(f'\n##### Flutlicht-Paket {time.strftime("%d.%m.%Y %H:%M")} #####')
    shutil.rmtree(FERTIG,ignore_errors=True)  # jedes Mal frisch, damit nur Neues in die ZIP kommt
    for s,js in SCHRITTE.items():sag(f'{s}: {sum(len(offen(j)) for j in js)} neue Aufträge')
    server=finde_server()
    if not server:return 1
    sag('ComfyUI gefunden:',server)
    try:oi=hole(server,'/object_info',120)
    except Exception as e:oi={};sag(f'Knotenliste nicht lesbar ({e}), ich versuche trotzdem alles.')
    knoten=set(oi)
    unets=modelle(server,'diffusion_models')|modelle(server,'unet')|auswahl(oi,'UNETLoader','unet_name')
    ckpts=modelle(server,'checkpoints')|auswahl(oi,'CheckpointLoaderSimple','ckpt_name')
    erg={}
    # 1. Gesichter
    if not mache('gesichter'):pass
    elif hat(unets,ZIMAGE):erg['Gesichter']=stapel(server,'bild','verhandlung.jsonl')
    else:sag(f'Z-Image ({ZIMAGE}) fehlt, Gesichter und Startbilder fallen aus.');erg['Gesichter']=False
    # 2. Song
    if not (mache('song') or mache('klang')):pass
    elif knoten and 'TextEncodeAceStepAudio1.5' not in knoten:sag('Dein ComfyUI kennt ACE-Step 1.5 noch nicht. Bitte ComfyUI aktualisieren, dann START.bat noch einmal.');erg['Song']=False
    else:
        # Die Liste aus /object_info ist verlässlich, auch wenn sie leer ist (7.12.: leerer Ordner checkpoints, das Modell wurde nicht geladen)
        bekannt=bool(ckpts) or 'CheckpointLoaderSimple' in oi
        if bekannt and not (ckpts and hat(ckpts,ACE)):
            lade_ace(server)
            try:oi['CheckpointLoaderSimple']=hole(server,'/object_info/CheckpointLoaderSimple',60)['CheckpointLoaderSimple']
            except Exception:pass
            ckpts=modelle(server,'checkpoints')|auswahl(oi,'CheckpointLoaderSimple','ckpt_name')
        if bekannt and not (ckpts and hat(ckpts,ACE)):sag(f'Das Musikmodell {ACE} fehlt weiter. Bitte von {ACE_URL} laden und in ComfyUI/models/checkpoints legen, dann START.bat noch einmal.');erg['Song']=False
        else:
            if mache('song'):erg['Song']=stapel(server,'song','song.jsonl')
            if mache('klang'):erg['Klang']=stapel(server,'song','klang.jsonl')
    # 3. und 4. Intro
    if not mache('intro'):pass
    elif hat(unets,ZIMAGE):erg['Intro-Bilder']=stapel(server,'bild','intro4_bilder.jsonl')
    if not mache('intro'):pass
    elif (not knoten or 'MiniMaxH3ImageToVideo' in knoten) and hat(unets,MINIMAX):erg['Intro-Videos']=stapel(server,'videobild','intro4_video.jsonl','--dauer','5')
    else:sag('MiniMax H3 (Bild zu Video) fehlt, die Intro-Videos fallen aus.');erg['Intro-Videos']=False
    # 4b. Paket 5: Stadien mit Wahrzeichen und neue Szenen, erst alle Bilder, dann die Videos daraus
    if mache('extra'):
        if hat(unets,ZIMAGE):
            erg['Stadien']=stapel(server,'bild','stadien5.jsonl');erg['Szenen']=stapel(server,'bild','szenen5.jsonl')
        else:sag(f'Z-Image ({ZIMAGE}) fehlt, Stadien und Szenen fallen aus.');erg['Stadien']=False
        if (not knoten or 'MiniMaxH3ImageToVideo' in knoten) and hat(unets,MINIMAX):
            erg['Szenen-Videos']=stapel(server,'videobild','szenen5_video.jsonl','--dauer','5');erg['Stadion-Videos']=stapel(server,'videobild','stadien5_video.jsonl','--dauer','5')
        else:sag('MiniMax H3 (Bild zu Video) fehlt, die Videos fallen aus.');erg['Videos']=False
    # 4c. Paket 6: Bilder für Zuhause (nur Z-Image)
    if mache('zuhause'):
        if hat(unets,ZIMAGE):erg['Zuhause']=stapel(server,'bild','zuhause6.jsonl')
        else:sag(f'Z-Image ({ZIMAGE}) fehlt, die Bilder für Zuhause fallen aus.');erg['Zuhause']=False
    # 5. Umwandeln
    sag('\n=== Gesichter umwandeln ===')
    if not mache('gesichter'):sag('übersprungen')
    elif not pillow_holen():
        # dann die Rohbilder mitschicken, Claude wandelt sie um
        roh=os.path.join(FERTIG,'gesichter_roh');os.makedirs(roh,exist_ok=True);n=0
        for d in (sorted(os.listdir(EXPORT)) if os.path.isdir(EXPORT) else []):
            if d.startswith('vh_') and d.endswith('.png'):shutil.copy2(os.path.join(EXPORT,d),os.path.join(roh,d));n+=1
        sag(f'Pillow ließ sich nicht installieren. {n} Gesichter gehen als PNG mit, Claude wandelt sie um.')
    if mache('gesichter'):
      r=subprocess.run([sys.executable,'-u',os.path.join(HIER,'verhandlung_webp.py'),'--quelle',EXPORT,'--ziel',FERTIG],cwd=HIER,capture_output=True,text=True,encoding='utf-8',errors='replace')
      for z in (r.stdout+r.stderr).splitlines()[-60:]:sag(z)
    # 6. Einpacken
    intro=os.path.join(FERTIG,'intro');os.makedirs(intro,exist_ok=True)
    if os.path.isdir(EXPORT):
        for n in os.listdir(EXPORT):
            if n.startswith(('song_','klang_','intro4_')) and os.path.splitext(n)[0] not in BEI:shutil.copy2(os.path.join(EXPORT,n),os.path.join(intro,n))
    extra=os.path.join(FERTIG,'extra');os.makedirs(extra,exist_ok=True);webp=pillow_da()
    if os.path.isdir(EXPORT):
        for n in os.listdir(EXPORT):
            if not n.startswith(('stadion5_','szene5_','zh6_')) or os.path.splitext(n)[0] in BEI:continue
            q=os.path.join(EXPORT,n)
            if webp and n.endswith('.png'):
                r=subprocess.run([sys.executable,'-c','import sys;from PIL import Image;Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2],"WEBP",quality=90)',q,os.path.join(extra,n[:-4]+'.webp')],capture_output=True)
                if r.returncode==0:continue
            shutil.copy2(q,os.path.join(extra,n))
    LOG.flush();shutil.copy2(os.path.join(HIER,'paket_log.txt'),os.path.join(FERTIG,'paket_log.txt'))
    zipname=os.path.join(HIER,'FERTIG_fuer_Claude.zip')
    with zipfile.ZipFile(zipname,'w',zipfile.ZIP_DEFLATED) as z:
        for wurzel,_,dateien in os.walk(FERTIG):
            for d in dateien:
                p=os.path.join(wurzel,d);z.write(p,os.path.relpath(p,FERTIG))
    sag('\n##### Ergebnis #####')
    for k,v in erg.items():sag(f'  {k}: {"ok" if v else "fehlt oder Fehler, siehe oben"}')
    sag(f'\nFertig: {zipname} ({os.path.getsize(zipname)>>20} MB). Diese Datei bitte an Claude schicken.')
    if os.name=='nt':
        try:os.startfile(HIER)
        except Exception:pass
    return 0

if __name__=='__main__':sys.exit(main())
