// Shapes and pictures for the street items (items.js). All of them are our own designs: plain harbor-town things built from boxes,
// tubes, and discs, with the color painted on the corners, so every solid item shares one material.
// itemModels(ctx) returns instanced meshes with fixed room; nothing is made or thrown away while driving.

const RED = '#d2161e', YELLOW = '#ffd60a', INK = '#16171b', CREAM = '#f4e6c3', WOOD = '#a8713c', DARKWOOD = '#7a4d26', TEAL = '#19a59a', STEEL = '#c3cad1';

export const itemModels = (ctx, room) => {
  const { THREE, scene } = ctx, c = new THREE.Color();
  // many small shapes into one, each with its own color; the glowing ones also carry how solid the middle and the edge are
  const merge = (parts, glow) => {
    const pos = [], nor = [], col = [];
    for (const [g0, color, a = 1, edge = a] of parts) {
      const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, n = g.attributes.normal; c.set(color);
      for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); col.push(c.r, c.g, c.b); if (glow) col.push(Math.hypot(p.getX(i), p.getZ(i)) < .05 ? a : edge); }
      if (g !== g0) g.dispose(); g0.dispose();
    }
    const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute('color', new THREE.Float32BufferAttribute(col, glow ? 4 : 3));
    return out;
  };
  const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  // a flat blob lying on the road: a fan of triangles with a wavy rim
  const blob = (r, wave, y, x = 0, z = 0, n = 22) => {
    const p = [], q = i => { const a = i / n * Math.PI * 2, k = r * (1 + wave * Math.sin(a * 3 + r) + wave * .6 * Math.sin(a * 5 + 1)); return [x + Math.cos(a) * k, y, z + Math.sin(a) * k]; };
    for (let i = 0; i < n; i++) p.push(x, y, z, ...q(i + 1), ...q(i));
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g;
  };

  // the pick-up: a yellow tackle box with a red lid, teal latches, and a handle
  const tackle = [[box(1.5, .7, .86, 0, -.12, 0), YELLOW], [box(1.6, .1, .96, 0, .27, 0), INK], [box(1.5, .34, .86, 0, .46, 0), RED], [box(1.6, .1, .96, 0, -.5, 0), INK], [box(.34, .34, .1, 0, .25, .47), TEAL], [box(.34, .34, .1, 0, .25, -.47), TEAL],
    [box(.1, .3, .12, -.36, .76, 0), INK], [box(.1, .3, .12, .36, .76, 0), INK], [box(.84, .12, .16, 0, .92, 0), INK]];
  for (const x of [-.72, .72]) for (const z of [-.4, .4]) tackle.push([box(.12, 1.1, .12, x, .05, z), INK]);
  // the barrel lies on its side: its long way runs along x, so it rolls toward +z
  const barrel = [];
  for (let i = 0; i < 5; i++) { const x = (i - 2) * .32, r = .74 - Math.abs(i - 2) * .06; barrel.push([new THREE.CylinderGeometry(r, r, .33, 14).rotateZ(Math.PI / 2).translate(x, 0, 0), i % 2 ? DARKWOOD : WOOD]); }
  for (const x of [-.52, .52]) barrel.push([new THREE.CylinderGeometry(.77, .77, .12, 14).rotateZ(Math.PI / 2).translate(x, 0, 0), INK]);
  for (const s of [-1, 1]) barrel.push([box(.04, .9, .22, s * .82, 0, 0), YELLOW]);      // a stripe on each end, so you can see it turn
  // the decoy: a slatted lobster crate with a pile of shiny buttons on top
  const crate = [[box(1.3, .1, 1.3, 0, .06, 0), DARKWOOD]];
  for (const x of [-.6, .6]) for (const z of [-.6, .6]) crate.push([box(.16, 1, .16, x, .55, z), DARKWOOD]);
  for (const y of [.3, .62, .94]) { for (const z of [-.66, .66]) crate.push([box(1.34, .17, .07, 0, y, z), WOOD]); for (const x of [-.66, .66]) crate.push([box(.07, .17, 1.34, x, y, 0), WOOD]); }
  crate.push([box(1.1, .5, 1.1, 0, .5, 0), '#3b2a1c']);
  for (const [x, z, y] of [[-.3, -.25, 1], [.28, -.3, 1], [0, .28, 1], [-.38, .3, .98], [.4, .22, .98], [0, -.05, 1.12]]) crate.push([new THREE.CylinderGeometry(.24, .24, .08, 10).rotateX(.35).translate(x, y, z), YELLOW]);
  // chowder: a dark rim so it reads on asphalt, cream on top, and a few lumps
  const spill = [[blob(2.35, .09, .03), INK], [blob(2.15, .09, .05), CREAM], [blob(1.2, .12, .07, .3, -.2), '#fff6dd']];
  for (const [x, z, s] of [[-.9, .5, .26], [.7, .9, .22], [.2, -1, .28], [-.5, -.7, .2], [1.2, -.3, .22], [-1.3, -.3, .18]]) spill.push([box(s * 1.4, .12, s, x, .1, z), '#e2bd72']);
  spill.push([box(.1, .04, .22, .5, .1, .2), '#4f8f3a'], [box(.22, .04, .1, -.4, .1, .1), '#4f8f3a'], [box(.1, .04, .2, .1, .1, 1.2), '#4f8f3a']);
  // the life ring that hangs round the car: eight red and white pieces and a rope
  const ring = []; for (let i = 0; i < 8; i++) ring.push([new THREE.TorusGeometry(2.55, .2, 6, 5, Math.PI / 4 - .015).rotateZ(i * Math.PI / 4).rotateX(Math.PI / 2), i % 2 ? '#fff' : RED]);
  ring.push([new THREE.TorusGeometry(2.8, .035, 4, 28).rotateX(Math.PI / 2), INK]);
  // light: a soft disc under each tackle box, and the ring of sound from the foghorn
  const disc = [[new THREE.CircleGeometry(1.7, 24).rotateX(-Math.PI / 2), YELLOW, .75, 0]], wave = [[new THREE.RingGeometry(.86, 1, 48).rotateX(-Math.PI / 2), '#fff', .7]];

  const paint = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: '#1a1a1a' }), light = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const make = (parts, max, glow) => { const m = new THREE.InstancedMesh(merge(parts, glow), glow ? light : paint, max); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.count = 0; m.visible = false; if (glow) m.renderOrder = 3; scene.add(m); return m; };
  return { tackle: make(tackle, room.boxes), disc: make(disc, room.boxes, true), barrel: make(barrel, room.barrels), crate: make(crate, room.crates), spill: make(spill, room.spills), ring: make(ring, 1), wave: make(wave, room.waves, true) };
};

// The pictures on the button, in thick black lines like the rest of the screen.
const art = s => `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#111" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
export const ICONS = {
  spill: art(`<path d="M6 21h36c0 11-7 17-18 17S6 32 6 21z" fill="${RED}"/><ellipse cx="24" cy="21" rx="18" ry="6" fill="${CREAM}"/><path d="M17 20l4 2M27 19l4 2M23 23h3" stroke="#a8713c"/><path d="M36 36c4 1 7 3 6 6-5 1-9 0-10-3z" fill="${CREAM}"/>`),
  coffee: art(`<path d="M11 17h25l-3 25H14z" fill="#fff"/><path d="M12.5 26h22l-1 9h-20z" fill="${RED}"/><path d="M9 11h29v6H9z" fill="${YELLOW}"/><path d="M18 7c-2-2 2-3 0-5M28 7c-2-2 2-3 0-5"/>`),
  ring: art(`<circle cx="24" cy="24" r="18" fill="#fff"/><path d="M24 6a18 18 0 0 1 18 18H31a7 7 0 0 0-7-7zM24 42A18 18 0 0 1 6 24h11a7 7 0 0 0 7 7z" fill="${RED}"/><circle cx="24" cy="24" r="7" fill="#8fd0ef"/>`),
  horn: art(`<path d="M6 20h9L33 9v30L15 28H6z" fill="${YELLOW}"/><path d="M15 28l3 12h6l-3-9" fill="${STEEL}"/><path d="M39 17c3 4 3 10 0 14M44 13c4 7 4 15 0 22"/>`),
  barrel: art(`<path d="M12 7h24c5 11 5 23 0 34H12C7 30 7 18 12 7z" fill="${WOOD}"/><path d="M9 16h30M9 32h30" stroke-width="5"/><path d="M20 8c-2 11-2 21 0 32M29 8c2 11 2 21 0 32" stroke-width="2"/>`),
  suds: art(`<path d="M8 29h27v11H8z" fill="#8fd0ef"/><path d="M14 35h14"/><circle cx="16" cy="21" r="7" fill="#fff"/><circle cx="29" cy="18" r="9" fill="#fff"/><circle cx="40" cy="28" r="5" fill="#fff"/><circle cx="18" cy="8" r="4" fill="#fff"/>`),
  crate: art(`<path d="M7 18h34v23H7z" fill="${WOOD}"/><path d="M7 26h34M7 33h34M15 18v23M33 18v23" stroke-width="2.5"/><circle cx="17" cy="13" r="5" fill="${YELLOW}"/><circle cx="31" cy="13" r="5" fill="${YELLOW}"/><circle cx="24" cy="9" r="5" fill="${YELLOW}"/>`),
  magnet: art(`<path d="M24 3v9"/><path d="M8 20c0-5 7-8 16-8s16 3 16 8v5H8z" fill="${STEEL}"/><path d="M6 25h36v6H6z" fill="${TEAL}"/><circle cx="14" cy="40" r="4" fill="${YELLOW}"/><circle cx="25" cy="42" r="4" fill="${YELLOW}"/><circle cx="35" cy="39" r="4" fill="${YELLOW}"/>`),
};
