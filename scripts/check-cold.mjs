// Opens every address on the site as the very first page somebody sees, with only the files that page asks for, and fails if any code
// reaches for something from a file that is not there. Run: node scripts/check-cold.mjs   (add a word such as "play" to check only addresses that start with it)
// Nothing here has to be kept up to date by hand: the pages come from the site's own list (views in app.js, and draw in playground.js),
// the other addresses from the links those pages show, and the files that load late from data-late in index.html.
// 1. Really running it: each page is opened cold in a stand-in browser (page-lib.mjs). Its buttons, boxes, and keys are used, and so are its other addresses, the search box, and a second page.
// 2. Reading the code: Node reports which functions ran on each page. Every late name those functions mention has to be here by then, or be guarded,
//    even on a line that did not run this time. A guard is typeof NAME, fgLate.has('page'), ready('page'), need('page').then, or view === 'page', for a page that loads it.
import fs from 'node:fs';
import inspector from 'node:inspector';
import os from 'node:os';
import { fork } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { openTab } from './page-lib.mjs';

const root = new URL('../', import.meta.url), helper = !!process.send, only = helper ? '' : process.argv[2] || '', started = performance.now(), read = f => fs.readFileSync(new URL(f, root), 'utf8');
const die = s => { console.error(s); process.exit(1); };

// ---- which files are late, and which names they make ----
const late = new Map(), html = read('index.html');
for (const m of html.matchAll(/<script\b[^>]*\bdata-late="([^"]*)"[^>]*\bsrc="([\w./-]+\.js)/g)) late.set(m[2], m[1].split(' '));
if (!late.size) die('index.html has no data-late files: has the list moved?');
const loads = (page, f) => late.get(f).some(w => w === page || w === page.split('/')[0]);
// the same text with comments, strings, and patterns blanked out, so what is left is code (the ${} parts of a template stay)
const codeOnly = src => {
  const out = [...src].length === src.length ? src.split('') : Array.from({ length: src.length }, (_, i) => src[i]), blank = (a, b) => { for (let i = a; i < b && i < out.length; i++) if (out[i] !== '\n') out[i] = ' '; }, stack = []; let i = 0, prev = '';
  const tpl = () => { const a = i; while (i < src.length && src[i] !== '`') { if (src[i] === '\\') i += 2; else if (src[i] === '$' && src[i + 1] === '{') { blank(a, i); out[i] = ' '; i += 2; stack.push('$'); prev = '{'; return; } else i++; } blank(a, i); i++; prev = 'x'; };
  while (i < src.length) { const c = src[i], two = src.slice(i, i + 2);
    if (two === '//') { const a = i; while (i < src.length && src[i] !== '\n') i++; blank(a, i); } else if (two === '/*') { const a = i; i = src.indexOf('*/', i) + 2; blank(a, i); }
    else if (c === '"' || c === "'") { const a = ++i; while (src[i] !== c && i < src.length) i += src[i] === '\\' ? 2 : 1; blank(a, i); i++; prev = 'x'; } else if (c === '`') { i++; tpl(); }
    else if (c === '/' && (/[(,=:[!&|?{};+\-*%~^<>]/.test(prev || ';') || /\b(return|typeof|case|in|of|do|else|void)\s*$/.test(src.slice(Math.max(0, i - 12), i)))) { const a = i++; for (let set = false; i < src.length && (set || src[i] !== '/'); i++) { if (src[i] === '\\') i++; else if (src[i] === '[') set = true; else if (src[i] === ']') set = false; } i++; blank(a, i); prev = 'x'; }
    else { if (c === '{') stack.push('{'); else if (c === '}' && stack.pop() === '$') { i++; tpl(); continue; } if (!/\s/.test(c)) prev = c; i++; } }
  return out.join('');
};
const topNames = code => { // const A = ..., B = ...; function C, at the outside of a file
  const l = []; let deep = 0, naming = false; for (const m of code.matchAll(/[([{]|[)\]}]|;|,|[\w$]+/g)) { const t = m[0]; if (/^[([{]$/.test(t)) deep++; else if (/^[)\]}]$/.test(t)) deep--; else if (deep) continue; else if (t === ';') naming = false; else if (/^(const|let|var|function|class)$/.test(t)) naming = 'now'; else if (t === ',') { if (naming) naming = 'now'; } else if (naming === 'now') { if (t !== 'async') { l.push(t); naming = 'after'; } } }
  return l; };
// a check sees more of the site than a visitor does: these small additions hand over the list of pages, and the list of games on the Play page
const change = (f, s) => {
  if (f === 'app.js') { const t = s.replace(/\}\s*$/, ';globalThis.COLD = { views: Object.keys(views), quiz: QUIZ.source };\n}'); if (t === s) die('app.js no longer ends with }'); return t; }
  if (f === 'playground.js') { const t = s.replace(/(const draw = \(at, sub\) => .*?)\(\{(.*?)\}\[at\] \|\| home\)\(\)/, '$1((globalThis.COLDPLAY ||= x => (globalThis.COLDGAMES = Object.keys(x), x))({$2})[at] || home)()'); if (t === s) die('Could not find the list of games in playground.js (draw = (at, sub) => ... [at] || home)'); return t; }
  return s;
};
const sources = new Map(), text = f => sources.get(f) || sources.set(f, (s => ({ s, code: codeOnly(s) }))(change(f, read(f)))).get(f);
const home = new Map(helper ? JSON.parse(process.env.COLD_NAMES) : []); if (!helper) for (const f of late.keys()) for (const n of topNames(text(f).code)) home.set(n, f);
const siteFiles = [...html.matchAll(/<script\b[^>]*\bsrc="([\w./-]+\.js)/g)].map(m => m[1]).filter(f => !f.startsWith('data/') || late.has(f));

// ---- what went wrong ----
const problems = new Map(), say = (key, where) => { if (!problems.has(key)) problems.set(key, new Set()); problems.get(key).add(where); };
let pages = [], quiz = '', now = '', doing = ''; const oops = e => { const s = String(e?.stack || e).split('\n'), at = s.find(l => /\b[\w-]+\.js:\d/.test(l) && !/page-lib|check-cold/.test(l)) || ''; say(`${s.find(l => /Error/.test(l))?.trim() || s[0]}${at.trim() ? ' ' + at.trim().replace(/^at /, 'in ') : ''}`, `#${now}${doing ? ` (${doing})` : ''}`); };
process.on('unhandledRejection', oops); process.on('uncaughtException', oops);

// ---- which functions ran, and with which files here ----
const eye = new inspector.Session(); eye.connect(); const ask = (m, p) => { let r; eye.post(m, p, (e, x) => { if (e) throw new Error(e.message); r = x; }); return r; };
ask('Profiler.enable'); ask('Profiler.startPreciseCoverage', { callCount: true, detailed: false });
const shapes = new Map(), ran = new Map(); // file -> every function in it; file:start:end -> the sets of files that were here when it ran
const look = here => { const set = [...here].filter(f => late.has(f)).sort().join(' '); for (const r of ask('Profiler.takePreciseCoverage').result) { if (!siteFiles.includes(r.url)) continue; for (const f of r.functions) { const { startOffset: a, endOffset: b, count } = f.ranges[0]; const k = r.url + ':' + a + ':' + b; if (!shapes.has(k)) shapes.set(k, { f: r.url, a, b, name: f.functionName }); if (count) { if (!ran.has(k)) ran.set(k, new Map()); if (!ran.get(k).has(set)) ran.get(k).set(set, now); } } } };

// ---- the visits ----
let visits = 0, presses = 0;
const open = async (page, saved = {}) => { let batch = false; now = page; visits++; const tab = await openTab({ root, hash: page ? '#' + page : '', kept: saved, names: [...home.keys()], change, onError: oops, hide: f => /analytics/.test(f), beforeFile: (f, here) => { if (!late.has(f)) return; if (!batch) look(here); batch = true; } }); const settle = tab.settle; tab.settle = async ms => { batch = false; await settle(ms); look(tab.here); }; const close = tab.close; tab.close = () => { look(tab.here); close(); }; await tab.settle(400); shown(tab); return tab; };
const shown = tab => { const { doc } = tab, on = doc.querySelectorAll('main > section').filter(s => !s.hidden && s.id !== 'wait'); if (!on.length) say(doc.getElementById('wait').textContent.includes('did not load') ? 'The page says part of the site did not load' : 'The page never came up', '#' + now); else if (!on.some(s => s.textContent.trim())) say('The page is empty', '#' + now); for (const w of doc.querySelectorAll('main > section:not([hidden]) [data-wait]')) say('A question never arrived: ' + w.outerHTML.slice(0, 80), '#' + now); };
const links = tab => tab.doc.querySelectorAll('a').map(a => a.hash.slice(1)).filter(Boolean);
const kind = e => e.localName + [...e.attrs].filter(([k]) => /^data-|^id$|^type$/.test(k)).map(([k, v]) => k + (k === 'id' || k === 'type' ? v : '')).join() + '.' + (e.getAttribute('class') || '').replace(/\b(on|now|lit)\b/g, '');
// uses each sort of button, box, and form once
const use = async (page, saved) => {
  const used = new Map(); let tab = await open(page, saved);
  for (let n = 0; n < 45; n++) {
    const el = tab.doc.querySelectorAll('button,input,select,textarea,form,summary,[data-egg],[data-catch],[data-slug],[role=button]').find(e => !e.disabled && !e.closest('[hidden]') && e.id !== 'q' && (used.get(kind(e)) || 0) < 1); if (!el) break;
    const k = kind(el), files = tab.here.size, was = tab.hash; used.set(k, 1); presses++; doing = 'using ' + el.outerHTML.slice(0, 70).replace(/\s+/g, ' ');
    for (const t of ['pointerover', 'pointerdown', 'pointerup']) tab.fire(el, t); if (el.localName !== 'form') tab.focus(el);
    if (el.localName === 'form') tab.fire(el, 'submit'); else if (/^(input|select|textarea)$/.test(el.localName)) { if (/^(checkbox|radio)$/.test(el.type)) el.checked = true; else el.value = el.localName === 'select' ? el.options.at(-1)?.value : 'stewie'; tab.fire(el, 'input'); tab.fire(el, 'change'); tab.fire(el, 'keydown', { key: 'Enter' }); } else tab.fire(el, 'click');
    await tab.settle(700); if (tab.here.size !== files) { tab.close(); doing = ''; tab = await open(page, saved); } else if (tab.hash !== was) { tab.go(page); await tab.settle(300); } // back to a page with only its own files
  }
  for (const key of [' ', '1', '2', 'ArrowRight', 'ArrowDown', 'Enter', 'Escape']) { doing = 'pressing ' + key; tab.fire(tab.doc.activeElement || tab.doc.body, 'keydown', { key }); } await tab.settle(2500);
  // then plays on for a while, pressing whatever is there, so the end of a game is reached too
  if (/^(play\/|trivia|cards|fake)/.test(page)) for (let i = 0, r = 11; i < 100 && tab.hash === '#' + page; i++) { const l = tab.doc.querySelectorAll('main > section:not([hidden]) button').filter(e => !e.disabled && !e.closest('[hidden]')); if (!l.length) break; const el = l[(r = r * 16807 % 2147483647) % l.length]; doing = 'playing on, at ' + el.outerHTML.slice(0, 70).replace(/\s+/g, ' '); presses++; tab.fire(el, 'click'); await tab.settle(120); }
  // a "Sort it out" board only ends after four wrong guesses or four right ones, so it is played to the end on purpose
  const see = q => tab.doc.querySelectorAll('main > section:not([hidden]) ' + q).filter(e => !e.disabled);
  for (let i = 0; i < 12 && see('[data-card]').length && see('[data-check]').length; i++) { doing = 'sorting cards'; tab.fire(see('[data-clear]')[0], 'click'); for (const n of [0, 1, 2 + (i >> 2), 7 + i % 4 - (i >> 2)]) { const c = see('[data-card]'); if (c.length) tab.fire(c[n % c.length], 'click'); } tab.fire(see('[data-check]')[0], 'click'); presses += 6; await tab.settle(200); if (see('[data-skip]').length) tab.fire(see('[data-skip]')[0], 'click'); await tab.settle(200); }
  if (page.startsWith('play/sort') && see('[data-card]').length) say('The puzzle never ended', '#' + page);
  doing = ''; tab.close();
};
const LOOK = ['stewie time machine', 'the drunken clam', 'shipoopi', 'adam west', 'road to rhode island', 'giant chicken', 'five clues', 'james woods'];
const search = async page => { const tab = await open(page), q = tab.doc.getElementById('q'); doing = 'then searching'; tab.go('explore'); await tab.settle(50); tab.focus(q); for (const w of page === 'explore' ? LOOK : LOOK.slice(0, 1)) { doing = `then searching for "${w}"`; q.value = w; tab.fire(q, 'input'); if (w === LOOK[0]) await tab.settle(20); tab.fire(q.form, 'submit'); await tab.settle(w === LOOK[0] ? 1500 : 50); if (!tab.doc.querySelector('#results li')) say('Searching from here finds nothing', '#' + page); for (let i = 0; i < 12; i++) { const b = tab.doc.querySelectorAll('#results [data-tab]')[i]; if (!b) break; tab.fire(b, 'click'); } } doing = ''; tab.close(); };

// one page's whole turn, in four parts so the helpers can share them. links: every address of its kind that the site's pages point to
const visit = async (page, links, part) => {
  if (part === 'search') return search(page);
  if (part === 'use') { const kept = {}; await use(page, kept); if (page === 'explore') { await use('play', kept); await use('cards', kept); } return; }
  if (part === 'deep') { const kept = {}; await use(links[0], kept); await use(links[0], kept); return; } // the second time with what the first one saved
  const few = [...new Set([links[0], links.at(-1), links.find(a => a.split('/').length > 2), page + '/no-such-thing', page === 'ep' && links[0]?.split('/').slice(0, 2).join('/') + '/quiz'])].filter(Boolean);
  for (const a of few) (await open(a)).close(); // the first and last address of its kind, one that goes deeper, and one that does not exist
  if (links.length) { // the rest one after another in a single tab: they all have the same files
    const tab = await open(page), step = Math.max(1, Math.ceil(links.length / 20)); for (let i = 0; i < links.length; i += step) { now = links[i]; visits++; tab.go(now); await tab.settle(60); } tab.close(); }
};

// ---- the work is shared between a few helpers, which are this same file again ----
if (helper) {
  process.on('message', async ({ page, links: l, part }) => {
    let answer = {}; const t = performance.now(); visits = presses = 0;
    if (l) await visit(page, l, part); else { const tab = await open(page); answer = { links: links(tab), views: tab.box.COLD?.views, quiz: tab.box.COLD?.quiz, games: tab.box.COLDGAMES }; tab.close(); }
    process.send({ ...answer, page, visits, presses, took: performance.now() - t, problems: [...problems].map(([k, w]) => [k, [...w]]), shapes: [...shapes], ran: [...ran].map(([k, m]) => [k, [...m]]) });
    problems.clear(); shapes.clear(); ran.clear();
  });
} else {
  const crew = Array.from({ length: Math.max(2, Math.min(8, os.cpus().length)) }, () => fork(fileURLToPath(import.meta.url), [], { env: { ...process.env, COLD_NAMES: JSON.stringify([...home]) } })), stuck = 90e3;
  const share = async jobs => { const back = []; await Promise.all(crew.map(async c => { while (jobs.length) { const job = jobs.shift(); const r = await new Promise(ok => { const done = x => { clearTimeout(t); c.off('message', done); c.off('exit', gone); ok(x); }, gone = () => done(null), t = setTimeout(gone, stuck); c.on('message', done); c.on('exit', gone); c.send(job); }); if (!r) { say('This page never finished: a loop that does not end?', '#' + job.page); c.kill(); return; }
    back.push(r); visits += r.visits; presses += r.presses; for (const [k, w] of r.problems) for (const x of w) say(k, x); for (const [k, x] of r.shapes) if (!shapes.has(k)) shapes.set(k, x); for (const [k, l] of r.ran) { if (!ran.has(k)) ran.set(k, new Map()); for (const [set, at] of l) if (!ran.get(k).has(set)) ran.get(k).set(set, at); } if (process.env.COLD_TIME && job.links) console.log(job.page, job.part, (r.took / 1000).toFixed(1) + 's', r.visits, r.presses); } })); return back; };
  const start = await share([{ page: '' }, { page: 'play' }]), views = start.find(r => r.views)?.views, games = start.find(r => r.games)?.games;
  quiz = start.find(r => r.quiz)?.quiz; // the pages that always load the questions as well
  if (!views?.length || !games?.length) say('Could not read the list of pages: the front page or the Play page did not start', 'the start');
  pages = [...views || [], ...(games || []).map(g => 'play/' + g)].filter(p => p.startsWith(only)); const found = new Map(pages.map(p => [p, new Set()]));
  for (const r of await share(pages.map(page => ({ page })))) for (const l of r.links) { const [v, x] = l.split('/'), of = found.has(v + '/' + x) ? v + '/' + x : v; if (l !== of) found.get(of)?.add(l); }
  const alike = new Set(), odd = p => { const k = [...late.keys()].filter(f => loads(p, f)).join(); return !alike.has(k) && alike.add(k); }; // searching is slow to start, so pages with the same files share one search
  const heavy = p => /^(town|ep|who|map)$/.test(p) ? 1 : 0; // the slow ones go first, so nobody waits for them at the end
  await share([...pages].sort((a, b) => heavy(b) - heavy(a) || found.get(b).size - found.get(a).size).flatMap(page => { const links = [...found.get(page)]; return ['cold', 'use', links.length && 'deep', !page.includes('/') && odd(page) && 'search'].filter(Boolean).map(part => ({ page, links, part })); }));
  for (const c of crew) c.kill(); report();
}

// ---- reading the code ----
function report() {
  const around = (f, at) => [...shapes.values()].filter(x => x.f === f && x.a <= at && at < x.b).sort((x, y) => (x.b - x.a) - (y.b - y.a)), idle = [];
  const guarded = (f, name, at) => {
    const { s, code } = text(f), file = home.get(name), good = part => new RegExp(`typeof ${name} (!==? '|=== 'f)`).test(part) || [...part.matchAll(/(?<!!)\b(?:fgLate\.has|ready|need)\('([\w/]+)'\)|\bview === '(\w+)'/g)].some(m => loads(m[1] || m[2], file)) || [...part.matchAll(/(?<!!)\bhere\.(\w+)\(\)/g)].some(m => new RegExp(`\\b${m[1]}: \\(\\) => [^\\n]*?typeof ${name}\\b`).test(s));
    let deep = 0, end = at, shut = false; for (let i = at - 1; i >= 0; i--) { const c = code[i]; if (/[)\]}]/.test(c)) deep++; else if (/[([{]/.test(c)) { if (deep) deep--; else { if (!shut && good(s.slice(i, end))) return true; shut = false; end = i; } } else if (!deep && !shut && (c === ';' || c === ',' || c === ':' || (c === '|' && code[i - 1] === '|'))) { if (good(s.slice(i, end))) return true; shut = true; } }
    return !shut && good(s.slice(0, end));
  };
  const lineOf = (f, at) => text(f).s.slice(0, at).split('\n').length, names = new RegExp(`(?<![\\w$.]|\\.\\.\\.)(${[...home.keys()].map(n => n.replace(/\$/g, '\\$')).join('|')})(?![\\w$])`, 'g'); let uses = 0;
  if (!only) for (const f of siteFiles) for (const m of text(f).code.matchAll(new RegExp(names.source.replace('|\\.\\.\\.)', ')'), 'g'))) {
    const name = m[1], file = home.get(name), { code, s } = text(f); if (file === f || /typeof\s+$/.test(code.slice(Math.max(0, m.index - 9), m.index))) continue; if (/^\s*:/.test(code.slice(m.index + name.length)) && /[{,]\s*$/.test(code.slice(0, m.index))) continue; uses++;
    if (late.has(f) && late.get(f).every(w => loads(w, file) || (quiz && new RegExp(quiz).test(w) && loads('quiz', file)))) continue; if (guarded(f, name, m.index)) continue;
    // the function it is written in, or if that one never ran, the nearest one around it that did
    const l = around(f, m.index), hit = ran.has(l[0] && `${f}:${l[0].a}:${l[0].b}`) ? l[0] : null; if (!hit) { idle.push(`${f}:${lineOf(f, m.index)} ${name}, in ${l[0]?.name || 'a function with no name'}`); continue; }
    const missing = [...ran.get(`${f}:${hit.a}:${hit.b}`)].filter(([set]) => !set.split(' ').includes(file)); if (missing.length) say(`${name} (${file}) is used in ${f}:${lineOf(f, m.index)}${hit.name ? `, in ${hit.name}` : ''}, which ran before that file was here: ${s.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' ')}`, '#' + missing[0][1]);
  }
  for (const x of idle) say(`Nothing here ran this code, so it is not proved: ${x}. Guard it, or make the check reach it`, 'reading the code');
  for (const [k, w] of problems) console.log(`\n${k}\n  at ${[...w].slice(0, 6).join('\n     ')}${w.size > 6 ? `\n     and ${w.size - 6} more` : ''}`);
  console.log(`\n${pages.length} pages, ${visits} visits, ${presses} buttons and boxes used, ${uses} uses of ${home.size} late names read, in ${((performance.now() - started) / 1000).toFixed(0)} seconds. ${problems.size ? `${problems.size} problems.` : 'Every page has the files it uses.'}`);
  process.exit(problems.size ? 1 : 0);
}
