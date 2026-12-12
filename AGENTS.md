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
- The remote is the public repository `github.com/nexuslabs-ai/nexus-next`.
  Nothing is published as a package or deployed.
- Phases 0–5 built Sodium in the shared packages and are history. Phase 5's real-iPhone check is still open in docs/phase-5. Later identity work needs separate authorization and a separate chat.
- Lime and Sodium are separate design systems in `systems/lime/` and `systems/sodium/` (see the design in `docs/superpowers/specs/`). `docs/phase-6` is history.
- The shared packages select no look. `packages/core`, `packages/react` and `packages/tailwind` are plain nxds reference code. Each system's Button, Input, InputGroup, Card and Dialog live in `systems/<name>/components/`.
- Use `pnpm build`, `pnpm typecheck`, `pnpm lint`, and `pnpm test`.
  For Lime, use `pnpm lime:check`, `pnpm lime:lab`, and `pnpm test:lime`.
  For Sodium, use `pnpm sodium:check`, `pnpm sodium:lab`, and `pnpm test:sodium`.
  The default checks target the active pilot; broader commands are in CONTRIBUTING.md.
- Component tests live in stories. Read `.claude/rules/testing.md` and
  `.claude/rules/testing-react.md` before changing checks.
- Read `.claude/rules/docs-mcp.md` for dependency lookups. If that connector is
  unavailable, record it and use installed code plus official documentation.
- Use `.agents/skills/modern-web-guidance/SKILL.md` for substantial UI decisions.
- The approved design is in `docs/superpowers/specs/`. `docs/plans/SODIUM-IMPLEMENTATION-PLAN.md` is history.
  `systems/sodium/spec/SODIUM.md` specifies Sodium; `systems/sodium/GAPS.md` lists every gap the agent filled.
  `systems/lime/spec/LIME.md` specifies Lime; `systems/lime/GAPS.md` lists every gap the agent filled.

The inherited docs website, examples, CLI and install catalog are removed.
Other inactive packages and old docs/plans are historical reference; their release
and framework obligations do not govern this pilot.
The absent inherited RTK.md reference is not a setup requirement.
