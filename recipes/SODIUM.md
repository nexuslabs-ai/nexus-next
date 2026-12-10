# Sodium — visual recipe for the new Nexus project

Status: **source-backed specification, not implemented**. Prepared 10 December 2026.

Purpose: Codex reads this recipe and creates one reusable Sodium identity on Nexus foundations and components. Screens consume that identity rather than repeatedly overriding individual controls. This document does not authorize changing the current Nexus project, installing Sodium's components, or replacing its behavior libraries.

## Read this first

- Keep useful Nexus component behavior and composition. Make visual recipes replaceable in the new project.
- Preserve Sodium's authored light/dark values. An appearance generator must not silently derive different values from one yellow seed.
- A palette swap is insufficient: current nxds Card and bordered Input both consume `container`, while Sodium gives panels and fields different surfaces.
- Tokens describe values; recipes decide where values apply, their state precedence and how component parts fit together.
- Source behavior that differs from nxds is a separate implementation decision, not a visual token change.

## Sources and authority

Exact values below were extracted from the live [theme registry](https://design.how/r/sodium/theme.json), particularly `tokens.css` and `styles.css`. Component details come from [Button](https://design.how/r/sodium/button.json), [Input](https://design.how/r/sodium/input.json), [Frame](https://design.how/r/sodium/frame.json), [Dialog](https://design.how/r/sodium/dialog.json), [size utilities](https://design.how/r/sodium/utils.json), [overlay helpers](https://design.how/r/sodium/overlay.json) and [portal helpers](https://design.how/r/sodium/portal.json).

The exact fetched JSON is retained in [sodium-recipe-sources](sodium-recipe-sources/manifest.json), with SHA-256 hashes. These hashes pin this inspection; they are not an upstream release or commit identifier. Snapshots are evidence, not installed application code. Upstream is MIT licensed, copyright 2026 Arlan Marat; the [license](sodium-recipe-sources/LICENSE) is retained.

When prose differs from executable styling, record the difference and use the inspected declarations for this visual recipe. No contrast ratios or accessibility claims in upstream comments have been independently revalidated here.

## 1. Foundation summary

| Decision | Exact Sodium value or rule |
| --- | --- |
| Corners | `--radius: 0px` throughout |
| Structural edges | `--line-width: 1px`; distinct regular, faint and control-edge colors |
| General control focus | `2px` solid focus color, `2px` offset; fields have a separate edge/halo treatment |
| Control sizes, sm/default/lg | `26px / 32px / 36px` |
| Text-control height | `max(size token, 1lh + 8px)`; do not replace this with an unconditional fixed height |
| Region header | `min-height: 38px`, horizontal inset `12px` |
| Region body/footer | `12px` inset; body gap `12px`, action/footer gap `8px` |
| Field text insets, sm/default/lg | `7px / 10px / 11px` |
| Spacing values | `2, 4, 6, 8, 12, 16, 20, 24, 32, 40px` |
| Fonts | Commit Mono and Inter Display; full fallback stacks in Appendix A |
| Weight | `400` for both faces; hierarchy uses size, color and case |
| Label default | Commit Mono `13px/16px`, tracking `.05em`, uppercase via styling, tabular numbers |
| Label sm / lg | `12px/16px + .06em` / `14px/20px + .04em` |
| Input text sm/default/lg | Inter Display `13px/18px`, `14px/20px`, `15px/24px` |
| Technical Input text sm/default/lg | Commit Mono `12px/16px`, `13px/20px`, `13px/20px`; as written, zero tracking |
| Frame/Dialog header name | Commit Mono `13px/20px`, as written; not the generic 24px heading role |
| Elevation | No blurred/drop elevation shadows, including panels and dialogs. Crisp 1px state halos still use CSS box-shadow |
| Dialog widths, sm/default/lg | Maximum `400 / 480 / 640px`; width `calc(100% - 32px)` |
| Dialog maximum height | `calc(100dvh - 64px)`; body scrolls, header/footer remain visible |
| Overlay depth | `--z-overlay: 50`; raised parts `10` within component |
| Button motion | Colors/edge/halo `240ms`, light `320ms`, soft easing; held `80ms`, ease-out; no press scale |
| Dialog motion | Opacity in `160ms`, out `120ms`; modal surface has no anchored-overlay translation |
| Pending mark | Four `3px` cells with `2px` gaps; total `18 × 3px`; `800ms`, `steps(4)` |


### Key light/dark values

| Role | Light | Dark |
| --- | --- | --- |
| Page | `#ffffff` | `#141412` |
| Panel/header/dialog surface | `#fafaf7` | `#1c1b19` |
| Well/disabled surface | `#f4f3ee` | `#22211e` |
| Primary text | `#161512` | `#f5f3ee` |
| Secondary text | `#55524a` | `#c4c0b6` |
| Tertiary/placeholder text | `#6b675e` | `#a19c90` |
| Disabled text | `#a8a499` | `#5e5a52` |
| Structural line | `#e2dfd5` | `#2c2a25` |
| Faint internal line | `#efede6` | `#22211e` |
| Small-control edge | `#8a8478` | `#736d61` |
| Primary action fill | `#ffd400` | `#3a3107` |
| Primary action text | `#161512` | `#ffd400` |
| Primary action edge | `#d9b400` | `#ffd400` |
| Primary hover fill | `#ffdf3d` | `#4a3f09` |
| Primary pressed fill | `#ffd400` | `#2e2705` |
| Field rest | `#f8f7f3` | `#181715` |
| Field hover | `#fefefd` | `#21201e` |
| Field focus fill | `#ffffff` | `#141412` |
| Field focus edge | `#a88c00` | `#c9a700` |
| General focus color | `#7a5d00` | `#ffd400` |
| Scrim | `rgb(22 21 18 / 0.32)` | `rgb(0 0 0 / 0.64)` |

Appendix A contains all 164 foundation declarations and all 69 dark overrides, including the exact hover/pressed edges, light gradients' colors, status colors, type, motion and geometry. Use those tables rather than approximating missing values from this summary.

## 2. Mapping foundations to existing nxds

**Existing role** means the token name exists, not that its current value or every consumer is suitable. **New recipe binding** is a proposed identity-level role; it is not an existing nxds API. Keep new visual roles local to the identity first.

| Sodium source | Existing nxds role or facility | New-project decision |
| --- | --- | --- |
| `--page` | `--nx-color-background` | Supply the exact two-mode values |
| `--panel` | `--nx-color-container`, `--nx-color-popover` | Useful panel/overlay mappings, but see field collision below |
| `--text-1` | `--nx-color-foreground`, `container-foreground`, `popover-foreground` | Bind all relevant foreground roles explicitly |
| `--text-2` / `--text-3` | `--nx-color-muted-foreground` / `muted-foreground-subtle` | Preserve two distinct text levels; recipes must select the correct one |
| `--text-disabled` / `--well` | `--nx-color-disabled-foreground` / `disabled` | Bind disabled roles; inset/code uses of well need explicit surface bindings too |
| `--line` / `--line-faint` | `--nx-color-border-default` / `border-hairline` | Semantic mapping candidates; author opaque Sodium values, not derived alpha substitutes; choose placement in recipes |
| `--line-control` | Separate stronger border role needed when those controls are covered | Do not collapse it into `border-default`; outside this four-component pilot |
| `--primary-bg`, `--primary-hover`, `--primary-pressed`, `--primary-text` | `primary-background`, `primary-background-hover`, `primary-background-active`, `primary-foreground` | Existing roles fit; current Button must also adopt the edge and material/state recipe |
| `--primary-edge` | `--nx-color-primary-border` | Current default Button has a transparent border; make the recipe actually consume the edge |
| `--primary-edge-hover`, light, light-hover, ring | No complete corresponding Button recipe | Add identity recipe bindings; do not infer them from elevation or one brand color |
| Secondary fill states | `secondary-background`, `secondary-background-hover`, `secondary-background-active`, `secondary-foreground` | Existing fill roles fit; add separate edge/light/halo recipe bindings |
| Field fill | `control-background` is a possible dedicated binding | Current **bordered** Input reads `container`. Route its Sodium recipe to a field role so changing a field does not recolor Cards |
| Field hover/focus/invalid halos and edge states | Partial existing control/focus/error tokens | Define distinct field recipe bindings; general focus and field focus have different colors and geometry |
| `--focus` | `--nx-color-focus-default` | Reuse for general focus, not the field-focus edge |
| `--fail`, `--fail-text`, `--fail-tint` | `error-border`, `error-subtle-foreground`, `error-subtle` | Natural role mapping; Sodium destructive uses a tint, not nxds's current solid destructive fill |
| `--scrim` | `--nx-color-overlay` | Direct authored binding plus a way to style the Dialog's internally rendered overlay |
| Space scale | Existing spacing primitives/utilities cover many values | Reuse exact values at the identity's fixed scale; do not use a global density change to manufacture 26/32/36px controls |
| Type roles | Font, size, line-height, weight and tracking primitives exist | Author complete Sodium role recipes, including uppercase labels vs as-written headers/code and sans field values |
| Radius / border / elevation | Existing primitive scales and local styling | Set square/1px/no elevation explicitly. Current `flat` elevation is not equivalent to no shadow |
| Motion | Existing motion foundations and explicit reduce-motion preference | Author exact role durations/curves and pending glyph recipe; do not retain generic press scaling |
| Scope | Current appearance provider writes document-root state; component CSS variables can be scoped | New identity must remain active in portalled overlays, without overwriting other previews or identities |


### What happens to the appearance engine?

The new project should accept authored light/dark semantic values and component recipe bindings directly. Existing derivation can remain a separate optional authoring tool. This specification does not require deleting color utilities, contrast checks, fonts, spacing or semantic names. The current engine cannot encode the whole Sodium component recipe; deleting it alone would not remove Button, Input, Card or Dialog's built-in styles.

## 3. Button recipe

Source: `ui/button.tsx`, `lib/utils.ts`, `styles.css` utilities `slab`, `edged`, `quiet`, `slab-fail`, and the general focus rule in `base.css`.


### Variants and geometry

| Sodium variant | Proposed mapping from nxds | Surface |
| --- | --- | --- |
| primary (Sodium default) | nxds `default` semantic action | Primary color/edge/light recipe |
| secondary | nxds `secondary`, with its styling replaced | Secondary edged/light recipe |
| ghost | nxds `ghost`, with Sodium state values | Transparent edge and muted text |
| destructive | nxds `destructive`, with its styling replaced | `fail-tint` fill, `fail` edge, `fail-text` label |

No need to rename nxds's `default` prop just to copy Sodium's API. Extra nxds variants need explicit coverage decisions; do not silently call them Sodium-complete.

- Text sizes sm/default/lg: 26/32/36px minimum token height through `max(token, 1lh + 8px)`; label-sm/label/label-lg typography.
- Horizontal padding: 10/12/16px. A direct trailing SVG reduces end padding to 8/10/14px. Icon sizes are 26/32/36px squares, zero horizontal padding.
- Icon glyphs: 16px. Icon-to-label gap: 6px. String labels truncate rather than wrap; retain a complete accessible name.
- Corners 0; edge 1px; no active scale. Do not apply the page's sans font to the label.


### Exact state bindings

All names below are source tokens resolved using Appendix A for the active mode.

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

The primary and secondary light image is exactly:

```css
radial-gradient(95% 140% at 50% 150%, var(--k), transparent 68%),
linear-gradient(color-mix(in srgb, var(--k) 45%, transparent), transparent 40%)
```

`--k` is the variant's rest/hover light token, or transparent while held/pending. The halo is `0 0 0 1px <ring token>`, with no blur or offset. Background, text, border and halo transition at 240ms; `--k` at 320ms; curve `cubic-bezier(0.22, 0.8, 0.24, 1)`. Held uses 80ms and `cubic-bezier(0.2, 0.8, 0.2, 1)`.


### Nexus reuse and change

Reuse the native action semantics, icon slots and aria-busy/loading concepts. Current nxds Button has 32/40/48px sizes, built-in label styling, `active:scale-[0.96]`, and a spinner rather than Sodium's four-cell mark. Replace those visual recipes as a unit in the new project; do not stack patches on every call site.

**Behavior delta, separate from styling:** Sodium requests focusable pending buttons via its Base UI implementation; nxds currently uses native disabled while loading. Stable label geometry/name and prevention of repeat activation are requirements, but focus retention must be designed and tested explicitly. Source comments claim accessible-name stability; this inspection has not measured the accessibility tree. No pending behavior change is silently approved by this visual recipe.

## 4. Input recipe

Source: `ui/input.tsx` plus `field-surface` and `field` in `styles.css`.


### Anatomy and geometry

Sodium's visible field is a wrapper around a bare text control, with optional leading/trailing content and flush action cells. For Nexus, start by assessing **Input + InputGroup + Field**, rather than assuming the standalone native Input already covers this anatomy.

| Size | Height token | Sans value | Mono value | Text inset | Glyph |
| --- | --- | --- | --- | --- | --- |
| sm | 26px | 13px/18px | 12px/16px | 7px | 14px |
| default | 32px | 14px/20px | 13px/20px | 10px | 16px |
| lg | 36px | 15px/24px | 13px/20px | 11px | 16px |

Height uses `max(height token, 1lh + 8px)` on the field box. Gap between internal parts is 8px. Plain value text stays as written, not uppercase. Visible labels and helper/error messages belong to Field composition.

For exact slot alignment, the source formulas are: glyph inset `(control size - glyph size) / 2 - 1px`; pull from text inset equals that result minus the size's text inset. Keycap inset uses `(control size - 20px) / 2 - 1px`. An action cell reaches the field edge; icon action width is `input height token - 2px`. Keep these optical rules with the Input recipe, not global spacing tokens.


### State table and precedence

| State | Fill | Edge | Text / placeholder | Halo / focus |
| --- | --- | --- | --- | --- |
| Rest / filled | field-bg | field-edge (= line) | text-1 / text-3 | Transparent 1px halo; filled has no special surface |
| Hover, editable and not invalid/focused | field-hover | field-edge-hover | text-1 / text-3 | 1px field-ring-hover |
| Focus-within / popup open | field-focus-bg | field-focus-edge | text-1 / text-3 | 1px outer field-ring-focus; no extra generic outline |
| Invalid, not focused | field-bg | fail | text-1 / text-3 | 1px field-ring-fail |
| Invalid and focused | field-focus-bg | fail | text-1 / text-3 | Inset 1px fail plus outer 1px field-ring-fail |
| Disabled | well | line | text-disabled / text-disabled | No halo; no editable hover |
| Read-only | Rest surface when unfocused | Rest edge | Normal value text | No hover lift; still focusable, so focus-within treatment may appear |

Precedence in the real stylesheet is hover < focus < invalid < invalid+focus < disabled. Hover excludes read-only, invalid, disabled, focused and popup-open states. Values change over 240ms with soft easing. An invalid focus adds the inset edge; the inspected normal-focus rule does **not** double the edge inward, despite some broader prose descriptions.


### Nexus reuse and change

Reuse native editing, names/labels, validation attributes and InputGroup composition where suitable. Replace the current Input/InputGroup state recipe: focus-visible outline becomes the specific field edge/halo design, and grouped parts must agree on size and focus. Keep autofill handling; its final Sodium result needs browser verification because upstream and nxds implement it differently.

**Scope boundary:** source also offers password visibility, search/clear/pending, copy and inline action modes. These are behavior/composition capabilities, not achieved by recoloring Input. The first identity proof covers text input and a representative composed field; list the other modes as uncovered until implemented and tested.

## 5. Card mapped to Sodium Frame

Source: `ui/frame.tsx`, `frame`, `panel`, `panel-head`, `panel-head-actions`, `rule-row` and `rule-col`.

Sodium uses a **Frame**, not the current nxds Card's exact structure. Treat this as a proposed Card/region composition in the new project, not a claim that their existing APIs are identical.

| Part / variant | Exact source treatment | Nexus mapping |
| --- | --- | --- |
| frame | Page fill; 1px line border; square; no elevation shadow | Card root recipe, with region/section semantics explicitly supported |
| panel | Panel fill; same 1px line border; square; no elevation shadow | Second surface variant; “raised” does not mean a drop shadow |
| header | Panel fill; 38px minimum; 12px horizontal inset; 12px gap; bottom line | Replace CardHeader's current grid/padding recipe or compose a dedicated region header |
| title | 13px/20px mono, as written, text-1; truncates | CardTitle can already compose a heading; supply identity typography and heading semantics |
| header meta | 12px/16px mono, text-2 | Existing child composition, with an explicit identity role |
| header actions | 26px ghost/icon-sm; 8px gap; end margin -5px aligns glyph | CardAction composition with source geometry |
| body | 12px inset and gap; optional padding none for edge-to-edge rows | Replace current CardContent padding recipe; preserve a clear flush-content option |
| second body | 1px line above | Composition rule, not repeated page-level CSS |
| description | 14px/20px sans, text-2; max 60ch | CardDescription role |
| footer | 12px padding; 8px gap; top line; wrapping actions; right aligned | Replace current CardFooter recipe |
| footer meta | 12px/16px mono, text-2, takes leading space | Child composition |
| internal row / column rules | Row uses line-faint; column uses line; omit last divider | Region composition helpers |

**States:** Frame is not interactive and has no default hover/pressed/loading/disabled state. Use `frame` and `panel`, long-title/meta wrapping, empty/populated/overflow content, and child action states as the coverage cases. Do not invent a whole-card hover effect to make the matrix look complete.

Current nxds Card uses rounded-xl, shadow-sm, container fill, overflow-hidden, a grid header and 24px part spacing. Those defaults are replaceable with existing local APIs, but the new project should package the replacement once. Avoid clipping children’s focus indicators. Frame's source root is a section, while nxds Card is a div: semantics are a deliberate composition change, not a color mapping.

## 6. Dialog recipe

Source: `ui/dialog.tsx`, `lib/overlay.ts`, `lib/portal.ts` and the overlay/focus recipes.


### Visual anatomy

- Panel fill, text-1, square 1px line border; no drop shadow or backdrop blur.
- Centered modal; maximum widths 400/480/640px; 16px clear at each side; maximum height viewport minus 64px.
- 38px minimum header, 12px shared inset. Title is 13px/20px mono as written; metadata 12px/16px mono text-2.
- Close control is a 26px ghost header action with a 16px icon, not an independently positioned floating control.
- Body: 12px inset and gap, 14px/20px sans; scrolls independently. Description text-2, maximum 60ch.
- Footer: 12px inset, 8px gaps, top line, meta at start and at most one primary/destructive action at end. Footer actions default to 26px.
- Scrim: `rgb(22 21 18 / 0.32)` light; `rgb(0 0 0 / 0.64)` dark; no blur.
- Surface fades in at 160ms using house ease-out and out at 120ms using ease-in. No modal scale animation. Scrim also fades 160/120ms; its source class uses Tailwind's `ease-out`, not an explicit `var(--ease-out)` binding—verify the compiled curve before claiming exact equality.
- A nested dialog dims its parent using a scrim-colored pseudo-element, opacity 0→1 over 120ms; source intentionally avoids accumulating another full backdrop.
- Scrollable body focus is the general 2px focus outline drawn inward (-2px offset).


### Source states and behavior requirements

| State | Source appearance / behavior | Nexus plan |
| --- | --- | --- |
| Closed → open | Fade and scoped Sodium tokens; focus enters dialog | Retain modal primitives and focus contract; replace surface and motion recipes |
| Open ordinary dialog | Header X; Escape/backdrop dismiss when not pending | Retain ordinary dismiss behavior |
| Alert dialog | No header X by default; backdrop does not dismiss; Escape can back out | Reuse separate nxds AlertDialog as appropriate; do not mistake role selection for styling |
| Action pending | aria-busy on content; pending action mark; Cancel/X and dismiss routes blocked | Async action state is an additional composed controller, not part of current basic nxds Dialog |
| Action resolves | Close if the action's close policy says to; return focus | Preserve focus restoration and apply explicit action policy |
| Action rejects | Stay open; failure row above footer, fail-tint fill, fail top edge, fail-text, 12px inset, role=alert | Add a reusable action/error composition; avoid independent page-specific error handling |
| Typed confirmation differs | Action disabled; mismatched character highlighted/underlined in failure colors; explanatory hint | Optional confirmation composition; separate from first visual pilot |
| Typed confirmation matches | Action enabled; success hint; polite match announcement | Trim outer whitespace and match case-sensitively, as source does |
| Close/reopen | New confirmation session; previous pending result must not mutate a new session | Behavioral validation requirement, not a visual token |
| Long content | Body scrolls; header, close control and footer remain present | Reuse body-scroll structure, verify sizing/keyboard access |

Source footer Enter policy is primary/dismiss/none; destructive defaults to dismiss, and typed destructive confirmation requires the action button rather than Enter in the text field. That is an app interaction policy. It must be explicitly selected and tested rather than silently changing nxds's existing dialogs.


### Nexus reuse and change

Current nxds Dialog already supplies root/trigger/close, header/body/footer, title/description, and a scrollable body on Radix primitives. Current `DialogContent` internally creates its portal, overlay and close control; its className styles content only. A whole Sodium identity needs coordinated recipes for those internal parts and a portal-scope mechanism. Add that recipe/composition access in the new project, rather than targeting hidden descendants from screen CSS.

No Base UI migration is implied: Sodium's source uses Base UI, whereas current nxds uses Radix for Dialog. Match the required visuals and explicitly selected behaviors using the new project's chosen primitives. Source `data-starting-style`/`data-ending-style` markers do not directly correspond to nxds's state/presence implementation; retain reliable exit presence while adopting the specified motion.

## 7. What changes in the new project

| Keep | Reshape or build |
| --- | --- |
| Useful component primitives, event semantics and keyboard/focus foundations | Replaceable component visual recipes, including internal parts and all states |
| Existing semantic color roles where meanings match | Authored role values plus additional identity bindings where one shared role cannot express two surfaces |
| Typography/spacing/border/motion primitives and class-merging tools | Complete Sodium type and geometry roles; recipe-aware class conflict handling if new utilities are introduced |
| Current local overrides as evidence | A reusable look applied centrally, instead of overrides repeated on each screen |
| Basic InputGroup and Dialog composition | Exact grouped-field sizing/focus, scoped portals, configurable overlay/close styling |
| Existing checks for behavior, contrast and framework parity where applicable | Sodium state/visual cases, plus explicit coverage for any behavior additions |

**The appearance engine is not the only constraint.** The first architectural change is making authored values and component recipes first-class inputs. Engine generation can be optional; component defaults must also be replaceable. No removal decision is made here.


### Source features that require a new-project policy decision

Current nxds rules ban handwritten environment queries except color scheme. Sodium source includes hover-device queries, forced-color adaptations, reduced-motion queries and pointer-aware portal logic. Preserve them in this source record; do not silently copy them into the current project or silently claim exact behavior without them. For the new project, decide accessibility/preference policy and document any chosen deviations. This is an explicit design decision, not a website/deployment blocker.

## 8. Scope and acceptance

First proof: Button, basic/composed Input, Frame-style Card and ordinary Dialog, in both modes. Include rest/hover/pressed/focus/disabled/pending where relevant, invalid/read-only Input, long content, and reduced-motion behavior selected by project policy.

- Exact foundation values in Appendix A are the identity's source of truth. No automatic rounding, palette derivation or nearest-size substitution.
- One identity change updates every covered instance, including dialog contents and portalled UI.
- Shared visual definitions live in recipes; screen code supplies content, data, layout and callbacks.
- At 390px and 1280px, and 200% text zoom, content and focus indicators remain usable. Measure rather than assuming source formulas guarantee it.
- Recheck keyboard operation, focus return, loading announcements, disabled activation, field errors and contrast on actual composited surfaces.
- Document intentional differences and unsupported source behaviors. Do not label full Sodium coverage when only these four families are covered.
- Only after Sodium works, apply a second identity to the same underlying component behavior. That is the test of replaceability.

This turn retrieved source and wrote documentation only. It did not install reference components, create the new project, edit nxds source or run a new rendering/accessibility audit.

## Appendix A — complete exact foundation ledger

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

## Appendix B — provenance and current nxds pointers

The source manifest pins each registry response and embedded file. To revisit the mapping, inspect:

- [Button and its current loading/variant recipes](/Users/temp/code/nexus/packages/react/src/components/button/button.tsx)
- [Input](/Users/temp/code/nexus/packages/react/src/components/input/input.tsx) and [field size recipes](/Users/temp/code/nexus/packages/react/src/lib/field-size.ts)
- [InputGroup composition](/Users/temp/code/nexus/packages/react/src/components/input-group/input-group.tsx)
- [Card parts](/Users/temp/code/nexus/packages/react/src/components/card/card.tsx)
- [Dialog composition](/Users/temp/code/nexus/packages/react/src/components/dialog/dialog.tsx) and [shared overlay recipes](/Users/temp/code/nexus/packages/react/src/components/overlay-layout/overlay-layout.ts)
- [Semantic registry](/Users/temp/code/nexus/packages/core/src/lib/token-registry.ts)
- [Appearance state](/Users/temp/code/nexus/packages/core/src/lib/appearance-model.ts), [derivation](/Users/temp/code/nexus/packages/core/src/lib/derive-theme.ts) and [document-root application](/Users/temp/code/nexus/packages/core/src/lib/appearance-dom.ts)

These file links describe the inspected current checkout. All replacement architecture in this recipe is proposed for the separate project.
