/* Le déménagement paie d'abord et change de niveau après l'animation : que se passe-t-il entre les deux ? */
const { serveur, expose, navigateur, page, dort } = require('./outils');
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur();
  const partie = { cash: 600, lvl: 0, done: { r1: 3, r2: 3, r3: 3 }, team: {}, rest: {}, tickets: [], cur: null, tab: 'ville', jobs: 0 };
  const p = await page(nav, srv, { avancer: false, partie }); await dort(2500);
  const r = await p.evaluate(async () => {
    const w = ms => new Promise(r => setTimeout(r, ms)), lu = () => { const s = JSON.parse(localStorage.getItem('topolab-entreprise-1')); return s.cash + ' € / niveau ' + (s.lvl + 1); };
    document.querySelector('#view [data-a="up"]').click(); const t0 = performance.now(); while (!window.__t.monte()) await w(10);
    const o = { animation_commence: Math.round(performance.now() - t0) + ' ms' }; await w(150);
    document.querySelector('#nav [data-a="tab:boite"]').click(); await w(260);
    o.onglet_change = document.querySelector('#nav .on').textContent; o.enregistre_pendant = lu(); o.encore_en_animation = !!window.__t.monte(); return o;
  });
  await p.reload(); await p.waitForSelector('#top'); await dort(1500);
  r.apres_rechargement = await p.evaluate(() => window.__t.S().cash + ' € / niveau ' + (window.__t.S().lvl + 1));
  console.log(r); await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
