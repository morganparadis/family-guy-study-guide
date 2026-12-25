// Hidden sights: one small joke near each of 42 named places. Stop beside one to read its caption; every fifth asks one trivia question.
// Kept in play.save.sights: { found: [ids], asked: how many of the every-fifth questions have been answered }.
import { SIGHTS } from './life-data.js';
import { NAMES } from './buildings-names.js';
import { sightModels } from './life-models.js';

const PAY = 25, BONUS = 60, EVERY = 5, HOMES = { griffin: 'the Griffins\' house', swanson: 'the Swansons\' house', brown: 'Cleveland\'s house', quagmire: 'Quagmire\'s house', herbert: 'Herbert\'s house' };
const SPIN = { windmill: 1 }, ROCK = { rocker: 1 };

export const makeSights = (ctx, kit, paint, tools) => {
  const { THREE, scene, play } = ctx, world = ctx.world, net = world.net, hud = ctx.look.hud, model = sightModels(kit), calm = () => !!ctx.look?.reducedMotion;
  const kept = play.save.sights ||= {}; if (!Array.isArray(kept.found)) kept.found = []; kept.asked = Math.max(0, +kept.asked || 0);
  const where = slug => (HOMES[slug] || NAMES[slug] || '').replace(/^The /, 'the '), taken = [];
  // a patch of grass by the street in front of the place, with nothing on it, that can be read from the road
  const spotFor = l => { let best = null, low = 1e9; for (const wide of [0, 14, 30]) { for (let u = -l.w / 2 - wide; u <= l.w / 2 + wide; u += 2) for (let v = l.d / 2 - 9; v <= l.d / 2 + 2; v += 1.1) { const x = l.x + u * l.c + v * l.s2, z = l.z - u * l.s2 + v * l.c, e = net.dist(x, z); if (e < 3.7 || e > 10) continue; const cost = Math.abs(e - 4.6) + Math.abs(Math.abs(u) - l.w * .36) * .12; if (cost >= low || net.surfaceAt(x, z) !== 'grass' || !tools.inside(x, z, 4) || taken.some(q => Math.hypot(q.x - x, q.z - z) < 9) || tools.blocked(x, z, 1.5, true)) continue; low = cost; best = { x, z }; } if (best) break; } return best; };
  const list = []; for (const [id, slug, name, say] of SIGHTS) { const l = net.named[slug]; if (!l) continue; const p = spotFor(l); if (!p) { console.warn('no room for the sight at ' + slug); continue; } taken.push(p); const q = net.nearest(p.x, p.z), at = q?.road ? net.at(q.road, q.s) : null; list.push({ id, slug, name, say, x: p.x, z: p.z, rot: at ? Math.atan2(at.x - p.x, at.z - p.z) : l.rot, mesh: null, found: kept.found.includes(id) }); }
  const build = s => { const g = new THREE.Group(), m = new THREE.Mesh(model(s.id), paint); m.castShadow = true; g.add(m); g.position.set(s.x, world.heightAt(s.x, s.z), s.z); g.rotation.y = s.rot; s.body = m; if (SPIN[s.id]) { const k = kit(); for (let i = 0; i < 4; i++) k.box(.2, .95, .04, i % 2 ? '#d2161e' : '#ffd60a', Math.sin(i * Math.PI / 2) * .5, Math.cos(i * Math.PI / 2) * .5, 0, 0, 0, -i * Math.PI / 2); s.turn = new THREE.Mesh(k.done(), paint); s.turn.position.set(0, 1.55, .46); g.add(s.turn); } scene.add(g); return g; };

  // ---- the caption ----
  const css = document.createElement('style'); css.textContent = `.hud .sight{position:absolute;left:50%;bottom:calc(max(env(safe-area-inset-bottom),0px) + var(--u)*2);transform:translateX(-50%);width:min(56%,34rem);padding:calc(var(--u)*.7) calc(var(--u)*1.2);background:#fff;color:#111;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.9);box-shadow:0 calc(var(--u)*.3) 0 #111;text-align:center;font:500 max(15px,calc(var(--u)*1.35))/1.35 "Libre Franklin",system-ui,sans-serif;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s}.hud .sight.on{opacity:1;visibility:visible}.hud .sight b{display:block;font:400 max(19px,calc(var(--u)*2))/1.15 "Lilita One","Arial Black",sans-serif}.hud .sight i{display:inline-block;margin-top:.4em;padding:0 .5em;font-style:normal;font-weight:800;background:#ffd60a;border:2px solid #111;border-radius:.35em}.hud:has(.sight.on) .hint{opacity:0}@media (max-width:560px){.hud .sight{width:88%;bottom:calc(var(--u)*12)}}.hud.touch .sight{bottom:auto;top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.5);width:min(84%,34rem)}@media (orientation:landscape){.hud.touch .sight{top:max(env(safe-area-inset-top),calc(var(--u)*.8));width:44%}}@media (prefers-reduced-motion:reduce){.hud .sight{transition:none}}`; document.head.append(css);
  const el = document.createElement('div'); el.className = 'sight'; el.setAttribute('role', 'status'); hud.el.append(el);
  let up = null, still = 0, scan = 0, readT = 0, asking = false, time = 0; const near = [];
  const chime = () => { if (!ctx.car?.fx?.soundOn) return; const A = ctx.traffic?.audio?.(); if (!A) return; [660, 880, 1175].forEach((f, i) => { const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + i * .09; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + .01); g.gain.exponentialRampToValueAtTime(.0005, t + .3); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + .32); }); };
  const total = () => list.reduce((n, s) => n + s.found, 0), due = () => Math.floor(total() / EVERY) > kept.asked;
  const show = s => { up = s; const fresh = !s.found; if (fresh) { s.found = true; if (!kept.found.includes(s.id)) kept.found.push(s.id); play.keep(); play.earn(PAY, 'sight'); play.pins.delete('sight'); chime(); play.emit('sight', { id: s.id, n: total() }); readT = 5.5; }
    el.textContent = ''; const b = document.createElement('b'); b.textContent = s.name; el.append(b, s.say); if (fresh) { const i = document.createElement('i'); i.textContent = `+${PAY} coins. ${total()} of ${list.length} sights`; el.append(document.createElement('br'), i); } el.classList.add('on'); };
  const hide = () => { up = null; el.classList.remove('on'); };
  const free = () => !play.busy && !ctx.trivia?.busy && !ctx.menu?.screen && !(ctx.cops?.stars > 0);
  const ask = async s => { const T = ctx.trivia; if (asking || !T?.card) return; asking = true; hide(); try { const q = (s && T.question({ about: s.slug })) || T.question(); if (!q) return; const r = await T.card({ question: q, title: `Sight number ${(kept.asked + 1) * EVERY}`, coins: 0 }); if (r && !r.canceled && (r.right || r.picked >= 0)) { kept.asked++; play.keep(); if (r.right) { play.earn(BONUS, 'sight'); hud.message(`Sharp eyes! +${BONUS}`, 2400); } } } catch (e) { console.warn('the sight question did not open', e); } finally { asking = false; readT = 8; } };
  let last = null;
  const update = (dt, s) => { time += dt;
    if ((scan -= dt) <= 0) { scan = .3; near.length = 0; let pin = null, best = 45 * 45; for (const q of list) { const d2 = (q.x - s.x) ** 2 + (q.z - s.z) ** 2, on = d2 < 150 * 150; if (on) { q.mesh ||= build(q); near.push(q); } if (q.mesh) q.mesh.visible = on; if (!q.found && d2 < best) { best = d2; pin = q; } } // a sight close by shows on the round map
      if (pin && !play.busy) { const p = play.pins.get('sight'); if (!p || p.x !== pin.x || p.z !== pin.z) play.pins.set('sight', { x: pin.x, z: pin.z, color: '#58c93f', shape: 'ring', edge: false }); } else if (play.pins.has('sight')) play.pins.delete('sight'); }
    if (!calm()) for (const q of near) { if (q.turn) q.turn.rotation.z = time * 1.1; else if (ROCK[q.id]) q.body.rotation.x = Math.sin(time * 1.7) * .1; }
    let here = null; for (const q of near) if ((q.x - s.x) ** 2 + (q.z - s.z) ** 2 < 144) here = q;
    if (here && Math.abs(s.speed || 0) < 1.5 && !s.airborne && free()) { still += dt; if (still > .35 && up !== here) { show(here); last = here; } } else { still = 0; if (up && (!here || !free() || Math.abs(s.speed || 0) > 4)) hide(); }
    if (readT > 0) readT -= dt; else if (!asking && due() && Math.abs(s.speed || 0) < 1.5 && free()) ask(last); };
  // the "Sights" screen of the menu
  const screen = esc => ({ title: 'Sights', html: `<p><b>${total()} of ${list.length}</b> sights found. Small oddities stand near the places of Quahog. Stop beside one to see what it is. Each new one pays ${PAY} coins, and every fifth asks a question worth ${BONUS} more.</p><ul class="dx-rows">${list.map(s => `<li><div><h3>${s.found ? esc(s.name) : 'Not found yet'}</h3><p>${s.found ? esc(s.say) : `Look near ${esc(where(s.slug))}.`}</p></div></li>`).join('')}</ul>` });
  return { update, list, total, screen, show, hide, ask, due, line: () => `${total()} of ${list.length} found`, el };
};
