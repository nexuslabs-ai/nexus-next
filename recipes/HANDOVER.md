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
as course categories, series colors or decoration.

| Role | Light | Dark |
| --- | --- | --- |
| page | #F0EEEA | #171513 |
| surface | #FFFFFF | #24211E |
| well | #F8F7F5 | #35312D |
| field | #FFFFFF | #24211E |
| surface-hover | #E1DDD6 | #403C36 |
| surface-pressed | #C9C3B9 | #4B4640 |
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
| success | #23693F | #B7E9C8 |
| success-wash | #EFFAF2 | #0B2816 |
| warning | #7C5300 | #FFD47E |
| warning-wash | #FFF6E4 | #341B00 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Handover also needs these local roles. They stay inside the system and are listed
in its GAPS.md when it is built.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| accent | #F5B700 | #F5B700 | "Yours to act on" chips and counts |
| on-accent | #24211E | #24211E | Text on accent fills |
| accent-wash | #FFF6E4 | #341B00 | Soft accent background |
| selected | #ECFAF8 | #002826 | Selected rows and items |
| info | #2957AD | #CADBFF | Information text and icons |
| info-wash | #F3F7FF | #11213E | Information wash |
| nav | #F8F7F5 | #171513 | Navigation background |
| nav-text | #4B4640 | #E1DDD6 | Navigation items |
| nav-active | #ECFAF8 | #002826 | Current navigation item |
| nav-active-text | #00524E | #ABE9E1 | Text of the current navigation item |
| header | #0B6E69 | #003C39 | Page header band |
| header-text | #FFFFFF | #F0EEEA | Text on the header band |
| inverse | #24211E | #F0EEEA | Toast and tooltip fill |
| on-inverse | #F8F7F5 | #171513 | Text on the inverse fill |

Accent is marigold and means "yours to act on": the needs-you count and owner
chips, always with dark text. Warning reuses the marigold scale only as text on
its own wash, never as the bright chip. Teal sits near success green, so success
always carries its check icon. Info stays blue so it never competes with teal
actions.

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

Proposed brand list: harbor teal #0B6E69 first. The brand color drives action,
link, selected and the header band. Focus is a neutral ring in the text color. Stone, marigold and the status colors
stay fixed colors.

### Typography

Atkinson Hyperlegible Next, 'Atkinson Hyperlegible', system-ui, sans-serif for everything people read: body and table cells 15/22px at 400; labels and buttons 15/22px at 700; card title 17/24px at 700; section heading 20/28px at 700; page title 26/32px at 700; metadata 13/18px at 400. Field values 16/24px. Tabular figures in tables, inputs, due times and counts. Needs-you sentences and Dialog descriptions use `text-wrap: pretty` and stop at 65 characters; titles use `text-wrap: balance`. IDs stay in this family; its distinct I, l, 1, 0 and O make them safe to read aloud. IBM Plex Mono, ui-monospace, monospace for integration settings and logs only. Both families are OFL fonts.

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
| Press scale | 0.96 while pressed, 150ms ease-out; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)` |
| Table row height, compact / comfortable | 36 / 44px; comfortable is the default |
| Status radius | 999px (pill) |
| Line / control-edge / focus width | 1 / 1 / 2px |
| Resting / floating / overlay shadow | Layered, so each reads as physical. Light 0 0 0 1px rgba(36,33,30,0.04), 0 1px 2px rgba(36,33,30,0.06) / 0 1px 2px rgba(36,33,30,0.06), 0 4px 8px rgba(36,33,30,0.08), 0 12px 24px rgba(36,33,30,0.10) / 0 2px 4px rgba(36,33,30,0.08), 0 8px 16px rgba(36,33,30,0.12), 0 24px 48px rgba(36,33,30,0.16); dark the same offsets in black at 0.4, 0.3 and 0.45 |
| Interaction states | Hover, selected and current states change color, never font weight, so text never reflows |
| Press | Pressed fills show at once on pointer-down and ease back over 120ms; the action fires on release |
| Hit areas | Compact 36px controls extend their hit area to 44px with a pseudo-element wherever it does not overlap a neighbor |
| Pending | The arc turns once every 700ms, linear, beside a plain status line ("Uploading invoice.pdf") |
| Resolving an item | The item fades and rises 4px over 200ms; then the items below move up by transform over 200ms on the move curve, never by animating height |
| Card hover | Behind the hover query, an interactive card fades in the floating shadow over 120ms. The shadow sits on its own layer, so only opacity animates; the card never moves or scales |
| Icons | Lucide 0.469.0, 2px stroke, round caps |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 8px corners. Default is harbor teal with a white label; secondary sits on surface with the control edge. Buttons are never pills, because pills mean status. Labels say exactly what happens ("Upload invoice", "Rebook to dock 6"). Press darkens the fill at once and scales the button to 0.96.
- **Input:** an 8px field with a label above and a hint below written as a plain sentence. Errors say what happened and how to fix it. Field text is 16px.
- **InputGroup:** a received-quantity field with the expected amount as trailing text ("of 8 pallets expected"). The adornment is not focusable, and the error names the expected amount when the value exceeds it.
- **Card:** the needs-you item: a 12px panel with the resting shadow, an icon in a soft status circle, a plain sentence of what happened, one default action and a marigold "Yours" chip when it is assigned to the viewer. Summary cards use the same frame without the chip and open through their title link, not a link around the whole card; on a hover-capable pointer, hovering one fades in the floating shadow.
- **Dialog:** a 12px panel with the floating shadow. The title is the question being decided ("Rebook shipment 20418?"), the description is a full sentence, and the footer holds a secondary "Keep current slot" and the named default action. Scrim rgba(36,33,30,0.4) light, rgba(0,0,0,0.6) dark. It and its scrim enter over 240ms on the enter curve, the panel rising 4px, and leave faster, over 180ms, on the exit curve with opacity only. It stays centered and never scales.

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

Reject marigold for warnings, promotions or general highlights; error codes without an explanation; exclamation marks for routine delays; celebratory animation; targets under 36px; sentences truncated into one-line cells; and the category's default blue chrome.

## Authored gaps and acceptance

The dark theme, the derived roles (surface-hover, surface-pressed, action-pressed, danger-hover, danger-pressed), the large control size, control padding, Dialog widths, padding and scrim, the InputGroup and Dialog anatomy, all plain-language copy and the proving flow are authored. The foundation used 15px field text and breakpoints at 600, 960 and 1440px; this recipe raises editable text to 16px and adopts the 768px navigation rule below. The foundation's Select, Table, Badge and Toast are outside the five components and need separate component work.

Look and feel were reviewed with the ask-emil skills, in sequence: emil-design-foundations, then emil-animations and emil-ui-polish. Focus moves from teal 700 / 300 (#0B6E69 / #79D8CC) to a neutral ring in the text color (stone 900 / 100), because colored focus rings clash with the teal actions. Only one primary Button shows at a time in the needs-you panel, and summary cards open through their title link. Shadows are layered. The Dialog and its scrim take 240ms in and 180ms out. Resolving an item moves the items below by transform, never by animating height, and card hover fades a shadow layer's opacity rather than animating the shadow. Items already on the page don't animate in, empty states keep the panel's height, sentences wrap with `text-wrap: pretty` within 65 characters, compact controls extend to 44px hit areas, and states never change weight. The focus change was measured again in the checks below.

Changed from the published foundation to meet this repository's floors, each by moving along its own scale. Light: muted moves from stone 600 to 700 (#635D54 to #4B4640; Lc 72.3 on the page), danger from red 700 to 800 (#B3261E to #821711) with hover 800 to 900 and pressed 900 to 950 (Lc 70.8), and link from teal 700 to 800 (#0B6E69 to #00524E; Lc 70 on the page), so links are one step darker than the action. surface-hover moves from the midpoint of stone 50 and stone 100 to stone 200 (#F4F2F0 to #E1DDD6) and surface-pressed from stone 100 to 300 (#F0EEEA to #C9C3B9), because the old fills were 0.013–0.014 apart in OKLab, under the 0.02 floor. Dark: muted moves from stone 300 to 200 (#C9C3B9 to #E1DDD6; Lc 65–70). Danger moves from red 300 to 200 (#FFABA1 to #FFCDC6), with hover 200 to 100 and pressed 100 to 50, because danger text was Lc 63.5–68; one danger role serves text, the invalid edge and the destructive fill, with a red-950 label. Link moves from teal 300 to 200 (#79D8CC to #ABE9E1; Lc 71–72), success from green 300 to 200 (#8ED8A9 to #B7E9C8; Lc 71), warning from marigold 300 to 200 (#F5B700 to #FFD47E; Lc 67), info from blue 300 to 200 (#A8C4FF to #CADBFF; Lc 68.4) and nav text from stone 300 to 200 (#C9C3B9 to #E1DDD6; Lc 69.9). The dark control-edge moves from stone 500 to 400 (#7F786D to #A39C90), because it was 2.95:1 on the well.

Measured on the hex values above with the generator's APCA 0.0.98G-4g formula (the apca-w3 constants that `systems/lime/color/engine/measure.ts` uses) and the WCAG 2 ratio. Each mode has 60 checks. 27 body pairs need Lc 75 and 4.5:1: text, muted and danger on page, surface, well and field; danger and text on danger-wash; link on page and surface; success and warning on their wash and on surface; text on selected and accent-wash; and the local nav, current nav, inverse, info and header text. Ten ui pairs need Lc 60 and 4.5:1: text on surface-hover and surface-pressed, muted on surface-hover, on-action and on-danger on rest, hover and pressed, and on-accent on accent, because accent fills carry only short bold labels. Fourteen edges need 3:1: control-edge, focus and the invalid danger edge on page, surface, well and field, the danger edge on danger-wash, and focus on selected. Nine rest/hover/pressed neighbors need an OKLab distance of 0.02: action, danger and the surface states, including hover against page, surface, well and field. No text uses the incidental tier. All 120 checks pass. The lowest results are body Lc 77.8 (light success on success-wash), ui Lc 60.04 (dark on-action on action, a pass with almost no margin; teal 300 is the next step if the generator moves it), text 6.09:1, edge 3.77:1 and state distance 0.035. These are document measurements of authored values; the system's own check runs later on generated colors.

Brand and accent fills: harbor teal #0B6E69 takes white at Lc 85.2 (6.09:1), and ink reaches only Lc 21. Marigold #F5B700 is the one fill where no text reaches the body floor: white is Lc 37.2 and ink Lc 67.7. The recipe handles it by putting only the short bold "Yours" label and the needs-you count on marigold, in ink, checked at the ui tier; body text about ownership sits beside the chip on surface, never on it.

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
