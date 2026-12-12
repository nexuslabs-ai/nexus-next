# Console — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Developer and data tools: observability, logs, pipelines and on-call work. Make problems impossible to miss in long, dense lists, and keep everything else quiet.

Use a dark graphite workspace, Archivo at semi-condensed width for labels, JetBrains Mono for every number and identifier, Ice for actions, and a magenta Pulse that only ever means live. Default to dark; light is a complete alternative. Carbon covers the same category; Console is the denser choice in which colour never decorates. Motion is nearly absent: dialogs fade without moving, and anything opened from the keyboard appears with no transition.

- Refero: none. Refero was not available when this direction was researched.
- Mobbin: [Railway service logs](https://mobbin.com/screens/c787daa8-5b48-4718-94ff-11b0eb5457f3), [Neon compute monitoring](https://mobbin.com/screens/c5ee5c89-e7ad-43fc-828a-46315320e455), [Modal function metrics](https://mobbin.com/screens/c45ca886-b69b-4675-8ef3-abeb91ff887e), [Cloudflare Workers observability](https://mobbin.com/screens/cbf28d46-8663-4731-a826-179bc4f0fb16).

The Mobbin screenshots supply product structure only. The visual direction comes from
an authored foundation, Console, made in a three-phase exploration of developer and
data tools: research across 24 screens from 17 products, three brand directions, then
this foundation. Source links above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Dark graphite workspace, compact rows | Railway and Modal screenshots | Default to dark with a full light theme. Tables keep 30px rows; controls grow to 32px so 16px field text fits |
| Failed rows tinted across their full width | Railway screenshot | danger-wash across the row, a 3px danger edge and a Failed label; never colour alone |
| No data drawn differently from zero | Neon screenshot | Hatched gaps in charts and the words No data in cells and cards |
| Time range as the main control | Cloudflare screenshot | 1h, 24h, 7d and 30d above every table and chart, with the range also stated in words |
| Colour only carries meaning | Authored direction | Ice for actions, Pulse only for live data, status hues only for status, neutral focus outlines |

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
| page | #F3F5F6 | #0B0D0E |
| surface | #FFFFFF | #111416 |
| well | #E4E8EB | #0B0D0E |
| field | #FFFFFF | #0B0D0E |
| surface-hover | #D8DDE2 | #1E2327 |
| surface-pressed | #C9D0D6 | #2A3036 |
| text | #111416 | #F3F5F6 |
| muted | #3B434B | #C9D0D6 |
| line | rgba(17, 20, 22, 0.12) | #2A3036 |
| control-edge | #59636D | #7D8893 |
| action | #004A57 | #7FDBF0 |
| on-action | #FFFFFF | #0B0D0E |
| action-hover | #00333D | #B5EBF8 |
| action-pressed | #002028 | #DBF5FC |
| link | #004A57 | #7FDBF0 |
| focus | #111416 | #F3F5F6 |
| danger | #AB0023 | #FFC9C6 |
| on-danger | #FFFFFF | #0B0D0E |
| danger-hover | #7F0017 | #FFE5E3 |
| danger-pressed | #5B000D | #FFF4F3 |
| danger-wash | #FFF4F3 | #3D0005 |
| success | #004E30 | #9AE2BA |
| success-wash | #EFFAF3 | #002312 |
| warning | #623400 | #F2D6A6 |
| warning-wash | #FCF6EB | #301200 |

Local roles, used only by this system. List each in the system's `GAPS.md` as a
name that is not an existing nxds name.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| raised | #FFFFFF | #111416 | Menus and popovers. In dark mode it equals surface and is separated by line and shadow. |
| selected | #ECFAFD | #00333D | Selected rows and items. |
| selected-edge | #004A57 | #7FDBF0 | The 3px marker on a selected row, so selection never relies on a tint alone. |
| line-subtle | #E4E8EB | #1E2327 | Row dividers inside a panel. |
| disabled-text | #7D8893 | #59636D | Reserved; the shared rule below uses muted for disabled text. |
| inverse | #111416 | #E4E8EB | Tooltips. |
| on-inverse | #F3F5F6 | #111416 | Tooltip text. |
| accent | #960079 | #F062C9 | Pulse. Live data only: the live dot, the now line on charts and rows that just arrived. No text sits on it. |
| accent-wash | #FFF3FA | #520041 | Tinted background for accent emphasis. |
| accent-text | #73005C | #FAC5E7 | Accent colour when it has to be text. |
| info | #004A57 | #7FDBF0 | Informational text and icons. |
| info-wash | #ECFAFD | #002028 | Informational banners and badges. |

The brand color is #7FDBF0 (Ice). Every other color
above was generated from it or from fixed neutral, accent and status anchors in
OKLCH. No text ever sits on Pulse: it marks live data as a dot, and the word Live sits beside it.

Authoring check, measured on the hex values above with WCAG 2 and APCA 0.0.98G:
176 WCAG pairs reach 4.5:1 for text and 3:1 for edges, focus and selection;
96 APCA pairs meet the repository floor (lowest body Lc 76.1, lowest ui Lc 65.4);
and all 14 rest, hover and pressed neighbours are at least 0.02 apart in OKLab.
The focus outline uses the text colour and reaches at least 12.5:1 on every surface it can sit on.
This is evidence for the proposal only. These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

### Typography

Archivo, system-ui, sans-serif: body 13/20px at 400; labels and buttons 13/16px at 500 with 87.5% width; card title 15/20px at 600; page title 24/28px at 600 with 87.5% width. Field values 16/24px at 400 and normal width. JetBrains Mono, ui-monospace, monospace for every number, identifier, hash and timestamp, with tabular figures; metadata 12/16px in JetBrains Mono. KPI values 32/36px in JetBrains Mono at 500. Licenses: Archivo and JetBrains Mono, SIL Open Font License 1.1. Do not set labels in uppercase mono. Hover, selected and current states change colour only, never weight, so nothing reflows.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 32 / 36 / 44px |
| Minimum hit area | 40px desktop; 44px on touch and for standalone icon actions, extended with a pseudo-element and never overlapping |
| Control horizontal padding | 10 / 12 / 16px |
| Control / Card / Dialog radius | 2 / 4 / 6px |
| InputGroup inner action radius | 0px (2px outer minus the 4px inset) |
| Card padding / row gap | 12 / 8px |
| Dialog widths | 384 / 560 / 720px |
| Dialog header, body, footer padding | 16px each |
| Spacing steps | 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64px; 20 and 40px are this system's additions to the shared scale |
| State duration | 100ms |
| Dialog enter / exit | 200ms / 150ms; opacity only, no movement, centered |
| Easing by role | enter cubic-bezier(0.23, 1, 0.32, 1); exit cubic-bezier(0.55, 0.055, 0.675, 0.19); move cubic-bezier(0.645, 0.045, 0.355, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | Opted out: Console is a dense, high-frequency tool, so the pressed colour on pointer down gives the feedback and no Button scales |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)` |
| Copy icon swap | 300ms, cubic-bezier(0.25, 0.1, 0, 1) |
| Pending arc rotation | 600ms per turn, linear |
| Arrival edge fade | 1200ms, linear |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** a 2px-cornered rectangle with a 1px reserved edge and a label at 87.5% width. Default fills with Ice; in light mode it uses deep Ice 800 with white text. One default button per view; everything else is secondary, outline or ghost. In dark mode hover and press get lighter, in light mode darker. The pressed colour applies on pointer down and eases back over 100ms on release; Console opts out of the press scale. Hover changes colour only, and hover-only effects sit behind `@media (hover: hover) and (pointer: fine)`, so a tap on a touch screen never leaves one stuck. With an icon, the icon side has 2px less padding than the text side, so the label looks centred. Icons are 16px with 1.75 strokes and square caps. No glow or gradient.
- **Input:** a field darker than its panel in dark mode, with a 1px control edge and 2px corners. The mono variant is for identifiers and numbers. Placeholder uses muted. The hint line below is reserved, so an error replaces it without moving the field; an error always shows a danger edge, an icon and its message together.
- **InputGroup:** a muted mono prefix, the editable value and a trailing Copy action as a ghost button with a 4px inset and square corners, in one shell. Typical use: an API key or connection string. The prefix is never part of the value. On Copy the icon swaps to a check, scaling up from 0.3 with a fade and a 3px blur clearing over 300ms. Both icons are always rendered, so the button never changes size. The check stays for 1.5 seconds.
- **Card:** a 4px panel with a 1px line edge and no shadow in dark mode. The header holds the title and the time range in words, for example Last 24 hours. The value is set in JetBrains Mono with tabular figures; the change line below is muted unless it reports a status. Missing data reads No data, never 0.
- **Dialog:** a 6px raised panel with a 1px line edge: title and close on one row, description below, scrolling body and ruled footer. Cancel is a ghost button set apart from the action, and a destructive action never sits next to another filled button. A destructive confirmation asks for the object's name before its action enables. It fades in over 200ms on the enter curve and out over 150ms on the exit curve, with no movement, so its text is readable from the first frame; the scrim fades on the same durations and curves. Opened from a keyboard shortcut or the command palette, it appears and closes at once. Scrim rgba(0,0,0,0.60) in both themes; shadow 0 1px 2px rgba(11,13,14,0.08), 0 6px 12px -2px rgba(11,13,14,0.10), 0 18px 40px -8px rgba(11,13,14,0.24) light / 0 20px 48px -8px rgba(0,0,0,0.70) dark.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The run table: 30px rows, numbers right-aligned in JetBrains Mono with tabular figures, a failed row tinted with danger-wash across its whole width with a 3px danger edge and a Failed label, and a still Pulse dot beside the word Live on streaming rows; it never blinks. A row that arrives after the page has loaded shows a 3px Pulse edge that fades out over 1200ms, linear; rows present at load show none, and new rows appear in place without sliding. The edge and chart hatching are decorative and never catch clicks. Arrow-key movement through rows is instant. A 1h, 24h, 7d and 30d control sits above every table and chart. Tables are outside the five components; build this composition in the lab from Card and native table markup.

## Proving screen and flow

Pipelines → filter to failed runs → open crm_contacts → Reconnect source in a Dialog with an InputGroup for the token → submit → busy → the row returns to Healthy and states when it recovered. Include no pipelines, no filter matches, a failed reconnect that keeps the entered value, and a 60-character pipeline name that truncates with an ellipsis character while its accessible name stays whole. The empty list takes the size of a filled one, so adding the first pipeline does not shift the layout.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject colour used as decoration, such as an Ice-tinted card to draw attention; padding added at the cost of rows; missing hours drawn as zero; actions that appear only on hover; neon glows and gradients on black; uppercase monospace labels; an animated command palette; blinking live dots; rows that slide in; brand-coloured focus outlines.

## Authored gaps and acceptance

Light theme, control heights for 16px field text, InputGroup, Dialog anatomy, scrim values and the proving flow are authored. The screenshots show dense dark tables, logs and charts, but no editing flow or keyboard behavior.

Differences from the Console foundation page, made to fit this repository: controls are
at least 32px tall so field values can be 16px; disabled text uses muted, as the
shared rule below requires; reduced motion comes from the system's explicit
preference rather than a media query; select, table, badge and toast are not among
the five components and appear only inside the signature composition and lab. A look-and-feel review then ran emil-design-foundations, emil-animations and emil-ui-polish, in that order. It changed: translucent light-mode lines; three-layer light shadows; a neutral focus outline in place of Ice; 40px minimum hit areas; a 100ms state duration; Dialog 200ms in and 150ms out with a matching scrim; no transition for keyboard-opened dialogs; a still Live dot with a one-time arrival fade, replacing the foundation page's pulse; and a Copy icon swap that never resizes the button. It now follows the shared motion and focus rules: an ease-in exit, a curve for each easing role, the hover query, and an opt-out from the press scale for dense screens.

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
