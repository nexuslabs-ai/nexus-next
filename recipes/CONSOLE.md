# Console — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Developer and data tools: observability, logs, pipelines and on-call work. Make problems impossible to miss in long, dense lists, and keep everything else quiet.

Use a dark graphite workspace, Archivo at semi-condensed width for labels, JetBrains Mono for every number and identifier, Ice for actions, and a magenta Pulse that only ever means live. Default to dark; light is a complete alternative. Choose Console over Carbon when the product is mostly live tables: only Console has uniform 30px rows, JetBrains Mono for every figure, a Pulse signal for live data with an arrival edge on new rows, failed rows tinted across their full width, and a time-range control above every table and chart. Its Dialogs fade without moving.

- Refero: none. Refero was not available when this direction was researched.
- Mobbin: [Railway service logs](https://mobbin.com/screens/c787daa8-5b48-4718-94ff-11b0eb5457f3), [Neon compute monitoring](https://mobbin.com/screens/c5ee5c89-e7ad-43fc-828a-46315320e455), [Modal function metrics](https://mobbin.com/screens/c45ca886-b69b-4675-8ef3-abeb91ff887e), [Cloudflare Workers observability](https://mobbin.com/screens/cbf28d46-8663-4731-a826-179bc4f0fb16).

The Mobbin screenshots supply product structure only. This recipe is the visual
reference: its colors, type, geometry and motion are authored here, not taken from
the screenshots. Source links above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Dark graphite workspace, compact rows | Railway and Modal screenshots | Default to dark with a full light theme. Tables keep uniform 30px rows; controls are 32px and up so 16px field text fits |
| Failed rows tinted across their full width | Railway screenshot | danger-wash across the row, a 3px danger edge and a Failed label; never color alone |
| No data drawn differently from zero | Neon screenshot | Hatched gaps in charts and the words No data in cells and cards |
| Time range as the main control | Cloudflare screenshot | 1h, 24h, 7d and 30d above every table and chart, with the range also stated in words |
| Color only carries meaning | Authored direction | Ice for actions, Pulse only for live data, status hues only for status, text-color focus outlines |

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
| danger | #7F0017 | #FFC9C6 |
| on-danger | #FFFFFF | #0B0D0E |
| danger-hover | #5B000D | #FFE5E3 |
| danger-pressed | #3D0005 | #FFF4F3 |
| danger-wash | #FFF4F3 | #3D0005 |
| success | #004E30 | #9AE2BA |
| success-wash | #EFFAF3 | #002312 |
| warning | #623400 | #F2D6A6 |
| warning-wash | #FCF6EB | #301200 |

Local roles, used only by this system. List each in the system's `GAPS.md` as a
name that is not an existing nxds name.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| raised | #FFFFFF | #111416 | Dialog panels. In dark mode it equals surface and is separated by line and shadow. |
| selected | #ECFAFD | #00333D | Selected rows and items. |
| selected-edge | #004A57 | #7FDBF0 | The 3px marker on a selected row, so selection never relies on a tint alone. |
| line-subtle | #E4E8EB | #1E2327 | Divided rows inside a Card. |
| accent | #960079 | #F062C9 | Pulse. The live dot, the now line on charts and the arrival edge on new rows; nothing else. No text sits on it. |
| info | #004A57 | #7FDBF0 | Informational text and icons in Card rows and banners. |
| info-wash | #ECFAFD | #002028 | Informational banners. |

The brand color is #7FDBF0 (Ice), the dark-mode action fill. The other colors come from fixed neutral, accent and status ramps
built in OKLCH.

Contrast pairs: every pair the five components paint, measured on the hex values above with WCAG 2
and APCA 0.0.98G. Text needs 4.5:1 and its APCA tier (Lc 75 for body text, Lc 60
for labels); edges, focus outlines and markers need 3:1. All 50 text pairs and
19 edges pass in both modes, and every state step is at least 0.02 apart in OKLab.
`pnpm -F ./systems/console check` must re-measure them once the system exists.

| Pair | Use | Needs | Light | Dark |
| --- | --- | --- | --- | --- |
| text on page | Body text | 4.5:1 and Lc 75 | 16.91:1, Lc 98.9 | 17.81:1, Lc 100.8 |
| text on surface | Body text | 4.5:1 and Lc 75 | 18.49:1, Lc 105.1 | 16.91:1, Lc 100.4 |
| text on well | Body text | 4.5:1 and Lc 75 | 15.01:1, Lc 91.1 | 17.81:1, Lc 100.8 |
| text on field | Body text | 4.5:1 and Lc 75 | 18.49:1, Lc 105.1 | 17.81:1, Lc 100.8 |
| text on raised | Body text | 4.5:1 and Lc 75 | 18.49:1, Lc 105.1 | 16.91:1, Lc 100.4 |
| muted on page | Descriptions and hints | 4.5:1 and Lc 75 | 9.19:1, Lc 87.2 | 12.50:1, Lc 77.2 |
| muted on surface | Descriptions and hints | 4.5:1 and Lc 75 | 10.05:1, Lc 93.3 | 11.87:1, Lc 76.8 |
| muted on well | Descriptions and hints | 4.5:1 and Lc 75 | 8.15:1, Lc 79.4 | 12.50:1, Lc 77.2 |
| muted on field | Descriptions and hints | 4.5:1 and Lc 75 | 10.05:1, Lc 93.3 | 12.50:1, Lc 77.2 |
| muted on raised | Descriptions and hints | 4.5:1 and Lc 75 | 10.05:1, Lc 93.3 | 11.87:1, Lc 76.8 |
| link on page | Links | 4.5:1 and Lc 75 | 9.07:1, Lc 86.4 | 12.33:1, Lc 76.6 |
| link on surface | Links | 4.5:1 and Lc 75 | 9.92:1, Lc 92.5 | 11.71:1, Lc 76.1 |
| link on well | Links | 4.5:1 and Lc 75 | 8.05:1, Lc 78.6 | 12.33:1, Lc 76.6 |
| link on field | Links | 4.5:1 and Lc 75 | 9.92:1, Lc 92.5 | 12.33:1, Lc 76.6 |
| link on raised | Links | 4.5:1 and Lc 75 | 9.92:1, Lc 92.5 | 11.71:1, Lc 76.1 |
| danger on page | Error messages | 4.5:1 and Lc 75 | 10.03:1, Lc 86.9 | 13.38:1, Lc 81.4 |
| danger on surface | Error messages | 4.5:1 and Lc 75 | 10.97:1, Lc 93.1 | 12.70:1, Lc 81.0 |
| danger on well | Error messages | 4.5:1 and Lc 75 | 8.90:1, Lc 79.1 | 13.38:1, Lc 81.4 |
| danger on field | Error messages | 4.5:1 and Lc 75 | 10.97:1, Lc 93.1 | 13.38:1, Lc 81.4 |
| danger on raised | Error messages | 4.5:1 and Lc 75 | 10.97:1, Lc 93.1 | 12.70:1, Lc 81.0 |
| text on surface-hover | Rows and controls in that state | 4.5:1 and Lc 60 | 13.53:1, Lc 84.8 | 14.49:1, Lc 98.6 |
| text on surface-pressed | Rows and controls in that state | 4.5:1 and Lc 60 | 11.87:1, Lc 77.2 | 12.20:1, Lc 96.1 |
| text on selected | Rows and controls in that state | 4.5:1 and Lc 60 | 17.31:1, Lc 100.5 | 12.46:1, Lc 96.2 |
| muted on surface-hover | Rows and controls in that state | 4.5:1 and Lc 60 | 7.35:1, Lc 73.0 | 10.17:1, Lc 75.0 |
| muted on surface-pressed | Rows and controls in that state | 4.5:1 and Lc 60 | 6.45:1, Lc 65.5 | 8.56:1, Lc 72.5 |
| muted on selected | Rows and controls in that state | 4.5:1 and Lc 60 | 9.40:1, Lc 88.8 | 8.75:1, Lc 72.5 |
| text on danger-wash | Banner text | 4.5:1 and Lc 75 | 17.16:1, Lc 99.9 | 15.99:1, Lc 98.9 |
| text on success-wash | Banner text | 4.5:1 and Lc 75 | 17.30:1, Lc 100.5 | 15.37:1, Lc 99.1 |
| text on warning-wash | Banner text | 4.5:1 and Lc 75 | 17.19:1, Lc 100.0 | 15.84:1, Lc 99.5 |
| text on info-wash | Banner text | 4.5:1 and Lc 75 | 17.31:1, Lc 100.5 | 15.52:1, Lc 99.3 |
| muted on danger-wash | Placeholder in an invalid field | 4.5:1 and Lc 60 | 9.32:1, Lc 88.2 | 11.22:1, Lc 75.3 |
| danger on danger-wash | Status label on its wash | 4.5:1 and Lc 60 | 10.18:1, Lc 87.9 | 12.01:1, Lc 79.5 |
| success on success-wash | Status label on its wash | 4.5:1 and Lc 60 | 9.21:1, Lc 87.7 | 11.18:1, Lc 77.8 |
| warning on warning-wash | Status label on its wash | 4.5:1 and Lc 60 | 9.71:1, Lc 88.8 | 12.33:1, Lc 82.3 |
| info on info-wash | Status label on its wash | 4.5:1 and Lc 60 | 9.29:1, Lc 88.0 | 10.74:1, Lc 75.0 |
| success on page | Status labels | 4.5:1 and Lc 60 | 9.01:1, Lc 86.2 | 12.95:1, Lc 79.4 |
| success on surface | Status labels | 4.5:1 and Lc 60 | 9.85:1, Lc 92.3 | 12.30:1, Lc 79.0 |
| success on well | Status labels | 4.5:1 and Lc 60 | 7.99:1, Lc 78.4 | 12.95:1, Lc 79.4 |
| warning on page | Status labels | 4.5:1 and Lc 60 | 9.55:1, Lc 87.7 | 13.86:1, Lc 83.6 |
| warning on surface | Status labels | 4.5:1 and Lc 60 | 10.45:1, Lc 93.8 | 13.16:1, Lc 83.2 |
| warning on well | Status labels | 4.5:1 and Lc 60 | 8.48:1, Lc 79.9 | 13.86:1, Lc 83.6 |
| info on page | Status labels | 4.5:1 and Lc 60 | 9.07:1, Lc 86.4 | 12.33:1, Lc 76.6 |
| info on surface | Status labels | 4.5:1 and Lc 60 | 9.92:1, Lc 92.5 | 11.71:1, Lc 76.1 |
| info on well | Status labels | 4.5:1 and Lc 60 | 8.05:1, Lc 78.6 | 12.33:1, Lc 76.6 |
| on-action on action | Default Button label | 4.5:1 and Lc 60 | 9.92:1, Lc 96.7 | 12.33:1, Lc 77.2 |
| on-action on action-hover | Default Button label | 4.5:1 and Lc 60 | 13.63:1, Lc 103.0 | 15.03:1, Lc 88.6 |
| on-action on action-pressed | Default Button label | 4.5:1 and Lc 60 | 16.97:1, Lc 106.1 | 17.14:1, Lc 97.0 |
| on-danger on danger | Destructive Button label | 4.5:1 and Lc 60 | 10.97:1, Lc 97.2 | 13.38:1, Lc 81.7 |
| on-danger on danger-hover | Destructive Button label | 4.5:1 and Lc 60 | 14.48:1, Lc 102.8 | 16.30:1, Lc 93.7 |
| on-danger on danger-pressed | Destructive Button label | 4.5:1 and Lc 60 | 17.49:1, Lc 105.8 | 18.07:1, Lc 100.5 |
| control-edge on page | Field edge | 3:1 | 5.60:1 | 5.39:1 |
| control-edge on surface | Field edge | 3:1 | 6.12:1 | 5.12:1 |
| control-edge on field | Field edge | 3:1 | 6.12:1 | 5.39:1 |
| control-edge on well | Field edge | 3:1 | 4.97:1 | 5.39:1 |
| focus on page | Focus outline | 3:1 | 16.91:1 | 17.81:1 |
| focus on surface | Focus outline | 3:1 | 18.49:1 | 16.91:1 |
| focus on well | Focus outline | 3:1 | 15.01:1 | 17.81:1 |
| focus on field | Focus outline | 3:1 | 18.49:1 | 17.81:1 |
| focus on raised | Focus outline | 3:1 | 18.49:1 | 16.91:1 |
| focus on selected | Focus outline | 3:1 | 17.31:1 | 12.46:1 |
| focus on surface-hover | Focus outline | 3:1 | 13.53:1 | 14.49:1 |
| focus on danger-wash | Focus outline | 3:1 | 17.16:1 | 15.99:1 |
| danger on page | Invalid field edge | 3:1 | 10.03:1 | 13.38:1 |
| danger on surface | Invalid field edge | 3:1 | 10.97:1 | 12.70:1 |
| danger on field | Invalid field edge | 3:1 | 10.97:1 | 13.38:1 |
| selected-edge on selected | Selection marker | 3:1 | 9.29:1 | 8.63:1 |
| selected-edge on surface | Selection marker | 3:1 | 9.92:1 | 11.71:1 |
| accent on page | Pulse dot and arrival edge | 3:1 | 7.46:1 | 6.77:1 |
| accent on surface | Pulse dot and arrival edge | 3:1 | 8.16:1 | 6.43:1 |

| State step | Needs | Light | Dark |
| --- | --- | --- | --- |
| action to action-hover | OKLab 0.02 | 0.082 | 0.074 |
| action-hover to action-pressed | OKLab 0.02 | 0.072 | 0.055 |
| danger to danger-hover | OKLab 0.02 | 0.085 | 0.068 |
| danger-hover to danger-pressed | OKLab 0.02 | 0.076 | 0.037 |
| surface to surface-hover | OKLab 0.02 | 0.105 | 0.064 |
| surface-hover to surface-pressed | OKLab 0.02 | 0.041 | 0.053 |
| well to surface-hover | OKLab 0.02 | 0.034 | 0.096 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

### Typography

Archivo, system-ui, sans-serif: body 13/20px at 400; labels and buttons 13/16px at 500 with 87.5% width; card title 15/20px at 600; page title 24/28px at 600 with 87.5% width. Field values 16/24px at 400 and normal width. JetBrains Mono, ui-monospace, monospace for every number, identifier, hash and timestamp, with tabular figures; metadata 12/16px in JetBrains Mono. KPI values 32/36px in JetBrains Mono at 500. Licenses: Archivo and JetBrains Mono, SIL Open Font License 1.1. Do not set labels in uppercase mono. Hover, selected and current states change color only, never weight, so nothing reflows.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 32 / 36 / 44px |
| Minimum hit area | 40px for every control and 44px for standalone icon actions; smaller controls extend theirs with a pseudo-element, never overlapping |
| Control horizontal padding | 10 / 12 / 16px |
| Control / Card / Dialog radius | 2 / 4 / 6px |
| InputGroup inner action radius | 0px (the 4px inset exceeds the 2px outer radius) |
| Card padding / row gap | 12 / 8px |
| Table row height | 30px, uniform |
| Dialog widths | 384 / 560 / 720px |
| Dialog header, body, footer padding | 16px each |
| Spacing steps | 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64px; 20 and 40px are this system's additions to the shared scale |
| State duration | 100ms |
| Dialog enter / exit | 200ms / 150ms; opacity alone; centered |
| Easing by role | enter cubic-bezier(0.23, 1, 0.32, 1); exit cubic-bezier(0.55, 0.055, 0.675, 0.19); move cubic-bezier(0.645, 0.045, 0.355, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | Opted out: Console is a dense, high-frequency tool, so Buttons show the pressed fill and never scale |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)`, authored, around none: hover only changes fills, which use the plain `hover:` variant |
| Copy confirmation | 150ms: the check enters with opacity and a scale from 0.97 on the enter curve while the copy icon leaves on the exit curve |
| Arrival edge | A 3px Pulse edge on rows that arrive after load; its border color fades to transparent over 1200ms on the color and border curve |
| Pending arc rotation | 600ms per turn at constant speed |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** a 2px-cornered rectangle with a 1px reserved edge and a label at 87.5% width. Default uses the action, action-hover and action-pressed roles. One default button per view; everything else is secondary, outline or ghost. In dark mode hover and press get lighter; in light mode, darker. The pressed fill appears on pointer down and on keyboard activation, with no scale. Hover changes the fill only. With an icon, the icon side has 2px less padding than the text side, so the label looks centered. Icons are 16px with 1.75 strokes and square caps. No glow or gradient.
- **Input:** a field darker than its panel in dark mode, with a 1px control edge and 2px corners. The mono variant is for identifiers and numbers. Placeholder uses muted. The hint line below is reserved, so an error replaces it without moving the field. An error always shows a danger edge, an icon and its message together.
- **InputGroup:** a muted mono prefix, the editable value and a trailing Copy action as a ghost button with a 4px inset and square corners, in one shell. Typical use: an API key or connection string. The prefix is never part of the value. On Copy the icon swaps to a check, as the geometry table describes. Both icons are always rendered, so the button never changes size. The check stays for 1.5 seconds.
- **Card:** a 4px panel with a 1px line edge and no shadow in either mode; depth comes from surface steps and lines. The header holds the title and the time range in words, for example Last 24 hours. The value is set in JetBrains Mono with tabular figures; the change line below is muted unless it reports a status. Missing data reads No data, never 0.
- **Dialog:** a 6px panel on the raised role with a 1px line edge: title and close on one row, description below, scrolling body and ruled footer. Cancel is a ghost button set apart from the action, and a destructive action never sits next to another filled button. A destructive confirmation asks for the object's name before its action enables. It fades in over 200ms on the enter curve and out over 150ms on the exit curve, with no movement, so its text is readable from the first frame. The scrim fades on the same durations and curves. Opened from the keyboard, it appears and closes at once. Scrim rgba(0,0,0,0.60) in both modes; shadow 0 1px 2px rgba(11,13,14,0.08), 0 6px 12px -2px rgba(11,13,14,0.10), 0 18px 40px -8px rgba(11,13,14,0.24) light / 0 20px 48px -8px rgba(0,0,0,0.70) dark.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The run table: uniform 30px rows; numbers right-aligned in JetBrains Mono with tabular figures; a failed row tinted with danger-wash across its whole width, with a 3px danger edge and a Failed label; and a Pulse dot beside the word Live on streaming rows. The dot is still. A row that arrives after the page has loaded gets the arrival edge from the geometry table; rows present at load get none, and new rows appear in place without sliding. The edge and chart hatching are decorative and never catch clicks. Arrow-key movement through rows is instant. A 1h, 24h, 7d and 30d control sits above every table and chart. Tables are outside the five components; build this composition in the lab from Card and native table markup.

## Proving screen and flow

Live pipelines → change the range from 24h to 1h → move through rows with the arrow keys → open the failed crm_contacts row → Reconnect source in a Dialog with an InputGroup for the token → submit → busy → the row returns to Healthy and states when it recovered, while new rows keep arriving with their arrival edge. Include no pipelines, no filter matches, a failed reconnect that keeps the entered value, and a 60-character pipeline name that truncates with an ellipsis character while its accessible name stays whole. The empty list takes the size of a filled one, so adding the first pipeline does not shift the layout.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

- Color used as decoration, such as an Ice-tinted card to draw attention.
- Padding added at the cost of rows.
- Missing hours drawn as zero.
- Actions that appear only on hover.
- Neon glows and gradients on black.
- Uppercase monospace labels.
- An animated command palette, blinking live dots, or rows that slide in.
- Brand-colored focus outlines.

## Authored gaps and acceptance

Authored here, not shown by the references:

- The light theme.
- Control heights that fit 16px field text, with hit areas extended to 40px.
- InputGroup and Dialog anatomy, and the scrim and shadow values.
- The arrival edge, the Copy confirmation and the proving flow, including keyboard behavior; the screenshots show dense dark tables, logs and charts, but no editing flow.

Additions to the shared rules:

- Press scale: opted out, as the shared rule allows for dense, high-frequency screens.
- Two timed changes beyond the state and Dialog durations, both on the role curves: the 150ms Copy confirmation and the 1200ms arrival edge.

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
