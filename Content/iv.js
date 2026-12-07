// Theoriethema – Aufbau siehe vorlagen/thema-vorlage.js
B440.add({id:'iv',part:'Investitionsbewertung',t:'Kapitalwert, Endwert, Annuität, VDI 2067',merke:["statisch (eine Periode) vs. dynamisch (ganze Zahlungsreihe)", "K = −A₀ + Σ Z_t(1+i)^−t; K > 0 wirtschaftlich", "EW = K(1+i)^T, AN = K·a", "Sonderfälle: konstant (RBF) und mit Steigerung (DynRBF)", "VDI 2067: AN = AN_E − (AN_K + AN_V + AN_B + AN_S)", "Investor-Nutznießer-Problem"],src:'VL Krimmling 5–6, Annuitäten, VDI 2067',txt:`
<p><b>Statische (kostenrechnerische) Verfahren:</b> eine Periode, einfaches Zinsmodell, kurze Projekte. <b>Dynamische (finanzmathematische):</b> komplette Zahlungsreihe, lange Laufzeiten; implizit (Unterlassensalternative = Anlage zu i) oder explizit (frei konfigurierbar).</p>
<div class="f">K = −A₀ + Σ Z_t·(1+i)^−t   ·   EW = K·(1+i)^T = VM_I − VM_U   ·   AN = K·a</div>
<p><b>Regeln (prüfungsrelevant):</b> K &gt; 0 / EW &gt; 0 / AN &gt; 0 → wirtschaftlich; bei Varianten die mit dem größten Wert. Varianten gleich lang betrachten.</p>
<p><b>Sonderfall 1</b> konstante Zahlung: K = −A₀ + Z·RBF. <b>Sonderfall 2</b> konstante Steigerung j (Z_t = Z₁·(1+j)^(t−1)): K = −A₀ + Z₁·DynRBF mit</p>
<div class="f">DynRBF = (1 − ((1+j)/(1+i))^T) / (i − j)</div>
<p><b>VDI 2067-1:</b> AN = AN_E − (AN_K + AN_V + AN_B + AN_S): Erlöse, kapitalgebunden (A₀ + Ersatz − Restwert)·a, verbrauchsgebunden (Energie), betriebsgebunden (Wartung, Instandsetzung A₀·(f_Inst + f_W+Insp)), sonstige (Verwaltung, Versicherung). Mit Preisänderung × preisdynamischer Barwertfaktor b.</p>
<p><b>Investor-Nutznießer:</b> Vermieter investiert, Mieter spart Energie; Vermieter erhält nur die Modernisierungsumlage.</p>
<p><b>Energie:</b> U = 1/(R_si + Σd/λ + R_se); ΔQ_h = ΔU·A·F_x·G_t·0,024 kWh/a; Q_E = Q_h/η; Primärenergie = Q_E·f_P; CO₂ = Q_E·0,202 kg/kWh (Erdgas).</p>`,
qs:[
{q:'Eine Investition hat K = −314 €. Bewertung?',o:['wirtschaftlich','nicht wirtschaftlich','nur mit Annuität entscheidbar'],a:1,e:'K < 0 → das Vermögen sinkt gegenüber der Unterlassensalternative.'},
{q:'Was ist die Unterlassensalternative im impliziten Verfahren?',o:['nichts tun und Geld unverzinst halten','Investitionssumme zum Kalkulationszins anlegen','Kredit aufnehmen'],a:1,e:'Implizit: Anlage von A₀ zum Kalkulationszins ist fest eingebaut.'},
{t:'n',q:'A₀ = 62.166 €, Z = 6.356,79 €/a konstant, RBF = 15,589 a. Kapitalwert in €?',a:36931,u:'€',e:'−62.166 + 6.356,79 · 15,589 = 36.931 €.'},
{q:'Welche Annuität enthält die Energiekosten nach VDI 2067?',o:['AN_K','AN_V','AN_B','AN_S'],a:1,e:'Verbrauchsgebundene Annuität AN_V.'},
{t:'n',q:'Kapitalwert K = 10.000 €, Annuitätsfaktor a = 0,0704. Annuität in €/a?',a:704,u:'€/a',e:'AN = K · a = 704 €/a.'},
{q:'Wie hängen Endwert und Kapitalwert zusammen?',o:['EW = K·(1+i)^T','EW = K/(1+i)^T','EW = K·a'],a:0,e:'Der Endwert ist der aufgezinste Kapitalwert.'},
{s:1,q:'Erkläre dir selbst: Warum steigt der Kapitalwert der Dämmung stark, wenn der Energiepreis jährlich um 5 % steigt?',e:'Die Einsparungen wachsen jedes Jahr. Liegt j über i, schrumpft ihr Barwert sogar kaum – der DynRBF (24,8 a) ist deutlich größer als der RBF (15,6 a).'}]});
