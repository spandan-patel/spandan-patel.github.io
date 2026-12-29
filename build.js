// Renders every route to a plain .html file in dist/.
// GitHub runs this on every push (.github/workflows/deploy.yml).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './app/core/files.js';
import { routes } from './app/routes.js';

const DIST = path.join(ROOT, 'dist');

// Render everything first, so an error stops the build before anything is written.
const pages = [...routes()].map(([file, action]) => [file, String(action())]);

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST);
for (const [file, page] of pages) {
  fs.writeFileSync(path.join(DIST, file), page);
  console.log(`built dist/${file}`);
}
