// The Songs section: every number written for the show, parody, cover, and well-known record, from data/songs.js.
// readSongs, songPic, and songKin are also used by scripts/pages.mjs to write songs/. The rest draws #songs and #song/<episode>/<title>.
const SONG_KINDS = { original: 'Written for the show', parody: 'Parody', cover: 'Sung or played by a character', played: 'Plays in the scene' };
const songSlug = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// epOf turns "2|1" into that episode. Songs come back in the order the episodes aired
const readSongs = (eps, epOf) => {
  for (const e of eps) e.songs = [];
  for (const l of SONGS_RAW.trim().split(/\r?\n/)) { const [s, e, title, kind, by, text, from, words] = l.split('|'), ep = epOf(s + '|' + e); ep.songs.push({ ep, title, kind, by, text, from, words, id: songSlug(title) }); }
  return eps.flatMap(e => e.songs);
};
// only a clip or video of that very moment, or nothing
const songPic = (x, key, clips, videos) => {
  const id = SONG_SHOTS[key + '|' + x.title], v = id && videos.find(v => v[0] === id), c = id && clips.find(c => c[1] === id);
  return v ? { src: `https://i.ytimg.com/vi/${id}/${SONG_FRAMES[id] ? 'hq' + SONG_FRAMES[id] : 'hqdefault'}.jpg`, alt: v[1], film: SONG_FRAMES[id] ? Object.assign([...v], { cover: 'hq' + SONG_FRAMES[id] }) : v, exact: true } : c ? { src: `https://media.giphy.com/media/${id}/480w_s.jpg`, alt: c[2], clip: c, exact: true } : null;
};
// the same song, or the same performer or source, in other episodes
const songKin = (x, songs) => { const base = s => songSlug(s.title.replace(/, .*/, '')), tags = s => [s.by, s.from].filter(t => t && !/Griffin|cast|uncredited|singers|band$/i.test(t)); return songs.filter(s => s !== x && s.ep !== x.ep && (base(s) === base(x) || tags(s).some(t => tags(x).includes(t)))).slice(0, 8); };

const startSongs = ({ eps, epAt, clips, videos, seasons, norm, catalog, esc, code, num, epHref, whoLink, pictured, tube, reel, run, scene, day, card, cardGrid, pics }) => {
  const songs = readSongs(eps, k => epAt.get(k)), key = e => e.s + 'x' + e.n, href = x => `#song/${key(x.ep)}/${x.id}`, pic = x => songPic(x, key(x.ep), clips, videos);
  const line = x => `<p class="meta">${SONG_KINDS[x.kind]}. ${x.kind === 'played' ? 'By' : 'Performed by'} ${whoLink(x.by)}${/[.!?]$/.test(x.by) ? '' : '.'}</p>`;
  const row = x => { const p = pic(x); return `<li${p ? '' : ' class="solo"'}>${p ? pictured(code(x.ep), href(x), p) : ''}<div><h3><a href="${href(x)}">${esc(x.title)}</a></h3><p>${esc(x.text)}</p>${line(x)}</div></li>`; };
  const far = x => row(x).replace('</div></li>', `<p class="meta"><a href="${epHref(x.ep)}">${code(x.ep)}, ${esc(x.ep.title)}</a></p></div></li>`);
  let list;
  return {
    songs, href,
    draw: season => (list ||= catalog('songs', 'Songs', `${num(songs.length)} songs from ${eps.filter(e => e.songs.length).length} episodes: big numbers written for the show, parodies, covers, and the records that play in a scene.`, songs, row, [
      ['s', 'Season', ['All seasons', seasons.filter(s => songs.some(x => x.ep.s === s)).map(s => [s, 'Season ' + s])], (x, v) => x.ep.s === +v],
      ['kind', 'Kind', ['Any kind', Object.entries(SONG_KINDS)], (x, v) => x.kind === v]], x => x.hay ||= norm([x.title, x.by, x.text, x.from, x.words, x.ep.title].join(' '))))(season),
    find: (at, id) => epAt.get((at || '').replace('x', '|'))?.songs.find(x => x.id === id),
    one(at, id) {
      const x = this.find(at, id), el = document.getElementById('v-song'); if (!x) { location.replace('#songs'); return; }
      const p = pic(x), ep = x.ep, i = songs.indexOf(x), prev = songs[i - 1], next = songs[i + 1], more = ep.songs.filter(q => q !== x), kin = songKin(x, songs), photo = p ? '' : scene(ep, 'original_untouched');
      el.innerHTML = `<div class="top pic cutaway"><div><span class="code">Song from ${code(ep)}</span><h1>${esc(x.title)}</h1><p>${esc(x.text)}</p>
  <dl><dt>Episode</dt><dd><a href="${epHref(ep)}">${esc(ep.title)}</a>, ${day(ep.date)}</dd><dt>Kind</dt><dd>${SONG_KINDS[x.kind]}</dd><dt>${x.kind === 'played' ? 'By' : 'Performed by'}</dt><dd>${whoLink(x.by)}</dd>${x.from ? `<dt>Based on</dt><dd>${esc(x.from)}</dd>` : ''}</dl></div>
  ${p ? `<figure>${p.film ? tube(p.film) : reel(p.clip)}${p.film ? `<figcaption>${esc(p.film[1])}, from the show's official YouTube channel.</figcaption>` : ''}</figure>` : photo ? `<figure>${photo}<figcaption>There is no clip of this song here yet. This is another scene from the same episode.</figcaption></figure>` : ''}</div>
  <div class="body">${more.length ? `<h2>More songs from this episode</h2><ul class="list">${more.map(row).join('')}</ul>` : ''}${kin.length ? `<h2${more.length ? ' class="sec"' : ''}>Related songs in other episodes</h2><ul class="list">${kin.map(far).join('')}</ul>` : ''}
  <div class="turn">${prev ? `<a href="${href(prev)}">Previous: ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="${href(next)}">Next: ${esc(next.title)}</a>` : ''}</div><p class="after">Got a detail wrong? <button type="button" class="lk" data-correct>Submit a correction</button></p></div>`;
      run(el.querySelector('.vid'));
    },
    // the songs part of an episode page
    inEp: (ep, used) => ep.songs.length ? `<h2>${ep.songs.length === 1 ? '1 song' : ep.songs.length + ' songs'}</h2>${cardGrid(ep.songs.map(x => card(pic(x) || pics.moment(ep, used, x.title + ' ' + x.text) || pics.any(x.title), `<a href="${href(x)}">${esc(x.title)}</a>`, esc(x.text), line(x))))}<p class="after"><a href="#songs">All the songs on the show</a></p>` : '',
  };
};
