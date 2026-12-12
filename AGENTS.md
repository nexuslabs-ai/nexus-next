# Nexus Next agent instructions

Read `.claude/rules/pilot-scope.md` first. It defines this independent project's
scope and takes precedence over inherited rules and historical reference files.
Then read `.claude/rules/code-quality.md` and the relevant domain rules.

- React 19 only. Vue, React 18 and cross-framework parity are removed.
- Preserve `packages/claude-design` and `packages/source-model` for the planned
  system export work in `docs/issues/claude-design-system-export.md`. Its React 18
  export target is future work, separate from active React 19 development.
- Work only in this checkout. Original Nexus is untouched; record corresponding
  defects for separately scoped work instead of editing it.
- This project stays local with no remote, publication or deployment configured.
- Phases 0–4 are complete. Phase 5 implementation is validated; phone/contrast acceptance is open in docs/phase-5. Later identity work needs separate authorization and a separate chat.
- Lime is a separate design system in `systems/lime/` (see the design in `docs/superpowers/specs/`). `docs/phase-6` is history.
- The shared packages select Sodium in source. Lime's Button, Input, InputGroup, Card and Dialog live in `systems/lime/components/`.
- Use `pnpm dev`, `pnpm build`, `pnpm typecheck`, `pnpm lint`, and `pnpm test`.
  For Lime, use `pnpm lime:check`, `pnpm lime:lab`, and `pnpm test:lime`.
  The default checks target the active pilot; broader commands are in CONTRIBUTING.md.
- Component tests live in stories. Read `.claude/rules/testing.md` and
  `.claude/rules/testing-react.md` before changing checks.
- Read `.claude/rules/docs-mcp.md` for dependency lookups. If that connector is
  unavailable, record it and use installed code plus official documentation.
- Use `.agents/skills/modern-web-guidance/SKILL.md` for substantial UI decisions.
- The approved design is in `docs/plans/SODIUM-IMPLEMENTATION-PLAN.md`.
  `systems/sodium/spec/SODIUM.md` specifies Sodium.
  `systems/lime/spec/LIME.md` specifies Lime; `systems/lime/GAPS.md` lists every gap the agent filled.

The inherited docs website, examples, CLI and install catalog are removed.
Other inactive packages and old docs/plans are historical reference; their release
and framework obligations do not govern this pilot.
The absent inherited RTK.md reference is not a setup requirement.
