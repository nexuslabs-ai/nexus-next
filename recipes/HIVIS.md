# Hi-vis — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Developer and infrastructure tools where people move between production, staging and development. Make the current environment and the main action impossible to miss.

Use aluminium grays, square containers, round pills only for states, Instrument Sans at 92% width for sign-like labels and DM Mono for data. The exact brand orange marks production as a band carrying an ink label tag. Actions use the deeper orange 600 with white text, so they pass both contrast measures. Cobalt marks links, selection and staging. Default to light; dark is a complete alternative. Motion is mechanical and decisive, like a shutter: fast out of the gate with no drift, and safety signals such as the environment band never fade.

- Refero: none. Refero was not available when this direction was researched.
- Mobbin: [WorkOS API keys with environment](https://mobbin.com/screens/b940f15e-51bd-487e-832e-4adf74259f1b), [Vercel deployments](https://mobbin.com/screens/b95a75d7-02f8-4b45-9147-b8251441ca75), [ElevenLabs API request log](https://mobbin.com/screens/849a13c1-9f79-4ce4-8521-8dbfe75cf269), [Laravel Cloud new database cluster](https://mobbin.com/screens/0e0c2cde-be0f-4e0e-9308-b50978f67c44).

The Mobbin screenshots supply product structure only. The visual direction comes from
an authored foundation, Hi-vis, made in a three-phase exploration of developer and
data tools: research across 24 screens from 17 products, three brand directions, then
this foundation. Source links above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Environment always visible | WorkOS screenshot | A full-width band on every screen: production in brand orange with an ink label tag, staging in cobalt, development in gray |
| Dense rows without wide tables | Vercel screenshot | Two-line rows that stack identifier, environment and status; outside the five components, built in the lab |
| Filters added one facet at a time | ElevenLabs screenshot | Filter values as round pills, because a pill always holds a state or value |
| Presets with a one-line spec | Laravel Cloud screenshot | Dialog bodies offer preset choices, each with a spec line |
| An orange action that passes contrast | Authoring contrast check | Brand #FF5B1A fails with black text (APCA Lc 46) and with white text (WCAG 3.1:1). Actions use orange 600 with white text; the exact brand orange stays on the production band |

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
| page | #F6F7F8 | #121518 |
| surface | #FFFFFF | #1F2327 |
| well | #ECEEF0 | #121518 |
| field | #FFFFFF | #121518 |
| surface-hover | #E4E6E9 | #30353A |
| surface-pressed | #DADDE1 | #454B52 |
| text | #1F2327 | #F6F7F8 |
| muted | #5A6169 | #DADDE1 |
| line | #DADDE1 | #454B52 |
| control-edge | #747C85 | #979EA6 |
| action | #D33B00 | #D33B00 |
| on-action | #FFFFFF | #FFFFFF |
| action-hover | #A62500 | #A62500 |
| action-pressed | #7B1000 | #7B1000 |
| link | #2747F5 | #C7D8FF |
| focus | #1F2327 | #F6F7F8 |
| danger | #B20100 | #FFC9C0 |
| on-danger | #FFFFFF | #121518 |
| danger-hover | #850000 | #FFE5E1 |
| danger-pressed | #5B0000 | #FFF4F2 |
| danger-wash | #FFF4F2 | #3E0000 |
| success | #006647 | #ABE8CC |
| success-wash | #EEFAF4 | #002315 |
| warning | #5B3800 | #FFD60A |
| warning-wash | #F9F7EC | #2C1500 |

Local roles, used only by this system. List each in the system's `GAPS.md` as a
name that is not an existing nxds name.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| raised | #FFFFFF | #1F2327 | Menus and popovers. In dark mode it equals surface and is separated by line and shadow. |
| selected | #F3F7FF | #05075B | Selected rows and items. |
| selected-edge | #2747F5 | #A3BEFF | The 3px marker on a selected row, so selection never relies on a tint alone. |
| line-subtle | #ECEEF0 | #30353A | Row dividers inside a panel. |
| disabled-text | #979EA6 | #747C85 | Reserved; the shared rule below uses muted for disabled text. |
| inverse | #1F2327 | #ECEEF0 | Tooltips. |
| on-inverse | #F6F7F8 | #1F2327 | Tooltip text. |
| accent | #2747F5 | #A3BEFF | Cobalt. Links, selection and the staging band. |
| accent-wash | #F3F7FF | #05075B | Tinted background for accent emphasis. |
| accent-text | #2747F5 | #C7D8FF | Accent colour when it has to be text. |
| info | #1A28DB | #C7D8FF | Informational text and icons. |
| info-wash | #F3F7FF | #05075B | Informational banners and badges. |
| env-production-bg | #FF5B1A | #FF5B1A | The production band: the exact brand orange. Orange means live and consequential. No text sits directly on it. |
| env-production-label | #121518 | #121518 | The label tag that sits on the production band. |
| env-production-text | #FFFFFF | #FFFFFF | Text in the production label tag. |
| env-staging-bg | #2747F5 | #2747F5 | The staging band. |
| env-staging-text | #FFFFFF | #FFFFFF | Text on the staging band. |
| env-dev-bg | #DADDE1 | #454B52 | The development band. Deliberately quiet. |
| env-dev-text | #1F2327 | #F6F7F8 | Text on the development band. |

The brand color is #FF5B1A (Signal orange). Every other color
above was generated from it or from fixed neutral, accent and status anchors in
OKLCH.

Authoring check, measured on the hex values above with WCAG 2 and APCA 0.0.98G:
168 WCAG pairs reach 4.5:1 for text and 3:1 for edges, focus and selection;
104 APCA pairs meet the repository floor (lowest body Lc 75.6, lowest ui Lc 66.4);
and all 14 rest, hover and pressed neighbours are at least 0.02 apart in OKLab.
The focus outline uses the text colour and reaches at least 11.5:1 on every surface it can sit on.
This is evidence for the proposal only. These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

### Typography

Instrument Sans, system-ui, sans-serif: body 14/20px at 400; labels and buttons 13/16px at 600 with 92% width; card title 16/22px at 600 with 92% width; page title 26/30px at 700 with 92% width. Field values 16/24px at 400 and normal width. Metadata 13/16px at 400. KPI values 36/40px at 700 with 92% width. DM Mono, ui-monospace, monospace for identifiers and numeric columns, with tabular figures. Licenses: Instrument Sans and DM Mono, SIL Open Font License 1.1. Hover, selected and current states change colour only, never weight, so nothing reflows.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 32 / 36 / 44px |
| Minimum hit area | 40px desktop; 44px on touch and for standalone icon actions, extended with a pseudo-element and never overlapping |
| Control horizontal padding | 10 / 12 / 16px |
| Control / Card / Dialog radius | 0 / 0 / 0px |
| Status and environment pill radius | 999px |
| InputGroup inner action radius | 0px |
| Card padding / row gap | 16 / 12px |
| Dialog widths | 400 / 560 / 720px |
| Dialog header, body, footer padding | 20px each |
| Environment band height | 28px |
| Spacing steps | 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64px; 20 and 40px are this system's additions to the shared scale |
| State duration | 100ms |
| Dialog enter / exit | 220ms / 160ms; opacity with a 4px drop into place, centered |
| Easing by role | enter cubic-bezier(0.19, 1, 0.22, 1); exit cubic-bezier(0.895, 0.03, 0.685, 0.22); move cubic-bezier(0.77, 0, 0.175, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 while pressed, 150ms ease-out; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)` |
| Pending arc rotation | 700ms per turn, linear |
| Environment band change | 0ms |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** square corners and 600-weight labels at 92% width. Default fills with orange 600 and white text; hover and press darken to 700 and 800 in both modes. One default button per region. Secondary and outline use aluminium; ghost is transparent. Pressed, it scales to 0.96 over 150ms ease-out and its fill darkens; hover changes colour only, and hover-only effects sit behind `@media (hover: hover) and (pointer: fine)`. With an icon, the icon side has 2px less padding than the text side. No rounding or glow.
- **Input:** a square field with a 1px control edge and a 2px ink focus outline, a 600-weight label above and a hint below. An error shows a danger edge, an icon and its message together in the hint's reserved line. In production, a destructive input such as type-to-confirm names the environment in its label, and the action it guards enables the moment the typed name matches, with no transition.
- **InputGroup:** an environment or scheme prefix, the editable value and a named trailing action such as Copy, all square. Used for keys and connection strings; the prefix shows which environment the value belongs to. Copy changes its label to Copied for 1.5 seconds without animating, because text labels don't animate; the button reserves the width of the longer word, so nothing shifts.
- **Card:** a square panel with a 1px line edge, no shadow and a title row over a strong rule. Status inside a card is always a round pill. A card is never rounded.
- **Dialog:** a square raised panel with a short hard shadow. The title names the environment when it matters, for example Delete orders_cdc from production?, and the destructive button repeats it, set apart from Cancel. It drops 4px into place while fading in over 220ms, like a sign hung on a hook, and lifts off over 160ms on the exit curve; the scrim fades on the same durations and curves. Scrim rgba(18,21,24,0.50) light / rgba(0,0,0,0.64) dark; shadow 0 16px 0 -8px rgba(18,21,24,0.10), 0 20px 44px -10px rgba(18,21,24,0.32) light / 0 20px 48px -10px rgba(0,0,0,0.70) dark.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The environment band: a 28px full-width band at the top of every screen. Production is the exact brand orange with an ink label tag reading Production and a short sentence inside the tag; staging is cobalt with white text; development is gray. Switching environment changes the band before anything else, instantly and with no crossfade, so it never shows a blend of two environments, even for one frame. No text sits directly on the orange.

## Proving screen and flow

Production pipelines → select orders_cdc → Delete in a Dialog that asks for the pipeline name → the destructive button stays disabled until the name matches → submit → busy → a confirmation line in the list. Repeat in staging to show the band and labels change. Include no pipelines, a name mismatch, a failed delete that keeps the typed value, and a long pipeline name. The empty list takes the size of a filled one.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject orange anywhere except the production band and the default button, two default buttons side by side, rounded cards or square status badges, orange text, warnings shown in orange, hedging copy, a crossfading environment band, dialogs that start slowly or drift, and brand-coloured focus outlines.

## Authored gaps and acceptance

Dark theme, the production label tag, InputGroup, Dialog anatomy and the proving flow are authored. The screenshots show environment selectors, deploy lists and filters, but no destructive flow.

Differences from the Hi-vis foundation page, made to fit this repository: controls are
at least 32px tall so field values can be 16px; disabled text uses muted, as the
shared rule below requires; reduced motion comes from the system's explicit
preference rather than a media query; select, table, badge and toast are not among
the five components and appear only inside the signature composition and lab. A look-and-feel review then ran emil-design-foundations, emil-animations and emil-ui-polish, in that order. It changed: a neutral ink focus outline in place of cobalt; 40px minimum hit areas; an ease-out expo curve, replacing one that started slowly; Dialog 220ms in and 160ms out with a matching scrim; instant environment-band changes; and a Copy label that changes without animating or shifting width. Two choices stay on purpose: solid lines in light mode, because Hi-vis containers are signage and translucent edges would soften them; and a two-layer hard Dialog shadow rather than a soft three-layer one, like a sign lifted off a wall. It now follows the shared motion and focus rules: an ease-in exit, a curve for each easing role, the hover query, and the 0.96 press scale on Buttons.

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
