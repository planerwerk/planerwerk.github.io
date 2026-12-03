#!/usr/bin/env python3
# Stapel für ComfyUI (Flutlicht Manager, 3.12.2026, Claude): schickt alle Prompts aus einer .jsonl-Datei nacheinander an ComfyUI.
# Kein Klicken je Bild: Workflow einmal als API-Datei speichern, dann dieses Skript starten. Nur Python-Standardbibliothek.
#
# Aufruf (ComfyUI läuft, Standard http://127.0.0.1:8188):
#   python comfy_stapel.py workflow_api.json bilder.jsonl
#   python comfy_stapel.py workflow_api.json bilder.jsonl --nur kachel_fans,kachel_stab
#   python comfy_stapel.py workflow_api.json video.jsonl --laenge 121
#   python comfy_stapel.py workflow_api.json bilder.jsonl --probe      (zeigt nur, was geändert würde, schickt nichts)
#
# Was das Skript im Workflow ändert (es sucht die Knoten selbst):
#   - positiver Prompt: der Textknoten, der am Eingang „positive“ (oder „conditioning“) des Samplers hängt
#   - negativer Prompt: der Textknoten am Eingang „negative“, falls es ihn gibt
#   - Seed: Eingänge „seed“ oder „noise_seed“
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

def anpassen(wf,z,laenge):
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
        for k in ('seed','noise_seed'):
            if k in ein and 'seed' in z and not ist_ref(ein[k]):ein[k]=int(z['seed']);geaendert.append(f'{k}→{s}')
    for i,k in wf.items():
        ein=k.get('inputs',{});typ=k.get('class_type','')
        if ('Latent' in typ or 'ImageToVideo' in typ) and 'width' in ein and 'height' in ein:
            if z.get('breite'):ein['width']=int(z['breite'])
            if z.get('hoehe'):ein['height']=int(z['hoehe'])
            if laenge and 'length' in ein:ein['length']=int(laenge)
            geaendert.append(f'größe→{i}')
        if typ=='LoadImage' and z.get('bild'):ein['image']=z['bild'];geaendert.append(f'bild→{i}')
        if 'filename_prefix' in ein:ein['filename_prefix']='flutlicht/'+z['id'];geaendert.append(f'datei→{i}')
    return wf,geaendert

def schicke(server,wf):
    daten=json.dumps({'prompt':wf,'client_id':str(uuid.uuid4())}).encode('utf-8')
    anf=urllib.request.Request(server.rstrip('/')+'/prompt',data=daten,headers={'Content-Type':'application/json'})
    with urllib.request.urlopen(anf,timeout=30) as r:return json.loads(r.read().decode('utf-8'))

def main():
    a=argparse.ArgumentParser(description='Prompts aus einer .jsonl-Datei als Stapel an ComfyUI schicken')
    a.add_argument('workflow',help='Workflow im API-Format (in ComfyUI: Workflow → Export (API))')
    a.add_argument('prompts',help='bilder.jsonl oder video.jsonl')
    a.add_argument('--server',default='http://127.0.0.1:8188')
    a.add_argument('--nur',default='',help='nur diese ids, mit Komma getrennt')
    a.add_argument('--laenge',type=int,default=0,help='Bilder je Video (zum Beispiel 121 bei 24 fps = 5 s), nur für Video')
    a.add_argument('--probe',action='store_true',help='nichts schicken, nur zeigen, was geändert würde')
    x=a.parse_args()
    with open(x.workflow,encoding='utf-8') as f:wf=json.load(f)
    if 'nodes' in wf and 'links' in wf:sys.exit('Das ist das normale Workflow-Format. Bitte in ComfyUI „Workflow → Export (API)“ speichern.')
    nur={s.strip() for s in x.nur.split(',') if s.strip()}
    zeilen=[z for z in lade_jsonl(x.prompts) if not nur or z['id'] in nur]
    print(f'{len(zeilen)} Aufträge an {x.server}')
    for z in zeilen:
        neu,g=anpassen(wf,z,x.laenge)
        if not any(s.startswith('positive') for s in g):sys.exit(f'{z["id"]}: Keinen Prompt-Knoten am Sampler gefunden. Ist das ein Text-zu-Bild- oder Text-zu-Video-Workflow?')
        if x.probe:print(z['id'],', '.join(g));continue
        try:r=schicke(x.server,neu);print(z['id'],'in der Warteschlange',r.get('prompt_id',''))
        except Exception as e:sys.exit(f'{z["id"]}: ComfyUI antwortet nicht ({e}). Läuft es unter {x.server}?')
    print('Fertig. Die Dateien landen in ComfyUI/output/flutlicht/.')

if __name__=='__main__':main()
