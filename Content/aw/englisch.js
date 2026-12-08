// Allgemeinwissen – Englisch
(() => {
const T = B440.h.tl;

B440.add({id:'en1',t:'English Grammar: tenses, if-clauses, passive',src:'Abiturstoff Englisch · Überblick',
merke:[
 'Simple past: abgeschlossen, Zeitpunkt genannt · Present perfect: Verbindung zur Gegenwart (since, for, ever, yet)',
 'Progressive: Verlauf (be + -ing) · Past perfect: Vorvergangenheit (had + past participle)',
 'If-clauses: I real (present → will), II unreal (past → would), III past unreal (past perfect → would have + p.p.)',
 'Passive: be + past participle; Täter mit „by“',
 'Reported speech: Backshift (is → was, will → would) und Zeit-/Ortsangaben ändern',
 'Relative pronouns: who (Personen), which (Dinge), that (beides, nur notwendig)'
],
txt:`<p class="intro">Englisch im Abitur verlangt sichere Grammatik beim Schreiben und Sprachmitteln. Die häufigsten Fehler betreffen Zeitformen, Bedingungssätze und indirekte Rede.</p>
<h4>Regeln</h4>
${T([
 ['Simple past','Abgeschlossene Vergangenheit','Man verwendet es für Handlungen, die zu einem bestimmten Zeitpunkt in der Vergangenheit abgeschlossen sind. Signalwörter sind yesterday, last year, in 2010, ago. Beispiel: „She moved to London in 2019.“'],
 ['Present perfect','Brücke zur Gegenwart','Es beschreibt Handlungen, deren Ergebnis oder Dauer bis jetzt reicht. Signalwörter: since (Zeitpunkt), for (Zeitraum), ever, never, already, yet, just. Beispiel: „She has lived in London since 2019.“ Im Deutschen steht hier oft das Präsens („Sie wohnt seit 2019 …“).'],
 ['Progressive','Verlaufsform','Mit be + -ing zeigt man, dass eine Handlung gerade im Verlauf ist oder war. „I was reading when you called.“ – die lange Handlung steht im past progressive, die kurze unterbrechende im simple past. Zustandsverben wie know, like, believe stehen meist nicht in der Verlaufsform.'],
 ['Past perfect','Vorvergangenheit','Es zeigt, dass etwas vor einem anderen Ereignis in der Vergangenheit geschah. „When I arrived, the train had left.“ Gebildet mit had + past participle.'],
 ['If-clause I','Reale Bedingung','If + simple present, Hauptsatz mit will. „If it rains, we will stay at home.“ Im if-Satz steht nie will.'],
 ['If-clause II','Unwahrscheinlich in der Gegenwart','If + simple past, Hauptsatz mit would + Infinitiv. „If I had time, I would help you.“ Bei be heißt es oft „If I were you …“.'],
 ['If-clause III','Unerfüllbar in der Vergangenheit','If + past perfect, Hauptsatz mit would have + past participle. „If you had asked, I would have helped.“ Es geht um etwas, das nicht mehr zu ändern ist.'],
 ['Passive','Leideform','Gebildet mit be in der passenden Zeit + past participle: „The bridge was built in 1900.“ Der Handelnde kann mit by genannt werden. Man nutzt das Passiv, wenn die Handlung wichtiger ist als der Täter.'],
 ['Reported speech','Indirekte Rede','Steht das Einleitungsverb in der Vergangenheit („She said …“), werden die Zeiten zurückverschoben: is → was, will → would, has done → had done. Auch Angaben ändern sich: today → that day, here → there. Fragen werden ohne do umgestellt: „She asked where I lived.“'],
 ['Relative clauses','Relativsätze','who für Personen, which für Dinge, that für beides, whose für Besitz. Notwendige Relativsätze (defining) stehen ohne Komma, ergänzende (non-defining) mit Komma – dort ist that nicht erlaubt.']
])}`,
qs:[
 {q:'„I ___ here since 2020.“',o:['live','lived','have lived','am living'],a:2,e:'since + Zeitpunkt, Dauer bis jetzt → present perfect.'},
 {q:'Welche Zeit gehört zu „yesterday“?',o:['Present perfect','Simple past','Past perfect','Future'],a:1,e:'Abgeschlossener Zeitpunkt in der Vergangenheit.'},
 {q:'„When I arrived, the train ___.“',o:['left','has left','had left','was leaving'],a:2,e:'Vorvergangenheit → past perfect.'},
 {q:'„If it ___, we will stay at home.“',o:['will rain','rains','rained','would rain'],a:1,e:'If-clause I: Im if-Satz kein will.'},
 {q:'„If I had time, I ___ you.“',o:['will help','would help','would have helped','help'],a:1,e:'If-clause II: past → would + Infinitiv.'},
 {q:'Welcher Typ? „If you had asked, I would have helped.“',o:['Type I','Type II','Type III','Mixed'],a:2,e:'Past perfect + would have + past participle.'},
 {q:'Passiv von „They built the bridge in 1900“?',o:['The bridge was built in 1900.','The bridge has built in 1900.','The bridge built in 1900.','The bridge is building in 1900.'],a:0,e:'be in der Zeit des Aktivsatzes + past participle.'},
 {q:'Indirekt: She said, „I will come.“ → She said that she …',o:['will come','would come','comes','had come'],a:1,e:'Backshift: will → would.'},
 {q:'Welches Relativpronomen ist in einem Satz mit Kommas (non-defining) nicht erlaubt?',o:['who','which','that','whose'],a:2,e:'that nur in notwendigen Relativsätzen ohne Komma.'},
 {s:1,q:'Erkläre dir selbst: Warum heißt „Ich wohne seit drei Jahren hier“ nicht „I live here since three years“?',e:'Die Dauer bis jetzt verlangt present perfect, und für einen Zeitraum steht for: „I have lived here for three years.“ since nur mit Zeitpunkt (since 2022).'}
]});

B440.add({id:'en2',t:'English-speaking world: history & literature',src:'Abiturstoff Englisch · Überblick',
merke:[
 'Shakespeare (1564–1616): Hamlet, Macbeth, Romeo and Juliet; Globe Theatre',
 'UK: konstitutionelle Monarchie, Magna Carta 1215, Empire → Commonwealth, Brexit 2020',
 'USA: Declaration of Independence 1776, Civil War 1861–65 (Ende der Sklaverei), Civil Rights Movement',
 'American Dream: Aufstieg durch Leistung – kritisch in „The Great Gatsby“ (1925)',
 'Dystopien: Huxley „Brave New World“ (1932), Orwell „1984“ (1949), Atwood „The Handmaid’s Tale“ (1985)'
],
txt:`<p class="intro">Landeskunde und Literatur gehören im Englischabitur zusammen: Texte über Großbritannien und die USA versteht man besser, wenn man die Geschichte und die großen Werke kennt.</p>
<h4>Ablauf</h4>
${T([
 ['1215','Magna Carta','Englische Adlige zwangen König Johann („John Lackland“), ihre Rechte schriftlich anzuerkennen. Niemand durfte ohne Gerichtsurteil verhaftet werden, auch der König stand nicht über dem Gesetz. Die Magna Carta gilt als frühe Grundlage von Rechtsstaat und Parlamentarismus.'],
 ['1564–1616','William Shakespeare','Der Dichter aus Stratford-upon-Avon schrieb rund 37 Dramen und 154 Sonette; viele Stücke wurden im Londoner Globe Theatre aufgeführt. Bekannt sind die Tragödien „Hamlet“ („To be or not to be“), „Macbeth“ und „Romeo and Juliet“. Er schrieb häufig im Blankvers, einem ungereimten fünfhebigen Jambus.'],
 ['1620 / 1776','Kolonien und Unabhängigkeit','1620 landeten die Pilgerväter mit der Mayflower in Nordamerika; sie suchten religiöse Freiheit. Aus den 13 Kolonien wurden durch die Declaration of Independence am 4. Juli 1776 die USA. Die Verfassung von 1787 mit „checks and balances“ gilt bis heute.'],
 ['1861–1865','American Civil War','Die Nordstaaten (Union) kämpften gegen die sklavenhaltenden Südstaaten (Confederacy). Präsident Abraham Lincoln verkündete 1863 die Emancipation Proclamation; nach dem Sieg des Nordens wurde die Sklaverei 1865 abgeschafft. Rassentrennung („Jim Crow“-Gesetze) blieb im Süden aber bestehen.'],
 ['19. Jh.','British Empire','Großbritannien beherrschte um 1900 ein Viertel der Weltbevölkerung, „the empire on which the sun never sets“. Nach dem Zweiten Weltkrieg wurden die Kolonien unabhängig, z. B. Indien 1947. Viele Staaten blieben im Commonwealth of Nations verbunden.'],
 ['1925','„The Great Gatsby“','F. Scott Fitzgeralds Roman spielt in den „Roaring Twenties“. Der reiche Jay Gatsby will mit Partys seine verlorene Liebe Daisy zurückgewinnen und scheitert. Der Roman zeigt, wie der American Dream – Aufstieg durch eigene Leistung – an Geld, Klasse und Oberflächlichkeit zerbricht.'],
 ['1932 / 1949','Dystopien von Huxley und Orwell','In Aldous Huxleys „Brave New World“ werden Menschen im Labor gezüchtet und mit Konsum und der Droge Soma ruhiggestellt. George Orwells „1984“ zeigt einen totalitären Überwachungsstaat („Big Brother is watching you“), der mit „Newspeak“ das Denken kontrolliert. Orwell schrieb auch die Fabel „Animal Farm“ (1945) über die Russische Revolution.'],
 ['1955–1968','Civil Rights Movement','Rosa Parks weigerte sich 1955, ihren Busplatz für einen Weißen zu räumen; es folgte ein Busboykott. Martin Luther King hielt 1963 seine Rede „I have a dream“ für gewaltlosen Widerstand. 1964/65 verboten der Civil Rights Act und der Voting Rights Act Diskriminierung; King wurde 1968 ermordet.'],
 ['2016–2020','Brexit','In einem Referendum stimmten 2016 knapp 52 % der Briten für den Austritt aus der EU. Nach langen Verhandlungen verließ das Vereinigte Königreich die EU am 31. Januar 2020. Streitpunkte waren u. a. Migration, Souveränität und die Grenze in Nordirland.']
])}`,
qs:[
 {q:'Was legte die Magna Carta 1215 fest?',o:['Die Abschaffung der Monarchie','Auch der König steht nicht über dem Gesetz','Die Unabhängigkeit der USA','Das Frauenwahlrecht'],a:1,e:'Frühe Grundlage von Rechtsstaat und Parlamentarismus.'},
 {q:'In welchem Versmaß schrieb Shakespeare häufig?',o:['Hexameter','Blankvers','Alexandriner','Freie Rhythmen'],a:1,e:'Ungereimter fünfhebiger Jambus.'},
 {q:'Warum kamen die Pilgerväter 1620 nach Amerika?',o:['Gold','Religiöse Freiheit','Krieg','Sklavenhandel'],a:1,e:'Mit der Mayflower.'},
 {q:'Was verkündete Lincoln 1863?',o:['Declaration of Independence','Emancipation Proclamation','Civil Rights Act','Bill of Rights'],a:1,e:'1865 wurde die Sklaverei abgeschafft.'},
 {q:'Was zeigt „The Great Gatsby“?',o:['Den Erfolg des American Dream','Das Scheitern des American Dream an Geld und Klasse','Den Bürgerkrieg','Eine Dystopie'],a:1,e:'Fitzgerald, 1925, Roaring Twenties.'},
 {q:'Womit werden die Menschen in „Brave New World“ ruhiggestellt?',o:['Mit Überwachung durch Big Brother','Mit Konsum und der Droge Soma','Mit Gewalt','Mit Religion'],a:1,e:'Huxley, 1932. Big Brother gehört zu Orwells „1984“.'},
 {q:'Wer hielt 1963 die Rede „I have a dream“?',o:['Malcolm X','Martin Luther King','John F. Kennedy','Barack Obama'],a:1,e:'Für gewaltlosen Widerstand gegen Rassentrennung.'},
 {t:'n',q:'Wie viel Prozent stimmten 2016 ungefähr für den Brexit?',a:52,u:'%',e:'Austritt am 31. Januar 2020.'},
 {q:'Was ist das Commonwealth of Nations?',o:['Die EU','Verbund vieler ehemaliger britischer Kolonien','Die NATO','Ein US-Bundesstaat'],a:1,e:'Nach der Dekolonisierung blieben viele Staaten so verbunden.'},
 {s:1,q:'Erkläre dir selbst: Warum sind Dystopien wie „1984“ heute noch Abiturstoff?',e:'Sie zeigen Gefahren wie Überwachung, Manipulation von Sprache und Wahrheit, Propaganda und Unterdrückung von Individualität – übertragbar auf digitale Überwachung, Desinformation und autoritäre Staaten.'}
]});
})();
