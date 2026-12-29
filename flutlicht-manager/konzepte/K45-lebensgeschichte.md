# K45 – Lebensgeschichte des Trainers (24.12.2026, Claude, vorläufig)

Auftrag des Nutzers (24.12.): „gern auch noch etwas background story. hat der trainer haustiere? hilft ihm das manchmal ruhig zu bleiben, hat er aber auch ne schlechte phase wenn der hund stirbt … das sind sonderlocken die pro spiel nur 1 mal auftreten dürfen oder nur alle 10–15 jahre … das muss man ordentlich durchdenken. ‚ereignisskarten‘ gibt es schon, da könnte man sich aber noch weitere überlegen damit für jeden das spiel etwas unterschiedlich ist - öfter vorkommen sollen die deswegen aber nicht.“

## 1. Ziel

- Jede Karriere erzählt eine etwas andere Geschichte: woher du kommst, wer dich geprägt hat, wer zuhause an der Tür wartet.
- **Nicht mehr Meldungen.** Lebensereignisse sind selten, fast alle höchstens einmal je Karriere, und kommen mit Abstand zueinander.
- Kleine, sichtbare Wirkungen statt großer Zahlen. Man soll merken, dass es zählt, aber keine Karriere hängt daran.

## 2. Recherche (24.12.2026)

- **Die Klassiker hatten kaum Privatleben.** Anstoss 2 hat laut Wikipedia den Schwerpunkt auf die Figur des Managers gelegt, ein Test lobte aber, dass alles weggelassen wurde, „was nichts mit Fußball zu tun hat“ ([Anstoss 2](https://de.wikipedia.org/wiki/Anstoss_2)). Anstoss 3 nennt nur das Umfeld des Stadions ([Anstoss 3](https://de.wikipedia.org/wiki/Anstoss_3)).
- **Bundesliga Manager Hattrick** hatte Aktien, Immobilien und Fußball-Toto ([Bundesliga Manager](https://de.wikipedia.org/wiki/Bundesliga_Manager)).
- **Das erste Anstoss (1993):** „Spielergebnisse und Zufallsereignisse haben außerdem psychologische Auswirkungen auf die Mannschaft“ ([Anstoss](https://de.wikipedia.org/wiki/Anstoss_(Computerspiel))).
- **Community-Wunsch** aus unserer Genre-Recherche (FM-Scout-Listen, `_recherche-genre.md` §4b): „kleine Lebensereignisse, zum Beispiel ‚du bekommst ein Kind‘“.
- **Nicht gefunden:** belastbare Quellen zu Haustieren oder Familie in Anstoss oder im ran-Fußballmanager. Was ich dazu im Kopf hatte, konnte ich nicht belegen, darum steht es hier nicht.
- **Folgerung:** Ein Privatleben mit Geschichte ist kein Abklatsch der Klassiker, sondern etwas Eigenes. Behutsam dosieren, damit es Fußball-Manager bleibt.

## 3. Regeln für Seltenheit

- **Lebenskarten** sind Ereigniskarten (K30) im Bereich K45 mit Stufe „selten“ (etwa 1 / 4.000 je Woche, in der die Bedingung gilt) und `einmal:true`: je Karriere höchstens einmal.
- **Abstand:** Nach einer Lebenskarte ist `RKR.leben.abstandTage` (300) Tage Ruhe für alle anderen Lebenskarten. Ausnahme: der Abschied vom Haustier, der kommt, wenn es so weit ist.
- **Eigener Zufallsstrom** `leben`: Lebenskarten würfeln getrennt. Reihenfolge und Würfel der übrigen Karten bleiben genau wie vorher. Geprüft: Die Kalibrierung ergibt bitgleich dieselben Werte wie vor K45 (Meisterpunkte 68, 70, 66, 72).
- **Rechnung** (tests/leben.js): Die acht Karten ohne eigenen Anlass ergeben in 20 Saisons zusammen etwa **1,4 Karten**, und zwar vor Bedingungen und Abstand, also eher weniger. Dazu kommt der Lebensbogen des Haustiers, aber nur, wenn du eins hast.

## 4. Lebenslauf (fest aus dem Spielstand)

- **Inhalt:** Heimatverein (ein fiktiver Amateurverein aus `AMATEURE`), Jugendtrainer oder Jugendtrainerin (Name aus den Namenslisten), deine Zeit als Spieler (Position, höchste Liga von Kreisliga bis Regionalliga) und wie sie endete (Kreuzbandriss mit 26, Sportstudium, „für ganz oben reicht es nicht“, früh die A-Jugend übernommen).
- **Anzeige:** im Zuhause unter der Szene („📖 Über dich“).
- **Speicherung:** in `S.leben.lauf`, bei alten Spielständen beim ersten Aufruf gebaut. Gleicher Seed, gleicher Lauf.
- **Verwendung:** Heimatverein und Jugendtrainer kommen in Lebenskarten wieder vor.

## 5. Haustier

| | Hund | Katze |
|---|---|---|
| Tierheim | 300 € | 150 € |
| laufend | 60 € im Monat | 30 € im Monat |
| Alter beim Einzug | 1 bis 5 Jahre | 1 bis 4 Jahre |
| lebt noch | 8 bis 13 Jahre | 11 bis 16 Jahre |

- **So kommt es zu dir:** im Zuhause über „🐾 Ins Tierheim“ oder, wer nie eins holt, selten über die Karte „Ein Hund läuft dir zu“. Immer nur ein Tier zurzeit.
- **Name, Alter und Lebensdauer** stehen beim Einzug fest (hash32 aus dem Spielstand). Neuladen ändert nichts.
- **Ruhepol:** Protestierst du im Live-Spiel und der Schiedsrichter würde Gelb oder Rot zeigen, bleibst du mit Tier in 30 % der Fälle ruhig („Kurz bevor du explodierst, denkst du an Balu …“): Ermahnung statt Karte, die Mannschaft ist trotzdem wach.
- **Abschied:** Die Karte „Abschied“ kommt am Tag, an dem die Zeit um ist, immer mit Meldung. Die Mannschaft schreibt eine Karte (Zusammenhalt +1).
- **Trauer:** 6 Wochen lang ist die Karten-Chance beim Protest ×1,3 („dünnhäutig“), ohne Ruhepol. Im Zuhause sagt die Sprechblase: „Der Korb neben der Tür ist leer.“
- **Danach:** Frühestens nach 300 Tagen ruft vielleicht das Tierheim an („Kein Druck, sagen sie“). Du entscheidest. Ohne Antwort sagt der Co-Trainer „Noch nicht“, ein Tier sucht er dir nicht aus.
- **Häufigkeit:** Holst du zu Beginn einen Hund, stirbt er im Mittel nach etwa 10,5 Jahren. In einer Karriere von 20 Jahren erlebst du das meist einmal, das passt zu „alle 10 bis 15 Jahre“.

## 6. Katalog Schritt 1 (gebaut)

| Karte | Bedingung | Wahl und Wirkung |
|---|---|---|
| Ein Hund läuft dir zu | ab Jahr 2, nie ein Tier gehabt | behalten (kostenlos) oder ins Tierheim |
| Abschied | Lebenszeit des Tiers um | Trauer, Zusammenhalt +1 |
| Das Tierheim ruft an | 300 Tage nach dem Abschied, Chance 4 % je Woche | vorbeifahren (neues Tier, Gebühr) oder noch nicht |
| Der Matchplan ist weg | Hund seit 120 Tagen | nur eine Geschichte |
| Bürohund | Hund seit 200 Tagen | Zusammenhalt +1 |
| Dein Heimatverein feiert | ab Jahr 3 | Rede halten (Ruf +0,5, Fans +1) oder absagen |
| Ein letzter Gruß | ab Jahr 5, dein Jugendtrainer stirbt | zur Beerdigung fahren (Zusammenhalt +1) oder Kranz schicken |
| Klassentreffen | ab Jahr 2 | Fans +1 |
| Ein Verlag will dein Buch | nach einem Titel | offen (40.000 € privat, Ruf +1, Zusammenhalt −2), nur über dich (15.000 €, Ruf +0,5), kein Buch |
| Der Teamarzt macht sich Sorgen | ab Jahr 4 und drei Saisons ohne Urlaub, Chance 1 % je Woche, Sperre 2 Jahre | kürzer treten (Glaubwürdigkeit +1) oder „geht schon“ (50 %: Glaubwürdigkeit −2) |

Die Karte zum Teamarzt verbindet den Urlaub im Zuhause mit dem Spiel: Wer nie Urlaub macht, bekommt irgendwann einen Hinweis.

## 7. Ideen für später (nicht gebaut, Vorschläge)

| Idee | Warum spannend | Bedingung |
|---|---|---|
| **Familie:** Partner, Hochzeit, „du bekommst ein Kind“ | Wunsch der Community, große Gefühle | **Deine Entscheidung (§8).** Bräuchte einen Zustand „Familie“ und viele Texte, auch für Trainerinnen. |
| Heimatverein im Pokal gezogen | Gänsehaut-Spiel, Fans beider Seiten | Pokal-Auslosung gegen den Heimatverein, falls er in `S.am` ist |
| Ehrenbürger der Stadt | Krönung einer langen Zeit bei einem Verein | 8 Jahre beim selben Verein und ein Titel |
| Trauerflor für den ältesten Fan | leise, rührend; Fans +2, wenn du ja sagst | selten, mit Fanstimmung |
| Einbruch in die Villa | die Kehrseite des Luxus; Fans sammeln für dich | Villa |
| Der Hund im Stadion (Maskottchen-Anfrage) | Hund wird Teil des Vereins | Hund seit 2 Jahren, Fans hoch |
| Tiername selbst wählen | mehr Bindung | Eingabefeld im Willkommensfenster |
| Bilder fürs Haustier (Paket 7) | Hund und Katze in der Szene, Abschied, Tierheim | ComfyUI wie Paket 6 |

## 8. Offene Fragen an dich

1. **Familie** (Partner, Kind): einbauen? Das wäre der größte Schritt, mit vielen Texten und einer Rolle im Alltag, zum Beispiel Elternabend am Spieltag. Ich würde es erst nach deinem Test des Haustiers angehen.
2. **Der Abschied vom Tier** ist ernst geschrieben. Passt der Ton, oder lieber leichter?
3. **Tiername:** zufällig wie jetzt, oder selbst wählen?

## 9. Umsetzung (24.12.2026, Claude)

- `js/leben.js` (neu): Lebenslauf, Haustier, Auslöser der Lebenskarten, Anzeige im Zuhause. Regeln in `daten/regeln.js` unter `RKR.leben`, Karten in `daten/karten.js` (Bereich K45).
- `js/karten.js`: Platzhalter `{b:feld}` für Beteiligte als Text; Flag `einmal`; neue Wirkungen `trauer`, `tierNeu`, `privatGeld` (aufs Privatkonto); Lebenskarten im eigenen Strom `leben`.
- `js/live.js`: Ruhe beim Protest, Aufschlag in der Trauer. `js/zuhause.js`: Tier in der Szene, Sprechblase in der Trauer, laufende Kosten. `js/start.js`: Beginn der Lebensgeschichte beim neuen Spiel.
- Test: `tests/leben.js`.
