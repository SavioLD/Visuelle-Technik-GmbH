/* Anzeigen im Stil von Fachkräfte Kompass: node creatives/build-fk.cjs
   Der Beruf ist die Headline. Kein Name und kein Logo des Arbeitgebers.
   Foto und Text sind getrennt. Story: Text nur zwischen 270 und 1570 px. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const b64 = (p, m) => `data:${m};base64,${fs.readFileSync(path.join(__dirname, '..', p)).toString('base64')}`;
const LOGO = `<img class="logo" src="${b64('bilder/fachkraefte-kompass-logo-weiss.svg', 'image/svg+xml')}">`;
const s = (d, w) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const HAK = s('<path d="M20 6 9 17l-5-5"/>', 3.2), PFEIL = s('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 2.6);
const MOTIVE = {
  techniker: { theme: 'nacht', hell: 1.15, foto: 'foto-techniker.jpg', pos: { post: '50% 27%', story: '50% 28%', quer: '22% 50%' },
    benefits: ['13. Monatsgehalt', '30 Tage Urlaub', 'Gleitzeit', ['Homeoffice', 'nach Vereinbarung']] },
  pruefung: { theme: 'blau', foto: 'foto-hand-pruefling.jpg', pos: { post: '50% 66%', story: '50% 60%', quer: '56% 50%' },
    benefits: ['13. Monatsgehalt', '30 Tage Urlaub', 'Gleitzeit', ['Firmenfahrzeug', 'in Aussicht']] },
  messstation: { theme: 'nacht', foto: 'foto-messstation.jpg', pos: { post: '50% 66%', story: '50% 70%', quer: '62% 50%' },
    benefits: ['13. Monatsgehalt', '30 Tage Urlaub', 'Gleitzeit', 'Weiterbildung'] }
};
/* w, h, Foto (x, y, b, h), Textbereich (x, y, b, h), Berufsgröße. Das Logo steht rechts oben im Textbereich. */
const FORMATE = {
  'post-4x5':   { w: 1080, h: 1350, foto: [0, 0, 1080, 470],    text: [64, 516, 952, 780],   job: 116 },
  'story-9x16': { w: 1080, h: 1920, foto: [0, 0, 1080, 690],    text: [64, 742, 952, 822],   job: 122 },
  querformat:   { w: 1920, h: 1005, foto: [1060, 0, 860, 1005], text: [84, 84, 900, 837],    job: 134 }
};
const THEME = {
  nacht: { bg: '#0F1B2D', akzent: '#7FA2F0', text: '#D3DBE8', cta: '#7FA2F0', ctaText: '#0F1B2D' },
  blau:  { bg: '#2B59C3', akzent: '#FFFFFF', text: '#E4EBFB', cta: '#FFFFFF', ctaText: '#23488F' }
};
const html = (m, fk, f) => { const T = THEME[m.theme], art = fk.split('-')[0].replace('querformat', 'quer'), box = ([x, y, w, h]) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  return `<!doctype html><html lang="de"><meta charset="utf-8"><style>
@font-face{font-family:PJ;font-weight:400 800;src:url(${b64('fonts/plus-jakarta-sans-var.woff2', 'font/woff2')}) format("woff2")}
*{margin:0;padding:0;box-sizing:border-box}
body{width:${f.w}px;height:${f.h}px;position:relative;overflow:hidden;font-family:PJ,sans-serif;color:#fff;background:${T.bg}}
.foto,.text,.lg{position:absolute}.foto{object-fit:cover}
.logo{display:block;height:42px}
.text{display:flex;flex-direction:column;justify-content:space-between}
.ort{font-size:32px;font-weight:700;color:${T.akzent}}
h1{font-size:${f.job}px;font-weight:800;line-height:1.03;letter-spacing:-.04em;margin:8px 0 0 -4px;white-space:nowrap}h1 span{font-size:.42em;font-weight:700;letter-spacing:-.01em;margin-left:.35em;color:${T.text}}
.fach{font-size:36px;font-weight:600;color:${T.text};margin-top:16px}
ul{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:16px 40px;border-top:2px solid rgba(255,255,255,.22);padding-top:26px}
li{display:flex;gap:16px;font-size:37px;font-weight:700;letter-spacing:-.015em;line-height:1.2;white-space:nowrap}li svg{flex:none;width:40px;height:40px;margin-top:2px;color:${T.akzent}}li small{display:block;font-size:25px;font-weight:500;letter-spacing:0;color:${T.text}}
.fuss{display:flex;align-items:center;gap:30px}.cta{display:flex;align-items:center;gap:18px;background:${T.cta};color:${T.ctaText};font-size:36px;font-weight:800;letter-spacing:-.02em;padding:24px 36px;border-radius:16px;white-space:nowrap}.cta svg{width:38px}
.fuss p{font-size:28px;font-weight:600;color:${T.text};white-space:nowrap}
</style><body><img class="foto" style="${box(f.foto)};object-position:${m.pos[art]};filter:brightness(${m.hell || 1})" src="${b64('bilder/' + m.foto, 'image/jpeg')}">
<div class="lg" style="right:${f.w - f.text[0] - f.text[2]}px;top:${f.text[1]}px">${LOGO}</div>
<div class="text" style="${box(f.text)}"><div><div class="ort">Gesucht in Gengenbach</div><h1>Ingenieur<br>Techniker<br>Mechatroniker</h1><div class="fach">(m/w/d) für industrielle Bildverarbeitung</div></div>
<ul>${m.benefits.map(b => `<li>${HAK}<div>${Array.isArray(b) ? `${b[0]}<small>${b[1]}</small>` : b}</div></li>`).join('')}</ul>
<div class="fuss"><div class="cta">Jetzt bewerben ${PFEIL}</div><p>In 60 Sekunden, ohne Lebenslauf</p></div></div>`; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); let fehler = 0;
  for (const [mk, m] of Object.entries(MOTIVE)) for (const [fk, f] of Object.entries(FORMATE)) {
    await p.setViewportSize({ width: f.w, height: f.h });
    await p.setContent(html(m, fk, f)); await p.evaluate(() => document.fonts.ready);
    const out = await p.evaluate(() => { const t = document.querySelector('.text'), g = t.getBoundingClientRect(), r = [], c = [...t.children].map(e => e.getBoundingClientRect());
      c.forEach((x, i) => { if (i && x.top - c[i - 1].bottom < 22) r.push('Abstand ' + Math.round(x.top - c[i - 1].bottom)); });
      t.querySelectorAll('*').forEach(e => { const x = e.getBoundingClientRect(); if (x.right > g.right + 1 || x.bottom > g.bottom + 1) r.push('ragt raus: ' + e.tagName); }); return r; });
    if (out.length) { fehler++; console.warn('PRÜFEN', mk, fk, out.join(', ')); }
    await p.screenshot({ path: path.join(__dirname, `${mk}-${fk}.png`) });
  }
  await b.close(); console.log(fehler ? fehler + ' prüfen' : 'alle 9 ok');
})();
