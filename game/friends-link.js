// Driving with friends: how browsers find each other and stay connected.
// A "signal" only introduces them (a few short messages each time somebody joins). After that, cars and events go straight from browser to browser.
//   makeSignal(code, { local, db }) -> { send(object), close(), onmessage, onready, ondown }
//     local: a BroadcastChannel between pages on this computer, for testing. Otherwise Supabase Realtime broadcast over a plain WebSocket.
//   makeRoom({ code, id, fresh, signal, ice, hooks }) -> { ids(), sendAll(text), sendTo(id, text), sendPos(buffer), setDoor(open), leave(), wake() }
import { MAX_PLAYERS, SIGNAL_CHARS, EVENT_CHARS, POS_BYTES, bucket, isId, newId } from './friends-net.js';

// Public helpers that tell a browser its own internet address, so two homes can find each other. They never see the driving.
export const STUN = ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'];
const now = () => performance.now() / 1000;

const localSignal = code => {
  const ch = new BroadcastChannel('fg-drive-' + code), s = { onmessage: null, onready: null, ondown: null, send: d => ch.postMessage(JSON.stringify(d)), close: () => ch.close() };
  ch.onmessage = e => s.onmessage?.(e.data); setTimeout(() => s.onready?.(), 0); return s;
};
// The Phoenix protocol, version 2.0.0, as Supabase documents it: every text frame is [join_ref, ref, topic, event, payload].
const cloudSignal = (code, db) => {
  const topic = 'realtime:fg-drive-' + code, url = `${db.url.replace(/^http/, 'ws')}/realtime/v1/websocket?apikey=${encodeURIComponent(db.key)}&vsn=2.0.0`;
  let ws = null, ref = 0, join = '', ready = false, over = false, tries = 0, beat = 0, waiting = '', again = 0; const queue = [];
  const s = { onmessage: null, onready: null, ondown: null, send(d) { if (ready) say('broadcast', { type: 'broadcast', event: 'sig', payload: d }); else if (queue.length < 20) queue.push(d); },
    close() { over = true; clearInterval(beat); clearTimeout(again); if (ready) say('phx_leave', {}); ready = false; try { ws?.close(1000); } catch { /* already gone */ } } };
  const say = (event, payload, to = topic) => { const r = String(++ref); if (ws?.readyState === 1) ws.send(JSON.stringify([to === topic ? join : null, r, to, event, payload])); return r; };
  const down = () => { clearInterval(beat); ready = false; const w = ws; ws = null; if (w) { w.onclose = w.onmessage = w.onerror = null; try { w.close(); } catch { /* already gone */ } } if (over || again) return; if (++tries > 6) { over = true; s.ondown?.(); return; } again = setTimeout(() => { again = 0; open(); }, Math.min(30000, 1000 * 2 ** (tries - 1)) * (.8 + Math.random() * .4)); };
  const open = () => {
    try { ws = new WebSocket(url); } catch { down(); return; } waiting = '';
    ws.onopen = () => { join = String(++ref); ws.send(JSON.stringify([join, join, topic, 'phx_join', { config: { broadcast: { ack: false, self: false }, presence: { enabled: false }, postgres_changes: [], private: false } }])); beat = setInterval(() => { if (waiting) down(); else waiting = say('heartbeat', {}, 'phoenix'); }, 20000); };
    ws.onclose = ws.onerror = down;
    ws.onmessage = e => { if (typeof e.data !== 'string' || e.data.length > SIGNAL_CHARS * 2) return; let m; try { m = JSON.parse(e.data); } catch { return; } if (!Array.isArray(m) || m.length !== 5) return; const [, r, to, event, p] = m;
      if (event === 'phx_reply' && to === 'phoenix') { if (r === waiting) waiting = ''; }
      else if (to !== topic) return;
      else if (event === 'phx_reply' && r === join) { if (p?.status !== 'ok') { console.warn('friends: could not join', p?.response?.reason); down(); return; } ready = true; tries = 0; for (const d of queue.splice(0)) s.send(d); s.onready?.(); }
      else if (event === 'broadcast' && p?.event === 'sig') s.onmessage?.(p.payload);
      else if (event === 'phx_error' || event === 'phx_close') down(); };
  };
  open(); return s;
};
export const makeSignal = (code, { local, db }) => local ? localSignal(code) : cloudSignal(code, db);

// Everybody is connected to everybody. Of any two, the one with the lower id makes the offer, so they never both call at once.
// hooks: open(id), close(id, why), pos(id, buffer), event(id, text), refused(why), ready(), trouble(id), down()
export const makeRoom = ({ code, id: me, fresh = false, signal, ice = STUN, hooks }) => {
  const peers = new Map(), met = new Set(), out = new Set(), tries = new Map(), timers = new Set(); let over = false, door = true, first = fresh, lastHello = -1e9;
  const many = bucket(40, 15), calls = bucket(12, .5), later = (ms, fn) => { const t = setTimeout(() => { timers.delete(t); if (!over) fn(); }, ms); timers.add(t); };
  const tell = (k, to, more) => { try { signal.send({ v: 1, k, from: me, ...(to ? { to } : {}), ...more }); } catch (e) { console.warn('friends: signal', e); } };
  const live = () => [...peers.values()].filter(p => p.open), fits = id => peers.has(id) || peers.size < MAX_PLAYERS - 1;
  const hello = () => { lastHello = now(); tell('hello', '', first ? { fresh: true } : {}); };

  const drop = (p, why, retry) => { if (peers.get(p.id) !== p) return; peers.delete(p.id); clearTimeout(p.timer); for (const c of [p.pos, p.ev, p.pc]) { if (!c) continue; c.onopen = c.onmessage = c.onclose = c.onconnectionstatechange = c.onicecandidate = null; try { c.close(); } catch { /* closed */ } }
    if (p.open) hooks.close?.(p.id, why); if (!retry || over) return;
    const n = (tries.get(p.id) || 0) + 1; tries.set(p.id, n); if (n > 3) { tries.delete(p.id); hooks.trouble?.(p.id); return; }
    later(1500 * n, () => { if (peers.has(p.id)) return; if (me < p.id) call(p.id); else tell('hello', p.id); }); };
  const make = (id, n) => {
    const pc = new RTCPeerConnection({ iceServers: ice.length ? [{ urls: ice }] : [] }), p = { id, pc, n, open: false, heard: now(), sent: false, extra: [], late: 0, timer: 0, pos: null, ev: null }; peers.set(id, p);
    p.ev = pc.createDataChannel('events', { negotiated: true, id: 0, ordered: true }); p.pos = pc.createDataChannel('cars', { negotiated: true, id: 1, ordered: false, maxRetransmits: 0 }); p.pos.binaryType = p.ev.binaryType = 'arraybuffer';
    pc.ondatachannel = e => e.channel.close();                                                                        // only the two agreed channels
    p.ev.onopen = () => { p.open = true; p.heard = now(); first = false; clearTimeout(p.timer); met.add(id); hooks.open?.(id); later(20000, () => { if (peers.get(id) === p) tries.delete(id); }); };
    p.ev.onclose = () => drop(p, 'lost', true);
    p.ev.onmessage = e => { p.heard = now(); if (typeof e.data === 'string' && e.data.length <= EVENT_CHARS) hooks.event?.(id, e.data); else hooks.bad?.(id); };
    p.pos.onmessage = e => { p.heard = now(); if (e.data instanceof ArrayBuffer && e.data.byteLength === POS_BYTES) hooks.pos?.(id, e.data); else hooks.bad?.(id); };
    pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') drop(p, 'lost', true); };
    pc.onicecandidate = e => { if (p.sent && e.candidate?.candidate && p.late++ < 6) tell('ice', id, { n, c: e.candidate.candidate, mid: e.candidate.sdpMid || '0' }); };
    p.timer = setTimeout(() => drop(p, 'no answer', true), 14000); return p;
  };
  // wait a moment for every way in to be found, so one message carries them all
  const gathered = pc => new Promise(done => { if (pc.iceGatheringState === 'complete') return done(); const t = setTimeout(done, 1500); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); done(); } }); });
  const describe = async (p, k) => { await p.pc.setLocalDescription(); await gathered(p.pc); if (over || peers.get(p.id) !== p) return; p.sent = true; tell(k, p.id, { n: p.n, sdp: p.pc.localDescription.sdp }); };
  const call = async id => { if (!fits(id)) return; const old = peers.get(id); if (old) drop(old, 'again'); const p = make(id, newId()); try { await describe(p, 'offer'); } catch (e) { console.warn('friends: call failed', e.message); drop(p, 'failed', true); } };
  const hear = async (p, type, sdp) => { await p.pc.setRemoteDescription({ type, sdp }); p.ready = true; for (const c of p.extra.splice(0)) await p.pc.addIceCandidate(c).catch(() => {}); };
  const goodSdp = s => typeof s === 'string' && s.length < 9000 && s.startsWith('v=0') && /\nm=application /.test(s) && !/\nm=(audio|video)/.test(s);

  signal.onmessage = async raw => {
    if (over || !many(now())) return; let d = raw; if (typeof raw === 'string') { if (raw.length > SIGNAL_CHARS) return; try { d = JSON.parse(raw); } catch { return; } }
    if (!d || typeof d !== 'object' || d.v !== 1 || !isId(d.from) || d.from === me || out.has(d.from) || (d.to !== undefined && d.to !== me)) return; const id = d.from, p = peers.get(id), known = met.has(id), alone = !live().length;
    if (d.k === 'hello') { if (p?.open && now() - p.heard < 4) return; if (!door && !known) return tell('shut', id); if (d.fresh === true && !first && !known) return tell('taken', id); if (!fits(id)) return tell('full', id); if (me < id) { if (calls(now()) && !(p && !p.open)) call(id); } else tell('hi', id); }
    else if (d.k === 'hi') { if (d.to === me && me < id && !p && fits(id) && calls(now())) call(id); }
    else if (['taken', 'full', 'shut'].includes(d.k)) { if (d.to === me && alone && now() - lastHello < 10 && (d.k !== 'taken' || first)) hooks.refused?.(d.k); }
    else if (d.k === 'offer') { if (d.to !== me || !(id < me) || !isId(d.n) || !goodSdp(d.sdp) || !calls(now()) || (!door && !known)) return; if (p) drop(p, 'again'); if (!fits(id)) return tell('full', id); const q = make(id, d.n); try { await hear(q, 'offer', d.sdp); await describe(q, 'answer'); } catch (e) { console.warn('friends: answer failed', e.message); drop(q, 'failed'); } }
    else if (d.k === 'answer') { if (d.to !== me || !p || p.n !== d.n || p.ready || !goodSdp(d.sdp)) return; try { await hear(p, 'answer', d.sdp); } catch (e) { console.warn('friends: bad answer', e.message); drop(p, 'failed', true); } }
    else if (d.k === 'ice') { if (d.to !== me || !p || p.n !== d.n || typeof d.c !== 'string' || d.c.length > 400 || !d.c.startsWith('candidate:') || (p.got = (p.got || 0) + 1) > 8) return; const c = { candidate: d.c, sdpMid: typeof d.mid === 'string' ? d.mid.slice(0, 8) : '0' }; if (p.ready) p.pc.addIceCandidate(c).catch(() => {}); else p.extra.push(c); }
    else if (d.k === 'bye') { if (p && !p.open) drop(p, 'left'); }
  };
  signal.onready = () => { if (over) return; hooks.ready?.(); hello(); for (const t of [2500, 7000]) later(t, () => { if (!peers.size) hello(); }); };
  signal.ondown = () => { if (!over) hooks.down?.(); };
  const watch = setInterval(() => { for (const p of [...peers.values()]) if (p.open && now() - p.heard > 15) drop(p, 'lost', true); }, 2000);
  const put = (p, text) => { try { if (p.ev.readyState === 'open' && p.ev.bufferedAmount < 60000) { p.ev.send(text); return true; } } catch { /* closing */ } return false; };
  return {
    code, get size() { return live().length; }, ids: () => live().map(p => p.id),
    sendAll(text) { for (const p of peers.values()) if (p.open) put(p, text); }, sendTo(id, text) { const p = peers.get(id); return !!p?.open && put(p, text); },
    sendPos(buf) { for (const p of peers.values()) if (p.open && p.pos.readyState === 'open' && p.pos.bufferedAmount < 400) { try { p.pos.send(buf); } catch { /* closing */ } } },
    setDoor(open) { door = open; }, drop(id, why) { if (why === 'noise') out.add(id); const p = peers.get(id); if (p) drop(p, why); },
    wake() { if (!over && now() - lastHello > 5) hello(); },                                                           // back after the page was asleep
    leave() { if (over) return; for (const p of peers.values()) if (p.open) put(p, '{"e":"bye"}'); else tell('bye', p.id); over = true; clearInterval(watch); for (const t of timers) clearTimeout(t); const all = [...peers.values()]; peers.clear(); setTimeout(() => { for (const p of all) { clearTimeout(p.timer); try { p.pc.close(); } catch { /* closed */ } } signal.close(); }, 150); },
  };
};
