# Klang-Paket (9.12.2026): Titelmusik, kurze Jingles und Fangesänge mit ACE-Step 1.5, wie der Intro-Song (song.jsonl).
# Schreibt klang.jsonl. Aufruf: python klang_bauen.py   Dann im Paket: KLANG.bat (ruft START.bat klang).
# Alle Texte sind selbst geschrieben, keine echten Fangesänge und keine Vereinsnamen.
import json,os
HIER=os.path.dirname(os.path.abspath(__file__))
INSTR='[Instrumental]'
J=[]
def job(id,seed,tags,lyrics,bpm,key,sek):J.append({'id':id,'seed':seed,'tags':tags,'lyrics':lyrics,'bpm':bpm,'keyscale':key,'sprache':'de','sekunden':sek})

# 1. Titelmusik für den Startbildschirm: ohne Gesang, ruhiger Anfang und ruhiges Ende, damit sie sich wiederholen lässt.
#    Stil wie der Intro-Song b_23 (orchestraler Stadion-Rock, 128 bpm, C-Dur), dazu eine ruhige Fassung für die Menüs.
TITEL={
 'titel_rock':'instrumental, epic orchestral rock, football stadium theme, timpani and big drums, strings, electric guitars, brass, triumphant, cinematic, no vocals, loopable, steady energy, clean ending',
 'titel_ruhig':'instrumental, calm hopeful piano and strings, soft pads, light percussion, warm, evening stadium atmosphere, no vocals, background music for a menu, loopable, gentle',
}
for name,tags in TITEL.items():
    for s in (11,23,47):job(f'klang_{name}_{s}',s,tags,INSTR,128 if name=='titel_rock' else 92,'C major',90)

# 2. Jingles, 10 Sekunden, ohne Gesang: nach dem Spiel und bei Saisonereignissen.
JINGLE={
 'sieg':('short victory fanfare, brass and drums, triumphant, bright, stadium, instrumental, no vocals',128,'C major'),
 'niederlage':('short sad orchestral sting, low strings, soft piano, disappointed, instrumental, no vocals',70,'A minor'),
 'unentschieden':('short neutral orchestral sting, pizzicato strings, light drums, thoughtful, instrumental, no vocals',100,'F major'),
 'aufstieg':('short celebration fanfare, brass, choir aahs, big drums, euphoric, confetti, instrumental, no lyrics',128,'D major'),
 'abstieg':('short dramatic orchestral sting, deep brass, slow timpani, tragic, instrumental, no vocals',60,'D minor'),
 'saisonstart':('short energetic rock intro, guitars and drums, anticipation, kick-off, instrumental, no vocals',132,'E major'),
}
for name,(tags,bpm,key) in JINGLE.items():
    for s in (11,23):job(f'klang_jingle_{name}_{s}',s,tags,INSTR,bpm,key,10)

# 3. Fangesänge, 25 Sekunden: nur Stimmen und Klatschen, als Stimmung unter dem Live-Spiel.
FAN='a cappella football crowd chant, thousands of fans singing together in a stadium, no instruments, only voices, hand claps and drums from the stands, big stadium reverb, live recording, German'
GESANG={
 'anfeuern':('[Chant - crowd]\nAuf geht\'s, nach vorn, wir stehen hinter euch!\nAuf geht\'s, nach vorn, wir stehen hinter euch!\n\n[Chant - crowd, louder]\nAlle zusammen, jetzt erst recht!\nAlle zusammen, jetzt erst recht!',120),
 'tor':('[Chant - crowd, ecstatic]\nTor! Tor! Tor!\nHey! Hey! Hey!\n\n[Chant - crowd]\nDas Flutlicht brennt, die Kurve singt,\nweil heute alles, alles gelingt!',126),
 'kurve':('[Chant - crowd, slow]\nOh-oh-oh, wir sind die Kurve,\noh-oh-oh, wir sind laut.\n\n[Chant - crowd]\nOh-oh-oh, wir sind die Kurve,\nund keiner, keiner hält uns auf!',96),
 'unmut':('[Chant - crowd, angry, whistles]\nWacht endlich auf, wacht endlich auf!\nKämpfen, laufen, wacht endlich auf!\n\n[Crowd whistling and booing]',110),
}
for name,(lyr,bpm) in GESANG.items():
    for s in (11,23):job(f'klang_fans_{name}_{s}',s,FAN,lyr,bpm,'C major',25)

with open(os.path.join(HIER,'klang.jsonl'),'w',encoding='utf-8') as f:
    f.write('# Klang-Paket (9.12.2026): Titelmusik (90 s), Jingles (10 s), Fangesänge (25 s) mit ACE-Step 1.5. python comfy_stapel.py song klang.jsonl\n')
    for j in J:f.write(json.dumps(j,ensure_ascii=False)+'\n')
print(len(J),'Aufträge in klang.jsonl')
