# Phase 4 design review — 11 December 2026

Implementing-agent review against pinned Dialog, overlay, theme and portal source.
Accepted for the local Phase 4 scope; this is not user or upstream sign-off.

Inspected [light desktop](dialog-light-1280.png),
[dark narrow](dialog-dark-390.png),
[long dark body at 200% text](dialog-long-dark-390-2x.png), and
[failure fixture](dialog-failure-390.png), alongside computed geometry/motion.

| Treatment | Review decision |
| --- | --- |
| Surface/scrim | Warm panel over exact 32% ink / 64% black scrim. Square edge, no blur, no elevation. Accepted in both modes |
| Header | Mono title and version share the Frame rhythm. The close glyph ends on the same 12px inset as body content. Optional columns exist only when their parts do; the retained description can occupy a second row. Accepted adaptation of the existing API |
| Narrow and enlarged | Panel retains 16px side clearance. At 200% text the title truncates visibly while keeping its full accessible name; header grows, metadata and close remain visible. Footer actions wrap and remain reachable. Accepted; it does not claim arbitrary unbounded header content fits |
| Body scroll/focus | Body scrolls under fixed header/footer. The final focused field retains at least 3px clearance on each side in the measured cases; its halo is visible. Native scrollbars and 12px scroll-padding are deliberate |
| Motion | Opacity-only 160/120ms matches source timing. Panel has distinct entry/exit curves; scrim retains the compiled Tailwind ease-out curve. Reopening interrupts the exit without duplicated layers. Reduced motion stops the transition |
| Existing composition | Generated title/description/body, Fragment-composed parts, hidden close control, direct title without an explicit header, native ref and naming contracts all pass behavior stories |

Shared Button and Input provide control material and state styling. No component
appearance overrides are added to the gallery. Invalid/pending/failure/success
are explicit local fixtures, not a new async product flow. Their plain alert/status
copy does not claim Sodium's optional error-row controller has been implemented.

The initial 21px close-target capture remains for transparency; final evidence
measures the corrected 26px target. This review does not establish composited APCA,
real-phone zoom behavior or full assistive-technology accessibility.
