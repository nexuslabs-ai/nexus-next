# Hi-vis — design-system recipe

Status: **authored proposal; not implemented or visually accepted**.
Prepared 12 December 2026. This recipe includes its component rules and acceptance
requirements. All exact values below are local proposals, not source CSS.

## Purpose and reference lock

Developer and infrastructure tools where people move between production, staging and development. Make the current environment and the main action impossible to miss.

Use aluminum grays, square containers, round pills only for states, Instrument Sans at 92% width for sign-like labels and DM Mono for data. Orange marks production and nothing else: the exact brand orange fills the production band, which carries an ink label tag. Actions are ink, so the band stays the only orange on screen. Cobalt marks links, selection and staging. Default to light; dark is a complete alternative. Motion is mechanical and decisive, like a shutter: fast out of the gate with no drift, and safety signals such as the environment band never fade.

- Refero: none. Refero was not available when this direction was researched.
- Mobbin: [WorkOS API keys with environment](https://mobbin.com/screens/b940f15e-51bd-487e-832e-4adf74259f1b), [Vercel deployments](https://mobbin.com/screens/b95a75d7-02f8-4b45-9147-b8251441ca75), [ElevenLabs API request log](https://mobbin.com/screens/849a13c1-9f79-4ce4-8521-8dbfe75cf269), [Laravel Cloud new database cluster](https://mobbin.com/screens/0e0c2cde-be0f-4e0e-9308-b50978f67c44).

The Mobbin screenshots supply product structure only. This recipe is the visual
reference: its colors, type, geometry and motion are authored here, not taken from
the screenshots. Source links above are the reference record for this recipe.

## Decision ledger

| Decision | Evidence | Adaptation and role |
| --- | --- | --- |
| Environment always visible | WorkOS screenshot | A full-width band on every screen: production in brand orange with an ink label tag, staging in cobalt, development in gray |
| Dense rows without wide tables | Vercel screenshot | Two-line rows that stack identifier, environment and status; outside the five components, built in the lab |
| Filters added one facet at a time | ElevenLabs screenshot | Filter values as round pills, because a pill always holds a state or value |
| Presets with a one-line spec | Laravel Cloud screenshot | Dialog bodies offer preset choices, each with a spec line |
| Orange only means production | Authoring contrast check | No text passes on #FF5B1A (black is APCA Lc 47.2, white is 3.10:1 WCAG), and orange already marks production. Actions are ink; the band carries an ink label tag |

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
| muted | #454B52 | #DADDE1 |
| line | #DADDE1 | #454B52 |
| control-edge | #747C85 | #979EA6 |
| action | #1F2327 | #ECEEF0 |
| on-action | #FFFFFF | #121518 |
| action-hover | #30353A | #DADDE1 |
| action-pressed | #454B52 | #BEC3C9 |
| link | #1A28DB | #C7D8FF |
| focus | #1F2327 | #F6F7F8 |
| danger | #850000 | #FFC9C0 |
| on-danger | #FFFFFF | #121518 |
| danger-hover | #5B0000 | #FFE5E1 |
| danger-pressed | #3E0000 | #FFF4F2 |
| danger-wash | #FFF4F2 | #3E0000 |
| success | #006647 | #ABE8CC |
| success-wash | #EEFAF4 | #002315 |
| warning | #5B3800 | #FFD60A |
| warning-wash | #F9F7EC | #2C1500 |

Local roles, used only by this system. List each in the system's `GAPS.md` as a
name that is not an existing nxds name.

| Role | Light | Dark | Use |
| --- | --- | --- | --- |
| raised | #FFFFFF | #1F2327 | Dialog panels. In dark mode it equals surface and is separated by line and shadow. |
| selected | #F3F7FF | #05075B | Selected rows and items. |
| selected-edge | #2747F5 | #A3BEFF | The 3px marker on a selected row, so selection never relies on a tint alone. |
| line-subtle | #ECEEF0 | #30353A | Divided rows inside a Card. |
| info | #1A28DB | #C7D8FF | Informational text and icons in Card rows and banners. |
| info-wash | #F3F7FF | #05075B | Informational banners. |
| env-production-bg | #FF5B1A | #FF5B1A | The production band: the exact brand orange. No text sits directly on it. |
| env-production-label | #121518 | #121518 | The label tag on the production band. |
| env-production-text | #FFFFFF | #FFFFFF | Text in the production label tag, and the focus outline of any control on the production band. |
| env-staging-bg | #2747F5 | #2747F5 | The staging band. |
| env-staging-text | #FFFFFF | #FFFFFF | Text on the staging band, and its focus outline. |
| env-dev-bg | #DADDE1 | #454B52 | The development band. Deliberately quiet. |
| env-dev-text | #1F2327 | #F6F7F8 | Text on the development band, and its focus outline. |

The brand color is #FF5B1A (Signal orange). It appears exactly as the production band. The other colors come from fixed neutral, accent and status ramps
built in OKLCH.

Contrast pairs: every pair the five components paint, measured on the hex values above with WCAG 2
and APCA 0.0.98G. Text needs 4.5:1 and its APCA tier (Lc 75 for body text, Lc 60
for labels); edges, focus outlines and markers need 3:1. All 53 text pairs and
20 edges pass in both modes, and every state step is at least 0.02 apart in OKLab.
`pnpm -F ./systems/hivis check` must re-measure them once the system exists.

| Pair | Use | Needs | Light | Dark |
| --- | --- | --- | --- | --- |
| text on page | Body text | 4.5:1 and Lc 75 | 14.74:1, Lc 97.9 | 17.08:1, Lc 101.7 |
| text on surface | Body text | 4.5:1 and Lc 75 | 15.81:1, Lc 102.8 | 14.74:1, Lc 100.0 |
| text on well | Body text | 4.5:1 and Lc 75 | 13.60:1, Lc 92.5 | 17.08:1, Lc 101.7 |
| text on field | Body text | 4.5:1 and Lc 75 | 15.81:1, Lc 102.8 | 17.08:1, Lc 101.7 |
| text on raised | Body text | 4.5:1 and Lc 75 | 15.81:1, Lc 102.8 | 14.74:1, Lc 100.0 |
| muted on page | Descriptions and hints | 4.5:1 and Lc 75 | 8.22:1, Lc 85.3 | 13.45:1, Lc 85.0 |
| muted on surface | Descriptions and hints | 4.5:1 and Lc 75 | 8.82:1, Lc 90.2 | 11.60:1, Lc 83.3 |
| muted on well | Descriptions and hints | 4.5:1 and Lc 75 | 7.58:1, Lc 79.9 | 13.45:1, Lc 85.0 |
| muted on field | Descriptions and hints | 4.5:1 and Lc 75 | 8.82:1, Lc 90.2 | 13.45:1, Lc 85.0 |
| muted on raised | Descriptions and hints | 4.5:1 and Lc 75 | 8.82:1, Lc 90.2 | 11.60:1, Lc 83.3 |
| link on page | Links | 4.5:1 and Lc 75 | 8.26:1, Lc 83.6 | 12.82:1, Lc 82.0 |
| link on surface | Links | 4.5:1 and Lc 75 | 8.86:1, Lc 88.5 | 11.07:1, Lc 80.3 |
| link on well | Links | 4.5:1 and Lc 75 | 7.62:1, Lc 78.2 | 12.82:1, Lc 82.0 |
| link on field | Links | 4.5:1 and Lc 75 | 8.86:1, Lc 88.5 | 12.82:1, Lc 82.0 |
| link on raised | Links | 4.5:1 and Lc 75 | 8.86:1, Lc 88.5 | 11.07:1, Lc 80.3 |
| danger on page | Error messages | 4.5:1 and Lc 75 | 9.80:1, Lc 87.1 | 12.54:1, Lc 80.6 |
| danger on surface | Error messages | 4.5:1 and Lc 75 | 10.51:1, Lc 91.9 | 10.82:1, Lc 78.9 |
| danger on well | Error messages | 4.5:1 and Lc 75 | 9.04:1, Lc 81.7 | 12.54:1, Lc 80.6 |
| danger on field | Error messages | 4.5:1 and Lc 75 | 10.51:1, Lc 91.9 | 12.54:1, Lc 80.6 |
| danger on raised | Error messages | 4.5:1 and Lc 75 | 10.51:1, Lc 91.9 | 10.82:1, Lc 78.9 |
| text on surface-hover | Rows and controls in that state | 4.5:1 and Lc 60 | 12.65:1, Lc 87.9 | 11.54:1, Lc 96.3 |
| text on surface-pressed | Rows and controls in that state | 4.5:1 and Lc 60 | 11.60:1, Lc 82.6 | 8.22:1, Lc 89.3 |
| text on selected | Rows and controls in that state | 4.5:1 and Lc 60 | 14.73:1, Lc 97.8 | 16.48:1, Lc 100.6 |
| muted on surface-hover | Rows and controls in that state | 4.5:1 and Lc 60 | 7.05:1, Lc 75.3 | 9.09:1, Lc 79.6 |
| muted on surface-pressed | Rows and controls in that state | 4.5:1 and Lc 60 | 6.47:1, Lc 70.0 | 6.47:1, Lc 72.6 |
| muted on selected | Rows and controls in that state | 4.5:1 and Lc 60 | 8.21:1, Lc 85.3 | 12.97:1, Lc 83.9 |
| text on danger-wash | Banner text | 4.5:1 and Lc 75 | 14.66:1, Lc 97.6 | 16.25:1, Lc 100.3 |
| text on success-wash | Banner text | 4.5:1 and Lc 75 | 14.77:1, Lc 98.0 | 15.65:1, Lc 100.6 |
| text on warning-wash | Banner text | 4.5:1 and Lc 75 | 14.72:1, Lc 97.8 | 16.12:1, Lc 100.9 |
| text on info-wash | Banner text | 4.5:1 and Lc 75 | 14.73:1, Lc 97.8 | 16.48:1, Lc 100.6 |
| muted on danger-wash | Placeholder in an invalid field | 4.5:1 and Lc 60 | 8.18:1, Lc 85.0 | 12.79:1, Lc 83.6 |
| danger on danger-wash | Status label on its wash | 4.5:1 and Lc 60 | 9.75:1, Lc 86.7 | 11.93:1, Lc 79.2 |
| success on success-wash | Status label on its wash | 4.5:1 and Lc 60 | 6.56:1, Lc 79.0 | 12.10:1, Lc 82.8 |
| warning on warning-wash | Status label on its wash | 4.5:1 and Lc 60 | 9.72:1, Lc 89.0 | 12.25:1, Lc 82.3 |
| info on info-wash | Status label on its wash | 4.5:1 and Lc 60 | 8.25:1, Lc 83.6 | 12.37:1, Lc 80.8 |
| success on page | Status labels | 4.5:1 and Lc 60 | 6.54:1, Lc 78.9 | 13.21:1, Lc 84.0 |
| success on surface | Status labels | 4.5:1 and Lc 60 | 7.02:1, Lc 83.8 | 11.41:1, Lc 82.3 |
| success on well | Status labels | 4.5:1 and Lc 60 | 6.04:1, Lc 73.5 | 13.21:1, Lc 84.0 |
| warning on page | Status labels | 4.5:1 and Lc 60 | 9.74:1, Lc 89.1 | 12.98:1, Lc 83.0 |
| warning on surface | Status labels | 4.5:1 and Lc 60 | 10.45:1, Lc 94.0 | 11.20:1, Lc 81.3 |
| warning on well | Status labels | 4.5:1 and Lc 60 | 8.98:1, Lc 83.7 | 12.98:1, Lc 83.0 |
| info on page | Status labels | 4.5:1 and Lc 60 | 8.26:1, Lc 83.6 | 12.82:1, Lc 82.0 |
| info on surface | Status labels | 4.5:1 and Lc 60 | 8.86:1, Lc 88.5 | 11.07:1, Lc 80.3 |
| info on well | Status labels | 4.5:1 and Lc 60 | 7.62:1, Lc 78.2 | 12.82:1, Lc 82.0 |
| on-action on action | Default Button label | 4.5:1 and Lc 60 | 15.81:1, Lc 105.4 | 15.75:1, Lc 94.7 |
| on-action on action-hover | Default Button label | 4.5:1 and Lc 60 | 12.38:1, Lc 101.6 | 13.45:1, Lc 84.8 |
| on-action on action-pressed | Default Button label | 4.5:1 and Lc 60 | 8.82:1, Lc 94.6 | 10.33:1, Lc 70.1 |
| on-danger on danger | Destructive Button label | 4.5:1 and Lc 60 | 10.51:1, Lc 96.2 | 12.54:1, Lc 80.8 |
| on-danger on danger-hover | Destructive Button label | 4.5:1 and Lc 60 | 14.53:1, Lc 102.8 | 15.31:1, Lc 92.9 |
| on-danger on danger-pressed | Destructive Button label | 4.5:1 and Lc 60 | 17.43:1, Lc 105.7 | 16.99:1, Lc 99.8 |
| env-production-text on env-production-label | Production label | 4.5:1 and Lc 60 | 18.32:1, Lc 107.1 | 18.32:1, Lc 107.1 |
| env-staging-text on env-staging-bg | Staging band text | 4.5:1 and Lc 60 | 6.35:1, Lc 85.6 | 6.35:1, Lc 85.6 |
| env-dev-text on env-dev-bg | Development band text | 4.5:1 and Lc 60 | 11.60:1, Lc 82.6 | 8.22:1, Lc 89.3 |
| control-edge on page | Field edge | 3:1 | 3.94:1 | 6.77:1 |
| control-edge on surface | Field edge | 3:1 | 4.23:1 | 5.84:1 |
| control-edge on field | Field edge | 3:1 | 4.23:1 | 6.77:1 |
| control-edge on well | Field edge | 3:1 | 3.64:1 | 6.77:1 |
| focus on page | Focus outline | 3:1 | 14.74:1 | 17.08:1 |
| focus on surface | Focus outline | 3:1 | 15.81:1 | 14.74:1 |
| focus on well | Focus outline | 3:1 | 13.60:1 | 17.08:1 |
| focus on field | Focus outline | 3:1 | 15.81:1 | 17.08:1 |
| focus on raised | Focus outline | 3:1 | 15.81:1 | 14.74:1 |
| focus on selected | Focus outline | 3:1 | 14.73:1 | 16.48:1 |
| focus on surface-hover | Focus outline | 3:1 | 12.65:1 | 11.54:1 |
| focus on danger-wash | Focus outline | 3:1 | 14.66:1 | 16.25:1 |
| danger on page | Invalid field edge | 3:1 | 9.80:1 | 12.54:1 |
| danger on surface | Invalid field edge | 3:1 | 10.51:1 | 10.82:1 |
| danger on field | Invalid field edge | 3:1 | 10.51:1 | 12.54:1 |
| selected-edge on selected | Selection marker | 3:1 | 5.92:1 | 9.57:1 |
| selected-edge on surface | Selection marker | 3:1 | 6.35:1 | 8.56:1 |
| env-production-text on env-production-bg | Focus outline on the production band | 3:1 | 3.10:1 | 3.10:1 |
| env-staging-text on env-staging-bg | Focus outline on the staging band | 3:1 | 6.35:1 | 6.35:1 |
| env-dev-text on env-dev-bg | Focus outline on the development band | 3:1 | 11.60:1 | 8.22:1 |

| State step | Needs | Light | Dark |
| --- | --- | --- | --- |
| action to action-hover | OKLab 0.02 | 0.072 | 0.052 |
| action-hover to action-pressed | OKLab 0.02 | 0.084 | 0.081 |
| danger to danger-hover | OKLab 0.02 | 0.099 | 0.070 |
| danger-hover to danger-pressed | OKLab 0.02 | 0.073 | 0.037 |
| surface to surface-hover | OKLab 0.02 | 0.076 | 0.072 |
| surface-hover to surface-pressed | OKLab 0.02 | 0.028 | 0.084 |
| well to surface-hover | OKLab 0.02 | 0.024 | 0.132 |

These colors require pair-by-pair contrast verification before implementation is
accepted. Thin structural dividers are not substitutes for control-edge or focus.

### Typography

Instrument Sans, system-ui, sans-serif: body 14/20px at 400; labels and buttons 13/16px at 600 with 92% width; card title 16/22px at 600 with 92% width; page title 26/30px at 700 with 92% width. Field values 16/24px at 400 and normal width. Metadata 13/16px at 400. KPI values 36/40px at 700 with 92% width. DM Mono, ui-monospace, monospace for identifiers and numeric columns, with tabular figures. Licenses: Instrument Sans and DM Mono, SIL Open Font License 1.1. Hover, selected and current states change color only, never weight, so nothing reflows.

Fonts are choices, not delivered assets. Bundle licensed files locally in the new
system, verify glyph coverage and inspect fallback layout. Preserve the explicit
text-size preference. Content must grow rather than clip.

### Geometry and motion

| Property | Value |
| --- | --- |
| Control heights | 32 / 36 / 44px |
| Minimum hit area | 40px for every control and 44px for standalone icon actions; smaller controls extend theirs with a pseudo-element, never overlapping |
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
| Dialog enter / exit | 220ms / 160ms; opacity with a 4px downward translation, reversed on exit; centered |
| Easing by role | enter cubic-bezier(0.19, 1, 0.22, 1); exit cubic-bezier(0.895, 0.03, 0.685, 0.22); move cubic-bezier(0.77, 0, 0.175, 1); color and border `ease`, cubic-bezier(0.25, 0.1, 0.25, 1) |
| Press scale | 0.96 under a pointer press, 150ms on the enter curve, released over 150ms on the same curve; no opt-out |
| Hover-only effects | `@media (hover: hover) and (pointer: fine)`, authored, around none: hover only changes fills, which use the plain `hover:` variant |
| Pending arc rotation | 700ms per turn at constant speed |
| Environment band change | 0ms |

Use the spacing scale and preference rules below. A label wrapping to two lines
increases height. Small controls do not justify small editable text. Provide
at least 44px hit areas for standalone compact icon actions without overlap.

## Five component recipes

- **Button:** square corners and 600-weight labels at 92% width. Default uses the action, action-hover and action-pressed roles: ink with white text in light mode, pale gray with ink text in dark mode. In light mode hover and press get lighter; in dark mode, darker toward the page. One default button per region. Secondary and outline use aluminum; ghost is transparent. Under a pointer press it scales as the press-scale row describes; keyboard activation shows the pressed fill at once. Hover changes the fill only. With an icon, the icon side has 2px less padding than the text side. No rounding, glow or orange.
- **Input:** a square field with a 1px control edge and a 2px text-color focus outline, a 600-weight label above and a hint below. An error shows a danger edge, an icon and its message together, in the hint's reserved line. In production, a destructive input such as type-to-confirm names the environment in its label, and the action it guards enables the moment the typed name matches, with no transition.
- **InputGroup:** an environment or scheme prefix, the editable value and a named trailing action such as Copy, all square. Used for keys and connection strings; the prefix shows which environment the value belongs to. Copy changes its label to Copied for 1.5 seconds without animating, because text labels don't animate; the button reserves the width of the longer word, so nothing shifts.
- **Card:** a square panel with a 1px line edge, no shadow and a title row over a strong rule. Status inside a card is always a round pill. A card is never rounded.
- **Dialog:** a square panel on the raised role with a short hard shadow. The title names the environment when it matters, for example Delete orders_cdc from production?, and the destructive button repeats it, set apart from Cancel. It moves 4px down into place while fading in over 220ms on the enter curve, like a sign hung on a hook, and reverses that over 160ms on the exit curve. The scrim fades on the same durations and curves. Scrim rgba(18,21,24,0.50) light / rgba(0,0,0,0.64) dark; shadow 0 16px 0 -8px rgba(18,21,24,0.10), 0 20px 44px -10px rgba(18,21,24,0.32) light / 0 20px 48px -10px rgba(0,0,0,0.70) dark.

All Button and Input variants, sizes, focus, invalid, pending and disabled
treatments are defined by the component rules below plus these values. Use the explicit
mapping rather than inventing a visually unrelated variant.

## Signature composition

The environment band: a 28px full-width band at the top of every screen. Production is the exact brand orange with an ink label tag reading Production and a short sentence inside the tag; staging is cobalt with white text; development is gray. Switching environment changes the band before anything else, instantly and with no crossfade, so it never shows a blend of two environments, even for one frame. No text sits directly on the orange. A control on the band takes the band's text role as its focus outline: env-production-text on orange, env-staging-text on cobalt and env-dev-text on gray.

## Proving screen and flow

Production pipelines → select orders_cdc → Delete in a Dialog that asks for the pipeline name → the destructive button stays disabled until the name matches → submit → busy → a confirmation line in the list. Repeat in staging to show the band and labels change. Include no pipelines, a name mismatch, a failed delete that keeps the typed value, and a long pipeline name. The empty list takes the size of a filled one.

Use the same fixture data across light/dark and width comparisons. This is a
proposed implementation exercise, not a flow observed end-to-end in either tool.
At narrow widths use the stacking and navigation rules below unless
this recipe specifies a more specific threshold.

## Rejects

- Orange anywhere except the production band.
- Two default buttons side by side.
- Rounded cards or square status badges.
- Orange text, or warnings shown in orange.
- Hedging copy.
- A crossfading environment band.
- Dialogs that enter slowly or drift.
- Brand-colored focus outlines.

## Authored gaps and acceptance

Authored here, not shown by the references:

- The dark theme.
- The production label tag and the band focus outlines.
- InputGroup and Dialog anatomy, and the shadow and scrim values.
- The proving flow; the screenshots show environment selectors, deploy lists and filters, but no destructive flow.

Additions to the shared rules:

- Environment band roles, each with a text role that doubles as the focus outline on that band.
- Actions are ink rather than a brand color, so orange keeps one meaning.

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
