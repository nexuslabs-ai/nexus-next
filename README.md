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

Commands for one system run in its folder. Replace `lime` with any folder in
`systems/`:

```sh
pnpm -F ./systems/lime generate   # write its tokens for the chosen brand color
pnpm -F ./systems/lime check      # check every listed brand color
pnpm -F ./systems/lime lab        # run its lab
pnpm -F ./systems/lime layout     # build its lab and check its layout
pnpm -F ./systems/lime test       # run its stories; unit tests run in test:unit
```

`pnpm systems <task>` runs one task in every system, for example
`pnpm systems check`.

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
This repository's history starts at the import commit, which brought in the Nexus
source and the Sodium planning baseline. The original Nexus history and tags live in
[nexuslabs-ai/nxds](https://github.com/nexuslabs-ai/nxds), and this pilot does not
modify it. This repository is public at https://github.com/nexuslabs-ai/nexus-next.
Nothing is published as a package or deployed.
