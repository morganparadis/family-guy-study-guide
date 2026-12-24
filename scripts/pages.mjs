// Writes a plain page for every episode, cutaway, and character, so search engines and links can reach each one:
// episodes/<slug>/, cutaways/<slug>/, characters/<slug>/, a list of each kind, and sitemap.xml. The words come from the same data files as the site.
// Run after changing data: node scripts/pages.mjs   (add --check to only verify)
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url), SITE = 'https://familyguystudyguide.com/', read = f => readFileSync(new URL(f, root), 'utf8');
const NAMES = ['EPISODES', 'SUMMARIES_RAW', 'REFERENCES_RAW', 'CUTAWAYS_RAW', 'LORE_RAW', 'NOTES_RAW', 'STILLS', 'CLIPS', 'CHARACTERS_RAW', 'TIES_RAW'];
const D = vm.runInNewContext(['episodes', 'summaries', 'references', 'cutaways', 'lore', 'notes', 'stills', 'clips', 'characters', 'ties'].map(f => read(`data/${f}.js`)).join('\n;\n') + `\n;({ ${NAMES.join(', ')} })`);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lines = s => s.trim().split(/\r?\n/).filter(Boolean), plural = (n, w, many = w + 's') => `${n} ${n === 1 ? w : many}`;
const slug = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const day = d => new Date(d + 'T12:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const pad = n => String(n).padStart(2, '0');

const eps = D.EPISODES.map(([s, e, title, date, writer]) => ({ s, e, title, date, writer, cuts: [], refs: [], lore: [] })), at = new Map();
for (const x of eps) { x.n = at.has(x.s + '|' + x.e) ? x.e + 'b' : String(x.e); at.set(x.s + '|' + x.n, x); x.key = x.s + 'x' + x.n; x.where = x.e ? `Season ${x.s}, episode ${x.e}` : `Season ${x.s} special`; x.code = x.e ? `S${x.s} E${x.e}` : `S${x.s} special`; x.slug = (x.e ? `s${pad(x.s)}e${pad(x.e)}-` : `s${pad(x.s)}-special-`) + slug(x.title); }
lines(D.SUMMARIES_RAW).forEach((l, i) => { eps[i].about = l.split('|')[0]; });
for (const l of lines(D.CUTAWAYS_RAW)) { const [s, e, title, by, text, ref, words = ''] = l.split('|'), ep = at.get(s + '|' + e); ep.cuts.push({ ep, title, by: by ? by.split(', ') : [], text, ref, words, slug: (ep.e ? `s${pad(ep.s)}e${pad(ep.e)}-` : `s${pad(ep.s)}-special-`) + slug(title) }); }
const cuts = eps.flatMap(x => x.cuts), people = [];
for (const l of lines(D.CHARACTERS_RAW)) {
  if (l[0] === '#') { const [id, name, full, role, voice, first] = l.slice(2).split('|'); people.push({ slug: id, name, full, role, voice, first: first && at.get(first.replace('x', '|')), facts: [], ties: [] }); }
  else if (l[0] === '>') people.at(-1).about = l.slice(2);
  else { const [text, codes] = l.slice(2).split('|'); people.at(-1).facts.push({ text, eps: codes ? codes.split(',').map(c => at.get(c.trim().replace('x', '|'))) : [] }); }
}
const person = new Map(people.map(p => [p.slug, p])), named = new Map(people.map(p => [p.name, p]));
for (const l of lines(D.TIES_RAW)) { const [a, b, , text, c] = l.split('|'), A = person.get(a), B = person.get(b), ep = c && at.get(c.trim().replace('x', '|')); if (A && B) { A.ties.push({ to: B, text, ep }); B.ties.push({ to: A, text, ep }); } }
for (const l of lines(D.REFERENCES_RAW)) { const [s, e, type, , target, text] = l.split('|'); at.get(s + '|' + e).refs.push({ type, title: target, text }); }
for (const l of lines(D.LORE_RAW)) { const [, title, text, codes] = l.split('|'); for (const c of codes ? codes.split(',') : []) at.get(c.trim().replace('x', '|')).lore.push({ title, text }); }
for (const l of lines(D.NOTES_RAW)) { const [s, e, kind, type, title, text] = l.split('|'); at.get(s + '|' + e)[kind === 'R' ? 'refs' : 'lore'].push({ type, title, text }); }

const still = (x, size) => { const id = D.STILLS[x.key]; return id && `https://static.tvmaze.com/uploads/images/${size}/${Math.floor(id / 2500)}/${id}.jpg`; };
const shot = (x, name) => D.CLIPS.find(c => c[3] === x.s + 'x' + x.e && c[4]?.split(';').includes(name));
const short = (s, n) => s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, '').replace(/[,.;:]$/, '') + '...';

const shell = ({ up, path, title, about, image, data, main, thin }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(about)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="${SITE}${path}">${thin ? '<meta name="robots" content="noindex,follow">' : ''}
<meta property="og:type" content="website"><meta property="og:site_name" content="Family Guy Study Guide"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about)}"><meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${image || SITE + 'share.jpg'}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Libre+Franklin:wght@400;600;800&display=swap">
<link rel="icon" href="${up}favicon-32.png" sizes="32x32" type="image/png"><link rel="icon" href="${up}favicon-192.png" sizes="192x192" type="image/png"><link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<meta name="theme-color" content="#d2161e">
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c')}</script>
</head>
<body class="page">
<header>
  <a class="brand" href="${up}" aria-label="Family Guy Study Guide, home"><img class="logo" src="${up}header-logo.webp" width="1100" height="270" alt=""></a>
  <nav aria-label="Main"><a class="drive" href="${up}game/">Drive</a><a href="${up}episodes/">Episodes</a><a href="${up}cutaways/">Cutaways</a><a href="${up}characters/">Characters</a><a href="${up}#trivia">Trivia</a></nav>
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
<div class="body"><div class="two"><div><h2>${x.cuts.length ? plural(x.cuts.length, 'cutaway') : 'Cutaways'}</h2>${x.cuts.length ? list(x.cuts, c => { const s = shot(x, c.title); return `${s ? `<img class="cutpic" src="https://media.giphy.com/media/${s[1]}/480w_s.jpg" alt="${esc(s[2])}" loading="lazy">` : ''}<h3><a href="../../cutaways/${c.slug}/">${esc(c.title)}</a></h3><p>${esc(c.text)}</p>${c.ref ? `<p class="meta">Spoofs ${esc(c.ref)}</p>` : ''}`; }) : '<p>None are listed for this episode yet.</p>'}</div>
<div>${column}</div></div>
<div class="turn">${prev ? `<a href="../${prev.slug}/">Previous: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="../${next.slug}/">Next: ${esc(next.title)}</a>` : ''}</div></div>` }));
});
const seasons = [...new Set(eps.map(x => x.s))];
files.set('episodes/index.html', shell({ up: '../', path: 'episodes/', title: `Every Family Guy Episode: All ${eps.length}, by Season`, about: `All ${eps.length} Family Guy episodes by season, each with its plot, cutaways, references, and hidden lore.`,
  data: [crumbs([['Family Guy Study Guide', SITE], ['Episodes', SITE + 'episodes/']])],
  main: `<div class="top"><div><h1>Every Family Guy episode</h1><p>All ${eps.length}, by season. Each page has the plot, the cutaways, the references, and the lore.</p><nav class="jump" aria-label="Seasons">${seasons.map(s => `<a href="#season-${s}">${s}</a>`).join('')}</nav></div></div>
<div class="body">${seasons.map(s => `<h2 class="sec" id="season-${s}">Season ${s}</h2><ul class="facts eplist">${eps.filter(x => x.s === s).map(x => `<li><div><h3><a href="${x.slug}/">${esc(x.title)}</a></h3><p>${esc(short(x.about, 130))}</p><p class="meta">${x.code}, ${day(x.date)}</p></div></li>`).join('\n')}</ul>`).join('\n')}</div>` }));

// ---- cutaways ----
const whoLink = (n, up = '../../') => named.has(n) ? `<a href="${up}characters/${named.get(n).slug}/">${esc(n)}</a>` : esc(n);
const cutItem = (c, up = '../../cutaways/') => `<h3><a href="${up}${c.slug}/">${esc(c.title)}</a></h3><p>${esc(c.text)}</p><p class="meta">${c.ep.code}, ${esc(c.ep.title)}</p>`;
const DULL = new Set('the and for with from that this then when who his her him she they them their into out over about was has had gets get while after before peter lois stewie brian chris meg griffin family guy cutaway scene show shows one two its but not all off his himself being like how what where'.split(' '));
const words = c => new Set(slug([c.title, c.text, c.ref, c.words].join(' ')).split('-').filter(w => w.length > 2 && !DULL.has(w)));
const having = new Map(); for (const c of cuts) { c.w = words(c); for (const w of c.w) having.has(w) ? having.get(w).push(c) : having.set(w, [c]); }
// the ones that share the most unusual words
const alike = (c, skip, n) => { const score = new Map(); for (const w of c.w) { const l = having.get(w); if (l.length < 2 || l.length > 60) continue; const v = Math.log(cuts.length / l.length); for (const x of l) if (x !== c && !skip.has(x)) score.set(x, (score.get(x) || 0) + v); } return [...score].filter(x => x[1] > 7).sort((a, b) => b[1] - a[1] || cuts.indexOf(a[0]) - cuts.indexOf(b[0])).slice(0, n).map(x => x[0]); };
const targets = new Map(), aim = t => slug(t || ''), aimed = (t, x) => { const k = aim(t); if (k) targets.has(k) ? targets.get(k).push(x) : targets.set(k, [x]); };
for (const x of eps) { for (const c of x.cuts) aimed(c.ref, { cut: c }); for (const q of x.refs) aimed(q.title, { ref: q, ep: x }); }
const isThin = c => !c.ref && !shot(c.ep, c.title) && c.text.length < 80; // too little of its own to be worth a search result
cuts.forEach((c, i) => {
  const x = c.ep, path = `cutaways/${c.slug}/`, clip = shot(x, c.title), pic = clip ? `https://media.giphy.com/media/${clip[1]}/480w_s.jpg` : still(x, 'original_untouched');
  const seen = new Set(), same = (targets.get(aim(c.ref)) || []).filter(q => q.cut !== c && !(q.ref && q.ep === x)).filter(q => { const k = q.cut ? q.cut.slug : q.ep.key; return !seen.has(k) && seen.add(k); }).slice(0, 6), near = alike(c, new Set(same.map(q => q.cut)), 5);
  const j = x.cuts.indexOf(c), more = [...x.cuts.slice(j + 1), ...x.cuts.slice(0, j)].slice(0, 5), prev = cuts[i - 1], next = cuts[i + 1];
  const left = [same.length && `<h2>More jokes about ${esc(c.ref)}</h2>${list(same, q => q.cut ? cutItem(q.cut, '../') : `<h3><a href="../../episodes/${q.ep.slug}/">${esc(q.ep.title)}</a></h3><p>${esc(q.ref.text)}</p><p class="meta">${q.ep.code}</p>`)}`, near.length && `<h2${same.length ? ' class="sec"' : ''}>Similar cutaways</h2>${list(near, q => cutItem(q, '../'))}`].filter(Boolean).join('\n');
  const here = more.length ? `<h2>More cutaways from this episode</h2>${list(more, q => cutItem(q, '../'))}${x.cuts.length > more.length + 1 ? `<p><a href="../../episodes/${x.slug}/">All ${x.cuts.length} cutaways from ${esc(x.title)}</a></p>` : ''}` : '';
  files.set(path + 'index.html', shell({ up: '../../', path, image: pic, thin: isThin(c),
    title: `${c.title}: Family Guy Cutaway (${x.code})`, about: short(`${c.text} A cutaway from "${x.title}," ${x.where.toLowerCase()} of Family Guy.`, 158),
    data: [{ '@type': 'TVClip', name: c.title, description: c.text, url: SITE + path, partOfEpisode: { '@type': 'TVEpisode', name: x.title, ...(x.e ? { episodeNumber: x.e } : {}), url: `${SITE}episodes/${x.slug}/` }, partOfSeason: { '@type': 'TVSeason', seasonNumber: x.s }, partOfSeries: { '@type': 'TVSeries', name: 'Family Guy' } }, crumbs([['Family Guy Study Guide', SITE], ['Cutaways', SITE + 'cutaways/'], [`Season ${x.s}`, `${SITE}cutaways/season-${x.s}/`], [c.title, SITE + path]])],
    main: `<div class="top pic cutaway"><div><span class="code">Cutaway from ${x.code}</span><h1>${esc(c.title)}</h1><p>${esc(c.text)}</p>
<dl><dt>Episode</dt><dd><a href="../../episodes/${x.slug}/">${esc(x.title)}</a>, ${day(x.date)}</dd>${c.by.length ? `<dt>Set up by</dt><dd>${c.by.map(n => whoLink(n)).join(', ')}</dd>` : ''}${c.ref ? `<dt>Spoofs</dt><dd>${esc(c.ref)}</dd>` : ''}</dl><div class="row do"><a class="btn go" href="../../#cut/${x.key}/${slug(c.title)}">${clip ? 'Play the clip' : 'Open it in the study guide'}</a></div></div>${pic ? `<figure><img src="${pic}" alt="${esc(clip ? clip[2] : 'Scene from ' + x.title)}">${clip ? '' : '<figcaption>There is no clip of this cutaway here yet. This is another scene from the same episode.</figcaption>'}</figure>` : ''}</div>
<div class="body"><h2>What the episode is about</h2><p>${esc(x.about)}</p>
<div class="${left && here ? 'two sec' : 'sec'}">${left ? `<div>${left}</div>` : ''}${here ? `<div>${here}</div>` : ''}</div>
<div class="turn">${prev ? `<a href="../${prev.slug}/">Previous: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="../${next.slug}/">Next: ${esc(next.title)}</a>` : ''}</div></div>` }));
});
const count = n => n.toLocaleString('en-US'), withCuts = seasons.filter(s => cuts.some(c => c.ep.s === s));
const jump = (up, on) => `<nav class="jump" aria-label="Seasons">${withCuts.map(s => `<a href="${up}season-${s}/"${s === on ? ' aria-current="page"' : ''}>${s}</a>`).join('')}</nav>`;
for (const s of withCuts) { const l = eps.filter(x => x.s === s && x.cuts.length), n = l.reduce((a, x) => a + x.cuts.length, 0), path = `cutaways/season-${s}/`;
  files.set(path + 'index.html', shell({ up: '../../', path, title: `Family Guy Season ${s} Cutaways: All ${n}`, about: `All ${n} cutaways we have cataloged from season ${s} of Family Guy, by episode, with what happens in each one and what it spoofs.`,
    data: [crumbs([['Family Guy Study Guide', SITE], ['Cutaways', SITE + 'cutaways/'], [`Season ${s}`, SITE + path]])],
    main: `<div class="top"><div><h1>Season ${s} cutaways</h1><p>${n} cutaways, in the order they aired.</p>${jump('../', s)}</div></div>
<div class="body">${l.map(x => `<h2 class="sec"><a href="../../episodes/${x.slug}/">${esc(x.title)}</a></h2>${list(x.cuts, c => `<h3><a href="../${c.slug}/">${esc(c.title)}</a></h3><p>${esc(c.text)}</p>`)}`).join('\n')}</div>` })); }
const spoofed = [...targets.values()].map(l => [l.filter(q => q.cut), l]).filter(([l]) => l.length > 3).sort((a, b) => b[0].length - a[0].length).slice(0, 24);
files.set('cutaways/index.html', shell({ up: '../', path: 'cutaways/', title: `Every Family Guy Cutaway: ${count(cuts.length)} Gags by Season`, about: `${count(cuts.length)} Family Guy cutaway gags, by season and episode, with what happens in each one, who set it up, and what it spoofs.`,
  data: [crumbs([['Family Guy Study Guide', SITE], ['Cutaways', SITE + 'cutaways/']])],
  main: `<div class="top"><div><h1>Family Guy cutaways</h1><p>${count(cuts.length)} of them. Pick a season, or <a href="../">describe one in your own words</a> to find it.</p>${jump('')}</div></div>
<div class="body"><h2>What the cutaways spoof most</h2>${spoofed.map(([l]) => `<h3 class="sec">${esc(l[0].cut.ref)}</h3><ul class="names">${l.map(q => `<li><a href="${q.cut.slug}/">${esc(q.cut.title)}</a> <span class="meta">${q.cut.ep.code}</span></li>`).join('')}</ul>`).join('\n')}</div>` }));

// ---- characters ----
const app = read('app.js'), pick = n => app.match(new RegExp(`^const ${n} = (\\{.*\\});\\r?$`, 'm'))[1]; // the pictures are chosen in app.js
const { FACE, PIC } = vm.runInNewContext(`({ FACE: ${pick('FACE')}, PIC: ${pick('PIC')} })`, { STILLS: D.STILLS });
const face = p => { const [id, kind = 'medium_portrait', x = 50, y = 12, z = 1] = PIC[p.slug] || [], c = FACE[p.slug] && D.CLIPS.filter(q => q[0] === p.slug)[FACE[p.slug][1]];
  if (id) { const src = `https://static.tvmaze.com/uploads/images/${kind}/${Math.floor(id / 2500)}/${id}.jpg`; return { src, html: `<span class="face" style="--x:${x}%;--y:${y}%;--z:${z}"><img src="${src}" alt="${esc(p.name)}" loading="lazy"></span>` }; }
  return c ? { src: `https://media.giphy.com/media/${c[1]}/480w_s.jpg`, html: `<span class="face" style="--x:${FACE[p.slug][2]}%"><img src="https://media.giphy.com/media/${c[1]}/480w_s.jpg" alt="${esc(p.name)}" loading="lazy"></span>` } : null; };
const spread = (l, n) => l.length <= n ? l : Array.from({ length: n }, (_, i) => l[Math.floor(i * l.length / n)]);
for (const p of people) {
  const path = `characters/${p.slug}/`, f = face(p), told = cuts.filter(c => c.by.includes(p.name)), rich = told.filter(c => !isThin(c)), some = spread(rich.length > 11 ? rich : told, 12);
  files.set(path + 'index.html', shell({ up: '../../', path, image: f?.src, title: `${p.name} (Family Guy): Facts, Lore, and Cutaways`, about: short(`${p.name}, ${p.role[0].toLowerCase() + p.role.slice(1)}. ${p.about}`, 158),
    data: [{ '@type': 'Person', name: p.name, ...(p.full && p.full !== p.name ? { alternateName: p.full } : {}), description: `Fictional character in Family Guy. ${p.about}`, url: SITE + path }, crumbs([['Family Guy Study Guide', SITE], ['Characters', SITE + 'characters/'], [p.name, SITE + path]])],
    main: `<div class="top"><div><span class="code">${esc(p.role)}</span><h1>${esc(p.name)}</h1><p>${esc(p.about)}</p><div class="row do"><a class="btn go" href="../../#who/${p.slug}">Clips of ${esc(p.name)}</a></div></div></div>
<div class="body"><div class="file"><div><h2>The file on ${esc(p.name)}</h2>${list(p.facts, q => `<p>${esc(q.text)}${q.eps.map(x => ` <a href="../../episodes/${x.slug}/">${x.code}</a>`).join('')}</p>`)}</div>
<div class="side">${f ? f.html : ''}<dl>${p.full && p.full !== p.name ? `<dt>Full name</dt><dd>${esc(p.full)}</dd>` : ''}${p.voice ? `<dt>Voice</dt><dd>${esc(p.voice)}</dd>` : ''}${p.first ? `<dt>First episode</dt><dd><a href="../../episodes/${p.first.slug}/">${esc(p.first.title)}</a></dd>` : ''}${told.length ? `<dt>Cutaways set up</dt><dd>${count(told.length)} in the catalog</dd>` : ''}</dl></div></div>
${p.ties.length ? `<h2 class="sec">Who ${esc(p.name)} knows</h2>${list(p.ties, t => `<h3><a href="../${t.to.slug}/">${esc(t.to.name)}</a></h3><p>${esc(t.text)}${t.ep ? ` <a href="../../episodes/${t.ep.slug}/">${t.ep.code}</a>` : ''}</p>`)}` : ''}
${some.length ? `<h2 class="sec">${told.length > some.length ? 'Some cutaways' : 'Cutaways'} ${esc(p.name)} set up</h2>${list(some, c => cutItem(c))}` : ''}
<div class="turn"><a href="../">All characters</a><a href="../../#map/${p.slug}">See the map of who knows whom</a></div></div>` }));
}
files.set('characters/index.html', shell({ up: '../', path: 'characters/', title: `Family Guy Characters: ${people.length} Files, from Peter to the Side Characters`, about: `${people.length} Family Guy characters, with their history, who they know, who voices them, and the cutaways they set up.`,
  data: [crumbs([['Family Guy Study Guide', SITE], ['Characters', SITE + 'characters/']])],
  main: `<div class="top"><div><h1>Family Guy characters</h1><p>${people.length} files, from the Griffins to people you forgot existed.</p></div></div>
<div class="body"><ul class="facts">${people.map(p => { const f = face(p); return `<li>${f ? `<div class="pic">${f.html}<div>` : '<div><div>'}<h3><a href="${p.slug}/">${esc(p.name)}</a></h3><p>${esc(p.role)}</p></div></div></li>`; }).join('\n')}</ul></div>` }));

files.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ['', 'game/', 'episodes/', 'cutaways/', 'characters/', ...eps.map(x => `episodes/${x.slug}/`), ...people.map(p => `characters/${p.slug}/`), ...withCuts.map(s => `cutaways/season-${s}/`), ...cuts.filter(c => !isThin(c)).map(c => `cutaways/${c.slug}/`)].map(p => `  <url><loc>${SITE}${p}</loc></url>\n`).join('') + '</urlset>\n');

const same = (f, text) => existsSync(new URL(f, root)) && read(f).replace(/\r\n/g, '\n') === text, old = [...files].filter(([f, t]) => !same(f, t)), extra = [];
for (const [kind, l] of [['episodes', eps], ['cutaways', cuts], ['characters', people]]) {
  if (new Set(l.map(x => x.slug)).size !== l.length) throw new Error(`two ${kind} share an address`);
  if (existsSync(new URL(kind + '/', root))) for (const d of readdirSync(new URL(kind + '/', root))) if (d !== 'index.html' && !files.has(`${kind}/${d}/index.html`)) extra.push(`${kind}/${d}`);
}
if (extra.length) console.log('No longer used:', extra.join(', '));
if (process.argv.includes('--check')) { if (old.length || extra.length) { console.error(`${old.length} pages are out of date. Run: node scripts/pages.mjs`); process.exit(1); } console.log(`${files.size} generated files, all current`); }
else { for (const [f, t] of old) { mkdirSync(new URL('./', new URL(f, root)), { recursive: true }); writeFileSync(new URL(f, root), t); } console.log(`${old.length} written, ${files.size} in all`); }
