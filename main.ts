// Neon Drift Kart Club — make.fun entry point (Node 22+, standard library only).
//
// The game itself is the static single-file page in game/index.html: a dusk
// kart racer for six karts (you + five AI rivals) over three laps, with
// drift-boosting, nitro pickups, oil slicks, live standings, lap timing, a
// minimap and fully synthesised WebAudio sound. No build step, no network.
//
// This program hands the entry in: it copies game/ and screenshots/ from
// beside this file into the output directory (/output in the grader, or
// MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the
// vendored make.fun library.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

// Resolve the entry root from this module's own URL first — never from the
// process working directory, which the grader may set anywhere (including /
// with a read-only copy of the repo). Fallbacks cover layouts where the
// module URL is unavailable or the tree was mounted elsewhere.
function entryRoot(): string {
  const candidates: string[] = [];
  try {
    candidates.push(fileURLToPath(new URL('.', import.meta.url)));
  } catch {
    // fall through to the candidates below
  }
  candidates.push(process.cwd(), '/bot', '/workspace', '.');
  for (const dir of candidates) {
    try {
      const root = resolve(dir);
      if (existsSync(join(root, 'game', 'index.html'))) return root;
    } catch {
      // keep looking
    }
  }
  // Nothing matched: use the module directory so the error names a real path.
  return candidates[0] ?? process.cwd();
}

const root = entryRoot();
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: at most 4 screenshots of 256 KiB each, a bounded game/
// tree, and a text budget for the dossier the judge reads.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Neon Drift Kart Club: dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Neon Drift Kart Club: dossier refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
