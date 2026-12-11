> Current source selection: **Lime reference proof (Phase 6)**. See
> [the walkthrough and evidence](docs/phase-6/README.md). Sodium's real-iPhone and
> contrast acceptance remain open; its separate color proposal is set aside.
> The user explicitly authorized this phase despite those open gates. Work stays
> local and uncommitted; no synthetic or rollout phase is authorized.
>
> Lime production preview: http://127.0.0.1:4313/ (when running). Its build output
> is `apps/identity-lab/dist/lime`; the prior Sodium production files are preserved.

# Nexus Next

An independent, local React 19 pilot for reusable visual identities.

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

See [CONTRIBUTING.md](CONTRIBUTING.md) for check scope and broader commands,
[the implementation plan](docs/plans/SODIUM-IMPLEMENTATION-PLAN.md),
[the recipe](recipes/SODIUM.md), and
[Phase 0 evidence](docs/phase-0/README.md), and
[Phase 1 evidence](docs/phase-1/README.md), and
[Phase 2 evidence](docs/phase-2/README.md), and
[Phase 3 evidence](docs/phase-3/README.md), and
[Phase 4 evidence](docs/phase-4/README.md), and
[Phase 5 walkthrough and acceptance](docs/phase-5/README.md).
See [AUTHORING.md](AUTHORING.md) for the source-to-recipe workflow and local packaging.

The original project's history and tags are retained. The source branch tips are
archived under `refs/archive/nexus/`. The first new commit imports selected authored
uncommitted work and evidence. This repository has no remote and no deployment.
Original Nexus stays at `/Users/temp/code/nexus` and is not modified by this pilot.
