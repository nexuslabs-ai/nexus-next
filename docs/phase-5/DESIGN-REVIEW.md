# Phase 5 integration review — 11 December 2026

Implementing-agent review against the existing approved recipes and pinned source.
No new shared visual contract or per-instance appearance patch was introduced.

Inspected [light summary](settings-light-1280.png), [dark narrow editor](editor-dark-390.png)
and [dark narrow 200% text](large-text-dark-390.png). The Card and Dialog retain
their square edges, mono header and common inset. Shared fields and actions use
the same recipe in both places. Plain field labels/helper text inherit body type;
they are not represented as source Label/Field components.

The narrow editor preserves 16px side clearance. The enlarged title truncates
while retaining its full accessible name. Long values scroll inside native inputs;
the focused field stays in the body scrollport and the footer remains reachable
in desktop Chromium at both viewport sizes. These observations are not real-phone
keyboard evidence. The source-sized 26px close control remains as approved.

Validation moves focus to the first invalid input and associates the explanation.
Failure preserves draft values and focuses its alert after commit. A keyboard user
can Tab to Cancel then Save; a one-shot fixture retry succeeds. The story and
production proof cover this path without changing shared Button's pending policy.

Initial proof corrections are retained: Storybook reset the module-level one-shot
mock, so the failing result is now configured within its play; a scope test marker
on LookScope was dropped because its API does not forward arbitrary props, so the
marker lives on a lab wrapper. The package typecheck also caught Testing Library's
unsupported `exact` option on role queries. These were fixed without changing
recipes or dependency versions. Later reuse probes needed a DOM locator for the
aria-hidden background trigger and a style/size comparison independent of normal
page scrolling; failed evidence is retained.

Visual composition is accepted for the local pilot. The actual contrast findings
in [CONTRAST.md](CONTRAST.md) and the outstanding real-device record in
[PHONE.md](PHONE.md) prevent an unqualified final acceptance claim. Existing
Phase 2–4 derived-style review remains separately traceable.
