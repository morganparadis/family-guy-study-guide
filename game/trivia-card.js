// What a question looks like on screen: the banner used with the arches, and the full card used when the car is stopped.
// Plain DOM in the site's look (red, yellow, black, white, thick black lines). Answer colors always come with a letter.
export const COLORS = [['A', '#d2161e', '#fff', 'red'], ['B', '#ffd60a', '#111', 'yellow'], ['C', '#1d4ed8', '#fff', 'blue'], ['D', '#15803d', '#fff', 'green']];
const CSS = `
.tq-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.tq-banner{pointer-events:none;flex:none;width:100%;box-sizing:border-box;background:#fff;color:#111;border:calc(var(--u)*.3) solid #111;border-radius:calc(var(--u)*.9);box-shadow:0 calc(var(--u)*.35) 0 #111;padding:calc(var(--u)*.5) calc(var(--u)*.8) calc(var(--u)*.7);text-align:left;font-family:"Libre Franklin",system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.18;position:relative;overflow:hidden}
.tq-banner[hidden]{display:none}
.tq-banner *{box-sizing:border-box}
.tq-banner.in{animation:tq-in .3s cubic-bezier(.2,1.5,.4,1)}
.tq-top{display:flex;align-items:center;gap:calc(var(--u)*.6);font-family:"Lilita One","Arial Black",Impact,sans-serif;font-size:max(var(--min,13px),calc(var(--u)*1.15));letter-spacing:.03em;text-transform:uppercase;color:#a80f16;margin-bottom:calc(var(--u)*.25)}
.tq-top .tq-title{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tq-top .tq-far,.tq-top .tq-streak{flex:none;background:#111;color:#ffd60a;border-radius:99px;padding:.1em .6em;white-space:nowrap}
.tq-top .tq-streak{background:#ffd60a;color:#111;border:2px solid #111}
.tq-top .tq-far i{display:inline-block;font-style:normal;margin-right:.25em}
.tq-q{margin:0;font-family:"Lilita One","Arial Black",Impact,sans-serif;font-weight:400;font-size:max(15px,calc(var(--u)*1.65));line-height:1.12;text-wrap:balance}
.tq-q.long{font-size:max(var(--min,13px),calc(var(--u)*1.25))}
.tq-opts{list-style:none;margin:calc(var(--u)*.5) 0 0;padding:0;display:grid;grid-template-columns:repeat(var(--n,4),minmax(0,1fr));gap:calc(var(--u)*.4)}
.tq-opts li{display:flex;align-items:center;gap:.4em;min-width:0;border:calc(var(--u)*.22) solid #111;border-radius:calc(var(--u)*.6);padding:.22em .45em .22em .3em;font-weight:800;font-size:max(var(--min,13px),calc(var(--u)*1.12));line-height:1.1;background:var(--c);color:var(--t);overflow-wrap:break-word}
.tq-opts li.wide{font-size:max(var(--min,13px),calc(var(--u)*.9));letter-spacing:-.02em}
.tq-opts b{flex:none;display:grid;place-items:center;width:1.55em;height:1.55em;border-radius:50%;background:#fff;color:#111;border:2px solid #111;font-family:"Lilita One","Arial Black",Impact,sans-serif;font-weight:400;font-size:1.05em;line-height:1}
.tq-opts em{font-style:normal;flex:none;font-family:"Lilita One","Arial Black",Impact,sans-serif;font-weight:400}
.tq-banner.done .tq-opts li{opacity:.38;filter:saturate(.4)}
.tq-banner.done .tq-opts li:not(.yes):not(.no){display:none}.tq-banner.done .tq-opts{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:calc(var(--u)*.35)}.tq-banner.done .tq-q{font-size:max(var(--min,13px),calc(var(--u)*1.2))}
.tq-banner.done .tq-opts li.yes{opacity:1;filter:none;outline:calc(var(--u)*.3) solid #111;outline-offset:1px}
.tq-banner.done .tq-opts li.no{opacity:.9;filter:none;background:#fff;color:#a80f16;border-style:dashed}
.tq-bar{height:calc(var(--u)*.55);margin-top:calc(var(--u)*.5);background:#111;border-radius:99px;overflow:hidden}
.tq-bar[hidden]{display:none}
.tq-bar i{display:block;height:100%;width:100%;background:#ffd60a;transform-origin:0 50%}
.tq-bar.low i{background:#d2161e}
.tq-res{margin:calc(var(--u)*.5) 0 0;font-size:max(var(--min,13px),calc(var(--u)*1.2));font-weight:600}
.tq-res[hidden]{display:none}
.tq-res strong{font-family:"Lilita One","Arial Black",Impact,sans-serif;font-weight:400;font-size:1.25em;margin-right:.3em;padding:0 .35em;border:2px solid #111;border-radius:.3em;background:#ffd60a;color:#111;display:inline-block}
.tq-banner.right .tq-res strong{background:#15803d;color:#fff}
.tq-banner.wrong .tq-res strong,.tq-banner.miss .tq-res strong{background:#fff;color:#a80f16}
.tq-res small{display:block;font-size:max(var(--min,13px),.82em);font-weight:600;color:#55504a;margin-top:.2em}
@media (orientation:portrait) and (max-width:700px),(max-width:1150px) and (min-height:521px){.tq-opts{grid-template-columns:repeat(min(var(--n,4),2),minmax(0,1fr))}}
@media (orientation:landscape) and (max-height:520px){.tq-banner{padding:calc(var(--u)*.35) calc(var(--u)*.6) calc(var(--u)*.5)}.tq-q{font-size:max(14px,calc(var(--u)*1.4))}.tq-banner.done .tq-opts li:not(.yes):not(.no){display:none}.tq-banner.done .tq-opts{grid-template-columns:repeat(2,minmax(0,1fr))}.tq-banner.done .tq-q{font-size:var(--min,13px);font-family:inherit;font-weight:700}.tq-opts:has(.wide){grid-template-columns:repeat(2,minmax(0,1fr))}.tq-opts{margin-top:calc(var(--u)*.3);gap:calc(var(--u)*.3)}.tq-opts li{padding-block:.06em;line-height:1.05;letter-spacing:-.02em}.tq-bar{margin-top:calc(var(--u)*.35)}}
@media (orientation:landscape) and (max-height:520px) and (max-width:760px){.hud.touch .tq-opts:has(.mid){grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (orientation:landscape) and (max-height:520px){.hud.touch .tq-banner.done .tq-top{display:none}.hud.touch .tq-banner .tq-res{margin-top:3px;line-height:1.15}.hud.touch .tq-banner .tq-res strong{font-size:1.1em}.hud.touch .tq-banner .tq-res small{margin-top:0}}
/* phones: while driving, the question is a thin strip. The distance sits in the corner of the question, and the result shows only what matters. */
@media (orientation:portrait) and (max-width:700px),(orientation:landscape) and (max-height:520px){
.hud.touch .tq-banner{padding:4px 7px 5px;border-width:2.5px;border-radius:9px;box-shadow:0 2px 0 #111}
.hud.touch .tq-top{float:right;margin:0 0 1px 8px;gap:4px;font-size:14px;line-height:1.1}.hud.touch .tq-top .tq-title{display:none}
.hud.touch .tq-q,.hud.touch .tq-q.long{font-size:15px;line-height:1.1;text-wrap:wrap}.hud.touch .tq-q.long{font-size:14px}
.hud.touch .tq-opts,.hud.touch .tq-opts:has(.wide){clear:both;margin-top:3px;gap:3px;grid-template-columns:repeat(min(var(--n,4),2),minmax(0,1fr))}
.hud.touch .tq-opts li{border-width:2px;border-radius:7px;padding:0 4px 0 1px;gap:4px;font-size:14px;line-height:1;letter-spacing:-.02em}.hud.touch .tq-opts b{width:18px;height:18px;border-width:1.5px;font-size:14px}
.hud.touch .tq-bar{height:4px;margin-top:4px}
.hud.touch .tq-banner.done :is(.tq-top,.tq-q,.tq-opts){display:none}.hud.touch .tq-banner.done .tq-bar{margin-top:0}.hud.touch .tq-banner .tq-res{margin-top:4px;font-size:14px;line-height:1.15}.hud.touch .tq-banner .tq-res strong{font-size:15px;border-width:1.5px}.hud.touch .tq-banner .tq-res small{margin-top:0}}
/* phones: once there was time to read it, only the answers stay up, as thin tags with no box behind them. The result is one short line. A tap brings the rest back. */
.tq-tap{display:none}
@media (orientation:portrait) and (max-width:700px),(orientation:landscape) and (max-height:520px){
.hud.touch .tq-banner.small{background:none;border-color:transparent;box-shadow:none;padding:0;overflow:visible}.hud.touch .tq-banner.small :is(.tq-top,.tq-q,.tq-bar){display:none}
.hud.touch .tq-banner.small .tq-opts{margin:0}.hud.touch .tq-banner.small .tq-opts li{min-height:22px;box-shadow:0 1px 0 #111}
.hud.touch .tq-banner.done:not(.open){width:max-content;max-width:100%;padding:3px 9px 4px 5px;overflow:visible}.hud.touch .tq-banner.done:not(.open) :is(.tq-bar,.tq-lead,.tq-more,.tq-why){display:none}
.hud.touch .tq-banner.done:not(.open) .tq-res{margin:0}.hud.touch .tq-banner.done:not(.open) .tq-res small{display:inline;font-size:14px}
.hud .tq-banner:is(.small,.done) .tq-tap{display:block;position:absolute;inset:-7px 0;width:100%;min-height:44px;margin:0;padding:0;border:0;background:none!important;box-shadow:none;pointer-events:auto}}
@media (orientation:landscape) and (max-height:520px) and (min-width:761px){.hud.touch .tq-banner.small .tq-opts:not(:has(.mid,.wide)){grid-template-columns:repeat(var(--n,4),minmax(0,1fr))}}
@keyframes tq-in{from{transform:translateY(-30%) scale(.9);opacity:0}}
@keyframes tq-pop{0%{transform:scale(.6)}60%{transform:scale(1.12)}}
@keyframes tq-nudge{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
.tq-banner.right .tq-res strong{animation:tq-pop .4s ease-out}
.tq-banner.wrong .tq-res strong{animation:tq-nudge .3s ease-in-out 2}

.tq-root.touch{--min:14px}.tq-root.touch .tq-card h2 span:last-child{font-size:max(14px,.7em)}
.tq-root{position:absolute;inset:0;z-index:7;pointer-events:none;display:grid;place-items:center;padding:max(env(safe-area-inset-top),10px) max(env(safe-area-inset-right),10px) max(env(safe-area-inset-bottom),10px) max(env(safe-area-inset-left),10px);box-sizing:border-box;font:17px/1.4 "Libre Franklin",system-ui,-apple-system,"Segoe UI",sans-serif;color:#111;--u:clamp(.62rem,1.9vmin,1rem);-webkit-text-size-adjust:100%}
.tq-root[hidden]{display:none}
.tq-root *{box-sizing:border-box}
.tq-root .tq-veil{position:absolute;inset:0;background:rgba(17,17,17,.55);pointer-events:auto}
.tq-card{position:relative;pointer-events:auto;width:min(100%,40rem);max-height:100%;overflow:auto;overscroll-behavior:contain;background:#fff;border:4px solid #111;box-shadow:0 8px 0 #111;display:flex;flex-direction:column}
.tq-card.in{animation:tq-in .28s cubic-bezier(.2,1.4,.4,1)}
.tq-card h2{margin:0;padding:10px 16px;background:#d2161e;color:#fff;border-bottom:4px solid #111;font:400 clamp(20px,3.4vmin,27px)/1.05 "Lilita One","Arial Black",Impact,sans-serif;letter-spacing:.02em;display:flex;gap:10px;align-items:center;justify-content:space-between}
.tq-card h2 span:last-child{flex:none;font-size:.7em;background:#ffd60a;color:#111;border:3px solid #111;padding:.1em .5em}
.tq-card h2 span:last-child:empty{display:none}
.tq-card .tq-bar{margin:0;border-radius:0;height:10px;flex:none}
.tq-body{padding:14px 16px 16px;display:grid;gap:12px}
.tq-card .tq-q{font-size:clamp(18px,3vmin,23px)}
.tq-card .tq-q.long{font:700 clamp(15px,2.4vmin,18px)/1.3 "Libre Franklin",system-ui,sans-serif}
.tq-card ol{list-style:none;margin:0;padding:0;display:grid;gap:10px;grid-template-columns:1fr 1fr}
.tq-card ol.one{grid-template-columns:1fr}
.tq-card ol button{width:100%;height:100%;min-height:54px;display:flex;align-items:center;gap:10px;text-align:left;padding:8px 12px 8px 8px;font:700 16px/1.2 "Libre Franklin",system-ui,sans-serif;color:#111;background:#fff;border:3px solid #111;border-radius:0;box-shadow:0 4px 0 #111;cursor:pointer;touch-action:manipulation;overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent}
.tq-card ol button b{flex:none;display:grid;place-items:center;width:36px;height:36px;border:3px solid #111;border-radius:50%;background:var(--c);color:var(--t);font:400 20px/1 "Lilita One","Arial Black",Impact,sans-serif}
.tq-card ol button span{flex:1;min-width:0}
.tq-card ol button kbd{flex:none;font:700 13px/1 system-ui,sans-serif;border:2px solid #111;border-bottom-width:4px;border-radius:5px;padding:3px 6px;background:#f3efe6;color:#111}
.tq-root.touch .tq-card ol button kbd{display:none}
.tq-card ol button:hover:not([aria-disabled=true]){background:#ffd60a}
.tq-card ol button:active:not([aria-disabled=true]){transform:translateY(3px);box-shadow:0 1px 0 #111}
.tq-card button:focus{outline:none}
.tq-card button:focus-visible,.tq-root.keys .tq-card button:focus{outline:4px solid #111;outline-offset:3px;background:#ffd60a}
.tq-card ol button[aria-disabled=true]{cursor:default;box-shadow:none;color:#55504a;border-color:#b9b3aa;background:#fff}
.tq-card ol button.yes{border:4px solid #17632c!important;color:#17632c!important;background:#eaf6ec!important;font-weight:800}
.tq-card ol button.no{border:4px dashed #a80f16!important;color:#a80f16!important;background:#fff!important}
.tq-card ol button em{font-style:normal;display:block;font-size:var(--min,13px);font-weight:800;text-transform:uppercase;letter-spacing:.04em}
.tq-card .tq-res{margin:0;font-size:16px;font-weight:600;border-left:8px solid #ffd60a;padding:2px 0 2px 12px}
.tq-card.right .tq-res{border-color:#17632c}.tq-card.wrong .tq-res,.tq-card.miss .tq-res{border-color:#d2161e}
.tq-card .tq-res strong{font-size:1.3em}
.tq-card.right .tq-res strong{background:#15803d;color:#fff;animation:tq-pop .4s ease-out}
.tq-card.wrong .tq-res strong,.tq-card.miss .tq-res strong{background:#fff;color:#a80f16}
.tq-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.tq-row[hidden]{display:none}
.tq-go{min-height:50px;padding:8px 22px;font:400 20px/1 "Lilita One","Arial Black",Impact,sans-serif;letter-spacing:.02em;color:#111;background:#ffd60a;border:3px solid #111;border-radius:0;box-shadow:0 4px 0 #111;cursor:pointer;touch-action:manipulation}
.tq-go:hover{background:#fff}.tq-go:active{transform:translateY(3px);box-shadow:0 1px 0 #111}
.tq-row a{color:#111;font-weight:700;text-underline-offset:3px;padding:12px 4px}
.tq-row a:focus-visible{outline:4px solid #111;outline-offset:2px}
@media (max-width:520px){.tq-card ol{grid-template-columns:1fr}.tq-body{padding:12px}}
@media (max-height:480px){.tq-card h2{padding:6px 12px;font-size:19px}.tq-body{padding:8px 12px 10px;gap:8px}.tq-card .tq-q{font-size:17px}.tq-card .tq-q.long{font-size:14px;line-height:1.22}.tq-card ol{gap:8px}.tq-card ol button{min-height:46px;padding:4px 10px 4px 6px;font-size:14.5px}.tq-card ol button b{width:30px;height:30px;font-size:17px}
  .tq-card.done ol li.tq-rest{display:none}.tq-card .tq-res{font-size:14.5px}.tq-go{min-height:46px}}
.tq-clip{margin:0;border:4px solid #111;background:#fff}
.tq-clip[hidden]{display:none}
.tq-clip .tq-pic{display:block;width:100%;aspect-ratio:16/9;background:#111 center/contain no-repeat;border-bottom:4px solid #111}
.tq-clip img{display:block;width:100%;height:100%;object-fit:contain}
.tq-clip figcaption{padding:6px 10px 8px;font-size:15px;line-height:1.3;font-weight:600}
.tq-clip figcaption b{display:block;font-weight:800}
.tq-clip figcaption small{display:block;font-size:var(--min,13px);color:#55504a}
.tq-clip a{color:inherit;text-underline-offset:2px;scroll-margin-bottom:110px}
.tq-clip a:focus-visible{outline:4px solid #111;outline-offset:2px}
.tq-card.clip.done ol li.tq-rest{display:none}
.tq-card.clip.done .tq-row{position:sticky;bottom:0;z-index:1;margin:0 -16px -16px;padding:10px 16px 14px;background:#fff;border-top:4px solid #111}
@media (max-width:520px){.tq-card.clip.done .tq-row{margin:0 -12px -12px;padding:8px 12px 12px;flex-wrap:nowrap}.tq-card.clip.done .tq-row a{font-size:15px;line-height:1.2;padding:6px 0}.tq-card.clip.done .tq-go{flex:none}.tq-card.clip.done ol button{min-height:46px;padding:3px 8px 3px 6px}}
@media (max-height:480px){.tq-card.clip.done .tq-row{margin:0 -12px -10px;padding:6px 12px 8px}}
@media (min-width:640px){.tq-clip:not([hidden]){display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)}.tq-clip .tq-pic{border-bottom:0;border-right:4px solid #111}}
.tq-x{display:none;position:absolute;right:6px;top:6px;z-index:4;min-width:26px;height:26px;padding:0 6px;border:2px solid #111;border-radius:7px;box-shadow:none;background:#fff;color:#111;font:400 16px/1 "Lilita One","Arial Black",sans-serif;cursor:pointer;pointer-events:auto}.tq-x::after{content:'';position:absolute;inset:-9px}.tq-banner.done{overflow:visible}.tq-banner.done .tq-x{display:block}.hud:not(.touch) .tq-banner.done:is(.open,:not(.open)){padding-right:68px}.hud.touch .tq-banner.done:is(.open,:not(.open)){padding-right:40px;min-height:38px;display:flex;align-items:center}.hud.touch .tq-banner.done.open{display:block}.hud.touch .tq-x kbd{display:none}.tq-x kbd{font:inherit;margin-left:5px;padding:0 4px;background:#ffd60a;border-radius:4px}
/* while a question is up the same button turns it down */
.tq-banner:not(.done):not(.small) .tq-x{display:block}.tq-banner:not(.done) .tq-top{padding-right:88px}.tq-x i{font-style:normal;font-size:15px}.tq-banner.done .tq-x i{display:none}.tq-banner:not(.done) .tq-x>span{display:none}
.hud.touch .tq-banner:not(.done) .tq-top{padding-right:52px;min-height:27px}.hud.touch .tq-banner:not(.done) .tq-x{top:4px;right:5px}
.hud button.tq-x{font:700 15px/1 "Libre Franklin",system-ui,sans-serif;background:#fff;border:2px solid #111;border-radius:7px;box-shadow:none}.hud button.tq-x:hover{background:#ffd60a}.hud button.tq-x:active{transform:none}
.tq-banner:not(.done) .tq-x kbd{display:inline-block;margin:0 -2px 0 7px;padding:2px 6px;background:#111;color:#fff;border-radius:4px;font-size:13px}.hud.touch .tq-banner:not(.done) .tq-x kbd{display:none}
.hud button.tq-skip{font:700 16px/1 "Libre Franklin",system-ui,sans-serif;background:#fff;border:3px solid #111;border-radius:0;box-shadow:0 3px 0 #111}.hud button.tq-skip:hover{background:#f3efe6}
.tq-row.ask{justify-content:flex-end}.tq-skip{min-height:44px;padding:6px 16px;font:700 16px/1 "Libre Franklin",system-ui,sans-serif;color:#111;background:#fff;border:3px solid #111;border-radius:0;box-shadow:0 3px 0 #111;cursor:pointer;touch-action:manipulation}.tq-skip:hover{background:#f3efe6}.tq-skip kbd{font:700 13px/1 system-ui,sans-serif;border:2px solid #111;border-bottom-width:4px;border-radius:5px;padding:3px 6px;margin-left:8px;background:#f3efe6}.tq-root.touch .tq-skip kbd{display:none}
.tq-card.done .tq-row.ask{display:none}
.tq-short{display:none}.tq-banner.done:not(.open){width:max-content;max-width:min(100%,calc(var(--u)*34));padding:calc(var(--u)*.35) calc(var(--u)*.7) calc(var(--u)*.45)}.tq-banner.done:not(.open) :is(.tq-top,.tq-q,.tq-opts,.tq-lead,.tq-more,.tq-why){display:none}.tq-banner.done:not(.open) .tq-res{margin:0;font-size:max(14px,calc(var(--u)*1.1))}.tq-banner.done:not(.open) .tq-res strong{font-size:1.1em}.tq-banner.done:not(.open) .tq-res small{display:inline;margin:0 0 0 .3em}.tq-banner.done:not(.open) .tq-bar{height:4px;margin-top:4px}
.hud:not(.touch) .tq-banner.done .tq-short{display:inline}
@media (prefers-reduced-motion:reduce){.tq-banner.in,.tq-card.in,.tq-banner .tq-res strong,.tq-card .tq-res strong{animation:none!important}}
.tq-why{display:block;margin-top:calc(var(--u)*.35);padding:calc(var(--u)*.35) calc(var(--u)*.55);background:#fff3c4;color:#111;border:2px solid #111}
.tq-calm .tq-banner.in,.tq-calm .tq-banner .tq-res strong,.tq-calm.tq-root .tq-card.in,.tq-calm.tq-root .tq-res strong{animation:none!important}
`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ARROWS = ['\u2191', '\u2197', '\u2192', '\u2198', '\u2193', '\u2199', '\u2190', '\u2196'];
// after a wrong answer: what the picked one really is, from the question's own note or else from the site's files (why.js)
export const pickNote = (q, picked) => {
  if (!(picked >= 0) || picked === q.answer) return null; const name = q.options[picked]; if (!name) return null;
  if (q.notes && q.notes[picked]) return { head: `Why not ${name}?`, text: q.notes[picked] };
  const is = typeof whatIs === 'function' ? whatIs(name, q.options[q.answer]) : ''; return is ? { head: `You picked ${name}:`, text: is } : null;
};
const reasonOf = (q, r) => { if (r.right) return q.why || ''; const own = q.reason ?? q.why ?? ''; if (own || typeof whatIs !== 'function') return own; const is = whatIs(q.options[q.answer], q.options[q.answer]); return is && is[0].toUpperCase() + is.slice(1); };
// a question may carry its clip: q.clip = { src: the moving picture, still, alt, caption, from: the episode, credit: its page }. It is shown only with the answer.
const clipHtml = (c, still) => `<span class="tq-pic"${c.still ? ` style="background-image:url('${esc(c.still)}')"` : ''}><img src="${esc(still && c.still || c.src)}" alt="${esc(c.alt)}"></span><figcaption>${c.from ? `<b>${esc(c.from)}</b>` : ''}${esc(c.caption)}<small>Clip: ${c.credit ? `<a href="${esc(c.credit)}" target="_blank" rel="noopener">GIPHY<span class="tq-sr"> (opens in a new tab)</span></a>` : 'GIPHY'}</small></figcaption>`;
const first = s => { const m = /^.{24,}?[.?!](?=\s|$)/.exec(s); return m ? m[0] : s; }; // the first full sentence
export const readTime = (q, picked = -1) => Math.max(4.5, Math.min(20, 2.5 + (String(q.why || '') + ' ' + q.options[q.answer] + ' ' + Object.values(pickNote(q, picked) || {}).join(' ')).split(/\s+/).length / 3)); // seconds to read the answer and the reason

export const makeUi = (ctx, { calm = () => false } = {}) => {
  const doc = document, hud = ctx.look?.hud, host = ctx.el || doc.body;
  if (!doc.getElementById('tq-css')) { const s = doc.createElement('style'); s.id = 'tq-css'; s.textContent = CSS; doc.head.append(s); }
  if (!doc.getElementById('tq-font')) { const l = doc.createElement('link'); l.id = 'tq-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@600;700;800&display=swap'; doc.head.append(l); } // the site's text face; system fonts if it cannot load
  const isTouch = () => matchMedia('(pointer: coarse)').matches || !!host.querySelector('.drive.touch');

  // ---- the banner: question, lettered answers, timer, then the answer and the reason ----
  let slot = null; try { slot = hud?.slot?.('question') || null; } catch (e) { slot = null; }
  if (!slot) { slot = doc.createElement('div'); slot.style.cssText = 'position:absolute;top:calc(var(--u,12px)*5);left:50%;transform:translateX(-50%);width:min(92%,46rem);pointer-events:none;z-index:4'; (hud?.el || host).append(slot); }
  const ban = doc.createElement('div'); ban.className = 'tq-banner'; ban.hidden = true;
  ban.innerHTML = `<div class="tq-top" aria-hidden="true"><span class="tq-title"></span><span class="tq-streak" hidden></span><span class="tq-far" hidden><i></i><span></span></span></div><p class="tq-q" aria-hidden="true"></p><ol class="tq-opts" aria-hidden="true"></ol><div class="tq-bar" hidden aria-hidden="true"><i></i></div><p class="tq-res" hidden aria-hidden="true"></p><button type="button" class="tq-tap" tabindex="-1" aria-hidden="true"></button><button type="button" class="tq-x" tabindex="-1" aria-label="Skip this question"><i>Skip</i><span>\u00d7</span><kbd>X</kbd></button>`;
  const say = doc.createElement('div'); say.className = 'tq-sr'; say.setAttribute('role', 'status'); say.setAttribute('aria-live', 'polite');
  slot.append(ban); (hud?.el || host).append(say);
  const $ = (el, q) => el.querySelector(q), bTitle = $(ban, '.tq-title'), bStreak = $(ban, '.tq-streak'), bFar = $(ban, '.tq-far'), bArrow = $(bFar, 'i'), bDist = $(bFar, 'span'), bQ = $(ban, '.tq-q'), bOpts = $(ban, '.tq-opts'), bBar = $(ban, '.tq-bar'), bFill = $(bBar, 'i'), bRes = $(ban, '.tq-res'), bX = $(ban, '.tq-x');
  const speak = t => { say.textContent = ''; setTimeout(() => { say.textContent = t; }, 60); };
  const optHtml = q => q.options.map((o, i) => `<li${/\S{12,}/.test(o) && q.options.length > 2 ? ' class="wide"' : /\S{7,}|.{12,}/.test(o) ? ' class="mid"' : ''} style="--c:${COLORS[i][1]};--t:${COLORS[i][2]}"><b>${COLORS[i][0]}</b><span>${esc(o)}</span></li>`).join('');
  const resHtml = (q, r, head) => `<strong>${esc(head)}</strong>${r.right ? '' : `<span class="tq-lead">The answer is </span><b>${COLORS[q.answer][0]}: ${esc(q.options[q.answer])}</b>${/[.?!]$/.test(q.options[q.answer]) ? '' : '.'} `}<span class="tq-short">${r.right ? `<b>${esc(q.options[q.answer])}</b>${/[.?!]$/.test(q.options[q.answer]) ? '' : '.'} ` : ''}${esc(first(q.reason || ''))}</span><span class="tq-more">${esc(reasonOf(q, r))}</span>${(n => n ? `<span class="tq-why"><b>${esc(n.head)}</b> ${esc(n.text)}</span>` : '')(r.right ? null : pickNote(q, r.picked))}${r.note ? `<small>${esc(r.note)}</small>` : ''}`;
  const resText = (q, r, head) => `${head} The answer is ${COLORS[q.answer][0]}, ${q.options[q.answer]}${/[.?!]$/.test(q.options[q.answer]) ? '' : '.'} ${reasonOf(q, r)} ${(n => n ? n.head + ' ' + n.text : '')(r.right ? null : pickNote(q, r.picked))}`;
  let shownDist = -1, shownArrow = -1, shownBar = -1;
  const banner = {
    el: ban,
    // show a question. `how` tells a screen reader user what to do.
    show(q, { title = 'Pop quiz', streak = '', how = 'Drive through the arch with the right letter.', timed = false, far = true } = {}) {
      ban.className = 'tq-banner' + (calm() ? '' : ' in'); ban.hidden = false; bX.setAttribute('aria-label', 'Skip this question'); slot.classList.toggle('tq-calm', calm());
      bTitle.textContent = title; bStreak.hidden = !streak; bStreak.textContent = streak; bFar.hidden = !far; shownDist = shownArrow = shownBar = -1;
      bQ.textContent = q.q; bQ.classList.toggle('long', q.q.length > 110); bOpts.style.setProperty('--n', q.options.length); bOpts.innerHTML = optHtml(q);
      bBar.hidden = !timed; bBar.classList.remove('low'); bFill.style.transform = ''; bRes.hidden = true; bRes.innerHTML = '';
      speak(`${title}. ${q.q} ${q.options.map((o, i) => `${COLORS[i][0]}, ${COLORS[i][3]}: ${o}.`).join(' ')} ${how}`);
    },
    // meters to the arches and which way they are, as a clock-face arrow (0 = straight ahead)
    far(m, bearing) { const d = m > 95 ? Math.round(m / 10) * 10 : Math.round(m / 5) * 5, a = ((Math.round(bearing / (Math.PI / 4)) % 8) + 8) % 8; if (d !== shownDist) { shownDist = d; bDist.textContent = d + ' m'; } if (a !== shownArrow) { shownArrow = a; bArrow.textContent = ARROWS[a]; } },
    time(frac) { const f = Math.max(0, Math.min(1, frac)), k = Math.round(f * 200); if (k === shownBar) return; shownBar = k; bFill.style.transform = `scaleX(${(k / 200).toFixed(3)})`; bBar.classList.toggle('low', f < .25); },
    // the answer and the reason. The bar now shows how long the banner stays up.
    result(q, r, head) {
      ban.hidden = false; bX.setAttribute('aria-label', 'Close the answer'); ban.className = 'tq-banner done ' + (r.right ? 'right' : r.picked < 0 ? 'miss' : 'wrong'); bFar.hidden = true;
      if (!bOpts.children.length || bQ.textContent !== q.q) { bTitle.textContent ||= 'Answer'; bQ.textContent = q.q; bQ.classList.toggle('long', q.q.length > 110); bOpts.style.setProperty('--n', q.options.length); bOpts.innerHTML = optHtml(q); }
      [...bOpts.children].forEach((li, i) => { li.classList.toggle('yes', i === q.answer); li.classList.toggle('no', i === r.picked && i !== q.answer); if (i === q.answer) li.insertAdjacentHTML('beforeend', '<em aria-hidden="true">\u2713</em>'); else if (i === r.picked) li.insertAdjacentHTML('beforeend', '<em aria-hidden="true">\u2717</em>'); });
      bRes.hidden = false; bRes.innerHTML = resHtml(q, r, head); bBar.hidden = false; bBar.classList.remove('low'); shownBar = -1; bFill.style.transform = '';
      speak(resText(q, r, head));
    },
    // a phone held either way: small() leaves only the answers up while driving
    get phone() { const t = innerHeight > innerWidth; return !!hud?.el?.classList.contains('touch') && (t ? innerWidth <= 700 : innerHeight <= 520); },
    small(on) { if (ban.classList.contains('small') !== on) { ban.classList.remove('in'); ban.classList.toggle('small', on); } },
    open() { ban.classList.add('open'); }, onTap: null, onClose: null,
    hide() { ban.hidden = true; bOpts.innerHTML = ''; bRes.innerHTML = ''; },
  };

  $(ban, '.tq-x').addEventListener('click', e => { e.stopPropagation(); e.currentTarget.blur(); banner.onClose?.(); });
  $(ban, '.tq-tap').addEventListener('click', e => { e.currentTarget.blur(); banner.onTap?.(); });

  // ---- the card: a dialog over the game, for a stopped car ----
  const root = doc.createElement('div'); root.className = 'hud tq-root'; root.hidden = true;  // "hud" so taps on its buttons are let through like the HUD's own
  root.innerHTML = `<div class="tq-veil"></div><div class="tq-card" role="dialog" aria-modal="true" aria-labelledby="tq-h" aria-describedby="tq-cq"><h2><span id="tq-h"></span><span></span></h2><div class="tq-bar" hidden aria-hidden="true"><i></i></div><div class="tq-body"><p class="tq-q" id="tq-cq"></p><ol></ol><figure class="tq-clip" hidden></figure><div class="tq-row ask"><button type="button" class="tq-skip"><span>Skip</span><kbd aria-hidden="true">X</kbd></button></div><p class="tq-res" role="status" hidden></p><div class="tq-row end" hidden><button type="button" class="tq-go">Keep driving</button><a target="_blank" rel="noopener">Study this on the site<span class="tq-sr"> (opens in a new tab)</span></a></div></div></div>`;
  host.append(root);
  const cardEl = $(root, '.tq-card'), cH = $(root, '#tq-h'), cTag = cH.nextElementSibling, cBar = $(cardEl, '.tq-bar'), cFill = $(cBar, 'i'), cQ = $(root, '#tq-cq'), cList = $(cardEl, 'ol'), cRes = $(cardEl, '.tq-res'), cRow = $(cardEl, '.tq-row.end'), cSkip = $(cardEl, '.tq-skip'), cGo = $(cardEl, '.tq-go'), cLink = $(cRow, 'a'), cClip = $(cardEl, '.tq-clip');
  let cur = null; // the open card: { q, onPick, onClose, picked, t0, limit, left, pad }
  const buttons = () => [...cList.querySelectorAll('button')];
  const focusables = () => cur && cur.picked != null ? [cGo, ...(cLink.hidden ? [] : [cLink]), ...cClip.querySelectorAll('a')] : [...buttons(), cSkip];
  const move = step => { const f = focusables(); if (!f.length) return; const i = f.indexOf(doc.activeElement); root.classList.add('keys'); f[((i < 0 ? (step > 0 ? -1 : 0) : i) + step + f.length) % f.length].focus({ preventScroll: true }); if (cClip.contains(doc.activeElement)) doc.activeElement.scrollIntoView({ block: 'nearest' }); };
  const pick = i => {
    if (!cur || cur.picked != null || performance.now() - cur.t0 < 350) return; // a key held from driving is not an answer
    cur.picked = i; const q = cur.q, r = cur.onPick(i) || { right: i === q.answer, picked: i };
    cardEl.classList.add('done', r.right ? 'right' : i < 0 ? 'miss' : 'wrong'); cBar.hidden = true;
    buttons().forEach((b, k) => { b.setAttribute('aria-disabled', 'true'); b.tabIndex = -1; if (k === q.answer) { b.classList.add('yes'); b.querySelector('span').insertAdjacentHTML('beforeend', '<em>Right answer</em>'); } else if (k === i) { b.classList.add('no'); b.querySelector('span').insertAdjacentHTML('beforeend', '<em>Your answer</em>'); } else b.parentElement.classList.add('tq-rest'); });
    cRes.hidden = false; cRes.innerHTML = resHtml(q, r, r.head || (r.right ? 'Right!' : i < 0 ? 'Time is up.' : 'Not quite.'));
    cRow.hidden = false; cLink.hidden = !q.link; if (q.link) cLink.href = q.link; cGo.textContent = r.next || cur.next || 'Keep driving';
    if (q.clip) { cClip.hidden = false; cClip.innerHTML = clipHtml(q.clip, calm()); const img = $(cClip, 'img'); img.onerror = () => { img.onerror = null; if (q.clip.still) img.src = q.clip.still; }; }
    cGo.focus({ preventScroll: true }); cardEl.scrollTop = q.clip ? 0 : cardEl.scrollHeight; // with a clip the button stays in view, so reading starts at the top
  };
  const close = () => { if (!cur) return; const c = cur; cur = null; root.hidden = true; removeEventListener('keydown', onKey, true); cancelAnimationFrame(c.raf); try { if (c.back && doc.contains(c.back) && c.back !== doc.body) c.back.focus({ preventScroll: true }); else doc.activeElement?.blur?.(); } catch (e) { /* nothing to give focus back to */ } c.onClose(c.picked == null ? -1 : c.picked, c.picked == null); };
  const skip = () => { if (!cur || cur.picked != null || performance.now() - cur.t0 < 350) return; cur.onSkip?.(); close(); };
  const onKey = e => {
    if (!cur) return;
    if (e.code === 'Escape' || e.code === 'KeyP' || e.code === 'KeyX') { e.preventDefault(); e.stopImmediatePropagation(); if (e.code !== 'KeyP' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) cur.picked != null ? close() : skip(); return; } // a question cannot be paused, only answered or skipped
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const n = /^(Digit|Numpad)([1-4])$/.exec(e.code);
    if (cur.picked == null && n && !e.repeat) { e.preventDefault(); if (+n[2] <= cur.q.options.length) { root.classList.add('keys'); pick(+n[2] - 1); } }
    else if (e.code === 'Tab') { e.preventDefault(); move(e.shiftKey ? -1 : 1); }
    else if (e.code === 'ArrowDown' || e.code === 'ArrowRight') { e.preventDefault(); move(1); }
    else if (e.code === 'ArrowUp' || e.code === 'ArrowLeft') { e.preventDefault(); move(-1); }
    else if ((e.code === 'Enter' || e.code === 'Space' || e.code === 'NumpadEnter') && !e.repeat) { if (cur.picked != null && doc.activeElement?.tagName !== 'A') { e.preventDefault(); close(); } else if (!cardEl.contains(doc.activeElement)) e.preventDefault(); }
    e.stopPropagation();
  };
  cList.addEventListener('click', e => { const b = e.target.closest('button'); if (b && cur && cur.picked == null) pick(+b.dataset.i); });
  cSkip.addEventListener('click', skip);
  cGo.addEventListener('click', () => { if (cur && cur.picked != null) close(); });
  root.addEventListener('pointerdown', () => root.classList.remove('keys'));
  $(root, '.tq-veil').addEventListener('pointerdown', e => { e.preventDefault(); (focusables()[0] || cardEl).focus?.({ preventScroll: true }); }); // focus stays in the card
  // gamepad: the stick or the pad moves, A answers. Buttons held when the card opened do not count until let go.
  const padStep = now => {
    if (!cur) return; cur.raf = requestAnimationFrame(padStep);
    const dt = Math.min(.1, (now - cur.last) / 1000); cur.last = now;
    if (cur.limit && cur.picked == null && !doc.hidden && (!hud?.paused || cur.pausedAtOpen)) { cur.left -= dt; const f = Math.max(0, cur.left / cur.limit); cFill.style.transform = `scaleX(${f.toFixed(3)})`; cBar.classList.toggle('low', f < .25); if (cur.left <= 0) { cur.t0 = 0; pick(-1); } }
    let p = null; for (const g of navigator.getGamepads ? navigator.getGamepads() : []) if (g && g.connected) { p = g; break; } if (!p) return;
    const b = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5)), ax = p.axes[0] || 0, ay = p.axes[1] || 0;
    const now_ = { a: b(0), next: b(13) || b(15) || ay > .6 || ax > .6, prev: b(12) || b(14) || ay < -.6 || ax < -.6 }, was = cur.pad;
    if (was) { if (now_.next && !was.next) move(1); if (now_.prev && !was.prev) move(-1);
      if (now_.a && !was.a) { if (cur.picked != null) return close(); if (doc.activeElement === cSkip) return skip(); const i = buttons().indexOf(doc.activeElement); if (i >= 0) pick(i); else move(1); } }
    cur.pad = now_;
  };
  const card = {
    el: root,
    get open() { return !!cur; },
    // open a question. onPick(i) is called at the moment of the answer (i is -1 when time runs out) and may return { right, note, head }.
    // onClose(picked, unanswered) is called once the player has read the answer, or when the card is closed from outside.
    show(q, { title = 'Pop quiz', tag = '', seconds = 0, next = 'Keep driving', skip: skipText = 'Skip', onPick = () => null, onSkip = null, onClose = () => {} } = {}) {
      if (cur) close();
      cSkip.firstChild.textContent = skipText; cur = { q, onPick, onSkip, onClose, picked: null, t0: performance.now(), last: performance.now(), limit: seconds > 0 ? seconds : 0, left: seconds, pad: null, back: doc.activeElement, next, pausedAtOpen: !!hud?.paused };
      root.classList.toggle('touch', isTouch()); root.classList.toggle('tq-calm', calm()); root.classList.remove('keys');
      cardEl.className = 'tq-card' + (q.clip ? ' clip' : '') + (calm() ? '' : ' in'); cH.textContent = title; cTag.textContent = tag;
      cQ.textContent = q.q; cQ.classList.toggle('long', q.q.length > 120);
      const wide = q.options.some(o => o.length > 34);
      cList.className = wide || q.options.length < 3 ? 'one' : ''; cList.innerHTML = q.options.map((o, i) => `<li><button type="button" data-i="${i}" style="--c:${COLORS[i][1]};--t:${COLORS[i][2]}" aria-label="${COLORS[i][0]}: ${esc(o)}"><b aria-hidden="true">${COLORS[i][0]}</b><span>${esc(o)}</span><kbd aria-hidden="true">${i + 1}</kbd></button></li>`).join('');
      cBar.hidden = !cur.limit; cBar.classList.remove('low'); cFill.style.transform = ''; cRes.hidden = true; cRes.innerHTML = ''; cRow.hidden = true; cClip.hidden = true; cClip.innerHTML = '';
      root.hidden = false; cardEl.scrollTop = 0; addEventListener('keydown', onKey, true);
      buttons()[0]?.focus({ preventScroll: true });
      cur.raf = requestAnimationFrame(padStep);
    },
    close,
  };
  return { banner, card, speak };
};
