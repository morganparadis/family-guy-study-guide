// Gives every local script, stylesheet, and icon in index.html a ?v= tag made from its contents,
// so browsers never mix files from two versions of the site.
// Run before publishing: node scripts/stamp.mjs   (add --check to only verify)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import './pieces.mjs'; // first the small files made from data/, so their tags are right (with --check it only verifies them)

const root = new URL('../', import.meta.url);
const page = readFileSync(new URL('index.html', root), 'utf8');
const tag = file => createHash('sha256')
  .update(/\.(js|css)$/.test(file) ? readFileSync(new URL(file, root), 'utf8').replace(/\r\n/g, '\n') : readFileSync(new URL(file, root))).digest('hex').slice(0, 10);
let count = 0;
const next = page.replace(/(src|href)="([\w./-]+\.(?:js|css|webp|png))(?:\?v=\w+)?"/g, (_, attr, file) => {
  count++;
  return `${attr}="${file}?v=${tag(file)}"`;
});
// The game's modules import each other by plain names, so an import map gives all of them one shared version.
const gamePage = new URL('game/index.html', root), gameText = readFileSync(gamePage, 'utf8');
const files = readdirSync(new URL('game/', root)).filter(f => /\.(js|css)$/.test(f) && f[0] !== '_').sort();
const version = createHash('sha256').update(files.map(f => tag('game/' + f)).join()).digest('hex').slice(0, 10);
const gameNext = gameText
  .replace(/(<script type="importmap">)([\s\S]*?)(<\/script>)/, (_, a, json, z) => {
    const kept = Object.entries(JSON.parse(json).imports).filter(([k]) => !k.startsWith('./'));
    return a + JSON.stringify({ imports: Object.fromEntries([...kept, ...files.filter(f => f.endsWith('.js')).map(f => ['./' + f, `./${f}?v=${version}`])]) }) + z;
  })
  .replace(/<!--preload-->[\s\S]*?<!--\/preload-->/, () => '<!--preload-->' + [...Object.values(JSON.parse(gameText.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]).imports).filter(u => /^https.*\.js$/.test(u)), 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/utils/BufferGeometryUtils.js', ...files.filter(f => f.endsWith('.js') && !/^(holiday-|friends-race|hotseat-run)/.test(f)).map(f => `./${f}?v=${version}`)].map(u => `<link rel="modulepreload" href="${u}">`).join('') + '<!--/preload-->') // so the files arrive together, not one after another. The holiday-*.js files are only fetched on a holiday, and friends-race*.js in a drive with friends
  .replace(/src="(\.\.\/[\w./-]+\.js)(?:\?v=\w+)?"/g, (_, f) => `src="${f}?v=${tag(f.slice(3))}"`)
  .replace(/src="main\.js(?:\?v=\w+)?"/, `src="main.js?v=${version}"`);
if (process.argv.includes('--check')) {
  if (next !== page || gameNext !== gameText) { console.error('Old version tags. Run: node scripts/stamp.mjs'); process.exit(1); }
  console.log(`${count} version tags, all current`);
} else {
  writeFileSync(new URL('index.html', root), next);
  writeFileSync(gamePage, gameNext);
  console.log(`${count} files tagged`);
}
