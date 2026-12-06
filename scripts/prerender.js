// Fase 9 (ADR-009): escribe un HTML completo por ruta en dist/.
// Sin JavaScript se lee todo; con JavaScript, React "hidrata" ese HTML.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { BIKES } from '../src/data/bikes.js';

const { render } = await import('../dist-ssr/entry-server.js');
const template = readFileSync('dist/index.html', 'utf8');

const routes = [
  ['/', 'index.html'],
  ['/proceso', 'proceso.html'],
  ['/bicis', 'bicis.html'],
  ...BIKES.map((b) => [`/bicis/${b.slug}`, `bicis/${b.slug}.html`]),
  ['/geometria', 'geometria.html'],
  ['/taller', 'taller.html'],
  ['/contacto', 'contacto.html'],
  ['/contacto/gracias', 'contacto/gracias.html'],
  ['/lab', 'lab.html'],
  ['/lab/thrash', 'lab/thrash.html'],
  ['/no-existe', '404.html'],
];

for (const [url, file] of routes) {
  const html = template.replace('<div id="root"></div>', `<div id="root">${render(url)}</div>`);
  const out = join('dist', file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log('prerender', url, '→', out);
}
rmSync('dist-ssr', { recursive: true, force: true });
