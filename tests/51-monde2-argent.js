/* L'argent du monde 2 avec plusieurs façons de jouer : jamais bloqué, jamais gratuit. */
const { serveur, expose, navigateur, page } = require('./outils');
(async () => { const srv = await serveur(undefined, expose), nav = await navigateur(), p = await page(nav, srv, { sans3d: true, calme: true });
  const r = await p.evaluate(async () => { const J = window.__t.J; await J.chargeM2(); const m2 = J.m2, M = m2.jeu.MS, LV = m2.jeu.LV, EQ = m2.EQ, out = [], ev = { orage: 'ondu', chaleur: 'clim', pelle: 'fibre' };
    const jeu = (nom, o) => { let c = o.debut - 3000, lvl = 0, dep = 0, perdu = 0, heb = 0, met = null, bul = 0, cons = [], eq = {}; const bas = [c];
      const livre = () => { if (!heb) return; if (met && !eq[ev[met]]) perdu += heb; else c += heb + (met ? Math.round(heb * .25) : 0); if (met) { met = null; bul++; } else met = ['orage', 'chaleur', 'pelle'][bul % 3]; };
      const depanne = i => { const m = M[Math.max(0, i - 1)]; c += Math.round(m.sav * (o.st === 3 ? 1.2 : 1)); livre(); dep++; };
      const prot = i => { if (o.prudent && met && !eq[ev[met]] && c >= EQ[ev[met]].c + 600) { c -= EQ[ev[met]].c; eq[ev[met]] = 1; } };
      M.forEach((m, i) => { while (m.site.lvl > lvl) { const l = LV[lvl + 1]; for (const k of l.exige || []) if (!eq[k]) { while (c < EQ[k].c) depanne(i); c -= EQ[k].c; eq[k] = 1; } while (c < l.c) depanne(i); c -= l.c; lvl++; cons.push(c); bas.push(c); }
        prot(i); const at = m.atelier ? Math.round(m2.ideal(m.atelier).q * o.gaspi) : 0, mat = { n1: 190, h2b: 120 }[m.id] || 0; c += m.pay + (o.st === 3 ? Math.round(m.pay * .2) : 0) + (o.quiz ? 20 : 0) - at - mat - (o.aide || 0); livre(); if (m.heb) heb += m.heb; if (m.id === 'c2') c += 1200; bas.push(c); });
      out.push(`${nom.padEnd(42)} fin ${String(c).padStart(5)} €, dépannages nécessaires ${dep}, loyers perdus ${perdu} €, en caisse après travaux ${cons.join(' / ')}, plus bas ${Math.min(...bas)}`); };
    jeu('parfait', { debut: 6376, st: 3, quiz: 1, gaspi: 1 }); jeu('parfait et prudent', { debut: 6376, st: 3, quiz: 1, gaspi: 1, prudent: 1 }); jeu('moyen', { debut: 5900, st: 1, quiz: 1, gaspi: 1.3 }); jeu('débutant, 3 réponses payées par mission', { debut: 5370, st: 1, quiz: 0, gaspi: 1.5, aide: 150 }); jeu('débutant, a embauché tout le monde avant', { debut: 4570, st: 1, quiz: 0, gaspi: 1.5, aide: 150 }); return out; });
  console.log(r.join('\n')); await nav.close(); srv.close(); })().catch(e => { console.error(e.message.slice(0, 900)); process.exit(1); });
