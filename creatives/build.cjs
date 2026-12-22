/* Rendert Meta-Creatives (Post 4:5, Story 9:16, Querformat 1,91:1) und Facebook-Bilder: node creatives/build.cjs */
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
const G13 = ['13.','Monatsgehalt'], U30 = ['30','Tage Urlaub'];
/* Jedes Motiv nennt groß die Stelle und stellt die Benefits in den Vordergrund. */
const MOTIVE = {
  licht:    { oben:'Wir suchen dich!', kacheln:[G13, U30, [I.uhr,'Gleitzeit']] },
  pruefung: { oben:'Gesucht in Gengenbach', liste:['13. Monatsgehalt','30 Tage Urlaub','Gleitzeit','Homeoffice nach Vereinbarung','Aussicht auf Firmenfahrzeug'] },
  standort: { oben:'Hightech-Job im Schwarzwald', kacheln:[G13, U30, [I.auto,'Aussicht auf Firmenfahrzeug'], [I.haus,'Homeoffice nach Vereinbarung']] }
};
const FORMATE = { 'post-4x5':[1080,1350,'post'], 'story-9x16':[1080,1920,'story'], 'querformat':[1920,1005,'quer'] };

function ad(k, m, [w,h,f]) {
  const kacheln = m.kacheln ? `<div class="k n${m.kacheln.length}">${m.kacheln.map(([g,t]) => `<div><b>${g}</b><span>${t}</span></div>`).join('')}</div>` : '';
  const liste = m.liste ? `<ul>${m.liste.map(t => `<li><i>${I.ok}</i>${t}</li>`).join('')}</ul>` : '';
  return `<!doctype html><meta charset="utf-8"><style>${base}
body{width:${w}px;height:${h}px;background:#0d1722}
.bild,.schleier,.kegel{position:absolute}
.txt{position:absolute;display:flex;flex-direction:column;justify-content:space-between;align-items:stretch}
.oben{align-self:flex-start;background:#7fd0ff;color:#0d1722;font-weight:800;font-size:44px;line-height:1;padding:14px 26px 16px;border-radius:10px}
h1{font-weight:800;font-size:134px;line-height:.93;letter-spacing:-.035em;margin-top:22px}
.fach{font-weight:700;font-size:41px;line-height:1.2;color:#a9d8f7;margin-top:20px}
.k{display:grid;gap:18px}.n3{grid-template-columns:repeat(3,1fr)}.n4{grid-template-columns:1fr 1fr}
.k div{background:#fff;color:#0d1722;border-radius:20px;padding:20px 24px 24px;display:flex;flex-direction:column;justify-content:space-between;gap:6px}
.k b{font-weight:800;font-size:124px;line-height:.86;letter-spacing:-.04em;color:#2467a3;height:106px;display:flex;align-items:center}
.k svg{width:104px;height:104px}.k span{font-weight:800;font-size:38px;line-height:1.05;letter-spacing:-.01em}
.n4 div{flex-direction:row;align-items:center;justify-content:flex-start;gap:20px;padding:18px 22px}.n4 b{font-size:100px;height:84px;min-width:112px;justify-content:center}.n4 svg{width:88px;height:88px}.n4 span{font-size:35px}
ul{list-style:none;display:grid;gap:12px}li{display:flex;align-items:center;gap:20px;background:#fff;border-radius:14px;padding:12px 18px;font-weight:800;font-size:43px;line-height:1.1;color:#0d1722;box-shadow:0 6px 20px rgba(28,43,58,.12)}
li i{flex:none;width:54px;height:54px;border-radius:10px;background:#028e5a;color:#fff;display:grid;place-items:center}li svg{width:38px;height:38px}
.fuss{display:flex;align-items:center;justify-content:space-between;gap:24px}
.cta{display:flex;align-items:center;gap:16px;background:#7fd0ff;color:#0d1722;font-weight:800;font-size:44px;line-height:1;padding:28px 34px 30px;border-radius:14px;white-space:nowrap}.cta svg{width:42px;height:42px}
.logo{background:#fff;border-radius:14px;padding:22px 26px}.logo img{display:block;width:380px}
.post .txt{left:60px;right:60px;top:380px;bottom:56px}
.story .txt{left:60px;right:60px;top:640px;bottom:350px}
.quer .txt{left:76px;top:64px;bottom:64px;width:1010px}
.quer h1{font-size:150px}

/* licht: das Ringlicht strahlt auf die Stelle */
.licht .bild{width:2000px;height:500px;left:-472px;top:-60px;background:url(../bilder/ringlicht.jpg);-webkit-mask:linear-gradient(transparent 0,#000 12%,#000 70%,transparent 100%)}
.licht .kegel{left:-160px;right:-160px;top:236px;height:1000px;clip-path:polygon(31% 0,69% 0,100% 100%,0 100%);background:linear-gradient(rgba(150,210,255,.62),rgba(90,160,220,.2) 55%,transparent);filter:blur(16px)}
.licht.story .bild{top:180px}.licht.story .kegel{top:476px}.licht.story .txt{top:660px}
.licht.quer .bild{left:440px;top:-20px;-webkit-mask:linear-gradient(90deg,transparent 24%,#000 38%),linear-gradient(#000 70%,transparent);-webkit-mask-composite:source-in}
.licht.quer .kegel{left:920px;right:-60px;top:276px;height:760px}
.licht.quer .k{position:absolute;left:1070px;top:470px;width:700px;grid-template-columns:1fr 1fr}.licht.quer .k div:last-child{grid-column:1/3;flex-direction:row;align-items:center;justify-content:flex-start;gap:26px}.licht.quer .k div:last-child span{font-size:62px}

/* pruefung: Benefits als bestandene Bildprüfung */
.pruefung{color:#0d1722}.pruefung .fach{color:#2467a3}
body.pruefung{background:#dbe6f0}
.pruefung .oben,.pruefung .cta{background:#2467a3;color:#fff}
.pruefung .bild{left:0;right:0;top:0;height:470px;background:url(../bilder/objektiv.jpg) 59% 50%/auto 118%}
.pruefung .schleier{left:0;right:0;top:300px;height:172px;background:linear-gradient(rgba(219,230,240,0),#dbe6f0)}
.rahmen{position:absolute;border:7px solid #028e5a;border-radius:6px}.rahmen b{position:absolute;left:-7px;top:-58px;background:#028e5a;color:#fff;font-size:34px;line-height:1;padding:9px 18px 13px;white-space:nowrap}
.pruefung.post .rahmen{left:418px;top:74px;width:290px;height:268px}
.pruefung.post .bild{height:420px}.pruefung.post .schleier{top:250px}.pruefung.post .txt{top:362px;bottom:44px}.pruefung.post h1{font-size:122px;margin-top:14px}.pruefung.post li{font-size:38px;padding:8px 14px}.pruefung.post li i{width:46px;height:46px}.pruefung.post ul{gap:9px}.pruefung.post .fach{margin-top:12px;font-size:38px}.pruefung.post .cta{padding:22px 30px 25px}
.pruefung.story .bild{height:700px}.pruefung.story .schleier{top:530px}.pruefung.story .rahmen{left:330px;top:250px;width:430px;height:310px}
.pruefung.quer .bild{left:1060px;height:100%;background-size:auto 100%;background-position:58% 50%}.pruefung.quer .schleier{left:1050px;top:0;height:100%;width:260px;right:auto;background:linear-gradient(90deg,#dbe6f0,rgba(219,230,240,0))}
.pruefung.quer .rahmen{left:1230px;top:110px;width:560px;height:590px}
.pruefung.quer ul{grid-template-columns:auto auto;justify-content:start}.pruefung.quer li{font-size:36px;padding:10px 18px 10px 12px}

/* standort */
.standort .bild{inset:0;background:url(../bilder/firmengebaeude.jpg) 50% 0/auto 860px no-repeat}
.standort .schleier{inset:0;background:linear-gradient(rgba(13,23,34,0) 180px,#0d1722 610px)}
.standort.post .txt{top:396px}
.standort.story .bild{background-size:auto 1130px}.standort.story .schleier{background:linear-gradient(rgba(13,23,34,.0) 420px,#0d1722 900px)}
.standort.quer .bild{left:900px;background-size:cover;background-position:50% 40%}.standort.quer .schleier{background:linear-gradient(90deg,#0d1722 900px,rgba(13,23,34,.0) 1350px)}
/* Feinabstimmung je Format */
.quer h1{font-size:122px;margin-top:16px}.quer .fach{font-size:38px;margin-top:14px}.quer .oben{font-size:40px;padding:11px 22px 14px}.quer .txt{top:56px;bottom:56px}
.quer .cta{padding:24px 32px 27px;font-size:42px}.quer .logo{padding:19px 24px}
.licht.quer h1{font-size:148px;margin-top:30px}.licht.quer .fach{font-size:44px;margin-top:26px}.licht.quer .txt{width:900px;top:76px;bottom:76px}.licht.quer .k{left:1080px;top:478px}
.pruefung.quer ul{gap:10px 14px}.pruefung.quer li{font-size:34px;padding:8px 20px 8px 10px;white-space:nowrap}.pruefung.quer li i{width:50px;height:50px}
.pruefung.quer .txt{width:1060px}.pruefung.quer .rahmen{left:1215px;width:560px;height:640px}
.pruefung.quer .bild{left:1080px;background-position:57.5% 50%}.pruefung.quer .schleier{left:1070px}
.standort.quer .n4 div{padding:12px 20px}
.pruefung.post h1{font-size:114px}.pruefung.post .txt{top:346px}.pruefung.post .oben{font-size:38px;padding:10px 20px 13px}.pruefung.post li{padding:6px 12px}
.pruefung.story .rahmen{left:322px;width:350px;top:240px;height:316px}.pruefung.story .txt{top:590px}.pruefung.story h1{font-size:120px}.pruefung.story li{font-size:40px;padding:6px 14px}.pruefung.story li i{width:48px;height:48px}.pruefung.story ul{gap:10px}.pruefung.story .cta{padding:22px 30px 25px}
.standort.post .txt{top:340px}.standort.post h1{font-size:126px}.standort.story .txt{top:600px}
</style><body class="${k} ${f}"><div class="bild"></div><div class="schleier"></div>${k==='licht'?'<div class="kegel"></div>':''}${k==='pruefung'?'<div class="rahmen"><b>Traumjob erkannt</b></div>':''}
<div class="txt"><div><div class="oben" style="display:inline-block">${m.oben}</div><h1>Ingenieur,<br>Techniker,<br>Mechatroniker</h1><div class="fach">(m/w/d) für industrielle Bildverarbeitung</div></div>
${f==='quer'&&k==='licht'?'':kacheln}${liste}<div class="fuss"><div class="cta">Jetzt bewerben ${I.pfeil}</div><div class="logo"><img src="../bilder/logo-farbig.jpg"></div></div></div>${f==='quer'&&k==='licht'?kacheln:''}`;
}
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
  for (const [k,m] of Object.entries(MOTIVE)) for (const [n,f] of Object.entries(FORMATE)) jobs.push([`${k}-${n}`, ad(k,m,f), f[0], f[1]]);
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
