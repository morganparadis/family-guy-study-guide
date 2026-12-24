// Shapes for the things you pick up: a coin, a video tape, and the striped ring painted under a tape.
// All original and generic, painted on canvases in code. Each is one geometry and one material, made to be instanced.

const canvas = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
const star = (g, x, y, r, points = 5) => { g.beginPath(); for (let i = 0; i < points * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / points, q = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); };

// A fat yellow coin with a black rim and a star, standing on its edge. It spins about y.
export const coinParts = ctx => {
  const { THREE } = ctx;
  const art = canvas(128, 128, (g, w) => {
    g.fillStyle = '#c98f00'; g.fillRect(0, 0, w, w);                       // the corners color the coin's edge
    g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fillStyle = '#111'; g.fill();
    g.beginPath(); g.arc(64, 64, 52, 0, 7); g.fillStyle = '#ffd60a'; g.fill();
    g.beginPath(); g.arc(64, 64, 40, 0, 7); g.lineWidth = 5; g.strokeStyle = '#e0a800'; g.stroke();
    star(g, 64, 66, 28); g.fillStyle = '#d2161e'; g.fill(); g.lineWidth = 6; g.lineJoin = 'round'; g.strokeStyle = '#111'; g.stroke();
  });
  const geometry = new THREE.CylinderGeometry(.6, .6, .16, 18); geometry.rotateX(Math.PI / 2);
  const uv = geometry.attributes.uv, n = geometry.attributes.normal;
  for (let i = 0; i < uv.count; i++) if (Math.abs(n.getZ(i)) < .5) uv.setXY(i, .02, .02);   // the edge takes the corner color
  const map = new THREE.CanvasTexture(art); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  return { geometry, material: new THREE.MeshLambertMaterial({ map, emissive: '#3a2c00' }) };
};

// A chunky video tape: black shell, two reel windows, a white label with a red stripe. About 1.5 m wide so it reads from a car.
export const tapeParts = ctx => {
  const { THREE } = ctx;
  const art = canvas(256, 256, (g) => {
    g.fillStyle = '#1b1b1f'; g.fillRect(0, 0, 256, 256);
    // top half: the face of the tape
    g.fillStyle = '#111'; g.fillRect(0, 0, 256, 160); g.fillStyle = '#2a2a31'; g.fillRect(8, 8, 240, 144);
    g.fillStyle = '#fff'; g.fillRect(22, 18, 212, 52); g.fillStyle = '#d2161e'; g.fillRect(22, 18, 212, 14); g.fillStyle = '#ffd60a'; g.fillRect(22, 32, 212, 6);
    g.fillStyle = '#111'; for (let i = 0; i < 3; i++) g.fillRect(34, 46 + i * 8, 150 - i * 34, 3);
    g.fillStyle = '#111'; g.fillRect(40, 84, 176, 56); g.fillStyle = '#9fd3f0'; g.fillRect(46, 90, 164, 44);
    for (const x of [84, 172]) { g.beginPath(); g.arc(x, 112, 19, 0, 7); g.fillStyle = '#111'; g.fill(); g.beginPath(); g.arc(x, 112, 13, 0, 7); g.fillStyle = '#fff'; g.fill(); star(g, x, 112, 9, 6); g.fillStyle = '#111'; g.fill(); }
    // bottom half: the edges, with a yellow band
    g.fillStyle = '#1b1b1f'; g.fillRect(0, 160, 256, 96); g.fillStyle = '#ffd60a'; g.fillRect(0, 196, 256, 22);
  });
  const geometry = new THREE.BoxGeometry(1.5, .95, .3);
  const uv = geometry.attributes.uv;                                         // faces come in fours: +x, -x, +y, -y, +z, -z
  for (let i = 0; i < uv.count; i++) { const face = i >> 2, u = uv.getX(i), v = uv.getY(i); face > 3 ? uv.setXY(i, u, .375 + v * .625) : uv.setXY(i, u, v * .375); }
  const map = new THREE.CanvasTexture(art); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  return { geometry, material: new THREE.MeshLambertMaterial({ map, emissive: '#16161a' }) };
};

// A flat ring of yellow and black blocks on the ground under a tape.
export const ringParts = ctx => {
  const { THREE } = ctx;
  const art = canvas(128, 16, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#111' : '#ffd60a'; g.fillRect(i * 16, 0, 16, 16); } });
  const geometry = new THREE.RingGeometry(1.25, 1.7, 32, 1); geometry.rotateX(-Math.PI / 2);
  const uv = geometry.attributes.uv, p = geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (Math.atan2(p.getZ(i), p.getX(i)) / (Math.PI * 2) + .5) * 2, .5);
  for (let i = 0; i < uv.count; i++) if (i % 33 === 32) uv.setX(i, 2);         // close the seam
  const map = new THREE.CanvasTexture(art); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = THREE.RepeatWrapping;
  return { geometry, material: new THREE.MeshBasicMaterial({ map, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }) };
};
