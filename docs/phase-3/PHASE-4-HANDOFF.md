# Phase 4 handoff — authorization required

Phase 3 is complete. Stop here. Phase 4 needs explicit user authorization in a
separate chat. No Phase 4 or Phase 5 work is authorized by this handoff. Original
Nexus must remain untouched. No commit, remote, publication, deployment or
worktree creation is requested.

## Checkout and preservation

- Checkout `/Users/temp/code/nexus-next`, main, HEAD `4fe441a7` (Phase 0 base).
- Phase 1, 2 and 3 remain local and uncommitted. Inspect current status and preserve
  newer user edits. Prior chats' evidence is retained under docs/phase-1 and
  docs/phase-2; do not overwrite it when rerunning checks.
- `start-status.txt` records the inherited state. `changed-files.txt` inventories
  the complete final dirty/untracked tree; `phase-3-files.txt` identifies this
  phase's owned source and documentation. `validation.json` records final hashes
  and commands. These inventories are evidence, not staging instructions.
- Read AGENTS.md, pilot-scope, code-quality, relevant domain/testing rules, the
  full Phase 4 plan, recipes/SODIUM.md and pinned Dialog/overlay/portal sources.
  Read this phase's README, COVERAGE, DESIGN-REVIEW and CONTRACT-REVIEW first.

## What Phase 3 supplies

- Input, InputGroup and Frame-style Card consume component-owned complete Sodium
  recipes selected in looks/active-look.ts. No presentation classes stay fixed in
  these renderers; recipes never import renderers. The authored dependency graph
  excludes the appearance engine.
- Input keeps all three variants and three sizes; `mono` supplies technical value
  roles. InputGroup keeps its two variants, four alignments, four action size keys
  and textarea composition. Both share one field surface/state recipe.
- Native props, refs, label associations, editing and form semantics remain.
  Group callers still disable control and action separately. There is no new
  click-slot focus policy, search/password/copy controller or async API.
- Local --nx-field-* definitions carry state fill/ink/edge/halo and optical
  geometry. Autofill uses text/caret ink, clipped UA paint and layered inset fill.
  Coverage follows local definitions as well as scope variables.
- Card has frame/panel, div default/asChild named section opt-in, h3/asChild title,
  content padding none/default, CardMeta and CardRow. Source 38px header minimum,
  12px inset, divided bodies and faint flush rows are reusable. Header wrapping
  and a 12ch title flex basis prevent unreadable names at 200% narrow text.
- Button recipe/behavior is unchanged. A plain-string label is important when a
  demo wants Button's built-in text truncation; the new dialog proof uses one
  template string rather than split React children.
- Every relevant instance, including field proof dialogs, uses the shared recipes.
  Dialog's content/scrim/header/close visuals are still inherited.

## Validation and reproduction

Required build/type/lint/test pass: **764 unit tests, 126 stories**, including 9
bare Input and 7 bare InputGroup stories plus 14 bare Button cases. Core/React
package builds and whole-package typechecks pass; build core first.

Production evidence: **1,032 field cases** in both modes, sans/mono, all sizes and
selected states at 1280/390; exact fills/halos/type/insets/glyph/action geometry;
real hover/focus/invalid/disabled/read-only checks; actual Chrome autofill;
forced-color outlines; Card composition; 200% text; nested preferences and dark
portal reuse; no observed html writes/errors/overflow. **1,152 Button cases** pass
again. Original audit matches 2,543 files/symlinks and logical Git state, retaining
the Phase 0 binary-index caveat. Never restore/write the original index.

Existing servers: development 127.0.0.1:4310 and production preview :4311 were
reused. Check listeners before starting duplicates. `pnpm build` updates preview.
Use `command pnpm run lint` to bypass the environment's wrapper that otherwise
selected unrelated script linting. Browser/server execution may require normal
sandbox escalation. No dependencies were upgraded.

Scripts: phase-3-browser.mjs (installed Chrome, isolated temporary profile),
phase-3-button-regression.mjs (existing Playwright Chromium), phase-3-audit.mjs
(read-only original check). Save new results under Phase 4. The shell's missing
Autofill.enable was an environment limitation; full Chrome 158 supported it.

## Authorized scope only if the user starts Phase 4

Complete Dialog per the approved plan: content, overlay, header/title/description,
body/footer, close action and glyph presentation. Keep the stable themed portal
host. Add exact 400/480/640px sizes, 16px side clearance and
`calc(100svh - 64px)` height. Move the 26px ghost close action into DialogHeader's
DOM. Use exact fade/exit timing and retain working presence/unmount behavior.
Reuse Button/Input, not dialog-specific copies. Run applicable Dialog behavior
stories with bare visuals and test keyboard trap, Escape, return focus, long body,
repeated lifetime, modes/preferences and narrow/wide layouts.

Do not automatically start the Phase 5 settings flow, authoring/packaging, lab
appearance-override lint or optional Sodium async/destructive policies. Maintain
the plan in this checkout and its existing standalone Markdown/HTML artifact:
`/Users/temp/.codex/visualizations/2026/12/09/01a25ac7-8d2a-75e0-b687-a6deceb31b6f/`.

## Known limits that remain explicit

- Docs MCP unavailable; offline modern-web-guidance returned ENOTCACHED. Consult
  bundled guidance plus installed code/official sources; do not upgrade for research.
- Inherited minimatch override breaks jsx-a11y nested-label traversal. Use explicit
  sibling label/input associations; don't change original Nexus to solve it.
- Native-disabled Button pending moves focus to body. Phase 5 owns failed-save
  focus recovery; do not call the current pending behavior source-exact Sodium.
- Native mono Input grows using its mono line height; the source-style group box
  retains sans line height. See coverage before asserting enlarged-height equality.
- Field text stays 13/14/15px. Real-phone zoom and focused-field visibility remain
  Phase 5 proof. Actual composited contrast is not established by raw values,
  the appearance-engine audit or inherited axe color-contrast exclusions.
- Forced-color field outlines and local Chrome autofill are proven; those do not
  establish every browser/assistive-tech behavior or complete accessibility.
