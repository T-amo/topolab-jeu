/* Monde 2 en 3D : Strasbourg en hiver. La ville, les pièces des clients, le matériel, l'atelier et la salle des serveurs.
   `o` apporte les outils de g3.js : S (assembleur de formes), ft (personnage), U (table), N (tore), etc. */
import {
  BoxGeometry, BufferGeometry, CanvasTexture, ConeGeometry, CylinderGeometry, Float32BufferAttribute, Fog, Group, Mesh, MeshBasicMaterial, PlaneGeometry,
  Points, PointsMaterial, SRGBColorSpace, Scene, SphereGeometry, TorusGeometry,
} from 'three';
const PI = Math.PI, NEIGE = '#f7fbff', BOIS = '#6b3a28', LUM = ['#ffcf5a', '#ff5a4d', '#5fd38a', '#5aa9ff'];

export function hiver(o) {
  const { S, ft, U, N, H, m, f, calme, nuit, b, X } = o;

  /* ---------- briques de décor ---------- */
  /* toit pentu avec sa couche de neige et ses lucarnes */
  const toit = (g, w, h, d, c, x, y, z, luc = 0, M, fen = BOIS) => {
    g.roof(w, h, d, c, x, y, z);
    g.roof(w * 0.94, h * 0.94, d + 0.1, NEIGE, x, y + h * 0.14, z).box(w * 0.98, 0.1, d + 0.16, NEIGE, x, y - 0.03, z);
    for (let i = 0; i < luc; i++) {
      const lx = x + (i - (luc - 1) / 2) * 1.15, ly = y + h * 0.24;
      g.box(0.5, 0.55, 0.7, '#fff3dc', lx, ly, z + d / 2 - 0.12).roof(0.72, 0.36, 0.9, NEIGE, lx, ly + 0.55, z + d / 2 - 0.1);
      M.box(0.28, 0.32, 0.06, '#fff', lx, ly + 0.12, z + d / 2 + 0.24);
      g.box(0.04, 0.34, 0.08, fen, lx, ly + 0.11, z + d / 2 + 0.25);
    }
  };
  /* façade alsacienne : poutres, croix de Saint-André, fenêtres à volets et jardinières enneigées */
  const colombage = (g, M, { x = 0, y = 0.1, z = 0, w = 3.6, h = 1.1, n = 3, d = 2.8, mur = '#fff3dc', bois = BOIS, volet = '#2f8f6a', sous = 0.22 }) => {
    const F = z + d / 2;
    g.box(w, h * n, d, mur, x, y, z);
    for (let i = 0; i <= n; i++) g.box(w + 0.08, 0.13, 0.1, bois, x, y + i * h - 0.06, F + 0.02);
    for (const c of [-1, 1]) g.box(0.14, h * n, 0.12, bois, x + (c * (w - 0.1)) / 2, y, F + 0.02);
    const k = Math.max(2, Math.round(w / 1.15)), pas = (w - 0.2) / k;
    for (let i = 0; i < n; i++) {
      const b0 = y + i * h;
      for (let q = 1; q < k; q++) g.box(0.1, h, 0.09, bois, x - w / 2 + 0.1 + q * pas, b0, F + 0.02);
      for (let q = 0; q < k; q++) {
        const cx = x - w / 2 + 0.1 + (q + 0.5) * pas, cote = q === 0 || q === k - 1;
        if (cote && k > 2) for (const s of [-1, 1]) g.box(0.07, Math.hypot(pas * 0.8, h * 0.86), 0.06, bois, cx, b0 + 0.02, F + 0.02, 0, 0, s * Math.atan2(pas * 0.8, h * 0.86));
        else {
          const l = Math.min(0.46, pas * 0.5);
          M.box(l, h * 0.5, 0.06, '#fff', cx, b0 + h * 0.3, F + 0.03);
          g.box(0.04, h * 0.5, 0.08, bois, cx, b0 + h * 0.3, F + 0.04).box(l + 0.06, 0.04, 0.08, bois, cx, b0 + h * 0.55, F + 0.04);
          for (const s of [-1, 1]) g.box(0.13, h * 0.54, 0.05, volet, cx + s * (l / 2 + 0.1), b0 + h * 0.28, F + 0.07);
          g.box(l + 0.2, 0.1, 0.16, '#c0392f', cx, b0 + h * 0.18, F + 0.1).box(l + 0.22, 0.05, 0.18, NEIGE, cx, b0 + h * 0.27, F + 0.1);
        }
      }
    }
    if (sous) g.box(w + 0.12, 0.1, 0.1, bois, x, y, F + 0.06);
  };
  const guirlande = (E, x0, y0, z0, x1, y1, z1, k = 9, creux = 0.35) => {
    for (let i = 0; i <= k; i++) { const t = i / k; E.sph(0.07, LUM[i % 4], x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(t * PI) * creux, z0 + (z1 - z0) * t); }
  };
  const sapin = (g, E, x, y, z, s = 1, etages = 4, deco = 1) => {
    g.cyl(0.16 * s, 0.2 * s, 0.6 * s, '#5d3826', x, y, z, 8);
    for (let i = 0; i < etages; i++) {
      const r = (1.35 - i * (1 / etages)) * s * (1 - i * 0.04), h = 1.15 * s, yy = y + (0.5 + i * 0.72) * s;
      g.add(new ConeGeometry(r, h, 12), i % 2 ? '#23734f' : '#1e6646', x, yy + h / 2, z);
      g.add(new ConeGeometry(r * 0.62, h * 0.5, 12), NEIGE, x, yy + h * 0.79, z);
      if (deco) for (let k = 0; k < 7; k++) { const a = (k / 7) * PI * 2 + i * 0.5; E.sph(0.085 * s, LUM[(k + i) % 4], x + Math.cos(a) * r * 0.86, yy + h * 0.13, z + Math.sin(a) * r * 0.86); }
    }
    if (deco) { const yy = y + (0.5 + etages * 0.72 + 0.55) * s; for (let i = 0; i < 5; i++) E.box(0.09 * s, 0.62 * s, 0.07 * s, '#ffd75e', x, yy - 0.31 * s, z, 0, 0, (i * PI) / 5); }
  };
  const chalet = (g, M, E, x, z, c = '#d6383f', s = 1, y = 0) => {
    g.box(1.7 * s, 0.75 * s, 1.1 * s, '#9a5f38', x, y, z).box(1.78 * s, 0.09 * s, 1.35 * s, '#c98d58', x, y + 0.75 * s, z + 0.06 * s);
    for (const k of [-0.8, 0.8]) g.box(0.1 * s, 0.75 * s, 1 * s, '#7d4a2b', x + k * s, y + 0.8 * s, z);
    M.box(1.5 * s, 0.66 * s, 0.08 * s, '#fff', x, y + 0.84 * s, z - 0.4 * s);
    g.roof(2.15 * s, 0.75 * s, 1.6 * s, '#8a4b2c', x, y + 1.52 * s, z).roof(2.05 * s, 0.72 * s, 1.68 * s, NEIGE, x, y + 1.62 * s, z);
    for (let i = 0; i < 5; i++) g.box(0.36 * s, 0.2 * s, 0.06 * s, i % 2 ? '#fff' : c, x + (i - 2) * 0.36 * s, y + 1.38 * s, z + 0.78 * s);
    guirlande(E, x - 1 * s, y + 1.56 * s, z + 0.86 * s, x + 1 * s, y + 1.56 * s, z + 0.86 * s, 7, 0.12);
    for (let i = 0; i < 4; i++) g.sph(0.1 * s, ['#e0a04a', '#c0392f', '#e8c27a', '#7a3b1e'][i], x - 0.55 * s + i * 0.36 * s, y + 0.92 * s, z + 0.4 * s);
  };
  const cigogne = (g, x, y, z, s = 1, t = 1) => {
    g.cyl(0.03 * s, 0.03 * s, 0.5 * s, '#e0582f', x, y, z, 6).sph(0.24 * s, '#fff', x, y + 0.65 * s, z, 1.35, 0.85, 0.8).sph(0.17 * s, '#26365e', x - 0.22 * s * t, y + 0.6 * s, z, 1.2, 0.6, 0.8);
    g.cyl(0.05 * s, 0.07 * s, 0.4 * s, '#fff', x + 0.24 * s * t, y + 0.72 * s, z, 8, 0, -0.35 * t).sph(0.12 * s, '#fff', x + 0.33 * s * t, y + 1.14 * s, z).add(new ConeGeometry(0.045 * s, 0.42 * s, 8), '#e0582f', x + 0.6 * s * t, y + 1.1 * s, z, 0, 0, -1.7 * t);
  };
  const bretzel = (g, x, y, z, s = 1, c = '#c98232') => {
    N(g, 0.36 * s, 0.1 * s, c, x - 0.33 * s, y + 0.12 * s, z, 0); N(g, 0.36 * s, 0.1 * s, c, x + 0.33 * s, y + 0.12 * s, z, 0);
    g.box(0.16 * s, 0.85 * s, 0.16 * s, c, x, y - 0.72 * s, z, 0, 0, 0.75).box(0.16 * s, 0.85 * s, 0.16 * s, c, x, y - 0.72 * s, z + 0.03 * s, 0, 0, -0.75);
    for (let i = 0; i < 6; i++) g.box(0.07 * s, 0.07 * s, 0.07 * s, '#fff', x + [-0.6, -0.35, -0.1, 0.15, 0.42, 0.62][i] * s, y + [0.3, 0.45, 0.2, 0.4, 0.42, 0.15][i] * s, z + 0.1 * s);
  };
  /* le grand cadran : or, bleu nuit, douze heures */
  const cadran = (g, E, x, y, z, r, minuit) => {
    const p = (a, b0, c, zz) => g.add(new CylinderGeometry(a, a, b0, 40), c, x, y, z + zz, PI / 2);
    p(r * 1.14, 0.16, '#c9974a', 0); p(r, 0.2, '#1c2f66', 0.02); p(r * 0.6, 0.22, '#26418a', 0.03); p(r * 0.2, 0.28, '#e7b85a', 0.04);
    E.box(0.08 * r, 0.78 * r, 0.05, '#fff6dc', x, y, z + 0.2, 0, 0, 0).box(0.1 * r, 0.5 * r, 0.05, '#fff6dc', x - (minuit ? 0 : 0.13 * r), y - (minuit ? 0 : 0.06 * r), z + 0.22, 0, 0, minuit ? 0 : 0.5);
    for (let i = 0; i < 12; i++) { const a = (i * PI) / 6; E.box(i % 3 ? 0.05 * r : 0.09 * r, 0.2 * r, 0.06, '#ffe08a', x + Math.sin(a) * r * 0.82, y + Math.cos(a) * r * 0.82 - 0.1 * r, z + 0.14, 0, 0, -a); }
  };

  /* ---------- les bâtiments de la ville ---------- */
  const vitrine = (g, M, x, w = 1.7, h = 1, c = '#26365e', z = 1.42) => { g.box(w + 0.14, h + 0.14, 0.08, c, x, 0.18, z); M.box(w, h, 0.1, '#fff', x, 0.25, z + 0.01); };
  const galerie = (g, x, y, w, z) => { g.box(w, 0.1, 0.5, '#8a5a3c', x, y, z); for (let i = 0; i <= 8; i++) g.box(0.07, 0.5, 0.07, '#8a5a3c', x - w / 2 + (i * w) / 8, y, z + 0.22); g.box(w, 0.08, 0.1, '#8a5a3c', x, y + 0.48, z + 0.22).box(w, 0.06, 0.14, NEIGE, x, y + 0.56, z + 0.22); };
  const toiture = { c: '#a8443a' };
  const siege = [
    /* 1. la vieille tannerie, avec ses greniers ouverts pour sécher les peaux */
    (g, M, E) => { g.box(3.6, 1.1, 2.8, '#d9cbb8', 0, 0.1); colombage(g, M, { y: 1.2, n: 1, h: 1.15, mur: '#f3e2c2', volet: '#7d5a43' }); galerie(g, 0, 2.5, 3.6, 1.35); g.box(3.5, 0.6, 2.5, '#8f6a4c', 0, 2.35); toit(g, 4.2, 1.5, 3.3, '#8a5242', 0, 3, 0, 0, M); g.box(1.2, 0.95, 0.1, '#5d3826', -0.7, 0.1, 1.42); M.box(0.5, 0.42, 0.08, '#fff', 0.9, 0.5, 1.42); g.box(0.7, 0.55, 0.6, '#a86f45', 2.3, 0, 1.4, 0.3).box(0.72, 0.08, 0.62, NEIGE, 2.3, 0.55, 1.4, 0.3); },
    /* 2. l'atelier : la tannerie remise à neuf, enseigne et grande porte éclairée */
    (g, M, E) => { g.box(3.8, 1.2, 2.8, '#e9dcc8', 0, 0.1); vitrine(g, M, -0.6, 1.9, 0.95, '#ff6a2b'); g.box(0.7, 1.05, 0.1, '#ff6a2b', 1.25, 0.1, 1.42); colombage(g, M, { w: 3.8, y: 1.3, n: 2, h: 1.05, mur: '#fff0d2', volet: '#ff6a2b' }); toit(g, 4.4, 1.7, 3.3, toiture.c, 0, 3.4, 0, 2, M); guirlande(E, -1.9, 1.4, 1.62, 1.9, 1.4, 1.62, 11, 0.16); },
    /* 3. la salle des machines : une aile de verre où l'on voit les baies */
    (g, M, E) => { g.box(2.6, 1.2, 2.8, '#e9dcc8', -0.75, 0.1); vitrine(g, M, -1, 1.2, 0.95, '#ff6a2b'); colombage(g, M, { x: -0.75, w: 2.6, y: 1.3, n: 2, h: 1.1, mur: '#fff0d2', volet: '#ff6a2b' }); toit(g, 3.1, 1.7, 3.3, toiture.c, -0.75, 3.5, 0, 1, M);
      g.box(1.7, 3, 2.5, '#26365e', 1.35, 0.1, -0.1); for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) { M.box(0.7, 0.8, 0.08, '#fff', 0.98 + k * 0.76, 0.3 + i * 0.95, 1.17); } g.box(1.85, 0.14, 2.7, NEIGE, 1.35, 3.1, -0.1).box(0.9, 0.45, 0.7, '#9fb0cc', 1.35, 3.22, -0.3); for (let i = 0; i < 8; i++) E.box(0.08, 0.05, 0.05, i % 3 ? '#7dffc4' : '#5aa9ff', 0.75 + (i % 4) * 0.4, 0.42 + (i >> 2) * 0.95, 1.24); guirlande(E, -2, 1.4, 1.62, 0.5, 1.4, 1.62, 8, 0.14); },
    /* 4. le data center : la maison à colombages devant, la tour de verre derrière */
    (g, M, E) => { g.box(3.2, 6.6, 1.9, '#1d3a6e', 0.35, 0.1, -0.9); for (let i = 0; i < 6; i++) for (let k = 0; k < 4; k++) M.box(0.56, 0.7, 0.08, '#fff', -0.8 + k * 0.76, 0.6 + i * 0.98, 0.07); for (let i = 0; i < 14; i++) E.box(0.09, 0.05, 0.05, i % 3 ? '#7dffc4' : '#5aa9ff', -0.95 + (i % 4) * 0.76, 3.55 + (i >> 2) * 0.98 - (i > 11 ? 0.98 : 0), 0.14);
      g.box(3.4, 0.18, 2.1, NEIGE, 0.35, 6.7, -0.9).box(1, 0.55, 0.8, '#9fb0cc', -0.3, 6.88, -0.9).box(1, 0.55, 0.8, '#9fb0cc', 1, 6.88, -0.9).cyl(0.03, 0.05, 1.5, '#26365e', 1.75, 6.88, -0.6, 6); E.sph(0.1, '#ff5a4d', 1.75, 8.45, -0.6);
      g.box(3.2, 1.15, 2, '#e9dcc8', -0.5, 0.1, 0.5); vitrine(g, M, -0.8, 1.5, 0.9, '#ff6a2b', 1.52); colombage(g, M, { x: -0.5, z: 0.5, d: 2, w: 3.2, y: 1.25, n: 1, h: 1.15, mur: '#fff0d2', volet: '#ff6a2b' }); toit(g, 3.8, 1.5, 2.5, toiture.c, -0.5, 2.4, 0.5, 2, M); guirlande(E, -2.1, 1.35, 1.72, 1.1, 1.35, 1.72, 10, 0.16); },
  ];
  const clients = [
    /* Bretzel et Fils : usine à toit en dents de scie, cheminée, bretzel doré */
    (g, M, E) => { g.box(4.2, 2.1, 2.9, '#c96f52', 0, 0.1); for (let i = 0; i < 14; i++) g.box(0.5, 0.05, 0.04, '#b05a40', -1.8 + (i % 7) * 0.6, 0.4 + (i > 6 ? 1.45 : 0) + (i % 2) * 0.14, 1.46); for (const x of [-1.4, 0, 1.4]) { g.roof(1.4, 0.95, 2.9, '#7f8aa3', x, 2.2, 0).roof(1.3, 0.9, 2.98, NEIGE, x, 2.31, 0); M.box(0.75, 0.75, 0.1, '#fff', x, 0.95, 1.43); g.box(0.05, 0.78, 0.12, '#4d3226', x, 0.94, 1.44).box(0.8, 0.05, 0.12, '#4d3226', x, 1.3, 1.44); } g.cyl(0.28, 0.36, 3.6, '#b05a40', 1.75, 1.6, -0.9, 12).cyl(0.33, 0.33, 0.16, NEIGE, 1.75, 5.2, -0.9, 12); g.box(1.2, 0.8, 0.12, '#4d3226', -0.02, 0.1, 1.47); g.cyl(0.05, 0.05, 1.2, '#4d3226', 0, 2.9, 0.6, 6); bretzel(g, 0, 4.4, 0.7, 1.15, '#e0a03c'); },
    /* le marché de Noël : trois chalets et le grand sapin */
    (g, M, E) => { sapin(g, E, 0.1, 0, -0.5, 1.25, 4); chalet(g, M, E, -1.45, 1, '#d6383f', 0.95); chalet(g, M, E, 1.55, 1, '#2f8f6a', 0.95); for (const x of [-2.45, 2.55]) { g.cyl(0.05, 0.06, 3, '#26365e', x, 0, 1.9, 7); E.sph(0.15, '#ffe2a0', x, 3.1, 1.9); } guirlande(E, -2.45, 3, 1.9, 2.55, 3, 1.9, 15, 0.8); },
    /* la clinique des Cigognes : façade claire, colombages bleus, nid sur le toit */
    (g, M, E) => { g.box(4.2, 1.2, 2.9, '#eaf3f4', 0, 0.1); vitrine(g, M, 0.9, 1.6, 0.9, '#3f86c9', 1.47); g.box(0.95, 1.1, 0.1, '#3f86c9', -0.9, 0.1, 1.48).box(1.5, 0.12, 0.8, '#3f86c9', -0.9, 1.25, 1.8).box(1.55, 0.07, 0.85, NEIGE, -0.9, 1.37, 1.8); colombage(g, M, { w: 4.2, d: 2.9, y: 1.3, n: 2, h: 1.1, mur: '#f7fbfb', bois: '#4a7ba8', volet: '#8fc4e0' }); toit(g, 4.8, 1.9, 3.4, '#5c7396', 0, 3.5, 0, 2, M, '#4a7ba8'); g.cyl(0.62, 0.4, 0.3, '#8a6a4a', 1.5, 4.9, -0.2, 12).box(0.7, 0.9, 0.7, '#c9b8a8', 1.5, 4.1, -0.2); cigogne(g, 1.35, 5.1, -0.2, 1.1, -1); cigogne(g, 1.75, 5.05, -0.1, 0.75, 1); },
    /* la Grande Horloge : tour de grès rose, cadran d'or, flèche */
    (g, M, E) => { const G = '#d99a86', G2 = '#c98672', G3 = '#efc0ae'; g.box(4.6, 0.3, 3.6, G2, 0, 0, 0.1).box(4.4, 2.5, 2.8, G, 0, 0.3); for (const x of [-1.6, 1.6]) { g.box(0.5, 3.2, 0.5, G2, x, 0.3, 1.5).add(new ConeGeometry(0.4, 1.1, 4), G3, x, 4, 1.5, 0, PI / 4).add(new ConeGeometry(0.22, 0.4, 4), NEIGE, x, 4.45, 1.5, 0, PI / 4); M.box(0.5, 1.1, 0.08, '#fff', x * 0.6, 0.9, 1.41); g.roof(0.7, 0.5, 0.12, G3, x * 0.6, 2, 1.45); } g.box(0.95, 1.4, 0.1, '#5b2f2a', 0, 0.3, 1.42).roof(1.3, 0.8, 0.14, G3, 0, 1.7, 1.46); g.box(4.6, 0.16, 3, NEIGE, 0, 2.8, 0);
      g.box(2.9, 3.2, 2.5, G, 0, 2.9, 0); for (const x of [-1.4, 1.4]) for (const z of [-1.15, 1.2]) { g.box(0.34, 3.5, 0.34, G2, x, 2.9, z).add(new ConeGeometry(0.26, 0.9, 4), G3, x, 6.85, z, 0, PI / 4); } cadran(g, E, 0, 4.55, 1.3, 1.08, o.minuit()); g.box(3.1, 0.16, 2.7, NEIGE, 0, 6.1, 0); g.add(new ConeGeometry(1.55, 2.6, 4), '#6f8f86', 0, 7.5, 0, 0, PI / 4).add(new ConeGeometry(0.75, 1.2, 4), NEIGE, 0, 8.3, 0, 0, PI / 4); E.sph(0.14, '#ffd75e', 0, 8.95, 0); },
  ];
  const K = [4.6, 5.4, 5.2, 6.2, 8.6], W = [0, 6.6, 12.6, 18.8, 26];

  /* ---------- la ville ---------- */
  function ville(niveau) {
    const M = nuit(), s = new Scene(), g = new Group(); s.add(g);
    const c = document.createElement('canvas'); c.width = 2; c.height = 128; const x = c.getContext('2d'), d = x.createLinearGradient(0, 0, 0, 128);
    (M ? [[0, '#0d1737'], [0.6, '#2a3b7d'], [1, '#6a5c9a']] : [[0, '#5f8fd0'], [0.5, '#a9c5ea'], [1, '#ffdcc4']]).forEach(q => d.addColorStop(...q)); x.fillStyle = d; x.fillRect(0, 0, 2, 128);
    const ciel = new CanvasTexture(c); ciel.colorSpace = SRGBColorSpace; s.background = ciel; s.fog = new Fog(M ? '#3d4585' : '#d8dcf0', 27, 60);
    const sol = H(s, { left: -24, right: 24, top: 16, bottom: -12, near: 1, far: 60 }, M); sol.position.set(4, 17, 15); sol.target.position.set(13, 0, 0); sol.target.updateMatrixWorld(); if (!M) { sol.color.set('#ffe2c8'); sol.intensity = 2.1; }
    const k = new S(), E = new S(), L = new S();
    /* sol enneigé, quai de pierre, canal */
    k.box(90, 0.4, 18, M ? '#c3d0f0' : '#f2f7fe', 13, -0.42, -5.4).box(90, 0.12, 0.5, NEIGE, 13, -0.02, 3.9).box(90, 1, 0.45, '#b9a797', 13, -1.02, 4).box(90, 0.5, 0.6, '#b9a797', 13, -0.75, 10.4).box(90, 0.14, 8, NEIGE, 13, -0.26, 14.3);
    for (let i = -14; i < 34; i++) k.box(0.05, 0.02, 0.5, '#a39182', i * 1.85, -0.5, 4.21);
    const eau = new Mesh(new PlaneGeometry(90, 7), new MeshBasicMaterial({ color: M ? '#25397a' : '#6f9fcb' })); eau.userData.own = 1; eau.rotation.x = -PI / 2; eau.position.set(13, -0.62, 7.3); g.add(eau);
    for (let i = 0; i < 26; i++) L.box(0.9 + (i % 4) * 0.5, 0.01, 0.07, M ? '#ffcf7a' : '#e6f1fb', -14 + i * 2.1, -0.6, 4.9 + ((i * 7) % 10) * 0.5);
    /* arbres nus et petits sapins */
    for (const [a, b0, t] of [[3.3, -1.1, 1], [9.7, -1.2, 0.8], [15.7, -1.2, 1.05], [22.3, -0.9, 0.95], [30, 0.2, 1.2], [-3.9, 0, 1.1], [33, -1, 0.9]]) sapin(k, E, a, 0, b0, t * 0.62, 4, 0);
    /* maisons du fond, puis la cathédrale au grès rose noyée dans la brume */
    const murs = M ? ['#4b5690', '#5a5288', '#46608f', '#5d5a92'] : ['#e8cdbf', '#f0dfc2', '#cfdcea', '#e2d0dd'];
    for (let i = 0; i < 17; i++) { const h = 2.5 + ((i * 37) % 5) * 0.42, a = -15 + i * 3.3, w = 2.7; k.box(w, h, 2, murs[i % 4], a, 0, -9.5); for (const q of [-1.2, -0.4, 0.4, 1.2]) k.box(0.07, h, 0.06, M ? '#2d3768' : '#a98876', a + q, 0, -8.48); for (let q = 1; q < 3; q++) k.box(w, 0.07, 0.06, M ? '#2d3768' : '#a98876', a, (q * h) / 3, -8.48); k.roof(w + 0.4, 2.1, 2.3, M ? '#7f8cc4' : '#eef4fc', a, h, -9.5); for (let q = 0; q < 2; q++) if ((i + q) % 3) E.box(0.3, 0.42, 0.06, M ? '#ffd27a' : '#ffe2a6', a - 0.8 + q * 1.6, h * 0.42, -8.45); }
    const gr = M ? '#5d5587' : '#d9b3ac', gr2 = M ? '#524b7c' : '#cba39d', cx = 9.6; k.box(6, 6.2, 3, gr, cx, 0, -14).box(2.3, 4, 2.4, gr, cx - 1.8, 6.2, -14).box(2.5, 1.4, 2.5, gr, cx + 1.8, 6.2, -14); for (const q of [-2.9, -0.6, 0.6, 3]) k.box(0.3, 8, 0.3, gr2, cx + q, 0, -12.4); k.add(new TorusGeometry(0.95, 0.14, 8, 24), gr2, cx, 4.6, -12.45); E.add(new CylinderGeometry(0.8, 0.8, 0.05, 24), M ? '#ffcf7a' : '#f6ddc8', cx, 4.6, -12.5, PI / 2); for (let i = 0; i < 4; i++) k.cyl(0.95 - i * 0.22, 1.1 - i * 0.22, 1.3, i % 2 ? gr2 : gr, cx - 1.8, 10.2 + i * 1.15, -14, 8); k.cyl(0.02, 0.3, 2.2, gr2, cx - 1.8, 14.7, -14, 8);
    /* lampadaires, guirlandes tendues au-dessus du quai */
    const lamp = [-2.6, 3.4, 9.6, 15.7, 22.3, 29.4]; for (const a of lamp) { k.cyl(0.05, 0.07, 2.5, '#26365e', a, 0, 3.5, 7).box(0.34, 0.06, 0.34, NEIGE, a, 2.86, 3.5); E.sph(0.18, '#ffe6ae', a, 2.65, 3.5); } for (let i = 0; i + 1 < lamp.length; i++) guirlande(E, lamp[i], 2.45, 3.5, lamp[i + 1], 2.45, 3.5, 13, 0.75);
    g.add(k.mesh());
    /* bâtiments : le siège du joueur et les quatre clients (pâles tant qu'ils sont fermés) */
    const G = [siege[niveau], ...clients].map((fn, i) => { const ferme = i && niveau < i - 1, q = new Group(), a = new S(ferme ? 0.55 : 0), v = new S(ferme ? 0.4 : 0), l = new S(ferme ? 0.6 : 0); fn(a, v, l); const mv = new MeshBasicMaterial({ vertexColors: true, color: ferme ? (M ? '#56669c' : '#c3cfe2') : M ? '#ffd27a' : '#ffe3a8' }), v1 = v.mesh(mv, 0); v1.userData.own = 1; q.add(a.mesh(), v1); if (l.p.length) q.add(l.mesh(f, 0)); const z = new Mesh(new BoxGeometry(4.9, K[i] + 1, 5), new MeshBasicMaterial({ visible: false })); z.position.set(0, K[i] / 2, 0.5); z.userData.i = i; q.add(z); q.position.x = W[i]; q.hit = z; g.add(q); return q; });
    g.add(E.mesh(f, 0), L.mesh(f, 0));
    /* la barque illuminée du canal, des passants emmitouflés, les cygnes */
    const bq = new S(), be = new S(); bq.box(4.6, 0.4, 1.3, '#8a4b2c', 0, 0).box(0.8, 0.3, 0.9, '#8a4b2c', 2.6, 0.1).box(4.7, 0.08, 1.4, '#c98d58', 0, 0.4).box(3, 0.08, 1.2, '#d6383f', -0.2, 1.45).box(3.05, 0.07, 1.25, NEIGE, -0.2, 1.53); for (const a of [-1.6, 1.2]) for (const z of [-0.5, 0.5]) bq.cyl(0.04, 0.04, 1.1, '#5d3826', a, 0.42, z, 6); for (const a of [-1.1, -0.2, 0.7]) bq.cyl(0.14, 0.2, 0.42, ['#2a62c4', '#ffcb55', '#15936d'][Math.round(a + 1.1)] || '#ff6a2b', a, 0.5, 0.15).sph(0.15, '#e9b48c', a, 1.05, 0.15); guirlande(be, -1.75, 1.45, 0.66, 1.35, 1.45, 0.66, 10, 0.14); const bat = new Group(); bat.add(bq.mesh(m, 0), be.mesh(f, 0)); bat.position.set(6, -0.6, 7.2); g.add(bat);
    const cy = new Group(); for (const [a, z] of [[0, 0], [1.1, 0.5], [-0.9, 0.7]]) { const q = new S(); q.sph(0.26, '#fff', a, 0, z, 1.5, 0.8, 0.9).cyl(0.05, 0.06, 0.42, '#fff', a + 0.3, 0.1, z, 7).sph(0.09, '#fff', a + 0.34, 0.55, z).box(0.14, 0.05, 0.05, '#ff8a3c', a + 0.45, 0.52, z); cy.add(q.mesh(m, 0)); } cy.position.set(17, -0.55, 8.2); g.add(cy);
    const ppl = [['#d6383f', -2, 0.45], ['#2a62c4', 8.6, -0.35], ['#8a48b8', 14, 0.3], ['#15936d', 20.4, -0.42], ['#ffcb55', 28, 0.36]].map(([q, a, v], i) => { const p = ft(q, ['#d6383f', '#fff', '#2f8f6a', '#ffcb55', '#2a62c4'][i], ['#e9b48c', '#8a5a3c', '#f3cba5', '#b87c55', '#e9b48c'][i]); const e = new S(); e.add(new TorusGeometry(0.17, 0.07, 6, 14), ['#fff', '#ffcb55', '#ff6a2b', '#fff', '#d6383f'][i], 0, 0.76, 0, PI / 2).sph(0.07, '#fff', 0, 1.24, 0); p.body.add(e.mesh(m, 0)); p.position.set(a, 0, 3.05 - (i % 2) * 0.35); p.v = v; p.rotation.y = v > 0 ? 1.5 : -1.5; g.add(p); return p; });
    /* fumée des cheminées */
    const fu = [[W[1] + 1.75, 5.6, -0.9], [-0.4, 4.6, -0.6]].flatMap(([a, y, z]) => [0, 1, 2].map(i => { const q = new Mesh(new SphereGeometry(0.3, 8, 6), new MeshBasicMaterial({ color: M ? '#8790bd' : '#ffffff', transparent: true, opacity: 0.6 })); q.userData.own = 1; q.b = [a, y, z, i / 3]; q.position.set(a, y + i * 0.5, z); g.add(q); return q; }));
    /* neige qui tombe */
    const nb = 320, pos = new Float32Array(nb * 3); for (let i = 0; i < nb; i++) { pos[i * 3] = Math.random() * 46 - 10; pos[i * 3 + 1] = Math.random() * 13; pos[i * 3 + 2] = Math.random() * 14 - 4; } const ng = new BufferGeometry(); ng.setAttribute('position', new Float32BufferAttribute(pos, 3)); const ne = new Points(ng, new PointsMaterial({ color: '#ffffff', size: 0.11, fog: false })); ne.userData.own = 1; ne.frustumCulled = false; g.add(ne);
    /* repère de la prochaine mission : une boule de Noël */
    const q = new S(); q.sph(0.62, '#e0312f', 0, 0.1).cyl(0.14, 0.16, 0.16, '#ffd75e', 0, 0.66, 0, 10).cyl(0.15, 0.1, 0.46, '#fff', 0, 0.02, 0.5, 10).sph(0.12, '#fff', 0, -0.2, 0.56).add(new ConeGeometry(0.26, 0.44, 12), '#e0312f', 0, -0.62, 0, PI); const mark = q.mesh(f, 0); g.add(mark);
    /* feux d'artifice du Nouvel An */
    const feux = [];
    const anim = (T, dt) => {
      bat.position.x = ((T * 1.1) % 60) - 18; bat.position.y = -0.6 + Math.sin(T * 1.6) * 0.04; bat.rotation.z = Math.sin(T * 1.3) * 0.015; cy.position.x = 17 + Math.sin(T * 0.12) * 6; cy.position.y = -0.55 + Math.sin(T * 2) * 0.02; cy.rotation.y = Math.cos(T * 0.12) > 0 ? 0 : PI;
      const A = ng.attributes.position.array; for (let i = 0; i < nb; i++) { A[i * 3 + 1] -= dt * (0.7 + (i % 5) * 0.16); A[i * 3] += Math.sin(T + i) * dt * 0.25; if (A[i * 3 + 1] < -0.4) A[i * 3 + 1] = 13; } ng.attributes.position.needsUpdate = true;
      for (const p of fu) { const t = (T * 0.22 + p.b[3]) % 1; p.position.set(p.b[0] + t * 0.7, p.b[1] + t * 2.1, p.b[2]); p.scale.setScalar(0.5 + t * 1.3); p.material.opacity = 0.6 * (1 - t); }
      for (let i = feux.length - 1; i >= 0; i--) { const p = feux[i]; p.l -= dt * 0.75; const B = p.geometry.attributes.position.array; for (let j = 0; j < p.v.length; j += 3) { p.v[j + 1] -= dt * 1.6; B[j] += p.v[j] * dt; B[j + 1] += p.v[j + 1] * dt; B[j + 2] += p.v[j + 2] * dt; } p.geometry.attributes.position.needsUpdate = true; p.material.opacity = Math.max(0, p.l); if (p.l <= 0) { g.remove(p); p.geometry.dispose(); p.material.dispose(); feux.splice(i, 1); } }
    };
    const fusee = cx0 => { if (calme()) return; const n = 90, P = new Float32Array(n * 3), v = new Float32Array(n * 3), y = 6.5 + Math.random() * 3, xx = cx0 + (Math.random() - 0.5) * 12; for (let i = 0; i < n; i++) { const a = Math.random() * PI * 2, e = Math.acos(2 * Math.random() - 1), r = 2 + Math.random() * 1.2; P[i * 3] = xx; P[i * 3 + 1] = y; P[i * 3 + 2] = -4; v[i * 3] = Math.sin(e) * Math.cos(a) * r; v[i * 3 + 1] = Math.cos(e) * r; v[i * 3 + 2] = Math.sin(e) * Math.sin(a) * r; } const gg = new BufferGeometry(); gg.setAttribute('position', new Float32BufferAttribute(P, 3)); const p = new Points(gg, new PointsMaterial({ color: [...LUM, '#ffffff', '#ff8ad0'][(Math.random() * 6) | 0], size: 0.2, transparent: true, fog: false })); p.userData.own = 1; p.frustumCulled = false; p.v = v; p.l = 1.15; g.add(p); feux.push(p); };
    return { s, g, G, mark, ppl, anim, fusee, K };
  }

  /* ---------- le matériel des clients ---------- */
  const ventilo = (g, x, y, z, r, c = '#26365e') => { g.cyl(r, r, 0.08, c, x, y, z, 18); for (let i = 0; i < 5; i++) g.box(r * 1.5, 0.03, r * 0.26, '#cfd8e8', x, y + 0.08, z, (i * PI) / 5); g.cyl(r * 0.24, r * 0.24, 0.06, '#ff6a2b', x, y + 0.08, z, 12); };
  const appareils = {
    robot: (g, E) => { g.cyl(0.5, 0.58, 0.28, '#26365e').cyl(0.26, 0.32, 0.3, '#ff6a2b', 0, 0.28).box(0.24, 0.95, 0.26, '#ff6a2b', -0.12, 0.55, 0, 0, 0, 0.35).sph(0.2, '#26365e', -0.42, 1.4).box(0.2, 0.85, 0.22, '#ff6a2b', -0.02, 1.2, 0, 0, 0, -1.15).sph(0.14, '#26365e', 0.38, 1.6).cyl(0.06, 0.06, 0.3, '#9fb0cc', 0.42, 1.28).box(0.3, 0.06, 0.12, '#9fb0cc', 0.42, 1.24); bretzel(g, 0.42, 1.12, 0.04, 0.32); E.box(0.1, 0.07, 0.04, '#7dffc4', 0.1, 0.4, 0.31); },
    four: (g, E) => { g.box(1.5, 1.35, 0.95, '#b9553d').box(1.58, 0.1, 1.02, '#5d3826', 0, 1.35).box(1.15, 0.62, 0.08, '#26365e', 0, 0.45, 0.46).cyl(0.14, 0.16, 0.7, '#5d3826', 0.5, 1.45, -0.2); E.box(1, 0.46, 0.06, '#ffab45', 0, 0.53, 0.49).box(0.3, 0.1, 0.04, '#7dffc4', -0.4, 1.17, 0.49); bretzel(g, 0, 0.82, 0.55, 0.24, '#8a5424'); },
    tpe: (g, E) => { g.box(1.5, 0.7, 0.8, '#9a5f38').box(1.6, 0.08, 0.9, '#c98d58', 0, 0.7).box(1.64, 0.05, 0.94, NEIGE, 0, 0.02); g.box(0.42, 0.14, 0.62, '#26365e', 0.2, 0.78, 0.05, 0.25, -0.18); E.box(0.3, 0.03, 0.2, '#8fe3ea', 0.17, 0.91, -0.08, 0.25, -0.18); g.cyl(0.14, 0.11, 0.28, '#d6383f', -0.45, 0.78, 0.1, 12).cyl(0.15, 0.15, 0.04, '#fff', -0.45, 1.04, 0.1, 12); },
    moni: (g, E) => { g.cyl(0.36, 0.42, 0.08, '#9fb0cc').cyl(0.05, 0.05, 1, '#9fb0cc', 0, 0.08).box(0.95, 0.66, 0.16, '#f7fbfb', 0, 0.95).box(1, 0.06, 0.2, '#3f86c9', 0, 1.61); E.box(0.8, 0.48, 0.03, '#12345a', 0, 1.04, 0.09); for (let i = 0; i < 7; i++) E.box(0.09, [0.05, 0.05, 0.26, 0.05, 0.34, 0.05, 0.05][i], 0.03, '#7dffc4', -0.33 + i * 0.11, 1.24 - [0, 0, 0.08, 0, 0.14, 0, 0][i], 0.11); E.box(0.16, 0.08, 0.03, '#ffcb55', 0.26, 1.1, 0.11); },
    ecran: (g, E) => { g.box(0.9, 0.1, 0.5, '#26365e').box(0.12, 0.6, 0.12, '#26365e', 0, 0.1).box(1.7, 1.05, 0.12, '#26365e', 0, 0.65); E.box(1.56, 0.9, 0.03, '#1c2f66', 0, 0.73, 0.07).add(new CylinderGeometry(0.34, 0.34, 0.03, 24), '#ffe08a', 0, 1.18, 0.09, PI / 2).add(new CylinderGeometry(0.28, 0.28, 0.04, 24), '#26418a', 0, 1.18, 0.1, PI / 2).box(0.04, 0.22, 0.03, '#fff', 0, 1.18, 0.13).box(0.04, 0.16, 0.03, '#fff', -0.05, 1.12, 0.13, 0, 0, 0.8); },
    lb: (g, E) => { g.box(1.5, 0.35, 0.8, '#5d6a88').box(1.56, 0.36, 0.76, '#7a3fa0', 0, 0.35).box(0.1, 0.7, 0.1, '#26365e', 0, 0.7); for (const q of [-1, 1]) g.box(0.5, 0.14, 0.12, '#ffcb55', q * 0.3, 1.12 + 0.1, 0, 0, 0, q * 0.5).add(new ConeGeometry(0.16, 0.26, 4), '#ffcb55', q * 0.6, 1.46, 0, 0, 0, -q * 1.05); for (let i = 0; i < 4; i++) E.box(0.14, 0.08, 0.03, i % 2 ? '#7dffc4' : '#37a0ff', -0.5 + i * 0.32, 0.5, 0.39); },
    nas: (g, E) => { g.box(1.25, 1.2, 0.95, '#3c4d78').box(1.32, 0.1, 1.02, '#26365e', 0, 1.2).cyl(0.36, 0.36, 0.1, '#c9d3e4', 0, 0.52, 0.5, 24, PI / 2); g.add(new TorusGeometry(0.2, 0.04, 8, 18), '#ffcb55', 0, 0.57, 0.58); for (let i = 0; i < 3; i++) g.box(0.5, 0.04, 0.04, '#ffcb55', 0, 0.55, 0.58, 0, 0, i * 1.047); E.box(0.08, 0.08, 0.03, '#7dffc4', 0.48, 1.02, 0.48); },
    /* pièces à monter dans le serveur */
    a_cpu: (g, E, d) => { const n = { 4: 1, 8: 2, 16: 3 }[d.v] || 1; g.box(1.3, 0.08, 1.3, '#0f7556', 0, 0.16).box(0.95, 0.1, 0.95, '#c9d3e4', 0, 0.24); for (let i = 0; i < 4 + n * 2; i++) g.box(1.05, 0.2 + n * 0.12, 0.05, '#9fb0cc', 0, 0.34, -0.46 + (i * 0.92) / (3 + n * 2)); ventilo(g, 0, 0.56 + n * 0.12, 0, 0.44, ['#26365e', '#2a62c4', '#7a3fa0'][n - 1]); E.box(0.1, 0.05, 0.05, '#7dffc4', 0.56, 0.26, 0.56); },
    a_ram: (g, E, d) => { const c = { 8: '#2f8f6a', 16: '#2a62c4', 32: '#7a3fa0', 64: '#ff6a2b' }[d.v]; for (const x of [-0.24, 0.24]) { g.box(0.24, 0.14, 1.5, '#26365e', x, 0.16).box(0.07, 0.55, 1.36, c, x, 0.3); for (let i = 0; i < 4; i++) g.box(0.11, 0.24, 0.22, '#14264a', x, 0.42, -0.5 + i * 0.33); E.box(0.09, 0.05, 1.3, '#8fe3ea', x, 0.85); } },
    a_disk: (g, E, d) => { if (d.lent) { g.box(1.4, 0.3, 1.05, '#c9d3e4', 0, 0.16).cyl(0.42, 0.42, 0.04, '#eef2fa', -0.12, 0.46, 0, 26).cyl(0.1, 0.1, 0.06, '#5d6a88', -0.12, 0.48, 0, 14).box(0.5, 0.03, 0.06, '#26365e', 0.25, 0.51, 0.2, 0.6); } else { g.box(1.4, 0.16, 1.05, '#26365e', 0, 0.16).box(1.1, 0.02, 0.5, d.v > 1 ? '#7a3fa0' : '#2a62c4', 0, 0.32, -0.1); for (let i = 0; i < d.v; i++) g.box(0.18, 0.03, 0.18, '#ffcb55', -0.4 + i * 0.28, 0.33, 0.35); } E.box(0.1, 0.05, 0.05, '#7dffc4', 0.58, 0.28, 0.54); },
    a_alim: (g, E, d) => { g.box(1.35, 0.75, 1.05, '#8e9ab5', 0, 0.16).box(1.36, 0.2, 1.06, { 300: '#2f8f6a', 500: '#2a62c4', 750: '#d6383f' }[d.v], 0, 0.5); ventilo(g, 0, 0.9, 0, 0.4); E.box(0.12, 0.08, 0.04, '#ffcb55', 0.5, 0.3, 0.54); },
  };

  /* ---------- les pièces : sol, murs, décor ---------- */
  const poutres = (g, c = BOIS) => { for (const [x, w] of [[-2.85, 4], [2.85, 4]]) { g.box(w, 0.09, 0.06, c, x, 0.95, -4.33); for (const k of [-1.9, -0.65, 0.65, 1.9]) g.box(0.1, 1.7, 0.06, c, x + k, 0, -4.33); for (const k of [-1.27, 1.27]) g.box(0.07, 1, 0.05, c, x + k, 0.02, -4.33, 0, 0, 0.85 * Math.sign(k)); } for (let i = 0; i < 5; i++) g.box(0.06, 1.1, 0.1, c, -4.73, 0, -3.4 + i * 1.9); };
  const baie = (g, E, x, z, c = '#26365e', r = 0) => { g.box(0.95, 2, 0.8, c, x, 0, z, r); for (let i = 0; i < 6; i++) { const y = 0.14 + i * 0.3; if (!r) { g.box(0.82, 0.22, 0.05, '#4d649a', x, y, z + 0.4); for (let k = 0; k < 4; k++) E.box(0.06, 0.06, 0.03, (i + k) % 3 ? '#7dffc4' : '#37a0ff', x - 0.05 + k * 0.11, y + 0.08, z + 0.43); } else { g.box(0.05, 0.22, 0.66, '#4d649a', x + 0.48, y, z); for (let k = 0; k < 4; k++) E.box(0.03, 0.06, 0.06, (i + k) % 3 ? '#7dffc4' : '#37a0ff', x + 0.51, y + 0.08, z - 0.2 + k * 0.11); } } };
  const pieces = {
    usine: { f: ['#e9d3b4', '#dcc29e'], w: '#fff1dc', t: '#c0522f', bg: ['#f3d9c0', '#2c2233'], c: '#c0392f', d: (g, E) => { poutres(g); g.box(2.5, 0.5, 0.7, '#8e9ab5', -3.1, 0, -3.8).box(2.5, 0.08, 0.6, '#26365e', -3.1, 0.5, -3.8); for (let i = 0; i < 4; i++) bretzel(g, -4 + i * 0.6, 0.9, -3.7, 0.3); g.box(1.1, 0.9, 0.8, '#e9dcc8', 3.6, 0, -3.8, 0.15).box(0.9, 0.5, 0.6, '#d9c6a6', 2.5, 0, -3.8, -0.1); bretzel(g, 2.9, 1.5, -4.28, 0.5, '#e0a03c'); } },
    noel: { f: ['#f4f8fe', '#e6eef9'], w: '#8a4b2c', t: '#5d3826', bg: ['#c9d9f2', '#141f47'], c: '#d6383f', d: (g, E) => { sapin(g, E, -3.7, 0, -2.9, 0.75, 4); g.box(3.9, 0.12, 0.34, NEIGE, -2.85, 1.86, -4.45).box(3.9, 0.12, 0.34, NEIGE, 2.85, 1.86, -4.45); guirlande(E, -4.7, 1.7, -4.28, -1, 1.7, -4.28, 10, 0.3); guirlande(E, 1, 1.7, -4.28, 4.7, 1.7, -4.28, 10, 0.3); for (const [x, z, c, t] of [[-2.7, -3.5, '#d6383f', 0.55], [-2.2, -3.2, '#2a62c4', 0.4], [3.9, -3.3, '#2f8f6a', 0.5]]) g.box(t, t * 0.8, t, c, x, 0, z, 0.3).box(t * 1.02, t * 0.82, t * 0.16, '#ffcb55', x, 0, z, 0.3); for (let i = 0; i < 9; i++) g.sph(0.35 + (i % 3) * 0.12, NEIGE, -4.4 + ((i * 2.3) % 9), -0.12, 4.1 - (i % 2) * 0.3, 1.5, 0.5, 1); } },
    clinique: { f: ['#e3f0f2', '#d3e5ea'], w: '#f9fdfd', t: '#3f86c9', bg: ['#d3e8f0', '#17294a'], c: '#3f86c9', d: (g, E) => { for (const x of [-3.9, -2.8]) { g.box(0.8, 0.5, 0.5, '#fff', x, 0.35, -3.7).box(0.7, 0.16, 0.4, ['#ffd9c7', '#bfe0ef'][x > -3 ? 1 : 0], x, 0.8, -3.7).sph(0.13, '#f3cba5', x - 0.2, 0.98, -3.7); for (const k of [-0.32, 0.32]) g.box(0.06, 0.35, 0.4, '#9fb0cc', x + k, 0, -3.7); } cigogne(g, 3.4, 0.1, -3.7, 1.15, -1); g.cyl(0.5, 0.4, 0.14, '#8a6a4a', 3.4, 0, -3.7, 12); for (let i = 0; i < 3; i++) g.box(0.5, 0.5, 0.04, ['#ffcb55', '#bfe0ef', '#ffd9c7'][i], 1.9 + i * 0.75, 0.95, -4.32); } },
    horloge: { f: ['#f0d8cc', '#e6c8ba'], w: '#e0aa98', t: '#b5745f', bg: ['#f0d2c6', '#2a1f3d'], c: '#c9974a', d: (g, E) => { for (const x of [-4.4, -1.5, 1.5, 4.4]) g.cyl(0.18, 0.22, 2, '#f3cfc0', x, 0, -4.15, 12).box(0.5, 0.16, 0.5, '#f3cfc0', x, 2, -4.15); cadran(g, E, -2.95, 1.05, -4.3, 0.78); for (const [x, y, q] of [[2.5, 0.9, 0.5], [3.25, 1.35, 0.32], [3.5, 0.65, 0.26]]) { N(g, q, 0.08, '#c9974a', x, y, -4.2, 0); for (let i = 0; i < 8; i++) g.box(0.1, 0.1, 0.12, '#c9974a', x + Math.cos((i * PI) / 4) * (q + 0.1), y - 0.05 + Math.sin((i * PI) / 4) * (q + 0.1), -4.2); g.cyl(0.07, 0.07, 0.16, '#8a5a3c', x, y, -4.2, 10, PI / 2); } } },
    dc: { f: ['#cfd8ea', '#c2cde2'], w: '#eef3fc', t: '#ff6a2b', bg: ['#d7e0f2', '#121c3c'], c: '#ff6a2b', d: (g, E) => { for (const x of [-4.1, -3.1, -2.1, 2.1, 3.1, 4.1]) baie(g, E, x, -3.9); for (const x of [-2.85, 2.85]) g.box(4, 0.1, 0.1, BOIS, x, 2.0, -4.4); for (let i = 0; i < 3; i++) g.box(0.5, 0.02, 0.5, '#aab7d2', -4.2, 0.005, 0.5 + i * 0.6); } },
    atelier: { f: ['#d9b48a', '#cda577'], w: '#fff0d2', t: '#ff6a2b', bg: ['#f6dfbd', '#241c33'], c: '#ff6a2b', sans: 1, d: (g, E) => {
      poutres(g); g.box(1.75, 1.7, 0.2, '#fff0d2', 0, 0, -4.45).box(1.75, 0.2, 0.26, '#ff6a2b', 0, 1.7, -4.45); E.box(1.3, 0.8, 0.05, nuit() ? '#2f3f7c' : '#bfe0f5', 0, 0.7, -4.33); g.box(1.5, 0.08, 0.1, BOIS, 0, 0.62, -4.32).box(0.07, 0.9, 0.1, BOIS, 0, 0.66, -4.32).box(1.5, 0.08, 0.14, NEIGE, 0, 0.7, -4.28);
      g.box(8.4, 0.16, 6.6, '#b98552', 0, -0.06, -0.05).box(7.6, 0.06, 5.9, '#5d6a88', 0, 0.06, 0).box(7.3, 0.04, 5.6, '#0f7556', 0, 0.14, 0);
      for (const [x, z, w, d] of [[0, -2.95, 7.6, 0.14], [0, 2.95, 7.6, 0.14], [-3.75, 0, 0.14, 5.9], [3.75, 0, 0.14, 5.9]]) g.box(w, 0.75, d, '#8e9ab5', x, 0.06, z);
      for (let i = 0; i < 7; i++) g.box(0.04, 0.02, 4.6, '#38b58a', -2.9 + i * 0.95, 0.18, 0); for (let i = 0; i < 5; i++) g.box(6.4, 0.02, 0.04, '#38b58a', 0, 0.18, -2 + i); for (let i = 0; i < 9; i++) g.cyl(0.07, 0.07, 0.2, ['#26365e', '#c9974a'][i % 2], -3.2 + i * 0.8, 0.16, 2.5, 8);
      [['#ff6a2b', -3.9], ['#2a62c4', -3.4], ['#ffcb55', -2.9], ['#15936d', -2.4]].forEach(([c, x], i) => g.box(0.09, 0.55 + (i % 2) * 0.14, 0.06, c, x, 0.9, -4.27).box(0.22, 0.12, 0.06, '#5d6a88', x, 1.42 + (i % 2) * 0.14, -4.27)); for (let i = 0; i < 3; i++) g.box(0.6, 0.35, 0.3, ['#d6383f', '#ffcb55', '#2f8f6a'][i], 2.2 + i * 0.75, 1, -4.2); } },
  };

  /* ---------- la salle des serveurs du joueur ---------- */
  const TAILLE = [[7.2, 6], [8.4, 6.6], [9.8, 7.6], [11.2, 8.6]], SOL = [['#c79a68', '#ba8c5a'], ['#e0b988', '#d4ab78'], ['#cfd8ea', '#c2cde2'], ['#dbe4f5', '#cbd7ee']], MUR = ['#e9d8bd', '#fff0d2', '#f1f5fd', '#ffffff'], COUL = ['#8a5a3c', '#ff6a2b', '#2a62c4', '#ff6a2b'];
  function salle(g0) {
    const l = g0.lvl, [w, d] = TAILLE[l], s = new Scene(), g = new Group(), M = nuit(); s.add(g);
    const c = document.createElement('canvas'); c.width = 2; c.height = 8; const x = c.getContext('2d'); x.fillStyle = M ? '#1b2a50' : ['#e6cfae', '#fbdca6', '#cfe0fb', '#ffe0c9'][l]; x.fillRect(0, 0, 2, 8); const bg = new CanvasTexture(c); bg.colorSpace = SRGBColorSpace; s.background = bg;
    H(s, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }, false).position.set(-5, 13, 8);
    const k = new S(), E = new S(), n = Math.round(d / 0.6); k.box(w + 0.5, 0.35, d + 0.5, MUR[l], 0, -0.42);
    for (let i = 0; i < n; i++) k.box(w, 0.07, d / n, SOL[l][i % 2], 0, -0.07, -d / 2 + (d / n) * (i + 0.5));
    k.box(w + 0.4, 2.9, 0.2, MUR[l], 0, 0, -d / 2 - 0.1).box(w + 0.46, 0.2, 0.28, COUL[l], 0, 2.9, -d / 2 - 0.1).box(0.2, 1.8, d, MUR[l], -w / 2 - 0.1, 0, 0).box(0.28, 0.16, d, COUL[l], -w / 2 - 0.1, 1.8, 0);
    for (let i = 0; i <= Math.round(w / 1.4); i++) k.box(0.12, 2.9, 0.08, BOIS, -w / 2 + 0.08 + (i * (w - 0.16)) / Math.round(w / 1.4), 0, -d / 2 + 0.03); k.box(w, 0.1, 0.08, BOIS, 0, 1.45, -d / 2 + 0.03).box(w, 0.1, 0.08, BOIS, 0, 0.02, -d / 2 + 0.03);
    for (let i = 0; i < 3; i++) k.box(0.08, 1.8, 0.1, BOIS, -w / 2 + 0.03, 0, -d / 2 + 1.2 + (i * (d - 2)) / 2);
    for (const q of l > 1 ? [-w / 2 + 2.1, 0, w / 2 - 2.1] : [w / 2 - 1.75]) { k.box(1.15, 0.95, 0.06, '#fff', q, 1.65, -d / 2 + 0.07); E.box(1, 0.8, 0.05, M ? '#2f3f7c' : '#cfe6f7', q, 1.72, -d / 2 + 0.1); k.box(0.05, 0.8, 0.08, BOIS, q, 1.72, -d / 2 + 0.12).box(1.2, 0.07, 0.14, NEIGE, q, 1.6, -d / 2 + 0.14); }
    if (l === 0) k.box(0.7, 0.55, 0.6, '#c78a5a', w / 2 - 0.8, 0, d / 2 - 0.9, 0.3).box(0.55, 0.45, 0.5, '#d99b68', w / 2 - 0.85, 0.55, d / 2 - 0.9, -0.2);
    if (l > 1) for (let i = 0; i < 5; i++) E.box(w - 2.4, 0.015, 0.05, i % 2 ? '#8fd6ff' : '#bfe6ff', 0, 0.01, -d / 2 + 2.5 + i * 0.09);
    /* les baies : chaque serveur hébergé est un bloc allumé, à la couleur du client */
    const nb = [1, 2, 3, 5][l], srv = g0.serveurs || [];
    for (let i = 0; i < nb; i++) { const X0 = -w / 2 + 0.85 + i * 1.12, Z0 = -d / 2 + 0.6; k.box(1, 2.15, 0.85, '#1b2a50', X0, 0, Z0).box(1.04, 0.08, 0.9, '#26365e', X0, 2.15, Z0); for (let u = 0; u < 3; u++) { const q = srv[i * 1 + u * nb]; const y = 0.2 + u * 0.62; if (q) { k.box(0.88, 0.46, 0.07, q, X0, y, Z0 + 0.42); for (let j = 0; j < 4; j++) { E.box(0.07, 0.07, 0.03, j % 3 ? '#7dffc4' : '#fff', X0 - 0.28 + j * 0.13, y + 0.28, Z0 + 0.47); k.box(0.12, 0.1, 0.03, '#14264a', X0 - 0.28 + j * 0.17, y + 0.08, Z0 + 0.46); } } else k.box(0.88, 0.46, 0.04, '#26365e', X0, y, Z0 + 0.42); } }
    /* l'établi où l'on monte les serveurs */
    k.box(2, 0.1, 0.9, '#c98d58', 0.6, 0.72, 0.1); for (const a of [-0.9, 0.9]) for (const z of [-0.36, 0.36]) k.box(0.1, 0.72, 0.1, '#8a5a3c', 0.6 + a, 0, 0.1 + z); k.box(1.05, 0.16, 0.65, '#5d6a88', 0.45, 0.82, 0.1).box(0.95, 0.03, 0.55, '#0f7556', 0.45, 0.98, 0.1); ventilo(k, 0.25, 1, 0.05, 0.16); k.box(0.07, 0.16, 0.42, '#2a62c4', 0.62, 1, 0.1).box(0.07, 0.16, 0.42, '#2a62c4', 0.75, 1, 0.1).box(0.1, 0.05, 0.36, '#ff6a2b', 1.3, 0.82, 0.2, 0.5);
    g.add(k.mesh()); if (E.p.length) g.add(E.mesh(f, 0));
    const moi = ft('#ff6a2b', '#ffcb55'); moi.position.set(-0.75, 0, 0.35); moi.rotation.y = 0.5; g.add(moi);
    const P = { malo: ['#ff6a2b', 1.9, 1.5], ines: ['#2a62c4', -1.5, 1.6], sacha: ['#15936d', 2.2, -0.7] }, eq = g0.team.map(i => { const q = ft(P[i][0], i === 'ines' ? '#fff' : '#ffcb55'); q.position.set(P[i][1], 0, P[i][2]); g.add(q); return q; });
    return { s, g, W: w, D: d, air: 1.9, lvl: l, o: {}, gens: [moi, ...eq], fx: [], night: M, team: g0.team.join() };
  }
  const socle = (g, c = '#26365e') => g.box(0.7, 0.62, 0.7, '#f4f7fb').box(0.8, 0.07, 0.8, c, 0, 0.62);
  const objets = {
    u1: { p: (w, d) => [w / 2 - 0.75, -d / 2 + 1.1], r: -PI / 2, f: (g, E) => { /* poêle en faïence */ g.box(1, 0.2, 0.75, '#5d3826').box(0.95, 1.5, 0.7, '#2f8f6a', 0, 0.2).box(1.06, 0.12, 0.8, '#26735a', 0, 1.7).box(0.6, 0.25, 0.5, '#2f8f6a', 0, 1.82); for (let i = 0; i < 9; i++) g.box(0.24, 0.24, 0.04, i % 2 ? '#48b58c' : '#e8f5ee', -0.28 + (i % 3) * 0.28, 0.82 + ((i / 3) | 0) * 0.28, 0.36); g.box(0.5, 0.36, 0.05, '#26365e', 0, 0.36, 0.36); E.box(0.4, 0.26, 0.04, '#ffab45', 0, 0.41, 0.38); } },
    u2: { p: (w, d) => [w / 2 - 3.1, -d / 2 + 0.16], f: (g, E) => { bretzel(g, 0, 2.2, 0.06, 0.6, '#e0a03c'); } },
    n1: { p: (w, d) => [-w / 2 + 1, d / 2 - 1.1], f: (g, E) => { sapin(g, E, 0, 0, 0, 0.62, 4); g.box(0.4, 0.3, 0.4, '#d6383f', 0.75, 0, 0.35, 0.3).box(0.42, 0.31, 0.08, '#ffcb55', 0.75, 0, 0.35, 0.3); } },
    n2: { p: (w, d) => [w / 2 - 0.7, 0.35], f: (g, E) => { /* pyramide de Noël */ socle(g, '#d6383f'); for (let i = 0; i < 3; i++) { g.cyl(0.36 - i * 0.1, 0.36 - i * 0.1, 0.04, '#c98d58', 0, 0.75 + i * 0.3, 0, 18); for (let k = 0; k < 4; k++) g.cyl(0.02, 0.02, 0.3, '#8a5a3c', Math.cos(k * 1.57) * (0.3 - i * 0.1), 0.75 + i * 0.3, Math.sin(k * 1.57) * (0.3 - i * 0.1), 5); g.sph(0.06, ['#d6383f', '#fff', '#ffcb55'][i], 0.12, 0.86 + i * 0.3, 0.08); } for (let k = 0; k < 5; k++) g.box(0.75, 0.02, 0.12, '#e8c27a', 0, 1.66, 0, (k * PI) / 5, 0.12); E.sph(0.06, '#ffcf5a', 0.36, 0.8, 0.2).sph(0.06, '#ffcf5a', -0.36, 0.8, 0.2); } },
    c1: { p: (w, d) => [-w / 2 + 0.75, -0.6], f: (g, E) => { g.cyl(0.4, 0.32, 0.16, '#8a6a4a', 0, 0, 0, 12); cigogne(g, 0, 0.12, 0, 1.05, 1); } },
    c2: { p: (w, d) => [w / 2 - 2.1, -d / 2 + 0.6], f: (g, E) => { appareils.nas(g, E); } },
    z1: { p: (w, d) => [w / 2 - 0.7, d / 2 - 0.9], f: (g, E) => { socle(g, '#4b2a86'); g.box(0.46, 0.38, 0.2, '#ffcb55', 0, 0.7); N(g, 0.15, 0.04, '#9fb0cc', 0, 1.1, 0); g.box(0.08, 0.14, 0.04, '#1a1140', 0, 0.82, 0.1); } },
    h1b: { p: (w, d) => [1.35, -d / 2 + 0.2], f: (g, E) => { cadran(g, E, 0, 2.15, 0, 0.55, o.minuit()); } },
    h2b: { p: (w, d) => [-0.2, d / 2 - 0.95], f: (g, E) => { socle(g, '#ff6a2b'); g.cyl(0.32, 0.36, 0.14, '#8a5a3c', 0, 0.7, 0, 18).sph(0.36, '#d8ecfa', 0, 1.14, 0); E.sph(0.05, '#ffd75e', 0, 1.56, 0); g.cyl(0.02, 0.1, 0.36, '#d99a86', 0, 1.46, 0, 8); } },
    clim: { p: (w, d) => [-w / 2 + 0.55, -d / 2 + 2.1], r: PI / 2, f: (g, E) => { g.box(1.1, 1.5, 0.6, '#eef3fc').box(0.9, 0.5, 0.05, '#9fb0cc', 0, 0.15, 0.3); for (let i = 0; i < 4; i++) g.box(0.84, 0.03, 0.06, '#5d6a88', 0, 0.22 + i * 0.11, 0.32); g.add(new CylinderGeometry(0.3, 0.3, 0.06, 22), '#26365e', 0, 1.05, 0.3, PI / 2); E.box(0.3, 0.1, 0.03, '#8fe3ea', 0, 1.36, 0.32); } },
    ondu: { p: (w, d) => [w / 2 - 0.65, -d / 2 + 2.5], r: -PI / 2, f: (g, E) => { g.box(0.8, 1.15, 0.65, '#26365e').box(0.84, 0.1, 0.69, '#ffcb55', 0, 1.15); E.box(0.14, 0.3, 0.03, '#ffcb55', 0.04, 0.78, 0.34, 0, 0, -0.35).box(0.14, 0.3, 0.03, '#ffcb55', -0.04, 0.52, 0.34, 0, 0, -0.35); for (let i = 0; i < 4; i++) E.box(0.1, 0.06, 0.03, '#7dffc4', -0.2 + i * 0.13, 0.28, 0.34); } },
    fibre: { p: (w, d) => [-w / 2 + 0.2, 1.2], r: PI / 2, f: (g, E) => { g.box(0.9, 0.6, 0.12, '#fff', 0, 1).box(0.96, 0.08, 0.14, '#ff6a2b', 0, 1.6); for (let i = 0; i < 2; i++) { g.box(0.07, 1, 0.07, ['#ff6a2b', '#2a62c4'][i], -0.2 + i * 0.4, 0, 0); E.box(0.24, 0.12, 0.03, ['#ffab45', '#37a0ff'][i], -0.2 + i * 0.4, 1.25, 0.07); } } },
  };
  return { ville, K, pieces, appareils, salle, objets };
}
