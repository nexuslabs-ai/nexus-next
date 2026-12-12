# Independent React identity pilot

This file overrides conflicting inherited rules for Nexus Next. Phases 0–4 are complete: independent setup, authored Sodium foundations,
independent preferences, scoped Dialog portals and complete Button, Input,
InputGroup, Frame-style Card and Dialog recipes. Phase 5 was separately authorized
and its integration, lint and authoring work is implemented and validated.
Acceptance remains open for real-iPhone evidence and the source-color contrast
decision in docs/phase-5. Phase 6 Lime was separately authorized on 11 December 2026 in a new chat,
explicitly while Sodium phone/contrast acceptance remains open. That sequencing
decision does not close either gate. The ignored Sodium color proposal stays set
aside and its exact colors stay unchanged. Lime now lives in `systems/lime/` as a
separate design system (design:
`docs/superpowers/specs/2026-12-11-lime-first-separate-design-systems-design.md`).
Its colors are generated from one brand color picked from a fixed list. Its exact
source colors are not a target: the contrast fixer may change them. `docs/phase-6`
stays as history.
Synthetic or rollout work still requires separate authorization and a new chat.

## Scope

React 19 is the only framework. Active workspaces are core, react, tailwind,
eslint-plugin, identity-lab, `systems/lime` and `systems/sodium`. Other retained source is historical
reference.
Vue, React 18 and cross-framework parity are removed. No website build, package
publication, deployment or old CLI distribution is part of this pilot. Packages
retain internal @nxds names for local resolution and are private; new distribution
names require a separate decision before publishing.

The original Nexus checkout remains untouched. Fix confirmed defects in this copy;
record corresponding original-project issues for separately scoped work.

## Recipe architecture for later phases

The Markdown is an agent specification, not runtime input. In the shared packages,
one look (Sodium) is selected in source. Lime is a separate system: it owns its
spec, tokens, generator, components, scope, fonts, Storybook and lab, and imports
nothing from `packages/*` or `apps/*`. Repo tooling (ESLint, Vitest, TypeScript
base, pnpm) stays shared. Keep only behavior necessities fixed; recipes own presentation layout,
fonts, geometry, colors, effects and visual states. A new anatomy can require
explicit component/composition work. No universal arbitrary-shape promise.

Existing supported variants remain. In the shared packages, derived Sodium styles
need visible comparison and a recorded design review; labels alone do not
establish acceptance. Lime has no human review step: `systems/lime/GAPS.md` lists
every gap the agent filled, and `pnpm lime:check` proves contrast for every listed
brand color. New shared keys
require deliberate contract review. Lime fidelity and synthetic tests stay separate.

Keep the appearance engine source for now. Phase 1 separated authored look values
from user preferences and proved the authored path without the provider. Do not
remove useful text-size/reduced-motion controls when removing derivation.

Component-owned recipe files are allowed alongside component behavior. Foundation
CSS supplies values/utilities, never selectors targeting component internals. This
supersedes the inherited instruction that every appearance rule lives in one file.
In a separate system, each component is one file holding behavior, anatomy and
look, and system style blocks live in `systems/<name>/styles/`.

## Browser and preference decisions

- Dialog height uses `calc(100svh - 64px)`; record the difference from Sodium's dvh.
- No authored OS, pointer, forced-colors or support queries. The existing explicit
  `prefers-color-scheme` exception remains. Tailwind's built-in output is allowed.
- Use ordinary `hover:` and `outline-hidden` for focused fields; verify actual
  forced-colors focus visibility during the appropriate implementation phase.
- Reduced motion is an explicit app preference, not OS detection.
- Keep Sodium's specified field text sizes; record phone zoom behavior and test
  focused-field visibility on a real phone in Phase 5.
- Keep browser-default scrollbars.
- Permit the agreed `@property --k` registration for the button light. Missing
  interpolation may make the light change immediately; do not add feature detection.

These are new-project policy decisions, not a claim of exact source environment
behavior. Record differences in coverage. Phase 1 supplies foundations and scope proof; Phase 2 supplies Button; Phase 3
supplies Input, composed fields and Frame-style Card.

## Evidence limits

Hash checks detect spec changes; ledgers compare mapped values; coverage checks
supplied values. None proves correct prose interpretation or role selection.
Bare-look checks exercise selected interactions, not complete accessibility.
Rendered states, keyboard checks, derived-style review and an integration flow
remain required. Phase 0 checks only the inherited baseline and setup. Phase 1 evidence is in
`docs/phase-1`; Button evidence and derived review are in `docs/phase-2`.
Input/Card evidence and derived review are in `docs/phase-3`.
Dialog evidence is in `docs/phase-4`. Integration/packaging proof is in
`docs/phase-5`; keep its open phone/contrast acceptance explicit. Lime evidence is
`systems/lime/GAPS.md`, `pnpm lime:check`, `pnpm test:lime` and
`systems/lime/lab/check-layout.mjs`.
