/* Le bouton « Avancer » d'origine : combien d'appuis pour finir le jeu, avec quel argent ? (référence) */
const { serveur, expose, navigateur, page, dort } = require('./outils');
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur(), p = await page(nav, srv, { calme: true, sans3d: true, hash: '#demo' }); let n = 0; await p.waitForSelector('#av'); const t0 = Date.now();
  for (; n < 30; n++) { if (await p.evaluate(() => window.__t.S().done.k3 && window.__t.S().done.h3)) break; await p.evaluate(() => document.getElementById('av').click()); await dort(400); await p.waitForFunction(() => document.getElementById('av').textContent === 'Avancer', null, { timeout: 240000 }); const s = await p.evaluate(() => { const s = window.__t.S(); return Object.keys(s.done).join(' ') + ' | niveau ' + (s.lvl + 1) + ' | ' + s.cash + ' €' + (s.cur ? ' | EN COURS ' + s.cur.id : ''); }); console.log('appui ' + (n + 1) + ' (' + Math.round((Date.now() - t0) / 1000) + ' s) : ' + s); }
  console.log('Terminé en', n, 'appuis. Erreurs :', p.erreurs.filter(e => !/ERR_FAILED|3D indisp/.test(e))); await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
