# Almanac — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Developer and data tools for mixed teams: analysts, admins and engineers who visit weekly rather than live in the product. Make every number understandable on its own by putting its context beside it.

Use warm stone neutrals, Atkinson Hyperlegible Next and Mono, an aubergine action color and a marigold highlighter that marks one thing per view. Comfortable by default, with compact as a remembered preference. Default to light; dark is a complete alternative. Motion is gentle and brief: things settle into place within a quarter of a second, and nothing lingers or bounces.

- Refero: none. Refero was not available when this direction was researched.
- Mobbin: [Supabase new project form](https://mobbin.com/screens/0ed27726-0706-4b19-b8f2-8cb8c8043a25), [Render metrics with event timeline](https://mobbin.com/screens/ee664fb8-04ae-45af-8adc-f980b20698eb), [Snowflake performance explorer](https://mobbin.com/screens/3f97546d-57e4-4d33-8354-8da23aaaf3ff), [Supabase Realtime empty state](https://mobbin.com/screens/63bdbef0-d4a1-47dd-8b59-1ef592ae2fb9).

The Mobbin screenshots supply product structure only. This recipe is the visual
reference: its colors, type, geometry and motion are authored here, not taken from
the screenshots. Source links above are the reference record for this recipe.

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
| muted | #4F4A42 | #E4E0D9 |
| line | rgba(36, 33, 30, 0.12) | #4F4A42 |
| control-edge | #857E73 | #A8A196 |
| action | #5B2C6F | #DCA8F4 |
| on-action | #FFFFFF | #161412 |
| action-hover | #441456 | #EACAFA |
| action-pressed | #300041 | #F5E5FD |
| link | #5B2C6F | #EACAFA |
| focus | #24211E | #FAF9F7 |
| danger | #9A0000 | #FFC9C0 |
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
| raised | #FFFFFF | #24211E | Dialog panels. In dark mode it equals surface and is separated by line and shadow. |
| selected | #FBF4FE | #441456 | Selected rows and items. |
| selected-edge | #714186 | #DCA8F4 | The 3px marker on a selected row, so selection never relies on a tint alone. |
| line-subtle | #F2F0EC | #37332E | Divided rows inside a Card. |
| accent | #F6B93B | #F6B93B | Marigold. A highlighter for one annotation or highlight per view, always behind or beside text; text on it uses on-accent. Selection never uses it. |
| on-accent | #161412 | #161412 | Text on the accent fill. |
| info | #2F5E8C | #BBDCFF | Informational text and icons in Card rows and banners. |
| info-wash | #F1F8FF | #001C39 | Informational banners. |

The brand color is #5B2C6F (Aubergine), the light-mode action fill. The other colors come from fixed neutral, accent and status ramps
built in OKLCH.

Contrast pairs: every pair the five components paint, measured on the hex values above with WCAG 2
and APCA 0.0.98G. Text needs 4.5:1 and its APCA tier (Lc 75 for body text, Lc 60
for labels); edges, focus outlines and markers need 3:1. All 51 text pairs and
17 edges pass in both modes, and every state step is at least 0.02 apart in OKLab.
`pnpm -F ./systems/almanac check` must re-measure them once the system exists.

| Pair | Use | Needs | Light | Dark |
| --- | --- | --- | --- | --- |
| text on page | Body text | 4.5:1 and Lc 75 | 15.22:1, Lc 99.4 | 17.46:1, Lc 103.2 |
| text on surface | Body text | 4.5:1 and Lc 75 | 16.01:1, Lc 103.0 | 15.22:1, Lc 101.6 |
| text on well | Body text | 4.5:1 and Lc 75 | 14.07:1, Lc 94.1 | 17.46:1, Lc 103.2 |
| text on field | Body text | 4.5:1 and Lc 75 | 16.01:1, Lc 103.0 | 17.46:1, Lc 103.2 |
| text on raised | Body text | 4.5:1 and Lc 75 | 16.01:1, Lc 103.0 | 15.22:1, Lc 101.6 |
| muted on page | Descriptions and hints | 4.5:1 and Lc 75 | 8.35:1, Lc 86.5 | 13.97:1, Lc 87.4 |
| muted on surface | Descriptions and hints | 4.5:1 and Lc 75 | 8.78:1, Lc 90.1 | 12.17:1, Lc 85.8 |
| muted on well | Descriptions and hints | 4.5:1 and Lc 75 | 7.72:1, Lc 81.3 | 13.97:1, Lc 87.4 |
| muted on field | Descriptions and hints | 4.5:1 and Lc 75 | 8.78:1, Lc 90.1 | 13.97:1, Lc 87.4 |
| muted on raised | Descriptions and hints | 4.5:1 and Lc 75 | 8.78:1, Lc 90.1 | 12.17:1, Lc 85.8 |
| link on page | Links | 4.5:1 and Lc 75 | 9.81:1, Lc 90.0 | 12.54:1, Lc 80.5 |
| link on surface | Links | 4.5:1 and Lc 75 | 10.32:1, Lc 93.5 | 10.93:1, Lc 78.9 |
| link on well | Links | 4.5:1 and Lc 75 | 9.07:1, Lc 84.7 | 12.54:1, Lc 80.5 |
| link on field | Links | 4.5:1 and Lc 75 | 10.32:1, Lc 93.5 | 12.54:1, Lc 80.5 |
| link on raised | Links | 4.5:1 and Lc 75 | 10.32:1, Lc 93.5 | 10.93:1, Lc 78.9 |
| danger on page | Error messages | 4.5:1 and Lc 75 | 8.41:1, Lc 84.1 | 12.57:1, Lc 80.7 |
| danger on surface | Error messages | 4.5:1 and Lc 75 | 8.85:1, Lc 87.6 | 10.96:1, Lc 79.1 |
| danger on well | Error messages | 4.5:1 and Lc 75 | 7.77:1, Lc 78.8 | 12.57:1, Lc 80.7 |
| danger on field | Error messages | 4.5:1 and Lc 75 | 8.85:1, Lc 87.6 | 12.57:1, Lc 80.7 |
| danger on raised | Error messages | 4.5:1 and Lc 75 | 8.85:1, Lc 87.6 | 10.96:1, Lc 79.1 |
| text on surface-hover | Rows and controls in that state | 4.5:1 and Lc 60 | 13.22:1, Lc 90.1 | 11.91:1, Lc 98.0 |
| text on surface-pressed | Rows and controls in that state | 4.5:1 and Lc 60 | 12.17:1, Lc 85.0 | 8.35:1, Lc 90.6 |
| text on selected | Rows and controls in that state | 4.5:1 and Lc 60 | 14.85:1, Lc 97.8 | 13.48:1, Lc 99.4 |
| muted on surface-hover | Rows and controls in that state | 4.5:1 and Lc 60 | 7.25:1, Lc 77.2 | 9.53:1, Lc 82.1 |
| muted on surface-pressed | Rows and controls in that state | 4.5:1 and Lc 60 | 6.68:1, Lc 72.1 | 6.68:1, Lc 74.8 |
| muted on selected | Rows and controls in that state | 4.5:1 and Lc 60 | 8.15:1, Lc 84.9 | 10.78:1, Lc 83.6 |
| text on danger-wash | Banner text | 4.5:1 and Lc 75 | 14.85:1, Lc 97.8 | 16.57:1, Lc 101.8 |
| text on success-wash | Banner text | 4.5:1 and Lc 75 | 14.97:1, Lc 98.3 | 16.00:1, Lc 102.0 |
| text on warning-wash | Banner text | 4.5:1 and Lc 75 | 14.81:1, Lc 97.6 | 16.46:1, Lc 102.3 |
| text on info-wash | Banner text | 4.5:1 and Lc 75 | 14.96:1, Lc 98.2 | 16.29:1, Lc 102.2 |
| muted on danger-wash | Placeholder in an invalid field | 4.5:1 and Lc 60 | 8.15:1, Lc 84.9 | 13.25:1, Lc 85.9 |
| danger on danger-wash | Status label on its wash | 4.5:1 and Lc 60 | 8.20:1, Lc 82.4 | 11.93:1, Lc 79.2 |
| success on success-wash | Status label on its wash | 4.5:1 and Lc 60 | 6.68:1, Lc 79.7 | 12.13:1, Lc 82.8 |
| warning on warning-wash | Status label on its wash | 4.5:1 and Lc 60 | 7.18:1, Lc 81.1 | 11.94:1, Lc 80.3 |
| info on info-wash | Status label on its wash | 4.5:1 and Lc 60 | 6.32:1, Lc 78.4 | 12.08:1, Lc 81.5 |
| success on page | Status labels | 4.5:1 and Lc 60 | 6.79:1, Lc 80.8 | 13.24:1, Lc 83.9 |
| success on surface | Status labels | 4.5:1 and Lc 60 | 7.14:1, Lc 84.4 | 11.54:1, Lc 82.4 |
| success on well | Status labels | 4.5:1 and Lc 60 | 6.28:1, Lc 75.5 | 13.24:1, Lc 83.9 |
| warning on page | Status labels | 4.5:1 and Lc 60 | 7.38:1, Lc 82.9 | 12.66:1, Lc 81.1 |
| warning on surface | Status labels | 4.5:1 and Lc 60 | 7.76:1, Lc 86.4 | 11.03:1, Lc 79.5 |
| warning on well | Status labels | 4.5:1 and Lc 60 | 6.82:1, Lc 77.6 | 12.66:1, Lc 81.1 |
| info on page | Status labels | 4.5:1 and Lc 60 | 6.44:1, Lc 79.6 | 12.94:1, Lc 82.5 |
| info on surface | Status labels | 4.5:1 and Lc 60 | 6.77:1, Lc 83.1 | 11.28:1, Lc 80.9 |
| info on well | Status labels | 4.5:1 and Lc 60 | 5.95:1, Lc 74.3 | 12.94:1, Lc 82.5 |
| on-action on action | Default Button label | 4.5:1 and Lc 60 | 10.32:1, Lc 97.6 | 9.58:1, Lc 66.3 |
| on-action on action-hover | Default Button label | 4.5:1 and Lc 60 | 14.19:1, Lc 103.4 | 12.54:1, Lc 80.6 |
| on-action on action-pressed | Default Button label | 4.5:1 and Lc 60 | 17.47:1, Lc 105.8 | 15.32:1, Lc 92.8 |
| on-danger on danger | Destructive Button label | 4.5:1 and Lc 60 | 8.85:1, Lc 92.3 | 12.57:1, Lc 80.8 |
| on-danger on danger-hover | Destructive Button label | 4.5:1 and Lc 60 | 11.49:1, Lc 98.1 | 15.35:1, Lc 92.9 |
| on-danger on danger-pressed | Destructive Button label | 4.5:1 and Lc 60 | 14.53:1, Lc 102.8 | 17.04:1, Lc 99.8 |
| on-accent on accent | Label on a marigold highlight | 4.5:1 and Lc 60 | 10.43:1, Lc 70.8 | 10.43:1, Lc 70.8 |
| control-edge on page | Field edge | 3:1 | 3.82:1 | 7.18:1 |
| control-edge on surface | Field edge | 3:1 | 4.02:1 | 6.26:1 |
| control-edge on field | Field edge | 3:1 | 4.02:1 | 7.18:1 |
| control-edge on well | Field edge | 3:1 | 3.53:1 | 7.18:1 |
| focus on page | Focus outline | 3:1 | 15.22:1 | 17.46:1 |
| focus on surface | Focus outline | 3:1 | 16.01:1 | 15.22:1 |
| focus on well | Focus outline | 3:1 | 14.07:1 | 17.46:1 |
| focus on field | Focus outline | 3:1 | 16.01:1 | 17.46:1 |
| focus on raised | Focus outline | 3:1 | 16.01:1 | 15.22:1 |
| focus on selected | Focus outline | 3:1 | 14.85:1 | 13.48:1 |
| focus on surface-hover | Focus outline | 3:1 | 13.22:1 | 11.91:1 |
| focus on danger-wash | Focus outline | 3:1 | 14.85:1 | 16.57:1 |
| danger on page | Invalid field edge | 3:1 | 8.41:1 | 12.57:1 |
| danger on surface | Invalid field edge | 3:1 | 8.85:1 | 10.96:1 |
| danger on field | Invalid field edge | 3:1 | 8.85:1 | 12.57:1 |
| selected-edge on selected | Selection marker | 3:1 | 6.95:1 | 7.40:1 |
| selected-edge on surface | Selection marker | 3:1 | 7.49:1 | 8.35:1 |

| State step | Needs | Light | Dark |
| --- | --- | --- | --- |
| action to action-hover | OKLab 0.02 | 0.083 | 0.088 |
| action-hover to action-pressed | OKLab 0.02 | 0.072 | 0.071 |
| danger to danger-hover | OKLab 0.02 | 0.072 | 0.070 |
| danger-hover to danger-pressed | OKLab 0.02 | 0.074 | 0.037 |
| surface to surface-hover | OKLab 0.02 | 0.066 | 0.074 |
| surface-hover to surface-pressed | OKLab 0.02 | 0.027 | 0.088 |
| well to surface-hover | OKLab 0.02 | 0.021 | 0.131 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

### Typography

Atkinson Hyperlegible Next, system-ui, sans-serif: body 15/22px at 400; labels and buttons 14/20px at 600; card title 17/24px at 600; page title 26/32px at 700. Field values 16/24px at 400 in both densities. Metadata 13/18px at 400. KPI values 34/40px at 700 with context text beside them. Atkinson Hyperlegible Mono, ui-monospace, monospace for identifiers, keys and numeric columns, with tabular figures. Licenses: Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono, SIL Open Font License 1.1. Hover, selected and current states change color only, never weight, so nothing reflows.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Density | Comfortable by default. Compact is a scope preference beside text size and reduced motion, stored per person and applied before first paint; switching never animates |
| Control heights | 36 / 40 / 48px comfortable; 32 / 36 / 44px compact |
| Minimum hit area | 40px for every control and 44px for standalone icon actions; smaller controls extend theirs with a pseudo-element, never overlapping |
| Control horizontal padding | 12 / 16 / 20px comfortable; 10 / 12 / 16px compact |
| Control / Card / Dialog radius | 6 / 10 / 14px |
| InputGroup inner action radius | 2px (6px outer minus the 4px inset) |
| Card padding / row gap | 20 / 16px comfortable; 16 / 12px compact |
| Table row height | 46px comfortable; 36px compact |
| Dialog widths | 400 / 560 / 720px |
| Dialog header, body, footer padding | 24px each comfortable; 20px each compact |
| Spacing steps | 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64px; 20 and 40px are this system's additions to the shared scale |
| State duration | 150ms |
| Dialog enter / exit | 240ms / 180ms; opacity with a 4px rise, reversed on exit; centered |
| Easing by role | enter cubic-bezier(0.215, 0.61, 0.355, 1); exit cubic-bezier(0.55, 0.085, 0.68, 0.53); move cubic-bezier(0.455, 0.03, 0.515, 0.955); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)`, authored, around none: hover only changes fills, which use the plain `hover:` variant |
| Pending arc rotation | 800ms per turn at constant speed |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** 6px corners and 600-weight labels. Default uses the action, action-hover and action-pressed roles. One default button per view; secondary uses well, and outline and ghost stay neutral. In light mode hover and press get darker; in dark mode, lighter. Under a pointer press it scales as the press-scale row describes; keyboard activation shows the pressed fill at once. Hover changes the fill only. With an icon, the icon side has 2px less padding than the text side. No shadow or glow.
- **Input:** a 6px field with a 1px control edge, a persistent label above and a one-line hint below that explains what the value changes. The mono variant is for identifiers and keys. An error takes the hint's reserved line and shows a danger edge, an icon and a message that says what to change. The value stays, so the form never jumps.
- **InputGroup:** a muted leading unit or scheme (https:// or rows per hour), the editable value and an optional named trailing action, inset 4px with a 2px radius so its corners run parallel to the shell. Used for webhook URLs and thresholds. The unit is never part of the value. A trailing action such as Test webhook reports its result in words below the group, not as a color flash on the field.
- **Card:** a 10px panel with a 1px line edge and, in light mode, a soft three-layer warm shadow: 0 1px 1px rgba(36,33,30,0.04), 0 2px 4px rgba(36,33,30,0.04), 0 8px 16px -4px rgba(36,33,30,0.06). No shadow in dark mode. Body order: label, value, then a sentence of context such as up 38 ms since yesterday. A highlighted item gets marigold behind its label, with the label in on-accent, never on its border. The highlight is there from the first frame; it never fades in or pulses. Selection uses the selected and selected-edge roles, never marigold.
- **Dialog:** a 14px panel on the raised role with title and description, scrolling body and a separated footer whose buttons repeat the title's verb, with Cancel as a ghost button set apart from the action. It rises 4px while fading in over 240ms on the enter curve and reverses that over 180ms on the exit curve. The scrim fades on the same durations and curves. Scrim rgba(36,33,30,0.40) light / rgba(0,0,0,0.60) dark; shadow 0 1px 2px rgba(36,33,30,0.06), 0 8px 16px -4px rgba(36,33,30,0.10), 0 24px 56px -12px rgba(36,33,30,0.24) light / 0 24px 56px -10px rgba(0,0,0,0.65) dark.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The annotated metric: a Card whose value is followed by a sentence of context, with one event, such as Deploy v2.14, marked in marigold on the chart below and named in plain words. Marigold appears on one element per view and never animates. Switching between comfortable and compact applies at once; row heights never animate. The remembered density applies before first paint, so a page never flashes comfortable before switching to compact.

## Proving screen and flow

Pipelines overview → New pipeline in a Dialog → choose a source and destination and set a freshness target in an InputGroup with minutes as the unit → create → busy → the new pipeline appears with No runs yet. Include no pipelines, a duplicate-name error that keeps the value, a failed create, and comfortable and compact density side by side. The empty list takes the size of a filled one, so creating the first pipeline does not shift the layout.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

- Numbers without context.
- Light gray text on warm gray.
- Marigold on several elements at once, as text color, or for selection.
- Cream backgrounds with serif headings.
- Labels that rely on jargon alone.
- Removing information to make room.
- Springy or bouncing dialogs, or fades longer than 300ms.
- Animated row heights.
- Brand-colored focus outlines.

## Authored gaps and acceptance

Authored here, not shown by the references:

- The dark theme.
- Compact density: its values, and its place as a scope preference.
- InputGroup and Dialog anatomy, and the shadow and scrim values; the screenshots show forms and charts in light mode only.
- The proving flow.

Additions to the shared rules:

- Density is a scope preference beside text size and reduced motion.
- Selection uses aubergine tints, so marigold keeps one meaning.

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
