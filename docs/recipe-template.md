# Spec template

Every design system's spec follows this template. An agent reads the spec and
builds the system from it. Give exact values where the system has them. Write a
rule where the system describes behavior in words.

Name the file `systems/<name>/spec/<NAME>.md`. Keep the headings and their order.
Write "None" under a heading that does not apply. Do not leave a heading empty,
except Gaps, which stays empty in the spec.

## Title and references

State the system's name and when the recipe was prepared. Link the references
used to write it; downloaded reference archives are not required. Retain license
notices for reused code and fonts. One paragraph.

## Mapping and boundaries

State which components the system covers and how each source component maps to an
nxds component. Use one row per component.

| Component | Source | Maps to | Notes |
| --- | --- | --- | --- |

List what the source defines that the system does not implement. Say why.

## Colors

State how colors are defined. Pick one form per token group and say which.

- **Exact values.** Give a light and a dark value for each token in Appendix A.
- **Rules.** Write each color as one of these: the brand color itself, a step on
  the brand ladder, the brand color at an opacity, a mix of the brand color and
  another token, a fixed color, or the more readable of two colors on a background.
  Give each rule per mode.

Then state each of these:

| Item | What to state |
| --- | --- |
| Brand colors | The fixed list the system can be built from, with a name and value for each. State the constraints on the list. |
| Brand tint | Whether the brand color tints the grays. If yes, by how much. |
| Fixed colors | Which grays and status colors do not follow the brand color. |
| Accent | Whether the system needs a second color. If yes, name it and give its rules. |
| Dark mode | How the dark brand color relates to the light one. |
| Contrast | The text tiers and floors the system must meet, and the edges and focus outlines it must keep visible. |
| Focus | The focus outline color on each fill it sits on, and the edge pairs that keep it visible. |

## Typography

List the font families, weights and sizes. Give the text roles and which
component part uses each. Name the license file that covers each font. State the
subset's Unicode ranges, and the `-webkit-font-smoothing` and
`-moz-osx-font-smoothing` values with their default.

## Fixed values

List every non-color value: radius, spacing, borders, shadows, motion, and
effects. State each exactly. Put the full list in Appendix A.

For motion, state each value in this table.

| Value | What to state |
| --- | --- |
| State duration | The duration of color and border changes. |
| State-change properties | The properties a state change transitions. Never `all`. |
| Movement properties | The properties movement animates. |
| Easing roles | A curve for entering, leaving, moving on screen, and color and border changes. |
| Dialog enter and exit | Both durations, and how the exit relates to the entrance. |
| Dialog entrance | Opacity alone, or opacity with a translation or a scale, with its size. |
| Scrim | Whether the scrim shares the Dialog's timing. |
| Overlays | The start scale, origin and timing of Select, Menu and Popover. |
| Press feedback | The pressed scale and curve, the variants and inputs it covers, or that the system has none. |
| Keyboard motion | What happens on keyboard-initiated actions, and how the system detects them. |
| Hover-only effects | Which effects need a hover-capable pointer, and the query or variant that gates them. |

## Components

One subsection per component, in this order. Use the same sub-headings in each.

- **Variants.** The names the system offers and what each looks like. List the
  variants the source defines, and no others.
- **Sizes.** The names and the exact height, padding and type of each.
- **Parts.** Every part of the anatomy, in reading order, with its look.
- **States.** Rest, hover, pressed, focus, disabled, loading, invalid and any
  other state the component has. State what changes in each, in light and dark.
  State which changes transition and which appear at once, including focus.
- **Behavior notes.** Anything the system adds to the shared behavior, such as
  an entry animation. For an overlay anchored to a trigger, such as Select, Menu
  or Popover, state where its motion starts.

## Scope and preferences

State how light and dark are chosen. State which preferences apply (text size,
reduced motion, font smoothing), what each changes and its default.

State what happens to transitions while the theme switches. State where dialogs
and other portals render.

## Deliberate adaptations

List each place the system differs from its source on purpose. Give the reason as
one clause.

## Conflicts resolved

List each place the source contradicts itself or its own tokens. Give the value
chosen and the evidence for it.

## Appendix A: fixed values

One table of every exact value the spec gives.

| Token | Light | Dark |
| --- | --- | --- |

Use one row per token. Repeat a value in both columns when it does not change
between modes. Colors given as rules go under Colors, not in this table.

## Gaps

Do not fill this section in the spec. The agent that builds the system lists
every gap it filled in `systems/<name>/GAPS.md`: what the spec lacked, what the
agent chose, and why.
