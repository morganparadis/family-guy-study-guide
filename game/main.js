import * as THREE from 'three';
import * as core from './core.js';
import { makeLook } from './look.js';
import { buildWorld } from './world.js';
import { buildTown } from './buildings.js';
import { buildProps } from './props.js';
import { makeCar } from './car.js';
import { makePlay } from './play.js';

if (core.software || new URLSearchParams(location.search).has('nocard')) { // stop before building anything, so a slow computer never locks up
  const box = document.createElement('div'); box.setAttribute('role', 'alert');
  box.style.cssText = 'position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(560px,calc(100% - 32px));height:fit-content;max-height:100%;overflow:auto;padding:28px;background:#fff;color:#111;border:4px solid #111;box-shadow:6px 6px 0 #111;font:18px/1.5 "Libre Franklin",system-ui,sans-serif';
  box.innerHTML = `<h1 style="margin:0 0 12px;font-size:28px;line-height:1.15">Your browser is not using your graphics card</h1><p>The driving game needs it. Without it, the game can slow your whole computer to a crawl, so it has not started.</p><p><b>To fix it:</b> open your browser settings, search for "graphics acceleration" or "hardware acceleration," turn it on, and restart the browser.</p><p><a href="../#trivia" style="color:#b3121a;font-weight:700">Play the regular trivia instead</a></p>`;
  document.body.append(box); await new Promise(() => {});
}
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
