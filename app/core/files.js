import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export const readText = (file) => fs.readFileSync(path.join(ROOT, 'data', file), 'utf8').replace(/\r\n/g, '\n');
export const readJson = (file) => JSON.parse(readText(file));
export const listData = (dir) => fs.readdirSync(path.join(ROOT, 'data', dir));

// Adds a version made from the file's content, e.g. "assets/js/main.js?v=1a2b3c4d".
// When the file changes, so does its address, and browsers can't use an old cached copy.
export function versioned(file) {
  const hash = createHash('sha256').update(fs.readFileSync(path.join(ROOT, file))).digest('hex');
  return `${file}?v=${hash.slice(0, 8)}`;
}
