// Allgemeinwissen – Physik
(() => {
const T = B440.h.tl;

B440.add({id:'ph1',t:'Mechanik und Energie',src:'Abiturstoff Physik · Überblick',
merke:[
 'Newton 1: Trägheit · 2: F = m·a · 3: actio = reactio',
 'Gewichtskraft F = m·g mit g ≈ 9,81 m/s²',
 'Geschwindigkeit v = s/t; gleichmäßig beschleunigt s = ½·a·t²',
 'Energieerhaltung: E_pot = m·g·h, E_kin = ½·m·v²; Einheit Joule',
 'Leistung P = W/t in Watt; Impuls p = m·v bleibt erhalten'
],
txt:`<p class="intro">Die Mechanik beschreibt Bewegung und Kräfte. Isaac Newton fasste sie 1687 in drei Gesetzen zusammen, die bis heute für alltägliche Geschwindigkeiten gelten. Der Energieerhaltungssatz ist eines der wichtigsten Prinzipien der ganzen Physik.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['1638','Galilei: freier Fall','Galileo Galilei zeigte mit Experimenten an der schiefen Ebene, dass alle Körper ohne Luftwiderstand gleich schnell fallen. Die Fallbeschleunigung auf der Erde beträgt g ≈ 9,81 m/s². Für gleichmäßig beschleunigte Bewegung gilt s = ½·a·t² und v = a·t.'],
 ['1687','Newtons Gesetze','1. Trägheitsgesetz: Ein Körper bleibt in Ruhe oder gleichförmiger Bewegung, solange keine Kraft wirkt. 2. Aktionsprinzip: F = m·a – Kraft (Newton) = Masse × Beschleunigung. 3. Wechselwirkung: Übt A auf B eine Kraft aus, wirkt eine gleich große Gegenkraft auf A (Rückstoß einer Rakete).'],
 ['1687','Gravitation','Newton erkannte, dass dieselbe Kraft Äpfel fallen lässt und den Mond auf seiner Bahn hält. Die Anziehung zwischen zwei Massen wächst mit den Massen und nimmt mit dem Quadrat des Abstands ab. Die Gewichtskraft auf der Erde ist F = m·g; auf dem Mond ist g etwa ein Sechstel davon.'],
 ['Energie','Energieerhaltung','Energie kann nicht erzeugt oder vernichtet, nur umgewandelt werden. Lageenergie E_pot = m·g·h wird beim Fallen in Bewegungsenergie E_kin = ½·m·v² umgewandelt. Durch Reibung wird ein Teil zu Wärme. Einheit ist das Joule (1 J = 1 N·m).'],
 ['Arbeit und Leistung','W und P','Arbeit ist Kraft mal Weg in Kraftrichtung: W = F·s. Leistung ist Arbeit pro Zeit: P = W/t, Einheit Watt (1 W = 1 J/s). Ein Mensch leistet dauerhaft etwa 100 W.'],
 ['Impuls','Stöße','Der Impuls p = m·v bleibt in einem abgeschlossenen System erhalten. Bei einem unelastischen Stoß bleiben die Körper zusammen, beim elastischen prallen sie ohne Energieverlust ab. Darauf beruhen z. B. Airbags: Sie verlängern die Bremszeit und senken so die Kraft.'],
 ['Kreisbewegung','Zentripetalkraft','Damit sich ein Körper auf einer Kreisbahn bewegt, braucht er eine zum Mittelpunkt gerichtete Kraft F = m·v²/r. Fehlt sie, fliegt er tangential weiter. Bei Satelliten liefert die Gravitation diese Kraft.']
])}`,
qs:[
 {q:'Was zeigte Galilei zum freien Fall?',o:['Schwere Körper fallen schneller','Ohne Luftwiderstand fallen alle gleich schnell','Körper fallen mit konstanter Geschwindigkeit','Leichte Körper fallen schneller'],a:1,e:'Fallbeschleunigung g ≈ 9,81 m/s².'},
 {t:'n',q:'Auto (1.000 kg) beschleunigt mit 2 m/s². Kraft in N?',a:2000,u:'N',e:'F = m·a.'},
 {q:'Was besagt das dritte Newtonsche Gesetz?',o:['F = m·a','Trägheit','Kraft = Gegenkraft','Energieerhaltung'],a:2,e:'Grundlage des Raketenantriebs.'},
 {t:'n',q:'Gewichtskraft einer Masse von 10 kg auf der Erde (N, g = 9,81)?',a:98.1,u:'N',e:'F = m·g.'},
 {t:'n',q:'Kinetische Energie eines 2-kg-Körpers mit 3 m/s (J)?',a:9,u:'J',e:'½ · 2 · 9.'},
 {q:'Was passiert mit Energie bei Reibung?',o:['Sie verschwindet','Sie wird zu Wärme','Sie wird zu Masse','Sie verdoppelt sich'],a:1,e:'Energieerhaltung – nur Umwandlung.'},
 {q:'Einheit der Leistung?',o:['Joule','Newton','Watt','Pascal'],a:2,e:'1 W = 1 J/s.'},
 {q:'Warum schützt ein Airbag?',o:['Er erhöht die Masse','Er verlängert die Bremszeit und senkt die Kraft','Er erhöht den Impuls','Er kühlt'],a:1,e:'Gleiche Impulsänderung in längerer Zeit → kleinere Kraft.'},
 {s:1,q:'Erkläre dir selbst: Warum fällt ein Hammer nicht schneller als eine Feder (ohne Luft)?',e:'Größere Masse heißt größere Gewichtskraft, aber auch größere Trägheit. a = F/m = m·g/m = g – unabhängig von der Masse. Auf der Erde bremst die Luft nur die Feder stark.'}
]});

B440.add({id:'ph2',t:'Elektrizität, Magnetismus, Wellen',src:'Abiturstoff Physik · Überblick',
merke:[
 'Ohmsches Gesetz U = R·I; Leistung P = U·I',
 'Reihenschaltung: R = R₁ + R₂, gleicher Strom · Parallelschaltung: gleiche Spannung',
 'Induktion (Faraday 1831): bewegter Magnet erzeugt Spannung → Generator, Transformator',
 'Welle: c = λ·f; Licht ist eine elektromagnetische Welle, c ≈ 300.000 km/s',
 'Schall braucht ein Medium (ca. 343 m/s in Luft), Licht nicht'
],
txt:`<p class="intro">Elektrizität und Magnetismus hängen eng zusammen: Ströme erzeugen Magnetfelder, bewegte Magnete erzeugen Ströme. James Clerk Maxwell vereinte beides 1864 und sagte elektromagnetische Wellen voraus – Licht ist eine davon.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Grundgrößen','Spannung, Strom, Widerstand','Die Spannung U (Volt) ist der „Antrieb“ für Ladungen, die Stromstärke I (Ampere) gibt an, wie viel Ladung pro Sekunde fließt. Der Widerstand R (Ohm) hemmt den Strom. Ohmsches Gesetz: U = R·I.'],
 ['Schaltungen','Reihe und parallel','In der Reihenschaltung fließt überall der gleiche Strom, die Widerstände addieren sich. In der Parallelschaltung liegt an allen Zweigen die gleiche Spannung an, der Gesamtwiderstand sinkt. Haushaltsgeräte sind parallel geschaltet, damit jedes 230 V erhält.'],
 ['Leistung','Energie im Haushalt','Elektrische Leistung P = U·I. Die Energie in kWh ist Leistung mal Zeit: Ein 2.000-W-Wasserkocher braucht in einer halben Stunde 1 kWh. So wird der Strompreis berechnet.'],
 ['1820 / 1831','Elektromagnetismus und Induktion','Ørsted entdeckte 1820, dass ein Strom eine Kompassnadel ablenkt – Strom erzeugt ein Magnetfeld. Michael Faraday zeigte 1831, dass ein sich änderndes Magnetfeld eine Spannung induziert. Darauf beruhen Generator, Elektromotor und Transformator.'],
 ['Transformator','Hochspannung','Ein Transformator verändert Wechselspannungen: U₁/U₂ = N₁/N₂ (Windungszahlen). Strom wird mit Hochspannung übertragen, weil bei gleicher Leistung der Strom kleiner ist und so weniger Energie in den Leitungen verloren geht.'],
 ['Wellen','Grundgleichung','Eine Welle transportiert Energie ohne Materie. Es gilt c = λ·f (Ausbreitungsgeschwindigkeit = Wellenlänge × Frequenz). Schall ist eine Längswelle, die ein Medium braucht (ca. 343 m/s in Luft); Licht ist eine Querwelle und breitet sich auch im Vakuum aus.'],
 ['1864','Elektromagnetisches Spektrum','Maxwell beschrieb Licht als elektromagnetische Welle mit c ≈ 300.000 km/s. Das Spektrum reicht von Radiowellen über Mikrowellen, Infrarot, sichtbares Licht, UV und Röntgen- bis zur Gammastrahlung. Je kürzer die Wellenlänge, desto energiereicher die Strahlung.']
])}`,
qs:[
 {t:'n',q:'Welche Stromstärke fließt bei 230 V durch 46 Ω (A)?',a:5,u:'A',e:'I = U/R.'},
 {q:'Was addiert sich in der Reihenschaltung?',o:['Die Ströme','Die Widerstände','Nichts','Die Spannungen bleiben gleich'],a:1,e:'Strom ist überall gleich.'},
 {q:'Warum sind Haushaltsgeräte parallel geschaltet?',o:['Damit sie gleichen Strom haben','Damit jedes die volle Spannung erhält','Um Strom zu sparen','Wegen der Sicherung'],a:1,e:'Jedes Gerät liegt an 230 V.'},
 {t:'n',q:'Wie viel kWh braucht ein 2.000-W-Gerät in 30 Minuten?',a:1,u:'kWh',e:'2 kW · 0,5 h.'},
 {q:'Was entdeckte Faraday 1831?',o:['Das Ohmsche Gesetz','Die elektromagnetische Induktion','Die Radioaktivität','Die Lichtgeschwindigkeit'],a:1,e:'Grundlage von Generator und Transformator.'},
 {q:'Warum überträgt man Strom mit Hochspannung?',o:['Weil es billiger zu erzeugen ist','Weil der Strom kleiner ist und weniger Verluste entstehen','Weil Kabel dünner sein müssen','Aus Sicherheitsgründen'],a:1,e:'Bei gleicher Leistung P = U·I.'},
 {q:'Welche Welle braucht ein Medium?',o:['Licht','Radiowellen','Schall','Röntgenstrahlung'],a:2,e:'Im Vakuum gibt es keinen Schall.'},
 {q:'Welche Strahlung ist am energiereichsten?',o:['Infrarot','Sichtbares Licht','UV','Gamma'],a:3,e:'Kürzeste Wellenlänge.'},
 {s:1,q:'Erkläre dir selbst: Wie hängen Wellenlänge und Frequenz zusammen?',e:'c = λ·f; bei fester Geschwindigkeit bedeutet größere Frequenz kleinere Wellenlänge und umgekehrt.'}
]});

B440.add({id:'ph3',t:'Moderne Physik: Atome, Quanten, Relativität',src:'Abiturstoff Physik · Überblick',
merke:[
 'Planck 1900: Energie kommt in Quanten (E = h·f); Einstein 1905: Photoeffekt',
 'Welle-Teilchen-Dualismus; Heisenbergs Unschärferelation 1927',
 'Atommodelle: Rutherford 1911 (Kern), Bohr 1913 (Schalen), Quantenmechanik',
 'Radioaktivität: α (Heliumkerne), β (Elektronen), γ (Strahlung); Halbwertszeit',
 'Relativität: E = m·c², Zeitdilatation; 1938 Kernspaltung (Hahn, Meitner, Straßmann)'
],
txt:`<p class="intro">Um 1900 stieß die klassische Physik an Grenzen. Quantenphysik und Relativitätstheorie veränderten das Weltbild und machten Technik wie Laser, Halbleiter, GPS und Kernkraft möglich.</p>
<h4>Ablauf</h4>
${T([
 ['1896','Radioaktivität','Henri Becquerel entdeckte, dass Uransalze Strahlung aussenden; Marie und Pierre Curie fanden die Elemente Polonium und Radium. Marie Curie erhielt als erste Person zwei Nobelpreise (Physik und Chemie). α-Strahlung (Heliumkerne) stoppt schon Papier, β-Strahlung (Elektronen) dünnes Blech, γ-Strahlung erst dickes Blei.'],
 ['Halbwertszeit','Zerfallsgesetz','Die Halbwertszeit ist die Zeit, nach der die Hälfte der Kerne zerfallen ist. Bei Kohlenstoff-14 sind es etwa 5.730 Jahre – damit datiert man organische Funde (Radiokarbonmethode). Nach zwei Halbwertszeiten ist noch ein Viertel übrig.'],
 ['1900','Planck: Quanten','Max Planck nahm an, dass Strahlung Energie nur in Portionen (Quanten) abgibt: E = h·f mit dem Planckschen Wirkungsquantum h. Damit begann die Quantenphysik. Planck erhielt 1918 den Nobelpreis.'],
 ['1905','Einsteins Wunderjahr','Albert Einstein erklärte den Photoeffekt mit Lichtteilchen (Photonen), wofür er 1921 den Nobelpreis bekam. In der speziellen Relativitätstheorie ist die Lichtgeschwindigkeit für alle Beobachter gleich; bewegte Uhren gehen langsamer (Zeitdilatation). Daraus folgt E = m·c²: Masse ist eine Form von Energie.'],
 ['1911 / 1913','Atommodelle','Ernest Rutherford beschoss Goldfolie mit α-Teilchen und schloss, dass fast die ganze Masse in einem winzigen positiven Kern sitzt. Niels Bohr ließ Elektronen auf festen Bahnen (Schalen) kreisen; beim Sprung zwischen Bahnen wird Licht bestimmter Farbe ausgesandt. Heute beschreibt man Elektronen mit Aufenthaltswahrscheinlichkeiten (Orbitale).'],
 ['1915','Allgemeine Relativitätstheorie','Einstein beschrieb die Gravitation als Krümmung von Raum und Zeit durch Massen. Vorhersagen wie Lichtablenkung an der Sonne (1919 bestätigt), schwarze Löcher und Gravitationswellen (2015 gemessen) wurden bestätigt. GPS-Satelliten müssen relativistische Effekte ausgleichen.'],
 ['1927','Heisenberg: Unschärfe','Werner Heisenberg zeigte, dass man Ort und Impuls eines Teilchens nicht gleichzeitig beliebig genau kennen kann. Teilchen wie Elektronen zeigen auch Welleneigenschaften (Welle-Teilchen-Dualismus, Doppelspaltversuch). Die Quantenmechanik ist eine Theorie der Wahrscheinlichkeiten.'],
 ['1938','Kernspaltung','Otto Hahn und Fritz Straßmann spalteten in Berlin Urankerne mit Neutronen; Lise Meitner und Otto Frisch erklärten den Vorgang physikalisch. Bei der Spaltung wird enorme Energie frei, nach E = m·c² aus einem kleinen Massenverlust. Darauf beruhen Kernkraftwerke und Atombomben. In der Sonne findet dagegen Kernfusion statt: Wasserstoff verschmilzt zu Helium.']
])}`,
qs:[
 {q:'Welche Strahlung wird schon durch Papier gestoppt?',o:['Alpha','Beta','Gamma','Röntgen'],a:0,e:'α-Teilchen sind Heliumkerne.'},
 {q:'Wer erhielt als erste Person zwei Nobelpreise?',o:['Albert Einstein','Marie Curie','Max Planck','Lise Meitner'],a:1,e:'Physik 1903 und Chemie 1911.'},
 {t:'n',q:'Welcher Anteil ist nach zwei Halbwertszeiten noch übrig (Dezimalzahl)?',a:0.25,u:'',e:'½ · ½ = ¼.'},
 {q:'Was führte Planck 1900 ein?',o:['Die Relativitätstheorie','Energiequanten E = h·f','Das Atommodell','Die Kernspaltung'],a:1,e:'Beginn der Quantenphysik.'},
 {q:'Wofür erhielt Einstein den Nobelpreis?',o:['Relativitätstheorie','Erklärung des Photoeffekts','E = m·c²','Atombombe'],a:1,e:'1921, für die Lichtquanten-Erklärung.'},
 {q:'Was zeigte Rutherfords Goldfolienversuch?',o:['Elektronen kreisen auf Bahnen','Fast die ganze Masse sitzt in einem winzigen Kern','Atome sind unteilbar','Licht ist eine Welle'],a:1,e:'1911; Bohr ergänzte 1913 die Schalen.'},
 {q:'Was besagt die Unschärferelation?',o:['Licht ist unscharf','Ort und Impuls sind nicht gleichzeitig beliebig genau bestimmbar','Zeit vergeht überall gleich','Energie ist gequantelt'],a:1,e:'Heisenberg 1927.'},
 {q:'Wer erklärte die Kernspaltung physikalisch?',o:['Otto Hahn allein','Lise Meitner und Otto Frisch','Einstein','Bohr'],a:1,e:'Hahn und Straßmann führten das Experiment 1938 durch.'},
 {q:'Was passiert in der Sonne?',o:['Kernspaltung','Kernfusion von Wasserstoff zu Helium','Verbrennung von Kohle','Radioaktiver Zerfall von Uran'],a:1,e:'Dabei wird Masse in Energie umgewandelt.'},
 {s:1,q:'Erkläre dir selbst: Warum müssen GPS-Satelliten die Relativitätstheorie berücksichtigen?',e:'Ihre Uhren laufen wegen der Geschwindigkeit langsamer (spezielle R.) und wegen schwächerer Gravitation schneller (allgemeine R.). Ohne Korrektur würden sich Fehler von mehreren Kilometern pro Tag aufsummieren.'}
]});
})();
