# Erzeugt daten/echt.js aus daten/quellen/tm-kader-2026.csv und daten/quellen/abgleich-spieler.csv (K35c D1 und D2).
# Aufruf aus flutlicht-manager/: python3 daten/quellen/werkzeuge/echt_erzeugen.py (vorher abgleich.py, wenn sich daten/spieler.js geändert hat)
import csv, json

TM = {d['spieler_id']: d for d in csv.DictReader(open('daten/quellen/tm-kader-2026.csv', encoding='utf-8', newline=''), delimiter=';')}
AB = list(csv.DictReader(open('daten/quellen/abgleich-spieler.csv', encoding='utf-8', newline=''), delimiter=';'))
AUSSEHEN = ['haut', 'haarfarbe', 'haarlaenge', 'haarstruktur', 'frisur_extra', 'geheimratsecken', 'bart', 'schnauzer', 'bartfarbe', 'brauenfarbe',
            'brauen_dicke', 'gesichtsform', 'augen']


def vertrag_jahr(d):
    # Vertrag bis als Saisonende: bis September zählt das Jahr selbst, ein Ende im Herbst oder Winter zählt zum nächsten Sommer
    if not d:
        return None
    j, m = int(d[:4]), int(d[5:7])
    return j if m <= 9 else j + 1


zeilen = []
for a in AB:
    if not a['spieler_id'] or a['treffer'] in ('keiner', 'nur_tm', 'anderer_verein'):
        continue
    t = TM[a['spieler_id']]
    au = '|'.join(t[k] for k in AUSSEHEN) if t['foto'] == 'ja' else None
    e = [int(t['spieler_id']), int(t['marktwert_eur']) if t['marktwert_eur'] else None, vertrag_jahr(t['vertrag_bis']), t['im_team_seit'] or None, au]
    zeilen.append('  ' + json.dumps(a['kurz'] + '|' + a['spiel_name'], ensure_ascii=False) + ':' + json.dumps(e, ensure_ascii=False, separators=(',', ':')))

kopf = '''// Echte Spielerdaten (K35c D1 und D2): Marktwert, Vertrag, im Verein seit und Aussehen der Spieler aus daten/spieler.js.
// Quelle: transfermarkt.de, Kaderseiten der Saison 2026/27, abgerufen am 30.11. und 1.12.2026 mit Claude in Chrome (daten/quellen/LIESMICH.md).
// NUR FÜR DIE PRIVATE ALPHA. Vor einer Veröffentlichung muss geklärt sein, ob diese Daten im Spiel stehen dürfen.
// Eine Zeile je Spieler, Schlüssel „Vereinskürzel|Name“ wie in daten/spieler.js:
//   [Transfermarkt-ID, Marktwert in Euro, Vertrag bis (Jahr des Saisonendes), im Verein seit (JJJJ-MM-TT), Aussehen]. Fehlt ein Wert, steht null.
//   Aussehen: „haut|haarfarbe|haarlaenge|haarstruktur|frisur_extra|geheimratsecken|bart|schnauzer|bartfarbe|brauenfarbe|brauen_dicke|gesichtsform|augen“,
//   Werte wie in daten/quellen/LIESMICH.md, leer heißt nicht sicher erkannt. null: auf der Seite nur ein Platzhalter statt eines Fotos.
// Wirkung (js/welt.js, js/gesichter.js): Der Marktwert ist der Startwert und nähert sich danach dem Spielwert an (REGELN.spieler.marktwert.echt),
// der Vertrag ersetzt die gewürfelte Laufzeit, das Aussehen ersetzt die gewürfelten Gesichtsteile. Das Gehalt rechnet das Spiel weiter aus der Stärke.
// Erzeugt mit daten/quellen/werkzeuge/echt_erzeugen.py. Bearbeiten: Werte hier ändern und das Spiel neu laden. Das wirkt ab der nächsten neuen Karriere.
const ECHT={
'''
open('daten/echt.js', 'w', encoding='utf-8').write(kopf + ',\n'.join(zeilen) + '\n};\n')
print(len(zeilen), 'Spieler,', sum(1 for z in zeilen if ',null]' not in z), 'mit Aussehen')
