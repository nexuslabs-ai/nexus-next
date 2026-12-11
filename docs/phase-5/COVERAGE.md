# Final Sodium pilot coverage

Phase 5 implementation is local and validated. Acceptance is still open for the
real-iPhone result (deferred by the user) and approval of the separately requested
shared-color proposal. No Lime or synthetic
identity implementation has started. Source-exact means the specified visual
treatment, not every upstream behavior or complete accessibility.

## Components and reviewed extensions

| Family | Supported modes, variants and states | Source / derived / limits |
| --- | --- | --- |
| Button | Light/dark; default, secondary, ghost, destructive, error, outline, dashed, link; sm/default/lg and icon-sm/icon/icon-lg; rest/hover/pressed/focus/disabled/pending | First four source materials; other four derived and accepted in [Phase 2 review](../phase-2/DESIGN-REVIEW.md), with rationale and gallery links. Native-disabled pending is retained; Phase 5 recovers failed-save focus at the form level |
| Input | Light/dark; bordered/borderless/ghost; sm/default/lg; sans/mono; empty/filled/hover/focus/invalid/invalid-focus/disabled/read-only/long values | Bordered source field; lower-emphasis borderless/ghost are derived, rationale and accepted gallery comparison in [Phase 3 review](../phase-3/DESIGN-REVIEW.md). Password/copy/search controllers remain uncovered |
| InputGroup | Light/dark; bordered/borderless, three sizes, inherited addon/action sizes and alignments; same surface-state precedence | Representative source anatomy adapted to existing group contracts; [Phase 3 review](../phase-3/DESIGN-REVIEW.md). Group/native mono heights may differ at enlarged text due to their line-height roles |
| Card | Frame/panel, named section opt-in, title/header/meta/actions, padded/flush/divided bodies and rows, wrapping footer | Frame source treatment; retained div default and wrapping header are explicit adaptations. [Phase 3 contract](../phase-3/CONTRACT-REVIEW.md) and [review](../phase-3/DESIGN-REVIEW.md). No fabricated Card hover/click states |
| Dialog | Light/dark; 400/480/640 maxima; ordinary/long body; open/closed/interrupted exit; scoped nested preferences; invalid/pending/failure/success form | [Phase 4 review](../phase-4/DESIGN-REVIEW.md) accepts source treatment plus retained description composition, 26px header close and svh cap. Ordinary Radix dismissal; no generic promise/destructive/Enter/dimming controller |
| Pipeline screen | Saved Card summary; shared fields/actions outside and inside Dialog; validation, one-shot pending/failure/retry/success, discard and late-result safety | Working source-only composition; [contract](CONTRACT-REVIEW.md), [review](DESIGN-REVIEW.md), [browser proof](browser-results.json), eight stories. Labels/helper/errors are body content; no claim that the separate Label/Field families were ported |

The prior reviews are implementing-agent acceptance of the derived visuals, not
upstream or user approval. Their source and derived variants are visibly compared
in the linked captures. Phase 5 introduces no new visual variant or recipe key.
Contrast findings below qualify their accessibility acceptance.

## Requirement-to-evidence gates

| Requirement | Evidence and result |
| --- | --- |
| Build/types | Lab production build/typecheck, core/React builds and whole-package typechecks pass; [validation](validation.json) |
| Value agreement and spec acknowledgement | Unchanged specification hash, 164 exact values and 30 semantic mappings; ledger and coverage pass. No generator/hash update was needed. [Requirement mapping](../phase-1/COVERAGE.md) plus per-family phase coverage and reviews address prose and role choices |
| No fallback | Emitted CSS dependency coverage includes both modes and all recipes. Existing density/radius/stroke/shadow independence proofs retained; no recipe changed in Phase 5 |
| Behavior separation | Fresh full suite includes 14 bare Button, 9 bare Input, 7 bare InputGroup and 10 bare Dialog cases. Selected interactions only; bare Dialog axe deliberately disabled |
| Derived review | The per-family reviews above are accepted for local visual scope; no invented source traits. Contrast exceptions remain explicitly separate |
| Visual states | Fresh flow captures at 1280/390, both modes, real fonts loaded; exact geometry and reviewed screenshots. Existing phase state galleries and measured matrices are retained unchanged, not relabeled Phase 5 reruns |
| Text/geometry | Fresh 200% explicit text preference, long title/value, field clearance and visible footer. Native horizontal field scrolling; header truncates with full accessible name. This is not browser pinch zoom or an iPhone simulation |
| Behavior/accessibility | 152 styled/bare/component/pattern stories and 792 unit tests pass. Open light/dark pattern stories run axe over body portals. Fresh keyboard cycle, Save/Cancel, focus after failure, actual retry, forced-color field outline and cleanup. Axe contrast remains disabled; no screen-reader study claimed |
| Phone | [PHONE.md](PHONE.md): real-device report requested; not yet received. Emulated 390px evidence cannot close this gate |
| Contrast | [CONTRAST.md](CONTRAST.md): actual rasterized gradient/composited samples. APCA conflicts remain; measured values, standard and source-preservation decision are explicit. No blanket conformance claim |
| Isolation | Fresh stable portal mode, host/html unchanged, repeated lifecycle, reduced motion, stale-result isolation and cleanup pass; no authored environment detection |
| Reuse | Appearance gate passes; 28 rule tests. Temporary shared field and Button role changes update inside/outside instances and restore cleanly in production proof |
| Original preservation | [Read-only audit](dependency-and-original-audit.json): 2,543 files/symlinks and logical Git state match. Binary index comparison omitted per Phase 0 caveat; no original write/restore |

## Deliberate policy differences and uncovered work

React 19 only; one look selected in source; explicit preferences; no authored
OS/pointer/forced-color/support queries; built-in Tailwind outline-hidden is
allowed; browser-default scrollbars; `calc(100svh - 64px)`; source 13/14/15px field
text; native-disabled pending; ordinary dismissal even while pending. A local
late result is ignored rather than changing a dismissed editor. Actual external
requests would need their own cancellation/persistence policy.

No generic async or destructive API, source footer Enter controller, parent dimming,
runtime identity switching, full source Input modes, extra component families,
publication, remote or deployment. The inherited engine audit is not an authored
Sodium contrast check. Lime requires a pinned reference and fresh-session author
after Sodium acceptance; synthetic stress cases remain separately labeled work.
