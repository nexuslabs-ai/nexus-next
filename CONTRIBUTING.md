# Working in Nexus Next

Use Node >=22.18.0 and pnpm 10.12.1. Install from the committed lockfile.
This is a local React 19 pilot, not a release of the original Nexus packages.

| Command                   | Scope                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `pnpm dev`                | Vite identity lab on 127.0.0.1:4310                                                                                |
| `pnpm build`              | Generated-foundation freshness, TypeScript and production lab                                                      |
| `pnpm preview`            | Built lab on 127.0.0.1:4311                                                                                        |
| `pnpm typecheck`          | Lab, imported source, authored contracts and stories                                                               |
| `pnpm lint`               | Lab/configuration and the Phase 1–5 implementation and appearance rule                                             |
| `pnpm test:components`    | Sodium: Button/Input/InputGroup/Dialog (styled/bare), Card, LookScope and PipelineSettings stories                 |
| `pnpm test:unit`          | Generated freshness, core, ledger/coverage, merging and lint suites, and Lime's unit tests                         |
| `pnpm test`               | Unit suites, the eleven selected Sodium story files, Lime's `lime` project, `pnpm lime:layout` and `pnpm test:lab` |
| `pnpm typecheck:packages` | Whole retained core and React packages                                                                             |
| `pnpm lint:packages`      | Whole active source packages                                                                                       |
| `pnpm build:packages`     | Core and React library distribution builds                                                                         |
| `pnpm test:storybook`     | All retained React 19 stories                                                                                      |
| `pnpm storybook`          | React Storybook; authored stories bypass the appearance provider                                                   |

Focused passing checks do not imply every retained component or reference app has
been validated. No Vue/React 18/parity, old website or deployment check is claimed.

Active workspaces: core, react, tailwind, eslint-plugin, identity-lab, systems/lime
and systems/sodium. The inherited docs website, examples, CLI and install catalog
are removed. The source-model and old agent distribution package remain historical
reference outside the workspace. Old publishing and deployment workflows are removed. No remote is configured, per the user's explicit choice.

Read AGENTS.md and `.claude/rules/pilot-scope.md` first. Rules are agent-neutral;
the `.claude/rules` directory remains the familiar location for shared guidance.

Phase 1 adds `pnpm sodium:generate` and `pnpm sodium:check`. Review the affected
specification requirements before regenerating the stored spec hash. Build core
(`pnpm --filter @nxds/core build`) before whole-package typechecking, because React
resolves core's emitted declarations. The phase folders retain historical results; their retired script commands are
not the current validation workflow. Later phases are not authorized
by the existence of their contracts or source directories.

Phase 2 proof commands and limits are in `docs/phase-2/README.md`. Button requires
a `LookScope` for the authored variables. The active source binding supplies its
recipe; internal bare contexts are for behavior tests. Phase 3 proof is in
`docs/phase-3/README.md`, with Input/InputGroup and Card consuming the selected
look. Phase 4 proof is in `docs/phase-4/README.md`, with the complete Dialog
recipe and separate bare/styled checks. Phase 5 evidence is in `docs/phase-5/README.md`; its integration and authoring
work are implemented, with phone/contrast acceptance still open. Later identity
work requires separate authorization and a separate chat. `command pnpm run lint`
bypasses the local environment wrapper when needed. The screen appearance rule
allows explicit layout classes on covered parts; put visual changes in recipes.
See AUTHORING.md for the workflow, local package entries and distribution limits.

## Systems

Sodium lives in the shared packages. `packages/react/src/looks/active-look.ts`
selects it, and `pnpm build` checks its generated foundations. Lime lives in
`systems/lime`, a workspace with its own components, color engine, generator,
scope, fonts, Storybook and lab. See `systems/lime/spec/LIME.md` and
`systems/lime/GAPS.md`. New systems follow `docs/recipe-template.md`.

| Command               | Scope                                                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm lime:generate`  | Write `systems/lime/styles/tokens.css` for the brand color in `systems/lime/brand.config.ts`                                       |
| `pnpm lime:check`     | Generate every listed brand color, check text and edge contrast, and check that `tokens.css` is fresh                              |
| `pnpm lime:lab`       | Run Lime's lab                                                                                                                     |
| `pnpm lime:lab:build` | Build Lime's lab into `systems/lime/lab/dist`                                                                                      |
| `pnpm lime:layout`    | Build Lime's lab, then check its layout at phone and desktop widths and at 200% text                                               |
| `pnpm test:lime`      | Lime's stories (`systems/lime/components/*/`, `systems/lime/scope/`), as Vitest project `lime`. Unit tests run in `pnpm test:unit` |

`pnpm build`, `pnpm lint`, `pnpm typecheck` and `pnpm test` include Lime.
`pnpm test:components` runs the shared stories against Sodium. The Phase 6
evidence in `docs/phase-6` is history.

## Browser checks retained from phase proofs

`pnpm test:lab` builds the Sodium identity lab and serves it on a temporary local
port. It checks field growth and overflow at phone/desktop widths and 200% text,
long-dialog scrolling, focus visibility in forced colors and real browser autofill.
It uses the full Chromium installed by `pnpm exec playwright install chromium`
for the autofill protocol. It produces console
results without rewriting historical screenshots or reports. Component behavior
and scope isolation remain covered by `pnpm test:components`.

The root `scripts/` folder retains only `phase-5-browser.mjs`,
`phase-5-contrast.mjs` and `phase-5-nontext-contrast.mjs` while Phase 5 acceptance
remains open. These run manually against `pnpm preview` on port 4311 and write
results under `docs/phase-5`. Earlier phase scripts, proposal helpers and unused
maintenance audits are retired; their source remains in Git history. Their original
comparison baseline and reports remain historical evidence, not a live requirement
that the independent original Nexus checkout never changes.
