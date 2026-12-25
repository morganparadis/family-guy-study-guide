// The rounds only the story missions use: a place found from a clue, a careful load, a race against a truck, and following at a distance.
// storyModes(kit) gets the mission engine's own tools from missions.js and returns { stopAt, near, clueHunt, careful, race, shadow }.
// Each round is an async function like the ones in missions.js. r.tick, when set, runs every frame while the mission is on.
import { NAMES } from './buildings-names.js';
import { STORY_TEXT as S } from './missions-story-data.js';

const HINT = 50, SHAKE = 15, GAP = [13, 85]; // seconds before a clue gives in; m/s2 a fragile load puts up with, felt over a third of a second so that a tap on the brake costs nothing; meters to keep behind a truck

export const storyModes = kit => {
  const { ctx, fx, H, car, net, play, say, until, guide, unguide, route, need, arch, card, far, mouth } = kit;
  const name = slug => { const n = NAMES[slug] || kit.placeName(slug) || slug; return /^The /.test(n) ? 'the ' + n.slice(4) : n; };
  const lot = slug => net.named[slug];
  // where a car can stop at a place: the street end of its driveway
  const stopAt = slug => mouth(lot(slug));
  // the street in front of a place, facing the way the car is going
  const near = slug => { const l = lot(slug), road = net.roads.find(q => q.id === l.road), p = net.at(road, l.s), way = (p.x - car.x) * p.tx + (p.z - car.z) * p.tz >= 0 ? 1 : -1; return { x: p.x, z: p.z, heading: Math.atan2(p.tx * way, p.tz * way) }; };
  const length = p => { let d = 0; for (let k = 1; k < p.length; k++) d += Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]); return d; };
  const along = (p, m) => { let k = 1; for (; k < p.length; k++) { const d = Math.hypot(p[k][0] - p[k - 1][0], p[k][1] - p[k - 1][1]); if (m <= d || k === p.length - 1) { const f = d ? Math.min(1, m / d) : 0, a = p[k - 1], b = p[k]; return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, heading: Math.atan2(b[0] - a[0], b[1] - a[1]), k }; } m -= d; } return { x: p[0][0], z: p[0][1], heading: car.heading, k: 1 }; };

  // find a place from its clue: no route and no pin until the hint, only a meter that fills on the way there
  const clueHunt = async (r, round, at) => {
    const from = Math.max(120, far(at, car)); let t = 0, shown = false;
    H.step(round.clue); r.live = true;
    await until(r, dt => {
      const d = far(at, car); t += dt; H.meter(S.warm, 1 - Math.min(1, d / from));
      if (!shown && t > HINT) { shown = true; say(S.hint, 2600); guide(r, at.x, at.z, '#fff'); }
      return d < 34;
    });
    H.meter(null); say(S.found, 1600);
  };

  // a truck a little way ahead of the car, on the car's own way to a place
  const truckTo = (r, to, words, ahead, speed) => {
    const f = near(to), path = route(car.x, car.z, f.x, f.z, car.heading), a = along(path, Math.min(ahead, length(path) * .4)), way = [[a.x, a.z], ...path.slice(a.k)];
    ctx.traffic?.clearAt?.(a.x, a.z, 9);
    const v = fx.van(a.x, a.z, a.heading, words, -1); fx.drive(v, way.length > 1 ? way : [[a.x, a.z], [f.x, f.z]], speed, 1.5); return v;
  };
  const left = v => v.len ? Math.max(0, v.len[v.len.length - 1] - v.s) : 0;
  // one arch part of the way along the drive to a place
  const midway = (r, at, share) => { const path = route(car.x, car.z, at.x, at.z, car.heading), p = along(path, Math.max(70, Math.min(length(path) - 60, length(path) * share))); return arch(r, need(r, { level: 3, short: true }), p, 45); };

  return {
    stopAt, near, name, clueHunt, sign: slug => NAMES[slug] || kit.placeName(slug),

    async careful(r, round) {
      const to = stopAt(round.to), drop = fx.add(fx.beacon(to.x, to.z, 4.2, '#fff', 'Drop off', -1)); const span = far(to, car); let whole = 1, v0 = car.speed, h0 = car.heading, rest = 0, felt = 0;
      const show = () => H.meter(round.thing, whole, whole > .5 ? '#58c93f' : whole > .25 ? '#ffd60a' : '#ff8a7a');
      const go = () => { guide(r, to.x, to.z, '#fff'); H.step(S.careful(name(round.to))); r.live = true; };
      r.knock = false; go(); show();
      r.tick = dt => { // how hard the load is being thrown about: braking, cornering, and bumps
        const dv = (car.speed - v0) / dt, turn = Math.atan2(Math.sin(car.heading - h0), Math.cos(car.heading - h0)) / dt, pull = Math.hypot(Math.min(0, dv), car.speed * turn); v0 = car.speed; h0 = car.heading; rest -= dt;
        if (ctx.car.state.frozen || dt <= 0) return; felt += (Math.min(30, pull) - felt) * (1 - Math.exp(-dt / .3));
        let hurt = felt > SHAKE ? Math.min(.35, (felt - SHAKE) / 25) * dt : 0; if (r.knock) { r.knock = false; if (rest <= 0) { hurt += .22; rest = 1.5; } }
        if (!hurt) return; whole -= hurt; if (hurt > .1) say(S.cracked(round.thing), 1200); show(); if (whole <= 0) { r.tick = null; kit.fail(r, 'broken'); }
      };
      await until(r, () => far(to, car) < Math.max(150, span * .6) || (whole < .6 && rest <= 0));
      const res = await midway(r, to, .3); if (res.right) { whole = Math.min(1, whole + .4); say(S.fixed, 1400); } show(); go();
      await until(r, () => far(to, car) < 5.5 && Math.abs(car.speed) < 4);
      r.tick = null; r.live = false; fx.remove(drop); unguide(r); H.meter(null); return res;
    },

    async race(r, round) {
      const to = stopAt(round.to), ring = fx.add(fx.beacon(to.x, to.z, 5, '#ffd60a', 'Finish', -1)), whole = Math.max(100, far(to, car));
      const truck = truckTo(r, round.to, round.truck, 16, 10.5), go = () => { guide(r, to.x, to.z); H.step(S.race(name(round.to))); r.live = true; };
      go();
      r.tick = dt => { if (r.held) truck.wait = Math.max(truck.wait || 0, .1); const m = left(truck); H.meter(`Truck: ${Math.round(m)} m to go`, 1 - m / (truck.len[truck.len.length - 1] || 1), '#ffb35c'); if (truck.parked) { r.tick = null; kit.fail(r, 'beaten'); } };
      await until(r, () => far(to, car) < whole * .8);
      const res = await midway(r, to, .4);
      if (res.right) { truck.wait = 10; say(S.stalled, 1600); } else { truck.top *= 1.06; say(S.hurried, 1600); }
      go(); await until(r, () => far(to, car) < 7);
      r.tick = null; r.live = false; fx.remove(ring); fx.remove(truck); unguide(r); H.meter(null); say(S.ahead, 1500); return res;
    },

    async shadow(r, round) {
      const truck = truckTo(r, round.to, round.truck, 45, 11), pin = { x: truck.x, z: truck.z, color: '#ffb35c', shape: 'ring', edge: true }; let heat = 0, lost = 0, t = 0, label = '';
      play.pins.set('mission-target', pin); H.step(S.shadow); r.live = true;
      await until(r, dt => {
        const d = far(truck, car); t += dt; pin.x = truck.x; pin.z = truck.z;
        if (truck.parked) label = S.parkedUp; else if (t > 6 && d < GAP[0]) { heat += dt / 3.5; label = S.close; } else if (d > GAP[1]) { lost += dt; label = S.wide; } else { label = S.good; heat = Math.max(0, heat - dt * .12); lost = Math.max(0, lost - dt * .5); }
        H.meter(label, truck.parked ? 1 : label === S.wide ? 1 - lost / 14 : Math.max(.04, heat), label === S.good || truck.parked ? '#58c93f' : '#ff8a7a');
        if (heat >= 1) kit.fail(r, 'spotted'); else if (lost > 14 && !truck.parked) kit.fail(r, 'lostIt');
        return truck.parked && d < 45;
      });
      unguide(r); H.meter(null); const res = await card(r, need(r, { level: round.level })); fx.remove(truck); return res;
    },
  };
};
