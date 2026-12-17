const { serveur, expose, navigateur, page, dort } = require('./outils');
(async () => { const srv = await serveur(undefined, expose), nav = await navigateur(), L = +(process.argv[2] ?? 1);
  for (const nuit of [false, true]) { const p = await page(nav, srv, { nuit, taille: { width: 1600, height: 620 } }); await dort(1500);
    await p.evaluate(L => { const g = window.__t.G(); document.body.innerHTML = '<div id="c9" style="position:fixed;inset:0"></div>'; g.city(document.getElementById('c9'), { monde: 2, lvl: L, next: 2, go: 2, labels: [['TopoLab', 'x'], ['Bretzel et Fils', '0 / 2'], ['Marché de Noël', '0 / 2'], ['Clinique des Cigognes', 'Fermé'], ['La Grande Horloge', 'Fermé']].map(([n, t], i) => ({ n, t, a: 'x:' + i })) }); }, L);
    await dort(4200); await p.screenshot({ path: `${__dirname}/captures/v2-${nuit ? 'nuit' : 'jour'}-a.png` });
    console.log(p.erreurs.filter(e => !/ERR_FAILED|GPU/.test(e))); if (!nuit) console.log(await p.evaluate(() => window.__t.G().info())); await p.ctx.close(); }
  await nav.close(); srv.close(); })().catch(e => { console.error(e); process.exit(1); });
