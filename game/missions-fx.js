// What a mission shows: glowing spots, answer rings, yard signs, answer vans, roof crates, the drone, and the mission HUD.
// All original shapes. Everything a running mission adds goes through add(), so clear() leaves nothing behind.
export const COLORS = ['#d2161e', '#ffd60a', '#1d4ed8', '#15803d'], INKS = ['#fff', '#111', '#fff', '#fff'], LETTERS = 'ABCD'; // the same letters and colors as the arches in trivia-card.js
const FONT = '"Lilita One","Arial Black",Impact,system-ui,sans-serif';

const CSS = `
.mis{position:absolute;inset:0;pointer-events:none;z-index:6;font-family:${FONT};color:#111}
.hud.mis-top{z-index:8;padding:0}
.mis [hidden],.mis-panel[hidden]{display:none!important}
.mis-panel{position:absolute;left:max(env(safe-area-inset-left),calc(var(--u)*.8));top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*4.9 + 40px);width:calc(var(--u)*15.2);padding:calc(var(--u)*.5) calc(var(--u)*.7);background:#fff;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.9);box-shadow:0 calc(var(--u)*.3) 0 #111}
.mis-title{font-size:calc(var(--u)*1.25);line-height:1.1;color:#d2161e}
.mis-row{display:flex;align-items:center;gap:calc(var(--u)*.6);margin-top:calc(var(--u)*.2)}
.mis-clock{font-size:calc(var(--u)*2.5);line-height:1;min-width:4.2ch;font-variant-numeric:tabular-nums}
.mis-clock.low{color:#d2161e}.mis-clock.held{opacity:.45}
.mis-pips{display:flex;flex-wrap:wrap;gap:calc(var(--u)*.25)}
.mis-pips i{width:calc(var(--u)*1.15);height:calc(var(--u)*1.15);border:calc(var(--u)*.2) solid #111;border-radius:50%;background:#e6e6e6;display:grid;place-items:center;font:normal calc(var(--u)*.8)/1 ${FONT}}
.mis-pips i.r{background:#58c93f}.mis-pips i.w{background:#d2161e;color:#fff}.mis-pips i.now{background:#ffd60a;transform:scale(1.2)}
.mis-step{font-size:calc(var(--u)*1.15);line-height:1.15;margin-top:calc(var(--u)*.3)}
.mis-meter{position:relative;height:calc(var(--u)*1.7);margin-top:calc(var(--u)*.4);border:calc(var(--u)*.22) solid #111;border-radius:99px;background:#e6e6e6;overflow:hidden}
.mis-meter i{position:absolute;inset:0;background:#ffd60a;transform-origin:0 50%}
.mis-meter span{position:absolute;inset:0;display:grid;place-items:center;font-size:calc(var(--u)*1.05);line-height:1;text-shadow:0 0 .2em #fff,0 0 .2em #fff,0 0 .3em #fff}
.mis-q{position:absolute;left:50%;top:max(env(safe-area-inset-top),calc(var(--u)*.8));transform:translateX(-50%);width:min(52%,44rem);padding:calc(var(--u)*.6) calc(var(--u)*.9);background:#fff;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.9);box-shadow:0 calc(var(--u)*.3) 0 #111}
.mis-qt{font-size:calc(var(--u)*1.5);line-height:1.15}
.mis-opts{list-style:none;margin:calc(var(--u)*.45) 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--u)*.3)}
.mis-opts li{display:flex;align-items:center;gap:calc(var(--u)*.4);padding:calc(var(--u)*.2) calc(var(--u)*.5);border:calc(var(--u)*.2) solid #111;border-radius:calc(var(--u)*.6);font-size:calc(var(--u)*1.15);line-height:1.1;min-width:0;overflow-wrap:anywhere}
.mis-opts b{flex:none;display:grid;place-items:center;width:1.5em;height:1.5em;border-radius:50%;background:#fff;color:#111;border:2px solid #111;font-weight:400}
.mis-card{position:absolute;left:50%;bottom:calc(max(env(safe-area-inset-bottom),var(--u)*1.2) + var(--u)*1);transform:translateX(-50%);width:min(92%,36rem);padding:calc(var(--u)*.9) calc(var(--u)*1.2);background:#fff;border:calc(var(--u)*.34) solid #111;border-radius:calc(var(--u)*1.1);box-shadow:0 calc(var(--u)*.4) 0 #111;pointer-events:auto;text-align:center}
.mis-card h3,.mis-end h3{margin:0;font-weight:400;font-size:calc(var(--u)*2.2);line-height:1.05;color:#d2161e}
.mis-card small{display:block;font-size:calc(var(--u)*1.05);color:#555;margin-bottom:calc(var(--u)*.2)}
.mis-card p,.mis-end p{margin:calc(var(--u)*.5) 0 0;font:calc(var(--u)*1.25)/1.3 system-ui,sans-serif}
.mis-card ol{margin:calc(var(--u)*.5) 0 0;padding:0 0 0 1.4em;text-align:left;font:calc(var(--u)*1.15)/1.3 system-ui,sans-serif}
.mis-why.good h3{color:#1f8a12}
.mis-why .ans{font-family:${FONT};font-size:calc(var(--u)*1.45);line-height:1.15}
.mis-bar{height:calc(var(--u)*.5);margin-top:calc(var(--u)*.6);background:#e6e6e6;border-radius:99px;overflow:hidden}.mis-bar i{display:block;height:100%;background:#ffd60a;transform-origin:0 50%}
.mis-btns{display:flex;flex-wrap:wrap;justify-content:center;gap:calc(var(--u)*.7);margin-top:calc(var(--u)*.8)}
.mis button{font:calc(var(--u)*1.5)/1 ${FONT};min-height:44px;padding:calc(var(--u)*.5) calc(var(--u)*1.3)}
.mis button.alt{background:#fff}
.mis a{color:#0b57d0;pointer-events:auto}
.mis-end{position:absolute;inset:0;display:grid;place-items:center;background:rgba(17,17,17,.55);pointer-events:auto;padding:calc(var(--u)*1)}
.mis-sheet{width:min(100%,40rem);max-height:100%;overflow:auto;overscroll-behavior:contain;padding:calc(var(--u)*1.2);background:#fff;border:calc(var(--u)*.34) solid #111;border-radius:calc(var(--u)*1.2);box-shadow:0 calc(var(--u)*.5) 0 #111;text-align:center}
.mis-medal{display:inline-grid;place-items:center;width:calc(var(--u)*6);height:calc(var(--u)*6);margin:calc(var(--u)*.6) auto 0;border:calc(var(--u)*.34) solid #111;border-radius:50%;font-size:calc(var(--u)*1.2);line-height:1;background:#e6e6e6;box-shadow:0 calc(var(--u)*.3) 0 #111}
.mis-medal.m1{background:#d98a4b}.mis-medal.m2{background:#d9dde2}.mis-medal.m3{background:#ffd60a}
.mis-stats{display:flex;flex-wrap:wrap;justify-content:center;gap:calc(var(--u)*.5) calc(var(--u)*1.6);margin-top:calc(var(--u)*.7);font-size:calc(var(--u)*1.4)}
.mis-stats span b{font-weight:400;color:#d2161e}
.mis-missed{margin:calc(var(--u)*.8) 0 0;padding:0;list-style:none;text-align:left}
.mis-missed li{margin-top:calc(var(--u)*.5);padding:calc(var(--u)*.6) calc(var(--u)*.8);border:calc(var(--u)*.22) solid #111;border-radius:calc(var(--u)*.7);background:#fff8d6;font:calc(var(--u)*1.1)/1.3 system-ui,sans-serif}
.mis-missed li b{display:block;font:normal calc(var(--u)*1.25)/1.15 ${FONT}}
.mis-missed li em{font-style:normal;color:#a80f16}.mis-missed li strong{color:#1f8a12}
.mis-won{display:inline-block;margin-top:calc(var(--u)*.7);padding:calc(var(--u)*.35) calc(var(--u)*1.1);background:#ffd60a;border:calc(var(--u)*.25) solid #111;border-radius:99px;font-size:calc(var(--u)*1.7);line-height:1.1;box-shadow:0 calc(var(--u)*.25) 0 #111}
.mis-won small{display:block;font:700 calc(var(--u)*.9)/1.2 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em}
.mis-from{display:flex;align-items:center;gap:calc(var(--u)*.9);margin:calc(var(--u)*.8) 0 0;padding:calc(var(--u)*.6);text-align:left;background:#fff8d6;border:calc(var(--u)*.22) solid #111;border-radius:calc(var(--u)*.7)}
.mis-from img{flex:none;width:calc(var(--u)*13);max-width:42%;height:auto;aspect-ratio:16/9;object-fit:cover;border:calc(var(--u)*.2) solid #111;border-radius:calc(var(--u)*.5);background:#111}
.mis-from figcaption{font:calc(var(--u)*1.1)/1.35 system-ui,sans-serif}.mis-from b{display:block;font:normal calc(var(--u)*1.2)/1.15 ${FONT}}.mis-from small{display:block;opacity:.7}
@media (max-width:560px){.mis-from{flex-direction:column}.mis-from img{width:100%;max-width:100%}}
.mis-titles b{display:inline-block;margin:calc(var(--u)*.15);padding:0 calc(var(--u)*.6);background:#fff3b8;border:2px solid #111;border-radius:99px;font-weight:400;font-family:${FONT}}
.mis-end h4{margin:calc(var(--u)*1) 0 0;font-weight:400;font-size:calc(var(--u)*1.5)}
.mis-panel.docked{position:static;width:100%;max-width:none;box-sizing:border-box;margin-bottom:calc(var(--u)*.4);text-align:left;font-family:${FONT};color:#111;flex:none}
.mis-panel.docked{display:flex;align-items:center;gap:calc(var(--u)*.6);padding:calc(var(--u)*.2) calc(var(--u)*.6);border-width:calc(var(--u)*.22);box-shadow:0 calc(var(--u)*.2) 0 #111}
.mis-panel.docked .mis-title{display:none}
.mis-panel.docked .mis-row{margin:0;flex:none;gap:calc(var(--u)*.5)}
.mis-panel.docked .mis-clock{font-size:calc(var(--u)*1.7);line-height:1}
.mis-panel.docked .mis-step{flex:1;min-width:0;margin:0;font-size:calc(var(--u)*1.05);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mis-panel.docked .mis-meter{flex:1;min-width:0;margin:0;height:calc(var(--u)*1.5)}
.mis-panel.docked:has(.mis-meter:not([hidden])) .mis-step{display:none}
@media (max-width:700px),(max-height:520px){.mis-q{left:3%;right:3%;width:auto;transform:none;top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*15.2)}.mis-qt{font-size:calc(var(--u)*1.35)}}
@media (max-height:520px){.mis-q{top:max(env(safe-area-inset-top),calc(var(--u)*.8));left:calc(var(--u)*22);right:calc(var(--u)*12)}}
.mis-top.touch .mis-card{bottom:auto;top:calc(max(env(safe-area-inset-top),var(--u)*.8) + var(--u)*11.4)}
@media (orientation:landscape){.mis-top.touch .mis-card{top:calc(var(--u)*1);width:min(46%,36rem)}}
.mis-top.touch button span[aria-hidden]{display:none}
@media (orientation:portrait) and (max-width:700px){body:has(.mis-top.touch .mis-card:not([hidden])) .hud.touch :is(.goals,.mis-panel.docked){visibility:hidden}}
.mis-top.touch :is(.mis-card small,.mis-card ol,.mis-medal,.mis-missed li,.mis-from figcaption,.mis-won small){font-size:max(var(--min,13px),calc(var(--u)*1.15))}.mis-top.touch :is(.mis-card p,.mis-end p,.mis-missed li b,.mis-from b){font-size:max(14px,calc(var(--u)*1.25))}
.hud.touch :is(.mis-title,.mis-panel:not(.docked) .mis-step,.docked:has(.mis-pips:empty) .mis-step,.mis-opts li){font-size:max(var(--min,13px),calc(var(--u)*1.2))}
.hud.touch .mis-meter span,.hud.touch .docked .mis-step{font-size:max(var(--min,13px),calc(var(--u)*1.05))}.mis-top.touch .mis-from small{font-size:14px}.mis-top.touch .mis-stats{font-size:max(14px,calc(var(--u)*1.4))}
@media (orientation:landscape) and (min-width:640px){.mis-top.touch .mis-card{width:min(44%,36rem)}}
@media (orientation:landscape) and (max-height:520px){.mis-top.touch .mis-card{max-height:calc(100% - var(--u)*2);overflow:auto;overscroll-behavior:contain;padding-block:calc(var(--u)*.5)}.mis-top.touch .mis-brief small{display:none}.mis-top.touch .mis-card .mis-btns{position:sticky;bottom:0;margin-top:calc(var(--u)*.4);padding-block:2px 4px;background:#fff}}
/* phones: the start card and the answer card are a short band at the top, above the pedals, with the button beside the title. The map (and upright, the small buttons) make room for it. */
@media (orientation:portrait) and (max-width:700px),(orientation:landscape) and (max-height:520px){.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]){display:grid;grid-template-columns:minmax(0,1fr) auto;align-content:start;column-gap:8px;transform:none;width:auto;max-width:none;padding:0 10px;border-width:3px;overflow:auto;overscroll-behavior:contain;text-align:left}
.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden])>*{grid-column:1/-1}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden])>small{display:none}
.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]) h3{grid-area:1/1;position:sticky;top:0;z-index:1;display:flex;align-items:center;min-height:50px;background:#fff;font-size:20px}
.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]) .mis-btns{grid-area:1/2;position:sticky;top:0;bottom:auto;z-index:1;flex-wrap:nowrap;gap:6px;margin:0;padding:3px 0 6px;background:#fff}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]) .mis-btns button{padding-inline:12px;font-size:15px}
.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]) p{margin:0;font-size:14px;line-height:1.25}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]) p.ans{font-size:16px}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]) ol{margin:4px 0 0;font-size:14px;line-height:1.25}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]) .mis-bar{margin-top:5px;height:4px}
.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden])::after{content:"";grid-column:1/-1;position:sticky;bottom:0;height:9px;background:linear-gradient(rgba(255,255,255,0),#fff);pointer-events:none}
.mis-top.touch :is(.mis-brief,.chase-brief):not([hidden]):has(ol) h3:not(.more)~p{display:none}.mis-top.touch :is(.mis-brief,.chase-brief):not([hidden]) ol{margin:0;font-size:14px;line-height:1.2}.mis-top.touch :is(.mis-brief,.chase-brief):not([hidden]):has(ol) h3::after{content:"More";margin-left:10px;font:600 14px/1 "Libre Franklin",system-ui,sans-serif;color:#111;text-decoration:underline}.mis-top.touch :is(.mis-brief,.chase-brief):not([hidden]):has(ol) h3.more::after{content:"Less"}
body:has(.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden])) .hud.touch :is(.map,.goals){visibility:hidden}}
@media (orientation:portrait) and (max-width:700px){.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]){left:max(env(safe-area-inset-left),calc(var(--u)*.8));right:max(env(safe-area-inset-right),calc(var(--u)*.8));top:calc(max(env(safe-area-inset-top),var(--u)*.8) + 50px);max-height:calc(100% - max(env(safe-area-inset-top),var(--u)*.8) - max(env(safe-area-inset-bottom),var(--u)*.8) - var(--u)*8 - 222px)}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]):has(button+button) .mis-btns{grid-area:2/1/auto/-1;position:static}body:has(.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden])) .drive.touch .tools{visibility:hidden}
.hud.touch .slot-question:not(:has(>.tq-banner:not([hidden])))>.docked:has(.mis-meter:not([hidden])):not(:has(.hs-take)){flex-wrap:wrap;row-gap:2px}.hud.touch .slot-question:not(:has(>.tq-banner:not([hidden])))>.docked:has(.mis-meter:not([hidden])):not(:has(.hs-take)) .mis-step{display:block;order:3;flex:1 0 100%;white-space:normal}.hud.touch .docked .mis-meter{min-height:20px}}
@media (orientation:landscape) and (max-height:520px){.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]){left:calc(max(env(safe-area-inset-left),var(--u)*.8) + 182px);right:max(env(safe-area-inset-right),calc(var(--u)*.8));top:max(env(safe-area-inset-top),calc(var(--u)*.8));max-height:calc(100% - max(env(safe-area-inset-top),var(--u)*.8) - max(env(safe-area-inset-bottom),var(--u)*.8) - 172px)}body:has(.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden])) .hud.touch .wear{visibility:hidden}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]):has(ol) ol{order:1}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden]):has(ol) p{order:2}.mis-top.touch :is(.mis-brief,.mis-why,.chase-brief):not([hidden])::after{order:3}.hud.touch .mis-panel:not(.docked) .mis-title{display:none}}
`;

export const makeFx = ctx => {
  const { THREE, scene, solids } = ctx, calm = () => !!ctx.look?.reducedMotion;
  const ground = (x, z) => { const h = ctx.world.heightAt(x, z); return h === h ? h : 0; };
  const group = new THREE.Group(); group.name = 'missions'; scene.add(group);
  const things = new Set(), kept = new Set(), anims = [];   // kept: the start spots, which outlive any one mission
  let time = 0;

  // ---- shapes ----
  const merge = parts => { // [geometry, color] pairs -> one geometry with vertex colors
    const pos = [], nor = [], uv = [], col = [], c = new THREE.Color();
    for (const [g0, color] of parts) { const g = g0.index ? g0.toNonIndexed() : g0; pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); uv.push(...g.attributes.uv.array); c.set(color || '#fff'); for (let i = 0; i < g.attributes.position.count; i++) col.push(c.r, c.g, c.b); }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); out.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    return out;
  };
  const box = (w, h, d, x, y, z, color) => [new THREE.BoxGeometry(w, h, d).translate(x, y, z), color];
  const faces = (w, h, y, gap) => merge([[new THREE.PlaneGeometry(w, h).translate(0, y, gap)], [new THREE.PlaneGeometry(w, h).rotateY(Math.PI).translate(0, y, -gap)]]); // the same words on both sides
  const ringGeo = new THREE.RingGeometry(.8, 1, 40).rotateX(-Math.PI / 2);
  const beamGeo = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true).translate(0, .5, 0);
  { const p = beamGeo.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const v = 1 - p.getY(i); col.push(1, 1, 1, v * v); } beamGeo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4)); } // fades out toward the top
  const paintMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const signGeo = merge([box(.18, 1.3, .18, -1.6, .65, 0, '#8a5a34'), box(.18, 1.3, .18, 1.6, .65, 0, '#8a5a34'), box(4.1, 2.2, .14, 0, 2.3, 0, '#111')]), signFace = faces(3.8, 1.9, 2.3, .08);
  const wheel = (x, z) => [new THREE.CylinderGeometry(.4, .4, .32, 12).rotateZ(Math.PI / 2).translate(x, .4, z), '#1e1e24'];
  const vanGeo = merge([box(2, 1.75, 4.6, 0, 1.3, 0, '#f4f1e6'), box(2.06, .34, 4.66, 0, .55, 0, '#3b3f46'), box(1.86, .62, .1, 0, 1.68, 2.3, '#1c2430'), box(2.06, .56, 1.05, 0, 1.68, 1.5, '#1c2430'),
    box(.5, .2, .08, -.65, .95, 2.32, '#fff3b8'), box(.5, .2, .08, .65, .95, 2.32, '#fff3b8'), box(.4, .24, .08, -.7, .95, -2.32, '#d2161e'), box(.4, .24, .08, .7, .95, -2.32, '#d2161e'),
    wheel(-.92, 1.45), wheel(.92, 1.45), wheel(-.92, -1.45), wheel(.92, -1.45), box(.12, .5, .12, -1.2, 2.4, 0, '#3b3f46'), box(.12, .5, .12, 1.2, 2.4, 0, '#3b3f46'), box(3.3, 1.8, .14, 0, 3.5, 0, '#111')]), vanFace = faces(3.05, 1.55, 3.5, .08);
  const rotor = (x, z) => [new THREE.CylinderGeometry(.6, .6, .04, 14).translate(x, .22, z), '#c9d2d8'];
  const droneGeo = merge([[new THREE.SphereGeometry(.75, 12, 8).scale(1, .5, 1), '#2b2f3a'], box(2.6, .09, .16, 0, .05, 0, '#3b3f46').map((g, i) => i ? g : g.rotateY(Math.PI / 4)), box(2.6, .09, .16, 0, .05, 0, '#3b3f46').map((g, i) => i ? g : g.rotateY(-Math.PI / 4)),
    rotor(.92, .92), rotor(-.92, .92), rotor(.92, -.92), rotor(-.92, -.92), [new THREE.ConeGeometry(.5, .9, 12, 1, true).rotateX(Math.PI * .6).translate(0, -.5, .35), '#d2161e'], [new THREE.SphereGeometry(.16, 8, 6).translate(0, .1, .72), '#ffd60a']]);
  const crateGeo = merge([box(.66, .5, .66, 0, .25, 0, '#c58a4a'), box(.7, .09, .7, 0, .25, 0, '#8a5a34'), box(.09, .52, .7, 0, .25, 0, '#8a5a34')]);

  // ---- painted boards: a letter badge, then the words ----
  const wrap = (g, text, width) => { const out = []; let line = ''; for (const w of String(text).split(/\s+/)) { const t = line ? line + ' ' + w : w; if (line && g.measureText(t).width > width) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  const label = (text, i = -1, color) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
    g.fillStyle = '#111'; rr(g, 0, 0, 512, 256, 36); g.fill(); g.fillStyle = color || COLORS[i] || '#fff'; rr(g, 12, 12, 488, 232, 26); g.fill();
    let x0 = 28; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (i >= 0) { g.fillStyle = '#111'; g.beginPath(); g.arc(74, 128, 56, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(74, 128, 47, 0, 7); g.fill(); g.fillStyle = '#111'; g.font = `78px ${FONT}`; g.fillText(LETTERS[i], 74, 133); x0 = 140; }
    const width = 512 - x0 - 28; let px = 92, lines;
    do { px -= 6; g.font = `${px}px ${FONT}`; lines = wrap(g, text, width); } while (px > 24 && (lines.length * px * 1.08 > 212 || lines.some(l => g.measureText(l).width > width)));
    g.fillStyle = i >= 0 && !color ? INKS[i] : '#111'; lines.forEach((l, k) => g.fillText(l, x0 + width / 2, 128 + (k - (lines.length - 1) / 2) * px * 1.08 + px * .06));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  };
  const faceMat = tex => new THREE.MeshBasicMaterial({ map: tex });

  // ---- keeping track ----
  // Traffic brakes for anything listed in traffic.obstacles and keeps out of the circles in trivia.zones, so mission things get the same care as the arches.
  const drop = (list, o) => { if (!list || !o) return; const k = list.indexOf(o); if (k >= 0) list.splice(k, 1); };
  const ends = t => { const s = Math.sin(t.heading), c = Math.cos(t.heading), at = (o, k) => { o.x = t.x + s * k; o.z = t.z + c * k; o.vx = s * (t.speed || 0); o.vz = c * (t.speed || 0); }; at(t.ob, 1.3); at(t.ob2, -1.3); }; // a van is long, so traffic sees both ends of it
  const block = t => { const list = ctx.traffic?.obstacles; if (list && !t.ob) { t.ob = { x: t.x, z: t.z, r: 1.7, vx: 0, vz: 0 }; list.push(t.ob); if (t.kind === 'van') { t.ob2 = { x: t.x, z: t.z, r: 1.7, vx: 0, vz: 0 }; list.push(t.ob2); ends(t); } } return t; };
  // traffic.keepClear, when traffic.js has it, takes a circle (and may hand back a way to let go of it) or is a list of circles; until then the circles go in with the arches' own.
  const zone = (t, r) => { if (t.zone) return t; const z = { x: t.x, z: t.z, r }, keep = ctx.traffic?.keepClear, list = ctx.trivia?.zones;
    try { if (typeof keep === 'function') { const off = keep(z); t.zone = z; t.unzone = typeof off === 'function' ? off : () => { try { keep(z, false); } catch (e) { /* let go */ } }; }
      else if (Array.isArray(keep)) { keep.push(z); t.zone = z; t.unzone = () => drop(keep, z); }
      else if (Array.isArray(list)) { list.push(z); t.zone = z; t.unzone = () => drop(ctx.trivia?.zones, z); } } catch (e) { t.zone = null; }
    return t; };
  const unzone = t => { if (t.zone) { try { t.unzone?.(); } catch (e) { /* already gone */ } t.zone = t.unzone = null; } };
  const add = t => { things.add(t); group.add(t.obj); if (t.solid) { t.solid.mission = true; solids.add(t.solid); } return t; };
  const remove = t => { if (!t || !things.delete(t)) return; t.obj.removeFromParent(); if (t.solid) { solids.remove(t.solid); t.solid = null; } if (t.ob) { drop(ctx.traffic?.obstacles, t.ob); drop(ctx.traffic?.obstacles, t.ob2); t.ob = null; } unzone(t); if (t.free) for (const r of t.free) r.dispose(); t.gone = true; };
  const free = t => { t.obj.removeFromParent(); if (t.free) for (const r of t.free) r.dispose(); };

  // A glowing ring on the street with a beam of light and, if it has words, a board floating over it.
  const beacon = (x, z, r, color, text, i = -1, bg) => {
    const obj = new THREE.Group(), m1 = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .92, depthWrite: false, side: THREE.DoubleSide }), m2 = new THREE.MeshBasicMaterial({ color, vertexColors: true, transparent: true, opacity: .6, depthWrite: false, side: THREE.DoubleSide }); // laid over the street, not added to it, so it cannot burn out on snow
    const ring = new THREE.Mesh(ringGeo, m1), beam = new THREE.Mesh(beamGeo, m2); ring.scale.setScalar(r); ring.position.y = .17; ring.renderOrder = 2; beam.scale.set(r * .9, 8, r * .9); beam.renderOrder = 3;
    obj.add(ring, beam); obj.position.set(x, ground(x, z), z);
    const t = { kind: 'beacon', i, obj, x, z, r, ring, beam, m1, m2, free: [m1, m2], phase: (x * .37 + z * .11) % 6, see: 1e9 };
    if (text) { const tex = label(text, i, i >= 0 ? null : bg || color), m3 = new THREE.SpriteMaterial({ map: tex, depthWrite: false }), s = new THREE.Sprite(m3); s.scale.set(6, 3, 1); s.position.y = 6.4; s.renderOrder = 4; obj.add(s); t.board = s; t.free.push(tex, m3); }
    return t;
  };
  const setColor = (t, color) => { t.m1.color.set(color); t.m2.color.set(color); };

  // A big yard sign that gives way when the car hits it at speed. rot: the way its front faces.
  const sign = (x, z, rot, text, i) => {
    const obj = new THREE.Group(), tex = label(text, i), m = faceMat(tex); obj.rotation.order = 'YXZ';
    obj.add(new THREE.Mesh(signGeo, paintMat), new THREE.Mesh(signFace, m)); obj.children[0].castShadow = true; obj.position.set(x, ground(x, z), z); obj.rotation.y = rot;
    const t = { kind: 'sign', obj, x, z, i, free: [tex, m], hit: false, way: 1 };
    t.solid = { x, z, hx: 2.05, hz: .3, rot, h: 3.4, onHit: (speed, vx, vz) => { if (t.hit || speed < 2.5) return false; t.hit = true; t.way = vx * Math.sin(rot) + vz * Math.cos(rot) > 0 ? 1 : -1; return true; } };
    return add(t);
  };
  const fell = t => { if (t.gone || t.falling) return; t.falling = true; unzone(t); if (t.solid) { solids.remove(t.solid); t.solid = null; } anims.push({ t, kind: 'fall', time: 0 }); };   // knocked flat, then gone
  const sink = t => { if (t.gone || t.falling) return; t.falling = true; if (t.solid) { solids.remove(t.solid); t.solid = null; } anims.push({ t, kind: 'sink', time: 0 }); };   // a wrong answer leaving quietly

  // A plain delivery van with an answer board on the roof. It follows a list of [x, z] points.
  const van = (x, z, heading, text, i) => {
    const obj = new THREE.Group(), tex = label(text, i), m = faceMat(tex);
    obj.add(new THREE.Mesh(vanGeo, paintMat), new THREE.Mesh(vanFace, m)); obj.children[0].castShadow = true; obj.position.set(x, ground(x, z), z); obj.rotation.y = heading;
    const t = { kind: 'van', obj, x, z, heading, i, free: [tex, m], route: null, len: null, s: 0, seg: 0, speed: 0, top: 0, parked: true, sx: x, sz: z };
    t.solid = { x, z, hx: 1.08, hz: 2.36, rot: heading, h: 2.4 }; t.stuck = 0;
    return block(add(t));
  };
  const drive = (t, route, speed, wait = 0) => { t.wait = wait; t.route = route; t.len = [0]; for (let k = 1; k < route.length; k++) t.len.push(t.len[k - 1] + Math.hypot(route[k][0] - route[k - 1][0], route[k][1] - route[k - 1][1])); t.s = 0; t.seg = 0; t.side = 0; t.swing = 0; t.jam = 0; t.block = null; t.top = speed; t.parked = false; };
  const spotAt = (t, at, side) => { // where the van is after `at` meters of its route, `side` meters to the right of it
    const L = t.len, top = L.length - 1; let k = Math.min(t.seg, top - 1); while (k < top - 1 && L[k + 1] < at) k++;
    const a = t.route[k], b = t.route[k + 1], d = L[k + 1] - L[k] || 1, f = Math.max(0, Math.min(1, (at - L[k]) / d)), ux = (b[0] - a[0]) / d, uz = (b[1] - a[1]) / d;
    return { x: a[0] + (b[0] - a[0]) * f - uz * side, z: a[1] + (b[1] - a[1]) * f + ux * side, ux, uz };
  };
  const HALF_W = 1.12, HALF_L = 2.4;
  const inside = (ax, az, ah, b) => { // how deep two vans overlap, in meters (0 or less: they do not touch)
    const s1 = Math.sin(ah), c1 = Math.cos(ah), s2 = Math.sin(b.heading), c2 = Math.cos(b.heading), dx = b.x - ax, dz = b.z - az, C = Math.abs(s1 * s2 + c1 * c2), S = Math.abs(s1 * c2 - c1 * s2); let least = 1e9;
    for (const [ux, uz] of [[s1, c1], [s2, c2]]) { least = Math.min(least, HALF_L + HALF_L * C + HALF_W * S - Math.abs(dx * ux + dz * uz), HALF_W + HALF_W * C + HALF_L * S - Math.abs(dx * uz - dz * ux)); }
    return least;
  };
  const moveVan = (t, dt) => {
    if (t.wait > 0) { t.wait -= dt; return; }
    const total = t.len[t.len.length - 1], left = total - t.s; let want = Math.min(t.top, Math.max(1.5, left * 1.2)), block = null, dodge = 0;
    // other vans, looked for along the road this one will really drive, around corners too
    for (const o of things) {
      if (o === t || o.kind !== 'van' || Math.abs(o.x - t.x) + Math.abs(o.z - t.z) > 40) continue;
      const os = Math.sin(o.heading), oc = Math.cos(o.heading);
      for (let ah = 0; ah <= 20 && ah <= left; ah += 1.5) {
        const q = spotAt(t, t.s + ah, t.side), dx = q.x - o.x, dz = q.z - o.z, al = Math.max(-1.4, Math.min(1.4, dx * os + dz * oc)), d = Math.hypot(dx - os * al, dz - oc * al);
        if (d > (o.parked ? 2.7 : 2.4)) continue;
        if (o.parked && o.s > 1) { const over = (o.x - q.x) * -q.uz + (o.z - q.z) * q.ux + t.side; dodge = Math.min(dodge, over - 2.75); if (ah < 7) want = Math.min(want, 4); if (t.side - dodge < .5) break; } // it has stopped for good: go around it on the left
        const gap = ah - 4.9 - (o.parked ? 0 : 1.6), v = o.parked ? 0 : Math.max(0, o.speed * (os * q.ux + oc * q.uz)), pace = Math.max(o.parked ? 1.6 : 0, v + gap * 1.1);
        if (o.block === t && t.i < o.i) break; // each waits for the other: the lower letter goes first
        if (pace < want) { want = pace; block = o; } break;
      }
    }
    t.block = block;
    const hx = Math.sin(t.heading), hz = Math.cos(t.heading), cars = ctx.traffic?.cars, me = ctx.car?.state;
    const seen = me && Math.hypot(me.x - t.x, me.z - t.z) < 70; t.swing = Math.max(0, t.swing - dt); if (t.swing > 0) dodge = Math.min(dodge, -2.9);
    if (cars && t.stuck > (seen ? 9 : 3)) { ctx.traffic.clearAt?.(t.x + hx * 5, t.z + hz * 5, 7); t.stuck = 0; } // the car in the way is not going to move: it leaves
    { let gap = 99, v = 0, slow = false; // it swings around a car that will not move
      if (cars) for (let k = 0; k < cars.length; k++) { const c = cars[k], dx = c.x - t.x, dz = c.z - t.z, al = dx * hx + dz * hz; if (al > 0 && al < 16 && Math.abs(dx * hz - dz * hx) < 2.3 && al < gap) { gap = al; v = Math.max(0, c.speed * (Math.sin(c.heading) * hx + Math.cos(c.heading) * hz)); slow = Math.abs(c.speed) < 1; } }
      if (me) { const dx = me.x - t.x, dz = me.z - t.z, al = dx * hx + dz * hz; if (al > 0 && al < 12 && Math.abs(dx * hz - dz * hx) < 2 && al < gap) { gap = al; slow = Math.abs(me.speed || 0) < 1; v = Math.max(0, (me.speed || 0) * (Math.sin(me.heading) * hx + Math.cos(me.heading) * hz)); } }
      if (gap < 99) { if (slow && t.stuck > 1.2) t.swing = 5; want = Math.min(want, Math.max(t.swing > 0 && gap > 5.4 ? 1.2 : 0, v + (gap - 7) * 1.1)); if (want < 1.3) block = null; } }
    t.stuck = block ? 0 : t.speed < 1.3 && want < 1.3 ? t.stuck + dt : 0;
    t.speed += Math.max(-12 * dt, Math.min(5 * dt, want - t.speed)); const s = Math.min(total, t.s + t.speed * dt);
    // it pulls over to the curb for its last 14 meters, so the road stays open behind it
    const curb = left < 14 ? 1.6 * (1 - left / 14) : 0, aim = dodge < 0 ? dodge : curb, step = Math.max(t.swing > 0 ? 1.3 : .4, t.speed * .35) * dt, side = t.side + Math.max(-step, Math.min(step, aim - t.side));
    const q = spotAt(t, s, side), lean = Math.max(-.35, Math.min(.35, (side - t.side) / Math.max(dt * Math.max(t.speed, 1), .001)));
    let turn = Math.atan2(q.ux, q.uz) - lean - t.heading; turn = Math.atan2(Math.sin(turn), Math.cos(turn)); const heading = t.heading + turn * Math.min(1, dt * 5);
    for (const o of things) if (o !== t && o.kind === 'van') { const now = inside(q.x, q.z, heading, o); if (now > 0 && now >= inside(t.x, t.z, t.heading, o)) { t.speed = 0; t.block = o; return; } } // vans never drive into each other
    if (cars) for (let k = 0; k < cars.length; k++) { const c = cars[k]; if (Math.abs(c.x - q.x) + Math.abs(c.z - q.z) > 8) continue; const now = inside(q.x, q.z, heading, c); if (now > .1 && now >= inside(t.x, t.z, t.heading, c)) { t.speed = 0; t.jam += dt; if (t.jam > 1.2 && Math.abs(c.speed) < 1) t.swing = 5; if (t.jam > (seen ? 5 : 1.5)) { ctx.traffic.clearAt?.(c.x, c.z, .5); t.jam = 0; } return; } } // nor into traffic
    t.jam = 0; t.s = s; t.side = side; t.heading = heading; t.x = q.x; t.z = q.z; while (t.seg < t.len.length - 2 && t.len[t.seg + 1] < t.s) t.seg++;
    t.obj.position.set(t.x, ground(t.x, t.z), t.z); t.obj.rotation.y = t.heading;
    if (t.solid && Math.hypot(t.x - t.sx, t.z - t.sz) > .35) { solids.move(t.solid, t.x, t.z, t.heading); t.sx = t.x; t.sz = t.z; }
    if (t.ob2) ends(t);
    if (left < .3) { t.parked = true; t.speed = 0; }
  };

  // A wrapped sweet as big as a football, floating over the street.
  const sweetGeo = merge([[new THREE.SphereGeometry(.5, 12, 8), '#ff4f9a'], [new THREE.SphereGeometry(.52, 12, 3, 0, Math.PI * 2, 1.35, .45), '#fff'], [new THREE.ConeGeometry(.38, .5, 8).rotateZ(-Math.PI / 2).translate(-.7, 0, 0), '#ffd60a'], [new THREE.ConeGeometry(.38, .5, 8).rotateZ(Math.PI / 2).translate(.7, 0, 0), '#ffd60a']]);
  const ticketGeo = merge([[new THREE.BoxGeometry(1.7, .9, .08), '#ffd60a'], [new THREE.BoxGeometry(1.1, .5, .12), '#fff'], [new THREE.BoxGeometry(.12, .9, .12).translate(-.68, 0, 0), '#d2161e'], [new THREE.BoxGeometry(.12, .9, .12).translate(.68, 0, 0), '#d2161e']]);
  const sweet = (x, z, turn, ticket) => { const obj = new THREE.Mesh(ticket ? ticketGeo : sweetGeo, paintMat); obj.position.set(x, ground(x, z) + 1, z); obj.rotation.y = turn; return add({ kind: 'sweet', obj, x, z }); };

  // The stack of crates on the player's roof.
  const stack = []; let roofY = 0, rack = null;
  const crates = n => {
    const host = ctx.car.model?.body || ctx.car.group;
    if (host !== rack) { rack = host; roofY = 0; for (const m of stack) host.add(m); } // the player changed cars
    if (!roofY && n) { const b = new THREE.Box3().setFromObject(ctx.car.group); roofY = Math.max(1, Math.min(2.2, b.max.y - ctx.car.group.position.y)) - .04; }
    while (stack.length < n) { const m = new THREE.Mesh(crateGeo, paintMat), k = stack.length; m.castShadow = true; m.position.set((k % 2 ? .05 : -.05), roofY + k * .5, -.35); m.rotation.y = (k * 1.3) % .5 - .25; host.add(m); stack.push(m); }
    while (stack.length > n) stack.pop().removeFromParent();
  };
  const spill = () => { // the top crate tumbles off behind the car
    if (!stack.length) return; const m = stack.pop(), s = ctx.car.state, obj = new THREE.Mesh(crateGeo, paintMat); m.removeFromParent();
    obj.position.set(s.x, s.y + roofY + stack.length * .5, s.z); const t = add({ kind: 'crate', obj });
    anims.push({ t, kind: 'tumble', time: 0, vx: -Math.sin(s.heading) * 3 + (Math.random() - .5) * 3, vz: -Math.cos(s.heading) * 3 + (Math.random() - .5) * 3, vy: 4 });
  };

  // The drone: it hovers, and the red ring on the ground shows where it can reach.
  const drone = (x, z, reach) => {
    const obj = new THREE.Group(), body = new THREE.Mesh(droneGeo, paintMat), m = new THREE.MeshBasicMaterial({ color: '#d2161e', transparent: true, opacity: .7, depthWrite: false, side: THREE.DoubleSide }), zone = new THREE.Mesh(ringGeo, m);
    body.scale.setScalar(1.7); body.castShadow = true; zone.scale.setScalar(reach); zone.renderOrder = 2; obj.add(body, zone);
    const t = add({ kind: 'drone', obj, body, zone, x, z, free: [m], stun: 0 });
    t.put = (nx, nz, face) => { t.x = nx; t.z = nz; const g = ground(nx, nz); obj.position.set(nx, g, nz); zone.position.y = .2; body.position.y = 5.2 + (calm() ? 0 : Math.sin(time * 3) * .3) + (t.stun > 0 ? 2.5 : 0); body.rotation.y = face; body.rotation.z = t.stun > 0 && !calm() ? Math.sin(time * 20) * .3 : 0; };
    t.put(x, z, 0); return t;
  };

  const glow = (t, car, still) => {
    if (!t.obj.visible) return;
    const d = Math.hypot(car.x - t.x, car.z - t.z); t.m2.opacity = .1 + .35 * Math.max(0, Math.min(1, (d - t.r * 1.5) / 30)); // thin from close up, so it never blinds the driver
    if (!still) { t.beam.scale.y = 8 + Math.sin(time * 2.4 + t.phase) * 1.2; t.ring.rotation.y = time * .6; }
    if (t.board) { const k = Math.max(1, Math.min(2.6, d / 28)); t.board.visible = d < t.see && d > 9; /* not in the camera's face when the car is in the ring */ t.board.scale.set(6 * k, 3 * k, 1); t.board.position.y = 5.2 + 1.6 * k; }
  };
  const keep = t => { kept.add(t); group.add(t.obj); return t; };
  const update = (dt, car) => {
    time += dt; const still = calm();
    for (const t of kept) glow(t, car, still);
    for (const t of things) {
      if (t.kind === 'beacon') glow(t, car, still);
      else if (t.kind === 'van' && t.route && !t.parked) moveVan(t, dt);
    }
    for (let k = anims.length - 1; k >= 0; k--) {
      const a = anims[k], o = a.t.obj; a.time += dt; let done = a.t.gone;
      if (a.kind === 'fall') { o.rotation.x = a.t.way * Math.min(1, a.time / (still ? .01 : .3)) * 1.5; if (a.time > 1.6) o.position.y -= dt * 1.2; done ||= a.time > 2.4; }
      else if (a.kind === 'sink') { o.position.y -= dt * (still ? 40 : 5); done ||= a.time > .8; }
      else if (a.kind === 'tumble') { a.vy -= 14 * dt; o.position.x += a.vx * dt; o.position.z += a.vz * dt; o.position.y = Math.max(ground(o.position.x, o.position.z), o.position.y + a.vy * dt); o.rotation.x += dt * 6; o.rotation.z += dt * 4; done ||= a.time > 1.8; }
      if (done) { remove(a.t); anims.splice(k, 1); }
    }
  };
  const clear = () => { for (const t of [...things]) remove(t); anims.length = 0; crates(0); };

  // ---- the mission HUD ----
  const host = ctx.look.hud.el, doc = document, esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  if (!doc.getElementById('mis-css')) { const s = doc.createElement('style'); s.id = 'mis-css'; s.textContent = CSS; doc.head.append(s); }
  const el = doc.createElement('div'); el.className = 'mis';
  el.innerHTML = `<div class="mis-panel" hidden role="status"><div class="mis-title"></div><div class="mis-row"><span class="mis-clock"></span><span class="mis-pips"></span></div><div class="mis-step" aria-live="polite"></div><div class="mis-meter" hidden><i></i><span></span></div></div>
<div class="mis-q" hidden aria-live="polite"><div class="mis-qt"></div><ol class="mis-opts"></ol></div>`;
  host.append(el);
  // the cards with buttons sit above the on-screen driving controls, so they can be tapped. "hud" gives them the HUD's sizes and button style.
  const top = doc.createElement('div'); top.className = 'hud mis mis-top';
  top.innerHTML = `<div class="mis-card mis-brief" hidden></div><div class="mis-card mis-why" hidden role="status"></div><div class="mis-end" hidden role="dialog" aria-modal="true" aria-label="Mission results"></div>`;
  (ctx.el || host).append(top);
  const panel0 = el.querySelector('.mis-panel'), tall = matchMedia('(orientation:portrait) and (max-width:700px)');
  const dock = () => { let slot = null; try { slot = tall.matches ? ctx.look.hud.slot?.('question') : null; } catch (e) { slot = null; } (slot || el).prepend(panel0); panel0.classList.toggle('docked', !!slot); };
  tall.addEventListener?.('change', dock); dock();
  const fit = () => top.classList.toggle('touch', host.classList.contains('touch'));
  top.addEventListener('click', e => { if (!e.target.closest('button,a')) e.target.closest('.mis-brief,.chase-brief')?.querySelector('h3')?.classList.toggle('more'); }); // phones: the story is folded away under the steps
  const $ = q => el.querySelector(q) || top.querySelector(q), panel = panel0, clockEl = panel0.querySelector('.mis-clock'), pipsEl = panel0.querySelector('.mis-pips'), stepEl = panel0.querySelector('.mis-step'), meterEl = panel0.querySelector('.mis-meter'), meterBar = meterEl.querySelector('i'), meterText = meterEl.querySelector('span'), qEl = $('.mis-q'), briefEl = $('.mis-brief'), whyEl = $('.mis-why'), endEl = $('.mis-end');
  const mmss = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  let shownSec = -1, shownStep = '', shownMeter = '', shownFrac = -1, primary = null, whyBar = null;
  const click = (root, map) => root.querySelectorAll('button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); map[b.dataset.do]?.(); }));
  const hud = {
    el, top,
    show(title) { panel.hidden = false; panel.querySelector('.mis-title').textContent = title; shownSec = -1; shownStep = ''; hud.meter(null); },
    hide() { panel.hidden = true; qEl.hidden = true; whyEl.hidden = true; briefEl.hidden = true; endEl.hidden = true; primary = null; },
    clock(s, held) { const n = Math.ceil(s); if (n !== shownSec) { shownSec = n; clockEl.textContent = mmss(s); clockEl.classList.toggle('low', n <= 10); } clockEl.classList.toggle('held', !!held); },
    pips(list, now) { pipsEl.innerHTML = list.map((v, i) => `<i class="${v === 1 ? 'r' : v === 2 ? 'w' : i === now ? 'now' : ''}">${v === 2 ? '×' : ''}</i>`).join(''); pipsEl.setAttribute('aria-label', `${list.filter(v => v === 1).length} right, ${list.filter(v => v === 2).length} wrong`); },
    step(text) { if (text !== shownStep) { shownStep = text; stepEl.textContent = text; } },
    meter(text, frac = 1, color) { if (text == null) { meterEl.hidden = true; shownMeter = ''; return; } meterEl.hidden = false; if (text !== shownMeter) { shownMeter = text; meterText.textContent = text; } frac = Math.round(Math.max(0, Math.min(1, frac)) * 100) / 100; if (frac !== shownFrac) { shownFrac = frac; meterBar.style.transform = `scaleX(${frac})`; } if (color) meterBar.style.background = color; },
    question(q, lead) { if (!q) { qEl.hidden = true; return; } qEl.hidden = false; $('.mis-qt').textContent = (lead ? lead + ' ' : '') + q.q; $('.mis-opts').innerHTML = q.options.map((o, i) => `<li style="background:${COLORS[i]};color:${INKS[i]}"><b>${LETTERS[i]}</b><span>${esc(o)}</span></li>`).join(''); },
    brief(m, o) { // o: { tag, locked, medal, best, onStart }
      if (!m) { if (!briefEl.hidden) { briefEl.hidden = true; primary = null; } return; }
      briefEl.hidden = false; fit();
      briefEl.innerHTML = `<small>${esc(o.tag)}</small><h3>${esc(m.title)}</h3>` + (o.locked ? `<p>${esc(o.locked)}</p>` : `<p>${esc(m.brief)}</p><ol>${m.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>${o.best ? `<p><b>${esc(o.best)}</b></p>` : ''}<div class="mis-btns"><button type="button" data-do="start">${esc(o.start)} <span aria-hidden="true">(Enter)</span></button></div>`);
      click(briefEl, { start: o.onStart }); primary = o.locked ? null : o.onStart;
    },
    why(r, o) { // r: { right, question, picked }, o: { head, next, study, onDone }
      const q = r.question; whyEl.hidden = false; fit(); whyEl.classList.toggle('good', !!r.right);
      whyEl.innerHTML = `<h3>${esc(o.head)}</h3><p class="ans">${esc(q.options[q.answer])}</p><p>${esc(q.why)}${q.link ? ` <a href="${esc(q.link)}" target="_blank" rel="noopener">${esc(o.study)}</a>` : ''}</p><div class="mis-bar"><i></i></div><div class="mis-btns"><button type="button" data-do="next">${esc(o.next)} <span aria-hidden="true">(Enter)</span></button></div>`;
      whyBar = whyEl.querySelector('.mis-bar i'); click(whyEl, { next: o.onDone }); primary = o.onDone;
    },
    whyLeft(frac) { if (whyBar) whyBar.style.transform = `scaleX(${Math.max(0, frac).toFixed(2)})`; },
    whyOff() { if (!whyEl.hidden) { whyEl.hidden = true; whyBar = null; primary = null; } },
    end(d) { // d: { head, sub, medal, medalName, stats: [[label, value]], notes: [], missed: [{ q, picked, answer, why, link }], missedHead, perfect, study, buttons: [[label, fn, alt]] }
      endEl.hidden = false; fit(); panel.hidden = true; qEl.hidden = true; whyEl.hidden = true;
      endEl.innerHTML = `<div class="mis-sheet"><h3>${esc(d.head)}</h3>${d.sub ? `<p>${esc(d.sub)}</p>` : ''}<div class="mis-medal m${d.medal}">${esc(d.medalName)}</div><div class="mis-stats">${d.stats.map(([a, b]) => `<span>${esc(a)} <b>${esc(b)}</b></span>`).join('')}</div>${d.title ? `<div class="mis-won"><small>New title</small>${esc(d.title)}</div>` : ''}${d.from ? `<figure class="mis-from"><img src="${esc(d.from.src)}" alt="${esc(d.from.alt)}" width="250" height="140" onerror="this.remove()"><figcaption><b>${esc(d.from.head)}</b>${esc(d.from.text)} <a href="${esc(d.from.link)}" target="_blank" rel="noopener">${esc(d.study)}</a><small>Picture: TVmaze</small></figcaption></figure>` : ''}${d.notes.map(n => `<p>${esc(n)}</p>`).join('')}${d.titles && d.titles.length ? `<p class="mis-titles">Your titles: ${d.titles.map(t => `<b>${esc(t)}</b>`).join(' ')}</p>` : ''}
<div class="mis-btns">${d.buttons.map(([t], i) => `<button type="button" data-do="${i}"${i ? ' class="alt"' : ''}>${esc(t)}${i ? '' : ' <span aria-hidden="true">(Enter)</span>'}</button>`).join('')}<button type="button" class="alt" data-share="result" data-url="https://familyguystudyguide.com/game/" data-head="${esc(d.head)}" data-say="${esc([d.sub, ...d.stats.map(s => s.join(': '))].filter(Boolean).join('. '))}" data-text="${esc(`${d.head}${/[.!?]$/.test(d.head) ? '' : '.'} ${[d.sub, ...d.stats.map(s => s.join(': '))].filter(Boolean).join('. ')}. The Family Guy Study Guide driving game.`)}" data-pic="${esc(d.from?.src || 'preview.webp')}">Share</button></div>
${d.missed.length ? `<h4>${esc(d.missedHead)}</h4><ul class="mis-missed">${d.missed.map(x => `<li><b>${esc(x.q)}</b>${x.picked ? `<em>You said: ${esc(x.picked)}</em><br>` : ''}<strong>Answer: ${esc(x.answer)}</strong><br>${esc(x.why)}${x.link ? ` <a href="${esc(x.link)}" target="_blank" rel="noopener">${esc(d.study)}</a>` : ''}</li>`).join('')}</ul>` : d.perfect ? `<p>${esc(d.perfect)}</p>` : ''}</div>`;
      click(endEl, Object.fromEntries(d.buttons.map(([, fn], i) => [i, fn]))); primary = d.buttons[0][1]; endEl.querySelector('button').focus({ preventScroll: true });
    },
    endOff() { if (!endEl.hidden) { endEl.hidden = true; primary = null; } },
    get open() { return !endEl.hidden; },
    press() { const f = primary; if (f) { f(); return true; } return false; },   // Enter, or the gamepad's start button
  };
  addEventListener('keydown', e => { if (e.code !== 'Enter' && e.code !== 'NumpadEnter' || e.repeat || ctx.look.hud.paused) return; if (doc.activeElement?.tagName === 'BUTTON' && top.contains(doc.activeElement)) return; if (hud.press()) e.preventDefault(); });

  return { group, things, kept, anims, hud, beacon, zone, unzone, add, keep, remove, free, setColor, sign, fell, sink, sweet, van, drive, crates, spill, drone, label, update, clear, get crateCount() { return stack.length; } };
};
