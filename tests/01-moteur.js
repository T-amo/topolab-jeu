/* Essais du moteur réseau et des missions, dans le vrai code de la page (sans la 3D). */
const { serveur, expose, navigateur, page } = require('./outils');
(async () => {
  const srv = await serveur(undefined, expose), nav = await navigateur(), p = await page(nav, srv, { sans3d: true, calme: true });
  const R = await p.evaluate(() => {
    const t = window.__t, clone = o => JSON.parse(JSON.stringify(o)), out = {};
    const G = m => m.goals.map(i => typeof i === 'object' ? i : m.site.goals[i]);
    const neuf = m => { const n = m.site.base(); m.mod(n); return n; };
    const etat = (n, m) => G(m).map(g => ({ x: g.x, pass: t.check(n, g).pass, why: t.check(n, g).why }));
    /* 1. chaque mission : panne visible au départ, réparable par la solution prévue */
    out.missions = [...t.MS, ...t.PIR.filter(h => h.mod)].map(m => {
      t.S().lvl = m.site.lvl; const n = neuf(m), dep = etat(n, m), md = { ...m, G: G(m) }, q = clone(n), E = t.ecarts(q, { ...md });
      for (const e of E) t.pose1(q, e, md);
      return { id: m.id, n: m.n, k: m.k, echecs: dep.filter(x => !x.pass).length + '/' + dep.length, solution: t.sain(q, md), gestes: E.map(e => e.t + (e.v ? ':' + Object.keys(e.v) : '')).join(' ') };
    });
    return out;
  });
  console.table(R.missions);

  /* 2. solutions différentes de celle prévue, mais justes dans la réalité */
  const alt = await p.evaluate(() => {
    const t = window.__t, clone = o => JSON.parse(JSON.stringify(o)), D = t.D;
    const G = m => m.goals.map(i => typeof i === 'object' ? i : m.site.goals[i]);
    const M = id => t.ALL.find(m => m.id === id), neuf = m => { const n = m.site.base(); m.mod(n); return n; };
    const juge = (id, f) => { const m = M(id), n = neuf(m); f(n, m); const g = G(m).map(g => ({ x: g.x, ...t.check(n, g) })), bad = g.filter(x => !x.pass), q = (m.qs || []).filter(q => !q[1](n)).map(q => q[0]); return { accepte: !bad.length && !q.length, pourquoi: [...q.map(x => 'étape manquante : ' + x), ...bad.map(b => b.x + ' → ' + b.why)].join(' | ') }; };
    const sw = (n, m, k) => n.dev.push(t.neufDe(t.ITEM.find(i => i.k === k), m, n));
    const cab = (n, ...l) => l.forEach(x => n.links.push(x.split('-')));
    const L = [
      ['r2', 'masque élargi 255.255.0.0 sur les trois appareils', n => ['c1', 'c2', 'pr'].forEach(i => D(n, i).mask = '255.255.0.0')],
      ['r2', 'imprimante en 192.168.1.77, passerelle laissée fausse', n => D(n, 'pr').ip = '192.168.1.77'],
      ['s1', 'on change la caisse au lieu du PC', n => D(n, 'ca').ip = '192.168.1.99'],
      ['s1', 'on passe le PC en DHCP', n => D(n, 'pc').dhcp = true],
      ['s2', 'plage 60 à 70', n => D(n, 'box').pool = { on: true, a: 60, b: 70 }],
      ['s2', 'TRICHE : adresses fixes partout, DHCP toujours éteint', n => { [['pc', 21], ['t1', 22], ['t2', 23]].forEach(([i, k]) => Object.assign(D(n, i), { dhcp: false, ip: '192.168.1.' + k, gw: '192.168.1.1', dns: '192.168.1.1', mask: '255.255.255.0' })); }],
      ['b1', 'switch de l’étage relié au routeur (port libre) au lieu du switch du bas', (n, m) => { sw(n, m, 's2'); cab(n, 'box-sw2', 'sw2-pc2', 'sw2-pc3'); }],
      ['b2', 'DNS 8.8.8.8', n => D(n, 'pc1').dns = '8.8.8.8'],
      ['b2', 'DNS 8.8.4.4 (Google, secondaire)', n => D(n, 'pc1').dns = '8.8.4.4'],
      ['b2', 'DNS 1.0.0.1 (Cloudflare, secondaire)', n => D(n, 'pc1').dns = '1.0.0.1'],
      ['b2', 'DNS 208.67.222.222 (OpenDNS)', n => D(n, 'pc1').dns = '208.67.222.222'],
      ['b2', 'DNS 80.67.169.12 (FDN, français)', n => D(n, 'pc1').dns = '80.67.169.12'],
      ['b2', 'accueil passé en DHCP', n => D(n, 'pc1').dhcp = true],
      ['h1', 'TRICHE : on change l’adresse du boîtier pirate sans le débrancher', n => { D(n, 'pir').ip = '10.0.0.1'; D(n, 'pc1').ip = '192.168.10.21'; cab(n, 'sw2-pc2'); }],
      ['h1', 'boîtier mis dans le VLAN 20 (quarantaine)', n => { D(n, 'pir').vlan = 20; D(n, 'pc1').ip = '192.168.10.21'; cab(n, 'sw2-pc2'); }],
      ['r1', 'avec le switch 8 ports', (n, m) => { sw(n, m, 's2'); cab(n, 'box-sw', 'sw-c1', 'sw-c2', 'sw-pr'); }],
      ['k2', 'second switch Pro', (n, m) => { sw(n, m, 's3'); cab(n, 'fw-swB', 'swB-swC', 'swB-db'); }],
      ['k2', 'second switch non administrable', (n, m) => { sw(n, m, 's2'); cab(n, 'fw-swB', 'swB-swC', 'swB-db'); }],
    ];
    return L.map(([id, quoi, f]) => ({ id, quoi, ...juge(id, f) }));
  });
  for (const a of alt) console.log((a.accepte ? 'ACCEPTÉ  ' : 'REFUSÉ   ') + a.id + '  ' + a.quoi + (a.pourquoi ? '\n            ↳ ' + a.pourquoi : ''));

  /* 3. réglages absurdes : que dit le moteur ? */
  const abs = await p.evaluate(() => {
    const t = window.__t, D = t.D, r2 = t.ALL.find(m => m.id === 'r2');
    const essai = (quoi, f, a = 'c1', b = 'pr', svc) => { const n = r2.site.base(); f(n); const r = t.ping(n, a, b, svc); return { quoi, ok: !!r.ok, message: r.why || '' }; };
    return [
      essai('imprimante en 192.168.1.255 (adresse de diffusion)', n => D(n, 'pr').ip = '192.168.1.255'),
      essai('imprimante en 192.168.1.0 (adresse du réseau)', n => D(n, 'pr').ip = '192.168.1.0'),
      essai('masque 255.0.255.0 (impossible)', n => { D(n, 'c1').mask = D(n, 'pr').mask = '255.0.255.0'; }),
      essai('masque 0.0.0.0', n => { D(n, 'c1').mask = D(n, 'pr').mask = '0.0.0.0'; }),
      essai('caisse 2 = 192.168.1.010, caisse 1 = 192.168.1.10 (même adresse écrite autrement)', n => D(n, 'c2').ip = '192.168.1.010', 'c1', 'pr'),
      essai('passerelle écrite 192.168.1.01', n => D(n, 'c1').gw = '192.168.1.01', 'c1', 'net'),
      essai('masque de la caisse 255.255.255.255', n => D(n, 'c1').mask = '255.255.255.255'),
      essai('imprimante en 127.0.0.1', n => D(n, 'pr').ip = '127.0.0.1'),
      essai('DNS faux, test « accède à Internet » (objectif r1/r3)', n => D(n, 'c1').dns = '1.2.3.4', 'c1', 'net'),
    ];
  });
  console.table(abs);

  /* 4. messages quand un appareil en automatique n'est pas branché */
  const msg = await p.evaluate(() => {
    const t = window.__t, M = id => t.ALL.find(m => m.id === id), neuf = m => { const n = m.site.base(); m.mod(n); return n; };
    const o = [];
    let n = neuf(M('b1')); o.push(['b1, Dessin pas encore câblé → Fichiers', t.ping(n, 'pc2', 'srv').why]);
    n = neuf(M('h1')); o.push(['h1, câble de Dessin coupé → Fichiers', t.ping(n, 'pc2', 'srv').why]);
    n = M('s2').site.base(); n.links = n.links.filter(l => l.join('-') !== 'sw-ap'); o.push(['boutique, borne débranchée : Tablette 1 → Internet', t.ping(n, 't1', 'net').why]);
    n = neuf(M('b3')); o.push(['b3, Compta dans le mauvais VLAN → Fichiers', t.ping(n, 'pc3', 'srv').why]);
    n = neuf(M('r3')); o.push(['r3, pas de borne : Téléphone → Internet', t.ping(n, 'ph', 'net').why]);
    n = neuf(M('r1')); o.push(['r1, rien de branché : Caisse 1 → Imprimante', t.ping(n, 'c1', 'pr').why]);
    n = neuf(M('b2')); n.links = n.links.filter(l => l.join('-') !== 'sw1-pc1'); o.push(['b2, câble de l’accueil retiré, test du site web', t.ping(n, 'pc1', 'net', 'web').why]);
    return o;
  });
  console.log('\nMessages :'); msg.forEach(m => console.log(' • ' + m[0] + '\n     « ' + m[1] + ' »'));
  console.log('\nErreurs de page :', p.erreurs);
  await nav.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
