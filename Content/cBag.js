// Rechenaufgabe – Aufbau siehe Vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cBag',part:'Baubetrieb',t:'Rechnen: Baggerleistung & Aushubdauer',src:'Übung Erdbau',ex:{V:1.5,fL:0.96,g:'2 (mittel)',n:180,w:180,f1:0.9,fz:0.6,fzt:'häufiges Umsetzen',M:10000},
gen(){const g=pick([[0.99,'1 (leicht)',190],[0.96,'2 (mittel)',180],[0.86,'3 (schwer)',172]]),w=pick([[90,1.0],[135,0.94],[180,0.9]]),z=pick([[0.82,'Entleeren auf Halde'],[0.76,'Entleeren in Lkw'],[0.6,'häufiges Umsetzen']]);return{V:pick([1,1.25,1.5,2]),fL:g[0],g:g[1],n:g[2],w:w[0],f1:w[1],fz:z[0],fzt:z[1],M:pick([6000,8000,10000,12000,15000])}},
sol(p){const VN=p.V*p.fL,QG=VN*p.n,Qt=QG*p.f1,QN=Qt*p.fz,T=p.M/QN;return{g:`Hydraulikbagger mit Tieflöffel, V = ${n(p.V)} m³, Bodengruppe ${p.g} (f_L = ${n(p.fL)}), Spielzahl n_G = ${p.n} 1/h, Schwenkwinkel ${p.w}° (f₁ = ${n(p.f1)}), sonst f = 1,0, f_z = ${n(p.fz)} (${p.fzt}), Aushub ${n(p.M,0)} fm³, 8 h/Arbeitstag.`,s:[
['Nutzinhalt V_N',VN,'fm³',`V · f_L = ${n(p.V)} · ${n(p.fL)}`],['Grundleistung Q_G',QG,'fm³/h',`V_N · n_G`],['Technische Leistung Q_t',Qt,'fm³/h',`Q_G · f₁`],['Nutzleistung Q_N',QN,'fm³/h',`Q_t · f_z`],['Dauer',T,'h',`Menge / Q_N`],['Arbeitstage',T/8,'AT','Dauer / 8 h']]}}});
}
