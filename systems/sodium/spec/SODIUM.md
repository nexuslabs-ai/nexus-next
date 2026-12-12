# Sodium spec

## Title and references

Sodium was prepared on 10 December 2026 from source inspection and restated on
this template on 12 December 2026. Exact values come from the live
[theme registry](https://design.how/r/sodium/theme.json), mainly its
`tokens.css` and `styles.css`. Component details come from
[Button](https://design.how/r/sodium/button.json),
[Input](https://design.how/r/sodium/input.json),
[Frame](https://design.how/r/sodium/frame.json),
[Dialog](https://design.how/r/sodium/dialog.json),
[size utilities](https://design.how/r/sodium/utils.json),
[overlay helpers](https://design.how/r/sodium/overlay.json) and
[portal helpers](https://design.how/r/sodium/portal.json). The downloaded
reference snapshots were removed on 12 December 2026. This spec is maintained in
their place, and the links record its origin. Upstream is MIT licensed,
copyright 2026 Arlan Marat. Links into the original Nexus checkout, under
Mapping and boundaries, show the nxds files the mapping was written against.

## Mapping and boundaries

Sodium covers Button, Input (basic and composed), Frame-style Card and ordinary
Dialog, in light and dark. It keeps useful nxds component behavior and
composition and makes the visual recipes replaceable.

| Component | Source | Maps to | Notes |
| --- | --- | --- | --- |
| Button | `ui/button.tsx`, `lib/utils.ts`, the `slab`, `edged`, `quiet` and `slab-fail` utilities in `styles.css`, and the general focus rule in `base.css` | nxds [Button](/Users/temp/code/nexus/packages/react/src/components/button/button.tsx) | Sodium's primary (its default) maps to nxds `default`. Secondary, ghost and destructive map to their namesakes. nxds's 32/40/48px sizes, built-in label styling, `active:scale-[0.96]` and spinner are replaced as one unit. |
| Input | `ui/input.tsx` and the `field-surface` and `field` utilities in `styles.css` | nxds [Input](/Users/temp/code/nexus/packages/react/src/components/input/input.tsx), [InputGroup](/Users/temp/code/nexus/packages/react/src/components/input-group/input-group.tsx) and Field, with the [field size recipes](/Users/temp/code/nexus/packages/react/src/lib/field-size.ts) | Sodium's field wraps a bare text control with optional leading and trailing content and flush action cells. Assess Input, InputGroup and Field together. Do not assume the standalone native Input covers this anatomy. |
| Card | `ui/frame.tsx`, `frame`, `panel`, `panel-head`, `panel-head-actions`, `rule-row` and `rule-col` | nxds [Card](/Users/temp/code/nexus/packages/react/src/components/card/card.tsx) | Sodium uses a Frame, not nxds Card's structure. Treat it as a Card and region composition. The two APIs are not identical. |
| Dialog | `ui/dialog.tsx`, `lib/overlay.ts`, `lib/portal.ts` and the overlay and focus recipes | nxds [Dialog](/Users/temp/code/nexus/packages/react/src/components/dialog/dialog.tsx), with its [shared overlay recipes](/Users/temp/code/nexus/packages/react/src/components/overlay-layout/overlay-layout.ts) | nxds Dialog already supplies root, trigger, close, header, body, footer, title, description and a scrolling body on Radix primitives. The source's alert dialog maps to nxds AlertDialog. |

The source defines these, and Sodium does not implement them:

- **Full Sodium coverage.** Only these four families are covered, so Sodium is
  not labelled complete. `--line-control` and the controls that use it are
  outside them.
- **Input modes.** Password visibility, search with clear and pending, copy and
  inline action modes are behavior and composition, not a recolor of Input. They
  stay uncovered until implemented and tested.
- **Dialog actions.** Async action state, the failure row and typed
  confirmation are compositions beyond the basic nxds Dialog. Typed confirmation
  is separate from the first visual proof.
- **Sodium's own code.** Sodium's components are not installed and nxds's
  behavior libraries are not replaced. The original Nexus project stays
  unchanged.

Variants nxds has and Sodium does not define need an explicit coverage
decision. Do not call them Sodium-complete.

| Keep | Reshape or build |
| --- | --- |
| Component primitives, event semantics and keyboard and focus foundations | Replaceable visual recipes, including internal parts and all states |
| Semantic color roles where meanings match | Authored role values, plus extra bindings where one shared role cannot express two surfaces |
| Typography, spacing, border and motion primitives and class merging | Complete Sodium type and geometry roles, with recipe-aware class conflict handling for any new utilities |
| Current local overrides, as evidence | One look applied centrally instead of overrides repeated on each screen |
| Basic InputGroup and Dialog composition | Exact grouped-field sizing and focus, scoped portals, configurable overlay and close styling |
| Existing behavior and contrast checks | Sodium state and visual cases, plus coverage for any behavior additions |

Foundations map onto nxds roles as below. An existing role means the token name
exists in the nxds
[semantic registry](/Users/temp/code/nexus/packages/core/src/lib/token-registry.ts),
not that its value or every consumer fits. A new binding is a role local to
Sodium, not an nxds API.

| Sodium source | nxds role or facility | Decision |
| --- | --- | --- |
| `--page` | `--nx-color-background` | Supply the exact two-mode values |
| `--panel` | `--nx-color-container`, `--nx-color-popover` | Panel and overlay mappings. See the field fill row. |
| `--text-1` | `--nx-color-foreground`, `container-foreground`, `popover-foreground` | Bind every relevant foreground role explicitly |
| `--text-2` / `--text-3` | `--nx-color-muted-foreground` / `muted-foreground-subtle` | Keep two distinct text levels. Recipes pick the right one. |
| `--text-disabled` / `--well` | `--nx-color-disabled-foreground` / `disabled` | Bind the disabled roles. Inset and code uses of well need explicit surface bindings too. |
| `--line` / `--line-faint` | `--nx-color-border-default` / `border-hairline` | Author the opaque Sodium values, not derived alpha substitutes. Recipes choose placement. |
| `--line-control` | A separate, stronger border role when those controls are covered | Do not collapse it into `border-default`. Outside these four components. |
| `--primary-bg`, `--primary-hover`, `--primary-pressed`, `--primary-text` | `primary-background`, `primary-background-hover`, `primary-background-active`, `primary-foreground` | Existing roles fit. Button must also adopt the edge, material and state recipe. |
| `--primary-edge` | `--nx-color-primary-border` | nxds's default Button border is transparent. The recipe must consume the edge. |
| `--primary-edge-hover`, light, light-hover, ring | No matching Button recipe | New bindings. Do not infer them from elevation or one brand color. |
| Secondary fill states | `secondary-background`, `secondary-background-hover`, `secondary-background-active`, `secondary-foreground` | Existing fill roles fit. Add separate edge, light and halo bindings. |
| Field fill | `control-background` | nxds's bordered Input and Card both read `container`, while Sodium gives fields and panels different surfaces. Route the field to a field role so changing a field does not recolor Cards. A palette swap alone cannot do this. |
| Field hover, focus and invalid halos and edges | Partial control, focus and error tokens | Define distinct field bindings. General focus and field focus differ in color and geometry. |
| `--focus` | `--nx-color-focus-default` | General focus only, not the field-focus edge |
| `--fail`, `--fail-text`, `--fail-tint` | `error-border`, `error-subtle-foreground`, `error-subtle` | Natural mapping. Sodium destructive uses a tint, not nxds's solid destructive fill. |
| `--scrim` | `--nx-color-overlay` | Bind directly, with a way to style Dialog's internally rendered overlay |
| Space scale | Spacing primitives and utilities | Reuse the exact values at Sodium's fixed scale. Do not use a global density change to make 26/32/36px controls. |
| Type roles | Font, size, line-height, weight and tracking primitives | Author complete Sodium roles: uppercase labels, as-written headers and code, sans field values |
| Radius, border, elevation | Primitive scales and local styling | Set square corners, 1px borders and no elevation explicitly. nxds `flat` elevation is not the same as no shadow. |
| Motion | Motion foundations and the explicit reduce-motion preference | Author the exact role durations, curves and pending mark. Do not keep the generic press scale. |
| Scope | The nxds [appearance state](/Users/temp/code/nexus/packages/core/src/lib/appearance-model.ts) and [document-root application](/Users/temp/code/nexus/packages/core/src/lib/appearance-dom.ts) write document-root state. Component CSS variables can be scoped. | Sodium stays active in portalled overlays without overwriting other previews or identities. |

## Colors

Every token group uses **exact values**. Appendix A gives a light and a dark
value for each token, and a `var(...)` alias resolves in the active mode. Use
the authored values directly, with no rounding or palette derivation. The nxds
[derivation](/Users/temp/code/nexus/packages/core/src/lib/derive-theme.ts) may
stay a separate, optional tool. It must not silently derive different values
from the yellow seed.

| Group | Form | What the source says |
| --- | --- | --- |
| Surfaces | Exact values | Page, panel, well, code surface, hover and pressed overlays, selection and scrim |
| Text | Exact values | Primary, secondary, tertiary, disabled and inverse text |
| Lines | Exact values | Faint, regular and control edges, the mark and the dot |
| Accent | Exact values | Sodium yellow. Light: a slab or a wash under ink, never text. Dark: a tint with a yellow line and yellow text. |
| Primary | Exact values | The one action a group leads with |
| Secondary | Exact values | The edged button, a body a hair off white so hover can brighten it |
| Checked | Exact values | A value chosen inside a small control. Light: the yellow slab in small, an ink mark on it, lit from below like the buttons. |
| Field | Exact values | A field and a menu row in the button's light. The secondary's body at rest, lifted toward white under the pointer, white with the gold edge and a pale halo while typed in. No light from below: text sits in a field. |
| Status | Exact values | Green, orange and red, each with a word |
| Data | Exact values | Series for charts, meters and swimlanes. Each fill sits beside its label or a 1px edge. |
| Focus | Exact values | The general focus color and the caret |
| Scrollbar | Exact values | One thin square bar for every scrolling region |

Key roles and the tokens that carry them:

| Role | Token |
| --- | --- |
| Page | `--page` |
| Panel, header and dialog surface | `--panel` |
| Well and disabled surface | `--well` |
| Primary text | `--text-1` |
| Secondary text | `--text-2` |
| Tertiary and placeholder text | `--text-3` |
| Disabled text | `--text-disabled` |
| Structural line | `--line` |
| Faint internal line | `--line-faint` |
| Small-control edge | `--line-control` |
| Primary action fill, text and edge | `--primary-bg`, `--primary-text`, `--primary-edge` |
| Primary hover and pressed fill | `--primary-hover`, `--primary-pressed` |
| Field rest, hover and focus fill | `--field-bg`, `--field-hover`, `--field-focus-bg` |
| Field focus edge | `--field-focus-edge` |
| General focus color | `--focus` |
| Scrim | `--scrim` |

| Item | Sodium |
| --- | --- |
| Brand colors | None. |
| Brand tint | None. |
| Fixed colors | All. The source gives every color as an exact value. |
| Accent | None. The `--accent` group is the same sodium yellow, not a second color. |
| Dark mode | Exact dark values. Light uses the yellow as a slab or a wash under ink, never as text. Dark uses a tint with a yellow line and yellow text. |
| Contrast | The source gives no tiers or floors. Contrast ratios and accessibility claims in upstream comments are not revalidated. Check contrast on the actual composited surfaces. |

## Typography

| Family | Token | Weight | Used for |
| --- | --- | --- | --- |
| Commit Mono | `--font-mono` | `400` | Labels, Button labels, header names and metadata, technical field text |
| Inter Display | `--font-sans` | `400` | Body, descriptions and field values |

Appendix A gives the full fallback stacks. Both faces use weight `400`.
Hierarchy comes from size, color and case.

| Role | Value | Used by |
| --- | --- | --- |
| Label sm | Commit Mono `12px/16px`, tracking `.06em` | Button sm |
| Label | Commit Mono `13px/16px`, tracking `.05em`, uppercase through styling, tabular numbers | Button default |
| Label lg | Commit Mono `14px/20px`, tracking `.04em` | Button lg |
| Header name | Commit Mono `13px/20px`, as written. Not the generic 24px heading role. | Card and Dialog titles |
| Header meta | Commit Mono `12px/16px`, text-2 | Card and Dialog header metadata, Card footer metadata |
| Field value | Inter Display `13px/18px`, `14px/20px`, `15px/24px` for sm, default and lg | Input |
| Technical field value | Commit Mono `12px/16px`, `13px/20px`, `13px/20px` for sm, default and lg. As written, zero tracking. | Technical Input |
| Body | Inter Display `14px/20px` | Dialog body, Card description |

The registry ships `CommitMono-Regular.woff2` and `InterDisplay-Regular.woff2`,
each declared normal, `400`, `font-display: swap`. Both fonts are under the SIL
Open Font License 1.1. `fonts/CommitMono-OFL.txt` covers Commit Mono, and
`fonts/InterDisplay-OFL.txt` covers Inter Display. Keep each font's identity and
license.

## Fixed values

Appendix A holds all 164 foundation declarations and all 69 dark overrides,
including the exact hover and pressed edges, light gradient colors, status
colors, type, motion and geometry. Use it rather than approximating from this
summary. No automatic rounding or nearest-size substitution.

| Decision | Value |
| --- | --- |
| Corners | `--radius: 0px` throughout |
| Structural edges | `--line-width: 1px`, with distinct regular, faint and control-edge colors |
| General control focus | `2px` solid focus color at a `2px` offset. Fields have a separate edge and halo treatment. |
| Control sizes, sm/default/lg | `26px / 32px / 36px` |
| Text-control height | `max(size token, 1lh + 8px)`. Do not replace it with an unconditional fixed height. |
| Region header | `min-height: 38px`, horizontal inset `12px` |
| Region body and footer | `12px` inset. Body gap `12px`, action and footer gap `8px`. |
| Field text insets, sm/default/lg | `7px / 10px / 11px` |
| Spacing values | `2, 4, 6, 8, 12, 16, 20, 24, 32, 40px` |
| Elevation | No blurred or drop elevation shadows, including panels and dialogs. Crisp 1px state halos still use CSS `box-shadow`. |
| Dialog widths, sm/default/lg | Maximum `400 / 480 / 640px`, width `calc(100% - 32px)` |
| Dialog maximum height | `calc(100dvh - 64px)`. The body scrolls, and the header and footer stay visible. |
| Overlay depth | `--z-overlay: 50`. Raised parts use `10` within a component. |
| Button motion | Colors, edge and halo `240ms`, light `320ms`, soft easing. Held `80ms`, ease-out. No press scale. |
| Dialog motion | Opacity in `160ms`, out `120ms`. The modal surface has no anchored-overlay translation. |
| Pending mark | Four `3px` cells with `2px` gaps, `18 × 3px` in all. `800ms`, `steps(4)`. |

## Components

Tokens describe values. Each recipe decides where values apply, which state wins
and how the parts fit together. Shared visual definitions live in the recipes,
and screens supply content, data, layout and callbacks. Token names below are
source tokens, resolved through Appendix A for the active mode. Check keyboard
operation, focus return, loading announcements, disabled activation and field
errors where they apply.

### Button

#### Variants

| Variant | Look |
| --- | --- |
| primary (Sodium's default) | Primary fill, edge and light |
| secondary | Edged body with the secondary light |
| ghost | Transparent edge and muted text |
| destructive | `fail-tint` fill, `fail` edge, `fail-text` label |

#### Sizes

| Size | Minimum height | Horizontal padding | End padding with a trailing SVG | Type |
| --- | --- | --- | --- | --- |
| sm | `26px` | `10px` | `8px` | label-sm |
| default | `32px` | `12px` | `10px` | label |
| lg | `36px` | `16px` | `14px` | label-lg |

Height is `max(token, 1lh + 8px)`. Icon sizes are `26px`, `32px` and `36px`
squares with zero horizontal padding.

#### Parts

- **Box.** Square corners, a 1px edge, no active scale.
- **Icon.** `16px` glyphs, `6px` from the label.
- **Label.** The label role for the size. Do not apply the page's sans font. A
  string label truncates rather than wraps and keeps its complete accessible
  name.
- **Light.** Primary and secondary only. The image is exactly:

  ```css
  radial-gradient(95% 140% at 50% 150%, var(--k), transparent 68%),
  linear-gradient(color-mix(in srgb, var(--k) 45%, transparent), transparent 40%)
  ```

  `--k` is the variant's rest or hover light token, or transparent while held or
  pending.

- **Halo.** `0 0 0 1px <ring token>`, with no blur or offset.
- **Pending mark.** The four-cell mark in Fixed values.

#### States

| Variant / state | Fill | Text | Edge | Additional treatment |
| --- | --- | --- | --- | --- |
| Primary rest | primary-bg | primary-text | primary-edge | Light uses primary-light; transparent 1px halo |
| Primary hover | primary-hover | primary-text | primary-edge-hover | Light becomes primary-light-hover; 1px primary-ring halo |
| Primary held | primary-pressed | primary-text | primary-edge | Light transparent; keep primary-ring halo; 80ms transition |
| Secondary rest | secondary-bg | text-1 | secondary-edge (= line) | secondary-light; transparent 1px halo |
| Secondary hover | secondary-hover | text-1 | secondary-edge-hover | secondary-light-hover; secondary-ring halo |
| Secondary held | secondary-pressed | text-1 | secondary-edge | Light transparent; secondary-ring halo; 80ms |
| Ghost rest | transparent | text-2 | transparent | No light |
| Ghost hover | hover | text-1 | transparent | No light |
| Ghost held | pressed | text-1 | transparent | No light |
| Destructive rest | fail-tint | fail-text | fail | Flat, no light |
| Destructive hover | fail-tint | fail-text | fail | Overlay a uniform gradient of hover over the fill |
| Destructive held | fail-tint | fail-text | fail | Overlay a uniform gradient of pressed over the fill |
| Disabled primary / secondary / destructive | well | text-disabled | line (secondary keeps its rest edge) | No light; primary/secondary halo removed |
| Disabled ghost | transparent | text-disabled | transparent | Remains ghost; do not give it a well fill |
| Keyboard focus | Underlying variant state | Underlying variant state | Underlying variant state | 2px focus outline at 2px offset |
| Pending | Rest variant surface, not disabled paint | Rest variant text | Rest variant edge | Primary/secondary light off; four-cell pending mark; repeated activation blocked; aria-busy |

Background, text, edge and halo transition over `240ms`, and `--k` over
`320ms`, on `cubic-bezier(0.22, 0.8, 0.24, 1)`. Held uses `80ms` and
`cubic-bezier(0.2, 0.8, 0.2, 1)`.

#### Behavior notes

- Reuse native action semantics, icon slots and the aria-busy and loading
  concepts.
- Pending keeps a stable label geometry and name and blocks repeat activation.
  Focus while pending is under Deliberate adaptations.
- Source comments claim the accessible name stays stable while pending. The
  accessibility tree was not measured, so verify it.

### Input

#### Variants

| Variant | Look |
| --- | --- |
| Default | Field value text in Inter Display |
| Technical | Field value text in Commit Mono, as written, zero tracking |

#### Sizes

| Size | Height token | Sans value | Mono value | Text inset | Glyph |
| --- | --- | --- | --- | --- | --- |
| sm | 26px | 13px/18px | 12px/16px | 7px | 14px |
| default | 32px | 14px/20px | 13px/20px | 10px | 16px |
| lg | 36px | 15px/24px | 13px/20px | 11px | 16px |

The field box height is `max(height token, 1lh + 8px)`.

#### Parts

- **Field box.** The visible field: a wrapper around the bare text control.
- **Leading content.** Optional.
- **Text control.** A bare text control. Value text stays as written, not
  uppercase.
- **Trailing content.** Optional.
- **Action cells.** Flush with the field. An action cell reaches the field edge.
  An icon action is `input height token - 2px` wide.

Internal parts sit `8px` apart. Visible labels and helper and error messages
belong to Field composition. These optical rules stay with the Input recipe, not
global spacing tokens:

- Glyph inset: `(control size - glyph size) / 2 - 1px`.
- Pull from the text inset: the glyph inset minus the size's text inset.
- Keycap inset: `(control size - 20px) / 2 - 1px`.

#### States

| State | Fill | Edge | Text / placeholder | Halo / focus |
| --- | --- | --- | --- | --- |
| Rest / filled | field-bg | field-edge (= line) | text-1 / text-3 | Transparent 1px halo; filled has no special surface |
| Hover, editable and not invalid/focused | field-hover | field-edge-hover | text-1 / text-3 | 1px field-ring-hover |
| Focus-within / popup open | field-focus-bg | field-focus-edge | text-1 / text-3 | 1px outer field-ring-focus; no extra generic outline |
| Invalid, not focused | field-bg | fail | text-1 / text-3 | 1px field-ring-fail |
| Invalid and focused | field-focus-bg | fail | text-1 / text-3 | Inset 1px fail plus outer 1px field-ring-fail |
| Disabled | well | line | text-disabled / text-disabled | No halo; no editable hover |
| Read-only | Rest surface when unfocused | Rest edge | Normal value text | No hover lift; still focusable, so focus-within treatment may appear |

Precedence is hover < focus < invalid < invalid+focus < disabled. Hover excludes
read-only, invalid, disabled, focused and popup-open states. Values change over
`240ms` with soft easing. Only invalid focus adds the inset edge (see Conflicts
resolved).

#### Behavior notes

- Reuse native editing, names and labels, validation attributes and InputGroup
  composition where suitable.
- The field edge and halo replace the focus-visible outline. Grouped parts agree
  on size and focus.
- Keep autofill handling. Its final look needs browser verification, because
  upstream and nxds implement it differently.

### Card

#### Variants

| Variant | Look |
| --- | --- |
| frame | Page fill, 1px line border, square, no elevation shadow |
| panel | Panel fill, the same 1px line border, square, no elevation shadow. "Raised" does not mean a drop shadow. |

#### Sizes

None.

#### Parts

| Part | Look | nxds part |
| --- | --- | --- |
| header | Panel fill; 38px minimum; 12px horizontal inset; 12px gap; bottom line | Replace CardHeader's grid and padding recipe, or compose a dedicated region header |
| title | 13px/20px mono, as written, text-1; truncates | CardTitle, with Sodium typography and heading semantics |
| header meta | 12px/16px mono, text-2 | Child composition with an explicit role |
| header actions | 26px ghost/icon-sm; 8px gap; end margin -5px aligns the glyph | CardAction with the source geometry |
| body | 12px inset and gap; optional padding none for edge-to-edge rows | Replace CardContent's padding and keep a clear flush-content option |
| second body | 1px line above | A composition rule, not page-level CSS |
| description | 14px/20px sans, text-2; max 60ch | CardDescription |
| footer | 12px padding; 8px gap; top line; wrapping actions; right aligned | Replace CardFooter's recipe |
| footer meta | 12px/16px mono, text-2, takes leading space | Child composition |
| internal row / column rules | Row uses line-faint; column uses line; omit the last divider | Region composition helpers |

#### States

Frame is not interactive. It has no hover, pressed, loading or disabled state.
Do not invent a whole-card hover. Cover frame and panel, long title and meta
wrapping, empty, populated and overflowing content, and child action states.

#### Behavior notes

- Replace nxds Card's rounded-xl, shadow-sm, container fill, overflow-hidden,
  grid header and 24px part spacing once, in the Card recipe.
- Do not clip children's focus indicators.

### Dialog

#### Variants

| Variant | Look and behavior |
| --- | --- |
| Ordinary dialog | Header X. Escape and the backdrop dismiss when not pending. |
| Alert dialog | No header X by default. The backdrop does not dismiss. Escape can back out. Maps to nxds AlertDialog; role selection is not styling. |

#### Sizes

| Size | Maximum width |
| --- | --- |
| sm | `400px` |
| default | `480px` |
| lg | `640px` |

The width is `calc(100% - 32px)`, which leaves 16px clear at each side. The
maximum height is `calc(100dvh - 64px)`.

#### Parts

- **Scrim.** `rgb(22 21 18 / 0.32)` light, `rgb(0 0 0 / 0.64)` dark, no blur.
- **Panel.** Centered modal. Panel fill, text-1, a square 1px line border, no
  drop shadow and no backdrop blur.
- **Header.** `38px` minimum, `12px` shared inset. Title in Commit Mono
  `13px/20px`, as written. Metadata in `12px/16px` mono, text-2.
- **Close.** A 26px ghost header action with a 16px icon, not an independently
  positioned floating control.
- **Body.** `12px` inset and gap, `14px/20px` sans. It scrolls independently.
  The description is text-2, at most 60ch.
- **Failure row.** Shown when an action rejects. Above the footer, with a
  fail-tint fill, a fail top edge, fail-text, a 12px inset and role=alert.
- **Footer.** `12px` inset, `8px` gaps and a top line. Meta at the start, and at
  most one primary or destructive action at the end. Footer actions default to
  26px.

#### States

| State | Source appearance and behavior | nxds plan |
| --- | --- | --- |
| Closed → open | Fade and scoped Sodium tokens; focus enters dialog | Retain modal primitives and focus contract; replace surface and motion recipes |
| Open ordinary dialog | Header X; Escape/backdrop dismiss when not pending | Retain ordinary dismiss behavior |
| Alert dialog | No header X by default; backdrop does not dismiss; Escape can back out | Reuse separate nxds AlertDialog as appropriate; do not mistake role selection for styling |
| Action pending | aria-busy on content; pending action mark; Cancel/X and dismiss routes blocked | Async action state is an additional composed controller, not part of the basic nxds Dialog |
| Action resolves | Close if the action's close policy says to; return focus | Preserve focus restoration and apply explicit action policy |
| Action rejects | Stay open; failure row above footer | Add a reusable action/error composition; avoid independent page-specific error handling |
| Typed confirmation differs | Action disabled; mismatched character highlighted/underlined in failure colors; explanatory hint | Optional confirmation composition |
| Typed confirmation matches | Action enabled; success hint; polite match announcement | Trim outer whitespace and match case-sensitively, as source does |
| Close/reopen | New confirmation session; previous pending result must not mutate a new session | Behavioral validation requirement, not a visual token |
| Long content | Body scrolls; header, close control and footer remain present | Reuse body-scroll structure, verify sizing/keyboard access |

The surface fades in over `160ms` with the house ease-out and out over `120ms`
with ease-in. It does not scale. The scrim also fades in `160ms` and out
`120ms`. A nested dialog dims its parent with a scrim-colored pseudo-element,
opacity 0 to 1 over `120ms`, rather than stacking another full backdrop. A
focused scrolling body shows the general `2px` focus outline drawn inward, at a
`-2px` offset.

#### Behavior notes

- The source's footer Enter policy is primary, dismiss or none. Destructive
  defaults to dismiss. Typed destructive confirmation needs the action button,
  not Enter in the text field. This is an app interaction policy: select and
  test it explicitly, and do not silently change existing nxds dialogs.
- nxds `DialogContent` creates its portal, overlay and close control
  internally, and its className styles only the content. Sodium needs recipe or
  composition access to those parts and a portal scope. Do not target hidden
  descendants from screen CSS.
- Keep reliable exit presence while adopting the specified motion.

## Scope and preferences

- **Light and dark.** The source scopes base values to `.sodium` or
  `[data-system="sodium"]`. Dark values apply under `data-theme="dark"` on that
  scope or an ancestor. The source does not infer light or dark from the OS.
- **Portals.** One Sodium change updates every covered instance, including
  dialog contents and portalled UI. Dialogs and other portals render through a
  portal scope that keeps Sodium active in them without overwriting other
  previews or identities.
- **Reduced motion.** Under the source's reduced-motion query, the press, light,
  glow, state, overlay, wipe, draw, type and scramble durations become `0ms`.
  The pending animation stops in its own utility, and `--dur-pending` itself
  stays `800ms`. Some motion recipes also honor a forced reduced-motion marker.
  Translate this to the project's explicit preference.
- **Text size.** Text controls are `max(size token, 1lh + 8px)` tall. Content
  and focus indicators stay usable at 390px and 1280px and at 200% text zoom.
  Measure this rather than assume the source formulas guarantee it.

## Deliberate adaptations

Source behavior that differs from nxds is an implementation decision, not a
visual token change.

- **Variant name.** Sodium's primary keeps nxds's `default` name, because
  renaming the prop would only copy Sodium's API.
- **Card root.** Frame's root is a `section` and nxds Card is a `div`. Region
  and section semantics are supported explicitly, because semantics are a
  composition change, not a color mapping.
- **Pending focus.** The source keeps pending Buttons focusable through Base UI,
  while nxds disables a loading Button natively. No change is approved here.
  Stable label geometry and name and blocked repeat activation are required.
  Focus retention must be designed and tested explicitly.
- **Primitives.** Dialog stays on nxds's Radix primitives, not Sodium's Base
  UI, because no migration is implied. Match the required visuals and selected
  behaviors with those primitives. The source's `data-starting-style` and
  `data-ending-style` markers have no direct nxds counterpart.
- **Environment queries.** The source uses hover-device queries, forced-color
  adaptations, reduced-motion queries and pointer-aware portal logic. They are
  not copied silently, because nxds bans handwritten environment queries except
  color scheme. Exact source behavior is not claimed without them. The
  project's browser policy decides each one.
- **Policy outcomes.** `.claude/rules/pilot-scope.md` sets the outcomes: no
  authored OS, pointer or forced-colors queries, reduced motion as an explicit
  app preference, browser-default scrollbars, and a Dialog height of
  `calc(100svh - 64px)` instead of the source's `100dvh`.

## Conflicts resolved

When prose differs from executable styling, the inspected declarations win.

- **Field focus edge.** Some broader prose says focus doubles the edge inward.
  The inspected normal-focus rule does not. Only invalid focus adds the inset
  edge. Evidence: the `field` rule in `styles.css`.
- **Scrim easing.** The scrim's source class uses Tailwind's `ease-out`, not an
  explicit `var(--ease-out)` binding. No value is chosen: verify the compiled
  curve before claiming exact equality.
- **Font loading order.** A nearby comment suggests local fonts first, but the
  source loads the design.how URL before its local `/fonts/sodium/` fallback.
  The hosting order is an implementation choice. Font identity and licenses are
  kept.
- **Exact colors.** The source gives exact light and dark values and says not to
  derive them from one yellow seed. On 12 December 2026 the user reversed this
  for the separate-systems rounds. Exact reference colors are not a goal. Colors
  are generated from one brand color picked from a fixed list, and contrast
  floors win over spec values. `systems/sodium/GAPS.md` records the rules and
  the brand list.

## Appendix A: fixed values

Names below are Sodium source names, not a proposal to add 164 new global nxds tokens. Map reusable meanings to nxds, keep identity-specific bindings in the look recipe, and retain names here for traceability. A `var(...)` alias remains an alias and resolves in the active mode. When no dark override exists, the source inherits the light/base declaration; it is shown explicitly in the dark column for readability.


### Surfaces

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--page` | `#ffffff` | `#141412` |
| `--panel` | `#fafaf7` | `#1c1b19` |
| `--well` | `#f4f3ee` | `#22211e` |
| `--code-surface` | `var(--well)` | `var(--well)` |
| `--hover` | `rgb(22 21 18 / 0.04)` | `rgb(245 243 238 / 0.04)` |
| `--pressed` | `rgb(22 21 18 / 0.08)` | `rgb(245 243 238 / 0.08)` |
| `--selected` | `#fff4bf` | `#3a3107` |
| `--selected-strong` | `#ffec99` | `#4a3f09` |
| `--scrim` | `rgb(22 21 18 / 0.32)` | `rgb(0 0 0 / 0.64)` |

### Text

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--text-1` | `#161512` | `#f5f3ee` |
| `--text-2` | `#55524a` | `#c4c0b6` |
| `--text-3` | `#6b675e` | `#a19c90` |
| `--text-disabled` | `#a8a499` | `#5e5a52` |
| `--text-inverse` | `#ffffff` | `#141412` |

### Lines

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--line-faint` | `#efede6` | `#22211e` |
| `--line` | `#e2dfd5` | `#2c2a25` |
| `--line-control` | `#8a8478` | `#736d61` |
| `--mark` | `#8a8478` | `#736d61` |
| `--dot` | `#dedad0` | `#2a2824` |

### Accent: sodium yellow. Light: a slab or a wash under ink, never text. Dark: a tint with a yellow line and yellow text

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--accent` | `#ffd400` | `#ffd400` |
| `--accent-text` | `#7a5d00` | `#ffd400` |
| `--accent-edge` | `#c9a700` | `#ffd400` |

### Primary: the one action a group leads with

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--primary-bg` | `#ffd400` | `#3a3107` |
| `--primary-text` | `#161512` | `#ffd400` |
| `--primary-edge` | `#d9b400` | `#ffd400` |
| `--primary-hover` | `#ffdf3d` | `#4a3f09` |
| `--primary-edge-hover` | `#f0cf2c` | `#ffd400` |
| `--primary-pressed` | `#ffd400` | `#2e2705` |
| `--primary-light` | `rgb(255 255 255 / 0.55)` | `rgb(255 212 0 / 0.22)` |
| `--primary-light-hover` | `rgb(255 255 255 / 0.85)` | `rgb(255 212 0 / 0.36)` |
| `--primary-ring` | `#fff9df` | `rgb(255 212 0 / 0.1)` |

### Secondary: the edged button, a body a hair off white so hover can brighten it

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--secondary-bg` | `#f8f7f3` | `#181715` |
| `--secondary-hover` | `#fefefd` | `#21201e` |
| `--secondary-pressed` | `#f8f7f3` | `#2a2926` |
| `--secondary-edge` | `var(--line)` | `var(--line)` |
| `--secondary-edge-hover` | `#ecebe5` | `#2c2a25` |
| `--secondary-light` | `rgb(255 255 255 / 0.95)` | `rgb(245 243 238 / 0.06)` |
| `--secondary-light-hover` | `rgb(255 255 255 / 1)` | `rgb(245 243 238 / 0.11)` |
| `--secondary-ring` | `#f4f3ee` | `rgb(245 243 238 / 0.045)` |

### Checked: a value chosen inside a small control. Light: the yellow slab in small, an ink mark on it, lit from below like the buttons

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--check-bg` | `#ffd400` | `#3a3107` |
| `--check-edge` | `#d9b400` | `#ffd400` |
| `--check-mark` | `#161512` | `#ffd400` |
| `--check-off` | `var(--secondary-bg)` | `var(--secondary-bg)` |
| `--check-off-hover` | `#ffffff` | `#21201e` |
| `--check-range` | `var(--accent-text)` | `var(--accent-text)` |

### Field: a field and a menu row in the button's light. The secondary's body at rest, lifted toward white under the pointer, white with the gold edge and a pale halo while typed in. No light from below: text sits in a field

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--field-bg` | `#f8f7f3` | `#181715` |
| `--field-hover` | `#fefefd` | `#21201e` |
| `--field-edge` | `var(--line)` | `var(--line)` |
| `--field-edge-hover` | `#ecebe5` | `#36332d` |
| `--field-ring-hover` | `#f4f3ee` | `rgb(245 243 238 / 0.045)` |
| `--field-focus-bg` | `#ffffff` | `#141412` |
| `--field-focus-edge` | `#a88c00` | `#c9a700` |
| `--field-ring-focus` | `#fff1b8` | `rgb(255 212 0 / 0.16)` |
| `--field-ring-fail` | `#fbdcd8` | `rgb(255 107 87 / 0.18)` |
| `--field-inset-sm` | `7px` | `7px` |
| `--field-inset` | `10px` | `10px` |
| `--field-inset-lg` | `11px` | `11px` |
| `--row-highlight` | `#ffffff` | `#282722` |
| `--row-highlight-edge` | `var(--line)` | `#33312b` |

### Status: green, orange and red, each with a word

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--ok` | `#2c6a3a` | `#8cc79a` |
| `--ok-text` | `#2c6a3a` | `#8cc79a` |
| `--ok-tint` | `#e8f2ea` | `#17271b` |
| `--warn` | `#c25e00` | `#ff9a52` |
| `--warn-text` | `#a14b00` | `#ff9a52` |
| `--warn-tint` | `#fdeee0` | `#33200f` |
| `--fail` | `#b3261e` | `#ff6b57` |
| `--fail-text` | `#b3261e` | `#ff6b57` |
| `--fail-tint` | `#fdecea` | `#3a1915` |

### Data: series for charts, meters and swimlanes; each fill sits beside its label or a 1px edge

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--data-1` | `#ffd400` | `#ffd400` |
| `--data-2` | `#8c7a3c` | `#ebdc9c` |
| `--data-3` | `#9a937c` | `#8f8a76` |
| `--data-4` | `#5b4a1a` | `#8a6d1f` |
| `--data-5` | `#2e3a4a` | `#5d7290` |
| `--data-6` | `#d9cfae` | `#f3ead0` |

### Focus

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--focus` | `#7a5d00` | `#ffd400` |
| `--caret` | `#161512` | `#ffd400` |

### Elevation

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--shadow-none` | `none` | `none` |

### Type

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--font-sans` | `"Inter Display", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` | `"Inter Display", "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` |
| `--font-mono` | `"Commit Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace` | `"Commit Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace` |
| `--mono-scale` | `0.85` | `0.85` |
| `--weight-normal` | `400` | `400` |
| `--type-display` | `400 56px/1.02 var(--font-sans)` | `400 56px/1.02 var(--font-sans)` |
| `--type-title` | `400 32px/1.1 var(--font-sans)` | `400 32px/1.1 var(--font-sans)` |
| `--type-heading` | `400 24px/1.2 var(--font-sans)` | `400 24px/1.2 var(--font-sans)` |
| `--type-heading-sm` | `400 18px/1.3 var(--font-sans)` | `400 18px/1.3 var(--font-sans)` |
| `--type-figure` | `400 40px/1 var(--font-sans)` | `400 40px/1 var(--font-sans)` |
| `--type-body` | `400 15px/24px var(--font-sans)` | `400 15px/24px var(--font-sans)` |
| `--type-body-sm` | `400 14px/20px var(--font-sans)` | `400 14px/20px var(--font-sans)` |
| `--type-caption` | `400 13px/18px var(--font-sans)` | `400 13px/18px var(--font-sans)` |
| `--type-label-lg` | `400 14px/20px var(--font-mono)` | `400 14px/20px var(--font-mono)` |
| `--type-label` | `400 13px/16px var(--font-mono)` | `400 13px/16px var(--font-mono)` |
| `--type-label-sm` | `400 12px/16px var(--font-mono)` | `400 12px/16px var(--font-mono)` |
| `--type-micro` | `400 11px/14px var(--font-mono)` | `400 11px/14px var(--font-mono)` |
| `--type-code` | `400 13px/20px var(--font-mono)` | `400 13px/20px var(--font-mono)` |
| `--type-code-sm` | `400 12px/16px var(--font-mono)` | `400 12px/16px var(--font-mono)` |
| `--tracking-display` | `-0.04em` | `-0.04em` |
| `--tracking-title` | `-0.035em` | `-0.035em` |
| `--tracking-heading` | `-0.025em` | `-0.025em` |
| `--tracking-body` | `0em` | `0em` |
| `--tracking-label` | `0.05em` | `0.05em` |
| `--tracking-label-lg` | `0.04em` | `0.04em` |
| `--tracking-label-sm` | `0.06em` | `0.06em` |

### Space

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--space-0-5` | `2px` | `2px` |
| `--space-1` | `4px` | `4px` |
| `--space-1-5` | `6px` | `6px` |
| `--space-2` | `8px` | `8px` |
| `--space-3` | `12px` | `12px` |
| `--space-4` | `16px` | `16px` |
| `--space-5` | `20px` | `20px` |
| `--space-6` | `24px` | `24px` |
| `--space-8` | `32px` | `32px` |
| `--space-10` | `40px` | `40px` |
| `--inset` | `12px` | `12px` |

### Size

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--control-sm` | `26px` | `26px` |
| `--control` | `32px` | `32px` |
| `--control-lg` | `36px` | `36px` |
| `--row` | `40px` | `40px` |
| `--row-sm` | `32px` | `32px` |
| `--head` | `38px` | `38px` |
| `--icon` | `16px` | `16px` |
| `--icon-sm` | `14px` | `14px` |
| `--marker` | `8px` | `8px` |
| `--cap` | `0.7em` | `0.7em` |
| `--rail` | `12px` | `12px` |

### Radius

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--radius` | `0px` | `0px` |

### Lines

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--line-width` | `1px` | `1px` |
| `--focus-width` | `2px` | `2px` |
| `--focus-offset` | `2px` | `2px` |
| `--dot-pitch` | `4px` | `4px` |
| `--rail-pitch` | `6px` | `6px` |
| `--rail-dot` | `2px` | `2px` |
| `--pending-cell` | `3px` | `3px` |

### Motion: mechanical; cuts, typing and linear wipes, ease-out on moves, no springs

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--dur-press` | `80ms` | `80ms` |
| `--dur-state` | `120ms` | `120ms` |
| `--dur-overlay` | `160ms` | `160ms` |
| `--dur-wipe` | `240ms` | `240ms` |
| `--dur-draw` | `300ms` | `300ms` |
| `--dur-type` | `18ms` | `18ms` |
| `--dur-scramble` | `400ms` | `400ms` |
| `--dur-pending` | `800ms` | `800ms` |
| `--overlay-shift` | `4px` | `4px` |
| `--dur-light` | `240ms` | `240ms` |
| `--dur-glow` | `320ms` | `320ms` |
| `--ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | `cubic-bezier(0.2, 0.8, 0.2, 1)` |
| `--ease-soft` | `cubic-bezier(0.22, 0.8, 0.24, 1)` | `cubic-bezier(0.22, 0.8, 0.24, 1)` |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | `cubic-bezier(0.4, 0, 1, 1)` |
| `--ease-linear` | `linear` | `linear` |

### Layers

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--z-raised` | `10` | `10` |
| `--z-overlay` | `50` | `50` |

### Layout

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--overlay-sm` | `400px` | `400px` |
| `--overlay` | `480px` | `480px` |
| `--overlay-lg` | `640px` | `640px` |
| `--popover` | `288px` | `288px` |
| `--toast` | `360px` | `360px` |
| `--menu-min` | `192px` | `192px` |
| `--popup-max` | `320px` | `320px` |
| `--tooltip-max` | `256px` | `256px` |
| `--label-col` | `160px` | `160px` |
| `--meter` | `8px` | `8px` |
| `--measure` | `68ch` | `68ch` |
| `--measure-hint` | `60ch` | `60ch` |

### Scrollbar: one thin square bar for every scrolling region

| Source token | Light/base | Dark |
| --- | --- | --- |
| `--scrollbar-thumb` | `rgb(22 21 18 / 0.24)` | `rgb(245 243 238 / 0.22)` |
| `--scrollbar-size` | `10px` | `10px` |
| `--scrollbar-gap` | `2px` | `2px` |


### Reduced motion and scope

Sodium's source scopes base values to `.sodium` or `[data-system="sodium"]`. Its dark declarations match `data-theme="dark"` on that scope or an ancestor. It does not automatically infer light/dark from the OS.

Under the source reduced-motion query, press/light/glow/state/overlay/wipe/draw/type/scramble durations become 0ms. Pending animation is separately stopped in its utility (the `--dur-pending` declaration itself remains 800ms). The source also supports a forced reduced-motion marker for some motion recipes. Translate this to the chosen new-project preference contract explicitly.

Fonts in the registry are CommitMono-Regular.woff2 and InterDisplay-Regular.woff2, declared normal/400/font-display swap. The source loads the design.how URL before its local `/fonts/sodium/` fallback, despite a nearby comment suggesting local first. The new project's hosting order is an implementation choice; preserve font identity and licenses.

## Gaps
