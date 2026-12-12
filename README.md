> The shared packages select **Sodium**. **Lime** is a separate system in
> [`systems/lime`](systems/lime). Sodium's real-iPhone and contrast acceptance
> remain open; its separate color proposal is set aside.

# Nexus Next

An independent, local React 19 pilot for reusable visual identities. Each
identity is a separate design system.

| System | Location                          | Colors                                         |
| ------ | --------------------------------- | ---------------------------------------------- |
| Sodium | `packages/`, `apps/identity-lab/` | Authored values                                |
| Lime   | `systems/lime/`                   | Generated from one brand color on a fixed list |

**Phases 0–4 complete:** the lab shows exact Sodium foundations, independent
preferences, scoped dialogs and complete Button, Input/InputGroup and Frame-style
Card and Dialog recipes. Phase 5 now adds the working Pipeline settings flow,
appearance lint gate and authoring guide. Automated checks pass; final acceptance
is open for real-iPhone evidence and documented source-color contrast conflicts.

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

Lime commands:

```sh
pnpm lime:generate   # write Lime's tokens for the chosen brand color
pnpm lime:check      # check every listed brand color
pnpm lime:lab        # run Lime's lab
pnpm lime:layout     # build Lime's lab and check its layout
pnpm test:lime       # run Lime's stories; its unit tests run in test:unit
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for check scope and broader commands,
[the implementation plan](docs/plans/SODIUM-IMPLEMENTATION-PLAN.md),
[the recipe](systems/sodium/spec/SODIUM.md), and
[Phase 0 evidence](docs/phase-0/README.md), and
[Phase 1 evidence](docs/phase-1/README.md), and
[Phase 2 evidence](docs/phase-2/README.md), and
[Phase 3 evidence](docs/phase-3/README.md), and
[Phase 4 evidence](docs/phase-4/README.md), and
[Phase 5 walkthrough and acceptance](docs/phase-5/README.md).
See [AUTHORING.md](AUTHORING.md) for the authoring workflow and local packaging,
[the spec template](docs/recipe-template.md) for new systems, and
[Lime's spec](systems/lime/spec/LIME.md) and [gap list](systems/lime/GAPS.md).
[Phase 6](docs/phase-6/README.md) is the history of the first Lime proof.

The inherited docs website, examples, CLI and install catalog have been removed.
The original project's history and tags are retained. The source branch tips are
archived under `refs/archive/nexus/`. The first new commit imports selected authored
uncommitted work and evidence. This repository has no remote and no deployment.
Original Nexus stays at `/Users/temp/code/nexus` and is not modified by this pilot.
