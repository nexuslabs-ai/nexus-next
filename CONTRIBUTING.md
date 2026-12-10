# Working in Nexus Next

Use Node >=22.18.0 and pnpm 10.12.1. Install from the committed lockfile.
This is a local React 19 pilot, not a release of the original Nexus packages.

| Command                   | Scope                                                             |
| ------------------------- | ----------------------------------------------------------------- |
| `pnpm dev`                | Vite identity lab on 127.0.0.1:4310                               |
| `pnpm build`              | Lab production build, compiling copied component source           |
| `pnpm preview`            | Built lab on 127.0.0.1:4311                                       |
| `pnpm typecheck`          | Lab and its imported component source                             |
| `pnpm lint`               | Lab and active lint/test configuration                            |
| `pnpm test:components`    | Existing Button, Input, Card and Dialog stories                   |
| `pnpm test:unit`          | Core, class merging and ESLint-rule unit suites                   |
| `pnpm test`               | Active unit suites plus the four selected component story files   |
| `pnpm typecheck:packages` | Whole retained core and React packages                            |
| `pnpm lint:packages`      | Whole active source packages                                      |
| `pnpm build:packages`     | Core and React library distribution builds                        |
| `pnpm test:storybook`     | All retained React 19 stories                                     |
| `pnpm storybook`          | Existing React Storybook; still uses inherited appearance tooling |

Focused passing checks do not imply every retained component or reference app has
been validated. No Vue/React 18/parity, old website or deployment check is claimed.

Active workspaces: core, react, tailwind, eslint-plugin, identity-lab. The docs site,
examples, catalog, source-model, CLI and old agent distribution package stay as
reference outside the workspace. Workflows that published or deployed the old
project are removed. No remote is configured, per the user's explicit choice.

Read AGENTS.md and `.claude/rules/pilot-scope.md` first. Rules are agent-neutral;
the `.claude/rules` directory remains the familiar location for shared guidance.
