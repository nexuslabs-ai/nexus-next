# Actual composited contrast

Measured in Chromium 156 against the production lab, using the pinned Sodium
recipes and unchanged specification hash. The source of every measured role is
retained in the recipe/source manifest; this audit does not use the inherited
appearance-engine theme derivation.

## Method

`scripts/phase-5-contrast.mjs` reads computed foreground/font values, then hides
glyph paint while retaining CSS color, gradients, background, opacity composition,
layout and ancestors. Chromium rasterizes the real surface. Every interior pixel
(4px edge inset) is compared with the nominal ink, so the minimum includes the
lightest/darkest parts of layered gradients. This conservative whole-interior
minimum is not an antialiased-text pixel measurement or a raw-token-only check.
Button rest/hover/pressed/focus/disabled/pending, standalone/group field states,
Card and Dialog parts are included in both modes at default sizes.

The [raw results](contrast/results.json) contain 198 cases, 172 active after
inactive disabled controls are excluded. Pending rows evaluate nominal active
indicator ink; the 32% trail cells are decorative, not text. Reference surface PNGs
are retained. Actual focus and field edges are measured in
[nontext.json](contrast/nontext.json) with their adjacent panel pixels.

## Thresholds and result

- Project APCA targets: absolute Lc **75 body / 60 UI / 45 incidental**, using
  installed apca-w3 0.1.9. These are project role floors, not full APCA
  font-size/weight conformance. **12 active cases fail**.
- [WCAG 2.2 text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html):
  **4.5:1** normal-text comparison; inactive controls exempt. Every measured active
  text pair passes, minimum **4.5187:1** (dark destructive pressed). Small text and
  anti-aliasing still deserve visual review; this is not a full WCAG audit.
- [WCAG 2.2 non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html):
  **3:1** for necessary control-boundary/state information. Empty bordered fields
  at rest measure **1.275:1 light / 1.201:1 dark** against their panel and fail that
  boundary target. Focus edges pass at **3.130 / 7.385:1**; invalid edges pass at
  **6.251 / 6.141:1**. Pale halos alone are not counted as sufficient focus cues.

| Actual dark role | Worst APCA Lc | Target | Text ratio range |
| --- | ---: | ---: | ---: |
| Destructive action, rest/hover/pressed/focus/pending | 42.77–46.00 | 60 | 4.52–5.63 |
| Derived error action, rest/hover/pressed/focus/pending | 45.82–47.99 | 60 | 5.48–6.58 |
| Card description, text-2 on page | 67.99 | 75 | 10.16 |
| Dialog description, text-2 on panel | 67.25 | 75 | 9.48 |

The destructive material and secondary description roles are source-exact.
The derived error action deliberately reused fail-text, so it inherits that
limitation. Source fidelity and the project contrast targets conflict here.

## Decision and limitations

The user requested **a separate proposal to adjust the shared colors** on
11 December 2026. [COLOR-PROPOSAL.md](COLOR-PROPOSAL.md) supplies candidate shared
roles, measured outcomes and visual comparison. **No candidate is applied and no
exception has been accepted.** Contrast acceptance remains open.

The initial non-text probe sampled the halo row as the edge at a fractional
coordinate. Its output is retained as `nontext-initial-sampling.json`; final
measurement locates and verifies the rasterized opaque edge against its computed
color before comparing it. Initial foreground scope-query failure and later
successful output are retained separately. These are harness corrections, not
changes to the source colors.

Coverage does not establish every content combination, browser, font-size/weight
pair, graphical state, screen-reader experience or all-source-component conformance.
Derived borderless/ghost fields intentionally lack a resting perimeter and require
appropriate contextual affordances; the bordered-field edge measurements do not
certify those compositions. Do not turn a passing text-ratio table into a blanket
WCAG or APCA claim.
