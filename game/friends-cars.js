// The other players' cars: the game's own models with their paint, baked down so each one is a single mesh. All the wheels together are one more,
// and each name is one sprite. They are only pictures: nothing here is solid, so nobody can push anybody.
import { buildCarModel } from './car-model.js';
import { SPEC } from './car-physics.js';
import { carById } from './car-fleet.js';
import { dress } from './mods.js';
import { FLAG } from './friends-net.js';

const MAX = 5, SEEN = 420, FONT = '"Lilita One","Arial Black",Impact,system-ui,sans-serif';
export const DOTS = ['#3fa9f5', '#ff8a1f', '#b86bff', '#58c93f', '#ff5fa8'];
const FLAT = { glass: '#6fa9cc', plate: '#ffd60a', sign: '#f7f4ea' };      // painted pictures become one plain color

export const makeCars = ctx => {
  const { THREE, scene } = ctx, world = ctx.world, high = (x, z, y) => { const h = world.heightAt(x, z); return h === h ? h : y; };
  const group = new THREE.Group(); group.name = 'friends'; const paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .05 });
  const D = new THREE.Object3D(); D.rotation.order = 'YXZ'; const shown = new Set(), c = new THREE.Color(), HOT = new THREE.Color('#ff2a1e');
  let wheels = null;
  const wheelMesh = () => { // one plain wheel, sized and tinted for each car
    const tire = new THREE.CylinderGeometry(1, 1, 1, 20).rotateZ(Math.PI / 2), hub = new THREE.CylinderGeometry(.6, .6, 1.04, 5).rotateZ(Math.PI / 2), pos = [], nor = [], col = [], index = [];
    for (const [g, hex] of [[tire, '#24252b'], [hub, '#cfd4d9']]) { const n = pos.length / 3; pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); c.set(hex); for (let i = 0; i < g.attributes.position.count; i++) col.push(c.r, c.g, c.b); for (const i of g.index.array) index.push(i + n); g.dispose(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(index);
    const m = new THREE.InstancedMesh(g, paint, MAX * 4); m.count = 0; m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); return m; };

  const bake = (id, color) => {
    const kind = carById(id), spec = { ...SPEC, ...kind.spec }, save = { mods: { own: ['paint:' + color], paint: { [kind.id]: color }, plate: {}, text: '', horn: 'stock' } };
    const model = buildCarModel(ctx, spec, dress(save, kind.id, kind.design)), pos = [], nor = [], col = [], index = []; let tail = [0, 0]; model.group.updateMatrixWorld(true);
    model.body.traverse(o => { if (!o.isMesh) return; const g = o.geometry, P = g.attributes.position, N = g.attributes.normal, mats = [].concat(o.material), parts = Array.isArray(o.material) && g.groups.length ? g.groups : [{ start: 0, count: g.index ? g.index.count : P.count, materialIndex: 0 }], v = new THREE.Vector3();
      const tints = o.material.vertexColors && g.attributes.color;
      for (const part of parts) { const m = mats[part.materialIndex] || mats[0], old = new Map(), from = pos.length / 3; if (o.name === 'glass' || m.transparent) c.set(FLAT.glass); else if (m.map && o.name === 'sign') c.set(FLAT.sign); else if (m.map && !o.name) c.set(FLAT.plate); else c.copy(m.color);
        for (let i = part.start; i < Math.min(part.start + part.count, g.index ? g.index.count : P.count); i++) { const k = g.index ? g.index.getX(i) : i; let n = old.get(k); if (n === undefined) { n = pos.length / 3; old.set(k, n); v.fromBufferAttribute(P, k).applyMatrix4(o.matrixWorld); pos.push(v.x, v.y, v.z); v.fromBufferAttribute(N, k).transformDirection(o.matrixWorld); nor.push(v.x, v.y, v.z); if (tints) c.fromBufferAttribute(tints, k); col.push(c.r, c.g, c.b); } index.push(n); }
        if (o.name === 'tail') tail = [from, pos.length / 3]; } });
    const wide = kind.design.tire || Math.min(.3, .25 * spec.wheelR / .33), rims = model.wheels.filter(w => w.pivot.visible).map(w => [w.pivot.position.x, w.pivot.position.y, w.pivot.position.z, w.r, w.turns]), out = { R: spec.wheelR, wide, rims, top: model.height, axle: Math.abs(rims[0][2]), tail };
    model.dispose(); const g = out.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(index); g.computeBoundingSphere();
    out.red = [...g.attributes.color.array.slice(tail[0] * 3, tail[0] * 3 + 3)]; return out;
  };
  const drawLabel = f => { const g = f.g, text = f.name + (f.away ? ' (away)' : ''), key = text + '|' + f.said; if (key === f.drawn) return; f.drawn = key; g.clearRect(0, 0, 512, 144); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#111';
    if (f.said) { g.font = `40px ${FONT}`; const w = Math.min(460, g.measureText(f.said).width + 44); g.fillStyle = '#fff'; g.lineWidth = 7; g.beginPath(); g.roundRect(256 - w / 2, 6, w, 58, 14); g.stroke(); g.fill(); g.fillStyle = '#111'; g.fillText(f.said, 256, 36, 440); }
    g.font = `52px ${FONT}`; g.lineWidth = 13; g.strokeText(text, 256, 106, 490); g.fillStyle = f.color; g.fillText(text, 256, 106, 490); f.tex.needsUpdate = true; };

  const add = (name, car, color, dot) => {
    if (!wheels) { wheels = wheelMesh(); group.add(wheels); } if (!group.parent) scene.add(group);
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 144; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const f = { name, color: dot, said: '', sayT: 0, away: false, drawn: '', g: cv.getContext('2d'), tex, sprite: new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false })), mesh: null, made: null, look: '', spin: 0, brake: false, on: false };
    f.sprite.renderOrder = 5; f.sprite.visible = false; group.add(f.sprite); f.dress = (id, p) => { const look = id + '|' + p; if (look === f.look) return; const made = bake(id, p); f.look = look; if (f.mesh) { f.mesh.removeFromParent(); f.made.geo.dispose(); } f.made = made; f.brake = false; f.mesh = new THREE.Mesh(made.geo, paint); f.mesh.castShadow = f.mesh.receiveShadow = true; f.mesh.rotation.order = 'YXZ'; f.mesh.visible = false; group.add(f.mesh); };
    f.say = t => { f.said = t; f.sayT = 3; drawLabel(f); }; f.dress(car, color); drawLabel(f); shown.add(f);
    return f;
  };
  const remove = f => { if (!shown.delete(f)) return; f.mesh.removeFromParent(); f.made.geo.dispose(); f.sprite.removeFromParent(); f.sprite.material.dispose(); f.tex.dispose(); if (!shown.size) { group.removeFromParent(); if (wheels) wheels.count = 0; } };
  const lamps = (f, on) => { f.brake = on; const a = f.made.geo.attributes.color, [i0, i1] = f.made.tail, r = on ? HOT.r : f.made.red[0], g = on ? HOT.g : f.made.red[1], b = on ? HOT.b : f.made.red[2]; for (let i = i0; i < i1; i++) a.setXYZ(i, r, g, b); a.needsUpdate = true; };
  // places: Map of f -> pose { x, y, z, heading, steer, speed, flags }, already smoothed
  let count = 0; const begin = () => { count = 0; }, end = () => { if (wheels) { wheels.count = count; wheels.instanceMatrix.needsUpdate = true; } };
  const draw = (f, p, dt) => {
    const cam = ctx.car.camera.position, far = Math.hypot(p.x - cam.x, p.z - cam.z), M = f.made, on = far < SEEN && far > 2; f.mesh.visible = on; f.sprite.visible = on && far < 260; if (f.sayT > 0 && (f.sayT -= dt) <= 0) f.said = '';
    const away = !!(p.flags & FLAG.away); if (away !== f.away || !f.said) { f.away = away; drawLabel(f); } if (!on) return;
    const s = Math.sin(p.heading), co = Math.cos(p.heading), air = p.flags & FLAG.air, a = M.axle; let pitch = 0; if (!air) pitch = -Math.atan2(high(p.x + s * a, p.z + co * a, p.y) - high(p.x - s * a, p.z - co * a, p.y), a * 2);
    f.mesh.castShadow = far < 70; f.mesh.position.set(p.x, p.y, p.z); f.mesh.rotation.set(pitch, p.heading, 0); const brake = !!(p.flags & FLAG.brake); if (brake !== f.brake) lamps(f, brake);
    f.spin = (f.spin + p.speed * (p.flags & FLAG.reverse ? -1 : 1) / M.R * dt) % 6.283185;
    if (count < MAX * 4 && far < 160) for (let i = 0; i < M.rims.length; i++) { const w = M.rims[i]; D.position.set(p.x + co * w[0] + s * w[2], p.y + w[1] - Math.sin(pitch) * w[2], p.z - s * w[0] + co * w[2]); D.rotation.set(f.spin, p.heading - (w[4] ? p.steer * .45 : 0), 0); D.scale.set(M.wide, w[3], w[3]); D.updateMatrix(); wheels.setMatrixAt(count++, D.matrix); }
    const k = Math.max(2.6, Math.min(15, far * .13)); f.sprite.scale.set(k, k * .28125, 1); f.sprite.position.set(p.x, p.y + M.top + .35 + k * .14, p.z);
  };
  // draw one hidden car now, so the first friend to arrive does not make the game stutter
  const warm = () => { const f = add('.', 'hatch', 'stock', '#fff'); f.mesh.visible = f.sprite.visible = true; wheels.count = 1; const free = () => { if (shown.has(f)) remove(f); }; try { const r = ctx.look.renderer, done = r.compileAsync?.(group, ctx.car.camera, scene); done?.then ? done.then(free, free) : free(); } catch { free(); } };
  return { add, remove, begin, draw, end, warm, group, get count() { return shown.size; } };
};
