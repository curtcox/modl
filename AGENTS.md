# MODL

Buildless native ES modules; Node 22.12+ for development tools. No production bundler.
The original DSL parser, layout, SVG renderer, zoom, drag and pan code is app-owned.
scripts/check.mjs verifies those blocks and vocabulary against engine-integrity.json.
Preserve fractional positions, h1 links, untyped legacy envelopes and native SVG export.

Shared URL, Publish, QR, drafts, mobile and offline contracts:
vendor/fragment-kit-v0.8.1/docs/contracts.md. Explicit links win over drafts.
Bound inputs before decoding, verify CIDs and reject stale asynchronous loads.
Publish must enter synchronously from the confirm click after SDK initialization.
Keep credentials on HashBin; prefix all storage and caches. Do not edit pinned vendor bytes.
docs-src is authoritative; regenerate docs with npm run docs.
scripts/public-assets.mjs is the complete deployment allowlist; exclude tools/tests.
Run npm test, npm run check, shared contracts and native browser tests after runtime changes.
Report the browsers that actually ran. Never move release tags.
Canonical deployment belongs to hashbin.org; status must reflect actual remote state.

## Ecosystem principles

This repository is part of the 256t ecosystem and follows
[PRINCIPLES.md](https://github.com/curtcox/Tools-for-pages-with-state-in-URL-fragments/blob/main/PRINCIPLES.md).
Where these instructions and the principles disagree, the principles win unless a deviation below
says otherwise. Do not add an undeclared deviation: if a task needs one, ask the owner, and record
it here once approved (PRINCIPLES.md §13).

### Deviations

From the first audit against the default branch on 2026-12-09. Each entry is backed by evidence in
this repository; rules not yet checked are listed separately. Remove an entry when it is fixed.

- **§3.3.4, §6.4** The HashBin API and 256t content endpoints are hard-coded in `js/editor.js`.
  `?api=` and `?content=` override them only on localhost, so a fork cannot point at its own
  services. Plan: read the endpoints from config, which needs kit support (`src/core/config.js`).
- **§3.2.1, §12.1.1** `domain-migration.js` hard-codes a fleet-wide origin map (`curtcox.github.io/*`
  to `*.hashbin.page`), and the same copy is kept in several apps. Plan: build the map from config, or
  move the module into the kit, or retire it when the migration window ends (owner to decide).
- **§5.2** New links are written as `#h1=<base64 JSON>` by `legacyWriter` (`js/fragment-config.js`),
  not in the shared `#v1.` form. Plan: remove `legacyWriter` now that the fleet's readers accept `#v1.`.

Not yet audited: §5.5 (bounds on `h1=` and legacy decoding), §7.6, §10.1, §11.
