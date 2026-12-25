// Writes week.xml, a feed with one item for each week of the "This week" page (#week, thisweek.js): the newest one and the 8 before it.
// Something has to run it once a week, on Monday (UTC). scripts/pages.mjs runs it too. Run by hand: node scripts/week.mjs
import { existsSync, readFileSync, writeFileSync } from 'node:fs'; import { pathToFileURL } from 'node:url'; import vm from 'node:vm';
const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8'), SITE = 'https://familyguystudyguide.com/', BACK = 8;
const lines = s => s.trim().split(/\r?\n/).filter(l => l.trim()).map(l => l.trim().split('|')), QS = ['FACTS_RAW', 'HARD_RAW', 'QUIZ_EPISODES_RAW', 'QUIZ_CUTAWAYS_RAW', 'QUIZ_PEOPLE_RAW', 'QUIZ_LORE_RAW'];

// the same shapes app.js makes. mix(list) can change the order of a list, for check-week.mjs
export const load = (mix = l => l) => {
  const src = read('playground.js'), app = read('app.js'), pick = n => app.match(new RegExp(`^const ${n} = (\\{.*\\});\\r?$`, 'm'))[1];
  const D = vm.runInNewContext([...['episodes', 'summaries', 'cutaways', 'lore', 'characters', 'clips', 'stills', 'videos', 'frames', 'refpics', 'facts', 'hard', 'quiz-episodes', 'quiz-cutaways', 'quiz-people', 'quiz-lore'].map(f => read(`data/${f}.js`)), src.slice(src.indexOf('const MAIN_WHO'), src.indexOf('// a saved game with')), read('pics.js'), read('thisweek.js')].join('\n;\n')
    + `\n;({ EPISODES, SUMMARIES_RAW, CUTAWAYS_RAW, LORE_RAW, CHARACTERS_RAW, CLIPS, STILLS, VIDEOS, FRAMES, REFPICS, QS: [${QS}], FACE: ${pick('FACE')}, PIC: ${pick('PIC')}, makePics, askedAbout, weekNow, weekBook, weekWho, weekStart, weekId, weekSpan, WEEK_ONE })`, { URL });
  const eps = D.EPISODES.map(([s, e, title, date]) => ({ s, e, title, date })), at = new Map(); for (const x of eps) { x.n = at.has(x.s + '|' + x.e) ? x.e + 'b' : String(x.e); at.set(x.s + '|' + x.n, x); }
  const by = c => at.get(c.trim().replace('x', '|')), on = codes => codes ? codes.split(',').map(by) : []; lines(D.SUMMARIES_RAW).forEach((l, i) => { eps[i].about = l[0]; });
  const cuts = lines(D.CUTAWAYS_RAW).map(([s, e, title, , text, ref]) => ({ ep: at.get(s + '|' + e), title, text, ref })), lore = lines(D.LORE_RAW).map(([cat, title, text, codes]) => ({ cat, title, text, eps: on(codes) }));
  const people = []; for (const l of D.CHARACTERS_RAW.trim().split('\n').map(l => l.trim())) if (l[0] === '#') { const [slug, name, full] = l.slice(2).split('|'); people.push({ slug, name, full, facts: [] }); } else if (l[0] === '-') { const [text, codes] = l.slice(2).split('|'); people.at(-1).facts.push({ text, eps: on(codes) }); }
  const facts = D.QS.flatMap(lines).map(([q, a, wrong, level, extra, , who]) => ({ q, a: a.split('~')[0], wrong: wrong.split(';').map(x => x.trim()), level: +level, extra, who }));
  const pics = D.makePics({ clips: D.CLIPS, videos: D.VIDEOS, frames: D.FRAMES, stills: D.STILLS, refPics: D.REFPICS, people, FACE: D.FACE, PIC: D.PIC });
  return { ...D, eps, cuts, lore, facts, people, pics, book: D.weekBook({ cuts: mix(cuts), lore: mix(lore), eps: mix(eps), facts: mix(facts), pics, stills: D.STILLS }) };
};

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// the words of one week, in plain paragraphs, with no answers in them
export const tell = w => [
  ['Cutaway of the week', `${w.cut.title}. ${w.cut.text} It is from "${w.cut.ep.title}," season ${w.cut.ep.s}${w.cut.ep.e ? `, episode ${w.cut.ep.e}` : ''}.`],
  ['One deep fact', `${w.fact.title}${/[.!?]$/.test(w.fact.title) ? '' : '.'} ${w.fact.text}`],
  [w.years ? `First aired this week, ${w.years} year${w.years === 1 ? '' : 's'} ago` : 'Episode of the week', `"${w.ep.title}," season ${w.ep.s}, episode ${w.ep.e}. ${w.ep.about}`],
  ...w.qs.map(({ x }, i) => [`Question ${i + 1}`, x.q])
];
export const feed = (d, week) => {
  const items = Array.from({ length: BACK + 1 }, (_, i) => week - i).filter(w => w >= d.WEEK_ONE).map(n => { const w = d.book(n), link = `${SITE}#week/${d.weekId(n)}`, words = tell(w).map(([a, b]) => `<p><b>${esc(a)}:</b> ${esc(b)}</p>`).join('') + `<p><a href="${link}">See the answers, the clip, and the pictures</a></p>`;
    return `  <item>\n    <title>${esc(`This week in Family Guy, ${d.weekSpan(n)}: ${w.cut.title}`)}</title>\n    <link>${link}</link>\n    <guid isPermaLink="false">familyguystudyguide-week-${d.weekId(n)}</guid>\n    <pubDate>${new Date(d.weekStart(n)).toUTCString()}</pubDate>\n    <description>${esc(words)}</description>\n  </item>\n`; });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n  <title>This week on Family Guy Study Guide</title>\n  <link>${SITE}#week</link>\n  <atom:link href="${SITE}week.xml" rel="self" type="application/rss+xml"/>\n  <description>One cutaway, one deep fact, one episode, and three original trivia questions, every Monday. An unofficial fan project.</description>\n  <language>en-US</language>\n  <lastBuildDate>${new Date(d.weekStart(week)).toUTCString()}</lastBuildDate>\n${items.join('')}</channel>\n</rss>\n`;
};
export const oldFeed = () => existsSync(new URL('week.xml', root)) ? read('week.xml').replace(/\r\n/g, '\n') : '';
export const writeFeed = () => { const d = load(), week = Math.max(d.weekNow(), d.WEEK_ONE), text = feed(d, week), same = text === oldFeed(); if (!same) writeFileSync(new URL('week.xml', root), text); console.log(`week.xml ${same ? 'is current' : 'written'}, newest week: ${d.weekSpan(week)}`); };
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) writeFeed();
