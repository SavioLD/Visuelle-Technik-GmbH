/* Anzeigen im Stil von Fachkräfte Kompass: node creatives/build-fk.cjs
   Absender ist Fachkräfte Kompass, deshalb kein Name und kein Logo des Arbeitgebers.
   Story: Text nur zwischen 270 und 1570 px. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const b64 = (p, m) => `data:${m};base64,${fs.readFileSync(path.join(R, p)).toString('base64')}`;
const LOGO = `<img class="logo" src="${b64('bilder/fachkraefte-kompass-logo-weiss.svg', 'image/svg+xml')}">`;
const s = (d, w = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I = {
  hak: s('<path d="M20 6 9 17l-5-5"/>', 3.4), pfeil: s('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 2.8),
  sonne: s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),
  geld: s('<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/>'),
  uhr: s('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  haus: s('<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'),
  auto: s('<path d="M5 17H3v-5l2-5h11l3 5h2v5h-2M9 17h6M3 12h16"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>'),
  laptop: s('<rect x="4" y="4" width="16" height="11" rx="2"/><path d="M2 20h20"/>')
};
const K = {
  geld: [I.geld, '13. Monatsgehalt'], urlaub: [I.sonne, '30 Tage Urlaub'], zeit: [I.uhr, 'Gleitzeit'],
  haus: [I.haus, 'Homeoffice', 'nach Vereinbarung'], auto: [I.auto, 'Firmenfahrzeug', 'in Aussicht'], it: [I.laptop, 'IT-Equipment', 'auch privat nutzbar']
};
const BON = [['13. Monatsgehalt', 'Urlaubs- + Weihnachtsgeld'], ['30 Tage Urlaub', ''], ['Gleitzeit', ''], ['Homeoffice', 'nach Vereinbarung'],
  ['Firmenfahrzeug', 'in Aussicht'], ['IT-Equipment', 'auch privat nutzbar'], ['Neueste Hardware', ''], ['Weiterbildung', ''], ['Bahnhof', '2 Min. zu Fuß']];
const MOTIVE = {
  'dank-dir': { z: ['Maschinen sehen.', 'Dank dir.'], farbe: 'hb', foto: 'foto-messstation.jpg', pos: { post: '14% 50%', story: '52% 50%', quer: '50% 50%' },
    sub: 'Auf deine Kamerasysteme verlässt sich die Industrie.', k: ['geld', 'urlaub', 'zeit', 'haus', 'auto', 'it'] },
  '13-gehaelter': { z: ['13 Gehälter.', '30 Tage Urlaub.'], farbe: 'gr', foto: 'foto-pruefplatz.jpg', pos: { post: '52% 50%', story: '47% 50%', quer: '50% 50%' },
    sub: 'Für einen Hightech-Job, bei dem es auf dich ankommt.', k: ['zeit', 'haus', 'auto', 'it'] },
  'das-alles': { z: ['Das alles', 'kriegst du.'], farbe: 'gr', foto: 'foto-hand-pruefling.jpg', pos: { post: '50% 20%', story: '60% 50%', quer: '50% 40%' }, bon: true }
};
const FORMATE = { 'post-4x5': [1080, 1350, 'post'], 'story-9x16': [1080, 1920, 'story'], querformat: [1920, 1005, 'quer'] };
const CSS = `
@font-face{font-family:PJ;font-weight:400 800;src:url(${b64('fonts/plus-jakarta-sans-var.woff2', 'font/woff2')}) format("woff2")}
*{margin:0;padding:0;box-sizing:border-box}
body{position:relative;overflow:hidden;font-family:PJ,sans-serif;color:#fff;background:#0F1B2D}
.foto{position:absolute;left:0;top:0;width:100%}.foto img{width:100%;height:100%;object-fit:cover;display:block;filter:saturate(1.15) contrast(1.06)}
.foto i{position:absolute;inset:0}
.glow{position:absolute;inset:0;background:radial-gradient(900px 700px at 90% 100%,rgba(43,89,195,.6),rgba(43,89,195,0) 65%)}
.chip{position:absolute;background:#0F1B2D;border-radius:18px;padding:20px 26px;box-shadow:0 18px 40px rgba(0,0,0,.35)}.logo{display:block;height:44px}
.in{position:absolute;display:flex;flex-direction:column;justify-content:flex-end}
.job{background:#2B59C3;border-radius:22px;padding:20px 28px 22px;box-shadow:0 0 0 5px rgba(127,162,240,.3),0 22px 50px rgba(0,0,0,.4)}
.job small{display:flex;align-items:center;gap:14px;font-size:24px;font-weight:700;color:#DCE6FC}
.job small:before{content:"";width:15px;height:15px;border-radius:50%;background:#3CCF91;box-shadow:0 0 0 6px rgba(60,207,145,.3)}
.job b{display:block;font-weight:800;letter-spacing:-.03em;line-height:1.1;margin-top:8px;white-space:nowrap}
.h{font-weight:800;text-transform:uppercase;letter-spacing:-.05em;line-height:.94}.h span{display:block;white-space:nowrap;width:max-content;text-shadow:0 8px 40px rgba(0,0,0,.55)}
.gr span+span{color:#3CCF91}.hb span+span{color:#7FA2F0}
.sub{font-weight:600;line-height:1.35;color:#E2E9F5}
.kg{display:grid;gap:12px}.bk{display:flex;align-items:center;gap:14px;background:#fff;color:#0F1B2D;border-radius:16px;padding:12px}
.bk u{flex:none;width:54px;height:54px;border-radius:12px;background:#2B59C3;color:#fff;display:grid;place-items:center}.bk svg{width:30px}
.bk b{font-size:25px;font-weight:800;line-height:1.12;letter-spacing:-.02em;white-space:nowrap}.bk small{display:block;font-size:20px;font-weight:600;letter-spacing:-.01em;color:#4A5568}
.cta{display:flex;align-items:center;justify-content:space-between;background:#3CCF91;color:#0F1B2D;border-radius:24px;padding:20px 22px 20px 34px;box-shadow:0 0 0 6px rgba(60,207,145,.22),0 20px 60px rgba(60,207,145,.35)}
.cta b{display:block;font-size:42px;font-weight:800;letter-spacing:-.03em;line-height:1.1}.cta small{display:block;font-size:24px;font-weight:700;margin-top:4px}
.cta u{flex:none;width:80px;height:80px;border-radius:50%;background:#0F1B2D;color:#3CCF91;display:grid;place-items:center}.cta svg{width:42px}
.bon{background:#fff;color:#0F1B2D;border-radius:22px;padding:14px 32px;transform:rotate(-1.2deg);box-shadow:0 30px 80px rgba(0,0,0,.5)}
.bon div{display:flex;align-items:center;gap:14px;font-weight:800;letter-spacing:-.02em;white-space:nowrap}.bon div+div{border-top:2px dashed #C5D0E3}
.bon em{flex:1;text-align:right;font-style:normal;font-weight:700;font-size:.78em;color:#2B59C3}
.bon u{flex:none;width:1.35em;height:1.35em;border-radius:50%;background:#3CCF91;display:grid;place-items:center}.bon svg{width:.85em}`;
const DUNKEL = '15,27,45';
function ad(m, f) {
  const quer = f === 'quer', story = f === 'story';
  const job = `<div class="job t"><small>Gesucht in Gengenbach · Industrielle Bildverarbeitung</small><b class="fit" data-max="60">Ingenieur / Techniker / Mechatroniker (m/w/d)</b></div>`;
  const h = max => `<div class="h t ${m.farbe}">${m.z.map(z => `<span class="fit" data-max="${max}">${z}</span>`).join('')}</div>`;
  const cta = `<div class="cta t"><span><b>Jetzt in 60 Sek. bewerben</b><small>Ohne Lebenslauf und Anschreiben</small></span><u>${I.pfeil}</u></div>`;
  const sub = m.sub ? `<p class="sub t" style="font-size:${story || quer ? 32 : 29}px">${m.sub}</p>` : '';
  const kg = m.k ? `<div class="kg t" style="grid-template-columns:repeat(${m.k.length === 6 ? 3 : 2},1fr)">${m.k.map(k => `<div class="bk"><u>${K[k][0]}</u><b>${K[k][1]}${K[k][2] ? `<small>${K[k][2]}</small>` : ''}</b></div>`).join('')}</div>` : '';
  const bon = (fs, p) => `<div class="bon t" style="font-size:${fs}px">${BON.map(([a, b]) => `<div style="padding:${p}px 0">${a}<em>${b}</em><u>${I.hak}</u></div>`).join('')}</div>`;
  const foto = (st, v) => `<div class="foto" style="${st}"><img src="${b64('bilder/' + m.foto, 'image/jpeg')}" style="object-position:${m.pos[f]}"><i style="background:${v}"></i></div><div class="glow"></div>`;
  if (quer) return foto('left:620px;width:1300px;height:1005px', `linear-gradient(90deg,rgb(${DUNKEL}) 0%,rgba(${DUNKEL},.8) 28%,rgba(${DUNKEL},${m.bon ? .1 : 0}) 62%)`)
    + `<div style="position:absolute;left:72px;top:60px">${LOGO}</div>
    <div class="in" style="left:72px;width:${m.bon ? 960 : 1060}px;top:130px;bottom:60px;gap:26px">${h(m.bon ? 190 : 142)}${job}${sub}${kg}${cta}</div>`
    + (m.bon ? `<div class="in" style="left:1100px;right:64px;top:60px;bottom:60px;justify-content:center">${bon(31, 13)}</div>` : '');
  const H = story ? (m.bon ? 900 : 1120) : (m.bon ? 640 : 860);
  return foto(`height:${H}px`, `linear-gradient(180deg,rgba(${DUNKEL},.25) 0%,rgba(${DUNKEL},0) 25%,rgba(${DUNKEL},0) 42%,rgba(${DUNKEL},.8) 78%,rgb(${DUNKEL}) 100%)`)
    + `<div class="chip t" style="left:56px;top:${story ? 275 : 48}px">${LOGO}</div>
    <div class="in" style="left:56px;right:56px;top:${story ? 375 : 150}px;bottom:${story ? 356 : 52}px;gap:${story ? 28 : 22}px">${h(story ? (m.bon ? 146 : 220) : 190)}${job}${sub}${m.bon ? bon(story ? 31 : 27, story ? 7 : 6) : kg}${cta}</div>`;
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); let fehler = 0;
  for (const [mk, m] of Object.entries(MOTIVE)) for (const [fk, [w, h, f]] of Object.entries(FORMATE)) {
    await p.setViewportSize({ width: w, height: h });
    await p.setContent(`<!doctype html><html lang="de"><meta charset="utf-8"><style>${CSS}</style><body style="width:${w}px;height:${h}px">${ad(m, f)}`);
    await p.evaluate(() => document.fonts.ready);
    const out = await p.evaluate(f => {
      // Jede Zeile einzeln auf volle Breite setzen
      document.querySelectorAll('.fit').forEach(e => { const pw = e.parentElement, cs = getComputedStyle(pw), max = pw.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        e.style.width = 'max-content'; let px = +e.dataset.max; e.style.fontSize = px + 'px'; while (e.offsetWidth > max && px > 20) e.style.fontSize = --px + 'px'; });
      const r = [];
      document.querySelectorAll('.in').forEach(e => { const o = e.firstElementChild.getBoundingClientRect().top - e.getBoundingClientRect().top; if (o < -1) r.push('zu hoch um ' + Math.round(-o)); });
      document.querySelectorAll('.t').forEach(e => { const x = e.getBoundingClientRect(); if (x.left < 30 || x.right > innerWidth - 30 || x.top < 30 || x.bottom > innerHeight - 30 || (f === 'story' && (x.top < 270 || x.bottom > 1570))) r.push('Rand: ' + e.className); });
      document.querySelectorAll('.bk b,.bon div').forEach(e => { const g = e.closest('.bk,.bon').getBoundingClientRect(); if (e.scrollWidth > e.clientWidth + 1 || (e.matches('b') && e.getBoundingClientRect().right > g.right - 6)) r.push('Text zu breit: ' + e.textContent); });
      return r; }, f);
    if (out.length) { fehler++; console.warn('PRÜFEN', mk, fk, out.join(', ')); }
    await p.screenshot({ path: path.join(__dirname, `${mk}-${fk}.png`) });
  }
  await b.close(); console.log(fehler ? fehler + ' Motive prüfen' : 'alle 9 ok');
})();
