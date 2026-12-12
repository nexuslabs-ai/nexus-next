# Phase 5 — Pipeline integration and authoring

Implemented 11 December 2026 in `/Users/temp/code/nexus-next`, local and
uncommitted on main at Phase 0 base `4fe441a772c3b865b3e820fc49dd24efa28e0030`.
This separate chat was authorized for Phase 5. Phases 0–4 proof is preserved;
all 33 recorded Phase 4 hashes matched before editing.

**Implementation and automated validation are complete. Final acceptance is open:**
the user will perform the iPhone check later and requested a separate shared-color
proposal after the measured contrast conflicts. The app keeps the exact source
colors. No Lime or synthetic identity work has started.

## Walk through the result

Open [Pipeline settings](http://127.0.0.1:4311/#pipeline-settings).

1. The light/dark Cards show the saved pipeline name and destination. Their fields
   and Edit settings Button use the same recipes as the Dialog.
2. Open Edit settings. Clear the name or enter a destination without schema.table,
   then Save. The first invalid field receives focus and an associated explanation.
3. Cancel and enable Simulate a failed save. Reopen, edit values and Save. The
   one-second local callback shows pending, then fails once. Edits remain and focus
   moves to the failure message. Tab reaches Cancel, then Save.
4. Retry Save. The same edits succeed, the Dialog closes, the summary updates and
   focus returns to Edit settings. Reloading resets this local fixture.
5. Turn on Larger text or Reduced motion to inspect explicit preferences. Cancel,
   Escape and close remain available during pending; late results are ignored.

The [real-iPhone preview](http://192.168.29.66:4312/#pipeline-settings) is available
on the Mac's local network while that server is running. [PHONE.md](PHONE.md)
contains the deferred user check. This LAN preview is not publication/deployment.

## What changed

- A source-only `PipelineSettings` composition owns local saved/draft state,
  validation, save feedback, focus recovery and stale-result safety. A small lab
  wrapper supplies the one-shot callback and light/dark scopes.
- `@nxds/no-component-appearance-overrides` gates covered components in identity-lab
  and this composition. It permits explicit layout utilities and rejects appearance
  classes, inline styles, opaque classes and prop spreads. It checks aliases,
  namespaces and direct slotted children; 28 rule cases pass.
- [AUTHORING.md](../../AUTHORING.md) explains source-to-recipe workflow, required
  reviews, evidence-before-hash acknowledgement, a runnable example and local
  package/source-copy boundaries. The recipe/spec hash and shared visuals did not change.
- [Final coverage](COVERAGE.md) connects source/derived variants, behavior
  differences and acceptance gates. [Contract](CONTRACT-REVIEW.md),
  [design review](DESIGN-REVIEW.md), [guidance](GUIDANCE.md) and
  [contrast](CONTRAST.md) keep the decisions and limits explicit.

## Validation

Required build/type/lint/test pass: **792 unit tests and 152 stories**. Eight new
stories cover save/reopen, validation, failure/retry, pending dismissal/late result,
cancel/discard, open light/dark axe and unmount during save. Open styled checks
include the portal; axe's inherited contrast exclusion is not contrast evidence.
Core/React builds and whole-package types pass; core builds first.

Fresh production-browser proof checks the flow in both modes at 1280/390, real
font loading, 200% text preference, long values/title, keyboard wrap/return,
failed-save focus/retry, forced-color outlines, pending feedback, late results,
reduced motion, shared field/Button role propagation, host/html isolation and
cleanup. [browser-results.json](browser-results.json) and PNGs retain measurements.
The 200% text check is the explicit text preference, not real-phone or pinch zoom.

The contrast audit evaluates **198 actual foreground/surface cases**, including
gradients and transparent controls, with **172 active cases**. All active measured
normal-text ratios meet 4.5:1; **12 miss project APCA floors**. Separate non-text
measurement finds low-contrast resting field edges in both modes. Source colors
remain unchanged. The requested proposal is in
[COLOR-PROPOSAL.md](COLOR-PROPOSAL.md); it is not applied to the app.

The read-only original audit matches 2,543 files/symlinks and logical Git state.
The Phase 0 binary-index caveat remains; no original files or Git state were
restored/written. [validation.json](validation.json) records command results,
recipe/source hashes and evidence limits. Earlier failed test/probe evidence is
retained separately from final results.

## Standalone plan copies

The repository plan and the two existing standalone plan documents are synced.
The user explicitly approved updating the external Markdown/HTML after automatic
review flagged the checkout-only boundary. The copies in
[plan-preview](plan-preview/sodium-implementation-plan.html) preserve the prepared
result; the actual standalone HTML is checked at 1280/390. Phone/color acceptance
remains separate and open.

## Reproduce

The original-checkout audit and plan/proposal helper scripts are retired. Their
recorded results remain below this folder; use CONTRIBUTING.md for current checks.

```sh
pnpm build
pnpm typecheck
command pnpm run lint
pnpm test
pnpm build:packages
pnpm typecheck:packages
node scripts/phase-5-browser.mjs
node scripts/phase-5-contrast.mjs
node scripts/phase-5-nontext-contrast.mjs
```

Check listeners before starting `pnpm dev` (:4310) or `pnpm preview` (:4311).
The optional LAN preview is `pnpm --filter @nexus-next/identity-lab exec vite preview
--host 0.0.0.0 --port 4312 --strictPort`. Browser/server commands may need normal
sandbox escalation. Proposal checks add `--proposal` to the contrast scripts and
write into a separate directory; they inject candidate CSS only into the audit page.

No remote, publication, deployment, commit, worktree, dependency upgrade or
generic Sodium behavior controller was introduced. The planned boundary remains
Sodium integration. Only after acceptance may a separately authorized fresh-session
author attempt the actual Lime reference; synthetic stress cases remain distinct.
