# Gaps

This file lists every gap the agent filled while building this system from
`spec/CARBON.md`. Each entry says what the recipe left out, what the agent
chose and why. The summary comes first. Topic sections follow, and each task
adds its own.

## Summary

### Colors that differ from the recipe

<!-- generated:color-summary:start -->

Of the 256 generated colors (32 tokens × 2 modes × 4 brands), 25 sit 0.02 or
more in OKLab from their reference. By brand, that is coral 9, navy 5, blue 6
and violet 5. The contrast fixer moved 21 of them, and 4 are rule outputs.

<!-- generated:color-summary:end -->

"Color moves" lists every one. "Colors the fixer moves" names the pair behind
each coral text move. "Dark brand tints" and "Dark pressed action" explain
coral's dark action colors.

### Parts and values the agent invented

| Item                                        | Choice                                                                                  | Why                                                                         |
| ------------------------------------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Brand list                                  | coral `#a7352a`, navy `#1e3a8a`, blue `#2563eb`, violet `#7c3aed`                       | The recipe gives one action color and no list.                              |
| `link-foreground`, `control-border`         | New color names                                                                         | The recipe's link and control-edge roles have no existing nxds name.        |
| `primary-ramp-300`, `primary-ramp-200`      | Two ladder-step tokens that the dark brand tints mix                                    | A mix of the two keeps hue and chroma, with no engine change.               |
| `error-subtle-hover`, `error-subtle-active` | Fills for the `error` Button: mix 90 and 80 of `error-subtle` toward `error-background` | The floor needs a visible hover and pressed fill. The recipe has one fill.  |
| `link` Button fills                         | Hover `background-hover`, pressed `background-active`                                   | The floor needs a visible hover and pressed fill. The recipe has none.      |
| `--nx-typography-font-field-mono`           | The field role in mono, on the ui scale                                                 | The mono Input changes only the text family. The recipe gives no mono size. |
| `--nx-typography-font-code`                 | Identifiers at 14/20px in mono, on the code scale                                       | The recipe names a mono family for identifiers but no size.                 |
| `--nx-underline-width`                      | `1px` at rest                                                                           | The recipe gives the link underline's hover and pressed widths only.        |
| `--nx-layout-header-height`                 | `56px`: Card padding, a title line, padding                                             | The recipe gives no Card header height.                                     |
| `--nx-z-index-modal`                        | `50`                                                                                    | The recipe gives no stacking order for the Dialog.                          |
| Hit area                                    | A centred `::after`, at least 44px square, outside the layout                           | The recipe asks for 44px hit areas and gives no way to draw them.           |
| `--nx-motion-duration-pending`              | `800ms`, one turn of the pending arc                                                    | The recipe gives no arc speed.                                              |
| Pending arc                                 | A 16px ring with a 2px stroke and its top quarter clear, one linear turn per 800ms      | The recipe gives a 16px arc and no stroke, gap or speed.                    |
| Button block padding                        | `4px` above and below the label                                                         | The recipe gives heights and side padding only. A wrapped label needs room. |
| Field text room                             | `min-height` of one line plus 8px, or the size's height if taller                       | The recipe says fields grow with text and gives no rule.                    |
| Dialog motion                               | Rise 4px while fading in, sink 4px while fading out                                     | The recipe gives the duration and a 4px limit but no direction.             |
| Dialog spacing                              | Title to description 4px, header to body 40px (20 + 20), body gap 12px, footer gap 8px  | The recipe gives the 20px padding only.                                     |
| Dialog close cell                           | A cell one title line tall holds the close, so it centres on the first line             | The recipe puts the close on the title row and gives no alignment.          |
| Dialog scroll area                          | A child fills the panel and scrolls when the header and footer leave no room            | The recipe caps the height and does not say what scrolls then.              |
| Run strip wrapping                          | Parts wrap. Each has a 1px start-edge rule, clipped where a line starts                 | The recipe names the strip's parts and rules, not how it wraps.             |
| Navigation rail                             | `192px` wide at 768px and up, with four links                                           | The recipe asks for a rail and gives no width or content.                   |
| Saved status                                | A `role="status"` line in the run list's Card footer                                    | The recipe shows the saved result in the row and gives no announcement.     |
| Status wash                                 | `0 8px` padding and the 4px control radius                                              | The recipe asks for a status wash and gives no padding or corner.           |
| Title wrapping                              | Card and Dialog titles balance and hyphenate. The page title breaks at a soft hyphen    | The recipe gives no wrap style. Round 1, `emil-typography`.                 |
| Description measure                         | Card and Dialog descriptions stop at `65ch`                                             | The recipe gives no line length. Round 1, `emil-typography`.                |
| Faked faces                                 | `font-synthesis: none` on the scope                                                     | The recipe bundles upright faces only. Round 1, `emil-typography`.          |
| Pending wait                                | The arc replaces the label after 120ms, with or without reduced motion                  | The recipe gives no wait. Round 2, behavior parity.                         |
| Header description line                     | A line of its own under the Card title, at the 65ch measure                             | The recipe gives it no place. Round 2, `emil-kitchen-sink`.                 |
| Screen width                                | The proving screen is at most `1120px` wide, centred                                    | The recipe gives no page width. Round 2, `emil-design-system-review`.       |
| `--nx-overlay-top`                          | The Dialog panel's top edge: `16svh`, and never less than the height cap's 32px margin  | The recipe gives no vertical place. Carbon's choice, accepted by Main.      |
| Exit hold                                   | `nx-hold`, a 160ms animation that changes nothing, while a Dialog closes                | Radix keeps a closing element only while an animation runs. Round 3.        |

### Brands dropped for contrast

None. Every listed brand reaches its APCA floors and WCAG 4.5:1 on every text
pair, in both modes. See "WCAG AA".

### Recipe items not met or open

No recipe requirement is unmet. Four checks need a person or a real device, and
each stays open. One behavior from Ledger is not adopted yet.

| Open item                  | What is missing                                                                                                        | Needs                      |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Visual comparison          | The five components rendered together, compared with the reference lock (Sourcegraph style record, Braintrust, Plane). | A person                   |
| Real-phone check           | Focused fields, landscape text size, and the iOS disabled and autofilled field colors, seen on a phone.                | A real phone               |
| Escape during composition  | `ComposingEscapeKeepsDialogOpen` uses synthetic events. A real input method is untested.                               | A real input method (IME)  |
| Forced colors              | The layout check emulates forced colors in Chromium. Focus on a Windows high-contrast device is unseen.                | A Windows high-contrast PC |
| In-group button press area | In-group button press area across the field's full height (behavior parity with Ledger `e0754f7d`): not adopted yet.   | A decision on hit areas    |

## Color moves

`generate.mjs` writes this table. It lists every generated color 0.02 or more
in OKLab from its reference. For coral the reference is the recipe value. For
the other brands a brand-derived color is compared with its rule output,
because the recipe gives it no value. A token with no recipe role is compared
with its rule output too. "Colors the fixer moves" gives the pair behind each
coral row.

<!-- generated:color-moves:start -->

| Brand  | Mode  | Token                       | Reference | From      | To                             |     ΔE |
| ------ | ----- | --------------------------- | --------- | --------- | ------------------------------ | -----: |
| coral  | light | `error-subtle-foreground`   | recipe    | `#a62535` | `oklch(0.4402 0.1641 19.726)`  | 0.0395 |
| coral  | light | `muted-foreground`          | recipe    | `#536173` | `oklch(0.4501 0.0338 254.824)` | 0.0375 |
| coral  | dark  | `error-foreground`          | recipe    | `#351019` | `oklch(0.1353 0.0542 7.854)`   | 0.1014 |
| coral  | dark  | `error-subtle-foreground`   | recipe    | `#ffacb4` | `oklch(0.8652 0.0734 13.095)`  | 0.0457 |
| coral  | dark  | `muted-foreground`          | recipe    | `#acb8c8` | `oklch(0.8579 0.0264 255.586)` | 0.0796 |
| coral  | dark  | `primary-background`        | recipe    | `#ff9687` | `#ffa193`                      | 0.0252 |
| coral  | dark  | `primary-background-active` | recipe    | `#f78373` | `#ff9384`                      | 0.0403 |
| coral  | dark  | `primary-background-hover`  | recipe    | `#ffab9e` | `#ffb5a9`                      | 0.0238 |
| coral  | dark  | `primary-foreground`        | recipe    | `#27120e` | `#2c0805`                      | 0.0270 |
| navy   | light | `error-subtle-foreground`   | recipe    | `#a62535` | `oklch(0.4402 0.1641 19.726)`  | 0.0395 |
| navy   | light | `muted-foreground`          | recipe    | `#536173` | `oklch(0.4501 0.0338 254.824)` | 0.0375 |
| navy   | dark  | `error-foreground`          | recipe    | `#351019` | `oklch(0.1353 0.0542 7.854)`   | 0.1014 |
| navy   | dark  | `error-subtle-foreground`   | recipe    | `#ffacb4` | `oklch(0.8652 0.0734 13.095)`  | 0.0457 |
| navy   | dark  | `muted-foreground`          | recipe    | `#acb8c8` | `oklch(0.8579 0.0264 255.586)` | 0.0796 |
| blue   | light | `error-subtle-foreground`   | recipe    | `#a62535` | `oklch(0.4402 0.1641 19.726)`  | 0.0395 |
| blue   | light | `link-foreground`           | rule      | `#215bd8` | `oklch(0.4875 0.2013 262.741)` | 0.0262 |
| blue   | light | `muted-foreground`          | recipe    | `#536173` | `oklch(0.4501 0.0338 254.824)` | 0.0375 |
| blue   | dark  | `error-foreground`          | recipe    | `#351019` | `oklch(0.1353 0.0542 7.854)`   | 0.1014 |
| blue   | dark  | `error-subtle-foreground`   | recipe    | `#ffacb4` | `oklch(0.8652 0.0734 13.095)`  | 0.0457 |
| blue   | dark  | `muted-foreground`          | recipe    | `#acb8c8` | `oklch(0.8579 0.0264 255.586)` | 0.0796 |
| violet | light | `error-subtle-foreground`   | recipe    | `#a62535` | `oklch(0.4402 0.1641 19.726)`  | 0.0395 |
| violet | light | `muted-foreground`          | recipe    | `#536173` | `oklch(0.4501 0.0338 254.824)` | 0.0375 |
| violet | dark  | `error-foreground`          | recipe    | `#351019` | `oklch(0.1353 0.0542 7.854)`   | 0.1014 |
| violet | dark  | `error-subtle-foreground`   | recipe    | `#ffacb4` | `oklch(0.8652 0.0734 13.095)`  | 0.0457 |
| violet | dark  | `muted-foreground`          | recipe    | `#acb8c8` | `oklch(0.8579 0.0264 255.586)` | 0.0796 |

Compared 256 colors (32 tokens × 2 modes × 4 brands). 25 differ by 0.02 or more.

<!-- generated:color-moves:end -->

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
with white loses chroma. For coral, the dark action lands ΔE 0.06 from the
recipe. Mixing ladder steps 300 and 200 keeps hue and chroma, and hits a set
lightness within about ΔE 0.003 for every listed brand. So `primary-ramp-300`
and `primary-ramp-200` carry the two steps, and the dark action tokens mix
them. The engine stays untouched. The tokens are emitted, but no component
reads them.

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
  hover to 0.840. Pressed has to stay darker than rest, with a dark label at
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

## Token names

Colors are emitted as `--nx-color-<name>` and every other value under the name
below. Names marked **new** are not existing nxds names. Existing color names
come from `packages/core/src/lib/token-registry.ts`, and other existing names
from `packages/tailwind/`.

| Recipe role or value                           | Emitted as                                                                                     | New     |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------- |
| `page`                                         | `--nx-color-background`                                                                        |         |
| `surface`                                      | `--nx-color-container`                                                                         |         |
| `well`                                         | `--nx-color-muted`                                                                             |         |
| `field`                                        | `--nx-color-control-background`                                                                |         |
| `surface-hover`, `surface-pressed`             | `--nx-color-background-hover`, `-active`                                                       |         |
| `text`                                         | `--nx-color-foreground`                                                                        |         |
| `muted`                                        | `--nx-color-muted-foreground`                                                                  |         |
| `line`                                         | `--nx-color-border-default`                                                                    |         |
| `control-edge`                                 | `--nx-color-control-border`                                                                    | **new** |
| `action`                                       | `--nx-color-primary-background`                                                                |         |
| `on-action`                                    | `--nx-color-primary-foreground`                                                                |         |
| `action-hover`, `action-pressed`               | `--nx-color-primary-background-hover`, `-active`                                               |         |
| `link`                                         | `--nx-color-link-foreground`                                                                   | **new** |
| `focus`                                        | `--nx-color-focus-default`                                                                     |         |
| `danger`                                       | `--nx-color-error-background`, `--nx-color-error-subtle-foreground`, `--nx-color-error-border` |         |
| `on-danger`                                    | `--nx-color-error-foreground`                                                                  |         |
| `danger-hover`, `danger-pressed`               | `--nx-color-error-background-hover`, `-active`                                                 |         |
| `danger-wash`                                  | `--nx-color-error-subtle`                                                                      |         |
| `success`, `success-wash`                      | `--nx-color-success-subtle-foreground`, `--nx-color-success-subtle`                            |         |
| `warning`, `warning-wash`                      | `--nx-color-warning-subtle-foreground`, `--nx-color-warning-subtle`                            |         |
| Dialog scrim                                   | `--nx-color-overlay`                                                                           |         |
| (none; `error` Button hover and pressed fills) | `--nx-color-error-subtle-hover`, `-active`                                                     |         |
| (none; brand ladder steps 300 and 200)         | `--nx-color-primary-ramp-300`, `-200`                                                          | **new** |
| UI family                                      | `--nx-typography-family-font-sans`                                                             |         |
| Mono family                                    | `--nx-typography-family-font-mono`                                                             |         |
| body, labels and buttons, card title           | `--nx-typography-font-body`, `-label`, `-title`                                                | **new** |
| page title and its tracking                    | `--nx-typography-font-heading`, `--nx-typography-letterspacing-heading`                        | **new** |
| field values                                   | `--nx-typography-font-field`                                                                   | **new** |
| metadata and its tracking                      | `--nx-typography-font-caption`, `--nx-typography-letterspacing-caption`                        | **new** |
| (none; mono field values)                      | `--nx-typography-font-field-mono`                                                              | **new** |
| (none; identifiers)                            | `--nx-typography-font-code`                                                                    | **new** |
| control heights                                | `--nx-control-height-sm`, `-md`, `-lg`                                                         | **new** |
| control horizontal padding                     | `--nx-control-inset-sm`, `-md`, `-lg`                                                          | **new** |
| icon glyphs and the icon-label gap             | `--nx-icon-size-sm`, `-md`, `-lg`, `--nx-control-gap`                                          | **new** |
| control, Card and Dialog radius                | `--nx-radius-control`, `-card`, `-overlay`                                                     | **new** |
| Card padding and row gap                       | `--nx-card-padding`, `--nx-card-gap`                                                           | **new** |
| (none; Card header)                            | `--nx-layout-header-height`                                                                    | **new** |
| Dialog widths                                  | `--nx-overlay-width-sm`, `-md`, `-lg`                                                          | **new** |
| Dialog header, body and footer padding         | `--nx-overlay-padding`                                                                         | **new** |
| Dialog side gutters and height cap             | `--nx-overlay-gutter`, `--nx-overlay-max-height`                                               | **new** |
| (none; Dialog top edge)                        | `--nx-overlay-top`                                                                             | **new** |
| Dialog shadow                                  | `--nx-shadow-overlay`                                                                          | **new** |
| 1px edge                                       | `--nx-borderwidth-default`                                                                     |         |
| focus outline width and offset                 | `--nx-borderwidth-focus`, `--nx-focus-offset`                                                  | **new** |
| hit areas                                      | `--nx-hit-area-min`                                                                            | **new** |
| InputGroup inset                               | `--nx-input-group-inset`                                                                       | **new** |
| pending arc                                    | `--nx-pending-size`                                                                            | **new** |
| (none; link underline at rest)                 | `--nx-underline-width`                                                                         | **new** |
| link underline on hover and pressed, offset    | `--nx-underline-width-hover`, `-press`, `--nx-underline-offset`                                | **new** |
| state and Dialog durations                     | `--nx-motion-duration-state`, `-overlay`                                                       | **new** |
| (none; one turn of the pending arc)            | `--nx-motion-duration-pending`                                                                 | **new** |
| ease                                           | `--nx-motion-ease-standard`                                                                    | **new** |
| Dialog translation                             | `--nx-motion-distance-overlay`                                                                 | **new** |
| (none; Dialog stacking)                        | `--nx-z-index-modal`                                                                           |         |

- **New color names.** `control-border` and `link-foreground` keep an nxds
  family and part, as the summary says. `primary-ramp-300` and
  `primary-ramp-200` name the brand ladder's steps.
- **Names by job.** nxds's duration scale runs from faster to slower, and its
  radius scale runs by size. The recipe gives two durations by job and one
  radius per part. So Carbon names them by job too: `state` and `overlay`
  durations, and `control`, `card` and `overlay` radii. The one ease is
  `standard`.
- **Value names.** Each keeps an nxds family prefix where one fits
  (`typography`, `control`, `radius`, `overlay`, `motion`, `layout`). Icon
  sizes, hit areas, the pending arc and the link underline have no nxds family,
  so they take a plain descriptive name.

## Fixed values

Values live in `values.ts`. `values.test.ts` reads each one from
`spec/CARBON.md`: the Geometry and motion table, the Typography paragraph and
one recipe phrase per other value. It fails when a value drifts from the
recipe, when a recipe phrase stops matching, or when a value not in the listed
gap values appears.

- **Type roles.** Each role is a `font` shorthand: the weight, then size and
  line height in rem times `var(--nx-ui-scale)`, then the family. The recipe's
  px become rem at 16px. The scope sets the scale, so the text-size preference
  grows every role.
- **Field floor.** The recipe says all field text is at least 16px in every
  size. So the two field roles take `max()` of their recipe size and the scaled
  size, for the line height too. A smaller text size preference shrinks every
  other role, but field text stays at 16/24px. A larger one grows it as before.
- **Field weight.** The recipe gives field values a size but no weight. They
  take body's 400.
- **Mono family.** The value quotes `"IBM Plex Mono"`, because the name has
  spaces. The recipe writes it bare. The test compares the two without quotes.
- **Dialog shadow.** The recipe writes the color as `rgba(0,0,0,0.28)`. The
  value writes the same color as `rgb(0 0 0 / 0.28)`. The test compares the
  parsed colors.
- **Gap values.** The recipe does not give these six:
  - `--nx-typography-font-field-mono` is the field role in mono, on the ui
    scale. The recipe's mono Input changes only the editable text family, so it
    keeps the field size.
  - `--nx-typography-font-code` sets identifiers at 14/20px in mono, on
    `var(--nx-code-scale)`. The recipe names a mono family for identifiers but
    no size. Body's size keeps identifiers on the body line.
  - `--nx-underline-width` is `1px` at rest. The recipe gives the link's hover
    and pressed widths only. 1px is the system's edge width.
  - `--nx-layout-header-height` is `56px`. A Card header is padding, a title
    line and padding: 16 + 24 + 16. The test derives it from the recipe.
  - `--nx-motion-duration-pending` is `800ms`, one turn of the pending arc. The
    recipe gives no speed. One turn under a second reads as steady work.
  - `--nx-z-index-modal` is `50`, the existing nxds modal layer. The recipe
    gives no stacking order.

## Contrast pairs

Pairs live in `color/pairs.ts`. Light and dark use the same 47 pairs.

- **Surfaces.** Text and edges are checked on `background`, `container` and
  `muted`: the page, a frame Card or Dialog, and a panel Card.
- **Tiers.** Body text, descriptions, hints, metadata, error messages and field
  values are body (75). Button labels, placeholder and InputGroup prefix text
  and status labels are ui (60). No text is incidental. Metadata uses
  `muted-foreground`, so its pairs are the description pairs.
- **Buttons.** The default, destructive and `error` Buttons are checked on their
  rest, hover and pressed fills. Secondary, outline, ghost and dashed labels
  are `foreground`. At rest the body pairs cover them. On hover and pressed they
  are checked on `background-hover` and `background-active`. The link label is
  checked on each surface and on the same two fills, which the floor gives it.
- **Fields.** The value is checked at body on the field at rest
  (`control-background`), on hover (`background-hover`) and invalid
  (`error-subtle`). Placeholder and InputGroup prefix text share
  `muted-foreground`, checked at ui on the same three fills. A read-only field
  sits on `muted`, so the body pairs on `muted` cover its text.
- **Status labels.** The success and warning labels are checked on their washes
  at ui. The error label is the `error` Button's resting pair.
- **WCAG 4.5:1.** Every text pair also needs WCAG 4.5:1, whatever its tier. No
  pair uses the 3:1 large-text allowance. See "WCAG AA".
- **Exempt text.** Disabled controls are inactive, so their text is not
  checked, as WCAG exempts inactive components. For its first 120ms a pending
  Button shows its label in `muted-foreground` on `muted`, the body pair on
  `muted`. Then it hides the label behind the arc, and the arc is checked as an
  edge. A focused Button only adds an outline, so its resting pairs cover it.
- **Edges.** The resting field edge (`control-border`), the focus outline
  (`focus-default`) and the invalid edge (`error-border`) reach 3:1 on each
  surface. The outline and dashed Buttons draw the same `control-border`. The
  focus outline is also checked on `control-background`, for an InputGroup
  button inside the shell. The invalid edge is also checked on `error-subtle`,
  the invalid field's own fill. The pending arc (`muted-foreground`) is checked
  on `muted`, the pending fill.
- **Edges that are not checked.** Card and Dialog borders, dividers and the
  secondary Button's `border-default` edge are decorative. Filled Buttons are
  not checked against the page.

### Colors the fixer moves

For coral the fixer moves two text colors in light mode and four in dark mode.
No fill, field edge, focus outline or state moves, so every Button and field
state keeps the color its rule gives it. The table gives the pair that moves
each color.

| Token                     | Mode  | Pair that moves it                                                                            |
| ------------------------- | ----- | --------------------------------------------------------------------------------------------- |
| `muted-foreground`        | light | descriptions on `muted`, body                                                                 |
| `error-subtle-foreground` | light | error messages on `muted`, body, and the `error` Button label on its pressed fill, ui         |
| `muted-foreground`        | dark  | descriptions on each surface, body, and placeholder text on the hovered and invalid field, ui |
| `error-subtle-foreground` | dark  | error messages on each surface, body, and the `error` Button label on its pressed fill, ui    |
| `error-foreground`        | dark  | the destructive Button label on its pressed fill, ui                                          |
| `link-foreground`         | dark  | the link label on the pressed fill, ui                                                        |

- **Rows that are not fixer moves.** Coral's four dark `primary-*` rows are
  rule choices. "Dark brand tints" and "Dark pressed action" explain them. Dark
  `link-foreground` moves by less than 0.02, so the summary leaves it out.
- **Text stays in order.** Dark `foreground` and `muted-foreground` sit at OKLCH
  lightness 0.956 and 0.858. In light mode they sit at 0.240 and 0.450.
- **Danger text parts from its edge.** The recipe gives one danger color to
  `error-background`, `error-subtle-foreground` and `error-border`. Only the
  text moves. In dark mode the error message is paler than the invalid edge
  and the destructive fill. In light mode it is darker.
- **Other brands.** The grays and status colors are fixed, so the same five
  text moves happen for every brand. Besides them, blue's light
  `link-foreground` moves for the link label on the pressed fill. Violet's
  moves for the same pair by less than 0.02. Navy's stays at its rule output.

### WCAG AA

- **How it is measured.** `checkTextRatio` in `color/palette.ts` runs after the
  fixer. It takes each text pair's worst WCAG 2 ratio across its stops, with
  any layers painted over them. It throws for the first pair under 4.5:1 and
  prints the ratio rounded down to two decimals, as the fixer's own errors do.
  `pnpm -F ./systems/carbon check` and `color/palette.test.ts` run it for every
  listed brand in both modes.
- **The fixer moves nothing for WCAG.** The engine stays shared and untouched.
  A WCAG miss is fixed by changing a Carbon rule. A brand whose pairs still
  miss leaves the list.
- **Before the fixer.** One rule output misses 4.5:1: blue's light
  `link-foreground` on `background-active`, at 4.20:1. It also misses ui 60, so
  the fixer moves it for APCA, and it passes WCAG after. Measured with the
  recipe's own colors, no pair misses 4.5:1.

The lowest ratios after the fixer, across all four brands and both modes:

| Tier               | Floor | Lowest | Pair                                                |
| ------------------ | ----- | ------ | --------------------------------------------------- |
| body (Lc 75)       | 4.5:1 | 6.32:1 | light `muted-foreground` on `muted`, every brand    |
| ui (Lc 60)         | 4.5:1 | 4.71:1 | blue light `link-foreground` on `background-active` |
| incidental (Lc 45) | 4.5:1 | none   | no pair is incidental                               |
| edges              | 3:1   | 3.46:1 | light `control-border` on `muted`, every brand      |

- **Lowest ui ratio by brand.** Coral 5.28:1, navy 5.47:1, blue 4.71:1 and
  violet 4.75:1, each in light mode.
- **Brands dropped.** None. Every listed brand reaches 4.5:1 on every text pair.

## States

`color/states.ts` checks every Button and Input state for every brand in both
modes. `generate.mjs --check` prints the count of state pairs per brand and
fails on any miss.

- **Distance.** Neighbouring states stay at least 0.02 apart in OKLab.
  Neighbours are rest–hover, hover–pressed and rest–pressed. Keyboard
  activation goes straight from rest to pressed, so rest–pressed counts. Input
  rows have no pressed state, so they check rest–hover only.
- **Order.** Each row lists its states from lightest to darkest, per mode, in
  OKLCH lightness. The orders come from the recipe palette. Button error and
  Button link take the order of the neutral hover and pressed fills.
- **Transparent rests.** The outline, ghost, dashed and link Buttons and the
  ghost Input have no fill at rest. Each is measured on `background`,
  `container` and `muted`, and a failure names the surface.
- **Rows.** One row per control and variant, so a failure names the variant.

| Control                             | Rest                               | Hover                      | Pressed                     | Light order          | Dark order           |
| ----------------------------------- | ---------------------------------- | -------------------------- | --------------------------- | -------------------- | -------------------- |
| Button default                      | `primary-background`               | `primary-background-hover` | `primary-background-active` | rest, hover, pressed | hover, rest, pressed |
| Button secondary                    | `muted`                            | `background-hover`         | `background-active`         | rest, hover, pressed | pressed, hover, rest |
| Button outline, ghost, dashed, link | `background`, `container`, `muted` | `background-hover`         | `background-active`         | rest, hover, pressed | pressed, hover, rest |
| Button destructive                  | `error-background`                 | `error-background-hover`   | `error-background-active`   | rest, hover, pressed | hover, rest, pressed |
| Button error                        | `error-subtle`                     | `error-subtle-hover`       | `error-subtle-active`       | rest, hover, pressed | pressed, hover, rest |
| Input bordered, borderless, mono    | `control-background`               | `background-hover`         | none                        | rest, hover          | hover, rest          |
| Input ghost                         | `background`, `container`, `muted` | `background-hover`         | none                        | rest, hover          | hover, rest          |

- **Error and link floor conflicts.** The recipe keeps one fill for the
  `error` Button and no fill for the link Button, and thickens an edge or
  underline instead. The floor needs visibly different hover and pressed fills
  for every variant, and the floor wins. `error` gains `error-subtle-hover` and
  `error-subtle-active`, and keeps its 2px and 3px inset edges. Link gains the
  neutral `background-hover` and `background-active` fills, and keeps its 2px
  and 3px underlines.
- **Starting colors pass.** No rule had to move for this check. The fixer moves
  no fill, so every state keeps its rule color.

The tightest distance per row for coral, with its mode and pair. The other
brands differ by at most 0.002 in every row.

| Control                             | Distance | Mode and pair               |
| ----------------------------------- | -------: | --------------------------- |
| Button default                      |    0.032 | dark rest–pressed           |
| Button secondary                    |    0.022 | light rest–hover            |
| Button outline, ghost, dashed, link |    0.022 | light rest–hover on `muted` |
| Button destructive                  |    0.049 | dark rest–hover             |
| Button error                        |    0.049 | light rest–hover            |
| Input bordered, borderless, mono    |    0.078 | light rest–hover            |
| Input ghost                         |    0.022 | light rest–hover on `muted` |

## Styles

The style blocks are `styles/button.css`, `styles/field.css` and
`styles/dialog.css`. `styles/motion.css` holds the fades the Button and the
Dialog share. Each state is written once, in a block. Each entry names a gap
the recipe leaves.

- **One rule per state.** `button-state` paints the `--nx-button-*` slots at
  rest. One hover rule, one pressed rule and one disabled and pending rule
  follow it. The three share one specificity, so the later rule wins. Disabled
  and pending therefore override hover and pressed with no guard. `field` works
  the same way.
- **Slot defaults.** `button-state` gives every slot a default, which draws the
  ghost Button. `field` defaults to a bordered field at the default size. A
  variant or size class sets only the slots that differ. Each utility writes
  its defaults in a `:where(&)` block, which compiles to `:where(.nx\:field)`
  and counts zero specificity. A variant class counts one class, so it wins
  wherever Tailwind places it. Tailwind orders utilities by its own rules, so
  source order alone would not guarantee that. The state rules count two
  classes or more, so they still beat the variant. `button-base` clears the
  underline the same way, so the link Button's `nx:underline` draws it.
  `compiled-css.test.ts` checks each default against a variant class.
- **Inset edges.** Hover and pressed draw an inset `box-shadow` in the edge
  color, `--nx-button-inset-hover` and `--nx-button-inset-press` wide. The edge
  itself stays 1px, so the label never moves. The error Button sets 1px and 2px
  for its 2px and 3px edges. Every other variant keeps 0px.
- **Underline.** `button-state` sets the underline width from
  `--nx-button-underline`, `-hover` and `-press`. They default to the recipe's
  link widths of 1, 2 and 3px, at a 3px offset. Only the link Button draws the
  line, with `nx:underline`. `button-base` clears it, so a Button rendered as a
  link has no browser underline.
- **Disabled and pending.** Both take the `muted` fill, `muted-foreground` text
  and a solid `border-default` edge, with no inset and no opacity. This holds
  for every variant, ghost and link included. The dashed edge turns solid, so
  every disabled Button looks the same. The underline returns to its resting
  width. The pending arc is `muted-foreground` on `muted`, a pair in "Contrast
  pairs".
- **Cursors.** `button-base` sets `not-allowed` when disabled and `progress`
  when pending. At rest the cursor is the browser's, unless the scope's pointer
  cursor preference is on. That preference skips any disabled, `aria-disabled`
  or busy target, so it keeps its own cursor (see "Design polish").
- **Button motion.** Colors, edges and `box-shadow` change over
  `--nx-motion-duration-state` with `--nx-motion-ease-standard`. The underline
  width changes at once. Nothing scales, glows or carries a gradient.
- **Button focus.** `button-base` draws a 2px `focus-default` outline at a 2px
  offset on `:focus-visible`. It is set unconditionally, so forced colors keep
  it. No focus is drawn with `box-shadow`, and `styles.test.ts` checks that.
- **Label geometry.** `button-base` pads 4px above and below the label. A
  wrapped label stays clear of the edge, and the small Button still fits 36px.
  The label breaks anywhere when it must, and the Button grows taller. Nothing
  truncates. A Button may shrink in a row, so its label wraps before the row
  overflows.
- **Hit area.** `hit-area` draws a `::after` centred on the control, at least
  `--nx-hit-area-min` (44px) on each side. It is absolutely positioned, so the
  layout does not change. It cannot stop a neighbour overlapping it. The
  component's spacing does that.
- **Pending arc.** `pending-arc` draws a 16px ring with a 2px `currentColor`
  stroke. Its top quarter is clear. A `conic-gradient` `mask-image` cuts that
  quarter from a whole ring. A transparent top border side closed the gap under
  forced colors, which repaint every border side, so the turning ring looked
  still. The mask paints nothing, so no variant gains a gradient. `mask-image`
  is Baseline widely available since June 2026. `PendingArcUnderForcedColors`
  emulates forced colors. It checks that all four border sides take one color
  and that the mask clears the top quarter. Behavior parity with Ledger. It
  turns once per
  `--nx-motion-duration-pending`, at a linear pace. It is centred in the
  nearest positioned box, so the label keeps its place at opacity 0. The
  component hides the label with `hide-after-state`, because a block never
  selects a component's parts. The arc stays hidden for
  `--nx-motion-duration-state` (120ms), and the label stays shown for the same
  time (see "Design polish"). The turn's play state reads
  `--nx-preference-animation-play-state`, so the reduced motion preference
  leaves the arc still. The wait always runs.
- **Waits.** `show-after-state` holds an element hidden for one state duration
  after it appears, then shows it at once. `hide-after-state` holds it shown
  for that time, then hides it. Each runs the shared `nx-fade-in` or
  `nx-fade-out` from `motion.css` for no time, so only its delay shows. The
  pending arc runs the same fade as `show-after-state`. The reduced motion
  preference keeps the wait, because the wait is not motion. It stops a fast
  save from flashing the arc, and a flash is worse there.
- **Field precedence.** Hover, focus, read-only, invalid and disabled follow in
  that order. Focus, read-only, invalid and disabled share one specificity, and
  hover sits below them. So disabled wins over invalid, invalid over read-only,
  read-only over focus, and focus over hover. Hover changes only the fill, and
  every later state sets the fill. So hover never shows on a focused,
  read-only, invalid or disabled field. Hover also skips a field that holds a
  hovered button, through `:where()`, so the skip adds no specificity (see
  "Design polish").
- **Read-only.** The recipe leaves read-only out of the precedence. A read-only
  field takes the `muted` fill and keeps its text color. It stays focusable.
  Focused, it keeps the `muted` fill and takes the focus edge and outline.
  Invalid comes after it, so an invalid read-only field still shows the error.
- **Field focus.** Focus restores `control-background`, so a ghost field fills
  when focused. The edge takes `--nx-field-edge-focus`. The outline is 2px
  `focus-default` at a 2px offset, outside the edge. Invalid changes the edge
  and fill but not the outline, so invalid and focused show together.
- **Group focus.** A field box with a text control inside draws focus only
  when that control matches `:focus-visible`. A Button inside the group keeps
  its own outline, and the box draws none. A text control inside a field box
  draws no outline of its own, because the box draws it.
- **Field height.** `field` sets
  `min-height: max(var(--nx-field-height), calc(1lh + 8px))`. A one-line field
  is its size's height at the default text size. With larger text it grows and
  keeps 4px above and below the line.
- **Placeholder.** `field-input` paints the placeholder in `muted-foreground`
  at full opacity, the placeholder pair in "Contrast pairs". A disabled field's
  placeholder keeps that color.
- **Autofill.** `field` paints over the browser's autofill fill with an inset
  shadow in the current fill. `field-input` sets the autofilled text and caret
  to the field's text color, because the browser forces its own. The shadow is
  paint, not a focus halo.
- **Dialog presence.** `dialog-presence` and `scrim-presence` keep Sodium's
  handoff and nested dialog logic. A closing panel is inert (see Dialog,
  "Closing panel"). The scrim keeps its fill while one dialog
  hands off to the next. A dialog hidden by a modal above it dims its own
  panel, border and corners included, and the scrim above it draws nothing.
- **Dialog motion.** The panel fades in over `--nx-motion-duration-overlay`
  while rising 4px (`--nx-motion-distance-overlay`). It fades out while sinking
  4px. The scrim fades over the same 160ms. Every overlay motion uses
  `--nx-motion-ease-standard`. The panel moves with `transform`, so the
  `translate` that places it is kept. Both are transitions, so a dialog closed
  while it enters reverses from its current opacity (see "Design polish").
- **Inset focus.** `focus-inset` draws the 2px `focus-default` outline at a
  −2px offset on `:focus-visible`, inside the element's edge. The Dialog body
  uses it. `styles.test.ts` fails when a component writes a pseudo-class state,
  such as `focus-visible:`, in its own classes.
- **Reduced motion.** No block queries the system. The scope's reduced motion
  preference sets transition and animation durations to zero. It keeps the
  pending wait, as "Waits" says.
- **New names.** Utilities: `button-base`, `button-state`, `hit-area`,
  `pending-arc`, `show-after-state`, `hide-after-state`, `field`,
  `field-input`, `dialog-presence`, `scrim-presence` and `focus-inset`.
  Keyframes: `nx-arc`, `nx-fade-in`, `nx-fade-out` and `nx-hold`. Variables:
  the eleven `--nx-button-*` slots, the five `--nx-field-*` slots and
  `--nx-field-text`, which the disabled state sets. `--nx-button-pad-inline` is
  the one component variable that is not a slot. Only the link Button sets it.
  `--nx-hold` is the one property `nx-hold` animates, and nothing reads it.

## Button

`components/button/button.tsx` holds the behavior, anatomy and classes. Its
data attributes and slots match Sodium's Button. Each variant sets only the
`--nx-button-*` slots that differ from the ghost defaults.

- **Icon sizes.** `icon-sm`, `icon` and `icon-lg` are not in the recipe's size
  list. They are square at the same minimum as the text sizes: 36, 40 and 48px.
  They add `hit-area`, so each has a 44px target. The glyph is 16, 20 and 20px.
- **Minimum height.** Every size sets
  `min-height: max(var(--nx-control-height-*), calc(1lh + 16px))`. At the
  default text size the line is 20px, so the heights are 36, 40 and 48px. With
  larger text the Button grows and keeps 8px of room around the line, plus the
  1px edge. The label type is the label role at every size.
- **Padding.** Side padding is `--nx-control-inset-*`: 12, 14 and 18px. An icon
  slot adds no trailing reduction, and `asChild` renders no icon slot. The
  recipe gives no rule for either.
- **Link geometry.** The link Button keeps its size's minimum height. Its
  `padding-inline` is 4px, set through `--nx-button-pad-inline`, a variable the
  sizes read and only the link sets. It uses the body type, not the label type.
  `nx:underline` draws the line, 1px at rest, 2px on hover and 3px pressed, at
  a 3px offset. The underline width changes at once. It is the only variant
  that draws an underline.
- **Error edges.** The `error` Button sets `--nx-button-inset-hover` to 1px and
  `--nx-button-inset-press` to 2px. With the 1px edge that makes 2px on hover
  and 3px pressed. The label does not move.
- **Disabled ghost and link.** Disabled and pending take the shared look, so a
  disabled ghost Button gains the `muted` fill and a `border-default` edge. A
  disabled link Button does the same and keeps its 1px underline. The recipe
  gives no disabled look for either. A disabled dashed edge turns solid.
- **Pending look.** A pending Button takes the disabled look, not its resting
  paint. For the first 120ms it shows that look with its label and icons in
  place, in `muted-foreground`. Then the label goes to opacity 0 and the arc
  shows. The label stays in the layout, so the width does not change and the
  label still names the Button. The arc sits in the label's grid cell and is
  centred by `pending-arc`. The Button sets `aria-busy` and `aria-disabled`,
  not `disabled`, so it keeps focus (see "Design polish").
- **Default and destructive in light mode.** The two fills look alike for the
  coral brand. `primary-background` is `#a7352a` and `error-background` is
  `#a62535`. The OKLab distance is 0.033, so only the label tells them apart.
  The other three brands are 0.27 to 0.33 apart. The brand color is exact and
  the recipe's error color is fixed, so neither moves.

## Input

`components/input/input.tsx` holds the behavior and classes. It sets `field`,
`field-input` and a few variant and size slots. Every state comes from
`styles/field.css`. Its data attributes are `data-slot`, `data-variant` and
`data-size`.

- **Variants.** `bordered`, `borderless`, `ghost` and `mono`. The default is
  `bordered` at the default size. Sodium's `mono` prop is gone. `mono` is a
  variant, as the recipe lists it.
- **Mono.** `mono` is a bordered field whose text uses
  `--nx-typography-font-field-mono`. The recipe gives no mono size, so it is
  16px on the same line, like the other variants. Only the value changes.
  Labels and error messages stay in the sans family.
- **Ghost has no edge.** Borderless and ghost keep the 1px edge and paint it
  transparent, so the box and the text do not move when focus or an error
  colors the edge. Ghost also has no fill at rest. Hover and focus fill it.
  The recipe does not say whether ghost draws an edge on hover. It does not.
- **Focus edge per variant.** Bordered and mono turn their edge to
  `--nx-field-edge-focus`, which is `focus-default`. Borderless and ghost set
  that slot to `transparent`, so their edge stays clear and focus shows through
  the outer outline alone.
- **Sizes.** Small, default and large set the minimum height and the text
  inset: 36, 40 and 48px, and 12, 14 and 18px. The text is 16px at every size.
  A size sets only the two slots.
- **Read-only.** A read-only field has the `muted` fill, no hover fill, and
  stays in the tab order. It keeps the normal text color. Focused, it takes the
  focus edge and outline.
- **File inputs.** A file input keeps the browser's own button. The button
  loses its border, fill and padding, inherits the font and color, and sits 8px
  before the file name. The recipe says nothing about file inputs.
- **Text fill.** `field-input` sets `opacity: 1` and
  `-webkit-text-fill-color` to the field's text color. The placeholder sets the
  same property to `muted-foreground`. WebKit fades a disabled input and fills
  its text with its own gray, which would break the disabled pair. This is one
  unconditional path, not a query. It also holds autofilled text. Chromium
  already draws these colors, so a story checks the computed values. A real
  iPhone check stays out of scope.
- **Invalid text.** The value keeps the field's text color. Only the edge and
  fill change. The linked error message carries the error text color.
- **Used scans.** Every class in the component is written whole, and the
  used-classes and spacing scans read the file.
- **Mono text help.** A mono Input sets `spellCheck={false}`,
  `autoCapitalize="off"` and `autoCorrect="off"` as defaults, and so does a
  mono InputGroup's input and textarea. A caller's own prop wins. The recipe
  says nothing about it. Reason: behavior parity with Ledger (`4f2bba0f`), Main
  session decision. `MonoTurnsOffTextHelp` covers it.

## InputGroup

`components/input-group/input-group.tsx` holds the whole component. It ports
Sodium's named exports. The group is a `field` with `flex-wrap`, so it takes
every state from `styles/field.css`.

- **Variant and size on the group.** `variant` is `bordered`, `borderless`,
  `ghost` or `mono`. `size` is `sm`, `default` or `lg`. They replace Sodium's
  `mono` prop. The group sets the same slots as Input, so its edge, fill and
  focus edge follow the same per-variant rules. Its inner input and textarea
  read the variant and size through context.
- **How the inner input paints nothing.** The group draws the one box. The
  inner Input keeps its `field` class for its own states. Plain classes set
  `border: 0`, `padding: 0` and `background: transparent`, and none is
  important, so a consumer class on `InputGroupInput` still wins. The group's
  focus rule already removes the input's outline. A story checks the input has
  no border, fill or outline while the group draws all three, and another
  checks a consumer padding and minimum height take effect. The textarea uses
  the same plain classes. Autofill paint is not covered. The group's own
  `:autofill` rule paints over its descendants with the group's fill, and no
  story can trigger it.
- **Wrap outside.** The recipe says long content wraps outside. That is read as
  onto its own row inside the shell. A long prefix keeps its text and wraps in
  its own row, and the input stays at least 96px wide. Addons use
  `flex: 0 1 auto` with `overflow-wrap: anywhere`. Nothing truncates.
- **Copy button.** An InputGroupButton is a ghost Button at size `sm`. Its
  minimum height is the field height minus twice `--nx-input-group-inset`:
  28, 32 and 40px. Its vertical padding is zero so the label does not push it
  past that height. It sits 4px from the shell on every side. An end Button
  pulls out of the group's side padding by the difference. Its sizes are
  `default` and `icon`, a square of the same height. It never takes `hit-area`
  or the icon sizes, because the 44px target would reach past the shell.
- **Focus.** Focusing the input outlines the shell. A Button inside keeps its
  own outline, and the shell draws none then. Text addons are not focusable.
- **Presses.** Pressing an addon or the inset focuses the text control, and
  the group shows the text cursor. Pressing a Button inside keeps the field's
  focus. A textarea submits its form on Ctrl or Meta plus Enter, by pressing
  the form's default button (see "Design polish").
- **Button hover.** Hovering an in-group Button also hovers its group. The
  field's hover and the ghost Button's hover take the same `background-hover`,
  so the Button showed no change. The field now stays at rest while a Button
  inside it is hovered (see "Design polish").
- **First line.** Inline addons are as tall as one field row and sit at the
  top. A textarea pads its first line to the same row, so an icon stays on the
  first line. The recipe gives no rule for multiline fields.
- **Sodium geometry dropped.** The flush action cell, the glyph inset and the
  keycap inset are gone. Addons use the group's text inset and an 8px gap.
  The addon's `role="group"` is dropped because InputGroup itself carries
  `role="group"`.
- **Addon type.** Addon text uses the group's field font in
  `muted-foreground`, not an uppercase label. A keycap is a 1px edge around the
  same font.

## Card

`components/card/card.tsx` holds the whole component. It ports Sodium's named
exports, with `variant` as `frame` or `panel` and `padding` as `default` or
`none` on the content.

- **Header height.** The header is a flex row with `min-height` 56px
  (`--nx-layout-header-height`), 8px block padding and centered items. A title
  alone is 40px with its padding, so the minimum sets 56px. A 36px `icon-sm`
  action is 52px with the padding. Its 44px hit area reaches 4px past the
  button, which stays inside the 8px padding, so actions never overlap the
  edge. Both read exactly 56px in a story. A header with a wrapped title grows.
  So does a header with a description, which takes a line of its own under
  the title.
- **Panel fills.** A panel's body is `muted`. Its header and footer stay on
  `container`, the same as a frame's. The Card itself is `container` for both
  variants, so only the content slot changes. The recipe does not say which
  slots take the muted fill, so this is the agent's reading.
- **Corners.** The Card does not clip. The first child takes the top corners and
  the last child takes the bottom corners, each at the card radius minus the 1px
  edge, so fills sit inside the border. This covers the header, footer, a
  panel's body and a media block. Focus rings are never clipped, even for a
  control that touches the card edge in a flush body.
- **Header actions.** The header wraps. When the title and actions cannot share
  a row, the actions move under the title and sit at the end. The recipe says to
  stack them if they cannot fit. No container query is needed.
- **Header description.** A description in the header takes a line of its own
  under the title, so the title's line keeps its actions (see "Design
  polish").
- **Long titles.** A title wraps and the header grows. Sodium's `truncate` is
  gone. A wrapped title balances its lines and hyphenates where the platform
  can. Any other long word breaks at any point, so nothing overflows (see
  "Design polish").
- **Row padding.** A row is 12px block and `--nx-card-padding` (16px) inline,
  with a `border-default` divider. The last row has no divider. Sodium used the
  hairline color for dividers. Carbon has no hairline token.
- **Footer padding.** The footer pads `--nx-card-padding` on every side and
  gaps 8px. Actions sit at the end. Meta text pushes them there from the start.
- **Meta and description type.** Meta uses the caption font and its 0.01em
  tracking in `muted-foreground`. The description uses the body font in
  `muted-foreground` and stops at `65ch` (see "Design polish").
- **Static.** A Card has no role, no tab stop and no pointer cursor. A story
  checks the first Tab lands on the field inside it.
- **Dropped.** Sodium's `LongTitleWithAction` story checked an ellipsis. It is
  replaced by `LongTitleWraps`. `FrameGeometry` is now `CardGeometry` with
  Carbon's values.

## Dialog

`components/dialog/dialog.tsx` holds the behavior, anatomy and classes. It
ports Sodium's named exports, Radix primitives and props. `close-icon.tsx` and
`overlay-layout.ts` are copies of Sodium's files.

- **Sizes.** `size` is `sm`, `default` or `lg`. The panel is
  `min(var(--nx-overlay-width-*), 100% - 2 * var(--nx-overlay-gutter))` wide.
  That is 384, 560 or 720px, never closer than 16px to a viewport edge. At a
  390px viewport every size is 358px wide. Sodium set a width and a separate
  `max-width`. Carbon sets one `width`, as the recipe writes it.
- **Height cap.** The panel stops at `--nx-overlay-max-height`,
  `calc(100svh - 64px)`. While the header and footer fit, only the body
  scrolls, so the header, close action and footer stay visible. The `svh` unit
  keeps the cap steady while mobile browser chrome moves.
- **Panel scroll.** The recipe caps the height but does not say what scrolls
  when the header and footer fill the panel. That happens at a 320px viewport
  with 200% text. A `dialog-scroll` element fills the panel and holds the
  header, body and footer. Normally it has nothing to scroll. When the header
  and footer leave the body no room, it scrolls them all together, so every
  control stays reachable. The body then keeps only its 40px of padding and
  scrolls inside it. Like the body, it keeps a 20px scroll padding, so a
  control scrolled into view shows its whole ring. It takes the panel's inner
  radius, so a scrollbar keeps the panel's corners.
  `NarrowLargeTextReachesFooter` and `HeaderAndFooterFixedWhenTheyFit` cover
  both cases.
- **Why a child scrolls, not the panel.** The panel draws the nested-dialog dim
  as an `::after` layer over its 1px border. A scrolling panel clips that layer
  at its padding box. A screenshot showed the dimmed panel's border staying
  bright, and the layer would scroll away with the content. So the panel never
  clips, and its one child scrolls. `NestedDialogDimsParent` checks that the
  panel's overflow is `visible` and the dim starts 1px outside it.
- **Placement.** The panel is centred across with `left: 50%` and a −50%
  `translate`. Its top edge sits at `--nx-overlay-top`, which is `16svh` and
  never less than the height cap's margin, half of the 64px the cap leaves. A
  panel tall enough that centring would put it higher is centred instead. The
  `translate` is `min(0px, (100svh - 100%) / 2 - var(--nx-overlay-top))`, so a
  panel never sits lower than centring would place it. A capped panel is
  centred, 32px from each edge. `HeightCap` checks both edges. The panel used
  to be centred down at every height. Content that grew, such as an error
  under a field, then moved the field up by half its height. Now a short panel
  keeps its field still, and a tall one moves it at most half the growth (see
  "Design polish"). The motion animates `transform`, a separate property, so
  it never undoes the placement.
- **Panel.** The panel takes the `container` fill, a 1px `border-default`
  edge, the 8px `--nx-radius-overlay` and `--nx-shadow-overlay`. Nothing blurs.
  The recipe calls it a raised panel and names no fill. `container` is the
  raised surface Card uses.
- **Padding.** The header, body and footer each pad 20px
  (`--nx-overlay-padding`) on every side. The recipe rules only the footer, so
  the header has no line. A description and the body's first line are 40px
  apart, 20px from each part. Neither half can go. Without the body's top
  padding, a field at the top of the body would lose the top of its focus ring.
  The 20px scroll padding would then bring a field to an edge with no room
  left.
  Without the header's bottom padding, a dialog with no body would set its
  description against the footer rule.
- **Title type.** The recipe gives no Dialog title size. The title uses the
  title role, `--nx-typography-font-title`: Inter 600 at 16/24px, as Card's
  title does. Titles wrap, balance their lines and hyphenate where the
  platform can. Other long words break anywhere. Nothing truncates. Sodium's
  `truncate` is gone.
- **Header row.** The header is a grid. Row 1 holds the title, the meta and the
  close action. The title takes the free width, and the meta and close action
  take columns of their own. The title and meta share their first baseline.
  The close action sits at the top of the row, centred on the title's first
  line box (see "Close placement"). A description takes row 2, 4px under the
  title. It spans only the title's column, so it never runs under the close
  action.
- **Close size.** The recipe gives no close size. The close action is the ghost
  `icon-sm` Button: 36px square with a 16px glyph. Its `hit-area` reaches 44px.
  It is the smallest icon Button that keeps the 44px target.
- **Close placement.** The close Button sits in a cell one title line tall,
  `height: 1lh` in the title font, at the top of the row. The Button is taller
  than the cell and centred on it. So its glyph centres on the title's first
  line box, and the Button spills into the header padding. A wrapped title
  keeps the close on its first line.
- **Close shift.** The Button shifts past the inset by half its width less the
  16px glyph, so the glyph, not the Button, ends on the 20px inset. The cell is
  as wide as the Button, so `100%` in the shift is the Button's own width.
  Sodium uses the same formula with a different amount. It subtracts
  `--nx-icon-size-md` from `--nx-control-height-sm`, and Carbon subtracts
  `--nx-icon-size-sm` from the Button's width. In right-to-left text the close
  moves to the left.
- **Shift cap.** The shift stops at 16px: the 20px padding less the 2px ring
  and its 2px offset. So the Button and its focus ring always stay inside the
  panel's padding box, and the scroll area never clips them. At the default
  size the shift is 10px and the glyph is on the inset. The 44px hit area then
  ends 6px from the panel's inner end edge and 10px below its inner top, inside
  the padding box. `CloseOnTitleRow` checks the hit area and the ring.
- **Close at large text.** At 200% text the Button is 56px wide and the shift
  is capped at 16px. The Button's end is then 4px inside the panel, its ring
  ends on the padding box, and its glyph sits 24px from the edge, 4px inside
  the 20px inset. `CloseAtLargeText` checks all three.
- **Close glyph.** The recipe's close uses no named icon set. Dialog draws
  Phosphor's X at regular weight (MIT), copied from Sodium into
  `close-icon.tsx`.
- **Meta.** `DialogHeader` and `DialogFooter` keep Sodium's `meta` prop. The
  meta uses the caption font, its tracking and `muted-foreground`, as Card's
  meta does.
- **Text colors.** The title inherits `foreground`. The description and meta
  use `muted-foreground`. Both have body pairs on `container`, so no pair was
  added.
- **Body.** The body is a column with a 12px gap. It scrolls with
  `overflow-y: auto`, and its scroll padding is 20px, so a field scrolled into
  view keeps clear of the edges. `ScrollPaddingKeepsRing` checks it. The body
  is a Tab stop only while its content overflows, so keyboard users can scroll
  it (see "Design polish"). Its focus outline comes from the `focus-inset`
  utility in `styles/dialog.css`. It is the 2px
  `focus-default` outline at a −2px offset, drawn inside the body's edge, where
  the header and footer cannot cover it.
- **Focus rings.** Nothing uses `overflow: clip` or `hidden`, and the panel
  does not clip. The body and the scroll area clip at their padding boxes. The
  body's 20px inline padding holds a field's 4px focus ring, and the 20px
  padding of the header and footer holds their controls' rings.
  `BodyKeepsFocusRings` checks a full-width field against both.
- **Footer.** The footer is a wrapping row with 8px gaps. Its meta sits at the
  start and its actions at the end. The panel is a size container
  (`nx:@container`). Below a 480px container width the footer turns into a
  column and the actions stretch to full width. The class is
  `nx:@max-[480px]:flex-col`, which Tailwind 4.3 compiles to
  `@container (width < 480px)`. The actions keep source order, so reading and
  Tab order match. Lime reversed the column. Carbon keeps the order, because
  the recipe asks for it. The small size always stacks, and at a 390px
  viewport every size stacks.
- **Footer action size.** Button takes no size from the footer. The recipe gives
  no footer action size, so the stories use the default 40px Button.
- **Scrim.** The scrim is `--nx-color-overlay`, `rgba(0,0,0,0.64)` in both
  modes, as the recipe says. `scrim-presence` paints it and fades it over the
  same 160ms as the panel, with the same transition. There is no backdrop blur.
- **Motion values.** The panel fades in over `--nx-motion-duration-overlay`
  (160ms) while rising 4px (`--nx-motion-distance-overlay`). It fades out over
  the same 160ms while sinking 4px. Both use `--nx-motion-ease-standard`,
  `cubic-bezier(0.2, 0, 0, 1)`. The recipe gives the duration, the ease and the
  4px limit but no exit, so the exit mirrors the entry. A dialog closed while
  it enters fades out from its current opacity, over the part of the 160ms it
  had run. Its `nx-hold` still runs the whole 160ms, so the unmount, the focus
  return and Radix's page pointer lock can trail the invisible panel by up to
  about 144ms. Nothing scales. The scope's reduced motion preference sets every
  duration to zero, `nx-hold` included. No query reads the system.
- **Nested-dialog dimming.** Sodium's logic carries over unchanged. When a
  modal Dialog opens, Radix sets `aria-hidden="true"` on every other element in
  its portal element, the dialog below included. `dialog-presence` then raises
  an `::after` layer in `--nx-color-overlay` over that panel, its border and its
  8px corners included. The upper dialog's scrim draws nothing, so the page
  keeps one scrim. The layer fades over 160ms with the standard ease and ignores
  the pointer. Radix lifts `aria-hidden` after the upper dialog's fade-out, so
  the lower dialog brightens once the upper one has gone.
- **Handoff.** In a handoff one dialog closes as the next opens, and the next
  one hides it. The closing panel does not dim, and the opening scrim keeps its
  fill, so the two scrims cross-fade. `DialogHandoffKeepsScrim` covers it.
- **Closing together.** One action can close a nested dialog and its parent.
  The parent keeps its dim and the nested scrim stays transparent, so the stack
  fades as one. `NestedStackClosesTogether` covers it. Closing the new dialog
  within 160ms of a handoff leaves the same elements as a stack closing
  together. So does chaining three dialogs inside one 160ms window. The earlier
  fading panel then dims, and the later scrim draws nothing. No role, aria or
  data-state selector tells the two apart.
- **Closing only the parent.** This is not supported. Radix unmounts the nested
  dialog with its parent anyway, so a caller closes both in the same action.
- **What triggers the dim.** The dim reads the panel's `aria-hidden`. Any Radix
  modal layer that hides others and portals into the same scope element would
  dim an open dialog too. No Carbon component opens such a layer today.
- **Nesting across scopes.** A dialog opened inside another scope's portal
  element stacks its own scrim. Radix then hides the other portal element, not
  the panel. So the panel does not dim itself and is darkened once, by the new
  scrim.
- **Dimmed text.** Text under the dim layer is inactive, as disabled text is,
  so no contrast pair covers it.
- **Stacking.** Every layer uses `--nx-z-index-modal`, so a later layer stacks
  above by document order in the same portal element.
- **Dismissal.** The recipe says ordinary dismissal must not submit or confirm.
  Escape, the scrim and the close action only close the dialog. A submit action
  in the footer reaches a form in the body through the `form` attribute.
  `EscapeDoesNotSubmit` checks that Escape submits nothing and that the footer
  action still submits. The recipe's explicit discard decision for unsaved
  edits is the caller's composition. `NestedStackClosesTogether` shows one.
- **Closing panel.** Radix keeps a closing panel mounted until its 160ms exit
  ends, and focus stays on the control inside it. Enter or Space then pressed
  that control, and Enter in a field submitted its form. The Main session
  decided, for every system, that keys do nothing during the exit.
  `DialogContent` sets `inert` on the panel while its `data-state` is
  `closed`. An inert panel takes no pointer or key input, so `inert` also
  replaces round 2's `pointer-events: none !important` rule. The browser moves
  focus off the inert control, and Radix returns focus to the trigger once the
  panel unmounts. `inert` is Baseline widely available.
  `ClosingPanelIgnoresKeys` and `ClosingPanelIgnoresPointer` cover it. Reason:
  Main session decision.
- **Forced colors.** The panel draws a real 1px border, so forced colors keep
  its edge with no extra code path.
- **Outside a scope.** `usePortalContainer()` returns undefined outside a
  scope, and null inside one until the scope's portal element mounts. Inside a
  scope, Dialog renders nothing while the element is null, so an initially open
  dialog never mounts in `document.body` first. Outside a scope, Dialog renders
  in `document.body`, where no tokens apply.
- **Scrim press.** A press on the scrim never moves focus, so a Dialog that
  refuses to close keeps focus where it was. Without it, the press lands outside
  the focus trap and focus drops to the page. The recipe says nothing about it.
  `ScrimPressKeepsFocus` covers it with a real pointer. Reason: Main session
  decision, matching Current's `DialogOverlay` (`d3d8e2bf` as Main named it,
  and `86193b2c` where `git log -S` finds the code, on
  `claude/current-system-55cbe0`).
- **Labels in stories.** There is no Label component, so the stories use native
  `<label>` elements.
- **Stories.** Every Sodium story is ported. `PanelGeometry` now checks
  Carbon's panel. `FadeWithoutScale` became `EntersWithShortTranslate`. New
  stories cover the side gutters, the height cap, the panel scroll at 320px and
  200% text, fixed header and footer, footer stacking, the close row, the close
  at large text, long titles, focus rings in the body, scroll padding and
  dismissal without submit.

## Fonts

- **Sources.** Inter comes from the local `@fontsource-variable/inter` 5.3.0
  package (`files/inter-latin-wght-normal.woff2`). IBM Plex Mono comes from
  `@fontsource/ibm-plex-mono` 5.3.2
  (`files/ibm-plex-mono-latin-400-normal.woff2`), fetched with `npm pack`.
  Each file ships with its SIL OFL 1.1 notice. `fonts/manifest.json` gives
  each file's package, version, path and SHA-256 hash. The system serves only
  these local files, so a page makes no external font request.
- **Variable Inter.** Inter is one variable file with a weight axis from 100
  to 900. `fonts.css` declares `font-weight: 100 900`, so the 400, 500 and
  600 roles all come from it.
- **Mono weight.** IBM Plex Mono is bundled at 400 only. Every mono role in the
  recipe is 400.
- **Latin subset.** Both files are the latin subset. It covers ASCII, Latin-1
  and common punctuation such as `…`, `—`, `−`, `×`, `↑` and `↓`. It lacks `→`,
  `←`, `✓`, `✕`, `⌘` and `▸`, which fall back to another font. So arrows,
  checks and close marks are SVG icons, not text. Reading each file's character
  map confirmed both lists.
- **Family names.** The faces are named `Inter` and `IBM Plex Mono`, the first
  names in the stacks in `values.ts`. A copy installed on the machine does not
  replace them.
- **No unicode-range.** Each family has one file, so `fonts.css` declares no
  `unicode-range`. A character outside the subset falls back glyph by glyph.

## Scope

- **Dark default.** Carbon opens in dark. The Storybook toolbar lists Dark
  first and starts there. A story that reads a mode-specific value sets the
  mode itself.
- **Code size.** The default `codeFontSize` is 14, because Carbon's identifiers
  are 14px. A `codeFontSize` of 14 gives a code scale of 1.
- **Deferred stories.** The field scope stories arrived with Input. The six
  that need Dialog arrived with Dialog. Carbon has no `popover` color, so their
  probes read `--nx-color-container`, the Dialog panel's fill.

## Lab

- **Widths.** The layout check runs 320, 390, 768, 1280 and 1440px, each at
  100% and 200% text. That is 10 runs. The recipe names 320, 390, 768 and
  1440px. The floor's 1280px stays, because it is the desktop reference width
  where the two-column gallery first shows.
- **What a run checks.** Horizontal page scroll, any `[data-slot]` element
  whose text is wider than its box, any box that leaves the viewport or ends
  past its parent control, a text field under 96px wide, a Dialog taller
  than the viewport, and text set in no type role. Each Dialog is opened, in
  both modes.
- **No clipping.** Carbon truncates nothing, so the check has no ellipsis
  exemption. Cut text fails like any other overflow.
- **Two measuring choices.** An element with no text is not tested for text
  overflow. Its 44px hit area is an invisible pseudo-element that widens
  `scrollWidth`. The Dialog close button is held to the Dialog panel, not to
  its own cell, because it hangs into the header padding on purpose. A
  `display: contents` child has no box, so its own children are measured.
- **Counts.** Each run prints the `[data-slot]` elements it measured, the text
  elements it checked for a type role and the Dialogs it opened. It fails when
  any is zero.
- **No zero-width pass.** The check skips only elements that are not rendered
  and inline elements. An element squeezed to 0px is measured, so a squeezed
  title or field fails. The check used to skip every element 0px wide.
- **Screen runs.** At each width and text size the check also opens the
  proving screen once per mode, at `?view=screen`. It measures the screen,
  opens the first run's Dialog, measures it and presses Escape. At 768px and
  up the rail must show and the navigation trigger must not. Below 768px the
  rail must stay hidden until the trigger opens it. The check then measures the
  open navigation and closes it. Each screen run prints its rows, elements and
  Dialogs, and fails when any is zero. That makes 20 screen runs.
- **Rendered classes.** Each run collects every `nx:` class on every rendered
  element, with each Dialog open. It collects every class in every selector in
  `document.styleSheets`, walking into `@media`, `@layer`, `@container`,
  `@supports` and nested rules, and unescapes them. A class with no rule fails.
  The markers `nx:group`, `nx:group/*`, `nx:peer` and `nx:peer/*` are exempt.
  This catches a class built at runtime, which the source scan cannot see.
- **Forced colors.** Once per mode at 1280x800 and 100% text, the check
  emulates `forcedColors: 'active'` and presses Tab through that mode's panel.
  Each focused element must show a solid outline, 2px wide, at a 2px offset.
  For a control inside an InputGroup, the check reads the shell's outline.
  A Dialog is opened with the keyboard, so its focus ring shows, and Tab
  continues until the close button is reached.
- **Focus kinds.** A kind is `data-slot` plus `data-variant`, or `input-group`
  for a control inside the shell. The check requires the eight Button variants,
  the four Input variants, `input-group`, `input-group-button ghost` and
  `dialog-close-button ghost`. It fails with any kind it never reached and
  prints the kinds it checked.
- **Mode.** `?mode=` sets the gallery header's mode and the screen's starting
  mode. It defaults to dark. The gallery always shows dark first and light
  second, at the brand in `brand.config.ts`.
- **Views.** `?view=screen` opens the proving screen. Any other value opens the
  gallery. The gallery header links to the screen, and the screen links back.
- **Complete gallery.** Before any run, the check requires the gallery to
  import every folder in `components/`. It prints the count and fails on a
  missing component or on none (see "Design polish").

## Proving flow

- **A test fixture, not a product screen.** The recipe calls the flow an
  implementation exercise. The screen proves that Button, Input, Card and Dialog
  work together in one task, at every width, text size and mode. Its runs, links
  and save are fixed. The links go nowhere. The lab's save always succeeds after
  600ms. The stories settle each save themselves, so they can hold it pending or
  make it fail.
- **Where it lives.** `RunsScreen` in `lab/screen.tsx` holds the flow, and
  `lab/Screen.stories.tsx` walks it. `Screen()` puts it in one scope with Dark
  and 200% text toggles in a "Screen options" group. `?mode=` and `?text=` set
  the starting options. It starts in dark. The 200% option doubles the code
  text size as well as the UI size, so identifiers grow with the rest of the
  text.
- **Fixture.** `lab/runs.ts` holds six runs. Each has a mono identifier such as
  `run-8f3a2c`, a state, a label and an elapsed time. Each state appears twice.
  One label runs to 90 characters, so it wraps. Every mode, width and story
  uses the same data.
- **Run strip.** Each row is a `CardRow` with the list item role, inside a flush
  `CardContent` with the list role, so Card draws the dividers. The row holds
  the recipe's run-summary strip: the identifier, the state, the label and the
  elapsed time, then an Open Button. A 1px rule in the line color separates the
  parts. At narrow widths the parts wrap. Each part draws its rule on its start
  edge, and the strip clips the rule at the start of a line, so no line starts
  with a rule. Only the rule is clipped, and only across, so marks above or
  below a line still show. A part with no break point, such as a long
  identifier, breaks anywhere. The label takes the free space, so the elapsed
  time ends the line.
- **State labels.** Passed sits on the success wash, Running on the warning wash
  and Failed on the danger wash. Each shows an icon and its name, 8px apart, the
  recipe's icon gap. The washes are plain elements with the status tokens. No
  component is restyled.
- **Open.** The Open Button's accessible name is "Open" and the identifier, so
  each row's action has its own name.
- **Filter.** One labelled field matches the identifier or the label, in any
  case. With no runs the list reads "No runs yet. Runs appear here when a
  pipeline starts one." With no match it reads `No runs match “<text>”.` and
  shows a Clear filter Button. Clear filter empties the field and moves focus
  to it, because the Button goes away.
- **Dialog.** The Dialog opens with the label selected, so typing replaces it.
  Its description names the identifier, and the hint sits below the field.
  Submitting the form saves, by the Save Button or by Enter in the field.
- **Empty label.** Saving an empty label shows "Enter a label." below the
  field. The field gets `aria-invalid`, and the message joins its
  `aria-describedby`. Focus moves to the field. The message goes as soon as the
  field holds a label again.
- **Pending text status.** While the save runs, Save shows its pending arc and
  `aria-busy`. The footer shows "Saving label…" in a `role="status"` line. The
  line shows with or without reduced motion, so the pending state has one
  appearance. It shows with the arc, 120ms in (see "Design polish"). The
  field turns read-only, so the label saved is the label shown. Cancel is
  disabled. Escape, a pointer outside the panel and Close do nothing.
  A second submit while pending sends nothing.
- **One status line.** The footer keeps the same `role="status"` element
  through the discard prompt. A save started from the prompt, by Enter in the
  field, changes text that is already mounted, so it is announced.
- **Focus after success.** The Dialog closes and the row shows the new label.
  Focus returns to the row's Open Button. A `role="status"` line in the Card
  footer reads `Saved “<label>” for <id>.`. It starts as "No labels saved
  yet." It sits below the rows, so a long message moves no row. If the new label
  no longer matches the filter, the row leaves the list and focus goes to the
  filter.
- **Focus after an error.** The Dialog stays open and keeps the typed label. A
  `role="alert"` line with an icon reads "The label wasn’t saved. Try again."
  Focus moves to the field, so the user can retry or correct it. Save works
  again.
- **Discard prompt.** With a changed label, Escape, Close and Cancel ask first.
  The footer becomes a group named "Discard your changes?" with Keep editing
  and Discard Buttons, and focus moves to Keep editing. Keep editing returns
  focus to the field and keeps the value. Discard closes and leaves the row
  unchanged. A pointer outside the panel does nothing while the label is
  changed. An unchanged label closes at once.
- **Navigation trigger.** At 768px and up a rail lists four links. The current
  one has `aria-current="page"`. Below 768px a Navigation Button replaces the
  rail. It carries `aria-expanded` and `aria-controls`, and opens the same list
  above the runs. The title, rail and trigger follow the viewport, because they
  are the page shell. The run strip wraps with its own width.
- **Page title.** The title uses the heading type. At 320px with 200% text the
  word "diagnostics" is wider than the page. It breaks at the soft hyphen
  written into the title, with a drawn hyphen (see "Design polish").
- **Lab classes in Storybook.** `.storybook/preview.css` adds
  `@source '../lab'`, so the screen's classes compile in Storybook as they do
  in the lab.

## Design polish

Four rounds audit Carbon against Emil Kowalski's design-engineering skills,
with `emil-design-eng` as the lens. Project rules, the recipe's stated values,
the color floors and the exact brand win over a skill. Each audit and its
rulings sit in the plan workspace, outside the repository.

- **Round 1, foundation: layout, type, color and depth.** Skills:
  `emil-design-foundations`, `emil-typography`, `emil-color` and
  `emil-surfaces`. 25 findings: 10 fixed, 15 rejected. Four rejections follow
  the project rules: no environment queries, only Baseline widely available
  features, and font smoothing stays an explicit user preference, off by
  default. Nine follow a value the recipe states. One follows the color floors
  and the recipe. One repeats a call Tasks 10 and 13 settled. The round's
  review added hyphenation to Card and Dialog titles and moved the page title
  to a soft hyphen.

### Round 1 fixes

- **Metadata tracking.** The recipe sets metadata at 12/18px with 0.01em
  tracking. Card's meta and Dialog's header and footer meta set the caption
  font but dropped the tracking. They now read
  `--nx-typography-letterspacing-caption`, as the lab's hints and errors do.
  Skill: `emil-typography`.
- **Balanced titles.** The recipe gives no wrap style. Card and Dialog titles
  use `text-wrap: balance`, so a wrapped title never strands one short word on
  its last line. `text-wrap: balance` is Baseline widely available. Skill:
  `emil-typography`.
- **Hyphenated titles.** Card and Dialog titles hold the caller's text, so
  they set `hyphens: auto`. A word too wide for the title then breaks at a
  dictionary point with a hyphen. This is one code path, with no query.
  Automatic hyphenation needs the platform's dictionaries and the host's
  `lang`. Without either, a long word breaks at any point, as it did before.
  No story covers it, because the break depends on the platform's
  dictionaries. A story would pass on one machine and fail on another. Skill:
  `emil-typography`.
- **Description measure.** The recipe gives no line length. A description in
  a large Dialog ran to about 90 characters a line, and more in a wide Card.
  Card and Dialog descriptions stop at `65ch`. Skill: `emil-typography`.
- **No faked faces.** Carbon bundles upright Inter and regular IBM Plex Mono
  only. The scope sets `font-synthesis: none`, so an italic or a bold mono
  shows as the bundled face, never as a slanted or thickened copy. A part's
  `font` shorthand does not reset it. Skill: `emil-typography`.
- **Dialog corners.** The body draws its focus ring inside its edge. When the
  body is the panel's first or last part, a square ring poked past the
  panel's rounded corner. The scroll area's first and last parts now take the
  panel's inner radius, `--nx-overlay-inner-radius`: 8px less the 1px edge, as
  Card's slots do. Skill: `emil-surfaces`.
- **Page title.** At 320px with 200% text "diagnostics" is wider than the
  page. It broke as "diagnostic" and a lone "s". The title is fixture text, so
  it carries a soft hyphen: "diag", a soft hyphen, "nostics". It now reads
  "Project", "diag-" and "nostics", the same on every platform. It balances
  its lines, so it does not break inside the word where the whole word fits.
  The title sets no `hyphens: auto`, because automatic hyphenation needs the
  platform's dictionaries and the host's `lang`. Chromium on Linux and Windows
  gets its dictionaries through its component updater, and Playwright starts
  Chromium with the updater off. Skill: `emil-typography`.
- **Lab headings.** The gallery's page, mode and section headings kept the
  browser's sizes and bold weight on the scope's 20px line. At 200% text the
  page title was 56px on a 40px line. They now use the heading, title and
  label roles. The layout check fails on any text set in no type role. Skill:
  `emil-typography`.
- **Coral marks the action.** The recipe reserves coral for the principal
  action. The lab's pressed options used the coral `default` Button, so the
  "Dark" option was the loudest thing on the run list. A pressed option and
  the rail's current link are now `outline` Buttons, and the others `ghost`.
  The cue is the `control-border` edge, which reaches 3:1 on the page in both
  modes. A `secondary` fill and edge stayed under 1.7:1, too faint to mark the
  state. On the screen, coral shows only on the Dialog's Save. The gallery
  still shows `default` Buttons on purpose, as it lists every variant. Skill:
  `emil-design-foundations`.
- **Empty run list.** "No runs yet." now says when runs appear. The screen has
  no action that starts a run, so it explains instead. Skill:
  `emil-design-foundations`.
- **Quotes.** The screen's messages use typographic quotes and apostrophes:
  `No runs match “<text>”.`, `Saved “<label>” for <id>.` and "wasn’t". Skill:
  `emil-typography`.

- **Round 2, building the interface: components, forms, motion and design
  system.** Skills: `emil-component-design`, `emil-forms-and-inputs`,
  `emil-interaction-details`, `emil-animate`, `emil-choreograph`,
  `emil-find-animation-opportunities`, `emil-remove-animations`,
  `emil-improve-animations`, `emil-review-animations`,
  `emil-design-system-review` and `emil-kitchen-sink`. The gallery was judged
  with `emil-kitchen-sink`, and no second page was built. 30 findings: 12
  fixed, 17 rejected, 1 carried to round 3. Five of the fixes are behavior
  parity with the other systems. Five rejections follow the project rules: no
  input-device or engine branching, and no edits to shared files. Seven follow
  a value the recipe states. One follows the recipe and round 1. One keeps the
  parity timing over a skill's numbers. One repeats a call Task 8 settled. One
  fails the skill's own gate. People read the run list and act on it, so it
  stays still, and the saved status line already reports the change. One is not
  needed. `check` proves every color pair, and `values.test.ts` holds every
  type, radius, spacing and duration value to the recipe. Token sections in the
  gallery would add no evidence. A Dialog closed during its entry jumps to full
  opacity before it fades. That is a real defect, carried to round 3.

### Round 2 fixes

- **Pending keeps focus.** A pending Button sets `aria-busy` and
  `aria-disabled`, not native `disabled`. A focused Save keeps focus, so a modal
  Dialog keeps its focus trap. A natively disabled Button dropped focus to the
  page. The click and keydown guards still block every activation, and the look
  is unchanged. Enter in a field submits nothing through a pending default
  Button, because the click guard cancels the form's implicit click. The
  disabled state keeps native `disabled`. Reason: behavior parity.
- **Pointer cursor.** The pointer cursor preference skips a pending or
  `aria-disabled` Button or link. Its layer comes after `button-base`, so it
  would have shown a pointer on a pending Button. Reason: behavior parity, as a
  ripple of the pending change.
- **Closing Dialog.** A closing panel sets `pointer-events: none` while
  `data-state` is `closed`. Radix keeps an inline `pointer-events: auto` on the
  panel until its exit ends, so a click on Save just after Cancel still saved.
  Only `!important` beats an inline style, and this is its one use. It is
  written once, in `dialog-presence`. Reason: behavior parity. Round 3
  replaced the rule with `inert`, which blocks keys too (see Dialog, "Closing
  panel").
- **Dialog body.** The body is a Tab stop only while its content overflows. A
  `ResizeObserver` in a ref callback adds `tabindex="0"` or removes it. It
  watches the body and each child. A `MutationObserver` adds the children that
  arrive later and checks again. So content added to a body that cannot grow
  still makes it a stop. A focused body keeps its stop until focus leaves, so
  focus never drops to the page. A caller's own `tabIndex` wins, and the
  observers then never touch it. A caller's `ref` still gets the element, and
  the `focus-inset` ring stays. Text that changes inside a child is covered
  only when it resizes that child. Reason: behavior parity.
- **InputGroup presses.** Pressing an addon or the inset around the control
  focuses the text control. A press on a Button, a link or a field keeps its
  own behavior. The group shows the text cursor, and an in-group Button keeps
  the arrow. Pressing an in-group Button calls `preventDefault` on
  `mousedown`, so focus stays in the field. Tab still reaches the Button. The
  group keeps `role="group"`, so the handler carries an inline exemption from
  `jsx-a11y/no-noninteractive-element-interactions`, as Ledger's does. The
  press only hands focus to the control, which keyboard users reach with Tab.
  Reason: behavior parity. Round 3 fixed a gap. The check for a control of its
  own used `closest`, which also reaches the group's ancestors. Radix gives a
  Dialog panel `tabindex="-1"`, and an overflowing Dialog body has
  `tabindex="0"`. So inside any Dialog, a press on the prefix focused the body,
  not the control. A match now counts only inside the group and never as the
  group itself, as in Ledger and Current. `AddonFocusesControlInDialog` covers
  it.
- **In-group Button hover.** Hovering an in-group Button also hovers its
  group, and the field took `background-hover`, the ghost Button's own hover
  fill. The Button showed no change. The field's hover now skips a field that
  holds a hovered button, as Ledger's does. The field stays at rest, and the
  Button's hover fill shows against it in both modes. `:where()` keeps the skip
  at no specificity, so focus, read-only, invalid and disabled still win.
  Skills: `emil-interaction-details`, `emil-kitchen-sink`.
- **Textarea submit.** An InputGroupTextarea submits its form on Ctrl or Meta
  plus Enter. Plain Enter adds a line. It clicks the form's default button, as
  Enter in a field does, so the form learns its submitter and a pending or
  disabled button submits nothing. A form with no submit button is submitted
  directly. Reason: behavior parity. An Enter that ends an IME composition, or
  a held key's repeat, submits nothing. Skill: `emil-interaction-details`.
- **Pending wait.** The arc shows, and the label hides, 120ms after the Button
  turns pending. A save shorter than that never flashes the arc. Until then the
  Button shows the disabled look with its label and icons in place. The wait is
  `--nx-motion-duration-state`, Carbon's own state duration. Ledger waits its
  own 160ms. The wait holds under the reduced motion preference too. It is
  not motion, and a flashing arc is worse for someone who asked for less
  motion. That preference stops the arc's turn, not its wait. Reason: behavior
  parity.
- **Status with the arc.** "Saving label…" shows with the arc, 120ms into
  the save, through `show-after-state`. A fast save flashes neither. The live
  region still announces the text at once. Skill: `emil-choreograph`.
- **Header description.** A `CardDescription` in `CardHeader` takes a line of
  its own under the title. It used to sit beside the title, against the action
  on a wide Card. It keeps its 65ch measure, and its end margin fills the rest
  of the line. The header's 8px row gap separates it from the title. Skill:
  `emil-kitchen-sink`.
- **Gallery content.** The empty Input's placeholder reads "Nightly export", a
  run label, not finance copy. Skill: `emil-kitchen-sink`.
- **Complete gallery.** The layout check fails when the gallery does not import
  a component folder, and prints the count. Skill: `emil-kitchen-sink`.
- **Spellcheck.** The screen's filter and label fields set
  `spellcheck="false"`, so run identifiers are not marked as misspelled. Skill:
  `emil-forms-and-inputs`.
- **Screen width.** The screen's `1120px` maximum width now has a row in the
  invented table. Skill: `emil-design-system-review`.

- **Round 3, refining and reviewing: fast, accessible, phone and pre-ship.**
  Skills: `emil-performance`, `emil-fix-layout-shift`,
  `emil-touch-and-accessibility`, `emil-mobile-native`, `emil-break-ui`,
  `emil-interrupt-ui`, `emil-ui-polish`, `emil-ui-review` and
  `emil-prep-for-prod`, in its accessibility, performance, mobile, forms,
  states, motion, theming and content lanes. 43 findings: 22 fixed, 21
  rejected. Nineteen came from earlier reviews and from Main session decisions
  for every system, one of them from the round's review. The Dialog exit
  decision has a commit of its own (see Dialog, "Closing panel"). Six
  rejections follow the project rules: no hand-written hover or pointer
  queries, no rules on the host's `html` or `body`, a lab that is never
  deployed, only Baseline widely available features, and Radix's own modal
  behavior. Three follow a value the recipe states. Eight repeat a call an
  earlier task settled. One follows the rule that no check passes in silence.
  Three are not defects here, each with its evidence in the audit. Phone fixes
  are code only, and the real-phone check stays open.

### Round 3 fixes

- **Dialog exit reverses.** A Dialog closed while it faded in jumped to full
  opacity, then faded out. Radix keeps a closing element mounted only while a
  CSS animation runs, and a keyframe animation restarts from its first frame.
  The panel and scrim now fade and move with transitions, which reverse from
  their current opacity. Each mounts with `data-entering`, its closed look.
  The ref reads that look once and drops the marker in the same moment, so the
  entry runs from closed to open. `@starting-style` would give the entry a
  start with no marker, but it is not Baseline widely available until about
  February 2027. A closing element runs `nx-hold`, which changes nothing, for
  the same 160ms, so Radix waits for it. The values stay the recipe's.
  `ClosingMidEntryStartsWhereItIs` covers it. Skill: `emil-interrupt-ui`.
- **Dialog placement.** The panel was centred down, so content that grew
  inside it moved everything above the growth. An error line under a field
  moved the focused field up 16px. The panel's top edge now sits at
  `--nx-overlay-top`, and growth moves only what is below it. A tall panel
  still moves up to keep 32px below it (see Dialog, "Placement").
  `GrowingBodyKeepsFieldStill` covers it. Reason: the Main session's check for
  every system found the jump. The top placement is Carbon's own choice, which
  the Main session accepted. Skill: `emil-fix-layout-shift`.
- **Held Enter.** Holding Enter on a Dialog trigger opened the Dialog, and the
  key's repeats then pressed its close button. A Button now cancels a repeated
  Enter, and an Input cancels the implicit submit of a repeated Enter. The
  first press still acts. `HeldEnterPressesOnce`, `HeldEnterSubmitsOnce` and
  `HeldEnterOpensOnce` cover it. Reason: Main session decision for every
  system.
- **Escape while composing.** Radix closed the Dialog on any Escape, so an
  Escape that only ended text composition closed it. `DialogContent` now
  cancels an Escape whose `isComposing` is true or whose `keyCode` is 229. The
  caller's `onEscapeKeyDown` is not called for it, because that Escape belongs
  to the input method. A plain Escape still reaches the caller.
  `ComposingEscapeKeepsDialogOpen` proves it with synthetic events only. A
  check with a real input method stays open. Reason: Main session decision for
  every system.
- **Lab toggles.** The screen's Dark and Light options, and the gallery's 100%
  and 200% text options, stayed pressed when pressed again. Each pair is now
  one toggle, "Dark" and "200% text", whose pressed state says what is on. The
  pressed toggle keeps its outline edge. `?mode=` and `?text=` still set the
  starting options. `ScreenOptionsToggle` and `GalleryTextSizeToggle` cover
  it. Reason: Main session decision for every system.
- **Panel scroll area.** When the panel's scroll area scrolls, it now keeps the
  body's 20px scroll padding, so a footer action scrolled into view shows its
  whole ring. It takes the panel's inner radius, so a scrollbar keeps the
  panel's corners. `NarrowLargeTextReachesFooter` checks the ring and the
  corners, at 320x640 through Storybook's viewport, so it also runs in the
  Storybook page. Skill: `emil-ui-polish`.
- **Autofill in an InputGroup.** The browser's autofill paints the inner input,
  and the field covers it with the field fill. The inner input read its own
  fill, so a group hovered over its prefix showed a patch of the rest fill. It
  now reads the group's fill. `InnerInputFollowsGroupFill` covers it. Skill:
  `emil-prep-for-prod`, theming lane.
- **Hover over a disabled in-group button.** A natively disabled or pending
  in-group button shows no hover of its own, but the field still dropped its
  hover under it. The field now keeps its hover there.
  `DisabledButtonKeepsFieldHover` covers it. Skill: `emil-ui-polish`.
- **Long identifiers.** At 320px a run identifier with no break point ran past
  its strip, and the strip cut it off. Every strip part now breaks anywhere.
  The strip clips only across, so marks above a line, such as stacked
  accents, still show. `LongRunIdWraps` covers it. Skill: `emil-break-ui`.
- **Mode switch.** A mode switch recolored the page at once, but Buttons and
  fields eased their fills over 120ms. The scope now turns transitions off
  until the frame after the switch has painted. It does this through
  `--nx-preference-transition-duration`, which the reduced motion preference
  also sets. `ModeSwitchRecolorsAtOnce` covers it. Skill: `emil-performance`.
- **Taps.** Buttons and fields set `touch-action: manipulation`, so a tap acts
  at once and never waits for a double-tap zoom. Pinch zoom still works.
  `TapActsAtOnce` and `FieldTapActsAtOnce` cover it. Skill:
  `emil-mobile-native`.
- **Landscape text.** iOS enlarges text when a phone turns to landscape. The
  scope and its portal element set `-webkit-text-size-adjust: 100%`, so text
  keeps the size the preference sets. It is a vendor-prefixed declaration that
  one appearance needs, which `no-environment-branching.md` allows. The
  unprefixed `text-size-adjust` is not Baseline widely available, so Carbon
  leaves it out. `TextKeepsItsSizeOnRotation` covers it. The effect needs a
  real phone to see. Skill: `emil-mobile-native`.
- **Busy cursor.** The pointer cursor preference skipped a disabled or
  `aria-disabled` Button, but not one with `aria-busy` alone. That Button shows
  the pending look and the `progress` cursor, and the preference turned the
  cursor back to `pointer`. The preference now skips `aria-busy` Buttons too.
  `PointerCursorSkipsBlocked` covers it. Reason: behavior parity, from the
  Main session.
- **Story placeholders.** Two Input stories used three dots in a placeholder.
  They now use the ellipsis character. Skill: `emil-ui-polish`.
- **Layout check.** A part with no text used to fail when a `display: contents`
  child reported its empty box. The check now measures that child's own
  children. A child that overhangs on purpose still fails until the check
  names it, as it names the Dialog close.

- **Round 4, cleaning up after the agent.** Skills: `emil-unslop-design` and
  `emil-unslop-writing`. 45 findings: 35 fixed, 10 rejected. Three are Main
  session decisions for every system, each with a commit of its own: the busy
  cursor, the tall Dialog's growth and the field text floor.
  Seven rejections follow a choice the recipe states. They are dark first,
  Inter, coral, the Dialog's edge and shadow, mono identifiers, section
  headings and status washes. One more is the saved status line, which the
  recipe and Task 13 settled. Two follow project rules, the binding entry
  style and the repo's docs voice. Four checks found nothing to fix. They
  covered vocabulary and punctuation, a semicolon in a table cell, specimen
  labels in grids and the rendered screens.

### Round 4 fixes

- **Busy targets.** The pointer cursor preference skipped only busy Buttons. A
  busy link or `role="button"` target still took the pointer cursor. Every
  target the preference lists now skips `:disabled`, `aria-disabled="true"` and
  `aria-busy="true"`. `PointerCursorSkipsBusyTargets` covers it. Reason: Main
  session decision for every system.
- **Summary.** The summary ran to 93 lines. It now fits one screen. The
  generated color table moved to "Color moves", right after the summary,
  between its markers. The open items are one sentence. Skill:
  `emil-unslop-writing`.
- **Generated color summary.** `generate.mjs` also writes the summary's color
  sentence, between its own markers. It gives how many colors it compared and
  moved, and the count per brand. It also says how many the fixer moved and
  how many are rule outputs. `check` fails when either block is stale or a marker is missing.
  `keeps the GAPS.md summary sentence fresh` covers the sentence, and another
  test checks that its counts add up. The table's count line is now two
  sentences. Reason: the round's review, so no figure in the summary is
  written by hand.
- **Story copy.** The Card, Dialog, Button, Input and InputGroup stories used
  template copy. It included placeholder titles, Lorem ipsum, a profile form,
  terms of service, a sign-in card, revenue figures, a newsletter signup and
  title-case labels. They now show runs, pipelines and a warehouse connection, in
  sentence case. `LoginCard` is now `FormInCard`. Each query moved with its
  text and keeps its intent. Skills: `emil-unslop-writing` and
  `emil-unslop-design`.
- **Field names in Input stories.** Every Input story that named a field only
  by its placeholder now gives it an `aria-label`. Reason: the recipe says a
  placeholder is never the only label.
- **Icons.** The gallery's "Next step" and its icon-only Copy buttons drew a
  plus. They now draw an arrow and a copy glyph. A rocket in the Button
  stories became a play glyph where a run starts and a check where a change
  saves. The lab's and the stories' glyphs all draw a 1.5 stroke. Skill:
  `emil-unslop-design`.
- **Lab copy.** The saved status starts as "No labels saved yet.", the verb
  its messages use. `EditWithPointer` reads it before the first edit. The edit Dialog's description no longer repeats where the
  label shows, which the hint below the field says. The gallery's Card and
  Dialog descriptions say what the warehouse connection does, not how the
  specimen behaves. Skill: `emil-unslop-writing`.
- **Comments.** Comments that restated the next line are gone, and so are
  seven boilerplate Props blocks in `dialog.tsx`. Two banners that held an
  a11y note over unrelated stories now name their stories. Comments say
  "recipe", as this file does. Two comments said something untrue. The
  Storybook contrast note now names all three palette checks, and the screen's
  close request says it does nothing while a save runs. Skill:
  `emil-unslop-writing`.
- **Prose in this file.** Colons that joined two clauses and sentences over 30
  words are split. Two passages that echoed a skill's wording now say the same
  thing in Carbon's terms. Skill: `emil-unslop-writing`.
- **Tall Dialog growth.** A panel near the height cap had already moved up to
  keep 32px below it. Content that grew under a field then moved it up by the
  whole growth. Current's round 3 audit measured Carbon's error alert moving
  the field 73px, against 37px for a centred panel. The panel's `translate` now
  centres any panel that centring would place above `--nx-overlay-top`. It is
  never larger than the old expression, so a capped panel keeps its 32px.
  `TallPanelMovesNoMoreThanCentred` covers it: the field moved 52px before the
  fix, against a centred 26px. Reason: Main session decision for every system,
  from Current's measurement.
- **Field text floor.** The recipe says all field text is at least 16px in
  every size. At a text size preference under 14px, the field roles scaled
  down with every other role, so a field value could drop to 11.4px at 10px.
  The field roles now floor at their recipe size (see "Fixed values", "Field
  floor"). `FieldTextFloorsAtSixteenPx` covers it at a 10px preference, where
  body text still shrinks. It failed first at 11.4px. `values.test.ts` checks
  the new expression. Reason: the recipe, through a Main session decision.
