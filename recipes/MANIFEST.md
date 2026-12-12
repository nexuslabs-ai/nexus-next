# Manifest — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Procurement, receiving, inventory and manufacturing records. Help people reconcile quantities against documents and show who changed what, when and against which document.

Use white forms on a cool graphite desk, square ruled fields, carbon indigo actions and a canary highlighter. Tables are fully ruled like the paperwork they replace, and figures carry the hierarchy. Dark mode becomes carbon-paper ink: a deep indigo-black, not a generic gray.

- Refero: not available when this recipe was prepared; there is no style record.
- Mobbin: [Xero purchase order editing](https://mobbin.com/screens/766554ee-3bc1-4a98-9939-bbf3e517dd7f), [Shopify purchase order creation](https://mobbin.com/screens/2d749fed-77f8-4378-af70-5d636fd6025d), [Shopify inventory by stock state](https://mobbin.com/screens/d9deb551-88bf-4c93-91b3-43ef6659ccef) and [Fresha stock report with totals](https://mobbin.com/screens/17fb76f9-8b9d-4365-a4e3-dae35775780a).
- Public product pages: [Zip intake guide in the GitLab handbook](https://handbook.gitlab.com/handbook/business-technology/enterprise-applications/guides/zip-guide/), summarized from search results rather than read in full.

The Mobbin screenshots supply product structure. The public page describes an
approval workflow, not a visual style. There is no Refero record. Source links
above and the private ops artifacts ([category research](https://claude.ai/artifact/48fvb94cETy1znbUH6NfEw),
[direction comparison](https://claude.ai/artifact/Ha2djJUd6XsEaapN3fciZ8) and
[foundation](https://claude.ai/artifact/NcvjQGfP3CfrnMFHoheYBC#manifest)) are the
reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Ruled boxes and square fields | Xero and Shopify purchase order screenshots | Mirror the purchase order and receipt layout; omit Xero's blue chrome |
| Stock split by state, with totals | Shopify inventory and Fresha stock report screenshots | Received, expected and variance columns, a totals row and a last-reconciled stamp |
| Carbon indigo and canary | Multi-part shipping paperwork; authored, no screenshot | Indigo for actions and links; canary only as a highlighter |
| Stamps for status | Category research: color-only pills are the category default | Filled for blocking, outlined for active, dashed for not started; the word is always printed |
| Signed changes and a visible approval trail | Zip intake guide | Every quantity change shows who, when and against which document |

## Foundations

### Semantic colors

Use these names locally within the new system; they do not add keys to shared
packages. The palette below is an authored reference. Following the separate-system design,
the implementation derives color rules from it, supplies a fixed brand list, and
checks every listed brand in both modes. Exact colors may change to meet contrast.
The component rules below define
how each interactive state consumes these roles. Place success/warning/danger text
on its matching wash and include a visible label/icon. Do not reuse status colors
as supplier categories, series colors or decoration.

| Role | Light | Dark |
| --- | --- | --- |
| page | #EEF0F3 | #12142A |
| surface | #FFFFFF | #1A1D38 |
| well | #F7F8FA | #23274A |
| field | #FFFFFF | #1A1D38 |
| surface-hover | #DDE1E6 | #2C305A |
| surface-pressed | #D0D4DB | #34396A |
| text | #13161A | #EEF0F3 |
| muted | #444B55 | #D6DAEA |
| line | #C2C8D0 | #34396A |
| control-edge | #747D89 | #7F85AD |
| action | #3A3F9E | #B4B8FF |
| on-action | #FFFFFF | #12142A |
| action-hover | #252969 | #D4D7FF |
| action-pressed | #181C45 | #E9EBFF |
| link | #3A3F9E | #D4D7FF |
| focus | #13161A | #EEF0F3 |
| danger | #83150D | #FFCDC5 |
| on-danger | #FFFFFF | #3E100B |
| danger-hover | #5D150E | #FFE6E3 |
| danger-pressed | #3E100B | #FFF4F2 |
| danger-wash | #FFF4F2 | #3E100B |
| success | #005529 | #B4EAC7 |
| success-wash | #EEFBF2 | #0A2915 |
| warning | #703200 | #F7D69F |
| warning-wash | #FEF6E9 | #371709 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Manifest also needs these local roles. They stay inside the system and are listed
in its GAPS.md when it is built.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| accent | #FFE27A | #FFE27A | Highlighter: search hits and discrepancy cells |
| on-accent | #13161A | #13161A | Text on accent fills |
| accent-wash | #FDF7E0 | #452E00 | Soft accent background |
| selected | #FCEDB7 | #452E00 | Selected rows and items |
| info | #034D68 | #B6E2F7 | Information text and icons |
| info-wash | #EEF9FE | #0A2531 | Information wash |
| nav | #F7F8FA | #12142A | Navigation background |
| nav-text | #444B55 | #D6DAEA | Navigation items, and focus on the nav |
| nav-active | #FFFFFF | #23274A | Current navigation item |
| nav-active-text | #13161A | #FFFFFF | Text of the current navigation item, and focus on it |
| header | #FFFFFF | #1A1D38 | Page header band |
| header-text | #13161A | #EEF0F3 | Text on the header band, and focus on it |
| rule | #13161A | #C2C6E4 | Document rule around tables and ledgers |

Accent is canary, the highlighter. Search hits and discrepancy cells use the
accent fill with on-accent text. Selected rows use the paler selected fill, so
every text role stays readable on them. Canary is never a button, banner or brand
fill. Rule is the document line around tables and ledgers; line stays for
dividers inside them. The dark neutral is called carbon-paper ink in prose so it
is not confused with the Carbon recipe; its scale is named `carbon` in the
foundation.

Focus is a 2px outline in the text role of the fill it sits on: text on page,
surface, well, field and selected rows, on-accent on highlighted cells, nav-text
on the nav and nav-active-text on the current nav item. Each of those edges is in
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

Proposed brand list: carbon indigo #3A3F9E first. The brand color drives action
and link. Graphite, carbon-paper ink, canary and the status colors stay fixed
colors.

### Typography

Public Sans, system-ui, sans-serif: body and table cells 14/20px at 400; labels and buttons 14/20px at 600; ledger and field labels 12/16px at 400; ledger figures 24/30px at 600; section heading 20/28px at 600; page title 24/30px at 700. Field values 16/24px. IBM Plex Mono, ui-monospace, monospace at 600 for document numbers (purchase order, bill of lading, log and lot numbers) and code, so typed-in references read character by character. Tabular figures wherever numbers sit in columns. Labels and stamps are sentence case. Both families are OFL fonts.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 30 / 36 / 44px |
| Control horizontal padding | 10 / 12 / 16px |
| Button / Input / Card / Dialog radius | 2 / 0 / 0 / 0px |
| Card padding / row gap | 16 / 12px |
| Dialog widths | 480 / 640 / 800px |
| Dialog header, body, footer padding | 20px each |
| State duration | 100ms |
| Dialog enter / exit | 200ms / 150ms; opacity alone, centered |
| Easing by role | enter cubic-bezier(0.32, 0.72, 0, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out |
| Hover-only effects | An interactive ledger card's 3px hard offset and its press sink onto that offset. Both sit behind `@media (hover: hover) and (pointer: fine)`, written as an authored media query. Plain hover fills use the plain `hover:` variant |
| Table row height, compact / comfortable | 30 / 36px; comfortable is the default. Tables are native page markup, not one of the five components |
| Status radius | 0px |
| Line / rule / focus width | 1 / 2 / 2px. The rule is 2px, so it stays distinct from the 1px line on 1x screens, where a 1.5px border would snap to 1px |
| Floating / overlay shadow | Hard offsets, no blur. Light 3px 3px 0 0 rgba(19,22,26,0.9) / 6px 6px 0 0 rgba(19,22,26,0.9); dark 3px 3px 0 0 rgba(0,0,0,0.7) / 6px 6px 0 0 rgba(0,0,0,0.7). Panels stay flat |
| Interaction states | Hover, selected and current states change color, never font weight, so text never reflows |
| Press | A pointer press shows the pressed fill at once, and the action fires on release. On a hover-capable pointer, an interactive ledger card also sinks 3px down and right onto its hard offset, like a sheet pressed flat. The offset is a separate inert layer that stays put, so only transform moves, and the card rises back over 100ms. Elsewhere a press shows only the fill |
| Hit areas | Controls have at least a 40px hit area and standalone icon actions 44px, for every input type. Compact 30px controls extend theirs with a pseudo-element wherever it does not overlap a neighbor |
| Pending | The arc turns once every 800ms, linear. A signed stamp appears at once and never animates |
| New and signed rows | Hold the accent highlight for 2s, then fade over 300ms, as a one-shot keyframe |
| Icons | Lucide 0.469.0, 1.5px stroke, round caps |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** the only rounded element, at 2px. Default is carbon indigo with the on-action label, white in light and carbon-paper ink in dark; secondary sits on surface with the control edge. Labels name the document action ("Reconcile", "Sign receipt"). No icon-only primary actions. Press darkens the fill at once and scales the button to 0.96.
- **Input:** a square field with a 1px control edge and a label above. Read-only values render as ruled boxes with a small label in the top row and the value beneath, matching the ledger. Quantities are tabular and end-aligned.
- **InputGroup:** a document-number field: a muted, non-focusable "PO-" prefix in IBM Plex Mono, the editable number in IBM Plex Mono, and a trailing secondary "Look up" button. The prefix is never part of the value.
- **Card:** a square ledger cell in a ruled row: a small label, a large tabular figure and a caption beneath. Cells in a ledger share edges rather than floating apart. An interactive cell is one button with a specific name, such as "Show 3 discrepancies". On a hover-capable pointer, it gains the 3px hard offset on hover and sinks onto it on press, then rises back over 100ms. Static cards never change.
- **Dialog:** a square panel with a 2px rule edge and the 6px hard offset, a 2px rule under the header, and a footer that previews the signature ("Signed by D. Kim, 14:06 PST") beside Cancel and the named action. Scrim rgba(19,22,26,0.4) light, rgba(0,0,0,0.6) dark. It and its scrim fade in over 200ms on the enter curve and out over 150ms on the exit curve, with opacity alone: no blur, translation or scale. It stays centered.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A reconciliation ledger above a fully ruled receiving log. The ledger is one row of ruled cells: expected, received, outstanding, on time, discrepancies and last reconciled with the person's name. The log follows, with shipment and purchase order numbers in mono, stamps for status, received over expected and variance columns, and a totals row under a 2px rule. Discrepancy cells take the accent highlight, and the selected row takes the paler selected fill. This is an authored page composition, not a new mandatory Card part.

## Proving screen and flow

Receiving log → select a short receipt → open the receipt in Dialog → enter the received quantity → see the over-purchase-order error → add a variance note → sign → show the stamp and the new audit-trail entry in the same row. Cover no receipts logged yet, a quantity over the purchase order, a pending signature and a printed or exported view of the log.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject canary on buttons, banners or brand fills; rounded or pill fields; blurred shadows; silent autosave of quantities or prices; decorative illustrations and seasonal banners above records; uppercase stamp text; animated stamps or signing effects; and card layouts that hide where a field sits on the real document.

## Authored gaps and acceptance

Authored in this recipe, with no source in the published foundation:

- The derived roles surface-hover, surface-pressed, action-pressed, danger-hover and danger-pressed.
- The large control size, control padding, and the Dialog widths, padding and scrim.
- The InputGroup and Dialog anatomy, signing and the proving flow.
- The indigo-and-canary pairing, which comes from shipping-paper vernacular, not a screenshot.

Deviations from the published foundation:

- Editable text is 16px; the foundation used 14px.
- Navigation follows the 768px rule below; the foundation used breakpoints at 600, 960 and 1440px.
- The rule and the Dialog edge are 2px; the foundation used 1.5px.
- The inverse and on-inverse roles are dropped: they served only the Toast and tooltip, which are not among the five components.
- The foundation's Select, Table, Badge and Toast are not among the five components. Tables are native page markup.
- These colors moved to meet the contrast floors or the focus rule:

| Role | Mode | Was | Now | Why |
| --- | --- | --- | --- | --- |
| surface-hover | light | midpoint of graphite 50 and 100 #F2F4F6 | graphite 200 #DDE1E6 | The midpoint sat 0.012–0.013 from its neighbors, under 0.02 |
| surface-pressed | light | graphite 100 #EEF0F3 | midpoint of graphite 200 and 300 #D0D4DB | Graphite 300 left muted, link and status text at Lc 47.7–59.8 when pressed |
| muted | light | graphite 600 #5A626D | graphite 700 #444B55 | Lc 71.8 on the page |
| focus | light | indigo 800 #3A3F9E | graphite 950 #13161A | Focus takes the text role of its fill, never a brand color |
| danger | light | red 700 #B42318 | red 800 #83150D | Lc 71.8 on the page |
| danger-hover | light | red 800 #83150D | red 900 #5D150E | Follows danger, one step past it |
| danger-pressed | light | red 900 #5D150E | red 950 #3E100B | Follows danger, two steps past it |
| success | light | green 700 #176B3A | green 800 #005529 | Lc 73.1 on the page |
| warning | light | amber 700 #8F5200 | amber 800 #703200 | Lc 71.6 on the page |
| selected | light | canary 200 #FFE27A | canary 100 #FCEDB7 | Muted, link and status text reached only Lc 63.6–73.9 on canary 200 |
| info | light | petrol 700 #0F6A8C | petrol 800 #034D68 | Lc 70.8 on the page |
| muted | dark | carbon 400 #A8AECF | carbon 200 #D6DAEA | Lc 55–58; carbon 300 measured Lc 69–72 |
| link | dark | indigo 300 #B4B8FF | indigo 200 #D4D7FF | Lc 65–66 |
| focus | dark | indigo 300 #B4B8FF | graphite 100 #EEF0F3 | Focus takes the text role of its fill, never a brand color |
| danger | dark | red 300 #FFAB9F | red 200 #FFCDC5 | Lc 65–68 |
| danger-hover | dark | red 200 #FFCDC5 | red 100 #FFE6E3 | Follows danger, one step past it |
| danger-pressed | dark | red 100 #FFE6E3 | red 50 #FFF4F2 | Follows danger, two steps past it |
| success | dark | green 300 #89D9A8 | green 200 #B4EAC7 | Lc 71 |
| warning | dark | amber 300 #F5B94A | amber 200 #F7D69F | Lc 68 |
| info | dark | petrol 300 #6FC3E8 | petrol 200 #B6E2F7 | Lc 62 on its wash |
| nav-text | dark | carbon 300 #C2C6E4 | carbon 200 #D6DAEA | Lc 72.1 on the nav |

Brand and accent fills:

- Carbon indigo #3A3F9E takes white at Lc 94.2 (8.81:1); ink reaches only Lc 13.1.
- The dark action, indigo 300 #B4B8FF, carries the carbon-paper ink label at Lc 67.3. Button labels are ui text, so no body text sits on that fill.
- Canary takes only ink: on-accent reaches Lc 88.6 on the accent fill, and white only Lc 15.9.

Contrast pairs, measured on the hex values above with the APCA 0.0.98G-4g constants that `systems/lime/color/engine/measure.ts` uses and the WCAG 2 ratio. Body text needs Lc 75 and 4.5:1, ui text Lc 60 and 4.5:1, edges 3:1, and neighboring rest, hover and pressed fills an OKLab distance of 0.02. All 96 pairs pass in light and in dark.

| Pair | Needs | Light | Dark |
| --- | --- | --- | --- |
| text on page | Lc 75, 4.5:1 | Lc 95.8, 15.89:1 | Lc 97.0, 15.87:1 |
| muted on page | Lc 75, 4.5:1 | Lc 81.1, 7.72:1 | Lc 83.4, 13.01:1 |
| link on page | Lc 75, 4.5:1 | Lc 80.7, 7.71:1 | Lc 83.0, 12.91:1 |
| danger on page | Lc 75, 4.5:1 | Lc 82.8, 8.85:1 | Lc 82.3, 12.76:1 |
| success on page | Lc 75, 4.5:1 | Lc 81.1, 7.89:1 | Lc 85.4, 13.40:1 |
| warning on page | Lc 75, 4.5:1 | Lc 83.1, 8.57:1 | Lc 83.5, 13.00:1 |
| info on page | Lc 75, 4.5:1 | Lc 81.9, 8.12:1 | Lc 84.1, 13.12:1 |
| text on surface | Lc 75, 4.5:1 | Lc 104.9, 18.14:1 | Lc 95.9, 14.41:1 |
| muted on surface | Lc 75, 4.5:1 | Lc 90.2, 8.81:1 | Lc 82.3, 11.81:1 |
| link on surface | Lc 75, 4.5:1 | Lc 89.7, 8.81:1 | Lc 81.9, 11.72:1 |
| danger on surface | Lc 75, 4.5:1 | Lc 91.9, 10.11:1 | Lc 81.2, 11.58:1 |
| success on surface | Lc 75, 4.5:1 | Lc 90.1, 9.01:1 | Lc 84.3, 12.17:1 |
| warning on surface | Lc 75, 4.5:1 | Lc 92.1, 9.79:1 | Lc 82.4, 11.81:1 |
| info on surface | Lc 75, 4.5:1 | Lc 90.9, 9.27:1 | Lc 82.9, 11.91:1 |
| text on well | Lc 75, 4.5:1 | Lc 100.6, 17.08:1 | Lc 94.0, 12.59:1 |
| muted on well | Lc 75, 4.5:1 | Lc 85.9, 8.29:1 | Lc 80.5, 10.32:1 |
| link on well | Lc 75, 4.5:1 | Lc 85.5, 8.29:1 | Lc 80.0, 10.25:1 |
| danger on well | Lc 75, 4.5:1 | Lc 87.6, 9.51:1 | Lc 79.3, 10.13:1 |
| success on well | Lc 75, 4.5:1 | Lc 85.9, 8.48:1 | Lc 82.5, 10.64:1 |
| warning on well | Lc 75, 4.5:1 | Lc 87.9, 9.21:1 | Lc 80.5, 10.32:1 |
| info on well | Lc 75, 4.5:1 | Lc 86.7, 8.72:1 | Lc 81.1, 10.41:1 |
| text on field | Lc 75, 4.5:1 | Lc 104.9, 18.14:1 | Lc 95.9, 14.41:1 |
| muted on field | Lc 75, 4.5:1 | Lc 90.2, 8.81:1 | Lc 82.3, 11.81:1 |
| link on field | Lc 75, 4.5:1 | Lc 89.7, 8.81:1 | Lc 81.9, 11.72:1 |
| danger on field | Lc 75, 4.5:1 | Lc 91.9, 10.11:1 | Lc 81.2, 11.58:1 |
| success on field | Lc 75, 4.5:1 | Lc 90.1, 9.01:1 | Lc 84.3, 12.17:1 |
| warning on field | Lc 75, 4.5:1 | Lc 92.1, 9.79:1 | Lc 82.4, 11.81:1 |
| info on field | Lc 75, 4.5:1 | Lc 90.9, 9.27:1 | Lc 82.9, 11.91:1 |
| text on selected | Lc 75, 4.5:1 | Lc 94.2, 15.50:1 | Lc 92.1, 11.19:1 |
| muted on selected | Lc 75, 4.5:1 | Lc 79.5, 7.53:1 | Lc 78.6, 9.17:1 |
| link on selected | Lc 75, 4.5:1 | Lc 79.1, 7.52:1 | Lc 78.1, 9.10:1 |
| danger on selected | Lc 75, 4.5:1 | Lc 81.2, 8.63:1 | Lc 77.4, 9.00:1 |
| success on selected | Lc 75, 4.5:1 | Lc 79.5, 7.69:1 | Lc 80.5, 9.45:1 |
| warning on selected | Lc 75, 4.5:1 | Lc 81.5, 8.36:1 | Lc 78.6, 9.17:1 |
| info on selected | Lc 75, 4.5:1 | Lc 80.3, 7.92:1 | Lc 79.2, 9.25:1 |
| text on surface-hover | Lc 60, 4.5:1 | Lc 86.9, 13.81:1 | Lc 91.8, 10.96:1 |
| muted on surface-hover | Lc 60, 4.5:1 | Lc 72.2, 6.71:1 | Lc 78.3, 8.99:1 |
| link on surface-hover | Lc 60, 4.5:1 | Lc 71.8, 6.70:1 | Lc 77.8, 8.92:1 |
| danger on surface-hover | Lc 60, 4.5:1 | Lc 74.0, 7.69:1 | Lc 77.1, 8.82:1 |
| success on surface-hover | Lc 60, 4.5:1 | Lc 72.2, 6.86:1 | Lc 80.2, 9.26:1 |
| warning on surface-hover | Lc 60, 4.5:1 | Lc 74.2, 7.45:1 | Lc 78.3, 8.99:1 |
| info on surface-hover | Lc 60, 4.5:1 | Lc 73.0, 7.06:1 | Lc 78.9, 9.07:1 |
| text on surface-pressed | Lc 60, 4.5:1 | Lc 79.6, 12.20:1 | Lc 88.9, 9.48:1 |
| muted on surface-pressed | Lc 60, 4.5:1 | Lc 64.9, 5.93:1 | Lc 75.4, 7.77:1 |
| link on surface-pressed | Lc 60, 4.5:1 | Lc 64.5, 5.92:1 | Lc 74.9, 7.72:1 |
| danger on surface-pressed | Lc 60, 4.5:1 | Lc 66.6, 6.80:1 | Lc 74.2, 7.63:1 |
| success on surface-pressed | Lc 60, 4.5:1 | Lc 64.9, 6.06:1 | Lc 77.4, 8.01:1 |
| warning on surface-pressed | Lc 60, 4.5:1 | Lc 66.9, 6.58:1 | Lc 75.4, 7.77:1 |
| info on surface-pressed | Lc 60, 4.5:1 | Lc 65.7, 6.23:1 | Lc 76.0, 7.84:1 |
| success on success-wash | Lc 75, 4.5:1 | Lc 85.8, 8.46:1 | Lc 83.6, 11.59:1 |
| text on success-wash | Lc 75, 4.5:1 | Lc 100.5, 17.04:1 | Lc 95.2, 13.72:1 |
| warning on warning-wash | Lc 75, 4.5:1 | Lc 87.2, 9.12:1 | Lc 82.1, 11.69:1 |
| text on warning-wash | Lc 75, 4.5:1 | Lc 100.0, 16.91:1 | Lc 95.6, 14.27:1 |
| danger on danger-wash | Lc 75, 4.5:1 | Lc 86.7, 9.37:1 | Lc 80.8, 11.52:1 |
| text on danger-wash | Lc 75, 4.5:1 | Lc 99.6, 16.83:1 | Lc 95.4, 14.33:1 |
| info on info-wash | Lc 75, 4.5:1 | Lc 86.2, 8.66:1 | Lc 82.4, 11.51:1 |
| text on info-wash | Lc 75, 4.5:1 | Lc 100.1, 16.95:1 | Lc 95.4, 13.91:1 |
| text on accent-wash | Lc 75, 4.5:1 | Lc 99.9, 16.90:1 | Lc 92.1, 11.19:1 |
| on-action on action | Lc 60, 4.5:1 | Lc 94.2, 8.81:1 | Lc 67.3, 9.70:1 |
| on-action on action-hover | Lc 60, 4.5:1 | Lc 102.4, 13.13:1 | Lc 82.9, 12.91:1 |
| on-action on action-pressed | Lc 60, 4.5:1 | Lc 105.6, 16.27:1 | Lc 93.6, 15.35:1 |
| on-danger on danger | Lc 60, 4.5:1 | Lc 96.1, 10.11:1 | Lc 80.3, 11.52:1 |
| on-danger on danger-hover | Lc 60, 4.5:1 | Lc 102.1, 13.30:1 | Lc 91.2, 13.77:1 |
| on-danger on danger-pressed | Lc 60, 4.5:1 | Lc 105.4, 16.36:1 | Lc 97.6, 15.17:1 |
| on-accent on accent (highlighted cells carry dark text) | Lc 75, 4.5:1 | Lc 88.6, 14.18:1 | Lc 88.6, 14.18:1 |
| nav-text on nav | Lc 75, 4.5:1 | Lc 85.9, 8.29:1 | Lc 83.4, 13.01:1 |
| nav-active-text on nav-active | Lc 75, 4.5:1 | Lc 104.9, 18.14:1 | Lc 104.0, 14.38:1 |
| header-text on header | Lc 75, 4.5:1 | Lc 104.9, 18.14:1 | Lc 95.9, 14.41:1 |
| control-edge on page | 3:1 | 3.65:1 | 5.06:1 |
| focus on page | 3:1 | 15.89:1 | 15.87:1 |
| danger on page (invalid edge) | 3:1 | 8.85:1 | 12.76:1 |
| control-edge on surface | 3:1 | 4.17:1 | 4.59:1 |
| focus on surface | 3:1 | 18.14:1 | 14.41:1 |
| danger on surface (invalid edge) | 3:1 | 10.11:1 | 11.58:1 |
| control-edge on well | 3:1 | 3.92:1 | 4.01:1 |
| focus on well | 3:1 | 17.08:1 | 12.59:1 |
| danger on well (invalid edge) | 3:1 | 9.51:1 | 10.13:1 |
| control-edge on field | 3:1 | 4.17:1 | 4.59:1 |
| focus on field | 3:1 | 18.14:1 | 14.41:1 |
| danger on field (invalid edge) | 3:1 | 10.11:1 | 11.58:1 |
| danger on danger-wash (invalid edge on its fill) | 3:1 | 9.37:1 | 11.52:1 |
| focus on selected | 3:1 | 15.50:1 | 11.19:1 |
| nav-text on nav (focus on nav) | 3:1 | 8.29:1 | 13.01:1 |
| nav-active-text on nav-active (focus on current nav) | 3:1 | 18.14:1 | 14.38:1 |
| header-text on header (focus on header band) | 3:1 | 18.14:1 | 14.41:1 |
| on-accent on accent (focus on a highlighted cell) | 3:1 | 14.18:1 | 14.18:1 |
| rule on surface (document rule) | 3:1 | 18.14:1 | 9.78:1 |
| action → action-hover | 0.02 OKLab | 0.111 | 0.096 |
| action-hover → action-pressed | 0.02 OKLab | 0.077 | 0.062 |
| danger → danger-hover | 0.02 OKLab | 0.086 | 0.062 |
| danger-hover → danger-pressed | 0.02 OKLab | 0.076 | 0.035 |
| well → surface-hover | 0.02 OKLab | 0.071 | 0.041 |
| surface-hover → surface-pressed | 0.02 OKLab | 0.039 | 0.039 |
| surface → surface-hover | 0.02 OKLab | 0.092 | 0.088 |
| page → surface-hover | 0.02 OKLab | 0.046 | 0.129 |
| field → surface-hover | 0.02 OKLab | 0.092 | 0.088 |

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
