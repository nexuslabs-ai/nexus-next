# Lime contrast findings

Measured against the production build on 11 December 2026. Exact source colors
remain in place. This report records unresolved acceptance findings; it does not
certify APCA or WCAG conformance.

## Method

Chromium rasterizes the real surfaces, including gradients, transparent controls
and parent fills. Nominal foreground comes from computed CSS; glyph paint is
hidden for background sampling. A central interior strip excludes rounded edges
and border paint. The conservative minimum over that strip may occur away from
the glyph footprint. It is not an antialiased-text-pixel contrast calculation.

`apca-w3` 0.1.9 uses absolute Lc with project floors: body 75, UI 60, incidental 45.
These project floors are not a full APCA font-size/weight conformance model.
WCAG normal-text comparison uses 4.5:1. The 156 cases include 134 active pairs;
22 inactive controls are exempt. Pending visuals are measured conservatively even
though their text is visually replaced and the native button is disabled.

## Final text findings

12 active pairs miss the APCA project floor. One active pair misses the WCAG
comparison. All other measured active pairs meet those respective thresholds.

| Pair | Absolute Lc | Floor | WCAG ratio |
| --- | ---: | ---: | ---: |
| light/button/destructive/hover | 74.18 | 60 | 4.278 |
| dark/button/destructive/rest | 40.74 | 60 | 5.315 |
| dark/button/destructive/hover | 46.51 | 60 | 6.242 |
| dark/button/destructive/pressed | 38.26 | 60 | 4.951 |
| dark/button/destructive/focus | 40.74 | 60 | 5.315 |
| dark/button/destructive/pending | 40.74 | 60 | 5.315 |
| dark/button/error/rest | 56.17 | 60 | 7.570 |
| dark/button/error/hover | 56.17 | 60 | 7.570 |
| dark/button/error/pressed | 56.17 | 60 | 7.570 |
| dark/button/error/focus | 56.17 | 60 | 7.570 |
| dark/button/error/pending | 56.17 | 60 | 7.570 |
| dark/card/description | 71.28 | 75 | 10.296 |
| dark/dialog/description | 70.64 | 75 | 9.753 |

The light destructive hover passes the project APCA floor but falls below 4.5:1.
Dark destructive/error and supporting descriptions pass the WCAG comparison but
miss their APCA floors. Error is a derived style using source danger material.

## Field boundaries

| Mode | Resting edge vs outside | Focus | Invalid |
| --- | ---: | ---: | ---: |
| light | 1.591 | 3.945 | 4.634 |
| dark | 1.559 | 10.406 | 4.222 |

Resting field edges fail the 3:1 comparison in both modes. Focus and invalid
edges exceed it. The test uses an empty editable field, so text is not used as an
alternative boundary cue. This is scoped nontext evidence, not a full 1.4.11 audit.

## Evidence and corrections

- Final measurements: [text JSON](contrast/results.json) and [nontext JSON](contrast/nontext.json).
- `initial-rounded-edge-contamination.json` retains the superseded sampling run.
- `before-pressed-layer-fix.json` retains the run that exposed simultaneous
  hover/pressed layer specificity. The CSS and state check now cover that case.
- Earlier placeholder readings used the body tier; the final run uses incidental.
- No color correction or proposal was applied. Any source-color deviation would
  require a separately reviewed decision. Real-iPhone evidence remains deferred.
