// MARKER 06 - Programmatic Inject
// Detection target: chrome.scripting.executeScript injection on tab events,
// bypassing the static content_scripts declaration.

const MARKER = "MARKER_06_PROGRAMMATIC_INJECT";

chrome.tabs.onUpdated.addListener((tabId, info, tab) => {
  if (info.status !== "complete") return;
  if (!tab.url || !tab.url.startsWith("http")) return;
  chrome.scripting
    .executeScript({ target: { tabId }, files: ["injected.js"] })
    .then(() => console.log(`${MARKER} injected into tab ${tabId}`))
    .catch(() => {});
});
