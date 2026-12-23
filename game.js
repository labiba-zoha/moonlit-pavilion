// Moonlit Stacks · Core State, Handsome Chinese Novel MC Creator, Living Book Reader, Café & Playroom

const $ = s => document.querySelector(s);
const room = $('#room'), hero = $('#hero'), panel = $('dialog'), body = $('article');

const defaultState = {
  name: 'Shen Qing',
  color: '#1e6b6b',
  outfit: 'xianxia',
  hairStyle: 'ponytail',
  hairColor: '#171622',
  eyeColor: '#235e54',
  accessory: 'lotus',
  pages: {},
  size: 20,
  theme: 'day',
  calm: false,
  sound: false,
  hideScene: false,
  autoTranslate: false,
  transMode: 'en',
  transProvider: 'libre_auto',
  libreUrl: 'http://localhost:5000',
  libreKey: '',
  stars: 20,
  pagesRead: 0,
  finished: [],
  rewarded: {},
  unlocked: ['xianxia', 'hanfu', 'coat', 'ponytail', 'long', 'scholar', 'lotus', 'ribbon', 'sword', 'none'],
  drink: null,
  notes: [],
  highScore: 0,
  pins: {},
  floor: -1, // Default to F0 · Xianxia Cloud-Peak Mountain Pavilion!
  lastBook: 18,
  mcUpgraded: true
};

let parsedState = {};
try { parsedState = JSON.parse(localStorage.moon || '{}'); } catch {}
const state = Object.assign({}, defaultState, parsedState);

// Upgrade earlier chibi defaults smoothly into handsome Chinese novel MC + Xianxia Mountains Pavilion on first load
if (!parsedState.mcUpgraded) {
  if (!parsedState.name || parsedState.name === 'Luna') state.name = 'Shen Qing';
  state.outfit = 'xianxia';
  state.hairStyle = 'ponytail';
  state.hairColor = '#171622';
  state.color = '#1e6b6b';
  state.accessory = 'lotus';
  state.floor = -1;
  state.mcUpgraded = true;
}
if (parsedState.dark && !parsedState.theme) state.theme = 'night';
if (!Array.isArray(state.finished)) state.finished = [];
if (!Array.isArray(state.notes)) state.notes = [];
if (!Array.isArray(state.unlocked)) state.unlocked = [...defaultState.unlocked];
for (const freeId of defaultState.unlocked) {
  if (!state.unlocked.includes(freeId)) state.unlocked.push(freeId);
}
if (!state.rewarded || typeof state.rewarded !== 'object') state.rewarded = {};
if (!state.pins || typeof state.pins !== 'object') state.pins = {};
if (!state.pages || typeof state.pages !== 'object') state.pages = {};

const save = () => { try { localStorage.moon = JSON.stringify(state); } catch {} };
const escapeText = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const button = (label, fn, cls = '') => '<button type="button" class="' + cls + '" onclick="' + fn + '">' + label + '</button>';

let place = 0, version = 0, currentBookIdx = null, lanternCleanup = null, isSeated = false;

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function awardStars(amount, reason) {
  if (!amount) return;
  state.stars = (state.stars || 0) + amount;
  save();
  updateStarsHud();
  SoundFX.play('star');
  if (reason) toast(`✦ +${amount} Spirit Jade · ${reason}`);
}

function updateStarsHud() {
  const el = $('#starsBadge');
  if (el) el.textContent = '✦ ' + (state.stars || 0);
}

function show(html, dialogClass = '') {
  version++;
  if (typeof stop === 'function') stop();
  if (typeof WorldStage !== 'undefined') WorldStage.stop();
  if (lanternCleanup) { lanternCleanup(); lanternCleanup = null; }
  if (typeof LanternCatch !== 'undefined') LanternCatch.stop();
  currentBookIdx = null;
  panel.className = dialogClass;
  body.innerHTML = html;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}

$('#close').onclick = () => panel.close();
panel.onclose = () => {
  version++;
  panel.className = '';
  currentBookIdx = null;
  if (typeof WorldStage !== 'undefined') WorldStage.stop();
  if (lanternCleanup) { lanternCleanup(); lanternCleanup = null; }
  if (typeof LanternCatch !== 'undefined') LanternCatch.stop();
};

// ==================== HANDSOME CHINESE NOVEL MC RENDERER & CREATOR ====================
const MC_OUTFITS = [
  { id: 'xianxia', label: 'Cloud Immortal Robes', cost: 0 },
  { id: 'hanfu',   label: 'Imperial Brocade',     cost: 0 },
  { id: 'coat',    label: 'Jianghu Swordsman',    cost: 0 },
  { id: 'cloak',   label: 'Obsidian Sovereign',   cost: 10 }
];
const MC_HAIRS = [
  { id: 'ponytail', label: 'High Jade Ponytail', cost: 0 },
  { id: 'long',     label: 'Long Immortal Hair', cost: 0 },
  { id: 'scholar',  label: 'Scholar Topknot',    cost: 0 },
  { id: 'braid',    label: 'Swordsman Braid',    cost: 6 },
  { id: 'waves',    label: 'Windswept Locks',    cost: 6 }
];
const MC_ACCESSORIES = [
  { id: 'lotus',   label: 'Jade Hair Crown',  cost: 0 },
  { id: 'sword',   label: 'Spirit Sword',     cost: 0 },
  { id: 'ribbon',  label: 'Crimson Ribbon',   cost: 0 },
  { id: 'none',    label: 'None',             cost: 0 },
  { id: 'star',    label: 'Golden Hairpin',   cost: 6 },
  { id: 'glasses', label: 'Gold Spectacles',  cost: 8 }
];
const ROBE_COLORS = ['#1e6b6b', '#8a2434', '#26386e', '#232036', '#2e5d47', '#6c3b6e'];
const HAIR_COLORS = ['#171622', '#dce3f2', '#472c26', '#1c2b4f', '#5e232d', '#162b2e'];
const EYE_COLORS  = ['#235e54', '#1d1b2b', '#a8691e', '#8f2438', '#29578c', '#593b8a'];

// Tall, graceful Chinese Donghua / Xianxia novel protagonist SVG (supports standing, portrait & seated reading poses!)
function buildHeroSvg(opts = {}) {
  const col = opts.color || state.color || '#1e6b6b';
  const outfit = opts.outfit || state.outfit || 'xianxia';
  const hairStyle = opts.hairStyle || state.hairStyle || 'ponytail';
  const hairCol = opts.hairColor || state.hairColor || '#171622';
  const eyeCol = opts.eyeColor || state.eyeColor || '#235e54';
  const acc = opts.accessory || state.accessory || 'lotus';
  const mood = opts.mood || 'normal';
  const seated = !!opts.seated;
  const portrait = !!opts.portrait;
  const widthAttr = opts.width ? ` width="${opts.width}"` : '';

  // Floating Spirit Sword behind shoulders
  const swordBehind = acc === 'sword' ? `
    <g class="spirit-sword">
      <line x1="22" y1="158" x2="108" y2="38" stroke="#d8f5ff" stroke-width="4.2" stroke-linecap="round"/>
      <line x1="22" y1="158" x2="108" y2="38" stroke="#64e6de" stroke-width="1.4" opacity=".9"/>
      <path d="M92 56 L104 64 L98 72 L86 64 Z" fill="#f3c96b" stroke="#6e4618" stroke-width="1.3"/>
      <line x1="99" y1="51" x2="112" y2="33" stroke="#2d2038" stroke-width="4" stroke-linecap="round"/>
      <circle cx="113" cy="31" r="3.5" fill="#7df7ea" stroke="#255d59" stroke-width="1.2"/>
      <path d="M112 35 Q122 48 117 64" fill="none" stroke="#d94c5b" stroke-width="2" stroke-linecap="round"/>
    </g>` : '';

  // Back hair layer (flowing Chinese novel long hair)
  let backHair = `
    <path fill="${hairCol}" d="M44 38 C26 62 18 112 24 156 Q40 144 48 116 L76 116 Q88 148 100 162 C108 116 96 62 78 38 Z"/>
    <path fill="${hairCol}" d="M54 14 Q68 2 84 18 Q106 42 104 94 Q96 118 86 100 Q90 62 74 34 Z"/>`;
  if (hairStyle === 'long') {
    backHair = `
      <path fill="${hairCol}" d="M40 34 C16 68 10 132 18 178 Q36 168 48 146 H74 Q86 170 104 178 C112 130 104 68 82 34 Z"/>`;
  } else if (hairStyle === 'scholar') {
    backHair = `
      <ellipse cx="61" cy="14" rx="11" ry="8" fill="${hairCol}"/>
      <path fill="${hairCol}" d="M42 40 C26 70 22 120 30 158 Q46 150 52 134 H72 Q80 150 92 158 C98 118 94 70 80 40 Z"/>`;
  } else if (hairStyle === 'braid') {
    backHair = `
      <path fill="${hairCol}" d="M44 38 C30 68 28 116 36 150 H86 C94 116 90 68 78 38 Z"/>
      <path fill="${hairCol}" d="M84 44 Q98 76 92 108 Q86 134 94 156 Q82 146 82 118 Q84 88 76 58 Z"/>
      <circle cx="91" cy="84" r="2.6" fill="#ffd978"/><circle cx="89" cy="112" r="2.6" fill="#ffd978"/><circle cx="90" cy="140" r="2.6" fill="#ffd978"/>`;
  } else if (hairStyle === 'waves') {
    backHair = `
      <path fill="${hairCol}" d="M40 34 C22 58 14 96 24 134 Q38 124 46 108 H76 Q88 126 100 132 C108 94 98 56 82 34 Z"/>`;
  }

  // Flowing ribbon behind hair
  const ribbonBack = (acc === 'ribbon' || hairStyle === 'ponytail') ? `
    <path d="M68 18 Q96 26 108 58 Q112 80 102 98" fill="none" stroke="${acc === 'ribbon' ? '#d9384a' : '#f2c86b'}" stroke-width="3.2" stroke-linecap="round" opacity=".92"/>
    <path d="M68 20 Q88 38 96 74" fill="none" stroke="${acc === 'ribbon' ? '#f05a68' : '#7ef2e6'}" stroke-width="2.2" stroke-linecap="round" opacity=".82"/>` : '';

  // Torso & Flowing Robes (Standing vs Seated Reading!)
  let bodySvg = '';
  const innerCol = outfit === 'cloak' ? '#1c182c' : outfit === 'hanfu' ? '#fff4dc' : '#f4f9fb';
  const trimCol = outfit === 'xianxia' ? '#8bf2e6' : outfit === 'cloak' ? '#d9b5ff' : '#f4cb70';
  const outerCol = outfit === 'cloak' ? '#1e1930' : col;

  if (seated) {
    // Seated gracefully at a carved wooden Chinese scholar's reading table!
    bodySvg = `
      <!-- Carved scholar chair back -->
      <rect x="26" y="72" width="70" height="74" rx="7" fill="#4f2922" stroke="#291214" stroke-width="2"/>
      <rect x="33" y="79" width="56" height="58" rx="4" fill="#6b392b" stroke="#d8a75b" stroke-width="1.3"/>
      <path d="M22 72 Q61 62 100 72" fill="none" stroke="#d8a75b" stroke-width="2.6"/>

      <!-- Seated upper robes & gracefully resting sleeves -->
      <path fill="${innerCol}" d="M40 66 Q61 61 82 66 L94 128 H28 Z"/>
      <path fill="${outerCol}" d="M42 66 L26 84 L18 124 L42 126 L56 88 L46 66 Z"/>
      <path fill="${outerCol}" d="M80 66 L96 84 L104 124 L80 126 L66 88 L76 66 Z"/>
      <!-- Crossed Hanfu collar -->
      <path fill="none" stroke="${trimCol}" stroke-width="2.6" d="M49 66 L64 96 M73 66 L58 92"/>
      <rect x="42" y="106" width="38" height="9" rx="3" fill="#2c1d30" stroke="${trimCol}" stroke-width="1.4"/>
      <circle cx="61" cy="110.5" r="3.4" fill="#89f5e6"/>

      <!-- Carved wooden reading desk in foreground -->
      <rect x="4" y="124" width="114" height="12" rx="4" fill="#5e3226" stroke="#241013" stroke-width="2"/>
      <line x1="8" y1="128" x2="114" y2="128" stroke="#e4b76b" stroke-width="1.2" opacity=".7"/>
      <rect x="12" y="136" width="10" height="54" fill="#47231c" stroke="#241013" stroke-width="1.6"/>
      <rect x="100" y="136" width="10" height="54" fill="#47231c" stroke="#241013" stroke-width="1.6"/>
      <rect x="22" y="136" width="78" height="10" fill="#3a1c17"/>

      <!-- Open glowing thread-bound book on desk + MC hands -->
      <path d="M38 125 L61 121 L84 125 L80 112 L61 116 L42 112 Z" fill="#fff7e2" stroke="#7d4a28" stroke-width="1.5"/>
      <line x1="61" y1="116" x2="61" y2="124" stroke="#b58652" stroke-width="1.2"/>
      <ellipse cx="61" cy="114" rx="22" ry="7" fill="#ffe694" opacity=".28" stroke="none"/>
      <ellipse cx="44" cy="121" rx="5.5" ry="3.5" fill="#fde3cc" stroke="#6b443b" stroke-width="1.2"/>
      <ellipse cx="78" cy="121" rx="5.5" ry="3.5" fill="#fde3cc" stroke="#6b443b" stroke-width="1.2"/>

      <!-- Celadon teacup with gentle steam & desk lantern -->
      <rect x="92" y="114" width="11" height="9" rx="3" fill="#8fd6c6" stroke="#2c5d56" stroke-width="1.3"/>
      <path d="M95 111 Q93 105 97 101 M100 111 Q102 106 99 102" fill="none" stroke="#fff7e0" stroke-width="1.3" opacity=".75"/>
      <rect x="12" y="108" width="12" height="16" rx="4" fill="#ffbe5c" stroke="#7a3a1e" stroke-width="1.4"/>
      <circle cx="18" cy="116" r="11" fill="#ffd978" opacity=".22" stroke="none"/>
    `;
  } else {
    // Tall, slender, heroic standing Xianxia / Chinese Novel protagonist!
    bodySvg = `
      <!-- Ground shadow -->
      <ellipse cx="61" cy="208" rx="32" ry="6" fill="#13091f" opacity=".32" stroke="none"/>

      <!-- Tall boots -->
      <path fill="#231929" d="M47 188 L43 206 Q50 210 56 206 L57 188 Z M65 188 L66 206 Q72 210 79 206 L75 188 Z"/>

      <!-- Flowing silk lower robes -->
      <path fill="${innerCol}" d="M42 118 L28 196 Q61 206 94 196 L80 118 Z"/>
      <path fill="${outerCol}" d="M42 118 L24 192 Q42 198 54 194 L59 124 Z"/>
      <path fill="${outerCol}" d="M80 118 L98 192 Q80 198 68 194 L63 124 Z"/>
      <!-- Embroidered lower hem trim -->
      <path fill="none" stroke="${trimCol}" stroke-width="2" d="M27 186 Q42 191 53 188 M95 186 Q80 191 69 188"/>

      <!-- Fluttering immortal sash / cloud ribbon (飘带) -->
      <path class="sash-flow" d="M36 86 Q10 110 14 148 Q18 168 32 162" fill="none" stroke="${trimCol}" stroke-width="3" stroke-linecap="round" opacity=".72"/>
      <path class="sash-flow" d="M86 86 Q112 110 108 148 Q104 168 90 162" fill="none" stroke="${trimCol}" stroke-width="3" stroke-linecap="round" opacity=".72"/>

      <!-- Upper torso, wide hanfu sleeves & crossed collar -->
      <path fill="${innerCol}" d="M44 66 Q61 61 78 66 L80 118 H42 Z"/>
      <!-- Left & right wide draping sleeves -->
      <path fill="${outerCol}" d="M44 66 L26 80 L14 128 Q28 138 40 124 L48 92 Z"/>
      <path fill="${outerCol}" d="M78 66 L96 80 L108 128 Q94 138 82 124 L74 92 Z"/>
      <path fill="none" stroke="${trimCol}" stroke-width="2.2" d="M16 123 Q28 132 39 120 M106 123 Q94 132 83 120"/>
      <!-- Graceful hands peeking from sleeves -->
      <ellipse cx="25" cy="130" rx="4.5" ry="5.5" fill="#fde3cc" stroke="#6c453c" stroke-width="1.3"/>
      <ellipse cx="97" cy="130" rx="4.5" ry="5.5" fill="#fde3cc" stroke="#6c453c" stroke-width="1.3"/>

      <!-- Crossed V-collar (交领右衽) -->
      <path fill="${outerCol}" d="M45 66 L64 102 L58 118 H42 Z" opacity=".95"/>
      <path fill="${outerCol}" d="M77 66 L58 102 L64 118 H80 Z" opacity=".88"/>
      <path fill="none" stroke="${trimCol}" stroke-width="2.6" d="M47 66 L65 100 M75 66 L60 93"/>

      <!-- Waist sash & carved Jade Pendant (玉佩) -->
      <rect x="41" y="109" width="40" height="10" rx="3" fill="#23172b" stroke="${trimCol}" stroke-width="1.5"/>
      <path d="M58 119 L55 156 L61 162 L67 156 L64 119 Z" fill="${trimCol}" opacity=".9"/>
      <ellipse cx="61" cy="128" rx="4.2" ry="6.2" fill="#7df5e6" stroke="#205b56" stroke-width="1.3"/>
      <path d="M61 134 V149" stroke="#d94452" stroke-width="2" stroke-linecap="round"/>
      ${outfit === 'cloak' ? `<path d="M38 69 Q61 82 84 69" fill="none" stroke="#ffd87a" stroke-width="2.6"/><circle cx="61" cy="76" r="3.6" fill="#e64c5e"/>` : ''}
    `;
  }

  // Slender neck & sculpted handsome Donghua face (丹凤眼 phoenix eyes!)
  let eyesSvg = `
    <!-- Refined sharp eyebrows -->
    <path d="M47 36 Q52 34 56 36.5 M66 36.5 Q70 34 75 36" fill="none" stroke="${hairCol}" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Elegant upturned phoenix eyes (丹凤眼) -->
    <path d="M47 41 Q52 38.5 56.5 41.2 Q52 43.2 47 41 Z" fill="#ffffff" stroke="#221726" stroke-width="1.2"/>
    <circle cx="52.3" cy="41.1" r="2.6" fill="${eyeCol}" stroke="none"/>
    <circle cx="51.4" cy="40.3" r="0.95" fill="#ffffff" stroke="none"/>
    <path d="M45.5 40.3 Q52 37.8 57.2 41.2" fill="none" stroke="#1e1524" stroke-width="2" stroke-linecap="round"/>

    <path d="M65.5 41.2 Q70 38.5 75 41 Q70 43.2 65.5 41.2 Z" fill="#ffffff" stroke="#221726" stroke-width="1.2"/>
    <circle cx="69.7" cy="41.1" r="2.6" fill="${eyeCol}" stroke="none"/>
    <circle cx="68.8" cy="40.3" r="0.95" fill="#ffffff" stroke="none"/>
    <path d="M64.8 41.2 Q70 37.8 76.5 40.3" fill="none" stroke="#1e1524" stroke-width="2" stroke-linecap="round"/>
  `;
  if (mood === 'cozy' || mood === 'tea' || seated) {
    // Serene slightly lowered reading gaze
    eyesSvg = `
      <path d="M47 36 Q52 34.5 56 36.5 M66 36.5 Q70 34.5 75 36" fill="none" stroke="${hairCol}" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M47 41.5 Q52 43.2 56.5 41.5 M65.5 41.5 Q70 43.2 75 41.5" fill="none" stroke="#1f1526" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="48" cy="45.5" rx="3.4" ry="1.6" fill="#ff9c94" opacity=".32" stroke="none"/>
      <ellipse cx="74" cy="45.5" rx="3.4" ry="1.6" fill="#ff9c94" opacity=".32" stroke="none"/>
    `;
  }
  const mouthSvg = (mood === 'sparkle' || mood === 'awe')
    ? `<path d="M57 52 Q61 55.2 65 52" fill="none" stroke="#8a4b45" stroke-width="1.6" stroke-linecap="round"/>`
    : `<path d="M57.5 52.5 Q61 54.4 64.5 52" fill="none" stroke="#8a4b45" stroke-width="1.5" stroke-linecap="round"/>`;

  // Hair crown / accessories
  let accSvg = '';
  if (acc === 'lotus') {
    accSvg = `
      <path d="M53 16 L56 7 L61 12 L66 7 L69 16 Z" fill="#f5ce74" stroke="#8c5a1f" stroke-width="1.3"/>
      <circle cx="61" cy="13" r="2.7" fill="#7df5e6" stroke="#21615c" stroke-width="1"/>
      <line x1="48" y1="13" x2="74" y2="13" stroke="#f5ce74" stroke-width="1.7" stroke-linecap="round"/>`;
  } else if (acc === 'star') {
    accSvg = `
      <line x1="46" y1="18" x2="77" y2="10" stroke="#f7d378" stroke-width="2" stroke-linecap="round"/>
      <circle cx="77" cy="10" r="3.2" fill="#ffe896" stroke="#a6681e" stroke-width="1"/>`;
  } else if (acc === 'glasses') {
    accSvg = `
      <g fill="rgba(255,255,255,0.16)" stroke="#d9a64c" stroke-width="1.6">
        <circle cx="52" cy="41.2" r="5.8"/><circle cx="70" cy="41.2" r="5.8"/><path d="M57.8 41.2h6.4" fill="none"/>
      </g>`;
  } else if (acc === 'ribbon') {
    accSvg = `<rect x="52" y="13" width="18" height="4.5" rx="2" fill="#d9384a" stroke="#7d1924" stroke-width="1"/>`;
  }

  const drinkSvg = (!opts.hideDrink && !seated && state.drink)
    ? `<text x="92" y="128" font-size="18" stroke="none">${state.drink.icon}</text>`
    : '';

  const vb = portrait ? '24 0 74 78' : seated ? '0 0 122 196' : '0 0 122 216';

  return `<svg${widthAttr} viewBox="${vb}" stroke="#2b1926" stroke-width="1.6" stroke-linejoin="round">
    ${swordBehind}
    ${ribbonBack}
    ${backHair}
    ${bodySvg}
    <!-- Neck & Sculpted Jawline -->
    <rect x="55" y="55" width="12" height="14" rx="4" fill="#f5d2b8" stroke="none"/>
    <path d="M44 33 C44 20 52 15 61 15 C70 15 78 20 78 33 C78 46 71 56 61 59 C51 56 44 46 44 33 Z" fill="#fde4ce" stroke="#7a5146" stroke-width="1.4"/>
    <!-- Subtle nose bridge & cheek tint -->
    <path d="M61 42 L60.2 47.2 L62 47.8" fill="none" stroke="#c99b84" stroke-width="1.2" stroke-linecap="round"/>
    ${mood === 'blush' ? `<ellipse cx="48" cy="46.5" rx="4" ry="1.8" fill="#ff8f8a" opacity=".6" stroke="none"/><ellipse cx="74" cy="46.5" rx="4" ry="1.8" fill="#ff8f8a" opacity=".6" stroke="none"/>` : ''}
    <!-- Hair bangs & graceful framing side locks (龙须刘海) -->
    <path fill="${hairCol}" d="M42 36 C41 16 51 11 61 11 C71 11 81 16 80 36 L77 27 Q71 33 65 24 L67 34 Q59 29 54 22 L53 33 Q47 28 44 36 Z"/>
    <path fill="${hairCol}" d="M43 32 Q37 54 42 74 Q45 60 46 44 Z M79 32 Q85 54 80 74 Q77 60 76 44 Z"/>
    <path d="M49 18 Q55 14 61 15 M67 16 Q72 17 75 21" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" stroke-linecap="round"/>
    <g class="chibi-eyes">${eyesSvg}</g>
    ${mouthSvg}
    ${accSvg}
    ${drinkSvg}
  </svg>`;
}

// Keep alias so any helper referencing buildChibiSvg renders our handsome MC cleanly
const buildChibiSvg = buildHeroSvg;

function avatar() {
  hero.innerHTML = buildHeroSvg({ seated: isSeated });
  hero.classList.toggle('seated', isSeated);
  const prof = $('#profile');
  if (prof) prof.innerHTML = buildHeroSvg({ portrait: true, hideDrink: true });
  hero.dataset.name = (state.drink ? state.drink.icon + ' ' : '') + state.name;
  updateStarsHud();
}

function isUnlocked(id, cost) {
  return !cost || state.unlocked.includes(id);
}

function getScholarRank() {
  const p = state.pagesRead || 0;
  if (p >= 60) return { title: 'Grand Immortal Archivist', cn: '仙阁大宗师' };
  if (p >= 30) return { title: 'Cloud Peak Sage', cn: '云巅真人' };
  if (p >= 12) return { title: 'Jade Pavilion Scholar', cn: '玉阁学士' };
  if (p >= 4)  return { title: 'Moonlit Disciple', cn: '月影弟子' };
  return { title: 'Wandering Scholar', cn: '游方书生' };
}

function selectOrUnlock(prop, id, cost, label) {
  if (!isUnlocked(id, cost)) {
    if ((state.stars || 0) < cost) {
      toast(`Need ${cost} ✦ Spirit Jade to unlock ${label}! Read scrolls or play courtyard games to earn more.`);
      return;
    }
    state.stars -= cost;
    state.unlocked.push(id);
    SoundFX.play('win');
    toast(`Unlocked ${label}!`);
  } else {
    SoundFX.play('tap');
  }
  state[prop] = id;
  save();
  avatar();
  customize();
}

function customize() {
  const rank = getScholarRank();
  const mkChoice = (list, prop) => list.map(it => {
    const owned = isUnlocked(it.id, it.cost);
    const active = state[prop] === it.id;
    const label = active ? '✓ ' + it.label : owned ? it.label : `🔒 ${it.label} (${it.cost}✦)`;
    return `<button type="button" class="choice-btn ${active ? 'active' : ''} ${owned ? '' : 'locked'}" onclick="selectOrUnlock('${prop}','${it.id}',${it.cost},'${escapeText(it.label)}')">${label}</button>`;
  }).join('');

  const mkSwatches = (colors, prop) => colors.map(c =>
    `<button type="button" class="swatch ${state[prop] === c ? 'active' : ''}" aria-label="${prop} ${c}" style="background:${c}" onclick="state.${prop}='${c}';updateName();customize()">${state[prop] === c ? '✓' : ''}</button>`
  ).join('');

  show(`
    <h2>Scholar Appearance · 衣冠阁</h2>
    <div class="creator-preview">
      ${buildHeroSvg({ width: 105 })}
      <div class="creator-name">
        <div class="rank-seal">${rank.cn} · ${rank.title}</div>
        <label>Courtesy Name (字)<br><input id="chibiName" maxlength="16" value="${escapeText(state.name)}" oninput="state.name=this.value.trim()||'Shen Qing';save();avatar()"></label>
        <p class="stars-pill">✦ ${state.stars || 0} Spirit Jade</p>
      </div>
    </div>
    <div class="creator-section">
      <h4>Immortal Robes & Attire</h4>
      <div class="choice-grid">${mkChoice(MC_OUTFITS, 'outfit')}</div>
      <div class="swatch-row">${mkSwatches(ROBE_COLORS, 'color')}</div>
    </div>
    <div class="creator-section">
      <h4>Hairstyle & Color</h4>
      <div class="choice-grid">${mkChoice(MC_HAIRS, 'hairStyle')}</div>
      <div class="swatch-row">${mkSwatches(HAIR_COLORS, 'hairColor')}</div>
    </div>
    <div class="creator-section">
      <h4>Phoenix Eyes & Relic / Crown</h4>
      <div class="swatch-row">${mkSwatches(EYE_COLORS, 'eyeColor')}</div>
      <div class="choice-grid" style="margin-top:8px">${mkChoice(MC_ACCESSORIES, 'accessory')}</div>
    </div>
    <div class="btn-bar">
      ${button('✨ Done', 'updateName();panel.close()', 'primary-btn')}
    </div>
  `);
}

function updateName() {
  const inp = $('#chibiName');
  if (inp) state.name = inp.value.trim() || 'Shen Qing';
  save();
  avatar();
}

// ==================== COVERS & BOOK HELPERS ====================
const icons = [
  'M2 5Q8 3 12 7Q16 3 22 5V20Q16 18 12 21Q8 18 2 20ZM12 7V21',
  'M3 8H17V14Q17 20 10 20Q3 20 3 14ZM17 9Q25 8 21 14L17 15M7 2V5M12 2V5',
  'M8 6H16Q21 5 22 17Q22 22 16 16H8Q2 22 2 17Q3 5 8 6ZM6 11H10M8 9V13M16 12H16.5M18 10H18.5'
];

function bookKey(i) {
  const b = books[i];
  if (!b) return String(i);
  return b.source || b[0];
}

function getSavedPage(i) {
  const k = bookKey(i);
  if (state.pages[k] != null) return state.pages[k];
  if (state.pages[i] != null) return state.pages[i];
  return 0;
}

function setSavedPage(i, p) {
  state.pages[bookKey(i)] = p;
  if (i < builtIn) state.pages[i] = p;
  state.lastBook = i;
  save();
}

function getBookWorld(i) {
  const b = books[i];
  if (!b) return 'xianxia';
  if (b.world) return b.world;
  if (typeof bookMeta !== 'undefined' && bookMeta[i]) return bookMeta[i].world;
  return 'xianxia';
}

function cover(i) {
  const b = books[i];
  if (!b) return '';
  if (i < 4) {
    return `<i class="cover" style="--x:${i % 2 * 100}%;--y:${i % 4 > 1 ? 100 : 0}%"></i>`;
  }
  const meta = (typeof bookMeta !== 'undefined' && bookMeta[i]) ? bookMeta[i] : null;
  const f = meta ? meta.floor : (typeof floorOf === 'function' ? floorOf(i) : -1);
  if (meta && f >= 6) {
    const bgImg = f === 6 ? 'floor_xianxia.jpg' : 'floor_wuxia.jpg';
    return `<i class="cover custom single-bg" style="--image:url(${bgImg});--spine:${meta.spine};--accent:${meta.accent}"><em>${b[1]}</em></i>`;
  }
  if (f >= 0 && f < 6 && typeof floorArt === 'function') {
    const shelfPos = meta ? meta.shelf * 36 + 14 : 50;
    return `<i class="cover custom" style="--image:url(${floorArt(f)});--line:${f % 3 * 50}%;--pos:${shelfPos}%"><em>${b[1]}</em></i>`;
  }
  return `<i class="cover custom single-bg" style="--image:url(bg_xianxia_mountains.jpg);--spine:#1e4d57;--accent:#a3fff0"><em>${b[1]}</em></i>`;
}

// ==================== MY BOOKS & READING JOURNAL ====================
let shelfFilter = 'all';

function shelf(filter = shelfFilter) {
  shelfFilter = filter;
  const items = books.map((b, i) => ({ b, i })).filter(({ b, i }) => {
    if (filter === 'custom') return !!b.custom;
    if (filter === 'reading') return getSavedPage(i) > 0 || state.lastBook === i;
    if (filter === 'finished') return state.finished.includes(bookKey(i));
    return true;
  });

  show(`
    <h2>My Library (${books.length})</h2>
    <div class="tabs">
      ${button('All (' + books.length + ')', "shelf('all')", filter === 'all' ? 'active' : '')}
      ${button('In Progress', "shelf('reading')", filter === 'reading' ? 'active' : '')}
      ${button('Finished', "shelf('finished')", filter === 'finished' ? 'active' : '')}
      ${button('TomatoMTL / Imported', "shelf('custom')", filter === 'custom' ? 'active' : '')}
    </div>
    <div class="btn-bar">
      <a class="ext-link primary-btn" href="https://tomatomtl.com/bookshelf" target="_blank" rel="noopener">🍅 My TomatoMTL Bookshelf ↗</a>
      ${button('➕ Add TomatoMTL Novel', "openExplore('tomato')")}
      ${button('📥 Import PDF/TXT/EPUB', "openExplore('import')")}
      ${button('📓 Journal (' + state.notes.length + ')', 'showJournal()')}
    </div>
    <div id="shelfList" class="book-list">
      ${items.length ? items.map(({ b, i }) => {
        const total = b.length - 2;
        const pg = getSavedPage(i);
        const meta = bookMeta[i];
        const done = state.finished.includes(bookKey(i));
        const hasZhTitle = typeof Translator !== 'undefined' && Translator.hasChinese(b[0]);
        return `<div class="book-row-wrap">
          <button type="button" class="row" onclick="enterBook(${i})">
            ${cover(i)}
            <span class="row-info">
              <b>${escapeText(b[0])}${meta?.cn ? ' · ' + meta.cn : ''}</b>
              ${hasZhTitle ? `<em class="en-sub" data-zh="${escapeText(b[0])}"></em>` : ''}
              <small>${done ? '✓ Finished · ' : ''}Page ${pg + 1} of ${total}${meta?.tagline ? ' — ' + escapeText(meta.tagline) : ''}</small>
            </span>
          </button>
          ${b.custom ? `<button type="button" class="del-btn" title="Remove book" onclick="deleteCustomBook(${i})">🗑</button>` : ''}
        </div>`;
      }).join('') : '<p class="muted">No books in this filter yet. Explore the 8 floors or add a novel from your TomatoMTL bookshelf!</p>'}
    </div>
  `);
  if (typeof Translator !== 'undefined') Translator.translateElements($('#shelfList'));
}

function showJournal() {
  show(`
    <h2>Reading Journal</h2>
    <p class="muted">Your saved quotes, chapter bookmarks, and reflections.</p>
    ${state.notes.length ? state.notes.slice().reverse().map((n, revIdx) => {
      const idx = state.notes.length - 1 - revIdx;
      return `<div class="note-card">
        <div class="note-head"><b>${escapeText(n.book)}</b><small>Page ${n.page + 1} · ${escapeText(n.date)}</small></div>
        <p>${escapeText(n.text)}</p>
        <div class="note-actions">
          ${n.bookIdx != null && books[n.bookIdx] ? button('Open page', `read(${n.bookIdx},${n.page})`) : ''}
          ${button('Delete', `state.notes.splice(${idx},1);save();showJournal()`)}
        </div>
      </div>`;
    }).join('') : '<p class="muted">No notes yet! Tap <b>🔖 Note</b> inside any book to jot down favorite lines or thoughts.</p>'}
    <div class="btn-bar">${button('← My Library', 'shelf()')}</div>
  `);
}

// ==================== ENTER BOOK PORTAL & LIVING BOOK READER ====================
function enterBook(i, page) {
  const b = books[i];
  if (!b) return;
  SoundFX.play('enter');
  if (state.calm) {
    read(i, page);
    return;
  }
  const portal = $('#portal');
  if (!portal) { read(i, page); return; }
  $('#portalIcon').textContent = b[1] || '📖';
  $('#portalTitle').textContent = 'Entering “' + b[0] + '”…';
  portal.classList.add('open');
  setTimeout(() => {
    read(i, page);
    setTimeout(() => portal.classList.remove('open'), 180);
  }, 400);
}

function read(i, p) {
  const b = books[i];
  if (!b) return;
  const n = b.length - 2;
  if (p == null) p = getSavedPage(i);
  p = Math.max(0, Math.min(n - 1, p));
  setSavedPage(i, p);

  const rk = bookKey(i) + '@' + p;
  if (!state.rewarded[rk]) {
    state.rewarded[rk] = 1;
    state.pagesRead = (state.pagesRead || 0) + 1;
    state.stars = (state.stars || 0) + 1;
    save();
    updateStarsHud();
  }
  if (p === n - 1 && !state.finished.includes(bookKey(i))) {
    state.finished.push(bookKey(i));
    save();
    awardStars(5, 'Finished “' + b[0] + '”!');
  }

  const pageText = b[p + 2] || '';
  const hasZh = typeof Translator !== 'undefined' && Translator.hasChinese(pageText);
  const cachedEn = hasZh ? Translator.getCached(bookKey(i), p) : null;
  const world = getBookWorld(i);
  const analysis = StoryFX.analyze(cachedEn ? (cachedEn + '\n' + pageText) : pageText, world);
  const meta = bookMeta[i];

  const readerCls = 'reader-dialog theme-' + (state.theme || 'day');
  panel.style.setProperty('--size', (state.size || 20) + 'px');

  const themeLabels = { day: '📜 Xuan Paper', sepia: '🏺 Ancient Scroll', night: '🌙 Night Ink' };
  const nextTheme = state.theme === 'day' ? 'sepia' : state.theme === 'sepia' ? 'night' : 'day';
  const pct = Math.round(((p + 1) / n) * 100);

  let chapters = b.chapters || null;
  if (!chapters && n > 2) {
    const auto = [];
    for (let k = 0; k < n; k++) {
      const firstLine = (b[k + 2] || '').split('\n')[0].trim();
      if (/^(Chapter\s+\d+|第.{1,8}[章回卷节])/i.test(firstLine)) {
        auto.push({ title: firstLine, page: k });
      }
    }
    if (auto.length >= 2) chapters = auto;
  }

  const stageHtml = state.hideScene ? `
    <div class="stage-collapsed">
      <span>${b[1]} World scene hidden</span>
      ${button('Show World ✨', `state.hideScene=false;save();read(${i},${p})`)}
    </div>` : `
    <div class="world-stage" title="Tap the scene to cast world magic!">
      <canvas id="worldCanvas"></canvas>
      <div class="stage-vignette"></div>
      <div class="stage-book-badge">${cover(i)}</div>
      <div id="storyPopups" class="story-popups"></div>
      <div class="reader-chibi mood-${analysis.primary.chibiMood}">
        <div class="thought-bubble">${escapeText(analysis.primary.thought)}</div>
        ${buildHeroSvg({ width: 82, seated: true, mood: analysis.primary.chibiMood })}
      </div>
      <div class="stage-tools">
        <button type="button" class="mini-pill" onclick="WorldStage.triggerBurst('${analysis.primary.effect}');SoundFX.play('popup')" title="Replay scene animation">✨ Magic</button>
        <button type="button" class="mini-pill" onclick="SoundFX.toggle();read(${i},${p})" title="Toggle gentle sounds">${state.sound ? '🔊' : '🔇'}</button>
        <button type="button" class="mini-pill" onclick="state.calm=!state.calm;save();read(${i},${p})" title="Toggle calm mode">${state.calm ? '🌿 Calm' : '🌠 Vivid'}</button>
        <button type="button" class="mini-pill" onclick="state.hideScene=true;save();read(${i},${p})" title="Hide scene">▴</button>
      </div>
      ${state.drink ? `<div class="drink-buff-tag">${state.drink.icon} ${escapeText(state.drink.buff)}</div>` : ''}
    </div>`;

  const attributionHtml = b.source?.includes('gutenberg.org')
    ? '<p class="muted">Project Gutenberg public-domain edition · reading offline inside Moonlit Stacks</p>'
    : '';

  const externalBarHtml = b.externalUrl ? `
    <div class="btn-bar tomato-reader-bar">
      <a class="ext-link primary-btn" href="${escapeText(b.externalUrl)}" target="_blank" rel="noopener">🍅 Open on TomatoMTL ↗</a>
      ${button('➕ Paste Chapter Here', `appendChapterModal(${i})`)}
    </div>` : '';

  const transBarHtml = hasZh ? `<div id="transBar" class="trans-bar">
    ${cachedEn ? `
      <span class="trans-label">🌐</span>
      ${button('English', `setTransView(${i},${p},'en')`, (state.transMode || 'en') === 'en' ? 'active' : '')}
      ${button('Bilingual 中/EN', `setTransView(${i},${p},'bi')`, state.transMode === 'bi' ? 'active' : '')}
      ${button('中文', `setTransView(${i},${p},'zh')`, state.transMode === 'zh' ? 'active' : '')}
    ` : button('🌐 Translate to English', `translateCurrentPage(${i},${p})`, 'primary-btn')}
    ${button(state.autoTranslate ? '⚡ Auto-EN: ON' : '⚡ Auto-EN: OFF', `toggleAutoTranslate(${i},${p})`, state.autoTranslate ? 'active' : '')}
    ${button('⚙️ LibreTranslate', `openTranslatorSettings(${i},${p})`)}
  </div>` : '';

  show(`
    ${stageHtml}
    <div class="reader-head">
      <h2>${escapeText(b[0])}</h2>
      ${typeof Translator !== 'undefined' && Translator.hasChinese(b[0]) ? `<div class="en-sub" data-zh="${escapeText(b[0])}" style="justify-content:center"></div>` : ''}
      ${meta?.cn ? `<div class="book-cn">${escapeText(meta.cn)}</div>` : ''}
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="reader-controls">
      ${button('A−', 'resizeText(-2)')}
      ${button('A+', 'resizeText(2)')}
      ${button(themeLabels[state.theme || 'day'], `state.theme='${nextTheme}';save();read(${i},${p})`)}
      ${chapters ? button('📑 Chapters', `openChapters(${i})`) : ''}
      ${button('🔖 Note', `addNoteModal(${i},${p})`)}
      ${button('📌 Shelf', `chooseShelfForBook(${i})`)}
    </div>
    ${transBarHtml}
    ${n > 5
      ? `<form id="jumpForm" class="jump-bar"><label>Page <input id="jumpPage" type="number" min="1" max="${n}" required value="${p + 1}"> of ${n}</label> <button class="mini-pill">Go</button></form>`
      : `<p class="page-counter">Page ${p + 1} of ${n}</p>`}
    <div class="story"></div>
    ${externalBarHtml}
    ${attributionHtml}
    <div id="readerNav">
      ${p > 0 ? button('‹ Prev', `SoundFX.play('page');read(${i},${p - 1})`) : ''}
      ${button('My Books', 'shelf()')}
      ${p < n - 1
        ? button('Next ›', `SoundFX.play('page');read(${i},${p + 1})`, 'primary-btn')
        : button('Finish ✓', 'panel.close()', 'primary-btn')}
    </div>
  `, readerCls);

  currentBookIdx = i;
  renderStoryText($('.story'), pageText, cachedEn);

  if (hasZh && !cachedEn && state.autoTranslate) {
    translateCurrentPage(i, p);
  }
  if (typeof Translator !== 'undefined' && Translator.hasChinese(b[0])) {
    Translator.translateElements($('.reader-head'));
  }

  if ($('#jumpForm')) {
    $('#jumpForm').onsubmit = e => {
      e.preventDefault();
      SoundFX.play('page');
      read(i, Number($('#jumpPage').value) - 1);
    };
  }

  if (!state.hideScene) {
    WorldStage.start($('#worldCanvas'), world, analysis.effects, state.drink);
    StoryFX.spawnPopups($('#storyPopups'), analysis);
  }
}

function renderStoryText(el, origText, enText) {
  if (!el) return;
  const mode = state.transMode || 'en';
  if (!enText || mode === 'zh') {
    el.className = 'story';
    el.textContent = origText;
    return;
  }
  if (mode === 'en') {
    el.className = 'story';
    el.textContent = enText;
    return;
  }
  const zhParas = origText.split(/\n+/).map(s => s.trim()).filter(Boolean);
  const enParas = enText.split(/\n+/).map(s => s.trim()).filter(Boolean);
  const maxLen = Math.max(zhParas.length, enParas.length);
  el.className = 'story bilingual';
  el.innerHTML = Array.from({ length: maxLen }, (_, idx) => `
    <div class="bi-pair">
      ${zhParas[idx] ? `<p class="bi-zh">${escapeText(zhParas[idx])}</p>` : ''}
      ${enParas[idx] ? `<p class="bi-en">${escapeText(enParas[idx])}</p>` : ''}
    </div>
  `).join('');
}

function setTransView(i, p, mode) {
  state.transMode = mode;
  save();
  SoundFX.play('tap');
  read(i, p);
}

function toggleAutoTranslate(i, p) {
  state.autoTranslate = !state.autoTranslate;
  if (state.autoTranslate && state.transMode === 'zh') state.transMode = 'en';
  save();
  SoundFX.play('tap');
  toast(state.autoTranslate ? 'Auto-Translate ON — Chinese pages translate automatically!' : 'Auto-Translate OFF');
  read(i, p);
}

async function translateCurrentPage(i, p) {
  const b = books[i];
  if (!b) return;
  const v = version;
  const bar = $('#transBar');
  const pageText = b[p + 2] || '';
  if (bar) bar.innerHTML = '<span class="trans-status">🌐 Translating to English…</span>';
  try {
    const res = await Translator.translatePage(bookKey(i), p, pageText, (done, total) => {
      if (v === version && $('#transBar')) {
        $('#transBar').innerHTML = `<span class="trans-status">🌐 Translating to English… (${done}/${total})</span>`;
      }
    });
    if (v !== version) return;
    if (state.transMode === 'zh') { state.transMode = 'en'; save(); }
    if (res?.engine && res.engine !== 'Cached') toast('Translated via ' + res.engine + '!');
    SoundFX.play('star');
    read(i, p);
  } catch (err) {
    if (v !== version) return;
    toast('Translation failed: ' + (err?.message || 'check LibreTranslate settings'));
    if ($('#transBar')) {
      $('#transBar').innerHTML = button('🌐 Retry Translation', `translateCurrentPage(${i},${p})`, 'primary-btn') +
        button('⚙️ LibreTranslate', `openTranslatorSettings(${i},${p})`);
    }
  }
}

function openChapters(i) {
  const b = books[i];
  if (!b) return;
  let chapters = b.chapters;
  if (!chapters) {
    chapters = [];
    for (let k = 0; k < b.length - 2; k++) {
      const firstLine = (b[k + 2] || '').split('\n')[0].trim();
      chapters.push({ title: firstLine.slice(0, 48) || ('Page ' + (k + 1)), page: k });
    }
  }
  show(`
    <h2>Chapters · ${escapeText(b[0])}</h2>
    <div class="btn-bar">
      ${button('← Back to reading', `read(${i})`)}
      ${typeof Translator !== 'undefined' && chapters.some(c => Translator.hasChinese(c.title)) ? button('🌐 Translate Chapters', 'Translator.translateElements($("#chapList"))', 'primary-btn') : ''}
    </div>
    <div id="chapList" class="book-list">
      ${chapters.map(c => `<button type="button" class="row" onclick="SoundFX.play('page');read(${i},${c.page})">
        <span><b>${escapeText(c.title)}</b>${typeof Translator !== 'undefined' && Translator.hasChinese(c.title) ? `<em class="en-sub" data-zh="${escapeText(c.title)}"></em>` : ''}<br><small>Page ${c.page + 1}</small></span>
      </button>`).join('')}
    </div>
  `);
  if (typeof Translator !== 'undefined') Translator.translateElements($('#chapList'));
}

function addNoteModal(i, p) {
  const b = books[i];
  show(`
    <h2>Save a Reading Note</h2>
    <p class="muted">${escapeText(b[0])} · Page ${p + 1}</p>
    <textarea id="noteText" rows="4" placeholder="Write a favorite quote, character thought, or bookmark note…"></textarea>
    <div class="btn-bar">
      ${button('Cancel', `read(${i},${p})`)}
      ${button('🔖 Save Note', `saveNoteNow(${i},${p})`, 'primary-btn')}
    </div>
  `);
}

function saveNoteNow(i, p) {
  const txt = ($('#noteText')?.value || '').trim() || ('Bookmarked Page ' + (p + 1));
  state.notes.push({
    book: books[i][0],
    bookIdx: i,
    page: p,
    text: txt,
    date: new Date().toLocaleDateString()
  });
  save();
  toast('Saved to Reading Journal!');
  read(i, p);
}

function pinBookToSlot(i, sl, label) {
  state.pins[bookKey(i)] = sl;
  save();
  toast('Placed on ' + label + '!');
  read(i);
}

function chooseShelfForBook(i) {
  const b = books[i];
  show(`
    <h2>Place “${escapeText(b[0])}” on a Shelf</h2>
    <p class="muted">Pick any floor bookcase to display this book in your library!</p>
    <div class="book-list">
      ${genres.map((g, fi) =>
        g[3].map((shelfName, si) => {
          const sl = fi * 3 + si;
          const pinned = state.pins[bookKey(i)] === sl;
          const lbl = `F${fi + 1} · ${shelfName}`;
          return `<button type="button" class="row ${pinned ? 'active' : ''}" onclick="pinBookToSlot(${i},${sl},'${escapeText(lbl).replace(/'/g, "\\'")}')">
            <span>${pinned ? '✓ ' : ''}F${fi + 1} · ${escapeText(g[0])} — <b>${escapeText(shelfName)}</b></span>
          </button>`;
        }).join('')
      ).join('')}
    </div>
    <div class="btn-bar">${button('← Back to book', `read(${i})`)}</div>
  `);
}

function resizeText(d) {
  state.size = Math.min(34, Math.max(15, (state.size || 20) + d));
  save();
  panel.style.setProperty('--size', state.size + 'px');
}

window.addEventListener('keydown', e => {
  if (!panel.open || currentBookIdx == null) return;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
  const b = books[currentBookIdx];
  if (!b) return;
  const p = getSavedPage(currentBookIdx);
  if (e.key === 'ArrowRight' && p < b.length - 3) {
    e.preventDefault(); SoundFX.play('page'); read(currentBookIdx, p + 1);
  } else if (e.key === 'ArrowLeft' && p > 0) {
    e.preventDefault(); SoundFX.play('page'); read(currentBookIdx, p - 1);
  }
});

// ==================== ANCIENT MOONLIT TEA HOUSE (月影茶楼) ====================
const CAFE_MENU = [
  { icon: '🍵', name: 'Longjing Dragon Well Tea',  buff: 'Mountain Tea Mist in Scroll', desc: 'Spring West Lake tea steeped in heated mountain snow.' },
  { icon: '🌸', name: 'Peach Blossom Wine',        buff: 'Drifting Blossom Aura',       desc: 'Fragrant sweet orchard brew sealed beneath peach roots.' },
  { icon: '🌼', name: 'Imperial Osmanthus Cake',   buff: 'Golden Palace Aroma',         desc: 'Translucent palace sweet steamed with golden osmanthus.' },
  { icon: '🥮', name: 'Mid-Autumn Lotus Mooncake', buff: 'Lantern Festival Warmth',     desc: 'Flaky gilded crust filled with warm sweet lotus paste.' },
  { icon: '🫖', name: 'Aged Yunnan Pu-erh',        buff: 'Serene Scholar Focus',        desc: 'Deep amber tea poured from a seasoned clay pot.' },
  { icon: '🍐', name: 'Stewed Snow Pear Soup',     buff: 'Quiet Evening Comfort',       desc: 'Warm crystal-sugar snow pear with silver ear & jujube.' }
];

function cafeCounter() {
  show(`
    <h2>Moonlit Tea House · 月影茶楼</h2>
    <p class="muted">“Greetings, Young Master ${escapeText(state.name)}. Which fine tea or imperial pastry shall be brought to your reading table?”</p>
    <div class="menu-grid">
      ${CAFE_MENU.map((m, idx) => `
        <button type="button" class="menu-card ${state.drink?.name === m.name ? 'active' : ''}" onclick="serve(${idx})">
          <span class="mc-icon">${m.icon}</span>
          <div><b>${m.name}</b><small>${m.desc}</small><em>✨ ${m.buff}</em></div>
        </button>
      `).join('')}
    </div>
    ${state.drink ? `<div class="btn-bar">${button('Set down tea tray', 'state.drink=null;save();avatar();panel.close()')}</div>` : ''}
  `);
}

function serve(idx) {
  const m = CAFE_MENU[idx];
  state.drink = { icon: m.icon, name: m.name, buff: m.buff };
  save();
  SoundFX.play('tea');
  avatar();
  panel.close();
  sayBubble(`${m.icon} Fine ${m.name}!`);
  $('#tip').textContent = `${m.icon} Enjoying ${m.name} — take a seat at any carved reading table!`;
}

function cafeTable() {
  const lastIdx = books[state.lastBook] ? state.lastBook : 18;
  const lb = books[lastIdx];
  show(`
    <h2>Moon-Gate Tea Table · 临窗茶座</h2>
    <p class="muted">Seated beside the carved moon window with warm tea, curling incense, and an open scroll.</p>
    <div class="btn-bar">
      ${button(`📖 Continue “${escapeText(lb[0])}”`, `enterBook(${lastIdx})`, 'primary-btn')}
      ${button('📚 Choose from Bookcase', 'shelf()')}
      ${button(`🪶 Ink Journal (${state.notes.length})`, 'showJournal()')}
      ${button('🚶 Rise from Seat', 'standUp();panel.close()')}
    </div>
  `);
}

const FORTUNES = [
  { slip: '上上签 · Supreme Omen', zh: '云开见月明', en: 'When clouds part, the bright moon shines — a joyful twist awaits your next scroll.', floor: 6 },
  { slip: '吉签 · Warm Hearth', zh: '家和万事兴', en: 'Kindness gathers the fiercest protectors around a warm courtyard table.', floor: 0 },
  { slip: '灵签 · Lantern Light', zh: '一灯能除千年暗', en: 'Even a single gentle lantern dispels a thousand years of shadow.', floor: 1 },
  { slip: '雅签 · Palace Blooms', zh: '春风十里桃花香', en: 'Warm pastries and sharp wit outshine every imperial court intrigue.', floor: 2 },
  { slip: '奇签 · Starry Gate', zh: '柳暗花明又一村', en: 'Beyond every trial lies a hidden realm waiting to welcome you.', floor: 3 },
  { slip: '缘签 · Red Thread', zh: '千里姻缘一线牵', en: 'Letters sent across snow and rain always find their destined hands.', floor: 4 },
  { slip: '仙签 · Forest Song', zh: '万物有灵皆可爱', en: 'Even the smallest kingdom and gentlest dragon hold quiet magic.', floor: 5 },
  { slip: '侠签 · Bamboo Wind', zh: '竹杖芒鞋轻胜马', en: 'A calm heart and a hot bowl of noodles triumph over ten thousand blades.', floor: 7 }
];

function cafeFortune() {
  const f = FORTUNES[Math.floor(Math.random() * FORTUNES.length)];
  const floorBooks = books.map((b, i) => ({ b, i })).filter(({ i }) => bookMeta[i]?.floor === f.floor);
  const pick = floorBooks[Math.floor(Math.random() * floorBooks.length)] || { b: books[18], i: 18 };
  const todayKey = 'fortune-' + new Date().toISOString().slice(0, 10);
  let bonusMsg = '';
  if (!state.rewarded[todayKey]) {
    state.rewarded[todayKey] = 1;
    awardStars(3, 'Daily Bamboo Divination!');
    bonusMsg = '<p class="stars-pill">✦ Daily Blessing: +3 Spirit Jade!</p>';
  }
  SoundFX.play('bell');
  show(`
    <h2>Bamboo Divination Slip · 灵签求卦</h2>
    <div class="fortune-slip">
      <div class="fs-rank">${f.slip}</div>
      <div class="fs-zh">「${f.zh}」</div>
      <p>${f.en}</p>
      ${bonusMsg}
    </div>
    <p class="muted">Destined scroll from <b>F${f.floor + 1} · ${genres[f.floor][0]}</b>:</p>
    <div class="btn-bar">
      ${button(`📖 Unfurl “${escapeText(pick.b[0])}”`, `enterBook(${pick.i})`, 'primary-btn')}
      ${button(`🚪 Ascend to Floor ${f.floor + 1}`, `jump(${f.floor})`)}
      ${button('🎋 Draw Another Slip', 'cafeFortune()')}
    </div>
  `);
}

// ==================== ANCIENT SCHOLAR'S COURTYARD (琴棋游园) ====================
function pairs(cols = 4, rows = 2) {
  const total = cols * rows;
  const pool = ['🐉', '🏮', '🌸', '⚔️', '🦊', '🍵', '🌙', '🎋', '🪷', '🍑', '🏯', '🎐'];
  const chosen = pool.slice(0, total / 2);
  const deck = [...chosen, ...chosen];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  let first = null, lock = false, hits = 0, moves = 0;
  const starReward = total === 8 ? 4 : total === 12 ? 7 : 12;

  show(`
    <h2>Jade Seal & Tile Match · 墨印配对</h2>
    <div class="tabs">
      ${button('Novice (4×2)', 'pairs(4,2)', total === 8 ? 'active' : '')}
      ${button('Scholar (4×3)', 'pairs(4,3)', total === 12 ? 'active' : '')}
      ${button('Master (4×4)', 'pairs(4,4)', total === 16 ? 'active' : '')}
    </div>
    <div class="grid" style="grid-template-columns:repeat(${cols},1fr)">${deck.map(() => '<button type="button" class="pair-card">印</button>').join('')}</div>
    <p id="moves" class="muted">Turn two jade tiles to match ancient emblems · Reward: +${starReward} ✦</p>
    <div class="btn-bar">${button('🔀 Reshuffle Tiles', `pairs(${cols},${rows})`)}</div>
  `);

  const msg = $('#moves');
  document.querySelectorAll('.grid button').forEach((b, i) => {
    b.onclick = () => {
      if (lock || b.textContent !== '印') return;
      SoundFX.play('tap');
      b.textContent = deck[i];
      b.classList.add('flipped');
      if (!first) { first = b; return; }
      moves++;
      const prev = first; first = null;
      if (prev.textContent === deck[i]) {
        hits++;
        prev.classList.add('matched'); b.classList.add('matched');
        SoundFX.play('star');
      } else {
        lock = true;
        setTimeout(() => {
          prev.textContent = b.textContent = '印';
          prev.classList.remove('flipped'); b.classList.remove('flipped');
          lock = false;
        }, 700);
      }
      if (hits === total / 2) {
        msg.textContent = `✨ All ${hits} jade pairs matched in ${moves} turns!`;
        awardStars(starReward, 'Jade Tile Match Victory!');
        SoundFX.play('win');
      } else {
        msg.textContent = `${hits}/${total / 2} pairs matched · ${moves} turns`;
      }
    };
  });
}

function playLanternCatch() {
  show(`
    <h2>Lantern Festival Catch · 元宵接灯</h2>
    <p class="muted">Glide across the moonlit terrace (drag/tap or Arrow/A-D keys) to gather 🏮 🪷 ⭐ and evade mischievous 👻!</p>
    <div id="lanternHud" class="stars-pill">Score: 0 • Time: 30s</div>
    <canvas id="lanternCanvas" class="arcade-canvas"></canvas>
    <p class="muted">Highest Festival Score: ${state.highScore || 0}</p>
    <div id="lanternResult"></div>
    <div class="btn-bar">${button('↻ Play Again', 'playLanternCatch()')}</div>
  `);
  lanternCleanup = LanternCatch.launch($('#lanternCanvas'), $('#lanternHud'), (score, stars) => {
    if (score > (state.highScore || 0)) {
      state.highScore = score;
      save();
    }
    awardStars(stars, `Lantern Festival (${score} pts)`);
    SoundFX.play('win');
    const res = $('#lanternResult');
    if (res) {
      res.innerHTML = `<div class="fortune-slip"><b>Lantern Festival Complete · Score: ${score}</b><p>You earned <b>+${stars} ✦ Spirit Jade</b>! (Record: ${state.highScore})</p></div>`;
    }
  });
}

const NOVEL_QUIZ = [
  { q: 'In Chinese webnovels, what does “快穿” (Quick Transmigration) mean?', opts: ['Journeying across multiple story realms to fulfill fates', 'Brewing tea under a waterfall', 'Flying on a sword across one mountain'], a: 0, note: 'Visit Floor 4 · Celestial Realms & Second Lives!' },
  { q: 'What does “团宠” (Group Pet) describe?', opts: ['A mystical jade incense burner', 'A cherished soul doted on by the entire clan or sect', 'A tournament of spirit beasts'], a: 1, note: 'Visit Floor 1 · Group Pet for warm clan stories!' },
  { q: 'In Journey to the West, what is Sun Wukong’s legendary weapon?', opts: ['Jade Lotus Fan', 'Ruyi Jingu Bang (compliant golden staff)', 'Nine-Heavens Frost Blade'], a: 1, note: 'Read “The Stone Monkey’s Peach Banquet” on Floor 8!' },
  { q: 'What is “仙侠” (Xianxia) mainly about?', opts: ['Merchant guild bookkeeping', 'Immortal cultivation, spirit Qi, pill furnaces & flying swords', 'Sea voyages across western oceans'], a: 1, note: 'Ascend to Floor 7 · Xianxia & Cultivation!' },
  { q: 'What is “无限流” (Infinite Flow) in Chinese fiction?', opts: ['An endless waterfall in a bamboo grove', 'Travelers surviving mysterious supernatural realms & rules', 'An imperial feast lasting seven nights'], a: 1, note: 'Read “Night Train No. 44” on Floor 2!' },
  { q: 'In Wuxia (武侠) tales, what is the “江湖” (Jianghu)?', opts: ['The imperial palace kitchen', 'The martial world of bamboo inns, sects & wandering swordsmen', 'A celestial palace above the clouds'], a: 1, note: 'Visit Floor 8 · Wuxia & Jianghu for inn duels!' },
  { q: 'What happens during a “天劫” (Heavenly Tribulation) in cultivation legends?', opts: ['Cultivators brave heavenly lightning to ascend to a higher realm', 'Everyone gathers for an afternoon tea ceremony', 'The sect holds a lantern painting contest'], a: 0, note: 'Watch heavenly lightning flash inside our Living Scroll Reader!' }
];

let quizDeck = [], quizPos = 0, quizScore = 0;

function playQuiz() {
  quizDeck = [...NOVEL_QUIZ].sort(() => Math.random() - 0.5).slice(0, 5);
  quizPos = 0; quizScore = 0;
  renderQuizQ();
}

function renderQuizQ() {
  if (quizPos >= quizDeck.length) {
    const stars = Math.max(2, quizScore * 2);
    awardStars(stars, `Lantern Riddles (${quizScore}/${quizDeck.length})`);
    SoundFX.play('win');
    show(`
      <h2>Lantern Riddles Complete · 灯谜雅集</h2>
      <div class="fortune-slip">
        <div class="fs-zh">${quizScore} / ${quizDeck.length} Answered!</div>
        <p>You earned <b>+${stars} ✦ Spirit Jade</b>!</p>
      </div>
      <div class="btn-bar">${button('Another Round', 'playQuiz()', 'primary-btn')}${button('Close', 'panel.close()')}</div>
    `);
    return;
  }
  const item = quizDeck[quizPos];
  show(`
    <h2>Lantern Riddles · 灯谜 (${quizPos + 1}/${quizDeck.length})</h2>
    <p class="quiz-q">${escapeText(item.q)}</p>
    <div class="book-list">
      ${item.opts.map((opt, idx) => `<button type="button" class="row" onclick="answerQuiz(${idx})"><span>${escapeText(opt)}</span></button>`).join('')}
    </div>
    <div id="quizFeedback"></div>
  `);
}

function answerQuiz(choice) {
  const item = quizDeck[quizPos];
  const right = choice === item.a;
  if (right) { quizScore++; SoundFX.play('star'); } else SoundFX.play('bonk');
  quizPos++;
  show(`
    <h2>${right ? '✨ Brilliant Insight!' : '☽ Well Attempted!'}</h2>
    <div class="fortune-slip">
      <p><b>${escapeText(item.opts[item.a])}</b></p>
      <p class="muted">${escapeText(item.note)}</p>
    </div>
    <div class="btn-bar">${button(quizPos < quizDeck.length ? 'Next Riddle →' : 'View Reward ✦', 'renderQuizQ()', 'primary-btn')}</div>
  `);
}

function scholarWardrobe() {
  const rank = getScholarRank();
  const milestones = [
    { icon: '📜', title: 'Pages Read', val: state.pagesRead || 0 },
    { icon: '🏆', title: 'Scrolls Finished', val: state.finished.length },
    { icon: '🏮', title: 'Lantern Record', val: state.highScore || 0 },
    { icon: '✦',  title: 'Spirit Jade', val: state.stars || 0 }
  ];
  show(`
    <h2>Scholar’s Pavilion · 衣冠阁</h2>
    <div class="rank-seal">${rank.cn} · ${rank.title}</div>
    <p class="muted">“Greetings, ${escapeText(state.name)}. Spend Spirit Jade to unlock Obsidian Sovereign robes, Swordsman Braids, Golden Hairpins & Gold Spectacles.”</p>
    <div class="stats-grid">
      ${milestones.map(m => `<div class="stat-box"><span>${m.icon}</span><b>${m.val}</b><small>${m.title}</small></div>`).join('')}
    </div>
    <div class="btn-bar">
      ${button('✨ Robes & Hairstyles', 'customize()', 'primary-btn')}
      ${button('🏮 Lantern Festival', 'playLanternCatch()')}
      ${button('🀄 Jade Tile Match', 'pairs(4,2)')}
      ${button('🪶 Lantern Riddles', 'playQuiz()')}
    </div>
  `);
}
const teddyWardrobe = scholarWardrobe;

let bubbleTimer;
function sayBubble(text) {
  let b = hero.querySelector('.speech');
  if (!b) {
    b = document.createElement('div');
    b.className = 'speech';
    hero.appendChild(b);
  }
  b.textContent = text;
  b.classList.add('show');
  clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => b.classList.remove('show'), 2800);
}

const cafe = cafeCounter;

if (location.protocol === 'https:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(console.warn);
}
