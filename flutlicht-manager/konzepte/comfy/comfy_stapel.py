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
#
# Was das Skript im Workflow ändert (es sucht die Knoten selbst):
#   - positiver Prompt: der Textknoten, der am Eingang „positive“ (oder „conditioning“) des Samplers hängt;
#     ohne Sampler (Video-Knoten mit eigenem Textfeld wie Pika, MiniMax, Kling): das Feld „prompt“ bzw. „prompt_text“ im Knoten
#   - negativer Prompt: der Textknoten am Eingang „negative“, falls es ihn gibt
#   - Seed: Eingänge „seed“ oder „noise_seed“, Dauer: „duration“ mit --dauer
#   - Größe: width/height in leeren Latent-Knoten (Bild und Video), „length“ bei Video mit --laenge
#   - Startbild (Bild zu Video): LoadImage.image, wenn die Zeile „bild“ hat (die Datei muss in ComfyUI/input liegen)
#   - Dateiname: filename_prefix der Speicher-Knoten = „flutlicht/<id>“
import json,sys,argparse,urllib.request,uuid,copy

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
    for i,k in wf.items():
        ein=k.get('inputs',{});typ=k.get('class_type','')
        for kk in ('seed','noise_seed'):
            if kk in ein and 'seed' in z and not ist_ref(ein[kk]) and f'{kk}→{i}' not in geaendert:ein[kk]=int(z['seed']);geaendert.append(f'{kk}→{i}')
        if dauer and 'duration' in ein and not ist_ref(ein['duration']):ein['duration']=dauer;geaendert.append(f'dauer→{i}')
        if ('Latent' in typ or 'ImageToVideo' in typ) and 'width' in ein and 'height' in ein:
            if z.get('breite') and not ist_ref(ein['width']):ein['width']=int(z['breite'])
            if z.get('hoehe') and not ist_ref(ein['height']):ein['height']=int(z['hoehe'])
            if laenge and 'length' in ein:ein['length']=int(laenge)
            geaendert.append(f'größe→{i}')
        if typ=='LoadImage' and z.get('bild'):ein['image']=z['bild'];geaendert.append(f'bild→{i}')
        if 'filename_prefix' in ein:ein['filename_prefix']='flutlicht/'+z['id'];geaendert.append(f'datei→{i}')
    return wf,geaendert

def schicke(server,wf):
    daten=json.dumps({'prompt':wf,'client_id':str(uuid.uuid4())}).encode('utf-8')
    anf=urllib.request.Request(server.rstrip('/')+'/prompt',data=daten,headers={'Content-Type':'application/json'})
    with urllib.request.urlopen(anf,timeout=30) as r:return json.loads(r.read().decode('utf-8'))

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

def main():
    a=argparse.ArgumentParser(description='Prompts aus einer .jsonl-Datei als Stapel an ComfyUI schicken')
    a.add_argument('workflow',nargs='?',help='Workflow im API-Format (in ComfyUI: Workflow → Export (API))')
    a.add_argument('prompts',nargs='?',help='bilder.jsonl, video.jsonl oder stadien.jsonl')
    a.add_argument('--info',action='store_true',help='nur comfy_info.json schreiben (Knoten und Modelle deines ComfyUI)')
    a.add_argument('--server',default='http://127.0.0.1:8188')
    a.add_argument('--nur',default='',help='nur diese ids, mit Komma getrennt')
    a.add_argument('--laenge',type=int,default=0,help='Bilder je Video (zum Beispiel 121 bei 24 fps = 5 s), nur für Video')
    a.add_argument('--dauer',type=float,default=0,help='Sekunden je Video für Knoten mit „duration“ (Pika, MiniMax …)')
    a.add_argument('--probe',action='store_true',help='nichts schicken, nur zeigen, was geändert würde')
    x=a.parse_args()
    if x.info:info(x.server);return
    if not x.workflow or not x.prompts:a.error('Workflow und Prompt-Datei fehlen (oder --info)')
    import os
    eigen=os.path.join(os.path.dirname(os.path.abspath(__file__)),f'wf_{x.workflow}.json')
    if not os.path.exists(x.workflow) and os.path.exists(eigen):x.workflow=eigen  # Kurzname: „bild“ nimmt wf_bild.json neben dem Skript
    if not os.path.exists(x.prompts) and os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)),x.prompts)):x.prompts=os.path.join(os.path.dirname(os.path.abspath(__file__)),x.prompts)
    with open(x.workflow,encoding='utf-8') as f:wf=json.load(f)
    if 'nodes' in wf and 'links' in wf:sys.exit('Das ist das normale Workflow-Format. Bitte in ComfyUI „Workflow → Export (API)“ speichern.')
    nur={s.strip() for s in x.nur.split(',') if s.strip()}
    zeilen=[z for z in lade_jsonl(x.prompts) if not nur or z['id'] in nur]
    print(f'{len(zeilen)} Aufträge an {x.server}')
    for z in zeilen:
        neu,g=anpassen(wf,z,x.laenge,x.dauer)
        if not any(s.startswith('positive') for s in g):sys.exit(f'{z["id"]}: Keinen Prompt-Knoten am Sampler gefunden. Ist das ein Text-zu-Bild- oder Text-zu-Video-Workflow?')
        if not any(s.startswith('datei') for s in g):print(f'  Achtung: kein Speicher-Knoten mit filename_prefix gefunden, {z["id"]} wird eventuell nicht gespeichert.')
        if x.probe:print(z['id'],', '.join(g));continue
        try:r=schicke(x.server,neu);print(z['id'],'in der Warteschlange',r.get('prompt_id',''))
        except Exception as e:sys.exit(f'{z["id"]}: ComfyUI antwortet nicht ({e}). Läuft es unter {x.server}?')
    print('Fertig. Die Dateien landen in ComfyUI/output/flutlicht/.')

if __name__=='__main__':main()
