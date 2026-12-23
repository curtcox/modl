# MODL

Buildless native ES modules; Node 22.12+ for development tools. No production bundler.
The original DSL parser, layout, SVG renderer, zoom, drag and pan code is app-owned.
scripts/check.mjs verifies those blocks and vocabulary against engine-integrity.json.
Preserve fractional positions, h1 links, untyped legacy envelopes and native SVG export.

Shared URL, Publish, QR, drafts, mobile and offline contracts:
vendor/fragment-kit-v0.12.0/docs/contracts.md. Explicit links win over drafts.
Bound inputs before decoding, verify CIDs and reject stale asynchronous loads.
Publish must enter synchronously from the confirm click after SDK initialization.
Keep credentials on HashBin; prefix all storage and caches. Do not edit pinned vendor bytes.
docs-src is authoritative; regenerate docs with npm run docs.
scripts/public-assets.mjs is the complete deployment allowlist; exclude tools/tests.
Run npm test, npm run check, shared contracts and native browser tests after runtime changes.
Report the browsers that actually ran. Never move release tags.
Canonical deployment belongs to hashbin.org; status must reflect actual remote state.

## Work tracking

Work is tracked in [TASKS.md](TASKS.md), a
[Tasklines](https://github.com/curtcox/todo/blob/v0.1.0/docs/formats/tasklines.md) list:
the only record of what is done, in progress and left.
Plans in `todo/` hold the design; their tasks link to them.
Run the command line as `npx tasklines` (below as `tl`).
Use it instead of editing the list by hand when it can make the change: its edits are read back and refused if anything else would change.

1. At the start, `tl next --who claude` lists what you can do (a hook prints it).
   `tl show REF` explains a task.
2. Before working on a listed task, claim it: `tl start REF --who claude`. Commit
   the claim on its own.
3. Add a note for the next session only when there is something it needs:
   `tl note REF "…"`, one line.
4. Finish with evidence, in the commit with the work: `tl done REF --note "…"`.
   Or give it back with a reason: `tl release REF --who claude --note "…"`. Name
   the task's `^id` in the commit message.
5. New work found along the way: `tl add "Title" [fields]`, with `after:` or
   `needs:` if it waits on something. Don't start it unless asked.

- Never tick a task assigned to someone else, or tagged `#external`; add a note
  instead. Tasks needing secrets, dashboards, payment or legal decisions are
  `who:curt`: prepare what can be prepared in code, then say what is left.
- Never use `--force` to get past a refusal without saying why in a note.
- Steps within one session stay in the session's own todo list, not here.
- Never put secrets in the list. Name what is needed: `needs:"npm token"`.
- CI runs `tl check --strict`, so the list must stay free of warnings.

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
  services. Plan: read the endpoints from config, which needs kit support (`src/core/config.js`). Task: `^service-endpoints`.
- **§3.2.1, §12.1.1** `domain-migration.js` hard-codes a fleet-wide origin map (`curtcox.github.io/*`
  to `*.hashbin.page`), and the same copy is kept in several apps. Plan: build the map from config, or
  move the module into the kit, or retire it when the migration window ends (owner to decide). Task: `^domain-migration`.
- **§5.2** New links are written as `#h1=<base64 JSON>` by `legacyWriter` (`js/fragment-config.js`),
  not in the shared `#v1.` form. Plan: remove `legacyWriter` now that the fleet's readers accept `#v1.`. Task: `^legacy-writer`.

Not yet audited: §5.5 (bounds on `h1=` and legacy decoding), §7.6, §10.1, §11. Task: `^audit-rest`.
