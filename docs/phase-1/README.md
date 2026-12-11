# Phase 1 — authored foundations and scoped dialogs

Completed 11 December 2026 in `/Users/temp/code/nexus-next`. Local only; no remote,
publication or deployment. Phase 2 has not started and requires its own authorization
and chat. The existing four component implementations retain Nexus styling.

## What changed

1. **Exact authored values.** Appendix A generates 164 raw declarations for each
   mode, with source aliases preserved in TypeScript and namespaced as
   `--nx-sodium-*` in scoped CSS. Thirty explicit mappings reuse matching Nexus
   semantics. Page, panel, well and field remain distinct. The generator reads the
   Markdown at build time; no Markdown or palette derivation runs in the browser.
2. **Type and geometry.** Eighteen complete type roles include font, weight, size,
   line height, tracking and case. Inline mono and tabular-number samples are also
   present. Labels are uppercase; code, fields and region headers retain case.
   The shared heights are `max(26/32/36px, 1lh + 8px)`, independent of density.
   Header/inset values remain separate. Local licensed reference fonts are reused.
3. **Independent preferences.** `@nxds/core/preferences` owns types, defaults,
   validation and size bounds. The legacy engine imports/re-exports that module,
   preserving its existing API and behavior. `LookScope` imports the dedicated
   subpath; the dependency audit finds no appearance model or color engine in its
   bundle. UI/code size, explicit reduced motion, pointer cursors and smoothing
   apply to the inline scope and its portal. Authored font families take priority.
4. **Portal isolation.** Each scope owns a stable body-level portal destination,
   outside clipping/transform ancestors. It receives identical variables, `.dark`
   mode, color scheme and preferences. Scoped Dialog portals wait for that node
   before mounting, including initially open dialogs. Mode updates keep the same
   host and input DOM, so edits survive. Unmount removes the host and modal locks.
   Ordinary Dialog portals outside a scope keep their existing behavior.
5. **Required visual contracts.** Button, Input, Card and Dialog have small typed
   visual-part contracts; all keys are required. Button includes eight variants
   and all six text/icon sizes. A test-only bare look implements every visual list
   as empty. Contracts own presentation only; behavior necessities remain with
   components. Wiring complete recipes and running their behavior with the bare
   look starts in Phase 2. No empty Sodium recipe is presented as complete.

## Coverage and limits

See [the mapping and coverage report](COVERAGE.md). Foundation samples are diagnostic
surfaces, not finished Sodium components. Existing Dialog has only portal plumbing
changed; the plain proof uses the same Radix behavior and portal destination.
Source-exact foundation coverage does not imply complete state, composition,
contrast or visual fidelity coverage for the four components. Derived variants
have not been implemented or accepted. The full 164-token ledger remains available;
unused families such as charts, menus, checkboxes and toasts remain uncovered.

The authored scope never reads density, radius, shadow or border-width attributes.
Its styles use mode-dependent variables rather than ancestor `dark:` classes,
which would make a light scope nested inside a dark scope ambiguous. The engine
remains available for legacy components and stories. `mode` is explicit light/dark
at this boundary; a host may resolve its existing `system` preference before use.

Text preferences are relative to existing defaults (14px UI, 12px code), keeping
Sodium's default type roles exact. Code size scales code roles; header sizes follow
UI scale. Font-family preferences remain stored/validated but are intentionally not
applied to an authored identity. Reduced motion makes actual durations zero and
limits animations to one iteration, without rewriting the raw ledger. Future
pending-animation recipes must explicitly stop their visual animation too.

Preference CSS uses `revert-layer` only to restore component styling when a flag
is off. The existing literal-fallback test allows those four named preference
flags in that single stylesheet; no missing identity value receives a fallback.
Nested scopes reset all preference flags and scales.

## Verification

- `pnpm build`, `pnpm typecheck`, `pnpm lint`: pass. Build and unit tests check
  generated-file freshness. Default typechecking includes the authored contracts
  and stories, and default linting includes the Phase 1 implementation.
- `pnpm test`: **764 unit tests and 74 component stories pass**, including eight
  new scope stories. Existing appearance-model tests pass after extraction.
- `pnpm typecheck:packages` and `pnpm build:packages`: pass. Built core preferences
  and React `./looks` entrypoints include declaration files. Build core before
  running package typechecking in a fresh checkout.
- Ledger checks verify the complete spec hash, all Appendix A values, and the
  pinned light/effective-dark evidence. Coverage compiles actual static authored
  sources and future recipe directories, then follows every emitted `--nx-*`
  reference through locally emitted declarations in both modes. It caught an
  inherited zero-spacing dependency; authored samples now use explicit zero.
- Eight browser stories cover two-scope isolation, initially open dialogs under
  StrictMode, stable hosts/edits during mode changes, text/family/preference
  behavior, all six density ancestors, nested preference isolation, closed/open
  cleanup, and inherited Dialog portal use. Accessibility checks run on each story;
  the inherited suite disables axe color-contrast, so this is not a Sodium APCA audit.
- Production preview on port 4311 passes at **1280px and 390px**: computed dark
  surfaces/scrim, exact default control heights, text growth, all toggles, focus
  trapping/return, retained edits, dialog bounds, no horizontal document overflow,
  no page errors, and no observed `<html>` attribute mutations. Modal insertions
  were observed only within scoped portal hosts. Screenshots were inspected.
- All **2,543 original files/symlinks**, HEAD, branch, status, refs and recorded
  non-index Git metadata still match the Phase 0 baseline. Verification uses
  read-only Git with optional locks disabled. The Phase 0 binary-index caveat is
  retained; no original files or index were restored or written.

Evidence: [browser results](browser-results.json),
[dependency/original audit](dependency-and-original-audit.json),
[validation record](validation.json), and adjacent screenshots.
Reproduce browser proof with `pnpm build`, `pnpm preview`, then
`node scripts/phase-1-browser.mjs`; the audit is `node scripts/phase-1-audit.mjs`
after building core. Browser launch/local ports may require sandbox permission.

## Guidance and validation discoveries

The nxds docs MCP connector was unavailable. The offline modern-web-guidance query
`React scoped theme dialog portal container` failed with `ENOTCACHED`. Read the
bundled `guides/ui-atoms/component-specific-light-dark-theme.md`, then checked
installed Radix 1.1.15 declarations and official
[React portal](https://react.dev/reference/react-dom/createPortal),
[Radix custom-container](https://www.radix-ui.com/primitives/docs/components/dialog),
and [Tailwind source-discovery](https://tailwindcss.com/docs/detecting-classes-in-source-files)
documentation. Decisions: explicit per-scope mode, stable body-level container,
static scanned classes, no environmental fallback queries. Verified through
stories, compiled CSS and the production browser. Dependencies were not upgraded.

Initial failures were corrected: wrong pinned-dark evidence key (`darkEffective`
is the resolved map), whitespace in the narrow preference-fallback allowance,
and zero-spacing root dependencies. Package typechecking first needed core built.
Browser assertions now compare rendered colors where minification shortens hex
values, and wait for asynchronous focus restoration. The sandbox initially denied
the story server port; the authorized browser run passed outside that restriction.

A retained dependency issue was exposed: the inherited global `minimatch` 10
override is incompatible with the nested-label traversal in `eslint-plugin-jsx-a11y`.
The lab uses explicit sibling label/input associations, which lint and accessibility
checks validate. Dependency migration is outside this phase. Any corresponding
original-Nexus fix requires separate scope; original Nexus was not edited.

## Next phase

Read [PHASE-2-HANDOFF.md](PHASE-2-HANDOFF.md). No commit, push, publication or
Phase 2 implementation was performed by this chat.
