import * as THREE from 'three';
import * as core from './core.js';
import { makeLook } from './look.js';
import { buildWorld } from './world.js';
import { buildTown } from './buildings.js';
import { buildProps } from './props.js';
import { makeCar } from './car.js';
import { makePlay } from './play.js';

const city = makeCity(SPOTS), solids = core.makeSolids(), scene = new THREE.Scene();
const ctx = { THREE, scene, city, solids, ...core, rnd: core.random(7), el: document.getElementById('game') };
const look = ctx.look = makeLook(ctx);        // renderer, sky, sun, shadows, tex(), mat(), HUD
const play = ctx.play = makePlay(ctx);         // events, wallet, saved game
const world = ctx.world = buildWorld(ctx);    // ground, streets, sidewalks, trees
const town = ctx.town = buildTown(ctx);       // houses and shops
const props = ctx.props = buildProps(ctx);    // things to smash
const car = ctx.car = makeCar(ctx);           // car, controls, chase camera
const systems = [];
for (const [name, file, build] of [['music', './music.js', 'buildMusic'], ['trivia', './trivia.js', 'buildTrivia'], ['traffic', './traffic.js', 'buildTraffic'], ['cops', './cops.js', 'buildCops'], ['missions', './missions.js', 'buildMissions'], ['collect', './collect.js', 'buildCollect'], ['menu', './menu.js', 'buildMenu']]) {
  try { systems.push(ctx[name] = (await import(file))[build](ctx)); } catch (e) { console.warn(name + ' is not running:', e.message); }
}
look.hud.coins(play.save.coins);
window.game = ctx;
let last = performance.now(), paused = false;
const step = now => {
  requestAnimationFrame(step);
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (paused) return;
  for (const part of look.hud.paused ? [car, look] : [car, world, town, props, ...systems, look]) part.update?.(dt, car.state);
  look.render(car.camera);
};
document.addEventListener('visibilitychange', () => { paused = document.hidden; last = performance.now(); });
requestAnimationFrame(step);
