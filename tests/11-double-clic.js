/* Le jeu s'ouvre-t-il en double-cliquant sur index.html, sans serveur ? */
const { navigateur, dort, JEU } = require('./outils');
(async () => {
  const nav = await navigateur(), ctx = await nav.newContext({ viewport: { width: 1280, height: 800 } }), p = await ctx.newPage(), err = []; p.on('console', m => m.type() === 'error' && err.push(m.text())); p.on('pageerror', e => err.push(e.message));
  await p.route(/^https?:/, r => r.abort()); await p.goto('file://' + JEU + '/index.html'); await p.waitForSelector('#top', { timeout: 20000 }); await dort(1500);
  const o = { ouvre: true, en3D: await p.evaluate(() => !!document.querySelector("#c3 canvas")) }; await p.evaluate(() => document.querySelector('[data-a="tab:cours"]').click()); await dort(800); await p.evaluate(() => document.querySelector('[data-a="film:ip"]').click()); await dort(2500); o.cours = await p.evaluate(() => document.querySelector('#lec .ui').textContent.replace(/\s+/g, ' ').slice(0, 160));
  console.log(o, [...new Set(err)].slice(0, 4)); await nav.close();
})().catch(e => { console.error(e); process.exit(1); });
