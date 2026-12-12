# Manifest — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Procurement, receiving, inventory and manufacturing records. Help people reconcile quantities against documents and show who changed what, when and against which document.

Use white forms on a cool graphite desk, square ruled fields, carbon indigo actions and a canary highlighter. Tables are fully ruled like the paperwork they replace, and figures carry the hierarchy. Dark mode becomes carbon-paper ink: a deep indigo-black, not a generic grey.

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
| Stamps for status | Category research: colour-only pills are the category default | Filled for blocking, outlined for active, dashed for not started; the word is always printed |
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
as course categories, series colors or decoration.

| Role | Light | Dark |
| --- | --- | --- |
| page | #EEF0F3 | #12142A |
| surface | #FFFFFF | #1A1D38 |
| well | #F7F8FA | #23274A |
| field | #FFFFFF | #1A1D38 |
| surface-hover | #DDE1E6 | #2C305A |
| surface-pressed | #C2C8D0 | #34396A |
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
| success | #176B3A | #B4EAC7 |
| success-wash | #EEFBF2 | #0A2915 |
| warning | #8F5200 | #F7D69F |
| warning-wash | #FEF6E9 | #371709 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Manifest also needs these local roles. They stay inside the system and are listed
in its GAPS.md when it is built.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| accent | #FFE27A | #FFE27A | Highlighter: selected row, search hits, discrepancies |
| on-accent | #13161A | #13161A | Text on accent fills |
| accent-wash | #FDF7E0 | #452E00 | Soft accent background |
| selected | #FFE27A | #452E00 | Selected rows and items |
| info | #0F6A8C | #B6E2F7 | Information text and icons |
| info-wash | #EEF9FE | #0A2531 | Information wash |
| nav | #F7F8FA | #12142A | Navigation background |
| nav-text | #444B55 | #D6DAEA | Navigation items |
| nav-active | #FFFFFF | #23274A | Current navigation item |
| nav-active-text | #13161A | #FFFFFF | Text of the current navigation item |
| header | #FFFFFF | #1A1D38 | Page header band |
| header-text | #13161A | #EEF0F3 | Text on the header band |
| inverse | #13161A | #E8ECFC | Toast and tooltip fill |
| on-inverse | #F7F8FA | #12142A | Text on the inverse fill |
| rule | #13161A | #C2C6E4 | Document rule around tables and ledgers |

Accent is canary: the highlighter for the selected row, search hits and
discrepancies, always with dark text. It is never a button, banner or brand fill.
Rule is the document line around tables and ledgers; line stays for dividers
inside them. The dark neutral is called carbon-paper ink in prose so it is not
confused with the Carbon recipe; its scale is named `carbon` in the foundation.

Values trace to the foundation's semantic tokens, apart from the moves listed
in Authored gaps and acceptance: page is `color.bg.canvas`, surface and field
are `color.bg.surface`, well is `color.bg.subtle`, line is `color.border.default`,
control-edge is `color.border.strong`, action, on-action and action-hover are
`color.primary.default`, `color.text.on-primary` and `color.primary.hover`, link
and focus are `color.text.link` and `color.border.focus`, and each status role is
that status's `text`, `bg`, `solid` or `on-solid` token. Five roles have no
foundation token and are derived on the same scales: surface-hover is the
midpoint of well and the next neutral step, surface-pressed is that next step,
action-pressed is one step past action-hover, and danger-hover and
danger-pressed are one and two steps past danger. Where a midpoint sat too close
to its neighbors, surface-hover and surface-pressed use whole steps instead.
Authored gaps and acceptance also records every contrast measurement.

Proposed brand list: carbon indigo #3A3F9E first. The brand color drives action
and link. Focus is a neutral ring in the text color. Graphite, carbon-paper ink, canary and the status colors stay
fixed colors.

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
| Dialog enter / exit | 200ms / 150ms; opacity only, centered |
| Easing by role | enter cubic-bezier(0.32, 0.72, 0, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 while pressed, 150ms ease-out; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)` |
| Table row height, compact / comfortable | 30 / 36px; comfortable is the default |
| Status radius | 0px |
| Line / rule / focus width | 1 / 1.5 / 2px; table headers sit on a 2px rule |
| Floating / overlay shadow | Hard offsets, no blur. Light 3px 3px 0 0 rgba(19,22,26,0.9) / 6px 6px 0 0 rgba(19,22,26,0.9); dark 3px 3px 0 0 rgba(0,0,0,0.7) / 6px 6px 0 0 rgba(0,0,0,0.7). Panels stay flat |
| Interaction states | Hover, selected and current states change color, never font weight, so text never reflows |
| Press | Pressed fills show at once on pointer-down, and the action fires on release. An interactive ledger card also sinks 3px down and right onto its hard offset, like a sheet pressed flat. The offset is a separate inert layer that stays put, so only transform moves; the card rises back over 100ms |
| Hit areas | Compact 30px controls extend their hit area to 40px with a pseudo-element wherever it does not overlap a neighbor |
| Pending | The arc turns once every 800ms, linear. A signed stamp appears at once and never animates |
| New and signed rows | Hold the canary highlight for 2s, then fade over 300ms, as a one-shot keyframe |
| Icons | Lucide 0.469.0, 1.5px stroke, round caps |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** the only rounded element, at 2px. Default is carbon indigo with a white label; secondary sits on surface with the control edge. Labels name the document action ("Reconcile", "Sign receipt"). No icon-only primary actions. Press darkens the fill at once and scales the button to 0.96.
- **Input:** a square field with a 1px control edge and a label above. Read-only values render as ruled boxes with a small label in the top row and the value beneath, matching the ledger. Quantities are tabular and end-aligned.
- **InputGroup:** a document-number field: a muted, non-focusable "PO-" prefix in IBM Plex Mono, the editable number in IBM Plex Mono, and a trailing secondary "Look up" button. The prefix is never part of the value.
- **Card:** a square ledger cell in a ruled row: a small label, a large tabular figure and a caption beneath. Cells in a ledger share edges rather than floating apart. Interactive cards gain the 3px hard offset on hover and, on press, sink onto it, then rise back over 100ms. An interactive cell is one button with a specific name, such as "Show 3 discrepancies". Static cards never change.
- **Dialog:** a square panel with a 1.5px rule edge and the 6px hard offset; a 2px rule under the header; a footer that previews the signature ("Signed by D. Kim, 14:06 PST") beside Cancel and the named action. Scrim rgba(19,22,26,0.4) light, rgba(0,0,0,0.6) dark. It and its scrim fade in over 200ms and out over 150ms, opacity only: no blur, slide or scale. It stays centered.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A reconciliation ledger above a fully ruled receiving log. The ledger is one row of ruled cells: expected, received, outstanding, on time, discrepancies and last reconciled with the person's name. The log follows, with shipment and purchase order numbers in mono, stamps for status, received over expected and variance columns, and a totals row under a 2px rule. Discrepancies are highlighted in canary. This is an authored page composition, not a new mandatory Card part.

## Proving screen and flow

Receiving log → select a short receipt → open the receipt in Dialog → enter the received quantity → see the over-purchase-order error → add a variance note → sign → show the stamp and the new audit-trail entry in the same row. Cover no receipts logged yet, a quantity over the purchase order, a pending signature and a printed or exported view of the log.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject canary on buttons, banners or brand fills; rounded or pill fields; blurred shadows; silent autosave of quantities or prices; decorative illustrations and seasonal banners above records; uppercase stamp text; animated stamps or signing effects; and card layouts that hide where a field sits on the real document.

## Authored gaps and acceptance

The carbon-paper dark theme, the derived roles (surface-hover, surface-pressed, action-pressed, danger-hover, danger-pressed), the large control size, control padding, Dialog widths, padding and scrim, the InputGroup and Dialog anatomy, signing and the proving flow are authored. The indigo-and-canary pairing comes from shipping-paper vernacular, not a screenshot. The foundation used 14px field text and breakpoints at 600, 960 and 1440px; this recipe raises editable text to 16px and adopts the 768px navigation rule below. The foundation's Select, Table, Badge and Toast are outside the five components and need separate component work.

Look and feel were reviewed with the ask-emil skills, in sequence: emil-design-foundations, then emil-animations and emil-ui-polish. Focus moves from indigo 800 / 300 (#3A3F9E / #B4B8FF) to a neutral ring in the text color (graphite 950 / 100), because colored focus rings clash with the indigo actions. Things entering use cubic-bezier(0.32, 0.72, 0, 1), a strong ease-out, instead of `ease`, so an entering Dialog responds at once. The Dialog and its scrim take 200ms in and 150ms out, opacity only. A pressed ledger card sinks onto a separate inert offset layer, so only transform moves, and an interactive cell is one button with a specific name. Compact controls extend to 40px hit areas, new and signed rows fade as a one-shot keyframe, and states never change weight. Signed stamps never animate. The focus change was measured again in the checks below.

Changed from the published foundation to meet this repository's floors, each by moving along its own scale. Light: muted moves from graphite 600 to 700 (#5A626D to #444B55) and danger from red 700 to 800 (#B42318 to #83150D), with hover 800 to 900 and pressed 900 to 950; both were Lc 71.8 on the page. surface-hover moves from the midpoint of graphite 50 and graphite 100 to graphite 200 (#F2F4F6 to #DDE1E6) and surface-pressed from graphite 100 to 300 (#EEF0F3 to #C2C8D0), because the old fills were 0.012–0.013 apart in OKLab, under the 0.02 floor. Dark: muted moves from carbon 400 to 200 (#A8AECF to #D6DAEA); it was Lc 55–58 and carbon 300 still reached only Lc 69–72. Danger moves from red 300 to 200 (#FFAB9F to #FFCDC5), with hover 200 to 100 and pressed 100 to 50, because danger text was Lc 65–68; one danger role serves text, the invalid edge and the destructive fill, with a red-950 label. Link moves from indigo 300 to 200 (#B4B8FF to #D4D7FF; Lc 65–66), so it is now one step lighter than the action; success from green 300 to 200 (#89D9A8 to #B4EAC7; Lc 71), warning from amber 300 to 200 (#F5B94A to #F7D69F; Lc 68), info from petrol 300 to 200 (#6FC3E8 to #B6E2F7; Lc 62) and nav text from carbon 300 to 200 (#C2C6E4 to #D6DAEA; Lc 72.1).

Measured on the hex values above with the generator's APCA 0.0.98G-4g formula (the apca-w3 constants that `systems/lime/color/engine/measure.ts` uses) and the WCAG 2 ratio. Each mode has 61 checks. 27 body pairs need Lc 75 and 4.5:1: text, muted and danger on page, surface, well and field; danger and text on danger-wash; link on page and surface; success and warning on their wash and on surface; text on selected and accent-wash; and the local nav, current nav, inverse, info and header text. Ten ui pairs need Lc 60 and 4.5:1: text on surface-hover and surface-pressed, muted on surface-hover, on-action and on-danger on rest, hover and pressed, and on-accent on accent, because accent fills carry only short bold labels. Fifteen edges need 3:1: control-edge, focus and the invalid danger edge on page, surface, well and field, the danger edge on danger-wash, focus on selected, and the document rule on surface. Nine rest/hover/pressed neighbors need an OKLab distance of 0.02: action, danger and the surface states, including hover against page, surface, well and field. No text uses the incidental tier. All 122 checks pass. The lowest results are body Lc 75.1 (light info on info-wash), ui Lc 67.3 (dark on-action on action), text 5.67:1, edge 3.65:1 and state distance 0.035. These are document measurements of authored values; the system's own check runs later on generated colors.

Brand and accent fills: carbon indigo #3A3F9E takes white at Lc 94.2 (8.81:1), and ink reaches only Lc 13.1. Canary #FFE27A takes only ink: Lc 88.6, while white is Lc 15.9, so on-accent is ink in both modes.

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
text with a 3px underline offset. No variant gains a gradient or glow. Every
variant except link scales to 0.96 while pressed, as a 150ms ease-out transition
of `scale` only; reduced motion removes it. A recipe for dense, high-frequency
screens may opt out in its geometry table, and then no Button in that system
scales.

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
Use a 2px focus outline with 2px offset in the focus role, which defaults to the
text color, not a brand color; retain an unconditional outline path that can
survive forced colors. Focus outlines appear instantly. Verify it in a rendered
browser.

## Size, layout and preference rules

Dimensions in recipes are CSS px at the default text size. Emit text sizes in rem
and grow controls with enlarged text. Heights are minima, never clipping boxes.
This recipe lists small/default/large heights and horizontal padding in order.
Keep icon glyphs at 16/20/20px and icon-label gaps at 8px. Icon-only controls are
square at the corresponding minimum height; allow growth for text preferences.
All field text is at least 16px in every size, deliberately authored to avoid
depending on a pointer-specific font rule. Render text with
`-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`,
and subset font files to the characters the system needs.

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
OS, browser, support, forced-colors or reduced-motion queries. The one authored
pointer query is `@media (hover: hover) and (pointer: fine)`: effects that exist
only on hover, such as a Card lift, row hover or a shadow-layer fade, sit behind
it. Tailwind v4's `hover:` variant supplies only the `(hover: hover)` half, so
each recipe's geometry table says which form its system uses.

Easing follows four roles, and each recipe's geometry table gives its own curve
for each: ease-out for things entering, ease-in for things leaving, ease-in-out
for elements moving while on screen, and `ease` for color and border changes.
The table also states the state duration and the Dialog's enter and exit
durations. A Dialog enters on the ease-out and exits on the ease-in, 20–30%
faster than it enters, with opacity and either a rise of at most 4px or a scale
from 0.97; it never starts from scale(0) and stays centered. Its scrim fades on
the same durations and curves. When a system adds Select, Menu or Popover, they
scale from their trigger, with `transform-origin` at the trigger; modals stay
centered. Transitions name their properties and never use `transition: all`:
state changes transition color, background-color and border-color, and movement
animates only transform and opacity. Nothing transitions while the theme
switches. Keyboard-initiated actions never animate: focus moves, row navigation,
shortcuts, Escape and Dialogs opened from the keyboard change at once. Reduced
motion sets transitions/entry motion to zero and shows a static pending glyph
with a text status. Never animate numbers or rearrange content on hover.

## Guidance and evidence limits

Reviewed bundled guide:
[Light-dismiss a dialog](../.agents/skills/modern-web-guidance/guides/ui-behaviors/light-dismiss-a-dialog.md).
It highlights accessible naming, modal focus and dismissal. Its native
`closedby` and feature-detection fallback do not govern these proposals:
pilot policy retains established Dialog behavior and prohibits environment
branches. Verification here is prose review only; future implementation must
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
- Check motion with the reduced-motion preference on and off: the press scale or
  the recipe's opt-out, Dialog enter and exit with its scrim, and no motion on
  keyboard-initiated actions or theme switches. Hover-only effects must not
  appear with a touch pointer.
- Check 320, 390, 768 and 1440px widths, nested scopes and portalled dialogs.
  Inspect focus visibility under forced colors and focused fields on a real phone.
- Measure every actual foreground/background pair, including hover, pressed,
  placeholder, tinted error and overlay controls. Target WCAG AA text and
  non-text contrast and the repository's applicable APCA gate. Record failures;
  these proposed palettes have not passed either gate.
- Record any altered values and unmapped requirements in the system's GAPS.md.
  Retain source provenance separately from implementation and acceptance evidence.
- Run the current repository's applicable lint, typecheck, build and story-based
  component tests once code exists. Do not treat document checks as runtime tests.
