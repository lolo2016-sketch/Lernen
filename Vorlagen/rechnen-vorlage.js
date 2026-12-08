// =====================================================================
// VORLAGE: Rechenaufgabe mit drei Stufen
//   A = Musterlösung mit den Zahlen aus "ex"
//   B = erste Hälfte der Schritte gegeben, Rest selbst rechnen
//   C = neue Zufallszahlen aus "gen()", alles selbst rechnen
// 1. Nach Content/ kopieren, z. B. Content/cPumpe.js
// 2. In Content/registry.js eintragen: { id: 'cPumpe', fach: 'bau', file: 'Content/cPumpe.js' },
//
// Tipps:
//  - "ex" = Zahlen der Übung aus der Vorlesung (Musterlösung soll mit der Übung übereinstimmen)
//  - gen() nur realistische Kombinationen erzeugen (pick aus festen Listen ist am sichersten)
//  - Jeder Schritt: [Bezeichnung, Wert, Einheit, Rechenweg, exakt?, Nachkommastellen]
//    exakt = 1 für Stückzahlen (z. B. Anzahl Fahrzeuge), sonst 2 % Toleranz
// =====================================================================
{
const { pick, n } = B440.h;
B440.add({
  id: 'cPumpe',
  t: 'Rechnen: Betonförderung & Pumpenleistung',
  src: 'Übung …',
  ex: { V: 120, Q: 30, Vf: 8 },                       // Zahlen der Musterlösung
  gen() {                                              // neue Zahlen für Stufe C
    return { V: pick([80, 120, 160]), Q: pick([20, 30, 40]), Vf: pick([6, 8, 9]) };
  },
  sol(p) {
    const T = p.V / p.Q, nF = Math.ceil(p.V / p.Vf), takt = p.Vf / p.Q * 60;
    return {
      g: `Betonmenge ${n(p.V)} m³, Pumpenleistung ${p.Q} m³/h, Fahrmischer ${p.Vf} m³.`,
      s: [
        ['Betonierdauer', T, 'h', 'V / Q'],
        ['Anzahl Fahrmischerladungen', nF, 'Stk.', 'V / V_FM, aufrunden', 1],
        ['Takt der Fahrmischer', takt, 'min', 'V_FM / Q · 60']
      ]
    };
  }
});
}
