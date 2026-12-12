# Carbon — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Developer operations, observability and analysis. Make dense work legible through ruled groups and restrained signals.

Use a dark architectural workspace with compact actions, near-square grouping and selective coral signals. Keep substantial whitespace between groups but dense information inside each group. Default to dark; light is an authored alternative.

- Refero: [Sourcegraph](https://sourcegraph.com), style `243e5bba-b6bc-483d-9a0b-6413968ba15c`, “grids and coral signals”.
- Mobbin: [Braintrust dashboard](https://mobbin.com/screens/ce2fb250-869f-4862-94da-53adb76f1f43) and [Plane dashboard](https://mobbin.com/screens/33e6bcaf-c6f6-4562-8f21-231df3d4e51b).

The Refero record is a marketing style reference retrieved through Refero MCP.
The Mobbin screenshots supply product structure. Source links and the Refero
style identifier above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Dark canvas, small action, thin framing | Sourcegraph full style | Preserve architectural hierarchy; omit theatrical landing-page composition from application screens |
| Grouped metrics and compact toolbar | Braintrust screenshot | Keep chart title, value and legend within a single panel; no invented metrics |
| Clear navigation and grouped panels | Plane screenshot | Use a stable navigation rail and section headings; do not recreate Plane's dashboard |
| Sans UI with mono identifiers | Sourcegraph font-role guidance | Inter for UI and IBM Plex Mono for identifiers; these are proposed substitutes, not font files supplied here |
| Independent field surface and visible focus | Component rules below | Authored behavior and accessibility requirements; absent from screenshot evidence |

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
| page | #F5F6F8 | #101216 |
| surface | #FFFFFF | #181B20 |
| well | #EAEDF1 | #22262D |
| field | #FFFFFF | #12151A |
| surface-hover | #E1E6ED | #2B313B |
| surface-pressed | #D3DAE4 | #343D49 |
| text | #18202A | #EDF1F5 |
| muted | #485565 | #C9D2DC |
| line | #D7DDE5 | #343B46 |
| control-edge | #737F8E | #7F8B9C |
| action | #A7352A | #FF9687 |
| on-action | #FFFFFF | #27120E |
| action-hover | #912C23 | #FFAB9E |
| action-pressed | #7B251E | #FEBAAF |
| link | #912C23 | #FFC3B7 |
| focus | #18202A | #EDF1F5 |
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

Inter, system-ui, sans-serif: body 14/20px at 400; labels/buttons 14/20px at 500; card title 16/24px at 600; page title 28/34px at 600, -0.02em tracking. Field values 16/24px. Metadata 12/18px at 400, 0.01em. IBM Plex Mono, ui-monospace, monospace for identifiers and code only. Do not turn all labels into uppercase mono.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 36 / 40 / 48px |
| Control horizontal padding | 12 / 14 / 18px |
| Control / Card / Dialog radius | 4 / 6 / 8px |
| Card padding / row gap | 16 / 12px |
| Dialog widths | 384 / 560 / 720px |
| Dialog header, body, footer padding | 20px each |
| State duration | 120ms |
| Dialog enter / exit | 160ms / 120ms; opacity with a 4px rise, centered |
| Easing by role | enter cubic-bezier(0.2, 0, 0, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | Opted out: no Button scales. Carbon is a dense, high-frequency tool for developer operations, so press feedback is the pressed fill alone. |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)` |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** a compact rectangle with a 1px reserved edge. Default uses the coral action roles. Secondary, outline and ghost remain neutral. No rim light, bevel or bounce. A trailing arrow is content, not mandatory decoration.
- **Input:** dark inset field on a raised panel; 1px control edge. Prefix text uses muted; editable text uses text. Search icon aligns to the first text line. Keep hints below the shell.
- **InputGroup:** align an identifier prefix, editable value and trailing Copy action in one shell. Internal buttons use ghost with 4px inset; give the input remaining width and allow a long prefix to wrap outside at narrow sizes.
- **Card:** a ruled panel with title/actions in the header and optional divided metric rows. Header and footer use surface, not accent fills. No card shadow. Data panels can use a flush body; axis labels and empty states remain readable.
- **Dialog:** rectangular raised panel with 1px line edge; title and close action on one row, description below, scrolling body and ruled footer. Scrim is rgba(0,0,0,0.64) in both themes; shadow is 0 20px 56px rgba(0,0,0,0.28). No background blur.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A narrow run-summary strip: identifier at left, state label with icon, elapsed value at right, all separated by rules. Coral identifies the principal action; success remains a separate green status. This is an authored composition, not a new mandatory Card part.

## Proving screen and flow

Project diagnostics → filter a run list → open a run → edit its label in Dialog → submit → show saved result in the same row. Include no runs, no filter matches, pending save and server error with retained input.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject glossy black surfaces, purple ambient glows, marketing-size headings inside panels, and color applied to every metric. Sourcegraph's perspective room and pixel art belong to marketing; they are not background textures behind live tables.

## Authored gaps and acceptance

Light theme, all exact local colors, field anatomy, control dimensions, focus, invalid/disabled/pending states and mobile arrangements are authored. Neither screenshot provides a complete editing flow.

These roles moved along their own scale, at the same hue, to meet the floors below.

| Role | Mode | Old | New | OKLCH L | Failed before |
| --- | --- | --- | --- | --- | --- |
| muted | light | #536173 | #485565 | 0.49 → 0.44 | Lc 70.6 on well. |
| link | light | #9B3026 | #912C23 | 0.47 → 0.45 | Lc 73.8 on well. Takes the action-hover value. |
| danger | light | #A62535 | #992130 | 0.48 → 0.45 | Lc 72.5 on well, Lc 74.3 on danger-wash. |
| muted | dark | #ACB8C8 | #C9D2DC | 0.78 → 0.86 | Lc 62.8 on page, Lc 61.9 on surface, Lc 60.3 on well, Lc 62.5 on field, Lc 58.1 on surface-hover, Lc 59.9 on danger-wash. |
| link | dark | #FFAA9B | #FFC3B7 | 0.82 → 0.87 | Lc 67.9 on page, Lc 67.1 on surface, Lc 65.4 on well. |
| danger | dark | #FFACB4 | #FFCACF | 0.83 → 0.89 | Lc 69.5 on page, Lc 68.6 on surface, Lc 67.0 on well, Lc 69.2 on field, Lc 66.6 on danger-wash. |
| danger-hover | dark | #FFC1C7 | #FDDBDE | 0.87 → 0.92 | Passed. Moves to stay one step above the new rest fill. |
| danger-pressed | dark | #F7909C | #FFACB4 | 0.77 → 0.83 | on-danger at Lc 57.8. Takes the old rest value. |
| action-pressed | dark | #F78373 | #FEBAAF | 0.74 → 0.85 | on-action at Lc 54.0. The rest fill gives on-action only Lc 61.4, so pressed moves one step above hover. |
| success | dark | #9BE1B8 | #A0E7BE | 0.85 → 0.87 | Lc 73.5 on success-wash. |

Dark muted stays 20 Lc below text on the surface.

The danger moves also repaint the destructive Button fill. In light mode that fill darkens from L 0.48 to 0.45. In dark mode its chroma drops from 0.098 to 0.061, and its hover from 0.072 to 0.038.

The dark destructive fill now sits 0.130 from the default Button fill in OKLab, up from 0.064.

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

Success and warning text sit only on their own wash, as Semantic colors requires. On the well, light success Lc 74.4 and light warning Lc 73.6 fall below the body floor.

| Check | Floor | Lowest in light | Lowest in dark |
| --- | --- | --- | --- |
| Body text | Lc 75 | Lc 75.5, muted on well | Lc 75.6, muted on well |
| UI text | Lc 60 | Lc 71.3, muted on surface-hover | Lc 61.4, on-action on action |
| Text ratio | 4.5:1 | 6.06:1, muted on surface-hover | 8.45:1, on-action on action |
| Edge | 3:1 | 3.47:1, control-edge on well | 4.39:1, control-edge on well |
| State step | 0.02 | 0.022, well to surface-hover | 0.036, action-hover to action-pressed |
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
