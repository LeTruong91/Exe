// Xóa bài viết nhóm Facebook — bản riêng, viết từ đầu.
// Chỉ làm một việc: mở menu của từng bài trong nhóm và bấm Xóa/Gỡ bài viết.
(() => {
  'use strict';
  if (window.__xoaBaiNhomLoaded) return;
  window.__xoaBaiNhomLoaded = true;

  const DELETE_LABELS = [
    'xóa bài viết', 'xoá bài viết', 'gỡ bài viết', 'xóa bài', 'xoá bài',
    'xóa vĩnh viễn',
    'chuyển vào thùng rác', 'delete post', 'remove post', 'move to trash',
    'delete', 'remove'
  ];
  const CONFIRM_LABELS = [
    'xóa', 'xoá', 'gỡ', 'xác nhận', 'đồng ý', 'delete', 'remove', 'confirm', 'ok'
  ];
  const MENU_HINTS = [
    'hành động đối với bài viết', 'hành động với bài viết',
    'tùy chọn cho bài viết', 'tuỳ chọn cho bài viết',
    'actions for this post', 'options for this post', 'more options',
    'hành động', 'tùy chọn', 'tuỳ chọn', 'actions', 'options'
  ];

  const DEFAULTS = {
    pauseMin: 3, pauseMax: 8, limit: 0,
    autoRestart: false, restartMinutes: 30, side: 'right', deleteYear: 0, apiMode: true, mobileMode: false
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
      if (on) chrome.storage.local.set({ xbnResume: { at: Date.now(), group: groupIdOf(location.pathname) } });
      else chrome.storage.local.remove('xbnResume');
    } catch (e) {}
  }

  function groupIdOf(path) {
    const m = (path || '').match(/\/groups\/([^/?#]+)/);
    return m ? m[1] : '';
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

  function numberInput(value, min) {
    const i = el('input', inputCss);
    i.type = 'number'; i.min = String(min); i.value = String(value);
    return i;
  }

  function buildPanel() {
    if (panel) { panel.remove(); panel = null; return; }
    panel = el('div',
      'position:fixed;top:70px;' + (settings.side === 'left' ? 'left:16px' : 'right:16px') +
      ';z-index:2147483647;width:320px;background:#fff;border:1px solid #e4e6eb;border-radius:14px;' +
      'box-shadow:0 10px 32px rgba(0,0,0,.22);padding:16px;font-family:Segoe UI,Arial,sans-serif;box-sizing:border-box');
    panel.id = 'xbn-panel';

    const rowCss = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #f0f2f5';
    const nameCss = 'font-size:13.5px;color:#1c1e21;line-height:1.35';
    const noteCss = 'display:block;font-size:11.5px;color:#8a8d91;margin-top:1px';
    const numCss = inputCss + ';width:70px;text-align:center;padding:6px 4px';

    function row(nameHtml, control) {
      const r = el('div', rowCss);
      const name = el('div', nameCss);
      name.innerHTML = nameHtml;
      r.append(name, control);
      panel.appendChild(r);
      return r;
    }
    function num(value, min) {
      const i = numberInput(value, min);
      i.style.cssText = numCss;
      return i;
    }

    const head = el('div', 'display:flex;align-items:center;justify-content:space-between;margin-bottom:4px');
    head.appendChild(el('div', 'font-size:16px;font-weight:700;color:#1c1e21', 'Xóa bài viết nhóm'));
    const closeBtn = el('button', 'border:none;background:#f0f2f5;width:28px;height:28px;border-radius:50%;font-size:14px;cursor:pointer;color:#606770;line-height:1', '✕');
    closeBtn.title = 'Đóng';
    closeBtn.onclick = () => {
      if (running) stopRun('');
      panel.remove(); panel = null;
    };
    head.appendChild(closeBtn);
    panel.appendChild(head);

    const pauseMin = num(settings.pauseMin, 0);
    const pauseMax = num(settings.pauseMax, 0);
    const pauseBox = el('div', 'display:flex;align-items:center;gap:6px;flex:none');
    pauseBox.append(pauseMin, el('span', 'color:#8a8d91', '–'), pauseMax);
    row('Nghỉ ngẫu nhiên<span style="' + noteCss + '">giây sau mỗi bài</span>', pauseBox);

    const deleteYear = num(settings.deleteYear, 0);
    row('Chỉ xóa bài từ năm<span style="' + noteCss + '">trở về trước · 0 = mọi năm</span>', deleteYear);

    const limit = num(settings.limit, 0);
    row('Giới hạn mỗi lần chạy<span style="' + noteCss + '">số bài · 0 = không giới hạn</span>', limit);

    const autoRestart = el('input', 'width:17px;height:17px;cursor:pointer;accent-color:#1877f2;flex:none');
    autoRestart.type = 'checkbox'; autoRestart.checked = !!settings.autoRestart;
    const restartMinutes = num(settings.restartMinutes, 1);
    const restartBox = el('div', 'display:flex;align-items:center;gap:8px;flex:none');
    restartBox.append(autoRestart, restartMinutes);
    row('Tự chạy khi vào nhóm<span style="' + noteCss + '">vào/F5 nhóm nào cũng tự chạy · tự tải lại sau số phút này</span>', restartBox);

    const apiMode = el('input', 'width:17px;height:17px;cursor:pointer;accent-color:#1877f2;flex:none');
    apiMode.type = 'checkbox'; apiMode.checked = settings.apiMode !== false;
    row('Chế độ API (nhẹ)<span style="' + noteCss + '">quét bài bằng API, không cuộn trang · tắt = cuộn như cũ</span>', apiMode);

    const mobileMode = el('input', 'width:17px;height:17px;cursor:pointer;accent-color:#1877f2;flex:none');
    mobileMode.type = 'checkbox'; mobileMode.checked = !!settings.mobileMode;
    row('Mobile<span style="' + noteCss + '">giao diện m.facebook.com · nút More options → Delete Post → Submit</span>', mobileMode);

    const row5 = el('div', 'display:flex;gap:8px;margin:12px 0 0');
    const sideBtn = el('button',
      'flex:1;padding:8px 4px;border:1px solid #e4e6eb;border-radius:8px;background:#f0f2f5;cursor:pointer;font-size:13px;color:#1c1e21',
      settings.side === 'left' ? 'Chuyển sang phải' : 'Chuyển sang trái');
    sideBtn.onclick = () => {
      readPanel(); settings.side = settings.side === 'left' ? 'right' : 'left';
      saveSettings(); panel.remove(); panel = null; buildPanel();
    };
    const resetBtn = el('button',
      'flex:1;padding:8px 4px;border:1px solid #e4e6eb;border-radius:8px;background:#f0f2f5;cursor:pointer;font-size:13px;color:#1c1e21',
      'Đặt lại mặc định');
    resetBtn.onclick = () => {
      settings = { ...DEFAULTS, side: settings.side };
      saveSettings(); panel.remove(); panel = null; buildPanel();
    };
    row5.append(sideBtn, resetBtn);
    panel.appendChild(row5);

    startBtn = el('button',
      'width:100%;padding:12px;border:none;border-radius:9px;background:#d92d20;color:#fff;' +
      'font-size:15px;font-weight:700;cursor:pointer;margin-top:10px;letter-spacing:.3px',
      running ? 'DỪNG LẠI' : 'XÓA BÀI VIẾT NHÓM');
    startBtn.onclick = () => { if (running) stopRun('Anh đã bấm dừng.'); else startRun(); };
    panel.appendChild(startBtn);

    const idRow = el('div', 'display:flex;gap:8px;margin-top:8px');
    const idBtnCss = 'flex:1;padding:9px 4px;border:1px solid #e4e6eb;border-radius:9px;background:#f0f2f5;' +
      'font-size:13px;font-weight:600;cursor:pointer;color:#1c1e21';
    const downloadBtn = el('button', idBtnCss, 'Tải danh sách id');
    downloadBtn.onclick = downloadIdList;
    const importBtn = el('button', idBtnCss, 'Nạp danh sách id');
    const fileInput = el('input', 'display:none');
    fileInput.type = 'file';
    fileInput.accept = '.json,.txt';
    importBtn.onclick = () => fileInput.click();
    fileInput.onchange = () => {
      if (fileInput.files && fileInput.files[0]) importIdList(fileInput.files[0]);
      fileInput.value = '';
    };
    idRow.append(downloadBtn, importBtn, fileInput);
    panel.appendChild(idRow);

    statusEl = el('div', 'font-size:12.5px;color:#606770;margin-top:10px;line-height:1.45',
      'Mở nhóm → mục Thảo luận, rồi bấm nút đỏ. Bài không đúng điều kiện năm sẽ được bỏ qua.');
    panel.appendChild(statusEl);

    panel._fields = { pauseMin, pauseMax, limit, autoRestart, restartMinutes, deleteYear, apiMode, mobileMode };
    document.body.appendChild(panel);
  }

  function readPanel() {
    if (!panel || !panel._fields) return;
    const f = panel._fields;
    settings.pauseMin = Math.max(0, parseFloat(f.pauseMin.value) || 0);
    settings.pauseMax = Math.max(settings.pauseMin, parseFloat(f.pauseMax.value) || settings.pauseMin);
    settings.limit = Math.max(0, parseInt(f.limit.value, 10) || 0);
    settings.autoRestart = !!f.autoRestart.checked;
    settings.restartMinutes = Math.max(1, parseFloat(f.restartMinutes.value) || 30);
    settings.deleteYear = Math.max(0, parseInt(f.deleteYear.value, 10) || 0);
    settings.apiMode = !!f.apiMode.checked;
    settings.mobileMode = !!f.mobileMode.checked;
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

  function containerOf(btn) {
    const marked = btn.closest('[aria-posinset]') || btn.closest('div[role="article"]');
    if (marked) return marked;
    let n = btn;
    for (let i = 0; i < 16 && n.parentElement; i++) {
      n = n.parentElement;
      if (n.querySelector('[data-ad-rendering-role="profile_name"]') &&
          n.querySelector('[data-ad-rendering-role="story_message"], [data-ad-rendering-role="like_button"]')) {
        return n;
      }
    }
    n = btn;
    for (let i = 0; i < 6 && n.parentElement; i++) n = n.parentElement;
    return n;
  }

  function findPosts() {
    // Nút More options trên mobile không có aria-haspopup, phải tìm theo aria-label.
    const buttons = [...document.querySelectorAll(settings.mobileMode
      ? 'div[role="button"][aria-label^="More options for"]'
      : 'div[role="button"][aria-haspopup="menu"], button[aria-haspopup="menu"]')];
    const posts = [];
    const seen = new Set();
    for (const btn of buttons) {
      const label = norm(btn.getAttribute('aria-label'));
      if (!label || label.includes('bình luận') || label.includes('comment')) continue;
      const isPostMenu = settings.mobileMode
        ? label.startsWith('more options for')
        : (label.includes('bài viết') || label.includes('post')) &&
          MENU_HINTS.some((hint) => label.includes(hint));
      if (!isPostMenu || !visible(btn)) continue;
      const container = containerOf(btn);
      if (!container || seen.has(container) || container.dataset.xbnDone) continue;
      seen.add(container);
      posts.push({ btn, container });
    }
    return posts;
  }

  function yearFromText(text) {
    const t = norm(text);
    if (!t) return null;
    const now = new Date();
    let m = t.match(/\b(19|20)\d{2}\b/);
    if (m) return parseInt(m[0], 10);
    if (/(vừa xong|just now|hôm nay|today|hôm qua|yesterday)/.test(t)) return now.getFullYear();
    if (/\d{1,2}\s*tháng\s*\d{1,2}/.test(t) ||
        /(january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2}/.test(t)) {
      return now.getFullYear();
    }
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
    const described = [...article.querySelectorAll('a[aria-describedby]')];
    for (const a of described) {
      const target = document.getElementById(a.getAttribute('aria-describedby'));
      const y = target && yearFromText(target.textContent);
      if (y) return y;
    }
    const dateTexts = [...article.querySelectorAll('div[aria-hidden="true"], span[aria-hidden="true"]')].slice(0, 60)
      .filter((n) => !n.closest('[aria-label*="Bình luận"], [aria-label*="bình luận"]'))
      .map((n) => norm(n.textContent))
      .filter((t) => t.length < 90 &&
        (/\d{1,2} tháng \d{1,2}, (19|20)\d{2}/.test(t) ||
         /(thứ|chủ nhật)[^,]*, \d{1,2} tháng/.test(t)));
    for (const t of dateTexts) {
      const y = yearFromText(t);
      if (y) return y;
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
    const titled = [...article.querySelectorAll('[title]')].slice(0, 12);
    for (const t of titled) {
      const y = yearFromText(t.getAttribute('title'));
      if (y) return y;
    }
    return null;
  }

  function skipReason(article) {
    if (settings.deleteYear > 0) {
      const y = postYear(article);
      if (y == null) return 'không đọc được năm của bài';
      if (y > settings.deleteYear) return 'bài năm ' + y + ', mới hơn năm ' + settings.deleteYear;
    }
    return '';
  }

  function shouldSkip(article) {
    if (settings.deleteYear > 0) {
      const y = postYear(article);
      if (y == null || y > settings.deleteYear) return true;
    }
    return false;
  }

  async function waitFor(fn, timeoutMs) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const v = fn();
      if (v) return v;
      await sleep(100);
    }
    return null;
  }

  function findDeleteItem() {
    const items = [...document.querySelectorAll('[role="menuitem"], [role="menu"] [role="button"]')]
      .filter(visible);
    let best = null;
    let bestScore = Infinity;
    for (const item of items) {
      const firstLine = norm((item.innerText || item.getAttribute('aria-label') || '').split('\n')[0]);
      if (!firstLine) continue;
      // Never the variant that also bans/blocks the author.
      if (/cấm|chặn|\bban\b|\bblock\b/.test(firstLine)) continue;
      for (let idx = 0; idx < DELETE_LABELS.length; idx++) {
        const label = DELETE_LABELS[idx];
        let score = null;
        if (firstLine === label) score = idx;
        else if (label.length > 6 && firstLine.startsWith(label)) score = idx + 100;
        if (score !== null && score < bestScore) { bestScore = score; best = item; }
      }
    }
    return best;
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

  function realClick(node) {
    const r = node.getBoundingClientRect();
    const opts = { bubbles: true, cancelable: true, view: window,
      clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
    node.dispatchEvent(new PointerEvent('pointerdown', opts));
    node.dispatchEvent(new MouseEvent('mousedown', opts));
    node.dispatchEvent(new PointerEvent('pointerup', opts));
    node.dispatchEvent(new MouseEvent('mouseup', opts));
    node.click();
  }

  function menuOpen() {
    return [...document.querySelectorAll('[role="menu"]')].some(visible);
  }
  function menuLabels() {
    return [...document.querySelectorAll('[role="menuitem"]')]
      .filter(visible)
      .map((n) => norm((n.innerText || '').split('\n')[0]))
      .filter(Boolean).slice(0, 8).join(' · ');
  }

  async function deleteOne(post) {
    const btn = post.btn;
    // Cuộn đúng nút menu vào giữa màn hình (trang bài viết hay tự cuộn
    // xuống phần bình luận, nút menu nằm phía trên ngoài màn hình).
    btn.scrollIntoView({ block: 'center' });
    await sleep(settings.mobileMode ? 250 : 600);
    const r = btn.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) {
      window.scrollBy(0, r.top - window.innerHeight / 2);
      await sleep(400);
    }

    if (settings.mobileMode) {
      realClick(btn);
      const delBtn = await waitFor(() => [...document.querySelectorAll(
        'div[role="button"][aria-label="Delete Post"], div[role="button"][aria-label="Xóa bài viết"], div[role="button"][aria-label="Xoá bài viết"]')]
        .find(visible), 15000);
      if (!delBtn) return 'no-delete-item:không thấy nút Delete Post sau 15 giây';
      realClick(delBtn);
      const submitBtn = await waitFor(() => [...document.querySelectorAll(
        'div[role="button"][aria-label="Submit"], div[role="button"][aria-label="Gửi"], div[role="button"][aria-label="Xác nhận"]')]
        .find(visible), 15000);
      if (!submitBtn) return 'no-confirm:không thấy nút Submit sau 15 giây';
      realClick(submitBtn);
      await sleep(800);
      return 'deleted';
    }

    const attempts = [
      () => realClick(btn),
      () => {
        btn.focus();
        for (const type of ['keydown', 'keypress', 'keyup']) {
          btn.dispatchEvent(new KeyboardEvent(type,
            { key: 'Enter', code: 'Enter', keyCode: 13, bubbles: true, cancelable: true }));
        }
      },
      () => { const inner = btn.querySelector('svg') || btn.firstElementChild; if (inner) realClick(inner); },
      () => btn.click()
    ];
    let item = null;
    for (let i = 0; i < attempts.length && !item; i++) {
      attempts[i]();
      // Menu Facebook tải chậm: chờ tới 10 giây cho mục xóa hiện ra.
      // Trong lúc chờ không click lại, click nữa sẽ đóng menu đang tải.
      item = await waitFor(findDeleteItem, 10000);
      if (!item && menuOpen()) {
        // Menu đã mở nhưng không có nút xóa: dừng ngay, báo rõ menu có gì.
        const labels = menuLabels();
        closeMenu();
        await sleep(400);
        return 'no-delete-item:' + labels;
      }
    }
    if (!item) { closeMenu(); await sleep(400); return 'menu-not-open'; }
    realClick(item);
    const confirm = await waitFor(findConfirmButton, 5000);
    if (confirm) {
      realClick(confirm);
      await waitFor(() => !post.container.isConnected || !findConfirmButton(), 4000);
      await sleep(600);
      return 'deleted';
    }
    const gone = await waitFor(() => !post.container.isConnected, 3000);
    return gone ? 'deleted' : 'no-confirm';
  }

  // ---------- Chạy ----------
  async function startRun() {
    readPanel();
    if (!/\/groups\//.test(location.pathname)) {
      setStatus('Anh đang không ở trang nhóm. Mở nhóm → mục Thảo luận rồi bấm lại nhé.');
      return;
    }
    if (settings.deleteYear > 0 &&
        (settings.deleteYear < 2000 || settings.deleteYear > new Date().getFullYear())) {
      setStatus('Năm ' + settings.deleteYear + ' không hợp lệ. Anh nhập năm từ 2000 đến ' +
        new Date().getFullYear() + ', hoặc 0 để xóa mọi năm.');
      return;
    }
    if (settings.apiMode) { startApiRun(); return; }
    running = true; stopFlag = false; deleted = 0; skipped = 0;
    refreshButton();
    setResume(!!settings.autoRestart);
    if (settings.autoRestart) {
      clearTimeout(reloadTimer);
      reloadTimer = setTimeout(() => location.reload(), settings.restartMinutes * 60000);
    }
    let emptyRounds = 0;
    let failStreak = 0;

    while (!stopFlag) {
      if (settings.limit > 0 && deleted >= settings.limit) {
        stopRun('Đã xóa đủ ' + deleted + ' bài theo giới hạn. Dừng tại đây.');
        return;
      }
      const posts = findPosts();
      let next = null;
      let skippedNow = 0;
      let lastReason = '';
      for (const post of posts) {
        if (settings.deleteYear > 0) {
          const y = postYear(post.container);
          if (y == null || y > settings.deleteYear) {
            post.container.dataset.xbnDone = 'skip';
            skipped++; skippedNow++;
            lastReason = y == null ? 'không đọc được năm của bài'
              : 'bài năm ' + y + ', mới hơn năm ' + settings.deleteYear;
            continue;
          }
        }
        next = post;
        break;
      }

      if (!next) {
        if (skippedNow > 0) {
          emptyRounds = 0;
          setStatus('Bỏ qua ' + skippedNow + ' bài (' + lastReason + '), cuộn tiếp… Đã xóa ' +
            deleted + ', bỏ qua ' + skipped + '.');
          window.scrollBy(0, window.innerHeight * 2.5);
          await sleep(900);
          continue;
        }
        emptyRounds++;
        if (emptyRounds > 6) {
          stopRun('Không còn bài nào để xóa nữa. Đã xóa ' + deleted + ' bài, bỏ qua ' + skipped + ' bài.');
          return;
        }
        setStatus('Đang cuộn xuống tìm thêm bài… Đã xóa ' + deleted + ' bài.');
        window.scrollBy(0, window.innerHeight * 2.5);
        await sleep(1500);
        continue;
      }
      emptyRounds = 0;

      setStatus('Đang xóa bài thứ ' + (deleted + 1) + '…');
      const result = await deleteOne(next);
      if (result === 'deleted') {
        deleted++;
        failStreak = 0;
        if (next.container.isConnected) next.container.dataset.xbnDone = 'deleted';
        setStatus('Đã xóa ' + deleted + ' bài' + (skipped ? ', bỏ qua ' + skipped + ' bài' : '') + '.');
      } else {
        next.container.dataset.xbnDone = 'fail';
        skipped++;
        failStreak++;
        setStatus((result === 'no-confirm'
          ? 'Đã bấm xóa nhưng không thấy hộp xác nhận và bài vẫn còn, bỏ qua bài này. '
          : 'Bài này không thấy nút xóa trong menu, bỏ qua. ') +
          'Đã xóa ' + deleted + ' bài, bỏ qua ' + skipped + ' bài.');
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

  // ---------- Chế độ API ----------
  function queueGet() {
    return new Promise((resolve) => {
      try { chrome.storage.local.get(['xbnQueue'], (r) => resolve(r && r.xbnQueue || null)); }
      catch (e) { resolve(null); }
    });
  }
  function queueSet(q) {
    return new Promise((resolve) => {
      try {
        if (q) chrome.storage.local.set({ xbnQueue: q }, resolve);
        else chrome.storage.local.remove('xbnQueue', resolve);
      } catch (e) { resolve(); }
    });
  }
  function postUrl(group, postId) {
    const host = settings.mobileMode ? 'm.facebook.com' : 'web.facebook.com';
    return 'https://' + host + '/groups/' + group + '/posts/' + postId + '/';
  }


  // Quét API ngay trong content script (không qua background, tránh service
  // worker bị Chrome tắt giữa chừng khi quét lâu).
  async function apiScanLocal(deleteYear, cap) {
    const html = document.documentElement.innerHTML;
    const dtsg = (html.match(/"DTSGInitialData",\[\],\{"token":"([^"]+)"/) || [])[1];
    const lsd = (html.match(/"LSD",\[\],\{"token":"([^"]+)"/) || [])[1];
    const groupId = groupIdOf(location.pathname);
    const userId = (document.cookie.match(/c_user=(\d+)/) || [])[1];
    if (!dtsg || !lsd || !groupId || !userId) return { ok: false, error: 'không lấy được token trang' };

    const pv = {
      '__relay_internal__pv__GHLShouldChangeAdIdFieldNamerelayprovider': true,
      '__relay_internal__pv__GHLShouldChangeSponsoredDataFieldNamerelayprovider': true,
      '__relay_internal__pv__CometFeedStory_enable_reactor_facepilerelayprovider': false,
      '__relay_internal__pv__CometFeedStory_enable_post_permalink_white_space_clickrelayprovider': false,
      '__relay_internal__pv__CometUFICommentActionLinksRewriteEnabledrelayprovider': true,
      '__relay_internal__pv__IsWorkUserrelayprovider': false,
      '__relay_internal__pv__CometUFICommentAvatarStickerAnimatedImagerelayprovider': false,
      '__relay_internal__pv__CometUFICommentActionLinkStableIDsrelayprovider': false,
      '__relay_internal__pv__ShowWorkplaceAgentAttributionrelayprovider': false,
      '__relay_internal__pv__TestPilotShouldIncludeDemoAdUseCaserelayprovider': false,
      '__relay_internal__pv__FBReels_deprecate_short_form_video_context_gkrelayprovider': true,
      '__relay_internal__pv__CometUFI_dedicated_comment_routable_dialog_gkrelayprovider': true,
      '__relay_internal__pv__FBReels_enable_view_dubbed_audio_type_gkrelayprovider': true,
      '__relay_internal__pv__CometFeedShareMedia_shouldPrefetchShareImagerelayprovider': false,
      '__relay_internal__pv__CometImmersivePhotoCanUserDisable3DMotionrelayprovider': false,
      '__relay_internal__pv__WorkCometIsEmployeeGKProviderrelayprovider': false,
      '__relay_internal__pv__IsMergQAPollsrelayprovider': false,
      '__relay_internal__pv__FBReelsMediaFooter_comet_enable_reels_ads_gkrelayprovider': true,
      '__relay_internal__pv__CometUFIReactionsEnableShortNamerelayprovider': false,
      '__relay_internal__pv__CometUFICommentAutoTranslationTyperelayprovider': 'AUTO_TRANSLATE',
      '__relay_internal__pv__GeminiUFISaveToKnowledgeHubGKrelayprovider': false,
      '__relay_internal__pv__CometUFIShareActionMigrationrelayprovider': true,
      '__relay_internal__pv__CometUFISingleLineUFIrelayprovider': true,
      '__relay_internal__pv__relay_provider_comet_ufi_ssr_seo_deferrelayprovider': true,
      '__relay_internal__pv__FBReelsIFUTileContent_reelsIFUPlayOnHoverrelayprovider': true,
      '__relay_internal__pv__GroupsCometGYSJFeedItemHeightrelayprovider': 206,
      '__relay_internal__pv__StoriesShouldEnablePhotosensitiveContentWarningrelayprovider': true,
      '__relay_internal__pv__ShouldEnableBakedInTextStoriesrelayprovider': false,
      '__relay_internal__pv__StoriesShouldIncludeFbNotesrelayprovider': true
    };
    const base = {
      count: 20,
      cursor: (html.match(/"end_cursor":"([^"]+)"/) || [])[1] || null,
      feedLocation: 'GROUP', feedType: 'DISCUSSION', feedbackSource: 0,
      filterTopicId: null, focusCommentID: null,
      privacySelectorRenderLocation: 'COMET_STREAM', referringStoryRenderLocation: null,
      renderLocation: 'group', scale: 1, sortingSetting: 'CHRONOLOGICAL',
      stream_initial_count: 1, useDefaultActor: false,
      youthIntegrityHostID: groupId, id: groupId, ...pv
    };

    const targets = [];
    const seen = new Set();
    let skipped = 0;
    let scanned = 0;

    let cursor = null;
    for (let page = 0; !stopFlag; page++) {
      let res = null;
      try {
        res = await chrome.runtime.sendMessage(
          { type: 'xbn-api-page', reset: page === 0, cursor });
      } catch (e) { res = { ok: false, error: String(e && e.message || e) }; }
      if (!res || !res.ok) {
        return { ok: false, error: (res && res.error) || 'không gọi được API' };
      }
      const text = res.text;
      const posts = [];
      let endCursor = null;
      const collect = (o) => {
        if (!o || typeof o !== 'object') return;
        if (o.creation_time && o.id) posts.push(o);
        for (const v of Object.values(o)) collect(v);
      };
      for (const line of text.split('\n')) {
        if (!line.trim()) continue;
        try {
          const json = JSON.parse(line);
          collect(json);
          const m = JSON.stringify(json).match(/"end_cursor":"([^"]+)"/);
          if (m) endCursor = m[1];
        } catch (e) {}
      }
      for (const post of posts) {
        if (seen.has(post.id)) continue;
        seen.add(post.id);
        scanned++;
        const year = new Date(post.creation_time * 1000).getFullYear();
        if (deleteYear > 0 && year > deleteYear) { skipped++; continue; }
        let postId = post.post_id ? String(post.post_id) : '';
        if (!postId) {
          try {
            const decoded = atob(post.id.replace(/-/g, '+').replace(/_/g, '/'));
            postId = (decoded.match(/VK:(\d+)/) || [])[1] || '';
          } catch (e) {}
        }
        if (postId) targets.push({ postId, year });
        if (targets.length >= cap) break;
      }
      try {
        chrome.storage.local.set({ xbnLastScan: { group: groupIdOf(location.pathname), items: targets } });
      } catch (e) {}
      setStatus('Đang quét API… đã xem ' + scanned + ' bài, tìm thấy ' + targets.length +
        ' bài cần xóa' + (skipped ? ', bỏ qua ' + skipped + ' bài mới hơn' : '') + '.');
      if (targets.length >= cap || !endCursor) break;
      cursor = endCursor;
      await sleep(600);
    }
    return { ok: true, targets, skipped, scanned };
  }

  function downloadIdList() {
    try {
      chrome.storage.local.get(['xbnQueue', 'xbnLastScan'], (r) => {
        const data = (r && r.xbnQueue && r.xbnQueue.items && r.xbnQueue.items.length)
          ? r.xbnQueue : (r && r.xbnLastScan);
        if (!data || !data.items || !data.items.length) {
          setStatus('Chưa có danh sách id nào. Anh chạy quét API trước nhé.');
          return;
        }
        const lines = data.items.map((it) =>
          it.postId + '\t' + it.year + '\t' + postUrl(data.group, it.postId));
        const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'danh-sach-id-bai-can-xoa-' + data.group + '.txt';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        setStatus('Đã tải danh sách ' + data.items.length + ' id bài cần xóa.');
      });
    } catch (e) { setStatus('Không tải được danh sách id.'); }
  }

  async function importIdList(file) {
    readPanel();
    const group = groupIdOf(location.pathname);
    if (!group) {
      setStatus('Anh mở trang nhóm trước rồi mới nạp danh sách id nhé.');
      return;
    }
    let text = '';
    try { text = await file.text(); } catch (e) {}
    let items = [];
    try {
      const data = JSON.parse(text);
      const arr = Array.isArray(data) ? data : (data.items || []);
      items = arr.map((it) => ({
        postId: String(it.postId || it.id || ''),
        year: parseInt(it.year, 10) || 0
      })).filter((it) => /^\d+$/.test(it.postId));
    } catch (e) {
      // File text: mỗi dòng id, hoặc id + năm + link cách nhau bằng tab/khoảng trắng.
      items = text.split('\n').map((line) => {
        const m = line.match(/(\d{8,})/);
        if (!m) return null;
        const y = line.match(/\b(19|20)\d{2}\b/);
        return { postId: m[1], year: y ? parseInt(y[0], 10) : 0 };
      }).filter(Boolean);
    }
    const seen = new Set();
    items = items.filter((it) => !seen.has(it.postId) && seen.add(it.postId));
    if (!items.length) {
      setStatus('Không đọc được id nào trong file. File JSON dạng [{\"postId\": \"...\", \"year\": 2021}] hoặc text mỗi dòng một id.');
      return;
    }
    const queue = { group, items, idx: 0, deleted: 0, skipped: 0, failed: 0 };
    await queueSet(queue);
    try { chrome.storage.local.set({ xbnLastScan: { group, items } }); } catch (e) {}
    setStatus('Đã nạp ' + items.length + ' id bài. Bắt đầu xóa từng bài…');
    await sleep(800);
    location.href = postUrl(group, items[0].postId);
  }

  async function startApiRun() {
    running = true; stopFlag = false; deleted = 0; skipped = 0;
    refreshButton();
    setResume(!!settings.autoRestart);
    const group = groupIdOf(location.pathname);
    const cap = settings.limit > 0 ? settings.limit : Infinity;
    setStatus('Đang quét bài bằng API' +
      (settings.deleteYear > 0 ? ' (chỉ lấy bài từ năm ' + settings.deleteYear + ' trở về trước)' : '') +
      '… Nhóm nhiều bài có thể mất vài phút, anh cứ để trang mở.');
    const res = await apiScanLocal(settings.deleteYear, cap);
    if (stopFlag) return;
    if (!res || !res.ok) {
      stopRun('Quét API không được (' + ((res && res.error) || 'không rõ') +
        '). Anh tắt Chế độ API để chạy kiểu cuộn trang, hoặc F5 rồi thử lại.');
      return;
    }
    skipped = res.skipped || 0;
    if (!res.targets || !res.targets.length) {
      stopRun('Quét API xong: đã xem ' + (res.scanned || 0) + ' bài' +
        (skipped ? ', tất cả đều mới hơn năm ' + settings.deleteYear : '') +
        ', không còn bài nào đúng điều kiện để xóa.');
      return;
    }
    const queue = { group, items: res.targets, idx: 0, deleted: 0, skipped, failed: 0 };
    await queueSet(queue);
    setStatus('Quét xong: tìm thấy ' + res.targets.length + ' bài cần xóa' +
      (skipped ? ' (bỏ qua ' + skipped + ' bài mới hơn)' : '') + '. Bắt đầu xóa từng bài…');
    await sleep(800);
    location.href = postUrl(group, res.targets[0].postId);
  }

  async function processQueue(queue) {
    buildPanel();
    running = true; stopFlag = false;
    deleted = queue.deleted; skipped = queue.skipped;
    refreshButton();
    const item = queue.items[queue.idx];
    setStatus('Đang xóa bài ' + (queue.idx + 1) + '/' + queue.items.length +
      ' (năm ' + item.year + ')… Đã xóa ' + queue.deleted + ' bài.');
    // Chỉ xóa khi xác định đúng bài trong hàng đợi:
    // 1) nút menu nằm trong hộp thoại bài viết, hoặc
    // 2) khối bài viết chứa link có đúng id bài đang chờ.
    // Không lấy bài đầu tiên ở trang nhóm phía sau hộp thoại — hộp thoại
    // chưa kịp hiện thì chờ đủ 8 giây, vẫn không xác định được thì bỏ qua.
    // Chỉ khi trang chỉ có đúng 1 bài (trang bài viết đứng riêng) mới lấy bài đó.
    const currentId = String(item.postId);
    let lastPosts = [];
    const post = await waitFor(() => {
      const posts = findPosts();
      lastPosts = posts;
      if (settings.mobileMode) return posts[0] || null;
      return posts.find((x) => x.btn.closest('[role="dialog"]')) ||
        posts.find((x) => [...x.container.querySelectorAll('a[href]')]
          .some((a) => (a.getAttribute('href') || '').includes(currentId))) ||
        null;
    }, 8000) || (lastPosts.length === 1 ? lastPosts[0] : null);
    let result = 'no-post';
    if (post) {
      setStatus('Đã thấy nút menu của bài ' + (queue.idx + 1) + '/' + queue.items.length +
        ', đang click xóa…');
      try {
        result = await deleteOne(post);
      } catch (e) {
        // Lỗi bất ngờ cũng phải chuyển bài tiếp theo, không đứng mãi ở bài này.
        result = 'error:' + ((e && e.message) || e);
      }
    } else {
      setStatus('Không xác định được đúng bài này, bỏ qua chuyển bài tiếp theo…');
    }
    if (stopFlag) return;
    if (result === 'deleted') queue.deleted++;
    else {
      queue.failed++;
      const reason = result === 'no-post' ? 'không xác định được đúng bài trong hàng đợi'
        : result.startsWith('error:') ? 'lỗi khi xóa (' + result.slice(6) + ')'
        : result === 'menu-not-open' ? 'click mãi menu không mở'
        : result.startsWith('no-delete-item')
          ? 'menu không có nút xóa' + (result.slice(15) ? ' (menu có: ' + result.slice(15) + ')' : '')
          : 'không thấy hộp xác nhận xóa';
      setStatus('Bài ' + (queue.idx + 1) + '/' + queue.items.length + ': ' + reason +
        ', bỏ qua chuyển bài tiếp theo…');
    }
    queue.idx++;
    queue.tries = 0;
    await queueSet(queue);
    const pause = settings.pauseMin + Math.random() * Math.max(0, settings.pauseMax - settings.pauseMin);
    if (pause > 0) await sleep(pause * 1000);
    if (stopFlag) return;
    if (queue.idx < queue.items.length) {
      location.href = postUrl(queue.group, queue.items[queue.idx].postId);
    } else {
      await queueSet(null);
      try {
        chrome.storage.local.set({ xbnDoneMsg: 'Xóa xong đợt API: đã xóa ' + queue.deleted +
          ' bài' + (queue.failed ? ', không xóa được ' + queue.failed + ' bài' : '') +
          (queue.skipped ? ', bỏ qua ' + queue.skipped + ' bài mới hơn' : '') + '.' });
      } catch (e) {}
      location.href = 'https://web.facebook.com/groups/' + queue.group + '/';
    }
  }

  function stopRun(message) {
    stopFlag = true;
    running = false;
    if (message && message.includes('bấm dừng')) {
      try { chrome.storage.local.remove('xbnQueue'); } catch (e) {}
    }
    if (settings.autoRestart && message && message.includes('bấm dừng')) {
      settings.autoRestart = false;
      saveSettings();
      if (panel && panel._fields) panel._fields.autoRestart.checked = false;
    }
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

  loadSettings().then(async () => {
    const queue = await queueGet();
    if (queue && queue.items && queue.idx < queue.items.length) {
      const currentId = String(queue.items[queue.idx].postId);
      // Facebook hay chuyển hướng link bài viết sang dạng khác
      // (/permalink/, story_fbid=...), nên chỉ cần id bài có trong URL là xử lý.
      if (location.href.includes(currentId)) {
        processQueue(queue);
        return;
      }
      // Đang ở trang nhóm mà hàng đợi còn dở: nhảy tiếp tới bài đang chờ xóa,
      // không quét lại từ đầu.
      if (groupIdOf(location.pathname) === String(queue.group) &&
          !/\/posts\/|\/permalink\//.test(location.pathname)) {
        // Bài không còn tồn tại thì Facebook đá về trang nhóm. Đếm số lần
        // bị đá về: quá 2 lần với cùng một bài thì bỏ qua, chuyển bài khác,
        // không lặp lại link đó mãi.
        queue.tries = (queue.tries || 0) + 1;
        let skippedMsg = '';
        if (queue.tries > 2) {
          queue.idx++;
          queue.failed = (queue.failed || 0) + 1;
          queue.tries = 0;
          skippedMsg = 'Bài trước không còn tồn tại, đã bỏ qua. ';
          if (queue.idx >= queue.items.length) {
            await queueSet(null);
            buildPanel();
            setStatus(skippedMsg + 'Hàng đợi đã hết. Đã xóa ' + (queue.deleted || 0) +
              ' bài, không xóa được ' + (queue.failed || 0) + ' bài.');
            return;
          }
        }
        await queueSet(queue);
        buildPanel();
        setStatus(skippedMsg + 'Còn ' + (queue.items.length - queue.idx) +
          ' bài trong hàng đợi xóa, chuyển tới bài tiếp theo…');
        const nextId = String(queue.items[queue.idx].postId);
        setTimeout(() => { location.href = postUrl(queue.group, nextId); }, 1200);
        return;
      }
    }
    try {
      chrome.storage.local.get(['xbnDoneMsg'], (r) => {
        if (r && r.xbnDoneMsg && /\/groups\//.test(location.pathname)) {
          buildPanel();
          setStatus(r.xbnDoneMsg);
          chrome.storage.local.remove('xbnDoneMsg');
        }
      });
    } catch (e) {}
    if (settings.autoRestart && /\/groups\//.test(location.pathname)) {
      buildPanel();
      setStatus('Đã nhận nhóm này, tự chạy sau 3 giây… Muốn dừng hẳn thì bấm DỪNG LẠI.');
      setTimeout(() => { if (!running) startRun(); }, 3000);
    }
  });
})();
