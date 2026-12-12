# Adapt Claude Design export to independent design systems

Status: open. This issue records future implementation work; it does not enable
publication or change the active React 19 development target.

## Problem

We need to use the systems built from recipes in Claude Design, preserving their
components, appearance and behavior. Keep `packages/claude-design` and
`packages/source-model` for this purpose; inactivity in the current workspace is
not a reason to delete them.

`claude-design` creates the component bundle, styles, tokens, metadata, usage
instructions and previews for the canvas. `source-model` reads component exports,
props, defaults and stories so that the exporter does not require a second,
manually maintained description of each component.

The retained implementation targets the old shared Nexus structure:

- Source discovery and prop extraction read `packages/react`.
- Bundling expects `packages/react-18`, which is absent in this checkout.
- Token export reads the shared core appearance catalogue.
- System naming, component groups and guidance describe the old nxds system.
- Both packages are excluded from the active workspace and are not validated by
  the current pilot checks.

They therefore need adaptation before they can export `systems/sodium` or
`systems/lime`. Their current React 18 target is an implementation fact, not
verification of the target environment's current requirements.

## Work

1. Verify the actual Claude Design import format and canvas runtime requirements
   before changing the exporter. Record the supported React version and required
   artifacts using current documentation or a verified working import.
2. Let source discovery select one independent system. Read its actual component
   exports, props, defaults and examples; do not depend on the old shared React
   export list or invent components that the selected system does not implement.
3. Export that system's generated tokens, styles, fonts, scope and preferences.
   Preserve its light/dark modes, portal styling and chosen brand. Avoid silently
   substituting the shared core appearance engine.
4. Keep React 19 as the authoring target. Provide a tested React 18-compatible
   output where the canvas requires it. Audit refs, context APIs, dependencies,
   portals and JSX/runtime assumptions; changing a version string or transpiling
   syntax alone is not proof of compatibility. Prefer a focused export adapter
   over maintaining a second hand-edited component implementation.
5. Generate system-specific identity, component groups, prop documentation and
   previews from the selected implementation. Keep explicit canvas conversions
   only where the target needs them, and report unsupported props or behavior.
6. Keep the useful source-reading functions. Remove obsolete Vue/parity and old
   website/catalog assumptions only after checking their remaining consumers.
   Decide whether a separate source-model package still earns its boundary based
   on its actual consumers; do not restore dead dependencies merely to build it.
7. Produce local exports for Sodium and Lime and validate them in the actual
   Claude Design environment. Reuse representative screens from the
   [recipe-to-screen evaluation](recipe-screen-evaluation.md) when available;
   a focused export proof can proceed independently.

## Acceptance

- [ ] Selecting Sodium or Lime creates a distinct, complete local export without
      requiring the missing shared React 18 source tree.
- [ ] Exported metadata and examples match the selected system's implemented API;
      unsupported components and canvas conversions are explicit.
- [ ] The exported runtime loads without React conflicts or missing assets in the
      verified target environment.
- [ ] Representative screens preserve typography, geometry, colors and hierarchy
      in light and dark modes; compare rendered results with the local system.
- [ ] Keyboard focus, dialogs/portals, input editing, disabled/pending states and
      supported text-size/reduced-motion preferences work in the exported runtime.
- [ ] Export checks detect missing assets and unsupported runtime requirements;
      the applicable React 19 development checks still pass.
- [ ] Local render tests and actual Claude Design import results are reported
      separately. An untested canvas import remains an open acceptance item.
- [ ] Current authoring guidance explains the development target versus the
      export target without restoring general cross-framework parity obligations.

## Boundaries

This is separate from evaluating whether recipes create good systems and screens.
The exporter preserves an implemented design; it does not fix weak recipe guidance.
No npm publication, GitHub push, deployment, universal registry, Vue support or
unrelated original Nexus changes are included. Existing phone and contrast
acceptance gates remain independent. Keep generated artifacts reproducible rather
than committing duplicate source archives.
