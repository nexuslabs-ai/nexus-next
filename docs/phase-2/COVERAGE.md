# Phase 2 Button coverage

The pinned specification and its hash are unchanged. Foundation values remain the
Phase 1 ledger. Button is the first complete consuming recipe.

| Area | Implemented and checked | Boundary |
| --- | --- | --- |
| Source materials | default→primary, secondary, ghost, destructive; exact fill/text/edge, gradients, light/halo and state precedence in light/dark | Source interaction behavior is not copied wholesale |
| Derived variants | error, outline, dashed, link; six visible states beside source variants | Accepted implementation review in DESIGN-REVIEW.md; no claim of upstream variants |
| Six sizes | Text sm/default/lg use 26/32/36px through max(size, 1lh + 8px), exact label roles and 10/12/16px padding; icon squares 26/32/36px and 16px glyphs | Icon geometry is fixed as in the source |
| Trailing icons | Direct trailing SVG inside the content stack and endIcon use 8/10/14px optical end padding | Native icon slot naming/aria-hidden retained |
| Pending | 18×3px four-cell mark, 800ms steps(4); preserved idle label/icons maintain geometry and name; aria-busy; rest materials with light off | Native disabled retained; asChild continues to omit the indicator/icon slots |
| Focus | 2px solid authored outline at 2px offset; real keyboard and forced-colors checks | Loading loses focus after native disabled settles; Phase 5 must test failed-save recovery |
| Preferences | No density/radius/shadow/border-width scaling; 200% text growth; explicit paused animation plus zero motion duration | No authored OS queries; no user font-family override of the authored identity |
| Scope | Existing nested preference/mode and portal lifecycle stories pass; production Buttons inside/outside Dialog share recipe and mode | Input/Card/Dialog visuals remain inherited |
| Bare behavior | 14 shared play functions run with all Button visual strings empty | Covers selected behavior, not full accessibility or arbitrary anatomy |
| CSS discovery | Coverage compiles static candidates, verifies discovery, follows emitted variable chains in both scopes and reads the component's registered light property | Group marker intentionally emits no declaration; css keyframe references also checked in production |

## What remains in Button behavior

There are **no fixed presentation classes** in button.tsx. Display, alignment,
truncation, opacity, positioning, glyph sizing and loading-stack layout belong to
sodium.recipe.ts. The component keeps native elements/props/ref forwarding,
ButtonGroup size inheritance, data markers, default type=button, native disabled,
aria-busy/aria-disabled, decorative icon aria-hidden, complete label DOM, and
activation guards. The pending mark is aria-hidden; the label is visually hidden
with opacity, not removed from the accessibility tree. Its slots remain in layout
while pending, fixing the prior width change when icons disappeared.

ButtonVisualContext is an internal test seam defaulting to activeLook.button.
It is not a new runtime identity switch or exported application API. The source
binding imports recipes, which import only foundation class lists and types.
buttonVariants retains its callable CVA API for existing consumers and uses the
same active root/variant/size recipe.

The light registration is namespaced --nx-sodium-k and non-inheriting so unrelated
controls cannot inherit another control's animated light. Each lit root supplies
its own value. The separate component-owned CSS file contains only the property
registration and namespaced keyframes, not component selectors. The sole new
shared preference is --nx-preference-animation-play-state, set explicitly to
running/paused on both inline and portal hosts and reset by every nested scope.

## Corresponding original-project issues (not edited)

1. Disabled asChild anchors relied on pointer-events CSS. Programmatic/keyboard
   activation and child handlers could still execute when those visuals were
   absent. This copy now blocks click/activation-key capture, strips child capture
   hooks while blocked (Radix Slot otherwise composes them first), and removes
   disabled slotted controls from tab order. Both looks exercise this regression.
2. Loading removed decorative icon slots, potentially changing width. This copy
   preserves their layout invisibly with the label. The production proof compares
   pending/rest widths and the interactive icon-bearing save control.
3. Native loading removes focus after rendering settles. This is the approved
   retained behavior, not fixed by Phase 2 styling. The production probe records
   BODY in all four viewport/mode runs. Reproduce and scope any original-project
   fix separately; Phase 5 owns the new project's failed-save focus recovery flow.

The original Nexus files/index were never restored or written. Its read-only audit
retains the Phase 0 binary-index caveat.
