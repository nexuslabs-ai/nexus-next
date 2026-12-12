# Columnar — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Accounting and payables work for controllers, AP and AR staff and accountants who live in tables and close the books every month. Put every figure in its column, show how each total was reached, and keep the keyboard faster than the mouse.

Use white ruled sheets, ink actions and hairline rules, with one stamp-magenta signal reserved for items that need a decision. Archivo runs in two widths: expanded for headings and key figures, semi-condensed for table cells. Compact by default. Panels have no shadows; only floating layers do. Dark mode turns actions to paper on near-black sheets with the same rules.

- Mobbin: [YNAB account register](https://mobbin.com/screens/1f1312fb-d1bf-4c55-9957-2a398b4c0931), [Mercury reconciliation](https://mobbin.com/screens/340a46db-da79-4acf-b8bc-f0a0621deed3), [Stripe payment detail](https://mobbin.com/screens/ebf7e9fe-326a-4459-ae16-f94aea16f56b) and [Xero bank reconciliation](https://mobbin.com/screens/b433257a-a7a0-4249-a4a5-04e2681d1432).

The Mobbin screenshots supply product structure. They were retrieved through
the Mobbin MCP during a fintech brand exploration on 12 December 2026 (category
research, three brand directions, then a foundation for each). Source links
above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Spreadsheet-tight register with its equation | [YNAB account register](https://mobbin.com/screens/1f1312fb-d1bf-4c55-9957-2a398b4c0931) | Ruled rows instead of zebra; a header equation explains the headline balance |
| Difference as proof of a closed period | [Mercury reconciliation](https://mobbin.com/screens/340a46db-da79-4acf-b8bc-f0a0621deed3) | Period markers and a running difference; a zero difference closes the period |
| Every total explains itself | [Stripe payment detail](https://mobbin.com/screens/ebf7e9fe-326a-4459-ae16-f94aea16f56b) | A breakdown under a double rule beside the table, not on a separate page |
| Density as a real choice | [Xero bank reconciliation](https://mobbin.com/screens/b433257a-a7a0-4249-a4a5-04e2681d1432) | The only labeled compact switch in the reviewed set; here compact is the default and the large size serves occasional users |
| Ink with a stamp-magenta signal | Fintech exploration: 4 of 6 core competitors use blue or violet, 2 green | Ink keeps attention on figures; magenta, from the approval stamp, marks decisions only and stays apart from danger red |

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

Proposed brand color: stamp magenta `#C01F6A`, used for `accent` and its wash. Ink `#1C1C1A` is a fixed color, not derived from the brand; grays are a barely warm neutral with no brand tint. `focus` uses the text color, so magenta only ever marks a decision.

| Role | Light | Dark |
| --- | --- | --- |
| page | #FFFFFF | #0F0F0E |
| surface | #FFFFFF | #181816 |
| well | #F2F2EF | #232321 |
| field | #FFFFFF | #121211 |
| surface-hover | #E4E4E0 | #2E2E2B |
| surface-pressed | #D3D3CE | #3A3A36 |
| text | #1C1C1A | #F7F7F5 |
| muted | #4E4E4A | #D6D6D1 |
| line | rgba(28,28,26,0.14) | #2B2B28 |
| control-edge | #73736D | #7A7A74 |
| action | #1C1C1A | #F6F6F4 |
| on-action | #FFFFFF | #0F0F0E |
| action-hover | #3A3A37 | #FFFFFF |
| action-pressed | #000000 | #DCDCD7 |
| link | #1C1C1A | #F7F7F5 |
| focus | #1C1C1A | #F7F7F5 |
| danger | #A10200 | #FFCBC3 |
| on-danger | #FFFFFF | #2A0503 |
| danger-hover | #8B0A06 | #FFE4E0 |
| danger-pressed | #6C0101 | #FFAEA2 |
| danger-wash | #FFF4F2 | #3A1512 |
| success | #046136 | #BEE4CA |
| success-wash | #F0FAF3 | #12301F |
| warning | #6F4E00 | #EFD5AB |
| warning-wash | #FDF6EA | #352A12 |

Local roles, beyond the 25 above. List them in the system's `GAPS.md`.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| subtle | #6F6F69 | #9B9B94 | Metadata on page, surface, well and field. A hovered or pressed row switches its metadata to `muted`. |
| accent | #C01F6A | #D4618F | The marker on an item awaiting a decision. |
| accent-wash | #FDF0F6 | #2E0C1D | The fill of a row awaiting a decision. |
| accent-text | #9B1656 | #F6B3D1 | Decision labels, such as the approval count. |

The top navigation sits on `surface` under a 1px `text` rule, and no fill is inverse, so the focus outline takes `text` everywhere. Its edges are measured below on every fill it can sit on.

State order, which the States check enforces. Light: default Button hover lighter, pressed darker; secondary Button hover darker, pressed darker; destructive Button hover darker, pressed darker. Dark: default Button hover lighter, pressed darker; secondary Button hover lighter, pressed lighter; destructive Button hover lighter, pressed darker.

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Every pair below was measured while authoring, with WCAG 2.x relative luminance and APCA-W3 0.0.98G. The gate stays `pnpm -F ./systems/columnar check` once the system exists. Text needs 4.5:1 and its APCA tier, assigned as in Lime's `color/pairs.ts`; edges need 3:1. All 81 pairs pass in both modes. Rest, hover and pressed fills of each Button family differ pairwise by an OKLab distance of at least 0.0275 (dark default Button, `action` to `action-hover`).

| Text or edge | On | Use | Needs | Light | Dark |
| --- | --- | --- | --- | --- | --- |
| `text` | `page` | Body text, titles, field values | body Lc 75 | 17.07:1, Lc 104.0 | 17.88:1, Lc 102.1 |
| `muted` | `page` | Descriptions, hints, placeholders, adornments | body Lc 75 | 8.36:1, Lc 88.9 | 13.15:1, Lc 81.1 |
| `subtle` | `page` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 5.06:1, Lc 74.9 | 6.86:1, Lc 47.6 |
| `link` | `page` | Links | body Lc 75 | 17.07:1, Lc 104.0 | 17.88:1, Lc 102.1 |
| `danger` | `page` | Error text | body Lc 75 | 8.32:1, Lc 86.2 | 13.32:1, Lc 82.0 |
| `success` | `page` | Status labels | ui Lc 60 | 7.59:1, Lc 85.8 | 13.83:1, Lc 84.3 |
| `warning` | `page` | Status labels | ui Lc 60 | 7.59:1, Lc 86.1 | 13.49:1, Lc 82.8 |
| `accent-text` | `page` | Accent labels | ui Lc 60 | 7.95:1, Lc 85.9 | 11.22:1, Lc 71.8 |
| `text` | `surface` | Body text, titles, field values | body Lc 75 | 17.07:1, Lc 104.0 | 16.58:1, Lc 101.4 |
| `muted` | `surface` | Descriptions, hints, placeholders, adornments | body Lc 75 | 8.36:1, Lc 88.9 | 12.19:1, Lc 80.4 |
| `subtle` | `surface` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 5.06:1, Lc 74.9 | 6.36:1, Lc 46.9 |
| `link` | `surface` | Links | body Lc 75 | 17.07:1, Lc 104.0 | 16.58:1, Lc 101.4 |
| `danger` | `surface` | Error text | body Lc 75 | 8.32:1, Lc 86.2 | 12.35:1, Lc 81.2 |
| `success` | `surface` | Status labels | ui Lc 60 | 7.59:1, Lc 85.8 | 12.82:1, Lc 83.6 |
| `warning` | `surface` | Status labels | ui Lc 60 | 7.59:1, Lc 86.1 | 12.51:1, Lc 82.0 |
| `accent-text` | `surface` | Accent labels | ui Lc 60 | 7.95:1, Lc 85.9 | 10.40:1, Lc 71.1 |
| `text` | `well` | Body text, titles, field values | body Lc 75 | 15.22:1, Lc 96.1 | 14.68:1, Lc 99.9 |
| `muted` | `well` | Descriptions, hints, placeholders, adornments | body Lc 75 | 7.45:1, Lc 81.0 | 10.79:1, Lc 78.9 |
| `subtle` | `well` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 4.51:1, Lc 67.1 | 5.63:1, Lc 45.4 |
| `link` | `well` | Links | body Lc 75 | 15.22:1, Lc 96.1 | 14.68:1, Lc 99.9 |
| `danger` | `well` | Error text | body Lc 75 | 7.42:1, Lc 78.3 | 10.93:1, Lc 79.8 |
| `success` | `well` | Status labels | ui Lc 60 | 6.76:1, Lc 78.0 | 11.35:1, Lc 82.1 |
| `warning` | `well` | Status labels | ui Lc 60 | 6.77:1, Lc 78.3 | 11.08:1, Lc 80.6 |
| `accent-text` | `well` | Accent labels | ui Lc 60 | 7.08:1, Lc 78.0 | 9.21:1, Lc 69.6 |
| `text` | `field` | Body text, titles, field values | body Lc 75 | 17.07:1, Lc 104.0 | 17.47:1, Lc 101.9 |
| `muted` | `field` | Descriptions, hints, placeholders, adornments | body Lc 75 | 8.36:1, Lc 88.9 | 12.85:1, Lc 80.9 |
| `subtle` | `field` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 5.06:1, Lc 74.9 | 6.70:1, Lc 47.4 |
| `link` | `field` | Links | body Lc 75 | 17.07:1, Lc 104.0 | 17.47:1, Lc 101.9 |
| `danger` | `field` | Error text | body Lc 75 | 8.32:1, Lc 86.2 | 13.02:1, Lc 81.8 |
| `success` | `field` | Status labels | ui Lc 60 | 7.59:1, Lc 85.8 | 13.51:1, Lc 84.1 |
| `warning` | `field` | Status labels | ui Lc 60 | 7.59:1, Lc 86.1 | 13.19:1, Lc 82.6 |
| `accent-text` | `field` | Accent labels | ui Lc 60 | 7.95:1, Lc 85.9 | 10.97:1, Lc 71.6 |
| `text` | `surface-hover` | Body text, titles, field values | body Lc 75 | 13.39:1, Lc 87.9 | 12.70:1, Lc 97.9 |
| `muted` | `surface-hover` | Hovered- and pressed-row metadata | ui Lc 60 | 6.56:1, Lc 72.8 | 9.34:1, Lc 76.9 |
| `link` | `surface-hover` | Links | ui Lc 60 | 13.39:1, Lc 87.9 | 12.70:1, Lc 97.9 |
| `danger` | `surface-hover` | Error text | ui Lc 60 | 6.53:1, Lc 70.1 | 9.46:1, Lc 77.7 |
| `success` | `surface-hover` | Status labels | ui Lc 60 | 5.95:1, Lc 69.8 | 9.82:1, Lc 80.1 |
| `warning` | `surface-hover` | Status labels | ui Lc 60 | 5.96:1, Lc 70.1 | 9.58:1, Lc 78.5 |
| `accent-text` | `surface-hover` | Accent labels | ui Lc 60 | 6.23:1, Lc 69.8 | 7.97:1, Lc 67.6 |
| `text` | `surface-pressed` | Body text, titles, field values | body Lc 75 | 11.36:1, Lc 78.2 | 10.65:1, Lc 94.7 |
| `muted` | `surface-pressed` | Hovered- and pressed-row metadata | ui Lc 60 | 5.56:1, Lc 63.0 | 7.83:1, Lc 73.7 |
| `link` | `surface-pressed` | Links | ui Lc 60 | 11.36:1, Lc 78.2 | 10.65:1, Lc 94.7 |
| `danger` | `surface-pressed` | Error text | ui Lc 60 | 5.54:1, Lc 60.3 | 7.93:1, Lc 74.5 |
| `success` | `surface-pressed` | Status labels | ui Lc 60 | 5.05:1, Lc 60.0 | 8.24:1, Lc 76.9 |
| `warning` | `surface-pressed` | Status labels | ui Lc 60 | 5.05:1, Lc 60.3 | 8.04:1, Lc 75.3 |
| `accent-text` | `surface-pressed` | Accent labels | ui Lc 60 | 5.29:1, Lc 60.1 | 6.68:1, Lc 64.4 |
| `danger` | `danger-wash` | Label on its wash | ui Lc 60 | 7.72:1, Lc 80.9 | 11.25:1, Lc 79.9 |
| `text` | `danger-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.83:1, Lc 98.8 | 15.11:1, Lc 100.1 |
| `muted` | `danger-wash` | Description on the wash | body Lc 75 | 7.75:1, Lc 83.6 | 11.11:1, Lc 79.1 |
| `success` | `success-wash` | Label on its wash | ui Lc 60 | 7.11:1, Lc 81.3 | 10.31:1, Lc 80.7 |
| `text` | `success-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.99:1, Lc 99.4 | 13.33:1, Lc 98.5 |
| `muted` | `success-wash` | Description on the wash | body Lc 75 | 7.83:1, Lc 84.3 | 9.81:1, Lc 77.5 |
| `warning` | `warning-wash` | Label on its wash | ui Lc 60 | 7.07:1, Lc 81.2 | 9.91:1, Lc 79.0 |
| `text` | `warning-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.89:1, Lc 99.0 | 13.13:1, Lc 98.3 |
| `muted` | `warning-wash` | Description on the wash | body Lc 75 | 7.78:1, Lc 83.9 | 9.66:1, Lc 77.3 |
| `accent-text` | `accent-wash` | Label on its wash | ui Lc 60 | 7.18:1, Lc 78.9 | 10.36:1, Lc 70.8 |
| `text` | `accent-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.42:1, Lc 97.0 | 16.50:1, Lc 101.1 |
| `muted` | `accent-wash` | Description on the wash | body Lc 75 | 7.55:1, Lc 81.9 | 12.14:1, Lc 80.1 |
| `on-action` | `action` | Default Button label | ui Lc 60 | 17.07:1, Lc 106.3 | 17.72:1, Lc 100.1 |
| `on-action` | `action-hover` | Default Button label | ui Lc 60 | 11.41:1, Lc 100.0 | 19.18:1, Lc 105.5 |
| `on-action` | `action-pressed` | Default Button label | ui Lc 60 | 21.00:1, Lc 107.9 | 13.94:1, Lc 84.8 |
| `on-danger` | `danger` | Destructive Button label | ui Lc 60 | 8.32:1, Lc 91.0 | 13.00:1, Lc 81.5 |
| `on-danger` | `danger-hover` | Destructive Button label | ui Lc 60 | 9.80:1, Lc 95.1 | 15.54:1, Lc 92.3 |
| `on-danger` | `danger-pressed` | Destructive Button label | ui Lc 60 | 12.79:1, Lc 100.4 | 10.55:1, Lc 70.1 |
| `control-edge` | `page` | Field and outline edges | 3:1 | 4.77:1 | 4.44:1 |
| `control-edge` | `surface` | Field and outline edges | 3:1 | 4.77:1 | 4.12:1 |
| `control-edge` | `well` | Field and outline edges | 3:1 | 4.25:1 | 3.65:1 |
| `control-edge` | `field` | Field and outline edges | 3:1 | 4.77:1 | 4.34:1 |
| `focus` | `page` | Focus outline | 3:1 | 17.07:1 | 17.88:1 |
| `focus` | `surface` | Focus outline | 3:1 | 17.07:1 | 16.58:1 |
| `focus` | `well` | Focus outline | 3:1 | 15.22:1 | 14.68:1 |
| `focus` | `field` | Focus outline | 3:1 | 17.07:1 | 17.47:1 |
| `danger` | `page` | Invalid edge | 3:1 | 8.32:1 | 13.32:1 |
| `danger` | `surface` | Invalid edge | 3:1 | 8.32:1 | 12.35:1 |
| `danger` | `well` | Invalid edge | 3:1 | 7.42:1 | 10.93:1 |
| `danger` | `field` | Invalid edge | 3:1 | 8.32:1 | 13.02:1 |
| `focus` | `surface-hover` | Focus outline | 3:1 | 13.39:1 | 12.70:1 |
| `focus` | `surface-pressed` | Focus outline | 3:1 | 11.36:1 | 10.65:1 |
| `focus` | `danger-wash` | Focus outline | 3:1 | 15.83:1 | 15.11:1 |
| `focus` | `accent-wash` | Focus outline | 3:1 | 15.42:1 | 16.50:1 |
| `accent` | `surface` | Accent marker | 3:1 | 5.76:1 | 5.00:1 |

### Typography

Archivo, system-ui, sans-serif throughout. Page titles 22/28px at 800 and card and rail titles 16/22px at 700, both at 125% width; key figures 26/34px at 700, 125% width, tabular numerals. Body and fields 16/24px at 400, 100% width; labels and buttons 13/16px at 600; table cells and in-table amounts 13/18px at 400 and 500, 87.5% width (semi-condensed), tabular numerals; metadata 13/18px at 400. IBM Plex Mono, ui-monospace, monospace for code and token exports only; references stay in Archivo so they align with amounts. Both families are under the SIL Open Font License.

Amounts are in `text`. Money out is written in parentheses; positive amounts reserve the closing parenthesis width so decimals align. Headings and Dialog titles use `text-wrap: balance`; copy uses real ellipses and curly quotes. The font subset adds the key-hint glyphs ↵ and ⌘.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 30 / 36 / 44px |
| Control horizontal padding | 8 / 12 / 16px |
| Button / Input / Card / Dialog radius | 2 / 2 / 0 / 4px |
| Card padding / row gap | 16 / 8px |
| Table row / header rule / total rule | 28px minimum / 1px text / 3px double text |
| Dialog widths | 400 / 560 / 720px |
| Dialog header, body, footer padding | 16px each |
| Dialog scrim / shadow | rgba(15,15,14,0.32) light, rgba(0,0,0,0.60) dark / 0 0 0 1px text, 0 2px 4px rgba(28,28,26,0.06), 0 18px 36px rgba(28,28,26,0.12) |
| State duration | 100ms |
| Dialog enter / exit | 140ms / 100ms (71%) when opened with a pointer; opacity alone, centered; at once when opened from the keyboard |
| Easing by role | enter cubic-bezier(0.165, 0.84, 0.44, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | Opted out: no Button scales. Columnar's tables and toolbars are used hundreds of times a day, mostly by keyboard, so press feedback is the pressed fill alone |
| Hover-only effects | None. Hover fills use plain `hover:`, and table-row hover changes at once; a hover-only effect added later sits behind an authored `@media (hover: hover) and (pointer: fine)` |
| Keyboard-initiated changes | No transition: row focus, selection, the rail, menus and a Dialog opened by a shortcut |
| Hit area | 40px minimum for every control, whatever the pointer; the 30px and 36px sizes extend their target with a pseudo-element, shrinking where neighbors would overlap. Standalone icon actions take 44px. Table rows are the exception: 28px tall, with the whole row as the target |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 2px corners, no shadow. Default is ink with a white label in light and paper with an ink label in dark. One default Button per view; toolbar actions are secondary or ghost and may show their key after the label in `muted` (Approve A). Secondary uses well, outline a 1px control edge. A destructive action names what it changes.
- **Input:** 2px field with a 1px control edge, label above, hint or error beneath. Field text stays 16px even at the 30px size; placeholder text uses `muted`. Amount entry uses tabular numbers and logical end alignment; parentheses are a display format and never enter the editable value.
- **InputGroup:** the currency code as text at the leading edge, the editable amount, and an optional account suffix as text, both in `muted`. Adornments are not focusable.
- **Card:** a sheet with no radius, a 1px line edge, no shadow and 16px padding. The figure strip is one Card divided by 1px vertical rules, each cell a label, a key figure and a change line. A ledger-table Card has a 1px text-color rule under its header, 28px rows, and a totals row under a 3px double rule. A hovered or pressed row takes `surface-hover` or `surface-pressed` and switches its metadata to `muted`; a row awaiting a decision takes `accent-wash`.
- **Dialog:** a 4px panel with a 1px text-color edge, 16px padding and a shadow. The title carries the count and total (Approve 3 payments, 34,005.50?); the description names the debited account and the cut-off with its time zone. Footer: Cancel, then the action repeating the count. A destructive action sits at the far start of the footer, apart from both.

Look and feel:

- Motion is fast: 100ms states and a 140ms Dialog, and nothing a keyboard shortcut opens animates.
- Row hover and row focus change at once, because people move through hundreds of rows a day.
- The focus outline takes the text color of the fill it sits on, never magenta.
- Selected rows and tabs keep their weight.
- Totals and the count of items awaiting a decision update in place.
- Lists that take longer than 400ms to load show skeleton rows at the 28px row height, with no shimmer.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A ledger table with a detail rail. Selecting a row opens a 340px rail beside the table that shows how the amount was reached (invoice amount × rate, plus fees, equals the debit, under a double rule) and the item's history with who approved it and when. J and K move between rows, A approves, E codes, Enter opens the rail and Escape closes it. These keys act only while focus is inside the ledger table, never while a field, menu or Dialog holds focus. Below 1280px the rail overlays the table; below 768px it becomes a separate view with Back to ledger and restored row focus.

## Proving screen and flow

Ledger → move with the keyboard to a foreign-currency wire → open the rail and read the conversion → select three payments → approve them in Dialog → the totals row and the count of items awaiting a decision update. Cover no unreconciled items, an approval pending, an approval refused after the cut-off, a long counterparty and a mixed-currency table. Confirm that J, K, A, E, Enter and Escape produce no animation frames. The fixture moves no real money.

| State | Title | Body | Action |
| --- | --- | --- | --- |
| No unreconciled items | No unreconciled items, Dec 1–12 | Bank lines and ledger entries match. The next statement imports Dec 15 at 06:00 ET. | View reconciled items |
| Returned debit | Debit returned: AD-10417 | Ardent Insurance, (6,115.00), Dec 10. Return code R02: payee account closed. Not posted to the ledger. | Update payee |

The empty state is sized like the filled table, so the first import doesn't shift the layout.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject shadows on panels, centered numbers, magenta for decoration or charts, type below 13px to fit one more column, zebra striping that competes with the rules, and amounts without a currency when a table mixes currencies. Reject animation on anything a shortcut triggers, sliding rails, shimmer on skeletons, and press or hover scale on any element. Menus and popovers still scale from their trigger, as the shared rules require.

## Authored gaps and acceptance

Authored here, with no source value to copy:

- Light and dark values for the 25 shared roles and the four local roles, and the state order of each Button family.
- The ledger table with its detail rail, the keyboard map and its focus scope, and the copy for the empty and returned-debit states.
- Motion: 100ms states, a 140ms / 100ms Dialog that fades without moving, and the curves in Geometry and motion.

Deviations from the shared rules and from the fintech exploration this recipe adapts:

- Opts out of the shared press scale, because Columnar is dense and keyboard-first.
- Table-row hover changes at once instead of over the state duration.
- Field text is 16px while table cells stay 13px, and control heights are 30/36/44px.
- `focus` uses the text color instead of stamp magenta, so magenta marks decisions only.
- `subtle`, `danger`, `success`, `warning` and `accent-text` sit darker in light, and `subtle` and `action` shift in dark, so every pair clears WCAG AA and the APCA floor on every fill it can sit on and every Button state stays distinct.
- Light `line` is an alpha of `text`, and dark `accent` carries 20% less chroma.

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
