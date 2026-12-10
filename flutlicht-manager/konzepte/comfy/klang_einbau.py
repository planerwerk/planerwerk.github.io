# Klang-Paket einbauen (9.12.2026): klang_*.flac aus ComfyUI → bilder/ton/*.webm (Opus) und daten/klang.js.
# Aufruf: python3 klang_einbau.py <ordner mit klang_*.flac> [--nur titel_rock_23,jingle_sieg_11,...]
# Lautheit angeglichen (EBU R128), Stille am Ende weg, weiche Ein- und Ausblendung. Ohne --nur kommen alle Stücke ins Spiel.
import json,os,re,subprocess,sys
HIER=os.path.dirname(os.path.abspath(__file__));SPIEL=os.path.abspath(os.path.join(HIER,'..','..'))
ZIEL=os.path.join(SPIEL,'bilder','ton');LISTE=os.path.join(SPIEL,'daten','klang.js')
ART={'titel':('musik',-18,1.5,3.0,'96k'),'jingle':('jingle',-16,0.05,1.5,'96k'),'fans':('fans',-18,1.5,2.5,'80k')}  # Gruppe, Lautheit, Einblenden, Ausblenden (s), Bitrate

def dauer(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip() or 0)

def main():
    a=[x for x in sys.argv[1:] if not x.startswith('--')];nur=None
    if '--nur' in sys.argv:nur=set(sys.argv[sys.argv.index('--nur')+1].split(','))
    if not a:print(__doc__ or 'Ordner fehlt');return 1
    quelle=a[0];os.makedirs(ZIEL,exist_ok=True)
    D={'musik':{},'jingle':{},'fans':{}}
    for n in sorted(os.listdir(quelle)):
        m=re.fullmatch(r'klang_(titel|jingle|fans)_([a-z]+)_(\d+)\.flac',n)
        if not m:continue
        kind,name,seed=m.groups();id=f'{kind}_{name}_{seed}'
        if nur and id not in nur:continue
        gruppe,lufs,ein,aus,br=ART[kind];art='titel' if kind=='titel' and name=='rock' else name
        tmp=os.path.join(ZIEL,id+'.tmp.wav');ziel=os.path.join(ZIEL,id+'.webm')
        # 1. Stille am Ende weg, Lautheit angleichen
        subprocess.run(['ffmpeg','-v','error','-y','-i',os.path.join(quelle,n),'-af',f'areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I={lufs}:TP=-1.5:LRA=11','-ar','48000',tmp],check=True)
        d=dauer(tmp)
        # 2. Ein- und Ausblenden, Opus in WebM
        subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af',f'afade=t=in:d={ein},afade=t=out:st={max(0,d-aus):.2f}:d={aus}','-c:a','libopus','-b:a',br,ziel],check=True)
        os.remove(tmp)
        D[gruppe].setdefault(art,[]).append(id)
        print(f'{id}: {d:.1f} s, {os.path.getsize(ziel)>>10} KB')
    D['musik'].setdefault('titel',[])
    with open(LISTE,'w',encoding='utf-8') as f:
        f.write('// Klang aus Dateien (Klang-Paket, 9.12.2026): welche Stücke in bilder/ton liegen (Opus in WebM). Erzeugt von konzepte/comfy/klang_einbau.py, nicht von Hand bearbeiten.\n')
        f.write('// musik.titel: Startbildschirm, jingle: nach dem Abpfiff und am Saisonende, fans: Gesänge im Live-Spiel. Leer: der erzeugte Klang aus js/klang.js bleibt.\n')
        f.write('const KLANG_DATEIEN='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
    print('Liste:',LISTE)
    return 0

if __name__=='__main__':sys.exit(main())
