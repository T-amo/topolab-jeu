/* Fabrique jeu/g3.js (la 3D) et jeu/simu.js (le cœur du simulateur Trame) à partir de src/ (npm run build) */
import { build } from 'esbuild';
const fait = async (entree, sortie, o = {}) => { const r = await build({ entryPoints: [entree], outfile: sortie, bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'eof', metafile: true, ...o }); console.log(sortie, Object.values(r.metafile.outputs)[0].bytes, 'octets'); };
await fait('src/g3.js', process.argv[2] || 'jeu/g3.js');
if (!process.argv[2]) await fait('src/simu/jeu.ts', 'jeu/simu.js', { globalName: 'Simu' });
