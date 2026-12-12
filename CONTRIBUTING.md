# Working in Nexus Next

Use Node >=22.18.0 and pnpm 10.12.1. Install from the committed lockfile.
This is a local React 19 pilot, not a release of the original Nexus packages.

| Command                   | Scope                                                                         |
| ------------------------- | ----------------------------------------------------------------------------- |
| `pnpm build`              | Both systems' contrast and token checks, then both production labs            |
| `pnpm typecheck`          | Both systems: components, stories, scope, color engine and labs               |
| `pnpm lint`               | Both systems, the configuration and the appearance rule                       |
| `pnpm test:unit`          | Both systems' checks, their unit tests, and the core, merging and lint suites |
| `pnpm test`               | Unit suites, both systems' stories (`lime`, `sodium`) and both layout checks  |
| `pnpm typecheck:packages` | Whole retained core and React packages                                        |
| `pnpm lint:packages`      | Whole retained core, React and ESLint plugin packages                         |
| `pnpm build:packages`     | Core and React library distribution builds                                    |
| `pnpm test:storybook`     | All retained React 19 nxds stories                                            |
| `pnpm storybook`          | React Storybook for the retained nxds components                              |

Focused passing checks do not imply every retained component or reference app has
been validated. No Vue/React 18/parity, old website or deployment check is claimed.

Active workspaces: eslint-plugin, systems/lime and systems/sodium. The core, react
and tailwind packages stay in the workspace as plain nxds reference code. They
select no look. The inherited docs website, examples, CLI and install catalog are
removed. The source-model and old agent distribution package remain historical
reference outside the workspace. Workflows that published or deployed the old
project are removed. The remote is the public repository
`nexuslabs-ai/nexus-next` on GitHub. Nothing is published as a package or deployed.

Read AGENTS.md and `.claude/rules/pilot-scope.md` first. Rules are agent-neutral;
the `.claude/rules` directory remains the familiar location for shared guidance.

Phases 0–5 built Sodium inside the shared packages. Their evidence is in
`docs/phase-0` to `docs/phase-5` and is history. The `scripts/phase-*` files are
historical evidence too, and they no longer run since the shared look was
removed. Phase 5's real-iPhone check is still open. Build core
(`pnpm --filter @nxds/core build`) before whole-package typechecking, because
React resolves core's emitted declarations. Later identity work requires separate
authorization and a separate chat. `command pnpm run lint` bypasses the local
environment wrapper when needed. See AUTHORING.md for the workflow.

## Systems

Each system is a workspace under `systems/` with its own components, color
engine, generator, scope, fonts, Storybook and lab. It imports nothing from
`packages/`, `apps/` or another system. See each system's `spec/` and `GAPS.md`.
New systems follow `docs/recipe-template.md`.

| Command                 | Scope                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm lime:generate`    | Write `systems/lime/styles/tokens.css` for the brand color in `systems/lime/brand.config.ts`                                               |
| `pnpm lime:check`       | Generate every listed brand color, check text and edge contrast, and check that `tokens.css` is fresh                                      |
| `pnpm lime:lab`         | Run Lime's lab                                                                                                                             |
| `pnpm lime:lab:build`   | Build Lime's lab into `systems/lime/lab/dist`                                                                                              |
| `pnpm lime:layout`      | Build Lime's lab, then check its layout at phone and desktop widths and at 200% text                                                       |
| `pnpm test:lime`        | Lime's stories (`systems/lime/components/*/`, `systems/lime/scope/`), as Vitest project `lime`. Unit tests run in `pnpm test:unit`         |
| `pnpm sodium:generate`  | Write `systems/sodium/styles/tokens.css` for the brand color in `systems/sodium/brand.config.ts`                                           |
| `pnpm sodium:check`     | Generate every listed brand color, check text and edge contrast, and check that `tokens.css` is fresh                                      |
| `pnpm sodium:lab`       | Run Sodium's lab                                                                                                                           |
| `pnpm sodium:lab:build` | Build Sodium's lab into `systems/sodium/lab/dist`                                                                                          |
| `pnpm sodium:layout`    | Build Sodium's lab, then check its layout at phone and desktop widths and at 200% text                                                     |
| `pnpm test:sodium`      | Sodium's stories (`systems/sodium/components/*/`, `systems/sodium/scope/`), as Vitest project `sodium`. Unit tests run in `pnpm test:unit` |

`pnpm build`, `pnpm lint`, `pnpm typecheck` and `pnpm test` include both
systems. The Phase 6 evidence in `docs/phase-6` is history.
