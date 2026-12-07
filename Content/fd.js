// Theoriethema – Aufbau siehe vorlagen/thema-vorlage.js
B440.add({id:'fd',part:'Baubetrieb',t:'Frischbetondruck nach DIN 18218',merke:["Druck hydrostatisch bis h_s, dann konstant bis h_E = v·t_E", "Obergrenze γ_c·H; Bemessung γ_F = 1,5", "F3: (14v + 18)·K₁ ≥ 25", "K₁ = 1 bei t_E = 5 h", "kälter: +3 %/K (F1–F4), +5 %/K (F5–SVB)", "h_s = σ/γ_c"],src:'Übung SB 1, DIN 18218',txt:`
<p>Der Druck steigt hydrostatisch bis zur <b>Druckhöhe h_s</b>, bleibt dann konstant bis <b>h_E = v · t_E</b>. Obergrenze immer γ_c · H. Bemessung: σ_hd = γ_F · σ_hk mit γ_F = 1,5 (ungünstig).</p>
<table><tr><th>F1</th><td>(5v + 21)·K₁ ≥ 25</td></tr><tr><th>F2</th><td>(10v + 19)·K₁ ≥ 25</td></tr><tr><th>F3</th><td>(14v + 18)·K₁ ≥ 25</td></tr><tr><th>F4</th><td>(17v + 17)·K₁ ≥ 25</td></tr><tr><th>F5 / F6 / SVB</th><td>25 + 30 / 38 / 33 · v · K₁ ≥ 30</td></tr></table>
<p><b>K₁</b> (Erstarrungsende t_E): 1,0 bei 5 h; F3 1,40 bei 10 h; allgemein F1 1+0,03(t_E−5), F2 1+0,053(t_E−5), F3 1+0,077(t_E−5), F4 1+0,14(t_E−5), F5–SVB t_E/5.</p>
<p><b>Temperatur:</b> Einbau kälter als T_Ref → +3 %/K (F1–F4, max. 10 K), +5 %/K (F5–SVB, max. 5 K). Wärmer → −3 %/K, max. −30 %. <b>Rohwichte</b> ≠ 25: × K₂ = γ_c/25.</p>
<div class="f">h_s = σ_hk,max / γ_c   ·   v_zul aus σ_zul = (b·v + c)·K₁·(1 + Temp.-Zuschlag)</div>`,
qs:[
{q:'Was ist immer die Obergrenze des Frischbetondrucks?',o:['25 kN/m²','γ_c · H (hydrostatisch)','γ_c · v · t_E'],a:1,e:'Beim Einbau von oben kann der Druck nie größer als der volle hydrostatische Druck werden.'},
{q:'Einbautemperatur 10 °C, Referenz 15 °C, Konsistenz F4. Wie ändert sich σ_hk,max?',o:['−15 %','+15 %','+25 %'],a:1,e:'5 K kälter × 3 %/K = +15 % (F4).'},
{t:'n',q:'F3, t_E = 5 h, keine Temperaturkorrektur, v = 2,0 m/h. σ_hk,max in kN/m²?',a:46,u:'kN/m²',e:'(14 · 2,0 + 18) · 1,0 = 46 kN/m².'},
{t:'n',q:'σ_hk,max = 40 kN/m², γ_c = 25 kN/m³. Hydrostatische Druckhöhe h_s in m?',a:1.6,u:'m',e:'h_s = 40 / 25 = 1,60 m.'},
{q:'K₁ für F3 bei t_E = 10 h?',o:['1,15','1,40','2,00'],a:1,e:'Tabelle 2 DIN 18218: F3, 10 h → 1,40.'},
{s:1,q:'Erkläre dir selbst: Warum erhöht kälterer Beton den Frischbetondruck?',e:'Kälterer Beton erstarrt langsamer. Er bleibt länger flüssig, also steht eine höhere flüssige Säule auf der Schalung – der Druck steigt.'}]});
