# Gaps

This file lists every gap the agent filled while building this system from
`spec/CARBON.md`. Each entry names what the spec was missing, what was chosen,
and why. Entries are grouped by topic. Later tasks add their component gaps
under their own headings.

## Summary

### Colors that differ from the recipe

<!-- generated:color-moves:start -->
<!-- generated:color-moves:end -->

### Parts and values the agent invented

| Item                                        | Choice                                                                                  | Why                                                                        |
| ------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Brand list                                  | coral `#a7352a`, navy `#1e3a8a`, blue `#2563eb`, violet `#7c3aed`                       | The recipe gives one action color and no list.                             |
| `link-foreground`, `control-border`         | New color names                                                                         | The recipe's link and control-edge roles have no existing nxds name.       |
| `primary-ramp-300`, `primary-ramp-200`      | Two ladder-step tokens that the dark brand tints mix                                    | A mix of the two keeps hue and chroma, with no engine change.              |
| `error-subtle-hover`, `error-subtle-active` | Fills for the `error` Button: mix 90 and 80 of `error-subtle` toward `error-background` | The floor needs a visible hover and pressed fill; the recipe has one fill. |

### Recipe items not met or open

| Item                                         | Status |
| -------------------------------------------- | ------ |
| Visual comparison against the reference lock | Open   |
| Real-phone check                             | Open   |

## Acceptance

Carbon follows the floor draft plus the recipe's blocking additions: the proving
flow, four widths, WCAG AA and forced-colors focus. The floor's 1280px width
stays too, so the widths are 320, 390, 768, 1280 and 1440px.

## Brand list

- **Brand colors.** The recipe gives one action color and no list.
  `color/brands.ts` lists coral `#a7352a` (the recipe's own action color,
  first), navy `#1e3a8a`, blue `#2563eb` and violet `#7c3aed`. Navy is the dark
  color. Blue and violet are mid-tones.
- **Coral is red.** `#a7352a` has an OKLCH hue of 29.1°, inside the red band of
  345° through 0° to 30°. It stays first because the recipe's own action color
  must be listed first. Every other brand is neither red nor green, so the
  action never reads as the danger or success status. `color/rules.test.ts`
  checks both.
- **Dropped colors.** A brand that fails a check leaves the list and a dark or
  mid-tone color that is not red or green replaces it. Coral cannot be dropped,
  so a coral failure is fixed in the rules. No color has been dropped yet.
- **Choosing a color.** The recipe has no setting for it. `brand.config.ts`
  exports `chosenBrand = 'coral'`, and `generate.mjs` writes `styles/tokens.css`
  for it.

## Dark brand tints

The recipe's dark action colors are tints of its light action. Mixing the brand
with white loses chroma: for coral the dark action lands ΔE 0.06 from the
recipe. Mixing ladder steps 300 and 200 keeps hue and chroma, and hits a set
lightness within ΔE 0.003 for every listed brand. So `primary-ramp-300` and
`primary-ramp-200` carry the two steps, and the dark action tokens mix them.
The engine stays untouched. The tokens are emitted, but no component reads them.

For coral, the five dark mixes land at OKLCH lightness 0.800 (action, amount
66), 0.840 (hover, 29), 0.774 (pressed, 91), 0.816 (link, 51) and 0.862 (focus,
8). `palette.ts` checks WCAG 4.5:1 for every text pair after the fixer runs.

## Color rules

Rules live in `color/rules.ts`. A mix amount is the percentage of the first
color, mixed in OKLab. ΔE is the OKLab distance between the rule's output for
`#a7352a` and the recipe value, before the contrast fixer runs. Below about 0.02
the two are hard to tell apart. `color/rules.test.ts` holds every token under
0.03 for `#a7352a`, except the one in its `DEVIATIONS` list. "Dark pressed
action" below says why. The gray tokens carry the recipe's values exactly, so
the brand does not tint them.

| Token                       | Mode  | Rule                                                       | Recipe value | Rule output                  |     ΔE |
| --------------------------- | ----- | ---------------------------------------------------------- | ------------ | ---------------------------- | -----: |
| `background`                | light | fixed                                                      | `#f5f6f8`    | `#f5f6f8`                    |      0 |
| `container`                 | light | fixed                                                      | `#ffffff`    | `#ffffff`                    |      0 |
| `muted`                     | light | fixed                                                      | `#eaedf1`    | `#eaedf1`                    |      0 |
| `control-background`        | light | fixed                                                      | `#ffffff`    | `#ffffff`                    |      0 |
| `background-hover`          | light | fixed                                                      | `#e1e6ed`    | `#e1e6ed`                    |      0 |
| `background-active`         | light | fixed                                                      | `#d3dae4`    | `#d3dae4`                    |      0 |
| `foreground`                | light | fixed                                                      | `#18202a`    | `#18202a`                    |      0 |
| `muted-foreground`          | light | fixed                                                      | `#536173`    | `#536173`                    |      0 |
| `border-default`            | light | fixed                                                      | `#d7dde5`    | `#d7dde5`                    |      0 |
| `control-border`            | light | fixed                                                      | `#737f8e`    | `#737f8e`                    |      0 |
| `primary-background`        | light | brand                                                      | `#a7352a`    | `#a7352a`                    |      0 |
| `primary-foreground`        | light | readable `foreground` or `#ffffff` on `primary-background` | `#ffffff`    | `#ffffff`                    |      0 |
| `primary-background-hover`  | light | mix brand, black, 90                                       | `#912c23`    | `#912d23`                    | 0.0018 |
| `primary-background-active` | light | mix brand, black, 80                                       | `#7b251e`    | `#7b251c`                    | 0.0023 |
| `link-foreground`           | light | mix brand, black, 94                                       | `#9b3026`    | `#9a3026`                    | 0.0021 |
| `focus-default`             | light | mix brand, black, 94                                       | `#9b3026`    | `#9a3026`                    | 0.0021 |
| `error-background`          | light | fixed                                                      | `#a62535`    | `#a62535`                    |      0 |
| `error-subtle-foreground`   | light | fixed                                                      | `#a62535`    | `#a62535`                    |      0 |
| `error-border`              | light | fixed                                                      | `#a62535`    | `#a62535`                    |      0 |
| `error-foreground`          | light | fixed                                                      | `#ffffff`    | `#ffffff`                    |      0 |
| `error-background-hover`    | light | fixed                                                      | `#8d1d2b`    | `#8d1d2b`                    |      0 |
| `error-background-active`   | light | fixed                                                      | `#741724`    | `#741724`                    |      0 |
| `error-subtle`              | light | fixed                                                      | `#fcecef`    | `#fcecef`                    |      0 |
| `success-subtle-foreground` | light | fixed                                                      | `#17623d`    | `#17623d`                    |      0 |
| `success-subtle`            | light | fixed                                                      | `#e6f4ec`    | `#e6f4ec`                    |      0 |
| `warning-subtle-foreground` | light | fixed                                                      | `#785000`    | `#785000`                    |      0 |
| `warning-subtle`            | light | fixed                                                      | `#fff3d8`    | `#fff3d8`                    |      0 |
| `overlay`                   | light | fixed                                                      | none         | `rgba(0,0,0,0.64)`           |      - |
| `error-subtle-hover`        | light | mix `error-subtle`, `error-background`, 90                 | none         | `#f6d9db`                    |      - |
| `error-subtle-active`       | light | mix `error-subtle`, `error-background`, 80                 | none         | `#efc6c7`                    |      - |
| `primary-ramp-300`          | light | ladder step 300                                            | none         | `oklch(0.765 0.1397 29.112)` |      - |
| `primary-ramp-200`          | light | ladder step 200                                            | none         | `oklch(0.87 0.0697 29.112)`  |      - |
| `background`                | dark  | fixed                                                      | `#101216`    | `#101216`                    |      0 |
| `container`                 | dark  | fixed                                                      | `#181b20`    | `#181b20`                    |      0 |
| `muted`                     | dark  | fixed                                                      | `#22262d`    | `#22262d`                    |      0 |
| `control-background`        | dark  | fixed                                                      | `#12151a`    | `#12151a`                    |      0 |
| `background-hover`          | dark  | fixed                                                      | `#2b313b`    | `#2b313b`                    |      0 |
| `background-active`         | dark  | fixed                                                      | `#343d49`    | `#343d49`                    |      0 |
| `foreground`                | dark  | fixed                                                      | `#edf1f5`    | `#edf1f5`                    |      0 |
| `muted-foreground`          | dark  | fixed                                                      | `#acb8c8`    | `#acb8c8`                    |      0 |
| `border-default`            | dark  | fixed                                                      | `#343b46`    | `#343b46`                    |      0 |
| `control-border`            | dark  | fixed                                                      | `#7f8b9c`    | `#7f8b9c`                    |      0 |
| `primary-background`        | dark  | mix ramp 300, ramp 200, 66                                 | `#ff9687`    | `#ffa193`                    | 0.0252 |
| `primary-foreground`        | dark  | mix brand, black, 40                                       | `#27120e`    | `#2c0805`                    | 0.0270 |
| `primary-background-hover`  | dark  | mix ramp 300, ramp 200, 29                                 | `#ffab9e`    | `#ffb5a9`                    | 0.0238 |
| `primary-background-active` | dark  | mix ramp 300, ramp 200, 91                                 | `#f78373`    | `#ff9384`                    | 0.0403 |
| `link-foreground`           | dark  | mix ramp 300, ramp 200, 51                                 | `#ffaa9b`    | `#ffa99c`                    | 0.0032 |
| `focus-default`             | dark  | mix ramp 300, ramp 200, 8                                  | `#ffc0b5`    | `#ffc0b5`                    |      0 |
| `error-background`          | dark  | fixed                                                      | `#ffacb4`    | `#ffacb4`                    |      0 |
| `error-subtle-foreground`   | dark  | fixed                                                      | `#ffacb4`    | `#ffacb4`                    |      0 |
| `error-border`              | dark  | fixed                                                      | `#ffacb4`    | `#ffacb4`                    |      0 |
| `error-foreground`          | dark  | fixed                                                      | `#351019`    | `#351019`                    |      0 |
| `error-background-hover`    | dark  | fixed                                                      | `#ffc1c7`    | `#ffc1c7`                    |      0 |
| `error-background-active`   | dark  | fixed                                                      | `#f7909c`    | `#f7909c`                    |      0 |
| `error-subtle`              | dark  | fixed                                                      | `#3c1e27`    | `#3c1e27`                    |      0 |
| `success-subtle-foreground` | dark  | fixed                                                      | `#9be1b8`    | `#9be1b8`                    |      0 |
| `success-subtle`            | dark  | fixed                                                      | `#17382b`    | `#17382b`                    |      0 |
| `warning-subtle-foreground` | dark  | fixed                                                      | `#f4d28e`    | `#f4d28e`                    |      0 |
| `warning-subtle`            | dark  | fixed                                                      | `#3b301a`    | `#3b301a`                    |      0 |
| `overlay`                   | dark  | fixed                                                      | none         | `rgba(0,0,0,0.64)`           |      - |
| `error-subtle-hover`        | dark  | mix `error-subtle`, `error-background`, 90                 | none         | `#4d2a33`                    |      - |
| `error-subtle-active`       | dark  | mix `error-subtle`, `error-background`, 80                 | none         | `#5f3740`                    |      - |
| `primary-ramp-300`          | dark  | ladder step 300                                            | none         | `oklch(0.765 0.1397 29.112)` |      - |
| `primary-ramp-200`          | dark  | ladder step 200                                            | none         | `oklch(0.87 0.0697 29.112)`  |      - |

- **Dark pressed action.** The recipe's dark pressed action is `#f78373`, at
  lightness 0.736. The rule mixes the ladder at 91, which gives 0.774 and
  `#ff9384`, ΔE 0.0403 from the recipe. The dark action moves up to 0.800 and
  hover to 0.840, and pressed has to stay darker than rest with a dark label at
  Lc 60 or more on all three, for every brand. `dark primary-background-active`
  is in the test's `DEVIATIONS` list.
- **Scrim.** The recipe's Dialog scrim is `rgba(0,0,0,0.64)` in both themes.
  `overlay` carries it as a fixed value.
- **`error` Button fills.** The floor needs visibly different hover and pressed
  fills for every variant. The recipe keeps one fill for `error`. So
  `error-subtle-hover` mixes `error-subtle` toward `error-background` at 90 and
  `error-subtle-active` at 80. In light mode each step is darker, and in dark
  mode each step is lighter. For coral each step is ΔE 0.049 to 0.056 from the
  one before, over the 0.03 minimum.
- **Light action states.** Hover, pressed, link and focus mix the brand with
  black at 90, 80, 94 and 94. Each is within ΔE 0.0023 of the recipe.
