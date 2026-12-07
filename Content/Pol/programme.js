// Politik – Programme (Wahlprogramme 2025, vereinfacht)
B440.add({id:'polProg',t:'Parteiprogramme im Vergleich',src:'Wahlprogramme zur Bundestagswahl 2025; Überblicke von ZDFheute und deutschland.de',
merke:[
 'Schuldenbremse: Union, AfD und FDP wollten sie halten; SPD, Grüne und BSW Ausnahmen für Investitionen; Linke Abschaffung',
 'Mindestlohn 15 €: SPD, Grüne, Linke, BSW; Union und FDP: Sache der Mindestlohnkommission',
 'Migration: Union und AfD für deutlich strengere Begrenzung (AfD: „Remigration“); Grüne und Linke für Schutz und legale Fluchtwege',
 'Rente: SPD und Grüne Rentenniveau 48 % sichern; Linke höher (53 %); FDP Aktienrente; Union Aktivrente',
 'Ukraine: Union, SPD, Grüne, FDP für weitere Unterstützung; AfD, BSW und Linke gegen Waffenlieferungen',
 'Energie: AfD und Union offen für Kernkraft; Grüne, SPD und Linke setzen auf Erneuerbare'
],
txt:`<p>Hier stehen die Kernforderungen aus den <b>Wahlprogrammen zur Bundestagswahl 2025</b>, stark verkürzt. Programme sind Ziele, keine Regierungspolitik: In der Koalition setzen Parteien nur Teile davon um. Für Details lohnt der Blick ins Original oder in den Wahl-O-Mat der Bundeszentrale für politische Bildung.</p>
<h4>Finanzen & Arbeit</h4>
<table>
<tr><th>Schuldenbremse</th><td>Halten: Union, FDP, AfD · Reformieren für Investitionen: SPD, Grüne, BSW · Abschaffen: Linke. <i>Umsetzung 2025:</i> Grundgesetzänderung mit 500 Mrd. € Sondervermögen Infrastruktur und Ausnahme für Verteidigung über 1 % des BIP.</td></tr>
<tr><th>Mindestlohn</th><td>15 €: SPD, Grüne, Linke, BSW · Kommission entscheidet: Union, FDP · AfD: Mindestlohn beibehalten. <i>Umsetzung:</i> Kommission beschloss 13,90 € (2026) und 14,60 € (2027).</td></tr>
<tr><th>Bürgergeld</th><td>Union: durch „Neue Grundsicherung“ mit strengeren Pflichten ersetzen · FDP und AfD: stärker an Arbeit koppeln · SPD/Grüne: reformieren, Grundprinzip halten · Linke: Sanktionen abschaffen.</td></tr>
<tr><th>Rente</th><td>SPD & Grüne: Rentenniveau 48 % dauerhaft sichern · Linke: auf 53 % anheben · BSW: Rentenversicherung nach österreichischem Vorbild, in die alle einzahlen · FDP: kapitalgedeckte Aktienrente · Union: „Aktivrente“ (Arbeiten nach Rentenbeginn bis 2.000 €/Monat steuerfrei, seit 2026 umgesetzt).</td></tr>
<tr><th>Steuern</th><td>Union, FDP, AfD: Entlastung auch höherer Einkommen, Unternehmenssteuern senken · SPD: Entlastung für 95 % der Steuerzahler, Spitzenverdiener stärker belasten · Grüne & Linke: Vermögende stärker heranziehen (Linke: Vermögensteuer).</td></tr>
</table>
<h4>Gesellschaft & Sicherheit</h4>
<table>
<tr><th>Migration</th><td>Union: Zurückweisungen an den Grenzen, Begrenzung · AfD: Grenzschließung, „Remigration“ · BSW: deutliche Begrenzung · SPD: Steuerung, schnellere Verfahren, Fachkräfteeinwanderung · Grüne: humane Asylpolitik nach EU-Recht · Linke: legale Fluchtwege, uneingeschränktes Asylrecht.</td></tr>
<tr><th>Klima & Energie</th><td>Grüne: Klimaneutralität 2045, Klimageld · SPD: Erneuerbare, Netzentgelte senken · Union: Technologieoffenheit, Kernkraft prüfen · FDP: CO₂-Handel statt Einzelvorgaben · AfD: Klimaschutzgesetze zurücknehmen, Rückkehr zur Kernkraft · BSW: günstige Energie, auch russisches Gas.</td></tr>
<tr><th>Ukraine & Bundeswehr</th><td>Union, SPD, Grüne, FDP: Ukraine weiter unterstützen, Bundeswehr stärken · AfD & BSW: Waffenlieferungen beenden, Verhandlungen · Linke: Diplomatie statt Waffen. <i>Umsetzung:</i> neuer, zunächst freiwilliger Wehrdienst seit 2026.</td></tr>
</table>`,
qs:[
 {q:'Welche Partei forderte 2025 die Abschaffung der Schuldenbremse?',o:['FDP','Die Linke','CDU/CSU','AfD'],a:1,e:'Die Linke wollte die Schuldenbremse abschaffen. SPD, Grüne und BSW wollten sie für Investitionen lockern; Union, FDP und AfD wollten sie halten.'},
 {q:'Welche Gruppe forderte einen Mindestlohn von 15 €?',o:['Union und FDP','SPD, Grüne, Linke und BSW','AfD und FDP','Nur die Linke'],a:1,e:'Union und FDP wollten die Höhe der unabhängigen Mindestlohnkommission überlassen.'},
 {t:'n',q:'Wie hoch ist der gesetzliche Mindestlohn ab 1.1.2027 (in €)?',a:14.6,u:'€',e:'Die Mindestlohnkommission beschloss 2025 zwei Stufen: 13,90 € (2026) und 14,60 € (2027).'},
 {q:'Wer verwendet in der Migrationspolitik den Begriff „Remigration“?',o:['CDU','BSW','AfD','FDP'],a:2,e:'Die AfD nutzt den Begriff im Programm 2025. Kritiker halten ihn für einen Kampfbegriff, der auch Staatsbürger einschließen könnte; die AfD bestreitet das.'},
 {q:'Welche Parteien wollten 2025 die Ukraine weiter mit Waffen unterstützen?',o:['AfD, BSW, Linke','Union, SPD, Grüne, FDP','Nur Union und FDP','Alle Parteien'],a:1,e:'AfD und BSW forderten ein Ende der Lieferungen und Verhandlungen; die Linke setzte auf Diplomatie.'},
 {q:'Was ersetzte die Union im Programm durch die „Neue Grundsicherung“?',o:['Das Kindergeld','Das Bürgergeld','Die Rente','Das Wohngeld'],a:1,e:'Mit strengeren Mitwirkungspflichten. Das Bürgergeld wurde selbst erst 2023 von der Ampel eingeführt (Nachfolger von Hartz IV).'},
 {t:'n',q:'Wie groß ist das 2025 beschlossene Sondervermögen für Infrastruktur (Mrd. €)?',a:500,u:'Mrd. €',e:'Beschlossen per Grundgesetzänderung im März 2025, noch vom alten Bundestag mit Stimmen von Union, SPD und Grünen.'},
 {s:1,q:'Erkläre dir selbst: Warum ist der Streit um die Schuldenbremse mehr als eine Rechenfrage?',e:'Befürworter: Generationengerechtigkeit, Zinslast, solide Finanzen zwingen zu Prioritäten. Kritiker: Investitionsstau bei Schienen, Schulen, Verteidigung schadet künftigen Generationen ebenfalls; Kredite für Investitionen seien ökonomisch sinnvoll. Dahinter stehen unterschiedliche Vorstellungen über die Rolle des Staates.'}
]});
