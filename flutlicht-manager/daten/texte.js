// Feste Texte: Ticker, Namen von Runden und Einstellungen.
// {n} = Spieler, {sc} = Spielstand, {gk} = Torwart des Gegners.
const TICKER_TOR=["TOR! {n} trifft zum {sc}!","TOR! {n} schiebt eiskalt ein. {sc}","TOR! Kopfball {n}, unhaltbar! {sc}","TOR! {n} zieht aus 18 Metern ab – drin! {sc}","TOR! Nach einer Ecke staubt {n} ab. {sc}","TOR! {n} vollendet einen Konter. {sc}"];
const TICKER_CHANCE=["{n} scheitert an {gk}.","{n} trifft nur den Pfosten!","Schuss von {n} – knapp drüber.","{gk} pariert stark gegen {n}.","{n} verzieht freistehend.","Gefährlicher Freistoß von {n}, {gk} ist zur Stelle."];
// Tortexte je Art (K04 §3.3). Fehlt eine Art, gilt TICKER_TOR.
const TICKER_ARTEN={kopf:['TOR! {n} köpft nach einer Flanke ein. {sc}','TOR! Flanke, Kopfball {n} – drin! {sc}'],ecke:['TOR! Nach einer Ecke steigt {n} am höchsten. {sc}','TOR! Ecke, Gewühl, {n} stochert ihn rein. {sc}'],
  freistoss:['TOR! Direkter Freistoß von {n}, unhaltbar in den Winkel! {sc}'],freistossFlanke:['TOR! Freistoßflanke, {n} ist zur Stelle. {sc}'],elfmeter:['TOR! {n} verwandelt den Elfmeter sicher. {sc}','TOR! Elfmeter {n} – der Torwart ahnt die Ecke, aber zu spät. {sc}'],
  konter:['TOR! Blitzkonter, {n} vollendet eiskalt. {sc}','TOR! Konter über das ganze Feld, {n} schiebt ein. {sc}'],fern:['TOR! {n} zieht aus 20 Metern ab – drin! {sc}','TOR! Fernschuss {n}, der Ball schlägt im Winkel ein! {sc}'],
  patzer:['TOR! Ein Patzer in der Abwehr, {n} sagt danke. {sc}'],gross:['TOR! {n} bleibt allein vor dem Tor cool. {sc}','TOR! {n} schiebt eiskalt ein. {sc}'],halb:['TOR! {n} trifft aus spitzem Winkel. {sc}','TOR! {n} trifft zum {sc}!']};
const POKAL_RUNDEN=['1. Runde','2. Runde','Achtelfinale','Viertelfinale','Halbfinale','Finale'];
const AUSRICHTUNG={SD:'Sehr defensiv',D:'Defensiv',N:'Ausgewogen',O:'Offensiv',SO:'Sehr offensiv'};
const EINSATZ={F:'Fair',N:'Normal',H:'Hart'};
const STIL_NAME={ausgewogen:'Ausgewogen',pressing:'Pressing',ballbesitz:'Ballbesitz',mauern:'Mauern',konter:'Konter',fluegel:'Flügelspiel'};
const STIL_TEXT={ausgewogen:'kein Schwerpunkt',pressing:'früh angreifen, Ball hoch gewinnen. Braucht Kondition, schnelle und zweikampfstarke Spieler. Kostet Kraft, anfällig für Konter.',
  ballbesitz:'Ball laufen lassen, geduldig aufbauen. Braucht einen Spielmacher und ballsichere Spieler.',mauern:'tief stehen, Räume eng machen. Braucht eine starke Abwehrmitte.',
  konter:'Ball holen, schnell umschalten. Braucht schnelle Spieler vorn und einen Torjäger.',fluegel:'über außen und Flanken. Braucht Flankengeber und einen kopfballstarken Stürmer.'};
const EINSTELLUNG_NAME={locker:'Locker angehen',normal:'Normal',saison:'Spiel der Saison'};
const VORLAGE_TEXT={auto:'Der Co-Trainer wählt je nach Spielplan: Standardwoche, englische Woche, Aufbau in Pausen, Vorbereitung vor dem ersten Pflichtspiel.',
  standard:'Regeneration nach dem Spiel, Kondition, Technik und Taktik in der Wochenmitte, locker vor dem Spiel.',
  englisch:'Für zwei Spiele pro Woche: viel Regeneration, wenig Belastung. Die Entwicklung ruht fast.',
  aufbau:'Für Pausen ohne Spiel: viel Kondition, Technik und Trainingsspiele. Fordert die Spieler, höheres Verletzungsrisiko.',
  schonen:'Wenig Belastung: frischer, aber die Kondition sinkt und die Entwicklung ist langsamer.',
  vorbereitung:'Nach dem Urlaub langsam steigern: erst normal, dann hart, zuletzt Taktik. Schützt vor Verletzungen durch Belastungssprünge.'};

// Tipps für den Saisonwechsel-Bildschirm (K39 §3.3, W5e8). Nur Aussagen, die zu den Regeln im Spiel passen; neue Tipps einfach anhängen.
const TIPPS=[
  'Kündige Rotation vor einer englischen Woche an. Wer dann draußen bleibt, nimmt dir die Bank weniger übel. Ohne englische Woche ärgert die Ankündigung die Stammspieler.',
  'In einer englischen Woche nimmt dir niemand einen Rotationsplatz übel.',
  'Spieler mit sehr wenig Frische sind im Spiel deutlich geschwächt. Die Kachel „Frische“ im Training zeigt, wie viele gerade nicht frisch sind.',
  'Wer um ein Gespräch bittet und einige Wochen weder ein Gespräch noch Besserung erlebt, will offiziell weg.',
  'Einigst du dich außerhalb des Transferfensters, wechselt der Spieler zum Beginn des nächsten Fensters.',
  'Ein Klick auf deine Trainerkarte im Büro zeigt, welche Bereiche der Trainerstab für dich übernimmt (Lizenz und Lernstufen).',
  'Am Zahnrad oben rechts stellst du Schrift und Größe ein und wählst, ob dein Büro als Kachelwand oder als gezeichnete Szene erscheint.',
  'Die Taste M schaltet den Ton stumm.',
  'Eigene Wappen lädst du am Zahnrad oben rechts: Dateiname gleich Kürzel des Vereins, etwa FCK.png.',
  // 29.11. (popolupo): Tipps zu den neuen Schritten, damit man sie findet
  'Vor einer Präsidentenwahl nennt der Vorstand (Kachel im Büro) den Gegenkandidaten und sein Programm. Du kannst einen der beiden öffentlich unterstützen. Liegst du richtig, gibt es einen Bonus beim Vertrauen, sonst einen Abzug. Ein neuer Präsident beginnt aber nahe 50.',
  'Einmal je Saison kannst du beim Vorstand ein Budgetgespräch führen: mehr Transferbudget oder ein größerer Gehaltsrahmen bis Saisonende.',
  'Mit einem Neuzugang dürfen die Gehälter höchstens 10 % über dem Rahmen des Vorstands liegen, sonst gibt er das Gehalt nicht frei. Die Kachel „Gehälter“ im Kader zeigt den Stand.',
  'Ein bekannter Trainer bekommt in Pressekonferenzen eine Frage mehr, ab Ruf 70.',
  'Was die Fans über deinen Verein schreiben, steht auf der Seite Fans unter „Aus dem Fanforum“.'
];
// Fan-Stimmen im Netz (L5, K27 §5.4f): erfundene Namen im Fanforum und Beiträge je Thema. {n} Publikumsliebling, {g} Derbygegner. Ergänzen erwünscht, Reihenfolge egal.
const FANSTIMMEN={
  namen:['Kurvenkind','Stehplatz_Ede','Auswärtsfahrer','Block_12','Schalparade','Bratwurst_Bernd','Nordkurve_1987','Vereinsbrille','Alte_Liebe','Abseitsfalle',
    'Rasenfreund','Torjubel_Tom','Gegengerade','Fahnenschwenker','Heimspielheld','Pokalträumer','Kurvenoma','Dauerkarte_seit_82','Choreo_Chris','Flutlichtfieber',
    'Trommler_Tim','Zaunfahne','Halbzeittee','Elfmeterpunkt'],
  erfolgPlus:['So macht Fußball Spaß. Weiter so, Jungs!','Wer hätte das gedacht? Ich hab ja immer an uns geglaubt.','Die Mannschaft lebt. Samstag wieder alle ins Stadion!',
    'Endlich wieder Fußball, für den man gern Eintritt zahlt.'],
  erfolgMinus:['So kann das nicht weitergehen. Wo ist der Plan?','Ich fahr jedes Wochenende hinterher, und dann so was.','Die Mannschaft muss endlich aufwachen.',
    'Noch ein paar solche Spiele, und es wird richtig eng.'],
  preiseMinus:['Die Ticketpreise sind eine Frechheit. Fußball muss bezahlbar bleiben.','Für das Geld geh ich lieber zweimal in die Kneipe.',
    'Wer soll sich die Karten noch leisten? Die Familien bleiben weg.'],
  preisePlus:['Faire Preise, volle Kurve. So geht das.','Endlich ein Verein, der an die Fans denkt. Die Karten sind bezahlbar.'],
  liebling:['{n} ist einer von uns. Den gibt man nicht her!','Ohne {n} wär das hier nur halb so schön.','Hab mir das Trikot von {n} gekauft. Bester Mann!',
    '{n} kämpft für das Wappen. Mehr will ich gar nicht.'],
  // Entscheidungen und Umfeld haben viele Anlässe (Verkäufe, Geldgeber, Investor, Karten), darum allgemein. Zum Fan-Gespräch nur in den Wochen danach (Prüfung GR1).
  entscheidMinus:['Was die da oben entscheiden, versteht in der Kurve keiner mehr.','Geld schießt keine Tore. Der Verein verkauft, was uns lieb ist.',
    'Die Führung hat den Draht zu uns verloren. Das vergessen wir nicht so schnell.'],
  umfeldPlus:['Der Verein hört uns endlich zu. So soll das sein.','Rund um den Verein passt es gerade. Man fühlt sich ernst genommen.'],
  umfeldMinus:['Vom Verein hört man nur leere Worte.','Wir fühlen uns nicht ernst genommen. Das merkt man im ganzen Umfeld.'],
  gespraechPlus:['Gutes Gespräch heute. Da hört wenigstens jemand zu.','Endlich nimmt uns jemand ernst. Daumen hoch für das Fan-Gespräch.'],
  gespraechMinus:['Wieder nur leere Worte vom Trainer. Ich glaub das nicht mehr.','Fan-Gespräch? Eher Fan-Beschwichtigung.'],
  derby:['Derby gegen {g}! Die ganze Stadt wartet darauf.','Gegen {g} zählt nur ein Sieg. Alles andere ist egal.','Derbyzeit! {g} soll sich warm anziehen.'],
  // L5b: das letzte Pflichtspiel ({g} Gegner, {e} Ergebnis aus deiner Sicht), Häme der Rivalen ({e} aus ihrer Sicht), Neuzugänge ({n})
  spielSieg:['{e} gegen {g}! So will ich das sehen.','Verdienter Sieg gegen {g}. Die Jungs haben gekämpft.','Drei Punkte gegen {g}, {e}. Schönes Wochenende!'],
  spielKantersieg:['{e} gegen {g}! Was für eine Gala!','Ich hab bei jedem Tor gegen {g} mitgezählt. {e}, unfassbar.','Nach dem {e} gegen {g} hab ich keine Stimme mehr.'],
  spielRemis:['{e} gegen {g}. Ein Punkt ist besser als keiner.','Unentschieden gegen {g}. Da war mehr drin.','{e} gegen {g}, geht so. Nächstes Mal bitte drei Punkte.'],
  spielNiederlage:['{e} gegen {g}. Das tut weh.','Gegen {g} verloren. Mund abwischen, weitermachen.','{e} gegen {g}? So reicht das nicht.'],
  spielDebakel:['{e} gegen {g}. Ich schäme mich.','Nach dem {e} gegen {g} will ich eine Erklärung. Von allen.','{e}. Gegen {g}. Ohne Worte.'],
  pokalWeiter:['Weiter im Pokal! {e} gegen {g}.','Pokalnächte sind die schönsten. {e} gegen {g}, nächste Runde!','Berlin, wir kommen! Erst mal {g} raus, {e}.'],
  pokalAus:['Raus im Pokal gegen {g}, {e}. Bitter.','Pokal-Aus gegen {g}. Jetzt zählt nur noch die Liga.','{e} gegen {g}, das war es mit Berlin.'],
  pokalSieg:['POKALSIEGER! {e} gegen {g}. Ich weine.','Wir holen den Pott! {e} im Finale gegen {g}!','Diese Nacht in Berlin vergesse ich nie. {e} gegen {g}!'],
  pokalFinale:['Finale verloren, {e} gegen {g}. Trotzdem: Was für eine Pokalsaison.','So nah dran. {e} gegen {g}. Kopf hoch, Jungs.'],
  derbySieg:['Derbysieg gegen {g}! {e}! Die Stadt gehört uns.','{e} gegen {g}. Heute geh ich mit Schal zur Arbeit.','Derbysieger! Schöne Grüße an die Fans von {g}, {e}.'],
  derbyHaeme:['{e}! Grüße vom Derbysieger. Bis zum Rückspiel.','Na, wie fühlt sich das an? {e}. Die Stadt gehört uns.','Wir waren nur kurz hier, um {e} zu sagen. Schönen Abend noch.'],
  zugang:['Willkommen, {n}! Zeig uns, was du kannst.','{n} ist da. Ich bin gespannt.','Neuer Mann: {n}. Hoffentlich schlägt er ein.'],
  zugangTeuer:['So viel Geld für {n}? Der muss jetzt liefern.','Mit {n} meint der Verein es ernst. Endlich!','{n} hat ein Vermögen gekostet. Ich hoffe, er ist es wert.'],
  protest:['Am Samstag wird gepfiffen. So geht es nicht weiter!','Uns reicht es. Protest beim nächsten Heimspiel!','Die Kurve bleibt beim Anpfiff stumm. Das hat sich der Verein selbst eingebrockt.'],
  gut:['Was für eine Stimmung gerade. Ich bin stolz auf diesen Verein.','Selten so gern ins Stadion gegangen wie in dieser Saison.','Die Kurve brennt. So muss das sein!'],
  mies:['Mir fehlt gerade die Lust aufs Stadion.','Früher war mehr Herz drin. Heute ist alles nur noch Geschäft.','Ich geh noch hin, aber die Stimmung ist im Keller.'],
  ruhig:['Samstag zählt nur eins: drei Punkte.','Wer fährt mit zum Auswärtsspiel? Im Bus sind noch Plätze frei.','Schöne Grüße an alle aus Block 12!',
    'Die Bratwurst im Stadion ist immer noch die beste der Liga.','Bin gespannt, was sich das Trainerteam diese Woche ausdenkt.'],
  sommer:['Endlich bald wieder Fußball. Die Sommerpause ist viel zu lang.','Wer kommt, wer geht? Ich halt das Transferfenster kaum aus.',
    'Neue Saison, neues Glück. Die Dauerkarte ist schon bestellt.']
};
