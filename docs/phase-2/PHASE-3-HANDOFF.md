# Phase 3 handoff — authorization required

Phase 2 is complete. Do not start Phase 3 without explicit authorization in its
own chat. Original Nexus remains untouched. No remote, publication, deployment,
worktree creation or commit is authorized by this handoff.

## Checkout

`/Users/temp/code/nexus-next`, branch main, HEAD `4fe441a7` (Phase 0 base). Phase 1
and Phase 2 work remains local and uncommitted. Inspect git status before editing;
preserve all existing work and newer user edits. `start-status.txt` records this
chat's inherited state; `changed-files.txt` is the complete current inventory,
and `phase-2-files.txt` lists this phase's owned changes. Do not stage unrelated
changes or restore the original project's index.

Read AGENTS.md, pilot-scope, code-quality and relevant domain rules first. Then
read the approved plan's Phase 3 section, recipes/SODIUM.md and pinned Input/Frame
sources, Phase 1 coverage, and this phase's README/COVERAGE/DESIGN-REVIEW.

## What Phase 2 supplies

- All Button presentation is in `components/button/looks/sodium.recipe.ts`;
  `sodium.css` contains only the animated color registration and pending keyframes.
- `looks/active-look.ts` chooses the Button recipe in source. Recipes never import
  renderers. The Button contract remains the original seven parts/eight variants/
  six sizes; the internal visual context supports bare behavior proof.
- Native semantics, props/ref/default type, icon aria-hidden and loading name/busy
  state are retained. Loading keeps hidden label/icon geometry. Disabled asChild
  activation is guarded in capture, including child capture handlers.
- `--nx-preference-animation-play-state` explicitly resets running/paused in nested
  inline and portal scopes; pending also receives existing zero-duration prefs.
- Shared story behavior runs under Sodium and empty visuals. Default checks now
  include Button sources and ButtonBare.stories.tsx.
- The lab has a size-selectable light/dark state comparison and a dialog reuse
  example. Other component appearances are still inherited, not Sodium-complete.

## Validation to retain and refresh

764 unit tests, 91 component stories (14 bare Button stories), production build,
typecheck, lint, core/React builds and package typechecks pass. The production
script records 1,152 matrix cases, every size at 200% text, exact source effects,
real pointer/focus, pending names/width/motion, forced-color focus and scoped portal
reuse at 1280/390. Existing scope lifecycle/preference tests pass. Original audit
matches 2,543 files/symlinks and logical Git state; binary-index metadata remains
excluded per Phase 0. Authored scope/Button graph excludes the appearance engine.

Run core build before package typechecking. Existing dev4310 and preview4311
servers were reused; check listeners before starting duplicates. Reproduce with
scripts/phase-2-browser.mjs and scripts/phase-2-audit.mjs, saving later evidence
separately. Phase 1 evidence/scripts were not overwritten.

## Authorized scope only if the user starts Phase 3

Implement basic/composed Input and Frame-style Card per the approved plan. Keep
fields distinct from panel surfaces. Use complete visual contracts and explicit
source selection; no inherited density/radius/shadow/border-width reads. Even
min-w-0 and m-0 can read root tokens: use explicit authored zeros. Check static
production discovery and local emitted-variable chains. Derived variants need
visible comparisons and recorded review. Run applicable behavior under bare
visuals. Keep nested light/dark, preferences and stable portal lifecycle intact.

Do not finish Dialog (Phase 4) or integration/packaging (Phase 5). Maintain the
plan in this checkout and its existing standalone Markdown/HTML artifact.

## Known limits and findings

- Docs MCP unavailable; offline guidance ENOTCACHED. Use bundled guidance plus
  installed code/official sources; do not upgrade dependencies for research.
- Retained minimatch override still crashes jsx-a11y nested-label traversal.
  Sibling label/input associations avoid it. Record original-project issues
  separately instead of changing original Nexus.
- Native-disabled pending loses focus to body after rendering settles. This is
  retained by the approved plan. Phase 5 must verify and fix failed-save focus
  recovery in its actual flow; don't describe pending as behavior-exact Sodium.
- Icon squares stay fixed 26/32/36px at enlarged text, as the pinned source does.
- Link is deliberately derived with shared Button geometry and a visible 2px-offset
  underline; original auto-height link geometry is replaced by the authored recipe.
- General forced-color Button focus passed. Field forced-color/autofill proof is
  still Phase 3 work. Real-phone zoom/focus and composited contrast remain later
  proof; inherited axe checks disable color contrast.
- Original-project disabled-slot and loading-width defects are recorded in COVERAGE.
