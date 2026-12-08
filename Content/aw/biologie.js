// Allgemeinwissen – Biologie
(() => {
const T = B440.h.tl;

B440.add({id:'bi1',t:'Zelle und Stoffwechsel',src:'Abiturstoff Biologie · Überblick',
merke:[
 'Zelltheorie (Schleiden, Schwann 1838/39; Virchow 1855: jede Zelle aus einer Zelle)',
 'Prokaryoten ohne Zellkern (Bakterien), Eukaryoten mit Zellkern',
 'Organellen: Zellkern (DNA), Mitochondrien (Zellatmung), Chloroplasten (Fotosynthese), Ribosomen (Proteine)',
 'Fotosynthese: 6 CO₂ + 6 H₂O + Licht → C₆H₁₂O₆ + 6 O₂; Zellatmung umgekehrt, liefert ATP',
 'Enzyme: Biokatalysatoren, Schlüssel-Schloss-Prinzip, abhängig von Temperatur und pH'
],
txt:`<p class="intro">Die Zelle ist die kleinste Einheit des Lebens. Alle Lebewesen bestehen aus Zellen, die Energie umsetzen, wachsen und sich teilen. Pflanzen bauen mit Lichtenergie Zucker auf, fast alle Lebewesen bauen ihn in der Zellatmung wieder ab.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['1665 / 1838','Entdeckung der Zelle','Robert Hooke sah 1665 im Mikroskop kleine Kammern in Kork und nannte sie „cells“. Matthias Schleiden und Theodor Schwann erkannten 1838/39, dass Pflanzen und Tiere aus Zellen bestehen. Rudolf Virchow ergänzte 1855: Jede Zelle entsteht aus einer Zelle.'],
 ['Zelltypen','Prokaryoten und Eukaryoten','Prokaryoten wie Bakterien haben keinen Zellkern, ihre DNA liegt frei im Zellplasma. Eukaryoten (Pflanzen, Tiere, Pilze) haben einen Zellkern und viele Organellen. Pflanzenzellen besitzen zusätzlich Zellwand, Chloroplasten und eine große Vakuole.'],
 ['Organellen','Arbeitsteilung in der Zelle','Der Zellkern enthält die Erbinformation (DNA). Mitochondrien sind die „Kraftwerke“, in denen Zellatmung stattfindet. Ribosomen bauen Proteine, das endoplasmatische Retikulum und der Golgi-Apparat verarbeiten und verschicken sie. Die Zellmembran regelt, was hinein- und hinausgelangt.'],
 ['Membran','Stofftransport','Die Membran besteht aus einer Lipid-Doppelschicht mit Proteinen. Kleine Moleküle diffundieren vom Ort hoher zur niedrigen Konzentration; Wasser wandert bei der Osmose durch die Membran. Aktiver Transport gegen das Konzentrationsgefälle braucht Energie.'],
 ['Fotosynthese','Licht → Zucker','In den Chloroplasten nutzt der Farbstoff Chlorophyll Lichtenergie. Aus Kohlenstoffdioxid und Wasser entstehen Glucose und Sauerstoff: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. Fast alle Nahrungsketten und der Sauerstoff der Atmosphäre beruhen darauf.'],
 ['Zellatmung','Zucker → Energie','In den Mitochondrien wird Glucose mit Sauerstoff zu CO₂ und Wasser abgebaut. Die frei werdende Energie wird in ATP gespeichert, der „Energiewährung“ der Zelle. Ohne Sauerstoff können Hefen und Muskeln Gärung betreiben, die viel weniger Energie liefert (Milchsäure, Alkohol).'],
 ['Enzyme','Biokatalysatoren','Enzyme sind Proteine, die Reaktionen beschleunigen. Nur ein passendes Substrat bindet am aktiven Zentrum (Schlüssel-Schloss-Prinzip). Hohe Temperaturen und falscher pH-Wert zerstören die Struktur (Denaturierung) – deshalb ist hohes Fieber gefährlich.']
])}`,
qs:[
 {q:'Was ergänzte Virchow 1855 zur Zelltheorie?',o:['Zellen haben einen Kern','Jede Zelle entsteht aus einer Zelle','Pflanzen bestehen aus Zellen','Bakterien sind Zellen'],a:1,e:'„Omnis cellula e cellula.“'},
 {q:'Was fehlt Prokaryoten?',o:['DNA','Zellkern','Ribosomen','Membran'],a:1,e:'Bakterien; DNA liegt frei im Plasma.'},
 {q:'Was besitzen nur Pflanzenzellen?',o:['Mitochondrien','Chloroplasten und Zellwand','Zellkern','Ribosomen'],a:1,e:'Plus große Vakuole.'},
 {q:'Wo findet die Zellatmung statt?',o:['Zellkern','Mitochondrien','Chloroplasten','Ribosomen'],a:1,e:'„Kraftwerke der Zelle“.'},
 {q:'Was ist Osmose?',o:['Aktiver Transport','Wasserbewegung durch eine Membran','Proteinsynthese','Zellteilung'],a:1,e:'Zur höheren Teilchenkonzentration hin.'},
 {q:'Welches Gas entsteht bei der Fotosynthese?',o:['CO₂','Sauerstoff','Stickstoff','Methan'],a:1,e:'6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.'},
 {q:'Was ist ATP?',o:['Ein Enzym','Die Energiewährung der Zelle','Erbinformation','Ein Zucker'],a:1,e:'Wird in der Zellatmung gebildet.'},
 {q:'Was passiert bei hohem Fieber mit Enzymen?',o:['Sie werden schneller','Sie können denaturieren','Sie vermehren sich','Nichts'],a:1,e:'Ihre Struktur wird zerstört.'},
 {s:1,q:'Erkläre dir selbst: Wie hängen Fotosynthese und Zellatmung zusammen?',e:'Fotosynthese baut mit Lichtenergie aus CO₂ und Wasser Glucose und O₂ auf; die Zellatmung baut Glucose mit O₂ zu CO₂ und Wasser ab und gewinnt Energie (ATP). Die Produkte des einen sind die Ausgangsstoffe des anderen – ein Kreislauf.'}
]});

B440.add({id:'bi2',t:'Genetik: Vererbung, DNA, Gentechnik',src:'Abiturstoff Biologie · Überblick',
merke:[
 'Mendel 1865: Uniformitäts-, Spaltungs- (3:1) und Unabhängigkeitsregel',
 'Mensch: 46 Chromosomen (23 Paare); Mitose → identische Zellen, Meiose → Keimzellen mit 23',
 'DNA-Doppelhelix (Watson, Crick, Franklin 1953); Basenpaare A–T, G–C',
 'Proteinbiosynthese: Transkription (DNA → mRNA) und Translation (mRNA → Protein)',
 'Mutationen; Gentechnik: CRISPR/Cas9 (2012), Humangenomprojekt 2003'
],
txt:`<p class="intro">Die Genetik erklärt, wie Merkmale vererbt werden. Die Information liegt in der DNA und wird über RNA in Proteine übersetzt, die Bau und Funktion des Körpers bestimmen.</p>
<h4>Ablauf</h4>
${T([
 ['1865','Mendels Regeln','Der Mönch Gregor Mendel kreuzte Erbsen und zählte die Merkmale der Nachkommen. Uniformitätsregel: Kreuzt man reinerbige Eltern, sind alle Nachkommen (F1) gleich. Spaltungsregel: In der F2 treten die Merkmale bei dominant-rezessivem Erbgang im Verhältnis 3:1 auf. Unabhängigkeitsregel: Verschiedene Merkmale werden unabhängig vererbt (wenn die Gene auf verschiedenen Chromosomen liegen).'],
 ['Begriffe','Gen, Allel, Genotyp','Ein Gen ist ein Abschnitt der DNA, der für ein Merkmal codiert; verschiedene Varianten heißen Allele. Dominante Allele setzen sich durch (A), rezessive nur, wenn sie doppelt vorliegen (aa). Der Genotyp ist die genetische Ausstattung, der Phänotyp das äußere Erscheinungsbild.'],
 ['Chromosomen','Mitose und Meiose','Der Mensch hat 46 Chromosomen in 23 Paaren, darunter die Geschlechtschromosomen XX oder XY. Bei der Mitose entstehen zwei genetisch identische Tochterzellen (Wachstum, Heilung). Bei der Meiose entstehen Keimzellen mit dem halben Satz (23); durch Neukombination ist jedes Kind einzigartig.'],
 ['1953','DNA-Struktur','James Watson und Francis Crick beschrieben die Doppelhelix, gestützt auf Röntgenbilder von Rosalind Franklin. Die DNA besteht aus Nukleotiden mit den Basen Adenin, Thymin, Guanin und Cytosin. A paart immer mit T, G mit C – so kann die DNA exakt kopiert werden (Replikation).'],
 ['Proteinbiosynthese','Vom Gen zum Protein','Bei der Transkription im Zellkern wird ein Gen in mRNA umgeschrieben (in RNA steht Uracil statt Thymin). Bei der Translation an den Ribosomen werden je drei Basen (Codon) in eine Aminosäure übersetzt. Der genetische Code ist bei fast allen Lebewesen gleich.'],
 ['Mutationen','Veränderungen der DNA','Mutationen entstehen spontan oder durch Strahlung und Chemikalien. Sie können schädlich, neutral oder selten nützlich sein. Eine Genommutation ist z. B. Trisomie 21 (Down-Syndrom), bei der das Chromosom 21 dreifach vorliegt.'],
 ['2003 / 2012','Genomprojekt und CRISPR','Das Humangenomprojekt entschlüsselte bis 2003 die rund 3 Milliarden Basenpaare des Menschen. 2012 beschrieben Emmanuelle Charpentier und Jennifer Doudna die Genschere CRISPR/Cas9, mit der man DNA gezielt verändern kann (Nobelpreis 2020). Chancen in Medizin und Landwirtschaft stehen ethische Fragen gegenüber, etwa bei Eingriffen in die Keimbahn.']
])}`,
qs:[
 {q:'Mit welchen Pflanzen experimentierte Mendel?',o:['Mais','Erbsen','Weizen','Rosen'],a:1,e:'1865 veröffentlicht.'},
 {q:'Phänotyp-Verhältnis in der F2 bei dominant-rezessivem Erbgang?',o:['1:1','1:2:1','3:1','9:3:3:1'],a:2,e:'Aa × Aa → drei mit dominantem Merkmal, eins rezessiv.'},
 {q:'Was ist ein Allel?',o:['Ein Chromosom','Eine Variante eines Gens','Ein Protein','Eine Zelle'],a:1,e:'Dominant (A) oder rezessiv (a).'},
 {t:'n',q:'Wie viele Chromosomen hat eine menschliche Körperzelle?',a:46,e:'Keimzellen: 23.'},
 {q:'Was entsteht bei der Meiose?',o:['Identische Körperzellen','Keimzellen mit halbem Chromosomensatz','Proteine','Mutationen'],a:1,e:'Grundlage sexueller Fortpflanzung.'},
 {q:'Welche Base paart mit Guanin?',o:['Adenin','Thymin','Cytosin','Uracil'],a:2,e:'A–T, G–C.'},
 {q:'Wessen Röntgenbilder halfen bei der Entdeckung der Doppelhelix?',o:['Marie Curie','Rosalind Franklin','Lise Meitner','Barbara McClintock'],a:1,e:'Watson und Crick, 1953.'},
 {q:'Was passiert bei der Translation?',o:['DNA → mRNA','mRNA → Protein','DNA wird kopiert','Zellteilung'],a:1,e:'An den Ribosomen; je drei Basen = eine Aminosäure.'},
 {q:'Wer entwickelte die Genschere CRISPR/Cas9?',o:['Watson und Crick','Charpentier und Doudna','Mendel','Darwin'],a:1,e:'2012; Nobelpreis 2020.'},
 {s:1,q:'Erkläre dir selbst: Warum können zwei braunäugige Eltern ein blauäugiges Kind haben?',e:'Beide können mischerbig (Aa) sein: Braun (A) ist dominant, sie tragen das rezessive Blau-Allel (a) unsichtbar. Erhält das Kind von beiden a (aa), zeigt es Blau – Wahrscheinlichkeit 1/4 (vereinfachtes Modell).'}
]});

B440.add({id:'bi3',t:'Evolution und Ökologie',src:'Abiturstoff Biologie · Überblick',
merke:[
 'Lamarck (1809): Vererbung erworbener Eigenschaften – widerlegt',
 'Darwin (1859): Variation, Überproduktion, natürliche Selektion → Anpassung',
 'Belege: Fossilien (Archaeopteryx), homologe Organe, DNA-Vergleiche',
 'Mensch: Homo sapiens seit ca. 300.000 Jahren, Ursprung Afrika',
 'Ökosystem: Produzenten → Konsumenten → Destruenten; Energie geht pro Stufe zu ca. 90 % verloren'
],
txt:`<p class="intro">Die Evolutionstheorie erklärt die Vielfalt des Lebens durch allmähliche Veränderung über viele Generationen. Die Ökologie untersucht, wie Lebewesen miteinander und mit ihrer Umwelt verbunden sind.</p>
<h4>Ablauf</h4>
${T([
 ['1809','Lamarck','Jean-Baptiste de Lamarck nahm an, dass Lebewesen sich durch Gebrauch verändern und diese erworbenen Eigenschaften vererben – die Giraffe strecke sich und gebe den längeren Hals weiter. Die Genetik zeigte später, dass erworbene Eigenschaften nicht in die Keimzellen gelangen. Lamarck war aber einer der Ersten, die Arten als veränderlich ansahen.'],
 ['1859','Darwin: Entstehung der Arten','Charles Darwin beobachtete auf seiner Reise mit der „Beagle“ u. a. die Finken der Galapagosinseln. Seine Theorie: Lebewesen einer Art unterscheiden sich (Variation), es entstehen mehr Nachkommen als überleben können (Überproduktion), die am besten angepassten überleben und vermehren sich häufiger (natürliche Selektion). So verändern sich Arten über lange Zeit.'],
 ['Belege','Wie man Evolution nachweist','Fossilien zeigen Übergangsformen wie den Urvogel Archaeopteryx mit Merkmalen von Reptilien und Vögeln. Homologe Organe wie die Vordergliedmaßen von Mensch, Wal und Fledermaus haben denselben Grundbauplan. DNA-Vergleiche zeigen den Grad der Verwandtschaft – Mensch und Schimpanse stimmen zu etwa 98–99 % überein.'],
 ['Artbildung','Isolation','Werden Populationen getrennt, z. B. durch Gebirge oder Inseln, entwickeln sie sich unabhängig weiter. Können sie sich irgendwann nicht mehr fruchtbar kreuzen, sind neue Arten entstanden. Die Darwinfinken sind ein Beispiel für Artbildung durch Anpassung an verschiedene Nahrung.'],
 ['ca. 300.000 J.','Evolution des Menschen','Mensch und Schimpanse haben gemeinsame Vorfahren, die vor etwa 6–7 Millionen Jahren lebten. Frühe Vormenschen wie „Lucy“ (Australopithecus, ca. 3,2 Mio. Jahre) gingen schon aufrecht. Der moderne Mensch Homo sapiens entstand vor etwa 300.000 Jahren in Afrika und verbreitete sich über die Welt; der Neandertaler starb vor rund 40.000 Jahren aus.'],
 ['Ökosystem','Nahrungsketten','Produzenten (Pflanzen) bauen mit Fotosynthese Biomasse auf, Konsumenten (Pflanzen- und Fleischfresser) fressen sie, Destruenten (Bakterien, Pilze) zersetzen tote Reste zu Mineralstoffen. Von einer Stufe zur nächsten gehen etwa 90 % der Energie verloren. Deshalb gibt es weniger Raubtiere als Beutetiere.'],
 ['Gegenwart','Biodiversität und Mensch','Lebensraumzerstörung, Klimawandel, Überdüngung und invasive Arten bedrohen die Artenvielfalt. Viele Fachleute sprechen von einem vom Menschen verursachten Massenaussterben. Schutzgebiete, Renaturierung und nachhaltige Landwirtschaft sollen gegensteuern.']
])}`,
qs:[
 {q:'Was nahm Lamarck an?',o:['Natürliche Selektion','Vererbung erworbener Eigenschaften','Mutationen','Unveränderliche Arten'],a:1,e:'Widerlegt durch die Genetik.'},
 {t:'n',q:'In welchem Jahr veröffentlichte Darwin „Die Entstehung der Arten“?',a:1859,e:'Nach der Reise mit der Beagle.'},
 {q:'Was gehört NICHT zu Darwins Theorie?',o:['Variation','Überproduktion','Natürliche Selektion','Vererbung durch Gebrauch'],a:3,e:'Das ist Lamarck.'},
 {q:'Warum ist Archaeopteryx ein Beleg für Evolution?',o:['Er lebt noch heute','Er ist eine Übergangsform mit Reptil- und Vogelmerkmalen','Er ist ein Säugetier','Er hat keine Federn'],a:1,e:'Fossil aus Bayern.'},
 {q:'Was sind homologe Organe?',o:['Organe mit gleicher Funktion, anderem Bau','Organe mit gleichem Grundbauplan','Rückgebildete Organe','Neue Organe'],a:1,e:'z. B. Vordergliedmaßen von Mensch, Wal, Fledermaus.'},
 {q:'Wodurch entstehen neue Arten oft?',o:['Durch Isolation von Populationen','Durch Training','Durch Ernährung','Durch Zufall in einer Generation'],a:0,e:'Beispiel Darwinfinken.'},
 {q:'Wo entstand Homo sapiens?',o:['Europa','Asien','Afrika','Amerika'],a:2,e:'Vor etwa 300.000 Jahren.'},
 {q:'Welche Rolle haben Destruenten?',o:['Fotosynthese','Fressen Pflanzen','Zersetzen tote Reste','Jagen'],a:2,e:'Bakterien und Pilze.'},
 {t:'n',q:'Wie viel Prozent der Energie gehen etwa pro Stufe der Nahrungskette verloren?',a:90,u:'%',e:'Daher weniger Raubtiere als Beutetiere.'},
 {s:1,q:'Erkläre dir selbst: Wie erklärt Darwin den langen Hals der Giraffe?',e:'Giraffen unterschieden sich zufällig in der Halslänge. Tiere mit längerem Hals erreichten mehr Nahrung, überlebten öfter und hatten mehr Nachkommen; ihr Merkmal wurde häufiger. Über viele Generationen wurde der Hals länger.'}
]});

B440.add({id:'bi4',t:'Nerven, Hormone, Immunsystem',src:'Abiturstoff Biologie · Überblick',
merke:[
 'Nervenzelle: Dendriten, Zellkörper, Axon, Synapse; Ruhepotenzial ca. −70 mV',
 'Aktionspotenzial nach Alles-oder-nichts-Prinzip; Synapse überträgt chemisch (Transmitter)',
 'Hormone: Botenstoffe im Blut, z. B. Insulin senkt Blutzucker; Adrenalin bei Stress',
 'Immunsystem: unspezifisch (Fresszellen) und spezifisch (B-Zellen → Antikörper, T-Zellen)',
 'Impfung (Jenner 1796) → Gedächtniszellen; Antibiotika (Fleming 1928) nur gegen Bakterien'
],
txt:`<p class="intro">Nerven und Hormone steuern den Körper: Nerven schnell und gezielt, Hormone langsamer und im ganzen Körper. Das Immunsystem schützt vor Krankheitserregern und kann sich an sie erinnern.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Nervenzelle','Aufbau','Eine Nervenzelle (Neuron) empfängt Signale über verästelte Dendriten und leitet sie über das lange Axon weiter. Das Axon ist oft von einer Myelinscheide umhüllt, die die Leitung stark beschleunigt. Am Ende geben Synapsen das Signal an die nächste Zelle weiter.'],
 ['Ruhe- und Aktionspotenzial','Elektrische Signale','Im Ruhezustand ist das Innere der Zelle gegenüber außen negativ geladen (etwa −70 mV), aufrechterhalten durch die Natrium-Kalium-Pumpe. Wird ein Schwellenwert überschritten, strömen Natriumionen ein, es entsteht ein Aktionspotenzial. Es folgt dem Alles-oder-nichts-Prinzip: Die Reizstärke wird über die Häufigkeit der Impulse codiert.'],
 ['Synapse','Chemische Übertragung','Am Ende des Axons werden Transmitter wie Acetylcholin oder Dopamin in den synaptischen Spalt ausgeschüttet. Sie binden an Rezeptoren der nächsten Zelle und lösen dort ein Signal aus. Viele Drogen, Gifte und Medikamente wirken an Synapsen.'],
 ['Hormone','Botenstoffe im Blut','Hormone werden von Drüsen ins Blut abgegeben und wirken an Zellen mit passenden Rezeptoren. Insulin aus der Bauchspeicheldrüse senkt den Blutzucker, Glukagon erhöht ihn – ein Regelkreis. Bei Diabetes Typ 1 fehlt Insulin. Adrenalin aus der Nebenniere bereitet den Körper auf Kampf oder Flucht vor.'],
 ['Unspezifische Abwehr','Erste Verteidigungslinie','Haut, Schleimhäute und Magensäure halten viele Erreger ab. Fresszellen (Makrophagen) verschlingen Eindringlinge unabhängig von deren Art. Fieber und Entzündung unterstützen die Abwehr.'],
 ['Spezifische Abwehr','Antikörper und T-Zellen','B-Lymphozyten bilden Antikörper, die genau zu einem Antigen passen und Erreger markieren oder verklumpen. T-Killerzellen töten befallene Körperzellen, T-Helferzellen koordinieren die Abwehr. Gedächtniszellen bleiben zurück und ermöglichen bei erneutem Kontakt eine schnelle Reaktion (Immunität).'],
 ['1796','Impfung','Edward Jenner schützte einen Jungen mit harmlosen Kuhpocken vor den gefährlichen Pocken – die erste Impfung. Bei der aktiven Impfung bildet der Körper selbst Gedächtniszellen gegen abgeschwächte oder Teile von Erregern; bei der passiven Impfung bekommt man fertige Antikörper. Die Pocken gelten seit 1980 als ausgerottet.'],
 ['1928','Antibiotika','Alexander Fleming entdeckte zufällig, dass ein Schimmelpilz Bakterien abtötet: Penicillin. Antibiotika wirken nur gegen Bakterien, nicht gegen Viren. Werden sie zu oft eingesetzt, entstehen resistente Bakterien.']
])}`,
qs:[
 {q:'Über welchen Teil leitet ein Neuron Signale weiter?',o:['Dendriten','Axon','Zellkern','Synapse'],a:1,e:'Dendriten empfangen.'},
 {t:'n',q:'Wie hoch ist das Ruhepotenzial etwa (mV)?',a:-70,u:'mV',e:'Innen negativ.'},
 {q:'Was bedeutet das Alles-oder-nichts-Prinzip?',o:['Stärkere Reize erzeugen größere Aktionspotenziale','Ein Aktionspotenzial entsteht ganz oder gar nicht','Alle Nerven feuern gleichzeitig','Synapsen sind immer aktiv'],a:1,e:'Die Reizstärke wird über die Frequenz codiert.'},
 {q:'Wie wird das Signal an der Synapse übertragen?',o:['Elektrisch','Chemisch durch Transmitter','Durch Hormone im Blut','Mechanisch'],a:1,e:'z. B. Acetylcholin, Dopamin.'},
 {q:'Welches Hormon senkt den Blutzucker?',o:['Glukagon','Insulin','Adrenalin','Testosteron'],a:1,e:'Aus der Bauchspeicheldrüse.'},
 {q:'Wer bildet Antikörper?',o:['Fresszellen','B-Lymphozyten','T-Killerzellen','Rote Blutkörperchen'],a:1,e:'Antikörper passen genau zu einem Antigen.'},
 {q:'Was bewirkt eine aktive Impfung?',o:['Fertige Antikörper werden gegeben','Der Körper bildet Gedächtniszellen','Bakterien werden getötet','Fieber'],a:1,e:'Passive Impfung: fertige Antikörper.'},
 {q:'Wogegen wirken Antibiotika?',o:['Viren','Bakterien','Pilze und Viren','Alle Erreger'],a:1,e:'Fleming, Penicillin 1928.'},
 {s:1,q:'Erkläre dir selbst: Warum erkrankt man an Masern meist nur einmal?',e:'Nach der ersten Infektion bleiben Gedächtniszellen. Beim zweiten Kontakt bilden sie so schnell Antikörper, dass die Krankheit nicht ausbricht – Immunität. Impfung erzeugt das ohne Krankheit.'}
]});
})();
