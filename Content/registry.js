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

  // ---------- Allgemeinwissen (grp = Unterkategorie in der Themenansicht; eine Datei kann mehrere Einheiten enthalten) ----------
  { id: 'ge1', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte1.js' },
  { id: 'ge2', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte1.js' },
  { id: 'ge3', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte1.js' },
  { id: 'ge4', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte1.js' },
  { id: 'ge5', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte1.js' },
  { id: 'ge6', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte2.js' },
  { id: 'ge7', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte2.js' },
  { id: 'ge8', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte2.js' },
  { id: 'ge9', fach: 'aw', grp: 'Geschichte', file: 'Content/aw/geschichte2.js' },
  { id: 'de1', fach: 'aw', grp: 'Deutsch', file: 'Content/aw/deutsch.js' },
  { id: 'de2', fach: 'aw', grp: 'Deutsch', file: 'Content/aw/deutsch.js' },
  { id: 'de3', fach: 'aw', grp: 'Deutsch', file: 'Content/aw/deutsch.js' },
  { id: 'de4', fach: 'aw', grp: 'Deutsch', file: 'Content/aw/deutsch.js' },
  { id: 'en1', fach: 'aw', grp: 'Englisch', file: 'Content/aw/englisch.js' },
  { id: 'en2', fach: 'aw', grp: 'Englisch', file: 'Content/aw/englisch.js' },
  { id: 'ma1', fach: 'aw', grp: 'Mathematik', file: 'Content/aw/mathe.js' },
  { id: 'ma2', fach: 'aw', grp: 'Mathematik', file: 'Content/aw/mathe.js' },
  { id: 'ma3', fach: 'aw', grp: 'Mathematik', file: 'Content/aw/mathe.js' },
  { id: 'ph1', fach: 'aw', grp: 'Physik', file: 'Content/aw/physik.js' },
  { id: 'ph2', fach: 'aw', grp: 'Physik', file: 'Content/aw/physik.js' },
  { id: 'ph3', fach: 'aw', grp: 'Physik', file: 'Content/aw/physik.js' },
  { id: 'ch1', fach: 'aw', grp: 'Chemie', file: 'Content/aw/chemie.js' },
  { id: 'ch2', fach: 'aw', grp: 'Chemie', file: 'Content/aw/chemie.js' },
  { id: 'ch3', fach: 'aw', grp: 'Chemie', file: 'Content/aw/chemie.js' },
  { id: 'bi1', fach: 'aw', grp: 'Biologie', file: 'Content/aw/biologie.js' },
  { id: 'bi2', fach: 'aw', grp: 'Biologie', file: 'Content/aw/biologie.js' },
  { id: 'bi3', fach: 'aw', grp: 'Biologie', file: 'Content/aw/biologie.js' },
  { id: 'bi4', fach: 'aw', grp: 'Biologie', file: 'Content/aw/biologie.js' },
  { id: 'in1', fach: 'aw', grp: 'Informatik', file: 'Content/aw/informatik.js' },
  { id: 'in2', fach: 'aw', grp: 'Informatik', file: 'Content/aw/informatik.js' },
  { id: 'wi1', fach: 'aw', grp: 'Wirtschaft & Recht', file: 'Content/aw/gesellschaft.js' },
  { id: 'wi2', fach: 'aw', grp: 'Wirtschaft & Recht', file: 'Content/aw/gesellschaft.js' },
  { id: 'er1', fach: 'aw', grp: 'Erdkunde', file: 'Content/aw/gesellschaft.js' },
  { id: 'er2', fach: 'aw', grp: 'Erdkunde', file: 'Content/aw/gesellschaft.js' },
  { id: 'er3', fach: 'aw', grp: 'Erdkunde', file: 'Content/aw/gesellschaft.js' },
  { id: 'phi1', fach: 'aw', grp: 'Philosophie & Religion', file: 'Content/aw/kultur.js' },
  { id: 'phi2', fach: 'aw', grp: 'Philosophie & Religion', file: 'Content/aw/kultur.js' },
  { id: 'phi3', fach: 'aw', grp: 'Philosophie & Religion', file: 'Content/aw/kultur.js' },
  { id: 'rel1', fach: 'aw', grp: 'Philosophie & Religion', file: 'Content/aw/kultur.js' },
  { id: 'ku1', fach: 'aw', grp: 'Kunst & Musik', file: 'Content/aw/kultur.js' },
  { id: 'mu1', fach: 'aw', grp: 'Kunst & Musik', file: 'Content/aw/kultur.js' },
  { id: 'awFra', fach: 'aw', grp: 'Weitere Fächer', t: 'Französisch / Latein', kind: 'theorie', geplant: 'Grundgrammatik, wichtige Wendungen, Fremdwörter aus dem Latein' },
  { id: 'awSpo', fach: 'aw', grp: 'Weitere Fächer', t: 'Sport & Gesundheit', kind: 'theorie', geplant: 'Trainingslehre, Ernährung, Olympische Spiele' },

  // ---------- Politik (Stand 7.12.2026 – bei Personalwechseln die Datei in Content/pol/ anpassen) ----------
  { id: 'po1', fach: 'pol', grp: 'Staat und Verfassung', file: 'Content/pol/staat.js' },
  { id: 'po2', fach: 'pol', grp: 'Staat und Verfassung', file: 'Content/pol/staat.js' },
  { id: 'po3', fach: 'pol', grp: 'Staat und Verfassung', file: 'Content/pol/staat.js' },
  { id: 'po4', fach: 'pol', grp: 'Regierung', file: 'Content/pol/regierung.js' },
  { id: 'po5', fach: 'pol', grp: 'Parteien', file: 'Content/pol/parteien.js' },
  { id: 'po6', fach: 'pol', grp: 'Parteien', file: 'Content/pol/parteien.js' },
  { id: 'po7', fach: 'pol', grp: 'Programme und Köpfe', file: 'Content/pol/programme.js' },
  { id: 'po8', fach: 'pol', grp: 'Programme und Köpfe', file: 'Content/pol/programme.js' },
  { id: 'po9', fach: 'pol', grp: 'Programme und Köpfe', file: 'Content/pol/personen.js' },
  { id: 'po10', fach: 'pol', grp: 'Länder', file: 'Content/pol/laender.js' },
  { id: 'po11', fach: 'pol', grp: 'Europa und Welt', file: 'Content/pol/international.js' },
  { id: 'po12', fach: 'pol', grp: 'Europa und Welt', file: 'Content/pol/international.js' },
  { id: 'polWahl27', fach: 'pol', grp: 'Regierung', t: 'Bundespräsidentenwahl & SPD-Spitze 2027', kind: 'theorie', geplant: 'Nach dem 30.1.2027 und dem SPD-Parteitag ergänzen' },
  { id: 'polKom', fach: 'pol', grp: 'Länder', t: 'Kommunalpolitik', kind: 'theorie', geplant: 'Gemeinderat, Bürgermeister, Kreistag, Bürgerbeteiligung' },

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
