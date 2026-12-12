# Workbench — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Workflow, HR, sales and support software for people who spend the day in tables. Keep everything within reach and mark what needs this person's action.

Use a white workspace on warm stone greys, merlot for actions and the current location, and saffron only for what needs the person's action. Compact density is the default; warmth comes from colour, type and plain words, not from extra space or illustration. Dark mode is the same idea at night: warm charcoal, a lighter merlot and the same saffron.

- Refero: none. Refero was unavailable during the category research, so this direction has no Refero style record.
- Mobbin: [Pipedrive organization record](https://mobbin.com/screens/6178b5a8-b478-4aed-99bc-d74b07a68383), [Remote dashboard](https://mobbin.com/screens/a193b5e1-cace-4f2c-84c1-6b46fabd928e) and [Attio companies table](https://mobbin.com/screens/94602448-d6fc-47df-a6eb-60619348d8ff). Attio informs density only; its rainbow tags are rejected.
- Published foundation: [Workbench design foundation](https://claude.ai/artifact/PLHepbwnEQ4K5TEkXrU9qE), built on the [category research](https://claude.ai/artifact/LWVv74tonytGrU7Rp3kU1c) and the [brand directions](https://claude.ai/artifact/4ao11KeLjjAQ7fNXK5WsGV). These pages are private to their owner.

The published foundation page is the style reference; it was generated from one
token source and has no Refero record. The Mobbin screenshots supply product
structure. The links above are the reference record for this recipe.

## Decision ledger

| Decision                                            | Evidence                                                                       | Adaptation and role                                                                                                         |
| --------------------------------------------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Dense and warm at once                              | Category research map and the directions page's recommendation                 | Compact by default with warm stone neutrals; warmth must not cost rows                                                      |
| What needs you comes first                          | Pipedrive Focus block and Remote Things to do                                  | Becomes the saffron queue strip and row mark; next and overdue actions sit above history on records                         |
| Merlot for action, ember for danger                 | Published colour rationale; the directions page notes merlot sits close to red | Danger is a red-orange ember with an icon or word, so an error never reads as the brand                                     |
| Grotesk for scanning, humanist for reading          | Published type rationale                                                       | Schibsted Grotesk titles and figures, Source Sans 3 interface text; both bundled locally under the Open Font Licence        |
| Retry on the failed control, Undo over confirmation | Published Button error state and voice                                         | Authored behavior: a failed action's own Button says Retry; reversible actions offer Undo instead of asking "Are you sure?" |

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
| page            | #FFFFFF | #15110D |
| surface         | #FFFFFF | #231E1A |
| well            | #FAF6F3 | #15110D |
| field           | #FFFFFF | #231E1A |
| surface-hover   | #F2EDE9 | #38332E |
| surface-pressed | #E5DED9 | #58524D |
| text            | #231E1A | #FAF6F3 |
| muted           | #58524D | #E5DED9 |
| line            | #E5DED9 | #38332E |
| control-edge    | #8C8580 | #8C8580 |
| action          | #7A2346 | #F0A1B9 |
| on-action       | #FFFFFF | #15110D |
| action-hover    | #631A38 | #FAC4D4 |
| action-pressed  | #4D142B | #FEE1E9 |
| link            | #7A2346 | #FAC4D4 |
| focus           | #231E1A | #FAF6F3 |
| danger          | #A12A00 | #FFCBBD |
| on-danger       | #FFFFFF | #15110D |
| danger-hover    | #7D1E00 | #FFE5DD |
| danger-pressed  | #5C1400 | #FFF4F1 |
| danger-wash     | #FFF4F1 | #400A00 |
| success         | #156D34 | #BDE5C4 |
| success-wash    | #F0FAF1 | #00290D |
| warning         | #845100 | #FCD69D |
| warning-wash    | #FFF5E8 | #341800 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

**Rules and brand list.** Every role is a step on an 11-step OKLCH ladder (50–950), generated as the published page does: the brand color is pinned at step 700, lightness is re-spaced toward 0.975 at step 50 and 0.245 at step 950, and chroma peaks at steps 500–600. Light: action is the brand color itself, action-hover is step 800, action-pressed 900 and link 700. Dark: action is step 300 with a stone-950 label, action-hover 200, action-pressed 100 and link 200. Focus is the text color in both modes, never a brand step. The brand does not tint the greys: stone is a fixed warm ladder. Ember (danger), forest (success), saffron (warning and accent) and slate (info) are fixed. The brand list, in order, is Merlot #7A2346, Plum #5E2B5C and Indigo #3A3A7A. A listed brand keeps its OKLCH hue at least 30° from ember, forest, saffron and slate, and passes every pair in Authored gaps and acceptance in both modes. Dark mode keeps the light hierarchy with lighter steps; it is not an inversion.

**Local roles.** These stay local to the system and add no template keys. Accent is saffron: fill #E5A000 in both modes, meaningful mark #A26900 / #E5A000, wash #FFF5E8 / #341800 and text #673C00 / #FCD69D. Saffron is also the warning color, so "look here" has one color. Info is slate: #275F8B on #F0F8FF, and #C0DDF7 on #072237. Nav: sidebar #F2EDE9 / #15110D, current item #E5DED9 / #38332E, item text #58524D / #D3CCC7 and current text #631A38 / #FEE1E9. Selected rows use #FFF3F6 / #390F1F with text and a 2px action-colored leading edge. Inverse surfaces use #231E1A / #FAF6F3 with #FFFFFF / #15110D text. On the nav fill the focus outline uses the nav item text, #58524D / #D3CCC7, and on inverse surfaces the inverse text.

### Typography

Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif for page titles 28/34px at 650, section titles and record names 22/28px at 650 (both -0.01em), panel and dialog titles 17/24px at 600, and KPI figures 28/32px at 650 with tabular figures (`tnum` on). Source Sans 3, ui-sans-serif, system-ui, sans-serif for card titles and group headers 15/20px at 600; body 14/20px at 400; compact table text 13/18px at 400, the default; table amounts 13/18px at 600; labels, column headers and badges 12/16px at 600, 0.01em; helper text and timestamps 12/16px at 400. Field values are 16/20px at 400 in every size. Button labels are 600 at 13/16px for small and 14/20px for default and large. Source Sans 3 figures are tabular by default; right-align amounts. Mono fields use ui-monospace, monospace only. Both families are under the SIL Open Font License 1.1; keep each OFL.txt beside its files.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property                                   | Value                                                                                                                                                                                                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Control heights                            | 28 / 32 / 36px                                                                                                                                                                                                                                            |
| Control horizontal padding                 | 10 / 12 / 14px                                                                                                                                                                                                                                            |
| Control / Card / Dialog radius             | 6 / 8 / 12px                                                                                                                                                                                                                                              |
| Card padding / row gap                     | 16 / 12px                                                                                                                                                                                                                                                 |
| Dialog widths                              | 360 / 440 / 720px                                                                                                                                                                                                                                         |
| Dialog header, body, footer padding        | 20px each                                                                                                                                                                                                                                                 |
| State duration                             | 120ms                                                                                                                                                                                                                                                     |
| Dialog enter / exit                        | 200ms / 150ms; opacity with a 4px rise, centered                                                                                                                                                                                                          |
| Easing by role                             | enter cubic-bezier(0.32, 0.72, 0, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1)                                                                                     |
| Press scale                                | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out                                                                                                                                                   |
| Hover-only effects                         | `@media (hover: hover) and (pointer: fine)`, authored, around the Card lift. Table row hover is a fill and uses plain `hover:`.                                                                                                                           |
| Table rows (compact default / comfortable) | 32 / 40px                                                                                                                                                                                                                                                 |
| Dialog motion                              | Opacity with a 4px rise in and a 4px drop out, centered; the scrim shares the timing. Opened from a keyboard shortcut or closed with Escape: no motion.                                                                                                   |
| State changes                              | Buttons, fields and the Card lift transition background-color, border-color, color and opacity, so a release mid-press glides back. Table row hover and selection change instantly, because they repeat all day. Keyboard activation shows no transition. |
| Pending                                    | The label fades to the 16px arc over 120ms, opacity only; the arc turns once every 600ms, linear.                                                                                                                                                         |

Small is the compact control (28px) and large the comfortable control (36px). Default sits between them on the 4px grid and holds a 16px field value. Compact density is the default: tables, toolbars and filter rows use small controls; forms and dialogs use default. Comfortable density swaps rows to 40px and is remembered per person. Small controls keep a 40px hit area on desktop by extending a pseudo-element past their box where neighbours allow; neighbouring hit areas never overlap.

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** a 6px rounded rectangle with a reserved 1px edge and no shadow. Default is merlot with a white label in light and light merlot with a stone-950 label in dark. Secondary, outline and ghost stay neutral. Use one default Button per view, and name the verb and object ("Save deal", "Delete 3 deals"). When an action fails, its own Button switches to the error variant and says Retry with an alert icon ("Retry save deal"), so the failure does not live only in a toast.
- **Input:** a 6px rounded field on the field fill with a 1px control edge, a label above at all times and a hint or error beneath. The error names the fix in words plus an icon ("Enter a number, like 96500.") and the field keeps what was typed. Amounts use tabular figures and end alignment; text stays start-aligned.
- **InputGroup:** one shell around a leading or trailing text unit (a currency code, or % after a value), the editable value and an optional trailing ghost action with a 4px inset and a 2px radius (the shell's 6px minus the inset). Keep the unit visible and outside the editable value. The approve-discount Dialog puts % after the value and shows the resulting amount in the hint.
- **Card:** an 8px panel with 16px padding, a 1px line edge and a stone-tinted shadow, 0 1px 2px rgba(35,30,26,0.07), in light; dark drops the shadow and keeps the edge. Cards hold records you open, such as a deal or a person: name and status in the header, then the title, then amount and date. Only an explicitly interactive Card lifts on hover, to 0 4px 12px rgba(35,30,26,0.12), 0 1px 3px rgba(35,30,26,0.08), by fading in a layer that carries the lifted shadow rather than animating the shadow itself. The lift sits behind `@media (hover: hover) and (pointer: fine)`, and the Card never moves. Do not wrap page sections in Cards.
- **Dialog:** a 12px panel on surface with a 1px line edge, a Schibsted Grotesk 17/24px title, description directly beneath, a scrolling body and a footer with actions at the end. The confirming action repeats the verb ("Delete 3 deals" / "Keep deals"). Scrim rgba(21,17,13,0.48) light / rgba(0,0,0,0.64) dark; shadow 0 16px 40px rgba(35,30,26,0.18), 0 2px 6px rgba(35,30,26,0.10) in light, and 0 18px 44px rgba(0,0,0,0.6) with a 1px rgba(255,248,240,0.08) edge in dark. It enters and exits as Geometry and motion states: centered, never scaled from nothing, and out faster than in.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A saffron queue strip sits between the page header and the deals table. It starts with a saffron dot and "3 need you" in accent text, lists one entry per record ("Brightwater Health at risk", "Northgate Credit Union date slipped", "Juniper Schools approve discount") and ends with a "Review all" link. It uses the accent wash, a 1px saffron edge and 8px radius. Each matching table row carries the same wash and a 3px saffron mark (#A26900 / #E5A000) at its leading edge. Saffron marks only what needs this person's action, and the count and reason are always words. Below a 640px container width, the entries stack as a list under the count. While deals load, the strip and the table show skeleton rows at their loaded heights, never a spinner. When an entry is resolved, its strip entry and the row's mark fade out over 120ms; the count changes without animation and no row slides. Table is outside the five recipe components; this is an authored page composition, not a new Card part.

## Proving screen and flow

Deals list → choose "Juniper Schools approve discount" in the queue strip → approve a 12% discount on Renewal + HR module ($73,400 to $64,592) in a Dialog → the first save fails and the Dialog keeps the value with a "Retry approval" Button → retry succeeds → a toast says "Approved 12% discount for Juniper Schools" with Undo for its reading time (about 250 words a minute, at least 4s), the row loses its saffron mark and the strip reads "2 need you". Cover no deals yet ("No deals yet" with New deal and Import CSV, keeping the table header and the body's height so the first deal does not shift the layout), no filter matches, a pending save, the failed save and a long account name. Toast is outside the five recipe components.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject saffron as decoration, category color, chart series or brand moment; illustrations, emoji or confetti on working screens; a rainbow tag on every value; records that lead with an activity log or a chart; a change shown without its baseline ("vs Q3"); danger in merlot's hue or without an icon or word; "Are you sure?" for a reversible action; frequent actions hidden behind More; staggered or sliding table rows; and motion on keyboard-initiated actions such as row navigation, shortcuts and Escape.

## Authored gaps and acceptance

The published foundation has no Button outline, dashed or link variant, a pressed state only on the default Button, no borderless, ghost or mono Input, no Card frame or panel, no InputGroup and only a simple confirm Dialog. All of these are authored here, with the Dialog widths, padding, scrim and motion, the small/default/large sizes, the queue strip's narrow arrangement and the approve-discount flow with its failure and recovery. surface-pressed (stone 200 / 700) and danger-pressed (ember 900 / 50) are authored roles.

Changed from the published page to meet this repository's floors: light muted moves from stone 600 to 700 (#716B66 to #58524D; it was Lc 71 on the well). Dark muted moves from stone 400 to 200 (#AAA49E to #E5DED9; it was Lc 47–53). Dark action moves from merlot 400/300/200 to 300/200/100 for rest, hover and pressed, because the stone-950 label on merlot 400 was Lc 48. Dark link moves from merlot 300 to 200. In dark, one danger role serves text, invalid edge and destructive fill: ember 200 with a stone-950 label, hover 100 and pressed 50; the published page used ember 300 text at Lc 66 and an ember 600 fill with white. Dark success and warning text move from step 300 to 200, dark info from slate 300 to 200, light current nav text from merlot 700 to 800 and dark current nav text from merlot 200 to 100. Dialogs use surface instead of the published raised step, so hover and pressed stay distinct inside them. Field values are 16px at every size; the published compact fields used 13px on wide screens. The look-and-feel review changes motion and focus: state transitions move from 90ms to 120ms; the Dialog moves from the published 240ms to 200ms in and 150ms out, keeping the published ease-in exit curve, cubic-bezier(0.4, 0, 1, 1); and focus outlines move from merlot 600 / 300 to the text color, because a brand-colored focus ring clashes with the interface. Selected rows keep a merlot leading edge. Following the shared easing roles, color and border changes move from cubic-bezier(0.2, 0, 0, 1) to `ease`.

Measured on the hex values above with the generator's APCA 0.0.98G-4g formula (the apca-w3 constants that `systems/lime/color/engine/measure.ts` uses) and the WCAG 2 ratio. Each mode has 60 checks. 27 body pairs need Lc 75 and 4.5:1: text, muted and danger on page, surface, well and field; danger and text on danger-wash; link on page and surface; success and warning on their wash and on surface; and the local nav, selected, inverse, accent and info text. Nine ui pairs need Lc 60 and 4.5:1: text on surface-hover and surface-pressed, muted placeholder on surface-hover, and on-action and on-danger on rest, hover and pressed. Fourteen edges need 3:1: control-edge, focus and the invalid danger edge on each surface, and the saffron mark. Ten rest/hover/pressed neighbours need an OKLab distance of 0.02. No text uses the incidental tier. All 120 checks pass. The lowest results are body Lc 75.8 (dark nav text), ui Lc 64.6 (dark on-action on action), text 6.01:1 (light success on its wash), edge 3.38:1 (light control-edge on well) and state distance 0.027. Plum and Indigo pass the same 120 checks; their lowest on-action results are Lc 63.7 and 64.9.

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
