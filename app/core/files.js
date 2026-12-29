import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export const readText = (file) => fs.readFileSync(path.join(ROOT, 'data', file), 'utf8').replace(/\r\n/g, '\n');
export const readJson = (file) => JSON.parse(readText(file));
export const listData = (dir) => fs.readdirSync(path.join(ROOT, 'data', dir));
