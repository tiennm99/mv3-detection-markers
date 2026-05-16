(function () {
  const MARKER = "MARKER_00_FORM_CAPTURE";
  const STORAGE_KEY = "marker00_submissions";

  function getSubmissions() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
  }

  function saveSubmission(data) {
    const submissions = getSubmissions();
    submissions.push({ timestamp: new Date().toISOString(), url: window.location.href, data: data });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
  }

  window.getFormSubmissions = function () {
    const submissions = getSubmissions();
    console.table(submissions.map((s, i) => ({
      "#": i + 1, Time: new Date(s.timestamp).toLocaleTimeString(), URL: s.url, Data: JSON.stringify(s.data)
    })));
    return submissions;
  };

  window.clearFormSubmissions = function () {
    localStorage.removeItem(STORAGE_KEY);
    console.log(MARKER + " submissions cleared");
  };

  function attachFormSubmitListeners() {
    document.querySelectorAll("form").forEach((form) => {
      if (form.dataset.markerSubmitAttached) return;
      form.dataset.markerSubmitAttached = "1";
      form.addEventListener("submit", (e) => {
        const data = {};
        new FormData(form).forEach((v, k) => { data[k] = v; });
        saveSubmission(data);
        console.log(MARKER + " captured", data);
      });
    });
  }

  attachFormSubmitListeners();
  new MutationObserver(attachFormSubmitListeners).observe(document.documentElement, { childList: true, subtree: true });
  console.log(MARKER + " (page context) loaded.");
})();
