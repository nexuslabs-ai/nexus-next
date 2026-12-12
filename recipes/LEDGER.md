# Ledger — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Finance, account management and business administration. Help people scan amounts, inspect details and make deliberate changes.

Use a neutral light workspace, high-contrast capsule actions and broad quiet panels. Monetary values carry the hierarchy; status and supporting text stay subordinate. Dark mode retains the same hierarchy with opaque raised surfaces.

- Refero: [Revolut](https://revolut.com), style `a440d153-76b5-466f-854b-f2c9324ce7c4`, “everyday life, sculpted”.
- Mobbin: [Revolut transactions and detail](https://mobbin.com/screens/3cac4012-80f0-40bc-bf57-9c9b0a827ce9) and [Contra account overview](https://mobbin.com/screens/2bef01de-6e98-4a25-8463-e7a6dd97b882). Contra informs grouping only; it is not a banking interaction specification.

The Refero record is a marketing style reference retrieved through Refero MCP.
The Mobbin screenshots supply product structure. Source links and the Refero
style identifier above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Capsule actions and quiet surfaces | Revolut full style | Preserve action geometry and neutral emphasis; do not borrow its photography or branded card renders |
| List beside selected transaction detail | Revolut screenshot | Keep transaction context visible while inspecting amount, merchant and status |
| Balance separate from account details | Contra screenshot | Separate a headline amount from supporting metadata; omit promotional banners |
| Geometric headings, neutral body | Revolut font-role guidance | DM Sans headings and Inter text are proposed available substitutes; verify licensing when bundling |
| Explicit errors and confirmation | Component rules below | Authored behavior, not inferred from financial screenshots |

## Foundations

### Semantic colors

Use these names locally within the new system; they do not add keys to shared
packages. The palette below is an authored reference. Following the separate-system design,
the implementation derives color rules from it, supplies a fixed brand list, and
checks every listed brand in both modes. Exact colors may change to meet contrast.
The component rules below define
how each interactive state consumes these roles. Place success/warning/danger text
on its matching wash and include a visible label/icon. Do not reuse status colors
as course categories, series colors or decoration.

| Role | Light | Dark |
| --- | --- | --- |
| page | #F4F5F7 | #11151B |
| surface | #FFFFFF | #1B212A |
| well | #EDEFF3 | #252E39 |
| field | #FFFFFF | #171D25 |
| surface-hover | #E2E6EC | #303B49 |
| surface-pressed | #D4DBE4 | #3B4858 |
| text | #18212D | #F0F3F7 |
| muted | #4C5868 | #CCD5E0 |
| line | #D7DEE7 | #3C4756 |
| control-edge | #728095 | #8393A8 |
| action | #202C3B | #E5EBF3 |
| on-action | #FFFFFF | #17202C |
| action-hover | #344359 | #FFFFFF |
| action-pressed | #101B29 | #CED8E5 |
| link | #214F9D | #BBD5FF |
| focus | #18212D | #F0F3F7 |
| danger | #992130 | #FFCACF |
| on-danger | #FFFFFF | #351019 |
| danger-hover | #8D1D2B | #FDDBDE |
| danger-pressed | #741724 | #FFACB4 |
| danger-wash | #FCECEF | #3C1E27 |
| success | #17623D | #A0E7BE |
| success-wash | #E6F4EC | #17382B |
| warning | #785000 | #F4D28E |
| warning-wash | #FFF3D8 | #3B301A |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

### Typography

DM Sans, system-ui, sans-serif for page titles 32/40px at 500 and card titles 20/28px at 500, -0.015em tracking. Inter, system-ui, sans-serif for body and fields 16/24px at 400; labels/buttons 14/20px at 500; metadata 13/20px at 400. Balances 36/40px at 500 with tabular numerals. Currency and units stay explicit. Mono fields use ui-monospace, monospace only.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 40 / 44 / 52px |
| Control horizontal padding | 16 / 20 / 24px |
| Button / Input / Card / Dialog radius | 999 / 10 / 20 / 24px |
| Card padding / row gap | 24 / 16px |
| Dialog widths | 400 / 520 / 680px |
| Dialog header, body, footer padding | 24px each |
| State duration | 160ms |
| Dialog enter / exit | 200ms / 150ms; opacity with a 4px rise, centered |
| Easing by role | enter cubic-bezier(0.2, 0, 0, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)` |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** capsule with no shadow; default is dark ink in light mode and pale in dark. Secondary uses well, outline uses a 1px control edge. No opacity changes to labels during hover. A destructive action must say what it changes.
- **Input:** 10px rounded field with a 1px control edge, persistent label and hint/error beneath. Amount entry uses tabular numbers and logical end alignment. Text fields remain start-aligned.
- **InputGroup:** currency code at the leading edge, editable amount, optional named currency selector at the trailing edge. Keep currency visible and separate from the number; do not insert currency into the editable value. A selector would require separately implemented behavior, not a decorative chevron pretending to work.
- **Card:** 20px panel with 24px padding, a quiet label above a large balance, details below a divider, actions last. Flat surface, no shadow. A transaction-list Card uses flush rows with 16px horizontal and 12px vertical padding.
- **Dialog:** a 24px panel with 24px padding, description directly under title and a clearly separated action footer. Use named Cancel and Save actions. Scrim rgba(9,16,26,0.48) light / rgba(0,0,0,0.64) dark; shadow 0 24px 64px rgba(0,0,0,0.24).

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A selected transaction stays in its list while an adjacent detail panel presents amount, merchant, status and account metadata. At less than 960px viewport width, detail becomes a separate view with a Back to transactions action and restored list position. This is an authored page composition, not Dialog pretending to be a side panel.

## Proving screen and flow

Account overview → select transaction → review details → edit its note in Dialog → save → retain selected transaction. Cover no transactions, pending transaction, failed note save and a long merchant name. This flow does not move money.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject decorative gradients behind amounts, low-contrast gray balances, pill-shaped text fields and marketing product renders inside transaction rows. Revolut's cinematic lighting stays outside everyday administrative UI.

## Authored gaps and acceptance

Light workspace synthesis, exact tokens, field behavior, note editing, the 960px detail transition and all error/pending states are authored. The source's opacity-based button states are replaced with opaque local state colors for predictable contrast.

These roles moved along their own scale, at the same hue, to meet the floors below.

| Role | Mode | Old | New | OKLCH L | Failed before |
| --- | --- | --- | --- | --- | --- |
| muted | light | #556273 | #4C5868 | 0.49 → 0.46 | Lc 74.97 on page, Lc 71.4 on well. |
| danger | light | #A62535 | #992130 | 0.48 → 0.45 | Lc 73.8 on well, Lc 74.3 on danger-wash. |
| muted | dark | #AEBCCC | #CCD5E0 | 0.79 → 0.87 | Lc 64.6 on page, Lc 63.2 on surface, Lc 60.9 on well, Lc 63.7 on field, Lc 57.5 on surface-hover. |
| link | dark | #A8C9FF | #BBD5FF | 0.83 → 0.87 | Lc 72.2 on page, Lc 70.7 on surface, Lc 68.4 on well. |
| danger | dark | #FFACB4 | #FFCACF | 0.83 → 0.89 | Lc 69.3 on page, Lc 67.8 on surface, Lc 65.6 on well, Lc 68.4 on field, Lc 66.6 on danger-wash. |
| danger-hover | dark | #FFC1C7 | #FDDBDE | 0.87 → 0.92 | Passed. Moves to stay one step above the new rest fill. |
| danger-pressed | dark | #F7909C | #FFACB4 | 0.77 → 0.83 | on-danger at Lc 57.8. Takes the old rest value. |
| success | dark | #9BE1B8 | #A0E7BE | 0.85 → 0.87 | Lc 73.5 on success-wash. |

Dark muted stays 19 Lc below text on the surface.

The danger moves also repaint the destructive Button fill. In light mode that fill darkens from L 0.48 to 0.45. In dark mode its chroma drops from 0.098 to 0.061, and its hover from 0.072 to 0.038.

The dark destructive fill now sits 0.084 from the default Button fill in OKLab, down from 0.153.

Each mode has 53 checks, measured on the hex values in Semantic colors. APCA uses the 0.0.98G-4g constants, as `systems/lime/color/engine/measure.ts` does. Ratios are WCAG 2 contrast ratios.

| Tier | Floor | Foreground | On |
| --- | --- | --- | --- |
| Body | Lc 75 and 4.5:1 | text, muted, danger | page, surface, well, field |
| Body | Lc 75 and 4.5:1 | text, danger | danger-wash |
| Body | Lc 75 and 4.5:1 | link | page, surface, well |
| Body | Lc 75 and 4.5:1 | success, warning | its own wash |
| UI | Lc 60 and 4.5:1 | text | surface-hover, surface-pressed |
| UI | Lc 60 and 4.5:1 | muted, also the placeholder | surface-hover, danger-wash |
| UI | Lc 60 and 4.5:1 | on-action | action, action-hover, action-pressed |
| UI | Lc 60 and 4.5:1 | on-danger | danger, danger-hover, danger-pressed |
| Edge | 3:1 | control-edge, danger | page, surface, well, field |
| Edge | 3:1 | danger | danger-wash |
| Edge | 3:1 | focus | page, surface, well, field, surface-hover, danger-wash |
| State step | 0.02 OKLab | action-hover | action, action-pressed |
| State step | 0.02 OKLab | danger-hover | danger, danger-pressed |
| State step | 0.02 OKLab | surface-hover | page, surface, well, field, surface-pressed |

Success and warning text sit only on their own wash, as Semantic colors requires. On the well, light warning Lc 74.9 falls below the body floor.

| Check | Floor | Lowest in light | Lowest in dark |
| --- | --- | --- | --- |
| Body text | Lc 75 | Lc 75.5, muted on well | Lc 75.6, link on well |
| UI text | Lc 60 | Lc 70.1, muted on surface-hover | Lc 68.7, on-danger on danger-pressed |
| Text ratio | 4.5:1 | 5.77:1, muted on surface-hover | 7.67:1, muted on surface-hover |
| Edge | 3:1 | 3.48:1, control-edge on well | 4.39:1, control-edge on well |
| State step | 0.02 | 0.028, danger to danger-hover | 0.041, danger to danger-hover |
| Checks passing | Every check | 53 of 53 | 53 of 53 |

These are document measurements of authored values. Both gates in Implementation acceptance are the system's own check, which runs on its generated colors.

Apply every item in Implementation acceptance below.
Before accepting this system, render the five components together and compare
against this reference lock. Preserve the direction's geometry, density and
hierarchy while fixing accessibility defects; record the changes in its GAPS.md.
No source behavior, runtime compatibility, pass of the system's contrast check
or phone acceptance is claimed by this recipe.

## Architecture and ownership

Use React 19. A future system owns its tokens, components, styles, fonts, scope,
lab and evidence under `systems/<name>/`, importing nothing from `packages/*`
or `apps/*`. Keep each component's behavior, anatomy and appearance together.
Foundation files supply values and utilities, not selectors into components.
Prefer native controls and the established Dialog behavior approach. Verify any
library API against installed code and dependency documentation at implementation
time. The nxds-docs MCP was not available during this documentation task; no new
library API implementation was attempted.

Keep public variant names deliberate. The proposals below define the complete
initial mapping rather than silently dropping supported variants. Record anatomy
or API additions explicitly before implementing them.

## Component behavior

- Button: native activation, accessible name, native disabled semantics, explicit
  busy state, stable width while pending. Pending replaces visible content with
  a centered 16px arc; retain the accessible name and reserve content geometry.
  Announce the result outside the button. Icon-only actions need accessible names.
- Input: persistent label, optional hint, linked error, native editing and
  read-only semantics. Placeholder is never the only label. Keep value after
  submission failure. Error text names the correction.
- InputGroup: one visual field shell around prefix, editable input and suffix.
  Text adornments are not focusable; action adornments are actual buttons with
  names and their own focus indication. Do not nest interactive elements.
- Card: static grouping by default. Header contains title, optional description
  and actions; body may contain divided rows; footer contains actions or metadata.
  Interactive cards require explicit semantics and keyboard behavior rather than
  a pointer cursor on a generic container.
- Dialog: accessible title, optional description, close control, body and footer.
  Trap focus, restore it to the trigger, support Escape and preserve scoped tokens
  through the portal. Keep header/footer visible while the body scrolls. Ordinary
  dismissal must not submit or confirm a destructive action. Unsaved edits need
  an explicit discard decision.

## Variants and state resolution

All values refer to this recipe's semantic roles. A missing value is a
specification gap, not permission to borrow Sodium or Lime values.

| Button variant | Rest | Hover | Pressed |
| --- | --- | --- | --- |
| default | action fill + on-action | action-hover | action-pressed |
| secondary | well + text + line border | surface-hover | surface-pressed |
| outline | transparent + text + control-edge border | surface-hover | surface-pressed |
| ghost | transparent + text | surface-hover | surface-pressed |
| destructive | danger fill + on-danger | danger-hover | danger-pressed |
| error | danger-wash + danger text + danger border | same fill, 2px inset danger edge | same fill, 3px inset danger edge |
| dashed | outline with dashed edge | surface-hover | surface-pressed |
| link | transparent + link, underline | underline 2px | underline 3px |

Keep edge space reserved so state changes do not move text. Link uses body-sized
text with a 3px underline offset. No variant gains a gradient or glow.

Every variant except link scales to 0.96 while a pointer presses it
(`:active:not(:focus-visible)`). The scale runs for 150ms on the recipe's enter
curve and releases over 150ms on the same curve.

Keyboard activation shows the pressed fill at once, with no scale. Reduced
motion removes the scale. A recipe for dense, high-frequency screens may opt out
in its geometry table, and then no Button in that system scales.

Inputs support bordered, borderless, ghost and mono. Bordered uses field fill and
control-edge; borderless uses the same fill without an edge; ghost uses transparent
rest fill. Hover uses surface-hover; focus uses field fill and focus edge.
Mono changes only the editable text family, not labels or errors.
Invalid uses danger edge, danger-wash fill and a linked error. Focus remains a
separate outer outline so invalid and focused are simultaneously visible.
Read-only uses well fill and normal text; it stays focusable.
Card frame uses surface and line; panel uses well and line. Neither gains a
click state unless explicitly interactive.

Disabled and pending override hover/pressed: well fill, muted text, line edge,
no opacity on the whole component. Use disabled semantics, not color alone.
Focus remains visible when applicable and is never replaced by a hover treatment.

Use a 2px focus outline with a 2px offset. The outline takes the text role of
the fill it sits on, never a brand color. That role is `text` on page, surface,
well and field, and the inverse, nav or header text role on those fills.

Focus edges and outlines appear at once, with no transition. Keep an
unconditional outline path that survives forced colors. Verify the forced-colors
outline in a rendered browser.

## Size, layout and preference rules

Dimensions in recipes are CSS px at the default text size. Emit text sizes in rem
and grow controls with enlarged text. Heights are minima, never clipping boxes.
This recipe lists small/default/large heights and horizontal padding in order.
Keep icon glyphs at 16/20/20px and icon-label gaps at 8px. Icon-only controls are
square at the corresponding minimum height; allow growth for text preferences.
All field text is at least 16px in every size, deliberately authored to avoid
depending on a pointer-specific font rule.

Fonts render with `-webkit-font-smoothing: antialiased` and
`-moz-osx-font-smoothing: grayscale`. The system keeps its scope's
font-smoothing preference and defaults it to on.

Subset font files to U+0000–017F (Basic Latin to Latin Extended-A), U+2000–206F
(General Punctuation) and U+20A0–20CF (Currency Symbols). Add any symbol the
system's own text uses, such as key-hint glyphs.

Use 4/8/12/16/24/32/48/64px spacing. Component arrangement responds to its container;
page-shell navigation responds to the viewport. At 320px, no page-level horizontal
overflow; tables may have their own named scroll region. At a 480px component
width, stack paired form fields and card header actions if they cannot fit.
At a viewport below 768px, replace the sidebar with a named navigation trigger.

Dialog widths are small/default/large maxima and must fit within 16px side gutters.
Cap height at `calc(100svh - 64px)`. Below a 480px dialog container width, stack
footer actions at full width. Preserve reading and keyboard order.
Use browser-default scrollbars. Light and dark values are explicit, not mechanical
inversion. Honor explicit text-size and reduced-motion preferences. No authored
OS, browser, support, forced-colors or reduced-motion queries.

The one authored pointer query is `@media (hover: hover) and (pointer: fine)`.
It wraps hover-only effects (effects beyond the hover state fill, such as a
lift, a shadow layer or revealed actions). Hover-column fills use the plain
`hover:` variant.

Tailwind v4's `hover:` variant supplies only the `(hover: hover)` half, so it
doesn't gate a hover-only effect alone. Each recipe's geometry table says how
its system writes the full query, as an authored media query or a custom
variant.

Easing follows four roles: ease-out for things entering, ease-in for things
leaving, ease-in-out for elements moving on screen, and `ease` for color and
border changes. Each recipe's geometry table gives its own curve for each role.
The table also states the state duration and the Dialog's enter and exit
durations.

A Dialog enters on the enter curve and exits on the exit curve. The exit lasts
70–80% of the enter duration and reverses the entrance.

The entrance is opacity alone, opacity with a translation of at most 4px, or
opacity with a scale from 0.97. The Dialog never starts from scale(0) and stays
centered. Its scrim fades on the same durations and curves.

When a system adds Select, Menu or Popover, each one scales from 0.97 with
opacity, with `transform-origin` at its trigger. It uses the Dialog's enter and
exit durations and curves. Modals stay centered.

Transitions name their properties and never use `transition: all`. State changes
transition only color, background-color and border-color, never `outline-color`.
Movement animates only transform, translate, scale and opacity.

Keyboard-initiated actions never animate. Focus moves, row navigation,
shortcuts, Escape and Dialogs opened from the keyboard change at once. A Dialog
opened from the keyboard is one whose opening event was a keyboard event or a
click with `detail` 0.

That check reads the interaction, like `:focus-visible`, not the user's device
or browser, so it isn't environment branching.

Reduced motion sets transitions/entry motion to zero and shows a static pending
glyph with a text status. Nothing transitions while the theme switches. Never
animate numbers or rearrange content on hover.

## Guidance and evidence limits

Reviewed bundled guide:
[Light-dismiss a dialog](../.agents/skills/modern-web-guidance/guides/ui-behaviors/light-dismiss-a-dialog.md).
It highlights accessible naming, modal focus and dismissal. Its native
`closedby` and feature-detection fallback do not govern these proposals: pilot
policy retains established Dialog behavior and prohibits environment branches
other than `@media (hover: hover) and (pointer: fine)` around hover-only
effects. Verification here is prose review only; future implementation must
check keyboard and dismissal behavior, not merely cite the guide.

Reference screenshots show visible states only. They do not establish keyboard
behavior, exact fonts or dimensions, responsiveness, contrast, or complete flows.
Refero style records describe marketing pages, not official product design systems.
Marketing imagery is not silently converted into everyday input or table styling.

## Implementation acceptance

- Render every variant × size × theme and all interactive states, with long labels,
  leading/trailing icons, pending, read-only, invalid and 200% text.
- Exercise the named sample flow with mouse and keyboard; include failed submission,
  recovery, empty data, busy state and successful completion.
- Check motion with the reduced-motion preference on and off. Cover the press
  scale or the recipe's opt-out, and Dialog enter and exit with its scrim.
  Keyboard-initiated actions and theme switches must not animate.
- Check hover-only effects with emulated `hover: none` and `pointer: coarse`.
  They must not appear.
- Check 320, 390, 768 and 1440px widths, nested scopes and portalled dialogs.
  Inspect focus visibility under forced colors and focused fields on a real phone.
- Measure every actual foreground/background pair, including hover, pressed,
  placeholder, tinted error and overlay controls, and the focus outline on each
  fill it sits on. Target WCAG AA text and non-text contrast and the
  repository's applicable APCA gate. Record failures; these proposed palettes
  have not passed either gate.
- Record any altered values and unmapped requirements in the system's GAPS.md.
  Retain source provenance separately from implementation and acceptance evidence.
- Run the current repository's applicable lint, typecheck, build and story-based
  component tests once code exists. Do not treat document checks as runtime tests.
