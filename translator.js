// Moonlit Stacks · Official LibreTranslate Engine + Automatic Fallback Translator
// Supports self-hosted LibreTranslate (e.g. http://localhost:5000) or hosted LibreTranslate with API key,
// plus automatic fallback to free CORS translation endpoints if LibreTranslate is not running.

const Translator = (() => {
  const memCache = new Map();
  const hasChinese = s => /[\u4e00-\u9fff]/.test(String(s || ''));

  function getConfig() {
    const s = typeof state !== 'undefined' ? state : null;
    return {
      provider: (s && s.transProvider) || 'libre_auto', // 'libre_auto' | 'libre_only' | 'fallback'
      libreUrl: ((s && s.libreUrl) || 'http://localhost:5000').replace(/\/+$/, ''),
      libreKey: (s && s.libreKey) || ''
    };
  }

  function cacheKey(bookId, pageIdx) {
    const cfg = getConfig();
    return `${cfg.provider}::${bookId}::${pageIdx}`;
  }

  function getCached(bookId, pageIdx) {
    const k = cacheKey(bookId, pageIdx);
    if (memCache.has(k)) return memCache.get(k);
    try {
      const store = JSON.parse(localStorage.moonTrans || '{}');
      if (store[k]) {
        memCache.set(k, store[k]);
        return store[k];
      }
    } catch {}
    return null;
  }

  function saveCache(bookId, pageIdx, text) {
    const k = cacheKey(bookId, pageIdx);
    memCache.set(k, text);
    try {
      const store = JSON.parse(localStorage.moonTrans || '{}');
      store[k] = text;
      const keys = Object.keys(store);
      if (keys.length > 80) {
        for (const old of keys.slice(0, keys.length - 80)) delete store[old];
      }
      localStorage.moonTrans = JSON.stringify(store);
    } catch {}
  }

  function clearCache() {
    memCache.clear();
    try { delete localStorage.moonTrans; } catch {}
  }

  function chunkParagraphs(text, maxLen = 450) {
    const paras = String(text || '').split(/\n+/);
    const chunks = [];
    for (const p of paras) {
      let s = p.trim();
      if (!s) continue;
      if (s.length <= maxLen) {
        chunks.push(s);
      } else {
        while (s.length > maxLen) {
          let cut = Math.max(
            s.lastIndexOf('。', maxLen), s.lastIndexOf('！', maxLen),
            s.lastIndexOf('？', maxLen), s.lastIndexOf('；', maxLen),
            s.lastIndexOf('，', maxLen)
          ) + 1;
          if (cut < 120) cut = maxLen;
          chunks.push(s.slice(0, cut).trim());
          s = s.slice(cut).trim();
        }
        if (s) chunks.push(s);
      }
    }
    return chunks;
  }

  // Official LibreTranslate REST API (POST /translate)
  async function translateViaLibre(text, cfg) {
    const endpoint = cfg.libreUrl.endsWith('/translate') ? cfg.libreUrl : cfg.libreUrl + '/translate';
    const payload = {
      q: text,
      source: 'zh',
      target: 'en',
      format: 'text'
    };
    if (cfg.libreKey) payload.api_key = cfg.libreKey;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12000)
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw Error(`LibreTranslate HTTP ${res.status}${errText ? ': ' + errText.slice(0, 80) : ''}`);
    }
    const data = await res.json();
    if (!data || typeof data.translatedText !== 'string') {
      throw Error(data?.error || 'Invalid LibreTranslate response');
    }
    return data.translatedText.trim();
  }

  // Public CORS fallback when local LibreTranslate isn't running
  async function translateViaFallback(chunk) {
    try {
      const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=' + encodeURIComponent(chunk);
      const r = await fetch(url, { signal: AbortSignal.timeout(10000) });
      if (r.ok) {
        const data = await r.json();
        if (Array.isArray(data?.[0])) {
          const joined = data[0].map(seg => seg?.[0] || '').join('').trim();
          if (joined) return joined;
        }
      }
    } catch {}
    const url2 = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(chunk.slice(0, 480)) + '&langpair=zh-CN|en';
    const r2 = await fetch(url2, { signal: AbortSignal.timeout(12000) });
    if (!r2.ok) throw Error('Fallback translation service unavailable');
    const d2 = await r2.json();
    const out = d2?.responseData?.translatedText;
    if (!out || /MYMEMORY WARNING/i.test(out)) throw Error('Fallback translation quota limit reached');
    return out.trim();
  }

  async function translateChunk(chunk) {
    if (!hasChinese(chunk)) return { text: chunk, engine: 'none' };
    const cfg = getConfig();
    if (cfg.provider === 'libre_only') {
      return { text: await translateViaLibre(chunk, cfg), engine: 'LibreTranslate' };
    }
    if (cfg.provider === 'libre_auto') {
      try {
        return { text: await translateViaLibre(chunk, cfg), engine: 'LibreTranslate' };
      } catch {
        return { text: await translateViaFallback(chunk), engine: 'Fallback' };
      }
    }
    return { text: await translateViaFallback(chunk), engine: 'Fallback' };
  }

  async function translatePage(bookId, pageIdx, text, onProgress) {
    const cached = getCached(bookId, pageIdx);
    if (cached) return { text: cached, engine: 'Cached' };
    const chunks = chunkParagraphs(text, 450);
    const out = [];
    let usedEngine = 'LibreTranslate';
    for (let i = 0; i < chunks.length; i++) {
      if (onProgress) onProgress(i + 1, chunks.length);
      const res = await translateChunk(chunks[i]);
      out.push(res.text);
      if (res.engine !== 'none') usedEngine = res.engine;
    }
    const joined = out.join('\n\n');
    saveCache(bookId, pageIdx, joined);
    return { text: joined, engine: usedEngine };
  }

  // Test connection to configured LibreTranslate server
  async function testLibre(urlOverride, keyOverride) {
    const base = (urlOverride || getConfig().libreUrl).replace(/\/+$/, '').replace(/\/translate$/, '');
    const cfg = { libreUrl: base, libreKey: keyOverride != null ? keyOverride : getConfig().libreKey };
    const sample = await translateViaLibre('你好世界', cfg);
    return sample;
  }

  // Fast batched translator for search results, book titles & chapter lists
  function getSnipCache() {
    try { return JSON.parse(localStorage.moonSnip || '{}'); } catch { return {}; }
  }
  function saveSnipCache(map) {
    try {
      const keys = Object.keys(map);
      if (keys.length > 250) {
        for (const k of keys.slice(0, keys.length - 250)) delete map[k];
      }
      localStorage.moonSnip = JSON.stringify(map);
    } catch {}
  }

  async function translateBatch(strings) {
    const cache = getSnipCache();
    const out = new Array(strings.length);
    const pending = [];
    strings.forEach((s, idx) => {
      const clean = String(s || '').trim();
      if (!hasChinese(clean)) { out[idx] = clean; return; }
      if (cache[clean]) { out[idx] = cache[clean]; return; }
      pending.push({ idx, text: clean });
    });
    let i = 0;
    while (i < pending.length) {
      const group = [];
      let len = 0;
      while (i < pending.length && (group.length === 0 || len + pending[i].text.length < 360) && group.length < 8) {
        group.push(pending[i]);
        len += pending[i].text.length + 1;
        i++;
      }
      const joined = group.map(g => g.text.replace(/\n+/g, ' ')).join('\n');
      try {
        const res = await translateChunk(joined);
        const lines = res.text.split(/\n+/).map(x => x.trim()).filter(Boolean);
        if (lines.length === group.length) {
          group.forEach((g, k) => { out[g.idx] = cache[g.text] = lines[k]; });
        } else {
          for (const g of group) {
            try {
              const single = await translateChunk(g.text);
              out[g.idx] = cache[g.text] = single.text;
            } catch { out[g.idx] = g.text; }
          }
        }
      } catch {
        for (const g of group) out[g.idx] = g.text;
      }
    }
    saveSnipCache(cache);
    return out;
  }

  async function translateElements(container, statusEl) {
    if (!container) return;
    const nodes = [...container.querySelectorAll('[data-zh]')].filter(el => hasChinese(el.dataset.zh));
    if (!nodes.length) return;
    if (statusEl) statusEl.textContent = '🌐 Translating Chinese titles to English…';
    const texts = nodes.map(el => el.dataset.zh);
    const translated = await translateBatch(texts);
    nodes.forEach((el, idx) => {
      const en = translated[idx];
      if (en && en !== el.dataset.zh) {
        el.textContent = '🌐 ' + en;
        el.classList.add('shown');
      }
    });
    if (statusEl) statusEl.textContent = '✓ Translated ' + nodes.length + ' Chinese title(s) to English';
  }

  return { hasChinese, getConfig, getCached, clearCache, translatePage, testLibre, translateBatch, translateElements };
})();

// ==================== LIBRETRANSLATE SETTINGS MODAL ====================
function openTranslatorSettings(returnBookIdx = null, returnPage = 0) {
  const cfg = Translator.getConfig();
  const isExplore = returnBookIdx === null;
  show(`
    <h2>🌐 LibreTranslate Settings</h2>
    ${isExplore && typeof exploreTabsHtml === 'function' ? exploreTabsHtml('translator') : ''}
    <div class="paste-studio">
      <p class="muted" style="margin-top:0">Configure your local or hosted <b>LibreTranslate</b> server for private, unlimited Chinese → English reading inside Moonlit Stacks.</p>
      <div class="form-grid">
        <label style="font:600 14px system-ui">Translation Mode
          <select id="trProvider" style="width:100%;margin-top:4px">
            <option value="libre_auto">LibreTranslate first → Auto Fallback if offline (Recommended)</option>
            <option value="libre_only">LibreTranslate Only</option>
            <option value="fallback">Public Fallback Only (no local server needed)</option>
          </select>
        </label>
        <label style="font:600 14px system-ui">LibreTranslate Server URL
          <input id="trUrl" value="${escapeText(cfg.libreUrl)}" placeholder="http://localhost:5000" style="width:100%;margin-top:4px">
        </label>
        <label style="font:600 14px system-ui">API Key (leave empty for self-hosted localhost)
          <input id="trKey" type="password" value="${escapeText(cfg.libreKey)}" placeholder="Optional API key" style="width:100%;margin-top:4px">
        </label>
      </div>
      <div id="trTestStatus" class="muted"></div>
      <div class="btn-bar">
        ${button('🧪 Test LibreTranslate', 'runLibreTest()')}
        ${button('🗑 Clear Cache', 'Translator.clearCache();toast("Cleared cached translations!")')}
        ${button('✓ Save Settings', `saveTranslatorSettings(${returnBookIdx === null ? 'null' : returnBookIdx},${returnPage})`, 'primary-btn')}
      </div>
    </div>
    <div class="tip-banner">
      <b>Run LibreTranslate free on your PC:</b><br>
      <code>pip install libretranslate</code><br>
      <code>libretranslate --load-only zh,en --port 5000</code>
    </div>
  `);
  $('#trProvider').value = cfg.provider;
}

function saveTranslatorSettings(returnBookIdx, returnPage) {
  state.transProvider = $('#trProvider')?.value || 'libre_auto';
  state.libreUrl = ($('#trUrl')?.value || 'http://localhost:5000').trim().replace(/\/+$/, '');
  state.libreKey = ($('#trKey')?.value || '').trim();
  save();
  toast('Saved LibreTranslate settings!');
  if (returnBookIdx !== null && books[returnBookIdx]) {
    read(returnBookIdx, returnPage);
  } else {
    openTranslatorSettings(null, 0);
  }
}

async function runLibreTest() {
  const status = $('#trTestStatus');
  const url = ($('#trUrl')?.value || 'http://localhost:5000').trim();
  const key = ($('#trKey')?.value || '').trim();
  if (status) status.textContent = 'Testing connection to ' + url + '/translate…';
  try {
    const out = await Translator.testLibre(url, key);
    if (status) status.innerHTML = `<b style="color:#2b8a57">✓ Connected!</b> Test (“你好世界” → “${escapeText(out)}”)`;
    SoundFX.play('star');
  } catch (err) {
    if (status) status.innerHTML = `<b style="color:#b83232">✗ Could not connect:</b> ${escapeText(err.message)} (Start local LibreTranslate or use Auto Fallback mode.)`;
  }
}
