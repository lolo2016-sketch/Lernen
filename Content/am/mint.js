// Allgemeinwissen – Mathematik, Naturwissenschaften, Informatik
B440.add({id:'awMat',t:'Mathematik: Analysis, Stochastik, Geometrie',src:'Abiturstoff Mathematik',
merke:[
 'Ableitung = Steigung der Tangente; Potenzregel (xⁿ)′ = n·xⁿ⁻¹',
 'Extremstelle: f′(x)=0 und f″(x)≠0 (f″<0 Maximum, f″>0 Minimum); Wendestelle: f″(x)=0 mit Vorzeichenwechsel',
 'Integral = orientierte Fläche; Hauptsatz: ∫ₐᵇ f(x)dx = F(b) − F(a)',
 'Binomialverteilung: P(X=k) = (n über k)·pᵏ·(1−p)ⁿ⁻ᵏ; Erwartungswert μ = n·p',
 'Vektoren: Skalarprodukt 0 ⇔ orthogonal; Gerade x = p + t·u'
],
txt:`<h4>Ableitungsregeln</h4>
<table>
<tr><th>Potenz</th><td>(xⁿ)′ = n·xⁿ⁻¹</td></tr>
<tr><th>e-Funktion</th><td>(eˣ)′ = eˣ; (ln x)′ = 1/x</td></tr>
<tr><th>Produkt</th><td>(u·v)′ = u′v + uv′</td></tr>
<tr><th>Kette</th><td>(f(g(x)))′ = f′(g(x))·g′(x)</td></tr>
<tr><th>sin/cos</th><td>(sin x)′ = cos x; (cos x)′ = −sin x</td></tr>
</table>
<div class="f">∫ₐᵇ f(x) dx = F(b) − F(a),  F′ = f</div>
<h4>Stochastik</h4>
<p>Laplace: P = günstige / mögliche Ergebnisse. Unabhängigkeit: P(A∩B) = P(A)·P(B). Bedingte Wahrscheinlichkeit P(A|B) = P(A∩B)/P(B). Binomial: n unabhängige Versuche mit Trefferwahrscheinlichkeit p; σ = √(n·p·(1−p)).</p>
<h4>Geometrie</h4>
<p>Pythagoras a² + b² = c². Kreis: A = π r², U = 2π r. Kugel: V = 4/3 π r³. Länge eines Vektors |v| = √(v₁²+v₂²+v₃²).</p>`,
qs:[
 {t:'n',q:'f(x) = 3x². Wie groß ist f′(2)?',a:12,u:'',e:'f′(x) = 6x → f′(2) = 12.'},
 {t:'n',q:'Berechne ∫₀² 3x² dx.',a:8,u:'',e:'F(x) = x³ → 2³ − 0³ = 8.'},
 {q:'Was gilt an einem lokalen Maximum (hinreichend)?',o:['f′=0 und f″>0','f′=0 und f″<0','f″=0','f′>0'],a:1,e:'Rechtskrümmung (f″<0) an einer Stelle mit waagrechter Tangente.'},
 {t:'n',q:'Ein Würfel wird 60-mal geworfen. Erwartungswert der Anzahl Sechsen?',a:10,u:'',e:'μ = n·p = 60 · 1/6 = 10.'},
 {q:'Wann sind zwei Vektoren orthogonal?',o:['Wenn ihr Kreuzprodukt 0 ist','Wenn ihr Skalarprodukt 0 ist','Wenn sie gleich lang sind','Wenn sie Vielfache sind'],a:1,e:'a·b = |a||b|cos φ; cos 90° = 0. Kreuzprodukt 0 bedeutet parallel.'},
 {q:'Ableitung von e^(2x)?',o:['e^(2x)','2e^(2x)','2x·e^(2x−1)','e^(2x)/2'],a:1,e:'Kettenregel: äußere Ableitung e^(2x) mal innere Ableitung 2.'},
 {t:'n',q:'Hypotenuse eines rechtwinkligen Dreiecks mit Katheten 6 und 8?',a:10,u:'',e:'√(36 + 64) = √100 = 10.'},
 {s:1,q:'Erkläre dir selbst: Was bedeutet das Integral anschaulich, und warum kann es negativ sein?',e:'Es misst die orientierte Fläche zwischen Graph und x-Achse: Flächen unterhalb der Achse zählen negativ. Für die tatsächliche Fläche getrennt nach Nullstellen integrieren und Beträge addieren.'}
]});

B440.add({id:'awPhy',t:'Physik',src:'Abiturstoff Physik',
merke:[
 'Newton: Trägheit; F = m·a; actio = reactio',
 'Energieerhaltung: E_pot = m·g·h, E_kin = ½·m·v²',
 'Ohmsches Gesetz U = R·I; Leistung P = U·I',
 'Lichtgeschwindigkeit c ≈ 300.000 km/s; E = m·c² (Einstein)',
 'Atom: Kern aus Protonen und Neutronen, Hülle aus Elektronen; Radioaktivität: α, β, γ'
],
txt:`<table>
<tr><th>Mechanik</th><td>v = s/t; a = Δv/Δt; Fallbeschleunigung g ≈ 9,81 m/s²; Gewichtskraft F = m·g</td></tr>
<tr><th>Energie</th><td>Kann umgewandelt, aber nicht erzeugt/vernichtet werden; Einheit Joule (1 J = 1 N·m), Leistung Watt (J/s)</td></tr>
<tr><th>Elektrik</th><td>Spannung U in Volt, Stromstärke I in Ampere, Widerstand R in Ohm; Reihenschaltung R = R₁+R₂</td></tr>
<tr><th>Wellen</th><td>c = λ·f; Licht ist elektromagnetische Welle und zugleich Teilchen (Photon, E = h·f) – Welle-Teilchen-Dualismus</td></tr>
<tr><th>Thermodynamik</th><td>Wärme fließt von selbst nur von warm nach kalt (2. Hauptsatz); absoluter Nullpunkt 0 K = −273,15 °C</td></tr>
<tr><th>Moderne Physik</th><td>Relativitätstheorie (Einstein 1905/1915), Quantenmechanik (Planck, Bohr, Heisenberg: Unschärferelation)</td></tr>
</table>`,
qs:[
 {t:'n',q:'Ein Auto (1.000 kg) beschleunigt mit 2 m/s². Welche Kraft wirkt (N)?',a:2000,u:'N',e:'F = m·a = 1.000 · 2 = 2.000 N.'},
 {t:'n',q:'Welche Stromstärke fließt bei 230 V durch 46 Ω (A)?',a:5,u:'A',e:'I = U/R = 230/46 = 5 A.'},
 {t:'n',q:'Kinetische Energie eines 2-kg-Körpers mit 3 m/s (J)?',a:9,u:'J',e:'½ · 2 · 3² = 9 J.'},
 {q:'Was besagt das dritte Newtonsche Gesetz?',o:['F = m·a','Ein Körper bleibt in Ruhe oder gleichförmiger Bewegung','Kraft = Gegenkraft (actio = reactio)','Energie bleibt erhalten'],a:2,e:'Übt A auf B eine Kraft aus, übt B eine gleich große, entgegengesetzte Kraft auf A aus – Prinzip jedes Raketenantriebs.'},
 {q:'Welche Strahlung wird schon durch ein Blatt Papier gestoppt?',o:['Alpha','Beta','Gamma','Röntgen'],a:0,e:'α-Teilchen (Heliumkerne) sind schwer und doppelt geladen, daher geringe Reichweite.'},
 {t:'n',q:'Wie viel °C entsprechen 0 Kelvin?',a:-273.15,u:'°C',e:'Absoluter Nullpunkt: tiefste mögliche Temperatur.'},
 {s:1,q:'Erkläre dir selbst: Warum fallen im Vakuum eine Feder und ein Hammer gleich schnell?',e:'Die Fallbeschleunigung hängt nicht von der Masse ab: größere Masse bedeutet größere Gewichtskraft, aber auch größere Trägheit (a = F/m = g). Nur der Luftwiderstand bremst die Feder auf der Erde – auf dem Mond 1971 demonstriert (Apollo 15).'}
]});

B440.add({id:'awChe',t:'Chemie',src:'Abiturstoff Chemie',
merke:[
 'Periodensystem: Ordnung nach Protonenzahl; Hauptgruppen = Valenzelektronen',
 'Bindungsarten: Ionenbindung (Metall + Nichtmetall), Elektronenpaarbindung (Nichtmetalle), Metallbindung',
 'pH-Wert: < 7 sauer, 7 neutral, > 7 basisch; Neutralisation: Säure + Base → Salz + Wasser',
 'Redoxreaktion: Oxidation = Elektronenabgabe, Reduktion = Elektronenaufnahme',
 'Organik: Alkane (Einfachbindung), Alkene (Doppelbindung), Alkohole (–OH), Carbonsäuren (–COOH)'
],
txt:`<table>
<tr><th>Atombau</th><td>Ordnungszahl = Protonen; Isotope: gleiche Protonen-, andere Neutronenzahl</td></tr>
<tr><th>Edelgase</th><td>Volle Außenschale (Edelgaskonfiguration), reaktionsträge; andere Atome streben sie an (Oktettregel)</td></tr>
<tr><th>Säuren/Basen</th><td>Brønsted: Säure gibt H⁺ ab, Base nimmt H⁺ auf; Salzsäure HCl, Natronlauge NaOH</td></tr>
<tr><th>Gleichgewicht</th><td>Le Chatelier: Ein System weicht einem Zwang aus (Druck, Temperatur, Konzentration)</td></tr>
<tr><th>Katalysator</th><td>Senkt die Aktivierungsenergie, wird nicht verbraucht (Enzyme = Biokatalysatoren)</td></tr>
</table>
<p>Wichtige Formeln: Wasser H₂O, Kohlendioxid CO₂, Kochsalz NaCl, Methan CH₄, Ethanol C₂H₅OH, Glucose C₆H₁₂O₆, Ammoniak NH₃ (Haber-Bosch-Verfahren).</p>`,
qs:[
 {q:'Welche Bindung liegt in Kochsalz (NaCl) vor?',o:['Ionenbindung','Elektronenpaarbindung','Metallbindung','Wasserstoffbrücke'],a:0,e:'Natrium gibt ein Elektron an Chlor ab; Na⁺ und Cl⁻ bilden ein Ionengitter.'},
 {q:'Was ist Oxidation?',o:['Elektronenaufnahme','Elektronenabgabe','Protonenabgabe','Aufnahme von Wasserstoff'],a:1,e:'Merkhilfe „OIL RIG“: Oxidation Is Loss, Reduction Is Gain.'},
 {t:'n',q:'Welchen pH-Wert hat reines Wasser bei 25 °C?',a:7,u:'',e:'Neutral: gleich viele H₃O⁺- und OH⁻-Ionen (je 10⁻⁷ mol/l).'},
 {q:'Welche funktionelle Gruppe haben Alkohole?',o:['–COOH','–OH','–NH₂','C=C'],a:1,e:'Hydroxygruppe; –COOH ist die Carboxygruppe der Carbonsäuren.'},
 {t:'n',q:'Ordnungszahl von Kohlenstoff?',a:6,u:'',e:'6 Protonen; vier Valenzelektronen → vier Bindungen, Grundlage der organischen Chemie.'},
 {q:'Was bewirkt ein Katalysator?',o:['Verschiebt das Gleichgewicht','Senkt die Aktivierungsenergie','Liefert Energie','Wird verbraucht'],a:1,e:'Die Reaktion läuft schneller ab; die Lage des Gleichgewichts ändert sich nicht.'},
 {s:1,q:'Erkläre dir selbst: Warum ist Wasser trotz kleiner Moleküle bei Raumtemperatur flüssig?',e:'Wasser ist ein Dipol (gewinkelt, O stark elektronegativ); zwischen den Molekülen bilden sich Wasserstoffbrücken, die viel Energie zum Trennen erfordern → hoher Siedepunkt.'}
]});

B440.add({id:'awBio',t:'Biologie',src:'Abiturstoff Biologie',
merke:[
 'Zelle: Zellkern (DNA), Mitochondrien (Zellatmung), Chloroplasten (Fotosynthese, nur Pflanzen), Zellmembran',
 'DNA: Doppelhelix aus Nukleotiden, Basenpaare A–T und G–C; Proteinbiosynthese: Transkription → Translation',
 'Fotosynthese: 6 CO₂ + 6 H₂O + Licht → C₆H₁₂O₆ + 6 O₂; Zellatmung ist die Umkehrung',
 'Mendel: Uniformitäts-, Spaltungs- (3:1) und Unabhängigkeitsregel',
 'Evolution (Darwin): Variation, Überproduktion, Selektion → Anpassung'
],
txt:`<table>
<tr><th>Mitose</th><td>Zellteilung mit identischen Tochterzellen (Wachstum)</td></tr>
<tr><th>Meiose</th><td>Reifeteilung → Keimzellen mit halbem Chromosomensatz (Mensch: 23 statt 46)</td></tr>
<tr><th>Enzyme</th><td>Proteine, Schlüssel-Schloss-Prinzip, substrat- und wirkungsspezifisch</td></tr>
<tr><th>Nervenzelle</th><td>Ruhepotenzial ≈ −70 mV; Aktionspotenzial; Synapse überträgt chemisch (Transmitter)</td></tr>
<tr><th>Immunsystem</th><td>Unspezifisch (Fresszellen) und spezifisch (B-Zellen → Antikörper, T-Zellen); Impfung erzeugt Gedächtniszellen</td></tr>
<tr><th>Ökologie</th><td>Nahrungskette Produzent → Konsument → Destruent; Energie geht pro Stufe zu ca. 90 % verloren</td></tr>
</table>`,
qs:[
 {q:'Wo findet die Zellatmung statt?',o:['Zellkern','Mitochondrien','Chloroplasten','Ribosomen'],a:1,e:'„Kraftwerke der Zelle“: Glucose wird zu CO₂ und H₂O abgebaut, Energie als ATP gespeichert.'},
 {q:'Welche Base paart in der DNA mit Guanin?',o:['Adenin','Thymin','Cytosin','Uracil'],a:2,e:'G–C (drei Wasserstoffbrücken), A–T (zwei). Uracil ersetzt Thymin in der RNA.'},
 {t:'n',q:'Wie viele Chromosomen hat eine menschliche Körperzelle?',a:46,u:'',e:'23 Paare; Keimzellen haben 23.'},
 {q:'Spaltungsverhältnis der F2-Generation bei dominant-rezessivem Erbgang (Phänotyp)?',o:['1:1','1:2:1','3:1','9:3:3:1'],a:2,e:'Kreuzung Aa × Aa → AA, Aa, Aa, aa: drei zeigen das dominante Merkmal.'},
 {q:'Was bewirkt eine Impfung?',o:['Sofortige passive Immunität durch fremde Antikörper','Bildung von Gedächtniszellen gegen ein Antigen','Abtöten aller Bakterien','Stärkung nur der unspezifischen Abwehr'],a:1,e:'Aktive Immunisierung: Das Immunsystem lernt das Antigen kennen und reagiert bei echtem Kontakt schneller.'},
 {q:'Welcher Prozess erzeugt Sauerstoff?',o:['Zellatmung','Gärung','Fotosynthese','Verdauung'],a:2,e:'In den Chloroplasten wird Wasser gespalten; O₂ entsteht als „Abfallprodukt“.'},
 {s:1,q:'Erkläre dir selbst: Wie erklärt Darwin die langen Hälse der Giraffen – und warum nicht wie Lamarck?',e:'Darwin: Giraffen variieren zufällig in der Halslänge; die mit längerem Hals erreichten mehr Nahrung, überlebten und vermehrten sich häufiger (Selektion). Lamarck nahm an, erworbene Eigenschaften (Strecken) würden vererbt – das widerlegt die Genetik.'}
]});

B440.add({id:'awInf',t:'Informatik',src:'Abiturstoff Informatik',
merke:[
 'Binärsystem: Basis 2; 1 Byte = 8 Bit → 256 Werte',
 'Algorithmus: endliche, eindeutige Schrittfolge; Komplexität O(n), O(n log n), O(n²)',
 'Binäre Suche halbiert den Suchbereich: O(log n), setzt sortierte Daten voraus',
 'Datenbanken: Tabellen, Primärschlüssel, SQL (SELECT … FROM … WHERE …)',
 'Netze: IP-Adressen, TCP, HTTP(S); Verschlüsselung symmetrisch vs. asymmetrisch (öffentlicher/privater Schlüssel)'
],
txt:`<table>
<tr><th>Zahlensysteme</th><td>1011₂ = 8+0+2+1 = 11₁₀; Hexadezimal Basis 16 (0–9, A–F)</td></tr>
<tr><th>Sortieren</th><td>Bubblesort O(n²); Mergesort/Quicksort im Mittel O(n log n)</td></tr>
<tr><th>Datenstrukturen</th><td>Array, Liste, Stack (LIFO), Queue (FIFO), Baum, Graph</td></tr>
<tr><th>Rekursion</th><td>Funktion ruft sich selbst auf; braucht Abbruchbedingung (z. B. Fakultät)</td></tr>
<tr><th>Automaten</th><td>Endlicher Automat: Zustände, Übergänge; Turingmaschine als Modell jedes Computers</td></tr>
</table>
<p>Pioniere: Ada Lovelace (erstes Programm), Alan Turing (Berechenbarkeit, Enigma), Konrad Zuse (Z3, 1941, erster funktionsfähiger programmgesteuerter Computer).</p>`,
qs:[
 {t:'n',q:'Welche Dezimalzahl ist 1101₂?',a:13,u:'',e:'8 + 4 + 0 + 1 = 13.'},
 {t:'n',q:'Wie viele verschiedene Werte lassen sich mit einem Byte darstellen?',a:256,u:'',e:'2⁸ = 256 (0–255).'},
 {q:'Welche Voraussetzung braucht die binäre Suche?',o:['Daten müssen sortiert sein','Daten müssen Zahlen sein','Liste muss kurz sein','Keine'],a:0,e:'Nur dann kann man nach dem Vergleich mit der Mitte eine Hälfte ausschließen.'},
 {q:'Welche Struktur arbeitet nach LIFO?',o:['Queue','Stack','Baum','Hashtabelle'],a:1,e:'Last In, First Out – wie ein Tellerstapel. Queue: FIFO.'},
 {q:'Wozu dient bei asymmetrischer Verschlüsselung der öffentliche Schlüssel?',o:['Zum Entschlüsseln','Zum Verschlüsseln von Nachrichten an den Besitzer','Er wird geheim gehalten','Zum Komprimieren'],a:1,e:'Jeder kann damit verschlüsseln, nur der Besitzer des privaten Schlüssels kann entschlüsseln (z. B. RSA).'},
 {q:'Wer baute 1941 den Z3?',o:['Alan Turing','Konrad Zuse','John von Neumann','Charles Babbage'],a:1,e:'Zuses Z3 in Berlin gilt als erster funktionsfähiger programmgesteuerter Digitalrechner.'},
 {s:1,q:'Erkläre dir selbst: Warum ist O(n log n) beim Sortieren großer Datenmengen so viel besser als O(n²)?',e:'Bei 1 Mio. Elementen: n² = 10¹² Schritte, n·log₂n ≈ 2·10⁷. Der Unterschied wächst mit n – aus Tagen werden Sekunden.'}
]});
