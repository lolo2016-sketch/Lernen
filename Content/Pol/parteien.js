// Politik – Parteien: Geschichte und Personal (Stand 7.12.2026)
(() => {
const T = B440.h.tl;

B440.add({id:'po5',t:'Parteien I: CDU, CSU und SPD',src:'Parteiseiten, bpb Parteienporträts, dpa – Stand 7.12.2026',
merke:[
 'CDU (gegr. 1945): christdemokratisch-konservativ; Vorsitz Merz, Generalsekretärin Hoppermann',
 'CSU (1945): nur in Bayern; Vorsitz Söder, Generalsekretär Huber; Landesgruppe Hoffmann',
 'Unionsfraktion im Bundestag: Thorsten Frei (seit Juli 2026)',
 'SPD (Wurzeln 1863): älteste Partei; Godesberger Programm 1959; Vorsitz derzeit Klingbeil allein',
 'SPD: Generalsekretär Klüssendorf, Fraktion Miersch; Parteitag mit Neuwahl im Januar 2027'
],
txt:`<p class="intro">Union und SPD sind die beiden traditionellen Volksparteien der Bundesrepublik. Sie stellten alle Bundeskanzler und regieren seit 2025 zum fünften Mal gemeinsam. <b>Stand: 7. Dezember 2026.</b></p>
<h4>CDU und CSU</h4>
${T([
 ['1945','Gründung','Nach dem Krieg gründeten Katholiken und Protestanten gemeinsam die Christlich Demokratische Union – eine überkonfessionelle Partei war neu. In Bayern entstand die eigenständige Christlich-Soziale Union (CSU). Beide bilden im Bundestag eine gemeinsame Fraktion und treten nicht gegeneinander an.'],
 ['1949–1969','Adenauer-Ära','Mit Konrad Adenauer und Ludwig Erhard prägte die CDU Westbindung und soziale Marktwirtschaft. Die CDU stellte 20 Jahre lang den Kanzler. Kurt Georg Kiesinger führte 1966–1969 die erste Große Koalition.'],
 ['1982–1998','Helmut Kohl','Kohl kam 1982 durch ein konstruktives Misstrauensvotum gegen Helmut Schmidt ins Amt. Er gilt als „Kanzler der Einheit“ und trieb die europäische Integration voran. Eine Spendenaffäre belastete die Partei ab 1999.'],
 ['2005–2021','Angela Merkel','Merkel war die erste Bundeskanzlerin und regierte 16 Jahre, meist in Großen Koalitionen. Prägende Krisen waren Finanz- und Eurokrise, Flüchtlingszuwanderung 2015 und die Corona-Pandemie. Unter ihr rückte die CDU in Fragen wie Atomausstieg und Wehrpflicht in die Mitte.'],
 ['seit 2022','Friedrich Merz','Merz wurde 2022 CDU-Vorsitzender und führte die Union 2025 mit 28,5 % zum Wahlsieg; seit Mai 2025 ist er Kanzler. Generalsekretärin ist seit Juli 2026 Franziska Hoppermann, Fraktionschef Thorsten Frei. Die CSU wird seit 2019 von Markus Söder geführt, der auch Ministerpräsident Bayerns ist; Generalsekretär ist Martin Huber, Chef der CSU-Landesgruppe Alexander Hoffmann.']
])}
<h4>SPD</h4>
${T([
 ['1863 / 1875','Ursprünge','Ferdinand Lassalle gründete 1863 den Allgemeinen Deutschen Arbeiterverein. 1875 vereinigten sich die Strömungen in Gotha; seit 1890 heißt die Partei SPD. Sie ist die älteste noch bestehende Partei Deutschlands und stimmte 1933 als einzige gegen das Ermächtigungsgesetz.'],
 ['1959','Godesberger Programm','Die SPD verabschiedete sich vom Marxismus und bekannte sich zur sozialen Marktwirtschaft und Landesverteidigung. So wurde sie zur Volkspartei. 1966 trat sie in die erste Große Koalition ein.'],
 ['1969–1982','Brandt und Schmidt','Willy Brandt wurde 1969 erster SPD-Kanzler („Mehr Demokratie wagen“, Ostpolitik). Helmut Schmidt führte die sozialliberale Koalition durch Ölkrise und RAF-Terror. 1982 zerbrach das Bündnis mit der FDP.'],
 ['1998–2005','Gerhard Schröder','Schröder bildete die erste rot-grüne Bundesregierung. Seine Arbeitsmarktreformen „Agenda 2010“ und Hartz IV spalteten die Partei; viele Linke gingen zur neuen WASG, aus der später Die Linke hervorging. 2005 übernahm Merkel.'],
 ['2021–2025','Olaf Scholz','Scholz führte die Ampel-Koalition mit Grünen und FDP. Nach ihrem Bruch erzielte die SPD 2025 mit 16,4 % ihr schlechtestes Bundestagsergebnis seit 1887. Seit Mai 2025 regiert sie als Juniorpartner der Union.'],
 ['2026','Führung im Umbruch','Lars Klingbeil ist Vizekanzler, Finanzminister und Parteichef. Co-Vorsitzende Bärbel Bas trat im Oktober 2026 zurück. Für den Parteitag im Januar 2027 hat Hubertus Heil seine Kandidatur erklärt, auch Manuela Schwesig wird genannt; der Parteivorstand will am 16. Dezember Vorschläge machen. Generalsekretär ist Tim Klüssendorf, Fraktionschef Matthias Miersch.']
])}`,
qs:[
 {q:'Was war 1945 neu an der CDU?',o:['Sie war katholisch','Sie war überkonfessionell (Katholiken und Protestanten)','Sie war nur in Bayern','Sie war sozialistisch'],a:1,e:'Die CSU entstand eigenständig in Bayern.'},
 {q:'Wie kam Helmut Kohl 1982 ins Amt?',o:['Durch Neuwahl','Durch ein konstruktives Misstrauensvotum','Durch Rücktritt Schmidts','Durch den Bundespräsidenten'],a:1,e:'Gegen Helmut Schmidt.'},
 {t:'n',q:'Wie viele Jahre war Angela Merkel Kanzlerin?',a:16,e:'2005–2021.'},
 {q:'Wer ist CSU-Vorsitzender?',o:['Alexander Dobrindt','Markus Söder','Martin Huber','Alexander Hoffmann'],a:1,e:'Seit 2019, zugleich MP Bayerns.'},
 {q:'Wer führt die Unionsfraktion im Bundestag?',o:['Jens Spahn','Thorsten Frei','Friedrich Merz','Alexander Hoffmann'],a:1,e:'Seit Juli 2026.'},
 {t:'n',q:'In welchem Jahr gründete Lassalle den Allgemeinen Deutschen Arbeiterverein?',a:1863,e:'Wurzel der SPD.'},
 {q:'Was bedeutete das Godesberger Programm 1959?',o:['Bekenntnis zum Marxismus','Abkehr vom Marxismus, Bekenntnis zur sozialen Marktwirtschaft','Gründung der SPD','Koalition mit der CDU'],a:1,e:'Weg zur Volkspartei.'},
 {q:'Welche Reformen spalteten die SPD unter Schröder?',o:['Ostpolitik','Agenda 2010 und Hartz IV','Notstandsgesetze','Wehrpflicht'],a:1,e:'Viele gingen zur WASG, später Die Linke.'},
 {q:'Wer hat für den SPD-Vorsitz im Januar 2027 kandidiert?',o:['Olaf Scholz','Hubertus Heil','Boris Pistorius','Bärbel Bas'],a:1,e:'Auch Manuela Schwesig wird genannt.'},
 {q:'Wer führt die SPD-Bundestagsfraktion?',o:['Rolf Mützenich','Matthias Miersch','Tim Klüssendorf','Lars Klingbeil'],a:1,e:'Klüssendorf ist Generalsekretär.'},
 {s:1,q:'Erkläre dir selbst: Was ist eine Volkspartei und warum verlieren Union und SPD diesen Status teilweise?',e:'Volksparteien sprechen Wähler aus allen Schichten an und erreichten früher zusammen über 80 %. Durch gesellschaftlichen Wandel, weniger feste Milieus (Kirche, Gewerkschaft) und neue Parteien (Grüne, Linke, AfD) ist ihr gemeinsamer Anteil auf unter 45 % gesunken.'}
]});

B440.add({id:'po6',t:'Parteien II: AfD, Grüne, Linke, FDP, BSW',src:'Parteiseiten, bpb Parteienporträts, dpa – Stand 7.12.2026',
merke:[
 'AfD (2013): Vorsitz und Fraktion Weidel & Chrupalla; 2025 zweitstärkste Kraft (20,8 %)',
 'Grüne (1980; 1993 mit Bündnis 90): Brantner & Banaszak; Fraktion Dröge & Haßelmann',
 'Die Linke (2007 aus PDS und WASG): Schwerdtner & Pantisano; Fraktion Reichinnek & Pellmann',
 'FDP (1948): Vorsitz Kubicki (seit Mai 2026); seit 2025 nicht im Bundestag',
 'BSW (2024): Mohamed Ali & De Masi; seit Oktober 2026 „Bündnis Soziale Gerechtigkeit und Wirtschaftliche Vernunft“'
],
txt:`<p class="intro">Neben Union und SPD prägen kleinere Parteien die Politik: als Koalitionspartner, als Opposition und in den Ländern. Seit 2013 hat sich das Parteiensystem stark verändert. <b>Stand: 7. Dezember 2026.</b></p>
<h4>Ablauf</h4>
${T([
 ['1948','FDP','Die Freie Demokratische Partei vertritt den Liberalismus: Bürgerrechte, Marktwirtschaft, niedrige Steuern. Sie war lange „Königsmacher“ und regierte mit Union wie SPD; Hans-Dietrich Genscher war 18 Jahre Außenminister. Nach dem Bruch der Ampel unter Christian Lindner scheiterte sie 2025 mit 4,3 %. Seit Mai 2026 ist Wolfgang Kubicki Vorsitzender; im November 2026 ersetzte der Vorstand den AfD-Abgrenzungsbeschluss von 2020 durch eine neue Linie, die Koalitionen mit „extremen Parteien“ weiter ausschließt.'],
 ['1980','Die Grünen','Aus Umwelt-, Friedens- und Frauenbewegung entstanden die Grünen; 1983 zogen sie in den Bundestag ein. 1993 fusionierten sie mit dem ostdeutschen Bündnis 90. Sie regierten 1998–2005 mit der SPD (Außenminister Joschka Fischer) und 2021–2024 in der Ampel. Vorsitzende sind Franziska Brantner und Felix Banaszak (am 5.12.2026 wiedergewählt), Fraktionschefinnen Katharina Dröge und Britta Haßelmann.'],
 ['2007','Die Linke','Die Linke entstand aus der PDS, der Nachfolgepartei der DDR-Staatspartei SED, und der westdeutschen WASG, die sich aus Protest gegen die Agenda 2010 gebildet hatte. 2023 verließ Sahra Wagenknecht mit Anhängern die Partei. Mit Spitzenkandidatin Heidi Reichinnek erreichte sie 2025 überraschend 8,8 %, besonders bei jungen Wählern. Parteivorsitzende sind Ines Schwerdtner und Luigi Pantisano, die Fraktion führen Reichinnek und Sören Pellmann.'],
 ['2013','AfD','Die Alternative für Deutschland wurde von Euro-Kritikern um Bernd Lucke gegründet. Seit 2015 verschob sie sich mit Migration als Hauptthema deutlich nach rechts; Lucke und später Frauke Petry verließen die Partei. 2017 zog sie in den Bundestag ein, 2025 wurde sie mit 20,8 % zweitstärkste Kraft, 2026 gewann sie die Landtagswahlen in Sachsen-Anhalt und Mecklenburg-Vorpommern. Das Bundesamt für Verfassungsschutz stufte sie im Mai 2025 als gesichert rechtsextremistisch ein, die AfD geht gerichtlich dagegen vor. Alice Weidel und Tino Chrupalla führen Partei und Fraktion.'],
 ['2024','BSW','Sahra Wagenknecht gründete im Januar 2024 das „Bündnis Sahra Wagenknecht“. Es verbindet linke Sozial- und Wirtschaftspolitik mit Begrenzung der Migration und einer Ablehnung von Waffenlieferungen an die Ukraine. Bei der Bundestagswahl 2025 scheiterte es mit 4,98 % knapp; in Thüringen ging es 2024 in eine Koalition mit CDU und SPD. Seit Dezember 2025 führen Amira Mohamed Ali und Fabio De Masi die Partei, die seit dem 1. Oktober 2026 „Bündnis Soziale Gerechtigkeit und Wirtschaftliche Vernunft“ heißt.'],
 ['Einordnung','Brandmauer und Koalitionen','Alle anderen im Bundestag vertretenen Parteien schließen Koalitionen mit der AfD aus („Brandmauer“). Befürworter sehen darin den Schutz der Demokratie, Kritiker halten den Ausschluss einer so großen Wählergruppe für problematisch. Dadurch entstehen in Ländern mit starker AfD oft ungewöhnliche Bündnisse.']
])}`,
qs:[
 {q:'Welche Partei war lange „Königsmacher“ und stellte 18 Jahre den Außenminister Genscher?',o:['Grüne','FDP','CSU','Linke'],a:1,e:'Regierte mit Union und SPD.'},
 {q:'Wer führt seit Mai 2026 die FDP?',o:['Christian Lindner','Wolfgang Kubicki','Christian Dürr','Marie-Agnes Strack-Zimmermann'],a:1,e:'Nachfolger von Dürr.'},
 {q:'Aus welchen Bewegungen entstanden die Grünen?',o:['Gewerkschaften','Umwelt-, Friedens- und Frauenbewegung','Kirchen','Bauernverbände'],a:1,e:'1980; 1993 Fusion mit Bündnis 90.'},
 {q:'Wer sind die Fraktionschefinnen der Grünen?',o:['Brantner & Banaszak','Dröge & Haßelmann','Lang & Nouripour','Baerbock & Göring-Eckardt'],a:1,e:'Brantner & Banaszak sind Parteivorsitzende.'},
 {q:'Aus welchen Parteien entstand Die Linke 2007?',o:['SPD und Grüne','PDS und WASG','KPD und DKP','SED und SPD'],a:1,e:'PDS = Nachfolgerin der SED.'},
 {q:'Wer führt die Linksfraktion?',o:['Schwerdtner & Pantisano','Reichinnek & Pellmann','Wagenknecht & Bartsch','van Aken & Wissler'],a:1,e:'Schwerdtner & Pantisano führen die Partei.'},
 {q:'Mit welchem Thema wurde die AfD 2013 gegründet?',o:['Migration','Euro-Kritik','Klimaschutz','Rente'],a:1,e:'Gründer Bernd Lucke; ab 2015 Rechtsruck.'},
 {q:'Wie stufte das Bundesamt für Verfassungsschutz die AfD im Mai 2025 ein?',o:['Unbedenklich','Gesichert rechtsextremistisch','Linksextremistisch','Verdachtsfall aufgehoben'],a:1,e:'Die AfD klagt dagegen.'},
 {t:'n',q:'Mit wie viel Prozent scheiterte das BSW 2025 an der Hürde (zwei Nachkommastellen)?',a:4.98,u:'%',e:'Knapp unter 5 %.'},
 {q:'Was bezeichnet die „Brandmauer“?',o:['Grenzschutz','Ausschluss von Koalitionen mit der AfD','Ein Gesetz','Die 5-%-Hürde'],a:1,e:'Politisch umstritten.'},
 {s:1,q:'Erkläre dir selbst: Warum hat sich das Parteiensystem seit 2013 so stark verändert?',e:'Neue Konfliktthemen (Euro, Migration, Klima, Ukrainekrieg) und schwächere Parteibindungen ließen neue Parteien (AfD, BSW) aufsteigen; Volksparteien verloren. Es gibt mehr Parteien im Parlament, Koalitionsbildung wird schwieriger, oft sind Dreierbündnisse nötig.'}
]});
})();
