# Nexus Next

An independent, local React 19 pilot for reusable visual identities.

**Phase 0:** copied Nexus components run in a small identity lab. They still use
Nexus's existing appearance. Sodium foundations and recipes start in Phase 1.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:4310. The lab uses the copied Button, Input, Card and Dialog
source. It does not build the old docs website or require a backend.

```sh
pnpm build
pnpm typecheck
pnpm lint
pnpm test
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for check scope and broader commands,
[the implementation plan](docs/plans/SODIUM-IMPLEMENTATION-PLAN.md),
[the recipe](recipes/SODIUM.md), and
[Phase 0 evidence](docs/phase-0/README.md).

The original project's history and tags are retained. The source branch tips are
archived under `refs/archive/nexus/`. The first new commit imports selected authored
uncommitted work and evidence. This repository has no remote and no deployment.
Original Nexus stays at `/Users/temp/code/nexus` and is not modified by this pilot.
