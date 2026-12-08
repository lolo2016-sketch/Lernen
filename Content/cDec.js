// Rechenaufgabe – Aufbau siehe Vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cDec',part:'Baubetrieb',t:'Rechnen: Deckenschalung (Flexschalung)',src:'Übung SB 1',ex:{B:9.2,L:12.15,q:11.22,aj:2.45,aS:0.75,H:2.8},
gen(){const d=pick([[20,7.0,2.93],[25,8.3,2.73],[30,9.66,2.57],[35,11.22,2.45]]);return{B:pick([7.5,8.6,9.2,10.4]),L:pick([10.5,12.15,14]),q:d[1],aj:d[2],aS:pick([0.75,0.8,1.0]),H:pick([2.6,2.8,3.0])}},
sol(p){const nF=Math.ceil((p.B-0.3)/p.aj-1e-9),aj=(p.B-0.3)/nF,St=Math.ceil((p.L-0.3)/p.aS-1e-9)+1,A=aj*p.aS;return{g:`Raum ${n(p.B)} m × ${n(p.L)} m (Jochträger längs), lichte Höhe ${n(p.H)} m; Tabelle: Gesamtlast q = ${n(p.q)} kN/m², max. a_j = ${n(p.aj)} m; gewählt a_St = ${n(p.aS)} m (zulässig laut Tabelle); Randabstand 0,15 m je Seite; Platte 21 mm, Träger H20 (0,20 m).`,s:[
['Felder quer',nF,'Stk.','(B − 0,30)/a_j,max aufrunden',1],['Jochträgerabstand a_j',aj,'m','(B − 0,30)/Felder'],['Stützen je Reihe',St,'Stk.','(L − 0,30)/a_St aufrunden + 1',1],['Einflussfläche',A,'m²','a_j · a_St'],['Stützenlast F',A*p.q,'kN','q · A'],['Stützenlänge',p.H-0.021-0.4,'m','H − 0,021 − 2 · 0,20']]}}});
}
