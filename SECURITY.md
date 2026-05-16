# Security Policy

## Scope

This repository contains **benign** detection markers — test artifacts for browser-extension security scanners. The markers:

- Do not handle real user data.
- Do not contact external services (only `127.0.0.1` for optional local logging).
- Do not implement any working credential-theft or exfiltration logic.

The typical attack-surface concerns therefore do not apply in the usual sense.

## What to report

Please report privately if you find:

- A marker that unintentionally captures or transmits real user data.
- A configuration that could harm a user who loads a marker as instructed in `README.md`.
- Anything else that crosses the educational-use boundary documented in the project README and LICENSE.

## How to report

Open a private security advisory on GitHub, or email **tiennm99@outlook.com** with subject `[mv3-detection-markers] security`. Please do **not** file a public issue for the categories above.

## Out of scope

The following are intentional design properties, not vulnerabilities:

- "This extension has dangerous permissions" — yes, that's the entire point.
- "This extension would trigger antivirus / EDR / your scanner" — also intentional. Markers are designed to be detected.
- "This extension could be used as a starting point for malware" — every legitimate security primitive can be misused. Concerns about underlying browser APIs belong upstream with the browser vendors, not with this repository.

## Disclosure timeline

Best-effort acknowledgement within 7 days. There is no bug bounty.
