import * as THREE from 'three';
import * as core from './core.js';
import { makeLook } from './look.js';
import { buildWorld } from './world.js';
import { buildTown } from './buildings.js';
import { buildProps } from './props.js';
import { buildScenery } from './scenery.js';
import { makeCar } from './car.js';
import { makePlay } from './play.js';
import { event } from './holidays.js';

if (core.software || new URLSearchParams(location.search).has('nocard')) { // stop before building anything, so a slow computer never locks up
  window.loading?.done();
  const box = document.createElement('div'); box.setAttribute('role', 'alert');
  box.style.cssText = 'position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(560px,calc(100% - 32px));height:fit-content;max-height:100%;overflow:auto;padding:28px;background:#fff;color:#111;border:4px solid #111;box-shadow:6px 6px 0 #111;font:18px/1.5 "Libre Franklin",system-ui,sans-serif';
  box.innerHTML = `<h1 style="margin:0 0 12px;font-size:28px;line-height:1.15">Your browser is not using your graphics card</h1><p>The driving game needs it. Without it, the game can slow your whole computer to a crawl, so it has not started.</p><p><b>To fix it:</b> open your browser settings, search for "graphics acceleration" or "hardware acceleration," turn it on, and restart the browser.</p><p><a href="../#trivia" style="color:#b3121a;font-weight:700">Play the regular trivia instead</a></p>`;
  document.body.append(box); await new Promise(() => {});
}
// each stage names itself on the loading screen and lets that paint before the next one starts
const stage = (part, words) => new Promise(go => { window.loading?.to(part, words); const t = setTimeout(go, 120); requestAnimationFrame(() => setTimeout(() => { clearTimeout(t); go(); })); });
addEventListener('unhandledrejection', () => { if (!window.game) window.loading?.fail(); });
await stage(.47, 'Mixing the paint...');
const city = makeCity(SPOTS), solids = core.makeSolids(), scene = new THREE.Scene();
const ctx = { THREE, scene, city, solids, ...core, rnd: core.random(7), el: document.getElementById('game') };
const look = ctx.look = makeLook(ctx);        // renderer, sky, sun, shadows, tex(), mat(), HUD
const play = ctx.play = makePlay(ctx);         // events, wallet, saved game
await stage(.52, 'Paving the streets...');
const world = ctx.world = buildWorld(ctx);    // ground, streets, sidewalks, trees
await stage(.64, 'Building the houses...');
const town = ctx.town = buildTown(ctx);       // houses and shops
await stage(.74, 'Putting out the mailboxes...');
const props = ctx.props = buildProps(ctx);    // things to smash
await stage(.79, 'Putting up the fences...');
const scenery = ctx.scenery = buildScenery(ctx); // fences, paving, fields, dock gear, shore plants, skyline
await stage(.84, 'Warming up the wagon...');
const car = ctx.car = makeCar(ctx);           // car, controls, chase camera
await window.questionFiles; // the systems below read the question files (see index.html)
const systems = [];
for (const [name, file, build] of [['music', './music.js', 'buildMusic'], ['trivia', './trivia.js', 'buildTrivia'], ['traffic', './traffic.js', 'buildTraffic'], ['cops', './cops.js', 'buildCops'], ['missions', './missions.js', 'buildMissions'], ['collect', './collect.js', 'buildCollect'], ['extras', './extras.js', 'buildExtras'], ['feel', './feel.js', 'buildFeel'], ['damage', './damage.js', 'buildDamage'], ['races', './races.js', 'buildRaces'], ['items', './items.js', 'buildItems'], ['life', './life.js', 'buildLife'], ['sky', './sky.js', 'buildSky'], ['boats', './boats.js', 'buildBoats'], ['friends', './friends.js', 'buildFriends'], ['chases', './chases.js', 'buildChases'], ['cup', './cup.js', 'buildCup'], ['hotseat', './hotseat.js', 'buildHotseat'], ...(event ? [['holiday', './holiday-event.js', 'buildHoliday']] : []), ['first', './first.js', 'buildFirst'], ['next', './next.js', 'buildNext'], ['menu', './menu.js', 'buildMenu'], ['trophies', './trophies.js', 'buildTrophies']]) {
  await stage(Math.min(.96, .86 + systems.length * .015), systems.length < 2 ? 'Writing the questions...' : systems.length < 4 ? 'Waking up the neighbors...' : 'Hiding the tapes...');
  try { systems.push(ctx[name] = (await import(file))[build](ctx)); } catch (e) { console.warn(name + ' is not running:', e.message); }
}
look.hud.coins(play.save.coins);
window.game = ctx;
let last = performance.now(), paused = false, frames = 0;
const begun = new Set([car, look]); // the first turn of a system costs more than the rest, so when a drive begins they join in over a few frames
// The car has been put somewhere new behind the menu: make the land, buildings, and fences there in small pieces, let the picture catch up, and have every system join in one after another.
ctx.settle = async () => { const s = car.state, wait = ms => new Promise(ok => setTimeout(ok, ms)); await wait(40); for (const part of [world, town, scenery]) await part.ready?.(s.x, s.z); await wait(90); begun.clear(); begun.add(car); begun.add(look); };
const step = now => {
  requestAnimationFrame(step);
  const dt = Math.min(.05, (now - last) / 1000) * (ctx.feel?.pace(now) ?? 1); last = now; // feel.js holds time for a blink on a big hit
  if (paused) return;
  const t0 = performance.now(); let full = false;
  for (const part of look.hud.paused ? [car, look] : [car, world, town, props, scenery, ...systems, look]) { if (!begun.has(part)) { if (full) continue; begun.add(part); full = performance.now() - t0 > 8; } part.update?.(dt, car.state); }
  look.render(car.camera);
  if (frames < 3 && ++frames === 2) window.loading?.done(); // the town is on screen
};
document.addEventListener('visibilitychange', () => { paused = document.hidden; last = performance.now(); });
requestAnimationFrame(step);
