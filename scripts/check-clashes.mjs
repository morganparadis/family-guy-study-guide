// Checks that a season number written beside an episode's title in data/*.js is the season in the episode list.
import fs from 'node:fs'; import vm from 'node:vm';
const dir = new URL('../data/', import.meta.url), read = f => fs.readFileSync(new URL(f, dir), 'utf8');
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
const titles = new Map(vm.runInNewContext(read('episodes.js') + ';EPISODES').map(x => [plain(x[2]), x[0]]));
const Q = '"([^"|]+?)[,.?!]?"', AFTER = new RegExp(Q + ',? ?(?:\\(|in |from |of )?(?:the )?season (\\d+)', 'g'), BEFORE = new RegExp("season (\\d+)(?:'s)? (?:episode )?" + Q, 'gi');
let bad = 0, seen = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js'))) read(f).split(/\r?\n/).forEach((line, i) => {
  for (const [re, t, s] of [[AFTER, 1, 2], [BEFORE, 2, 1]]) for (const m of line.matchAll(re)) {
    const season = titles.get(plain(m[t])); if (!season) continue;
    seen++; if (season !== +m[s]) { bad++; console.log('FAIL', `${f}:${i + 1}`, m[0], 'is in season', season); }
  }
});
if (seen < 1000) { bad++; console.log('FAIL only', seen, 'mentions found, so the patterns no longer fit the text'); }
console.log(bad ? bad + ' problems' : `Seasons agree with the episode list: ${seen} mentions checked`); process.exit(bad ? 1 : 0);
