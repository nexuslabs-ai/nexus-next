# Daylight — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

HR, approvals and other workflow tasks that most people do a few times a month. Make the one next step obvious and explain anything unfamiliar.

Use white Cards on a sage-tinted page, pine actions and lilac selection. Newsreader serif titles give the system its voice; Figtree carries everything people interact with. Comfortable density is the default, and compact still keeps 32px targets. Dark mode is a cool evening green-grey with a light pine for actions.

- Refero: none. Refero was unavailable during the category research, so this direction has no Refero style record.
- Mobbin: [Remote dashboard](https://mobbin.com/screens/a193b5e1-cace-4f2c-84c1-6b46fabd928e), [Remote employee profile](https://mobbin.com/screens/55627e95-ef55-472e-9580-fb1e2615d345) and [Deel people table](https://mobbin.com/screens/5b7f0257-fcfc-4928-8e03-0230204d499a). Deel informs the two-line person cell only, not its status colors.
- Published foundation: [Daylight design foundation](https://claude.ai/artifact/4D8tD2j7ED1ADV8JoS7MZT), built on the [category research](https://claude.ai/artifact/LWVv74tonytGrU7Rp3kU1c) and the [brand directions](https://claude.ai/artifact/4ao11KeLjjAQ7fNXK5WsGV). These pages are private to their owner.

The published foundation page is the style reference; it was generated from one
token source and has no Refero record. The Mobbin screenshots supply product
structure. The links above are the reference record for this recipe.

## Decision ledger

| Decision                               | Evidence                                                        | Adaptation and role                                                                                          |
| -------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| One clear next step                    | Remote dashboard's Things to do                                 | The "needs you today" Card leads the home screen, with one named action per row; one default Button per view |
| Serif titles, sans everything else     | Published type rationale; the directions page's type comparison | Newsreader for page, section and dialog titles only; Figtree for interface, tables and figures               |
| Two-line identity cells and roomy rows | Deel people table and Remote employee profile                   | 56px comfortable rows with a name over a role or account; 40px compact rows for admins who process lists     |
| Explain, don't assume                  | Published principle and voice                                   | Helper text under unfamiliar fields; errors and confirmations in full sentences that say what happens next   |
| Lilac marks selection, never text      | Published colour rationale                                      | Lilac fills selection and gentle highlights; text on lilac uses its dark step                                |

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
| page            | #F3F8F7 | #0D1311 |
| surface         | #FFFFFF | #1A211F |
| well            | #F3F8F7 | #0D1311 |
| field           | #FFFFFF | #1A211F |
| surface-hover   | #EAF0EE | #2E3634 |
| surface-pressed | #D9E2DF | #4E5653 |
| text            | #1A211F | #F3F8F7 |
| muted           | #4E5653 | #D9E2DF |
| line            | #D9E2DF | #2E3634 |
| control-edge    | #808986 | #808986 |
| action          | #1F5C57 | #9CCAC4 |
| on-action       | #FFFFFF | #0D1311 |
| action-hover    | #144844 | #C0DEDB |
| action-pressed  | #0D3633 | #DEEEEC |
| link            | #1F5C57 | #C0DEDB |
| focus           | #1A211F | #F3F8F7 |
| danger          | #A42221 | #FFCBC4 |
| on-danger       | #FFFFFF | #0D1311 |
| danger-hover    | #811313 | #FFE4E0 |
| danger-pressed  | #60090A | #FFF4F2 |
| danger-wash     | #FFF4F2 | #430404 |
| success         | #316B18 | #C4E4B9 |
| success-wash    | #F1FAEF | #0C2801 |
| warning         | #7B5100 | #F2D4AC |
| warning-wash    | #FDF6EC | #2F1C00 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

**Rules and brand list.** Every role is a step on an 11-step OKLCH ladder (50–950), generated as the published page does: the brand color is pinned at step 700, lightness is re-spaced toward 0.975 at step 50 and 0.245 at step 950, and chroma peaks at steps 500–600. Light: action is the brand color itself, action-hover is step 800, action-pressed 900 and link 700. Dark: action is step 300 with a sage-950 label, action-hover 200, action-pressed 100 and link 200. Focus is the text color in both modes, never a brand step. The brand does not tint the greys: sage is a fixed green-grey ladder. Lilac (accent), leaf (success), honey (warning), poppy (danger) and lake (info) are fixed. The brand list, in order, is Pine #1F5C57, Fig #6A2C57 and Olive #5A5620. A listed brand keeps its OKLCH hue at least 30° from lilac, leaf, honey, poppy and lake, and passes every pair in Authored gaps and acceptance in both modes. Dark mode keeps the light hierarchy with lighter steps; it is not an inversion.

**Local roles.** These stay local to the system and add no template keys. Accent is lilac: fill #B7A6F4 in both modes for selection marks and highlights, meaningful mark #7154B9 / #9F88E7, wash #F7F5FF / #231642 and text #47307C / #D2C8FD. Selected rows and items use the lilac wash with text. Info is lake: #1E5F8F on #F0F8FF, and #BDDEFA on #03223A. Nav: sidebar #F3F8F7 / #0D1311, current item #FFFFFF / #2E3634, item text #4E5653 / #C7D0CE and current text #1F5C57 / #DEEEEC. Inverse surfaces use #1A211F / #F3F8F7 with #FFFFFF / #0D1311 text. On the nav fill the focus outline uses the nav item text, #4E5653 / #C7D0CE, and on inverse surfaces the inverse text.

### Typography

Newsreader, 'Iowan Old Style', Georgia, serif for page titles 40/44px at 500, -0.015em, and for section and dialog titles 28/34px at 500, -0.01em. Use its optical-size axis (6–72) so titles stay sturdy at 28px. Figtree, ui-sans-serif, system-ui, sans-serif for everything else: card and panel titles 20/28px at 600; group headers and list item titles 16/24px at 600; body and comfortable table text 15/24px at 400, the default; compact table text and secondary lines 14/20px at 400; labels, column headers and badges 13/18px at 600; helper text and timestamps 12/16px at 400, 0.01em; KPI figures 30/36px at 600, -0.01em; table amounts 15/24px at 600. Field values are 16/24px at 400 in every size. Button labels are 600 at 14/20px for small and 15/20px for default and large. Turn on tabular figures (`tnum`) for every Figtree figure, because its default figures are proportional. Newsreader's figures are tabular by default, but titles carry no amounts. Mono fields use ui-monospace, monospace only. Both families are under the SIL Open Font License 1.1; keep each OFL.txt beside its files.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property                                   | Value                                                                                                                                                                                    |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Control heights                            | 32 / 40 / 48px                                                                                                                                                                           |
| Control horizontal padding                 | 12 / 16 / 20px                                                                                                                                                                           |
| Control / Card / Dialog radius             | 10 / 14 / 20px                                                                                                                                                                           |
| Card padding / row gap                     | 24 / 16px                                                                                                                                                                                |
| Dialog widths                              | 440 / 520 / 640px                                                                                                                                                                        |
| Dialog header, body, footer padding        | 24px each                                                                                                                                                                                |
| State duration                             | 150ms                                                                                                                                                                                    |
| Dialog enter / exit                        | 240ms / 180ms; opacity with a 4px rise, centered                                                                                                                                         |
| Easing by role                             | enter cubic-bezier(0.16, 1, 0.3, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1)                     |
| Press scale                                | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out                                                                                  |
| Hover-only effects                         | `@media (hover: hover) and (pointer: fine)`, authored, around the Card lift. Table row hover is a fill and uses plain `hover:`.                                                          |
| Table rows (comfortable default / compact) | 56 / 40px                                                                                                                                                                                |
| Dialog motion                              | Opacity with a 4px rise in and a 4px drop out, centered; the scrim shares the timing. Closed with Escape: no motion.                                                                     |
| State changes                              | Buttons, fields, table rows and the Card lift transition background-color, border-color, color and opacity, so a release mid-press glides back. Keyboard activation shows no transition. |
| Pending                                    | The label fades to the 16px arc over 150ms, opacity only; the arc turns once every 750ms, linear.                                                                                        |

Small is the compact control (32px) and default the comfortable control (40px), Daylight's default density. Large adds 8px on the 4px grid for the single primary action on a page and for touch screens. Compact density keeps every target at 32px or more, and extends its hit area to 40px with a pseudo-element where neighbours allow, never overlapping. Badges, tabs and avatars are full pills.

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** a 10px rounded rectangle with no shadow. Default is pine with a white label in light and light pine with a dark label in dark. Use one default Button per view, named for what happens ("Send request", "Approve discount"), never "Submit". Secondary sits on the well with a line edge. A destructive Button says what it changes ("Withdraw request"). Apart from the shared 0.96 press scale, nothing moves; states are color changes.
- **Input:** a 10px field with a 1px control edge and a Figtree 13/18px label above. Put helper text beneath anything unfamiliar, such as a tax code, notice period or accrual. Errors are full sentences that name the fix ("Choose 15 December 2026 or later, the day your leave starts."), never tooltips, and the field keeps its value.
- **InputGroup:** a flexible value with a leading or trailing text unit, such as % for a discount or days for leave, and an optional named action with a 4px inset and a 6px radius (the shell's 10px minus the inset). Put the plain-language consequence in the hint under the group ("Juniper Schools will pay $64,592").
- **Card:** a 14px panel with 24px padding, white on the sage page, with a 1px line edge and a soft shadow, 0 1px 2px rgba(26,33,31,0.05), 0 2px 8px rgba(26,33,31,0.04), in light; dark drops the shadow and keeps the edge. The header holds a Figtree 20/28px title and optional description, rows are divided, and actions come last. Only an explicitly interactive Card lifts, to 0 8px 24px rgba(26,33,31,0.10), 0 1px 3px rgba(26,33,31,0.06), by fading in a layer that carries the lifted shadow rather than animating the shadow itself. The lift sits behind `@media (hover: hover) and (pointer: fine)`, and the Card never moves.
- **Dialog:** a 20px panel with a Newsreader 28/34px title, a Figtree description in full sentences directly beneath, a scrolling body and a footer separated by a line. Name both actions ("Withdraw request" / "Keep request"). Scrim rgba(13,19,17,0.40) light / rgba(0,0,0,0.60) dark; shadow 0 20px 48px rgba(26,33,31,0.16), 0 2px 8px rgba(26,33,31,0.06) in light, and 0 20px 48px rgba(0,0,0,0.6) with a 1px rgba(240,255,250,0.08) edge in dark. It enters and exits as Geometry and motion states: centered, never scaled from nothing, and out faster than in.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A "Three deals need you today" Card leads the home screen, above any figures. Its Newsreader 28/34px title spells the count as a word up to nine and in figures above that. Each divided row holds a 9px status dot (danger, warning, or lilac for an approval), the account name in Figtree 16/24px at 600, the next step beneath in muted text, and one small secondary Button named for that step ("Find a sponsor", "Review dates", "Approve"). The dot always sits beside words. Show at most five rows, then a "See all" link. Below a 480px Card width, the Button moves under the text at full width. While requests load, the Card shows skeleton rows at their loaded height. Rows already there when the page loads do not animate; a row that arrives while the page is open fades in with a 4px rise. When a row is resolved, it fades out over 150ms and the rows below close the gap over 240ms with an ease-in-out, by moving rather than by animating height. This composition uses the five components and adds no Card part.

## Proving screen and flow

Home → the "Three deals need you today" Card → Approve on Juniper Schools → a Dialog titled "Approve a 12% discount?" explains that Juniper Schools will pay $64,592 instead of $73,400 and that Mara Okafor will be told → Approve discount → the save fails and the Dialog says "Your approval wasn't saved. Nothing has changed, so you can try again." with the value kept → Try again → success closes the Dialog, the row leaves the Card ("Two deals need you today") and a toast says "Discount approved. Mara Okafor will get an email." with Undo, shown for its reading time (about 250 words a minute, at least 6s). Cover nothing to approve ("Nothing to approve right now", at the Card's filled size so the layout does not jump), a pending save, the failed save, a long account name and compact density. Toast is outside the five recipe components.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject two default Buttons side by side and any Button labeled Submit; table text below 14px to fit more columns; tooltips as the only explanation and unexplained jargon such as FTE or PTO accrual; red for anything that is not an error or a destructive action; lilac carrying text; mascots, illustrations and soft gradients that tip the calm into a wellness app; Newsreader in labels, fields, tables or figures; bounce or spring on any control; entrance animation on content already there when the page loads; and interface motion longer than 300ms.

## Authored gaps and acceptance

The published foundation has no Button outline, dashed or link variant, a pressed state only on the default Button, no borderless, ghost or mono Input, no Card frame or panel, no InputGroup and only a simple confirm Dialog. All of these are authored here, with the Dialog widths, padding, scrim and motion, the small/default/large sizes, the needs-you Card's narrow arrangement and the approve-discount flow with its failure and recovery. surface-pressed (sage 200 / 700) and danger-pressed (poppy 900 / 50) are authored roles.

Changed from the published page to meet this repository's floors: light muted moves from sage 600 to 700 (#626A68 to #4E5653; it was Lc 73 on the page and well). Dark muted moves from sage 400 to 200 (#9EA7A5 to #D9E2DF; it was Lc 47–53). Dark link moves from pine 300 to 200. In dark, one danger role serves text, invalid edge and destructive fill: poppy 200 with a sage-950 label, hover 100 and pressed 50; the published page used poppy 300 text at Lc 66 and a poppy 600 fill with white. Dark success and warning text move from step 300 to 200, dark info from lake 300 to 200 and dark current nav text from pine 200 to 100, so Fig also passes. The published dark action steps (pine 300, 200, 100) pass and stay. Dialogs use surface instead of the published raised step, so hover and pressed stay distinct inside them. Field values are 16px at every size; the published fields used 15px. The look-and-feel review changes motion and focus: state transitions move from 120ms to 150ms; the Dialog moves from the published 320ms to 240ms in and 180ms out, and its exit curve from ease-in-out, cubic-bezier(0.4, 0, 0.6, 1), to ease-in, cubic-bezier(0.4, 0, 1, 1); and focus outlines move from pine 600 / 300 to the text color, because a brand-colored focus ring clashes with the interface.

Measured on the hex values above with the generator's APCA 0.0.98G-4g formula (the apca-w3 constants that `systems/lime/color/engine/measure.ts` uses) and the WCAG 2 ratio. Each mode has 60 checks. 27 body pairs need Lc 75 and 4.5:1: text, muted and danger on page, surface, well and field; danger and text on danger-wash; link on page and surface; success and warning on their wash and on surface; and the local nav, selected, inverse, accent and info text. Nine ui pairs need Lc 60 and 4.5:1: text on surface-hover and surface-pressed, muted placeholder on surface-hover, and on-action and on-danger on rest, hover and pressed. Fourteen edges need 3:1: control-edge, focus and the invalid danger edge on each surface, and the lilac mark. Ten rest/hover/pressed neighbours need an OKLab distance of 0.02. No text uses the incidental tier. All 120 checks pass. The lowest results are body Lc 75.2 (dark lilac text on its wash), ui Lc 69.7 (dark on-action on action), text 6.06:1 (light success on its wash), edge 3.35:1 (light control-edge on page) and state distance 0.025 (light page to surface-hover). Fig and Olive pass the same 120 checks; their lowest on-action results are Lc 64.8 and 69.5.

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
