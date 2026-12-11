# Phase 1 source mapping and coverage

The exact raw ledger is generated from SODIUM.md Appendix A. Every source name
is retained there and emitted locally as `--nx-sodium-<source name>`; aliases
are rewritten into that namespace. No source token is added to the global root.

## Reused semantic meanings

| Existing semantic variable               | Sodium source         |
| ---------------------------------------- | --------------------- |
| `--nx-color-background`                  | `--page`              |
| `--nx-color-container`                   | `--panel`             |
| `--nx-color-popover`                     | `--panel`             |
| `--nx-color-foreground`                  | `--text-1`            |
| `--nx-color-container-foreground`        | `--text-1`            |
| `--nx-color-popover-foreground`          | `--text-1`            |
| `--nx-color-muted-foreground`            | `--text-2`            |
| `--nx-color-muted-foreground-subtle`     | `--text-3`            |
| `--nx-color-disabled-foreground`         | `--text-disabled`     |
| `--nx-color-disabled`                    | `--well`              |
| `--nx-color-border-default`              | `--line`              |
| `--nx-color-border-hairline`             | `--line-faint`        |
| `--nx-color-primary-background`          | `--primary-bg`        |
| `--nx-color-primary-background-hover`    | `--primary-hover`     |
| `--nx-color-primary-background-active`   | `--primary-pressed`   |
| `--nx-color-primary-foreground`          | `--primary-text`      |
| `--nx-color-primary-border`              | `--primary-edge`      |
| `--nx-color-secondary-background`        | `--secondary-bg`      |
| `--nx-color-secondary-background-hover`  | `--secondary-hover`   |
| `--nx-color-secondary-background-active` | `--secondary-pressed` |
| `--nx-color-secondary-foreground`        | `--text-1`            |
| `--nx-color-control-background`          | `--field-bg`          |
| `--nx-color-focus-default`               | `--focus`             |
| `--nx-color-error-border`                | `--fail`              |
| `--nx-color-error-subtle-foreground`     | `--fail-text`         |
| `--nx-color-error-subtle`                | `--fail-tint`         |
| `--nx-color-overlay`                     | `--scrim`             |
| `--nx-typography-family-font-sans`       | `--font-sans`         |
| `--nx-typography-family-font-heading`    | `--font-sans`         |
| `--nx-typography-family-font-mono`       | `--font-mono`         |

## Typography bindings

Default source values remain exact. UI scale is uiFontSize/14; code scale is
codeFontSize/12. Labels/figures/code have tabular numerals. Inline mono uses
font-mono at mono-scale (0.85) of its surrounding text, preserving line height.

| Role       | Source font         | Tracking              | Case      | Preference scale |
| ---------- | ------------------- | --------------------- | --------- | ---------------- |
| display    | `--type-display`    | `--tracking-display`  | none      | ui               |
| title      | `--type-title`      | `--tracking-title`    | none      | ui               |
| heading    | `--type-heading`    | `--tracking-heading`  | none      | ui               |
| heading-sm | `--type-heading-sm` | `--tracking-heading`  | none      | ui               |
| figure     | `--type-figure`     | `--tracking-title`    | none      | ui               |
| body       | `--type-body`       | `--tracking-body`     | none      | ui               |
| body-sm    | `--type-body-sm`    | `--tracking-body`     | none      | ui               |
| caption    | `--type-caption`    | `--tracking-body`     | none      | ui               |
| label-lg   | `--type-label-lg`   | `--tracking-label-lg` | uppercase | ui               |
| label      | `--type-label`      | `--tracking-label`    | uppercase | ui               |
| label-sm   | `--type-label-sm`   | `--tracking-label-sm` | uppercase | ui               |
| micro      | `--type-micro`      | `--tracking-label-sm` | uppercase | ui               |
| code       | `--type-code`       | `--tracking-body`     | none      | code             |
| code-sm    | `--type-code-sm`    | `--tracking-body`     | none      | code             |
| header     | `--type-code`       | `--tracking-body`     | none      | ui               |
| field-sm   | `--type-caption`    | `--tracking-body`     | none      | ui               |
| field      | `--type-body-sm`    | `--tracking-body`     | none      | ui               |
| field-lg   | `--type-body`       | `--tracking-body`     | none      | ui               |

## Local bindings and future work

Field-specific hover/focus/invalid surfaces, edges and halos; primary/secondary
lights and rings; well/code surfaces; motion curves; fixed geometry; region
header/inset; and overlay dimensions remain Sodium-local values. They are
available without inventing global semantic equivalences. Components will select
those roles explicitly in their later recipes. Button/field shared height roles
use max(control token, 1lh + space-2); density never participates.

Coverage currently proves all emitted raw values, all sample/type/geometry class
reads and their dependency chains. It scans the four component recipe locations
so future recipes extend the check automatically. It does not compile inherited
component styling and pretend every legacy role has a Sodium replacement.

| Family         | Phase 1 status                                                                    | Still required                                                                         |
| -------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Button         | Foundations, eight-variant/six-size required contract, empty bare visuals         | Full exact/derived recipes, loading decision, states and bare behavior tests (Phase 2) |
| Input          | Separate field role, shared geometry, sans type roles, required contract          | Standalone/composed field states, autofill, optical slots, derived variants (Phase 3)  |
| Card           | Page/panel values, header/body/meta type source, required contract                | Frame/panel implementation, semantics, layout/composition and overflow (Phase 3)       |
| Dialog         | Scoped portal, dark values, preferences, lifecycle/focus proof, required contract | Complete content/scrim/close recipes, header anatomy, size prop and motion (Phase 4)   |
| Other families | Raw ledger preserved                                                              | No implementation/acceptance claim                                                     |

## Recorded policy differences

| Reference behavior                       | Pilot decision                                                           | Verification boundary                                              |
| ---------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| Dialog max height uses dvh               | calc(100svh - 64px)                                                      | Proof uses svh; final scrolling recipe in Phase 4                  |
| Source forced-colors adjustments         | No authored forced-colors queries; focused field will use outline-hidden | Field implementation/emulated focus proof in Phase 3               |
| OS reduced motion                        | Explicit application preference, zero durations                          | Scoped preference and portal verified; pending visual recipe later |
| Touch fields at least 16px               | Keep authored 13/14/15px field sizes                                     | Real-phone zoom/focus verification in Phase 5                      |
| Custom thin square scrollbars            | Browser defaults                                                         | No custom scrollbar CSS emitted                                    |
| Remote font source before local fallback | Licensed local files only                                                | Production font loading verified                                   |
| Font-family preferences                  | Authored identity families win                                           | Stored preferences preserved; computed font families verified      |

Hashes acknowledge changes, ledgers compare values, and coverage checks supply.
None alone proves role selection, full prose interpretation or visual fidelity.
No derived component recipe has been accepted in Phase 1.
