/* Fabrique jeu/g3.js (la 3D) et jeu/simu.js (le cœur du simulateur Trame) à partir de src/ (npm run build) */
import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
const fait = async (entree, sortie, o = {}) => { const r = await build({ entryPoints: [entree], outfile: sortie, bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'eof', metafile: true, ...o }); console.log(sortie, Object.values(r.metafile.outputs)[0].bytes, 'octets'); };
await fait('src/g3.js', process.argv[2] || 'jeu/g3.js');
if (!process.argv[2]) { await fait('src/simu/jeu.ts', 'jeu/simu.js', { globalName: 'Simu' }); await fait('src/cours.js', 'jeu/cours.js', { format: undefined, bundle: false, charset: 'utf8' }); await labo(); }
/* le simulateur complet de Trame, en une seule page, ouvert par le jeu (jeu/labo.js) */
async function labo() {
  const r = await build({ entryPoints: ['src/simu/main.tsx'], outdir: 'x', bundle: true, write: false, minify: true, format: 'esm', target: 'es2020', jsx: 'automatic', loader: { '.svg': 'text' }, define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none' });
  const de = x => r.outputFiles.find(f => f.path.endsWith(x)).text, html = (await readFile('src/simu/template.html', 'utf8')).replace('<!--CSS-->', () => `<style>${de('.css')}</style>`).replace('<!--JS-->', () => `<script type="module">${de('.js').replace(/<\/script/gi, '<\\/script')}</script>`);
  await writeFile('jeu/simulateur.html', html); console.log('jeu/simulateur.html', Buffer.byteLength(html), 'octets');
}
