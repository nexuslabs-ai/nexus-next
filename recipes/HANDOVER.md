# Handover — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Field service, multi-site operations and purchase requests with many occasional users. Tell each person what changed, what is theirs and what to do next, in plain words.

Use a warm stone workspace with white panels, a harbor-teal header band, 8px controls, 12px panels and pill-shaped statuses. Marigold appears only where something is assigned to the person looking. Rows are 44px with two-line cells. Dark mode keeps the same calm hierarchy on a warm near-black.

- Refero: not available when this recipe was prepared; there is no style record.
- Mobbin: [Vanta sectioned setup guide](https://mobbin.com/screens/cdb77e49-f11b-4c36-939c-de5d6b041c4f), [Attio empty records with import and connect](https://mobbin.com/screens/fc16f33c-52ee-4b44-87d9-f3910c31ed33), [Square workday with a stated time zone](https://mobbin.com/screens/9eba6531-f7ba-44e9-b6c0-07ccf28d85c8), [Fresha no results with active filters](https://mobbin.com/screens/bc998ffa-9e96-4deb-98db-c8f798a001ee) and [Expensify inline hold reason](https://mobbin.com/screens/12345ff2-c224-44e5-991a-40687977ea94).
- Public product pages: [Flexport role-based dashboard](https://www.flexport.com/blog/platform-updates-put-more-control-in-users-hands-and-create-a-personalized/) (2020), [project44 exception tasks](https://www.project44.com/blog/in-platform-collaboration-the-key-to-efficient-exception-management/) and [ServiceTitan Anvil2](https://anvil.servicetitan.com/docs/about-anvil2). Their figures are vendor claims and are not repeated here.

The Mobbin screenshots supply product structure. The public product pages describe
category behavior in the vendors' own words. There is no Refero record. Source links
above and the private ops artifacts ([category research](https://claude.ai/artifact/48fvb94cETy1znbUH6NfEw),
[direction comparison](https://claude.ai/artifact/Ha2djJUd6XsEaapN3fciZ8) and
[foundation](https://claude.ai/artifact/NcvjQGfP3CfrnMFHoheYBC#handover)) are the
reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| A plain sentence, then one action | project44 exception tasks; Expensify screenshot | Each exception reads as what happened and what to do; no codes without an explanation |
| Marigold means "yours" | Flexport role-based dashboard | One cue for assignment, kept apart from warnings and promotions |
| Hyperlegible type and 44px rows | Category research: occasional and outside users; ServiceTitan Anvil2 | Atkinson Hyperlegible Next with two-line cells; compact 36px rows stay available |
| Time zone stated once, in the header | Square screenshot | "Times are Pacific" sits in the header band, not in every cell |
| Empty states give the next step | Attio and Fresha screenshots; Vanta setup guide | Separate "nothing needs you" from "no matches" and offer the action |

## Foundations

### Semantic colors

Use these names locally within the new system; they do not add keys to shared
packages. The palette below is an authored reference. Following the separate-system design,
the implementation derives color rules from it, supplies a fixed brand list, and
checks every listed brand in both modes. Exact colors may change to meet contrast.
The component rules below define
how each interactive state consumes these roles. Place success/warning/danger text
on its matching wash and include a visible label/icon. Do not reuse status colors
as site categories, series colors or decoration.

| Role | Light | Dark |
| --- | --- | --- |
| page | #F0EEEA | #171513 |
| surface | #FFFFFF | #24211E |
| well | #F8F7F5 | #35312D |
| field | #FFFFFF | #24211E |
| surface-hover | #E1DDD6 | #403C36 |
| surface-pressed | #D5D0C8 | #4B4640 |
| text | #24211E | #F0EEEA |
| muted | #4B4640 | #E1DDD6 |
| line | #E1DDD6 | #35312D |
| control-edge | #7F786D | #A39C90 |
| action | #0B6E69 | #3CC2B5 |
| on-action | #FFFFFF | #171513 |
| action-hover | #00524E | #79D8CC |
| action-pressed | #003C39 | #ABE9E1 |
| link | #00524E | #ABE9E1 |
| focus | #24211E | #F0EEEA |
| danger | #821711 | #FFCDC6 |
| on-danger | #FFFFFF | #3D100C |
| danger-hover | #5C1611 | #FFE6E3 |
| danger-pressed | #3D100C | #FFF4F2 |
| danger-wash | #FFF4F2 | #3D100C |
| success | #04552C | #B7E9C8 |
| success-wash | #EFFAF2 | #0B2816 |
| warning | #623D00 | #FFD47E |
| warning-wash | #FFF6E4 | #341B00 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Handover also needs these local roles. They stay inside the system and are listed
in its GAPS.md when it is built.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| accent | #F5B700 | #F5B700 | "Yours to act on" chips and counts |
| on-accent | #24211E | #24211E | Text on accent fills |
| selected | #ECFAF8 | #002826 | Selected rows and items |
| info | #204384 | #CADBFF | Information text and icons |
| info-wash | #F3F7FF | #11213E | Information wash |
| nav | #F8F7F5 | #171513 | Navigation background |
| nav-text | #4B4640 | #E1DDD6 | Navigation items, and focus on the nav |
| nav-active | #ECFAF8 | #002826 | Current navigation item |
| nav-active-text | #00524E | #ABE9E1 | Text of the current navigation item, and focus on it |
| header | #0B6E69 | #003C39 | Page header band |
| header-text | #FFFFFF | #F0EEEA | Text on the header band, and focus on it |

Accent is marigold and means "yours to act on": the needs-you count and owner
chips, always with dark text. Warning reuses the marigold scale only as text on
its own wash, never as the bright chip. Teal sits near success green, so success
always carries its check icon. Info stays blue so it never competes with teal
actions.

Focus is a 2px outline in the text role of the fill it sits on: text on page,
surface, well, field and selected rows, nav-text on the nav, nav-active-text on
the current nav item and header-text on the header band. Each of those edges is in
the pair table below.

Where each role comes from:

| Role | Source |
| --- | --- |
| page | `color.bg.canvas` |
| surface, field | `color.bg.surface` |
| well | `color.bg.subtle` |
| line | `color.border.default` |
| control-edge | `color.border.strong` |
| text, muted, link | `color.text.default`, `color.text.muted`, `color.text.link` |
| action, on-action, action-hover | `color.primary.default`, `color.text.on-primary`, `color.primary.hover` |
| focus | The text role of the fill it sits on, not `color.border.focus` |
| Status roles | Each status's `text`, `bg`, `solid` and `on-solid` tokens |
| surface-hover | Derived: the midpoint of well and the next neutral step, or that whole step where the midpoint sat too close to its neighbors |
| surface-pressed | Derived: the next neutral step, or the midpoint of the next two steps where a whole step was too dark for text |
| action-pressed | Derived: one step past action-hover |
| danger-hover, danger-pressed | Derived: one and two steps past danger |

Values that moved from these sources are listed under Authored gaps and acceptance.

Proposed brand list: harbor teal #0B6E69 first. The brand color drives action,
link, selected and the header band. Stone, marigold and the status colors stay
fixed colors.

### Typography

Atkinson Hyperlegible Next, 'Atkinson Hyperlegible', system-ui, sans-serif for everything people read: body and table cells 15/22px at 400; labels and buttons 15/22px at 700; card title 17/24px at 700; section heading 20/28px at 700; page title 26/32px at 700; metadata 13/18px at 400. Field values 16/24px. Tabular figures in tables, inputs, due times and counts. Needs-you sentences and Dialog descriptions stop at 65 characters a line; titles use `text-wrap: balance`. IDs stay in this family; its distinct I, l, 1, 0 and O make them safe to read aloud. IBM Plex Mono, ui-monospace, monospace for integration settings and logs only. Both families are OFL fonts.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 36 / 40 / 48px |
| Control horizontal padding | 12 / 16 / 20px |
| Control / Card / Dialog radius | 8 / 12 / 12px |
| Card padding / row gap | 16 / 14px |
| Dialog widths | 400 / 520 / 640px |
| Dialog header, body, footer padding | 24px each |
| State duration | 120ms |
| Dialog enter / exit | 240ms / 180ms; opacity with a 4px rise, centered |
| Easing by role | enter cubic-bezier(0.2, 0.8, 0.2, 1); exit cubic-bezier(0.32, 0, 0.67, 0); move cubic-bezier(0.37, 0, 0.63, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out |
| Hover-only effects | An interactive Card's floating-shadow fade, behind `@media (hover: hover) and (pointer: fine)`, written as an authored media query. Plain hover fills use the plain `hover:` variant |
| Table row height, compact / comfortable | 36 / 44px; comfortable is the default. Tables are native page markup, not one of the five components |
| Status radius | 999px (pill) |
| Line / control-edge / focus width | 1 / 1 / 2px |
| Resting shadow | Light 0 0 0 1px rgba(36,33,30,0.04), 0 1px 2px rgba(36,33,30,0.06); dark 0 0 0 1px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.3) |
| Floating shadow | Light 0 1px 2px rgba(36,33,30,0.06), 0 4px 8px rgba(36,33,30,0.08), 0 12px 24px rgba(36,33,30,0.10); dark 0 1px 2px rgba(0,0,0,0.3), 0 4px 8px rgba(0,0,0,0.3), 0 12px 24px rgba(0,0,0,0.4) |
| Overlay shadow | Light 0 2px 4px rgba(36,33,30,0.08), 0 8px 16px rgba(36,33,30,0.12), 0 24px 48px rgba(36,33,30,0.16); dark 0 2px 4px rgba(0,0,0,0.3), 0 8px 16px rgba(0,0,0,0.4), 0 24px 48px rgba(0,0,0,0.45) |
| Interaction states | Hover, selected and current states change color, never font weight, so text never reflows |
| Press | A pointer press shows the pressed fill at once and eases it back over 120ms, and the action fires on release. Keyboard activation shows and clears the pressed fill at once |
| Hit areas | Controls have at least a 40px hit area and standalone icon actions 44px, for every input type. Compact 36px controls extend theirs with a pseudo-element wherever it does not overlap a neighbor |
| Pending | The arc turns once every 700ms, linear, beside a plain status line ("Uploading invoice.pdf") |
| Arriving and resolved items | An arriving item fades in and rises 4px over 200ms on the enter curve. A resolved item fades out over 150ms on the exit curve. The items below then move up by transform over 200ms on the move curve, never by animating height |
| Card hover | Behind the hover query, an interactive card fades in the floating shadow over 120ms. The shadow sits on its own layer, so only opacity animates, and the card never moves or scales |
| Icons | Lucide 0.469.0, 2px stroke, round caps |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 8px corners. Default is harbor teal with the on-action label, white in light and stone 950 in dark; secondary sits on surface with the control edge. Buttons are never pills, because pills mean status. Labels say exactly what happens ("Upload invoice", "Choose another file"). Press darkens the fill at once and scales the button to 0.96.
- **Input:** an 8px field with a label above and a hint below written as a plain sentence. Errors say what happened and how to fix it. Field text is 16px.
- **InputGroup:** a received-quantity field with the expected amount as trailing text ("of 8 pallets expected"). The adornment is not focusable, and the error names the expected amount when the value exceeds it.
- **Card:** the needs-you item: a 12px panel with the resting shadow, an icon in a soft status circle, a plain sentence of what happened, one action and a marigold "Yours" chip when it is assigned to the viewer. The action is the default Button only on the most urgent item, as the signature composition sets out. Summary cards use the same frame without the chip and open through their title link, not a link around the whole card. On a hover-capable pointer, hovering one fades in the floating shadow.
- **Dialog:** a 12px panel with the floating shadow. The title is the question being decided ("Send this invoice to the broker?"), and the description is a full sentence ("invoice.pdf goes to the customs broker for shipment 20433, who files the entry."). The footer holds a secondary "Choose another file" and the default "Send invoice". Scrim rgba(36,33,30,0.4) light, rgba(0,0,0,0.6) dark. It and its scrim enter over 240ms on the enter curve, the panel rising 4px, and leave over 180ms on the exit curve with opacity alone. It stays centered and never scales.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A needs-you note under a teal header band. The band greets the person, names the site and time zone and shows four key figures. Below it, one panel splits into the items assigned to them, each a sentence, an action and a due time. Only the most urgent item's action is the default Button; the others are secondary, so one primary shows at a time. Items already there on page load don't animate in; only items that arrive later fade in. With nothing assigned, the panel keeps its height and says so. The full table follows with two-line cells: shipment ID over origin. This is an authored page composition, not a new mandatory Card part.

## Proving screen and flow

Needs-you note → open the customs hold → upload the invoice in Dialog → the file is too large → choose another file → submit → confirm in plain words and fade the item away while its gap closes. Cover nothing needing the person, an upload failure that keeps their choice, a pending upload and a tablet-width pass.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject marigold for warnings, promotions or general highlights; error codes without an explanation; exclamation marks for routine delays; celebratory animation; hit areas under 40px; sentences truncated into one-line cells; and the category's default blue chrome.

## Authored gaps and acceptance

Authored in this recipe, with no source in the published foundation:

- The dark theme.
- The derived roles surface-hover, surface-pressed, action-pressed, danger-hover and danger-pressed.
- The large control size, control padding, and the Dialog widths, padding and scrim.
- The InputGroup and Dialog anatomy, all plain-language copy and the proving flow.

Deviations from the published foundation:

- Editable text is 16px; the foundation used 15px.
- Navigation follows the 768px rule below; the foundation used breakpoints at 600, 960 and 1440px.
- The inverse and on-inverse roles are dropped: they served only the Toast and tooltip, which are not among the five components.
- The foundation's Select, Table, Badge and Toast are not among the five components. Tables are native page markup.
- The foundation's accent-wash is dropped: it equaled warning-wash, so "yours" would have read as a warning.
- These colors moved to meet the contrast floors or the focus rule:

| Role | Mode | Was | Now | Why |
| --- | --- | --- | --- | --- |
| surface-hover | light | midpoint of stone 50 and 100 #F4F2F0 | stone 200 #E1DDD6 | The midpoint sat 0.013–0.014 from its neighbors, under 0.02 |
| surface-pressed | light | stone 100 #F0EEEA | midpoint of stone 200 and 300 #D5D0C8 | Stone 300 left muted, link and status text at Lc 48.3–57.8 when pressed |
| muted | light | stone 600 #635D54 | stone 700 #4B4640 | Lc 72.3 on the page |
| link | light | teal 700 #0B6E69 | teal 800 #00524E | Lc 70 on the page |
| focus | light | teal 700 #0B6E69 | stone 900 #24211E | Focus takes the text role of its fill, never a brand color |
| danger | light | red 700 #B3261E | red 800 #821711 | Lc 70.8 on the page |
| danger-hover | light | red 800 #821711 | red 900 #5C1611 | Follows danger, one step past it |
| danger-pressed | light | red 900 #5C1611 | red 950 #3D100C | Follows danger, two steps past it |
| success | light | green 700 #23693F | green 800 #04552C | Lc 72.5 on the page |
| warning | light | marigold 700 #7C5300 | marigold 800 #623D00 | Lc 73.1 on the page |
| info | light | blue 700 #2957AD | blue 800 #204384 | Lc 73.3 on the page |
| muted | dark | stone 300 #C9C3B9 | stone 200 #E1DDD6 | Lc 65–70 |
| control-edge | dark | stone 500 #7F786D | stone 400 #A39C90 | 2.95:1 on the well |
| link | dark | teal 300 #79D8CC | teal 200 #ABE9E1 | Lc 71–72 |
| focus | dark | teal 300 #79D8CC | stone 100 #F0EEEA | Focus takes the text role of its fill, never a brand color |
| danger | dark | red 300 #FFABA1 | red 200 #FFCDC6 | Lc 63.5–68 |
| danger-hover | dark | red 200 #FFCDC6 | red 100 #FFE6E3 | Follows danger, one step past it |
| danger-pressed | dark | red 100 #FFE6E3 | red 50 #FFF4F2 | Follows danger, two steps past it |
| success | dark | green 300 #8ED8A9 | green 200 #B7E9C8 | Lc 71 |
| warning | dark | marigold 300 #F5B700 | marigold 200 #FFD47E | Lc 67 |
| info | dark | blue 300 #A8C4FF | blue 200 #CADBFF | Lc 68.4 on its wash |
| nav-text | dark | stone 300 #C9C3B9 | stone 200 #E1DDD6 | Lc 69.9 on the nav |

Brand and accent fills:

- Harbor teal #0B6E69 takes white at Lc 85.2 (6.09:1); ink reaches only Lc 21.
- In dark, no text reaches the body floor on the teal action fills: the best label reaches Lc 61.2 on teal 400 #3CC2B5 and Lc 74.3 on teal 300 #79D8CC. Button labels are ui text, so the stone 950 on-action label passes at Lc 60.04, and no body text sits on a teal fill.
- Marigold #F5B700 takes white at only Lc 37.2 and ink at Lc 67.7. Only the short bold "Yours" label and the needs-you count sit on it, at the ui tier; body text about ownership sits beside the chip on surface.

Contrast pairs, measured on the hex values above with the APCA 0.0.98G-4g constants that `systems/lime/color/engine/measure.ts` uses and the WCAG 2 ratio. Body text needs Lc 75 and 4.5:1, ui text Lc 60 and 4.5:1, edges 3:1, and neighboring rest, hover and pressed fills an OKLab distance of 0.02. All 93 pairs pass in light and in dark.

| Pair | Needs | Light | Dark |
| --- | --- | --- | --- |
| text on page | Lc 75, 4.5:1 | Lc 93.0, 13.82:1 | Lc 96.0, 15.72:1 |
| muted on page | Lc 75, 4.5:1 | Lc 81.6, 8.06:1 | Lc 85.4, 13.46:1 |
| link on page | Lc 75, 4.5:1 | Lc 80.3, 7.82:1 | Lc 85.3, 13.42:1 |
| danger on page | Lc 75, 4.5:1 | Lc 81.9, 8.71:1 | Lc 82.4, 12.83:1 |
| success on page | Lc 75, 4.5:1 | Lc 80.1, 7.74:1 | Lc 85.4, 13.44:1 |
| warning on page | Lc 75, 4.5:1 | Lc 81.9, 8.29:1 | Lc 83.2, 12.98:1 |
| info on page | Lc 75, 4.5:1 | Lc 81.8, 8.25:1 | Lc 83.6, 13.08:1 |
| text on surface | Lc 75, 4.5:1 | Lc 103.0, 16.01:1 | Lc 94.5, 13.82:1 |
| muted on surface | Lc 75, 4.5:1 | Lc 91.6, 9.34:1 | Lc 83.9, 11.83:1 |
| link on surface | Lc 75, 4.5:1 | Lc 90.4, 9.06:1 | Lc 83.8, 11.80:1 |
| danger on surface | Lc 75, 4.5:1 | Lc 91.9, 10.10:1 | Lc 80.9, 11.29:1 |
| success on surface | Lc 75, 4.5:1 | Lc 90.1, 8.97:1 | Lc 83.9, 11.82:1 |
| warning on surface | Lc 75, 4.5:1 | Lc 92.0, 9.60:1 | Lc 81.7, 11.42:1 |
| info on surface | Lc 75, 4.5:1 | Lc 91.8, 9.56:1 | Lc 82.1, 11.51:1 |
| text on well | Lc 75, 4.5:1 | Lc 98.2, 14.96:1 | Lc 91.3, 11.13:1 |
| muted on well | Lc 75, 4.5:1 | Lc 86.8, 8.72:1 | Lc 80.7, 9.53:1 |
| link on well | Lc 75, 4.5:1 | Lc 85.6, 8.47:1 | Lc 80.6, 9.50:1 |
| danger on well | Lc 75, 4.5:1 | Lc 87.2, 9.43:1 | Lc 77.8, 9.09:1 |
| success on well | Lc 75, 4.5:1 | Lc 85.4, 8.38:1 | Lc 80.7, 9.52:1 |
| warning on well | Lc 75, 4.5:1 | Lc 87.2, 8.97:1 | Lc 78.5, 9.19:1 |
| info on well | Lc 75, 4.5:1 | Lc 87.0, 8.93:1 | Lc 79.0, 9.26:1 |
| text on field | Lc 75, 4.5:1 | Lc 103.0, 16.01:1 | Lc 94.5, 13.82:1 |
| muted on field | Lc 75, 4.5:1 | Lc 91.6, 9.34:1 | Lc 83.9, 11.83:1 |
| link on field | Lc 75, 4.5:1 | Lc 90.4, 9.06:1 | Lc 83.8, 11.80:1 |
| danger on field | Lc 75, 4.5:1 | Lc 91.9, 10.10:1 | Lc 80.9, 11.29:1 |
| success on field | Lc 75, 4.5:1 | Lc 90.1, 8.97:1 | Lc 83.9, 11.82:1 |
| warning on field | Lc 75, 4.5:1 | Lc 92.0, 9.60:1 | Lc 81.7, 11.42:1 |
| info on field | Lc 75, 4.5:1 | Lc 91.8, 9.56:1 | Lc 82.1, 11.51:1 |
| text on selected | Lc 75, 4.5:1 | Lc 98.2, 14.94:1 | Lc 94.1, 13.61:1 |
| muted on selected | Lc 75, 4.5:1 | Lc 86.8, 8.71:1 | Lc 83.5, 11.65:1 |
| link on selected | Lc 75, 4.5:1 | Lc 85.6, 8.46:1 | Lc 83.4, 11.62:1 |
| danger on selected | Lc 75, 4.5:1 | Lc 87.1, 9.42:1 | Lc 80.5, 11.12:1 |
| success on selected | Lc 75, 4.5:1 | Lc 85.3, 8.37:1 | Lc 83.5, 11.64:1 |
| warning on selected | Lc 75, 4.5:1 | Lc 87.2, 8.96:1 | Lc 81.3, 11.24:1 |
| info on selected | Lc 75, 4.5:1 | Lc 87.0, 8.92:1 | Lc 81.7, 11.33:1 |
| text on surface-hover | Lc 60, 4.5:1 | Lc 83.2, 11.83:1 | Lc 88.2, 9.45:1 |
| muted on surface-hover | Lc 60, 4.5:1 | Lc 71.8, 6.90:1 | Lc 77.6, 8.09:1 |
| link on surface-hover | Lc 60, 4.5:1 | Lc 70.6, 6.70:1 | Lc 77.5, 8.07:1 |
| danger on surface-hover | Lc 60, 4.5:1 | Lc 72.2, 7.46:1 | Lc 74.6, 7.72:1 |
| success on surface-hover | Lc 60, 4.5:1 | Lc 70.4, 6.63:1 | Lc 77.6, 8.08:1 |
| warning on surface-hover | Lc 60, 4.5:1 | Lc 72.2, 7.09:1 | Lc 75.4, 7.81:1 |
| info on surface-hover | Lc 60, 4.5:1 | Lc 72.0, 7.06:1 | Lc 75.8, 7.87:1 |
| text on surface-pressed | Lc 60, 4.5:1 | Lc 76.0, 10.44:1 | Lc 84.9, 8.06:1 |
| muted on surface-pressed | Lc 60, 4.5:1 | Lc 64.6, 6.08:1 | Lc 74.3, 6.90:1 |
| link on surface-pressed | Lc 60, 4.5:1 | Lc 63.3, 5.91:1 | Lc 74.1, 6.88:1 |
| danger on surface-pressed | Lc 60, 4.5:1 | Lc 64.9, 6.58:1 | Lc 71.3, 6.58:1 |
| success on surface-pressed | Lc 60, 4.5:1 | Lc 63.1, 5.85:1 | Lc 74.2, 6.89:1 |
| warning on surface-pressed | Lc 60, 4.5:1 | Lc 64.9, 6.26:1 | Lc 72.1, 6.66:1 |
| info on surface-pressed | Lc 60, 4.5:1 | Lc 64.8, 6.23:1 | Lc 72.5, 6.71:1 |
| success on success-wash | Lc 75, 4.5:1 | Lc 85.4, 8.38:1 | Lc 83.6, 11.66:1 |
| text on success-wash | Lc 75, 4.5:1 | Lc 98.3, 14.97:1 | Lc 94.2, 13.63:1 |
| warning on warning-wash | Lc 75, 4.5:1 | Lc 87.0, 8.94:1 | Lc 81.6, 11.49:1 |
| text on warning-wash | Lc 75, 4.5:1 | Lc 98.0, 14.91:1 | Lc 94.4, 13.91:1 |
| danger on danger-wash | Lc 75, 4.5:1 | Lc 86.7, 9.36:1 | Lc 80.9, 11.58:1 |
| text on danger-wash | Lc 75, 4.5:1 | Lc 97.8, 14.85:1 | Lc 94.5, 14.18:1 |
| info on info-wash | Lc 75, 4.5:1 | Lc 86.8, 8.90:1 | Lc 82.0, 11.51:1 |
| text on info-wash | Lc 75, 4.5:1 | Lc 98.1, 14.92:1 | Lc 94.4, 13.82:1 |
| on-action on action | Lc 60, 4.5:1 | Lc 85.2, 6.09:1 | Lc 60.0, 8.30:1 |
| on-action on action-hover | Lc 60, 4.5:1 | Lc 94.8, 9.06:1 | Lc 73.1, 10.85:1 |
| on-action on action-pressed | Lc 60, 4.5:1 | Lc 101.2, 12.31:1 | Lc 85.1, 13.42:1 |
| on-danger on danger | Lc 60, 4.5:1 | Lc 96.2, 10.10:1 | Lc 80.4, 11.58:1 |
| on-danger on danger-hover | Lc 60, 4.5:1 | Lc 102.2, 13.31:1 | Lc 91.3, 13.84:1 |
| on-danger on danger-pressed | Lc 60, 4.5:1 | Lc 105.5, 16.43:1 | Lc 97.7, 15.24:1 |
| on-accent on accent (short bold labels only) | Lc 60, 4.5:1 | Lc 67.7, 8.89:1 | Lc 67.7, 8.89:1 |
| nav-text on nav | Lc 75, 4.5:1 | Lc 86.8, 8.72:1 | Lc 85.4, 13.46:1 |
| nav-active-text on nav-active | Lc 75, 4.5:1 | Lc 85.6, 8.46:1 | Lc 83.4, 11.62:1 |
| header-text on header | Lc 75, 4.5:1 | Lc 85.2, 6.09:1 | Lc 90.1, 10.63:1 |
| control-edge on page | 3:1 | 3.77:1 | 6.69:1 |
| focus on page | 3:1 | 13.82:1 | 15.72:1 |
| danger on page (invalid edge) | 3:1 | 8.71:1 | 12.83:1 |
| control-edge on surface | 3:1 | 4.37:1 | 5.88:1 |
| focus on surface | 3:1 | 16.01:1 | 13.82:1 |
| danger on surface (invalid edge) | 3:1 | 10.10:1 | 11.29:1 |
| control-edge on well | 3:1 | 4.08:1 | 4.74:1 |
| focus on well | 3:1 | 14.96:1 | 11.13:1 |
| danger on well (invalid edge) | 3:1 | 9.43:1 | 9.09:1 |
| control-edge on field | 3:1 | 4.37:1 | 5.88:1 |
| focus on field | 3:1 | 16.01:1 | 13.82:1 |
| danger on field (invalid edge) | 3:1 | 10.10:1 | 11.29:1 |
| danger on danger-wash (invalid edge on its fill) | 3:1 | 9.36:1 | 11.58:1 |
| focus on selected | 3:1 | 14.94:1 | 13.61:1 |
| nav-text on nav (focus on nav) | 3:1 | 8.72:1 | 13.46:1 |
| nav-active-text on nav-active (focus on current nav) | 3:1 | 8.46:1 | 11.62:1 |
| header-text on header (focus on header band) | 3:1 | 6.09:1 | 10.63:1 |
| action → action-hover | 0.02 OKLab | 0.092 | 0.083 |
| action-hover → action-pressed | 0.02 OKLab | 0.075 | 0.075 |
| danger → danger-hover | 0.02 OKLab | 0.086 | 0.062 |
| danger-hover → danger-pressed | 0.02 OKLab | 0.077 | 0.035 |
| well → surface-hover | 0.02 OKLab | 0.078 | 0.042 |
| surface-hover → surface-pressed | 0.02 OKLab | 0.039 | 0.039 |
| surface → surface-hover | 0.02 OKLab | 0.102 | 0.108 |
| page → surface-hover | 0.02 OKLab | 0.051 | 0.161 |
| field → surface-hover | 0.02 OKLab | 0.102 | 0.108 |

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
