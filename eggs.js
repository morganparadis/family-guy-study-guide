// ---- secrets: things to poke in the living room, and words that do something when you type them ----
const EGG_KEY = 'fg-secrets';
const startEggs = ({ $, esc, calm, tube, cutHref, epHref, byCode, gags, people, niche, lore, pickSome, cuts, videos }) => {
  const found = new Set(), recall = () => { try { for (const x of JSON.parse(localStorage.getItem(EGG_KEY)) || []) found.add(x); } catch { /* nothing saved */ } }; recall(); // read again later, since secrets can arrive from an account or another tab
  const one = l => pickSome(l, 1)[0], gag = name => { const g = gags.find(g => g.name.includes(name)); return g ? { href: '#gags/' + g.i, link: 'Every time it happens' } : {}; };
  const at = (c, link) => { const x = byCode(c); return x ? { href: epHref(x), link: link || `From "${x.title}"` } : {}; };
  const vid = id => videos.find(v => v[0] === id), page = document.documentElement;
  // a class on the page for a while, then off again; people who ask for less motion get only the card
  const timers = new Map(), act = (name, ms, always) => { if (calm.matches && !always) return; clearTimeout(timers.get(name)); page.classList.remove(name); void page.offsetWidth; page.classList.add(name); timers.set(name, setTimeout(() => page.classList.remove(name), ms)); };
  // little shapes that cross the screen once
  const SHAPE = {
    bird: '<path d="M4 34q14-22 34-14 10-14 26-8l10 6-12 4q-2 24-28 24-18 0-30-12z" fill="#3b78c2"/><path d="M26 30q12-16 26-4-10 12-26 4z" fill="#fff"/><circle cx="60" cy="18" r="2.5" fill="#111"/>',
    feather: '<path d="M12 52Q8 20 44 8q14 26-20 40z" fill="#fff"/><path d="M8 58Q20 34 40 14" fill="none"/>',
    gear: '<path d="M33 4h12l2 9 8 3 8-5 8 8-5 8 3 8 9 2v12l-9 2-3 8 5 8-8 8-8-5-8 3-2 9H33l-2-9-8-3-8 5-8-8 5-8-3-8-9-2V37l9-2 3-8-5-8 8-8 8 5 8-3z" fill="#b9b2a6"/><circle cx="39" cy="43" r="11" fill="#fff"/>',
    brick: '<path d="M6 16h64v32H6z" fill="#b8432f"/><path d="M12 24h20M44 38h18" fill="none"/>',
    boot: '<path d="M10 6h28v30l28 10q8 4 6 14H10z" fill="#7d4526"/><path d="M10 60h62" stroke-width="8"/>',
    cap: '<path d="M4 28l36-16 36 16-36 16z" fill="#222"/><path d="M20 36v14q20 12 40 0V36" fill="#222"/><path d="M70 30v22" stroke="#ffd60a"/>'
  };
  const fly = (kind, n, how) => { if (calm.matches) return; const box = document.createElement('div'); box.className = 'eggfly ' + how; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = Array.from({ length: n }, () => `<svg viewBox="0 0 80 86" style="--a:${Math.random().toFixed(2)};--b:${Math.random().toFixed(2)};--d:${(Math.random() * 1.6).toFixed(2)}s"><g stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${SHAPE[kind]}</g></svg>`).join('');
    document.body.append(box); setTimeout(() => box.remove(), 6500); };
  // changes words on the page for a few seconds, then puts them back
  const reword = (test, to, ms) => { const w = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT), was = []; while (w.nextNode()) { const n = w.currentNode; if (n.parentElement.closest('script,style,select,input') || !n.data.match(test)) continue; was.push([n, n.data]); n.data = n.data.replace(test, to); } setTimeout(() => was.forEach(([n, t]) => { n.data = t; }), ms); };

  const EGGS = {
    couch: { name: 'Between the cushions', hint: 'Somebody should clean that couch.', run: () => { act('egg-couch', 700); const x = one(niche); return { text: `You found some crumbs and a forgotten cutaway: ${x.cut.text}`, href: cutHref(x.cut), link: x.cut.title }; } },
    rug: { name: 'Swept under the rug', hint: 'What are they hiding on the floor? On a phone, search "under the rug."', words: ['under the rug'], run: () => { act('egg-rug', 900); const x = one(lore.filter(x => x.cat === 'Hidden details' && x.eps.length)); return { text: x.text, href: epHref(x.eps[0]), link: `From "${x.eps[0].title}"` }; } },
    stairs: { name: 'Every single step', hint: 'Careful on the way down.', run: () => { act('egg-stairs', 1700); return { text: 'Peter has a history with this staircase.', film: vid('QDT1s5yB-M0'), ...at('10x11') }; } },
    window: { name: 'Lights out', hint: 'It is always daytime out the window. Or tell the house "lights out."', words: ['lights out'], run: () => { const night = page.classList.toggle('egg-night'); return { text: night ? 'Good night, Quahog. The sun comes back up when you close this.' : 'Good morning, Quahog.' }; } },
    knob: { name: 'The hidden channel', hint: 'Keep changing the channel. Fast.', run: () => { const v = one(videos.filter(v => !v[2])); return { text: 'You found the channel that is not in the TV listings.', film: v }; } },
    logo: { name: 'Graduation day', hint: 'You reached the bottom. Now poke the badge, a lot.', run: () => { fly('cap', 16, 'fall'); return { text: 'Congratulations. Your degree in Quahog studies is worth exactly what you paid for it.', href: '#trivia', link: 'Take the final exam' }; } },
    giggity: { name: 'Giggity', hint: 'Say what Quagmire says.', words: ['giggity'], run: () => { act('egg-wiggle', 1500); return { text: 'All right.', film: vid('FJTHvCq6Aio'), ...gag('Giggity') }; } },
    bird: { name: 'Have you heard?', hint: 'Peter\'s favorite record is about an animal.', words: ['surfin bird', 'the bird is the word', 'bird is the word', 'surfin\' bird'], run: () => { fly('bird', 14, 'across'); return { text: 'Everybody has heard about it by now. That was sort of the problem.', ...gag('Surfin') }; } },
    roadhouse: { name: 'Kick it', hint: 'A Patrick Swayze movie, best said with one foot in the air.', words: ['road house', 'roadhouse'], run: () => { fly('boot', 1, 'kick'); act('egg-kick', 1300); return { text: 'Peter saw one movie and never used his hands again.', ...gag('Road House') }; } },
    chicken: { name: 'Feathers everywhere', hint: 'Peter\'s oldest enemy has wings.', words: ['chicken fight', 'giant chicken', 'ernie the giant chicken'], run: () => { fly('feather', 26, 'fall'); act('egg-shake', 900); return { text: 'It all started with an expired coupon.', film: vid('TmGEJavpDIE'), href: '#story/chicken', link: 'The whole feud, start to finish' }; } },
    hwip: { name: 'Say it again', hint: 'A dessert topping that Stewie cannot say the way Brian does.', words: ['cool whip', 'cool hwhip', 'cool hwip'], run: () => { reword(/\b(wh)(?=[aeiy])/gi, (_, w) => w[0] === 'W' ? 'Hwh' : 'hwh', 12000); return { text: 'For the next few seconds, the whole site talks like Stewie. Read the page out loud.', ...gag('Cool Whip') }; } },
    gears: { name: 'Ground gears', hint: 'Peter once had a news segment for complaining.', words: ['grind my gears', 'grinds my gears', 'grinds your gears'], run: () => { fly('gear', 12, 'roll'); return { text: 'The news gave Peter a microphone, which was the first mistake.', film: vid('ZvLIov6RyJQ'), ...at('4x28') }; } },
    scratcher: { name: 'Get one here', hint: 'What does Peter sell at the ballpark?', words: ['buttscratcher', 'butt scratcher'], run: () => { act('egg-scratch', 1500); return { text: 'Sold out. Try the next section over.', film: vid('Fbw5fpy-tPQ') }; } },
    ipecac: { name: 'Last one standing', hint: 'There was one slice of pie and a very bad contest.', words: ['ipecac'], run: () => { act('egg-green', 4000); return { text: 'The site does not feel so good.', film: vid('x7sqj7Hlf0I'), ...at('4x8') }; } },
    yug: { name: 'Sdrawkcab', hint: 'Type the show\'s name in the wrong direction.', words: ['yug ylimaf'], run: () => { act('egg-mirror', 8000, true); return { text: 'Time is running the wrong way. It will fix itself in a few seconds.', ...at('11x4') }; } },
    knee: { name: 'That looked painful', hint: 'Peter fell down once and held on to one body part for ages.', words: ['my knee', 'hurt knee', 'hurts his knee', 'peter\'s knee'], run: () => { act('egg-breathe', 6500); return { text: 'Breathe in. Breathe out. Keep doing that for much too long.', film: vid('LTE_2Cmx79A'), ...gag('hurts his knee') }; } },
    ohno: { name: 'Through the wall', hint: 'Two words that bring a pitcher through the bricks.', words: ['oh no'], run: () => { fly('brick', 22, 'burst'); act('egg-shake', 900); return { text: 'Nobody ever pays for the wall.', ...gag('Kool-Aid') }; } },
    tube: { name: 'Overstocked', hint: 'Al Harrington ordered far too many of these.', words: ['tube man', 'wacky waving', 'inflatable arm', 'al harrington'], run: () => {
      if (!calm.matches) { const d = document.createElement('div'); d.className = 'eggtube'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = '<svg viewBox="0 0 200 420"><g stroke="#111" stroke-width="5" stroke-linejoin="round"><g class="t1"><path d="M70 420V210h60v210z" fill="#d2161e"/><g class="t2"><path d="M70 214V60q30-34 60 0v154z" fill="#d2161e"/><path class="al" d="M72 120Q20 110 6 40l18-8q16 50 50 54z" fill="#ffd60a"/><path class="ar" d="M128 120q52-10 66-80l-18-8q-16 50-50 54z" fill="#ffd60a"/><circle cx="88" cy="78" r="5"/><circle cx="112" cy="78" r="5"/><path d="M86 98q14 14 28 0" fill="none"/></g></g></g></svg>'; document.body.append(d); setTimeout(() => d.remove(), 9000); }
      return { text: 'Everything must go, especially this thing.', ...gag('tube man') }; } },
    phony: { name: 'Exposed', hint: 'What does that kid in the red hat keep calling people?', words: ['big fat phony', 'phony'], run: () => { document.querySelectorAll('main section:not([hidden]) h1,main section:not([hidden]) h2').forEach(h => { const s = document.createElement('small'); s.className = 'eggphony'; s.textContent = 'phony!'; s.setAttribute('aria-hidden', 'true'); h.append(s); setTimeout(() => s.remove(), 9000); }); return { text: 'Every heading on this page has been called out.', ...gag('phony') }; } },
    multi: { name: 'Another universe', hint: 'Up, up, down, down, and so on. Or just name every universe at once.', words: ['multiverse'], run: () => { act('egg-multi', 9000, true); return { text: 'You are now visiting a universe where the site was painted by somebody else.', ...at('8x1') }; } }
  };
  const ids = Object.keys(EGGS);
  if (Object.values(EGGS).some(e => !e.hint)) throw new Error('a secret has no hint');

  // ---- the card, the counter in the footer, and the list ----
  const say = document.createElement('aside'); say.id = 'eggsay'; say.hidden = true; say.setAttribute('role', 'status'); document.body.append(say);
  const list = document.createElement('dialog'); list.id = 'egglist'; list.setAttribute('aria-labelledby', 'eggh'); document.body.append(list);
  const count = () => { $('eggs').textContent = `Secrets found: ${ids.filter(i => found.has(i)).length} of ${ids.length}`; };
  const show = () => { recall(); count(); list.innerHTML = `<h2 id="eggh" tabindex="-1" autofocus>Secrets</h2><p>${ids.filter(i => found.has(i)).length} of ${ids.length} found. Some are in the living room on the home page. For the rest, type the right words in the search box or anywhere on a page.</p><ul>${ids.map(i => `<li${found.has(i) ? ' class="got"' : ''}><b>${found.has(i) ? esc(EGGS[i].name) : 'Not found yet'}</b> ${esc(EGGS[i].hint)}</li>`).join('')}</ul><div class="row"><button class="btn go" data-egg="shut">Close</button>${found.size ? '<button class="lk" data-egg="reset">Hide them all again</button>' : ''}</div>`; if (!list.open) list.showModal(); list.scrollTop = 0; };
  const hatch = id => {
    recall(); const first = !found.has(id), e = EGGS[id]; if (id !== 'window') page.classList.remove('egg-night'); const r = e.run() || {}; found.add(id); try { localStorage.setItem(EGG_KEY, JSON.stringify([...found])); } catch { /* the secrets still work */ }
    count(); const n = ids.filter(i => found.has(i)).length;
    say.innerHTML = `<p class="code">${first ? `Secret ${n} of ${ids.length}` : 'Secret'}</p><h2>${esc(e.name)}</h2><p>${esc(r.text)}</p>${r.film ? tube(r.film) : ''}<div class="row">${r.href ? `<a class="btn" href="${r.href}">${esc(r.link)}</a>` : ''}<button class="lk" data-egg="hush">Close</button></div>${first && n === ids.length ? '<p><b>That is all of them. Go outside.</b></p>' : ''}`;
    say.hidden = false; shown = Date.now();
  };
  let shown = 0; addEventListener('hashchange', () => { if (!say.hidden && Date.now() - shown > 1500 && matchMedia('(max-width:760px)').matches) hush(); }); // on a phone the card covers half the screen, so it does not follow to the next page
  let from = null; say.addEventListener('focusin', e => { if (!say.contains(e.relatedTarget)) from = e.relatedTarget; });
  const hush = () => { if (say.contains(document.activeElement)) (from?.getClientRects().length ? from : $('main')).focus({ preventScroll: true }); from = null; say.hidden = true; say.innerHTML = ''; page.classList.remove('egg-night'); }; // closing the card also turns the lights back on
  say.addEventListener('click', e => { if (e.target.closest('a,[data-egg="hush"]')) setTimeout(hush); });
  list.addEventListener('click', e => { const b = e.target.closest('[data-egg]'); if (b?.dataset.egg === 'shut' || e.target === list) list.close(); else if (b) { found.clear(); page.classList.remove('egg-night'); try { localStorage.removeItem(EGG_KEY); } catch { /* nothing saved */ } count(); show(); } });
  $('eggs').addEventListener('click', show); count();
  addEventListener('keydown', e => { if (e.key === 'Escape' && !say.hidden && !list.open) hush(); });

  // ---- the living room ----
  for (const [sel, id, label] of [['.couch', 'couch', 'Look between the couch cushions'], ['.rug', 'rug', 'Look under the rug'], ['.stairs', 'stairs', 'Climb the stairs'], ['.window', 'window', 'Look out the window']]) {
    const el = document.querySelector('#v-explore ' + sel); if (!el) continue;
    el.removeAttribute('aria-hidden'); el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', label); el.classList.add('poke');
    el.addEventListener('click', () => hatch(id)); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hatch(id); } });
  }
  let turns = []; $('channel').addEventListener('click', () => { const now = Date.now(); turns = [...turns.filter(t => now - t < 5000), now]; if (turns.length > 6) { turns = []; hatch('knob'); } });
  let taps = []; document.querySelector('.flogo').addEventListener('click', e => { e.preventDefault(); const now = Date.now(); taps = [...taps.filter(t => now - t < 4000), now]; if (taps.length > 4) { taps = []; hatch('logo'); } else if (taps.length === 1) setTimeout(() => { if (taps.length === 1) { taps = []; location.hash = 'explore'; scrollTo(0, 0); } }, 700); });

  // ---- words, typed in the search box or anywhere else on the page ----
  const flat = s => s.toLowerCase().replace(/[’‘]/g, '\'').replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
  const words = ids.flatMap(i => (EGGS[i].words || []).map(w => [w, i])).sort((a, b) => b[0].length - a[0].length);
  let last = ''; const heard = (text, whole) => { const hit = words.find(([w]) => whole ? text === w || (w.length > 6 && text.includes(w)) : text.endsWith(w)); if (!hit) { last = ''; return false; } if (last === hit[1] && whole) return true; last = hit[1]; hatch(hit[1]); return true; };
  let wait; $('q').addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => heard(flat($('q').value), true), 600); });
  $('find').addEventListener('submit', () => { clearTimeout(wait); heard(flat($('q').value), true); });
  const CODE = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a'.split(' '); let keys = [], typed = '';
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('input,select,textarea')) return;
    keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-CODE.length); if (keys.join() === CODE.join()) { keys = []; hatch('multi'); }
    if (e.key.length === 1) { typed = (typed + e.key.toLowerCase()).slice(-30); if (heard(flat(typed + (e.key === ' ' ? '' : '')), false)) typed = ''; }
  });
};
