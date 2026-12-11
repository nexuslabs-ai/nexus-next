# Lime coverage

## Exact source and compiled coverage

The ledger compares all 128 source declarations in light and effective dark modes
with pinned registry CSS. The source manifest validates fetched bytes. Generated
CSS is scoped to `[data-look="lime"]`, with dark overrides and explicit preference
scaling. Hanken Grotesk 400/500/600 is served locally with its OFL and provenance.

The compiled coverage check collects the actual five active recipe exports and
requires their classes to compile and their `--nx-*` dependencies to resolve in
both modes. It also checks scope isolation and absence of density-derived sizes.
A separately acknowledged spec hash detects later Markdown drift. These checks
do not prove prose interpretation, correct role selection or accessibility.

## Component mappings

| Component | Source mapping | Explicit extensions / exclusions |
| --- | --- | --- |
| Button | Primary/default, secondary, outline, ghost, destructive, link; 32/40/48 sizes, pill geometry, glow and press layers | Error and dashed are derived. Pending uses the existing centered indicator and native disabled behavior. Source solid variant, spinner-plus-label pending and focusable pending are unsupported. |
| Input | Bordered field, source fill/edge, 12px radius, 14/14/16px text and source focus/invalid colors | Borderless, ghost and mono/code are derived. Explicit text scaling may grow height. |
| InputGroup | Derived composition of source fields and actions | Complete existing group parts and sizes; no claimed upstream group parity. |
| Card | Frame maps to surface; panel maps to outline; 16px radius and 20px shell | Metadata, actions, rows and flush are derived. Raised, glow and interactive source Cards unsupported. |
| Dialog | 384/480/640 widths, 24px radius/padding, source shadows, scrim and motion; 32px close | Shared body scrollport, header/footer and `100svh - 64px` cap remain. Whole-panel scrolling and source dvh cap not adopted. Shared glyph family retained. |

Typed contracts cover every existing variant, size and part. No generic financial
workflow, runtime look registry, new anatomy, Carbon icon dependency or synthetic
look was introduced. Review of derived styles is by the implementing agent;
[DESIGN-REVIEW.md](DESIGN-REVIEW.md) records the rationale and limitations.

## Runtime checks

- Production flow: 1280px and 390px, both modes; validation, pending, failure,
  retry/success, dismissal, keyboard focus, late-result safety and 200% text.
- Gallery: 192 Button states (8 variants × 6 states × 2 modes × 2 widths),
  plus four geometry/field/group/card review cases. Pressed also forces hover
  and requires the lit layer to disappear.
- Scope and portal: light/dark coexist, nested isolation, mode changes during an
  open dialog, independent preferences, density-independent sizes, cleanup,
  no document-root mutation and shared authored-role propagation into portals.
- Browser forced-colors emulation checks focused field outlines. Explicit reduced
  motion stops the authored transitions/animations. No authored OS, pointer,
  forced-colors or support-query branches were introduced.
- The active component suite contains 149 stories. Five Lime scope stories replace
  eight historical Sodium scope stories in the default command; those Sodium
  stories are retained. All shared component/bare/integration story files remain.

Chromium emulation is not hardware Safari evidence. The source field sizes can
still trigger iPhone zoom. Text and nontext contrast limitations are in CONTRAST.md.
The unchanged integration screen and host shell do not establish full source-page
composition fidelity or a comprehensive accessibility certification.
