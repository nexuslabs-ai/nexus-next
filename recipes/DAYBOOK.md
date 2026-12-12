# Daybook — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Finance for founders and small teams who want the answer before the detail. Lead with the figure that answers the question, follow it with one plain sentence, and offer the one next step.

Use a warm stone page, white rounded cards, capsule tangerine actions with ink labels and plum for selection and money in. One display figure per page, followed by a sentence that states the change, the period and what comes next. Medium density. Dark mode keeps tangerine actions and lifts surfaces in warm steps.

- Mobbin: [Xero cash flow manager](https://mobbin.com/screens/830b74d7-ebf9-4b60-958e-0e759d88dffa), [Expensify home](https://mobbin.com/screens/b8f9a77d-016c-462d-a93b-507c7d3fe286), [Gusto payment status](https://mobbin.com/screens/f72cbe2e-7ac1-4df5-8b9f-de3401a3dc14) and [Contra create invoice](https://mobbin.com/screens/7d7cc53c-bc85-4408-afa5-c872779a7fe4).

The Mobbin screenshots supply product structure. They were retrieved through
the Mobbin MCP during a fintech brand exploration on 12 December 2026 (category
research, three brand directions, then a foundation for each). Source links
above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| The number first, with its horizon | [Xero cash flow manager](https://mobbin.com/screens/830b74d7-ebf9-4b60-958e-0e759d88dffa) | One headline figure and a sentence; actual and projected days separated by a today marker |
| One figure sets the geometry | The exploration's number-first home | The headline Card spans the full content width with 32px padding around the 64/68px figure, and every other size steps down from it: 24px Card radius, 28px Dialog radius, wide 16/24/32px capsule padding, and narrow 360/480/640px Dialogs that hold one question each |
| To-dos on the home screen | [Expensify home](https://mobbin.com/screens/b8f9a77d-016c-462d-a93b-507c7d3fe286) | A needs-you Card with one named action per item, not a modal tour |
| Plain-language status | [Gusto payment status](https://mobbin.com/screens/f72cbe2e-7ac1-4df5-8b9f-de3401a3dc14) | Explain why a date is a range; return codes move to the detail line |
| Consequence before commit | [Contra create invoice](https://mobbin.com/screens/7d7cc53c-bc85-4408-afa5-c872779a7fe4) | The confirming Button carries the amount; settings state their effect in currency |
| Tangerine and plum | Fintech exploration: warm hues are unclaimed by the six finance-ops competitors | Tangerine marks the next action only; plum takes selection and money in, so orange never means two things |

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

Proposed brand color: tangerine `#F2661F`, kept exact for the brand mark and the single highlighted chart series, never behind text. The `action` fill is a lighter tangerine step so its ink label reaches APCA ui 60; white on the brand value fails WCAG (3.1:1). Plum `#5E2B72` is the accent hue. Grays carry a warm stone tint.

| Role | Light | Dark |
| --- | --- | --- |
| page | #FAF8F6 | #140F0D |
| surface | #FFFFFF | #211C19 |
| well | #F2EEEA | #2B2521 |
| field | #FFFFFF | #1A1512 |
| surface-hover | #E6E0DA | #37302B |
| surface-pressed | #D8CFC7 | #443B35 |
| text | #211C19 | #FAF8F6 |
| muted | #544A44 | #DED6CF |
| line | rgba(33,28,25,0.11) | #3A322D |
| control-edge | #7F736A | #857970 |
| action | #FFA36A | #F0AB81 |
| on-action | #1F1410 | #1F1410 |
| action-hover | #FFB385 | #F2B997 |
| action-pressed | #FF9858 | #EEA174 |
| link | #8D3201 | #FFC6A1 |
| focus | #211C19 | #FAF8F6 |
| danger | #9C0321 | #FECAC8 |
| on-danger | #FFFFFF | #2A0509 |
| danger-hover | #891020 | #FFE4E2 |
| danger-pressed | #6A0615 | #FDB0AD |
| danger-wash | #FEF4F3 | #3A1418 |
| success | #035D36 | #BBE5CD |
| success-wash | #EFFAF3 | #0F2E20 |
| warning | #615002 | #E7D9A7 |
| warning-wash | #FAF7EA | #2F2A12 |

Local roles, beyond the 25 above. List them in the system's `GAPS.md`.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| subtle | #766A61 | #A69A90 | Metadata on page, surface, well and field. A hovered or pressed row switches its metadata to `muted`. |
| accent | #5E2B72 | #C99BD5 | The selection marker. |
| accent-wash | #F7EFF9 | #2C1733 | Selected chips. |
| accent-text | #5E2B72 | #E5C6ED | Money-in amounts and the selected nav label. |

The sidebar sits on `well` and the selected nav item is a `surface` pill, and no fill is inverse, so the focus outline takes `text` everywhere. Its edges are measured below on every fill it can sit on.

State order, which the States check enforces. Light: default Button hover lighter, pressed darker; secondary Button hover darker, pressed darker; destructive Button hover darker, pressed darker. Dark: default Button hover lighter, pressed darker; secondary Button hover lighter, pressed lighter; destructive Button hover lighter, pressed darker.

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Every pair below was measured while authoring, with WCAG 2.x relative luminance and APCA-W3 0.0.98G. The gate stays `pnpm -F ./systems/daybook check` once the system exists. Text needs 4.5:1 and its APCA tier, assigned as in Lime's `color/pairs.ts`; edges need 3:1. All 81 pairs pass in both modes. Rest, hover and pressed fills of each Button family differ pairwise by an OKLab distance of at least 0.0251 (dark default Button, `action` to `action-pressed`).

| Text or edge | On | Use | Needs | Light | Dark |
| --- | --- | --- | --- | --- | --- |
| `text` | `page` | Body text, titles, field values | body Lc 75 | 15.92:1, Lc 99.8 | 17.96:1, Lc 103.0 |
| `muted` | `page` | Descriptions, hints, placeholders, adornments | body Lc 75 | 8.12:1, Lc 85.6 | 13.25:1, Lc 82.0 |
| `subtle` | `page` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 4.95:1, Lc 72.0 | 6.93:1, Lc 48.3 |
| `link` | `page` | Links | body Lc 75 | 7.66:1, Lc 83.1 | 12.54:1, Lc 78.7 |
| `danger` | `page` | Error text | body Lc 75 | 8.10:1, Lc 83.1 | 13.13:1, Lc 81.5 |
| `success` | `page` | Status labels | ui Lc 60 | 7.56:1, Lc 83.2 | 13.77:1, Lc 84.5 |
| `warning` | `page` | Status labels | ui Lc 60 | 7.46:1, Lc 83.2 | 13.48:1, Lc 83.1 |
| `accent-text` | `page` | Money-in amounts | body Lc 75 | 9.60:1, Lc 89.1 | 12.35:1, Lc 77.7 |
| `text` | `surface` | Body text, titles, field values | body Lc 75 | 16.87:1, Lc 103.8 | 15.92:1, Lc 101.7 |
| `muted` | `surface` | Descriptions, hints, placeholders, adornments | body Lc 75 | 8.61:1, Lc 89.6 | 11.75:1, Lc 80.8 |
| `subtle` | `surface` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 5.24:1, Lc 76.1 | 6.14:1, Lc 47.0 |
| `link` | `surface` | Links | body Lc 75 | 8.11:1, Lc 87.2 | 11.12:1, Lc 77.5 |
| `danger` | `surface` | Error text | body Lc 75 | 8.58:1, Lc 87.1 | 11.65:1, Lc 80.3 |
| `success` | `surface` | Status labels | ui Lc 60 | 8.01:1, Lc 87.2 | 12.21:1, Lc 83.3 |
| `warning` | `surface` | Status labels | ui Lc 60 | 7.90:1, Lc 87.3 | 11.95:1, Lc 81.9 |
| `accent-text` | `surface` | Money-in amounts | body Lc 75 | 10.17:1, Lc 93.1 | 10.95:1, Lc 76.5 |
| `text` | `well` | Body text, titles, field values | body Lc 75 | 14.62:1, Lc 94.0 | 14.27:1, Lc 100.3 |
| `muted` | `well` | Descriptions, hints, placeholders, adornments | body Lc 75 | 7.46:1, Lc 79.8 | 10.53:1, Lc 79.4 |
| `subtle` | `well` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 4.54:1, Lc 66.3 | 5.50:1, Lc 45.6 |
| `link` | `well` | Links | body Lc 75 | 7.03:1, Lc 77.4 | 9.96:1, Lc 76.1 |
| `danger` | `well` | Error text | body Lc 75 | 7.43:1, Lc 77.3 | 10.43:1, Lc 78.9 |
| `success` | `well` | Status labels | ui Lc 60 | 6.94:1, Lc 77.5 | 10.94:1, Lc 81.8 |
| `warning` | `well` | Status labels | ui Lc 60 | 6.85:1, Lc 77.5 | 10.71:1, Lc 80.5 |
| `accent-text` | `well` | Money-in amounts | body Lc 75 | 8.81:1, Lc 83.4 | 9.81:1, Lc 75.1 |
| `text` | `field` | Body text, titles, field values | body Lc 75 | 16.87:1, Lc 103.8 | 17.09:1, Lc 102.5 |
| `muted` | `field` | Descriptions, hints, placeholders, adornments | body Lc 75 | 8.61:1, Lc 89.6 | 12.61:1, Lc 81.6 |
| `subtle` | `field` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 5.24:1, Lc 76.1 | 6.59:1, Lc 47.8 |
| `link` | `field` | Links | body Lc 75 | 8.11:1, Lc 87.2 | 11.94:1, Lc 78.3 |
| `danger` | `field` | Error text | body Lc 75 | 8.58:1, Lc 87.1 | 12.50:1, Lc 81.1 |
| `success` | `field` | Status labels | ui Lc 60 | 8.01:1, Lc 87.2 | 13.11:1, Lc 84.0 |
| `warning` | `field` | Status labels | ui Lc 60 | 7.90:1, Lc 87.3 | 12.83:1, Lc 82.7 |
| `accent-text` | `field` | Money-in amounts | body Lc 75 | 10.17:1, Lc 93.1 | 11.75:1, Lc 77.3 |
| `text` | `surface-hover` | Body text, titles, field values | body Lc 75 | 12.88:1, Lc 86.1 | 12.24:1, Lc 98.0 |
| `muted` | `surface-hover` | Hovered- and pressed-row metadata | ui Lc 60 | 6.57:1, Lc 71.9 | 9.03:1, Lc 77.0 |
| `link` | `surface-hover` | Links | ui Lc 60 | 6.19:1, Lc 69.4 | 8.55:1, Lc 73.7 |
| `danger` | `surface-hover` | Error text | ui Lc 60 | 6.55:1, Lc 69.4 | 8.95:1, Lc 76.5 |
| `success` | `surface-hover` | Status labels | ui Lc 60 | 6.12:1, Lc 69.5 | 9.38:1, Lc 79.5 |
| `warning` | `surface-hover` | Status labels | ui Lc 60 | 6.04:1, Lc 69.5 | 9.19:1, Lc 78.2 |
| `accent-text` | `surface-hover` | Money-in amounts | ui Lc 60 | 7.77:1, Lc 75.4 | 8.41:1, Lc 72.8 |
| `text` | `surface-pressed` | Body text, titles, field values | body Lc 75 | 10.98:1, Lc 76.7 | 10.31:1, Lc 94.7 |
| `muted` | `surface-pressed` | Hovered- and pressed-row metadata | ui Lc 60 | 5.60:1, Lc 62.5 | 7.61:1, Lc 73.7 |
| `link` | `surface-pressed` | Links | ui Lc 60 | 5.28:1, Lc 60.1 | 7.20:1, Lc 70.4 |
| `danger` | `surface-pressed` | Error text | ui Lc 60 | 5.58:1, Lc 60.0 | 7.54:1, Lc 73.2 |
| `success` | `surface-pressed` | Status labels | ui Lc 60 | 5.21:1, Lc 60.2 | 7.91:1, Lc 76.2 |
| `warning` | `surface-pressed` | Status labels | ui Lc 60 | 5.15:1, Lc 60.2 | 7.74:1, Lc 74.9 |
| `accent-text` | `surface-pressed` | Money-in amounts | ui Lc 60 | 6.62:1, Lc 66.1 | 7.09:1, Lc 69.5 |
| `danger` | `danger-wash` | Label on its wash | ui Lc 60 | 7.94:1, Lc 81.8 | 11.21:1, Lc 79.6 |
| `text` | `danger-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.62:1, Lc 98.5 | 15.33:1, Lc 101.0 |
| `muted` | `danger-wash` | Description on the wash | body Lc 75 | 7.97:1, Lc 84.3 | 11.31:1, Lc 80.1 |
| `success` | `success-wash` | Label on its wash | ui Lc 60 | 7.49:1, Lc 82.6 | 10.62:1, Lc 81.3 |
| `text` | `success-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.78:1, Lc 99.1 | 13.84:1, Lc 99.8 |
| `muted` | `success-wash` | Description on the wash | body Lc 75 | 8.05:1, Lc 84.9 | 10.21:1, Lc 78.8 |
| `warning` | `warning-wash` | Label on its wash | ui Lc 60 | 7.36:1, Lc 82.3 | 10.19:1, Lc 79.7 |
| `text` | `warning-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.71:1, Lc 98.9 | 13.57:1, Lc 99.6 |
| `muted` | `warning-wash` | Description on the wash | body Lc 75 | 8.02:1, Lc 84.6 | 10.01:1, Lc 78.6 |
| `accent-text` | `accent-wash` | Label on its wash | ui Lc 60 | 9.04:1, Lc 85.1 | 10.67:1, Lc 76.1 |
| `text` | `accent-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.00:1, Lc 95.7 | 15.52:1, Lc 101.3 |
| `muted` | `accent-wash` | Description on the wash | body Lc 75 | 7.65:1, Lc 81.5 | 11.45:1, Lc 80.3 |
| `on-action` | `action` | Default Button label | ui Lc 60 | 9.18:1, Lc 65.0 | 9.30:1, Lc 65.6 |
| `on-action` | `action-hover` | Default Button label | ui Lc 60 | 10.33:1, Lc 70.9 | 10.43:1, Lc 71.4 |
| `on-action` | `action-pressed` | Default Button label | ui Lc 60 | 8.48:1, Lc 61.3 | 8.57:1, Lc 61.6 |
| `on-danger` | `danger` | Destructive Button label | ui Lc 60 | 8.58:1, Lc 91.8 | 12.90:1, Lc 81.1 |
| `on-danger` | `danger-hover` | Destructive Button label | ui Lc 60 | 9.73:1, Lc 95.2 | 15.52:1, Lc 92.3 |
| `on-danger` | `danger-pressed` | Destructive Button label | ui Lc 60 | 12.73:1, Lc 100.6 | 10.67:1, Lc 70.7 |
| `control-edge` | `page` | Field and outline edges | 3:1 | 4.34:1 | 4.50:1 |
| `control-edge` | `surface` | Field and outline edges | 3:1 | 4.60:1 | 3.99:1 |
| `control-edge` | `well` | Field and outline edges | 3:1 | 3.99:1 | 3.57:1 |
| `control-edge` | `field` | Field and outline edges | 3:1 | 4.60:1 | 4.28:1 |
| `focus` | `page` | Focus outline | 3:1 | 15.92:1 | 17.96:1 |
| `focus` | `surface` | Focus outline | 3:1 | 16.87:1 | 15.92:1 |
| `focus` | `well` | Focus outline | 3:1 | 14.62:1 | 14.27:1 |
| `focus` | `field` | Focus outline | 3:1 | 16.87:1 | 17.09:1 |
| `danger` | `page` | Invalid edge | 3:1 | 8.10:1 | 13.13:1 |
| `danger` | `surface` | Invalid edge | 3:1 | 8.58:1 | 11.65:1 |
| `danger` | `well` | Invalid edge | 3:1 | 7.43:1 | 10.43:1 |
| `danger` | `field` | Invalid edge | 3:1 | 8.58:1 | 12.50:1 |
| `focus` | `surface-hover` | Focus outline | 3:1 | 12.88:1 | 12.24:1 |
| `focus` | `surface-pressed` | Focus outline | 3:1 | 10.98:1 | 10.31:1 |
| `focus` | `danger-wash` | Focus outline | 3:1 | 15.62:1 | 15.33:1 |
| `focus` | `accent-wash` | Focus outline | 3:1 | 15.00:1 | 15.52:1 |
| `accent` | `surface` | Accent marker | 3:1 | 10.17:1 | 7.34:1 |

### Typography

Funnel Display, system-ui, sans-serif at 700 for the one headline figure per page 64/68px with -0.02em tracking (cents at 36px), page titles 32/38px and card titles 22/28px with -0.01em tracking, and secondary figures 24/30px. Funnel Sans, system-ui, sans-serif for body and fields 16/24px at 400; table text 14/20px at 400 with amounts at 700; labels 13/18px at 600; buttons 14/20px at 700; metadata 13/18px at 400. Geist Mono, ui-monospace, monospace for references and IDs at 13/18px. All three families are under the SIL Open Font License.

Amounts carry their sign and symbol in tabular numerals: money out in `text` (−$18,420.00), money in in `accent-text` (+$64,250.00). The summary sentence uses `text-wrap: pretty`; headings and Dialog titles use `text-wrap: balance`; copy uses real ellipses and curly quotes.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 32 / 40 / 48px |
| Control horizontal padding | 16 / 24 / 32px |
| Button / Input / Card / Dialog radius | 999 / 12 / 24 / 28px |
| Card padding / row gap | 24 / 16px; the headline Card 32 / 24px |
| Card edge / shadow | 1px line; light 0 1px 1px rgba(33,28,25,0.04), 0 2px 6px rgba(33,28,25,0.04), 0 8px 20px rgba(33,28,25,0.04); dark none |
| Dialog widths | 360 / 480 / 640px |
| Dialog header, body, footer padding | 24px each |
| Dialog scrim / shadow | rgba(33,28,25,0.40) light, rgba(0,0,0,0.64) dark / 0 1px 2px rgba(33,28,25,0.06), 0 10px 28px rgba(33,28,25,0.12), 0 28px 64px rgba(33,28,25,0.16) |
| State duration | 120ms |
| Dialog enter / exit | 220ms / 160ms (73%); opacity with a 4px rise, centered; no overshoot |
| Easing by role | enter cubic-bezier(0.32, 0.72, 0, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out |
| Hover-only effects | None. Capsule and row hover fills use plain `hover:`, and capsules never lift; a hover-only effect added later sits behind an authored `@media (hover: hover) and (pointer: fine)` |
| Hit area | 40px minimum for every control, whatever the pointer; the 32px size extends its target with a pseudo-element where neighbors allow. Standalone icon actions take 44px. Activity rows are the exception: 36px tall, with the whole row as the target |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** capsule with no shadow. Default is the light tangerine fill with an ink label in both modes; one default Button per view. Secondary uses well, outline a 1px control edge. The confirming Button names the amount (Move $150,000.00). A destructive action names what it changes.
- **Input:** 12px field with a 1px control edge, persistent label above and hint or error beneath. Placeholder text uses `muted`. Amount entry uses tabular numbers and logical end alignment; the currency symbol stays outside the editable value.
- **InputGroup:** the currency symbol as text at the leading edge, the editable amount, and the currency code as text at the trailing edge, both in `muted`. Adornments are not focusable.
- **Card:** 24px panel with 24px padding, a 1px line edge and a faint shadow in light. The headline Card spans the full content width with 32px padding: a quiet label, the display figure, a one-sentence summary and a 14-day bar strip (filled bars for actual days, outlined for projected, an ink bar for today). Each day in the strip is a 40px target that opens that day's detail. Activity rows are at least 36px with 24px horizontal padding; a hovered or pressed row takes `surface-hover` or `surface-pressed` and switches its metadata to `muted`.
- **Dialog:** a 28px panel with 24px padding, one question per Dialog. The title asks it whole, with amount, accounts and date; the description names what happens to both balances. Footer: Go back, then the Button carrying the amount.

Look and feel:

- Motion is confident and quick, never bouncy: the Dialog rises 4px into place over 220ms and leaves in 160ms, with no overshoot on money moments.
- Capsule hover changes the fill only; capsules scale to 0.96 under a pointer press and never lift.
- The headline figure, its summary sentence and the 14-day strip never play an entrance, and figures never move.
- The focus outline takes the text color of the fill it sits on, never plum, so plum only means selection and money in.
- Selected nav items keep their weight; a `surface` pill and `accent-text` carry the state on the `well` sidebar.
- Buttons with a trailing icon take 2px less padding on that side.
- In dark mode the tangerine fill keeps three quarters of its chroma, so it doesn't vibrate on the dark page.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A number-first home. A full-width headline Card holds the cash figure in display type, one plain sentence under it and the 14-day strip. A needs-you Card with capsule actions and a medium-density activity table follow below it. Tangerine appears once: on the single next action.

## Proving screen and flow

Home → read the cash figure and its sentence → select Dec 15 on the 14-day strip, the projected low day (payroll) → its detail shows the projected balance and what drives it → Move $150,000.00 from Reserve to Operating in Dialog → the figure, the sentence and the strip update in place, without counting. Cover no connected accounts, a transfer pending, a transfer refused because Reserve holds less than the amount, and a long account name. The fixture moves no real money.

| State | Title | Body | Action |
| --- | --- | --- | --- |
| No connected accounts | No accounts connected yet | Connect your bank to see cash across your accounts. It takes about two minutes. | Connect an account |
| Transfer refused | That transfer didn’t go through | Reserve ••8890 has $120,000.00 available, less than the $150,000.00 you asked to move. Nothing moved. | Move $120,000.00 instead |

With no accounts, the headline Card keeps its size and shows a dash in place of the figure, so connecting the first account doesn't shift the layout.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject the brand tangerine behind text, tangerine for warnings or decoration, greetings or illustrations in place of the figure, exclamation marks in messages, pill-shaped text fields and more than one default Button per view. Reject bounce or overshoot on money moments, entrance animation on the home figures, capsules that lift on hover and bolding the selected nav item.

## Authored gaps and acceptance

Authored here, with no source value to copy:

- Light and dark values for the 25 shared roles and the four local roles, and the state order of each Button family.
- The number-first home, the transfer flow from the 14-day strip, the summary-sentence pattern, and the copy for the no-accounts and refused-transfer states.
- Geometry built around the headline figure: 32px headline padding, 24px Card and 28px Dialog radius, 16/24/32px capsule padding, and 360/480/640px Dialogs.
- Motion: 120ms states, a 220ms / 160ms Dialog with a 4px rise, and the curves in Geometry and motion.

Deviations from the fintech exploration this recipe adapts:

- The default Button fill is a lighter tangerine (`#FFA36A`) than the brand value, because ink on `#F2661F` reaches only APCA Lc 45. The brand value stays exact for the mark and one chart highlight.
- The dark action fill keeps 75% of its chroma.
- `focus` uses the text color instead of plum.
- `link`, `danger`, `success`, `warning` and `subtle` sit darker in light, and `accent-text` lighter in dark, so every pair clears WCAG AA and the APCA floor on every fill it can sit on. Money in uses `accent-text`.
- Light `line` is an alpha of `text`.
- Payment confirmations have no overshoot.
- Control heights are 32/40/48px, on the 4px grid.

Apply every item in Implementation acceptance below.
Before accepting this system, render the five components together and compare
against this reference lock. Preserve the direction's geometry, density and
hierarchy while fixing accessibility defects; record the changes in its GAPS.md.
No source behavior, runtime compatibility, contrast pass or phone acceptance is
claimed by this recipe.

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
