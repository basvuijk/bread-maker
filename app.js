/*
 * Bread maker panel. Pages: home, recipes, make, pantry, help.
 * Same ideas as the wall panel: one adaptive card, colour only where it means something, undo instead of "are you sure".
 */
{
const $ = (i) => document.getElementById(i);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ic = (n, s = 26) => `<svg class="i" width="${s}" height="${s}" viewBox="0 -960 960 960" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;
const MIN = 60000, two = (n) => String(n).padStart(2, '0');
const now = () => new Date();
const hm = (d) => { d = new Date(d); return two(d.getHours()) + ':' + two(d.getMinutes()); };
const dur = (m) => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? h + ' h' + (r ? ' ' + r + ' min' : '') : r + ' min'; };
const colon = (m) => Math.floor(m / 60) + ':' + two(Math.round(m) % 60);
const low = (s) => s[0].toLowerCase() + s.slice(1);
const day = (t) => { const a = new Date(t), b = now(); return a.toDateString() === b.toDateString() ? '' : a - b < 0 ? ' yesterday' : ' tomorrow'; };
const R = Object.fromEntries(RECIPES.map((r) => [r.id, r]));
const canLater = (r) => r?.t && MENU[r.m].timer;
const CATS = [['bread', 'Bread', 'loaf'], ['dough', 'Dough', 'pizza'], ['gf', 'Gluten free', 'leaf'], ['sweet', 'Cake and jam', 'cake'], ['hand', 'By hand', 'hand']];

/* ---------- state, kept in this browser */
const KEY = 'bread-maker-panel-1';
let S = { v: 'home', r: 'white', z: {}, cr: {}, done: {}, have: ['wflour', 'yeast', 'salt', 'sugar', 'butter', 'oil', 'milk', 'egg'], fresh: 1, list: {}, run: null, plan: null, later: 0, awake: true, ntfy: { on: false, code: '', sent: {} }, cat: 'all', f: {}, q: '', seen: 'olive' };
const take = (d) => { if (d && typeof d === 'object' && R[d.r]) S = { ...S, ...d }; };
try { take(JSON.parse(localStorage.getItem(KEY))); } catch (e) { /* first visit */ }
/* The iOS app sets window.PanelHost: it keeps the state on the phone and sends the alerts. In a browser it is not there */
const HOST = window.PanelHost;
take(HOST?.state);
if (S.run && !R[S.run.r]) S.run = null;
if (S.plan && !canLater(R[S.plan.r])) S.plan = null;
if (!R[S.seen]) S.seen = 'olive';
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* works without */ } };
const save = () => { store(); host(); };

/* Keep the screen on while the app is open, where the browser allows it */
let lock = null;
async function stayOn(on) {
  if (HOST || !navigator.wakeLock) return;
  try {
    if (on && (!lock || lock.released) && !document.hidden) lock = await navigator.wakeLock.request('screen');
    if (!on && lock) { const l = lock; lock = null; await l.release(); }
  } catch (e) { /* not allowed here */ }
}
/* Alerts for the web app: ntfy.sh keeps each message until its time and sends it to the free ntfy app.
   Off until the person turns it on. The code (topic) is random, because whoever knows it can read the messages */
const NTFY = window.WEBAPP && !HOST ? 'https://ntfy.sh/' : '';
const alertsOn = () => !!(HOST || (NTFY && S.ntfy.on));
const newCode = () => 'brood-' + [...crypto.getRandomValues(new Uint8Array(16))].map((x) => 'abcdefghjkmnpqrstuvwxyz23456789'[x % 31]).join('');
const post = (path, o) => fetch(NTFY + S.ntfy.code + path, o).then((x) => { if (!x.ok) throw new Error(x.status); });
let syncing = false, wait;
function sync() { if (NTFY && S.ntfy.code) { clearTimeout(wait); wait = setTimeout(doSync, 900); } }
async function doSync() {
  if (syncing) return sync();
  syncing = true;
  const n = S.ntfy, t = Date.now(), want = Object.fromEntries((n.on ? alerts() : []).filter((x) => x.at > t + 15000).map((x) => [x.id + '-' + x.set.toString(36), x]));
  let bad = false;
  try {
    for (const k of Object.keys(n.sent)) if (!want[k]) { if (n.sent[k] > t) await post('/' + k, { method: 'DELETE' }); delete S.ntfy.sent[k]; }
    for (const k in want) if (n.sent[k] !== want[k].at) {
      await post('/' + k, { method: 'POST', body: want[k].body, headers: { Title: want[k].title, At: String(Math.round(want[k].at / 1000)), Priority: 'high' } });
      S.ntfy.sent[k] = want[k].at;
    }
  } catch (e) { bad = true; }
  syncing = false;
  if (bad !== !!S.ntfy.bad) { S.ntfy.bad = bad; if (bad) toast('Alerts could not be set. This is tried again when you are online'); if (S.v === 'alerts') { draw(); return; } }
  store();
}

let sent = '';
function host() {
  stayOn(S.awake);
  sync();
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', { day: '#A9D0E4', gold: '#B4CCE2', dusk: '#14293F', night: '#0E1A29' }[sky()]);
  if (!HOST) return;
  HOST.save(JSON.stringify(S));
  HOST.night(['dusk', 'night'].includes(sky()));
  HOST.awake(S.awake);
  const a = alerts(), j = JSON.stringify(a);
  if (j !== sent) { sent = j; HOST.alerts(a); }
}
function alerts() {
  const stamp = (l, set) => l.map((x) => ({ ...x, set })), p = S.plan, q = p && R[p.r], out = stamp(q ? [
    { id: 'plan', at: comeBack(q, p.ready), title: 'Set the bread maker', body: `${q.n}, menu ${q.m}, timer ${colon((p.ready - comeBack(q, p.ready)) / MIN)}. Ready at ${hm(p.ready)}` },
    { id: 'last', at: p.ready - (q.min + 20) * MIN, title: 'Last chance for ' + low(q.n), body: `Press start within 20 minutes to have it ready at ${hm(p.ready)}` },
  ].filter((x) => x.at > p.set && (x.id === 'plan' || (x.at > comeBack(q, p.ready) + 30 * MIN && new Date(x.at).getHours() >= 8 && new Date(x.at).getHours() < 22))) : [], p?.set || 0);
  if (!S.run) return out;
  const u = S.run, r = R[u.r], b = MENU[r.m].beep, text = beepText(r, u.begin), w = takeOut(r), hot = MENU[r.m].ph[3];
  return [...out, ...stamp([
    b?.at && text && { id: 'beep', at: u.begin + (b.at - 1) * MIN, title: r.n + ': almost time to help', body: text },
    { id: 'ready', at: u.ready, title: r.n + ' is ready', body: w === 'bread' ? 'Take it out now with dry oven gloves and let it cool on a rack' : hot ? 'The pan is hot, so use dry oven gloves' : 'Time for the next step' },
    (w === 'bread' || w === 'cake') && { id: 'late', at: u.ready + 10 * MIN, title: 'Is the ' + w + ' out of the pan?', body: 'Left in the pan it gets damp. Tap “It is out” to stop this reminder' },
  ].filter((x) => x && x.at > (u.set || 0)), u.set || 0)];
}

/* ---------- recipe helpers */
const zi = (r) => Math.min(S.z[r.id] ?? (r.sizes[1] === 'L' ? 1 : 0), r.sizes.length - 1);
const items = (r, z = zi(r)) => r.ing.map((i, k) => ({ ...i, k, q: i.amt[z] })).filter((i) => i.q !== '-');
const crusts = { L: 'Light', M: 'Medium', D: 'Dark' };
const crustOf = (r) => (r.crust ? S.cr[r.id] || (r.crust.includes('M') ? 'M' : r.crust[0]) : null);
const bladeOf = (r) => MENU[r.m].blade || 'bread';
const missing = (r, z = zi(r)) => [...new Set(items(r, z).map((i) => i.id))].filter((id) => id !== 'water' && !S.have.includes(id));
const doneOf = (r) => S.done[r.id] || (S.done[r.id] = []);
const early = (r) => items(r).filter((i) => 'ypdcb'.includes(i.where));
const keyOf = (i) => i.k;
const nextOf = (r) => { const d = doneOf(r); if (!d.includes('blade')) return 'blade'; const i = early(r).find((x) => !d.includes(x.k)); return i ? i.k : null; };
const PLACE = { y: 'into the yeast dispenser', p: 'into the bread pan', d: 'into the raisin and nut dispenser', b: 'into a mixing bowl', c: 'into the sourdough cup', h: 'by hand', x: 'to finish' };
const nm = (id) => ING[id][0];

/* amounts add up on the shopping list */
const kilo = (g) => (g >= 1000 ? Math.round(g / 10) / 100 + ' kg' : Math.round(g * 10) / 10 + ' g');
const COUNT = { egg: ['egg', 'eggs', 50], lemon: ['lemon', 'lemons', 100], van: ['pod', 'pods', 4] }; // also bought by the piece, with the weight of one
function needs() {
  const o = {};
  const put = (i, z) => {
    if (i.id === 'water') return;
    const x = o[i.id] || (o[i.id] = { id: i.id, g: 0, c: 0 });
    if (i.shop === 0 || !/^[\d.]+ g$/.test(i.q)) return;
    const w = COUNT[i.id], n = w && (i.shop ?? numOf(i.man[z]));
    x.c += n || 0; x.g += w ? (i.shop || i.id !== 'egg' ? n * w[2] : parseFloat(i.q)) : parseFloat(i.q);
  };
  for (const id in S.list) { const r = R[id]; if (!r) continue;
    const z = Math.min(S.list[id], r.sizes.length - 1); for (const i of items(r, z)) if (i.id === 'starter' && !S.have.includes('starter')) items(R.starter).forEach((j) => put(j, 0)); else put(i, z); }
  return Object.values(o).map((x) => ({ ...x, q: x.g ? kilo(x.g) + (x.c ? `, ${x.c === .5 ? '½' : x.c} ${COUNT[x.id][x.c > 1 ? 1 : 0]}` : '') : '' }));
}
const toBuy = () => needs().filter((x) => !S.have.includes(x.id));

/* ---------- time */
const total = (r) => r.min;

/* You can plan up to 24 hours ahead. The machine's own timer stops earlier (13 hours, 9 for sourdough),
   so for a later finish the panel says from when you can press start, and reminds you */
const HALF = 30 * MIN, AHEAD = 24, STEP = 10 * MIN;
const wish = (r) => (S.plan?.r === r.id ? S.plan.ready : S.later);
function laterFor(r) { // the finish time, or 0 for "now"
  if (!wish(r) || !canLater(r)) return 0;
  const lo = Date.now() + total(r) * MIN, hi = Date.now() + AHEAD * 60 * MIN;
  return Math.min(Math.max(wish(r), Math.ceil(lo / STEP) * STEP), Math.floor(hi / STEP) * STEP);
}
const limit = (r) => MENU[r.m].timer * 60;
const pressAt = (r, t) => t - limit(r) * MIN; // the first moment the machine's timer can reach t
/* When to come back: as soon as the timer can reach it, but not in the night if the morning is still in time */
function comeBack(r, t) {
  const a = pressAt(r, t), d = new Date(a), h = d.getHours() + d.getMinutes() / 60;
  if (h >= 7.5 && h < 22.6) return a;
  if (h > 12) d.setDate(d.getDate() + 1);
  d.setHours(7, 30, 0, 0);
  return +d <= t - (total(r) + 20) * MIN ? +d : a;
}
const tooEarly = (r, t) => t && pressAt(r, t) > Date.now();
const timerSet = (r, t) => Math.min(limit(r), Math.round((t - Date.now()) / MIN / 10) * 10);
function morning(r) { const d = now(); d.setHours(7, 30, 0, 0); if (d - Date.now() < total(r) * MIN) d.setDate(d.getDate() + 1); return d - Date.now() <= AHEAD * 60 * MIN ? +d : 0; }
const PH = ['Rest', 'Knead', 'Rise', 'Bake'];
function phase(run) {
  const m = MENU[R[run.r].m], t = Date.now();
  if (t < run.begin) return 'waiting to start';
  const sum = m.ph.reduce((a, b) => a + b), at = (t - run.begin) / (run.ready - run.begin) * sum;
  let a = 0; for (let i = 0; i < 4; i++) { a += m.ph[i]; if (at < a) return m.cook ? 'cooking' : ['resting', 'kneading', 'rising', 'baking'][i]; }
  return 'done';
}
/* Rough sunrise and sunset for the Netherlands, in minutes */
function sun() {
  const d = now(), n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), rad = Math.PI / 180;
  const dec = -23.44 * Math.cos(rad * 360 / 365 * (n + 10)), b = rad * 360 / 365 * (n - 81);
  const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const ha = Math.acos((Math.sin(-.833 * rad) - Math.sin(52.1 * rad) * Math.sin(dec * rad)) / (Math.cos(52.1 * rad) * Math.cos(dec * rad))) / rad * 4;
  const noon = 720 - 4 * 5.2 - eot - d.getTimezoneOffset();
  return [noon - ha, noon + ha];
}
function sky() { const d = now(), t = d.getHours() * 60 + d.getMinutes(), [a, b] = sun(); return t < a - 35 || t > b + 60 ? 'night' : t < a + 10 || t > b - 5 ? 'dusk' : t < a + 70 || t > b - 75 ? 'gold' : 'day'; }

/* ---------- a small picture for every recipe, coloured by what is in it */
const lum = (h) => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000; };
const SPK = 'raisin sultana currant mfruit peel cherry tomato olives pecan walnut chest poppy linseed pumpkin sunfl sesame bacon cheese straw apri apple peach oats bran choc tea'.split(' ');
function art(r, cls = 'art') {
  const has = (...a) => r.ing.some((i) => a.includes(i.id)), f = r.ing.filter((i) => ING[i.id][3] === 'flour');
  const crumb = has('cocoa') ? '#6B4230' : has('matcha') ? '#B5C684' : has('tjuice', 'vjuice') ? '#EFB077' : f[0]?.id === 'whole' ? '#D2AB78' : f[0]?.id === 'rye' ? '#AF8E69' : has('egg', 'butter') && r.a !== 'loaf' ? '#F6DC9A' : '#F5E6C8';
  const crust = has('cocoa') ? '#432619' : { L: '#D9A45F', M: '#B97639', D: '#7E4520' }[crustOf(r) || 'M'];
  const sp = r.ing.filter((i) => SPK.includes(i.id)).map((i) => [ING[i.id][2], 'poppy sesame tea linseed'.includes(i.id) ? 1.7 : 3.6]);
  const dots = (x, y, w, h, n = 13) => (sp.length ? Array.from({ length: n }, (_, k) => { const [c, s] = sp[k % sp.length]; return `<ellipse cx="${(x + w * ((k * .7549 + .13) % 1)).toFixed(1)}" cy="${(y + h * ((k * .5698 + .3) % 1)).toFixed(1)}" rx="${s * 1.25}" ry="${s}" fill="${c}"/>`; }).join('') : '');
  const c = crust, m = crumb, fr = r.ing[0];
  const g = {
    loaf: () => `<path d="M15 45C4 37 8 14 30 14h40c22 0 26 23 15 31v33q0 9-9 9H24q-9 0-9-9z" fill="${c}"/><path d="M21 42C11 36 15 20 31 20h38c16 0 20 16 10 22v34q0 5-5 5H26q-5 0-5-5z" fill="${m}"/>${dots(28, 28, 44, 46)}`,
    bun: () => `<path d="M10 66C10 34 28 18 50 18s40 16 40 48c0 12-8 18-16 18H26c-8 0-16-6-16-18z" fill="${c}"/><path d="M24 44c5-11 15-17 27-17" stroke="#fff" stroke-opacity=".5" stroke-width="6" stroke-linecap="round" fill="none"/>${r.id === 'cross' ? '<path d="M50 20v62M13 56h74" stroke="#FFF6E4" stroke-width="8"/>' : ''}${dots(26, 42, 48, 32, 9)}`,
    cake: () => `<path d="M12 40q0-14 14-14h48q14 0 14 14v36q0 8-8 8H20q-8 0-8-8z" fill="${c}"/><path d="M18 44h64v30q0 4-4 4H22q-4 0-4-4z" fill="${m}"/>${dots(25, 49, 50, 24, 11)}`,
    pizza: () => `<circle cx="50" cy="50" r="40" fill="${c}"/><circle cx="50" cy="50" r="32" fill="#F0D9A8"/>${r.id === 'focaccia' ? '<g fill="#6E7436"><circle cx="38" cy="38" r="5"/><circle cx="62" cy="42" r="5"/><circle cx="46" cy="62" r="5"/><circle cx="66" cy="64" r="5"/></g>' : '<circle cx="50" cy="50" r="27" fill="#C9472C"/><g fill="#FBEBC4"><circle cx="40" cy="41" r="7"/><circle cx="61" cy="47" r="8"/><circle cx="46" cy="63" r="7"/></g>'}`,
    ring: () => `<path d="M50 12a38 38 0 100 76 38 38 0 000-76zm0 25a13 13 0 110 26 13 13 0 010-26z" fill="${c}"/><path d="M50 18a31 31 0 00-29 22" stroke="#fff" stroke-opacity=".55" stroke-width="6" stroke-linecap="round" fill="none"/>`,
    dough: () => `<path d="M20 52C20 28 34 18 50 18s30 10 30 34z" fill="${m}"/>${dots(32, 26, 36, 20, 8)}<path d="M8 50h84c0 22-13 36-30 36H38C21 86 8 72 8 50z" fill="#8FA9B6"/><path d="M8 50h84l-1 8H9z" fill="#A9BFCA"/>`,
    jar: () => `<rect x="26" y="10" width="48" height="14" rx="5" fill="#8C7462"/><rect x="18" y="27" width="64" height="62" rx="14" fill="#E3EEF2"/><rect x="24" y="38" width="52" height="45" rx="9" fill="${ING[fr.id][2]}"/><path d="M31 46v24" stroke="#fff" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/>`,
    cup: () => `<rect x="24" y="12" width="52" height="12" rx="5" fill="#8C7462"/><path d="M26 27h48l-5 56q-1 5-6 5H37q-5 0-6-5z" fill="#E3EEF2"/><path d="M30 46h40l-3 34q0 3-4 3H37q-4 0-4-3z" fill="#D9C3A0"/><g fill="#fff"><circle cx="42" cy="56" r="4"/><circle cx="56" cy="62" r="5"/><circle cx="45" cy="72" r="3"/></g>`,
  };
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${g[r.a]()}</svg>`;
}

/* ---------- pieces */
const B = (a, body, cls = '', x = '') => `<button class="${cls}" data-a="${a}" ${x}>${body}</button>`;
const nowCard = (tone, icon, body, btns) => `<section class="now" data-tone="${tone}">${ic(icon, 210)}${body}<div class="do">${btns}</div></section>`;
const takeOut = (r) => ({ jar: 'jam', cup: 'starter', dough: 'dough', pizza: 'dough', ring: 'dough', cake: 'cake' }[r.a]) || (MENU[r.m].ph[3] ? 'bread' : 'dough');
function beepText(r, begin) {
  const b = MENU[r.m].beep, h = items(r).filter((i) => i.where === 'h');
  if (!b) return '';
  const what = h.length ? 'add the ' + h.map((i) => low(nm(i.id))).join(', ').replace(/, ([^,]*)$/, ' and $1') : '';
  if (b.do === 'add') { if (!what) return ''; if (!b.at) return `When it beeps, ${what}`; }
  const when = begin ? `Around ${hm(begin + b.at * MIN)}${b.to ? ' to ' + hm(begin + b.to * MIN) : ''} it beeps` : `It beeps after about ${b.at}${b.to ? ' to ' + b.to : ''} minutes`;
  return `${when}: ${[b.do === 'scrape' ? 'scrape the sides with a rubber spatula' : '', what].filter(Boolean).join(' and ')} within ${b.win} minutes`;
}
function runCard(full) {
  const u = S.run, r = R[u.r], left = (u.ready - Date.now()) / MIN, w = takeOut(r);
  if (left <= 0) return nowCard('heat', 'oven', `<h2>${esc(r.n)}: take it out now</h2><p>${w === 'bread' ? 'It was ready at ' + hm(u.ready) + day(u.ready) + '. Use dry oven gloves and let it cool on a rack. Left in the pan, the sides sink and the bottom gets damp' : 'It was ready at ' + hm(u.ready) + day(u.ready) + (MENU[r.m].ph[3] ? '. The pan is hot, so use dry oven gloves' : '')}</p>`, B('out', `It is out`, 'pill go') + (full ? '' : B('open:' + r.id, r.after ? 'What next' : 'Open', 'pill')));
  const p = phase(u), bt = beepText(r, u.begin), b = MENU[r.m].beep, past = b?.at && Date.now() > u.begin + ((b.to || b.at) + b.win) * MIN;
  return nowCard(p === 'baking' || p === 'cooking' ? 'warm' : 'air', p === 'waiting to start' ? 'moon' : 'oven', `<h2>${esc(r.n)} ready at ${hm(u.ready)}${day(u.ready)}</h2><p>${p[0].toUpperCase() + p.slice(1)}, ${dur(Math.max(1, left))} to go${bt && !past ? '<br>' + bt : ''}</p>`, (full ? '' : B('open:' + r.id, 'Open', 'pill go')) + B('stop', 'Stop following', 'pill'));
}
function planCard(full) {
  const r = R[S.plan.r], L = laterFor(r), at = comeBack(r, L), wait = tooEarly(r, L), x = B('unplan', 'Drop the plan', 'pill');
  if (wait) return nowCard('night', 'moon', `<h2>${esc(r.n)}: press start at ${hm(at)}${day(at)}</h2><p>Ready at ${hm(L)}${day(L)}, with the timer on ${colon((L - at) / MIN)}. ${alertsOn() ? 'You get an alert when it is time' : 'Your home page shows it when it is time'}</p>`, (full ? '' : B('open:' + r.id, 'Open', 'pill go')) + x);
  return nowCard('warm', 'timer', `<h2>Time to set ${esc(low(r.n))}</h2><p>Timer ${colon(timerSet(r, L))}, ready at ${hm(L)}${day(L)}${L > S.plan.ready ? `. ${hm(S.plan.ready)} can no longer be reached` : ''}</p>`, B('open:' + r.id, 'Fill the machine', 'pill go') + x);
}
const head = (h, extra = '') => `<header class="head"><h1>${h}</h1>${extra}<span class="hc n" data-clock>${hm(now())}</span></header>`;

/* ---------- home */
function suggest() {
  const d = now(), h = d.getHours() + d.getMinutes() / 60, by = (t) => { const x = now(); x.setHours(Math.floor(t), t % 1 * 60, 0, 0); return x; };
  if (h >= 18.5 || h < 3.4) { const t = morning(R.white), w = morning(R.whole);
    if (t) return nowCard('night', 'moon', `<h2>Wake up to fresh bread at 07:30</h2><p>Fill the machine now and set the timer to ${colon(timerSet(R.white, t))}</p>`, B('night:white', 'White', 'pill go') + (w ? B('night:whole', 'Wholemeal', 'pill') : '') + B('night:raisin', 'Raisin', 'pill')); }
  const lunch = h < 10.4, end = by(lunch ? 12.5 : 18);
  const id = ['french', 'whole', 'white', 'wholeq', 'whiteq', 'pizza'].find((x) => Date.now() + R[x].min * MIN <= +end) || (h < 19.5 ? 'pizza' : 'white'), r = R[id];
  const t = Date.now() + r.min * MIN;
  return nowCard('warm', id === 'pizza' ? 'pizza' : 'loaf', `<h2>${esc(r.n)} ${t <= +end ? 'in time for ' + (lunch ? 'lunch' : 'dinner') : 'by ' + hm(t)}</h2><p>Start now and it is ready at ${hm(t)}</p>`, B('open:' + id, 'Make this', 'pill go') + B('go:recipes', 'Something else', 'pill'));
}
function home() {
  const d = now(), cur = R[S.r], n = doneOf(cur).filter((k) => k !== 'blade').length, e = early(cur).length, nx = nextOf(cur), it = items(cur).find((i) => i.k === nx);
  const can = RECIPES.filter((r) => !missing(r).length).length, buy = toBuy(), sg = R[S.seen], ln = Object.keys(S.list).length;
  const busy = S.run?.r === cur.id, card = S.run ? runCard() : S.plan ? planCard() : suggest();
  const bars = ['pizza', 'whiteq', 'white', 'whole', 'french'].map((id) => { const r = R[id], ph = MENU[r.m].ph, sum = ph.reduce((a, b) => a + b);
    return B('open:' + id, `<b class="ell">${esc(r.n)}</b><span class="tr"><span class="bar" style="width:${(r.min / 340 * 78).toFixed(1)}%"><i style="width:${(ph[3] / sum * 100).toFixed(1)}%"></i></span><b class="n">${hm(Date.now() + r.min * MIN)}</b></span>`, 'rw'); }).join('');
  return `<div class="view"><div class="top"><div class="clock" data-clock>${hm(d)}</div><div><div class="date">${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}</div><div class="s">${S.run ? 'The bread maker is busy' : 'The bread maker is free'}</div></div>${NTFY || navigator.wakeLock ? B('go:alerts', ic('bell') + (NTFY ? (S.ntfy.on ? 'Alerts on' : 'Alerts off') : 'Screen'), 'pill belly') : ''}</div>
<div class="home fill">${card}
<section class="card ahead"><h2>Start now, ready at</h2><div class="rows">${bars}</div><div class="lg"><span>Rest, knead, rise</span><span>Bake</span></div></section>
<div class="tiles">
<section class="card tile ${n && !busy ? 'lit' : ''}">${B('open:' + cur.id, '', 'open', `aria-label="Open ${esc(cur.n)}"`)}<div class="th">${ic('scale')}<span class="ell">${esc(cur.n)}</span></div><div class="big">${busy ? 'Busy' : nx === null ? 'All in' : n + ' of ' + e}</div><div class="s ell">${busy ? 'In the machine' : nx === null ? 'Set menu ' + cur.m : it ? 'Next: ' + low(nm(it.id)) : 'Nothing weighed yet'}</div><div class="ctl">${B('open:' + cur.id, busy ? 'Open' : n ? 'Carry on' : 'Start', 'key ' + (n && !busy ? 'lon' : ''))}</div></section>
<section class="card tile">${B('can', '', 'open', 'aria-label="Show recipes you can make"')}<div class="th">${ic('shelf')}<span>In the house</span></div><div class="big">${can} recipes</div><div class="s ell">Ready to make</div><div class="ctl">${B('can', 'Show', 'key')}${B('go:pantry', 'Pantry', 'key two')}</div></section>
<section class="card tile">${B('go:pantry', '', 'open', 'aria-label="Open the shopping list"')}<div class="th">${ic('cart')}<span>Shopping</span></div><div class="big">${buy.length ? buy.length + ' to buy' : ln ? 'All bought' : 'Empty'}</div><div class="s ell">${buy.length ? buy.map((x) => esc(low(nm(x.id)))).join(', ') : ln ? 'Ready to bake' : 'Add from a recipe'}</div><div class="ctl">${B('go:pantry', 'Open list', 'key')}</div></section>
<section class="card tile">${B('open:' + sg.id, '', 'open', `aria-label="Open ${esc(sg.n)}"`)}<div class="th">${art(sg, 'i" width="44" height="44')}<span>Try</span>${B('shuffle', ic('shuffle'), 'round', 'aria-label="Another idea"')}</div><div class="big sm">${esc(sg.n)}</div><div class="s ell">${dur(sg.min)}</div><div class="ctl">${B('open:' + sg.id, 'Open', 'key')}</div></section>
</div>
<div class="cats">${CATS.map(([k, n2, i]) => B('cat:' + k, `${ic(i)}<span>${n2}<small>${RECIPES.filter((r) => r.c === k).length} recipes</small></span>`, 'cat')).join('')}</div></div></div>`;
}

/* ---------- recipes */
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function gridHtml() {
  const q = norm(S.q.trim());
  const l = RECIPES.filter((r) => (S.cat === 'all' || r.c === S.cat) && (!S.f.have || !missing(r).length) && (!S.f.quick || r.min <= 120) && (!S.f.night || canLater(r)) && (!q || norm(r.n + ' ' + r.nl + ' menu ' + r.m + ' ' + r.ing.map((i) => ING[i.id][0] + ' ' + ING[i.id][1]).join(' ')).includes(q)));
  if (!l.length) return `<div class="card"><b>Nothing fits</b><p class="s">Turn off a filter, or search for an ingredient</p><div class="chips" style="margin-top:12px">${B('clear', 'Show all recipes', 'pill solid')}</div></div>`;
  return l.map((r) => { const m = missing(r);
    return B('open:' + r.id, `${art(r)}<span><b>${esc(r.n)}</b><span class="s">${dur(r.min)}, menu ${r.m}</span>${m.length ? `<span class="mi">${m.length > 2 ? 'Needs ' + m.length + ' more things' : 'Needs ' + m.map((x) => esc(low(nm(x)))).join(', ')}</span>` : `<span class="ok">${ic('check', 20)}Have everything</span>`}</span>`, 'rc'); }).join('');
}
function recipes() {
  const chip = (a, t, on) => B(a, t, 'chip ' + (on ? 'on' : ''), `aria-pressed="${!!on}"`);
  return `<div class="view">${head('Recipes', `<label class="find">${ic('search')}<input id="q" type="search" placeholder="Name, ingredient or menu 7" aria-label="Search recipes" value="${esc(S.q)}" autocomplete="off"></label>`)}
<div class="fil"><div class="chips">${chip('cat:all', 'All', S.cat === 'all')}${CATS.map(([k, n]) => chip('cat:' + k, n, S.cat === k)).join('')}</div><div class="chips">${chip('f:have', 'In the house', S.f.have)}${chip('f:quick', 'Up to 2 hours', S.f.quick)}${chip('f:night', 'Overnight', S.f.night)}</div></div>
<div class="fill scr" data-scroll="rec"><div class="grid" id="grid">${gridHtml()}</div></div></div>`;
}

/* ---------- make */
function row(r, i, nx) {
  const on = doneOf(r).includes(i.k), c = ING[i.id][2], have = i.id === 'water' || S.have.includes(i.id);
  const note = [i.note, have ? '' : 'Not in the pantry'].filter(Boolean).join('. ');
  return B('tick:' + i.k, `<span class="dot">${on ? ic('check', 18) : ''}</span><span class="nm">${esc(nm(i.id))}${note ? `<small>${esc(note)}</small>` : ''}</span><span class="q">${esc(i.q)}</span>`, `it ${on ? 'in' : ''} ${nx === i.k ? 'nx' : ''} ${justK === i.k ? 'just' : ''}`, `style="--fc:${c};--ft:${lum(c) > 130 ? '#33291A' : '#F8F1E8'}" aria-pressed="${on}"`);
}
const HUB = 'M15 3a11 11 0 100 22 11 11 0 000-22zm0 7a4 4 0 110 8 4 4 0 010-8z';
const BLADE = `<svg class="i" width="56" height="28" viewBox="0 0 56 28" aria-hidden="true"><path fill-rule="evenodd" d="${HUB}M27 6c10-3 20-1 26 4 3 3 2 8-2 9-8 2-17 3-24 3 3-5 3-11 0-16z"/></svg>`;
const RYE = `<svg class="i" width="86" height="28" viewBox="-30 0 86 28" aria-hidden="true"><path fill-rule="evenodd" d="${HUB}M28 8h22q5 0 5 6t-5 6H28q2-6 0-12zM2 8h-22q-5 0-5 6t5 6H2q-2-6 0-12z"/></svg>`;
function makeCard(r) {
  if (S.run && S.run.r === r.id) return runCard(true);
  if (S.plan?.r === r.id && tooEarly(r, laterFor(r))) return planCard(true);
  const nx = nextOf(r), d = doneOf(r), bl = bladeOf(r), undo = d.length ? B('back', ic('undo') + 'Undo', 'pill') : '';
  if (nx === 'blade') return nowCard('cool', 'loaf', `<h2>${bl === 'none' ? 'Take the kneading blade out' : bl === 'rye' ? 'Put in the rye blade' : 'Put in the kneading blade'}</h2><p>${bl === 'none' ? 'This menu works without it' : 'Lift the pan out of the machine first, and check that the blade holder is clean'}</p>`, B('tick:blade', ic('check') + 'Done', 'pill go'));
  if (nx !== null) { const i = items(r).find((x) => x.k === nx), left = early(r).filter((x) => !d.includes(x.k)).length;
    return nowCard('warm', i.where === 'b' ? 'bowl' : 'scale', `<p style="margin:0">Next, ${PLACE[i.where]}</p><div class="amt">${esc(i.q)}</div><h2>${esc(nm(i.id))}</h2>${i.note ? `<p>${esc(i.note)}</p>` : ''}${/tsp|tbsp/.test(i.man[zi(r)]) ? `<p>${esc(i.man[zi(r)])} in the manual</p>` : ''}`, B('tick:' + i.k, ic('check') + (left > 1 ? 'It is in' : 'Last one, it is in'), 'pill go') + undo); }
  const L = laterFor(r), m = MENU[r.m], c = crustOf(r), z = r.sizes[zi(r)];
  if (tooEarly(r, L)) return nowCard('night', 'moon', `<h2>All in, but wait until ${hm(comeBack(r, L))}${day(comeBack(r, L))}</h2><p>The machine's timer cannot reach that far yet. Then it can make ${hm(L)}${day(L)}</p>`, B('plan', ic('bell') + (alertsOn() ? 'Remind me' : 'Plan it'), 'pill go') + undo);
  const set = [m.size && z ? 'size ' + z : '', c ? low(crusts[c]) + ' crust' : '', m.set ? 'time ' + colon(r.min) : '', L ? 'timer ' + colon(timerSet(r, L)) : ''].filter(Boolean).join(', ');
  return nowCard('air', 'oven', `<h2>All in. Set menu ${r.m}</h2><p>${set ? set[0].toUpperCase() + set.slice(1) + '. ' : ''}Wipe the pan, put it back, close the lid and press start. Ready at ${hm(L || Date.now() + r.min * MIN)}${L ? day(L) : ''}</p>`, B('start', ic('timer') + 'I pressed start', 'pill go') + undo);
}
function make() {
  const r = R[S.r], m = MENU[r.m], I = items(r), nx = S.run?.r === r.id ? null : nextOf(r), c = crustOf(r), z = zi(r), L = laterFor(r), bl = bladeOf(r);
  const by = (w) => I.filter((i) => i.where === w), listed = r.id in S.list, mi = missing(r);
  const bay = (w, h, icon, none) => `<div class="bay ${by(w).length ? '' : 'mt'}"><h3>${ic(icon, 20)}${h}</h3>${by(w).length ? by(w).map((i) => row(r, i, nx)).join('') : `<div class="none">${none}</div>`}</div>`;
  const main = by('c').length ? 'c' : by('b').length ? 'b' : 'p', bOn = doneOf(r).includes('blade');
  const hand = by('h'), fin = by('x');
  const blade = B('tick:blade', bl === 'none' ? (bOn ? 'Blade is out' : 'Take the blade out') : `${bl === 'rye' ? RYE : BLADE}${bl === 'rye' ? 'Rye blade' : 'Kneading blade'}`, `blade ${bOn ? 'in' : ''} ${nx === 'blade' ? 'nx' : ''}`, `aria-pressed="${bOn}"`);
  const fine = I.some((i) => parseFloat(i.q) < 10), steps = r.after || [];
  const tools = ['Scale' + (fine ? ' that shows 0.1 g' : ''), (main === 'c' || I.some((i) => i.id === 'starter')) && 'Sourdough cup', main === 'c' && 'Starter spoon', bl === 'rye' ? 'Rye blade' : bl === 'bread' && 'Kneading blade', (main === 'b' || I.some((i) => /beat|beaten|sieve/i.test(i.note || ''))) && 'Mixing bowl', m.beep?.do === 'scrape' && 'Rubber spatula, no metal', r.id !== 'starter' && main === 'b' && 'Greaseproof paper', I.some((i) => /sieve/i.test(i.note || '')) && 'Sieve', m.ph[3] && 'Oven gloves', m.ph[3] && r.a !== 'jar' && 'Cooling rack', r.a === 'jar' && 'Clean jars', /oven/.test(steps.join()) && 'Oven', /tray/.test(steps.join()) && 'Baking tray'].filter(Boolean);
  const tips = [r.tip, beepText(r) && beepText(r) + (m.beep.then ? '. ' + m.beep.then : ''), by('d').length && 'Keep the dispenser below its rim, 150 g at most', [2, 5, 6, 8, 12, 15, 18].includes(r.m) && 'Cold kitchen: use lukewarm water', [10, 11, 12, 14].includes(r.m) && 'Warm kitchen: use chilled water', r.c === 'gf' && 'Baking gluten-free for your health: ask your doctor which mix suits you, clean the pan and blade well and check that the yeast is gluten-free'].filter(Boolean);
  const sum = m.ph.reduce((a, b) => a + b), lab = m.cook ? ['', '', '', 'Cook'] : PH;
  const seg = (a, l, on) => `<div class="seg">${l.map(([v, t]) => B(a + ':' + v, t, 'key ' + (v === on ? 'on' : ''), `aria-pressed="${v === on}"`)).join('')}</div>`;
  const sets = `<section class="card box"><h2>On the machine: menu ${r.m}, ${low(m.n)}</h2>
${r.crust ? `<div class="setr"><span class="lbl">Crust</span>${seg('crust', [...r.crust].map((k) => [k, crusts[k]]), c)}</div>` : ''}
${m.set ? `<div class="setr"><span class="lbl">Time</span><div class="stp"><b class="n">${colon(r.min)}</b><span class="s">Set this yourself</span></div></div>` : canLater(r) ? `<div class="setr"><span class="lbl">Ready</span>${seg('later', [['0', 'As soon as possible'], ['1', 'Later']], L ? '1' : '0')}</div>${L ? `<div class="setr"><span class="lbl wl">Ready at</span><div class="stp">${B('shift:-30', ic('minus'), 'round', 'aria-label="Half an hour earlier"')}<b class="n" id="when">${hm(L)}${day(L)}</b>${B('shift:30', ic('add'), 'round', 'aria-label="Half an hour later"')}</div></div><input class="slide" id="slide" type="range" aria-label="Ready at" min="${Math.ceil((Date.now() + r.min * MIN) / HALF)}" max="${Math.floor((Date.now() + AHEAD * 60 * MIN) / HALF)}" value="${Math.round(L / HALF)}">${tooEarly(r, L) ? `<p class="s" style="margin:4px 0 10px">The machine's own timer goes up to ${m.timer} hours, so press start at <b>${hm(comeBack(r, L))}${day(comeBack(r, L))}</b>. Fill the pan then too, so nothing stands longer than the machine allows</p>${S.plan?.r === r.id ? '' : B('plan', ic('bell') + (alertsOn() ? 'Remind me at ' : 'Plan it for ') + hm(comeBack(r, L)), 'pill solid')}` : ''}${by('h').length ? '<p class="s">You need to be there when it beeps</p>' : ''}` : ''}` : ''}
<div class="ph">${m.ph.map((p, i) => (p ? `<i class="${i === 3 ? 'bk' : ''}" style="flex:${p}"></i>` : '')).join('')}</div>
<div class="phl">${m.set ? '' : '<span>About</span>'}${m.set ? `<span>${lab[m.ph.findIndex(Boolean)]} <b>${dur(r.min)}</b></span>` : m.ph.map((p, i) => (p ? `<span>${lab[i]} <b>${dur(Math.round(p / sum * r.min / 5) * 5 || p)}</b></span>` : '')).join('')}</div></section>`;
  const li = (a) => `<ol class="steps">${a.map((s) => `<li><span>${esc(s)}</span></li>`).join('')}</ol>`;
  return `<div class="view">${head(esc(r.n), `<span class="s grow">${esc(r.nl)}, page NL${r.pg}</span>${r.sizes.length > 1 ? `<div class="seg">${r.sizes.map((x, k) => B('size:' + k, x, 'key ' + (k === z ? 'on' : ''), `aria-pressed="${k === z}"`)).join('')}</div>` : ''}${B('list', ic(listed ? 'check' : 'cart') + (listed ? 'On the list' : mi.length ? `Buy ${mi.length}` : 'To list'), 'pill ' + (listed ? 'solid' : ''), `aria-pressed="${listed}"`)}`)}
<div class="make fill"><section class="mach" aria-label="The bread maker, opened up">
<div class="lid">${bay('y', 'Yeast', 'grain', by('p').some((i) => i.id === 'yeast') ? 'Empty, yeast goes in the pan' : 'Leave empty')}${bay('d', 'Raisins and nuts', 'cookie', 'Leave empty')}</div>
<div class="pan"><h3>${main === 'b' ? ic('bowl', 20) + 'Mix in a bowl, then pour into the pan' : main === 'c' ? ic('bowl', 20) + 'Stir in the sourdough cup, lid on, then into the pan' : ic('loaf', 20) + 'Bread pan, fills from the bottom'}</h3><div class="scr" data-scroll="pan"><div class="lay">${by(main).map((i) => row(r, i, nx)).join('')}</div></div>${blade}</div>
<div class="disp"><span>Menu <b>${r.m}</b></span>${m.size && r.sizes[z] ? `<span>Size <b>${r.sizes[z]}</b></span>` : ''}${c ? `<span>${crusts[c]}</span>` : ''}<span class="n"><b>${colon(L ? timerSet(r, L) : r.min)}</b></span></div></section>
<div class="side scr" data-scroll="side">${makeCard(r)}
${hand.length || fin.length ? `<section class="card box"><h2>${hand.length ? (r.m === 31 ? 'Later, by hand' : 'At the beep, by hand') : 'To finish'}</h2><div style="display:grid;gap:6px">${[...hand, ...fin].map((i) => row(r, i, -1)).join('')}</div></section>` : ''}
${sets}
${r.pre ? `<section class="card box"><h2>Before it goes in</h2>${li(r.pre)}</section>` : ''}
<section class="card box"><h2>Have ready</h2><div class="tools">${tools.map((t) => `<span>${t}</span>`).join('')}</div>${tips.map((t) => `<p class="tip">${ic('bell', 22)}<span>${esc(t)}</span></p>`).join('')}</section>
${steps.length ? `<section class="card box"><h2>After the machine</h2>${li(steps)}</section>` : ''}
</div></div></div>`;
}

/* ---------- pantry */
function pantry() {
  const sh = Object.entries(SHELF).map(([k, t]) => { const l = Object.keys(ING).filter((i) => ING[i][3] === k), n = l.filter((i) => S.have.includes(i)).length;
    return `<section class="shelf"><h2>${t}<span class="s">${n} of ${l.length}</span></h2><div class="jars">${l.map((i) => { const on = S.have.includes(i); return B('jar:' + i, `${esc(ING[i][0])}<small lang="nl">${esc(ING[i][1])}</small>`, 'jar ' + (on ? 'on' : ''), `aria-pressed="${on}"`); }).join('')}</div></section>`; }).join('');
  const all = needs(), buy = toBuy(), rs = Object.keys(S.list).filter((i) => R[i]);
  const list = rs.length ? `<h2>${buy.length ? buy.length + ' to buy' : 'You have it all'}</h2><div class="chips">${rs.map((i) => B('unlist:' + i, `${esc(R[i].n)}${R[i].sizes[S.list[i]] ? ' ' + R[i].sizes[S.list[i]] : ''} ${ic('close', 18)}`, 'chip', `aria-label="Take ${esc(R[i].n)} off the list"`)).join('')}</div>${buy.map((x) => B('jar:' + x.id, `<span class="dot"></span><span class="nm">${esc(nm(x.id))}<small lang="nl">${esc(ING[x.id][1])}</small></span><b class="n">${esc(x.q)}</b>`, 'buy')).join('')}${buy.length ? `<p class="s" style="margin:10px 0 12px">Tap what you bought and it moves to the pantry</p>${B('copy', ic('copy') + 'Copy list', 'pill')}` : `<p class="s">${all.length} ingredients, all in the pantry</p>`}`
    : `<h2>Shopping list</h2><p class="s" style="margin:8px 0 14px">Open a recipe and tap the cart. What you do not have yet comes here, with the amounts added up</p>${B('go:recipes', 'Choose a recipe', 'pill solid')}`;
  return `<div class="view">${head('Pantry', `<span class="s grow">${S.fresh ? 'A few basics are lit as an example. Tap to match your kitchen' : 'Lit means you have it'}</span>`)}<div class="cup fill"><section class="card list scr" data-scroll="list">${list}</section><div class="shelves scr" data-scroll="cup">${sh}</div></div></div>`;
}

/* ---------- help */
function help() {
  const G = { bread: 'The loaf', crust: 'Crust and slicing', machine: 'The machine', sweet: 'Jam', code: 'Codes and rescue' };
  return `<div class="view">${head('What went wrong', '<span class="s grow">Causes and fixes from the manual</span>')}<div class="fill scr" data-scroll="help"><div class="helps">${HELP.map(([q, g, a]) => `<details class="card qa"><summary><span>${esc(q)}</span>${ic('add')}</summary><dl>${a.map(([c, f]) => `<dt>${esc(c)}</dt><dd>${esc(f)}</dd>`).join('')}</dl></details>`).join('')}</div></div></div>`;
}

/* ---------- alerts and screen */
function alertsPage() {
  if (NTFY && !S.ntfy.code) S.ntfy.code = newCode();
  const n = S.ntfy, seg = (a, on) => `<div class="seg" style="width:190px;flex:none">${[['1', 'On'], ['0', 'Off']].map(([v, t]) => B(a + ':' + v, t, 'key ' + ((v === '1') === !!on ? 'on' : ''), `aria-pressed="${(v === '1') === !!on}"`)).join('')}</div>`;
  const li = (h) => `<li><span>${h}</span></li>`;
  return `<div class="view">${head('Alerts and screen', '<span class="s grow"></span>')}<div class="fill scr" data-scroll="al"><div class="make" style="align-items:start">
${NTFY ? `<section class="card box"><div class="swr"><h2>Alerts</h2>${seg('ntfy', n.on)}</div><p class="s">Before the beep, when it is ready and when it is time to press start. Also when this app is closed${n.bad ? '<br><b>Not sent yet. It is tried again when you are online</b>' : ''}</p>
<ol class="steps" style="margin-top:16px">${li('Get the free app <a href="https://apps.apple.com/nl/app/ntfy/id1625396347" target="_blank" rel="noopener">ntfy from the App Store</a> and allow its notifications')}${li(`In ntfy, tap + and paste your own code as the topic<br><b class="code">${esc(n.code)}</b><br>${B('code', ic('copy') + 'Copy code', 'pill')}`)}${li(`Turn alerts on here and send a test<br>${B('test', ic('bell') + 'Send a test', 'pill')}`)}</ol>
<p class="tip">${ic('bell', 22)}<span>The name of the recipe and the time go through ntfy.sh, a free service. Keep the code to yourself, because whoever has it can read them</span></p></section>` : ''}
<section class="card box"><div class="swr"><h2>Keep the screen on</h2>${seg('awake', S.awake)}</div><p class="s">The screen stays on while this app is open. It uses more battery, and needs iOS 18.4 or later on an iPhone</p></section></div></div></div>`;
}

/* ---------- draw */
const V = { home, recipes, make, pantry, help, alerts: alertsPage };
const RAIL = [['home', 'Home', 'home'], ['recipes', 'Recipes', 'book'], ['make', 'Make', 'loaf'], ['pantry', 'Pantry', 'shelf'], ['help', 'Help', 'help']];
let justK = null, last = '';
function draw(top) {
  const pos = {}; document.querySelectorAll('[data-scroll]').forEach((e) => { pos[e.dataset.scroll] = e.scrollTop; });
  const fa = document.activeElement?.dataset?.a, y = window.scrollY;
  if (S.plan && S.plan.ready < Date.now()) S.plan = null;
  document.body.dataset.sky = sky();
  $('main').innerHTML = V[S.v]();
  const n = toBuy().length;
  $('rail').innerHTML = RAIL.map(([k, t, i]) => B('go:' + k, `${ic(i, 28)}${t}${k === 'pantry' && n ? `<u>${n}</u>` : ''}`, S.v === k ? 'on' : '', S.v === k ? 'aria-current="page"' : '')).join('');
  if (top) window.scrollTo(0, 0); else { document.querySelectorAll('[data-scroll]').forEach((e) => { e.scrollTop = pos[e.dataset.scroll] || 0; }); window.scrollTo(0, y); }
  if (fa) document.querySelector(`[data-a="${CSS.escape(fa)}"]`)?.focus({ preventScroll: true });
  justK = null; last = hm(now()); save();
}
let tt; let undoFn = null;
function toast(t, undo) { undoFn = undo || null; $('toast').innerHTML = `<span>${esc(t)}</span>${undo ? B('undo', 'Undo', 'pill') : '<span></span>'}`; $('toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('on'), 5000); }
const snap = () => { const c = JSON.stringify(S); return () => { const n = S.ntfy; S = { ...JSON.parse(c), ntfy: n }; draw(); }; };
const go = (v) => { S.v = v; if (location.hash !== '#' + v) try { history.replaceState(null, '', '#' + v); } catch (e) { /* framed */ } draw(true); };

const DO = {
  go,
  open(id) { if (S.r !== id) { S.r = id; S.later = 0; } go('make'); },
  night(id) { S.r = id; S.later = morning(R[id]); go('make'); },
  cat(k) { S.cat = k; if (S.v !== 'recipes') { S.f = {}; S.q = ''; go('recipes'); } else draw(); },
  can() { S.cat = 'all'; S.q = ''; S.f = { have: 1 }; go('recipes'); },
  f(k) { S.f[k] = !S.f[k]; draw(); },
  clear() { S.cat = 'all'; S.q = ''; S.f = {}; draw(); },
  shuffle() { const l = RECIPES.filter((r) => r.id !== S.seen && r.id !== S.r); S.seen = l[Math.floor(Math.random() * l.length)].id; draw(); },
  tick(k) { HOST?.tap(); const r = R[S.r], d = doneOf(r), v = k === 'blade' ? k : +k, i = d.indexOf(v); if (i < 0) { d.push(v); justK = v; } else d.splice(i, 1); draw(); },
  back() { doneOf(R[S.r]).pop(); draw(); },
  size(k) { S.z[S.r] = +k; if (S.r in S.list) S.list[S.r] = +k; draw(); },
  crust(k) { S.cr[S.r] = k; draw(); },
  later(k) { const r = R[S.r]; if (S.plan?.r === r.id) S.plan = null; S.later = k === '1' ? morning(r) || Math.ceil((Date.now() + (r.min + 60) * MIN) / (30 * MIN)) * 30 * MIN : 0; draw(); },
  shift(m) { DO.at(laterFor(R[S.r]) + m * MIN); },
  at(t) { const r = R[S.r], p = S.plan?.r === r.id; if (p) S.plan.ready = t; S.later = t; t = laterFor(r); S.later = t; if (p) S.plan = tooEarly(r, t) ? { r: r.id, ready: t, set: Date.now() } : null; draw(); },
  plan() { const r = R[S.r], u = snap(), ready = laterFor(r); S.plan = { r: r.id, ready, set: Date.now() }; draw(); toast(`Planned: press start at ${hm(comeBack(r, ready))}`, u); },
  unplan() { const u = snap(); S.plan = null; S.later = 0; draw(); toast('Plan dropped', u); },
  start() { const r = R[S.r], L = laterFor(r), u = snap(), ready = L || Date.now() + r.min * MIN; S.run = { r: r.id, begin: ready - r.min * MIN, ready, set: Date.now() }; S.later = 0; if (S.plan?.r === r.id) S.plan = null; draw(true); document.querySelector('[data-scroll=side]')?.scrollTo(0, 0); toast('Following the machine', u); },
  stop() { const u = snap(); S.run = null; draw(); toast('Stopped following. The machine itself keeps running', u); },
  out() { const u = snap(), id = S.run.r; S.run = null; delete S.done[id]; draw(); toast('Enjoy', u); },
  list() { const id = S.r, u = snap(); if (id in S.list) { delete S.list[id]; draw(); toast('Off the shopping list', u); } else { S.list[id] = zi(R[id]); draw(); const n = missing(R[id]).length; toast(n ? 'On the shopping list' : 'On the list, and you have it all', u); } },
  unlist(id) { const u = snap(); delete S.list[id]; draw(); toast(R[id].n + ' is off the list', u); },
  jar(id) { const i = S.have.indexOf(id), u = snap(); S.fresh = 0; if (i < 0) S.have.push(id); else S.have.splice(i, 1); draw(); if (i < 0 && Object.keys(S.list).length) toast(nm(id) + ' is in the pantry', u); },
  copy() { const t = toBuy().map((x) => `${ING[x.id][1]} (${nm(x.id)})${x.q ? ': ' + x.q : ''}`).join('\n'); if (HOST) { HOST.copy(t); toast('List copied'); return; } const p = navigator.clipboard?.writeText(t); (p || Promise.reject()).then(() => toast('List copied'), () => toast('Copying is blocked here')); },
  awake(v) { S.awake = v === '1'; draw(); },
  ntfy(v) { S.ntfy.on = v === '1'; draw(); toast(S.ntfy.on ? 'Alerts are on. Send a test to check' : 'Alerts are off'); },
  code() { const p = navigator.clipboard?.writeText(S.ntfy.code); (p || Promise.reject()).then(() => toast('Code copied'), () => toast('Press and hold the code to copy it')); },
  test() { post('', { method: 'POST', body: 'Alerts from the bread maker app work', headers: { Title: 'Bread maker', Priority: 'high' } }).then(() => toast('Sent. It should arrive within a few seconds'), () => toast('Not sent. Check your internet connection')); },
  undo() { $('toast').classList.remove('on'); undoFn?.(); },
};
document.addEventListener('pointerup', () => stayOn(S.awake));
document.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (!b) return; const [a, ...x] = b.dataset.a.split(':'); DO[a](...x); });
document.addEventListener('input', (e) => { if (e.target.id === 'slide') { const t = e.target.value * HALF; $('when').textContent = hm(t) + day(t); } });
document.addEventListener('change', (e) => { if (e.target.id === 'slide') { sliding = false; DO.at(e.target.value * HALF); } });
let sliding = false;
document.addEventListener('pointerdown', (e) => { if (e.target.id === 'slide') sliding = true; });
document.addEventListener('pointerup', () => { sliding = false; });
document.addEventListener('input', (e) => { if (e.target.id === 'q') { S.q = e.target.value; $('grid').innerHTML = gridHtml(); save(); } });
/* The clock and the times move on by themselves. Not while someone types or reads an answer */
setInterval(() => { if (hm(now()) === last || document.activeElement?.id === 'q' || sliding || document.hidden) return; if (S.v === 'help') { document.querySelectorAll('[data-clock]').forEach((c) => { c.textContent = hm(now()); }); document.body.dataset.sky = sky(); last = hm(now()); } else draw(); }, 5000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.v !== 'help' && document.activeElement?.id !== 'q') draw(); });
addEventListener('alerts-off', () => toast('Alerts are off. Turn them on in Settings, Notifications'));
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (V[h] && h !== S.v) { S.v = h; draw(true); } });

window.claude?.hot?.snapshot?.(() => S);
const boot = (d) => { take(d); const h = location.hash.slice(1); S.v = V[h] ? h : 'home'; draw(true); };
if (window.claude?.hot?.ready) window.claude.hot.ready(boot); else boot(window.claude?.hot?.data);
}
