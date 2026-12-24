// Tiny local server: node scripts/serve.mjs  then open http://localhost:4173
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
http.createServer((q, r) => {
  let f = path.join(root, path.normalize(decodeURIComponent(q.url.split('?')[0])).replace(/[\\/]$/, '') || 'index.html'); if (f !== root && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); const file = f === root ? path.join(root, 'index.html') : f;
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !types[path.extname(file)]) { r.writeHead(404); return r.end('Not found'); }
  r.writeHead(200, { 'content-type': types[path.extname(file)] + (types[path.extname(file)].startsWith('text') ? '; charset=utf-8' : ''), 'cache-control': 'no-store' }); fs.createReadStream(file).pipe(r);
}).listen(4173, '127.0.0.1', () => console.log('http://localhost:4173'));
