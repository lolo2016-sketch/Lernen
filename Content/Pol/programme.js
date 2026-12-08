// Politik – Parteiprogramme im Vergleich (Wahlprogramme 2025, vereinfacht; Umsetzungsstand Dez. 2026)
(() => {
const T = B440.h.tl;

B440.add({id:'po7',t:'Programme I: Finanzen, Arbeit, Soziales',src:'Wahlprogramme zur Bundestagswahl 2025; Überblicke von ZDFheute, deutschland.de, bpb',
merke:[
 'Schuldenbremse: halten (Union, FDP, AfD) · reformieren (SPD, Grüne, BSW) · abschaffen (Linke)',
 'Mindestlohn 15 €: SPD, Grüne, Linke, BSW · Kommission entscheidet: Union, FDP; umgesetzt 13,90 € (2026), 14,60 € (2027)',
 'Bürgergeld: Union „Neue Grundsicherung“ mit mehr Pflichten · SPD/Grüne reformieren · Linke ohne Sanktionen',
 'Steuern: Union, FDP, AfD entlasten auch höhere Einkommen · SPD, Grüne, Linke belasten Vermögende stärker',
 'Rente: SPD/Grüne 48 % sichern · Linke 53 % · BSW Modell Österreich · FDP Aktienrente · Union Aktivrente'
],
txt:`<p class="intro">Wahlprogramme zeigen, wofür eine Partei steht. In einer Koalition setzt sie davon nur einen Teil um. Hier stehen die Kernforderungen von 2025 stark vereinfacht – für Details lohnen der Blick in die Programme oder der Wahl-O-Mat der Bundeszentrale für politische Bildung.</p>
<h4>Themen</h4>
${T([
 ['Schuldenbremse','Neue Kredite?','Union, FDP und AfD wollten die Schuldenbremse beibehalten, um künftige Generationen nicht zu belasten. SPD, Grüne und BSW wollten Ausnahmen für Investitionen in Schienen, Schulen oder Klimaschutz. Die Linke forderte die Abschaffung. Umgesetzt wurde im März 2025 eine Ausnahme für Verteidigung über 1 % des BIP und ein Sondervermögen von 500 Mrd. € für Infrastruktur.'],
 ['Mindestlohn','Wer legt ihn fest?','SPD, Grüne, Linke und BSW forderten 15 € pro Stunde. Union und FDP wollten die Entscheidung der unabhängigen Mindestlohnkommission aus Arbeitgebern und Gewerkschaften überlassen; die AfD wollte den Mindestlohn beibehalten. Die Kommission beschloss 2025: 13,90 € ab 2026 und 14,60 € ab 2027.'],
 ['Bürgergeld','Grundsicherung','Die Union wollte das Bürgergeld durch eine „Neue Grundsicherung“ mit strengeren Mitwirkungspflichten und Sanktionen ersetzen; ähnlich setzten FDP und AfD auf mehr Arbeitsanreize. SPD und Grüne wollten das System reformieren, aber seinen Kern erhalten. Die Linke forderte eine höhere Leistung ohne Sanktionen.'],
 ['Steuern','Wer wird entlastet?','Union, FDP und AfD wollten die Einkommensteuer auch für höhere Einkommen senken und Unternehmenssteuern reduzieren; die FDP wollte den Solidaritätszuschlag ganz abschaffen. Die SPD wollte 95 % der Steuerzahler entlasten und Spitzenverdiener stärker belasten. Grüne und Linke wollten Vermögende stärker heranziehen, die Linke mit einer Vermögensteuer.'],
 ['Rente','Sicherheit im Alter','SPD und Grüne wollten das Rentenniveau dauerhaft bei 48 % sichern, die Linke auf 53 % anheben. Das BSW schlug eine Rentenversicherung nach österreichischem Vorbild vor, in die auch Beamte und Selbstständige einzahlen. Die FDP setzte auf eine kapitalgedeckte Aktienrente, die Union auf die „Aktivrente“, die seit 2026 umgesetzt ist.'],
 ['Wohnen','Mieten','Linke und BSW forderten einen bundesweiten Mietendeckel, SPD und Grüne eine verlängerte und verschärfte Mietpreisbremse. Union, FDP und AfD setzten vor allem auf mehr Neubau durch weniger Vorschriften. Die Koalition verlängerte die Mietpreisbremse.']
])}`,
qs:[
 {q:'Welche Partei forderte 2025 die Abschaffung der Schuldenbremse?',o:['FDP','Die Linke','CDU/CSU','AfD'],a:1,e:'SPD, Grüne, BSW wollten reformieren.'},
 {q:'Wer wollte die Höhe des Mindestlohns der Kommission überlassen?',o:['SPD und Grüne','Union und FDP','Linke und BSW','Nur die AfD'],a:1,e:'Andere forderten 15 €.'},
 {t:'n',q:'Wie hoch ist der Mindestlohn ab 1.1.2027 (€)?',a:14.6,u:'€',e:'13,90 € im Jahr 2026.'},
 {q:'Wodurch wollte die Union das Bürgergeld ersetzen?',o:['Grundeinkommen','„Neue Grundsicherung“ mit mehr Pflichten','Hartz V','Nichts'],a:1,e:'Mit strengeren Mitwirkungspflichten.'},
 {q:'Welche Partei wollte eine Vermögensteuer?',o:['FDP','Die Linke','AfD','CDU'],a:1,e:'Auch die Grünen wollten Vermögende stärker heranziehen.'},
 {q:'Welches Rentenniveau forderte die Linke?',o:['43 %','48 %','53 %','70 %'],a:2,e:'SPD und Grüne: 48 % sichern.'},
 {q:'Welche Partei schlug eine Rente nach österreichischem Vorbild vor?',o:['BSW','FDP','CDU','Grüne'],a:0,e:'Alle zahlen ein, auch Beamte und Selbstständige.'},
 {q:'Was forderten Linke und BSW zum Wohnen?',o:['Mehr Neubau ohne Regeln','Bundesweiten Mietendeckel','Abschaffung der Mietpreisbremse','Eigenheimzulage'],a:1,e:'SPD/Grüne: verschärfte Mietpreisbremse.'},
 {q:'Was wollte die FDP mit dem Solidaritätszuschlag?',o:['Erhöhen','Ganz abschaffen','Für alle einführen','Nichts'],a:1,e:'Er gilt heute nur noch für hohe Einkommen und Unternehmen.'},
 {s:1,q:'Erkläre dir selbst: Warum ist der Streit um die Schuldenbremse mehr als eine Rechenfrage?',e:'Befürworter: Generationengerechtigkeit, geringere Zinslast, Zwang zu Prioritäten. Kritiker: marode Infrastruktur und fehlende Investitionen belasten künftige Generationen ebenso; Kredite für Investitionen seien ökonomisch sinnvoll. Dahinter stehen unterschiedliche Vorstellungen über die Rolle des Staates.'}
]});

B440.add({id:'po8',t:'Programme II: Migration, Klima, Sicherheit',src:'Wahlprogramme zur Bundestagswahl 2025; Überblicke von ZDFheute, deutschland.de, bpb',
merke:[
 'Migration: Union und AfD für starke Begrenzung (AfD: „Remigration“); SPD Steuerung; Grüne und Linke Schutz und legale Wege',
 'Klima: Grüne Klimaneutralität 2045, Klimageld · Union Technologieoffenheit · AfD gegen Klimaschutzgesetze, für Kernkraft',
 'Ukraine: Union, SPD, Grüne, FDP für Unterstützung · AfD, BSW gegen Waffenlieferungen · Linke Diplomatie',
 'Bundeswehr: neuer Wehrdienst seit 2026; NATO-Ziel deutlich höherer Verteidigungsausgaben',
 'EU: Union, SPD, Grüne, FDP pro Integration · AfD sehr EU-kritisch · BSW für mehr nationale Souveränität'
],
txt:`<p class="intro">Bei Migration, Klima und Sicherheit liegen die Parteien besonders weit auseinander. Die Positionen sind hier vereinfacht wiedergegeben; jede Partei begründet sie ausführlich in ihrem Programm.</p>
<h4>Themen</h4>
${T([
 ['Migration','Begrenzen oder steuern?','Die Union forderte Zurückweisungen an den Grenzen und eine deutliche Begrenzung irregulärer Migration. Die AfD wollte Grenzschließungen und „Remigration“ – Kritiker halten den Begriff für einen Kampfbegriff, die AfD versteht darunter nach eigener Aussage Rückführungen. Das BSW forderte ebenfalls eine starke Begrenzung. Die SPD setzte auf Steuerung, schnellere Verfahren und Fachkräfteeinwanderung, die Grünen auf eine humane Asylpolitik im europäischen Rahmen, die Linke auf legale Fluchtwege und ein uneingeschränktes Asylrecht.'],
 ['Klima und Energie','Wie schnell, mit welchen Mitteln?','Die Grünen wollten Klimaneutralität bis 2045 mit massivem Ausbau erneuerbarer Energien und einem Klimageld als Ausgleich für den CO₂-Preis. Die SPD setzte auf Erneuerbare und niedrigere Netzentgelte, die Linke auf sozialen Ausgleich. Die Union wollte „Technologieoffenheit“ und die Rückkehr zur Kernkraft prüfen, die FDP vor allem auf den CO₂-Emissionshandel setzen. Die AfD lehnte Klimaschutzgesetze ab und wollte zur Kernkraft und zu russischem Gas zurückkehren; das BSW wollte günstige Energie, auch aus Russland.'],
 ['Ukraine','Unterstützung oder Verhandlungen?','Union, SPD, Grüne und FDP wollten die Ukraine weiter militärisch und finanziell unterstützen; Union, Grüne und FDP befürworteten auch die Lieferung von Taurus-Marschflugkörpern, die SPD war damals dagegen. AfD und BSW forderten ein Ende der Waffenlieferungen und Verhandlungen mit Russland. Die Linke setzte auf Diplomatie statt Waffen.'],
 ['Bundeswehr','Wehrdienst und Ausgaben','Union und FDP wollten die Bundeswehr stark aufrüsten, die Union perspektivisch die Wehrpflicht zurück. SPD und Grüne setzten auf einen attraktiveren, freiwilligen Dienst. Umgesetzt wurde ein neuer Wehrdienst seit 2026 mit verpflichtendem Fragebogen und Musterung; die NATO-Staaten vereinbarten 2025, die Verteidigungsausgaben deutlich zu erhöhen. Linke und BSW lehnten die Aufrüstung ab.'],
 ['Europa','Mehr oder weniger EU?','Union, SPD, Grüne und FDP bekennen sich zur EU, wollen sie aber unterschiedlich reformieren, etwa bei Verteidigung oder Bürokratie. Die AfD ist sehr EU-kritisch und hat einen Austritt als Option ins Gespräch gebracht. Das BSW fordert mehr Souveränität der Nationalstaaten.']
])}`,
qs:[
 {q:'Welche Partei verwendet den Begriff „Remigration“?',o:['CDU','BSW','AfD','FDP'],a:2,e:'Kritiker sehen darin einen Kampfbegriff.'},
 {q:'Was forderte die Union in der Migrationspolitik?',o:['Legale Fluchtwege','Zurückweisungen an den Grenzen und Begrenzung','Uneingeschränktes Asylrecht','Keine Änderung'],a:1,e:'Seit 2025 teilweise umgesetzt.'},
 {q:'Was ist das „Klimageld“ der Grünen?',o:['Eine neue Steuer','Ausgleich für den CO₂-Preis an die Bürger','Subvention für Kohle','Ein Fonds für Unternehmen'],a:1,e:'Soll den CO₂-Preis sozial abfedern.'},
 {q:'Worauf setzte die FDP beim Klimaschutz vor allem?',o:['Verbote','CO₂-Emissionshandel','Kernkraft-Ausstieg','Klimageld'],a:1,e:'Marktwirtschaftliches Instrument.'},
 {q:'Welche Parteien wollten die Ukraine 2025 weiter militärisch unterstützen?',o:['AfD, BSW, Linke','Union, SPD, Grüne, FDP','Nur Grüne','Alle'],a:1,e:'AfD und BSW: Ende der Lieferungen.'},
 {q:'Welche Partei lehnte 2025 die Taurus-Lieferung ab?',o:['CDU','SPD','Grüne','FDP'],a:1,e:'Damals unter Kanzler Scholz.'},
 {q:'Was gilt beim Wehrdienst seit 2026?',o:['Allgemeine Wehrpflicht','Verpflichtender Fragebogen und Musterung, Dienst zunächst freiwillig','Abschaffung der Bundeswehr','Nur Berufssoldaten'],a:1,e:'Kompromiss der Koalition.'},
 {q:'Welche Partei ist besonders EU-kritisch und brachte einen Austritt ins Gespräch?',o:['Grüne','AfD','SPD','FDP'],a:1,e:'BSW: mehr nationale Souveränität.'},
 {s:1,q:'Erkläre dir selbst: Wo liegen beim Thema Ukraine überraschende Gemeinsamkeiten zwischen Parteien?',e:'AfD (rechts) und BSW sowie teils Linke (links) lehnen Waffenlieferungen ab und fordern Verhandlungen; Union, SPD, Grüne und FDP aus Mitte links bis Mitte rechts unterstützen die Ukraine. Das Links-rechts-Schema erklärt nicht jedes Thema.'}
]});
})();
