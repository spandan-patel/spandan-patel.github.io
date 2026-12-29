// Local preview. Pages are rendered on every request, so data edits show on refresh.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { ROOT } from './app/core/files.js';
import { routes } from './app/routes.js';

const PORT = process.env.PORT || 3000;
const ASSETS = path.join(ROOT, 'assets') + path.sep;
const TYPES = {
  '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.gif': 'image/gif', '.mp4': 'video/mp4', '.pdf': 'application/pdf',
};

http.createServer((req, res) => {
  const send = (status, type, body) => { res.writeHead(status, { 'Content-Type': type }); res.end(body); };
  try {
    const name = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1) || 'index.html';
    const action = routes().get(name);
    if (action) return send(200, 'text/html; charset=utf-8', String(action()));

    const file = path.join(ROOT, name);
    const stat = file.startsWith(ASSETS) && fs.statSync(file, { throwIfNoEntry: false });
    if (!stat || !stat.isFile()) return send(404, 'text/plain', 'Not found');

    // Browsers ask for parts of a file ("Range") to play video
    const [, from, to] = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range) || [];
    const start = Number(from || 0);
    const end = Math.min(to ? Number(to) : Infinity, stat.size - 1);
    if (from && start > end) return send(416, 'text/plain', 'Range not satisfiable');
    res.writeHead(from ? 206 : 200, {
      'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Content-Length': end - start + 1,
      'Accept-Ranges': 'bytes',
      ...(from && { 'Content-Range': `bytes ${start}-${end}/${stat.size}` }),
    });
    fs.createReadStream(file, { start, end }).on('error', () => res.destroy()).pipe(res);
  } catch (error) {
    console.error(error);
    send(500, 'text/plain; charset=utf-8', error.message);
  }
}).listen(PORT, 'localhost', () => console.log(`Preview: http://localhost:${PORT}`));
