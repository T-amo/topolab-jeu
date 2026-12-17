/* Le simulateur complet ouvert dans le jeu : ouverture, projet de mission, enregistrement, retour, tailles.
   Le jeu est servi dans un cadre isolé comme sur une page hébergée. */
const { serveur, expose, navigateur, page, dort } = require('./outils');
const fs = require('fs');
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur(); let ko = 0;
  const dit = (ok, t) => { ok || ko++; console.log((ok ? 'ok  ' : 'KO  ') + t); };
  for (const [nom, o] of [['pc', { taille: { width: 1280, height: 800 } }], ['tel', { taille: { width: 390, height: 780 }, tactile: 1, mobile: 1, dpr: 2 }], ['petit', { taille: { width: 320, height: 568 }, tactile: 1, mobile: 1 }], ['couche', { taille: { width: 844, height: 390 }, tactile: 1, mobile: 1 }]]) {
    const p = await page(nav, srv, { ...o, sans3d: true, calme: true });
    const ko0 = p.erreurs.length, va = s => o.tactile ? p.tap(s) : p.click(s);
    await p.click('[data-a="tab:cours"]'); await dort(300); await p.screenshot({ path: `tests/captures/labo-${nom}-0-cours.png` });
    await p.click('[data-a="labo"]'); await p.waitForSelector('#labo.pret', { timeout: 20000 }); await dort(700);
    const fr = p.frames().find(f => /simulateur\.html/.test(f.url())); dit(!!fr, nom + ' : le simulateur démarre');
    await p.screenshot({ path: `tests/captures/labo-${nom}-1-accueil.png` });
    dit(await fr.evaluate(() => { try { return !indexedDB || origin === 'null'; } catch { return true; } }), nom + ' : cadre isolé (origine null)');
    // un projet d'exemple, modifié, enregistré
    await fr.click('text=Projet d’exemple'); await dort(700); await p.screenshot({ path: `tests/captures/labo-${nom}-2-exemple.png` });
    await fr.click('.file-menu summary'); await fr.click('.filebar >> text=Enregistrer'); await dort(500);
    const toast = await fr.evaluate(() => [...document.querySelectorAll('.toast')].map(t => t.textContent).join('|')); dit(/enregistré/i.test(toast), nom + ' : ' + toast);
    const garde = await p.evaluate(async () => new Promise(r => { const q = indexedDB.open('topolab-labo', 1); q.onsuccess = () => { const s = q.result.transaction('projets').objectStore('projets').getAll(); s.onsuccess = () => r(s.result.map(x => x.name)); }; })); dit(garde.length >= 1, nom + ' : gardé par le jeu : ' + garde);
    await va('#labo header button'); await dort(300); dit(await p.evaluate(() => document.querySelector('#labo').hidden && !window.__pause), nom + ' : retour au jeu');
    const partie = () => p.evaluate(() => { const s = JSON.parse(localStorage.getItem('topolab-entreprise-1')); return JSON.stringify([s.cash, s.lvl, s.done, s.monde, s.team]); }), avant = await partie();
    // une autre visite : la page est rechargée, le projet est toujours là
    await p.reload(); await p.waitForSelector('#top'); await p.click('[data-a="tab:cours"]'); await p.click('[data-a="labo"]'); await p.waitForSelector('#labo.pret'); await dort(500);
    const fr2 = p.frames().find(f => /simulateur\.html/.test(f.url())); await fr2.click('.file-menu summary'); await fr2.click('.filebar >> text=Ouvrir'); await dort(400);
    dit((await fr2.evaluate(() => document.body.innerText)).includes(garde[0]), nom + ' : le projet est retrouvé après rechargement'); await p.screenshot({ path: `tests/captures/labo-${nom}-3-projets.png` });
    await p.keyboard.press('Escape'); await dort(200); if (await p.evaluate(() => !document.querySelector('#labo').hidden)) await va('#labo header button');
    dit(avant === await partie(), nom + ' : la partie n’a pas bougé');
    // tous les réseaux du monde 3 s'ouvrent dans le labo, sans erreur
    await p.evaluate(() => __t.J.chargeM3());
    const ids = await p.evaluate(() => __t.J.m3.jeu.MS.map(m => m.id)); const bilan = [];
    for (const id of nom === 'pc' ? ids : ['t1', 't14']) {
      const txt = await p.evaluate(i => { const J = __t.J, O = J.m3.outils, m = J.m3.jeu.MS.find(m => m.id === i); const s0 = J.S.cur, w = J.S.monde; J.S.monde = 3; J.S.cur = { id: i, p: O.neuf(m) }; const t = O.versLabo(); J.S.cur = s0; J.S.monde = w; return t; }, id);
      await p.evaluate(t => __t.A.labo(t), txt); await dort(500); const f = p.frames().find(f => /simulateur\.html/.test(f.url()));
      const b = f.locator('text=Ne pas enregistrer'); if (await b.count()) { await b.first().click(); await dort(400); }
      const st = await f.evaluate(() => ({ n: document.querySelector('.project-name').value, t: [...document.querySelectorAll('.toast')].map(t => t.textContent).join('|') })); bilan.push(st.n); if (/impossible|refus/i.test(st.t)) dit(false, id + ' ' + st.t);
      if (['t1', 't7', 't14'].includes(id)) await p.screenshot({ path: `tests/captures/labo-${nom}-4-${id}.png` });
      if (id === 't14') { const tb = await f.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight]); dit(tb[0] <= 1, nom + ' : rien ne dépasse ' + tb); }
      await p.evaluate(() => document.querySelector('#labo header button').click());
    }
    dit(new Set(bilan).size === bilan.length, nom + ' : réseaux ouverts : ' + bilan.join(', '));
    const er = p.erreurs.slice(ko0).filter(e => !/voix-|404|Failed to load|g3|3D indisponible/.test(e)); dit(!er.length, nom + ' : pas d’erreur ' + er.slice(0, 3)); await p.ctx.close();
  }
  await nav.close(); srv.close(); console.log(ko ? ko + ' problèmes' : 'tout est bon'); process.exit(ko ? 1 : 0);
})();
