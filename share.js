// Share buttons, on every page of the site. Any element with data-share opens the box; a page gets its button by itself.
// data-share="page" shares the page, "result" the game that just ended, and "this" the thing the button sits in.
// data-text, data-pic (a picture's address) and data-url say more about it. The picture for Instagram is drawn here and never leaves the browser.
const fgShare = (() => {
  const SITE = 'https://familyguystudyguide.com/', $ = (q, r = document) => r.querySelector(q), esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), base = $('script[src*="share.js"]')?.src || location.href;
  const flat = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), tidy = (s, n = 200) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n).replace(/\s\S*$/, '') + '...' : s; };
  const GAMES = { daily: 'the Daily Quiz', sprint: 'Sixty Seconds', who: 'a character quiz', redo: 'the makeup test', sort: 'Sort it out', order: 'What came first?', plot: 'Put the story in order', zoom: 'Zoomed In', match: 'Memory Match', clam: 'Last Call at the Clam', casting: 'Casting call', tunes: 'Whose number is it?', clues: 'Five clues', lie: 'Two truths and a lie', course: 'the whole show course' };
  const showing = () => [...document.querySelectorAll('main > section[id^="v-"]')].find(x => x.offsetParent !== null) || $('#main') || document.body;
  // the page everybody can open, with its own picture in the preview, where there is one
  const still = async () => {
    if (location.pathname !== '/' || !location.hash) return SITE + location.pathname.slice(1);
    const [v, a = '', b = ''] = location.hash.slice(1).split('/'), h1 = $('h1', showing())?.textContent || '', m = a.match(/^(\d+)x(\d+)(b?)$/), ep = m && (+m[2] || m[3] ? `s${m[1].padStart(2, '0')}e${m[2].padStart(2, '0')}-` : `s${m[1].padStart(2, '0')}-special-`);
    const at = v === 'ep' && ep ? `episodes/${ep}${flat(h1)}/` : v === 'cut' && ep ? `cutaways/${ep}${b}/` : v === 'song' && ep ? `songs/${ep}${b}/` : a && { who: `characters/${a}/`, story: `storylines/${a}/`, town: `places/${a}/`, guests: `guests/${a}/`, lists: `lists/${a}/` }[v] || !a && { story: 'storylines/', cutaways: 'cutaways/', episodes: 'episodes/', characters: 'characters/', songs: 'songs/', lists: 'lists/', lore: 'lore/', canon: 'canon/', guests: 'guests/', ontv: 'ontv/' }[v];
    if (at) try { if ((await fetch('/' + at, { method: 'HEAD' })).ok) return SITE + at; } catch { /* the page's own address will do */ }
    return SITE + location.hash;
  };
  const picIn = r => { const i = [...r.querySelectorAll('img, video')].find(x => x.offsetParent !== null && x.getBoundingClientRect().width > 90 && (x.poster || x.currentSrc || x.src) && !x.closest('.pop, header, footer')); return i ? i.poster || i.currentSrc || i.src : ''; };
  const what = async b => {
    const kind = b.dataset.share, home = kind === 'page' ? showing() : b.closest('.end, li, .card, section, .mis-end') || showing(), set = b.dataset;
    if (set.card) return { head: set.head, text: set.text, url: set.url, pic: set.pic || '', card: JSON.parse(set.card) };
    if (set.text) return { head: set.head || set.text, say: set.say || '', text: set.text, url: set.url || SITE, pic: set.pic || (kind === 'this' ? picIn(home) : '') };
    if (kind === 'result') {
      const [v, g] = location.hash.slice(1).split('/'), h = tidy($('h2, h3', home)?.textContent, 90), mine = h.replace(/^You\b/, 'I').replace(/\byou\b/g, 'me').replace(/\byour\b/gi, 'my').replace(/^Nobody/, 'nobody'), game = v === 'play' ? GAMES[g] : v === 'fake' ? 'Real or Fake Cutaway' : '';
      return { head: mine, say: game ? game[0].toUpperCase() + game.slice(1).replace(/^the /i, 'the ') : '', text: `${mine.replace(/[.!?]$/, '')}${game ? ` in ${game}` : ''} on the Family Guy Study Guide. Beat that.`, url: SITE + (v === 'play' ? '#play/' + g : v === 'fake' ? '#fake' : ''), pic: picIn(home) };
    }
    const h1 = tidy($('h1:not(.sr)', home)?.textContent || $('h2', home)?.textContent || document.title.split(' - ')[0].split(' | ')[0], 90), p = tidy($('h1:not(.sr)', home)?.parentElement.querySelector('p:not(.meta)')?.textContent || $('meta[name=description]')?.content, 170);
    return { head: h1, say: p, text: `${h1}, on the Family Guy Study Guide`, url: await still(), pic: picIn($('.top, .st-hero', home) || home) || picIn(home) };
  };

  // ---- the picture: 1080 by 1350, the tallest a feed shows ----
  const load = src => new Promise(ok => { if (!src) return ok(null); const i = new Image(), t = setTimeout(() => ok(null), 6000); i.crossOrigin = 'anonymous'; i.onload = () => { clearTimeout(t); ok(i); }; i.onerror = () => { clearTimeout(t); ok(null); }; i.src = src + (/^https?:\/\/(?!localhost|familyguystudyguide)/.test(src) ? (src.includes('?') ? '&' : '?') + 'share=1' : ''); }); // its own copy: the one on the page was fetched without leave to be drawn
  const wrap = (g, t, w) => { const out = []; let l = ''; for (const x of t.split(' ')) { if (l && g.measureText(l + ' ' + x).width > w) { out.push(l); l = x; } else l = l ? l + ' ' + x : x; } return l ? [...out, l] : out; };
  const draw = async s => {
    const W = 1080, H = 1350, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d'), F = '"Lilita One","Arial Black",sans-serif', T = '"Libre Franklin",Arial,sans-serif', [own, logo, tv] = await Promise.all([load(s.pic), load(new URL('header-logo.webp', base).href), s.pic ? null : load(new URL('logo.webp', base).href), document.fonts?.load(`80px "Lilita One"`).catch(() => {}), document.fonts?.load(`600 40px "Libre Franklin"`).catch(() => {})]);
    const pic = own || tv || (s.pic && await load(new URL('logo.webp', base).href)); // nothing to show: the site's own TV
    g.fillStyle = '#d2161e'; g.fillRect(0, 0, W, H); if (logo) { const w = 760, h = w * logo.height / logo.width; g.drawImage(logo, (W - w) / 2, 44, w, h); }
    const x = 60, y = 260, w = W - 120, h = H - y - 130, ph = pic ? 620 : 0; g.fillStyle = '#111'; g.fillRect(x + 12, y + 12, w, h); g.fillStyle = '#fff'; g.fillRect(x, y, w, h);
    if (pic && !own) { g.fillStyle = '#ffd60a'; g.fillRect(x, y, w, ph); const k = Math.min(w / pic.width, (ph - 40) / pic.height); g.drawImage(pic, x + (w - pic.width * k) / 2, y + 20, pic.width * k, pic.height * k); g.fillStyle = '#111'; g.fillRect(x, y + ph, w, 10); }
    else if (pic) { const k = Math.max(w / pic.width, ph / pic.height), iw = w / k, ih = ph / k; g.drawImage(pic, (pic.width - iw) / 2, (pic.height - ih) * (pic.height > pic.width ? .12 : .5), iw, ih, x, y, w, ph); g.fillStyle = '#111'; g.fillRect(x, y + ph, w, 10); }
    g.lineWidth = 10; g.strokeStyle = '#111'; g.strokeRect(x, y, w, h); g.fillStyle = '#111'; g.textBaseline = 'top'; const room = h - ph - 90;
    let size = pic ? 92 : 130, head, say; for (;; size -= 6) { g.font = `400 ${size}px ${F}`; head = wrap(g, s.head, w - 100); g.font = `600 38px ${T}`; say = s.say ? wrap(g, s.say, w - 100).slice(0, pic ? 4 : 8) : []; if (size < 46 || head.length * size * 1.06 + (say.length ? 26 + say.length * 50 : 0) <= room && head.every(l => { g.font = `400 ${size}px ${F}`; return g.measureText(l).width <= w - 100; })) break; }
    let ty = y + ph + 50; g.font = `400 ${size}px ${F}`; for (const l of head) { g.fillText(l, x + 50, ty); ty += size * 1.06; } ty += 26; g.font = `600 38px ${T}`; for (const l of say) { if (ty > y + h - 60) break; g.fillText(l, x + 50, ty); ty += 50; }
    g.fillStyle = '#ffd60a'; g.font = `400 46px ${F}`; g.textAlign = 'center'; g.fillText('familyguystudyguide.com', W / 2, H - 88); return new Promise(ok => c.toBlob(ok, 'image/png'));
  };

  // ---- a profile: a report card with the numbers and the friend code, 1080 by 1350 ----
  const report = async s => {
    const W = 1080, H = 1350, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = c.getContext('2d'), F = '"Lilita One","Arial Black",sans-serif', T = '"Libre Franklin",Arial,sans-serif', z = s.card, [own, logo] = await Promise.all([load(s.pic), load(new URL('header-logo.webp', base).href), document.fonts?.load(`80px "Lilita One"`).catch(() => {}), document.fonts?.load(`600 40px "Libre Franklin"`).catch(() => {})]);
    const rect = (x, y, w, h, fill, line = 8) => { g.fillStyle = fill; g.fillRect(x, y, w, h); g.lineWidth = line; g.strokeStyle = '#111'; g.strokeRect(x, y, w, h); }, fit = (t, w, size, face) => { do g.font = `${face === F ? 400 : 700} ${size}px ${face}`; while (g.measureText(t).width > w && (size -= 2) > 18); return size; }, put = (t, x, y, w, size, face, fill) => { size = fit(t, w, size, face); g.fillStyle = fill; g.fillText(t, x, y); return size; };
    g.textBaseline = 'alphabetic'; g.fillStyle = '#d2161e'; g.fillRect(0, 0, W, H); if (logo) { const w = 640, h = w * logo.height / logo.width; g.drawImage(logo, (W - w) / 2, 36, w, h); }
    g.fillStyle = '#111'; g.fillRect(62, 232, 980, 996); rect(50, 220, 980, 996, '#fff', 10);
    rect(90, 260, 330, 330, '#ffd60a'); if (own) { const k = Math.max(330 / own.width, 330 / own.height), w = 330 / k, h = 330 / k; g.drawImage(own, (own.width - w) / 2, (own.height - h) * (own.height > own.width ? .12 : .5), w, h, 90, 260, 330, 330); g.strokeRect(90, 260, 330, 330); } else { g.textAlign = 'center'; put('?', 255, 510, 300, 240, F, '#111'); }
    g.textAlign = 'left'; put(z.name, 460, 345, 535, 88, F, '#111'); put(z.rank, 460, 410, 535, 44, T, '#111'); put(`${z.points.toLocaleString('en-US')} points`, 460, 490, 535, 64, F, '#d2161e');
    rect(460, 520, 530, 70, '#ffd60a', 6); g.textAlign = 'center'; put(`Friend code: ${z.code}`, 725, 568, 500, 38, T, '#111');
    z.cells.forEach(([n, t], i) => { const x = 90 + i % 2 * 460, y = 630 + Math.floor(i / 2) * 190; rect(x, y, 440, 170, '#fff6cf', 6); put((n || 0).toLocaleString('en-US'), x + 220, y + 92, 400, 84, F, '#d2161e'); put(t, x + 220, y + 142, 400, 34, T, '#111'); });
    put('familyguystudyguide.com', W / 2, H - 50, 900, 46, F, '#ffd60a'); return new Promise(ok => c.toBlob(ok, 'image/png'));
  };

  // ---- the box ----
  let box, now, blob, link = '';
  const style = `.sh{border:4px solid #111;padding:0;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);background:#fff;color:#111;font:16px/1.45 "Libre Franklin",system-ui,sans-serif}.sh::backdrop{background:rgba(0,0,0,.6)}.sh-in{display:grid;gap:12px;padding:18px}.sh h2{font:400 28px/1.1 "Lilita One","Arial Black",sans-serif;margin:0;padding-right:48px}.sh-pic{aspect-ratio:4/5;width:min(210px,50vw);margin:auto;border:4px solid #111;background:#eee}.sh-pic img{display:block;width:100%;height:100%}.sh-to{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sh-to button:last-child:nth-child(even){grid-column:1/-1}.sh-to>*{min-height:48px;display:grid;place-items:center;padding:6px 10px;border:3px solid #111;background:#fff;color:#111;font:800 16px/1.2 "Libre Franklin",system-ui,sans-serif;text-decoration:none;cursor:pointer;text-align:center}.sh-to>.go{grid-column:1/-1;background:#d2161e;color:#fff}.sh-to>*:hover{background:#ffd60a;color:#111}.sh-to>:focus-visible,.sh-x:focus-visible{outline:4px solid #2f7fc1;outline-offset:2px}.sh-x{position:absolute;right:10px;top:10px;width:44px;height:44px;border:3px solid #111;background:#ffd60a;color:#111;font:800 22px/1 sans-serif;cursor:pointer}.sh p{margin:0;overflow-wrap:anywhere}.sh p a{color:#a30f17}.sh p:empty{display:none}`;
  const say = t => { $('[role=status]', box).textContent = t; }, save = () => { const a = Object.assign(document.createElement('a'), { href: link, download: `family-guy-study-guide-${flat(now.head).slice(0, 40)}.png` }); a.click(); };
  const open = async b => {
    if (!box) { document.head.append(Object.assign(document.createElement('style'), { textContent: style })); box = document.createElement('dialog'); box.className = 'sh'; box.setAttribute('aria-label', 'Share'); document.body.append(box); for (const t of ['keydown', 'keyup', 'wheel', 'touchstart', 'pointerdown']) box.addEventListener(t, e => e.stopPropagation(), { passive: true }); box.addEventListener('click', press); box.addEventListener('close', () => { if (link) URL.revokeObjectURL(link); link = ''; blob = null; }); }
    const mine = now = await what(b), t = encodeURIComponent(now.text), u = encodeURIComponent(now.url), a = (href, name) => `<a target="_blank" rel="noopener" href="${href}">${name}</a>`;
    box.innerHTML = `<div class="sh-in"><h2>Share this</h2><button type="button" class="sh-x" data-to="shut" aria-label="Close">\u00d7</button><div class="sh-pic"></div><p>${esc(now.text)} <a href="${esc(now.url)}">${esc(now.url.replace(/^https:\/\//, ''))}</a></p><div class="sh-to"><button type="button" class="go" data-to="both">Share</button><button type="button" data-to="insta">Instagram</button>${a(`https://x.com/intent/post?text=${t}&url=${u}`, 'X')}${a(`https://www.facebook.com/sharer/sharer.php?u=${u}`, 'Facebook')}${a(`https://www.reddit.com/submit?title=${t}&url=${u}`, 'Reddit')}<button type="button" data-to="copy">Copy link</button>${window.ClipboardItem ? '<button type="button" data-to="photo">Copy picture</button>' : ''}<button type="button" data-to="save">Save picture</button></div><p role="status"></p></div>`;
    if (!box.open) box.showModal(); const got = await (now.card ? report : draw)(now).catch(() => null); if (now !== mine || !box.open) return; blob = got; if (!blob) { $('.sh-pic', box).remove(); return; } link = URL.createObjectURL(blob); $('.sh-pic', box).innerHTML = `<img src="${link}" alt="The picture that goes with it">`;
  };
  // One tap copies the words and the link, with the picture along for apps that paste both, like mail. The picture is never copied by itself here: apps that find one drop the words. "Copy picture" does that
  const both = () => {
    const words = `${now.text} ${now.url}`, plain = () => navigator.clipboard.writeText(words).then(() => say('Copied to clipboard: the words and the link. For the picture, use Save picture.'), () => say(words)); if (!blob || !window.ClipboardItem || !navigator.clipboard?.write) return plain();
    const text = (type, t) => new Blob([t], { type }), rich = new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(text('text/html', `<img src="${f.result}" width="360" alt=""><p>${esc(now.text)} <a href="${esc(now.url)}">${esc(now.url)}</a></p>`)); f.onerror = no; f.readAsDataURL(blob); });
    return navigator.clipboard.write([new ClipboardItem({ 'text/plain': text('text/plain', words), 'text/html': rich })]).then(() => say('Copied to clipboard: the words and the link. For the picture, use Copy picture.'), plain);
  };
  const press = async e => {
    if (e.target === box) return box.close(); const to = e.target.closest('[data-to]')?.dataset.to; if (!to) return; if (to === 'shut') return box.close();
    const file = blob && new File([blob], 'family-guy-study-guide.png', { type: 'image/png' }), can = file && navigator.canShare?.({ files: [file] });
    if (to === 'both') { const phone = navigator.share && matchMedia('(pointer:coarse)').matches; both(); if (phone) navigator.share(can ? { files: [file], text: `${now.text} ${now.url}` } : { title: now.head, text: now.text, url: now.url }).catch(() => {}); }
    else if (to === 'copy') navigator.clipboard.writeText(now.url).then(() => say('The link is copied.'), () => say(now.url));
    else if (!blob) say('The picture is not ready yet. Try again in a moment.');
    else if (to === 'photo') navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).then(() => say('The picture is copied.'), () => say('This browser would not copy it. Use Save picture.'));
    else if (to === 'save') { save(); say('The picture is saved.'); }
    else if (can && matchMedia('(pointer:coarse)').matches) navigator.share({ files: [file] }).catch(x => { if (x.name !== 'AbortError') { save(); say('The picture is saved. Post it from the Instagram app.'); } });
    else { save(); say('Instagram does not take posts from websites, so the picture is saved. Post it from the app or from instagram.com.'); }
  };
  document.addEventListener('click', e => { const b = e.target.closest?.('[data-share]'); if (b && !b.closest('.sh')) { e.preventDefault(); e.stopPropagation(); open(b); } }, true); // before the driving game's own boxes, which keep clicks to themselves

  // ---- a button near the top of every page ----
  const put = () => {
    if (!$('#main')) return; const r = showing(); if (r.id === 'v-explore' || r.querySelector('[data-share="page"]') || /^#(play|trivia|fake|cards|scores)/.test(location.hash)) return;
    const row = $('.top .row.do', r), h1 = $('h1:not(.sr)', r); if (!row && !h1) return; const b = Object.assign(document.createElement('button'), { type: 'button', className: 'btn', textContent: 'Share' }); b.dataset.share = 'page';
    if (row) row.append(b); else { const d = document.createElement('div'); d.className = 'row do'; d.append(b); (h1.closest('.st-title, .top > div, .top') || h1.parentElement).append(d); }
  };
  let due = 0; const later = () => { due ||= setTimeout(() => { due = 0; put(); }, 200); }; if ($('#main')) { new MutationObserver(later).observe($('#main'), { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); later(); }
  return { open, draw };
})();
if (typeof window !== 'undefined') window.fgShare = fgShare;
