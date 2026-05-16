# Contributing to MV3 Detection Markers

Thanks for your interest in improving this defensive-testing toolkit.

## What this project is

A set of **benign** test markers for browser-extension security scanners. Each marker exercises one suspicious-behavior signature without performing real data capture or exfiltration. See `README.md` for the full disclaimer and scope.

## What this project is not

This is **not** a place to add working malware, credential stealers, or any code that captures or transmits real user data. PRs that introduce real exfiltration logic, real keystroke capture, real credential reading, or any payload designed to harm users will be closed without merge.

## How to contribute

### Adding a new marker

Each marker should:

1. Live in its own folder under `markers/`, numbered sequentially (e.g. `markers/10-<short-name>/`).
2. Contain a `manifest.json` declaring **only** the permissions necessary to trigger the detection signal.
3. Use a literal `MARKER_<NN>_<NAME>` console string for identification.
4. **Discard** anything the suspicious API returns (cookie values, clipboard text, screenshots, key strokes, etc.). Log only safe metadata — counts, lengths, byte sizes.
5. Be documented in the marker matrix in `README.md`.

### Improving existing markers

Behavior changes that increase signal strength (e.g. broader trigger conditions an attacker would actually use) are welcome — provided the marker remains benign. Behavior changes that move toward real malware are not.

### Other contributions welcome

- Bug fixes, clarity improvements, typos.
- Detection-tool comparison results (open an issue or discussion).
- New scanner integrations / example reports.

## Pull request checklist

- [ ] No real data capture, exfiltration, or persistent state.
- [ ] No external network endpoints other than `127.0.0.1` / `localhost`.
- [ ] Marker documented in `README.md`.
- [ ] Manifest declares only the minimal necessary permissions for the signal.
- [ ] Conventional commit message (`feat:`, `fix:`, `docs:`, `chore:`).

## Code of conduct

Be kind. Defensive security is a community.
