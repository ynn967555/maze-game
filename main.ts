// Neon Cartographer — make.fun entry point (Node 22, standard library only).
// Copies game/ and screenshots/ to the output directory and writes
// dossier.json with the vendored make.fun library, deterministically.
import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  const entries = readdirSync(from, { withFileTypes: true })
    .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const src = join(from, entry.name);
    const dst = join(to, entry.name);
    if (entry.isDirectory()) copyTree(src, dst);
    else if (entry.isFile()) copyFileSync(src, dst);
    else throw new Error('unsupported entry in deliverable: ' + src);
  }
}

mkdirSync(output, { recursive: true });
copyTree(join(root, 'game'), join(output, 'game'));
copyTree(join(root, 'screenshots'), join(output, 'screenshots'));
writeFileSync(
  join(output, 'dossier.json'),
  buildDossier(output, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);
console.log('Neon Cartographer: wrote game/, screenshots/ and dossier.json to ' + output);
