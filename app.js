// =====================================================================
// Lerntrainer – Programmlogik. Inhalte liegen in Content/, nicht hier.
// =====================================================================
(async () => {
const B = window.B440, app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {pick, n} = B.h;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

/* ---------- Dateien laden ---------- */
const LC = {}, load = src => LC[src] || (LC[src] = new Promise(res => { const s = document.createElement('script'); s.src = src; s.onload = () => res(true); s.onerror = () => res(false); document.body.appendChild(s); }));
const failed = new Set();
for (const f of (B.daten || [])) if (!(await load(f))) failed.add(f);
await Promise.all(B.registry.filter(r => r.file).map(async r => { if (!(await load(r.file)) || !B.mods[r.id]) failed.add(r.id); }));

/* ---------- Module aufbauen ---------- */
const G = B.geo || {}, LAND = {}; (G.laender || []).forEach(l => LAND[l.k] = l);
const MODS = B.registry.map(r => {
  if (r.geplant) return {...r, planned: true};
  if (r.kind === 'geo') { const rg = (G.regionen || []).find(x => x.id === r.region) || {t: r.region, kontinent: ''}; return {...r, t: rg.t, src: rg.kontinent, grp: rg.kontinent, countries: (G.laender || []).filter(l => l.r === r.region)}; }
  const m = B.mods[r.id];
  if (!m) return {...r, t: r.t || r.id, planned: true, broken: true, geplant: 'Datei konnte nicht geladen werden: ' + (r.file || '')};
  const kind = m.sol ? 'rechnen' : 'theorie';
  return {...m, ...r, kind, grp: r.grp || m.grp || (kind === 'rechnen' ? 'Rechnen' : 'Theorie')};
});
MODS.forEach(m => { if (m.planned) m.grp = m.grp || (m.kind === 'rechnen' ? 'Rechnen' : (m.fach === 'geo' ? 'Weitere Themen' : 'Theorie')); });
const ACT = MODS.filter(m => !m.planned), byId = id => MODS.find(m => m.id === id);
const itemsOf = m => m.kind === 'theorie' ? m.qs.map((q, i) => m.id + ':' + i) : m.kind === 'rechnen' ? [m.id + ':B', m.id + ':C'] : m.kind === 'geo' ? m.countries.flatMap(c => ['g:' + c.k + ':h', 'g:' + c.k + ':f', 'g:' + c.k + ':l']) : [];
const modOfKey = k => { if (k.startsWith('g:')) { const c = LAND[k.split(':')[1]]; return ACT.find(m => m.kind === 'geo' && m.region === c.r); } return byId(k.split(':')[0]); };

/* ---------- Speicher & Wiederholungsplan (Leitner) ---------- */
const KEY = 'lerntrainer-v2', MIN = 6e4, DAY = 864e5, GAP = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY];
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S) { S = {it: {}, days: {}, cal: {s: [0, 0], u: [0, 0], g: [0, 0]}, exam: {}, fach: 'geo', seen: {}};
  try { const old = JSON.parse(localStorage.getItem('b440-lern-v1')); if (old) for (const k in old) S.it[k] = {b: Math.min(old[k].b + 1, 6), ok: old[k].ok, d: old[k].d, n: 1, w: 0}; } catch (e) {} }
const ensure = () => { S.time = S.time || {}; S.set = Object.assign({days: [1, 2, 3, 4, 5], at: '18:00', goal: 30}, S.set || {}); };
ensure();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
function mark(k, ok, conf) {
  const o = S.it[k] || {b: 0, ok: 0, n: 0, w: 0};
  o.n++;
  if (ok && conf !== 'g') { o.b = Math.min(o.b + 1, 6); o.ok = 1; }
  else if (ok) o.b = Math.max(o.b, 1);
  else { o.b = 1; o.w++; }
  o.d = Date.now() + GAP[o.b]; S.it[k] = o;
  if (conf && S.cal[conf]) { S.cal[conf][1]++; if (ok) S.cal[conf][0]++; }
  const t = today(); S.days[t] = (S.days[t] || 0) + 1; save(); head();
}
const done = k => S.it[k] && S.it[k].ok, firm = k => S.it[k] && S.it[k].b >= 3, due = k => !S.it[k] || S.it[k].d <= Date.now();
const pct = keys => keys.length ? Math.round(100 * keys.filter(done).length / keys.length) : 0;
const modPct = m => pct(itemsOf(m));
const fachMods = f => ACT.filter(m => f === 'alle' || m.fach === f);
const fachKeys = f => fachMods(f).flatMap(itemsOf);
const nextDue = m => { const ds = itemsOf(m).filter(k => S.it[k]).map(k => S.it[k].d); return ds.length ? Math.min(...ds) : null; };

/* ---------- Lernzeit: zählt nur, solange die App sichtbar ist und du in den letzten 2 Minuten etwas getan hast ---------- */
let lastAct = Date.now(); const SES0 = Date.now(); let sesSec = 0;
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(e => addEventListener(e, () => { lastAct = Date.now(); }, {passive: true}));
const fmtMin = sec => { const m = Math.round(sec / 60); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + String(m % 60).padStart(2, '0') + ' min'; };
const timeSum = n => { let t = 0; for (let i = 0; i < n; i++) { const d = new Date(Date.now() - i * DAY); t += S.time[d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')] || 0; } return t; };
const timeAll = () => Object.values(S.time).reduce((a, b) => a + b, 0);
function clock() {
  const t = S.time[today()] || 0, g = S.set.goal * 60, el = document.getElementById('tclk');
  if (el) { el.textContent = S.set.goal ? Math.round(t / 60) + '/' + S.set.goal + ' min' : fmtMin(t); el.parentElement.style.setProperty('--p', g ? Math.min(100, Math.round(100 * t / g)) : 0); el.parentElement.title = 'Lernzeit heute' + (S.set.goal ? ', Tagesziel ' + S.set.goal + ' min' : '') + ' · diese Sitzung ' + fmtMin(sesSec); }
}
setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - lastAct < 120000) { const k = today(); S.time[k] = (S.time[k] || 0) + 10; sesSec += 10; save(); clock(); } }, 10000);

/* ---------- Kopf: Fortschritt ---------- */
const FA = B.faecher;
function head() {
  const f = S.fach, keys = fachKeys(f), fo = FA.find(x => x.id === f);
  document.getElementById('fachchips').innerHTML = FA.map(x => `<button data-f="${x.id}" aria-pressed="${x.id === f}">${esc(x.t)}</button>`).join('') + `<button data-f="alle" aria-pressed="${f === 'alle'}">Alle</button>`;
  document.querySelectorAll('#fachchips button').forEach(b => b.onclick = () => { S.fach = b.dataset.f; save(); head(); render(); });
  const P = pct(keys); document.getElementById('pct').textContent = P + ' %'; document.getElementById('ovp').textContent = P + ' %'; document.getElementById('ovr').style.setProperty('--p', P);
  document.getElementById('ovb').title = (f === 'alle' ? 'Alle Fächer' : fo.t) + ': ' + P + ' % durchgearbeitet';
  document.getElementById('fl').innerHTML = [...FA, {id: 'alle', t: 'Alle Fächer'}].map(x => { const p = pct(fachKeys(x.id)); return `<button data-f="${x.id}" aria-pressed="${x.id === f}"><span>${esc(x.t)}</span><i><b style="width:${p}%"></b></i><span>${p} %</span></button>`; }).join('');
  document.querySelectorAll('#fl button').forEach(b => b.onclick = () => { S.fach = b.dataset.f; save(); head(); render(); });
  document.getElementById('pctl').textContent = (f === 'alle' ? 'aller Fächer' : esc(fo.t)) + ' durchgearbeitet · ' + (keys.length ? Math.round(100 * keys.filter(firm).length / keys.length) : 0) + ' % gefestigt';
  const ms = MODS.filter(m => f === 'alle' || m.fach === f), grps = [...new Set(ms.map(m => f === 'alle' ? FA.find(x => x.id === m.fach).t : m.grp))];
  document.getElementById('bars').innerHTML = grps.map(g => { const gm = ms.filter(m => (f === 'alle' ? FA.find(x => x.id === m.fach).t : m.grp) === g && !m.planned); if (!gm.length) return ''; const p = pct(gm.flatMap(itemsOf)); return `<div class="bar"><span>${esc(g)}</span><i><b style="width:${p}%"></b></i><span>${p} %</span></div>`; }).join('');
  const pl = ms.filter(m => m.planned).length;
  document.getElementById('avail').textContent = pl ? `${ms.length - pl} von ${ms.length} Themen verfügbar – ${pl} in Vorbereitung (zählen ab Freischaltung mit).` : '';
  tower(); clock();
}
function tower() {
  const s = document.getElementById('tower'); if (!s) return;
  const ms = fachMods(S.fach), W = s.clientWidth || 300, H = s.clientHeight || 300, fl = Math.max(ms.length, 1), fh = (H - 46) / fl, bw = Math.min(W * 0.6, 250), x0 = (W - bw) / 2;
  let g = '';
  ms.forEach((m, i) => { const y = H - 24 - (i + 1) * fh, p = modPct(m); g += `<rect x="${x0}" y="${y + 1}" width="${bw}" height="${Math.max(fh - 2, 1)}" fill="#34363b"/><rect x="${x0}" y="${y + 1}" width="${bw * p / 100}" height="${Math.max(fh - 2, 1)}" fill="${p === 100 ? '#ffc21a' : '#b8890f'}"/>`; });
  const top = H - 24 - fl * fh;
  g += `<line x1="${x0 + bw + 16}" y1="${H - 24}" x2="${x0 + bw + 16}" y2="${top - 12}" stroke="#ffc21a" stroke-width="4"/><line x1="${x0 - 28}" y1="${top - 12}" x2="${x0 + bw + 36}" y2="${top - 12}" stroke="#ffc21a" stroke-width="4"/><rect x="0" y="${H - 24}" width="${W}" height="24" fill="#3a3b3f"/>`;
  s.innerHTML = g;
}
new ResizeObserver(tower).observe(document.getElementById('tower'));
const OV = document.getElementById('ov');
document.getElementById('ovb').onclick = () => { head(); OV.showModal(); tower(); };
document.getElementById('ovx').onclick = () => OV.close();
OV.addEventListener('click', e => { const r = OV.getBoundingClientRect(); if (e.target === OV && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) OV.close(); });

/* ---------- Lernzeit & Erinnerungen ---------- */
const ST = document.getElementById('setdlg'), WD = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], ICSD = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
function settings() {
  const z = S.set, d7 = timeSum(7), days7 = (() => { let n = 0; for (let i = 0; i < 7; i++) { const d = new Date(Date.now() - i * DAY); if (S.time[d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')]) n++; } return n; })();
  document.getElementById('stb').innerHTML = `
  <div class="tstat"><div><b>${fmtMin(sesSec)}</b><span>diese Sitzung</span></div><div><b>${fmtMin(S.time[today()] || 0)}</b><span>heute</span></div><div><b>${fmtMin(d7)}</b><span>letzte 7 Tage (${days7} ${days7 === 1 ? 'Tag' : 'Tage'} aktiv)</span></div><div><b>${fmtMin(timeAll())}</b><span>insgesamt</span></div></div>
  <p class="hint">Gezählt wird nur, solange die App offen ist und du in den letzten 2 Minuten etwas getan hast.</p>
  <h3 class="ovs">Tagesziel</h3>
  <div class="stf"><label>Minuten pro Tag <select id="sgoal">${[0, 15, 20, 30, 45, 60, 90].map(v => `<option value="${v}" ${v === z.goal ? 'selected' : ''}>${v ? v + ' min' : 'kein Ziel'}</option>`).join('')}</select></label></div>
  <h3 class="ovs">Erinnerungen</h3>
  <p class="hint" style="margin-top:0">An welchen Tagen und um wie viel Uhr möchtest du erinnert werden?</p>
  <div class="wd" id="swd">${WD.map((w, i) => `<button data-d="${i + 1}" aria-pressed="${z.days.includes(i + 1)}">${w}</button>`).join('')}</div>
  <div class="stf"><label>Uhrzeit <input type="time" id="sat" value="${z.at}"></label></div>
  <div class="row"><button class="btn" id="sics">In den Kalender übernehmen</button></div>
  <p class="hint">Damit bekommst du die Erinnerung zuverlässig als Kalender-Benachrichtigung auf dem Handy – auch wenn die App geschlossen ist. Es wird eine Kalenderdatei erzeugt; öffne sie und tippe auf „Hinzufügen“. Ändern oder löschen kannst du den Termin später in deiner Kalender-App. Wenn du die Zeiten änderst, übernimm die neue Datei und lösche den alten Termin.</p>
  <p class="hint" id="smsg"></p>`;
  document.getElementById('sgoal').onchange = e => { z.goal = +e.target.value; save(); clock(); };
  document.querySelectorAll('#swd button').forEach(b => b.onclick = () => { const d = +b.dataset.d; z.days = z.days.includes(d) ? z.days.filter(x => x !== d) : [...z.days, d].sort(); save(); b.setAttribute('aria-pressed', z.days.includes(d)); });
  document.getElementById('sat').onchange = e => { z.at = e.target.value || '18:00'; save(); };
  document.getElementById('sics').onclick = ics;
}
async function ics() {
  const z = S.set, m = document.getElementById('smsg');
  if (!z.days.length) { m.textContent = 'Wähle mindestens einen Tag.'; return; }
  const [hh, mm] = z.at.split(':').map(Number), st = new Date(); st.setHours(hh, mm, 0, 0);
  while (!z.days.includes((st.getDay() + 6) % 7 + 1) || st < new Date()) st.setDate(st.getDate() + 1);
  const p = n => String(n).padStart(2, '0'), loc = x => x.getFullYear() + p(x.getMonth() + 1) + p(x.getDate()) + 'T' + p(x.getHours()) + p(x.getMinutes()) + '00';
  const now = new Date(), stamp = now.getUTCFullYear() + p(now.getUTCMonth() + 1) + p(now.getUTCDate()) + 'T' + p(now.getUTCHours()) + p(now.getUTCMinutes()) + '00Z';
  const url = location.href.split('#')[0];
  const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Lerntrainer//DE', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    'UID:lerntrainer-' + Date.now() + '@lerntrainer', 'DTSTAMP:' + stamp, 'DTSTART:' + loc(st), 'DURATION:PT' + (z.goal || 30) + 'M',
    'RRULE:FREQ=WEEKLY;BYDAY=' + z.days.map(d => ICSD[d - 1]).join(','), 'SUMMARY:Lernen mit dem Lerntrainer',
    'DESCRIPTION:Zeit zum Lernen' + (z.goal ? ' – Tagesziel ' + z.goal + ' Minuten' : '') + '. ' + url, 'URL:' + url,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Zeit zum Lernen', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const file = new File([txt], 'lerntrainer-erinnerung.ics', {type: 'text/calendar'});
  try { if (navigator.canShare && navigator.canShare({files: [file]})) { await navigator.share({files: [file], title: 'Lern-Erinnerung'}); m.textContent = 'Wähle deine Kalender-App aus.'; return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  m.textContent = 'Datei erstellt – öffne „lerntrainer-erinnerung.ics“ und füge den Termin deinem Kalender hinzu.';
}
const openSettings = () => { settings(); ST.showModal(); };
document.getElementById('tbtn').onclick = openSettings;
document.getElementById('stx').onclick = () => ST.close();
ST.addEventListener('click', e => { const r = ST.getBoundingClientRect(); if (e.target === ST && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) ST.close(); });
const remindNow = () => { const z = S.set, d = new Date(), wd = (d.getDay() + 6) % 7 + 1, [hh, mm] = z.at.split(':').map(Number); return z.days.includes(wd) && d.getHours() * 60 + d.getMinutes() >= hh * 60 + mm && !(S.time[today()] >= 60); };

/* ---------- Karte & Flaggen ---------- */
const flag = k => `<img class="flag" src="flags/${k}.svg" alt="Flagge" loading="lazy">`;
const DOT = new Set('ki tv nr mh fm pw to ws sb vu fj mv sc km mu st cv bh sg mt ad li mc sm va lc vc gd ag kn dm bb bs tt lu cy bn tl qa kw ps'.split(' '));
function mapSvg(reg, hi, tint = []) {
  const K = G.karte; if (!K) return '';
  const D = reg === 'oz' ? K.oz : K.main, vb = D.vb[reg]; if (!vb) return '';
  const [x, y, w, h] = vb, X = x - w * 0.04, Y = y - h * 0.04, Wd = w * 1.08, Hd = h * 1.08;
  const vis = b => !(b[2] < X || b[0] > X + Wd || b[3] < Y || b[1] > Y + Hd);
  let p = `<path class="mbg" d="${D.bg}"/>`, dots = '';
  for (const k in D.p) { const b = D.b[k]; if (!vis(b)) continue; const cls = k === hi ? 'mhi' : tint.includes(k) ? 'mtn' : 'mot';
    if (D.p[k]) p += `<path class="${cls}" data-k="${k}" d="${D.p[k]}"/>`;
    if ((cls !== 'mot') && (DOT.has(k) || b[2] - b[0] < Wd * 0.018 || b[3] - b[1] < Hd * 0.018)) { const c = D.c[k]; dots += `<circle class="${cls}d" data-k="${k}" cx="${c[0]}" cy="${c[1]}" r="${(k === hi ? 0.016 : 0.009) * Wd}"/>`; } }
  return `<svg class="map" viewBox="${X} ${Y} ${Wd} ${Hd}" role="img" aria-label="Karte der Region">${p}${dots}</svg>`;
}

/* ---------- Fragen erzeugen ---------- */
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');
const lev = (a, b) => { const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; };
function distract(c, n = 3) {
  const same = shuffle((G.laender || []).filter(l => l.r === c.r && l.k !== c.k)), cont = shuffle((G.laender || []).filter(l => l.r !== c.r && l.r.slice(0, 2) === c.r.slice(0, 2)));
  return same.concat(cont).slice(0, n);
}
function getQ(k) {
  if (k.startsWith('g:')) {
    const [, iso, t] = k.split(':'), c = LAND[iso], tip = c.tip ? `<br><span class="tip">Merkhilfe: ${esc(c.tip)}</span>` : '';
    const info = `${flag(c.k)} <b>${esc(c.l)}</b> – Hauptstadt <b>${esc(c.h)}</b>${tip}`;
    if (t === 'h') {
      if (Math.random() < 0.7) return {k, type: 'text', ctx: flag(c.k), q: `Wie heißt die Hauptstadt von <b>${esc(c.l)}</b>?`, acc: [c.h, ...c.alt], sol: c.h, e: info};
      const os = shuffle([c, ...distract(c)]); return {k, type: 'mc', q: `<b>${esc(c.h)}</b> ist die Hauptstadt von …`, o: os.map(x => esc(x.l)), a: os.indexOf(c), e: info};
    }
    if (t === 'f') {
      const os = shuffle([c, ...distract(c)]);
      if (Math.random() < 0.6) return {k, type: 'mc', ctx: `<div class="bigflag">${flag(c.k)}</div>`, q: 'Zu welchem Land gehört diese Flagge?', o: os.map(x => esc(x.l)), a: os.indexOf(c), e: info};
      return {k, type: 'mc', q: `Welche Flagge gehört zu <b>${esc(c.l)}</b>?`, o: os.map(x => `<span class="fopt">${flag(x.k)}</span>`), a: os.indexOf(c), grid: 1, e: info};
    }
    const os = shuffle([c, ...distract(c)]);
    return {k, type: 'mc', ctx: mapSvg(c.r, c.k, []), q: 'Welches Land ist auf der Karte markiert?', o: os.map(x => esc(x.l)), a: os.indexOf(c), e: info};
  }
  const [id, i] = k.split(':'), m = byId(id), q = m.qs[+i];
  if (q.s) return {k, type: 'self', q: q.q, e: q.e};
  if (q.t === 'n') return {k, type: 'num', q: q.q, ans: q.a, u: q.u || '', e: q.e, ex: q.ex || (Number.isInteger(q.a) && !q.u)};
  return {k, type: 'mc', q: q.q, o: q.o.map(esc), a: q.a, e: q.e};
}

/* ---------- Eine Frage darstellen und auswerten ---------- */
const parse = v => { v = String(v).trim().replace(/\s/g, ''); if (v.includes(',')) v = v.replace(/\./g, '').replace(',', '.'); return parseFloat(v); };
const near = (x, v, ex) => ex ? Math.round(x) === Math.round(v) : Math.abs(x - v) <= Math.max(Math.abs(v) * 0.02, 0.011);
function qCard(Q, head, opt = {}) {
  const conf = opt.noConf || Q.type === 'self' ? '' : `<div class="conf" role="group" aria-label="Wie sicher bist du?"><span>Vorher: wie sicher?</span><button data-c="g">geraten</button><button data-c="u">unsicher</button><button data-c="s">sicher</button></div>`;
  let body = '';
  if (Q.type === 'mc') body = `<div class="opts${Q.grid ? ' fgrid' : ''}">${Q.o.map((o, j) => `<button class="opt" data-j="${j}">${o}</button>`).join('')}</div>`;
  if (Q.type === 'num') body = `<div class="row"><input class="num" inputmode="decimal" aria-label="Antwort"><span>${esc(Q.u)}</span><button class="btn ck">Prüfen</button></div>`;
  if (Q.type === 'text') body = `<div class="row"><input class="txt" autocomplete="off" autocapitalize="words" aria-label="Antwort"><button class="btn ck">Prüfen</button></div>`;
  if (Q.type === 'self') body = `<textarea class="area" rows="3" placeholder="Erst selbst formulieren …" aria-label="Deine Erklärung"></textarea><button class="btn g sh">Musterantwort zeigen</button>`;
  return `<div class="q" data-k="${Q.k}"><div class="qn">${head}</div>${Q.ctx ? `<div class="ctx">${Q.ctx}</div>` : ''}<p class="qt">${Q.q}</p>${conf}${body}<div class="ans"></div></div>`;
}
function bindCard(el, Q, cb, opt = {}) {
  let conf = null; const ans = el.querySelector('.ans');
  el.querySelectorAll('.conf button').forEach(b => b.onclick = () => { conf = b.dataset.c; el.querySelectorAll('.conf button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  const fin = (ok, extra = '') => {
    if (el.dataset.done) return; el.dataset.done = 1;
    if (!opt.defer) {
      let msg = ok ? (conf === 'g' ? '<b>Richtig geraten.</b> Kommt bald wieder, damit es sitzt.' : '<b>Richtig.</b>') : '<b>Nicht ganz.</b>';
      if (!ok && conf === 's') msg += ' Gerade sichere Fehler merkt man sich nach der Korrektur besonders gut – lies die Lösung genau.';
      ans.innerHTML = `<div class="fb ${ok ? 'r' : 'w'}">${msg} ${extra}<div>${Q.e}</div></div>`;
    } else ans.innerHTML = '<div class="fb">Antwort gespeichert.</div>';
    cb(ok, conf);
  };
  el.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (el.dataset.done) return; const ok = +b.dataset.j === Q.a; if (!opt.defer) { el.querySelectorAll('.opt')[Q.a].classList.add('r'); if (!ok) b.classList.add('w'); } else b.classList.add('sel'); fin(ok); });
  const ck = el.querySelector('.ck');
  if (ck) { const inp = el.querySelector('input'); const go = () => {
    if (Q.type === 'num') { const x = parse(inp.value); if (isNaN(x)) return; fin(near(x, Q.ans, Q.ex), near(x, Q.ans, Q.ex) ? '' : `Lösung: ${Q.ex ? Q.ans : n(Q.ans)} ${esc(Q.u)}.`); }
    else { const v = norm(inp.value); if (!v) return; const acc = Q.acc.map(norm), hit = acc.includes(v), d = Math.min(...acc.map(a => lev(a, v))), L = norm(Q.sol).length, tol = L >= 9 ? 2 : L >= 5 ? 1 : 0;
      if (hit) fin(true); else if (d <= tol) fin(true, `Schreibweise: <b>${esc(Q.sol)}</b>.`); else fin(false, `Lösung: <b>${esc(Q.sol)}</b>.`); } };
    ck.onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go(); }; if (opt.focus) setTimeout(() => inp.focus({preventScroll: true}), 50); }
  const sh = el.querySelector('.sh');
  if (sh) sh.onclick = () => { sh.remove(); ans.innerHTML = `<div class="fb r">${Q.e}</div><p>Wie gut war deine eigene Erklärung?</p><div class="row"><button class="btn" data-ok="1">Hatte ich im Kern</button><button class="btn g" data-ok="0">Noch lückenhaft</button></div>`;
    ans.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => { const ok = b.dataset.ok === '1'; ans.querySelector('.row').outerHTML = '<p class="qn">Gespeichert.</p>'; if (!el.dataset.done) { el.dataset.done = 1; cb(ok, null); } }); };
}

/* ---------- Übungsrunde: eine Frage nach der anderen, Fehler kommen 3 Fragen später wieder ---------- */
function runner(root, keys, o = {}) {
  let q = keys.slice(), i = 0, right = 0, wrong = 0, total = q.length; const log = [];
  const step = () => {
    if (!q.length || (o.max && i >= o.max)) return end();
    const k = q.shift(), Q = getQ(k); i++;
    root.innerHTML = `<div class="rhead"><span>${o.title || 'Übung'}</span><span>${i} / ${Math.max(total, i)}</span></div><div class="rbar"><b style="width:${Math.min(100, 100 * (i - 1) / Math.max(total, i))}%"></b></div>` + qCard(Q, o.label ? o.label(k) : '', {noConf: o.noConf}) + `<div class="row nav"><button class="btn" id="nx" hidden>Weiter</button><button class="btn g" id="stop">Beenden</button></div>`;
    const el = root.querySelector('.q');
    bindCard(el, Q, (ok, c) => { log.push({k, ok, Q, c}); if (ok) right++; else { wrong++; if (!o.defer && (o.requeue !== false)) { q.splice(Math.min(3, q.length), 0, k); total++; } }
      if (!o.defer) mark(k, ok, c); const nx = root.querySelector('#nx'); nx.hidden = false; nx.focus({preventScroll: true}); if (o.defer) setTimeout(step, 250); }, {defer: o.defer, focus: true});
    root.querySelector('#nx').onclick = step; root.querySelector('#stop').onclick = end;
    root.scrollIntoView({block: 'start', behavior: 'smooth'});
  };
  const end = () => {
    if (o.defer) log.forEach(l => mark(l.k, l.ok, l.c));
    const p = log.length ? Math.round(100 * log.filter(l => l.ok).length / log.length) : 0;
    root.innerHTML = `<div class="lt"><h2>${o.defer ? 'Ergebnis der Probeklausur' : 'Runde beendet'}</h2><p class="big">${p} % richtig</p><p>${log.length} Antworten, ${log.filter(l => !l.ok).length} Fehler. ${o.defer ? 'Unten siehst du jede Frage mit Lösung.' : 'Falsche Antworten kamen in der Runde wieder; sie stehen jetzt auch im Wiederholungsplan.'}</p>
      ${o.defer ? log.map((l, j) => `<div class="fb ${l.ok ? 'r' : 'w'}"><b>${j + 1}. ${l.ok ? 'richtig' : 'falsch'}</b> – ${l.Q.q}<div>${l.Q.e}</div></div>`).join('') : ''}
      <div class="row"><button class="btn" id="again">Neue Runde</button><button class="btn g" id="home">Zur Übersicht</button></div></div>`;
    root.querySelector('#again').onclick = () => o.again ? o.again() : null; root.querySelector('#home').onclick = () => go('heute');
  };
  step();
}

/* ---------- Ansichten ---------- */
let view = 'heute';
document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => go(b.dataset.v));
function go(v) { view = v; document.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-selected', x.dataset.v === v)); render(); window.scrollTo({top: 0}); }
function render() { ({heute, themen, training, methode})[view](); }
const back = () => `<button class="back" id="bk">← zurück</button>`;
const bindBack = (v = 'themen') => { const b = document.getElementById('bk'); if (b) b.onclick = () => go(v); };
function open(m) { if (m.planned) return; S.seen[m.id] = S.seen[m.id] || Date.now(); save(); ({theorie, rechnen: calc, geo})[m.kind](m); window.scrollTo({top: 0}); }

function card(m) {
  if (m.planned) return `<div class="mod plan"><span class="tag t2">In Vorbereitung</span><h3>${esc(m.t)}</h3><small>${esc(m.geplant)}</small></div>`;
  const p = modPct(m), nd = nextDue(m), lab = m.kind === 'geo' ? `${m.countries.length} Länder · Karte & Flaggen` : m.kind === 'rechnen' ? 'Rechnen · 3 Stufen' : 'Lerntext + Fragen';
  const dueTxt = nd === null ? 'noch nicht begonnen' : nd <= Date.now() ? 'Wiederholung fällig' : 'nächste Wiederholung ' + new Date(nd).toLocaleDateString('de-DE', {day: 'numeric', month: 'short'});
  return `<button class="mod" data-id="${m.id}"><span class="tag">${lab}</span><h3>${esc(m.t)}</h3><small>${esc(m.src || '')}</small><div class="mbar"><b style="width:${p}%"></b></div><small>${p} % · ${dueTxt}</small></button>`;
}
const bindCards = () => app.querySelectorAll('.mod[data-id]').forEach(b => b.onclick = () => open(byId(b.dataset.id)));

function themen() {
  const f = S.fach, fs = f === 'alle' ? FA : FA.filter(x => x.id === f); let h = '';
  fs.forEach(fo => { const ms = MODS.filter(m => m.fach === fo.id), gs = [...new Set(ms.map(m => m.grp))];
    h += `<h2 class="fach">${esc(fo.t)}</h2><p class="sub">${esc(fo.sub)}</p>` + gs.map(g => `<div class="part">${esc(g)}<button class="qlink" data-g="${esc(f === 'alle' ? fo.t + ' · ' + g : g)}">Nur Fragen ▸</button></div><div class="grid">${ms.filter(m => m.grp === g).map(card).join('')}</div>`).join(''); });
  app.innerHTML = h; bindCards();
  app.querySelectorAll('.qlink').forEach(b => b.onclick = () => { training.pre = b.dataset.g; go('training'); });
}

function heute() {
  const f = S.fach, keys = fachKeys(f), dk = keys.filter(k => !k.endsWith(':B') && !k.endsWith(':C') && S.it[k] && due(k));
  const next = fachMods(f).find(m => modPct(m) < 100 && !S.seen[m.id]) || fachMods(f).find(m => modPct(m) < 100);
  const calcs = fachMods(f).filter(m => m.kind === 'rechnen' && (!done(m.id + ':C') || due(m.id + ':C')));
  const days = []; for (let i = 13; i >= 0; i--) { const d = new Date(Date.now() - i * DAY); const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); days.push([d, S.days[k] || 0]); }
  let streak = 0; for (let i = days.length - 1; i >= 0; i--) { if (days[i][1]) streak++; else if (i < days.length - 1) break; }
  const cal = c => S.cal[c][1] ? Math.round(100 * S.cal[c][0] / S.cal[c][1]) + ' %' : '–';
  const ex = S.exam[f] || '', left = ex ? Math.ceil((new Date(ex + 'T12:00') - Date.now()) / DAY) : null, newLeft = fachMods(f).filter(m => !S.seen[m.id]).length;
  app.innerHTML = `<div class="cols">
  <section class="lt today"><h2>Heute dran</h2>${remindNow() ? '<p class="remind">⏰ Deine Lernzeit ist dran – heute hast du noch nicht gelernt.</p>' : ''}
    <div class="todo"><div><b>${dk.length}</b><span>Wiederholungen fällig</span></div><button class="btn" id="rep" ${dk.length ? '' : 'disabled'}>Wiederholen</button></div>
    <div class="todo"><div><b>Weiter</b><span>${next ? esc(next.t) : 'Alles begonnen – jetzt festigen'}</span></div>${next ? '<button class="btn" id="nxt">Öffnen</button>' : ''}</div>
    <div class="todo"><div><b>Rechnen</b><span>${calcs.length ? esc(calcs[0].t) : !fachMods(f).some(m => m.kind === 'rechnen') ? 'In diesem Fach gibt es keine Rechenaufgaben' : 'Alle Rechenaufgaben aktuell erledigt'}</span></div>${calcs.length ? '<button class="btn g" id="clc">Stufe C</button>' : ''}</div>
    <p class="hint">Reihenfolge: erst Wiederholungen (verteilt lernen), dann ein neues Thema, dann eine Aufgabe ohne Hilfe. 30–45 Minuten reichen.</p>
  </section>
  <section class="lt"><h2>Dranbleiben</h2>
    <div class="strip">${days.map(([d, c]) => `<span title="${d.toLocaleDateString('de-DE')}: ${c} Antworten" class="${c ? (c > 20 ? 'h2' : 'h1') : ''}">${d.toLocaleDateString('de-DE', {weekday: 'narrow'})}</span>`).join('')}</div>
    <p>${streak ? `<b>${streak} Tag${streak > 1 ? 'e' : ''}</b> in Folge gelernt.` : 'Heute noch nicht gelernt.'} Lerntage insgesamt: ${Object.keys(S.days).length}.</p>
    <p>Lernzeit heute <b>${fmtMin(S.time[today()] || 0)}</b>${S.set.goal ? ' von ' + S.set.goal + ' min' : ''} · 7 Tage <b>${fmtMin(timeSum(7))}</b> · gesamt <b>${fmtMin(timeAll())}</b>. <button class="linkb" id="opst">Ziel & Erinnerungen</button></p>
    <h3>Wie gut schätzt du dich ein?</h3>
    <table class="calt"><tr><td>„sicher“ angegeben</td><td>${cal('s')} richtig</td></tr><tr><td>„unsicher“</td><td>${cal('u')} richtig</td></tr><tr><td>„geraten“</td><td>${cal('g')} richtig</td></tr></table>
    <p class="hint">Liegt „sicher“ deutlich unter 90 %, überschätzt du dich – dann mehr wiederholen statt neu lernen.</p>
    <h3>Prüfungstermin${f === 'alle' ? '' : ' ' + esc(FA.find(x => x.id === f).t)}</h3>
    ${f === 'alle' ? '<p class="hint">Wähle oben ein Fach, um einen Termin einzutragen.</p>' : `<div class="row"><input type="date" class="num" id="exam" value="${ex}" aria-label="Prüfungsdatum"></div>
    ${left !== null ? `<p>${left > 0 ? `Noch <b>${left} Tage</b>. ${newLeft ? `${newLeft} Themen sind neu – etwa <b>${Math.max(1, Math.ceil(newLeft / Math.max(1, left - 7)))} pro Tag</b>, damit die letzte Woche nur fürs Wiederholen bleibt.` : 'Alle Themen begonnen – jetzt täglich wiederholen und Probeklausuren schreiben.'}` : 'Termin liegt in der Vergangenheit.'}</p>` : ''}`}
  </section></div>`;
  const rep = document.getElementById('rep'); if (rep) rep.onclick = () => { app.innerHTML = back() + '<div id="run"></div>'; bindBack('heute'); runner(document.getElementById('run'), interleave(dk).slice(0, 20), {title: 'Wiederholung', label: lab, again: heute}); };
  const nx = document.getElementById('nxt'); if (nx) nx.onclick = () => open(next);
  const os = document.getElementById('opst'); if (os) os.onclick = openSettings;
  const cl = document.getElementById('clc'); if (cl) cl.onclick = () => calc(calcs[0], 'C');
  const ei = document.getElementById('exam'); if (ei) ei.onchange = () => { S.exam[f] = ei.value; save(); heute(); };
}
const lab = k => { const m = modOfKey(k); return m ? esc(m.t) : ''; };
function interleave(keys) { const g = {}; shuffle(keys).forEach(k => { const m = modOfKey(k), id = m ? m.id : '?'; (g[id] = g[id] || []).push(k); }); const out = [], ls = Object.values(g); while (ls.some(l => l.length)) ls.forEach(l => { if (l.length) out.push(l.shift()); }); return out; }

function training() {
  const f = S.fach, ms = fachMods(f), keys = ms.flatMap(itemsOf).filter(k => !k.endsWith(':B') && !k.endsWith(':C')), seen = keys.filter(k => S.it[k]);
  const gname = m => f === 'alle' ? FA.find(x => x.id === m.fach).t + ' · ' + m.grp : m.grp, grps = [...new Set(ms.map(gname))];
  app.innerHTML = `<section class="lt qonly"><h2>Nur Fragen</h2><p>Ohne Lerntext und Einprägen – direkt üben. Wähle Kategorie, Thema und welche Fragen kommen sollen.</p>
    <div class="qsel">
      <label>Kategorie<select id="qg"><option value="">Alle Kategorien</option>${grps.map(g => `<option>${esc(g)}</option>`).join('')}</select></label>
      <label>Thema<select id="qm"></select></label>
      <label>Fragen<select id="qw"><option value="all">Alle Fragen</option><option value="wrong">Zuletzt falsch beantwortet</option><option value="due">Zur Wiederholung fällig</option><option value="new">Noch nie beantwortet</option></select></label>
      <label>Anzahl<select id="qn"><option>10</option><option selected>20</option><option value="0">Alle</option></select></label>
    </div>
    <div class="row"><button class="btn" id="qgo">Fragen starten</button><span class="hint" id="qinfo"></span></div></section>
  <div id="run"></div>
  <div class="cols"><section class="lt"><h2>Mix-Training</h2><p>Gemischte Fragen aus allen begonnenen Themen ${f === 'alle' ? 'aller Fächer' : 'dieses Fachs'}: zuerst Fälliges und Fehler, dann der Rest. Das Mischen trainiert, Aufgaben richtig einzuordnen.</p><button class="btn" id="mix" ${seen.length ? '' : 'disabled'}>12 Fragen starten</button>${seen.length ? '' : '<p class="hint">Starte zuerst ein Thema.</p>'}</section>
  <section class="lt"><h2>Probeklausur</h2><p>15 Fragen aus allen begonnenen Themen, Rückmeldung erst am Ende – wie in der Prüfung. Danach siehst du jede Lösung.</p><button class="btn" id="pk" ${seen.length >= 8 ? '' : 'disabled'}>Probeklausur schreiben</button>${seen.length >= 8 ? '' : '<p class="hint">Verfügbar, sobald du mindestens 8 Fragen bearbeitet hast.</p>'}</section></div>`;
  const run = document.getElementById('run'), qg = document.getElementById('qg'), qm = document.getElementById('qm'), qw = document.getElementById('qw'), qn = document.getElementById('qn'), info = document.getElementById('qinfo'), go2 = document.getElementById('qgo');
  const isQ = k => { if (k.startsWith('g:')) return true; const m = modOfKey(k), q = m && m.qs && m.qs[+k.split(':')[1]]; return q && !q.s; };
  const pool = () => {
    let sel = ms.filter(m => !qg.value || gname(m) === qg.value); if (qm.value) sel = sel.filter(m => m.id === qm.value);
    let ks = sel.flatMap(itemsOf).filter(k => !k.endsWith(':B') && !k.endsWith(':C') && isQ(k));
    if (qw.value === 'wrong') ks = ks.filter(k => S.it[k] && S.it[k].w && S.it[k].b <= 1);
    if (qw.value === 'due') ks = ks.filter(k => S.it[k] && due(k));
    if (qw.value === 'new') ks = ks.filter(k => !S.it[k]);
    return ks;
  };
  const upd = () => { const n = pool().length; info.textContent = n ? n + ' Fragen verfügbar' : 'Keine passenden Fragen'; go2.disabled = !n; };
  const fillM = () => { qm.innerHTML = '<option value="">Alle Themen</option>' + ms.filter(m => !qg.value || gname(m) === qg.value).map(m => `<option value="${m.id}">${esc(m.t)}</option>`).join(''); upd(); };
  qg.onchange = fillM; qm.onchange = upd; qw.onchange = upd; fillM();
  if (training.pre) { qg.value = training.pre; training.pre = null; fillM(); }
  go2.onclick = () => { const n = +qn.value, ks = qm.value ? shuffle(pool()) : interleave(pool()); runner(run, n ? ks.slice(0, n) : ks, {title: qm.value ? byId(qm.value).t : (qg.value || 'Alle Kategorien'), label: lab, again: training}); };
  document.getElementById('mix').onclick = () => { const d = seen.filter(due), rest = shuffle(seen.filter(k => !due(k))); runner(run, interleave(d).concat(rest).slice(0, 12), {title: 'Mix-Training', label: lab, again: training}); };
  document.getElementById('pk').onclick = () => runner(run, shuffle(seen).slice(0, 15), {title: 'Probeklausur', defer: true, noConf: false, label: () => '', again: training});
}

/* ---------- Theoriethema: Vorab raten → Lesen → Aus dem Kopf → Abrufen ---------- */
function theorie(m) {
  const first = !Object.keys(S.it).some(k => k.startsWith(m.id + ':')), pre = m.qs.map((q, i) => [q, i]).filter(([q]) => q.o).slice(0, 2);
  app.innerHTML = `<div class="view">${back()}<h2 class="ttl">${esc(m.t)}</h2><p class="sub">Quelle: ${esc(m.src || '')}</p>
  <ol class="steps"><li data-s="1">Vorab raten</li><li data-s="2">Lesen</li><li data-s="3">Aus dem Kopf</li><li data-s="4">Abrufen</li></ol><div id="st"></div></div>`;
  bindBack(); const st = document.getElementById('st'), mark2 = s => app.querySelectorAll('.steps li').forEach(l => l.classList.toggle('on', +l.dataset.s <= s));
  const s1 = () => { mark2(1); st.innerHTML = `<div class="lt"><p><b>Bevor du liest:</b> Rate kurz. Falsch raten ist ausdrücklich erlaubt – die Frage lenkt deine Aufmerksamkeit beim Lesen auf das Wichtige. Wird nicht gewertet.</p>${pre.map(([q], j) => qCard({k: 'pre' + j, type: 'mc', q: esc(q.q), o: q.o.map(esc), a: q.a, e: 'Achte beim Lesen darauf, warum.'}, 'Vorab-Frage ' + (j + 1), {noConf: true})).join('')}<button class="btn" id="to2">Zum Lerntext</button></div>`;
    st.querySelectorAll('.q').forEach((el, j) => { const [q] = pre[j]; bindCard(el, {type: 'mc', a: q.a, e: '<i>Achte beim Lesen darauf, warum das so ist.</i>'}, () => {}); }); document.getElementById('to2').onclick = s2; };
  const s2 = () => { mark2(2); st.innerHTML = `${m.merke ? `<div class="lt goal"><b>Darauf kommt es an:</b><ul>${m.merke.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}<article class="lt">${m.txt}</article><div class="row"><button class="btn" id="to3">Gelesen – Text ausblenden</button></div>`; document.getElementById('to3').onclick = s3; window.scrollTo({top: 0}); };
  const s3 = () => { mark2(3); st.innerHTML = `<div class="lt"><h3>Aus dem Kopf aufschreiben</h3><p>Schreib in 2–3 Minuten alles auf, was du behalten hast – Stichworte genügen, ohne nachzusehen. Freies Erinnern ist eine der wirksamsten Abrufübungen.</p><textarea class="area" rows="7" id="dump" placeholder="Was weißt du jetzt über ${esc(m.t)}?">${esc((S.dump || {})[m.id] || '')}</textarea><div class="row"><button class="btn" id="cmp">Vergleichen</button><button class="btn g" id="skip">Überspringen</button></div><div id="cmpr"></div></div>`;
    document.getElementById('skip').onclick = s4;
    document.getElementById('cmp').onclick = () => { S.dump = S.dump || {}; S.dump[m.id] = document.getElementById('dump').value; save();
      document.getElementById('cmpr').innerHTML = `<p>Hake ab, was in deinen Notizen vorkam:</p>${(m.merke || []).map((x, j) => `<label class="chk"><input type="checkbox"> ${esc(x)}</label>`).join('')}<p class="hint">Was fehlt, liest du gleich bei den Fragen noch einmal nach.</p><button class="btn" id="to4">Weiter zu den Fragen</button>`; document.getElementById('to4').onclick = s4; }; };
  const s4 = () => { mark2(4); st.innerHTML = `<details class="lt"><summary>Lerntext noch einmal ansehen (erst nach einem eigenen Versuch)</summary>${m.txt}</details>` + m.qs.map((q, i) => qCard(getQ(m.id + ':' + i), `Frage ${i + 1}/${m.qs.length}${done(m.id + ':' + i) ? ' · schon richtig' : ''}`)).join('') + `<div class="row"><button class="btn" id="fin">Abschließen</button></div>`;
    st.querySelectorAll('.q').forEach(el => { const k = el.dataset.k, Q = getQ(k); bindCard(el, Q, (ok, c) => mark(k, ok, c)); });
    document.getElementById('fin').onclick = () => { const p = modPct(m), nd = nextDue(m); st.innerHTML = `<div class="lt"><h3>${p} % dieses Themas sitzen.</h3><p>${nd ? 'Nächste Wiederholung: ' + new Date(nd).toLocaleDateString('de-DE', {weekday: 'long', day: 'numeric', month: 'long'}) + '. Falsches kommt schon nach wenigen Minuten im Wiederholen-Stapel wieder.' : ''}</p><div class="row"><button class="btn" id="nt">Nächstes Thema</button><button class="btn g" id="hm">Heute-Übersicht</button></div></div>`;
      document.getElementById('nt').onclick = () => { const all = fachMods(m.fach), x = all[(all.indexOf(m) + 1) % all.length]; open(x); }; document.getElementById('hm').onclick = () => go('heute'); window.scrollTo({top: 0}); }; };
  first && pre.length ? s1() : s2();
  app.querySelectorAll('.steps li').forEach(l => l.onclick = () => [s1, s2, s3, s4][+l.dataset.s - 1]());
}

/* ---------- Rechenaufgabe: Muster → Lücken → neue Zahlen ---------- */
function calc(c, stg = 'A', par) {
  const p = stg === 'C' ? (par || c.gen()) : c.ex, so = c.sol(p), half = Math.ceil(so.s.length / 2);
  const rows = so.s.map((s, i) => { const [l, v, u, how, , dg] = s, show = stg === 'A' || (stg === 'B' && i < half);
    return `<div class="step"><span>${esc(l)}</span>${show ? `<span class="v">${n(v, dg || 2)} ${esc(u)}</span>` : `<span class="row"><input class="num" data-i="${i}" inputmode="decimal" aria-label="${esc(l)}"> ${esc(u)}</span>`}<div class="how">${show ? esc(how) : ''}</div></div>`; }).join('');
  app.innerHTML = `<div class="view">${back()}<h2 class="ttl">${esc(c.t)}</h2><p class="sub">Quelle: ${esc(c.src || '')}</p>
  <div class="stage" role="group">${[['A', 'A · Musterlösung'], ['B', 'B · Lücken füllen'], ['C', 'C · Neue Zahlen']].map(([s, l]) => `<button data-s="${s}" aria-pressed="${s === stg}">${l}${s !== 'A' && done(c.id + ':' + s) ? ' ✓' : ''}</button>`).join('')}</div>
  <article class="lt"><div class="given"><b>Gegeben:</b> ${so.g}</div>${rows}
  ${stg === 'A' ? `<p class="hint">Erkläre dir bei jedem Schritt, <b>warum</b> er so gerechnet wird – nicht nur wie. Dann zu Stufe B.</p><button class="btn" id="goB">Weiter zu Stufe B</button>` : `<div class="row" style="margin-top:14px"><button class="btn" id="chk">Prüfen</button>${stg === 'C' ? '<button class="btn g" id="neu">Neue Zahlen</button>' : ''}<button class="btn g" id="hint">Rechenweg zeigen</button></div><div id="res"></div>`}</article></div>`;
  bindBack(); app.querySelectorAll('.stage button').forEach(b => b.onclick = () => calc(c, b.dataset.s));
  if (stg === 'A') { document.getElementById('goB').onclick = () => calc(c, 'B'); return; }
  if (stg === 'C') document.getElementById('neu').onclick = () => calc(c, 'C');
  document.getElementById('hint').onclick = () => app.querySelectorAll('.step').forEach((d, i) => d.querySelector('.how').textContent = so.s[i][3]);
  document.getElementById('chk').onclick = () => { let all = true;
    app.querySelectorAll('.step input').forEach(inp => { const i = +inp.dataset.i, [, v, , , ex, dg] = so.s[i], x = parse(inp.value), ok = !isNaN(x) && near(x, v, ex); if (!ok) all = false;
      let t = inp.parentElement.querySelector('.v'); if (!t) { t = document.createElement('span'); inp.parentElement.appendChild(t); } t.className = 'v ' + (ok ? 'r' : 'w'); t.textContent = ok ? ' ✓' : ' → ' + n(v, dg || 2); });
    document.getElementById('res').innerHTML = `<div class="fb ${all ? 'r' : 'w'}">${all ? 'Alles richtig – Stufe erledigt.' + (stg === 'B' ? ' Weiter mit Stufe C.' : '') : 'Rote Werte zeigen die Lösung. Rechenweg ansehen, dann mit neuen Zahlen nochmal.'}</div>`; mark(c.id + ':' + stg, all, null); };
}

/* ---------- Geografie-Region: Vorab raten → Entdecken → Üben ---------- */
function geo(m) {
  const cs = m.countries, first = !cs.some(c => S.it['g:' + c.k + ':h']);
  app.innerHTML = `<div class="view wide">${back()}<h2 class="ttl">${esc(m.t)}</h2><p class="sub">${esc(m.src)} · ${cs.length} Länder</p>
  <ol class="steps"><li data-s="1">Vorab raten</li><li data-s="2">Entdecken</li><li data-s="3">Üben</li></ol><div id="st"></div></div>`;
  bindBack(); const st = document.getElementById('st'), mk = s => app.querySelectorAll('.steps li').forEach(l => l.classList.toggle('on', +l.dataset.s <= s));
  const s1 = () => { mk(1); const ks = shuffle(cs).slice(0, 3).map(c => 'g:' + c.k + ':f');
    st.innerHTML = `<div class="lt"><p><b>Kurz raten, bevor du lernst</b> – drei Flaggen. Fehler sind hier gewollt: Wer vorher rät, merkt sich die Lösung danach besser. Nichts wird gewertet.</p><div id="pre"></div><button class="btn" id="to2">Zu den Lernkarten</button></div>`;
    const pre = document.getElementById('pre'), PQ = ks.map((k, j) => { const c = LAND[k.split(':')[1]], os = shuffle([c, ...distract(c)]); return {k: 'x' + j, type: 'mc', ctx: `<div class="bigflag">${flag(c.k)}</div>`, q: 'Zu welchem Land gehört diese Flagge?', o: os.map(x => esc(x.l)), a: os.indexOf(c), e: `${esc(c.l)} – Hauptstadt ${esc(c.h)}`}; });
    pre.innerHTML = PQ.map((Q, j) => qCard(Q, 'Vorab ' + (j + 1), {noConf: true})).join('');
    pre.querySelectorAll('.q').forEach((el, j) => bindCard(el, PQ[j], () => {}));
    document.getElementById('to2').onclick = s2; };
  const s2 = () => { mk(2);
    st.innerHTML = `<div class="geo"><div class="mapbox" id="mb">${mapSvg(m.region, null, cs.map(c => c.k))}</div>
    <div><p class="hint">Tippe auf eine Karte, um das Land zu markieren. Präge dir je Land drei Dinge zusammen ein: <b>Lage, Flagge, Hauptstadt</b>. Mit „Hauptstädte verdecken“ fragst du dich selbst ab.</p>
    <div class="row"><button class="btn g" id="hide" aria-pressed="false">Hauptstädte verdecken</button><button class="btn" id="to3">Jetzt üben</button></div>
    <div class="lk">${cs.map(c => `<button class="lc" data-k="${c.k}">${flag(c.k)}<span><b>${esc(c.l)}</b><span class="cap">${esc(c.h)}</span>${c.tip ? `<small>${esc(c.tip)}</small>` : ''}</span></button>`).join('')}</div></div></div>`;
    let hidden = false;
    st.querySelectorAll('.lc').forEach(b => b.onclick = () => { document.getElementById('mb').innerHTML = mapSvg(m.region, b.dataset.k, cs.map(c => c.k)); st.querySelectorAll('.lc').forEach(x => x.classList.toggle('on', x === b)); b.classList.add('shown'); });
    document.getElementById('hide').onclick = e => { hidden = !hidden; e.target.setAttribute('aria-pressed', hidden); e.target.textContent = hidden ? 'Hauptstädte zeigen' : 'Hauptstädte verdecken'; st.querySelector('.lk').classList.toggle('hid', hidden); st.querySelectorAll('.lc').forEach(x => x.classList.remove('shown')); };
    document.getElementById('to3').onclick = s3; };
  const s3 = () => { mk(3); const ks = cs.flatMap(c => ['h', 'f', 'l'].map(t => 'g:' + c.k + ':' + t)), open1 = ks.filter(k => !done(k) || due(k)), pool = open1.length ? open1 : ks;
    st.innerHTML = `<div class="lt"><p>Gemischte Fragen zu Hauptstadt, Flagge und Lage. Was du falsch beantwortest, kommt drei Fragen später wieder – bis es einmal sitzt. ${open1.length ? open1.length + ' Fragen offen oder fällig.' : 'Alles erledigt – freie Wiederholungsrunde.'}</p></div><div id="run"></div>`;
    runner(document.getElementById('run'), interleave(pool).slice(0, 18), {title: esc(m.t), again: () => geo(m), label: k => ({h: 'Hauptstadt', f: 'Flagge', l: 'Lage'})[k.split(':')[2]]}); };
  first ? s1() : s2();
  app.querySelectorAll('.steps li').forEach(l => l.onclick = () => [s1, s2, s3][+l.dataset.s - 1]());
}

/* ---------- Methode, Daten ---------- */
function methode() {
  app.innerHTML = `<div class="view"><article class="lt"><h2>So lernst du hier – und warum</h2>
  <p>Die App setzt die Lernstrategien um, die in der Forschung am besten belegt sind. Mehrfaches Lesen, Markieren und Zusammenfassen bringen dagegen wenig – sie fühlen sich nur produktiv an.</p>
  <table class="meth">
  <tr><th>Vorab raten</th><td>Vor einem neuen Thema beantwortest du 2–3 Fragen, ohne den Stoff zu kennen. Das lenkt die Aufmerksamkeit und verbessert das Behalten genau dieser Inhalte (Prequestion-Effekt).</td></tr>
  <tr><th>Abrufen statt Wiederlesen</th><td>Nach jedem Text: Fragen ohne Nachschauen, sofortige Rückmeldung mit Erklärung. Abrufen festigt stärker als erneutes Lesen und zeigt Lücken.</td></tr>
  <tr><th>Aus dem Kopf aufschreiben</th><td>„Brain-Dump“: alles notieren, was du behalten hast, dann mit den Kernpunkten vergleichen (freies Erinnern).</td></tr>
  <tr><th>Sicherheit angeben</th><td>Vor jeder Antwort optional „geraten / unsicher / sicher“. Richtig Geratenes zählt nicht als gelernt. Sichere Fehler werden besonders gut korrigiert (Hyperkorrektur). Unter „Heute“ siehst du, wie gut du dich einschätzt.</td></tr>
  <tr><th>Verteilt wiederholen</th><td>Jede Frage durchläuft Stufen mit wachsenden Abständen: 10 min → 1 → 3 → 7 → 16 → 35 Tage. Fehler setzen zurück. „Gefestigt“ ist eine Frage erst nach mehreren erfolgreichen Abrufen an verschiedenen Tagen (sukzessives Wiederlernen).</td></tr>
  <tr><th>Bis es einmal sitzt</th><td>In jeder Übungsrunde kommt eine falsche Antwort drei Fragen später erneut.</td></tr>
  <tr><th>Mischen</th><td>Mix-Training und Wiederholung wechseln die Themen ab. So lernst du zu erkennen, welches Wissen eine Frage verlangt.</td></tr>
  <tr><th>Musterlösung ausblenden</th><td>Rechnen: vollständige Lösung → zweite Hälfte selbst → neue Zahlen allein. Die Hilfe wird schrittweise entzogen, sobald sie nicht mehr nötig ist.</td></tr>
  <tr><th>Wort + Bild, kleine Pakete</th><td>Geografie: Regionen mit 3–14 Ländern, jedes Land mit Karte, Flagge und Hauptstadt aus mehreren Richtungen abgefragt; Hauptstädte werden getippt, nicht nur wiedererkannt.</td></tr>
  <tr><th>Prüfungsnah üben</th><td>Probeklausur mit Rückmeldung erst am Ende.</td></tr></table>
  <h3>Empfohlener Ablauf</h3><p>Täglich 30–45 Minuten: erst fällige Wiederholungen, dann ein neues Thema, dann eine Rechenaufgabe in Stufe C. Lieber jeden Tag kurz als selten lang. In der letzten Woche vor der Prüfung nichts Neues mehr – nur Mix-Training und Probeklausuren.</p>
  <h3>Deine Daten</h3><p>Der Fortschritt liegt nur auf diesem Gerät. Zum Übertragen: hier kopieren und auf dem anderen Gerät einfügen.</p>
  <div class="row"><button class="btn g" id="exp">Fortschritt kopieren</button><button class="btn g" id="imp">Fortschritt einfügen</button><button class="btn g" id="rst">Zurücksetzen</button></div><textarea class="area" id="io" rows="4" hidden aria-label="Fortschrittsdaten"></textarea><div id="iom"></div>
  <h3>Eigene Themen ergänzen</h3><p>Vorlagen liegen im Ordner <code>Vorlagen/</code>, die Themenliste in <code>Content/registry.js</code>. Anleitung: README.md im Repository.${failed.size ? ` <b>Achtung:</b> ${failed.size} Datei(en) konnten nicht geladen werden: ${esc([...failed].join(', '))}.` : ''}</p>
  <h3>Quellen</h3><p class="src"><a href="https://cognitiveresearchjournal.springeropen.com/articles/10.1186/s41235-017-0087-y">Weinstein u. a. 2018: Teaching the science of learning</a> · <a href="https://www.nature.com/articles/s44159-022-00089-1">Carpenter u. a. 2022: Spacing and retrieval practice</a> · <a href="https://doi.org/10.3758/s13423-023-02353-8">St. Hilaire u. a. 2024: Meta-Analyse Prequestion-Effekt</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/29781391/">Hyperkorrektur im Unterricht (2018)</a> · <a href="https://www.retrievalpractice.org/strategies/2017/free-recall">Free Recall / Brain Dump</a> · <a href="https://en.wikipedia.org/wiki/Worked-example_effect">Worked-example-Effekt</a></p>
  <p class="hint">Flaggen: flag-icons (MIT-Lizenz). Karte: Natural Earth über world-atlas (ISC-Lizenz).</p></article></div>`;
  const io = document.getElementById('io'), msg = t => document.getElementById('iom').textContent = t;
  document.getElementById('exp').onclick = async () => { io.hidden = false; io.value = JSON.stringify(S); io.select(); try { await navigator.clipboard.writeText(io.value); msg('In die Zwischenablage kopiert.'); } catch (e) { msg('Text oben markieren und kopieren.'); } };
  let impArmed = false; document.getElementById('imp').onclick = () => { if (!impArmed) { io.hidden = false; io.value = ''; io.focus(); impArmed = true; msg('Daten einfügen und nochmal auf „Fortschritt einfügen“ tippen.'); return; } try { const x = JSON.parse(io.value); if (!x.it) throw 0; S = x; ensure(); save(); head(); msg('Übernommen.'); } catch (e) { msg('Das sind keine gültigen Fortschrittsdaten.'); } impArmed = false; };
  let armed = false; document.getElementById('rst').onclick = () => { if (!armed) { armed = true; msg('Nochmal tippen, um wirklich alles zu löschen.'); return; } S = {it: {}, days: {}, cal: {s: [0, 0], u: [0, 0], g: [0, 0]}, exam: {}, fach: S.fach, seen: {}, set: S.set}; ensure(); save(); head(); msg('Zurückgesetzt.'); };
}

document.getElementById('loading').remove();
head(); render();
})();
