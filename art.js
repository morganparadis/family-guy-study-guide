// Original cartoon scenes, drawn as SVG. No artwork from the show is used.
const ART = (() => {
  const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g stroke="#16161d" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${body}</g></svg>`;
  const r = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
  const p = (d, f, more = '') => `<path d="${d}" fill="${f}" ${more}/>`;
  const c = (x, y, s, f, more = '') => `<circle cx="${x}" cy="${y}" r="${s}" fill="${f}" ${more}/>`;
  const flat = 'stroke="none"';
  const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${p('M0 40q-30-2-26-24 4-20 28-16Q12-28 44-24q26 2 32 24 34-6 38 18 2 22-26 22z', '#fff')}</g>`;
  const win = (x, y, w, h) => r(x, y, w, h, '#bfe6fa') + p(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`, 'none', 'stroke-width="3"');
  const house = (x, y, wall, roof, door) => `<g transform="translate(${x + 17} ${y + 25}) scale(.85)">
    ${r(178, -62, 26, 60, '#b5523b')}${r(0, 0, 230, 170, wall)}${p('M0 40h230M0 80h230M0 120h230', 'none', 'stroke-width="1.5" opacity=".25"')}
    ${p('M-18 4L60-70H170L248 4z', roof)}${p('M70-70L115-112 160-70z', wall)}
    ${win(26, 22, 44, 44)}${win(160, 22, 44, 44)}${win(160, 100, 48, 44)}${r(20, 92, 50, 52, '#bfe6fa')}
    ${r(92, 88, 46, 82, door)}${c(130, 132, 3, '#ffd23f', 'stroke-width="2"')}${p('M80 88h70l-12-18H92z', roof)}${r(82, 166, 66, 12, '#d9d9d9')}</g>`;
  const bush = (x, y) => p(`M${x} ${y}q-8-30 20-30 10-22 34-10 28-8 28 18 20 4 14 22z`, '#3f8f3a');
  const street = () => svg(1400, 330, r(-20, -20, 1440, 260, '#79c9f1', flat) + cloud(170, 40, 1) + cloud(760, 24, 1.2) + cloud(1190, 60, .9)
    + p('M-20 210Q180 120 420 190T900 170T1420 190V260H-20z', '#a5d977') + r(-20, 232, 1440, 60, '#67b84a')
    + p('M640 180v-86m44 86v-86', 'none') + p('M622 94V52q40-34 80 0v42z', '#e8e8e8') + p('M618 52q44-46 88 0z', '#d8232f')
    + house(70, 92, '#f3e2a4', '#8b5a3c', '#d8232f') + house(390, 92, '#fff', '#5b6b7d', '#2f7d4f') + house(760, 92, '#e9a08a', '#6b4a3a', '#2a5d9f') + house(1090, 92, '#b9d7e8', '#7a3f35', '#f0a92b')
    + bush(320, 264) + bush(1020, 266) + bush(-14, 268) + r(-20, 286, 1440, 60, '#6e7480') + p('M20 312h90m90 0h90m90 0h90m90 0h90m90 0h90m90 0h90m90 0h90m90 0h90', 'none', 'stroke="#ffe066" stroke-width="7"'));
  const stage = () => {
    const steps = [0, 1, 2, 3, 4].map(i => r(420 - i * 0 + i * 34, 296 - i * 32, 560 - i * 68, 34, i % 2 ? '#ffe9a6' : '#fff') + Array.from({ length: 9 - i }, (_, k) => c(446 + i * 34 + k * 63.5, 313 - i * 32, 6, '#ffd23f', 'stroke-width="2"')).join('')).join('');
    return svg(1400, 330, r(-20, -20, 1440, 380, '#5b1d6b', flat) + p('M700-30L330 340H1070z', '#8a3d9c', flat) + p('M700-30L520 340H880z', '#b063c0', flat) + steps
      + [0, 1, 2, 3].map(i => p(`M${-20 + i * 74} -20h78q18 190-8 370h-84q26-180 14-370z`, i % 2 ? '#d8232f' : '#b01824') + p(`M${1420 - i * 74} -20h-78q-18 190 8 370h84q-26-180-14-370z`, i % 2 ? '#d8232f' : '#b01824')).join('')
      + p('M-20-20H1420V26' + Array.from({ length: 12 }, () => 'q-60 52-120 0').join('') + 'z', '#d8232f')
      + `<g transform="translate(700 158) rotate(-8)">${p('M-46 0h92v-62q-46-12-92 0z', '#16161d')}${r(-46, -20, 92, 16, '#d8232f')}<ellipse cx="0" cy="0" rx="72" ry="12" fill="#2b2b35"/></g>` + p('M800 40L880 166', 'none', 'stroke-width="12"') + p('M800 40L808 52M872 154L880 166', 'none', 'stroke="#fff" stroke-width="8"'));
  };
  const mug = (x, y) => p(`M${x + 44} ${y + 18}q34-2 32 22t-32 20`, 'none', 'stroke-width="9"') + r(x, y, 48, 74, '#f5b52e', 'rx="5"') + p(`M${x + 14} ${y + 22}v38m18-38v38`, 'none', 'stroke-width="3" opacity=".4"') + p(`M${x - 6} ${y + 8}q-4-20 16-18 8-16 24-6 24-4 20 18-6 12-16 4-10 12-22 2-14 10-22 0z`, '#fff');
  const bar = () => svg(1400, 330, r(-20, -20, 1440, 380, '#7b4a2d', flat) + Array.from({ length: 15 }, (_, i) => p(`M${i * 100} -20V340`, 'none', 'stroke-width="2" opacity=".35"')).join('')
    + r(90, 122, 360, 14, '#4b2a18') + r(950, 122, 360, 14, '#4b2a18')
    + [110, 160, 210, 260, 310, 360, 405, 970, 1020, 1070, 1120, 1170, 1220, 1265].map((x, i) => p(`M${x} 122V66q0-10 8-14V28h12v24q8 4 8 14v56z`, ['#3f8f3a', '#c9762b', '#79c9f1', '#d8232f', '#ffd23f'][i % 5]) + r(x, 84, 28, 20, '#fff', 'stroke-width="2"')).join('')
    + r(520, 18, 360, 150, '#7fd0f2', 'rx="22"') + p('M700 146C610 146 570 96 600 62c18-16 38-18 52-8 14-20 82-20 96 0 14-10 34-8 52 8 30 34-10 84-100 84z', '#ff9fb0') + p('M700 146L640 62M700 146L672 46M700 146V42M700 146L728 46M700 146L760 62', 'none', 'stroke-width="3"') + c(676, 104, 9, '#fff') + c(724, 104, 9, '#fff') + c(678, 105, 3, '#16161d') + c(722, 105, 3, '#16161d')
    + r(-20, 246, 1440, 24, '#c98a4b') + r(-20, 270, 1440, 80, '#9a5a30') + Array.from({ length: 8 }, (_, i) => r(20 + i * 176, 286, 130, 50, '#87491f', 'rx="6" stroke-width="3"')).join('')
    + mug(180, 172) + mug(330, 172) + mug(1000, 172) + mug(1150, 172));
  // living room wall: window onto the street, frames, lamp, skirting, floor
  const room = () => svg(1400, 620, r(-20, -20, 1440, 560, '#e8c987', flat) + Array.from({ length: 24 }, (_, i) => r(i * 60, -20, 24, 560, '#e2be74', flat)).join('')
    + r(-20, 500, 1440, 26, '#fff') + r(-20, 526, 1440, 120, '#a9683a') + p('M-20 556H1420M-20 588H1420', 'none', 'stroke-width="2" opacity=".35"'));
  return { street, stage, bar, room };
})();

// The site's own logo and walking mascots: an expired coupon and a TV. Original art, not from the show.
const MASCOT = (() => {
  const ink = 'stroke="#111" stroke-linejoin="round" stroke-linecap="round"';
  // a coupon with bites out of both ends
  const slip = (w, h) => { const n = Math.floor(h / 16), t = h / n / 2; return `M0 0H${w}` + `q-9 ${t} 0 ${t * 2}`.repeat(n) + `H0` + `q9 ${-t} 0 ${-t * 2}`.repeat(n) + 'z'; };
  const legs = (x, y) => `<g class="lg a"><path d="M${x} ${y}v22h-10" fill="none"/></g><g class="lg b"><path d="M${x + 26} ${y}v22h-10" fill="none"/></g>`;
  return {
    logo: () => `<svg viewBox="0 0 330 112" aria-hidden="true"><g transform="rotate(-3 165 56)" ${ink} stroke-width="5"><path d="${slip(300, 80)}" transform="translate(17 20)" fill="#111"/><path d="${slip(300, 80)}" transform="translate(12 14)" fill="#ffd60a"/><path d="M78 20v68" stroke-dasharray="7 8" stroke-width="4" fill="none"/>
      <g font-family="Lilita One, Arial Black, sans-serif" stroke="none" text-anchor="middle"><text x="48" y="50" font-size="19" fill="#111">ONE</text><text x="48" y="74" font-size="19" fill="#111">FREE</text><text x="194" y="56" font-size="42" fill="#d2161e" stroke="#111" stroke-width="7" paint-order="stroke" textLength="212" lengthAdjust="spacingAndGlyphs">FAMILY GUY</text><text x="152" y="83" font-size="20" fill="#111">STUDY GUIDE</text></g></g>
      <g transform="rotate(-9 262 82)"><rect x="214" y="68" width="104" height="30" fill="#fff" stroke="#d2161e" stroke-width="5"/><text x="266" y="91" font-family="Lilita One, Arial Black, sans-serif" font-size="23" fill="#d2161e" text-anchor="middle">EXPIRED</text></g></svg>`,
    coupon: () => `<svg viewBox="0 0 120 100" aria-hidden="true"><g ${ink} stroke-width="5">${legs(48, 70)}<path d="${slip(108, 64)}" transform="translate(6 8)" fill="#ffd60a"/><path d="M46 28v7M62 28v7M44 46q10-7 20 0" fill="none"/><g transform="rotate(-10 84 58)"><rect x="54" y="52" width="58" height="17" fill="#fff" stroke="#d2161e" stroke-width="3"/><text x="83" y="65" font-family="Lilita One, Arial Black, sans-serif" font-size="13" fill="#d2161e" stroke="none" text-anchor="middle">EXPIRED</text></g></g></svg>`,
    tv: () => `<svg viewBox="0 0 100 112" aria-hidden="true"><g ${ink} stroke-width="5">${legs(38, 86)}<path d="M50 34L34 12M50 34L68 10" fill="none"/><rect x="8" y="34" width="84" height="56" rx="12" fill="#8c4a26"/><rect x="17" y="43" width="50" height="38" rx="8" fill="#ffd60a"/><circle cx="79" cy="53" r="5" fill="#fff" stroke-width="4"/><path d="M75 68h8M75 76h8M34 55v6M50 55v6M33 69q9 7 18 0" fill="none"/></g></svg>`
  };
})();
