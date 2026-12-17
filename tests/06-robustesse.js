/* Sauvegarde, rechargement, clavier, gestes pressés, scènes interrompues. En 3D, comme chez le joueur. */
const { serveur, expose, navigateur, page, dort } = require('./outils');
const D = __dirname + '/captures/';
const base = { cash: 0, lvl: 0, done: {}, team: {}, rest: {}, tickets: [], cur: null, tab: 'ville', jobs: 0 };
const que = process.argv.slice(2);
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur();
  const cas = async (nom, o, f) => { if (que.length && !que.some(q => nom.startsWith(q))) return; const p = await page(nav, srv, { avancer: false, ...o }), J = require('./joueur')(p, o.tactile); let r; try { r = await f(p, J); } catch (e) { r = 'ERREUR D’ESSAI : ' + e.message.split('\n')[0]; await p.screenshot({ path: D + 'rob-' + nom.slice(0, 2).trim() + '-echec.png' }); } const e = p.erreurs.filter(e => !/ERR_FAILED|GPU stall/.test(e)); console.log('\n■ ' + nom + '\n  ' + (typeof r === 'string' ? r : JSON.stringify(r, null, 1).replace(/\n/g, '\n  ')) + (e.length ? '\n  ⚠ ' + e.join(' / ') : '')); await p.ctx.close(); };

  await cas('1. Recharger la page au milieu d’une mission', {}, async (p, J) => {
    await J.commencer('r1'); await J.poser('s1'); await J.cable('box', 'sw'); await J.cable('c1', 'sw'); await J.cable('pr', 'sw'); await J.tester('c1', 'pr');
    const lu = () => p.evaluate(() => ({ cables: window.__t.S().cur?.net.links.map(l => l.join('-')).join(' '), coches: [...document.querySelectorAll('#goals li')].map(l => l.querySelector('svg').getAttribute('aria-label') + ' : ' + l.textContent.trim()) }));
    const av = await lu(); await p.reload(); await p.waitForSelector('#mission', { timeout: 20000 }); await dort(1500); return { avant: av, apres: await lu() };
  });
  await cas('2. Mission au clavier seul (Tab, Entrée)', {}, async (p, J) => {
    await J.commencer('r1'); const va = async (test, max = 60) => { for (let i = 0; i < max; i++) { if (await p.evaluate(test)) return i; await p.keyboard.press('Tab'); await dort(40); } throw Error('impossible d’atteindre au clavier : ' + test); };
    const n = []; n.push(await va(`document.activeElement?.dataset?.d==='_slot'`)); await p.keyboard.press('Enter'); await dort(700); n.push(await va(`document.activeElement?.dataset?.a==='buy:s1'`)); await p.keyboard.press('Enter'); await dort(1200);
    for (const x of ['box', 'c1', 'c2', 'pr']) { n.push(await va(`document.activeElement?.dataset?.d==='${x}'`)); await p.keyboard.press('Enter'); await dort(400); n.push(await va(`document.activeElement?.dataset?.d==='sw'`)); await p.keyboard.press('Enter'); await dort(500); }
    const liens = await p.evaluate(() => window.__t.S().cur.net.links.map(l => l.join('-')).join(' ')); n.push(await va(`document.activeElement?.dataset?.a==='deliver'`)); await p.keyboard.press('Enter'); await dort(800); await J.libre(); await p.waitForFunction(() => document.getElementById('dlg').open, null, { timeout: 30000 }); return { tabulations: n.join(' '), liens, facture: await J.facture() };
  });
  await cas('3. Réglage d’une adresse : touche Entrée, clic à côté, Échap', {}, async (p, J) => {
    await J.ville(); await p.evaluate(() => { const t = window.__t, m = t.ALL.find(m => m.id === 'r2'), n = m.site.base(); m.mod(n); t.setS({ ...t.S(), cur: { k: 'm', id: 'r2', net: n, fails: 0, v: 3 } }); }); await dort(1500);
    const o = {}, ip = () => p.evaluate(() => window.__t.D(window.__t.S().cur.net, 'pr').ip), ouvert = () => p.evaluate(() => document.getElementById('dlg').open);
    await J.ouvrir('pr'); await p.fill('#f_ip', '192.168.1.50'); await p.press('#f_ip', 'Enter'); await dort(600); o.entree = (await ouvert()) ? 'rien ne se passe, la fenêtre reste ouverte, adresse = ' + await ip() : 'enregistré ' + await ip();
    await p.mouse.click(8, 400); await dort(500); o.clic_a_cote = (await ouvert()) ? 'fenêtre gardée' : 'fenêtre fermée, saisie perdue, adresse = ' + await ip();
    if (!(await ouvert())) await J.ouvrir('pr'); await p.fill('#f_ip', '192.168.1.50'); await p.keyboard.press('Escape'); await dort(400); o.echap = 'fermée : ' + !(await ouvert()) + ', adresse = ' + await ip(); return o;
  });
  await cas('4. Déménager puis changer d’onglet pendant l’animation', { partie: { ...base, cash: 600, done: { r1: 3, r2: 3, r3: 3 } } }, async (p, J) => {
    await J.ville(); await J.bouton('#view [data-a="up"]'); await dort(900); await J.bouton('[data-a="tab:boite"]'); await dort(250); const pendant = JSON.parse(await p.evaluate(() => localStorage.getItem('topolab-entreprise-1'))); await dort(6000); const e = await J.etat(); return { sauvegarde_pendant: { cash: pendant.cash, lvl: pendant.lvl }, apres: { cash: e.cash, lvl: e.lvl }, bloque: await p.evaluate(() => window.__t.monte()) };
  });
  await cas('5. Fermer la page pendant le déménagement, après un changement d’onglet', { partie: { ...base, cash: 600, done: { r1: 3, r2: 3, r3: 3 } } }, async (p, J) => {
    await J.ville(); await J.bouton('#view [data-a="up"]'); await dort(900); await J.bouton('[data-a="tab:boite"]'); await dort(250); await p.reload(); await p.waitForSelector('#top'); await dort(1200); const e = await J.etat(); return { cash: e.cash, lvl: e.lvl, verdict: e.cash < 600 && e.lvl === 0 ? 'ARGENT PERDU : 500 € payés, toujours au garage' : 'rien de perdu' };
  });
  await cas('6. Double appui nerveux sur les gros boutons', {}, async (p, J) => {
    await J.ville(); await p.dblclick('[data-a="brief:r1"]'); await dort(700); const b = p.locator('[data-a="play:r1"]'); await b.click(); await b.click({ timeout: 800 }).catch(() => {}); await p.waitForSelector('#mission'); await dort(2500); await J.poser('s1'); for (const x of ['box', 'c1', 'c2', 'pr']) await J.cable(x, 'sw');
    await p.evaluate(() => { const d = document.querySelector('[data-a="deliver"]'); for (let i = 0; i < 4; i++) d.click(); }); await p.waitForFunction(() => document.getElementById('dlg').open, null, { timeout: 30000 }); await dort(400); const f = await J.facture(), c0 = (await J.etat()).cash; await p.evaluate(() => { const bon = [...document.querySelectorAll('#sheet .ans button')].find(b => b.dataset.a.endsWith('-0')); for (let i = 0; i < 4; i++) bon.click(); }); await dort(2500); return { facture: f, cash_avant_quiz: c0, cash_apres: (await J.etat()).cash };
  });
  await cas('7. Rejouer une mission livrée en boucle', { partie: { ...base, cash: 0, lvl: 3, done: { r1: 3, r2: 3, r3: 3, s1: 3, s2: 3, b1: 3, b2: 3, b3: 3, h1: 3, k1: 3, h2: 3, k2: 3, h3: 3, k3: 3 }, vu: { h1: 1, h2: 1, h3: 1, fin: 1 } } }, async (p, J) => {
    await J.ville(); await p.evaluate(() => window.__t.A.play('b2')); await p.waitForSelector('#mission'); await dort(2500); await J.regler('pc1', { dns: '1.1.1.1' }); const r = await J.livrer(); await dort(400); return { r, facture: await J.facture(), gestes: 'un seul réglage', dispo: 'illimité' };
  });
  await cas('8. Que reste-t-il d’un message d’erreur ?', {}, async (p, J) => {
    await J.ville(); await p.evaluate(() => { const t = window.__t, m = t.ALL.find(m => m.id === 'r2'), n = m.site.base(); m.mod(n); t.setS({ ...t.S(), cur: { k: 'm', id: 'r2', net: n, fails: 0, v: 3 } }); }); await dort(1500); await J.tester('c1', 'pr'); const t0 = Date.now(), m = await J.msg(); await p.waitForFunction(() => document.getElementById('msg').classList.contains('off'), null, { timeout: 20000 }); return { message: m, efface_apres: ((Date.now() - t0) / 1000).toFixed(1) + ' s', relire_la_demande_du_client: await p.evaluate(() => !!document.querySelector('#mission [data-a^="brief"], #mission [data-a="rappel"]')) ? 'possible' : 'impossible sans quitter la mission (travail perdu)' };
  });
  await cas('9. Sauvegarde abîmée ou incomplète', {}, async (p) => {
    const o = {}; for (const [k, v] of [['illisible', '{"cash":12'], ['vide', ''], ['sans missions', '{"cash":500}'], ['dépannage disparu', JSON.stringify({ ...base, done: { r1: 3, r2: 3, r3: 3 }, cur: { k: 't', id: 'zzz', net: { dev: [], links: [] }, v: 3 } })], ['mission inconnue', JSON.stringify({ ...base, cur: { k: 'm', id: 'zzz', net: { dev: [], links: [] }, v: 3 } })]]) { await p.evaluate(v => localStorage.setItem('topolab-entreprise-1', v), v); p.erreurs.length = 0; await p.reload(); await dort(2500); o[k] = (await p.evaluate(() => document.querySelector('#top,#mission') ? 'le jeu s’ouvre' : 'ÉCRAN DE CHARGEMENT BLOQUÉ : ' + document.getElementById('app').textContent.trim())) + (p.erreurs.filter(e => /exception/.test(e)).length ? ' (' + p.erreurs.filter(e => /exception/.test(e))[0] + ')' : ''); } p.erreurs.length = 0; return o;
  });
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
