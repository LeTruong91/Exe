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
