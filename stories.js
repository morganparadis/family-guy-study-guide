// Every episode's whole story, beat by beat, from data/stories-1.js to stories-4.js: the comic strip on an episode's page,
// and the game "Put the story in order." scripts/pages.mjs uses the same strip.
const STORIES = new Map(); // '4x12' -> [{ kind, text }]
const readStories = () => {
  if (STORIES.size) return STORIES;
  for (const l of [STORIES_1_RAW, STORIES_2_RAW, STORIES_3_RAW, STORIES_4_RAW].join('\n').split('\n')) {
    const [s, e, kind, text] = l.trim().split('|'); if (!text) continue;
    const k = s + 'x' + e; STORIES.has(k) ? STORIES.get(k).push({ kind, text }) : STORIES.set(k, [{ kind, text }]);
  }
  return STORIES;
};
const STORY_KIND = { open: 'Opening scene', A: 'Main story', B: 'Second story', C: 'Third story', end: 'The end' };
// shots: one picture or null for each beat, from pics.beats
// faces: for a beat, small portraits of the people in it
const storyPanels = (beats, shots, esc, draw, faces = () => '') => `<ol class="tale">${beats.map((b, i) => `<li class="t-${b.kind}${shots[i] ? ' has' : ''}">${shots[i] ? `<div class="t-pic">${draw(shots[i])}</div>` : ''}<div class="t-say"><b>${STORY_KIND[b.kind]}</b><div class="t-in">${shots[i] ? '' : faces(b.text)}<p>${esc(b.text)}</p></div></div></li>`).join('')}</ol>`;
const tFaces = l => { const x = l.filter(Boolean); return x.length ? `<span class="t-who">${x.join('')}</span>` : ''; };
const storyStrip = (ep, h, used) => {
  const beats = STORIES.get(ep.s + 'x' + ep.n); if (!beats) return '';
  return `<section aria-labelledby="tale-h"><h2 id="tale-h">The whole story</h2>${storyPanels(beats, h.pics.beats(ep, beats.map(b => b.text), used), h.esc, p => p.clip ? h.play(p.clip) : h.showPic(p), t => tFaces(h.pics.cast(t, ep).map(h.faceOf)))}</section>`;
};

// ---- put the story in order ----
// The beats of two stories in one episode can go side by side, so nobody could know which comes first. The five all come from one story, plus the opening and the end.
const plotBeats = beats => {
  const one = k => beats.filter(b => b.kind === k || b.kind === 'open' || b.kind === 'end'), l = ['A', 'B', 'C'].map(one).filter(l => l.length > 4);
  return l.length ? l : null;
};
const GRIM = /\b(rap(e|es|ed|ist)|suicid|kill (him|her)self|strangl|molest|abus|assault|overdos|hitler|nazi|holocaust|abortion|miscarr|slave)/i; // too sad or cruel to make a game of
// While somebody is sorting, a moment is only its first sentence, or two when the first is very short. A period after a title or an initial does not end a sentence.
const plotBrief = t => { const l = t.split(/(?<!\b(?:Dr|Mr|Mrs|Ms|St|Jr|Sr|vs|No|[A-Z])\.)(?<=[.!?]["']?)\s+(?=["']?[A-Z])/); let s = l.shift(); while (l.length && s.length < 45) s += ' ' + l.shift(); return s; };
const plotGame = h => {
  const { esc, shuffle, byCode, epHref, scene, faceOf, F, rack } = h, all = [...STORIES].filter(([, b]) => !GRIM.test(b.map(x => x.text).join(' '))).map(([k, b]) => [byCode(k), plotBeats(b)]).filter(x => x[0] && x[1]); let seen = [], ep;
  const deal = () => {
    seen = seen.slice(-Math.floor(all.length / 2)); const [e, l] = shuffle(all.filter(x => !seen.includes(x[0])))[0]; seen.push(ep = e);
    const beats = shuffle(l)[0], keep = new Set(shuffle(beats).slice(0, 5)); return beats.filter(b => keep.has(b));
  };
  rack({ key: 'plot', more: ['Next story', 'Try another story'], deal: run => {
    const want = deal().map(x => ({ ...x, brief: plotBrief(x.text) }));
    return { want, after: `<a class="btn" href="${epHref(ep)}">Read the whole story</a>`, pic: () => '', note: x => STORY_KIND[x.kind],
      top: () => `<div class="row spread"><b>Put the story in order</b><b>${run ? `${run} in a row` : F.best.plot ? `Best run: ${F.best.plot}` : 'The start goes at the top'}</b></div><div class="pl-ep">${scene(ep) || faceOf('peter')}<div><h2>${esc(ep.title)}</h2><p>${ep.code}. Put these five moments in order, with the first at the top. Drag them, or use the arrows. Getting it right pays 4 points, and more when you do it several times in a row.</p></div></div>` };
  } });
};
