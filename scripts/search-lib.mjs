// Runs the site's real scripts, in the order index.html loads them, with a stand-in for the browser's page,
// and hands back the real search functions. No outside requests are made. Used by scripts/check-search.mjs.
import fs from 'node:fs';
import vm from 'node:vm';

export const loadSite = (root = new URL('../', import.meta.url)) => {
  const read = f => fs.readFileSync(new URL(f, root), 'utf8');
  // an element that says yes to everything
  const el = () => { const kids = {}; return new Proxy(function () {}, {
    get: (_, k) => k in kids ? kids[k] : k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () {} : k === 'then' ? undefined : k === 'length' ? 0 : k === 'dataset' ? (kids[k] = {}) : k === 'querySelectorAll' || k === 'getElementsByClassName' ? () => [] : k === 'closest' ? () => null : k === 'children' || k === 'childNodes' ? [] : k === 'innerHTML' || k === 'textContent' || k === 'value' || k === 'hash' ? '' : (kids[k] = el()),
    set: (_, k, v) => { kids[k] = v; return true; }, apply: () => el(), construct: () => el(), has: (_, k) => k in kids
  }); };
  const byId = new Map(), get = id => byId.get(id) || byId.set(id, el()).get(id), doc = el();
  doc.getElementById = get; doc.querySelector = () => el(); doc.title = ''; doc.activeElement = null;
  const box = { console, document: doc, performance, URL, URLSearchParams, Intl, structuredClone, Image: function () {}, IntersectionObserver: function () { return el(); }, ResizeObserver: function () { return el(); }, MutationObserver: function () { return el(); }, navigator: { userAgent: 'node', sendBeacon: () => true }, location: { hash: '', pathname: '/', search: '', hostname: 'localhost', origin: 'http://localhost', href: 'http://localhost/' }, history: { state: null, replaceState() {}, pushState() {} }, screen: {}, innerWidth: 1200, innerHeight: 800, devicePixelRatio: 1,
    matchMedia: () => ({ matches: true, addEventListener() {} }), localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    addEventListener() {}, removeEventListener() {}, dispatchEvent() {}, scrollTo() {}, getComputedStyle: () => el(), CustomEvent: function () {}, Event: function () {}, customElements: { define() {} }, HTMLElement: function () {},
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, requestIdleCallback: () => 0, crypto: globalThis.crypto, TextEncoder, fetch: () => new Promise(() => {}) };
  box.window = box.self = box.globalThis = box;
  vm.createContext(box);
  // the files a page loads when it is opened (data-late) come after the ones that are always there, and app.js goes last so all of them are ready for the test
  const tags = [...read('index.html').matchAll(/<script\b[^>]*\bsrc="([\w./-]+\.js)[^>]*>/g)].map(m => ({ f: m[1], late: / data-late/.test(m[0]) })).filter(t => !/account|analytics|corrections/.test(t.f));
  const files = [...tags.filter(t => !t.late && t.f !== 'app.js'), ...tags.filter(t => t.late), ...tags.filter(t => t.f === 'app.js')].map(t => t.f);
  box.fgLate = Object.assign(() => new Promise(() => {}), { has: () => true, ahead() {}, fetch() {} });
  for (const f of files) {
    let code = read(f);
    if (f === 'app.js') code = code.replace(/\}\s*$/, ';globalThis.SITE_TEST = { grow: () => { for (const x of readFacts()) facts.push(x); addNotes(); if (typeof addSongs === "function") addSongs(); if (typeof addOnTv === "function") addOnTv(); if (typeof readStories === "function") readStories(); if (typeof absorb === "function") CANON = readCanon(byCode); }, lookup, docs: () => typeof search === "function" ? search().docs() : typeof finder === "undefined" ? docs : finder.docs(), rows, eps, cuts, allRefs, lore, people, gags, facts, norm, answer: typeof findAnswer === "function" ? findAnswer : null, answerCard: typeof answerCard === "function" ? answerCard : null };\n}');
    vm.runInContext(code, box, { filename: f });
  }
  if (!box.SITE_TEST) throw new Error('app.js did not hand over its search');
  box.SITE_TEST.grow?.(); // the questions and notes, which a browser gets a moment later
  return box.SITE_TEST;
};
