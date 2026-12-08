// Allgemeinwissen – Geschichte, Teil 1: Antike bis 19. Jahrhundert
// Aufbau jeder Einheit: Einführung (intro) → Ablauf als Zeitleiste → Fragen, die sich alle aus dem Text beantworten lassen.
(() => {
const T = B440.h.tl;

B440.add({id:'ge1',t:'Antike: Hochkulturen, Griechenland, Rom',src:'Abiturstoff Geschichte · Überblick',
merke:[
 'Erste Hochkulturen um 3000 v. Chr. an Flüssen: Mesopotamien (Keilschrift) und Ägypten (Hieroglyphen)',
 'Athen entwickelte im 5. Jh. v. Chr. die direkte Demokratie – nur für freie männliche Bürger',
 'Rom: Königszeit → Republik (509 v. Chr.) → Kaiserzeit ab Augustus (27 v. Chr.)',
 'Caesar wurde 44 v. Chr. ermordet; die Republik zerbrach an Bürgerkriegen',
 'Christentum: 313 geduldet (Konstantin), 380 Staatsreligion',
 '476 endete das Weströmische Reich; Ostrom (Byzanz) bestand bis 1453'
],
txt:`<p class="intro">Die Antike reicht von den ersten Hochkulturen (um 3000 v. Chr.) bis zum Ende des Weströmischen Reiches (476 n. Chr.). Aus dieser Zeit stammen Grundlagen Europas: Schrift, Philosophie, Demokratie, römisches Recht und das Christentum als Staatsreligion.</p>
<h4>Ablauf</h4>
${T([
 ['um 3000 v. Chr.','Hochkulturen an Euphrat, Tigris und Nil','In Mesopotamien (heute v. a. Irak) und Ägypten entstanden die ersten Städte und Staaten. Die regelmäßigen Überschwemmungen machten Landwirtschaft und Vorratshaltung möglich, das erforderte Verwaltung. Die Sumerer entwickelten die Keilschrift, die Ägypter die Hieroglyphen. In Ägypten herrschte der Pharao als gottgleicher König; die Pyramiden von Gizeh entstanden um 2500 v. Chr.'],
 ['um 1750 v. Chr.','Codex Hammurapi','Der babylonische König Hammurapi ließ eine der ältesten Gesetzessammlungen auf eine Steinstele schreiben. Sie regelte Handel, Familie und Strafen nach dem Vergeltungsprinzip („Auge um Auge“). Damit wurde Recht erstmals öffentlich festgehalten und nicht mehr nur mündlich überliefert.'],
 ['776 v. Chr.','Erste Olympische Spiele','In Olympia fanden die ersten überlieferten Spiele zu Ehren des Gottes Zeus statt. Die Griechen lebten in vielen unabhängigen Stadtstaaten (Poleis), die sich als ein Volk mit gemeinsamer Sprache und Religion verstanden. Während der Spiele galt ein Waffenstillstand.'],
 ['508/507 v. Chr.','Reformen des Kleisthenes in Athen','Kleisthenes ordnete die Bürgerschaft neu und gilt als Begründer der attischen Demokratie. Die Volksversammlung aller freien männlichen Bürger entschied über Gesetze, Krieg und Frieden. Frauen, Sklaven und Fremde (Metöken) waren ausgeschlossen. Mit dem Scherbengericht konnten gefährliche Politiker für zehn Jahre verbannt werden.'],
 ['490–479 v. Chr.','Perserkriege','Die Griechen wehrten die Angriffe des Perserreichs ab, u. a. bei Marathon (490) und in der Seeschlacht von Salamis (480). Athen wurde danach zur führenden Seemacht. Unter Perikles (um 450) erlebte die Stadt ihre Blütezeit mit dem Bau der Akropolis.'],
 ['431–404 v. Chr.','Peloponnesischer Krieg; Philosophen','Athen verlor einen langen Krieg gegen Sparta, einen militärisch organisierten Stadtstaat. In dieser Zeit wirkten Sokrates (399 hingerichtet), sein Schüler Platon und dessen Schüler Aristoteles. Ihre Fragen nach Wahrheit, Gerechtigkeit und dem guten Staat prägen die Philosophie bis heute.'],
 ['336–323 v. Chr.','Alexander der Große','Der makedonische König eroberte das Perserreich bis nach Indien. Nach seinem Tod zerfiel das Reich in Nachfolgestaaten. Die griechische Kultur verbreitete sich im ganzen östlichen Mittelmeerraum – man spricht vom Hellenismus.'],
 ['509 v. Chr.','Rom wird Republik','Die Römer vertrieben ihren letzten König. Zwei jährlich gewählte Konsuln führten den Staat, der Senat (Adel, Patrizier) beriet. Nach langen Ständekämpfen erhielten auch die einfachen Bürger (Plebejer) Rechte, z. B. Volkstribunen mit Vetorecht. Rom eroberte bis 133 v. Chr. den gesamten Mittelmeerraum, u. a. im Krieg gegen Karthago (Hannibal).'],
 ['44 v. Chr.','Ermordung Caesars','Gaius Julius Caesar eroberte Gallien und ließ sich zum Diktator auf Lebenszeit ernennen. Senatoren um Brutus erstachen ihn an den Iden des März, um die Republik zu retten. Es folgten weitere Bürgerkriege, die sein Adoptivsohn Octavian gewann.'],
 ['27 v. Chr.','Augustus – Beginn der Kaiserzeit','Octavian erhielt den Ehrennamen Augustus und regierte als erster Kaiser („Prinzipat“), obwohl die republikanischen Ämter formal blieben. Es begann eine lange Friedenszeit (Pax Romana). Unter Augustus wurde Jesus von Nazareth geboren.'],
 ['9 n. Chr.','Varusschlacht','Germanische Stämme unter dem Cherusker Arminius vernichteten drei römische Legionen unter Varus. Rom gab den Plan auf, Germanien bis zur Elbe zu erobern. Rhein und Donau, später der Limes, bildeten die Grenze.'],
 ['313 / 380','Christentum wird Staatsreligion','Nach Verfolgungen erlaubte Kaiser Konstantin 313 das Christentum (Mailänder Toleranzedikt). 380 erklärte Theodosius es zur Staatsreligion. 395 wurde das Reich endgültig in West- und Ostrom geteilt.'],
 ['476','Ende Westroms','Germanische Völker drangen im Zuge der Völkerwanderung (ab 375, Hunnen) ins Reich ein. 476 setzte der germanische Heerführer Odoaker den letzten weströmischen Kaiser ab. Dieses Datum gilt als Ende der Antike. Das Oströmische (Byzantinische) Reich mit der Hauptstadt Konstantinopel bestand bis 1453.']
])}`,
qs:[
 {q:'Welche Schrift entwickelten die Sumerer in Mesopotamien?',o:['Hieroglyphen','Keilschrift','Lateinische Schrift','Runen'],a:1,e:'Die Keilschrift wurde in Ton gedrückt. Hieroglyphen sind die Schrift der Ägypter.'},
 {q:'Wer war in der attischen Demokratie von der Volksversammlung ausgeschlossen?',o:['Nur Sklaven','Frauen, Sklaven und Fremde','Nur Adelige','Niemand'],a:1,e:'Nur freie männliche Bürger Athens durften mitbestimmen – ein Bruchteil der Bevölkerung.'},
 {q:'Wer gilt als Begründer der attischen Demokratie?',o:['Perikles','Kleisthenes','Solon','Alexander'],a:1,e:'Kleisthenes, 508/507 v. Chr. Perikles führte Athen später in seiner Blütezeit.'},
 {q:'Was bezeichnet der Begriff Hellenismus?',o:['Die Herrschaft Spartas','Die Verbreitung griechischer Kultur nach Alexanders Eroberungen','Die römische Republik','Die Perserkriege'],a:1,e:'Nach Alexanders Feldzügen prägte griechische Kultur den östlichen Mittelmeerraum.'},
 {t:'n',q:'In welchem Jahr v. Chr. wurde Rom Republik?',a:509,e:'Nach Vertreibung des letzten Königs; Konsuln und Senat führten den Staat.'},
 {q:'Was hatten die Volkstribunen der Plebejer?',o:['Den Oberbefehl über das Heer','Ein Vetorecht','Das Recht, Kaiser zu wählen','Das Priesteramt'],a:1,e:'Ergebnis der Ständekämpfe zwischen Patriziern und Plebejern.'},
 {t:'n',q:'In welchem Jahr v. Chr. wurde Caesar ermordet?',a:44,e:'An den Iden des März 44 v. Chr. durch Senatoren um Brutus.'},
 {q:'Was war die Folge der Varusschlacht 9 n. Chr.?',o:['Rom eroberte Germanien bis zur Elbe','Rom gab den Plan auf, Germanien bis zur Elbe zu erobern','Arminius wurde Kaiser','Das Reich wurde geteilt'],a:1,e:'Rhein, Donau und später der Limes blieben die Grenze.'},
 {t:'n',q:'In welchem Jahr wurde das Christentum Staatsreligion im Römischen Reich?',a:380,e:'Unter Theodosius. 313 hatte Konstantin es bereits erlaubt.'},
 {s:1,q:'Erkläre dir selbst: Warum entstanden die ersten Hochkulturen an großen Flüssen?',e:'Überschwemmungen brachten fruchtbaren Schlamm → Überschüsse in der Landwirtschaft. Bewässerung, Vorräte und Verteilung mussten organisiert werden → Verwaltung, Schrift, Städte und Herrschaft entstanden.'}
]});

B440.add({id:'ge2',t:'Mittelalter (ca. 500–1500)',src:'Abiturstoff Geschichte · Überblick',
merke:[
 'Frankenreich: Chlodwig († 511) wird katholisch; Karl der Große wird im Jahr 800 Kaiser',
 '962 Otto I. Kaiser → Heiliges Römisches Reich (bis 1806)',
 'Lehnswesen: Land gegen Treue und Kriegsdienst; Ständegesellschaft aus Klerus, Adel und Bauern',
 'Investiturstreit zwischen Kaiser und Papst, Gang nach Canossa 1077, Wormser Konkordat 1122',
 'Kreuzzüge 1096–1291; Städte und Hanse blühen auf',
 'Goldene Bulle 1356 regelt die Königswahl durch 7 Kurfürsten; Pest ab 1347'
],
txt:`<p class="intro">Das Mittelalter reicht vom Ende Westroms (476) bis um 1500. Es war geprägt von christlichem Glauben und der Macht der Kirche, einer festen Ständeordnung und dem Lehnswesen. Im Hoch- und Spätmittelalter wuchsen Städte, Handel und Universitäten.</p>
<h4>Ablauf</h4>
${T([
 ['496/498','Taufe Chlodwigs','Der Frankenkönig Chlodwig aus dem Geschlecht der Merowinger ließ sich katholisch taufen. Damit verband er seine Herrschaft mit der römischen Kirche und gewann die Unterstützung der romanischen Bevölkerung Galliens. Das Frankenreich wurde zum wichtigsten Reich im Westen.'],
 ['622','Entstehung des Islam','Mohammed zog von Mekka nach Medina (Hidschra) – der Beginn der islamischen Zeitrechnung. In nur hundert Jahren breitete sich der Islam von Arabien bis Spanien aus. 732 hielt der fränkische Hausmeier Karl Martell die arabischen Heere bei Tours und Poitiers auf.'],
 ['800','Kaiserkrönung Karls des Großen','Papst Leo III. krönte den Frankenkönig Karl am Weihnachtstag in Rom zum Kaiser. Karl hatte u. a. die Sachsen in langen Kriegen unterworfen und christianisiert. Er förderte Bildung und Schrift (karolingische Renaissance) und regierte von wechselnden Pfalzen aus, oft von Aachen. Nach seinem Tod wurde das Reich geteilt (Vertrag von Verdun 843).'],
 ['seit dem 9. Jh.','Lehnswesen und Ständegesellschaft','Der König vergab Land (Lehen) an Vasallen, die ihm dafür Treue und Kriegsdienst schuldeten; diese gaben Land weiter an Untervasallen. Die Gesellschaft galt als gottgewollte Ordnung aus drei Ständen: Klerus (beten), Adel (kämpfen), Bauern (arbeiten). Die meisten Bauern waren in der Grundherrschaft abhängig und mussten Abgaben und Frondienste leisten.'],
 ['962','Otto I. wird Kaiser','Otto der Große besiegte 955 die Ungarn auf dem Lechfeld und wurde 962 in Rom zum Kaiser gekrönt. Damit begann das Heilige Römische Reich (später „Deutscher Nation“), das bis 1806 bestand. Der Kaiser stützte sich auf Bischöfe als Verwalter (Reichskirchensystem).'],
 ['1077','Gang nach Canossa','Im Investiturstreit stritten Papst und Kaiser darum, wer Bischöfe einsetzen darf. Papst Gregor VII. bannte König Heinrich IV.; dieser zog im Winter als Büßer zur Burg Canossa, um vom Bann gelöst zu werden. Das Wormser Konkordat 1122 brachte einen Kompromiss: Die Kirche wählt Bischöfe geistlich, der König verleiht die weltlichen Rechte.'],
 ['1096–1291','Kreuzzüge','Papst Urban II. rief 1095 zur Befreiung Jerusalems auf; 1099 eroberten Kreuzfahrer die Stadt mit einem Massaker. Es folgten weitere Kreuzzüge, 1291 fiel Akkon als letzte Bastion. Folgen waren Gewalt gegen Muslime und Juden, aber auch Handel und Austausch von Wissen mit der arabischen Welt.'],
 ['12.–14. Jh.','Städte und Hanse','Viele Städte wurden gegründet oder wuchsen, „Stadtluft macht frei“: Wer ein Jahr dort lebte, war nicht mehr leibeigen. Bürger organisierten sich in Zünften (Handwerk) und Gilden (Kaufleute). Die Hanse war ein Bund norddeutscher Kaufmannsstädte wie Lübeck, der den Handel in Nord- und Ostsee beherrschte.'],
 ['1347–1351','Die Pest','Der „Schwarze Tod“ tötete etwa ein Drittel der Bevölkerung Europas. Weil man die Ursache nicht kannte, wurden Juden beschuldigt und in Pogromen ermordet. Durch den Arbeitskräftemangel verbesserte sich später die Lage vieler Bauern und Handwerker.'],
 ['1356','Goldene Bulle','Kaiser Karl IV. legte fest, dass sieben Kurfürsten den König wählen – drei geistliche und vier weltliche. Damit war das Reich eine Wahlmonarchie, und die Landesfürsten blieben mächtig. Die Goldene Bulle galt bis 1806.'],
 ['1453','Fall Konstantinopels','Die Osmanen eroberten die Hauptstadt des Byzantinischen Reiches, das damit endete. Gelehrte flohen mit antiken Schriften nach Italien. Zusammen mit dem Buchdruck und den Entdeckungsfahrten gilt dies als Übergang zur Neuzeit.']
])}`,
qs:[
 {q:'Wer krönte Karl den Großen im Jahr 800 zum Kaiser?',o:['Der Patriarch von Konstantinopel','Papst Leo III.','Otto I.','Papst Gregor VII.'],a:1,e:'Am Weihnachtstag 800 in Rom.'},
 {q:'Was ist ein Lehen?',o:['Eine Steuer der Städte','Land, das gegen Treue und Kriegsdienst vergeben wird','Ein Kirchenamt','Ein Handelsbund'],a:1,e:'Grundlage des Lehnswesens zwischen Lehnsherr und Vasall.'},
 {q:'Welche drei Stände kannte die mittelalterliche Gesellschaft?',o:['Bürger, Bauern, Arbeiter','Klerus, Adel, Bauern','Kaiser, Könige, Fürsten','Kaufleute, Handwerker, Bauern'],a:1,e:'Beten – kämpfen – arbeiten; als gottgewollt verstanden.'},
 {t:'n',q:'Seit welchem Jahr gibt es das Heilige Römische Reich (Kaiserkrönung Ottos I.)?',a:962,e:'Es bestand bis 1806.'},
 {q:'Worum ging es im Investiturstreit?',o:['Um Steuern der Städte','Um das Recht, Bischöfe einzusetzen','Um die Kreuzzüge','Um die Königswahl durch Kurfürsten'],a:1,e:'1077 Canossa, 1122 Wormser Konkordat als Kompromiss.'},
 {q:'Was bedeutete „Stadtluft macht frei“?',o:['Städte hatten saubere Luft','Wer ein Jahr in der Stadt lebte, war nicht mehr leibeigen','Städte zahlten keine Steuern','Bürger durften den König wählen'],a:1,e:'Städte lockten so Menschen aus der Grundherrschaft an.'},
 {q:'Was war die Hanse?',o:['Ein Ritterorden','Ein Bund norddeutscher Kaufmannsstädte','Ein Kloster','Ein Gesetzbuch'],a:1,e:'Zentrum Lübeck; Handel in Nord- und Ostsee.'},
 {t:'n',q:'Wie viele Kurfürsten wählten laut Goldener Bulle den König?',a:7,e:'Drei geistliche und vier weltliche Kurfürsten (1356).'},
 {q:'Welche Folge hatte die Pest ab 1347?',o:['Sie betraf nur Asien','Etwa ein Drittel der Europäer starb; Juden wurden verfolgt','Das Reich wurde geteilt','Die Kreuzzüge begannen'],a:1,e:'Später verbesserte der Arbeitskräftemangel die Lage vieler Bauern.'},
 {s:1,q:'Erkläre dir selbst: Warum war das Reich im Mittelalter eher locker zusammengehalten als ein zentraler Staat?',e:'Herrschaft beruhte auf persönlichen Treuebindungen (Lehnswesen), der König zog umher statt aus einer Hauptstadt zu regieren, Fürsten und Bischöfe hatten eigene Macht, und durch die Wahlmonarchie (Goldene Bulle) waren Könige auf die Kurfürsten angewiesen.'}
]});

B440.add({id:'ge3',t:'Frühe Neuzeit: Renaissance, Reformation, Absolutismus',src:'Abiturstoff Geschichte · Überblick',
merke:[
 'Um 1450 Buchdruck mit beweglichen Lettern (Gutenberg)',
 '1492 Kolumbus erreicht Amerika → Kolonialisierung',
 '1517 Luthers 95 Thesen → Reformation; 1555 Augsburger Religionsfriede',
 '1618–1648 Dreißigjähriger Krieg, beendet durch den Westfälischen Frieden',
 'Absolutismus: Ludwig XIV. regiert ohne Mitsprache der Stände',
 'Renaissance: Wiederentdeckung der Antike, Mensch im Mittelpunkt (Humanismus)'
],
txt:`<p class="intro">Die Frühe Neuzeit (ca. 1500–1789) begann mit Umbrüchen: Buchdruck, Entdeckungen und Reformation veränderten Wissen, Weltbild und Glauben. Nach den Religionskriegen setzten sich starke Fürstenstaaten durch, in Frankreich der Absolutismus.</p>
<h4>Ablauf</h4>
${T([
 ['ab ca. 1400','Renaissance und Humanismus','Von Italien aus entdeckten Gelehrte und Künstler die Antike wieder („Wiedergeburt“). Der Mensch und seine Fähigkeiten rückten in den Mittelpunkt. Künstler wie Leonardo da Vinci und Michelangelo verbanden Kunst mit Naturbeobachtung. Humanisten wie Erasmus von Rotterdam lasen die Bibel und antike Texte im Original.'],
 ['um 1450','Buchdruck','Johannes Gutenberg in Mainz erfand den Druck mit beweglichen Metalllettern. Bücher und Flugschriften wurden billiger und schneller verfügbar. Ohne den Buchdruck hätten sich die Ideen der Reformation kaum so rasch verbreitet.'],
 ['1492','Kolumbus erreicht Amerika','Im Auftrag Spaniens suchte Christoph Kolumbus einen Seeweg nach Indien und landete in der Karibik. 1498 erreichte Vasco da Gama tatsächlich Indien um Afrika herum. Spanier und Portugiesen eroberten Mittel- und Südamerika (Azteken 1521, Inka 1532); Millionen Ureinwohner starben an Gewalt und eingeschleppten Krankheiten. Später entstand der Dreieckshandel mit versklavten Afrikanern.'],
 ['1543','Kopernikanische Wende','Nikolaus Kopernikus veröffentlichte das heliozentrische Weltbild: Die Erde kreist um die Sonne. Galileo Galilei bestätigte es mit dem Fernrohr und musste 1633 vor der Inquisition widerrufen. Beobachtung und Experiment wurden zur Grundlage der modernen Naturwissenschaft.'],
 ['1517','Luthers 95 Thesen','Der Mönch Martin Luther kritisierte in Wittenberg den Ablasshandel, also den Freikauf von Sündenstrafen. Seine Lehre: Der Mensch wird allein durch Gottes Gnade und den Glauben gerettet, Maßstab ist allein die Bibel. 1521 verweigerte er auf dem Reichstag zu Worms den Widerruf und wurde geächtet. Auf der Wartburg übersetzte er das Neue Testament ins Deutsche.'],
 ['1524/25','Bauernkrieg','Bauern in Süd- und Mitteldeutschland forderten unter Berufung auf die Bibel weniger Abgaben und das Ende der Leibeigenschaft (Zwölf Artikel). Die Fürsten schlugen den Aufstand blutig nieder, Luther stellte sich auf ihre Seite. Thomas Müntzer wurde hingerichtet.'],
 ['1555','Augsburger Religionsfriede','Nach Kriegen zwischen Kaiser und protestantischen Fürsten wurde vereinbart: Der Landesherr bestimmt die Konfession seiner Untertanen („cuius regio, eius religio“). Katholiken und Lutheraner waren gleichberechtigt, Calvinisten noch nicht. Die konfessionelle Spaltung Deutschlands war damit festgeschrieben.'],
 ['1618–1648','Dreißigjähriger Krieg','Ausgelöst durch den Prager Fenstersturz 1618, begann er als Konflikt zwischen katholischen und protestantischen Ständen. Bald kämpften auch Dänemark, Schweden und Frankreich um Macht in Europa. Söldnerheere verwüsteten Deutschland; in manchen Regionen starb mehr als ein Drittel der Menschen.'],
 ['1648','Westfälischer Friede','In Münster und Osnabrück wurde der Krieg beendet. Calvinisten wurden anerkannt, die Reichsfürsten erhielten fast volle Souveränität, Schweiz und Niederlande schieden aus dem Reich aus. Der Friede gilt als Beginn einer Ordnung gleichberechtigter souveräner Staaten.'],
 ['1661–1715','Absolutismus unter Ludwig XIV.','Der „Sonnenkönig“ regierte Frankreich, ohne die Ständeversammlung einzuberufen, und berief sich auf das Gottesgnadentum. Er baute Schloss Versailles, ein stehendes Heer und eine zentrale Verwaltung auf. Sein Minister Colbert förderte mit dem Merkantilismus Exporte und Manufakturen, um den Staat reich zu machen.'],
 ['1740–1786','Aufgeklärter Absolutismus in Preußen','Friedrich II. („der Große“) sah sich als „erster Diener des Staates“. Er schaffte die Folter weitgehend ab und förderte religiöse Toleranz, blieb aber Alleinherrscher. In Kriegen gegen Österreich gewann er Schlesien; Preußen stieg zur Großmacht auf.']
])}`,
qs:[
 {q:'Was kritisierte Luther 1517 mit seinen 95 Thesen vor allem?',o:['Die Kreuzzüge','Den Ablasshandel','Den Buchdruck','Die Leibeigenschaft'],a:1,e:'Der Freikauf von Sündenstrafen widersprach für ihn der Gnade Gottes.'},
 {q:'Was bedeutet „cuius regio, eius religio“?',o:['Jeder wählt seinen Glauben frei','Der Landesherr bestimmt die Konfession','Der Papst bestimmt den König','Religion ist Privatsache'],a:1,e:'Grundsatz des Augsburger Religionsfriedens 1555.'},
 {t:'n',q:'In welchem Jahr endete der Dreißigjährige Krieg?',a:1648,e:'Westfälischer Friede, ausgehandelt in Münster und Osnabrück.'},
 {q:'Welches Weltbild veröffentlichte Kopernikus 1543?',o:['Die Erde ist eine Scheibe','Die Erde kreist um die Sonne','Die Sonne kreist um die Erde','Die Erde steht still im Zentrum'],a:1,e:'Heliozentrisches Weltbild; Galilei bestätigte es mit dem Fernrohr.'},
 {q:'Wo erfand Gutenberg den Buchdruck mit beweglichen Lettern?',o:['Wittenberg','Mainz','Nürnberg','Venedig'],a:1,e:'Um 1450 in Mainz.'},
 {q:'Welcher Begriff passt zur Wirtschaftspolitik Ludwigs XIV.?',o:['Freihandel','Merkantilismus','Sozialismus','Liberalismus'],a:1,e:'Minister Colbert: Exporte und Manufakturen fördern, Importe begrenzen.'},
 {q:'Was löste den Dreißigjährigen Krieg aus?',o:['Luthers Thesen','Der Prager Fenstersturz','Der Bauernkrieg','Der Fall Konstantinopels'],a:1,e:'1618 in Prag.'},
 {q:'Wie verstand Friedrich II. von Preußen seine Rolle?',o:['Als von Gott eingesetzter Sonnenkönig','Als „erster Diener des Staates“','Als gewählter Präsident','Als Vasall des Kaisers'],a:1,e:'Aufgeklärter Absolutismus: Reformen von oben, aber Alleinherrschaft.'},
 {q:'Was bedeutet Renaissance?',o:['Reformation','Wiedergeburt (der Antike)','Neuer Glaube','Entdeckung'],a:1,e:'Der Mensch rückt in den Mittelpunkt (Humanismus).'},
 {s:1,q:'Erkläre dir selbst: Warum gilt der Westfälische Friede als Beginn der modernen Staatenordnung?',e:'Staaten erkannten sich als souverän und gleichberechtigt an, unabhängig von Konfession; Konflikte wurden auf einem Kongress verhandelt; Kaiser und Papst verloren übergeordneten Anspruch.'}
]});

B440.add({id:'ge4',t:'Aufklärung und Revolutionen (1680–1815)',src:'Abiturstoff Geschichte/Politik · Überblick',
merke:[
 'Aufklärung: Vernunft statt Tradition; Kant (1784): „Ausgang aus der selbstverschuldeten Unmündigkeit“',
 'Locke (1689): Naturrechte Leben, Freiheit, Eigentum; Widerstandsrecht gegen Herrscher',
 'Montesquieu (1748): Gewaltenteilung; Rousseau (1762): Volkssouveränität',
 '1776 Unabhängigkeitserklärung der USA; 1787 US-Verfassung',
 '1789 Französische Revolution: Bastille (14. Juli), Menschen- und Bürgerrechte',
 'Napoleon: Kaiser 1804, Code civil, Ende des Reiches 1806; Wiener Kongress 1814/15'
],
txt:`<p class="intro">Die Aufklärer stellten die Vernunft über Tradition und kirchliche Autorität. Sie entwickelten Ideen von Menschenrechten, Volkssouveränität und Gewaltenteilung, die in der amerikanischen und der Französischen Revolution erstmals Wirklichkeit wurden.</p>
<h4>Ablauf</h4>
${T([
 ['1651','Hobbes: Leviathan','Thomas Hobbes erlebte den englischen Bürgerkrieg und beschrieb den Naturzustand als „Krieg aller gegen alle“. Um zu überleben, übertragen die Menschen per Gesellschaftsvertrag alle Macht an einen starken Herrscher. Damit begründete er Herrschaft erstmals nicht mit Gott, sondern mit dem Interesse der Menschen.'],
 ['1689','Bill of Rights und Locke','Nach der „Glorious Revolution“ (1688) musste das englische Königspaar die Rechte des Parlaments anerkennen – Beginn der konstitutionellen Monarchie. John Locke schrieb, jeder Mensch habe von Natur aus Rechte auf Leben, Freiheit und Eigentum. Der Staat ist nur dazu da, sie zu schützen; verletzt der Herrscher sie, darf das Volk ihn absetzen (Widerstandsrecht).'],
 ['1748','Montesquieu: Vom Geist der Gesetze','Der französische Adlige forderte, die Staatsgewalt aufzuteilen: Gesetzgebung (Legislative), Ausführung (Exekutive) und Rechtsprechung (Judikative). Die Gewalten sollen sich gegenseitig kontrollieren, damit niemand Macht missbrauchen kann. Vorbild war ihm England.'],
 ['1762','Rousseau: Gesellschaftsvertrag','Jean-Jacques Rousseau sah die Souveränität beim Volk. Gesetze sollen dem Gemeinwillen (volonté générale) entsprechen, der mehr ist als die Summe der Einzelinteressen. Er bevorzugte direkte Demokratie und beeinflusste besonders die radikale Phase der Französischen Revolution.'],
 ['1784','Kant: Was ist Aufklärung?','Immanuel Kant definierte Aufklärung als „Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit“. Sein Leitsatz: „Habe Mut, dich deines eigenen Verstandes zu bedienen!“ Unmündig ist man nicht aus Dummheit, sondern aus Bequemlichkeit und Feigheit.'],
 ['1776','Amerikanische Unabhängigkeit','Die 13 britischen Kolonien protestierten gegen Steuern ohne Mitsprache („No taxation without representation“, Boston Tea Party 1773). Am 4. Juli 1776 erklärten sie ihre Unabhängigkeit; Thomas Jefferson formulierte darin unveräußerliche Rechte auf Leben, Freiheit und Streben nach Glück – Lockes Ideen. Nach dem Unabhängigkeitskrieg trat 1787 die Verfassung mit Gewaltenteilung in Kraft; George Washington wurde erster Präsident.'],
 ['1789','Beginn der Französischen Revolution','Frankreich war hoch verschuldet; König Ludwig XVI. berief die Generalstände ein. Der Dritte Stand erklärte sich zur Nationalversammlung. Am 14. Juli stürmten Pariser die Bastille. Im August wurden Adelsprivilegien abgeschafft und die Erklärung der Menschen- und Bürgerrechte verkündet (Freiheit, Gleichheit, Eigentum, Volkssouveränität).'],
 ['1792–1794','Republik und Schreckensherrschaft','1792 wurde Frankreich Republik, 1793 der König hingerichtet. Die Jakobiner unter Robespierre regierten mit Terror; Tausende starben unter der Guillotine. 1794 wurde Robespierre selbst gestürzt und hingerichtet.'],
 ['1799–1815','Napoleon','General Napoleon Bonaparte übernahm 1799 per Staatsstreich die Macht und krönte sich 1804 zum Kaiser. Sein Code civil schrieb Gleichheit vor dem Gesetz und Eigentum fest. Unter seinem Druck endete 1806 das Heilige Römische Reich; in Preußen folgten Reformen (Bauernbefreiung, Städteordnung). Nach dem gescheiterten Russlandfeldzug 1812 und der Völkerschlacht bei Leipzig 1813 wurde er besiegt, endgültig 1815 bei Waterloo.'],
 ['1814/15','Wiener Kongress','Unter Leitung des österreichischen Staatskanzlers Metternich ordneten die Siegermächte Europa neu. Ziele waren Restauration der alten Fürstenherrschaft und ein Gleichgewicht der Mächte. Statt eines deutschen Nationalstaats entstand der Deutsche Bund aus 39 Einzelstaaten.']
])}`,
qs:[
 {q:'Welche drei Naturrechte nennt John Locke?',o:['Freiheit, Gleichheit, Brüderlichkeit','Leben, Freiheit, Eigentum','Arbeit, Bildung, Wohnung','Glaube, Liebe, Hoffnung'],a:1,e:'Der Staat soll sie schützen; tut er es nicht, hat das Volk ein Widerstandsrecht.'},
 {q:'Wer forderte die Teilung in Legislative, Exekutive und Judikative?',o:['Rousseau','Montesquieu','Hobbes','Kant'],a:1,e:'„Vom Geist der Gesetze“, 1748.'},
 {q:'Wie beschrieb Hobbes den Naturzustand?',o:['Als friedliches Paradies','Als „Krieg aller gegen alle“','Als Herrschaft der Vernunft','Als Demokratie'],a:1,e:'Deshalb sollten die Menschen die Macht einem starken Herrscher übertragen.'},
 {q:'Was bedeutet Rousseaus „volonté générale“?',o:['Wille des Königs','Gemeinwille des Volkes','Mehrheit im Parlament','Wille Gottes'],a:1,e:'Gesetze sollen dem Gemeinwillen entsprechen – Grundlage der Volkssouveränität.'},
 {q:'Wie definierte Kant Aufklärung?',o:['Als Glaube an Gott','Als Ausgang aus der selbstverschuldeten Unmündigkeit','Als Revolution gegen den König','Als wissenschaftliche Methode'],a:1,e:'„Habe Mut, dich deines eigenen Verstandes zu bedienen!“'},
 {t:'n',q:'In welchem Jahr erklärten die USA ihre Unabhängigkeit?',a:1776,e:'4. Juli 1776; Verfasser Thomas Jefferson.'},
 {q:'Was geschah am 14. Juli 1789?',o:['Hinrichtung Ludwigs XVI.','Sturm auf die Bastille','Kaiserkrönung Napoleons','Erklärung der Republik'],a:1,e:'Heute französischer Nationalfeiertag.'},
 {q:'Wer führte die Schreckensherrschaft der Jakobiner?',o:['Napoleon','Robespierre','Ludwig XVI.','Metternich'],a:1,e:'1793/94; 1794 wurde er selbst hingerichtet.'},
 {q:'Was schrieb Napoleons Code civil fest?',o:['Adelsprivilegien','Gleichheit vor dem Gesetz und Eigentum','Die Leibeigenschaft','Das Gottesgnadentum'],a:1,e:'Er wirkte in vielen Ländern Europas nach.'},
 {q:'Was entstand 1815 auf dem Wiener Kongress statt eines deutschen Nationalstaats?',o:['Das Kaiserreich','Der Deutsche Bund','Der Norddeutsche Bund','Die Weimarer Republik'],a:1,e:'Lockerer Bund von 39 Staaten unter Führung Österreichs (Metternich).'},
 {s:1,q:'Erkläre dir selbst: Welche Ideen der Aufklärer findest du im Grundgesetz wieder?',e:'Lockes Rechte → Grundrechte (Art. 2, 14); Montesquieu → Gewaltenteilung (Art. 20); Rousseau/Volkssouveränität → „Alle Staatsgewalt geht vom Volke aus“; Kants Menschenwürde → Art. 1.'}
]});

B440.add({id:'ge5',t:'19. Jahrhundert: Industrialisierung, 1848, Kaiserreich',src:'Abiturstoff Geschichte · Überblick',
merke:[
 'Industrialisierung ab ca. 1760 in England (Dampfmaschine, Textil), in Deutschland ab ca. 1835 (Eisenbahn)',
 'Soziale Frage: Elend der Arbeiter → Gewerkschaften, SPD, Marx (Kommunistisches Manifest 1848)',
 '1832 Hambacher Fest; 1848/49 Revolution und Paulskirchenparlament scheitern',
 '1871 Reichsgründung in Versailles nach drei Einigungskriegen; Bismarck Reichskanzler',
 'Bismarcks Sozialversicherung (ab 1883) und Sozialistengesetz (1878)',
 'Wilhelm II. ab 1888: „Weltpolitik“, Flottenbau, Kolonien'
],
txt:`<p class="intro">Im 19. Jahrhundert veränderte die Industrialisierung Arbeit und Gesellschaft grundlegend. Politisch rangen Liberale und Nationalbewegung um Einheit und Freiheit. Die Einheit kam 1871 „von oben“ durch Preußen – ohne parlamentarische Regierung.</p>
<h4>Ablauf</h4>
${T([
 ['ab ca. 1760','Industrielle Revolution in England','James Watt verbesserte 1769 die Dampfmaschine, Spinn- und Webmaschinen ersetzten Handarbeit. England hatte Kohle, Kapital aus dem Handel und große Märkte. Fabriken entstanden, Menschen zogen vom Land in die Städte (Urbanisierung).'],
 ['1832','Hambacher Fest','Rund 30.000 Menschen forderten auf dem Hambacher Schloss nationale Einheit, Freiheit und Volkssouveränität. Die Farben Schwarz-Rot-Gold wurden zum Symbol der Bewegung. Der Deutsche Bund reagierte mit verschärfter Zensur.'],
 ['1835','Erste deutsche Eisenbahn','Zwischen Nürnberg und Fürth fuhr die erste Eisenbahn. Ab 1834 erleichterte der Deutsche Zollverein unter preußischer Führung den Handel. Eisenbahn, Kohle und Stahl (Ruhrgebiet) wurden zum Motor der deutschen Industrialisierung.'],
 ['1848','Kommunistisches Manifest','Karl Marx und Friedrich Engels beschrieben die Geschichte als Klassenkampf zwischen Besitzenden (Bourgeoisie) und Arbeitern (Proletariat). Die Arbeiter sollten die Herrschaft übernehmen und Privateigentum an Produktionsmitteln abschaffen. Das Werk wurde später Grundlage des Kommunismus.'],
 ['1848/49','Märzrevolution und Paulskirche','Nach Aufständen in vielen Staaten tagte ab Mai 1848 die erste frei gewählte Nationalversammlung in der Frankfurter Paulskirche. Sie beschloss Grundrechte und eine Verfassung mit einem Kaiser an der Spitze (kleindeutsche Lösung ohne Österreich). Der preußische König Friedrich Wilhelm IV. lehnte die Kaiserkrone 1849 ab; die Revolution wurde niedergeschlagen.'],
 ['19. Jh.','Die soziale Frage','Arbeiter hatten 14–16-Stunden-Tage, Kinderarbeit war verbreitet, es gab keine Absicherung bei Krankheit oder Alter. Antworten kamen von Gewerkschaften, von der Arbeiterpartei (1875 Vorläufer der SPD), von Kirchen (z. B. Kolping) und einzelnen Unternehmern (Krupp, Werkswohnungen). Später reagierte auch der Staat.'],
 ['1862–1871','Bismarck und die Einigungskriege','Otto von Bismarck wurde 1862 preußischer Ministerpräsident; Einheit sollte „durch Eisen und Blut“ entstehen. Preußen gewann Kriege gegen Dänemark (1864), Österreich (1866) und Frankreich (1870/71). Österreich blieb damit außerhalb Deutschlands.'],
 ['18.1.1871','Reichsgründung','Im Spiegelsaal von Versailles wurde Wilhelm I. zum Deutschen Kaiser ausgerufen. Das Kaiserreich war ein Bundesstaat mit einem Reichstag, der nach allgemeinem Männerwahlrecht gewählt wurde. Der Reichskanzler war aber nur dem Kaiser verantwortlich, nicht dem Parlament.'],
 ['1878 / 1883','Sozialistengesetz und Sozialversicherung','Bismarck verbot sozialdemokratische Vereine und Zeitungen (bis 1890). Zugleich führte er die Krankenversicherung (1883), die Unfallversicherung (1884) und die Alters- und Invaliditätsversicherung (1889) ein. Diese „Zuckerbrot und Peitsche“-Politik sollte Arbeiter an den Staat binden – und schuf den Grundstein des Sozialstaats.'],
 ['1888–1914','Wilhelm II. und Weltpolitik','Kaiser Wilhelm II. entließ Bismarck 1890 und verlangte einen „Platz an der Sonne“. Deutschland baute eine große Kriegsflotte und erwarb Kolonien in Afrika und im Pazifik. In Deutsch-Südwestafrika (heute Namibia) verübten deutsche Truppen 1904–1908 einen Völkermord an Herero und Nama. Das Wettrüsten mit Großbritannien verschärfte die Spannungen vor dem Ersten Weltkrieg.']
])}`,
qs:[
 {q:'Wo begann die Industrielle Revolution?',o:['Deutschland','Frankreich','England','USA'],a:2,e:'Ab ca. 1760; Kohle, Kapital und Märkte waren vorhanden.'},
 {q:'Wofür steht das Hambacher Fest 1832?',o:['Reichsgründung','Forderung nach Einheit und Freiheit, Schwarz-Rot-Gold','Beginn der Industrialisierung','Gründung der SPD'],a:1,e:'Rund 30.000 Teilnehmer; der Deutsche Bund verschärfte danach die Zensur.'},
 {q:'Zwischen welchen Städten fuhr 1835 die erste deutsche Eisenbahn?',o:['Berlin–Potsdam','Nürnberg–Fürth','Leipzig–Dresden','Köln–Bonn'],a:1,e:'Eisenbahn, Kohle und Stahl wurden Motor der Industrialisierung.'},
 {q:'Wie beschrieben Marx und Engels die Geschichte?',o:['Als Fortschritt der Vernunft','Als Geschichte von Klassenkämpfen','Als Wille Gottes','Als Kreislauf'],a:1,e:'Bourgeoisie gegen Proletariat; Kommunistisches Manifest 1848.'},
 {q:'Warum scheiterte die Paulskirchenverfassung?',o:['Österreich lehnte sie ab','Der preußische König lehnte die Kaiserkrone ab','Die Abgeordneten konnten sich nicht einigen','Frankreich griff an'],a:1,e:'Friedrich Wilhelm IV. 1849; danach wurde die Revolution niedergeschlagen.'},
 {q:'Was war die „soziale Frage“?',o:['Frage nach der deutschen Einheit','Elend und fehlende Absicherung der Arbeiter','Streit um das Frauenwahlrecht','Konflikt der Konfessionen'],a:1,e:'Lange Arbeitszeiten, Kinderarbeit, keine Absicherung bei Krankheit und Alter.'},
 {t:'n',q:'In welchem Jahr wurde das Deutsche Kaiserreich gegründet?',a:1871,e:'18. Januar 1871 im Spiegelsaal von Versailles.'},
 {q:'Wem war der Reichskanzler im Kaiserreich verantwortlich?',o:['Dem Reichstag','Dem Kaiser','Dem Volk','Dem Bundesrat'],a:1,e:'Deshalb war das Kaiserreich keine parlamentarische Monarchie.'},
 {q:'Welche Versicherung führte Bismarck 1883 als erste ein?',o:['Arbeitslosenversicherung','Krankenversicherung','Pflegeversicherung','Rentenversicherung'],a:1,e:'1884 Unfall-, 1889 Alters- und Invaliditätsversicherung. Arbeitslosen- (1927) und Pflegeversicherung (1995) kamen später.'},
 {s:1,q:'Erkläre dir selbst: Warum nennt man Bismarcks Politik gegenüber den Arbeitern „Zuckerbrot und Peitsche“?',e:'Peitsche: Sozialistengesetz verbot SPD-Vereine und Zeitungen. Zuckerbrot: Sozialversicherungen sollten Arbeiter absichern und so von der Sozialdemokratie weg und an den Staat binden.'}
]});
})();
