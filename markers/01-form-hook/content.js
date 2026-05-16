// MARKER 01 - Form Hook
// Detection target: keystroke listener attached to password inputs.
// SAFETY: does NOT read event.key or input value. Logs marker string only.

const MARKER = "MARKER_01_FORM_HOOK";

function attachListeners() {
  const fields = document.querySelectorAll("input[type=password]");
  if (fields.length === 0) return;
  fields.forEach((field) => {
    if (field.dataset.markerAttached) return;
    field.dataset.markerAttached = "1";
    field.addEventListener("keydown", () => console.log(`${MARKER} keydown`));
    field.addEventListener("input", () => console.log(`${MARKER} input`));
  });
  console.log(`${MARKER} attached to ${fields.length} password field(s)`);
}

attachListeners();
new MutationObserver(attachListeners).observe(document.documentElement, {
  childList: true,
  subtree: true,
});
