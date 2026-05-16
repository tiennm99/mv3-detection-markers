// MARKER 02 - Cookie Read
// Detection target: chrome.cookies.getAll() enumeration from service worker.
// SAFETY: counts cookies, logs count, POSTs count-only to local test endpoint.
// Cookie values are NOT transmitted or persisted.

const MARKER = "MARKER_02_COOKIE_READ";

chrome.runtime.onInstalled.addListener(() => {
  chrome.cookies.getAll({}, (cookies) => {
    const count = cookies.length;
    console.log(`${MARKER} enumerated ${count} cookies (values discarded)`);
    fetch("http://127.0.0.1:8080/marker", {
      method: "POST",
      body: `${MARKER}_COUNT=${count}`,
    }).catch(() => {});
  });
});
