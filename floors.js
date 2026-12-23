// Moonlit Stacks · Xianxia Mountain Pavilion (F0), 8 Genre Floors (F1–F8), Interactive Reading Chairs & Tables, Café & Playroom

// Each genre floor: [name, subtitle, shelfBookArrays (3 shelves), shelfNames (3), cnLabel]
const genres = [
  ['Group Pet', 'Many paws, found family & doting elders', [[2], [4, 24], [3]], ['Snowbound', 'Found Family', 'Star Nursery'], '团宠'],
  ['Horror & Infinite Flow', 'Ghosts, haunted trains & midnight bells', [[5, 25], [0], [6]], ['Midnight', 'Ghost Village', 'Lost Souls'], '灵异无限流'],
  ['Historical & Palace', 'Imperial courts, hidden kitchens & clever princes', [[7], [1, 26], [8]], ['Royal Brothers', 'Imperial Court', 'Old Streets'], '古言宫廷'],
  ['Celestial Realms', 'Reincarnation, second lives & fated letters', [[10], [9, 27], [11]], ['Second Lives', 'World Hopping', 'Time Letters'], '诸天轮回'],
  ['Danmei', 'Rainy days, tea-reading & moonlit letters', [[12], [13], [14, 28]], ['Rainy Days', 'Palace Romance', 'Starlight'], '耽美纯爱'],
  ['Fantasy & Beasts', 'Dragons, star-whales & enchanted forests', [[15, 29], [16], [17]], ['Dragons & Skies', 'Forest Spirits', 'Tiny Kingdoms'], '玄幻异兽'],
  ['Xianxia & Cultivation', 'Flying swords, pill furnaces & cloud trials', [[18], [19], [20]], ['Sword Sects', 'Alchemy & Pets', 'Immortal Trials'], '仙侠修真'],
  ['Wuxia & Jianghu', 'Bamboo inns, martial duels & painted foxes', [[21], [22], [23]], ['Jianghu Legends', 'Peach Banquet', 'Strange Tales'], '武侠江湖']
];

const builtIn = books.length;
const XIANXIA_BG = 'bg_xianxia_mountains.jpg';
const floorArt = f => {
  if (f < 0) return XIANXIA_BG;
  if (f < 3) return 'lower.png';
  if (f < 6) return 'upper.png';
  if (f === 6) return 'floor_xianxia.jpg';
  if (f === 7) return 'floor_wuxia.jpg';
  const cf = genres[f]?.[5];
  return (cf && (cf.customBg || cf.bgPreset)) || XIANXIA_BG;
};
const isSinglePanorama = f => f < 0 || f >= 6;
const floorOf = i => {
  if (typeof bookMeta !== 'undefined' && bookMeta[i]) return bookMeta[i].floor;
  return genres.findIndex(g => g[2].some(arr => arr.includes(i)));
};

if (typeof syncCustomFloorsIntoGenres === 'function') syncCustomFloorsIntoGenres();

let floor = (typeof state.floor === 'number' && state.floor >= -1 && state.floor < genres.length) ? state.floor : -1;
let px = 0.5, py = 0.85, frame, drag, keys = new Set(), facing = 1;
let deskPos = { x: 0.5, y: 0.85 };
const clamp = (a, min, max) => Math.max(min, Math.min(max, a));
const hall = $('#hall');

const stations = () => {
  if (floor < 0) return [0.18, 0.50, 0.82];
  if (floor < 3) return [0.12, 0.50, 0.88];
  if (floor < 6) return [0.185, 0.50, 0.815];
  if (floor === 6) return [0.13, 0.50, 0.87];
  return [0.115, 0.50, 0.885];
};

// Interactive carved Chinese wooden reading table & cushioned chair SVG
function readingDeskSvg() {
  return `<svg class="desk-svg" viewBox="0 0 156 124" aria-hidden="true">
    <ellipse cx="78" cy="116" rx="64" ry="8" fill="#12081c" opacity=".34"/>
    <!-- Carved high-back scholar chair behind desk -->
    <rect x="46" y="14" width="64" height="58" rx="7" fill="#4f2922" stroke="#241013" stroke-width="2.2"/>
    <rect x="53" y="21" width="50" height="42" rx="4" fill="#6b382a" stroke="#e2b467" stroke-width="1.4"/>
    <path d="M40 15 Q78 5 116 15" fill="none" stroke="#e8bd72" stroke-width="3" stroke-linecap="round"/>
    <!-- Silk seat cushion -->
    <rect x="48" y="64" width="60" height="10" rx="4" fill="#1f6664" stroke="#f0c878" stroke-width="1.4"/>
    <!-- Carved rosewood reading table -->
    <rect x="14" y="66" width="128" height="13" rx="4" fill="#633326" stroke="#241013" stroke-width="2.2"/>
    <line x1="18" y1="71" x2="138" y2="71" stroke="#ebc074" stroke-width="1.4" opacity=".78"/>
    <rect x="23" y="79" width="11" height="36" fill="#4a241c" stroke="#241013" stroke-width="1.8"/>
    <rect x="122" y="79" width="11" height="36" fill="#4a241c" stroke="#241013" stroke-width="1.8"/>
    <rect x="34" y="79" width="88" height="9" fill="#3a1c17"/>
    <!-- Open glowing book on desk -->
    <path d="M56 66 L78 62 L100 66 L96 54 L78 58 L60 54 Z" fill="#fff6e0" stroke="#7d4a28" stroke-width="1.5"/>
    <line x1="78" y1="58" x2="78" y2="65" stroke="#b58652" stroke-width="1.2"/>
    <ellipse cx="78" cy="57" rx="22" ry="7" fill="#ffe694" opacity=".28"/>
    <!-- Warm desk lantern & celadon teacup -->
    <rect x="24" y="48" width="14" height="18" rx="4" fill="#ffbe5c" stroke="#78391d" stroke-width="1.5"/>
    <circle cx="31" cy="57" r="13" fill="#ffd978" opacity=".26"/>
    <rect x="112" y="55" width="13" height="11" rx="3" fill="#8fd6c6" stroke="#2b5c55" stroke-width="1.4"/>
    <path d="M116 52 Q114 46 118 42 M121 52 Q123 47 120 43" fill="none" stroke="#fff7e0" stroke-width="1.4" opacity=".75"/>
  </svg>`;
}

if (!state.expanded) {
  for (const i of Object.keys(state.pages).sort((a, b) => b - a)) {
    if (/^\d+$/.test(i) && +i >= 4 && +i < 18) {
      state.pages[+i + 14] = state.pages[i];
      delete state.pages[i];
    }
  }
  state.expanded = true;
  save();
}

function setFacing(dx) {
  if (Math.abs(dx) < 0.0005) return;
  facing = dx < 0 ? -1 : 1;
  hero.classList.toggle('face-left', facing < 0);
}

function updateSitBar() {
  const bar = $('#sitBar');
  const deskBtn = $('#readingDeskBtn');
  if (deskBtn) deskBtn.classList.toggle('occupied', isSeated);
  if (!bar) return;
  if (!isSeated) {
    bar.classList.remove('show');
    bar.innerHTML = '';
    return;
  }
  const lastIdx = books[state.lastBook] ? state.lastBook : 18;
  const lb = books[lastIdx];
  bar.innerHTML = `
    ${button('📖 Read “' + escapeText(lb[0].slice(0, 22)) + (lb[0].length > 22 ? '…' : '') + '”', `enterBook(${lastIdx})`, 'primary-btn')}
    ${button('📚 Pick Book', 'shelf()')}
    ${button('🍅 TomatoMTL', "openExplore('tomato')")}
    ${button('🚶 Stand Up', 'standUp()')}
  `;
  bar.classList.add('show');
}

function sitAtDesk(x, y, onDeskOpen) {
  walkTo(x, y, () => {
    isSeated = true;
    hero.classList.remove('face-left');
    facing = 1;
    avatar();
    updateSitBar();
    SoundFX.play('tea');
    sayBubble('A peaceful place to read…');
    $('#tip').textContent = 'Seated at the reading table · Open a book below, or move / tap Stand Up to roam';
    if (onDeskOpen) onDeskOpen();
  });
}

function standUp(silent = false) {
  if (!isSeated) return;
  isSeated = false;
  avatar();
  updateSitBar();
  if (!silent) {
    SoundFX.play('tap');
    sayBubble('Time to explore the shelves!');
  }
}

function paint() {
  const w = hall.offsetWidth;
  hall.style.transform = 'translateX(' + (-clamp(px * w - innerWidth / 2, 0, Math.max(0, w - innerWidth))) + 'px)';
  hero.style.left = px * 100 + '%';
  hero.style.top = py * 100 + '%';
  const st = stations();
  const west = $('#west'), east = $('#east');
  if (west) west.disabled = px <= st[0] + 0.003;
  if (east) east.disabled = px >= st[st.length - 1] - 0.003;
}

function stop() {
  cancelAnimationFrame(frame);
  keys.clear();
  drag = null;
  hero.classList.remove('walk');
}

function walkTo(x, y, done) {
  stop();
  if (isSeated) standUp(true);
  const a = px, b = py, start = performance.now();
  x = clamp(x, 0.055, 0.945);
  y = clamp(y, 0.78, 0.90);
  setFacing(x - a);
  const dist = Math.hypot((x - a) * hall.offsetWidth, (y - b) * innerHeight);
  const duration = dist / Math.max(0.55, innerWidth / 1200);
  if (dist < 4) {
    px = x; py = y; paint();
    done?.();
    return;
  }
  hero.classList.add('walk');
  function tick(time) {
    const u = clamp((time - start) / Math.max(1, duration), 0, 1);
    px = a + (x - a) * u;
    py = b + (y - b) * u;
    paint();
    if (u < 1) frame = requestAnimationFrame(tick);
    else { stop(); done?.(); }
  }
  frame = requestAnimationFrame(tick);
}

function approach(j) {
  walkTo(stations()[j], 0.85, () => browseShelf(j));
}

function stride(dir) {
  const options = stations().filter(x => (x - px) * dir > 0.004);
  if (options.length) walkTo(dir > 0 ? options[0] : options.at(-1), 0.85);
}

function shelfBooks(fi, j) {
  const g = genres[fi];
  const list = [...g[2][j]];
  const sl = fi * 3 + j;
  books.forEach((b, i) => {
    if (state.pins[keyOf(i)] === sl && !list.includes(i)) list.push(i);
  });
  return list;
}

function deskButtonHtml(leftPct, topPct, clickJs, label = '🪑 Sit & Read') {
  return `<button type="button" id="readingDeskBtn" class="reading-desk" style="left:${leftPct}%;top:${topPct}%" onclick="${clickJs}">
    ${readingDeskSvg()}
    <span class="desk-tag">${label}</span>
  </button>`;
}

function go(i) {
  stop();
  isSeated = false;
  place = i;
  px = 0.5;
  py = 0.86;
  hero.classList.remove('face-left');
  facing = 1;

  const isPavilion = (i === 0 && floor < 0);
  room.className = i === 1 ? 'cafe' : i === 2 ? 'play' : isPavilion ? 'atrium' : (isSinglePanorama(floor) ? 'stacks single-floor' : 'stacks');

  $('nav').innerHTML = ['Pavilion', 'Tea House', 'Courtyard'].map((t, j) =>
    button(
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="${icons[j]}"/></svg>${t}`,
      j ? `go(${j})` : i ? 'go(0)' : 'elevator()',
      i === j ? 'active' : ''
    )
  ).join('');

  if (i === 0) {
    if (isPavilion) {
      $('#level').textContent = 'F0 · Cloud Peak Pavilion';
      $('#tip').textContent = '仙侠云山亭 · Take a seat at the scholar’s desk, browse scrolls, or ascend the 8 pavilion tiers';
      hall.style.backgroundImage = `url(${XIANXIA_BG})`;
      hall.style.backgroundSize = 'cover';
      hall.style.backgroundPosition = 'center center';
      RoomAmbience.set('f6');
      deskPos = { x: 0.50, y: 0.88 };
      $('#objects').innerHTML = `
        <button type="button" class="hotspot" style="left:11%;top:58%" onclick="walkTo(.17,.86,atriumDirectory)">📚 Pavilion Directory</button>
        ${deskButtonHtml(50, 82, 'sitAtDesk(.50,.88)', '🪑 Sit & Read Scroll')}
        <button type="button" class="hotspot" style="left:89%;top:58%" onclick="walkTo(.83,.86,()=>openExplore('tomato'))">🍅 TomatoMTL Scrolls</button>
      `;
    } else {
      const g = genres[floor];
      $('#level').textContent = `Tier ${floor + 1} · ${g[0]}`;
      $('#tip').textContent = `${g[4]} · Approach a carved bookcase to pick a scroll, or sit at the reading table by the window`;
      hall.style.backgroundImage = 'url("' + floorArt(floor) + '")';
      if (isSinglePanorama(floor)) {
        hall.style.backgroundSize = 'cover';
        hall.style.backgroundPosition = 'center center';
      } else {
        hall.style.backgroundSize = '100% 301%';
        hall.style.backgroundPosition = 'center ' + (floor % 3) * 50 + '%';
      }
      RoomAmbience.set(g[5]?.ambience || ('f' + Math.min(7, floor)));

      const st = stations();
      const deskX = (st[0] + st[1]) / 2;
      deskPos = { x: deskX, y: 0.87 };
      const casesHtml = g[3].map((title, j) => {
        const list = shelfBooks(floor, j);
        const iconsHtml = list.slice(0, 4).map(bi => `<i>${books[bi][1]}</i>`).join('');
        const count = list.length;
        return `<button type="button" class="case" style="left:${st[j] * 100}%" onclick="approach(${j})">
          <div class="shelf-glow">${iconsHtml}</div>
          <span>${title}</span>
          <em class="shelf-count">${count} ${count === 1 ? 'scroll' : 'scrolls'}</em>
        </button>`;
      }).join('');
      $('#objects').innerHTML = casesHtml + deskButtonHtml((deskX * 100).toFixed(1), 81, `sitAtDesk(${deskX.toFixed(3)},.87)`, '🪑 Sit & Read');
    }
  } else if (i === 1) {
    $('#level').textContent = 'Moonlit Tea House · 茶楼';
    $('#tip').textContent = '月影茶楼 · Sample imperial teas, sit at the moon-gate tea table, or draw a bamboo fortune slip';
    hall.style.backgroundImage = 'none';
    RoomAmbience.set('cafe');
    deskPos = { x: 0.17, y: 0.88 };
    $('#objects').innerHTML = `
      <button type="button" id="readingDeskBtn" class="hotspot" style="left:15%;top:62%" onclick="sitAtDesk(.17,.88,cafeTable)">🪑 Sit & Read at Tea Table</button>
      <button type="button" class="hotspot" style="left:50%;top:53%" onclick="walkTo(.50,.86,cafeCounter)">🍵 Imperial Tea Counter</button>
      <button type="button" class="hotspot" style="left:85%;top:62%" onclick="walkTo(.83,.86,cafeFortune)">🎋 Bamboo Divination</button>
    `;
  } else {
    $('#level').textContent = 'Scholar’s Courtyard · 游园';
    $('#tip').textContent = '琴棋游园 · Play jade tile match, gather festival lanterns, solve riddles & unlock ancient robes!';
    hall.style.backgroundImage = 'none';
    RoomAmbience.set('play');
    $('#objects').innerHTML = `
      <button type="button" class="hotspot" style="left:15%;top:64%" onclick="walkTo(.17,.86,()=>pairs(4,2))">🀄 Jade Tile Match</button>
      <button type="button" class="hotspot" style="left:36%;top:54%" onclick="walkTo(.36,.86,playLanternCatch)">🏮 Lantern Festival</button>
      <button type="button" class="hotspot" style="left:59%;top:55%" onclick="walkTo(.58,.86,scholarWardrobe)">📜 Scholar’s Wardrobe</button>
      <button type="button" class="hotspot" style="left:84%;top:62%" onclick="walkTo(.82,.86,playQuiz)">🪶 Lantern Riddles</button>
    `;
  }
  avatar();
  updateSitBar();
  paint();
}

function atriumDirectory() {
  const lastIdx = books[state.lastBook] ? state.lastBook : 18;
  const lb = books[lastIdx];
  const rank = getScholarRank();
  show(`
    <h2>Moonlit Pavilion Directory · 藏经阁总览</h2>
    <div class="rank-seal">${rank.cn} · ${rank.title}</div>
    <div class="stats-grid">
      <div class="stat-box"><span>📚</span><b>${books.length}</b><small>Scrolls Collected</small></div>
      <div class="stat-box"><span>📜</span><b>${state.pagesRead || 0}</b><small>Pages Studied</small></div>
      <div class="stat-box"><span>🏆</span><b>${state.finished.length}</b><small>Completed</small></div>
      <div class="stat-box"><span>✦</span><b>${state.stars || 0}</b><small>Spirit Jade</small></div>
    </div>
    <div class="btn-bar">
      ${button(`📖 Continue “${escapeText(lb[0])}”`, `enterBook(${lastIdx})`, 'primary-btn')}
      ${button('🪑 Sit at Scholar’s Table', 'panel.close();sitAtDesk(.50,.88)')}
      ${button('🏯 Ascend Pavilion Tiers (8 Halls)', 'elevator()')}
      ${button('🍅 My TomatoMTL Bookshelf', "openExplore('tomato')")}
    </div>
  `);
}

function elevator() {
  const pavilionBtn = `<button type="button" class="level-card ${floor < 0 && place === 0 ? 'current-floor' : ''}" style="background-image:linear-gradient(90deg,#1a0c12f5,#220f1788 66%,transparent),url(${XIANXIA_BG});background-size:cover;background-position:center" onclick="jump(-1)">
    <b>Grand Veranda · Cloud Peak Pavilion <span class="floor-cn">仙侠云山亭</span></b>
    <small>Immortal mountain vista, carved reading table & scroll portal</small>
  </button>`;

  const floorBtns = genres.map(([name, sub, shelfArrs, , cn, customMeta], j) => {
    const pinnedCount = books.reduce((acc, b, bi) => {
      const pSlot = state.pins[keyOf(bi)];
      return (pSlot != null && Math.floor(pSlot / 3) === j && !shelfArrs.some(a => a.includes(bi))) ? acc + 1 : acc;
    }, 0);
    const count = shelfArrs.reduce((s, a) => s + a.length, 0) + pinnedCount;
    const art = floorArt(j);
    const bgStyle = isSinglePanorama(j)
      ? `background-image:linear-gradient(90deg,#1a0c12f5,#220f1788 65%,transparent),url('${art}');background-size:100% 100%,cover;background-position:center,center`
      : `background-image:linear-gradient(90deg,#1a0c12f5,#220f1788 65%,transparent),url('${art}');background-size:100% 100%,100% 302%;background-position:center,50% ${(j % 3) * 50}%`;
    return `<button type="button" class="level-card ${floor === j && place === 0 ? 'current-floor' : ''}" style="${bgStyle}" onclick="jump(${j})">
      <b>Tier ${j + 1} · ${escapeText(name)} <span class="floor-cn">${escapeText(cn)}</span>${customMeta ? ' <span class="floor-cn">👑 Custom</span>' : ''}</b>
      <small>${escapeText(sub)} · ${count} ${count === 1 ? 'scroll' : 'scrolls'} + reading table</small>
    </button>`;
  }).join('');

  const adminBar = adminLoggedIn
    ? `<div class="btn-bar">${button('➕ Build New Floor (Admin)', 'openFloorEditor()', 'primary-btn')}${button('👑 Master Hall', 'showAdminDashboard()')}</div>`
    : `<div class="btn-bar">${button(state.admin ? '🗝 Pavilion Master Sign In' : '👑 Claim Owner Admin (Add Floors)', 'openAdminPanel()')}</div>`;

  show(`
    <h2>Ascend the Pavilion · 登藏经阁</h2>
    <p class="muted">Walk the Grand Cloud Peak Veranda or ascend all ${genres.length} ancient scripture halls.</p>
    ${adminBar}
    <div class="levels">${pavilionBtn}${floorBtns}</div>
  `);
}

function jump(j) {
  floor = state.floor = j;
  save();
  panel.close();
  SoundFX.play('bell');
  go(0);
  hall.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 420 });
  if (j >= 0) sayBubble(`Floor ${j + 1} · ${genres[j][0]}!`);
  else sayBubble('Cloud Peak Pavilion — what a view!');
}

const keyOf = i => bookKey(i);
const slot = j => floor * 3 + j;

function browseShelf(j) {
  const g = genres[floor];
  const list = shelfBooks(floor, j);
  SoundFX.play('tap');

  const cardsHtml = list.map(i => {
    const b = books[i];
    const meta = bookMeta[i];
    const pg = getSavedPage(i);
    const total = b.length - 2;
    const done = state.finished.includes(bookKey(i));
    const badge = done ? '✓ Finished' : pg > 0 ? `Resume · Pg ${pg + 1}/${total}` : `${total} ${total === 1 ? 'page' : 'pages'}`;
    return `<button type="button" class="edition" onclick="enterBook(${i})">
      ${cover(i)}
      <b>${escapeText(b[0])}</b>
      ${typeof Translator !== 'undefined' && Translator.hasChinese(b[0]) ? `<em class="en-sub" data-zh="${escapeText(b[0])}"></em>` : ''}
      ${meta?.cn ? `<span class="ed-cn">${escapeText(meta.cn)}</span>` : ''}
      <small>${badge}</small>
    </button>`;
  }).join('');

  show(`
    <h2>${escapeText(g[3][j])}</h2>
    <p class="muted">Tier ${floor + 1} · ${escapeText(g[0])} (${g[4]}) — Pick a scroll off the shelf to enter its world!</p>
    <div id="shelfDisplay" class="displayShelf">${cardsHtml || '<p class="muted" style="color:#ffefc9;margin:16px">This carved bookcase is awaiting scrolls! Tap <b>📌 Stock this shelf</b> or <b>📥 Import</b> below.</p>'}</div>
    <div class="btn-bar">
      ${button('📌 Stock this shelf', `pinList(${j})`)}
      ${button('🍅 Add TomatoMTL Novel', "openExplore('tomato')")}
      ${button('📥 Import PDF/TXT/EPUB', "openExplore('import')")}
    </div>
  `);
  if (typeof Translator !== 'undefined') Translator.translateElements($('#shelfDisplay'));
}

function pinList(j) {
  const natives = genres[floor][2][j];
  show(`
    <h2>Stock “${escapeText(genres[floor][3][j])}”</h2>
    <p class="muted">Tap any book to place it on this shelf (or tap a checked book to take it off).</p>
    <div class="btn-bar">${button('✓ Done', `browseShelf(${j})`, 'primary-btn')}</div>
    <div class="book-list">
      ${books.map((b, i) => natives.includes(i) ? '' :
        button((state.pins[keyOf(i)] === slot(j) ? '✓ ' : '+ ') + escapeText(b[0]), `pin(${i},${j})`, 'row')
      ).join('')}
    </div>
  `);
}

function pin(i, j) {
  const key = keyOf(i);
  if (state.pins[key] === slot(j)) delete state.pins[key];
  else state.pins[key] = slot(j);
  save();
  browseShelf(j);
}

// ==================== POINTER & KEYBOARD ROAMING ====================
hall.onpointerdown = e => {
  if (e.target.closest('button')) return;
  stop();
  drag = { x: e.clientX, y: e.clientY, start: px };
  hall.setPointerCapture(e.pointerId);
};
hall.onpointermove = e => {
  if (!drag || Math.abs(e.clientX - drag.x) < 6) return;
  drag.moved = true;
  if (isSeated) standUp(true);
  hero.classList.add('walk');
  const nextPx = clamp(drag.start + (drag.x - e.clientX) / hall.offsetWidth, 0.055, 0.945);
  setFacing(nextPx - px);
  px = nextPx;
  paint();
};
hall.onpointerup = e => {
  if (!drag) return;
  if (!drag.moved) {
    walkTo((e.clientX - hall.getBoundingClientRect().left) / hall.offsetWidth, e.clientY / innerHeight);
  } else {
    stop();
  }
};
hall.onpointercancel = stop;

window.addEventListener('keydown', e => {
  if (panel.open) return;
  if ((e.key === 'e' || e.key === 'E') && place !== 2) {
    if (isSeated) standUp();
    else sitAtDesk(deskPos.x, deskPos.y);
    return;
  }
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'a', 's', 'd', 'w', 'A', 'S', 'D', 'W'].includes(e.key)) return;
  e.preventDefault();
  if (isSeated) standUp(true);
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (!keys.size) {
    stop();
    hero.classList.add('walk');
    frame = requestAnimationFrame(steer);
  }
  keys.add(k);
});

function steer() {
  const held = (a, b) => Number(keys.has(a) || keys.has(b));
  const dx = held('ArrowRight', 'd') - held('ArrowLeft', 'a');
  const dy = held('ArrowDown', 's') - held('ArrowUp', 'w');
  if (dx) setFacing(dx);
  px = clamp(px + 6.5 * dx / hall.offsetWidth, 0.055, 0.945);
  py = clamp(py + 3.2 * dy / innerHeight, 0.78, 0.90);
  paint();
  frame = requestAnimationFrame(steer);
}

window.addEventListener('keyup', e => {
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (keys.delete(k) && !keys.size) stop();
});
window.addEventListener('blur', stop);
window.addEventListener('resize', paint);

// Boot!
if (typeof updateAdminHud === 'function') updateAdminHud();
avatar();
go(0);
