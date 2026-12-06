# K35d-karriere – Quests, Gehalt und Privatleben (W5d5 Teil 2, N60, N62)

Stand: 3.12.2026, Claude, Kurzkonzept. Wunsch des Nutzers aus dem zweiten Test:
> „Mach das wie eine Quest: Main Quest, Side Quests. Wenn abgeschlossen, mehr Gehalt. Ja, ich möchte Gehalt und mir privat auch was gönnen. Google mal, bei anderen Spielen gab es das auch.“

## 1. Was es schon gibt (f3da51a)

- **Hauptquest je Lizenz** (W5d5 Teil 1):
  - Schritte als Bildkarten mit Haken und „Hingehen“, Pflichtspiele als Balken.
  - Belohnung: was die nächste Lizenz freischaltet.
  - Kleine Feier je Schritt (`questFeier`).
- **Trainervertrag mit Gehalt** (`trainerGehalt`, `S.tvt`):
  - Das Gehalt je Saison richtet sich nach Liga, Ansehen des Vereins und deinem Ruf.
  - Verlängerung, Ligaklausel und Abfindung gibt es. Jobangebote nennen „dein Gehalt etwa …“.
  - **Das Geld landet aber nirgends:** Es gibt kein Privatkonto und nichts, wofür du es ausgeben kannst.

## 2. Recherche (2.12.2026, siehe K35d §5)

- Anstoss 3 hatte einen eigenen Privat-Kontostand des Managers, getrennt vom Vereinskonto (GameStar, Cheat-Seite).
- Im Forum der Anstoss-Jünger wünschen sich Spieler ein Privatleben mit Villa, Autos oder Aktien, „damit man sich mehr als Manager fühlt“.
- Wie weit Anstoss das Privatleben ausgebaut hatte (Haus, Auto, Familie), war in den Treffern nicht belegt. Die Vorschläge unten sind darum eigene, keine Nachbildung.

## 3. Quests

### 3.1 Hauptquest (gibt es)

- **Neu:** Mit der neuen Lizenz bessert der Vorstand das Gehalt nach, um 10 % je Lizenzstufe (`RV.vertrag.jeLizenz`, vorläufig).
- Ein Fenster „Lizenz geschafft!“ zeigt eine Urkunde mit deinem Gesicht, das neue Gehalt (vorher und nachher) und was frei wird, als Bilder.
- Ohne Lernstufen gibt es keine Hauptquest. Dafür bleiben die Nebenquests.

### 3.2 Nebenquests (neu)

- **Wer sie stellt:** Menschen aus dem Verein, mit Gesicht und einem Satz. Das sind Präsident, Co-Trainer, Kapitän, Fanvertreter, Sponsor und Presse.
- **Wie sie kommen:** als Ereignisfenster (W5c5) mit „Machen wir“ und „Lieber nicht“. Ablehnen kostet nichts.
- **Wie viele:** höchstens zwei aktiv. Die nächste kommt frühestens nach zwei Wochen.
- **Wo sie stehen:**
  - auf der Trainerkarte im Büro: zwei kleine Symbole mit Fortschritt („1/3“);
  - im Questfenster unter der Hauptquest als Bildkarten.
- **Wie sie enden:**
  - Geschafft: Feier und Belohnung als Bilder (💰 Prämie, ⭐ Ruf, 🤝 Vertrauen, 📣 Fans).
  - Verpasst: ein Satz der Person. Manchmal kostet es leise Vertrauen oder Stimmung, das steht vorher nicht dabei (Leitlinie: nicht jede Folge verraten).
- **Pool zum Start** (Bedingungen aus vorhandenen Daten, Zahlen vorläufig):

| Von | Quest | Bedingung | Frist | Belohnung |
|---|---|---|---|---|
| Präsident | „Gewinn das Derby“ | Sieg im nächsten Derby | bis zum Derby | 💰 Prämie, 🤝 +3 |
| Präsident | „Bleib im Plus“ | Kontostand bis zur Winterpause nie unter 0 | Winterpause | 🤝 +2 |
| Co-Trainer | „Gib dem Jungen eine Chance“ | ein Spieler bis 21 in drei Pflichtspielen | 6 Wochen | ⭐ +1, Spieler zufrieden |
| Co-Trainer | „Probier was Neues“ | eine andere Grundordnung in einem Sieg | 4 Wochen | ⭐ +1 |
| Kapitän | „Ruhe in der Kabine“ | vier Wochen keiner „unzufrieden“ | 4 Wochen | Zusammenhalt +, 💰 klein |
| Kapitän | „Wir wollen feiern“ | ein Mannschaftsausflug nach einem Sieg | 3 Wochen | Stimmung + |
| Fans | „Zeig’s denen zu Hause“ | drei Heimspiele ohne Niederlage | 6 Wochen | 📣 +3 |
| Fans | „Einer von uns“ | einen Spieler aus der Region oder Jugend einsetzen | 6 Wochen | 📣 +2 |
| Sponsor | „Komm zum Sponsorentag“ | Sponsorentag ausrichten | 4 Wochen | 💰 für den Verein |
| Presse | „Bleib cool“ | drei Pressekonferenzen ohne Ausraster und Angriff auf die Medien | 8 Wochen | Medienklima + |
| Präsident | „Verkauf mit Gewinn“ | einen Spieler über Marktwert verkaufen | Transferfenster | 💰 Prämie |
| Co-Trainer | „Die Null muss stehen“ | zwei Spiele in Folge ohne Gegentor | 6 Wochen | ⭐ +1 |
| Fans | „Pokalnacht“ | im Pokal eine Runde weiter | Pokalrunde | 📣 +2 |
| Präsident | „Volle Hütte“ | Auslastung über 90 % in drei Heimspielen | 8 Wochen | 💰 Prämie |
| Jugendtrainer | „Hol einen hoch“ | einen Jugendspieler in den Profikader | Saisonende | ⭐ +1, Jugend + |

- Quests, deren Bereich die Lizenz noch sperrt, kommen nicht. Zum Beispiel gibt es „Verkauf mit Gewinn“ erst mit Transfers.

## 4. Gehalt

- **Privatkonto:** neues `S.privat={konto, …}`. Es startet mit 50.000 € Erspartem (vorläufig).
- **Gehalt:** Jeden Monat kommt ein Zwölftel von `S.tvt.geh` auf das Privatkonto, nach Steuern. Ein Faktor in `regeln.js` (vorläufig 0,55) reicht, angezeigt wird nur „netto“.
- **Mehr Geld gibt es:**
  - mit einer neuen Lizenz (§3.1);
  - bei einer Vertragsverlängerung (gibt es);
  - mit einem neuen Job (gibt es);
  - als Prämie aus Nebenquests;
  - für das erreichte Saisonziel (zwei Monatsgehälter), einen Aufstieg (drei) und einen Pokal- oder Meistertitel (vier).
- **Weniger Geld gibt es:** bei Ligaklausel und Abstieg (gibt es). Bei einer Entlassung kommt die Abfindung (gibt es) jetzt aufs Privatkonto.
- **Zu sehen:** auf der Trainerkarte als Sparschwein mit Betrag. Das Vereinskonto im Kopf bleibt getrennt.

## 5. Privatleben: dir etwas gönnen

- **Ein eigener Bildschirm „Zuhause“:**
  - Er öffnet sich über die Trainerkarte oder eine Kachel „Privat“ am Ende der Wand.
  - Er ist ein gezeichnetes Haus mit anklickbaren Stellen: Haustür (Wohnen), Garage (Auto), Koffer (Urlaub), Hobbyecke.
  - Das Sparschwein zeigt das Privatkonto.
- **Vier Bereiche mit je drei bis vier Stufen,** als Bildkarten mit Preis:

| Bereich | Stufen (Beispiele) | kleine Wirkung |
|---|---|---|
| Wohnen | Wohnung, Reihenhaus, Haus mit Garten, Villa | Wohnst du in der Stadt des Vereins: Fans +2 einmalig („Er wohnt bei uns“). Eine Villa kann bei einer Niederlagenserie eine Boulevard-Geschichte geben |
| Auto | Kleinwagen, Kombi, Elektroauto, Sportwagen | Sportwagen: Spott in der Presse bei Misserfolg; Elektroauto: Lob im Lokalboten |
| Urlaub | Ostsee, Berge, Mallorca, Karibik (nur in Sommer- oder Winterpause) | Erholt: In den nächsten vier Wochen wirken deine Ansprachen in der Kabine etwas besser |
| Hobby | Golf, Angeln, Kochkurs, Oldtimer schrauben | Kleine Geschichten über Ereigniskarten, zum Beispiel Golf mit dem Präsidenten (🤝 +2) oder Kochkurs (besserer Mannschaftsausflug) |

- **Dazu eine Spende,** etwa an die eigene Jugendabteilung. Wirkung: 📣 Fans +, ⭐ Ruf +.
- **Regeln:**
  - Kein Einfluss auf das Vereinsgeld.
  - Kein Bereich ist Pflicht.
  - Die Wirkungen sind klein, und nicht jede steht vorher da.
  - Teures kostet laufend etwas (Haus und Auto je Monat), damit das Konto nicht nur wächst.
- **Karriere:** Die Saisonbilanz zeigt das Privatvermögen. Beim Karriereende kommt eine Abschlussseite: Titel, Vereine, Vermögen, dein Zuhause als Bild.

## 6. Umsetzung (für popolupo)

1. **Nebenquests mit Pool** (§3.2), Trainerkarte und Questfenster, Belohnungen. Priorität 1.
2. **Privatkonto und Gehalt** (§4) mit Anzeige auf der Trainerkarte, Gehaltserhöhung bei neuer Lizenz (§3.1). Priorität 1.
3. **Bildschirm „Zuhause“** mit den vier Bereichen und Spende (§5). Priorität 1, die Wirkungen vorläufig.
4. **Abschlussseite der Karriere** und Vermögen in der Saisonbilanz. Priorität 2.

- Alle Zahlen (Prämien, Preise, Faktor 0,55, +10 % je Lizenz) kommen nach `regeln.js` und sind vorläufig. Sie gehören in die Kalibrierung (Priorität 2).
- Leitlinien 10 bis 12 gelten: jede Entscheidung mit Antwort, Lernen durch Tun, Text die Ausnahme.
- Für die Tests:
  - Quests dürfen den Zufallsstrom des Spiels nicht verschieben (eigener Strom wie bei den Scouts), damit `seed` grün bleibt.
  - `ui-zwei-saisons` sollte eine Quest annehmen und ein Auto kaufen.

## 7. Offen für den Nutzer (nicht blockierend)

- **Familie:** Partnerin oder Partner und Kinder sind nicht vorgesehen, das wäre ein eigenes Paket.
- **Größere Wirkungen des Privatlebens:** Der Vorschlag hält die Wirkungen bewusst klein. Wenn du mehr willst, sag es.

## 8. Umgesetzt (3.12.2026, popolupo, vorläufig)

- **§6 Nr. 1 Nebenquests** (`js/karriere.js`): elf aus dem Pool, jeweils mit Person, Satz und Frist: Gewinn das Derby, Bleib im Plus, Gib dem Jungen eine Chance, Die Null muss stehen, Probier was Neues, Ruhe in der Kabine, Wir wollen feiern, Zeig’s denen zu Hause, Pokalnacht, Volle Hütte, Hol einen hoch, Komm zum Sponsorentag.
  - Noch nicht dabei: „Verkauf mit Gewinn“, „Einer von uns“ und „Bleib cool“. Für sie fehlt eine saubere Stelle im Code (Verkaufsabschluss, Region, Antwortarten der Pressekonferenz); sie kommen später.
  - Das Angebot kommt als Ereignisfenster „Nebenquest“ mit Gesicht und Satz, Belohnung als Symbole, „Machen wir“ und „Lieber nicht“.
  - Höchstens zwei sind aktiv. Das nächste Angebot kommt frühestens nach 14 Tagen, das erste eine Woche nach dem Start. Ein Angebot verfällt nach 7 Tagen. Es kommen nur Quests, deren Bereich frei ist.
  - Geprüft wird nach jedem eigenen Liga- und Pokalspiel, wöchentlich (Fristen, Kabine, Konto) und nach Mannschaftsausflug, Aufrücken und Sponsorentag.
  - Geschafft gibt es eine Feier und die Belohnung (`RKR.quests.lohn`). Verpasst gibt es einen Satz der Person und leise Folgen (`RKR.quests.aus`).
  - Zufall nur im eigenen Strom `nebenquest`.
  - Trainerkarte: Symbol der Person mit „1/3“. Questfenster: Bildkarten unter der Hauptquest, auch ohne Lernstufen und bei Pro.
- **§6 Nr. 2 Privatkonto und Gehalt:**
  - `S.privat` startet mit 50.000 €.
  - Am Monatsersten kommt das Nettogehalt (`S.tvt.geh` / 12 × 0,55) dazu, die Abfindung nach einer Entlassung netto.
  - Prämien aus Quests rechnen in Monatsgehältern.
  - Eine neue Lizenz bessert das Gehalt um 10 % nach. Die Karte „Neue Lizenz“ zeigt „Gehalt alt → neu“.
  - Die Trainerkarte zeigt das Sparschwein mit dem Kontostand.
  - Prämien zum Saisonende (`privatSaison`): Saisonziel 2, Aufstieg 3, Meister oder Pokal je 4 Monatsgehälter netto. Die Saisonbilanz zeigt das Privatkonto. Noch offen: die Abschlussseite der Karriere (§6 Nr. 4, Priorität 2).
- **§6 Nr. 3 Zuhause** (`js/zuhause.js`, Kachel „Zuhause“ am Ende der Wand): gezeichnetes Haus mit anklickbaren Stellen (Haustür, Garage, Koffer, Hobbyecke), das mit der Wohnstufe wächst; rechts je Bereich die Stufen als Bildkarten mit Preis und laufenden Kosten; Kauf mit Rückfrage und Ergebnis; Wechsel verkauft das Alte zur Hälfte; Urlaub nur in einer Pause; Spende an die Jugend. Wirkungen klein (`RKR.privat.zuhause.wirkung`): erstes Haus in der Stadt Fans +2, Elektroauto Fans +1, Urlaub Glaubwürdigkeit +2, Golf Vertrauen +2, Kochkurs Zusammenhalt +2, Angeln Glaubwürdigkeit +1, Oldtimer Fans +1. Noch nicht: Villa- und Sportwagen-Geschichten in der Presse bei Misserfolg.
- **Test** `tests/karriere.js`, Nr. 1 bis 5 (Privatkonto, eigener Strom, Annahme und Fortschritt, verpasst, Gehalt mit Lizenz). **Nicht gelaufen.**
- **Nachtrag 3.12.2026 (popolupo):** Die drei fehlenden Quests aus dem Pool sind gebaut, damit sind es vierzehn.
  - „Einer von uns“ (Fans): ein Spieler aus der eigenen Jugend (`p.ej`) spielt. Kommt erst, wenn einer im Kader ist.
  - „Bleib cool“ (Lokalzeitung): drei Pressekonferenzen ohne Ausraster und ohne Angriff auf die Medien; Belohnung 📰 Medienklima +5.
  - „Verkauf mit Gewinn“ (Präsident): ein Verkauf über dem Marktwert, nur bei offenem Transferfenster und freiem Bereich Transfers; Belohnung 💰 ein Monatsgehalt.
  - Dazu nach der Prüfung IB: Quests kommen nur, wenn sie noch zu schaffen sind, und zum Saisonende ist Schluss.
- **§6 Nr. 4 Abschlussseite (3.12.2026 abends, popolupo, vorläufig):** „Karriere beenden …“ in den Einstellungen und nach einer Entlassung. Die Seite zeigt dein Gesicht, Saisons und Vereine, die Titel als Abzeichen, die Stationen mit Wappen, Privatkonto, Wert von Zuhause und Auto, das Vermögen und dein Haus. Dazu die Szene „Abschied“, wenn es das Bild gibt.
  - Beenden ist umkehrbar: `S.karriereEnde` ist nur ein Merker. Beim Laden kommt die Seite wieder, mit „Doch weitermachen“ oder „Neue Karriere“. Nichts wird gelöscht.
- **Geschichten zu Villa und Sportwagen (3.12.2026 abends):** ab drei Ligapleiten in Folge je einmal je Saison eine Meldung (Boulevard über die Villa, Spott über den Sportwagen), Fans −1 (`RKR.privat.zuhause.geschichten`). Damit ist §5 vollständig.
