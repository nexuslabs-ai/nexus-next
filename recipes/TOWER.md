# Tower — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Logistics control towers, dispatch, fleet and yard operations. Keep a live picture of many moving things quiet until one of them needs a decision, then make that decision unmistakable.

Use a dark slate console by default, condensed signage type, square 2px geometry and 28px rows. Colour only ever means status, plan or selection: chrome stays slate and actions are monochrome, so a red lamp is the loudest thing on screen. Light is an authored alternative with the same hierarchy.

- Refero: not available when this recipe was prepared; there is no style record.
- Mobbin: [Deputy schedule with a live status legend](https://mobbin.com/screens/fa53831a-00a8-4442-b4e1-82cc1d259ca6), [Felt map with an entity popover](https://mobbin.com/screens/58a17ddb-ae85-48cf-96d8-aa8c632517d7) and [Expensify inline hold reason](https://mobbin.com/screens/12345ff2-c224-44e5-991a-40687977ea94).
- Public product pages: [project44 exception management](https://www.project44.com/blog/in-platform-collaboration-the-key-to-efficient-exception-management/) and [Samsara platform experience](https://www.samsara.com/blog/meet-the-new-samsara-platform-experience) (2020). Their figures are vendor claims and are not repeated here.

The Mobbin screenshots supply product structure. The public product pages describe
category behavior in the vendors' own words. There is no Refero record. Source links
above and the private ops artifacts ([category research](https://claude.ai/artifact/48fvb94cETy1znbUH6NfEw),
[direction comparison](https://claude.ai/artifact/Ha2djJUd6XsEaapN3fciZ8) and
[foundation](https://claude.ai/artifact/NcvjQGfP3CfrnMFHoheYBC#tower)) are the
reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Colour only for status; monochrome actions | Category research: blue chrome and colour-only pills across the reference set | Slate chrome and ink or white actions; status lamps own the colour |
| Exceptions rail beside the live table | project44 exception management; Expensify screenshot | Each exception carries a reason, owner, deadline and one action; the map becomes a view, not the home |
| Status as shape, word and colour | Deputy screenshot | Lamp glyphs ▲ ■ ◆ ● ○ beside words; planned versus actual is outline versus fill |
| Condensed signage type and 28px rows | Samsara platform experience; Felt screenshot | Barlow Semi Condensed fits more columns; comfortable 36px rows stay available |
| Keyboard-first row actions | Component rules below | Authored behavior; the screenshots show no keyboard model |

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
| page | #F1F5F3 | #111715 |
| surface | #FFFFFF | #1A2220 |
| well | #E1E8E5 | #26312E |
| field | #FFFFFF | #1A2220 |
| surface-hover | #D2DCD8 | #2E3A36 |
| surface-pressed | #C3D0CB | #35433F |
| text | #111715 | #F1F5F3 |
| muted | #35433F | #E1E8E5 |
| line | #C3D0CB | #26312E |
| control-edge | #5B6F68 | #778C85 |
| action | #1A2220 | #F1F5F3 |
| on-action | #FFFFFF | #111715 |
| action-hover | #35433F | #E1E8E5 |
| action-pressed | #465751 | #C3D0CB |
| link | #0E438B | #BBE0FF |
| focus | #111715 | #F1F5F3 |
| danger | #83140C | #FFCDC6 |
| on-danger | #FFFFFF | #3E100B |
| danger-hover | #5D150E | #FFE6E3 |
| danger-pressed | #3E100B | #FFF4F2 |
| danger-wash | #FFF4F2 | #3E100B |
| success | #176B3A | #AEECC4 |
| success-wash | #EDFBF1 | #042A13 |
| warning | #693800 | #F8D69B |
| warning-wash | #FEF6E8 | #381802 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Tower also needs these local roles. They stay inside the system and are listed in
its GAPS.md when it is built.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| accent | #1A5FBF | #7CC4FF | Plan, selection and focus emphasis |
| on-accent | #FFFFFF | #111715 | Text on accent fills |
| accent-wash | #F0F8FF | #0C2141 | Soft accent background |
| selected | #F0F8FF | #0C2141 | Selected rows and items |
| info | #1A5FBF | #BBE0FF | Information text and icons |
| info-wash | #F0F8FF | #0C2141 | Information wash |
| nav | #1A2220 | #111715 | Navigation background |
| nav-text | #E1E8E5 | #E1E8E5 | Navigation items |
| nav-active | #35433F | #26312E | Current navigation item |
| nav-active-text | #FFFFFF | #F1F5F3 | Text of the current navigation item |
| header | #FFFFFF | #1A2220 | Page header band |
| header-text | #111715 | #E1E8E5 | Text on the header band |
| inverse | #1A2220 | #E1E8E5 | Toast and tooltip fill |
| on-inverse | #F1F5F3 | #111715 | Text on the inverse fill |

Accent is plan blue: selection and planned (not actual) data, such as an
outlined dock slot. Focus is a neutral ring in the text color, so it never reads
as plan or status. Accent fills carry only short bold labels. Info shares the
same hue. Status colors never appear on chrome, charts or badges that do not
report a status.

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

Proposed brand list: plan blue #1A5FBF first. The brand color drives accent, link
and selected. The slate neutrals and the monochrome action stay fixed colors.
This is a deliberate tension with the one-brand-color generator: Tower's identity
is that actions carry no brand color, so the brand shows only in plan and focus.

### Typography

Barlow Semi Condensed, 'Arial Narrow', system-ui, sans-serif for everything people read: body and table cells 13/18px at 400; labels and buttons 13/18px at 600; card title 16/22px at 600; section heading 20/26px at 600; page title 26/30px at 700; key figures 26/30px at 600. Metadata 12/16px at 400. Field values 16/24px at 400. Tabular lining figures in every table, key figure, countdown and input. IDs use the same family at 600, not mono. IBM Plex Mono, ui-monospace, monospace for raw payloads, EDI segments and logs only. Labels are sentence case; never uppercase. Both families are OFL fonts.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 28 / 32 / 36px |
| Control horizontal padding | 10 / 12 / 16px |
| Control / Card / Dialog radius | 2 / 2 / 2px |
| Card padding / row gap | 12 / 8px |
| Dialog widths | 400 / 560 / 720px |
| Dialog header, body, footer padding | 16px each |
| State duration | 100ms |
| Dialog enter / exit | 200ms / 150ms; opacity with a 4px rise, centered |
| Easing by role | enter cubic-bezier(0.2, 0, 0, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | Opted out: Tower is a dense, high-frequency console where the same row actions repeat hundreds of times a shift, so the pressed fill, shown at once, is the press feedback |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)` |
| Table row height, compact / comfortable | 28 / 36px; compact is the default |
| Status radius | 2px |
| Line / control-edge / focus width | 1 / 1 / 2px |
| Floating / overlay shadow | Three layers each. Light 0 1px 2px rgba(17,23,21,0.08), 0 4px 8px rgba(17,23,21,0.08), 0 12px 24px rgba(17,23,21,0.12) / 0 2px 4px rgba(17,23,21,0.08), 0 8px 16px rgba(17,23,21,0.12), 0 24px 48px rgba(17,23,21,0.18); dark the same offsets at rgba(0,0,0,0.4), 0.3 and 0.4 / 0.4, 0.4 and 0.5. Panels use borders, never shadows |
| Hover and selection | Row hover and keyboard row selection change instantly; button and field colors take 100ms |
| Interaction states | Hover, selected and current states change color, never font weight, so text never reflows |
| Press | The pressed fill shows at once on pointer-down, Enter or Space and returns over 100ms; the action fires on release, so dragging away cancels. Nothing scales |
| Hit areas | Compact 28px controls extend their hit area to 40px with a pseudo-element wherever it does not overlap a neighbor |
| Pending | The arc turns once every 600ms, linear |
| Changed value | One background highlight that fades over 1200ms. It is a one-shot keyframe, so a second change restarts it from full |
| Tooltips | Icon-only actions show their name after 400ms; while one tooltip is open, the next opens at once with no animation |
| Icons | Lucide 0.469.0, 1.75px stroke, square caps, miter joins |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** a square 2px rectangle with a 1px reserved edge and no shadow. Default is the monochrome action: slate ink in light, panel white in dark. Color enters only through destructive and error. Labels are a verb and an object ("Rebook dock"); a leading 16px icon is optional. Shortcut hints sit beside row actions in muted text, never inside the button's accessible name. Press feedback is the pressed fill, shown at once: never a scale, ripple or glow.
- **Input:** a 1px control edge on the field fill, label above in muted 12px at 600, hint or error below. Quantities and times are tabular and end-aligned; free text stays start-aligned. Editable text is 16px even on compact screens.
- **InputGroup:** a time field with the site's zone as trailing text ("16:40", then "PST") and an optional trailing ghost "Now" action. The zone is never part of the editable value and is not focusable. A dock or site code may lead as muted text.
- **Card:** a ruled 2px panel, flat, for board tiles and summaries, never wrapped around a table. The header holds the ID and a status lamp, body rows are divided, the footer holds owner and time. An interactive card opens through its ID link, not a link around the whole card; on a hover-capable pointer, hovering it adds the well fill, never a shadow or a lift.
- **Dialog:** a rectangular raised panel with a 1px line edge and the floating shadow; title and close on one row, description below, a body comparing the current and proposed slot, and a footer with Cancel (ghost) and the named action (default). Scrim rgba(0,0,0,0.6) in both themes. No background blur. Opened with the pointer, it and its scrim fade in over 200ms, the panel rising 4px, and leave over 150ms with opacity only; opened with Enter or closed with Escape, it appears and disappears at once. It stays centered and never scales.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

An exceptions rail beside the live shipment table. Each open exception shows a lamp, a short title, the shipment ID, a one-line reason, its owner and a deadline counting down, with its named action and Assign. Only the most urgent exception's action is the default Button; the rest are outline, so one primary shows at a time. With no open exceptions, the rail keeps its width and says so. Under the table, a dock plan shows planned slots as accent outlines, actual use as solid fills, re-planned slots hatched and a now line in danger. This is an authored page composition, not a new mandatory Card part.

## Proving screen and flow

Inbound today → move to the exceptions rail with the keyboard → open the late shipment → rebook it in Dialog (choose a dock, confirm the zoned time) → submit → confirm with an undo offer and update the row in place with one highlight. Cover no open exceptions, a dock that is already taken, a pending save and a keyboard-only pass (J and K to move, Enter to open, A to assign) in which nothing animates.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject color used for chrome, branding or chart series in status hues; looping alert pulses; count-up numbers and sliding rows on live data; animation on any keyboard-driven step; a world map as the default home; hover-only row actions; and cards wrapped around tables. Vendor marketing visuals stay outside the console.

## Authored gaps and acceptance

The light theme, the derived roles (surface-hover, surface-pressed, action-pressed, danger-hover, danger-pressed), the large control size, control padding, Dialog widths, padding and scrim, the InputGroup and Dialog anatomy, keyboard shortcuts and the proving flow are authored. The foundation used 13px field text and breakpoints at 600, 960 and 1440px; this recipe raises editable text to 16px and adopts the 768px navigation rule below, keeping 960 and 1440px for side-panel behavior. The foundation's Select, Table, Badge and Toast are outside the five components and need separate component work; the proving flow's undo confirmation depends on that Toast.

Look and feel were reviewed with the ask-emil skills, in sequence: emil-design-foundations, then emil-animations and emil-ui-polish. Focus moves from blue 600 / 300 (#0071D9 / #7CC4FF) to a neutral ring in the text color (slate 950 / 50), because colored focus rings clash and Tower's blue already means plan. Only one primary Button shows at a time in the exceptions rail. Cards open through a link rather than a link around the card. Floating and overlay shadows are layered. State changes take 100ms, inside the 100–150ms band; the pointer-opened Dialog and its scrim take 200ms in and 150ms out, while keyboard-driven steps never animate. Press shows at once, fires on release and never changes weight or scale. Compact controls extend to 40px hit areas, and the changed-value highlight is a one-shot keyframe. The focus change was measured again in the checks below.

Changed from the published foundation to meet this repository's floors, each by moving along its own scale. Light: muted moves from slate 600 to 700 (#465751 to #35433F); it was Lc 72 on the well. Danger moves from red 700 to 800 (#B42318 to #83140C), with hover 800 to 900 and pressed 900 to 950; danger text was Lc 66.3 on the well and 74.3 on the page. Link moves from blue 700 to 800 (#1A5FBF to #0E438B; Lc 73.4 on the page), warning from amber 700 to 800 (#8C5A00 to #693800; Lc 74.1 on its wash) and nav text from slate 200 to 100 (#C3D0CB to #E1E8E5; Lc 74.1). Dark: muted was Lc 52–56 and slate 200 still reached only Lc 71–74, so text moves from slate 100 to 50 (#E1E8E5 to #F1F5F3) and muted from slate 300 to 100 (#9DB0A9 to #E1E8E5), one step below text. Danger moves from red 300 to 200 (#FFABA0 to #FFCDC6), with hover 200 to 100 and pressed 100 to 50, because danger text was Lc 64–68; one danger role serves text, the invalid edge and the destructive fill, with a red-950 label. Link moves from blue 300 to 200 (#7CC4FF to #BBE0FF; Lc 65–66), success from green 300 to 200 (#7FDBA3 to #AEECC4; Lc 71), warning from amber 300 to 200 (#FFC145 to #F8D69B; Lc 73), info from blue 300 to 200 (#7CC4FF to #BBE0FF; Lc 64.7) and nav text from slate 300 to 100 (#9DB0A9 to #E1E8E5; Lc 56.3). Action hover moves from slate 200 to 100 (#C3D0CB to #E1E8E5) and pressed from slate 300 to 200 (#9DB0A9 to #C3D0CB), because the slate-950 label on slate 300 was Lc 57.8.

Measured on the hex values above with the generator's APCA 0.0.98G-4g formula (the apca-w3 constants that `systems/lime/color/engine/measure.ts` uses) and the WCAG 2 ratio. Each mode has 61 checks. 27 body pairs need Lc 75 and 4.5:1: text, muted and danger on page, surface, well and field; danger and text on danger-wash; link on page and surface; success and warning on their wash and on surface; text on selected and accent-wash; and the local nav, current nav, inverse, info and header text. Ten ui pairs need Lc 60 and 4.5:1: text on surface-hover and surface-pressed, muted on surface-hover, on-action and on-danger on rest, hover and pressed, and on-accent on accent, because accent fills carry only short bold labels. Fifteen edges need 3:1: control-edge, focus and the invalid danger edge on page, surface, well and field, the danger edge on danger-wash, focus on selected, and the plan-blue accent mark on surface. Nine rest/hover/pressed neighbors need an OKLab distance of 0.02: action, danger and the surface states, including hover against page, surface, well and field. No text uses the incidental tier. All 122 checks pass. The lowest results are body Lc 75.1 (light info on info-wash), ui Lc 67.3 (dark on-accent on accent), text 5.7:1, edge 3.76:1 and state distance 0.033. These are document measurements of authored values; the system's own check runs later on generated colors.

Brand and accent fills: plan blue #1A5FBF takes white at Lc 85.1 (6.12:1), and ink reaches only Lc 22.9, so nothing dark sits on it; Tower's default Button stays monochrome and never uses the brand fill. The dark accent #7CC4FF carries only short bold labels in slate 950, at Lc 67.3.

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
