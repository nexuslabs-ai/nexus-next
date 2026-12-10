# Quartz Prompt release evidence

9 December 2026. Local example: `/playground/product/quartz`.

**Result:** nxds supports the reference's 448 × 646px panel composition without
core changes. Typography recipes, compact sizing and decoration adjustments repeat
earlier findings. The continuous countdown bar reuses Progress directly.

## Visual comparison

| Live reference                                  | Local reference palette                         | nxds tokens                           |
| ----------------------------------------------- | ----------------------------------------------- | ------------------------------------- |
| ![Quartz reference](quartz/reference-light.png) | ![Local Quartz palette](quartz/local-light.png) | ![nxds Quartz](quartz/nxds-light.png) |

Source: [Quartz Prompt release](https://design.how/systems/quartz#prompt-release),
inspected live. Palette and typography values were checked against its
[published theme](https://design.how/r/quartz/theme.json).

Both local versions share the same component, data, font and layout. The live
reference uses licensed Quartz Sans and Quartz Mono faces. Its theme explicitly
says those faces are excluded and require the consumer's own license. The local
test uses the already bundled Geist Variable instead. No proprietary fonts were
downloaded or redistributed. This is a font limitation, not an nxds limitation.

The live countdown continues running. Its retained screenshot shows 29:31; the
local fixture freezes at 2:45 so controls and comparisons are repeatable. No
background clock runs. The Advance control simulates 30 seconds passing.

| Baseline geometry, CSS pixels | Live reference               | Both local versions |
| ----------------------------- | ---------------------------- | ------------------- |
| Whole example                 | 448 × 646                    | 448 × 646           |
| Panel heights                 | 178 / 270 / 174              | 178 / 270 / 174     |
| Panel gaps                    | 12                           | 12                  |
| Headers                       | 40 high                      | 40 high             |
| Inset bodies                  | 440 wide; 94 / 226 / 90 high | Same                |
| Rollout rows                  | 56 / 58 / 56 / 56 high       | Same                |
| Footer actions                | 28 high                      | 28 high             |
| Countdown track               | 408 × 4                      | 408 × 4             |
| Outer / inner corners         | 10 / 6                       | 10 / 6              |

These measurements establish the container layout, not pixel-identical glyphs,
button widths or icon paths. Captures use Chromium at device pixel ratio 2.
The live reference viewport was 1816 × 1072; local crops used 1280 × 1000 with
the same 448px product width.

## Reuse and overrides

Source lives in `apps/docs/app/_workspace/product/quartz/`.

| Part                    | Existing nxds capability                                                               | Local override and why                                                                                                                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Panel shell             | Card, spacing, border roles, radii                                                     | Remove Card's border/shadow. Add an overlay edge, a 4px inset body, and local header/footer composition. This preserves dimensions without border pixels changing layout.                            |
| Corners and width       | Existing 6px radius and 4px spacing; 384px + 64px spacing                              | Compose 10px outer radius and 448px width. No new token needed.                                                                                                                                      |
| Typography              | Provider font settings, 12px/14px size and 16px/20px line-height tokens, normal weight | Metadata uses 13px = 12px + 1px, 18px line height and 380 weight. Body uses 340 weight. Labels combine 14px with 16px line height. These are Quartz recipes.                                         |
| Actions                 | Public Button, native keyboard behavior, focus, disabled state                         | Override size to 28px, padding to 12px and labels to regular weight. Match the compact footer. Press scale is .98.                                                                                   |
| Button material         | Token colors plus Button behavior                                                      | Local gradient, inset edge and highlight shadows. The material toggle removes these without changing geometry. The highlights remain literal white/black; shadow colors follow the selected palette. |
| Version / paused badges | Public Badge                                                                           | 20px version tag, 24px paused label, regular case and weight. Paused uses an inset edge.                                                                                                             |
| Rollout                 | Token spacing and status colors                                                        | Ordered list, connector, four small SVG marks and workflow text. Glyph paths are locally drawn approximations.                                                                                       |
| Countdown               | Public Progress                                                                        | 4px height, square ends, and a scoped `--nx-color-primary-background` assignment to the warning role. No internal slot selector or copied component.                                                 |
| Palette                 | Container/background, foreground/muted, borders, primary-subtle, warning/error roles   | Primary actions use foreground/background to retain Quartz's monochrome action convention. The violet seed colors the version badge. Three reference ink levels map to two nxds text roles.          |
| Playground              | Workspace, form helpers, appearance provider, Sheet, iframe transport pattern          | Quartz-specific data validation and storage/channel identifiers. Reset never clears other directions.                                                                                                |

The local reference palette preserves the measured cool navy colors. The nxds
version uses native semantic colors, so its frame is more neutral and its warning
fill differs. Neither difference demonstrates a layout limitation.

The button material is a local approximation of Quartz's layered keys. The exact
reference hover and shadow transitions are not claimed as matched. Motion is
explicitly reduced in the preview. Palette and layout fidelity are assessed
separately from glyph and material fidelity.

## What repeats across the three cases

| Cause                    | Sodium                                         | Lime                                               | Quartz                                           | Direction suggested by evidence                                                                                |
| ------------------------ | ---------------------------------------------- | -------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Typography recipes       | 13px mono, caps tracking, special line heights | Balance line height/tracking and fund-label rhythm | 13px metadata, 340/380 weights, compact labels   | Investigate configurable type recipes or documentation. Do not add every literal as a token.                   |
| Compact component sizes  | 26px action, 38px header                       | 48px action and 32px avatar already fit            | 28px action and 20px badge need class overrides  | Compare compact Button/Badge recipes after Glaze. Lime is evidence that existing sizes also work.              |
| Default decorations      | Remove shadow and press scale                  | Remove Button border and Avatar hairline           | Remove Card border/shadow; add local inset edges | Repeated opt-out decisions. Class overrides work; document recipes before declaring an API gap.                |
| Connected workflow steps | External connected backfill steps              | Not applicable                                     | Connected ordered rollout list                   | A possible reusable composition recipe, not a global timeline token.                                           |
| Signature material       | Segmented progress and terminal treatment      | Glow                                               | Layered compact keys and frames                  | Keep identity-specific appearance local. Repetition of effects does not mean one shared effect is appropriate. |
| Progress semantics       | Local segmented task progress                  | Local bounded savings meter                        | Existing Progress fits countdown                 | No universal missing progress component. Check the specific semantics and appearance first.                    |
| Native palette differs   | Yes                                            | Yes                                                | Yes                                              | Separate exact brand identity from native token output. This is not proof that nxds cannot render the layout.  |

No shared change is proposed for immediate implementation. The strongest
cross-case candidates are typography recipes and compact component recipes.
Decoration documentation is useful too. Run Glaze before deciding which changes
earn a shared API.

## Verification

- Production docs build and docs TypeScript checks passed. Scoped ESLint and
  Prettier checks passed. No app-test suite was committed.
- Measured equality between the two local previews, including dark mode and
  material toggles. Geist was confirmed loaded.
- Pause/resume, manual rollback, simulated error and error recovery work in both
  previews. Advancing the paused fixture to zero rolls back. Resuming stops the
  countdown simulation. No deployment, API or external service is connected.
- Native keyboard Space and Enter activate actions. Focus-visible uses a 2px
  outline. Rolled-back actions are disabled.
- Reset preserves mode and restores fixtures. Reload restores edited data.
  Blocked storage still allows in-memory edits. Other examples' storage remains
  separate.
- 390px, 1280px and 1536px widths have no horizontal page/preview overflow.
  Long titles/descriptions retain the reference's truncation strategy; full text
  remains in the DOM and title attribute. Mobile controls use the existing Sheet.
  CSS zoom 200% passed a layout check.
- Named Quartz preview routes return SAMEORIGIN framing; the playground retains
  DENY. The docs CSP inventory passed.
- Sodium and Lime still render, and navigation among all three examples works.
- All 1,878 pre-existing package files in the per-turn hash baseline are unchanged.
  No files under `packages/` were edited or added for Quartz.

Additional captures: [dark](quartz/nxds-dark.png),
[flat actions](quartz/nxds-flat.png), [mobile stress](quartz/nxds-mobile-stress.png).

Guidance: `modern-web-guidance` search “responsive release workflow status steps
buttons accessible countdown”, retrieved `accessibility`. Applied native Button
keyboard semantics, an ordered list, named progress, a non-announcing timer and
polite state messages. Browser checks verified names, focus and actions. nxds's
environment policy overrides the guide's forced-colors and input-device queries;
none were added. The CLI reported the skill snapshot as outdated; the current
retrieved guidance was used without changing installed skills.

Limits: no full contrast or screen-reader audit, no actual browser zoom/default
font-size check, no claim of a complete Quartz component suite. In the first
browser check the error locator also matched Next's empty route announcer;
scoping it to the demo message resolved the test ambiguity without a product fix.
