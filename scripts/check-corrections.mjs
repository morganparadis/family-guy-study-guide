// Tests the correction form's Worker with a pretend GitHub: node scripts/check-corrections.mjs
import fs from 'node:fs';
const source = fs.readFileSync(new URL('../worker/corrections.js', import.meta.url));
const { default: worker } = await import('data:text/javascript;base64,' + source.toString('base64'));

const SITE = 'https://familyguystudyguide.com', IP = '203.0.113.7', TOKEN = 'pretend-token';
const good = { wrong: 'The season is wrong.', right: 'Season 4', source: 'The episode', page: '#ep/S04E01', title: 'An episode', leave_blank: '' };
let calls, statuses, logs, bad = 0;
globalThis.fetch = async (url, options) => {
  calls.push({ url, ...options, issue: JSON.parse(options.body) });
  const status = statuses.shift() ?? 201;
  if (status === 'down') throw new TypeError('private detail');
  return Response.json(status === 201 ? { html_url: 'https://github.com/x/y/issues/1' } : { message: 'private detail' }, { status });
};
console.error = (...words) => logs.push(words.join(' '));

async function send(note = good, { origin = SITE, method = 'POST', type = 'application/json', env = {}, github = [] } = {}) {
  calls = []; statuses = [...github]; logs = [];
  const headers = { 'Content-Type': type, 'CF-Connecting-IP': IP };
  if (origin) headers.Origin = origin;
  const body = method === 'POST' ? (typeof note === 'string' ? note : JSON.stringify(note)) : undefined;
  const reply = await worker.fetch(new Request('https://worker.example/', { method, headers, body }), { GITHUB_TOKEN: TOKEN, ...env });
  const text = await reply.text();
  return { status: reply.status, headers: reply.headers, text, data: text ? JSON.parse(text) : null };
}
const test = async (name, run) => {
  let ok = false;
  try { ok = await run(); } catch (error) { console.log(error); }
  if (!ok) bad++;
  console.log(ok ? 'ok  ' : 'FAIL', name);
};
const refused = (reply, status) => reply.status === status && reply.data.ok === false && calls.length === 0;
// The lines GitHub would treat as formatted text: everything outside the code blocks.
const outside = body => {
  let fence = 0;
  return body.split('\n').filter(line => {
    const run = line.match(/^ {0,3}(`{3,})([^`]*)$/);
    if (!fence && run) { fence = run[1].length; return false; }
    if (fence) { if (run && run[1].length >= fence && !run[2].trim()) fence = 0; return false; }
    return true;
  }).join('\n') + (fence ? '\nUNCLOSED' : '');
};

await test('valid note makes one labeled issue', async () => {
  const r = await send(), [c] = calls;
  return r.status === 201 && r.data.ok && r.data.url.endsWith('/issues/1') && calls.length === 1 && r.headers.get('Access-Control-Allow-Origin') === SITE
    && c.url === 'https://api.github.com/repos/morganparadis/family-guy-study-guide/issues' && c.headers.Authorization === 'Bearer ' + TOKEN && c.headers['User-Agent']
    && c.issue.title === 'Correction: An episode' && c.issue.labels[0] === 'correction' && c.issue.body.includes(good.wrong) && c.issue.body.includes(SITE + '/#ep/S04E01');
});
await test('IP address stays out of the issue and logs', async () => {
  await send(good, { github: [500] });
  return calls.length === 1 && logs.length === 1 && !(JSON.stringify(calls) + logs).includes(IP);
});
await test('wrong origin', async () => {
  const r = await send(good, { origin: 'https://example.com' });
  return refused(r, 403) && !r.headers.get('Access-Control-Allow-Origin');
});
await test('no origin', async () => refused(await send(good, { origin: null }), 403));
await test('localhost only when allowed', async () => {
  const origin = 'http://localhost:4173';
  return refused(await send(good, { origin }), 403) && (await send(good, { origin, env: { ALLOW_LOCAL: 'true' } })).status === 201;
});
await test('preflight', async () => {
  const r = await send(good, { method: 'OPTIONS' });
  return r.status === 204 && r.headers.get('Access-Control-Allow-Origin') === SITE && r.headers.get('Access-Control-Allow-Headers') === 'Content-Type' && !calls.length;
});
await test('GET is refused', async () => refused(await send(good, { method: 'GET' }), 405));
await test('wrong content type', async () => refused(await send(good, { type: 'text/plain' }), 415));
await test('honeypot looks sent but is dropped', async () => {
  const r = await send({ ...good, leave_blank: 'spam' });
  return r.status === 201 && r.data.ok && !calls.length;
});
await test('missing text', async () => refused(await send({ ...good, wrong: ' \n ' }), 400) && refused(await send({}), 400));
await test('malformed JSON', async () => refused(await send('{'), 400) && refused(await send('null'), 400) && refused(await send({ wrong: ['x'] }), 400));
await test('field too long', async () => refused(await send({ ...good, wrong: 'x'.repeat(1001) }), 400) && refused(await send({ ...good, source: 'x'.repeat(301) }), 400));
await test('longest allowed note', async () => (await send({ ...good, wrong: '\u6f22'.repeat(1000), right: '\u6f22'.repeat(1000), source: '\u6f22'.repeat(300) })).status === 201);
await test('body too big', async () => refused(await send({ ...good, extra: 'x'.repeat(20000) }), 413));
await test('fence breakout', async () => {
  for (const ticks of ['```', '``````', '`'.repeat(40)]) for (const line of ['\n', '\r']) {
    await send({ ...good, wrong: `a${line}${ticks}${line}<img src=x> @someone`, right: `${ticks}${line}[link](https://example.com)`, source: ticks });
    if (/<img|@|\]\(|UNCLOSED/.test(outside(calls[0].issue.body))) return false;
  }
  return true;
});
await test('mentions and markup stay out of the title and page link', async () => {
  await send({ ...good, wrong: '@someone', title: '@someone <b> [x](y) `z` #12', page: '#x) @someone ![a](b)' });
  const { title, body } = calls[0].issue;
  return !/[@<>[\]`#]/.test(title) && !/@|!\[/.test(outside(body)) && body.includes('```text\n@someone\n```');
});
await test('retries once without the label', async () => {
  const r = await send(good, { github: [422, 201] });
  return r.status === 201 && calls.length === 2 && !('labels' in calls[1].issue);
});
await test('GitHub failure gives a generic error', async () => {
  for (const status of [401, 403, 500, 'down']) {
    const r = await send(good, { github: [status] });
    if (r.status !== 502 || r.data.ok || /private|token/i.test(r.text + logs) || !r.headers.get('Access-Control-Allow-Origin')) return false;
  }
  return true;
});
await test('rate limit', async () => {
  let key;
  const limiter = success => ({ RATE_LIMITER: { limit: async o => { key = o.key; return { success }; } } });
  return refused(await send(good, { env: limiter(false) }), 429) && key === IP && (await send(good, { env: limiter(true) })).status === 201;
});

console.log(bad ? `${bad} failed` : 'All passed');
process.exit(bad ? 1 : 0);
