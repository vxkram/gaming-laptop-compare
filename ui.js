'use strict';
/* UI layer. Data (L, M, inr, gb, YT ...) comes from app.js */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId = id => L.find(l => l.id === id);
const store = {
  get(k, d) { try { const v = localStorage.getItem('lp.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('lp.' + k, JSON.stringify(v)); } catch (e) {} }
};

const KEYS = {game:'Game speed', work:'Heavy work (CPU)', mem:'RAM and storage', screen:'Screen', body:'Battery and weight', build:'Build quality', value:'Low price'};
const PRESETS = {
  games:  {label:'Play games',        w:{game:6, work:1, mem:1, screen:1, body:1, build:1, value:2}},
  study:  {label:'Games and study',   w:{game:3, work:4, mem:3, screen:3, body:3, build:2, value:3}},
  carry:  {label:'Carry it daily',    w:{game:3, work:2, mem:1, screen:2, body:5, build:3, value:2}},
  screen: {label:'Best screen',       w:{game:3, work:2, mem:1, screen:5, body:2, build:2, value:2}},
  cheap:  {label:'Lowest price',      w:{game:3, work:1, mem:1, screen:1, body:1, build:1, value:5}}
};

const S = {
  preset: store.get('preset', 'games'),
  w: null,
  budget: Math.min(220000, Math.max(140000, store.get('budget', 200000))),
  pinned: new Set((store.get('pinned', [])).filter(id => byId(id))),
  sort: 'fit', hideOver: false, metric: 'speed', tab: 'All', diffAll: false, diffCmp: false
};
S.w = (S.preset === 'custom' && store.get('w', null)) ? store.get('w') : {...(PRESETS[S.preset] || PRESETS.games).w};
if (!PRESETS[S.preset] && S.preset !== 'custom') { S.preset = 'games'; S.w = {...PRESETS.games.w}; }

/* ---------- scoring ---------- */
const norm = (v, min, max, inv) => (v == null || max === min) ? 50 : (inv ? (max - v) / (max - min) : (v - min) / (max - min)) * 100;
const rng = k => { const a = L.map(l => l[k]).filter(v => v != null); return [Math.min(...a), Math.max(...a)]; };
function cats(l) {
  const r = k => rng(k);
  return {
    game: l.speed,
    work: (norm(l.cores, ...r('cores')) + norm(l.threads, ...r('threads'))) / 2,
    mem: (norm(l.ram, ...r('ram')) + norm(l.storage, ...r('storage'))) / 2,
    screen: (norm(l.px, ...r('px')) + norm(l.hz, ...r('hz'))) / 2,
    body: (norm(l.battery, ...r('battery')) + norm(l.weight, ...r('weight'), true)) / 2,
    build: norm(l.build, ...r('build')),
    value: norm(l.price, ...r('price'), true)
  };
}
const CATS = Object.fromEntries(L.map(l => [l.id, cats(l)]));
function fit(l) {
  const tw = Object.values(S.w).reduce((a, b) => a + b, 0) || 1;
  let s = 0; for (const k in KEYS) s += CATS[l.id][k] * (S.w[k] || 0);
  return s / tw;
}
const inBudget = l => l.price <= S.budget;
const ranked = () => L.filter(inBudget).map(l => ({l, s: fit(l)})).sort((a, b) => b.s - a.s);

/* ---------- small helpers ---------- */
const NO_PHOTO = '<span class="none"><span><svg width="46" height="30" viewBox="0 0 46 30" fill="none" stroke="#56627A" stroke-width="2"><rect x="7" y="2" width="32" height="20" rx="2"/><path d="M2 26h42l-3 3H5z"/></svg>No photo yet</span></span>';
function photoOf(l) {
  if (l.web) return {src: l.web.s, note: l.web.n, web: true};
  if (l.img) return {src: l.img, note: l.imgNote, web: false};
  return null;
}
function photoBox(l, extra = '') {
  const p = photoOf(l);
  return p ? `<span class="ph ${p.web ? 'web' : ''}"><img src="${esc(p.src)}" alt="${esc(l.name)}" loading="lazy"><span class="badge">${esc(p.note)}</span></span>` : `<span class="ph">${NO_PHOTO}</span>`;
}
const ordinal = n => n + (['th','st','nd','rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : (n % 10 < 4 ? n % 10 : 0)]);
const weightStr = l => l.weight ? '~' + l.weight + ' kg' : 'weight not confirmed';
function unconfirmed(l) {
  const out = new Set(), c = l.conf || {};
  if (c.tgp === 0 || l.tgp == null) out.add('graphics power');
  if (c.cores === 0 || c.threads === 0) out.add('core counts');
  if (c.hz === 0 || l.hz == null) out.add('refresh rate');
  if (c.ram === 0) out.add('RAM'); if (c.storage === 0) out.add('storage');
  if (c.weight === 0 || l.weight == null) out.add('weight');
  if (l.battery == null) out.add('battery size');
  if (l.res == null) out.add('screen resolution');
  if (c.price === 0) out.add('current price');
  return [...out];
}
function reason(k, l) {
  switch (k) {
    case 'game': return `${l.tgp ? l.tgp + ' W ' : ''}${l.gpu} graphics, game speed ${l.speed}/100 (estimate)`;
    case 'work': return `${l.cores} cores and ${l.threads} threads for heavy work`;
    case 'mem': return `${l.ram} GB RAM and ${gb(l.storage)} storage`;
    case 'screen': return `${l.screen}″ ${l.res || 'screen'}${l.hz ? ' at ' + l.hz + ' Hz' : ''}${l.nits ? ', ~' + l.nits + ' nits' : ''}`;
    case 'body': return `${l.battery ? l.battery + ' Wh battery, ' : ''}${weightStr(l)}`;
    case 'build': return `Body: ${l._mat}`;
    case 'value': { const n = L.filter(x => x.price < l.price).length + 1; return `${inr(l.price)}, ${n === 1 ? 'the cheapest here' : ordinal(n) + ' cheapest of ' + L.length}`; }
  }
  return '';
}
function reasonsFor(l) {
  return Object.keys(KEYS).filter(k => S.w[k] > 0).sort((a, b) => CATS[l.id][b] * S.w[b] - CATS[l.id][a] * S.w[a]).slice(0, 3).map(k => reason(k, l));
}
function say(msg) { const el = $('#live'); el.textContent = ''; setTimeout(() => el.textContent = msg, 30); }

/* ---------- hero ---------- */
let lastWinner = null, lastPreset = null;
function renderPresets() {
  $('#presets').innerHTML = Object.entries(PRESETS).map(([k, p]) => `<button class="chip" data-act="preset" data-k="${k}" aria-pressed="${S.preset === k}">${esc(p.label)}</button>`).join('') +
    (S.preset === 'custom' ? `<button class="chip" aria-pressed="true" disabled>Custom mix</button>` : '');
}
function renderSliders() {
  $('#sliders').innerHTML = Object.entries(KEYS).map(([k, t]) => `<div><label for="w_${k}">${esc(t)}: <b id="wv_${k}">${S.w[k]}</b> of 5</label><input type="range" id="w_${k}" data-k="${k}" min="0" max="5" step="1" value="${S.w[k]}"></div>`).join('');
}
function renderHero() {
  renderPresets(); renderSliders();
  $('#budgetAmt').textContent = inr(S.budget);
  $('#budget').value = S.budget;
  renderTag();
}
function renderTag() {
  const r = ranked();
  if (!r.length) {
    $('#hang').innerHTML = `<div class="tag"><h2 class="nm">Nothing fits</h2><p>No laptop here costs ₹${S.budget.toLocaleString('en-IN')} or less. Raise your budget to at least ${inr(Math.min(...L.map(l => l.price)))}.</p></div>`;
    $('#next').innerHTML = ''; return;
  }
  const w = r[0], l = w.l, miss = unconfirmed(l);
  const changed = lastWinner !== l.id || lastPreset !== S.preset;
  const pinned = S.pinned.has(l.id);
  $('#hang').innerHTML = `<article class="tag ${changed && lastWinner ? 'reprint' : ''}">
    <span class="sticker">Best fit for you</span>
    <div class="top"><span class="fit">${Math.round(w.s)}<small>fit out of 100</small></span></div>
    <div class="ph-wrap">${photoBox(l)}</div>
    <h2 class="nm">${esc(l.name)}</h2>
    <div class="price">${inr(l.price)}</div>
    <ul class="reasons">${reasonsFor(l).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    ${miss.length ? `<p class="watch"><b>Check in the shop:</b> ${esc(miss.join(', '))}.</p>` : ''}
    <div class="acts"><button class="btn solid" data-act="detail" data-id="${l.id}">See details and reviews</button>
    <button class="btn pin" data-act="pin" data-id="${l.id}" aria-pressed="${pinned}">${pinned ? 'On the counter' : 'Add to compare'}</button></div>
  </article>`;
  lastWinner = l.id; lastPreset = S.preset;
  $('#next').innerHTML = r.length > 1 ? `<h3>Next best</h3>` + r.slice(1, 4).map((x, i) =>
    `<button class="nrow" data-act="detail" data-id="${x.l.id}"><span class="rk">${i + 2}</span><span><b>${esc(x.l.name)}</b></span><span class="pr">${inr(x.l.price)}</span><span class="df">${Math.round(x.s - w.s)}</span></button>`).join('') : '';
}

/* ---------- shelf ---------- */
const SORTS = {
  fit: l => -fit(l), price: l => l.price, speed: l => -l.speed, cores: l => -(l.cores * 2 + l.threads),
  battery: l => l.battery == null ? 1e9 : -l.battery, weight: l => l.weight == null ? 1e9 : l.weight
};
function renderShelf() {
  const list = L.filter(l => !S.hideOver || inBudget(l)).sort((a, b) => SORTS[S.sort](a) - SORTS[S.sort](b));
  $('#shelf').innerHTML = list.map(l => {
    const pinned = S.pinned.has(l.id), over = !inBudget(l), f = Math.round(fit(l));
    return `<article class="card ${pinned ? 'pinned' : ''} ${over ? 'over' : ''}">
      <button class="ph-btn" data-act="detail" data-id="${l.id}" aria-label="Details for ${esc(l.name)}" style="border:0;background:none;padding:0;display:block;width:100%">${photoBox(l)}</button>
      <div class="bd">
        <h3>${esc(l.name)}</h3>
        <div class="price">${inr(l.price)}${over ? '<small>over your budget</small>' : ''}</div>
        <span class="stock ${AVAIL[l.id].k}">${esc(AVAIL[l.id].t)}</span>
        <dl class="facts">
          <div><dt>Graphics</dt><dd>${l.tgp ? l.tgp + ' W ' : ''}${esc(l.gpu)}</dd></div>
          <div><dt>Processor</dt><dd>${l.cores} cores, ${l.threads} threads</dd></div>
          <div><dt>Memory</dt><dd>${l.ram} GB, ${gb(l.storage)}</dd></div>
          <div><dt>Screen</dt><dd>${l.screen}″ ${l.hz ? l.hz + ' Hz' : ''}</dd></div>
          <div><dt>Body</dt><dd>${esc(l._mat)}</dd></div>
        </dl>
        <div class="fitlab"><span>Fit for you</span><b>${f}</b></div>
        <div class="fitbar" aria-hidden="true"><i style="width:${f}%"></i></div>
        <div class="acts">
          <button class="btn pin small" data-act="pin" data-id="${l.id}" aria-pressed="${pinned}">${pinned ? 'On the counter' : 'Compare'}</button>
          <button class="btn small" data-act="detail" data-id="${l.id}">Details</button>
        </div>
      </div></article>`;
  }).join('') || '<p>No laptops to show.</p>';
}

/* ---------- counter ---------- */
function renderCounter() {
  const ids = [...S.pinned], el = $('#counter');
  el.classList.toggle('on', ids.length > 0);
  $('#counterItems').innerHTML = ids.map(id => `<span class="pill">${esc(byId(id).short)}<button data-act="unpin" data-id="${id}" aria-label="Remove ${esc(byId(id).name)}">×</button></span>`).join('');
  const b = $('#goCompare');
  b.disabled = ids.length < 2;
  b.textContent = ids.length < 2 ? 'Add one more to compare' : `Compare ${ids.length} laptops`;
}
function togglePin(id) {
  if (S.pinned.has(id)) S.pinned.delete(id);
  else {
    if (S.pinned.size >= 4) { say('The counter holds four laptops. Remove one first.'); return; }
    S.pinned.add(id);
  }
  store.set('pinned', [...S.pinned]);
  renderHero(); renderShelf(); renderCounter();
  if ($('#detail').open) openDetail($('#detail').dataset.id, true);
}

/* ---------- detail drawer ---------- */
function openDetail(id, keep) {
  const l = byId(id), d = $('#detail'), miss = unconfirmed(l), pinned = S.pinned.has(id);
  d.dataset.id = id;
  const photos = [];
  if (l.web) photos.push({src: l.web.s, note: l.web.n, web: true});
  if (l.img) photos.push({src: l.img, note: l.imgNote, web: false});
  const c = CATS[id];
  d.innerHTML = `<div class="head"><div><h2 id="detailTitle">${esc(l.name)}</h2><div class="disp" style="font-size:34px;color:var(--red)">${inr(l.price)}</div></div><button class="x" data-act="close" aria-label="Close details">×</button></div>
  <div class="cnt">
    <div class="gal">${photos.length ? photos.map(p => `<button class="ph ${p.web ? 'web' : ''}" data-act="zoom" data-src="${esc(p.src)}" data-note="${esc(p.note)}" aria-label="Enlarge photo"><img src="${esc(p.src)}" alt="${esc(l.name)}"><span class="badge">${esc(p.note)}</span></button>`).join('') : `<span class="ph">${NO_PHOTO}</span>`}</div>
    <div class="acts"><button class="btn pin" data-act="pin" data-id="${id}" aria-pressed="${pinned}">${pinned ? 'On the counter' : 'Add to compare'}</button></div>
    ${miss.length ? `<p class="watch" style="margin-top:12px"><b>Check in the shop:</b> ${esc(miss.join(', '))}.</p>` : ''}
    <h4 class="sec">What it is made of</h4>
    <p style="margin:0">${esc(l.buildText)}</p>
    <p class="note">Build score ${l.build} of 10 (my estimate from reviews).</p>
    <div class="pc"><div class="good"><h4>Good</h4><ul>${l.pros.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div><div class="bad"><h4>Not so good</h4><ul>${l.cons.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div></div>
    <p><b>What reviewers say:</b> ${esc(l.verdict)}</p>
    <h4 class="sec">Watch a review</h4>
    <div class="links">
      <a class="yt" href="${esc(l.yt.main.u)}" target="_blank" rel="noopener noreferrer">Best match: ${esc(l.yt.main.t)}${l.yt.main.n ? `<small>${esc(l.yt.main.n)}</small>` : ''}</a>
      <a class="yt" href="${esc(l.yt.alt.u)}" target="_blank" rel="noopener noreferrer">Also: ${esc(l.yt.alt.t)}</a>
    </div>
    <h4 class="sec">Read a review</h4>
    <div class="links">${l.read.map(r => `<a href="${esc(r[1])}" target="_blank" rel="noopener noreferrer">${esc(r[0])}</a>`).join('')}</div>
    <h4 class="sec">Where to buy</h4>
    <span class="stock ${AVAIL[l.id].k}">${esc(AVAIL[l.id].t)}</span>
    <p class="stockd">${esc(AVAIL[l.id].d)}</p><p class="stockn">${esc(AVAIL_NOTE)}</p>
    <div class="links">${l.buy.map(b => `<a class="buy" href="${esc(b[1])}" target="_blank" rel="noopener noreferrer">${esc(b[0])}</a>`).join('')}</div>
    <p class="note">Stock and prices change daily. Open the page to confirm.</p>
  </div>`;
  if (!d.open) d.showModal();
}

/* ---------- compare ---------- */
function radar(ids) {
  const keys = Object.keys(KEYS), N = keys.length, cx = 170, cy = 160, R = 105;
  const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [cx + Math.cos(a) * R * v / 100, cy + Math.sin(a) * R * v / 100]; };
  let g = '';
  [25, 50, 75, 100].forEach(v => g += `<polygon points="${keys.map((_, i) => pt(i, v).join(',')).join(' ')}" fill="none" stroke="#CBD2DC" stroke-width="1"/>`);
  keys.forEach((k, i) => { const [x, y] = pt(i, 100), [lx, ly] = pt(i, 122); g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#CBD2DC"/><text x="${lx}" y="${ly}" font-size="11.5" font-weight="600" fill="#0F1B2D" text-anchor="${lx < cx - 8 ? 'end' : lx > cx + 8 ? 'start' : 'middle'}" dominant-baseline="middle">${esc(KEYS[k].replace(' (CPU)', '').replace('Build quality','Build'))}</text>`; });
  ids.forEach(id => { const l = byId(id); g += `<polygon points="${keys.map((k, i) => pt(i, CATS[id][k]).join(',')).join(' ')}" fill="${l.c}" fill-opacity=".16" stroke="${l.c}" stroke-width="3" stroke-linejoin="round"/>`; });
  ids.forEach(id => { const l = byId(id); keys.forEach((k, i) => { const [x, y] = pt(i, CATS[id][k]); g += `<circle cx="${x}" cy="${y}" r="4" fill="${l.c}" stroke="#0F1B2D" stroke-width="1.5"/>`; }); });
  return `<svg viewBox="-60 0 460 330" role="img" aria-label="Radar chart comparing the chosen laptops across seven areas" style="width:100%;height:auto">${g}</svg>`;
}
function fmtVal(row, l) {
  const [, , key, fmt] = row, v = l[key];
  return v == null ? 'not confirmed' : fmt(v);
}
function tableFor(ids, diffOnly, tab) {
  const ls = ids.map(byId);
  let h = `<thead><tr><th></th>${ls.map(l => `<th><span class="dotc" style="background:${l.c}"></span>${esc(l.short)}<small>${inr(l.price)}</small></th>`).join('')}</tr></thead><tbody>`;
  let last = '', wins = Object.fromEntries(ids.map(i => [i, 0]));
  M.filter(m => tab === 'All' || m[0] === tab).forEach(row => {
    const [g, label, key, , better] = row;
    const shown = ls.map(l => fmtVal(row, l));
    if (diffOnly && shown.every(s => s === shown[0])) return;
    const nums = ls.map(l => (typeof l[key] === 'number' && !(l.conf && l.conf[key] === 0)) ? l[key] : null);
    const valid = nums.filter(v => v != null);
    const best = better && valid.length > 1 ? (better === 'hi' ? Math.max(...valid) : Math.min(...valid)) : null;
    const unique = best !== null && valid.filter(v => v === best).length === 1;
    if (g !== last && tab === 'All') { h += `<tr class="g"><th colspan="${ls.length + 1}">${esc(g)}</th></tr>`; last = g; }
    h += `<tr><th scope="row">${esc(label)}</th>` + ls.map((l, i) => {
      const isBest = best !== null && nums[i] === best && valid.length > 1 && !valid.every(v => v === best);
      if (isBest && unique) wins[l.id]++;
      const q = (l.conf && l.conf[key] === 0 && l[key] != null) || l[key] == null;
      return `<td class="${isBest ? 'best' : ''} ${q ? 'q' : ''}">${esc(shown[i])}</td>`;
    }).join('') + '</tr>';
  });
  return {html: h + '</tbody>', wins};
}
function openCompare() {
  const ids = [...S.pinned];
  if (ids.length < 2) return;
  const d = $('#compare');
  const full = tableFor(ids, false, 'All').wins;
  const t = tableFor(ids, S.diffCmp, 'All');
  const url = location.origin + location.pathname + '#compare=' + ids.join(',');
  d.innerHTML = `<div class="head"><h2 id="cmpTitle">Side by side</h2><button class="x" data-act="close" aria-label="Close comparison">×</button></div>
  <div class="cnt">
    <div class="cmp-top">
      <div>${radar(ids)}</div>
      <div>
        <div class="legend">${ids.map(id => `<span><span class="dotc" style="background:${byId(id).c}"></span><b>${esc(byId(id).short)}</b> ${inr(byId(id).price)}</span>`).join('')}</div>
        <h4 class="sec" style="margin-top:14px">Specs won</h4>
        <div class="wins">${ids.slice().sort((a, b) => full[b] - full[a]).map(id => `<span><span class="dotc" style="background:${byId(id).c}"></span>${esc(byId(id).short)}: ${full[id]}</span>`).join('')}</div>
        <p class="note">Counts the specs where one laptop is clearly best. More wins is not the same as a better fit for you, so check the shape on the chart.</p>
        <div class="share"><input id="shareUrl" readonly value="${esc(url)}" aria-label="Link to this comparison"><button class="btn solid" data-act="copylink">Copy link</button></div>
      </div>
    </div>
    <label style="font-weight:600;font-size:14px;display:inline-block;margin-bottom:10px"><input type="checkbox" id="diffCmp" ${S.diffCmp ? 'checked' : ''}> Show only differences</label>
    <div class="tw"><table>${t.html}</table></div>
  </div>`;
  if (!d.open) d.showModal();
  history.replaceState(null, '', '#compare=' + ids.join(','));
}

/* ---------- charts ---------- */
function renderScatter() {
  const W = 700, H = 380, m = {l: 54, r: 24, t: 20, b: 48};
  const xs = L.map(l => l.price), x0 = Math.floor((Math.min(...xs) - 8000) / 10000) * 10000, x1 = Math.ceil((Math.max(...xs) + 8000) / 10000) * 10000;
  const y0 = 60, y1 = 105;
  const X = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), Y = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
  let g = '';
  for (let v = x0; v <= x1; v += 10000) g += `<line x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H - m.b}" stroke="#E1E6EC"/><text x="${X(v)}" y="${H - m.b + 20}" text-anchor="middle" font-size="12" fill="#56627A">₹${(v / 100000).toFixed(2).replace(/0$/, '')} L</text>`;
  for (let v = 60; v <= 100; v += 10) g += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#E1E6EC"/><text x="${m.l - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="#56627A">${v}</text>`;
  g += `<text x="${(m.l + W - m.r) / 2}" y="${H - 6}" text-anchor="middle" font-size="13" font-weight="600" fill="#0F1B2D">Price</text><text transform="translate(14 ${(m.t + H - m.b) / 2}) rotate(-90)" text-anchor="middle" font-size="13" font-weight="600" fill="#0F1B2D">Estimated game speed</text>`;
  g += `<text x="${m.l + 10}" y="${m.t + 16}" font-size="13" font-weight="700" fill="#0A6B3A">Faster and cheaper</text>`;
  const pts = L.slice().sort((a, b) => a.price - b.price).map(l => ({l, x: X(l.price), y: Y(l.speed)}));
  const DR = 13, lw = l => l.short.length * 7.6 + 4;
  const hit = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
  const placed = [];
  pts.slice().sort((a, b) => a.y - b.y).forEach(p => {
    const w = lw(p.l), cands = [
      {dx: 16, dy: 4, an: 'start', r: {x0: p.x + 14, x1: p.x + 14 + w, y0: p.y - 9, y1: p.y + 7}},
      {dx: -16, dy: 4, an: 'end', r: {x0: p.x - 14 - w, x1: p.x - 14, y0: p.y - 9, y1: p.y + 7}},
      {dx: 0, dy: -18, an: 'middle', r: {x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y - 30, y1: p.y - 14}},
      {dx: 0, dy: 30, an: 'middle', r: {x0: p.x - w / 2, x1: p.x + w / 2, y0: p.y + 16, y1: p.y + 34}}
    ];
    let best = null, bs = 1e9;
    cands.forEach((c, i) => {
      let sc = i * 0.1;
      pts.forEach(q => { if (hit(c.r, {x0: q.x - DR, x1: q.x + DR, y0: q.y - DR, y1: q.y + DR})) sc += 3; });
      placed.forEach(r => { if (hit(c.r, r)) sc += 4; });
      if (c.r.x0 < 4 || c.r.x1 > W - 4 || c.r.y0 < m.t - 6 || c.r.y1 > H - m.b + 6) sc += 8;
      if (sc < bs) { bs = sc; best = c; }
    });
    p.lab = best; placed.push(best.r);
  });
  pts.forEach(p => {
    const l = p.l, over = !inBudget(l), pinned = S.pinned.has(l.id), c = p.lab;
    g += `<g class="dot" tabindex="0" role="button" aria-label="${esc(l.name)}, ${inr(l.price)}, game speed ${l.speed}" data-act="detail" data-id="${l.id}" opacity="${over ? .35 : 1}">
      <circle cx="${p.x}" cy="${p.y}" r="${pinned ? 11 : 9}" fill="${l.c}" stroke="#0F1B2D" stroke-width="${pinned ? 4 : 2.5}"/>
      <text x="${p.x + c.dx}" y="${p.y + c.dy}" text-anchor="${c.an}" font-size="13" font-weight="700" fill="#0F1B2D" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${esc(l.short)}</text></g>`;
  });
  $('#scatter').innerHTML = `<svg class="scatter" viewBox="0 0 ${W} ${H}" role="group" aria-label="Price against game speed">${g}</svg>`;
}
const METRICS = [
  ['speed', 'Game speed', v => v + ' / 100', 'hi'], ['tgp', 'Graphics watts', v => v + ' W', 'hi'], ['cores', 'CPU cores', v => v, 'hi'], ['threads', 'CPU threads', v => v, 'hi'],
  ['ram', 'RAM', v => v + ' GB', 'hi'], ['storage', 'Storage', v => gb(v), 'hi'], ['px', 'Screen sharpness', v => (v / 1e6).toFixed(1) + ' MP', 'hi'], ['hz', 'Refresh rate', v => v + ' Hz', 'hi'],
  ['battery', 'Battery', v => v + ' Wh', 'hi'], ['weight', 'Weight', v => '~' + v + ' kg', 'lo'], ['build', 'Build', v => v + ' / 10', 'hi'], ['price', 'Price', v => inr(v), 'lo']
];
function renderBars() {
  $('#metricSeg').innerHTML = METRICS.map(m => `<button data-act="metric" data-k="${m[0]}" aria-pressed="${S.metric === m[0]}">${esc(m[1])}</button>`).join('');
  const [key, label, fmt, dir] = METRICS.find(m => m[0] === S.metric);
  const known = L.filter(l => l[key] != null), unk = L.filter(l => l[key] == null);
  known.sort((a, b) => dir === 'hi' ? b[key] - a[key] : a[key] - b[key]);
  const vals = known.map(l => l[key]), max = Math.max(...vals), min = Math.min(...vals);
  const w = l => dir === 'hi' ? Math.max(6, l[key] / max * 100) : Math.max(6, min / l[key] * 100);
  $('#bars').innerHTML = known.map((l, i) => `<button class="brow ${inBudget(l) ? '' : 'over'}" data-act="detail" data-id="${l.id}"><span class="nm">${i === 0 ? '★ ' : ''}${esc(l.short)}</span><span class="bar"><i style="width:${w(l)}%;background:${l.c}"></i></span><span class="v">${esc(fmt(l[key]))}${(l.conf && l.conf[key] === 0) ? ' (unconfirmed)' : ''}</span></button>`).join('') +
    unk.map(l => `<button class="brow unk" data-act="detail" data-id="${l.id}"><span class="nm">${esc(l.short)}</span><span class="bar"></span><span class="v">not confirmed</span></button>`).join('') +
    `<p class="note">${dir === 'lo' ? 'Lower is better. ' : ''}★ marks the best. “Unconfirmed” means the number is not published or sources disagree.</p>`;
}
function renderTable() {
  const groups = ['All', ...new Set(M.map(m => m[0]))];
  $('#tabs').innerHTML = groups.map(g => `<button data-act="tab" data-k="${g}" aria-pressed="${S.tab === g}">${esc(g)}</button>`).join('');
  const ids = L.filter(inBudget).map(l => l.id);
  $('#tbl').innerHTML = ids.length ? tableFor(ids, S.diffAll, S.tab).html : '<tbody><tr><td>No laptops inside your budget.</td></tr></tbody>';
}

function renderAll() { renderHero(); renderShelf(); renderCounter(); renderScatter(); renderBars(); renderTable(); }

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-act]');
  if (e.target.tagName === 'DIALOG') { e.target.close(); return; }
  if (e.target.closest('#lightbox')) { $('#lightbox').close(); return; }
  if (!t) return;
  const act = t.dataset.act, id = t.dataset.id;
  switch (act) {
    case 'preset': S.preset = t.dataset.k; S.w = {...PRESETS[S.preset].w}; store.set('preset', S.preset); renderAll(); say(PRESETS[S.preset].label + ' selected'); break;
    case 'detail': openDetail(id); break;
    case 'pin': togglePin(id); break;
    case 'unpin': S.pinned.delete(id); store.set('pinned', [...S.pinned]); renderAll(); if ($('#compare').open) { S.pinned.size >= 2 ? openCompare() : $('#compare').close(); } break;
    case 'clearpins': S.pinned.clear(); store.set('pinned', []); renderAll(); break;
    case 'close': t.closest('dialog').close(); break;
    case 'zoom': { const d = $('#lightbox'); d.innerHTML = `<img src="${esc(t.dataset.src)}" alt=""><p>${esc(t.dataset.note)}. Press Esc to close.</p>`; d.showModal(); break; }
    case 'metric': S.metric = t.dataset.k; renderBars(); break;
    case 'tab': S.tab = t.dataset.k; renderTable(); break;
    case 'copylink': {
      const inp = $('#shareUrl'); inp.select();
      (navigator.clipboard ? navigator.clipboard.writeText(inp.value) : Promise.reject()).then(() => say('Link copied'), () => { try { document.execCommand('copy'); say('Link copied'); } catch (x) { say('Press Ctrl or Cmd C to copy the link'); } });
      break;
    }
  }
});
document.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('g.dot')) { e.preventDefault(); openDetail(e.target.dataset.id); }
});
$('#goCompare').addEventListener('click', openCompare);
$('#budget').addEventListener('input', e => { S.budget = +e.target.value; store.set('budget', S.budget); renderAll(); });
$('#sliders').addEventListener('input', e => {
  if (!e.target.dataset.k) return;
  S.w[e.target.dataset.k] = +e.target.value; S.preset = 'custom'; store.set('preset', 'custom'); store.set('w', S.w);
  $('#wv_' + e.target.dataset.k).textContent = e.target.value;
  renderPresets(); renderTag(); renderShelf();
});
$('#sort').addEventListener('change', e => { S.sort = e.target.value; renderShelf(); });
$('#hideOver').addEventListener('change', e => { S.hideOver = e.target.checked; renderShelf(); });
$('#diffAll').addEventListener('change', e => { S.diffAll = e.target.checked; renderTable(); });
document.addEventListener('change', e => { if (e.target.id === 'diffCmp') { S.diffCmp = e.target.checked; openCompare(); } });
$('#compare').addEventListener('close', () => { if (location.hash.startsWith('#compare')) history.replaceState(null, '', location.pathname + location.search); });

/* ---------- start ---------- */
$('.hero .lede').textContent = `${L.length} laptops, ranked for what you care about. Change an answer and the tag reprints.`;
renderAll();
(function fromHash() {
  const m = location.hash.match(/^#compare=([\w,-]+)/);
  if (!m) return;
  const ids = m[1].split(',').filter(byId).slice(0, 4);
  if (ids.length >= 2) { S.pinned = new Set(ids); renderAll(); openCompare(); }
})();
