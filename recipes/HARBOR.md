# Harbor — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Finance operations for a broad audience: approvers, executives and occasional users who review balances, approve payments and leave. Keep everything calm until someone has to decide something, then say exactly what will happen to the money.

Use a cool slate page, white cards with soft shadows, deep teal actions and one apricot "needs you" area per page. A quiet serif sets page titles and headline figures; a hyper-legible sans sets everything people read closely. Comfortable by default; the small size serves close week. Dark mode keeps the same hierarchy with stepped opaque surfaces and pale teal actions.

- Mobbin: [Mercury home](https://mobbin.com/screens/675bf0a8-9737-4edf-997b-7b208bec0a96), [QuickBooks business at a glance](https://mobbin.com/screens/a1576a19-53f6-498d-80a7-02ece64072d8), [Stripe transactions](https://mobbin.com/screens/f576b06e-b290-4864-a0be-2d753324fd1d) and [Airwallex create card](https://mobbin.com/screens/1ba0238f-a8da-405b-ae63-f7b245fc3b35).

The Mobbin screenshots supply product structure. They were retrieved through
the Mobbin MCP during a fintech brand exploration on 12 December 2026 (category
research, three brand directions, then a foundation for each). Source links
above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Money verbs and one attention area | [Mercury home](https://mobbin.com/screens/675bf0a8-9737-4edf-997b-7b208bec0a96) | Keep the most common actions one step from the overview; allow one accent area per page and nothing else tinted |
| Every summary ends in a next step | [QuickBooks business at a glance](https://mobbin.com/screens/a1576a19-53f6-498d-80a7-02ece64072d8) | Each overview Card names its follow-up action; omit the rainbow donut and uneven widget sizes |
| Status as a word with a dot | [Stripe transactions](https://mobbin.com/screens/f576b06e-b290-4864-a0be-2d753324fd1d) | Counts on status filters; never color alone |
| Show the commitment before confirming | [Airwallex create card](https://mobbin.com/screens/1ba0238f-a8da-405b-ae63-f7b245fc3b35) | Dialog restates amount, source account and date before the confirming action |
| Legible figures, teal and apricot | Fintech exploration: of 14 products reviewed, only Mercury set figures apart from text (smaller cents); 4 of 6 core competitors use blue or violet, 2 green | Atkinson Hyperlegible Next separates 0/O and 1/l/I; teal is unclaimed in the category; apricot only marks "needs you" |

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

Proposed brand color: Harbor teal `#1D6B73`, which is also the light `action` value. Grays carry a slight teal tint. Apricot `#F6A25E` is the accent hue; the `accent` marker uses a darker step for 3:1.

| Role | Light | Dark |
| --- | --- | --- |
| page | #F5F8F8 | #0D1416 |
| surface | #FFFFFF | #172024 |
| well | #EBF0F0 | #212C30 |
| field | #FFFFFF | #111A1D |
| surface-hover | #DCE4E5 | #2C393D |
| surface-pressed | #CCD7D9 | #37464A |
| text | #172024 | #F5F8F8 |
| muted | #46555A | #CFD8DA |
| subtle | #5E6F73 | #8D9C9F |
| line | rgba(23,32,36,0.12) | #2C383C |
| control-edge | #66777B | #6E8084 |
| action | #1D6B73 | #A9DCDD |
| on-action | #FFFFFF | #0D1416 |
| action-hover | #175860 | #D4EFEF |
| action-pressed | #13474D | #8CCDCF |
| link | #175860 | #A9DCDD |
| focus | #172024 | #F5F8F8 |
| danger | #A91D1D | #FECBC4 |
| on-danger | #FFFFFF | #2A0A0A |
| danger-hover | #891214 | #FFE4E1 |
| danger-pressed | #6A080B | #FDB2A8 |
| danger-wash | #FEF4F3 | #3A1A1A |
| success | #44670D | #C4E4A5 |
| success-wash | #F1FBE9 | #202A15 |
| warning | #7C5301 | #F4D3A8 |
| warning-wash | #FEF5EA | #382A12 |
| accent | #C96A24 | #F6A25E |
| accent-wash | #FDE7D4 | #3A2412 |
| accent-text | #7A3A0C | #FBCFA8 |

`subtle` (metadata), `accent`, `accent-wash` and `accent-text` are local roles beyond the 25 the other recipes share; list them in the system's `GAPS.md`.

State order, which the States check enforces. Light: default Button hover darker, pressed darker; secondary Button hover darker, pressed darker; destructive Button hover darker, pressed darker. Dark: default Button hover lighter, pressed darker; secondary Button hover lighter, pressed lighter; destructive Button hover lighter, pressed darker.

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

An authoring-time check of the pairs the five components paint, which does not replace `pnpm <name>:check`: text reaches WCAG AA (lowest 4.92:1) and the APCA floor (lowest body Lc 77.4, ui Lc 70.0, incidental Lc 45.4); control-edge, focus and danger edges reach 3.5:1 on page, surface, well and field; neighbouring rest, hover and pressed fills differ by an OKLab distance of 0.038 or more. Tiers follow Lime's `color/pairs.ts`: body and description text 75, Button labels 60, metadata 45; status text on its wash is held at 60.

### Typography

Newsreader, Georgia, serif at 500 for page titles 32/40px and headline balances 40/48px with -0.01em tracking and tabular numerals; overview Card figures 30/36px. Atkinson Hyperlegible Next, system-ui, sans-serif for body and fields 16/24px at 400; table and dense text 14/20px at 400; labels and buttons 14/20px at 600; card titles 20/28px at 600; metadata 13/18px at 400. All amounts use tabular numerals, a true minus sign (U+2212) for money out and a plus sign for money in. Atkinson Hyperlegible Mono, ui-monospace, monospace for references and IDs at 13/18px. All three families are under the SIL Open Font License. Newsreader uses its optical-size axis (`font-optical-sizing: auto`), so headline balances get the display cut. Headings and Dialog titles use `text-wrap: balance`; copy uses real ellipses and curly quotes. Fonts are subset to the characters in use and render antialiased.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 32 / 40 / 48px |
| Control horizontal padding | 12 / 16 / 20px |
| Button / Input / Card / Dialog radius | 8 / 8 / 12 / 16px |
| Card padding / row gap | 24 / 16px |
| Card shadow | light 0 1px 1px rgba(23,32,36,0.04), 0 2px 4px rgba(23,32,36,0.04), 0 6px 16px rgba(23,32,36,0.05); dark none, surfaces step up instead |
| Dialog widths | 400 / 520 / 680px |
| Dialog header, body, footer padding | 24px each |
| Dialog scrim / shadow | rgba(13,20,22,0.40) light, rgba(0,0,0,0.60) dark / 0 1px 2px rgba(23,32,36,0.06), 0 8px 24px rgba(23,32,36,0.10), 0 24px 56px rgba(23,32,36,0.14) |
| State duration | 120ms |
| Dialog enter / exit | 240ms / 180ms; opacity with a scale from 0.97, centered |
| Easing by role | enter cubic-bezier(0.215, 0.61, 0.355, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 while pressed, 150ms ease-out; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)`: transaction-row hover |
| Hit area | 40px minimum on desktop, 44px on touch; the 32px size extends its target with a pseudo-element where neighbours allow |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 8px corners, no shadow. Default is teal with a white label in light, pale teal with a dark label in dark. Secondary uses well, outline a 1px control edge. One default Button per view. A destructive action names what it changes, such as Void payment.
- **Input:** 8px field with a 1px control edge, persistent label above and hint or error beneath. Amount entry uses tabular numbers and logical end alignment; account numbers and references stay start-aligned in the mono family.
- **InputGroup:** the currency symbol as text at the leading edge, the editable amount, and the currency code as text at the trailing edge. Neither adornment is focusable and neither enters the editable value.
- **Card:** 12px panel, 24px padding, soft shadow on the light page and stepped surfaces in dark. An overview Card shows a quiet label, the figure in Newsreader 30/36px and one supporting line with sign and period. A transaction-list Card uses flush rows with 16px horizontal and 12px vertical padding, at least 44px tall. The needs-you Card uses accent-wash with an `accent` marker and one named action per item.
- **Dialog:** a 16px panel with 24px padding. The title restates the amount and payee; the description names the source account, the payment date and the cancellation cut-off. Footer: Cancel, then the named action (Approve payment).

Look and feel. Motion is calm and still lands under 300ms. Nothing on the overview plays an entrance on first paint; motion is reserved for what the user causes. A resolved needs-you item fades out over 180ms while the items below move up with a transform, never by animating height. Switching between light and dark swaps colors with transitions off. The focus outline is neutral, not teal, so it never competes with the action color. Selected nav items and tabs keep their weight; color and a marker carry the state. Overview Cards link through a named action rather than making the whole Card a link. Buttons with a trailing icon take 2px less padding on that side. Lists that take more than 400ms to load show skeleton rows at the 44px row height.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The overview leads with four summary Cards (cash with a 30-day line, bills due in 7 days, card spend against budget, approvals waiting), then a single needs-you strip in accent-wash listing approvals, a returned debit and missing receipts with one action each, then a recent-activity table with counted status filters. Nothing else on the page uses the accent.

## Proving screen and flow

Overview → open the approvals item → review the Pallet & Crate Ltd bill → Approve payment in Dialog → the result is announced outside the button and the item leaves the needs-you strip. Cover nothing waiting, an approval pending, a returned debit whose retry fails and then succeeds, and a long payee name. The fixture moves no real money. Use this copy. Empty: “No bills waiting”, then “Forward bills to bills@halden.example or upload a PDF. We’ll read the amount and due date for you.” with an Upload a bill button, sized like the filled list. Returned debit: “Payment to Ardent Insurance didn’t go through”, then “The bank returned the $6,115.00 debit on Dec 10 because the payee’s account details changed. Nothing was taken from Operating ••4021.”

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject red or green tints on summary Cards to show change, abbreviated amounts in tables, row actions that appear only on hover, the serif in tables or fields, and illustrations in empty states. Red is for errors only, never for money out. Reject bounce or overshoot, entry from scale 0, motion over 300ms, transitions on `all`, entrance animation on page load, a colored focus outline and weight changes on selection.

## Authored gaps and acceptance

Exact tokens, state colors, the needs-you composition, the approval flow and every error and pending state are authored. Adapted from the exploration's foundation: muted and link text were darkened to reach APCA body 75; the dark default Button became pale teal with a dark label because the mid-teal fill gave its label only Lc 46; pressed states were added; Card padding moved from 20 to 24px to stay on the spacing scale. Look and feel review (ask-emil, run as emil-design-foundations, then emil-animations and emil-ui-polish): `line` in light became an alpha of `text`, so borders recede on every surface; `focus` became neutral (near-black, near-white), because colored focus outlines clash; `success` moved from green to an olive green so it can't be mistaken for the teal primary; Card and Dialog shadows became layered; the Dialog now enters in 240ms from scale 0.97 and leaves in 180ms (was 280ms both ways), with the scrim on identical timing; transitions name their properties; nothing animates on first paint or on a theme switch; selected items keep their weight; controls under 40px extend their hit area; empty-state and error copy is specified. Contrast and state checks were re-run after the color changes. Synced with the shared motion and focus rules: the geometry table now states the state duration, the Dialog's enter and exit, a curve for each easing role, the press scale and the hover query. Harbor enters on a gentle ease-out-cubic to stay calm.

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
