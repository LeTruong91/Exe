// Xóa bài viết nhóm Facebook — bản riêng, viết từ đầu.
// Chỉ làm một việc: mở menu của từng bài trong nhóm và bấm Xóa/Gỡ bài viết.
(() => {
  'use strict';
  if (window.__xoaBaiNhomLoaded) return;
  window.__xoaBaiNhomLoaded = true;

  const DELETE_LABELS = [
    'xóa bài viết', 'xoá bài viết', 'gỡ bài viết', 'xóa bài', 'xoá bài',
    'chuyển vào thùng rác', 'delete post', 'remove post', 'move to trash',
    'delete', 'remove'
  ];
  const CONFIRM_LABELS = [
    'xóa', 'xoá', 'gỡ', 'xác nhận', 'đồng ý', 'delete', 'remove', 'confirm', 'ok'
  ];
  const MENU_HINTS = [
    'hành động với bài viết', 'tùy chọn cho bài viết', 'tuỳ chọn cho bài viết',
    'actions for this post', 'options for this post', 'more options',
    'hành động', 'tùy chọn', 'tuỳ chọn', 'actions', 'options'
  ];

  const DEFAULTS = {
    pauseMin: 3, pauseMax: 8, limit: 0,
    ignoreIds: '', likeMode: 'off', likeCount: 0,
    autoRestart: false, restartMinutes: 30, side: 'right', deleteYear: 0
  };

  let settings = { ...DEFAULTS };
  let running = false;
  let stopFlag = false;
  let deleted = 0;
  let skipped = 0;
  let reloadTimer = null;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const norm = (s) => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();

  function loadSettings() {
    return new Promise((resolve) => {
      try {
        chrome.storage.local.get(['xbnSettings'], (res) => {
          if (res && res.xbnSettings) settings = { ...DEFAULTS, ...res.xbnSettings };
          resolve();
        });
      } catch (e) { resolve(); }
    });
  }
  function saveSettings() {
    try { chrome.storage.local.set({ xbnSettings: settings }); } catch (e) {}
  }
  function setResume(on) {
    try {
      if (on) chrome.storage.local.set({ xbnResume: { at: Date.now(), href: location.href } });
      else chrome.storage.local.remove('xbnResume');
    } catch (e) {}
  }

  // ---------- Panel ----------
  let panel = null;
  let statusEl = null;
  let startBtn = null;

  function el(tag, css, text) {
    const n = document.createElement(tag);
    if (css) n.style.cssText = css;
    if (text != null) n.textContent = text;
    return n;
  }
  const inputCss = 'width:64px;padding:5px 7px;border:1px solid #ccd0d5;border-radius:6px;font-size:13px;color:#1c1e21;background:#fff;box-sizing:border-box';
  const labelCss = 'display:flex;align-items:center;gap:6px;font-size:13px;color:#1c1e21;margin:8px 0;flex-wrap:wrap';

  function numberInput(value, min) {
    const i = el('input', inputCss);
    i.type = 'number'; i.min = String(min); i.value = String(value);
    return i;
  }

  function buildPanel() {
    if (panel) { panel.remove(); panel = null; return; }
    panel = el('div',
      'position:fixed;top:70px;' + (settings.side === 'left' ? 'left:16px' : 'right:16px') +
      ';z-index:2147483647;width:300px;background:#fff;border:1px solid #ccd0d5;border-radius:12px;' +
      'box-shadow:0 8px 28px rgba(0,0,0,.25);padding:14px 16px;font-family:Segoe UI,Arial,sans-serif');
    panel.id = 'xbn-panel';

    const head = el('div', 'display:flex;align-items:center;justify-content:space-between');
    head.appendChild(el('div', 'font-size:15px;font-weight:700;color:#1c1e21', 'Xóa bài viết nhóm'));
    const closeBtn = el('button', 'border:none;background:none;font-size:17px;cursor:pointer;color:#606770;padding:2px 6px', '✕');
    closeBtn.title = 'Đóng';
    closeBtn.onclick = () => { panel.remove(); panel = null; };
    head.appendChild(closeBtn);
    panel.appendChild(head);

    const row1 = el('label', labelCss);
    row1.append('Nghỉ ngẫu nhiên từ ');
    const pauseMin = numberInput(settings.pauseMin, 0);
    const pauseMax = numberInput(settings.pauseMax, 0);
    row1.append(pauseMin, ' đến ', pauseMax, ' giây sau mỗi bài');
    panel.appendChild(row1);

    const rowYear = el('label', labelCss);
    rowYear.append('Chỉ xóa bài từ năm ');
    const deleteYear = numberInput(settings.deleteYear, 0);
    deleteYear.style.width = '76px';
    rowYear.append(deleteYear, ' trở về trước (0 = xóa mọi năm)');
    panel.appendChild(rowYear);

    const row2 = el('label', labelCss);
    row2.append('Giới hạn mỗi lần chạy ');
    const limit = numberInput(settings.limit, 0);
    row2.append(limit, ' bài (0 = không giới hạn)');
    panel.appendChild(row2);

    panel.appendChild(el('div', 'font-size:13px;color:#1c1e21;margin:10px 0 4px',
      'Bỏ qua bài của ID người dùng / ID bài viết (mỗi ID một dòng):'));
    const ignoreIds = el('textarea',
      'width:100%;height:56px;padding:6px 8px;border:1px solid #ccd0d5;border-radius:6px;' +
      'font-size:13px;color:#1c1e21;background:#fff;box-sizing:border-box;resize:vertical');
    ignoreIds.value = settings.ignoreIds;
    panel.appendChild(ignoreIds);

    const row3 = el('label', labelCss);
    row3.append('Bỏ qua bài có lượt thích ');
    const likeMode = el('select', inputCss + ';width:auto');
    [['off', 'không dùng'], ['more', 'nhiều hơn'], ['less', 'ít hơn']].forEach(([v, t]) => {
      const o = el('option', '', t); o.value = v; likeMode.appendChild(o);
    });
    likeMode.value = settings.likeMode;
    const likeCount = numberInput(settings.likeCount, 0);
    row3.append(likeMode, likeCount);
    panel.appendChild(row3);

    const row4 = el('label', labelCss);
    const autoRestart = el('input', 'width:16px;height:16px');
    autoRestart.type = 'checkbox'; autoRestart.checked = !!settings.autoRestart;
    const restartMinutes = numberInput(settings.restartMinutes, 1);
    row4.append(autoRestart, 'Tự tải lại trang sau ', restartMinutes, ' phút và chạy tiếp');
    panel.appendChild(row4);

    const row5 = el('div', 'display:flex;gap:8px;margin:8px 0');
    const sideBtn = el('button',
      'flex:1;padding:7px;border:1px solid #ccd0d5;border-radius:8px;background:#f0f2f5;cursor:pointer;font-size:13px;color:#1c1e21',
      settings.side === 'left' ? 'Chuyển panel sang phải' : 'Chuyển panel sang trái');
    sideBtn.onclick = () => {
      readPanel(); settings.side = settings.side === 'left' ? 'right' : 'left';
      saveSettings(); panel.remove(); panel = null; buildPanel();
    };
    const resetBtn = el('button',
      'flex:1;padding:7px;border:1px solid #ccd0d5;border-radius:8px;background:#f0f2f5;cursor:pointer;font-size:13px;color:#1c1e21',
      'Đặt lại mặc định');
    resetBtn.onclick = () => {
      settings = { ...DEFAULTS, side: settings.side };
      saveSettings(); panel.remove(); panel = null; buildPanel();
    };
    row5.append(sideBtn, resetBtn);
    panel.appendChild(row5);

    startBtn = el('button',
      'width:100%;padding:11px;border:none;border-radius:8px;background:#d92d20;color:#fff;' +
      'font-size:15px;font-weight:700;cursor:pointer;margin-top:6px',
      running ? 'DỪNG LẠI' : 'XÓA BÀI VIẾT NHÓM');
    startBtn.onclick = () => { if (running) stopRun('Anh đã bấm dừng.'); else startRun(); };
    panel.appendChild(startBtn);

    statusEl = el('div', 'font-size:13px;color:#606770;margin-top:10px;line-height:1.45',
      'Mở nhóm → mục Thảo luận, rồi bấm nút đỏ. Bài bị bỏ qua theo điều kiện ở trên sẽ không bị xóa.');
    panel.appendChild(statusEl);

    panel._fields = { pauseMin, pauseMax, limit, ignoreIds, likeMode, likeCount, autoRestart, restartMinutes, deleteYear };
    document.body.appendChild(panel);
  }

  function readPanel() {
    if (!panel || !panel._fields) return;
    const f = panel._fields;
    settings.pauseMin = Math.max(0, parseFloat(f.pauseMin.value) || 0);
    settings.pauseMax = Math.max(settings.pauseMin, parseFloat(f.pauseMax.value) || settings.pauseMin);
    settings.limit = Math.max(0, parseInt(f.limit.value, 10) || 0);
    settings.ignoreIds = f.ignoreIds.value || '';
    settings.likeMode = f.likeMode.value;
    settings.likeCount = Math.max(0, parseInt(f.likeCount.value, 10) || 0);
    settings.autoRestart = !!f.autoRestart.checked;
    settings.restartMinutes = Math.max(1, parseFloat(f.restartMinutes.value) || 30);
    settings.deleteYear = Math.max(0, parseInt(f.deleteYear.value, 10) || 0);
    saveSettings();
  }

  function setStatus(text) { if (statusEl) statusEl.textContent = text; }
  function refreshButton() {
    if (startBtn) startBtn.textContent = running ? 'DỪNG LẠI' : 'XÓA BÀI VIẾT NHÓM';
  }

  // ---------- Tìm bài viết ----------
  function visible(node) {
    const r = node.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function postIds(article) {
    const ids = new Set();
    article.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href') || '';
      let m = href.match(/\/posts\/(\d+)/) || href.match(/story_fbid=(\d+)/) ||
              href.match(/\/user\/(\d+)/) || href.match(/profile\.php\?id=(\d+)/) ||
              href.match(/\/groups\/\d+\/user\/(\d+)/);
      if (m) ids.add(m[1]);
    });
    return ids;
  }

  function likeCountOf(article) {
    const text = norm(article.innerText);
    let m = text.match(/([\d.,]+)\s*(k|nghìn|tr|triệu)?\s*(lượt thích|reactions?|likes?)/);
    if (!m) m = text.match(/(lượt thích|reactions?)\s*[:·]?\s*([\d.,]+)/);
    if (!m) return null;
    let n = parseFloat(String(m[1]).replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.'));
    if (isNaN(n)) return null;
    const unit = m[2] || '';
    if (unit === 'k' || unit === 'nghìn') n *= 1000;
    if (unit === 'tr' || unit === 'triệu') n *= 1000000;
    return Math.round(n);
  }

  function menuButtonOf(article) {
    const buttons = [...article.querySelectorAll('div[role="button"], button, a[role="button"]')]
      .filter(visible);
    let best = null, bestScore = -1;
    for (const b of buttons) {
      const label = norm(b.getAttribute('aria-label'));
      if (!label || label.includes('bình luận') || label.includes('comment')) continue;
      let score = -1;
      MENU_HINTS.forEach((hint, i) => { if (label.includes(hint)) score = Math.max(score, 100 - i); });
      if (b.getAttribute('aria-haspopup') === 'menu') score += 5;
      if (score > bestScore) { bestScore = score; best = b; }
    }
    return bestScore >= 0 ? best : null;
  }

  function yearFromText(text) {
    const t = norm(text);
    if (!t) return null;
    const now = new Date();
    let m = t.match(/\b(19|20)\d{2}\b/);
    if (m) return parseInt(m[0], 10);
    if (/(vừa xong|just now|hôm nay|today|hôm qua|yesterday)/.test(t)) return now.getFullYear();
    m = t.match(/(\d+)\s*(giây|phút|giờ|ngày|tuần|tháng|năm|seconds?|minutes?|hours?|days?|weeks?|months?|years?|h|m|s|d|w|y)\b/);
    if (m) {
      const n = parseInt(m[1], 10);
      const unit = m[2];
      const d = new Date(now);
      if (['năm', 'year', 'years', 'y'].includes(unit)) d.setFullYear(d.getFullYear() - n);
      else if (['tháng', 'month', 'months'].includes(unit)) d.setMonth(d.getMonth() - n);
      else if (['tuần', 'week', 'weeks', 'w'].includes(unit)) d.setDate(d.getDate() - n * 7);
      else if (['ngày', 'day', 'days', 'd'].includes(unit)) d.setDate(d.getDate() - n);
      return d.getFullYear();
    }
    // "12 tháng 3" / "March 12" without a year means the current year on Facebook.
    if (/\d{1,2}\s*tháng\s*\d{1,2}/.test(t) ||
        /(january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}/.test(t)) {
      return now.getFullYear();
    }
    return null;
  }

  function postYear(article) {
    const time = article.querySelector('time[datetime]');
    if (time) {
      const y = parseInt((time.getAttribute('datetime') || '').slice(0, 4), 10);
      if (y > 1900) return y;
    }
    const abbr = article.querySelector('abbr[data-utime]');
    if (abbr) {
      const ts = parseInt(abbr.getAttribute('data-utime'), 10);
      if (ts > 0) return new Date(ts * 1000).getFullYear();
    }
    const links = [...article.querySelectorAll('a[href]')].filter((a) => {
      const href = a.getAttribute('href') || '';
      return /\/posts\/|story_fbid=|\/permalink\/|multi_permalinks=/.test(href);
    });
    for (const a of links) {
      const y = yearFromText(a.getAttribute('title')) ||
                yearFromText(a.getAttribute('aria-label')) ||
                yearFromText(a.innerText);
      if (y) return y;
      const titled = a.querySelector('[title]');
      if (titled) {
        const y2 = yearFromText(titled.getAttribute('title'));
        if (y2) return y2;
      }
    }
    return null;
  }

  function shouldSkip(article, ignoreSet) {
    if (ignoreSet.size) {
      for (const id of postIds(article)) if (ignoreSet.has(id)) return true;
    }
    if (settings.deleteYear > 0) {
      const y = postYear(article);
      if (y == null || y > settings.deleteYear) return true;
    }
    if (settings.likeMode !== 'off') {
      const likes = likeCountOf(article);
      if (likes != null) {
        if (settings.likeMode === 'more' && likes > settings.likeCount) return true;
        if (settings.likeMode === 'less' && likes < settings.likeCount) return true;
      }
    }
    return false;
  }

  async function waitFor(fn, timeoutMs) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const v = fn();
      if (v) return v;
      await sleep(200);
    }
    return null;
  }

  function findDeleteItem() {
    const items = [...document.querySelectorAll('[role="menuitem"], [role="menu"] [role="button"]')]
      .filter(visible);
    let exact = null;
    for (const item of items) {
      const text = norm(item.innerText || item.getAttribute('aria-label'));
      if (!text) continue;
      const idx = DELETE_LABELS.findIndex((l) => text === l || text.startsWith(l));
      if (idx === 0) return item;
      if (idx > 0 && !exact) exact = item;
    }
    return exact;
  }

  function findConfirmButton() {
    const dialogs = [...document.querySelectorAll('[role="dialog"], [role="alertdialog"]')].filter(visible);
    for (const d of dialogs) {
      const buttons = [...d.querySelectorAll('div[role="button"], button')].filter(visible);
      for (const label of CONFIRM_LABELS) {
        const hit = buttons.find((b) => norm(b.innerText || b.getAttribute('aria-label')) === label);
        if (hit) return hit;
      }
    }
    return null;
  }

  function closeMenu() {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  }

  async function deleteOne(article) {
    const btn = menuButtonOf(article);
    if (!btn) return 'no-menu';
    article.scrollIntoView({ block: 'center' });
    await sleep(400);
    btn.click();
    const item = await waitFor(findDeleteItem, 4000);
    if (!item) { closeMenu(); await sleep(400); return 'no-delete-item'; }
    item.click();
    const confirm = await waitFor(findConfirmButton, 5000);
    if (confirm) {
      confirm.click();
      await sleep(1200);
    } else {
      await sleep(1200);
    }
    return 'deleted';
  }

  // ---------- Chạy ----------
  async function startRun() {
    readPanel();
    if (!/\/groups\//.test(location.pathname)) {
      setStatus('Anh đang không ở trang nhóm. Mở nhóm → mục Thảo luận rồi bấm lại nhé.');
      return;
    }
    running = true; stopFlag = false; deleted = 0; skipped = 0;
    refreshButton();
    setResume(!!settings.autoRestart);
    if (settings.autoRestart) {
      clearTimeout(reloadTimer);
      reloadTimer = setTimeout(() => location.reload(), settings.restartMinutes * 60000);
    }
    const ignoreSet = new Set(
      settings.ignoreIds.split(/[\s,;]+/).map((s) => s.trim()).filter(Boolean)
    );
    let emptyRounds = 0;
    let failStreak = 0;

    while (!stopFlag) {
      if (settings.limit > 0 && deleted >= settings.limit) {
        stopRun('Đã xóa đủ ' + deleted + ' bài theo giới hạn. Dừng tại đây.');
        return;
      }
      const articles = [...document.querySelectorAll('div[role="article"]')]
        .filter((a) => visible(a) && !a.dataset.xbnDone &&
          !(a.parentElement && a.parentElement.closest('div[role="article"]')));
      const next = articles.find((a) => menuButtonOf(a));

      if (!next) {
        emptyRounds++;
        if (emptyRounds > 6) {
          stopRun('Không còn bài nào để xóa nữa. Đã xóa ' + deleted + ' bài, bỏ qua ' + skipped + ' bài.');
          return;
        }
        setStatus('Đang cuộn xuống tìm thêm bài… Đã xóa ' + deleted + ' bài.');
        window.scrollBy(0, window.innerHeight * 1.5);
        await sleep(2500);
        continue;
      }
      emptyRounds = 0;

      if (shouldSkip(next, ignoreSet)) {
        next.dataset.xbnDone = 'skip';
        skipped++;
        setStatus('Bỏ qua 1 bài theo điều kiện. Đã xóa ' + deleted + ', bỏ qua ' + skipped + '.');
        continue;
      }

      setStatus('Đang xóa bài thứ ' + (deleted + 1) + '…');
      const result = await deleteOne(next);
      if (result === 'deleted') {
        deleted++;
        failStreak = 0;
        if (next.isConnected) next.dataset.xbnDone = 'deleted';
        setStatus('Đã xóa ' + deleted + ' bài' + (skipped ? ', bỏ qua ' + skipped + ' bài' : '') + '.');
      } else {
        next.dataset.xbnDone = 'fail';
        skipped++;
        failStreak++;
        setStatus('Bài này không thấy nút xóa (' + result + '), bỏ qua. Đã xóa ' + deleted + ' bài.');
        if (failStreak >= 8) {
          stopRun('Nhiều bài liên tiếp không thấy nút xóa — có thể Facebook đã đổi giao diện hoặc anh không có quyền xóa trong nhóm này. Đã xóa ' + deleted + ' bài.');
          return;
        }
      }
      if (stopFlag) break;
      const pause = settings.pauseMin + Math.random() * Math.max(0, settings.pauseMax - settings.pauseMin);
      if (pause > 0) await sleep(pause * 1000);
    }
  }

  function stopRun(message) {
    stopFlag = true;
    running = false;
    clearTimeout(reloadTimer);
    setResume(false);
    refreshButton();
    if (message) setStatus(message);
  }

  // ---------- Khởi động ----------
  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === 'xbn-toggle') {
      loadSettings().then(buildPanel);
    }
  });

  loadSettings().then(() => {
    try {
      chrome.storage.local.get(['xbnResume'], (res) => {
        const r = res && res.xbnResume;
        if (r && Date.now() - r.at < 6 * 3600 * 1000 && /\/groups\//.test(location.pathname)) {
          buildPanel();
          setStatus('Tự chạy lại sau khi tải lại trang…');
          setTimeout(() => { if (!running) startRun(); }, 3000);
        }
      });
    } catch (e) {}
  });
})();
