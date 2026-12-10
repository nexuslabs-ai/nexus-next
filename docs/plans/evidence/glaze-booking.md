# Glaze booking evidence

10 December 2026. Local experiment: `/playground/product/glaze`.
Core nxds remains unchanged. The same `GlazeBooking` composition renders both
local palettes, with shared fixture state and an isolated appearance provider.

## Result

The live reference and both local previews measure 384 × 307.55 CSS pixels.
The approval card measures 384 × 195.55px, detail rows 36px, header 41.55px,
actions 26px; outer/inner radii are 14/11px. Captures use device pixel ratio 2.
The live page viewport was 1816 × 1072; local checks use 1280 × 1000. The product
container width is fixed, independently of the surrounding page.

| Live reference                          | Local reference palette                   | nxds tokens                   |
| --------------------------------------- | ----------------------------------------- | ----------------------------- |
| ![Reference](glaze/reference-light.png) | ![Local reference](glaze/local-light.png) | ![nxds](glaze/nxds-light.png) |

Sources: [Book a table](https://design.how/systems/glaze#book-a-table), rendered
DOM/computed styles, and the [published theme](https://design.how/r/glaze/theme.json).
The reference font, Glaze Sans / PP Neue Montreal, requires a separate license;
its theme recommends Geist as an open-source fallback. Both local versions use
the already bundled Geist Variable. Local action widths are 68.69/83.66px versus
the reference's 64.70/77.30px. This is a declared glyph-width difference, not a
claim of pixel identity. No proprietary font was copied.

## Reuse and local changes

| Part         | Reuse                                                                                                          | Local choice and reason                                                                                                              |
| ------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Conversation | nxds font settings, 14px/21px rhythm, 384px width and spacing utilities                                        | Message alignment, 85% bubble limit and conversation order are product composition.                                                  |
| Metadata     | DescriptionList and its public item/term/description slots                                                     | Horizontal rows, 13px type, 1.35/1.5 line heights and right-aligned values match the reference.                                      |
| Frame        | Card, spacing/radius primitives and surface roles                                                              | Remove default shadow; 3px inset, 14px outer / 11px inner radii, footer insets. Repeats Quartz nested anatomy.                       |
| Actions      | Button, native disabled semantics and focus behavior                                                           | 26px pill, 12px/1.35 label, .02em tracking, compact padding. Repeats Sodium/Quartz compact sizing.                                   |
| Material     | Success fill/foreground in the token version                                                                   | Local gradient layers, white inset highlights and edge ring. The material switch removes these highlights without changing geometry. |
| Colors       | Background, secondary, container, foreground, muted, success, error, focus, default border and hairline border | Reference palette keeps literal values; native palette intentionally differs.                                                        |
| Behavior     | Existing workspace controls, iframe validation, appearance provider, storage/reset pattern                     | Approve/decline, processing fixture and simulated error. No external booking or payment.                                             |

Correction during implementation: `border-hairline` already exists in the current
core registry. Mapping Glaze's faint lines to `border-default` was an adapter
choice, not a missing-token defect. The final Glaze version uses hairline.
Quartz's earlier line mapping remains recorded; reconsider that mapping before
proposing any additional border role.

Backdrop blur is omitted. [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/backdrop-filter)
marks it Baseline 2024/newly available since September 2024; this repository
requires Baseline widely available features. Gradients and inset shadows provide
the local glass approximation. Animated shine is also omitted. Dark palettes
come from the published theme; no live dark reference screenshot is retained.

## Verification

- Docs production build, docs TypeScript, scoped ESLint/Prettier and CSP inventory passed.
- Identical geometry in both local palettes, both modes and material on/off.
- Geist loaded; 500-weight labels and the hairline token resolve in the browser.
- Keyboard Enter approves, Space declines, focus-visible outline is 2px;
  completed/processing actions are disabled. Errors recover when disabled in controls.
- State synchronizes between frames; reset retains mode and restores fixtures;
  reload persists edits, and blocked storage still allows in-memory changes.
- Long venue/time values wrap; 390/1280/1536px widths and CSS zoom 200% have no
  horizontal page or frame overflow. Mobile controls use the existing Sheet.
- Preview routes use SAMEORIGIN; playground stays DENY. Navigation across all four
  examples works. Earlier examples' full suites were not rerun in this pass.
- All 1,878 package-baseline files are unchanged, with no additions under packages.
- The combined offline artifact passed chapter/case navigation, image loading,
  modal Escape/focus restoration, narrow-width overflow and old-bookmark checks.

The first keyboard decline assertion raced the asynchronous Reset rendering;
waiting until the reset actions were enabled resolved it without a product
change. Artifact image checks initially waited on hidden lazy images; loading
all embedded images explicitly completed the check. Static generation logged an
unavailable fonts.gstatic.com glyph fetch; the build succeeded and the local
preview font was verified loaded.

Guidance: `modern-web-guidance` search “accessible approval action glass button
backdrop filter responsive conversation”, retrieved `card`. Applied native
controls, source order, semantic metadata and container-width adaptation.
Repository no-environment-branching rules override unsupported-feature advice.

Limits: no full contrast or screen-reader audit; CSS zoom does not substitute for
actual browser zoom/default-font testing. No complete Glaze component suite or
universal adaptability claim. Common control probes and the held-out product
brief remain open. All state transitions here are local fixtures.

Additional captures: [dark](glaze/nxds-dark.png), [flat](glaze/nxds-flat.png),
[narrow/long content](glaze/nxds-mobile-stress.png).
