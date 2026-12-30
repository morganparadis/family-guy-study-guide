// The heads-up display: coins, speedometer, round minimap, messages, controls hint, pause.
// Plain DOM over the canvas, in the site's style: red, yellow, thick black outlines, chunky letters.
const CSS = `
.hud{position:absolute;inset:0;pointer-events:none;z-index:5;font-family:"Lilita One","Arial Black",Impact,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;
  --u:clamp(.62rem,1.9vmin,1rem);padding:max(env(safe-area-inset-top),calc(var(--u)*.8)) max(env(safe-area-inset-right),calc(var(--u)*.8)) max(env(safe-area-inset-bottom),calc(var(--u)*.8)) max(env(safe-area-inset-left),calc(var(--u)*.8));box-sizing:border-box}
.hud *{box-sizing:border-box}
.hud .ink{-webkit-text-stroke:calc(var(--u)*.42) #111;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.2) 0 #111;letter-spacing:.02em}
.hud .tl{position:absolute;left:inherit;top:inherit;display:flex;gap:calc(var(--u)*.6);align-items:center;left:max(env(safe-area-inset-left),calc(var(--u)*.8));top:max(env(safe-area-inset-top),calc(var(--u)*.8))}
.hud .coins{display:flex;align-items:center;gap:calc(var(--u)*.5);height:calc(var(--u)*3.4);padding:0 calc(var(--u)*1) 0 calc(var(--u)*.35);background:#d2161e;border:calc(var(--u)*.3) solid #111;border-radius:99px;box-shadow:0 calc(var(--u)*.3) 0 #111;font-size:calc(var(--u)*2)}
.hud .coin{width:calc(var(--u)*2.4);height:calc(var(--u)*2.4);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3a0 0 18%,#ffd60a 19% 58%,#e0a800 59%);border:calc(var(--u)*.26) solid #111;display:grid;place-items:center;color:#111;font-size:calc(var(--u)*1.4);line-height:1}
.hud .coins.pop .coin{animation:hud-pop .28s ease-out}
.hud button{pointer-events:auto;font:inherit;color:#111;cursor:pointer;background:#ffd60a;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.7);box-shadow:0 calc(var(--u)*.3) 0 #111;touch-action:manipulation}
.hud button:hover{background:#fff}.hud button:active{transform:translateY(calc(var(--u)*.2));box-shadow:0 calc(var(--u)*.1) 0 #111}
.hud button:focus-visible{outline:4px solid #fff;outline-offset:2px}
.hud .pause{width:calc(var(--u)*3.4);height:calc(var(--u)*3.4);min-width:44px;min-height:44px;display:grid;place-items:center;padding:0}
.hud .pause i{display:block;width:38%;height:42%;border:solid #111;border-width:0 calc(var(--u)*.45)}
.hud .map{position:absolute;right:max(env(safe-area-inset-right),calc(var(--u)*.8));top:max(env(safe-area-inset-top),calc(var(--u)*.8));width:calc(var(--u)*9.4);height:calc(var(--u)*9.4);border-radius:50%;border:calc(var(--u)*.36) solid #111;box-shadow:0 0 0 calc(var(--u)*.3) #ffd60a,0 0 0 calc(var(--u)*.56) #111,0 calc(var(--u)*.7) 0 calc(var(--u)*.3) rgba(17,17,17,.35);background:#8fd05e;overflow:hidden}
.hud .map canvas{width:100%;height:100%;display:block}
.hud .pause{position:relative}.hud .key{font:400 max(11px,calc(var(--u)*1.05))/1 "Lilita One","Arial Black",sans-serif;padding:.2em .4em;border:2px solid #111;border-radius:.4em;background:#fff;color:#111;-webkit-text-stroke:0;text-shadow:none}.hud .pause .key{position:absolute;left:50%;bottom:-.75em;transform:translateX(-50%)}.hud.touch .key{display:none}
.hud .mz{position:absolute;right:calc(max(env(safe-area-inset-right),var(--u)*.8) + var(--u)*9.4 + 14px);top:calc(max(env(safe-area-inset-top),var(--u)*.8) + 4px);display:grid;gap:6px}.hud .mz button{width:32px;height:32px;padding:0;display:grid;place-items:center;font-size:20px;line-height:1;background:#fff;border-width:3px;border-radius:9px;pointer-events:auto}.hud .mz button:disabled{opacity:.45}.hud.touch .mz{display:none}@media (max-width:1100px){.hud .mz{display:none}}
.hud .map{padding:0}.hud .map .ink{position:absolute;left:0;right:0;bottom:3%;text-align:center;font-size:calc(var(--u)*1.35);line-height:1;color:#fff}
.hud .speed{position:absolute;right:max(env(safe-area-inset-right),calc(var(--u)*.8));bottom:max(env(safe-area-inset-bottom),calc(var(--u)*.8));width:calc(var(--u)*10);height:calc(var(--u)*10)}
.hud .speed svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 calc(var(--u)*.3) 0 rgba(17,17,17,.4))}
.hud .speed text{font-family:inherit;paint-order:stroke fill;stroke:#111;stroke-linejoin:round}
.hud .msg{position:absolute;left:50%;top:16%;transform:translateX(-50%);max-width:86%;text-align:center;font-size:calc(var(--u)*3.1);line-height:1.05;color:#ffd60a;opacity:0;transition:opacity .25s}
.hud .msg.on{opacity:1}.hud .msg.on.bounce{animation:hud-in .35s cubic-bezier(.2,1.6,.4,1)}
.hud .hint{position:absolute;left:50%;bottom:max(env(safe-area-inset-bottom),calc(var(--u)*1.2));transform:translateX(-50%);max-width:min(70%,34rem);padding:calc(var(--u)*.55) calc(var(--u)*1.1);background:#fff;color:#111;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.9);box-shadow:0 calc(var(--u)*.3) 0 #111;font-size:calc(var(--u)*1.25);text-align:center;transition:opacity .6s;line-height:1.25}
.hud .hint b{display:inline-block;background:#ffd60a;border:2px solid #111;border-radius:.35em;padding:0 .35em;margin:0 .1em;font-weight:400}
.hud .hint.off{opacity:0}
.hud .lines{position:absolute;inset:0;opacity:0;background:repeating-conic-gradient(from 0deg at 50% 46%,rgba(255,255,255,0) 0 2.2deg,rgba(255,255,255,.75) 2.5deg 2.8deg,rgba(255,255,255,0) 3.1deg 7deg);-webkit-mask-image:radial-gradient(ellipse at 50% 46%,transparent 46%,#000 96%);mask-image:radial-gradient(ellipse at 50% 46%,transparent 46%,#000 96%)}
.hud .veil{position:absolute;inset:0;display:none;place-items:center;align-content:center;gap:calc(var(--u)*1.2);background:rgba(17,17,17,.55);pointer-events:auto;text-align:center}
.hud.paused .veil{display:grid}
.hud .veil h2{margin:0;font-weight:400;font-size:calc(var(--u)*5);color:#ffd60a}
.hud .veil button{font-size:calc(var(--u)*2);padding:calc(var(--u)*.5) calc(var(--u)*1.8);min-height:48px;justify-self:center}
.hud .slot{position:absolute;inset:0;pointer-events:none}
.hud .slot-question{inset:auto;top:max(env(safe-area-inset-top),calc(var(--u)*.8));left:calc(var(--u)*16.5);right:calc(var(--u)*16.5);display:flex;flex-direction:column;align-items:center;text-align:center;overflow-wrap:anywhere;max-height:30%}
.hud .slot-question>*{max-width:min(100%,46rem)}
@media (orientation:portrait) and (max-width:700px){.hud .slot-question{top:calc(max(env(safe-area-inset-top),var(--u)*.8) + max(var(--u)*10.6,var(--u)*4.3 + 52px));left:max(env(safe-area-inset-left),calc(var(--u)*.8));right:max(env(safe-area-inset-right),calc(var(--u)*.8));max-height:26%}}
@media (orientation:landscape) and (max-height:520px){.hud .slot-question{left:max(calc(var(--u)*16.5),calc(max(env(safe-area-inset-left),var(--u)*.8) + 162px));right:max(calc(var(--u)*12),calc(max(env(safe-area-inset-right),var(--u)*.8) + var(--u)*11))}}
@media (orientation:landscape) and (max-height:520px) and (min-width:640px){.hud .slot-question{left:max(calc(var(--u)*16.5),calc(max(env(safe-area-inset-left),var(--u)*.8) + 182px));right:max(calc(var(--u)*11.4),calc(max(env(safe-area-inset-right),var(--u)*.8) + var(--u)*10.4))}}
.hud.touch{--min:14px}.hud.touch .speed .mph+text{font-size:14px}
.hud:has(.slot-question>:not([hidden])) .hint{opacity:0}
.hud:has(.slot-question>:not([hidden])) .msg{top:36%}
@keyframes hud-pop{40%{transform:scale(1.35) rotate(-12deg)}}
@keyframes hud-in{from{transform:translateX(-50%) scale(.5)}}
@media (max-width:560px){.hud .hint{bottom:calc(var(--u)*12);max-width:86%}}
.hud.touch .hint{bottom:auto;top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.5);max-width:84%}
@media (orientation:landscape){.hud.touch .hint{top:max(env(safe-area-inset-top),calc(var(--u)*.8));max-width:44%}}
.hud.touch .hint{font-size:max(var(--min,13px),calc(var(--u)*1.25))}
.hud.touch:not(:has(.slot-question>:not([hidden]),.fixer:not([hidden]),.sight.on)) .hint:not(.off){opacity:1}
@media (orientation:portrait) and (max-width:700px){.hud.touch:not(:has(.slot-question>:not([hidden]))):has(.hint:not(.off)) .goals{visibility:hidden}}
.hud.touch .msg{top:30%}.hud.touch :is(.msg,.hint){width:max-content}@media (orientation:portrait){.hud.touch .msg{max-width:94%}.hud.touch:has(.slot-question>:not([hidden])) .msg{top:39%}}@media (orientation:landscape){.hud.touch .msg{max-width:min(60%,calc(100% - 360px))}}
@media (orientation:portrait) and (max-width:700px){.hud.touch:has(.msg.on) .goals:not(.slim){visibility:hidden}}
/* an upright phone: the question takes the place of the small buttons and the map, and a mission's clock moves up beside the pause button, so the road stays in view */
@media (orientation:portrait) and (max-width:700px){.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .slot-question{top:calc(max(env(safe-area-inset-top),var(--u)*.8) + 50px)}
.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .map{visibility:hidden}body:has(.hud.touch .slot-question>.tq-banner:not([hidden])) .drive.touch .tools{visibility:hidden}
.hud.touch .slot-question:has(>.tq-banner:not([hidden]))>.docked{position:absolute;top:-50px;right:0;left:auto;width:auto;max-width:calc(100% - 172px);height:44px;margin:0}.hud.touch .slot-question:has(>.tq-banner:not([hidden]))>.docked:not(:has(.hs-take)) .mis-step{display:none}
.hud.touch .slot-question:has(>.tq-banner:not([hidden]))>.docked:is(:has(.hs-take),:has(.mis-meter:not([hidden]))){left:172px}}
/* the same for a phone held sideways: the strip runs to the right edge, and a mission's clock moves up into the row of small buttons */
@media (orientation:landscape) and (max-height:520px){.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .map{visibility:hidden}body:has(.hud.touch .slot-question>.tq-banner:not([hidden])) .drive.touch .tools{visibility:hidden}
.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .slot-question{left:calc(max(env(safe-area-inset-left),var(--u)*.8) + 158px);right:max(env(safe-area-inset-right),calc(var(--u)*.8))}.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .slot-question>*{max-width:100%}
.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .mis-panel:not(.docked){top:calc(max(env(safe-area-inset-top),var(--u)*.8) + 50px)}.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .mis-panel:not(.docked):not(:has(.hs-take)) .mis-step{display:none}}
/* phones: big words stay off the answer arches while a question is up, and the cards at the left stay above the steering area when the car is slow */
.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .msg{top:54%;font-size:max(20px,calc(var(--u)*2.2))}
@media (orientation:landscape) and (max-height:520px){.hud.touch:has(.slot-question>.tq-banner:not([hidden])) .msg{top:58%;max-width:min(40%,calc(100% - 420px))}}
/* phones: with no question up, big words go in the sky, under whatever is at the top, and not across the road */
@media (orientation:portrait) and (max-width:700px),(orientation:landscape) and (max-height:520px){.hud.touch:not(:has(.slot-question>.tq-banner:not([hidden]))) .msg{font-size:22px}}
@media (orientation:portrait) and (max-width:700px){.hud.touch .speed{width:calc(var(--u)*7.4);height:calc(var(--u)*7.4)}.hud.touch .speed .mph{font-size:22px}.hud.touch .speed .mph+text{display:none}
.hud.touch:not(:has(.slot-question>.tq-banner:not([hidden]))) .msg{top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.5 + 26px)}.hud.touch:not(:has(.slot-question>.tq-banner:not([hidden]))):has(.docked .mis-meter:not([hidden])) .msg{top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.5 + 72px)}.hud.touch:is(:has(.first-card:not([hidden]),.fixer:not([hidden]),.sight.on,.hs-offer:not([hidden]),.hint:not(.off)),body:has(.boat-card:not([hidden])) *):not(:has(.slot-question>.tq-banner:not([hidden]))) .msg{top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.5 + 112px)}}
@media (orientation:landscape) and (max-height:520px){.hud.touch:not(:has(.slot-question>.tq-banner:not([hidden]))):not(:has(.rc-count:not([hidden]))) .msg{top:max(env(safe-area-inset-top),calc(var(--u)*.8))}.hud.touch:is(:has(.first-card:not([hidden]),.fixer:not([hidden]),.sight.on,.hs-offer:not([hidden]),.hint:not(.off)),body:has(.boat-card:not([hidden])) *):not(:has(.slot-question>.tq-banner:not([hidden]))) .msg{top:30%}
.hud.touch:has(.msg.on) .goals:not(.slim),.hud.touch:is(:has(.slot-question>:not([hidden])),:has(.hint:not(.off))) .wear{visibility:hidden}}
body:has(.drive.touch:not(.off)) .hud:has(.goals:not([hidden]):not(.slim)):not(:has(.tq-banner:not([hidden]))){z-index:7}
.hud.touch:has(.rc-count:not([hidden])) .hint{visibility:hidden}
/* small notes stay at the side, so the middle of the picture is road */
.hud .msg:not(.loud){left:max(env(safe-area-inset-left),calc(var(--u)*.8));top:auto!important;bottom:calc(max(env(safe-area-inset-bottom),var(--u)*.8) + var(--u)*9.6);transform:none;width:max-content;max-width:calc(var(--u)*21);text-align:left;padding:.4em .7em;background:#fff;border:calc(var(--u)*.22) solid #111;border-radius:.6em;box-shadow:0 calc(var(--u)*.22) 0 #111;font-size:max(14px,calc(var(--u)*1.3));line-height:1.2;color:#111;-webkit-text-stroke:0;text-shadow:none;z-index:3}
.hud .msg.on.bounce:not(.loud){animation:none}.hud .msg.loud{font-size:max(20px,calc(var(--u)*2.2))}
.hud.touch .msg:not(.loud){left:50%;transform:translateX(-50%);bottom:auto;top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.5 + 8px)!important;text-align:center;font-size:14px!important;padding:3px 9px;border-width:2px;max-width:min(84%,20rem)!important}
.hud.touch:has(.slot-question>:not([hidden]),.first-card:not([hidden]),.fixer:not([hidden]),.sight.on,.hint:not(.off)) .msg:not(.loud){top:36%!important}
@media (orientation:landscape) and (max-height:520px){.hud.touch .msg:not(.loud){top:max(env(safe-area-inset-top),calc(var(--u)*.8))!important;max-width:calc(100% - 380px)!important}}
@media (prefers-reduced-motion:reduce){.hud .msg,.hud .hint{transition:none}.hud .coins.pop .coin,.hud .msg.on.bounce{animation:none}}
`;

export const makeHud = (ctx, { reduced }) => {
  const host = ctx.el || document.body, doc = document, MPH = 2.23694, TOP = 120;
  if (!doc.getElementById('hud-font')) { // the site's display face, with system fallbacks if it cannot load
    const l = doc.createElement('link'); l.id = 'hud-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Lilita+One&display=swap'; doc.head.append(l);
    const s = doc.createElement('style'); s.id = 'hud-css'; s.textContent = CSS; doc.head.append(s);
  }
  const el = doc.createElement('div'); el.className = 'hud';
  const ticks = Array.from({ length: 13 }, (_, i) => { const a = (-210 + i * 20) * Math.PI / 180, big = i % 2 === 0, r0 = big ? 33 : 36, x = Math.cos(a), y = Math.sin(a); return `<line x1="${(x * r0).toFixed(1)}" y1="${(y * r0).toFixed(1)}" x2="${(x * 41).toFixed(1)}" y2="${(y * 41).toFixed(1)}" stroke="${i > 9 ? '#ffd60a' : '#fff'}" stroke-width="${big ? 3.4 : 2}" stroke-linecap="round"/>`; }).join('');
  el.innerHTML = `<div class="lines" aria-hidden="true"></div>
<div class="tl"><div class="coins" role="status" aria-label="Coins"><span class="coin" aria-hidden="true">$</span><span class="ink n">0</span></div><button class="pause" type="button" aria-label="Pause" title="Pause and menu (Esc or P)"><i></i><kbd class="key" aria-hidden="true">Esc</kbd></button></div>
<button class="map" type="button" aria-label="Open the map of the town" title="Map (M)"><canvas aria-hidden="true"></canvas><span class="ink" aria-hidden="true">Map <kbd class="key">M</kbd></span></button><div class="mz"><button type="button" aria-label="Zoom the round map in" title="Zoom in (+)">+</button><button type="button" aria-label="Zoom the round map out" title="Zoom out (-)">\u2212</button></div>
<div class="speed" aria-hidden="true"><svg viewBox="-52 -52 104 104"><circle r="48" fill="#111"/><circle r="44" fill="#d2161e"/><circle r="44" fill="none" stroke="#a80f16" stroke-width="7" stroke-dasharray="46 400" transform="rotate(52)"/>
<path d="M-38.1 22A44 44 0 0 0 38.1 22L30 40H-30Z" fill="#111"/>${ticks}
<g class="needle"><path d="M-3.2 0L0 -37L3.2 0Z" fill="#ffd60a" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/></g><circle r="6.5" fill="#111"/><circle r="2.6" fill="#ffd60a"/>
<text class="mph" y="36" text-anchor="middle" font-size="19" fill="#fff" stroke-width="4.5">0</text><text y="17" text-anchor="middle" font-size="7.5" fill="#ffd60a" stroke-width="2.4">MPH</text></svg></div>
<div class="msg ink" role="status" aria-live="polite"></div>
<div class="hint" role="note"></div>
<div class="veil"><h2 class="ink">Paused</h2><button type="button" class="resume">Keep driving</button></div>`;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.append(el);
  const $ = q => el.querySelector(q), coinsEl = $('.coins'), nEl = $('.n'), msgEl = $('.msg'), hintEl = $('.hint'), needle = $('.needle'), mphEl = $('.mph'), linesEl = $('.lines'), mapCv = $('.map canvas');

  const slots = new Map();
  let coinCount = 0, msgTimer = 0, hintTimer = 0, paused = false, shownMph = -1, spin = 0;
  const hud = {
    el, onPause: null,
    get paused() { return paused; },
    coins(n) { n = Math.max(0, Math.round(+n || 0)); if (n === coinCount) return; const up = n > coinCount; coinCount = n; nEl.textContent = n.toLocaleString('en-US'); coinsEl.setAttribute('aria-label', n + ' coins'); if (up && !reduced()) { coinsEl.classList.remove('pop'); void coinsEl.offsetWidth; coinsEl.classList.add('pop'); } },
    message(text, ms = 2400, loud = false) { clearTimeout(msgTimer); msgEl.classList.toggle('loud', loud); /* loud: only for "turn around" */ if (!text) { msgEl.classList.remove('on'); return; } msgEl.textContent = text; msgEl.classList.remove('on', 'bounce'); void msgEl.offsetWidth; msgEl.classList.add('on'); if (!reduced()) msgEl.classList.add('bounce'); msgTimer = setTimeout(() => msgEl.classList.remove('on'), ms); },
    hint(html, ms = 9000) { clearTimeout(hintTimer); hintEl.innerHTML = html || ''; hintEl.classList.toggle('off', !html); if (html && ms) hintTimer = setTimeout(() => hintEl.classList.add('off'), ms); },
    setPaused(on, quiet) { on = !!on; if (on === paused) return; paused = on; el.classList.toggle('paused', on); $('.pause').setAttribute('aria-label', on ? 'Resume' : 'Pause'); if (on) $('.resume').focus({ preventScroll: true }); else $('.resume').blur();
      if (!quiet) { try { hud.onPause?.(on); } catch (e) { console.warn('pause callback failed', e); } host.dispatchEvent(new CustomEvent('game-pause', { detail: { paused: on } })); } },
    togglePause() { hud.setPaused(!paused); },
    // An empty box other systems fill. 'question' is the banner at top center; any other name is a full-screen layer.
    slot(name) { name = String(name || 'misc').replace(/[^\w-]/g, ''); let box = slots.get(name); if (!box) { box = doc.createElement('div'); box.className = 'slot slot-' + name; box.dataset.slot = name; el.insertBefore(box, el.querySelector('.veil')); slots.set(name, box); } return box; },
  };
  $('.map').addEventListener('click', () => hud.onMap?.());
  $('.pause').addEventListener('click', () => hud.togglePause()); $('.resume').addEventListener('click', () => hud.setPaused(false));
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; if (e.code === 'KeyP' || e.code === 'Escape') { e.preventDefault(); hud.togglePause(); } else hintEl.classList.contains('off') || (clearTimeout(hintTimer), hintTimer = setTimeout(() => hintEl.classList.add('off'), 2500)); });
  const touch = matchMedia('(pointer: coarse)').matches;
  const fit = () => el.classList.toggle('touch', touch || !!host.querySelector('.drive.touch')); fit(); setTimeout(fit, 0); setTimeout(fit, 1500); addEventListener('resize', fit); // on-screen driving controls own the bottom of the screen
  hud.hint(touch ? 'Steer and drive with the on-screen controls. Hold DRIFT for tight turns. Collect coins to buy new cars!' : '<b>W A S D</b> or <b>arrow keys</b> to drive &nbsp; hold <b>Space</b> for tight turns &nbsp; hold <b>Shift</b> to drift &nbsp; hold <b>E</b> to boost &nbsp; <b>C</b> camera &nbsp; <b>R</b> reset &nbsp; <b>M</b> map &nbsp; <b>P</b> pause &nbsp; <b>G</b> garage', 10000);

  // ---- minimap: the streets round the car are drawn onto a square of map, a round window follows the car, and the square is redrawn when the car nears its edge ----
  const SCALE = .62, HALF = 420, roads = ctx.city?.roads || [], A = ctx.AREA || { x0: 0, z0: 0, x1: 1, z1: 1 }, O = ctx.ORIGIN || { x: 0, z: 0 }, MW = ctx.city?.W, MH = ctx.city?.H;
  const boxes = roads.map(road => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of road.n || []) { if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x; if (q.y < y0) y0 = q.y; if (q.y > y1) y1 = q.y; } return [x0 - road.w, y0 - road.w, x1 + road.w, y1 + road.w]; });
  const order = roads.map((_, i) => i).sort((a, b) => roads[a].w - roads[b].w);
  let base = null, k = 1, bx = 1e9, bz = 1e9; // the square's middle, in map units
  const drawBase = (mx, mz) => {
    k = SCALE * Math.min(2, devicePixelRatio || 1); const w = Math.ceil(HALF * 2 * k); bx = mx; bz = mz;
    if (!base) base = doc.createElement('canvas'); if (base.width !== w) base.width = base.height = w; const g = base.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#8fd05e'; g.fillRect(0, 0, w, w);
    g.setTransform(k, 0, 0, k, (HALF - mx) * k, (HALF - mz) * k); g.lineJoin = g.lineCap = 'round';
    g.fillStyle = '#a5dc72'; if (MW) g.fillRect(0, 0, MW, MH); else g.fillRect(A.x0, A.z0, A.x1 - A.x0, A.z1 - A.z0); // the town is a shade lighter than the land outside it
    { const w = ctx.water?.map; if (w) g.drawImage(w.canvas, w.x + O.x, w.z + O.z, w.w, w.h); }
    const near = order.filter(i => roads[i].n && boxes[i][0] < mx + HALF && boxes[i][2] > mx - HALF && boxes[i][1] < mz + HALF && boxes[i][3] > mz - HALF).map(i => roads[i]);
    const path = road => { g.beginPath(); road.n.forEach((q, i) => i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y)); };
    for (const road of near) { path(road); g.strokeStyle = '#111'; g.lineWidth = road.w + 7; g.stroke(); }
    for (const road of near) { path(road); g.strokeStyle = road.w > 30 ? '#f0b43c' : road.w > 17 ? '#fff3b8' : '#fff'; g.lineWidth = road.w; g.stroke(); }
  };
  let mapSize = 0, mapT = 0; const mg = mapCv.getContext('2d'), pv = { sx: 0, sz: 0, cos: 1, sin: 0, sc: 1, size: 1 };
  // One pin. Inside the window it is a dot, star, or ring; an 'edge' pin outside is held at the rim as an arrow pointing the way.
  // how much street the round map shows, in meters from side to side. The widest must stay inside HALF, or its edge would show
  const SPANS = [140, 210, 300, 420], spanAt = () => { const n = ctx.play?.save?.options?.mapZoom; return Number.isInteger(n) && n >= 0 && n < SPANS.length ? n : 2; };
  const zoomBtns = [...el.querySelectorAll('.mz button')], zoomMap = d => { const was = spanAt(), n = Math.max(0, Math.min(SPANS.length - 1, was + d)); if (n !== was && ctx.play) { ctx.play.save.options.mapZoom = n; ctx.play.keep(); } showZoom(); }, showZoom = () => { const n = spanAt(); zoomBtns[0].disabled = n === 0; zoomBtns[1].disabled = n === SPANS.length - 1; };
  zoomBtns.forEach((b, i) => b.addEventListener('click', () => { b.blur(); zoomMap(i ? 1 : -1); })); setTimeout(showZoom, 0);
  $('.map').addEventListener('wheel', e => { e.preventDefault(); if (Math.abs(e.deltaY) > 1 && performance.now() - wheelAt > 160) { wheelAt = performance.now(); zoomMap(e.deltaY > 0 ? 1 : -1); } }, { passive: false }); let wheelAt = 0;
  addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || paused || ctx.menu?.screen || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return; const d = e.code === 'Equal' || e.code === 'NumpadAdd' ? -1 : e.code === 'Minus' || e.code === 'NumpadSubtract' ? 1 : 0; if (d) { e.preventDefault(); zoomMap(d); } });
  const drawPin = p => {
    if (!p || !isFinite(p.x) || !isFinite(p.z)) return;
    const dx = (p.x - pv.sx) * pv.sc, dz = (p.z - pv.sz) * pv.sc, size = pv.size, r = size * .058, rim = size / 2 - r * 1.7, col = p.color || '#ffd60a';
    let x = dx * pv.cos - dz * pv.sin, y = dx * pv.sin + dz * pv.cos; const d = Math.hypot(x, y);
    if (p.colors) { // answer arches: every color in a row, in the order they stand across the street
      const q = size * .05, n = p.colors.length, far = d > rim - q; let ax = p.lx * pv.cos - p.lz * pv.sin, ay = p.lx * pv.sin + p.lz * pv.cos;
      if (far) { const ux = x / d, uy = y / d, side = ax * -uy + ay * ux >= 0 ? 1 : -1, w = q * 1.5, e = size / 2 - q * 2.9; x = ux * e; y = uy * e; ax = -uy * side; ay = ux * side; // held at the rim, with a black tip pointing the way
        mg.fillStyle = '#111'; mg.beginPath(); mg.moveTo(x + ux * q * 2.7, y + uy * q * 2.7); mg.lineTo(x - uy * w, y + ux * w); mg.lineTo(x + uy * w, y - ux * w); mg.closePath(); mg.fill(); }
      const at = i => [x + ax * ((n - 1) / 2 - i) * q * 1.75, y + ay * ((n - 1) / 2 - i) * q * 1.75];
      mg.lineCap = 'round'; mg.strokeStyle = '#111'; mg.lineWidth = q * 2.6; mg.beginPath(); mg.moveTo(...at(0)); mg.lineTo(...at(n - 1)); mg.stroke();
      p.colors.forEach((c, i) => { mg.fillStyle = c; mg.beginPath(); mg.arc(...at(i), q * .86, 0, 6.2832); mg.fill(); }); return; }
    mg.lineJoin = 'round'; mg.strokeStyle = '#111'; mg.fillStyle = col; mg.lineWidth = size * .028;
    if (d > rim) { if (!p.edge) return; x *= rim / d; y *= rim / d; const ux = x / rim, uy = y / rim, w = r * 1.05; // arrow: tip toward the pin
      mg.beginPath(); mg.moveTo(x + ux * r * 1.55, y + uy * r * 1.55); mg.lineTo(x - ux * r * .7 - uy * w, y - uy * r * .7 + ux * w); mg.lineTo(x - ux * r * .7 + uy * w, y - uy * r * .7 - ux * w); mg.closePath(); mg.stroke(); mg.fill(); return; }
    mg.beginPath();
    if (p.shape === 'star') { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .62 : r * 1.45; i ? mg.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q) : mg.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } mg.closePath(); mg.stroke(); mg.fill(); }
    else if (p.shape === 'ring') { mg.arc(x, y, r * 1.15, 0, 6.2832); mg.lineWidth = size * .062; mg.stroke(); mg.strokeStyle = col; mg.lineWidth = size * .03; mg.stroke(); }
    else if (p.shape === 'shop') { mg.arc(x, y, r * 1.35, 0, 6.2832); mg.stroke(); mg.fill(); mg.fillStyle = '#111'; mg.font = `${r * 2.1}px "Lilita One","Arial Black",sans-serif`; mg.textAlign = 'center'; mg.textBaseline = 'middle'; mg.fillText('$', x, y + r * .08); }
    else { mg.arc(x, y, r, 0, 6.2832); mg.stroke(); mg.fill(); }
  };
  const drawMap = s => {
    const size = Math.round(mapCv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (!size) return;
    if (size !== mapSize) { mapSize = mapCv.width = mapCv.height = size; }
    const mx = (s.x || 0) + O.x, mz = (s.z || 0) + O.z; if (!base || Math.abs(mx - bx) > HALF / 2 || Math.abs(mz - bz) > HALF / 2 || base.width !== Math.ceil(HALF * 2 * SCALE * Math.min(2, devicePixelRatio || 1))) drawBase(mx, mz);
    const c = size / 2, zoom = size / (SPANS[spanAt()] * k), h = s.heading || 0, up = !reduced(); // 150 m to the rim, unless the player zooms
    mg.setTransform(1, 0, 0, 1, 0, 0); mg.fillStyle = '#8fd05e'; mg.fillRect(0, 0, size, size);
    mg.translate(c, c); if (up) mg.rotate(h - Math.PI); mg.scale(zoom, zoom); mg.translate(-(mx - bx + HALF) * k, -(mz - bz + HALF) * k); mg.drawImage(base, 0, 0);
    // the route (yellow with a black edge), then the pins, then the car on top
    const sc = zoom * k, route = ctx.play?.gateRoute || ctx.play?.route, pins = ctx.play?.pins;
    if (route && route.length > 1) { mg.scale(k, k); mg.translate(O.x - bx + HALF, O.z - bz + HALF); // now in plain world meters
      mg.beginPath(); for (let i = 0; i < route.length; i++) { const q = route[i]; i ? mg.lineTo(q[0], q[1]) : mg.moveTo(q[0], q[1]); }
      mg.lineJoin = mg.lineCap = 'round'; mg.strokeStyle = '#111'; mg.lineWidth = size * .085 / sc; mg.stroke(); mg.strokeStyle = '#ffd60a'; mg.lineWidth = size * .045 / sc; mg.stroke(); }
    mg.setTransform(1, 0, 0, 1, c, c);
    if (pins && pins.size) { pv.sx = s.x || 0; pv.sz = s.z || 0; pv.cos = up ? Math.cos(h - Math.PI) : 1; pv.sin = up ? Math.sin(h - Math.PI) : 0; pv.sc = sc; pv.size = size; const g = pins.get('gates'); // while arches are up, no other arrow competes with them
      pins.forEach((p, id) => { if (p !== g && !(g && p.edge && (id.startsWith('mission:') || (id === 'mission-target' && Math.hypot(p.x - g.x, p.z - g.z) < 60)))) drawPin(p); }); if (g) drawPin(g); }
    mg.setTransform(1, 0, 0, 1, c, c); if (!up) mg.rotate(Math.PI - h); const a = size * .085;
    mg.beginPath(); mg.moveTo(0, -a * 1.5); mg.lineTo(a, a); mg.lineTo(0, a * .45); mg.lineTo(-a, a); mg.closePath(); mg.lineJoin = 'round'; mg.lineWidth = size * .04; mg.strokeStyle = '#111'; mg.stroke(); mg.fillStyle = '#d2161e'; mg.fill();
  };

  hud.update = (dt, s = {}) => {
    const mph = Math.abs(s.speed || 0) * MPH, shown = Math.round(mph);
    if (shown !== shownMph) { shownMph = shown; mphEl.textContent = shown; }
    needle.setAttribute('transform', `rotate(${(-120 + Math.min(1.04, mph / TOP) * 240).toFixed(1)})`);
    if (!reduced()) { const f = Math.max(0, Math.min(1, (mph - 58) / 45) * .8 + (ctx.feel?.push || 0) * .75); spin = (spin + dt * 220) % 7; linesEl.style.opacity = (f * .55).toFixed(2); if (f) linesEl.style.transform = `rotate(${spin.toFixed(2)}deg) scale(1.25)`; } else linesEl.style.opacity = 0;
    if ((mapT -= dt) <= 0) { mapT = 1 / 24; drawMap(s); }
  };
  return hud;
};
