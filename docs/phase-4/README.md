# Phase 4 — Sodium Dialog

Completed 11 December 2026 in `/Users/temp/code/nexus-next`, on main at Phase 0
base `4fe441a772c3b865b3e820fc49dd24efa28e0030`. Phases 1–4 remain local and
uncommitted. This chat was explicitly authorized to implement Phase 4. Phase 5
has not started and requires a separate authorization and chat.

## Inspect the result

Open [the Dialog gallery](http://127.0.0.1:4310/#dialog-proof), or the
[production preview](http://127.0.0.1:4311/#dialog-proof).

1. Pick Small, Default or Large, then open a light or dark Dialog.
2. Press Tab and Shift+Tab to cycle through the header close action, body, field
   and footer. Escape or Cancel closes it and returns focus to the trigger.
3. Enable Long body. The body scrolls while header, close action and footer stay
   visible. Turn on Larger text at the page top to inspect 200% text.
4. Try a nested opposite-mode trigger. Its portal retains its own standard text
   and reduced-motion preference even when the outer scope changes.
5. Pick Invalid, Pending, Failure or Success to inspect explicit fixtures. The
   local form and Dialog open state are controlled; edits stay local. Verify
   does not submit or simulate a save. These states do not implement an async API.

If servers have stopped: `pnpm dev` runs :4310; `pnpm build` then `pnpm preview`
runs :4311. No backend, remote, publication or deployment is involved.

## Implemented

- A complete source-selected Dialog recipe owns every visual part and layout,
  including content, scrim, header/title/description, body/footer, metadata,
  close control and glyph. No presentation class remains fixed in the renderer.
- Exact 400/480/640px maxima, 16px side clearance, stable
  `calc(100svh - 64px)` cap, square 1px edge, warm panel fill and no shadow/blur.
- The 26px ghost Button is inside DialogHeader; the 16px glyph aligns with the
  12px body inset. The 38px header grows with text. Footer actions wrap.
- 160ms entry / 120ms exit opacity transitions, source-specific panel/scrim curves,
  an interruptible Radix presence bridge, and explicit reduced motion.
- Existing generated and composed APIs, native refs/props, ordinary dismissal and
  focus behavior remain. The stable scoped portal implementation is unchanged.
  Header/footer metadata and size extensions have a [contract review](CONTRACT-REVIEW.md).

## Validation

Required build, typecheck, lint and test pass. The final suites cover **764 unit
tests and 144 stories**, including **21 styled Dialog and 10 bare Dialog stories**.
Two styled stories leave an open panel in light/dark with axe context set to body
so the portal is included. Bare stories disable the visual accessibility audit;
these are selected behavior checks, not an accessibility certification. Inherited
axe color-contrast exclusions remain; no composited contrast claim is made.
Core/React package builds and whole-package typechecks also pass.

Fresh production-browser evidence covers **12 size/mode/viewport combinations**
and **34 further checks**: keyboard wrapping/return, exact geometry and motion,
long-body keyboard scrolling, focused last-field clearance, stationary header and
footer, 200% text, nested modes/preferences, state fixtures, interrupted exits,
reduced motion, no observed html writes, no overflow and cleanup of overlays,
focus guards, pointer blocking and scroll locks. See [browser-results.json](browser-results.json).

The prior production scripts were adapted to separate Phase 4 outputs:
**1,032 field cases** (including actual Chrome autofill and forced-color focus)
and **1,152 Button cases** pass again. Prior evidence is untouched. The read-only
original audit matches **2,543 files/symlinks** and logical Git state, retaining
the Phase 0 binary-index caveat. See [validation.json](validation.json).

Commands: `pnpm build`, `pnpm typecheck`, `command pnpm run lint`, `pnpm test`,
`pnpm test:components`, `pnpm build:packages`, `pnpm typecheck:packages`,
`node scripts/phase-4-browser.mjs`, `node scripts/phase-4-field-regression.mjs`,
`node scripts/phase-4-button-regression.mjs`, `node scripts/phase-4-audit.mjs`.
Build core before whole-package typechecking. Browser/server commands required
normal sandbox escalation; neither dependencies nor lockfile were upgraded.

Read [coverage](COVERAGE.md), [design review](DESIGN-REVIEW.md),
[guidance](GUIDANCE.md), and the [Phase 5 handoff](PHASE-5-HANDOFF.md).
