import * as L from './logic.js';

// Small helpers: build elements without innerHTML, and keep data on this device only.
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) k in e && !k.includes('-') ? (e[k] = v) : e.setAttribute(k, v); e.append(...kids.flat().filter((x) => x != null && x !== false)); return e; };
const app = document.getElementById('app');
const load = (key, fallback) => { try { return { ...fallback, ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch { return fallback; } };
const save = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* private mode */ } };
const field = (label, input) => el('label', {}, label, input);
app.replaceChildren = (...k) => Element.prototype.replaceChildren.call(app, ...k.flat().filter((x) => x != null && x !== false));
let ctx; const beep = (f, len = 0.08, to = f, type = 'triangle', v = 0.1, at = 0) => { try { ctx ??= new AudioContext(); ctx.resume(); const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + at; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + len); } catch { /* silent */ } }, tune = (...f) => f.forEach((x, i) => beep(x, 0.18, x, 'triangle', 0.1, i * 0.1));

const KEY = 'hacker-dada'; let s = L.newShell(), at = 0; const out = el('pre', { id: 'out', role: 'log' }), inp = el('input', { id: 'in', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, 'aria-label': 'Type a command' }), lab = el('label', { htmlFor: 'in' }), scr = el('div', { id: 'screen', onclick: () => { if (!String(getSelection())) inp.focus({ preventScroll: true }); } }), job = el('p', { id: 'job' }), lv = el('p'), learn = el('p', { id: 'learn', role: 'status' }), keys = el('div', { id: 'keys' }); inp.setAttribute('autocorrect', 'off');
const put = (t, k = '') => { out.append(el('span', { className: k }, t + '\n')); while (out.childNodes.length > 400) out.firstChild.remove(); scr.scrollTop = scr.scrollHeight; }, down = () => { scr.scrollTop = scr.scrollHeight; };
function head() { const l = L.LEVELS[s.level]; lab.textContent = `dada@attic:${L.where(s)}$`; lv.textContent = s.end ? 'Finished' : `Password ${s.level + 1} of ${L.LEVELS.length}`; job.textContent = l ? l.say : 'You have found everything. You can keep looking around.'; }
function run(t) { put(`${lab.textContent} ${t}`, 'you'); const r = L.type(s, t); at = s.history.length; if (r.passed) { tune(523, 659, 784); save(KEY, { n: s.level }); hint = 0; put(`*** ACCESS GRANTED ***`, 'won'); learn.textContent = `You learned: ${r.passed.learn.replace(/`/g, '')}`; if (s.end) end(); else put(L.LEVELS[s.level].say); } else if (r.out === '\f') out.replaceChildren(); else if (r.out) { put(r.out, r.bad ? 'bad' : ''); if (r.bad) beep(170, 0.12, 120, 'square', 0.05); const w = L.LEVELS[s.level]?.word; if (w && !r.bad && r.out.toUpperCase().includes(w) && s.level < 2) put('(Now type the password and press Enter.)', 'won'); } head(); down(); }
function end() { put(`
  Inside the tin box, on top of all her letters, is one page:

  "Beta, the treasure was never on the computer.
   Your Dadi answered every letter. She never told me she kept copies.
   I found them, and learned all this only to hide them well.
   Now go downstairs and ask her about the radio."

  - Dada, 1998`, 'won'); tune(392, 523, 659, 784, 1047); learn.textContent = 'The commands you used work on real Linux and Mac computers too.'; }
let hint = 0; function help() { const l = L.LEVELS[s.level]; if (!l) return; if (hint < l.help.length) { put(`Hint: try  ${l.help[hint++]}`, 'won'); } else put('That was every hint. The password is in what the last one prints. Type the password alone and press Enter.', 'won'); s.hints++; down(); }
const tab = () => { const r = L.finish(s, inp.value); inp.value = r.text; if (r.list.length) { put(r.list.join('  ')); } down(); }, old = (d) => { at = Math.max(0, Math.min(s.history.length, at + d)); inp.value = s.history[at] ?? ''; }; inp.onkeydown = (e) => { if (e.key === 'Tab' && !e.shiftKey && inp.value) { e.preventDefault(); tab(); } else if (e.key === 'ArrowUp') { e.preventDefault(); old(-1); } else if (e.key === 'ArrowDown') { e.preventDefault(); old(1); } else if (e.key.length === 1) beep(900 + Math.random() * 300, 0.015, 600, 'square', 0.012); };
keys.append(...[['Hint', help], ['Finish the word (Tab)', tab], ['Last command (↑)', () => old(-1)], ['|', () => { inp.value += ' | '; }], ['help', () => run('help')]].map(([t, f]) => el('button', { onclick: () => { f(); inp.focus({ preventScroll: true }); } }, t)), el('button', { className: 'plain', onclick: () => { s = L.newShell(); hint = 0; save(KEY, { n: 0 }); out.replaceChildren(); boot(); } }, 'Start from the beginning'));
scr.append(out, el('form', { onsubmit: (e) => { e.preventDefault(); const t = inp.value; inp.value = ''; if (t.trim()) run(t); } }, lab, inp)); app.replaceChildren(el('div', { id: 'top' }, el('h1', {}, 'Hacker Dada'), lv), job, el('div', { id: 'box' }, scr), keys, learn, el('p', {}, 'This is a pretend computer inside the page. Nothing here can touch your real files.'));
function boot() { put('DADA-TECH 486   640K MEMORY OK\nKEYBOARD OK (BISCUIT CRUMBS FOUND)\nLast login: 14 November 1998, by dadi\n'); put(L.LEVELS[s.level]?.say ?? 'Welcome back.', 'won'); if (!s.level) put('Type ls and press Enter to see the files.'); head(); inp.focus({ preventScroll: true }); }
s.level = Math.max(0, Math.min(L.LEVELS.length, Number(load(KEY, { n: 0 }).n) || 0)); s.end = s.level === L.LEVELS.length; boot();
