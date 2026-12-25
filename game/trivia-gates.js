// The answer arches: one lane per answer across a straight piece of street, each with a big lettered sign.
// A red, B yellow, C blue, D green, always with the letter and the answer written on both faces of the sign.
// Original design: striped posts, a colored beam, a sign board on top, a tinted curtain, and a colored strip on the road.
import { COLORS } from './trivia-card.js';

const CLEAR = 4.3, POST = .34, BEAM = .5, SIGN = 3, STRIP = 14, SEG = 7, BITS = 110, AROUND = 16; // meters, and how many confetti pieces. AROUND: how far to the side of the arches still counts as driving around them
const FONT = '"Lilita One","Arial Black",Impact,sans-serif';

export const makeGates = (ctx, { calm = () => false } = {}) => {
  const { THREE, scene } = ctx, world = ctx.world || {}, net = world.net || null, solids = ctx.solids;
  const heightAt = (x, z) => { const h = world.heightAt ? world.heightAt(x, z) : 0; return h === h ? h : 0; };
  const group = new THREE.Group(); group.name = 'trivia-gates'; group.visible = false; scene.add(group);
  const maxAniso = ctx.look?.renderer?.capabilities?.getMaxAnisotropy?.() || 4;

  // ---- one lane's frame, as a single mesh with painted corners ----
  const frameGeo = (lane, hex) => {
    const pos = [], nor = [], col = [], idx = [], c = new THREE.Color();
    const box = (w, h, d, x, y, z, color) => { // y is the bottom of the box
      c.set(color); const x0 = x - w / 2, x1 = x + w / 2, y0 = y, y1 = y + h, z0 = z - d / 2, z1 = z + d / 2;
      const face = (a, b, e, f, n) => { const k = pos.length / 3; for (const v of [a, b, e, f]) { pos.push(v[0], v[1], v[2]); nor.push(n[0], n[1], n[2]); col.push(c.r, c.g, c.b); } idx.push(k, k + 1, k + 2, k, k + 2, k + 3); };
      face([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]); face([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1]);
      face([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0]); face([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]);
      face([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0]); face([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]);
    };
    for (const side of [-1, 1]) { const x = side * (lane / 2 - POST / 2 - .03);
      box(POST + .22, .55, POST + .22, x, -.6, 0, '#111');                         // a black foot, sunk a little for slopes
      for (let k = 0; k < 6; k++) box(POST, (CLEAR - .0) / 6, POST, x, k * CLEAR / 6, 0, k % 2 ? '#111' : '#fff'); // striped post
    }
    box(lane - .06, BEAM, POST + .16, 0, CLEAR, 0, hex);                           // the colored beam
    box(lane + .02, .1, POST + .26, 0, CLEAR - .1, 0, '#111'); box(lane + .02, .1, POST + .26, 0, CLEAR + BEAM, 0, '#111');
    box(lane - .12, SIGN + .24, .2, 0, CLEAR + BEAM + .1, 0, '#111');              // the black board behind the sign
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
  };
  // both faces of the sign in one mesh, each reading the right way round
  const signGeo = lane => { const w = (lane - .36) / 2, y0 = CLEAR + BEAM + .22, y1 = y0 + SIGN, z = .105, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([w, y0, -z, -w, y0, -z, -w, y1, -z, w, y1, -z, -w, y0, z, w, y0, z, w, y1, z, -w, y1, z], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]); return g; };
  const frameMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const BEAMGEO = new THREE.CylinderGeometry(.75, .75, 54, 10, 1, true);
  const lanes = COLORS.map(([letter, hex, ink], i) => {
    const g = new THREE.Group(), canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 320;
    const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    const frame = new THREE.Mesh(new THREE.BufferGeometry(), frameMat); frame.castShadow = true;
    const sign = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
    const curtain = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
    const strip = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: .5, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
    strip.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array((SEG + 1) * 6), 3)); const ix = []; for (let k = 0; k < SEG; k++) ix.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2); strip.geometry.setIndex(ix); strip.frustumCulled = false; strip.renderOrder = 2;
    g.add(frame, sign, curtain); group.add(g, strip);
    // a tall column of the answer's color, so the arches can be found from streets away; it fades out close up
    const beam = new THREE.Mesh(BEAMGEO, new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: .5, side: THREE.DoubleSide, depthWrite: false, fog: false, toneMapped: false })); beam.position.y = CLEAR + SIGN + 27; beam.castShadow = beam.receiveShadow = false; g.add(beam);
    return { i, letter, hex, ink, beam, g, frame, sign, curtain, strip, canvas, tex, width: 0, text: '', rise: 0, wob: 0 };
  });
  // the sign: a big letter in a white disc, then the answer as large as it fits
  const paint = (L, text) => {
    const cv = L.canvas, W = cv.width, H = cv.height, g = cv.getContext('2d'), pad = 16;
    g.fillStyle = '#111'; g.fillRect(0, 0, W, H); g.fillStyle = L.hex; g.fillRect(pad, pad, W - pad * 2, H - pad * 2);
    const r = Math.round(H * .15), cx = W / 2, cy = pad + 12 + r; // the letter on top, the answer below at the full width of the sign
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 10; g.strokeStyle = '#111'; g.stroke();
    g.fillStyle = '#111'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${Math.round(r * 1.5)}px ${FONT}`; g.fillText(L.letter, cx, cy + r * .08);
    const x0 = pad + 14, boxW = W - x0 * 2, y0 = cy + r + 10, boxH = H - pad - 8 - y0, words = String(text).split(/\s+/);
    let lines = [text], size = 132;
    for (; size >= 26; size -= 4) { // the largest size at which the words wrap into the box
      g.font = `${size}px ${FONT}`; lines = []; let line = '';
      for (const w of words) { const t = line ? line + ' ' + w : w; if (line && g.measureText(t).width > boxW) { lines.push(line); line = w; } else line = t; } lines.push(line);
      if (lines.length * size * 1.04 <= boxH && lines.every(l => g.measureText(l).width <= boxW)) break;
    }
    g.textAlign = 'center'; g.lineJoin = 'round'; const mid = x0 + boxW / 2, top = y0 + boxH / 2 - (lines.length - 1) * size * 1.04 / 2;
    lines.forEach((l, k) => { const y = top + k * size * 1.04 + size * .05; if (L.ink === '#fff') { g.lineWidth = Math.max(8, size * .2); g.strokeStyle = '#111'; g.strokeText(l, mid, y, boxW); } g.fillStyle = L.ink; g.fillText(l, mid, y, boxW); });
    L.tex.needsUpdate = true;
  };
  // confetti for a right answer: one fixed cloud of points
  const bitPos = new Float32Array(BITS * 3), bitVel = new Float32Array(BITS * 3), bitCol = new Float32Array(BITS * 3), bitGeo = new THREE.BufferGeometry();
  bitGeo.setAttribute('position', new THREE.BufferAttribute(bitPos, 3)); bitGeo.setAttribute('color', new THREE.BufferAttribute(bitCol, 3));
  { const c = new THREE.Color(), pal = ['#d2161e', '#ffd60a', '#ffffff', '#1d4ed8', '#15803d']; for (let k = 0; k < BITS; k++) { c.set(pal[k % pal.length]); bitCol[k * 3] = c.r; bitCol[k * 3 + 1] = c.g; bitCol[k * 3 + 2] = c.b; } }
  const bitMat = new THREE.PointsMaterial({ size: .34, vertexColors: true, toneMapped: false }); bitMat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <fog_vertex>', 'gl_PointSize = min(gl_PointSize, scale * .05);\n#include <fog_vertex>'); }; // a piece right at the camera stays small, so it never hides the road
  const bits = new THREE.Points(bitGeo, bitMat); bits.frustumCulled = false; bits.visible = false; scene.add(bits);
  let bitT = 0;
  const burst = (x, y, z) => { if (calm()) return; for (let k = 0; k < BITS; k++) { const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 7; bitPos[k * 3] = x + (Math.random() - .5) * 2; bitPos[k * 3 + 1] = y + Math.random() * 2; bitPos[k * 3 + 2] = z + (Math.random() - .5) * 2; bitVel[k * 3] = Math.cos(a) * v; bitVel[k * 3 + 1] = 4 + Math.random() * 9; bitVel[k * 3 + 2] = Math.sin(a) * v; } bitT = 2.2; bits.visible = true; bitGeo.attributes.position.needsUpdate = true; };

  // ---- where the arches can stand ----
  // A spot on a road: far from the road's ends and from other streets, straight for the run up to it, and with nothing solid in the lanes.
  const okAt = (road, s, dir, n, run) => {
    if (s < 12 || s > road.len - 12) return null;
    const p = net.at(road, s), B = net.B; if (B && (p.x < B.x0 + 16 || p.x > B.x1 - 16 || p.z < B.z0 + 16 || p.z > B.z1 - 16)) return null;
    let lane = Math.min(5.2, (road.w - .6) / n); if (lane < 3.3) { lane = Math.min(3.3, (road.w + 4.2) / n); if (lane < 2.9) return null; }
    const half = lane * n / 2, fx = p.tx * dir, fz = p.tz * dir;
    for (let k = -run; k <= 10; k += 4) { const ss = s + dir * k; if (ss < 1 || ss > road.len - 1) { if (k > -26) return null; continue; }
      const q = net.at(road, ss); if (q.tx * p.tx + q.tz * p.tz < .972 || Math.abs((q.x - p.x) * p.tz - (q.z - p.z) * p.tx) > 2.2) return null; }
    const o = net.nearest(p.x, p.z, road); if (o && o.d < half - road.hw + 5) return null;
    let blocked = 0;
    if (solids) for (const b of solids.near(p.x, p.z, half + 22)) { if (b.h !== undefined && b.h < .5) continue; const dx = b.x - p.x, dz = b.z - p.z, r = Math.hypot(b.hx || 0, b.hz || 0), al = dx * fx + dz * fz, la = dx * fz - dz * fx; if (al > -18 - r && al < 8 + r && Math.abs(la) - r < half) blocked++; }
    return { road, s, dir, x: p.x, z: p.z, fx, fz, lane, half, n, blocked, cost: 0 };
  };
  // find({ x, z, heading, speed }, { at, n, strict }): the best spot, or null. `strict` only looks straight ahead on the street the car is on.
  const find = (car, { at = null, n = 4, strict = false } = {}) => {
    if (!net || !net.roads) return null;
    let best = null; const clears = !!ctx.traffic;       // traffic.js moves parked cars out of trivia.zones
    const consider = (road, s, dir, cost, run = 44) => { const c = okAt(road, s, dir, n, run); if (!c || (c.blocked && !clears)) return false; c.cost = cost + c.blocked * 40; if (!best || c.cost < best.cost) best = c; return !c.blocked; };
    const hx = Math.sin(car.heading || 0), hz = Math.cos(car.heading || 0), v = Math.abs(car.speed || 0);
    const want = Math.max(120, Math.min(480, 70 + v * 12)), least = Math.max(65, v * 9); // about 14 seconds to read and pick a lane without slowing down, whatever the speed, and never under 9
    const sweep = (cx, cz, lo, hi, score) => { for (const road of net.roads) for (let s = 14; s < road.len - 14; s += 10) { const p = net.at(road, s), dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz); if (d < lo || d > hi) continue; const ax = p.x - car.x, az = p.z - car.z; consider(road, s, p.tx * ax + p.tz * az >= 0 ? 1 : -1, score(d, dx, dz)); } };
    if (at) {
      const hit = net.nearest(at.x, at.z);
      if (hit) { // the driver comes along the route if the lane graph knows one, else straight from the car
        let ax = at.x - car.x, az = at.z - car.z; try { const route = ctx.traffic?.graph?.route?.(car.x, car.z, at.x, at.z); if (route && route.length > 1) { const a = route.at(-2), b = route.at(-1); if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 1) { ax = b[0] - a[0]; az = b[1] - a[1]; } } } catch (e) { /* straight line will do */ }
        for (const off of [0, 6, -6, 12, -12, 18, -18, 26, -26, 34, -34]) { const p = net.at(hit.road, hit.s + off); if (consider(hit.road, hit.s + off, p.tx * ax + p.tz * az >= 0 ? 1 : -1, Math.abs(off))) break; }
      }
      if (!best) sweep(at.x, at.z, 0, 90, d => 100 + d);
      return best;
    }
    const hit = net.nearest(car.x, car.z);
    if (hit && hit.d < 4) { const p = net.at(hit.road, hit.s), dot = p.tx * hx + p.tz * hz;
      if (Math.abs(dot) > .55 || !strict) { const dir = dot >= 0 ? 1 : -1;
        for (const d of [want, want + 8, want + 16, want - 8, want + 26, want - 16, want - 24, want + 38, want - 36, want + 54, want - 50, least + 8, least]) if (d >= least && consider(hit.road, hit.s + dir * d, dir, Math.abs(d - want), strict ? Math.max(44, Math.min(130, d - 6)) : 44)) break; } }
    if (best || strict) return best;
    sweep(car.x, car.z, Math.max(45, least), Math.max(170, want + 60), (d, dx, dz) => 200 + Math.abs(d - want) + (1 - (dx * hx + dz * hz) / d) * 90); // any straight stretch nearby, at about the right distance and as near dead ahead as can be
    return best;
  };

  // ---- the arches that are up now ----
  let spot = null, n = 0, state = 'off', clock = 0, flipped = false, prevAlong = 0, prevLat = 0, prevX = 0, prevZ = 0, right = -1, picked = -1, fontReady = false;
  const zones = [], zonePool = [{ x: 0, z: 0, r: 0 }, { x: 0, z: 0, r: 0 }, { x: 0, z: 0, r: 0 }, { x: 0, z: 0, r: 0 }];
  const out = { picked: -1 }, info = { dist: 0, bearing: 0, along: 0 };
  // lane k (0 = the driver's left) holds answer `flipped ? n - 1 - k : k`, so A is always on the left as the driver sees it
  const place = () => {
    const th = Math.atan2(spot.fx, spot.fz), lx = spot.fz, lz = -spot.fx; // the driver's left
    for (let k = 0; k < n; k++) { const L = lanes[flipped ? n - 1 - k : k], off = ((n - 1) / 2 - k) * spot.lane, x = spot.x + lx * off, z = spot.z + lz * off, side = flipped ? -1 : 1;
      L.g.position.set(x, heightAt(x, z), z); L.g.rotation.set(0, th, 0);
      const a = L.strip.geometry.attributes.position, w = spot.lane / 2 - .35; // the strip on the road leads up to the arch from the driver's side
      for (let j = 0; j <= SEG; j++) { const d = -side * (1 + j * (STRIP - 1) / SEG); for (const e of [0, 1]) { const u = e ? -w : w, px = x + lx * u + spot.fx * d, pz = z + lz * u + spot.fz * d; a.setXYZ(j * 2 + e, px, heightAt(px, pz) + .05, pz); } }
      a.needsUpdate = true; }
  };
  const raise = (q, where) => {
    spot = where; n = Math.min(4, q.options.length); state = 'up'; clock = 0; right = picked = -1;
    if (!fontReady) { fontReady = true; try { document.fonts?.load('40px "Lilita One"').then(() => { for (const L of lanes) if (L.text && state !== 'off') paint(L, L.text); }); } catch (e) { /* the fallback face is fine */ } }
    lanes.forEach((L, i) => {
      const on = i < n; L.g.visible = L.strip.visible = on; if (!on) return;
      if (L.width !== spot.lane) { L.width = spot.lane; L.frame.geometry.dispose(); L.frame.geometry = frameGeo(spot.lane, L.hex); L.sign.geometry.dispose(); L.sign.geometry = signGeo(spot.lane);
        const h = Math.max(200, Math.min(520, Math.round(512 * SIGN / (spot.lane - .36)))); if (L.canvas.height !== h) { L.canvas.height = h; L.tex.dispose(); }
        L.curtain.scale.set(spot.lane - POST * 2 - .1, CLEAR, 1); L.curtain.position.set(0, CLEAR / 2, 0); }
      L.text = q.options[i]; paint(L, L.text); L.rise = calm() ? 1 : -i * .09; L.wob = 0; L.g.scale.set(1, calm() ? 1 : .02, 1); L.g.rotation.z = 0; L.curtain.material.opacity = .2; L.strip.material.opacity = .5; L.sign.material.color.setScalar(1);
    });
    const car = ctx.car?.state || { x: 0, z: 0 }; prevX = car.x; prevZ = car.z; prevAlong = (car.x - spot.x) * spot.fx + (car.z - spot.z) * spot.fz; prevLat = (car.x - spot.x) * spot.fz - (car.z - spot.z) * spot.fx; flipped = prevAlong > 0;
    info.dist = Math.hypot(car.x - spot.x, car.z - spot.z); info.along = prevAlong; info.bearing = 0;
    place(); group.visible = true;
    zones.length = 0; for (let k = 0; k < 4; k++) { const zc = zonePool[k], d = (flipped ? 1 : -1) * k * 9; zc.x = spot.x + spot.fx * d; zc.z = spot.z + spot.fz * d; zc.r = spot.half + (k ? 1 : 3); zones.push(zc); }
  };
  const mark = (answer, pick) => { // show which arch was right, and react to the one that was picked
    if (state === 'off') return; state = 'shown'; clock = 0; right = answer; picked = pick;
    if (pick === answer && pick >= 0) { const L = lanes[pick], d = flipped ? -10 : 10; burst(L.g.position.x + spot.fx * d, L.g.position.y + 1, L.g.position.z + spot.fz * d); } // the confetti goes off just past the arch, where the driver is looking
    for (let i = 0; i < n; i++) { const L = lanes[i]; L.strip.visible = false; L.wob = i === pick && pick !== answer ? 1 : 0; if (i !== answer) { L.sign.material.color.setScalar(.45); L.curtain.material.opacity = .06; } else L.curtain.material.opacity = .45; }
  };
  // what the minimap draws: the colors in a row across the street, from the (lx, lz) side to the other
  const pin = () => spot && { x: spot.x, z: spot.z, lx: spot.fz, lz: -spot.fx, colors: Array.from({ length: n }, (_, k) => lanes[flipped ? n - 1 - k : k].hex), shape: 'gates', edge: true };
  const lower = () => { if (state !== 'off') { state = 'down'; clock = 0; zones.length = 0; } };
  const hideNow = () => { state = 'off'; group.visible = false; zones.length = 0; spot = null; };

  // update(dt, car) returns null, or { picked } on the frame the car goes through an arch (picked is -1 when it went around them).
  const update = (dt, car) => {
    if (bitT > 0) { bitT -= dt; for (let k = 0; k < BITS; k++) { bitVel[k * 3 + 1] -= 14 * dt; bitVel[k * 3] *= 1 - dt; bitVel[k * 3 + 2] *= 1 - dt; bitPos[k * 3] += bitVel[k * 3] * dt; bitPos[k * 3 + 1] += bitVel[k * 3 + 1] * dt; bitPos[k * 3 + 2] += bitVel[k * 3 + 2] * dt; } bitGeo.attributes.position.needsUpdate = true; if (bitT <= 0) bits.visible = false; }
    if (state === 'off' || !spot) return null;
    clock += dt; const still = calm();
    for (let i = 0; i < n; i++) { const L = lanes[i];
      if (state === 'down') { const k = Math.max(0, 1 - clock / (still ? .01 : .45)); L.g.scale.y = Math.max(.001, k * k); }
      else if (L.rise < 1) { L.rise = Math.min(1, L.rise + dt / .5); const t = Math.max(0, L.rise), e = 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2); L.g.scale.y = Math.max(.02, e); }
      else if (state === 'shown' && !still) { if (i === right) { const s = 1 + .05 * Math.sin(clock * 9) * Math.max(0, 1 - clock / 2.5); L.g.scale.set(s, s, 1); } else if (L.wob > 0) { L.wob = Math.max(0, L.wob - dt / 1.1); L.g.rotation.z = Math.sin(clock * 15) * .09 * L.wob; } else L.g.rotation.z = 0; }
    }
    if (state === 'down') { if (clock > (still ? .02 : .5)) hideNow(); return null; }
    const dx = car.x - spot.x, dz = car.z - spot.z, along = dx * spot.fx + dz * spot.fz, lat = dx * spot.fz - dz * spot.fx; // lat grows to the left of the first driver
    info.dist = Math.hypot(dx, dz); info.along = along;
    { const o = state === 'up' ? Math.max(0, Math.min(1, (info.dist - 22) / 40)) * .55 : 0; for (let i = 0; i < n; i++) { const b = lanes[i].beam; b.visible = o > .01; b.material.opacity = o; } }
    { const h = car.heading || 0, bx = -dx, bz = -dz, f = bx * Math.sin(h) + bz * Math.cos(h), r = bz * Math.sin(h) - bx * Math.cos(h); info.bearing = Math.atan2(-r, f); }
    let hit = null;
    if (state === 'up') {
      const jump = Math.hypot(car.x - prevX, car.z - prevZ);
      if (jump < 9 && prevAlong !== 0 && (prevAlong < 0) !== (along < 0) && Math.abs(prevAlong) < 12 && Math.abs(along) < 12) { // the car crossed the line of arches this frame
        const t = prevAlong / (prevAlong - along), at = prevLat + (lat - prevLat) * t;
        if (Math.abs(at) <= spot.half + .2) { const k = Math.max(0, Math.min(n - 1, Math.floor((spot.half - at) / spot.lane))); out.picked = flipped ? n - 1 - k : k; } else out.picked = -1; // k counts lanes from the first driver's left
        if (Math.abs(at) <= spot.half + AROUND) hit = out; // the same line crossed on another street, on the way here, is not a miss
      } else if (Math.abs(along) > 14 && (along > 0) !== flipped && jump < 9) { flipped = along > 0; place(); } // the driver came round to the other side: keep A on the left
    }
    prevAlong = along; prevLat = lat; prevX = car.x; prevZ = car.z;
    return hit;
  };
  return { group, find, okAt, raise, pin, mark, lower, hideNow, update, zones, info, get active() { return state === 'up'; }, get standing() { return state !== 'off'; }, get spot() { return spot; }, lanes };
};
