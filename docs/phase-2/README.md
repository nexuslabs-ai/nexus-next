# Phase 2 — Button recipe

Completed 11 December 2026 in `/Users/temp/code/nexus-next`. Work is local and
uncommitted on main, preserving the prior Phase 1 changes. No remote, publication,
deployment or worktree was created. Phase 3 has not started.

## Walkthrough

1. Open the existing lab at http://127.0.0.1:4310/ or production preview at
   http://127.0.0.1:4311/. The Button section follows the retained foundation proof.
2. Compare all eight variants and six states in light and dark. The first four
   are source materials; the other four link to the recorded design review.
3. Change Button size to inspect 26/32/36px text controls and icon squares. Enable
   Larger text to see text controls grow instead of clipping their labels.
4. Press Save changes to see the four-cell mark without width or name changes.
   Reduced motion explicitly pauses it. Reset pending restores the example.
5. Open the Button proof dialog. Its actions consume the identical Button recipe
   in the scoped portal. Dialog itself retains inherited styling for Phase 4.

## Implementation

- `packages/react/src/components/button/looks/sodium.recipe.ts` owns every visual
  class, including layout, all variants/sizes and internal loading/icon/label parts.
- `looks/sodium.css` owns only light interpolation registration and pending keyframes.
- `looks/active-look.ts` selects the recipe in source. There are no renderer imports
  in recipes and no appearance-engine dependency in the authored scope/Button graph.
- `button.tsx` retains semantics, props, composition and behavior; the internal
  visual context lets identical play functions run with `bareLook.button`.
- The preference module adds one scoped running/paused animation flag. Source
  foundation values and their hash remain unchanged.

See [coverage and behavior decisions](COVERAGE.md),
[derived design review](DESIGN-REVIEW.md) and [Phase 3 handoff](PHASE-3-HANDOFF.md).

## Validation

- Required production build, typecheck, lint and test pass.
- **764 unit tests; 91 stories**, including **14 bare Button behavior stories**.
  Shared checks cover click, Enter/Space, form submission, default type, refs,
  icon names/slots, disabled/slotted child handlers and repeated pending activation.
- Core/React package builds and whole-package typechecks pass (core built first).
- Production Chromium checks **1,152 variant/state/size/mode cases** across 1280px
  and 390px. It checks exact source material images, colors, halos, typography,
  geometry and transition values; pending dimensions, names, width and motion;
  real hover/held/keyboard focus; portal recipe reuse; long-label truncation; all
  six sizes at 200% text; forced-color focus; no horizontal document overflow,
  page errors or observed html attribute writes. Screenshots were inspected.
- Static candidate/emitted-variable coverage passes without inherited root-token
  fallbacks. The read-only audit matches **2,543 original files/symlinks** and
  logical Git state, with the retained Phase 0 binary-index caveat.

Reproduce with `pnpm build`, the existing `pnpm preview` server, then
`node scripts/phase-2-browser.mjs`. Run `node scripts/phase-2-audit.mjs` after core
build. Local browser/port execution may need sandbox escalation. Phase 1 evidence
and scripts remain unchanged. The default lint script now includes Button; the
component test script includes its bare stories.

Evidence: [browser measurements](browser-results.json),
[dependency/original audit](dependency-and-original-audit.json),
[validation record](validation.json), logs and adjacent screenshots.

## Guidance and findings

The nxds docs MCP connector remains unavailable. Offline modern-web-guidance
query `button focus disabled pending animation custom property` failed ENOTCACHED.
Read `.agents/skills/modern-web-guidance/guides/ui-atoms/component-specific-light-dark-theme.md`,
then verified against installed dependencies and official
[Radix Slot](https://www.radix-ui.com/primitives/docs/utilities/slot),
[Tailwind states](https://tailwindcss.com/docs/hover-focus-and-other-states) and
[MDN @property](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property).
Decision: explicit scoped modes, separate per-element animated color, ordinary
Tailwind hover, no authored environmental branches, native disabled pending.
No dependency upgrades were made.

Checks caught a root spacing read from min-w-0 (changed to explicit min-width:0),
a foundation export-name typo, and a callback return type. Visual review caught
an absent/clipped link underline and corrected its nested target and offset.
The first production probe compared a transitioning control with a resting portal
control; it now uses a stable resting reference. Its failed evidence is retained
as browser-failure.json, not counted as a passing result. Disabled slotted child
capture handlers are explicitly tested because Radix otherwise runs them first.

Native pending focus loss is measured and retained per the approved plan. Phase 5
must check usable focus after a failed save. Axe in the inherited suite excludes
color contrast; these results are not an actual composited Sodium APCA audit,
real-phone proof or complete accessibility certification. Later Input/Card,
finished Dialog and integration/packaging remain outside this phase.
