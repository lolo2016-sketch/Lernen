// Allgemeinwissen – Informatik
(() => {
const T = B440.h.tl;

B440.add({id:'in1',t:'Daten, Algorithmen, Programmieren',src:'Abiturstoff Informatik · Überblick',
merke:[
 'Binärsystem: Basis 2; 1 Byte = 8 Bit = 256 Werte',
 'Algorithmus: endliche, eindeutige Schrittfolge; Bausteine Sequenz, Verzweigung, Schleife',
 'Laufzeit: binäre Suche O(log n), Bubblesort O(n²), Mergesort O(n log n)',
 'Datenstrukturen: Array, Liste, Stack (LIFO), Queue (FIFO), Baum, Graph',
 'Rekursion braucht eine Abbruchbedingung; OOP: Klasse, Objekt, Vererbung'
],
txt:`<p class="intro">Computer verarbeiten Daten nach Algorithmen. Wer versteht, wie Daten dargestellt werden und wie effizient ein Algorithmus ist, kann einschätzen, was Programme leisten können und wo ihre Grenzen liegen.</p>
<h4>Schritt für Schritt</h4>
${T([
 ['Binärsystem','Darstellung von Zahlen','Computer rechnen mit zwei Zuständen, 0 und 1 (Bit). Jede Stelle steht für eine Zweierpotenz: 1101₂ = 8 + 4 + 0 + 1 = 13. Ein Byte hat 8 Bit und kann 2⁸ = 256 verschiedene Werte darstellen. Das Hexadezimalsystem (Basis 16, Ziffern 0–9 und A–F) fasst je 4 Bit zusammen.'],
 ['Algorithmus','Bausteine','Ein Algorithmus ist eine endliche, eindeutige Folge von Schritten zur Lösung eines Problems. Er besteht aus Sequenz (nacheinander), Verzweigung (wenn – dann – sonst) und Schleife (wiederholen). Darstellen kann man ihn als Pseudocode, Struktogramm oder Programm.'],
 ['Suchen','Linear und binär','Die lineare Suche prüft ein Element nach dem anderen: bei n Elementen bis zu n Schritte, O(n). Die binäre Suche halbiert den Bereich bei jedem Vergleich, braucht aber sortierte Daten: O(log n). Bei einer Million Einträge sind das rund 20 statt einer Million Vergleiche.'],
 ['Sortieren','Effizienz','Bubblesort vertauscht benachbarte Elemente immer wieder und braucht O(n²) Schritte. Mergesort teilt die Liste, sortiert die Hälften und fügt sie zusammen (O(n log n)); Quicksort ist im Mittel ebenso schnell. Bei großen Datenmengen entscheidet die Laufzeitklasse über Sekunden oder Tage.'],
 ['Datenstrukturen','Daten organisieren','Ein Array speichert Elemente mit Index; Listen lassen sich leicht verlängern. Ein Stack arbeitet nach LIFO (Last In, First Out) wie ein Tellerstapel, eine Queue nach FIFO wie eine Warteschlange. Bäume ordnen Daten hierarchisch, Graphen beschreiben Netze (z. B. Straßen für Navigationssysteme).'],
 ['Rekursion','Funktion ruft sich selbst','Eine rekursive Funktion löst ein Problem, indem sie es auf eine kleinere Version desselben Problems zurückführt, z. B. n! = n · (n−1)!. Sie braucht eine Abbruchbedingung (0! = 1), sonst läuft sie endlos. Viele Sortier- und Baumalgorithmen sind rekursiv.'],
 ['OOP','Objektorientierung','Eine Klasse ist ein Bauplan mit Attributen (Daten) und Methoden (Fähigkeiten), Objekte sind konkrete Exemplare. Durch Vererbung übernimmt eine Unterklasse Eigenschaften der Oberklasse. Kapselung schützt Daten, indem man nur über Methoden auf sie zugreift.']
])}`,
qs:[
 {t:'n',q:'Welche Dezimalzahl ist 1101₂?',a:13,e:'8 + 4 + 0 + 1.'},
 {t:'n',q:'Wie viele Werte lassen sich mit einem Byte darstellen?',a:256,e:'2⁸.'},
 {q:'Welche drei Bausteine hat jeder Algorithmus?',o:['Variable, Klasse, Objekt','Sequenz, Verzweigung, Schleife','Input, Output, Speicher','Stack, Queue, Baum'],a:1,e:'Grundstrukturen der Programmierung.'},
 {q:'Was braucht die binäre Suche?',o:['Kurze Listen','Sortierte Daten','Zahlen','Nichts'],a:1,e:'Nur so kann man eine Hälfte ausschließen.'},
 {t:'n',q:'Wie viele Vergleiche braucht die binäre Suche bei 1 Mio. Einträgen etwa?',a:20,e:'2²⁰ ≈ 1 Mio.'},
 {q:'Welche Laufzeit hat Mergesort?',o:['O(n)','O(n log n)','O(n²)','O(log n)'],a:1,e:'Bubblesort: O(n²).'},
 {q:'Welche Struktur arbeitet nach LIFO?',o:['Queue','Stack','Baum','Graph'],a:1,e:'Wie ein Tellerstapel.'},
 {q:'Was braucht jede Rekursion?',o:['Eine Schleife','Eine Abbruchbedingung','Eine Klasse','Ein Array'],a:1,e:'Sonst läuft sie endlos.'},
 {q:'Was ist ein Objekt in der OOP?',o:['Ein Bauplan','Ein konkretes Exemplar einer Klasse','Eine Schleife','Ein Datentyp'],a:1,e:'Die Klasse ist der Bauplan.'},
 {s:1,q:'Erkläre dir selbst: Warum ist O(n log n) beim Sortieren großer Datenmengen so viel besser als O(n²)?',e:'Bei 1 Mio. Elementen: n² = 10¹² Schritte, n log n ≈ 2·10⁷. Der Unterschied wächst mit n – aus Tagen werden Sekunden.'}
]});

B440.add({id:'in2',t:'Netze, Sicherheit, Geschichte der Informatik',src:'Abiturstoff Informatik · Überblick',
merke:[
 'Pioniere: Lovelace (1843), Turing (1936), Zuse Z3 (1941)',
 'Internet: ARPANET 1969, TCP/IP, World Wide Web (Berners-Lee 1989/91)',
 'Schichten: IP-Adressen, TCP, HTTP(S); DNS übersetzt Namen in Adressen',
 'Verschlüsselung: symmetrisch (ein Schlüssel) und asymmetrisch (öffentlich/privat, RSA)',
 'Datenbanken mit SQL; Datenschutz (DSGVO 2018); KI mit maschinellem Lernen'
],
txt:`<p class="intro">Von den ersten Rechenmaschinen bis zum Internet und künstlicher Intelligenz hat die Informatik in weniger als 100 Jahren fast alle Lebensbereiche verändert. Mit der Vernetzung wurden Sicherheit und Datenschutz zentrale Fragen.</p>
<h4>Ablauf</h4>
${T([
 ['1843','Ada Lovelace','Die britische Mathematikerin beschrieb einen Algorithmus für Charles Babbages geplante „Analytical Engine“, eine mechanische Rechenmaschine. Sie gilt deshalb als erste Programmiererin. Sie erkannte, dass solche Maschinen nicht nur rechnen, sondern Symbole aller Art verarbeiten könnten.'],
 ['1936','Alan Turing','Turing beschrieb mit der Turingmaschine ein einfaches Modell, das jede berechenbare Aufgabe lösen kann – Grundlage der theoretischen Informatik. Er zeigte auch, dass es Probleme gibt, die kein Computer lösen kann (Halteproblem). Im Zweiten Weltkrieg half er, die deutsche Verschlüsselungsmaschine Enigma zu knacken.'],
 ['1941','Konrad Zuse: Z3','Der Berliner Ingenieur baute mit der Z3 den ersten funktionsfähigen, frei programmierbaren Digitalrechner der Welt. Er arbeitete mit Relais und im Binärsystem. Später folgten Röhren-, Transistor- und schließlich Mikrochip-Computer.'],
 ['1969','ARPANET und Internet','Das US-Verteidigungsministerium vernetzte Universitätsrechner im ARPANET. Daten werden in Pakete zerlegt, die unabhängig über verschiedene Wege laufen; TCP/IP (1983 eingeführt) regelt, wie sie adressiert und wieder zusammengesetzt werden. Jedes Gerät hat eine IP-Adresse, das DNS übersetzt Namen wie „htw-dresden.de“ in Adressen.'],
 ['1989/1991','World Wide Web','Tim Berners-Lee entwickelte am Forschungszentrum CERN in Genf das WWW mit HTML, URLs und dem Protokoll HTTP. Webseiten konnten so durch Links verbunden werden. HTTPS verschlüsselt die Verbindung zwischen Browser und Server.'],
 ['Verschlüsselung','Symmetrisch und asymmetrisch','Bei symmetrischer Verschlüsselung (z. B. AES) nutzen beide Seiten denselben geheimen Schlüssel – schnell, aber der Schlüssel muss sicher ausgetauscht werden. Asymmetrische Verfahren wie RSA (1977) haben einen öffentlichen Schlüssel zum Verschlüsseln und einen privaten zum Entschlüsseln. Digitale Signaturen beweisen, von wem eine Nachricht stammt.'],
 ['Datenbanken','SQL','Relationale Datenbanken speichern Daten in Tabellen; jeder Datensatz hat einen eindeutigen Primärschlüssel. Mit SQL fragt man Daten ab: SELECT name FROM kunden WHERE ort = \'Dresden\'. Über Fremdschlüssel werden Tabellen verknüpft.'],
 ['2018 / heute','Datenschutz und KI','Die Datenschutz-Grundverordnung (DSGVO) gilt seit 2018 in der EU und gibt Menschen Rechte auf Auskunft und Löschung ihrer Daten. Künstliche Intelligenz mit maschinellem Lernen erkennt Muster in großen Datenmengen, etwa in Bildern oder Sprache. Fragen nach Fairness, Transparenz und Verantwortung werden dadurch drängender.']
])}`,
qs:[
 {q:'Wer gilt als erste Programmiererin?',o:['Grace Hopper','Ada Lovelace','Marie Curie','Hedy Lamarr'],a:1,e:'1843, für Babbages Analytical Engine.'},
 {q:'Was zeigte Turing mit dem Halteproblem?',o:['Computer können alles lösen','Es gibt Probleme, die kein Computer lösen kann','Computer brauchen Strom','Enigma ist unknackbar'],a:1,e:'Grenze der Berechenbarkeit.'},
 {q:'Wer baute 1941 den Z3?',o:['Alan Turing','Konrad Zuse','John von Neumann','Charles Babbage'],a:1,e:'Erster funktionsfähiger frei programmierbarer Digitalrechner.'},
 {q:'Was macht das DNS?',o:['Verschlüsselt Daten','Übersetzt Namen in IP-Adressen','Zerlegt Daten in Pakete','Speichert Webseiten'],a:1,e:'„Telefonbuch des Internets“.'},
 {q:'Wo wurde das World Wide Web entwickelt?',o:['MIT','CERN in Genf','Silicon Valley','Berlin'],a:1,e:'Tim Berners-Lee, 1989/91.'},
 {q:'Wozu dient bei asymmetrischer Verschlüsselung der öffentliche Schlüssel?',o:['Zum Entschlüsseln','Zum Verschlüsseln von Nachrichten an den Besitzer','Er bleibt geheim','Zum Komprimieren'],a:1,e:'Entschlüsseln kann nur der private Schlüssel.'},
 {q:'Was ist ein Primärschlüssel?',o:['Ein Passwort','Ein eindeutiges Merkmal jedes Datensatzes','Ein SQL-Befehl','Eine Tabelle'],a:1,e:'Fremdschlüssel verknüpfen Tabellen.'},
 {t:'n',q:'Seit welchem Jahr gilt die DSGVO?',a:2018,e:'Rechte auf Auskunft und Löschung.'},
 {s:1,q:'Erkläre dir selbst: Warum werden Daten im Internet in Pakete zerlegt?',e:'Pakete können unabhängig über verschiedene Wege laufen; fällt eine Leitung aus, nehmen sie andere Routen. Leitungen werden von vielen gleichzeitig genutzt; fehlerhafte Pakete werden einzeln neu gesendet.'}
]});
})();
