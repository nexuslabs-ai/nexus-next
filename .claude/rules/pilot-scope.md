# Independent React identity pilot

This file overrides conflicting inherited rules for Nexus Next. The current
milestone is Phase 0: independent setup and a runnable baseline, not Sodium styling.

## Scope

React 19 is the only framework. Active workspaces are core, react, tailwind,
eslint-plugin and identity-lab. Other retained source is historical reference.
Vue, React 18 and cross-framework parity are removed. No website build, package
publication, deployment or old CLI distribution is part of this pilot. Packages
retain internal @nxds names for local resolution and are private; new distribution
names require a separate decision before publishing.

The original Nexus checkout remains untouched. Fix confirmed defects in this copy;
record corresponding original-project issues for separately scoped work.

## Recipe architecture for later phases

The Markdown is an agent specification, not runtime input. One look is selected in
source. Keep only behavior necessities fixed; recipes own presentation layout,
fonts, geometry, colors, effects and visual states. A new anatomy can require
explicit component/composition work. No universal arbitrary-shape promise.

Existing supported variants remain. Derived styles need visible comparison and a
recorded design review; labels alone do not establish acceptance. New shared keys
require deliberate contract review. Lime fidelity and synthetic tests stay separate.

Keep the appearance engine source for now. Phase 1 separates authored look values
from user preferences and proves the authored path without the provider. Do not
remove useful text-size/reduced-motion controls when removing derivation.

Component-owned recipe files are allowed alongside component behavior. Foundation
CSS supplies values/utilities, never selectors targeting component internals. This
supersedes the inherited instruction that every appearance rule lives in one file.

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
behavior. Record differences in coverage. Phase 0 does not implement these recipes.

## Evidence limits

Hash checks detect spec changes; ledgers compare mapped values; coverage checks
supplied values. None proves correct prose interpretation or role selection.
Bare-look checks exercise selected interactions, not complete accessibility.
Rendered states, keyboard checks, derived-style review and an integration flow
remain required. Phase 0 checks only the inherited baseline and setup.
