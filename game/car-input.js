// Player input: keyboard, gamepad, and on-screen touch controls in the site's red, yellow, black-outline style.
const CSS = `
.drive.touch{--min:14px}
.drive{position:absolute;inset:0;pointer-events:none;z-index:6;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font-family:"Lilita One","Arial Black",Impact,system-ui,sans-serif;
  --u:clamp(.62rem,1.9vmin,1rem);--l:max(env(safe-area-inset-left),calc(var(--u)*.8));--r:max(env(safe-area-inset-right),calc(var(--u)*.8));--b:max(env(safe-area-inset-bottom),calc(var(--u)*.8));--t:max(env(safe-area-inset-top),calc(var(--u)*.8))}
.drive *{box-sizing:border-box}
.drive button{pointer-events:auto;touch-action:none;font:inherit;color:#111;border:3px solid #111;border-radius:50%;box-shadow:0 3px 0 #111;padding:0;margin:0;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent;line-height:1}
.drive button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.drive .tools{position:absolute;left:var(--l);top:calc(var(--t) + var(--u)*4.3);display:flex;gap:8px}
.drive .tools button{width:44px;height:44px;background:#ffd60a;font-size:11px;letter-spacing:.02em}
.drive .tools button svg{width:24px;height:24px;display:block}
.drive .tools button[aria-pressed=true]{background:#d2161e;color:#fff}
.drive .steer,.drive .pedals{display:none}
.drive.off .steer,.drive.off .pedals,.drive.off .tools{display:none!important}
.drive.touch .steer{display:block;position:absolute;left:0;bottom:0;width:50%;height:62%;pointer-events:auto;touch-action:none}
.drive.touch .pad{position:absolute;left:calc(var(--l) + 6px);bottom:calc(var(--b) + 14px);width:164px;height:76px;border:4px solid #111;border-radius:38px;background:rgba(255,214,10,.82);box-shadow:0 4px 0 #111}
.drive.touch .pad::before,.drive.touch .pad::after{content:"";position:absolute;top:50%;width:0;height:0;border:11px solid transparent;transform:translateY(-50%)}
.drive.touch .pad::before{left:9px;border-right-color:#111;border-left-width:0}
.drive.touch .pad::after{right:9px;border-left-color:#111;border-right-width:0}
.drive.touch .knob{position:absolute;left:50%;top:50%;width:62px;height:62px;margin:-31px 0 0 -31px;border:4px solid #111;border-radius:50%;background:#d2161e;box-shadow:0 3px 0 #111;will-change:transform}
.drive.touch .pedals{display:block;position:absolute;right:0;bottom:0;width:50%;height:62%;pointer-events:auto;touch-action:none}
.drive.touch .pedals button{position:absolute;pointer-events:none;font-size:15px;letter-spacing:.03em}
.drive.touch .gas{right:var(--r);bottom:calc(var(--b) + var(--u)*10.6);width:88px;height:88px;background:#d2161e;color:#fff!important;font-size:19px!important}
.drive.touch .brake{right:calc(var(--r) + 96px);bottom:calc(var(--b) + var(--u)*10.6 - 22px);width:70px;height:70px;background:#ffd60a}
.drive.touch .brake.back{font-size:14px;letter-spacing:-.03em;background:#fff}
.drive.touch .slide{right:calc(var(--r) + 74px);bottom:calc(var(--b) + var(--u)*10.6 + 60px);width:62px;height:62px;background:#fff}
.drive.touch .boost{right:calc(var(--r) + 4px);bottom:calc(var(--b) + var(--u)*10.6 + 98px);width:64px;height:64px;font-size:14px!important;letter-spacing:0!important;background:linear-gradient(#ffd60a,#ffd60a) bottom/100% calc(var(--fill,0)*100%) no-repeat #fff}
.drive.touch .boost.low{color:#777}
.drive.touch .pedals button:not(.on),.drive.touch .pad{opacity:.84}
.drive.touch .pedals button.on{transform:translateY(3px);box-shadow:0 0 0 #111;filter:brightness(.86)}
@media (orientation:portrait) and (max-width:700px){ /* upright, the pedals sit lower, over a smaller speed dial, so they cover less of the road */
  .drive.touch .gas{bottom:calc(var(--b) + var(--u)*8)}.drive.touch .brake{bottom:calc(var(--b) + var(--u)*8 - 22px)}.drive.touch .slide{bottom:calc(var(--b) + var(--u)*8 + 60px)}.drive.touch .boost{bottom:calc(var(--b) + var(--u)*8 + 98px)}
}
@media (orientation:landscape) and (max-height:520px){
  .drive.touch .steer,.drive.touch .pedals{height:72%}
  .drive.touch .pedals{height:calc(var(--b) + 184px)}
  .drive .tools{gap:3px}.drive .tools button{width:36px;height:36px}
  .drive.touch .tools button{position:relative}.drive.touch .tools button::after{content:"";position:absolute;inset:-7px -4px}
  .drive.touch .gas{right:calc(var(--r) + var(--u)*10.8);bottom:calc(var(--b) + 6px)}
  .drive.touch .brake{right:calc(var(--r) + var(--u)*10.8 + 96px);bottom:calc(var(--b) + 6px)}
  .drive.touch .slide{right:calc(var(--r) + var(--u)*10.8 + 60px);bottom:calc(var(--b) + 96px)}
  .drive.touch .boost{right:calc(var(--r) + var(--u)*10.8 - 14px);bottom:calc(var(--b) + 102px)}
}
@media (orientation:landscape) and (max-height:520px) and (min-width:640px){
  .drive .tools{gap:0}.drive .tools button{width:44px;height:44px}.drive.touch .tools button::after{display:none}
}
`;
const ICON = {
  cam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h10a2 2 0 0 1 2 2v1l5-3v10l-5-3v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" fill="#111"/></svg>',
  horn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 10l10-6v16L9 14z" fill="#111"/><circle cx="6" cy="12" r="4.5" fill="#111"/><path d="M21.5 9.5v5" stroke="#111" stroke-width="2.4" stroke-linecap="round"/></svg>',
  reset: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5a7 7 0 1 1-6.6 4.7" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M2 4l4 7 5-6z" fill="#111"/></svg>',
  on: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
  off: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
};

export const makeInput = (ctx, on = {}) => {
  const host = ctx.el || document.body, cardOpen = () => !!(ctx.trivia && ctx.trivia.cardOpen);
  const doc = document, keys = new Set(), out = { throttle: 0, brake: 0, steer: 0, handbrake: false, drift: false, boost: false, lookBack: false };
  if (!doc.getElementById('drive-css')) { const s = doc.createElement('style'); s.id = 'drive-css'; s.textContent = CSS; doc.head.append(s); }
  const el = doc.createElement('div'); el.className = 'drive';
  el.innerHTML = `<div class="steer" aria-hidden="true"><div class="pad"><div class="knob"></div></div></div>
<div class="pedals"><button class="boost low" type="button" tabindex="-1" aria-label="Boost">BOOST</button><button class="slide" type="button" tabindex="-1" aria-label="Drift">DRIFT</button><button class="brake" type="button" tabindex="-1" aria-label="Brake and reverse">BRAKE</button><button class="gas" type="button" tabindex="-1" aria-label="Gas">GAS</button></div>
<div class="tools"><button class="cam" type="button" aria-label="Change camera" title="Camera (C)">${ICON.cam}</button><button class="reset" type="button" aria-label="Put the car back on the road" title="Reset (R)">${ICON.reset}</button><button class="horn" type="button" aria-label="Honk" title="Horn (H)">${ICON.horn}</button><button class="snd" type="button" aria-label="Sound" aria-pressed="false" title="Sound (V)">${ICON.off}</button></div>`;
  host.append(el);
  const $ = q => el.querySelector(q), knob = $('.knob'), sndBtn = $('.snd');
  const fire = (name, arg) => { try { on[name] && on[name](arg); } catch (e) { console.warn('car input', name, e); } };
  const blurAfter = e => e.currentTarget.blur();         // so Space does not press the button again
  $('.cam').addEventListener('click', e => { fire('camera'); blurAfter(e); });
  $('.horn').addEventListener('click', e => { fire('horn'); blurAfter(e); });
  $('.reset').addEventListener('click', e => { fire('reset'); blurAfter(e); });
  sndBtn.addEventListener('click', e => { fire('sound'); blurAfter(e); });
  const setSound = v => { sndBtn.setAttribute('aria-pressed', v ? 'true' : 'false'); sndBtn.innerHTML = v ? ICON.on : ICON.off; sndBtn.setAttribute('aria-label', v ? 'Sound on' : 'Sound off'); };

  // ---- keyboard ----
  const DRIVE = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyC', 'KeyR', 'KeyB', 'KeyQ', 'KeyV', 'KeyH', 'KeyE']);
  const typing = e => { const t = e.target; return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable); };
  addEventListener('keydown', e => {
    if (typing(e)) { keys.clear(); return; }                                          // typing in a form field is never driving
    if (e.ctrlKey || e.metaKey || e.altKey || !DRIVE.has(e.code) || cardOpen()) return;   // a question card gets every key, 1 to 4 included
    if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();            // no page scroll
    if (!e.repeat) { if (e.code === 'KeyC') fire('camera'); if (e.code === 'KeyR') fire('reset'); if (e.code === 'KeyV') fire('sound'); if (e.code === 'KeyH') fire('horn'); }
    keys.add(e.code);
  });
  addEventListener('keyup', e => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());
  doc.addEventListener('visibilitychange', () => keys.clear());

  // ---- touch ----
  const touch = { steer: 0, id: null, x0: 0, gas: false, brake: false, slide: false, boost: false, pts: new Map() };
  const showTouch = () => el.classList.add('touch');
  try { if (matchMedia('(pointer: coarse)').matches || /[?&]touch=1/.test(location.search)) showTouch(); } catch (e) { /* no matchMedia */ }
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') showTouch(); }, { passive: true });
  const steerEl = $('.steer'), pedals = $('.pedals'), RANGE = 52;
  const setKnob = () => { knob.style.transform = `translateX(${(touch.steer * 44).toFixed(1)}px)`; };
  steerEl.addEventListener('pointerdown', e => { if (touch.id !== null) return; e.preventDefault(); touch.id = e.pointerId; touch.x0 = e.clientX; touch.steer = 0; try { steerEl.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } setKnob(); });
  steerEl.addEventListener('pointermove', e => {
    if (e.pointerId !== touch.id) return;
    let d = (e.clientX - touch.x0) / RANGE;
    if (d > 1) { touch.x0 = e.clientX - RANGE; d = 1; } else if (d < -1) { touch.x0 = e.clientX + RANGE; d = -1; }   // the center follows a thumb that overshoots
    touch.steer = Math.abs(d) < 0.08 ? 0 : d; setKnob();
  });
  const endSteer = e => { if (e.pointerId !== touch.id) return; touch.id = null; touch.steer = 0; setKnob(); };
  steerEl.addEventListener('pointerup', endSteer); steerEl.addEventListener('pointercancel', endSteer);
  // pedals: whichever button is under each thumb is held, so a thumb can roll from gas to brake
  const btns = [['gas', $('.gas')], ['brake', $('.brake')], ['slide', $('.slide')], ['boost', $('.boost')]];
  const under = (x, y) => { let best = null, bd = 1e9; for (const [name, b] of btns) { const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, d = Math.hypot(x - cx, y - cy) - r.width / 2; if (d < 14 && d < bd) { bd = d; best = name; } } return best; };
  const refresh = () => { for (const [name, b] of btns) { let held = false; for (const v of touch.pts.values()) if (v === name) held = true; touch[name] = held; b.classList.toggle('on', held); } };
  const press = e => { e.preventDefault(); touch.pts.set(e.pointerId, under(e.clientX, e.clientY)); try { pedals.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } refresh(); };
  pedals.addEventListener('pointerdown', press);
  pedals.addEventListener('pointermove', e => { if (touch.pts.has(e.pointerId)) { touch.pts.set(e.pointerId, under(e.clientX, e.clientY)); refresh(); } });
  const lift = e => { touch.pts.delete(e.pointerId); refresh(); };
  pedals.addEventListener('pointerup', lift); pedals.addEventListener('pointercancel', lift);
  // never let a drag scroll or zoom the page, but let cards be tapped and long ones scrolled
  const FREE = '.hud button,.hud a,.drive .tools,.boat-card,.tq-card,.mis-card,.mis-sheet';
  for (const t of ['touchstart', 'touchmove', 'touchend']) host.addEventListener(t, e => { if (e.target.closest && e.target.closest(FREE)) return; if (e.cancelable) e.preventDefault(); }, { passive: false });
  host.addEventListener('contextmenu', e => e.preventDefault());
  host.addEventListener('gesturestart', e => e.preventDefault());

  // ---- gamepad ----
  let padPrev = {}, blocked = false;
  const pad = () => {
    const list = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of list) {
      if (!p || !p.connected || p.axes.length < 2) continue;
      const b = i => p.buttons[i] ? p.buttons[i].value || (p.buttons[i].pressed ? 1 : 0) : 0, edge = (i, name) => { const v = b(i) > 0.5; if (v && !padPrev[i]) fire(name); padPrev[i] = v; };
      let x = p.axes[0] || 0; x = Math.abs(x) < 0.12 ? 0 : Math.sign(x) * Math.pow((Math.abs(x) - 0.12) / 0.88, 1.4);
      if (b(14) > 0.5) x = -1; if (b(15) > 0.5) x = 1;
      if (cardOpen() || blocked) { for (const i of [3, 4, 8, 9]) padPrev[i] = b(i) > 0.5; return null; }     // face buttons belong to the question card
      edge(3, 'camera'); edge(8, 'reset'); edge(9, 'sound'); edge(4, 'horn');
      return { steer: x, throttle: Math.max(b(7), b(12) > 0.5 ? 1 : 0), brake: Math.max(b(6), b(13) > 0.5 ? 1 : 0), handbrake: b(0) > 0.5, drift: b(1) > 0.5, boost: b(2) > 0.5, lookBack: b(5) > 0.5 };
    }
    return null;
  };

  const read = () => {
    const k = c => keys.has(c), g = pad();
    let steer = (k('ArrowRight') || k('KeyD') ? 1 : 0) - (k('ArrowLeft') || k('KeyA') ? 1 : 0);
    let throttle = k('ArrowUp') || k('KeyW') ? 1 : 0, brake = k('ArrowDown') || k('KeyS') ? 1 : 0, handbrake = k('Space'), drift = k('ShiftLeft') || k('ShiftRight'), lookBack = k('KeyB') || k('KeyQ'), boost = k('KeyE') || touch.boost;
    if (touch.steer) steer = touch.steer; if (touch.gas) throttle = 1; if (touch.brake) { brake = 1; throttle = 0; }   /* a thumb still resting on the gas does not stop the car from backing up */ if (touch.slide) drift = true;
    if (g) { if (Math.abs(g.steer) > Math.abs(steer)) steer = g.steer; throttle = Math.max(throttle, g.throttle); brake = Math.max(brake, g.brake); handbrake = handbrake || g.handbrake; drift = drift || g.drift; boost = boost || g.boost; lookBack = lookBack || g.lookBack; }
    out.steer = steer; out.throttle = throttle; out.brake = brake; out.handbrake = handbrake; out.drift = drift; out.boost = boost; out.lookBack = lookBack;
    return out;
  };
  // Hide the driving controls and drop held input while a menu or question card is up.
  const block = (v) => { if (v === blocked) return; blocked = v; el.classList.toggle('off', v); if (v) { keys.clear(); touch.pts.clear(); touch.id = null; touch.steer = 0; refresh(); setKnob(); } };
  // The brake backs the car up once it has stopped, so the button says which of the two it does now.
  const brakeBtn = $('.brake'); let backs = null;
  const gear = v => { if (v === backs) return; backs = v; brakeBtn.textContent = v ? 'REVERSE' : 'BRAKE'; brakeBtn.classList.toggle('back', v); };
  return { read, el, setSound, keys, touch, block, gear };
};
