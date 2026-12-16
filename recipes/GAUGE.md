# Gauge — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Triage-heavy sales, support and recruiting work for people who move through hundreds of records a day from the keyboard. Every mark on screen is a reading.

Use a white work area framed by a graphite sidebar, with hairline rules, 2px corners and flush panels. Signal yellow marks only the main action and the current selection marker, always with ink text and an ink edge. Cobalt marks links and selection; the focus outline and row cursor are ink, like every other edge. Status is a shape first and a color second. Dark mode brightens the yellow and turns the white work area into a graphite panel.

- Refero: none. Refero was unavailable during the category research, so this direction has no Refero style record.
- Mobbin: [Linear grouped issue list](https://mobbin.com/screens/6d0577b3-4b12-44bb-a816-39997cc4a080), [Plain support thread](https://mobbin.com/screens/4d247617-808a-47a8-8265-20bc44c8e72c) and [Linear bulk selection](https://mobbin.com/screens/c61980d9-a5a7-4ccf-aac8-b3ba125e299a). They inform structure and keyboard hints only, not Linear's or Plain's look.
- Published foundation: [Gauge design foundation](https://claude.ai/artifact/GFmvQUDWq1ckMhvMHEVhij), built on the [category research](https://claude.ai/artifact/LWVv74tonytGrU7Rp3kU1c) and the [brand directions](https://claude.ai/artifact/4ao11KeLjjAQ7fNXK5WsGV). These pages are private to their owner.

The published foundation page is the style reference; it was generated from one
token source and has no Refero record. The Mobbin screenshots supply product
structure. The links above are the reference record for this recipe.

## Decision ledger

| Decision                         | Evidence                                                    | Adaptation and role                                                                                        |
| -------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Status is a shape first          | Linear grouped issue list                                   | ● on track, ▲ at risk, ◆ slipping, ○ stalled, each with a word, so status reads in greyscale               |
| Keyboard hints you can see       | Plain support thread; the research's keyboard-hints opening | Key hints inside Buttons, menus and empty states; J/K, X and ⌘K everywhere                                 |
| Yellow primary with ink          | Directions page palette; ink on yellow is 12.4:1            | Yellow only on the main action and the selection marker; every yellow element has an ink label and an edge |
| One family in two widths         | Published type rationale                                    | Archivo at 112–118% width for titles and figures, and at 100% for data                                     |
| Flush panels, outlines for depth | Published shape and elevation                               | Panels have no radius; floating layers get an ink outline plus a short shadow                              |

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

| Role            | Light   | Dark    |
| --------------- | ------- | ------- |
| page            | #FFFFFF | #0F1217 |
| surface         | #FFFFFF | #14171C |
| well            | #F5F7FB | #0F1217 |
| field           | #FFFFFF | #14171C |
| surface-hover   | #EBEEF3 | #292C32 |
| surface-pressed | #DBDFE5 | #494D53 |
| text            | #14171C | #F5F7FB |
| muted           | #494D53 | #DBDFE5 |
| line            | #DBDFE5 | #292C32 |
| control-edge    | #7E8288 | #7E8288 |
| action          | #FFD21F | #FFD21F |
| on-action       | #0F1217 | #0F1217 |
| action-hover    | #FFE38A | #FFE38A |
| action-pressed  | #E0AF00 | #E0AF00 |
| link            | #2050FF | #C5D8FF |
| focus           | #14171C | #F5F7FB |
| danger          | #AA0F16 | #FFCBC4 |
| on-danger       | #FFFFFF | #0F1217 |
| danger-hover    | #86000A | #FFE4E0 |
| danger-pressed  | #630005 | #FFA89E |
| danger-wash     | #FFF4F2 | #450002 |
| success         | #006D3C | #B7E7C6 |
| success-wash    | #EEFAF2 | #002913 |
| warning         | #8B4500 | #FFCDAD |
| warning-wash    | #FFF4EE | #361700 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

**Rules and brand list.** The brand drives only the action roles and the selection marker; link comes from fixed cobalt and focus is the text color. The brand ladder is an 11-step OKLCH ladder (50–950), generated as the published page does, with the brand color pinned at step 300. In both modes, action is the brand color itself, action-hover is step 200 (lighter) and action-pressed is step 400 (darker). on-action is the more readable of ink #0F1217 and white on each action fill. The action edge is the more readable of ink and the fill itself against surface: ink in light, because yellow on white is 1.45:1, and the fill in dark. The brand does not tint the greys: graphite is a fixed cool ladder. Cobalt (accent and info), green (success), orange (warning) and red (danger) are fixed. The brand list, in order, is Signal yellow #FFD21F, Lime #C5F04A and Aqua #5CE1E6. All three take an ink label and an ink light-mode edge. A listed brand must be light enough that ink reaches Lc 60 on its step 400, keep its OKLCH hue at least 30° from cobalt, green, orange and red, and pass every pair in Authored gaps and acceptance in both modes. Signal pink #FF9AD5 and amber #FFB547 were checked and left off: ink on their pressed step reaches only Lc 51 and 56.

**Local roles.** These stay local to the system and add no template keys. Accent and info are cobalt: mark #2050FF / #759EFF, wash #F3F7FF / #03115F and text #143BD9 / #C5D8FF. Selected rows use the cobalt wash with text, and the row cursor is a 2px ink inset outline in the focus color. Nav is graphite in both modes: sidebar #0F1217, current item #292C32 with a 2px action-colored inset marker, item text #DBDFE5 and current text #FFFFFF. action-edge is #0F1217 / #FFD21F. Inverse surfaces use #14171C / #F5F7FB with #FFFFFF / #0F1217 text. On the graphite nav fill the focus outline uses the nav item text, #DBDFE5, and on inverse surfaces the inverse text.

### Typography

Archivo, ui-sans-serif, system-ui, sans-serif in two widths from one variable file with width (62–125%) and weight (400–800) axes. Wide: page titles 26/32px at 700 and 118% width; section titles and record names 20/26px at 700 and 115%; KPI figures 26/30px at 700 and 112%. Normal width: panel and dialog titles 16/22px at 700; group headers 14/20px at 700; body and comfortable table text 14/20px at 400; compact table text 13/18px at 400, the default; table amounts 13/18px at 600; labels, column headers and status 12/16px at 600, 0.01em; helper text, timestamps and key hints 12/16px at 400. Field values are 16/20px at 400 in every size. Button labels are 600 at 13/16px for small and default and 14/20px for large. Turn on tabular figures (`tnum`) for every figure and ID, because Archivo's default figures are proportional. IDs such as D-1071 use Archivo, not mono; mono fields use ui-monospace, monospace only. Archivo is under the SIL Open Font License 1.1; keep its OFL.txt beside the file.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property                                          | Value                                                                                                                                                                                                    |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Control heights                                   | 24 / 28 / 32px                                                                                                                                                                                           |
| Control horizontal padding                        | 8 / 10 / 12px                                                                                                                                                                                            |
| Control / Card / Dialog radius                    | 2 / 0 / 4px                                                                                                                                                                                              |
| Card padding / row gap                            | 16 / 8px                                                                                                                                                                                                 |
| Dialog widths                                     | 360 / 440 / 640px                                                                                                                                                                                        |
| Dialog header, body, footer padding               | 16px each                                                                                                                                                                                                |
| State duration                                    | 100ms                                                                                                                                                                                                    |
| Dialog enter / exit                               | 150ms / 110ms when opened with the pointer; opacity with a 4px rise, centered                                                                                                                            |
| Easing by role                                    | enter cubic-bezier(0, 0, 0, 1); exit cubic-bezier(0.5, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1)                                          |
| Press scale                                       | Opted out: no Button scales. Gauge is for dense tables and toolbars used hundreds of times a day, so press feedback is the pressed fill alone.                                                           |
| Hover-only effects                                | `@media (hover: hover) and (pointer: fine)`, authored, for any hover-only effect. Gauge has none: row hover is a fill and uses plain `hover:`.                                                           |
| Table rows (data / compact default / comfortable) | 24 / 28 / 36px                                                                                                                                                                                           |
| Dialog motion                                     | Opened from a shortcut (A, N, ⌘K) or closed with Escape: no motion. Opened with the pointer: opacity with a 4px rise in and a 4px drop out; the scrim shares the timing.                                 |
| State changes                                     | Buttons and fields transition background-color, border-color and color, so a release mid-press glides back. Row hover, the row cursor, selection, keyboard activation and J/K movement change instantly. |
| Pending                                           | The label swaps to the 16px arc with no crossfade; the arc turns once every 500ms, linear.                                                                                                               |
| Edges                                             | 1px control, line and action edges; 1.5px panel top rule                                                                                                                                                 |
| Focus outline                                     | 2px ink, the text color, with the shared 2px offset.                                                                                                                                                     |
| Icons                                             | 16px glyphs at every size, 1.5px stroke, square caps and mitred joins. This replaces the shared 16/20/20px in Size, layout and preference rules.                                                         |

Small is the data-density control (24px), default the compact control (28px) and large the comfortable control (32px): one size per published density. Small is a Button size for data-dense tables and toolbars. Input and InputGroup offer default and large only, because a 16px field value does not fit a 24px control. Comfortable density is for low-vision users and touch screens and must stay fully usable. Small and default controls keep a 40px hit area on desktop by extending a pseudo-element past their box where neighbours allow; neighbouring hit areas never overlap, so dense toolbars shrink them to the largest size that fits.

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** a 2px rectangle with a reserved edge and no shadow. Default is signal yellow with an ink label and a 1px ink edge in light; in dark the edge is the yellow itself. Use one yellow Button per view. A Button with a shortcut shows its key hint after the label ("New deal N") as a 12px chip with a 1px edge in the label color, at full opacity. Keep the hint out of the accessible name and expose it with `aria-keyshortcuts`. Secondary, outline and ghost stay graphite.
- **Input:** a 2px field with a 1px control edge, a 12/16px label above and a hint below. Errors are terse and actionable, with an icon ("Number only, e.g. 96500"), and the field keeps its value. Amounts are tabular and end-aligned; IDs and text stay start-aligned.
- **InputGroup:** one hairline shell around a leading text adornment (a search glyph, the D- ID prefix or a currency), the editable value and a trailing key hint ("⌘K") or ghost action with a 2px inset and square corners (the shell's 2px minus the inset). A key hint inside the group is a text adornment and is not focusable.
- **Card:** a flush panel with no radius, a 1px line edge and no shadow; data panels add a 1.5px text-colored top rule. Padding is 16px. The header holds the title, a count and actions, and rows are divided by hairlines. Tables run edge to edge with no Card around them.
- **Dialog:** a 4px panel with an ink outline and a short shadow: 0 0 0 1px #14171C, 0 16px 40px rgba(20,23,28,0.24) in light, and 0 0 0 1px #8A909A, 0 16px 40px rgba(0,0,0,0.65) in dark. The title is 16/22px at 700 with the description beneath, and the footer actions show key hints ("Cancel Esc", "Approve ⌘↵"). Scrim rgba(15,18,23,0.56) light / rgba(0,0,0,0.72) dark, with no blur. It never scales, and a Dialog opened from a shortcut appears at once, as Geometry and motion states.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The deals table opens with a "Needs you" group. Its header row sits on the well with an 8px action-colored square marker inside a 1px ink edge, "Needs you" at 700 and the count. Its rows follow, then an "Everything else" group. Rows are 28px and show the ID, deal, account, owner, stage with n/5, amount, close date, health as a shape plus a word, and the next step. The toolbar shows the key hints: J/K move the row cursor, X selects, Enter opens, A approves when the row offers it and ⌘K opens the command menu. While deals load, the table shows 28px skeleton rows under its real header, never a spinner. J/K, X and Enter move the row cursor, selection and focus with no transition, and an approved row moves to Everything else at once with focus following it. Table and Badge are outside the five recipe components; this is an authored page composition.

## Proving screen and flow

Deals list grouped by Needs you → J/K to D-1071 (Juniper Schools) → A opens the "Approve discount: D-1071" Dialog with an InputGroup holding 12 % and the new amount $64,592 in the hint → ⌘↵ saves → the save fails and the Dialog says "Save failed: D-1071. Server timeout. Press ⌘↵ to retry." with the value kept → ⌘↵ retries → success closes the Dialog, returns focus to the row, moves D-1071 to Everything else and shows a toast "D-1071: 12% discount approved" with "Undo ⌘Z" for its reading time (at least 4s). Cover "0 deals match these filters" (Clear filters ⌫, New deal N), which keeps the header and the body's height, a pending save, the failed save and a long account name in a 28px row. Toast is outside the five recipe components.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject yellow for warnings, highlights or large backgrounds; any yellow element without ink text and an edge; more than one yellow Button per view; color as decoration or brand flourish on working screens; status shown by color alone; a mouse-only action or shortcuts hidden in a help page; padding added to look premium; rounded panels and soft shadows; vague copy such as "Success!" or "Something went wrong"; ease-in on anything entering; and any animation on J/K, X, Enter, A or Escape.

## Authored gaps and acceptance

The published foundation has no Button outline, dashed or link variant, a pressed state only on the default Button, no borderless, ghost or mono Input, no Card frame or panel, no InputGroup and only a simple confirm Dialog. All of these are authored here, with the Dialog widths, padding, scrim and motion, the small/default/large sizes, the Needs you group's key bindings and the approve-discount flow with its failure and recovery. surface-pressed (graphite 200 / 700) and danger-pressed (red 900 / 300) are authored roles.

Changed from the published page to meet this repository's floors: light muted moves from graphite 600 to 700 (#63676D to #494D53; it was Lc 74 on the well). Dark muted moves from graphite 400 to 200 (#9DA1A8 to #DBDFE5; it was Lc 47–51). In light, action-hover moves from yellow 400 to 200 and action-pressed from 500 to 400: ink on step 500 was Lc 48 and white Lc 59, and step 400 is the darkest yellow that holds ink above Lc 60. Light and dark now share one order. Dark link moves from cobalt 300 to 200, and dark info text from cobalt 300 to 200. In dark, one danger role serves text, invalid edge and destructive fill: red 200 with an ink label, hover 100 and pressed 300; the published page used red 300 text at Lc 67 and a red 600 fill with white. Dark success and warning text move from step 300 to 200. Nav item text moves from graphite 300 to 200 in both modes (it was Lc 74.9). Dialogs use surface instead of the published raised step, so hover and pressed stay distinct inside them. Field values are 16px at every size; the published compact fields used 13px on wide screens. The look-and-feel review changes motion and focus: control transitions move from 60ms to 100ms, while row hover, the row cursor and selection become instant; a pointer-opened Dialog moves from 100ms to 150ms in and 110ms out, keeping the published ease-in exit curve; and the focus outline and row cursor move from cobalt to ink, the text color, because a brand-colored focus ring clashes with the interface. Cobalt still marks links and selection. Following the shared rules, the focus offset moves from the published 1px to 2px, and Gauge opts out of the press scale. Following the shared easing roles, color and border changes move from cubic-bezier(0.3, 0, 0, 1) to `ease`.

Measured on the hex values above with the generator's APCA 0.0.98G-4g formula (the apca-w3 constants that `systems/lime/color/engine/measure.ts` uses) and the WCAG 2 ratio. Each mode has 60 checks. 27 body pairs need Lc 75 and 4.5:1: text, muted and danger on page, surface, well and field; danger and text on danger-wash; link on page and surface; success and warning on their wash and on surface; and the local nav, selected, inverse, accent and info text. Nine ui pairs need Lc 60 and 4.5:1: text on surface-hover and surface-pressed, muted placeholder on surface-hover, and on-action and on-danger on rest, hover and pressed. Fourteen edges need 3:1: control-edge, focus and the invalid danger edge on each surface, and the cobalt mark. Ten rest/hover/pressed neighbours need an OKLab distance of 0.02. No text uses the incidental tier. All 120 checks pass. The lowest results are body Lc 76.6 (light success on its wash), ui Lc 63.8 (ink on pressed yellow), text 5.75:1 (light cobalt link on page), edge 3.60:1 (light control-edge on well) and state distance 0.028. Lime and Aqua pass the same 120 checks; their lowest on-action results are Lc 68.6 and 61.8.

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
