// Theoriethema – Aufbau siehe vorlagen/thema-vorlage.js
B440.add({id:'ib',part:'Investitionsbewertung',t:'Grundlagen & Finanzmathematik',merke:["wirtschaftlich = Vermögen des Investors steigt", "Zahlungsreihe: A₀ in t = 0, Z_t in t = 1…T", "Aufzinsen (1+i)^T, Abzinsen (1+i)^−T", "RBF = (1 − (1+i)^−T)/i, a = 1/RBF", "Annuitätendarlehen: Zins sinkt, Tilgung steigt", "idealer Finanzmarkt: ein Kalkulationszins"],src:'VL Krimmling 1–4',txt:`
<p>Eine Investition ist <b>wirtschaftlich, wenn sie das Vermögen des Investors erhöht</b>. Sie wird als <b>Zahlungsreihe</b> dargestellt: t = 0 Investition A₀, t = 1…T Folgezahlungen Z_t = E_t − A_t (Periode 1 Jahr). Weil T mehrere Jahre umfasst, wirkt der Zins. T so kurz wie sinnvoll wählen (Lebensdauer der Hauptkomponenten, Darlehenslaufzeit). <b>Idealer Finanzmarkt:</b> ein Kalkulationszins i für Anlage und Kredit.</p>
<div class="f">Aufzinsen Z_T = Z₀·(1+i)^T   ·   Abzinsen Z₀ = Z_T·(1+i)^−T</div>
<p>Einfacher Zins = Z₀·i·T; Zinseszinseffekt = Endwert − Z₀ − einfacher Zins. Wechselnde Zinsen werden multipliziert (Reihenfolge egal).</p>
<div class="f">RBF = (1 − (1+i)^−T) / i   ·   a = 1/RBF   ·   EWF = ((1+i)^T − 1) / i</div>
<p>Barwert gleicher Zahlungen = Z·RBF; Endwert = Z·EWF; Annuität = Barwert·a. <b>Annuitätendarlehen:</b> AN = DL₀·a jedes Jahr gleich; Zins = Restschuld·i, Tilgung = AN − Zins (wächst mit Faktor 1+i); Gesamtzinsen = T·AN − DL₀.</p>`,
qs:[
{q:'Was bedeutet Abzinsen?',o:['zukünftigen Wert einer heutigen Zahlung bestimmen','heutigen Wert einer zukünftigen Zahlung bestimmen','Zinsen vom Kapital abziehen'],a:1,e:'Abzinsen = Barwert bilden: Z₀ = Z_T·(1+i)^−T.'},
{t:'n',q:'10.000 € in 5 Jahren, i = 3 %. Barwert in €?',a:8626,u:'€',e:'10.000 · 1,03⁻⁵ = 8.626 €.'},
{t:'n',q:'Rentenbarwertfaktor für i = 5 %, T = 5 a?',a:4.3295,u:'a',e:'(1 − 1,05⁻⁵)/0,05 = 4,33 a.'},
{q:'Wie verhält sich die Tilgung beim Annuitätendarlehen über die Laufzeit?',o:['bleibt gleich','sinkt','steigt (Faktor 1+i pro Jahr)'],a:2,e:'Zinsanteil sinkt mit der Restschuld, die Annuität bleibt gleich → Tilgung steigt.'},
{t:'n',q:'500.000 € werden 5 Jahre zu 4 % angelegt. Zinseszinseffekt in €?',a:8326,u:'€',e:'Endwert 608.326 € − 500.000 € − einfacher Zins 100.000 € = 8.326 €.'},
{q:'Was gilt im Modell des idealen Finanzmarkts?',o:['Eigen- und Fremdkapitalzins unterscheiden sich','ein einheitlicher Kalkulationszins für Anlage und Kredit','keine Zinsen'],a:1,e:'i_EK = i_FK = i, beliebige Beträge zu i anlegbar und leihbar.'},
{s:1,q:'Erkläre dir selbst: Warum ist der Annuitätsfaktor der Kehrwert des Rentenbarwertfaktors?',e:'RBF macht aus T gleichen Zahlungen einen heutigen Betrag. Der Annuitätsfaktor macht umgekehrt aus einem heutigen Betrag T gleiche Zahlungen – deshalb a = 1/RBF.'}]});
