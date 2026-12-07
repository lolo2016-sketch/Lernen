// Rechenaufgabe – Aufbau siehe vorlagen/rechnen-vorlage.js
{
const {pick,n}=B440.h;
B440.add({id:'cVol',part:'Baubetrieb',t:'Rechnen: Baugrubenvolumen',src:'Übung Baugruben',ex:{a:10,b:5,h:1.73,w:60},
gen(){return{a:pick([8,10,12,15]),b:pick([4,5,6,8]),h:pick([1.5,2,2.5,3]),w:pick([45,60])}},
sol(p){const x=p.h/Math.tan(p.w*Math.PI/180),Au=p.a*p.b,Ao=(p.a+2*x)*(p.b+2*x),Am=(p.a+x)*(p.b+x),Vp=(Ao+Au)/2*p.h,Vx=p.h/6*(Ao+4*Am+Au);return{g:`Rechteckige Baugrube, Sohle ${n(p.a)} m × ${n(p.b)} m, Tiefe ${n(p.h)} m, Böschungswinkel ${p.w}°.`,s:[
['Böschungsbreite x',x,'m','h / tan α'],['Sohlfläche A_u',Au,'m²','a · b'],['Oberfläche A_o',Ao,'m²','(a+2x)(b+2x)'],['Mittelfläche A_m',Am,'m²','(a+x)(b+x)'],['V Prismenformel',Vp,'m³','½(A_o + A_u)·h'],['V Prismatoid (exakt)',Vx,'m³','h/6·(A_o + 4A_m + A_u)'],['Fehler Prismenformel',(Vp/Vx-1)*100,'%','(V_P/V_exakt − 1)·100']]}}});
}
