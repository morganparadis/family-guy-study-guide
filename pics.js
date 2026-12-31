// Chooses the picture for any entry: the clip of that exact moment, else a photo of the thing being joked about, else the
// character it is about, else nothing: a picture that has nothing to do with the entry is worse than no picture. Used by app.js in the browser and by scripts/pages.mjs.
// Every picture says what it shows: { src, alt, tag, credit, film, clip, x, y, z, exact }.
// Clips that show a character and nothing else in particular. Only these may stand in where the entry has no picture of its own: a clip of some other joke beside it makes no sense.
const PORTRAITS = new Set('fsyMR4HBUFk3lcQ2UE G9pyXyhF4DvcNmo5gk bde85oEbffF2pv6b6g 3o6ZtkAstZU7sTvXTa l0HlSH2gsSrxJySnS 3o6ZsW4XzMcebhkU2k l0HlL6eH6eEew5FpS lMcs0xFI3WczVses6I a4g52Rf0Tq3O5nEKCp 3o6ZsWCu4NcOvsKZFK gFQd7bUNkGeofst5AM I4qsVBZgPfhnzFrdu1 SSW9Zjm6PZNFCvSiWk l0Hlw6v6R9tPGSm5y Y1JUwqDqyyHY6pDjtE 9OwfgrZ4Bx1WSBTcVn AWTS6DVm0ZDQAiX5je 3o6fJ8OjWIY3V2Ot1u l0HlQT4h30nIPXSDu l0HlSFMhjVbgyA32U s9dKhzelUrW8F1PkjL kIEhyLQxaxlsrrY6tu 3o6Zt7Yq2gzB0detqw l0HlVkAozCkrWSP2E J5S3cgHv6Vgwi6Zpo3 l0HlHG22IVsIJ7ctO GMDARlwmCh1QP6kWwu IbnxoZlNVBnZp9Dkg7 N8KM3NnnUeTxit1ujX 3o7aCUko4B2b7qEGti l0HlybxFjFI1qpJkY 3o6ZsYuVInbzlsBLJC 3o6ZtpR8NgjdoNrQdi lJ648OQ9aJqE6wT8mL hrCRrmwwlf5XEJ6e9q DMLqcZmP2xvIYd8Wh7 3o6Zthlx9pWwOjCxbi 5jUExDpi6GuUwsQOD1 JLMW4MIBVrVbn1mrVE 3o752ijE1tjdqmFtwQ'.split(' '));
const makePics = ({ clips, videos = [], frames = {}, stills, refPics, people, FACE, PIC }) => {
  const bySlug = new Map(), byEp = new Map(), push = (m, k, v) => m.has(k) ? m.get(k).push(v) : m.set(k, [v]);
  for (const c of clips) { push(bySlug, c[0], c); if (c[3]) push(byEp, c[3], c); }
  const tv = (id, kind) => kind === 'tn' ? `https://media.tenor.com/${id.replace('/', 'AAAAD/')}.png` : kind === 'yt' ? `https://i.ytimg.com/vi/${id}.jpg` : `https://static.tvmaze.com/uploads/images/${kind}/${Math.floor(id / 2500)}/${id}.jpg`;
  const ofClip = (c, tag = '', exact = false) => ({ src: `https://media.giphy.com/media/${c[1]}/480w_s.jpg`, alt: c[2], tag, clip: c, exact });
  const key = e => e.key || e.s + 'x' + e.n;
  const scene = (e, size = 'medium_landscape') => { const id = e && stills[key(e)]; return id ? { src: tv(id, size), alt: `Scene from ${e.title}`, tag: 'From this episode' } : null; };
  const ref = name => { const r = name && refPics[name]; if (!r) return null; const [path, wide] = r, file = path.slice(path.lastIndexOf('/') + 1);
    return { src: wide ? `https://upload.wikimedia.org/wikipedia/commons/thumb/${path}/${wide}px-${file}${/\.svg$/i.test(file) ? '.png' : /\.tiff?$/i.test(file) ? '.jpg' : ''}` : `https://upload.wikimedia.org/wikipedia/commons/${path}`, alt: name, tag: name, credit: `https://commons.wikimedia.org/wiki/File:${file}`, fit: /\.(svg|png)$/i.test(file) }; };
  // ---- people in the text ----
  const SHORT = { peter: 'Peter', lois: 'Lois', chris: 'Chris', meg: 'Meg', stewie: 'Stewie', brian: 'Brian', quagmire: 'Quagmire', cleveland: 'Cleveland', joe: 'Joe', bonnie: 'Bonnie', carter: 'Carter', mort: 'Mort', herbert: 'Herbert', consuela: 'Consuela', bruce: 'Bruce', 'mayor-west': 'Adam West' };
  // other people who share a first or last name with a character: Alex Carter, who writes for the show, or a G.I. Joe
  const NOT_AFTER = '(?<!\\b(?:Jimmy|Alex|Jack|William|The|St\\.|G\\.I\\.|Kid|Mrs\\.|Smooth|Long John) )';
  let named;
  // somebody with a one-word name and only an episode or two is only looked for in those episodes, so "Sam" is not found in "Sam Elliott"
  const home = p => { const k = new Set(p.facts.flatMap(f => f.eps).map(key)); return !p.name.includes(' ') && !SHORT[p.slug] && k.size < 3 ? k : null; };
  const NOT_IN = { doug: new Set(['4x7']) }, away = (s, e) => !!e && !!NOT_IN[s]?.has(key(e)); // Chris named a pimple Doug, years before Stewie's rival
  const whoIn = (text, e) => {
    named ||= people.filter(p => p.slug !== 'death' && p.slug !== 'god' && (PIC[p.slug] || FACE[p.slug])).flatMap(p => [p.name, SHORT[p.slug]].filter(Boolean).map(n => [p.slug, new RegExp((p.slug === 'old-west' ? '(?<!the )(?!Old West (?:dancing|spoof))' : p.slug === 'brian' ? '(?<!\\bNew )' : p.slug === 'jesus' ? '(?<!\\bbaby |")' : '') + NOT_AFTER + '\\b' + n.replace(/[.*+?()]/g, '\\$&') + '\\b(?! Show| High\\b|, Ohio)' + (n.includes(' ') ? '' : '(?! (?!Griffin|Swanson|Brown|Pewterschmidt|Goldman)[A-Z])')), home(p)]));
    let best, at = 1e9; for (const [s, r, only] of named) { if (only && !(e && only.has(key(e))) || away(s, e)) continue; const i = String(text || '').search(r); if (i >= 0 && i < at) { at = i; best = s; } } return best;
  };
  // frames of the official videos from an episode; an "n" marks an old, narrow picture that is zoomed past its side bars. All are zoomed a little, since YouTube adds bars above and below
  const shotsOf = new Map(); for (const v of videos) for (const [, n, narrow] of (v[2] && frames[v[0]] || '').matchAll(/(\d)(n?)/g)) push(shotsOf, v[2], { src: `https://i.ytimg.com/vi/${v[0]}/hq${n}.jpg`, alt: `Scene from the video "${v[1]}"`, tag: 'From this episode', x: 50, y: 50, z: narrow ? 1.34 : 1.12 });
  // a moment from the same episode that shows what the entry is about: its person, or at least two of its words. Anything less is left out
  // the one whose caption has the most in common with the entry comes first; one that shows somebody else comes last
  const SMALL = new Set('the and for with from that this his her him she has have was who its into about after before when while they them their peter\'s'.split(' ')), wordsOf = t => new Set(String(t || '').toLowerCase().replace(/['’]s\b/g, '').split(/[^a-z0-9à-ÿ]+/).filter(w => w.length > 2 && !SMALL.has(w)).map(w => w.replace(/(?:ing|ed|s)$/, '')));
  // more than the person has to match: a plain portrait, or a word of the entry that is not somebody's name
  let namesAre; const alike = (say, want) => { namesAre ||= wordsOf(people.map(p => p.name).join(' ') + ' ' + Object.values(SHORT).join(' ')); for (const w of wordsOf(say)) if (want.has(w) && !namesAre.has(w) && !COMMON.has(w)) return true; return false; };
  const COMMON = new Set('say says tell talk look get got goe make take one two out over old new man guy back down off home house room family scene couch asking ask him all not just'.split(' '));
  const fresh = (e, used, text = '', slug = '') => {
    if (!e) return null; used ||= new Set(); const want = wordsOf(text); let best, top = -9;
    const weigh = (id, say, make, who) => { if (used.has(id) || !PORTRAITS.has(id) && !alike(say, want)) return; const cast = whoIn(say, e); let n = slug ? who === slug || cast === slug ? 2 : who || cast ? -1 : 0 : 0; for (const w of wordsOf(say)) if (want.has(w)) n++; if (n > top) { top = n; best = { id, make }; } };
    for (const c of byEp.get(e.s + 'x' + e.e) || []) weigh(c[1], c[2], () => ofClip(c, 'From this episode'), c[0]);
    for (const f of shotsOf.get(key(e)) || []) weigh(f.src, f.alt.slice(22), () => f);
    if (!best || top < 2) return null; used.add(best.id); return best.make();
  };
  const moment = (e, used, text, slug) => text ? fresh(e, used, text, slug) : scene(e); // with no text, the entry is the episode itself
  // a place: only a picture somebody has looked at and found the place in. pic is the line that starts with ! in spots.js
  const place = p => { const [kind, id = ''] = (p.pic || '').split(' '), n = /(n?)$/.exec(id)[1]; return !kind ? null : { src: kind === 'still' ? tv(stills[id], 'medium_landscape') : kind === 'yt' ? `https://i.ytimg.com/vi/${id.replace(/\/(\d)n?$/, '/hq$1')}.jpg` : kind === 'gif' ? `https://media.giphy.com/media/${id}/480w_s.jpg` : tv(id, 'tn'), alt: p.name, tag: '', ...(kind === 'yt' ? { x: 50, y: 50, z: n ? 1.34 : 1.12 } : {}) }; };
  // everybody a line names who has a portrait, in the order they come up
  const cast = (text, e, most = 3) => {
    whoIn(''); const at = new Map(); for (const [s, r, only] of named) { if (only && !(e && only.has(key(e))) || away(s, e)) continue; const i = String(text || '').search(r); if (i >= 0 && !(at.get(s) <= i)) at.set(s, i); }
    return [...at].sort((a, b) => a[1] - b[1]).slice(0, most).map(x => x[0]);
  };
  // for an episode's story, beat by beat: a clip or a video frame only when its caption is about the very thing the beat tells. Most beats get none
  const PLAIN = /^(griffin|family|scene|old|new|man|guy|get|got|goe|make|take|one|out|over|time|top)$/;
  const beats = (e, texts, used) => {
    whoIn(''); const main = Object.entries(SHORT).map(([s, n]) => [s, new RegExp('\\b' + n + '\\b')]), cast = t => [...main, ...named.filter(q => !SHORT[q[0]])].filter(([, r]) => r.test(t)).map(q => q[0]), told = texts.map(t => [new Set(cast(t)), wordsOf(t)]), all = [], out = texts.map(() => null);
    const weigh = (id, say, make) => {
      const who = [...new Set(cast(say))], own = wordsOf(who.map(s => people.find(p => p.slug === s).name + ' ' + (SHORT[s] || '')).join(' ')), w = [...wordsOf(say)].filter(x => !own.has(x) && !PLAIN.test(x)); if (!w.length || used.has(id)) return;
      told.forEach(([in1, has], i) => { const n = w.filter(x => has.has(x)).length, part = n / w.length; if (who.every(s => in1.has(s)) && (n > 1 && part >= .75 || part === 1 && who.length > 1)) all.push({ i, id, make, score: n + part + who.length / 2 }); });
    };
    for (const c of byEp.get(e.s + 'x' + e.e) || []) if (!c[4]) weigh(c[1], c[2], () => ofClip(c, '', true)); // one that belongs to a cutaway or a note is shown with it
    // the middle frame is often the video's cover, which the page already shows
    for (const v of videos) if (v[2] === key(e)) for (const [, n, narrow] of (frames[v[0]] || '').matchAll(/([13])(n?)/g)) { const src = `https://i.ytimg.com/vi/${v[0]}/hq${n}.jpg`; weigh(src, v[1], () => ({ src, alt: `Scene from the video "${v[1]}"`, tag: '', x: 50, y: 50, z: narrow ? 1.34 : 1.12, of: v[0] })); }
    const films = new Set(); for (const q of all.sort((a, b) => b.score - a.score)) { if (out[q.i] || used.has(q.id)) continue; const p = q.make(); if (p.of && films.has(p.of)) continue; films.add(p.of); used.add(q.id); out[q.i] = p; }
    return out;
  };
  const names = new Map(people.map(p => [p.name, p.slug])), label = new Map(people.map(p => [p.slug, p.name.split(' ')[0] === 'Glenn' ? 'Quagmire' : p.name.split(' ')[0].length > 3 || SHORT[p.slug] ? SHORT[p.slug] || p.name : p.name]));
  const hash = s => { let h = 7; for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) >>> 0; return h; };
  // the usual portrait, or with a seed, one of the character's clips, so a page of entries does not repeat one face
  const who = (slug, seed, e, used) => {
    const tag = label.get(slug) || '';
    // a clip that belongs to some other entry is never lent out as a plain picture of the person
    if (seed) { const all = bySlug.get(slug) || [], want = wordsOf(seed), mine = all.filter(c => PORTRAITS.has(c[1])), here = e ? all.filter(c => c[3] === e.s + 'x' + e.e && (PORTRAITS.has(c[1]) || alike(c[2], want))) : [], pool = here.length ? here : mine; if (pool.length) { let i = hash(seed) % pool.length; for (let n = 0; used && used.has(pool[i][1]) && n < pool.length; n++) i = (i + 1) % pool.length; if (!used?.has(pool[i][1])) { used?.add(pool[i][1]); return ofClip(pool[i], tag); } if (pool !== mine) return who(slug, seed, null, used); } }
    if (seed && used) { if (used.has('face ' + slug)) return null; used.add('face ' + slug); } // one portrait per list, then scenes
    const [id, kind = 'medium_portrait', x = 50, y = 12, z = 1] = PIC[slug] || []; if (id) return { src: tv(id, kind), alt: tag, tag, x, y, z };
    const f = FACE[slug], c = f && (typeof f[1] === 'string' ? [slug, f[1], tag] : (bySlug.get(slug) || [])[f[1]]); return c ? { ...ofClip(c, tag), x: f[2], y: f[3] ?? 30, z: f[4] } : null;
  };
  // the name has to be all of it: not "The Prince" in "The Prince of Tides," "Criminal" in "Smooth Criminal," or a relative called King Arthur Griffin
  const whole = (w, i, n) => { const end = w[i + n - 1], next = w[i + n] || '', prev = w[i - 1] || '', open = /[A-Za-z0-9]$/.test(end); return !(open && (/^[A-Z][a-z]/.test(next) && !/^(Man|Flight|Treats|Is|In|And|Or|Has|When)\b/.test(next) || /^of$/.test(next) && /^[A-Z]/.test(w[i + n + 1] || ''))) && !(n === 1 && (/^["(]?[A-Z][a-z]+$/.test(prev) || /^["(]?[A-Z][a-z]+['’]s$/.test(prev) && /^["(]/.test(prev)) && i > 1); };
  // a known name inside a title: "Mila Kunis pitched Meg's makeover"
  const refIn = text => { const w = String(text || '').split(/\s+/); for (let n = 5; n > 0; n--) for (let i = 0; i + n <= w.length; i++) { const t = w.slice(i, i + n).join(' ').replace(/['’]s$|[,.:;?!)"]+$/g, '').replace(/^["(]+/, ''); if ((n > 1 || (i && t.length > 6)) && /^[A-Z0-9]/.test(t) && t !== 'Road to' && refPics[t] && whole(w, i, n)) return ref(t); } return null; };
  const once = (p, used) => { if (!p || !used) return p; if (used.has(p.src)) return null; used.add(p.src); return p; }; // one photo or logo per list
  // a video of that exact moment comes before a silent clip of it
  const films = new Map(videos.filter(v => v[3]).reverse().flatMap(v => v[3].split(';').map(n => [v[2] + '|' + n, v]))), film = (e, name) => { const v = e && (films.get(e.s + 'x' + e.e + '|' + name) || films.get(key(e) + '|' + name)); return v ? { src: `https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg`, alt: v[1], tag: '', film: v, exact: true } : null; };
  const exact = (e, name) => { const f = film(e, name); if (f) return f; const c = e && (byEp.get(e.s + 'x' + e.e) || []).find(c => c[4] && c[4].split(';').includes(name)); return c ? ofClip(c, '', true) : null; };
  // one video can show several entries on a page. The first gets its cover, the next ones get other frames of it, and once those run out the entry gets its usual picture
  const shown = (e, name, used) => {
    const p = exact(e, name); if (!p || !used) return p; const take = q => { used.add(q.src); if (q.clip) used.add(q.clip[1]); return q; };
    if (!used.has(p.src) && !(p.clip && used.has(p.clip[1]))) return take(p); if (!p.film) return null;
    const n = [...(frames[p.film[0]] || '').matchAll(/([13])/g)].map(m => m[1]).find(n => !used.has(`https://i.ytimg.com/vi/${p.film[0]}/hq${n}.jpg`)); return n ? take({ ...p, src: `https://i.ytimg.com/vi/${p.film[0]}/hq${n}.jpg`, film: Object.assign([...p.film], { cover: 'hq' + n }) }) : null;
  };
  // the person in this very episode, then the usual portrait of a smaller character, then the best other scene of this episode, and only then the person somewhere else
  const seen = (s, e, seed, used) => { if (!s) return null; const here = e && (bySlug.get(s) || []).some(c => c[3] === e.s + 'x' + e.e && !used?.has(c[1])); if (here && !used) return who(s, seed, e, used); if (here) { const p = fresh(e, used, seed, s); if (p) return p; } if (!SHORT[s] && !used?.has('face ' + s)) { used?.add('face ' + s); return who(s); } return e ? used ? fresh(e, used, seed, s) || who(s, seed, null, used) : who(s, seed) : who(s, seed, null, used); };
  const someone = (e, title, text, by, used) => seen(whoIn(title, e) || whoIn(text, e) || (by || []).map(n => names.get(n)).find(s => s && (PIC[s] || FACE[s])), e, title + ' ' + text, used);
  // a character's own page: a photo of the thing named, then only pictures of that character, then the portrait of somebody else the line names. No picture beats an unrelated one
  const about = (p, f, used) => {
    const r = once(refIn(f.text), used); if (r) return r;
    for (const e of f.eps) { const c = (byEp.get(e.s + 'x' + e.e) || []).find(c => c[0] === p.slug && !used.has(c[1]) && (PORTRAITS.has(c[1]) || alike(c[2], wordsOf(f.text)))); if (c) { used.add(c[1]); return ofClip(c, 'From this episode'); } }
    const own = (bySlug.get(p.slug) || []).filter(c => PORTRAITS.has(c[1]) && !used.has(c[1])); if (own.length) { const c = own[hash(f.text) % own.length]; used.add(c[1]); return ofClip(c, label.get(p.slug)); }
    for (const s of [p.slug, ...cast(f.text.replaceAll(p.name, '').replace(/(James Woods|Adam West) (Regional |High)/g, ''), f.eps[0])]) if (!used.has('face ' + s) && !(bySlug.get(s) || []).some(c => used.has(c[1]))) { const q = who(s); if (q) { used.add('face ' + s); return q; } }
    return null;
  };
  // the videos about somebody: the name is in the title, or it is one of these
  const ALSO = { loretta: ['ZjVWXs7C_QQ'] }, watch = slug => videos.filter(v => ALSO[slug]?.includes(v[0]) || whoIn(v[1]) === slug);
  // for somebody nobody has a picture of yet
  const plate = p => ({ plate: `<span class="plate"><b aria-hidden="true">${p.name.replace(/^(The|Dr\.|Mr\.|Mrs\.|Miss|Aunt|Rabbi|Prince|Lady|King|Mother) /, '').split(/[ -]/).filter(w => /^[A-ZÀ-Ý]/.test(w)).slice(0, 2).map(w => w[0]).join('')}</b><i>No picture yet</i></span>` });
  // the two sides of a canon conflict. The title says whom it is about; when it names two people, each side gets one of them. When only one picture is left, it is the same for both
  const versus = (c, used) => { const two = cast(c.title, null, 2); return [c.first, c.later].map((s, i) => { const w = two[i] || two[0] || whoIn(s.text, s.ep) || (c.who || []).find(x => who(x)); return moment(s.ep, used, s.text) || w && (who(w, s.text, s.ep, used) || who(w, s.text) || who(w)) || null; }); };
  return {
    versus, gag: (name, note, e, used) => shown(e, name, used) || seen(whoIn(name, e) || whoIn(note, e), e, name + ' ' + note, used) || moment(e, used, name + ' ' + note),
    any: () => null, place, clip: ofClip, about, watch, plate, scene, moment, beats, cast, ref, who, whoIn, exact,
    cut: (c, used) => shown(c.ep, c.title, used) || once(ref(c.ref), used) || someone(c.ep, c.title, c.text, c.by, used) || moment(c.ep, used, c.title + ' ' + c.text),
    refer: (e, target, text, used) => shown(e, target, used) || once(ref(target), used) || someone(e, '', text, [], used) || moment(e, used, text),
    lore: (x, used) => x.eps.reduce((p, e) => p || shown(e, x.title, used), null) || once(refIn(x.title), used) || someone(x.eps[0], x.title, '', [], used) || once(refIn(x.text), used) || someone(x.eps[0], '', x.text, [], used) || x.eps.map(e => moment(e, used, x.title + ' ' + x.text)).find(Boolean),
    fact: (p, f, used) => { const other = whoIn(f.text.replaceAll(p.name, ''), f.eps[0]); return once(refIn(f.text), used) || f.eps.map(e => fresh(e, used, p.name + ' ' + f.text, p.slug)).find(Boolean) || (other && other !== p.slug ? who(other, f.text, f.eps[0], used) : null) || who(p.slug, f.text, f.eps[0], used); },
  };
};
