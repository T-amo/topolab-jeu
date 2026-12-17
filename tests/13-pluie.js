/* La pluie de paquets jouée au doigt, avec un temps de réaction humain et des erreurs. */
const { serveur, expose, navigateur, page, dort } = require('./outils');
(async () => {
  const srv = await serveur(undefined, (n, b) => n === 'pirates.js' ? Buffer.from(b.toString('utf8').replace('mal=0;', 'mal=0;window.__pluie=()=>({Q:Q.map(q=>({p:q.p,x:q.x,y:q.y,id:q.id=q.id||Math.random()})),vies,te,on});')) : expose(n, b)), nav = await navigateur();
  for (const [nom, o, reac, err] of [['téléphone, joueur attentif (réaction 0,6 s)', { taille: { width: 390, height: 844 }, tactile: true, mobile: true }, 600, 0], ['téléphone, joueur lent (réaction 1,2 s, 5 % d’erreurs)', { taille: { width: 390, height: 844 }, tactile: true, mobile: true }, 1200, .05], ['téléphone couché, joueur lent', { taille: { width: 844, height: 390 }, tactile: true, mobile: true }, 1200, .05], ['ordinateur, joueur lent', {}, 1200, .05]]) {
    const r = []; for (let e = 0; e < 2; e++) { const p = await page(nav, srv, { ...o, sans3d: true, avancer: false }); await p.evaluate(() => { window.__fin = null; window.Pirates.pluie(v => window.__fin = 'gagné, ' + v + ' vie(s)', () => {}); }); await dort(300); o.tactile ? await p.tap('#pir .pm .go') : await p.click('#pir .pm .go'); const vu = {}, t0 = Date.now(); let fin = '';
      while (Date.now() - t0 < 45000) { const s = await p.evaluate(() => window.__pluie()); if (!s.on && s.te > 0) { fin = s.vies > 0 ? 'gagné avec ' + s.vies + ' vie(s)' : 'perdu à ' + s.te.toFixed(0) + ' s'; break; } const now = Date.now(); for (const q of s.Q) vu[q.id] = vu[q.id] || now; const c = s.Q.filter(q => q.y > 45 && now - vu[q.id] > reac && (q.p !== '443' ? true : Math.random() < err / 8)).sort((a, b) => b.y - a.y)[0]; if (c) { o.tactile ? await p.touchscreen.tap(c.x, c.y) : await p.mouse.click(c.x, c.y); await dort(260); } else await dort(50); } r.push(fin || 'trop long'); await p.ctx.close(); }
    console.log('• ' + nom + ' : ' + r.join(' ; '));
  }
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
