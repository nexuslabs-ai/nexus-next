# Gaps

This file lists every gap the agent filled while building this system from
`spec/LIME.md`. Each entry names what the spec was missing, what was chosen, and
why. Entries are grouped by topic. Later tasks add their component gaps under
their own headings.

## Reference cleanup

Downloaded source snapshots and their hash-only tests were removed on
12 December 2026. The local spec, fixed-value checks, palette checks and behavior
stories remain.

## Brand list

- **Brand colors.** The spec gives one accent and no list. `color/brands.ts`
  lists chartreuse `#e4f222` (the spec's own accent, first), navy `#1e3a8a`,
  blue `#2563eb` and violet `#7c3aed`. Navy is the dark color. Blue and violet
  are mid-tones. None is red. Every color passes `--check` in both modes, so no
  color was swapped.
- **Choosing a color.** The spec has no setting for it. `brand.config.ts`
  exports `chosenBrand = 'chartreuse'`, and `generate.mjs` writes
  `styles/tokens.css` for it. One exported constant is the smallest setting that
  a build can read.

## Color rules

Rules live in `color/rules.ts`. A mix amount is the percentage of the first
color, mixed in OKLab. ΔE is the OKLab distance between the rule's output for
`#e4f222` and the spec value, before the contrast fixer runs. Below about 0.02
the two are hard to tell apart.

| Token                     | Mode  | Rule                                                    | Spec value           | Rule output         |         ΔE |
| ------------------------- | ----- | ------------------------------------------------------- | -------------------- | ------------------- | ---------: |
| `primary-background`      | light | brand                                                   | `#e4f222`            | `#e4f222`           |          0 |
| `primary-background`      | dark  | mix brand, `#696969`, 80                                | `#cad649`            | `#cad649`           |          0 |
| `primary-border`          | light | mix brand, black, 65                                    | `#7c8700`            | `#7f870e`           |     0.0065 |
| `primary-border`          | dark  | same rule as dark `primary-background`                  | `#cad649`            | `#cad649`           |          0 |
| `focus-default`           | both  | same rule as `primary-border`                           | `var(--accent-line)` | as `primary-border` | 0.0065 / 0 |
| `primary-foreground`      | both  | readable `#0f0f0d` or `#ffffff` on `primary-background` | `#0f0f0d`            | `#0f0f0d`           |          0 |
| `primary-glow-from`       | light | mix brand, black, 98                                    | `#dbec1c`            | `#deec21`           |     0.0045 |
| `primary-glow-to`         | light | mix brand, white, 72                                    | `#f6ff7c`            | `#ebf77f`           |     0.0268 |
| `primary-glow-from-lit`   | light | mix brand, white, 99                                    | `#e4f42c`            | `#e4f229`           |     0.0049 |
| `primary-glow-to-lit`     | light | mix brand, white, 57                                    | `#faff9c`            | `#eff99e`           |     0.0226 |
| `primary-glow-from-press` | light | mix brand, black, 92                                    | `#c8d915`            | `#ccd91d`           |     0.0062 |
| `primary-glow-to-press`   | light | mix brand, white, 92                                    | `#e6f24a`            | `#e6f349`           |     0.0028 |
| `primary-glow-cast`       | light | mix brand, black, 60                                    | `112 120 20`         | `#72790b`           |     0.0057 |
| `primary-glow-from`       | dark  | mix `primary-background`, black, 97                     | `#c2cd3f`            | `#c2cd46`           |     0.0048 |
| `primary-glow-to`         | dark  | mix `primary-background`, white, 80                     | `#d1e376`            | `#d4df77`           |     0.0114 |
| `primary-glow-from-lit`   | dark  | mix `primary-background`, black, 99                     | `#c8d447`            | `#c7d348`           |     0.0033 |
| `primary-glow-to-lit`     | dark  | mix `primary-background`, white, 71                     | `#d8e983`            | `#d8e388`           |     0.0184 |
| `primary-glow-from-press` | dark  | mix `primary-background`, black, 93                     | `#b7c230`            | `#b7c241`           |     0.0106 |
| `primary-glow-to-press`   | dark  | mix `primary-background`, white, 95                     | `#c6d65f`            | `#ccd856`           |     0.0126 |
| `primary-glow-cast`       | dark  | fixed `#000000`                                         | `0 0 0`              | `#000000`           |          0 |

- **Dark accent.** The spec gives `#cad649` for dark mode and no rule. The dark
  `primary-background` mixes the brand 80% with the gray `#696969`, which
  reproduces `#cad649` exactly. A mid gray dims a bright brand and lifts a dark
  one, so any brand settles toward a fill that sits well on a dark page. It is
  derived, not locked, so the fixer may move it.
- **Stops relative to the brand.** The spec gives each gradient stop as a fixed
  color. Darker stops mix toward black and lighter stops toward white, in light
  mode from the brand and in dark mode from the dark accent. Mixing keeps each
  stop close to whatever brand is picked. A ladder step is an absolute
  lightness, so step 100 would be near-white for navy. It was also farther from
  the spec for chartreuse (step 100 against `primary-glow-to`: ΔE 0.052).
- **Paler light stops.** Mixing toward white in OKLab drops chroma as fast as it
  adds lightness. `primary-glow-to` and `primary-glow-to-lit` come out paler
  than the spec (ΔE 0.027 and 0.023). No rule kind lightens relative to the
  brand and keeps its chroma, so this is accepted.
- **Focus and the focused field border.** The spec sets `--ring` to
  `var(--accent-line)`. `focus-default` repeats the `primary-border` rule,
  because a rule cannot alias another token. The fixer may move `focus-default`
  alone.
- **Label color.** The spec fixes the glow label at `#0f0f0d` in both modes. A
  `readable` rule picks `#0f0f0d` or `#ffffff`, whichever reads better on the
  fill, so a dark brand gets a white label.
- **Hovered field edge.** `control-border-hover` mixes `control-border` 70% with
  `foreground` in OKLab: `#85827a` to `#5e5c56` in light mode and `#8a8880` to
  `#a9a7a0` in dark mode (chartreuse). It moves away from the surface, so it
  only gains contrast, and it is checked on `background`, `container` and
  `popover` like `control-border`.
- **Grays and status colors stay fixed.** The spec's warm grays and error colors
  are `fixed` rules with the spec's values, except the dark error fills below.
  The grays are not tinted by the brand. Tinting is not in the spec and would
  change every neutral for every brand. The fixer may still move a fixed color
  that fails a pair.
- **Dark error fills.** The spec's dark `--danger` and every dark
  `--glow-danger-*` stop fail a near-black label at ui 60 (Lc 33–56). Kept
  fixed, all seven were moved to the same lightness, so the destructive Button
  lost its gradient and its hover and press changes. Each is now its spec color
  mixed 58% with white (`mix <spec color>, white, 58`). Exact reference colors
  are not a goal. One amount for all seven keeps every gap between stops and
  states in proportion. 58% is the largest share of spec color at which the
  darkest stop, press `from`, still passes. The fixer moves no stop and only
  darkens the label from `#0f0f0d` to `#0a0a09`. Lightness runs rest 0.771 →
  0.821, hover 0.796 → 0.850, press 0.761 → 0.809, and the fill 0.783. A 62% mix
  with 64% for press was also measured: the fixer lifted both `from` stops,
  press `from` ended above rest `from`, and the press gradient shrank to 0.030.
  These rules do not use the brand, so status colors still do not follow it.
- **Sheen and casts.** The white sheen (`*-glow-edge`, `*-glow-edge-lit`,
  `*-glow-bloom`, `*-glow-bloom-lit`) is fixed at the spec's alpha. The spec
  writes `--glow-*-cast` and `--shadow-ink` as RGB triplets. They become full
  colors: `error-glow-cast` `#821e1e` in light mode, `shadow` `#282414` in light
  mode, and `#000000` for every dark-mode cast and shadow.

## Token names

Colors are emitted as `--nx-color-<name>` and every other value under the name
below. Names marked **new** are not existing nxds names.

| Spec token                                                    | Emitted as                                       |         |
| ------------------------------------------------------------- | ------------------------------------------------ | ------- |
| `--page`                                                      | `--nx-color-background`                          |         |
| `--surface`                                                   | `--nx-color-container`                           |         |
| `--surface-2`                                                 | `--nx-color-secondary-background`                |         |
| `--surface-3`                                                 | `--nx-color-secondary-background-hover`          |         |
| `--raised`                                                    | `--nx-color-popover`                             |         |
| `--field`                                                     | `--nx-color-control-background`                  |         |
| `--scrim`                                                     | `--nx-color-overlay`                             |         |
| `--fg`                                                        | `--nx-color-foreground`                          |         |
| `--fg-2`                                                      | `--nx-color-muted-foreground`                    |         |
| `--fg-3`                                                      | `--nx-color-muted-foreground-subtle`             |         |
| `--fg-disabled`                                               | `--nx-color-disabled-foreground`                 |         |
| `--line`                                                      | `--nx-color-border-hairline`                     |         |
| `--line-strong`                                               | `--nx-color-border-default`                      |         |
| `--control`                                                   | `--nx-color-control-border`                      | **new** |
| (none; hovered field edge)                                    | `--nx-color-control-border-hover`                | **new** |
| `--accent`                                                    | `--nx-color-primary-background`                  |         |
| `--accent-line`                                               | `--nx-color-primary-border`                      |         |
| `--ring`                                                      | `--nx-color-focus-default`                       |         |
| `--glow-accent-fg`                                            | `--nx-color-primary-foreground`                  |         |
| `--glow-accent-{from,to,from-lit,to-lit,from-press,to-press}` | `--nx-color-primary-glow-{same}`                 | **new** |
| `--glow-accent-{edge,edge-lit,bloom,bloom-lit,cast}`          | `--nx-color-primary-glow-{same}`                 | **new** |
| `--danger`                                                    | `--nx-color-error-background`                    |         |
| `--danger-text`                                               | `--nx-color-error-subtle-foreground`             |         |
| `--on-danger`                                                 | `--nx-color-error-foreground`                    |         |
| `--glow-danger-*`                                             | `--nx-color-error-glow-*`, same suffixes         | **new** |
| `--shadow-ink`                                                | `--nx-color-shadow`                              | **new** |
| `--font-sans`                                                 | `--nx-typography-family-font-sans`               |         |
| `--text-sm`, `-base`, `-lg`, `-xl`                            | `--nx-typography-size-sm`, `-base`, `-lg`, `-xl` |         |
| `--leading-tight`                                             | `--nx-typography-line-height-tight`              | **new** |
| `--leading-normal`                                            | `--nx-typography-line-height-normal`             | **new** |
| `--tracking-tight`                                            | `--nx-typography-letterspacing-tight`            |         |
| `--weight-medium`                                             | `--nx-typography-weight-medium`                  |         |
| `--nx-lime-font-body` (generator-made)                        | `--nx-typography-font-body`                      | **new** |
| `--control-sm`, `-md`, `-lg`                                  | `--nx-control-height-sm`, `-md`, `-lg`           | **new** |
| `--radius-sm`                                                 | `--nx-radius-sm`                                 |         |
| `--radius-field`                                              | `--nx-radius-field`                              | **new** |
| `--radius-panel`                                              | `--nx-radius-panel`                              | **new** |
| `--radius-sheet`                                              | `--nx-radius-sheet`                              | **new** |
| `--radius-control`                                            | `--nx-radius-control`                            | **new** |
| `--dur-instant`                                               | `--nx-motion-duration-faster`                    |         |
| `--dur-fast`                                                  | `--nx-motion-duration-fast`                      |         |
| `--dur-base`                                                  | `--nx-motion-duration-default`                   |         |
| `--dur-slow`                                                  | `--nx-motion-duration-slow`                      |         |
| `--dur-spin`                                                  | `--nx-motion-duration-spin`                      | **new** |
| `--ease-out`                                                  | `--nx-motion-ease-enter`                         |         |
| `--ease-in`                                                   | `--nx-motion-ease-exit`                          |         |
| `--scale-enter`                                               | `--nx-motion-scale-enter`                        | **new** |
| `--scale-press`                                               | `--nx-motion-scale-press`                        | **new** |
| `--z-dialog`                                                  | `--nx-z-index-modal`                             |         |
| `--overlay-sm`, `--overlay`, `--overlay-lg`                   | `--nx-overlay-width-sm`, `-md`, `-lg`            | **new** |
| `--focus-offset`                                              | `--nx-focus-offset`                              | **new** |
| `--line-focus`                                                | `--nx-borderwidth-focus`                         | **new** |
| `--shadow-overlay`                                            | `--nx-shadow-overlay`                            | **new** |
| `--glow-accent-light`                                         | `--nx-glow-light-primary`                        | **new** |
| `--glow-danger-light`                                         | `--nx-glow-light-error`                          | **new** |

- **Existing names reused by meaning.** nxds's duration scale runs faster, fast,
  default, slow, so instant, fast, base and slow map onto it in order. nxds's
  `ease-enter` is a deceleration curve and its default transition easing, which
  matches `--ease-out`. `ease-exit` accelerates, which matches `--ease-in`.
- **New names.** Each new name keeps an nxds family prefix (`radius`, `motion`,
  `typography`, `shadow`, `borderwidth`) where one fits. Control heights,
  overlay widths, the focus offset and the glow light levels have no nxds
  family, so they take a plain descriptive name.
- **Shadow color.** `--nx-shadow-overlay` writes
  `color-mix(in srgb, var(--nx-color-shadow) <a>%, transparent)` in place of
  `rgb(var(--shadow-ink) / a)`. The dark shadow's `var(--line)` ring becomes
  `var(--nx-color-border-hairline)`.
- **Body font.** The body font shorthand uses `var(--nx-ui-scale)`, which the
  scope's preference styles define.

## Dropped tokens

Nothing in Button, Input, InputGroup, Card or Dialog uses these, so they are not
emitted. The list was checked against every `var(--nx-lime-*)` in the current
component styles.

- **Colors:** `--fg-inverse`, `--on-accent`, `--ink`, `--ink-hover`,
  `--ink-active`, `--accent-hover`, `--accent-active`, `--accent-wash`,
  `--danger-hover`, `--success`, `--success-tint`, `--success-text`, `--warn`,
  `--warn-tint`, `--warn-text`, `--thumb`, `--switch-on`, `--switch-on-thumb`,
  `--scrollbar-thumb`, and all 13 `--glow-success-*` tokens.
- **`--danger-tint` (`error-subtle`):** only the Button `error` variant uses it,
  and that variant is removed because the spec does not define it.
- **`--font-mono`:** only the Input `mono` option uses it, and that option is
  removed.
- **Shadows:** `--shadow-card`, `--shadow-menu`, `--shadow-thumb`.
- **Type:** `--text-xs`, `--text-2xl`, `--text-3xl`, `--leading-snug`,
  `--weight-normal`, `--weight-semibold`. Card and Dialog titles write weight
  600 directly, and the body font writes weight 400.
- **Sizes and layers:** `--radius-md`, `--z-popover`, `--z-toast`, `--popover`,
  `--sheet`, `--popup-max`.

## Contrast pairs

Pairs live in `color/pairs.ts`. Light and dark use the same list.

- **Glow labels are measured twice per state.** The label sits over the middle
  of the gradient, where the sheen is nearly gone, and its top sits under the
  sheen. Each state is checked on the bare stops and again with its bloom
  painted over them. Bare stops are the strict case for a dark label, because
  sheen only lightens. The bloom is the strict case for a white label.
- **Which sheen covers the label.** `*-glow-edge` and `*-glow-edge-lit` paint
  only the bottom 2–6px, at or below the label's line box, so they are not
  layers. The inset bloom reaches inward. The fixed white gradients in the glow
  utility also cover the label's top, but they are not color tokens. At a full
  light level they reach about 0.21–0.26 alpha at the label's top line at rest,
  and 0.28–0.34 on hover. The bloom (0.28 at rest, 0.40 lit) is at or above
  that, so it stands in for both. Dark-mode error has a smaller bloom (0.20,
  0.30) than its gradients, but its label is dark, and for a dark label less
  white is the strict case. If the fixer ever gave it a white label, this layer
  would be slightly lenient.
- **Hover and press layers.** On hover the lit layer covers the button's own
  sheen and bloom, so the lit stops get `*-glow-bloom-lit`. Press swaps in the
  press stops under the resting sheen, so they get `*-glow-bloom`.
- **Hover can read darker than rest with a white label.** The bloom stands in
  for the brighter hover sheen, so a white label needs darker hover stops. For
  navy, blue and violet in light mode the fixer darkens them below the resting
  stops: blue hover runs 0.494 → 0.461 against rest 0.535 → 0.563, violet 0.519
  → 0.469 against 0.531 → 0.575, and navy's hover `to` is 0.453 against 0.552.
  The press `to` stop can end just lighter than the resting one (blue 0.571
  against 0.563, violet 0.578 against 0.575). The brighter hover sheen paints
  over these stops, so the rendered hover is lighter than the stops alone. One
  rule table serves both label colors, so this follows from the white label.
  Chartreuse, with its dark label, keeps the spec's order.
- **Brand fill.** `primary-foreground` on `primary-background` is checked even
  though the gradient covers that fill. It is the spec's gate for a brand color.
- **Tiers.** Button labels are ui (60). Body text, Card and Dialog descriptions,
  and field values are body (75). Metadata and placeholders are incidental (45).
  These follow `docs/phase-6/CONTRAST.md`.
- **InputGroup addon text.** Phase 6 did not measure it. Addons render labels,
  value prefixes such as `https://`, counters and helper text, which are UI
  text, so addon text is ui (60). The placeholder shares its color, so the ui
  pair covers it and no separate incidental pair is listed. The addon pair
  lifts dark `muted-foreground-subtle` from `#9a9890` to `#b6b4ab`, which Card
  and Dialog metadata share.
- **Error messages.** No component renders one, but a form puts one in a field
  description's place, in `error-subtle-foreground`. Phase 6 measured
  descriptions as body (75), so error messages are body on every surface.
- **Exempt text.** Disabled controls are inactive, so their text is not checked,
  as in Phase 6. A pending Button keeps its resting fill and label color, so the
  resting pairs cover it.
- **Edges on the Dialog surface.** The brief lists the field edge and focus
  outline on `background` and `container` only. Dialogs hold fields and
  focusable controls on `popover`, which is lighter than both in dark mode.
  Without a `popover` pair the navy dark focus outline lands at 2.84:1 there.
  The field edges and the focus outline are checked on `popover` too.
- **Edges that are not checked.** The outline Button border, hairlines and Card
  borders are decorative. The focused field's `primary-border` sits under the
  focus outline, which is checked. Translucent tokens such as `overlay` are
  never a pair's text or surface.
- **Field edge tokens.** The edge pairs protect `control-border` and
  `control-border-hover` for the resting and hovered field edge, and
  `error-subtle-foreground` for the invalid edge. Each is checked on
  `background`, `container` and `popover`, and the invalid edge also on the
  field's own `control-background` fill. The field styles must draw those
  edges with these tokens for the checks to apply.

## Styles

- **Resting and hovered field edge.** The source drew the resting edge with
  `--line-strong` (`border-default`), which is 1.6:1 on the page and fails 3:1.
  Lime draws it with `--nx-color-control-border` (`--control`, 3.84:1), the token
  the edge pairs protect. The field recipe sets `--nx-field-edge` to it. The
  source's hover edge was also `--control`, which would leave hover with no
  visible change. The hovered edge now has its own token,
  `--nx-color-control-border-hover`, a step toward `foreground`.
- **Invalid field edge.** The source used `--danger` (`error-background`). Lime
  uses `--nx-color-error-subtle-foreground` (`--danger-text`), the token the
  edge pairs protect.
- **Casts as colors.** `--glow-*-cast` and `--shadow-ink` are full colors now.
  Each `rgb(var(--x) / a)` is `color-mix(in srgb, <color> <a>%, transparent)`.
  Relative color syntax is not Baseline widely available.
- **Removed variants.** The Button error and dashed variants and the Input
  borderless, ghost and mono options carried no rules in the moved style blocks.
  They lived in the recipes and are not re-added.
- **Slot variables.** `--nx-glow-*`, `--nx-field-edge` and `--nx-field-fill`
  are set by the component classes, not declared in CSS.

## Button

- **Icon sizes.** The spec defines Button sizes sm, default and lg (32, 40 and
  48px) and no icon-only size. Lime keeps `icon-sm`, `icon` and `icon-lg`:
  square buttons at the same three heights, with the same type and glow as the
  text sizes. Icon-only buttons are a core use of the component, and removing
  them would break callers such as the Dialog close button.
- **Button group size.** The source Button inherited its size from an enclosing
  ButtonGroup when no `size` was set. Lime has no ButtonGroup, so the
  inheritance is dropped and `size` defaults to `default`. A component that
  wants a different size passes it explicitly.
- **Slot wrapper structure.** The source rendered the label, icons and pending
  mark through a recipe's parts. Lime keeps that anatomy and the centered
  pending mark (the label stays in place, at opacity 0 once the pending hold
  ends, so the button keeps its width and its name). The spec's
  spinner-plus-label layout is not used.
- **Long labels wrap.** The spec gives no rule for a label longer than its
  button's room, and its controls grow with enlarged text instead of clipping.
  Such a label wraps onto more lines, centered, and the button grows taller.
  Before, a string label was cut with an ellipsis and other children ran past
  the label box. A 320px viewport at 200% text cut the gallery's "View
  connection" and "Open … dialog" labels. `LongLabelWraps` proves it.
- **Unused anatomy attributes.** `data-icon-only` and `data-end-icon` stay on
  Button. They are part of its public anatomy, which the design keeps identical
  across systems, although Lime's CSS does not select on them.

## Input

- **Size name.** The spec defines three sizes (32, 40 and 48px) and calls the
  middle one `md`. Lime keeps the source name `default`, so `size` stays
  `'sm' | 'default' | 'lg'` and callers such as InputGroup use one vocabulary
  across systems. The heights, type sizes (14, 14, 16px) and line heights come
  from the spec.
- **Native element, no `onValueChange`.** The spec's Input wraps Base UI and
  adds `onValueChange`. Lime keeps today's native `<input>`: `onChange`, refs
  and form participation work as before, and there is no `fieldControl` export.
  Labelling uses native `htmlFor`/`id`, as the spec's own notes already say.
- **Read-only and file inputs.** The spec lists a read-only state but gives no
  separate look. Read-only keeps the resting edge and fill and is only excluded
  from the hover edge. `type="file"` is kept as a plain input with the same
  look, because the spec does not define a file picker.
- **Dropped source props.** `variant` (borderless, ghost) and `mono` are gone,
  as the spec has no slot for them.
- **Warning state.** The spec defines no warning field state. Lime has no
  warning edge and no warning text style on Input. A warning is plain helper
  text next to a field without `aria-invalid`, so only errors change the edge.
  Giving warnings their own edge would add a state the spec does not have.

## InputGroup

- **Whole component.** The spec defines no InputGroup. Lime keeps the source
  component and its parts (`InputGroup`, `InputGroupAddon`, `InputGroupButton`,
  `InputGroupText`, `InputGroupInput`, `InputGroupTextarea`) and styles it from
  the spec's field: the group draws the field edge, fill, radius, hover, focus
  ring and error edge, and the inner Input or textarea draws none of them.
  Reusing the field keeps a grouped field identical to a standalone Input.
- **Addon text color.** Addon text uses `muted-foreground-subtle` on the
  `control-background` fill, the pair the generator checks at the ui tier.
- **Dropped source props.** `variant` (borderless) and `mono` are gone, as the
  spec has no slot for them.
- **Parts and sizes the spec lacks.** Addon alignments (inline and block,
  start and end), `InputGroupTextarea` and the button sizes `xs`, `sm`,
  `icon-xs` and `icon-sm` stay. They are 32px buttons inside the 40px field,
  so they fit the spec's control heights without adding a new height.
- **Room for the control.** The spec gives no narrowest text control. The
  control's flex basis is 96px, the lab check's field floor, so the group's
  wrap moves an addon onto its own row before the control gets narrower. An
  inline-end addon on its own row stays at the row's end. Before, a 320px
  viewport at 200% text squeezed the gallery's `https://` and Copy group's
  control to 48px. `NarrowLargerText` proves it.
- **Disabled, read-only and invalid follow the control.** The spec has no
  group-level state. The field's `:has()` selectors look only at the group's
  `input` or `textarea`: a disabled control dims the group, a read-only one
  drops the hover edge, and an invalid one draws the error edge. A disabled or
  pending `InputGroupButton` changes only the button, so the typed value stays
  readable and the field keeps its look.
- **Focus follows any descendant.** The group shows its ring when any
  descendant, a button included, has focus-visible, so keyboard focus on an
  addon button still marks the field it belongs to.
- **No warning edge.** As for Input, a warning is helper text beside a field
  without `aria-invalid`.

## Card

- **Variants.** The spec defines surface, outline, raised and glow, plus an
  `interactive` prop. Lime keeps the source's two variants: `frame` (the spec's
  surface) and `panel` (the spec's outline). Raised, glow and interactive had no
  slot before and are not added.
- **Metadata.** The spec has no metadata part. `CardMeta` stays as a `span` in
  `muted-foreground-subtle`, the incidental-tier text the generator already
  checks on the Card surface.
- **Actions.** The spec has no header action. `CardAction` stays as a wrapping
  flex row with an 8px gap, the same gap as the footer.
- **Rows.** The spec's Card holds no row list. `CardRow` stays as a flex row with
  12px block padding and a `border-hairline` divider that the last row drops.
- **Flush content.** `padding="none"` on `CardContent` removes the 12px gap
  between its children so rows sit edge to edge. The spec has no such mode. The
  root's 20px padding is unchanged, so rows are flush with each other, not with
  the card edge.
- **Panel fill.** The spec's outline card sits on a grey area, so it takes the
  page color and a hairline. `frame` uses the container color with no border.
- **Part spacing.** The 16px gap between parts, 4px header gap and 18px title
  size come from the source recipe. The spec lists only the 20px padding and the
  panel radius.
- **Labels in stories.** Lime has no Label component, so the Card stories use native `<label>` elements.

## Dialog

- **API names.** The spec names sizes `sm`, `md` and `lg` (default `md`), the
  close toggle `showClose`, and the first focus `initialFocus`, on Base UI. Lime
  keeps Radix Dialog and the source names. `size` is `'sm' | 'default' | 'lg'`
  (384, 480 and 640px, default 480px). `showCloseButton` toggles the close
  button, and Radix's `onOpenAutoFocus` picks the first focus. Input uses the
  same `default` size name, so callers keep one vocabulary.
- **Parts the spec lacks.** The spec has no body part, no metadata and no
  generated header. Lime keeps the source's `DialogBody`, the `meta` slot on
  `DialogHeader` and `DialogFooter`, `DialogOverlay`, `DialogPortal`, and the
  `title`, `description` and `body` props on `DialogContent`. The body is a
  column with a 16px gap that scrolls. It is a tab stop only while its content
  overflows, so keyboard users can scroll it, and shows a `focus-default`
  outline at `--nx-borderwidth-focus`.
  Metadata uses `muted-foreground-subtle`, the incidental pair the generator
  checks on `popover`.
- **Height cap.** The spec caps the panel at `100dvh` minus 2rem and scrolls the
  whole panel. Lime caps it at `calc(100svh - 64px)` and scrolls only the body
  while the header and footer fit, so the header, close button and footer stay
  visible. When they leave the body no room, the panel's scroll area scrolls
  them all (see "Behavior ported from Ledger and Carbon"). `svh` keeps the cap
  steady while mobile browser chrome moves. `spec/LIME.md` approves this.
- **Text colors.** The spec lists `--fg-2` for the description and no title
  color. The title inherits `foreground` from the panel, and the description
  uses `muted-foreground`. Both are body-tier pairs on `popover`.
- **Long words.** The spec lets a long unbroken description overflow. The title
  and description keep the source's `overflow-wrap: anywhere`, so long strings
  wrap inside the panel.
- **Centering.** The spec positions the panel with `start-1/2` and a
  right-to-left correction. Lime centers it with `left: 50%` and
  `translate: -50% -50%`, which needs no correction. In right-to-left text the
  close button moves to the left, because it uses `inset-inline-end`. The
  footer metadata keeps the start edge, because it uses
  `margin-inline-end: auto`.
- **Close glyph.** The spec's close button uses its own icon set. Lime draws
  Phosphor's X at regular weight (MIT), the glyph the shared icon set used,
  copied into `close-icon.tsx`. It is 20px inside the 32px ghost `icon-sm`
  Button, 12px from the panel's top and end edges. `spec/LIME.md` keeps
  existing glyphs.
- **Outside a scope.** The spec only says the dialog portals into the scope.
  `usePortalContainer()` returns undefined outside a scope, and null inside one
  until the scope's portal element mounts, as the source's portal context did.
  Inside a scope, Dialog renders nothing while the element is null, so an
  initially open dialog never mounts in `document.body` first, during server
  hydration included. Outside a scope, Dialog leaves Radix's default,
  `document.body`, in place. The dialog still renders there, but no tokens
  apply.
- **Nested overlays.** The spec's `dialog-no-nesting` rule bans a Dialog inside
  a Dialog, and Lime has no menu or popover. The `NestedOverlayStacking` story
  opens a second Dialog only to prove Radix's layering. The top layer paints
  above, Escape closes it first, and focus returns to its trigger. Every layer
  uses `--nx-z-index-modal`, so a later layer stacks above by document order in
  the same portal element. The spec's `--z-popover` is dropped, so no layer sits
  higher.
- **Forced colors.** The spec's edge cases add a transparent border so the
  panel edge survives forced colors, but its panel classes draw no border. The
  source recipe declared `border: 0 solid transparent`, which has no width.
  Lime draws a 1px transparent border, so forced colors show the edge with no
  extra code path. Under border-box sizing the border moved content 1px inward,
  so the scroll area's padding is 23px and the close offsets are 11px. Content still sits
  24px and the close 12px from the outer edge, as in the spec. The width, the
  width caps and the height cap are outer sizes, so they are unchanged.
- **Labels in stories.** Lime has no Label component, so the Dialog stories use
  native `<label>` elements.

## Scope

- **Code font size.** Lime has no code text, so nothing reads `--nx-code-scale`.
  `Preferences` keeps `codeFontSize` and the scope still writes
  `--nx-code-scale`, so one preferences object has the same type in every
  system and a caller can switch systems without changing it.

## Behavior ported from Ledger and Carbon

Every system adopts these behavior changes (Main session decision). Each row
names the source commits, with any review fix commit, and the stories that
fail without the change. Ledger's commits are on `claude/ledger-system-76131b`,
Carbon's on `claude/carbon-system-a76314` and Current's on
`claude/current-system-55cbe0`.

| Change                                                                                                                                                | Source                                                          | Proof                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A pending Button is busy (`aria-disabled`, `aria-busy`), not natively disabled, so a focused Save keeps focus and a modal Dialog keeps its focus trap | Ledger `04e1d265`, `925e4709`                                   | Button `Loading`, `PendingTransition`, `PendingBlocksImplicitSubmit`; InputGroup `DisabledButtonOnly`                                                         |
| A closing Dialog panel takes no clicks                                                                                                                | Ledger `d1128b72`, `26e9b1b2`; mechanism from Carbon `f94d1a9e` | Dialog `ClosingPanelTakesNoClicks`                                                                                                                            |
| The Dialog body is a tab stop only while it overflows                                                                                                 | Ledger `4d83bc48`, `cbbebded`                                   | Dialog `FocusTrapAndReturn`, `ScrollableContent`, `WithDataAttributes`, `ComposedSlotsAndNativeProps`, `BodyTabStopFollowsContent`, `FocusedBodyKeepsItsStop` |
| A press on an InputGroup addon or inset focuses the control. A press on an addon's own control stays with it                                          | Ledger `64c56a7d`, `cd228378`, `ebd238cc`                       | InputGroup `AddonFocusesControl`, `AddonControlKeepsItsPress`, `AddonFocusesControlInDialog`                                                                  |
| A press on an in-group button keeps the field's focus                                                                                                 | Ledger `64c56a7d`                                               | InputGroup `PressKeepsFieldFocus`                                                                                                                             |
| Ctrl or Meta with Enter submits an InputGroup textarea's form, unless its Save is pending or disabled                                                 | Ledger `64c56a7d`, `96bdc180`                                   | InputGroup `TextareaSubmitsWithModEnter`                                                                                                                      |
| Pending holds the label for the state duration before the ring shows, under reduced motion too                                                        | Ledger `9b655d91`, `3d20478b`, `2c164ca1`                       | Button `PendingHoldsLabelFirst`, `ReducedMotionStopsSpinner`                                                                                                  |
| A held Ctrl or Meta with Enter submits once                                                                                                           | Ledger `745b8ce7`                                               | InputGroup `TextareaSubmitsWithModEnter`                                                                                                                      |
| The pointer-cursor preference skips a disabled link Button                                                                                            | Ledger `8bd55628`                                               | Button `PointerPreferenceSkipsBlocked`                                                                                                                        |
| A closing Dialog is inert, so Enter or Space on a control in it does nothing                                                                          | Carbon `f94d1a9e`                                               | Dialog `ClosingPanelIgnoresKeys`                                                                                                                              |
| A held Enter presses a Button once and submits a field's form once                                                                                    | Ledger `dd486fe0`                                               | Dialog `HeldEnterOpensOnce`, Input `HeldEnterSubmitsOnce`                                                                                                     |
| An Escape that ends IME composition neither closes the Dialog nor reaches the caller's `onEscapeKeyDown`                                              | Carbon `5100d69c` (`dismissUnlessComposing`)                    | Dialog `ComposingEscapeKeepsDialogOpen`                                                                                                                       |
| The lab's Light/Dark and 100%/200% pairs are one toggle each, "Dark" and "200% text"                                                                  | Carbon `5100d69c` (`ToolbarToggle`, gallery)                    | `lab/check-layout.mjs` (`lab toggles`)                                                                                                                        |
| The pointer-cursor preference skips every disabled, aria-disabled or busy target                                                                      | Carbon `8c8b0633`                                               | Scope `PointerCursorSkipsBusyTargets`, Button `PointerPreferenceSkipsBlocked`                                                                                 |
| A mode switch tweens no Button or field                                                                                                               | Ledger `7edb9da1`                                               | Scope `ModeSwitchRecolorsAtOnce`                                                                                                                              |
| A tap on a Button or field acts at once (`touch-action: manipulation`)                                                                                | Ledger `4161e883`                                               | Button and Input `TapActsAtOnce`                                                                                                                              |
| The scope and its portal keep text at its set size on rotation (`-webkit-text-size-adjust: 100%`)                                                     | Ledger `bcdc71f5`                                               | Scope `TextKeepsItsSizeOnRotation`                                                                                                                            |
| Mono fields turn off spellcheck, autocapitalize and autocorrect                                                                                       | Ledger `4f2bba0f`                                               | Not applicable: Lime has no mono field (see Input, "Dropped source props")                                                                                    |
| An in-group button takes a press across the field's full height                                                                                       | Ledger `e0754f7d`                                               | InputGroup `InGroupButtonHitArea`                                                                                                                             |
| A press on the scrim of a Dialog that refuses to close keeps focus where it was                                                                       | Current `86193b2c` (`DialogOverlay`)                            | Dialog `ScrimPressKeepsFocus`                                                                                                                                 |
| A Dialog footer that swaps in place takes a distinct `key` per footer                                                                                 | Current `86193b2c` (lab `GoalDialog`)                           | Not applicable: no lab Dialog footer swaps in place                                                                                                           |
| Under forced colors the pending ring keeps its gap: a conic mask cuts it, not a transparent border side                                               | Ledger `8a0e1043`, a forced-colors bug in Current's round 4     | Button `PendingRingUnderForcedColors`                                                                                                                         |
| A Dialog whose header and footer outgrow the height cap scrolls them all, so the footer stays reachable                                               | Carbon `f4084ad3`, found by Current                             | Dialog `NarrowLargeTextReachesFooter`, `HeaderAndFooterFixedWhenTheyFit`; `lab/check-layout.mjs` vertical dialog rule                                         |

- **Pending against the spec.** `spec/LIME.md` (Deliberate adaptations) keeps
  the native-disabled pending policy and says focusable pending is not
  implemented. This port overrides that line on Main's decision for every
  system. Lime's upstream source keeps a pending Button focusable, so the change
  moves Lime toward its source. The spec text is unchanged. Amending it needs a
  separate decision.
- **Pending hover.** A pending Button is no longer natively disabled, so the
  `hover:enabled:` fills of the secondary, ghost, outline and link variants
  also need `not-aria-disabled`. A pending Button keeps its resting fill on
  hover. `PendingIgnoresHover` proves it.
- **Hold duration.** The spec names no state duration. The hold uses
  `--dur-instant` (80ms, `--nx-motion-duration-faster`), the duration Lime's
  Button and field change state over. `pending-label` is a new utility.
- **Inert, not pointer-events.** Carbon's `inert` replaces Ledger's
  `pointer-events: none !important`, as Carbon's commit does. Inert blocks
  pointer and key input, so one rule covers the click and the key rows.
- **Text cursor.** A press anywhere on an InputGroup focuses its control, so
  the group shows the text cursor and an in-group button keeps the arrow, as in
  Ledger `64c56a7d`.
- **Hit area geometry.** Lime's in-group button is a 32px capsule centered in a
  taller field, so a fixed inset can't reach the field's edges. Its `::after`
  computes its block inset from the field's inner height. The group sets two
  new variables for that from the control's size: `--nx-field-height` and
  `--nx-field-line`.
- **Scrim press.** A Dialog that refuses to close, such as one waiting on a
  pending Save, kept the dialog open on a scrim press, but the press moved
  focus to the page body. `DialogOverlay` now cancels the mousedown default,
  as Current's does. Radix dismisses on `pointerdown`, so a scrim press still
  closes a dialog that allows it (`OverlayClick`). `ScrimPressKeepsFocus`
  presses the scrim with the real pointer, with focus on the field and then on
  the pending Save. Main's message named Current `d3d8e2bf`. The fix is in
  `86193b2c`, the next round 3 commit.
- **Footer keys.** Current gave its two swapping goal footers distinct keys,
  so React never reuses Keep editing's button as Save. Every Dialog footer in
  this system's lab is static: its actions change `disabled` or `loading`, and
  none swaps for another. There is nothing to key.
- **Header and footer reach.** The header and footer don't shrink, and only
  the body scrolled, so when they outgrew the height cap the footer ended
  below the panel, off screen and out of reach. A new `dialog-scroll` part
  fills the panel and holds the header, body and footer, as Carbon's does. The
  body scrolls while they fit. When they don't, the scroll area scrolls them
  all. The panel never clips. Its 23px padding and 16px gap move to the scroll
  area, which is positioned, so the close button scrolls with the header.
  Before the fix, at 320px and 200% text, the lab's long-title Dialog ended its
  footer 523px below the panel, and the screen's "Delete connection" footer
  32px below.
- **Vertical dialog rule.** The layout check scrolls the end of each
  `[data-slot^=dialog-]` part of an open Dialog into view, and fails a part
  whose bottom still ends below the panel. A raw comparison would fail a
  footer that sits below the panel until its scroll area scrolls. The
  gallery's "Open long-title dialog" gives the check a header and footer that
  outgrow the cap at 320px and 200% text.
- **Real IME open.** `ComposingEscapeKeepsDialogOpen` uses synthetic events. An
  Escape from a real input method is untested.
- **Lab proof.** The lab has no stories, so the layout check proves the toggles
  and fails on the old pairs.
- **Ring under forced colors.** Forced colors repaint every border side, so
  the ring's gap, a transparent inline-end side, closed into a full ring that
  looked still while it turned. The ring is now whole, and a conic mask cuts
  the quarter gap, as Ledger's arc does. The gap moves from the inline end to
  the right in right-to-left text. A turning ring has no reading direction.
  `PendingRingUnderForcedColors` emulates forced colors through the test
  browser's DevTools session, as Carbon's `PendingArcUnderForcedColors`
  (`52308335`) does. It reads computed style: all four sides take one color,
  and the mask clears 45deg to 135deg. It fails on the border gap, whose mask
  is none. Without forced colors the ring looks as before.
- **Not ported.** Ledger's presentation rows stay with Ledger: the link Button
  capsule (`a0aa8d4c`) and the hovered in-group button (`7b7c8465`). The arc
  mask (`8a0e1043`) is ported above, as a forced-colors fix.
