# Design-direction evidence plan

Status: Sodium is a partial visual baseline; Lime, Quartz and Glaze now have
local comparison experiments. See [Lime](evidence/lime-home.md),
[Quartz](evidence/quartz-prompt-release.md), [Glaze](evidence/glaze-booking.md), and
[the published Material/Ant audit](evidence/material-ant-looks.md). Updated
10 December 2026. Shared control probes, full contrast/text-growth checks and the
held-out brief remain open. No core changes were made for these new directions.
The earlier Sodium block work remains part of the pre-existing local baseline.

User-facing findings and this plan are consolidated in `nxds-visual-comparison.html`
in the current visualization directory. The old `nxds-evidence-plan.html` now
links there. The phases below remain a plan; a hero comparison does not complete
all robustness gates.

## Question and decision

Can a developer preserve different product identities using nxds foundations
and accessible components, with understandable local recipes and little repeated
workaround code?

Success does not mean zero local CSS or an unlimited library of appearances.
It means predictable foundations, adaptable component styling, reusable behavior,
and a documented boundary for product-specific composition and effects.

Use a fixed-baseline comparison suite. Keep each reference's anatomy and data
fixed while changing its styling source. Do not rebuild every reference as a
default nxds Card: that confounds composition with token capability.

Alternatives rejected: adding tokens after every mismatch overfits individual
screens; rebuilding entire reference systems is too broad; a single screenshot
or percentage of token references does not measure adaptability.

## First test set

The selections below record the original test briefs. Completed local probes are
documented in each evidence record; they do not establish full reference parity.

| Order       | Reference and primary example                                             | What it tests                                                                                              | Planned local behavior probe                                                                |
| ----------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Baseline    | [Sodium backfill](https://design.how/systems/sodium)                      | Compact mono type, bordered metrics, connected steps, segmented progress                                   | Existing data controls; add deterministic run states when behavior work begins              |
| 1           | [Lime Home](https://design.how/systems/lime#home)                         | Large amount typography, spacious consumer layout, round actions, warm surfaces, selective glow            | Add opens a local amount dialog; validation, loading and success without financial calls    |
| 2           | [Quartz Prompt release](https://design.how/systems/quartz#prompt-release) | Nested surface hierarchy, compact controls, rollout steps, mixed statuses, countdown                       | Local paused/resumed/rolled-back fixtures; freeze time for comparisons                      |
| 3           | [Glaze Book a table](https://design.how/systems/glaze#book-a-table)       | Conversation + approval composition, low-contrast structural lines, rounded framing, a single glass action | Local pending/approved/declined/error fixtures; no bookings or payments                     |
| Final check | A new product brief outside design.how                                    | Whether improvements transfer beyond one author's design vocabulary                                        | Suggested: an education question-review screen; specify it before implementing shared fixes |

Lime was visually inspected at Home and adjacent payday controls; Quartz at
Prompt release; Glaze at Book a table. Their distinct treatments are observations.
The behavior probes above are proposed simulations, not copied or observed live
business operations. The references' text describes consumer apps, agent/dev
tools, and AI products respectively.

Sodium is a partial baseline: equal 384×277px summary geometry, shared fixture
controls, both modes and viewport checks passed. It still includes declared local
styling, and automatic run behavior remains unimplemented. Do not label the
complete robustness test as passed.

## The same procedure for every direction

1. Freeze reference evidence: section URL, date, screenshots, actual CSS viewport,
   fonts, content, visible states, target geometry and supported modes. Record
   browser/device-pixel-ratio. Inspect source/license before reusing font assets.
2. Make a faithful local reference using the same fixture. This checks whether
   the reproduction itself is accurate before blaming nxds. Review it first.
3. Preserve anatomy and layout in an nxds-backed version. First use supported
   components/APIs and existing tokens; then allow explicitly logged local
   recipes. Do not silently copy private internals to claim component reuse.
4. Compare at the same container width, content, font asset, mode and time/state.
   Separate exact identity matching from the intentionally native nxds palette.
   Retain both as named experiments; do not disguise palette differences as
   fidelity passes.
5. Add the behavior probe after visual comparison. Record visual, behavioral,
   accessibility and integration results separately.
6. Log every mismatch or awkward adaptation and its source. Distinguish a missed
   existing API or wrong mapping from a genuine system gap. Keep failures.

Keep the core baseline unchanged through the first Lime, Quartz and Glaze pass.
An implementation mistake can be corrected locally and recorded. If a blocking
core correctness defect must be fixed early, name the new baseline and rerun all
completed cases rather than comparing different versions silently.

## Evidence to collect

Each case gets a compact record, not just a screenshot:

| Evidence            | What to record                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Visual comparison   | Reference/local/nxds captures at equal conditions; typography, spacing, surfaces, actions, geometry and intentional differences |
| Reuse               | Which nxds component and token APIs were used; which parts were composed locally; which internals were bypassed or duplicated   |
| Overrides           | Location, original value/behavior, chosen token or local rule, reason, affected states, and whether another case needs it       |
| Adaptation effort   | Distinct wrapper/override decisions and abandoned approaches; actual effort only when recorded, no invented time savings        |
| Behavior and access | Keyboard/focus, labels, disabled/loading/error states, long content, contrast, reduced motion, and simulated transitions        |
| Isolation           | Theme affects only its preview; controls/reset/reload work; original nxds default appearance stays intact                       |
| Decision            | Reuse existing API, improve docs, keep local, candidate recipe, component API gap, token-model gap, or platform-policy conflict |

Count unique adaptation decisions within a case and recurring causes across
cases. Do not use raw CSS line counts or an unqualified "90% token driven" score.
A longer, clear recipe can be healthier than a short override of private DOM.

Use 390px, 1280px and 1536px viewports plus equal block widths. Check actual
browser zoom/enlarged text separately from CSS zoom. Verify reference-supported
modes first. A new nxds dark adaptation of a light-only reference is a separate
test, not reference fidelity. Document any unsupported mode instead of inventing
a reference result.

Every hero gets the same small companion control strip: primary/secondary action,
text field with validation, switch, and dialog. This tests whether the direction
extends beyond one attractive example. It is an nxds probe, not extra reference
content to insert into the matched layout.

## Reuse and likely file boundaries

Reuse the existing workspace, appearance provider, semantic token engine, form
controls, isolated iframe protocol, browser persistence and reset conventions.
Reuse Card, Button, Input, Switch, Dialog, Avatar, Badge and Progress where their
contracts fit. No replacement UI library is needed for the experiment.

Proposed boundaries:

```text
apps/docs/app/_workspace/product/
  product-workspace.tsx       direction selection and comparison display
  use-backfill-preview.ts    extract a neutral preview protocol when reused
  token-preview-frame.tsx    generalize source/title/channel only as needed
  lime/                     local reference, nxds recipe, fixtures, controls
  quartz/                   local reference, nxds recipe, fixtures, controls
  glaze/                    local reference, nxds recipe, fixtures, controls
apps/docs/app/preview/
  ...                       explicit isolated routes for the new examples
docs/plans/evidence/
  ...                       per-case findings and shared gap ledger
```

Do not reuse the backfill-only validator as a universal schema. Give each example
its own data shape and validation. Share only transport and appearance concerns.
Use scoped storage keys so Reset to Lime cannot erase Sodium experiments. Extend
iframe headers only for named preview routes and verify that other routes remain
unframeable. Extend source-import exceptions only if actual reusable blocks need
them; docs-local recipes can import public nxds APIs directly.

## Phases and completion gates

### 1. Freeze the comparison method

Capture baseline source revision plus relevant dirty/untracked source hashes,
fixtures, fonts and viewing conditions. Create the evidence record and common
control checklist. Reuse the existing preview infrastructure with the smallest
extraction needed for a second product fixture. Finish when the comparison can
be repeated without relying on remembered settings.

### 2. Run Lime, then Quartz, then Glaze

For each: faithful local reference → reviewed baseline → same composition with
nxds → states/control probe → short findings. Keep experiments local. Finish a
case only when there are no unexplained visual differences, all required checks
have results, and failures/unsupported cases have an explicit classification.
An unexplained failure is unfinished evidence; a documented design-system gap is
a valid experiment outcome, not a reason to hide the case.

### 3. Compare causes before designing fixes

Group repeated problems across independent examples. For each candidate, state
the smallest possible change, the public API affected, the examples it helps,
and the local overrides it should remove. Review these concrete proposals with
the user. No automatic core promotion from a single screenshot.

Promotion rules:

- Product layout, fixture data and signature effects stay local by default.
- Repeated styling built from existing values suggests a recipe, not new tokens.
- Repeated forced wrappers, private-selector overrides or lost focus behavior
  suggest a component contract issue.
- The same semantic value missing across unrelated cases suggests a token gap.
- A documented existing capability that was difficult to find suggests a docs gap.
- A real correctness/accessibility defect can justify a fix from one case.
- Two independent needs strengthen a promotion proposal, but are not an automatic
  rule to add an API. Reject additions whose complexity exceeds the benefit.

### 4. Make the smallest approved system improvements

Only after the evidence review: update the relevant component/core/docs files,
remove superseded example workarounds, and rerun the whole comparison set.
Shared component behavior uses stories with accessibility checks. React changes
require generated React 18 and Vue parity under repository rules; token engine
changes require the relevant contrast/core checks. The docs app itself does not
get a new app-test suite; use browser evidence and existing approved test types.

Finish when the targeted workaround is actually removed, visual identity remains,
and the nxds default appearance and existing components do not regress.

### 5. Test a direction that did not shape the fixes

Freeze the external product brief and criteria before shared fixes are built.
Then implement it using the improved public APIs and documentation without
retuning core tokens to that screen. Include a clean consumer integration and an
agent handoff after validation: package/source version, theme setup, recipes,
remaining local styling, behavior scope and verification evidence.

Finish with a bounded conclusion: which design families and interactions are
supported well, which remain awkward, and the next useful test. No finite suite
proves "any UI". Future product directions can enter the same process.

## Initial hypotheses, retained for traceability

Sodium suggests friction around type-scale controls, compact recipes and opting
out of default visual effects. Lime may expose large-number hierarchy and
selective accent/glow needs; Quartz may expose nested surfaces and workflow
statuses; Glaze may expose layered action materials and restrained boundaries.
Test these; do not add global glass, glow, timeline or 13px tokens in advance.

This plan adds no library or third-party API. Modern web and library guidance
should be retrieved for the actual layout/platform decisions in each implementation
phase, applying nxds's no-environment-branching policy. Any reference effect that
conflicts with that policy is recorded as a policy constraint, not silently copied.

## Findings after the four selected blocks

- Typography tuning recurs across all four; compact controls recur in Sodium,
  Quartz and Glaze. Start with recipes and font-control consistency checks.
- Decoration opt-outs recur; Lime Avatar still couples to a pseudo-element.
  Investigate that API rather than changing every default appearance.
- Nested frames recur in Quartz/Glaze, connected steps in Sodium/Quartz. Try local
  shared recipes before proposing core components.
- Glow, bevels and glass are distinct effects; keep their recipes local.
- Hairline borders already exist. Try correct mappings before declaring gaps.
- Material and Ant own palettes and edit component recipes; Material also adds
  a TextField. Their results are not evidence of unchanged stock-component fidelity.
- Common control probes, contrast, screen readers, real zoom/text growth, and an
  independent brief remain before broad robustness or agent-handoff claims.
