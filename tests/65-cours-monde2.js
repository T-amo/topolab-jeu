/* Les trois petits cours ajoutés : images de chaque moment, jeu juste et faux, question, tailles. */
const { serveur, expose, navigateur, page, dort } = require('./outils');
const IDS = ['stp', 'mur', 'copie'];
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur(); let ko = 0;
  const dit = (ok, t) => { ok || ko++; console.log((ok ? 'ok  ' : 'KO  ') + t); };
  for (const [nom, o] of [['pc', { taille: { width: 1000, height: 640 } }], ['tel', { taille: { width: 390, height: 780 }, tactile: 1, mobile: 1 }], ['petit', { taille: { width: 320, height: 568 }, tactile: 1, mobile: 1 }]]) {
    const p = await page(nav, srv, { ...o, sans3d: true, calme: false });
    for (const id of IDS) {
      const fin = await p.evaluate(i => { window.__fini = []; const r = n => {}; Cours.open(i, { son: r, sonOn: () => true, air: r, doux: r, fini: k => __fini.push(k), ferme: r }); return Cours.B(i); }, id);
      await dort(400);
      await p.screenshot({ path: `tests/captures/cours-${nom}-${id}-00.png` });
      await p.click('#lec [data-l="go"]'); await dort(300);
      if (nom === 'pc') {
        // une image au début et à la fin de chaque phrase
        const t = await p.evaluate(i => { const m = Cours.rep(i), s = new Set(); for (const c in m) for (const k in m[c]) s.add(+(m[c][k] + 0.9).toFixed(2)); const b = Cours.B(i); return [...s].filter(x => x < b[3].f - .1).sort((a, c) => a - c); }, id);
        let n = 1; for (const x of t) { await p.evaluate(v => Cours.aller(v), x); await dort(130); await p.locator('#lec .sc canvas').screenshot({ path: `tests/captures/cours-${nom}-${id}-${String(n++).padStart(2, '0')}.png` }); }
      }
      // le jeu : d'abord faux, puis juste
      const etat = () => p.evaluate(() => Cours.etat), va = async k => { await p.click(`#lec nav [data-l="ch${k}"]`); await dort(200); };
      const attend = async (f, ms = 40000) => { const t0 = Date.now(); for (;;) { const e = await etat(); if (f(e)) return e; if (Date.now() - t0 > ms) return null; await dort(150); } };
      await va(3); await attend(e => !e.run); const J = x => p.click(`#lec .ui [data-j="${x}"]`);
      await p.screenshot({ path: `tests/captures/cours-${nom}-${id}-jeu.png` });
      const essais = id === 'stp' ? [[['ok'], 0], [['4', '0', '1', 'ok'], 0], [['1', 'ok'], 1]] : id === 'mur' ? [[['ok'], 0], [['1', '2', 'ok'], 1]] : [[['0', 'ok'], 0], [['1', '3', 'ok'], 0], [['3', '2', 'ok'], 0], [['1', '3', 'ok'], 1]];
      for (const [s, juste] of essais) {
        for (const x of s) await J(x); await dort(1500); const st = (await etat()).txt; await p.screenshot({ path: `tests/captures/cours-${nom}-${id}-jeu-${juste ? 'juste' : 'faux'}.png` }); await attend(e => !e.run);
        const g = await p.evaluate(() => !!document.querySelector('#lec .ui [data-l="ch4"]')); dit(g === !!juste, `${nom} ${id} jeu ${s.join(' ')} : ${juste ? 'gagné' : 'refusé'} « ${st} »`);
      }
      await p.click('#lec .ui [data-l="ch4"]'); await attend(e => !e.run); await p.screenshot({ path: `tests/captures/cours-${nom}-${id}-question.png` });
      await p.click('#lec .ui [data-l="r1"]'); await dort(900); await attend(e => !e.run); await p.click('#lec .ui [data-l="r0"]'); await dort(1200); await p.screenshot({ path: `tests/captures/cours-${nom}-${id}-question2.png` });
      const f = await attend(e => e.fini); dit(!!f, `${nom} ${id} terminé`); await dort(200); await p.screenshot({ path: `tests/captures/cours-${nom}-${id}-zfin.png` });
      const deb = await p.evaluate(() => { const l = document.querySelector('#lec'); return [l.scrollWidth - l.clientWidth, document.documentElement.scrollWidth - innerWidth]; }); dit(deb[0] <= 0 && deb[1] <= 0, `${nom} ${id} rien ne dépasse`);
      dit((await p.evaluate(() => __fini.join())) === id, `${nom} ${id} noté comme fait`); await p.click('#lec .ui [data-l="fin"]');
    }
    dit(!p.erreurs.filter(e => !/voix-|404|Failed to load|3D indisponible/.test(e)).length, `${nom} pas d'erreur ${p.erreurs.filter(e => !/voix-|404|Failed to load|3D indisponible/.test(e)).slice(0, 3)}`);
    await p.ctx.close();
  }
  await nav.close(); srv.close(); console.log(ko ? ko + ' problèmes' : 'tout est bon'); process.exit(ko ? 1 : 0);
})();
