# Gaps

This file lists every gap the agent filled while building this system from
`spec/CURRENT.md`. Each entry names what the recipe was missing, what was
chosen, and why. Entries are grouped by topic, one section per component.

## Summary

What changes the look, on one screen. Each row links to its details.

| Change                                              | Details                                    |
| --------------------------------------------------- | ------------------------------------------ |
| The fixer moves the colors listed below             | [Fixer moves](#colors-the-fixer-moves)     |
| Navy, blue and violet join cyan, none dropped       | [Brand list](#brand-list)                  |
| New link and error steps, dark fills on ramp steps  | [Color rules](#color-rules)                |
| Modal layer 50, 900ms arc turn, 2px arc stroke      | [Token names](#token-names)                |
| Dialog top `--nx-overlay-top`, `max(32px, 16svh)`   | [Dialog, Placement](#dialog)               |
| A full Dialog scrolls whole, its body at 48px       | [Dialog, Panel scroll](#dialog)            |
| A 1px Dialog panel line, a 16px Dialog body gap     | [Dialog](#dialog)                          |
| Balanced titles, an 8px gap, first-line actions     | [Card](#card), [Dialog](#dialog)           |
| 20px from a Card header to a footer or edge content | [Card, After a header](#card)              |
| Labels wrap, and pending shows a ring after 160ms   | [Button](#button), [Styles](#styles)       |
| Muted placeholders, an error glyph, a 6em basis     | [Input](#input), [InputGroup](#inputgroup) |
| Course art, a 240px sidebar, an outlined choice     | [Proving flow](#proving-flow)              |
| Not met: borderless and ghost edges, a doubled ring | [Open items](#open-items)                  |
| Not met: field error text off the danger wash       | [Input](#input), [Open items](#open-items) |
| Open: reference lock, real phone, four questions    | [Open items](#open-items)                  |

Polish rounds ([details](#polish-rounds)):

- Round 1, foundation: 40 found, 13 fixed, 27 rejected.
- Round 2, building: 40 found, 20 fixed, 19 rejected, 1 moved to round 3.
- Round 3, refining: 31 found, 18 fixed, 13 rejected, 4 more fixed.
- Round 4, cleaning up: 29 found, 17 fixed, 12 rejected.

The generator writes every color the fixer moved at least 0.02 (OKLab), per
brand and mode, into the block below.

<!-- fixer-moves:start -->

| Brand  | Mode  | Token                       | From      | To        | Distance |
| ------ | ----- | --------------------------- | --------- | --------- | -------: |
| cyan   | light | `focus-default`             | `#096781` | `#2d6672` |    0.028 |
| cyan   | light | `muted-foreground`          | `#476674` | `#3f5e6c` |    0.027 |
| cyan   | light | `primary-background-active` | `#29b5d2` | `#5bbbce` |    0.036 |
| cyan   | light | `primary-foreground`        | `#102f39` | `#000d13` |    0.138 |
| cyan   | light | `primary-subtle-foreground` | `#075d75` | `#285c67` |    0.027 |
| cyan   | dark  | `error-foreground`          | `#351019` | `#180005` |    0.101 |
| cyan   | dark  | `error-subtle-foreground`   | `#ffacb4` | `#ffc9cd` |    0.067 |
| cyan   | dark  | `muted-foreground`          | `#a9c5d0` | `#bedbe6` |    0.066 |
| cyan   | dark  | `primary-background-hover`  | `#95e8f5` | `#76e7fd` |    0.028 |
| cyan   | dark  | `primary-subtle-foreground` | `#8be1f3` | `#8ceafd` |    0.025 |
| navy   | light | `muted-foreground`          | `#476674` | `#3f5e6c` |    0.027 |
| navy   | dark  | `error-foreground`          | `#351019` | `#180005` |    0.101 |
| navy   | dark  | `error-subtle-foreground`   | `#ffacb4` | `#ffc9cd` |    0.067 |
| navy   | dark  | `muted-foreground`          | `#a9c5d0` | `#bedbe6` |    0.066 |
| navy   | dark  | `primary-foreground`        | `#102f39` | `#011f29` |    0.063 |
| blue   | light | `muted-foreground`          | `#476674` | `#3f5e6c` |    0.027 |
| blue   | dark  | `error-foreground`          | `#351019` | `#180005` |    0.101 |
| blue   | dark  | `error-subtle-foreground`   | `#ffacb4` | `#ffc9cd` |    0.067 |
| blue   | dark  | `muted-foreground`          | `#a9c5d0` | `#bedbe6` |    0.066 |
| blue   | dark  | `primary-foreground`        | `#102f39` | `#01202a` |    0.059 |
| violet | light | `muted-foreground`          | `#476674` | `#3f5e6c` |    0.027 |
| violet | dark  | `error-foreground`          | `#351019` | `#180005` |    0.101 |
| violet | dark  | `error-subtle-foreground`   | `#ffacb4` | `#ffc9cd` |    0.067 |
| violet | dark  | `muted-foreground`          | `#a9c5d0` | `#bedbe6` |    0.066 |
| violet | dark  | `primary-foreground`        | `#102f39` | `#00151d` |    0.104 |

<!-- fixer-moves:end -->

## Pinned recipe

`spec/CURRENT.md` is the recipe the user prepared on 12 December 2026. Its
status line reads "authored proposal; not implemented or visually accepted", and
all its values are local proposals. `color/recipe.ts` reads its "Semantic
colors" table (25 roles) and the Dialog scrim at runtime and fails when it finds
fewer than 25 roles or no scrim, so a recipe edit reaches the tests and the
generator without a second copy.

## Brand list

- **Brand colors.** The recipe gives one action color and no list.
  `color/brands.ts` lists cyan `#66d8ee` (the recipe's action color, first),
  navy `#1e3a8a`, blue `#2563eb` and violet `#7c3aed`. Navy is the dark color.
  Blue and violet are mid-tones. None is red. If a color fails, the
  generator's check fails. A person then swaps the color for one that passes
  and records the swap here. No color was swapped: all four pass every pair,
  WCAG AA and every state ladder in both modes once the dark action and link
  rules use ramp steps (see "Dark action and link" below).
- **Choosing a color.** The recipe has no setting for it. `brand.config.ts`
  exports `chosenBrand = 'cyan'`, and `generate.mjs` writes `styles/tokens.css`
  for it. One exported constant is the smallest setting that a build can read.

## Color rules

Rules live in `color/rules.ts`. A mix amount is the percentage of the first
color, mixed in OKLab. ΔE is the OKLab distance between the rule's output for
`#66d8ee` and the recipe value, before the contrast fixer runs. Below about 0.02
the two are hard to tell apart. `color/rules.test.ts` holds every token under
0.03 for `#66d8ee`. Its `DEVIATIONS` list is empty, so no rule leaves the recipe
value on purpose. The recipe-role to token table lives once, as `RECIPE_TOKENS`
in `color/recipe.ts`.

| Token                              | Mode  | Rule                                                            | Recipe value          | Rule output (cyan)              |     ΔE |
| ---------------------------------- | ----- | --------------------------------------------------------------- | --------------------- | ------------------------------- | -----: |
| `primary-background`               | light | brand                                                           | `#66d8ee`             | `#66d8ee`                       |      0 |
| `primary-background-hover`         | light | mix brand, black, 94                                            | `#47C8E2`             | `#5dc7db`                       | 0.0154 |
| `primary-background-active`        | light | mix brand, black, 87                                            | `#29B5D2`             | `#53b3c6`                       | 0.0256 |
| `primary-foreground`               | light | readable `#102F39` or `#ffffff` on fill                         | `#102F39`             | `#102F39`                       |      0 |
| `primary-subtle-foreground`        | light | mix brand, black, 54                                            | `#075D75`             | `#285c67`                       | 0.0265 |
| `focus-default`                    | light | mix brand, black, 58                                            | `#096781`             | `#2d6672`                       | 0.0281 |
| `primary-background`               | dark  | mix `primary-background-hover`, `primary-background-active`, 73 | `#75DDEF`             | `#6cdef4`                       | 0.0087 |
| `primary-background-hover`         | dark  | ramp step 200 (OKLCH lightness 0.87)                            | `#95E8F5`             | `#76e7fd`                       | 0.0285 |
| `primary-background-active`        | dark  | ramp step 300 (OKLCH lightness 0.765)                           | `#50C8DF`             | `#51c5da`                       | 0.0099 |
| `primary-foreground`               | dark  | readable `#102F39` or `#ffffff` on fill                         | `#102F39`             | `#102F39`                       |      0 |
| `primary-subtle-foreground`        | dark  | mix `primary-background-hover`, `foreground`, 85                | `#8BE1F3`             | `#8ceafd`                       | 0.0246 |
| `focus-default`                    | dark  | mix brand, white, 59                                            | `#A7ECF8`             | `#ace9f5`                       | 0.0085 |
| `primary-subtle-foreground-hover`  | both  | mix `primary-subtle-foreground`, `foreground`, 75               | none (floor token)    | light `#23515c`, dark `#a7eefc` |    n/a |
| `primary-subtle-foreground-active` | both  | mix `primary-subtle-foreground`, `foreground`, 50               | none (floor token)    | light `#1e4550`, dark `#bff1fc` |    n/a |
| `error-subtle-hover`               | both  | mix `error-subtle`, `error-border`, 92                          | none (floor token)    | light `#f7dddf`, dark `#4a2831` |    n/a |
| `error-subtle-active`              | both  | mix `error-subtle`, `error-border`, 84                          | none (floor token)    | light `#f1cdcf`, dark `#58323b` |    n/a |
| `overlay`                          | light | fixed `rgb(10 35 44 / 0.44)`                                    | `rgba(10,35,44,0.44)` | same                            |      0 |
| `overlay`                          | dark  | fixed `rgb(0 0 0 / 0.64)`                                       | `rgba(0,0,0,0.64)`    | same                            |      0 |
| every other token                  | both  | fixed at the recipe value                                       | "Semantic colors"     | same                            |      0 |

- **Colors from one brand.** The recipe lists authored colors and says the
  implementation derives rules from them and checks every listed brand. Only
  light `primary-background` is the brand itself and is locked. The hover,
  pressed, link ink and focus colors come from the brand, so the fixer may move
  them. For the recipe's own cyan every rule lands within ΔE 0.03 of the
  authored value. The light link and focus mixes sit at 0.0265 and 0.0281: a
  black mix cannot reach their more saturated blue, so the amounts above are the
  closest ones.
- **Dark action and link.** A ramp step is the brand's hue at a fixed OKLCH
  lightness (`color/engine/ramp.ts`). Dark hover is step 200 (0.87), dark
  pressed is step 300 (0.765), and dark rest sits 27% of the way from hover to
  pressed (0.842, the recipe's own rest lightness). The dark link is the hover
  step 15% of the way to body text. So every brand gets the recipe's light fill
  with dark text, and its link starts above its floor. Brand mixes, the simpler
  rules, fail the other brands:

  | Token                       | Brand mix (rule, cyan output, ΔE)       | Ramp step (rule, cyan output, ΔE)                                                  |
  | --------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------- |
  | `primary-background`        | mix brand, white, 91; `#78dcf0`; 0.0041 | mix `primary-background-hover`, `primary-background-active`, 73; `#6cdef4`; 0.0087 |
  | `primary-background-hover`  | mix brand, white, 69; `#9de5f4`; 0.0101 | step 200; `#76e7fd`; 0.0285                                                        |
  | `primary-background-active` | mix brand, black, 94; `#5dc7db`; 0.0093 | step 300; `#51c5da`; 0.0099                                                        |
  | `primary-subtle-foreground` | mix brand, white, 79; `#8de1f2`; 0.0022 | mix `primary-background-hover`, `foreground`, 85; `#8ceafd`; 0.0246                |

  With brand mixes, navy's, blue's and violet's dark fills stay dark. Their
  label flips to white, and the lighter hover fill leaves it at a WCAG ratio of
  2.87:1 (blue), 3.02:1 (violet) and 4.48:1 (navy). Blue's rest fill measures
  4.32:1. Their links start at OKLCH lightness 0.51–0.64, and the fixer lifts
  the rest, hover and pressed inks to the same floor, about 0.876, which leaves
  the link ladder 0.002–0.005 apart. Cyan passes with either rule. With the ramp
  rules its dark hover sits 0.0285 from the recipe (more saturated) and its dark
  link 0.0246 (lighter, which its floor needs anyway).

- **Grays and status colors stay fixed.** The recipe's grays are tinted cyan and
  say nothing about following the brand, so every brand gets the same grays. The
  danger, success and warning colors are fixed too, and the fixer may move them.
- **Repeated values.** Several roles feed more than one token with the same
  value: `surface` feeds `container` and `popover`, `well` feeds `muted`,
  `secondary-background` and `disabled`, `muted` feeds `muted-foreground` and
  `disabled-foreground`, and `danger` feeds `error-background`, `error-border`
  and `error-subtle-foreground`. Each token has its own rule, so the fixer can
  move one without the others.
- **Names.** Every recipe role maps to the nxds names in `RECIPE_TOKENS`
  (`color/recipe.ts`). See [Token names](#token-names).

## Token names

Colors are emitted as `--nx-color-<name>` and every other value under the name
below. Names marked **new** are not existing nxds names.

| Recipe role                                | Emitted as                                                                                     | New     |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------- | ------- |
| `page`                                     | `--nx-color-background`                                                                        |         |
| `surface`                                  | `--nx-color-container`, `--nx-color-popover`                                                   |         |
| `well`                                     | `--nx-color-muted`, `--nx-color-secondary-background`, `--nx-color-disabled`                   |         |
| `field`                                    | `--nx-color-control-background`                                                                |         |
| `surface-hover`, `surface-pressed`         | `--nx-color-background-hover`, `-active`                                                       |         |
| `text`                                     | `--nx-color-foreground`                                                                        |         |
| `muted`                                    | `--nx-color-muted-foreground`, `--nx-color-disabled-foreground`                                |         |
| `line`                                     | `--nx-color-border-default`                                                                    |         |
| `control-edge`                             | `--nx-color-control-border`                                                                    | **new** |
| `action`, `action-hover`, `action-pressed` | `--nx-color-primary-background`, `-hover`, `-active`                                           |         |
| `on-action`                                | `--nx-color-primary-foreground`                                                                |         |
| `link`                                     | `--nx-color-primary-subtle-foreground`                                                         |         |
| (none; link hover and pressed)             | `--nx-color-primary-subtle-foreground-hover`, `-active`                                        | **new** |
| `focus`                                    | `--nx-color-focus-default`                                                                     |         |
| `danger`                                   | `--nx-color-error-background`, `--nx-color-error-border`, `--nx-color-error-subtle-foreground` |         |
| `on-danger`                                | `--nx-color-error-foreground`                                                                  |         |
| `danger-hover`, `danger-pressed`           | `--nx-color-error-background-hover`, `-active`                                                 |         |
| `danger-wash`                              | `--nx-color-error-subtle`                                                                      |         |
| (none; error Button hover and pressed)     | `--nx-color-error-subtle-hover`, `-active`                                                     |         |
| `success`, `success-wash`                  | `--nx-color-success-subtle-foreground`, `--nx-color-success-subtle`                            |         |
| `warning`, `warning-wash`                  | `--nx-color-warning-subtle-foreground`, `--nx-color-warning-subtle`                            |         |
| Dialog scrim                               | `--nx-color-overlay`                                                                           |         |

| Recipe value                                   | Emitted as                                                              | New     |
| ---------------------------------------------- | ----------------------------------------------------------------------- | ------- |
| Control heights 40 / 48 / 56px                 | `--nx-control-height-sm`, `-md`, `-lg`                                  | **new** |
| Control horizontal padding 14 / 20 / 24px      | `--nx-control-inset-sm`, `-md`, `-lg`                                   | **new** |
| Control / Card / Dialog radius 10 / 14 / 18px  | `--nx-radius-control`, `--nx-radius-panel`, `--nx-radius-sheet`         | **new** |
| Card padding / row gap 20 / 16px               | `--nx-card-padding`, `--nx-card-gap`                                    | **new** |
| Dialog widths 400 / 560 / 720px                | `--nx-overlay-width-sm`, `-md`, `-lg`                                   | **new** |
| Dialog header, body, footer padding 24px       | `--nx-overlay-padding`                                                  | **new** |
| State / Dialog duration 160 / 200ms            | `--nx-motion-duration-fast`, `--nx-motion-duration-default`             |         |
| Ease `cubic-bezier(0.2, 0, 0, 1)`              | `--nx-motion-ease-default`                                              | **new** |
| Dialog translation, at most 4px                | `--nx-motion-distance-enter`                                            | **new** |
| DM Sans, system-ui, sans-serif                 | `--nx-typography-family-font-sans`                                      |         |
| ui-monospace, monospace                        | `--nx-typography-family-font-mono`                                      |         |
| Body and fields 16/24 at 400; mono fields      | `--nx-typography-font-body`, `--nx-typography-font-code`                | **new** |
| Field text at least 16px                       | `--nx-typography-font-field`, `--nx-typography-font-field-code`         | **new** |
| Labels and buttons 16/24 at 600                | `--nx-typography-font-label`                                            | **new** |
| Metadata 14/20 at 400                          | `--nx-typography-font-caption`                                          | **new** |
| Card title 20/26 at 600                        | `--nx-typography-font-title`, `--nx-typography-line-height-title`       | **new** |
| Page title 32/38 at 600, -0.02em               | `--nx-typography-font-heading`, `--nx-typography-letterspacing-heading` | **new** |
| Icon glyphs 16 / 20 / 20px, icon-label gap 8px | `--nx-icon-size-sm`, `-md`, `-lg`, `--nx-control-gap`                   | **new** |
| Spacing 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64px  | `--nx-spacing-1`, `-2`, `-3`, `-4`, `-6`, `-8`, `-12`, `-16`            |         |
| 44px hit areas                                 | `--nx-target-size-min`                                                  | **new** |
| 32px numbered markers                          | `--nx-step-marker-size`                                                 | **new** |
| 16:9 media slot                                | `--nx-media-ratio`                                                      | **new** |
| Dialog height cap `calc(100svh - 64px)`        | `--nx-overlay-max-height`                                               | **new** |
| 16px Dialog side gutters                       | `--nx-overlay-gutter`                                                   | **new** |
| Dialog shadow                                  | `--nx-shadow-overlay`                                                   | **new** |
| 2px focus outline, 2px offset                  | `--nx-borderwidth-focus`, `--nx-focus-offset`                           | **new** |
| 1px field border                               | `--nx-borderwidth-default`                                              |         |
| 2px and 3px inset danger edges                 | `--nx-borderwidth-strong`, `--nx-borderwidth-heavy`                     | **new** |
| 3px link underline offset                      | `--nx-underline-offset`                                                 | **new** |
| 4px InputGroup action inset                    | `--nx-field-action-inset`                                               | **new** |
| 16px pending arc                               | `--nx-pending-size`                                                     | **new** |
| (none; Dialog layer)                           | `--nx-z-index-modal`                                                    |         |
| (none; pending arc turn)                       | `--nx-motion-duration-spin`                                             | **new** |
| (none; pending arc stroke)                     | `--nx-pending-stroke`                                                   | **new** |
| (none; Dialog top anchor)                      | `--nx-overlay-top`                                                      | **new** |

`values.ts` holds these values and `values.test.ts` pins each one to its recipe
text. The values the recipe lacks are `GAP_VALUES`.

- **Existing names reused by meaning.** nxds's `fast` duration (150ms, frequent
  small transitions) and `default` (200ms) carry the recipe's 160ms state and
  200ms Dialog durations. The spacing values are nxds's 4px scale, so each keeps
  its nxds step name. `--nx-borderwidth-default` is the 1px border.
- **Names from the other systems.** Control heights and insets, overlay widths,
  the focus width and offset, icon sizes and the body, code, label and caption
  type roles reuse Sodium's names. The three radii, the overlay shadow and the
  spin duration reuse Lime's.
- **New names.** Each keeps an nxds family prefix where one fits (`typography`,
  `motion`, `borderwidth`, `overlay`, `control`, `icon`). The 2px and 3px danger
  edges are `borderwidth-strong` and `-heavy`: nxds's `thick` is 1px, so they
  take new steps. The card spacing, target size, step marker, media ratio,
  underline offset, field action inset and pending arc have no nxds family, so
  they take a plain descriptive name.
- **Type roles.** Each role is a `font` shorthand: weight, then size and line
  height in rem, each times a preference scale, then the family. The recipe
  gives px at the default text size and asks for rem, so 16px is `1rem` and a
  reader's browser font size scales every role. Sans roles follow
  `var(--nx-ui-scale)`. The code role is the mono field text and follows
  `var(--nx-code-scale)`. The scope defines both.
- **Field type.** Field text has its own two roles, `--nx-typography-font-field`
  and `--nx-typography-font-field-code`: the body and code roles, whose size and
  line height are `max(16px, …)` and `max(24px, …)` around the scaled rem value,
  so they follow the browser font size and the preference up and never drop
  under 16/24px. They are the only type values with px in them: a floor under
  rem, for the recipe's "at least 16px" (see Input, "Field text floor").
- **Title line height.** The title's line height is also its own variable,
  `--nx-typography-line-height-title`, and the title's `font` reads it. The Card
  and Dialog headers size their first row from it. The name follows Lime's
  `--nx-typography-line-height-*` family.
- **`--nx-z-index-modal` is `50`.** The recipe gives no layer for the Dialog. 50
  is nxds's own modal layer, as in Sodium.
- **`--nx-motion-duration-spin` is `900ms`.** The recipe asks for a pending arc
  but gives no speed. 900ms per turn is Lime's value for its pending arc, the
  same mark.
- **`--nx-pending-stroke` is `2px`.** The recipe gives the arc's 16px size but
  no stroke. 2px matches the focus outline width and Lime's 16px arc.
- **`--nx-overlay-top` is `max(32px, 16svh)`.** The recipe gives the Dialog no
  vertical position. The value anchors every panel's top (see Dialog,
  "Placement").

## Contrast pairs

Pairs live in `color/pairs.ts`. Light and dark use the same list: 51 text pairs
and 19 edges. The surfaces are the page (`background`), a frame Card
(`container`), a Dialog (`popover`) and a panel Card (`muted`). The field fills
are rest and focus (`control-background`), hover (`background-hover`), read-only
(`muted`) and invalid (`error-subtle`).

- **Two measures.** The fixer moves colors until every pair reaches its APCA
  floor: body 75, ui 60, incidental 45, and 3:1 for edges. Then
  `color/states.ts` measures each text pair's WCAG 2 ratio and fails generation
  under 4.5:1. The engine stays APCA-only and identical in every system, so WCAG
  never moves a color. A brand that missed it would leave the list. None did.
- **Tiers.** Button labels are ui. The neutral labels also sit on the surfaces
  that outline, ghost and dashed Buttons show through, where they are checked as
  body, like the link ink (body-sized text). Descriptions, metadata, error
  messages, status text and field values are body. Placeholders are
  incidental. InputGroup addon text is body-sized and names its field, as a
  label does, so it is ui, not incidental. On the field fills it measures at
  least Lc 70.0 and 5.61:1 (light, on the hovered fill), and raising its tier
  moved no color for any brand. Every text pair, incidental too, needs 4.5:1.
  `color/palette.test.ts` "checks InputGroup addon text as ui text on every
  field fill".
- **Lowest WCAG ratios.** Across all four brands and both modes: ui 5.05:1
  (light `error-subtle-foreground` on `error-subtle-active`), body 6.06:1 (light
  `muted-foreground` on `muted`), incidental 5.61:1 (light placeholder on
  `background-hover`) and edges 3.39:1 (light `control-border` on `muted`). The
  incidental pairs reach 4.5:1 with room.
- **Edges.** The resting field edge (`control-border`) on each surface. The
  focus outline on each surface, on the field and on the invalid fill. The
  invalid edge (`error-border`) on each surface and on the invalid fill. The
  pending arc (`disabled-foreground` on `disabled`), which is non-text. Lines
  (`border-default`), Card edges and filled buttons against the page are
  decorative and not checked.
- **Proving screen pairs.** The lab's lesson status text ("Completed",
  "Current") is caption-sized body text in a lesson control, so `foreground` is
  checked as body on the pressed fill (`background-active`) too. Its rest and
  hover fills are body pairs already. A chosen lesson is outlined, not filled,
  so it rests on the card. The active lesson's marker ring
  (`primary-subtle-foreground`) is an edge on a frame Card and on the control's
  hover and pressed fills. The chosen lesson's edge is the `control-border` on
  `container` pair, already checked. Every brand passes both modes, and the
  fixer moves nothing for them. No lesson paints the secondary fill, so the list
  has no chosen-fill pairs (`foreground` on `secondary-background` as body, and
  the ring on it).
- **Exempt text.** Disabled text is exempt. A pending Button shows the arc in
  place of its label, so the arc's edge pair covers it.
- **One pair per check.** `muted` is both a surface and the read-only fill, so
  `foreground` on `muted` at body is listed once.
- **Unreadable brand.** Teal `#14b8a6` throws: no label reaches ui 60 on its
  locked light fill (`#102F39` 50.3, white 53.4, black 55.7).
- **The recipe's own colors.** With the recipe values, 5 light and 12 dark pairs
  miss APCA and none misses WCAG AA. Light: the label on the pressed fill
  (51.2), the error label on its pressed floor fill (59.2), and descriptions and
  error messages on the well or the invalid fill (71.7–74.5). Dark: the
  destructive label on its pressed fill (57.9), descriptions and error messages
  on every surface (62.1–68.7), success text on its wash (73.5) and the link on
  the well (73.9).

### Colors the fixer moves

For cyan. Before is the rule's output, after the generated value (its hex
shown). The pair is the one that needs the largest move. APCA and WCAG are that
pair before → after.

| Token                       | Mode  | Before    | After     | Pair that moves it                                  | APCA          | WCAG        |
| --------------------------- | ----- | --------- | --------- | --------------------------------------------------- | ------------- | ----------- |
| `muted-foreground`          | light | `#476674` | `#3f5e6c` | description, body, on `muted`                       | 71.69 → 75.03 | 5.39 → 6.06 |
| `primary-foreground`        | light | `#102F39` | `#000d13` | default label, ui, on `primary-background-active`   | 50.96 → 60.05 | 5.80 → 8.83 |
| `primary-background-active` | light | `#53b3c6` | `#5bbbce` | the same pair                                       |               |             |
| `error-subtle-foreground`   | light | `#A62535` | `#a32233` | error label, ui, on `error-subtle-active`           | 59.22 → 60.11 | 4.89 → 5.05 |
| `muted-foreground`          | dark  | `#A9C5D0` | `#bedbe6` | description, body, on `muted`                       | 62.10 → 75.06 | 6.68 → 8.31 |
| `primary-foreground`        | dark  | `#102F39` | `#0d2c36` | default label, ui, on `primary-background-active`   | 59.39 → 60.08 | 6.96 → 7.19 |
| `error-foreground`          | dark  | `#351019` | `#180005` | destructive label, ui, on `error-background-active` | 57.85 → 60.01 | 7.60 → 9.04 |
| `error-subtle-foreground`   | dark  | `#FFACB4` | `#ffc9cd` | error message, body, on `muted`                     | 63.32 → 75.20 | 6.81 → 8.33 |
| `success-subtle-foreground` | dark  | `#9BE1B8` | `#9de4ba` | status, body, on `success-subtle`                   | 73.51 → 75.19 | 8.46 → 8.67 |

- **One fill moves.** The light pressed fill is the only fill the fixer moves
  (see "Action label on the pressed fill"). Every other fill, edge and wash
  keeps its rule color.
- **The generated block differs.** The block at the top measures cyan from the
  recipe value and hides moves under 0.02. So it adds the rules' own distance
  (light focus and link, dark hover and link) and shows the light pressed fill
  at 0.036 from the recipe's `#29B5D2`. It leaves out light
  `error-subtle-foreground` and dark `primary-foreground` and
  `success-subtle-foreground`.
- **Other brands.** The grays and status colors are shared, so the same gray,
  error and status moves happen for every brand. Besides them, dark
  `primary-foreground` darkens further for navy (`#011f29`), blue (`#01202a`)
  and violet (`#00151d`). At the same OKLCH lightness their pressed fills have
  less luminance than cyan's, so the dark label needs more room. In light mode
  navy, blue and violet take a white label and move nothing else.
- **No moves.** The check prints the move count, 0 included. It fails on no
  text pairs, edges, ladders, modes or brands, but not on no moves: if no color
  moved, the table keeps only its header row. The unit test asserts the brand
  list is not empty instead.
- **One block.** The generator rewrites the text between the start and end
  markers. It stops with an error unless this file holds exactly one of each,
  start first. A stray second end marker used to make a write drop everything
  after it.

## States

Ladders live in `color/pairs.ts`. After the fixer, `ladderProblems`
(`color/states.ts`) fails generation when neighbouring steps sit under 0.02
apart in OKLab, or step against the recipe's direction. `color/palette.test.ts`
checks each declared direction against the recipe's own colors through
`RECIPE_TOKENS`. Distances below are cyan's, rest → hover, hover → pressed.

| Ladder                      | Steps                                                           | Order, light / dark               | Light        | Dark         |
| --------------------------- | --------------------------------------------------------------- | --------------------------------- | ------------ | ------------ |
| `default`                   | `primary-background`, `-hover`, `-active`                       | darker, darker / lighter, darker  | 0.050, 0.036 | 0.028, 0.105 |
| `secondary`                 | `secondary-background`, `background-hover`, `background-active` | darker, darker / lighter, lighter | 0.029, 0.035 | 0.055, 0.056 |
| `neutral on background`     | `background`, `background-hover`, `background-active`           | as secondary                      | 0.057, 0.035 | 0.168, 0.056 |
| `neutral on container`      | `container`, `background-hover`, `background-active`            | as secondary                      | 0.076, 0.035 | 0.116, 0.056 |
| `neutral on popover`        | `popover`, `background-hover`, `background-active`              | as secondary                      | 0.076, 0.035 | 0.116, 0.056 |
| `neutral on muted`          | `muted`, `background-hover`, `background-active`                | as secondary                      | 0.029, 0.035 | 0.055, 0.056 |
| `destructive`               | `error-background`, `-hover`, `-active`                         | darker, darker / lighter, darker  | 0.058, 0.058 | 0.049, 0.116 |
| `error`                     | `error-subtle`, `-hover`, `-active`                             | none                              | 0.039, 0.042 | 0.045, 0.044 |
| `link`                      | `primary-subtle-foreground`, `-hover`, `-active`                | none                              | 0.037, 0.041 | 0.030, 0.028 |
| `field`                     | `control-background`, `background-hover`                        | darker / lighter                  | 0.076        | 0.136        |
| `ghost field on background` | `background`, `background-hover`                                | darker / lighter                  | 0.057        | 0.168        |
| `ghost field on container`  | `container`, `background-hover`                                 | darker / lighter                  | 0.076        | 0.116        |
| `ghost field on popover`    | `popover`, `background-hover`                                   | darker / lighter                  | 0.076        | 0.116        |
| `ghost field on muted`      | `muted`, `background-hover`                                     | darker / lighter                  | 0.029        | 0.055        |

- **Which ladder each variant uses.** Outline, ghost and dashed Buttons rest on
  whatever surface holds them, so they get one ladder per surface. The ghost
  field does the same. Bordered and borderless fields share the `field` ladder,
  and mono uses its variant's fill.
- **Closest steps per brand.** Cyan 0.029 light (secondary rest → hover) and
  0.028 dark (default rest → hover). Navy 0.023 light (default rest → hover) and
  0.023 dark (link hover → pressed). Blue 0.022 light and 0.024 dark (link rest
  → hover). Violet 0.029 light (secondary rest → hover) and 0.025 dark (link
  hover → pressed).
- **Brand swaps.** None. With brand mixes for the dark action and link, navy,
  blue and violet fail in dark mode: the default label misses WCAG AA on the
  hover fill, and the link ladder collapses to 0.002–0.005. The ramp rules pass
  both (see "Dark action and link").

## Recipe and floor conflicts

- **Error and link Button states.** The recipe gives the error Button a
  `danger-wash` rest fill and the link Button an underline, and neither gives a
  hover or pressed paint. The floor needs every state to differ from its
  neighbour by at least 0.02 in OKLab. The user ruled: keep the recipe's edges
  and underlines, and add the smallest color step the floor's states check
  needs. The error fill moves toward the danger color (`error-subtle-hover`,
  `error-subtle-active`). The link ink moves toward body text
  (`primary-subtle-foreground-hover`, `primary-subtle-foreground-active`). The
  recipe gives no direction for either, so only the distance is checked. The
  amounts (92 and 84 for the fills, 75 and 50 for the inks) are the first that
  clear 0.02 per step for all four listed brands in both modes. The fixer moves
  none of these four tokens, so the amounts stay. The closest steps after
  generation are blue's light link at 0.022 and navy's dark link at 0.023.
- **Action label on the pressed fill.** The recipe's `on-action` `#102F39` on
  its light `action-pressed` `#29B5D2` measures APCA 51.2, under the ui floor
  of 60. Pure black reaches only 56.6 there, so no label color passes on that
  fill. The fixer darkens the label to `#000d13` and lightens the light pressed
  fill from the rule's `#53b3c6` to `#5bbbce` (Lc 60.05). The default ladder
  stays in the recipe's order: rest, hover and pressed sit at OKLCH lightness
  0.824, 0.775 and 0.740. Navy, blue and violet take a white label in light mode
  and keep their rule colors.

## Styles

The style blocks are `styles/button.css`, `styles/field.css` and
`styles/dialog.css`. They rewrite Sodium's blocks to the recipe. Each entry
names a place where a block departs from the recipe or from Sodium.

- **One rule per Button state.** `button-state` paints the `--nx-button-*` slots
  at rest. One hover rule, one pressed rule and one disabled-or-pending rule
  swap them. Hover and pressed sit behind one guard,
  `:not(:disabled, [aria-disabled='true'], [aria-busy='true'])`. Variant classes
  set the slots, and nothing else reads them.
- **Required and optional slots.** Every variant sets `--nx-button-fill`,
  `-fill-hover`, `-fill-press`, `-text` and `-edge`. The recipe gives every
  variant a fill per state, so the fill slots have no fallback. The other slots
  are optional. Left unset, `-text-hover` and `-text-press` keep the rest text,
  `-edge-style` is `solid`, `-inset-hover` and `-inset-press` are `0px`, and the
  underline thickness is the browser's `auto`. `-underline-hover` and
  `-underline-press` fall back to the rest thickness.
- **No edge change on hover.** The recipe's Button table changes the fill on
  hover and press, and grows only the error edge. So the edge color has no hover
  or pressed slot, and Sodium's `-edge-hover` and halo ring are gone.
- **Error edge.** The recipe grows the error edge to 2px on hover and 3px
  pressed, with edge space reserved. The 1px border stays, and an inset
  `box-shadow` in the edge color adds the rest inside it. The inset slots hold
  the shadow's own width: 1px and 2px for the error variant's 2px and 3px edges
  (`--nx-borderwidth-strong` and `-heavy`). The box and the label do not move.
  Every other variant draws a 0px inset, which shows nothing.
- **Link underline.** The underline slots hold thicknesses only, such as `1px`,
  `2px` and `3px`, and `button-state` reads them into
  `text-decoration-thickness`. The blocks never set `text-decoration-line`. Each
  variant sets it once: `underline` for the link, `none` for the others, so a
  Button rendered as a link draws no browser underline. The `text-decoration`
  shorthand with a thickness is not used, because Safari before 26.2 does not
  accept it. `button-base` sets the 3px `text-underline-offset` for every
  Button. The thickness moves with the colors.
- **Disabled and pending.** The recipe's well fill, muted text and line edge are
  `disabled`, `disabled-foreground` and `border-default`, the tokens those roles
  map to for a disabled control. The rule sets no opacity and leaves the edge
  style and underline at rest. So a disabled dashed Button keeps its dashes and
  a disabled link keeps its 1px underline. The recipe gives one disabled
  treatment, so Sodium's `-fill-disabled` and `-edge-disabled` slots are gone.
- **Cursors.** The recipe names no cursor. The disabled-or-pending rule sets
  `not-allowed`, and `progress` while pending, as Sodium does. The
  pointer-cursor preference leaves both alone (see Scope, "Pointer cursors").
- **No light, wash or press scale.** The recipe rejects gradients, glows and a
  press scale. Sodium's `light` utility, `--nx-light`, `--nx-wash` and the
  registered `@property` are gone, and nothing moves on press.
- **Motion.** Button and field colors, edges and the underline move over the
  recipe's 160ms state duration (`--nx-motion-duration-fast`) on its one curve
  (`--nx-motion-ease-default`). Pressed uses the same pace. Sodium slows its lit
  Buttons, and Current has none, so one pace covers every state. The focus
  outline appears at once. A mode switch skips the state duration (see Scope, "A
  mode switch recolors at once").
- **Taps.** `button-base` and `field` set `touch-action: manipulation`, so a tap
  on a Button, a field or anything in an InputGroup acts at once: the browser
  skips double-tap zoom and its wait for a second tap, whatever the host's
  viewport tag says. `TapSkipsDoubleTapZoom` in the Button, Input and InputGroup
  stories reads it. Skills: emil-touch-and-accessibility, emil-mobile-native.
  Parity: Carbon `5100d69c`.
- **Focus outline.** The `focus-outline` utility in `button.css` is the system's
  focus outline: `--nx-borderwidth-focus` solid `focus-default` at
  `--nx-focus-offset`. It has no condition of its own, so each user sets when it
  shows. `button-base` applies it on `:focus-visible`, the field's focus rule
  while the box or its text control has focus, and CardTitle on
  `:focus-visible`. `focus-inset` in `dialog.css` applies `focus-outline` and
  moves the offset 2px inside the edge, for the Dialog body. The outline is a
  real outline, never a box shadow, so forced colors keep it. It is written
  once. `styles.test.ts` scans the style blocks, scope, components, lab code
  and CSS, and Storybook files for the `outline` shorthand and its width,
  style, offset and color, as a CSS declaration, an `nx:` class or a style key.
  A scratch `outline-color` declaration in a style block passed unseen before
  the color joined the list, and fails it now. It fails on
  any but `focus-outline`'s two declarations and the offset `focus-inset`
  moves. `FocusOutline` (Button), `OneFocusOutline` (InputGroup),
  `FocusedTitleOutline` (Card), `ScrollableContent` (Dialog) and the lab's focus
  sweep read the result. Skill: emil-design-eng. Parity: Ledger `2bf913c5` and
  `70aee677`, which name the two utilities. Ledger's `focus-outline` holds its
  own `:focus-visible`. Current's holds none, because the field box shows the
  outline while a control inside it has focus.
- **Label type and wrapping.** `button-base` sets the label type
  (`--nx-typography-font-label`) for every size and no `white-space`, so a long
  label wraps and grows the Button. Sodium's single-line truncation is dropped.
  `padding-block` is `--nx-spacing-2` less the 1px border, so the line sits 8px
  from the outer edge above and below. That matches the
  `calc(1lh + 2 * var(--nx-spacing-2))` floor in the Button's minimum height:
  one 24px line fills the 40px small Button exactly, and a wrapped label keeps
  the same 8px. A full 8px of padding inside the border made the small Button
  42px.
- **Pending arc.** The recipe asks for a centered 16px arc and gives no shape.
  `pending-arc` is a three-quarter ring: a whole `--nx-pending-stroke` (2px)
  border in the text color, and a `conic-gradient` `mask-image` that cuts the
  quarter from 45deg to 135deg. Forced colors repaint every border side in one
  color, so a gap drawn as a transparent side would close into a full ring that
  looks still while it turns. A masked gap is shape, not color. `mask-image` is
  Baseline widely available. caniuse-lite 1.0.30001793 gives unprefixed support
  from Chrome and Edge 120, Firefox 53 and Safari 15.4, and the widely available
  floor in baseline-browser-mapping 2.10.33 is Chrome and Edge 125, Firefox 127
  and Safari 17.5 today. Conic gradients date from Chrome 69, Firefox 83 and
  Safari 12.1. The ring turns once per `--nx-motion-duration-spin` (900ms) on a
  linear curve. Its turn's play state reads
  `--nx-preference-animation-play-state`, so the reduced-motion preference stops
  it. The ring does not center itself. The Button places it.
  `PendingArcGapIsMasked` reads the four border colors, the 2px stroke and the
  mask, in normal and in emulated forced colors. Skill:
  emil-touch-and-accessibility. Parity: Ledger `8a0e1043`.
- **Pending hold.** The recipe says pending replaces the content and gives no
  timing. Shown in the same frame, the arc blinks for a save that answers in
  under 160ms. So pending holds the label for the state duration
  (`--nx-motion-duration-fast`, 160ms) before the arc replaces it. The arc and
  the `pending-label` utility each take a 0ms step after that delay, filled both
  ways, with `nx-fade-in` and `nx-fade-out`. No new duration. The disabled look
  and the click block apply at once. The reduced-motion preference zeroes
  durations, not delays, so the hold stays, as in every system: it guards
  against a flash, it is not motion. The arc's play state is two values, the
  preference's for the turn and `running` for the step. One value would pause
  the step too, and under reduced motion the arc would never appear.
  `PendingHoldsLabelFirst` steps the paused motions to 100ms and 200ms.
  `ReducedMotionStopsArc` checks the two play states, lets the steps finish on
  their own, then steps them and finds the arc hidden, then shown and not
  turning. Skills: emil-interaction-details, emil-animate. Parity: Ledger
  `9b655d91` and `3d20478b`.
- **Hit area.** The recipe asks for 44px hit areas on compact icon actions.
  `hit-area` adds a `::after` centered on the control, as large as the control
  and at least `--nx-target-size-min` (44px) each way. The control must be
  positioned, and `button-base` is. The visible box does not change. The
  recipe's "without overlap" depends on the spacing between controls, which the
  block cannot see.
- **Field states through variables.** `field` paints from `--nx-field-fill`,
  `--nx-field-edge`, `--nx-field-text` and `--nx-field-text-subtle`. Variant
  classes set the fill and edge at rest, and size classes set
  `--nx-field-height` and `--nx-field-inset`. Each state rule writes the fill
  and edge over the variant's values. The two text variables are state variables
  that `field` sets itself. A text control inside the box inherits all four, so
  its placeholder and autofill paint follow the box's state.
- **Field precedence.** Hover, focus, invalid, read-only, disabled: each later
  rule wins. The focus, invalid, read-only and disabled rules share one
  specificity, so their order decides. Hover skips a field that is focused,
  read-only, invalid or disabled, or holds a text control that is. It also skips
  a field that holds a hovered button, so an InputGroup action shows its own
  hover on the resting field (see InputGroup, "Action hover"). Invalid with
  focus needs no rule of its own. Invalid replaces the fill and edge, and the
  focus outline stays, because only the focus rule sets it. Read-only sets only
  the fill. So a focused read-only field keeps the focus edge and outline, and
  an invalid read-only field keeps the error edge.
- **Field states.** Hover is `background-hover` (the recipe's surface-hover)
  with the edge unchanged. Sodium also changes the edge and draws a halo. Focus
  is `control-background` and `focus-default` plus the outline. Invalid is
  `error-subtle` and `error-border`. Read-only is `muted` with normal text, and
  the field stays focusable. Disabled is `disabled`, `disabled-foreground` and
  `border-default`, with the `not-allowed` cursor.
- **Field focus.** The focus rule reads `:focus-visible` on the box, or on an
  `input` or `textarea` inside it. It does not use `:focus-within`, so an
  InputGroup's action Button draws only its own outline. A text field matches
  `:focus-visible` whenever it has focus.
- **Placeholder.** The recipe names no placeholder color. `field` sets
  `--nx-field-text-subtle` to `muted-foreground`, the recipe's muted text, and
  to `disabled-foreground` when disabled. The contrast pairs check
  `muted-foreground` on every field fill at the incidental tier.
- **Text control outline.** `field-input` hides the browser's outline on the
  text control with Tailwind's `outline-hidden`, as the pilot rules ask. It
  wraps the rule in `:where()`. On an Input, which is its own field box, the
  field's focus outline then wins. Sodium's focus mark is a shadow, so its rule
  needs no `:where()`.
- **Field height.** `field` sets `min-height` to the larger of
  `--nx-field-height` and `calc(1lh + 2 * var(--nx-spacing-2))`. The recipe's
  heights are minima. At 200% text a field grows to its line plus 8px above and
  below. Sodium keeps 4px above and below.
- **Field type.** Neither block sets a font. The text control's classes set it,
  so mono can change only the value.
- **Autofill.** As Sodium. `field` paints over the browser's autofill fill with
  an inset shadow in its current fill, on the field or a text control inside it.
  `field-input` sets the autofilled text and caret to the field's text color.
- **No Card block.** Card has no states, so its component classes carry its
  look, as in Sodium and Lime.
- **Dialog motion.** The recipe gives opacity plus at most 4px of translation
  over its 200ms Dialog duration. `dialog-presence` transitions the panel's
  `opacity` and `transform`: it fades in as it rises
  `--nx-motion-distance-enter` (4px), and the exit reverses it. `scrim-presence`
  transitions the scrim's opacity. The recipe gives one Dialog duration, so the
  exit takes 200ms like the entry. Sodium's exit is faster. The panel moves with
  `transform`, which composes with the `translate` that places it (see Dialog,
  "Placement").
- **Closing during the entry.** A keyframe exit starts at its 0% step, whatever
  the panel shows at that moment. A dialog closed partway into its entry would
  snap to full opacity, then fade out: 0.10, then 1.00 in the next frame, for an
  Escape 60ms after the click. The scrim would restart the same way. Both are
  transitions, so the exit begins at the opacity the entry has reached. Each
  mounts with `data-entering`, which holds the closed look: opacity 0, and the
  panel 4px down. Its ref callback reads that look, so the transition has a
  start, then removes the attribute at once, with no frame wait and no module
  state. The closed state runs `nx-hold` for the Dialog duration, a keyframe
  that changes nothing anyone sees, because Radix keeps a closing element
  mounted only while a CSS animation runs. The reduced-motion preference zeroes
  it with every other duration, so a closing dialog unmounts at once.
  `ClosingMidEntryTurnsAround` holds both layers 20ms into the entry, closes,
  and checks each starts its exit within 0.05 of its opacity and never rises.
  `RiseAndFade` reads the transitions, and `DialogPreferences` and
  `NestedDialogPreferenceIsolation` the closing hold. Skills: emil-interrupt-ui,
  emil-performance, emil-prep-for-prod. Parity: Carbon `5100d69c` and
  `8851edcd`.
- **A closing panel takes no input.** A closed panel stays mounted for its 200ms
  exit, with focus still inside it. `pointer-events: none` alone stops a click
  on Save after Cancel, but a key still reaches the panel: with the goal field
  unchanged, Escape, then Enter in the field during the exit, saves the goal
  ("Goal saved for lesson 3") after the user dismissed. The recipe says ordinary
  dismissal must not submit. `DialogContent` makes the panel `inert` while its
  `data-state` is `closed`, through a `MutationObserver` in its ref callback,
  and a caller's `ref` still reaches the panel. `inert` blocks the pointer too,
  so no `pointer-events` rule is needed. The browser moves focus off the inert
  control, and Radix returns it to the trigger once the panel unmounts.
  `ClosingPanelIgnoresKeys` holds the exit and presses real Escape, then Enter
  and Space, with focus in the field and then on Save.
  `ClosingPanelTakesNoClicks` clicks Save's center during the exit and checks
  `inert`. Lab/Screen `ClosingGoalIgnoresEnter` presses Enter in the goal field
  during the exit. Skills: emil-interaction-details, emil-forms-and-inputs,
  emil-interrupt-ui, emil-touch-and-accessibility. Parity: Ledger `d1128b72` and
  `26e9b1b2`, Carbon `f94d1a9e`.
- **Dialog handoff and nested stack.** Sodium's rules, as written: a panel that
  a modal above hides dims under a scrim-colored layer, and the scrim behind it
  draws nothing. A closing panel hidden by an opening one does not dim. Only the
  motion differs: the dim layer fades over 200ms on the recipe's curve. The dim
  layer also takes the panel's radius. Sodium's panel corners are square, but
  Current's are 18px, and a square layer would show past them.
- **One curve.** The recipe gives one easing. Every block uses
  `--nx-motion-ease-default`. Sodium's separate enter, exit and soft curves have
  no counterpart.
- **Fonts.** The recipe names DM Sans and asks for bundled, licensed files.
  `fonts/` holds the Latin subset at 400 and 600, the two weights the recipe
  uses, from the `@fontsource/dm-sans` 5.3.1 npm package through jsDelivr. The
  package's SIL Open Font License 1.1 is `OFL.txt`. `fonts.css` declares both
  weights with `font-display: swap`. `fonts/manifest.json` gives each file's
  source URL, size, hash and license. A page makes no external font request.
  Text outside the Latin subset falls back to `system-ui`. The lab check proves
  DM Sans draws every character the lab shows, and checks the `system-ui` layout
  with the files blocked (see Lab). Mono fields use `ui-monospace`, which needs
  no file, and Chromium draws Courier for it (see Open items).
- **New names.** Utilities: `focus-outline`, `button-base`, `button-state`,
  `pending-arc`, `pending-label`, `show-after-state`, `hit-area`, `field`,
  `field-input`, `dialog-presence`, `scrim-presence` and `focus-inset`.
  `pending-label`, `focus-outline` and `focus-inset` are Ledger's names, and
  `show-after-state` is Carbon's. Keyframes: `nx-arc-spin`, `nx-fade-in` and
  `nx-fade-out` in `button.css`, the only block that uses the fades, and
  `nx-hold` (Carbon's name) in `dialog.css`. Variables: the thirteen
  `--nx-button-*` slots, the four `--nx-field-*` slots, `--nx-field-text` and
  `--nx-field-text-subtle`, and `--nx-hold`, the one value `nx-hold` animates.
  The `data-entering` attribute gives a mounting panel and scrim their closed
  look. The Dialog's top anchor, `--nx-overlay-top`, is new too. It is a value
  in `values.ts`, not a style-block name (see Dialog, "Placement").

## Scope

The scope, preferences, portal context and Storybook preview copy Sodium's. Each
entry below records where Current's differ.

- **Default text sizes.** `uiFontSize` and `codeFontSize` both default to 16,
  the recipe's body and field size, so the scales are 1 at the default and 2 at
  200% text (32). The clamp stays 8 to 32, so 32 is allowed. Sodium's defaults
  are 14 and 12.
- **Browser font size.** Every type role is rem, so text also follows the
  reader's browser font size, and the scale multiplies it. With the browser
  default at 24px, body text is 24/36px and the title 30/39px, and 200% text
  doubles both. `FollowsBrowserFontSize` sets that default over CDP and measures
  every role at 1.5 and 3 times the recipe's px. Geometry in px, such as control
  heights and the spacing steps, stays put, and controls grow with their text
  through their `1lh` floors.
- **Scope text.** The scope carries `foreground` and
  `--nx-typography-font-body`, which is DM Sans at 1rem (16px by default).
- **Pointer cursors.** The pointer-cursor preference gives the pointer to
  buttons, `role=button`, links, `role=tab`, `role=radio` and `summary`, and its
  layer wins over `button-state`. A pending Button is not natively disabled (see
  Button, "Pending focus"). It, an `aria-disabled` Button, a disabled link
  Button and a Button given only `aria-busy="true"` take a blocked cursor from
  `button-state` that the preference must not replace. The lesson strip's radios
  are Buttons too. So every target the rule names skips `:disabled`,
  `[aria-disabled='true']` and `[aria-busy='true']`, as one
  `:where(:not(:disabled, [aria-disabled='true'], [aria-busy='true']))` after
  the list. A pending Button keeps `progress`, and a disabled one, link or
  button, keeps `not-allowed`. The rule stays a `:where([data-nx-scope] …)`
  preference rule. `PointerPreferenceSkipsBlocked` checks Buttons and link
  Buttons, an `aria-busy` one of each included. `PointerCursorSkipsBusyTargets`
  gives a link, a `role=button`, two radios, a tab and a summary their own
  blocked cursor and checks each keeps it, beside a ready one of each that shows
  the pointer. Skill: emil-interaction-details. Parity: Ledger `04e1d265` and
  `8bd55628`, Carbon `8b911bb1` and `8c8b0633`.
- **A mode switch recolors at once.** The page and every control fill change
  with the `dark` class, but Button and field colors move over the 160ms state
  duration. Left alone, they tween behind a page that has already switched: 10
  fills on "Set learning goal" across one switch. A mode switch is not a state
  change. `SystemScope` keeps the mode it last showed, and when `mode` changes
  it sets a new variable, `--nx-preference-transition-duration`, to `0ms` on the
  scope and its portal until two frames have painted, through a
  `requestAnimationFrame` pair in an effect that its cleanup cancels.
  `preferences.css` reads transition durations from that variable, which the
  reduced-motion preference also sets to `0ms`. Animations keep
  `--nx-preference-motion-duration`, so a running pending arc or Dialog hold is
  untouched. `ModeSwitchRecolorsAtOnce` (Button stories) finds no running
  transition on a Button or a field right after each switch, and the state
  duration back after it. Skills: emil-performance, emil-prep-for-prod. Parity:
  Carbon `5100d69c`.
- **Landscape text size.** iOS Safari enlarges text when a phone turns to
  landscape, which would override the text-size preference. The scope and its
  portal set `-webkit-text-size-adjust: 100%`, prefixed only: a vendor-prefixed
  single appearance, which `no-environment-branching.md` allows, and the
  unprefixed property is not Baseline widely available.
  `TextKeepsItsSizeOnRotation` reads it on scope and portal text. Skill:
  emil-mobile-native. Parity: Carbon `5100d69c` and `8851edcd`.
- **No synthesized faces.** Current bundles DM Sans at 400 and 600, upright
  only, so a bold above 600, an italic or small capitals would be faked by the
  browser. The scope and its portal set `font-synthesis: none`, as Carbon and
  Ledger do, so a face Current does not ship shows as its fallback instead. No
  rendered text asks for such a face, so this is parity with Carbon and Ledger.
  `NoSynthesizedFaces` reads it on scope and portal text.
- **Stories.** Stories that render a Button, an Input or a Dialog live with
  those components. Button geometry is in the Button stories (`SizeGeometry`,
  `GrowsWithTextSize`), Input geometry in the Input stories (`FixedGeometry`),
  and the six Dialog portal stories in the Dialog stories. Storybook also loads
  the lab's stories (`../lab/**`).

## Button

`components/button/button.tsx` keeps Sodium's behavior, anatomy, data attributes
and capture guards. Only its classes change. Each variant sets the
`--nx-button-*` slots that `button-state` paints.

- **Variant slots.** Each variant maps the recipe's Button table onto the slots.
  Destructive gives no edge, so its edge is transparent, like the default
  fill's. The error inset slots are the 2px and 3px edges
  (`--nx-borderwidth-strong`, `-heavy`) less the 1px border, so they hold 1px
  and 2px. Dashed is outline's slots plus `--nx-button-edge-style: dashed`.
- **Link geometry.** The recipe gives the link its colors, underline and body
  type, and no geometry. The link keeps its size's minimum height and padding,
  as every other variant does. A link sits level with the Buttons beside it, and
  its target stays at least 40px tall. Lime's link drops its padding and height
  instead.
- **Link underline.** The link sets `text-decoration-line: underline` and the
  thicknesses 1px, 2px and 3px through the border-width steps
  (`--nx-borderwidth-default`, `-strong`, `-heavy`). The recipe's line weights
  already have those names, so the underline needs no new one. Every other
  variant sets `no-underline`.
- **Link type.** The link sets `--nx-typography-font-body` over the label type
  from `button-base`. `LinkUsesBodyType` asserts the computed weight, because
  Tailwind orders the two rules.
- **Icon sizes.** The recipe's 16, 20 and 20px glyphs follow the size: `sm` and
  `icon-sm` take `--nx-icon-size-sm`, `default` and `icon` take `-md`, and `lg`
  and `icon-lg` take `-lg`. Each size sizes every `svg` inside the Button, so an
  icon-only Button's child glyph gets it as well as the icon slots. The pending
  arc stays 16px in every size.
- **Icon-only squares.** `icon-sm`, `icon` and `icon-lg` set their width to the
  same `max()` as their minimum height, so they are 40, 48 and 56px squares and
  grow square with the text size. They have no horizontal padding.
- **Wrapping.** Labels wrap, as the recipe asks, and a wrapped label grows the
  Button. The Button also sets `overflow-wrap: anywhere`, so a single word
  longer than the Button breaks instead of overflowing it. Sodium's label
  truncation is gone, so its label part keeps only `min-width: 0`.
- **Hit area.** Only `icon-sm` carries `hit-area`. It is the one size below
  44px, so its target grows to 44px around its center: 2px each side. The 48 and
  56px sizes already meet the target. The recipe's "without overlap" is left to
  the layout: Buttons placed closer than 4px apart overlap their hit areas. An
  InputGroup action has its own hit area across the field's height (see
  InputGroup, "Action hit area").
- **Pending layout.** As Sodium: the label and icons stay in place, so the
  Button keeps its width and name. After the 160ms hold (see Styles, "Pending
  hold") they turn to opacity 0 and the 16px arc shows centered over them.
  `PendingWithStatus` shows the status text beside the Button. The Button itself
  announces nothing.
- **Pending focus.** The recipe asks for "native disabled semantics" and "an
  explicit busy state". Sodium's `loading` sets native `disabled`, so the
  browser blurs a focused Save as it goes pending. In the goal Dialog focus
  falls to the page, and the next Tab leaves the dialog through a Radix focus
  guard. Here `disabled` keeps native `disabled`, and `loading` sets
  `aria-disabled` and `aria-busy` only, the explicit busy state. A pending
  Button keeps focus and its place in the tab order. The capture guards cancel
  its click, Enter and Space, and the click a form's implicit submission sends
  it. The look is the same: the disabled-or-pending rule matches `aria-disabled`
  and `aria-busy`. `PendingTransition` and Lab/Screen `KeyboardFlow` check focus
  two frames after the press, once the browser has run its focus fixup, and that
  Tab stays in the dialog. `PendingBlocksImplicitSubmit` presses Enter in a
  field whose form's submit Button is pending, and nothing submits. Skills:
  emil-forms-and-inputs, emil-interaction-details. Parity: Ledger `04e1d265` and
  `925e4709`.
- **A caller's `aria-busy`.** The look rule matches `aria-busy`, so a Button
  given `aria-busy="true"` by its caller looked pending, but the capture guards
  read only `disabled`, `loading` and `aria-disabled`, and it still took a
  click, Enter and Space. The recipe asks for disabled semantics, not color
  alone. A caller's `aria-busy` now blocks the Button as `loading` does and sets
  `aria-disabled`. `CallerBusyBlocks` clicks it and presses Enter and Space,
  and nothing runs.
- **A held Enter activates once.** A held key repeats its keydown. Without a
  guard, holding Enter on Set learning goal opens the Dialog and a repeat
  submits the goal field. On the Course menu a repeat closes the menu it opened,
  from its close action. The capture guard calls `preventDefault()` on a
  repeated Enter before the caller's handlers run, so it activates nothing. The
  event still reaches the caller's `onKeyDownCapture` and `onKeyDown`, as a
  repeated Enter in Input and InputGroup still reaches their `onKeyDown`. A
  handler checks `event.repeat` or `event.defaultPrevented` before acting on
  Enter, as the Button's description says. With `asChild`, a slotted child's own
  capture handler runs first, as Slot composes it, so it sees the repeat before
  the default is prevented. Space activates on release, so its repeats already
  do nothing. `HeldEnterActivatesOnce` holds Enter for two repeats, counts one
  click, and checks both caller handlers saw all three keydowns with the repeats
  default-prevented. Lab/Screen `HeldEnterOnTriggers` holds it on both triggers.
  Skills: emil-interaction-details, emil-forms-and-inputs.
- **Variant jobs.** The recipe lists eight variants and says what each looks
  like, not when to use it. `destructive` and `error` both paint danger, and
  `outline` and `dashed` differ only in edge style. The `variant` prop's
  description gives each a line: its job, an example and when not to use it. The
  recipe gives `error` and `dashed` no job, so these are invented: `error` fixes
  or retries something already in error and never deletes, and `dashed` adds an
  item to a list or fills an empty slot. `styles.test.ts` fails when a variant
  has no line. Skills: emil-design-system-review, emil-component-design. Parity:
  Ledger `38e4c062`.
- **Real pointer in stories.** Storybook's `userEvent` dispatches synthetic
  events, which never set `:hover` or `:active`. The state stories drive
  Vitest's real pointer and keyboard instead (`realInput` in
  `.storybook/story-support.ts`), so they run only in the test runner (`!dev`,
  `!autodocs`). A press is a real click held down for 300ms, read while the
  Button matches `:active`.

## Input

`components/input/input.tsx` keeps Sodium's behavior, anatomy and data
attributes. Its classes change, and `mono` becomes a variant.

- **Variant prop.** Sodium's `mono` boolean is `variant="mono"`, as the recipe
  lists four variants: `bordered` (the default), `borderless`, `ghost` and
  `mono`. Each sets `--nx-field-fill` and `--nx-field-edge` at rest. Sodium's
  `inputMonoClasses` export is gone. `data-variant` joins `data-slot` and
  `data-size`.
- **Borderless and ghost boundaries.** Borderless keeps the field fill and a
  transparent edge. Ghost has a transparent fill and a transparent edge. Both
  keep the 1px border box, so a state that draws an edge, such as focus or
  invalid, does not move the text. Hover, focus, invalid, read-only and disabled
  paint over both as they do over bordered. A ghost field therefore gains the
  field fill on focus, and the `muted` fill when read-only.
- **Mono.** Mono is bordered with the code font on the field, so the value and
  placeholder change family. A label or error beside the field is a separate
  element and keeps the body font. The recipe gives the code font the same 16/24
  size as the body, and it follows the code text size preference.
- **Text size.** Every size and variant sets `font` to the field roles, body or
  code type at 16/24. Only height (40, 48, 56) and inset (14, 20, 24) change
  with size.
- **Field text floor.** The recipe says all field text is at least 16px in every
  size. Without a floor, field text follows the text-size preference down: every
  Input variant and InputGroup control reads 14px with the preference at 14px,
  Sodium's default (the clamp allows 8 to 32). On an iPhone, focusing a field
  whose text is smaller than 16px enlarges the whole page. The field roles,
  `--nx-typography-font-field` and `--nx-typography-font-field-code`, wrap the
  scaled rem size and line height in `max(16px, …)` and `max(24px, …)`, so field
  text keeps 16/24px under a smaller preference and follows a larger one. The
  rem term still grows with a larger browser font size. Carbon floors at
  `max(1rem, …)`, which drops under 16px when the browser's default is smaller.
  Current keeps a px floor, because the recipe says at least 16px: with a 12px
  browser default and a 14px preference a field stays at 16px, where `1rem`
  would give 12px. Input's four variants use the roles, and an InputGroup
  inherits them through Input's variant classes. Labels, hints, errors and addon
  text keep following the preference. `FieldTextFloor` (Input stories) checks
  every variant at 8, 14 and 32px and a hint beside them, and `FieldTextFloor`
  (InputGroup stories) an input, a mono input and a textarea at 14px beside 14px
  addon text. `FieldFloorAndBrowserFontSize` sets the browser default over CDP:
  at 24px a field at a 14px preference reads 21px, above the floor, and at 12px
  it holds 16px while its hint reads 10.5px. Skills: emil-mobile-native,
  emil-prep-for-prod, emil-touch-and-accessibility.
- **Read-only.** `muted` fill with the normal text color, no hover change, and
  the field stays focusable. The focus edge and outline show once focused.
- **Mono editing.** The recipe says mono changes only the editable text family,
  which is about appearance. Mono is for IDs. With spellcheck on, the browser
  underlines an ID, and a phone may capitalize or correct it. A mono Input
  defaults `spellCheck` false, `autoCapitalize` `none` and `autoCorrect` `off`,
  spread before the caller's props so a value the caller passes wins. `Mono`
  checks the three, an override, and that another variant keeps the browser's
  defaults. Skill: emil-forms-and-inputs. Parity: Ledger `4f2bba0f`.
- **A held Enter submits once.** A held Enter repeats its keydown, and each
  repeat would submit the form again. Input cancels a repeated Enter, then calls
  the caller's `onKeyDown`. `HeldEnterSubmitsOnce` holds Enter for two repeats
  and counts one submit. Skills: emil-interaction-details,
  emil-forms-and-inputs.
- **Label, hint and error.** Input stays a bare field. Stories and the lab
  compose a visible label, a hint and an error around it, linked with
  `aria-describedby`. The error names the correction. It starts with the alert
  glyph the proving screen's failed-save alert uses, 16px (`--nx-icon-size-sm`),
  centered on the first line and hidden from assistive tech, as the recipe asks
  danger text to carry an icon. `lab/field-error.tsx` holds the glyph and the
  error classes once, for the gallery, the screen and the stories.
  `LabelHintAndError` and `InviteEntry` assert the glyph and the text.
- **Error text off its wash (not met).** The recipe asks to place danger text
  on its matching wash. A field error, under an Input or an InputGroup, sits on
  the surface around the field: the page, a Card or a Dialog. The screen's
  failed-save alert does take the danger wash (`error-subtle`), as a banner in
  the goal Dialog. Inline field errors sit below the field as one caption
  line, and a wash behind each would make it a box of its own. The look stays
  as built. The contrast pairs check error text on every surface and on the
  invalid fill, and every brand passes. Whether inline errors take the wash is
  the user's decision (see Open items).

## InputGroup

`components/input-group/input-group.tsx` keeps Sodium's exports, parts
(`InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`,
`InputGroupInput`, `InputGroupTextarea`), four addon alignments and four action
sizes. The recipe gives the anatomy (a text prefix or icon, the input, an
optional named action with a 4px inset) and the behavior, and no component.

- **One field box.** The group is the `field`. It draws the edge, fill, focus
  outline and every state. The text control inside draws no box of its own.
- **Variant.** Sodium's `mono` boolean is `variant` (`bordered`, `borderless`,
  `ghost`, `mono`), as on Input, and the group sets `data-variant`. The group
  takes Input's own `inputVariants` classes, so a grouped field paints and sizes
  as a standalone Input and the two cannot drift. Those classes are the field
  box only. Input adds `field-input`, the text control's placeholder, autofill
  and outline rules, for itself, so the group's `div` carries no rule it cannot
  use. `WithDataAttributes` checks the group has `field` and not `field-input`.
  Mono sets the code font on the group, and the text control inherits it.
- **Bare text control.** `InputGroupInput` and `InputGroupTextarea` render a
  bare `input` and `textarea` with `field-input`, not Current's Input. Input is
  a `field` itself, with its own fill, edge, padding, height and focus outline,
  and cancelling each inside the group takes important overrides. A bare control
  has no box, so the group draws the only outline. The control inherits the
  group's type, text color, cursor and field variables, so its placeholder,
  autofill paint and disabled text follow the group's state. Sodium renders
  Input and cancels its box. Its textarea is bare already. `OneFocusOutline`
  focuses the input in each variant and finds exactly one outlined element in
  the story: the group.
- **Size comes from the control.** As Sodium: the group reads `data-size` from
  its text control with `:has()` and sets `--nx-field-height`,
  `--nx-field-inset` and `--nx-field-glyph`. A textarea is the default size. No
  prop is added.
- **Group height.** The group keeps `field`'s floor, `max(height, 1lh + 16px)`.
  The control inherits the group's font, so the floor reads the control's line.
  The input's minimum height is that floor less the 2px edge, so it fills the
  field, and a block addon cannot shorten it. A grouped field is 40, 48 or 56px,
  and 64px at 200% text, as an Input is.
- **Input basis.** The recipe gives no minimum width for the input. Sodium's
  input grows from 0, so at 320px and 200% text a `https://` prefix and a Copy
  action leave it 8px wide, and the mono `id` group 91px. Current's input grows
  from a 6em basis, six of its own characters: 96px at 16px text, the lab's
  squeezed-field floor. A rem basis would ignore the text-size preference and
  hold 107px at 320px and 200% text. 6em follows the text: 192px there. When a
  prefix and an action leave the input less, the end addon wraps to a second row
  inside the field, 8px (the group's gap) below the input, and its auto start
  margin keeps it at the end, 4px inside the edge. The field box grows, as
  heights are minima. `ActionWrapsBeforeInputSqueezes` measures it at 100%, and
  `InputBasisFollowsText` at 200% text in a 288px field. The lab check's
  squeezed-field floor is 6 times each field's font size, never under 96px.
  Skills: emil-break-ui, emil-ui-polish.
- **Action size.** The recipe gives the 4px inset (`--nx-field-action-inset`)
  and no action height. The action fills the field inside its edge, less 4px
  above and below: 30, 38 and 46px in the 40, 48 and 56px fields, and 54px at
  200% text. It stretches to the field, so the 4px holds at every text size. It
  has no block padding, so a one-line label fits at 200% text. A label that
  wraps grows the field. Text actions (`xs`, `sm`) take the small Button's 14px
  side padding (`--nx-control-inset-sm`). Icon actions (`icon-xs`, `icon-sm`)
  are square at the default text size and keep that width when text grows, as in
  Sodium. Each pair keeps Sodium's and Lime's two names and draws one action.
- **Action inset.** An addon whose first (start) or last (end) child is an
  action pulls itself by the action inset less the text inset. The action's box
  then sits 4px inside the field's inner edge at its end, above and below. Its
  2px focus outline at 2px offset fills those 4px exactly and stops at the
  field's edge.
- **Action is a Button.** `InputGroupButton` renders Current's Button, with its
  variants, pending arc, disabled semantics and focus outline. Text sizes render
  Button `sm` and icon sizes Button `icon`, then the action sets its own height,
  width and glyph size. The `icon-sm` hit area is not used: the recipe asks for
  44px on standalone compact icon actions, and an action inside a field is not
  standalone. In a 40px field that area would reach past the edge.
- **Action hit area.** The recipe gives the action no hit target. In a one-row
  field the action sits 4px inside the field, so a press in the band above or
  below it (the inset and the field's 1px edge) would land on the addon, which
  hands focus to the text control instead of pressing the action. A transparent
  `::after` on the action reaches 5px past its box above and below, the 4px
  inset and the field's 1px edge. So in a one-row field a press anywhere across
  the field's height lands on the action. Where the action sits further in, in
  an action row that wrapped below the input or in a block-end addon, the reach
  still stops 5px past the action, and a press beyond it lands on the addon. Its
  sides stay on the action's box, so it never reaches the text control or the
  next action. It is not `hit-area`, which grows around the center. Every
  variant keeps the Button's 1px edge, the link's transparent, so one reach fits
  them all. `InGroupButtonHitArea` presses at each action's center, 1px inside
  the field's top and bottom edges, for a text, a link and an icon action at
  every size, and finds the action. A press 1px outside the field or 1px beside
  the action finds something else. `LargerText` checks the reach at 200% text,
  and that the Add label's own box fits inside its action. Skill:
  emil-touch-and-accessibility. Parity: Ledger `e0754f7d`.
- **Action variant.** `InputGroupButton` takes Button's default, `default`
  (cyan). Sodium's defaults to `ghost`. A ghost action suits quiet icon actions,
  such as Clear.
- **Action hover.** Painting `background-hover` on the field whenever the
  pointer is over the group, its action included, hides the action's own hover:
  that is also the hover fill of the ghost, outline, dashed and secondary
  Buttons. So the field's hover rule skips a field that holds a hovered button.
  The action moves to `background-hover` on the field's resting fill, and the
  field still lifts when the pointer is on the input or an addon.
  `InGroupActionHover` hovers a ghost and a secondary action in a light and a
  dark scope. Skill: emil-interaction-details. Parity: Ledger `7b7c8465`.
- **A press focuses the control.** The recipe says text adornments are not
  focusable. If only the inner control takes a click, a press on the `https://`
  prefix, a glyph or the inset leaves focus on the page while the hovered field
  looks ready. `InputGroup`'s `focusControl` `onMouseDown` hands a press on
  decoration or the inset to the control and cancels it, so focus never passes
  through the page. Then the caller's handler runs. A press on an interactive
  element inside the group (a link, button, input, select, textarea or
  `[tabindex]` element) stays with it. Ledger looks that element up with
  `closest()` alone. Current also checks it is inside the group, because a
  Dialog panel carries `tabindex="-1"`, and the bare lookup finds the panel and
  skips every press in a Dialog. `AddonFocusesControl` runs inside a
  `tabindex="-1"` element and fails with the bare lookup. A disabled control
  ignores `focus()`, so a disabled group stays inert. The group shows the text
  cursor and an action the arrow, and the disabled `not-allowed` rules still
  win. jsx-a11y's `no-noninteractive-element-interactions` is disabled inline
  for the one handler, with the reason. `AddonControlKeepsItsPress` checks a
  select in an addon keeps its press. `DisabledButtonOnly` checks the action
  cursors: the arrow when enabled, `not-allowed` when disabled and `progress`
  when pending. Skill: emil-forms-and-inputs. Parity: Ledger `64c56a7d` and
  `cd228378`.
- **A press keeps the field's focus.** The recipe gives actions their own focus
  indication and says nothing of pointer presses. A press on Copy would move
  focus to it, so the field would drop its focus edge, outline and caret.
  `InputGroupButton` cancels its `mousedown`, then calls the caller's handler.
  The click still runs, and Tab still reaches the action. `PressKeepsFieldFocus`
  clicks Copy with the real pointer. Skill: emil-interaction-details. Parity:
  Ledger `64c56a7d`.
- **Ctrl or Meta with Enter.** The recipe is silent. Enter in a textarea adds a
  line, so without a shortcut nothing submits its form but the pointer or a Tab
  to the button. `InputGroupTextarea` submits on Enter with Ctrl or Meta held,
  with no platform check. It submits as Enter in a one-line field does: it
  clicks the form's first submit button. A disabled button ignores the click,
  and a pending one's capture guard cancels it, so neither submits. A form with
  no submit button submits through `requestSubmit()`. A bare `requestSubmit()`
  never clicks a button, so it would submit past a pending or disabled Save. An
  Enter that ends an input method's composition (`isComposing` or keyCode 229)
  is left alone. A held key repeats its keydown, and only the first press
  submits. A repeat is still cancelled, so it adds no line. Then the caller's
  `onKeyDown` runs. `TextareaSubmitsWithModEnter` checks both modifiers, a plain
  Enter's new line, two repeats that submit once, a synthetic composing keydown,
  and a pending, a disabled and a missing submit button. A real IME is not
  checked (see Open items). Skills: emil-forms-and-inputs,
  emil-interaction-details. Parity: Ledger `64c56a7d`, `745b8ce7` and
  `96bdc180`, Carbon `8b911bb1`.
- **Mono editing and held Enter.** The group passes its variant to its bare
  controls through a small context, `InputGroupVariantContext`, as Ledger's
  does. In a mono group both controls take Input's mono editing attributes (see
  Input). `InputGroupInput` cancels a repeated Enter, as Input does. `Mono`,
  `MonoTextarea` and `HeldEnterSubmitsOnce` check them. Skills:
  emil-forms-and-inputs, emil-interaction-details. Parity: Ledger `4f2bba0f`.
- **Glyphs.** The recipe's 16, 20 and 20px glyphs follow the field's size.
  `--nx-field-glyph` is `--nx-icon-size-sm`, `-md` or `-lg`, for glyphs in
  addons and in actions.
- **Adornment position.** The recipe gives no position for the prefix or icon.
  It sits at the field's text inset (14, 20 or 24px inside the edge), where a
  plain Input's text starts. The 8px icon-label gap (`--nx-control-gap`)
  separates it from the input. Sodium pulls a glyph to its spec's optical inset,
  a value Current's recipe does not give.
- **Adornment type and color.** Addon text is the body type (16/24 at 400) in
  every variant, because mono changes only the editable text. It and its glyphs
  read `--nx-field-text-subtle`: `muted-foreground`, or `disabled-foreground`
  when the control is disabled. The contrast pairs check `muted-foreground` on
  every field fill at the ui tier (see Contrast pairs, "Tiers"). Text adornments are not focusable.
  Sodium's uppercase mono label type for addons and actions is gone. The action
  keeps the Button label type.
- **Block addons and textarea.** As Sodium, a block addon takes its own row,
  with 12px (`--nx-spacing-3`) on its outer side. The textarea also takes its
  own row, with 12px above and below and `resize-y`. Its height is the browser's
  two rows, and `rows` sets more. Sodium's 64px minimum is dropped, as the
  recipe gives none.
- **Keycaps.** Sodium draws a `kbd` in an addon as a 20px keycap. The recipe has
  no key hints, so a `kbd` gets no look of its own, and Sodium's `WithKbd` and
  `KeycapInset` stories are not ported.
- **Disabled, read-only and invalid follow the control.** As Sodium. The field's
  `:has()` rules look only at the group's `input` or `textarea`. A disabled or
  pending action changes only the action. A disabled, invalid control beside a
  focused action draws its group as disabled.
- **Invite entry and errors.** The recipe's invite entry is an email field and
  an Add action. `InviteEntry` keeps a rejected value and puts the error below
  the group, outside the field box, linked with `aria-describedby`. It returns
  focus to the field, so the error is read. An error never goes in a block
  addon.
- **Real pointer and keyboard.** `ActionOwnFocus`, `ReadOnlyNoHoverLift` and
  `ControlFollowsGroupFill` use Vitest's real pointer and keyboard, so they run
  only in the test runner.
- **Forced colors.** The pilot rules keep `field-input`'s `outline-hidden` on
  the bare text control. Its Tailwind output gives the control a transparent 2px
  outline at a 2px offset under forced colors, and Chromium paints it in a
  system color. The lab check tabs through every grouped text control under
  emulated forced colors (`page.emulateMedia({ forcedColors: 'active' })`) and
  measures both outlines at each stop. The group's must be a drawn 2px solid
  outline at 2px, or the stop fails. The control's own is counted. All 32
  grouped stops show both: the group's around the field and the control's around
  the text. Their top and bottom edges overlap, so the second shows as two
  upright lines inside the field, beside the prefix and the action. Normal
  colors show only the group's, and the check fails if a control draws its own
  there. The doubled ring stays open (see Open items).
- **New names.** The variable `--nx-field-glyph`, Sodium's name for the glyph
  size a field sets.

## Card

`components/card/card.tsx` keeps Sodium's exports and parts (`Card`,
`CardHeader`, `CardTitle` with `asChild`, `CardDescription`, `CardAction`,
`CardContent` with `padding` `default` or `none`, `CardFooter`, `CardMeta`,
`CardRow`). `variant` is `frame` (`container` fill) or `panel` (`muted` fill),
both with a 1px `border-default` edge, the 14px panel radius and no shadow.

- **Where the padding lives.** The recipe gives a 20px padding and a 16px row
  gap, and a media slot that runs edge to edge. The card therefore has no
  padding of its own. `CardContent` takes 20px padding and a 16px gap. The
  header has no block padding, so its height is its text. Its block margins and
  its 20px inline padding give it the inset. The inline inset is padding, not
  margin, so the action's pull (below) stays inside the header's box. With a
  margin inset the action sits 10px outside the header, which the lab's layout
  check fails. A body that follows a header starts 16px below it.
  `padding="none"` removes the padding and the gap, as in Sodium.
- **After a header.** A header has no bottom margin unless it comes last, so a
  footer straight after it drew its line flush against the header's text, 0px
  below, and edge-to-edge content started there too. A footer or `padding="none"`
  content straight after a header now starts 20px (`--nx-card-padding`) below
  it, as the card's edge does below a header that comes last. In the gallery's
  learning step, the rows start 20px under the description. `HeaderThenFooter`
  and `MetaAndRows` measure 20px.
- **Header height.** A title-only header is the title's 26px line (52px at 200%
  text). A description adds the 8px gap and its own 24px line, 58px in all
  (108px at 200%), because the description takes a full row.
- **First-line alignment.** The recipe places the title and its actions in the
  header and gives no alignment. The header aligns its items to the start.
  `CardAction` takes negative block margins of half the difference between a
  title line (`--nx-typography-line-height-title`) and a small control
  (`max(--nx-control-height-sm, 1lh + 16px)`). A row of small controls then
  takes one title line, so a 40px control centers on the title's first line and
  reaches 7px past it above and below without pushing the next row down. A meta
  in the header pads its line to one title line, so it centers there too. A
  wrapped title keeps its action beside the first line, not between lines, at
  100% and 200% text (`LongTitleWithAction`).
- **A taller action grows the header.** A `CardAction` fixed at one title line
  would let a default-size action reach 3px into the description, and an action
  that wraps to two rows spill both ways. So its height is its content's. A
  taller action keeps the small control's top and grows the header by what it
  adds. Below 30rem it takes its own row with no negative margins.
  `TallHeaderActionGrows` checks a default-size action and a two-row action at
  100% and 200% text: no control meets the title, the description or the card's
  edge. `HeaderHeight` holds. Skills: emil-component-design,
  emil-interaction-details.
- **Variant jobs.** The `variant` prop's description gives `frame` and `panel`
  each a job and says when not to use it. `styles.test.ts` checks both have a
  line. Skill: emil-design-system-review. Parity: Ledger `38e4c062`.
- **Title to description.** A description starts 8px (`--nx-spacing-2`, the
  header's row gap) under the title's last line, with or without an action and
  after a wrapped title. Without the gap it sits 7px under a title beside an
  action and 0px under one without. 8px keeps it clear of a centered 40px
  action, which reaches 7px below a one-line title (6px at 200% text).
  `TitleToDescriptionGap` measures all three.
- **Container query.** The card is a size container (`nx:@container`), because
  the recipe's 480px rule is about the card's width. Below 30rem the title takes
  a full row, so the action wraps under it, 8px down, and aligns to the start.
  There the action takes its own height and centers with a meta beside it. The
  breakpoint is in rem, so it does not move with the text size preference.
- **Media is composed.** There is no `CardMedia` part. A 16:9 element
  (`--nx-media-ratio`) sits in a `CardContent padding="none"` above the body.
  Sodium's divider between two content blocks stays, but only between two padded
  bodies, so none shows under media.
- **The card does not clip.** Overflow hidden would cut the focus outline of a
  control flush to the card's edge, such as a button in `padding="none"`
  content. Edge-to-edge content rounds its own corners instead: when it is the
  card's first or last child it takes the card's radius less the 1px edge, and
  passes it to its first and last child, so a media slot's top corners sit
  inside the card's. `EdgeFocusNotClipped` proves the outline shows.
- **Title flex basis only in the header.** The title takes `flex: 1 1 12ch` so
  it shares the header row with an action and wraps it below 480px. On the title
  everywhere, that basis would make a title in a content column, as in the
  recipe's media card (category, title, metadata), 12ch tall: 168px for one 26px
  line in the gallery's media cards. So the basis, and its full-row basis below
  480px, apply only when the title is a direct child of the header.
  `TitleInContentHugsItsText` pins a one-line title at 26px with the 16px gap on
  each side. Found while building the proving screen. The layout check does not
  measure heights.
- **Titles wrap and balance.** Sodium truncates a long title. As Button labels
  wrap in Current, so do titles. They wrap with `text-wrap: balance`, so the
  lines come out about even rather than a full line and a short one.
  `LongTitleWithAction` asserts the shortest line is at least 60% of the
  longest.
- **Action inset.** The action pulls its end by
  `(small control height - small icon size) / 2` (12px), so a small icon
  action's 16px glyph, not its button, ends on the 20px text inset, as the
  Dialog's close glyph does on its 24px inset. Sodium's pull used the 20px icon
  size (10px), which left the glyph 22px in. `WithAction` measures 20px. The
  pull is sized for the 40px control, so at 200% text the larger button lands
  its glyph further in.
- **Rows and footer.** Rows and the footer take the 20px card inset. Row
  dividers use `border-default`, since Current has no hairline color. The
  footer's meta pushes the actions to the end, as in Sodium.
- **Type.** Title `--nx-typography-font-title`, description the body font in
  `muted-foreground`, meta `--nx-typography-font-caption`. Sodium's mono header
  type is gone.
- **No click state.** Card has no hover, pressed or focus paint. `NoClickState`
  hovers and clicks it and finds nothing changed.
- **Focused title.** A page may move focus to a title, as the lab's Course menu
  does with `tabIndex={-1}`. Unstyled, such a title draws the browser's default
  ring, `auto 1px`, and the lab's focus sweep never reaches it, since it is not
  in the Tab order. The title's classes apply `focus-outline` on
  `:focus-visible`, so it draws the system's outline: 2px solid `focus-default`
  at the 2px offset, as `button-base` does. It sits in the title's classes, as
  the Dialog body's sits in the body's. The lab cannot pass it: the appearance
  lint rejects an outline class on a component's child. `FocusedTitleOutline`
  moves focus to a title from the real keyboard, and Lab/Screen
  `CourseNavigation` chooses a course from the Course menu by keyboard, and both
  read the outline. Skills: emil-touch-and-accessibility, emil-ui-polish.
- **Name.** `--nx-media-ratio` is the recipe's media ratio, listed under token
  names.

## Dialog

`components/dialog/dialog.tsx` keeps Sodium's exports, parts, props, data
attributes and behavior: the Radix primitives, the scoped portal, the generated
header and body, `showCloseButton` and the `meta` slots on the header and
footer. `close-icon.tsx` and `overlay-layout.ts` are Sodium's, unchanged. The
classes change, and so do six behaviors: the body's tab stop, a composing
Escape, an inert closing panel, an exit that starts where the entry stopped, the
panel's top anchor and a scroll area for a full panel.

- **Sizes.** `size` is `sm`, `default` or `lg`, 400, 560 and 720px
  (`--nx-overlay-width-*`). The width is
  `min(<size>, 100% - 2 * --nx-overlay-gutter)`, so a narrow page keeps 16px
  clear at each side. Sodium sets the same result as a full width and a
  max-width per size. `WidthsAndGutters` measures each size at a 1440px viewport
  and the 16px gutters at 390px.
- **Height cap.** `--nx-overlay-max-height`, `calc(100svh - 64px)`, as in
  Sodium. While the header and footer fit, only the body scrolls, so the
  header, close action and footer stay at the panel's edges.
  `HeaderAndFooterFixedWhenTheyFit` scrolls a body taller than the cap and finds
  nothing else moved.
- **Panel scroll.** The recipe asks for 320px, 200% text and long lesson
  titles, and does not say what scrolls when the header and footer fill the
  panel. At 320×640 with 200% text, lesson 3's 90-character title made the goal
  Dialog's header 596px tall in a 576px panel. Save, Cancel and the discard
  choice sat below the viewport, and even the default lesson's footer ended 14px
  past the panel. A `dialog-scroll` element now fills the panel and holds the
  header, body and footer. While they fit it has nothing to scroll. When the
  header and footer leave the body no room, it scrolls all three, so every
  action stays reachable. The body then keeps only its 48px of padding and
  scrolls inside it (see Open items). This matches Carbon `f4084ad3`, element
  name included. The scroll area clips at its edges, and the close action's
  outline and hit area stay inside them at 100% and 200% text. On a system
  with classic scrollbars, the area's scrollbar runs square into the panel's
  rounded corners while it scrolls, as Carbon's does. A radius on the area
  clips its content but not its scrollbar in Chromium, so none is set.
  `NarrowLargeTextReachesFooter` scrolls and tabs to each footer action at
  320×640 with 200% text. `CloseButtonFocus` and `HeaderFitsNarrowLargeText`
  hold the close action inside the area, and the lab check's reach run presses
  Save, Cancel, Keep editing and Discard (see Lab, "Dialog fit").
- **Why a child scrolls, not the panel.** The panel draws the nested-dialog dim
  as an `::after` layer over its 1px border. A scrolling panel would clip that
  layer at its padding box and scroll it away with the content. So the panel
  clips nothing, and its one child scrolls. `NestedDialogDimsParent` checks that
  the panel's `overflow` is `visible`, that the dim starts 1px outside it and
  that the scroll area is the panel's child.
- **Placement.** The recipe gives widths, gutters and a height cap, and no
  vertical position. Sodium centers the panel, so content that grows moves what
  sits above it: the failed-save alert moves the focused goal field up 44px at
  1280×800 and 56px at 390×844, and at 390 a retry tap on Save's old spot lands
  on Cancel. Current's panel top sits at `--nx-overlay-top`, `max(32px, 16svh)`,
  and a `translate` of `min(0px, (100svh - 100%) / 2 - --nx-overlay-top)` lifts
  a panel too tall for that to where centering puts it, never lower. 16svh is
  invented, the value Carbon chose, and 32px is half the height cap's 64px, so
  every panel keeps 32px below it. Growth moves only what is below the field,
  and Save moves off its old spot without reaching Cancel. Near the cap a
  growing panel must move, and it moves no further than centering would, half
  its growth. Carbon's anchor, pushed up one for one at the bottom margin, moves
  its full growth there: 73px against 37px at 390×844 with 200% text. The cost:
  every panel shorter than 68svh opens higher than centered. At 1280×800 the
  default goal Dialog's top sits at 128px, where centering puts it at about
  250px. `TopAnchorsShortPanels` measures a short and a capped panel at 1280×800
  and 390×844. Lab/Screen `GoalFieldHoldsStill` holds the field within 1px at
  both and keeps Save's old center off Cancel, and `GoalFieldNearHeightCap`
  checks the half-growth bound at 200% text. The lab check measures every open
  dialog's top and bottom. Skills: emil-fix-layout-shift, emil-interrupt-ui,
  emil-ui-review. The never-lower clamp is Current's choice.
- **Panel edge.** The recipe gives the panel a fill, a radius and a shadow, and
  no edge. In dark mode the black shadow barely shows, and the `popover` fill
  stands only 1.33:1 against the page under the dark scrim. The panel takes a
  1px `border-default` line in both modes, as Card does. In dark mode the line
  stands 2.69:1 against the dimmed page and 2.03:1 against the panel. In light
  mode it is lighter than the dimmed page (2.06:1) and 1.39:1 against the white
  panel, so it reads as part of the panel and the shadow keeps setting the edge.
  One rule covers both modes and forced colors. A dark-only line would need a
  mode selector in the component or a new token. Ratios are WCAG 2. The grays
  and scrims are fixed, so they hold for every brand.
- **Header.** The header has the recipe's 24px padding (`--nx-overlay-padding`)
  and no line under it, since the recipe separates only the footer. It is a grid
  of three columns: the title, the meta and the close action. The title takes
  the free width, and the meta and close action follow it in row 1. The title is
  `--nx-typography-font-title` (20/26px, 600) in `foreground`. The description
  is body type and the meta caption type, both in `muted-foreground`, as on
  Card.
- **First-line alignment.** The recipe gives no alignment for the header. Row 1
  is at least one title line (`--nx-typography-line-height-title`), and the
  header aligns its items to the start. The title starts in row 1 and runs on
  through row 2. The close action sits at row 1's top with negative block
  margins of half the difference between a title line and its own height, as
  Card's action does, so it centers on the title's first line, also when the
  title wraps and at 200% text, and reaches 7px past the line, into the header's
  padding, without pushing anything down. The meta pads its line to one title
  line, so it centers there too. Without the negative margins the 40px close
  would set row 1's height and center the title in it, and a wrapped title would
  leave the close between its lines. `LongTitleWraps` checks the close's center
  against the first line at 100% and 200% text.
- **Long header meta.** With row 1 a fixed title line, the meta's column takes
  its full one-line width before the title's: in a 560px panel a 62-character
  meta leaves the title and the description 16px wide. So the title's column
  keeps at least 12ch of the header's type (about 131px), and the meta wraps in
  what is left. 12ch is Card's title basis, read here in the header's body type,
  because the grid's columns resolve it. In a narrow header the floor gives way
  to the close action's column: it is
  `min(12ch, 100% - 12px - the close action's width)`. A plain 12ch floor pushes
  the close action out of a 288px panel at 200% text, which the lab's layout
  check fails at 320 and 390px. Row 1 grows with a taller meta, and the close
  action stays on the title's first line. The 12px gaps are the meta's and the
  close action's start margins, so a column with nothing in it takes no width.
  The description spans all three columns, 8px under the title or the meta,
  whichever ends lower, not only the title's column. `LongHeaderMeta` measures
  each at 1440px, and `HeaderFitsNarrowLargeText` fits the header at 320px with
  200% text. Skills: emil-component-design, emil-interaction-details.
- **Title to description.** A description takes row 3, 8px (`--nx-spacing-2`)
  under the title's last line, with or without the close action and after a
  wrapped title. Without the gap it sits 7px under a title beside the close and
  0px under one without. The gap matches Card's. `TitleToDescriptionGap`
  measures all three.
- **Header meta below 480px.** Sodium's grid sizes the meta and close columns
  before the title's, so at 200% text a meta in row 1 leaves the title a few
  characters wide at 390px and 0px wide at 320px, which the lab's layout check
  fails. Below a 30rem (480px) panel the meta drops to row 4, under the
  description, across the header, in reading order, as the footer stacks at the
  same width. The title then keeps the row beside the close action.
  `HeaderMetaBelow480` measures both sides of the breakpoint.
- **Long titles.** The title wraps, as Card's does, with balanced lines, and
  keeps its full text as the accessible name. Sodium truncates it.
  `LongTitleWraps` checks a two-line title whose shorter line is at least 60% of
  the longer, with the close action still at the end of the first row.
- **Header to body.** The recipe gives the header and the body 24px padding
  each, and both keep it, so 48px separates the header's last line from the
  body's first. A rule on a body that directly follows the header could close
  that to 24px, but a form wrapped around the body and footer, as
  `EscapeDoesNotSubmit` composes one, breaks the adjacency.
- **Close placement.** The recipe names a close control and no place. Dialog
  renders Sodium's ghost `icon-sm` Button in the header's first row, at its end,
  centered on the title's first line: 40px square with a 16px glyph and
  `hit-area`'s 44px target, named "Close". A relative `inset-inline-end` of
  -12px puts the glyph, not the button, on the 24px inset, as in Sodium. Card
  pulls its actions with a negative margin, but in a grid that shrinks the
  column. Alone in a header the close action keeps the end of the row. In
  right-to-left text it moves to the left.
- **Body.** 24px padding and 24px scroll padding, so a field scrolled into view
  keeps clear of the edges. The recipe gives no gap between body parts, so the
  body uses 16px (`--nx-spacing-4`), the Card's row gap. It draws its focus
  outline 2px inside its edge, because it scrolls and clips. The `focus-inset`
  utility in `dialog.css` holds that offset, and the body's classes apply it on
  `:focus-visible`, as CardTitle's classes apply `focus-outline` (see Styles,
  "Focus outline").
- **Body tab stop.** Sodium's body takes `tabIndex={0}` always, so Tab stops on
  an unnamed region and draws a ring around the whole body even when nothing
  scrolls, as in the goal Dialog. Current's body is a tab stop only while its
  content overflows, so keyboard users can still scroll it. A ref callback sets
  `tabindex="0"` while `scrollHeight` exceeds `clientHeight` and removes it
  otherwise. A `ResizeObserver` on the body and each child repeats that when one
  resizes, and a `MutationObserver` on the body's subtree when content is added,
  removed or edited. Rows added while the body keeps its size, as at the height
  cap, change the stop too. A focused body keeps its stop until it blurs, so
  focus never falls out of the trap. The cleanup disconnects both observers and
  the blur listener, and a caller's `ref` still reaches the body.
  `ScrollableContent` tabs to an overflowing body and checks its outline.
  `FocusTrapAndReturn` tabs Close, the field, then Done.
  `BodyTabStopFollowsContent` adds and removes rows in a fixed-height body,
  `FocusedBodyKeepsItsStop` shrinks the content under a focused body, and
  `ComposedSlotsAndNativeProps` checks the caller's ref. Skills:
  emil-component-design, emil-interaction-details. Parity: Ledger `4d83bc48` and
  `cbbebded`.
- **Footer.** 24px padding, a 1px `border-default` top line and 8px
  (`--nx-control-gap`) between its parts. The meta sits at the start and the
  actions at the end. `DialogFooter` sets no Button size, so footer actions take
  Button's default 48px. Sodium's stories pass `size="sm"` for its spec's 26px
  actions, and Current's recipe gives none.
- **Footer meta line.** The meta keeps one caption line (`min-height: 1lh`) even
  while empty. As a 0px row in a stacked footer, an empty meta lets "Saving your
  goal…" move Save 10px down the moment it is pressed at 390px, and back up when
  a failed save clears it. With the line kept, the status fills a line that is
  already there. In a row footer the 48px actions set the row's height, so
  nothing changes. `FooterMetaHoldsActions` fills the meta of a 400px panel, and
  Lab/Screen `GoalFieldHoldsStill` presses Save at 390px. Skills:
  emil-fix-layout-shift, emil-touch-and-accessibility.
- **Footer below 480px.** The panel is a size container (`nx:@container`). Below
  a `30rem` container width the footer becomes a column and stretches its parts
  to full width, in document order, so the visual, reading and Tab orders match.
  Lime reverses the stacked order and uses a viewport query. The query reads the
  panel's inner width, its width less the two 1px edges, so a panel 480 or 481px
  wide stacks too. The breakpoint is in rem, as Card's is, so the text size
  preference does not move it. At the 390px reference every size stacks. At
  1440px only `sm` does. `FooterStacksBelow480` checks both.
- **Motion.** The panel uses `dialog-presence`: it fades in as it rises 4px over
  200ms on the recipe's curve, and its exit reverses that over the same 200ms.
  Sodium's exit is faster. The scrim fades with `scrim-presence`. Both are
  transitions, so closing a dialog partway into its entry starts the exit from
  the opacity it has reached. The reduced-motion preference makes both instant
  (see "Dialog motion" and "Closing during the entry" under Styles).
  `RiseAndFade`, `ClosingMidEntryTurnsAround` and `DialogPreferences` check
  them.
- **Handoff and nested stack.** Sodium's rules and its stories
  `DialogHandoffKeepsScrim`, `NestedStackClosesTogether` and
  `NestedDialogDimsParent`, unchanged but for the timing. The dim layer takes
  the 18px radius. Sodium's limits on closing panels hold with a 200ms window in
  place of its 120ms: closing a new dialog within 200ms of a handoff looks like
  a stack closing together, and closing only a parent is not supported.
- **A press on the scrim keeps focus.** A dialog that refuses to close, as the
  goal Dialog does while its discard question shows, keeps its scrim showing.
  Unguarded, the press still moves focus to the page body, out of the panel: the
  mousedown's default focus change runs even though Radix stays open. Found
  while proving the discard question's scrim. `DialogOverlay` cancels the
  mousedown's default, so a press on the scrim never moves focus. A dialog that
  does close still returns focus to its trigger. A caller's `onMouseDown` still
  runs. `ScrimPressKeepsFocus` presses the scrim of a dialog that refuses to
  close and finds focus still on its field, and Lab/Screen `DiscardUnsavedGoal`
  finds it on Keep editing. Skills: emil-interrupt-ui,
  emil-touch-and-accessibility.
- **Dismissal never submits.** Escape, the close action, a `DialogClose` Cancel
  and the scrim close the dialog without submitting a form inside it, because
  Button defaults to `type="button"` and Radix submits nothing.
  `EscapeDoesNotSubmit` checks all four, and that Enter in the field does
  submit. The recipe's explicit discard decision for unsaved edits is the
  caller's to compose, as `NestedStackClosesTogether` does. Neither a click nor
  a key during the exit reaches the panel (see Styles, "A closing panel takes no
  input").
- **A composing Escape.** Radix dismisses on any Escape keydown. An Escape that
  only cancels an input method's composition in the goal field would open
  "Discard your goal?". `DialogContent` wraps `onEscapeKeyDown`: when the event
  is composing (`isComposing`, or keyCode 229) it prevents the default, so Radix
  does not dismiss, and does not call the caller's handler. Otherwise the
  caller's handler runs. `ComposingEscapeKeepsDialog` dispatches both forms,
  then a plain Escape that still closes. Lab/Screen `ComposingEscapeKeepsGoal`
  checks no discard question shows. The events are synthetic. A real IME is not
  checked (see Open items). Skill: emil-interaction-details.
- **Scope stories.** The six Dialog stories from the scope stories live here
  with Current's values: 200% text is 32px and the title 40px, a nested scope
  returns to 16px, the dim layer takes 200ms and the close action's color change
  160ms.
- **Viewport in stories.** `WidthsAndGutters` and `FooterStacksBelow480` resize
  the test frame with Vitest's `page.viewport` (`atViewportWidth` in
  `.storybook/story-support.ts`) and restore it after, so they run only in the
  test runner (`!dev`, `!autodocs`).

## Lab

`lab/` is Sodium's lab with Current's components: `gallery.tsx` on port 5177,
the proving screen at `?view=screen` (see [Proving flow](#proving-flow)), and
`check-layout.mjs`, run by `pnpm -F ./systems/current layout` after a build. The
gallery header links to the screen, as Sodium's does.

- **Gallery.** Light and dark scopes at `chosenBrand`. Every Button variant at
  every size, labelled with product copy (Save goal, Continue lesson, Start
  course), with start and end icons, disabled, and an idle and a pending Save
  goal side by side. Long labels, including one unbroken word. A row of four
  standalone `icon-sm` actions at the 8px control gap. Every Input variant at
  every size, with placeholder, invalid, disabled and read-only, a long value
  and a composed label, hint and error. An Input beside a Save Button at each
  size, captioned with the size. InputGroup in every variant, every size with a
  `https://` prefix and a Copy action, a mono group with a text prefix and an
  action, invalid, disabled, read-only, a pending action, a long value, the
  textarea states and the invite entry with its error below. Cards with media in
  both variants, a plain learning step and a long title. Dialogs at every size,
  without a close action, with a long title, a scrolling body and header and
  footer meta.
- **State values.** An invalid, disabled or read-only field holds a value that
  reads as content in that state: a goal too short to keep ("Run"), a goal
  ("Morning practice") or a course name ("Reading rhythm"). The state's name as
  the value ("Needs a correction", "Unavailable", "Read only") reads as a label,
  not as text someone typed. The aria-labels still name the state. Skill:
  emil-unslop-design.
- **Media stand-ins.** The recipe asks for a real image slot, or a placeholder
  with an art-direction note, not a colored box. The gallery's two stand-ins
  hold a centered note, "Course art, 16:9", in caption type and `foreground` on
  the pressed wash (`background-active`), a pair the contrast check already
  measures as body. The wash differs from both card fills in both modes. The
  secondary fill, the same as a panel Card's, would hide the panel's 16:9 slot.
  Skill: emil-unslop-design.
- **Text size.** One "200% text" toggle sets the UI and the code text sizes
  together (16 or 32px), so a mono field grows with the rest. Sodium's sets only
  the UI size. Pressed, it is outlined, and ghost when not, as a chosen lesson
  is (see Proving flow). It is one toggle whose `aria-pressed` flips on every
  press. A pair of 100% and 200% options, where the pressed one stays pressed
  when pressed again, announces a toggle state that a press does not match.
- **Size cells and pending twins.** Without an Input beside a Button of the same
  size, and an idle twin beside each pending Button, neither the shared 40, 48
  and 56px heights nor the pending Button's steady width can be judged by eye.
  Each size has a cell with an Input and a Button, and each variant an idle and
  a pending Save goal. The check measures both (see "No silent passes"). Skill:
  emil-kitchen-sink.
- **Pages.** The check reads a list of pages: the gallery and the screen. Each
  of the ten runs (320×640, 390×844, 768×1024, 1280×800 and 1440×900, at 100%
  and 200% text) checks both, so each prints one PASS line with each page's
  counts. The gallery's light and dark scopes render side by side. The screen is
  checked in light, then its one Dark toggle is pressed and it is checked again.
  The check fails if the scope does not follow the toggle or the toggle does not
  read pressed. The floor's 1280px width stays beside the recipe's four. Two
  more runs, at 320×640 and 390×844 with 200% text, block the DM Sans files (see
  Fallback layout).
- **Dialogs per page.** The gallery's dialogs are the buttons named "Open …
  dialog". The screen's are its visible `[data-screen-dialog]` triggers, as in
  Sodium: the Course menu below 768px and each course's Set learning goal. Each
  is opened in each mode.
- **Navigation.** In each screen mode, from 768px the
  `nav[aria-label="Course navigation"]` sidebar must be visible and the Course
  menu button hidden. Below 768px the sidebar must be hidden and a visible
  button named "Course menu" must exist.
- **Rules kept from Sodium.** Horizontal page scroll, a `[data-slot]` element
  whose content is wider than its box, a box outside the viewport or its parent
  `[data-slot]` box, and a text field narrower than six of its characters (6
  times its font size, never under 96px, as the InputGroup input's basis), with
  every dialog open in turn. Sodium's ellipsis exemption is gone: Current wraps
  labels and titles and truncates nothing. Sodium skips every element 0px wide
  as if it were inline, which hides a Dialog title squeezed to 0px. The check
  skips only inline elements and elements with no box, so a squeezed part or
  field fails. A page error, a failed request or an HTTP status of 400 or more
  also fails the run, as in Sodium.
- **Dialog placement.** Every open dialog's top must sit within 1px of the
  higher of two places: the anchor, 32px or 16% of the viewport height,
  whichever is more, and the top that centering gives it. Its bottom must sit at
  least 32px above the viewport's bottom. It replaces Sodium's
  taller-than-the-viewport rule, which it includes. Skills:
  emil-fix-layout-shift, emil-ui-review (see Dialog, "Placement").
- **Dialog fit.** An open dialog must fit the viewport, and each of its parts
  that does not scroll must hold its children: a child that ends below the
  part's bottom or starts above its top fails. A part that scrolls is exempt,
  since scrolling reaches what it holds. Before the Dialog's scroll area, the
  rule failed 12 dialogs at 320×640 with 200% text, the goal Dialog among them,
  and the long-title dialog at 390×844, each on a header or footer outside the
  panel. A reach run then opens the
  screen's goal Dialog at 320×640 with 200% text and lesson 3's 90-character
  title. Save and Cancel, and after an edit and Escape, Keep editing and
  Discard, must each scroll into view inside the panel and take a press at
  their center. It fails when the description is under 90 characters, so a
  shorter title cannot pass it. Before the scroll area, it reached none of the
  four.
- **Hit areas.** Every standalone `icon-sm` Button (not an action inside a
  field) must draw an absolute `::after` of at least 44px square. Its box grown
  to 44×44 around its center must not overlap any other control in its row,
  grown the same way when that control is an `icon-sm` Button too. The invisible
  targets are hidden while the overflow rule measures, so they do not count as
  content.
- **Rendered classes.** Each run collects every `nx:` class on the page and in
  every open dialog, and fails on one with no style rule that names it in the
  built CSS, nested rules and `@layer`, `@media` and `@container` blocks
  included. `nx:group/…` and `nx:peer/…` markers emit nothing and are skipped.
- **Media slots.** Every rendered `[data-lab-media]` slot, the gallery's two
  stand-ins and the screen's art and unavailable-image slots, must paint a
  background unlike its Card's. It must also hold visible text or a rendered,
  named image: an `<img>` with alt text, or a `role=img` element with an
  `aria-label`. So no slot is a blank box. A stand-in in the secondary fill
  fails in a panel Card in both modes, and a stand-in with no note fails at
  every width. The lab's art is named SVG, and real course art would be an
  `<img>`, so the rule takes both. Before the runs, four probe slots, copies of
  the gallery's first slot with no text, prove it: an `<img>` with alt text and
  a named `role=img` pass, and an `<img>` with an empty alt and an empty slot
  fail. With the rule reading only `role=img`, the probe fails on the `<img>`
  with alt text.
- **Fallback layout.** The recipe asks to inspect the fallback layout. Two runs
  abort every `.woff2` request, at 320×640 and 390×844 with 200% text, the
  narrowest layouts, so both pages render in the `system-ui` fallback. They
  apply every rule above to both pages and every dialog. A run fails unless each
  DM Sans face it used failed to load, and none loaded. Both pass: no overflow,
  squeezed field, misplaced box or overlapping hit area in either page or any
  dialog, with 2 DM Sans faces blocked on each page.
- **Glyph coverage.** The recipe asks to verify glyph coverage. The check
  collects the text of both pages and every dialog, the value and placeholder of
  every field there, which a page's text leaves out, and the goal Dialog's text
  in each state a save renders: saving, failed, and the discard question. It
  renders each character at 400 and 600 in the sans family. Chromium names the
  fonts that drew each one (CDP `CSS.getPlatformFontsForNode`), and any font but
  DM Sans fails. A canary, Ж, must fall back at both weights, so a probe that
  cannot see a missing glyph fails. It also fails if it reads no field text or
  renders no save state. A hand-kept list of punctuation in place of the field
  text and the save states would let a new placeholder or state message carry an
  unchecked glyph. DM Sans draws all 71 characters at both weights: 63 from the
  gallery and its 14 dialogs, 4 more from the screen and its 2, 1 more from 108
  field values and placeholders, and 3 more from 3 save states. Dashes and
  quotes that no rendered text uses are not checked. Skills: emil-prep-for-prod,
  emil-break-ui. Each character sits on its own line, because an fl or fi
  ligature across two inline spans hides the second letter's font. A canvas
  width probe cannot tell the fonts apart: Chromium's fallbacks for Ж measure
  the same behind three generic families, which the canary catches.
- **Focus sweep.** Once per page, viewport and mode at 100% text, in normal and
  in emulated forced colors, the check tabs through the page, then opens each
  dialog from the keyboard and tabs through it. The gallery runs at 1280×800,
  and the screen at 1280×800 and 390×844. At 1280 the screen's Course menu is
  hidden, so only the 390 sweep opens the Courses Dialog. Every dialog must take
  at least one stop, and the 390 sweep fails unless it finds stops in the dialog
  named Courses, so the two goal dialogs cannot stand in for it. With the Course
  menu's `data-screen-dialog` removed, the sweep fails at 390 in all four mode
  and color runs. Skills: emil-touch-and-accessibility, emil-prep-for-prod. On
  the screen, pressing a mode toggle focuses it, so a click on the page's top
  corner returns focus to the start before the sweep. Every stop, or its
  InputGroup, needs a drawn 2px solid outline at a 2px offset. A text control in
  an InputGroup needs the group's outline, whatever it draws itself, which is
  stricter than the element-or-group rule. The Dialog body is the one named
  exception: its outline sits 2px inside its scrolling edge. For grouped text
  controls the check prints how many draw the group's outline, how many draw
  their own and how many show both. It fails when a control draws its own in
  normal colors (see InputGroup, "Forced colors"). With the group's outline
  removed under forced colors only, the sweep fails on all 32 grouped stops. One
  forced-colors line covers both pages, with a line per page, mode and color
  setting.
- **Size pairs.** In each size cell the Input and the Button must be the same
  height, and in each twin pair the pending Button as wide as the idle one, at
  every width and text size.
- **Toggles.** After the runs, each lab toggle (the gallery's 200% text, the
  screen's Dark and 200% text) is pressed twice from off. Each press must flip
  its `aria-pressed` and its scope: the dark scope, or a text scale of 2. The
  Screen story `ScreenToggles` checks the screen's two as well.
- **Gallery imports.** Before any run, the check reads the folders in
  `components/` and fails unless `gallery.tsx` imports each one's component
  file, or when it finds no folder. It prints "PASS gallery imports 5 of 5
  components". Skills: emil-kitchen-sink, emil-design-system-review. Parity:
  Carbon `8b911bb1`.
- **No silent passes.** Each run prints, per page, how many elements, fields,
  dialogs, classes, hit-area targets and media slots it checked, the gallery's
  hit-area pairs, size cells and pending twins, and the screen's navigation
  checks. Each page declares the counts it must have. The gallery fails on 0
  elements, fields, dialogs, dialog parts, classes, hit-area targets, hit-area
  pairs, media slots, size cells or pending twins. The screen fails on 0
  elements, fields, dialogs, dialog parts, classes, hit-area targets, navigation
  checks or media slots. The toggle step fails on 0 presses, and the reach run
  on 0 buttons reached. A fallback run also fails on 0 blocked font
  faces, the media probe on 0 probe slots, and the glyph probe on 0 characters,
  field texts or save states, or a canary that does not fall back. The screen
  has no standalone compact icon action outside a dialog, and a dialog's close
  action has no control beside it, so a pair count there would read "0 hit-area
  pairs", like a silent pass. The screen counts and requires its hit-area
  targets instead, each open dialog's close action (6 at the widths with a
  Course menu, 4 above), and only the gallery counts pairs. Skill:
  emil-ui-review. The focus sweep fails on a page with no stops or no dialogs,
  and the gallery also on no grouped fields. A missing build fails.
- **Shared files.** Two files hold code that several files share.
  `.storybook/story-support.ts` holds the stories' test helpers, such as
  `settled`, `holdExit`, `atViewportWidth`, `textLines`, `scopeColor` and
  `realInput`. It imports `storybook/test`, so only stories import it, and the
  lab never does. `lab/field-error.tsx` holds the field error's alert glyph and
  classes, for the gallery, the screen's failed-save alert and the Input and
  InputGroup stories. Sodium has neither. Each story file keeps its own
  `testOnlyTags` list, because Storybook reads a story's tags from its own file
  and rejects an imported list. The style checks scan both files for system
  names, referenced variables and `nx:` classes. Skill: emil-design-eng.

## Proving flow

`lab/screen.tsx` is the recipe's proving screen, a test fixture rather than a
product screen. It exports `CourseOverview({ courses, saveGoal })`, which the
stories in `lab/Screen.stories.tsx` render, and `Screen`, the lab page at
`?view=screen`: a "Screen options" group with Dark and 200% text toggles around
one `SystemScope`, the fixture, and a lab save that fails its first call and
succeeds after, each 900ms later. `lab/course-fixture.ts` holds
`enrolledCourses`, `completedCourse`, `screenCourses` and `noCourses`. The
screen shows `screenCourses`, the two enrolled courses and the completed one, so
the layout check covers the unavailable image, the 90-character title and the
completed course at every width.

- **Fixture.** "Drawing light and shadow" (Illustration, five lessons, lesson 3
  active) has art. "Reading rhythm" (Music theory, four lessons) has no image
  and a 90-character third lesson title. "Lettering basics" has every lesson
  completed. The recipe names the states, not the content, so the agent wrote
  the courses.
- **Page shell.** A 1120px-wide grid with 16px padding, 24px from 768px. The
  heading "My courses" uses `--nx-typography-font-heading` and its letter
  spacing, balances its lines and breaks long words. The shell is the page-shell
  exception in `.claude/rules/responsive.md`, so it uses the `md` viewport
  breakpoint (48rem).
- **Course list.** The courses fill as many 20rem (320px) columns as fit
  (`repeat(auto-fill, minmax(min(100%, 20rem), 1fr))`), with no query. At 1280
  and 1440px two sit side by side, about 392px wide, and below 664px of list
  width one takes the row. One 806px column on desktop would make each course's
  art 453px tall and show only the first course's next step in a 1440×900
  screen. `NextStepsInFirstScreen` finds both enrolled courses' Continue lesson
  inside the first 900px at 1440px.
- **Navigation.** From 768px a 240px `<nav aria-label="Course navigation">`
  sidebar lists each course as a ghost Button link to its card. Below 768px the
  sidebar is hidden and a secondary "Course menu" Button opens the same links in
  a small Dialog titled "Courses". Choosing a link there closes the Dialog and
  moves focus to that course's title, not back to the menu button, so the reader
  lands where they chose. The title draws the system's focus outline there (see
  Card, "Focused title"). With no courses there is no navigation. The recipe
  asks for navigation at narrow widths and gives no form. The sidebar width and
  the menu are the agent's.
- **Course card.** A frame Card, named by its title (`section` with
  `aria-labelledby`). A 16:9 media slot in `CardContent padding="none"`, then
  category (meta), title (`h2`), metadata ("5 lessons · 65 minutes"), the lesson
  strip and the next action. Category, title and metadata sit in a grid with a
  4px gap, so they read as one block above the strip. A count of one reads in
  the singular, "1 lesson · 1 minute", not "1 lessons · 1 minutes".
  `OneLessonCourse` checks it. Skill: emil-break-ui.
- **No lessons yet.** The recipe names an empty state for no courses, not for a
  course with no lessons. Such a course has no next lesson, and treating it as
  finished would show "Course completed" above an empty radio group. It shows no
  lesson strip and no actions, and a muted "No lessons yet" line in body type
  and `muted-foreground`, the card description's pair. `CourseWithoutLessons`
  checks all three. Skills: emil-break-ui, emil-prep-for-prod.
- **Media.** The media element rounds its top corners from the content's radius
  and clips its drawing with `overflow: clip`, so the art stays inside the
  card's 14px radius. It holds nothing focusable. A course with `image: null`
  shows "Course image unavailable" with a crossed frame icon, centered in the
  same 16:9 box, in `muted-foreground` on `muted`. The placeholder does not
  clip, so its text is never cut. `CourseArtStaysInItsSlot` checks the art slot
  clips, its top corners are 13px (the 14px card radius less its 1px edge), and
  the drawing stays inside it. Skills: emil-ui-review, emil-prep-for-prod.
- **Art direction.** `lab/course-art.tsx` draws two original pictures on a
  160×90 grid. One is a sphere lit by a lamp at the upper left, with its core
  shadow and cast shadow, on ruled paper. The other is a looping pen stroke
  between ruled lines, beside a margin line, over a pencil. Shapes are
  rectangles, circles, ellipses and simple paths, flat with no gradients. Every
  fill and stroke is a scope token through a class, so the art follows the brand
  and the mode: `muted` paper, `border-default` rules, the `primary-*` family
  for the subject, and `primary-foreground` for the pencil tip and the shades.
- **Shading in both modes.** The neutral washes swap their order between modes:
  in light `background-active` (#C4E2EC) is darker than `background-hover`
  (#D7EBF2) and `muted` (#E7F2F6), in dark it is lighter (#355867 over #2B4855
  over #223943). A shadow drawn with them would read as a glow in dark mode. So
  every shade is a color whose order holds in `styles/tokens.css` in both modes:
  the core shadow is `primary-background-active` on `primary-background` (WCAG
  luminance 0.42 under 0.58 in light, 0.47 under 0.62 in dark), and the ground
  band and cast shadow are `primary-foreground`, the action text color that is
  dark in both modes, at 12% and 40% opacity over the paper. Measured
  composites: paper, ground, shadow at 0.87, 0.66 and 0.23 in light, and 0.037,
  0.035 and 0.029 in dark. In dark the ground and shadow are only a little
  darker than the already dark paper, so the shading is faint there but never
  inverted. The rules use `border-default`, which does swap, as lines contrast
  with the paper in either direction.
- **Originality.** No status color is used, as the recipe forbids status colors
  as decoration. Nothing is copied from Goodnotes, Canva, Headspace or any other
  source, and no brand asset is used. Each drawing is `role="img"` with alt text
  from the fixture. Real course art would replace these. The recipe calls course
  imagery an asset requirement.
- **Lesson strip.** An `<ol role="radiogroup" aria-label="Lessons">` sits inside
  its own query container. Each `<li>` is `role="none"`, so the radios belong to
  the group. Below a 30rem (480px) container it is a column, and every lesson
  takes the list's width with its marker at the start, so the chosen edge and
  the hover fill are one width. From 30rem it is a wrapping row, so each lesson
  takes its content's width and a long title or 200% text wraps onto more rows
  instead of breaking every word in a narrow column. Each lesson is a
  default-size Button (48px minimum, so at least 44px) with `role="radio"`,
  holding a 32px marker and the title. The marker grows to one line height when
  text is larger, so the number never spills. The breakpoint is in rem like
  Card's, so it does not move with the text preference.
- **Text beside the marker.** The lesson text keeps at least 6em beside its
  marker. The 6em is a `min-width` with a 0 flex basis, so it counts in the
  control's own width, and a short title such as "Note values" stays beside its
  marker. As a 6em flex basis it would not count there, and at 1280px "Note
  values" would wrap under its marker in a wide control while its siblings sit
  beside theirs. With less than 6em of room the text wraps under the marker and
  takes the control's full width. At 320px with 200% text the text beside the
  marker would have about 144px, narrower than one 32px word, so words such as
  "Completed" would break mid-word. The minimum is in em, so the threshold
  follows the text size. `LessonWordsStayWhole` finds no word on two lines at
  320px with 200% text, and `LessonTextBesideMarker` finds every lesson's text
  beside its marker at 1280px. It finds the two through the lab's own
  `data-lab-lesson-marker` and `data-lab-lesson-text` attributes, not through
  Button's inner parts. Skills: emil-unslop-design, emil-design-eng.
- **Progress.** Each `<li>` carries `data-progress="completed|active|upcoming"`.
  Completed: the marker's number in `success-subtle-foreground` on
  `success-subtle`, and a check with "Completed" under the title. Active: a 2px
  `primary-subtle-foreground` marker ring, "Current" under the title and
  `aria-current="step"` on the control. Upcoming: a 1px `control-border` ring,
  the number and the title only. The status line is caption type in the
  control's text color. An off-screen "Lesson " before the number names each
  control "Lesson 3 Cast shadows Current".
- **Choosing a lesson.** The recipe says choosing a lesson selects it and does
  not say how that shows. The lessons are one choice of many, so they are a
  radio group, as in the APG radio group pattern: each control has
  `aria-checked`, the checked one takes the outline variant and the others are
  ghost. The outline's `control-border` edge stands 3.87:1 on the light card and
  5.12:1 on the dark one, a state indicator past 3:1. The secondary variant's
  well fill and line edge stand only 1.14:1 and 1.39:1, and hover paints a
  darker fill than that chosen fill. With the outline, hover paints a fill and
  the choice an edge. `ChosenLessonDrivesActions` checks that only the checked
  lesson draws the edge, before and after the choice moves. The current lesson
  (the first not completed) is checked at first, so the shown choice is always
  the lesson Continue lesson and the goal act on. The group is one Tab stop, the
  checked lesson (the first lesson when none is checked, as in a completed
  course). Right and Down move to the next lesson and check it, Left and Up to
  the previous one, wrapping at the ends. Space or a click checks the focused
  lesson. Arrow directions do not flip in right-to-left text. Every lesson can
  be chosen, since the recipe rules out inferred locking. `aria-current="step"`
  stays on the active lesson whatever is checked.
- **Next action.** Continue lesson (default Button with an arrow) and Set
  learning goal (secondary). In a card under 30rem (480px) they stack at full
  width, Continue lesson first, as the Dialog footer does. In a wrapped row they
  would leave two ragged buttons. The card is the query container.
  `CardActionsStack` checks the stack at 390px and one row in a 608px card. A
  status region under them shows "Goal saved for lesson <n>" (check icon,
  `success-subtle-foreground` on `success-subtle`, label type) and "Resuming
  lesson <n>: <title>" in body type. The message names the lesson whose goal was
  saved and keeps naming it after the choice moves. A bare "Goal saved" could
  describe a lesson other than the one the card points at.
  `ChosenLessonDrivesActions` saves lesson 4, then chooses lesson 3. Skill:
  emil-forms-and-inputs. The region is always rendered, so its changes are
  announced, and its messages carry their own top margin, so the empty region
  adds no space. A completed course shows "Course completed" in the same success
  style and no actions.
- **Goal Dialog.** Title "Set learning goal", description "For lesson <n>:
  <title>.", a labelled Input ("Learning goal") with a hint, and Cancel and Save
  in a form, so Enter in the field saves. Opening it focuses the field. Save
  shows the pending Button and "Saving your goal…" in a status region in the
  footer meta, outside the button. The status text shows on the arc's beat:
  `show-after-state` holds it at opacity 0 for the state duration, so a fast
  save flashes neither. Skills: emil-interaction-details, emil-choreograph.
  Parity: Carbon `8b911bb1`. The live region's text changes at once. Cancel is
  disabled while saving, and Escape, the close control and the scrim do
  nothing then. The field sets `enterKeyHint="done"`, so a phone keyboard
  labels its Enter key for saving, not for a new line the field cannot take.
  Skills: emil-mobile-native, emil-prep-for-prod. The field is read-only while
  saving. The save sends the text from the moment Save is pressed, so typing
  after that would be lost without a discard question. Read-only keeps focus
  and Enter in the field, and the sent value cannot change under the request.
  Skill: emil-forms-and-inputs. Ledger's and Carbon's screens do the same.
  `ProvingFlow` checks the key hint, checks Cancel is disabled and types while
  saving, presses Escape, the close control and the scrim, and reopens the
  saved goal.
- **Failed save.** The text stays, an alert (alert icon, body type,
  `error-subtle-foreground` on `error-subtle`) reads "Your goal wasn’t saved.
  Check your connection, then select Save again." and is linked to the field
  with `aria-describedby`. The alert renders before focus moves to the field
  (`flushSync`), so the field is described when it is focused. The next Save
  clears it.
- **Discard flow.** With unsaved text, Escape, Cancel, the close control and the
  scrim show "Discard your goal?" with Keep editing (secondary) and Discard
  (destructive) in place of the footer, inside the same Dialog, as a group named
  by the question. Focus moves to Keep editing. Keep editing, or Escape while
  the choice shows, returns to the field with the text intact. The close control
  and the scrim leave the choice showing, with focus still on Keep editing (see
  Dialog, "A press on the scrim keeps focus"). Only Discard closes, and it saves
  nothing. Ordinary dismissal never discards, as the recipe requires. A nested
  confirm Dialog would also work, but a choice inside the Dialog keeps focus in
  one panel.
- **Keep editing never saves.** If the question's footer and the Save footer are
  one element to React, React reuses Keep editing's `<button>` as Save, a submit
  button. A real press runs its activation after React has swapped the footer
  back, so a real click, Enter or Space on Keep editing would submit the form,
  save the goal and close the Dialog. Synthetic events hide it. The two footers
  take distinct keys, so React builds each fresh and never reuses Keep editing's
  button. Found while moving `DiscardUnsavedGoal` to real input. Skill:
  emil-ui-review. `DiscardUnsavedGoal` presses Keep editing by key and by
  pointer in turn and checks the Dialog stays open and nothing saves. It uses
  the real keyboard and pointer throughout, so it runs only in the test runner,
  and checks that React logs no act() warning. A synthetic Escape that swaps in
  the question logs five.
- **Success.** The Dialog closes, focus returns to Set learning goal, and the
  card shows "Goal saved". The saved goal fills the field when the Dialog
  reopens for that lesson.
- **Empty state.** With no courses: a frame Card with the heading "No courses
  yet", one sentence and a "Browse courses" Button, and no strip or navigation.
- **Lab styling.** Lab elements use tokens only: spacing steps, the type roles,
  the radii, border widths, the marker size and media ratio, and color roles.
  The two literal sizes are the shell's 1120px maximum and the 240px sidebar, as
  Sodium's lab uses literal widths. Components get only layout classes
  (`nx:w-full`, `nx:self-start`, `nx:justify-start`). The lab's toggles (Dark,
  200% text) are outlined when pressed and ghost when not, as a chosen lesson
  is: default and secondary differ by only 1.46:1. Each is one toggle whose
  `aria-pressed` flips on every press. A Light and Dark pair would stay pressed
  when pressed again.
- **Contrast.** The screen adds one text pair and three edges to
  `color/pairs.ts` (see Contrast pairs). Every brand passes, and the fixer moves
  no color for them.
- **Storybook.** `.storybook/preview.css` adds `@source '../lab'`, so the
  screen's classes compile in Storybook as they do in the lab build.
- **Stories.** `ProvingFlow` (pointer) and `KeyboardFlow` (real keyboard: Tab,
  the arrow keys in the lesson group, Enter, Space and Escape) record each step
  they reach and assert the full list, so a walk that skips one fails. Both move
  the choice from lesson 3 to lesson 4 and back, so the "lesson chosen" step
  fails if choosing does nothing. `saveGoal` is held by the story and settled by
  hand, so the busy states are asserted while pending, with no timers.
  `ChosenLessonDrivesActions` chooses lesson 4 and finds it in the Dialog
  description, the saved lesson id and the resume message. `LessonGroupKeyboard`
  pins the one Tab stop and the wrapping arrow keys. `DiscardUnsavedGoal`,
  `NoEnrolledCourses`, `UnavailableCourseImage`, `CompletedCourse`,
  `LongLessonTitles` and `LessonStripStacks` cover the recipe's other states,
  and `CourseNavigation` the sidebar and Course menu at 1024 and 390px.
  `LessonWordsStayWhole`, `LessonTextBesideMarker`, `NextStepsInFirstScreen` and
  `CardActionsStack` cover the layout at the reference widths. The strip stories
  size a frame so the course list holds one column, at 400 and 560px strip
  widths: a single course card is at most about 660px in the grid.
  `KeyboardFlow`, `LessonGroupKeyboard`, `CourseNavigation`, the four layout
  stories, `HeldEnterOnTriggers` and `ComposingEscapeKeepsGoal` use Vitest's
  real keyboard or viewport, so they run only in the test runner (`!dev`,
  `!autodocs`). `ScreenToggles` renders the lab page itself.

## Polish rounds

Four rounds apply design-engineering skills to Current. A round audits the
system against its skills, keeps each finding that no project rule, stated
recipe value or color floor rules out, and fixes it with a proof: a story
assertion, a check or a unit test. The skills are guidance. Project rules win,
then the recipe's stated values, then the color floors. Skills are cited by name
only.

### Round 1, foundation

Layout, type, color and depth, against `emil-design-foundations`,
`emil-typography`, `emil-color` and `emil-surfaces`, with `emil-design-eng` as
the lens.

- **Counts.** 40 found, 13 kept and fixed, 27 rejected. Rejected by rule: the
  project rules 5, a value the recipe states 12, the color floors 1. Already
  decided 3, not a defect 6.
- **Back to the recipe.** Three fixes meet recipe text Current had missed: type
  in rem (`emil-typography`, see Token names and Scope), the glyph and
  fallback-layout checks (`emil-typography`, `emil-design-foundations`, see
  Lab), and an icon beside field error text (`emil-design-foundations`,
  `emil-color`, see Input). No color value changed.
- **Chosen lesson outlined** (`emil-color`, `emil-design-foundations`). The
  chosen lesson and the lab's pressed toggles take the outline variant, whose
  edge holds 3:1. The recipe says only that choosing selects. See Proving flow,
  "Choosing a lesson".
- **Lesson text under the marker** (`emil-typography`,
  `emil-design-foundations`). Lesson text keeps 6em beside its marker, or wraps
  under it. See Proving flow, "Text beside the marker".
- **Header first-line alignment** (`emil-design-foundations`, `emil-surfaces`).
  Card and Dialog header actions, the close action and the meta center on the
  title's first line. The recipe gives no alignment. See Card and Dialog,
  "First-line alignment".
- **Title to description** (`emil-typography`, `emil-design-foundations`). An
  8px gap in every Card and Dialog header. The recipe gives none. See Card and
  Dialog, "Title to description".
- **Course list grid** (`emil-design-foundations`). 20rem columns, two to a row
  on desktop. See Proving flow, "Course list".
- **Card actions stack** (`emil-design-foundations`). Below 480px, at full
  width, as the recipe stacks Dialog footer actions. See Proving flow, "Next
  action".
- **Column lessons fill the list** (`emil-design-foundations`). See Proving
  flow, "Lesson strip".
- **Balanced titles** (`emil-typography`). Card and Dialog titles and the lab's
  page headings use `text-wrap: balance`, Baseline widely available since
  November 2026, so it needs no fallback. Button labels and body text keep
  greedy wrapping.
- **Card action pull** (`emil-surfaces`, `emil-design-foundations`). 12px, so a
  small icon action's glyph lands on the text inset. See Card, "Action inset".
- **Gallery media stand-in** (`emil-surfaces`, `emil-color`). The pressed wash,
  so a panel Card's slot shows. See Lab, "Media stand-ins".
- **Questions for the user.** Three rejected findings need a decision, not a
  fix. They are under Open items.

### Round 2, building the interface

Components, forms, motion and the system, against `emil-component-design`,
`emil-forms-and-inputs`, `emil-interaction-details`, `emil-animate`,
`emil-choreograph`, `emil-find-animation-opportunities`,
`emil-remove-animations`, `emil-improve-animations`, `emil-review-animations`,
`emil-design-system-review` and `emil-kitchen-sink`, with `emil-design-eng` as
the lens.

- **Counts.** 40 found. 21 kept: 20 fixed in the round, and one, the goal
  field's jump, moved to round 3. 19 rejected: the project rules 2, a value the
  recipe states 6, already decided 4, not a defect 7. No color changed.
- **Behavior parity.** These change behavior that every system shares, so each
  follows a reference commit in Ledger or Carbon, or is Current's choice.

  | Change                                                                                                                     | Reference                                        | Proof                                                                                                                |
  | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
  | A pending Button is busy, not natively disabled, so it keeps focus                                                         | Ledger `04e1d265`, `925e4709`                    | Button `PendingTransition`, `PendingBlocksImplicitSubmit`, Lab/Screen `KeyboardFlow`                                 |
  | A closing Dialog panel takes no clicks                                                                                     | Ledger `d1128b72`, `26e9b1b2`                    | Dialog `ClosingPanelTakesNoClicks`                                                                                   |
  | The Dialog body is a tab stop only while it overflows                                                                      | Ledger `4d83bc48`, `cbbebded`                    | Dialog `ScrollableContent`, `FocusTrapAndReturn`, `BodyTabStopFollowsContent`, `FocusedBodyKeepsItsStop`             |
  | An InputGroup press focuses the control, an action keeps field focus, and Ctrl or Meta with Enter clicks the submit button | Ledger `64c56a7d`, `cd228378`, `96bdc180`        | InputGroup `AddonFocusesControl`, `AddonControlKeepsItsPress`, `PressKeepsFieldFocus`, `TextareaSubmitsWithModEnter` |
  | Pending holds the label for the state duration before the arc shows, under reduced motion too                              | Ledger `9b655d91`, `3d20478b`                    | Button `PendingHoldsLabelFirst`, `ReducedMotionStopsArc`                                                             |
  | Ctrl or Meta with Enter submits once and skips IME composition                                                             | Ledger `745b8ce7`, Carbon `8b911bb1`             | InputGroup `TextareaSubmitsWithModEnter`                                                                             |
  | The pointer-cursor preference skips pending, aria-busy and aria-disabled buttons and links                                 | Ledger `04e1d265`, `8bd55628`, Carbon `8b911bb1` | Button `PointerPreferenceSkipsBlocked`                                                                               |
  | The lab's Light/Dark and 100%/200% pairs are single Dark and 200% text toggles                                             | Current's choice                                 | Lab/Screen `ScreenToggles`, the layout check's toggle step                                                           |
  | Button ignores a repeated Enter, and fields ignore it for submission                                                       | Current's choice                                 | Button `HeldEnterActivatesOnce`, Input and InputGroup `HeldEnterSubmitsOnce`, Lab/Screen `HeldEnterOnTriggers`       |
  | DialogContent ignores a composing Escape                                                                                   | Current's choice                                 | Dialog `ComposingEscapeKeepsDialog`, Lab/Screen `ComposingEscapeKeepsGoal`                                           |

  Differences from the references: the InputGroup press check also requires the
  interactive element to sit inside the group, because Ledger's bare `closest()`
  finds a Dialog panel's `tabindex="-1"` (see InputGroup, "A press focuses the
  control"). Carbon's reduced motion zeroes delays, so its arc shows at once.
  Current keeps the hold under reduced motion. The screen's saving status fills
  both ways, where Carbon's fills backwards. The result is the same, and the
  step stays listed for the story that seeks it. The pointer-cursor preference
  also skips `aria-busy`, which Carbon's selector does not (see Scope, "Pointer
  cursors").

- **Pending Button keeps focus** (emil-forms-and-inputs,
  emil-interaction-details). See Button, "Pending focus".
- **Closing panel takes no clicks** (emil-interaction-details,
  emil-forms-and-inputs). See Styles.
- **Body tab stop** (emil-component-design, emil-interaction-details). See
  Dialog, "Body tab stop".
- **InputGroup presses and keys** (emil-forms-and-inputs,
  emil-interaction-details). See InputGroup.
- **Pending hold** (emil-interaction-details, emil-animate). See Styles,
  "Pending hold".
- **Pointer cursors** (emil-interaction-details). See Scope.
- **Header rows grow** (emil-component-design, emil-interaction-details). See
  Card, "A taller action grows the header", and Dialog, "Long header meta".
- **Read-only while saving** (emil-forms-and-inputs). See Proving flow, "Goal
  Dialog".
- **Action hover** (emil-interaction-details, emil-design-eng). See InputGroup,
  "Action hover".
- **Lab toggles that flip on every press** (emil-component-design,
  emil-interaction-details). See Lab, "Text size", and Proving flow, "Lab
  styling".
- **A held Enter** (emil-interaction-details, emil-forms-and-inputs). See
  Button, Input and InputGroup.
- **A composing Escape** (emil-interaction-details). See Dialog.
- **Mono editing attributes** (emil-forms-and-inputs). See Input, "Mono
  editing".
- **Saving status on the arc's beat** (emil-interaction-details,
  emil-choreograph). See Proving flow, "Goal Dialog".
- **Goal saved names its lesson** (emil-forms-and-inputs). See Proving flow,
  "Next action".
- **Variant jobs** (emil-design-system-review, emil-component-design). See
  Button and Card, "Variant jobs".
- **Gallery cells and twins** (emil-kitchen-sink). See Lab, "Size cells and
  pending twins".
- **Gallery completeness** (emil-kitchen-sink, emil-design-system-review). See
  Lab, "Gallery imports".
- **Moved to round 3.** The goal field jumps 44 to 56px when the failed-save
  alert grows a centered panel. The fix moves every dialog's open position, so
  round 3 took it (see Dialog, "Placement").

### Round 3, refining and reviewing

Performance, layout shift, touch, phone, interruption and review, against
`emil-performance`, `emil-fix-layout-shift`, `emil-touch-and-accessibility`,
`emil-mobile-native`, `emil-break-ui`, `emil-interrupt-ui`, `emil-ui-polish`,
`emil-ui-review` and `emil-prep-for-prod` (its accessibility, performance,
mobile, forms, states, motion, theming and content lanes), with
`emil-design-eng` as the lens.

- **Counts.** 31 found, 18 kept and fixed, 13 rejected: the project rules 2, a
  value the recipe states 5, already decided 1, not a defect 5. Two parity items
  joined the round, both fixed: the pointer-cursor skip for every target, and
  `font-synthesis: none` on the scope. Proving two claims found two more
  defects, also fixed: a press on the scrim dropped focus out of the panel, and
  a real press on Keep editing saved the goal. No color changed.
- **Behavior parity.** These change behavior that every system shares, so each
  follows a reference commit or is Current's choice.

  | Change                                                                           | Reference                           | Proof                                                                                                           |
  | -------------------------------------------------------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------- |
  | A closing Dialog panel is inert, so keys and clicks do nothing in its exit       | Carbon `f94d1a9e`                   | Dialog `ClosingPanelIgnoresKeys`, `ClosingPanelTakesNoClicks`, Lab/Screen `ClosingGoalIgnoresEnter`             |
  | A Dialog closed during its entry exits from the opacity it has reached           | Carbon `5100d69c`, `8851edcd`       | Dialog `ClosingMidEntryTurnsAround`, `RiseAndFade`                                                              |
  | A Dialog's top sits at `max(32px, 16svh)`, never lower than centering            | Current's choice, Carbon `5100d69c` | Dialog `TopAnchorsShortPanels`, Lab/Screen `GoalFieldHoldsStill` and `GoalFieldNearHeightCap`, the layout check |
  | Field text keeps 16/24px under any text-size preference                          | The recipe's 16px                   | Input `FieldTextFloor` and `FieldFloorAndBrowserFontSize`, InputGroup `FieldTextFloor`                          |
  | A mode switch tweens no control color                                            | Carbon `5100d69c`                   | Button `ModeSwitchRecolorsAtOnce`                                                                               |
  | Buttons and fields take `touch-action: manipulation`                             | Carbon `5100d69c`                   | Button, Input and InputGroup `TapSkipsDoubleTapZoom`                                                            |
  | The scope sets `-webkit-text-size-adjust: 100%`                                  | Carbon `5100d69c`, `8851edcd`       | Scope `TextKeepsItsSizeOnRotation`                                                                              |
  | The pointer-cursor preference skips every disabled, aria-disabled or busy target | Carbon `8c8b0633`                   | Scope `PointerCursorSkipsBusyTargets`                                                                           |
  | The scope sets `font-synthesis: none`                                            | Carbon and Ledger                   | Scope `NoSynthesizedFaces`                                                                                      |

  Differences from the references: Carbon's panel, pushed up one for one at its
  bottom margin, can move its full growth near the height cap. Current's never
  sits lower than centering, so it moves at most half (see Dialog, "Placement").
  Current writes the 32px margin where Carbon derives it from the cap. The field
  floor is `max(16px, …)`, where Carbon's is `max(1rem, …)`, because the recipe
  says at least 16px (see Input, "Field text floor"). The pointer-cursor
  selector is Carbon's, and its story gives plain targets their own blocked
  cursor where Carbon's uses Buttons.

- **Closing panel inert** (emil-interrupt-ui, emil-touch-and-accessibility). See
  Styles, "A closing panel takes no input".
- **Closing during the entry** (emil-interrupt-ui, emil-performance). See
  Styles.
- **Placement** (emil-fix-layout-shift, emil-interrupt-ui, emil-ui-review). See
  Dialog.
- **Footer meta line** (emil-fix-layout-shift, emil-touch-and-accessibility).
  See Dialog.
- **Field text floor** (emil-mobile-native, emil-touch-and-accessibility,
  emil-prep-for-prod). See Input.
- **Mode switch, landscape text and taps** (emil-performance,
  emil-mobile-native, emil-touch-and-accessibility). See Scope and Styles.
- **Input basis** (emil-break-ui, emil-ui-polish). See InputGroup.
- **Focused title** (emil-touch-and-accessibility, emil-ui-polish). See Card.
- **Enter key hint, counts and a course with no lessons** (emil-mobile-native,
  emil-break-ui). See Proving flow.
- **Claims pinned** (emil-ui-review, emil-prep-for-prod). The scrim with the
  discard question showing, Cancel disabled while saving, and the art slot's
  clip have proofs. See Proving flow.
- **No act() warnings** (emil-ui-review). See Proving flow, "Keep editing never
  saves".
- **Layout check** (emil-ui-review, emil-prep-for-prod). The glyph probe reads
  field text and rendered save states, the focus sweep reaches the Courses
  Dialog at 390px, and the screen counts its hit-area targets. See Lab.
- **Story copy** (emil-prep-for-prod, emil-break-ui). Stories carried another
  product's copy ("Campaign overview", "Pipeline runs", a workspace role). They
  speak of courses and lessons, in sentence case, and the `AllVariants` section
  headings in Card, Input and Dialog take the label type. Round 4 replaced the
  copy this round missed.
- **Found while fixing.** A press on the scrim keeps focus (see Dialog), and
  Keep editing never saves (see Proving flow).

### Round 4, cleaning up after the agent

Signs of generated work in the code, the copy and this file, against
`emil-unslop-design` and `emil-unslop-writing`, with `emil-design-eng` as the
lens. The round also compared Current with every Ledger behavior the other
systems lack.

- **Counts.** 29 found, 17 kept and fixed, 12 rejected: the project rules 1, a
  value the recipe states 4, already decided 4, not a defect 3. No color
  changed.
- **Behavior parity.** These change behavior that every system shares, so each
  follows a Ledger commit.

  | Change                                                              | Reference         | Proof                                           |
  | ------------------------------------------------------------------- | ----------------- | ----------------------------------------------- |
  | An InputGroup action takes a press across the field's full height   | Ledger `e0754f7d` | InputGroup `InGroupButtonHitArea`, `LargerText` |
  | The pending arc's gap is a mask, so forced colors keep the arc open | Ledger `8a0e1043` | Button `PendingArcGapIsMasked`                  |

  Differences from the references: Ledger's link draws no edge, so Ledger reads
  the reach from an edge-width slot. Current's link keeps a transparent 1px
  edge, so one fixed reach fits every variant, and `InGroupButtonHitArea`
  includes a link. The rest of Ledger's list was already in Current, mono
  editing attributes included.

- **A deliberate difference: the blocked link Button.** Ledger draws no edge and
  no fill on a disabled or pending link Button (Ledger `a0aa8d4c`). Current
  keeps the well fill and the line edge on every blocked variant, the link
  included, because the recipe states that treatment for all of them and asks
  for edge space that state changes do not move (see Styles, "Disabled and
  pending").
- **Short lesson titles stay beside their marker** (emil-unslop-design,
  emil-design-eng). See Proving flow, "Text beside the marker".
- **Action hit area** (emil-touch-and-accessibility). See InputGroup.
- **Masked arc gap** (emil-touch-and-accessibility). See Styles, "Pending arc".
- **One focus outline** (emil-design-eng). See Styles, "Focus outline".
- **Shared story helpers and field error** (emil-design-eng). See Lab, "Shared
  files".
- **Media stand-ins with a note** (emil-unslop-design). See Lab, "Media
  stand-ins" and "Media slots".
- **Story and gallery copy** (emil-unslop-writing, emil-unslop-design). Budget,
  account and revenue copy became course copy, and state-named field values
  became content. See Lab, "State values".
- **Comments** (emil-unslop-writing). Boilerplate prop JSDoc, banner comments, a
  layout-check header that named a retired rule, and a ragged CSS comment are
  gone.
- **This file** (emil-unslop-writing). A one-screen Summary, lines within 80
  columns, the present tense, decisions named in words in place of internal ids,
  and no clause joined by a semicolon.

## Acceptance

Each row of the acceptance floor and each check the recipe adds, with what
proves it. Four commands run the proofs:

| Proof        | Command                                          |
| ------------ | ------------------------------------------------ |
| check        | `pnpm -F ./systems/current check`                |
| unit tests   | `pnpm vitest run --project=unit systems/current` |
| stories      | `pnpm -F ./systems/current test`                 |
| layout check | `pnpm -F ./systems/current layout`               |

The check is `generate.mjs --check`. The stories run each play function and
the axe scan. The layout check builds the lab and runs `lab/check-layout.mjs`.
The root gate,
`pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm format:check`,
runs all four: `pnpm test` runs the check, the unit tests, the stories and the
layout check, and `pnpm build` runs the check again.

### Floor

- **Colors.** The check generates cyan, navy, blue and violet in light and
  dark, and prints "light ok, dark ok" for each. After the fixer, 51 text pairs
  meet their APCA tier (body 75, ui 60, incidental 45) and 19 edges reach 3:1,
  or generation fails. The unit tests repeat it: `color/palette.test.ts`
  "passes every pair for every listed brand color" and "keeps the picked brand
  exact in light mode", and `color/rules.test.ts` "locks only the light brand
  fill".
- **States.** After the fixer, `ladderProblems` fails generation when two
  neighbouring steps of any of the 14 ladders sit under 0.02 apart in OKLab, or
  step against the recipe's order. In the unit tests, `color/palette.test.ts`
  "keeps every state ladder apart and in the recipe order for every brand",
  "declares each ladder order as the recipe values give it" and "gives every
  Button and Input variant a ladder", and `color/states.test.ts` tests the
  measure. In the stories, Button `VariantStates` and `VariantStatesDark` read
  the painted rest, hover and pressed fills.
- **Behavior.** In the stories. Click: Button and InputGroup
  `ClickInteraction`, Dialog `OpenCloseInteraction`, Input `TypeInteraction`.
  Keyboard: `KeyboardInteraction` in Button, InputGroup and Dialog, Input
  `FocusBlurInteraction`. Disabled: `Disabled` in Button, Input and InputGroup.
  Loading: Button `Loading` and `PendingTransition`, InputGroup
  `DisabledButtonOnly`. Escape: Dialog `KeyboardInteraction` and
  `EscapeDoesNotSubmit`. Focus return: Dialog `FocusTrapAndReturn`. Card is
  static, and `NoClickState` checks it stays so.
- **Accessibility.** `.storybook/preview.tsx` sets the axe test to `error`,
  with `color-contrast` and `color-contrast-enhanced` off, so a violation fails
  its story. The check measures contrast instead.
- **Layout.** The layout check opens the gallery and the screen at 390×844 and
  1280×800, at 100% and 200% text, with each dialog open in turn. A run fails
  on horizontal page scroll, and on a `[data-slot]` element whose content is
  wider than its box, which catches clipped control text.
- **Fixed values.** In the unit tests, `values.test.ts` pins every value to the
  recipe text that states it, one test per phrase. It fails on a value outside
  that ledger and `GAP_VALUES`, and on type outside rem. The stories measure
  the rendered sizes: Button `SizeGeometry` and `IconOnlySizes`, Input
  `SizeGeometry` and `FixedGeometry`, InputGroup `Sizes` and `ActionInset`, Card
  `FrameGeometry` and `HeaderHeight`, Dialog `PanelGeometry`,
  `WidthsAndGutters` and `RiseAndFade`.
- **Separation.** `pnpm lint` rejects an import from `@nxds/*`, `packages/`,
  `apps/` or another system. This scan finds no import:

  ```sh
  rg -n "from ['\"](@nxds|[./]*(packages|apps)/|[./]*(lime|sodium|carbon|ledger)/)" systems/current
  ```

  `node scripts/check-systems.mjs`, in `pnpm test`, finds the engine identical
  in every system. In the unit tests, `styles/styles.test.ts` "no defined name
  carries a system name", and `styles/compiled-css.test.ts` "selects only nx:
  classes, scope hooks and Tailwind internals", "sets only --nx-\* variables
  outside nx: classes" and "prefixes every keyframe with nx-".

- **Gaps.** This file. In the unit tests, `values.test.ts` "records every gap
  value in GAPS.md", and the check fails when the fixer-moves block is stale.
  The other entries are reviewed, not checked.
- **Repo.** `pnpm lint && pnpm typecheck && pnpm test && pnpm build` exits 0,
  and `pnpm format:check` passes.

### Recipe additions

- **Proving flow.** In the stories, Lab/Screen `ProvingFlow` walks the flow
  with the pointer and `KeyboardFlow` with the keyboard. Each records the steps
  it reaches and must reach all eight: overview, lesson chosen, dialog open,
  busy, error, busy again, success and resumed. `NoEnrolledCourses`,
  `UnavailableCourseImage`, `CompletedCourse`, `LongLessonTitles` and
  `DiscardUnsavedGoal` cover the recipe's other states. The layout check runs
  the screen at every width and text size.
- **Widths.** The layout check runs both pages at 320×640, 390×844, 768×1024,
  1280×800 and 1440×900, at 100% and 200% text, under every layout rule. Two
  more runs, at 320 and 390px with 200% text, block the DM Sans files.
- **WCAG AA, path B.** In the check, after the fixer, `textRatioProblems`
  (`color/states.ts`) fails generation when any of the 51 text pairs is under
  4.5:1, for every brand in both modes, incidental text included. The engine
  stays APCA-only, so WCAG moves no color, and a brand that misses it leaves
  the list. None did. For non-text contrast, the same run holds all 19 edges
  at 3:1: the resting field edge, the focus outline, the invalid edge, the
  pending arc and the lesson marker ring. In the unit tests,
  `color/palette.test.ts` "passes WCAG AA for every text pair and brand".
  Borderless and ghost fields draw no edge at rest (see Open items).
- **Forced-colors focus.** The layout check's focus sweep tabs through both
  pages and every dialog in emulated forced colors, and fails on a stop
  without a drawn 2px solid outline at a 2px offset. In the stories, Button
  `PendingArcGapIsMasked` checks the arc in emulated forced colors. A real
  Windows machine and the doubled ring on grouped fields stay open.
- **Visual comparison and real phone.** Not checked, as the floor allows. Both
  are open items.

## Open items

Each item needs a person, and none blocks.

- **Visual comparison against the reference lock.** Not done. The recipe's
  status is "not implemented or visually accepted", and no screenshot has been
  compared with the Goodnotes, Canva or Headspace references.
- **Real-phone check.** Not done. Phone zoom and focused-field visibility on a
  real phone stay open, as in the other systems.
- **A real IME.** Not done. Dialog ignores an Escape, and the InputGroup
  textarea a Ctrl or Meta with Enter, while an input method composes. The
  stories dispatch synthetic keydowns with `isComposing` or keyCode 229. Whether
  a given IME reports the key that way varies by browser, so verify both with a
  real Japanese IME.
- **Forced-colors focus: a doubled ring on grouped fields.** The lab check tabs
  through the gallery and its dialogs in emulated Chromium forced colors. Every
  stop keeps a 2px solid outline at a 2px offset (the Dialog body's sits 2px
  inside its edge). The check measures both outlines on each focused grouped
  text control. All 32 show two: the group's, and the control's own from
  `outline-hidden`'s forced-colors output, which the pilot rules keep. Removing
  the second needs an authored forced-colors query, which the pilot forbids, or
  dropping `outline-hidden` from the control, which the pilot rules ask for.
  Windows High Contrast on a real machine is not checked.
- **Borderless and ghost field boundaries.** The recipe gives a borderless
  field no edge and a ghost field no fill, and asks for WCAG AA non-text
  contrast. At rest, a borderless field's fill stands 1.00 to 1.14:1 against
  the page, a Card, a Dialog and the well in light mode, and 1.06 to 1.32:1 in
  dark mode. A ghost field matches its surface. Each draws an edge only when
  focused or invalid, so a visible label must name it. Round 1 kept the
  recipe's values. Should these variants show a boundary at rest?
- **Not met: field error text off its wash.** The recipe says to place
  success, warning and danger text on its matching wash. Inline field errors
  sit below their field, on the surface, in `error-subtle-foreground` with the
  alert glyph. The screen's failed-save alert uses the danger wash. The look
  stays as built. Should inline field errors take the danger wash too?
- **Question: a body floor in a full Dialog?** When the header and footer
  fill the panel, the body keeps only its 48px of padding and scrolls inside
  it. At 320×640 with 200% text that leaves a 48px window onto the 64px goal
  field. Carbon makes the same trade. A floor of a few lines would show the
  field whole, but CSS cannot take the smaller of a body's content and a floor,
  so a fixed floor would pad every short body too. Should the body keep a
  floor?
- **Question: bundle a mono?** In Chromium the recipe's
  `ui-monospace, monospace` resolves to Courier, the browser's default
  monospace, a light slab serif beside DM Sans. `ui-monospace` names a face only
  Safari has, so the mono field looks different by browser. The stack stays as
  the recipe states it, and a bundled mono needs a download the user has not
  approved. Should Current bundle one?
- **Question: DM Sans optical sizes?** The approved files are DM Sans's 9pt
  static cut ("DM Sans 9pt" and "DM Sans 9pt SemiBold" in Chromium), used for
  every role up to the 32px page title. Larger text would draw better in a
  larger optical size, which needs the variable file with the optical-size axis,
  another download. The approved files stay. Should Current bundle the axis?
- **Question: a concentric InputGroup action?** The action keeps the recipe's
  10px control radius inside the 10px field, 5px in from its outer edge, so the
  corners are not concentric: about 7px apart on the diagonal against 5px on the
  sides. A concentric action would take 5px, the field's radius less the 5px
  between the two edges. The recipe states the control radius, and the action is
  a Button, so it stays. Should the action take the derived radius?
