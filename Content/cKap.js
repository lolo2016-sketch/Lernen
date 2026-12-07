// Rechenaufgabe – Aufbau siehe vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cKap',part:'Investitionsbewertung',t:'Rechnen: Kapitalwert mit und ohne Preisänderung',src:'Ü-04',ex:{A0:62166,Z:6356.79,i:0.025,T:20,j:0.05},
gen(){return{A0:pick([40000,62166,80000]),Z:pick([4000,5000,6356.79,7500]),i:pick([0.02,0.025,0.03,0.04]),T:pick([15,20,25]),j:pick([0.02,0.03,0.05])}},
sol(p){const q=1+p.i,RBF=(1-q**-p.T)/p.i,K=-p.A0+p.Z*RBF,D=Math.abs(p.i-p.j)<1e-9?p.T/q:(1-((1+p.j)/q)**p.T)/(p.i-p.j),K2=-p.A0+p.Z*D;return{g:`Investition A₀ = ${n(p.A0,0)} €, Einsparung im 1. Jahr Z₁ = ${n(p.Z)} €/a, i = ${n(p.i*100)} %, T = ${p.T} a, Preissteigerung j = ${n(p.j*100)} % ab Jahr 2.`,s:[
['RBF',RBF,'a','(1 − (1+i)^−T)/i'],['Kapitalwert ohne Preisänderung',K,'€','−A₀ + Z·RBF'],['Annuität ohne Preisänderung',K/RBF,'€/a','K · a'],['DynRBF',D,'a','(1 − ((1+j)/(1+i))^T)/(i − j)'],['Kapitalwert mit Preisänderung',K2,'€','−A₀ + Z₁·DynRBF']]}}});
}
