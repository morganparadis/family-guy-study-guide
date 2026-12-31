// Canon: what is officially true in the show, and where the show contradicts itself.
// drawCanon(id, h) fills #v-canon. canonBits.clash is also used by the home page, search, and episode pages.
const canonBits = h => {
  const { esc, code, epHref, card, showPic, pics } = h, ep = e => `<a href="${epHref(e)}">${code(e)}, ${esc(e.title)}</a>`;
  // each line shows the person the conflict is about, not whoever else the line happens to name. When both sides would get the same picture, it runs once, across the top
  const pic = (s, used, c) => { const about = pics.whoIn(c.title) || pics.whoIn(s.text, s.ep) || c.who.find(w => pics.who(w)); return showPic(pics.moment(s.ep, used, s.text) || pics.who(about, s.text, s.ep, used) || pics.who(about, s.text) || pics.who(about)); };
  const side = (label, s, p) => `<div class="said"><div class="shot">${p}<span class="tag">${label}</span></div><p>${esc(s.text)}</p><p class="meta">${ep(s.ep)}</p></div>`;
  const sides = (c, used) => { const a = pic(c.first, used, c), b = pic(c.later, used, c), one = !a || !b || a === b; return `${one && (a || b) ? `<div class="shot wide">${a || b}</div>` : ''}<div class="sides${one ? ' bare' : ''}">${side('First', c.first, one ? '' : a)}${side('Later', c.later, one ? '' : b)}</div>`; };
  return {
    clash: (c, used = new Set(), H = 'h3') => `<article class="clash" id="clash-${c.slug}"><${H}>${esc(c.title)} <span class="ck">${CANON_KIND[c.kind]}</span></${H}>${sides(c, used)}${c.more.length ? `<ul class="also">${c.more.map(m => `<li>${esc(m.text)} <span class="meta">${ep(m.ep)}</span></li>`).join('')}</ul>` : ''}<p class="now"><b>Where it stands</b> ${esc(c.now)}</p></article>`,
    fact: (x, used) => card(pics.lore({ ...x, text: '' }, used), esc(x.title), esc(x.text), `<p class="meta">${x.eps.map(ep).join('; ')}</p>`)
  };
};
const drawCanon = (id, h) => {
  const FEW = 12; // conflicts shown before the button that opens the rest: all of them at once is a hundred screens on a phone
  const { esc, plural, cardGrid, CANON } = h, el = document.getElementById('v-canon'), { clash, fact } = canonBits(h), used = new Set(), sec = CANON.sections.find(s => s.id === id), all = CANON.sections.reduce((n, s) => n + s.items.length, 0);
  const [, kind] = id === 'conflicts' ? [0, ''] : (id || '').split('conflicts-'), fights = id === 'conflicts' || CANON_KIND[kind], list = kind ? CANON.clashes.filter(c => c.kind === kind) : CANON.clashes;
  const chip = (to, name, n, on) => `<a href="#canon${to}"${on ? ' aria-current="page"' : ''}>${esc(name)}${n ? ` <span>${n}</span>` : ''}</a>`;
  el.innerHTML = `<div class="top"><h1>${sec ? esc(sec.name) : fights ? 'Conflicts in the canon' : 'The canon'}</h1><p>${sec ? esc(sec.say) : fights ? `${plural(CANON.clashes.length, 'time')} the show changed its story: what it said first, what it said later, and which one stuck.` : `What is officially true in Family Guy, with the episode that proves each one, and the ${CANON.clashes.length} places where the show contradicts itself.`}</p>
  <nav class="canon-nav" aria-label="Canon">${chip('', 'Overview', 0, !sec && !fights)}${chip('/conflicts', 'Conflicts', CANON.clashes.length, fights)}${CANON.sections.map(s => chip('/' + s.id, s.name, s.items.length, s === sec)).join('')}</nav></div>
  <div class="body">${sec ? `<h2>${plural(sec.items.length, 'fact')}</h2>${cardGrid(sec.items.map(x => fact(x, used)), 24)}`
    : fights ? `<nav class="canon-nav kinds" aria-label="Kind of conflict">${chip('/conflicts', 'All kinds', 0, !kind)}${Object.entries(CANON_KIND).map(([k, n]) => chip('/conflicts-' + k, n, CANON.clashes.filter(c => c.kind === k).length, k === kind)).join('')}</nav><div class="clashes">${list.slice(0, FEW).map(c => clash(c, used, 'h2')).join('')}</div>${list.length > FEW + 2 ? `<div class="clashes" hidden>${list.slice(FEW).map(c => clash(c, used, 'h2')).join('')}</div><button class="btn all" data-rest>Show all ${list.length}</button>` : list.length > FEW ? `<div class="clashes">${list.slice(FEW).map(c => clash(c, used, 'h2')).join('')}</div>` : ''}`
    : `<h2>The show versus itself</h2><div class="clashes">${CANON.clashes.slice(0, 4).map(c => clash(c, used)).join('')}</div><p><a class="btn" href="#canon/conflicts">All ${CANON.clashes.length} conflicts</a></p>${CANON.sections.map(s => `<h2 class="sec"><a href="#canon/${s.id}">${esc(s.name)}</a></h2><p>${esc(s.say)}</p>${cardGrid(s.items.slice(0, 4).map(x => fact(x, used)))}${s.items.length > 4 ? `<p><a href="#canon/${s.id}">All ${s.items.length}</a></p>` : ''}`).join('')}`}</div>`;
};
