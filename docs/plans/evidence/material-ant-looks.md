# Published Material and Ant looks: implementation audit

Inspected live on 9–10 December 2026. These pages do not exist in this local
checkout; evidence comes from their rendered UI and published embedded code.
No implementation was imported into core. Retained evidence:
[Material snapshot](looks/material-published-evidence.json),
[Ant snapshot](looks/ant-published-evidence.json).

## Finding

These examples demonstrate owned themes plus adapted components. They do not
show that unchanged stock components can match a whole design language by
swapping colors alone. The native-palette design.how experiments and exact-brand
looks use different levels of customization.

| Layer           | Material                                                             | Ant                                                                                      |
| --------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Theme           | Owned Material palette, Roboto, six elevation values, tracking       | Owned Ant palette/nav colors, corner scale, 20/22px line heights                         |
| Stock usage     | Label retained                                                       | Sidebar, Button, Badge and Label styled through usage classes                            |
| Edited recipes  | Card, Button variants/tones, Switch, Checkbox, Progress              | DescriptionList grid wrapper/cells, Accordion anatomy, Slider styling                    |
| New structure   | TextField with floating label, fieldset/legend notch and helper text | New bordered-grid wrapper around description rows; no wholesale replacement library      |
| Explicit limits | No ripple; owned palette supersedes brand picker                     | Fixed line heights no longer follow text-size settings; palette/corners supersede picker |

Source pages: [Material look](https://nxds.dev/theming/material-look),
[Ant look](https://nxds.dev/theming/ant-look). Each includes an nxds implementation
and a separate implementation using the actual reference library.

The live Material switch was exercised with click and keyboard Space, then
restored. Ant's Payment accordion opened and closed, then Shipping was restored.
No save, delete or external business actions were used. Dark nxds captures:
[Material](looks/material-live.png), [Ant](looks/ant-live.png).
This is a published-code/rendered-UI audit with limited interaction checks,
not a full pixel-diff, responsiveness, accessibility or parity test.

## Implication for the four direction tests

- A literal brand value assigned to an nxds semantic token remains a token-based
  theme. A native palette test intentionally answers a different question.
- Product composition and signature materials belong to the consumer recipe.
- Recurring typography, compact sizing, decoration opt-outs and nested frames
  justify recipe/API investigation. They do not automatically justify new global
  tokens or default-style changes.
- Missing anatomy can warrant an owned component, as the Material TextField
  illustrates; retain accessible behavior and validate the new structure.
- Freeze the exact-identity contract and supported appearance preferences.
  Palette/radius/line-height ownership can intentionally override generic settings.

The consolidated HTML artifact is the user-facing report. Keep the remaining
control/contrast/text-growth/held-out-brief work explicit before core changes.
