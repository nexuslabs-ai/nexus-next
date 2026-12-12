# Independent React identity pilot

This file overrides conflicting inherited rules for Nexus Next. Phases 0–5 built
Sodium inside the shared packages: independent setup, foundations, preferences,
scoped Dialog portals, Button, Input, InputGroup, Frame-style Card and Dialog
recipes, then integration, lint and authoring work. That work is history in
`docs/phase-0` to `docs/phase-5`. Phase 5's real-iPhone check remains open. The
separate-systems rounds leave real-phone checks out of scope (see the design
below).
Phase 6 Lime was separately authorized on 11 December 2026 in a new chat. Lime
and Sodium now live in `systems/lime/` and `systems/sodium/` as separate design
systems (design:
`docs/superpowers/specs/2026-12-11-lime-first-separate-design-systems-design.md`).
Each system's colors are generated from one brand color picked from a fixed list.
Exact source colors are not a target for either system: the contrast fixer may
change them. This reverses the earlier rule that Sodium's exact colors stay
unchanged. The generator fixes Phase 5's remaining contrast misses (the `error`
Button variant is removed). `pnpm -F ./systems/sodium check` and `pnpm test:unit` prove them.
`docs/phase-6` stays as history.
Synthetic or rollout work still requires separate authorization and a new chat.

## Scope

React 19 is the only framework. Active workspaces are eslint-plugin,
`systems/lime` and `systems/sodium`. The core, react and tailwind packages stay in
the workspace as plain nxds reference code. Other retained source is historical
reference.
Vue, React 18 and cross-framework parity are removed. No website build, package
publication, deployment or old CLI distribution is part of this pilot. Packages
retain internal @nxds names for local resolution and are private; new distribution
names require a separate decision before publishing.

The original Nexus checkout remains untouched. Fix confirmed defects in this copy;
record corresponding original-project issues for separately scoped work.

## Recipe architecture for later phases

The Markdown is an agent specification, not runtime input. The shared packages
select no look. Each system is separate: it owns its spec, tokens, generator,
components, scope, fonts, Storybook and lab, and imports nothing from
`packages/*`, `apps/*` or another system. Repo tooling (ESLint, Vitest, TypeScript
base, pnpm) stays shared. Keep only behavior necessities fixed; each system owns
presentation layout, fonts, geometry, colors, effects and visual states. A new
anatomy can require explicit component/composition work. No universal
arbitrary-shape promise.

Neither system has a human review step: `systems/<name>/GAPS.md` lists every gap
the agent filled, and `pnpm -F ./systems/<name> check` proves contrast for every listed brand
color. System fidelity and synthetic tests stay separate.

Keep the nxds appearance engine source in `packages/core` as reference. Each
system keeps explicit text-size and reduced-motion preferences in its scope.

In a separate system, each component is one file holding behavior, anatomy and
look, and system style blocks live in `systems/<name>/styles/`. Foundation CSS
supplies values/utilities, never selectors targeting component internals. This
supersedes the inherited instruction that every appearance rule lives in one file.

## Browser and preference decisions

- Dialog height uses `calc(100svh - 64px)`; record the difference from Sodium's dvh.
- No authored OS, forced-colors or support queries, and no pointer queries except
  `@media (hover: hover) and (pointer: fine)` around effects that exist only on
  hover (the shared recipe rules). The existing explicit `prefers-color-scheme`
  exception remains. Tailwind's built-in output is allowed.
- Use ordinary `hover:` and `outline-hidden` for focused fields; verify actual
  forced-colors focus visibility during the appropriate implementation phase.
- Reduced motion is an explicit app preference, not OS detection.
- Keep Sodium's specified field text sizes. Phone zoom behavior and focused-field
  visibility on a real phone are Phase 5's open check, outside these rounds.
- Keep browser-default scrollbars.
- Permit the agreed `@property` registration for the button light: `--k` in the
  source, `--nx-light` in Sodium. Missing interpolation may make the light
  change immediately; do not add feature detection.

These are new-project policy decisions, not a claim of exact source environment
behavior. Record differences in each system's `GAPS.md`.

## Evidence limits

Fixed-value checks compare values with the spec's Appendix A; contrast checks
measure the listed pairs. None proves correct prose interpretation or role
selection. Rendered states and keyboard checks remain required. Phases 0–5
evidence (`docs/phase-0` to `docs/phase-5`) is the history of Sodium in the shared
packages; keep Phase 5's open real-iPhone check explicit. Lime evidence is
`systems/lime/GAPS.md` and its `check`, `test` and `layout` scripts. Sodium
evidence is `systems/sodium/GAPS.md` and the same three scripts. Run one with
`pnpm -F ./systems/<name> <script>`.
