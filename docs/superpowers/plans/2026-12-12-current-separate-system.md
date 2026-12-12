# Current as a Separate Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Current as a self-contained design system in `systems/current/`, from the authored recipe `recipes/CURRENT.md`, that passes the shared acceptance floor plus the recipe's own blocking additions.

**Architecture:** Current copies Sodium's layout file for file: its own color engine copy, rule table, pairs, generator, style blocks, scope and preferences, fonts, Storybook, five components and lab. It imports nothing from `packages/*`, `apps/*` or another system. Behavior and anatomy come from Sodium's reviewed component files. The look comes from the recipe's tables. The engine stays byte-identical to every other system's copy. Two floor checks sit on top of it in Current's own files: WCAG AA beside APCA for every text pair, and a state check that keeps rest, hover and pressed apart and in the recipe's order. The fixer stays APCA-only (the user ruled "not now" on an engine change), so WCAG AA is measured after it and a brand color that fails leaves the list. The recipe's proving flow is one working screen in the lab, with a story that walks it.

**Tech Stack:** React 19, Tailwind CSS 4.3 (`nx:` prefix), Radix Dialog and Slot, class-variance-authority, tailwind-merge, clsx, culori 4, apca-w3, Storybook 10 with Vitest 4 browser tests (Playwright), Vite 7, pnpm workspaces.

**Spec:** `recipes/CURRENT.md` (moved to `systems/current/spec/CURRENT.md` in Task 1). Acceptance: `/Users/temp/code/nexus-next/docs/superpowers/specs/2026-12-12-system-acceptance-floor-design.md` (uncommitted draft in the main checkout; read it from that path). Design: `docs/superpowers/specs/2026-12-11-lime-first-separate-design-systems-design.md`. Worked examples: `docs/superpowers/plans/2026-12-12-sodium-separate-system.md`, `systems/sodium/` and `systems/sodium/GAPS.md`, then `systems/lime/`.

## Global Constraints

- **Branch and git.** Work on `claude/current-system-55cbe0` in `/Users/temp/code/nexus-next/.claude/worktrees/current-system-55cbe0`. Stage only the files a task names; never `git add -A` or `git add .`. Never run `git stash`, `git checkout -- <path>`, `git restore` or `git reset --hard`. Don't push or open a pull request until the user asks. Then rebase onto `main`, open it as `.claude/rules/github.md` describes, and post the review from the bot account. Systems merge into `main` one at a time.
- **Root files are not ours.** The branch is rebased onto `main` at `d6881886` (PRs #3 and #7), where root config finds every folder in `systems/`: `pnpm-workspace.yaml` takes `systems/*`, `scripts/systems.mjs` feeds ESLint and Vitest, and each system runs its stories through its own `vitest.config.ts` (PR #10). Never edit the root `package.json`, `vitest.config.ts`, `eslint.config.js`, `pnpm-workspace.yaml`, `.prettierignore`, `scripts/`, shared docs or `.claude/rules`. The one root file this branch changes is `pnpm-lock.yaml`, with the importer entry `pnpm install` writes for the new package. A root change Current needs goes to the main session.
- **Engine stays identical.** Every non-test file in `systems/current/color/engine/` is byte-identical to the other systems' copies, with no extra files. `node scripts/check-systems.mjs` enforces it. An engine change goes to the main session first, because it must reach every copy.
- **System scripts.** `systems/current/package.json` is named `@nexus-next/current` and defines exactly Lime's nine scripts: `generate`, `check`, `lab`, `lab:build`, `layout`, `test` (`vitest run`, with `systems/current/vitest.config.ts` a copy of Lime's), `typecheck`, `storybook` (`storybook dev -p 6010`) and `build-storybook`. Run them with `pnpm -F ./systems/current <script>`; root `pnpm build`, `typecheck`, `test` and `lint` include Current on their own. Root `pnpm test:unit` runs every system's `check`, so it fails for Current until Task 4 writes `generate.mjs`. Until then use the narrower commands each task names.
- **No silent passes.** Every check says what it checked and fails when it checked nothing. Scripts print counts (`checked 58 text pairs, 21 edges and 13 ladders × 4 brands`, `checked 1,204 elements and 312 classes`). Tests assert that every collection they loop over is non-empty and put counts in assertion messages. A failed file read fails the check: no `try`/`catch` that turns an error into a pass, and no missing folder that quietly matches nothing.
- **Every class exists.** Every `nx:` class in source compiles to CSS (Task 5), and every `nx:` class on a rendered lab element has a rule in the lab's built CSS (Task 12). This catches classes assembled at runtime.
- **Separation.** Nothing under `systems/current/` imports from `@nxds/*`, `packages/`, `apps/` or another system. Copy a file instead. Repo tooling stays shared: root ESLint config, `@nxds/eslint-plugin`, root `vitest.config.ts`, `tsconfig.base.json`, pnpm settings.
- **Layout.** File names and folders match `systems/sodium/`. A Current file that does Sodium's job has Sodium's path. The only new files are the ones the floor, the recipe or the main session's process adds: `color/states.ts`, `color/states.test.ts`, `color/recipe.ts`, `color/summary.ts`, `lab/course-fixture.ts`, `lab/course-art.tsx`, `lab/Screen.stories.tsx`. The proving screen itself is `lab/screen.tsx`, the file Lime's and Sodium's labs use for their screens (PR #8). Nothing new goes in `color/engine/`.
- **No system name in an identifier.** No custom property, `@utility`, `@keyframes`, `@property`, `data-slot` value, story title, brand name or token name contains `current`, `lime` or `sodium`. "current" is an English word: prose, the CSS keyword `currentColor`, Tailwind's own `*-current` utilities and the `aria-current` attribute are fine. Lab state values use `completed`, `active` and `upcoming`, never `current`.
- **Color names.** Color variables are `--nx-color-<role>-<part>-<state>`. Task 3's names table is binding. Non-color names reuse Sodium's or Lime's name for the same role, otherwise an nxds family prefix with a descriptive suffix. Every name that is not an existing nxds name goes in `GAPS.md`. Existing names are in `packages/core/src/lib/token-registry.ts` (read only; never import it).
- **Text contrast.** Every text pair meets its APCA floor (body 75, ui 60, incidental 45) **and** a WCAG 2 ratio of 4.5:1, for every listed brand in both modes. The engine's fixer moves colors for APCA only; WCAG is measured after it, in Current's own code. A brand color whose pairs can't reach 4.5:1 leaves the list, unless a rule is rewritten so its starting colors pass. If the lowest-tier text pairs can't reach 4.5:1 at all, the `GAPS.md` summary says so, with every dropped brand color and why. A tier is never lowered. Large text gets no 3:1 relief: every text pair uses 4.5:1. Disabled text is exempt.
- **Non-text contrast.** Control-identifying edges, focus outlines and the pending arc reach 3:1 against the surface next to them. Decorative lines, Card edges and filled buttons against the page are not checked.
- **States.** Rest, hover and pressed paints are at least 0.02 apart in OKLab (culori `differenceEuclidean('oklab')`) between neighbours, after the fixer, for every ladder in Task 4 and every listed brand. Where the recipe gives distinct values, the lighter/darker direction between neighbours matches the recipe's own values in that mode. A ladder failure fails generation, so the brand leaves the list.
- **Brand.** The picked brand color never moves: light `primary-background` equals the brand exactly. Colors derived from it may move, and so may fixed grays and status colors. Exact recipe colors are not a goal. When the fixer would flatten or invert a ladder, rewrite the rule so its starting colors already pass. If a brand still fails, swap it for one that fits the constraints and record the swap.
- **Classes.** Write every class name out whole, so Tailwind sees it. Never build one from pieces. Keep class strings and maps in variables named `…Classes`, so ESLint lints them.
- **No hard-coded colors** in components, style blocks or lab code. The overlay shadow in `values.ts` is the one literal color.
- **One place per state.** No `data-force-*`. Component files carry no state guards such as `:not(:disabled,…)`. Each state is written once, in a style block under `styles/`.
- **Variants, exactly the recipe's.** Button: `default`, `secondary`, `outline`, `ghost`, `destructive`, `error`, `dashed`, `link`; sizes `sm`, `default`, `lg`, `icon-sm`, `icon`, `icon-lg`. Input: `variant` `bordered`, `borderless`, `ghost`, `mono`; sizes `sm`, `default`, `lg`. Card: `frame`, `panel`. Dialog sizes `sm`, `default`, `lg`. No gradient, glow or press scale on any variant.
- **Anatomy stays Sodium's.** No new parts. Card media, Input labels, hints and errors are composed around the parts, not added as parts (see "Calls made without explicit approval").
- **No environment branching.** `prefers-color-scheme` is the only allowed query. Reduced motion and text size are explicit preferences. Only Baseline widely available CSS: container queries and `color-mix()` are fine, relative color syntax is not.
- **Tests.** Stories are the component tests. No snapshots. Scripts get no tests of their own. Verify library APIs against installed code; the docs MCP server is down.
- **Ports.** Current's Storybook runs on 6010 (the main session's allocation: Carbon 6009, Ledger 6011) and its lab on 5177.
- **Downloads.** Only the DM Sans files the user approved (Task 5). Nothing else.
- **Gaps.** Every gap the agent fills goes in `systems/current/GAPS.md`, one entry per gap: what was missing, what was chosen, and why. Use Sodium's headings and entry style. Every recipe item not met goes under "Open items". `GAPS.md` opens with a one-screen summary, before any detailed entry: a table of what changes the look. It lists the colors the fixer moved at least 0.02 (generated, Task 4), the parts and values the agent invented, and the recipe items not met or left open. With no review step, the summary is what the user reads.

## Decisions this plan asks the user for

The user approved the plan as written on 12 December 2026, with both recommendations below.

1. **`error` and `link` Button states.** The recipe gives `error` one fill in all three states (only the inset edge grows) and `link` no fill (only the underline grows). The floor's States check needs neighbours 0.02 apart, and the floor wins a conflict. **Recommended:** keep the recipe's edges and underlines, and add the smallest color step the check needs. `error` hover and pressed fills step from the danger wash toward the danger color (`error-subtle-hover`, `error-subtle-active`, both existing nxds names). `link` has no fill, so its ink steps from the link color toward the body text color (`primary-subtle-foreground-hover`, `-active`, new names). The recipe states no direction for either, so the check enforces distance only. Both go in `GAPS.md` under "Recipe and floor conflicts".
2. **DM Sans font files.** Nothing on this machine has DM Sans. **Recommended:** download the Latin-subset `woff2` files for weights 400 and 600 and the OFL licence text from the `@fontsource/dm-sans` package on the npm registry (`dm-sans-latin-400-normal.woff2`, `dm-sans-latin-600-normal.woff2`, `LICENSE`), roughly 10–20 KB per font file, and copy them into `systems/current/fonts/`. Task 5 reports the exact sizes before committing. Without approval, Task 5 falls back to `system-ui` and records the missing font as an open item.

**Engine path (decided).** WCAG AA inside the fixer would be an engine change in every copy. The user ruled "not now" on 12 December 2026, so this round takes path B: no engine change, and WCAG is checked after the fixer (Task 2). The user may revisit the engine option later.

## Calls made without explicit approval

- **Card media is composed.** The design keeps one anatomy in every system, so there is no `CardMedia` part. The lab puts a 16:9 media element in a `CardContent padding="none"` above the padded body.
- **Input stays a bare field.** Label, hint and linked error are composed around it in stories and the lab, as in Lime and Sodium.
- **Button labels wrap.** The recipe says a two-line label grows the button, so Current drops Sodium's single-line truncation.
- **Every text pair uses 4.5:1**, including titles that WCAG would let pass at 3:1. One rule is simpler and the titles use the body text color anyway.
- **The proving screen lives in `lab/`**, and its story runs in Current's Storybook. The floor calls it a test fixture, not a product screen.
- **The floor's 1280px width stays** beside the recipe's 320, 390, 768 and 1440px, so the layout check runs five widths at 100% and 200% text.
- **Lime's and Sodium's name tests change.** They scan file text for every folder name under `systems/`, so `currentColor` would fail them once `systems/current/` exists. Task 1 switches all three systems to an identifier check.
- **The fixer's moves are generated.** `generate` rewrites a marked block at the top of `GAPS.md` with every color it moved at least 0.02 for each brand, and `check` fails when the block is stale.
- **Grays stay fixed.** The recipe's grays are tinted cyan and say nothing about following the brand, so they stay as written for every brand.

## Review Focus

1. **The fixer inverts or flattens a ladder for a non-cyan brand.** This is Lime's hover-darker-than-rest bug. The recipe's own light pressed cyan already fails its label (Lc 51 against 60), and dark pressed danger fails too (57.8). → Task 4, `keeps every state ladder apart and in the recipe's order for every brand`.
2. **A pair that passes APCA but fails WCAG 4.5:1.** Incidental-tier placeholder and metadata text passes Lc 45 at about 3:1. → Task 2, `reports an incidental pair that passes APCA but not 4.5:1`; Task 4, `passes WCAG AA for every text pair and brand`.
3. **"current" in prose trips the name check, or a real identifier slips past it.** → Task 1, `flags a system name in an identifier and ignores it in prose`.
4. **A failed save loses the typed goal, or Escape with unsaved edits drops them silently.** → Task 13, `ProvingFlow` and `DiscardUnsavedGoal`.
5. **A dialog opened in dark mode portals to `document.body`** and must keep the dark tokens and preferences, including on `::before` and `::after`. → Task 6, `PortalContainerCopiesScope`; Task 11, `DarkOpenAccessibility`.

## Reviewer checklist

Every task reviewer gets this list with the task. These bugs reached late review in Lime and Sodium.

- A class name built at runtime from pieces, which Tailwind never sees.
- A `readable` rule that returns a token name instead of the resolved color.
- Translucent text or fills treated as opaque by the fixer or a check.
- A `fixed` color that is never parsed.
- A check script that swallows a read error or passes having checked nothing.
- The Dialog scrim disappearing during a handoff between two dialogs.
- A nested Dialog stack that does not close in one action.
- Card header heights that are not exact.
- A system name leaking into a lab script, an identifier or a story title.
- The dark-mode portal missing the scope class, tokens or preferences.
- An engine file that differs from the other systems' copies (`node scripts/check-systems.mjs`).

---

### Task 1: Workspace package, engine copy, moved recipe and the identifier name check

**Files:**
- Create: `systems/current/package.json`, `systems/current/tsconfig.json`
- Copy byte for byte: every file in `systems/sodium/color/engine/` → `systems/current/color/engine/`; `systems/sodium/.storybook/{main.ts,vitest.setup.ts}` → `systems/current/.storybook/` (root Vitest builds a story project for every system folder and fails every run until these two exist)
- Move: `git mv recipes/CURRENT.md systems/current/spec/CURRENT.md`
- Modify: `systems/lime/styles/styles.test.ts`, `systems/sodium/styles/styles.test.ts`, `pnpm-lock.yaml` (from `pnpm install`)

**Interfaces:**
- The copy carries Lime's and Sodium's review fixes: `readable` returns the resolved color, `fixed` values are validated, rule cycles throw, label polarity is chosen by feasibility, and moved colors stay in sRGB.
- Produces: the engine exports of `systems/sodium/color/engine/`, unchanged: `SHADES`, `type Shade`, `seedOklch`, `formatOklch`, `rampFromSeed`, `apcaLc`, `wcagRatio`, `compositeOver`, `toRgb`, `isOpaque`, `type Mode`, `type Tier`, `TIER_FLOORS`, `EDGE_RATIO`, `type TokenMap`, `type Pair`, `measure`, `passes`, `FixError`, `fixColors`, `type Rule`, `type RuleTable`, `evaluateRules`, `lockedTokens`.
- Produces, in each system's `styles.test.ts`: `namesIn(text: string): Map<string, string>` (identifier → kind), `definedNames(globs: string[]): Map<string, string>` (identifier → file), and the test `no defined name carries a system name`.

- [ ] **Step 1: Rewrite the name test in Lime and Sodium, and pin it with a fixture**

Their current test scans whole files for every folder name in `systems/`. Once `systems/current/package.json` exists, it matches `currentColor` in both systems and fails. Replace it in both files with an identifier check. `definedNames` collects, from `styles/**/*.css`, `components/**/*.tsx`, `scope/**/*`, `lib/**/*`, `lab/**/*.{ts,tsx,mjs,html,css}` and `color/brands.ts`:

| Identifier | Pattern |
| --- | --- |
| Custom property | `--[a-z0-9-]+` |
| Utility, keyframes, property | `@(?:utility\|keyframes\|property)\s+(--)?([\w-]+)` |
| Slot | `data-slot=["'{\`]([^"'\`}]+)` |
| Story title | `title:\s*['"]([^'"]+)` in `*.stories.tsx` |
| Brand | `name:\s*'([^']+)'` in `color/brands.ts` |

```ts
it('flags a system name in an identifier and ignores it in prose', () => {
  const sample = `/* the current step */ .x { color: currentColor; --nx-current-fill: red; }
    <li aria-current="step" data-slot="lesson">Current</li> @keyframes nx-lime-spin {}`;
  expect([...namesIn(sample).keys()].filter((name) => /current|lime/i.test(name)))
    .toEqual(['--nx-current-fill', 'nx-lime-spin']);
});
it('no defined name carries a system name', () => {
  expect(systemNames).toContain(basename(root));
  const names = definedNames(globs);
  expect(names.size, 'identifiers scanned').toBeGreaterThan(50);
  const pattern = new RegExp(systemNames.join('|'), 'i');
  expect([...names].filter(([name]) => pattern.test(name))).toEqual([]);
});
```

`filesIn` throws when a glob's folder is missing, instead of matching nothing. Lime's and Sodium's helpers are identical copies; a system never imports another's test helper.

- [ ] **Step 2: Run them and confirm the fixture test fails**

Run: `pnpm vitest run --project=unit systems/lime/styles/styles.test.ts systems/sodium/styles/styles.test.ts`
Expected: FAIL, `namesIn` is not defined.

- [ ] **Step 3: Create the package, copy the engine and move the recipe**
  - **`package.json`:** copy `systems/lime/package.json`. Name `@nexus-next/current`. Same dependency ranges. All nine scripts from the start, with `storybook` as `storybook dev -p 6010` and `test` as `vitest run --config ../../vitest.config.ts --project current`. `generate`, `check` and `layout` point at files later tasks create.
  - **`tsconfig.json`:** copy Sodium's.
  - **Engine:** copy each file byte for byte. Never change one.
  - **Recipe:** `git mv` it. Fix its one relative link (`../.agents/…` becomes `../../../.agents/…`) and nothing else.
  - **Install:** `pnpm install`.
  - **Boundary check:** a scratch file `systems/current/scratch.ts` containing `import '../sodium/brand.config.ts';` must fail `pnpm exec eslint systems/current/scratch.ts`. Delete it after.

- [ ] **Step 4: Run the checks and confirm they pass**

Run: `node scripts/check-systems.mjs && pnpm vitest run --project=unit systems/current systems/lime/styles systems/sodium/styles && pnpm -F ./systems/current typecheck && pnpm exec eslint systems/current systems/lime/styles systems/sodium/styles --max-warnings 0`
Expected: `check-systems` prints `Checked 3 systems (current, lime, sodium)` with identical engine files. The copied engine tests and both name tests PASS. Typecheck and lint exit 0.

- [ ] **Step 5: Commit**

```bash
git add systems/current/package.json systems/current/tsconfig.json systems/current/color/engine systems/current/spec recipes/CURRENT.md \
  systems/lime/styles/styles.test.ts systems/sodium/styles/styles.test.ts pnpm-lock.yaml
git commit -m "feat(current): add Current workspace package with its own color engine"
```

---

### Task 2: State ladders and WCAG AA text, outside the engine

The engine's fixer moves colors only until APCA passes. The user ruled "not now" on teaching it WCAG, so this task measures WCAG AA after the fixer, in Current's own code (path B). A text pair the fixer leaves under 4.5:1 fails generation, and its brand color leaves the list unless a rule is rewritten so its starting colors pass. Non-text 3:1 needs nothing new: the engine's edge pairs already use WCAG 3:1.

**Files:**
- Create: `systems/current/color/states.ts`
- Test: `systems/current/color/states.test.ts`

**Interfaces:**
- Consumes: `wcagRatio`, `compositeOver`, `isOpaque`, `type Pair`, `type Mode`, `type TokenMap` (Task 1)
- Produces:
  - `STATE_DISTANCE = 0.02`, `TEXT_RATIO = 4.5`
  - `type Direction = 'lighter' | 'darker'`; `type Ladder<Token extends string = string> = { name: string; steps: readonly Token[]; order?: Record<Mode, readonly Direction[]> }`
  - `ladderProblems(map: TokenMap, ladders: readonly Ladder[], mode: Mode): string[]`
  - `textRatio(map: TokenMap, pair: Extract<Pair, { kind: 'text' }>): number`, the worst WCAG ratio across a text pair's stops with its layers composited
  - `textRatioProblems(map: TokenMap, pairs: readonly Pair[]): string[]`, one line per text pair under `TEXT_RATIO`, as `muted-foreground on control-background: ratio 3.92 < 4.5`
  - `class FloorError extends Error { readonly problems: string[] }`

- [ ] **Step 1: Write the failing tests**

```ts
const ladder = { name: 'default', steps: ['rest', 'hover', 'pressed'], order: { light: ['darker', 'darker'], dark: ['lighter', 'darker'] } } as const;
it('passes neighbours 0.02 apart in the recipe order', () => {
  expect(ladderProblems({ rest: '#66d8ee', hover: '#47c8e2', pressed: '#29b5d2' }, [ladder], 'light')).toEqual([]);
});
it('reports neighbours closer than 0.02', () => {
  expect(ladderProblems({ rest: '#66d8ee', hover: '#64d6ec', pressed: '#29b5d2' }, [ladder], 'light'))
    .toEqual([expect.stringMatching(/^default light rest→hover 0\.0\d\d < 0\.02$/)]);
});
it('reports a step in the wrong direction', () => {
  expect(ladderProblems({ rest: '#66d8ee', hover: '#95e8f5', pressed: '#29b5d2' }, [ladder], 'light'))
    .toContainEqual('default light rest→hover should be darker');
});
it('checks only distance when the ladder has no order', () => {
  expect(ladderProblems({ a: '#fcecef', b: '#f6d5db' }, [{ name: 'error', steps: ['a', 'b'] }], 'dark')).toEqual([]);
});
it('throws on a translucent step or an empty ladder list', () => {
  expect(() => ladderProblems({ a: 'rgb(0 0 0 / 0.5)', b: '#000000' }, [{ name: 'x', steps: ['a', 'b'] }], 'light')).toThrow(/opaque/);
  expect(() => ladderProblems({}, [], 'light')).toThrow(/no ladders/);
});
it('reports an incidental pair that passes APCA but not 4.5:1', () => {
  const pair = { kind: 'text', fg: 'hint', bg: 'field', tier: 'incidental' } as const;
  const map = { hint: '#8a8a8a', field: '#ffffff' }; // Lc ≈ 52, ratio ≈ 3.4
  expect(textRatioProblems(map, [pair])).toEqual([expect.stringMatching(/^hint on field: ratio 3\.\d\d < 4\.5$/)]);
});
it('composites layers before measuring the ratio', () => {
  const pair = { kind: 'text', fg: 'fg', bg: 'bg', tier: 'ui', layers: ['wash'] } as const;
  expect(textRatio({ fg: '#000000', bg: '#ffffff', wash: 'rgb(0 0 0 / 0.5)' }, pair)).toBeLessThan(10);
});
```

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/current/color/states.test.ts`
Expected: FAIL, cannot resolve `./states.ts`.

- [ ] **Step 3: Implement `states.ts`.** Distance is culori's `differenceEuclidean('oklab')`; direction compares OKLab `L`. Every step and every text foreground must be opaque; layers may be translucent and are composited with `compositeOver`.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/current/color && pnpm -F ./systems/current typecheck && node scripts/check-systems.mjs`
Expected: PASS, and the engine copies stay identical.

- [ ] **Step 5: Commit**

```bash
git add systems/current/color/states.ts systems/current/color/states.test.ts
git commit -m "feat(current): check state ladders and WCAG AA text"
```

---

### Task 3: Brand list, color rules and the start of `GAPS.md`

**Files:**
- Create: `systems/current/color/brands.ts`, `systems/current/color/rules.ts`, `systems/current/color/recipe.ts`, `systems/current/brand.config.ts`, `systems/current/GAPS.md`
- Test: `systems/current/color/rules.test.ts`

**Interfaces:**
- Consumes: `Rule`, `RuleTable`, `evaluateRules`, `lockedTokens` (Task 1)
- Produces: `recipePalette(): Record<string, { light: string; dark: string }>` (role → values, scrim included); `brands` (`as const`, `{ name; value }[]`), `type BrandName`; `rules: RuleTable`; `type ColorToken = keyof typeof light`, with `dark: Record<ColorToken, Rule>`; `chosenBrand: BrandName = 'cyan'`.

**Brand list (binding start):** `cyan #66d8ee` (the recipe's action color, first), `navy #1e3a8a` (dark), `blue #2563eb` and `violet #7c3aed` (mid-tones). No red. If a color fails Task 4's check, swap it for another dark color or mid-tone (indigo `#4f46e5`, teal `#0f766e`) and record the swap.

**Color names (binding).** Every recipe role, and the Dialog scrim, maps to these tokens. **New** marks a name that is not an existing nxds name.

| Recipe role | Tokens | Recipe role | Tokens |
| --- | --- | --- | --- |
| `page` | `background` | `action` | `primary-background` (light: `{ brand: true }`) |
| `surface` | `container`, `popover` | `on-action` | `primary-foreground` |
| `well` | `muted`, `secondary-background`, `disabled` | `action-hover` | `primary-background-hover` |
| `field` | `control-background` | `action-pressed` | `primary-background-active` |
| `surface-hover` | `background-hover` | `link` | `primary-subtle-foreground` |
| `surface-pressed` | `background-active` | `focus` | `focus-default` |
| `text` | `foreground` | `danger` | `error-background`, `error-border`, `error-subtle-foreground` |
| `muted` | `muted-foreground`, `disabled-foreground` | `on-danger` | `error-foreground` |
| `line` | `border-default` | `danger-hover`, `danger-pressed` | `error-background-hover`, `error-background-active` |
| `control-edge` | `control-border` **new** | `danger-wash` | `error-subtle` |
| scrim | `overlay` | `success`, `success-wash` | `success-subtle-foreground`, `success-subtle` |
| | | `warning`, `warning-wash` | `warning-subtle-foreground`, `warning-subtle` |

Floor-conflict tokens with no recipe value (decision 1): `error-subtle-hover`, `error-subtle-active`, `primary-subtle-foreground-hover` **new**, `primary-subtle-foreground-active` **new**.

**Rule guidance (binding where stated):**
- Only light `primary-background` is `{ brand: true }`. Every other brand-derived color is a `mix` rule the fixer may move.
- `primary-foreground` in both modes: `{ readable: ['#102F39', '#ffffff'], on: 'primary-background' }`.
- Light hover and pressed mix the brand toward black, dark rest and hover toward white, dark pressed toward black, so cyan reproduces `#47C8E2`, `#29B5D2`, `#75DDEF`, `#95E8F5`, `#50C8DF`. `primary-subtle-foreground` and `focus-default` are brand mixes that reproduce the recipe's `link` and `focus`.
- `error-subtle-hover` and `-active` mix `error-subtle` toward `error-border`. The link inks mix `primary-subtle-foreground` toward `foreground`. Pick amounts that clear 0.02 per step.
- Grays, `control-border` and status colors are `fixed` rules with the recipe's values. `overlay` is fixed `rgb(10 35 44 / 0.44)` light and `rgb(0 0 0 / 0.64)` dark.
- Each ladder's starting colors should already pass Task 4's pairs where the recipe allows it. Where the recipe's own values fail, keep the recipe value as the rule and let the fixer move it, unless the move breaks a ladder. Then write a deviating rule and list it in `DEVIATIONS`.

- [ ] **Step 1: Write the failing tests**

```ts
/** The recipe's Semantic colors table: role → { light, dark }. */
const recipe = recipePalette(); // color/recipe.ts: rows `| page | #F5FAFC | #101C22 |` under "### Semantic colors"
const SPEC_NAMES: Record<string, ColorToken[]> = { page: ['background'], surface: ['container', 'popover'], /* every row of the binding table */ };
/** Tokens with no recipe value. Each has a GAPS.md entry. */
const FLOOR_TOKENS: ColorToken[] = ['error-subtle-hover', 'error-subtle-active', 'primary-subtle-foreground-hover', 'primary-subtle-foreground-active'];
/** Tokens whose rule deliberately leaves the recipe value. Each has a GAPS.md entry. */
const DEVIATIONS = new Set<string>([]);

it('carries a recipe role in every token but the floor tokens', () => { /* SPEC_NAMES ∪ FLOOR_TOKENS ∪ overlay equals the light table's keys */ });
it('reproduces the recipe for cyan before the fixer runs', () => { /* ΔE < 0.03 per token and mode, skipping DEVIATIONS; overlay also matches alpha */ });
it('evaluates for every listed brand in both modes', () => { /* no throw */ });
it('locks only the light brand fill', () => {
  expect([...lockedTokens(rules, 'light')]).toEqual(['primary-background']);
  expect([...lockedTokens(rules, 'dark')]).toEqual([]);
});
it('lists the recipe cyan first, one dark color, one mid-tone and no red', () => {
  expect(brands[0].value).toBe(recipe.action.light.toLowerCase());
  // dark: OKLCH L < 0.4; mid-tone: 0.4 ≤ L ≤ 0.7; isRed as in Sodium's rules.test.ts
});
```

`deltaE` and `isRed` are Sodium's. `recipePalette()` lives in `color/recipe.ts`, so the generator can read it too (Task 4). It reads `spec/CURRENT.md` and throws if it finds fewer than 25 rows or no scrim.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/current/color/rules.test.ts`
Expected: FAIL, cannot resolve `./rules.ts`.

- [ ] **Step 3: Write `brands.ts`, `brand.config.ts`, `rules.ts` and start `GAPS.md`**

Shape `rules.ts` like Sodium's: named helper rules, then `light`, then `dark`. `GAPS.md` opens with Sodium's preamble, naming `spec/CURRENT.md`, then the "Summary" table (empty rows for now, with the generated block's markers `<!-- fixer-moves:start -->` and `<!-- fixer-moves:end -->`), then "Pinned recipe", "Brand list", "Color rules" (one row per token: mode, rule, recipe value, output for cyan, ΔE) and "Recipe and floor conflicts" (decision 1, as the user ruled).

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/current/color && pnpm -F ./systems/current typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add systems/current/color/brands.ts systems/current/color/rules.ts systems/current/color/recipe.ts systems/current/color/rules.test.ts systems/current/brand.config.ts systems/current/GAPS.md
git commit -m "feat(current): add Current's brand list and color rules"
```

---

### Task 4: Pairs, ladders, fixed values and the generator

**Files:**
- Create: `systems/current/color/pairs.ts`, `systems/current/color/palette.ts`, `systems/current/color/summary.ts`, `systems/current/values.ts`, `systems/current/generate.mjs`, `systems/current/styles/tokens.css` (generated)
- Modify: `systems/current/GAPS.md` (its generated block)
- Test: `systems/current/color/palette.test.ts`, `systems/current/values.test.ts`

**Interfaces:**
- Consumes: `rules`, `ColorToken`, `brands`, `chosenBrand`, `recipePalette` (Task 3); `fixColors`, `measure`, `passes` (Task 1); `ladderProblems`, `textRatio`, `textRatioProblems`, `FloorError`, `Ladder` (Task 2)
- Produces:
  - `pairs: Record<Mode, readonly Pair<ColorToken>[]>` and `ladders: readonly Ladder<ColorToken>[]`
  - `type Values = Record<`--nx-${string}`, string>`, `values: Record<Mode, Values>`
  - `generateMode(brand, mode): TokenMap` runs the fixer, then throws `FloorError` when `textRatioProblems` or `ladderProblems` reports anything. `generatePalette(brand)` and `tokensCss(palette, values)` are Sodium's.
  - `summary.ts`: `type Move = { brand: string; mode: Mode; token: string; from: string; to: string; distance: number }`; `fixerMoves(): Move[]`, every token whose generated color is at least 0.02 from where it started, for every brand. For cyan it starts at the recipe value (through the names table); for every other brand at its rule's value. `movesBlock(moves: Move[]): string`, a Markdown table sorted by brand, mode and token.
  - `generate.mjs` is Sodium's with Current's imports, plus: it rewrites the text between `GAPS.md`'s `fixer-moves` markers with `movesBlock(fixerMoves())`, and `--check` fails when that block or `tokens.css` is stale. A `FloorError` prints as `light FAILED (default light rest→hover 0.011 < 0.02)`. On success it prints what it checked: `checked 58 text pairs, 21 edges and 13 ladders in 2 modes × 4 brands; 9 fixer moves`. It exits 1 if any count is 0.

**Pairs (binding).** `SURFACES = ['background', 'container', 'popover', 'muted']` (page, Card, Dialog, panel Card). `FIELD_FILLS = ['control-background', 'background-hover', 'muted', 'error-subtle']` (rest and focus, hover, read-only, invalid).
- Default label: `primary-foreground` on `primary-background`, `-hover`, `-active`, ui.
- Neutral labels (secondary, outline, ghost, dashed): `foreground` on `secondary-background`, `background-hover`, `background-active`, ui; `foreground` on each surface, body.
- Destructive label: `error-foreground` on `error-background`, `-hover`, `-active`, ui.
- Error label: `error-subtle-foreground` on `error-subtle`, `-hover`, `-active`, ui.
- Link: `primary-subtle-foreground`, `-hover` and `-active` on each surface, body (the recipe's link is body-sized text).
- Descriptions and metadata: `muted-foreground` on each surface, body.
- Error messages: `error-subtle-foreground` on each surface and on `error-subtle`, body.
- Status: `success-subtle-foreground` on `success-subtle` and `warning-subtle-foreground` on `warning-subtle`, body.
- Field value: `foreground` on each field fill, body. Placeholder and addon text: `muted-foreground` on each field fill, incidental.
- Edges: `control-border` on each surface; `focus-default` on each surface, `control-background` and `error-subtle`; `error-border` on each surface and `error-subtle`; `disabled-foreground` on `disabled` (the pending arc).

**Ladders (binding).** Directions are the recipe's, checked against its values by Task 3's palette in the test below.

| Ladder | Steps | Light | Dark |
| --- | --- | --- | --- |
| `default` | `primary-background`, `-hover`, `-active` | darker, darker | lighter, darker |
| `secondary` | `secondary-background`, `background-hover`, `background-active` | darker, darker | lighter, lighter |
| `neutral on <surface>` (outline, ghost, dashed), per surface | `<surface>`, `background-hover`, `background-active` | darker, darker | lighter, lighter |
| `destructive` | `error-background`, `-hover`, `-active` | darker, darker | lighter, darker |
| `error` | `error-subtle`, `-hover`, `-active` | none | none |
| `link` | `primary-subtle-foreground`, `-hover`, `-active` | none | none |
| `field` (bordered, borderless) | `control-background`, `background-hover` | darker | lighter |
| `ghost field on <surface>` | `<surface>`, `background-hover` | darker | lighter |

**Fixed values (binding).** `values.ts` holds every non-color value the components and lab read. Each value below must sit in the ledger test with the recipe text that pins it.

| Recipe text (exact substring of `spec/CURRENT.md`) | Values |
| --- | --- |
| `\| Control heights \| 40 / 48 / 56px \|` | `--nx-control-height-sm` `40px`, `-md` `48px`, `-lg` `56px` |
| `\| Control horizontal padding \| 14 / 20 / 24px \|` | `--nx-control-inset-sm` `14px`, `-md` `20px`, `-lg` `24px` |
| `\| Control / Card / Dialog radius \| 10 / 14 / 18px \|` | `--nx-radius-control` `10px`, `--nx-radius-panel` `14px`, `--nx-radius-sheet` `18px` |
| `\| Card padding / row gap \| 20 / 16px \|` | `--nx-card-padding` `20px`, `--nx-card-gap` `16px` |
| `\| Dialog widths \| 400 / 560 / 720px \|` | `--nx-overlay-width-sm` `400px`, `-md` `560px`, `-lg` `720px` |
| `\| Dialog header, body, footer padding \| 24px each \|` | `--nx-overlay-padding` `24px` |
| `\| State / Dialog duration \| 160 / 200ms \|` | `--nx-motion-duration-fast` `160ms`, `--nx-motion-duration-default` `200ms` |
| `Ease: cubic-bezier(0.2, 0, 0, 1)` | `--nx-motion-ease-default` `cubic-bezier(0.2, 0, 0, 1)` |
| `opacity/translation (at most 4px)` | `--nx-motion-distance-enter` `4px` |
| `DM Sans, system-ui, sans-serif` | `--nx-typography-family-font-sans` `"DM Sans", system-ui, sans-serif` |
| `Mono fields use ui-monospace, monospace` | `--nx-typography-family-font-mono` `ui-monospace, monospace` |
| `body and fields 16/24px at 400` | `--nx-typography-font-body`, `--nx-typography-font-code` (mono family) |
| `labels/buttons 16/24px at 600` | `--nx-typography-font-label` |
| `metadata 14/20px at 400` | `--nx-typography-font-caption` |
| `card title 20/26px at 600` | `--nx-typography-font-title` |
| `page title 32/38px at 600 with -0.02em tracking` | `--nx-typography-font-heading`, `--nx-typography-letterspacing-heading` `-0.02em` |
| `Keep icon glyphs at 16/20/20px and icon-label gaps at 8px` | `--nx-icon-size-sm` `16px`, `-md` `20px`, `-lg` `20px`, `--nx-control-gap` `8px` |
| `Use 4/8/12/16/24/32/48/64px spacing` | `--nx-spacing-1` `4px`, `-2` `8px`, `-3` `12px`, `-4` `16px`, `-6` `24px`, `-8` `32px`, `-12` `48px`, `-16` `64px` |
| `at least 44px hit areas` | `--nx-target-size-min` `44px` |
| `32px numbered markers` | `--nx-step-marker-size` `32px` |
| `a 16:9 media slot` | `--nx-media-ratio` `16 / 9` |
| `` Cap height at `calc(100svh - 64px)` `` | `--nx-overlay-max-height` `calc(100svh - 64px)` |
| `fit within 16px side gutters` | `--nx-overlay-gutter` `16px` |
| `shadow 0 20px 60px rgba(0,0,0,0.22)` | `--nx-shadow-overlay` `0 20px 60px rgba(0,0,0,0.22)` |
| `Use a 2px focus outline with 2px offset` | `--nx-borderwidth-focus` `2px`, `--nx-focus-offset` `2px` |
| `a 1px bordered white/dark field` | `--nx-borderwidth-default` `1px` |
| `2px inset danger edge` and `3px inset danger edge` | `--nx-borderwidth-strong` `2px`, `--nx-borderwidth-heavy` `3px` |
| `3px underline offset` | `--nx-underline-offset` `3px` |
| `with a 4px inset` | `--nx-field-action-inset` `4px` |
| `a centered 16px arc` | `--nx-pending-size` `16px` |

Each font role is `${weight} calc(${size}px * var(--nx-ui-scale))/calc(${lineHeight}px * var(--nx-ui-scale)) var(--nx-typography-family-font-sans)`; the code role uses the mono family and `--nx-code-scale`. Values the recipe lacks go in `GAP_VALUES` with a `GAPS.md` entry each: at least `--nx-z-index-modal` `50`, `--nx-motion-duration-spin` and `--nx-pending-stroke`.

- [ ] **Step 1: Write the failing tests**

`palette.test.ts` ports Sodium's (keep `keeps the picked brand exact`, `passes every pair for every listed brand color`, `unreadable brand color throws`, `writes tokens without the system name` with `/current|lime|sodium/i` on the token names only, and the dark-block test) and adds:

```ts
it('passes WCAG AA for every text pair and brand', () => {
  let checked = 0;
  for (const { value } of brands) {
    const palette = generatePalette(value);
    for (const mode of ['light', 'dark'] as const)
      for (const pair of pairs[mode]) if (pair.kind === 'text') {
        checked++;
        expect(textRatio(palette[mode], pair), `${value} ${mode} ${pair.fg} on ${pair.bg}`).toBeGreaterThanOrEqual(4.5);
      }
  }
  expect(checked, 'text pairs checked').toBeGreaterThan(100);
});
it('lists every fixer move and nothing it did not move', () => {
  const moves = fixerMoves();
  for (const move of moves) expect(move.distance, `${move.brand} ${move.mode} ${move.token}`).toBeGreaterThanOrEqual(0.02);
  expect(readFileSync(new URL('../GAPS.md', import.meta.url), 'utf8')).toContain(movesBlock(moves));
});
it('keeps every state ladder apart and in the recipe order for every brand', () => {
  for (const { value } of brands) {
    const palette = generatePalette(value);
    for (const mode of ['light', 'dark'] as const) expect(ladderProblems(palette[mode], ladders, mode), `${value} ${mode}`).toEqual([]);
  }
});
it('declares each ladder order as the recipe values give it', () => {
  // Map each ordered ladder's steps back to recipe roles (the inverse of rules.test.ts's SPEC_NAMES,
  // copied here), and expect the sign of ΔL between neighbours in the recipe palette to match the
  // declared direction.
});
it('gives every Button and Input variant a ladder', () => {
  for (const name of ['default', 'secondary', 'destructive', 'error', 'link', 'field']) expect(ladders.map((l) => l.name)).toContain(name);
  for (const surface of ['background', 'container', 'popover', 'muted'])
    expect(ladders.map((l) => l.name)).toEqual(expect.arrayContaining([`neutral on ${surface}`, `ghost field on ${surface}`]));
});
```

`values.test.ts` reads `spec/CURRENT.md` and runs `it.each(ledger)('%s', …)`: the recipe contains the text, and each listed value is equal in both modes. Then `holds only ledger values and the gap values`.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/current/color/palette.test.ts systems/current/values.test.ts`
Expected: FAIL, missing modules.

- [ ] **Step 3: Write pairs, ladders, values, palette and generator, then generate**

Run `pnpm -F ./systems/current generate`. Confirm the floor wiring once by hand: set a ladder's hover rule equal to its rest, see `pnpm -F ./systems/current check` print `FAILED (… < 0.02)`, then revert. Then tune rules (Task 3's file) until the check passes for every brand; add each deviation to `DEVIATIONS` in `rules.test.ts` with a `GAPS.md` bullet. Add `GAPS.md` sections "Token names", "Contrast pairs" (WCAG and APCA, each fixer move with before and after values for cyan in both modes) and "States" (each ladder's distances for cyan, and every brand swap).

- [ ] **Step 4: Run the tests and the generator**

Run: `pnpm vitest run --project=unit systems/current && pnpm -F ./systems/current check && pnpm -F ./systems/current typecheck && pnpm exec eslint systems/current --max-warnings 0 && node scripts/check-systems.mjs`
Expected: PASS. `check` prints one line per brand, each `light ok, dark ok`, then the counts line, and exits 0. `GAPS.md`'s generated block lists the moves.

- [ ] **Step 5: Commit**

```bash
git add systems/current/color/pairs.ts systems/current/color/palette.ts systems/current/color/summary.ts systems/current/color/palette.test.ts systems/current/color/rules.ts systems/current/color/rules.test.ts \
  systems/current/color/brands.ts systems/current/values.ts systems/current/values.test.ts systems/current/generate.mjs systems/current/styles/tokens.css systems/current/GAPS.md
git commit -m "feat(current): generate Current's palette with WCAG AA and state checks"
```

---

### Task 5: Style blocks, fonts and class merging

**Files:**
- Create: `systems/current/styles/{index.css,button.css,field.css,dialog.css,fonts.css}`, `systems/current/lib/cn.ts`, `systems/current/fonts/{dm-sans-latin-400-normal.woff2,dm-sans-latin-600-normal.woff2,OFL.txt,manifest.json}`
- Modify: `systems/current/GAPS.md`
- Test: `systems/current/styles/styles.test.ts` (Task 1's identifier check plus Sodium's other three tests), `systems/current/styles/compiled-css.test.ts` (copy of Sodium's)

**Interfaces:**
- Consumes: Tasks 3–4 token and value names
- Produces (binding; Tasks 7–13 use them):
  - **Utilities:** `button-base` (geometry, label type, reserved 1px edge, focus outline), `button-state` (every Button state, once), `pending-arc` (16px arc, spins at `--nx-motion-duration-spin`, `animation-play-state: var(--nx-preference-animation-play-state)`), `hit-area` (a `::after` that grows a control's hit target to `--nx-target-size-min`), `field` (the field box and every field state), `field-input` (the bare text control), `dialog-presence`, `scrim-presence`
  - **Keyframes:** `nx-arc-spin`, `nx-dialog-in`, `nx-dialog-out`, `nx-fade-in`, `nx-fade-out`
  - **Button slots**, set by variant classes, read only by `button-state`: `--nx-button-fill`, `--nx-button-fill-hover`, `--nx-button-fill-press`, `--nx-button-text`, `--nx-button-text-hover`, `--nx-button-text-press`, `--nx-button-edge`, `--nx-button-edge-style`, `--nx-button-inset-hover`, `--nx-button-inset-press`, `--nx-button-underline`, `--nx-button-underline-hover`, `--nx-button-underline-press`
  - **Field slots**, set by variant and size classes: `--nx-field-height`, `--nx-field-inset`, `--nx-field-fill`, `--nx-field-edge`
  - `cn(...inputs: ClassValue[]): string`, with every utility registered as its own tailwind-merge class group

**`button-state` (binding).** Rest paints the slots. One hover rule, one pressed rule and one disabled-or-pending rule swap them, each behind one guard. Pressed: fill, text, inset edge and underline take their `-press` values. Disabled and pending: fill `disabled`, text `disabled-foreground`, edge `border-default`, no inset, no underline change, no opacity. Colors, edges and underline transition over `--nx-motion-duration-fast` with `--nx-motion-ease-default`. No transform. Focus is a real `outline` (`--nx-borderwidth-focus` solid `focus-default`, offset `--nx-focus-offset`) on `:focus-visible`, never a box shadow, so forced colors keep it.

**`field` (binding).** Precedence, last wins: hover < focus < invalid < invalid+focus < read-only < disabled. Rest: the variant's fill and edge. Hover: `background-hover` fill, edge unchanged, not while focused, read-only, invalid or disabled. Focus: `control-background` fill, `focus-default` edge, plus an outline as on Button (on the field box for Input, on the group for InputGroup). Invalid: `error-border` edge, `error-subtle` fill, and the focus outline stays when focused. Read-only: `muted` fill, normal text, still focusable. Disabled: `disabled` fill, `disabled-foreground` text, `border-default` edge. Each `field` state reads `[aria-invalid='true']`, `[readonly]` and `:disabled` on the box or on a text control it `:has()`.

- [ ] **Step 1: Write the failing tests.** `styles.test.ts`: Task 1's two name tests, plus Sodium's `every referenced variable is declared`, `registers every utility with cn` and `keeps state guards in the style blocks`. `compiled-css.test.ts`: copy Sodium's with `CANDIDATE_SOURCES` `components`, `scope` and `lab`, and add `every nx: class in source produces CSS`: compile each candidate the scan finds and expect a rule for it, with a named list of marker classes that emit nothing (`nx:group/…`, `nx:peer/…`). Use the API the installed `tailwindcss` and `@tailwindcss/node` actually export (read their `.d.ts`); `candidatesToCss` on a loaded design system is the likely one. Assert the candidate count is above 100 and put it in the message. A partial class built from pieces, such as `nx:[--x:var(--nx-color-`, fails here.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=unit systems/current/styles`. Expected: FAIL.
- [ ] **Step 3: Write the blocks, fonts and `cn`.**
  - **Source material:** Sodium's `styles/*.css`, rewritten to the recipe. `dialog.css` keeps Sodium's handoff and nested-stack rules as written, with Current's motion: opacity plus a `translateY(var(--nx-motion-distance-enter))` over `--nx-motion-duration-default`.
  - **`index.css`:** Sodium's, importing Current's blocks.
  - **Fonts:** if decision 2 is approved, download the two files and the licence into a new empty folder in the scratchpad, check each is a real `woff2` (`file` reports Web Open Font Format) and report the byte sizes, then copy them in. `fonts.css` declares DM Sans 400 and 600 with `font-display: swap`. `manifest.json` names each file, its source URL and its licence, as Sodium's does. Without approval, ship no font files and record it under "Open items".
  - **`GAPS.md` "Styles":** each place a block departs from the recipe or from Sodium.
- [ ] **Step 4: Run the tests and confirm they pass.** Run: `pnpm vitest run --project=unit systems/current/styles && pnpm exec eslint systems/current --max-warnings 0`. Expected: PASS. `every referenced variable is declared` may still list scope variables until Task 6, and the source-class test covers only the folders that exist so far; both must pass from Task 6 on.
- [ ] **Step 5: Commit**

```bash
git add systems/current/styles systems/current/lib systems/current/fonts systems/current/GAPS.md
git commit -m "feat(current): add Current style blocks with each state written once"
```

---

### Task 6: Scope, preferences and Storybook

**Files:**
- Copy: `systems/sodium/scope/{scope.tsx,portal-context.ts,preferences.ts,preferences.css}` → `systems/current/scope/`; `systems/sodium/.storybook/{preview.tsx,preview.css}` → `systems/current/.storybook/` (`main.ts` and `vitest.setup.ts` arrived in Task 1)
- Modify: `systems/current/GAPS.md`. The root Vitest config already makes the `current` story project from the folder and reads port 6010 from the `storybook` script.
- Test: `systems/current/scope/Scope.stories.tsx`

**Interfaces:**
- Produces: `SystemScope({ mode, preferences?, className?, children })`, `usePortalContainer()`, `type Preferences`, `scopePreferences(raw)`. Same signatures as Sodium's.

- [ ] **Step 1: Port the stories** from Sodium's `Scope.stories.tsx`, keeping `PortalContainerCopiesScope` and the `::before` reduced-motion assertions. Swap the fixed-geometry expectations for Current's: control heights 40, 48 and 56px, control radius 10px, and body text 16px at the default preference.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/current test scope`. Expected: FAIL.
- [ ] **Step 3: Copy the scope and Storybook setup.** The default `uiFontSize` and `codeFontSize` are 16, the recipe's body and field size, so 200% text is 32. The scope class carries `foreground` and `--nx-typography-font-body`. `main.ts` also loads `../lab/**/*.stories.@(ts|tsx)`. Add a "Scope" section to `GAPS.md` only for what differs from Sodium.
- [ ] **Step 4: Run the stories and confirm they pass.** Run: `pnpm -F ./systems/current test && pnpm vitest run --project=unit systems/current && pnpm -F ./systems/current typecheck && pnpm exec eslint systems/current --max-warnings 0`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/current/scope systems/current/.storybook systems/current/GAPS.md
git commit -m "feat(current): add Current scope, preferences and Storybook"
```

---

### Task 7: Button

**Files:**
- Create: `systems/current/components/button/button.tsx`, `systems/current/components/button/Button.stories.tsx`
- Modify: `systems/current/GAPS.md`

**Interfaces:**
- Consumes: `cn`, the Button utilities and slots (Task 5), `SystemScope` (Task 6)
- Produces: `Button`, `type ButtonProps`, `buttonVariants`. Props: `React.ComponentProps<'button'> & { variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'error' | 'dashed' | 'link'; size?: 'sm' | 'default' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg'; asChild?: boolean; loading?: boolean; startIcon?: ReactNode; endIcon?: ReactNode }`. Sodium's data attributes and parts.

**Variants (binding, from the recipe's table):**

| Variant | Rest | Hover | Pressed |
| --- | --- | --- | --- |
| default | `primary-background` fill, `primary-foreground` text, transparent edge | `primary-background-hover` | `primary-background-active` |
| secondary | `secondary-background`, `foreground`, `border-default` edge | `background-hover` | `background-active` |
| outline | transparent, `foreground`, `control-border` edge | `background-hover` | `background-active` |
| ghost | transparent, `foreground`, transparent edge | `background-hover` | `background-active` |
| destructive | `error-background`, `error-foreground` | `error-background-hover` | `error-background-active` |
| error | `error-subtle`, `error-subtle-foreground`, `error-border` edge | `error-subtle-hover`, edge 2px (border plus 1px inset) | `error-subtle-active`, edge 3px (border plus 2px inset) |
| dashed | as outline, dashed edge | `background-hover` | `background-active` |
| link | transparent, `primary-subtle-foreground`, 1px underline at 3px offset, body type | ink `-hover`, 2px underline | ink `-active`, 3px underline |

Sizes: min-height `max(var(--nx-control-height-*), calc(1lh + 2 * var(--nx-spacing-2)))`, padding `--nx-control-inset-*`, label type `--nx-typography-font-label` in every size, gap `--nx-control-gap`, icons 16/20/20px. Icon sizes are square at the same minimum. Labels wrap; a wrapped label grows the button. `icon-sm` carries `hit-area`. Pending keeps the label at opacity 0 for a stable width and shows `pending-arc` centered.

- [ ] **Step 1: Port the stories.** Start from Sodium's `Button.stories.tsx`, keeping its behavior stories (click, keyboard, disabled, asChild guards, loading and focus). Replace Sodium's look checks with Current's: `AllVariants` with all eight variants; `VariantStates`, which hovers and presses each variant with a real pointer (`vitest/browser`, as Sodium's Input story does) and asserts the computed fill, text and edge equal the token values; `ErrorEdgeGrows` (box-shadow inset 1px on hover, 2px held, button box unchanged); `LinkUnderlineGrows` (`text-decoration-thickness` 1px, 2px, 3px, offset 3px); `DisabledAndPendingMatch` (fill, text and edge equal `disabled`, `disabled-foreground`, `border-default`; computed opacity 1); `PendingKeepsWidth`; `LongLabelWraps` (two lines, height above 48px, no clipping); `IconSmallHitArea` (`document.elementFromPoint` 1px outside the 40px box still returns the button); `FocusOutline` (2px solid outline at 2px offset, `box-shadow` none); `ReducedMotionStopsArc` (`animationPlayState` `paused`).
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/current test components/button`. Expected: FAIL, missing `./button`.
- [ ] **Step 3: Implement `Button` in one file** from Sodium's, with Current's classes. Record icon sizes, link geometry, wrapping and the hit area in `GAPS.md` "Button".
- [ ] **Step 4: Run the stories and confirm they pass.** Run: `pnpm -F ./systems/current test components/button && pnpm vitest run --project=unit systems/current/styles && pnpm exec eslint systems/current --max-warnings 0`. Expected: PASS, axe included.
- [ ] **Step 5: Commit**

```bash
git add systems/current/components/button systems/current/GAPS.md
git commit -m "feat(current): add Current Button"
```

---

### Task 8: Input

**Files:**
- Create: `systems/current/components/input/input.tsx`, `systems/current/components/input/Input.stories.tsx`
- Modify: `systems/current/GAPS.md`

**Interfaces:**
- Produces: `Input`, `type InputProps`, `inputVariants`. Props: `Omit<React.ComponentProps<'input'>, 'size'> & { variant?: 'bordered' | 'borderless' | 'ghost' | 'mono'; size?: 'sm' | 'default' | 'lg' }`. Sodium's `mono` boolean goes: mono is a variant here.

Variants: bordered (`control-background`, `control-border`); borderless (`control-background`, transparent edge); ghost (transparent fill, transparent edge); mono (bordered, with `--nx-typography-font-code` for the value and placeholder only). Text is `--nx-typography-font-body` (16/24) in every size. Heights 40/48/56, insets 14/20/24.

- [ ] **Step 1: Port the stories** from Sodium's `Input.stories.tsx`, keeping its behavior and real-pointer hover story. Add: `AllVariants`; `LabelHintAndError` (a visible `<label>`, a hint and an error linked through `aria-describedby`; the error names the correction); `InvalidAndFocused` (danger edge, danger-wash fill and the focus outline all at once); `ReadOnlyStaysFocusable` (`muted` fill, normal text, reachable by Tab, no hover change); `MonoTextOnly` (value in the mono family, label not); `SixteenPixelText` (16px computed font size at every size); `KeepsValueAfterFailedSubmit`.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/current test components/input`. Expected: FAIL.
- [ ] **Step 3: Implement `Input`** from Sodium's file with `field`, `field-input` and Current's variant and size classes. Record the variant prop, read-only and the borderless and ghost boundaries in `GAPS.md` "Input".
- [ ] **Step 4: Run the stories and confirm they pass.** Same command, plus `pnpm exec eslint systems/current --max-warnings 0`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/current/components/input systems/current/GAPS.md
git commit -m "feat(current): add Current Input"
```

---

### Task 9: InputGroup

**Files:**
- Create: `systems/current/components/input-group/input-group.tsx`, `systems/current/components/input-group/InputGroup.stories.tsx`
- Modify: `systems/current/GAPS.md`

**Interfaces:**
- Consumes: `Button` (Task 7), `Input` (Task 8)
- Produces: the named exports and parts of `systems/sodium/components/input-group/input-group.tsx`, with `variant?: 'bordered' | 'borderless' | 'ghost' | 'mono'` on the group in place of `mono`.

The group is one `field` box: a text prefix or icon (`muted-foreground`, not focusable), the flexible input, and an optional named action, a real Button inset `--nx-field-action-inset` from the field's inner edge. The group shows the field focus outline while its input is focused. The action shows its own Button outline.

- [ ] **Step 1: Port the stories** from Sodium's `InputGroup.stories.tsx`. Add `InviteEntry`: an email field and an Add action. Submitting `not-an-email` keeps the typed value and puts a linked error below the group, outside the field box. Add `ActionInset` (the action's box sits 4px inside the field's inner edge) and `ActionOwnFocus` (Tab moves from the input to the action; the action has its own outline and is not nested in another interactive element).
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/current test components/input-group`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Sodium's file with Current's field slots. Import Current's `Button` and `Input`. Record the whole component, the action size and the inset in `GAPS.md` "InputGroup".
- [ ] **Step 4: Run the stories and confirm they pass.** Same command, plus `pnpm exec eslint systems/current --max-warnings 0`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/current/components/input-group systems/current/GAPS.md
git commit -m "feat(current): add Current InputGroup"
```

---

### Task 10: Card

**Files:**
- Create: `systems/current/components/card/card.tsx`, `systems/current/components/card/Card.stories.tsx`
- Modify: `systems/current/GAPS.md`

**Interfaces:**
- Produces: the named exports of `systems/sodium/components/card/card.tsx`, with `variant: 'frame' | 'panel'`, `CardContent padding: 'default' | 'none'`, and every part kept.

Frame: `container` fill, `border-default` 1px edge. Panel: `muted` fill, `border-default` edge. Radius `--nx-radius-panel`, no shadow, padding `--nx-card-padding`, row gap `--nx-card-gap`. Title `--nx-typography-font-title`; description `muted-foreground` body; meta `--nx-typography-font-caption`. The card is a size container. Below a 480px card width, header actions stack under the title. No click state unless the consumer makes it interactive.

- [ ] **Step 1: Port every story** from Sodium's `Card.stories.tsx`. Replace the Frame checks with Current's: radius 14px, 1px line edge, no shadow on either variant, 20px padding, 16px row gap, title 20/26 at 600. Add `HeaderHeight` (a header holding only a title is exactly 26px tall at 100% text and 52px at 200%; with a description, title plus 24px), `HeaderActionsStack` (inline at 640px card width, stacked at 400px) and `MediaAboveBody` (a 16:9 element in `CardContent padding="none"` before the padded body, its corners inside the card's).
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/current test components/card`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Sodium's file. Record the parts, the container query and composed media in `GAPS.md` "Card".
- [ ] **Step 4: Run the stories and confirm they pass.** Same command, plus `pnpm exec eslint systems/current --max-warnings 0`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/current/components/card systems/current/GAPS.md
git commit -m "feat(current): add Current Card"
```

---

### Task 11: Dialog

**Files:**
- Create: `systems/current/components/dialog/{dialog.tsx,overlay-layout.ts,close-icon.tsx,Dialog.stories.tsx}`
- Modify: `systems/current/GAPS.md`

**Interfaces:**
- Consumes: `Button` (Task 7), `usePortalContainer` (Task 6)
- Produces: the named exports of `systems/sodium/components/dialog/dialog.tsx`, with sizes `sm | default | lg` capped at 400, 560 and 720px.

Panel: `popover` fill, radius `--nx-radius-sheet`, shadow `--nx-shadow-overlay`. Width `min(<size>, 100% - 2 * --nx-overlay-gutter)`, height at most `--nx-overlay-max-height`. Header, body and footer padding `--nx-overlay-padding`. The footer has a `border-default` top line. The body scrolls; header and footer stay. The close control is a ghost `icon-sm` Button in the header. The panel is a size container: below 480px its footer actions stack at full width, in reading order. Scrim `overlay`. Motion is opacity plus at most 4px of translation over 200ms; reduced motion makes it instant.

- [ ] **Step 1: Port every story** from Sodium's `Dialog.stories.tsx`, keeping `DarkOpenAccessibility`, `FocusTrapAndReturn`, `KeyboardInteraction`, `NestedOverlayStacking` and the scrim-handoff stories. Add: `WidthsAndGutters` (400, 560, 720px at a 1440px-wide container; 16px gutters at 390px); `FooterStacksBelow480` (stacked in `sm`, inline in `default`); `BodyScrollsHeaderFooterStay`; `EscapeDoesNotSubmit` (a form's submit handler is never called by Escape or the close control).
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/current test components/dialog`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Sodium's three files with Current's classes. Record the panel edge in dark mode, the close placement, the exit motion and the footer container query in `GAPS.md` "Dialog".
- [ ] **Step 4: Run the stories and confirm they pass.** Run: `pnpm -F ./systems/current test && pnpm vitest run --project=unit systems/current && pnpm exec eslint systems/current --max-warnings 0`. Expected: PASS, including `every referenced variable is declared`.
- [ ] **Step 5: Commit**

```bash
git add systems/current/components/dialog systems/current/GAPS.md
git commit -m "feat(current): add Current Dialog"
```

---

### Task 12: Lab gallery, five-width layout check and forced-colors focus

**Files:**
- Copy: `systems/sodium/lab/{index.html,main.tsx,lab.css,vite.config.ts,check-layout.mjs}` → `systems/current/lab/` (Vite port 5177)
- Create: `systems/current/lab/gallery.tsx`


**Interfaces:**
- Consumes: every component (Tasks 7–11), `SystemScope`, `chosenBrand`
- Produces: `check-layout.mjs` takes a list of pages (`{ path, name }`); Task 13 adds the flow page to it. The gallery's dialog triggers keep the name `Open … dialog`.

- [ ] **Step 1: Build the gallery.** Port Sodium's `gallery.tsx`: every variant × size in light and dark at `chosenBrand`, with long labels, start and end icons, pending, read-only, invalid, a long field value and the 100%/200% text control. It passes `@nxds/no-component-appearance-overrides`.
- [ ] **Step 2: Extend the layout check.**
  - Viewports: 320×640, 390×844, 768×1024, 1280×800, 1440×900, each at 100% and 200% text: 10 runs per page.
  - Keep Sodium's overflow, squeezed-field and dialog rules. Each run prints how many elements, fields and dialogs it checked, and fails if any count is 0.
  - **Rendered classes.** In every run, with each dialog open too, collect every `nx:` class on every element and look for a rule whose selector contains `.${CSS.escape(name)}` in the page's style sheets, nested rules included. Marker classes that emit nothing (`nx:group/…`, `nx:peer/…`) are named in the script. Print `checked <n> classes`; fail on any missing class or on 0.
  - **Forced-colors focus**, once per page at 1280×800 and 100% text, in normal and in emulated forced colors (`page.emulateMedia({ forcedColors: 'active' })`): press Tab through every focusable element in both scopes. For each, the element, or its nearest `[data-slot=input-group]`, must have `outline-style: solid`, `outline-width: 2px` and `outline-offset: 2px`. Print `PASS forced-colors focus (<n> stops)`.
- [ ] **Step 3: Run it.** Run: `pnpm -F ./systems/current layout`. Expected: 10 `PASS` lines for the gallery, each with its counts, then the forced-colors line, exit 0.
- [ ] **Step 4: Commit**

```bash
git add systems/current/lab
git commit -m "feat(current): add Current lab and layout check"
```

---

### Task 13: Proving screen and flow

**Files:**
- Create: `systems/current/lab/screen.tsx`, `systems/current/lab/course-fixture.ts`, `systems/current/lab/course-art.tsx`, `systems/current/lab/Screen.stories.tsx`
- Modify: `systems/current/lab/main.tsx` (`?view=screen` renders `Screen`, as Sodium's does), `systems/current/lab/gallery.tsx` (a "Screen" link in its header, as Sodium's has), `systems/current/lab/check-layout.mjs` (adds the screen and its navigation checks), `systems/current/GAPS.md`

**Interfaces:**
- Consumes: every component, `SystemScope`
- Produces, in `screen.tsx`: `Screen()`, the lab page, shaped like Sodium's `lab/screen.tsx`: a "Screen options" group with light/dark and larger-text toggles around one `SystemScope`, the fixture, and the lab's own save, which fails its first call and succeeds after. And `CourseOverview({ courses: Course[]; saveGoal: (lessonId: string, goal: string) => Promise<void> })`, the screen content the stories render. Dialog triggers carry `data-screen-dialog`, as in Sodium.
- Produces, in `course-fixture.ts`: `type Course = { id; title; category; image: CourseImage | null; lessons: Lesson[] }`; `type Lesson = { id; number; title; minutes; progress: 'completed' | 'active' | 'upcoming' }`; fixtures `enrolledCourses`, `completedCourse`, `noCourses`.

**The screen (binding).** A page shell with a heading (`--nx-typography-font-heading`) and course navigation. From 768px up the navigation is a sidebar `<nav aria-label="Course navigation">`. Below 768px it is replaced by a Button named "Course menu" that opens the same links in a Dialog. Each course is a frame Card: a 16:9 media slot (original art from `course-art.tsx`, drawn with tokens only), then category, title, metadata (lesson count, minutes) and the next action. A course with `image: null` shows a "Course image unavailable" placeholder in the same 16:9 slot. The lesson strip is an `<ol>`: each lesson is a Button-sized control at least 44px high holding a 32px numbered marker and the lesson title. Completed lessons add a check and the text "Completed". The active lesson has `aria-current="step"`, a 2px `primary-subtle-foreground` marker outline and the text "Current". Upcoming lessons show their number and title only. Below a 480px container width the strip stacks vertically. Choosing a lesson selects it. "Set learning goal" opens a Dialog with a labelled goal Input and Save and Cancel. Save shows the pending Button and a status "Saving your goal…". A failed save keeps the text, shows an alert in `error-subtle-foreground` on `error-subtle` that names the fix, and moves focus to the goal field. A successful save closes the Dialog, returns focus to its trigger and shows "Goal saved" in `success-subtle-foreground` on `success-subtle`. "Continue lesson" then shows "Resuming lesson <n>: <title>". With unsaved edits, Escape, Cancel and the close control show a "Discard your goal?" choice, Keep editing or Discard, inside the Dialog. No progress statistics. No course art copied from any reference.

- [ ] **Step 1: Write the failing stories.** Every story renders `CourseOverview` and walks it with `userEvent`. `saveGoal` is a test-controlled deferred, so busy states are asserted while pending, with no timers. `ProvingFlow` and `KeyboardFlow` push each step's name to a list as it is reached, and end by expecting the full list (`overview`, `lesson chosen`, `dialog open`, `busy`, `error`, `busy`, `success`, `resumed`), so a walk that skips a step fails.
  - `ProvingFlow`: choose lesson 3 → open the goal Dialog → type → Save → Save has `aria-busy` and the status reads "Saving your goal…" → reject → the alert shows, the typed goal is still there, focus is on the field → Save → resolve → the Dialog closes, focus is on "Set learning goal", "Goal saved" shows → "Continue lesson" → "Resuming lesson 3: …".
  - `KeyboardFlow`: the same walk with Tab, Enter, Space and Escape only.
  - `DiscardUnsavedGoal`: type, press Escape → the discard choice shows and the Dialog stays → Keep editing → the text is intact → Escape → Discard → the Dialog closes and the goal is unsaved.
  - `NoEnrolledCourses`: an empty state with a heading, one sentence and a "Browse courses" action; no strip.
  - `UnavailableCourseImage`: the placeholder has the text "Course image unavailable" and keeps the 16:9 box.
  - `CompletedCourse`: every lesson reads Completed, the course shows "Course completed", and no "Continue lesson".
  - `LongLessonTitles`: a 90-character title wraps inside its control, with no ellipsis.
  - `LessonStripStacks`: horizontal at a 640px container, vertical at 400px; each control at least 44px high; the active one has `aria-current="step"`.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/current test Screen`. Expected: FAIL.
- [ ] **Step 3: Build the screen, fixture and art.** Lab code passes only layout classes to the components. Its own elements use tokens only. Record every lab styling choice, the art direction for the 16:9 placeholder art, and the discard flow in `GAPS.md` "Proving flow".
- [ ] **Step 4: Extend the layout check.** Check `/?view=screen` in light, then press its Dark toggle and check again, at all ten runs, opening every `[data-screen-dialog]` trigger in both modes, and include the screen in the forced-colors sweep. At 320 and 390px, the sidebar is hidden and a visible button named "Course menu" exists. At 768, 1280 and 1440px, `nav[aria-label="Course navigation"]` is visible. Open the goal Dialog in both modes like the gallery's dialogs.
- [ ] **Step 5: Run everything for the flow.** Run: `pnpm -F ./systems/current test && pnpm -F ./systems/current layout && pnpm exec eslint systems/current --max-warnings 0`. Expected: all stories PASS, 10 layout `PASS` lines that now cover the gallery and the screen in both modes, plus the forced-colors line for both, exit 0.
- [ ] **Step 6: Commit**

```bash
git add systems/current/lab systems/current/GAPS.md
git commit -m "feat(current): add Current's proving screen and flow"
```

---

### Polish rounds (Tasks 14–17)

Added on 12 December 2026 at the user's request, relayed by the main session: four rounds that apply Emil Kowalski's design-engineering skills to Current, with `emil-design-eng` as the overall lens. The skills are installed at `~/.claude/skills/<name>/SKILL.md`, some with a `references/` folder. They are paid, licensed content and this repository is public: never copy skill text into the repository, and cite a skill by name only.

**Precedence (binding).** The skills are guidance. These win:

1. **Project rules beat skill advice.** `no-environment-branching.md`: no `prefers-reduced-motion`, no hand-written hover or pointer media queries, no forced-colors or `@supports` queries; reduced motion stays the scope's explicit preference, and Tailwind's plain `hover:` already guards sticky hover on touch. `testing.md`: stories are tests, no snapshots. `component-owned-styling.md` and `pilot-scope.md` as before.
2. **The recipe wins on any value it states.** Skills fill what the recipe leaves open and fix real defects: accessibility, broken or missing states, layout shift, overflow, interruptible motion. Every change that departs from the recipe or fills a gap gets a `GAPS.md` entry naming the skill as the reason.
3. **Color.** The brand color stays exact, the contrast floors stay (APCA tiers, 3:1 edges, WCAG 4.5:1 after the fixer), and `check` still passes for every listed brand.
4. **Phone.** Code-level fixes only (`emil-mobile-native`). No real-device checks.
5. **Licence.** No skill text in the repository. Name the skill, describe the change in our own words.

**Each round runs the same way.**

- [ ] **Step 1: Audit, read-only.** Read the round's skills. Audit `components/`, `styles/`, `scope/`, `lab/` and the stories against them. Write each finding to the workspace file `polish-<round>-findings.md` (git-ignored, never committed): id, skill, file:line, what is wrong, proposed fix.
- [ ] **Step 2: Triage.** Mark each finding kept or rejected, naming the precedence rule that rejects it, or "not a defect" with the reason.
- [ ] **Step 3: Fix what survives**, each with proof: a story assertion, a check or a unit test. No snapshots. A fix that changes a color re-runs `check` for every brand.
- [ ] **Step 4: Record.** `GAPS.md` "Polish rounds" gets the round's counts (found, fixed, rejected with the rule) and one entry for every fix that departs from or fills the recipe, naming the skill. The Summary lists any new invented value.
- [ ] **Step 5: Run the gates.** `pnpm -F ./systems/current check`, `pnpm vitest run --project=unit systems/current`, `pnpm -F ./systems/current test`, `pnpm -F ./systems/current layout`, `pnpm -F ./systems/current typecheck`, `pnpm exec eslint systems/current --max-warnings 0`, `pnpm exec prettier --check systems/current`, `node scripts/check-systems.mjs`. All exit 0.
- [ ] **Step 6: Commit** the round's fixes and `GAPS.md`: `polish(current): round <n>, <topic>`.

### Task 14: Polish round 1, foundation

Layout, type, color and depth. Skills: `emil-design-foundations`, `emil-typography`, `emil-color`, `emil-surfaces`.

### Task 15: Polish round 2, building the interface

Components, forms, motion and the system. Skills: `emil-component-design`, `emil-forms-and-inputs`, `emil-interaction-details`, `emil-animate`, `emil-choreograph`, `emil-find-animation-opportunities`, `emil-remove-animations`, `emil-improve-animations`, `emil-review-animations`, `emil-design-system-review`, and `emil-kitchen-sink` to judge the existing lab gallery (no second page).

### Task 16: Polish round 3, refining and reviewing

Fast, accessible, phone and pre-ship. Skills: `emil-performance`, `emil-fix-layout-shift`, `emil-touch-and-accessibility`, `emil-mobile-native`, `emil-break-ui`, `emil-interrupt-ui`, `emil-ui-polish`, `emil-ui-review`, and `emil-prep-for-prod` for the accessibility, performance, mobile, forms, states, motion, theming and content lanes only (no marketing or SEO).

### Task 17: Polish round 4, cleaning up after the agent

Skills: `emil-unslop-design`, and `emil-unslop-writing` for story copy, lab copy, `GAPS.md` and code comments.

Skipped on purpose, because they don't apply to a web component system: animate-expo, gestures, apple-design, ask-sonner, ask-lapse, ask-emil, design-system-setup, prototype, get-creative, product-thinking, pick-ui-library, build-a-tool, borrow-a-brain, package-my-work, writing-skills, learn-taste. The three vocabulary glossaries are reference only.

---

### Task 18: Summary, acceptance map and the full gate

**Files:**
- Modify: `systems/current/GAPS.md` only. No root file, shared doc or rule changes: the root config already covers Current.

- [ ] **Step 1: Finish `GAPS.md`.** Complete the Summary table above the detailed entries, on one screen: the generated fixer moves, every part or value the agent invented (each linking to its entry), every recipe item not met or open, and one line per polish round with its found, fixed and rejected counts. Then add an "Acceptance" section mapping each floor row and recipe addition to the check that proves it, and "Open items": the visual comparison against the reference lock, the real-phone check, the borderless and ghost field boundaries, and anything else not met.

- [ ] **Step 2: Confirm Current is separate**

Run: `rg -n "from ['\"](@nxds|[./]*(packages|apps)/|[./]*(lime|sodium|carbon|ledger)/)" systems/current; node scripts/check-systems.mjs`
Expected: no import matches; `check-systems` reports identical engine copies.

- [ ] **Step 3: Run the repo gate**

Run: `pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm format:check`
Expected: exit 0. Current's `check` prints `light ok, dark ok` for every listed brand and its counts. Lime's and Sodium's checks are unchanged. `.prettierignore` already skips `systems/*/spec/` and `systems/*/styles/tokens.css` (PR #7); never reformat the recipe.

- [ ] **Step 4: Commit**

```bash
git add systems/current/GAPS.md
git commit -m "docs(current): summarize Current's gaps and acceptance"
```

A pull request follows only when the user asks: rebase onto `main`, open it as `.claude/rules/github.md` describes, and post the review from the bot account.
