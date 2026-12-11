# Nexus Next agent instructions

Read `.claude/rules/pilot-scope.md` first. It defines this independent project's
scope and takes precedence over inherited rules and historical reference files.
Then read `.claude/rules/code-quality.md` and the relevant domain rules.

- React 19 only. Vue, React 18 and cross-framework parity are removed.
- Work only in this checkout. Original Nexus is untouched; record corresponding
  defects for separately scoped work instead of editing it.
- This project stays local with no remote, publication or deployment configured.
- Phases 0–4 are complete. Phase 5 implementation is validated; phone/contrast acceptance is open in docs/phase-5. Later identity work needs separate authorization and a separate chat.
- Phase 6 Lime reference proof is separately authorized despite the open Sodium gates; see docs/phase-6. Synthetic/rollout work is outside this phase.
- Button, Input, InputGroup, Card and Dialog now select Lime in source; Sodium recipes and evidence remain preserved.
- Use `pnpm dev`, `pnpm build`, `pnpm typecheck`, `pnpm lint`, and `pnpm test`.
  The default checks target the active pilot; broader commands are in CONTRIBUTING.md.
- Component tests live in stories. Read `.claude/rules/testing.md` and
  `.claude/rules/testing-react.md` before changing checks.
- Read `.claude/rules/docs-mcp.md` for dependency lookups. If that connector is
  unavailable, record it and use installed code plus official documentation.
- Use `.agents/skills/modern-web-guidance/SKILL.md` for substantial UI decisions.
- The approved design is in `docs/plans/SODIUM-IMPLEMENTATION-PLAN.md`.
  `recipes/SODIUM.md` and `recipes/sources/sodium/` pin Sodium evidence.
  `recipes/LIME.md` and `recipes/sources/lime/` pin the independent Lime adaptation.

`apps/docs`, the other inactive apps/packages, and old docs/plans are reference
material. Their release, website and framework obligations do not govern this pilot.
The absent inherited RTK.md reference is not a setup requirement.
