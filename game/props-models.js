// Shapes for the street furniture. Every model is built in code from simple solids, merged into one
// geometry, and painted with vertex colors over one small shared atlas. All designs are original and generic.
// A model's origin is its base on the ground, y is up, and its front faces +z.

export const makeModels = (THREE, names = []) => {
  const S = 1024, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d'), tiles = {};
  let seed = 99; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const tile = (name, x, y, w, h, paint) => {
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); paint(w, h); g.restore();
    tiles[name] = [(x + 3) / S, 1 - (y + h - 3) / S, (w - 6) / S, (h - 6) / S];
  };
  const fill = (c, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); };
  const text = (s, x, y, px, c = '#fff', maxW) => { g.font = `bold ${px}px Arial, Helvetica, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y, maxW); };
  const speck = (w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = rnd() < .5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a * 2})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); } };

  // ---- shared surface tiles: light, so the vertex color tints them ----
  tile('plain', 0, 0, 128, 128, (w, h) => { fill('#f3f3f3', w, h); speck(w, h, 260, .035); });
  tile('wood', 128, 0, 128, 128, (w, h) => {
    fill('#efe4d2', w, h);
    for (let i = 0; i < 46; i++) { const x = rnd() * w; g.strokeStyle = `rgba(80,50,20,${.08 + rnd() * .16})`; g.lineWidth = .6 + rnd() * 1.6; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + rnd() * 8 - 4, h * .3, x + rnd() * 8 - 4, h * .7, x + rnd() * 6 - 3, h); g.stroke(); }
    for (let i = 0; i < 3; i++) { g.fillStyle = 'rgba(70,40,15,.3)'; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 3, 6, 0, 0, 7); g.fill(); }
  });
  tile('leaves', 256, 0, 128, 128, (w, h) => {
    fill('#cfe3bd', w, h);
    for (let i = 0; i < 420; i++) { g.fillStyle = rnd() < .55 ? `rgba(15,70,25,${.18 + rnd() * .22})` : `rgba(250,255,200,${.2 + rnd() * .3})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 2 + rnd() * 4, 1.5 + rnd() * 2, rnd() * 3, 0, 7); g.fill(); }
  });
  tile('metal', 384, 0, 128, 128, (w, h) => {
    fill('#ececec', w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${.04 + rnd() * .07})`; g.fillRect(0, rnd() * h, w, 1 + rnd() * 2); }
    speck(w, h, 60, .05);
  });
  tile('brick', 512, 0, 128, 128, (w, h) => {
    fill('#a9a39a', w, h);
    for (let r = 0; r < 8; r++) for (let c = -1; c < 4; c++) { const v = 205 + Math.floor(rnd() * 50); g.fillStyle = `rgb(${v},${v - 8},${v - 12})`; g.fillRect(c * 32 + (r % 2) * 16 + 1.5, r * 16 + 1.5, 29, 13); }
    speck(w, h, 120, .05);
  });
  tile('stripes', 640, 0, 128, 128, (w, h) => {
    fill('#fff', w, h); g.fillStyle = '#ff7a1a';
    for (let i = -4; i < 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, 0); g.lineTo(i * 32 + 16 + h, h); g.lineTo(i * 32 + h, h); g.fill(); }
  });
  tile('dirt', 768, 0, 128, 128, (w, h) => {
    fill('#e6d8c4', w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(70,45,20,${.05 + rnd() * .12})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 3 + rnd() * 9, 2 + rnd() * 6, rnd() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${.2 + rnd() * .3})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
  });
  tile('ribs', 896, 0, 128, 128, (w, h) => {
    fill('#f0f0f0', w, h);
    for (let x = 0; x < w; x += 16) { g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(x, 0, 4, h); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(x + 4, 0, 3, h); }
    g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(0, 18, w, 5); g.fillRect(0, h - 26, w, 5);
  });

  // ---- single-object tiles: full color, used under white ----
  tile('stop', 0, 128, 128, 128, (w, h) => {
    fill('#c9211e', w, h); g.strokeStyle = '#fff'; g.lineWidth = 7; g.beginPath();
    for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4, r = 57; g[i ? 'lineTo' : 'moveTo'](64 + Math.cos(a) * r, 64 + Math.sin(a) * r); }
    g.closePath(); g.stroke(); text('STOP', 64, 66, 40, '#fff', 92);
  });
  tile('work', 128, 128, 128, 128, (w, h) => {
    fill('#ff8a1c', w, h); g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 12); g.lineTo(116, 64); g.lineTo(64, 116); g.lineTo(12, 64); g.closePath(); g.stroke();
    text('ROAD', 64, 52, 22, '#1b1b1b'); text('WORK', 64, 76, 22, '#1b1b1b');
  });
  tile('news', 256, 128, 128, 128, (w, h) => {
    fill('#1d2530', w, h); g.fillStyle = '#f5f1e6'; g.fillRect(16, 14, 96, 104); text('NEWS', 64, 32, 24, '#1b1b1b');
    g.fillStyle = '#1b1b1b'; g.fillRect(22, 46, 84, 3); g.fillStyle = '#8d96a3'; g.fillRect(22, 56, 40, 30);
    g.fillStyle = '#555'; for (let i = 0; i < 5; i++) g.fillRect(68, 56 + i * 7, 38, 3); for (let i = 0; i < 3; i++) g.fillRect(22, 94 + i * 7, 84, 3);
  });
  tile('recycle', 384, 128, 128, 128, (w, h) => {
    fill('#2e6fd0', w, h); g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = 10; g.lineJoin = 'round';
    for (let i = 0; i < 3; i++) { g.save(); g.translate(64, 68); g.rotate(i * Math.PI * 2 / 3); g.beginPath(); g.moveTo(-20, -34); g.lineTo(12, -34); g.stroke(); g.beginPath(); g.moveTo(10, -48); g.lineTo(30, -34); g.lineTo(10, -20); g.fill(); g.restore(); }
  });
  tile('board', 512, 128, 128, 128, (w, h) => {
    fill('#fafafa', w, h); g.strokeStyle = '#d5302a'; g.lineWidth = 6; g.strokeRect(6, 6, 116, 116); g.lineWidth = 5; g.strokeRect(42, 62, 44, 40);
  });
  tile('mail', 640, 128, 128, 128, (w, h) => {
    fill('#2358b8', w, h); g.fillStyle = '#fff'; g.fillRect(10, 30, 108, 5); g.fillRect(10, 94, 108, 5); text('MAIL', 64, 65, 36, '#fff', 100);
  });
  tile('net', 768, 128, 128, 128, (w, h) => {
    fill('#8d9198', w, h); g.strokeStyle = '#fff'; g.lineWidth = 5;
    for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(i * 22, 0); g.lineTo(i * 22 + h, h); g.stroke(); g.beginPath(); g.moveTo(i * 22, 0); g.lineTo(i * 22 - h, h); g.stroke(); }
  });
  tile('limit', 896, 128, 128, 128, (w, h) => {
    fill('#fafafa', w, h); g.strokeStyle = '#1b1b1b'; g.lineWidth = 5; g.strokeRect(8, 8, 112, 112);
    text('SPEED', 64, 30, 20, '#1b1b1b'); text('LIMIT', 64, 52, 20, '#1b1b1b'); text('25', 64, 90, 46, '#1b1b1b');
  });
  // street name blades, one strip each
  names.slice(0, 60).forEach((n, i) => tile('name:' + n, (i % 4) * 256, 256 + Math.floor(i / 4) * 48, 256, 48, (w, h) => {
    fill('#1c7a4b', w, h); g.strokeStyle = '#fff'; g.lineWidth = 3; g.strokeRect(6, 6, w - 12, h - 12); text(n, w / 2, h / 2 + 1, 26, '#fff', w - 28);
  }));

  const atlas = new THREE.CanvasTexture(cv);
  atlas.colorSpace = THREE.SRGBColorSpace; atlas.anisotropy = 4; atlas.generateMipmaps = true; atlas.minFilter = THREE.LinearMipmapLinearFilter;

  // ---- the builder: add solids, get one merged geometry ----
  const _m = new THREE.Matrix4(), _n = new THREE.Matrix3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), UP = new THREE.Vector3(0, 1, 0), Z3 = [0, 0, 0];
  class B {
    constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; }
    // o: at [x,y,z] (center), rot [x,y,z], quat, scale, color, tile, flat (no baked shading)
    add(geo, o = {}) {
      const at = o.at || Z3, rot = o.rot || Z3, sc = o.scale ?? 1;
      if (o.quat) _q.copy(o.quat); else _q.setFromEuler(_e.set(rot[0], rot[1], rot[2]));
      typeof sc === 'number' ? _s.set(sc, sc, sc) : _s.set(sc[0], sc[1], sc[2]);
      _m.compose(_v.set(at[0], at[1], at[2]), _q, _s); _n.getNormalMatrix(_m);
      const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv, base = this.p.length / 3, t = tiles[o.tile || 'plain'] || tiles.plain;
      geo.computeBoundingBox(); const y0 = geo.boundingBox.min.y, dy = geo.boundingBox.max.y - y0 || 1;
      _c.set(o.color || '#ffffff'); const { r, g: gr, b } = _c;
      for (let i = 0; i < pos.count; i++) {
        _v.fromBufferAttribute(pos, i); const k = o.flat ? 1 : .74 + .3 * (_v.y - y0) / dy;
        _v.applyMatrix4(_m); this.p.push(_v.x, _v.y, _v.z);
        _v.fromBufferAttribute(nor, i).applyMatrix3(_n).normalize(); this.n.push(_v.x, _v.y, _v.z);
        const uu = uv ? Math.min(1, Math.max(0, uv.getX(i))) : .5, vv = uv ? Math.min(1, Math.max(0, uv.getY(i))) : .5;
        this.u.push(t[0] + uu * t[2], t[1] + vv * t[3]); this.c.push(r * k, gr * k, b * k);
      }
      if (geo.index) for (let i = 0; i < geo.index.count; i++) this.i.push(geo.index.getX(i) + base); else for (let i = 0; i < pos.count; i++) this.i.push(base + i);
      return this;
    }
    box(w, h, d, o) { return this.add(new THREE.BoxGeometry(w, h, d), o); }
    cyl(rt, rb, h, seg, o) { return this.add(new THREE.CylinderGeometry(rt, rb, h, seg), o); }
    sph(r, o, ws = 8, hs = 6) { return this.add(new THREE.SphereGeometry(r, ws, hs), o); }
    torus(R, r, o, rs = 5, ts = 12) { return this.add(new THREE.TorusGeometry(R, r, rs, ts), o); }
    lathe(pts, seg, o) { return this.add(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), seg), o); }
    // a straight rod between two points
    rod(a, c, r, o = {}, seg = 6, r2 = r) {
      const d = new THREE.Vector3(c[0] - a[0], c[1] - a[1], c[2] - a[2]), len = d.length(), q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize());
      return this.add(new THREE.CylinderGeometry(r2, r, len, seg), { ...o, at: [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], quat: q });
    }
    // a flat n-sided face in the xy plane facing +z, with the tile mapped straight onto it
    disc(n, r, o = {}, phase = 0) {
      const geo = new THREE.BufferGeometry(), p = [0, 0, 0], nn = [0, 0, 1], u = [.5, .5], ix = [];
      for (let i = 0; i < n; i++) { const a = phase + i * Math.PI * 2 / n; p.push(Math.cos(a) * r, Math.sin(a) * r, 0); nn.push(0, 0, 1); u.push(.5 + Math.cos(a) * .5, .5 + Math.sin(a) * .5); ix.push(0, 1 + i, 1 + (i + 1) % n); }
      geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); geo.setIndex(ix);
      return this.add(geo, { flat: true, ...o });
    }
    // a flat outline in the xy plane, given as points going counterclockwise, pushed out to depth d
    prism(pts, d, o) {
      const geo = new THREE.BufferGeometry(), p = [], nn = [], u = [], ix = [], n = pts.length; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const q of pts) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
      const uv = q => u.push((q[0] - x0) / (x1 - x0 || 1), (q[1] - y0) / (y1 - y0 || 1));
      for (const s of [1, -1]) { const base = p.length / 3; for (const q of pts) { p.push(q[0], q[1], s * d / 2); nn.push(0, 0, s); uv(q); } for (let i = 1; i < n - 1; i++) s > 0 ? ix.push(base, base + i, base + i + 1) : ix.push(base, base + i + 1, base + i); }
      for (let i = 0; i < n; i++) { const a = pts[i], c = pts[(i + 1) % n], base = p.length / 3, ex = c[0] - a[0], ey = c[1] - a[1], l = Math.hypot(ex, ey) || 1;
        for (const [q, z] of [[a, d / 2], [c, d / 2], [c, -d / 2], [a, -d / 2]]) { p.push(q[0], q[1], z); nn.push(ey / l, -ex / l, 0); uv(q); } ix.push(base, base + 2, base + 1, base, base + 3, base + 2); }
      geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); geo.setIndex(ix);
      return this.add(geo, o);
    }
    face(w, h, o) { return this.add(new THREE.PlaneGeometry(w, h), { flat: true, ...o }); }
    done(matrix) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
      geo.setIndex(this.i); if (matrix) geo.applyMatrix4(matrix);
      geo.computeBoundingSphere(); geo.computeBoundingBox(); return geo;
    }
  }
  const P = Math.PI, H = P / 2;
  const WOOD = '#9a7147', DARK = '#2a2d33', STEEL = '#9aa2ab', GALV = '#c3c9cf';

  const M = {
    // ---- mailboxes ----
    mailbox: (col = '#2b3038', post = WOOD) => {
      const b = new B();
      b.box(.11, 1.02, .11, { at: [0, .51, 0], color: post, tile: 'wood' }); b.box(.09, .09, .56, { at: [0, 1, .12], color: post, tile: 'wood' });
      b.rod([0, .62, .02], [0, .95, .32], .035, { color: post, tile: 'wood' }, 4);
      b.box(.21, .13, .5, { at: [0, 1.11, .14], color: col, tile: 'metal' });
      b.cyl(.105, .105, .5, 10, { at: [0, 1.175, .14], rot: [H, 0, 0], color: col, tile: 'metal' });
      b.box(.23, .02, .02, { at: [0, 1.05, .395], color: GALV }); b.sph(.018, { at: [0, 1.23, .4], color: GALV }, 5, 4);
      b.box(.014, .17, .03, { at: [.112, 1.22, .2], color: '#e03a2c' }); b.box(.014, .07, .11, { at: [.112, 1.27, .16], color: '#e03a2c' });
      b.box(.006, .07, .17, { at: [-.108, 1.12, .14], color: '#f4f4f4', flat: true });
      return b.done();
    },
    mailboxBrick: () => {
      const b = new B();
      b.box(.52, .1, .52, { at: [0, .05, 0], color: '#b9b2a6', tile: 'plain' }); b.box(.44, 1.05, .44, { at: [0, .6, 0], color: '#b4553d', tile: 'brick' });
      b.box(.54, .08, .54, { at: [0, 1.16, 0], color: '#cfc8bb' }); b.cyl(.0, .3, .14, 4, { at: [0, 1.27, 0], rot: [0, P / 4, 0], color: '#cfc8bb' });
      b.box(.24, .2, .06, { at: [0, .86, .2], color: '#23272e', tile: 'metal' }); b.box(.2, .03, .02, { at: [0, .82, .235], color: GALV });
      b.box(.2, .07, .02, { at: [0, .6, .225], color: '#f4f4f4', flat: true });
      return b.done();
    },
    mailboxModern: (col = '#e9e4d8') => {
      const b = new B();
      b.box(.22, .03, .22, { at: [0, .015, 0], color: DARK }); b.box(.06, 1.0, .06, { at: [0, .5, 0], color: DARK, tile: 'metal' });
      b.box(.34, .26, .42, { at: [0, 1.12, .05], color: col, tile: 'metal' }); b.box(.36, .03, .46, { at: [0, 1.265, .05], rot: [.12, 0, 0], color: DARK });
      b.box(.24, .025, .02, { at: [0, 1.17, .265], color: DARK }); b.box(.012, .15, .03, { at: [.176, 1.16, .12], color: '#e03a2c' }); b.box(.012, .06, .1, { at: [.176, 1.2, .09], color: '#e03a2c' });
      return b.done();
    },
    mailDrop: () => { // public collection box
      const b = new B();
      for (const x of [-.22, .22]) for (const z of [-.2, .2]) b.box(.06, .16, .06, { at: [x, .08, z], color: '#1a3f86' });
      b.box(.56, .78, .5, { at: [0, .55, 0], color: '#2358b8', tile: 'metal' }); b.cyl(.25, .25, .56, 10, { at: [0, .94, 0], rot: [0, 0, H], color: '#2358b8', tile: 'metal' });
      b.box(.4, .05, .04, { at: [0, .98, .24], color: '#c9d2e0' }); b.face(.44, .44, { at: [0, .52, .252], tile: 'mail' });
      return b.done();
    },
    // ---- trash ----
    trashCan: (col = '#a9b0b7') => {
      const b = new B();
      b.cyl(.29, .245, .72, 12, { at: [0, .36, 0], color: col, tile: 'ribs' }); b.torus(.29, .018, { at: [0, .72, 0], rot: [H, 0, 0], color: '#d5dade' });
      b.cyl(.315, .315, .04, 12, { at: [0, .75, 0], color: '#c4cad0', tile: 'metal' }); b.sph(.3, { at: [0, .765, 0], scale: [1, .28, 1], color: '#c4cad0', tile: 'metal' }, 10, 5);
      b.torus(.05, .012, { at: [0, .86, 0], color: DARK }, 4, 8);
      for (const s of [-1, 1]) b.box(.03, .1, .12, { at: [s * .3, .5, 0], color: DARK });
      return b.done();
    },
    wheelBin: (col = '#2f7d46', label) => {
      const b = new B();
      b.cyl(.38, .3, .86, 4, { at: [0, .5, 0], rot: [0, P / 4, 0], color: col, tile: 'ribs' });
      b.box(.58, .05, .62, { at: [0, .955, .02], rot: [-.06, 0, 0], color: col }); b.box(.6, .03, .06, { at: [0, .93, .33], color: col });
      for (const s of [-1, 1]) b.cyl(.11, .11, .06, 10, { at: [s * .27, .11, -.22], rot: [0, 0, H], color: '#1c1c1f' });
      b.rod([-.26, .11, -.22], [.26, .11, -.22], .02, { color: STEEL }, 5); b.rod([-.24, .92, -.32], [.24, .92, -.32], .022, { color: DARK }, 5);
      for (const s of [-1, 1]) b.box(.03, .04, .08, { at: [s * .22, .92, -.29], color: DARK });
      if (label) b.face(.3, .3, { at: [0, .55, .265], rot: [-.09, 0, 0], tile: label });
      return b.done();
    },
    crate: () => { // open recycling crate with a few things in it
      const b = new B(), c = '#2e6fd0';
      b.box(.6, .03, .42, { at: [0, .03, 0], color: c });
      b.box(.6, .34, .03, { at: [0, .2, .21], color: c, tile: 'ribs' }); b.box(.6, .34, .03, { at: [0, .2, -.21], color: c, tile: 'ribs' });
      b.box(.03, .34, .42, { at: [.3, .2, 0], color: c, tile: 'ribs' }); b.box(.03, .34, .42, { at: [-.3, .2, 0], color: c, tile: 'ribs' });
      b.box(.64, .035, .46, { at: [0, .375, 0], color: '#2459ab' }); b.box(.56, .02, .38, { at: [0, .385, 0], color: '#161a22', flat: true });
      b.face(.24, .24, { at: [0, .2, .227], tile: 'recycle' });
      b.cyl(.045, .045, .2, 7, { at: [-.17, .42, .05], color: '#d9483b', tile: 'metal' }); b.cyl(.045, .045, .2, 7, { at: [-.05, .4, -.08], rot: [.5, 0, .3], color: '#cfd6dc', tile: 'metal' });
      b.cyl(.02, .05, .3, 7, { at: [.1, .46, .04], color: '#57b36a' }); b.box(.2, .26, .02, { at: [.17, .44, -.1], rot: [.2, .3, .1], color: '#efe9da' });
      return b.done();
    },
    bag: (col = '#26272c') => {
      const b = new B();
      b.sph(.3, { at: [0, .2, 0], scale: [1, .72, .9], color: col }, 8, 6); b.sph(.2, { at: [.12, .28, .08], scale: [1, .8, 1], color: col }, 6, 5);
      b.cyl(.07, .02, .12, 6, { at: [0, .44, 0], color: col }); b.torus(.03, .012, { at: [0, .4, 0], rot: [H, 0, 0], color: '#d9c34a' }, 4, 6);
      return b.done();
    },
    litterBin: () => { // public bin on the sidewalk
      const b = new B();
      b.cyl(.3, .26, .82, 12, { at: [0, .43, 0], color: '#2d5a44', tile: 'ribs' }); b.cyl(.2, .2, .04, 10, { at: [0, .02, 0], color: DARK });
      b.torus(.3, .025, { at: [0, .84, 0], rot: [H, 0, 0], color: '#1f3f30' }); b.sph(.3, { at: [0, .86, 0], scale: [1, .5, 1], color: '#1f3f30', tile: 'metal' }, 10, 5);
      b.box(.26, .1, .04, { at: [0, .92, .24], color: '#0e0f12', flat: true });
      return b.done();
    },
    // ---- hydrant ----
    hydrant: (col = '#d8362b', cap = '#f1f1f1') => {
      const b = new B();
      b.lathe([[0, 0], [.18, 0], [.18, .05], [.115, .07], [.105, .5], [.14, .52], [.14, .57], [.105, .59], [.095, .66], [.05, .75], [0, .77]], 10, { color: col, tile: 'metal' });
      b.cyl(.04, .04, .06, 5, { at: [0, .79, 0], color: cap });
      for (const s of [-1, 1]) { b.cyl(.06, .065, .1, 8, { at: [s * .14, .42, 0], rot: [0, 0, H], color: col }); b.cyl(.075, .075, .035, 8, { at: [s * .2, .42, 0], rot: [0, 0, H], color: cap }); b.cyl(.03, .03, .04, 5, { at: [s * .225, .42, 0], rot: [0, 0, H], color: cap }); }
      b.cyl(.08, .085, .1, 8, { at: [0, .36, .14], rot: [H, 0, 0], color: col }); b.cyl(.095, .095, .04, 8, { at: [0, .36, .2], rot: [H, 0, 0], color: cap }); b.cyl(.035, .035, .04, 5, { at: [0, .36, .23], rot: [H, 0, 0], color: cap });
      for (let i = 0; i < 6; i++) { const a = i * P / 3; b.box(.03, .03, .03, { at: [Math.cos(a) * .155, .06, Math.sin(a) * .155], color: cap }); }
      return b.done();
    },
    // ---- lot edges ----
    fence: (col = '#f6f6f2') => { // 2.4 m panel along x, post at its -x end
      const b = new B();
      b.box(2.4, .07, .035, { at: [0, .32, -.03], color: col, tile: 'wood' }); b.box(2.4, .07, .035, { at: [0, .76, -.03], color: col, tile: 'wood' });
      for (let i = 0; i < 7; i++) b.prism([[-.05, 0], [.05, 0], [.05, .9], [0, .96], [-.05, .9]], .028, { at: [-.9 + i * .3, .05, 0], color: col, tile: 'wood' });
      b.box(.12, 1.08, .12, { at: [-1.2, .54, -.02], color: col, tile: 'wood' }); b.cyl(0, .1, .09, 4, { at: [-1.2, 1.125, -.02], rot: [0, P / 4, 0], color: col });
      return b.done();
    },
    hedge: () => { // 2.4 m run along x
      const b = new B(), geo = new THREE.BoxGeometry(2.42, 1.05, .8, 4, 2, 1), p = geo.attributes.position, c = '#3f8f3a';
      for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = Math.sin(x * 7.3 + y * 5.1) * Math.cos(z * 9.7 + x * 3.3) * .05; if (Math.abs(x) < 1.2) p.setXYZ(i, x, y + (y > 0 ? n * 1.4 : 0), z + Math.sign(z) * n); }
      b.add(geo, { at: [0, .53, 0], color: c, tile: 'leaves' });
      for (let i = 0; i < 3; i++) b.sph(.42, { at: [-.78 + i * .78, 1.0, (i % 2 - .5) * .12], scale: [1, .5, .95], color: '#4a9d42', tile: 'leaves' }, 6, 4);
      return b.done();
    },
    // ---- tall things ----
    lamp: () => { // the arm reaches out over +z
      const b = new B(), c = '#3c4a44';
      b.cyl(.14, .2, .5, 8, { at: [0, .25, 0], color: c, tile: 'metal' }); b.cyl(.17, .17, .05, 8, { at: [0, .52, 0], color: '#2c3632' });
      b.rod([0, .5, 0], [0, 5.7, 0], .1, { color: c, tile: 'metal' }, 8, .065);
      b.rod([0, 5.7, 0], [0, 6.25, .35], .06, { color: c }, 6, .055); b.rod([0, 6.25, .35], [0, 6.45, 1.0], .055, { color: c }, 6, .05); b.rod([0, 6.45, 1.0], [0, 6.42, 1.55], .05, { color: c }, 6);
      b.sph(.07, { at: [0, 5.7, 0], color: c }, 6, 4); b.sph(.065, { at: [0, 6.25, .35], color: c }, 6, 4);
      b.box(.3, .12, .72, { at: [0, 6.42, 1.8], color: c, tile: 'metal' }); b.box(.22, .06, .5, { at: [0, 6.34, 1.82], color: '#fff3b0', flat: true });
      b.box(.16, .5, .02, { at: [0, 1.4, .1], color: '#2c3632' });
      return b.done();
    },
    pole: (can = false) => { // wires run along x
      const b = new B(), c = '#7a5a3c';
      b.rod([0, 0, 0], [0, 9, 0], .17, { color: c, tile: 'wood' }, 8, .12);
      b.box(.12, .12, 2.5, { at: [0, 8.3, 0], color: '#6a4c32', tile: 'wood' }); b.box(.1, .1, 1.6, { at: [0, 7.5, 0], color: '#6a4c32', tile: 'wood' });
      b.rod([0, 7.75, 0], [0, 8.25, .7], .02, { color: STEEL }, 4); b.rod([0, 7.75, 0], [0, 8.25, -.7], .02, { color: STEEL }, 4);
      for (const z of [-1.1, 1.1]) { b.cyl(.04, .055, .14, 6, { at: [0, 8.43, z], color: '#dfe6ea' }); }
      for (const z of [-.7, .7]) b.cyl(.035, .05, .12, 6, { at: [0, 7.61, z], color: '#8fb7c9' });
      b.cyl(.05, .05, .1, 6, { at: [0, 6.6, .2], rot: [H, 0, 0], color: DARK });
      if (can) { b.cyl(.26, .26, .8, 10, { at: [.42, 7.0, 0], color: '#8d969c', tile: 'ribs' }); b.cyl(.2, .27, .08, 10, { at: [.42, 7.44, 0], color: '#7b848a' }); b.box(.3, .08, .1, { at: [.18, 7.1, 0], color: DARK }); for (const z of [-.1, .1]) b.cyl(.03, .04, .16, 5, { at: [.42, 7.55, z], color: '#dfe6ea' }); }
      for (let i = 0; i < 5; i++) b.box(.1, .02, .035, { at: [0, 1.2 + i * .42, .15 * (i % 2 ? 1 : -1)], color: STEEL });
      return b.done();
    },
    wire: () => { // one 1 m span along x, to be stretched; hangs from the crossarm tops
      const b = new B(), geo = new THREE.BufferGeometry(), p = [], n = [], u = [], ix = [], N = 6;
      for (const [z, y0, sag, r] of [[-1.1, 0, 1.15, .014], [1.1, 0, 1.15, .014], [-.7, -.82, 1.0, .014], [.2, -1.9, 1.3, .028]]) {
        const base = p.length / 3;
        for (let i = 0; i <= N; i++) { const t = i / N, y = y0 - sag * 4 * t * (1 - t); for (let k = 0; k < 3; k++) { const a = k * P * 2 / 3 + H; p.push(t, y + Math.sin(a) * r, z + Math.cos(a) * r); n.push(0, Math.sin(a), Math.cos(a)); u.push(.5, .5); } }
        for (let i = 0; i < N; i++) for (let k = 0; k < 3; k++) { const a = base + i * 3 + k, c = base + i * 3 + (k + 1) % 3; ix.push(a, a + 3, c, c, a + 3, c + 3); }
      }
      geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); geo.setIndex(ix);
      return b.add(geo, { color: '#22242a', flat: true }).done();
    },
    // stop sign facing +z, with the two street names on top: `cross` reads across, `own` reads along
    stop: (own, cross) => {
      const b = new B();
      b.box(.06, 3.1, .035, { at: [0, 1.55, 0], color: '#8c959c', tile: 'metal' });
      b.disc(8, .4, { at: [0, 2.25, .03], tile: 'stop' }, P / 8); b.disc(8, .4, { at: [0, 2.25, .018], rot: [0, P, 0], color: '#aab1b7' }, P / 8);
      for (const y of [2.05, 2.45]) b.cyl(.015, .015, .02, 5, { at: [0, y, .034], rot: [H, 0, 0], color: '#e9e9e9' });
      const blade = (name, y, turn) => {
        b.box(.86, .19, .018, { at: [0, y, 0], rot: [0, turn, 0], color: '#1c7a4b' });
        for (const s of [0, P]) b.face(.84, .17, { at: [Math.sin(turn + s) * .011, y, Math.cos(turn + s) * .011], rot: [0, turn + s, 0], tile: 'name:' + name });
      };
      if (cross) blade(cross, 2.9, 0); if (own) blade(own, 3.11, H);
      b.cyl(.03, .04, .05, 6, { at: [0, 3.24, 0], color: '#8c959c' });
      return b.done();
    },
    limit: () => {
      const b = new B();
      b.box(.06, 2.5, .035, { at: [0, 1.25, 0], color: '#8c959c', tile: 'metal' }); b.box(.56, .68, .02, { at: [0, 2.2, .03], color: '#aab1b7' });
      b.face(.54, .66, { at: [0, 2.2, .042], tile: 'limit' });
      return b.done();
    },
    // ---- sidewalk furniture ----
    bench: () => {
      const b = new B(), w = '#a8713f', m = '#23272c';
      for (const x of [-.72, .72]) {
        b.box(.06, .45, .06, { at: [x, .225, .2], color: m }); b.box(.06, .92, .06, { at: [x, .46, -.22], rot: [-.12, 0, 0], color: m });
        b.box(.06, .05, .5, { at: [x, .44, 0], color: m }); b.box(.06, .04, .46, { at: [x, .66, .02], color: m }); b.box(.06, .22, .05, { at: [x, .55, .22], color: m });
        b.box(.1, .03, .1, { at: [x, .015, .2], color: m }); b.box(.1, .03, .1, { at: [x, .015, -.17], color: m });
      }
      for (let i = 0; i < 4; i++) b.box(1.6, .035, .095, { at: [0, .48, -.14 + i * .115], color: w, tile: 'wood' });
      for (let i = 0; i < 3; i++) b.box(1.6, .1, .035, { at: [0, .62 + i * .125, -.245 - i * .016], rot: [-.12, 0, 0], color: w, tile: 'wood' });
      return b.done();
    },
    newsBox: (col = '#d8362b') => {
      const b = new B();
      b.box(.42, .04, .38, { at: [0, .02, 0], color: DARK }); b.box(.14, .42, .14, { at: [0, .25, 0], color: DARK, tile: 'metal' });
      b.box(.5, .68, .42, { at: [0, .8, 0], color: col, tile: 'metal' }); b.box(.54, .05, .46, { at: [0, 1.16, 0], color: col });
      b.face(.42, .46, { at: [0, .86, .212], tile: 'news' }); b.box(.3, .03, .03, { at: [0, .6, .22], color: GALV });
      b.box(.12, .16, .1, { at: [.14, 1.26, .08], color: '#cfd6dc', tile: 'metal' }); b.box(.05, .012, .012, { at: [.14, 1.28, .135], color: DARK });
      return b.done();
    },
    meter: () => {
      const b = new B();
      b.cyl(.07, .08, .04, 8, { at: [0, .02, 0], color: '#6f777e' }); b.rod([0, 0, 0], [0, 1.1, 0], .032, { color: '#8c959c', tile: 'metal' }, 6);
      b.box(.16, .2, .11, { at: [0, 1.2, 0], color: '#59626a', tile: 'metal' }); b.cyl(.09, .09, .11, 10, { at: [0, 1.31, 0], rot: [H, 0, 0], color: '#59626a', tile: 'metal' });
      b.box(.11, .07, .012, { at: [0, 1.32, .057], color: '#f3efe0', flat: true }); b.box(.05, .02, .014, { at: [.02, 1.31, .06], color: '#d8362b', flat: true }); b.box(.03, .05, .02, { at: [0, 1.17, .06], color: GALV });
      return b.done();
    },
    planterPot: (f = '#ff5fa2') => {
      const b = new B();
      b.lathe([[0, 0], [.17, 0], [.25, .36], [.285, .37], [.285, .44], [.23, .44], [.22, .4], [0, .4]], 10, { color: '#c8683e' });
      b.cyl(.22, .22, .02, 10, { at: [0, .41, 0], color: '#4a3524', tile: 'dirt' });
      for (let i = 0; i < 6; i++) { const a = i * 1.047 + .3, r = i % 2 ? .13 : .06, h = .62 + (i % 3) * .07; b.rod([Math.cos(a) * r * .5, .4, Math.sin(a) * r * .5], [Math.cos(a) * r, h, Math.sin(a) * r], .012, { color: '#3d8b3a' }, 4); b.sph(.065, { at: [Math.cos(a) * r, h + .03, Math.sin(a) * r], scale: [1, .7, 1], color: i % 3 ? f : '#ffd84a' }, 6, 4); }
      for (let i = 0; i < 5; i++) { const a = i * 1.257; b.sph(.11, { at: [Math.cos(a) * .13, .5, Math.sin(a) * .13], scale: [1, .5, 1], color: '#4a9d42', tile: 'leaves' }, 6, 4); }
      return b.done();
    },
    planterBox: (f = '#ffd84a') => {
      const b = new B();
      b.box(1.0, .36, .42, { at: [0, .22, 0], color: '#8d6a48', tile: 'wood' }); b.box(1.06, .06, .48, { at: [0, .42, 0], color: '#7a5a3c', tile: 'wood' });
      for (const x of [-.44, .44]) for (const z of [-.17, .17]) b.box(.08, .08, .08, { at: [x, .04, z], color: '#5d4530' });
      b.box(.94, .03, .36, { at: [0, .455, 0], color: '#4a3524', tile: 'dirt' });
      for (let i = 0; i < 4; i++) b.sph(.15, { at: [-.36 + i * .24, .55, (i % 2 - .5) * .08], scale: [1, .6, 1], color: '#4a9d42', tile: 'leaves' }, 6, 4);
      for (let i = 0; i < 7; i++) { const x = -.4 + i * .135, z = (i % 3 - 1) * .09; b.rod([x, .5, z], [x, .72, z], .01, { color: '#3d8b3a' }, 4); b.sph(.06, { at: [x, .74, z], scale: [1, .7, 1], color: i % 2 ? f : '#ff6a4a' }, 6, 4); }
      return b.done();
    },
    // ---- lawn things ----
    gnome: (hat = '#d8362b', coat = '#3566c9') => {
      const b = new B(), skin = '#f2c29b';
      b.lathe([[0, 0], [.15, 0], [.175, .1], [.16, .3], [.11, .4], [0, .42]], 9, { color: coat });
      b.torus(.165, .022, { at: [0, .2, 0], rot: [H, 0, 0], color: '#2b2118' }, 4, 9); b.box(.06, .05, .02, { at: [0, .2, .18], color: '#e9c545' });
      for (const s of [-1, 1]) { b.box(.1, .07, .16, { at: [s * .08, .035, .1], color: '#3b2a1c' }); b.rod([s * .14, .36, 0], [s * .19, .2, .06], .04, { color: coat }, 5); b.sph(.04, { at: [s * .19, .18, .07], color: skin }, 5, 4); }
      b.sph(.115, { at: [0, .5, 0], color: skin }, 8, 6); b.sph(.035, { at: [0, .5, .115], color: '#eaa07e' }, 5, 4);
      for (const s of [-1, 1]) b.sph(.016, { at: [s * .045, .535, .1], color: '#1b1b1b' }, 4, 3);
      b.cyl(.11, .0, .24, 7, { at: [0, .4, .07], rot: [.25, 0, 0], color: '#f7f7f2' }); b.sph(.09, { at: [0, .46, .06], scale: [1.25, .6, .8], color: '#f7f7f2' }, 6, 4);
      b.cyl(0, .125, .36, 8, { at: [0, .75, -.01], rot: [-.1, 0, 0], color: hat }); b.torus(.12, .02, { at: [0, .58, 0], rot: [H, 0, 0], color: hat }, 4, 8);
      return b.done();
    },
    flamingo: () => {
      const b = new B(), pk = '#ff6fa8', dk = '#f0508f';
      for (const s of [-1, 1]) b.rod([s * .04, 0, 0], [s * .03, .62, 0], .012, { color: '#3a3a3a' }, 4);
      b.sph(.2, { at: [0, .72, 0], scale: [.72, .62, 1.2], color: pk }, 8, 6); b.cyl(0, .1, .22, 6, { at: [0, .74, -.3], rot: [-1.9, 0, 0], color: dk });
      for (const s of [-1, 1]) b.sph(.16, { at: [s * .11, .74, -.02], scale: [.3, .6, 1.1], color: dk }, 6, 5);
      const neck = [[0, .78, .18], [0, .95, .3], [0, 1.12, .27], [0, 1.24, .2], [0, 1.36, .22]];
      for (let i = 0; i < neck.length - 1; i++) { b.rod(neck[i], neck[i + 1], .04 - i * .004, { color: pk }, 6, .036 - i * .004); b.sph(.038 - i * .004, { at: neck[i + 1], color: pk }, 5, 4); }
      b.sph(.06, { at: [0, 1.38, .25], color: pk }, 6, 5); b.rod([0, 1.38, .29], [0, 1.33, .38], .03, { color: '#f4e9d6' }, 5, .022); b.rod([0, 1.33, .38], [0, 1.27, .4], .022, { color: '#1b1b1b' }, 5, .006);
      for (const s of [-1, 1]) b.sph(.012, { at: [s * .05, 1.4, .27], color: '#1b1b1b' }, 4, 3);
      return b.done();
    },
    sprinkler: () => {
      const b = new B(), br = '#c9a14a';
      b.cyl(.1, .12, .03, 8, { at: [0, .015, 0], color: '#2f3338' }); b.rod([0, 0, 0], [0, .24, 0], .02, { color: br }, 5);
      b.box(.07, .07, .09, { at: [0, .27, 0], color: br, tile: 'metal' }); b.rod([0, .28, .03], [0, .36, .16], .018, { color: br }, 5, .012);
      b.box(.02, .05, .12, { at: [.04, .31, -.05], color: STEEL }); b.box(.05, .05, .04, { at: [.04, .31, -.12], color: '#2f3338' });
      return b.done();
    },
    hoop: () => { // portable hoop, the rim reaches out over +z
      const b = new B();
      b.box(1.1, .22, .8, { at: [0, .13, -.3], color: '#1f2227', tile: 'ribs' }); for (const s of [-1, 1]) b.cyl(.07, .07, .05, 8, { at: [s * .5, .07, .12], rot: [0, 0, H], color: '#111' });
      b.rod([0, .2, -.35], [0, 2.75, -.12], .055, { color: '#30343a', tile: 'metal' }, 7); b.rod([0, .24, -.6], [0, 1.3, -.24], .025, { color: '#30343a' }, 5);
      for (const s of [-1, 1]) { b.rod([0, 2.7, -.12], [s * .3, 3.05, .3], .022, { color: '#30343a' }, 5); b.rod([0, 2.4, -.14], [s * .3, 2.75, .3], .022, { color: '#30343a' }, 5); }
      b.box(1.15, .8, .04, { at: [0, 2.95, .32], color: '#f2f2f2' }); b.face(1.11, .76, { at: [0, 2.95, .342], tile: 'board' });
      b.box(.12, .1, .1, { at: [0, 2.7, .38], color: '#e8641e' }); b.torus(.23, .016, { at: [0, 2.7, .65], rot: [H, 0, 0], color: '#e8641e' }, 5, 12);
      const net = [[.23, 0], [.2, -.14], [.15, -.36]];
      b.lathe(net, 10, { at: [0, 2.7, .65], tile: 'net', flat: true }); b.lathe([...net].reverse(), 10, { at: [0, 2.7, .65], tile: 'net', flat: true });
      return b.done();
    },
    bike: (col = '#e23b6d', lying = false) => { // a kid's bike along x
      const b = new B(), R = .21;
      for (const x of [-.38, .4]) { b.torus(R, .03, { at: [x, R + .03, 0], color: '#1d1d20' }, 4, 10); b.torus(R - .035, .012, { at: [x, R + .03, 0], color: '#dfe3e6' }, 3, 10); for (let i = 0; i < 3; i++) { const a = i * P / 3; b.rod([x - Math.cos(a) * (R - .04), R + .03 - Math.sin(a) * (R - .04), 0], [x + Math.cos(a) * (R - .04), R + .03 + Math.sin(a) * (R - .04), 0], .006, { color: '#cfd6dc' }, 3); } }
      const y = R + .03, seat = [-.14, .62, 0], head = [.27, .66, 0], bb = [-.02, y + .02, 0];
      b.rod([-.38, y, 0], bb, .022, { color: col }, 5); b.rod(bb, seat, .022, { color: col }, 5); b.rod([-.38, y, 0], seat, .016, { color: col }, 5);
      b.rod(bb, head, .026, { color: col }, 5); b.rod([-.1, .5, 0], head, .02, { color: col }, 5); b.rod(head, [.4, y, 0], .02, { color: '#cfd6dc' }, 5);
      b.rod(head, [.25, .8, 0], .018, { color: '#cfd6dc' }, 5); b.rod([.25, .8, -.22], [.25, .8, .22], .016, { color: '#cfd6dc' }, 5);
      for (const s of [-1, 1]) { b.rod([.25, .8, s * .15], [.25, .8, s * .24], .024, { color: '#1d1d20' }, 5); for (let i = 0; i < 3; i++) b.rod([.25, .8, s * .24], [.2 - i * .04, .74 - i * .03, s * (.27 + i * .02)], .005, { color: ['#ffd84a', '#fff', '#5fd0ff'][i] }, 3); }
      b.box(.2, .05, .11, { at: [-.15, .65, 0], color: '#1d1d20' }); b.sph(.05, { at: [-.02, y + .02, 0], scale: [1, 1, .6], color: '#cfd6dc' }, 6, 4);
      b.rod([-.02, y + .02, -.09], [-.02, y + .02, .09], .01, { color: '#cfd6dc' }, 4); b.box(.09, .02, .05, { at: [.04, y - .08, .1], color: '#1d1d20' }); b.box(.09, .02, .05, { at: [-.08, y + .12, -.1], color: '#1d1d20' });
      b.box(.3, .02, .07, { at: [-.38, y + R + .05, 0], color: col });
      if (!lying) for (const s of [-1, 1]) { b.rod([-.38, y, s * .03], [-.38, .07, s * .16], .01, { color: STEEL }, 4); b.cyl(.06, .06, .03, 8, { at: [-.38, .06, s * .17], rot: [H, 0, 0], color: '#f4f4f4' }); }
      return b.done(lying ? new THREE.Matrix4().makeRotationX(1.47).setPosition(0, .07, -.3) : undefined);
    },
    // ---- roadwork ----
    cone: () => {
      const b = new B(), o = '#ff6a1a';
      b.box(.4, .035, .4, { at: [0, .018, 0], color: '#26272b' });
      b.cyl(.105, .15, .26, 10, { at: [0, .165, 0], color: o }); b.cyl(.075, .105, .16, 10, { at: [0, .375, 0], color: '#fafafa', flat: true });
      b.cyl(.03, .075, .24, 10, { at: [0, .575, 0], color: o }); b.cyl(.022, .03, .02, 8, { at: [0, .705, 0], color: '#d85510' });
      return b.done();
    },
    barrier: () => {
      const b = new B();
      for (const x of [-.85, .85]) { b.rod([x, 0, .32], [x, 1.08, 0], .03, { color: '#e9e9e9' }, 4); b.rod([x, 0, -.32], [x, 1.08, 0], .03, { color: '#e9e9e9' }, 4); b.box(.05, .03, .4, { at: [x, .36, 0], color: '#bdbdbd' }); }
      b.box(2.0, .22, .04, { at: [0, .95, .04], rot: [-.28, 0, 0], tile: 'stripes', flat: true }); b.box(2.0, .2, .04, { at: [0, .56, .16], rot: [-.28, 0, 0], tile: 'stripes', flat: true });
      b.box(2.0, .22, .04, { at: [0, .95, -.04], rot: [.28, 0, 0], tile: 'stripes', flat: true });
      b.box(.12, .14, .1, { at: [-.6, 1.16, 0], color: '#26272b' }); b.cyl(.085, .085, .05, 8, { at: [-.6, 1.3, 0], rot: [H, 0, 0], color: '#ffb81f', flat: true });
      return b.done();
    },
    drum: () => {
      const b = new B(), o = '#ff6a1a';
      b.cyl(.34, .36, .08, 10, { at: [0, .04, 0], color: '#26272b' }); b.cyl(.27, .3, .98, 10, { at: [0, .55, 0], color: o, tile: 'plain' });
      for (const y of [.42, .74]) b.cyl(.289 - (y - .42) * .03, .294 - (y - .42) * .03, .14, 10, { at: [0, y, 0], color: '#fafafa', flat: true });
      b.cyl(.2, .27, .05, 10, { at: [0, 1.06, 0], color: '#e25a12' }); b.box(.18, .04, .05, { at: [0, 1.1, 0], color: '#e25a12' });
      return b.done();
    },
    workSign: () => {
      const b = new B();
      b.rod([0, 0, .5], [0, 1.0, 0], .025, { color: STEEL }, 4); b.rod([-.4, 0, -.35], [0, 1.0, 0], .025, { color: STEEL }, 4); b.rod([.4, 0, -.35], [0, 1.0, 0], .025, { color: STEEL }, 4);
      b.rod([0, 1.0, 0], [0, 2.0, 0], .025, { color: STEEL }, 4);
      b.disc(4, .62, { at: [0, 1.5, .04], tile: 'work' }); b.disc(4, .62, { at: [0, 1.5, .03], rot: [0, P, 0], color: '#3a3a3a' });
      for (const s of [-1, 1]) b.box(.22, .22, .01, { at: [s * .36, 2.02, .03], rot: [0, 0, s * .3], color: '#ff5a1f', flat: true });
      return b.done();
    },
    pipes: () => { // a stack of concrete pipe, does not break
      const b = new B(), c = '#b9b6ae';
      for (const [y, z] of [[.45, -.47], [.45, .47], [1.23, 0]]) {
        b.add(new THREE.CylinderGeometry(.45, .45, 2.6, 12, 1, true), { at: [0, y, z], rot: [0, 0, H], color: c, tile: 'plain' });
        for (const s of [-1, 1]) { b.add(new THREE.RingGeometry(.34, .45, 12), { at: [s * 1.3, y, z], rot: [0, s * H, 0], color: '#a5a29a', flat: true }); b.add(new THREE.CircleGeometry(.34, 12), { at: [s * 1.22, y, z], rot: [0, s * H, 0], color: '#2a2a2c', flat: true }); }
      }
      for (const x of [-.9, .9]) b.box(.12, .1, 2.1, { at: [x, .03, 0], color: WOOD, tile: 'wood' });
      return b.done();
    },
    // ---- loose bits and coins: white, tinted per piece ----
    coin: () => {
      const b = new B();
      b.cyl(.26, .26, .06, 12, { rot: [H, 0, 0], color: '#f2b61f', flat: true });
      for (const s of [-1, 1]) { b.cyl(.2, .2, .02, 12, { at: [0, 0, s * .03], rot: [H, 0, 0], color: '#ffe170', flat: true }); b.box(.06, .24, .012, { at: [0, 0, s * .042], color: '#f2b61f', flat: true }); b.box(.14, .05, .012, { at: [0, .07, s * .042], color: '#f2b61f', flat: true }); b.box(.14, .05, .012, { at: [0, -.07, s * .042], color: '#f2b61f', flat: true }); }
      return b.done();
    },
    plank: () => new B().box(.52, .075, .03, { tile: 'wood', flat: true }).done(),
    shard: () => new B().add(new THREE.TetrahedronGeometry(.13), { scale: [1.2, .6, 1], flat: true }).done(),
    puff: () => new B().add(new THREE.IcosahedronGeometry(.5, 1), {}).done(),
    drop: () => new B().add(new THREE.OctahedronGeometry(.075), { scale: [1, 1.7, 1], flat: true }).done(),
    leaf: () => new B().add(new THREE.OctahedronGeometry(.09), { scale: [1, .12, .6], tile: 'leaves', flat: true }).done(),
    paper: () => new B().box(.21, .006, .28, { flat: true }).done(),
    lid: () => { const b = new B(); b.cyl(.315, .315, .04, 12, { color: '#c4cad0', tile: 'metal' }); b.sph(.3, { at: [0, .015, 0], scale: [1, .28, 1], color: '#c4cad0', tile: 'metal' }, 10, 5); b.torus(.05, .012, { at: [0, .11, 0], color: DARK }, 4, 8); return b.done(); },
  };
  return { atlas, tiles, B, M };
};
