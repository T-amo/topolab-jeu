/* Pour chaque sorte de panne : le message affiché au joueur désigne-t-il la vraie cause ? */
const { serveur, expose, navigateur, page } = require('./outils');
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur(), p = await page(nav, srv, { sans3d: true, calme: true });
  const r = await p.evaluate(() => {
    const t = window.__t, o = {};
    for (const s of ['resto', 'shop', 'bur', 'bank']) for (let i = 0; i < 900; i++) {
      const k = t.ticket(s), S = t.SITES.find(x => x.id === s);
      for (const g of S.goals) { const c = t.check(k.net, g); if (c.pass) continue; const m = (g.no ? '[passage ouvert à tort] ' : '') + (c.why || 'message reçu alors qu’il ne devrait pas').replace(/\d+\.\d+\.\d+\.\d+/g, 'x.x.x.x').replace(/(Caisse|Guichet|Tablette)( \d)?|PC stock|Téléphone|Imprimante|Accueil|Dessin|Compta|Traceur|Fichiers|Site web|Comptes|Invité/g, 'X').replace(/Box|Routeur|Pare-feu/g, 'R').replace(/VLAN \d+/g, 'VLAN n'); const K = k.k; o[K] = o[K] || {}; o[K][m] = (o[K][m] || 0) + 1; break; }
    }
    return o;
  });
  for (const k in r) { const tot = Object.values(r[k]).reduce((a, b) => a + b, 0); console.log('\nPANNE « ' + k + ' »'); Object.entries(r[k]).sort((a, b) => b[1] - a[1]).forEach(([m, n]) => console.log('  ' + String(Math.round(n / tot * 100)).padStart(3) + ' %  ' + m)); }
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
