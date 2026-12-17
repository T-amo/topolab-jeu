/* Captures des écrans principaux, en 3D, sur ordinateur et téléphone. */
const { serveur, expose, navigateur, page, dort } = require('./outils');
const fs = require('fs'), D = __dirname + '/captures/'; fs.mkdirSync(D, { recursive: true });
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur();
  for (const [nom, o] of [['pc', { taille: { width: 1280, height: 800 } }], ['tel', { taille: { width: 390, height: 844 }, tactile: true, mobile: true, dpr: 2 }]]) {
    const t0 = Date.now(), p = await page(nav, srv, o);
    await p.waitForSelector('#c3, .street', { timeout: 60000 });
    console.log(nom, 'ville prête en', Date.now() - t0, 'ms ; 3D :', await p.evaluate(() => !!window.__t.G()));
    await dort(3500); await p.screenshot({ path: D + nom + '-1-ville.png' });
    await p.click('[data-a^="brief:"]'); await dort(900); await p.screenshot({ path: D + nom + '-2-brief.png' });
    await p.click('[data-a^="play:"]'); await p.waitForSelector('#mission', { timeout: 20000 }); await dort(2500); await p.screenshot({ path: D + nom + '-3-mission.png' });
    console.log(nom, 'erreurs', p.erreurs.filter(e => !/ERR_FAILED/.test(e)));
    await p.ctx.close();
  }
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
