// Writes a plain page for every episode, cutaway, and character, so search engines and links can reach each one:
// episodes/<slug>/, cutaways/<slug>/, characters/<slug>/, plus clips/, lore/, and references/ (by kind and by what is
// referenced), videos/, gags/, places/, writers/, watch/ (themed lists), a list of each, and sitemap.xml. The words come from the same data files as the site.
// Run after changing data: node scripts/pages.mjs   (add --check to only verify)
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const root = new URL('../', import.meta.url), SITE = 'https://familyguystudyguide.com/', read = f => readFileSync(new URL(f, root), 'utf8');
const NAMES = ['EPISODES', 'SUMMARIES_RAW', 'REFERENCES_RAW', 'CUTAWAYS_RAW', 'LORE_RAW', 'NOTES_RAW', 'STILLS', 'CLIPS', 'CHARACTERS_RAW', 'TIES_RAW', 'REFPICS', 'ARCS', 'VIDEOS', 'FRAMES', 'GAGS_RAW', 'PLACES', 'PLACE_CLIPS', 'SPOTS_RAW', 'GUIDES_RAW', 'CANON_KIND', 'readCanon'];
const D = vm.runInNewContext(['episodes', 'summaries', 'references', 'cutaways', 'lore', 'notes', 'stills', 'clips', 'characters', 'ties', 'refpics', 'arcs', 'videos', 'frames', 'gags', 'places', 'guides', 'spots', 'canon'].map(f => read(`data/${f}.js`)).join('\n;\n') + '\n;' + read('pics.js') + `\n;({ ${NAMES.join(', ')}, makePics })`);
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
const lore = [];
for (const l of lines(D.LORE_RAW)) { const [cat, title, text, codes] = l.split('|'), on = codes ? codes.split(',').map(c => at.get(c.trim().replace('x', '|'))) : [], x = { cat, title, text, eps: on }; lore.push(x); for (const e of on) e.lore.push(x); }
for (const l of lines(D.NOTES_RAW)) { const [s, e, kind, type, title, text] = l.split('|'); const ep = at.get(s + '|' + e); if (kind === 'R') ep.refs.push({ type, title, text }); else { const x = { cat: type, title, text, eps: [ep] }; ep.lore.push(x); lore.push(x); } }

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
  <nav aria-label="Main"><a class="drive" href="${up}game/">Drive</a><a href="${up}clips/">Clips</a><a href="${up}videos/">Videos</a><a href="${up}cutaways/">Cutaways</a><a href="${up}references/">References</a><a href="${up}lore/">Lore</a><a href="${up}canon/">Canon</a><a href="${up}characters/">Characters</a><a href="${up}episodes/">Episodes</a><a href="${up}#trivia">Trivia</a></nav>
</header>
<main>
${main}
</main>
<footer>
  <a class="flogo" href="${up}" aria-label="Back to the home page"><img src="${up}logo.webp" width="620" height="755" alt="" loading="lazy"></a>
  <p class="wrong">More to browse: <a href="${up}storylines/">storylines</a>, <a href="${up}canon/">canon and conflicts</a>, <a href="${up}gags/">running gags</a>, <a href="${up}places/">places in Quahog</a>, <a href="${up}watch/">what to watch</a>, <a href="${up}writers/">writers</a>, and <a href="${up}videos/">videos</a></p>
  <p>An unofficial fan project, not affiliated with Fox, Disney, or the show's creators. Family Guy and its characters belong to their owners. Real people appear here only as the show jokes about them, so none of it is fact about them.</p>
  <p>Cutaways, references, and lore are adapted and reworded from the fan-written <a href="https://familyguy.fandom.com/wiki/Cutaway_gags">Family Guy Wiki</a>, Wikipedia, and <a href="https://en.wikiquote.org/wiki/Family_Guy">Wikiquote</a>, and shared under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA</a>. Episode stills load from <a href="https://www.tvmaze.com/shows/84/family-guy">TVmaze</a> and clips from the <a href="https://giphy.com/family-guy">verified GIPHY accounts</a> of the show and FOX TV. Longer scenes play from the show's official YouTube channels. Photos of what it references load from Wikimedia Commons, each linked to its credit. Google Analytics counts visits here, with no ads.</p>
</footer>
<script src="${up}analytics.js"></script>${main.includes('data-clip') && !main.includes('d.dataset.clip') ? PLAY : ''}${main.includes('data-yt') ? TUBE : ''}
</body>
</html>
`;

const app = read('app.js'), pick = n => app.match(new RegExp(`^const ${n} = (\\{.*\\});\\r?$`, 'm'))[1]; // the pictures are chosen in app.js
const { FACE, PIC } = vm.runInNewContext(`({ FACE: ${pick('FACE')}, PIC: ${pick('PIC')} })`, { STILLS: D.STILLS });
const pics = D.makePics({ clips: D.CLIPS, videos: D.VIDEOS, frames: D.FRAMES, stills: D.STILLS, refPics: D.REFPICS, people, FACE, PIC });
// every entry gets a picture. Only a clip of that exact moment gets a play button.
const picture = p => !p ? '' : p.film ? tube(p.film) : p.clip && p.exact ? `<div class="clip" data-clip="${p.clip[1]}"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"><button aria-label="Play: ${esc(p.alt)}"></button></div>` : (p.x != null ? `<span class="face" style="--x:${p.x}%;--y:${p.y}%;--z:${p.z || 1}"><img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"></span>` : `<img src="${p.src}" alt="${esc(p.alt)}" loading="lazy"${p.fit ? ' class="fit"' : ''}>`) + (p.tag ? `<span class="tag">${esc(p.tag)}</span>` : '');
const credit = p => p?.credit ? `<a class="credit" href="${p.credit}">Photo: Wikimedia Commons</a>` : '';
const cards = (l, pic, f, used = new Set()) => { return `<ul class="cards">${l.map(x => { const p = pic(x, used); return `<li class="pcard"><div class="shot">${picture(p)}</div>${f(x)}${credit(p)}</li>`; }).join('\n')}</ul>`; };
const cutPic = (c, used) => pics.cut(c, used), refPic = (ep, r, used) => pics.refer(ep, r.title, r.text, used);
const crumbs = l => ({ '@type': 'BreadcrumbList', itemListElement: l.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });
const files = new Map();
const TUBE = `<script>document.addEventListener('click', e => { const b = e.target.closest('.yt button'); if (!b) return; const d = b.parentElement, f = Object.assign(document.createElement('iframe'), { src: 'https://www.youtube-nocookie.com/embed/' + d.dataset.yt + '?autoplay=1&rel=0&start=' + (d.dataset.from || 0), title: b.getAttribute('aria-label').slice(6), allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', allowFullscreen: true, referrerPolicy: 'strict-origin-when-cross-origin' }); d.replaceChildren(f); f.focus(); });</script>`;
const PLAY = `<script>document.addEventListener('click', e => { const b = e.target.closest('.clip button'); if (!b) return; const d = b.parentElement; let v = d.querySelector('video'); if (!v) { const i = d.querySelector('img'); v = Object.assign(document.createElement('video'), { src: 'https://media.giphy.com/media/' + d.dataset.clip + '/giphy.mp4', poster: i.src, muted: true, loop: true, playsInline: true }); v.setAttribute('aria-label', i.alt); i.replaceWith(v); d.classList.add('vid'); } if (v.paused) { v.play(); d.classList.add('on'); } else { v.pause(); d.classList.remove('on'); } b.setAttribute('aria-label', (v.paused ? 'Play: ' : 'Pause: ') + v.getAttribute('aria-label')); });</script>`;
// what the show references, with everything about it in one place. A page of its own takes four entries, and real people do not get one.
const topics = new Map();
{ const add = (type, title, x) => { const k = slug(title); if (!k) return; if (!topics.has(k)) topics.set(k, { slug: k, names: {}, types: {}, all: [] }); const t = topics.get(k); t.names[title] = (t.names[title] || 0) + 1; if (type) t.types[type] = (t.types[type] || 0) + 1; t.all.push(x); };
  for (const x of eps) { for (const q of x.refs) add(q.type, q.title, { ep: x, title: q.title, text: q.text }); for (const c of x.cuts) if (c.ref) add('', c.ref, { ep: x, cut: c, title: c.title, text: c.text }); }
  const top = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0]?.[0]; for (const t of topics.values()) { t.name = top(t.names); t.type = top(t.types); t.page = t.all.length > 3 && t.type && t.type !== 'People'; } }
const topicLink = (name, up) => topics.get(slug(name || ''))?.page ? `<a href="${up}references/${slug(name)}/">${esc(name)}</a>` : esc(name);
const KIND = { start: 'Starts here', turn: 'Twist', payoff: 'Payoff', callback: 'Callback', end: 'The end' }, on = b => at.get(b.ep.replace('x', '|')), arcs = new Map(D.ARCS.map(a => [a.id, a])), clipOf = id => D.CLIPS.find(c => c[1] === id);
const beatPic = (b, used) => b.pic ? pics.clip(clipOf(b.pic), '', true) : { ...(pics.moment(on(b), used) || pics.who(pics.whoIn(b.say) || 'peter', b.name)), tag: KIND[b.kind] };
// longer scenes stay a picture until somebody presses play, so nothing loads from YouTube's player before that
const thumb = v => `https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg`, videosIn = x => D.VIDEOS.filter(v => v[2] === x.key);
const tube = v => `<div class="yt" data-yt="${v[0]}"${v[4] ? ` data-from="${v[4]}"` : ''}><img src="${thumb(v)}" alt="" loading="lazy"><button aria-label="Play: ${esc(v[1])}"></button></div>`;
const tubes = (l, up, plain) => `<ul class="shots tubes">${l.map(v => { const x = v[2] && eps.find(x => x.key === v[2]), cut = x && x.cuts.find(c => c.title === v[3]); return `<li>${tube(v)}<p>${cut ? `<a href="${up}cutaways/${cut.slug}/">${esc(v[1])}</a>` : esc(v[1])}</p>${x && !plain ? `<p class="meta"><a href="${up}episodes/${x.slug}/">${x.code}, ${esc(x.title)}</a></p>` : ''}</li>`; }).join('\n')}</ul>`;
const TUBE_NOTE = '<p class="via">These play in YouTube\'s player, from the show\'s official channels, <a href="https://www.youtube.com/@FamilyGuyFOX">Family Guy</a> and <a href="https://www.youtube.com/@AniDom">Animation Domination</a>, and from <a href="https://www.youtube.com/@TBS">TBS</a> and <a href="https://www.youtube.com/@hulu">Hulu</a>. Nothing loads from the player until you press play.</p>';
const gags = lines(D.GAGS_RAW).reduce((a, l) => { const p = l.split('|'); if (l[0] === '#') a.push({ name: p[0].slice(2), slug: slug(p[0]), kind: p[1], about: p[2], at: [] }); else a.at(-1).at.push({ ep: at.get(p[0].replace('x', '|')), note: p[1].replace(/\.$/, '') }); return a; }, []);

eps.forEach((x, i) => {
  const path = `episodes/${x.slug}/`, img = still(x, 'original_untouched'), prev = eps[i - 1], next = eps[i + 1], app = `../../#ep/${x.key}`;
  const parts = D.ARCS.filter(a => a.beats.some(b => b.ep === x.key)), shown = new Set(); // one list for the page, so its sections do not repeat a picture
  const have = [x.cuts.length && plural(x.cuts.length, 'cutaway'), x.refs.length && plural(x.refs.length, 'reference'), x.lore.length && plural(x.lore.length, 'lore entry', 'lore entries')].filter(Boolean);
  files.set(path + 'index.html', shell({ up: '../../', path, image: img,
    title: `${x.title} (Family Guy ${x.code}): Cutaways and References`, about: short(`${x.where} of Family Guy. ${x.about}`, 158),
    data: [{ '@type': 'TVEpisode', name: x.title, ...(x.e ? { episodeNumber: x.e } : {}), datePublished: x.date, description: x.about, url: SITE + path, ...(img ? { image: img } : {}), partOfSeason: { '@type': 'TVSeason', seasonNumber: x.s }, partOfSeries: { '@type': 'TVSeries', name: 'Family Guy' } }, crumbs([['Family Guy Study Guide', SITE], ['Episodes', SITE + 'episodes/'], [x.title, SITE + path]])],
    main: `<div class="top${img ? ' pic' : ''}"><div><span class="code">${x.where}</span><h1>${esc(x.title)}</h1><p>${esc(x.about)}</p><p class="meta">First aired ${day(x.date)}${x.writer ? `. Written by ${esc(x.writer)}` : ''}.${have.length ? ` ${have.join(', ')}.` : ''}</p><div class="row do"><a class="btn go" href="${app}">Clips and a quiz on this episode</a></div></div>${img ? `<img src="${img}" alt="Scene from ${esc(x.title)}">` : ''}</div>
<div class="body picks">${[videosIn(x).length && `<h2>Longer scenes from this episode</h2>${tubes(videosIn(x), '../../', true)}${TUBE_NOTE}`, x.cuts.length && `<h2>${plural(x.cuts.length, 'cutaway')}</h2>${cards(x.cuts, cutPic, c => `<h3><a href="../../cutaways/${c.slug}/">${esc(c.title)}</a></h3><p>${esc(c.text)}</p>${c.ref ? `<p class="meta">Spoofs ${esc(c.ref)}</p>` : ''}`, shown)}`, x.refs.length && `<h2>${plural(x.refs.length, 'reference')}</h2>${cards(x.refs, (q, u) => refPic(x, q, u), q => `<h3>${topicLink(q.title, '../../')}</h3><p>${esc(q.text)}</p>`, shown)}`, parts.length && `<h2>Part of a longer story</h2>${cards(parts, (a, u) => beatPic(a.beats.find(b => b.ep === x.key), u), a => `<h3><a href="../../storylines/${a.id}/">${esc(a.name)}</a></h3><p>${esc(a.beats.find(b => b.ep === x.key).say)}</p>`, shown)}`, x.lore.length && `<h2>Lore from this episode</h2>${cards(x.lore, (q, u) => pics.lore(q, u), q => `<h3>${esc(q.title)}</h3><p>${esc(q.text)}</p>`, shown)}`].filter(Boolean).join('\n')}
<div class="turn">${prev ? `<a href="../${prev.slug}/">Previous: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="../${next.slug}/">Next: ${esc(next.title)}</a>` : ''}</div></div>` }));
});
const seasons = [...new Set(eps.map(x => x.s))];
files.set('episodes/index.html', shell({ up: '../', path: 'episodes/', title: `Every Family Guy Episode: All ${eps.length}, by Season`, about: `All ${eps.length} Family Guy episodes by season, each with its plot, cutaways, references, and hidden lore.`,
  data: [crumbs([['Family Guy Study Guide', SITE], ['Episodes', SITE + 'episodes/']])],
  main: `<div class="top"><div><h1>Every Family Guy episode</h1><p>All ${eps.length}, by season. Each page has the plot, the cutaways, the references, and the lore.</p><nav class="jump" aria-label="Seasons">${seasons.map(s => `<a href="#season-${s}">${s}</a>`).join('')}</nav></div></div>
<div class="body">${seasons.map(s => `<h2 class="sec" id="season-${s}"><a href="season-${s}/">Season ${s}</a></h2>${cards(eps.filter(x => x.s === s), x => ({ ...(pics.scene(x) || pics.who(pics.whoIn(x.about) || 'peter', x.title)), tag: x.code }), x => `<h3><a href="${x.slug}/">${esc(x.title)}</a></h3><p>${esc(short(x.about, 130))}</p><p class="meta">${day(x.date)}</p>`)}`).join('\n')}</div>` }));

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
  const x = c.ep, path = `cutaways/${c.slug}/`, clip = shot(x, c.title), film = videosIn(x).find(v => v[3] === c.title), pic = clip ? `https://media.giphy.com/media/${clip[1]}/480w_s.jpg` : still(x, 'original_untouched');
  const seen = new Set(), same = (targets.get(aim(c.ref)) || []).filter(q => q.cut !== c && !(q.ref && q.ep === x)).filter(q => { const k = q.cut ? q.cut.slug : q.ep.key; return !seen.has(k) && seen.add(k); }).slice(0, 6), near = alike(c, new Set(same.map(q => q.cut)), 5);
  const j = x.cuts.indexOf(c), more = [...x.cuts.slice(j + 1), ...x.cuts.slice(0, j)].slice(0, 5), prev = cuts[i - 1], next = cuts[i + 1];
  const left = [same.length && `<h2>More jokes about ${esc(c.ref)}</h2>${cards(same, (q, u) => q.cut ? cutPic(q.cut, u) : refPic(q.ep, q.ref, u), q => q.cut ? cutItem(q.cut, '../') : `<h3><a href="../../episodes/${q.ep.slug}/">${esc(q.ep.title)}</a></h3><p>${esc(q.ref.text)}</p><p class="meta">${q.ep.code}</p>`)}`, near.length && `<h2${same.length ? ' class="sec"' : ''}>Similar cutaways</h2>${cards(near, cutPic, q => cutItem(q, '../'))}`].filter(Boolean).join('\n');
  const here = more.length ? `<h2>More cutaways from this episode</h2>${cards(more, cutPic, q => cutItem(q, '../'))}${x.cuts.length > more.length + 1 ? `<p><a href="../../episodes/${x.slug}/">All ${x.cuts.length} cutaways from ${esc(x.title)}</a></p>` : ''}` : '';
  files.set(path + 'index.html', shell({ up: '../../', path, image: pic, thin: isThin(c),
    title: `${c.title}: Family Guy Cutaway (${x.code})`, about: short(`${c.text} A cutaway from "${x.title}," ${x.where.toLowerCase()} of Family Guy.`, 158),
    data: [{ '@type': 'TVClip', name: c.title, description: c.text, url: SITE + path, partOfEpisode: { '@type': 'TVEpisode', name: x.title, ...(x.e ? { episodeNumber: x.e } : {}), url: `${SITE}episodes/${x.slug}/` }, partOfSeason: { '@type': 'TVSeason', seasonNumber: x.s }, partOfSeries: { '@type': 'TVSeries', name: 'Family Guy' } }, crumbs([['Family Guy Study Guide', SITE], ['Cutaways', SITE + 'cutaways/'], [`Season ${x.s}`, `${SITE}cutaways/season-${x.s}/`], [c.title, SITE + path]])],
    main: `<div class="top pic cutaway"><div><span class="code">Cutaway from ${x.code}</span><h1>${esc(c.title)}</h1><p>${esc(c.text)}</p>
<dl><dt>Episode</dt><dd><a href="../../episodes/${x.slug}/">${esc(x.title)}</a>, ${day(x.date)}</dd>${c.by.length ? `<dt>Set up by</dt><dd>${c.by.map(n => whoLink(n)).join(', ')}</dd>` : ''}${c.ref ? `<dt>Spoofs</dt><dd>${topicLink(c.ref, '../../')}</dd>` : ''}</dl><div class="row do"><a class="btn go" href="../../#cut/${x.key}/${slug(c.title)}">${clip ? 'Play the clip' : 'Open it in the study guide'}</a></div></div>${film ? `<figure>${tube(film)}<figcaption>${esc(film[1])}, from the show's official YouTube channel.</figcaption></figure>` : pic ? `<figure><img src="${pic}" alt="${esc(clip ? clip[2] : 'Scene from ' + x.title)}">${clip ? '' : '<figcaption>There is no clip of this cutaway here yet. This is another scene from the same episode.</figcaption>'}</figure>` : ''}</div>
<div class="body picks"><h2>What the episode is about</h2><p>${esc(x.about)}</p>
${left}${here}
<div class="turn">${prev ? `<a href="../${prev.slug}/">Previous: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="../${next.slug}/">Next: ${esc(next.title)}</a>` : ''}</div></div>` }));
});
const count = n => n.toLocaleString('en-US'), withCuts = seasons.filter(s => cuts.some(c => c.ep.s === s));
const jump = (up, on) => `<nav class="jump" aria-label="Seasons">${withCuts.map(s => `<a href="${up}season-${s}/"${s === on ? ' aria-current="page"' : ''}>${s}</a>`).join('')}</nav>`;
for (const s of withCuts) { const l = eps.filter(x => x.s === s && x.cuts.length), n = l.reduce((a, x) => a + x.cuts.length, 0), path = `cutaways/season-${s}/`;
  files.set(path + 'index.html', shell({ up: '../../', path, title: `Family Guy Season ${s} Cutaways: All ${n}`, about: `All ${n} cutaways we have cataloged from season ${s} of Family Guy, by episode, with what happens in each one and what it spoofs.`,
    data: [crumbs([['Family Guy Study Guide', SITE], ['Cutaways', SITE + 'cutaways/'], [`Season ${s}`, SITE + path]])],
    main: `<div class="top"><div><h1>Season ${s} cutaways</h1><p>${n} cutaways, in the order they aired.</p>${jump('../', s)}</div></div>
<div class="body">${l.map(x => `<h2 class="sec"><a href="../../episodes/${x.slug}/">${esc(x.title)}</a></h2>${cards(x.cuts, cutPic, c => `<h3><a href="../${c.slug}/">${esc(c.title)}</a></h3><p>${esc(c.text)}</p>`)}`).join('\n')}</div>` })); }
const spoofed = [...targets.values()].map(l => [l.filter(q => q.cut), l]).filter(([l]) => l.length > 3).sort((a, b) => b[0].length - a[0].length).slice(0, 24);
files.set('cutaways/index.html', shell({ up: '../', path: 'cutaways/', title: `Every Family Guy Cutaway: ${count(cuts.length)} Gags by Season`, about: `${count(cuts.length)} Family Guy cutaway gags, by season and episode, with what happens in each one, who set it up, and what it spoofs.`,
  data: [crumbs([['Family Guy Study Guide', SITE], ['Cutaways', SITE + 'cutaways/']])],
  main: `<div class="top"><div><h1>Family Guy cutaways</h1><p>${count(cuts.length)} of them. Pick a season, or <a href="../">describe one in your own words</a> to find it.</p>${jump('')}</div></div>
<div class="body"><h2>What the cutaways spoof most</h2>${spoofed.map(([l]) => `<h3 class="sec">${esc(l[0].cut.ref)}</h3><ul class="names">${l.map(q => `<li><a href="${q.cut.slug}/">${esc(q.cut.title)}</a> <span class="meta">${q.cut.ep.code}</span></li>`).join('')}</ul>`).join('\n')}</div>` }));

// ---- characters ----
const sceneFor = p => { const x = [p.first, ...p.facts.flatMap(f => f.eps)].find(x => x && pics.scene(x)) || eps[0]; return { ...pics.scene(x), tag: 'From ' + x.title }; };
const face = p => { const [id, kind = 'medium_portrait', x = 50, y = 12, z = 1] = PIC[p.slug] || [], g = FACE[p.slug], c = g && (typeof g[1] === 'string' ? [0, g[1]] : D.CLIPS.filter(q => q[0] === p.slug)[g[1]]);
  if (id) { const src = kind === 'yt' ? `https://i.ytimg.com/vi/${id}.jpg` : `https://static.tvmaze.com/uploads/images/${kind}/${Math.floor(id / 2500)}/${id}.jpg`; return { src, html: `<span class="face" style="--x:${x}%;--y:${y}%;--z:${z}"><img src="${src}" alt="${esc(p.name)}" loading="lazy"></span>` }; }
  return c ? { src: `https://media.giphy.com/media/${c[1]}/480w_s.jpg`, html: `<span class="face" style="--x:${g[2]}%${g[4] ? `;--y:${g[3]}%;--z:${g[4]}` : ''}"><img src="https://media.giphy.com/media/${c[1]}/480w_s.jpg" alt="${esc(p.name)}" loading="lazy"></span>` } : null; };
const spread = (l, n) => l.length <= n ? l : Array.from({ length: n }, (_, i) => l[Math.floor(i * l.length / n)]);
for (const p of people) {
  const path = `characters/${p.slug}/`, f = face(p), told = cuts.filter(c => c.by.includes(p.name)), rich = told.filter(c => !isThin(c)), some = spread(rich.length > 11 ? rich : told, 12);
  files.set(path + 'index.html', shell({ up: '../../', path, image: f?.src, title: `${p.name} (Family Guy): Facts, Lore, and Cutaways`, about: short(`${p.name}, ${p.role[0].toLowerCase() + p.role.slice(1)}. ${p.about}`, 158),
    data: [{ '@type': 'Person', name: p.name, ...(p.full && p.full !== p.name ? { alternateName: p.full } : {}), description: `Fictional character in Family Guy. ${p.about}`, url: SITE + path }, crumbs([['Family Guy Study Guide', SITE], ['Characters', SITE + 'characters/'], [p.name, SITE + path]])],
    main: `<div class="top"><div><span class="code">${esc(p.role)}</span><h1>${esc(p.name)}</h1><p>${esc(p.about)}</p><div class="row do"><a class="btn go" href="../../#who/${p.slug}">Clips of ${esc(p.name)}</a></div></div></div>
<div class="body">${(l => l.length ? `<h2>Watch ${esc(p.name)}</h2>${tubes(l, '../../')}${TUBE_NOTE}` : '')(spread(D.VIDEOS.filter(v => pics.whoIn(v[1]) === p.slug), 9))}<div class="file"><div><h2 class="sec">The file on ${esc(p.name)}</h2>${cards(p.facts, (q, u) => pics.fact(p, q, u), q => `<p>${esc(q.text)}${q.eps.map(x => ` <a href="../../episodes/${x.slug}/">${x.code}</a>`).join('')}</p>`)}</div>
<div class="side">${f ? f.html : `<div class="clip">${picture({ ...sceneFor(p), tag: '' })}</div><p class="meta">${esc(sceneFor(p).tag)}. There is no portrait of ${esc(p.name)} here yet.</p>`}<dl>${p.full && p.full !== p.name ? `<dt>Full name</dt><dd>${esc(p.full)}</dd>` : ''}${p.voice ? `<dt>Voice</dt><dd>${esc(p.voice)}</dd>` : ''}${p.first ? `<dt>First episode</dt><dd><a href="../../episodes/${p.first.slug}/">${esc(p.first.title)}</a></dd>` : ''}${told.length ? `<dt>Cutaways set up</dt><dd>${count(told.length)} in the catalog</dd>` : ''}</dl></div></div>
${p.ties.length ? `<h2 class="sec">Who ${esc(p.name)} knows</h2>${cards(p.ties, t => pics.who(t.to.slug) || (t.ep && pics.scene(t.ep)) || { ...pics.who(p.slug), tag: p.name }, t => `<h3><a href="../${t.to.slug}/">${esc(t.to.name)}</a></h3><p>${esc(t.text)}${t.ep ? ` <a href="../../episodes/${t.ep.slug}/">${t.ep.code}</a>` : ''}</p>`)}` : ''}
${some.length ? `<h2 class="sec">${told.length > some.length ? 'Some cutaways' : 'Cutaways'} ${esc(p.name)} set up</h2>${cards(some, cutPic, c => cutItem(c))}` : ''}
<div class="turn"><a href="../">All characters</a><a href="../../#map/${p.slug}">See the map of who knows whom</a></div></div>` }));
}
files.set('characters/index.html', shell({ up: '../', path: 'characters/', title: `Family Guy Characters: ${people.length} Files, from Peter to the Side Characters`, about: `${people.length} Family Guy characters, with their history, who they know, who voices them, and the cutaways they set up.`,
  data: [crumbs([['Family Guy Study Guide', SITE], ['Characters', SITE + 'characters/']])],
  main: `<div class="top"><div><h1>Family Guy characters</h1><p>${people.length} files, from the Griffins to people you forgot existed.</p></div></div>
<div class="body">${cards(people, p => { const q = pics.who(p.slug); return q ? { ...q, tag: '' } : sceneFor(p); }, p => `<h3><a href="${p.slug}/">${esc(p.name)}</a></h3><p>${esc(p.role)}</p>`)}</div>` }));

// ---- references ----
const epLink = (x, up) => `<a href="${up}episodes/${x.slug}/">${x.code}, ${esc(x.title)}</a>`, more = new Set();
const page = (path, o) => { more.add(path); const up = '../'.repeat(path.split('/').length - 1); files.set(path + 'index.html', shell({ up, path, ...o, data: [...(o.data || []), crumbs([['Family Guy Study Guide', SITE], ...o.trail.map(([n, q]) => [n, SITE + q])])] })); };
const paged = topicsOf => [...topicsOf].filter(t => t.page).sort((a, b) => b.all.length - a.all.length || a.name.localeCompare(b.name));
const hot = paged(topics.values()), KINDS = { TV: 'TV shows', Movies: 'Movies', Music: 'Music', 'Brands & games': 'Brands and games', 'Books & stage': 'Books and stage', 'History & news': 'History and news', Places: 'Places', Sports: 'Sports', People: 'Real people' };
const kindSlug = t => 'kind-' + slug(t), refsIn = t => eps.flatMap(x => x.refs.filter(q => q.type === t).map(q => ({ ...q, ep: x }))), allRefs = eps.reduce((a, x) => a + x.refs.length, 0);
for (const t of hot) { const kin = hot.filter(q => q !== t && q.type === t.type).slice(0, 12), n = t.all.length;
  page(`references/${t.slug}/`, { title: `Family Guy ${t.name} References: All ${n} We Have Found`, about: short(`Every ${t.name} reference and joke we have found in Family Guy, ${n} in all, with the episode for each. ${t.all[0].text}`, 158), trail: [['References', 'references/'], [t.name, `references/${t.slug}/`]],
    main: `<div class="top"><div><span class="code">${esc(KINDS[t.type] || t.type)}</span><h1>${esc(t.name)} references in Family Guy</h1><p>${n} so far, in the order they aired. The first is in ${epLink(t.all[0].ep, '../../')}.</p></div></div>
<div class="body">${cards(t.all, (q, u) => q.cut ? cutPic(q.cut, u) : refPic(q.ep, q, u), q => `<h3>${q.cut ? `<a href="../../cutaways/${q.cut.slug}/">${esc(q.title)}</a>` : esc(q.ep.title)}</h3><p>${esc(q.text)}</p><p class="meta">${q.cut ? 'Cutaway from ' : ''}${epLink(q.ep, '../../')}</p>`)}
${kin.length ? `<h2 class="sec">More ${esc((KINDS[t.type] || t.type).toLowerCase().replace('tv', 'TV'))} the show jokes about</h2><ul class="names">${kin.map(q => `<li><a href="../${q.slug}/">${esc(q.name)}</a> <span class="meta">${q.all.length}</span></li>`).join('')}</ul>` : ''}</div>` }); }
for (const [t, name] of Object.entries(KINDS)) { const l = refsIn(t), by = new Map(); for (const q of l) { const k = slug(q.title); by.has(k) ? by.get(k).push(q) : by.set(k, [q]); } const sorted = [...by.values()].sort((a, b) => a[0].title.replace(/^(the|a) /i, '').localeCompare(b[0].title.replace(/^(the|a) /i, '')));
  const low = name.toLowerCase().replace('tv', 'TV'), path = `references/${kindSlug(t)}/`;
  page(path, { title: `Family Guy References: ${name}, A to Z`, about: `${count(l.length)} Family Guy references to ${low}, listed A to Z with the episodes they are in.`, trail: [['References', 'references/'], [name, path]],
    main: `<div class="top"><div><h1>Family Guy references: ${esc(low)}</h1><p>${count(l.length)} references to ${count(by.size)} different ${t === 'Music' ? 'songs and acts' : t === 'History & news' ? 'events' : t === 'People' ? 'people. These are the show\'s jokes, not facts about anyone' : low}, A to Z.</p></div></div>
<div class="body"><ul class="names">${sorted.map(g => `<li>${topicLink(g[0].title, '../../')} <span class="meta">${[...new Set(g.map(q => q.ep))].slice(0, 6).map(x => `<a href="../../episodes/${x.slug}/">${x.code}</a>`).join(', ')}</span></li>`).join('\n')}</ul></div>` }); }
page('references/', { title: `Family Guy References: ${count(allRefs)} Movies, Shows, Songs, and More`, about: `What was that a reference to? ${count(allRefs)} Family Guy references explained, from Star Wars and The Simpsons to one-second jokes, with the episode for each.`, trail: [['References', 'references/']],
  main: `<div class="top"><div><h1>Family Guy references</h1><p>${count(allRefs)} of them, explained. Pick what the show was joking about, or <a href="../">describe the joke</a> to find it.</p></div></div>
<div class="body"><h2>What Family Guy references most</h2><ul class="names">${hot.map(t => `<li><a href="${t.slug}/">${esc(t.name)}</a> <span class="meta">${t.all.length}</span></li>`).join('')}</ul>
<h2 class="sec">By kind</h2><ul class="names">${Object.entries(KINDS).map(([t, n]) => `<li><a href="${kindSlug(t)}/">${esc(n)}</a> <span class="meta">${count(refsIn(t).length)}</span></li>`).join('')}</ul></div>` });

// ---- lore ----
const LORE = { 'Contradictions and retcons': 'Where the show contradicts itself or quietly rewrites its own past.', 'Time travel and other universes': 'Road trips through time, other universes, and what they broke.', 'Deaths and returns': 'Who died, who came back, and how the show explained it.', 'Banned, cut, and changed': 'Scenes that were pulled, trimmed, or reworded.', 'Quahog history': 'How the town came to be, true or not.', 'Callbacks across seasons': 'Jokes that pay off years later.', 'Hidden details': 'Signs, backgrounds, and one-frame gags.', 'Places and things': 'The spots and objects that keep turning up.', 'Behind the scenes': 'Who made it, who voiced it, and what changed on the way.', 'Small facts': 'The little things only a rewatch turns up.' };
const loreItem = (x, up) => `<h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>${x.eps.length ? `<p class="meta">${x.eps.slice(0, 5).map(e => epLink(e, up)).join('; ')}</p>` : ''}`, EACH = 200;
const cats = Object.keys(LORE).map(c => [c, lore.filter(x => x.cat === c)]); if (cats.reduce((a, c) => a + c[1].length, 0) !== lore.length) throw new Error('a kind of lore has no page');
for (const [c, l] of cats) { const n = Math.ceil(l.length / EACH), at0 = `lore/${slug(c)}/`;
  for (let i = 0; i < n; i++) { const path = i ? `${at0}${i + 1}/` : at0, up = i ? '../../../' : '../../', to = k => (i ? '../' : '') + (k ? `${k + 1}/` : '') || './', l2 = l.slice(i * EACH, (i + 1) * EACH);
    page(path, { title: `Family Guy Lore: ${c}${i ? `, Page ${i + 1}` : ''}`, about: short(`${LORE[c]} ${count(l.length)} pieces of Family Guy lore${i ? `, page ${i + 1} of ${n}` : ''}, including "${l2[0].title}" and "${l2[1].title}."`, 158), trail: [['Lore', 'lore/'], [c, at0]],
      main: `<div class="top"><div><span class="code">Family Guy lore</span><h1>${esc(c)}</h1><p>${esc(LORE[c])} ${count(l.length)} entries${n > 1 ? `, page ${i + 1} of ${n}` : ''}.</p>${n > 1 ? `<nav class="jump" aria-label="Pages">${Array.from({ length: n }, (_, k) => `<a href="${to(k)}"${k === i ? ' aria-current="page"' : ''}>${k + 1}</a>`).join('')}</nav>` : ''}</div></div>
<div class="body">${cards(l2, (x, u) => pics.lore(x, u), x => loreItem(x, up))}<div class="turn">${i ? `<a href="${to(i - 1)}">Previous page</a>` : `<a href="../">All the lore</a>`}${i < n - 1 ? `<a href="${to(i + 1)}">Next page</a>` : ''}</div></div>` }); } }
page('lore/', { title: `Family Guy Lore: ${count(lore.length)} Hidden Details, Retcons, and Secrets`, about: `Deep Family Guy lore: ${count(lore.length)} entries on contradictions, deaths, time travel, banned scenes, callbacks, and hidden details, with the episode for each.`, trail: [['Lore', 'lore/']],
  main: `<div class="top"><div><h1>Family Guy lore</h1><p>${count(lore.length)} entries on what the show changed, hid, contradicted, or hoped you forgot.</p></div></div>
<div class="body">${cats.map(([c, l], i) => `<h2${i ? ' class="sec"' : ''}><a href="${slug(c)}/">${esc(c)}</a></h2><p>${esc(LORE[c])}</p>${cards(l.slice(0, 4), (x, u) => pics.lore(x, u), x => loreItem(x, '../'))}<p><a href="${slug(c)}/">All ${count(l.length)}</a></p>`).join('\n')}</div>` });

// ---- storylines ----
const arcPic = a => { const b = a.beats.find(b => b.pic); return b ? pics.clip(clipOf(b.pic)) : pics.who(a.who[0]) || pics.scene(on(a.beats[0])); }, arcCard = (l, up) => cards(l, arcPic, a => `<h3><a href="${up}${a.id}/">${esc(a.name)}</a></h3><p>${esc(a.hook)}</p>`);
D.ARCS.forEach((a, i) => { const path = `storylines/${a.id}/`, n = new Set(a.beats.map(b => b.ep)).size, next = D.ARCS[(i + 1) % D.ARCS.length];
  page(path, { title: `${a.name}: A Family Guy Storyline in ${n} Episodes`, about: short(`${a.hook} The whole Family Guy storyline in order, from "${on(a.beats[0]).title}" to "${on(a.beats.at(-1)).title}."`, 158), image: arcPic(a).src, trail: [['Storylines', 'storylines/'], [a.name, path]],
    main: `<div class="top"><div><span class="code">Family Guy storyline</span><h1>${esc(a.name)}</h1><p>${esc(a.hook)}</p><p class="meta">${n} episodes, season ${on(a.beats[0]).s} to season ${on(a.beats.at(-1)).s}.</p><div class="row do"><a class="btn go" href="../../#story/${a.id}">Follow it on the big map</a></div></div></div>
<div class="body picks"><h2>The story so far</h2>${cards(a.beats, beatPic, b => `<h3>${esc(b.name)}</h3><p>${esc(b.say)}</p><p class="meta">${epLink(on(b), '../../')}</p>`)}
${a.threads.length ? `<h2>Crosses paths with</h2>${cards(a.threads, t => arcPic(arcs.get(t.id)), t => `<h3><a href="../${t.id}/">${esc(arcs.get(t.id).name)}</a></h3><p>${esc(t.why)}.</p>`)}` : ''}
<div class="turn"><a href="../">All storylines</a><a href="../${next.id}/">Next: ${esc(next.name)}</a></div></div>` }); });
page('storylines/', { title: `Family Guy Storylines: ${D.ARCS.length} Running Plots, Start to Finish`, about: `The long stories inside Family Guy, episode by episode: Stewie's time machine, the chicken fights, Meg, James Woods, Brian's novel, and ${D.ARCS.length - 5} more.`, trail: [['Storylines', 'storylines/']],
  main: `<div class="top"><div><h1>Family Guy storylines</h1><p>${D.ARCS.length} stories that run through the whole show. Pick one and follow it from episode to episode, or <a href="../#story">see how they all tie together</a>.</p></div></div>
<div class="body">${arcCard(D.ARCS, '')}</div>` });

// ---- clips ----
const clipTile = (c, up) => { const x = c[3] && at.get(c[3].replace('x', '|')), names = (c[4] || '').split(';'), cut = x?.cuts.find(q => names.includes(q.title));
  return `<li><div class="clip" data-clip="${c[1]}"><img src="https://media.giphy.com/media/${c[1]}/480w_s.jpg" alt="${esc(c[2])}" loading="lazy"><button aria-label="Play: ${esc(c[2])}"></button></div><p>${cut ? `<a href="${up}cutaways/${cut.slug}/">${esc(c[2])}</a>` : esc(c[2])}</p>${x ? `<p class="meta">${epLink(x, up)}</p>` : ''}</li>`; };
const tiles = (l, up) => `<ul class="shots wide">${l.map(c => clipTile(c, up)).join('\n')}</ul>`;
const via = '<p class="via">Clips play from <a href="https://giphy.com/family-guy">Family Guy\'s verified GIPHY account</a> and FOX TV\'s. They are short and have no sound.</p>', groups = people.map(p => [p, D.CLIPS.filter(c => c[0] === p.slug)]).filter(g => g[1].length), big = groups.filter(g => g[1].length > 9), few = D.CLIPS.filter(c => !big.some(g => g[0].slug === c[0]));
for (const [p, l] of big) { const path = `clips/${p.slug}/`; page(path, { title: `${p.name} Clips: ${l.length} Family Guy Moments`, about: short(`${l.length} official Family Guy clips of ${p.name}, most with the episode they come from. Including: ${l[0][2]}.`, 158), image: `https://media.giphy.com/media/${l[0][1]}/480w_s.jpg`, trail: [['Clips', 'clips/'], [p.name, path]],
  main: `<div class="top"><div><span class="code">Family Guy clips</span><h1>${esc(p.name)} clips</h1><p>${l.length} official clips. Click one to play it, or read <a href="../../characters/${p.slug}/">the file on ${esc(p.name)}</a>.</p></div></div>\n<div class="body">${tiles(l, '../../')}${via}</div>${PLAY}` }); }
page('clips/', { title: `Family Guy Clips: ${D.CLIPS.length} Official Clips by Character and Episode`, about: `${D.CLIPS.length} official Family Guy clips, sorted by character, with the episode most of them come from. Peter, Stewie, Brian, Quagmire, and more.`, image: `https://media.giphy.com/media/${big[0][1][0][1]}/480w_s.jpg`, trail: [['Clips', 'clips/']],
  main: `<div class="top"><div><h1>Family Guy clips</h1><p>${D.CLIPS.length} official clips, by character. Click one to play it, or <a href="../">describe the moment</a> you are looking for.</p></div></div>
<div class="body">${big.map(([p, l], i) => `<h2${i ? ' class="sec"' : ''}><a href="${p.slug}/">${esc(p.name)} clips</a></h2>${tiles(l.slice(0, 6), '../')}<p><a href="${p.slug}/">All ${l.length} ${esc(p.name)} clips</a></p>`).join('\n')}<h2 class="sec">Everyone else</h2>${tiles(few, '../')}${via}</div>${PLAY}` });

// ---- longer scenes on the show's official YouTube channels ----
const vidPage = l => l.length ? tubes(l, '../../') : '', perSeason = seasons.map(s => [s, D.VIDEOS.filter(v => v[2]?.startsWith(s + 'x'))]).filter(q => q[1].length), mixes = D.VIDEOS.filter(v => !v[2]);
const vidJump = (up, on) => `<nav class="jump" aria-label="Seasons">${perSeason.map(([s]) => `<a href="${up}season-${s}/"${s === on ? ' aria-current="page"' : ''}>${s}</a>`).join('')}</nav>`;
for (const [s, l] of perSeason) { const path = `videos/season-${s}/`, by = eps.filter(x => x.s === s).map(x => [x, videosIn(x)]).filter(q => q[1].length);
  page(path, { title: `Family Guy Season ${s} Videos: ${plural(l.length, 'Official Scene')}`, about: short(`Watch ${plural(l.length, 'official scene')} from season ${s} of Family Guy, with sound, sorted by episode. Including "${l[0][1]}."`, 158), image: thumb(l[0]), trail: [['Videos', 'videos/'], [`Season ${s}`, path]],
    main: `<div class="top"><div><span class="code">Family Guy videos</span><h1>Season ${s} videos</h1><p>${plural(l.length, 'official scene')} with sound, in the order the episodes aired.</p>${vidJump('../', s)}</div></div>
<div class="body">${by.map(([x, q], i) => `<h2${i ? ' class="sec"' : ''}><a href="../../episodes/${x.slug}/">${esc(x.title)}</a></h2><p>${esc(short(x.about, 180))}</p>${tubes(q, '../../', true)}`).join('\n')}${TUBE_NOTE}</div>` }); }
page('videos/', { title: `Family Guy Videos: ${D.VIDEOS.length} Official Scenes With Sound`, about: `${D.VIDEOS.length} official Family Guy videos in one place: ${mixes.length} compilations and extras, plus scenes sorted by season and episode. All from the show's own YouTube channels.`, image: thumb(mixes[0]), trail: [['Videos', 'videos/']],
  main: `<div class="top"><div><h1>Family Guy videos</h1><p>${D.VIDEOS.length} official scenes with sound. Pick a season, or scroll down for the compilations. Looking for something short? Try the <a href="../clips/">silent clips</a>.</p>${vidJump('')}</div></div>
<div class="body"><h2>Compilations and extras</h2>${tubes(mixes, '../')}
${[...perSeason].reverse().map(([s, l]) => `<h2 class="sec"><a href="season-${s}/">Season ${s} videos</a></h2>${tubes(spread(l, 3), '../')}<p><a href="season-${s}/">${l.length > 3 ? `All ${l.length} from season ${s}` : `Season ${s}, by episode`}</a></p>`).join('\n')}${TUBE_NOTE}</div>` });

// ---- running gags ----
const GAG = { gag: ['Running gags', 'Jokes the show keeps coming back to.'], who: ['Characters who keep turning up', 'People, animals, and one ostrich who drop in for a joke and leave.'], theme: ['Recurring themes', 'Ideas that run through the whole show.'], spoof: ['Things it keeps spoofing', 'The movies, shows, and shorts it cannot leave alone.'] };
const gagPic = (g, q, u) => { const own = shot(q.ep, g.name); if (own) return pics.clip(own, '', true); const w = pics.whoIn(g.name) || pics.whoIn(q.note); return (w && pics.who(w, g.name + q.ep.title, q.ep, u)) || pics.scene(q.ep) || pics.any(g.name); };
const gagLead = g => { const q = g.at.find(q => shot(q.ep, g.name)); if (q) return pics.clip(shot(q.ep, g.name), '', true); const r = pics.ref(g.name) || gagPic(g, g.at[0], new Set()); return { ...r, tag: r.tag === 'From this episode' ? '' : r.tag }; }, gagCard = (l, up) => cards(l, gagLead, g => `<h3><a href="${up}${g.slug}/">${esc(g.name)}</a></h3><p>${esc(g.about)}</p><p class="meta">${plural(g.at.length, 'episode')} listed</p>`);
gags.forEach((g, i) => { const path = `gags/${g.slug}/`, next = gags[(i + 1) % gags.length], kin = gags.filter(q => q !== g).map(q => [q, q.at.filter(a => g.at.some(b => b.ep === a.ep)).length]).filter(q => q[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 4).map(q => q[0]);
  page(path, { title: `${g.name} in Family Guy: ${plural(g.at.length, 'Episode')}, in Order`, about: short(`${g.about} See ${g.at.length} episodes where it happens in Family Guy, from "${g.at[0].ep.title}" on.`, 158), image: gagLead(g).src, trail: [['Running gags', 'gags/'], [g.name, path]],
    main: `<div class="top"><div><span class="code">${GAG[g.kind][0]}</span><h1>${esc(g.name)}</h1><p>${esc(g.about)}</p><p class="meta">${plural(g.at.length, 'episode')} listed, from season ${g.at[0].ep.s} to season ${g.at.at(-1).ep.s}. There may be more.</p><div class="row do"><a class="btn go" href="../../#gags/${i}">See it on the gag map</a></div></div></div>
<div class="body"><h2>Every time we have listed</h2>${cards(g.at, (q, u) => gagPic(g, q, u), q => `<h3>${esc(q.ep.title)}</h3><p>${esc(q.note)}.</p><p class="meta">${epLink(q.ep, '../../')}</p>`)}
${kin.length ? `<h2 class="sec">Often in the same episodes</h2>${gagCard(kin, '../')}` : ''}<div class="turn"><a href="../">All running gags</a><a href="../${next.slug}/">Next: ${esc(next.name)}</a></div></div>` }); });
page('gags/', { title: `Family Guy Running Gags: ${gags.length} Recurring Jokes and Every Episode`, about: `${gags.length} Family Guy running gags, recurring characters, and themes, each with the episodes it appears in and what happens every time.`, trail: [['Running gags', 'gags/']],
  main: `<div class="top"><div><h1>Family Guy running gags</h1><p>${gags.length} jokes, visitors, and themes that keep coming back, with the episodes for each. You can also <a href="../#gags">see them all on one map</a>.</p></div></div>
<div class="body">${Object.entries(GAG).map(([k, [name, say]], i) => `<h2${i ? ' class="sec"' : ''}>${name}</h2><p>${say}</p>${gagCard(gags.filter(g => g.kind === k), '')}`).join('\n')}</div>` });

// ---- places in Quahog ----
const allClips = new Map([...D.CLIPS, ...D.PLACE_CLIPS].map(c => [c[1], c])), entryAt = new Map();
for (const x of eps) for (const [l, make] of [[x.cuts, c => ({ cut: c })], [x.refs, q => ({ ref: q })], [x.lore, q => ({ lore: q })]]) for (const q of l) { const k = `${x.key}|${q.title}`; if (!entryAt.has(k)) entryAt.set(k, { ep: x, title: q.title, text: q.text, ...make(q) }); }
const spots = D.PLACES.map(p => ({ ...p, clips: [...new Set(p.rooms.flatMap(r => r.clips.split(' ').filter(Boolean)))].map(id => allClips.get(id)), scenes: [...new Set(p.rooms.flatMap(r => r.stills.split(' ').filter(Boolean)))].map(k => eps.find(x => x.key === k)), notes: [...new Set(p.rooms.flatMap(r => r.notes))].map(k => entryAt.get(k)).filter(Boolean) }));
const spotPic = (p, u) => { const c = p.clips.find(c => !u?.has(c[1])); if (c) { u?.add(c[1]); return { ...pics.clip(c), alt: c[2] }; } return spotPic0(p); }, spotPic0 = p => p.clips.length ? { ...pics.clip(p.clips[0]), alt: p.clips[0][2] } : p.scenes.length ? { ...pics.scene(p.scenes[0]), tag: '' } : p.videos ? { src: thumb(p.videos[0]), alt: p.videos[0][1] } : pics.any(p.name);
spots.forEach((p, i) => { const path = `places/${p.slug}/`, next = spots[(i + 1) % spots.length], has = [p.clips.length && plural(p.clips.length, 'clip'), p.videos?.length && plural(p.videos.length, 'longer scene'), p.notes.length && plural(p.notes.length, 'story', 'stories')].filter(Boolean).join(', ');
  page(path, { title: `${p.name} (Family Guy): Clips, Scenes, and Stories`, about: short(`${p.name} in Quahog, from Family Guy. ${p.say}`, 158), image: spotPic(p).src, trail: [['Places', 'places/'], [p.name, path]],
    main: `<div class="top"><div><span class="code">Places in Quahog</span><h1>${esc(p.name)}</h1><p>${esc(p.say)}</p>${has ? `<p class="meta">${has}.</p>` : ''}<div class="row do"><a class="btn go" href="../../#town/${p.slug}">Find it on the town map</a></div></div></div>
<div class="body picks">${p.videos?.length ? `<h2>Longer scenes here</h2>${tubes(p.videos.map(([id, say, code, from]) => [id, say, code, '', from]), '../../')}${TUBE_NOTE}` : ''}${p.clips.length ? `<h2>Clips from here</h2>${tiles(p.clips, '../../')}` : ''}${p.scenes.length ? `<h2>Episodes with a scene here</h2>${cards(p.scenes, x => pics.scene(x), x => `<h3>${epLink(x, '../../')}</h3><p>${esc(short(x.about, 130))}</p>`)}` : ''}${p.eps ? `<h2>Episodes that come here</h2><p>These photos are from the episodes, but not from this place.</p>${cards(p.eps.map(l => { const [k, say] = l.split('|'); return [eps.find(x => x.key === k), say]; }), ([x]) => pics.scene(x), ([x, say]) => `<h3>${epLink(x, '../../')}</h3><p>${esc(say)}.</p>`)}` : ''}${p.notes.length ? `<h2>Stories from here</h2>${cards(p.notes, (q, u) => q.cut ? cutPic(q.cut, u) : q.ref ? refPic(q.ep, q.ref, u) : pics.lore(q.lore, u), q => `<h3>${q.cut ? `<a href="../../cutaways/${q.cut.slug}/">${esc(q.title)}</a>` : esc(q.title)}</h3><p>${esc(q.text)}</p><p class="meta">${epLink(q.ep, '../../')}</p>`)}` : ''}
<div class="turn"><a href="../">All places</a><a href="../${next.slug}/">Next: ${esc(next.name)}</a></div></div>${PLAY}` }); });
// places without a spot on the town map: # slug|name|kind|where|first episode, > intro, - fact|episodes, = code|title of an entry about it
const further = lines(D.SPOTS_RAW).reduce((a, l) => { const t = l.slice(2); if (l[0] === '#') { const [slug, name, kind, where, first] = t.split('|'); a.push({ slug, name, kind, where, first, facts: [], notes: [] }); } else { const p = a.at(-1); if (l[0] === '>') p.say = t; else if (l[0] === '*') p.clips = t.split(' ').map(id => allClips.get(id)); else if (l[0] === '+') (p.videos ||= []).push(t.split('|')); else if (l[0] === '-') { const [text, codes] = t.split('|'); p.facts.push({ text, eps: codes.split(',').map(c => eps.find(x => x.key === c.trim())).filter(Boolean) }); } else { const q = entryAt.get(t); if (q) p.notes.push(q); } } return a; }, []);
const furtherPic = (p, u) => { const l = [eps.find(x => x.key === p.first), ...p.facts.flatMap(f => f.eps)].filter(Boolean), x = l.find(x => pics.scene(x) && !u?.has(x)); if (x) { u?.add(x); return { ...pics.scene(x), tag: `From ${x.title}` }; } return pics.any(p.name); };
further.forEach((p, i) => { const path = `places/${p.slug}/`, next = further[(i + 1) % further.length];
  page(path, { title: `${p.name} (Family Guy): What Happens There`, about: short(`${p.name}, a place in Family Guy (${p.where}). ${p.say}`, 158), image: furtherPic(p).src, trail: [['Places', 'places/'], [p.name, path]],
    main: `<div class="top"><div><span class="code">${esc(p.kind)}, ${esc(p.where)}</span><h1>${esc(p.name)}</h1><p>${esc(p.say)}</p><div class="row do"><a class="btn go" href="../../#town/${p.slug}">Find it on the town map</a></div></div></div>
<div class="body picks">${p.videos ? `<h2>Longer scenes here</h2>${tubes(p.videos, '../../')}${TUBE_NOTE}` : ''}${p.clips ? `<h2>Clips from here</h2>${tiles(p.clips, '../../')}` : ''}<h2>What happens there</h2>${cards(p.facts, (f, u) => { const x = f.eps.find(x => pics.scene(x) && !u.has(x)); if (x) { u.add(x); return { ...pics.scene(x), tag: `From ${x.title}` }; } return f.eps[0] ? pics.refer(f.eps[0], '', f.text, u) : furtherPic(p); }, f => `<p>${esc(f.text)}</p>${f.eps.length ? `<p class="meta">${f.eps.map(x => epLink(x, '../../')).join(', ')}</p>` : ''}`)}${p.notes.length ? `<h2>Also in our catalog</h2>${cards(p.notes, (q, u) => q.cut ? cutPic(q.cut, u) : q.ref ? refPic(q.ep, q.ref, u) : pics.scene(q.ep) || pics.any(q.title), q => `<h3>${esc(q.title)}</h3><p>${esc(q.text)}</p><p class="meta">${epLink(q.ep, '../../')}</p>`)}` : ''}
<div class="turn"><a href="../">All places</a><a href="../${next.slug}/">Next: ${esc(next.name)}</a></div></div>${PLAY}` }); });
page('places/', { title: `Family Guy Places: ${spots.length + further.length} Locations in Quahog and Beyond`, about: `${spots.length + further.length} Family Guy places, from the Griffin house and the Drunken Clam to the Pawtucket Brewery, with clips, scenes, and stories from each.`, trail: [['Places', 'places/']],
  main: `<div class="top"><div><h1>Places in Quahog</h1><p>${spots.length + further.length} spots in town and beyond, with what happened at each. Visit them all on the <a href="../#town">town map</a>, or <a href="../game/">drive there yourself</a>.</p></div></div>
<div class="body">${cards(spots, spotPic, p => `<h3><a href="${p.slug}/">${esc(p.name)}</a></h3><p>${esc(short(p.say, 150))}</p>`)}${further.length ? `<h2 class="sec">More places</h2>${cards(further, furtherPic, p => `<h3><a href="${p.slug}/">${esc(p.name)}</a></h3><p>${esc(short(p.say, 150))}</p><p class="meta">${esc(p.kind)}, ${esc(p.where)}</p>`)}` : ''}</div>` });

// ---- seasons ----
const seasonPath = s => `episodes/season-${s}/`, tops = (l, n) => { const m = new Map(); for (const k of l) m.set(k, (m.get(k) || 0) + 1); return [...m].filter(q => q[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, n); };
seasons.forEach((s, i) => { const l = eps.filter(x => x.s === s), reg = l.filter(x => x.e), sum = k => l.reduce((a, x) => a + x[k].length, 0), path = seasonPath(s), v = D.VIDEOS.filter(v => v[2]?.startsWith(s + 'x')), ref = tops(l.flatMap(x => [...x.refs.filter(q => q.type !== 'People').map(q => slug(q.title)), ...x.cuts.filter(c => c.ref).map(c => slug(c.ref))]), 12).map(([k, n]) => [topics.get(k), n]).filter(q => q[0]), g = gags.map(g => [g, g.at.filter(q => q.ep.s === s)]).filter(q => q[1].length > 1).sort((a, b) => b[1].length - a[1].length).slice(0, 8), arc = D.ARCS.map(a => [a, a.beats.filter(b => on(b).s === s)]).filter(q => q[1].length).slice(0, 12);
  page(path, { title: `Family Guy Season ${s}: Episodes, Cutaways, and References`, about: short(`Family Guy season ${s}: all ${reg.length} episodes with ${sum('cuts')} cutaways, ${sum('refs')} references, and ${sum('lore')} pieces of lore, from "${reg[0].title}" to "${reg.at(-1).title}."`, 158), image: still(l.find(x => still(x, 'a')) || l[0], 'original_untouched'), trail: [['Episodes', 'episodes/'], [`Season ${s}`, path]],
    main: `<div class="top"><div><span class="code">${day(reg[0].date)} to ${day(reg.at(-1).date)}</span><h1>Family Guy season ${s}</h1><p>${plural(reg.length, 'episode')}${l.length > reg.length ? ` and ${plural(l.length - reg.length, 'special')}` : ''}, with ${count(sum('cuts'))} cutaways, ${count(sum('refs'))} references, and ${count(sum('lore'))} pieces of lore.</p><nav class="jump" aria-label="Seasons">${seasons.map(q => `<a href="../season-${q}/"${q === s ? ' aria-current="page"' : ''}>${q}</a>`).join('')}</nav></div></div>
<div class="body picks"><h2>Episodes</h2>${cards(l, x => ({ ...(pics.scene(x) || pics.who(pics.whoIn(x.about) || 'peter', x.title)), tag: x.code }), x => `<h3><a href="../${x.slug}/">${esc(x.title)}</a></h3><p>${esc(x.about)}</p><p class="meta">${day(x.date)}${x.writer ? `, by ${esc(x.writer)}` : ''}</p>`)}
${v.length ? `<h2>Watch some of it</h2>${tubes(spread(v, 6), '../../')}${v.length > 6 ? `<p><a href="../../videos/season-${s}/">All ${v.length} season ${s} videos</a></p>` : ''}${TUBE_NOTE}` : ''}
${g.length ? `<h2>Gags that kept coming back</h2>${cards(g, ([g, q], u) => gagPic(g, q[0], u), ([g, q]) => `<h3><a href="../../gags/${g.slug}/">${esc(g.name)}</a></h3><p>${q.map(a => `${esc(a.note)} (<a href="../${a.ep.slug}/">${a.ep.code}</a>).`).join(' ')}</p>`)}` : ''}
${arc.length ? `<h2>Long stories this season</h2>${cards(arc, ([, b]) => beatPic(b[0]), ([a, b]) => `<h3><a href="../../storylines/${a.id}/">${esc(a.name)}</a></h3><p>${esc(b[0].say)}</p><p class="meta">${epLink(on(b[0]), '../../')}</p>`)}` : ''}
${ref.length ? `<h2>What it joked about most</h2><ul class="names">${ref.map(([t, n]) => `<li>${topicLink(t.name, '../../')} <span class="meta">${n} times</span></li>`).join('')}</ul>` : ''}
<div class="turn">${i ? `<a href="../season-${seasons[i - 1]}/">Season ${seasons[i - 1]}</a>` : '<span></span>'}${sum('cuts') ? `<a href="../../cutaways/season-${s}/">All season ${s} cutaways</a>` : ''}${seasons[i + 1] ? `<a href="../season-${seasons[i + 1]}/">Season ${seasons[i + 1]}</a>` : ''}</div></div>` }); });

// ---- writers ----
const wrote = new Map(); for (const x of eps) for (const n of new Set((x.writer || '').split(/, | & | and /).map(n => n.trim()).filter(Boolean))) wrote.has(n) ? wrote.get(n).push(x) : wrote.set(n, [x]);
const pens = [...wrote].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0])), epCard = (l, up) => cards(l, x => ({ ...(pics.scene(x) || pics.who(pics.whoIn(x.about) || 'peter', x.title)), tag: x.code }), x => `<h3><a href="${up}episodes/${x.slug}/">${esc(x.title)}</a></h3><p>${esc(x.about)}</p><p class="meta">${day(x.date)}</p>`);
for (const [n, l] of pens.filter(q => q[1].length > 2)) { const path = `writers/${slug(n)}/`, c = l.reduce((a, x) => a + x.cuts.length, 0), most = [...l].sort((a, b) => b.cuts.length - a.cuts.length)[0];
  page(path, { title: `Family Guy Episodes Written by ${n}: All ${l.length}`, about: short(`The ${l.length} Family Guy episodes credited to ${n}, in order, from "${l[0].title}" to "${l.at(-1).title}," with the plot of each.`, 158), image: still(l[0], 'original_untouched'), trail: [['Writers', 'writers/'], [n, path]],
    main: `<div class="top"><div><span class="code">Family Guy writers</span><h1>Episodes written by ${esc(n)}</h1><p>${l.length} credited episodes, from season ${l[0].s} to season ${l.at(-1).s}, with ${count(c)} cutaways in our catalog.${most.cuts.length > 5 ? ` The most are in ${epLink(most, '../../')}, with ${most.cuts.length}.` : ''}</p></div></div>
<div class="body">${epCard(l, '../../')}<div class="turn"><a href="../">All writers</a></div></div>` }); }
// ---- canon ----
const canon = D.readCanon(c => at.get(c.replace('x', '|'))), CKIND = D.CANON_KIND, facts = canon.sections.reduce((n, s) => n + s.items.length, 0);
const factItem = (x, up) => `<h3>${esc(x.title)}</h3><p>${esc(x.text)}</p><p class="meta">${x.eps.map(e => epLink(e, up)).join('; ')}</p>`;
const clash = (c, up, used) => { const side = (label, s) => `<div class="said"><div class="shot">${picture({ ...(pics.moment(s.ep, used) || pics.any(s.text)), exact: false, tag: label })}</div><p>${esc(s.text)}</p><p class="meta">${epLink(s.ep, up)}</p></div>`;
  return `<article class="clash" id="${c.slug}"><h2>${esc(c.title)} <span class="ck">${CKIND[c.kind]}</span></h2><div class="sides">${side('First', c.first)}${side('Later', c.later)}</div>${c.more.length ? `<ul class="also">${c.more.map(m => `<li>${esc(m.text)} <span class="meta">${epLink(m.ep, up)}</span></li>`).join('')}</ul>` : ''}<p class="now"><b>Where it stands</b> ${esc(c.now)}</p></article>`; };
page('canon/conflicts/', { title: `Family Guy Continuity Errors and Retcons: ${canon.clashes.length} Canon Conflicts`, about: short(`${canon.clashes.length} times Family Guy contradicted itself: what it said first, what it said later, and which version stuck, with the episode for each.`, 158), trail: [['Canon', 'canon/'], ['Conflicts', 'canon/conflicts/']],
  main: `<div class="top"><div><span class="code">Family Guy canon</span><h1>Conflicts in the canon</h1><p>${canon.clashes.length} times the show changed its story: what it said first, what it said later, and which one stuck.</p></div></div>
<div class="body"><div class="clashes">${(u => canon.clashes.map(c => clash(c, '../../', u)).join('\n'))(new Set())}</div><div class="turn"><a href="../">All the canon</a><a href="../${canon.sections[0].id}/">Next: ${esc(canon.sections[0].name)}</a></div></div>` });
canon.sections.forEach((s, i) => { const path = `canon/${s.id}/`, next = canon.sections[i + 1];
  page(path, { title: `${s.name}: Family Guy Canon`, about: short(`${s.say} ${s.items.length} facts from the show, with the episode that proves each one.`, 158), trail: [['Canon', 'canon/'], [s.name, path]],
    main: `<div class="top"><div><span class="code">Family Guy canon</span><h1>${esc(s.name)}</h1><p>${esc(s.say)}</p></div></div>
<div class="body"><h2>${plural(s.items.length, 'fact')}</h2>${cards(s.items, (x, u) => pics.lore({ ...x, text: '' }, u), x => factItem(x, '../../'))}<div class="turn"><a href="../">All the canon</a><a href="../${next ? next.id : 'conflicts'}/">Next: ${esc(next ? next.name : 'Conflicts')}</a></div></div>` }); });
page('canon/', { title: `Family Guy Canon: What Is True, and Where the Show Contradicts Itself`, about: `${facts} canon facts about the Griffins, their neighbors, and Quahog, each with its episode, plus ${canon.clashes.length} conflicts in the canon over the years.`, trail: [['Canon', 'canon/']],
  main: `<div class="top"><div><h1>Family Guy canon</h1><p>What is officially true in the show, with the episode that proves it, and the ${canon.clashes.length} places where the show contradicts itself.</p></div></div>
<div class="body"><h2><a href="conflicts/">Conflicts in the canon</a></h2><div class="clashes">${(u => canon.clashes.slice(0, 4).map(c => clash(c, '../', u).replaceAll('h2>', 'h3>')).join('\n'))(new Set())}</div><p><a href="conflicts/">All ${canon.clashes.length} conflicts</a></p>
${canon.sections.map(s => `<h2 class="sec"><a href="${s.id}/">${esc(s.name)}</a></h2><p>${esc(s.say)}</p>${cards(s.items.slice(0, 4), (x, u) => pics.lore({ ...x, text: '' }, u), x => factItem(x, '../'))}<p><a href="${s.id}/">All ${s.items.length}</a></p>`).join('\n')}</div>` });

page('writers/', { title: `Family Guy Writers: Who Wrote Every Episode`, about: `${pens.length} credited Family Guy writers and the episodes each one wrote, starting with ${pens[0][0]}, ${pens[1][0]}, and ${pens[2][0]}.`, trail: [['Writers', 'writers/']],
  main: `<div class="top"><div><h1>Who wrote Family Guy</h1><p>${pens.length} credited writers, and the episodes behind each name.</p></div></div>
<div class="body">${cards(pens.filter(q => q[1].length > 2), ([, l], u) => { const x = l.find(x => pics.scene(x) && !u.has(x)) || l[0]; u.add(x); return { ...(pics.scene(x) || pics.any(x.title)), tag: x.title }; }, ([n, l]) => `<h3><a href="${slug(n)}/">${esc(n)}</a></h3><p>${l.length} episodes, seasons ${l[0].s} to ${l.at(-1).s}</p>`)}
<h2 class="sec">One or two episodes</h2><ul class="names">${pens.filter(q => q[1].length < 3).map(([n, l]) => `<li>${esc(n)} <span class="meta">${l.map(x => `<a href="../episodes/${x.slug}/">${x.code}</a>`).join(', ')}</span></li>`).join('')}</ul></div>` });

// ---- what to watch ----
const guides = lines(D.GUIDES_RAW).reduce((a, l) => { if (l[0] === '#') { const [id, name, say] = l.slice(2).split('|'); a.push({ id, name, say }); } else a.at(-1).eps = l.split(',').map(c => { const x = eps.find(x => x.key === c); if (!x) throw new Error('no episode ' + c); return x; }); return a; }, []);
guides.forEach((g, i) => { const path = `watch/${g.id}/`, next = guides[(i + 1) % guides.length], v = g.eps.flatMap(x => videosIn(x).slice(0, 2)).slice(0, 9);
  page(path, { title: `Family Guy ${g.name}: All ${g.eps.length} We Recommend, in Order`, about: short(`${g.eps.length} Family Guy ${g.name.replace(/^The /, '').toLowerCase().replace('star wars', 'Star Wars').replace('christmas', 'Christmas').replace('halloween', 'Halloween').replace('thanksgiving', 'Thanksgiving')}, in order, with the plot of each. ${g.say}`, 158), image: still(g.eps.find(x => still(x, 'a')) || g.eps[0], 'original_untouched'), trail: [['What to watch', 'watch/'], [g.name, path]],
    main: `<div class="top"><div><span class="code">What to watch</span><h1>${esc(g.name)}</h1><p>${esc(g.say)}</p><p class="meta">${g.eps.length} episodes, in the order they aired.</p></div></div>
<div class="body picks"><h2>The episodes</h2>${epCard(g.eps, '../../')}${v.length ? `<h2>Scenes to start with</h2>${tubes(v, '../../')}${TUBE_NOTE}` : ''}<div class="turn"><a href="../">All lists</a><a href="../${next.id}/">Next: ${esc(next.name)}</a></div></div>` }); });
page('watch/', { title: `What Family Guy Episode to Watch: ${guides.length} Themed Lists`, about: `Family Guy episodes by theme: Christmas, Halloween, "Road to," time travel, Star Wars, courtroom, sports, and more, each list in order with the plots.`, trail: [['What to watch', 'watch/']],
  main: `<div class="top"><div><h1>What to watch</h1><p>${guides.length} lists for when "just put one on" is not enough.</p></div></div>
<div class="body">${cards(guides, (g, u) => { const x = g.eps.find(x => pics.scene(x) && !u.has(x)); u.add(x); return { ...pics.scene(x), tag: x.title }; }, g => `<h3><a href="${g.id}/">${esc(g.name)}</a></h3><p>${esc(g.say)}</p><p class="meta">${g.eps.length} episodes</p>`)}</div>` });

files.set('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ['', 'game/', 'episodes/', 'characters/', 'cutaways/', ...more, ...eps.map(x => `episodes/${x.slug}/`), ...people.map(p => `characters/${p.slug}/`), ...withCuts.map(s => `cutaways/season-${s}/`), ...cuts.filter(c => !isThin(c)).map(c => `cutaways/${c.slug}/`)].map(p => `  <url><loc>${SITE}${p}</loc></url>\n`).join('') + '</urlset>\n');

const same = (f, text) => existsSync(new URL(f, root)) && read(f).replace(/\r\n/g, '\n') === text, old = [...files].filter(([f, t]) => !same(f, t)), extra = [];
for (const [kind, l] of [['episodes', eps], ['cutaways', cuts], ['characters', people]]) {
  if (new Set(l.map(x => x.slug)).size !== l.length) throw new Error(`two ${kind} share an address`);
}
const walk = d => readdirSync(new URL(d, root), { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(d + f.name + '/') : f.name.endsWith('.html') ? [d + f.name] : []);
for (const kind of ['episodes', 'cutaways', 'characters', 'references', 'lore', 'clips', 'storylines', 'canon', 'videos', 'gags', 'places', 'writers', 'watch']) if (existsSync(new URL(kind + '/', root))) for (const q of walk(kind + '/')) if (!files.has(q)) extra.push(q);
if (extra.length) console.log('No longer used:', extra.join(', '));
if (process.argv.includes('--check')) { if (old.length || extra.length) { console.error(`${old.length} pages are out of date. Run: node scripts/pages.mjs`); process.exit(1); } console.log(`${files.size} generated files, all current`); }
else { for (const [f, t] of old) { mkdirSync(new URL('./', new URL(f, root)), { recursive: true }); writeFileSync(new URL(f, root), t); } console.log(`${old.length} written, ${files.size} in all`); }
