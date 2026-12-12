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
| Focus | The focus outline color. It defaults to the text color, not a brand color. |

## Typography

List the font families, weights and sizes. Give the text roles and which
component part uses each. Name the license file that covers each font. Fonts
are subset to the characters the system needs and rendered with antialiased
smoothing.

## Fixed values

List every non-color value: radius, spacing, borders, shadows, motion, and
effects. State each exactly. Put the full list in Appendix A.

For motion, state the state-change duration; the Dialog's enter and exit
durations, with the exit 20–30% faster, and whether it enters with a rise of at
most 4px or a scale from 0.97; and a curve for each easing role: ease-out for
entering, ease-in for leaving, ease-in-out for moving on screen and `ease` for
color and border changes. The scrim shares the Dialog's timing. State whether
the system opts out of the 0.96 press scale; opt out only for dense,
high-frequency screens, and then for every Button in the system. State which form
gates hover-only effects: `@media (hover: hover) and (pointer: fine)`, or
Tailwind v4's `hover:` variant, which supplies only `(hover: hover)`.

## Components

One subsection per component, in this order. Use the same sub-headings in each.

- **Variants.** The names the system offers and what each looks like. List the
  variants the source defines, and no others.
- **Sizes.** The names and the exact height, padding and type of each.
- **Parts.** Every part of the anatomy, in reading order, with its look.
- **States.** Rest, hover, pressed, focus, disabled, loading, invalid and any
  other state the component has. State what changes in each, in light and dark.
  Transitions name their properties, never `all`. Focus outlines appear
  instantly, and keyboard-initiated changes never animate.
- **Behavior notes.** Anything the system adds to the shared behavior, such as
  an entry animation. Overlays anchored to a trigger, such as Select, Menu and
  Popover, scale from that trigger; modals stay centered.

## Scope and preferences

State how light and dark are chosen. State which preferences apply (text size,
reduced motion) and what each changes; reduced motion removes the press scale and
all transitions, and nothing transitions while the theme switches. State where
dialogs and other portals render.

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
