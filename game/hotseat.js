// The hot seat: one climb of ten questions on whatever road the player is on, each worth more than the last. See the next question, then
// either drive through an answer or honk and leave with the pot. A wrong answer drops the pot to the last safe rung.
// This file is only the way in: the sign that offers it now and then, the K key, and the line in the menu. The climb is in hotseat-run.js,
// loaded the first time somebody sits down, and the numbers are in hotseat-rules.js.
// The horn does both jobs (start while the sign is up, take the coins during a climb), because every keyboard, gamepad, and phone already has one.
// buildHotseat(ctx) returns { active, start(), quit(), line(), offer(), update }. Kept in play.save.hotseat (see tidy in hotseat-rules.js).
import { tidy, TOP } from './hotseat-rules.js';

const FIRST = 30, AGAIN = 170, SHOWN = 10;   // seconds of driving before the first offer and between offers, and how long one stays up
const CSS = `.hud .hs-offer{display:block;padding:calc(var(--u)*.5) calc(var(--u)*1.1);min-height:44px;line-height:1.2;font-size:max(14px,calc(var(--u)*1.2))}.hud .hs-offer[hidden]{display:none}
.hud .hs-offer b{display:block;font-weight:400;font-size:max(17px,calc(var(--u)*1.7));color:#a80f16}
@media (orientation:portrait) and (max-width:700px){.hud:has(.hs-offer:not([hidden])) .goals{visibility:hidden}}
.mis-panel .hs-take{display:block;width:100%;margin-top:calc(var(--u)*.45);min-height:44px;padding:calc(var(--u)*.3) calc(var(--u)*.6);font-size:max(15px,calc(var(--u)*1.3));line-height:1.1}.mis-panel .hs-take[hidden]{display:none}
.mis-panel.docked .hs-take{flex:none;width:auto;margin:0}.mis-panel.docked:has(.hs-take) .mis-pips{display:none}.mis-panel.docked:has(.hs-take) .mis-meter{height:max(24px,calc(var(--u)*1.7))}
body:has(.drive.touch:not(.off)) .hud:has(.hs-take:not([hidden]),.hs-offer:not([hidden])){z-index:7}
.mis-panel:has(.hs-take) .mis-clock{display:none}.mis-panel:has(.hs-take) .mis-pips{flex-wrap:nowrap;gap:calc(var(--u)*.12)}`;

export const buildHotseat = ctx => {
  const { play } = ctx, hud = ctx.look.hud, car = ctx.car.state, doc = document, T = () => ctx.trivia; if (!ctx.missions?.fx?.hud || !ctx.traffic?.graph) throw new Error('needs the streets and the missions');
  const mine = play.save.hotseat = tidy(play.save.hotseat), say = (t, ms = 2200) => hud.message(t, ms);
  const style = doc.createElement('style'); style.textContent = CSS; doc.head.append(style);
  const sign = doc.createElement('button'); sign.type = 'button'; sign.className = 'hs-offer'; sign.hidden = true; hud.slot('question').append(sign);
  let run = null, loading = false, drove = 0, wait = FIRST, left = 0;
  const doubled = () => mine.day !== play.day();
  const free = () => !run && !loading && !play.busy && !ctx.menu?.screen && !ctx.first?.fresh && !T()?.busy && !car.frozen && !(ctx.cops?.stars > 0);
  const hide = () => { if (left > 0) { left = 0; sign.hidden = true; } };
  const show = (head, words, go) => { left = SHOWN; drove = 0; wait = AGAIN; sign.innerHTML = `<b></b><span></span>`; sign.firstChild.textContent = head; sign.lastChild.textContent = `${words} ${hud.el.classList.contains('touch') ? 'Honk or tap' : 'Honk (H)'} to ${go}.`; sign.hidden = false; };
  const offer = () => show(mine.got ? 'The hot seat wants a rematch' : 'Take the hot seat?', doubled() ? 'First one today pays double.' : mine.best ? `Your best is rung ${mine.best} of ${TOP}.` : 'Every right answer raises the pot.', 'start');
  const start = () => { if (run || loading) return false; if (play.busy) { say('Finish what you are doing first'); return false; } if (ctx.cops?.stars > 0) { say('Lose the patrol cars first'); return false; }
    const at = {}; if (!T()?.gates || !ctx.traffic.graph.near(car.x, car.z, at) || at.d > 60) { say('Get back to a street first'); return false; }
    hide(); drove = 0; wait = AGAIN; loading = true;
    import('./hotseat-run.js').then(m => { loading = false; if (play.busy) return; run = m.startRun(ctx, mine, doubled(), (head, words) => { run = null; show(head, words, 'go again'); }); }).catch(e => { loading = false; console.warn('the hot seat did not start', e); say('The hot seat did not load. Try again in a moment'); }); return true; };
  play.on('horn', () => { if (run) run.take(); else if (left > 0 && left < SHOWN - 1) start(); }); // the honk that took the coins does not start the next climb
  sign.addEventListener('click', () => { sign.blur(); start(); });
  addEventListener('keydown', e => { if (e.code !== 'KeyK' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || hud.paused || ctx.menu?.screen || T()?.cardOpen || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return; if (!run) start(); });
  const update = dt => {
    if (run) return run.tick(dt);
    if (left > 0) { if (!free() || (left -= dt) <= 0) { left = 1; hide(); } return; }
    if (Math.abs(car.speed || 0) < 5 || play.save.options.gates === 'off' || !free()) return;
    drove += dt; if (drove >= wait * (ctx.next?.now?.far > 500 ? .6 : 1) && hud.el.querySelector('.hint.off')) offer(); }; // sooner with a long road ahead
  return { get active() { return !!run; }, start, quit: () => run ? run.quit() : false, offer, get offered() { return left > 0; }, get run() { return run; }, update,
    line: () => `${mine.tops ? `Reached the top ${mine.tops === 1 ? 'once' : mine.tops + ' times'}` : mine.best ? `Best: rung ${mine.best} of ${TOP}` : 'Raise the pot, or take it and run'}${doubled() ? '. First one today pays double' : ''}` };
};
