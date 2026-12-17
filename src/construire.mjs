/* Fabrique jeu/g3.js à partir de src/ (npm run build) */
import { build } from 'esbuild';
const r = await build({ entryPoints: ['src/g3.js'], outfile: process.argv[2] || 'jeu/g3.js', bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'eof', metafile: true });
console.log('g3.js', Object.values(r.metafile.outputs)[0].bytes, 'octets');
