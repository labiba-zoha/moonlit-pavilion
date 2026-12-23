// Moonlit Pavilion · Owner-Only Admin Signup (SHA-256) & Custom Floor Architect
// Only a single Pavilion Master account can be registered (one-time signup).
// Signed-in Admin can create, edit, and delete new walkable genre floors—including custom uploaded floor images.

let adminLoggedIn = false;
const customBgCache = new Map(); // floorId -> objectURL or dataURL

// IndexedDB helper for storing custom floor background images (in same moon-books DB via version 2 upgrade or localStorage fallback)
async function sha256Hex(str) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(str);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(hash)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback deterministic hash if SubtleCrypto unavailable on non-localhost HTTP
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'fnv-' + (h >>> 0).toString(16).padStart(8, '0');
}

function makeSalt() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const a = new Uint8Array(12);
    crypto.getRandomValues(a);
    return [...a].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const ADMIN_BG_PRESETS = [
  { id: 'bg_xianxia_mountains.jpg', label: 'Xianxia Cloud Peaks Pavilion', single: true },
  { id: 'floor_xianxia.jpg',        label: 'Jade Sword Cultivation Hall',  single: true },
  { id: 'floor_wuxia.jpg',          label: 'Crimson Bamboo Wuxia Hall',    single: true },
  { id: 'bg_ancient_teahouse.jpg',  label: 'Moonlit Ancient Tea House',    single: true },
  { id: 'bg_ancient_courtyard.jpg', label: 'Scholar’s Moonlit Courtyard',  single: true },
  { id: 'library.png',              label: 'Grand Moonlit Atrium',         single: true }
];

const ADMIN_AMBIENCE_OPTS = [
  { id: 'f6', label: 'Jade Spirit Qi (仙气)' },
  { id: 'f2', label: 'Drifting Peach Petals (桃花)' },
  { id: 'f1', label: 'Lantern Spirit Wisps (幽火)' },
  { id: 'f7', label: 'Bamboo Leaves & Embers (竹叶)' },
  { id: 'f3', label: 'Celestial Starlight (星光)' },
  { id: 'f5', label: 'Emerald Forest Fireflies (萤火)' },
  { id: 'atrium', label: 'Golden Dust Motes (金尘)' }
];

function getCustomFloors() {
  if (!Array.isArray(state.customFloors)) state.customFloors = [];
  return state.customFloors;
}

function syncCustomFloorsIntoGenres() {
  // Base 8 built-in floors always stay at indices 0..7
  genres.length = Math.min(genres.length, 8);
  for (const cf of getCustomFloors()) {
    genres.push([
      cf.name,
      cf.sub || 'Custom Pavilion Hall',
      [[], [], []],
      cf.shelves && cf.shelves.length === 3 ? cf.shelves : ['West Shelf', 'Center Shelf', 'East Shelf'],
      cf.cn || '秘阁',
      cf // metadata object at index 5 marks custom floor!
    ]);
  }
}

function updateAdminHud() {
  const btn = $('#adminBtn');
  if (!btn) return;
  if (adminLoggedIn) {
    btn.textContent = '👑 Master';
    btn.classList.add('active');
    btn.title = 'Signed in as Pavilion Master (Admin)';
  } else {
    btn.textContent = state.admin ? '🗝 Master' : '👑 Admin';
    btn.classList.remove('active');
    btn.title = state.admin ? 'Pavilion Master Sign In' : 'Claim Owner Admin Account (One-Time)';
  }
}

function openAdminPanel() {
  if (!state.admin) {
    showAdminSignup();
  } else if (!adminLoggedIn) {
    showAdminLogin();
  } else {
    showAdminDashboard();
  }
}

function showAdminSignup() {
  show(`
    <h2>👑 Claim Pavilion Master · 阁主登基</h2>
    <div class="fortune-slip">
      <div class="fs-rank">One-Time Owner Registration</div>
      <p style="margin:6px 0 0">Only <b>one</b> Owner Admin account can be created. Once registered, signup is permanently closed and only you can sign in to build new floors.</p>
    </div>
    <form id="adminSignupForm" class="paste-studio">
      <div class="form-grid">
        <label style="font:600 14px Georgia,serif">Owner Admin Name
          <input id="admUser" required minlength="2" maxlength="24" placeholder="e.g. Master Shen" value="${escapeText(state.name)}" style="width:100%;margin-top:4px">
        </label>
        <label style="font:600 14px Georgia,serif">Master Passphrase (min 4 characters)
          <input id="admPass1" type="password" required minlength="4" placeholder="Choose a secret passphrase" style="width:100%;margin-top:4px">
        </label>
        <label style="font:600 14px Georgia,serif">Confirm Passphrase
          <input id="admPass2" type="password" required minlength="4" placeholder="Re-enter passphrase" style="width:100%;margin-top:4px">
        </label>
      </div>
      <div id="admErr" class="muted" style="color:#a3242e"></div>
      <div class="btn-bar">
        <button type="submit" class="primary-btn">👑 Claim Owner Admin & Sign Up</button>
      </div>
    </form>
  `);
  $('#adminSignupForm').onsubmit = async e => {
    e.preventDefault();
    const user = $('#admUser').value.trim();
    const p1 = $('#admPass1').value;
    const p2 = $('#admPass2').value;
    const err = $('#admErr');
    if (user.length < 2) { err.textContent = 'Please enter an admin name (2+ chars).'; return; }
    if (p1.length < 4) { err.textContent = 'Passphrase must be at least 4 characters.'; return; }
    if (p1 !== p2) { err.textContent = 'Passphrases do not match.'; return; }
    const salt = makeSalt();
    const hash = await sha256Hex(salt + ':' + user.toLowerCase() + ':' + p1);
    state.admin = { user, salt, hash, createdAt: new Date().toISOString() };
    save();
    adminLoggedIn = true;
    updateAdminHud();
    SoundFX.play('win');
    toast(`Welcome, Pavilion Master ${user}! Owner signup is now locked.`);
    showAdminDashboard();
  };
}

function showAdminLogin() {
  show(`
    <h2>🗝 Pavilion Master Sign In · 阁主令</h2>
    <p class="muted">Owner signup is locked to <b>${escapeText(state.admin.user)}</b>. Enter your Master Passphrase to unlock Floor Creation.</p>
    <form id="adminLoginForm" class="paste-studio">
      <div class="form-grid">
        <label style="font:600 14px Georgia,serif">Owner Admin Name
          <input id="admLoginUser" required value="${escapeText(state.admin.user)}" style="width:100%;margin-top:4px">
        </label>
        <label style="font:600 14px Georgia,serif">Master Passphrase
          <input id="admLoginPass" type="password" required placeholder="Enter your secret passphrase" style="width:100%;margin-top:4px">
        </label>
      </div>
      <div id="admErr" class="muted" style="color:#a3242e"></div>
      <div class="btn-bar">
        <button type="submit" class="primary-btn">🗝 Unlock Master Controls</button>
      </div>
    </form>
  `);
  $('#adminLoginForm').onsubmit = async e => {
    e.preventDefault();
    const user = $('#admLoginUser').value.trim();
    const pass = $('#admLoginPass').value;
    const hash = await sha256Hex(state.admin.salt + ':' + user.toLowerCase() + ':' + pass);
    if (hash !== state.admin.hash) {
      SoundFX.play('bonk');
      $('#admErr').textContent = 'Incorrect admin name or passphrase.';
      return;
    }
    adminLoggedIn = true;
    updateAdminHud();
    SoundFX.play('star');
    toast('Signed in as Pavilion Master!');
    showAdminDashboard();
  };
}

function adminSignOut() {
  adminLoggedIn = false;
  updateAdminHud();
  panel.close();
  toast('Signed out of Pavilion Master mode.');
}

function showAdminDashboard() {
  if (!adminLoggedIn) { openAdminPanel(); return; }
  const custom = getCustomFloors();
  show(`
    <h2>👑 Pavilion Master Hall · 阁主殿</h2>
    <div class="rank-seal">Owner Admin: ${escapeText(state.admin.user)} · Signup Locked</div>
    <p class="muted">Create new walkable ancient floors with custom bookcases, ambience, and backgrounds—only accessible while signed in as Master.</p>
    <div class="btn-bar">
      ${button('➕ Build New Floor', 'openFloorEditor()', 'primary-btn')}
      ${button('🏯 Ascend Pavilion', 'elevator()')}
      ${button('🚪 Sign Out', 'adminSignOut()')}
    </div>
    <p class="section-label">Your Custom Floors (${custom.length})</p>
    <div class="book-list">
      ${custom.length ? custom.map((cf, idx) => `
        <div class="book-row-wrap">
          <button type="button" class="row" onclick="jump(${8 + idx})">
            <span class="row-info">
              <b>Tier ${9 + idx} · ${escapeText(cf.name)} (${escapeText(cf.cn || '秘阁')})</b>
              <small>${escapeText(cf.sub || '')} · Shelves: ${cf.shelves.map(escapeText).join(' / ')}</small>
            </span>
          </button>
          <button type="button" class="del-btn" style="background:#3d2432;border-color:#e5b869" title="Edit floor" onclick="openFloorEditor(${idx})">✏️</button>
          <button type="button" class="del-btn" title="Delete floor" onclick="deleteCustomFloor(${idx})">🗑</button>
        </div>
      `).join('') : '<p class="muted">No custom floors built yet. Tap <b>➕ Build New Floor</b> above to construct Tier 9!</p>'}
    </div>
  `);
}

let pendingFloorBgDataUrl = null;

function openFloorEditor(editIdx = null) {
  if (!adminLoggedIn) { openAdminPanel(); return; }
  const editing = editIdx != null ? getCustomFloors()[editIdx] : null;
  pendingFloorBgDataUrl = editing?.customBg || null;
  const presetVal = editing?.bgPreset || ADMIN_BG_PRESETS[0].id;
  const ambVal = editing?.ambience || 'f6';

  show(`
    <h2>${editing ? '✏️ Edit Floor' : '➕ Construct New Floor'} · 建阁</h2>
    <form id="floorEditorForm" class="paste-studio">
      <div class="form-grid">
        <div class="form-row">
          <label style="flex:2 1 200px;font:600 14px Georgia,serif">Floor Name
            <input id="flName" required maxlength="32" value="${escapeText(editing?.name || '')}" placeholder="e.g. Demon Realm Archive" style="width:100%;margin-top:4px">
          </label>
          <label style="flex:1 1 120px;font:600 14px Georgia,serif">Chinese Plaque
            <input id="flCn" maxlength="10" value="${escapeText(editing?.cn || '秘阁')}" placeholder="e.g. 魔界书阁" style="width:100%;margin-top:4px">
          </label>
        </div>
        <label style="font:600 14px Georgia,serif">Description / Subtitle
          <input id="flSub" maxlength="70" value="${escapeText(editing?.sub || '')}" placeholder="e.g. Forbidden scrolls, spirit beasts & ancient legends" style="width:100%;margin-top:4px">
        </label>
        <div class="form-row">
          <label style="flex:1 1 130px;font:600 13.5px Georgia,serif">West Bookcase
            <input id="flS0" required maxlength="22" value="${escapeText(editing?.shelves?.[0] || 'West Scrolls')}" style="width:100%;margin-top:4px">
          </label>
          <label style="flex:1 1 130px;font:600 13.5px Georgia,serif">Center Bookcase
            <input id="flS1" required maxlength="22" value="${escapeText(editing?.shelves?.[1] || 'Imperial Tomes')}" style="width:100%;margin-top:4px">
          </label>
          <label style="flex:1 1 130px;font:600 13.5px Georgia,serif">East Bookcase
            <input id="flS2" required maxlength="22" value="${escapeText(editing?.shelves?.[2] || 'Hidden Chronicles')}" style="width:100%;margin-top:4px">
          </label>
        </div>
        <div class="form-row">
          <label style="flex:1 1 180px;font:600 14px Georgia,serif">Preset Background
            <select id="flBg" style="width:100%;margin-top:4px">
              ${ADMIN_BG_PRESETS.map(p => `<option value="${p.id}">${p.label}</option>`).join('')}
            </select>
          </label>
          <label style="flex:1 1 160px;font:600 14px Georgia,serif">Ambient Particles
            <select id="flAmb" style="width:100%;margin-top:4px">
              ${ADMIN_AMBIENCE_OPTS.map(a => `<option value="${a.id}">${a.label}</option>`).join('')}
            </select>
          </label>
        </div>
        <div>
          <label class="file-pick-label" for="flImgUpload">🖼 Upload Custom Background Image (optional JPG/PNG/WebP)</label>
          <input id="flImgUpload" type="file" accept="image/*" style="display:none">
          <div id="flBgPreview" class="muted" style="margin-top:6px">${pendingFloorBgDataUrl ? '✓ Custom image attached' : 'Using selected ancient preset artwork'}</div>
        </div>
      </div>
      <div class="btn-bar">
        ${button('Cancel', 'showAdminDashboard()')}
        <button type="submit" class="primary-btn">${editing ? '✓ Save Floor Changes' : '🏯 Construct & Visit Floor'}</button>
      </div>
    </form>
  `);

  $('#flBg').value = presetVal;
  $('#flAmb').value = ambVal;

  $('#flImgUpload').onchange = e => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 4 * 1024 * 1024) {
      $('#flBgPreview').textContent = 'Image is larger than 4 MB — please pick a smaller JPG/PNG.';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      pendingFloorBgDataUrl = reader.result;
      $('#flBgPreview').textContent = '✓ Custom image loaded: ' + f.name;
    };
    reader.readAsDataURL(f);
  };

  $('#floorEditorForm').onsubmit = e => {
    e.preventDefault();
    const cf = {
      id: editing?.id || ('cf-' + Date.now()),
      name: $('#flName').value.trim() || 'Secret Pavilion',
      cn: $('#flCn').value.trim() || '秘阁',
      sub: $('#flSub').value.trim() || 'Custom Pavilion Hall',
      shelves: [
        $('#flS0').value.trim() || 'West Shelf',
        $('#flS1').value.trim() || 'Center Shelf',
        $('#flS2').value.trim() || 'East Shelf'
      ],
      bgPreset: $('#flBg').value,
      customBg: pendingFloorBgDataUrl || null,
      ambience: $('#flAmb').value
    };
    const list = getCustomFloors();
    let targetFloorIdx;
    if (editIdx != null) {
      list[editIdx] = cf;
      targetFloorIdx = 8 + editIdx;
    } else {
      list.push(cf);
      targetFloorIdx = 8 + list.length - 1;
    }
    save();
    syncCustomFloorsIntoGenres();
    SoundFX.play('win');
    toast(`${editing ? 'Updated' : 'Constructed'} Tier ${targetFloorIdx + 1} · ${cf.name}!`);
    jump(targetFloorIdx);
  };
}

function deleteCustomFloor(idx) {
  if (!adminLoggedIn) return;
  const list = getCustomFloors();
  const removed = list[idx];
  if (!removed) return;
  list.splice(idx, 1);
  save();
  syncCustomFloorsIntoGenres();
  if (floor >= genres.length) {
    floor = state.floor = -1;
    save();
    go(0);
  }
  toast('Removed floor: ' + removed.name);
  showAdminDashboard();
}
