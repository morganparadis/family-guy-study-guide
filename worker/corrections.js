// Cloudflare Worker: takes a note from the site's correction form and opens a GitHub issue.
// Setup steps are in README.md. It never logs or passes on the sender's IP address.
const SITE = 'https://familyguystudyguide.com';
const LOCAL = 'http://localhost:4173';
const REPO = 'morganparadis/family-guy-study-guide';
const MAX_BYTES = 16384;
const LIMITS = { wrong: 1000, right: 1000, source: 300, title: 200, page: 200 };

// Reads the body, giving up as soon as it is too big. Returns null if so.
async function readBody(request) {
  const chunks = [];
  let size = 0;
  if (request.body) {
    const reader = request.body.getReader();
    for (let part; !(part = await reader.read()).done;) {
      size += part.value.length;
      if (size > MAX_BYTES) return null;
      chunks.push(part.value);
    }
  }
  return new Blob(chunks).text();
}

// Tidies line endings and drops invisible control and text-direction characters.
const clean = text => text.replace(/\r\n?/g, '\n')
  .replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b\u200e\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g, ' ').trim();

// Puts text in a code block, where GitHub ignores mentions, HTML, images, and links.
// The fence is longer than any run of backticks inside, so the text cannot close it.
function codeBlock(text) {
  const longest = Math.max(0, ...(text.match(/`+/g) || []).map(run => run.length));
  const fence = '`'.repeat(Math.max(3, longest + 1));
  return `${fence}text\n${text}\n${fence}`;
}

// Checks the note and returns its tidied fields, or null if anything is off.
function readNote(data) {
  const note = {};
  for (const [name, max] of Object.entries(LIMITS)) {
    const value = data[name] ?? '';
    if (typeof value !== 'string' || value.length > max) return null;
    note[name] = clean(value);
  }
  return note.wrong ? note : null;
}

function buildIssue(note) {
  const page = /^#[\w/%.-]+$/.test(note.page) ? note.page : '';
  const about = note.title.replace(/[^\p{L}\p{N} .,:'"!?()&-]/gu, ' ').replace(/\s+/g, ' ').trim() || 'the site';
  const parts = [`Sent from the correction form on ${SITE}/${page}`, '**What is wrong**', codeBlock(note.wrong)];
  if (note.right) parts.push('**What it should say**', codeBlock(note.right));
  if (note.source) parts.push('**Source**', codeBlock(note.source));
  return { title: `Correction: ${about}`, body: parts.join('\n\n') };
}

const postIssue = (issue, token) => fetch(`https://api.github.com/repos/${REPO}/issues`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'User-Agent': 'family-guy-study-guide-corrections',
    'X-GitHub-Api-Version': '2026-03-10',
  },
  body: JSON.stringify(issue),
  signal: AbortSignal.timeout(10000),
});

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowed = origin === SITE || (origin === LOCAL && env.ALLOW_LOCAL === 'true');
    const headers = { Vary: 'Origin', 'Cache-Control': 'no-store' };
    if (allowed) headers['Access-Control-Allow-Origin'] = origin;
    const reply = (status, data) => Response.json(data, { status, headers });
    const refuse = (status, error) => reply(status, { ok: false, error });

    if (!allowed) return refuse(403, 'Not allowed');
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { ...headers, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    }
    if (request.method !== 'POST') return refuse(405, 'Not allowed');
    if (!/^application\/json\s*(;|$)/i.test(request.headers.get('Content-Type') || '')) return refuse(415, 'Send JSON');

    try {
      if (env.RATE_LIMITER) {
        const { success } = await env.RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
        if (!success) return refuse(429, 'Too many notes');
      }

      const text = await readBody(request);
      if (text === null) return refuse(413, 'Too long');
      let data;
      try { data = JSON.parse(text); } catch { return refuse(400, 'Check the note'); }
      if (!data || typeof data !== 'object') return refuse(400, 'Check the note');
      if (data.leave_blank) return reply(201, { ok: true }); // a bot filled the hidden field: pretend it worked
      const note = readNote(data);
      if (!note) return refuse(400, 'Check the note');

      const issue = buildIssue(note);
      let result = await postIssue({ ...issue, labels: ['correction'] }, env.GITHUB_TOKEN);
      if (result.status === 422) result = await postIssue(issue, env.GITHUB_TOKEN); // in case the label was the problem
      if (result.status !== 201) {
        console.error('GitHub answered', result.status);
        return refuse(502, 'Could not send');
      }
      const { html_url: url } = await result.json().catch(() => ({}));
      return reply(201, { ok: true, url });
    } catch (error) {
      console.error('Could not send:', error.name);
      return refuse(502, 'Could not send');
    }
  },
};
