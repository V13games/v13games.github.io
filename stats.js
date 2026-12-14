/* Live stats for Project Neutral: how many have played each game, star ratings, ideas for
   new things, and who is online right now. build.js copies this to site/stats.js with the
   site's Firebase settings filled in, and loads it on every page:

     home  the homepage: "Players' favourite", "Most played" list, numbers on every card
     game  a game's front page: its numbers, the star rating and the ideas box
           (both: the "N online" count in the top bar)
     play  the game itself: counts the visitor as a player (once) and as online

   Firebase is a free Google database. Visitors get an anonymous id (no account, nothing
   personal), and firebase.rules.json decides what each one may read and write. Without
   settings, or if Firebase can't be reached, nothing is shown and nothing breaks. */
const CONFIG = {"apiKey":"AIzaSyDz6QhrjS3NZnmdbaEpSHI4gk3x-VihnMY","authDomain":"project-neutral-2cada.firebaseapp.com","databaseURL":"https://project-neutral-2cada-default-rtdb.europe-west1.firebasedatabase.app","projectId":"project-neutral-2cada","storageBucket":"project-neutral-2cada.firebasestorage.app","messagingSenderId":"394763262384","appId":"1:394763262384:web:abc7e20987bf1c8f719e75"};
const SDK = 'https://www.gstatic.com/firebasejs/11.0.2/';
const SLUG = /^[a-z0-9-]{1,24}$/;

const script = document.querySelector('script[data-stats-page]');
const PAGE = (script && script.dataset.statsPage) || 'home';
const GAME = (script && script.dataset.statsGame) || '';

const num = (n) => Number(n || 0).toLocaleString('en');
const plural = (n, one, many) => `${num(n)} ${n === 1 ? one : many}`;

function randomId(length) {
  const abc = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => abc[b % abc.length]).join('');
}

/** One id per page, so two open tabs count once, closing one doesn't hide the other, and the page you
    just left can't remove the page you are on (its goodbye can reach Firebase after the new hello). */
function tabId() {
  return randomId(12);
}

async function start() {
  if (!CONFIG) return;
  const [appSdk, A, D] = await Promise.all([
    import(SDK + 'firebase-app.js'),
    import(SDK + 'firebase-auth.js'),
    import(SDK + 'firebase-database.js'),
  ]);
  const app = appSdk.getApps().length ? appSdk.getApp() : appSdk.initializeApp(CONFIG); // friends.js shares it
  const auth = A.getAuth(app);
  const db = D.getDatabase(app);
  // One sign-in per page, shared by stats.js and friends.js: two at once could give this device two ids.
  const user = await (window.__pnSignIn = window.__pnSignIn || new Promise((resolve, reject) => {
    const stop = A.onAuthStateChanged(auth, (u) => { if (u) { stop(); resolve(u); } });
    A.signInAnonymously(auth).catch(reject);
  }));
  const uid = user.uid;

  // ---- online right now: removed by Firebase itself when the tab closes or the connection drops
  const mine = D.ref(db, `online/${uid}/${tabId()}`);
  D.onValue(D.ref(db, '.info/connected'), (snap) => {
    if (snap.val() !== true) return;
    D.onDisconnect(mine).remove()
      .then(() => D.set(mine, { g: SLUG.test(GAME) ? GAME : '', p: PAGE === 'play', t: D.serverTimestamp() }))
      .catch(() => { /* offline: tried again when the connection returns */ });
  });

  // ---- a player of this game: counted once per browser
  if (PAGE === 'play' && SLUG.test(GAME)) {
    const key = 'sw.played.' + GAME;
    let known = false;
    try { known = localStorage.getItem(key) === '1'; } catch (e) { /* private mode: ask the database */ }
    if (!known) {
      try {
        const had = await D.get(D.ref(db, `plays/${GAME}/${uid}`));
        if (!had.exists()) {
          await D.update(D.ref(db), {
            [`plays/${GAME}/${uid}`]: D.serverTimestamp(),
            [`playCount/${GAME}`]: D.increment(1),
          });
        }
        try { localStorage.setItem(key, '1'); } catch (e) { /* counted anyway */ }
      } catch (e) { /* not counted this time; the next visit tries again */ }
    }
    return; // the game itself shows nothing
  }

  // ---- numbers for the homepage and the game pages
  const view = { counts: {}, ratings: {}, mine: {}, online: 0, playing: {}, ready: { counts: false, ratings: false, online: false } };
  render.view = view;

  D.onValue(D.ref(db, 'playCount'), (s) => { view.counts = s.val() || {}; view.ready.counts = true; render(); });
  D.onValue(D.ref(db, 'ratings'), (s) => {
    const all = s.val() || {};
    view.ratings = {};
    view.mine = {};
    for (const [game, byUser] of Object.entries(all)) {
      const stars = Object.values(byUser || {}).filter((n) => Number.isInteger(n) && n >= 1 && n <= 5);
      if (stars.length) view.ratings[game] = { avg: stars.reduce((a, b) => a + b, 0) / stars.length, count: stars.length };
      if (byUser && byUser[uid]) view.mine[game] = byUser[uid];
    }
    view.ready.ratings = true;
    render();
  });
  D.onValue(D.ref(db, 'online'), (s) => {
    const all = s.val() || {};
    view.online = 0;
    view.playing = {};
    for (const tabs of Object.values(all)) {
      const list = Object.values(tabs || {});
      if (!list.length) continue;
      view.online++;
      for (const g of new Set(list.filter((t) => t && t.p && SLUG.test(t.g)).map((t) => t.g))) view.playing[g] = (view.playing[g] || 0) + 1;
    }
    view.ready.online = true;
    render();
  });

  if (PAGE === 'game' && SLUG.test(GAME)) setUpRatingAndIdeas(D, db, uid, view);
}

/* ---------- drawing the numbers ---------- */

function statBits(slug, view, long) {
  const bits = [];
  const players = view.counts[slug] || 0;
  bits.push(['players', long ? `${plural(players, 'player has', 'players have')} played` : plural(players, 'player', 'players')]);
  const r = view.ratings[slug];
  if (r) bits.push(['stars', long ? `★ ${r.avg.toFixed(1)} from ${plural(r.count, 'rating', 'ratings')}` : `★ ${r.avg.toFixed(1)}`]);
  const live = view.playing[slug] || 0;
  if (live) bits.push(['live', `${num(live)} playing now`]);
  return bits;
}

function fill(el, bits) {
  el.textContent = '';
  for (const [kind, text] of bits) {
    const s = document.createElement('span');
    s.className = 'stat-' + kind;
    s.textContent = text;
    el.append(s);
  }
  el.hidden = false;
}

function render() {
  const view = render.view;
  if (!view || !view.ready.counts || !view.ready.ratings || !view.ready.online) return;
  for (const el of document.querySelectorAll('[data-stats-for]')) {
    const slug = el.dataset.statsFor;
    if (SLUG.test(slug)) fill(el, statBits(slug, view, el.dataset.statsLong === '1'));
  }
  for (const online of document.querySelectorAll('[data-online]')) {
    online.querySelector('b').textContent = num(Math.max(1, view.online)); // at least you
    online.hidden = false;
  }
  if (PAGE === 'home') { renderFavourite(view); renderPopular(view); }
  if (PAGE === 'game') renderMyStars(view.mine[GAME] || 0);
}

/** The games on the homepage, read from their cards, with their numbers. */
function cardGames(view) {
  return [...document.querySelectorAll('.grid .card[data-slug]')].map((card) => ({
    slug: card.dataset.slug,
    title: card.querySelector('h3').textContent,
    href: card.querySelector('.card-link').getAttribute('href'),
    play: card.querySelector('.card-play').getAttribute('href'),
    cover: card.querySelector('img').getAttribute('src'),
    players: view.counts[card.dataset.slug] || 0,
    rating: view.ratings[card.dataset.slug] || null,
  }));
}
const byPlayers = (a, b) => b.players - a.players || a.title.localeCompare(b.title);

/** "Players' favourite", under the welcome: the game with the best stars from at least 3 ratings (more
    ratings, then more players, break a tie). Until a game has 3 ratings, the game with the most players.
    Hidden while nobody has played anything. */
const FAV_RATINGS = 3;
function renderFavourite(view) {
  const box = document.getElementById('fav');
  if (!box) return;
  const games = cardGames(view);
  const rated = games.filter((g) => g.rating && g.rating.count >= FAV_RATINGS)
    .sort((a, b) => b.rating.avg - a.rating.avg || b.rating.count - a.rating.count || byPlayers(a, b));
  const fav = rated[0] || games.filter((g) => g.players > 0).sort(byPlayers)[0];
  if (!fav) { box.hidden = true; return; }
  if (box.dataset.slug !== fav.slug) {
    box.dataset.slug = fav.slug;
    const link = box.querySelector('.fav-link'), play = box.querySelector('.fav-play');
    link.href = fav.href;
    link.querySelector('img').src = fav.cover;
    link.querySelector('b').textContent = fav.title;
    play.href = fav.play;
    play.setAttribute('aria-label', 'Play ' + fav.title);
  }
  fill(box.querySelector('.stats'), statBits(fav.slug, view, false));
  box.hidden = false;
}

/** "Most played": the five games with the most players. */
function renderPopular(view) {
  const box = document.getElementById('popular');
  const list = box && box.querySelector('ol');
  if (!list) return;
  const top = cardGames(view).filter((g) => g.players > 0).sort(byPlayers).slice(0, 5);
  if (!top.length) { box.hidden = true; return; }
  list.textContent = '';
  top.forEach((g, i) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'rank-row';
    a.href = g.href;
    const n = document.createElement('span');
    n.className = 'rank-n';
    n.textContent = String(i + 1);
    const img = document.createElement('img');
    img.src = g.cover;
    img.alt = '';
    img.width = 96;
    img.height = 54;
    img.loading = 'lazy';
    const text = document.createElement('span');
    text.className = 'rank-text';
    const title = document.createElement('b');
    title.textContent = g.title;
    const stats = document.createElement('span');
    stats.className = 'stats';
    fill(stats, statBits(g.slug, view, false));
    text.append(title, stats);
    a.append(n, img, text);
    li.append(a);
    list.append(li);
  });
  box.hidden = false;
}

/* ---------- the star rating and the ideas box on a game's page ---------- */

let renderMyStars = () => {};

function setUpRatingAndIdeas(D, db, uid, view) {
  const box = document.getElementById('rate');
  if (!box) return;
  const stars = [...box.querySelectorAll('[data-star]')];
  const note = box.querySelector('.rate-note');
  renderMyStars = (mine) => {
    for (const b of stars) {
      const n = Number(b.dataset.star);
      b.classList.toggle('on', n <= mine);
      b.setAttribute('aria-checked', String(n === mine));
    }
    note.textContent = mine ? `You gave it ${plural(mine, 'star', 'stars')}. Tap another star to change it.` : 'Tap a star to rate it.';
  };
  for (const b of stars) {
    b.addEventListener('click', () => {
      const n = Number(b.dataset.star);
      view.mine[GAME] = n;
      renderMyStars(n);
      D.set(D.ref(db, `ratings/${GAME}/${uid}`), n).catch(() => { note.textContent = 'That rating could not be saved. Try again in a moment.'; });
    });
    b.addEventListener('mouseenter', () => { for (const o of stars) o.classList.toggle('hover', Number(o.dataset.star) <= Number(b.dataset.star)); });
    b.addEventListener('mouseleave', () => { for (const o of stars) o.classList.remove('hover'); });
  }

  const form = box.querySelector('form');
  const text = form.querySelector('textarea');
  const count = form.querySelector('.count');
  const status = form.querySelector('.idea-status');
  const send = form.querySelector('button');
  const update = () => { count.textContent = `${text.value.length}/500`; };
  text.addEventListener('input', update);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = text.value.trim();
    if (message.length < 3) { status.textContent = 'Write a little more first.'; return; }
    send.disabled = true;
    status.textContent = 'Sending…';
    const id = D.push(D.ref(db, `feedback/${GAME}`)).key;
    D.update(D.ref(db), {
      [`feedback/${GAME}/${id}`]: { u: uid, m: message.slice(0, 500), t: D.serverTimestamp() },
      [`feedbackLimit/${uid}`]: D.serverTimestamp(),
    }).then(() => {
      text.value = '';
      update();
      status.textContent = 'Thanks! Your idea was sent.';
    }, () => {
      status.textContent = 'Please wait half a minute before sending another idea.';
    }).finally(() => { send.disabled = false; });
  });
  update();
  box.hidden = false;
  render();
}

render.view = null;
start().then(() => {}, () => { /* Firebase blocked or unreachable: the page simply shows no live numbers */ });
