// The town's small life, without any people: birds, squirrels, and raccoons (life-fauna.js), a mail truck, a trash truck, and an ice cream truck
// (life-rounds.js), a banner plane and a blimp (life-sky.js), spinners in the yards (here), and the hidden sights (life-sights.js).
// Everything near the car is drawn from small fixed pools; everything else costs a distance check a few times a second.
import { circleBox } from './car-physics.js';
import { makeKit } from './life-kit.js';
import { makeSky } from './life-sky.js';
import { makeFauna } from './life-fauna.js';
import { makeRounds } from './life-rounds.js';
import { makeSights } from './life-sights.js';

export const buildLife = ctx => {
  const { THREE, scene, solids } = ctx, world = ctx.world, net = world.net, kit = makeKit(THREE), paint = new THREE.MeshLambertMaterial({ vertexColors: true }), calm = () => !!ctx.look?.reducedMotion;
  // street furniture by 16 m square, for finding room between it
  const cells = new Map(), key = (x, z) => Math.floor(x / 16) * 4096 + Math.floor(z / 16); for (const p of ctx.props?.debug?.props || []) { const k = key(p.x, p.z); cells.has(k) ? cells.get(k).push(p) : cells.set(k, [p]); }
  const T = net.town, tools = { inside: (x, z, m) => x > T.x0 + m && x < T.x1 - m && z > T.z0 + m && z < T.z1 - m, // is something standing within r of (x, z)? props: also ask about the things that smash
    blocked(x, z, r, props = false) { for (const b of solids.near(x, z, r)) if (circleBox(x, z, r, b)) return true; if (props) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const p of cells.get(key(x + i * 16, z + j * 16)) || []) if (Math.hypot(p.x - x, p.z - z) < r + .7) return true; return net.driveAt(x, z); } };

  // ---- pinwheels and twirlers in front yards ----
  const NY = 12, k1 = kit(); k1.cyl(.025, .025, 1, '#f4f4f0', 0, .5, 0, 0, 0, 0, 5); const k2 = kit(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; k2.box(.13, .3, .02, ['#d2161e', '#ffd60a', '#2b62b8', '#3f9a4a'][i % 4], Math.sin(a) * .2, Math.cos(a) * .2, 0, .5, 0, -a); } k2.orb(.05, .05, .05, '#111', 0, 0, .03, 6);
  const k3 = kit(); for (let i = 0; i < 9; i++) k3.box(.46 - Math.abs(i - 4) * .07, .05, .06, i % 2 ? '#f48fb1' : '#7fd0c4', 0, (i - 4) * .085, 0, 0, i * .42);
  const pole = new THREE.InstancedMesh(k1.done(), paint, NY), pin = new THREE.InstancedMesh(k2.done(), paint, NY), twirl = new THREE.InstancedMesh(k3.done(), paint, NY), yards = [], D = new THREE.Object3D(), close = []; for (const m of [pole, pin, twirl]) { m.frustumCulled = false; m.count = 0; m.visible = false; scene.add(m); }
  const rnd = ctx.random(8181); let i = 0; for (const l of world.lots) if (l.kind === 'house' && i++ % 3 === 1) { const u = (rnd() < .5 ? -1 : 1) * l.w * (.3 + rnd() * .12), v = l.d / 2 - 1 - rnd() * 1.5; yards.push({ x: l.x + u * l.c + v * l.s2, z: l.z - u * l.s2 + v * l.c, rot: l.rot, kind: rnd() < .6 ? 0 : 1, ok: null, y: 0, speed: 3 + rnd() * 4 }); }
  let yardT = 0, wind = 0;
  const spinners = (dt, s) => { if ((yardT -= dt) <= 0) { yardT = .5; close.length = 0; for (const y of yards) { if (close.length >= NY) break; if ((y.x - s.x) ** 2 + (y.z - s.z) ** 2 > 65 * 65 || y.ok === false) continue; if (y.ok === null) { y.ok = world.surfaceAt(y.x, y.z) === 'grass' && !tools.blocked(y.x, y.z, .4, true); if (!y.ok) continue; y.y = world.heightAt(y.x, y.z); } close.push(y); } }
    if (!close.length) { pole.visible = pin.visible = twirl.visible = false; return; } if (!calm()) wind += dt * (1 + .5 * Math.sin(wind * .13)); let a = 0, b = 0;
    close.forEach((y, n) => { D.scale.setScalar(1.15); D.position.set(y.x, y.y, y.z); D.rotation.set(0, y.rot, 0); D.updateMatrix(); pole.setMatrixAt(n, D.matrix); D.position.y += 1.12; if (y.kind) { D.position.y += .3; D.rotation.set(0, wind * y.speed * .7, 0); D.updateMatrix(); twirl.setMatrixAt(b++, D.matrix); } else { D.position.x += Math.sin(y.rot) * .06; D.position.z += Math.cos(y.rot) * .06; D.rotation.set(0, y.rot, wind * y.speed, 'YXZ'); D.updateMatrix(); pin.setMatrixAt(a++, D.matrix); } });
    for (const [m, n] of [[pole, close.length], [pin, a], [twirl, b]]) { m.count = n; m.visible = n > 0; m.instanceMatrix.needsUpdate = true; } };

  const part = (name, make) => { try { return make(); } catch (e) { console.warn(name + ' is not running:', e.message); return { update() {} }; } };
  const sky = part('the sky', () => makeSky(ctx, kit, paint)), fauna = part('the animals', () => makeFauna(ctx, kit, paint, tools)), rounds = part('the trucks', () => makeRounds(ctx, kit, paint)), sights = part('the sights', () => makeSights(ctx, kit, paint, tools));
  const parts = [sky, fauna, rounds, sights, { update: spinners }];
  const update = (dt, s) => { for (const p of parts) p.update(dt, s); };
  return { update, sky, fauna, rounds, sights, yards, tools };
};
