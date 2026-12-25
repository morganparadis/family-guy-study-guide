// The time of day and the weather. A day takes twelve minutes and starts in the morning. This file only moves numbers: the sky is painted in
// sky-dome.js, the snow, wet, and glow on every surface in sky-shade.js, the night lights in sky-lights.js, rain and snow in the air in sky-fall.js.
// buildSky(ctx) returns { choice, choose(name), set(time, weather), now, update }. The player's choice is kept in play.save.sky.
import { makeLights } from './sky-lights.js';
import { makeFall } from './sky-fall.js';
import { december } from './sky-xmas.js';

const DAY = 720, MORNING = .075; // seconds in a day; where in it a new game starts
const CHOICES = ['auto', 'day', 'sunset', 'night', 'rain', 'snow'];
// The colors through the day: [time 0 to 1, top, middle, horizon, sunlight, its strength, sky fill, ground fill, their strength, night, clouds, horizon glow, its strength, what shiny things mirror]
const KEYS = [
  [0, '#4a66c0', '#c39fd2', '#ffc49a', '#ffb486', 1.25, '#d0c8f4', '#c8a890', 2.25, .42, '#ffd2c4', '#ff9a5a', .8, '#dcc0c6'],
  [.06, '#2c74dc', '#7ab8f0', '#ffe6c4', '#ffdfa6', 2.05, '#dbe6ff', '#d6c8a0', 2.4, 0, '#fff4e6', '#ffd49a', .5, '#fff0dc'],
  [.15, '#1f6fe0', '#55a8f2', '#cfeafb', '#fff0cf', 2.25, '#dbeaff', '#d6cfa4', 2.45, 0, '#ffffff', '#fff2cf', .12, '#ffffff'],
  [.42, '#1f6fe0', '#55a8f2', '#cfeafb', '#fff0cf', 2.25, '#dbeaff', '#d6cfa4', 2.45, 0, '#ffffff', '#fff2cf', .12, '#ffffff'],
  [.5, '#2f66c8', '#8fb0e6', '#ffdc98', '#ffc872', 2.3, '#e8dcec', '#dcbc80', 2.3, .06, '#ffe6bc', '#ffb450', .8, '#ffe2b4'],
  [.555, '#3c44a4', '#c8709e', '#ff9c58', '#ff9250', 1.6, '#d4b4e4', '#c09078', 2.2, .46, '#ffa492', '#ff6e2c', .95, '#e8a498'],
  [.605, '#1c2a74', '#5e4ea4', '#c47aa4', '#8a90e0', .2, '#a8a8f0', '#746a96', 2.15, .9, '#8c70b0', '#ff7a5a', .55, '#8880b8'],
  [.66, '#0c1a50', '#1f4296', '#4a78c4', '#b4ccff', 1.3, '#9ab4ff', '#5c6ca4', 1.7, 1, '#5474b8', '#6a8cd8', 0, '#5c74b8'],
  [.92, '#0c1a50', '#1f4296', '#4a78c4', '#b4ccff', 1.3, '#9ab4ff', '#5c6ca4', 1.7, 1, '#5474b8', '#6a8cd8', 0, '#5c74b8'],
  [.97, '#24388c', '#7a68b4', '#dc94a0', '#a8a0e0', .2, '#b4b0f0', '#8a7c98', 2.15, .8, '#b088b8', '#ff8a5a', .6, '#a098c0'],
];
// cover, rain, fog (how far one can see, 1 is all the way), snow, gloom
const WEATHER = { clear: [0, 0, 1, 0, 0], cloudy: [.7, 0, .95, 0, .05], rain: [.9, .7, .72, 0, .14], storm: [1, 1, .6, 0, .3], fog: [.62, 0, .34, 0, .06], snow: [.72, 0, .62, 1, 0] };
const BAD = { rain: 1, storm: 1, fog: 1 };

export const buildSky = ctx => {
  const { THREE, scene, play } = ctx, look = ctx.look, { U, dome, aim } = look.air, base = Math.atan2(.5, .38), fall = makeFall(ctx), lights = makeLights(ctx), calm = () => !!look.reducedMotion;
  const C = v => { const c = new THREE.Color(v); return [c.r, c.g, c.b]; }, keys = KEYS.map(k => k.map(v => typeof v === 'string' ? C(v) : v)); keys.push([1, ...keys[0].slice(1)]);
  const now = keys[0].map(v => Array.isArray(v) ? [...v] : v), L = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => v < a ? a : v > b ? b : v, ease = (v, a, b) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  const phys = ctx.car.physics?.s, state = ctx.car.state, say = (t, ms) => look.hud.message(t, ms), w = [...WEATHER.clear], sunAt = new THREE.Vector3(), moonAt = new THREE.Vector3(), lit = new THREE.Vector3(), light = [1, 1, 1];
  let choice = CHOICES.includes(play.save.sky) ? play.save.sky : 'auto', time = MORNING, kind = 'clear', left = 100, wet = 0, white = 0, clock = 0, turnT = 0, flash = 0, boltT = 9, bow = 0, bowT = 0, tell = null, tellT = 0, tipped = false, mistT = 0, eased = 0;
  const winter = [11, 0, 1].includes(new Date().getMonth()) || december;
  const roll = first => { const r = Math.random(); if (first) return december && r < .65 ? 'snow' : 'clear'; if (kind !== 'clear' && kind !== 'cloudy') return r < .7 ? 'clear' : 'cloudy';
    if (december) return r < .62 ? 'snow' : r < .74 ? 'cloudy' : r < .82 ? 'fog' : r < .9 ? 'rain' : 'clear'; if (winter && r < .3) return 'snow'; return r < .4 ? 'rain' : r < .55 ? 'storm' : r < .68 ? 'fog' : r < .9 ? 'cloudy' : 'clear'; };
  const begin = (k, secs) => { kind = k; left = secs ?? (k === 'clear' ? 100 + Math.random() * 90 : k === 'snow' ? 150 + Math.random() * 90 : 60 + Math.random() * 45); };
  const want = () => choice === 'rain' ? (eased > 0 ? 'cloudy' : 'rain') : choice === 'snow' ? 'snow' : choice === 'auto' ? kind : 'clear';

  // Haze is mixed in after the picture's colors are finished, so it is given the finished color of the sky at the horizon.
  const done = (r, g, b, out) => { const e = look.renderer.toneMappingExposure; r *= e; g *= e; b *= e; const x = Math.min(r, g, b), off = x < .08 ? x - 6.25 * x * x : .04; r -= off; g -= off; b -= off; const p = Math.max(r, g, b); if (p > .76) { const n = 1 - .0576 / (p + .24 - .76), m = 1 - 1 / (.15 * (p - n) + 1), k = n / p; r = L(r * k, n, m); g = L(g * k, n, m); b = L(b * k, n, m); }
    const s = v => v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055; out[0] = s(r); out[1] = s(g); out[2] = s(b); }, tmp = [0, 0, 0], gray = [0, 0, 0];
  const mixTo = (c, g, k) => { for (let i = 0; i < 3; i++) c[i] = L(c[i], g[i], k); };

  const paint = turn => { // everything that follows from the hour and the weather
    let i = 1; while (keys[i][0] < time) i++; const a = keys[i - 1], b = keys[i], k = (time - a[0]) / (b[0] - a[0] || 1); for (let n = 1; n < 14; n++) if (typeof a[n] === 'number') now[n] = L(a[n], b[n], k); else for (let c = 0; c < 3; c++) now[n][c] = L(a[n][c], b[n][c], k);
    const [, top, mid, low, sunC, sunI, sky, ground, fillI, night0, cloud, glow, glowA, env] = now, cover = w[0], dark = clamp(Math.max(night0, w[4] * 1.6, (1 - w[2]) * .35), 0, 1);
    const lum = (mid[0] + mid[1] + mid[2] + (low[0] + low[1] + low[2]) * 1.4) / 7.2, soft = cover * .8 * (1 - w[4] * .4), snowy = w[3] * .12; gray[0] = lum * (.92 + snowy); gray[1] = lum * (.98 + snowy); gray[2] = lum * (1.1 + snowy); mixTo(mid, gray, soft); mixTo(low, gray, soft * .75); for (let c = 0; c < 3; c++) gray[c] *= .68; mixTo(top, gray, soft); for (const c of [top, mid, low]) for (let q = 0; q < 3; q++) c[q] *= 1 - w[4] * .8;
    for (let c = 0; c < 3; c++) cloud[c] = L(cloud[c], mid[c] * 1.22, cover * .75); const D = dome; D.top.value.setRGB(...top); D.mid.value.setRGB(...mid); D.low.value.setRGB(...low); D.cloudC.value.setRGB(...cloud); D.glowC.value.setRGB(...glow); D.sunC.value.setRGB(1, .84 + .1 * (1 - glowA), .55 + .2 * (1 - glowA)); const ga = glowA * (1 - cover * .7); D.s.value.set(ga, night0, cover, flash); D.time.value = calm() ? 0 : clock; D.bow.value.w = bow * (1 - night0 * .55);
    // the sun crosses the sky by day and the moon by night; the light comes from whichever is up, never from lower than a good shadow needs
    const su = (time < .8 ? time + .025 : time - .975) / .61, mu = (time < .5 ? time + .42 : time - .58) / .42, arc = (v, u2, hi) => { const az = base + (u2 - .5) * 2.5, el = Math.sin(Math.PI * clamp(u2, -.15, 1.15)) * hi; return v.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); };
    arc(sunAt, su, .98); arc(moonAt, mu, .62); D.sunDir.value.copy(sunAt); D.moonDir.value.copy(moonAt);
    if (turn) { const m = time > .59 && time < .975 ? moonAt : sunAt; lit.copy(m); const min = m === moonAt ? .62 : .44; if (lit.y < min) { const h = Math.hypot(lit.x, lit.z) || 1, f = Math.sqrt(1 - min * min) / h; lit.set(lit.x * f, min, lit.z * f); } aim(lit); }
    const bright = 1 + flash * .5; look.sun.color.setRGB(...sunC); look.sun.intensity = sunI * (1 - .72 * cover); look.fill.color.setRGB(...sky); look.fill.groundColor.setRGB(ground[0] + white * .12, ground[1] + white * .14, ground[2] + white * .2); look.fill.intensity = fillI * (1 + .16 * cover - w[4] * .45) * bright;
    done(low[0], low[1], low[2], tmp); const { viewDistance: view, haze, thin } = look.quality, fog = scene.fog, clear = w[2] + (1 - w[2]) * .6 * thin; fog.color.setRGB(tmp[0], tmp[1], tmp[2], THREE.SRGBColorSpace); fog.far = view * .97 * clear; fog.near = view * haze * clear * clear; scene.background.setRGB(...low);
    U.skA.value.set(dark, wet, white, clock); done(glow[0], glow[1], glow[2], tmp); U.skFogGlow.value.set(...tmp); U.skGlow.value.set(...glow); U.skLow.value.set(...low); U.skMid.value.set(...mid); const hl = Math.hypot(sunAt.x, sunAt.z) || 1; U.skAz.value.set(sunAt.x / hl, sunAt.z / hl, ga, 0);
    const m = 1 - cover * .45; U.skEnv.value.set(env[0] * m, env[1] * m, env[2] * m); const moon = night0 > .7; U.skSun.value.copy(moon ? moonAt : sunAt); const g = (1 - cover) * (moon ? .5 : 1.6); U.skSunC.value.set(sunC[0] * g, sunC[1] * g, sunC[2] * g);
    const lv = .55 + .4 * (1 - night0); light[0] = lv; light[1] = lv * 1.02; light[2] = Math.min(1, lv * 1.1); return dark; };

  const advance = (dt, snap) => { const to = WEATHER[want()], k = snap ? 1 : 1 - Math.exp(-dt / 3.2); for (let i = 0; i < 5; i++) w[i] += (to[i] - w[i]) * k;
    const wetTo = clamp(w[1] * 1.6, 0, 1) || (white > .1 ? .25 : 0), whiteTo = w[3] > .3 ? 1 : december && choice === 'auto' ? .42 : 0; // some of the December snow stays on the ground
    if (snap) { wet = wetTo; white = whiteTo; } else { wet += clamp(wetTo - wet, -dt / 40, dt / 9); white += clamp(whiteTo - white, -dt / 70, dt / 32); } if (phys) phys.weather = 1 - .1 * clamp((wet - .25) / .75, 0, 1) * (1 - white) - .24 * clamp((white - .42) / .58, 0, 1); };
  const fixed = () => { time = choice === 'day' ? .27 : choice === 'sunset' ? .545 : choice === 'night' ? .76 : time; };
  const refresh = () => { fixed(); advance(0, true); flash = 0; paint(true); lights.refresh(); lights.update(1, state, U.skA.value.x, calm()); };
  const choose = v => { if (!CHOICES.includes(v)) return; held = null; choice = play.save.sky = v; play.keep(); if (v === 'auto' && time > .25) time = MORNING; if (v === 'rain' || v === 'snow') time = Math.min(time, .3); bow = bowT = eased = 0; refresh(); };

  // ---- right answers and the weather ----
  const rainbow = () => { bowT = 45; const h = state.heading + .35; dome.bow.value.set(Math.sin(h) * .995, -.1, Math.cos(h) * .995, 0); play.earn(20, 'rainbow'); tell = 'A rainbow! Right answers pay extra'; tellT = 2.6; };
  play.on('answer', e => { if (!e?.right || look.hud.paused || held) return; if (bowT > 0) { play.earn(10, 'rainbow'); return; } const k = want();
    if (k === 'snow' && w[3] > .4) { play.earn(5, 'snow'); return; } if (!BAD[k]) return;
    if (choice === 'rain') { eased = 45; rainbow(); return; } left -= 45; if (left < 25) { begin('clear', 150); rainbow(); } else { tell = 'Right! The weather is starting to clear'; tellT = 2.6; } });

  const fx = ctx.car.fx, dust = fx.dust; if (dust) fx.dust = (x, y, z, vx, vz, k = 1) => white > .3 ? fx.smoke(x, y, z, vx, vz, k * .7) : dust(x, y, z, vx, vz, wet > .5 ? k * .5 : k); // powder, not dust, when there is snow

  begin(roll(true)); if (kind === 'clear' && december) white = .42; refresh();
  const update = (dt, car) => { if (!(dt > 0)) return; clock += dt; if (!held && (choice === 'auto' || choice === 'rain' || choice === 'snow')) time = (time + dt / DAY) % 1; if (!held && choice === 'auto' && (left -= dt) <= 0) begin(roll());
    if (eased > 0) eased -= dt; if (bowT > 0) bowT -= dt; bow += clamp((bowT > 2 ? 1 : 0) - bow, -dt / 3, dt / 2.5); if (tell && (tellT -= dt) <= 0) { say(tell, 3600); tell = null; }
    if (!tipped && BAD[want()] && !play.busy && w[0] > .5 && !tell && car.speed > 4) { tipped = true; say('Bad weather. Right answers clear it sooner', 3400); }
    else if (!tipped && want() === 'snow' && !play.busy && clock > 25 && car.speed > 4) { tipped = true; say('Snow day! Right answers pay 5 extra coins', 3400); }
    // lightning is a slow, soft swell of light, at least eight seconds apart, and never with reduced motion; the thunder comes after it
    if (flash > .001) flash *= Math.exp(-dt * 3.2); else flash = 0; if (rise > 0) { rise -= dt; flash = Math.min(.75, flash + dt * 6); }
    if (want() === 'storm' && w[4] > .2 && (boltT -= dt) <= 0) { boltT = 9 + Math.random() * 11; if (!calm()) rise = .14; fall.thunder(.9 + Math.random() * 1.6, .7 + Math.random() * .3); }
    advance(dt); const turn = (turnT -= dt) <= 0; if (turn) turnT = 1; const dark = paint(turn); fall.update(dt, w[1], w[3] * (w[3] > .1 ? 1 : 0), light, car); lights.update(dt, car, dark, calm());
    // spray and powder off the back wheels
    if (phys && car.speed > 7 && !car.airborne && (wet > .4 || white > .5) && (mistT -= dt) <= 0) { mistT = calm() ? .2 : .055; const s = Math.sin(car.heading), c = Math.cos(car.heading), side = Math.random() < .5 ? -.75 : .75; ctx.car.fx.smoke?.(car.x - s * 1.5 + c * side, car.y, car.z - c * 1.5 - s * side, phys.vx, phys.vz, (white > .5 ? .75 : .5) * Math.min(1, car.speed / 18)); } };
  let rise = 0;
  // a race may borrow the sky: its own hour and weather, standing still, until it hands it back
  let held = null; const hold = (t, k) => { held ||= { choice, time, kind, left, white, wet }; choice = 'auto'; time = t; kind = k; bow = bowT = eased = 0; refresh(); };
  const release = () => { if (!held) return; ({ choice, time, kind, left, white, wet } = held); held = null; const a = white, b = wet; refresh(); white = a; wet = b; paint(true); };
  return { update, choose, hold, release, get choice() { return held ? held.choice : choice; }, get now() { return { time, weather: want(), wet, white, dark: U.skA.value.x, grip: phys?.weather ?? 1, bow }; }, lights, fall,
    set(t, k) { if (t != null) time = t; if (k) begin(k, 200); choice = 'auto'; advance(0, true); if (k === 'clear' && !december) white = 0; paint(true); lights.refresh(); }, rainbow }; // for tests: does not touch the saved choice
};
