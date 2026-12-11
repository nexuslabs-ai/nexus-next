# Lime source and derived review

Implementing-agent review, 11 December 2026. This is local implementation review,
not upstream endorsement or user acceptance of contrast exceptions.

Inspected the rendered dark narrow editor, light and dark source/derived Button
rows, borderless/ghost fields, InputGroup and Card captures at 1280 and 390. The
same settings composition now uses rounded geometry, Hanken Grotesk, pill actions,
the source layered glow and a corner close action. Source and derived rows are
visibly labeled in the gallery. The comparison gallery intentionally repeats
primary/destructive actions; it is not presented as a consumer screen.

| Adaptation | Rationale and visible comparison | Outcome |
| --- | --- | --- |
| Error Button | Danger text/tint gives a quieter error action beside source destructive; a transparent resting border prevents hover width movement | Accepted for this local contract; contrast limits recorded separately |
| Dashed Button | Same source outline geometry/fill with a dashed boundary | Accepted as a labeled extension, not a new source material |
| Centered pending arc | The current indicator part can draw an arc while label opacity preserves its name and width. Compare pending beside resting source materials | Accepted adaptation; not upstream spinner-plus-label or focusable pending |
| Borderless/ghost Input | Same type/geometry, source field fill or transparent fill, visible olive focus and red invalid border | Accepted for contextual use; not a certification of resting affordance |
| Mono Input | Upstream mono family for code, explicit independent code text scale | Accepted only for code values, not general Lime labels or money |
| InputGroup | One source field box around native control and existing addon/action parts; size accounting avoids a 2px height step | Accepted derived composition; prefix/action shown at narrow width |
| Card extensions | Metadata uses supporting text; actions wrap; rows divide with source line. Existing flush content suppresses content gap inside the common 20px shell | Accepted; source surface/outline remain quiet, shadowless and noninteractive |
| Dialog extensions | Close visually reaches the corner while staying in header reading order. Body and footer preserve shared behavior and scrolling | Accepted; source whole-panel scroll, exact icon family and phone environment remain outside parity |

See `review-{mode}-{variant}-{width}.png`, `review-{mode}-field-{variant}-{width}.png`,
`review-{mode}-group-{width}.png`, `review-{mode}-card-{width}.png`, and
`editor-{mode}-{width}.png`. Enlarged captures show real text growth and wrapping,
not an ellipsis-only approximation. The focused field fits the scrollport after
keyboard focus moves; its long native value scrolls horizontally.

Corrections found during this phase: visibility-hidden pending text lost its
accessible name (fixed with opacity); group borders initially added 2px; rounded
corner/edge pixels initially contaminated text contrast sampling; pressed+hover
needed equal selector specificity to remove the lit layer. All initial outputs
are retained. Source colors are unchanged. Measured contrast findings qualify
this visual review; do not claim full WCAG/APCA or real-phone acceptance.
