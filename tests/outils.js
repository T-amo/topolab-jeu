/* Outils communs aux essais de TopoLab : petit serveur local + Chrome piloté.
   Le jeu testé n'est jamais modifié sur le disque : les essais de logique
   demandent seulement à la page d'exposer quelques fonctions de plus. */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = (() => { try { return require('playwright'); } catch { return require('/opt/npm-tools/node_modules/playwright'); } })();
const JEU = process.env.JEU || path.join(__dirname, '..', 'jeu');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mp3': 'audio/mpeg' };

function serveur(dossier = JEU, transforme) {
  return new Promise(ok => {
    const s = http.createServer((q, r) => {
      const f = path.join(dossier, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
      if (!f.startsWith(dossier) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
      let b = fs.readFileSync(f);
      if (transforme) b = transforme(path.basename(f), b) || b;
      r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
      r.end(b);
    }).listen(0, '127.0.0.1', () => ok({ url: 'http://127.0.0.1:' + s.address().port + '/', close: () => s.close() }));
  });
}
/* expose les fonctions internes utiles aux essais, sans toucher au fichier */
const expose = (nom, b) => nom !== 'index.html' ? b : Buffer.from(b.toString('utf8').replace(/const ESSAI=[^,]+,/, 'const ESSAI=' + !!process.env.ESSAI + ',').replace(/window\.__t=\{[^}]*\}|\/\*ACCROCHE-ESSAIS\*\//, 'window.__t={J,G:()=>g3,SITES,MS,check,ping,ticket,D,S:()=>S,KIND,ecarts,prochaine,pose1,sain,lease,route,ITEM,neufDe,PIR,ALL,LV,TEAM,CLUE,A,quests,def,link,tap,save,fill,nextM,attaque,apply,indice,setS:v=>{S=v;render()},guide:()=>guide,niv:()=>niv,mode:()=>mode,marks:()=>marks,busy:()=>busy,monte:()=>monte,render};'));

async function navigateur() {
  return chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
}
/* page prête à jouer ; sans3d : le jeu bascule sur son plan 2D de secours */
async function page(nav, srv, o = {}) {
  const ctx = await nav.newContext({ viewport: o.taille || { width: 1280, height: 800 }, hasTouch: !!o.tactile, isMobile: !!o.mobile, deviceScaleFactor: o.dpr || 1, reducedMotion: o.calme ? 'reduce' : 'no-preference', colorScheme: o.nuit ? 'dark' : 'light', locale: 'fr-FR', storageState: o.etat });
  const p = await ctx.newPage();
  p.erreurs = [];
  p.on('pageerror', e => p.erreurs.push('exception : ' + e.message));
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') p.erreurs.push(m.type() + ' : ' + m.text()); });
  await p.route('**/*', r => {
    const u = r.request().url();
    if (o.sans3d && u.endsWith('/g3.js')) return r.abort();
    if (!u.startsWith(srv.url) && !u.startsWith('blob:') && !u.startsWith('data:')) return r.abort();
    return r.continue();
  });
  if (o.partie) await p.addInitScript(s => { if (window.parent === window && !sessionStorage.getItem('pose')) { localStorage.setItem('topolab-entreprise-1', s); sessionStorage.setItem('pose', '1'); } }, JSON.stringify(o.partie));
  if (o.avancer === false) await p.addInitScript(() => { if (window.parent === window) localStorage.setItem('topolab-avancer', '0'); });
  await p.goto(srv.url + (o.hash || ''));
  await p.waitForSelector('#top, #mission', { timeout: 30000 });
  p.ctx = ctx;
  return p;
}
const dort = t => new Promise(r => setTimeout(r, t));
module.exports = { serveur, expose, navigateur, page, dort, JEU };
