// =====================================================================
// THEMENLISTE – hier wird festgelegt, welche Fächer und Themen die App zeigt.
//
// Neues Thema hinzufügen:
//   1. Datei aus Vorlagen/ kopieren (thema-vorlage.js oder rechnen-vorlage.js),
//      nach Content/ legen und ausfüllen. Die id in der Datei muss eindeutig sein.
//   2. Hier in B440.registry eine Zeile mit {id, fach, file} ergänzen
//      (oder einen Platzhalter {…, geplant:'…'} durch die file-Angabe ersetzen).
//   3. Fertig – die App lädt die Datei beim nächsten Öffnen.
//
// Neues Fach: in B440.faecher eintragen und Themen mit fach:'<id>' anlegen.
// Reihenfolge hier = Reihenfolge in der App (Lernpfad).
// =====================================================================

B440.faecher = [
  { id: 'geo', t: 'Geografie',              sub: 'Länder, Hauptstädte, Flaggen und Lage' },
  { id: 'aw',  t: 'Allgemeinwissen',        sub: 'Abiturniveau – Sprachen, Gesellschaft, MINT, Kultur' },
  { id: 'pol', t: 'Politik',                sub: 'Ämter, Parteien, Programme, Köpfe – Stand 7.12.2026' },
  { id: 'bau', t: 'Baubetrieb 1',           sub: 'B440 · Erdbau, Baugruben, Stahlbetonbau' },
  { id: 'inv', t: 'Investitionsbewertung',  sub: 'B440 · Prof. Krimmling' }
];

B440.registry = [
  // ---------- Geografie: Kartenmodule (Daten in Content/geo/) ----------
  { id: 'g-eu-w',   fach: 'geo', kind: 'geo', region: 'eu-w' },
  { id: 'g-eu-n',   fach: 'geo', kind: 'geo', region: 'eu-n' },
  { id: 'g-eu-s',   fach: 'geo', kind: 'geo', region: 'eu-s' },
  { id: 'g-eu-o',   fach: 'geo', kind: 'geo', region: 'eu-o' },
  { id: 'g-eu-sueo',fach: 'geo', kind: 'geo', region: 'eu-sueo' },
  { id: 'g-as-v1',  fach: 'geo', kind: 'geo', region: 'as-v1' },
  { id: 'g-as-v2',  fach: 'geo', kind: 'geo', region: 'as-v2' },
  { id: 'g-as-z',   fach: 'geo', kind: 'geo', region: 'as-z' },
  { id: 'g-as-o',   fach: 'geo', kind: 'geo', region: 'as-o' },
  { id: 'g-as-so',  fach: 'geo', kind: 'geo', region: 'as-so' },
  { id: 'g-af-n',   fach: 'geo', kind: 'geo', region: 'af-n' },
  { id: 'g-af-w1',  fach: 'geo', kind: 'geo', region: 'af-w1' },
  { id: 'g-af-w2',  fach: 'geo', kind: 'geo', region: 'af-w2' },
  { id: 'g-af-z',   fach: 'geo', kind: 'geo', region: 'af-z' },
  { id: 'g-af-o',   fach: 'geo', kind: 'geo', region: 'af-o' },
  { id: 'g-af-s',   fach: 'geo', kind: 'geo', region: 'af-s' },
  { id: 'g-am-n',   fach: 'geo', kind: 'geo', region: 'am-n' },
  { id: 'g-am-m',   fach: 'geo', kind: 'geo', region: 'am-m' },
  { id: 'g-am-k',   fach: 'geo', kind: 'geo', region: 'am-k' },
  { id: 'g-am-s',   fach: 'geo', kind: 'geo', region: 'am-s' },
  { id: 'g-oz',     fach: 'geo', kind: 'geo', region: 'oz' },
  { id: 'g-dach',   fach: 'geo', t: 'Deutschland: Bundesländer & Landeshauptstädte', kind: 'theorie', geplant: '16 Länder, Hauptstädte, Lage auf der Karte' },
  { id: 'g-fluss',  fach: 'geo', t: 'Flüsse, Gebirge & Meere', kind: 'theorie', geplant: 'Große Ströme, Gebirgszüge, Ozeane und Randmeere' },

  // ---------- Allgemeinwissen (grp = Gruppe in der Themenansicht) ----------
  { id: 'awDeu', fach: 'aw', grp: 'Sprachen & Literatur', file: 'Content/aw/sprachen.js' },
  { id: 'awEng', fach: 'aw', grp: 'Sprachen & Literatur', file: 'Content/aw/sprachen.js' },
  { id: 'awGes1',fach: 'aw', grp: 'Gesellschaft',         file: 'Content/aw/gesellschaft.js' },
  { id: 'awGes2',fach: 'aw', grp: 'Gesellschaft',         file: 'Content/aw/gesellschaft.js' },
  { id: 'awWirt',fach: 'aw', grp: 'Gesellschaft',         file: 'Content/aw/gesellschaft.js' },
  { id: 'awErd', fach: 'aw', grp: 'Gesellschaft',         file: 'Content/aw/gesellschaft.js' },
  { id: 'awMat', fach: 'aw', grp: 'Mathematik & Naturwissenschaften', file: 'Content/aw/mint.js' },
  { id: 'awPhy', fach: 'aw', grp: 'Mathematik & Naturwissenschaften', file: 'Content/aw/mint.js' },
  { id: 'awChe', fach: 'aw', grp: 'Mathematik & Naturwissenschaften', file: 'Content/aw/mint.js' },
  { id: 'awBio', fach: 'aw', grp: 'Mathematik & Naturwissenschaften', file: 'Content/aw/mint.js' },
  { id: 'awInf', fach: 'aw', grp: 'Mathematik & Naturwissenschaften', file: 'Content/aw/mint.js' },
  { id: 'awPhi', fach: 'aw', grp: 'Kultur & Denken', file: 'Content/aw/kultur.js' },
  { id: 'awKun', fach: 'aw', grp: 'Kultur & Denken', file: 'Content/aw/kultur.js' },
  { id: 'awFra', fach: 'aw', grp: 'Sprachen & Literatur', t: 'Französisch / Latein', kind: 'theorie', geplant: 'Grundgrammatik, wichtige Wendungen, Fremdwörter aus dem Latein' },
  { id: 'awSpo', fach: 'aw', grp: 'Kultur & Denken', t: 'Sport & Gesundheit', kind: 'theorie', geplant: 'Trainingslehre, Ernährung, Olympische Spiele' },

  // ---------- Politik (Stand 7.12.2026 – bei Personalwechseln Datei anpassen) ----------
  { id: 'polStaat', fach: 'pol', grp: 'Staat & Ämter',  file: 'Content/pol/staat.js' },
  { id: 'polReg',   fach: 'pol', grp: 'Staat & Ämter',  file: 'Content/pol/regierung.js' },
  { id: 'polLand',  fach: 'pol', grp: 'Staat & Ämter',  file: 'Content/pol/laender.js' },
  { id: 'polInt',   fach: 'pol', grp: 'Staat & Ämter',  file: 'Content/pol/international.js' },
  { id: 'polPart',  fach: 'pol', grp: 'Parteien & Positionen', file: 'Content/pol/parteien.js' },
  { id: 'polProg',  fach: 'pol', grp: 'Parteien & Positionen', file: 'Content/pol/programme.js' },
  { id: 'polPers',  fach: 'pol', grp: 'Parteien & Positionen', file: 'Content/pol/personen.js' },
  { id: 'polWahl27',fach: 'pol', grp: 'Parteien & Positionen', t: 'Bundespräsidentenwahl & SPD-Spitze 2027', kind: 'theorie', geplant: 'Nach dem 30.1.2027 und dem SPD-Parteitag ergänzen' },
  { id: 'polKom',   fach: 'pol', grp: 'Staat & Ämter', t: 'Kommunalpolitik', kind: 'theorie', geplant: 'Gemeinderat, Bürgermeister, Kreistag, Bürgerbeteiligung' },

  // ---------- Baubetrieb 1: Theorie ----------
  { id: 'bw',  fach: 'bau', file: 'Content/bw.js' },
  { id: 'pb',  fach: 'bau', file: 'Content/pb.js' },
  { id: 'eb',  fach: 'bau', file: 'Content/eb.js' },
  { id: 'bg',  fach: 'bau', file: 'Content/bg.js' },
  { id: 'sb',  fach: 'bau', file: 'Content/sb.js' },
  { id: 'fd',  fach: 'bau', file: 'Content/fd.js' },
  { id: 'beton',   fach: 'bau', t: 'Betonarbeiten', kind: 'theorie', geplant: 'Transport, Fördern (Kübel, Pumpe), Einbauen, Verdichten, Nachbehandlung' },
  { id: 'ft',      fach: 'bau', t: 'Fertigteilbau', kind: 'theorie', geplant: 'Fertigteilarten, Transport, Montage, Kranauswahl' },
  { id: 'logistik',fach: 'bau', t: 'Baulogistik & Baustelleneinrichtung', kind: 'theorie', geplant: 'BE-Plan, Krane, Lager- und Verkehrsflächen, Logistikkonzepte' },
  { id: 'ablauf',  fach: 'bau', t: 'Bauablaufplanung', kind: 'theorie', geplant: 'Balkenplan, Netzplan, Taktplanung, kritischer Weg' },
  // ---------- Baubetrieb 1: Rechnen ----------
  { id: 'cBag', fach: 'bau', file: 'Content/cBag.js' },
  { id: 'cLkw', fach: 'bau', file: 'Content/cLkw.js' },
  { id: 'cVol', fach: 'bau', file: 'Content/cVol.js' },
  { id: 'cDav', fach: 'bau', file: 'Content/cDav.js' },
  { id: 'cFbd', fach: 'bau', file: 'Content/cFbd.js' },
  { id: 'cAnk', fach: 'bau', file: 'Content/cAnk.js' },
  { id: 'cDec', fach: 'bau', file: 'Content/cDec.js' },
  { id: 'cKlg', fach: 'bau', file: 'Content/cKlg.js' },
  { id: 'cPumpe', fach: 'bau', t: 'Rechnen: Betonförderung & Pumpenleistung', kind: 'rechnen', geplant: 'Förderleistung, Fahrmischer-Takt, Einbaudauer' },
  { id: 'cKran',  fach: 'bau', t: 'Rechnen: Kranauswahl', kind: 'rechnen', geplant: 'Lastmoment, Ausladung, Spielzeiten' },
  { id: 'cNetz',  fach: 'bau', t: 'Rechnen: Netzplan', kind: 'rechnen', geplant: 'Vorwärts-/Rückwärtsrechnung, Puffer, kritischer Weg' },

  // ---------- Investitionsbewertung ----------
  { id: 'ib',   fach: 'inv', file: 'Content/ib.js' },
  { id: 'iv',   fach: 'inv', file: 'Content/iv.js' },
  { id: 'istat',fach: 'inv', t: 'Statische Verfahren', kind: 'theorie', geplant: 'Kosten-, Gewinn-, Rentabilitätsvergleich, statische Amortisation' },
  { id: 'cFin', fach: 'inv', file: 'Content/cFin.js' },
  { id: 'cKap', fach: 'inv', file: 'Content/cKap.js' },
  { id: 'cDae', fach: 'inv', file: 'Content/cDae.js' },
  { id: 'cAmort', fach: 'inv', t: 'Rechnen: Amortisation & Kostenvergleich', kind: 'rechnen', geplant: 'Statische und dynamische Amortisationsdauer' }
];

// Zusätzlich geladene Datendateien (z. B. für Geografie)
B440.daten = ['Content/geo/laender.js', 'Content/geo/karte.js'];
