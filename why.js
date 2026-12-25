// Says what an answer actually is, so a wrong pick on a quiz teaches something. Used by the site quiz and the game.
// It only speaks when the pick is the same kind of thing as the right answer (two characters, two episodes, and so on);
// a pick that merely shares a name with something else gets no note. whatIs(x, x) describes the right answer itself. Everything comes from the files in data/.
const whatIs = (() => {
  const flat = s => String(s).normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^the /, '');
  const end = s => /[.!?]["')]?$/.test(s) ? s : s + '.';
  const first = s => { const m = s.match(/^.*?(?<!\b(?:Dr|Mr|Mrs|Ms|St|Jr|Sr|vs|U\.S))[.!?]["')]?(?=\s+[A-Z"]|$)/); return m ? m[0] : end(s); };
  const MAIN = new Set(['peter', 'lois', 'chris', 'meg', 'stewie', 'brian', 'quagmire', 'glenn', 'cleveland', 'joe']);
  let known;
  const read = () => {
    known = { all: typeof PLACES !== 'undefined', who: new Map(), ep: new Map(), place: new Map(), ref: new Map() };
    const put = (kind, name, text) => { const k = flat(name); if (k && !known[kind].has(k)) known[kind].set(k, text); };
    const people = CHARACTERS_RAW.split('\n').filter(l => l.startsWith('# ')).map(l => l.slice(2).split('|')), times = {};
    for (const p of people) { const w = flat(p[1]).split(' ')[0]; times[w] = (times[w] || 0) + 1; }
    for (const [, name, full, role] of people) { put('who', name, end(role)); if (full) put('who', full, end(role)); const w = flat(name).split(' ')[0]; if (times[w] === 1 && w.length > 2) put('who', w, end(role)); } // a first name only when nobody else has it
    const sums = SUMMARIES_RAW.trim().split('\n').map(l => l.split('|')[0]);
    EPISODES.forEach((e, i) => put('ep', e[2], `season ${e[0]}${e[1] ? `, episode ${e[1]}` : ' special'}. ${first(sums[i] || '')}`));
    if (typeof PLACES !== 'undefined') for (const p of PLACES) put('place', p.name, end(first(p.say || '')));
    const title = new Map(EPISODES.map(e => [e[0] + '|' + e[1], e[2]]));
    for (const l of REFERENCES_RAW.trim().split('\n')) { const [s, e, , , target, clue] = l.split('|'); if (clue && title.has(s + '|' + e)) put('ref', target, `the show spoofs it in "${title.get(s + '|' + e)}." ${end(clue)}`); }
  };
  return (pick, right) => {
    if (!pick || !right) return ''; if (!known || (!known.all && typeof PLACES !== 'undefined')) read(); // the places can come after the first question
    const a = flat(pick), b = flat(right);
    if (a !== b && known.who.has(a) && MAIN.has(a.split(' ')[0]) && !/ jr$/.test(a)) return ''; // everybody knows who Peter is; only a hand-written reason helps there
    for (const kind of ['who', 'ep', 'place', 'ref']) if (known[kind].has(a) && known[kind].has(b)) return known[kind].get(a);
    return '';
  };
})();
