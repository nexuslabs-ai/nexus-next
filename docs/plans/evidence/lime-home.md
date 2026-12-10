# Lime Home evidence

9 December 2026. Local example: `/playground/product/lime`.

**Result:** the Home layout fits existing nxds spacing and size tokens.
The reference and nxds versions have equal geometry. Identity-specific glow,
type adjustments and component styling remain local. No core change is justified
by this case alone.

## Comparison

| Live reference                                   | Local reference palette                       | nxds tokens                            |
| ------------------------------------------------ | --------------------------------------------- | -------------------------------------- |
| ![Reference Home](lime/reference-home-light.png) | ![Local reference](lime/local-home-light.png) | ![nxds Home](lime/nxds-home-light.png) |

All three crops show a 320 × 293 CSS-pixel Home at device pixel ratio 2.
The live reference viewport was 1816 × 1072. Local captures used 1280 × 1000.
The containing docs page differs; the product's fixed-width composition does not.
This is a measured layout comparison, not a pixel-diff or complete motion-fidelity claim.

| Measurement                                | Live reference                                       | Both local versions |
| ------------------------------------------ | ---------------------------------------------------- | ------------------- |
| Home                                       | 320 × 293px                                          | 320 × 293px         |
| Section gaps                               | 28px                                                 | 28px                |
| Greeting / balance / actions / fund groups | 32 / 66 / 72 / 39px                                  | 32 / 66 / 72 / 39px |
| Balance type                               | 36px, 42px line height, 600 weight, −0.36px tracking | Same                |
| Round actions / avatar                     | 48px / 32px                                          | Same                |
| Meter                                      | 320 × 8px                                            | Same                |
| Fixture                                    | $2,481.20 balance; $290 of $480 saved                | Same                |

Source: [Lime Home](https://design.how/systems/lime#home), inspected in the live
browser. Light and dark color values came from its
[published theme](https://design.how/r/lime/theme.json). Dark is a reproduction
of those published values; a live dark reference screenshot is not retained here.

Hanken Grotesk is supplied through the existing appearance font settings.
The local Latin WOFF2 matches the font used by the reference. It is self-hosted
under `apps/docs/public/fonts/lime/`, with its SIL OFL license alongside it.
Sources: [font asset](https://fonts.gstatic.com/s/hankengrotesk/v12/ieVn2YZDLWuGJpnzaiwFXS9tYtpd59CxCis4.woff2),
[license](https://github.com/google/fonts/blob/main/ofl/hankengrotesk/OFL.txt).

## Reuse and remaining local decisions

Implementation: `apps/docs/app/_workspace/product/lime/`.
Both previews share `LimeHome`, fixture data and layout. Only palette mappings
change. This prevents composition changes from being mistaken for token limits.

| Part          | Reused nxds capability                                                     | Local decision and reason                                                                                     | Classification                                           |
| ------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Composition   | Spacing utilities: 80 = 320px, 7 = 28px, 8 = 32px, 2.5 = 10px              | Product hierarchy and ordering                                                                                | Keep local                                               |
| Colors        | Background, foreground, muted, secondary, control, primary and focus roles | Reference preview retains Lime's literal palette. Token preview uses the engine's palette from seed `#e4f222` | Intentional identity difference                          |
| Font          | Provider UI/heading font preferences, size and weight tokens               | Supply Hanken Grotesk and its license                                                                         | Consumer configuration                                   |
| Type rhythm   | 4xl = 36px, semibold, body and label recipes                               | Balance line height 42px, tracking −.01em; fund label line height 1.5                                         | Keep local; watch for repeated type-recipe needs         |
| Round actions | Public Button, icon-lg size, full radius, native button and focus behavior | Zero border/padding, 20px supplied SVGs, .95 pressed scale                                                    | Local component recipe                                   |
| Glow          | Button behavior underneath                                                 | Gradient layers, highlight colors and inset shadows. Glow off exposes the native token fill                   | Signature effect; keep local                             |
| Avatar        | Public Avatar and AvatarFallback, small size                               | Remove the default hairline with `after:outline-0`                                                            | Watch repeated decoration opt-outs; no core proposal yet |
| Savings meter | Spacing, radius, motion and color tokens                                   | Local bounded-value `role="meter"` with value text. Shared Progress has task-progress semantics               | Candidate component only if another case needs it        |
| Amount flow   | Public Dialog, Button, Input and Label                                     | Local validation, receipts and balance arithmetic                                                             | Product behavior                                         |
| Playground    | Workspace layout, field helpers, narrow-screen Sheet, appearance provider  | Lime schema, storage key and validated iframe channel                                                         | Example infrastructure                                   |

No private nxds component source was copied. The avatar's pseudo-element styling
is a coupling to its decoration implementation and is recorded as such.
The existing iframe pattern is reused locally; it was not generalized into a
new shared framework during this experiment.

The header, actions, meter and fund are product content. The surrounding docs
frame is presentation. Add, Send and Request open **local demo dialogs**;
these dialogs do not claim fidelity to an observed reference workflow.

## Checks performed

- Docs production build, docs TypeScript checks, scoped ESLint and Prettier passed.
- Both modes preserve the measured geometry. Hanken Grotesk loaded locally.
- Glow on/off preserves geometry. Preview mode does not change the parent theme.
- Add increases the shared balance; Send decreases it; Request leaves it unchanged.
- Zero, negative and over-precision amounts fail validation. Send rejects amounts
  above the available balance. Error and disabled-processing fixtures work.
- Dialog Tab focus stays within the dialog, Escape closes it, and closing restores
  focus to the action. The first immediate focus assertion ran before closure
  settled; waiting for restored focus passed without a product change.
- Reset restores the fixture, closes open dialogs and preserves the selected mode.
  Reload restores the experiment. Blocked storage still permits in-memory changes.
- 1280px, 1536px and 390px layouts work without horizontal overflow. Narrow-screen
  customization opens in the existing Sheet. Long names, long fund labels and
  $1,000,000 amounts fit at 390px. CSS zoom 200% passed a layout check.
- Preview routes `/preview/lime`, `/preview/lime/` and `/preview/lime.html` return
  SAMEORIGIN framing. The playground retains DENY. The docs CSP inventory passed.
- The Sodium page and its token preview still render. Example navigation works.
- All 229 files in the pre-change core/component/token baseline retain their
  hashes. This turn changed no files under `packages/`.

Browser checks were temporary scripts, following the repository's no-docs-app-tests
rule. Retained images: [dark Home](lime/nxds-home-dark.png),
[dark dialog](lime/nxds-dialog-dark.png), [mobile stress case](lime/nxds-stress-mobile.png).
The native dialog measured 384 × 246px inside a 974 × 420px preview viewport.

Guidance used: `modern-web-guidance` version `2026_09_04-7de96777`, retrieved
`forms` and `dialog` guides. Decision: reuse nxds Dialog and labeled native forms,
validate on submit and focus invalid input. Keyboard and validation browser checks
verified that decision. No feature detection or preference queries were added.

## Limits and next evidence

- The reference's animated glow on hover is not reproduced. Resting glow is local;
  pressed scale is included. The example explicitly sets reduced motion.
- The palette difference is intentional. Matching Lime's exact colors would need
  a local palette mapping, not a new layout or a global token change.
- Keyboard checks are not a screen-reader or full contrast audit. Screen-reader
  announcement, local glow/meter contrast, actual browser zoom and enlarged text
  remain unverified. No full accessibility pass is claimed.
- The amount dialog probes nxds behavior. A full common companion-control strip
  across all directions is still planned.
- This tests one Home composition, not the whole Lime system or any possible UI.

Next, run Quartz against the same core baseline. Compare recurring typography,
decoration opt-outs and semantic component needs before proposing shared changes.
