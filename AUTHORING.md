# Authoring a design system

nexus-next holds separate design systems. Each one is built from a Markdown spec
that an agent reads. The Markdown is never parsed at runtime. Start with
AGENTS.md and the current phase authorization. Do not edit original Nexus,
configure a remote or publish.

| System | Where it lives | How it works |
| --- | --- | --- |
| Lime | `systems/lime/` | Self-contained. Colors are generated from one brand color. |
| Sodium | `packages/` and `apps/identity-lab/` | One look selected in source by `packages/react/src/looks/active-look.ts`. |

New systems follow the Lime layout and the [spec template](docs/recipe-template.md).
SODIUM.md keeps its original source-inspection status text. Sodium's current
status lives in docs/phase-5 and the implementation plan.

## Follow the evidence

1. **Pin the source.** Read the entire visual specification and relevant retained
   source files. Keep response/file hashes and licenses. Record conflicts between
   prose and executable declarations; do not silently invent missing values.
2. **List affected requirements.** Connect each changed prose rule, role, part,
   variant and state to its implementation and a check in the coverage record.
   Include mode, preferences, anatomy and behavior differences.
3. **Map roles.** Reuse semantic names where their meanings match. Fields and
   panels need different bindings. Keep roles that belong to one system local to
   that system. List every name that is not an existing nxds name in the system's
   `GAPS.md`.
   - Lime: write each color as a rule in `systems/lime/color/rules.ts`. The
     generator derives every color from the brand color. Do not hand-pick colors
     per brand.
   - Sodium: keep authored values. Do not derive them from a seed or approximate
     missing values.
4. **Author the components.**
   - Lime: each component is one file in `systems/lime/components/<name>/` that
     holds behavior, anatomy and look. Styles shared by states live in
     `systems/lime/styles/`. Each state is written once. A variant points at
     tokens. Offer only the variants and sizes the spec defines.
   - Sodium: `packages/react/src/looks/active-look.ts` selects the
     component-owned `looks/sodium.recipe.ts` files. Recipes own presentation,
     including layout. Components keep native semantics, refs, events and behavior
     necessities. Recipes never import renderers. Every agreed key needs a value.
   - Foundations supply values and utilities, never component selectors.
5. **Exercise component cases.** Use story play functions for consumer behavior.
   Check CSS discovery, emitted variable dependencies, density independence and
   scoped portals.
   - Sodium only: also run the internal bare recipes for the selected behavior
     subset. Bare behavior is not a visual accessibility certification. Lime has
     no bare recipes.
6. **Fill gaps.**
   - Lime: when the spec is silent, choose a value and record it in
     `systems/lime/GAPS.md` with what was missing, what you chose and why. There
     is no review step. Parts the spec does not define stay, are styled by the
     agent and are listed in `GAPS.md`.
   - Sodium: compare each derived extension beside its source-exact relatives in
     both modes and relevant states. Record rationale, captures, measurements,
     reviewer and outcome. A label saying "derived" is not acceptance. A new
     shared part or variant needs contract review. New anatomy may require
     component work. Do not promise arbitrary structure through CSS.
7. **Compose a screen.**
   - Sodium only: use shared components, content, layout and callbacks in the
     identity lab. Run the identity-lab appearance rule. Its scope also covers
     the Pipeline settings composition. Do not repair colors, typography,
     borders, geometry or internal selectors in screen code. Use explicit props
     and layout strings; opaque class expressions, prop spreads and inline style
     are rejected on the covered components, including direct `asChild`
     children.
   - Lime has no screen step. Its lab in `systems/lime/lab/` shows every
     component state, and the same appearance rule covers it.
8. **Generate and check.**
   - Lime: `pnpm lime:generate` writes `systems/lime/styles/tokens.css` for the
     brand color in `systems/lime/brand.config.ts`. `pnpm lime:check` generates
     every listed brand color and confirms each text pair meets its APCA floor
     (75, 60, 45), each field edge and focus outline reaches 3:1, and
     `tokens.css` is fresh. The picked brand color is never changed. If a brand
     color cannot pass, remove it from `systems/lime/color/brands.ts`.
   - Sodium: record evidence first. Update coverage and design review, run
     relevant rendered, keyboard, contrast and real-device checks, and retain
     failures and limitations. Then run `pnpm sodium:generate` to update the
     generated foundations and `packages/core/src/looks/sodium/spec-hash.ts`.
     `pnpm sodium:check` verifies Sodium freshness. Keep limitations in the
     review even when acknowledging an implemented specification.
   - Hash equality detects drift, not correct interpretation, role choice,
     accessibility or complete implementation.

## Where things live

```text
systems/lime/spec/LIME.md          Lime spec
systems/lime/spec/sources/         Pinned responses, manifest and licenses
systems/lime/GAPS.md               Every gap the agent filled
systems/lime/color/                Brand list, rules, contrast pairs, color engine
systems/lime/values.ts             Fixed non-color values
systems/lime/generate.mjs          Generator for styles/tokens.css
systems/lime/components/<name>/    Component file and stories
systems/lime/scope/                Light/dark scope, portal, preferences
systems/lime/lab/                  Lime lab and layout check
docs/recipe-template.md            Spec template for new systems
recipes/SODIUM.md                  Sodium specification
recipes/sources/sodium/            Pinned responses, manifest and licenses
packages/core/src/looks/sodium/    Foundation bindings, ledger, spec hash
packages/tailwind/looks/sodium.css Generated scoped foundation CSS
packages/react/src/looks/          Active selection (Sodium), scope, bare test recipes
packages/react/src/preferences/    Explicit identity-independent preferences
packages/react/src/components/     Sodium behavior, recipe contracts and looks
packages/react/src/patterns/
  pipeline-settings/               Four-family composition + behavior stories
apps/identity-lab/                 Sodium gallery and one-shot save fixture
docs/phase-5/                      Sodium integration, contrast and acceptance evidence
docs/phase-6/                      Lime reference proof (history)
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
`@nxds/tailwind/looks/sodium.css`; source discovery includes the recipes and app.
Use the existing Vite/TypeScript configuration as the complete local setup.

## Packaging boundary

All active packages remain private. `pnpm build:packages` builds core first, then
React; `pnpm typecheck:packages` checks emitted core declarations and React source.
Local package consumers can import components from `@nxds/react`, LookScope from
`@nxds/react/looks`, preferences types from `@nxds/core/preferences`, and CSS from
`@nxds/react/styles.css` plus `@nxds/tailwind/looks/sodium.css` and the Tailwind
foundation entry. Load Sodium's licensed fonts: Inter Display and Commit Mono.
Lime is not part of these packages. It builds its own CSS and fonts in `systems/lime`.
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

Lime has its own checks. `pnpm lime:check` verifies generation for every brand
color. `pnpm test:lime` runs Lime's stories. `pnpm test:unit` runs Lime's unit
tests, including the spec hash check in `systems/lime/spec.test.ts`.
`pnpm lime:layout` builds the lab and checks it at phone and desktop widths and
at 200% text. `pnpm build`, `pnpm lint`, `pnpm typecheck` and `pnpm test`
include Lime. Phase 6 (`docs/phase-6`) is the history of the first
Lime proof. Sodium's phone and contrast acceptance in `docs/phase-5` stays open.

Keep unsupported source variants and gaps explicit. A component's behavior and
anatomy are copied into each system by hand, so make a change in every system.
Synthetic stress cases and rollout need separate authorization.
