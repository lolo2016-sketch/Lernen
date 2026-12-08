// Allgemeinwissen – Mathematik
(() => {
const T = B440.h.tl;

B440.add({id:'ma1',t:'Analysis: Ableitung, Kurvendiskussion, Integral',src:'Abiturstoff Mathematik · Überblick',
merke:[
 'Ableitung f′(x) = Steigung der Tangente = momentane Änderungsrate',
 'Regeln: Potenz (xⁿ)′ = n·xⁿ⁻¹, Produkt, Kette; (eˣ)′ = eˣ, (ln x)′ = 1/x',
 'Extremstelle: f′(x) = 0 und f″(x) ≠ 0 (f″ < 0 Hochpunkt, f″ > 0 Tiefpunkt)',
 'Wendestelle: f″(x) = 0 mit Vorzeichenwechsel; dort ändert sich die Krümmung',
 'Integral: Hauptsatz ∫ₐᵇ f(x) dx = F(b) − F(a) mit F′ = f; Fläche unter der x-Achse zählt negativ'
],
txt:`<p class="intro">Analysis untersucht, wie sich Funktionen verändern. Die Ableitung beschreibt die Änderung in einem Punkt, das Integral sammelt Änderungen über ein Intervall auf. Beide hängen über den Hauptsatz zusammen.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Idee','Änderungsrate','Die mittlere Änderungsrate zwischen zwei Punkten ist der Differenzenquotient (f(b) − f(a)) / (b − a), die Steigung einer Sekante. Lässt man b gegen a gehen, erhält man die momentane Änderungsrate f′(a), die Steigung der Tangente. Anwendungen: Geschwindigkeit als Ableitung des Weges, Wachstumsgeschwindigkeit einer Population.'],
 ['Regeln','Ableitungsregeln','Potenzregel: (xⁿ)′ = n·xⁿ⁻¹, also (3x²)′ = 6x. Summen werden einzeln abgeleitet, konstante Faktoren bleiben stehen, Konstanten fallen weg. Produktregel: (u·v)′ = u′v + uv′. Kettenregel: (f(g(x)))′ = f′(g(x))·g′(x) – „äußere mal innere Ableitung“, z. B. (e^(2x))′ = 2e^(2x).'],
 ['Spezielle Funktionen','e, ln, sin, cos','Die e-Funktion ist ihre eigene Ableitung: (eˣ)′ = eˣ; sie beschreibt exponentielles Wachstum. (ln x)′ = 1/x. (sin x)′ = cos x und (cos x)′ = −sin x.'],
 ['Kurvendiskussion 1','Nullstellen, Symmetrie, Verhalten','Nullstellen findet man mit f(x) = 0, bei quadratischen Gleichungen mit der pq- oder Mitternachtsformel. Achsensymmetrie zur y-Achse liegt vor, wenn f(−x) = f(x) (nur gerade Exponenten), Punktsymmetrie zum Ursprung, wenn f(−x) = −f(x). Das Verhalten für x → ±∞ bestimmt der Term mit dem höchsten Exponenten.'],
 ['Kurvendiskussion 2','Extrem- und Wendepunkte','Notwendig für eine Extremstelle ist f′(x) = 0 (waagrechte Tangente). Hinreichend: f″(x) < 0 → Hochpunkt (Rechtskrümmung), f″(x) > 0 → Tiefpunkt (Linkskrümmung). Wendestellen haben f″(x) = 0 mit Vorzeichenwechsel; dort ist die Steigung lokal am größten oder kleinsten.'],
 ['Integral','Stammfunktion und Hauptsatz','F heißt Stammfunktion von f, wenn F′ = f; zu x² gehört z. B. x³/3. Der Hauptsatz sagt: ∫ₐᵇ f(x) dx = F(b) − F(a). Das Integral misst die orientierte Fläche: Teile unter der x-Achse zählen negativ, daher bei Flächen getrennt nach Nullstellen integrieren und Beträge addieren.'],
 ['Anwendung','Wachstum und Optimierung','Exponentielles Wachstum: f(t) = a·e^(kt); die Verdopplungszeit ist ln 2 / k. Bei Optimierungsaufgaben stellt man eine Zielfunktion auf (z. B. Fläche in Abhängigkeit von einer Seite), leitet ab und setzt f′ = 0. Mit dem Integral lassen sich Gesamtmengen aus Änderungsraten berechnen, z. B. Wassermenge aus Zuflussrate.']
])}`,
qs:[
 {q:'Was gibt die Ableitung f′(a) an?',o:['Den Funktionswert','Die Steigung der Tangente in a','Die Fläche unter dem Graphen','Die Nullstelle'],a:1,e:'Momentane Änderungsrate.'},
 {t:'n',q:'f(x) = 3x². Wie groß ist f′(2)?',a:12,e:'f′(x) = 6x → 12.'},
 {q:'Ableitung von e^(2x)?',o:['e^(2x)','2e^(2x)','2x·e^(2x−1)','e^(2x)/2'],a:1,e:'Kettenregel: äußere mal innere Ableitung.'},
 {q:'Wann ist ein Graph achsensymmetrisch zur y-Achse?',o:['f(−x) = −f(x)','f(−x) = f(x)','f′(x) = 0','f(0) = 0'],a:1,e:'Bei ganzrationalen Funktionen: nur gerade Exponenten.'},
 {q:'Hinreichend für einen Hochpunkt ist …',o:['f′ = 0 und f″ > 0','f′ = 0 und f″ < 0','f″ = 0','f′ > 0'],a:1,e:'Rechtskrümmung an einer Stelle mit waagrechter Tangente.'},
 {q:'Was gilt an einer Wendestelle?',o:['f′ = 0','f″ = 0 mit Vorzeichenwechsel','f = 0','f″ > 0'],a:1,e:'Die Krümmung wechselt.'},
 {q:'Welche Funktion ist eine Stammfunktion von x²?',o:['2x','x³','x³/3','3x²'],a:2,e:'(x³/3)′ = x².'},
 {t:'n',q:'Berechne ∫₀² 3x² dx.',a:8,e:'F(x) = x³ → 8 − 0.'},
 {t:'n',q:'Verdopplungszeit bei f(t) = a·e^(0,1t)? (gerundet auf 1 Nachkommastelle)',a:6.9,e:'ln 2 / 0,1 ≈ 6,93.'},
 {s:1,q:'Erkläre dir selbst: Warum kann ein Integral 0 ergeben, obwohl der Graph eine Fläche einschließt?',e:'Flächen unterhalb der x-Achse zählen negativ. Sind Teile oberhalb und unterhalb gleich groß, heben sie sich auf. Für die Gesamtfläche getrennt integrieren und Beträge addieren.'}
]});

B440.add({id:'ma2',t:'Stochastik: Wahrscheinlichkeit und Verteilungen',src:'Abiturstoff Mathematik · Überblick',
merke:[
 'Laplace: P = günstige / mögliche Ergebnisse (alle gleich wahrscheinlich)',
 'Baumdiagramm: Pfadregel (multiplizieren), Summenregel (addieren)',
 'Bedingte Wahrscheinlichkeit P(A|B) = P(A∩B) / P(B); Unabhängigkeit: P(A∩B) = P(A)·P(B)',
 'Binomialverteilung: n unabhängige Versuche, Trefferwahrscheinlichkeit p; μ = n·p, σ = √(n·p·(1−p))',
 'Hypothesentest: Nullhypothese, Signifikanzniveau, Fehler 1. und 2. Art'
],
txt:`<p class="intro">Stochastik beschreibt Zufall mathematisch: Wie wahrscheinlich ist ein Ereignis, was erwartet man im Mittel, und wann ist ein Ergebnis so ungewöhnlich, dass man eine Annahme verwerfen sollte?</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Grundbegriffe','Ergebnis, Ereignis, Laplace','Ein Zufallsexperiment hat mögliche Ergebnisse, ein Ereignis ist eine Menge davon (z. B. „gerade Zahl“ beim Würfeln = {2, 4, 6}). Sind alle Ergebnisse gleich wahrscheinlich, gilt die Laplace-Formel: P = günstige / mögliche, beim Würfel also P(gerade) = 3/6 = 1/2. Das Gegenereignis hat P(Ā) = 1 − P(A).'],
 ['Baumdiagramm','Pfad- und Summenregel','Mehrstufige Experimente stellt man im Baum dar. Wahrscheinlichkeiten entlang eines Pfades werden multipliziert (Pfadregel), die Pfade, die zum selben Ereignis gehören, addiert (Summenregel). Bei „Ziehen ohne Zurücklegen“ ändern sich die Wahrscheinlichkeiten in der zweiten Stufe.'],
 ['Vierfeldertafel','Bedingte Wahrscheinlichkeit','Die bedingte Wahrscheinlichkeit P(A|B) ist die Wahrscheinlichkeit von A, wenn man weiß, dass B eingetreten ist: P(A∩B)/P(B). Typisches Beispiel ist ein medizinischer Test: Auch bei positivem Test ist die Krankheit oft unwahrscheinlich, wenn sie selten ist. A und B sind unabhängig, wenn P(A∩B) = P(A)·P(B).'],
 ['Zufallsgröße','Erwartungswert','Eine Zufallsgröße X ordnet jedem Ergebnis eine Zahl zu, z. B. einen Gewinn. Der Erwartungswert ist der langfristige Mittelwert: E(X) = Σ xᵢ·P(X = xᵢ). Ein Spiel ist fair, wenn der erwartete Gewinn 0 ist.'],
 ['Binomialverteilung','Bernoulli-Kette','Wird ein Experiment mit genau zwei Ausgängen (Treffer/Niete) n-mal unabhängig wiederholt, ist die Trefferzahl binomialverteilt. P(X = k) = (n über k)·pᵏ·(1−p)ⁿ⁻ᵏ. Erwartungswert μ = n·p, Standardabweichung σ = √(n·p·(1−p)).'],
 ['Hypothesentest','Entscheiden unter Unsicherheit','Man stellt eine Nullhypothese H₀ auf (z. B. „die Münze ist fair“) und legt ein Signifikanzniveau fest, meist 5 %. Liegt das Ergebnis im unwahrscheinlichen Ablehnungsbereich, verwirft man H₀. Fehler 1. Art: H₀ wird verworfen, obwohl sie stimmt; Fehler 2. Art: H₀ wird beibehalten, obwohl sie falsch ist.'],
 ['Normalverteilung','Glockenkurve','Viele Messgrößen (Körpergröße, Messfehler) sind annähernd normalverteilt. Etwa 68 % der Werte liegen im Bereich μ ± σ, etwa 95 % in μ ± 2σ. Für großes n lässt sich die Binomialverteilung durch die Normalverteilung annähern.']
])}`,
qs:[
 {t:'n',q:'Wie groß ist die Wahrscheinlichkeit für eine gerade Zahl beim Würfeln (als Dezimalzahl)?',a:0.5,u:'',e:'3 günstige von 6 möglichen.'},
 {q:'Was macht man entlang eines Pfades im Baumdiagramm?',o:['Addieren','Multiplizieren','Subtrahieren','Dividieren'],a:1,e:'Pfadregel; verschiedene Pfade werden addiert.'},
 {t:'n',q:'Zwei Münzwürfe: Wahrscheinlichkeit für zweimal Kopf (Dezimalzahl)?',a:0.25,u:'',e:'0,5 · 0,5.'},
 {q:'Wann sind A und B unabhängig?',o:['P(A∩B) = P(A) + P(B)','P(A∩B) = P(A)·P(B)','P(A|B) = P(B)','P(A) = P(B)'],a:1,e:'Dann ist auch P(A|B) = P(A).'},
 {q:'Wann ist ein Glücksspiel fair?',o:['Wenn man oft gewinnt','Wenn der Erwartungswert des Gewinns 0 ist','Wenn alle Ergebnisse gleich wahrscheinlich sind','Wenn der Einsatz klein ist'],a:1,e:'Langfristig gewinnt und verliert niemand.'},
 {t:'n',q:'Ein Würfel wird 60-mal geworfen. Erwartete Anzahl Sechsen?',a:10,e:'μ = n·p = 60 · 1/6.'},
 {q:'Was ist ein Fehler 1. Art?',o:['H₀ wird beibehalten, obwohl falsch','H₀ wird verworfen, obwohl wahr','Rechenfehler','Zu kleine Stichprobe'],a:1,e:'Seine Wahrscheinlichkeit ist höchstens das Signifikanzniveau.'},
 {t:'n',q:'Wie viel Prozent der Werte liegen bei der Normalverteilung etwa in μ ± 2σ?',a:95,u:'%',e:'μ ± σ: etwa 68 %.'},
 {s:1,q:'Erkläre dir selbst: Warum ist eine seltene Krankheit trotz positivem Test oft unwahrscheinlich?',e:'Bei sehr wenigen Kranken erzeugen schon wenige Prozent Fehlalarme unter den vielen Gesunden mehr positive Tests als die echten Kranken. P(krank | positiv) ist deshalb klein – bedingte Wahrscheinlichkeit, Vierfeldertafel.'}
]});

B440.add({id:'ma3',t:'Geometrie und Vektoren',src:'Abiturstoff Mathematik · Überblick',
merke:[
 'Pythagoras: a² + b² = c² im rechtwinkligen Dreieck',
 'Kreis A = πr², U = 2πr; Kugel V = 4/3·πr³',
 'Vektor: Länge |v| = √(v₁² + v₂² + v₃²); Verbindungsvektor AB = B − A',
 'Skalarprodukt a·b = 0 ⇔ orthogonal; Kreuzprodukt liefert Normalenvektor',
 'Gerade x = p + t·u; Ebene in Koordinatenform ax + by + cz = d'
],
txt:`<p class="intro">Geometrie im Abitur heißt vor allem analytische Geometrie: Punkte, Geraden und Ebenen im Raum werden mit Vektoren beschrieben, Lagebeziehungen, Abstände und Winkel werden berechnet.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Grundlagen','Flächen und Körper','Im rechtwinkligen Dreieck gilt a² + b² = c² (c = Hypotenuse). Sinus = Gegenkathete/Hypotenuse, Kosinus = Ankathete/Hypotenuse, Tangens = Gegenkathete/Ankathete. Kreis: A = πr², U = 2πr; Kugel: V = 4/3 πr³; Zylinder: V = πr²·h.'],
 ['Vektoren','Pfeile im Raum','Ein Vektor hat Richtung und Länge und wird als Spalte (v₁, v₂, v₃) geschrieben. Den Verbindungsvektor von A nach B erhält man als B − A. Die Länge ist |v| = √(v₁² + v₂² + v₃²).'],
 ['Skalarprodukt','Winkel und Orthogonalität','a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a|·|b|·cos φ. Ist das Skalarprodukt 0, stehen die Vektoren senkrecht (orthogonal). So berechnet man auch Winkel zwischen Geraden.'],
 ['Kreuzprodukt','Normalenvektor','Das Kreuzprodukt a × b ergibt einen Vektor, der auf a und b senkrecht steht. Seine Länge ist die Fläche des Parallelogramms aus a und b. Man nutzt es, um aus zwei Richtungsvektoren einer Ebene den Normalenvektor zu bestimmen.'],
 ['Geraden','Parameterform','Eine Gerade wird beschrieben durch x = p + t·u mit Stützvektor p und Richtungsvektor u. Zwei Geraden im Raum können sich schneiden, parallel, identisch oder windschief sein (nicht parallel, kein Schnittpunkt). Man prüft zuerst, ob die Richtungsvektoren Vielfache sind.'],
 ['Ebenen','Parameter- und Koordinatenform','Parameterform: x = p + r·u + s·v. Koordinatenform: ax + by + cz = d, wobei (a, b, c) ein Normalenvektor ist. Den Schnittpunkt einer Gerade mit einer Ebene findet man, indem man die Geradengleichung in die Koordinatenform einsetzt.'],
 ['Abstände','Punkt–Ebene','Mit der Hesseschen Normalform (Normalenvektor auf Länge 1 bringen) setzt man den Punkt ein und erhält direkt seinen Abstand. Abstand Punkt–Gerade bestimmt man über das Lot (Skalarprodukt = 0).']
])}`,
qs:[
 {t:'n',q:'Hypotenuse eines rechtwinkligen Dreiecks mit Katheten 6 und 8?',a:10,e:'√(36 + 64).'},
 {q:'Wie berechnet man den Flächeninhalt eines Kreises?',o:['2πr','πr²','4/3 πr³','πd'],a:1,e:'U = 2πr ist der Umfang.'},
 {q:'Wie erhält man den Verbindungsvektor von A nach B?',o:['A − B','B − A','A + B','A · B'],a:1,e:'„Spitze minus Fuß“.'},
 {t:'n',q:'Länge des Vektors (2, 3, 6)?',a:7,e:'√(4 + 9 + 36) = √49.'},
 {q:'Wann sind zwei Vektoren orthogonal?',o:['Kreuzprodukt 0','Skalarprodukt 0','Gleiche Länge','Vielfache'],a:1,e:'cos 90° = 0. Kreuzprodukt 0 bedeutet parallel.'},
 {q:'Wozu dient das Kreuzprodukt?',o:['Länge eines Vektors','Senkrechter Vektor, z. B. Normalenvektor','Winkel berechnen','Gerade aufstellen'],a:1,e:'Länge = Parallelogrammfläche.'},
 {q:'Was bedeutet „windschief“?',o:['Parallel','Nicht parallel und ohne Schnittpunkt','Identisch','Senkrecht'],a:1,e:'Nur im Raum möglich.'},
 {q:'In 2x − y + 3z = 5 ist der Normalenvektor …',o:['(2, −1, 3)','(5, 0, 0)','(2, 1, 3)','(1, 1, 1)'],a:0,e:'Die Koeffizienten von x, y, z.'},
 {s:1,q:'Erkläre dir selbst: Wie prüfst du die Lage zweier Geraden im Raum?',e:'1. Richtungsvektoren Vielfache? → parallel oder identisch (Punktprobe). 2. Sonst gleichsetzen: Lösung → Schnittpunkt; keine Lösung → windschief.'}
]});
})();
