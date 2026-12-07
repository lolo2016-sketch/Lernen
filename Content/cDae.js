// Rechenaufgabe – Aufbau siehe vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cDae',part:'Investitionsbewertung',t:'Rechnen: Dämmung – Energie, CO₂, Zahlungsreihe',src:'Ü-01, Ü-04',ex:{U1:1.777,U2:0.242,A:956.4,Fx:0.8,Gt:2964,eta:0.92,k:0.07},
gen(){return{U1:pick([1.2,1.5,1.777]),U2:pick([0.2,0.242,0.3]),A:pick([400,650,956.4]),Fx:pick([0.8,1.0]),Gt:pick([2964,3200,3500]),eta:pick([0.9,0.92,0.95]),k:pick([0.07,0.09,0.12])}},
sol(p){const Qh=(p.U1-p.U2)*p.A*p.Fx*p.Gt*0.024,QE=Qh/p.eta;return{g:`U_ist = ${n(p.U1,3)}, U_soll = ${n(p.U2,3)} W/m²K, Fläche ${n(p.A)} m², F_x = ${n(p.Fx)}, G_t = ${p.Gt} Kd/a, η = ${n(p.eta)}, Erdgas ${n(p.k)} €/kWh, f_P = 1,1, CO₂ 0,202 kg/kWh.`,s:[
['Einsparung Nutzwärme ΔQ_h',Qh,'kWh/a','ΔU · A · F_x · G_t · 0,024'],['Einsparung Endenergie ΔQ_E',QE,'kWh/a','ΔQ_h / η'],['Einsparung Primärenergie',QE*1.1,'kWh/a','ΔQ_E · 1,1'],['CO₂-Minderung',QE*0.202,'kg/a','ΔQ_E · 0,202'],['Jährliche Zahlung Z',QE*p.k,'€/a','ΔQ_E · Preis']]}}});
}
