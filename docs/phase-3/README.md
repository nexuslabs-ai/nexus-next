# Phase 3 — Input and Frame-style Card

Completed 11 December 2026 in `/Users/temp/code/nexus-next`, local and uncommitted
on main at Phase 0 base `4fe441a7`. Phase 1/2 work and evidence are preserved.
Original Nexus is untouched. No commit, remote, worktree, publication or deployment
was created. Phase 4 has not started.

## Walkthrough

Open http://127.0.0.1:4310/#phase-3 (development), or
http://127.0.0.1:4311/#phase-3 (production preview).

1. Compare bordered with the reviewed borderless and ghost fields in light/dark.
   Each has empty/filled, hover, focus, invalid, invalid-focus, disabled, read-only
   and long-value examples. Pinned states support comparison; the rest examples
   accept real input. Their labels remain associated with their controls.
2. Select Field size and Technical values. Standalone and composed fields consume
   shared type/size/state recipes; the leading glyph and trailing action use the
   same optical insets across instances. Tab from a composed field to its action.
3. Compare the data Frame and settings panel. Their title/meta, body divisions,
   flush rows and footer actions use Card parts with no local appearance repairs.
   Only the data Frame opts into a named section landmark.
4. Turn on Larger text at the page top. Fields grow; Card metadata/actions wrap;
   long titles keep their accessible names. The nested opposite-mode field keeps
   its independent standard text preference.
5. Open a field proof dialog. The same Input recipe and scope values apply in its
   stable portal. Dialog itself deliberately retains inherited styling.

Implementation is in the component-owned `looks/sodium.recipe.ts` files for
Input, InputGroup and Card. `looks/active-look.ts` selects them in source.
Renderers retain semantics and native behavior; recipes own all presentation,
including layout. See [contract review](CONTRACT-REVIEW.md),
[design review](DESIGN-REVIEW.md), [coverage and limits](COVERAGE.md) and
[Phase 4 handoff](PHASE-4-HANDOFF.md).

## Validation

- Required production build, typecheck, lint and test pass: **764 unit tests and
  126 stories**, including **9 bare Input and 7 bare InputGroup stories** alongside
  the existing 14 bare Button cases. Styled stories run the normal axe checks;
  inherited color-contrast exclusions still apply.
- Core and React package builds and whole-package typechecks pass, core built first.
- **1,032 production field cases** cover all supported variants/sizes, sans/mono,
  modes and selected states at 1280/390. Measurements check source fills/edges,
  halo composition, typography, transitions, field insets and glyph/action geometry.
- Separate checks cover pointer/keyboard behavior, read-only/invalid/disabled
  precedence, actual Chrome autofill, visible forced-colors outlines, Card anatomy,
  200% text preference, inherited geometry-mode independence, nested preferences,
  portal reuse, no document overflow/errors or observed html attribute writes.
- **1,152 Button cases** pass again; output lives under `button-regression/`.
  Button recipe/behavior and prior phase evidence are unchanged.
- Static candidates compile and their emitted variables resolve through the
  authored scopes or component-local definitions. The production build discovers
  the recipes. The authored import graph excludes the appearance engine.
- Original audit still matches **2,543 files/symlinks** and recorded logical Git
  state, retaining the Phase 0 binary-index caveat. No original writes occurred.

Reproduce with `pnpm build`, the existing preview server, then:

```sh
node scripts/phase-3-browser.mjs
node scripts/phase-3-button-regression.mjs
node scripts/phase-3-audit.mjs
```

The main browser proof uses installed Chrome in an isolated temporary profile
(158.0.8127.108 for this run), because the installed Playwright headless shell does
not expose `Autofill.enable`. Browser/server commands may require normal sandbox
escalation. Default lint should be invoked as `command pnpm run lint`: the environment
wrapper otherwise selected unrelated script linting; its failure is retained.

Evidence: [browser measurements](browser-results.json),
[Button regression](button-regression/browser-results.json),
[original/dependency audit](dependency-and-original-audit.json), validation.json,
logs and adjacent screenshots. Failed probes remain, with their actual reasons:
Dialog exit timing, unavailable shell Autofill domain, a demo text overflow,
and an old Card assertion assuming a single-row header. The regression script
waits for the portal Button to return to rest before comparing its fill.

## Guidance

Docs MCP is not exposed. Offline modern-web-guidance search for accessible input,
autofill, focus, read-only/disabled, composed fields and frame layout failed with
`ENOTCACHED`; no dependency was upgraded. Read bundled guides:

- `.agents/skills/modern-web-guidance/guides/forms/autofill-highlight-inputs.md`
- `.agents/skills/modern-web-guidance/guides/css/style-parent-with-has.md`
- `.agents/skills/modern-web-guidance/guides/forms/brand-consistent-forms.md`

The applicable decisions are native controls, explicit label associations,
locally scoped `:has()` state propagation, and preserved focus during autofill.
Pilot policy overrides suggested environment/fallback queries. Installed React,
Slot, Tailwind and Playwright declarations were inspected; official references:
[React input](https://react.dev/reference/react-dom/components/input),
[MDN autofill](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:autofill),
[Tailwind outline-hidden](https://tailwindcss.com/docs/outline-style), and
[Chrome Autofill protocol](https://chromedevtools.github.io/devtools-protocol/tot/Autofill/).

No claim of actual composited contrast, screen-reader acceptance, real-phone
focus/zoom or completed Dialog/integration follows from these checks. Phase 5
still owns failed-save focus recovery after native-disabled Button pending.
