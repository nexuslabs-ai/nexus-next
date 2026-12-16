# Carbon as a Separate Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Carbon as a self-contained design system in `systems/carbon/`, from the authored recipe `recipes/CARBON.md`, with colors generated from one brand color picked from a fixed list. It must pass the shared acceptance floor and the recipe's own blocking additions.

**Architecture:** Carbon's folder holds everything it needs:
- a byte-identical copy of the shared color engine
- a rule table and a generator
- components, each holding behavior, anatomy and look in one file
- scope and preferences, fonts, Storybook, lab and proving flow

It imports nothing from `packages/*`, `apps/*` or another system. Folder layout and file names match `systems/sodium/`. Behavior and anatomy come from Sodium's reviewed component files. The look comes from the recipe, written so each state appears once. The root config finds systems by folder (`scripts/systems.mjs`), so Carbon adds no line to any shared root file or shared doc.

**Tech Stack:** React 19, Tailwind CSS 4.3 (`nx:` prefix), Radix Dialog and Slot, class-variance-authority, tailwind-merge, culori 4, apca-w3, Storybook 10 with Vitest 4 browser tests (Playwright), Vite 7, pnpm workspaces.

**Spec:**
- The recipe `recipes/CARBON.md`, moved to `systems/carbon/spec/CARBON.md` in Task 1, bytes unchanged.
- The design `docs/superpowers/specs/2026-12-11-lime-first-separate-design-systems-design.md` (sections 3, 5 and 9).
- The acceptance floor draft `/Users/temp/code/nexus-next/docs/superpowers/specs/2026-12-12-system-acceptance-floor-design.md`. It is uncommitted in the main checkout: read it from that absolute path, and do not copy or commit it here.
- Six process changes the user approved after Lime and Sodium, relayed by the Main session on 12 December 2026: no silent passes, a used-classes test, a summary at the top of `GAPS.md`, a reviewer checklist, an identical engine, and a pull request only on request. They are folded into the constraints and tasks below.
- Worked examples: `docs/superpowers/plans/2026-12-12-sodium-separate-system.md`, `systems/sodium/` and `systems/sodium/GAPS.md`. Lime's equivalents are second references.

## Global Constraints

- Work on branch `claude/carbon-system-a76314` in `/Users/temp/code/nexus-next/.claude/worktrees/carbon-system-a76314`, rebased onto `main` at `372fcad6` (the folder-based root config and per-system Vitest). Never touch `main`. Don't push or open a pull request until the user asks (Task 19). Stage only the files a task names. Never `git add -A` or `git add .`.
- **No edits to shared root files or shared docs.** The root config finds systems by folder through `scripts/systems.mjs`.
  - Don't edit the root `package.json`, `vitest.config.ts`, `eslint.config.js`, `pnpm-workspace.yaml`, `.prettierignore`, `scripts/`, `AGENTS.md`, `README.md`, `CONTRIBUTING.md`, `docs/` outside this plan, or `.claude/`.
  - The one root file Carbon changes is `pnpm-lock.yaml`, through `pnpm install`. Commit it in the task that changed dependencies.
  - If something seems to need a root change, stop and message the Main session (`local_eabe4e72-1588-420a-a68d-5f23e7e314e7`).
- **Carbon's `package.json`** is named `@nexus-next/carbon` and defines the nine scripts Task 1 lists, from Task 1 on. `node scripts/check-systems.mjs` passes from Task 1 on. Run Carbon's own scripts with `pnpm -F ./systems/carbon <script>`. Root `pnpm build`, `typecheck`, `test` and `lint` include Carbon automatically. They stay red until Task 12 builds the last missing piece, so each task runs only its own checks.
- **The engine stays byte-identical.** Every file in `systems/carbon/color/engine/` is a byte-for-byte copy of `systems/sodium/color/engine/`, tests included, and is never edited. `scripts/check-systems.mjs` enforces this for non-test files. If an engine change seems necessary, stop and message the Main session, because it has to reach every system's copy.
- **No silent passes.** Every check prints what it checked, with counts, such as `checked 64 pairs × 2 modes × 4 brands` or `scanned 31 files`. It fails when it checked nothing. A failed file read fails the check; never catch an error and carry on. This covers the generator's `--check`, the states check, the summary, the layout check, the style scans, the used-classes checks and the proving-flow stories.
- Nothing under `systems/carbon/` imports from `packages/*`, `apps/*`, `systems/lime/` or `systems/sodium/`. Copy a file instead. Repo tooling stays shared.
- Folder layout and file names match `systems/sodium/`. A Carbon file that does the same job as a Sodium file has the same path. Carbon-only files are `color/recipe.ts`, `color/states.ts`, `color/summary.ts` and `lab/runs.ts`. The proving screen lives in `lab/screen.tsx` with `lab/Screen.stories.tsx`, like Sodium's and Current's screens.
- No system name in any token, class, utility, keyframe, brand or story identifier. CSS variables use `--nx-`. Tailwind classes use `nx:`. The words "carbon", "lime" and "sodium" do not appear in `styles/`, `components/`, `scope/`, `lib/` or `lab/`.
- Color variables are `--nx-color-<role>-<part>-<state>`. The names table in Task 2 and the value names in Task 3 are binding. Each name that is not an existing nxds name (`packages/core/src/lib/token-registry.ts`) goes in `GAPS.md`.
- **Text contrast.** Every text pair passes its APCA floor (body 75, ui 60, incidental 45) and WCAG 4.5:1, for every listed brand in both modes.
  - The engine's fixer enforces APCA. Carbon's `palette.ts` then checks WCAG and throws on a miss. The user decided to keep the shared engine unchanged for now, so the fixer moves nothing for WCAG.
  - A WCAG miss on Carbon's own rules is fixed by changing the rule. A brand color whose pairs still can't reach WCAG AA leaves the list.
  - Record each dropped brand and the reason in the `GAPS.md` summary. If the lowest-tier text pairs can't reach 4.5:1 for any brand at all, record that there too.
  - A tier is never lowered to make a pair pass.
  - Disabled controls are exempt, as WCAG exempts inactive components.
- **Non-text contrast.** Control-identifying edges, focus outlines and the pending arc reach WCAG 3:1 against the surface next to them. Decorative borders, dividers, Card and Dialog borders and filled buttons against the page are not checked.
- **The picked brand color never moves.** Light-mode `primary-background` equals the brand exactly. Colors derived from the brand may move, and so may fixed grays and status colors. Exact recipe colors are not a goal.
- **States.** For every Button and Input variant and every brand:
  - Rest, hover and pressed fills stay at least 0.02 apart in OKLab between each two states that can follow each other: rest–hover, hover–pressed and rest–pressed.
  - Their OKLCH lightness order is the one in Task 4's states table.
  - A transparent rest fill is measured as each surface it can sit on.
- When the fixer would move every state of a control to the same floor, or flatten its states, write the rule so its starting colors already pass. Lime's dark error fills are the example (`systems/lime/GAPS.md`, "Dark error fills").
- Write every class name out whole in source, so Tailwind sees it. Never build a class from pieces. Keep class strings and class maps in variables named `…Classes`, so ESLint lints them. Two used-classes checks prove it: Task 5 checks source, Task 12 checks the rendered lab.
- No hard-coded colors in components or style blocks. The scrim and the Dialog shadow are tokens and values, not literals in a component.
- No `data-force-*` attributes or selectors. Component files carry no state guards such as `:not(:disabled,…)`. Each state is written once, in a style block under `styles/`.
- **Variants are exactly the recipe's.** Invent no other variant.

  | Component | Variants or sizes |
  | --- | --- |
  | Button variants | `default`, `secondary`, `outline`, `ghost`, `destructive`, `error`, `dashed`, `link` |
  | Button sizes | `sm`, `default`, `lg`, plus icon-only `icon-sm`, `icon`, `icon-lg` (a gap, as in Lime and Sodium) |
  | Input variants | `bordered`, `borderless`, `ghost`, `mono` |
  | Card variants | `frame`, `panel` |
  | Dialog sizes | `sm`, `default`, `lg` |
- **Fixed values are exactly the recipe's**, in `values.ts`, checked by Task 3's ledger test.
  - Text sizes are emitted in rem times the text-size preference scale.
  - Heights are minima, never clipping boxes.
  - Spacing literals in components and style blocks stay on the recipe's 4/8/12/16/24/32/48/64px scale.
- **Content grows rather than clips.** Button labels and Card and Dialog titles wrap, and the control grows taller. Nothing truncates with an ellipsis. Sodium's `truncate` classes and its `LongLabelTruncates` story do not carry over.
- Dark is the default mode: Storybook starts in dark, and the lab shows dark first. Light is an authored alternative.
- Ports: Storybook 6009 (Current has 6010, Ledger 6011) and the lab's Vite server 5175.
- No environment branching. `prefers-color-scheme` is the only allowed query. Reduced motion and text size are explicit preferences. Use only Baseline widely available CSS: `color-mix()`, container queries, `:has()` and `svh` are fine, relative color syntax is not. Tailwind's own output is allowed.
- Dialog height is capped at `calc(100svh - 64px)`, as the recipe says.
- Stories are the component tests. No snapshot tests. Scripts get no tests of their own.
- Pre-production: no shims, no backward compatibility, delete instead of deprecate.
- The docs MCP server is down. Verify every library API against installed code in `node_modules`. macOS has no `timeout` command.
- **Story tests run through Carbon's own `vitest.config.ts`** (main PR #10). It is the three-line copy of Lime's, calling `systemVitestConfig` from `scripts/system-vitest.mjs`. Run them with `pnpm -F ./systems/carbon test [path filter]`, for example `pnpm -F ./systems/carbon test components/button`. Unit tests (`*.test.ts`) still run in the root unit project: `pnpm vitest run --project=unit systems/carbon`. `node scripts/check-systems.mjs` requires `vitest.config.ts`, `.storybook/main.ts` and `.storybook/vitest.setup.ts`, the nine scripts and port 6009. Never import from `@nxds/*`.
- Use `.agents/skills/modern-web-guidance/SKILL.md` for container queries, focus and dialog decisions. Repo policy (`.claude/rules/no-environment-branching.md`) wins where they differ.
- **`GAPS.md`** opens with a one-screen summary (Task 2 starts it, Task 3 generates its color table, Task 18 completes it). After the summary, every gap the agent fills gets one entry: what was missing, what was chosen, and why. Use Sodium's headings and entry style. Each task adds its own section.
- **Reviews.** Each task's reviewer gets the Reviewer checklist below, as well as the task.
- **Design-polish rounds (Tasks 14–17).** The emil skills are guidance. Project rules, the recipe's stated values, the color floors and the brand's exactness win over them. Phone fixes are code-level only. Never copy skill text into the repo; cite skills by name. See "Tasks 14–17" for the full precedence.

## Review Focus

1. **Dark pressed coral with a dark label.** The recipe's dark pressed fill `#F78373` reads at Lc 54 with its label and 55.6 even with black, under ui 60. Pressed must stay darker than rest. → Task 3, `dark Button fills stay readable while pressed stays darker than rest`.
2. **A fixer move flattens a state.** The fixer moves a stop toward its text, so a hover or pressed fill lands on rest. This could happen to `muted`, the floor-added error fills, or a dark brand's tints. → Task 4, `keeps every variant's states apart for every brand`, which runs on the fixed palettes.
3. **Focus disappears under forced colors.** Box-shadow halos and `outline-hidden` draw nothing in forced colors. The InputGroup shell, every Input variant and the Dialog close are most at risk. → Task 12, the forced-colors pass in `check-layout.mjs`, which asserts every focusable kind.
4. **Save fails, or the user presses Escape mid-save.** The typed label must survive a server error, a retry must succeed, and dismissal while pending must not close or confirm anything. → Task 13, `ServerErrorKeepsInput` and `EscapeWhilePendingKeepsDialog`.
5. **320px at 200% text.** A long InputGroup prefix with a Copy action, the Dialog footer and the narrow navigation trigger must not scroll the page sideways or squeeze a field under 96px. → Tasks 12 and 13, the layout check at 320px for the gallery and the proving screen.

## Reviewer checklist

Give every task reviewer this list as well as the task. Earlier systems found each of these late.

- A class name built at runtime, which Tailwind never sees. Check that the used-classes checks pass and print their counts.
- A `readable` rule that returns a token name instead of a color.
- Translucent text or fills that the fixer measures as opaque. Only a pair's `layers` may be translucent.
- `fixed` colors that are never parsed.
- A check script that swallows a read error, or passes after checking nothing. Every check prints a count and fails at zero.
- The Dialog scrim disappearing during a handoff from one dialog to the next.
- A nested Dialog stack that doesn't close in one action.
- A Card header that isn't exactly 56px, with or without an action.
- A system name in lab scripts (`check-layout.mjs`, `index.html`, `main.tsx`, `vite.config.ts`).
- A dark-mode Dialog portal missing the scope class, so its tokens, preferences, `::before` or `::after` fall back to light.
- An engine file that differs from Sodium's (`diff -r systems/sodium/color/engine systems/carbon/color/engine`).
- A shared root file or shared doc in the diff. Only `pnpm-lock.yaml` and this plan are allowed outside `systems/carbon/`.

## Calls this plan makes

These follow from the recipe, the floor and the task. Each goes into `GAPS.md`.

- **The floor beats the recipe for two Button variants.** The recipe keeps one fill for `error` (it thickens the inset edge instead) and no fill for `link` (it thickens the underline). The floor requires visibly different hover and pressed fills for every variant, and says the floor wins a conflict. So:
  - `error` gains `error-subtle-hover` and `error-subtle-active` fills and keeps its 2px and 3px inset edges.
  - `link` gains the `background-hover` and `background-active` fills and keeps its 2px and 3px underlines.
- **Coral is red by the shared hue test.** `#A7352A` has an OKLCH hue of 29.1°, inside Sodium's red band of 345°–30°. It stays first on the list, because the task requires the recipe's own action color first. Every other brand is not red, and not green, so the action never reads as the success status.
- **Dark brand tints mix two ladder steps, with no engine change.**
  - Mixing coral with white loses chroma: the dark action comes out ΔE 0.06 away from the recipe's color.
  - Mixing the brand ladder's steps 300 and 200 keeps hue and chroma. It hits a set lightness within ΔE 0.003 for every listed brand, and matches the recipe's dark link and focus within 0.002.
  - Two helper tokens, `primary-ramp-300` and `primary-ramp-200`, carry the steps. They are emitted, but no component reads them.
- **The dark action states move up.** Rest goes to L 0.80, hover to 0.84 and pressed to 0.775 (the recipe has 0.78, 0.82 and 0.736). This keeps pressed darker than rest and a dark label at Lc ≥ 60 on all three, for every brand.
- **WCAG 4.5:1 applies to every text pair.** No pair uses the 3:1 large-text allowance. Carbon's `palette.ts` checks the ratio after the fixer runs, and the engine stays untouched. Before any fix, the lowest real pair from the recipe palette is 5.04:1 (prefix text on a hovered field).
- **Five widths.** The floor's 1280px stays alongside the recipe's 320, 390, 768 and 1440px. Each runs at 100% and 200% text.
- **Fonts.** Inter (variable, OFL-1.1) is copied from the local `@fontsource-variable/inter` 5.3.0 package at `/Users/temp/code/nexus/node_modules/@fontsource-variable/inter`. No IBM Plex Mono file exists on this machine. Task 5 fetches it with `npm pack @fontsource/ibm-plex-mono` into the scratchpad, which needs the user's OK at plan approval. Without that OK, mono text falls back to `ui-monospace` and `GAPS.md` lists the font as not bundled.
- **The light brand is exact, though dark is the default mode.** The recipe's light action `#A7352A` is the saturated action color, and its dark action is a tint of it. This also matches Lime and Sodium.

---

### Task 1: Carbon workspace package, engine copy and moved recipe

**Files:**
- Create: `systems/carbon/package.json`, `systems/carbon/tsconfig.json`, `systems/carbon/styles/index.css` (a stub that Task 5 completes)
- Copy unchanged: `systems/sodium/.storybook/main.ts` and `systems/sodium/.storybook/vitest.setup.ts` → `systems/carbon/.storybook/`. Once Carbon's `package.json` exists, every Vitest run in the repo crashes with ENOENT until these two files exist, `--project=unit` included.
- Copy byte for byte, never edited: every file in `systems/sodium/color/engine/` → `systems/carbon/color/engine/`, tests included
- Move: `recipes/CARBON.md` → `systems/carbon/spec/CARBON.md` (`git mv`, bytes unchanged)
- Modify: `pnpm-lock.yaml` (through `pnpm install` only)

**Interfaces:**
- Produces the engine's exports, unchanged: `SHADES`, `type Shade`, `seedOklch`, `formatOklch`, `rampFromSeed`, `apcaLc`, `wcagRatio`, `compositeOver`, `isOpaque`, `toRgb`, `type Mode`, `type Tier`, `TIER_FLOORS`, `EDGE_RATIO`, `type TokenMap`, `type Pair`, `measure`, `passes`, `FixError`, `fixColors`, `type Rule`, `type RuleTable`, `evaluateRules`, `lockedTokens`.
- Produces the nine scripts every later task and the root config rely on. Each command is Lime's, with Carbon's project and port:

```json
"generate": "node generate.mjs",
"check": "node generate.mjs --check",
"typecheck": "tsc --noEmit -p tsconfig.json",
"storybook": "storybook dev -p 6009",
"build-storybook": "storybook build",
"lab": "vite --config lab/vite.config.ts",
"lab:build": "vite build --config lab/vite.config.ts",
"layout": "pnpm lab:build && node lab/check-layout.mjs",
"test": "vitest run"
```

- [ ] **Step 1: Create the package and watch the system check fail**

Write `package.json`: copy `systems/sodium/package.json`, name it `@nexus-next/carbon`, keep every dependency and devDependency range, and set the nine scripts above. Write `tsconfig.json` as a copy of Sodium's.

Run: `node scripts/check-systems.mjs`
Expected: exit 1. Carbon sorts first, so it is the engine reference, and it has no engine files yet.

- [ ] **Step 2: Copy the engine and the two Storybook files, stub the style entry and move the recipe**
  - Copy `systems/sodium/.storybook/main.ts` and `vitest.setup.ts` unchanged into `systems/carbon/.storybook/`. Neither imports a Carbon file that doesn't exist yet. Task 6 adds the rest of the folder.
  - Copy the engine: `cp -R systems/sodium/color/engine systems/carbon/color/engine`, then confirm `diff -r systems/sodium/color/engine systems/carbon/color/engine` prints nothing.
  - Write `styles/index.css` as the first eight lines of Sodium's: the layer order, the two Tailwind imports with `prefix(nx)`, the `--color-*: initial` theme block, and the two `@source` lines. ESLint's Tailwind-class rule reads this entry as soon as Carbon's `package.json` exists.
  - Run `git mv recipes/CARBON.md systems/carbon/spec/CARBON.md`.
  - Run `pnpm install`.

- [ ] **Step 3: Run the checks and confirm they pass**

Run: `node scripts/check-systems.mjs && pnpm vitest run --project=unit systems/carbon && pnpm -F ./systems/carbon typecheck && pnpm lint`
Expected:
- The system check prints `Checked 3 systems (carbon, lime, sodium): 9 scripts each, unique Storybook ports, 9 engine files identical in every copy.`
- The copied engine tests pass, with the test count shown.
- Typecheck and lint exit 0.

- [ ] **Step 4: Commit**

```bash
git add systems/carbon/package.json systems/carbon/tsconfig.json systems/carbon/styles/index.css systems/carbon/.storybook systems/carbon/color/engine systems/carbon/spec recipes/CARBON.md pnpm-lock.yaml
git commit -m "feat(carbon): add Carbon workspace package with the shared color engine"
```

---

### Task 2: Brand list, color rules and the start of `GAPS.md`

**Files:**
- Create: `systems/carbon/color/brands.ts`, `systems/carbon/color/recipe.ts`, `systems/carbon/color/rules.ts`, `systems/carbon/brand.config.ts`, `systems/carbon/GAPS.md`
- Test: `systems/carbon/color/rules.test.ts`

**Interfaces:**
- Consumes: `Rule`, `RuleTable`, `evaluateRules`, `lockedTokens` (Task 1)
- Produces:
  - `brands` (`as const`) and `type BrandName`
  - `rules: RuleTable` and `type ColorToken = keyof typeof light`. The dark table is typed `Record<ColorToken, Rule>`, so it must set every token.
  - `chosenBrand: BrandName = 'coral'`
  - In `recipe.ts`:
    - `readRecipePalette(): Record<Mode, Record<string, string>>`, the Semantic colors table of `spec/CARBON.md` by role. It throws if the file can't be read or yields fewer than 25 roles.
    - `RECIPE_ROLES: Record<string, readonly ColorToken[]>`, the binding table below.
    - `readRecipe(): string`, the recipe text.

**Brand list (binding):** `coral #a7352a` (the recipe's own action color, first), `navy #1e3a8a` (dark), `blue #2563eb` (mid-tone) and `violet #7c3aed` (mid-tone).

If a color fails a check in Task 3 or 4, including WCAG AA, it leaves the list. Replace it with another dark or mid-tone color that is not red or green. Record the dropped color, the pair that failed and the replacement in the `GAPS.md` summary ("Recipe items not met or open"). Coral cannot be dropped, so a coral failure is fixed in the rules.

**Color names (binding).** Each recipe role maps to the tokens listed. Tokens marked **new** are not existing nxds names.

| Recipe role | Token(s) | Recipe role | Token(s) |
| --- | --- | --- | --- |
| page | `background` | action | `primary-background` |
| surface | `container` | on-action | `primary-foreground` |
| well | `muted` | action-hover | `primary-background-hover` |
| field | `control-background` | action-pressed | `primary-background-active` |
| surface-hover | `background-hover` | link | `link-foreground` **new** |
| surface-pressed | `background-active` | focus | `focus-default` |
| text | `foreground` | danger | `error-background`, `error-subtle-foreground`, `error-border` |
| muted | `muted-foreground` | on-danger | `error-foreground` |
| line | `border-default` | danger-hover | `error-background-hover` |
| control-edge | `control-border` **new** | danger-pressed | `error-background-active` |
| success | `success-subtle-foreground` | danger-wash | `error-subtle` |
| success-wash | `success-subtle` | warning | `warning-subtle-foreground` |
| warning-wash | `warning-subtle` | | |

Five tokens come from outside the palette table:
- `overlay` is the recipe's Dialog scrim.
- `error-subtle-hover` and `error-subtle-active` are the floor-added fills for the `error` Button.
- `primary-ramp-300` and `primary-ramp-200` (**new**) are the ladder steps the dark tints mix.

**Rules (binding):**

| Token | Light | Dark |
| --- | --- | --- |
| `primary-ramp-300`, `primary-ramp-200` | `{ step: 300 }`, `{ step: 200 }` | the same |
| `primary-background` | `{ brand: true }` | `{ mix: ['primary-ramp-300', 'primary-ramp-200'], amount: 66 }` |
| `primary-background-hover` | `{ mix: ['brand', '#000000'], amount: 90 }` | `{ mix: ['primary-ramp-300', 'primary-ramp-200'], amount: 29 }` |
| `primary-background-active` | `{ mix: ['brand', '#000000'], amount: 80 }` | `{ mix: ['primary-ramp-300', 'primary-ramp-200'], amount: 91 }` |
| `primary-foreground` | `{ readable: ['foreground', '#ffffff'], on: 'primary-background' }` | `{ mix: ['brand', '#000000'], amount: 40 }` |
| `link-foreground` | `{ mix: ['brand', '#000000'], amount: 94 }` | `{ mix: ['primary-ramp-300', 'primary-ramp-200'], amount: 51 }` |
| `focus-default` | `{ mix: ['brand', '#000000'], amount: 94 }` | `{ mix: ['primary-ramp-300', 'primary-ramp-200'], amount: 8 }` |
| `overlay` | the recipe's scrim, `{ fixed: 'rgba(0,0,0,0.64)' }` | the same |
| `error-subtle-hover`, `-active` | `mix` of `error-subtle` toward `error-background`, darker each step | the same mix, lighter each step |
| every other token | `{ fixed: <recipe light value> }` | `{ fixed: <recipe dark value> }` |

For coral, the dark ladder mixes land at OKLCH lightness 0.80, 0.84, 0.775, 0.817 and 0.862. For `error-subtle-hover` and `-active`, choose the two amounts so each step is at least 0.03 from the previous one in OKLab for coral, and record the amounts. The brand does not tint the grays, because the recipe says nothing about tinting.

- [ ] **Step 1: Write the failing tests**

```ts
const palette = readRecipePalette();
/** Tokens whose rule deliberately leaves the recipe value. Each has a GAPS.md entry. */
const DEVIATIONS = new Set<string>(['dark primary-background-active']);
const GAP_TOKENS = ['overlay', 'error-subtle-hover', 'error-subtle-active', 'primary-ramp-300', 'primary-ramp-200'];

it('reads all 25 recipe roles', () => expect(Object.keys(palette.light)).toHaveLength(25));
it('maps every recipe role, and every token comes from a role or a listed gap', () => {
  expect(new Set(Object.keys(RECIPE_ROLES))).toEqual(new Set(Object.keys(palette.light)));
  expect(new Set([...Object.values(RECIPE_ROLES).flat(), ...GAP_TOKENS])).toEqual(new Set(Object.keys(rules.light)));
});
it('reproduces the recipe for coral before the fixer runs', () => {
  let compared = 0;
  for (const mode of ['light', 'dark'] as const) {
    const map = evaluateRules('#a7352a', rules, mode);
    for (const [role, tokens] of Object.entries(RECIPE_ROLES))
      for (const token of tokens) {
        if (DEVIATIONS.has(`${mode} ${token}`)) continue;
        expect(deltaE(map[token], palette[mode][role]), `${mode} ${token}`).toBeLessThan(0.03);
        compared++;
      }
  }
  expect(compared).toBeGreaterThan(50);
});
it('uses the recipe scrim in both modes', () => {
  const scrim = /Scrim is (rgba\([^)]*\)) in both themes/.exec(readRecipe())?.[1];
  expect(scrim).toBeDefined();
  for (const mode of ['light', 'dark'] as const) {
    const overlay = evaluateRules('#a7352a', rules, mode).overlay ?? '';
    expect(deltaE(overlay, scrim ?? '')).toBe(0);
    expect(alphaOf(overlay)).toBe(alphaOf(scrim ?? ''));
  }
});
it('evaluates for every listed brand in both modes', () => { /* as Sodium */ });
it('locks only the light brand fill', () => {
  expect([...lockedTokens(rules, 'light')]).toEqual(['primary-background']);
  expect([...lockedTokens(rules, 'dark')]).toEqual([]);
});
it('lists the recipe coral first, and no other brand is red or green', () => {
  expect(brands[0].value).toBe('#a7352a');
  for (const { value } of brands.slice(1)) {
    expect(isRed(value), value).toBe(false);
    expect(isGreen(value), value).toBe(false);
  }
});
```

Notes for these tests:
- `deltaE` is culori's `differenceEuclidean('oklab')`, and `alphaOf` is Sodium's.
- `isRed` is Sodium's: OKLCH chroma above 0.05 and a hue from 345° through 0° to 30°. `isGreen` is chroma above 0.05 and a hue from 120° to 180°.
- If the dark action or hover rule measures 0.03 or more from the recipe, add it to `DEVIATIONS` with a `GAPS.md` bullet. Don't change the mix amounts.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/carbon/color/rules.test.ts`
Expected: FAIL, cannot resolve `./rules.ts`.

- [ ] **Step 3: Write the sources, and start `GAPS.md`**

Shape `rules.ts` like `systems/sodium/color/rules.ts`: named helpers first (`darker`, `darkTint`), then `light`, then `dark`.

Start `GAPS.md`:
- Sodium's preamble, adapted to `spec/CARBON.md`.
- **"Summary"** first, with three subsections:
  - "Colors that differ from the recipe" holds only the markers `<!-- generated:color-moves:start -->` and `<!-- generated:color-moves:end -->`. Task 3 fills the block between them.
  - "Parts and values the agent invented" is a table: Item, Choice, Why. Each later task adds its rows.
  - "Recipe items not met or open" is a table: Item, Status. It starts with the visual comparison against the reference lock and the real-phone check, both open.
- **"Acceptance".** Carbon follows the floor draft plus the recipe's blocking additions: the proving flow, four widths, WCAG AA and forced-colors focus. The floor's 1280px width stays too.
- **"Brand list".** The list, coral's red-hue exception and the no-green rule.
- **"Dark brand tints".** Why ladder-step mixes keep the engine untouched, and the WCAG check in `palette.ts`.
- **"Color rules".** One row per token: mode, rule, recipe value, rule output for coral, and ΔE. Each `DEVIATIONS` entry gets its own bullet.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/carbon/color && pnpm -F ./systems/carbon typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add systems/carbon/color/brands.ts systems/carbon/color/recipe.ts systems/carbon/color/rules.ts systems/carbon/color/rules.test.ts systems/carbon/brand.config.ts systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon's brand list and color rules"
```

---

### Task 3: Pairs, fixed values, generator and the summary of color moves

**Files:**
- Create:
  - `systems/carbon/color/pairs.ts`, `systems/carbon/color/palette.ts`, `systems/carbon/color/summary.ts`
  - `systems/carbon/values.ts`, `systems/carbon/generate.mjs`
  - `systems/carbon/styles/tokens.css` (generated)
- Modify: `systems/carbon/GAPS.md` (the generated block, plus hand-written sections)
- Test: `systems/carbon/color/palette.test.ts`, `systems/carbon/color/summary.test.ts`, `systems/carbon/values.test.ts`

**Interfaces:**
- Consumes:
  - From Task 2: `rules`, `ColorToken`, `brands`, `chosenBrand`, `readRecipePalette`, `RECIPE_ROLES`, `readRecipe`.
  - From Task 1: `fixColors`, `measure`, `passes`, `wcagRatio`, `compositeOver`, `evaluateRules`, `Pair`, `Mode`, `TokenMap`.
- Produces:
  - In `pairs.ts`: `pairs: Record<Mode, readonly Pair<ColorToken>[]>`, built from helpers typed on `ColorToken`, as in Sodium's `pairs.ts`.
  - In `values.ts`: `type Values = Record<`--nx-${string}`, string>` and `values: Record<Mode, Values>`.
  - In `palette.ts`:
    - `TEXT_RATIO = 4.5`.
    - `textRatio(map: TokenMap, pair: Extract<Pair, { kind: 'text' }>): number`: the worst WCAG ratio across the pair's stops, each with the pair's layers composited over it.
    - `checkTextRatio(map: TokenMap, pairs: readonly Pair[]): void`, which throws `Error('<fg> on <bg>: 4.21:1 < 4.5:1')` for the first text pair under 4.5:1.
    - `generateMode(brand, mode)`: runs `fixColors`, then `checkTextRatio`.
    - `generatePalette` and `tokensCss`, as Sodium has them.
  - In `summary.ts`:
    - `type ColorMove = { brand: string; mode: Mode; token: ColorToken; reference: 'recipe' | 'rule'; from: string; to: string; distance: number }`.
    - `colorMoves(): ColorMove[]`: every generated color at least 0.02 in OKLab from its reference, for every brand and mode. The reference is the recipe value. The exception is a brand-derived token for a brand other than coral, and any token with no recipe role: those compare against their rule output.
    - `movesMarkdown(moves: ColorMove[], compared: number): string`: the block written into `GAPS.md`. One table, `| Brand | Mode | Token | Reference | From | To | ΔE |`, sorted by brand, mode and token. After it, the line `Compared <n> colors (<tokens> tokens × 2 modes × <brands> brands); <m> differ by 0.02 or more.`
  - `generate.mjs`:
    - Without flags, it writes `styles/tokens.css` for the chosen brand and replaces the `GAPS.md` block between the `generated:color-moves` markers.
    - With `--check`, it generates every brand, then checks that `tokens.css` and the `GAPS.md` block are both fresh.
    - It prints a line per brand (`coral #a7352a: light ok, dark ok`). It ends with `checked <pairs> pairs × 2 modes × <brands> brands; tokens.css fresh; GAPS summary fresh`.
    - It exits 1 when the brand list or the pair list is empty. It never catches a file-read error.

**Pairs (binding).** `SURFACES = ['background', 'container', 'muted']`: the page, a frame Card or Dialog, and a panel Card. Disabled controls are exempt.
- Body (75):
  - `foreground`, `muted-foreground` and `error-subtle-foreground` on each surface. These are body text, descriptions, hints, metadata and error messages.
  - `foreground` on `control-background`, `background-hover`, `error-subtle` and `muted`: field values at rest, on hover, invalid and read-only.
- Ui (60), Buttons:
  - `primary-foreground` on `primary-background`, `-hover` and `-active`.
  - `foreground` on `background-hover` and `background-active`: secondary, outline, ghost and dashed on hover and held. Their rest is covered by the body pairs.
  - `error-foreground` on `error-background`, `-hover` and `-active`.
  - `error-subtle-foreground` on `error-subtle`, `error-subtle-hover` and `error-subtle-active`.
  - `link-foreground` on each surface, on `background-hover` and on `background-active`.
- Ui (60), fields: `muted-foreground` on `control-background`, `background-hover` and `error-subtle`, for the placeholder and InputGroup prefix text.
- Ui (60), status labels in the proving screen: `success-subtle-foreground` on `success-subtle`, `warning-subtle-foreground` on `warning-subtle`, `error-subtle-foreground` on `error-subtle`.
- Edges (3:1):
  - `control-border`, `focus-default` and `error-border` on each surface.
  - `focus-default` on `control-background`, for an InputGroup button's outline inside the shell.
  - `error-border` on `error-subtle`, for the invalid field's own fill.
  - `muted-foreground` on `muted`, for the pending arc on the pending fill.

**Fixed values (binding names).** Every recipe value has a counterpart, and nothing else enters `values.ts` except the listed gap values.

| Recipe value | Name(s) | Value |
| --- | --- | --- |
| UI family | `--nx-typography-family-font-sans` | `Inter, system-ui, sans-serif` |
| Mono family | `--nx-typography-family-font-mono` | `"IBM Plex Mono", ui-monospace, monospace` |
| body 14/20 at 400 | `--nx-typography-font-body` | `400 calc(0.875rem * var(--nx-ui-scale))/calc(1.25rem * var(--nx-ui-scale)) var(--nx-typography-family-font-sans)` |
| labels/buttons 14/20 at 500 | `--nx-typography-font-label` | the same shape at 500 |
| card title 16/24 at 600 | `--nx-typography-font-title` | 600, 1rem/1.5rem |
| page title 28/34 at 600, −0.02em | `--nx-typography-font-heading`, `--nx-typography-letterspacing-heading` | 600, 1.75rem/2.125rem; `-0.02em` |
| field values 16/24 | `--nx-typography-font-field` | 400, 1rem/1.5rem |
| metadata 12/18 at 400, 0.01em | `--nx-typography-font-caption`, `--nx-typography-letterspacing-caption` | 400, 0.75rem/1.125rem; `0.01em` |
| control heights 36/40/48 | `--nx-control-height-sm`, `-md`, `-lg` | `36px`, `40px`, `48px` |
| control padding 12/14/18 | `--nx-control-inset-sm`, `-md`, `-lg` | `12px`, `14px`, `18px` |
| icon glyphs 16/20/20; icon-label gap 8 | `--nx-icon-size-sm`, `-md`, `-lg`; `--nx-control-gap` | `16px`, `20px`, `20px`; `8px` |
| radius control/card/dialog 4/6/8 | `--nx-radius-control`, `--nx-radius-card`, `--nx-radius-overlay` | `4px`, `6px`, `8px` |
| Card padding / row gap 16/12 | `--nx-card-padding`, `--nx-card-gap` | `16px`, `12px` |
| Dialog widths 384/560/720 | `--nx-overlay-width-sm`, `-md`, `-lg` | `384px`, `560px`, `720px` |
| Dialog header, body, footer padding 20 | `--nx-overlay-padding` | `20px` |
| 16px side gutters; height cap | `--nx-overlay-gutter`; `--nx-overlay-max-height` | `16px`; `calc(100svh - 64px)` |
| Dialog shadow | `--nx-shadow-overlay` | `0 20px 56px rgb(0 0 0 / 0.28)` |
| 1px edge; 2px focus outline, 2px offset | `--nx-borderwidth-default`; `--nx-borderwidth-focus`, `--nx-focus-offset` | `1px`; `2px`, `2px` |
| 44px hit areas | `--nx-hit-area-min` | `44px` |
| InputGroup 4px inset | `--nx-input-group-inset` | `4px` |
| 16px pending arc | `--nx-pending-size` | `16px` |
| link underline 2px / 3px, 3px offset | `--nx-underline-width-hover`, `-press`; `--nx-underline-offset` | `2px`, `3px`; `3px` |
| state / Dialog duration 120/160 | `--nx-motion-duration-state`, `--nx-motion-duration-overlay` | `120ms`, `160ms` |
| ease | `--nx-motion-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` |
| translation at most 4px | `--nx-motion-distance-overlay` | `4px` |

Gap values (each with a `GAPS.md` entry and a row in the summary's invented table):
- `--nx-typography-font-field-mono`: field size in mono, on the ui scale.
- `--nx-typography-font-code`: identifiers, 14/20 mono on the code scale.
- `--nx-underline-width`: `1px` at rest.
- `--nx-layout-header-height`: `56px`, the Card header (16 + 24 + 16).
- `--nx-motion-duration-pending`: `800ms`, one turn of the arc.
- `--nx-z-index-modal`: `50`.

- [ ] **Step 1: Write the failing tests**

`palette.test.ts` ports Sodium's, swapping its Sodium-only cases for these:

```ts
it('keeps the picked brand exact in light mode', () => { /* as Sodium */ });
it('passes every pair, APCA and WCAG, for every listed brand color', () => {
  let checked = 0;
  for (const { value } of brands) {
    const palette = generatePalette(value);
    for (const mode of ['light', 'dark'] as const)
      for (const pair of pairs[mode]) {
        expect(passes(palette[mode], pair), `${value} ${mode} ${pair.fg} on ${String(pair.bg)}`).toBe(true);
        if (pair.kind === 'text') expect(textRatio(palette[mode], pair)).toBeGreaterThanOrEqual(4.5);
        checked++;
      }
  }
  expect(checked).toBeGreaterThan(400);
});
it('fails a text pair that clears APCA but sits under 4.5:1', () => {
  // #777777 on white: APCA clears ui 60, WCAG is 4.48:1.
  const map = { fg: '#777777', bg: '#ffffff' };
  const pair = { kind: 'text', fg: 'fg', bg: 'bg', tier: 'ui' } as const;
  expect(measure(map, pair)).toBeGreaterThanOrEqual(60);
  expect(() => checkTextRatio(map, [pair])).toThrow('fg on bg: 4.48:1 < 4.5:1');
});
it('dark Button fills stay readable while pressed stays darker than rest', () => {
  for (const { value } of brands) {
    const dark = generatePalette(value).dark;
    const l = (t: string) => seedOklch(dark[t] ?? '').l;
    expect(l('primary-background-active')).toBeLessThan(l('primary-background'));
    for (const bg of ['primary-background', 'primary-background-hover', 'primary-background-active'])
      expect(measure(dark, { kind: 'text', fg: 'primary-foreground', bg, tier: 'ui' }), `${value} ${bg}`).toBeGreaterThanOrEqual(60);
  }
});
it('white labels on every light brand', () => {
  for (const { value } of brands) expect(seedOklch(generatePalette(value).light['primary-foreground'] ?? '').l).toBeGreaterThan(0.9);
});
it('unreadable brand color throws', () => {
  expect(() => generatePalette('#14b8a6')).toThrow(/primary-foreground on primary-background/);
});
it('checks the pending arc and every field edge on every surface', () => {
  for (const mode of ['light', 'dark'] as const) {
    expect(pairs[mode]).toContainEqual({ kind: 'edge', fg: 'muted-foreground', bg: 'muted' });
    for (const bg of ['background', 'container', 'muted'])
      for (const fg of ['control-border', 'focus-default', 'error-border'])
        expect(pairs[mode]).toContainEqual({ kind: 'edge', fg, bg });
  }
});
it('writes tokens without a system name', () => {
  const css = tokensCss(generatePalette('#a7352a'), values);
  expect(css).toContain('--nx-color-primary-background: #a7352a');
  expect(css).not.toMatch(/carbon|sodium|lime/i);
});
```

Check the WCAG ratio of `#777777` on white before relying on it. If teal `#14b8a6` turns out readable, find another mid-lightness color no label can read on, check it with a quick script, and name it in the test.

`summary.test.ts`:

```ts
it('lists the deliberate dark pressed move for coral against the recipe', () => {
  expect(colorMoves()).toContainEqual(expect.objectContaining({ brand: 'coral', mode: 'dark', token: 'primary-background-active', reference: 'recipe' }));
});
it('lists only moves of 0.02 or more', () => {
  for (const move of colorMoves()) expect(move.distance).toBeGreaterThanOrEqual(0.02);
});
it('states how many colors it compared', () => {
  expect(movesMarkdown(colorMoves(), 256)).toMatch(/^Compared 256 colors \(.+\); \d+ differ by 0\.02 or more\.$/m);
});
it('keeps the GAPS.md block fresh', () => {
  const gaps = readFileSync(new URL('../GAPS.md', import.meta.url), 'utf8');
  expect(gaps).toContain(movesMarkdown(colorMoves(), comparedCount()));
});
```

Export `comparedCount(): number` from `summary.ts` alongside `colorMoves`.

`values.test.ts` reads `spec/CARBON.md` with `readRecipe()` and checks every row of the binding table:
- The Geometry and motion table, parsed into `property → values` by splitting each cell on ` / `. "20px each" is one value.
- The Typography paragraph, through one regex per role, such as `/body (\d+)\/(\d+)px at (\d{3})/`.
- The other values, through one regex each, anchored to the recipe phrase (`/Keep icon glyphs at (\d+)\/(\d+)\/(\d+)px/`, `/(\d+)px focus outline with (\d+)px offset/`, `/Ease: (cubic-bezier\([^)]+\))/`, `/shadow is (.+?)\. No background blur/`, `/Cap height at `([^`]+)`/`).

Each regex must match, or the test fails naming it. Compare px to rem as `px / 16`. Compare colors inside shadows after parsing. Add `it('holds only recipe values and the listed gap values')`, as Sodium's last test does.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/carbon/color/palette.test.ts systems/carbon/color/summary.test.ts systems/carbon/values.test.ts`
Expected: FAIL, missing modules.

- [ ] **Step 3: Write the pairs, values, palette, summary and generator, then generate**

Copy `palette.ts` and `generate.mjs` from Sodium, change their imports, and add the WCAG check and the summary block. Run `pnpm -F ./systems/carbon generate`.

Add these `GAPS.md` sections:
- "Token names" and "Fixed values", as Sodium's are.
- "Contrast pairs": tiers, the WCAG check, exempt text and unchecked edges.
- "Colors the fixer moves": the reasons behind the generated table's rows for coral. Give the pair that moved each color, not the numbers again.
- "WCAG AA": how it is measured after the fixer, the lowest ratio per tier across all brands, and any brand dropped for WCAG. Mirror the brand drops in the summary.

- [ ] **Step 4: Run the tests and the generator**

Run: `pnpm vitest run --project=unit systems/carbon && pnpm -F ./systems/carbon generate && pnpm -F ./systems/carbon check && pnpm lint && pnpm -F ./systems/carbon typecheck`
Expected: all PASS. `check` prints four brand lines `light ok, dark ok` and the `checked … tokens.css fresh; GAPS summary fresh` line, then exits 0.

- [ ] **Step 5: Commit**

```bash
git add systems/carbon/color/pairs.ts systems/carbon/color/palette.ts systems/carbon/color/palette.test.ts systems/carbon/color/summary.ts systems/carbon/color/summary.test.ts \
  systems/carbon/values.ts systems/carbon/values.test.ts systems/carbon/generate.mjs systems/carbon/styles/tokens.css systems/carbon/GAPS.md
git commit -m "feat(carbon): generate Carbon's palette from a fixed brand list"
```

---

### Task 4: States check

**Files:**
- Create: `systems/carbon/color/states.ts`
- Modify: `systems/carbon/generate.mjs` (`--check` runs `checkStates` per brand), `systems/carbon/GAPS.md`
- Test: `systems/carbon/color/states.test.ts`

**Interfaces:**
- Consumes: `generatePalette` (Task 3), `ColorToken` (Task 2)
- Produces:
  - `STATE_DISTANCE = 0.02`
  - `type StateName = 'rest' | 'hover' | 'pressed'`
  - `type StateRow = { control: string; rest: readonly ColorToken[]; hover: ColorToken; pressed?: ColorToken; order: Record<Mode, readonly StateName[]> }`. `rest` lists one fill, or each surface a transparent fill shows. `order` runs from lightest to darkest.
  - `states: readonly StateRow[]`
  - `checkStates(palette: Record<Mode, TokenMap>): { checked: number; failures: string[] }`
    - `checked` counts every state pair measured.
    - Each failure is one line, such as `dark Button default: hover–pressed 0.012 < 0.02` or `light Button secondary on container: hover is not darker than rest`.
    - It throws when `states` is empty.

**States table (binding).** `S` is `['background', 'container', 'muted']`.

| Control | Rest | Hover | Pressed | Light order | Dark order |
| --- | --- | --- | --- | --- | --- |
| Button default | `primary-background` | `primary-background-hover` | `primary-background-active` | rest, hover, pressed | hover, rest, pressed |
| Button secondary | `muted` | `background-hover` | `background-active` | rest, hover, pressed | pressed, hover, rest |
| Button outline, ghost, dashed, link | `S` | `background-hover` | `background-active` | rest, hover, pressed | pressed, hover, rest |
| Button destructive | `error-background` | `error-background-hover` | `error-background-active` | rest, hover, pressed | hover, rest, pressed |
| Button error | `error-subtle` | `error-subtle-hover` | `error-subtle-active` | rest, hover, pressed | pressed, hover, rest |
| Input bordered, borderless, mono | `control-background` | `background-hover` | — | rest, hover | hover, rest |
| Input ghost | `S` | `background-hover` | — | rest, hover | hover, rest |

These orders come from the recipe's palette lightness. The exceptions are Button error and link, which take the order of the neutral hover and pressed fills (see "Calls this plan makes").

- [ ] **Step 1: Write the failing tests**

```ts
it('keeps every variant's states apart for every brand', () => {
  let checked = 0;
  for (const { name, value } of brands) {
    const result = checkStates(generatePalette(value));
    expect(result.failures, name).toEqual([]);
    checked += result.checked;
  }
  expect(checked).toBeGreaterThan(200);
});
it('takes each order from the recipe palette where the recipe changes the fill', () => {
  // With readRecipePalette() and RECIPE_ROLES: for each row whose rest, hover and
  // pressed are recipe roles, sort them by OKLCH lightness per mode and expect the
  // row's order. Assert at least 6 rows were compared.
});
it('error and link variants change fill on hover and press for every brand', () => {
  for (const { value } of brands) {
    const palette = generatePalette(value);
    for (const mode of ['light', 'dark'] as const) {
      expect(deltaE(palette[mode]['error-subtle'], palette[mode]['error-subtle-hover'])).toBeGreaterThanOrEqual(0.02);
      expect(deltaE(palette[mode]['error-subtle-hover'], palette[mode]['error-subtle-active'])).toBeGreaterThanOrEqual(0.02);
    }
  }
  expect(states.find((row) => row.control === 'Button link')?.hover).toBe('background-hover');
});
it('reports a collapsed state', () => {
  const palette = generatePalette('#a7352a');
  palette.light['primary-background-hover'] = palette.light['primary-background'] ?? '';
  expect(checkStates(palette).failures).toContainEqual(expect.stringMatching(/^light Button default: rest–hover 0\.000 < 0\.02$/));
});
it('reports an inverted order', () => {
  const palette = generatePalette('#a7352a');
  [palette.dark['background-hover'], palette.dark['background-active']] = [palette.dark['background-active'] ?? '', palette.dark['background-hover'] ?? ''];
  expect(checkStates(palette).failures.some((line) => /^dark Button secondary: .* is not (lighter|darker)/.test(line))).toBe(true);
});
```

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/carbon/color/states.test.ts`
Expected: FAIL, cannot resolve `./states.ts`.

- [ ] **Step 3: Write `states.ts` and hook it into `--check`**

`--check` prints each brand as `coral #a7352a: light ok, dark ok, states ok (<n> state pairs)`, with every failing line after it, and exits 1 on any failure.

If a listed brand fails, fix the rule so its starting colors pass. Never weaken the check. If no rule fixes it, swap the brand (Task 2's swap rule).

Add a `GAPS.md` section "States" with:
- the table, the rest–pressed reading of "neighbours" (keyboard activation goes straight from rest to pressed), and how transparent rests are measured
- the error and link floor conflicts
- the tightest distance per row for coral, with its brand and mode

Add the error and link fills to the summary's invented table.

- [ ] **Step 4: Run the tests and the check**

Run: `pnpm vitest run --project=unit systems/carbon && pnpm -F ./systems/carbon check && pnpm lint && pnpm -F ./systems/carbon typecheck`
Expected: PASS, and four brand lines ending `states ok (<n> state pairs)`.

- [ ] **Step 5: Commit**

```bash
git add systems/carbon/color/states.ts systems/carbon/color/states.test.ts systems/carbon/generate.mjs systems/carbon/GAPS.md
git commit -m "feat(carbon): keep rest, hover and pressed fills visibly apart"
```

---

### Task 5: Style blocks, fonts, class merging and the used-classes test

**Files:**
- Create: `systems/carbon/styles/{button.css,field.css,dialog.css,fonts.css}`, `systems/carbon/lib/cn.ts`, `systems/carbon/fonts/{Inter-Variable.woff2,Inter-OFL.txt,IBMPlexMono-Regular.woff2,IBMPlexMono-OFL.txt,manifest.json}`
- Modify: `systems/carbon/styles/index.css` (complete the Task 1 stub), `systems/carbon/GAPS.md`
- Test: `systems/carbon/styles/styles.test.ts`, `systems/carbon/styles/compiled-css.test.ts`

**Interfaces:**
- Consumes: the token and value names from Tasks 2–3
- Produces (names are binding; Tasks 7–13 use them):
  - **Utilities:**
    - `button-base`: geometry, type, the 1px reserved edge, focus outline and cursors.
    - `button-state`: every Button state, written once.
    - `hit-area`: a `::after` that grows a compact icon action to 44×44 without changing layout.
    - `pending-arc`: the 16px arc.
    - `field`: the field box with every field state.
    - `field-input`: the bare text control inside a field.
    - `dialog-presence` and `scrim-presence`.
  - **Keyframes:** `nx-arc` (one turn), `nx-dialog-in`, `nx-dialog-out`, `nx-fade-in`, `nx-fade-out`.
  - **Button slot variables**, set by variant classes and read only by `button-state`: `--nx-button-fill`, `--nx-button-fill-hover`, `--nx-button-fill-press`, `--nx-button-text`, `--nx-button-edge`, `--nx-button-edge-style`, `--nx-button-inset-hover`, `--nx-button-inset-press`, `--nx-button-underline`, `--nx-button-underline-hover`, `--nx-button-underline-press`.
  - **Field slot variables**, set by variant and size classes: `--nx-field-fill`, `--nx-field-edge`, `--nx-field-edge-focus`, `--nx-field-height`, `--nx-field-inset`.
  - `cn(...inputs: ClassValue[]): string` in `lib/cn.ts`, with every utility above registered as its own class group.

**`button-state` (binding behavior):**
- Rest paints the slots. One hover rule and one pressed rule swap the fill. Hover and pressed set the inset edge with `box-shadow: inset 0 0 0 var(--nx-button-inset-hover|-press) var(--nx-button-edge)` and the underline thickness. Each guard appears once.
- Disabled and pending override hover and pressed: `muted` fill, `muted-foreground` text, `border-default` edge, no inset and no opacity. This applies to every variant, `ghost` and `link` included, as the recipe says.
- Text never moves, because the edge is reserved and insets are drawn with `box-shadow`. Transitions: colors, borders and `box-shadow` at `--nx-motion-duration-state` with `--nx-motion-ease-standard`. There is no press scale, gradient or glow.
- Focus: `&:focus-visible { outline: var(--nx-borderwidth-focus) solid var(--nx-color-focus-default); outline-offset: var(--nx-focus-offset); }`, set unconditionally, so it survives forced colors.

**`field` (binding behavior):**
- Rest paints the variant's fill and edge.
- Hover takes `background-hover`. It excludes focused, read-only, invalid and disabled fields.
- Focus restores `control-background`, sets the edge to `--nx-field-edge-focus` (`focus-default` for bordered and mono, `transparent` otherwise), and draws a separate outer outline: 2px `focus-default` at a 2px offset. A group draws it on `:has(:is(input, textarea):focus-visible)`, so an inner button's own outline is never doubled.
- Invalid takes the `error-border` edge and the `error-subtle` fill, and keeps the outer focus outline.
- Read-only takes the `muted` fill and normal text, stays focusable and has no hover.
- Disabled takes the `muted` fill, `muted-foreground` text and the `border-default` edge.
- Order of precedence: disabled, then invalid, then focus, then hover. No halo uses `box-shadow`.

**`pending-arc`:** a 16px ring of `currentColor` with a quarter-turn gap, spun by `nx-arc` over `--nx-motion-duration-pending`, linear. Set `animation-play-state: var(--nx-preference-animation-play-state)`, so reduced motion leaves a static arc. It is centred, and the label keeps its place at opacity 0.

- [ ] **Step 1: Write the failing tests**

`styles.test.ts` ports Sodium's four tests. Its file helper fails when a glob set matches no file, so a scan can never pass on nothing. Add:

```ts
it('keeps spacing literals on the recipe scale', () => {
  const allowed = new Set(['0', '1', '2', '4', '8', '12', '16', '24', '32', '48', '64']);
  const { scanned, literals } = spacingLiterals(['styles/*.css', 'components/**/*.tsx', 'lab/**/*.tsx']); // gap, padding*, margin*, inset* px literals, in CSS and in nx:[…] classes
  expect(scanned).toBeGreaterThan(0);
  expect(literals.filter(({ px }) => !allowed.has(px))).toEqual([]);
});
it('draws focus with outline, never only a box-shadow', () => {
  expect(filesMatching(/focus[^{]*\{[^}]*box-shadow[^}]*\}/, ['styles/*.css'])).toEqual([]);
});
```

`compiled-css.test.ts` copies Sodium's, then adds the used-classes test:

```ts
it('every nx: class in components, scope and lab compiles to a rule', () => {
  const used = sourceClasses(); // every nx: class token in string literals under components/, scope/ and lab/, custom utilities included
  expect(used.length).toBeGreaterThan(100);
  const empty = baseCss(); // compiler.build([]) once
  const missing = used.filter((name) => !isMarker(name) && compiler.build([name]) === empty);
  expect(missing).toEqual([]);
});
```

`isMarker` covers only the class names that never emit a rule by design: `nx:group`, `nx:group/<name>`, `nx:peer` and `nx:peer/<name>`. Print the counts in the test title or a `console.info` line, so a run shows how many classes it checked.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/carbon/styles`
Expected: FAIL.

- [ ] **Step 3: Write the style blocks, fonts and `cn`**
  - **`index.css`:** complete it like Sodium's, importing Carbon's blocks and `fonts.css`. Task 6 adds `../scope/preferences.css`.
  - **Fonts:**
    - Inter: copy `files/inter-latin-wght-normal.woff2` and `LICENSE` from `/Users/temp/code/nexus/node_modules/@fontsource-variable/inter` (5.3.0). Read only that folder; never edit it.
    - IBM Plex Mono: after the user's approval, run `npm pack @fontsource/ibm-plex-mono` in the scratchpad. Extract it there and copy `files/ibm-plex-mono-latin-400-normal.woff2` and `LICENSE`.
    - `manifest.json` follows Sodium's, plus each file's source package and version.
    - `fonts.css`: Inter at `font-weight: 100 900`, Plex Mono at 400, both `font-display: swap`.
  - **`cn.ts`:** copy Sodium's and register Carbon's utility names.
  - **Boundary check:** ESLint already covers Carbon through `scripts/systems.mjs`. Put `import '../sodium/brand.config.ts';` in a scratch file under `systems/carbon/` and confirm `pnpm lint` fails on it. Delete the scratch file.
  - **`GAPS.md`:**
    - "Styles": each state rule, the precedence, focus, and the hit area.
    - "Fonts": the sources, the latin subset and the characters it lacks (for example `→`, so arrows are SVG), and the variable weight range.

    Add the hit area and arc period to the summary's invented table.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/carbon/styles && pnpm lint`
Expected: PASS, with the scanned-file and checked-class counts shown. `every referenced variable is declared` may still list scope variables (`--nx-ui-scale`, `--nx-code-scale`, `--nx-preference-*`) until Task 6. If it does, it must pass at the end of Task 6.

- [ ] **Step 5: Commit**

```bash
git add systems/carbon/styles systems/carbon/lib systems/carbon/fonts systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon style blocks with each state written once"
```

---

### Task 6: Scope, preferences and Storybook

**Files:**
- Copy: `systems/sodium/scope/{scope.tsx,portal-context.ts,preferences.ts,preferences.css}` → `systems/carbon/scope/`; `systems/sodium/.storybook/{preview.tsx,preview.css}` → `systems/carbon/.storybook/`
- Modify: `systems/carbon/.storybook/main.ts` (add the lab stories glob), `systems/carbon/styles/index.css` (import `../scope/preferences.css` last), `systems/carbon/GAPS.md`
- Test: `systems/carbon/scope/Scope.stories.tsx`

**Interfaces:**
- Produces Sodium's signatures: `SystemScope({ mode, preferences?, className?, children })`, `usePortalContainer()`, `type Preferences` and `scopePreferences(raw)`.
- Carbon's own `vitest.config.ts` (added after Task 3 for main's PR #10) makes the story project from `.storybook/` on port 6009. The `test` script, `vitest run`, runs it.

- [ ] **Step 1: Port the stories**

Port `systems/sodium/scope/Scope.stories.tsx` with every story. Keep `PortalContainerCopiesScope` and the `::before` reduced-motion checks. Swap Sodium's values for Carbon's:
- `FixedGeometry`: control heights 36, 40 and 48px, control radius 4px.
- Nested-scope motion: `0.12s` (`--nx-motion-duration-state`).
- Default text: `uiFontSize` 14 and `codeFontSize` 14 give a scale of 1.

Stories that read a mode-specific value set `globals: { mode: 'light' }` or `'dark'` explicitly. Defer stories that need Dialog or Input to Tasks 8 and 11, as Sodium's ruling R10 did.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm -F ./systems/carbon test`
Expected: FAIL, no `SystemScope`.

- [ ] **Step 3: Copy the scope and Storybook setup**

The scope's class carries Carbon's body text: `foreground` color and `--nx-typography-font-body`. `preferences.ts` defaults `codeFontSize` to 14, because Carbon's identifiers are 14px. In `preview.tsx`, set `initialGlobals: { mode: 'dark' }`. In `main.ts`, add `'../lab/**/*.stories.@(ts|tsx)'` to the stories for Task 13. Add a `GAPS.md` "Scope" section only for gaps that differ from Sodium's: the dark default and the code size.

- [ ] **Step 4: Run the stories and confirm they pass**

Run: `pnpm -F ./systems/carbon test && pnpm vitest run --project=unit systems/carbon && pnpm lint && pnpm -F ./systems/carbon typecheck`
Expected: PASS, including `every referenced variable is declared`.

- [ ] **Step 5: Commit**

```bash
git add systems/carbon/scope systems/carbon/.storybook systems/carbon/styles/index.css systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon scope, preferences and Storybook"
```

---

### Task 7: Button

**Files:**
- Create: `systems/carbon/components/button/button.tsx`, `systems/carbon/components/button/Button.stories.tsx`
- Modify: `systems/carbon/GAPS.md`

**Interfaces:**
- Consumes: `cn`, the Button utilities and slots (Task 5), `SystemScope` (Task 6)
- Produces: `Button`, with props `React.ComponentProps<'button'> & { variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'error' | 'dashed' | 'link'; size?: 'sm' | 'default' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg'; asChild?: boolean; loading?: boolean; startIcon?: ReactNode; endIcon?: ReactNode }`, and `buttonVariants`. Same data attributes and anatomy as Sodium's Button.

**Variant slots (binding):**

| Variant | Fill rest / hover / press | Text | Edge | Extra |
| --- | --- | --- | --- | --- |
| default | `primary-background` / `-hover` / `-active` | `primary-foreground` | transparent | |
| secondary | `muted` / `background-hover` / `background-active` | `foreground` | `border-default` | |
| outline | transparent / `background-hover` / `background-active` | `foreground` | `control-border` | |
| ghost | transparent / `background-hover` / `background-active` | `foreground` | transparent | |
| destructive | `error-background` / `-hover` / `-active` | `error-foreground` | transparent | |
| error | `error-subtle` / `error-subtle-hover` / `error-subtle-active` | `error-subtle-foreground` | `error-border` | inset 1px on hover and 2px on press, making 2px and 3px edges |
| dashed | as outline | `foreground` | `control-border`, dashed | |
| link | transparent / `background-hover` / `background-active` | `link-foreground` | transparent | underline 1/2/3px at a 3px offset; body type; `padding-inline: 4px` and the size's min-height |

Sizes: `min-height: max(var(--nx-control-height-*), calc(1lh + 16px))`, padding `--nx-control-inset-*`, label type `--nx-typography-font-label`, gap `--nx-control-gap`, icons `--nx-icon-size-sm|md|lg`. Icon-only sizes are square at the same minimum and add `hit-area`. The loading indicator uses `pending-arc`.

- [ ] **Step 1: Port the stories**

Start from `systems/sodium/components/button/Button.stories.tsx`. Keep every behavior story: click, keyboard, disabled, loading, asChild, data attributes, form submission, pending transition, disabled child handler and reduced motion. Rename `ReducedMotionStopsPendingMark` to `ReducedMotionStopsPendingArc`; it asserts `animationPlayState` is `paused` on `[data-slot="button-loading-indicator"]`. Add one story per variant, and update `AllVariants` to all eight. Then add:
- `StatesDoNotMoveText`: the label's bounding box is the same at rest, on hover (`userEvent.hover`) and while pressed, for `error` and `link`.
- `ErrorInsetEdges`: the computed `box-shadow` inset is 1px on hover and 2px on press.
- `LinkUnderlines`: `textDecorationThickness` is 1px at rest, 2px on hover and 3px on press, with `textUnderlineOffset` at 3px.
- `DisabledLooksTheSameForEveryVariant`: every variant, disabled, computes the same background, text and border colors, at opacity 1.
- `PendingKeepsWidth`: the width is unchanged when `loading` turns on, the accessible name stays, and `aria-busy` is `true`.
- `IconHitArea`: for `icon-sm`, `document.elementFromPoint` 3px outside the box returns the button.
- `GrowsWithText`: at `uiFontSize` 28, a default Button is taller than 40px and its label is not clipped.
- `LongLabelWraps`: in a 200px container, a long label wraps to two lines, the Button grows taller than 40px, and no text overflows its box.
- `FocusOutline`: after Tab, the outline is 2px solid at a 2px offset.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm -F ./systems/carbon test components/button`
Expected: FAIL, missing `./button`.

- [ ] **Step 3: Implement `Button` in one file**

Copy Sodium's `button.tsx` for behavior and anatomy, and replace its classes with Carbon's slots. Add a `GAPS.md` "Button" section covering the icon sizes, the min-height formula, link geometry, disabled `ghost` and `link`, the pending look, and default and destructive looking alike in light mode (give their ΔE).

- [ ] **Step 4: Run the stories and confirm they pass**

Run: `pnpm -F ./systems/carbon test components/button && pnpm vitest run --project=unit systems/carbon/styles && pnpm lint`
Expected: all PASS, including the axe scan on every story.

- [ ] **Step 5: Commit**

```bash
git add systems/carbon/components/button systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon Button"
```

---

### Task 8: Input

**Files:**
- Create: `systems/carbon/components/input/input.tsx`, `systems/carbon/components/input/Input.stories.tsx`
- Modify: `systems/carbon/GAPS.md`, and `systems/carbon/scope/Scope.stories.tsx` for any field stories deferred from Task 6

**Interfaces:**
- Produces: `Input`, with props `Omit<React.ComponentProps<'input'>, 'size'> & { variant?: 'bordered' | 'borderless' | 'ghost' | 'mono'; size?: 'sm' | 'default' | 'lg' }`, and `inputVariants`. `mono` is bordered with `--nx-typography-font-field-mono`. The other variants use `--nx-typography-font-field`, which is 16px in every size.

- [ ] **Step 1: Port the stories**

Port the stories from Sodium's `Input.stories.tsx`. Replace `Mono` with four variant stories, plus:
- `MonoChangesOnlyTheValue`: the value is IBM Plex Mono, and the label and the error message are not.
- `BorderlessAndGhostHaveNoEdge`: computed border color is transparent; ghost's fill is transparent.
- `FocusIsAnOuterOutline`: 2px at a 2px offset, and `box-shadow` is `none`.
- `InvalidAndFocusedTogether`: the danger edge and the focus outline both show.
- `ReadOnlyStaysFocusable`: Tab reaches it, there is no hover fill, and it has the `muted` fill.
- `FieldTextIsSixteenPx`: `fontSize` is 16px at every size.
- `HoverFill`: uses `vitest/browser` real pointer hover, as Sodium's ruling R16 did.

- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/carbon test components/input`. Expected: FAIL.
- [ ] **Step 3: Implement `Input`** from Sodium's file with `field`, `field-input` and the variant slots. Add a `GAPS.md` "Input" section covering ghost's missing edge, mono as a variant, the focus edge per variant, read-only, and file inputs.
- [ ] **Step 4: Run the stories and confirm they pass.** Run: `pnpm -F ./systems/carbon test components/input scope && pnpm lint`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/carbon/components/input systems/carbon/scope/Scope.stories.tsx systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon Input"
```

---

### Task 9: InputGroup

**Files:**
- Create: `systems/carbon/components/input-group/input-group.tsx`, `systems/carbon/components/input-group/InputGroup.stories.tsx`
- Modify: `systems/carbon/GAPS.md`

**Interfaces:**
- Consumes: `Button` (Task 7), `Input` and `inputVariants` (Task 8)
- Produces: the named exports of `systems/sodium/components/input-group/input-group.tsx`, with `variant?: 'bordered' | 'borderless' | 'ghost' | 'mono'` and `size` on `InputGroup` replacing Sodium's `mono`. The group's variant reaches its `InputGroupInput` through context.

- [ ] **Step 1: Port the stories** from Sodium's `InputGroup.stories.tsx`. Replace its Sodium-only geometry stories (`FlushActionCell`, `GlyphInset`, `KeycapInset`) with:
  - `IdentifierPrefixAndCopy`: the prefix text is `muted-foreground`, is not focusable, and the input takes the remaining width. The Copy button is a ghost Button inset 4px from the shell on every side.
  - `CopyHasItsOwnFocus`: Tab focuses Copy; Copy shows its own outline, and the shell draws none.
  - `ShellFocusOutline`: focusing the input outlines the shell 2px at a 2px offset.
  - `LongPrefixWraps`: at a 320px container, the prefix moves to its own row and the input stays at least 96px wide.
  - `NoNestedInteractive`: the group holds no interactive element inside another.
  - `SearchIconOnFirstLine`: with a search-icon addon and a two-line textarea, the icon's vertical centre sits on the first text line's centre, within 1px.
  - `HintBelowShell`: a hint linked with `aria-describedby` renders below the shell, not inside it.

  Keep the keyboard, invalid, disabled and read-only stories.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/carbon test components/input-group`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Sodium's file. The group is a `field` with `flex-wrap`. The addon is `flex: 0 1 auto` with `overflow-wrap: anywhere`. The input is `flex: 1 1 96px`, with `min-width` 96px. Internal Buttons sit `--nx-input-group-inset` from the shell and never take `hit-area`. Add a `GAPS.md` "InputGroup" section: the whole component, the reading of "wrap outside" as "onto its own row inside the shell", the Copy button's size and the variant on the group.
- [ ] **Step 4: Run the stories and confirm they pass.** Run: `pnpm -F ./systems/carbon test components/input-group && pnpm lint`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/carbon/components/input-group systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon InputGroup"
```

---

### Task 10: Card

**Files:**
- Create: `systems/carbon/components/card/card.tsx`, `systems/carbon/components/card/Card.stories.tsx`
- Modify: `systems/carbon/GAPS.md`

**Interfaces:**
- Produces: the named exports of `systems/sodium/components/card/card.tsx`, with `variant: 'frame' | 'panel'`, `padding: 'default' | 'none'` and every part kept.

**Geometry (binding):**
- Radius `--nx-radius-card`, 1px `border-default` edge, no shadow.
- Frame is `container` throughout. Panel has a `muted` body, while its header and footer stay `container`.
- Header: `min-height: var(--nx-layout-header-height)` (56px), `padding: 8px var(--nx-card-padding)`, and items centered. It is exactly 56px with a title alone and with a 36px `icon-sm` action.
- Title: `--nx-typography-font-title`. Description: `muted-foreground` body.
- Content: padding `--nx-card-padding`, gap `--nx-card-gap`.
- Rows: `padding: 12px var(--nx-card-padding)` with a `border-default` divider.
- Footer: `container`, a `border-default` rule on top, padding `--nx-card-padding`, gap 8px, actions at the end and meta at the start.

- [ ] **Step 1: Port every story** from Sodium's `Card.stories.tsx`, swapping `FrameGeometry` for Carbon's:
  - `HeaderHeightIsExact`: 56px with a title alone, and 56px with an action.
  - `PanelHeaderUsesSurface`.
  - `NoShadow`.
  - `ActionsWrapAt480`: at a 480px container, header actions move under the title, and nothing overflows.
  - `FlushBodyKeepsEmptyStateReadable`: `padding="none"` with an empty-state line.
  - `LongTitleWraps`: a long title wraps and the header grows; nothing is cut off.

  Keep `NamedRegion` and `DefaultSemantics`. A static Card has no tab stop and no pointer cursor.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/carbon test components/card`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Sodium's file with Carbon's classes. Add a `GAPS.md` "Card" section covering the header height, panel header and footer fills, row padding and footer padding.
- [ ] **Step 4: Run the stories and confirm they pass.** Run: `pnpm -F ./systems/carbon test components/card && pnpm lint`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/carbon/components/card systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon Card"
```

---

### Task 11: Dialog

**Files:**
- Create: `systems/carbon/components/dialog/{dialog.tsx,overlay-layout.ts,close-icon.tsx,Dialog.stories.tsx}`
- Modify: `systems/carbon/GAPS.md`, and `systems/carbon/scope/Scope.stories.tsx` for any Dialog stories deferred from Task 6

**Interfaces:**
- Consumes: `Button` (Task 7), `usePortalContainer` (Task 6)
- Produces: the named exports of `systems/sodium/components/dialog/dialog.tsx`, with `size: 'sm' | 'default' | 'lg'` capped at `--nx-overlay-width-*`.

**Look (binding):**
- Panel: `container` fill, a 1px `border-default` edge, `--nx-radius-overlay` and `--nx-shadow-overlay`, with no blur.
- Size: `width: min(var(--nx-overlay-width-*), 100% - 2 * var(--nx-overlay-gutter))` and `max-height: var(--nx-overlay-max-height)`.
- Header, body and footer pad at `--nx-overlay-padding`. The title (`--nx-typography-font-title`) and the close control sit on one row, and the description sits below. The body scrolls while the header and footer stay. The footer has a `border-default` rule on top.
- The content is `nx:@container`. Below a 480px container width, footer actions stack at full width in reading order. Verify the container-query variant syntax against the installed Tailwind 4.3.
- Close: an `icon-sm` ghost Button with `hit-area`.
- Motion: the panel enters and exits with opacity and `translateY(var(--nx-motion-distance-overlay))` over `--nx-motion-duration-overlay` with `--nx-motion-ease-standard`. The scrim fades over the same duration.
- Keep Sodium's `dialog-presence` and `scrim-presence` behavior: a scrim survives a handoff, a nested dialog dims its parent, and a nested stack closes in one action.

- [ ] **Step 1: Port every story** from Sodium's `Dialog.stories.tsx`. Keep `DarkOpenAccessibility` (assert `--nx-color-background` resolves to the dark value in `styles/tokens.css`), `FocusTrapAndReturn`, `KeyboardInteraction`, `NestedOverlayStacking`, `DialogHandoffKeepsScrim` and `NestedStackClosesTogether`. Replace `PanelGeometry` and `FadeWithoutScale` with:
  - `PanelGeometry`: 560px default width, 20px padding, 8px radius and the recipe shadow.
  - `FitsSideGutters`: at a 390px viewport, the panel is 358px wide.
  - `HeightCap`: a long body scrolls inside `calc(100svh - 64px)`.
  - `EntersWithShortTranslate`: the first frame's transform is at most 4px.
  - `FooterStacksUnder480`.
  - `CloseOnTitleRow`.
  - `EscapeDoesNotSubmit`: Escape closes and the form's submit handler is not called.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/carbon test components/dialog`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Sodium's three files with Carbon's classes. Add a `GAPS.md` "Dialog" section covering the title type, close size, scrim, motion values and nested-dialog dimming.
- [ ] **Step 4: Run the stories and confirm they pass.** Run: `pnpm -F ./systems/carbon test && pnpm vitest run --project=unit systems/carbon && pnpm lint`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/carbon/components/dialog systems/carbon/scope/Scope.stories.tsx systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon Dialog"
```

---

### Task 12: Lab gallery, layout check, forced-colors focus and rendered classes

**Files:**
- Copy: `systems/sodium/lab/{index.html,main.tsx,lab.css,vite.config.ts,check-layout.mjs}` → `systems/carbon/lab/` (Vite `server.port: 5175`)
- Create: `systems/carbon/lab/gallery.tsx`
- Modify: `systems/carbon/GAPS.md`

**Interfaces:**
- Consumes: every component (Tasks 7–11), `SystemScope` (Task 6), `chosenBrand` (Task 2)
- Produces:
  - `main.tsx` reads `?mode=` (`dark` by default) and `?text=` (`100` or `200`). Task 13 adds `?view=screen`, as Sodium's `main.tsx` does.
  - `check-layout.mjs` runs through Task 1's `layout` script and exits 0 or 1.

- [ ] **Step 1: Build the gallery**

Port Sodium's `gallery.tsx` and show every Carbon component in two scopes, dark first and light second, at `chosenBrand`:
- every Button variant × size, plus icon sizes, disabled, pending, long labels, and start and end icons
- every Input variant × size, with read-only, invalid with a linked error, and disabled
- InputGroup with an identifier prefix and Copy
- Card frame and panel with rows
- Dialog triggers named `Open <size> dialog`

The lab passes `@nxds/no-component-appearance-overrides`.

- [ ] **Step 2: Extend the layout check**

In `check-layout.mjs`:
- **Viewports:** 320×640, 390×844, 768×1024, 1280×800 and 1440×900, each at 100% and 200% text. That is 10 runs. Keep the page-scroll, overflow, 96px field floor and dialog-height rules.
- **No clipping:** remove Sodium's ellipsis exemption, so truncated text fails like any other overflow.
- **No silent pass:** each run counts the elements it measured and the dialogs it opened. It prints them on its `PASS` line, as `PASS 390x844 at 100% text (412 elements, 6 dialogs)`, and fails when either count is zero.
- **Rendered classes:** on each run's first load, collect every `nx:` class on every element and every selector in `document.styleSheets`. Fail on any class with no rule, except the markers `nx:group`, `nx:group/*`, `nx:peer` and `nx:peer/*`. Print the count. This catches a class assembled at runtime, which the source scan in Task 5 cannot see.
- **Forced colors**, once at 1280×800 and 100% text, for each mode:
  - Call `page.emulateMedia({ forcedColors: 'active' })`.
  - Press Tab through the gallery. For each focused element, read its kind: `data-slot`, plus `data-variant` when it has one, or `input-group` when the focus sits inside an InputGroup shell.
  - Assert `outlineStyle` is `solid`, `outlineWidth` is `2px` and `outlineOffset` is `2px`. For an input inside an InputGroup, read the shell instead.
  - Assert every Button variant, every Input variant, `input-group`, an InputGroup button and the Dialog close (after opening a dialog) were each seen at least once.
  - Fail with the missing kinds. Print the kinds checked.
- Don't catch a file-read or page error and carry on: any error fails the run. Update the header comment to say what the check covers.

- [ ] **Step 3: Run the layout check**

Run: `pnpm -F ./systems/carbon layout`
Expected: exit 0, after printing:
- 10 `PASS <w>x<h> at <t>% text (<n> elements, <m> dialogs)` lines
- a rendered-classes count
- 2 `PASS forced colors <mode> (<k> kinds)` lines

- [ ] **Step 4: Record**

Add a `GAPS.md` "Lab" section covering the widths, why 1280 stays, the forced-colors method and the focus kinds it covers.

- [ ] **Step 5: Commit**

```bash
git add systems/carbon/lab systems/carbon/GAPS.md
git commit -m "feat(carbon): add Carbon lab, layout check and forced-colors focus check"
```

---

### Task 13: Proving screen and flow

**Files:**
- Create: `systems/carbon/lab/runs.ts` (fixture), `systems/carbon/lab/screen.tsx`, `systems/carbon/lab/Screen.stories.tsx`. This was decided by the user on 13 December 2026: it follows Sodium's `lab/screen.tsx` on `main`, as Current's does.
- Modify:
  - `systems/carbon/lab/main.tsx` renders `view === 'screen' ? <Screen /> : <Gallery />` from `?view=`, exactly as Sodium's does. It drops Task 12's `?screen=` parameter and keeps `?mode=` and `?text=`.
  - `systems/carbon/lab/gallery.tsx` gets a "Screen" link in its header, as Sodium's has.
  - `systems/carbon/lab/check-layout.mjs` loads the screen at `?view=screen`. It runs the screen in both modes at every width and text size: open the first run's dialog, check it, and press Escape. Below 768px it also opens the navigation trigger and checks it. Each screen run prints its element and dialog counts, and fails at zero.
  - `systems/carbon/GAPS.md`.

**Interfaces:**
- Consumes: Button, Input, Card, Dialog, `SystemScope`
- Produces:
  - `type RunState = 'passed' | 'running' | 'failed'`
  - `type Run = { id: string; label: string; state: RunState; elapsed: string }`
  - `fixtureRuns: readonly Run[]`: six runs with mono identifiers such as `run-8f3a2c`, all three states, and one long label. The same data serves every mode and width.
  - `RunsScreen({ runs, onSaveLabel }: { runs: readonly Run[]; onSaveLabel: (id: string, label: string) => Promise<void> })`: the content component the stories render, in `lab/screen.tsx`
  - `Screen()` in the same file: the lab page. A "Screen options" group with light/dark and larger-text toggles sits around one `SystemScope`, using the fixture and the lab's fake save, which resolves after 600ms. It follows Sodium's `Screen()`. `?mode=` and `?text=` set its starting options for the layout check.

**The flow (binding).** Project diagnostics → filter a run list → open a run → edit its label in a Dialog → submit → show the saved result in the same row.
- **Shell:** the page title "Project diagnostics" uses the heading type. At 768px and above, a navigation rail. Below 768px (`nx:md:`), a Button named "Navigation" with `aria-expanded` and `aria-controls` replaces the rail.
- **Filter:** a labelled Input, "Filter runs", that matches identifier or label. With no runs: "No runs yet." With no matches: `No runs match "<text>".` plus a "Clear filter" Button.
- **Rows:** each row is the recipe's run-summary strip, inside a frame Card:
  - the identifier in mono at the start
  - the state label with an icon on its status wash (success, warning or danger)
  - the label
  - the elapsed time at the end
  - an "Open" Button with an accessible name that includes the identifier

  Rules separate the parts.
- **Dialog:** title "Edit run label", with a description naming the identifier. It holds a labelled Input, "Label", with its hint below. The footer has Cancel (secondary) and Save (default). Submitting the form saves.
- **Validation:** an empty label shows "Enter a label.", linked with `aria-describedby`, and sets `aria-invalid`.
- **Pending:** Save shows `loading`. A visible `role="status"` line reads "Saving label…". Escape, the outside pointer and Cancel do nothing, and Cancel is disabled.
- **Success:** the Dialog closes, focus returns to the row's Open Button, the row shows the new label, and a `role="status"` region outside the Dialog says `Saved "<label>" for <id>.`.
- **Error:** the Dialog stays open with the typed value kept. A `role="alert"` reads "The label wasn't saved. Try again." Save works again.
- **Unsaved edits:** Escape, Close or Cancel with a changed value shows an inline "Discard your changes?" with "Keep editing" and "Discard" Buttons, and the Dialog stays open. "Keep editing" keeps the value. "Discard" closes and leaves the row unchanged.

- [ ] **Step 1: Write the failing stories**

`Screen.stories.tsx` uses a `deferred()` helper, so each story decides when the save settles. Every story first asserts the number of rows it expects, so a screen that renders nothing fails.
- `NoRuns`
- `NoFilterMatches`: type `zzz`, see the message, then Clear filter brings back six rows.
- `EditWithPointer`: filter, click Open, clear the label and type a new one, click Save. Check `aria-busy` and "Saving label…", then resolve. The Dialog is gone, the row shows the label, the status says `Saved…`, and focus is on that row's Open.
- `EditWithKeyboard`: the same flow with Tab, Enter and typing only. Submit with Enter in the field.
- `EmptyLabelNamesCorrection`
- `ServerErrorKeepsInput`: reject, see the alert, check the value is kept, then retry and resolve. The row is updated once.
- `EscapeWhilePendingKeepsDialog`
- `DiscardNeedsDecision`
- `NarrowNavigation`: `page.viewport(390, 844)` from `vitest/browser`. The trigger shows, the rail does not, and the trigger toggles `aria-expanded`. Restore the viewport after.
- `LightMode`: `globals: { mode: 'light' }`, the axe scan, and one full save.

- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm -F ./systems/carbon test lab`. Expected: FAIL, missing `./screen`.
- [ ] **Step 3: Implement `runs.ts`, `screen.tsx` and the lab wiring.** Extract multi-line handlers into named functions (`@nxds/no-multi-statement-jsx-handler`). Use Radix's `onEscapeKeyDown` and `onInteractOutside` with `preventDefault` for the pending and unsaved cases, checked against the installed `@radix-ui/react-dialog`. Use only tokens and component props for the look. The strip's status washes use the status tokens in plain elements, never by restyling a component.
- [ ] **Step 4: Run the stories and the layout check.** Run: `pnpm -F ./systems/carbon test lab && pnpm -F ./systems/carbon layout && pnpm lint && pnpm -F ./systems/carbon typecheck`. Expected: PASS, and the layout check also prints passing lines for the screen at every width and text size in both modes.
- [ ] **Step 5: Record and commit.** Add a `GAPS.md` "Proving flow" section covering:
  - the fixture
  - the pending text status, which shows whatever the motion preference (one appearance)
  - the discard prompt
  - focus after success and after an error
  - the navigation trigger
  - why it is a test fixture and not a product screen

```bash
git add systems/carbon/lab systems/carbon/GAPS.md
git commit -m "feat(carbon): add the proving flow screen and its interaction stories"
```

---

### Tasks 14–17: Design-polish rounds (added 13 December 2026 at the user's request)

The user asked for four polish rounds using Emil Kowalski's design-engineering skills, relayed by the Main session. They run after the proving flow (Task 13), so they also cover the proving screen, and before the full gate (Task 18), so `GAPS.md` and the final review cover them. `emil-design-eng` is the overall lens in every round.

**Skills.** Each skill is read directly from `~/.claude/skills/<name>/SKILL.md`, plus its `references/` folder where one exists.

| Round | Task | Skills |
| --- | --- | --- |
| 1. Foundation: layout, type, color, depth | 14 | `emil-design-foundations`, `emil-typography`, `emil-color`, `emil-surfaces` |
| 2. Building the interface: components, forms, motion, design system | 15 | `emil-component-design`, `emil-forms-and-inputs`, `emil-interaction-details`, `emil-animate`, `emil-choreograph`, `emil-find-animation-opportunities`, `emil-remove-animations`, `emil-improve-animations`, `emil-review-animations`, `emil-design-system-review`, `emil-kitchen-sink` (judge the existing lab gallery with it; no second page) |
| 3. Refining and reviewing: fast, accessible, phone, pre-ship | 16 | `emil-performance`, `emil-fix-layout-shift`, `emil-touch-and-accessibility`, `emil-mobile-native`, `emil-break-ui`, `emil-interrupt-ui`, `emil-ui-polish`, `emil-ui-review`, `emil-prep-for-prod` (lanes: accessibility, performance, mobile, forms, states, motion, theming, content; no marketing or SEO) |
| 4. Cleaning up after the agent | 17 | `emil-unslop-design`, `emil-unslop-writing` (story copy, lab copy, `GAPS.md`, comments) |

Skipped on purpose, because they don't apply to a web component system: `emil-animate-expo`, `emil-gestures`, `emil-apple-design`, `emil-ask-sonner`, `emil-ask-lapse`, `emil-ask-emil`, `emil-design-system-setup`, `emil-prototype`, `emil-get-creative`, `emil-product-thinking`, `emil-pick-ui-library`, `emil-build-a-tool`, `emil-borrow-a-brain`, `emil-package-my-work`, `emil-writing-skills` and `emil-learn-taste`. The three vocabulary glossaries are reference only.

**Precedence (binding).** The skills are guidance. These win:
1. **Project rules win over any skill advice.**
   - `no-environment-branching.md` applies: no `prefers-reduced-motion`, no hand-written hover or pointer media queries, and no `forced-colors` or `@supports` queries. Reduced motion stays the explicit preference in the scope. Tailwind's plain `hover:` variant already guards sticky hover on touch.
   - `testing.md` applies: stories are tests, and there are no snapshots.
   - `component-owned-styling.md` and `pilot-scope.md` apply as before.
2. **The recipe wins on any value it states.** Skills fill what the recipe leaves open and fix real defects: accessibility, broken or missing states, layout shift, overflow and interruptible motion. Every change that leaves the recipe or fills a gap gets a `GAPS.md` entry that names the skill as the reason.
3. **Color.** The brand color stays exact. The contrast floors stay: APCA tiers, 3:1 edges and WCAG 4.5:1 text. `pnpm -F ./systems/carbon check` still passes for every listed brand.
4. **Phone.** Code-level fixes only (`emil-mobile-native`). No real-device checks; those stay open.
5. **Licensing.** The skills are paid, licensed content, and this repo is public. Never copy skill text into the repo: not into code, comments, stories or `GAPS.md`. Cite a skill by name only.

**Each round is one task:**

**Files:** whatever the surviving findings touch, inside `systems/carbon/` only (`styles/`, `components/`, `scope/`, `lab/`, `color/rules.ts` when a color finding survives, `values.ts` only to fill a gap the recipe leaves open, and `GAPS.md`). The engine and shared root files are never edited.

- [ ] **Step 1: Audit, read-only.** Read the round's skills and `emil-design-eng`. Then audit Carbon's components, styles, stories, lab, proving screen and `GAPS.md` against them, without editing anything. Write the findings to the round's audit file in the plan workspace (`.superpowers/sdd/2026-12-12-carbon-separate-system/polish-<round>-audit.md`, never in the repo). Each finding gets an id, the skill, the file and line, what is wrong, and the proposed fix.
- [ ] **Step 2: Triage.** For each finding, rule **fix** or **reject**, and name the precedence rule that rejects it. Record each ruling in the audit file. A finding that duplicates something an earlier task already settled is rejected, citing that task.
- [ ] **Step 3: Fix what survives, with proof.** Write a failing story or check first for each fix that changes behavior or appearance, then make it pass. Add a `GAPS.md` entry for each departure from the recipe or each filled gap, naming the skill. Add a row to the summary's invented table where the change invents a value or part.
- [ ] **Step 4: Run the checks.** Run each of these:
  - `pnpm -F ./systems/carbon check`
  - `pnpm vitest run --project=unit systems/carbon`
  - `pnpm -F ./systems/carbon test`
  - `pnpm -F ./systems/carbon layout`
  - `pnpm lint`
  - `pnpm -F ./systems/carbon typecheck`
  - `node scripts/check-systems.mjs`

  All must pass.
- [ ] **Step 5: Record and commit.**
  - Add a line to `GAPS.md`'s "Design polish" section, which the first round creates: the round, the skills, and how many findings it produced, fixed and rejected, with the rule behind each rejection group.
  - Commit with the message `refactor(carbon): design polish round <N> — <theme>`.

**Review.** The usual task review applies. The reviewer also gets the audit file and checks three things: every rejection names a precedence rule, every fix has its proof, and no skill text entered the repo.

---

### Task 18: Full gate, `GAPS.md` summary and separation

**Files:**
- Modify: `systems/carbon/GAPS.md` (finish the summary and the open items)
- No shared root file or shared doc changes. `scripts/systems.mjs` already wires Carbon into every root command.

- [ ] **Step 1: Confirm the branch touches nothing shared**

Run: `git diff --stat main -- . ':(exclude)systems/carbon' ':(exclude)pnpm-lock.yaml' ':(exclude)docs/superpowers/plans/2026-12-12-carbon-separate-system.md' ':(exclude)recipes/CARBON.md'`
Expected: no output. Anything listed is reverted, or raised with the Main session if Carbon truly needs it.

- [ ] **Step 2: Run the full gate**

Run: `pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm format:check`
Expected:
- Every command exits 0.
- `node scripts/check-systems.mjs` (inside `test:unit`) reports Carbon's 9 scripts and identical engine files.
- Carbon's `check` prints four brand lines `light ok, dark ok, states ok (<n> state pairs)` and its `checked …` line.
- `pnpm test` includes Carbon's stories, its 10 layout runs plus the screen runs and the 2 forced-colors runs.

- [ ] **Step 3: Confirm separation**

Run:

```bash
rg -n "from '(@nxds|[./]*(packages|apps)/|[./]*(lime|sodium)/)" systems/carbon
rg -il "carbon|sodium|lime" systems/carbon/{styles,components,scope,lib,lab}
rg -n "@keyframes|@utility|--nx-[a-z-]*carbon" systems/carbon/styles | rg -i carbon
diff -r systems/sodium/color/engine systems/carbon/color/engine
```

Expected: no output from any of them.

- [ ] **Step 4: Finish `GAPS.md`**
  - Confirm the generated "Colors that differ from the recipe" block is fresh: `pnpm -F ./systems/carbon check`.
  - Complete "Parts and values the agent invented": every gap value, token, part, state and size, one row each, pointing to its detailed entry.
  - Complete "Recipe items not met or open":
    - the visual comparison of the five components rendered together against the reference lock (Sourcegraph style record, Braintrust and Plane screens), open and needing a person
    - the real-phone check of focused fields, open
    - any recipe requirement not met, by name
  - Keep the summary to one screen: about 60 lines, with longer explanations moved to the detailed entries.
  - Check that every task's section exists, and that every name not in the nxds registry is listed under "Token names".

- [ ] **Step 5: Commit**

```bash
git add systems/carbon/GAPS.md
git commit -m "docs(carbon): finish Carbon's gap summary and open items"
```

---

### Task 19: Pull request (only when the user asks)

**Files:** none. This task follows `.claude/rules/github.md`.

- [ ] **Step 1: Rebase onto `main` and rerun the gate**

Run: `git fetch origin && git rebase origin/main && pnpm install && pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm format:check`
Expected: all exit 0. If `pnpm-lock.yaml` conflicts, take `main`'s and run `pnpm install` again.

- [ ] **Step 2: Push and open the pull request**

Run `git push -u origin claude/carbon-system-a76314`, then `gh pr create --base main` with:
- the title `feat(carbon): add Carbon as a separate design system`
- the body template from `.claude/rules/github.md`: a Summary, the GitHub Issue section if one exists, and a Test Plan listing the gate, `pnpm -F ./systems/carbon check` and `layout`, and the two open items
- the attribution line

- [ ] **Step 3: Post the review**

Run the review flow and post it from the bot account (`GH_TOKEN=$(gh auth token --user nexuslabs-ai-bot)`), as `.claude/rules/github.md` says. Merging is one system at a time, and is left to the user and the Main session.
