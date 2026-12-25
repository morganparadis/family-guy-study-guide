// Chooses the picture for any entry: the clip of that exact moment, else a photo of the thing being joked about, else the
// character it is about, else a scene from its episode. Used by app.js in the browser and by scripts/pages.mjs.
// Every picture says what it shows: { src, alt, tag, credit, film, clip, x, y, z, exact }.
const makePics = ({ clips, videos = [], frames = {}, stills, refPics, people, FACE, PIC }) => {
  const bySlug = new Map(), byEp = new Map(), push = (m, k, v) => m.has(k) ? m.get(k).push(v) : m.set(k, [v]);
  for (const c of clips) { push(bySlug, c[0], c); if (c[3]) push(byEp, c[3], c); }
  const tv = (id, kind) => kind === 'yt' ? `https://i.ytimg.com/vi/${id}.jpg` : `https://static.tvmaze.com/uploads/images/${kind}/${Math.floor(id / 2500)}/${id}.jpg`;
  const ofClip = (c, tag = '', exact = false) => ({ src: `https://media.giphy.com/media/${c[1]}/480w_s.jpg`, alt: c[2], tag, clip: c, exact });
  const key = e => e.key || e.s + 'x' + e.n;
  const scene = (e, size = 'medium_landscape') => { const id = e && stills[key(e)]; return id ? { src: tv(id, size), alt: `Scene from ${e.title}`, tag: 'From this episode' } : null; };
  const ref = name => { const r = name && refPics[name]; if (!r) return null; const [path, wide] = r, file = path.slice(path.lastIndexOf('/') + 1);
    return { src: wide ? `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${wide}px-${file}${/\.svg$/i.test(file) ? '.png' : /\.tiff?$/i.test(file) ? '.jpg' : ''}` : `https://upload.wikimedia.org/wikipedia/commons/${path}`, alt: name, tag: name, credit: `https://commons.wikimedia.org/wiki/File:${file}`, fit: /\.(svg|png)$/i.test(file) }; };
  // ---- people in the text ----
  const SHORT = { peter: 'Peter', lois: 'Lois', chris: 'Chris', meg: 'Meg', stewie: 'Stewie', brian: 'Brian', quagmire: 'Quagmire', cleveland: 'Cleveland', joe: 'Joe', bonnie: 'Bonnie', carter: 'Carter', mort: 'Mort', herbert: 'Herbert', consuela: 'Consuela', bruce: 'Bruce', 'mayor-west': 'Adam West' };
  let named;
  // somebody with a one-word name and only an episode or two is only looked for in those episodes, so "Sam" is not found in "Sam Elliott"
  const home = p => { const k = new Set(p.facts.flatMap(f => f.eps).map(key)); return !p.name.includes(' ') && !SHORT[p.slug] && k.size < 3 ? k : null; };
  const whoIn = (text, e) => {
    named ||= people.filter(p => p.slug !== 'death' && p.slug !== 'god' && (PIC[p.slug] || FACE[p.slug])).flatMap(p => [p.name, SHORT[p.slug]].filter(Boolean).map(n => [p.slug, new RegExp((p.slug === 'old-west' ? '(?<!the )(?!Old West dancing)' : '') + '(?<!Jimmy |The |St\\. )\\b' + n.replace(/[.*+?()]/g, '\\$&') + '\\b(?! Show)' + (n.includes(' ') ? '' : '(?! (?!Griffin|Swanson|Brown|Pewterschmidt|Goldman)[A-Z])')), home(p)]));
    let best, at = 1e9; for (const [s, r, only] of named) { if (only && !(e && only.has(key(e)))) continue; const i = String(text || '').search(r); if (i >= 0 && i < at) { at = i; best = s; } } return best;
  };
  // frames of the official videos from an episode; an "n" marks an old, narrow picture that is zoomed past its side bars. All are zoomed a little, since YouTube adds bars above and below
  const shotsOf = new Map(); for (const v of videos) for (const [, n, narrow] of (v[2] && frames[v[0]] || '').matchAll(/(\d)(n?)/g)) push(shotsOf, v[2], { src: `https://i.ytimg.com/vi/${v[0]}/hq${n}.jpg`, alt: `Scene from the video "${v[1]}"`, tag: 'From this episode', x: 50, y: 50, z: narrow ? 1.34 : 1.12 });
  // another moment from the same episode that this page has not shown yet, else the episode's own photo
  const moment = (e, used) => { const c = used && e && (byEp.get(e.s + 'x' + e.e) || []).find(c => !used.has(c[1])); if (!c) { const f = used && e && (shotsOf.get(key(e)) || []).find(f => !used.has(f.src)); if (f) used.add(f.src); return f || scene(e); } used.add(c[1]); return ofClip(c, 'From this episode'); };
  const names = new Map(people.map(p => [p.name, p.slug])), label = new Map(people.map(p => [p.slug, p.name.split(' ')[0] === 'Glenn' ? 'Quagmire' : p.name.split(' ')[0].length > 3 || SHORT[p.slug] ? SHORT[p.slug] || p.name : p.name]));
  const hash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) >>> 0; return h; };
  // the usual portrait, or with a seed, one of the character's clips, so a page of entries does not repeat one face
  const who = (slug, seed, e, used) => {
    const tag = label.get(slug) || '';
    if (seed) { const mine = bySlug.get(slug) || [], here = e ? mine.filter(c => c[3] === e.s + 'x' + e.e) : [], pool = here.length ? here : mine; if (pool.length > 2 || here.length) { let i = hash(seed) % pool.length; for (let n = 0; used && used.has(pool[i][1]) && n < pool.length; n++) i = (i + 1) % pool.length; if (!used?.has(pool[i][1])) { used?.add(pool[i][1]); return ofClip(pool[i], tag); } if (pool !== mine) return who(slug, seed, null, used); return ofClip(pool[i], tag); } }
    if (seed && used) { if (used.has('face ' + slug)) return null; used.add('face ' + slug); } // one portrait per list, then scenes
    const [id, kind = 'medium_portrait', x = 50, y = 12, z = 1] = PIC[slug] || []; if (id) return { src: tv(id, kind), alt: tag, tag, x, y, z };
    const f = FACE[slug], c = f && (typeof f[1] === 'string' ? [slug, f[1], tag] : (bySlug.get(slug) || [])[f[1]]); return c ? { ...ofClip(c, tag), x: f[2], y: f[3] ?? 30, z: f[4] } : null;
  };
  // a known name inside a title: "Mila Kunis pitched Meg's makeover"
  const refIn = text => { const w = String(text || '').split(/\s+/); for (let n = 5; n > 0; n--) for (let i = 0; i + n <= w.length; i++) { const t = w.slice(i, i + n).join(' ').replace(/['’]s$|[,.:;?!)"]+$/g, '').replace(/^["(]+/, ''); if ((n > 1 || (i && t.length > 6)) && /^[A-Z0-9]/.test(t) && refPics[t]) return ref(t); } return null; };
  const once = (p, used) => { if (!p || !used) return p; if (used.has(p.src)) return null; used.add(p.src); return p; }; // one photo or logo per list
  // a video of that exact moment comes before a silent clip of it
  const films = new Map(videos.filter(v => v[3]).map(v => [v[2] + '|' + v[3], v])), film = (e, name) => { const v = e && (films.get(e.s + 'x' + e.e + '|' + name) || films.get(key(e) + '|' + name)); return v ? { src: `https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg`, alt: v[1], tag: '', film: v, exact: true } : null; };
  const exact = (e, name) => { const f = film(e, name); if (f) return f; const c = e && (byEp.get(e.s + 'x' + e.e) || []).find(c => c[4] && c[4].split(';').includes(name)); return c ? ofClip(c, '', true) : null; };
  const someone = (e, title, text, by, used) => { const s = whoIn(title, e) || whoIn(text, e) || (by || []).map(n => names.get(n)).find(s => s && (PIC[s] || FACE[s])); return s ? who(s, title + text, e, used) : null; };
  const any = f => (...a) => f(...a) || who(['peter', 'lois', 'stewie', 'brian', 'chris', 'meg'][hash(JSON.stringify(a.map(x => x?.title || x?.name || (typeof x === 'string' ? x : '')))) % 6], 'x');
  return {
    any: (seed = '') => any(() => null)(seed), clip: ofClip, scene, moment, ref, who, whoIn, exact,
    cut: any((c, used) => exact(c.ep, c.title) || once(ref(c.ref), used) || someone(c.ep, c.title, c.text, c.by, used) || moment(c.ep, used)),
    refer: any((e, target, text, used) => exact(e, target) || once(ref(target), used) || someone(e, '', text, [], used) || moment(e, used)),
    lore: any((x, used) => x.eps.map(e => exact(e, x.title)).find(Boolean) || once(refIn(x.title), used) || someone(x.eps[0], x.title, '', [], used) || once(refIn(x.text), used) || someone(x.eps[0], '', x.text, [], used) || x.eps.map(e => moment(e, used)).find(Boolean) || who('peter', x.title)),
    fact: any((p, f, used) => { const other = whoIn(f.text.replaceAll(p.name, ''), f.eps[0]); return once(refIn(f.text), used) || (other && other !== p.slug ? who(other, f.text, f.eps[0], used) : null) || who(p.slug, f.text, f.eps[0], used) || f.eps.map(e => moment(e, used)).find(Boolean); }),
  };
};
