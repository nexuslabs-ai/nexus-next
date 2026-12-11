# Phase 2 handoff — authorization required

Phase 1 is complete. Do not start Phase 2 without the user's authorization in its
own chat. Work only in `/Users/temp/code/nexus-next`; never edit original Nexus.
The project remains local with no remote, publication or deployment. React 19 only.

## Checkout and state

- Branch: `main`; implementation base: `4fe441a7` (Phase 0 baseline).
- Phase 1 changes are local and uncommitted. No user edits were present at start.
- The complete changed/untracked inventory is `changed-files.txt` alongside this file.
- Read AGENTS.md, `.claude/rules/pilot-scope.md`, code-quality and domain rules first.
- Authoritative design remains `docs/plans/SODIUM-IMPLEMENTATION-PLAN.md` and
  `recipes/SODIUM.md` plus pinned evidence. Do not regenerate hashes casually.

## Files to start with

- `packages/core/src/preferences.ts`: independent preference ownership; old
  appearance model imports/re-exports it. Dedicated source/build package subpath.
- `packages/core/src/looks/sodium/{foundations,bindings,spec-hash,ledger.test}.ts`
  and `packages/core/scripts/generate-sodium.mjs`: exact values, explicit mappings,
  reviewed spec hash and checks. `packages/tailwind/looks/sodium.css` is generated.
- `packages/react/src/looks/{active-look,look-scope,portal-context,foundation-classes}`:
  one source selection, stable scoped body portal, and foundation class samples.
- `packages/react/src/preferences/`: scoped preference scales and CSS. Defaults
  reset on nested scopes; authored fonts override font-family preferences.
- Four `components/*/*.recipe.ts` files: required visual contracts. They contain
  visual lists only, never behavior/component imports. `looks/bare.ts` is test-only.
- `components/dialog/dialog.tsx`: minimal portal-context integration only. An
  unscoped Dialog still behaves as before; a scoped one waits for its host.
- `looks/coverage.test.ts` compiles real static authored sources and scans future
  component-owned recipes; no inherited root tokens or silent values are allowed.
- `looks/LookScope.stories.tsx`: eight scope/preference/lifecycle stories, exempt
  from the legacy appearance decorator through `parameters.authoredLook`.
- `apps/identity-lab`: diagnostic light/dark proof, local fonts and inherited
  component baseline. The diagnostic modal is not the final Dialog recipe.

## Authorized next work, once the user approves Phase 2

Implement the plan's Button phase only. Extract all visual rules, including
presentation layout, into the component-owned Sodium recipe. Keep only justified
behavior necessities in the component; record those decisions. Wire the active
source binding without importing renderers into recipe modules. Use the required
eight variants and six sizes, including icon sizes. Preserve all supported APIs.

Four variants are source-exact; extra variants need visible state comparisons and
recorded review, not just a "derived" label. Resolve the pending/focus behavior
explicitly; do not silently adopt reference behavior. Run the relevant stories
with the bare visual lists once Button consumes the contract. Check actual states,
geometry, accessible names, keyboard behavior and production class discovery.

Continue using `max(size, 1lh + 8px)`, authored square edges/material values and
complete type roles. Never use density/radius/shadow/border-width scaled utilities
under Sodium. Even `nx:m-0` reads a legacy root token: use explicit zero or an
explicitly reviewed authored mapping. Use variable modes rather than ancestor
`dark:` selectors so nested light/dark scopes remain isolated.

Do not implement Input/Card (Phase 3), complete Dialog styling (Phase 4), or the
integration/packaging proof (Phase 5). Maintain the plan and its existing standalone
artifact when the phase completes, with separate completion evidence.

## Validation and limitations

`pnpm build`, `pnpm typecheck`, `pnpm lint`, 764 unit tests, 74 stories, package
build/typecheck and production Chromium at 1280/390 passed. See README.md,
COVERAGE.md and JSON evidence here. All 2,543 original files/symlinks and logical
Git state match Phase 0; binary index metadata was intentionally not compared.

Docs MCP was unavailable; offline guidance lookup failed ENOTCACHED. Installed
APIs, bundled guidance and official documentation were used. No dependencies were
upgraded. The inherited minimatch override can crash jsx-a11y on nested labels;
explicit sibling label associations avoid that path. Record any corresponding
original-project defect for separate work rather than changing original Nexus.

The eight scoped stories prove selected interactions, not complete Sodium
accessibility or fidelity. The 164-token ledger includes unsupported component
families. No derived recipe is accepted. Real-phone zoom/focus testing, forced-color
field behavior, complete pending visuals and final integration remain later work.
