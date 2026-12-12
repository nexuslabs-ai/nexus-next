# New Nexus project — Sodium implementation plan

Status: **This plan is history.** Updated 12 December 2026. Phases 0–5 built Sodium inside the shared packages, and Phase 6 built the first Lime proof there. Lime and Sodium now live in `systems/lime` and `systems/sodium` as separate design systems. The shared packages in `packages/` are plain nxds reference code and select no look. The identity lab, the shared look machinery and the Pipeline settings pattern are removed. Sodium's real-iPhone check from Phase 5 is still open. The independent project remains local with no remote, publication or deployment. Synthetic and rollout phases are not authorized.

**Separate systems.** The [separate-design-systems design](../superpowers/specs/2026-12-11-lime-first-separate-design-systems-design.md) supersedes three decisions below for both systems: brand-color derivation "replaced by authored look values", the look scope excluding brand-color derivation, and the rejection of a palette-only preset. Under that design each system generates its colors from one brand color picked from a fixed list. Exact source colors are not a target: the contrast fixer may change them. Run each system with `pnpm lime:check`, `pnpm lime:lab` and `pnpm test:lime`, or `pnpm sodium:check`, `pnpm sodium:lab` and `pnpm test:sodium`. The identity-lab, `pnpm dev`, look-selection and recipe instructions below describe the removed setup.

Evidence: [Phase 0 setup](../phase-0/README.md), [Phase 1 foundations](../phase-1/README.md), [Phase 2 Button implementation](../phase-2/README.md), [derived design review](../phase-2/DESIGN-REVIEW.md), [Phase 3 implementation](../phase-3/README.md), [Input/Card design review](../phase-3/DESIGN-REVIEW.md), [Phase 4 completion](../phase-4/README.md), and [Phase 5 integration evidence](../phase-5/README.md). Lime evidence: [Phase 6](../phase-6/README.md). Phase 6 is the history of the first Lime proof.

## Outcome

A separate copy of Nexus accepts a visual-identity Markdown recipe as the specification for Codex. Codex produces a reusable look: authored foundations, component visual recipes and usage guidance. The first look is Sodium, covering Button, basic/composed Input, Frame-style Card and ordinary Dialog.

The same component behavior should be usable with another identity later. This milestone proves one coherent Sodium look; it does not claim all-component or all-identity coverage.

Source of truth: [SODIUM.md](../../recipes/SODIUM.md) and its [hashed source evidence](../../recipes/sources/sodium/manifest.json). The original Nexus website, deployment and compatibility requirements do not dictate the new project's architecture.

## The short version

| Phase | Deliverable | Completion signal |
| --- | --- | --- |
| 0. Separate project | History-preserving copy, unsupported packages removed, pilot rules written, focused pilot workspace | New project runs locally; original files and Git state are unchanged; the new rules record the pilot policy |
| 1. Authored look foundations | Exact Sodium light/dark values, type, geometry, motion, recipe contracts, preferences split and scoped application including the portal | Values remain exact without the appearance engine; no Nexus default or mode value leaks in; a Dialog opened from a dark scope shows Sodium dark values |
| 2. Button | First complete component recipe separated from behavior | All selected variants/states/sizes work through one shared recipe |
| 3. Input + Card | Distinct field/panel surfaces, grouped-field states and Frame composition | A shared recipe change updates every instance without page overrides |
| 4. Dialog | Coordinated content, scrim, close action and scoped portal | Dialog looks Sodium and retains working keyboard/focus behavior |
| 5. Prove and package | Component state gallery, one small working screen and agent instructions | Visual, behavior and scope checks pass; limitations are explicit |

## Architecture decision

**Choose source-authored recipes with one active look per application build for the pilot.** Codex translates Markdown into reviewable source. The browser renders that source; it does not parse Markdown, call an agent or generate colors at runtime.

The active look binding selects a cohesive set of recipes and foundation CSS. Components keep their behavior and consume recipes for their visual parts. Mode and reduced-motion preference are state; visual identity is selected in source for this first milestone. A second identity can later replace that binding without rewriting component behavior. Simultaneous runtime look switching is outside this milestone.

```text
SODIUM.md + pinned reference sources
                 ↓ Codex authors and reviews
exact foundation values + component recipes + coverage notes
                 ↓ active look binding
Button / Input / Card / Dialog behavior
                 ↓
state gallery + one working screen + verification record
```

### Responsibilities

| Layer | Owns | Does not own |
| --- | --- | --- |
| Recipe Markdown | Intent, exact values, variants/states, composition rules, source references and exceptions | Runtime state or executable code embedded in prose |
| Foundation values | Light/dark semantic roles, type roles, sizes, borders, materials and motion | Component markup or behavior |
| Component visual recipes | Classes/styles for named parts, sizes, variants and state precedence | Data fetching, event handlers, focus algorithms or reference-only behavior policies |
| Components | Markup, semantics, props, event handling and existing accessible interactions | Unconditional Sodium colors, dimensions or effects outside their recipe |
| Look scope | Mode (the `.dark` class on the scope element), authored variables and a matching portal container | User preferences, the document root or a global styling registry. Brand-color derivation is excluded for Sodium's authored look only; a system built under the separate-systems design generates colors from its brand color |
| Preferences | User settings that do not depend on identity: text size, reduced motion, pointer cursors, font smoothing | A look's colors, geometry or font families |
| Screens | Content, layout, local demo state and callbacks | Per-instance repairs to component colors, borders, typography or state styling |

Keep only genuinely structural requirements with the component: for example, a loading-label stack must preserve geometry and accessible naming. A specific height, radius, border, type role, pressed transform or shadow belongs to the look. Document any structural choice that prevents the next identity rather than pretending all possible anatomy is covered.

Each visual part has two class lists. The **structure list** is component-owned and contains only requirements needed for semantics or behavior, such as screen-reader-only text or the geometry preservation needed by a loading-label stack. Document why each fixed rule is necessary. Display and alignment are not automatically structural: centered content, stacked labels and inline icon placement can be presentation choices. The **visual list** is look-owned and includes presentation layout as well as color, border, radius, type role, size, shadow and motion.

A test-only **bare look** with empty visual lists exercises the selected behavior checks from Phase 2 onward. Passing provides evidence that those interactions do not depend on Sodium styling; it does not prove complete separation, accessibility or visual correctness. Investigate failures individually: a test may assume visual geometry, or the fixed layer may be missing a genuine behavior requirement.

DOM and composition changes remain deliberate component work. For existing anatomy, visual placement must preserve meaningful reading and keyboard order. A look that needs new anatomy may require markup, composition and interaction changes with new tests; adding a recipe key alone cannot provide that capability.

**Supported anatomy can take different looks; new anatomy may require a component extension.** Keep the existing supported variants, sizes and parts for this pilot. Every look must style the keys in that agreed contract, so missing implementations are TypeScript errors. This preserves the supported API across looks; it does not guarantee that every composition fits every identity without validation.

When Markdown is silent about a supported key, the agent proposes a **derived** style using that look's foundations. Mark it in the coverage file and gallery, show its relevant states beside the source-exact variants, and record the design review outcome and rationale. A derived label is provenance, not approval. Unreviewed or rejected extensions remain incomplete and cannot be counted as accepted coverage.

Future requests do not automatically enlarge the shared API. Review whether each request fits an existing recipe, belongs in example composition, or warrants a reusable component extension. An approved extension must document its semantics, anatomy, impact on existing looks and validation needs. Only then add required keys and implementations for the supported looks.

### Why this shape

- Current `className`/`style` proves customization is possible, but repeating overrides across screens is not a reusable identity.
- Component recipes let field and panel surfaces differ even where current components share `container`.
- Static recipe modules are inspectable and fit the existing TypeScript/CVA/Tailwind tooling.
- Full visual replacement avoids depending on which default class happened to win in the cascade.
- The first proof does not need a universal recipe language, runtime plugin registry, unstyled flag on every component or an AI generation service.

### Alternatives considered

| Alternative | Decision |
| --- | --- |
| Palette-only preset | Insufficient for a whole look: geometry, type roles, materials and state behavior differ; Input and Card need different role bindings. Within one system, the palette is generated from one brand color (see the separate-systems design) |
| Keep existing defaults and add CSS patches everywhere | Useful for experiments, but fails the reusable-look acceptance criterion |
| Delete the entire appearance engine first | Not justified: it would not remove styling embedded in components; bypass it for authored looks first |
| Install Sodium's complete component implementation | Not the proof we want; it replaces Nexus rather than establishing adaptable Nexus components |
| Runtime Markdown-to-UI or runtime recipe registry | Outside the selected Codex-first workflow and unnecessary for the pilot |

## Reuse and change by area

| Area | Reuse from the copied project | Change in the new project |
| --- | --- | --- |
| Foundations | Semantic names where meanings match; primitive utilities; font, spacing, border and motion tooling | Supply exact authored values and add identity-local bindings where semantics differ |
| Appearance | Useful generators and contrast utilities as optional tools; the user-preference half of the current model | Split the model: the look replaces color derivation and structure modes; a preferences module keeps user settings. Sodium preview does not mount the current document-root appearance provider |
| Button | Native activation, default button type, disabled/loading concepts, icon slots and accessible naming | Extract full visual recipes; all eight variants kept (four source-exact, four derived); 26/32/36px sizes, mono label roles, no press scale, exact edge/light/halo states and four-cell loading visual |
| Input | Native field behavior, error/disabled attributes, Field/InputGroup building blocks and autofill support | Separate field surface from panel surface; `bordered` becomes the Sodium field, `borderless` and `ghost` get derived styles; shared size recipe with Button; field focus/error halos; value typography and internal slot geometry |
| Card | Reusable header/body/footer/title/description composition; `CardTitle` heading with `asChild` | Frame/panel recipes, `div` root by default with opt-in `section` through `asChild`, 38px header, 12px inset, ruled sections and no elevation shadow |
| Dialog | Radix modal/root/trigger/close behavior, title/description semantics, focus handling and scrolling body | Recipe access for internal parts, portal container from the look scope, close control inside the header DOM, a size prop for 400/480/640px, exact scrim and fade motion |
| Validation | Existing story/play-function approach, accessibility checks, type/lint/build tools | Pilot-specific state cases and source-backed visual verification; measure any retained behavior differences |

## Proposed file layout

All paths below are **inside the new copy**. The project exists at `/Users/temp/code/nexus-next`. Phases 0–1 created the lab, rules, generated foundations, bindings, contracts, bare visuals, scope and preference separation. Button/Input/InputGroup/Card/Dialog recipes are now complete; AUTHORING.md and the final integration proof below remain Phase 5 work. Actual Phase 1 files and the few layout refinements are recorded in docs/phase-1/PHASE-2-HANDOFF.md.

```text
nexus-next/
├── recipes/
│   ├── SODIUM.md                     # human/agent specification; Appendix A is the one value source
│   ├── sources/sodium/               # reference snapshots, hashes and license
│   └── AUTHORING.md                  # how an agent (Codex today) creates and validates a look
├── packages/core/src/looks/sodium/
│   ├── foundations.ts                # generated exact Appendix A values
│   ├── bindings.ts                   # explicit semantic and type role mappings
│   ├── spec-hash.ts                  # SHA-256 of the SODIUM.md the code was last checked against
│   └── ledger.test.ts                # foundations match Appendix A; SODIUM.md hash matches spec-hash.ts
├── packages/tailwind/looks/
│   └── sodium.css                    # scoped foundation/role utilities
├── packages/react/src/looks/
│   ├── active-look.ts                # one source-level selection of recipe set
│   ├── look-scope.tsx                # .dark mode on the scope element and matching portal container
│   ├── bare.ts                       # test-only look: structure lists only, empty visual lists
│   └── coverage.test.ts              # every --nx-* variable the recipes read has a Sodium value in both modes
├── packages/core/src/preferences.ts # standalone types, defaults and validation
├── packages/react/src/preferences/   # scoped application of user preferences
├── packages/react/src/components/
│   ├── button/
│   │   ├── button.tsx                # behavior and visual-part wiring
│   │   ├── button.recipe.ts          # small typed visual-part contract
│   │   ├── looks/sodium.ts           # complete Sodium styles for those parts
│   │   └── Button.stories.tsx        # visual states + behavior checks
│   ├── input/                        # same separation
│   ├── input-group/                  # coordinated field recipe and composition
│   ├── card/                         # same separation, Frame-style composition
│   └── dialog/                       # same separation, including internal parts
└── apps/identity-lab/
    ├── src/                          # component gallery + one settings flow
    └── public/fonts/sodium/           # licensed font files and notices
```

SODIUM.md Appendix A is the single authored value source. `foundations.ts` maps those values to roles and does not become a second table that drifts: `ledger.test.ts` fails when a mapped value differs from the Appendix. It also fails when the SHA-256 of SODIUM.md differs from `spec-hash.ts`. That detects any Markdown edit, including prose-only state or composition rules. The hash is a change acknowledgement, not proof that code follows the prose. Before updating it, the agent records affected requirements, implementation changes and validation evidence. The ledger checks mapped value equality; role selection and prose requirements still need explicit review and rendered verification. Generated scoped CSS must not become a third table. Reuse the existing token-emission machinery if it can emit the required scope and values cleanly. Component UI stays in component-owned recipes, not selectors targeting hidden `data-slot` internals from the foundation stylesheet.

The active-look module may import recipe data/functions but never component renderers; component-specific recipe contracts must not import their component implementation. This keeps the dependency direction acyclic. Recipe selection is typed rather than stringly dynamic.

## Phase 0 — establish the independent project

**Work**

1. Inventory the current checkout, including authored uncommitted/untracked work. A clone of committed HEAD alone would omit the existing experiments.
2. Clone the repository **with its history** into a new, non-overwriting destination. Keep it local with no configured remote, as the user selected on 11 December 2026. A new remote can be added in separately authorized work. Copy the relevant uncommitted/untracked work from the inventory into the clone and commit it there as one recorded import commit. Exclude dependency directories, generated outputs, temporary captures, caches and environment files. Record what was included and excluded. History keeps blame and context for the copied components, which helps if a corresponding fix is later approved as separately scoped work in the original project.
3. Remove what the pilot does not support: `packages/vue`, `packages/react-18`, `parity/`, and the rules `cross-stack-parity.md` and `react-18.md`. `project-stage.md` permits deletion. Kept as "reference", they would still instruct agents to port every change to Vue and React 18. They remain in the original repository and in the clone's history.
4. Do not attach publication or deployment as part of the pilot. Leave the original working tree, its dirty files and its Git state untouched.
5. Establish a minimal local identity lab using the copied Vite/React toolchain and the four component families. The existing docs site can remain reference material; it is not required to run or build this proof.
6. Write the new project's rules **before Phase 1**, instead of inheriting every current-release obligation. The inherited rules conflicted with the spec in these places; the decisions (11 December 2026) are:

   | Topic | Sodium source | Decision for the new project | Visible difference from Sodium |
   | --- | --- | --- | --- |
   | Dialog height unit | `calc(100dvh - 64px)` | Keep the inherited `responsive.md` rule: `calc(100svh - 64px)` | Phones only: when the address bar hides, the Dialog does not grow, so a little space stays unused. It never changes size while the user scrolls |
   | Hover (7 `@media (hover: hover)`) | Hover styles only on hovering devices | No conflict: Tailwind's plain `hover:` already emits this wrapper, and the rule allows Tailwind's own output | None |
   | High Contrast (7 `@media (forced-colors: active)`) | Removes lights and halos, sets system edge colors, and gives the focused field an outline because its halo is a box-shadow | Keep the ban. On the focused field box, use Tailwind's `outline-hidden` (Tailwind 4.3.0 emits a 2px transparent outline under forced colors, which the system paints visible); the rule allows Tailwind's own output. The browser already removes box-shadows and gradient backgrounds in that mode | High Contrast only: the field focus outline sits 2px outside the edge instead of on it. Other forced-colors tweaks are not copied |
   | Reduced motion (3 `prefers-reduced-motion`) | Follows the OS setting | Keep the ban; use the explicit in-app reduced-motion preference | Users who set reduced motion in the OS also turn it on in the app |
   | Touch text size (1 `pointer: coarse`) | Field text at least 16px on touch screens | Keep the ban; keep Sodium's 13/14/15px field text | iOS Safari zooms the page when the user taps a field with text under 16px. Recorded as a known difference and checked on a real phone in Phase 5 |
   | Scrollbar (2 `@supports`) | Thin square scrollbar, chosen by browser support | Keep the ban; use the browser's default scrollbar | The Dialog body shows the browser's own scrollbar |
   | `@property --k` | Lets the button light fade over 320ms | **Allow it.** It reaches Baseline widely available around January 2027; where it is missing, the light changes at once and nothing breaks | None in current browsers |
   | Agent neutrality | — | `AUTHORING.md` and the rules address any agent, not one tool | — |
7. **End goal (decided 11 December 2026): nexus-next co-exists with Nexus.** It neither replaces Nexus nor merges back into it. Fix confirmed defects in nexus-next within this work. Record any corresponding original-Nexus issue for separately scoped work; this pilot does not authorize edits to the original project. If nexus-next is ever published, it needs its own package names, because the copy starts with the same `@nxds/*` names.

**Platform scope:** React 19 is the only implementation and acceptance target. React 18, Vue and the parity tests are removed from the copy (step 3). Bringing them back is a separate decision after Lime, and then their generation/parity work becomes required before a library-wide release claim. This React-only pilot boundary must be stated in the new project's workspace/check configuration and instructions.

**Done when**

- The clone has the original history plus one import commit for uncommitted work, and installs from the lockfile.
- The removed packages and rules are gone, and the new rules record the decisions in step 6.
- The end goal in step 7 is written down.
- The identity lab and focused component checks run independently of the old website.
- Original source hashes, status and Git state are unchanged by the setup.
- Actual completion is recorded in the Phase 0 evidence below; no deployment was performed.

### Phase 0 completion record — 11 December 2026

- Created `/Users/temp/code/nexus-next` on `main`; fetched missing history into the new clone because the original checkout was shallow. No configured remote or deployment.
- Import commit `06a8697d` preserves 87 authored files plus pinned recipe/source evidence. Excluded 291 generated or local-machine files. Full history and source branch tips are retained independently.
- Removed Vue, React 18, cross-framework parity and old CI/release workflows from the new working tree. Narrowed workspace/checks to core, React, Tailwind, ESLint tooling and the identity lab.
- Kept the old website and other tooling as reference outside active builds. Relocated the historical backfill experiment byte-for-byte to `docs/reference/experiments/jobs`; its initial literal-fallback test failure and relocation are documented. No assertion was weakened.
- Preserved the four component implementation files and the appearance engine. Added only the Phase 0 baseline lab and supporting setup; no Sodium recipe behavior has been implemented.
- Frozen offline install, production lab build/typecheck, lab/config lint, 757 unit tests, 66 component story tests, and browser interaction/layout checks at 390px/1280px pass.
- All 2,543 original tracked/nonignored files, HEAD, branch, refs, status, remote config and staged content match the baseline. The original index binary changed during the session without a staged-content change; no index restoration was attempted.

See `/Users/temp/code/nexus-next/docs/phase-0/README.md`, `validation.json`, `import-manifest.json` and `original-verification.json` for evidence and limitations.

## Phase 1 — authored foundations and visual recipe boundary

**Reuse:** core token roles/utilities, class-merging tooling, the source evidence and existing dependency versions.

**Build/change**

- Add the exact `SODIUM.md` values, with explicit light/dark maps. Reuse existing semantic roles where meanings match; keep extra state/material bindings local to Sodium.
- Add complete typography roles, not just font-family switches: label casing/tracking, code/header text as written, sans field/body text and weight 400.
- Bind Button and field geometry through shared authored size values, including `max(size, 1lh + 8px)`. Keep frame/dialog header/inset roles separate.
- **Use only Sodium-authored geometry.** Sodium recipes do not use mode-scaled utilities: `nx:px-3` is 12px under `data-density='default'` but 10px under `compact`, and `rounded-*`, `shadow-*` and border-width utilities also change with `data-radius`, `data-shadow` and `data-borderwidth`. The look scope neither sets nor reads those attributes.
- Define small visual-part recipe contracts for these four families. Do not design contracts for every future component now. **Every supported variant, size and part in the agreed contract is a required key**: a missing one is a TypeScript error, not a fallback. Each part separates behavior necessities from presentation, including presentation layout (see Architecture). New shared keys require a deliberate contract review.
- Add the test-only **bare look** with empty visual lists. From Phase 2 on, run the applicable behavior play functions under it. Diagnose failures rather than assuming a single cause. Passing covers only the exercised interactions; keep styled accessibility and visual checks separately.
- Introduce a look scope that applies authored variables and mode to its own element **and** to a matching portal container passed to Radix `Portal`'s `container`. Mode is the `.dark` class on the scope element: nxds emits dark values under a `.dark` class selector, not `:root.dark`, so a scoped wrapper works. Do not use Sodium's `data-theme` marker. Do not write `.dark`, attributes or styles to `<html>` as a side effect of rendering an example.
- **Split the appearance model** (`appearance-model.ts`) by responsibility:

  | Group | Current fields | In the new project |
  | --- | --- | --- |
  | Color derivation | `brandColor`, `surfaceTone`, `lightContrast`, `darkContrast` | Replaced by authored look values for Sodium. Lime generates colors from its brand color |
  | Structure modes | `density`, `corners`, `elevation`, `stroke` | Replaced by look recipes; not applied under Sodium |
  | User preferences | `uiFontSize`, `codeFontSize`, `reduceMotion`, `pointerCursors`, `fontSmoothing`, `uiFont`, `headingFont`, `codeFont`, `mode` (the look scope applies it) | Kept in a preferences module that works without the appearance provider |

  Two precedence decisions apply under a look. The look owns font families, so the font-family preferences are not applied while a look sets fonts (a recorded deviation). Text size stays a user preference: controls grow through `max(size, 1lh + 8px)` instead of staying at 26/32/36px.
- **No silent fallback.** `coverage.test.ts` compiles the four recipes' classes, the way `generated-css-scope.test.ts` compiles the current components, and checks that every `--nx-*` variable they read has a Sodium value in light and in dark. nxds `:root` defines 112 default `--nx-color-*` values; without this check a token Sodium omits shows the Nexus value and nothing reports it.
- Compile static recipe classes and scoped variables. Explicitly include recipe sources in Tailwind compilation; do not construct utility names from runtime strings.
- Keep the appearance engine available outside this authored-look path. Identify dependencies before deleting anything later.

**Default policy for this milestone:** the gallery uses the explicit reduced-motion preference from the preferences module. The look has one appearance per variant × size × mode, with no OS, pointer or browser-support queries (Phase 0 step 6). The coverage file lists each resulting difference from Sodium: Dialog height unit, High Contrast details, OS reduced motion, touch text size and scrollbar. Do not claim exact source environment behavior while omitting it.

**Done when**

- Every needed value resolves to its documented light/dark source value, including fields vs panels.
- `ledger.test.ts` and `coverage.test.ts` pass.
- Sodium geometry variables resolve to the same pixel values under every `data-density` value.
- Changing the scope's mode updates all covered roles without invoking color derivation.
- A plain Dialog opened from a dark look scope renders its portalled overlay and content with Sodium dark values, and `<html>` is unchanged. This proves the scope before Phases 2–4 depend on it.
- Text size and reduced motion work without mounting the appearance provider.
- A source mapping report distinguishes reused nxds semantics, new Sodium-local bindings and uncovered roles.
- The full 164-token source ledger remains available, but unused component families are not forced into the initial implementation.
- No uncontrolled dependency cycle or unscanned dynamic styling is introduced.

### Phase 1 completion record — 11 December 2026

All foundation-boundary acceptance checks pass. The implementation emits all 164
source values in both modes plus 30 explicit semantic mappings, complete type
roles and fixed shared geometry. The scoped path imports `@nxds/core/preferences`
without the appearance engine. Dialog hosts remain stable across mode changes,
wait for themed destinations before opening, and clean up on unmount.

`pnpm build`, `pnpm typecheck`, `pnpm lint`, package build/typecheck, 764 unit tests
and 74 component stories pass. Production-browser proof passes at 1280px and
390px. All 2,543 original files/symlinks and logical Git state still match baseline.
See [the evidence report](../phase-1/README.md) for limits, source mapping, guidance,
fixes discovered during validation and the retained Phase 0 index caveat.

Coverage compiles the actual authored scope/sample classes and scans the four
future component-recipe directories. It intentionally does not count inherited
component CSS as Sodium coverage. Required contracts and empty bare visual lists
exist; full recipe consumption and bare behavior checks begin with Phase 2.
No full Sodium component, derived style acceptance, or Phase 5 fidelity claim is made.

**Historical boundary:** Phase 2 was subsequently authorized in its own chat and completed below.

## Phase 2 — Button as the first complete recipe

**Files:** Button behavior/recipe/looks/stories; only required shared look contracts and utilities.

**Reuse**

- Native action semantics, accessible label handling, event forwarding, icon slots, disabled behavior and loading state.
- Existing `default`, `secondary`, `ghost` and `destructive` action meanings. Map `default` to Sodium primary rather than renaming just to match upstream.

**Change**

- Keep all eight Button variants. Sodium specifies `default`, `secondary`, `ghost` and `destructive`; the agent derives `error`, `outline`, `dashed` and `link` from Sodium foundations (for example `outline` and `dashed` from Sodium's edged secondary) and marks them "derived". Other components rely on these variants: the current source uses `variant="outline"` 235 times outside Button.
- Separate behavior/structure from the selected visual recipe. Today's base class string mixes both: audit each rule for a concrete behavior requirement. Do not automatically fix `inline-flex` or `items-center` across looks; their presentation layout belongs in the recipe unless behavior requires it. Keep necessary interaction and accessible-label handling with the component; `rounded-base`, `active:scale-[0.96]`, typography and colors belong to the visual recipe.
- Apply sm/default/lg 26/32/36px control tokens with line-height growth, exact label roles and padding; apply icon sizes explicitly.
- Replace generic scaling with Sodium color/edge/light/halo states. Include light/dark differences and distinct destructive tint treatment. Register `--k` with `@property` (allowed in Phase 0 step 6) so the light fades instead of jumping.
- Expose the loading indicator as an owned visual part. Use the four-cell visual while preserving stable label geometry and accessible name.
- Ensure a look can replace the whole visual recipe without merging against the old default Button recipe. Placement classes can remain local.

**Behavior decision for the first proof:** retain nxds's native-disabled loading semantics. Sodium's focusable pending button is a documented difference, not silently introduced during style extraction. Add focusable-pending behavior only as a separately specified and tested change if exact interaction parity is wanted. A visual pending state must not be reported as exact Sodium behavioral parity.

Native `disabled` has a known cost: Button sets `disabled={disabled || loading}`, so the focused button loses focus when it starts loading. Phase 5 checks where keyboard focus goes after a failed save. If the tested flow loses usable focus, investigate and fix the confirmed defect in nexus-next. Record a corresponding original-Nexus issue for separately scoped reproduction and work; do not change the original project as part of this pilot.

**Done when**

- Rest/hover/pressed/focus/disabled/loading work for all eight variants in both modes. The gallery labels the four derived variants, shows their states beside source-exact variants and links their recorded design review. Derived variants are accepted only after that review.
- At standard scale, size geometry matches the recipe; long labels and 200% text zoom remain usable.
- Pointer, Enter, Space and form submission work; disabled/loading cannot repeatedly activate.
- Focus remains visible and label/aria-busy behavior is verified, not assumed from source comments.
- Applicable Button behavior play functions pass under the Sodium look and under the bare look; styled accessibility and visual checks remain separate gates.
- A foundation/recipe edit changes all Button instances, including those inside a Dialog, without editing call sites.

### Phase 2 completion — 11 December 2026

Button now consumes one source-selected, component-owned Sodium recipe for all
presentation, including layout. The four source materials and four derived
variants cover all six text/icon sizes and six states in both modes. The derived
variants have visible comparisons and [recorded implementation review](../phase-2/DESIGN-REVIEW.md).
No fixed presentation classes remain in Button behavior. Its accessible label,
icon semantics, native loading, form behavior and composition remain explicit.
Disabled slotted anchors now have behavior guards that also work without visuals.

Production checks cover 1,152 state/size/mode cases at 1280/390, exact effects and
typography, all sizes at 200% text, reduced motion, keyboard/forced-color focus,
long labels, stable pending geometry and the shared recipe inside Dialog. The
required build/type/lint/test checks, 764 unit tests, 91 stories (14 bare Button
stories) and core/React package build/typechecks pass. No engine dependency enters
the authored scope/Button graph; all 2,543 original files and logical Git state
still match baseline, retaining the binary-index caveat.

Native-disabled pending is retained. After two animation frames, the production
probe measures focus on body; the Phase 5 failed-save recovery obligation remains.
Source-exact visuals do not imply source-exact pending behavior or an actual
composited APCA audit. Input/Card, finished Dialog and integration/packaging were
not implemented. Work remains local and uncommitted alongside Phase 1.

See [Phase 2 evidence and limits](../phase-2/README.md).
**Historical boundary:** Phase 3 was explicitly authorized in its own chat and completed below.

## Phase 3 — Input and Frame-style Card

### Input

**Files:** Input, InputGroup and their co-located recipes/stories; Field/Label composition only where the pilot requires it.

**Reuse:** native text editing and value events, accessible naming, invalid/disabled/read-only attributes, InputGroup slots and autofill handling.

**Change:**

- Keep all three Input variants. `bordered` becomes the Sodium field; `borderless` and `ghost` get proposed derived styles from Sodium field tokens, visibly compared with the source-exact field and accepted only after recorded design review. No component passes an Input variant today, but they are part of the public contract, and Textarea, NativeSelect, Select and InputGroup share the same `bordered`/`borderless` pattern.
- The field consumes dedicated field-surface roles instead of Card's container fill (today `bordered` reads `bg-container`, the same role as Card).
- Use 26/32/36px values, exact insets and sans/mono value roles.
- Replace generic outline focus with the source field edge/halo recipe; retain a visible focus indicator. Add Tailwind's `outline-hidden` to the focused field box, so High Contrast users still see focus after the system removes the halo.
- Keep Sodium's 13/14/15px field text. iOS Safari zooms in when the user taps a field with text under 16px; record this in the coverage file instead of adding a touch query.
- Apply one state precedence across standalone and grouped fields: hover < focus < invalid < invalid+focus < disabled; read-only suppresses hover, not keyboard access.
- Compose one leading/trailing example to verify glyph/action alignment and focus propagation. Do not expand into all search/copy/password modes now.

**Done when:** both modes cover empty/filled, hover, focus, invalid, invalid+focus, disabled, read-only, long content and autofill inspection; grouped parts share the same state and geometry. Field styling changes do not alter Card surfaces. The derived variants have recorded design review outcomes. Applicable Input and InputGroup behavior play functions pass under the bare look. With forced colors emulated in the test browser, the focused field shows an outline.

### Card → Frame-style region

**Files:** Card parts, recipes and stories; shared region geometry roles.

**Reuse:** header/body/footer/title/description composition and ordinary child content.

**Change:**

- Add reusable frame/panel surface treatments; both are square and shadowless.
- Keep `div` as the Card root default and add `asChild`, so a composition can render a `section` with `aria-labelledby` pointing at its CardTitle. A named `section` is a landmark: making every Card one would add a landmark per Card for screen-reader users. Sodium Frame's `section` root is therefore an opt-in, not the default. CardTitle already renders `h3`, with `asChild` for other levels.
- Replace the default grid/padding recipe with a 38px region header, 12px shared inset, correct mono name/meta typography and ruled content/footer sections.
- Support flush rows and multiple divided body sections without per-screen border code.
- Add no fabricated hover/pressed state to a noninteractive region; child controls own their interactions.

**Done when:** the same parts render a data region and a form region, with long titles, metadata, flush rows, wrapping actions and visible child focus indicators. Only content/composition differs between instances.

### Phase 3 completion — 11 December 2026

Input/InputGroup now consume shared source-selected field states and typography;
all supported variants/sizes remain, with reviewed borderless/ghost treatments.
Component recipes own presentation, including layout, autofill and optical slots.
Frame-style Card supplies frame/panel, explicit section opt-in, metadata, flush
rows, divided bodies and wrapping actions. No component appearance repairs are
required at the call sites. See [contract review](../phase-3/CONTRACT-REVIEW.md).

Required build/type/lint/test checks pass: 764 unit tests and 126 stories, including
9 bare Input and 7 bare InputGroup stories. Core/React package builds/typechecks
pass. Production proof checks 1,032 field cases in both modes at 1280/390, source
values, typography/geometry, 200% text growth, real autofill, forced-color outlines,
Card composition, nested isolation and portal reuse. All 1,152 Button regression
cases also pass. The 2,543 original files and logical Git state still match,
retaining the Phase 0 binary-index caveat. Work is local and uncommitted.

Read [Phase 3 evidence](../phase-3/README.md), [coverage limits](../phase-3/COVERAGE.md)
and [derived design review](../phase-3/DESIGN-REVIEW.md). At that checkpoint Dialog remained inherited;
composited contrast, real-phone focus/zoom and failed-save focus recovery remain
later proof. No Phase 4 or Phase 5 implementation was started.

Phase 4 was subsequently authorized in a separate chat and is complete below.

## Phase 4 — Dialog and overlay scope

**Files:** Dialog parts/recipes/stories, look scope and the relevant overlay-layout helpers.

**Reuse:** installed Radix Dialog primitives; root/trigger/close behavior; title/description; keyboard focus management; scrollable body. Keep the existing exit-presence mechanism where needed rather than breaking unmount timing.

**Change**

- Give the selected recipe coordinated ownership of content, overlay, header, title, description, body, footer and close-control styling.
- Render overlay and content into the portal container proven in Phase 1. Portal content must inherit the same authored variables and mode as its trigger.
- Add a size prop for the exact 400/480/640px maxima; current Dialog has one `max-w-lg` width. Apply side clearance, maximum height `calc(100svh - 64px)` (Phase 0 step 6), the browser's default scrollbar in the body, 38px header, 12px inset, no blur/shadow and 160/120ms fade.
- Render the 26px ghost close control inside DialogHeader, after the title, in the component's DOM, rather than inheriting the current absolute top/right control from DialogContent. This is the pilot's supported anatomy. A later recipe may change visual placement while preserving meaningful reading and keyboard order. A genuinely different anatomy requires explicit component/composition work and validation; it is not promised through CSS alone.
- Reuse the finished Button and Input recipes inside the Dialog. Do not create dialog-only copies of either.

**First-proof state scope:** ordinary open/closed Dialog, long body, keyboard focus and a controlled local form showing validation/pending/failure/success. The demo may set these states explicitly; this does not establish an automatic async `onAction` API. Keep any behavior deviation from Sodium visible in the coverage record.

**Outside this milestone:** Sodium's generic promise controller, global dismissal lock while pending, footer Enter policy, typed destructive confirmation and exact nested-dialog dimming policy. These are separate behavior contracts, not prerequisites for proving reusable visuals on an ordinary Dialog.

**Done when**

- Tab/Shift+Tab remain within the modal; Escape/close work under the chosen ordinary-dialog policy; focus returns to the trigger.
- Title and description are announced, body scrolling is usable and focused elements are not clipped.
- Opening from a dark look scope does not produce a light/default-themed portal.
- Trigger and overlay render the same identity in narrow/wide layouts and reduced-motion mode.
- Content unmount waits for the intended exit; opening/closing repeatedly does not leave stale overlays or scroll locks.
- Applicable Dialog behavior play functions pass under the bare look; styled accessibility and visual checks remain separate gates.

### Phase 4 completion — 11 December 2026

Dialog now consumes the complete component-owned Sodium recipe selected in source.
It has 400/480/640px maxima, 16px side clearance, the stable svh-minus-64px cap,
source panel/scrim/type/insets, a 26px shared ghost Button inside the header,
optional metadata, a scrolling body and a wrapping footer. Generated and composed
content APIs remain. All presentation is recipe-owned; the portal host is unchanged.
See [contract review](../phase-4/CONTRACT-REVIEW.md) and
[design review](../phase-4/DESIGN-REVIEW.md).

Required build/type/lint/test and core/React build/typecheck pass: **764 unit tests,
144 stories**, including **21 styled and 10 bare Dialog cases**. Styled axe checks
include open light/dark portals. Production proof covers 12 size/mode/viewport
combinations and 34 additional checks at 1280/390, including 200% text, keyboard
trap/return, focused-field clearance, exact 160/120ms fades, interrupted exits,
reduced motion, nested preferences, cleanup and no html writes. The 1,032 field
and 1,152 Button regression cases pass again. Original audit matches 2,543 files
and logical Git state, retaining the Phase 0 binary-index caveat.

[Phase 4 evidence](../phase-4/README.md) keeps failed and final proof separately
from prior phases. The state gallery supplies explicit fixtures; no async save
flow, dismissal controller or destructive policy was added. Real-phone checks,
composited contrast, failed-save focus recovery, authoring/package guidance and
the screen-override lint gate remain Phase 5. Work remains local and uncommitted.

**Phase 4 handoff boundary:** Phase 5 was subsequently authorized in a separate chat; its implementation and acceptance status are recorded below.

## Phase 5 — integration, agent handoff and validation

### A small working screen

Build a “Pipeline settings” region:

1. A Frame-style Card presents a pipeline name and settings summary.
2. A Button opens a Dialog.
3. The Dialog contains labeled Input fields and ordinary Save/Cancel actions.
4. Local fixture state can show invalid input, pending, failure and success. No backend is required.
5. The same Button/Input recipes appear outside and inside the Dialog.
6. After a failed save, keyboard focus is on a known element (the Save button or the failure message), not `body`.
7. On a real iPhone, open the Dialog and tap a field. Record whether the page zooms (the known touch-text difference) and whether focused fields stay visible.

This is an integration proof, not a new SaaS product or a full backfill simulation.

### Screen styling rule

A lint rule in `apps/identity-lab` allows only layout utilities (margin, width, flex/grid placement) in `className` on Button, Input, InputGroup, Card and Dialog parts. It turns "screens do not repair component appearance" into a check instead of a review promise. The repository's existing `@nxds/*` ESLint rules are the pattern to follow.

### Agent-facing outputs

- `recipes/SODIUM.md`: exact visual and usage specification.
- Authored foundation values, semantic mappings and component recipes.
- A compact `AUTHORING.md` for any agent: source → affected requirements → role mapping → recipes → component cases → derived-style review → screen → evidence → update `spec-hash.ts`. Missing information must be listed, not invented silently. Record evidence before acknowledging a changed specification hash.
- A coverage file listing supported components/variants/states/modes, deliberate behavior differences, and source-exact versus derived styles. Each derived style includes its rationale, review status and linked gallery evidence; unreviewed entries remain incomplete.
- Local screenshots/measurements and test results linked to the source revision and recipe version.
- A minimal example showing how to activate the look and compose the four families.

### Verification gates

| Gate | Evidence required |
| --- | --- |
| Build and types | Focused package build/typecheck and a clean lab production build |
| Value agreement and spec acknowledgement | `ledger.test.ts`: mapped values agree with Appendix A; the spec hash detects changes. A requirement-to-evidence record covers affected prose, role mappings and states; hash equality alone is not implementation correctness |
| No fallback | `coverage.test.ts`: every `--nx-*` variable the recipes read has a Sodium value in both modes; geometry is unchanged under every `data-density` value |
| Behavior separation evidence | Applicable Button, Input, InputGroup and Dialog behavior play functions pass under the bare look; this covers those interactions, not full separation or accessibility |
| Derived-style review | Gallery comparison of derived and source-exact variants in relevant states; recorded rationale and review outcome before derived coverage is accepted |
| Visual states | Captures at 390px and 1280px in light/dark, with the exact fonts loaded; record mismatches against the source, not a vague “looks close” verdict |
| Text/geometry | 200% text zoom, enlarged text-size preference, long labels/titles, clipping, wrapping and header/body alignment |
| Behavior/accessibility | Story play checks for the selected states, focus after a failed save, field focus outline under emulated forced colors, accessibility scan plus manual keyboard and accessible-name checks |
| Phone | Real-iPhone check of the settings flow: field-tap zoom recorded, focus visible, Dialog height stable while scrolling |
| Contrast | Evaluate actual foreground/background pairs including gradients/composited surfaces; raw token contrast alone is insufficient |
| Isolation | No look leakage to neighboring host content; `<html>` is untouched; dialogs retain scoped values; repeated mount/open/close is clean |
| Reuse | The lab lint rule passes; change a shared role/recipe once and verify all relevant instances update |

These gates are complementary. A hash detects specification drift, the ledger checks mapped values, and token coverage checks that referenced values are supplied; none proves that a semantic role or prose rule was implemented correctly. Bare-look tests exercise selected interactions. Rendered state review, accessibility checks and the working integration flow remain required.

Use the existing story/play-function approach for components, not new app component test files or frozen snapshots. Existing core-token or class-merge tests remain appropriate where their implementation changes. Visual captures are review evidence with measured differences, not self-validating snapshots.

The existing `audit:contrast` targets the derived-theme engine. Passing it alone would not validate an authored Sodium identity. Select or extend coverage for the actual authored/composited pairs and report which standard/threshold was checked. Do not silently change an exact source value to pass a gate; show the conflict and record the design decision.

### Phase 5 implementation — 11 December 2026

The Pipeline settings composition now combines a Frame-style Card summary, shared
Inputs and Buttons, and a scoped Dialog with local validation, pending, one-shot
failure, retry and success. Failure focuses the alert after commit; successful
retry preserves edits, updates the summary and returns focus. Ordinary dismissal
remains available, and late results cannot overwrite a dismissed/reopened editor.
No shared recipe or behavior contract was broadened.

The identity-lab appearance rule is implemented, with 28 rule tests; it also
covers the shared example composition. [AUTHORING.md](../../AUTHORING.md) explains
source-to-recipe work, evidence-before-hash acknowledgement, local packaging and
the separate Lime/synthetic boundaries. [Final coverage](../phase-5/COVERAGE.md)
links the source/derived reviews and every acceptance gate.

Required checks pass: **792 unit tests and 152 stories**, including eight new
integration stories and the inherited bare-behavior checks. Lab and core/React
builds/types pass. Fresh production proof covers light/dark at 1280/390, 200% text,
validation/pending/failure/retry/success, keyboard/focus, forced-color outlines,
late-result safety, shared-role propagation, scope isolation and cleanup.

Actual rasterized contrast covers 198 foreground/surface cases (172 active),
including Button gradients and transparent surfaces. All measured active text
ratios exceed 4.5:1; 12 cases miss the project's APCA role floors. Field-boundary
contrast is recorded separately. Exact source colors remain unchanged; see
[contrast evidence and decision](../phase-5/CONTRAST.md). This is not an unqualified
contrast pass. The user-assisted [real-iPhone report](../phase-5/PHONE.md) is still
pending. Phase 5 acceptance remains open until those items are resolved; do not
call Sodium acceptance complete from automated checks alone. The later explicit
Lime authorization below supersedes the original sequencing gate, not acceptance.

Work is local and uncommitted. Original Nexus remains untouched; the read-only
2,543-file/logical-Git audit retains the Phase 0 binary-index caveat. No remote,
publication, deployment, commit or worktree was created.

### Definition of done

A developer can compose the covered screen from Nexus components without knowing Sodium's individual color/edge/typography values. Those values and state decisions live in the selected look. The result is consistent in both modes, including the Dialog, and its measured limitations are explicit.

The original plan waited for Sodium acceptance before applying Lime. The user
explicitly changed that sequence on 11 December 2026 as recorded below. Neither
proof establishes arbitrary-identity or all-component support.

### Lime reference proof and separate synthetic stress cases

**Lime reference proof:** inspect and pin Lime's actual Markdown and source, map the supported components and list the differences it really specifies. Implement and evaluate those requirements without adding invented traits to the reference. Unspecified cases use the same explicit derived-style proposal and review process as Sodium. Any required new anatomy is recorded as component work, not hidden in a style-only claim.

Use a fresh-session author who reads the Lime Markdown, the component contracts and AUTHORING.md without depending on Sodium's implementation. This tests the documented authoring workflow. Report reference fidelity separately from architectural flexibility.

**Synthetic stress tests:** where the verified Lime reference does not exercise a useful capability, use clearly labeled synthetic fixtures rather than calling that capability Lime. Candidate challenges include rounded corners, elevation and backdrop blur, a different weight/size scale, press motion, an underline field or a floating close-control presentation. These are test ideas, not assertions about Lime's design.

A candidate new variant or part first goes through contract review. Adding a style for existing anatomy should not require screen repairs. Adding genuinely new anatomy may require component/composition changes and corresponding tests; record those costs. Do not promise that every new part can be added with only a recipe key. Keep synthetic results separate from source-exact Lime acceptance.

## Decisions and risks to keep visible

| Item | Proposed decision | Why |
| --- | --- | --- |
| Separate project destination | `/Users/temp/code/nexus-next`, cloned with full history; authored uncommitted work imported as one commit; no remote, per the user’s local-only choice | Preserves the original and keeps blame; the projects co-exist (Phase 0 step 7), so corresponding original-project issues are recorded for separately scoped work |
| Markdown handling | An agent (Codex today) authors source from the recipe | Matches the user's chosen agent-first workflow |
| Value source | SODIUM.md Appendix A, checked by `ledger.test.ts` and the spec hash | One table; a Markdown edit cannot pass CI unnoticed |
| Identity selection | One active look in source/build for the pilot | Avoids building a runtime registry before the recipe boundary is proven |
| Appearance engine | Split: the look replaces color derivation and structure modes; a preferences module keeps user settings; remove engine code only after its consumers are inspected | The provider does more than color; removing it whole would also remove text size and reduced motion |
| Fonts vs preferences | The look owns font families; the text-size preference stays | Fonts are part of Sodium's identity; text size is an accessibility setting |
| Mode marker | `.dark` class on the scope element and portal container | nxds emits dark values under a `.dark` class selector, so it works below `<html>` |
| Leakage | Required recipe keys; `coverage.test.ts`; no mode-scaled utilities in Sodium recipes | `:root` defaults and density/radius/shadow/border-width modes would otherwise show Nexus values |
| Variant contracts (revised 11 December 2026) | Preserve existing supported keys for the pilot. Every look covers the agreed contract; derived styles need recorded design review. Future shared extensions require explicit review of semantics, anatomy and impact | Preserves supported APIs without assuming every look-specific request should become a universal requirement |
| Foundation role collision | Bind fields and panels separately in recipes | One `container` color cannot match both source surfaces |
| Structural flexibility | Keep only behavior necessities fixed; recipes own presentation layout. Bare-look checks provide limited behavior evidence. New anatomy can require component changes | Avoids freezing existing layout opinions into the new boundary or promising arbitrary shape through CSS |
| Dialog close placement | Inside DialogHeader for the supported pilot anatomy; different anatomy requires an explicit component/composition decision | Preserve meaningful reading and keyboard order when changing presentation |
| Card semantics | `div` by default; `section` with `aria-labelledby` as an opt-in through `asChild` | Avoids one landmark per Card |
| Pending/async behavior | Preserve existing semantics by default; check focus after a failed save; list deviations and optional later changes | Avoid making visual extraction a hidden interaction rewrite, without hiding a focus defect |
| Accessibility preferences | Explicit in-app reduced-motion preference; no OS, pointer or support queries; High Contrast focus kept through Tailwind's `outline-hidden` | One appearance per variant × size × mode, without losing focus visibility in High Contrast |
| Dialog height | `calc(100svh - 64px)` | Keeps the Dialog steady on phones while the address bar moves |
| Touch text size | Keep Sodium's sizes; record the iOS zoom | Matches Sodium on every device; the zoom is a known, measured cost |
| `@property` | Allowed | Widely available around January 2027; a missing feature only stops the light from fading |
| Framework coverage | React 19 only; Vue, React 18 and parity removed from the copy | Keep the first proof bounded; stop inherited rules from asking for ports |
| Distribution | The pilot does not ship through `nxds-cli`. If the CLI stays later, it must copy the active look with each component | Components import `active-look.ts` |
| Source drift | Keep fetched manifests/hashes and license notices | “Sodium” online can change; the pilot needs a stable target |

**Decided 11 December 2026:** nexus-next co-exists with Nexus and this work changes only the new project; existing supported variants stay, derived styles require review and new shared contracts grow deliberately; the new-project rules in Phase 0 step 6 (`svh` Dialog height, no environment queries with Tailwind's `outline-hidden` for High Contrast focus, `@property` allowed).

Phases 0–4 are complete. Phase 5 implementation and automated validation are complete; real-iPhone acceptance and the source-color contrast decision remain open. Adding a remote, publishing or deploying is outside the current local-only scope.

## Technology evidence and guidance

- Current installed versions inspected: Radix Dialog **1.1.15**, Radix Portal **1.1.9**, Tailwind **4.3.0**; React package targets React 19. No dependency upgrade is part of this plan.
- The local docs MCP connector was not exposed, so official sources were used as fallback. [Radix Dialog's custom portal container](https://www.radix-ui.com/primitives/docs/components/dialog#custom-portal-container) supports the scoping direction. Its current page labels a newer Dialog version; the installed 1.1.15 declarations were separately checked and expose `DialogPortalProps.container`. Mounted behavior and exit presence are verified in Phase 4.
- [Tailwind source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files) requires complete discoverable class names and documents explicit source registration. Use static recipe maps, include their files in compilation and verify a production build.
- Existing repository guidance reviewed: component-owned styling, simple explicit composition, testing through stories, effects only for external synchronization and documented React18/Vue parity boundaries. The new project's rules must state the React-first pilot scope explicitly rather than accidentally presenting all inherited release checks as satisfied.
- Phase 4 guidance, installed-source verification, fallback lookup limits and browser verification are recorded in [GUIDANCE.md](../phase-4/GUIDANCE.md).

## Current delivery state

Phase 0 is complete in `/Users/temp/code/nexus-next`. The independent clone has full history, an import commit, React-only pilot instructions and a working local baseline lab. Validation is recorded above and in the new project's Phase 0 report. Original Nexus source and logical Git state are unchanged.

Phases 1–4 subsequently completed the foundations, preferences/scope split and Button/Input/InputGroup/Card/Dialog recipes. Phase 5 implements the final settings flow, lint gate and authoring/packaging guidance, with passing automated checks. Actual contrast conflicts and the awaited real-iPhone report are recorded in docs/phase-5. Sodium acceptance remains open. Phase 6 Lime was subsequently authorized and
implemented as recorded below; synthetic work has not started. The companion
HTML/Markdown artifacts reflect this sequencing decision. The user explicitly approved updating those two external plan documents after automatic review flagged the checkout-only boundary.


## Phase 6 — Lime reference proof

This section is history. Lime now lives in `systems/lime` under the [separate-design-systems design](../superpowers/specs/2026-12-11-lime-first-separate-design-systems-design.md). Sodium now lives in `systems/sodium`. The shared packages select no look.

Authorized 11 December 2026 in this separate chat. The user said “cool go ahead”
after the proposed fresh-session Lime phase; the iPhone check remains deferred,
and “ignore the proposal” sets aside the Sodium color proposal. This is an
explicit sequencing exception, not a phone, contrast or overall Sodium pass.

Lime's actual Markdown and relevant authoritative registry responses are pinned
with SHA-256 provenance, extracted declarations, MIT license and local licensed
Hanken Grotesk. `recipes/LIME.md` has 128 source values per effective mode and
explicit mappings. The author used Lime's own specification, the shared contracts
and AUTHORING.md; Sodium implementation was not the design specification.

Five complete component-owned recipes now select Lime in source. The original
Pipeline composition and behavior are unchanged. Source materials, 32/40/48px
controls, 12/16/24px field/Card/Dialog radii, pill actions, glow and press scale
come from Lime. Error/dashed buttons, borderless/ghost/mono fields, InputGroup,
Card extension parts and centered pending have a visible derived review. No
contract keys or renderer anatomy were added. Unsupported solid Button and
raised/glow/interactive Card remain explicit. No screen appearance repairs.

See [coverage](../phase-6/COVERAGE.md), [contract review](../phase-6/CONTRACT-REVIEW.md),
[derived review](../phase-6/DESIGN-REVIEW.md), [contrast](../phase-6/CONTRAST.md) and
[validation](../phase-6/validation.json). Current browser proof includes both
modes at 1280/390, the working save flow, source/derived states, keyboard and
focus, 200% text, explicit reduced motion, portals, reuse and isolation. Exact
source colors remain unchanged; contrast conflicts are limitations, not passes.
No real-iPhone result is claimed for Lime or Sodium.

Lime builds to `apps/identity-lab/dist/lime`; the existing Sodium production files
remain for the deferred phone check. No worktree, commit, remote, publication or
deployment is created. Original Nexus remains untouched. Stop at this reference
proof; no synthetic challenges, rollout or new identity is started.
