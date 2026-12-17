/* L'économie du jeu, avec ses propres formules et plusieurs façons de jouer. */
const { serveur, expose, navigateur, page } = require('./outils');
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur(), p = await page(nav, srv, { sans3d: true, calme: true });
  const r = await p.evaluate(() => {
    const t = window.__t, prix = k => t.ITEM.find(i => i.k === k), out = [];
    /* facture exactement comme dans win() */
    const facture = (m, st, mat) => { const b = mat ? [prix(mat)] : [], cout = b.reduce((a, i) => a + i.p, 0); return m.pay + (st === 3 ? Math.round(m.pay * .2) : 0) + (b.some(i => i.q > 1) ? Math.round(m.pay * .25) : 0) - cout; };
    const jeu = (nom, o) => {
      let c = 0, lvl = 0, dep = 0, dur = []; const dg = { resto: 90, shop: 130, bur: 190, bank: 320 }, j = [];
      const monte = L => { const v = t.LV[L].c; while (c < v) { const s = L === 1 ? 'resto' : L === 2 ? (o.pire ? 'resto' : 'shop') : 'bur'; c += o.st === 3 ? Math.round(dg[s] * 1.2) : dg[s]; dep++; } j.push('niveau ' + (L + 1) + ' : ' + c + ' € en caisse'); c -= v; lvl = L; for (const e of t.TEAM) if (o.embauche && !dur.includes(e.id) && c >= e.c) { c -= e.c; dur.push(e.id); } };
      for (const m of t.MS) { if (m.site.lvl > lvl) monte(m.site.lvl); const mat = m.shop ? o.mat(m, lvl) : null; c += facture(m, o.st, mat) + (o.quiz ? 20 : 0); const h = t.PIR.find(h => h.apres === m.id); if (h) c += h.pay + (h.mod ? (o.st === 3 ? Math.round(h.pay * .2) : 0) + (o.quiz ? 20 : 0) : 0); }
      out.push({ joueur: nom, fin: c + ' €', depannages_forces: dep, embauches: dur.length, detail: j.join(' | ') });
    };
    const eco = m => ({ r1: 's1', r3: 'w1', b1: 's1', k2: 's3' }[m.id]), luxe = m => ({ r1: 's2', r3: 'w1', b1: 's3', k2: 's4' }[m.id]);
    jeu('parfait, sans embauche', { st: 3, quiz: 1, mat: eco }); jeu('parfait, embauche dès que possible', { st: 3, quiz: 1, mat: eco, embauche: 1 });
    jeu('débutant : 1 étoile, quiz ratés', { st: 1, quiz: 0, mat: eco }); jeu('débutant + matériel cher', { st: 1, quiz: 0, mat: luxe, pire: 1 });
    /* matériel : le meilleur choix est-il toujours le même ? */
    const choix = t.MS.filter(m => m.shop).map(m => { const L = t.ITEM.filter(i => i.lv <= m.site.lvl).filter(i => { const n = m.site.base(); m.mod(n); n.dev.push(t.neufDe(i, m, n)); return m.qs[0][1](n); }); return { mission: m.n, choix_valables: L.map(i => i.n + ' ' + (facture(m, 3, i.k) - facture(m, 3, null)) + ' €').join(', ') }; });
    /* prestataires : rapport d'une sortie comparé à y aller soi-même */
    const presta = t.TEAM.map(e => ({ qui: e.n, embauche: e.c + ' €', sorties_pour_rembourser: ['shop', 'bur', 'bank'].map(s => s + ' ' + Math.ceil(e.c / (({ shop: 130, bur: 190, bank: 320 })[s] * .6))).join(', ') }));
    const notions = {}; const G = m => ({ ...m, G: m.goals.map(i => typeof i === 'object' ? i : m.site.goals[i]) });
    for (const m0 of [...t.MS, ...t.PIR.filter(h => h.mod)]) { t.S().lvl = m0.site.lvl; const m = G(m0), n = m.site.base(); m.mod(n); t.setS({ ...t.S(), cur: { k: 'm', id: m0.id, net: n, fails: 0, v: 3 } }); const md = t.def(); const vus = new Set(); for (let i = 0; i < 12; i++) { const e = t.prochaine(); if (e.t === 'test' || e.t === 'livre') break; if (e.t === 'regle') Object.keys(e.v).forEach(k => vus.add(/^r\d/.test(k) ? 'pare-feu' : { ip: 'adresse IP', gw: 'passerelle', dns: 'DNS', pool: 'DHCP', vlan: 'VLAN', mask: 'masque' }[k] || k)); else vus.add(e.t === 'cable' ? 'câblage' : e.t === 'pose' ? 'choix du matériel' : e.t); t.pose1(n, e, md); } vus.forEach(v => (notions[v] = notions[v] || []).push(m0.id)); }
    return { out, choix, presta, notions };
  });
  for (const x of r.out) console.log(`• ${x.joueur.padEnd(38)} fin ${x.fin.padStart(7)} ; dépannages obligatoires : ${x.depannages_forces} ; embauches : ${x.embauches}\n     ${x.detail}`);
  console.log('\nChoix du matériel (effet net sur la facture) :'); r.choix.forEach(c => console.log('  ' + c.mission.padEnd(24) + c.choix_valables));
  console.log('\nPrestataires :'); r.presta.forEach(c => console.log('  ' + c.qui.padEnd(8) + c.embauche.padEnd(8) + 'sorties pour rembourser → ' + c.sorties_pour_rembourser));
  console.log('\nNotions réellement pratiquées, par mission :'); Object.entries(r.notions).sort((a, b) => b[1].length - a[1].length).forEach(([k, v]) => console.log('  ' + k.padEnd(18) + v.length + ' fois : ' + v.join(', ')));
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
