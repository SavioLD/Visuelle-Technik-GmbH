/* Rendert Meta-Creatives (4:5, 9:16) und Facebook-Bilder: node creatives/build.cjs */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), TMP = path.join(__dirname, '.render.html');
const fonts = [400,600,700,800].map(w => `@font-face{font-family:Assistant;font-weight:${w};src:url(../fonts/assistant-latin-${w}-normal.woff2)}`).join('');
const base = `${fonts}*{margin:0;padding:0;box-sizing:border-box}body{font-family:Assistant,sans-serif;position:relative;overflow:hidden;background:#1c2b3a;color:#fff}`;
const JOB = 'Ingenieur / Techniker / Mechatroniker (m/w/d)';
const MOTIVE = {
  stelle: { foto:'arbeitsplatz.jpg', pos:'72% 50%', head:'Bring Maschinen<br>das Sehen bei.', sub:'Vom ersten Konzept bis zur Inbetriebnahme beim Kunden: Du entwickelst Bildverarbeitungssysteme für die Industrie.', chips:['13. Monatsgehalt','30 Tage Urlaub','Gleitzeit'], cta:'Jetzt bewerben' },
  profil: { foto:'objektiv.jpg', pos:'57% 50%', head:'Kamera, Licht, Code: dein Ding?', liste:['Technisches Studium oder technische Ausbildung','Oder Berufserfahrung in der Bildverarbeitung','C#, HALCON, COGNEX oder KEYENCE sind ein Plus'], cta:'In 60 Sekunden bewerben' },
  standort: { foto:'firmengebaeude.jpg', pos:'50% 42%', head:'Hightech im Job, Schwarzwald vor der Tür.', liste:['Homeoffice nach Vereinbarung','2 Minuten zu Fuß zum Bahnhof','Beteiligung an Umzugskosten möglich'], cta:'Jetzt bewerben' }
};
/* 9:16: oben 250 px und unten 340 px frei von Text (Bedienelemente in Stories/Reels). */
const FORMATE = {
  '4x5':  { w:1080, h:1350, logoTop:0,   logoH:150, fotoH:480, head:80, txt:34, gap:28, bottom:64 },
  '9x16': { w:1080, h:1920, logoTop:0, logoH:390, fotoH:560, head:84, txt:36, gap:30, bottom:340 }
};
const check = '<svg viewBox="0 0 24 24" fill="none" stroke="#8fb9df" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
function ad(m, f){ return `<!doctype html><meta charset="utf-8"><style>${base}
body{width:${f.w}px;height:${f.h}px;background:linear-gradient(160deg,#1c2b3a 45%,#35516d)}
.logo{position:absolute;inset:0 0 auto;height:${f.logoH}px;background:#fff;display:flex;align-items:flex-end;padding:0 72px 36px}
.logo img{width:450px}
.foto{position:absolute;left:0;right:0;top:${f.logoH}px;height:${f.fotoH}px;background:url(../bilder/${m.foto}) ${m.pos}/cover}
.job{position:absolute;left:0;top:${f.logoH+f.fotoH-41}px;background:#3f6f9f;font-weight:800;font-size:37px;line-height:82px;padding:0 40px 0 72px;white-space:nowrap}
.txt{position:absolute;left:72px;right:72px;top:${f.logoH+f.fotoH+41}px;bottom:${f.bottom}px;display:flex;flex-direction:column;justify-content:space-evenly;align-items:flex-start}
h1{font-weight:800;font-size:${f.head}px;line-height:1.04;letter-spacing:-.02em;text-wrap:balance}
p{font-size:${f.txt}px;line-height:1.35;color:#d9e3ec}
ul{list-style:none;display:grid;gap:14px}li{display:flex;gap:18px;font-weight:600;font-size:${f.txt}px;line-height:1.25}li svg{width:38px;height:38px;flex:none;margin-top:2px}
.chips{display:flex;gap:14px}.chips span{font-weight:700;font-size:30px;padding:10px 24px;border-radius:10px;background:rgba(143,185,223,.16);color:#dceaf7}
.cta{display:flex;align-items:center;justify-content:space-between;width:100%}
.cta b{background:#fff;color:#1c2b3a;font-weight:800;font-size:36px;padding:20px 40px;border-radius:12px}.cta span{font-weight:600;font-size:30px;color:#b9d3ea}
</style><div class="logo"><img src="../bilder/logo-farbig.jpg"></div><div class="foto"></div><div class="job">${JOB}</div>
<div class="txt"><h1>${m.head}</h1>${m.sub?`<p>${m.sub}</p>`:''}${m.liste?`<ul>${m.liste.map(l=>`<li>${check}${l}</li>`).join('')}</ul>`:''}${m.chips?`<div class="chips">${m.chips.map(c=>`<span>${c}</span>`).join('')}</div>`:''}
<div class="cta"><b>${m.cta}</b><span>Gengenbach</span></div></div>`; }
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
  for (const [k,m] of Object.entries(MOTIVE)) for (const [n,f] of Object.entries(FORMATE)) jobs.push([`${k}-${n}`, ad(m,f), f.w, f.h]);
  jobs.push(['facebook-profilbild', profil, 1080, 1080], ['facebook-titelbild', titel, 1640, 856]);
  const b = await chromium.launch(), p = await b.newPage();
  for (const [name, html, w, h] of jobs) {
    fs.writeFileSync(TMP, html); await p.setViewportSize({ width:w, height:h });
    await p.goto('file://' + TMP); await p.evaluate(() => document.fonts.ready);
    const over = await p.evaluate(() => { const t = document.querySelector('.txt'); return t && (t.scrollHeight > t.clientHeight || t.scrollWidth > t.clientWidth); });
    if (over) console.warn('TEXT ZU LANG:', name);
    await p.screenshot({ path: path.join(__dirname, name + '.png') }); console.log(name);
  }
  await b.close(); fs.unlinkSync(TMP);
})();
