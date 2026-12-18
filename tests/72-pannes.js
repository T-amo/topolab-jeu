/* Les histoires de pannes : chacune casse vraiment quelque chose, se répare par les indices, et le diagnostic OSI tombe au bon étage. */
const O = require('./outils');
/* l'étage attendu pour chaque histoire */
const ATTENDU = { balai: [1], souris: [1], neveu: [3], pret: [3], copie: [3], box: [3], masque: [3], orage: [1], hotel: [3], chambre: [3], bouton: [3], weekend: [3], fantome: [7], lea: [2], amnesie: [2], etage: [1], plans: [2], neuf: [3], deuxminutes: [4], menage: [4], secours: [1], vide: [2], rangement: [2], guichet: [3] };
(async () => {
  const srv = await O.serveur(undefined, O.expose), nav = await O.navigateur(); let ko = 0; const non = t => { ko++; console.log('  ✗ ' + t); };
  const p = await O.page(nav, srv, { sans3d: true, avancer: false, partie: { cash: 9000, lvl: 3, jobs: 30, done: Object.fromEntries(['r1', 'r2', 'r3', 's1', 's2', 'b1', 'b2', 'b3', 'h1', 'k1', 'h2', 'k2', 'h3', 'k3'].map(k => [k, 3])), tickets: [], team: {}, rest: {}, vol: 0, tab: 'sav', vu: { osi: 1 }, lec: { osi: 1 } } });
  const R = await p.evaluate(() => {
    const t = window.__t, P = t.J.PN, o = [], clone = x => JSON.parse(JSON.stringify(x));
    for (const x of P.SC) for (const sid of x.s) for (let k = 0; k < 4; k++) {
      const site = t.SITES.find(s => s.id === sid), net = P.faire(sid, [x]), bad = site.goals.find(g => !t.check(net, g).pass), tk = { id: 'z', site: sid, k: x.k, scs: [x.id], net, bad: bad && bad.x, pay: 1, n: x.n }; t.S().tickets = [tk]; t.S().cur = { k: 't', id: 'z', net: clone(net), v: 3, hints: 0 };
      const m = t.def(), n = t.S().cur.net, et = P.etages(n, m); let tours = 0; while (!t.sain(n, m) && tours++ < 12) t.pose1(n, t.prochaine(), m);
      const q = P.question(m); o.push({ id: x.id, sid, casse: !!bad, repare: t.sain(n, m) && site.goals.every(g => t.check(n, g).pass), et: Object.keys(et).map(Number), tours, apres: Object.keys(P.etages(n, m)).length, q: q && q.q[1][0].slice(0, 9), idee: q && q.idea.length });
    }
    t.S().tickets = []; t.S().cur = null; return o;
  });
  for (const r of R) { if (!r.casse) non(`${r.id}/${r.sid} : rien n’est cassé`); if (!r.repare) non(`${r.id}/${r.sid} : pas réparable par les indices`); if (r.et.join() !== ATTENDU[r.id].join()) non(`${r.id}/${r.sid} : étage ${r.et} au lieu de ${ATTENDU[r.id]}`); if (r.apres) non(`${r.id} : il reste des étages rouges une fois réparé`); if (!r.q) non(`${r.id} : pas de question`); }
  console.log(new Set(R.map(r => r.id)).size + ' histoires, ' + R.length + ' essais');
  /* tirage : variété, doubles pannes, tout est cassé et réparable */
  const V = await p.evaluate(() => { const t = window.__t, o = {}, noms = []; for (const sid of ['resto', 'shop', 'bur', 'bank']) { const L = []; for (let i = 0; i < 40; i++) { const k = t.ticket(sid); L.push(k.scs.join('+')); const site = t.SITES.find(s => s.id === sid); if (site.goals.every(g => t.check(k.net, g).pass)) noms.push('rien de cassé ' + k.scs); if (!k.n || !k.say || !k.clue || !k.bad) noms.push('texte manquant ' + k.scs); } let rep = 0; for (let i = 1; i < L.length; i++) if (L[i] === L[i - 1]) rep++; o[sid] = { differents: new Set(L).size, doubles: L.filter(x => x.includes('+')).length, deSuite: rep }; } return { o, noms }; });
  console.log(JSON.stringify(V.o)); V.noms.forEach(non); for (const k in V.o) { if (V.o[k].deSuite) non(k + ' : la même panne deux fois de suite'); if (V.o[k].differents < 8) non(k + ' : pas assez varié'); }
  /* deux pannes : on répare dans n'importe quel ordre */
  const DD = await p.evaluate(() => { const t = window.__t, P = t.J.PN, clone = x => JSON.parse(JSON.stringify(x)), o = []; let n2 = 0; for (let i = 0; i < 400 && n2 < 60; i++) { const k = t.ticket(['resto', 'shop', 'bur', 'bank'][i % 4]); if (k.scs.length < 2) continue; n2++; t.S().tickets = [k]; t.S().cur = { k: 't', id: k.id, net: clone(k.net), v: 3, hints: 0 }; const m = t.def(), n = t.S().cur.net; let g = 0; while (!t.sain(n, m) && g++ < 15) { const L = t.ecarts(n, m), e = L[Math.random() * L.length | 0]; if (!e) break; t.pose1(n, e, m); } if (!t.sain(n, m)) o.push(k.scs.join('+')); } t.S().tickets = []; t.S().cur = null; return { n2, o }; });
  console.log(DD.n2 + ' doubles pannes réparées dans le désordre'); DD.o.forEach(x => non('double non réparable : ' + x));
  /* une solution différente compte aussi : pour « lea », on peut déplacer le VLAN ; pour « balai », un autre port suffit (le moteur calcule) ; un ancien ticket sans histoire reste jouable */
  const vieux = await p.evaluate(() => { const t = window.__t, site = t.SITES.find(s => s.id === 'bur'), net = site.base(); net.dev.find(d => d.id === 'pc1').gw = '192.168.10.9'; const s = JSON.parse(JSON.stringify(t.S())); s.tickets = [{ id: 'vieux', site: 'bur', k: 'gw', net, bad: site.goals[0].x, pay: 190 }]; s.cur = null; s.pnv = undefined; localStorage.setItem('topolab-entreprise-1', JSON.stringify(s)); return 1; });
  await p.reload(); await p.waitForSelector('#top, #mission'); await O.dort(600); const carte = await p.evaluate(() => { window.__t.A.tab('sav'); return document.querySelector('#view').innerText; }); if (!/Atelier|Kléber/.test(carte)) non('ancien dépannage perdu : ' + carte.slice(0, 200));
  await p.evaluate(() => window.__t.A.fix('vieux')); await p.waitForSelector('#mission', { timeout: 15000 }); await O.dort(900); await p.evaluate(() => window.__t.A.osi()); await O.dort(300);
  for (let i = 0; i < 6; i++) { const b = await p.$('#sheet [data-a="osi:1"]'); if (!b) break; await b.click(); await O.dort(200); } const dg = await p.innerText('#sheet'); console.log('diagnostic ancien ticket : ' + dg.replace(/\s+/g, ' ').slice(0, 420)); if (!/À regarder : Accueil/.test(dg.replace(/\u00a0/g, ' '))) non('le diagnostic ne nomme pas le poste');
  /* monde 2 */
  const M2 = await p.evaluate(async () => { const t = window.__t, J = t.J, P = J.PN, o = { n: 0, et: {}, pb: [], noms: {} }; t.S().cur = null; await J.chargeM2(); t.S().vu = { ...t.S().vu, m2: 1 }; J.changeMonde(2); const m2 = J.m2; for (const m of m2.jeu.MS) t.S().done[m.id] = 3;
    const faux = { cable: [1, 2], ip: [3], gw: [3], dup: [3], vlan: [2, 3], regle: [4], stp: [2], dhcp: [3], nom: [7], cible: [7] };
    for (let i = 0; i < 500; i++) { const k = m2.ticket(); if (!k) continue; o.n++; t.S().tickets = [k]; t.S().cur = { k: 't', id: k.id, net: JSON.parse(JSON.stringify(k.net)), v: 3, fails: 0, uid: 'x' }; const m = t.def(), et = Object.keys(P.etages(k.net, m)).map(Number), q = P.question(m); o.noms[k.n] = 1; if (!et.length) o.pb.push('aucun étage : ' + k.ks); if (k.ks.length === 1 && !et.some(e => faux[k.ks[0]].includes(e))) o.pb.push(k.ks + ' vu à l’étage ' + et); if (!q || !q.idea) o.pb.push('question : ' + k.ks); if (!k.say) o.pb.push('texte : ' + k.ks); for (const e of et) o.et[e] = (o.et[e] || 0) + 1; }
    t.S().tickets = []; t.S().cur = null; o.noms = Object.keys(o.noms).length; return o; });
  console.log('monde 2 : ' + M2.n + ' dépannages, ' + M2.noms + ' histoires, étages ' + JSON.stringify(M2.et)); [...new Set(M2.pb)].slice(0, 12).forEach(non);
  console.log(p.erreurs.filter(e => /exception/.test(e))); console.log(ko ? ko + ' point(s) à revoir' : 'OK'); await nav.close(); srv.close(); process.exit(ko ? 1 : 0);
})().catch(e => { console.error('ECHEC', e); process.exit(1); });
