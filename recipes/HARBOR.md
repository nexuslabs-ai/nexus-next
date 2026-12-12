# Harbor — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Finance operations for a broad audience: approvers, executives and occasional users who review balances, approve payments and leave. Keep everything calm until someone has to decide something, then say exactly what will happen to the money.

Use a cool slate page, white cards with soft shadows, deep teal actions and one apricot "needs you" area per page. A quiet serif sets page titles and headline figures; a hyper-legible sans sets everything people read closely. Comfortable by default; the small size serves month-end close, when finance teams reconcile and process in bulk. Dark mode keeps the same hierarchy with stepped opaque surfaces and pale teal actions.

- Mobbin: [Mercury home](https://mobbin.com/screens/675bf0a8-9737-4edf-997b-7b208bec0a96), [QuickBooks business at a glance](https://mobbin.com/screens/a1576a19-53f6-498d-80a7-02ece64072d8), [Stripe transactions](https://mobbin.com/screens/f576b06e-b290-4864-a0be-2d753324fd1d) and [Airwallex create card](https://mobbin.com/screens/1ba0238f-a8da-405b-ae63-f7b245fc3b35).

The Mobbin screenshots supply product structure. They were retrieved through
the Mobbin MCP during a fintech brand exploration on 12 December 2026 (category
research, three brand directions, then a foundation for each). Source links
above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Money verbs and one attention area | [Mercury home](https://mobbin.com/screens/675bf0a8-9737-4edf-997b-7b208bec0a96) | Keep the most common actions one step from the overview; allow one accent area per page and nothing else tinted |
| Every summary ends in a next step | [QuickBooks business at a glance](https://mobbin.com/screens/a1576a19-53f6-498d-80a7-02ece64072d8) | Each overview Card names its follow-up action; omit the rainbow donut and uneven widget sizes |
| Status as a word with a dot | [Stripe transactions](https://mobbin.com/screens/f576b06e-b290-4864-a0be-2d753324fd1d) | Counts on status filters; never color alone |
| Show the commitment before confirming | [Airwallex create card](https://mobbin.com/screens/1ba0238f-a8da-405b-ae63-f7b245fc3b35) | Dialog restates amount, source account and date before the confirming action |
| Legible figures, teal and apricot | Fintech exploration: of 14 products reviewed, only Mercury set figures apart from text (smaller cents); 4 of 6 core competitors use blue or violet, 2 green | Atkinson Hyperlegible Next separates 0/O and 1/l/I; teal is unclaimed in the category; apricot only marks "needs you" |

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

Proposed brand color: Harbor teal `#1D6B73`, which is also the light `action` value. Grays carry a slight teal tint. Apricot `#F6A25E` is the accent hue; the `accent` marker uses a darker step for 3:1.

| Role | Light | Dark |
| --- | --- | --- |
| page | #F5F8F8 | #0D1416 |
| surface | #FFFFFF | #172024 |
| well | #EBF0F0 | #212C30 |
| field | #FFFFFF | #111A1D |
| surface-hover | #DCE4E5 | #2C393D |
| surface-pressed | #CCD7D9 | #37464A |
| text | #172024 | #F5F8F8 |
| muted | #455459 | #CFD8DA |
| line | rgba(23,32,36,0.12) | #2C383C |
| control-edge | #66777B | #6E8084 |
| action | #1D6B73 | #A9DCDD |
| on-action | #FFFFFF | #0D1416 |
| action-hover | #175860 | #D4EFEF |
| action-pressed | #13474D | #8CCDCF |
| link | #175860 | #A9DCDD |
| focus | #172024 | #F5F8F8 |
| danger | #A6171A | #FECBC4 |
| on-danger | #FFFFFF | #2A0A0A |
| danger-hover | #891214 | #FFE4E1 |
| danger-pressed | #6A080B | #FDB2A8 |
| danger-wash | #FEF4F3 | #3A1A1A |
| success | #3E6101 | #C4E4A5 |
| success-wash | #F1FBE9 | #202A15 |
| warning | #764F03 | #F4D3A8 |
| warning-wash | #FEF5EA | #382A12 |

Local roles, beyond the 25 above. List them in the system's `GAPS.md`.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| subtle | #5E6F73 | #91A0A3 | Metadata on page, surface, well and field. A hovered or pressed row switches its metadata to `muted`. |
| accent | #C96A24 | #F6A25E | The needs-you marker. |
| accent-wash | #FDE7D4 | #3A2412 | The needs-you Card fill. |
| accent-text | #7A3A0C | #FBCFA8 | Labels on the needs-you Card. |

Navigation and headers sit on `surface` and `page`, and no fill is inverse, so the focus outline takes `text` everywhere. Its edges are measured below on every fill it can sit on.

State order, which the States check enforces. Light: default Button hover darker, pressed darker; secondary Button hover darker, pressed darker; destructive Button hover darker, pressed darker. Dark: default Button hover lighter, pressed darker; secondary Button hover lighter, pressed lighter; destructive Button hover lighter, pressed darker.

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Every pair below was measured while authoring, with WCAG 2.x relative luminance and APCA-W3 0.0.98G. The gate stays `pnpm -F ./systems/harbor check` once the system exists. Text needs 4.5:1 and its APCA tier, assigned as in Lime's `color/pairs.ts`; edges need 3:1. All 81 pairs pass in both modes. Rest, hover and pressed fills of each Button family differ pairwise by an OKLab distance of at least 0.0384 (light secondary Button, `well` to `surface-hover`).

| Text or edge | On | Use | Needs | Light | Dark |
| --- | --- | --- | --- | --- | --- |
| `text` | `page` | Body text, titles, field values | body Lc 75 | 15.50:1, Lc 98.9 | 17.42:1, Lc 102.2 |
| `muted` | `page` | Descriptions, hints, placeholders, adornments | body Lc 75 | 7.38:1, Lc 82.8 | 12.84:1, Lc 81.2 |
| `subtle` | `page` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 4.92:1, Lc 71.5 | 6.88:1, Lc 48.7 |
| `link` | `page` | Links | body Lc 75 | 7.56:1, Lc 83.1 | 12.37:1, Lc 79.0 |
| `danger` | `page` | Error text | body Lc 75 | 7.13:1, Lc 80.0 | 12.89:1, Lc 81.6 |
| `success` | `page` | Status labels | ui Lc 60 | 6.75:1, Lc 80.2 | 13.28:1, Lc 83.4 |
| `warning` | `page` | Status labels | ui Lc 60 | 6.80:1, Lc 80.4 | 13.05:1, Lc 82.3 |
| `accent-text` | `page` | Accent labels | ui Lc 60 | 8.07:1, Lc 84.5 | 12.93:1, Lc 81.7 |
| `text` | `surface` | Body text, titles, field values | body Lc 75 | 16.55:1, Lc 103.5 | 15.50:1, Lc 100.9 |
| `muted` | `surface` | Descriptions, hints, placeholders, adornments | body Lc 75 | 7.88:1, Lc 87.3 | 11.42:1, Lc 79.9 |
| `subtle` | `surface` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 5.25:1, Lc 76.1 | 6.12:1, Lc 47.4 |
| `link` | `surface` | Links | body Lc 75 | 8.07:1, Lc 87.7 | 11.01:1, Lc 77.7 |
| `danger` | `surface` | Error text | body Lc 75 | 7.61:1, Lc 84.6 | 11.47:1, Lc 80.3 |
| `success` | `surface` | Status labels | ui Lc 60 | 7.20:1, Lc 84.8 | 11.82:1, Lc 82.1 |
| `warning` | `surface` | Status labels | ui Lc 60 | 7.27:1, Lc 85.0 | 11.61:1, Lc 81.0 |
| `accent-text` | `surface` | Accent labels | ui Lc 60 | 8.61:1, Lc 89.1 | 11.50:1, Lc 80.4 |
| `text` | `well` | Body text, titles, field values | body Lc 75 | 14.39:1, Lc 94.0 | 13.40:1, Lc 98.9 |
| `muted` | `well` | Descriptions, hints, placeholders, adornments | body Lc 75 | 6.85:1, Lc 77.8 | 9.87:1, Lc 78.0 |
| `subtle` | `well` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 4.57:1, Lc 66.6 | 5.29:1, Lc 45.5 |
| `link` | `well` | Links | body Lc 75 | 7.02:1, Lc 78.1 | 9.52:1, Lc 75.8 |
| `danger` | `well` | Error text | body Lc 75 | 6.62:1, Lc 75.0 | 9.92:1, Lc 78.3 |
| `success` | `well` | Status labels | ui Lc 60 | 6.26:1, Lc 75.2 | 10.21:1, Lc 80.2 |
| `warning` | `well` | Status labels | ui Lc 60 | 6.32:1, Lc 75.4 | 10.04:1, Lc 79.1 |
| `accent-text` | `well` | Accent labels | ui Lc 60 | 7.49:1, Lc 79.5 | 9.94:1, Lc 78.5 |
| `text` | `field` | Body text, titles, field values | body Lc 75 | 16.55:1, Lc 103.5 | 16.53:1, Lc 101.6 |
| `muted` | `field` | Descriptions, hints, placeholders, adornments | body Lc 75 | 7.88:1, Lc 87.3 | 12.18:1, Lc 80.7 |
| `subtle` | `field` | Metadata (rows switch it to muted on hover and press) | incidental Lc 45 | 5.25:1, Lc 76.1 | 6.53:1, Lc 48.2 |
| `link` | `field` | Links | body Lc 75 | 8.07:1, Lc 87.7 | 11.74:1, Lc 78.5 |
| `danger` | `field` | Error text | body Lc 75 | 7.61:1, Lc 84.6 | 12.24:1, Lc 81.0 |
| `success` | `field` | Status labels | ui Lc 60 | 7.20:1, Lc 84.8 | 12.60:1, Lc 82.9 |
| `warning` | `field` | Status labels | ui Lc 60 | 7.27:1, Lc 85.0 | 12.38:1, Lc 81.8 |
| `accent-text` | `field` | Accent labels | ui Lc 60 | 8.61:1, Lc 89.1 | 12.27:1, Lc 81.2 |
| `text` | `surface-hover` | Body text, titles, field values | body Lc 75 | 12.83:1, Lc 86.7 | 11.17:1, Lc 95.9 |
| `muted` | `surface-hover` | Hovered- and pressed-row metadata | ui Lc 60 | 6.10:1, Lc 70.5 | 8.23:1, Lc 74.9 |
| `link` | `surface-hover` | Links | ui Lc 60 | 6.26:1, Lc 70.8 | 7.94:1, Lc 72.7 |
| `danger` | `surface-hover` | Error text | ui Lc 60 | 5.90:1, Lc 67.7 | 8.27:1, Lc 75.2 |
| `success` | `surface-hover` | Status labels | ui Lc 60 | 5.58:1, Lc 67.9 | 8.52:1, Lc 77.1 |
| `warning` | `surface-hover` | Status labels | ui Lc 60 | 5.63:1, Lc 68.1 | 8.37:1, Lc 76.0 |
| `accent-text` | `surface-hover` | Accent labels | ui Lc 60 | 6.67:1, Lc 72.2 | 8.29:1, Lc 75.4 |
| `text` | `surface-pressed` | Body text, titles, field values | body Lc 75 | 11.26:1, Lc 78.9 | 9.20:1, Lc 91.9 |
| `muted` | `surface-pressed` | Hovered- and pressed-row metadata | ui Lc 60 | 5.36:1, Lc 62.8 | 6.78:1, Lc 71.0 |
| `link` | `surface-pressed` | Links | ui Lc 60 | 5.49:1, Lc 63.1 | 6.54:1, Lc 68.8 |
| `danger` | `surface-pressed` | Error text | ui Lc 60 | 5.18:1, Lc 60.0 | 6.81:1, Lc 71.3 |
| `success` | `surface-pressed` | Status labels | ui Lc 60 | 4.90:1, Lc 60.2 | 7.01:1, Lc 73.1 |
| `warning` | `surface-pressed` | Status labels | ui Lc 60 | 4.94:1, Lc 60.4 | 6.89:1, Lc 72.0 |
| `accent-text` | `surface-pressed` | Accent labels | ui Lc 60 | 5.86:1, Lc 64.5 | 6.83:1, Lc 71.5 |
| `danger` | `danger-wash` | Label on its wash | ui Lc 60 | 7.05:1, Lc 79.3 | 10.84:1, Lc 79.4 |
| `text` | `danger-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.33:1, Lc 98.2 | 14.65:1, Lc 100.0 |
| `muted` | `danger-wash` | Description on the wash | body Lc 75 | 7.30:1, Lc 82.0 | 10.79:1, Lc 79.1 |
| `success` | `success-wash` | Label on its wash | ui Lc 60 | 6.76:1, Lc 80.4 | 10.68:1, Lc 80.8 |
| `text` | `success-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.54:1, Lc 99.1 | 14.01:1, Lc 99.6 |
| `muted` | `success-wash` | Description on the wash | body Lc 75 | 7.40:1, Lc 83.0 | 10.32:1, Lc 78.6 |
| `warning` | `warning-wash` | Label on its wash | ui Lc 60 | 6.73:1, Lc 79.7 | 9.77:1, Lc 78.6 |
| `text` | `warning-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 15.34:1, Lc 98.2 | 13.04:1, Lc 98.5 |
| `muted` | `warning-wash` | Description on the wash | body Lc 75 | 7.30:1, Lc 82.1 | 9.61:1, Lc 77.5 |
| `accent-text` | `accent-wash` | Label on its wash | ui Lc 60 | 7.20:1, Lc 77.0 | 10.13:1, Lc 78.7 |
| `text` | `accent-wash` | Body text on the wash (invalid field value, banner text) | body Lc 75 | 13.84:1, Lc 91.4 | 13.65:1, Lc 99.1 |
| `muted` | `accent-wash` | Description on the wash | body Lc 75 | 6.59:1, Lc 75.3 | 10.05:1, Lc 78.2 |
| `on-action` | `action` | Default Button label | ui Lc 60 | 6.17:1, Lc 85.6 | 12.37:1, Lc 79.4 |
| `on-action` | `action-hover` | Default Button label | ui Lc 60 | 8.07:1, Lc 92.4 | 15.41:1, Lc 92.5 |
| `on-action` | `action-pressed` | Default Button label | ui Lc 60 | 10.31:1, Lc 97.8 | 10.41:1, Lc 70.0 |
| `on-danger` | `danger` | Destructive Button label | ui Lc 60 | 7.61:1, Lc 89.5 | 12.70:1, Lc 81.2 |
| `on-danger` | `danger-hover` | Destructive Button label | ui Lc 60 | 9.72:1, Lc 95.2 | 15.21:1, Lc 92.2 |
| `on-danger` | `danger-pressed` | Destructive Button label | ui Lc 60 | 12.71:1, Lc 100.6 | 10.57:1, Lc 71.2 |
| `control-edge` | `page` | Field and outline edges | 3:1 | 4.38:1 | 4.50:1 |
| `control-edge` | `surface` | Field and outline edges | 3:1 | 4.68:1 | 4.01:1 |
| `control-edge` | `well` | Field and outline edges | 3:1 | 4.07:1 | 3.46:1 |
| `control-edge` | `field` | Field and outline edges | 3:1 | 4.68:1 | 4.27:1 |
| `focus` | `page` | Focus outline | 3:1 | 15.50:1 | 17.42:1 |
| `focus` | `surface` | Focus outline | 3:1 | 16.55:1 | 15.50:1 |
| `focus` | `well` | Focus outline | 3:1 | 14.39:1 | 13.40:1 |
| `focus` | `field` | Focus outline | 3:1 | 16.55:1 | 16.53:1 |
| `danger` | `page` | Invalid edge | 3:1 | 7.13:1 | 12.89:1 |
| `danger` | `surface` | Invalid edge | 3:1 | 7.61:1 | 11.47:1 |
| `danger` | `well` | Invalid edge | 3:1 | 6.62:1 | 9.92:1 |
| `danger` | `field` | Invalid edge | 3:1 | 7.61:1 | 12.24:1 |
| `focus` | `surface-hover` | Focus outline | 3:1 | 12.83:1 | 11.17:1 |
| `focus` | `surface-pressed` | Focus outline | 3:1 | 11.26:1 | 9.20:1 |
| `focus` | `danger-wash` | Focus outline | 3:1 | 15.33:1 | 14.65:1 |
| `focus` | `accent-wash` | Focus outline | 3:1 | 13.84:1 | 13.65:1 |
| `accent` | `surface` | Accent marker | 3:1 | 3.77:1 | 8.08:1 |

### Typography

Newsreader, Georgia, serif at 500 for page titles 32/40px and headline balances 40/48px with -0.01em tracking and tabular numerals; overview Card figures 30/36px. Newsreader uses its optical-size axis (`font-optical-sizing: auto`). Atkinson Hyperlegible Next, system-ui, sans-serif for body and fields 16/24px at 400; table and dense text 14/20px at 400; labels and buttons 14/20px at 600; card titles 20/28px at 600; metadata 13/18px at 400. Atkinson Hyperlegible Mono, ui-monospace, monospace for references and IDs at 13/18px. All three families are under the SIL Open Font License.

All amounts use tabular numerals: money out in `text` with a true minus sign (U+2212), money in in `link` with a plus sign. Headings and Dialog titles use `text-wrap: balance`; copy uses real ellipses and curly quotes.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 32 / 40 / 48px |
| Control horizontal padding | 12 / 16 / 20px |
| Button / Input / Card / Dialog radius | 8 / 8 / 12 / 16px |
| Card padding / row gap | 24 / 16px |
| Card shadow | light 0 1px 1px rgba(23,32,36,0.04), 0 2px 4px rgba(23,32,36,0.04), 0 6px 16px rgba(23,32,36,0.05); dark none, surfaces step up instead |
| Dialog widths | 400 / 520 / 680px |
| Dialog header, body, footer padding | 24px each |
| Dialog scrim / shadow | rgba(13,20,22,0.40) light, rgba(0,0,0,0.60) dark / 0 1px 2px rgba(23,32,36,0.06), 0 8px 24px rgba(23,32,36,0.10), 0 24px 56px rgba(23,32,36,0.14) |
| State duration | 120ms |
| Dialog enter / exit | 240ms / 180ms (75%); opacity with a scale from 0.97, centered |
| Easing by role | enter cubic-bezier(0.215, 0.61, 0.355, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out |
| Hover-only effects | None. Hover fills use plain `hover:`; a hover-only effect added later sits behind an authored `@media (hover: hover) and (pointer: fine)` |
| Hit area | 40px minimum for every control, whatever the pointer; the 32px size extends its target with a pseudo-element where neighbors allow. Standalone icon actions take 44px. Transaction rows are 44px tall and need no extension |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 8px corners, no shadow. Default is teal with a white label in light, pale teal with a dark label in dark. Secondary uses well, outline a 1px control edge. One default Button per view. A destructive action names what it changes, such as Void payment.
- **Input:** 8px field with a 1px control edge, persistent label above and hint or error beneath. Placeholder text uses `muted`. Amount entry uses tabular numbers and logical end alignment; account numbers and references stay start-aligned in the mono family.
- **InputGroup:** the currency symbol as text at the leading edge, the editable amount, and the currency code as text at the trailing edge, both in `muted`. Neither adornment is focusable and neither enters the editable value.
- **Card:** 12px panel, 24px padding, soft shadow on the light page and stepped surfaces in dark. An overview Card shows a quiet label, the figure in Newsreader 30/36px and one supporting line with sign and period. A transaction-list Card uses flush rows with 16px horizontal and 12px vertical padding, at least 44px tall; a hovered or pressed row takes `surface-hover` or `surface-pressed` and switches its metadata to `muted`. The needs-you Card uses `accent-wash` with an `accent` marker and one named action per item.
- **Dialog:** a 16px panel with 24px padding. The title restates the amount and payee; the description names the source account, the payment date and the cancellation cut-off. Footer: Cancel, then the named action (Approve payment).

Look and feel:

- Motion stays under 300ms, and nothing on the overview plays an entrance on first paint.
- A needs-you item resolved with a pointer fades out over 180ms while the items below move up with a transform, never by animating height. An item resolved from the keyboard leaves at once.
- The focus outline takes the text color of the fill it sits on, never teal.
- Selected nav items and tabs keep their weight; color and a marker carry the state.
- Overview Cards link through a named action, never by making the whole Card a link.
- Buttons with a trailing icon take 2px less padding on that side.
- Lists that take longer than 400ms to load show skeleton rows at the 44px row height.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The overview leads with four summary Cards (cash with a 30-day line, bills due in 7 days, card spend against budget, approvals waiting), then a single needs-you strip in `accent-wash` listing approvals, a returned debit and missing receipts with one action each, then a recent-activity table with counted status filters. Nothing else on the page uses the accent.

## Proving screen and flow

Overview → open the approvals item → review the Pallet & Crate Ltd bill → Approve payment in Dialog → the result is announced outside the button and the item leaves the needs-you strip. Cover nothing waiting, an approval pending, a returned debit whose retry fails and then succeeds, and a long payee name. The fixture moves no real money.

| State | Title | Body | Action |
| --- | --- | --- | --- |
| Nothing waiting | No bills waiting | Forward bills to bills@halden.example or upload a PDF. We’ll read the amount and due date for you. | Upload a bill |
| Returned debit | Payment to Ardent Insurance didn’t go through | The bank returned the $6,115.00 debit on Dec 10 because the payee’s account details changed. Nothing was taken from Operating ••4021. | Update bank details |

The empty state is sized like the filled list, so adding the first bill doesn't shift the layout.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject red or green tints on summary Cards to show change, abbreviated amounts in tables, row actions that appear only on hover, the serif in tables or fields, and illustrations in empty states. Red is for errors only, never for money out. Reject bounce or overshoot, motion over 300ms, entrance animation on page load and weight changes on selection.

## Authored gaps and acceptance

Authored here, with no source value to copy:

- Light and dark values for the 25 shared roles and the four local roles, and the state order of each Button family.
- The needs-you composition, the approval flow, and the copy for its empty and returned-debit states.
- Motion: 120ms states, a 240ms / 180ms Dialog with a scale from 0.97, and the curves in Geometry and motion.

Deviations from the fintech exploration this recipe adapts:

- `muted`, `link`, `danger`, `success` and `warning` sit darker in light, and `subtle` lighter in dark, so every pair clears WCAG AA and the APCA floor on every fill it can sit on.
- `success` is olive green instead of green, so it can't be mistaken for the teal primary.
- The dark default Button is pale teal with a dark label, because the exploration's mid-teal fill gave its label only APCA Lc 46.
- `focus` uses the text color instead of teal.
- Light `line` is an alpha of `text`, so borders recede on every surface.
- Card padding is 24px instead of 20px, to stay on the spacing scale.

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
