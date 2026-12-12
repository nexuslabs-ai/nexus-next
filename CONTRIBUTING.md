# Working in Nexus Next

Use Node >=22.18.0 and pnpm 10.12.1. Install from the committed lockfile.
This is a local React 19 pilot, not a release of the original Nexus packages.

| Command                   | Scope                                                                                                 |
| ------------------------- | ----------------------------------------------------------------------------------------------------- |
| `pnpm build`              | Every system's contrast and token checks, then every production lab                                   |
| `pnpm typecheck`          | Every system: components, stories, scope, color engine and labs                                       |
| `pnpm lint`               | Every system, the configuration and the appearance rule                                               |
| `pnpm test:unit`          | The systems wiring check, every system's checks and unit tests, and the core, merging and lint suites |
| `pnpm test`               | Unit suites, then every system's stories and layout check                                             |
| `pnpm systems <task>`     | Run one task in every system, one system at a time                                                    |
| `pnpm typecheck:packages` | Whole retained core and React packages                                                                |
| `pnpm lint:packages`      | Whole retained core, React and ESLint plugin packages                                                 |
| `pnpm build:packages`     | Core and React library distribution builds                                                            |
| `pnpm test:storybook`     | All retained React 19 nxds stories                                                                    |
| `pnpm storybook`          | React Storybook for the retained nxds components                                                      |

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

| Command (one system)                 | Scope                                                                                                                   |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `pnpm -F ./systems/<name> generate`  | Write `styles/tokens.css` for the brand color in `brand.config.ts`                                                      |
| `pnpm -F ./systems/<name> check`     | Generate every listed brand color, check text and edge contrast, and check that `tokens.css` is fresh                   |
| `pnpm -F ./systems/<name> lab`       | Run the system's lab                                                                                                    |
| `pnpm -F ./systems/<name> lab:build` | Build the lab into `lab/dist`                                                                                           |
| `pnpm -F ./systems/<name> layout`    | Build the lab, then check its layout at phone and desktop widths and at 200% text                                       |
| `pnpm -F ./systems/<name> test`      | The system's stories (`components/*/`, `scope/`), run by its own `vitest.config.ts`. Unit tests run in `pnpm test:unit` |

To add a system, create `systems/<name>/` with a package named
`@nexus-next/<name>` and nine scripts: `generate`, `check`, `lab`, `lab:build`,
`layout`, `test`, `typecheck`, `storybook` and `build-storybook`. Give its
`storybook` script its own port. In the same step, add `vitest.config.ts` (copy
Lime's three lines), `.storybook/main.ts` and `.storybook/vitest.setup.ts`. Each
system runs its stories with its own Vitest config, so it is the only browser
project in the run, and the root config does not change. `node
scripts/check-systems.mjs`, run by `pnpm test:unit`, checks the scripts, those
three files and the port, and that its color engine is identical to every other
copy.

`pnpm build`, `pnpm lint`, `pnpm typecheck` and `pnpm test` include every
system. The Phase 6 evidence in `docs/phase-6` is history.
