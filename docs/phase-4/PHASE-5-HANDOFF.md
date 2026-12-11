# Phase 5 handoff — authorization required

Phase 4 is complete. Stop here. Phase 5 needs explicit user authorization in a
separate chat. The request that created this chat authorized Phase 4 only. Do not
start integration/packaging, optional source controllers or publication on the
strength of this document.

## Checkout and preservation

- Work in `/Users/temp/code/nexus-next` only. Original `/Users/temp/code/nexus`
  stays untouched. No commit, worktree, remote, publication or deployment is requested.
- Branch main; HEAD `4fe441a772c3b865b3e820fc49dd24efa28e0030` is the Phase 0 base.
  Phases 1–4 remain local and uncommitted. Inspect current status and preserve
  newer user edits. This chat will stop editing at completion.
- `start-status.txt` records inherited state; `prior-state-check.json` verified all
  34 hashes recorded by Phase 3 before this work. `changed-files.txt` inventories
  the whole final dirty/untracked tree; `phase-4-files.txt` identifies Phase 4
  ownership. `validation.json` records commands and final source/document hashes.
  None is a staging instruction. Prior docs/phase-0 through phase-3 are retained.
- Read AGENTS.md, pilot-scope, code-quality, relevant domain/testing rules, the full
  approved Phase 5 plan, recipes/SODIUM.md and relevant pinned source. Read this
  phase's README, COVERAGE, DESIGN-REVIEW, CONTRACT-REVIEW and GUIDANCE first.

## What Phase 4 supplies

Dialog now consumes its complete component-owned Sodium recipe. All presentation,
including layout, is selected through active-look.ts. Required parts include
headerMeta/footerMeta, plus the planned sm/default/lg sizes. Recipes never import
renderers. Explicit zeros and authored values avoid inherited appearance modes.
The existing stable themed portal host and preference isolation remain unchanged.

Content has 400/480/640px maxima, 16px side clearance and
`calc(100svh - 64px)`. The 38px minimum header owns a shared 26px ghost Button with
16px glyph. Body uses 12px inset/gap and scroll-padding; footer wraps shared
Buttons. Optional meta slots preserve source type roles. A grid preserves the
existing header-description API; new examples put description first in the body.

Panel transitions use source house ease-out/in at 160/120ms; scrim uses the
compiled Tailwind ease-out curve for both. A component-owned unread-property
animation bridges Radix Presence during exit without overriding the opacity
transition. Interrupted exits and reduced-motion unmount are proven. Native
Radix focus/dismiss behavior is unchanged; short bodies retain tabIndex=0.

The lab's Dialog gallery demonstrates sizes, modes, long bodies, nested opposite
modes with independent preferences, and explicit ordinary/invalid/pending/failure/
success fixtures. Verify intentionally has no action. This is not the Phase 5
settings/save flow. Pending fixtures can still be dismissed; no generic async
lock, footer Enter policy, destructive confirmation or parent-dimming controller
was added. Button and Input implementations were not changed.

## Validation and reproduction

- Required build/type/lint/test pass: 764 unit tests and 144 stories. Dialog has
  21 styled and 10 bare cases; two open-panel styled axe checks include portals.
  Bare Dialog accessibility audit is disabled deliberately: it tests behavior.
- Core/React package builds and whole-package typechecks pass. Build core first.
- Production proof: 12 size/mode/viewport combinations, 34 further checks at
  1280/390, long scrolling, 200% text, focused-field clearance, exact geometry,
  keyboard trap/return, nested preference isolation, interrupted exit, cleanup,
  reduced motion, no html writes or runtime errors. Actual transition events and
  keyboard outlines are saved separately in motion-and-focus.json.
- Fresh 1,032 field and 1,152 Button regression cases pass. Field proof includes
  actual Chrome autofill in an isolated temporary profile and forced-color focus.
- Read-only original audit matches 2,543 files/symlinks and logical Git state.
  Retain the Phase 0 binary-index caveat; never restore/write original Git state.

Development :4310 and preview :4311 were started in this chat after confirming
no listeners. Check listeners before starting duplicates. `pnpm build` updates
preview. `command pnpm run lint` bypasses the environment wrapper. Local browser
and server execution needed normal sandbox escalation. No dependency upgrades.

Scripts are `phase-4-browser.mjs`, `phase-4-field-regression.mjs`,
`phase-4-button-regression.mjs` and `phase-4-audit.mjs`. Save Phase 5 reruns under
new output paths, not over this proof. Initial failed evidence remains: the real
21px Grid close-target issue was fixed, while hover-settling and aria-hidden
trigger-query issues were harness corrections.

## Authorized scope only if the user starts Phase 5

Follow the complete approved plan, including the small Pipeline settings flow,
failed-save focus recovery, shared recipes inside/outside the Dialog, screen
appearance-override lint gate, authoring/package instructions and final evidence.
Maintain the project plan and standalone Markdown/HTML artifact in
`/Users/temp/.codex/visualizations/2026/12/09/01a25ac7-8d2a-75e0-b687-a6deceb31b6f/`.
Do not infer authorization for publishing, a remote or deployment.

## Known limits

- Docs MCP unavailable; offline modern-web-guidance returned ENOTCACHED. Recheck
  availability, then use bundled guidance and installed/official source as needed.
- Native-disabled pending Button loses focus to body. Phase 5 must explicitly
  recover focus after a failed save. Record corresponding original issues without
  editing original Nexus.
- Field sizes remain 13/14/15px. Real-iPhone zoom and focused-field visibility still
  need actual-device evidence; do not label desktop emulation a phone test.
- Actual composited contrast is not established by token coverage, the old engine
  audit, or axe with inherited color-contrast exclusions. Phase 5 owns that check.
- Existing minimatch override breaks jsx-a11y's nested-label traversal. Use sibling
  label/input associations; do not upgrade dependencies merely for this issue.
- Native mono Input grows with its mono line height while the source-style group
  box retains sans line height. Do not claim equal enlarged heights universally.
- Chromium/local Chrome evidence is not cross-browser or screen-reader certification.
- Optional Sodium async/destructive/Enter/dimming behaviors remain separate contracts.
