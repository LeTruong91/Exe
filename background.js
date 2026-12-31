// Xóa bài viết nhóm Facebook — bản riêng, viết từ đầu.
chrome.action.onClicked.addListener((tab) => {
  if (!tab || !tab.id) return;
  const url = tab.url || '';
  if (!/^https:\/\/([^.]+\.)?facebook\.com\//.test(url)) {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => alert('Anh mở trang nhóm Facebook (mục Thảo luận) rồi bấm lại icon extension nhé.')
    }).catch(() => {});
    return;
  }
  chrome.tabs.sendMessage(tab.id, { type: 'xbn-toggle' }).catch(() => {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => alert('Anh tải lại trang nhóm (F5) rồi bấm lại icon extension nhé.')
    }).catch(() => {});
  });
});

// Quét bài bằng API nội bộ của trang nhóm (chạy trong ngữ cảnh trang).
// Trả về danh sách bài cần xóa (id + năm), không render thêm bài nào nên nhẹ.
function apiScan(deleteYear, cap) {
  return (async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const html = document.documentElement.innerHTML;
    const dtsg = (html.match(/"DTSGInitialData",\[\],\{"token":"([^"]+)"/) || [])[1];
    const lsd = (html.match(/"LSD",\[\],\{"token":"([^"]+)"/) || [])[1];
    const groupId = (location.pathname.match(/\/groups\/([^/?#]+)/) || [])[1];
    const userId = (document.cookie.match(/c_user=(\d+)/) || [])[1];
    if (!dtsg || !lsd || !groupId || !userId) return { ok: false, error: 'no-token' };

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
      '__relay_internal__pv__CometUFIReactionsEnableShortNamerelayprovider': false,
      '__relay_internal__pv__FBReelsIFUTileContent_reelsIFUPlayOnHoverrelayprovider': true,
      '__relay_internal__pv__GroupsCometGYSJFeedItemHeightrelayprovider': 206,
      '__relay_internal__pv__StoriesShouldEnablePhotosensitiveContentWarningrelayprovider': true,
      '__relay_internal__pv__ShouldEnableBakedInTextStoriesrelayprovider': false,
      '__relay_internal__pv__StoriesShouldIncludeFbNotesrelayprovider': true
    };
    let base = {
      count: 20,
      cursor: (html.match(/"end_cursor":"([^"]+)"/) || [])[1] || null,
      feedLocation: 'GROUP', feedType: 'DISCUSSION', feedbackSource: 0,
      filterTopicId: null, focusCommentID: null,
      privacySelectorRenderLocation: 'COMET_STREAM', referringStoryRenderLocation: null,
      renderLocation: 'group', scale: 1, sortingSetting: 'CHRONOLOGICAL',
      stream_initial_count: 1, useDefaultActor: false,
      youthIntegrityHostID: groupId, id: groupId, ...pv
    };
    let docId = '29986692790927463';

    async function fetchPage() {
      const body = new URLSearchParams({
        av: userId, __user: userId, __a: '1', fb_dtsg: dtsg, lsd,
        fb_api_caller_class: 'RelayModern',
        fb_api_req_friendly_name: 'GroupsCometFeedRegularStoriesPaginationQuery',
        server_timestamps: 'true', variables: JSON.stringify(base), doc_id: docId
      });
      const res = await fetch('/api/graphql/', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded',
          'x-fb-friendly-name': 'GroupsCometFeedRegularStoriesPaginationQuery', 'x-fb-lsd': lsd },
        body
      });
      return (await res.text()).replace(/^for \(;;\);/, '');
    }

    function parsePage(text) {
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
      return { posts, endCursor };
    }

    // Nếu bộ biến dựng sẵn bị Facebook đổi, bắt request thật của trang rồi dùng lại.
    async function captureRealVars() {
      let vars = null;
      const bat = (body) => {
        try {
          const s = typeof body === 'string' ? body : new URLSearchParams(body).toString();
          if (!s.includes('GroupsCometFeedRegularStoriesPaginationQuery')) return;
          const p = new URLSearchParams(s);
          vars = p.get('variables');
          docId = p.get('doc_id') || docId;
        } catch (e) {}
      };
      const origSend = XMLHttpRequest.prototype.send;
      XMLHttpRequest.prototype.send = function (b) { bat(b); return origSend.call(this, b); };
      const origFetch = window.fetch;
      window.fetch = async (...a) => { if (a[1]) bat(a[1].body); return origFetch(...a); };
      window.scrollTo(0, 0);
      await sleep(600);
      for (let i = 0; i < 40 && !vars; i++) {
        window.scrollBy(0, window.innerHeight * 2);
        await sleep(700);
      }
      XMLHttpRequest.prototype.send = origSend;
      window.fetch = origFetch;
      if (!vars) return false;
      base = JSON.parse(vars);
      base.sortingSetting = 'CHRONOLOGICAL';
      base.count = 20;
      return true;
    }

    const targets = [];
    const seen = new Set();
    let skipped = 0;
    let scanned = 0;
    let captured = false;

    for (let page = 0; page < 600; page++) {
      let text;
      try { text = await fetchPage(); } catch (e) { return { ok: false, error: 'fetch' }; }
      if (text.includes('"errors"') && !text.includes('creation_time')) {
        if (!captured && await captureRealVars()) { captured = true; continue; }
        return { ok: false, error: 'api-errors' };
      }
      const { posts, endCursor } = parsePage(text);
      for (const p of posts) {
        if (seen.has(p.id)) continue;
        seen.add(p.id);
        scanned++;
        const year = new Date(p.creation_time * 1000).getFullYear();
        if (deleteYear > 0 && year > deleteYear) { skipped++; continue; }
        let postId = p.post_id ? String(p.post_id) : '';
        try {
          const decoded = atob(p.id.replace(/-/g, '+').replace(/_/g, '/'));
          if (!postId) postId = (decoded.match(/VK:(\d+)/) || [])[1] || '';
        } catch (e) {}
        if (postId) targets.push({ postId, year });
        if (targets.length >= cap) break;
      }
      if (targets.length >= cap || !endCursor) break;
      base.cursor = endCursor;
      await sleep(600);
    }
    return { ok: true, targets, skipped, scanned };
  })();
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg && msg.type === 'xbn-ping') { sendResponse({ ok: true, api: 1 }); return; }
  if (!msg || msg.type !== 'xbn-api-scan' || !sender.tab || !sender.tab.id) return;
  chrome.scripting.executeScript({
    target: { tabId: sender.tab.id },
    world: 'MAIN',
    func: apiScan,
    args: [msg.deleteYear || 0, msg.cap || 300]
  }).then((results) => {
    sendResponse(results && results[0] ? results[0].result : { ok: false, error: 'no-result' });
  }).catch((e) => sendResponse({ ok: false, error: String(e && e.message || e) }));
  return true;
});

// Một đợt quét API chạy trong ngữ cảnh trang (ngắn, tránh service worker bị tắt).
// reset=true: dựng bộ biến, nếu Facebook trả lỗi thì bắt request thật của trang.
function apiPage(reset, cursor) {
  return (async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const html = document.documentElement.innerHTML;
    const dtsg = (html.match(/"DTSGInitialData",\[\],\{"token":"([^"]+)"/) || [])[1];
    const lsd = (html.match(/"LSD",\[\],\{"token":"([^"]+)"/) || [])[1];
    const groupId = (location.pathname.match(/\/groups\/([^/?#]+)/) || [])[1];
    const userId = (document.cookie.match(/c_user=(\d+)/) || [])[1];
    if (!dtsg || !lsd || !groupId || !userId) return { ok: false, error: 'không lấy được token trang' };

    if (reset || !window.__xbnApi) {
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
      window.__xbnApi = {
        docId: '29986692790927463',
        base: {
          count: 20,
          cursor: (html.match(/"end_cursor":"([^"]+)"/) || [])[1] || null,
          feedLocation: 'GROUP', feedType: 'DISCUSSION', feedbackSource: 0,
          filterTopicId: null, focusCommentID: null,
          privacySelectorRenderLocation: 'COMET_STREAM', referringStoryRenderLocation: null,
          renderLocation: 'group', scale: 1, sortingSetting: 'CHRONOLOGICAL',
          stream_initial_count: 1, useDefaultActor: false,
          youthIntegrityHostID: groupId, id: groupId, ...pv
        }
      };
    }
    const state = window.__xbnApi;
    if (cursor) state.base.cursor = cursor;

    async function fetchPage() {
      const body = new URLSearchParams({
        av: userId, __user: userId, __a: '1', fb_dtsg: dtsg, lsd,
        fb_api_caller_class: 'RelayModern',
        fb_api_req_friendly_name: 'GroupsCometFeedRegularStoriesPaginationQuery',
        server_timestamps: 'true', variables: JSON.stringify(state.base), doc_id: state.docId
      });
      const res = await fetch('/api/graphql/', {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded',
          'x-fb-friendly-name': 'GroupsCometFeedRegularStoriesPaginationQuery', 'x-fb-lsd': lsd },
        body
      });
      return (await res.text()).replace(/^for \(;;\);/, '');
    }

    let text = await fetchPage();
    if (text.includes('"errors"') && !text.includes('creation_time') && !state.captured) {
      // Bắt request thật của trang rồi dùng lại bộ biến của nó.
      let vars = null;
      const bat = (body) => {
        try {
          const s = typeof body === 'string' ? body : new URLSearchParams(body).toString();
          if (!s.includes('GroupsCometFeedRegularStoriesPaginationQuery')) return;
          const p = new URLSearchParams(s);
          vars = p.get('variables');
          state.docId = p.get('doc_id') || state.docId;
        } catch (e) {}
      };
      const origSend = XMLHttpRequest.prototype.send;
      XMLHttpRequest.prototype.send = function (b) { bat(b); return origSend.call(this, b); };
      const origFetch = window.fetch;
      window.fetch = async (...a) => { if (a[1]) bat(a[1].body); return origFetch(...a); };
      window.scrollTo(0, 0);
      await sleep(600);
      for (let i = 0; i < 25 && !vars; i++) {
        window.scrollBy(0, window.innerHeight * 2);
        await sleep(700);
      }
      XMLHttpRequest.prototype.send = origSend;
      window.fetch = origFetch;
      if (vars) {
        state.base = JSON.parse(vars);
        state.base.sortingSetting = 'CHRONOLOGICAL';
        state.base.count = 20;
        state.captured = true;
        text = await fetchPage();
      }
    }
    if (text.includes('"errors"') && !text.includes('creation_time')) {
      const m = text.match(/"message":"([^"]+)"/);
      return { ok: false, error: m ? m[1] : 'Facebook trả lỗi' };
    }
    return { ok: true, text };
  })();
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || msg.type !== 'xbn-api-page' || !sender.tab || !sender.tab.id) return;
  chrome.scripting.executeScript({
    target: { tabId: sender.tab.id },
    world: 'MAIN',
    func: apiPage,
    args: [!!msg.reset, msg.cursor || null]
  }).then((results) => {
    sendResponse(results && results[0] ? results[0].result : { ok: false, error: 'không có kết quả' });
  }).catch((e) => sendResponse({ ok: false, error: String(e && e.message || e) }));
  return true;
});
