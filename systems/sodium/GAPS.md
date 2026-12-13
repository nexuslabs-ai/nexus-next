# Gaps

This file lists every gap the agent filled while building this system from
`spec/SODIUM.md`. Each entry names what the spec was missing, what was chosen,
and why. Entries are grouped by topic. Later tasks add their component gaps
under their own headings.

## Reference cleanup

Downloaded source snapshots and their hash-only tests were removed on
12 December 2026. The local spec, fixed-value checks, palette checks and behavior
stories remain.

## Shared recipe removal

The shared Sodium recipes, foundations and identity lab were removed from
`packages/` and `apps/` on 12 December 2026. "Today's recipe" in the entries
below means their last version, at commit `dbbc926d`.

## Brand list

- **Brand colors.** The spec gives one yellow and no list. `color/brands.ts`
  lists yellow `#ffd400` (the spec's own, first), navy `#1e3a8a`, blue
  `#2563eb` and violet `#7c3aed`. Navy is the dark color. Blue and violet are
  mid-tones. None is red.
- **Choosing a color.** The spec has no setting for it. `brand.config.ts`
  exports `chosenBrand = 'yellow'`, and `generate.mjs` writes
  `styles/tokens.css` for it. One exported constant is the smallest setting that
  a build can read.

## Color rules

Rules live in `color/rules.ts`. A mix amount is the percentage of the first
color, mixed in OKLab. ΔE is the OKLab distance between the rule's output for
`#ffd400` and the spec value, before the contrast fixer runs. Below about 0.02
the two are hard to tell apart. `color/rules.test.ts` holds every token under
0.03 for `#ffd400`, except the two field edges. Its `DEVIATIONS` list names them,
and "Resting field edge" and "Hovered field edge" below say why.

| Token                       | Mode  | Rule                                                    | Spec value                | Rule output |     ΔE |
| --------------------------- | ----- | ------------------------------------------------------- | ------------------------- | ----------- | -----: |
| `primary-background`        | light | brand                                                   | `#ffd400`                 | `#ffd400`   |      0 |
| `primary-background-hover`  | light | mix brand, white, 90                                    | `#ffdf3d`                 | `#ffd945`   | 0.0170 |
| `primary-background-active` | light | brand color, unlocked                                   | `#ffd400`                 | `#ffd400`   |      0 |
| `primary-foreground`        | light | readable `#161512` or `#ffffff` on `primary-background` | `#161512`                 | `#161512`   |      0 |
| `primary-border`            | light | mix brand, black, 89                                    | `#d9b400`                 | `#dbb500`   | 0.0042 |
| `primary-border-hover`      | light | mix brand, black, 97                                    | `#f0cf2c`                 | `#f5cc00`   | 0.0113 |
| `primary-light`             | light | fixed white at 0.55                                     | `rgb(255 255 255 / 0.55)` | same        |      0 |
| `primary-light-hover`       | light | fixed white at 0.85                                     | `rgb(255 255 255 / 0.85)` | same        |      0 |
| `primary-ring`              | light | mix brand, white, 19                                    | `#fff9df`                 | `#fff8de`   | 0.0024 |
| `focus-default`             | light | mix brand, black, 56                                    | `#7a5d00`                 | `#745f00`   | 0.0116 |
| `control-border-focus`      | light | mix brand, black, 73                                    | `#a88c00`                 | `#a88a00`   | 0.0053 |
| `control-ring-focus`        | light | mix brand, white, 39                                    | `#fff1b8`                 | `#fff0ba`   | 0.0041 |
| `primary-background`        | dark  | mix brand, `background`, 19                             | `#3a3107`                 | `#39331c`   | 0.0219 |
| `primary-background-hover`  | dark  | mix brand, `background`, 26                             | `#4a3f09`                 | `#483f1f`   | 0.0206 |
| `primary-background-active` | dark  | mix brand, `background`, 13                             | `#2e2705`                 | `#2d291a`   | 0.0256 |
| `primary-foreground`        | dark  | brand color, unlocked                                   | `#ffd400`                 | `#ffd400`   |      0 |
| `primary-border`            | dark  | brand color, unlocked                                   | `#ffd400`                 | `#ffd400`   |      0 |
| `primary-border-hover`      | dark  | brand color, unlocked                                   | `#ffd400`                 | `#ffd400`   |      0 |
| `primary-light`             | dark  | brand at alpha 0.22                                     | `rgb(255 212 0 / 0.22)`   | same        |      0 |
| `primary-light-hover`       | dark  | brand at alpha 0.36                                     | `rgb(255 212 0 / 0.36)`   | same        |      0 |
| `primary-ring`              | dark  | brand at alpha 0.1                                      | `rgb(255 212 0 / 0.1)`    | same        |      0 |
| `focus-default`             | dark  | brand color, unlocked                                   | `#ffd400`                 | `#ffd400`   |      0 |
| `control-border-focus`      | dark  | mix brand, black, 84                                    | `#c9a700`                 | `#caa800`   | 0.0031 |
| `control-ring-focus`        | dark  | brand at alpha 0.16                                     | `rgb(255 212 0 / 0.16)`   | same        |      0 |
| `control-border`            | light | fixed `#8a8478`, the spec's `--line-control`            | `#e2dfd5`                 | `#8a8478`   | 0.2882 |
| `control-border-hover`      | light | mix `control-border`, `foreground`, 70                  | `#ecebe5`                 | `#646057`   | 0.4493 |
| `control-border`            | dark  | fixed `#736d61`, the spec's `--line-control`            | `#2c2a25`                 | `#736d61`   | 0.2515 |
| `control-border-hover`      | dark  | mix `control-border`, `foreground`, 70                  | `#36332d`                 | `#989389`   | 0.3425 |
| every other token           | both  | fixed at the spec value                                 | Appendix A                | same        |      0 |

- **Colors from one brand.** The spec asks for its authored values and warns
  against deriving them from one yellow seed. This system generates its colors
  from a picked brand color, because Sodium is a separate system that can be
  built for any color on the list. For the spec's own yellow every rule lands
  within ΔE 0.03 of the authored value before the fixer runs, except the field
  edges below. Every color the fixer then moves is listed under "Colors the
  fixer moves", so no change is silent.
- **Only the light fill is locked.** Light `primary-background` is the brand
  exactly and never moves. The spec also uses `#ffd400` for the light pressed
  fill and, in dark mode, for the label, both edges and the focus outline.
  Those use `brandColor`, the brand mixed with itself at 100%. It is the same
  color as `brand`, but a `brand` rule is locked and a `mix` rule is not, so the
  fixer may move it. That matters in dark mode: navy text on a navy tint is
  unreadable, and the fixer must be free to lighten it. A plain 100% mix is the
  clearest form that reproduces `#ffd400` exactly. Ramp step 200 was measured
  too. It starts light for every brand, but it lands at ΔE 0.011 for yellow and
  needs a reader to know the ramp.
- **Dark tints.** The spec gives `#3a3107`, `#4a3f09` and `#2e2705` for the dark
  rest, hover and pressed fills, and no rule. Each mixes the brand into the dark
  page (`background`): 19%, 26% and 13%. Mixing into the page keeps each tint a
  shade of the page the button sits on. A near-neutral second color drops
  chroma as fast as it adds darkness, so the tints come out greyer than the
  spec (ΔE 0.021–0.026). Mixing with black fits closer (ΔE 0.006–0.008) and was
  not used, because the tint is meant as the brand laid into the page. A dark
  brand gives tints close to the page and to each other: navy's pressed, rest
  and hover tints are `#161a20`, `#161c27` and `#171f2f` (see "Close dark
  tints").
- **Darker edges and focus.** The light focus outline, the light primary edges
  and the focused field edge in both modes mix the brand toward black. Mixing
  keeps each one a darker shade of whatever brand is picked. The light hover
  edge `#f0cf2c` is the brand at 97% (ΔE 0.011). A mid grey fits slightly
  closer (ΔE 0.0075), but one family of mixes is easier to read.
- **Lighter fills and rings.** The light hover fill, the light primary ring and
  the light field focus ring mix the brand toward white. Mixing toward white in
  OKLab drops chroma as fast as it adds lightness, so the hover fill is paler
  than the spec (ΔE 0.017). No rule kind lightens and keeps chroma, so this is
  accepted.
- **Dark lights and rings.** The spec writes the dark primary light, light
  hover, ring and field focus ring as `rgb(255 212 0 / a)`. Each is the brand at
  the spec's alpha, so the glow takes the picked brand's hue.
- **Label color.** The spec fixes the light label at `#161512`. A `readable`
  rule picks `#161512` or `#ffffff`, whichever reads better on the brand fill,
  so a dark brand gets a white label. The dark label follows the brand, as the
  spec's yellow text does.
- **Aliases become copies.** The spec sets `--field-edge` and `--secondary-edge`
  to `var(--line)`. A rule cannot alias another token, so `secondary-border` is
  fixed at the same value as `border-default`. `control-border` does not copy
  `--line`: see "Resting field edge".
- **One panel, two tokens.** `--panel` fills the Card header, the `panel` Card
  and the Dialog. `container` and `popover` carry the same rule, so the fixer
  may move either alone.
- **Grays and status colors stay fixed.** The spec's warm grays, white sheen and
  error colors are `fixed` rules with the spec's values. The brand does not
  tint them, because the spec says nothing about tinting and it would change
  every neutral for every brand. The dark `--field-ring-fail` is the dark
  `--fail` at alpha 0.18, but it stays a fixed status color. The fixer may still
  move a fixed color that fails a pair.
- **Resting field edge.** The spec draws it with `--line`: `#e2dfd5` light and
  `#2c2a25` dark. That fails 3:1 everywhere. In light mode it is 1.33:1 on the
  page and 1.28:1 on `container` and `popover`. In dark mode it is 1.29:1 and
  1.20:1. Left to the fixer, it and the hovered edge would land on the same 3:1
  floor and look alike. `control-border` is now fixed at the spec's own control
  edge, `--line-control`: `#8a8478` light and `#736d61` dark. It reaches 3.72:1
  on the page and 3.55:1 on `container` and `popover` in light mode, and 3.59:1
  and 3.35:1 in dark mode, so the fixer never moves it. ΔE 0.288 light, 0.252
  dark.
- **Hovered field edge.** The spec gives `#ecebe5` light and `#36332d` dark. In
  light mode that is 1.19:1 on the page and 1.14:1 on the panels. In dark mode
  it is 1.47:1 and 1.37:1. `control-border-hover` mixes `control-border` 70%
  with `foreground` in OKLab, as Lime's does: `#646057` light (6.26:1 on the
  page, 5.99:1 on the panels) and `#989389` dark (6.03:1 and 5.63:1). It moves
  away from the surface, so it only gains contrast and stays a visible step from
  rest. The spec's light hover edge was lighter than rest. A lighter edge cannot
  stay at 3:1 next to a resting edge that only just clears it, so the light
  hover edge now darkens instead. ΔE 0.449 light, 0.343 dark.
- **Label light layers.** The pairs need the part of each button light that
  reaches the label (see "Which light covers the label"). Four tokens with no
  spec value carry it: `primary-light-label`, `primary-light-label-hover`,
  `secondary-light-label` and `secondary-light-label-hover`. Each is its light
  at 30% of the light's alpha. In light mode that is white at 0.165, 0.255,
  0.285 and 0.3. In dark mode it is the brand at 0.066 and 0.108, and `#f5f3ee`
  at 0.018 and 0.033. No component reads them. They are emitted like every other
  color, because the generator writes every color it checks.

## Token names

Colors are emitted as `--nx-color-<name>` and every other value under the name
below. Names marked **new** are not existing nxds names.

| Spec token                                              | Emitted as                                                      | New     |
| ------------------------------------------------------- | --------------------------------------------------------------- | ------- |
| `--page`                                                | `--nx-color-background`                                         |         |
| `--panel`                                               | `--nx-color-container`, `--nx-color-popover`                    |         |
| `--well`                                                | `--nx-color-disabled`                                           |         |
| `--hover`                                               | `--nx-color-background-hover`                                   |         |
| `--pressed`                                             | `--nx-color-background-active`                                  |         |
| `--scrim`                                               | `--nx-color-overlay`                                            |         |
| `--text-1`                                              | `--nx-color-foreground`                                         |         |
| `--text-2`                                              | `--nx-color-muted-foreground`                                   |         |
| `--text-3`                                              | `--nx-color-muted-foreground-subtle`                            |         |
| `--text-disabled`                                       | `--nx-color-disabled-foreground`                                |         |
| `--line`                                                | `--nx-color-border-default`                                     |         |
| `--line-faint`                                          | `--nx-color-border-hairline`                                    |         |
| `--focus`                                               | `--nx-color-focus-default`                                      |         |
| `--field-bg`                                            | `--nx-color-control-background`                                 |         |
| `--field-hover`                                         | `--nx-color-control-background-hover`                           |         |
| `--field-focus-bg`                                      | `--nx-color-control-background-focus`                           | **new** |
| `--field-edge`                                          | `--nx-color-control-border`                                     | **new** |
| `--field-edge-hover`                                    | `--nx-color-control-border-hover`                               | **new** |
| `--field-focus-edge`                                    | `--nx-color-control-border-focus`                               | **new** |
| `--field-ring-hover`                                    | `--nx-color-control-ring-hover`                                 | **new** |
| `--field-ring-focus`                                    | `--nx-color-control-ring-focus`                                 | **new** |
| `--field-ring-fail`                                     | `--nx-color-error-ring`                                         | **new** |
| `--primary-bg`                                          | `--nx-color-primary-background`                                 |         |
| `--primary-hover`                                       | `--nx-color-primary-background-hover`                           |         |
| `--primary-pressed`                                     | `--nx-color-primary-background-active`                          |         |
| `--primary-text`                                        | `--nx-color-primary-foreground`                                 |         |
| `--primary-edge`                                        | `--nx-color-primary-border`                                     |         |
| `--primary-edge-hover`                                  | `--nx-color-primary-border-hover`                               | **new** |
| `--primary-light`, `-light-hover`                       | `--nx-color-primary-light`, `-light-hover`                      | **new** |
| `--primary-ring`                                        | `--nx-color-primary-ring`                                       | **new** |
| `--secondary-bg`, `-hover`, `-pressed`                  | `--nx-color-secondary-background`, `-hover`, `-active`          |         |
| `--secondary-edge`, `-edge-hover`                       | `--nx-color-secondary-border`, `-border-hover`                  | **new** |
| `--secondary-light`, `-light-hover`                     | `--nx-color-secondary-light`, `-light-hover`                    | **new** |
| `--secondary-ring`                                      | `--nx-color-secondary-ring`                                     | **new** |
| `--fail`                                                | `--nx-color-error-border`                                       |         |
| `--fail-text`                                           | `--nx-color-error-subtle-foreground`                            |         |
| `--fail-tint`                                           | `--nx-color-error-subtle`                                       |         |
| (none; light under the primary label)                   | `--nx-color-primary-light-label`, `-label-hover`                | **new** |
| (none; light under the secondary label)                 | `--nx-color-secondary-light-label`, `-label-hover`              | **new** |
| `--font-sans`                                           | `--nx-typography-family-font-sans`                              |         |
| `--font-mono`                                           | `--nx-typography-family-font-mono`                              |         |
| `--type-body`, `-body-sm`, `-caption`                   | `--nx-typography-font-body`, `-body-sm`, `-caption`             | **new** |
| `--type-label-lg`, `-label`, `-label-sm`                | `--nx-typography-font-label-lg`, `-label`, `-label-sm`          | **new** |
| `--type-code` at the UI scale                           | `--nx-typography-font-header`                                   | **new** |
| `--type-code`, `--type-code-sm`                         | `--nx-typography-font-code`, `-code-sm`                         | **new** |
| `--tracking-label-lg`, `-label`, `-label-sm`            | `--nx-typography-letterspacing-label-lg`, `-label`, `-label-sm` | **new** |
| `--measure-hint`                                        | `--nx-typography-measure-hint`                                  | **new** |
| `--control-sm`, `--control`, `--control-lg`             | `--nx-control-height-sm`, `-md`, `-lg`                          | **new** |
| `--field-inset-sm`, `--field-inset`, `--field-inset-lg` | `--nx-control-inset-sm`, `-md`, `-lg`                           | **new** |
| `--head`                                                | `--nx-layout-header-height`                                     | **new** |
| `--icon-sm`, `--icon`                                   | `--nx-icon-size-sm`, `-md`                                      | **new** |
| `--line-width`                                          | `--nx-borderwidth-default`                                      |         |
| `--focus-width`                                         | `--nx-borderwidth-focus`                                        | **new** |
| `--focus-offset`                                        | `--nx-focus-offset`                                             | **new** |
| `--radius`                                              | `--nx-radius-default`                                           | **new** |
| `--pending-cell`                                        | `--nx-pending-cell-size`                                        | **new** |
| `--dur-press`                                           | `--nx-motion-duration-faster`                                   |         |
| `--dur-state`                                           | `--nx-motion-duration-fast`                                     |         |
| `--dur-overlay`                                         | `--nx-motion-duration-default`                                  |         |
| `--dur-light`                                           | `--nx-motion-duration-moderate`                                 |         |
| `--dur-glow`                                            | `--nx-motion-duration-slow`                                     |         |
| `--dur-pending`                                         | `--nx-motion-duration-pending`                                  | **new** |
| `--ease-out`                                            | `--nx-motion-ease-enter`                                        |         |
| `--ease-in`                                             | `--nx-motion-ease-exit`                                         |         |
| `--ease-soft`                                           | `--nx-motion-ease-soft`                                         | **new** |
| `--overlay-sm`, `--overlay`, `--overlay-lg`             | `--nx-overlay-width-sm`, `-md`, `-lg`                           | **new** |
| `--z-overlay`                                           | `--nx-z-index-modal`                                            |         |

- **New color names.** Each new color name keeps an nxds family prefix
  (`control`, `primary`, `secondary`, `error`) and a part from the existing
  vocabulary (`background`, `border`, `ring`) plus a state suffix. `light` names
  the button's light, which has no nxds role. `light-label` is the share of it
  that reaches the label.
- **Existing names reused by meaning.** nxds's duration scale runs faster,
  fast, default, moderate and slow. Sodium's five transition durations (press
  80ms, state 120ms, overlay 160ms, light 240ms, glow 320ms) map onto it in
  order, as Lime's do. nxds's `moderate` is 240ms too. `--ease-out` decelerates
  like nxds's `ease-enter`, and `--ease-in` accelerates like `ease-exit`.
  `--line-width` is nxds's default 1px border.
- **New value names.** Each keeps an nxds family prefix where one fits
  (`typography`, `control`, `layout`, `radius`, `motion`). Control heights,
  overlay widths, the focus width and the focus offset reuse Lime's names. Icon
  sizes and the pending cell have no nxds family, so they take a plain
  descriptive name. The field insets are `control-inset`, so they do not collide
  with a field's own `--nx-field-inset` slot variable.
- **Type roles.** Each role is a `font` shorthand, as Lime's
  `--nx-typography-font-body` is: weight 400, then size and line height each
  times a preference scale, then the family. Body, label and header roles follow
  `var(--nx-ui-scale)`. Code roles follow `var(--nx-code-scale)`. The scope
  defines both. The header role is `--type-code` at the UI scale, because a Card
  or Dialog title is interface text, not code. Today's recipe does the same.
  Field text reuses the sans roles, as the spec's Input table gives: sm
  `caption`, default `body-sm`, lg `body`. Case is not a value: label roles are
  uppercase in their component classes.

## Dropped tokens

Nothing in Button, Input, InputGroup, Card or Dialog uses these, so they are not
emitted. The list was checked against every Sodium variable that today's
Sodium recipes read (`packages/react/src/components/*/looks/` and
`packages/react/src/looks/`).

- **Colors:** `--code-surface`, `--selected`, `--selected-strong`,
  `--text-inverse`, `--line-control`, `--mark`, `--dot`, `--accent`,
  `--accent-text`, `--accent-edge`, all six `--check-*` tokens,
  `--row-highlight`, `--row-highlight-edge`, `--ok`, `--ok-text`, `--ok-tint`,
  `--warn`, `--warn-text`, `--warn-tint`, `--data-1` to `--data-6`, `--caret`
  and `--scrollbar-thumb`.
- **`--line-control`:** not emitted under its own name. Its values (`#8a8478`,
  `#736d61`) start the resting field edge, `control-border`, because the spec's
  `--field-edge` fails 3:1. See "Resting field edge".
- **Type:** `--type-display`, `--type-title`, `--type-heading`,
  `--type-heading-sm`, `--type-figure`, `--type-micro`, `--tracking-display`,
  `--tracking-title`, `--tracking-heading` and `--tracking-body`.
  `--tracking-body` is 0, the browser's default, so no part needs to set it.
  `--weight-normal` is the 400 in each font shorthand. `--mono-scale` (0.85)
  sizes mono set inside sans text. No part sets mono inside sans: the InputGroup
  keycap inherits its addon's mono label type.
- **Space:** `--space-0-5` to `--space-10` and `--inset`. The components use
  these lengths but write them in their own classes, as Lime's components do.
- **Sizes and lines:** `--row`, `--row-sm`, `--marker`, `--cap`, `--rail`,
  `--dot-pitch`, `--rail-pitch`, `--rail-dot`, `--shadow-none` and `--z-raised`.
  The spec has no elevation shadows, so components write `box-shadow: none`.
- **Motion:** `--dur-wipe`, `--dur-draw`, `--dur-type`, `--dur-scramble`,
  `--overlay-shift` and `--ease-linear`.
- **Layout:** `--popover`, `--toast`, `--menu-min`, `--popup-max`,
  `--tooltip-max`, `--label-col`, `--meter`, `--measure`, `--scrollbar-size` and
  `--scrollbar-gap`.

## Contrast pairs

Pairs live in `color/pairs.ts`. Light and dark use the same list.

- **Tiers.** Button labels are ui (60). Body text, Card and Dialog descriptions
  and metadata, field values and error messages are body (75). No text is
  incidental: metadata uses `muted-foreground`, so its pairs are the
  description pairs. These follow `docs/phase-5/CONTRAST.md` and Lime's tiers.
- **Lit labels are measured twice.** The primary and secondary labels are
  checked on their rest, hover and held fills. Rest and hover are checked again
  under the part of their light that reaches the label. Held turns the light
  off. For a dark label the bare fill is the strict case, because the light
  only lightens it. For a white label (navy, blue, violet) the layer is the
  strict case.
- **Which light covers the label.** The light is two gradients. The linear one
  fades from 45% of the light at the top edge to nothing at 40% of the height.
  The radial one rises from below the button and fades out 68% of the way along
  its ray. The label's line box sits centred in a padding box of 24, 30 or 34px,
  with a line of 16, 16 or 20px (sm, default, lg). There the linear light
  reaches the line's top at 26%, 19% and 22% of the light's alpha. The radial
  light reaches the line's bottom at 30%, 23% and 26%. The two do not overlap
  inside the line box. The full light is far stricter: white navy, blue and
  violet labels measure Lc 42–53 under the full resting light in light mode, on
  a fill the fixer may not move. So each light has a layer token at 30% of its
  alpha, the largest share (see "Label light layers"). A larger text preference
  makes the Button taller and the share larger. Like Lime's, the pairs measure
  the default sizes.
- **Destructive label.** `error-subtle-foreground` on `error-subtle`, then under
  the `background-hover` and `background-active` washes that the hover and held
  states lay over the fill.
- **Ghost label.** `muted-foreground` on each surface at rest, then
  `foreground` under each wash on each surface for hover and held. A ghost
  InputGroup button sits on the field's fill, so the same pairs run on the
  resting, hovered and focused fills. They pass as generated, so the fixer moves
  nothing for them. The lowest is dark `muted-foreground` on the hovered fill,
  Lc 74.37 against ui 60.
- **Brand fill.** `primary-foreground` on the bare `primary-background` is the
  gate for a brand color. An unreadable brand, such as teal `#14b8a6`, throws.
- **Field text.** The value is checked on the field's rest, hover and focus
  fills at body. The placeholder and InputGroup addon text share
  `muted-foreground-subtle`, checked at ui, as Lime's "InputGroup addon text"
  entry explains.
- **Placeholder and addon text on every field fill.** Lime and Phase 5 check
  this text on the resting fill only. Sodium's field changes its fill on hover
  and focus, and the text sits on those fills too, so it is checked on all
  three at ui. In dark mode the hovered fill `#21201e` is the lightest and
  decides the color: Lc 46.76 before the fix, 60.31 after. Only the text moves,
  so the field's fills keep their spec values and stay apart.
- **Exempt text.** Disabled controls are inactive, so their text is not
  checked, as in Phase 5. A pending Button keeps its resting fill and label, and
  a focused Button only adds an outline, so the resting pairs cover both.
- **Edges.** The resting, hovered and focused field edges, the invalid edge
  (`error-border`) and the focus outline are checked on `background`,
  `container` and `popover`. Dialogs hold fields on `popover`. The invalid edge
  is also checked on the field's own fill.
- **Focus outline inside a field.** An InputGroup button's outline sits over
  the focused group fill, so `focus-default` is also checked on
  `control-background-focus`. It passes as generated: the lowest is navy dark at
  3.22:1.
- **Edges that are not checked.** Card and Dialog borders, hairlines, halos and
  rings are decorative. A Button's edge is a filled button's own edge, which is
  not checked. The dark `primary-border` and `primary-border-hover` stay the
  brand, so a dark brand's edge sits close to its tint. Navy's `#1e3a8a`
  measures 1.65:1 on its resting tint and 1.78:1 on the page. Blue measures
  3.02:1 and 3.57:1, violet 2.78:1 and 3.24:1, yellow 8.81:1 and 12.88:1.
- **Close dark tints.** No pair keeps rest, hover and held apart. In OKLCH
  lightness, navy's held, rest and hover tints are 0.216, 0.226 and 0.240. Blue
  is 0.238, 0.259 and 0.283, violet 0.237, 0.257 and 0.282, and yellow 0.281,
  0.321 and 0.369.

### Phase 5 misses

`docs/phase-5/CONTRAST.md` lists 12 active misses and the resting field edge.
Before is the rule output for yellow, after is the generated palette. The
removed error action shows Phase 5's own measurement.

| Phase 5 case                             | Pair                                            |      Before |  After |
| ---------------------------------------- | ----------------------------------------------- | ----------: | -----: |
| Dark destructive rest, focus and pending | `error-subtle-foreground` on `error-subtle`, ui |       46.00 |  73.89 |
| Dark destructive hover                   | the same, under `background-hover`              |       44.64 |  72.53 |
| Dark destructive held                    | the same, under `background-active`             |       42.93 |  70.81 |
| Dark error action, five states           | none: the `error` Button variant is removed     | 45.82–47.99 |      – |
| Dark Card description                    | `muted-foreground` on `background`, body        |       67.99 |  75.78 |
| Dark Dialog description                  | `muted-foreground` on `popover`, body           |       67.25 |  75.04 |
| Light resting field edge                 | `control-border` on `container`, 3:1            |     1.275:1 | 3.55:1 |
| Dark resting field edge                  | `control-border` on `container`, 3:1            |     1.201:1 | 3.35:1 |

- **Composited and flat agree.** Phase 5 measured the dark destructive Button
  at Lc 42.77–46.00 on the rendered surface. The pairs measure 42.93–46.00.
- **The field edge moves by rule, not by the fixer.** See "Resting field edge".
  On the page it reaches 3.72:1 light and 3.59:1 dark.

### Colors the fixer moves

For yellow the fixer moves nothing in light mode and three text colors in dark
mode. No fill, edge or state moves, so every Button and field state keeps the
color its rule gives it.

| Token                     | Mode | Rule output         | Fixed                                     | Pair that moves it                                            |
| ------------------------- | ---- | ------------------- | ----------------------------------------- | ------------------------------------------------------------- |
| `muted-foreground`        | dark | `#c4c0b6` (L 0.808) | `oklch(0.8502 0.0145 88.702)` (`#d2cdc3`) | descriptions, body, on `container` and `popover` (67.25)      |
| `muted-foreground-subtle` | dark | `#a19c90` (L 0.694) | `oklch(0.7723 0.0181 88.033)` (`#bab5a8`) | addon text, ui, on `control-background-hover` (46.76 → 60.31) |
| `error-subtle-foreground` | dark | `#ff6b57` (L 0.708) | `oklch(0.8569 0.0778 30.066)` (`#ffbeb2`) | error messages, body, on `container` and `popover` (47.25)    |

- **Placeholder and addon text.** After the fix, dark `muted-foreground-subtle`
  reads at Lc 61.42 on the resting field fill, 60.31 on hover and 61.72 while
  typed in. In light mode it already passes: Lc 73.38, 77.56 and 78.20.
- **Text stays in order.** Dark `foreground`, `muted-foreground` and
  `muted-foreground-subtle` sit at lightness 0.964, 0.850 and 0.772.
- **The destructive label passes with room.** The error-message pairs (body)
  lift `error-subtle-foreground` further than the destructive label needs. The
  label then reads at Lc 70.81–73.89 on its fill, and the fill and its washes
  stay as the spec gives them. `error-border` stays `#ff6b57`, so the dark
  destructive Button's label is paler than its edge.
- **Other brands.** The same three dark text moves happen for every brand.
  Besides them:
  - Navy dark: `primary-foreground` `#1e3a8a` → `#93b5ff` (L 0.379 → 0.776),
    `focus-default` `#1e3a8a` → `#4162b6` (0.379 → 0.516) and
    `control-border-focus` `#152c6c` → `#4764a9` (0.318 → 0.514).
  - Blue light: `primary-background-hover` `#3b75ef` → `#3972ec` (0.592 →
    0.584), so the white label reads under the hover light (Lc 59.34 → 60.36).
    Hover stays lighter than rest (0.546).
  - Blue dark: `primary-foreground` `#2563eb` → `#97bbff` (0.546 → 0.790) and
    `control-border-focus` `#1b4dba` → `#2c60ce` (0.459 → 0.518).
  - Violet dark: `primary-foreground` `#7c3aed` → `#bfafff` (0.541 → 0.796) and
    `control-border-focus` `#612cbc` → `#7647d7` (0.455 → 0.533).
  - Navy, blue and violet keep every other light-mode color.
- **Dark labels.** The dark label starts at the brand. Yellow's reads as written
  (Lc 67.73–79.31 across states and lights). Navy's, blue's and violet's are
  lifted to lightness 0.78–0.80 and read at Lc 60.15–63.55.
- **Navy's two focus colors meet.** Navy's general focus outline and focused
  field edge both land on the 3:1 floor and look alike. They never show
  together: a focused field draws no general outline.

## Styles

The style blocks are `styles/button.css`, `styles/field.css` and
`styles/dialog.css`. They rewrite today's recipes (the Sodium files in
`packages/react/src/components/*/looks/` and
`packages/react/src/looks/foundation-classes.ts`). Each entry names a place where
the rewrite departs from those recipes or from the spec's prose.

- **One rule per Button state.** Today's recipe repeats its hover, held and
  disabled declarations for every variant, and again for each `data-force-*`
  attribute. It writes the interactive guard 108 times. `button-state` writes
  rest, hover, held, pending and disabled once each, and each guard once. Variant
  classes set the `--nx-button-*` slots those rules read. The `data-force-*`
  selectors are gone, so a story shows a state by producing it.
- **Required and optional slots.** Every variant sets `--nx-button-fill`,
  `-fill-hover`, `-fill-press`, `-text`, `-text-hover`, `-edge` and
  `-edge-hover`. `--nx-button-ring`, `-light-hover`, `-overlay-hover` and
  `-overlay-press` fall back to transparent when a variant leaves them unset.
  Ghost and destructive therefore draw a transparent 1px halo, which shows
  nothing, where the source draws none.
- **Disabled ghost.** The spec keeps a disabled ghost transparent with no edge.
  Every other variant takes the `disabled` fill and the `border-default` edge.
  Two slots carry the exception: `--nx-button-fill-disabled` and
  `--nx-button-edge-disabled`. They default to `disabled` and `border-default`,
  and ghost sets both to transparent. Secondary's disabled edge is
  `border-default`, which equals its resting `secondary-border`, so it keeps its
  rest edge as the spec asks.
- **Held text.** The held rule reads `--nx-button-text-hover`. For default,
  secondary and destructive that is the resting label color. For ghost it is
  `foreground`, the spec's held ghost text.
- **Light and wash share one image.** The light and the destructive wash are
  both `background-image` layers, so `button-state` paints them in one
  declaration: the wash on top, then the two light gradients. `light` turns the
  light on. It sets the resting light from `--nx-button-light` and the lit
  motion below. No two utilities on a Button set the same property, because
  Tailwind would order them by its own rules.
- **State variables.** `--nx-light` is the current light and `--nx-wash` the
  current wash. Each state sets them. `--nx-wash` is transparent at rest,
  `--nx-button-overlay-hover` on hover and `--nx-button-overlay-press` while
  held. Neither is a slot.
- **Motion follows the declarations.** The spec's summary gives every Button
  240ms colors and a 320ms light on the soft curve. Its `quiet` and `slab-fail`
  declarations move ghost and destructive at 80ms with `--ease-out`. Today's
  recipe follows the declarations, as `docs/phase-2/DESIGN-REVIEW.md` records,
  and so does the rewrite. `button-state` moves an unlit Button at 80ms with
  `ease-enter`. `light` sets three single values: `--nx-lit-duration` (240ms,
  for colors, edge and halo), `--nx-light-duration` (320ms, for the light) and
  `--nx-lit-easing` (`ease-soft`). `button-state` resolves
  `--nx-state-duration` from `--nx-lit-duration`, with the unlit pace as the
  fallback. It places the durations in its own list, so the order of the
  transitioned properties is written in one place. Held is 80ms with
  `ease-enter` for every variant.
- **Registered light.** `@property --nx-light` is a `<color>` that does not
  inherit and starts transparent. The source registers `--k` with
  `inherits: true`. Only the Button reads it, on itself, so it does not need to
  inherit. A Button without `light` paints transparent light gradients.
- **Tailwind's property fallback.** Tailwind gives every registered property a
  fallback in its own `*, ::before, ::after, ::backdrop` rule, for browsers
  without `@property`. The compiled CSS therefore sets `--nx-light: transparent`
  there. That is Tailwind's output, and the only `--nx-*` variable it sets.
  `compiled-css.test.ts` allows it for registered `--nx-*` names only.
- **Cursors live with their states.** `button-state` sets `not-allowed` in its
  disabled rule and `progress` in its pending rule, so `button-base` writes no
  state but focus.
- **No tabular figures on labels.** The spec's label roles use tabular numbers.
  Every face in the label's mono stack is monospaced, so its digits are already
  tabular. A size class's `font` shorthand also resets `font-variant-numeric`,
  and Tailwind emits an arbitrary `font` after every utility. Today's recipe
  loses its `tabular-nums` that way.
- **Pending mark.** `pending-mark` draws the spec's four 3px cells with 2px gaps.
  The cells are a 3px top border in the label color, cut apart by a mask that
  keeps the lit cell whole and the others at 32%. The 2px is written in the
  block, because `--space-0-5` is not emitted. Its play state reads
  `--nx-preference-animation-play-state`, so the reduced-motion preference
  pauses it on whichever cell is lit at that moment. It mirrors under
  `:dir(rtl)`.
- **Field states through variables.** `field` paints from `--nx-field-fill`,
  `-edge`, `-text`, `-text-subtle` and `-halo`, and each state sets them. A text
  control inside an InputGroup inherits them, so its placeholder and autofill
  fill follow the box's state. They are state variables. The field's only slots
  are `--nx-field-height` and `--nx-field-inset`.
- **Field edge.** The spec draws the resting and hovered edges with
  `--field-edge` (`--line`) and `--field-edge-hover`. `field` uses
  `control-border` and `control-border-hover`, the tokens the edge pairs
  protect. See "Resting field edge" and "Hovered field edge". The disabled edge
  stays `border-default`, the spec's `--line`. The invalid edge is
  `error-border`, the spec's `--fail`.
- **Invalid focus.** Normal focus draws one edge. Invalid focus adds an inset
  `error-border` line inside it. Some upstream prose doubles the normal focus
  edge too. The spec's inspected declarations do not, and `field` follows them.
- **Field precedence.** Each state outranks the one before it: hover, focus,
  invalid, invalid with focus, disabled. Hover skips a field that is focused,
  disabled, read-only or invalid, or holds a text control that is. The invalid
  with focus rule wraps its `:focus-within` in `:where()`. That keeps it at the
  invalid rule's specificity, which the disabled rule shares, so disabled wins
  every combination by coming last. The source's own stylesheet lets invalid
  with focus outrank disabled. That case shows when a group's disabled, invalid
  control sits beside a focused button, and here it draws as disabled.
- **Popup open.** The spec's field treats an open popup, such as a select's
  list, like focus, and hover skips it. No Button, Input, InputGroup, Card or
  Dialog part opens a popup. So `field` has no popup-open state and no selector
  for one.
- **Field height.** `field` sets
  `min-height: max(var(--nx-field-height), calc(1lh + 8px))`. A one-line field
  comes out the same as with `height`. A group holding a textarea or a block
  addon grows without an override.
- **Placeholder and addon text.** `field` sets `--nx-field-text-subtle` to
  `muted-foreground-subtle`, or `disabled-foreground` when disabled.
  `field-input` paints its placeholder from it, and InputGroup addons can read it
  too. Today's recipe wrote the disabled placeholder and addon colors as
  separate rules.
- **Focus outline on the text control.** `field-input` hides the browser's
  focus outline with Tailwind's `outline-hidden`, as
  `.claude/rules/pilot-scope.md` asks. Its forced-colors branch is Tailwind's
  output. It sits on the text control, not the box, so a Button inside an
  InputGroup keeps its outline.
- **Autofill.** `field` paints over the browser's autofill fill with an inset
  shadow in its current fill, and keeps its halo when the field is the input
  itself. `field-input` sets the autofilled value and caret to the field's text
  color, because the browser forces its own text color on autofill. Today's
  recipe also clipped the autofill background to the text. The inset shadow
  already covers it.
- **Dropped field details.** Today's recipe gave read-only fields a default
  cursor and styled the file selector button. The spec gives neither. Read-only
  fields keep the browser's text cursor, and no file button is drawn.
- **Removed variants.** Today's outline, dashed, error and link Buttons and its
  borderless and ghost Inputs are not carried. The spec defines none of them.
- **No Card block.** Card has no states, so its component classes carry its
  look, as Lime's do.
- **Dialog presence.** Today's recipe faded the surface in with `@starting-style`
  and kept it mounted on close with an unread `nx-dialog-presence` keyframe.
  `@starting-style` reached Baseline in August 2024 and is not widely available
  until February 2027. `dialog-presence` and `scrim-presence` use `nx-fade-in`
  and `nx-fade-out` keyframes, as Lime's do, and Radix Presence waits for the
  fade-out. No presence keyframe is needed. Reopening during the 120ms fade-out
  restarts the fade-in from transparent, where a transition would reverse.
- **Dialog motion.** The surface fades in over 160ms with `ease-enter` (the
  spec's `--ease-out`) and out over 120ms with `ease-exit` (`--ease-in`). It
  does not scale or move.
- **Scrim easing.** The source scrim uses Tailwind's `ease-out` class, which
  compiles to `var(--ease-out)`. The scrim renders inside the source's scope,
  which sets `--ease-out` to the house curve. So the source scrim fades both
  ways on `cubic-bezier(0.2, 0.8, 0.2, 1)`, and `scrim-presence` uses
  `ease-enter` in and out. Today's recipe used Tailwind's default
  `cubic-bezier(0, 0, 0.2, 1)`.
- **Fonts.** `fonts/` holds copies of the removed identity lab's
  `apps/identity-lab/public/fonts/sodium/`:
  Inter Display and Commit Mono at weight 400, each with its OFL notice. Their
  hashes match `docs/phase-0/import-manifest.json`. The source loads them from
  design.how first. This system serves only its local copies, so a page makes
  no external font request. `fonts/manifest.json` gives each file's hash and
  license.
- **New names.** Utilities: `button-base`, `button-state`, `light`,
  `pending-mark`, `pending-label`, `field`, `field-input`, `dialog-presence`
  and `scrim-presence`. Keyframes: `nx-pending`, `nx-fade-in` and `nx-fade-out`.
  Variables: `--nx-light`, `--nx-wash`, `--nx-state-duration`,
  `--nx-lit-duration`, `--nx-light-duration`, `--nx-lit-easing`, the fourteen
  `--nx-button-*` slots and the seven `--nx-field-*` variables above.

## Button

- **Icon sizes.** The spec gives three icon squares (26, 32 and 36px, no
  horizontal padding) and no names for them. Button keeps Lime's `icon-sm`,
  `icon` and `icon-lg`. Each takes the label role of the text size at its
  height, so it shares the `max(token, 1lh + 8px)` floor. At a larger text size
  an icon square grows with the text buttons beside it, so a row stays one
  height. The source keeps its icon squares at 26, 32 and 36px whatever the text
  size.
- **Glyph size.** The spec sets icon glyphs at 16px. Button sizes every `svg`
  inside it to `--nx-icon-size-md` (the spec's `--icon`) from the root. An
  icon-only button's glyph is a child, not a slot, so a rule on the icon slots
  alone would miss it.
- **Trailing icon.** The spec cuts the end padding to 8, 10 and 14px beside a
  direct trailing SVG. `endIcon` wraps its SVG in a slot, so the cut also
  applies when the rendered end-icon slot sits in the label row. A trailing SVG
  passed as a child still cuts it. The cut follows the rendered part, not
  `data-end-icon`. With `asChild` no icon slot renders, though `data-end-icon`
  is still set as Lime sets it, so the end padding stays equal to the start.
  `:last-child` skips text, so a lone SVG before a text label also counts as
  trailing and cuts the end padding, as it does in the source. Put a leading
  glyph in `startIcon`.
- **Button group size.** Today's Button inherited its size from an enclosing
  ButtonGroup when no `size` was set. This system has no ButtonGroup, so the
  inheritance is dropped and `size` defaults to `default`. A component that
  wants a different size passes it explicitly.
- **Pending focus.** The spec's source keeps a pending button focusable, and the
  spec leaves focus during pending to be designed. `loading` sets
  `aria-disabled` and `aria-busy`, not native `disabled`, so a focused Button
  keeps focus and its place in the tab order. The capture guards block a click,
  Enter, Space and a form's implicit submission while pending. `disabled` still
  sets native `disabled`. See "Behavior ported from Ledger and Carbon".
- **Pending layout.** The spec asks for a stable width and name while pending
  and does not place the mark. Button keeps Lime's anatomy: the label stays in
  place, at opacity 0 once the pending hold ends, and the pending mark sits
  centered over it.
- **String labels only.** The spec truncates a string label only (Button
  "Parts", `spec/SODIUM.md`). A Button truncates only when its label is one
  string. A label built from several children, such as `Open {size} dialog`,
  does not get the label wrapper and does not truncate.
- **Unused anatomy attribute.** `data-icon-only` stays on Button. It is part of
  the anatomy shared across systems, although no rule here selects on it.

## Input

- **Size name.** The spec's Input table names its sizes sm, default and lg, so
  `size` stays `'sm' | 'default' | 'lg'`, as in Lime. Each size sets
  `--nx-field-height` and `--nx-field-inset` from the control heights and insets
  (`--nx-control-height-md` and `--nx-control-inset-md` for default). Its value
  text uses the spec's sans roles: `caption`, `body-sm` and `body`.
- **Field box.** The source draws the field on a wrapper around a bare text
  control. Input keeps today's anatomy: one native `<input>` that is itself the
  field box. The wrapper anatomy, with leading and trailing parts, is
  InputGroup's.
- **Mono.** The spec gives mono values (12/16, 13/20 and 13/20px) without
  saying when to use them. `mono` sets them with the code roles `code-sm` and
  `code`, as today's recipe does. The value keeps its case and tracking, because
  the code roles carry neither. Mono text follows the code text size
  (`codeFontSize`), not the UI text size, and so does the field's `1lh + 8px`
  height floor.
- **No `variant` prop.** Today's `variant` chose bordered, borderless or ghost.
  The spec defines only the bordered field, so the prop and `data-variant` are
  gone.
- **Read-only and file inputs.** Read-only takes the spec's row from `field`:
  the resting look, no hover lift, and the focus look while focused.
  `type="file"` is a plain input with the field's look. The spec defines no file
  picker, so its selector button keeps the browser's look (see "Dropped field
  details").
- **Warning state.** The spec's field has no warning state, and the warn tokens
  are dropped. A warning is helper text next to a field without `aria-invalid`,
  so only errors change the edge.
- **Hover evidence.** Storybook's `userEvent` sends synthetic events, which
  never set `:hover`. `ReadOnlyNoHoverLift` hovers with Vitest's browser
  `userEvent`, which moves the real pointer. The story is tagged `!dev` and
  `!autodocs`, so it runs only under `pnpm -F ./systems/sodium test`.

## InputGroup

- **Whole component.** The spec describes the field as a box around a bare
  text control, with leading and trailing parts and flush action cells. It
  defines no component for it. InputGroup keeps Lime's parts (`InputGroup`,
  `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`,
  `InputGroupTextarea`), its four addon alignments and its four button sizes.
  The group is the `field`: it draws the edge, fill, halo and every state. The
  inner Input or textarea draws none of them, so a grouped field looks like a
  standalone Input.
- **Inner Input.** `InputGroupInput` renders Input, which is a `field` itself.
  Important classes drop its edge, fill, halo and inset. It also sets its own
  `--nx-field-fill` to `inherit`. `field` paints autofilled text controls with
  the fill variable, so the autofill paint follows the group's state, such as
  hover over an addon. Its minimum height is the field floor less the group's
  2px edge.
- **Size comes from the control.** The spec's slot formulas depend on the
  control size, and Lime's group has no size. The group reads the size from its
  text control with `:has([data-size])` and sets `--nx-field-height`,
  `--nx-field-inset` and the glyph size from it. A group with only a textarea
  takes the default size. No prop is added.
- **Group height.** The control's own `max(height, 1lh + 8px)` floor, plus the
  group's 2px edge, sets the group's height at every text size, sans or mono.
  So the group sets no font, and its minimum height is the height token alone,
  in place of `field`'s floor. A grouped field then matches a standalone Input.
  Each addon sets its own type.
- **Mono.** `mono` sits on `InputGroup`, as the plan asks. A React context
  passes it to `InputGroupInput`, which passes it to Input's `mono`.
  `InputGroupInput` takes no `mono` of its own, so there is one place to set it.
  `InputGroupTextarea` reads it too and takes Input's default mono class from
  `inputMonoClasses`, so the two cannot drift. Today's
  InputGroupInput carried `mono` on the control and set `data-mono`. Nothing
  selects on `data-mono`.
- **Glyph inset.** The spec puts a glyph `(height − glyph) / 2 − 1px` inside the
  edge: 5, 7 and 9px for sm, default and lg. An addon whose first child (start)
  or last child (end) is an `svg` pulls its margin by that inset less the text
  inset: −2, −3 and −2px. Glyphs are 14, 16 and 16px (`--nx-icon-size-sm` and
  `-md`), in every addon and in-field button.
- **Keycap.** The spec gives a 20px keycap at `(height − 20px) / 2 − 1px` inside
  the edge and no keycap look. Today's recipe draws a `kbd` addon child 20px
  tall with 4px side padding and a `border-default` edge (the spec's `--line`),
  with no fill. That is kept, with its text vertically centred. Its text takes
  the addon's color, whose pairs exist. Its edge is decorative. So no pair is
  added. As in today's recipe, only a trailing keycap is pulled.
- **Keycap type.** The keycap inherits the addon's mono label type. The mono
  scale (0.85) is for mono set inside sans text, and the addon is already mono,
  so it is not applied. No other part sets mono inside sans, so `--mono-scale`
  is dropped (see "Dropped tokens").
- **Flush action cell.** An addon whose first or last child is an
  `InputGroupButton` pulls by the text inset, so the button reaches the field's
  edge. The button fills the field's height inside the edge, with
  `height − 2px` as its minimum, so it keeps that height in a block addon. Icon
  sizes are `height − 2px` wide. That width stays fixed when text grows, as in
  today's recipe. Text sizes `xs` and `sm` both take today's 12px side padding.
  Lime's `xs` takes 8px. The icon sizes `icon-xs` and `icon-sm` are both the one
  flush cell, because the spec gives a single icon action width. Both pairs keep
  Lime's names, so the API matches Lime's.
- **Addon type.** Today's recipe sets addon text in `label-sm` (mono 12/16,
  uppercase, 0.06em) and in `label` beside a large control. That is kept.
  In-field buttons inherit the addon's type, so a button label matches the text
  beside it. `InputGroupText` inherits it too, where Lime's sets its own sans
  type. It keeps today's 8px gap and `overflow-wrap: anywhere`.
- **Button outside an addon.** The API places an `InputGroupButton` in an
  addon. One placed directly in the group still sets `font: inherit`, and the
  group sets no font, so its label takes the surrounding sans body type, such
  as the scope's, not the addon's mono label type.
- **Addon color.** Today's recipe colors addon text `--text-2` and glyphs
  `--text-3`. Here the whole addon reads `--nx-field-text-subtle`
  (`muted-foreground-subtle`, or `disabled-foreground` when disabled), the
  placeholder's color. Its pairs on every field fill exist, and a disabled
  group dims its addons without a rule of its own. Ghost button labels keep
  their own colors.
- **Block addons.** Lime's wrap is kept: a block addon takes a full row, so
  inline addons stay beside the control. Today's recipe turned the whole group
  into a column. A block addon takes today's 12px padding on its outer side.
  The group's 8px gap separates it from the control row.
- **Room for the control.** The spec gives no narrowest text control. The
  control's flex basis is 96px, the lab check's field floor, so the group's
  wrap moves an addon onto its own row before the control gets narrower. An
  inline-end addon on its own row stays at the row's end, so an action cell
  stays flush with the field's edge. Before, a 320px viewport at 200% text
  squeezed the gallery's `https://` and Copy group's control to 28px.
  `NarrowLargerText` proves it.
- **Textarea.** Lime's textarea is kept, with `resize-y`. Its 64px minimum
  height and 12px block padding are today's. Its text is the default size's
  `body-sm`, or mono on a mono group. It is a `field-input`, not a `field`, so
  it inherits the group's state variables. It inherits its cursor
  too, because the browser gives a disabled textarea the default cursor and the
  group's disabled cursor is `not-allowed`.
- **Disabled, read-only and invalid follow the control.** The spec has no
  group-level state. The field's `:has()` rules look only at the group's
  `input` or `textarea`. A disabled or pending `InputGroupButton` changes only
  the button. A group whose disabled, invalid control sits beside a focused
  button draws as disabled (see "Field precedence").
- **Error messages.** Error text pairs are checked on the page, Card and Dialog
  surfaces, not on field fills. An error message goes below the group, as for
  Input, not in a block addon.
- **No warning edge.** As for Input, a warning is helper text beside a field
  without `aria-invalid`.
- **Dropped details.** Today's recipe set `select-none` on addons and a text
  cursor on the group. Lime has neither, and the group does not move focus to
  its control on click, so both are dropped. The borderless variant and
  `data-variant` are dropped, as for Input.
- **Hover evidence.** `ReadOnlyNoHoverLift` and `ControlFollowsGroupFill` hover
  an addon with Vitest's browser `userEvent`. They run only under
  `pnpm -F ./systems/sodium test`.
- **New names.** The variable `--nx-field-glyph` and the Tailwind group name
  `input-group`, which the addon reads to take the `label` type beside a large
  control.

## Card

- **Variants.** The spec's Frame has `frame` (page fill) and `panel` (panel
  fill). Both take a 1px `border-default` line, 0 radius and no shadow. Lime's
  `frame` is the container fill with no border, so the two differ here. No
  raised, glow or interactive variant is added.
- **Fills.** `frame` uses `background` and `panel` uses `container`. The header
  uses `container` in both, as the spec's panel head does.
- **Header holds a row.** The spec's header is a bar with a name, meta and
  actions. `CardHeader` is a wrapping flex row, 38px minimum, 12px inset and
  gap, with a bottom line. `CardDescription` belongs in the body, so the
  stories place it in `CardContent`. A description inside the header has no
  slot in the spec and gets no special layout.
- **Header block padding.** The header adds 5px block padding so wrapped
  title, meta and action lines do not touch the borders. A header with a 26px
  action is 26px + 10px + the 1px bottom line, 37px, so the 38px minimum sets
  its height. A title-only header is also exactly 38px.
- **Title.** `CardTitle` keeps the `h3` default and `asChild`. It truncates
  with an ellipsis, and the full text stays as the accessible name. The `h3`
  resets its own margin.
- **Actions.** `CardAction` is a wrapping flex row, 8px gap, pushed to the end
  with `margin-inline-end` of half the gap between the 26px control and the
  16px glyph (-5px). Children are the Button as `ghost` `icon-sm`.
- **Metadata.** The spec's header and footer meta is 12px/16px mono in `text-2`.
  `CardMeta` uses `muted-foreground`, not the subtle token Lime uses, and takes
  the leading space in a footer with `margin-inline-end: auto`.
- **Body.** `CardContent` has a 12px inset and gap and fills the free height.
  `padding="none"` removes both so rows run edge to edge, to the card's border.
  A second body gets a 1px line above it.
- **Footer.** 12px padding, 8px gap, wrapping, right-aligned, with a top line.
- **Rows.** The spec's `rule-row` uses `line-faint`. `CardRow` is a wrapping
  flex row with a 12px gap and inset, a `border-hairline` divider and no
  divider on the last row. Children are pushed apart, so a label and value
  sit at the row's two ends. The spec's column rule (`line`) has no helper. A
  second `CardContent` already draws the line between stacked sections, and a
  side-by-side column divider is drawn with a border on the column's own
  element.
- **Text colors.** Titles and body use `foreground`. Descriptions and meta use
  `muted-foreground`. Both have body and ui pairs on `background` and
  `container`, so no pair was added.
- **Root type.** The root sets the body-sm role (14px/20px), so bare text in a
  body matches the spec's description size.
- **Labels in stories.** There is no Label component, so the stories use native
  `<label>` elements.

## Dialog

- **API names.** The spec describes anatomy and gives no API. Dialog keeps
  Lime's exports, its Radix primitives and its props. `size` is
  `'sm' | 'default' | 'lg'` (400, 480 and 640px, default 480px), the spec's
  `--overlay-sm`, `--overlay` and `--overlay-lg`. `showCloseButton` toggles the
  close action, and Radix's `onOpenAutoFocus` picks the first focus.
- **Generated parts.** The spec has no generated header or body. Dialog keeps
  Lime's `title`, `description` and `body` props on `DialogContent`, and
  `DialogOverlay` and `DialogPortal` as exports.
- **Height cap.** The spec caps the panel at the viewport height minus 64px,
  and its source measures the viewport in `dvh`. Dialog caps it at
  `calc(100svh - 64px)`, as Lime does, so the cap stays steady while mobile
  browser chrome moves. Only the body scrolls while the header and footer fit,
  so the header, close action and footer stay visible. When they leave the
  body no room, the panel's scroll area scrolls them all (see "Behavior ported
  from Ledger and Carbon"). The width is `calc(100% - 32px)` up to the size cap,
  which keeps the spec's 16px clear at each side.
- **Centering.** The panel is centered with `left: 50%`, `top: 50%` and
  `translate: -50% -50%`, as Lime's is. It fades without moving or scaling (see
  "Dialog motion" under Styles).
- **Header row.** The spec's header is a 38px row with a 12px inset.
  `DialogHeader` is a grid: the title takes the free width, and the metadata and
  close action follow it in columns of their own. It adds 5px block padding, as
  Card's header does. A row with the 26px close action is 26px + 10px + the 1px
  bottom line, 37px, so the 38px minimum sets its height.
- **Description in the header.** The spec puts the description in the body.
  Lime's `description` prop and its composed headers put it in the header, so a
  description there takes a second row under the title. It has 7px below it,
  so 12px separates it from the header's line. Today's recipe did the same.
- **Close placement.** The spec's close is a 26px ghost header action with a
  16px icon, not a floating control. Dialog renders Sodium's ghost `icon-sm`
  Button in the header row's last column, and Button sets its glyph to 16px. A
  relative `inset-inline-end` shifts it 5px past the inset, so the glyph ends on
  the 12px inset, as Card's actions do. Card pulls its actions with a negative
  margin. In a grid, that margin shrinks the column, and Button's
  `max-width: 100%` shrinks the Button with it, so the header uses an offset.
  Alone in a header, the close action keeps the end of the row. In
  right-to-left text it moves to the left.
- **Close glyph.** The spec's close uses its own icon set. Dialog draws
  Phosphor's X at regular weight (MIT), copied from Lime into `close-icon.tsx`.
- **Long text.** The title truncates with an ellipsis and keeps its full text
  as the accessible name, as Card's title does. Lime wraps it instead.
  Descriptions and metadata wrap with `overflow-wrap: anywhere`.
- **Text colors.** The title inherits `foreground` from the panel. The
  description and metadata use `muted-foreground`, the spec's text-2. Lime's
  metadata uses `muted-foreground-subtle`. `muted-foreground` has body pairs on
  `popover`, so no pair was added.
- **Footer.** The footer is a wrapping row with its metadata at the start and
  its actions at the end, as Card's footer is. Lime stacks the actions in a
  reversed column below 640px. The spec gives no narrow layout, so that is
  dropped.
- **Footer action size.** The spec's footer actions default to 26px. Button
  takes no size from the component around it (see "Button group size"), so
  `DialogFooter` sets none and the stories pass `size="sm"`. The spec's limit of
  one primary or destructive action is a usage rule, so nothing enforces it.
- **Body.** The body has a 12px inset and gap and 12px scroll padding, as
  today's recipe has, so a field scrolled into view keeps clear of the edges. It
  is a tab stop only while its content overflows, as Lime's is, so keyboard
  users can scroll it. Its
  focus outline is the general 2px `focus-default` outline at a −2px offset, so
  it is drawn inside the edge. The outline stays in the body's classes, as in
  Lime. It is the body's only state, so it is written once there, and a style
  block would add a utility that one part uses.
- **Nested dialogs.** The spec dims a dialog under a nested one with a
  scrim-colored pseudo-element, opacity 0 to 1 over 120ms, and draws no second
  page scrim. Radix has no nested-dialog state. When a modal Dialog opens, Radix
  sets `aria-hidden="true"` on every other element in its portal element, the
  dialog below included. `dialog-presence` draws an `::after` layer in
  `--nx-color-overlay` over the whole panel, border included, and raises it from
  opacity 0 to 1 while the panel is hidden and either open
  (`[data-state='open'][aria-hidden='true']`) or followed by a closing dialog
  (`[aria-hidden='true']:has(~ [role='dialog'][data-state='closed'])`). The
  layer ignores the pointer. The spec gives no curve, so the layer uses
  `ease-enter`, the spec's ease-out.
- **Closing panels.** A dialog that closes stays mounted for its 120ms
  fade-out, and Radix keeps a hidden panel hidden until the dialog above it
  unmounts. So a closing, hidden panel can mean two things, and the rules tell
  them apart by the dialog after it. In a handoff, one dialog closes as the next
  opens, and the next one hides it. The closing panel does not dim, and the
  opening scrim keeps its fill, so the two scrims cross-fade, as Lime's do.
  `DialogHandoffKeepsScrim` covers it. When one action closes a nested dialog
  and its parent, the dialog after the parent is closing too. The parent keeps
  its dim and the nested scrim stays transparent, so the stack fades as one.
  `NestedStackClosesTogether` covers it. Closing the new dialog within 120ms of
  a handoff, or chaining three dialogs inside one 120ms window, leaves the same
  elements as a stack closing together. The earlier fading panel then dims, and
  the later scrim draws nothing. No role, aria or data-state selector tells the
  two apart, and only code can act inside that window.
- **Closing only the parent.** Closing a parent while its nested dialog stays
  open is not supported. Radix unmounts the nested dialog with its parent
  anyway, so a caller closes the nested dialog in the same action. If it does
  not, then for the parent's 120ms fade-out the parent's dim lifts and the
  nested scrim appears over the page, and then the nested dialog vanishes
  without a fade.
- **One page scrim.** `scrim-presence` now paints the scrim fill, so its
  resting and stacked fills sit in one block. A scrim in the same portal element
  after a hidden dialog is transparent while that dialog is open
  (`[role='dialog'][data-state='open'][aria-hidden='true'] ~ &`) or while the
  scrim itself is closing
  (`[role='dialog'][aria-hidden='true'] ~ &[data-state='closed']`), so the page
  keeps the first scrim. The nested scrim still
  renders, because it holds Radix's scroll lock. Without it the outer dialog's
  lock would block wheel scrolling in the nested body.
- **Dim timing.** Radix lifts `aria-hidden` when the nested dialog unmounts,
  after its 120ms fade-out. So the lower dialog brightens after the upper one
  has gone, not while it fades.
- **What triggers the dim.** The dim reads the panel's `aria-hidden`, not a
  state only Dialog sets. Any Radix modal layer that hides others and portals
  into the same scope element, such as a Select, a modal DropdownMenu or a
  modal Popover, would dim an open dialog too. Radix's Popover content also has
  `role="dialog"`, so a scrim after an open, hidden Popover would draw nothing.
  No Sodium component opens such a layer today.
- **Nesting across scopes.** A dialog opened inside another scope's portal
  element stacks its own scrim. Radix then hides the other portal element, not
  the panel, so the panel does not dim itself and is darkened once, by the new
  scrim.
- **Dimmed text.** Text under the dim layer is inactive, as disabled text is,
  so no contrast pair covers it.
- **Stacking.** Every layer uses `--nx-z-index-modal`, so a later layer stacks
  above by document order in the same portal element, as in Lime.
- **Forced colors.** The panel draws a real 1px `border-default` line, so
  forced colors keep its edge with no extra code path. Lime's transparent
  border and 1px-smaller padding are not needed.
- **Action states.** The spec's source has pending actions, a failure row,
  typed confirmation and a footer Enter policy. The spec calls each a separate
  composition, outside the first visual pilot. Lime's Dialog has none of them,
  so none is built.
- **Outside a scope.** `usePortalContainer()` returns undefined outside a
  scope, and null inside one until the scope's portal element mounts. Inside a
  scope, Dialog renders nothing while the element is null, so an initially open
  dialog never mounts in `document.body` first. Outside a scope, Dialog renders
  in `document.body`, where no tokens apply, as Lime's does.
- **Labels in stories.** There is no Label component, so the stories use native
  `<label>` elements.

## Scope

- **No motion scale.** The spec has no press or enter scale, so the scope
  declares no `--nx-motion-scale-*` variables and the reduce motion rule writes
  none. Reduce motion zeroes durations and iterations through
  `--nx-preference-motion-duration` and `--nx-preference-motion-iterations`.
- **Code font size.** Code roles follow `--nx-code-scale`, so `codeFontSize`
  has an effect here, unlike in systems without code text.
- **Stories.** The six dialog stories use Dialog, as Lime's do. The field
  stories and `FixedGeometry` use Input. The other stories use plain elements
  that read the tokens.

## Lab

- **Ellipsis truncation.** The spec truncates Button labels and Card and Dialog
  titles with an ellipsis, so the lab's layout check lets an element whose
  computed style has `text-overflow: ellipsis`, `white-space: nowrap` and
  `overflow: hidden` or `clip` have `scrollWidth > clientWidth`. The gallery
  keeps a long Button label, Card title and Dialog title to exercise it.
- **Still fails.** Horizontal page scroll, any other `[data-slot]` element
  whose text is wider than its box, any `[data-slot]` box that leaves the
  viewport or ends past its parent control, a text field under 96px wide, a
  Dialog taller than the viewport, and a Dialog part whose bottom stays below
  its panel once its end is scrolled into view.
- **String labels.** The gallery builds each Button label as one string, so
  every label can truncate (see Button, "String labels only").

## Behavior ported from Ledger and Carbon

Every system adopts these behavior changes (Main session decision). Each row
names the source commits, with any review fix commit, and the stories that
fail without the change. Ledger's commits are on `claude/ledger-system-76131b`,
Carbon's on `claude/carbon-system-a76314` and Current's on
`claude/current-system-55cbe0`.

| Change                                                                                                                                                | Source                                                                 | Proof                                                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A pending Button is busy (`aria-disabled`, `aria-busy`), not natively disabled, so a focused Save keeps focus and a modal Dialog keeps its focus trap | Ledger `04e1d265`, `925e4709`                                          | Button `Loading`, `PendingTransition`, `PendingBlocksImplicitSubmit`; InputGroup `DisabledButtonOnly`                                                         |
| A closing Dialog panel takes no clicks                                                                                                                | Ledger `d1128b72`, `26e9b1b2`; mechanism from Carbon `f94d1a9e`        | Dialog `ClosingPanelTakesNoClicks`                                                                                                                            |
| The Dialog body is a tab stop only while it overflows                                                                                                 | Ledger `4d83bc48`, `cbbebded`                                          | Dialog `FocusTrapAndReturn`, `ScrollableContent`, `WithDataAttributes`, `ComposedSlotsAndNativeProps`, `BodyTabStopFollowsContent`, `FocusedBodyKeepsItsStop` |
| A press on an InputGroup addon or inset focuses the control. A press on an addon's own control stays with it                                          | Ledger `64c56a7d`, `cd228378`, `ebd238cc`                              | InputGroup `AddonFocusesControl`, `AddonControlKeepsItsPress`, `AddonFocusesControlInDialog`                                                                  |
| A press on an in-group button keeps the field's focus                                                                                                 | Ledger `64c56a7d`                                                      | InputGroup `PressKeepsFieldFocus`                                                                                                                             |
| Ctrl or Meta with Enter submits an InputGroup textarea's form, unless its Save is pending or disabled                                                 | Ledger `64c56a7d`, `96bdc180`                                          | InputGroup `TextareaSubmitsWithModEnter`                                                                                                                      |
| Pending holds the label for the state duration before the mark shows, under reduced motion too                                                        | Ledger `9b655d91`, `3d20478b`, `2c164ca1`                              | Button `PendingHoldsLabelFirst`, `PendingMark`, `ReducedMotionStopsPendingMark`                                                                               |
| A held Ctrl or Meta with Enter submits once                                                                                                           | Ledger `745b8ce7`                                                      | InputGroup `TextareaSubmitsWithModEnter`                                                                                                                      |
| The pointer-cursor preference skips a disabled link Button                                                                                            | Ledger `8bd55628`                                                      | Button `PointerPreferenceSkipsBlocked`                                                                                                                        |
| A closing Dialog is inert, so Enter or Space on a control in it does nothing                                                                          | Carbon `f94d1a9e`                                                      | Dialog `ClosingPanelIgnoresKeys`                                                                                                                              |
| A held Enter presses a Button once and submits a field's form once                                                                                    | Ledger `dd486fe0`                                                      | Dialog `HeldEnterOpensOnce`, Input `HeldEnterSubmitsOnce`                                                                                                     |
| An Escape that ends IME composition neither closes the Dialog nor reaches the caller's `onEscapeKeyDown`                                              | Carbon `5100d69c` (`dismissUnlessComposing`)                           | Dialog `ComposingEscapeKeepsDialogOpen`                                                                                                                       |
| The lab's Light/Dark and 100%/200% toggles are one toggle each, "Dark" and "200% text"                                                                | Carbon `5100d69c` (`ToolbarToggle`, gallery)                           | `lab/check-layout.mjs` (`lab toggles`)                                                                                                                        |
| The pointer-cursor preference skips every disabled, aria-disabled or busy target                                                                      | Carbon `8c8b0633`                                                      | Scope `PointerCursorSkipsBusyTargets`, Button `PointerPreferenceSkipsBlocked`                                                                                 |
| A mode switch tweens no Button or field                                                                                                               | Ledger `7edb9da1`                                                      | Scope `ModeSwitchRecolorsAtOnce`                                                                                                                              |
| A tap on a Button or field acts at once (`touch-action: manipulation`)                                                                                | Ledger `4161e883`                                                      | Button and Input `TapActsAtOnce`                                                                                                                              |
| The scope and its portal keep text at its set size on rotation (`-webkit-text-size-adjust: 100%`)                                                     | Ledger `bcdc71f5`                                                      | Scope `TextKeepsItsSizeOnRotation`                                                                                                                            |
| Mono fields turn off spellcheck, autocapitalize and autocorrect                                                                                       | Ledger `4f2bba0f`                                                      | Input `Mono`, InputGroup `Mono`, `MonoTextarea`                                                                                                               |
| An in-group button takes a press across the field's full height                                                                                       | Ledger `e0754f7d`                                                      | InputGroup `InGroupButtonHitArea`                                                                                                                             |
| A press on the scrim of a Dialog that refuses to close keeps focus where it was                                                                       | Current `86193b2c` (`DialogOverlay`)                                   | Dialog `ScrimPressKeepsFocus`                                                                                                                                 |
| A Dialog footer that swaps in place takes a distinct `key` per footer                                                                                 | Current `86193b2c` (lab `GoalDialog`)                                  | Not applicable: no lab Dialog footer swaps in place                                                                                                           |
| Under forced colors the pending mark still reads as pending: its cells are a masked border, not a background gradient                                 | Ledger `8a0e1043` (the mask), a forced-colors bug in Current's round 4 | Button `PendingMarkUnderForcedColors`                                                                                                                         |
| A Dialog whose header and footer outgrow the height cap scrolls them all, so the footer stays reachable                                               | Carbon `f4084ad3`, found by Current                                    | Dialog `NarrowLargeTextReachesFooter`, `HeaderAndFooterFixedWhenTheyFit`; `lab/check-layout.mjs` vertical dialog rule                                         |

- **Pending against the spec.** The spec's Deliberate adaptations say no
  change to pending focus is approved there. Main approved it for every system.
  The spec's source keeps a pending Button focusable, so the change moves
  Sodium toward its source. The spec text is unchanged.
- **Hold duration.** The hold uses the spec's `--dur-state` (120ms,
  `--nx-motion-duration-fast`). `pending-label` is a new utility.
- **Inert, not pointer-events.** Carbon's `inert` replaces Ledger's
  `pointer-events: none !important`, as Carbon's commit does. Inert blocks
  pointer and key input, so one rule covers the click and the key rows.
- **Text cursor.** A press anywhere on an InputGroup focuses its control, so
  the group shows the text cursor and an in-group button keeps the arrow, as in
  Ledger `64c56a7d`.
- **Hit area geometry.** The in-group button is already a flush cell inside the
  field's edge. Its `::after` reaches past its own 1px edge and the field's 1px
  edge.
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
  all. The panel never clips, so its nested-dialog dim still covers its edge.
  Before the fix, at 320px and 200% text, the lab's long-title Dialog ended its
  footer 116px below the panel.
- **Vertical dialog rule.** The layout check scrolls the end of each
  `[data-slot^=dialog-]` part of an open Dialog into view, and fails a part
  whose bottom still ends below the panel. A raw comparison would fail a
  footer that sits below the panel until its scroll area scrolls. The
  gallery's "Open long-title dialog" gives the check a header and footer that
  outgrow the cap at 320px and 200% text.
- **Real IME open.** `ComposingEscapeKeepsDialogOpen` uses synthetic events. An
  Escape from a real input method is untested.
- **Lab proof.** The lab has no stories, so the layout check proves the toggles
  and fails on the old ones.
- **Mark under forced colors.** The cells were background gradients in the
  label color. Chromium drops a gradient background under forced colors, so
  the mark vanished and a pending Button showed nothing but its fill. Forced
  colors repaint a border and keep a mask, so the cells are now a masked top
  border, the same idea as Ledger's masked arc (`8a0e1043`). The cycle moves
  the mask, not the background. `PendingMarkUnderForcedColors` emulates
  forced colors through the test browser's DevTools session, as Carbon's
  `PendingArcUnderForcedColors` (`52308335`) does. It reads computed style: a
  3px top border in the label color and the cell mask. It fails on the
  gradient cells, which draw no border. Without forced colors the mark looks
  as before.
- **Not ported.** Ledger's presentation rows stay with Ledger: the link Button
  capsule (`a0aa8d4c`) and the hovered in-group button (`7b7c8465`). The arc
  mask (`8a0e1043`) informs the forced-colors fix above.
