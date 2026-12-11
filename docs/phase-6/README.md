# Phase 6 — Lime reference proof

Implemented locally on 11 December 2026. Lime is now the source-selected identity
for Button, Input, InputGroup, Card and Dialog. Preview: http://127.0.0.1:4313/.
`pnpm dev` runs the current source; `pnpm build` writes `apps/identity-lab/dist/lime`
so the previous Sodium production preview remains available.

The same pipeline settings composition runs with Lime. It still validates,
saves, reports failure, retries with edits preserved, ignores late results after
closure, and restores focus. No behavior renderer, required contract key or public
prop was added. The page is a reuse proof, not a complete Lime product or financial
workflow. The existing summary trigger remains a small secondary action.

## Read the evidence

- [Authored specification](../../recipes/LIME.md): exact source ledger, mappings,
  derived styles and unsupported source features.
- [Pinned source manifest](../../recipes/sources/lime/manifest.json): URLs, fetched
  bytes and SHA256 values. The live registry and separately pinned upstream Git
  license/skill are not asserted to be the same revision.
- [Contract review](CONTRACT-REVIEW.md), [coverage](COVERAGE.md) and
  [derived-style visual review](DESIGN-REVIEW.md).
- [Contrast findings](CONTRAST.md), [validation](validation.json),
  [preservation inventory](preservation.json) and [guidance provenance](GUIDANCE.md).
- Production [browser flow results](browser-results.json), [gallery states](gallery-results.json)
  and screenshots beside these files. Initial failures and superseded measurements
  remain available; final results are identified explicitly.

## Delivery and limits

The five recipes, scoped foundations, locally served Hanken Grotesk font,
component-owned effects, comparison gallery and scope stories are implemented.
The authored dependency path excludes the appearance engine. Preferences and
stable scoped portals remain independent of the identity.

Functional checks pass. Contrast acceptance does not: 12 of 134 active measured
text pairs miss project APCA floors; the light destructive hover misses the
WCAG 4.5:1 comparison. Resting field edges miss 3:1 in both modes. Source colors
have not been adjusted. These are recorded findings, not waived gates.
Chromium narrow-window and 200% text checks do not constitute a real-iPhone test.

Sodium's source, recipes, fonts and Phase 1–5 evidence are preserved. Its real-phone
and contrast acceptance stay open, and the ignored color proposal stays set aside.
The user explicitly authorized this phase despite those open gates. The existing
Markdown and HTML companion plans were updated. No commit, remote, publication,
deployment, synthetic identity or later rollout work is part of this delivery.
