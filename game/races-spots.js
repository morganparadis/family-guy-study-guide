// Where the stunt ramps stand. props.js adds these to its own ramps, so they are real ground the car drives up.
import { RAMPS } from './races-data.js';
import { pierOf } from './races-course.js';
export const stuntRamps = net => { const out = [], p = net ? pierOf(net) : null; for (const r of RAMPS) { if (r.pier) { if (p) out.push({ id: r.id, name: r.name, x: p.lip.x, z: p.lip.z, heading: p.heading, tx: Math.sin(p.heading), tz: Math.cos(p.heading), pier: p }); } else if (net?.surfaceAt?.(r.x, r.z) === 'grass') out.push({ id: r.id, name: r.name, x: r.x, z: r.z, heading: r.h, tx: Math.sin(r.h), tz: Math.cos(r.h) }); } return out; };
