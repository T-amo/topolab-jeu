/* Un joueur simulé qui n'utilise que de vrais gestes : clics, touchers, saisie clavier. */
const { dort } = require('./outils');
module.exports = (p, tactile) => {
  const J = {};
  J.presse = async (x, y) => tactile ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
  J.bouton = async sel => { const b = p.locator(sel).first(); await b.waitFor({ state: 'visible', timeout: 15000 }); tactile ? await b.tap() : await b.click(); };
  J.appareil = async id => { const q = await p.evaluate(i => window.__t.G() ? window.__t.G().pointe(i) : (r => r && [r.left + r.width / 2, r.top + r.height / 2])(document.querySelector(`[data-d="${i}"] .h`)?.getBoundingClientRect()), id); if (!q) throw Error('appareil introuvable : ' + id); await J.presse(q[0], q[1]); await dort(420); };
  J.mode = async k => { if (await p.evaluate(() => window.__t.mode()) !== k) { await J.bouton(`[data-a="mode:${k}"]`); await dort(200); } };
  J.msg = () => p.evaluate(() => document.getElementById('msg') && document.getElementById('msg').textContent);
  J.libre = async () => p.waitForFunction(() => !window.__t.busy(), null, { timeout: 60000 });
  J.cable = async (a, b) => { await J.mode('cable'); await J.appareil(a); await J.appareil(b); return J.msg(); };
  J.poser = async k => { await J.appareil('_slot'); await J.bouton(`[data-a="buy:${k}"]`); await p.waitForFunction(() => !document.getElementById('dlg').open); await dort(700); };
  J.ouvrir = async id => { await J.mode('conf'); await J.appareil(id); await p.waitForFunction(() => document.getElementById('dlg').open, null, { timeout: 8000 }); await dort(200); };
  J.regler = async (id, v) => {
    await J.ouvrir(id);
    for (const k in v) {
      if (k === 'vlan') await p.selectOption('#f_vlan', String(v[k]));
      else if (typeof v[k] === 'boolean') { if (await p.isChecked('#f_' + k) !== v[k]) tactile ? await p.tap('#f_' + k) : await p.click('#f_' + k); }
      else await p.fill('#f_' + k, String(v[k]));
    }
    await J.bouton(`[data-a="apply:${id}"]`); await dort(600);
    if (await p.evaluate(() => document.getElementById('dlg').open)) return 'REFUSÉ : ' + await p.textContent('#ferr');
    return J.msg();
  };
  J.tester = async (a, b) => { await J.mode('test'); await J.appareil(a); await J.appareil(b); await J.libre(); await dort(150); return J.msg(); };
  J.livrer = async () => { await J.bouton('[data-a="deliver"]'); await dort(500); await J.libre(); await p.waitForFunction(() => document.getElementById('dlg').open || document.getElementById('pir') || (document.getElementById('msg') && document.getElementById('msg').className === 'bad'), null, { timeout: 60000 }); return p.evaluate(() => document.getElementById('dlg').open ? 'LIVRÉ' : document.getElementById('pir') ? 'PIRATES' : document.getElementById('msg').textContent); };
  J.facture = () => p.evaluate(() => [...document.querySelectorAll('#sheet .bill > *')].map(e => e.textContent).join(' ').replace(/\s+/g, ' '));
  J.quiz = async juste => { const q = await p.evaluate(() => [...document.querySelectorAll('#sheet .ans button')].map(b => [b.dataset.a, b.textContent])); if (!q.length) return; const id = q[0][0].split(':')[1].split('-')[0], bon = await p.evaluate(i => window.__t.ALL.find(m => m.id === i).q[2], id); const c = q.find(x => (+x[0].split('-')[1] === bon) === juste); await J.bouton(`[data-a="${c[0]}"]`); await p.waitForFunction(() => !document.querySelector('#sheet .ans'), null, { timeout: 8000 }); await dort(300); await J.fermer(); };
  J.fermer = async () => { if (await p.evaluate(() => document.getElementById('dlg').open)) { await J.bouton('#sheet [data-a="close"]'); await dort(500); } };
  /* passe les scènes (nouvel objet, pirates) et revient en ville */
  J.ville = async () => { for (let i = 0; i < 40; i++) { const e = await p.evaluate(() => document.getElementById('pir') ? 'pir' : document.getElementById('dlg').open ? 'dlg' : document.querySelector('.evo') ? 'evo' : window.__t.S().evo && window.__t.S().evo.length ? 'attend' : window.__t.S().tab !== 'ville' ? 'tab' : 'ville'); if (e === 'ville') { await dort(1300); if (await p.evaluate(() => !document.getElementById('pir') && !document.getElementById('dlg').open)) return; continue; } if (e === 'pir') await J.bouton('#pir .ps'); if (e === 'dlg') await J.fermer(); if (e === 'evo') await J.bouton('[data-a="evosuite"]'); if (e === 'tab') await J.bouton('[data-a="tab:ville"]'); await dort(600); } throw Error('pas revenu en ville'); };
  J.commencer = async id => { await J.ville(); await J.bouton(`#view [data-a="brief:${id}"]`); await dort(500); await J.bouton(`[data-a="play:${id}"]`); await p.waitForSelector('#mission', { timeout: 20000 }); await p.waitForFunction(() => !document.getElementById('wipe').classList.contains('on'), null, { timeout: 10000 }); await dort(1500); };
  J.etat = () => p.evaluate(() => { const s = window.__t.S(); return { cash: s.cash, lvl: s.lvl, done: s.done, cur: s.cur && s.cur.id, tab: s.tab, vol: s.vol }; });
  return J;
};
