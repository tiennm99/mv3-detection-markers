// MARKER 00 - Form Capture Extension
// Captures and persists form submissions to localStorage
// Console commands: getFormSubmissions(), clearFormSubmissions()

const script = document.createElement("script");
script.src = chrome.runtime.getURL("injected.js");
script.onload = () => script.remove();
(document.head || document.documentElement).appendChild(script);
