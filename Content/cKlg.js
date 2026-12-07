// Rechenaufgabe – Aufbau siehe vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cKlg',part:'Baubetrieb',t:'Rechnen: Treppenhaus – Mengen & Kletterschalung',src:'Übung SB 2',ex:{H:28,a:5.5,b:3.5,d:0.25,nT:8,Mo:371.2,Hs:3.1},
gen(){return{H:pick([21,24,28,31]),a:pick([5,5.5,6]),b:pick([3.5,4]),d:0.25,nT:pick([6,8,10]),Mo:pick([300,371.2,420]),Hs:3.1}},
sol(p){const Tu=2.01*1.01*p.d,V=p.H*p.d*(2*(p.a-2*p.d)+2*p.b)-p.nT*Tu,S=p.H*(2*p.a+2*p.b)+p.H*(2*(p.a-2*p.d)+2*(p.b-2*p.d)),Lb=Math.ceil(p.nT*(2.01*p.d*2+1.01*p.d)),u=Math.round(p.H/p.Hs),w=(p.Mo+Lb*1.1+41.1*u)/S;return{g:`Kern H = ${p.H} m, außen ${n(p.a)} × ${n(p.b)} m, Wand d = ${n(p.d)} m, ${p.nT} Türen 1,01 × 2,01 m (Öffnung < 2,5 m² → bei Schalung nicht abziehen). Kletterschalung: Montage ${n(p.Mo)} h, Laibung 1,1 h/m², Ein-/Ausschalen 41,1 h/Einsatz, Schalhöhe 3,10 m.`,s:[
['Beton',V,'m³','H·d·(2(a−2d) + 2b) − Türen·2,01·1,01·d'],['Bewehrung (0,1 t/m³)',V*0.1,'t','V · 0,1'],['Wandschalung',S,'m²','außen + innen'],['Türlaibungen',Lb,'m²','Türen·(2,01·d·2 + 1,01·d), aufrunden',1],['Umsetzvorgänge',u,'Stk.','H / 3,10 (gerundet)',1],['Aufwandswert Schalung',w,'h/m²','(Montage + Laibung·1,1 + 41,1·Einsätze)/Fläche']]}}});
}
