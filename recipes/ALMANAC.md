# Almanac — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Developer and data tools for mixed teams: analysts, admins and engineers who visit weekly rather than live in the product. Make every number understandable on its own by putting its context beside it.

Use warm stone neutrals, Atkinson Hyperlegible Next and Mono, an aubergine action colour and a marigold highlighter that marks one thing per view. Comfortable by default, with compact as a remembered preference. Default to light; dark is a complete alternative. Motion is gentle and brief: things settle into place within a quarter of a second, and nothing lingers or bounces.

- Refero: none. Refero was not available when this direction was researched.
- Mobbin: [Supabase new project form](https://mobbin.com/screens/0ed27726-0706-4b19-b8f2-8cb8c8043a25), [Render metrics with event timeline](https://mobbin.com/screens/ee664fb8-04ae-45af-8adc-f980b20698eb), [Snowflake performance explorer](https://mobbin.com/screens/3f97546d-57e4-4d33-8354-8da23aaaf3ff), [Supabase Realtime empty state](https://mobbin.com/screens/63bdbef0-d4a1-47dd-8b59-1ef592ae2fb9).

The Mobbin screenshots supply product structure only. The visual direction comes from
an authored foundation, Almanac, made in a three-phase exploration of developer and
data tools: research across 24 screens from 17 products, three brand directions, then
this foundation. Source links above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Each field explains its consequence | Supabase form screenshot | A one-line hint under every Input and InputGroup; labels never rely on jargon alone |
| Events annotated on charts | Render screenshot | A marigold highlight marks the one annotated event; the event is also named in words |
| Scope shown as label and value | Snowflake screenshot | Filters read as label and value; they sit outside the five components and are built in the lab |
| Empty state teaches setup | Supabase empty-state screenshot | An empty Card lists setup steps with an action under each, at the size of the filled Card |
| Hyperlegible type for identifiers and keys | Authored direction | Atkinson Hyperlegible Next and Mono, so 0/O and l/I/1 never collide when people copy keys |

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
| page | #FAF9F7 | #161412 |
| surface | #FFFFFF | #24211E |
| well | #F2F0EC | #161412 |
| field | #FFFFFF | #161412 |
| surface-hover | #ECE9E3 | #37332E |
| surface-pressed | #E4E0D9 | #4F4A42 |
| text | #24211E | #FAF9F7 |
| muted | #676157 | #E4E0D9 |
| line | rgba(36, 33, 30, 0.12) | #4F4A42 |
| control-edge | #857E73 | #A8A196 |
| action | #5B2C6F | #DCA8F4 |
| on-action | #FFFFFF | #161412 |
| action-hover | #441456 | #EACAFA |
| action-pressed | #300041 | #F5E5FD |
| link | #5B2C6F | #EACAFA |
| focus | #24211E | #FAF9F7 |
| danger | #B42318 | #FFC9C0 |
| on-danger | #FFFFFF | #161412 |
| danger-hover | #7A0000 | #FFE5E1 |
| danger-pressed | #5B0000 | #FFF4F2 |
| danger-wash | #FFF4F2 | #3E0000 |
| success | #0E6539 | #B3E7C3 |
| success-wash | #EFFAF2 | #00230F |
| warning | #824100 | #FFCCAA |
| warning-wash | #FFF4EE | #301200 |

Local roles, used only by this system. List each in the system's `GAPS.md` as a
name that is not an existing nxds name.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| raised | #FFFFFF | #24211E | Menus and popovers. In dark mode it equals surface and is separated by line and shadow. |
| selected | #FBF6EB | #2F1300 | Selected rows and items. |
| selected-edge | #7C4900 | #F6B93B | The 3px marker on a selected row, so selection never relies on a tint alone. |
| line-subtle | #F2F0EC | #37332E | Row dividers inside a panel. |
| disabled-text | #A8A196 | #857E73 | Reserved; the shared rule below uses muted for disabled text. |
| inverse | #24211E | #F2F0EC | Tooltips. |
| on-inverse | #FAF9F7 | #24211E | Tooltip text. |
| accent | #F6B93B | #F6B93B | Marigold. A highlighter: one selection or annotation per view, always behind or beside text, never as text. |
| accent-wash | #FBF6EB | #2F1300 | Tinted background for accent emphasis. |
| accent-text | #603500 | #F1D9AA | Accent colour when it has to be text. |
| info | #2F5E8C | #BBDCFF | Informational text and icons. |
| info-wash | #F1F8FF | #001C39 | Informational banners and badges. |

The brand color is #5B2C6F (Aubergine). Every other color
above was generated from it or from fixed neutral, accent and status anchors in
OKLCH.

Authoring check, measured on the hex values above with WCAG 2 and APCA 0.0.98G:
162 WCAG pairs reach 4.5:1 for text and 3:1 for edges, focus and selection;
98 APCA pairs meet the repository floor (lowest body Lc 77.1, lowest ui Lc 66.3);
and all 14 rest, hover and pressed neighbours are at least 0.02 apart in OKLab.
The focus outline uses the text colour and reaches at least 11.9:1 on every surface it can sit on.
This is evidence for the proposal only. These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

### Typography

Atkinson Hyperlegible Next, system-ui, sans-serif: body 15/22px at 400; labels and buttons 14/20px at 600; card title 17/24px at 600; page title 26/32px at 700. Field values 16/24px at 400. Metadata 13/18px at 400. KPI values 34/40px at 700 with context text beside them. Atkinson Hyperlegible Mono, ui-monospace, monospace for identifiers, keys and numeric columns, with tabular figures. Licenses: Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono, SIL Open Font License 1.1. Hover, selected and current states change colour only, never weight, so nothing reflows.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 36 / 40 / 48px |
| Minimum hit area | 40px desktop; 44px on touch and for standalone icon actions, extended with a pseudo-element and never overlapping |
| Control horizontal padding | 12 / 16 / 20px |
| Control / Card / Dialog radius | 6 / 10 / 14px |
| InputGroup inner action radius | 2px (6px outer minus the 4px inset) |
| Card padding / row gap | 20 / 16px |
| Dialog widths | 400 / 560 / 720px |
| Dialog header, body, footer padding | 24px each |
| Spacing steps | 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64px; 20 and 40px are this system's additions to the shared scale |
| State duration | 150ms |
| Dialog enter / exit | 240ms / 180ms; opacity with a 4px rise, centered |
| Easing by role | enter cubic-bezier(0.215, 0.61, 0.355, 1); exit cubic-bezier(0.55, 0.085, 0.68, 0.53); move cubic-bezier(0.455, 0.03, 0.515, 0.955); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 while pressed, 150ms ease-out; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)` |
| Pending arc rotation | 800ms per turn, linear |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 6px corners and 600-weight labels. Default fills with aubergine and white text in light mode, and pale aubergine 300 with near-black text in dark mode. One default button per view; secondary uses well, and outline and ghost stay neutral. Pressed, it scales to 0.96 over 150ms ease-out, and its colour is darker in light mode and lighter in dark mode. Hover changes colour only; hover-only effects sit behind `@media (hover: hover) and (pointer: fine)`. With an icon, the icon side has 2px less padding than the text side. No shadow or glow.
- **Input:** a 6px field with a 1px control edge, a persistent label above and a one-line hint below that explains what the value changes. The mono variant is for identifiers and keys. An error takes the hint's reserved line and shows a danger edge, an icon and a message that says what to change. The value stays, so the form never jumps.
- **InputGroup:** a muted leading unit or scheme (https:// or rows per hour), the editable value and an optional named trailing action, inset 4px with a 2px radius so its corners run parallel to the shell. Used for webhook URLs and thresholds. The unit is never part of the value. A trailing action such as Test webhook reports its result in words below the group, not as a colour flash on the field.
- **Card:** a 10px panel with a 1px line edge and, in light mode, a soft three-layer warm shadow: 0 1px 1px rgba(36,33,30,0.04), 0 2px 4px rgba(36,33,30,0.04), 0 8px 16px -4px rgba(36,33,30,0.06). Body order: label, value, then a sentence of context such as up 38 ms since yesterday. A highlighted item gets marigold behind its label, never on its border. The highlight is there from the first frame; it never fades in afterwards or pulses.
- **Dialog:** a 14px raised panel with title and description, scrolling body and a separated footer whose buttons repeat the title's verb, with Cancel as a ghost button set apart from the action. It rises 4px while fading in over 240ms on the enter curve and fades out over 180ms on the exit curve, accelerating away; the scrim fades on the same durations and curves. Scrim rgba(36,33,30,0.40) light / rgba(0,0,0,0.60) dark; shadow 0 1px 2px rgba(36,33,30,0.06), 0 8px 16px -4px rgba(36,33,30,0.10), 0 24px 56px -12px rgba(36,33,30,0.24) light / 0 24px 56px -10px rgba(0,0,0,0.65) dark.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The annotated metric: a Card whose value is followed by a sentence of context, with one event, such as Deploy v2.14, marked in marigold on the chart below and named in plain words. Marigold appears on one element per view and never animates. Switching between comfortable and compact applies at once, and row heights never animate. The remembered density applies before first paint, so a page never flashes comfortable before switching to compact.

## Proving screen and flow

Pipelines overview → New pipeline in a Dialog → choose a source and destination and set a freshness target in an InputGroup with minutes as the unit → create → busy → the new pipeline appears with No runs yet. Include no pipelines, a duplicate-name error that keeps the value, a failed create, and comfortable and compact density side by side. The empty list takes the size of a filled one, so creating the first pipeline does not shift the layout.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject numbers without context, light grey text on warm grey, marigold on several elements at once or as text colour, cream backgrounds with serif headings, labels that rely on jargon alone, removing information to make room, springy or bouncing dialogs, fades longer than 300ms, animated row heights, and brand-coloured focus outlines.

## Authored gaps and acceptance

Dark theme, InputGroup, Dialog anatomy, the remembered density preference and the proving flow are authored. The screenshots show forms and charts in light mode only.

Differences from the Almanac foundation page, made to fit this repository: controls are
at least 32px tall so field values can be 16px; disabled text uses muted, as the
shared rule below requires; reduced motion comes from the system's explicit
preference rather than a media query; select, table, badge and toast are not among
the five components and appear only inside the signature composition and lab. A look-and-feel review then ran emil-design-foundations, emil-animations and emil-ui-polish, in that order. It changed: translucent warm lines in light mode; three-layer Card and Dialog shadows; a neutral focus outline in place of aubergine; nested radii in InputGroup; 40px minimum hit areas; an ease-out cubic curve, replacing one that started slowly; Dialog 240ms in and 180ms out with a matching scrim; a 150ms state duration; and errors, highlights and density changes that never shift layout or flash. It now follows the shared motion and focus rules: an ease-in exit, a curve for each easing role, the hover query, and the 0.96 press scale on Buttons.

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
