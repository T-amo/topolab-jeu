/* Onze tailles d'écran, douze écrans du jeu : débordements, boutons trop petits, éléments cachés. */
const { serveur, expose, navigateur, page, dort } = require('./outils');
const fs = require('fs'), D = __dirname + '/captures/tailles/'; fs.mkdirSync(D, { recursive: true });
const T = [[320, 568], [360, 640], [375, 667], [390, 844], [412, 915], [667, 375], [844, 390], [768, 1024], [1024, 768], [1366, 768], [1920, 1080]];
const partie = { cash: 1234, lvl: 3, done: { r1: 3, r2: 3, r3: 3, s1: 3, s2: 3, b1: 3, b2: 3, b3: 3, h1: 3 }, team: { malo: 1 }, rest: {}, tickets: [], cur: null, tab: 'ville', jobs: 0, vu: { h1: 1 } };
const juge = () => {
  const W = innerWidth, H = innerHeight, vu = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.opacity !== '0' && !e.closest('[hidden]'); };
  const top = document.querySelector('#pir') || document.querySelector('#lec') || document.querySelector('dialog[open]') || document.body, o = [];
  if (document.scrollingElement.scrollWidth > W + 1) o.push('défilement horizontal de ' + (document.scrollingElement.scrollWidth - W) + ' px');
  for (const e of top.querySelectorAll('button,input,select,summary')) {
    if (!vu(e) || e.classList.contains('l3')) continue; const r = e.getBoundingClientRect(), n = (e.getAttribute('aria-label') || e.textContent || e.id).trim().replace(/\s+/g, ' ').slice(0, 34);
    if (r.right > W + 1 || r.left < -1) o.push('sort de l’écran : ' + n);
    if (e.type !== 'checkbox' && (r.height < 43.5 || r.width < 43.5)) o.push('cible petite ' + Math.round(r.width) + '×' + Math.round(r.height) + ' : ' + n);
    if (e.scrollWidth > e.clientWidth + 2) o.push('texte coupé : ' + n);
  }
  for (const e of top.querySelectorAll('h1,h2,h3,p,span,b,label')) if (vu(e) && !e.closest('.labs') && e.scrollWidth > e.clientWidth + 3 && getComputedStyle(e).display !== 'inline' && !e.classList.contains('sr')) o.push('texte déborde : ' + e.textContent.trim().slice(0, 30));
  /* étiquettes 3D qui se chevauchent ou sortent */
  const L = [...document.querySelectorAll('.labs .l3')].filter(vu).map(e => [e.textContent, e.getBoundingClientRect()]), z = document.querySelector('#b3'); if (z && top === document.body) { const Z = z.getBoundingClientRect(); for (const [n, r] of L) if (r.left < Z.left - 2 || r.right > Z.right + 2 || r.bottom > Z.bottom + 2 || r.top < Z.top - 2) o.push('étiquette hors du plan : ' + n); for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i][1], b = L[j][1], x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 6 && y > 6) o.push('étiquettes superposées : ' + L[i][0] + ' / ' + L[j][0]); } o.push('plan ' + Math.round(Z.width) + '×' + Math.round(Z.height)); }
  if (top.tagName === 'DIALOG' && top.scrollHeight > top.clientHeight + 2) o.push('fenêtre à faire défiler (' + top.clientHeight + ' sur ' + top.scrollHeight + ' px)');
  return [...new Set(o)];
};
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur(), res = {};
  for (const [w, h] of T) {
    const tac = w < 1100, p = await page(nav, srv, { taille: { width: w, height: h }, tactile: tac, mobile: tac, partie, avancer: process.argv[2] === 'avec' }), k = w + '×' + h, r = res[k] = {};
    const note = async n => { await dort(700); r[n] = await p.evaluate(juge); await p.screenshot({ path: D + w + 'x' + h + '-' + n + '.png' }); };
    const va = (id, mod) => p.evaluate(([id]) => { const t = window.__t, m = t.ALL.find(m => m.id === id), n = m.site.base(); m.mod(n); t.S().tab = 'ville'; t.setS({ ...t.S(), cur: { k: 'm', id, net: n, fails: 0, v: 3, uid: id } }); }, [id]);
    try {
      await dort(1800); await note('ville'); await p.evaluate(() => window.__t.A.brief('k1')); await note('brief'); await p.evaluate(() => window.__t.A.close());
      await va('b3'); await dort(1600); await note('mission-bureaux'); await p.evaluate(() => window.__t.A.agir('conf-pc1')); await note('reglage-poste'); await p.evaluate(() => window.__t.A.close());
      await va('k2'); await dort(1600); await note('mission-banque'); await p.evaluate(() => window.__t.A.shop()); await note('catalogue'); await p.evaluate(() => window.__t.A.close()); await p.evaluate(() => window.__t.A.agir('conf-fw')); await note('pare-feu'); await p.evaluate(() => window.__t.A.close());
      await p.evaluate(() => { const t = window.__t; t.setS({ ...t.S(), cur: null, tab: 'sav' }); }); await note('depannages'); await p.evaluate(() => window.__t.A.tab('boite')); await note('entreprise'); await p.evaluate(() => window.__t.A.tab('cours')); await note('cours');
      await p.evaluate(() => window.__t.A.film('vlan')); await dort(500); await p.evaluate(() => window.Cours.aller(52)); await note('lecon'); await p.evaluate(() => window.Cours.fermer()); await p.evaluate(() => window.Pirates.mails(() => {}, () => {})); await note('mails'); await p.evaluate(() => window.Pirates.fermer());
    } catch (e) { r.ECHEC = e.message.split('\n')[0]; }
    console.log('\n### ' + k); for (const n in r) { const u = r[n]; if (u.length) console.log('  ' + n.padEnd(17) + (Array.isArray(u) ? u.join(' ; ') : u)); }
    const e = p.erreurs.filter(e => !/ERR_FAILED|GPU stall/.test(e)); if (e.length) console.log('  erreurs : ' + e.join(' / ')); await p.ctx.close();
  }
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
