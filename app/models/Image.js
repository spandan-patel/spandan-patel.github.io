// Reads the pixel size of a PNG or GIF in assets/img, so pages can reserve
// space for it and not jump around while it loads.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../core/files.js';

export const Image = {
  find(name) {
    const header = Buffer.alloc(24);
    const fd = fs.openSync(path.join(ROOT, 'assets/img', name));
    fs.readSync(fd, header, 0, 24, 0);
    fs.closeSync(fd);

    const src = `assets/img/${name}`;
    if (header.toString('latin1', 0, 3) === 'GIF') {
      return { src, width: header.readUInt16LE(6), height: header.readUInt16LE(8) };
    }
    if (header.toString('latin1', 1, 4) === 'PNG') {
      return { src, width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
    }
    return { src };
  },
};
