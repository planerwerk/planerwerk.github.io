# Funktionsinventar je Ansicht (für Welle 5b)

Stand 29.11.2026 (popolupo), Alpha-Zweig nach galileo 02c85d1. Erzeugt mit `perl flutlicht-tools/inventar.pl flutlicht-manager` (Perl, ohne Installation).

**Wozu:** Du hast am 29.11. entschieden, die Oberfläche neu zu bauen (PLAN §4, Welle 5b): hell, jede Ansicht eine gezeichnete Szene mit anklickbaren Dingen. Beim Umbau Ansicht für Ansicht braucht jede Bedienung von heute einen Platz in der Szene, sonst geht Spielmechanik verloren. Diese Liste ist die Prüfliste dafür. Sie legt keinen Look fest. Die Look-Studie „Büro als Szene“ baut der Tester (Testprotokoll).

**So gelesen:**
- „Bedienungen“ sind die Funktionen, die ein Klick, eine Auswahl oder ein Regler aufruft (`onclick`, `onchange`, `oninput`). Der Name sagt meist, was passiert (`stabEinstellen`, `pkAntwort`, `lizenzHolen`).
- „über Helfer“ heißt: Die Ansicht zeigt eine Karte oder einen Text aus einer anderen Funktion, und dort steht die Bedienung (bis zur dritten Ebene).
- Nicht mitgezählt: das Wechseln der Reiter (`tab`), die Kopfzeile mit Menü, Ton und „Weiter“ steht in der letzten Tabelle.
- Grenzen: Bedienungen, die erst beim Klick zusammengesetzt werden, und Formularfelder ohne eigenen Aufruf (zum Beispiel Thema und Haltung im Spielergespräch, gelesen von `gespraechUI`) fehlen. Nach jedem Umbau das Skript neu laufen lassen und vergleichen.

### Ansichten (Reiter)

| Ansicht | Bedienungen direkt | über Helfer (Helfer: Bedienungen) |
|---|---|---|
| V.buero (ansichten.js) | acceptOffer, declineOffer, gegenAngebot, openP, pickSponsor, ruecktrittFragen | bieterKnoepfe: bieterRunde; budgetGespraechText: budgetGespraech; deadlineKarte: openP; exklusivText: exklusivInterview; gespraechswunschKarte: openP; kartenKarte: karteWaehlen; kiAbwerbenKarte: kiAbwerbenAntwort; lizenzKarte: lizenzKarteZu, lizenzMerken; lizenzMerkKarte: lizenzMerken, tab; lzHinweis: lizenzAuto; medienpolitikText: maulkorbSetzen, medienpolitikSetzen, spielfeldrandAus; nebenzielTauschText: nebenzielTauschen; presseKarte: pkZeigen, presseDelegieren; spielfeldrandKarte: spielfeldrandAntwort, spielfeldrandAus; sportgerichtKarte: sgAnnehmen, sgEinspruch; vereinsstrafeKarte: vereinsstrafe; verlegungKarte: spielVerlegen; vorbereitungKarte: tab; wahlEmpfText: wahlEmpfehlen; werbungAngebotsKarte: pickWerbung, sponsorenTag, stadionBehalten, werbungVerhandlungOeffnen; zielgespraechKarte: zielVerhandeln; zwischenbilanzKarte: zielSenkenAntrag |
| V.kader (ansichten.js) | openP | euListeKarte: euListeUmschalten; lzHinweis: lizenzAuto; verletztenKarte: medFrueher, medSpritzen, medZweite, openP |
| V.aufst (ansichten.js) | autoXI, setEin, setEinstellung, setForm, setSlot, setStil, setTac | lzHinweis: lizenzAuto; rolleWahl: setRolle; schuetzenKarte: setSchuetze; vorschlagAufstellungKarte: autoXI, vorschlagSchalten |
| V.tabelle (ansichten.js) | openP | – |
| V.spielplan (ansichten.js) | – | – |
| V.kalender (ansichten.js) | – | – |
| V.statistik (ansichten.js) | – | stVergleich: openP |
| V.pokal (ansichten.js) | – | – |
| V.transfer (ansichten.js) | openP | beraterKarte: beraterEinladen; lzHinweis: lizenzAuto; suchKarte: openP, sucheBeenden, sucheStarten; wechselKarte: openP |
| V.finanzen (ansichten.js) | loan | dauerkartenText: dkRabattSetzen; finanzenKarte: gehaltsverzicht; lzHinweis: lizenzAuto; werbungVertraege: werbungKuendigen |
| V.stadion (ansichten.js) | startBuild | anlagenKarte: startBuild; fansKarte: fanGespraech; lzHinweis: lizenzAuto; marketingKarte: kampagneStarten, onlineShopEroeffnen, trikotWaehlen |
| V.training (ansichten.js) | openP, setVorlage | eigeneVorlageKarte: eigeneVorlageLoeschen, eigeneVorlageSpeichern; jugendArbeitKarte: setJugend; jugendKarte: jugendAufruecken, jugendInZweite, openP; kiTestspielText: kiTestspielAntwort; lagerKarte: lagerBuchen; lagerZimmerText: lagerZimmerArt; lzHinweis: lizenzAuto; sommerKarte: setAuftakt, setUrlaub; testspielKarte: testLiveSetzen, tsAnfragen; turnierText: turnierAnmelden; vorschlagVorlageText: setVorlage, vorschlagSchalten; zweiteKarte: openP, setZweite, zweiteAufruecken |
| V.stab (ansichten.js) | stabEinstellen, stabEntlassen, stabVerlaengern | lzHinweis: lizenzAuto |
| V.kabine (ansichten.js) | mansAnsprache, openP, setKapitaen, teameventUI | gespraechswunschKarte: openP; lzHinweis: lizenzAuto; teampraemieKarte: teampraemieSetzen |

### Fenster und eigene Seiten (Spielerkarte, Gespräche, Menü, Live-Spiel …)

| Fenster | Bedienungen direkt | über Helfer (Helfer: Bedienungen) |
|---|---|---|
| confFrame (fenster.js) | confEnd, confSpeed | – |
| ladenFragen (fenster.js) | ab, ladenBestaetigt, saveDatei | – |
| liveFrame (live.js) | liveEinstSetzen, liveTab | – |
| menu (fenster.js) | closeOv, confirmNew, copyExp, dateiWaehlen, erinnerungAus, experimentSetzen, fehlerberichtKopieren, importSave, kartenDichteSetzen, saveDatei, sequenzSetzen, showLizenz, themaSetzen | dateiFeld: ladeDatei; eigeneWappenKarte: eigeneWappenLaden, eigeneWappenLoeschen; klangKarte: klangLautSetzen, klangSetzen, klangTeilSetzen |
| openJ (jugend.js) | closeOv, jugendAufruecken, jugendInZweite, jugendVerkaufen | lzHinweis: lizenzAuto |
| openP (fenster.js) | closeOv, extend, offer, release, setLernziel, setListed, setUmschulung, setUnverkaeuflich | abwKarte: abwTreffen; jugendHinweis: setPate; leiheKarte: ausleihenUI, inZweiteUI, leiheZurueck, verleihenUI; lzHinweis: lizenzAuto; openJ: closeOv, jugendAufruecken, jugendInZweite, jugendVerkaufen; openZ: closeOv, zweiteAufruecken, zweiteVerkaufen; scoutKarte: beobachten; statKarte: vergleichen; stimmungKarte: gespraechUI, setBankFest, setKaderrolle, setTribuene; vertragFormular: vertragDetails |
| openZ (zweite.js) | closeOv, zweiteAufruecken, zweiteVerkaufen | lzHinweis: lizenzAuto |
| pkZeigen (presse.js) | closeOv, pkAntwort | – |
| renderConf (fenster.js) | closeConf | confFrame: confEnd, confSpeed |
| renderStart (start.js) | dateiWaehlen, importSave, loadLocal, newGame | dateiFeld: ladeDatei |
| ruecktrittFragen (vorstand.js) | closeOv, ruecktritt | – |
| showFired (fenster.js) | confirmNew, takeJob | mitnehmenText: mitnehmenWahl |
| showLizenz (lizenz.js) | closeOv, lizenzAbschalten, lizenzAllesSelbst, lizenzAuto, lizenzHolen | – |
| showPre (fenster.js) | closeOv, kickoff, kickoffLive | gegnerBeobachtenText: gegnerBeobachten |
| showPreTest (testspiele.js) | closeOv | – |
| showSummary (fenster.js) | closeOv, showFired, sommerpause | lzHinweis: lizenzAuto; sommerKarte: setAuftakt, setUrlaub |
| werbungVerhandlungsFenster (werbung.js) | closeOv, werbVerhandelnKlick | – |

### Weitere Stellen mit Bedienungen (Kopfzeile, Live-Spiel, Gespräche …)

| Funktion | Bedienungen |
|---|---|
| confirmNew (fenster.js) | closeOv |
| hdr (ansichten.js) | menu, tagBeenden |
| klangKnopf (klang.js) | klangUmschalten |
| liveElf (live.js) | liveRaus, liveRein, liveSpielerZuruf |
| liveElfmeter (live.js) | liveReihe |
| liveHalbzeit (live.js) | liveAnsprache |
| liveSteuer (live.js) | liveBisEnde, liveProtest, liveSpulen, liveStart, liveStop, liveWeiter |
| liveTaktikAnsicht (live.js) | liveTaktik, liveZuruf |
| lizenzChip (lizenz.js) | showLizenz |
| render (ansichten.js) | tab |
| stAnsichtSaison (statistik.js) | openP |
| stEuropaTorjaeger (statistik.js) | openP |
| stKaderTabelle (statistik.js) | openP |
| stLink (statistik.js) | openP |
| zeigeErinnerungen (fenster.js) | closeOv, erinnerungAus |
