# Button derived-variant design review

Reviewed 11 December 2026 by the implementing agent against the pinned Sodium
Button and material declarations. Outcome: the four extensions below are accepted
for this local Phase 2 pilot. This records implementation review, not user sign-off
or upstream Sodium approval. The four source variants retain their source materials.

## Evidence inspected

The production gallery places rest, hover, pressed, focus, disabled and pending
states beside default, secondary, ghost and destructive in both modes. Inspected
[light desktop](buttons-light-1280.png), [dark desktop](buttons-dark-1280.png),
[narrow enlarged text](buttons-large-text-390.png) and the
[final link detail](link-review.png). The browser matrix checks all six sizes at
1280 and 390 pixels, including the three icon squares. These are rendered
comparisons, not acceptance inferred from a “derived” label.

| Extension | Choice and comparison | Review result |
| --- | --- | --- |
| error | Transparent, unedged rest with fail-text; fail-tint hover; neutral pressed wash while retaining fail-text. Compared with destructive's persistent tint and fail edge. | Accepted. It stays lower emphasis than the primary destructive action while retaining its red action meaning. The neutral held surface is deliberate. Disabled keeps the quiet surface and text-disabled. Pending keeps its rest surface. |
| outline | Transparent rest; text-1 and secondary edge. Secondary hover/held fills, edge changes and crisp halo, without the material light. | Accepted. It exposes the surrounding page at rest, distinguishing it from secondary; hover and held still use the same authored state vocabulary. |
| dashed | Outline treatment with a dashed 1px edge through all states. | Accepted. The dashed perimeter differentiates optional/add actions without introducing another color family. The fine edge is intentionally subdued, especially in dark mode; the focus outline remains solid and clear. |
| link | Transparent rest, authored focus color as link ink, persistent underline, quiet hover/pressed washes, shared Button height/padding and focus outline. | Accepted after correction. An underline on the outer flex control did not reach the nested label. Applying it to the label exposed a second issue: 4px offset clipped inside the truncated line. Final 2px offset is visibly rendered. All six sizes retain the Button sizing contract; text links no longer collapse to the old 20px auto height. Icon-only link has its named glyph and focus/hover affordances; no text underline is claimed there. |

All extensions use existing Sodium values, square geometry, mono text roles and
the shared pending recipe. None invents a global semantic token. Default-size
labels remain compact; long labels truncate while preserving the complete name.
The 200% preference makes text heights 40/40/48px. Icon squares remain 26/32/36px,
matching the pinned source's fixed icon geometry.

## Source interpretation and limits

The executable source uses 80ms/ease-out for ghost and destructive, despite broader
prose summaries describing general 240ms state changes. The recipe follows those
inspected declarations. Primary and secondary use 240ms material changes and
320ms light interpolation, then 80ms while held. Four source-exact visual variants
are not a claim of exact source behavior: native-disabled pending, explicit app
motion preference and the retained asChild API are deliberate differences.

This review does not establish a composited APCA audit, screen-reader acceptance,
real-phone behavior, complete accessibility, or later component integration.
