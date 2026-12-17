/* Partie complète jouée avec de vrais gestes, du garage à la banque.
   usage : node 03-parcours.js pc|tel [captures] */
const { serveur, expose, navigateur, page, dort } = require('./outils');
const fs = require('fs'), D = __dirname + '/captures/'; fs.mkdirSync(D, { recursive: true });
const qui = process.argv[2] || 'pc', tel = qui === 'tel';
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur();
  const p = await page(nav, srv, tel ? { taille: { width: 390, height: 844 }, tactile: true, mobile: true, avancer: false } : { avancer: false });
  const J = require('./joueur')(p, tel), t0 = Date.now(), log = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(0).padStart(4) + ' s ', ...a);
  let cap = 0; const photo = async n => p.screenshot({ path: `${D}${qui}-jeu-${String(++cap).padStart(2, '0')}-${n}.png` });
  const fin = async (id) => { const r = await J.livrer(); if (r !== 'LIVRÉ') { if (r === 'PIRATES') { await J.bouton('#pir .ps'); await p.waitForFunction(() => document.getElementById('dlg').open, null, { timeout: 8000 }); } else throw Error(id + ' non livrée : ' + r); } await dort(500); log(id, '→', await J.facture()); if (id === 'r1') await photo('facture'); await J.quiz(true); };
  const demenage = async () => { await J.ville(); await J.bouton('#view [data-a="up"]'); await p.waitForFunction(() => document.querySelector('.evo'), null, { timeout: 30000 }); await dort(800); log('déménagement', JSON.stringify(await J.etat())); await J.ville(); };
  try {
    await J.commencer('r1'); await J.poser('s1'); for (const x of ['box', 'c1', 'c2', 'pr']) log('r1 câble', x, '→', await J.cable(x, 'sw'));
    log('r1 test c1→pr :', await J.tester('c1', 'pr')); log('r1 test c1→net :', await J.tester('c1', 'net')); await photo('r1-cable'); await fin('r1');
    await J.commencer('r2'); log('r2 test c1→pr :', await J.tester('c1', 'pr')); await photo('r2-panne'); log('r2 réglage :', await J.regler('pr', { ip: '192.168.1.50', gw: '192.168.1.1' })); log('r2 test :', await J.tester('c1', 'pr')); await fin('r2');
    await J.commencer('r3'); await J.poser('w1'); log('r3 câble :', await J.cable('ap', 'sw')); log('r3 test tél→net :', await J.tester('ph', 'net')); log('r3 réglage :', await J.regler('ph', { gw: '192.168.1.1' })); log('r3 test :', await J.tester('ph', 'net')); await fin('r3');
    await demenage();
    await J.commencer('s1'); log('s1 test :', await J.tester('ca', 'pr')); log('s1 réglage :', await J.regler('pc', { ip: '192.168.1.21' })); log('s1 test :', await J.tester('pc', 'pr')); await fin('s1');
    await J.commencer('s2'); log('s2 test :', await J.tester('t1', 'net')); log('s2 réglage :', await J.regler('box', { on: true, a: 100, b: 150 })); log('s2 test :', await J.tester('t1', 'net')); await fin('s2');
    await J.ville(); log('avant le bureau :', JSON.stringify(await J.etat()));
    await demenage();
    await J.commencer('b1'); await J.poser('s1'); for (const [a, b] of [['sw1', 'sw2'], ['pc2', 'sw2'], ['pc3', 'sw2']]) log('b1 câble', a, b, '→', await J.cable(a, b)); log('b1 test :', await J.tester('pc2', 'srv')); await photo('b1'); await fin('b1');
    await J.commencer('b2'); log('b2 test :', await J.tester('pc1', 'net')); log('b2 réglage :', await J.regler('pc1', { dns: '1.1.1.1' })); log('b2 test :', await J.tester('pc1', 'net')); await fin('b2');
    await J.commencer('b3'); log('b3 test compta :', await J.tester('pc3', 'srv')); log('b3 test invité :', await J.tester('inv', 'srv')); log('b3 borne :', await J.regler('ap', { vlan: 20 })); log('b3 compta :', await J.regler('pc3', { vlan: 10 })); log('b3 test invité :', await J.tester('inv', 'srv')); await photo('b3'); await fin('b3');
    /* pirates 1 */
    await J.ville(); log('pirates :', JSON.stringify(await J.etat())); await photo('pirates-alerte'); await J.bouton('[data-a="riposte:h1"]'); await dort(500); await J.bouton('[data-a="play:h1"]'); await p.waitForSelector('#mission'); await dort(2500); await photo('h1');
    log('h1 test boîtier :', await J.tester('pir', 'srv')); await J.mode('cable'); const q = await p.evaluate(() => window.__t.G().pointe('sw2-pir')); await J.presse(q[0], q[1]); await dort(500); await J.bouton('[data-a="coupe:sw2-pir"]'); await dort(400); log('h1 coupe :', await J.msg()); log('h1 câble :', await J.cable('pc2', 'sw2')); log('h1 réglage :', await J.regler('pc1', { ip: '192.168.10.21' })); await fin('h1');
    await J.ville(); log('avant le siège :', JSON.stringify(await J.etat()));
    await demenage();
    await J.commencer('k1'); log('k1 test net→db :', await J.tester('net', 'db')); await J.ouvrir('fw'); await photo('k1-parefeu'); await J.fermer(); log('k1 réglage :', await J.regler('fw', { r0: true, r1: false, r2: false, r3: true })); log('k1 test net→web :', await J.tester('net', 'web')); await fin('k1');
    await J.ville(); await J.bouton('[data-a="riposte:h2"]'); await dort(400); await J.bouton('[data-a="jeu:h2"]'); await p.waitForSelector('#pir [data-r]'); await photo('h2-mails');
    for (let i = 0; i < 6; i++) { const b = await p.evaluateHandle(() => [...document.querySelectorAll('#pir [data-r]')].find(b => b.juste)); tel ? await b.asElement().tap() : await b.asElement().click(); await dort(300); await J.bouton('#pir .pm .go'); await dort(300); } await J.bouton('#pir .pm .go'); await dort(600); await J.bouton('#pir .ps'); await dort(800); log('h2 →', await J.facture()); await J.fermer();
    await J.commencer('k2'); await J.poser('s3'); for (const [a, b] of [['fw', 'swB'], ['swC', 'swB'], ['db', 'swB'], ['web', 'swB']]) log('k2 câble', a, b, '→', await J.cable(a, b)); log('k2 test g1→db :', await J.tester('g1', 'db')); await photo('k2'); await fin('k2');
    await J.ville(); log('pluie de paquets : passée par un vrai jeu ci-dessous'); await J.bouton('[data-a="riposte:h3"]'); await dort(400); await J.bouton('[data-a="jeu:h3"]'); await dort(600); await photo('h3-regles'); await J.bouton('#pir .pm .go'); await dort(4000); await photo('h3-pluie');
    /* mini-jeu d'adresse : on laisse le mode démo du jeu gagner */ await p.evaluate(() => { window.__auto = 1; }); await p.waitForFunction(() => { const g = document.querySelector('#pir .pm:not([hidden]) .go'); return g && /Continuer|Réessayer/.test(g.textContent); }, null, { timeout: 60000 }); log('h3 :', await p.textContent('#pir .pm h2')); await p.evaluate(() => { window.__auto = 0; });
    if (/craqué/.test(await p.textContent('#pir .pm h2'))) { await J.bouton('#pir .pm .go'); await dort(400); await p.evaluate(() => { window.__auto = 1; }); await J.bouton('#pir .pm .go'); await p.waitForFunction(() => { const g = document.querySelector('#pir .pm:not([hidden]) .go'); return g && /Continuer/.test(g.textContent); }, null, { timeout: 60000 }); await p.evaluate(() => { window.__auto = 0; }); }
    await J.bouton('#pir .pm .go'); await dort(600); await J.bouton('#pir .ps'); await dort(800); log('h3 →', await J.facture()); await J.fermer();
    await J.commencer('k3'); log('k3 test g1→db :', await J.tester('g1', 'db')); log('k3 test net→web :', await J.tester('net', 'web')); log('k3', await J.cable('g2', 'swC')); log('k3', await J.cable('db', 'swB')); log('k3', await J.regler('g1', { ip: '192.168.10.21', gw: '192.168.10.1' })); log('k3', await J.regler('web', { vlan: 30 })); log('k3', await J.regler('fw', { r1: false })); await fin('k3');
    await J.ville(); await photo('fin'); log('FIN :', JSON.stringify(await J.etat()));
    log('texte de fin :', (await p.textContent('#view .next')).replace(/\s+/g, ' '));
    console.log('RÉSULTAT ' + qui + ' : partie terminée avec de vrais gestes');
  } catch (e) { console.log('ÉCHEC ' + qui + ' :', e.message.split('\n')[0]); await photo('echec'); console.log('message à l’écran :', await J.msg(), JSON.stringify(await J.etat())); }
  console.log('erreurs de page :', p.erreurs.filter(e => !/ERR_FAILED|GPU stall/.test(e)));
  fs.writeFileSync(`${__dirname}/captures/sauvegarde-${qui}.json`, await p.evaluate(() => localStorage.getItem('topolab-entreprise-1')));
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
