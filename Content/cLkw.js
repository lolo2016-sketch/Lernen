// Rechenaufgabe – Aufbau siehe vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cLkw',part:'Baubetrieb',t:'Rechnen: Muldenkipper & Fahrzeuganzahl',src:'Übung Erdbau',ex:{Vg:15,fA:0.79,fF:1.08,G:23,rho:1.71,Qt:350,l:2,vL:12,vE:22,tw:2},
gen(){return{Vg:pick([10,12,15,18]),fA:pick([0.79,0.88,0.84]),fF:pick([1.05,1.08,1.12]),G:pick([18,20,23,25]),rho:pick([1.71,1.72,1.73]),Qt:pick([250,300,350]),l:pick([1,1.5,2,3]),vL:pick([10,12,15]),vE:pick([20,22,25]),tw:2}},
sol(p){const V1=p.Vg*p.fA*p.fF,V2=p.G/p.rho,VN=Math.min(V1,V2),tB=VN/p.Qt*60,tFB=p.l/p.vL*60,tFE=p.l/p.vE*60,Tu=tB+tFB+tFE+p.tw,Q=VN*60/Tu,z=Math.ceil(p.Qt/Q-1e-9);return{g:`Mulde geh. ${n(p.Vg)} m³, f_A = ${n(p.fA)}, f_F = ${n(p.fF)}, Nutzlast ${p.G} t, Lagerungsdichte ρ_n = ${n(p.rho)} t/m³ (pro fm³), Bagger Q_tL = ${p.Qt} fm³/h, Strecke ${n(p.l)} km, v_Last ${p.vL} km/h, v_Leer ${p.vE} km/h, Entladen + Wechsel ${p.tw} min.`,s:[
['V_N nach Volumen',V1,'fm³','V · f_A · f_F'],['V_N nach Nutzlast',V2,'fm³','G_N / ρ_n'],['Nutzladung V_N (Minimum)',VN,'fm³','kleinerer Wert'],['Beladezeit t_B',tB,'min','V_N / Q_tL · 60'],['Fahrt beladen',tFB,'min','l / v_Last · 60'],['Fahrt leer',tFE,'min','l / v_Leer · 60'],['Umlaufzeit T_u',Tu,'min','Summe inkl. Entladen/Wechsel'],['Leistung je Fahrzeug',Q,'fm³/h','V_N · 60 / T_u'],['Anzahl Fahrzeuge',z,'Stk.','Q_tL / Q_FZ, aufrunden',1]]}}});
}
