// Allgemeinwissen – Chemie
(() => {
const T = B440.h.tl;

B440.add({id:'ch1',t:'Atombau, Periodensystem, Bindungen',src:'Abiturstoff Chemie · Überblick',
merke:[
 'Atom: Kern aus Protonen und Neutronen, Hülle aus Elektronen; Ordnungszahl = Protonenzahl',
 'Periodensystem (Mendelejew/Meyer 1869): Hauptgruppe = Valenzelektronen, Periode = Schalen',
 'Edelgaskonfiguration/Oktettregel erklärt Bindungen',
 'Ionenbindung (Metall + Nichtmetall), Elektronenpaarbindung (Nichtmetalle), Metallbindung',
 'Elektronegativität → polare Bindungen, Dipole, Wasserstoffbrücken'
],
txt:`<p class="intro">Chemische Eigenschaften hängen von der Elektronenhülle ab, vor allem von den äußeren Elektronen (Valenzelektronen). Das Periodensystem ordnet die Elemente so, dass sich ähnliche Eigenschaften wiederholen.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Atombau','Kern und Hülle','Protonen (positiv) und Neutronen (neutral) bilden den winzigen Kern, Elektronen (negativ) die Hülle. Die Ordnungszahl gibt die Zahl der Protonen an und bestimmt das Element. Isotope eines Elements haben gleich viele Protonen, aber verschieden viele Neutronen (z. B. C-12 und C-14).'],
 ['1869','Periodensystem','Dmitri Mendelejew und Lothar Meyer ordneten die Elemente nach Atommasse und Eigenschaften; Mendelejew sagte Lücken für unentdeckte Elemente voraus. Heute ist es nach der Ordnungszahl geordnet. Die Hauptgruppennummer entspricht der Zahl der Valenzelektronen, die Periode der Zahl der Schalen.'],
 ['Gruppen','Wichtige Familien','Alkalimetalle (1. Hauptgruppe, z. B. Natrium) sind sehr reaktiv und geben leicht ein Elektron ab. Halogene (7. Hauptgruppe, z. B. Chlor) nehmen leicht eines auf. Edelgase (8. Hauptgruppe) haben eine volle Außenschale und reagieren kaum.'],
 ['Oktettregel','Edelgaskonfiguration','Atome streben eine volle Außenschale mit acht Elektronen an. Dazu geben sie Elektronen ab, nehmen welche auf oder teilen sie. Daraus ergeben sich die Bindungsarten.'],
 ['Ionenbindung','Metall + Nichtmetall','Natrium gibt ein Elektron an Chlor ab; es entstehen Na⁺ und Cl⁻, die sich im Ionengitter anziehen (Kochsalz NaCl). Salze haben hohe Schmelzpunkte und leiten gelöst oder geschmolzen den Strom.'],
 ['Elektronenpaarbindung','Nichtmetalle','Nichtmetallatome teilen sich Elektronenpaare, z. B. im Wassermolekül H₂O oder in Methan CH₄. Zieht ein Atom die Elektronen stärker an (höhere Elektronegativität), wird die Bindung polar. Wasser ist gewinkelt gebaut und deshalb ein Dipol.'],
 ['Zwischenmolekular','Wasserstoffbrücken','Zwischen Dipolmolekülen wie Wasser bilden sich Wasserstoffbrücken. Sie erklären den hohen Siedepunkt von Wasser und warum Eis leichter ist als flüssiges Wasser. Unpolare Stoffe (Öl) mischen sich nicht mit polaren (Wasser): „Gleiches löst sich in Gleichem“.'],
 ['Metallbindung','Elektronengas','In Metallen geben die Atome ihre Valenzelektronen in ein gemeinsames „Elektronengas“ ab, das die positiven Atomrümpfe zusammenhält. Die frei beweglichen Elektronen erklären elektrische Leitfähigkeit und Verformbarkeit.']
])}`,
qs:[
 {q:'Was gibt die Ordnungszahl an?',o:['Neutronenzahl','Protonenzahl','Masse','Zahl der Schalen'],a:1,e:'Sie bestimmt das Element.'},
 {q:'Was unterscheidet Isotope?',o:['Protonenzahl','Neutronenzahl','Elektronenzahl im Kern','Name'],a:1,e:'z. B. C-12 und C-14.'},
 {q:'Wer stellte 1869 ein Periodensystem auf?',o:['Dalton','Mendelejew und Meyer','Curie','Bohr'],a:1,e:'Mendelejew sagte fehlende Elemente voraus.'},
 {t:'n',q:'Wie viele Valenzelektronen hat ein Element der 7. Hauptgruppe?',a:7,e:'Halogene, z. B. Chlor.'},
 {q:'Welche Gruppe reagiert kaum?',o:['Alkalimetalle','Halogene','Edelgase','Erdalkalimetalle'],a:2,e:'Volle Außenschale.'},
 {q:'Welche Bindung liegt in NaCl vor?',o:['Ionenbindung','Elektronenpaarbindung','Metallbindung','Wasserstoffbrücke'],a:0,e:'Na⁺ und Cl⁻ im Ionengitter.'},
 {q:'Warum ist Wasser ein Dipol?',o:['Es ist linear gebaut','Es ist gewinkelt und O ist stärker elektronegativ','Es enthält Ionen','Es ist ein Metall'],a:1,e:'Teilladungen sind ungleich verteilt.'},
 {q:'Warum leiten Metalle Strom?',o:['Wegen Ionen','Wegen frei beweglicher Elektronen','Wegen Wasserstoffbrücken','Wegen Neutronen'],a:1,e:'Elektronengasmodell.'},
 {q:'Warum mischen sich Öl und Wasser nicht?',o:['Öl ist schwerer','Unpolar und polar lösen sich nicht ineinander','Wasser ist ein Metall','Öl ist ein Salz'],a:1,e:'„Gleiches löst sich in Gleichem.“'},
 {s:1,q:'Erkläre dir selbst: Warum ist Wasser bei Raumtemperatur flüssig, obwohl es kleine Moleküle hat?',e:'Wassermoleküle sind Dipole und bilden untereinander Wasserstoffbrücken, die viel Energie zum Trennen erfordern → hoher Siedepunkt (100 °C).'}
]});

B440.add({id:'ch2',t:'Reaktionen: Säuren, Redox, Gleichgewicht',src:'Abiturstoff Chemie · Überblick',
merke:[
 'Massenerhaltung (Lavoisier); Reaktionsgleichung ausgleichen',
 'Säure gibt H⁺ ab, Base nimmt H⁺ auf (Brønsted); pH < 7 sauer, 7 neutral, > 7 basisch',
 'Neutralisation: Säure + Base → Salz + Wasser',
 'Redox: Oxidation = Elektronenabgabe, Reduktion = Elektronenaufnahme; Batterie, Rosten',
 'Gleichgewicht nach Le Chatelier; Katalysator senkt Aktivierungsenergie; Haber-Bosch'
],
txt:`<p class="intro">Bei chemischen Reaktionen werden Bindungen gelöst und neu geknüpft; dabei entstehen neue Stoffe, und Energie wird frei oder verbraucht. Die wichtigsten Reaktionstypen im Abitur sind Säure-Base-Reaktionen, Redoxreaktionen und Gleichgewichte.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['um 1785','Lavoisier: Massenerhaltung','Antoine Lavoisier zeigte durch genaues Wiegen, dass bei Reaktionen keine Masse verloren geht. Verbrennung ist eine Reaktion mit Sauerstoff. In Reaktionsgleichungen müssen deshalb auf beiden Seiten gleich viele Atome jeder Sorte stehen: 2 H₂ + O₂ → 2 H₂O.'],
 ['Energie','Exotherm und endotherm','Exotherme Reaktionen geben Energie ab (Verbrennung), endotherme nehmen sie auf (Fotosynthese). Fast jede Reaktion braucht zum Start eine Aktivierungsenergie, z. B. ein Streichholz. Ein Katalysator senkt diese Schwelle und wird selbst nicht verbraucht.'],
 ['Säuren und Basen','Brønsted-Definition','Säuren geben Protonen (H⁺) ab, Basen nehmen sie auf. In Wasser bilden Säuren Oxoniumionen (H₃O⁺), Laugen Hydroxidionen (OH⁻). Beispiele: Salzsäure HCl, Schwefelsäure H₂SO₄, Natronlauge NaOH.'],
 ['pH-Wert','Maß für sauer und basisch','Der pH-Wert reicht von 0 bis 14: unter 7 sauer, 7 neutral, über 7 basisch. Eine Stufe entspricht dem Faktor 10. Magensäure hat etwa pH 1–2, Seifenlauge etwa pH 10.'],
 ['Neutralisation','Säure + Base','Gibt man Säure und Lauge zusammen, reagieren H₃O⁺ und OH⁻ zu Wasser, und es entsteht ein Salz: HCl + NaOH → NaCl + H₂O. Mit einer Titration bestimmt man so die Konzentration einer unbekannten Lösung.'],
 ['Redox','Elektronenübertragung','Oxidation ist die Abgabe von Elektronen, Reduktion die Aufnahme; beides läuft immer gemeinsam ab. Beim Rosten gibt Eisen Elektronen an Sauerstoff ab. Batterien und Akkus nutzen Redoxreaktionen, um Strom zu liefern; bei der Elektrolyse erzwingt Strom eine Redoxreaktion.'],
 ['Gleichgewicht','Le Chatelier','Viele Reaktionen laufen in beide Richtungen, bis Hin- und Rückreaktion gleich schnell sind. Übt man einen Zwang aus (Druck, Temperatur, Konzentration), weicht das Gleichgewicht so aus, dass der Zwang verringert wird. Ein Katalysator beschleunigt nur das Einstellen, verschiebt aber nicht die Lage.'],
 ['1910','Haber-Bosch-Verfahren','Fritz Haber und Carl Bosch synthetisierten Ammoniak (NH₃) aus Stickstoff und Wasserstoff unter hohem Druck mit Katalysator. Daraus wird Kunstdünger hergestellt, der heute die Ernährung von Milliarden Menschen sichert. Haber entwickelte im Ersten Weltkrieg auch Giftgas – ein Beispiel für die Doppelseitigkeit von Forschung.']
])}`,
qs:[
 {q:'Was zeigte Lavoisier?',o:['Atome sind teilbar','Bei Reaktionen bleibt die Masse erhalten','Säuren geben Protonen ab','Elemente sind periodisch'],a:1,e:'Durch genaues Wiegen.'},
 {q:'Was ist eine exotherme Reaktion?',o:['Sie nimmt Energie auf','Sie gibt Energie ab','Sie braucht keinen Start','Sie verläuft rückwärts'],a:1,e:'Z. B. Verbrennung.'},
 {q:'Was macht ein Katalysator?',o:['Verschiebt das Gleichgewicht','Senkt die Aktivierungsenergie','Liefert Energie','Wird verbraucht'],a:1,e:'Er beschleunigt die Reaktion.'},
 {q:'Was ist eine Säure nach Brønsted?',o:['Protonenakzeptor','Protonendonator','Elektronendonator','Salz'],a:1,e:'Sie gibt H⁺ ab.'},
 {t:'n',q:'Welchen pH-Wert hat reines Wasser?',a:7,e:'Neutral.'},
 {q:'Was entsteht bei der Neutralisation?',o:['Säure und Gas','Salz und Wasser','Nur Wasser','Metall'],a:1,e:'HCl + NaOH → NaCl + H₂O.'},
 {q:'Was ist Oxidation?',o:['Elektronenaufnahme','Elektronenabgabe','Protonenabgabe','Wasseraufnahme'],a:1,e:'„OIL RIG“: Oxidation Is Loss.'},
 {q:'Was besagt das Prinzip von Le Chatelier?',o:['Das System verstärkt den Zwang','Das System weicht dem Zwang aus','Gleichgewichte sind starr','Katalysatoren verschieben das Gleichgewicht'],a:1,e:'Bei Druck, Temperatur oder Konzentrationsänderung.'},
 {q:'Wofür wird Ammoniak aus dem Haber-Bosch-Verfahren vor allem genutzt?',o:['Treibstoff','Kunstdünger','Medikamente','Kunststoff'],a:1,e:'Sichert die Ernährung von Milliarden Menschen.'},
 {s:1,q:'Erkläre dir selbst: Warum ist pH 3 deutlich saurer als pH 5?',e:'Die Skala ist logarithmisch: Jede Stufe ist Faktor 10. pH 3 hat 100-mal so viele H₃O⁺-Ionen wie pH 5.'}
]});

B440.add({id:'ch3',t:'Organische Chemie und Kunststoffe',src:'Abiturstoff Chemie · Überblick',
merke:[
 'Organische Chemie = Chemie der Kohlenstoffverbindungen; C bildet 4 Bindungen',
 'Alkane (Einfachbindung, -an), Alkene (Doppelbindung, -en), Alkine (Dreifach, -in)',
 'Funktionelle Gruppen: Hydroxy –OH (Alkohole), Carboxy –COOH (Carbonsäuren), Ester',
 'Wöhler 1828: Harnstoffsynthese – organische Stoffe aus anorganischen',
 'Kunststoffe: Polymere aus Monomeren; Thermoplaste, Duroplaste, Elastomere'
],
txt:`<p class="intro">Kohlenstoff kann lange Ketten und Ringe bilden. Daraus entstehen Millionen Verbindungen – von Erdöl über Zucker und Eiweiß bis zu Kunststoffen und Medikamenten.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['1828','Wöhlers Harnstoffsynthese','Man glaubte, organische Stoffe könnten nur Lebewesen herstellen („Lebenskraft“). Friedrich Wöhler stellte Harnstoff aus einem anorganischen Salz her und widerlegte das. Seitdem versteht man organische Chemie als Chemie der Kohlenstoffverbindungen.'],
 ['Kohlenstoff','Vier Bindungen','Ein C-Atom hat vier Valenzelektronen und bildet vier Bindungen. So entstehen Ketten, Verzweigungen und Ringe. Strukturformeln zeigen, wie die Atome verknüpft sind; Isomere haben dieselbe Summenformel, aber verschiedene Struktur.'],
 ['Kohlenwasserstoffe','Alkane, Alkene, Alkine','Alkane haben nur Einfachbindungen und enden auf -an: Methan CH₄, Ethan, Propan, Butan. Alkene enthalten eine Doppelbindung (-en, z. B. Ethen), Alkine eine Dreifachbindung (-in). Mit längerer Kette steigen Siedetemperatur und Zähigkeit – das nutzt man bei der Destillation von Erdöl.'],
 ['Alkohole','Hydroxygruppe –OH','Alkohole haben eine –OH-Gruppe und enden auf -ol, z. B. Ethanol C₂H₅OH (Trinkalkohol). Die OH-Gruppe macht sie polarer und wasserlöslicher. Durch Oxidation entstehen Aldehyde und daraus Carbonsäuren.'],
 ['Carbonsäuren und Ester','–COOH','Carbonsäuren tragen die Carboxygruppe, z. B. Essigsäure (Ethansäure). Reagiert eine Carbonsäure mit einem Alkohol, entsteht unter Wasserabspaltung ein Ester – viele Fruchtaromen sind Ester. Fette sind Ester aus Glycerin und Fettsäuren.'],
 ['Naturstoffe','Kohlenhydrate, Fette, Proteine','Kohlenhydrate wie Glucose (C₆H₁₂O₆) und Stärke liefern Energie. Proteine sind Ketten aus Aminosäuren, die über Peptidbindungen verknüpft sind. Fette speichern viel Energie.'],
 ['Kunststoffe','Polymere','Kunststoffe bestehen aus Makromolekülen (Polymeren), die durch Verknüpfung vieler kleiner Moleküle (Monomere) entstehen, z. B. Polyethylen aus Ethen. Thermoplaste werden beim Erwärmen weich und sind recycelbar, Duroplaste bleiben hart, Elastomere sind gummiartig. Probleme sind langsamer Abbau und Mikroplastik.']
])}`,
qs:[
 {q:'Was widerlegte Wöhler 1828?',o:['Die Massenerhaltung','Die Lehre von der „Lebenskraft“','Das Periodensystem','Die Oktettregel'],a:1,e:'Harnstoff aus anorganischem Salz.'},
 {t:'n',q:'Wie viele Bindungen bildet ein Kohlenstoffatom?',a:4,e:'Vier Valenzelektronen.'},
 {q:'Was haben Isomere gemeinsam?',o:['Die Struktur','Die Summenformel','Den Siedepunkt','Nichts'],a:1,e:'Unterschiedlich verknüpft.'},
 {q:'Welche Endung haben Alkene?',o:['-an','-en','-in','-ol'],a:1,e:'Eine Doppelbindung.'},
 {q:'Welche funktionelle Gruppe haben Alkohole?',o:['–COOH','–OH','–NH₂','C=C'],a:1,e:'Hydroxygruppe.'},
 {q:'Was entsteht aus Carbonsäure + Alkohol?',o:['Ein Salz','Ein Ester','Ein Alkan','Ein Protein'],a:1,e:'Unter Wasserabspaltung; viele Aromen sind Ester.'},
 {q:'Woraus bestehen Proteine?',o:['Glucose','Aminosäuren','Fettsäuren','Ethen'],a:1,e:'Über Peptidbindungen verknüpft.'},
 {q:'Welche Kunststoffe werden beim Erwärmen weich?',o:['Duroplaste','Thermoplaste','Elastomere','Alle'],a:1,e:'Deshalb gut recycelbar.'},
 {s:1,q:'Erkläre dir selbst: Warum steigt die Siedetemperatur mit der Kettenlänge der Alkane?',e:'Längere Moleküle haben mehr Kontaktfläche → stärkere Van-der-Waals-Kräfte zwischen den Molekülen → mehr Energie zum Trennen nötig.'}
]});
})();
