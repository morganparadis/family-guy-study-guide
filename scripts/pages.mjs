// Writes a plain page for every episode, so search engines and links can reach each one: episodes/<slug>/index.html,
// the list of them all at episodes/index.html, and sitemap.xml. The words come from the same data files as the site.
// Run after changing data: node scripts/pages.mjs   (add --check to only verify)
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url), SITE = 'https://familyguystudyguide.com/', read = f => readFileSync(new URL(f, root), 'utf8');
const NAMES = ['EPISODES', 'SUMMARIES_RAW', 'REFERENCES_RAW', 'CUTAWAYS_RAW', 'LORE_RAW', 'NOTES_RAW', 'STILLS', 'CLIPS'];
const D = vm.runInNewContext(['episodes', 'summaries', 'references', 'cutaways', 'lore', 'notes', 'stills', 'clips'].map(f => read(`data/${f}.js`)).join('\n;\n') + `\n;({ ${NAMES.join(', ')} })`);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lines = s => s.trim().split(/\r?\n/).filter(Boolean), plural = (n, w, many = w + 's') => `${n} ${n === 1 ? w : many}`;
const slug = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const day = d => new Date(d + 'T12:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const pad = n => String(n).padStart(2, '0');

const eps = D.EPISODES.map(([s, e, title, date, writer]) => ({ s, e, title, date, writer, cuts: [], refs: [], lore: [] })), at = new Map();
for (const x of eps) { x.n = at.has(x.s + '|' + x.e) ? x.e + 'b' : String(x.e); at.set(x.s + '|' + x.n, x); x.key = x.s + 'x' + x.n; x.where = x.e ? `Season ${x.s}, episode ${x.e}` : `Season ${x.s} special`; x.code = x.e ? `S${x.s} E${x.e}` : `S${x.s} special`; x.slug = (x.e ? `s${pad(x.s)}e${pad(x.e)}-` : `s${pad(x.s)}-special-`) + slug(x.title); }
lines(D.SUMMARIES_RAW).forEach((l, i) => { eps[i].about = l.split('|')[0]; });
for (const l of lines(D.CUTAWAYS_RAW)) { const [s, e, title, , text, ref] = l.split('|'); at.get(s + '|' + e).cuts.push({ title, text, ref }); }
for (const l of lines(D.REFERENCES_RAW)) { const [s, e, type, , target, text] = l.split('|'); at.get(s + '|' + e).refs.push({ type, title: target, text }); }
for (const l of lines(D.LORE_RAW)) { const [, title, text, codes] = l.split('|'); for (const c of codes ? codes.split(',') : []) at.get(c.trim().replace('x', '|')).lore.push({ title, text }); }
for (const l of lines(D.NOTES_RAW)) { const [s, e, kind, type, title, text] = l.split('|'); at.get(s + '|' + e)[kind === 'R' ? 'refs' : 'lore'].push({ type, title, text }); }

const still = (x, size) => { const id = D.STILLS[x.key]; return id && `https://static.tvmaze.com/uploads/images/${size}/${Math.floor(id / 2500)}/${id}.jpg`; };
const shot = (x, name) => D.CLIPS.find(c => c[3] === x.s + 'x' + x.e && c[4]?.split(';').includes(name));
const short = (s, n) => s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '').replace(/[,.;:]$/, '') + '...';

const shell = ({ up, path, title, about, image, data, main }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(about)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="${SITE}${path}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Family Guy Study Guide"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about)}"><meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${image || SITE + 'share.jpg'}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Libre+Franklin:wght@400;600;800&display=swap">
<link rel="icon" href="${up}favicon-32.png" sizes="32x32" type="image/png"><link rel="icon" href="${up}favicon-192.png" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<meta name="theme-color" content="#d2161e">
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c')}</script>
</head>
<body>
<header>
  <a class="brand" href="${up}" aria-label="Family Guy Study Guide, home"><img class="logo" src="${up}header-logo.webp" width="1100" height="270" alt=""></a>
  <nav aria-label="Main"><a class="drive" href="${up}game/">Drive</a><a href="${up}">Search</a><a href="${up}episodes/">Episodes</a><a href="${up}#trivia">Trivia</a></nav>
</header>
<main>
${main}
</main>
<footer>
  <a class="flogo" href="${up}" aria-label="Back to the home page"><img src="${up}logo.webp" width="620" height="755" alt="" loading="lazy"></a>
  <p>An unofficial fan project, not affiliated with Fox, Disney, or the show's creators. Family Guy and its characters belong to their owners. Real people appear here only as the show jokes about them, so none of it is fact about them.</p>
  <p>Cutaways, references, and lore are adapted and reworded from the fan-written <a href="https://familyguy.fandom.com/wiki/Cutaway_gags">Family Guy Wiki</a>, Wikipedia, and <a href="https://en.wikiquote.org/wiki/Family_Guy">Wikiquote</a>, and shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA</a>. Episode stills load from <a href="https://www.tvmaze.com/shows/84/family-guy">TVmaze</a> and clips from the show's <a href="https://giphy.com/family-guy">verified GIPHY account</a>. Google Analytics counts visits here, with no ads.</p>
</footer>
<script src="${up}analytics.js"></script>
</body>
</html>
`;

const list = (l, f) => `<ul class="facts">${l.map(x => `<li><div>${f(x)}</div></li>`).join('\n')}</ul>`;
const crumbs = l => ({ '@type': 'BreadcrumbList', itemListElement: l.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
const files = new Map();
eps.forEach((x, i) => {
  const path = `episodes/${x.slug}/`, img = still(x, 'original_untouched'), prev = eps[i - 1], next = eps[i + 1], app = `../../#ep/${x.key}`;
  const have = [x.cuts.length && plural(x.cuts.length, 'cutaway'), x.refs.length && plural(x.refs.length, 'reference'), x.lore.length && plural(x.lore.length, 'lore entry', 'lore entries')].filter(Boolean);
  const column = [x.refs.length && `<h2>${plural(x.refs.length, 'reference')}</h2>${list(x.refs, r => `<h3>${esc(r.title)}</h3><p>${esc(r.text)}</p>`)}`, x.lore.length && `<h2 class="sec">Lore from this episode</h2>${list(x.lore, r => `<h3>${esc(r.title)}</h3><p>${esc(r.text)}</p>`)}`].filter(Boolean).join('\n');
  files.set(path + 'index.html', shell({ up: '../../', path, image: img,
    title: `${x.title} (Family Guy ${x.code}): Cutaways and References`, about: short(`${x.where} of Family Guy. ${x.about}`, 158),
    data: [{ '@type': 'TVEpisode', name: x.title, ...(x.e ? { episodeNumber: x.e } : {}), datePublished: x.date, description: x.about, url: SITE + path, ...(img ? { image: img } : {}), partOfSeason: { '@type': 'TVSeason', seasonNumber: x.s }, partOfSeries: { '@type': 'TVSeries', name: 'Family Guy' } }, crumbs([['Family Guy Study Guide', SITE], ['Episodes', SITE + 'episodes/'], [x.title, SITE + path]])],
    main: `<div class="top${img ? ' pic' : ''}"><div><span class="code">${x.where}</span><h1>${esc(x.title)}</h1><p>${esc(x.about)}</p><p class="meta">First aired ${day(x.date)}${x.writer ? `. Written by ${esc(x.writer)}` : ''}.${have.length ? ` ${have.join(', ')}.` : ''}</p><div class="row do"><a class="btn go" href="${app}">Clips and a quiz on this episode</a></div></div>${img ? `<img src="${img}" alt="Scene from ${esc(x.title)}">` : ''}</div>
<div class="body"><div class="two"><div><h2>${x.cuts.length ? plural(x.cuts.length, 'cutaway') : 'Cutaways'}</h2>${x.cuts.length ? list(x.cuts, c => { const s = shot(x, c.title); return `${s ? `<img class="cutpic" src="https://media.giphy.com/media/${s[1]}/480w_s.jpg" alt="${esc(s[2])}" loading="lazy">` : ''}<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>${c.ref ? `<p class="meta">Spoofs ${esc(c.ref)}</p>` : ''}`; }) : '<p>None are listed for this episode yet.</p>'}</div>
<div>${column}</div></div>
<div class="turn">${prev ? `<a href="../${prev.slug}/">Previous: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="../${next.slug}/">Next: ${esc(next.title)}</a>` : ''}</div></div>` }));
});
const seasons = [...new Set(eps.map(x => x.s))];
files.set('episodes/index.html', shell({ up: '../', path: 'episodes/', title: `Every Family Guy Episode: All ${eps.length}, by Season`, about: `All ${eps.length} Family Guy episodes by season, each with its plot, cutaways, references, and hidden lore.`,
  data: [crumbs([['Family Guy Study Guide', SITE], ['Episodes', SITE + 'episodes/']])],
  main: `<div class="top"><div><h1>Every Family Guy episode</h1><p>All ${eps.length}, by season. Each page has the plot, the cutaways, the references, and the lore.</p><nav class="jump" aria-label="Seasons">${seasons.map(s => `<a href="#season-${s}">${s}</a>`).join('')}</nav></div></div>
<div class="body">${seasons.map(s => `<h2 class="sec" id="season-${s}">Season ${s}</h2><ul class="facts eplist">${eps.filter(x => x.s === s).map(x => `<li><div><h3><a href="${x.slug}/">${esc(x.title)}</a></h3><p>${esc(short(x.about, 130))}</p><p class="meta">${x.code}, ${day(x.date)}</p></div></li>`).join('\n')}</ul>`).join('\n')}</div>` }));
files.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ['', 'game/', 'episodes/', ...eps.map(x => `episodes/${x.slug}/`)].map(p => `  <url><loc>${SITE}${p}</loc></url>\n`).join('') + '</urlset>\n');

if (new Set(eps.map(x => x.slug)).size !== eps.length) throw new Error('two episodes share an address');
const same = (f, text) => existsSync(new URL(f, root)) && read(f).replace(/\r\n/g, '\n') === text, old = [...files].filter(([f, t]) => !same(f, t));
const known = new Set(eps.map(x => x.slug)), extra = existsSync(new URL('episodes/', root)) ? readdirSync(new URL('episodes/', root)).filter(d => d !== 'index.html' && !known.has(d)) : [];
if (extra.length) console.log('No longer used:', extra.join(', '));
if (process.argv.includes('--check')) { if (old.length || extra.length) { console.error(`${old.length} pages are out of date. Run: node scripts/pages.mjs`); process.exit(1); } console.log(`${files.size} generated files, all current`); }
else { for (const [f, t] of old) { mkdirSync(new URL('./', new URL(f, root)), { recursive: true }); writeFileSync(new URL(f, root), t); } console.log(`${old.length} written, ${files.size} in all`); }
