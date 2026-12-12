# Daybook — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Finance for founders and small teams who want the answer before the detail. Lead with the figure that answers the question, follow it with one plain sentence, and offer the one next step.

Use a warm stone page, white rounded cards, capsule tangerine actions with ink labels and plum for selection and money in. One display figure per page, followed by a sentence that states the change, the period and what comes next. Medium density. Dark mode keeps tangerine actions and lifts surfaces in warm steps.

- Mobbin: [Xero cash flow manager](https://mobbin.com/screens/830b74d7-ebf9-4b60-958e-0e759d88dffa), [Expensify home](https://mobbin.com/screens/b8f9a77d-016c-462d-a93b-507c7d3fe286), [Gusto payment status](https://mobbin.com/screens/f72cbe2e-7ac1-4df5-8b9f-de3401a3dc14) and [Contra create invoice](https://mobbin.com/screens/7d7cc53c-bc85-4408-afa5-c872779a7fe4).

The Mobbin screenshots supply product structure. They were retrieved through
the Mobbin MCP during a fintech brand exploration on 12 December 2026 (category
research, three brand directions, then a foundation for each). Source links
above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| The number first, with its horizon | [Xero cash flow manager](https://mobbin.com/screens/830b74d7-ebf9-4b60-958e-0e759d88dffa) | One headline figure and a sentence; actual and projected days separated by a today marker |
| To-dos on the home screen | [Expensify home](https://mobbin.com/screens/b8f9a77d-016c-462d-a93b-507c7d3fe286) | A needs-you Card with one named action per item, not a modal tour |
| Plain-language status | [Gusto payment status](https://mobbin.com/screens/f72cbe2e-7ac1-4df5-8b9f-de3401a3dc14) | Explain why a date is a range; return codes move to the detail line |
| Consequence before commit | [Contra create invoice](https://mobbin.com/screens/7d7cc53c-bc85-4408-afa5-c872779a7fe4) | The confirming Button carries the amount; settings state their effect in currency |
| Tangerine and plum | Fintech exploration: warm hues are unclaimed by the six finance-ops competitors | Tangerine marks the next action only; plum takes selection and money in, so orange never means two things |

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

Proposed brand color: tangerine `#F2661F`, kept exact for the brand mark and the single highlighted chart series, never behind text. The `action` fill is a lighter tangerine step so its ink label reaches APCA ui 60; white on the brand value fails WCAG (3.1:1). Plum `#5E2B72` is the accent. Grays carry a warm stone tint.

| Role | Light | Dark |
| --- | --- | --- |
| page | #FAF8F6 | #140F0D |
| surface | #FFFFFF | #211C19 |
| well | #F2EEEA | #2B2521 |
| field | #FFFFFF | #1A1512 |
| surface-hover | #E6E0DA | #37302B |
| surface-pressed | #D8CFC7 | #443B35 |
| text | #211C19 | #FAF8F6 |
| muted | #544A44 | #DED6CF |
| subtle | #776B62 | #A69A90 |
| line | rgba(33,28,25,0.11) | #3A322D |
| control-edge | #7F736A | #857970 |
| action | #FFA36A | #F0AB81 |
| on-action | #1F1410 | #1F1410 |
| action-hover | #FFB385 | #F2B997 |
| action-pressed | #FF9858 | #EEA174 |
| link | #A13A0B | #FFC6A1 |
| focus | #211C19 | #FAF8F6 |
| danger | #A81B2B | #FECAC8 |
| on-danger | #FFFFFF | #2A0509 |
| danger-hover | #891020 | #FFE4E2 |
| danger-pressed | #6A0615 | #FDB0AD |
| danger-wash | #FEF4F3 | #3A1418 |
| success | #036E47 | #BBE5CD |
| success-wash | #EFFAF3 | #0F2E20 |
| warning | #6D5B04 | #E7D9A7 |
| warning-wash | #FAF7EA | #2F2A12 |
| accent | #5E2B72 | #C99BD5 |
| accent-wash | #F7EFF9 | #2C1733 |
| accent-text | #5E2B72 | #DFC0E7 |

`subtle` (metadata), `accent`, `accent-wash` and `accent-text` are local roles beyond the 25 the other recipes share; list them in the system's `GAPS.md`.

State order, which the States check enforces. Light: default Button hover lighter, pressed darker; secondary Button hover darker, pressed darker; destructive Button hover darker, pressed darker. Dark: default Button hover lighter, pressed darker; secondary Button hover lighter, pressed lighter; destructive Button hover lighter, pressed darker.

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

An authoring-time check of the pairs the five components paint, which does not replace `pnpm <name>:check`: text reaches WCAG AA (lowest 4.88:1) and the APCA floor (lowest body Lc 76.7, ui Lc 61.3, incidental Lc 47.0); control-edge, focus and danger edges reach 3.6:1 on page, surface, well and field; neighbouring rest, hover and pressed fills differ by an OKLab distance of 0.037 or more. Tiers follow Lime's `color/pairs.ts`: body and description text 75, Button labels 60, metadata 45; status text on its wash is held at 60.

### Typography

Funnel Display, system-ui, sans-serif at 700 for the one headline figure per page 64/68px with -0.02em tracking (cents at 36px), page titles 32/38px and card titles 22/28px with -0.01em tracking, and secondary figures 24/30px. Funnel Sans, system-ui, sans-serif for body and fields 16/24px at 400; table text 14/20px at 400 with amounts at 700; labels 13/18px at 600; buttons 14/20px at 700; metadata 13/18px at 400. Amounts carry their sign and symbol (−$18,420.00, +$64,250.00) in tabular numerals. Geist Mono, ui-monospace, monospace for references and IDs at 13/18px. All three families are under the SIL Open Font License. The summary sentence uses `text-wrap: pretty`. Headings and Dialog titles use `text-wrap: balance`; copy uses real ellipses and curly quotes. Fonts are subset to the characters in use and render antialiased.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 32 / 40 / 48px |
| Control horizontal padding | 16 / 20 / 24px |
| Button / Input / Card / Dialog radius | 999 / 10 / 20 / 20px |
| Card padding / row gap | 24 / 16px |
| Card edge / shadow | 1px line; light 0 1px 1px rgba(33,28,25,0.04), 0 2px 6px rgba(33,28,25,0.04), 0 8px 20px rgba(33,28,25,0.04); dark none |
| Dialog widths | 400 / 520 / 680px |
| Dialog header, body, footer padding | 24px each |
| Dialog scrim / shadow | rgba(33,28,25,0.40) light, rgba(0,0,0,0.64) dark / 0 1px 2px rgba(33,28,25,0.06), 0 10px 28px rgba(33,28,25,0.12), 0 28px 64px rgba(33,28,25,0.16) |
| State duration | 120ms |
| Dialog enter / exit | 220ms / 160ms; opacity with a 4px rise, centered; no overshoot |
| Easing by role | enter cubic-bezier(0.32, 0.72, 0, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 while pressed, 150ms ease-out; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)`: capsule and row hover fills; capsules never lift or scale on hover |
| Hit area | 40px minimum on desktop, 44px on touch; the 32px size extends its target with a pseudo-element where neighbours allow |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** capsule with no shadow. Default is the light tangerine fill with an ink label in both modes; one default Button per view. Secondary uses well, outline a 1px control edge. The confirming Button names the amount (Pay $9,870.50). A destructive action names what it changes.
- **Input:** 10px field with a 1px control edge, persistent label above and hint or error beneath. Amount entry uses tabular numbers and logical end alignment; the currency symbol stays outside the editable value.
- **InputGroup:** the currency symbol as text at the leading edge, the editable amount, and the currency code as text at the trailing edge. Adornments are not focusable.
- **Card:** 20px panel with 24px padding, a 1px line edge and a faint shadow in light. The headline Card holds a quiet label, the display figure, a one-sentence summary and a 14-day bar strip (filled bars for actual days, outlined for projected, an ink bar for today). Activity rows are at least 36px with 24px horizontal padding; money in is plum with a plus sign.
- **Dialog:** a 20px panel with 24px padding. The title asks the whole question with payee, amount and date; the description names the source account and the cut-off. Footer: Go back, then the Button carrying the amount.

Look and feel. Confident and quick, never bouncy: the Dialog rises 4px into place and leaves a quarter quicker, and the payment confirmation has no overshoot, because money should feel certain. Capsule hover sits behind `@media (hover: hover) and (pointer: fine)` and changes the fill only; capsules scale to 0.96 while pressed and never lift. The headline figure, the summary sentence and the 14-day strip never play an entrance: they are on screen when the page paints, and figures never move. The focus outline is ink, not plum, so plum only means selection and money in. Selected nav items keep their weight; the plum marker and color carry the state. Buttons with a trailing icon take 2px less padding on that side. In dark mode the tangerine fill keeps three quarters of its chroma so it doesn't vibrate on the dark page. Switching between light and dark swaps colors with transitions off.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A number-first home. The cash figure in display type, one plain sentence under it and the 14-day strip sit beside a needs-you Card with capsule actions (Review 9, Fix, Remind); a medium-density activity table follows. Tangerine appears once: on the single next action.

## Proving screen and flow

Home → needs-you → open the Pallet & Crate bill → Pay $9,870.50 in Dialog → the result is announced outside the button and the summary sentence updates. Cover no bills yet, a busy pay action, a bounced debit with Fix bank details, and a long vendor name. The fixture moves no real money. After paying, the summary sentence and figure update in place, without counting. Use this copy. Empty: “No bills yet”, then “Forward a bill to bills@halden.example or drop a PDF here. We’ll pull out the amount and the due date.” with Upload a bill, sized like the filled list. Bounced debit: “That debit bounced”, then “Ardent Insurance’s bank sent back the $6,115.00 debit on Dec 10: their account details changed. Your money didn’t move.” with Fix bank details.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject the brand tangerine behind text, tangerine for warnings or decoration, greetings or illustrations in place of the figure, exclamation marks in messages, pill-shaped text fields and more than one default Button per view. Reject bounce or overshoot on money moments, entrance animation on the home figures, capsules that lift on hover, transitions on `all`, a plum or tangerine focus outline and bolding the selected nav item.

## Authored gaps and acceptance

Exact tokens, state colors, the number-first composition, the summary sentence pattern and every error and pending state are authored. Adapted from the exploration's foundation: the default Button fill moved from the brand tangerine to a lighter step (#FFA36A) because ink on the brand value reached only APCA Lc 45; the brand value stays exact for the mark; pressed states were added; control heights moved from 38 to 40px to stay on the 4px grid. Look and feel review (ask-emil, run as emil-design-foundations, then emil-animations and emil-ui-polish): `line` in light became an alpha of `text`, so card edges recede; `focus` became ink and near-white instead of plum, because colored focus outlines clash; the dark-mode action fill lost a quarter of its chroma so it doesn't vibrate on the dark page; Card and Dialog shadows became layered; the Dialog now enters in 220ms with a 4px rise and leaves in 160ms (was 260ms both ways), replacing the exploration's overshoot curve for payment confirmations; hover moved from 100 to 120ms; transitions name their properties; nothing animates on first paint or on a theme switch; selected items keep their weight; controls under 40px extend their hit area; empty-state and error copy is specified. Contrast and state checks were re-run after the color changes. Synced with the shared motion and focus rules: the geometry table now states the state duration, the Dialog's enter and exit, a curve for each easing role, the press scale and the hover query. Daybook enters on cubic-bezier(0.32, 0.72, 0, 1) with a 4px rise, so its entrance differs from Harbor's scale.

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
