# Handover — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Field service, multi-site operations and purchase requests with many occasional users. Tell each person what changed, what is theirs and what to do next, in plain words.

Use a warm stone workspace with white panels, a harbor-teal header band, 8px controls, 12px panels and pill-shaped statuses. Marigold appears only where something is assigned to the person looking. Rows are 44px with two-line cells. Dark mode keeps the same calm hierarchy on a warm near-black.

- Refero: not available when this recipe was prepared; there is no style record.
- Mobbin: [Vanta sectioned setup guide](https://mobbin.com/screens/cdb77e49-f11b-4c36-939c-de5d6b041c4f), [Attio empty records with import and connect](https://mobbin.com/screens/fc16f33c-52ee-4b44-87d9-f3910c31ed33), [Square workday with a stated time zone](https://mobbin.com/screens/9eba6531-f7ba-44e9-b6c0-07ccf28d85c8), [Fresha no results with active filters](https://mobbin.com/screens/bc998ffa-9e96-4deb-98db-c8f798a001ee) and [Expensify inline hold reason](https://mobbin.com/screens/12345ff2-c224-44e5-991a-40687977ea94).
- Public product pages: [Flexport role-based dashboard](https://www.flexport.com/blog/platform-updates-put-more-control-in-users-hands-and-create-a-personalized/) (2020), [project44 exception tasks](https://www.project44.com/blog/in-platform-collaboration-the-key-to-efficient-exception-management/) and [ServiceTitan Anvil2](https://anvil.servicetitan.com/docs/about-anvil2). Their figures are vendor claims and are not repeated here.

The Mobbin screenshots supply product structure. The public product pages describe
category behavior in the vendors' own words. There is no Refero record. Source links
above and the private ops artifacts ([category research](https://claude.ai/artifact/48fvb94cETy1znbUH6NfEw),
[direction comparison](https://claude.ai/artifact/Ha2djJUd6XsEaapN3fciZ8) and
[foundation](https://claude.ai/artifact/NcvjQGfP3CfrnMFHoheYBC#handover)) are the
reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| A plain sentence, then one action | project44 exception tasks; Expensify screenshot | Each exception reads as what happened and what to do; no codes without an explanation |
| Marigold means "yours" | Flexport role-based dashboard | One cue for assignment, kept apart from warnings and promotions |
| Hyperlegible type and 44px rows | Category research: occasional and outside users; ServiceTitan Anvil2 | Atkinson Hyperlegible Next with two-line cells; compact 36px rows stay available |
| Time zone stated once, in the header | Square screenshot | "Times are Pacific" sits in the header band, not in every cell |
| Empty states give the next step | Attio and Fresha screenshots; Vanta setup guide | Separate "nothing needs you" from "no matches" and offer the action |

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
| page | #F0EEEA | #171513 |
| surface | #FFFFFF | #24211E |
| well | #F8F7F5 | #35312D |
| field | #FFFFFF | #24211E |
| surface-hover | #F4F2F0 | #403C36 |
| surface-pressed | #F0EEEA | #4B4640 |
| text | #24211E | #F0EEEA |
| muted | #635D54 | #C9C3B9 |
| line | #E1DDD6 | #35312D |
| control-edge | #7F786D | #7F786D |
| action | #0B6E69 | #3CC2B5 |
| on-action | #FFFFFF | #171513 |
| action-hover | #00524E | #79D8CC |
| action-pressed | #003C39 | #ABE9E1 |
| link | #0B6E69 | #79D8CC |
| focus | #0B6E69 | #79D8CC |
| danger | #B3261E | #FFABA1 |
| on-danger | #FFFFFF | #3D100C |
| danger-hover | #821711 | #FFCDC6 |
| danger-pressed | #5C1611 | #FFE6E3 |
| danger-wash | #FFF4F2 | #3D100C |
| success | #23693F | #8ED8A9 |
| success-wash | #EFFAF2 | #0B2816 |
| warning | #7C5300 | #F5B700 |
| warning-wash | #FFF6E4 | #341B00 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

Handover also needs these local roles. They stay inside the system and are listed
in its GAPS.md when it is built.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| accent | #F5B700 | #F5B700 | "Yours to act on" chips and counts |
| on-accent | #24211E | #24211E | Text on accent fills |
| accent-wash | #FFF6E4 | #341B00 | Soft accent background |
| selected | #ECFAF8 | #002826 | Selected rows and items |
| info | #2957AD | #A8C4FF | Information text and icons |
| info-wash | #F3F7FF | #11213E | Information wash |
| nav | #F8F7F5 | #171513 | Navigation background |
| nav-text | #4B4640 | #C9C3B9 | Navigation items |
| nav-active | #ECFAF8 | #002826 | Current navigation item |
| nav-active-text | #00524E | #ABE9E1 | Text of the current navigation item |
| header | #0B6E69 | #003C39 | Page header band |
| header-text | #FFFFFF | #F0EEEA | Text on the header band |
| inverse | #24211E | #F0EEEA | Toast and tooltip fill |
| on-inverse | #F8F7F5 | #171513 | Text on the inverse fill |

Accent is marigold and means "yours to act on": the needs-you count and owner
chips, always with dark text. Warning reuses the marigold scale only as dark text
on a pale wash, never as the bright chip. Teal sits near success green, so success
always carries its check icon. Info stays blue so it never competes with teal
actions.

Values trace to the foundation's semantic tokens: page is `color.bg.canvas`,
surface and field are `color.bg.surface`, well is `color.bg.subtle`, line is
`color.border.default`, control-edge is `color.border.strong`, action, on-action
and action-hover are `color.primary.default`, `color.text.on-primary` and
`color.primary.hover`, link and focus are `color.text.link` and
`color.border.focus`, and each status role is that status's `text`, `bg`, `solid`
or `on-solid` token. Five roles have no foundation token and are derived on the
same scales: surface-hover is the midpoint of well and the next neutral step,
surface-pressed is that next step, action-pressed is one step past action-hover,
and danger-hover and danger-pressed are one and two steps past danger. Every pair
the components use in both tables passes WCAG 2.x AA by script (4.5:1 for text,
3:1 for control-edge and focus). APCA has not been measured.

Proposed brand list: harbor teal #0B6E69 first. The brand color drives action,
link, focus, selected and the header band. Stone, marigold and the status colors
stay fixed colors.

### Typography

Atkinson Hyperlegible Next, 'Atkinson Hyperlegible', system-ui, sans-serif for everything people read: body and table cells 15/22px at 400; labels and buttons 15/22px at 700; card title 17/24px at 700; section heading 20/28px at 700; page title 26/32px at 700; metadata 13/18px at 400. Field values 16/24px. Tabular figures in tables and inputs. IDs stay in this family; its distinct I, l, 1, 0 and O make them safe to read aloud. IBM Plex Mono, ui-monospace, monospace for integration settings and logs only. Both families are OFL fonts.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 36 / 40 / 48px |
| Control horizontal padding | 12 / 16 / 20px |
| Control / Card / Dialog radius | 8 / 12 / 12px |
| Card padding / row gap | 16 / 14px |
| Dialog widths | 400 / 520 / 640px |
| Dialog header, body, footer padding | 24px each |
| State / Dialog duration | 120 / 200ms |
| Table row height, compact / comfortable | 36 / 44px; comfortable is the default |
| Status radius | 999px (pill) |
| Line / control-edge / focus width | 1 / 1 / 2px |
| Resting / floating / overlay shadow | Light 0 1px 2px rgba(36,33,30,0.06) / 0 6px 20px rgba(36,33,30,0.12) / 0 16px 40px rgba(36,33,30,0.18); dark 0 1px 2px rgba(0,0,0,0.4) / 0 6px 20px rgba(0,0,0,0.45) / 0 16px 40px rgba(0,0,0,0.55) |
| Easing | cubic-bezier(0.2, 0.8, 0.2, 1) |
| Icons | Lucide 0.469.0, 2px stroke, round caps |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 8px corners. Default is harbor teal with a white label; secondary sits on surface with the control edge. Buttons are never pills, because pills mean status. Labels say exactly what happens ("Upload invoice", "Rebook to dock 6").
- **Input:** an 8px field with a label above and a hint below written as a plain sentence. Errors say what happened and how to fix it. Field text is 16px.
- **InputGroup:** a received-quantity field with the expected amount as trailing text ("of 8 pallets expected"). The adornment is not focusable, and the error names the expected amount when the value exceeds it.
- **Card:** the needs-you item: a 12px panel with the resting shadow, an icon in a soft status circle, a plain sentence of what happened, one default action and a marigold "Yours" chip when it is assigned to the viewer. Summary cards use the same frame without the chip.
- **Dialog:** a 12px panel with the floating shadow. The title is the question being decided ("Rebook shipment 20418?"), the description is a full sentence, and the footer holds a secondary "Keep current slot" and the named default action. Scrim rgba(36,33,30,0.4) light, rgba(0,0,0,0.6) dark. Entry is a 200ms fade with a 4px rise.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

A needs-you note under a teal header band. The band greets the person, names the site and time zone and shows four key figures. Below it, one panel splits into the items assigned to them, each a sentence, an action and a due time. The full table follows with two-line cells: shipment ID over origin. This is an authored page composition, not a new mandatory Card part.

## Proving screen and flow

Needs-you note → open the customs hold → upload the invoice in Dialog → the file is too large → choose another file → submit → confirm in plain words and fold the item away. Cover nothing needing the person, an upload failure that keeps their choice, a pending upload and a tablet-width pass.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

Reject marigold for warnings, promotions or general highlights; error codes without an explanation; exclamation marks for routine delays; celebratory animation; targets under 36px; sentences truncated into one-line cells; and the category's default blue chrome.

## Authored gaps and acceptance

The dark theme, the derived roles (surface-hover, surface-pressed, action-pressed, danger-hover, danger-pressed), the large control size, control padding, Dialog widths, padding and scrim, the InputGroup and Dialog anatomy, all plain-language copy and the proving flow are authored. The foundation used 15px field text and breakpoints at 600, 960 and 1440px; this recipe raises editable text to 16px and adopts the 768px navigation rule below. The foundation's Select, Table, Badge and Toast are outside the five components and need separate component work. This recipe's easing replaces the shared ease in the motion rule below. Contrast was checked against WCAG 2.x AA only.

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
text with a 3px underline offset. No variant gains a gradient, glow or press scale.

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
Use a 2px focus outline with 2px offset; retain an unconditional outline path
that can survive forced colors. Verify it in a rendered browser.

## Size, layout and preference rules

Dimensions in recipes are CSS px at the default text size. Emit text sizes in rem
and grow controls with enlarged text. Heights are minima, never clipping boxes.
This recipe lists small/default/large heights and horizontal padding in order.
Keep icon glyphs at 16/20/20px and icon-label gaps at 8px. Icon-only controls are
square at the corresponding minimum height; allow growth for text preferences.
All field text is at least 16px in every size, deliberately authored to avoid
depending on a pointer-specific font rule.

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
OS, browser, pointer, support, forced-colors or reduced-motion queries.

Use the recipe's duration for colors and borders and its dialog duration for
opacity/translation (at most 4px). Ease: cubic-bezier(0.2, 0.8, 0.2, 1), this
recipe's own curve.
Reduced motion sets transitions/entry motion to zero and shows a static pending
glyph with a text status. Never animate numbers or rearrange content on hover.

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
