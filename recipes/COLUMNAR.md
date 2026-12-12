# Columnar — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Accounting and payables work for controllers, AP and AR staff and accountants who live in tables and close the books every month. Put every figure in its column, show how each total was reached, and keep the keyboard faster than the mouse.

Use white ruled sheets, ink actions and hairline rules, with one stamp-magenta signal reserved for items that need a decision. Archivo runs in two widths: expanded for headings and key figures, semi-condensed for table cells. Compact by default. Panels have no shadows; only floating layers do. Dark mode turns actions to paper on near-black sheets with the same rules.

- Mobbin: [YNAB account register](https://mobbin.com/screens/1f1312fb-d1bf-4c55-9957-2a398b4c0931), [Mercury reconciliation](https://mobbin.com/screens/340a46db-da79-4acf-b8bc-f0a0621deed3), [Stripe payment detail](https://mobbin.com/screens/ebf7e9fe-326a-4459-ae16-f94aea16f56b) and [Xero bank reconciliation](https://mobbin.com/screens/b433257a-a7a0-4249-a4a5-04e2681d1432).

The Mobbin screenshots supply product structure. They were retrieved through
the Mobbin MCP during a fintech brand exploration on 12 December 2026 (category
research, three brand directions, then a foundation for each). Source links
above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Spreadsheet-tight register with its equation | [YNAB account register](https://mobbin.com/screens/1f1312fb-d1bf-4c55-9957-2a398b4c0931) | Ruled rows instead of zebra; a header equation explains the headline balance |
| Difference as proof of a closed period | [Mercury reconciliation](https://mobbin.com/screens/340a46db-da79-4acf-b8bc-f0a0621deed3) | Period markers and a running difference; a zero difference closes the period |
| Every total explains itself | [Stripe payment detail](https://mobbin.com/screens/ebf7e9fe-326a-4459-ae16-f94aea16f56b) | A breakdown under a double rule beside the table, not on a separate page |
| Density as a real choice | [Xero bank reconciliation](https://mobbin.com/screens/b433257a-a7a0-4249-a4a5-04e2681d1432) | The only labelled compact switch in the reviewed set; here compact is the default and the large size serves occasional users |
| Ink with a stamp-magenta signal | Fintech exploration: 4 of 6 core competitors use blue or violet, 2 green | Ink keeps attention on figures; magenta, from the approval stamp, marks decisions only and stays apart from danger red |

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

Proposed brand color: stamp magenta `#C01F6A`, used for `accent` and its wash; `focus` stays neutral ink so magenta only ever means a decision. Ink `#1C1C1A` is a fixed color, not derived from the brand; grays are a barely warm neutral with no brand tint.

| Role | Light | Dark |
| --- | --- | --- |
| page | #FFFFFF | #0F0F0E |
| surface | #FFFFFF | #181816 |
| well | #F2F2EF | #232321 |
| field | #FFFFFF | #121211 |
| surface-hover | #E4E4E0 | #2E2E2B |
| surface-pressed | #D3D3CE | #3A3A36 |
| text | #1C1C1A | #F7F7F5 |
| muted | #4E4E4A | #D6D6D1 |
| subtle | #73736D | #9A9A93 |
| line | rgba(28,28,26,0.14) | #2B2B28 |
| control-edge | #73736D | #7A7A74 |
| action | #1C1C1A | #F7F7F5 |
| on-action | #FFFFFF | #0F0F0E |
| action-hover | #3A3A37 | #FFFFFF |
| action-pressed | #000000 | #DCDCD7 |
| link | #1C1C1A | #F7F7F5 |
| focus | #1C1C1A | #F7F7F5 |
| danger | #AC140E | #FFCBC3 |
| on-danger | #FFFFFF | #2A0503 |
| danger-hover | #8B0A06 | #FFE4E0 |
| danger-pressed | #6C0101 | #FFAEA2 |
| danger-wash | #FFF4F2 | #3A1512 |
| success | #126E3F | #BEE4CA |
| success-wash | #F0FAF3 | #12301F |
| warning | #785504 | #EFD5AB |
| warning-wash | #FDF6EA | #352A12 |
| accent | #C01F6A | #D4618F |
| accent-wash | #FDF0F6 | #2E0C1D |
| accent-text | #9C1857 | #F6B3D1 |

`subtle` (metadata), `accent`, `accent-wash` and `accent-text` are local roles beyond the 25 the other recipes share; list them in the system's `GAPS.md`.

State order, which the States check enforces. Light: default Button hover lighter, pressed darker; secondary Button hover darker, pressed darker; destructive Button hover darker, pressed darker. Dark: default Button hover lighter, pressed darker; secondary Button hover lighter, pressed lighter; destructive Button hover lighter, pressed darker.

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

An authoring-time check of the pairs the five components paint, which does not replace `pnpm <name>:check`: text reaches WCAG AA (lowest 4.77:1) and the APCA floor (lowest body Lc 78.2, ui Lc 70.1, incidental Lc 46.4); control-edge, focus and danger edges reach 3.6:1 on page, surface, well and field; neighbouring rest, hover and pressed fills differ by an OKLab distance of 0.025 or more. Tiers follow Lime's `color/pairs.ts`: body and description text 75, Button labels 60, metadata 45; status text on its wash is held at 60.

### Typography

Archivo, system-ui, sans-serif throughout. Page titles 22/28px at 800 and card and rail titles 16/22px at 700, both at 125% width; key figures 26/34px at 700, 125% width, tabular numerals. Body and fields 16/24px at 400, 100% width; labels and buttons 13/16px at 600; table cells and in-table amounts 13/18px at 400 and 500, 87.5% width (semi-condensed), tabular numerals; metadata 13/18px at 400. Money out is written in parentheses; positive amounts reserve the closing parenthesis width so decimals align. IBM Plex Mono, ui-monospace, monospace for code and token exports only; references stay in Archivo so they align with amounts. Both families are under the SIL Open Font License. Headings and Dialog titles use `text-wrap: balance`; copy uses real ellipses and curly quotes. Fonts are subset to the characters in use and render antialiased.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 30 / 36 / 44px |
| Control horizontal padding | 8 / 12 / 16px |
| Button / Input / Card / Dialog radius | 2 / 2 / 0 / 4px |
| Card padding / row gap | 16 / 8px |
| Table row / header rule / total rule | 28px minimum / 1px text / 3px double text |
| Dialog widths | 400 / 560 / 720px |
| Dialog header, body, footer padding | 16px each |
| Dialog scrim / shadow | rgba(15,15,14,0.32) light, rgba(0,0,0,0.60) dark / 0 0 0 1px text, 0 2px 4px rgba(28,28,26,0.06), 0 18px 36px rgba(28,28,26,0.12) |
| State duration | 100ms |
| Dialog enter / exit | 140ms / 100ms when opened with the pointer; opacity only (the rise set to 0px), centered; at once when opened from the keyboard |
| Easing by role | enter cubic-bezier(0.165, 0.84, 0.44, 1); exit cubic-bezier(0.4, 0, 1, 1); move cubic-bezier(0.65, 0, 0.35, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | Opted out: no Button scales. Columnar's tables and toolbars are used hundreds of times a day, mostly by keyboard, and its rejects ban scale on any element, so press feedback is the pressed fill alone. |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)`: table-row hover, which changes at once |
| Keyboard-initiated changes | no transition: row focus, selection, the rail, menus and a Dialog opened by a shortcut |
| Hit area | 40px minimum on desktop, 44px on touch; 30px and 36px controls extend their target with a pseudo-element, shrinking where neighbours would overlap |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 2px corners, no shadow. Default is ink with a white label in light and paper with an ink label in dark. Toolbar Buttons may show their key after the label in muted text (Approve A). Secondary uses well, outline a 1px control edge. A destructive action names what it changes.
- **Input:** 2px field with a 1px control edge, label above, hint or error beneath. Field text stays 16px even at the 30px size. Amount entry uses tabular numbers and logical end alignment; parentheses are a display format and never enter the editable value.
- **InputGroup:** the currency code as text at the leading edge, the editable amount, and an optional account suffix as text. Adornments are not focusable.
- **Card:** a sheet with no radius, a 1px line edge, no shadow and 16px padding. The figure strip is one Card divided by 1px vertical rules, each cell a label, a key figure and a change line. A ledger-table Card has a 1px text-color rule under its header, 28px rows, and a totals row under a 3px double rule.
- **Dialog:** a 4px panel with a 1px text-color edge, 16px padding and a shadow. The title carries the count and total (Approve 3 payments, 34,005.50?); the description names the debited account and the cut-off with its time zone. Footer: Cancel, then the action repeating the count.

Look and feel. The fastest of the three, and silent under the keyboard: anything a shortcut opens appears in its final state, and row hover and row focus change instantly because people move through hundreds of rows a day. One default Button per view; toolbar actions are secondary or ghost. A destructive action in a Dialog footer sits at the far start, apart from Cancel and the confirming action. The focus outline is ink, not magenta. Selected rows and tabs keep their weight. Totals and counts update in place. Lists that take more than 400ms show skeleton rows at the 28px row height, with no shimmer. Switching between light and dark swaps colors with transitions off.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A ledger table with a detail rail. Selecting a row opens a 340px rail beside the table that shows how the amount was reached (invoice amount × rate, plus fees, equals the debit, under a double rule) and the item's history with who approved it and when. J and K move between rows, A approves, E codes, Enter opens the rail and Escape closes it. Below 1280px the rail overlays the table; below 768px it becomes a separate view with Back to ledger and restored row focus.

## Proving screen and flow

Ledger → move with the keyboard to a foreign-currency wire → open the rail and read the conversion → select three payments → approve them in Dialog → the totals row and the needs-you count update. Cover no unreconciled items, an approval pending, an approval refused after the cut-off, a long counterparty and a mixed-currency table. The fixture moves no real money. Confirm that J, K, A, E, Enter and Escape produce no animation frames. Use this copy. Empty: “No unreconciled items, Dec 1–12”, then “Bank lines and ledger entries match. The next statement imports Dec 15 at 06:00 ET.” with View reconciled items, sized like the filled table. Returned debit: “Debit returned: AD-10417”, then “Ardent Insurance, (6,115.00), Dec 10. Return code R02: payee account closed. Not posted to the ledger.”

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject shadows on panels, centered numbers, magenta for decoration or charts, type below 13px to fit one more column, zebra striping that competes with the rules, and amounts without a currency when a table mixes currencies. Reject animation on anything a shortcut triggers, sliding rails, scale on any element, transitions on `all`, a magenta focus outline and shimmer on skeletons.

## Authored gaps and acceptance

Exact tokens, state colors, the rail composition, keyboard shortcuts and every error and pending state are authored. Adapted from the exploration's foundation: field text rose from 13–14px to 16px under the shared field rule while table cells stay 13px; control heights became 30/36/44px; dark danger was lightened to reach APCA ui 60; pressed states were added, with light hover lightening the ink and pressed going to black. Look and feel review (ask-emil, run as emil-design-foundations, then emil-animations and emil-ui-polish): `line` in light became an alpha of `text`, so rules recede on tinted rows; `focus` became ink and paper instead of magenta, because colored focus outlines clash and magenta should mean only a decision; the dark `accent` lost 20% of its chroma so it doesn't vibrate on near-black; the Dialog now fades in over 140ms and out over 100ms without moving (was 180ms), and nothing a shortcut opens animates; Button hover moved from 80 to 100ms, inside the range where hover reads as native; the Dialog shadow became layered under its ink edge; one default Button per view and a separated destructive action are now explicit; 30px and 36px controls extend their hit area. Contrast and state checks were re-run after the color changes. Synced with the shared motion and focus rules: the geometry table now states the state duration, the Dialog's enter and exit, a curve for each easing role, the press scale and the hover query. Columnar enters on a quick ease-out-quart, keeps its Dialog to a fade and opts out of the press scale.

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
