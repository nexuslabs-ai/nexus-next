# Tower — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Logistics control towers, dispatch, fleet and yard operations. Keep a live picture of many moving things quiet until one of them needs a decision, then make that decision unmistakable.

Use a dark slate console by default, condensed signage type, square 2px geometry and 28px rows. Color only ever means status, plan or selection: chrome stays slate and actions are monochrome, so a red lamp is the loudest thing on screen. Light is an authored alternative with the same hierarchy.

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
| Color only for status; monochrome actions | Category research: blue chrome and color-only pills across the reference set | Slate chrome and ink or white actions; status lamps own the color |
| Exceptions rail beside the live table | project44 exception management; Expensify screenshot | Each exception carries a reason, owner, deadline and one action; the map becomes a view, not the home |
| Status as shape, word and color | Deputy screenshot | Lamp glyphs ▲ ■ ◆ ● ○ beside words; planned versus actual is outline versus fill |
| Condensed signage type and 28px rows | Samsara platform experience; Felt screenshot | Barlow Semi Condensed fits more columns; comfortable 36px rows stay available |
| Keyboard-first row actions | Component rules below | Authored behavior; the screenshots show no keyboard model |
| Condensed type, 28px rows and lamp glyphs set Tower apart from Carbon and Ledger | `recipes/CARBON.md` and `recipes/LEDGER.md` | Tower shares Carbon's dark ruled console and blur-free rectangular Dialog, and Ledger's monochrome ink action. Barlow Semi Condensed, 28px default rows and the ▲ ■ ◆ ● ○ lamps are what make it Tower; a build that loses any of the three drifts toward Carbon or Ledger |

## Foundations

### Semantic colors

Use these names locally within the new system; they do not add keys to shared
packages. The palette below is an authored reference. Following the separate-system design,
the implementation derives color rules from it, supplies a fixed brand list, and
checks every listed brand in both modes. Exact colors may change to meet contrast.
The component rules below define
how each interactive state consumes these roles. Place success/warning/danger text
on its matching wash and include a visible label/icon. Do not reuse status colors
as carrier categories, series colors or decoration.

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
| success | #005529 | #AEECC4 |
| success-wash | #EDFBF1 | #042A13 |
| warning | #693800 | #F8D69B |
| warning-wash | #FEF6E8 | #381802 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Tower also needs these local roles. They stay inside the system and are listed in
its GAPS.md when it is built.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| accent | #1A5FBF | #7CC4FF | Plan and selection emphasis |
| on-accent | #FFFFFF | #111715 | Text on accent fills |
| accent-wash | #F0F8FF | #0C2141 | Soft accent background |
| selected | #F0F8FF | #0C2141 | Selected rows and items |
| info | #0E438B | #BBE0FF | Information text and icons |
| info-wash | #F0F8FF | #0C2141 | Information wash |
| nav | #1A2220 | #111715 | Navigation background |
| nav-text | #E1E8E5 | #E1E8E5 | Navigation items, and focus on the nav |
| nav-active | #35433F | #26312E | Current navigation item |
| nav-active-text | #FFFFFF | #F1F5F3 | Text of the current navigation item, and focus on it |
| header | #FFFFFF | #1A2220 | Page header band |
| header-text | #111715 | #E1E8E5 | Text on the header band, and focus on it |

Accent is plan blue: selection and planned (not actual) data, such as an
outlined dock slot. Accent fills carry only short bold labels. Info uses the same
hue. Status colors never appear on chrome, charts or badges that do not report a
status.

Focus is a 2px outline in the text role of the fill it sits on: text on page,
surface, well, field and selected rows, nav-text on the nav and nav-active-text on
the current nav item. Each of those edges is in the pair table below.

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

Proposed brand list: plan blue #1A5FBF first. The brand color drives accent,
info, link and selected. The slate neutrals and the monochrome action stay fixed
colors. This is a deliberate tension with the one-brand-color generator: Tower's
identity is that actions carry no brand color, so the brand shows only in plan,
links and selection.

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
| Press scale | Opted out: Tower is a dense, high-frequency console where the same row actions repeat hundreds of times a shift, so the pressed fill is the press feedback |
| Hover-only effects | None. Row, Button and Card hover change only fills, written with the plain `hover:` variant. A hover-only effect added later goes behind `@media (hover: hover) and (pointer: fine)`, written as an authored media query |
| Table row height, compact / comfortable | 28 / 36px; compact is the default. Tables are native page markup, not one of the five components |
| Status radius | 2px |
| Line / control-edge / focus width | 1 / 1 / 2px |
| Floating / overlay shadow | Three layers each. Light 0 1px 2px rgba(17,23,21,0.08), 0 4px 8px rgba(17,23,21,0.08), 0 12px 24px rgba(17,23,21,0.12) / 0 2px 4px rgba(17,23,21,0.08), 0 8px 16px rgba(17,23,21,0.12), 0 24px 48px rgba(17,23,21,0.18); dark the same offsets at rgba(0,0,0,0.4), 0.3 and 0.4 / 0.4, 0.4 and 0.5. Panels use borders, never shadows |
| Hover and selection | Row hover and keyboard row selection change at once; button and field colors take 100ms |
| Interaction states | Hover, selected and current states change color, never font weight, so text never reflows |
| Press | A pointer press shows the pressed fill at once and returns it over 100ms. The action fires on release, so dragging away cancels. Enter and Space show and clear the pressed fill at once, and activation follows the native button: Enter on key down, Space on key up. Nothing scales |
| Hit areas | Controls have at least a 40px hit area and standalone icon actions 44px, for every input type. Compact 28px controls extend theirs with a pseudo-element wherever it does not overlap a neighbor |
| Pending | The arc turns once every 600ms, linear |
| Changed value | A change that arrives from live data, such as a new ETA from a carrier feed, gets one background highlight that fades over 1200ms as a one-shot keyframe. A second change restarts it from full. A change the person makes, by pointer or keyboard, shows at once with no highlight. Reduced motion shows the highlight without the fade and clears it after 1200ms |
| Icons | Lucide 0.469.0, 1.75px stroke, square caps, miter joins |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** a square 2px rectangle with a 1px reserved edge and no shadow. Default is the monochrome action: slate ink in light, panel white in dark. Color enters only through destructive and error. Labels are a verb and an object ("Rebook dock"); a leading 16px icon is optional. Shortcut hints sit beside row actions in muted text, never inside the button's accessible name. Press feedback is the pressed fill: never a scale, ripple or glow.
- **Input:** a 1px control edge on the field fill, a label above in muted 13/18px at 600, and a hint or error below. Quantities and times are tabular and end-aligned; free text stays start-aligned. Editable text is 16px even on compact screens.
- **InputGroup:** a time field with the site's zone as trailing text ("16:40", then "PST") and an optional trailing ghost "Now" action. The zone is never part of the editable value and is not focusable. A dock or site code may lead as muted text.
- **Card:** a ruled 2px panel, flat, for board tiles and summaries, never wrapped around a table. The header holds the ID and a status lamp, body rows are divided, and the footer holds owner and time. An interactive card opens through its ID link, not a link around the whole card. Hovering it adds the well fill, never a shadow or a lift.
- **Dialog:** a rectangular raised panel with a 1px line edge and the floating shadow. Title and close share one row, with the description below, a body comparing the current and proposed slot, and a footer with Cancel (ghost) and the named action (default). Scrim rgba(0,0,0,0.6) in both themes, with no background blur. Opened with the pointer, it and its scrim fade in over 200ms on the enter curve, the panel rising 4px, and leave over 150ms on the exit curve. Opened with Enter or closed with Escape, it appears and disappears at once. It stays centered and never scales.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

An exceptions rail beside the live shipment table. Each open exception shows a lamp, a short title, the shipment ID, a one-line reason, its owner and a deadline counting down, with its named action and Assign. Only the most urgent exception's action is the default Button; the rest are outline, so one primary shows at a time. With no open exceptions, the rail keeps its width and says so. Under the table, a dock plan shows planned slots as accent outlines, actual use as solid fills, re-planned slots hatched and a now line in danger. This is an authored page composition, not a new mandatory Card part.

## Proving screen and flow

Inbound today → move to the exceptions rail with the keyboard → open the late shipment → rebook it in Dialog (choose a dock, confirm the zoned time) → submit → the row updates in place and shows an inline confirmation with an Undo button, which stays until the next row action. Cover no open exceptions, a dock that is already taken, a pending save and a keyboard-only pass (J and K to move, Enter to open, A to assign) in which nothing animates.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject color used for chrome, branding or chart series in status hues; looping alert pulses; count-up numbers and sliding rows on live data; animation on any keyboard-driven step; a world map as the default home; hover-only row actions; and cards wrapped around tables. Vendor marketing visuals stay outside the console.

## Authored gaps and acceptance

Authored in this recipe, with no source in the published foundation:

- The light theme.
- The derived roles surface-hover, surface-pressed, action-pressed, danger-hover and danger-pressed.
- The large control size, control padding, and the Dialog widths, padding and scrim.
- The InputGroup and Dialog anatomy, the keyboard shortcuts, the inline row confirmation and the proving flow.

Deviations from the published foundation:

- Editable text is 16px; the foundation used 13px.
- Navigation follows the 768px rule below, with 960 and 1440px kept for side-panel behavior; the foundation used 600, 960 and 1440px.
- The inverse and on-inverse roles are dropped: they served only the Toast and tooltip, which are not among the five components.
- The foundation's Select, Table, Badge and Toast are not among the five components. Tables are native page markup, and the proving flow confirms inline instead of with a Toast.
- These colors moved to meet the contrast floors or the focus rule:

| Role | Mode | Was | Now | Why |
| --- | --- | --- | --- | --- |
| muted | light | slate 600 #465751 | slate 700 #35433F | Lc 72 on the well |
| link | light | blue 700 #1A5FBF | blue 800 #0E438B | Lc 73.4 on the page |
| focus | light | blue 600 #0071D9 | slate 950 #111715 | Focus takes the text role of its fill, never a brand color |
| danger | light | red 700 #B42318 | red 800 #83140C | Lc 66.3 on the well |
| danger-hover | light | red 800 #83140C | red 900 #5D150E | Follows danger, one step past it |
| danger-pressed | light | red 900 #5D150E | red 950 #3E100B | Follows danger, two steps past it |
| success | light | green 700 #176B3A | green 800 #005529 | Lc 67.5 on the well |
| warning | light | amber 700 #8C5A00 | amber 800 #693800 | Lc 74.1 on its wash |
| info | light | blue 700 #1A5FBF | blue 800 #0E438B | Lc 65.4 on the well |
| nav-text | light | slate 200 #C3D0CB | slate 100 #E1E8E5 | Lc 74.1 on the nav |
| text | dark | slate 100 #E1E8E5 | slate 50 #F1F5F3 | Keeps text above muted, which moves to slate 100 |
| muted | dark | slate 300 #9DB0A9 | slate 100 #E1E8E5 | Lc 52–56; slate 200 measured Lc 71.4–75.4, under 75 on surface and well |
| action-hover | dark | slate 200 #C3D0CB | slate 100 #E1E8E5 | Keeps pressed one step past hover |
| action-pressed | dark | slate 300 #9DB0A9 | slate 200 #C3D0CB | The slate 950 label on slate 300 was Lc 57.8 |
| link | dark | blue 300 #7CC4FF | blue 200 #BBE0FF | Lc 65–66 |
| focus | dark | blue 300 #7CC4FF | slate 50 #F1F5F3 | Focus takes the text role of its fill, never a brand color |
| danger | dark | red 300 #FFABA0 | red 200 #FFCDC6 | Lc 64–68 |
| danger-hover | dark | red 200 #FFCDC6 | red 100 #FFE6E3 | Follows danger, one step past it |
| danger-pressed | dark | red 100 #FFE6E3 | red 50 #FFF4F2 | Follows danger, two steps past it |
| success | dark | green 300 #7FDBA3 | green 200 #AEECC4 | Lc 71 |
| warning | dark | amber 300 #FFC145 | amber 200 #F8D69B | Lc 73 |
| info | dark | blue 300 #7CC4FF | blue 200 #BBE0FF | Lc 64.7 on its wash |
| nav-text | dark | slate 300 #9DB0A9 | slate 100 #E1E8E5 | Lc 56.3 on the nav |

Brand and accent fills:

- Plan blue #1A5FBF takes white at Lc 85.1 (6.12:1); ink reaches only Lc 22.9. The default Button stays monochrome and never uses the brand fill.
- The dark accent #7CC4FF carries only short bold labels in slate 950, at Lc 67.3, so it is measured at the ui tier.

Contrast pairs, measured on the hex values above with the APCA 0.0.98G-4g constants that `systems/lime/color/engine/measure.ts` uses and the WCAG 2 ratio. Body text needs Lc 75 and 4.5:1, ui text Lc 60 and 4.5:1, edges 3:1, and neighboring rest, hover and pressed fills an OKLab distance of 0.02. All 95 pairs pass in light and in dark.

| Pair | Needs | Light | Dark |
| --- | --- | --- | --- |
| text on page | Lc 75, 4.5:1 | Lc 98.3, 16.50:1 | Lc 99.8, 16.50:1 |
| muted on page | Lc 75, 4.5:1 | Lc 87.5, 9.43:1 | Lc 91.0, 14.58:1 |
| link on page | Lc 75, 4.5:1 | Lc 85.1, 8.70:1 | Lc 84.1, 13.15:1 |
| danger on page | Lc 75, 4.5:1 | Lc 85.4, 9.22:1 | Lc 82.4, 12.79:1 |
| success on page | Lc 75, 4.5:1 | Lc 83.6, 8.19:1 | Lc 85.8, 13.48:1 |
| warning on page | Lc 75, 4.5:1 | Lc 85.5, 8.81:1 | Lc 83.6, 13.03:1 |
| info on page | Lc 75, 4.5:1 | Lc 85.1, 8.70:1 | Lc 84.1, 13.15:1 |
| text on surface | Lc 75, 4.5:1 | Lc 104.8, 18.15:1 | Lc 98.5, 14.76:1 |
| muted on surface | Lc 75, 4.5:1 | Lc 94.1, 10.37:1 | Lc 89.7, 13.05:1 |
| link on surface | Lc 75, 4.5:1 | Lc 91.6, 9.57:1 | Lc 82.9, 11.77:1 |
| danger on surface | Lc 75, 4.5:1 | Lc 91.9, 10.14:1 | Lc 81.1, 11.44:1 |
| success on surface | Lc 75, 4.5:1 | Lc 90.1, 9.01:1 | Lc 84.5, 12.06:1 |
| warning on surface | Lc 75, 4.5:1 | Lc 92.1, 9.69:1 | Lc 82.3, 11.66:1 |
| info on surface | Lc 75, 4.5:1 | Lc 91.6, 9.57:1 | Lc 82.9, 11.77:1 |
| text on well | Lc 75, 4.5:1 | Lc 90.3, 14.58:1 | Lc 95.8, 12.23:1 |
| muted on well | Lc 75, 4.5:1 | Lc 79.5, 8.33:1 | Lc 87.0, 10.81:1 |
| link on well | Lc 75, 4.5:1 | Lc 77.0, 7.69:1 | Lc 80.2, 9.75:1 |
| danger on well | Lc 75, 4.5:1 | Lc 77.3, 8.15:1 | Lc 78.4, 9.48:1 |
| success on well | Lc 75, 4.5:1 | Lc 75.6, 7.24:1 | Lc 81.8, 9.99:1 |
| warning on well | Lc 75, 4.5:1 | Lc 77.5, 7.79:1 | Lc 79.7, 9.66:1 |
| info on well | Lc 75, 4.5:1 | Lc 77.0, 7.69:1 | Lc 80.2, 9.75:1 |
| text on field | Lc 75, 4.5:1 | Lc 104.8, 18.15:1 | Lc 98.5, 14.76:1 |
| muted on field | Lc 75, 4.5:1 | Lc 94.1, 10.37:1 | Lc 89.7, 13.05:1 |
| link on field | Lc 75, 4.5:1 | Lc 91.6, 9.57:1 | Lc 82.9, 11.77:1 |
| danger on field | Lc 75, 4.5:1 | Lc 91.9, 10.14:1 | Lc 81.1, 11.44:1 |
| success on field | Lc 75, 4.5:1 | Lc 90.1, 9.01:1 | Lc 84.5, 12.06:1 |
| warning on field | Lc 75, 4.5:1 | Lc 92.1, 9.69:1 | Lc 82.3, 11.66:1 |
| info on field | Lc 75, 4.5:1 | Lc 91.6, 9.57:1 | Lc 82.9, 11.77:1 |
| text on selected | Lc 75, 4.5:1 | Lc 100.0, 16.92:1 | Lc 98.2, 14.58:1 |
| muted on selected | Lc 75, 4.5:1 | Lc 89.2, 9.66:1 | Lc 89.4, 12.89:1 |
| link on selected | Lc 75, 4.5:1 | Lc 86.7, 8.92:1 | Lc 82.6, 11.62:1 |
| danger on selected | Lc 75, 4.5:1 | Lc 87.1, 9.46:1 | Lc 80.8, 11.30:1 |
| success on selected | Lc 75, 4.5:1 | Lc 85.3, 8.40:1 | Lc 84.2, 11.91:1 |
| warning on selected | Lc 75, 4.5:1 | Lc 87.2, 9.04:1 | Lc 82.0, 11.52:1 |
| info on selected | Lc 75, 4.5:1 | Lc 86.7, 8.92:1 | Lc 82.6, 11.62:1 |
| text on surface-hover | Lc 60, 4.5:1 | Lc 83.0, 12.94:1 | Lc 93.5, 10.76:1 |
| muted on surface-hover | Lc 60, 4.5:1 | Lc 72.2, 7.39:1 | Lc 84.7, 9.51:1 |
| link on surface-hover | Lc 60, 4.5:1 | Lc 69.7, 6.82:1 | Lc 77.9, 8.58:1 |
| danger on surface-hover | Lc 60, 4.5:1 | Lc 70.1, 7.23:1 | Lc 76.1, 8.34:1 |
| success on surface-hover | Lc 60, 4.5:1 | Lc 68.3, 6.42:1 | Lc 79.5, 8.79:1 |
| warning on surface-hover | Lc 60, 4.5:1 | Lc 70.2, 6.91:1 | Lc 77.3, 8.50:1 |
| info on surface-hover | Lc 60, 4.5:1 | Lc 69.7, 6.82:1 | Lc 77.9, 8.58:1 |
| text on surface-pressed | Lc 60, 4.5:1 | Lc 75.9, 11.41:1 | Lc 90.8, 9.43:1 |
| muted on surface-pressed | Lc 60, 4.5:1 | Lc 65.1, 6.52:1 | Lc 82.1, 8.33:1 |
| link on surface-pressed | Lc 60, 4.5:1 | Lc 62.6, 6.02:1 | Lc 75.2, 7.51:1 |
| danger on surface-pressed | Lc 60, 4.5:1 | Lc 62.9, 6.38:1 | Lc 73.5, 7.30:1 |
| success on surface-pressed | Lc 60, 4.5:1 | Lc 61.1, 5.66:1 | Lc 76.9, 7.70:1 |
| warning on surface-pressed | Lc 60, 4.5:1 | Lc 63.1, 6.10:1 | Lc 74.7, 7.44:1 |
| info on surface-pressed | Lc 60, 4.5:1 | Lc 62.6, 6.02:1 | Lc 75.2, 7.51:1 |
| success on success-wash | Lc 75, 4.5:1 | Lc 85.6, 8.44:1 | Lc 83.8, 11.59:1 |
| text on success-wash | Lc 75, 4.5:1 | Lc 100.3, 17.00:1 | Lc 97.8, 14.19:1 |
| warning on warning-wash | Lc 75, 4.5:1 | Lc 87.1, 9.03:1 | Lc 82.0, 11.61:1 |
| text on warning-wash | Lc 75, 4.5:1 | Lc 99.9, 16.90:1 | Lc 98.2, 14.69:1 |
| danger on danger-wash | Lc 75, 4.5:1 | Lc 86.7, 9.41:1 | Lc 80.8, 11.53:1 |
| text on danger-wash | Lc 75, 4.5:1 | Lc 99.6, 16.83:1 | Lc 98.2, 14.87:1 |
| info on info-wash | Lc 75, 4.5:1 | Lc 86.7, 8.92:1 | Lc 82.6, 11.62:1 |
| text on info-wash | Lc 75, 4.5:1 | Lc 100.0, 16.92:1 | Lc 98.2, 14.58:1 |
| text on accent-wash | Lc 75, 4.5:1 | Lc 100.0, 16.92:1 | Lc 98.2, 14.58:1 |
| on-action on action | Lc 60, 4.5:1 | Lc 105.7, 16.23:1 | Lc 98.3, 16.50:1 |
| on-action on action-hover | Lc 60, 4.5:1 | Lc 98.1, 10.37:1 | Lc 90.3, 14.58:1 |
| on-action on action-pressed | Lc 60, 4.5:1 | Lc 91.4, 7.66:1 | Lc 75.9, 11.41:1 |
| on-danger on danger | Lc 60, 4.5:1 | Lc 96.2, 10.14:1 | Lc 80.3, 11.53:1 |
| on-danger on danger-hover | Lc 60, 4.5:1 | Lc 102.1, 13.30:1 | Lc 91.2, 13.77:1 |
| on-danger on danger-pressed | Lc 60, 4.5:1 | Lc 105.4, 16.36:1 | Lc 97.6, 15.17:1 |
| on-accent on accent (short bold labels only) | Lc 60, 4.5:1 | Lc 85.1, 6.12:1 | Lc 67.3, 9.68:1 |
| nav-text on nav | Lc 75, 4.5:1 | Lc 89.7, 13.05:1 | Lc 91.0, 14.58:1 |
| nav-active-text on nav-active | Lc 75, 4.5:1 | Lc 98.1, 10.37:1 | Lc 95.8, 12.23:1 |
| header-text on header | Lc 75, 4.5:1 | Lc 104.8, 18.15:1 | Lc 89.7, 13.05:1 |
| control-edge on page | 3:1 | 4.87:1 | 5.08:1 |
| focus on page | 3:1 | 16.50:1 | 16.50:1 |
| danger on page (invalid edge) | 3:1 | 9.22:1 | 12.79:1 |
| control-edge on surface | 3:1 | 5.36:1 | 4.54:1 |
| focus on surface | 3:1 | 18.15:1 | 14.76:1 |
| danger on surface (invalid edge) | 3:1 | 10.14:1 | 11.44:1 |
| control-edge on well | 3:1 | 4.31:1 | 3.76:1 |
| focus on well | 3:1 | 14.58:1 | 12.23:1 |
| danger on well (invalid edge) | 3:1 | 8.15:1 | 9.48:1 |
| control-edge on field | 3:1 | 5.36:1 | 4.54:1 |
| focus on field | 3:1 | 18.15:1 | 14.76:1 |
| danger on field (invalid edge) | 3:1 | 10.14:1 | 11.44:1 |
| danger on danger-wash (invalid edge on its fill) | 3:1 | 9.41:1 | 11.53:1 |
| focus on selected | 3:1 | 16.92:1 | 14.58:1 |
| nav-text on nav (focus on nav) | 3:1 | 13.05:1 | 14.58:1 |
| nav-active-text on nav-active (focus on current nav) | 3:1 | 10.37:1 | 12.23:1 |
| header-text on header (focus on header band) | 3:1 | 18.15:1 | 13.05:1 |
| accent on surface (plan mark) | 3:1 | 6.12:1 | 8.66:1 |
| action → action-hover | 0.02 OKLab | 0.126 | 0.042 |
| action-hover → action-pressed | 0.02 OKLab | 0.071 | 0.079 |
| danger → danger-hover | 0.02 OKLab | 0.085 | 0.062 |
| danger-hover → danger-pressed | 0.02 OKLab | 0.076 | 0.035 |
| well → surface-hover | 0.02 OKLab | 0.039 | 0.034 |
| surface-hover → surface-pressed | 0.02 OKLab | 0.040 | 0.033 |
| surface → surface-hover | 0.02 OKLab | 0.115 | 0.093 |
| page → surface-hover | 0.02 OKLab | 0.081 | 0.139 |
| field → surface-hover | 0.02 OKLab | 0.115 | 0.093 |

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
