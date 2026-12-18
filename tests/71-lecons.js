/* Toutes les mini-leçons : rien ne sort du dessin, aucun texte n'en recouvre un autre ni un appareil,
   chaque essai a une bonne réponse qui marche et une mauvaise qui laisse réessayer. */
const O = require('./outils');
(async () => {
  const srv = await O.serveur(undefined, O.expose), nav = await O.navigateur(), p = await O.page(nav, srv, { taille: { width: 900, height: 900 }, avancer: false, sans3d: true, calme: true });
  const R = await p.evaluate(() => {
    const LC = window.__t.J.LC, pb = [], b = document.createElement('div'); b.id = 'lcn'; b.style.cssText = 'display:block;overflow:auto'; document.body.append(b); let n = 0;
    const inter = (a, c, m) => Math.min(a.right, c.right) - Math.max(a.left, c.left) > m && Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top) > m;
    for (const id in LC.L) { const X = LC.L[id], S = [...X.e.map((e, i) => [e[0], 'carte ' + (i + 1)]), ...X.x.filter(x => x.s).map(x => [x.s, 'essai'])];
      for (const [s, nom] of S) { n++; b.innerHTML = `<div class="des" style="width:720px;max-width:none">${LC.scene(s, nom === 'essai')}</div>`; const v = b.querySelector('svg').getBoundingClientRect(), T = [...b.querySelectorAll('text')].filter(t => t.textContent.trim()), dit = t => `${id} ${nom} : `, rt = T.map(t => t.getBoundingClientRect());
        /* les dessins des appareils, sans leurs étiquettes */
        const dev = [...b.querySelectorAll('g[transform^="translate"]')].filter(g => g.parentNode.classList.contains('pp')).map(g => { const L = [...g.children].filter(c => c.tagName !== 'text' && !c.classList.contains('cible')).map(c => c.getBoundingClientRect()); return { g, r: { left: Math.min(...L.map(x => x.left)), right: Math.max(...L.map(x => x.right)), top: Math.min(...L.map(x => x.top)), bottom: Math.max(...L.map(x => x.bottom)) } }; });
        T.forEach((t, i) => { const r = rt[i]; if (r.left < v.left + 3 || r.right > v.right - 3 || r.top < v.top - 1 || r.bottom > v.bottom + 1) pb.push(dit() + `« ${t.textContent} » sort du dessin (${[v.left - r.left, r.right - v.right, v.top - r.top, r.bottom - v.bottom].map(Math.round)})`);
          T.forEach((u, j) => { if (j > i && inter(r, rt[j], 5)) pb.push(dit() + `« ${t.textContent} » sur « ${u.textContent} »`); });
          for (const d of dev) if (!d.g.contains(t) && inter(r, d.r, 6)) pb.push(dit() + `« ${t.textContent} » sur un appareil`); });
        for (const d of dev) if (d.r.top < v.top - 1 || d.r.bottom > v.bottom || d.r.left < v.left || d.r.right > v.right) pb.push(dit() + 'un appareil sort du dessin');
        dev.forEach((d, i) => dev.forEach((e, j) => { if (j > i && inter(d.r, e.r, 4)) pb.push(dit() + 'deux appareils se touchent'); }));
        /* un texte posé sur le bord de la console noire */
        for (const z of b.querySelectorAll('rect[fill="#0d1730"]')) { const q = z.getBoundingClientRect(); T.forEach((t, i) => { if (!t.classList.contains('con') && inter(rt[i], q, 3)) pb.push(dit() + `« ${t.textContent} » sur la console`); }); }
        /* un bord de zone qui barre un texte */
        for (const z of b.querySelectorAll('rect[fill-opacity]')) { const q = z.getBoundingClientRect(); T.forEach((t, i) => { const r = rt[i]; if (r.left < q.right && r.right > q.left && ((r.top + 5 < q.bottom && r.bottom - 5 > q.bottom) || (r.top + 5 < q.top && r.bottom - 5 > q.top))) pb.push(dit() + `le bord d’une zone barre « ${t.textContent} »`); if (r.top < q.bottom && r.bottom > q.top && ((r.left + 4 < q.right && r.right - 4 > q.right) || (r.left + 4 < q.left && r.right - 4 > q.left))) pb.push(dit() + `le côté d’une zone coupe « ${t.textContent} »`); }); }
      } }
    b.remove(); return { pb, n, l: Object.keys(LC.L).length, miss: window.__t.J.ALL ? [] : [] };
  });
  console.log(R.l + ' leçons, ' + R.n + ' dessins'); R.pb.forEach(x => console.log('  ✗ ' + x));
  let ko = R.pb.length;
  if (!process.argv[2]) for (const id of await p.evaluate(() => Object.keys(window.__t.J.LC.L))) {
    await p.evaluate(i => window.__t.J.LC.ouvre(i, f => window.__fait = f), id); const N = await p.evaluate(i => { const X = window.__t.J.LC.L[i]; return [X.e.length, X.x.length]; }, id);
    for (let i = 0; i < N[0]; i++) await p.click('[data-k="suite"]');
    for (let i = 0; i < N[1]; i++) {
      if (!await p.isDisabled('[data-k="suite"]')) { ko++; console.log('  ✗ ' + id + ' : on peut sauter l’essai'); }
      const tap = await p.evaluate(([a, k]) => window.__t.J.LC.L[a].x[k].b, [id, i]);
      const faux = tap ? await p.evaluate(b => [...document.querySelectorAll('#lcn [data-t]')].map(x => x.dataset.t).find(x => x !== b), tap) : null;
      await p.evaluate(s => document.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true })), tap ? `#lcn [data-t="${faux}"]` : '#lcn [data-r="1"]');
      if (!/Essaie encore/.test(await p.textContent('#lcn .ret')) || !await p.isDisabled('[data-k="suite"]')) { ko++; console.log('  ✗ ' + id + ' : mauvaise réponse mal traitée'); }
      await p.evaluate(s => document.querySelector(s).dispatchEvent(new MouseEvent('click', { bubbles: true })), tap ? `#lcn [data-t="${tap}"]` : '#lcn [data-r="0"]');
      if (await p.isDisabled('[data-k="suite"]')) { ko++; console.log('  ✗ ' + id + ' : bonne réponse refusée'); } else await p.click('[data-k="suite"]');
    }
    if (await p.evaluate(i => !window.__fait || !window.__t.S().lec[i] || !!document.getElementById('lcn'), id)) { ko++; console.log('  ✗ ' + id + ' : pas terminée'); }
  }
  console.log(p.erreurs.filter(e => /exception/.test(e))); console.log(ko ? ko + ' point(s) à revoir' : 'OK'); await nav.close(); srv.close(); process.exit(ko ? 1 : 0);
})().catch(e => { console.error('ECHEC', e); process.exit(1); });
