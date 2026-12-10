# Sodium product playground: phases 1–3

Scope: a faithful backfill example in both modes, an isolated preview, appearance
and example controls, browser persistence, and Reset to Sodium. Automatic job
progress, Pause/Resume behavior, shared-component promotion, and agent handoff are
later phases.

## Reuse and boundaries

- Reuse WorkspaceLayout, navigation, Card, Button, Input, NativeSelect, Label,
  Switch, the appearance provider, shape tokens, and appearance sanitization.
- Keep the segmented progress, geometric status marks, connected steps, animation,
  and Sodium colors inside the backfill block.
- The host owns the experiment and browser storage. The iframe receives validated
  state from its own parent and origin. The block has no storage or iframe API.
- DocsAppearance supplies the existing docs runtime to both docs route groups.
  The preview has a separate provider. No nested providers share one document.
- Only the backfill preview route gets SAMEORIGIN framing and a corresponding
  report-only CSP exception. Static header overrides detach inherited values
  before setting the narrower value.
- The default block explicitly has no shadow: nxds's flat preset still has a
  shadow. Elevation controls opt into the existing nxds shadow scale.
- Backfill stays a source block, not a new shared package component export. The
  docs import exception permits only this block's source folder. React 18 is
  generated from React 19 source.

## Reference

https://design.how/systems/sodium
https://design.how/r/sodium/run-progress.json
https://design.how/r/sodium/theme.json

The baseline is a 384px block with a 277px panel, 38px header, 8px segmented
progress, 26px action, one-pixel borders, no shadow, and the reference fixture
(812/1240 partitions, 48.2M rows, 12/16 workers). The button remains presentational
until working behavior is implemented. Reference code is not imported as a
second component library.

Commit Mono and Inter Display regular subsets are self-hosted in
apps/docs/public/fonts/sodium, with the OFL notices supplied alongside them at
https://design.how/fonts/sodium/. No external font request is required at runtime.

## Guidance

Source: modern-web-guidance search "isolated iframe preview responsive controls
state persistence"; retrieved form-factor-adaptation and forms; bundled
.agents/skills/modern-web-guidance/guides/css/size-aware-styling.md.

Decision: reuse nxds's wide aside/narrow sheet; use a container query for step
contents, label every field, allow long text to wrap, and use explicit reduced
motion. nxds policy overrides device queries and feature-detection fallbacks.

Official API fallback (the configured docs MCP tool was unavailable):
https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage
https://developers.cloudflare.com/workers/static-assets/headers/

Verification: rendered desktop and 390px mobile, customization and reload,
light/dark isolation, reset retaining mode, storage denied, 200% CSS zoom, block
stories with accessibility checks on React 19 and React 18, and static build.
Check the implementation chat for actual pass/fail results; this list defines the
verification scope, not a claim that unfinished checks passed.

## Verified implementation

- Production docs export completed, including markdown and release-registry output.
- Docs and React typechecks, changed-file lint, formatting, and diff checks passed.
- All 14 backfill story checks passed across React 19 and generated React 18.
- Browser checks passed for a 384 × 277px baseline panel, both modes, independent
  colors, typography/shape changes, reload persistence, mode-preserving reset,
  390px mobile controls, 200% CSS zoom, denied storage, and standalone loading.
- Existing docs appearance remained independent. The preview contains no docs
  appearance bootstrap, and no runtime page errors occurred in the checked flows.
- Local Cloudflare responses verified SAMEORIGIN on the preview and DENY on its
  host; the CSP inventory audit passed.

The preview is local. No release catalog was changed or published. Automatic job
behavior and consumer/agent installation verification remain later phases.

## nxds token comparison

A second preview sits directly below the Sodium preview. It shares validated
experiment data, including run status, counts, metrics, and steps. It inherits
the host's nxds appearance; Sodium palette, font, width, and spacing overrides
remain isolated in the original iframe.

The comparison composes existing Card sections, Badge status variants, Progress,
Separator, and Button. Its own styles use nxds semantic colors, typography,
spacing, and size utilities, with no literal color, font, pixel, or motion
overrides. Layout and status-to-variant mappings remain example composition.
Progress receives a normalized percentage; its accessible value text preserves
the partition counts. Actions remain presentational until the behavior phase.

Guidance: modern-web-guidance search "responsive card layout container sizing",
retrieved `card`. Preserve title/content/action source order and article/list
semantics; use intrinsic wrapping inside the card and reuse nxds components
instead of introducing card CSS. Verify desktop/mobile layout, shared data,
site-theme updates, and Sodium appearance isolation in the browser.

Verified: production build, docs typecheck, changed-file lint and formatting;
browser checks for placement below the iframe, shared title/count/status updates,
all six run states, reset, reload, independent Sodium mode, both site themes,
1280px/1536px/390px widths, and 200% CSS zoom. No horizontal overflow or runtime
page errors in these checks. Light and dark/mobile screenshots were inspected.
The build retained the existing non-fatal dynamic OG font fetch warning.

## Controlled Sodium composition test

The third preview, `/preview/backfill-tokens`, keeps the original header,
partition counts above segmented progress, 2×2 bordered metrics, run-ID/action
footer, external connected steps, and attached active-step tab. It shares data,
width, mode, shape, motion controls, and spacing multiplier with the first
preview. Its own appearance provider prevents document-level theme leakage.
The previous comparison is now labeled "nxds component defaults".

Reuse: Card and Button foundations; the original StatusMark and ScrambledText;
the iframe state/font/resize hook; existing appearance provider and fonts.
The third recipe lives in docs during this experiment. It does not add shared
components, token registry entries, or global component selectors.

Mapping:

| Family         | Existing nxds mapping                                                                                                           | Deliberate exception / difference                                                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Colors         | background, container, foreground, muted-foreground, border-default, primary-subtle/foreground/border, status-subtle-foreground | Exact Sodium palette is replaced. Connector ink uses muted-foreground. Palette editor does not override this preview.                                                                |
| Typography     | mono family, xs/xxs sizes, xs/sm line heights, normal weight                                                                    | Title/value uses xs + 1px, tab line height xs − 2px, labels retain .06em tracking. No existing composite is regular mono caps.                                                       |
| Type controls  | Map Sodium's 12px UI baseline to nxds's native 14px scale, whose xs role is 12px                                                | Code font supplies the family for the full recipe. Separate heading/code sizes are not applied. Font asset remains supplied Commit Mono, not built into nxds.                        |
| Spacing        | spacing-0_5, 1, 1_5, 2, 2_5, 3, 4, 5 and 8                                                                                      | Width and spacing multiplier are example inputs. The 38px header and 26px action remain local; other density presets use native token values, not Sodium's custom multiplier.        |
| Shape          | radius-base, borderwidth-default, shadow-sm when enabled                                                                        | Explicit no-shadow and no button press-scale preserve the reference recipe.                                                                                                          |
| Progress       | spacing token mask, foreground/error fill, border track, moderate duration and linear easing                                    | Segmentation still needs local mask markup; shared Progress is continuous.                                                                                                           |
| Steps / motion | Existing small status-mark helpers, token connector sizes/colors                                                                | 22rem content wrapping, pixel mark geometry, reveal/scramble choreography and cycle duration remain local. Hover now uses primary-subtle state colors instead of the white gradient. |

Guidance: modern-web-guidance search "compact card container queries design
tokens", retrieved `design-token-reactivity`. Use existing runtime CSS variables
and density presets; do not adopt its style-query or feature-detection examples,
which conflict with nxds browser policy. Retain the original size-container
wrapping rule and preserve source order.

Validation target: compare baseline geometry with the original at equal width,
verify both light/dark modes and shared data, validate token presence and palette
isolation, inspect 390px/1280px/1536px and zoom, run both React story lanes after
exporting the shared helpers, and verify iframe response headers.

Verified for the controlled test: original and token summary panels both measure
384×277px, with a 38px header, 13px title, 8px/12px header padding, and square
corners at the baseline. Both modes, all six run statuses, shared title/progress,
palette isolation, reload/reset, 390px/1280px/1536px widths, and 200% CSS zoom
passed browser checks with no page errors or horizontal overflow. Dark and
mobile captures were visually inspected with motion disabled.

Production export, docs typecheck, changed-file lint/format checks, React 18
freshness, all 14 existing backfill stories across both React versions, and the
CSP inventory audit passed. The token preview returns SAMEORIGIN while the host
still returns DENY. The initial typecheck overlapped the build deleting generated
types; rerunning after generation passed. No shared token definition was changed.
