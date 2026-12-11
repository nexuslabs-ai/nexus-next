# Shared-color proposal — not applied

Prepared at the user's request on 11 December 2026. **The running app, shared
recipes, specification and spec hash are unchanged.** Candidate CSS exists only
under `docs/phase-5/color-proposal/` and is injected into temporary audit pages.

## Proposed changes

| Shared role | Current source value | Candidate | Where it changes the result |
| --- | --- | --- | --- |
| Dark fail-text | `#ff6b57` | **`#ffa99d`** | Destructive and derived error Button labels/indicators; semantic error-subtle foreground consumers |
| Dark text-2 | `#c4c0b6` | **`#d5d2ca`** | Card/Dialog descriptions, metadata, quiet Button labels and other consumers of this shared secondary-text role |
| Field rest/hover edge, light | `#e2dfd5` / `#ecebe5` | **`#8a8478`** for both | Reuse existing Sodium line-control on shared bordered Input/InputGroup and hovered field edges |
| Field rest/hover edge, dark | `#2c2a25` / `#36332d` | **`#736d61`** for both | The dark line-control role; same shared field coverage |

The proposed text values are the smallest rounded sRGB interpolation toward white
that clears the measured worst-case target with roughly 2 Lc headroom. They are
reviewable authored constants, not a runtime color derivation algorithm. Existing
focus/invalid edges, fills, gradients, accent, typography and geometry stay source
values. Borderless/ghost resting edges remain intentionally transparent; this
proposal does not claim to solve their contextual affordance requirements.

## Measured comparison

| Case | Current | Candidate | Target |
| --- | ---: | ---: | ---: |
| Dark destructive, worst pressed state | Lc 42.77 | **Lc 62.27** | 60 |
| Dark error, worst state | Lc 45.82 | **Lc 65.32** | 60 |
| Dark Card description | Lc 67.99 | **Lc 78.60** | 75 |
| Dark Dialog description | Lc 67.25 | **Lc 77.86** | 75 |
| Light field rest edge vs panel | 1.275:1 | **3.553:1** | 3:1 |
| Dark field rest edge vs panel | 1.201:1 | **3.351:1** | 3:1 |

The candidate passes all **172 active foreground checks** under the selected
APCA role floors and the 4.5:1 text comparison. Its eight measured field-edge
states pass the 3:1 boundary target. [Foreground evidence](color-proposal/contrast/results.json)
and [edge evidence](color-proposal/contrast/nontext.json) use the same production
raster method as the [current-color audit](CONTRAST.md). These are bounded checks,
not full APCA typography or WCAG conformance. A future body-text use of fail-text
would need the body target rather than assuming its UI result is sufficient.

## Visual comparison

The candidate makes red actions noticeably lighter and makes empty fields easier
to locate. Secondary text becomes brighter; its distinction from primary text is
smaller, so this hierarchy tradeoff needs design approval.

| Current source | Candidate |
| --- | --- |
| ![Current dark destructive actions](color-proposal/source-dark-destructive.png) | ![Candidate dark destructive actions](color-proposal/candidate-dark-destructive.png) |
| ![Current dark editor](color-proposal/source-dark-editor.png) | ![Candidate dark editor](color-proposal/candidate-dark-editor.png) |
| ![Current light editor](color-proposal/source-light-editor.png) | ![Candidate light editor](color-proposal/candidate-light-editor.png) |

The first preview-only edge override lost to the authored dark selector's
specificity. The final candidate addresses both light and dark scope selectors;
the measured first attempt is retained in `nontext-first-candidate.json`.

## If approved

1. Record these as explicit **Nexus Next accessibility adaptations of Sodium**.
   Preserve the upstream source manifest and exact source evidence; stop describing
   affected colors as source-exact. Add the adaptation to the visual specification
   and requirement/evidence mapping rather than editing generated CSS alone.
2. Apply the authored roles through the shared generator/bindings and recipes,
   covering both inline and portal scopes. No screen color patch or new runtime
   environment branch is needed. Verify disabled, read-only, hover, invalid and
   grouped field precedence and all affected secondary-text consumers.
3. Rerun ledger/coverage, builds/types/lint/stories, source/derived visual review,
   real rendered contrast and integration. Update the spec hash only after the
   affected requirements and evidence are recorded, per AUTHORING.md.

This proposal is ready for review. It does not accept an exception, apply colors,
close the contrast gate, change the iPhone text-size policy or authorize Lime work.
