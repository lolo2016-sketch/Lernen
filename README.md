# Lerntrainer

Lern-App (PWA) für **Geografie**, **Allgemeinwissen** (Abiturniveau), **Politik** (Stand 7.12.2026), **Baubetrieb 1** und **Investitionsbewertung** (B440, HTW Dresden).
Läuft im Browser, lässt sich auf dem Handy installieren und funktioniert offline.

## Was die App kann

- **Nur Fragen** (Reiter Training oder „Nur Fragen ▸“ neben jeder Kategorie): ohne Lerntext üben – nach Kategorie, Thema, nur falsche, fällige oder neue Fragen.
- **Lernzeit** (⏱ oben): zählt aktive Zeit, Tagesziel einstellbar; dort auch **Erinnerungen** als wiederkehrender Kalendertermin (.ics).
- **Übersicht** (Knopf oben): Prozent, Turm und alle Fächer.
- **Fächer** oben umschalten; der Fortschritt in Prozent und der „Turm“ beziehen sich auf das gewählte Fach.
- **Heute:** fällige Wiederholungen, nächstes neues Thema, eine Rechenaufgabe, Lernkalender, Selbsteinschätzung, Prüfungstermin mit Tempo-Empfehlung.
- **Themen:** alle Themen mit Fortschritt und nächstem Wiederholungstermin; geplante Themen als Platzhalter.
- **Training:** Mix-Training (gemischt, Fälliges zuerst) und Probeklausur (Rückmeldung erst am Ende).
- **Methode:** Erklärung der Lernmethoden, Fortschritt übertragen, zurücksetzen.

### Lernablauf

| Inhalt | Ablauf |
| --- | --- |
| Theoriethema | Vorab raten → Lesen (mit Lernzielen) → Aus dem Kopf aufschreiben → Abruffragen |
| Rechenaufgabe | A Musterlösung → B zweite Hälfte selbst → C neue Zufallszahlen, alles selbst |
| Geografie-Region | Vorab raten (Flaggen) → Entdecken (Karte + Lernkarten, Hauptstädte verdeckbar) → Üben (Hauptstadt tippen, Flagge, Lage auf der Karte – gemischt, Fehler kommen wieder) |

Jede Frage durchläuft einen Wiederholungsplan (10 min → 1 → 3 → 7 → 16 → 35 Tage). Vor jeder Antwort kann man „geraten / unsicher / sicher“ wählen; richtig Geratenes zählt nicht als gelernt.

## Ordnerstruktur

```
index.html              Grundgerüst und Design
app.js                  Programmlogik (muss für neue Themen nicht geändert werden)
sw.js                   Offline-Funktion
manifest.webmanifest    App-Name, Icon, Farben
Content/registry.js     ← Liste aller Fächer und Themen (hier neue Themen eintragen)
Content/*.js            ein Thema pro Datei (Theorie oder Rechnen)
Content/geo/laender.js  Länder, Hauptstädte, Regionen, Merkhilfen
Content/geo/karte.js    Kartendaten (erzeugt, nicht von Hand ändern)
flags/                  Flaggen als SVG (flag-icons, MIT-Lizenz)
icons/                  App-Icons
Vorlagen/               Vorlagen für neue Themen (werden nicht geladen)
```

## Auf GitHub veröffentlichen

1. Auf github.com ein neues **öffentliches** Repository anlegen, z. B. `lerntrainer`.
2. **Add file → Upload files** → den gesamten Inhalt dieses Ordners hineinziehen (Ordner `content`, `flags`, `icons`, `vorlagen` und die Datei `.nojekyll` mitnehmen) → **Commit changes**.
   Tipp: Bei vielen Dateien ist GitHub Desktop oder `git push` bequemer.
3. **Settings → Pages** → Source **Deploy from a branch**, Branch **main**, Ordner **/ (root)** → **Save**.
4. Nach 1–2 Minuten: `https://DEIN-NAME.github.io/lerntrainer/`

## Auf dem Handy installieren

- **iPhone (Safari):** Link öffnen → Teilen → **Zum Home-Bildschirm**
- **Android (Chrome):** Link öffnen → Menü ⋮ → **App installieren**

## Neue Themen hinzufügen

**Theoriethema**
1. `Vorlagen/thema-vorlage.js` nach `Content/` kopieren, umbenennen (z. B. `Content/beton.js`) und ausfüllen.
2. In `Content/registry.js` eintragen: `{ id: 'beton', fach: 'bau', file: 'Content/beton.js' },`
   Für die geplanten Themen gibt es dort schon Platzhalter – die Zeile mit `geplant:` einfach ersetzen.

**Rechenaufgabe**: genauso mit `Vorlagen/rechnen-vorlage.js`.

**Gruppen**: Mit `grp: '…'` in einem Registry-Eintrag legst du fest, unter welcher Zwischenüberschrift ein Thema erscheint. Eine Datei darf mehrere Themen enthalten (siehe `Content/aw/`).

**Politik aktuell halten**: Personalien stehen in `Content/pol/*.js` mit Stand-Datum. Bei Wechseln (z. B. Bundespräsidentin ab Februar 2027, neue SPD-Spitze) einfach Tabelle und Fragen dort anpassen.

**Neues Fach**: in `Content/registry.js` bei `B440.faecher` ergänzen, z. B. `{ id: 'bwl', t: 'BWL', sub: 'Grundlagen' }`, und Themen mit `fach: 'bwl'` anlegen.

**Neues Land / Merkhilfe**: in `Content/geo/laender.js` eine Zeile ergänzen bzw. das Feld `tip` ändern; Flagge als `flags/<iso>.svg` ablegen (Quelle: github.com/lipis/flag-icons).

Updates: geänderte Dateien hochladen – die App lädt Neues beim Öffnen im Hintergrund und zeigt es beim **nächsten** Start. Eine Versionsnummer muss nicht gepflegt werden.

## Hinweise

- Der Fortschritt wird nur im Browser des jeweiligen Geräts gespeichert. Übertragen: **Methode → Fortschritt kopieren** und auf dem anderen Gerät **einfügen**. Fortschritt aus der ersten App-Version wird automatisch übernommen, wenn sie unter derselben Adresse lief.
- Lokal testen: im Ordner `python3 -m http.server` ausführen, dann `http://localhost:8000` öffnen.

## Lizenzen der Daten

- Flaggen: [flag-icons](https://github.com/lipis/flag-icons) – MIT
- Karte: Natural Earth über [world-atlas](https://github.com/topojson/world-atlas) – ISC; vereinfacht
