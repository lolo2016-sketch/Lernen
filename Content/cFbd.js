// Rechenaufgabe – Aufbau siehe vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cFbd',part:'Baubetrieb',t:'Rechnen: Steiggeschwindigkeit & Betondisposition',src:'Übung SB 1',ex:{k:'F3',b:14,c:18,s:40,Te:12,Tr:15,tE:5,K:1,L:10,D:0.3,H:6,Vf:6},
gen(){const k=pick([['F2',10,19,0.053],['F3',14,18,0.077],['F4',17,17,0.14]]),tE=pick([5,7,10]);return{k:k[0],b:k[1],c:k[2],s:pick([40,45,50,60]),Te:pick([10,12,15]),Tr:15,tE,K:1+k[3]*(tE-5),L:pick([8,10,12]),D:pick([0.25,0.3]),H:pick([3,4,6]),Vf:pick([6,8])}},
sol(p){const f=1+0.03*Math.max(0,p.Tr-p.Te),v=(p.s/(f*p.K)-p.c)/p.b,Q=v*p.L*p.D,V=p.L*p.D*p.H;return{g:`Wand L = ${p.L} m, D = ${n(p.D)} m, H = ${p.H} m; Schalung zul. σ_hk,max = ${p.s} kN/m²; Konsistenz ${p.k} (${p.b}·v + ${p.c})·K₁; t_E = ${p.tE} h; T_Einbau = ${p.Te} °C, T_Ref = ${p.Tr} °C; Fahrmischer ${p.Vf} m³.`,s:[
['K₁',p.K,'–','allgemeine Formel Tab. 2'],['Temperaturfaktor',f,'–','1 + 0,03 · (T_Ref − T_Einbau)'],['zul. Steiggeschwindigkeit v',v,'m/h',`(σ / (Faktor·K₁) − ${p.c}) / ${p.b}`],['Druckhöhe h_s',p.s/25,'m','σ / 25'],['Betonierleistung',Q,'m³/h','v · L · D'],['Betonmenge',V,'m³','L · D · H'],['Fahrzeuge',Math.ceil(V/p.Vf-1e-9),'Stk.','V / Fahrzeugvolumen, aufrunden',1],['Takt',p.Vf/Q*60,'min','Fahrzeugvolumen / Leistung · 60'],['Fülldauer',p.H/v,'h','H / v']]}}});
}
