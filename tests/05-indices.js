/* Le système d'indices, mis à l'épreuve avec des états que l'interface permet réellement d'atteindre. */
const { serveur, expose, navigateur, page } = require('./outils');
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur();
  const p = await page(nav, srv, { sans3d: true, calme: true });
  const r = await p.evaluate(() => {
    const t = window.__t, R = n => Math.random() * n | 0, clone = o => JSON.parse(JSON.stringify(o)), ech = {}, N = 6000;
    const M = t.ALL.filter(m => m.mod); let ok = 0;
    for (let i = 0; i < N; i++) {
      const m0 = M[i % M.length], n = m0.site.base(); m0.mod(n);
      t.setS({ cash: 0, lvl: m0.site.lvl, done: {}, team: {}, rest: {}, tickets: [], tab: 'ville', jobs: 0, cur: { k: 'm', id: m0.id, net: n, fails: 0, v: 3, uid: 'x' } });
      const m = t.def(), nn = () => t.S().cur.net, journal = [];
      const R0 = n.dev.find(d => d.ifs), vs = [...new Set(R0.ifs.map(f => f.vlan))];
      for (let j = 0, J = 1 + R(5); j < J; j++) {
        const D = nn().dev, h = D.filter(d => d.ip !== undefined && d.ifs === undefined), d = h[R(h.length)], x = R(8);
        if (x === 0) { d.dhcp = false; d.ip = R0.ifs[0].ip.replace(/\d+$/, 2 + R(200)); journal.push(d.id + '.ip=' + d.ip); }
        if (x === 1) { d.gw = d.gw.replace(/\d+$/, R(255)) || '192.168.1.9'; journal.push(d.id + '.gw=' + d.gw); }
        if (x === 2) { d.dhcp = !d.dhcp; journal.push(d.id + '.dhcp=' + d.dhcp); }
        if (x === 3 && d.vlan && !d.wifi && vs.length > 1) { d.vlan = vs[R(vs.length)]; journal.push(d.id + '.vlan=' + d.vlan); }
        if (x === 4) { d.mask = ['255.255.0.0', '255.255.255.0', '255.0.0.0'][R(3)]; journal.push(d.id + '.mask=' + d.mask); }
        if (x === 5) { const l = nn().links.filter(l => !l.includes('net')); if (l.length) { const k = l[R(l.length)]; t.A.coupe(k.join('-')); journal.push('coupe ' + k.join('-')); } }
        if (x === 6) { const a = D[R(D.length)], b = D[R(D.length)]; if (a !== b) { t.link(a.id, b.id); journal.push('relie ' + a.id + '-' + b.id); } }
        if (x === 7 && m.shop && !D.some(d => d.id === m.shop.id)) { const I = t.ITEM.filter(i => i.lv <= t.S().lvl), it = I[R(I.length)]; t.A.buy(it.k); journal.push('achète ' + it.k); }
      }
      let e, pas = 0, cause = ''; const suite = [];
      for (; pas < 30; pas++) {
        try { e = t.prochaine(); } catch (er) { cause = 'EXCEPTION ' + er.message; break; }
        suite.push(e.t + (e.a ? ' ' + e.a + '-' + e.b : '') + (e.d ? ' ' + e.d + ':' + Object.keys(e.v) : ''));
        if (e.t === 'test' || e.t === 'livre') { if (!t.sain(nn(), m)) cause = 'dit « Tout est prêt » alors que la livraison échoue'; break; }
        const av = JSON.stringify(nn());
        if (e.t === 'rendre') t.A.sell(); else if (e.t === 'pose') t.A.buy(e.k); else if (e.t === 'coupe') t.A.coupe(e.l); else if (e.t === 'cable') t.link(e.a, e.b); else t.pose1(nn(), e, m);
        if (JSON.stringify(nn()) === av) { cause = 'geste montré impossible : ' + suite.at(-1) + ' (« ' + document.getElementById('msg').textContent + ' »)'; break; }
      }
      if (pas >= 30) cause = 'tourne en rond : ' + suite.slice(-4).join(' / ');
      if (!cause) { ok++; continue; }
      const bad = m.G.find(g => !t.check(nn(), g).pass), k = m0.id + ' — ' + cause + (bad ? ' → ' + t.check(nn(), bad).why : '');
      (ech[k] = ech[k] || { fois: 0, exemple: journal.join(', '), suite: suite.join(' / ') }).fois++;
    }
    return { N, ok, ech: Object.entries(ech).sort((a, b) => b[1].fois - a[1].fois).slice(0, 25) };
  });
  console.log(`${r.ok} / ${r.N} états menés jusqu’à la livraison par les indices`);
  for (const [k, v] of r.ech) console.log(`\n× ${v.fois}  ${k}\n     départ : ${v.exemple}\n     indices : ${v.suite}`);
  console.log('\nErreurs de page :', p.erreurs.filter(e => !/ERR_FAILED|3D indisponible/.test(e)));
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
