# Authoring a look

This local React 19 pilot selects one look in source. Markdown is the agent's
specification; it is never parsed at runtime. SODIUM.md retains its original
source-inspection status text to preserve the acknowledged snapshot; current
implementation/acceptance status lives in docs/phase-5 and the implementation plan. Start with AGENTS.md and the current
phase authorization. Do not edit original Nexus, configure a remote or publish.

## Follow the evidence

1. **Pin the source.** Read the entire visual specification and relevant retained
   source files. Keep response/file hashes and licenses. Record conflicts between
   prose and executable declarations; do not silently invent missing values.
2. **List affected requirements.** Connect each changed prose rule, role, part,
   variant and state to its implementation and a check in the coverage record.
   Include mode, preferences, anatomy and behavior differences.
3. **Map roles.** Reuse semantic names where their meanings match. Fields and
   panels need different bindings. Keep identity-specific roles local to the look;
   do not derive authored colors from a seed or approximate missing values.
4. **Author complete recipes.** `packages/react/src/looks/active-look.ts` selects
   the component-owned `looks/lime.recipe.ts` files (Sodium is retained). Recipes own presentation,
   including layout. Components keep native semantics, refs, events and behavior
   necessities. Recipes never import renderers. Foundations supply values and
   utilities, never component selectors. Every agreed key needs a value.
5. **Exercise component cases.** Use story play functions for consumer behavior,
   and the internal bare recipes for the selected behavior subset. Check CSS
   discovery, emitted variable dependencies, density independence and scoped
   portals. Bare behavior is not a visual accessibility certification.
6. **Review derived styles.** Compare each extension beside its source-exact
   relatives in both modes and relevant states. Record rationale, captures,
   measurements, reviewer and outcome. A label saying “derived” is not acceptance.
   A new shared part/variant needs contract review; new anatomy may require
   component work. Do not promise arbitrary structure through CSS.
7. **Compose a screen.** Use shared components, content, layout and callbacks.
   Run the identity-lab appearance rule. Its scope also covers the Pipeline
   settings composition. Do not repair colors, typography, borders, geometry or
   internal selectors in screen code. Use explicit props and layout strings;
   opaque class expressions, prop spreads and inline style are rejected on the
   covered components, including direct `asChild` children.
8. **Record evidence before acknowledging the spec.** Update coverage and design
   review, run relevant rendered, keyboard, contrast and real-device checks, and
   retain failures and limitations. Only then run `pnpm sodium:generate` to update
   the generated foundations and `packages/core/src/looks/sodium/spec-hash.ts`.
   `pnpm sodium:check` verifies Sodium freshness. For Lime, `pnpm lime:generate`
   emits foundations without acknowledging review; after recording evidence run
   `node packages/core/scripts/generate-lime.mjs --acknowledge`. `pnpm lime:check`
   and the ledger/coverage tests detect drift. Keep limitations in the review even
   when acknowledging an implemented specification. Hash equality detects drift, not correct
   interpretation, role choice, accessibility or complete implementation.

## Where things live

```text
recipes/SODIUM.md                  Exact source-backed specification
recipes/sources/sodium/            Pinned responses, manifest and licenses
packages/core/src/looks/sodium/    Foundation bindings, ledger, spec hash
packages/tailwind/looks/sodium.css Generated scoped foundation CSS
packages/react/src/looks/         Active selection, scope, bare test recipes
packages/react/src/preferences/   Explicit identity-independent preferences
packages/react/src/components/    Behavior + per-component recipe contracts/looks
packages/react/src/patterns/
  pipeline-settings/              Four-family composition + behavior stories
apps/identity-lab/                 Local gallery and one-shot save fixture
docs/phase-5/                     Integration, contrast and acceptance evidence
```

## Activate and compose locally

The runnable example is `apps/identity-lab/src/pipeline-proof.tsx`. It wraps the
same `PipelineSettings` composition in light/dark `LookScope`s, supplies an async
callback and passes explicit preferences. Its Card summary, Input fields, Button
trigger and Dialog form share the selected recipes. The one-shot failure fixture
is lab code. The composition accepts `onSave(value): Promise<void>` and owns local
saved/draft state. It is an example, not a published generic persistence API.

```tsx
import { LookScope } from '@/looks/look-scope';
import { PipelineSettings } from '@/patterns/pipeline-settings/pipeline-settings';

export function Example() {
  return (
    <LookScope mode="dark" preferences={{ reduceMotion: true }}>
      <PipelineSettings onSave={async (settings) => { console.log(settings); }} />
    </LookScope>
  );
}
```

Here `@/` is the lab's explicit alias to `packages/react/src/`, not a portable
package API. The lab CSS imports `@nxds/tailwind`, React's component CSS and
`@nxds/tailwind/looks/lime.css`; source discovery includes the recipes and app.
Use the existing Vite/TypeScript configuration as the complete local setup.

## Packaging boundary

All active packages remain private. `pnpm build:packages` builds core first, then
React; `pnpm typecheck:packages` checks emitted core declarations and React source.
Local package consumers can import components from `@nxds/react`, LookScope from
`@nxds/react/looks`, preferences types from `@nxds/core/preferences`, and CSS from
`@nxds/react/styles.css` plus `@nxds/tailwind/looks/lime.css` and the Tailwind
foundation entry. Load the selected look's licensed fonts: Hanken Grotesk for Lime; Inter Display and Commit Mono for Sodium.
The Pipeline example is source-only and is not exported from the package root.

Copying one renderer alone is insufficient: it imports its visual context,
contract, active look, shared foundation classes, scope/portal/preferences and
other behavior dependencies. Follow the actual import graph or use the local
workspace packages. Preserve component-owned CSS (`@property`, pending mark and
Dialog presence keyframes), source discovery and fonts. The old CLI/distribution
pipeline is reference material; this phase does not publish or promise a new
standalone installer. A future distribution needs a separate name/API decision.

## Verification and next identities

Run `pnpm build`, `pnpm typecheck`, `command pnpm run lint`, `pnpm test`,
`pnpm build:packages`, then `pnpm typecheck:packages`. See `docs/phase-5/README.md`
for production proof commands. Test actual composited pairs; the inherited
appearance-engine contrast audit and axe's contrast exclusions are not Sodium
evidence. Keep exact source conflicts visible and request a design decision
instead of silently changing source colors. Do not substitute emulation for an
iPhone check or claim a screen-reader study.

The original sequence waited for Sodium acceptance. On 11 December 2026 the user
separately authorized this fresh-chat Lime proof while deferring the phone check
and setting aside the color proposal. This explicit exception does not mark
Sodium acceptance passed. Phase 6 pins Lime's own Markdown, registry responses,
license and font assets; its source mappings and derived review live in
`docs/phase-6`. The original Sodium recipes and source evidence remain unchanged.

Lime actually specifies rounded geometry, press scale and a restrained button
glow. It does not specify decorative blur. Keep unsupported source variants and
derived adaptations explicit; the same five-family behavior contract does not
cover every upstream component or arbitrary anatomy. Stop after the Lime proof;
synthetic stress cases and rollout need separate authorization.
