# Phase 0 — independent project

Prepared 11 December 2026. Phase 0 creates the independent baseline only. The
four components retain their inherited Nexus implementation and appearance;
Sodium foundations, recipe contracts and preference separation have not started.

## Location and history

- Project: `/Users/temp/code/nexus-next`, branch `main`.
- Original: `/Users/temp/code/nexus`, unchanged source and logical Git state.
- Source commit: `f5b5a5c32c86c162ae856333fe19bb9eabddf758`.
- Import commit: `06a8697d7d1729a84ab63de182dbd017207d0ec2`.
- The original checkout was shallow. A read-only fetch into this clone completed
  its history. `git rev-parse --is-shallow-repository` is false in the new project.
- Independent Git objects: no shared object alternates or hardlinks. Source branch
  tips remain under `refs/archive/nexus/`; tags are retained.
- No remote: the user explicitly chose local only. No push, publication or deployment.

## What stays and what changes

| Area                                                 | Result                                                                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Core, React 19, Tailwind and lint tooling            | Active copied packages; existing implementations retained                                                      |
| Button, Input, Card, Dialog                          | Source files byte-identical to original; used directly by the lab                                              |
| Appearance engine                                    | Retained; Phase 1 will introduce the independent authored-value path                                           |
| Source work in progress                              | 87 authored files imported, including preview source, licensed fonts and curated evidence                      |
| Reference recipe                                     | SODIUM.md plus eight pinned registry snapshots, hashes and license; source hashes verified                     |
| Old website, catalog, CLI, source-model and examples | Preserved as reference outside active workspace/builds                                                         |
| Historical backfill block                            | Relocated byte-for-byte to `docs/reference/experiments/jobs`; import commit preserves its original location    |
| Vue, React 18, parity                                | Removed from the new working tree, test configuration and active rules; retained in history and original Nexus |
| Old CI/release workflows                             | Removed from the new working tree; local validation commands remain                                            |
| Dependencies/caches/generated consumer output        | Not copied. 291 untracked files excluded; dependencies installed separately from pinned resolutions            |
| New lab                                              | Vite + React 19 with inherited components; no backend and no Sodium styling claim                              |

The import inventory is in `import-manifest.json`. Reference relocation hashes
and the exact removal list are in `setup-decisions.json`.

## Verification

- Frozen offline installation passes, with zero downloads and no dependency upgrades.
  The old resolution snapshots are retained verbatim; workspace importers changed.
- `pnpm build` passes, including TypeScript checking and the production Vite build.
- `pnpm lint` passes for the lab and active configuration.
- Existing selected component stories pass: 66 tests across Button, Input, Card
  and Dialog. These include interaction and accessibility checks.
- The first broader unit run reported 756 passes and one failure in the imported
  historical backfill experiment (six literal token fallbacks). The exact source
  was retained as reference outside the active library; no test assertion was
  weakened and no component behavior was rewritten. The two source-scanning suites
  then passed all 20 checks. The final full-run result is in validation.json.
- Browser checks pass at 390px and 1280px: button activation, editable fields,
  keyboard Dialog opening, Escape/Done closing, focus return and viewport bounds.
  No page errors. See browser-results.json and the adjacent captures.
- All 2,543 tracked/nonignored original files match the captured source hashes.
  Original HEAD, branch, refs, status, config, HEAD log and staged content match.
  The original index binary changed during the session while its logical contents
  remained unchanged; it was not restored or rewritten as part of verification.
  See original-baseline.json and original-verification.json.

These checks establish a working copied baseline, not a completed Sodium look,
a full library release or validation of the inactive reference apps/packages.
The old Storybook appearance provider remains until the recipe implementation.

## Run locally

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://127.0.0.1:4310. `pnpm preview` serves the built app on port 4311.
See CONTRIBUTING.md for each validation command's scope.

## Guidance used

The nxds docs MCP connector was unavailable. Installed source was inspected;
official [Vite guidance](https://vite.dev/guide/) and
[Radix Dialog documentation](https://www.radix-ui.com/primitives/docs/components/dialog)
were consulted. Existing pinned versions were retained; no scaffold-from-latest
or dependency upgrade was used.

Modern-web-guidance query: "responsive component test page with accessible form
and dialog". Offline CLI lookup failed with ENOTCACHED. Bundled fallbacks:
`.agents/skills/modern-web-guidance/guides/css/css-layout.md` (fundamentals) and
`guides/accessibility/accessibility.md` (semantics and naming). Decision: simple
responsive column/flex layout, real labels and inherited modal behavior. Verification:
production build, story checks, mobile/desktop bounds and keyboard focus-return test.
New-project browser/preference decisions are in `.claude/rules/pilot-scope.md`.

## Handoff

Start later work in this checkout, not original Nexus. Phase 1 is the next planned
milestone: authored foundations, small recipe contracts, preferences separation
and early portal scope proof. It has not been authorized or implemented by Phase 0.
Keep source-exact and derived styles distinguishable, and review derived styles.
