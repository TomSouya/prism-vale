// Prism Vale build: game-src.html is the authored source with a /*__THREE__*/
// placeholder; the embedded Three.js build already lives in game/index.html's
// first <script> block. Splice the two into the single offline page the
// dossier hands in. Run: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pagePath = join(here, 'game', 'index.html');
const srcPath = join(here, 'game-src.html');

const page = readFileSync(pagePath, 'utf8');
const src = readFileSync(srcPath, 'utf8');

const firstOpen = page.indexOf('<script>');
const secondOpen = page.indexOf('<script>', firstOpen + 1);
const firstClose = page.lastIndexOf('</script>', secondOpen);
if (firstOpen < 0 || secondOpen < 0 || firstClose < 0) {
  throw new Error('build: game/index.html does not hold an embedded Three.js block to reuse');
}
const three = page.slice(firstOpen + '<script>'.length, firstClose);
if (three.length < 100_000 || !three.includes('Three.js Authors')) {
  throw new Error(`build: embedded block looks wrong (${three.length} bytes)`);
}
if (!src.includes('/*__THREE__*/')) {
  throw new Error('build: game-src.html is missing the /*__THREE__*/ placeholder');
}

const out = src.replace('/*__THREE__*/', three);
for (const marker of ['Starfall Hollow', 'moonPetals', 'Pip the cartographer', 'Scarf glide', 'Wind rings', 'Prism Arch', 'Festival Lantern Tree', 'festivalLanterns', 'sky lanterns', 'resolveCollisions']) {
  if (!out.includes(marker)) throw new Error(`build: output is missing "${marker}"`);
}
writeFileSync(pagePath, out);
console.log(`build: game/index.html ${out.length} bytes (Three.js ${three.length} bytes embedded)`);
