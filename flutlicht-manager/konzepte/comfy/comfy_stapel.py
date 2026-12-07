#!/usr/bin/env python3
# Stapel für ComfyUI (Flutlicht Manager, 3.12.2026, Claude): schickt alle Prompts aus einer .jsonl-Datei nacheinander an ComfyUI.
# Kein Klicken je Bild: Workflow einmal als API-Datei speichern, dann dieses Skript starten. Nur Python-Standardbibliothek.
#
# Aufruf (ComfyUI läuft, Standard http://127.0.0.1:8188):
#   python comfy_stapel.py bild stadien.jsonl          (eingebauter Workflow wf_bild.json: Z-Image Turbo, lokal)
#   python comfy_stapel.py workflow_api.json bilder.jsonl
#   python comfy_stapel.py workflow_api.json bilder.jsonl --nur kachel_fans,kachel_stab
#   python comfy_stapel.py workflow_api.json video.jsonl --laenge 121
#   python comfy_stapel.py workflow_api.json video.jsonl --dauer 15     (Video-Knoten mit „duration“, etwa Pika oder MiniMax)
#   python comfy_stapel.py workflow_api.json bilder.jsonl --probe      (zeigt nur, was geändert würde, schickt nichts)
#   python comfy_stapel.py --info      (schreibt comfy_info.json: welche Knoten und Modelle dein ComfyUI hat, zum Hochladen für Claude)
#   python comfy_stapel.py --holen     (holt alle Bilder und Videos, die ComfyUI bisher gemacht hat, in den Ordner export)
# Fertige Dateien holt das Skript selbst ab und legt sie in den Ordner „export“ neben dem Skript (oder --ziel). Wo ComfyUI selbst speichert, ist egal.
#
# Was das Skript im Workflow ändert (es sucht die Knoten selbst):
#   - positiver Prompt: der Textknoten, der am Eingang „positive“ (oder „conditioning“) des Samplers hängt;
#     ohne Sampler (Video-Knoten mit eigenem Textfeld wie Pika, MiniMax, Kling): das Feld „prompt“ bzw. „prompt_text“ im Knoten
#   - negativer Prompt: der Textknoten am Eingang „negative“, falls es ihn gibt
#   - Seed: Eingänge „seed“ oder „noise_seed“, Dauer: „duration“ mit --dauer
#   - Größe: width/height in leeren Latent-Knoten (Bild und Video), „length“ bei Video mit --laenge
#   - Startbild (Bild zu Video): LoadImage.image, wenn die Zeile „bild“ hat; das Skript lädt die Datei aus export selbst hoch
#   - Kurznamen: bild (Z-Image), video (Text zu Video, MiniMax H3 mit Pika), videobild (dasselbe mit Startbild)
#   - Dateiname: filename_prefix der Speicher-Knoten = „flutlicht/<id>“
import json,sys,argparse,urllib.request,urllib.error,urllib.parse,uuid,copy,os,time

def lade_jsonl(pfad):
    zeilen=[]
    with open(pfad,encoding='utf-8') as f:
        for n,z in enumerate(f,1):
            z=z.strip()
            if not z or z.startswith('#'):continue
            try:zeilen.append(json.loads(z))
            except json.JSONDecodeError as e:sys.exit(f'{pfad} Zeile {n}: {e}')
    return zeilen

def ist_ref(v):return isinstance(v,list) and len(v)==2 and isinstance(v[0],str)

def text_knoten(wf,start,rolle='positive',besucht=None):
    # vom Sampler-Eingang aufwärts bis zum ersten Knoten mit einem Text-Eingang (CLIPTextEncode, Flux, Wan …).
    # Zwischenknoten wie WanImageToVideo haben positive und negative: dann nur dem Eingang der eigenen Rolle folgen.
    besucht=besucht or set()
    if start in besucht or start not in wf:return None
    besucht.add(start);ein=wf[start].get('inputs',{})
    for k in ('text','prompt','positive_prompt'):
        if isinstance(ein.get(k),str):return (start,k)
    for k in (rolle,'conditioning','guider','conditioning_1'):
        if ist_ref(ein.get(k)):
            r=text_knoten(wf,ein[k][0],rolle,besucht)
            if r:return r
    return None

def anpassen(wf,z,laenge,dauer=0):
    wf=copy.deepcopy(wf);geaendert=[]
    sampler=[i for i,k in wf.items() if any(x in k.get('inputs',{}) for x in ('positive','guider','seed','noise_seed'))]
    for s in sampler:
        ein=wf[s]['inputs']
        for rolle,feld in (('positive','prompt'),('negative','negativ')):
            q=ein.get(rolle)
            if rolle=='positive' and not ist_ref(q):q=ein.get('guider')
            if ist_ref(q) and z.get(feld) is not None:
                t=text_knoten(wf,q[0],rolle)
                if t:wf[t[0]]['inputs'][t[1]]=z[feld];geaendert.append(f'{rolle}→{t[0]}')
    # Video-Knoten mit eigenem Textfeld (keine Sampler-Kette): Prompt und Negativ direkt im Knoten
    if not any(g.startswith('positive') for g in geaendert):
        for i,k in wf.items():
            ein=k.get('inputs',{})
            for feld in ('prompt','prompt_text','positive_prompt'):
                if isinstance(ein.get(feld),str) and z.get('prompt') is not None:
                    ein[feld]=z['prompt'];geaendert.append(f'positive→{i}')
                    if isinstance(ein.get('negative_prompt'),str) and z.get('negativ') is not None:ein['negative_prompt']=z['negativ'];geaendert.append(f'negative→{i}')
                    break
    # Musik (ACE-Step 1.5, K35h W5i8): Stil in „tags“, Text in „lyrics“, dazu Tempo, Tonart, Sprache und Länge
    for i,k in wf.items():
        ein=k.get('inputs',{})
        if isinstance(ein.get('tags'),str) and (z.get('tags') is not None or z.get('lyrics') is not None):
            if z.get('tags') is not None:ein['tags']=z['tags']
            if z.get('lyrics') is not None and isinstance(ein.get('lyrics'),str):ein['lyrics']=z['lyrics']
            for feld,schl in (('bpm','bpm'),('keyscale','keyscale'),('language','sprache')):
                if z.get(schl) is not None and feld in ein and not ist_ref(ein[feld]):ein[feld]=z[schl]
            if z.get('sekunden') and 'duration' in ein and not ist_ref(ein['duration']):ein['duration']=float(z['sekunden'])
            geaendert.append(f'positive→{i}')
        if z.get('sekunden') and 'seconds' in ein and not ist_ref(ein['seconds']):ein['seconds']=float(z['sekunden']);geaendert.append(f'länge→{i}')
    for i,k in wf.items():
        ein=k.get('inputs',{});typ=k.get('class_type','')
        for kk in ('seed','noise_seed'):
            if kk in ein and 'seed' in z and not ist_ref(ein[kk]) and f'{kk}→{i}' not in geaendert:ein[kk]=int(z['seed']);geaendert.append(f'{kk}→{i}')
        if dauer and 'duration' in ein and not ist_ref(ein['duration']):ein['duration']=dauer;geaendert.append(f'dauer→{i}')
        titel=(k.get('_meta',{}).get('title') or '').lower()
        if dauer and typ=='PrimitiveFloat' and ('duration' in titel or 'dauer' in titel) and not ist_ref(ein.get('value')):ein['value']=dauer;geaendert.append(f'dauer→{i}')
        if ('Latent' in typ or 'ImageToVideo' in typ) and 'width' in ein and 'height' in ein:
            if z.get('breite') and not ist_ref(ein['width']):ein['width']=int(z['breite'])
            if z.get('hoehe') and not ist_ref(ein['height']):ein['height']=int(z['hoehe'])
            if laenge and 'length' in ein:ein['length']=int(laenge)
            geaendert.append(f'größe→{i}')
        if typ=='LoadImage' and z.get('bild'):ein['image']=z['bild'];geaendert.append(f'bild→{i}')
        if 'filename_prefix' in ein:ein['filename_prefix']='flutlicht/'+z['id'];geaendert.append(f'datei→{i}')
    return wf,geaendert

def hochladen(server,datei):
    # Startbild an ComfyUI schicken (/upload/image), damit es nicht von Hand nach ComfyUI/input muss
    grenze=uuid.uuid4().hex;name=os.path.basename(datei)
    with open(datei,'rb') as f:inhalt=f.read()
    teile=[f'--{grenze}\r\nContent-Disposition: form-data; name="overwrite"\r\n\r\ntrue\r\n'.encode(),
           f'--{grenze}\r\nContent-Disposition: form-data; name="image"; filename="{name}"\r\nContent-Type: image/png\r\n\r\n'.encode()+inhalt+b'\r\n',
           f'--{grenze}--\r\n'.encode()]
    anf=urllib.request.Request(server.rstrip('/')+'/upload/image',data=b''.join(teile),headers={'Content-Type':'multipart/form-data; boundary='+grenze})
    with urllib.request.urlopen(anf,timeout=120) as r:return json.loads(r.read().decode('utf-8')).get('name',name)

def finde_bild(name,ziel):
    hier=os.path.dirname(os.path.abspath(__file__))
    for d in ('',ziel,hier,os.path.join(hier,'export')):
        p=os.path.join(d,name) if d else name
        if os.path.isfile(p):return p
    return None

class Abgelehnt(Exception):pass

def schicke(server,wf):
    daten=json.dumps({'prompt':wf,'client_id':str(uuid.uuid4())}).encode('utf-8')
    anf=urllib.request.Request(server.rstrip('/')+'/prompt',data=daten,headers={'Content-Type':'application/json'})
    try:
        with urllib.request.urlopen(anf,timeout=30) as r:return json.loads(r.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        # ComfyUI sagt bei 400 genau, welcher Knoten welchen Wert nicht mag: das ins Log schreiben
        try:j=json.loads(e.read().decode('utf-8','replace'))
        except Exception:raise Abgelehnt(f'HTTP {e.code}')
        teile=[(j.get('error') or {}).get('message','')]
        for k,ne in (j.get('node_errors') or {}).items():
            for f in ne.get('errors',[]):teile.append(f"Knoten {k} {ne.get('class_type','')}: {f.get('message','')} {f.get('details','')}".strip())
        raise Abgelehnt(' | '.join(t for t in teile if t))

def abgleichen(server,wf):
    # Werte an das anpassen, was dieses ComfyUI kennt: Modellname mit Unterordner, Groß/Klein in Listen, Zahlen in den Grenzen, fehlende Eingänge mit Standardwert
    hinweise=[];cache={}
    for k,n in wf.items():
        typ=n.get('class_type')
        if typ not in cache:
            try:
                with urllib.request.urlopen(server.rstrip('/')+'/object_info/'+urllib.parse.quote(typ),timeout=60) as r:cache[typ]=(json.loads(r.read().decode('utf-8')).get(typ) or {}).get('input',{})
            except Exception:cache[typ]=None
        spec=cache[typ]
        if not spec:continue
        ein=n.setdefault('inputs',{})
        for teil in ('required','optional'):
            for feld,art in (spec.get(teil) or {}).items():
                if not isinstance(art,list) or not art:continue
                opt=art[1] if len(art)>1 and isinstance(art[1],dict) else {}
                liste=art[0] if isinstance(art[0],list) else (opt.get('options') if art[0]=='COMBO' else None)
                if feld not in ein:
                    if teil=='required' and 'default' in opt:ein[feld]=opt['default'];hinweise.append(f'{feld}={opt["default"]}')
                    continue
                w=ein[feld]
                if isinstance(w,list):continue  # Verbindung zu einem anderen Knoten
                if liste and w not in liste:
                    ws=str(w).replace('\\','/').lower()
                    treffer=[o for o in liste if str(o).replace('\\','/').lower()==ws] or [o for o in liste if str(o).replace('\\','/').lower().split('/')[-1]==ws.split('/')[-1]]
                    if treffer:ein[feld]=treffer[0];hinweise.append(f'{feld}→{treffer[0]}')
                elif isinstance(w,(int,float)) and not isinstance(w,bool):
                    lo,hi=opt.get('min'),opt.get('max')
                    if lo is not None and w<lo:ein[feld]=lo;hinweise.append(f'{feld}→{lo}')
                    if hi is not None and w>hi:ein[feld]=hi;hinweise.append(f'{feld}→{hi}')
    return hinweise

def info(server,ziel='comfy_info.json'):
    # Knoten, Eingänge und Modelldateien aus /object_info, dazu Grafikkarte aus /system_stats. Keine Bilder, keine persönlichen Daten außer Dateinamen der Modelle.
    def hole(pfad):
        with urllib.request.urlopen(server.rstrip('/')+pfad,timeout=60) as r:return json.loads(r.read().decode('utf-8'))
    try:knoten=hole('/object_info')
    except Exception as e:sys.exit(f'ComfyUI antwortet nicht ({e}). Läuft es unter {server}?')
    try:system=hole('/system_stats')
    except Exception:system={}
    kurz={}
    for name,k in knoten.items():
        ein={}
        for teil in ('required','optional'):
            for feld,art in (k.get('input',{}).get(teil,{}) or {}).items():
                a=art[0] if isinstance(art,list) and art else art
                ein[feld]=a[:200] if isinstance(a,list) else a
        kurz[name]={'name':k.get('display_name',name),'gruppe':k.get('category',''),'ein':ein,'aus':k.get('output',[])}
    geraete=[{'name':g.get('name'),'vram_gb':round((g.get('vram_total') or 0)/2**30,1)} for g in system.get('devices',[])]
    with open(ziel,'w',encoding='utf-8') as f:json.dump({'geraete':geraete,'knoten':kurz},f,ensure_ascii=False)
    print(f'{len(kurz)} Knoten gespeichert in {ziel}. Diese Datei bitte hochladen.')

def hole_json(server,pfad):
    with urllib.request.urlopen(server.rstrip('/')+pfad,timeout=60) as r:return json.loads(r.read().decode('utf-8'))

def dateien(eintrag):
    # alle Ausgaben eines fertigen Auftrags: Bilder, Videos, Animationen (jede Liste mit filename)
    for knoten in (eintrag.get('outputs') or {}).values():
        for liste in knoten.values():
            if isinstance(liste,list):
                for d in liste:
                    if isinstance(d,dict) and d.get('filename'):yield d

def speichere(server,d,ziel,name):
    q=urllib.parse.urlencode({'filename':d['filename'],'subfolder':d.get('subfolder',''),'type':d.get('type','output')})
    endung=os.path.splitext(d['filename'])[1] or '.png'
    pfad=os.path.join(ziel,name+endung);n=2
    while os.path.exists(pfad):pfad=os.path.join(ziel,f'{name}_{n}{endung}');n+=1
    with urllib.request.urlopen(server.rstrip('/')+'/view?'+q,timeout=600) as r,open(pfad,'wb') as f:f.write(r.read())
    return pfad

def abholen(server,auftraege,ziel):
    # wartet auf jeden Auftrag und legt die Dateien unter der id in den Zielordner
    os.makedirs(ziel,exist_ok=True);offen=dict(auftraege);start=time.time()
    print(f'Warte auf {len(offen)} Aufträge, die Dateien kommen nach {os.path.abspath(ziel)}')
    while offen:
        for pid,name in list(offen.items()):
            try:h=hole_json(server,f'/history/{pid}')
            except Exception:continue
            e=h.get(pid)
            if not e:continue
            st=(e.get('status') or {}).get('status_str')
            if st=='error':print(f'{name}: Fehler in ComfyUI, übersprungen');offen.pop(pid);continue
            l=list(dateien(e))
            if not l and not (e.get('status') or {}).get('completed'):continue
            for d in l:print(f'{name} fertig → {speichere(server,d,ziel,name)}')
            if not l:print(f'{name}: fertig, aber ohne Datei (fehlt ein Speichern-Knoten?)')
            offen.pop(pid)
        if offen:time.sleep(3)
    print(f'Alles abgeholt nach {round((time.time()-start)/60,1)} Minuten.')

def holen(server,ziel):
    h=hole_json(server,'/history');os.makedirs(ziel,exist_ok=True);n=0
    for pid,e in h.items():
        for d in dateien(e):
            if d.get('type','output')!='output':continue
            speichere(server,d,ziel,os.path.splitext(d['filename'])[0]);n+=1
    print(f'{n} Dateien nach {os.path.abspath(ziel)} geholt.')

def main():
    a=argparse.ArgumentParser(description='Prompts aus einer .jsonl-Datei als Stapel an ComfyUI schicken')
    a.add_argument('workflow',nargs='?',help='Workflow im API-Format (in ComfyUI: Workflow → Export (API))')
    a.add_argument('prompts',nargs='?',help='bilder.jsonl, video.jsonl oder stadien.jsonl')
    a.add_argument('--info',action='store_true',help='nur comfy_info.json schreiben (Knoten und Modelle deines ComfyUI)')
    a.add_argument('--holen',action='store_true',help='alle bisherigen Ausgaben von ComfyUI in den Zielordner holen')
    a.add_argument('--ziel',default=os.path.join(os.path.dirname(os.path.abspath(__file__)),'export'),help='Zielordner (Standard: export neben dem Skript)')
    a.add_argument('--nicht-abholen',action='store_true',help='nur in die Warteschlange stellen, nicht warten und nicht abholen')
    a.add_argument('--server',default='http://127.0.0.1:8188')
    a.add_argument('--nur',default='',help='nur diese ids, mit Komma getrennt')
    a.add_argument('--laenge',type=int,default=0,help='Bilder je Video (zum Beispiel 121 bei 24 fps = 5 s), nur für Video')
    a.add_argument('--dauer',type=float,default=0,help='Sekunden je Video für Knoten mit „duration“ (Pika, MiniMax …)')
    a.add_argument('--probe',action='store_true',help='nichts schicken, nur zeigen, was geändert würde')
    a.add_argument('--fehlende',action='store_true',help='nur ids, zu denen es im Zielordner noch keine Datei gibt (zum Weitermachen nach einem Abbruch)')
    x=a.parse_args()
    if x.info:info(x.server);return
    if x.holen:holen(x.server,x.ziel);return
    if not x.workflow or not x.prompts:a.error('Workflow und Prompt-Datei fehlen (oder --info)')

    eigen=os.path.join(os.path.dirname(os.path.abspath(__file__)),f'wf_{x.workflow}.json')
    if not os.path.exists(x.workflow) and os.path.exists(eigen):x.workflow=eigen  # Kurzname: „bild“ nimmt wf_bild.json neben dem Skript
    if not os.path.exists(x.prompts) and os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)),x.prompts)):x.prompts=os.path.join(os.path.dirname(os.path.abspath(__file__)),x.prompts)
    with open(x.workflow,encoding='utf-8') as f:wf=json.load(f)
    if 'nodes' in wf and 'links' in wf:sys.exit('Das ist das normale Workflow-Format. Bitte in ComfyUI „Workflow → Export (API)“ speichern.')
    nur={s.strip() for s in x.nur.split(',') if s.strip()}
    zeilen=[z for z in lade_jsonl(x.prompts) if not nur or z['id'] in nur]
    if x.fehlende and os.path.isdir(x.ziel):
        da={os.path.splitext(n)[0] for n in os.listdir(x.ziel)};vorher=len(zeilen);zeilen=[z for z in zeilen if z['id'] not in da]
        if vorher-len(zeilen):print(f'{vorher-len(zeilen)} schon fertig, übersprungen')
    print(f'{len(zeilen)} Aufträge an {x.server}');auftraege={};gemeldet=False;fehler=0;abgelehnt=0
    for z in zeilen:
        if z.get('bild') and not x.probe and any(k.get('class_type')=='LoadImage' for k in wf.values()):
            p=finde_bild(z['bild'],x.ziel)
            if not p:print(f'{z["id"]}: Startbild {z["bild"]} nicht gefunden (gesucht hier und in {x.ziel}), übersprungen.');continue
            try:z=dict(z,bild=hochladen(x.server,p))
            except Exception as e:sys.exit(f'{z["id"]}: Hochladen des Startbilds ging nicht ({e}).')
        neu,g=anpassen(wf,z,x.laenge,x.dauer)
        if not any(s.startswith('positive') for s in g):sys.exit(f'{z["id"]}: Keinen Prompt-Knoten am Sampler gefunden. Ist das ein Text-zu-Bild- oder Text-zu-Video-Workflow?')
        if not any(s.startswith('datei') for s in g):print(f'  Achtung: kein Speicher-Knoten mit filename_prefix gefunden, {z["id"]} wird eventuell nicht gespeichert.')
        if x.probe:print(z['id'],', '.join(g));continue
        h=abgleichen(x.server,neu)
        if h and not gemeldet:print('  an dein ComfyUI angepasst:',', '.join(h));gemeldet=True
        try:r=schicke(x.server,neu);print(z['id'],'in der Warteschlange');auftraege[r.get('prompt_id','')]=z['id'];fehler=0
        except Abgelehnt as e:
            print(f'{z["id"]}: von ComfyUI abgelehnt: {e}');fehler+=1;abgelehnt+=1
            if fehler>=3:print('Dreimal hintereinander abgelehnt, der Rest dieser Liste fällt aus.');break
        except Exception as e:sys.exit(f'{z["id"]}: ComfyUI antwortet nicht ({e}). Läuft es unter {x.server}?')
    if x.probe:return
    if not auftraege and abgelehnt:sys.exit(1)
    if x.nicht_abholen or not auftraege:print('In der Warteschlange. Abholen später mit --holen.');return
    abholen(x.server,auftraege,x.ziel)
    if abgelehnt:sys.exit(1)

if __name__=='__main__':main()
