// "Submit a correction" form. Any element with data-correct opens it.
// Paste the Worker address between the quotes to send notes in the background (see worker/README.md).
// While it is empty, the form opens a filled-in GitHub issue instead.
const CORRECTIONS_URL = '';

{
  const ISSUES = 'https://github.com/morganparadis/family-guy-study-guide/issues/new';
  const LIMITS = { wrong: 1000, right: 1000, source: 300 };
  const box = document.createElement('dialog');
  box.className = 'fix';
  box.setAttribute('aria-labelledby', 'fix-title');
  box.innerHTML = `
    <form novalidate>
      <div class="fix-top"><h2 id="fix-title" tabindex="-1">Submit a correction</h2><button type="button" class="btn" data-close>Close</button></div>
      <div class="fix-fields">
        <p class="fix-about">About: <b></b></p>
        <p>${CORRECTIONS_URL
          ? 'Your note will be posted publicly on GitHub, so leave out anything private. You do not need an account.'
          : 'You need a GitHub account for this. The button opens GitHub in a new tab with your note filled in, and it becomes public when you submit it there.'}</p>
        <div><label for="fix-wrong">What is wrong?</label>
          <textarea id="fix-wrong" name="wrong" rows="4" required aria-describedby="fix-wrong-error"></textarea>
          <p class="fix-error" id="fix-wrong-error"></p></div>
        <div><label for="fix-right">What should it say? (optional)</label>
          <textarea id="fix-right" name="right" rows="3" aria-describedby="fix-right-error"></textarea>
          <p class="fix-error" id="fix-right-error"></p></div>
        <div><label for="fix-source">Where did you see it? (optional)</label>
          <input id="fix-source" name="source" type="text" autocomplete="off" aria-describedby="fix-source-hint fix-source-error">
          <p class="fix-hint" id="fix-source-hint">An episode, a time in it, or a link</p>
          <p class="fix-error" id="fix-source-error"></p></div>
        <div class="fix-trap" aria-hidden="true"><label>Leave this blank<input name="leave_blank" type="text" tabindex="-1" autocomplete="off"></label></div>
        <button class="btn go">${CORRECTIONS_URL ? 'Send correction' : 'Continue on GitHub'}</button>
      </div>
      <p class="fix-status" role="status"></p>
    </form>`;
  document.body.append(box);

  const form = box.querySelector('form'), fields = box.querySelector('.fix-fields'), status = box.querySelector('.fix-status'), send = box.querySelector('.go');
  const label = send.textContent;
  let about, sending = false;

  const say = (text, url, linkText) => {
    status.textContent = text;
    if (!url) return;
    const a = document.createElement('a');
    Object.assign(a, { href: url, target: '_blank', rel: 'noopener', textContent: linkText });
    status.append(' ', a);
  };

  const showError = (name, text) => {
    box.querySelector(`#fix-${name}-error`).textContent = text;
    form.elements[name].setAttribute('aria-invalid', String(!!text));
  };
  const check = name => {
    const text = form.elements[name].value.trim(), max = LIMITS[name];
    showError(name, name === 'wrong' && !text ? 'Tell us what is wrong.'
      : text.length > max ? `This is ${text.length.toLocaleString('en-US')} characters. Shorten it to ${max.toLocaleString('en-US')} or fewer.` : '');
    return form.elements[name].getAttribute('aria-invalid') !== 'true';
  };

  // GitHub refuses very long addresses, so cut the note down until it fits.
  const issueLink = note => {
    for (let max = 1000; ; max -= 100) {
      const cut = text => text.length > max ? Array.from(text).slice(0, max).join('') + '...' : text;
      const body = [`Page: ${note.title}\nhttps://familyguystudyguide.com/${note.page}`, `What is wrong:\n${cut(note.wrong)}`,
        note.right && `What it should say:\n${cut(note.right)}`, note.source && `Source:\n${cut(note.source)}`].filter(Boolean).join('\n\n');
      const url = ISSUES + '?' + new URLSearchParams({ title: 'Correction: ' + note.title, body });
      if (url.length < 7000 || max <= 100) return { url, short: [note.wrong, note.right, note.source].some(text => text.length > max) };
    }
  };

  document.addEventListener('click', e => {
    const opener = e.target.closest?.('[data-correct]');
    if (!opener) return;
    e.preventDefault();
    if (box.open) return;
    if (!sending) {
      if (fields.hidden) { form.reset(); fields.hidden = false; }
      Object.keys(LIMITS).forEach(name => showError(name, ''));
      say('');
      about = { page: location.hash, title: document.title };
      box.querySelector('.fix-about b').textContent = about.title;
    }
    box.showModal();
    (fields.hidden ? box.querySelector('h2') : form.elements.wrong).focus();
  });
  box.querySelector('[data-close]').addEventListener('click', () => box.close());
  // Keep typing here from triggering the site's own keyboard shortcuts.
  box.addEventListener('keydown', e => e.stopPropagation());
  form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (sending) return;
    const bad = Object.keys(LIMITS).filter(name => !check(name));
    if (bad.length) { say(''); form.elements[bad[0]].focus(); return; }
    const note = { ...about, leave_blank: form.elements.leave_blank.value };
    for (const name in LIMITS) note[name] = form.elements[name].value.trim();
    const issue = issueLink(note), cutNote = issue.short ? ' Your note is too long to carry over whole, so copy the rest from here.' : '';

    if (!CORRECTIONS_URL) {
      window.open(issue.url, '_blank', 'noopener');
      say('Finish by submitting the issue on GitHub.' + cutNote, issue.url, 'Open it again');
      return;
    }
    sending = true; send.setAttribute('aria-disabled', 'true'); send.textContent = 'Sending...'; say('Sending your note.');
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 25000);
    let code = 0;
    try {
      const reply = await fetch(CORRECTIONS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(note), signal: stop.signal });
      code = reply.status;
      const { ok, url } = await reply.json();
      if (!reply.ok || !ok) throw new Error('not sent');
      fields.hidden = true;
      if (/^https:\/\/github\.com\//.test(url)) say('Thanks! Your correction was sent.', url, 'See it on GitHub');
      else say('Thanks! Your correction was sent.');
      if (box.open) box.querySelector('h2').focus();
    } catch {
      say((code === 429 ? 'Too many notes were sent just now. Wait a minute and try again, or use a GitHub account.'
        : 'We could not confirm that your note was sent. It is still here, so you can try again or use a GitHub account.') + cutNote, issue.url, 'Open it on GitHub');
    } finally {
      clearTimeout(timer); sending = false; send.removeAttribute('aria-disabled'); send.textContent = label;
    }
  });
}
