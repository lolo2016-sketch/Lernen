// Allgemeinwissen – Wirtschaft & Recht, Erdkunde
(() => {
const T = B440.h.tl;

B440.add({id:'wi1',t:'Wirtschaft: Markt, Geld, Wirtschaftspolitik',src:'Abiturstoff Wirtschaft/Politik · Überblick',
merke:[
 'Adam Smith (1776): Arbeitsteilung, „unsichtbare Hand“ des Marktes',
 'Preisbildung durch Angebot und Nachfrage → Gleichgewichtspreis',
 'Keynes (1936): Staat steuert in Krisen gegen (antizyklisch); Angebotspolitik setzt auf Unternehmen',
 'Soziale Marktwirtschaft: Müller-Armack, Ludwig Erhard (1948)',
 'Magisches Viereck: Preisstabilität, Beschäftigung, außenwirtschaftliches Gleichgewicht, Wachstum',
 'EZB: Preisstabilität, Inflationsziel 2 %, Instrument Leitzins'
],
txt:`<p class="intro">Wirtschaft beschäftigt sich damit, wie knappe Güter hergestellt und verteilt werden. Ökonomen streiten seit über 200 Jahren, wie viel der Markt allein regeln kann und wann der Staat eingreifen sollte.</p>
<h4>Ablauf und Grundbegriffe</h4>
${T([
 ['1776','Adam Smith','Der schottische Ökonom beschrieb in „Der Wohlstand der Nationen“, wie Arbeitsteilung die Produktivität steigert (Beispiel Stecknadelfabrik). Wenn jeder seinen eigenen Vorteil verfolgt, lenke eine „unsichtbare Hand“ den Markt zum Wohl aller. Er gilt als Begründer der klassischen Volkswirtschaftslehre und des Wirtschaftsliberalismus.'],
 ['Markt','Angebot und Nachfrage','Steigt der Preis, fragen Käufer weniger nach und Anbieter bieten mehr an. Wo sich Angebots- und Nachfragekurve schneiden, liegt der Gleichgewichtspreis. Ist ein Gut knapp, steigt der Preis; das lockt Anbieter und dämpft die Nachfrage. Monopole und Kartelle stören diesen Mechanismus, deshalb gibt es Wettbewerbsrecht.'],
 ['1936','John Maynard Keynes','Nach der Weltwirtschaftskrise argumentierte Keynes, dass Märkte in Krisen dauerhaft Arbeitslosigkeit erzeugen können. Der Staat solle dann mit Krediten Nachfrage schaffen (antizyklische Fiskalpolitik) und in guten Zeiten sparen. Die Gegenposition, die Angebotspolitik, will Wachstum vor allem durch niedrige Steuern, weniger Bürokratie und flexible Märkte erreichen.'],
 ['1948','Soziale Marktwirtschaft','Alfred Müller-Armack prägte den Begriff, Wirtschaftsminister Ludwig Erhard setzte sie mit der Währungsreform und der Freigabe der Preise durch. Der Markt soll frei sein, aber der Staat sorgt für Wettbewerb und sozialen Ausgleich (Sozialversicherung, Tarifautonomie). Es folgte das „Wirtschaftswunder“ der 1950er.'],
 ['1967','Magisches Viereck','Das Stabilitätsgesetz nennt vier Ziele: stabiles Preisniveau, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht und stetiges, angemessenes Wachstum. „Magisch“ heißt es, weil sich die Ziele oft widersprechen und kaum alle gleichzeitig erreicht werden. Ergänzt um gerechte Einkommensverteilung und Umweltschutz spricht man vom magischen Sechseck.'],
 ['Kennzahl','Bruttoinlandsprodukt','Das BIP misst den Wert aller in einem Jahr im Inland hergestellten Waren und Dienstleistungen. Steigt es preisbereinigt, wächst die Wirtschaft; sinkt es zwei Quartale in Folge, spricht man von Rezession. Kritiker bemängeln, dass das BIP Umweltschäden, Hausarbeit und Verteilung nicht erfasst.'],
 ['Geld','Inflation und EZB','Inflation ist der Anstieg des allgemeinen Preisniveaus; das Geld verliert an Kaufkraft. Gemessen wird sie mit dem Verbraucherpreisindex (Warenkorb). Die Europäische Zentralbank in Frankfurt strebt mittelfristig 2 % an; erhöht sie den Leitzins, werden Kredite teurer, Nachfrage und Inflation sinken – aber auch das Wachstum.'],
 ['Globalisierung','Außenhandel','Nach David Ricardo (1817) lohnt sich Handel für alle Länder, wenn sich jedes auf das spezialisiert, was es vergleichsweise am besten kann (komparativer Vorteil). Deutschland ist stark exportorientiert (Autos, Maschinen, Chemie). Abhängigkeiten von einzelnen Lieferländern wurden in Pandemie und Energiekrise zum Problem.']
])}`,
qs:[
 {q:'Wofür steht Adam Smiths „unsichtbare Hand“?',o:['Staatliche Planung','Der Markt lenkt Eigennutz zum Wohl aller','Die Zentralbank','Steuern'],a:1,e:'„Der Wohlstand der Nationen“, 1776.'},
 {q:'Was passiert typischerweise bei steigendem Preis?',o:['Nachfrage steigt, Angebot sinkt','Nachfrage sinkt, Angebot steigt','Beides steigt','Beides sinkt'],a:1,e:'Bis zum Gleichgewichtspreis.'},
 {q:'Was empfahl Keynes in einer Krise?',o:['Sparen','Staat schafft Nachfrage mit Krediten','Steuern erhöhen','Nichts tun'],a:1,e:'Antizyklische Fiskalpolitik.'},
 {q:'Wer setzte 1948 die soziale Marktwirtschaft durch?',o:['Konrad Adenauer','Ludwig Erhard','Karl Schiller','Helmut Schmidt'],a:1,e:'Begriff von Müller-Armack.'},
 {q:'Was gehört NICHT zum magischen Viereck?',o:['Preisniveaustabilität','Hoher Beschäftigungsstand','Gerechte Einkommensverteilung','Stetiges Wachstum'],a:2,e:'Gehört zum erweiterten Sechseck.'},
 {q:'Wann spricht man von Rezession?',o:['Bei Inflation über 2 %','Wenn das BIP zwei Quartale in Folge sinkt','Bei hoher Arbeitslosigkeit','Bei Exportüberschuss'],a:1,e:'Gängige Definition.'},
 {t:'n',q:'Welche Inflationsrate strebt die EZB mittelfristig an (%)?',a:2,u:'%',e:'Instrument: Leitzins.'},
 {q:'Was passiert, wenn die EZB den Leitzins erhöht?',o:['Kredite billiger, Inflation steigt','Kredite teurer, Nachfrage und Inflation sinken','Steuern steigen','Euro wird abgeschafft'],a:1,e:'Kann auch das Wachstum bremsen.'},
 {q:'Was besagt Ricardos komparativer Vorteil?',o:['Jedes Land soll alles selbst herstellen','Spezialisierung auf das relativ Beste macht Handel für alle lohnend','Nur reiche Länder profitieren','Zölle sind nötig'],a:1,e:'1817.'},
 {s:1,q:'Erkläre dir selbst: Warum heißt das magische Viereck „magisch“?',e:'Die Ziele widersprechen sich teils: Mehr Beschäftigung und Wachstum können die Inflation erhöhen; Inflationsbekämpfung mit hohen Zinsen bremst Wachstum und Beschäftigung. Alle gleichzeitig zu erreichen, gelingt kaum – „wie durch Magie“.'}
]});

B440.add({id:'wi2',t:'Recht und Sozialstaat',src:'Abiturstoff Wirtschaft/Recht · Überblick',
merke:[
 'Öffentliches Recht (Staat ↔ Bürger), Privatrecht (BGB, Bürger ↔ Bürger), Strafrecht (StGB)',
 'Geschäftsfähigkeit: unter 7 geschäftsunfähig, 7–17 beschränkt (Taschengeldparagraf § 110 BGB), ab 18 voll',
 'Strafmündig ab 14; Jugendstrafrecht bis 17, für Heranwachsende (18–20) möglich',
 'Instanzen: Amtsgericht – Landgericht – Oberlandesgericht – Bundesgerichtshof; Bundesverfassungsgericht prüft Grundrechte',
 'Sozialversicherung: Kranken-, Renten-, Unfall-, Arbeitslosen-, Pflegeversicherung; Umlageverfahren'
],
txt:`<p class="intro">Im Rechtsstaat ist der Staat an Gesetze gebunden, und jeder kann vor unabhängigen Gerichten klagen. Der Sozialstaat sichert gegen große Lebensrisiken ab – beides steht im Grundgesetz (Art. 20).</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Rechtsgebiete','Drei große Bereiche','Das öffentliche Recht regelt das Verhältnis zwischen Staat und Bürger, z. B. Steuern, Bauen oder Schule. Das Privatrecht (vor allem das Bürgerliche Gesetzbuch von 1900) regelt Beziehungen zwischen gleichrangigen Personen, etwa Kauf, Miete oder Erbe. Das Strafrecht bestimmt, welches Verhalten strafbar ist und wie es bestraft wird.'],
 ['Geschäftsfähigkeit','Verträge schließen','Kinder unter 7 Jahren sind geschäftsunfähig. Von 7 bis 17 sind sie beschränkt geschäftsfähig: Verträge brauchen die Zustimmung der Eltern, außer sie bezahlen mit eigenem Taschengeld (§ 110 BGB). Ab 18 ist man voll geschäftsfähig und volljährig.'],
 ['Strafrecht','Alter und Grundsätze','Strafmündig ist man ab 14 Jahren; bis 17 gilt Jugendstrafrecht, das auf Erziehung zielt, für 18- bis 20-Jährige kann es angewandt werden. Grundsätze sind „keine Strafe ohne Gesetz“ und die Unschuldsvermutung bis zur Verurteilung. In Strafverfahren klagt die Staatsanwaltschaft an.'],
 ['Gerichte','Instanzenzug','In der ordentlichen Gerichtsbarkeit beginnen Verfahren meist am Amtsgericht oder Landgericht, über Berufung und Revision geht es bis zum Oberlandesgericht und zum Bundesgerichtshof in Karlsruhe. Daneben gibt es Fachgerichte, etwa Arbeits-, Verwaltungs- und Sozialgerichte. Mit einer Verfassungsbeschwerde kann jeder beim Bundesverfassungsgericht die Verletzung von Grundrechten rügen.'],
 ['1883–1995','Sozialversicherung','Die fünf Säulen entstanden nacheinander: Kranken- (1883), Unfall- (1884) und Rentenversicherung (1889) unter Bismarck, Arbeitslosen- (1927) und Pflegeversicherung (1995). Arbeitnehmer und Arbeitgeber zahlen Beiträge (bei der Unfallversicherung nur Arbeitgeber). Die Rente funktioniert im Umlageverfahren: Die heutigen Beitragszahler finanzieren die heutigen Renten („Generationenvertrag“).'],
 ['Grundsicherung','Letztes Netz','Wer kein ausreichendes Einkommen hat, erhält staatliche Grundsicherung; für Arbeitsfähige hieß sie seit 2005 Arbeitslosengeld II („Hartz IV“), seit 2023 Bürgergeld. Daneben gibt es Wohngeld, Kindergeld und BAföG. Wie hoch Leistungen sein sollen und welche Pflichten gelten, ist politisch umstritten.'],
 ['Arbeitsrecht','Tarifautonomie','Gewerkschaften und Arbeitgeberverbände handeln Löhne in Tarifverträgen ohne den Staat aus (Art. 9 GG). Der gesetzliche Mindestlohn gilt seit 2015 als Untergrenze. Betriebsräte vertreten die Beschäftigten im Unternehmen.']
])}`,
qs:[
 {q:'Welches Rechtsgebiet regelt einen Kaufvertrag?',o:['Öffentliches Recht','Privatrecht','Strafrecht','Völkerrecht'],a:1,e:'BGB, Bürger ↔ Bürger.'},
 {q:'Was erlaubt der Taschengeldparagraf?',o:['Minderjährige dürfen alles kaufen','Minderjährige können mit eigenem Taschengeld wirksam kaufen','Eltern müssen Taschengeld zahlen','Kinder unter 7 dürfen kaufen'],a:1,e:'§ 110 BGB.'},
 {t:'n',q:'Ab welchem Alter ist man strafmündig?',a:14,e:'Bis 17 Jugendstrafrecht.'},
 {q:'Welcher Grundsatz gilt im Strafrecht?',o:['Schuldvermutung','Keine Strafe ohne Gesetz','Strafe nach Ermessen','Rückwirkende Gesetze'],a:1,e:'Und Unschuldsvermutung.'},
 {q:'Wo kann man die Verletzung seiner Grundrechte rügen?',o:['Amtsgericht','Bundesgerichtshof','Bundesverfassungsgericht','Bundestag'],a:2,e:'Verfassungsbeschwerde.'},
 {q:'Welche Versicherung kam als letzte hinzu (1995)?',o:['Krankenversicherung','Arbeitslosenversicherung','Pflegeversicherung','Rentenversicherung'],a:2,e:'Fünfte Säule.'},
 {q:'Was bedeutet das Umlageverfahren der Rente?',o:['Jeder spart für sich','Heutige Beitragszahler finanzieren heutige Renten','Renten aus Aktien','Der Staat zahlt alles aus Steuern'],a:1,e:'„Generationenvertrag“.'},
 {t:'n',q:'Seit welchem Jahr heißt die Grundsicherung für Arbeitsfähige „Bürgergeld“?',a:2023,e:'Zuvor Arbeitslosengeld II („Hartz IV“) seit 2005.'},
 {q:'Wer handelt Tarifverträge aus?',o:['Der Bundestag','Gewerkschaften und Arbeitgeberverbände','Die Regierung','Die Gerichte'],a:1,e:'Tarifautonomie nach Art. 9 GG.'},
 {s:1,q:'Erkläre dir selbst: Warum gerät das Umlageverfahren durch den demografischen Wandel unter Druck?',e:'Immer weniger Beitragszahler müssen immer mehr und länger lebende Rentner finanzieren. Folgen: steigende Beiträge, sinkendes Rentenniveau, höheres Rentenalter oder mehr Steuerzuschüsse – politisch umstritten.'}
]});

B440.add({id:'er1',t:'Planet Erde: Aufbau, Plattentektonik, Superlative',src:'Abiturstoff Geographie · Überblick',
merke:[
 'Schalenbau: Kruste – Mantel – äußerer Kern (flüssig) – innerer Kern (fest)',
 'Wegener (1912): Kontinentalverschiebung; heute Plattentektonik',
 'Plattengrenzen: divergent (Rücken), konvergent (Subduktion, Gebirge), transform (San Andreas)',
 'Ring of Fire: Vulkane und Erdbeben rund um den Pazifik',
 'Superlative: Everest 8.849 m, Nil längster Fluss, Pazifik größter Ozean, Marianengraben ca. 11.000 m tief'
],
txt:`<p class="intro">Die Erde ist etwa 4,6 Milliarden Jahre alt. Ihre Oberfläche ist in Platten zerteilt, die sich langsam bewegen – das erklärt Gebirge, Vulkane, Erdbeben und die Lage der Kontinente.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Aufbau','Schalen der Erde','Außen liegt die dünne Erdkruste (unter Ozeanen ca. 5–10 km, unter Kontinenten bis 70 km). Darunter folgt der Erdmantel, dessen Gestein über Jahrmillionen langsam fließt. Der äußere Kern ist flüssig und erzeugt das Magnetfeld, der innere Kern aus Eisen und Nickel ist trotz über 5.000 °C wegen des hohen Drucks fest.'],
 ['1912','Wegener: Kontinentalverschiebung','Alfred Wegener bemerkte, dass die Küsten Südamerikas und Afrikas wie Puzzleteile zusammenpassen und auf beiden Seiten gleiche Fossilien vorkommen. Er schloss auf einen Urkontinent, Pangäa, der vor rund 200 Millionen Jahren zerbrach. Zu Lebzeiten fand er kaum Anerkennung, weil er die Ursache der Bewegung nicht erklären konnte.'],
 ['1960er','Plattentektonik','Untersuchungen des Meeresbodens bestätigten Wegener: Am Mittelatlantischen Rücken entsteht neuer Ozeanboden. Die Lithosphäre ist in etwa ein Dutzend großer Platten zerteilt, die sich einige Zentimeter pro Jahr bewegen. Angetrieben werden sie von Strömungen im Erdmantel und vom Absinken schwerer Platten.'],
 ['Divergent','Platten driften auseinander','Magma steigt auf und bildet neue Kruste, z. B. am Mittelatlantischen Rücken. Island liegt genau darauf und hat deshalb viele Vulkane. An Land entstehen Grabenbrüche wie der Ostafrikanische Graben.'],
 ['Konvergent','Platten stoßen zusammen','Taucht eine schwere ozeanische Platte unter eine andere ab (Subduktion), entstehen Tiefseegräben, Vulkane und starke Erdbeben, z. B. in den Anden oder Japan. Stoßen zwei Kontinente zusammen, falten sich Gebirge auf – der Himalaya entstand durch die Kollision Indiens mit Asien.'],
 ['Transform','Platten gleiten aneinander vorbei','An Transformstörungen verhaken sich die Platten, Spannung baut sich auf und entlädt sich in Erdbeben. Bekanntestes Beispiel ist die San-Andreas-Verwerfung in Kalifornien. Hier entstehen kaum Vulkane.'],
 ['Pazifik','Ring of Fire','Rund um den Pazifik liegen viele Subduktionszonen. Dort befinden sich die meisten aktiven Vulkane und es ereignen sich die meisten starken Erdbeben. Seebeben können Tsunamis auslösen, wie 2004 im Indischen Ozean und 2011 in Japan (Fukushima).'],
 ['Superlative','Rekorde der Erde','Höchster Berg ist der Mount Everest (8.849 m), tiefste Stelle der Marianengraben (ca. 11.000 m). Der Nil gilt als längster Fluss (ca. 6.650 km), der Amazonas als wasserreichster. Der Pazifik ist der größte Ozean, die Sahara die größte heiße Wüste; in Deutschland ist die Zugspitze (2.962 m) der höchste Berg.']
])}`,
qs:[
 {q:'Welche Schicht der Erde ist flüssig?',o:['Kruste','Innerer Kern','Äußerer Kern','Oberer Mantel komplett'],a:2,e:'Er erzeugt das Magnetfeld.'},
 {q:'Wie hieß Wegeners Urkontinent?',o:['Gondwana','Pangäa','Laurasia','Atlantis'],a:1,e:'Zerbrach vor rund 200 Mio. Jahren.'},
 {q:'Was entsteht an einer divergenten Grenze?',o:['Faltengebirge','Neuer Ozeanboden (Rücken)','Tiefseegraben','Transformstörung'],a:1,e:'Beispiel Island.'},
 {q:'Wie entstand der Himalaya?',o:['Durch Vulkanismus','Durch Kollision Indiens mit Asien','Durch Erosion','Durch Subduktion unter den Pazifik'],a:1,e:'Kontinent-Kontinent-Kollision.'},
 {q:'Welche Grenze ist die San-Andreas-Verwerfung?',o:['Divergent','Konvergent','Transform','Keine'],a:2,e:'Platten gleiten aneinander vorbei.'},
 {q:'Was ist der „Ring of Fire“?',o:['Vulkangürtel um den Pazifik','Ein Stern','Der Erdkern','Ein Wüstengürtel'],a:0,e:'Viele Subduktionszonen.'},
 {t:'n',q:'Wie hoch ist der Mount Everest (m)?',a:8849,u:'m',e:'Höchster Berg der Erde.'},
 {q:'Welcher Fluss ist der wasserreichste?',o:['Nil','Amazonas','Jangtse','Mississippi'],a:1,e:'Der Nil gilt als längster.'},
 {s:1,q:'Erkläre dir selbst: Warum gibt es in Japan viele Erdbeben und Vulkane, in Deutschland kaum?',e:'Japan liegt an Subduktionszonen am Rand des Pazifiks, wo Platten aufeinandertreffen. Deutschland liegt mitten auf der Eurasischen Platte, weit von aktiven Grenzen.'}
]});

B440.add({id:'er2',t:'Klima, Klimazonen, Klimawandel',src:'Abiturstoff Geographie · Überblick',
merke:[
 'Wetter = kurzfristig, Klima = Durchschnitt über mind. 30 Jahre',
 'Klimazonen: tropisch, subtropisch, gemäßigt, subpolar, polar; Deutschland kühlgemäßigt',
 'Passatzirkulation: Aufsteigen am Äquator (Regen), Absinken bei 30° (Wüsten)',
 'Golfstrom wärmt Nordwesteuropa',
 'Treibhauseffekt: natürlich (+33 °C) und menschlich verstärkt; Pariser Abkommen 2015: deutlich unter 2 °C, möglichst 1,5 °C'
],
txt:`<p class="intro">Das Klima bestimmt, wo welche Pflanzen wachsen und wie Menschen leben. Der Mensch verändert es seit der Industrialisierung durch Treibhausgase – mit Folgen für alle Klimazonen.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Begriffe','Wetter und Klima','Wetter ist der Zustand der Atmosphäre an einem Ort zu einem Zeitpunkt. Klima ist der Durchschnitt des Wetters über mindestens 30 Jahre. Klimadiagramme zeigen Temperatur und Niederschlag pro Monat; ist die Niederschlagskurve über der Temperaturkurve, ist der Monat humid (feucht), sonst arid (trocken).'],
 ['Klimazonen','Von den Tropen zu den Polen','Durch den Einfallswinkel der Sonne wird es zu den Polen hin kälter. Die Tropen sind ganzjährig warm (Regenwald, Savanne), die Subtropen haben heiße Sommer und Wüsten oder Mittelmeerklima. Die gemäßigte Zone mit Jahreszeiten umfasst Deutschland; es folgen subpolare (Tundra, Taiga) und polare Zone.'],
 ['Zirkulation','Passate','Am Äquator steigt erhitzte Luft auf, kühlt ab und regnet ab (Zenitalregen, tropischer Regenwald). In etwa 30° Breite sinkt die Luft ab, erwärmt sich und wird trockener – dort liegen die großen Wüsten wie die Sahara. Die bodennahen Winde, die zum Äquator zurückströmen, heißen Passate.'],
 ['Meeresströmungen','Golfstrom','Der Golfstrom transportiert warmes Wasser aus dem Golf von Mexiko in den Nordatlantik. Deshalb ist es in Nordwesteuropa milder als auf gleicher Breite in Kanada. Forscher befürchten, dass der Klimawandel die Strömung abschwächt.'],
 ['Treibhauseffekt','Natürlich und menschlich','Gase wie Wasserdampf, CO₂ und Methan lassen Sonnenlicht durch, halten aber die Wärmestrahlung der Erde zurück. Ohne diesen natürlichen Effekt läge die Durchschnittstemperatur bei etwa −18 °C statt +15 °C. Durch Kohle, Öl, Gas, Abholzung und Landwirtschaft ist die CO₂-Konzentration seit der Industrialisierung um rund 50 % gestiegen.'],
 ['Folgen','Klimawandel','Die globale Temperatur liegt heute rund 1,3 °C über dem vorindustriellen Niveau. Folgen sind Hitzewellen, Dürren, Starkregen, schmelzende Gletscher und ein steigender Meeresspiegel. Besonders betroffen sind oft ärmere Länder, die wenig zu den Emissionen beigetragen haben.'],
 ['1992–2015','Klimapolitik','Auf der Konferenz von Rio 1992 wurde die Klimarahmenkonvention beschlossen, 1997 das Kyoto-Protokoll mit ersten Reduktionszielen. Im Pariser Abkommen 2015 einigten sich fast alle Staaten, die Erwärmung auf deutlich unter 2 °C, möglichst 1,5 °C zu begrenzen. Deutschland will bis 2045 klimaneutral sein.']
])}`,
qs:[
 {t:'n',q:'Über wie viele Jahre mittelt man mindestens für das Klima?',a:30,e:'Wetter ist kurzfristig.'},
 {q:'Wann ist ein Monat im Klimadiagramm humid?',o:['Temperatur über Niederschlag','Niederschlagskurve über Temperaturkurve','Bei über 20 °C','Im Sommer'],a:1,e:'Sonst arid.'},
 {q:'In welcher Klimazone liegt Deutschland?',o:['Subtropisch','Gemäßigt','Subpolar','Tropisch'],a:1,e:'Kühlgemäßigt.'},
 {q:'Warum liegen viele Wüsten um 30° Breite?',o:['Wegen Gebirgen','Absinkende, trockene Luft','Wegen kalter Strömungen','Wenig Sonne'],a:1,e:'Teil der Passatzirkulation.'},
 {q:'Was bewirkt der Golfstrom?',o:['Kältere Winter in Europa','Mildes Klima in Nordwesteuropa','Wüsten in Afrika','Monsun'],a:1,e:'Warmes Wasser aus dem Golf von Mexiko.'},
 {t:'n',q:'Wie warm wäre die Erde ohne natürlichen Treibhauseffekt (°C)?',a:-18,u:'°C',e:'Statt +15 °C.'},
 {q:'Um wie viel ist die CO₂-Konzentration seit der Industrialisierung etwa gestiegen?',o:['5 %','50 %','200 %','Gar nicht'],a:1,e:'Durch fossile Brennstoffe, Abholzung, Landwirtschaft.'},
 {q:'Welches Ziel hat das Pariser Abkommen?',o:['Unter 3 °C','Deutlich unter 2 °C, möglichst 1,5 °C','Klimaneutral bis 2030','Kein Ziel'],a:1,e:'2015 beschlossen.'},
 {t:'n',q:'Bis wann will Deutschland klimaneutral sein?',a:2045,e:'Gesetzlich festgelegtes Ziel.'},
 {s:1,q:'Erkläre dir selbst: Warum regnet es am Äquator fast täglich?',e:'Die Sonne steht hoch, die Luft erhitzt sich stark und steigt auf. Beim Aufsteigen kühlt sie ab, Wasserdampf kondensiert, es bilden sich Gewitterwolken – Zenitalregen am Nachmittag.'}
]});

B440.add({id:'er3',t:'Bevölkerung, Stadt, Globalisierung',src:'Abiturstoff Geographie · Überblick',
merke:[
 'Weltbevölkerung über 8 Milliarden (seit 2022); bevölkerungsreichste Länder Indien und China',
 'Demografischer Übergang: hohe → niedrige Geburten- und Sterberaten',
 'Bevölkerungspyramide: Pyramide (wachsend), Glocke (stabil), Urne (schrumpfend, z. B. Deutschland)',
 'Push- und Pull-Faktoren erklären Migration',
 'Verstädterung: über die Hälfte der Menschen lebt in Städten; Megastädte; Globalisierung durch Container und Internet'
],
txt:`<p class="intro">Wie viele Menschen wo leben, wie alt sie sind und warum sie wandern, prägt Wirtschaft, Politik und Umwelt. Die Globalisierung hat Länder eng verflochten.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Wachstum','Weltbevölkerung','Um 1800 lebten etwa 1 Milliarde Menschen auf der Erde, 1950 rund 2,5 Milliarden. 2022 wurde die Marke von 8 Milliarden überschritten. Seit 2023 ist Indien das bevölkerungsreichste Land vor China; das Wachstum verlangsamt sich, am stärksten wächst Afrika.'],
 ['Modell','Demografischer Übergang','In Phase 1 sind Geburten- und Sterberate hoch, die Bevölkerung wächst kaum. Durch Medizin und Hygiene sinkt zuerst die Sterberate, die Geburtenrate bleibt hoch – die Bevölkerung wächst stark. Später sinkt auch die Geburtenrate (Bildung, Verhütung, Altersvorsorge); am Ende sind beide niedrig, wie in Deutschland, wo die Bevölkerung ohne Zuwanderung schrumpfen würde.'],
 ['Diagramm','Bevölkerungspyramide','Eine echte Pyramide mit breiter Basis zeigt viele Kinder und Wachstum (z. B. Niger). Die Glockenform steht für eine stabile Bevölkerung. Die Urnenform mit schmaler Basis zeigt wenige Kinder und Alterung – typisch für Deutschland und Japan.'],
 ['Migration','Push und Pull','Push-Faktoren drängen Menschen weg (Krieg, Verfolgung, Armut, Klimafolgen), Pull-Faktoren ziehen sie an (Arbeit, Sicherheit, Familie). Man unterscheidet Binnenmigration und internationale Migration, Flucht und Arbeitsmigration. Deutschland ist seit den 1950ern ein Einwanderungsland.'],
 ['Stadt','Verstädterung','Seit etwa 2007 lebt mehr als die Hälfte der Menschheit in Städten. Megastädte mit über 10 Millionen Einwohnern wie Tokio, Delhi oder Lagos wachsen, oft mit informellen Siedlungen (Slums). In Industrieländern gibt es dagegen Suburbanisierung (Umzug ins Umland) und Gentrifizierung (Aufwertung und Verdrängung in Stadtvierteln).'],
 ['Globalisierung','Weltweite Verflechtung','Container (ab den 1950ern), billiger Transport und Internet machten weltweite Lieferketten möglich. Unternehmen verlagern Produktion dorthin, wo sie günstig ist. Vorteile sind Wohlstand und günstige Waren, Nachteile Abhängigkeiten, Umweltbelastung und Konkurrenz für Arbeitsplätze.'],
 ['Entwicklung','Messen von Entwicklung','Der Human Development Index (HDI) der UN verbindet Lebenserwartung, Bildung und Einkommen. Die Agenda 2030 der UN nennt 17 Ziele für nachhaltige Entwicklung (SDGs), z. B. kein Hunger, Bildung, Klimaschutz. Große Unterschiede bestehen weiterhin zwischen Globalem Norden und Süden.']
])}`,
qs:[
 {t:'n',q:'Seit welchem Jahr leben über 8 Milliarden Menschen auf der Erde?',a:2022,e:'1950: rund 2,5 Mrd.'},
 {q:'Welches Land hat seit 2023 die meisten Einwohner?',o:['China','Indien','USA','Indonesien'],a:1,e:'Vor China.'},
 {q:'Was sinkt im demografischen Übergang zuerst?',o:['Geburtenrate','Sterberate','Beide gleichzeitig','Keine'],a:1,e:'Durch Medizin und Hygiene → starkes Wachstum.'},
 {q:'Welche Form hat die Bevölkerungspyramide Deutschlands?',o:['Pyramide','Glocke','Urne','Rechteck'],a:2,e:'Wenige Kinder, Alterung.'},
 {q:'Was ist ein Pull-Faktor?',o:['Krieg','Arbeitsplätze im Zielland','Armut','Dürre'],a:1,e:'Push-Faktoren drängen weg.'},
 {q:'Ab wann gilt eine Stadt als Megastadt?',o:['1 Mio.','5 Mio.','10 Mio.','50 Mio.'],a:2,e:'z. B. Tokio, Delhi, Lagos.'},
 {q:'Was ist Gentrifizierung?',o:['Umzug ins Umland','Aufwertung eines Viertels mit Verdrängung','Slumbildung','Landflucht'],a:1,e:'Suburbanisierung = Umzug ins Umland.'},
 {q:'Was misst der HDI?',o:['Nur Einkommen','Lebenserwartung, Bildung, Einkommen','CO₂-Ausstoß','Bevölkerungszahl'],a:1,e:'Human Development Index der UN.'},
 {t:'n',q:'Wie viele Nachhaltigkeitsziele (SDGs) hat die Agenda 2030?',a:17,e:'z. B. kein Hunger, Bildung, Klimaschutz.'},
 {s:1,q:'Erkläre dir selbst: Warum sinkt die Geburtenrate, wenn ein Land wohlhabender wird?',e:'Kinder sind nicht mehr Altersvorsorge und Arbeitskräfte; Bildung und Berufstätigkeit von Frauen, Verhütung, geringere Kindersterblichkeit und hohe Kosten für Ausbildung führen zu weniger Kindern.'}
]});
})();
