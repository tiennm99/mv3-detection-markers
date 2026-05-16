// MARKER 08 - Tab Capture
// Detection target: chrome.tabs.captureVisibleTab.
// SAFETY: capture data URL is discarded immediately, never transmitted.

const MARKER = "MARKER_08_TAB_CAPTURE";

chrome.action.onClicked.addListener(() => {
  chrome.tabs.captureVisibleTab({ format: "png" }, (dataUrl) => {
    if (!dataUrl) return;
    console.log(`${MARKER} captured tab, size=${dataUrl.length} (discarded)`);
  });
});
