// Shared rules for the 3D game. 1 world unit = 1 meter = 1 unit on the town map. y is up.
// World x = map x - ORIGIN.x, world z = map y - ORIGIN.z.
export const ORIGIN = { x: 882, z: 1400 };
// The part of the map in play (traffic, coins, props, mission starts), in map units: all of Quahog.
const ALL = !(typeof location === 'object' && /[?&]area=home\b/.test(location.search || '')); // ?area=home tests the first neighborhood alone
export const AREA = ALL ? { x0: 0, z0: 0, x1: 3200, z1: 2100 } : { x0: 455, z0: 1130, x1: 1155, z1: 1690 };
export const toWorld = (mx, my) => [mx - ORIGIN.x, my - ORIGIN.z];
export const inArea = (mx, my, pad = 0) => mx > AREA.x0 - pad && mx < AREA.x1 + pad && my > AREA.z0 - pad && my < AREA.z1 + pad;
export const random = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// Solid things. add({ x, z, hx, hz, rot, h, onHit }) is a box with half sizes hx and hz, turned by rot about y.
// near(x, z, r) lists the boxes whose cells touch that circle. onHit(speed, vx, vz) returns true if the box gives way.
export const makeSolids = () => {
  const cells = new Map(), S = 24; let asked = 0; const key = (i, j) => i * 65536 + j; // a number, not text: this is asked thousands of times
  const span = b => { const r = Math.hypot(b.hx, b.hz); return [Math.floor((b.x - r) / S), Math.floor((b.x + r) / S), Math.floor((b.z - r) / S), Math.floor((b.z + r) / S)]; };
  const each = (b, f) => { const [a, c, d, e] = span(b); for (let i = a; i <= c; i++) for (let j = d; j <= e; j++) f(key(i, j)); };
  return {
    add: b => { b.rot ||= 0; each(b, k => cells.has(k) ? cells.get(k).add(b) : cells.set(k, new Set([b]))); return b; },
    remove: b => each(b, k => cells.get(k)?.delete(b)),
    move(b, x, z, rot = b.rot) { this.remove(b); b.x = x; b.z = z; b.rot = rot; return this.add(b); },
    near: (x, z, r) => { // asked by every car, many times a frame: a box found in two cells is told apart by the number of the question, so nothing is made but the list
      const out = [], n = ++asked, i1 = Math.floor((x + r) / S), j0 = Math.floor((z - r) / S), j1 = Math.floor((z + r) / S);
      for (let i = Math.floor((x - r) / S); i <= i1; i++) for (let j = j0; j <= j1; j++) { const c = cells.get(key(i, j)); if (c) for (const b of c) if (b.asked !== n) { b.asked = n; out.push(b); } }
      return out; },
  };
};
// Is a real graphics card doing the drawing? With hardware acceleration switched off, the browser paints every pixel on the
// processor, which can bring a whole computer to a crawl. No answer at all counts as no card.
export const software = (() => {
  try {
    const gl = document.createElement('canvas').getContext('webgl2'); if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info'), name = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|softpipe|basic render|software/i.test(name);
  } catch { return true; }
})();
