> **Lime** and **Sodium** are separate design systems in
> [`systems/lime`](systems/lime) and [`systems/sodium`](systems/sodium). The
> shared packages in `packages/` are plain nxds reference code and select no look.

# Nexus Next

An independent, local React 19 pilot for reusable visual identities. Each
identity is a separate design system.

| System | Location          | Colors                                         |
| ------ | ----------------- | ---------------------------------------------- |
| Lime   | `systems/lime/`   | Generated from one brand color on a fixed list |
| Sodium | `systems/sodium/` | Generated from one brand color on a fixed list |

Phases 0–5 built Sodium inside the shared packages. Their evidence stays in
`docs/` as history. Sodium's real-iPhone check from Phase 5 is still open.

```sh
pnpm install --frozen-lockfile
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

Sodium commands:

```sh
pnpm sodium:generate # write Sodium's tokens for the chosen brand color
pnpm sodium:check    # check every listed brand color
pnpm sodium:lab      # run Sodium's lab
pnpm sodium:layout   # build Sodium's lab and check its layout
pnpm test:sodium     # run Sodium's stories; its unit tests run in test:unit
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
See [AUTHORING.md](AUTHORING.md) for the authoring workflow,
[the spec template](docs/recipe-template.md) for new systems, and
[Lime's spec](systems/lime/spec/LIME.md) and [gap list](systems/lime/GAPS.md), and
[Sodium's spec](systems/sodium/spec/SODIUM.md) and [gap list](systems/sodium/GAPS.md).
[Phase 6](docs/phase-6/README.md) is the history of the first Lime proof.

The inherited docs website, examples, CLI and install catalog have been removed.
The original project's history and tags are retained. The source branch tips are
archived under `refs/archive/nexus/`. The first new commit imports selected authored
uncommitted work and evidence. This repository is public at
https://github.com/nexuslabs-ai/nexus-next. Nothing is published as a package or
deployed.
Original Nexus stays at `/Users/temp/code/nexus` and is not modified by this pilot.
