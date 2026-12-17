/* Chasse aux bugs : chaque soupçon né de la lecture du code est rejoué dans la page. */
const { serveur, expose, navigateur, page, dort } = require('./outils');
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur();
  const p = await page(nav, srv, { sans3d: true, calme: true });
  const T = (t, r) => console.log('\n■ ' + t + '\n  ' + (typeof r === 'string' ? r : JSON.stringify(r, null, 1).replace(/\n/g, '\n  ')));

  T('A. Déplacer un câble vers un switch plein', await p.evaluate(() => {
    const t = window.__t, m = t.ALL.find(m => m.id === 'b1'), n = m.site.base(); m.mod(n);
    n.dev.push(t.neufDe(t.ITEM.find(i => i.k === 's1'), m, n)); n.links.push(['sw1', 'sw2'], ['pc2', 'sw2'], ['pc3', 'sw2']);
    t.setS({ cash: 0, lvl: 2, done: {}, team: {}, rest: {}, tickets: [], tab: 'ville', jobs: 0, cur: { k: 'm', id: 'b1', net: n, fails: 0, v: 3 } });
    t.save(); const av = t.S().cur.net.links.map(l => l.join('-')).join(' '); t.link('pc2', 'sw1');
    return { avant: av, apres: t.S().cur.net.links.map(l => l.join('-')).join(' '), message: document.getElementById('msg').textContent, perdu: !t.S().cur.net.links.some(l => l.includes('pc2')) };
  }));

  T('B. Même geste, puis rechargement : la coupure est-elle enregistrée ?', await p.evaluate(() => ({ enregistre: (JSON.parse(localStorage.getItem('topolab-entreprise-1')) || {}).cur?.net.links.map(l => l.join('-')).join(' '), ecran: window.__t.S().cur.net.links.map(l => l.join('-')).join(' ') })));

  T('C. Dépannages : 4 000 pannes tirées au hasard', await p.evaluate(() => {
    const t = window.__t, clone = o => JSON.parse(JSON.stringify(o)), out = {};
    for (const s of ['resto', 'shop', 'bur', 'bank']) {
      const o = out[s] = { total: 0, insoluble: 0, gestes: {}, sortes: {}, rate: 0, indiceFaux: [] };
      for (let i = 0; i < 1000; i++) {
        const k = t.ticket(s); if (!k) { o.rate++; continue; }
        o.total++; o.sortes[k.k] = (o.sortes[k.k] || 0) + 1;
        t.setS({ cash: 0, lvl: 3, done: {}, team: {}, rest: {}, tickets: [k], tab: 'sav', jobs: 0, cur: { k: 't', id: k.id, net: clone(k.net), fails: 0, v: 3 } });
        const m = t.def(), n = t.S().cur.net; let pas = 0, e;
        for (; pas < 12; pas++) { e = t.prochaine(); if (e.t === 'test' || e.t === 'livre') break; t.pose1(n, e, m); }
        if (!t.sain(n, m)) o.insoluble++; o.gestes[pas] = (o.gestes[pas] || 0) + 1;
      }
    }
    return out;
  }));

  T('D. Indices depuis 1 500 réseaux abîmés au hasard : mènent-ils toujours à la livraison ?', await p.evaluate(() => {
    const t = window.__t, R = n => Math.random() * n | 0, rate = [], M = t.ALL.filter(m => m.mod);
    for (let i = 0; i < 1500; i++) {
      const m0 = M[R(M.length)], n = m0.site.base(); m0.mod(n);
      t.setS({ cash: 0, lvl: 3, done: {}, team: {}, rest: {}, tickets: [], tab: 'ville', jobs: 0, cur: { k: 'm', id: m0.id, net: n, fails: 0, v: 3 } });
      const m = t.def();
      for (let j = 0; j < R(9); j++) {
        const h = n.dev.filter(d => d.ip !== undefined), d = h[R(h.length)], x = R(8);
        if (x === 0) d.ip = '192.168.' + R(3) + '.' + (1 + R(60)); if (x === 1) d.gw = '192.168.1.' + R(255); if (x === 2) d.dhcp = !d.dhcp; if (x === 3 && d.vlan) d.vlan = [1, 10, 20, 30][R(4)]; if (x === 4) d.mask = ['255.255.0.0', '255.255.255.0', '255.0.0.0'][R(3)];
        if (x === 5) n.links.splice(1 + R(n.links.length - 1), 1);
        if (x === 6) { const a = n.dev[R(n.dev.length)], b = n.dev[R(n.dev.length)]; if (a !== b && a.t !== 'net' && b.t !== 'net' && !a.wifi && !b.wifi) try { t.link(a.id, b.id); } catch (e) { rate.push('link ' + e.message); } }
        if (x === 7 && m.shop && !n.dev.some(d => d.id === m.shop.id)) n.dev.push(t.neufDe(t.ITEM[R(t.ITEM.length)], m, n));
      }
      let e, pas = 0; const suite = [];
      for (; pas < 40; pas++) {
        try { e = t.prochaine(); } catch (er) { rate.push(m0.id + ' exception ' + er.message); break; }
        suite.push(e.t); if (e.t === 'test' || e.t === 'livre') break;
        if (e.t === 'rendre') { n.dev = n.dev.filter(d => d.id !== m.shop.id); n.links = n.links.filter(l => !l.includes(m.shop.id)); continue; }
        if (e.t === 'cable') { const A = t.D(n, e.a), B = t.D(n, e.b), u = d => n.links.filter(l => l.includes(d.id)).length; if (u(A) >= A.max || u(B) >= B.max) { rate.push(m0.id + ' indice « relier ' + e.a + ' et ' + e.b + ' » impossible : prise pleine'); break; } }
        t.pose1(n, e, m);
      }
      if (!t.sain(n, m) && !rate.length) rate.push(m0.id + ' bloqué après ' + suite.join(' '));
      if (!t.sain(n, m)) rate.push(m0.id + ' : ' + suite.slice(-6).join(' '));
    }
    const c = {}; rate.forEach(r => c[r] = (c[r] || 0) + 1); return Object.keys(c).length ? Object.entries(c).slice(0, 14) : 'toujours oui';
  }));

  T('E. Textes d’indice écrits pour les missions : utilisés quelque part ?', await p.evaluate(() => {
    const src = [...document.scripts].map(s => s.textContent).join(''); return { ecrits: window.__t.ALL.filter(m => m.hint).length, lectures_dans_le_code: (src.match(/\.hint\b/g) || []).length, exemple: window.__t.ALL.find(m => m.id === 'r2').hint };
  }));

  T('F. Ce que donne « Indice » au 1er puis au 2e appui', await p.evaluate(async () => {
    const t = window.__t, out = {}, w = ms => new Promise(r => setTimeout(r, ms));
    for (const id of ['r1', 'r2', 'r3', 's1', 's2', 'b2', 'b3', 'k1']) {
      const m = t.ALL.find(m => m.id === id), n = m.site.base(); m.mod(n);
      t.setS({ cash: 0, lvl: m.site.lvl, done: {}, team: {}, rest: {}, tickets: [], tab: 'ville', jobs: 0, cur: { k: 'm', id, net: n, fails: 0, v: 3 } });
      const r = [];
      for (let i = 1; i <= 3; i++) {
        t.indice(); await w(30); const g = t.guide(); let vu = '';
        const ouvre = g.t === 'regle' ? g.d : null;
        if (g.t === 'pose') { t.A.shop(); vu = 'catalogue ouvert : « ' + (document.querySelector('#sheet .guide h3')?.textContent || 'rien') + ' » est entouré'; t.A.close(); }
        else if (ouvre) { const e = document.querySelector(`[data-d="${ouvre}"]`); t.tap(ouvre); await w(30); vu = 'réglages ouverts : entouré = ' + [...document.querySelectorAll('#sheet label.guide')].map(l => l.firstChild.textContent.trim() || l.textContent.trim()).join(' + ') + ' ; valeur donnée = ' + ([...document.querySelectorAll('#sheet .puce')].map(b => b.textContent).join(' + ') || 'aucune'); t.A.close(); }
        else vu = g.t + ' ' + (g.a || '') + '→' + (g.b || '');
        r.push('appui ' + i + ' : ' + vu + ' ; phrase visible : ' + (document.getElementById('msg').className === 'off' ? 'aucune' : document.getElementById('msg').textContent));
      }
      out[id] = r;
    }
    return out;
  }));
  console.log('\nErreurs de page :', p.erreurs.filter(e => !/ERR_FAILED|3D indisponible/.test(e)));
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
