// The ground and streets of the whole town.
// world-net.js works out where everything is (streets, heights, water, lots, spawn) for all of it at the start.
// The meshes are made one block of land at a time, a little each frame, ahead of the car: world-ground.js cuts the ground,
// world-marks.js paints the streets, world-green.js plants the trees and closes the edge of the map. Blocks far behind are let go.
import { makeNet } from './world-net.js';
import { makeGround } from './world-ground.js';
import { makeMarks } from './world-marks.js';
import { makeGreen } from './world-green.js';

const CH = 192;      // a block of land is a square this wide
const SHOW = 680;    // every block this near the car is there (the camera sees 620 m)
const AHEAD = 3;     // blocks are made for where the car will be in this many seconds
const KEEP = 1000;   // blocks farther than this are thrown away
const FIRST = 230;   // made before the game starts; the rest of the first view follows in the next moments
const SLICE = 3;     // milliseconds a frame spent making blocks

export const buildWorld = ctx => {
  const { THREE } = ctx, group = new THREE.Group(), ms = {}; group.name = 'world';
  const timed = (name, f) => { const t = performance.now(), out = f(); ms[name] = Math.round(performance.now() - t); return out; };
  const net = timed('net', () => makeNet(ctx));
  const ground = timed('ground', () => makeGround(ctx, net, CH)); group.add(ground.group);
  const marks = timed('marks', () => makeMarks(ctx, net, CH));
  const green = timed('green', () => makeGreen(ctx, net, CH)); group.add(green.group);
  const stats = { ms, triangles: { ground: 0, marks: 0, green: green.tris }, trees: green.trees, bushes: green.bushes, lots: net.lots.length, blocks: 0, made: 0, dropped: 0 };

  // ---- blocks ----
  const blocks = new Map(), key = (i, j) => i * 4096 + j;
  const away = (i, j, x, z) => Math.hypot(Math.max(i * CH - x, x - (i + 1) * CH, 0), Math.max(j * CH - z, z - (j + 1) * CH, 0)); // from a point to the nearest part of a block
  const SMALL = { flowers: 230, trunks: 400, marks: 430, curb: 430 }; // the small things in a block are only drawn this near (in the haze beyond, they cannot be made out)
  const make = function* (i, j) {
    const b = { i, j, group: new THREE.Group(), tris: [0, 0, 0], small: [] }, g = yield* ground.build(i, j); yield;
    const m = marks.build(i, j); yield;
    const t = yield* green.build(i, j);
    for (const mesh of g.meshes) b.group.add(mesh); if (m) b.group.add(m.mesh); for (const mesh of t.meshes) b.group.add(mesh);
    b.tris[0] = g.tris; b.tris[1] = m ? m.tris : 0; b.tris[2] = t.tris; stats.triangles.ground += b.tris[0]; stats.triangles.marks += b.tris[1]; stats.triangles.green += b.tris[2];
    for (const mesh of b.group.children) { const far = SMALL[mesh.name]; if (far) { b.small.push(mesh); mesh.userData.far = far; mesh.visible = away(i, j, px, pz) < far; } }
    b.group.matrixAutoUpdate = false; group.add(b.group); blocks.set(key(i, j), b); stats.blocks = blocks.size; stats.made++;
  };
  const drop = b => { group.remove(b.group); for (const mesh of b.group.children) mesh.geometry.dispose(); blocks.delete(key(b.i, b.j));
    stats.triangles.ground -= b.tris[0]; stats.triangles.marks -= b.tris[1]; stats.triangles.green -= b.tris[2]; stats.blocks = blocks.size; stats.dropped++; };
  // the missing block nearest to where the car is heading, among those close enough to be seen from here or from there
  let job = null, pi = 0, pj = 0;
  const pick = (x, z, lx, lz, reach) => { let low = 1e9;
    for (let i = Math.floor((Math.min(x, lx) - reach) / CH); i <= Math.floor((Math.max(x, lx) + reach) / CH); i++) for (let j = Math.floor((Math.min(z, lz) - reach) / CH); j <= Math.floor((Math.max(z, lz) + reach) / CH); j++) {
      if (blocks.has(key(i, j)) || !ground.has(i, j)) continue; const a = away(i, j, x, z), b = away(i, j, lx, lz); if (a > reach && b > reach) continue;
      const score = Math.min(a, b + 40); if (score < low) { low = score; pi = i; pj = j; } }
    return low < 1e9; };
  // make blocks for up to `time` milliseconds; false when there is nothing left to make
  const work = (x, z, lx, lz, reach, time) => { const t0 = performance.now();
    do { if (!job) { if (!pick(x, z, lx, lz, reach)) return false; job = make(pi, pj); } if (job.next().done) job = null; } while (performance.now() - t0 < time);
    return true; };
  const finish = () => { if (job) { while (!job.next().done); job = null; } };

  // the land around a place the car is about to be put, made a little at a time. Resolves when it is all there
  const ready = (x, z) => new Promise(ok => { const piece = () => { if (work(x, z, x, z, 120, 6)) setTimeout(piece, 16); else ok(); }; piece(); });

  // ---- the first view ----
  const spawn = net.spawn; let px = spawn.x, pz = spawn.z, vx = 0, vz = 0, idleX = 1e9, idleZ = 1e9, tick = 0;
  timed('blocks', () => { while (work(px, pz, px, pz, FIRST, 1e9)); });
  const fill = () => { if (work(net.start.x, net.start.z, net.start.x, net.start.z, 120, 10) || work(px, pz, px + vx * AHEAD, pz + vz * AHEAD, SHOW, 10)) setTimeout(fill, 0); }; setTimeout(fill, 0); // the far part of the first view, made while the game is still getting ready. Where the car waits comes first, so nothing is missing when the drive starts

  ctx.scene.add(group);
  const update = (dt, s) => {
    green.update(dt);
    const x = s && s.x === s.x ? s.x : px, z = s && s.z === s.z ? s.z : pz;
    let jumped = false; if (dt > 0) { const jx = (x - px) / dt, jz = (z - pz) / dt; if (Math.hypot(jx, jz) < 90) { vx += (jx - vx) * .15; vz += (jz - vz) * .15; } else { vx = vz = 0; jumped = Math.hypot(x - px, z - pz) > 20; } /* a very short frame can look like a jump */  }
    px = x; pz = z;
    const i = Math.floor(x / CH), j = Math.floor(z / CH);
    if (jumped || !blocks.has(key(i, j)) && ground.has(i, j)) { finish(); while (work(x, z, x, z, 120, 1e9)); idleX = 1e9; tick = 1; } // the car has jumped somewhere new: the land under and around it comes first, curbs and paint too
    if (job || Math.abs(x - idleX) + Math.abs(z - idleZ) > 6) { if (!work(x, z, x + vx * AHEAD, z + vz * AHEAD, SHOW, SLICE)) { idleX = x; idleZ = z; } }
    if (++tick >= 20) { tick = 0; for (const b of blocks.values()) if (away(b.i, b.j, x, z) > KEEP) { drop(b); break; } } // one at a time is plenty
    if (tick % 5 === 2) for (const b of blocks.values()) { const d = away(b.i, b.j, x, z), list = b.small; for (let n = 0; n < list.length; n++) list[n].visible = d < list[n].userData.far; }
  };
  // lots also carry: y (ground height of the level pad), street, and drive { x, z, w, len, side } (the driveway)
  // blocks (the land made so far) and parts (the three makers) are here for tests
  return { group, heightAt: net.heightAt, surfaceAt: net.surfaceAt, spawn, start: net.start, lots: net.lots, update, ready, net, stats, blocks, parts: { ground, marks, green } };
};
