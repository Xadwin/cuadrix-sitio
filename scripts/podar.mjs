// Copia a <out> solo los archivos que el sitio usa: sigue src/href, url() de CSS, imports de JS y
// cadenas que nombran archivos existentes; agrega las carpetas que se cargan por nombre (momento, efecto).
import fs from 'node:fs';
import path from 'node:path';

const [SRC = "dist", OUT = "publicar"] = process.argv.slice(2);
fs.rmSync(OUT, { recursive: true, force: true });
const extra = ['assets/moments/word-highlight', 'assets/moments/iris-opens', 'assets/effects/grain-gradient', 'capturas'];
const seen = new Set();
const queue = fs.readdirSync(SRC).filter(f => f.endsWith('.html') && !f.startsWith('index-')).concat(['share.jpg', 'share-calendario.jpg', 'favicon.svg', 'robots.txt', 'sitemap.xml']);
for (const d of extra) for (const f of fs.readdirSync(path.join(SRC, d))) {
  const rel = d + '/' + f;
  if (fs.statSync(path.join(SRC, rel)).isFile() && !/demo|readme/i.test(f)) queue.push(rel);
}
const add = (from, ref) => {
  if (!ref || /^(https?:|data:|mailto:|tel:|#|blob:|\/\/)/.test(ref)) return;
  ref = ref.split(/[?#]/)[0];
  if (!ref) return;
  const rel = path.posix.normalize(path.posix.join(path.posix.dirname(from), ref));
  if (rel.startsWith('..')) return;
  const abs = path.join(SRC, rel);
  if (fs.existsSync(abs) && fs.statSync(abs).isFile()) queue.push(rel);
};
while (queue.length) {
  const f = queue.shift();
  if (seen.has(f)) continue;
  seen.add(f);
  const ext = path.extname(f);
  if (!['.html', '.css', '.js', '.mjs', '.json'].includes(ext)) continue;
  const s = fs.readFileSync(path.join(SRC, f), 'utf8');
  if (ext === '.html') for (const m of s.matchAll(/(?:src|href|data-src|poster)=["']([^"']+)["']/g)) add(f, m[1]);
  if (ext === '.css' || ext === '.html') for (const m of s.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) add(f, m[1]);
  if (ext === '.css') for (const m of s.matchAll(/@import\s+["']([^"']+)["']/g)) add(f, m[1]);
  // any quoted string that resolves to a file beside it (imports, fetches, worker urls)
  for (const m of s.matchAll(/["'`]((?:\.{1,2}\/|[\w-]+\/)[\w./-]+\.(?:js|mjs|css|json|svg|png|jpg|webp|woff2|glsl|wgsl))["'`]/g)) add(f, m[1]);
}
let bytes = 0;
for (const f of seen) {
  const to = path.join(OUT, f);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(path.join(SRC, f), to);
  bytes += fs.statSync(to).size;
}
console.log(seen.size, 'archivos,', Math.round(bytes / 1024), 'KB');
