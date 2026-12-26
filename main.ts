// Prism Vale, a best-open-world-game entry (Node 22, standard library only): the game is
// this directory's game/ folder, plain static files a desktop browser loads offline (one
// self-contained game/index.html with Three.js embedded, no network request), and the
// program hands it in. It copies game/ and screenshots/ from beside this file to /output
// and writes /output/dossier.json, the summary the judge reads, with the vendored make.fun
// library. Prism Vale is a tiny pastel open world: a bell-keeper crosses three connected
// regions — Mint Meadows village, Coral Dunes arches, Lavender Highlands terraces — on
// foot or by sail-cart, following a cream stone route and golden light pillars. The quest
// chain runs talk to Elder Wren, gather sun shards, ring three landmark bells in order,
// then light the summit shrine festival. Off the route, Starfall Hollow hides a firefly
// pond among glowing mushrooms; Pip the cartographer inks 12 moon petals onto the map;
// holding Space while falling glides on the keeper's scarf, and five wind rings on columns
// of rising air form a glide trial across the vale; the rainbow Prism Arch gates the lagoon
// road, a golden beacon pillar marks the current quest target with its distance, flower
// drifts colour the village green and a haloed sun disc cools into the moon after dusk;
// birds and rabbits share the valley. The Festival Lantern Tree shades the village green
// with forty paper lanterns and bunting, nine festival lanterns wait along the road to
// be lit, and the shrine festival releases forty sky lanterns over the summit. Houses,
// trees, bell-tower posts, arch pillars, echo stones and neighbours are solid bodies:
// keeper and sail-cart slide around them and never clip through. Generative pentatonic
// music-box plucks wander under the crossing. A round minimap plus full map, compass, day/night cycle, rain and petal
// weather, 18 sun shards, 12 moon petals, photo mode, localStorage autosave and
// synthesized WebAudio wind, chimes and bell tolls round it out. Keyboard and mouse on
// desktop, joystick and buttons on touch screens.
// Screenshots of real play (title, wind rings and the Prism Arch over the lagoon, sail-cart
// in the dunes, full map with petal dots) are in screenshots/. Rebuild the page with `node build.mjs`.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Prism Vale preflight: fail early with a plain message if the playable page is missing,
// instead of copying an empty tree and letting the dossier step report a vaguer refusal.
function requirePlayablePage(rootDir: string): void {
  const pagePath = join(rootDir, 'game', 'index.html');
  if (!existsSync(pagePath)) {
    throw new Error(`Prism Vale cannot start: ${pagePath} is missing, so there is no valley to cross.`);
  }
}
requirePlayablePage(here);

// The crossing only works if the world systems are really in the page, so check the quest
// table, the three bell towers, the sail-cart and the save key are present before handing
// anything in — a truncated edit should fail here with a plain message, not in front of the judge.
const pageText = readFileSync(join(here, 'game', 'index.html'), 'utf8');
for (const marker of ['Prism Vale', 'QUESTS', 'BELLS', 'sail-cart', 'prism-vale-save-v1', 'Mint Meadows', 'Coral Dunes', 'Lavender Highlands', 'Starfall Hollow', 'moonPetals', 'Pip the cartographer', 'Scarf glide', 'fireflies', 'Wind rings', 'Prism Arch', 'Festival Lantern Tree', 'festivalLanterns', 'releaseSkyLanterns', 'resolveCollisions']) {
  if (!pageText.includes(marker)) {
    throw new Error(`Prism Vale cannot start: game/index.html is missing "${marker}", the valley is incomplete.`);
  }
}

// The whole game — cases, portraits, synth audio — lives in the single page, so log its size
// at hand-in time: if a future edit pushes it near the 1 MiB page cap, the number is right there
// in the output instead of surfacing as a bare dossier refusal.
const pageBytes = statSync(join(here, 'game', 'index.html')).size;
console.error(`Prism Vale page: ${(pageBytes / 1024).toFixed(0)} KiB (cap ${(INDEX_HTML_MAX_BYTES / 1024).toFixed(0)} KiB).`);
if (pageBytes > INDEX_HTML_MAX_BYTES) {
  throw new Error(`Prism Vale cannot start: game/index.html is ${pageBytes} bytes, over the ${INDEX_HTML_MAX_BYTES}-byte page cap.`);
}

// The judge ranks from screenshots and wants to see the title, the wind rings and Prism Arch,
// the sail-cart crossing the coral dunes, and the full map — warn loudly (but do not
// block) when fewer than four shots are present, since the map is the open-world proof.
const shotNames = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((name) => name.endsWith('.png'))
  : [];
// A shot over the 256 KiB dossier cap is refused outright, so name it here first.
for (const name of shotNames) {
  const bytes = statSync(join(here, 'screenshots', name)).size;
  if (bytes > 262144) {
    throw new Error(`Prism Vale cannot start: screenshots/${name} is ${bytes} bytes, over the 262144-byte screenshot cap.`);
  }
}
if (shotNames.length < 4) {
  console.error(`Prism Vale warning: screenshots/ holds ${shotNames.length} PNG(s); title, hollow, sail-cart and map shots are expected.`);
} else {
  console.error(`Prism Vale ready: game page found, ${shotNames.length} screenshot(s) will be handed in.`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the bytes; the others refuse an entry the
// scorer would refuse (more than 4 screenshots or one over 256 KiB; more than 993 files in game/ or 48 MiB of game
// files, in all, or a path under game/ over 1000 bytes: game/ counts beside /output's own 1000-entry cap, its
// screenshots/ and dossier.json).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(
    join(out, 'dossier.json'),
    buildDossier(out, caps),
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; print every one, each path with the cap it is over, and exit 1. The
  // grader keeps a run's output from you, so a local run (above) is where you read this before you submit.
  console.error(refusalReport(out, 'game', caps, err));
  process.exitCode = 1;
}

// ---- dossier refusals: this block is the same in every make.fun game and app kit's main.ts ----

/**
 * Every refusal buildDossier would make of `dir` under `caps`, one line each, where buildDossier itself stops at the
 * first: a cap (`dossier cap:`) with the path over it and what was measured, a count or bytes, or another rule a file
 * breaks (`dossier:`). `root` is the directory the kit hands in, game or app. It reads only directory listings and
 * each screenshot's first 8 bytes.
 */
function dossierRefusals(dir: string, root: 'game' | 'app', caps: DossierCaps): string[] {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const cap = (k: 'max_files' | 'max_bytes' | 'path_max_bytes'): number | undefined => (caps as unknown as Record<string, number | undefined>)[`${root}_${k}`];
  const isDirectory = (path: string): boolean => {
    try {
      return lstatSync(path).isDirectory();
    } catch {
      return false;
    }
  };
  const listing = (path: string, shown: string) => {
    try {
      return readdirSync(path, { withFileTypes: true });
    } catch {
      found.push(`dossier: ${shown} cannot be read`);
      return [];
    }
  };

  // The tree, walked as buildDossier walks it: every file, directory and link is an entry, and the files' sizes are summed.
  const treeDir = join(dir, root);
  const maxEntries = cap('max_files') ?? Infinity;
  const maxTreeBytes = cap('max_bytes') ?? Infinity;
  const maxPathBytes = cap('path_max_bytes') ?? GAME_PATH_MAX_BYTES;
  if (!isDirectory(treeDir)) found.push(`dossier: ${root}/ is missing or not a directory (it is a directory of static files, its index.html at its root)`);
  else {
    const files: { path: string; bytes: number }[] = [];
    const directories: string[] = [];
    const longPaths: string[] = [];
    // The entries in each directory at the tree's root, at any depth: where a count over the cap comes from.
    const under = new Map<string, number>();
    let entries = 0;
    const stack = [''];
    while (stack.length > 0) {
      const rel = stack.pop()!;
      for (const e of listing(rel === '' ? treeDir : join(treeDir, rel), rel === '' ? `${root}/` : `${root}/${rel}/`)) {
        const path = rel === '' ? e.name : `${rel}/${e.name}`;
        const pathBytes = Buffer.byteLength(path);
        if (pathBytes > maxPathBytes) longPaths.push(`dossier cap: ${root}/${path} is a path of ${n(pathBytes)} bytes (max ${n(maxPathBytes)})`);
        entries++;
        const top = path.split('/')[0]!;
        const st = lstatSync(join(treeDir, path));
        if (st.isDirectory()) {
          directories.push(path);
          stack.push(path);
        } else if (st.isFile()) files.push({ path, bytes: st.size });
        else found.push(`dossier: ${root}/${path} is a symbolic link or special file (${root}/ holds plain files and directories only)`);
        if (rel !== '') under.set(top, (under.get(top) ?? 0) + 1);
      }
    }
    found.push(...longPaths.slice(0, 5));
    if (longPaths.length > 5) found.push(`dossier cap: ... and ${n(longPaths.length - 5)} more paths under ${root}/ over ${n(maxPathBytes)} bytes`);
    if (entries > maxEntries) {
      const most = [...under].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([top, count]) => `${root}/${top}/ (${n(count)})`);
      found.push(`dossier cap: ${root}/ has ${n(entries)} files and directories (max ${n(maxEntries)})${most.length > 0 ? `; the most in ${most.join(', ')}` : ''}`);
    }
    const total = files.reduce((sum, f) => sum + f.bytes, 0);
    if (total > maxTreeBytes) {
      const largest = [...files].sort((a, b) => b.bytes - a.bytes).slice(0, 3).map((f) => `${root}/${f.path} (${n(f.bytes)} bytes)`);
      found.push(`dossier cap: ${root}/'s files come to ${n(total)} bytes (max ${n(maxTreeBytes)}); the largest: ${largest.join(', ')}`);
    }
    const index = files.find((f) => f.path === 'index.html');
    if (directories.includes('index.html')) found.push(`dossier: ${root}/index.html is a directory, not the page`);
    else if (index === undefined) found.push(`dossier: ${root}/index.html is missing (the page a browser opens, at ${root}/'s root)`);
    else if (index.bytes > INDEX_HTML_MAX_BYTES) found.push(`dossier cap: ${root}/index.html is ${n(index.bytes)} bytes (max ${n(INDEX_HTML_MAX_BYTES)})`);
  }

  // screenshots/: its plain files whose names do not start with '.', in name order, as buildDossier reads them.
  const shotsDir = join(dir, 'screenshots');
  const maxShots = Math.min(caps.screenshots?.max ?? DOSSIER_MAX_IMAGES, DOSSIER_MAX_IMAGES);
  const maxShotBytes = Math.min(caps.screenshots?.max_bytes ?? DOSSIER_MAX_BYTES, DOSSIER_MAX_BYTES);
  if (!isDirectory(shotsDir)) found.push('dossier: screenshots/ is missing or not a directory (it holds your PNG or JPEG screenshots, the first by name the cover)');
  else {
    const shots = listing(shotsDir, 'screenshots/')
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image (the first by name is the cover)');
    if (shots.length > maxShots) found.push(`dossier cap: screenshots/ has ${n(shots.length)} files (max ${n(maxShots)}): ${shots.join(', ')}`);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const path = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) found.push(`dossier: screenshots/${name}: a name is letters, digits and . _ -, 1 to 128 characters, not starting with . or -`);
      const bytes = lstatSync(path).size;
      if (bytes > maxShotBytes) found.push(`dossier cap: screenshots/${name} is ${n(bytes)} bytes (max ${n(maxShotBytes)})`);
      const head = Buffer.alloc(8);
      const fd = openSync(path, 'r');
      try {
        readSync(fd, head, 0, 8, 0);
      } finally {
        closeSync(fd);
      }
      if (!head.equals(png) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
        found.push(`dossier: screenshots/${name} is neither a PNG nor a JPEG (screenshots/ holds only the images: keep a file such as shots.json beside it)`);
      }
    }
  }
  return found;
}

/** What main.ts prints on stderr when buildDossier refuses: every refusal dossierRefusals finds, then buildDossier's own words. */
function refusalReport(dir: string, root: 'game' | 'app', caps: DossierCaps, err: Error): string {
  let found: string[] = [];
  try {
    found = dossierRefusals(dir, root, caps);
  } catch {
    // A file that went away mid-walk: buildDossier's own words below still name what it refused.
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length === 1 ? '1 reason' : `${found.length} reasons`}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
