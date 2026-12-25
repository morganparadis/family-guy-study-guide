// What to do next: one suggestion at a time, always there while driving around, with an arrow and a line to it on the round map.
// The suggestions take turns (a mission, a sight, a race, a tape, a chase, a boat ride), so there is always something new one step ahead.
// Doing the one on the card pays a little extra, and every fifth pays a lot. Kept in play.save.next: { turn, done }.
// buildNext(ctx) returns { now: { kind, title, sub, far, x, z } or null, done, of, another(), update }.
import { wayTo, wayToTape } from './first.js';

const PAY = 25, BIG = 150, OF = 5, GREEN = '#58c93f';

export const buildNext = ctx => {
  const { play } = ctx, save = play.save, car = ctx.car.state, say = (t, ms) => ctx.look.hud.message(t, ms);
  const rec = save.next = { turn: 0, done: 0, ...save.next }; rec.turn = Math.max(0, rec.turn | 0); rec.done = Math.max(0, rec.done | 0);
  const away = o => Math.hypot(o.x - car.x, o.z - car.z), nearest = list => { let best = null, low = 1e9; for (const o of list) { const d = away(o) - (now && o.x === now.x && o.z === now.z ? 60 : 0); /* it does not flip between two at the same distance */ if (d < low) { low = d; best = o; } } return best; };
  // each kind: how much of it is done, and the next one of it, or null when there is none to suggest
  const KINDS = [
    { id: 'answer', count: () => Math.min(3, save.stats.trivia?.right || 0), pick: () => (save.stats.trivia?.right || 0) < 3 ? { title: 'Answer three questions', sub: `${save.stats.trivia?.right || 0} of 3 right. Arches pop up as you drive` } : null },
    { id: 'mission', count: () => (ctx.missions?.spots || []).filter(s => save.missions?.[s.m.id]?.medal > 0).length, pick: () => { const s = ctx.missions?.nextUp?.(); return s && { title: s.m.title, sub: `Mission, chapter ${s.m.chapter}`, x: s.x, z: s.z }; } },
    { id: 'sight', count: () => save.sights?.found?.length || 0, pick: () => { const s = nearest((ctx.life?.sights?.list || []).filter(s => !s.found)); return s && { title: 'Stop at the odd sight', sub: 'Hidden joke', x: s.x, z: s.z }; } },
    { id: 'race', count: () => Object.values(save.races?.best || {}).filter(m => m.medal > 0).length, pick: () => { const s = (ctx.races?.spots || []).find(s => !(save.races?.best?.[s.id]?.medal > 0)); return s && { title: s.def.title, sub: 'Race for a medal', x: s.x, z: s.z }; } },
    { id: 'tape', count: () => save.found.length, pick: () => { const t = nearest((ctx.collect?.tapes || []).filter(t => !t.found)); return t && { title: 'Find a hidden tape', sub: 'A real clip', x: t.x, z: t.z, tape: t }; } },
    { id: 'chase', count: () => (ctx.chases?.list || []).filter(c => c.medal > 0).length, pick: () => { const i = (ctx.chases?.list || []).findIndex(c => !c.locked && !c.medal), s = i >= 0 && ctx.chases.spots?.find(s => s.i === i); return s ? { title: ctx.chases.list[i].title, sub: 'Big chase', x: s.x, z: s.z } : null; } },
    { id: 'boat', count: () => Math.min(1, save.boats?.rides || 0), pick: () => { const h = !(save.boats?.rides > 0) && ctx.world.net.named?.harbor; return ctx.boats && h ? { title: 'Take out the speedboat', sub: 'At the harbor', x: h.drive?.x ?? h.x, z: h.drive?.z ?? h.z } : null; } },
  ];
  const counts = new Map(); let now = null, line = null, checkT = 0, routeT = 0, wait = 0, bonus = null, tipT = 0; const pin = { x: 0, z: 0, color: GREEN, shape: 'ring', edge: true };
  const choose = () => { const was = now, held = now; let got = null; now = null; for (let k = 0; k < KINDS.length && !got; k++) { const n = (rec.turn + k) % KINDS.length; now = held; got = KINDS[n].pick(); now = null; if (got) { rec.turn = n; now = { kind: KINDS[n].id, far: was?.far || 0, ...got }; } } if (now?.x !== was?.x || now?.z !== was?.z) routeT = 0; };
  const drop = () => { if (line && play.route === line) play.route = null; line = null; play.pins.delete('next'); };
  const another = () => { rec.turn = (rec.turn + 1) % KINDS.length; choose(); play.keep(); return now; };
  const check = first => { // did anything get done since the last look?
    let hit = false; for (const k of KINDS) { const n = k.count(), was = counts.get(k.id); counts.set(k.id, n); if (!first && n > was && now?.kind === k.id && !(k.id === 'answer' && n < 3)) hit = true; }
    if (hit) { rec.done++; bonus = rec.done % OF ? PAY : BIG; wait = 2.5; /* after the thing's own reward has been read */ rec.turn = (rec.turn + 1) % KINDS.length; play.keep(); } choose(); if (now?.kind !== 'mission') ctx.missions?.nextUp?.(); /* its star keeps the arrow on the round map */ };
  const update = dt => {
    const free = !play.busy && !ctx.menu?.screen && !ctx.first?.fresh;
    if ((checkT -= dt) <= 0) { checkT = .5; check(!counts.size || !!ctx.first?.active); /* the lessons have rewards of their own */ if (now && now.x !== undefined) now.far = Math.round(away(now) / 10) * 10; }
    if (wait > 0 && free) wait -= dt; if (bonus && free && wait <= 0 && !ctx.trivia?.busy && !ctx.missions?.fx?.hud.open) { const n = bonus; bonus = null; play.earn(n, 'next'); say(n === BIG ? `${OF} goals done! +${BIG} coins` : `Goal done! +${PAY} coins`, 2600); }
    if (!free || !now || now.x === undefined || (ctx.cops?.stars || 0) > 0) { drop(); return; }
    if (tipT > 0) tipT -= dt; else if ((now.kind === 'mission' || now.kind === 'race' || now.kind === 'chase') && car.speed >= 12 && away(now) < 7 && !ctx.trivia?.busy) { tipT = 25; say('Stop in the ring to start', 2200); } // its card only comes up for a slow car
    pin.x = now.x; pin.z = now.z; play.pins.set('next', pin);
    if (play.goal || (play.route && play.route !== line)) { line = null; return; }                       // the player asked the map for directions: those come first
    if ((routeT -= dt) <= 0) { routeT = 2; play.route = line = now.tape ? wayToTape(ctx, now.tape) : wayTo(ctx, now.x, now.z); } };
  return { update, another, get now() { return now; }, get done() { return rec.done % OF; }, of: OF, big: BIG };
};
