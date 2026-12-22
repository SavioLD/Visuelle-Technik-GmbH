/* Rendert Facebook-Profil- und Titelbild: node creatives/build.cjs. Anzeigen: build-fk.cjs */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), TMP = path.join(__dirname, '.render.html');
const fonts = [400,600,700,800].map(w => `@font-face{font-family:Assistant;font-weight:${w};src:url(../fonts/assistant-latin-${w}-normal.woff2)}`).join('');
const base = `${fonts}*{margin:0;padding:0;box-sizing:border-box}body{font-family:Assistant,sans-serif;position:relative;overflow:hidden;background:#1c2b3a;color:#fff}`;
const svg = (p, w=2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  uhr: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  auto: svg('<path d="M5 11l1.6-4.4A2.5 2.5 0 0 1 9 5h6a2.5 2.5 0 0 1 2.4 1.6L19 11"/><path d="M3 17v-3.5A2.5 2.5 0 0 1 5.5 11h13a2.5 2.5 0 0 1 2.5 2.5V17z"/><path d="M5 17v2M19 17v2M7 14h.01M17 14h.01"/>'),
  haus: svg('<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  pfeil: svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', 3), ok: svg('<path d="M20 6 9 17l-5-5"/>', 3.6)
};
const profil = `<!doctype html><meta charset="utf-8"><style>${base}body{width:1080px;height:1080px;background:#fff;display:grid;place-items:center}
.ring{position:absolute;inset:0;border-radius:50%;border:34px solid #3f6f9f}body{background:#1c2b3a}.k{position:absolute;inset:0;border-radius:50%;background:#fff}img{position:relative;width:840px}</style><div class="k"></div><div class="ring"></div><img src="../bilder/logo-farbig.jpg">`;
/* Sicherheitszone 1092 x 616 = x 274–1366, y 120–736. Unten rechts bleibt frei. */
const titel = `<!doctype html><meta charset="utf-8"><style>${base}body{width:1640px;height:856px}
.foto{position:absolute;inset:0;background:url(../bilder/pruefanlage.jpg) 88% 50%/cover}
.v{position:absolute;inset:0;background:linear-gradient(90deg,#1c2b3a 0%,#1c2b3a 45%,rgba(28,43,58,.75) 62%,rgba(28,43,58,.1) 100%)}
.s{position:absolute;left:274px;top:120px;width:720px;height:616px;display:flex;flex-direction:column;justify-content:center;gap:44px}
.l{background:#fff;padding:26px 32px;border-radius:12px;align-self:flex-start}.l img{display:block;width:500px}
h1{font-weight:800;font-size:76px;line-height:1.06;letter-spacing:-.02em}p{font-weight:600;font-size:32px;color:#b9d3ea}
</style><div class="foto"></div><div class="v"></div><div class="s"><div class="l"><img src="../bilder/logo-farbig.jpg"></div><h1>Sehen. Erkennen.<br>Verstehen.</h1><p>Industrielle Bildverarbeitung aus Gengenbach</p></div>`;
(async () => {
  const jobs = [];
  jobs.push(['facebook-profilbild', profil, 1080, 1080], ['facebook-titelbild', titel, 1640, 856]);
  const b = await chromium.launch(), p = await b.newPage();
  for (const [name, html, w, h] of jobs) {
    fs.writeFileSync(TMP, html); await p.setViewportSize({ width:w, height:h });
    await p.goto('file://' + TMP); await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => { const t = document.querySelector('.txt'); if (!t) return '';
      const c = [...t.children].map(e => e.getBoundingClientRect()), r = [];
      c.forEach((x,i) => { if (i && x.top - c[i-1].bottom < 16) r.push('Abstand ' + Math.round(x.top - c[i-1].bottom)); });
      document.querySelectorAll('.txt *, .k *').forEach(e => { const x = e.getBoundingClientRect(); if (x.right > innerWidth - 30 || x.bottom > innerHeight - 30) r.push('ragt raus: ' + e.tagName); });
      return r.join(', '); });
    if (over) console.warn('PRÜFEN', name, over);
    await p.screenshot({ path: path.join(__dirname, name + '.png') }); console.log(name);
  }
  await b.close(); fs.unlinkSync(TMP);
})();
