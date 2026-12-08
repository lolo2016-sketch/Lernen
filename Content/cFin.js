// Rechenaufgabe – Aufbau siehe Vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cFin',part:'Investitionsbewertung',t:'Rechnen: Finanzmathematik & Darlehen',src:'Ü-02',ex:{Z:100000,i:0.035,T:20},
gen(){return{Z:pick([50000,100000,150000,200000]),i:pick([0.02,0.03,0.035,0.04,0.05]),T:pick([10,15,20,25])}},
sol(p){const q=1+p.i,RBF=(1-q**-p.T)/p.i,a=1/RBF,AN=p.Z*a,Z1=p.Z*p.i,T1=AN-Z1;return{g:`Annuitätendarlehen ${n(p.Z,0)} €, Zins ${n(p.i*100)} %, Laufzeit ${p.T} a.`,s:[
['Rentenbarwertfaktor RBF',RBF,'a','(1 − (1+i)^−T)/i'],['Annuitätsfaktor a',a,'1/a','1/RBF',0,4],['Annuität AN',AN,'€/a','DL₀ · a'],['Zins Jahr 1',Z1,'€','DL₀ · i'],['Tilgung Jahr 1',T1,'€','AN − Zins'],['Tilgung letztes Jahr',AN/q,'€','AN/(1+i)'],['Gesamtzinsen',p.T*AN-p.Z,'€','T·AN − DL₀']]}}});
}
