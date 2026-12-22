/* Friends for Project Neutral: accounts (a username and a login code, nothing else), friends found by name, chat
   and game invites, made for children. build.js copies this to site/friends.js with the site's
   Firebase settings and the list of games filled in, and loads it on every page:

     home, game   the Friends button in the top bar opens the friends panel
     play         a Friends tab hangs from the top of the game; it opens the same panel, with
                  "Invite" first, so friends can be asked into the very same game or room

   Everything is checked again by the database rules in src/rules.js: this page only asks.

   For games:  window.Friends.invite(gameId, roomCode)   opens "invite friends" for that room
               window.Friends.on('invite' | 'message' | 'request', fn), or onInvite(fn) and so on
               window.Friends.coins                    the player’s N coins (src/coins.js)
               window.Friends.game                     the account, the friends and the database, for a game
                                                       that keeps shared worlds (TileCity). Only paths under tc/.
   Without Firebase settings this file is not loaded at all. */
const CONFIG = {"apiKey":"AIzaSyDz6QhrjS3NZnmdbaEpSHI4gk3x-VihnMY","authDomain":"project-neutral-2cada.firebaseapp.com","databaseURL":"https://project-neutral-2cada-default-rtdb.europe-west1.firebasedatabase.app","projectId":"project-neutral-2cada","storageBucket":"project-neutral-2cada.firebasestorage.app","messagingSenderId":"394763262384","appId":"1:394763262384:web:abc7e20987bf1c8f719e75"};
const GAMES = [{"s":"stale-light","t":"Stale Light"},{"s":"luftvejen","t":"Luftvejen"},{"s":"flipklods","t":"Flipklods"},{"s":"zigwave","t":"ZIGWAVE"},{"s":"kodeord","t":"Kodeord"},{"s":"tessera","t":"Tessera"},{"s":"orechip","t":"OreChip Casino"},{"s":"bean-scramble","t":"Bean Scramble"},{"s":"voidlings","t":"Voidlings"},{"s":"strafe-arena","t":"Strafe Arena"},{"s":"firnline","t":"Firnline"},{"s":"pixel-dominion","t":"Pixel Dominion"},{"s":"blockhold","t":"Blockhold"},{"s":"cloudfarm","t":"CloudFarm"},{"s":"tilecity","t":"TileCity"},{"s":"overhang","t":"Overhang"}];
const SDK = 'https://www.gstatic.com/firebasejs/11.0.2/';
const TAG = document.querySelector('script[data-friends-page]');
const PAGE = (TAG && TAG.dataset.friendsPage) || 'home';
const GAME = (TAG && TAG.dataset.friendsGame) || '';
const ROOT = (TAG && TAG.dataset.friendsRoot) || '';

const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0 O 1 I, so codes can be read aloud
const CODE_RE = /^[A-HJ-NP-Z2-9]{6}$/;
const NAME_RE = /^[A-Za-z0-9]{3,16}$/;
const HOUR = 3600 * 1000, DAY = 24 * HOUR;
const MAX_FRIENDS = 100, MAX_MSG = 300;
// Old friend codes still add friends until 14 January 2027 (the rules say the same: CODES_UNTIL).
const CODES_UNTIL = 1799884800000;
const AVATARS = [['🦊', 'Fox'], ['🐱', 'Cat'], ['🐻', 'Bear'], ['🦉', 'Owl'], ['🐸', 'Frog'], ['🐼', 'Panda'],
  ['🐰', 'Rabbit'], ['🐧', 'Penguin'], ['🤖', 'Robot'], ['🐢', 'Turtle'], ['🚀', 'Rocket'], ['🦖', 'Dino']];

/* ---------- rooms: how each online game names its room, and how a friend joins it ----------
   `find` reads the room the player is in right now; `param` is the game's own join link. */
const txt = (sel) => { const e = document.querySelector(sel); return e ? e.textContent.trim() : ''; };
const ROOMS = {
  // Each online game's own invite link (param) and where its room code shows while you are in a room.
  'bean-scramble': { param: 'party', find: () => { const n = window.__game && window.__game.Net; return n && n.active && n.role ? n.code : ''; } },
  'strafe-arena': { param: 'party', find: () => txt('.lb-party-code').replace(/^.*CODEs*/i, '') }, // "· CODE QS9BVM"
  // Firnline shows the ride code only in its Online menu, so the last one seen on this page is kept.
  firnline: { param: 'ride', find: () => txt('[data-testid="online-ride-code"]'), keep: true },
  voidlings: { param: 'join', find: () => txt('.lobby-code') },
  'pixel-dominion': { param: 'lobby', find: () => { for (const e of document.querySelectorAll('.title')) { const m = /^Private lobby ([A-Za-z0-9-]+)$/.exec(e.textContent.trim()); if (m) return m[1]; } return ''; } },
  // Overhang: a party of up to four, for Chained Together and Lava Is Rising.
  overhang: { param: 'party', find: () => (window.__overhang && window.__overhang.room) || '' },
  // TileCity's worlds are saved under an account, so this code is the world's id and not something to read out.
  tilecity: { param: 'world', find: () => (window.__tilecity && window.__tilecity.room) || '', world: true },
};
const titleOf = (slug) => (GAMES.find((g) => g.s === slug) || {}).t || 'a game';
let keptRoom = '';
function roomNow(slug) {
  const r = ROOMS[slug];
  if (!r) return '';
  let c = '';
  try { c = String(r.find() || '').trim(); } catch (e) { c = ''; }
  if (!/^[A-Za-z0-9-]{1,24}$/.test(c) || !/[A-Za-z0-9]/.test(c)) c = ''; // Voidlings shows ------ before it has one
  if (r.keep && slug === GAME) { if (c) keptRoom = c; else c = keptRoom; }
  return c;
}
if (PAGE === 'play' && ROOMS[GAME] && ROOMS[GAME].keep) setInterval(() => roomNow(GAME), 2000);
const joinUrl = (slug, room) => `${ROOT}${slug}/play/` + (room && ROOMS[slug] ? `?${ROOMS[slug].param}=${encodeURIComponent(room)}` : '');

/* ---------- kind words only: checked here first, and again by the database rules ---------- */
// Bad anywhere in a word (and in names, anywhere at all).
const ROOTS = ['fuck', 'fuk', 'fck', 'shit', 'bitch', 'cunt', 'pussy', 'whore', 'nigg', 'faggot', 'retard', 'porn', 'fisse', 'perker', 'neger'];
// Bad as a whole word only, so "peacock", "grapes" and the Danish "slut" (the end) still work in chat.
const WORDS = ['dick', 'cock', 'penis', 'vagina', 'sex', 'sexy', 'rape', 'raped', 'nazi', 'hitler', 'kys', 'luder', 'kaelling', 'pik'];
// Names are short, so they are checked strictly. This list covers the database rules' own list.
const NAME_BAD = [...ROOTS, 'fag', 'dick', 'cock', 'penis', 'vagina', 'slut', 'sex', 'rape', 'nazi', 'hitler', 'luder', 'kaelling'];
const RESERVED = ['admin', 'moderator', 'neutral', 'owner', 'staff', 'support', 'official', 'system'];
const TLD = '(com|net|org|dk|io|gg|tv|xyz|app|ly|info|uk)';
const LINK = new RegExp(`(https?:|www[.]|[a-z0-9-][.]${TLD}([^a-z]|$)|[a-z0-9._-]@[a-z0-9-]+[.])`, 'i');
const PHONE = /[0-9][0-9 .-]{6,}[0-9]/;
const plain = (s) => s.toLowerCase().replace(/[4@]/g, 'a').replace(/3/g, 'e').replace(/[1!|]/g, 'i').replace(/0/g, 'o')
  .replace(/[5$]/g, 's').replace(/7/g, 't').replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa');
function nameProblem(name) {
  if (name.length < 3) return 'Your name needs at least 3 letters or numbers.';
  if (name.length > 16) return 'Your name can have at most 16 letters or numbers.';
  if (!NAME_RE.test(name)) return 'Use only letters and numbers. No spaces.';
  const p = plain(name).replace(/[^a-z]/g, '');
  if (NAME_BAD.some((w) => p.includes(w)) || RESERVED.some((w) => p.includes(w))) return 'Please pick a kinder name.';
  return '';
}
function messageProblem(b) {
  if (!b.trim()) return 'Type a message first.';
  if (b.length > MAX_MSG) return `That message is too long. Keep it under ${MAX_MSG} letters.`;
  if (LINK.test(b)) return 'Links and email addresses can’t be sent here. That keeps everyone safe.';
  if (PHONE.test(b)) return 'Phone numbers can’t be sent here. That keeps everyone safe.';
  const words = plain(b).split(/[^a-z]+/).filter(Boolean);
  if (words.some((w) => ROOTS.some((r) => w.includes(r)) || WORDS.includes(w)) || /kill (your ?self|urself)/i.test(b)) return 'Let’s keep it friendly. Please use other words.';
  return '';
}

/* ---------- small helpers ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function random(n) {
  const bytes = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(bytes, (b) => ABC[b % 32]).join(''); // 256 is a multiple of 32, so every letter is equally likely
}
const newId = () => Date.now().toString(36) + Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
const cleanCode = (s) => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const groups = (s) => s.replace(/(.{4})(?=.)/g, '$1-');
async function sha(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, '0')).join('');
}
const rescueHash = (u, rescue) => sha(`neutral-rescue:${u}:${rescue}`);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode: fine */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* fine */ } },
};
function deviceLabel() {
  const a = navigator.userAgent;
  if (/iPad|Macintosh.*Mobile|Macintosh/.test(a) && navigator.maxTouchPoints > 1) return 'iPad';
  if (/iPhone/.test(a)) return 'iPhone';
  if (/Android/.test(a)) return /Mobile/.test(a) ? 'Android phone' : 'Android tablet';
  if (/CrOS/.test(a)) return 'Chromebook';
  if (/Windows/.test(a)) return 'Windows computer';
  if (/Macintosh/.test(a)) return 'Mac';
  return 'Computer';
}

/* ---------- Firebase ---------- */
let D, db, uid, here = '', offset = 0; // here: this page's own presence key
const now = () => Date.now() + offset; // the database's clock
const ref = (p) => (p ? D.ref(db, p) : D.ref(db));
const TS = () => D.serverTimestamp();
const get = async (p) => (await D.get(ref(p))).val();
const put = (p, v) => D.set(ref(p), v);
const upd = (patch) => D.update(ref(), patch);
// A limit mark ({ w, n }) exactly as the database holds it. The rules compare w to the stored value,
// and the page's own copy is still empty for a moment after a page opens.
const latest = (p, have) => get(p).catch(() => have);
const tid = (o) => [S.me.u, o].sort().join('_');

async function connect() {
  const [appSdk, A, Db] = await Promise.all([
    import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js'), import(SDK + 'firebase-database.js'),
  ]);
  D = Db;
  // stats.js uses the same app, so both share one anonymous id for this device
  const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(CONFIG);
  const auth = A.getAuth(app);
  db = D.getDatabase(app);
  // One sign-in per page, shared by stats.js and friends.js: two at once could give this device two ids.
  const user = await (window.__pnSignIn = window.__pnSignIn || new Promise((resolve, reject) => {
    const stop = A.onAuthStateChanged(auth, (u) => { if (u) { stop(); resolve(u); } });
    A.signInAnonymously(auth).catch(reject);
  }));
  uid = user.uid;
  here = uid + '-' + newId().slice(-8); // each page its own, so a page closing can't mark the next one offline
}

/* ---------- state and events ---------- */
const S = {
  status: 'loading', // loading, out, in, broken
  me: null, // { u, name, code, avatar, epoch, paused, nopics, nofind }
  links: {}, pub: {}, pics: {}, online: {}, hidden: {}, inbox: {}, invites: {}, rl: {}, look: null,
  connected: true, signedOut: false, pending: [],
};
const handlers = {};
function on(ev, fn) { (handlers[ev] = handlers[ev] || new Set()).add(fn); return () => handlers[ev].delete(fn); }
function emit(ev, data) { for (const fn of handlers[ev] || []) { try { fn(data); } catch (e) { console.error(e); } } }
const nameOf = (o) => (S.pub[o] && S.pub[o].n) || o;
const avatarOf = (o) => (S.pub[o] ? S.pub[o].a : 0);
const linked = (state) => Object.keys(S.links).filter((o) => S.links[o] === state);
const friends = () => linked('friend').sort((a, b) => (S.online[b] ? 1 : 0) - (S.online[a] ? 1 : 0) || nameOf(a).localeCompare(nameOf(b)));
const unreadTotal = () => Object.entries(S.inbox).reduce((n, [o, t]) => n + (S.links[o] === 'friend' ? t.n || 0 : 0), 0);
const life = (inv) => (inv.k === 'later' ? 10 * 60000 : 60000);
const live = (inv) => now() < inv.t + life(inv);
const liveInvites = () => Object.entries(S.invites).filter(([, v]) => v.s === 'sent' && live(v) && S.links[v.f] === 'friend');

let subs = [];
const friendSubs = new Map();
let firstLinks = true, firstInbox = true;

async function start() {
  if (!CONFIG) return;
  ui.mount();
  try { await connect(); } catch (e) { S.status = 'broken'; ui.refresh(); return; }
  D.onValue(ref('.info/serverTimeOffset'), (s) => { offset = s.val() || 0; });
  D.onValue(ref('.info/connected'), (s) => {
    S.connected = s.val() === true;
    if (S.connected && S.me) { presence(); flushOutbox(); }
    ui.refresh();
  });
  await resume();
  coinsProbe();
}

/** A device that was signed in before goes straight in, for up to 90 days since it was last used. */
async function resume() {
  let ses = null;
  try { ses = await get(`sessions/${uid}`); } catch (e) { /* none */ }
  if (!ses || !ses.u) { S.status = 'out'; ui.refresh(); return; }
  try {
    const acc = await get(`accounts/${ses.u}`);
    if (!acc) throw new Error('gone');
    enter(ses.u, acc);
  } catch (e) {
    // the 90 days ran out, or the code was changed on another device
    S.status = 'out'; S.signedOut = true;
    coinsGone();
    put(`sessions/${uid}`, null).catch(() => {});
    dropAllPics();
    ui.refresh();
  }
}

function enter(u, acc) {
  S.me = { u, name: acc.name, code: acc.code, avatar: acc.avatar, epoch: acc.epoch, paused: !!acc.paused, nopics: !!acc.nopics, nofind: !!acc.nofind };
  S.pics = {};
  S.status = 'in'; S.signedOut = false;
  const k = 'pn.friends.fresh.' + u;
  if (now() - (+store.get(k) || 0) > HOUR) {
    upd({ [`sessions/${uid}/seen`]: TS(), [`accounts/${u}/seen`]: TS() }).then(() => store.set(k, String(now()))).catch(() => {});
  }
  // findable by name unless switched off: also puts accounts from before name search in the list
  const fk = 'pn.friends.find.' + u;
  if (!S.me.nofind && now() - (+store.get(fk) || 0) > DAY) put(`find/${u}`, { n: acc.name, a: acc.avatar }).then(() => store.set(fk, String(now()))).catch(() => {});
  listen();
  presence();
  S.pending = loadOutbox();
  flushOutbox();
  ui.refresh();
}

function listen() {
  stopListening();
  const u = S.me.u;
  const L = (p, fn) => subs.push(D.onValue(ref(p), (s) => fn(s.val()), () => {}));
  L(`accounts/${u}`, (a) => {
    if (!a || !S.me) return;
    const nopics = !!a.nopics, changed = nopics !== S.me.nopics;
    Object.assign(S.me, { name: a.name, code: a.code, avatar: a.avatar, epoch: a.epoch, paused: !!a.paused, nopics, nofind: !!a.nofind });
    if (changed) reloadPics();
    ui.refresh();
  });
  L(`pub/${u}`, (p) => { if (p && S.me) { S.pub[u] = p; loadPic(u, p.p); } });
  L(`links/${u}`, (v) => onLinks(v || {}));
  L(`inbox/${u}`, (v) => onInbox(v || {}));
  L(`invites/${u}`, (v) => onInvites(v || {}));
  L(`hide/${u}`, (v) => { S.hidden = v || {}; ui.refresh(); }); // who blocked me: left out of my searches
  L(`rl/msg/${u}`, (v) => { S.rl.msg = v; });
  L(`rl/req/${u}`, (v) => { S.rl.req = v; });
  L(`look/${uid}`, (v) => { S.look = v; });
  coinsListen();
}
function stopListening() {
  for (const off of subs) off();
  subs = [];
  for (const off of friendSubs.values()) off();
  friendSubs.clear();
  firstLinks = true; firstInbox = true;
}
function presence() {
  if (!S.me) return;
  const p = ref(`presence/${S.me.u}/${here}`);
  D.onDisconnect(p).remove().then(() => D.set(p, TS())).catch(() => {});
}

function onLinks(v) {
  const before = S.links;
  S.links = v;
  for (const o of Object.keys(v)) {
    if (!S.pub[o]) get(`pub/${o}`).then((p) => { if (p) { S.pub[o] = p; ui.refresh(); } }).catch(() => {});
    if (v[o] === 'friend' && !friendSubs.has(o)) {
      const offs = [
        D.onValue(ref(`presence/${o}`), (s) => { S.online[o] = !!s.val(); ui.refresh(); }, () => { S.online[o] = false; }),
        // name, animal and own-picture version, live, so a friend's new picture shows without a reload
        D.onValue(ref(`pub/${o}`), (s) => { const p = s.val(); if (p) { S.pub[o] = p; loadPic(o, p.p); ui.refresh(); } }, () => {}),
      ];
      friendSubs.set(o, () => offs.forEach((off) => off()));
    }
    if (v[o] === 'got' && before[o] !== 'got' && !firstLinks) {
      emit('request', { from: o });
      setTimeout(() => ui.notice('request', o), 400); // the name has arrived by then
    }
  }
  if (firstLinks) for (const o of Object.keys(v)) if (v[o] === 'blocked') put(`hide/${o}/${S.me.u}`, true).catch(() => {});
  for (const [o, off] of friendSubs) if (v[o] !== 'friend') { off(); friendSubs.delete(o); delete S.online[o]; dropPic(o); }
  firstLinks = false;
  ui.refresh();
}
function onInbox(v) {
  const before = S.inbox;
  S.inbox = v;
  for (const [o, t] of Object.entries(v)) {
    const was = before[o] ? before[o].n || 0 : 0;
    if ((t.n || 0) > was && !firstInbox) {
      emit('message', { from: o, unread: t.n });
      if (ui.openThread() !== o) ui.notice('message', o);
    }
    if (t.n && ui.openThread() === o) markRead(o);
  }
  firstInbox = false;
  ui.refresh();
}
const shownInvites = new Set();
function onInvites(v) {
  S.invites = v;
  for (const [id, inv] of Object.entries(v)) {
    if (!inv || typeof inv.t !== 'number') continue;
    if (now() - inv.t > DAY) { put(`invites/${S.me.u}/${id}`, null).catch(() => {}); continue; }
    if (inv.s === 'sent' && live(inv) && S.links[inv.f] === 'friend' && !shownInvites.has(id)) {
      shownInvites.add(id);
      emit('invite', { id, from: inv.f, game: inv.g, room: inv.r });
      // wait for the friend's name and picture, which may still be on the way after logging in
      const show = () => ui.inviteCard(id, inv);
      if (S.pub[inv.f]) show(); else get(`pub/${inv.f}`).then((p) => { if (p) S.pub[inv.f] = p; }).catch(() => {}).then(show);
    }
  }
  ui.refresh();
}

/* ---------- accounts ---------- */
async function signup(name, avatar) {
  const u = name.toLowerCase();
  for (let i = 0; i < 2; i++) {
    const code = random(6), rescue = random(12), h = await rescueHash(u, rescue);
    try {
      await upd({
        [`accounts/${u}`]: { name, code, rescue: h, avatar, made: TS(), seen: TS(), epoch: 1 },
        [`find/${u}`]: { n: name, a: avatar },
        [`pub/${u}`]: { n: name, a: avatar },
        [`sessions/${uid}`]: { u, e: 1, seen: TS(), made: TS(), label: deviceLabel() },
      });
      enter(u, { name, code, avatar, epoch: 1 });
      return { rescue };
    } catch (e) { /* the name is taken (or the line dropped): try once more */ }
  }
  return { error: 'taken' };
}

/** Log in with a username and login code. Each guess is written down first; the rules allow one
    every few seconds, so codes can't be guessed by a machine. */
async function login(name, codeRaw) {
  const u = name.trim().toLowerCase(), k = cleanCode(codeRaw);
  if (!NAME_RE.test(u) || !CODE_RE.test(k)) return 'nomatch';
  const guess = () => put(`try/${uid}`, { n: u, k, t: TS() });
  try { await guess(); } catch (e) { await sleep(2700); try { await guess(); } catch (e2) { return 'busy'; } }
  let e = null;
  try { e = await get(`accounts/${u}/epoch`); } catch (err) { return 'nomatch'; }
  if (typeof e !== 'number') return 'nomatch';
  try {
    await upd({ [`sessions/${uid}`]: { u, e, seen: TS(), made: TS(), label: deviceLabel() }, [`try/${uid}`]: null });
    enter(u, await get(`accounts/${u}`));
    return '';
  } catch (err) { return 'busy'; }
}

/** "I forgot my code": the rescue code gives a new login code and signs out every other device. */
async function recover(name, rescueRaw) {
  const u = name.trim().toLowerCase(), r = String(rescueRaw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!NAME_RE.test(u) || r.length !== 12) return { error: 'nomatch' };
  const h = await rescueHash(u, r);
  const mark = () => put(`rescue/${uid}`, { u, h, t: TS() });
  try { await mark(); } catch (e) { await sleep(2700); try { await mark(); } catch (e2) { return { error: 'busy' }; } }
  let acc = null;
  try { acc = await get(`accounts/${u}`); } catch (e) { return { error: 'nomatch' }; }
  if (!acc) return { error: 'nomatch' };
  for (let i = 0; i < 2; i++) {
    const code = random(6), e = acc.epoch + 1;
    try {
      await upd({
        [`accounts/${u}/code`]: code, [`accounts/${u}/epoch`]: e,
        [`codes/${acc.code}`]: null, // an old friend code, if there was one, stops working
        [`sessions/${uid}`]: { u, e, seen: TS(), made: TS(), label: deviceLabel() },
      });
      put(`rescue/${uid}`, null).catch(() => {});
      enter(u, { ...acc, code, epoch: e });
      return { code };
    } catch (err) { /* try once more */ }
  }
  return { error: 'busy' };
}

/** A new login code. The old one stops working, and other devices are signed out. */
async function newCode() {
  const m = S.me;
  for (let i = 0; i < 2; i++) {
    const code = random(6), e = m.epoch + 1;
    try {
      await upd({
        [`accounts/${m.u}/code`]: code, [`accounts/${m.u}/epoch`]: e,
        [`codes/${m.code}`]: null,
        [`sessions/${uid}/e`]: e,
      });
      Object.assign(m, { code, epoch: e });
      return true;
    } catch (err) { /* try once more */ }
  }
  return false;
}

async function setAvatar(a) {
  const m = S.me;
  const patch = { [`accounts/${m.u}/avatar`]: a, [`pub/${m.u}/a`]: a };
  if (!m.nofind) patch[`find/${m.u}`] = { n: m.name, a };
  await upd(patch);
  m.avatar = a;
}

/* ---------- own pictures ----------
   A small square JPEG made right here in the page, which also drops the photo's hidden data (like where it
   was taken). Only friends see it; everyone else sees the animal. The grown-up corner can switch own pictures
   off (animals only, both ways). Each browser keeps a copy of a picture until its version (pub/<name>/p)
   changes, so a picture is downloaded once, not on every page: that keeps within the free plan's limits. */
const PIC_SIZE = 128, PIC_MAX = 24000;
const PIC_RE = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/;
const picKey = (o) => 'pn.friends.pic.' + o;
const picWant = {};
function loadPic(o, v) {
  picWant[o] = v || 0;
  if (!v || !S.me || S.me.nopics) { if (S.pics[o]) { delete S.pics[o]; ui.refresh(); } return; }
  let c = null;
  try { c = JSON.parse(store.get(picKey(o)) || 'null'); } catch (e) { /* no copy */ }
  if (c && c.v === v && typeof c.d === 'string' && PIC_RE.test(c.d)) {
    if (S.pics[o] !== c.d) { S.pics[o] = c.d; ui.refresh(); }
    return;
  }
  get(`pics/${o}`).then((d) => {
    if (picWant[o] !== v || typeof d !== 'string' || !PIC_RE.test(d)) return;
    S.pics[o] = d;
    store.set(picKey(o), JSON.stringify({ v, d }));
    ui.refresh();
  }).catch(() => { /* not friends any more, or pictures are off: the animal shows */ });
}
function dropPic(o) { delete S.pics[o]; delete picWant[o]; store.del(picKey(o)); }
function dropAllPics() {
  S.pics = {};
  try { for (const k of Object.keys(localStorage)) if (k.startsWith('pn.friends.pic.')) localStorage.removeItem(k); } catch (e) { /* fine */ }
}
function reloadPics() {
  S.pics = {};
  if (!S.me || S.me.nopics) { dropAllPics(); ui.refresh(); return; } // no copies kept while pictures are off
  for (const o of [S.me.u, ...linked('friend')]) if (S.pub[o]) loadPic(o, S.pub[o].p);
}
/** Any picture file → a centred square JPEG data URL small enough for the rules. */
async function makePic(file) {
  if (!file || !/^image\//.test(file.type) || file.size > 40e6) throw new Error('not a picture');
  let src, url = '';
  try { src = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) {
    url = URL.createObjectURL(file);
    src = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; });
  }
  try {
    const w = src.naturalWidth || src.width, hh = src.naturalHeight || src.height, side = Math.min(w, hh);
    if (!side) throw new Error('empty');
    for (const [size, q] of [[PIC_SIZE, 0.82], [PIC_SIZE, 0.65], [96, 0.6]]) {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const x = c.getContext('2d');
      x.fillStyle = '#ffffff'; // see-through pictures get a white background
      x.fillRect(0, 0, size, size);
      x.imageSmoothingQuality = 'high';
      x.drawImage(src, (w - side) / 2, (hh - side) / 2, side, side, 0, 0, size, size);
      const d = c.toDataURL('image/jpeg', q);
      if (PIC_RE.test(d) && d.length <= PIC_MAX) return d;
    }
    throw new Error('too big');
  } finally {
    if (url) URL.revokeObjectURL(url);
    if (src && src.close) src.close();
  }
}
async function setPicture(d) {
  await upd({ [`pics/${S.me.u}`]: d, [`pub/${S.me.u}/p`]: TS() });
  S.pics[S.me.u] = d; // the copy for this browser follows when the new version arrives
}
async function removePicture() {
  await upd({ [`pics/${S.me.u}`]: null, [`pub/${S.me.u}/p`]: null });
  dropPic(S.me.u);
}
/** The grown-up corner's switch. Off hides this player's own picture from friends and theirs from this player. */
async function setNoPics(off) {
  const u = S.me.u, patch = { [`accounts/${u}/nopics`]: off };
  if (off) patch[`pub/${u}/p`] = null;
  else if (await get(`pics/${u}`).catch(() => null)) patch[`pub/${u}/p`] = TS();
  await upd(patch);
  S.me.nopics = off;
  reloadPics();
}

async function signOut() {
  const m = S.me;
  if (!m) return;
  try {
    await D.onDisconnect(ref(`presence/${m.u}/${here}`)).cancel();
    await put(`presence/${m.u}/${here}`, null);
  } catch (e) { /* gone anyway when the page closes */ }
  stopListening();
  try { await put(`sessions/${uid}`, null); } catch (e) { /* fine */ }
  Object.assign(S, { status: 'out', me: null, links: {}, pub: {}, online: {}, hidden: {}, inbox: {}, invites: {}, rl: {}, pending: [] });
  findList = null;
  coinsGone();
  dropAllPics(); // no friends' pictures left behind on a shared device
  ui.refresh();
}

/* ---------- friends ---------- */
async function findCode(raw) {
  const c = cleanCode(raw);
  if (!CODE_RE.test(c)) return { error: 'shape' };
  if (c === S.me.code) return { error: 'self' };
  const write = async () => {
    const l = await latest(`look/${uid}`, S.look), fresh = !l || now() - l.w >= HOUR;
    if (!fresh && l.n >= 40) return false;
    await put(`look/${uid}`, { c, t: TS(), w: fresh ? TS() : l.w, n: fresh ? 1 : l.n + 1 });
    return true;
  };
  let ok = false;
  try { ok = await write(); } catch (e) { await sleep(2300); try { ok = await write(); } catch (e2) { return { error: 'busy' }; } }
  if (!ok) return { error: 'limit' };
  let found = null;
  try { found = await get(`codes/${c}`); } catch (e) { return { error: 'busy' }; }
  if (!found) return { error: 'none' };
  return { u: found.u, n: found.n, a: found.a, code: c };
}
async function addFriend(f) {
  const me = S.me.u, o = f.u, l = S.links[o];
  if (o === me) return 'self';
  if (l === 'friend') return 'already';
  if (l === 'sent') return 'waiting';
  if (l === 'blocked') return 'blocked';
  if (l === 'got') return (await accept(o)) ? 'friends' : 'cant';
  if (linked('friend').length + linked('sent').length >= MAX_FRIENDS) return 'full';
  const r = await latest(`rl/req/${me}`, S.rl.req), fresh = !r || now() - r.w >= HOUR;
  if (!fresh && r.n >= 20) return 'limit';
  S.pub[o] = { n: f.n, a: f.a };
  try {
    await upd({
      [`links/${me}/${o}`]: 'sent', [`links/${o}/${me}`]: 'got',
      [`rl/req/${me}`]: { w: fresh ? TS() : r.w, n: fresh ? 1 : r.n + 1, t: TS(), via: f.code || 'name' },
    });
    return 'sent';
  } catch (e) {
    // they may have asked us earlier: then this makes us friends
    try { await upd({ [`links/${me}/${o}`]: 'friend', [`links/${o}/${me}`]: 'friend' }); return 'friends'; } catch (e2) { return 'cant'; }
  }
}
async function accept(o) {
  try { await upd({ [`links/${S.me.u}/${o}`]: 'friend', [`links/${o}/${S.me.u}`]: 'friend' }); return true; } catch (e) { return false; }
}
// "Not now" is silent: the other player still sees "waiting".
const notNow = (o) => put(`links/${S.me.u}/${o}`, null).catch(() => {});
const cancelRequest = (o) => upd({ [`links/${S.me.u}/${o}`]: null, [`links/${o}/${S.me.u}`]: null }).catch(() => {});
const removeFriend = (o) => upd({ [`links/${S.me.u}/${o}`]: null, [`links/${o}/${S.me.u}`]: null }).catch(() => {});
async function block(o) {
  // hide/<them>/<me> leaves me out of their searches, so blocking hides both ways
  const mine = S.links[o], patch = { [`links/${S.me.u}/${o}`]: 'blocked', [`hide/${o}/${S.me.u}`]: true };
  if (mine === 'friend' || mine === 'sent') patch[`links/${o}/${S.me.u}`] = null;
  try { await upd(patch); return true; } catch (e) { return false; }
}
async function unblock(o) {
  await put(`links/${S.me.u}/${o}`, null).catch(() => {});
  put(`links/${o}/${S.me.u}`, null).catch(() => {}); // an old request of theirs, if any
  put(`hide/${o}/${S.me.u}`, null).catch(() => {});
}

/* ---------- find friends by name ----------
   find/<name> holds the name and animal of everyone who is findable by name (own pictures are never in it).
   The list is small, so the page keeps a copy for half a minute and searches it right here: names that
   start with the search come first, then names that have it anywhere. People I blocked, and people who
   blocked me, are left out. At most 30 searches a minute: more just wait their turn, without a message. */
const SEARCH_MAX = 30;
let findList = null, findAt = 0, findGet = null;
const searchTimes = [];
function findAll() {
  if (findList && now() - findAt < 30000) return Promise.resolve(findList);
  if (!findGet) findGet = get('find').then((v) => { findList = v || {}; findAt = now(); return findList; }).finally(() => { findGet = null; });
  return findGet;
}
const searchKey = (raw) => String(raw || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16);
async function searchNames(raw) {
  const q = searchKey(raw);
  if (q.length < 2 || !S.me) return [];
  for (;;) {
    while (searchTimes.length && Date.now() - searchTimes[0] > 60000) searchTimes.shift();
    if (searchTimes.length < SEARCH_MAX) break;
    await sleep(60000 - (Date.now() - searchTimes[0]) + 50);
  }
  searchTimes.push(Date.now());
  const all = await findAll(), out = [];
  for (const [u, v] of Object.entries(all)) {
    if (!v || !S.me || u === S.me.u || S.links[u] === 'blocked' || S.hidden[u]) continue;
    const i = u.indexOf(q);
    if (i >= 0) out.push({ u, n: typeof v.n === 'string' ? v.n : u, a: AVATARS[v.a] ? v.a : 0, start: i === 0 });
  }
  return out.sort((a, b) => (b.start - a.start) || a.u.localeCompare(b.u));
}
// Online or not, for a search result: friends are known already; others are looked up, kept 20 seconds.
const seenOnline = new Map();
async function onlineNow(o) {
  if (S.links[o] === 'friend') return !!S.online[o];
  const c = seenOnline.get(o);
  if (c && now() - c[0] < 20000) return c[1];
  let on = false;
  try { on = !!(await get(`presence/${o}`)); } catch (e) { /* not findable any more */ }
  seenOnline.set(o, [now(), on]);
  return on;
}
/** "Findable by name" in Me. Off takes the name out of the search list. */
async function setFindable(on) {
  const m = S.me;
  await upd({ [`accounts/${m.u}/nofind`]: on ? null : true, [`find/${m.u}`]: on ? { n: m.name, a: m.avatar } : null });
  m.nofind = !on;
  if (!on) put(`tc/board/${m.u}`, null).catch(() => {}); // off TileCity's leaderboard too, which shows names to everyone
  if (on) store.set('pn.friends.find.' + m.u, String(now()));
}

/* ---------- chat ---------- */
const outKey = () => 'pn.friends.out.' + S.me.u;
function loadOutbox() { try { return JSON.parse(store.get(outKey()) || '[]').filter((m) => m && m.id && m.to && m.b); } catch (e) { return []; } }
const saveOutbox = () => store.set(outKey(), JSON.stringify(S.pending.map(({ id, to, b, at }) => ({ id, to, b, at }))));
let sending = Promise.resolve();
function sendMessage(o, b) {
  const problem = messageProblem(b);
  if (problem) return problem;
  if (S.me.paused) return 'Chat is paused by a grown-up.';
  const item = { id: newId(), to: o, b, at: Date.now(), state: 'sending' };
  S.pending.push(item);
  saveOutbox();
  ui.refresh();
  sending = sending.then(() => deliver(item));
  return '';
}
function flushOutbox() {
  for (const item of S.pending) if (item.state !== 'queued') { item.state = 'queued'; sending = sending.then(() => deliver(item)); }
}
async function deliver(item) {
  if (!S.me || !S.pending.includes(item)) return;
  item.state = 'sending';
  const me = S.me.u, t = tid(item.to), r = await latest(`rl/msg/${me}`, S.rl.msg), fresh = !r || now() - r.w >= 60000;
  if (!S.me || S.me.u !== me || !S.pending.includes(item)) return;
  if (!fresh && r.n >= 30) { await sleep(r.w + 60500 - now()); return deliver(item); } // 30 a minute: wait, then send
  const done = () => { S.pending = S.pending.filter((m) => m !== item); saveOutbox(); ui.refresh(); };
  try {
    await upd({
      [`msgs/${t}/${item.id}`]: { f: me, to: item.to, b: item.b, t: TS() },
      [`rl/msg/${me}`]: { w: fresh ? TS() : r.w, n: fresh ? 1 : r.n + 1, t: TS() },
      [`inbox/${item.to}/${me}/t`]: TS(), [`inbox/${item.to}/${me}/n`]: D.increment(1),
      [`inbox/${me}/${item.to}/t`]: TS(), [`inbox/${me}/${item.to}/n`]: D.increment(0),
    });
    done();
  } catch (e) {
    try { if (await get(`msgs/${t}/${item.id}`)) { done(); return; } } catch (e2) { /* not there */ }
    item.state = 'failed';
    item.why = S.me.paused ? 'Chat is paused by a grown-up.' : S.links[item.to] !== 'friend' ? 'You can only chat with friends.' : 'Not sent.';
    ui.refresh();
  }
}
function retry(item) { item.state = 'queued'; sending = sending.then(() => deliver(item)); ui.refresh(); }
function dropPending(item) { S.pending = S.pending.filter((m) => m !== item); saveOutbox(); ui.refresh(); }
const markRead = (o) => { if (S.inbox[o] && S.inbox[o].n) put(`inbox/${S.me.u}/${o}/n`, 0).catch(() => {}); };
function watchThread(o, fn) {
  const q = D.query(ref(`msgs/${tid(o)}`), D.orderByKey(), D.limitToLast(80));
  return D.onValue(q, (s) => fn(Object.entries(s.val() || {}).map(([id, m]) => ({ id, ...m })).sort((a, b) => (a.id < b.id ? -1 : 1))), () => fn([]));
}
async function report(o, why, msg) {
  const r = { r: S.me.u, x: o, why, t: TS() };
  if (msg) Object.assign(r, { th: tid(o), m: msg.id, b: msg.b });
  // their own picture goes with it, exactly as it is now, so the owner sees what was reported
  const pic = S.pics[o] ? await get(`pics/${o}`).catch(() => null) : null;
  if (typeof pic === 'string') r.pic = pic;
  const go = (x) => upd({ [`reports/${newId()}`]: x, [`rl/rep/${S.me.u}`]: TS() });
  try { await go(r); return true; } catch (e) {
    await sleep(10500);
    const { pic: _, ...plain } = r; // the picture may have changed in between
    try { await go(plain); return true; } catch (e2) { return false; }
  }
}

/* ---------- for games that keep something under the player's account (TileCity's worlds) ----------
   The database rules decide what a player may read and write (src/tilecity-rules.js); this only asks. */
const tcPath = (p) => { const s = String(p); if (!/^tc\/[A-Za-z0-9/_-]+$/.test(s)) throw new Error('only tc/ paths'); return s; };
const tcPatch = (patch) => { for (const k of Object.keys(patch)) tcPath(k); return patch; };
const gameApi = Object.freeze({
  /** 'loading', 'out' (no account on this device), 'in' or 'broken' (Firebase can't be reached) */
  get status() { return S.status; },
  get me() { return S.me ? { u: S.me.u, name: S.me.name, avatar: S.me.avatar, face: AVATARS[S.me.avatar][0], hidden: S.me.nofind } : null; },
  get device() { return uid || ''; },
  get connected() { return S.connected; },
  get friends() { return friends().map((o) => ({ u: o, name: nameOf(o), face: (AVATARS[avatarOf(o)] || AVATARS[0])[0], online: !!S.online[o] })); },
  /** People I blocked, or who blocked me: a game leaves them out of what it shows. */
  apart: (o) => S.links[o] === 'blocked' || !!S.hidden[o],
  face: (a) => (AVATARS[a] || AVATARS[0])[0],
  now,
  TS: { '.sv': 'timestamp' },
  get: (p) => get(tcPath(p)),
  set: (p, v) => put(tcPath(p), v),
  update: (patch) => upd(tcPatch(patch)),
  watch: (p, fn, lost) => D.onValue(ref(tcPath(p)), (s) => fn(s.val()), () => { if (lost) lost(); }),
  /** The `n` children of `p` with the highest `key`. */
  top: async (p, key, n) => (await D.get(D.query(ref(tcPath(p)), D.orderByChild(key), D.limitToLast(n)))).val() || {},
  /** Firebase removes `p` by itself when this page closes or loses its connection. */
  goneWithMe: (p) => D.onDisconnect(ref(tcPath(p))).remove(),
  /** Why a text can't be used ('' when it is fine): the same kind-words check as chat. */
  problem: (text) => messageProblem(text),
});

/* ---------- invites ---------- */
async function sendInvites(list, g, room) {
  const me = S.me.u, patch = {}, sent = [];
  for (const o of list) {
    const id = newId();
    sent.push([o, id]);
    patch[`invites/${o}/${id}`] = { f: me, g, r: room || '', t: TS(), k: S.online[o] ? 'now' : 'later', s: 'sent' };
  }
  patch[`rl/inv/${me}`] = TS();
  try { await upd(patch); } catch (e) { await sleep(2200); try { await upd(patch); } catch (e2) { return false; } }
  for (const [o, id] of sent) {
    const off = D.onValue(ref(`invites/${o}/${id}/s`), (s) => {
      if (s.val() === 'yes') { ui.toast(`${nameOf(o)} is on the way!`); off(); } else if (s.val() === 'no') off();
    }, () => {});
    setTimeout(off, 11 * 60000);
  }
  return true;
}
function answerInvite(id, yes) {
  const inv = S.invites[id];
  if (!inv) return;
  const p = put(`invites/${S.me.u}/${id}/s`, yes ? 'yes' : 'no').catch(() => {});
  if (yes) {
    const go = () => { location.href = joinUrl(inv.g, inv.r); };
    Promise.race([p, sleep(800)]).then(go);
  }
}

/* ================================================================== the panel */
const ICONS = {
  friends: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5"/><circle cx="16.5" cy="9" r="2.6"/><path d="M15.2 14.2c2.6-.4 4.7 1.2 5.3 4.3"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M4 5.5h16v10H9.5L5 19.5v-4H4z"/></svg>',
  add: '<svg viewBox="0 0 24 24"><circle cx="10" cy="8" r="3.4"/><path d="M3.5 19.5c.7-3.4 3.2-5.3 6.5-5.3"/><path d="M18 12.5v7M14.5 16h7"/></svg>',
  me: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/></svg>',
  invite: '<svg viewBox="0 0 24 24"><path d="M3.5 12 20 4.5 15.5 20l-3.7-6.3z"/><path d="M11.8 13.7 20 4.5"/></svg>',
  close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a1 1 0 0 1 1-1h9"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="M4 12h14M13 6.5 18.5 12 13 17.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12.5 10 17l9-10"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z"/></svg>',
  out: '<svg viewBox="0 0 24 24"><path d="M14 5H6v14h8M10.5 12H20M16.5 8.5 20 12l-3.5 3.5"/></svg>',
  key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="3.5"/><path d="M11.5 12H20M17 12v3M20 12v2.5"/></svg>',
  flag: '<svg viewBox="0 0 24 24"><path d="M6 21V4M6 4.5h11l-2.5 4 2.5 4H6"/></svg>',
  stop: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M6.5 17.5l11-11"/></svg>',
  remove: '<svg viewBox="0 0 24 24"><circle cx="10" cy="8" r="3.4"/><path d="M3.5 19.5c.7-3.4 3.2-5.3 6.5-5.3M15 16h6"/></svg>',
  pic: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="9" cy="10" r="1"/><circle cx="15" cy="10" r="1"/><path d="M8.5 14.5c2 2 5 2 7 0"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>',
};
const CSS = `
/* fixed and on top, so the panel covers the site's sticky top bar and any game's own layers */
:host{all:initial;position:fixed;top:0;left:0;width:0;height:0;z-index:2147483000}
*{box-sizing:border-box}
.fx{--bg:#1f1f1d;--card:#2a2a27;--card2:#33332f;--line:rgba(249,246,238,.16);--text:#f9f6ee;--soft:rgba(249,246,238,.74);--friend:#5ecfae;--friend-hi:#7fe0c3;--ink:#0f201a;--play:#c53716;--warn:#ffb4a6;
  font:16px/1.45 Manrope,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--text);-webkit-font-smoothing:antialiased}
[hidden]{display:none!important}
button,input,textarea{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:3px solid var(--friend-hi);outline-offset:2px}
[tabindex="-1"]:focus{outline:none}
.ic{display:inline-flex;width:22px;height:22px;flex:none}
.ic svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.scrim{position:fixed;inset:0;background:rgba(10,10,9,.55);z-index:1}
.panel{position:fixed;top:0;right:0;bottom:0;width:min(420px,100vw);z-index:2;display:flex;flex-direction:column;background:var(--bg);border-left:1px solid var(--line);box-shadow:-24px 0 60px rgba(0,0,0,.45)}
.play .panel{width:min(380px,100vw)}
.head{display:flex;align-items:center;gap:8px;padding:12px 12px 12px 18px;border-bottom:1px solid var(--line);min-height:64px}
.head h2{flex:1;margin:0;font:300 24px/1.15 "Roboto Serif",Georgia,serif;letter-spacing:.005em}
.head .b{flex:none}
.tabs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;border-bottom:1px solid var(--line)}
.tab{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:60px;padding:6px 2px;background:none;border:0;border-bottom:3px solid transparent;color:var(--soft);font-size:14px;font-weight:600}
.tab[aria-selected=true]{color:var(--text);border-bottom-color:var(--friend)}
.tab .dot{position:absolute;top:6px;left:calc(50% + 8px)}
.body{flex:1;overflow:auto;padding:18px;overscroll-behavior:contain}
.foot{display:flex;align-items:center;gap:10px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));border-top:1px solid var(--line);min-height:70px}
.foot .right{margin-left:auto;display:flex;gap:10px}
.foot:empty,.foot.none{display:none}
.b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;min-width:44px;padding:0 18px;border-radius:999px;border:1.5px solid var(--line);background:transparent;color:var(--text);font-weight:600;font-size:16px;line-height:1.1;text-align:center;text-decoration:none;white-space:nowrap}
.b:hover{border-color:rgba(249,246,238,.4)}
.b.primary{background:var(--friend);border-color:var(--friend);color:var(--ink)}
.b.primary:hover{background:var(--friend-hi);border-color:var(--friend-hi)}
.b.primary[disabled]{background:rgba(94,207,174,.28);border-color:transparent;color:rgba(15,32,26,.7);cursor:not-allowed}
.b.quiet{border-color:transparent;color:var(--soft);padding:0 12px}
.b.quiet:hover{color:var(--text);border-color:var(--line)}
.b.soft{border-color:rgba(94,207,174,.55);color:var(--friend-hi)}
.b.warn{border-color:rgba(255,180,166,.45);color:var(--warn)}
.b.wide{width:100%}
p{margin:0 0 12px}
.lede{font-size:17px;color:var(--soft)}
.small{font-size:15px;color:var(--soft)}
h3{margin:22px 0 10px;font-size:13px;letter-spacing:.16em;text-transform:uppercase;font-weight:600;color:var(--soft)}
h3:first-child{margin-top:0}
.field{display:block;margin:0 0 16px}
.field>span{display:block;margin:0 0 6px;font-weight:600}
.field input,.field textarea,.compose textarea{width:100%;min-height:54px;padding:0 14px;background:var(--card);border:2px solid var(--line);border-radius:12px;font-size:20px;outline:none}
.field input:focus,.compose textarea:focus{border-color:var(--friend)}
.field input.code{font-family:ui-monospace,Consolas,"Roboto Mono",monospace;letter-spacing:.22em;text-transform:uppercase;font-size:24px}
.hint{display:block;margin-top:6px;font-size:15px;color:var(--soft)}
.err{margin:6px 0 0;color:var(--warn);font-size:16px}
.err:empty{display:none}
.ok{color:var(--friend-hi)}
.ava{display:inline-grid;place-items:center;width:44px;height:44px;flex:none;border-radius:50%;background:var(--card2);font-size:25px;line-height:1}
.ava.big{width:72px;height:72px;font-size:42px}
.ava.pic{display:block;object-fit:cover;background:#fff}
.pic-preview{display:flex;align-items:center;gap:14px;margin:4px 0 12px}
.pic-preview .small{margin:0}
.pic-acts{display:flex;flex-wrap:wrap;gap:8px}
.row{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)}
.row:last-child{border-bottom:0}
.row .who{flex:1;min-width:0}
.row .name{display:block;font-weight:700;font-size:17px;overflow:hidden;text-overflow:ellipsis}
.row .sub{display:flex;align-items:center;gap:6px;font-size:15px;color:var(--soft)}
.row .acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.on{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--friend);box-shadow:0 0 0 3px rgba(94,207,174,.25)}
.off{display:inline-block;width:10px;height:10px;border-radius:50%;border:2px solid rgba(249,246,238,.35)}
.badge{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:var(--friend);color:var(--ink);font-size:13px;font-weight:800;line-height:1}
.more{margin:4px 0 0 56px;display:flex;gap:8px;flex-wrap:wrap}
.empty{text-align:center;padding:26px 8px}
.empty svg{width:132px;height:96px;margin:0 auto 14px;display:block}
.empty p{font-size:17px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px}
.code-card{text-align:center}
.code-card .big{display:block;margin:6px 0 10px;font:600 40px/1.1 ui-monospace,Consolas,"Roboto Mono",monospace;letter-spacing:.2em;padding-left:.2em;color:var(--friend-hi)}
.rescue{margin-top:16px;border:2px dashed rgba(255,180,166,.5);border-radius:16px;padding:16px;background:rgba(255,180,166,.06)}
.rescue .big{display:block;margin:8px 0;font:600 26px/1.2 ui-monospace,Consolas,monospace;letter-spacing:.12em;color:var(--warn);word-break:break-all}
.check{display:flex;align-items:center;gap:12px;min-height:52px;padding:6px 0;cursor:pointer}
.check input{width:26px;height:26px;flex:none;accent-color:var(--friend)}
.avatars{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.avatars button{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:76px;padding:8px 2px;border-radius:14px;border:2px solid var(--line);background:var(--card);font-size:14px;font-weight:600}
.avatars button span:first-child{font-size:30px;line-height:1.1}
.avatars button[aria-pressed=true]{border-color:var(--friend);background:rgba(94,207,174,.14)}
.found{display:flex;align-items:center;gap:14px}
.search{position:relative;display:block;margin:0 0 6px}
.search .ic{position:absolute;left:15px;top:17px;width:21px;height:21px;color:var(--soft);pointer-events:none}
.search input{width:100%;min-height:54px;padding:0 14px 0 46px;background:var(--card);border:2px solid var(--line);border-radius:27px;font-size:19px;outline:none;-webkit-appearance:none;appearance:none}
.search input:focus{border-color:var(--friend)}
.search input::-webkit-search-cancel-button{-webkit-appearance:none;appearance:none}
.said:empty{display:none}
.said{margin:8px 0 0}
.who-b{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:52px;padding:0;background:none;border:0;border-radius:12px;text-align:left;cursor:pointer}
.who-b:focus-visible{outline:2px solid var(--friend);outline-offset:3px}
.who-b:hover .name{text-decoration:underline}
.profile{text-align:center;padding:8px 0 0}
.profile .ava.big{width:104px;height:104px;font-size:60px;margin:0 auto 12px}
.profile img.ava.big{display:block}
.profile .name{display:block;font-size:26px;font-weight:700;overflow-wrap:anywhere}
.profile .sub{display:flex;align-items:center;justify-content:center;gap:6px;margin-top:4px;color:var(--soft)}
.profile-acts{display:grid;gap:8px;margin-top:20px}
.found b{font-size:20px}
.thread{display:flex;flex-direction:column;gap:6px}
.msg{display:flex;align-items:flex-end;gap:6px;max-width:100%}
.msg .bub{max-width:78%;padding:9px 13px;border-radius:18px 18px 18px 6px;background:var(--card2);white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px}
.msg.mine{flex-direction:row-reverse}
.msg.mine .bub{border-radius:18px 18px 6px 18px;background:var(--friend);color:var(--ink)}
.msg .state{font-size:14px;color:var(--soft);padding:0 4px}
.msg .state.bad{color:var(--warn)}
.msg .rep{min-height:44px;padding:0 8px;background:none;border:0;color:var(--soft);font-size:14px;opacity:.75}
.msg .rep:hover,.msg .rep:focus-visible{opacity:1;color:var(--text)}
.day{align-self:center;margin:10px 0 4px;font-size:14px;color:var(--soft)}
.compose{display:flex;gap:10px;align-items:flex-end;width:100%}
.compose textarea{flex:1;min-height:48px;max-height:120px;padding:11px 14px;font-size:17px;resize:none;line-height:1.35}
.note{padding:12px 14px;border-radius:12px;background:rgba(249,246,238,.06);font-size:16px}
.toggle{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:56px;padding:8px 0}
.toggle button{min-width:96px}
.parent .row .name{font-size:16px}
.chatlog{margin:6px 0 0;padding:10px 12px;border-radius:12px;background:var(--card);font-size:15px}
.chatlog div{padding:2px 0}
.spin{width:34px;height:34px;margin:30px auto 14px;border:3px solid var(--line);border-top-color:var(--friend);border-radius:50%;animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.spin{animation-duration:3s}}
.join{position:fixed;z-index:4;left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:26px 26px 20px;border:1px solid rgba(94,207,174,.5);border-radius:24px;background:#262623;box-shadow:0 30px 90px rgba(0,0,0,.6);animation:joinin .3s cubic-bezier(.2,.8,.2,1);outline:none}
@keyframes joinin{from{opacity:0;transform:translate(-50%,-46%)}}
.join svg.wave{display:block;width:132px;margin:0 auto 6px}
.join>div:first-child{text-align:center}.join>div:first-child svg{width:132px;height:96px}
.join h2{margin:4px 0 6px;text-align:center;font-size:27px;line-height:1.2}
.join .why{margin:14px 0 20px;padding:0;list-style:none;display:grid;gap:10px;font-size:17px}
.join .why li{display:flex;align-items:center;gap:12px}.join .why .ic,.join .why .nc{width:24px;height:24px;flex:none;color:var(--friend-hi)}
.join .pick{display:grid;gap:10px}.join .pick .b{width:100%;min-height:52px;font-size:17px}
@media (max-height:520px){.join>div:first-child{display:none}.join{padding:16px 20px 12px;width:min(600px,calc(100vw - 24px))}.join .why{margin:8px 0 12px;gap:4px}.join .pick{grid-template-columns:1fr 1fr}.join .pick .b.quiet{grid-column:1/-1;min-height:44px}}
@media (prefers-reduced-motion:reduce){.join{animation:none}}
.toasts{position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:3;display:flex;flex-direction:column;gap:10px;width:min(440px,calc(100vw - 20px));pointer-events:none}
.play .toasts{top:56px}
.toast{pointer-events:auto;display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 16px;border-radius:16px;background:#2b2b28;border:1px solid rgba(94,207,174,.5);box-shadow:0 18px 50px rgba(0,0,0,.5);animation:pop .25s ease-out}
.toast p{flex:1;min-width:180px;margin:0;font-size:17px}
.toast .acts{display:flex;gap:8px;margin-left:auto}
@keyframes pop{from{opacity:0;transform:translateY(-8px)}}
.fab{position:fixed;top:0;left:var(--fab-x,50%);transform:translateX(-50%);z-index:3;touch-action:none;user-select:none;-webkit-user-select:none;display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 16px 8px;border:1px solid rgba(249,246,238,.22);border-top:0;border-radius:0 0 16px 16px;background:rgba(31,31,29,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:var(--text);font-size:16px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.3)}
.fab.side{top:var(--fab-y,40%);left:auto;right:0;transform:translateY(-50%);flex-direction:column;justify-content:center;gap:3px;min-height:58px;min-width:52px;padding:9px 6px;border:1px solid rgba(249,246,238,.22);border-right:0;border-radius:14px 0 0 14px;font-size:13px}
.fab.side.l{left:0;right:auto;border-left:0;border-right:1px solid rgba(249,246,238,.22);border-radius:0 14px 14px 0}
.fab.side .badge{position:absolute;top:-8px;left:-6px}
.fab.side.l .badge{left:auto;right:-6px}
.fab.low{top:auto;bottom:0;border-top:1px solid rgba(249,246,238,.22);border-bottom:0;border-radius:16px 16px 0 0;padding:8px 16px calc(6px + env(safe-area-inset-bottom))}
.fab.away{visibility:hidden}
.fab:hover{background:rgba(31,31,29,.96)}
.fab .ic{width:20px;height:20px;color:var(--friend-hi)}
@media (max-width:560px){.panel,.play .panel{width:100vw;border-left:0}.head h2{font-size:22px}}
@media (max-height:500px){.tab{min-height:50px;flex-direction:row;gap:6px}.head{min-height:54px;padding-top:6px;padding-bottom:6px}.foot{min-height:60px;padding-top:8px;padding-bottom:8px}.body{padding:14px 18px}}
`;
const WAVE = '<svg viewBox="0 0 132 96" aria-hidden="true"><ellipse cx="66" cy="88" rx="56" ry="6" fill="rgba(249,246,238,.08)"/><circle cx="44" cy="42" r="24" fill="#5ecfae"/><circle cx="88" cy="46" r="22" fill="#f2b36b"/><circle cx="37" cy="38" r="2.6" fill="#0f201a"/><circle cx="51" cy="38" r="2.6" fill="#0f201a"/><path d="M37 48c4 4 10 4 14 0" stroke="#0f201a" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="82" cy="43" r="2.4" fill="#3a2410"/><circle cx="95" cy="43" r="2.4" fill="#3a2410"/><path d="M82 52c3.6 3.4 9.4 3.4 13 0" stroke="#3a2410" stroke-width="2.3" fill="none" stroke-linecap="round"/><path d="M112 30c4-6 4-12 1-16M118 34c6-6 7-14 3-20" stroke="#f9f6ee" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/></svg>';

function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'text') e.textContent = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat(3)) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(String(k)));
  return e;
}
function icon(name) { const s = h('span', { class: 'ic', 'aria-hidden': 'true' }); s.innerHTML = ICONS[name]; return s; }
function btn(label, kind, onclick, ic, extra) { return h('button', { type: 'button', class: 'b ' + (kind || ''), onclick, ...(extra || {}) }, ic ? icon(ic) : null, label); }
function ava(a, big) { const [e, word] = AVATARS[a] || AVATARS[0]; return h('span', { class: 'ava' + (big ? ' big' : ''), role: 'img', 'aria-label': word }, e); }
/** A player's picture: their own one for friends (and themself), otherwise their animal. */
function avaOf(o, big) {
  const self = S.me && o === S.me.u, d = S.pics[o];
  if (d) return h('img', { class: 'ava pic' + (big ? ' big' : ''), src: d, alt: self ? 'Your picture' : `${nameOf(o)}’s picture` });
  return ava(self ? S.me.avatar : avatarOf(o), big);
}
function empty(text, button) { const d = h('div', { class: 'empty' }); d.innerHTML = WAVE; d.append(h('p', { text }), button || ''); return d; }
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/* ================================================================== N coins
   Blue coins with an N that belong to the account. Playing any game earns one a minute; they buy extras in
   the games. No real money, ever. Everything is checked again by src/coins-rules.js. This file is put into
   friends.js by build.js. The things to buy are listed in coins.json.

   For games:  Friends.coins.status     'loading', 'off' (no coins here), 'out' (no account on this device) or 'in'
               Friends.coins.has(id)    is it theirs?      Friends.coins.price(id)   what it costs
               Friends.coins.buy(id)    asks the player, then resolves to true or false
               window 'neutral-coins'   an event each time any of this changes */
const ITEMS = [{"id":"tilecity-premium","g":"tilecity","t":"Premium battle pass","d":"A second row of rewards, in all your cities.","p":150},{"id":"voidlings-premium","g":"voidlings","t":"Premium battle pass","d":"Double XP and 8 extra looks.","p":150},{"id":"bean-scramble-bee","g":"bean-scramble","t":"Busy Bee","d":"A skin with wings and stripes.","p":40},{"id":"bean-scramble-wizard","g":"bean-scramble","t":"Bean Wizard","d":"A skin with a tall hat and a beard.","p":60},{"id":"bean-scramble-unicorn","g":"bean-scramble","t":"Unicorn","d":"A skin with a golden horn and a rainbow mane.","p":100},{"id":"zigwave-candy","g":"zigwave","t":"Candy Rush","d":"An arrow with a candy trail.","p":30},{"id":"zigwave-nova","g":"zigwave","t":"Blue Nova","d":"An arrow with a glowing blue trail.","p":50},{"id":"zigwave-phoenix","g":"zigwave","t":"Star Phoenix","d":"An arrow with wide wings and a rainbow trail.","p":80},{"id":"pixel-dominion-sky","g":"pixel-dominion","t":"Sky blue name","d":"Your name in bright blue on the map.","p":30},{"id":"pixel-dominion-rocket","g":"pixel-dominion","t":"Rocket badge","d":"A rocket beside your name.","p":40},{"id":"pixel-dominion-gem","g":"pixel-dominion","t":"Diamond badge","d":"A diamond beside your name.","p":80}];
const COIN_GIFT = 50, COIN_DAILY = 10, COIN_MOST = 120, MINUTE = 60000;
const COIN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#2473dd" stroke="none"/><circle cx="12" cy="12" r="8.7" fill="none" stroke="#a9cfff" stroke-width="1.3"/><path d="M8.8 16V8l6.4 8V8" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// open: may this page read the coin rules' own mark? (null: not known yet)
const C = { open: null, have: null, owned: {}, known: false };
{ const kept = JSON.parse(store.get('pn.coins.owned') || 'null'); if (kept && typeof kept === 'object') C.owned = kept; }
const coinItem = (id) => ITEMS.find((i) => i.id === id);
const coinKeys = (it) => [it.p, ...(it.was || [])].map((p) => `${it.id}_${p}`); // `was`: old prices, still theirs
const hasItem = (id) => { const it = coinItem(id); return !!it && C.open !== false && coinKeys(it).some((k) => C.owned[k]); };
const coinBalance = () => (C.have ? C.have.b : 0);
const coinToday = () => (C.have && C.have.d === Math.floor(now() / DAY) ? C.have.n : 0);
function coinStatus() {
  if (C.open === false || S.status === 'broken') return 'off';
  if (C.open === null || S.status === 'loading') return 'loading';
  if (S.status !== 'in') return 'out';
  return C.have && C.known ? 'in' : 'loading';
}
let coinSig = '';
function coinsChanged() {
  const sig = JSON.stringify([coinStatus(), coinBalance(), Object.keys(C.owned)]);
  if (sig === coinSig) return;
  coinSig = sig;
  for (const b of document.querySelectorAll('[data-coins-open]')) {
    const st = coinStatus();
    b.hidden = st !== 'in';
    const n = b.querySelector('b');
    if (n) n.textContent = String(coinBalance());
    b.setAttribute('aria-label', `N coins: ${coinBalance()}`);
  }
  for (const e of document.querySelectorAll('[data-coins-note]')) {
    e.hidden = !['in', 'out'].includes(coinStatus());
    const b = e.querySelector('button');
    if (b) b.textContent = coinStatus() === 'in' ? 'See my coins' : 'Make an account';
  }
  window.dispatchEvent(new CustomEvent('neutral-coins'));
}
async function coinsProbe() {
  try { await get('coinsOpen'); C.open = true; } catch (e) { C.open = false; }
  if (C.open && S.me) coinsListen();
  ui.refresh();
}
function coinsListen() {
  if (!C.open || !S.me) return;
  const u = S.me.u;
  subs.push(D.onValue(ref(`coins/${u}`), (s) => {
    const v = s.val();
    if (!v) { put(`coins/${u}`, { b: COIN_GIFT, e: COIN_GIFT, t: TS(), d: 0, n: 0 }).then(() => ui.toast(`Welcome gift: ${COIN_GIFT} N coins!`, [], 6000)).catch(() => {}); return; }
    C.have = v; ui.refresh();
  }, () => {}));
  subs.push(D.onValue(ref(`owned/${u}`), (s) => { C.owned = s.val() || {}; C.known = true; store.set('pn.coins.owned', JSON.stringify(C.owned)); ui.refresh(); }, () => {}));
}
function coinsGone() { C.have = null; C.owned = {}; C.known = false; store.del('pn.coins.owned'); }

/* ---- earning: a minute counts while the game is on screen and somebody is playing it ---- */
let played = Math.min(+store.get('pn.coins.played') || 0, MINUTE), beat = Date.now(), touched = 0, earning = false;
if (PAGE === 'play') {
  for (const t of ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'wheel']) addEventListener(t, () => { touched = Date.now(); }, { capture: true, passive: true });
  setInterval(() => {
    const t = Date.now(), dt = Math.min(t - beat, 6000);
    beat = t;
    if (document.hidden || t - touched > 90000 || coinStatus() !== 'in' || !S.connected || coinToday() >= COIN_MOST) return;
    played = Math.min(played + dt, MINUTE);
    store.set('pn.coins.played', String(played));
    if (played >= MINUTE) earnCoin();
  }, 3000);
}
async function earnCoin() {
  const h = C.have, u = S.me.u, d = Math.floor(now() / DAY), first = d > h.d, plus = first ? 1 + COIN_DAILY : 1;
  if (earning || now() - h.t < 56000) return;
  earning = true;
  try {
    await put(`coins/${u}`, { b: h.b + plus, e: h.e + plus, t: TS(), d, n: first ? 1 : h.n + 1, ...(h.x ? { x: h.x } : {}) });
    played = 0; store.set('pn.coins.played', '0');
    ui.coinPop(plus);
  } catch (e) { played = MINUTE - 9000; /* another tab was first, or the line dropped: soon again */ }
  earning = false;
}
/** Pays for a thing and puts it on the account in one go, or does neither. */
async function buyItem(id) {
  const it = coinItem(id), u = S.me && S.me.u;
  if (!it || !u || hasItem(id)) return hasItem(id);
  const k = `${id}_${it.p}`;
  for (let i = 0; i < 2; i++) {
    const h = await get(`coins/${u}`);
    if (!h || h.b < it.p) return false;
    try {
      await upd({ [`coins/${u}`]: { ...h, b: h.b - it.p, x: k }, [`owned/${u}/${k}`]: TS() });
      C.have = { ...h, b: h.b - it.p, x: k }; C.owned = { ...C.owned, [k]: now() };
      ui.refresh();
      return true;
    } catch (e) { /* a coin came in at the same moment: once more */ }
  }
  return false;
}
let asking = null; // the game waiting for a yes or a no
const answer = (yes) => { const f = asking; asking = null; if (f) f(yes); };
const coinsApi = Object.freeze({
  get status() { return coinStatus(); },
  get balance() { return coinBalance(); },
  has: hasItem,
  price: (id) => (coinItem(id) || { p: 0 }).p,
  open: () => ui.open('coins'),
  buy(id) {
    if (hasItem(id)) return Promise.resolve(true);
    if (!coinItem(id) || coinStatus() === 'off') return Promise.resolve(false);
    if (coinStatus() !== 'in') { ui.open(); return Promise.resolve(false); }
    answer(false);
    return new Promise((r) => { asking = r; ui.open('buy', { id }); });
  },
});

/* ---- the screens ---- */
const COIN_CSS = `
.nc{display:inline-flex;width:22px;height:22px;flex:none}.nc svg{width:100%;height:100%}
.purse{display:flex;align-items:center;gap:16px}.purse .nc{width:64px;height:64px}
.purse b{display:block;font-size:40px;line-height:1.05;font-variant-numeric:tabular-nums}
.meter{height:10px;margin:14px 0 6px;border-radius:5px;background:rgba(249,246,238,.12);overflow:hidden}.meter i{display:block;height:100%;border-radius:5px;background:#4b95f3}
.b.coin{background:#2473dd;border-color:#2473dd;color:#fff}.b.coin:hover{background:#3984ea;border-color:#3984ea}.b.coin .nc{width:20px;height:20px}
.b.coin[disabled]{opacity:.5;cursor:not-allowed}
.yours{display:inline-flex;align-items:center;gap:6px;min-height:44px;color:var(--friend-hi);font-weight:700}
.row .sub.wrap{white-space:normal;display:block}
.sum{display:grid;grid-template-columns:1fr auto;gap:8px 16px;margin-top:16px;font-size:17px}.sum b{display:inline-flex;align-items:center;gap:6px;justify-content:flex-end;font-variant-numeric:tabular-nums}
.pop{position:fixed;z-index:4;display:flex;align-items:center;gap:5px;padding:5px 11px 5px 7px;border-radius:20px;background:#1d1f24;color:#fff;font-weight:800;font-size:16px;pointer-events:none;animation:coinup 2.4s ease-out forwards}
@keyframes coinup{0%{opacity:0;transform:translate(-50%,8px) scale(.8)}15%{opacity:1;transform:translate(-50%,0) scale(1)}75%{opacity:1}100%{opacity:0;transform:translate(-50%,-10px)}}
`;
const nc = () => { const s = h('span', { class: 'nc', 'aria-hidden': 'true' }); s.innerHTML = COIN_SVG; return s; };
const coinB = (text, onclick, extra) => h('button', { type: 'button', class: 'b coin', onclick, ...(extra || {}) }, nc(), text);
/** The coin screens; `k` is what the panel lends them. */
const coinViews = (k) => ({
  coins: () => {
    let box;
    const draw = () => {
      const n = coinToday(), left = COIN_MOST - n;
      const row = (it) => h('div', { class: 'row' }, h('div', { class: 'who' }, h('span', { class: 'name', text: it.t }), h('span', { class: 'sub wrap', text: it.d })),
        h('div', { class: 'acts' }, hasItem(it.id) ? h('span', { class: 'yours' }, icon('check'), 'Yours') : coinB(String(it.p), () => k.go('buy', { id: it.id, back: true }), { 'aria-label': `Get ${it.t} for ${it.p} N coins` })));
      const games = [...new Set(ITEMS.map((i) => i.g))].sort((a, b) => (b === GAME) - (a === GAME));
      box.replaceChildren(
        h('div', { class: 'card' }, h('div', { class: 'purse' }, nc(), h('div', {}, h('b', { text: String(coinBalance()) }), 'N coins')),
          h('div', { class: 'meter', role: 'img', 'aria-label': `${n} of ${COIN_MOST} coins today` }, h('i', { style: `width:${Math.round((n / COIN_MOST) * 100)}%` })),
          h('p', { class: 'small', style: 'margin:0', text: left > 0 ? `Today: ${n} of ${COIN_MOST}. You get 1 coin for each minute you play, in any game. The first minute of a day gives ${COIN_DAILY} more.` : `You have all ${COIN_MOST} coins for today. New ones tomorrow!` })),
        ...games.flatMap((g) => [h('h3', { text: titleOf(g) }), ...ITEMS.filter((i) => i.g === g).map(row)]),
        h('p', { class: 'small', style: 'margin-top:18px', text: 'N coins are only earned by playing. They never cost real money.' }));
    };
    return { title: 'N coins', tab: 'coins', build(b) { box = h('div'); b.append(box); draw(); }, refresh: draw };
  },
  buy: (p) => {
    const it = coinItem(p.id), have = coinBalance(), short = it.p - have;
    const done = () => { if (p.back) k.go('coins'); else k.close(); };
    return {
      title: short > 0 ? 'Not enough coins yet' : 'Get this?', back: p.back ? ['coins'] : null,
      build(b, f) {
        const line = (label, n) => [h('span', { text: label }), h('b', {}, nc(), String(n))], err = h('p', { class: 'err', role: 'alert' });
        b.append(h('div', { class: 'card' }, h('span', { class: 'small', text: titleOf(it.g) }), h('p', { style: 'font-size:22px;font-weight:700;margin:2px 0 4px', text: it.t }), h('p', { class: 'small', style: 'margin:0', text: it.d }),
          h('div', { class: 'sum' }, ...line('You have', have), ...line('It costs', it.p), ...(short > 0 ? line('You need', short) : line('Left after', have - it.p)))), err);
        if (short > 0) { b.append(h('p', { class: 'lede', style: 'margin-top:16px', text: 'Play any game to earn more: 1 coin a minute.' })); f.append(h('div', { class: 'right' }, btn('OK', 'primary', done))); return; }
        const yes = coinB(`Get it for ${it.p}`, async () => {
          yes.disabled = true;
          let ok = false;
          try { ok = await buyItem(it.id); } catch (e) { /* the line dropped */ }
          if (!ok) { yes.disabled = false; err.textContent = 'That didn’t work. Your coins are still yours. Try again.'; return; }
          answer(true);
          k.toast(`${it.t} is yours!`, [], 4000);
          done();
        });
        f.append(btn('Not now', 'quiet', done), h('div', { class: 'right' }, yes));
      },
    };
  },
});


const ui = (() => {
  let host, root, shell, panel, scrim, titleEl, backBtn, tabsEl, body, foot, toasts, fab, view = null, cur = null, opener = null;
  let rerender = 0, threadOff = null, threadWith = '', made = null;
  const meButtons = () => Array.from(document.querySelectorAll('[data-account]'));
  let meSig = '';
  /** The corner of the page: your picture and name when signed in, otherwise "Account". */
  function drawMe() {
    if (S.status === 'loading') return;
    const mine = S.status === 'in', pic = mine && S.pics[S.me.u], sig = mine ? `${S.me.name}|${S.me.avatar}|${pic ? pic.length : 0}` : S.status;
    if (sig === meSig) return;
    meSig = sig;
    for (const b of meButtons()) {
      b.hidden = S.status === 'broken';
      b.classList.toggle('in', mine);
      b.title = mine ? 'My account' : 'Make an account or log in';
      b.setAttribute('aria-label', mine ? `My account: ${S.me.name}` : 'Account: make one or log in');
      b.querySelector('.me-name').textContent = mine ? S.me.name : 'Account';
      const face = b.querySelector('.me-face');
      if (pic) face.replaceChildren(h('img', { src: pic, alt: '' }));
      else if (mine) face.textContent = (AVATARS[S.me.avatar] || AVATARS[0])[0];
      else face.innerHTML = ICONS.me;
    }
  }

  /* ---- no account on this device: a card asks once, and after "Not now" not again for a week ---- */
  const JOIN_WAIT = 7 * DAY;
  let join = null, joinTimer = 0, joinSeen = false;
  function maybeJoin() {
    if (S.status === 'in') joinSeen = true; // signing out doesn't bring it up
    if (joinSeen || PAGE === 'play' || S.status !== 'out' || C.open === null || S.signedOut) return;
    joinSeen = true;
    if (Date.now() - (+store.get('pn.join.no') || 0) < JOIN_WAIT) return;
    const ask = () => {
      const a = document.activeElement;
      if (S.status !== 'out' || join || !panel.hidden) return;
      // Somebody typing in the search box, or in the menu, is not interrupted.
      if ((a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) || document.documentElement.classList.contains('menu-open')) { joinTimer = setTimeout(ask, 4000); return; }
      joinCard();
    };
    joinTimer = setTimeout(ask, 900);
  }
  function joinCard() {
    if (join) return;
    clearTimeout(joinTimer);
    joinSeen = true;
    if (!panel.hidden) close();
    const from = document.activeElement, was = document.documentElement.style.overflow;
    const shut = () => { join.remove(); join = null; scrim.hidden = true; document.documentElement.style.overflow = was; if (from && from.focus && from !== document.body) from.focus({ preventScroll: true }); };
    const no = () => { store.set('pn.join.no', String(Date.now())); shut(); };
    const pic = h('div'); pic.innerHTML = WAVE;
    const why = (ic, text) => h('li', {}, ic, h('span', { text }));
    join = h('div', { class: 'join', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'fx-join', tabindex: '-1' }, pic,
      h('h2', { id: 'fx-join', text: 'Want an account?' }),
      h('p', { class: 'lede', style: 'margin:0;text-align:center', text: 'It’s free. You only need a name: no email, no password.' }),
      h('ul', { class: 'why' }, why(icon('friends'), 'Play and chat with your friends'), C.open ? why(nc(), 'Earn N coins and get extras in the games') : null, why(icon('check'), 'Use it on every computer, tablet and phone')),
      h('div', { class: 'pick' },
        btn('Create one', 'primary', () => { shut(); open('signup'); }),
        btn('I already have one: log in', 'soft', () => { shut(); open('login'); }),
        btn('Not now', 'quiet', no)));
    join.no = no;
    scrim.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    shell.append(join);
    join.focus({ preventScroll: true });
  }

  const topButtons = () => Array.from(document.querySelectorAll('[data-friends-open]'));

  // Where the Friends tab hangs in each game, picked to miss that game's own buttons: x runs from
  // 0 (left) to 1 (right) along the top edge, or the bottom edge with edge 'b'. `short` is for a
  // phone on its side, `narrow` for a phone held upright. A player can drag it along its edge, and
  // that spot is kept for the game.
  const FAB_AT = {
    'stale-light': { x: 0.75 },
    luftvejen: { x: 0.8 },
    flipklods: { x: 0.5, narrow: { x: 0.82 } },
    zigwave: { x: 0.5 },
    kodeord: { x: 0.88, short: { x: 0.45 }, narrow: { edge: 'r', y: 0.73 } }, // upright: in the gap between the board and the keys
    tessera: { x: 0.5, narrow: { x: 0.5, edge: 'b' } },
    orechip: { x: 0.5, narrow: { x: 0.62 } }, // beside the site's own "All games" line
    'bean-scramble': { x: 0.62, narrow: { x: 0.52 } },
    voidlings: { x: 0.85, narrow: { x: 0.5 } },
    'strafe-arena': { x: 0.62, short: { x: 0.66 }, narrow: { edge: 'r', y: 0.055 } },
    firnline: { x: 0.7 },
    'pixel-dominion': { x: 0.85, short: { x: 0.7 }, narrow: { x: 0.7 } },
    blockhold: { x: 0.5 },
    overhang: { x: 0.66, short: { x: 0.6 }, narrow: { x: 0.45 } },
    tilecity: { edge: 'r', y: 0.36, short: { edge: 'r', y: 0.3 }, narrow: { edge: 'l', y: 0.75 } },
    cloudfarm: { x: 0.3, short: { x: 0.82 }, narrow: { edge: 'l', y: 0.45 } },
  };
  function dragFab() {
    // Upright phone, phone on its side, or a bigger screen: each keeps its own spot.
    const size = () => (innerWidth < 600 ? 'narrow' : innerHeight < 500 ? 'short' : 'wide');
    const key = () => 'pn.friends.tab.' + GAME + '.' + size();
    const spot = () => { const d = FAB_AT[GAME] || {}; return d[size()] || d; };
    const saved = () => { const v = parseFloat(store.get(key())); return Number.isFinite(v) ? v : null; };
    const upright = () => fab.classList.contains('side'); // on a side edge it moves up and down
    let drag = null, moved = false;
    const place = (pos) => {
      const d = spot(), edge = d.edge || 't';
      fab.classList.toggle('low', edge === 'b');
      fab.classList.toggle('side', edge === 'l' || edge === 'r');
      fab.classList.toggle('l', edge === 'l');
      const v = upright(), len = v ? innerHeight : innerWidth;
      const half = (v ? fab.offsetHeight : fab.offsetWidth) / 2 + 6;
      const def = v ? d.y : d.x;
      const at = pos != null ? pos : saved() != null ? saved() * len : (def == null ? 0.5 : def) * len;
      fab.style.setProperty(v ? '--fab-y' : '--fab-x', Math.min(Math.max(at, half), len - half) + 'px');
    };
    const now = () => parseFloat(fab.style.getPropertyValue(upright() ? '--fab-y' : '--fab-x'));
    const along = (e) => (upright() ? e.clientY : e.clientX);
    fab.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      drag = { p: along(e), from: now() };
      moved = false;
      try { fab.setPointerCapture(e.pointerId); } catch (err) { /* fine */ }
    });
    fab.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const d = along(e) - drag.p;
      if (!moved && Math.abs(d) < 10) return;
      moved = true;
      place(drag.from + d);
    });
    const end = () => { if (drag && moved) store.set(key(), String(now() / (upright() ? innerHeight : innerWidth))); drag = null; };
    fab.addEventListener('pointerup', end);
    fab.addEventListener('pointercancel', end);
    fab.addEventListener('click', (e) => { if (moved) { moved = false; e.preventDefault(); return; } open(); });
    addEventListener('resize', () => place());
    requestAnimationFrame(() => place());
  }

  function mount() {
    host = h('div', { id: 'pn-friends' });
    root = host.attachShadow({ mode: 'open' });
    root.append(h('style', { text: CSS + COIN_CSS }));
    shell = h('div', { class: 'fx' + (PAGE === 'play' ? ' play' : '') });
    scrim = h('div', { class: 'scrim', hidden: true, onclick: () => (join ? join.no() : close()) });
    titleEl = h('h2', { id: 'fx-title', tabindex: '-1' });
    backBtn = btn('Back', 'quiet', () => back(), 'back');
    backBtn.hidden = true;
    tabsEl = h('div', { class: 'tabs', role: 'tablist', 'aria-label': 'Friends sections' });
    body = h('div', { class: 'body' });
    foot = h('div', { class: 'foot' });
    panel = h('section', { class: 'panel', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'fx-title', hidden: true },
      h('div', { class: 'head' }, backBtn, titleEl, btn('Close', 'quiet', close, 'close')), tabsEl, body, foot);
    toasts = h('div', { class: 'toasts', 'aria-live': 'polite' });
    shell.append(scrim, panel, toasts);
    if (PAGE === 'play') {
      fab = h('button', { type: 'button', class: 'fab', title: 'Friends (drag to move)' }, icon('friends'), 'Friends', h('span', { class: 'badge', hidden: true }));
      shell.append(fab);
      dragFab();
    }
    root.append(shell);
    // Keys and taps in the panel belong to the panel, not to the game underneath.
    for (const t of ['keydown', 'keyup', 'keypress', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend', 'touchmove', 'wheel', 'contextmenu', 'dblclick']) {
      host.addEventListener(t, (e) => e.stopPropagation());
    }
    root.addEventListener('keydown', onKey);
    document.body.append(host);
    for (const b of topButtons()) { b.hidden = false; b.addEventListener('click', () => open()); }
    for (const b of meButtons()) b.addEventListener('click', () => (S.status === 'in' ? open('me') : S.status === 'out' && !made ? joinCard() : open()));
    for (const b of document.querySelectorAll('[data-coins-open]')) b.addEventListener('click', () => open('coins'));
    for (const b of document.querySelectorAll('[data-coins-note] button')) b.addEventListener('click', () => (coinStatus() === 'in' ? open('coins') : open()));
    window.Friends = Object.freeze({
      // Friends.invite(gameId, roomCode): with no room code, the room this page is in, if it can tell.
      invite: (gameId, roomCode) => { const g = gameId || GAME; open('invite', { g, r: roomCode || (g === GAME ? roomNow(g) : '') }); },
      room: () => roomNow(GAME), // the room code this game page is in right now, or ''
      open: (v) => open(v),
      close,
      on,
      onInvite: (fn) => on('invite', fn),
      onMessage: (fn) => on('message', fn),
      onRequest: (fn) => on('request', fn),
      get me() { return S.me ? { name: S.me.name, avatar: AVATARS[S.me.avatar][1] } : null; },
      game: gameApi,
      coins: coinsApi,
    });
    document.dispatchEvent(new CustomEvent('friends:ready'));
  }

  function onKey(e) {
    if (join) {
      if (e.key === 'Escape') { e.preventDefault(); join.no(); return; }
      if (e.key !== 'Tab') return;
      const bs = Array.from(join.querySelectorAll('button')), at = bs.indexOf(root.activeElement), to = e.shiftKey ? (at <= 0 ? bs.length - 1 : at - 1) : (at + 1) % bs.length;
      e.preventDefault(); bs[to].focus(); return;
    }
    if (panel.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const f = Array.from(panel.querySelectorAll('button,input,textarea,[tabindex="0"]')).filter((x) => !x.disabled && x.offsetParent !== null);
    if (!f.length) return;
    const a = root.activeElement, first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (a === first || !panel.contains(a))) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
  }

  let wasOverflow = '';
  function open(v, p) {
    if (!host) return;
    opener = document.activeElement;
    if (panel.hidden) {
      panel.hidden = false; if (fab) fab.classList.add('away');
      scrim.hidden = PAGE === 'play';
      wasOverflow = document.documentElement.style.overflow;
      if (PAGE !== 'play' && innerWidth <= 560) document.documentElement.style.overflow = 'hidden';
      for (const b of topButtons()) b.setAttribute('aria-expanded', 'true');
    }
    const first = v || firstView();
    go(first, p || (first === 'invite' ? { g: GAME, r: roomNow(GAME) } : {}));
  }
  function close() {
    if (panel.hidden) return;
    panel.hidden = true; if (fab) fab.classList.remove('away'); scrim.hidden = true;
    answer(false);
    stopThread();
    document.documentElement.style.overflow = wasOverflow;
    for (const b of topButtons()) b.setAttribute('aria-expanded', 'false');
    if (opener && opener.focus && opener !== document.body) opener.focus();
  }
  // where the panel opens
  function firstView() {
    if (S.status === 'loading') return 'loading';
    if (S.status === 'broken') return 'broken';
    if (S.status === 'out') return made ? 'made' : 'welcome';
    if (made) return 'made';
    if (PAGE === 'play' && GAME) return 'invite';
    if (linked('got').length) return 'friends';
    if (unreadTotal()) return 'chats';
    return 'friends';
  }

  function go(v, p = {}) {
    if (v === 'add') { v = 'friends'; p = { ...p, find: true }; }
    if (v === 'code' && now() >= CODES_UNTIL) v = 'friends';
    if (S.status === 'in' && ['welcome', 'login', 'signup', 'recover', 'loading', 'broken'].includes(v)) v = firstView();
    if (S.status !== 'in' && !['welcome', 'login', 'signup', 'recover', 'recovered', 'loading', 'broken', 'made'].includes(v)) v = S.status === 'out' ? 'welcome' : S.status;
    if (v !== 'thread') stopThread();
    if (v !== 'buy') answer(false);
    if (v === 'coins' && coinStatus() !== 'in') v = 'friends';
    view = v;
    cur = VIEWS[v](p);
    titleEl.textContent = cur.title;
    backBtn.hidden = !cur.back;
    tabsEl.hidden = !cur.tab;
    body.replaceChildren();
    foot.replaceChildren();
    cur.build(body, foot);
    foot.classList.toggle('none', !foot.childNodes.length);
    drawTabs();
    body.scrollTop = 0;
    const first = body.querySelector('input,textarea');
    (cur.focus || (first && innerWidth > 560 ? first : titleEl)).focus({ preventScroll: true });
  }
  function back() { if (cur && cur.back) go(...cur.back); }

  function drawTabs() {
    if (!cur || !cur.tab) return;
    const list = [];
    if (PAGE === 'play' && GAME) list.push(['invite', 'Invite', 'invite', 0]);
    list.push(['friends', 'Friends', 'friends', linked('got').length], ['chats', 'Chats', 'chat', unreadTotal()], ['me', 'Me', 'me', 0]);
    if (coinStatus() === 'in') list.push(['coins', 'Coins', '', 0]);
    tabsEl.replaceChildren(...list.map(([v, label, ic, n]) => h('button', {
      type: 'button', class: 'tab', role: 'tab', 'aria-selected': String(cur.tab === v), onclick: () => go(v),
    }, ic ? icon(ic) : nc(), label, n ? h('span', { class: 'badge dot', 'aria-label': `${n} new` }, String(n)) : null)));
  }

  function refresh() {
    coinsChanged();
    emit('change'); // the account, the friends or who is online: for games
    drawMe();
    maybeJoin();
    if (rerender) return;
    rerender = requestAnimationFrame(() => {
      rerender = 0;
      const n = S.status === 'in' ? unreadTotal() + linked('got').length + liveInvites().length : 0;
      for (const b of topButtons()) {
        const badge = b.querySelector('.friends-badge');
        if (badge) { badge.hidden = !n; badge.textContent = n ? String(n) : ''; }
        b.setAttribute('aria-label', n ? `Friends, ${n} new` : 'Friends');
      }
      if (fab) { const badge = fab.querySelector('.badge'); badge.hidden = !n; badge.textContent = String(n); fab.setAttribute('aria-label', n ? `Friends, ${n} new` : 'Friends'); }
      if (panel.hidden) return;
      // the status changed under an open panel (loading finished, signed out elsewhere)
      if ((view === 'loading' && S.status !== 'loading') || (S.status === 'out' && !['welcome', 'login', 'signup', 'recover', 'made'].includes(view))) { go(firstView()); return; }
      drawTabs();
      if (cur && cur.refresh) cur.refresh();
    });
  }

  /* ---- toasts: invite cards and gentle notices ---- */
  function toast(text, buttons, ms = 5000) {
    const t = h('div', { class: 'toast', role: 'status' }, h('p', { text }), buttons && buttons.length ? h('div', { class: 'acts' }, buttons) : null);
    toasts.append(t);
    if (ms) setTimeout(() => t.remove(), ms);
    return t;
  }
  function notice(kind, o) {
    if (!panel.hidden && ((kind === 'message' && view === 'chats') || (kind === 'request' && view === 'friends'))) return;
    const t = kind === 'message'
      ? toast(`${nameOf(o)} sent you a message.`, [btn('Read it', 'soft', () => { t.remove(); open('thread', { o }); })], 7000)
      : toast(`${nameOf(o)} wants to be your friend.`, [btn('See it', 'soft', () => { t.remove(); open('friends'); })], 8000);
  }
  function inviteCard(id, inv) {
    const text = h('p', {}, h('b', { text: nameOf(inv.f) }), ' wants to play ', h('b', { text: titleOf(inv.g) }), '. Join?');
    const acts = h('div', { class: 'acts' });
    const card = h('div', { class: 'toast', role: 'alertdialog', 'aria-label': 'Game invite' }, avaOf(inv.f), text, acts);
    const ranOut = () => {
      text.replaceChildren('That invite ran out. Ask them to send a new one.');
      acts.replaceChildren(btn('OK', 'soft', () => card.remove()));
    };
    acts.append(
      btn('Not now', 'quiet', () => { answerInvite(id, false); card.remove(); }),
      btn('Join', 'primary', () => { if (!live(inv)) { ranOut(); return; } text.replaceChildren('Joining…'); acts.replaceChildren(); answerInvite(id, true); }, 'check'),
    );
    toasts.append(card);
    setTimeout(() => { if (card.isConnected && acts.childNodes.length > 1) ranOut(); }, Math.max(0, inv.t + life(inv) - now()));
  }

  /** A coin earned: a small sign by the Friends tab, out of the way of the game. */
  function coinPop(n) {
    if (!fab) return;
    const r = fab.getBoundingClientRect(), p = h('div', { class: 'pop', role: 'status' }, nc(), `+${n}`);
    p.style.left = Math.min(Math.max(r.left + r.width / 2, 44), innerWidth - 44) + 'px';
    p.style.top = (r.top > innerHeight - 90 ? r.top - 44 : r.bottom + 8) + 'px';
    shell.append(p);
    setTimeout(() => p.remove(), 2400);
  }

  function stopThread() { if (threadOff) { threadOff(); threadOff = null; } threadWith = ''; }

  /* ---- the screens ---- */
  const field = (label, input, hint) => h('label', { class: 'field' }, h('span', { text: label }), input, hint ? h('span', { class: 'hint', text: hint }) : null);
  const codeInput = (attrs) => h('input', { class: 'code', maxlength: '7', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', inputmode: 'text', ...attrs });
  const nameInput = (attrs) => h('input', { maxlength: '16', autocomplete: 'username', autocapitalize: 'off', spellcheck: 'false', ...attrs });
  function busy(b, label) { b.disabled = true; b.dataset.label = b.lastChild.textContent; b.lastChild.textContent = label; }
  function idle(b) { b.disabled = false; if (b.dataset.label) b.lastChild.textContent = b.dataset.label; }
  function codeCard() {
    const big = h('span', { class: 'big', text: S.me.code });
    const copy = btn('Copy code', 'soft', async () => {
      try { await navigator.clipboard.writeText(S.me.code); copy.lastChild.textContent = 'Copied!'; } catch (e) { const r = document.createRange(); r.selectNodeContents(big); getSelection().removeAllRanges(); getSelection().addRange(r); }
      setTimeout(() => { copy.lastChild.textContent = 'Copy code'; }, 2000);
    }, 'copy');
    return { el: h('div', { class: 'card code-card' }, h('span', { class: 'small', text: 'My login code' }), big, copy, h('p', { class: 'small', style: 'margin:12px 0 0', text: 'You need it to log in on another device. Keep it secret, like a password. Friends find you by your name.' })), big };
  }
  const friendRow = (o, ...acts) => h('div', { class: 'row' }, avaOf(o), h('div', { class: 'who' }, h('span', { class: 'name', text: nameOf(o) }),
    S.links[o] === 'friend' ? h('span', { class: 'sub' }, h('span', { class: S.online[o] ? 'on' : 'off', 'aria-hidden': 'true' }), S.online[o] ? 'Online' : 'Not online') : null), h('div', { class: 'acts' }, acts));
  const tabsFor = (tab) => ({ tab });

  const VIEWS = {
    ...coinViews({ go: (...a) => go(...a), close: () => close(), toast: (...a) => toast(...a) }),
    loading: () => ({
      title: 'Friends',
      build(b, f) { b.append(h('div', { class: 'spin', role: 'img', 'aria-label': 'Loading' }), h('p', { class: 'lede', style: 'text-align:center', text: 'Getting your friends ready…' })); f.append(h('div', { class: 'right' }, btn('Close', 'quiet', close))); },
    }),
    broken: () => ({
      title: 'Friends',
      build(b, f) { b.append(empty('Friends can’t load right now. Check the internet and try again.')); f.append(h('div', { class: 'right' }, btn('Try again', 'primary', () => location.reload()))); },
    }),

    welcome: () => ({
      title: 'Play with friends',
      build(b, f) {
        if (S.signedOut) b.append(h('p', { class: 'note', text: 'You were signed out on this device. Log in again with your name and login code.' }));
        const d = h('div', { class: 'empty' }); d.innerHTML = WAVE;
        b.append(d,
          h('p', { class: 'lede', text: 'Make an account to add friends, chat with them and invite them into games.' }),
          h('p', { class: 'lede', text: 'You only need a name. No email, no password.' }));
        if (C.open) b.append(h('p', { class: 'lede', style: 'display:flex;gap:10px;align-items:center' }, nc(), h('span', { text: 'With an account you also earn N coins when you play, for extras in the games.' })));
        f.append(btn('I have an account', 'quiet', () => go('login')), h('div', { class: 'right' }, btn('Make an account', 'primary', () => go('signup'))));
      },
    }),

    signup: (p) => ({
      title: 'Make an account', back: ['welcome'],
      build(b, f) {
        let avatar = p.avatar != null ? p.avatar : Math.floor(Math.random() * 12);
        const input = nameInput({ id: 'fx-name', value: p.name || '', placeholder: 'For example Mia2015' });
        const err = h('p', { class: 'err', role: 'alert' });
        const pics = h('div', { class: 'avatars', role: 'group', 'aria-label': 'Pick a picture' });
        const drawPics = () => pics.replaceChildren(...AVATARS.map(([e, w], i) => h('button', { type: 'button', 'aria-pressed': String(i === avatar), onclick: () => { avatar = i; drawPics(); } }, h('span', { 'aria-hidden': 'true' }, e), h('span', { text: w }))));
        drawPics();
        b.append(field('Pick a username', input, '3 to 16 letters or numbers. Don’t use your real name.'), err, h('h3', { text: 'Pick a picture' }), pics,
          h('p', { class: 'small', style: 'margin-top:12px', text: 'You can use your own picture later, under Me.' }));
        const make = btn('Make my account', 'primary', async () => {
          const name = input.value.trim(), problem = nameProblem(name);
          if (problem) { err.textContent = problem; input.focus(); return; }
          err.textContent = ''; busy(make, 'Making it…');
          const r = await signup(name, avatar);
          if (r.error) { idle(make); err.textContent = 'That name is taken. Try another one, maybe with a number.'; input.focus(); return; }
          made = { rescue: r.rescue };
          go('made');
        });
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') make.click(); });
        f.append(btn('Back', 'quiet', () => go('welcome')), h('div', { class: 'right' }, make));
      },
    }),

    made: () => ({
      title: 'You’re in!',
      build(b, f) {
        if (!made || !S.me) { go(firstView()); return; }
        const card = codeCard();
        const saved = h('input', { type: 'checkbox', id: 'fx-saved' });
        const done = btn('Done', 'primary', () => { made = null; go('friends'); }, 'check', { disabled: true });
        saved.addEventListener('change', () => { done.disabled = !saved.checked; });
        b.append(h('p', { class: 'lede', text: `Hi ${S.me.name}! This is your login code.` }), card.el,
          h('div', { class: 'rescue' }, h('b', { text: 'Your rescue code' }), h('span', { class: 'big', text: groups(made.rescue) }),
            h('p', { text: 'Save it now: take a screenshot, write it on paper, or give it to a grown-up. If you forget your login code, this gets you back in.' }),
            h('p', { class: 'small', style: 'margin:0', text: 'We can only show it this one time. Never show it to friends.' })),
          h('label', { class: 'check' }, saved, h('span', { text: 'I saved my rescue code' })));
        f.append(h('div', { class: 'right' }, done));
      },
    }),

    login: () => ({
      title: 'Log in', back: ['welcome'],
      build(b, f) {
        const name = nameInput({ id: 'fx-lname' });
        const code = codeInput({ id: 'fx-lcode', placeholder: 'ABC123' });
        const err = h('p', { class: 'err', role: 'alert' });
        b.append(field('Your username', name), field('Your login code', code, '6 letters and numbers'), err);
        const go2 = btn('Log in', 'primary', async () => {
          if (!name.value.trim() || !code.value.trim()) { err.textContent = 'Type your username and your code.'; return; }
          err.textContent = ''; busy(go2, 'Checking…');
          const r = await login(name.value, code.value);
          idle(go2);
          if (r === 'nomatch') { err.textContent = 'That name and code don’t match. Check them and try again.'; code.focus(); return; }
          if (r === 'busy') { err.textContent = 'Wait a moment, then try again.'; return; }
          go(firstView());
        });
        for (const i of [name, code]) i.addEventListener('keydown', (e) => { if (e.key === 'Enter') go2.click(); });
        f.append(btn('I forgot my code', 'quiet', () => go('recover', { name: name.value })), h('div', { class: 'right' }, go2));
      },
    }),

    recover: (p) => ({
      title: 'Forgot your code?', back: ['login'],
      build(b, f) {
        const name = nameInput({ id: 'fx-rname', value: p.name || '' });
        const code = h('input', { id: 'fx-rcode', class: 'code', maxlength: '14', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', placeholder: 'ABCD-EFGH-JKLM' });
        const err = h('p', { class: 'err', role: 'alert' });
        b.append(h('p', { class: 'lede', text: 'No problem. Do you have your rescue code?' }),
          h('p', { class: 'small', text: 'It is the 12-letter code you saved when you made your account. Maybe a grown-up has it.' }),
          field('Your username', name), field('Your rescue code', code), err);
        const go2 = btn('Get a new code', 'primary', async () => {
          err.textContent = ''; busy(go2, 'Checking…');
          const r = await recover(name.value, code.value);
          idle(go2);
          if (r.error === 'nomatch') { err.textContent = 'That name and rescue code don’t match. Check them and try again.'; return; }
          if (r.error) { err.textContent = 'Wait a moment, then try again.'; return; }
          go('recovered');
        });
        f.append(btn('Back', 'quiet', () => go('login')), h('div', { class: 'right' }, go2));
      },
    }),
    recovered: () => ({
      title: 'Welcome back!',
      build(b, f) {
        b.append(h('p', { class: 'lede', text: 'Here is your new login code. Your old code doesn’t work any more, and your friends are still your friends.' }), codeCard().el);
        f.append(h('div', { class: 'right' }, btn('Done', 'primary', () => go('friends'), 'check')));
      },
    }),

    friends: (p) => {
      let list, results, said, input, timer = 0, seq = 0, q = '', hits = [], shown = 10, sig = '';
      const searching = () => q.length >= 2;
      const linkLabel = (o) => ({ friend: 'Friends', sent: 'Asked', got: 'Accept' })[S.links[o]] || 'Add';
      const say = (r, n) => {
        said.className = 'said lede' + (r === 'sent' || r === 'friends' ? ' ok' : '');
        said.textContent = {
          sent: `Request sent! When ${n} says yes, you are friends.`, friends: `You and ${n} are friends now!`, already: `${n} is already your friend.`,
          waiting: `You already asked ${n}. Now they need to say yes.`, blocked: `You blocked ${n}. A grown-up can unblock them in Grown-up corner.`,
          full: 'You have 100 friends, the most there can be. Remove one to add another.', limit: 'You sent lots of requests. Try again in a little while.',
          self: 'That’s you!', cant: 'That request didn’t go through. Try again in a moment.',
        }[r] || '';
      };
      const resultRow = (r) => {
        const l = S.links[r.u], done = l === 'friend' || l === 'sent';
        const dot = h('span', { class: 'off', 'aria-hidden': 'true' }), st = h('span', { text: ' ' });
        onlineNow(r.u).then((on) => { dot.className = on ? 'on' : 'off'; st.textContent = on ? 'Online' : 'Not online'; });
        const add = btn(linkLabel(r.u), done ? 'quiet' : 'soft', async () => {
          busy(add, l === 'got' ? 'Adding…' : 'Asking…');
          const res = await addFriend(r);
          idle(add);
          say(res, r.n);
          sig = ''; drawResults();
        }, done ? null : (l === 'got' ? 'check' : 'add'), { disabled: done ? true : null, 'aria-label': done ? `${r.n}: ${linkLabel(r.u)}` : `${linkLabel(r.u)} ${r.n}` });
        return h('div', { class: 'row' },
          h('button', { type: 'button', class: 'who-b', onclick: () => go('person', { u: r.u, n: r.n, a: r.a, q }) },
            l === 'friend' ? avaOf(r.u) : ava(r.a), h('span', { class: 'who' }, h('span', { class: 'name', text: r.n }), h('span', { class: 'sub' }, dot, st))),
          h('div', { class: 'acts' }, add));
      };
      const drawResults = () => {
        if (!results) return;
        if (!searching()) { sig = ''; results.replaceChildren(); return; }
        if (!hits) { if (sig !== 'wait') { sig = 'wait'; results.replaceChildren(h('p', { class: 'small', text: 'Looking…' })); } return; }
        const vis = hits.filter((r) => S.links[r.u] !== 'blocked' && !S.hidden[r.u]);
        const now2 = q + '|' + shown + '|' + vis.slice(0, shown).map((r) => r.u + ':' + (S.links[r.u] || '') + ':' + (S.pics[r.u] ? 1 : 0)).join() + '|' + vis.length;
        if (now2 === sig) return; // nothing changed: keep the rows, so keyboard focus stays put
        sig = now2;
        if (!vis.length) { results.replaceChildren(empty('No one found. Try a shorter name.')); return; }
        results.replaceChildren(h('h3', { text: plural(vis.length, 'person found', 'people found') }), ...vis.slice(0, shown).map(resultRow),
          vis.length > shown ? btn(`Show more (${vis.length - shown})`, 'quiet wide', () => { shown += 10; drawResults(); const all = results.querySelectorAll('.who-b'); if (all[shown - 10]) all[shown - 10].focus(); }) : '');
      };
      const run = async () => {
        clearTimeout(timer);
        const v = searchKey(input.value);
        if (v.length < 2) { seq++; q = ''; hits = []; said.textContent = ''; draw(); drawResults(); return; }
        if (v === q && hits) return;
        const my = ++seq;
        q = v; shown = 10; said.textContent = '';
        if (!findList) hits = null; // the first search waits for the list; after that results come at once
        draw(); drawResults();
        let r = [];
        try { r = await searchNames(v); } catch (e) { r = []; }
        if (my !== seq) return;
        hits = r; drawResults();
      };
      const view = {
        title: 'Friends', ...tabsFor('friends'),
        build(b, f) {
          input = h('input', { id: 'fx-find', type: 'search', placeholder: 'Search by name', maxlength: '16', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'search', 'aria-label': 'Search for a friend by name', 'aria-controls': 'fx-hits', value: p.q || '' });
          input.addEventListener('input', () => { clearTimeout(timer); if (searchKey(input.value).length < 2) run(); else timer = setTimeout(run, 300); });
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); run(); }
            if (e.key === 'ArrowDown') { const first = results.querySelector('.who-b'); if (first) { e.preventDefault(); first.focus(); } }
          });
          said = h('p', { class: 'said lede', role: 'status' });
          results = h('div', { id: 'fx-hits', 'aria-live': 'polite' });
          // arrow keys move between results
          results.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
            const all = [...results.querySelectorAll('.who-b')], i = all.indexOf(e.target);
            if (i < 0) return;
            e.preventDefault();
            if (e.key === 'ArrowUp' && i === 0) input.focus(); else (all[i + (e.key === 'ArrowDown' ? 1 : -1)] || all[i]).focus();
          });
          list = h('div');
          b.append(h('label', { class: 'search' }, icon('search'), input), said, results, list);
          draw();
          if (p.q) run();
          if (p.find) view.focus = input;
          if (now() < CODES_UNTIL) f.append(btn('Have a friend code?', 'quiet', () => go('code'), 'key'));
        },
        refresh: () => { draw(); drawResults(); },
      };
      return view;
      function draw() {
        if (!list) return;
        list.hidden = searching();
        const got = linked('got'), mine = friends(), sent = linked('sent');
        const parts = [];
        if (got.length) {
          parts.push(h('h3', { text: plural(got.length, 'friend request', 'friend requests') }));
          for (const o of got) parts.push(friendRow(o, btn('Not now', 'quiet', () => notNow(o)), btn('Accept', 'soft', () => accept(o), 'check')));
        }
        if (mine.length) {
          parts.push(h('h3', { text: `My friends · ${mine.length}` }));
          for (const o of mine) {
            const row = friendRow(o, btn('Chat', 'soft', () => go('thread', { o }), 'chat'), btn('More', 'quiet', () => { moreRow.hidden = !moreRow.hidden; }, null, { 'aria-expanded': 'false' }));
            const moreRow = h('div', { class: 'more', hidden: true },
              btn('Remove friend', 'quiet', () => go('confirm', { title: 'Remove friend?', text: `${nameOf(o)} will not be your friend any more. You can find them again by their name.`, yes: 'Remove friend', act: () => removeFriend(o), next: 'friends' }), 'remove'),
              btn('Block', 'warn', () => go('confirm', { title: `Block ${nameOf(o)}?`, text: `${nameOf(o)} can’t chat with you, invite you or ask to be your friend. They are not told.`, yes: 'Block', act: () => block(o), next: 'friends' }), 'stop'),
              btn('Report', 'quiet', () => go('report', { o, back: ['friends'] }), 'flag'));
            row.querySelector('.acts').lastChild.addEventListener('click', (e) => e.currentTarget.setAttribute('aria-expanded', String(!moreRow.hidden)));
            parts.push(row, moreRow);
          }
        }
        if (sent.length) {
          parts.push(h('h3', { text: 'Waiting for an answer' }));
          for (const o of sent) parts.push(friendRow(o, btn('Cancel', 'quiet', () => cancelRequest(o))));
        }
        if (!got.length && !mine.length) parts.unshift(empty('Search for a friend by name.'));
        list.replaceChildren(...parts);
      }
    },

    // a person found by name
    person: (p) => {
      const o = p.u;
      let box, msg, last = null;
      const nm = () => (S.pub[o] && S.pub[o].n) || p.n;
      const draw = () => {
        const l = S.links[o] || '';
        if (l === last) return;
        last = l;
        const dot = h('span', { class: 'off', 'aria-hidden': 'true' }), st = h('span', { text: ' ' });
        onlineNow(o).then((on) => { dot.className = on ? 'on' : 'off'; st.textContent = on ? 'Online' : 'Not online'; });
        const acts = [];
        if (l === 'friend') acts.push(btn(`Chat with ${nm()}`, 'primary', () => go('thread', { o }), 'chat'));
        else if (l === 'sent') acts.push(h('p', { class: 'lede', text: `You asked ${nm()}. Now they need to say yes.` }));
        else if (l === 'blocked') acts.push(h('p', { class: 'lede', text: `You blocked ${nm()}. A grown-up can unblock them in Grown-up corner.` }));
        else {
          const add = btn(l === 'got' ? 'Accept friend request' : 'Add friend', 'primary', async () => {
            busy(add, 'One moment…');
            const r = await addFriend({ u: o, n: nm(), a: p.a });
            idle(add);
            msg.textContent = { sent: `Request sent! When ${nm()} says yes, you are friends.`, friends: `You and ${nm()} are friends now!`, full: 'You have 100 friends, the most there can be.', limit: 'You sent lots of requests. Try again in a little while.' }[r] || (r === 'waiting' ? '' : 'That request didn’t go through. Try again in a moment.');
            msg.className = 'lede' + (r === 'sent' || r === 'friends' ? ' ok' : '');
          }, l === 'got' ? 'check' : 'add');
          acts.push(add);
        }
        if (l !== 'blocked') acts.push(btn('Block', 'warn', () => go('confirm', { title: `Block ${nm()}?`, text: `${nm()} can’t find you, chat with you, invite you or ask to be your friend. They are not told.`, yes: 'Block', act: () => block(o), next: 'friends', back: ['person', p] }), 'stop'));
        box.replaceChildren(h('div', { class: 'profile' }, l === 'friend' ? avaOf(o, true) : ava(p.a, true), h('span', { class: 'name', text: nm() }), h('span', { class: 'sub' }, dot, st)),
          h('div', { class: 'profile-acts' }, acts));
      };
      return {
        title: p.n, back: ['friends', { q: p.q }],
        build(b, f) {
          box = h('div'); msg = h('p', { class: 'lede', role: 'status', style: 'margin-top:14px;text-align:center' });
          b.append(box, msg);
          draw();
          f.append(btn('Back', 'quiet', () => go('friends', { q: p.q })));
        },
        refresh: draw,
      };
    },

    chats: () => {
      let list;
      const draw = () => {
        const rows = Object.entries(S.inbox).filter(([o]) => S.links[o] === 'friend').sort((a, b) => b[1].t - a[1].t);
        if (!rows.length) { list.replaceChildren(empty(friends().length ? 'No chats yet. Pick a friend and say hi.' : 'No friends yet. Search for a friend by name.', btn(friends().length ? 'See my friends' : 'Find a friend', 'soft', () => go(friends().length ? 'friends' : 'add')))); return; }
        list.replaceChildren(...rows.map(([o, t]) => friendRow(o, t.n ? h('span', { class: 'badge', 'aria-label': `${t.n} new` }, String(t.n)) : null, btn('Open', 'soft', () => go('thread', { o }), 'chat'))));
      };
      return {
        title: 'Chats', ...tabsFor('chats'),
        build(b, f) { list = h('div'); b.append(list); draw(); f.append(h('div', { class: 'right' }, btn('New chat', 'primary', () => go('friends'), 'chat'))); },
        refresh: draw,
      };
    },

    thread: (p) => {
      const o = p.o;
      let log, msgs = [], stateNote;
      const draw = () => {
        if (!log) return;
        const atEnd = log.parentNode.scrollHeight - log.parentNode.scrollTop - log.parentNode.clientHeight < 80;
        const parts = [];
        let lastDay = '';
        for (const m of msgs) {
          const day = new Date(m.t || Date.now()).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
          if (day !== lastDay) { parts.push(h('div', { class: 'day', text: day })); lastDay = day; }
          const mine = m.f === S.me.u;
          parts.push(h('div', { class: 'msg' + (mine ? ' mine' : '') }, h('div', { class: 'bub', text: m.b }),
            mine ? null : h('button', { type: 'button', class: 'rep', onclick: () => go('report', { o, msg: m, back: ['thread', { o }] }), 'aria-label': 'Report this message' }, 'Report')));
        }
        for (const m of S.pending.filter((x) => x.to === o)) {
          parts.push(h('div', { class: 'msg mine' }, h('div', { class: 'bub', text: m.b }),
            m.state === 'failed' ? h('span', { class: 'state bad' }, m.why + ' ', btn('Try again', 'quiet', () => retry(m)), btn('Remove', 'quiet', () => dropPending(m)))
              : h('span', { class: 'state', text: S.connected ? 'sending…' : 'waiting for internet…' })));
        }
        if (!parts.length) parts.push(h('p', { class: 'small', style: 'text-align:center;margin-top:30px', text: `Say hi to ${nameOf(o)}!` }));
        log.replaceChildren(...parts);
        stateNote.textContent = S.links[o] !== 'friend' ? 'You can only chat with friends.' : S.me.paused ? 'Chat is paused by a grown-up.' : '';
        stateNote.hidden = !stateNote.textContent;
        if (atEnd || !draw.done) log.parentNode.scrollTop = log.parentNode.scrollHeight;
        draw.done = true;
      };
      return {
        title: nameOf(o), back: ['chats'],
        build(b, f) {
          stateNote = h('p', { class: 'note', hidden: true });
          log = h('div', { class: 'thread', 'aria-live': 'polite' });
          b.append(stateNote, log);
          const box = h('textarea', { id: 'fx-msg', rows: '1', maxlength: String(MAX_MSG), placeholder: `Message ${nameOf(o)}`, 'aria-label': `Message to ${nameOf(o)}` });
          const err = h('p', { class: 'err', role: 'alert', style: 'margin:0 0 6px' });
          const send = btn('Send', 'primary', () => {
            const problem = sendMessage(o, box.value);
            if (problem) { err.textContent = problem; return; }
            err.textContent = ''; box.value = ''; box.style.height = ''; box.focus();
          }, 'send');
          box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send.click(); } });
          box.addEventListener('input', () => { box.style.height = ''; box.style.height = Math.min(120, box.scrollHeight + 4) + 'px'; if (err.textContent) err.textContent = ''; });
          f.append(h('div', { style: 'width:100%' }, err, h('div', { class: 'compose' }, box, send)));
          threadWith = o;
          threadOff = watchThread(o, (list) => { msgs = list; draw(); });
          markRead(o);
          draw();
        },
        refresh: () => { titleEl.textContent = nameOf(o); draw(); },
        focus: null,
      };
    },

    code: () => {
      let found = null;
      return {
        title: 'Add with a code', back: ['friends'],
        build(b, f) {
          const input = codeInput({ id: 'fx-code', placeholder: 'ABC123', 'aria-describedby': 'fx-code-hint' });
          const err = h('p', { class: 'err', role: 'alert' });
          const result = h('div', { 'aria-live': 'polite' });
          const send = btn('Send request', 'primary', async () => {
            if (!found) return;
            busy(send, 'Sending…');
            const r = await addFriend(found);
            idle(send);
            const say = {
              sent: `Request sent! When ${found.n} says yes, you are friends.`, friends: `You and ${found.n} are friends now!`, already: `${found.n} is already your friend.`,
              waiting: `You already asked ${found.n}. Now they need to say yes.`, blocked: `You blocked ${found.n}. A grown-up can unblock them in Grown-up corner.`,
              full: 'You have 100 friends, the most there can be. Remove one to add another.', limit: 'You sent lots of requests. Try again in a little while.',
              self: 'That is your own code!', cant: 'That request didn’t go through. Check the code and try again.', already: `${found.n} is already your friend.`,
            }[r];
            result.replaceChildren(h('p', { class: r === 'sent' || r === 'friends' ? 'lede ok' : 'lede', text: say }));
            send.disabled = true; found = null;
            if (r === 'sent' || r === 'friends') { input.value = ''; }
          }, 'add', { disabled: true });
          let last = '';
          const look = async () => {
            const c = cleanCode(input.value);
            if (c === last) return;
            last = c; found = null; send.disabled = true; err.textContent = '';
            if (c.length < 6) { result.replaceChildren(); return; }
            result.replaceChildren(h('p', { class: 'small', text: 'Looking…' }));
            const r = await findCode(c);
            if (c !== cleanCode(input.value)) return;
            if (r.error) {
              result.replaceChildren();
              err.textContent = { shape: 'Codes have 6 letters and numbers, like ABC234.', self: 'That is your own code! Ask your friend for theirs.', none: 'We can’t find that code. Check the letters and try again.', limit: 'You looked up lots of codes. Try again in a little while.', busy: 'Wait a moment, then try again.' }[r.error];
              if (r.error === 'busy') last = '';
              return;
            }
            found = r;
            result.replaceChildren(h('div', { class: 'card found' }, ava(r.a, true), h('div', {}, h('b', { text: r.n }), h('p', { class: 'small', style: 'margin:2px 0 0', text: 'Is this your friend?' }))));
            send.disabled = false;
          };
          input.addEventListener('input', () => { input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); look(); });
          input.addEventListener('keydown', (e) => { if (e.key === 'Enter') (found ? send : { click: look }).click(); });
          const hint = h('span', { class: 'hint', id: 'fx-code-hint', text: 'Old friend codes work until 14 January. After that, find friends by name.' });
          b.append(h('label', { class: 'field' }, h('span', { text: 'Type your friend’s code' }), input, hint), err, result);
          f.append(btn('Back', 'quiet', () => go('friends')), h('div', { class: 'right' }, send));
        },
      };
    },

    me: () => ({
      title: 'Me', ...tabsFor('me'),
      build(b, f) {
        const card = codeCard();
        const findB = btn(S.me.nofind ? 'Turn on' : 'Turn off', S.me.nofind ? 'soft' : 'quiet', async () => {
          busy(findB, 'One moment…');
          try { await setFindable(!!S.me.nofind); } catch (e) { /* stays as it was */ }
          go('me');
        }, 'search');
        b.append(h('div', { class: 'row', style: 'border:0;padding-top:0' }, avaOf(S.me.u, true), h('div', { class: 'who' }, h('span', { class: 'name', style: 'font-size:22px', text: S.me.name }), h('span', { class: 'sub', text: 'That’s you!' }))),
          card.el,
          h('h3', { text: 'Settings' }),
          h('div', { class: 'toggle' }, h('div', {}, h('b', { text: 'Findable by name' }), h('p', { class: 'small', style: 'margin:0', text: S.me.nofind ? 'Off: nobody can find you by searching. Friends you have stay.' : 'On: people can find you by searching for your name.' })), findB),
          h('div', { style: 'display:grid;gap:8px;margin-top:8px' },
            btn('Change my picture', '', () => go('avatar'), 'pic'),
            btn('Get a new login code', '', () => go('confirm', { title: 'Get a new login code?', text: 'Your old code stops working. Friends you already have stay your friends. On other devices you log in again with the new code. If you ever showed your code to someone, do this.', yes: 'Get a new code', act: newCode, next: 'me' }), 'key'),
            btn('Grown-up corner', '', () => go('gate'), 'shield'),
            btn('Sign out', 'warn', () => go('confirm', { title: 'Sign out?', text: 'You can come back any time with your username and login code.', yes: 'Sign out', act: signOut, next: 'welcome' }), 'out')));
        f.append(h('div', { class: 'right' }, btn('Find a friend', 'primary', () => go('add'), 'search')));
      },
      refresh() { const big = body.querySelector('.code-card .big'); if (big) big.textContent = S.me.code; },
    }),

    avatar: () => ({
      title: 'Change my picture', back: ['me'],
      build(b, f) {
        // an own picture (chosen here, or the one they have), or else the animal
        let pick = S.me.avatar, chosen = null, drop = false;
        const mine = () => (drop ? null : chosen || S.pics[S.me.u] || null);
        const err = h('p', { class: 'err', role: 'alert' });
        const preview = h('div', { class: 'pic-preview' });
        const file = h('input', { type: 'file', accept: 'image/*', id: 'fx-pic', hidden: true });
        const choose = btn('Choose a picture', 'soft', () => file.click(), 'pic');
        const remove = btn('Remove it', 'quiet', () => { chosen = null; drop = true; draw(); });
        const pics = h('div', { class: 'avatars', role: 'group', 'aria-label': 'Pick an animal' });
        const draw = () => {
          const d = mine();
          preview.replaceChildren(d ? h('img', { class: 'ava pic big', src: d, alt: 'Your picture' }) : ava(pick, true),
            h('p', { class: 'small', text: d ? 'Your friends see this picture. Everyone else sees your animal.' : 'Everyone sees your animal.' }));
          remove.hidden = !d;
          pics.replaceChildren(...AVATARS.map(([e, w], i) => h('button', { type: 'button', 'aria-pressed': String(i === pick), onclick: () => { pick = i; draw(); } }, h('span', { 'aria-hidden': 'true' }, e), h('span', { text: w }))));
        };
        file.addEventListener('change', async () => {
          const fl = file.files && file.files[0];
          file.value = '';
          if (!fl) return;
          err.textContent = '';
          busy(choose, 'Loading…');
          try { chosen = await makePic(fl); drop = false; } catch (e) { err.textContent = 'That picture didn’t work. Try another one.'; }
          idle(choose);
          draw();
        });
        draw();
        if (S.me.nopics) b.append(h('p', { class: 'note', text: 'Own pictures are switched off in Grown-up corner, so you have an animal.' }), h('h3', { text: 'Your animal' }), pics, err);
        else {
          b.append(preview, h('div', { class: 'pic-acts' }, choose, remove), file,
            h('p', { class: 'small', style: 'margin:10px 0 0', text: 'Use a drawing or something you like, not a photo of yourself.' }), err,
            h('h3', { text: 'Your animal' }), h('p', { class: 'small', style: 'margin:0 0 10px', text: 'People who aren’t your friends yet see your animal.' }), pics);
        }
        const save = btn('Save', 'primary', async () => {
          busy(save, 'Saving…');
          err.textContent = '';
          try {
            if (chosen) await setPicture(chosen);
            else if (drop && S.pics[S.me.u]) await removePicture();
            if (pick !== S.me.avatar) await setAvatar(pick);
            go('me');
          } catch (e) { idle(save); err.textContent = 'That didn’t save. Try again in a moment.'; }
        }, 'check');
        f.append(btn('Back', 'quiet', () => go('me')), h('div', { class: 'right' }, save));
      },
    }),

    invite: (p) => {
      const g = p.g || GAME, room = p.r || '';
      const picked = new Set();
      let list, send;
      const draw = () => {
        const mine = friends();
        if (!mine.length) { list.replaceChildren(empty('No friends yet. Search for a friend by name.', btn('Find a friend', 'soft', () => go('add'), 'search'))); return; }
        list.replaceChildren(...mine.map((o) => {
          const box = h('input', { type: 'checkbox', checked: picked.has(o) ? true : null, onchange: (e) => { if (e.target.checked) picked.add(o); else picked.delete(o); send.disabled = !picked.size; } });
          return h('label', { class: 'check row' }, box, avaOf(o), h('span', { class: 'who' }, h('span', { class: 'name', text: nameOf(o) }),
            h('span', { class: 'sub' }, h('span', { class: S.online[o] ? 'on' : 'off', 'aria-hidden': 'true' }), S.online[o] ? 'Online' : 'Not online')));
        }));
        if (send) send.disabled = !picked.size;
      };
      return {
        title: 'Invite friends', ...tabsFor('invite'),
        build(b, f) {
          b.append(h('p', { class: 'lede' }, 'Ask friends to play ', h('b', { text: titleOf(g) }), ' with you.'));
          const world = ROOMS[g] && ROOMS[g].world;
          if (world && !room) b.append(h('p', { class: 'note', text: 'Tip: open or make a world in the game first, under Worlds. Then your friends land right in it.' }));
          else if (ROOMS[g] && !room) b.append(h('p', { class: 'note', text: 'Tip: start an online party in the game first. Then your friends join you right away.' }));
          if (room) b.append(h('p', { class: 'small', text: world ? 'They join the world you are in.' : `They join your room ${room}.` }));
          list = h('div');
          b.append(list);
          send = btn('Send invite', 'primary', () => {
            const away = [...picked].filter((o) => !S.online[o]);
            const fire = async () => {
              go('sending');
              const ok = await sendInvites([...picked], g, room);
              if (!ok) { go('invite', p); toast('That didn’t go through. Try again in a moment.'); return; }
              close();
              toast(picked.size === 1 ? `Invite sent to ${nameOf([...picked][0])}!` : `Invites sent to ${picked.size} friends!`);
            };
            if (away.length) go('confirm', { title: 'Not online right now', text: `${away.map(nameOf).join(', ')} ${away.length === 1 ? 'is' : 'are'} not online right now. Send anyway? The invite waits 10 minutes for them.`, yes: 'Send anyway', act: fire, back: ['invite', p] });
            else fire();
          }, 'invite', { disabled: true });
          draw();
          f.append(h('div', { class: 'right' }, send));
        },
        refresh: draw,
      };
    },
    sending: () => ({ title: 'Invite friends', build(b) { b.append(h('div', { class: 'spin', role: 'img', 'aria-label': 'Sending' }), h('p', { class: 'lede', style: 'text-align:center', text: 'Sending…' })); } }),

    report: (p) => ({
      title: 'Report', back: p.back,
      build(b, f) {
        let why = '';
        const opts = [['mean', 'They were mean or unkind'], ['unsafe', 'They made me feel unsafe'], ['spam', 'They sent too many messages'], ['other', 'Something else']];
        const group = h('div', { role: 'radiogroup', 'aria-label': 'What happened?' }, opts.map(([v, label]) => h('label', { class: 'check' },
          h('input', { type: 'radio', name: 'why', value: v, onchange: () => { why = v; sendB.disabled = false; } }), h('span', { text: label }))));
        b.append(...[h('p', { class: 'lede', text: p.msg ? `What was wrong with this message from ${nameOf(p.o)}?` : `What happened with ${nameOf(p.o)}?` }),
          p.msg ? h('p', { class: 'chatlog', text: p.msg.b }) : null,
          !p.msg && S.pics[p.o] ? h('div', { class: 'pic-preview' }, avaOf(p.o, true), h('p', { class: 'small', text: 'Their picture is sent with your report.' })) : null, group,
          h('p', { class: 'small', style: 'margin-top:12px', text: 'If someone makes you feel bad or unsafe, tell a grown-up you trust too.' })].filter(Boolean)); // append() would print "null"
        const sendB = btn('Send report', 'primary', async () => {
          busy(sendB, 'Sending…');
          const ok = await report(p.o, why, p.msg);
          body.replaceChildren(h('p', { class: 'lede ok', text: ok ? 'Thank you for telling us. We will look at it.' : 'That didn’t go through. Try again in a moment.' }));
          foot.replaceChildren(S.links[p.o] === 'blocked' ? '' : btn(`Block ${nameOf(p.o)} too`, 'warn', () => go('confirm', { title: `Block ${nameOf(p.o)}?`, text: `${nameOf(p.o)} can’t chat with you, invite you or ask to be your friend. They are not told.`, yes: 'Block', act: () => block(p.o), next: 'friends' }), 'stop'),
            h('div', { class: 'right' }, btn('Done', 'primary', () => go(...(p.back || ['friends'])), 'check')));
        }, 'flag', { disabled: true });
        f.append(btn('Back', 'quiet', () => go(...(p.back || ['friends']))), h('div', { class: 'right' }, sendB));
      },
    }),

    confirm: (p) => ({
      title: p.title, back: p.back || [p.next === 'welcome' ? 'me' : p.next || 'friends'],
      build(b, f) {
        b.append(h('p', { class: 'lede', text: p.text }));
        const yes = btn(p.yes, 'primary', async () => { busy(yes, 'One moment…'); await p.act(); if (p.next) go(p.next); });
        f.append(btn('Cancel', 'quiet', () => go(...(p.back || [p.next === 'welcome' ? 'me' : p.next || 'friends']))), h('div', { class: 'right' }, yes));
      },
    }),

    // A simple check so the grown-up corner is for grown-ups
    gate: () => ({
      title: 'Grown-up corner', back: ['me'],
      build(b, f) {
        const a = 6 + Math.floor(Math.random() * 4), c = 6 + Math.floor(Math.random() * 4);
        const input = h('input', { id: 'fx-gate', inputmode: 'numeric', autocomplete: 'off', maxlength: '3' });
        const err = h('p', { class: 'err', role: 'alert' });
        b.append(h('p', { class: 'lede', text: 'This part is for parents and other grown-ups. Here you can see friends and chats, unblock people, pause chat and switch own pictures off.' }),
          field(`What is ${a} × ${c}?`, input), err);
        const goB = btn('Open', 'primary', () => { if (+input.value === a * c) go('parent'); else { err.textContent = 'That’s not it. Ask a grown-up to help.'; input.value = ''; } }, 'shield');
        input.addEventListener('keydown', (e) => { if (e.key === 'Enter') goB.click(); });
        f.append(btn('Back', 'quiet', () => go('me')), h('div', { class: 'right' }, goB));
      },
    }),
    parent: () => {
      let box, shown = '';
      const picsNow = () => Object.keys(S.pics).sort().join();
      const draw = async () => {
        shown = picsNow();
        const mine = friends(), blocked = linked('blocked');
        const parts = [
          h('div', { class: 'toggle' }, h('div', {}, h('b', { text: 'Chat' }), h('p', { class: 'small', style: 'margin:0', text: S.me.paused ? 'Paused: no messages can be sent or received.' : 'On: friends can send messages.' })),
            btn(S.me.paused ? 'Turn chat on' : 'Pause chat', S.me.paused ? 'soft' : 'warn', () => { const next = !S.me.paused; put(`accounts/${S.me.u}/paused`, next).then(() => { S.me.paused = next; draw(); }).catch(() => {}); }, S.me.paused ? 'chat' : 'pause')),
          h('div', { class: 'toggle' }, h('div', {}, h('b', { text: 'Own pictures' }), h('p', { class: 'small', style: 'margin:0', text: S.me.nopics ? 'Off: only animal pictures, both ways.' : 'On: friends see each other’s own pictures.' })),
            btn(S.me.nopics ? 'Turn pictures on' : 'Turn pictures off', S.me.nopics ? 'soft' : 'warn', () => { setNoPics(!S.me.nopics).then(draw).catch(() => {}); }, 'pic')),
          h('h3', { text: `Friends · ${mine.length}` }),
          mine.length ? h('div', {}, mine.map((o) => friendRow(o, btn('Remove', 'quiet', () => removeFriend(o))))) : h('p', { class: 'small', text: 'No friends yet.' }),
          h('h3', { text: `Blocked · ${blocked.length}` }),
          blocked.length ? h('div', {}, blocked.map((o) => friendRow(o, btn('Unblock', 'quiet', () => unblock(o))))) : h('p', { class: 'small', text: 'Nobody is blocked.' }),
          h('h3', { text: 'Recent chats' }),
        ];
        const recent = Object.entries(S.inbox).sort((a, b) => b[1].t - a[1].t).slice(0, 5);
        const logs = h('div');
        parts.push(recent.length ? logs : h('p', { class: 'small', text: 'No chats yet.' }));
        box.replaceChildren(...parts);
        for (const [o] of recent) {
          const q = D.query(ref(`msgs/${tid(o)}`), D.orderByKey(), D.limitToLast(6));
          try {
            const list = Object.values((await D.get(q)).val() || {});
            logs.append(h('p', { style: 'margin:14px 0 0;font-weight:700', text: `With ${nameOf(o)}` }),
              h('div', { class: 'chatlog' }, list.map((m) => h('div', {}, h('b', { text: (m.f === S.me.u ? S.me.name : nameOf(o)) + ': ' }), m.b))));
          } catch (e) { /* skip */ }
        }
      };
      return {
        title: 'Grown-up corner', back: ['me'],
        build(b, f) { box = h('div', { class: 'parent' }); b.append(box); draw(); f.append(h('div', { class: 'right' }, btn('Done', 'primary', () => go('me'), 'check'))); },
        // a friend's own picture arrived or went (pictures switched on or off)
        refresh() { if (box && picsNow() !== shown) draw(); },
      };
    },
  };

  return { mount, open, close, refresh, coinPop, toast, notice, inviteCard, openThread: () => (panel && !panel.hidden && view === 'thread' ? threadWith : '') };
})();

start();
