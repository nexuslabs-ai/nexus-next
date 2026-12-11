# Working in Nexus Next

Use Node >=22.18.0 and pnpm 10.12.1. Install from the committed lockfile.
This is a local React 19 pilot, not a release of the original Nexus packages.

| Command                   | Scope                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------ |
| `pnpm dev`                | Vite identity lab on 127.0.0.1:4310                                                        |
| `pnpm build`              | Generated-foundation freshness, TypeScript and production lab                              |
| `pnpm preview`            | Built lab on 127.0.0.1:4311                                                                |
| `pnpm typecheck`          | Lab, imported source, authored contracts and stories                                       |
| `pnpm lint`               | Lab/configuration and the Phase 1–5 implementation and appearance rule                     |
| `pnpm test:components`    | Button/Input/InputGroup/Dialog (styled/bare), Card, LookScope and PipelineSettings stories |
| `pnpm test:unit`          | Generated freshness, core, ledger/coverage, merging and lint suites                        |
| `pnpm test`               | Active unit suites plus the eleven selected story files                                    |
| `pnpm typecheck:packages` | Whole retained core and React packages                                                     |
| `pnpm lint:packages`      | Whole active source packages                                                               |
| `pnpm build:packages`     | Core and React library distribution builds                                                 |
| `pnpm test:storybook`     | All retained React 19 stories                                                              |
| `pnpm storybook`          | React Storybook; authored stories bypass the appearance provider                           |

Focused passing checks do not imply every retained component or reference app has
been validated. No Vue/React 18/parity, old website or deployment check is claimed.

Active workspaces: core, react, tailwind, eslint-plugin, identity-lab. The docs site,
examples, catalog, source-model, CLI and old agent distribution package stay as
reference outside the workspace. Workflows that published or deployed the old
project are removed. No remote is configured, per the user's explicit choice.

Read AGENTS.md and `.claude/rules/pilot-scope.md` first. Rules are agent-neutral;
the `.claude/rules` directory remains the familiar location for shared guidance.

Phase 1 adds `pnpm sodium:generate` and `pnpm sodium:check`. Review the affected
specification requirements before regenerating the stored spec hash. Build core
(`pnpm --filter @nxds/core build`) before whole-package typechecking, because React
resolves core's emitted declarations. See docs/phase-1 for the standalone browser
and dependency/original-checkout evidence commands. Later phases are not authorized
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

## Phase 6 source selection

Lime is selected in `packages/react/src/looks/active-look.ts` and the lab/Storybook
foundation CSS imports. There is no runtime look registry. `pnpm build` checks
both pinned foundations and writes `apps/identity-lab/dist/lime`. The old Sodium
production output is retained for its deferred phone check. Use free port 4313
for `vite preview` and inspect listeners before adding a server.

The active test command runs LimeScope's five current scope stories instead of
the eight historical Sodium-specific LookScope stories. All shared component,
bare-behavior and integration stories still run. Sodium's ledger and scoped CSS
coverage remain active; its rendered evidence is historical, not a Lime rerun.
