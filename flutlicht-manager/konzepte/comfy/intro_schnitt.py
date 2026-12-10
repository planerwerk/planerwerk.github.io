#!/usr/bin/env python3
# Intro schneiden (K35h W5i8; 7.12.2026, Claude): Clips aus dem ComfyUI-Paket in fester Folge mit kurzen Überblendungen,
# dazu optional der Song. Braucht ffmpeg.
#   python3 intro_schnitt.py <ordner mit intro4_*_video.mp4> <ziel.mp4|ziel.webm> [song.flac] [--start SEK]
# Mit .webm entsteht die Fassung fürs Spiel (VP9 und Opus, 1280 breit), mit .mp4 eine Vorschau.
import sys,subprocess,os
# Einstellung, Variante, von, bis (Sekunden im Clip). Gewählt nach Durchsicht am 7.12.: flacher Stil überall, Ball eindeutig im Tor.
FOLGE=[('s01_daemmerung','d',0,5.1),('s02_lampen','d',0.4,4.4),('s03_schals','d',0,4.6),('s04_tunnel','b',0,5.1),('s05_trainer','b',0,4.6),
       ('s06_anstoss','a',0,4.2),('s07_dribbling','a',0,4.6),('s08_schuss','a',0,3.9),('s09_netz','b',1.2,4.8),('s10_jubel','a',0,5.1),('s11_schluss','a',0,5.1)]
# Test 5 N127 (9.12. abends): Die Spielfassung bilder/videos/intro.webm hat s08_schuss nicht mehr; dort läuft s07 in Zeitlupe (siehe bilder/videos/LIESMICH.md).
X=0.4  # Überblendung

def main():
    a=[x for x in sys.argv[1:] if not x.startswith('--')];start=0.0
    if '--start' in sys.argv:start=float(sys.argv[sys.argv.index('--start')+1]);a=[x for x in a if x!=sys.argv[sys.argv.index('--start')+1]]
    ordner,ziel=a[0],a[1];song=a[2] if len(a)>2 else None
    webm=ziel.endswith('.webm');breite=1280 if webm else 960
    ein=[];f=[]
    for i,(s,v,von,bis) in enumerate(FOLGE):
        ein+=['-i',os.path.join(ordner,f'intro4_{s}_{v}_video.mp4')]
        f.append(f'[{i}:v]trim={von}:{bis},setpts=PTS-STARTPTS,scale={breite}:-2,fps=24,format=yuv420p[v{i}]')
    t=FOLGE[0][3]-FOLGE[0][2];last='v0'
    for i in range(1,len(FOLGE)):
        off=t-X;f.append(f'[{last}][v{i}]xfade=transition=fade:duration={X}:offset={off:.2f}[x{i}]');last=f'x{i}';t=off+FOLGE[i][3]-FOLGE[i][2]
    f.append(f'[{last}]fade=t=in:st=0:d=0.6,fade=t=out:st={t-1.2:.2f}:d=1.2[vout]')
    karte=['-map','[vout]']
    if song:
        ein+=['-ss',f'{start}','-i',song];n=len(FOLGE)
        f.append(f'[{n}:a]atrim=0:{t:.2f},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.5,afade=t=out:st={t-2.5:.2f}:d=2.5[aout]');karte+=['-map','[aout]']
    kodierung=(['-c:v','libvpx-vp9','-b:v','0','-crf','34','-row-mt','1','-deadline','good','-cpu-used','2']+(['-c:a','libopus','-b:a','128k'] if song else [])) if webm else \
              (['-c:v','libx264','-crf','24','-preset','medium']+(['-c:a','aac','-b:a','160k'] if song else []))
    r=subprocess.run(['ffmpeg','-v','error','-y',*ein,'-filter_complex',';'.join(f),*karte,*kodierung,*([] if song else ['-an']),ziel],capture_output=True,text=True)
    if r.returncode:sys.exit(r.stderr[-800:])
    print(f'{ziel}: {t:.1f} s, {os.path.getsize(ziel)>>10} KB')

if __name__=='__main__':main()
