// The "Races and stunts" screen: every course with its medals and best times, and the stunt goals.
import { MEDALS, ORDINAL } from './races-data.js';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const medal = (n, text) => `<span class="medal m${n}"><i aria-hidden="true"></i>${text || MEDALS[n]}</span>`;
export const racesScreen = R => {
  const clock = R.clockOf, all = R.courses(), st = R.stunts(), row = c => `<li><div><h3>${esc(c.title)}</h3><p>${esc(c.brief)}</p><p class="meta">${esc(c.level)}, ${c.miles.toFixed(1)} miles${c.laps > 1 ? ` in ${c.laps} laps` : ''}, ${c.rivals} rivals</p>
<p class="meta">${medal(c.medal)} ${c.time ? `Best race ${ORDINAL[c.place]}, ${clock(c.time)}` : 'Not raced yet'}<br>${medal(c.trialMedal)} ${c.trial ? `Best time trial ${clock(c.trial)}` : 'No time trial yet'}${c.times && c.trialMedal < 3 ? `, ${MEDALS[c.trialMedal + 1].toLowerCase()} takes ${clock(c.times[c.trialMedal + 1])}` : ''}</p></div>
<div class="row"><button class="btn go" data-act="race" data-v="race:${c.id}" data-k="r:${c.id}">Race<span class="sr">: ${esc(c.title)}</span></button><button class="btn" data-act="race" data-v="trial:${c.id}" data-k="t:${c.id}">Time trial<span class="sr">: ${esc(c.title)}</span></button></div></li>`;
  const best = g => !g.best ? 'Not done yet' : g.counts ? `Best: ${Math.round(g.best * 10) / 10}${g.unit}` : g.medal < 3 ? '' : 'All three done', next = g => g.medal > 2 ? '' : `${MEDALS[g.medal + 1]}: ${esc(g.steps[g.medal])}. `;
  const won = all.reduce((n, c) => n + (c.medal > 0) + (c.trialMedal > 0), 0) + st.filter(g => g.medal).length;
  return { title: 'Races and stunts', html: `<p>Race for medals, then come back alone and beat your own ghost. Look for orange stars on the map for races and blue stars for stunt ramps. <b>${won} of ${all.length * 2 + st.length}</b> medals so far.</p>
<section class="dx-chapter"><h2>Street races</h2><p>Drive through every gate. A question arch on the way gives a boost if you pick the right answer, and costs a little speed if you do not.</p><ul class="dx-rows">${all.map(row).join('')}</ul></section>
<section class="dx-chapter"><h2>Stunts</h2><p>Once the car is in the air, steer to spin and tap the brake to flip. Any ramp counts.</p><ul class="dx-rows">${st.map(g => `<li><div><h3>${esc(g.title)}</h3><p>${esc(g.text)}${g.text ? '. ' : ''}${next(g)}</p><p class="meta">${medal(g.medal)} ${best(g)}</p></div>${g.ramp ? `<button class="btn go" data-act="race" data-v="ramp:${g.ramp}" data-k="s:${g.id}">Go there<span class="sr">: ${esc(g.title)}</span></button>` : ''}</li>`).join('')}</ul></section>` };
};
