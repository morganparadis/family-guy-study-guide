// Gives every local script, stylesheet, and icon in index.html a ?v= tag made from its contents,
// so browsers never mix files from two versions of the site.
// Run before publishing: node scripts/stamp.mjs   (add --check to only verify)
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const page = readFileSync(new URL('index.html', root), 'utf8');
const tag = file => createHash('sha256')
  .update(/\.(js|css)$/.test(file) ? readFileSync(new URL(file, root), 'utf8').replace(/\r\n/g, '\n') : readFileSync(new URL(file, root))).digest('hex').slice(0, 10);
let count = 0;
const next = page.replace(/(src|href)="([\w./-]+\.(?:js|css|webp|png))(?:\?v=\w+)?"/g, (_, attr, file) => {
  count++;
  return `${attr}="${file}?v=${tag(file)}"`;
});
if (process.argv.includes('--check')) {
  if (next !== page) { console.error('index.html has old version tags. Run: node scripts/stamp.mjs'); process.exit(1); }
  console.log(`${count} version tags, all current`);
} else {
  writeFileSync(new URL('index.html', root), next);
  console.log(`${count} files tagged`);
}
