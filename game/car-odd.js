// The odd ones in the garage: vehicles that are not a car body with a cabin. car-model.js gives each builder its tools and does
// the merging, the lamps, the plates, and the wheels. Bin names: 'paint', 'roof', 'trim', 'seat', 'chrome', 'dark', 'glass', 'head',
// 'tail', 'back', and 'amber'. A name that starts with '@' turns with the front wheel, and one with '#' spins like a rotor.
// bits(color, shape, ...) is for everything else: all of those share one mesh, colored point by point.
// Local space: +z is the front, y is up from the road, the driver's left is +x.

const lamps = (k, x, y, z, bx, by, bz, r = 0.11) => k.mirror(s => {
  k.add('head', new k.THREE.SphereGeometry(r, 14, 10), s * x, y, z, 0, 0, 0, 1, 1, 0.6); k.add('chrome', new k.THREE.TorusGeometry(r, 0.02, 6, 18), s * x, y, z + 0.012);
  k.add('tail', k.rbox(0.17, 0.11, 0.06, 0.03), s * bx, by, bz); k.add('back', k.rbox(0.08, 0.08, 0.05, 0.02, 1), s * (bx - 0.15), by, bz);
});
const wheel = (k, key, x, y, z, tilt, r = 0.16) => { k.add(key, new k.THREE.TorusGeometry(r, 0.024, 6, 20), x, y, z, tilt); k.add('chrome', k.cyl(0.035, 0.03, 10), x, y, z, tilt + Math.PI / 2); };

export const ODD = {
  // a tricycle at grown-up size, with a lawn mower's worth of engine under the seat
  trike(k) {
    const { THREE, add, bits, rbox, cyl, rod, mirror } = k, zf = 0.62;
    mirror(s => { rod('@chrome', [s * 0.13, 0.44, zf], [s * 0.13, 1.0, zf - 0.02], 0.028); rod('@dark', [s * 0.13, 0.44, zf], [s * 0.27, 0.44 + s * 0.1, zf], 0.02); add('@dark', rbox(0.15, 0.035, 0.11, 0.015, 1), s * 0.3, 0.44 + s * 0.1, zf);
      add('@seat', cyl(0.042, 0.17, 10), s * 0.45, 1.2, zf - 0.16, 0, 0, Math.PI / 2); ['#ffd60a', '#ffffff', '#3fa9f5'].forEach((c, i) => bits(c, new THREE.ConeGeometry(0.018, 0.3, 5), s * (0.56 + i * 0.02), 1.08, zf - 0.2 + i * 0.045, 0, 0, s * (0.25 + i * 0.12) + Math.PI, 1, 1, 1, '@')); });
    add('@paint', rbox(0.34, 0.09, 0.12, 0.04), 0, 1.0, zf - 0.02); rod('@chrome', [0, 1.0, zf - 0.02], [0, 1.2, zf - 0.12], 0.032); rod('@chrome', [-0.46, 1.2, zf - 0.16], [0.46, 1.2, zf - 0.16], 0.026);
    add('@paint', new THREE.TorusGeometry(0.49, 0.06, 6, 18, 2.1), 0, 0.44, zf, 0, Math.PI / 2, 0, 1, 1, 1.5);
    add('@head', new THREE.SphereGeometry(0.1, 14, 10), 0, 1.1, zf + 0.08, 0, 0, 0, 1, 1, 0.65); add('@chrome', new THREE.TorusGeometry(0.1, 0.02, 6, 18), 0, 1.1, zf + 0.09); bits('#d9dde3', new THREE.SphereGeometry(0.05, 10, 6), 0.2, 1.24, zf - 0.14, 0, 0, 0, 1, 1, 1, '@');
    rod('paint', [0, 0.98, zf - 0.12], [0, 0.5, -0.42], 0.06); rod('paint', [0, 0.72, 0.06], [0, 0.86, -0.22], 0.04);
    add('seat', rbox(0.46, 0.13, 0.5, 0.06), 0, 0.92, -0.26); add('seat', rbox(0.4, 0.26, 0.1, 0.05), 0, 1.06, -0.5, -0.25);
    add('paint', rbox(0.84, 0.08, 0.42, 0.035), 0, 0.52, -0.66); add('dark', rbox(0.7, 0.02, 0.32, 0.008, 1), 0, 0.565, -0.66); rod('chrome', [-0.5, 0.33, -0.62], [0.5, 0.33, -0.62], 0.035); mirror(s => rod('paint', [s * 0.3, 0.33, -0.62], [s * 0.3, 0.5, -0.62], 0.035));
    bits('#8a8f99', rbox(0.3, 0.24, 0.32, 0.04, 2), 0, 0.5, -0.26); for (const y of [0.44, 0.5, 0.56]) bits('#3c4048', rbox(0.33, 0.018, 0.34, 0.005, 1), 0, y, -0.26); rod('chrome', [-0.18, 0.44, -0.3], [-0.2, 0.42, -0.92], 0.032);
    mirror(s => { add('tail', rbox(0.15, 0.1, 0.06, 0.03), s * 0.3, 0.53, -0.88); add('back', rbox(0.06, 0.06, 0.05, 0.02, 1), s * 0.18, 0.6, -0.86); });
  },
  // a ride-on toy fire engine that somebody took far too seriously
  redtoy(k) {
    const { THREE, add, bits, rbox, cyl, rod, mirror } = k;
    add('dark', rbox(0.92, 0.12, 2.3, 0.04), 0, 0.3, 0); add('paint', rbox(1.16, 0.4, 0.92, 0.14), 0, 0.6, 0.78); add('paint', rbox(1.0, 0.22, 0.5, 0.09), 0, 0.86, 0.76); add('paint', rbox(1.16, 0.46, 1.1, 0.12), 0, 0.62, -0.68); add('paint', rbox(1.12, 0.12, 0.9, 0.04), 0, 0.42, 0.08);
    mirror(s => { add('roof', rbox(0.03, 0.09, 0.95, 0.012, 1), s * 0.585, 0.64, -0.68); add('roof', rbox(0.03, 0.07, 0.7, 0.012, 1), s * 0.585, 0.64, 0.8); for (const z of [0.76, -0.76]) add('trim', new THREE.TorusGeometry(0.33, 0.05, 6, 16, Math.PI), s * 0.57, 0.3, z, 0, Math.PI / 2);
      add('chrome', new THREE.TorusGeometry(0.13, 0.028, 6, 18), s * 0.6, 0.72, -0.62, 0, Math.PI / 2); bits('#f0c419', new THREE.TorusGeometry(0.075, 0.04, 6, 14), s * 0.6, 0.72, -0.62, 0, Math.PI / 2); });
    add('seat', rbox(0.62, 0.16, 0.52, 0.07), 0, 0.88, -0.32); add('seat', rbox(0.58, 0.3, 0.12, 0.055), 0, 1.04, -0.6, -0.15);
    rod('dark', [0, 0.85, 0.42], [0, 1.06, 0.26], 0.026); wheel(k, 'dark', 0, 1.08, 0.24, -0.7, 0.17);
    add('glass', rbox(0.84, 0.26, 0.03, 0.01, 1), 0, 1.07, 0.56, -0.25); mirror(s => rod('chrome', [s * 0.44, 0.92, 0.6], [s * 0.44, 1.21, 0.52], 0.022)); rod('chrome', [-0.44, 1.21, 0.52], [0.44, 1.21, 0.52], 0.022);
    // the ladder leans over the back, one warning light sits in front, and the bell is for show
    mirror(s => rod('roof', [s * 0.17, 0.98, -1.24], [s * 0.17, 1.42, -0.72], 0.028)); for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6; rod('roof', [-0.17, 0.98 + 0.44 * t, -1.24 + 0.52 * t], [0.17, 0.98 + 0.44 * t, -1.24 + 0.52 * t], 0.018); } mirror(s => rod('chrome', [s * 0.17, 0.82, -0.8], [s * 0.17, 1.36, -0.78], 0.022));
    bits('#3fa9f5', new THREE.SphereGeometry(0.1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0, 1.0, 0.86, 0, 0, 0, 1, 1.3, 1); add('chrome', cyl(0.115, 0.05, 14), 0, 0.98, 0.86); bits('#f0c419', new THREE.CylinderGeometry(0.035, 0.095, 0.13, 12), 0.36, 1.03, 0.8);
    add('chrome', rbox(1.2, 0.12, 0.12, 0.05), 0, 0.42, 1.24); add('chrome', rbox(1.16, 0.12, 0.1, 0.045), 0, 0.42, -1.26); for (const y of [0.56, 0.62, 0.68]) add('chrome', rbox(0.44, 0.025, 0.03, 0.01, 1), 0, y, 1.245);
    lamps(k, 0.4, 0.64, 1.215, 0.42, 0.68, -1.24, 0.12);
  },
  // a motorcycle with a sidecar, and a perch where the falcon would sit
  sidecar(k) {
    const { THREE, add, bits, rbox, cyl, rod, mirror } = k, X = 0.44, zf = 0.78, zr = -0.74;
    // front end: this part turns
    mirror(s => { rod('@chrome', [X + s * 0.1, 0.34, zf], [X + s * 0.1, 1.0, zf - 0.02], 0.028); add('@seat', cyl(0.036, 0.15, 10), X + s * 0.34, 1.12, zf - 0.24, 0, s * 0.3, Math.PI / 2); rod('@chrome', [X, 1.04, zf - 0.08], [X + s * 0.3, 1.12, zf - 0.22], 0.02); rod('@chrome', [X + s * 0.27, 1.12, zf - 0.2], [X + s * 0.31, 1.27, zf - 0.18], 0.01); add('@chrome', rbox(0.13, 0.08, 0.025, 0.01, 2), X + s * 0.32, 1.3, zf - 0.18); });
    add('@paint', new THREE.TorusGeometry(0.4, 0.05, 6, 16, 2), X, 0.34, zf, 0, Math.PI / 2, 0, 1, 1, 1.5); add('@head', new THREE.SphereGeometry(0.115, 14, 10), X, 0.92, zf + 0.1, 0, 0, 0, 1, 1, 0.65); add('@chrome', new THREE.SphereGeometry(0.125, 14, 10), X, 0.92, zf + 0.05, 0, 0, 0, 1, 1, 0.8);
    // the bike
    rod('dark', [X, 0.95, zf - 0.12], [X, 0.42, 0.3], 0.035); rod('dark', [X, 0.42, 0.3], [X, 0.34, -0.3], 0.035); mirror(s => { rod('dark', [X + s * 0.1, 0.36, -0.2], [X + s * 0.1, 0.34, zr], 0.028); rod('chrome', [X + s * 0.12, 0.34, zr], [X + s * 0.12, 0.72, zr + 0.14], 0.026); });
    add('paint', new THREE.SphereGeometry(0.2, 16, 10), X, 0.86, 0.3, 0.12, 0, 0, 0.85, 0.75, 1.65); add('chrome', cyl(0.04, 0.03, 10), X, 1.0, 0.36); add('seat', rbox(0.3, 0.12, 0.66, 0.055), X, 0.8, -0.32); add('seat', rbox(0.26, 0.18, 0.09, 0.04), X, 0.92, -0.68, -0.3);
    add('paint', new THREE.TorusGeometry(0.4, 0.055, 6, 16, 2.2), X, 0.34, zr, 0.35, Math.PI / 2, 0, 1, 1, 1.6);
    bits('#8a8f99', rbox(0.26, 0.24, 0.36, 0.05, 2), X, 0.42, 0.04); for (const a of [0.5, -0.5]) { bits('#b9c4c9', cyl(0.085, 0.27, 10), X, 0.62, 0.05 + Math.sin(a) * 0.17, a); for (const t of [0.04, 0.09]) bits('#6d737c', cyl(0.105, 0.016, 10), X, 0.6 + t, 0.05 + Math.sin(a) * (0.17 + t), a); }
    rod('chrome', [X + 0.14, 0.4, 0.12], [X + 0.16, 0.28, -1.05], 0.04); rod('chrome', [X + 0.14, 0.52, 0.0], [X + 0.18, 0.38, -1.0], 0.034);
    // the sidecar: a rounded tub on a frame
    rod('dark', [X, 0.34, 0.24], [-0.5, 0.34, 0.24], 0.03); rod('dark', [X, 0.34, -0.34], [-0.8, 0.34, -0.34], 0.03);
    add('paint', rbox(0.62, 0.42, 1.24, 0.2), -0.4, 0.58, -0.22); add('paint', new THREE.SphereGeometry(0.31, 18, 12), -0.4, 0.57, 0.36, 0, 0, 0, 0.98, 0.66, 1.7); add('trim', rbox(0.02, 0.05, 1.1, 0.008, 1), -0.715, 0.6, -0.16);
    add('dark', rbox(0.5, 0.04, 0.66, 0.02, 2), -0.4, 0.785, -0.22); add('seat', rbox(0.46, 0.3, 0.12, 0.05), -0.4, 0.9, -0.56, -0.2); add('seat', rbox(0.46, 0.08, 0.34, 0.035), -0.4, 0.8, -0.34);
    add('glass', new THREE.CylinderGeometry(0.27, 0.31, 0.26, 14, 1, true, -1.25, 2.5), -0.4, 0.9, 0.0, -0.25, 0, 0, 1, 1, 0.8); add('paint', new THREE.TorusGeometry(0.4, 0.05, 6, 14, 2.4), -0.84, 0.34, -0.34, 0, Math.PI / 2, 0, 1, 1, 1.5);
    rod('chrome', [-0.4, 0.78, -0.74], [-0.4, 1.3, -0.74], 0.016); bits('#a8743a', cyl(0.035, 0.3, 8), -0.4, 1.31, -0.74, 0, 0, Math.PI / 2); mirror(s => bits('#ffd60a', new THREE.SphereGeometry(0.03, 8, 6), -0.4 + s * 0.16, 1.31, -0.74));
    add('head', new THREE.SphereGeometry(0.06, 12, 8), -0.4, 0.62, 0.87); add('tail', rbox(0.16, 0.1, 0.07, 0.03), X, 0.72, -1.1); add('tail', rbox(0.12, 0.08, 0.06, 0.03), -0.56, 0.62, -0.84); add('back', rbox(0.07, 0.07, 0.05, 0.02, 1), -0.3, 0.62, -0.84); add('dark', rbox(0.3, 0.05, 0.1, 0.02, 1), X, 0.66, -1.07);
  },
  // a garage-built helicopter that is happier on the road
  copter(k) {
    const { THREE, add, bits, rbox, cyl, rod, mirror } = k, zc = 0.72;
    add('paint', new THREE.SphereGeometry(0.72, 24, 9, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), 0, 0.98, zc, 0, 0, 0, 0.98, 0.86, 1.32); add('glass', new THREE.SphereGeometry(0.7, 24, 9, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.99, zc, 0, 0, 0, 0.98, 0.98, 1.3);
    add('trim', new THREE.TorusGeometry(0.71, 0.035, 6, 32), 0, 0.98, zc, Math.PI / 2, 0, 0, 0.99, 1.32, 1); mirror(s => add('dark', new THREE.TorusGeometry(0.7, 0.02, 6, 16, Math.PI), s * 0.02, 0.99, zc + s * 0.2, 0, 0, 0, 0.98, 0.98, 1));
    // a lawn chair, a stick, and whatever else was in the garage
    mirror(s => { rod('chrome', [s * 0.24, 0.7, zc - 0.1], [s * 0.24, 1.42, zc - 0.42], 0.018); rod('chrome', [s * 0.24, 0.98, zc + 0.3], [s * 0.24, 0.98, zc - 0.22], 0.016); }); for (let i = 0; i < 4; i++) { bits(i % 2 ? '#ffffff' : '#3f9c6b', rbox(0.46, 0.085, 0.02, 0.008, 1), 0, 1.04 + i * 0.1, zc - 0.25 - i * 0.045, -0.42); bits(i % 2 ? '#ffffff' : '#3f9c6b', rbox(0.46, 0.02, 0.1, 0.008, 1), 0, 0.98, zc - 0.14 + i * 0.12); }
    rod('dark', [0, 0.6, zc + 0.5], [0, 1.08, zc + 0.36], 0.022); bits('#d2161e', new THREE.SphereGeometry(0.045, 10, 8), 0, 1.1, zc + 0.355);
    // engine, mast, and tail
    bits('#8a8f99', rbox(0.56, 0.42, 0.5, 0.07, 3), 0, 1.02, -0.32); mirror(s => { for (const y of [0.92, 1.0, 1.08]) bits('#3c4048', rbox(0.03, 0.04, 0.4, 0.01, 1), s * 0.285, y, -0.32); rod('chrome', [s * 0.24, 0.86, -0.4], [s * 0.3, 0.74, -0.86], 0.04); });
    rod('chrome', [0, 1.2, -0.12], [0, 1.95, -0.02], 0.045); add('paint', new THREE.CylinderGeometry(0.1, 0.24, 1.5, 12), 0, 1.09, -1.12, -Math.PI / 2 + 0.06); add('paint', rbox(0.05, 0.5, 0.3, 0.02, 2), 0, 1.36, -1.78, -0.25); add('trim', rbox(0.62, 0.035, 0.18, 0.015, 1), 0, 1.16, -1.62);
    bits('#d9dde3', rbox(0.03, 0.52, 0.07, 0.01, 1), 0.09, 1.2, -1.78, 0.6); bits('#d9dde3', rbox(0.03, 0.52, 0.07, 0.01, 1), 0.09, 1.2, -1.78, 0.6 + Math.PI / 2); add('dark', cyl(0.04, 0.14, 8), 0.05, 1.2, -1.78, 0, 0, Math.PI / 2);
    for (const [z, r] of [[-0.86, 0.2], [-1.24, 0.165]]) bits('#aeb4ba', cyl(r, 0.09, 12), 0, 1.09 + (z + 1.12) * -0.06, z, -Math.PI / 2 + 0.06, 0, 0, 1.03, 1, 1.03);              // tape over the joints
    // the rotor
    add('#dark', cyl(0.1, 0.12, 10), 0, 1.97, 0); for (const a of [0, Math.PI]) { bits('#e8eaee', rbox(0.16, 0.025, 1.45, 0.01, 1), Math.sin(a) * 0.82, 2.0, Math.cos(a) * 0.82, 0, a, 0.05, 1, 1, 1, '#'); bits('#d2161e', rbox(0.165, 0.03, 0.18, 0.01, 1), Math.sin(a) * 1.48, 2.0, Math.cos(a) * 1.48, 0, a, 0.05, 1, 1, 1, '#'); }
    // a frame to carry the wheels
    mirror(s => { rod('chrome', [s * 0.5, 0.3, 1.0], [s * 0.5, 0.3, -0.95], 0.032); rod('chrome', [s * 0.5, 0.3, 0.6], [s * 0.4, 0.62, 0.66], 0.026); rod('chrome', [s * 0.5, 0.3, -0.5], [s * 0.24, 0.86, -0.3], 0.026); }); for (const z of [0.85, -0.75]) rod('dark', [-0.6, 0.27, z], [0.6, 0.27, z], 0.028);
    mirror(s => { add('head', new THREE.SphereGeometry(0.1, 14, 10), s * 0.3, 0.7, zc + 0.76, 0, 0, 0, 1, 1, 0.6); add('chrome', new THREE.TorusGeometry(0.1, 0.02, 6, 16), s * 0.3, 0.7, zc + 0.765); add('tail', rbox(0.14, 0.1, 0.06, 0.03), s * 0.36, 0.36, -0.94); add('back', rbox(0.06, 0.06, 0.05, 0.02, 1), s * 0.24, 0.36, -0.94); });
    rod('chrome', [-0.5, 0.3, -0.92], [0.5, 0.3, -0.92], 0.03);
  },
  // a bar on wheels: stools and pedals along both sides, and a roof with lights
  pedalbus(k) {
    const { THREE, add, bits, rbox, cyl, rod, mirror } = k, wood = '#a8743a', L = 2.25;
    add('dark', rbox(1.5, 0.16, 4.1, 0.05), 0, 0.42, 0); add('paint', rbox(1.94, 0.17, 0.9, 0.06), 0, 0.54, 1.78); add('paint', rbox(1.94, 0.17, 0.8, 0.06), 0, 0.54, -1.84); add('paint', rbox(1.2, 0.17, 3.0, 0.06), 0, 0.54, 0); add('paint', rbox(1.7, 0.46, 0.14, 0.06), 0, 0.82, 2.14); add('paint', rbox(1.8, 0.4, 0.12, 0.05), 0, 0.8, -2.16);
    add('roof', rbox(1.96, 0.1, 4.5, 0.045), 0, 2.16, 0); mirror(s => { add('paint', rbox(0.05, 0.16, 4.44, 0.02, 1), s * 0.97, 2.1, 0); for (const z of [2.02, 0.95, -0.95, -2.02]) rod('chrome', [s * 0.86, z > 1.5 || z < -1.5 ? 0.6 : 0.46, z], [s * 0.86, 2.14, z], 0.028); for (let i = 0; i < 8; i++) add('amber', new THREE.SphereGeometry(0.05, 8, 6), s * 0.97, 1.98 - 0.03 * (i % 2), -1.96 + i * 0.56); });
    add('paint', rbox(1.92, 0.16, 0.05, 0.02, 1), 0, 2.1, 2.22); add('paint', rbox(1.92, 0.16, 0.05, 0.02, 1), 0, 2.1, -2.22);
    // the bar, the stools, and the pedals
    add('trim', rbox(0.34, 0.52, 2.7, 0.04), 0, 0.88, -0.1); bits(wood, rbox(0.74, 0.07, 2.95, 0.03), 0, 1.17, -0.1); mirror(s => { rod('chrome', [s * 0.38, 1.13, -1.5], [s * 0.38, 1.13, 1.3], 0.018);
      for (let i = 0; i < 4; i++) { const z = -1.15 + i * 0.7; add('seat', cyl(0.16, 0.08, 14), s * 0.74, 1.0, z); rod('chrome', [s * 0.74, 0.52, z], [s * 0.74, 0.98, z], 0.024); rod('chrome', [s * 0.4, 0.62, z], [s * 0.54, 0.62, z], 0.016); add('dark', rbox(0.1, 0.03, 0.08, 0.01, 1), s * 0.55, 0.72, z + 0.08); add('dark', rbox(0.1, 0.03, 0.08, 0.01, 1), s * 0.5, 0.54, z - 0.08); add('dark', cyl(0.08, 0.03, 10), s * 0.4, 0.62, z, 0, 0, Math.PI / 2); } });
    for (const [x, z, c] of [[0.2, -0.9, '#e0a23a'], [-0.18, -0.2, '#e0a23a'], [0.16, 0.6, '#c9812a']]) { bits(c, cyl(0.055, 0.14, 10), x, 1.275, z); bits('#ffffff', cyl(0.058, 0.035, 10), x, 1.355, z); }
    bits('#bfe0ee', cyl(0.085, 0.18, 12), 0, 1.295, 1.12); bits('#3f9c6b', rbox(0.1, 0.09, 0.02, 0.005, 1), 0, 1.36, 1.12, 0.3, 0.4);                   // the tip jar
    // the driver's bench, the wheel, and a keg on the back
    add('seat', rbox(0.9, 0.13, 0.4, 0.055), 0, 0.98, 1.52); add('dark', rbox(0.8, 0.3, 0.3, 0.03, 2), 0, 0.78, 1.52); rod('dark', [0, 0.85, 2.08], [0, 1.2, 1.94], 0.026); wheel(k, 'dark', 0, 1.22, 1.93, -0.55, 0.18);
    bits('#b9c4c9', cyl(0.25, 0.62, 16), 0, 0.96, -1.82); for (const y of [0.76, 1.16]) bits('#8a8f99', cyl(0.265, 0.04, 16), 0, y, -1.82); rod('chrome', [0, 1.26, -1.82], [0, 1.44, -1.82], 0.03);
    add('chrome', rbox(1.9, 0.12, 0.1, 0.045), 0, 0.5, L - 0.02); add('chrome', rbox(1.9, 0.12, 0.1, 0.045), 0, 0.5, -L + 0.02); lamps(k, 0.62, 0.84, 2.2, 0.68, 0.82, -2.21, 0.12);
  },
  // an army tank, street version
  tank(k) {
    const { THREE, add, bits, rbox, cyl, rod, mirror } = k;
    const side = (pts, wide) => { const sh = new THREE.Shape(); pts.forEach((p, i) => i ? sh.lineTo(-p[0], p[1]) : sh.moveTo(-p[0], p[1])); const g = new THREE.ExtrudeGeometry(sh, { depth: wide, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 1, curveSegments: 1 }); g.translate(0, 0, -wide / 2); g.rotateY(Math.PI / 2); return g; };
    add('paint', side([[-2.18, 0.5], [-2.22, 0.98], [1.1, 1.06], [2.2, 0.68], [2.0, 0.34], [-1.95, 0.34]], 1.24));
    // treads: a belt with plates, and road wheels between the two that really turn
    const loop = []; const H = 0.36, A = 1.72; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI; loop.push([A + Math.cos(a) * H, H + 0.03 + Math.sin(a) * H]); } for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 + i / 8 * Math.PI; loop.push([-A + Math.cos(a) * H, H + 0.03 + Math.sin(a) * H]); }
    mirror(s => { add('dark', side(loop, 0.32), s * 0.86, 0, 0); for (let i = 0; i < 13; i++) { bits('#3b3f46', rbox(0.42, 0.04, 0.12, 0.01, 1), s * 0.86, 0.03 + 2 * H, -A + i * A / 6); bits('#3b3f46', rbox(0.42, 0.04, 0.12, 0.01, 1), s * 0.86, 0.03, -A + i * A / 6); } for (const [e, d] of [[A, 1], [-A, -1]]) for (const a of [-1.05, -0.5, 0, 0.5, 1.05]) bits('#3b3f46', rbox(0.42, 0.12, 0.05, 0.01, 1), s * 0.86, H + 0.03 + Math.sin(a) * (H + 0.02), e + d * Math.cos(a) * (H + 0.02), -d * a);
      for (const z of [-0.38, 0.38]) { bits('#24252b', cyl(0.29, 0.43, 18), s * 0.86, 0.33, z, 0, 0, Math.PI / 2); add('trim', cyl(0.18, 0.46, 14), s * 0.86, 0.33, z, 0, 0, Math.PI / 2); } for (const z of [A, -A]) add('trim', cyl(0.15, 0.44, 8), s * 0.86, H + 0.03, z, 0, 0, Math.PI / 2);
      add('paint', rbox(0.5, 0.05, 4.1, 0.02, 2), s * 0.85, 0.92, -0.06); add('paint', rbox(0.5, 0.04, 0.34, 0.015, 1), s * 0.85, 0.85, 2.1, 0.45); });
    // the turret points forward and stays there
    add('paint', new THREE.CylinderGeometry(0.58, 0.76, 0.42, 14), 0, 1.27, -0.3, 0, 0, 0, 1, 1, 1.18); add('paint', rbox(0.62, 0.3, 0.44, 0.08), 0, 1.27, 0.46); rod('paint', [0, 1.28, 0.6], [0, 1.36, 2.2], 0.075); rod('dark', [0, 1.348, 1.96], [0, 1.362, 2.26], 0.1); rod('trim', [0, 1.29, 0.68], [0, 1.31, 1.15], 0.1);
    add('trim', cyl(0.24, 0.08, 14), 0.22, 1.52, -0.42); add('dark', rbox(0.22, 0.03, 0.05, 0.01, 1), 0.22, 1.57, -0.42); add('trim', cyl(0.16, 0.06, 12), -0.28, 1.5, -0.2); rod('dark', [-0.42, 1.44, -0.85], [-0.5, 2.0, -1.0], 0.01); bits('#d2161e', new THREE.ConeGeometry(0.05, 0.16, 4), -0.5, 1.98, -1.07, -Math.PI / 2);
    // a crate of spare parts, a spare can, and vents on the back
    bits('#a8743a', rbox(0.5, 0.24, 0.34, 0.03, 2), -0.3, 1.14, -1.65); bits('#3f7d5a', rbox(0.18, 0.32, 0.34, 0.04, 2), 0.42, 1.18, -1.65); for (let i = 0; i < 4; i++) add('dark', rbox(0.8, 0.02, 0.05, 0.006, 1), 0, 1.06, -1.38 + i * 0.1); mirror(s => rod('dark', [s * 0.42, 0.62, -2.0], [s * 0.42, 0.6, -2.34], 0.06));
    mirror(s => { add('head', new THREE.SphereGeometry(0.1, 14, 10), s * 0.5, 0.98, 1.72, 0, 0, 0, 1, 1, 0.65); add('chrome', new THREE.TorusGeometry(0.1, 0.022, 6, 16), s * 0.5, 0.98, 1.73); add('dark', rbox(0.16, 0.14, 0.1, 0.03, 2), s * 0.5, 0.94, 1.66); add('tail', rbox(0.16, 0.1, 0.06, 0.03), s * 0.55, 0.84, -2.26); add('back', rbox(0.07, 0.07, 0.05, 0.02, 1), s * 0.55, 0.72, -2.26); });
  },
};

// Extra parts for cars that do have a body and a cabin: at(z) says how far out the wall is at a height above the sill.
export const EXTRAS = {
  // an ice cream truck: serving windows with awnings, sprinkles, and a cone on the roof
  treats(k, { roofY, belt, wall }) {
    const { THREE, add, bits, rbox, rod, mirror } = k, C = ['#ff5fa8', '#3fa9f5', '#ffd60a', '#58c93f', '#b86bff'];
    mirror(s => { const y = belt + 0.42, z = -0.7, x = wall(z, 0.42); add('dark', rbox(0.03, 0.46, 1.25, 0.012, 1), s * x, y, z); add('chrome', rbox(0.16, 0.035, 1.35, 0.012, 1), s * (x + 0.07), y - 0.25, z);
      for (let i = 0; i < 7; i++) bits(i % 2 ? '#ffffff' : '#ff5fa8', rbox(0.34, 0.03, 0.2, 0.01, 1), s * (x + 0.13), y + 0.27, z - 0.6 + i * 0.2, 0, 0, s * -0.42);
      for (let i = 0; i < 22; i++) { const h = Math.sin(i * 12.9) * 0.5 + 0.5, zz = -2.0 + (i + 0.5) / 22 * 4.0, yy = belt - 0.36 + h * 0.24; bits(C[i % 5], rbox(0.02, 0.04, 0.13, 0.008, 1), s * (k.side(zz) + 0.002), yy, zz, i * 1.7); } });
    // the cone lies on its side, so the driver can still see the road
    bits('#e0a55a', new THREE.ConeGeometry(0.19, 0.6, 16), 0, roofY + 0.2, -0.2, -Math.PI / 2); bits('#fff3f8', new THREE.SphereGeometry(0.23, 16, 12), 0, roofY + 0.2, 0.18); bits('#ff8fc0', new THREE.SphereGeometry(0.19, 16, 12), 0, roofY + 0.2, 0.42); bits('#d2161e', new THREE.SphereGeometry(0.06, 10, 8), 0, roofY + 0.2, 0.63);
    for (const [x, z] of [[0.2, 0.3], [-0.2, 0.3], [0.2, -0.25], [-0.2, -0.25]]) rod('chrome', [x, roofY - 0.06, z], [x * 0.5, roofY + 0.1, z], 0.018);
  },
  // a motor home: stripes, an awning rolled up on one side, a roof unit, and a ladder up the back
  camper(k, { roofY, belt, wall, len }) {
    const { THREE, add, bits, rbox, cyl, rod, mirror } = k;
    mirror(s => { for (const [y, h, key] of [[belt - 0.14, 0.1, 'trim'], [belt - 0.27, 0.05, 'seat']]) for (const [z, l] of [[0, 2.5]]) add(key, rbox(0.016, h, l, 0.006, 1), s * (k.side(z) + 0.002), y, z); });
    { const x = wall(-0.6, 0.8); add('roof', cyl(0.07, 2.3, 10), -x - 0.05, roofY - 0.14, -0.6, Math.PI / 2); bits('#d98a3a', cyl(0.075, 1.9, 10), -x - 0.05, roofY - 0.14, -0.6, Math.PI / 2); }
    { const x = wall(0.35, 0.3); add('trim', rbox(0.02, 1.35, 0.62, 0.01, 1), -x - 0.012, belt + 0.02, 0.4); add('chrome', rbox(0.04, 0.05, 0.1, 0.012, 1), -x - 0.03, belt - 0.02, 0.18); }        // the door is on the curb side
    add('roof', rbox(0.8, 0.2, 0.9, 0.07), 0, roofY + 0.1, -0.7); for (let i = 0; i < 4; i++) add('dark', rbox(0.6, 0.02, 0.05, 0.006, 1), 0, roofY + 0.205, -0.95 + i * 0.15); add('trim', rbox(0.34, 0.06, 0.34, 0.02, 1), 0, roofY + 0.02, 0.7); rod('dark', [0.5, roofY, -1.9], [0.5, roofY + 0.42, -1.96], 0.01);
    mirror(s => rod('chrome', [0.66 + s * 0.13, belt + 0.12, -len - 0.07], [0.66 + s * 0.13, roofY + 0.05, -len - 0.07], 0.016)); for (let i = 0; i < 5; i++) rod('chrome', [0.53, belt + 0.2 + i * 0.18, -len - 0.07], [0.79, belt + 0.2 + i * 0.18, -len - 0.07], 0.014);
    for (const x of [-0.5, 0, 0.5]) add('amber', rbox(0.1, 0.04, 0.05, 0.015, 1), x, roofY - 0.02, 1.95);
  },
  // a 1950s classic: fins, a chrome spear down each side, and a chrome grille
  classic(k, { belt, len }) {
    const { THREE, add, rbox, mirror, top } = k;
    const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.lineTo(1.25, 0); fin.lineTo(1.32, 0.2); fin.quadraticCurveTo(0.7, 0.16, 0, 0);
    mirror(s => { const g = new THREE.ExtrudeGeometry(fin, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 1, curveSegments: 6 }); g.translate(0, 0, -0.025); g.rotateY(Math.PI / 2); add('paint', g, s * 0.74, belt - 0.07, -len + 1.42); add('tail', new THREE.SphereGeometry(0.07, 12, 8), s * 0.74, belt + 0.04, -len + 0.1, 0, 0, 0, 0.8, 1.2, 0.9);
      add('chrome', rbox(0.016, 0.04, 1.62, 0.006, 1), s * (k.side(0) + 0.002), belt - 0.27, 0); });
    add('chrome', rbox(0.05, 0.05, 0.5, 0.02), 0, top(1.7) + 0.05, 1.75);
  },
};
