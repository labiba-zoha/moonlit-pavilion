// Moonlit Stacks · TomatoMTL Bookshelf Hub, Project Gutenberg, Local .txt/.epub Importer & IndexedDB Persistence
// (Translation engine lives in translator.js)

// ==================== INDEXEDDB OFFLINE PERSISTENCE ====================
const db = new Promise((resolve, reject) => {
  const r = indexedDB.open('moon-books', 1);
  r.onupgradeneeded = () => {
    if (!r.result.objectStoreNames.contains('texts')) r.result.createObjectStore('texts');
  };
  r.onsuccess = () => resolve(r.result);
  r.onerror = () => reject(r.error);
});

let customKeyCounter = Date.now();

async function keep(b, opts = {}) {
  const existingIdx = books.findIndex(x => x.custom && x[0] === b[0] && (x.source === b.source || (!x.source && !b.source)));
  b.custom = true;
  if (opts.world) b.world = opts.world;
  if (opts.chapters) b.chapters = opts.chapters;
  if (opts.externalUrl) b.externalUrl = opts.externalUrl;
  let idx;
  if (existingIdx >= 0) {
    b.dbKey = books[existingIdx].dbKey || ('bk-' + (++customKeyCounter));
    books[existingIdx] = b;
    idx = existingIdx;
  } else {
    b.dbKey = 'bk-' + (++customKeyCounter);
    idx = books.length;
    books.push(b);
  }
  if (opts.pinSlot != null) {
    state.pins[keyOf(idx)] = opts.pinSlot;
    save();
  }
  if (!opts.silent) read(idx, 0);
  try {
    const tx = (await db).transaction('texts', 'readwrite');
    tx.objectStore('texts').put({
      pages: [...b],
      source: b.source || null,
      world: b.world || null,
      chapters: b.chapters || null,
      externalUrl: b.externalUrl || null
    }, b.dbKey);
    tx.onabort = () => toast('Storage full — book kept for this session only.');
  } catch {
    toast('Book loaded for this session (local IndexedDB unavailable).');
  }
  return idx;
}

async function deleteCustomBook(i) {
  const b = books[i];
  if (!b || !b.custom) return;
  const k = keyOf(i);
  delete state.pins[k];
  delete state.pages[k];
  delete state.pages[i];
  save();
  if (b.dbKey != null) {
    try {
      const tx = (await db).transaction('texts', 'readwrite');
      tx.objectStore('texts').delete(b.dbKey);
    } catch {}
  }
  books.splice(i, 1);
  shelf();
  toast('Removed from device.');
}

db.then(d => {
  const store = d.transaction('texts').objectStore('texts');
  const req = store.openCursor();
  req.onsuccess = e => {
    const cur = e.target.result;
    if (!cur) return;
    const v = cur.value;
    if (v && Array.isArray(v.pages) && v.pages.length >= 3) {
      const b = Object.assign([...v.pages], {
        source: v.source || null,
        world: v.world || null,
        chapters: v.chapters || null,
        externalUrl: v.externalUrl || null,
        custom: true,
        dbKey: cur.key
      });
      if (!books.some(x => x.custom && x[0] === b[0] && x.source === b.source)) {
        books.push(b);
      }
    }
    cur.continue();
  };
}).catch(() => {});

// ==================== SMART PAGINATION & CHAPTER SPLITTING ====================
function guessWorldFromText(title, text) {
  const sample = (title + ' ' + text.slice(0, 1200));
  if (/仙|修真|剑|炼丹|飞升|道长|仙侠|宗门|cultivat|immortal|sect/i.test(sample)) return 'xianxia';
  if (/武侠|江湖|大侠|少林|武林|客栈|剑法|wuxia|martial/i.test(sample)) return 'wuxia';
  if (/鬼|狐|聊斋|灵异|恐怖|阴间|幽灵|ghost|haunt|spirit|horror/i.test(sample)) return 'horror';
  if (/皇|宫|妃|王爷|红楼|三国|朝堂|emperor|palace|prince/i.test(sample)) return 'palace';
  if (/系统|快穿|宿主|星际|机甲|system|galaxy|starship|transmigrat/i.test(sample)) return 'transmigration';
  if (/爱|情|恋|甜|桃花|伞|romance|love|heart/i.test(sample)) return 'romance';
  if (/龙|魔法|精灵|山海|神话|dragon|magic|forest|kingdom/i.test(sample)) return 'fantasy';
  return 'xianxia';
}

function guessIconForWorld(w) {
  return ({
    xianxia: '⚔️', wuxia: '🎋', horror: '🏮', palace: '🌸',
    transmigration: '🌀', romance: '🌙', fantasy: '🐉', cozy: '🍃'
  })[w] || '📖';
}

function splitBook(title, text, source, extraOpts = {}) {
  text = String(text || '').replace(/\r\n/g, '\n').trim();
  if (!text) throw Error('No text');
  const world = extraOpts.world || guessWorldFromText(title, text);
  const icon = extraOpts.icon || guessIconForWorld(world);
  const b = [title, icon];
  const chapters = [];

  const headingRe = /^(?:第[一二三四五六七八九十百千万零两〇0-9]{1,8}[章回卷节话集部].{0,36}|Chapter\s+[0-9IVXLC]+.{0,40}|CHAPTER\s+[0-9IVXLC]+.{0,40}|卷[一二三四五六七八九十百0-9]+.{0,24})$/gm;
  const matches = [...text.matchAll(headingRe)];

  function paginateChunk(chunk, chapterTitle) {
    let s = chunk.trim();
    if (!s) return;
    const startPage = b.length - 2;
    if (chapterTitle) chapters.push({ title: chapterTitle.trim(), page: startPage });
    while (s.length > 1350) {
      let k = Math.max(...['\n\n', '\n', '。', '！', '？', '. ', ' '].map(x => s.lastIndexOf(x, 1349))) + 1;
      if (k < 650) k = 1350;
      if (/[\uD800-\uDBFF]/.test(s[k - 1])) k++;
      b.push(s.slice(0, k).trim());
      s = s.slice(k).trim();
    }
    if (s) b.push(s);
  }

  if (matches.length >= 2) {
    if (matches[0].index > 80) paginateChunk(text.slice(0, matches[0].index), 'Prologue / Intro');
    for (let i = 0; i < matches.length; i++) {
      const start = matches[i].index;
      const end = i + 1 < matches.length ? matches[i + 1].index : text.length;
      paginateChunk(text.slice(start, end), matches[i][0]);
    }
  } else {
    paginateChunk(text, null);
  }

  if (b.length < 3) throw Error('Empty text');
  b.source = source || null;
  return keep(b, { ...extraOpts, world, chapters: chapters.length > 1 ? chapters : null });
}

function decodeSmartBytes(buf, preferZh = false) {
  const u8 = new Uint8Array(buf);
  if (u8.length >= 2 && u8[0] === 0xFF && u8[1] === 0xFE) return new TextDecoder('utf-16le').decode(u8);
  if (u8.length >= 2 && u8[0] === 0xFE && u8[1] === 0xFF) return new TextDecoder('utf-16be').decode(u8);
  const utf8 = new TextDecoder('utf-8').decode(u8);
  if (!utf8.includes('\uFFFD')) return utf8;
  try {
    const gb = new TextDecoder('gb18030').decode(u8);
    const badUtf = (utf8.match(/\uFFFD/g) || []).length;
    const badGb = (gb.match(/\uFFFD/g) || []).length;
    if (preferZh || badGb < badUtf) return gb;
  } catch {}
  try { return new TextDecoder('windows-1252').decode(u8); } catch { return utf8; }
}

// ==================== LIGHTWEIGHT IN-BROWSER EPUB IMPORTER ====================
async function extractZipEntries(arrayBuffer) {
  const view = new DataView(arrayBuffer);
  const bytes = new Uint8Array(arrayBuffer);
  let eocd = -1;
  for (let i = Math.max(0, bytes.length - 65557); i <= bytes.length - 22; i++) {
    if (view.getUint32(i, true) === 0x06054b50) eocd = i;
  }
  if (eocd < 0) throw Error('Not a valid EPUB/ZIP archive');
  const cdSize = view.getUint32(eocd + 12, true);
  const cdOffset = view.getUint32(eocd + 16, true);
  const entries = new Map();
  let pos = cdOffset;
  const end = cdOffset + cdSize;
  const td = new TextDecoder('utf-8');
  while (pos < end && pos + 46 <= bytes.length) {
    if (view.getUint32(pos, true) !== 0x02014b50) break;
    const method = view.getUint16(pos + 10, true);
    const compSize = view.getUint32(pos + 20, true);
    const nameLen = view.getUint16(pos + 28, true);
    const extraLen = view.getUint16(pos + 30, true);
    const commentLen = view.getUint16(pos + 32, true);
    const localOffset = view.getUint32(pos + 42, true);
    const name = td.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
    entries.set(name, { method, compSize, localOffset });
    pos += 46 + nameLen + extraLen + commentLen;
  }
  async function readEntry(name) {
    const e = entries.get(name);
    if (!e) return null;
    const lp = e.localOffset;
    const fnLen = view.getUint16(lp + 26, true);
    const exLen = view.getUint16(lp + 28, true);
    const dataStart = lp + 30 + fnLen + exLen;
    const slice = bytes.subarray(dataStart, dataStart + e.compSize);
    if (e.method === 0) return slice.buffer.slice(slice.byteOffset, slice.byteOffset + slice.byteLength);
    if (e.method === 8 && typeof DecompressionStream !== 'undefined') {
      const ds = new DecompressionStream('deflate-raw');
      const stream = new Blob([slice]).stream().pipeThrough(ds);
      return await new Response(stream).arrayBuffer();
    }
    throw Error('Unsupported EPUB compression');
  }
  return { entries, readEntry };
}

async function parseEpubFile(file) {
  const buf = await file.arrayBuffer();
  const { entries, readEntry } = await extractZipEntries(buf);
  const entryKeys = [...entries.keys()];
  function resolveZipName(path) {
    const clean = decodeURIComponent(String(path || '').split('#')[0]).replace(/^\.\//, '').replace(/\\/g, '/');
    if (entries.has(clean)) return clean;
    const lower = clean.toLowerCase();
    return entryKeys.find(k => k.toLowerCase() === lower) || null;
  }
  async function readLoose(path) {
    const k = resolveZipName(path);
    return k ? await readEntry(k) : null;
  }

  const parser = new DOMParser();
  const containerBuf = await readLoose('META-INF/container.xml');
  if (!containerBuf) throw Error('Missing META-INF/container.xml');
  const containerDoc = parser.parseFromString(decodeSmartBytes(containerBuf), 'application/xml');
  const rootEl = containerDoc.getElementsByTagNameNS('*', 'rootfile')[0] || containerDoc.querySelector('rootfile');
  const opfPath = rootEl?.getAttribute('full-path');
  if (!opfPath) throw Error('Missing OPF path in EPUB');
  const opfDir = opfPath.includes('/') ? opfPath.slice(0, opfPath.lastIndexOf('/') + 1) : '';
  const opfBuf = await readLoose(opfPath);
  if (!opfBuf) throw Error('Missing OPF file in EPUB');
  const opfDoc = parser.parseFromString(decodeSmartBytes(opfBuf), 'application/xml');

  const titleEl = opfDoc.getElementsByTagNameNS('*', 'title')[0] || opfDoc.querySelector('title');
  const bookTitle = titleEl?.textContent?.trim() || file.name.replace(/\.epub$/i, '');
  const manifest = {};
  const itemEls = [...opfDoc.getElementsByTagNameNS('*', 'item')];
  for (const it of itemEls) {
    const id = it.getAttribute('id'), href = it.getAttribute('href');
    if (id && href) manifest[id] = href;
  }
  const spineRefs = [...opfDoc.getElementsByTagNameNS('*', 'itemref')]
    .map(ref => manifest[ref.getAttribute('idref')])
    .filter(Boolean);

  // Fallback if spine was empty: take all xhtml/html entries in order
  const hrefs = spineRefs.length
    ? spineRefs
    : entryKeys.filter(k => /\.(x?html?|xml)$/i.test(k) && !/container\.xml|toc\.ncx|\.opf$/i.test(k));

  const chunks = [];
  for (const href of hrefs.slice(0, 220)) {
    const cleanHref = decodeURIComponent(href.split('#')[0]).replace(/^\.\//, '');
    const joined = (opfDir + cleanHref).replace(/[^/]+\/\.\.\//g, '');
    const itemBuf = await readLoose(joined) || await readLoose(cleanHref);
    if (!itemBuf) continue;
    const html = decodeSmartBytes(itemBuf);
    const doc = parser.parseFromString(html, 'text/html');
    doc.querySelectorAll('script,style').forEach(el => el.remove());
    const blocks = [...doc.querySelectorAll('h1,h2,h3,p,div')].filter(el => !el.querySelector('p,div,h1,h2,h3'));
    const txt = (blocks.length ? blocks.map(el => el.textContent.trim()).filter(Boolean).join('\n\n') : (doc.body?.textContent || '').trim());
    if (txt.length > 12) chunks.push(txt);
  }
  const fullText = chunks.join('\n\n');
  if (fullText.length < 20) throw Error('No readable text found in EPUB');
  return { title: bookTitle, text: fullText };
}

// ==================== LAZY PDF.JS EXTRACTOR (ENGLISH & CHINESE CJK PDFs) ====================
let pdfJsPromise = null;
function loadPdfJs() {
  if (typeof window !== 'undefined' && window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfJsPromise) return pdfJsPromise;
  const cdns = [
    ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'],
    ['https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js', 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js']
  ];
  pdfJsPromise = (async () => {
    for (const [src, workerSrc] of cdns) {
      try {
        await new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = src;
          s.async = true;
          s.onload = resolve;
          s.onerror = () => reject(Error('Failed to load ' + src));
          document.head.appendChild(s);
        });
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = workerSrc;
          return window.pdfjsLib;
        }
      } catch {}
    }
    pdfJsPromise = null;
    throw Error('Could not load PDF reader library (check your internet connection).');
  })();
  return pdfJsPromise;
}

async function parsePdfFile(file, onProgress) {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(await file.arrayBuffer());
  const baseOpts = {
    data,
    cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
    cMapPacked: true,
    useSystemFonts: true
  };
  let pdf;
  try {
    pdf = await pdfjs.getDocument(baseOpts).promise;
  } catch {
    // Fallback without web worker if cross-origin worker is blocked
    pdf = await pdfjs.getDocument({ ...baseOpts, disableWorker: true }).promise;
  }

  let title = file.name.replace(/\.pdf$/i, '');
  try {
    const meta = await pdf.getMetadata();
    const t = meta?.info?.Title?.trim();
    if (t && t.length >= 2 && !/^microsoft word|^untitled/i.test(t)) title = t;
  } catch {}

  const totalPages = Math.min(pdf.numPages, 600);
  const pageTexts = [];
  for (let p = 1; p <= totalPages; p++) {
    if (onProgress && (p === 1 || p % 4 === 0 || p === totalPages)) {
      onProgress(p, totalPages);
    }
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    let lines = [], curLine = '', lastY = null, lastH = 12;
    for (const it of tc.items) {
      const str = it.str || '';
      if (!str && !it.hasEOL) continue;
      const y = it.transform ? it.transform[5] : lastY;
      const h = (it.height && it.height > 2) ? it.height : lastH;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > Math.max(5, lastH * 0.65)) {
        if (curLine.trim()) lines.push(curLine.trim());
        if (Math.abs(y - lastY) > Math.max(16, lastH * 1.65)) lines.push('');
        curLine = str;
      } else {
        if (curLine && str && /[A-Za-z0-9.,;:!?)]$/.test(curLine) && /^[A-Za-z0-9(]/.test(str)) {
          curLine += ' ' + str;
        } else {
          curLine += str;
        }
      }
      if (it.hasEOL) {
        if (curLine.trim()) lines.push(curLine.trim());
        curLine = '';
      }
      if (y !== null) lastY = y;
      lastH = h;
    }
    if (curLine.trim()) lines.push(curLine.trim());
    const cleaned = lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    if (cleaned) pageTexts.push(cleaned);
  }
  const fullText = pageTexts.join('\n\n').trim();
  if (fullText.length < 20) {
    throw Error('No selectable text found (this PDF may be scanned images).');
  }
  return { title, text: fullText };
}

async function handleImportedFile(f, pinFloorIdx = null) {
  if (!f) return;
  const statusEl = $('#importStatus');
  if (statusEl) statusEl.textContent = '📖 Reading ' + f.name + '…';
  toast('Opening ' + f.name + '…');
  try {
    const pinSlot = (pinFloorIdx !== null && pinFloorIdx !== '' && !Number.isNaN(Number(pinFloorIdx)))
      ? Number(pinFloorIdx) * 3
      : null;
    const lower = f.name.toLowerCase();
    if (lower.endsWith('.pdf') || f.type === 'application/pdf') {
      const { title, text } = await parsePdfFile(f, (cur, tot) => {
        if (statusEl) statusEl.textContent = `📄 Extracting PDF text… page ${cur} of ${tot}`;
      });
      await splitBook(title, text, null, { pinSlot });
      toast('Imported PDF: ' + title);
    } else if (lower.endsWith('.epub')) {
      const { title, text } = await parseEpubFile(f);
      await splitBook(title, text, null, { pinSlot });
      toast('Imported EPUB: ' + title);
    } else if (lower.endsWith('.html') || lower.endsWith('.htm')) {
      const buf = await f.arrayBuffer();
      const raw = decodeSmartBytes(buf, true);
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      doc.querySelectorAll('script,style').forEach(el => el.remove());
      const text = (doc.body?.innerText || doc.body?.textContent || '').trim();
      const title = doc.title?.trim() || f.name.replace(/\.html?$/i, '');
      await splitBook(title, text, null, { pinSlot });
      toast('Imported HTML: ' + title);
    } else {
      const buf = await f.arrayBuffer();
      const text = decodeSmartBytes(buf, true);
      const title = f.name.replace(/\.(txt|md|text)$/i, '');
      await splitBook(title, text, null, { pinSlot });
      toast('Imported: ' + title);
    }
  } catch (err) {
    const msg = 'Could not import ' + f.name + ' (' + (err.message || 'unsupported format') + '). Try a text-based .pdf, UTF-8/GBK .txt, .md, .html, or DRM-free .epub file.';
    if (statusEl) statusEl.innerHTML = `<span style="color:#a3242e">${escapeText(msg)}</span>`;
    toast('Import failed: ' + (err.message || 'unsupported format'));
  }
}

if ($('#file')) {
  $('#file').onchange = async e => {
    const f = e.target.files?.[0];
    e.target.value = '';
    await handleImportedFile(f, null);
  };
}

// ==================== CLEAN EXPLORE HUB (TOMATOMTL · GUTENBERG · IMPORT) ====================
let exploreTab = 'tomato'; // 'tomato' | 'gutenberg' | 'import'
let term = '', language = '';

function openExplore(tab = exploreTab) {
  exploreTab = tab;
  if (tab === 'gutenberg') {
    gutenberg(1);
  } else if (tab === 'import') {
    showImportPanel();
  } else if (tab === 'translator') {
    openTranslatorSettings(null, 0);
  } else {
    showTomatoHub();
  }
}

function exploreTabsHtml(active) {
  return `<div class="tabs">
    ${button('🍅 TomatoMTL', "openExplore('tomato')", active === 'tomato' ? 'active' : '')}
    ${button('🌍 Gutenberg', "openExplore('gutenberg')", active === 'gutenberg' ? 'active' : '')}
    ${button('📥 Import PDF/TXT/EPUB', "openExplore('import')", active === 'import' ? 'active' : '')}
    ${button('🌐 LibreTranslate', "openExplore('translator')", active === 'translator' ? 'active' : '')}
  </div>`;
}

function result(parent, title, fn, sub = '') {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'row';
  const zhTag = typeof Translator !== 'undefined' && Translator.hasChinese(title)
    ? `<em class="en-sub" data-zh="${escapeText(title)}"></em>`
    : '';
  const subZhTag = typeof Translator !== 'undefined' && Translator.hasChinese(sub)
    ? `<em class="en-sub" data-zh="${escapeText(sub)}"></em>`
    : '';
  el.innerHTML = '<span><b>' + escapeText(title) + '</b>' + zhTag + (sub ? '<br><small>' + escapeText(sub) + '</small>' + subZhTag : '') + '</span>';
  el.onclick = fn;
  parent.append(el);
}

function showTomatoHub() {
  const floorOpts = genres.map((g, idx) => `<option value="${idx}">F${idx + 1} · ${escapeText(g[0])} (${g[4]})</option>`).join('');
  const tomatoBooks = books.map((b, i) => ({ b, i })).filter(({ b }) => b.externalUrl?.includes('tomatomtl.com'));

  show(`
    <h2>🍅 My TomatoMTL Bookshelf</h2>
    ${exploreTabsHtml('tomato')}
    <div class="tomato-card">
      <div class="tc-head">
        <span style="font-size:38px">🍅</span>
        <div>
          <b>TomatoMTL Bookshelf</b>
          <p class="muted" style="margin:4px 0 0">Open your personal TomatoMTL bookshelf directly below, or add any of your TomatoMTL novels onto your Moonlit Stacks floors—and paste chapters to read inside the animated Living Book Reader with our built-in English Translator!</p>
        </div>
      </div>
      <div class="btn-bar">
        <a class="ext-link primary-btn" href="https://tomatomtl.com/bookshelf" target="_blank" rel="noopener">🍅 Open My TomatoMTL Bookshelf ↗</a>
        <a class="ext-link" href="https://tomatomtl.com/" target="_blank" rel="noopener">📚 Browse TomatoMTL ↗</a>
      </div>
    </div>

    ${tomatoBooks.length ? `
      <p class="section-label">Your TomatoMTL Novels on Shelves (${tomatoBooks.length})</p>
      <div class="book-list">
        ${tomatoBooks.map(({ b, i }) => `<button type="button" class="row" onclick="enterBook(${i})">
          ${cover(i)}
          <span class="row-info"><b>${escapeText(b[0])}</b><small>${b.length - 2} page(s) · Saved on your shelf</small></span>
        </button>`).join('')}
      </div>
    ` : ''}

    <div class="paste-studio">
      <h4>✨ Add a TomatoMTL Novel to Your Library Shelf</h4>
      <p class="muted">Choose a floor and cover icon, paste Chapter 1 if you'd like to read inside Moonlit Stacks right away, or save it as a quick-launch shelf book!</p>
      <div class="form-grid">
        <input id="pasteTitle" placeholder="Novel Title (e.g. Quick Transmigration: Spoiling the Villain)" style="width:100%">
        <input id="pasteUrl" placeholder="TomatoMTL Novel or Bookshelf Link" value="https://tomatomtl.com/bookshelf" style="width:100%">
        <div class="form-row">
          <select id="pasteFloor" aria-label="Choose floor">${floorOpts}</select>
          <select id="pasteIcon" aria-label="Choose icon">
            <option value="⚔️">⚔️ Xianxia</option>
            <option value="🍅">🍅 Tomato</option>
            <option value="🏮">🏮 Horror/Ghost</option>
            <option value="🌸">🌸 Palace/Romance</option>
            <option value="🌀">🌀 Quick Transmigration</option>
            <option value="🌙">🌙 Danmei</option>
            <option value="🥟">🥟 Group Pet</option>
            <option value="🐉">🐉 Fantasy</option>
            <option value="🎋">🎋 Wuxia</option>
          </select>
        </div>
      </div>
      <textarea id="pasteBody" rows="4" placeholder="(Optional) Paste Chapter 1 text here to read inside Moonlit Stacks with Living Book animations—or leave empty to add as a quick-launch TomatoMTL shelf book!"></textarea>
      <div class="btn-bar">
        <label class="inline-check"><input type="checkbox" id="pasteAutoEn" checked> 🌐 Auto-translate Chinese to English</label>
        ${button('✨ Add to Library & Shelf', 'importPastedNovel()', 'primary-btn')}
      </div>
    </div>
  `);
}

const FLOOR_WORLDS = ['cozy', 'horror', 'palace', 'transmigration', 'romance', 'fantasy', 'xianxia', 'wuxia'];

async function importPastedNovel() {
  const title = ($('#pasteTitle')?.value || '').trim();
  const txt = ($('#pasteBody')?.value || '').trim();
  const rawUrl = ($('#pasteUrl')?.value || '').trim();
  const floorIdx = Math.max(0, Math.min(genres.length - 1, Number($('#pasteFloor')?.value || 0)));
  const icon = $('#pasteIcon')?.value || '⚔️';
  const extUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : 'https://tomatomtl.com/bookshelf';
  const world = FLOOR_WORLDS[floorIdx] || 'xianxia';
  const pinSlot = floorIdx * 3;

  if (!title && txt.length < 20) {
    toast('Enter a novel title (or paste chapter text) first!');
    return;
  }
  const finalTitle = title || ('TomatoMTL Story · ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  if (txt.length >= 20) {
    if ($('#pasteAutoEn')?.checked && Translator.hasChinese(txt)) {
      state.autoTranslate = true;
      state.transMode = 'en';
      save();
    }
    await splitBook(finalTitle, txt, null, { world, icon, pinSlot, externalUrl: extUrl });
    toast(`Added “${finalTitle}” to Floor ${floorIdx + 1}!`);
  } else {
    const placeholder = `🍅 Saved from TomatoMTL Bookshelf\n\nThis novel is now placed on Floor ${floorIdx + 1} · ${genres[floorIdx][0]}!\n\nTap “Open on TomatoMTL ↗” below to jump straight to your bookshelf/chapter, or tap “➕ Paste Chapter Here” anytime to read inside Moonlit Stacks with Living Book animations & our English Translator.`;
    const b = [finalTitle, icon, placeholder];
    await keep(b, { world, pinSlot, externalUrl: extUrl });
    toast(`Placed “${finalTitle}” on Floor ${floorIdx + 1}!`);
  }
}

async function appendChapterModal(i) {
  const b = books[i];
  if (!b) return;
  show(`
    <h2>➕ Add Chapter to “${escapeText(b[0])}”</h2>
    <p class="muted">Paste the next chapter from TomatoMTL (English or Chinese) to read inside the Living Book Reader!</p>
    <input id="appendChTitle" placeholder="Chapter heading (optional, e.g. Chapter 2)" style="width:100%;margin-bottom:8px">
    <textarea id="appendChBody" rows="6" placeholder="Paste chapter text here…"></textarea>
    <div class="btn-bar">
      ${button('Cancel', `read(${i})`)}
      ${button('✨ Save & Read Chapter', `saveAppendedChapter(${i})`, 'primary-btn')}
    </div>
  `);
}

async function saveAppendedChapter(i) {
  const b = books[i];
  if (!b) return;
  const chTitle = ($('#appendChTitle')?.value || '').trim();
  const raw = ($('#appendChBody')?.value || '').trim();
  if (raw.length < 15) { toast('Paste chapter text first!'); return; }
  const combined = (chTitle ? chTitle + '\n\n' : '') + raw;
  const isPlaceholder = b.length === 3 && String(b[2] || '').startsWith('🍅 Saved from TomatoMTL Bookshelf');
  const startPage = isPlaceholder ? 0 : (b.length - 2);
  if (isPlaceholder) b.splice(2, 1);

  let s = combined.replace(/\r\n/g, '\n').trim();
  while (s.length > 1350) {
    let k = Math.max(...['\n\n', '\n', '。', '！', '？', '. ', ' '].map(x => s.lastIndexOf(x, 1349))) + 1;
    if (k < 650) k = 1350;
    if (/[\uD800-\uDBFF]/.test(s[k - 1])) k++;
    b.push(s.slice(0, k).trim());
    s = s.slice(k).trim();
  }
  if (s) b.push(s);
  if (chTitle) {
    b.chapters = Array.isArray(b.chapters) ? b.chapters : [];
    b.chapters.push({ title: chTitle, page: startPage });
  }
  await keep(b, {
    world: b.world,
    externalUrl: b.externalUrl,
    chapters: b.chapters,
    silent: true
  });
  toast('Chapter added to “' + b[0] + '”!');
  read(i, startPage);
}

function showImportPanel() {
  const floorOpts = `<option value="">Keep in Bookcase only (pin later)</option>` +
    genres.map((g, idx) => `<option value="${idx}">Place on Tier ${idx + 1} · ${escapeText(g[0])} (${g[4]})</option>`).join('');
  show(`
    <h2>Import Scrolls & Novels · 纳卷入阁</h2>
    ${exploreTabsHtml('import')}
    <div id="dropZone" class="import-box">
      <p style="font-size:38px;margin:4px 0">📜</p>
      <p>Choose or <b>drag & drop</b> any <b>.pdf</b>, <b>.txt</b> (UTF-8 or Chinese GBK/GB18030), <b>.epub</b>, <b>.md</b>, or <b>.html</b> novel file!</p>
      <p class="muted">Chapters like <code>第1章</code>, <code>第一回</code>, or <code>Chapter 1</code> are auto-split into a Table of Contents, saved offline, and work with LibreTranslate & Living Scroll animations.</p>
      <div style="margin:10px auto;max-width:360px">
        <select id="importFloor" aria-label="Optional floor placement" style="width:100%">${floorOpts}</select>
      </div>
      <label class="file-pick-label primary-btn" for="dialogFileInput">📂 Choose .pdf / .epub / .txt File</label>
      <input id="dialogFileInput" type="file" accept=".pdf,.txt,.epub,.md,.html,.htm,application/pdf,text/plain,application/epub+zip" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
      <div id="importStatus" class="muted" style="margin-top:10px"></div>
    </div>
  `);
  const inp = $('#dialogFileInput');
  const dz = $('#dropZone');
  if (inp) {
    inp.onchange = async e => {
      const f = e.target.files?.[0];
      e.target.value = '';
      await handleImportedFile(f, $('#importFloor')?.value);
    };
  }
  if (dz) {
    dz.ondragover = e => { e.preventDefault(); dz.classList.add('drag-over'); };
    dz.ondragleave = () => dz.classList.remove('drag-over');
    dz.ondrop = async e => {
      e.preventDefault();
      dz.classList.remove('drag-over');
      const f = e.dataTransfer?.files?.[0];
      await handleImportedFile(f, $('#importFloor')?.value);
    };
  }
}

// ==================== PROJECT GUTENBERG (INTERNET ARCHIVE & GUTENDEX) ====================
function gutenberg(page = 1) {
  exploreTab = 'gutenberg';
  show(
    '<h2>World Library</h2>' +
    exploreTabsHtml('gutenberg') +
    `<p class="muted">Project Gutenberg public-domain ebooks via Internet Archive & Gutendex — loaded directly into the in-app reader.</p>
    <form class="search-form">
      <input aria-label="Book or author" placeholder="Title or author (e.g. Fairy, Jane Austen, Adventure)" value="${escapeText(term)}">
      <select aria-label="Filter language"><option value="">All</option><option value="en">English</option><option value="zh">中文</option></select>
      <button class="primary-btn">Search</button>
    </form>
    <div class="quick-chips">
      ${[['Fairy Tales', 'fairy tales', 'en'], ['Ghost Stories', 'ghost stories', 'en'], ['Romance', 'pride and prejudice', 'en'], ['Adventure', 'treasure island', 'en'], ['中文 Books', '', 'zh']]
        .map(([lbl, qv, lv]) => `<button type="button" class="chip" onclick="term='${qv}';language='${lv}';gutenberg(1)">${lbl}</button>`).join('')}
    </div>
    <div id="list"></div>`
  );
  $('article select').value = language;
  $('article form').onsubmit = e => {
    e.preventDefault();
    term = $('article input').value.trim();
    language = $('article select').value;
    listBooks(1);
  };
  listBooks(page);
}

async function listBooks(page) {
  const v = ++version, el = $('#list'), q = new URLSearchParams();
  if (term) q.set('search', term);
  if (language) q.set('languages', language);
  if (page > 1) q.set('page', page);
  el.textContent = 'Searching catalog…';
  panel.scrollTop = 0;
  try {
    let data;
    try {
      const search = ['collection:gutenberg', 'mediatype:texts'];
      if (term) search.push('(title:"' + term.replace(/"/g, '') + '" OR creator:"' + term.replace(/"/g, '') + '")');
      if (language) search.push('language:' + (language === 'zh' ? 'chi' : 'eng'));
      const params = new URLSearchParams({ q: search.join(' AND '), 'fl[]': 'identifier,title,creator', rows: 24, page, output: 'json' });
      const { response } = await (await fetch('https://archive.org/advancedsearch.php?' + params, { signal: AbortSignal.timeout(8000) })).json();
      data = {
        count: response.numFound,
        previous: page > 1,
        next: page * 24 < response.numFound,
        results: response.docs.map(d => ({ archive: d.identifier, title: d.title, authors: [{ name: d.creator || '' }], formats: {} }))
      };
    } catch {
      data = await (await fetch('https://gutendex.com/books/?' + (q.size ? q : 'page=1'), { signal: AbortSignal.timeout(15000) })).json();
    }
    if (v !== version) return;
    el.innerHTML = '<p class="muted">' + data.count.toLocaleString('en-US') + ' books · Page ' + page + '</p><div id="listTransBar" class="btn-bar"></div><div id="listTransStatus" class="muted"></div>';
    let hasZhTitles = false;
    for (const b of data.results) {
      const author = b.authors.map(a => a.name).filter(Boolean).join(', ');
      if (typeof Translator !== 'undefined' && (Translator.hasChinese(b.title) || Translator.hasChinese(author))) hasZhTitles = true;
      result(el, b.title, () => details(b, page), author || 'Project Gutenberg');
    }
    if (hasZhTitles) {
      const tbar = $('#listTransBar');
      if (tbar) {
        tbar.innerHTML = button('🌐 Translate Results to English', 'Translator.translateElements($("#list"),$("#listTransStatus"))', 'primary-btn') +
          button('⚙️ LibreTranslate', 'openTranslatorSettings(null,0)');
      }
      // Automatically translate Chinese search results so the user can read them right away!
      Translator.translateElements(el, $('#listTransStatus'));
    }
    el.insertAdjacentHTML('beforeend', '<div class="btn-bar">' + (data.previous ? button('← Previous', 'listBooks(' + (page - 1) + ')') : '') + (data.next ? button('Next →', 'listBooks(' + (page + 1) + ')') : '') + '</div>');
  } catch {
    if (v === version) el.innerHTML = '<p class="muted">Catalog temporarily unavailable. Enjoy any of the 30 offline built-in books or TomatoMTL tab above!</p>';
  }
}

async function details(b, page) {
  show('<h2>' + escapeText(b.title) + '</h2><p id="load" class="muted">Fetching readable text edition…</p>' + button('← Back to results', 'gutenberg(' + page + ')'));
  const v = version, el = $('#load');
  try {
    let urls = [];
    if (b.archive) {
      const id = encodeURIComponent(b.archive);
      const m = await (await fetch('https://archive.org/metadata/' + id, { signal: AbortSignal.timeout(12000) })).json();
      const files = (m.files || []).filter(f => /\.txt$/i.test(f.name) && !f.private).sort((a, b2) => Number(b2.size) - Number(a.size));
      for (const f of files.slice(0, 2)) {
        urls.push('https://archive.org/download/' + id + '/' + encodeURIComponent(f.name));
      }
      const num = (String(m.metadata?.source || '') + ' ' + String(m.metadata?.gutenberg_id || '')).match(/(?:ebooks\/|etext\/|^| )(\d{1,6})\b/)?.[1];
      if (num) urls.push('https://www.gutenberg.org/cache/epub/' + num + '/pg' + num + '.txt');
    } else {
      urls = Object.entries(b.formats || {}).filter(([k]) => k.startsWith('text/plain')).map(e => e[1]);
    }
    if (!urls.length) throw Error();
    el.textContent = 'Opening inside Moonlit Stacks…';
    const text = await Promise.any(urls.map(async url => {
      const res = await fetch(url, { signal: AbortSignal.timeout(18000) });
      if (!res.ok || res.headers.get('content-type')?.includes('html')) throw Error();
      const bytes = await res.arrayBuffer();
      const str = decodeSmartBytes(bytes, language === 'zh');
      if (str.trim().length < 100 || /^\s*<(?:!doctype|html)/i.test(str)) throw Error();
      return str;
    }));
    if (v === version) {
      await splitBook(b.title, text, 'https://www.gutenberg.org/ebooks/' + encodeURIComponent(b.archive || b.id), { world: b.world || null });
    }
  } catch {
    if (v !== version) return;
    el.textContent = 'No direct plain text came through for this edition. Try another title or import a .txt/.epub file.';
  }
}
