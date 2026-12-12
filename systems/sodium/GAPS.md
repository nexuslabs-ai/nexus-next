# Gaps

This file lists every gap the agent filled while building this system from
`spec/SODIUM.md`. Each entry names what the spec was missing, what was chosen,
and why. Entries are grouped by topic. Later tasks add their component gaps
under their own headings.

## Pinned spec

- **Source links.** `spec/SODIUM.md` was written when its evidence lived in
  `recipes/sources/sodium/`, so its links read `sources/sodium/...`. That
  evidence now lives in `spec/sources/`. `spec.test.ts` pins the spec's bytes,
  so the links stay as written: read `sources/sodium/<file>` as
  `spec/sources/<file>`.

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
0.03 for `#ffd400`. No token is listed as a deviation.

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
| every other token           | both  | fixed at the spec value                                 | Appendix A                | same        |      0 |

- **Colors from one brand.** The spec asks for its authored values and warns
  against deriving them from one yellow seed. This system generates its colors
  from a picked brand color, because Sodium is a separate system that can be
  built for any color on the list. For the spec's own yellow every rule lands
  within ΔE 0.03 of the authored value before the fixer runs. Every color the
  fixer then moves is listed under its own heading, so no change is silent.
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
  and hover tints are `#161a20`, `#161c27` and `#171f2f`.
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
  to `var(--line)`. A rule cannot alias another token, so `control-border` and
  `secondary-border` are fixed at the same value as `border-default`. The fixer
  may then move the resting field edge alone.
- **One panel, two tokens.** `--panel` fills the Card header, the `panel` Card
  and the Dialog. `container` and `popover` carry the same rule, so the fixer
  may move either alone.
- **Grays and status colors stay fixed.** The spec's warm grays, white sheen and
  error colors are `fixed` rules with the spec's values. The brand does not
  tint them, because the spec says nothing about tinting and it would change
  every neutral for every brand. The dark `--field-ring-fail` is the dark
  `--fail` at alpha 0.18, but it stays a fixed status color. The fixer may still
  move a fixed color that fails a pair.

## Token names

Colors are emitted as `--nx-color-<name>`. Names marked **new** are not
existing nxds names.

| Spec token                             | Emitted as                                             |         |
| -------------------------------------- | ------------------------------------------------------ | ------- |
| `--page`                               | `--nx-color-background`                                |         |
| `--panel`                              | `--nx-color-container`, `--nx-color-popover`           |         |
| `--well`                               | `--nx-color-disabled`                                  |         |
| `--hover`                              | `--nx-color-background-hover`                          |         |
| `--pressed`                            | `--nx-color-background-active`                         |         |
| `--scrim`                              | `--nx-color-overlay`                                   |         |
| `--text-1`                             | `--nx-color-foreground`                                |         |
| `--text-2`                             | `--nx-color-muted-foreground`                          |         |
| `--text-3`                             | `--nx-color-muted-foreground-subtle`                   |         |
| `--text-disabled`                      | `--nx-color-disabled-foreground`                       |         |
| `--line`                               | `--nx-color-border-default`                            |         |
| `--line-faint`                         | `--nx-color-border-hairline`                           |         |
| `--focus`                              | `--nx-color-focus-default`                             |         |
| `--field-bg`                           | `--nx-color-control-background`                        |         |
| `--field-hover`                        | `--nx-color-control-background-hover`                  |         |
| `--field-focus-bg`                     | `--nx-color-control-background-focus`                  | **new** |
| `--field-edge`                         | `--nx-color-control-border`                            | **new** |
| `--field-edge-hover`                   | `--nx-color-control-border-hover`                      | **new** |
| `--field-focus-edge`                   | `--nx-color-control-border-focus`                      | **new** |
| `--field-ring-hover`                   | `--nx-color-control-ring-hover`                        | **new** |
| `--field-ring-focus`                   | `--nx-color-control-ring-focus`                        | **new** |
| `--field-ring-fail`                    | `--nx-color-error-ring`                                | **new** |
| `--primary-bg`                         | `--nx-color-primary-background`                        |         |
| `--primary-hover`                      | `--nx-color-primary-background-hover`                  |         |
| `--primary-pressed`                    | `--nx-color-primary-background-active`                 |         |
| `--primary-text`                       | `--nx-color-primary-foreground`                        |         |
| `--primary-edge`                       | `--nx-color-primary-border`                            |         |
| `--primary-edge-hover`                 | `--nx-color-primary-border-hover`                      | **new** |
| `--primary-light`, `-light-hover`      | `--nx-color-primary-light`, `-light-hover`             | **new** |
| `--primary-ring`                       | `--nx-color-primary-ring`                              | **new** |
| `--secondary-bg`, `-hover`, `-pressed` | `--nx-color-secondary-background`, `-hover`, `-active` |         |
| `--secondary-edge`, `-edge-hover`      | `--nx-color-secondary-border`, `-border-hover`         | **new** |
| `--secondary-light`, `-light-hover`    | `--nx-color-secondary-light`, `-light-hover`           | **new** |
| `--secondary-ring`                     | `--nx-color-secondary-ring`                            | **new** |
| `--fail`                               | `--nx-color-error-border`                              |         |
| `--fail-text`                          | `--nx-color-error-subtle-foreground`                   |         |
| `--fail-tint`                          | `--nx-color-error-subtle`                              |         |

- **New names.** Each new name keeps an nxds family prefix (`control`,
  `primary`, `secondary`, `error`) and a part from the existing vocabulary
  (`background`, `border`, `ring`) plus a state suffix. `light` names the
  button's light, which has no nxds role.

## Dropped tokens

Nothing in Button, Input, InputGroup, Card or Dialog uses these, so they are not
emitted. The list was checked against every `var(--nx-sodium-*)` in today's
Sodium recipes (`packages/react/src/components/*/looks/` and
`packages/react/src/looks/`).

- **Colors:** `--code-surface`, `--selected`, `--selected-strong`,
  `--text-inverse`, `--line-control`, `--mark`, `--dot`, `--accent`,
  `--accent-text`, `--accent-edge`, all six `--check-*` tokens,
  `--row-highlight`, `--row-highlight-edge`, `--ok`, `--ok-text`, `--ok-tint`,
  `--warn`, `--warn-text`, `--warn-tint`, `--data-1` to `--data-6`, `--caret`
  and `--scrollbar-thumb`.
- **`--line-control`:** the spec's small-control edge (`#8a8478`, `#736d61`)
  is for controls outside these five components. The field draws its edge with
  `--field-edge`, as the spec's field section says.
