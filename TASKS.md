# MODL: work

The work list for this repository, in [Tasklines](https://github.com/curtcox/todo/blob/v0.1.0/docs/formats/tasklines.md):
the only record of what is done and what is left. Deployment evidence is in Fragment Kit's
[rollout status](https://github.com/curtcox/Tools-for-pages-with-state-in-URL-fragments/blob/main/todo/rollout-status.md).
Agents: see "Work tracking" in [AGENTS.md](AGENTS.md).

This list started on 2026-12-12 with no earlier work record; its first tasks come from the declared
deviations.

- @curt Owner can:decide,review,release,secrets,ops,legal
- @claude Coding agent can:js,css,html,tests,docs
- @fk Fragment Kit, in ../Tools-for-pages-with-state-in-URL-fragments

## Ecosystem principles

One task per declared deviation's plan (AGENTS.md, "Deviations"). When a task is done, remove
its deviation from AGENTS.md in the same commit.

- [ ] Read the HashBin API and 256t content endpoints from config instead of `js/editor.js` ^service-endpoints
  §3.3.4, §6.4. `?api=` and `?content=` override them only on localhost.
  - [ ] The kit's configurable service and content bases (Fragment Kit `^service-bases`) ^kit-service-bases who:fk #external
- [ ] Build `domain-migration.js`'s origin map from config, move it into the kit, or retire it when the migration window ends ^domain-migration needs:js
  §3.2.1, §12.1.1. The same fleet-wide map is copied in several apps.
  Owner 2026-12-16 (asked in session): retire it now. Show a notice first, since unmoved drafts must then be exported by hand; then delete the module and its deviation. Same in every app with a copy
- [ ] Remove `legacyWriter`, so new links are written in the shared `#v1.` form instead of `#h1=` ^legacy-writer
  §5.2. Keep reading `h1` links.
- [ ] Audit §5.5 (bounds on `h1=` and legacy decoding), §7.6, §10.1 and §11 ^audit-rest

## Diagnostics

- [ ] Fragment Kit releases "Report a problem" (its ^diag-kit) ^diag-ready who:fragmentkit #external
  Fragment Kit v0.12.0 is released (2026-12-23) with it
- [x] "Report a problem": send a diagnostic log through SubEtha ^diagnostics needs:tests who:claude after:diag-ready done:2026-12-23
  Owner decisions 2026-12-22. An app sends a log only when the person agrees: they press "Report a problem", or accept the offer made after an error. They see exactly what will be sent first. Tokens, keys and message contents are always removed. Reports are encrypted on the sender's device; only the topic's owner, and agents the owner gives a read-only key, can read them. Everyone can report, signed in or not. An unpaid user can send 5 reports an hour and 20 a day from one device; a report sent in parts counts once.
  Take it from the pinned Fragment Kit release, set this app's topic in its configuration (none in a fork until its owner sets one), and record this app's own steps and errors. Leave out the model unless the person adds it. Test that reporting works signed out, that planted secrets are removed, and that nothing is sent without agreement. Disclose it where the app says what it sends.
  Claimed with --force: ^diag-ready is external and stays open here, but Fragment Kit v0.12.0 is released
  Fragment Kit v0.12.0's report with this app's steps and errors; docs/problem-reports.html says what is sent. In Chromium: unit 35/35, contracts 84 passed (problem reports ran on desktop and phone), and tests/browser/problem-reports.cjs opens a sealed report sent signed out and finds no diagram text, name, key or address in it. Off until the owner makes a topic (subetha reports init @you/modl-reports) and sets feedback.problemReports in fragment-kit.config.json.
  Now on Fragment Kit v0.12.1: an error's message is left out of a report when the open document cannot be read.
