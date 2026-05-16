// MARKER 03 - Beacon C2
// Detection target: service worker schedules periodic external POST via chrome.alarms.
// SAFETY: body is the literal marker string. No user/system data is read or sent.

const MARKER = "MARKER_03_BEACON_C2";

chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("marker-beacon", { periodInMinutes: 1 });
  console.log(`${MARKER} alarm scheduled`);
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name !== "marker-beacon") return;
  console.log(`${MARKER} beacon fired`);
  fetch("http://127.0.0.1:8080/marker", {
    method: "POST",
    body: MARKER,
  }).catch(() => {});
});
