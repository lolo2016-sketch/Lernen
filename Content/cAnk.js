// Rechenaufgabe – Aufbau siehe Vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cAnk',part:'Baubetrieb',t:'Rechnen: Einseitige Wandschalung – Anker',src:'Übung SB 1',ex:{s:40,H:6,a:2.55,F:150,nA:2},
gen(){return{s:pick([30,40,50]),H:pick([4,5,6]),a:pick([2.2,2.55,3]),F:pick([90,150,250]),nA:2}},
sol(p){const hs=p.s/25,F1=p.s*hs/2,z1=p.H-2*hs/3,F2=p.s*(p.H-hs),z2=(p.H-hs)/2,R=F1+F2,e=(F1*z1+F2*z2)/R,V=R*e/p.a,Z=Math.hypot(R,V);return{g:`Einseitige Wand H = ${p.H} m, σ_hk,max = ${p.s} kN/m² (h_E > H, Druck über die ganze Höhe), Spindelabstand Bock a = ${n(p.a)} m, je Bock ${p.nA} Anker mit zul F = ${p.F} kN.`,s:[
['h_s',hs,'m','σ / γ_c'],['Dreieck F₁',F1,'kN/m','σ · h_s / 2'],['Hebel z₁ über Fuß',z1,'m','H − 2/3 · h_s'],['Rechteck F₂',F2,'kN/m','σ · (H − h_s)'],['Hebel z₂',z2,'m','(H − h_s)/2'],['Resultierende R',R,'kN/m','F₁ + F₂'],['Lage e',e,'m','(F₁z₁ + F₂z₂)/R'],['Vertikalanteil V',V,'kN/m','R · e / a'],['Ankerkraft Z',Z,'kN/m','√(R² + V²)'],['max. Bockabstand',p.nA*p.F/Z,'m','n · zul F / Z']]}}});
}
