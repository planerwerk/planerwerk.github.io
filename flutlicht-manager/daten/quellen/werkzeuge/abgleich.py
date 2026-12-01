# Abgleich der Spieler aus daten/spieler.js mit den Transfermarkt-Kadern (daten/quellen/tm-kader-2026.csv), K35c D1.
# Aufruf aus flutlicht-manager/: python3 daten/quellen/werkzeuge/abgleich.py
# Schreibt daten/quellen/abgleich-spieler.csv. Zuordnung über Verein, Namen (ohne Akzente, auch vertauscht oder in anderer Umschrift) und Alter am 1.7.2026.
# Braucht Node.js, um die Spieldaten zu lesen. Treffer außer „exakt“ von Hand prüfen.
import subprocess, os
import difflib, csv, json, sys, unicodedata, re, datetime, collections
js = "const fs=require('fs'),vm=require('vm');const c={};vm.createContext(c);vm.runInContext(fs.readFileSync('daten/spieler.js','utf8')+';this.KADER=KADER;',c);process.stdout.write(JSON.stringify({kader:c.KADER}));"
spiel = json.loads(subprocess.run(['node', '-e', js], capture_output=True, text=True, check=True).stdout)
TM = list(csv.DictReader(open('daten/quellen/tm-kader-2026.csv', encoding='utf-8', newline=''), delimiter=';'))
aus = 'daten/quellen/abgleich-spieler.csv'
zuord = {'FCB':'FC Bayern München','BVB':'Borussia Dortmund','B04':'Bayer 04 Leverkusen','RBL':'RB Leipzig','VFB':'VfB Stuttgart','SGE':'Eintracht Frankfurt',
 'SCF':'SC Freiburg','TSG':'TSG 1899 Hoffenheim','M05':'1.FSV Mainz 05','BMG':'Borussia Mönchengladbach','SVW':'SV Werder Bremen','HSV':'Hamburger SV',
 'KOE':'1.FC Köln','FCA':'FC Augsburg','FCU':'1.FC Union Berlin','S04':'FC Schalke 04','SVE':'SV 07 Elversberg','SCP':'SC Paderborn 07',
 'WOB':'VfL Wolfsburg','STP':'FC St. Pauli','BSC':'Hertha BSC','FCH':'1.FC Heidenheim 1846','H96':'Hannover 96','FCK':'1.FC Kaiserslautern',
 'FCN':'1.FC Nürnberg','BOC':'VfL Bochum','D98':'SV Darmstadt 98','KSC':'Karlsruher SC','KSV':'Holstein Kiel','FCM':'1.FC Magdeburg',
 'DSC':'Arminia Bielefeld','SGD':'SG Dynamo Dresden','EBS':'Eintracht Braunschweig','SGF':'SpVgg Greuther Fürth','OSN':'VfL Osnabrück','FCE':'FC Energie Cottbus'}
tmv = {d['verein'] for d in TM}; assert all(v in tmv for v in zuord.values()), [v for v in zuord.values() if v not in tmv]
assert set(spiel['kader']) == set(zuord), set(spiel['kader']) ^ set(zuord)
VON_HAND = {('FCH', 'Budu Siwsiwadse'): '187097'}  # Umschrift zu weit auseinander (Zivzivadze)
ERS = str.maketrans({'ø':'o','Ø':'o','ł':'l','Ł':'l','đ':'d','Đ':'d','ß':'ss','æ':'ae','œ':'oe','ı':'i','þ':'th','ð':'d','Þ':'th','Ð':'d','’':"'"})
def norm(s):
    s = unicodedata.normalize('NFKD', s.translate(ERS)); s = ''.join(c for c in s if not unicodedata.combining(c))
    return re.sub(r'[^a-z ]', ' ', s.lower().replace('-', ' ')).split()
def alter(geb):
    if not geb: return None
    g = datetime.date.fromisoformat(geb); s = datetime.date(2026, 7, 1)
    return s.year - g.year - ((s.month, s.day) < (g.month, g.day))
for d in TM: d['_n'] = norm(d['name']); d['_a'] = alter(d['geburt'])
proVerein = collections.defaultdict(list)
for d in TM: proVerein[d['verein']].append(d)
benutzt = set(); zeilen = []; zaehl = collections.Counter()
def passt_alter(a, d): return d['_a'] is None or a is None or abs(a - d['_a']) <= 1
for kurz, kader in spiel['kader'].items():
    pool = proVerein[zuord[kurz]]
    for z in kader:
        name, pos, a, staerke = z[0], z[1], z[2], z[3]; nat = z[4] if len(z) > 4 else ''
        n = norm(name); treffer, art = None, 'keiner'
        if (kurz, name) in VON_HAND: treffer, art = next(d for d in pool if d['spieler_id'] == VON_HAND[(kurz, name)]), 'von_hand'
        frei = [d for d in pool if d['spieler_id'] not in benutzt]
        k = [d for d in frei if d['_n'] == n]
        if len(k) == 1: treffer, art = k[0], 'exakt'
        if not treffer:
            k = [d for d in frei if sorted(d['_n']) == sorted(n)]
            if len(k) == 1: treffer, art = k[0], 'umgestellt'
        if not treffer:
            k = [d for d in frei if n[-1] in d['_n'] and passt_alter(a, d) and (set(n) & set(d['_n']))]
            k2 = [d for d in k if d['_n'][-1] == n[-1]]
            if len(k2) == 1: treffer, art = k2[0], 'nachname_alter'
            elif len(k) == 1: treffer, art = k[0], 'teilname_alter'
        if not treffer:
            k = [d for d in frei if passt_alter(a, d) and (set(n) <= set(d['_n']) or set(d['_n']) <= set(n))]
            if len(k) == 1: treffer, art = k[0], 'teilname_alter'
        if not treffer:
            sim = lambda d: max(difflib.SequenceMatcher(None, ' '.join(n), ' '.join(d['_n'])).ratio(), difflib.SequenceMatcher(None, n[-1], d['_n'][-1]).ratio() if d['_n'] else 0)
            k = sorted(((sim(d), d) for d in frei if passt_alter(a, d)), key=lambda x: -x[0])
            if k and k[0][0] >= 0.72 and (len(k) == 1 or k[0][0] - k[1][0] >= 0.1): treffer, art = k[0][1], 'aehnlich_alter'
        if not treffer:
            k = [d for d in TM if d['_n'] == n and d['verein'] != zuord[kurz] and passt_alter(a, d)]
            if len(k) == 1: treffer, art = k[0], 'anderer_verein'
        if treffer and art != 'anderer_verein': benutzt.add(treffer['spieler_id'])
        hinweis = ''
        if treffer and treffer['_a'] is not None and abs(treffer['_a'] - a) > 1: hinweis = f"Alter weicht ab ({a} zu {treffer['_a']})"
        zaehl[art] += 1
        t = treffer or {}
        zeilen.append([kurz, name, str(a), nat, art, t.get('spieler_id', ''), t.get('name', ''), t.get('verein', ''), '' if not t else str(t['_a']), hinweis])
neu = [d for v in zuord.values() for d in proVerein[v] if d['spieler_id'] not in benutzt]
with open(aus, 'w', encoding='utf-8', newline='') as f:
    f.write('kurz;spiel_name;spiel_alter;spiel_nation;treffer;spieler_id;tm_name;tm_verein;tm_alter;hinweis\n')
    rueck = {v: k for k, v in zuord.items()}
    for d in neu: zeilen.append([rueck[d['verein']], '', '', '', 'nur_tm', d['spieler_id'], d['name'], d['verein'], '' if d['_a'] is None else str(d['_a']), 'fehlt im Spiel'])
    for z in zeilen:
        assert not any(';' in x for x in z); f.write(';'.join(z) + '\n')
print('Spieler im Spiel:', len(zeilen), dict(zaehl))
print('Altersabweichung > 1:', sum(1 for z in zeilen if z[9].startswith('Alter')))
print('TM-Spieler der 36 Vereine ohne Gegenstück im Spiel:', len(neu))
liga = collections.Counter(d['liga'] for d in neu); print('  davon', dict(liga))
print('Beispiele keiner:', [(z[0], z[1], z[2]) for z in zeilen if z[4] == 'keiner'][:15])
print('Beispiele teilname:', [(z[1], z[6]) for z in zeilen if z[4] == 'teilname_alter'][:12])
print('Beispiele anderer Verein:', [(z[0], z[1], z[7]) for z in zeilen if z[4] == 'anderer_verein'][:10])
