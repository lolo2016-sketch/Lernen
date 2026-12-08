// Rechenaufgabe – Aufbau siehe Vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cDav',part:'Baubetrieb',t:'Rechnen: Wasserhaltung (Davidenkoff)',src:'Übung Wasserhaltung',ex:{k:2.4e-4,H:2.5,T:6,L1:50,L2:35,m:1.1,nn:1.9},
gen(){return{k:pick([1e-4,2.4e-4,5e-4]),H:pick([2,2.5,3]),T:pick([1.5,6,8]),L1:pick([40,50,60]),L2:pick([20,30,35]),m:pick([0.9,1.1,1.3]),nn:pick([1.7,1.9,2.0])}},
sol(p){const R=3000*p.H*Math.sqrt(p.k),t=p.T>p.H?p.H:p.T,q=p.k*p.H**2*((1+t/p.H)*p.m+p.L1/R*(1+t/p.H*p.nn));return{g:`k = ${String(p.k).replace('.',',')} m/s, H = ${n(p.H)} m, T = ${n(p.T)} m, L₁ = ${p.L1} m, L₂ = ${p.L2} m; aus den Diagrammen abgelesen: m = ${n(p.m)}, n = ${n(p.nn)}.`,s:[
['Reichweite R',R,'m','3000 · H · √k'],['t',t,'m','t = H wenn T > H, sonst t = T'],['L₁/R',p.L1/R,'–',''],['Zufluss q',q*1000,'l/s','k·H²·[(1+t/H)·m + L₁/R·(1+t/H·n)] (in l/s)'],['Zufluss q',q*3600,'m³/h','· 3600']]}}});
}
