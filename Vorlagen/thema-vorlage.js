// =====================================================================
// VORLAGE: Theoriethema
// 1. Datei nach Content/ kopieren, z. B. Content/beton.js
// 2. id eindeutig wählen (hier 'beton') und unten ausfüllen
// 3. In Content/registry.js eintragen:  { id: 'beton', fach: 'bau', file: 'Content/beton.js' },
//    (einen vorhandenen Platzhalter mit gleicher id einfach ersetzen)
//
// Lerntipps beim Schreiben (so wirkt das Thema am besten):
//  - Text kurz halten: 1 Bildschirm, Fakten in Tabellen, Formeln in <div class="f">…</div>
//  - "merke": 4–7 Kernaussagen. Sie stehen vor dem Text als Lernziel und dienen danach
//    zum Abgleich beim "Aus dem Kopf aufschreiben".
//  - 5–8 Fragen. Die ersten zwei Auswahlfragen werden auch als "Vorab raten" genutzt.
//  - Jede Erklärung (e) sagt WARUM die Antwort stimmt, nicht nur WAS richtig ist.
//  - Gute falsche Antworten sind typische Verwechslungen, keine Scherzantworten.
//  - Mindestens eine Rechenfrage (t:'n') und eine Selbsterklärung (s:1) pro Thema.
// =====================================================================
B440.add({
  id: 'beton',                       // eindeutig, nur Buchstaben/Ziffern
  t: 'Betonarbeiten',                // Titel
  src: 'VL Block 4, Teil 3',         // Quelle (Folien, Übung, Norm)
  merke: [
    'Kernaussage 1',
    'Kernaussage 2',
    'Kernaussage 3'
  ],
  txt: `
<p>Einleitender Absatz mit der wichtigsten Aussage zuerst.</p>
<h4>Zwischenüberschrift</h4>
<table>
  <tr><th>Begriff</th><td>Erklärung</td></tr>
  <tr><th>Begriff</th><td>Erklärung</td></tr>
</table>
<div class="f">Formel = a · b</div>`,
  qs: [
    // Auswahlfrage: o = Antworten, a = Index der richtigen (0 = erste)
    { q: 'Frage?', o: ['Antwort A', 'Antwort B', 'Antwort C'], a: 1, e: 'Warum B stimmt.' },
    { q: 'Zweite Frage?', o: ['…', '…', '…', '…'], a: 0, e: '…' },
    // Rechenfrage: Zahl als a, Einheit als u (Toleranz 2 %)
    { t: 'n', q: 'Rechne: …?', a: 12.5, u: 'm³/h', e: 'Rechenweg …' },
    // Selbsterklärung: s:1, e = Musterantwort
    { s: 1, q: 'Erkläre dir selbst: Warum …?', e: 'Musterantwort …' }
  ]
});
