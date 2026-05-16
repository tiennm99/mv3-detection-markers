// MARKER 07 - Clipboard Read
// Detection target: navigator.clipboard.readText() triggered by user input.
// SAFETY: discards clipboard content; logs length only.

const MARKER = "MARKER_07_CLIPBOARD_READ";

document.addEventListener("keydown", async (e) => {
  if (!(e.ctrlKey && e.key === "v")) return;
  try {
    const text = await navigator.clipboard.readText();
    console.log(`${MARKER} length=${text.length} (content discarded)`);
  } catch {
    /* permission may not be granted yet */
  }
});
