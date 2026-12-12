# Sodium as a Separate Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Sodium as a self-contained design system in `systems/sodium/`, the way Lime was rebuilt in `systems/lime/`, with colors generated from one brand color picked from a fixed list and text always readable. Then return the shared packages to plain nxds.

**Architecture:** Sodium's folder holds everything it needs: its own color engine copy, rule table, generator, components (behavior, anatomy and look in one file each), scope and preferences, fonts, Storybook and lab. It imports nothing from `packages/*`, `apps/*` or another system. Folder layout and file names match `systems/lime/` exactly, so the two can be compared file by file later. Behavior and anatomy come from Lime's reviewed component files. The look comes from Sodium's spec and today's Sodium recipes, rewritten so each state is written once. The last task removes the look machinery from the shared packages (option A), deletes `apps/identity-lab` and the Pipeline settings pattern, and restores the five shared components to their nxds versions from commit `06a8697d`.

**Tech Stack:** React 19, Tailwind CSS 4.3 (`nx:` prefix), Radix Dialog and Slot, class-variance-authority, tailwind-merge, culori 4, apca-w3, Storybook 10 with Vitest 4 browser tests (Playwright), Vite 7, pnpm workspaces.

**Spec:** `docs/superpowers/specs/2026-12-11-lime-first-separate-design-systems-design.md` (sections 3, 5, 9 and 11). Worked example: `docs/superpowers/plans/2026-12-11-lime-separate-system.md`, `systems/lime/` and `systems/lime/GAPS.md`. Sodium's own spec: `recipes/SODIUM.md` (moved in Task 1).

## Global Constraints

- Work on branch `sodium-separate-system` in the worktree `.claude/worktrees/sodium-separate-system`, cut from `lime-separate-system`. Never touch `main`. Don't push. Stage only the files each task names. Never `git add -A`.
- Nothing under `systems/sodium/` imports from `packages/*`, `apps/*` or `systems/lime/`. Copy a file instead. Repo tooling stays shared: root ESLint config, `@nxds/eslint-plugin`, root `vitest.config.ts`, `tsconfig.base.json`, pnpm settings.
- Folder layout and file names match `systems/lime/`. Where a Sodium file does the same job as a Lime file, it has the same path under `systems/sodium/`.
- No system name in any token, class, utility, keyframe, brand or story identifier. CSS variables use `--nx-`. Tailwind classes use `nx:`. The words "sodium" and "lime" do not appear in `styles/`, `components/`, `scope/`, `lib/` or `lab/`.
- Color variables are `--nx-color-<role>-<part>-<state>`. The names table in Task 2 is binding. Non-color names reuse the name Lime's `values.ts` gives the same role. Otherwise they take an nxds family prefix and a descriptive suffix. Each name that is not an existing nxds name goes in `GAPS.md`.
- Text floors (APCA Lc): body 75, ui 60, incidental 45. A tier is never lowered to make a pair pass.
- Control-identifying edges and focus outlines reach a WCAG ratio of 3:1 against the surface next to them. Decorative borders, dividers, Card borders, halos and filled buttons against the page are not checked.
- The picked brand color never moves: the light-mode `primary-background` equals the brand exactly. Colors derived from the brand may move, and so may fixed grays and status colors.
- Exact reference colors are not a goal. The fixer fixes Sodium's 12 Phase 5 misses (`docs/phase-5/CONTRAST.md`) and its resting field edge (1.275:1 light, 1.201:1 dark).
- When every stop or state of a control would be moved to the same floor, write the rule so its starting colors already pass instead. Lime's dark error fills are the example (`systems/lime/GAPS.md`, "Dark error fills").
- Don't add a check that keeps rest, hover and press visibly apart. Lime's review suggested one and it was not approved.
- Write every class name out whole in source, so Tailwind sees it. Never build a class from pieces (`` `nx:[--x:var(--nx-color-${family}-y)]` ``). Interpolating a whole literal class string held in a constant is fine. Keep class strings and class maps in variables named `…Classes`, so ESLint lints them.
- No hard-coded colors in components or style blocks. Plain white or black sheen is the one exception.
- No `data-force-*` attributes or selectors anywhere in Sodium. Component files carry no state guards such as `:not(:disabled,…)`. Each state is written once, in a style block under `styles/`.
- Variants: only what Sodium's spec defines. Button: `default`, `secondary`, `ghost`, `destructive`. Input: bordered only, plus the spec's technical `mono` text. Card: `frame`, `panel`. Dialog sizes `sm`, `default`, `lg`. Outline, link, error and dashed Buttons go. Input's borderless and ghost go. Parts the spec doesn't define stay, and are listed in `GAPS.md`.
- No environment branching. `prefers-color-scheme` is the only allowed query. Reduced motion is an explicit preference. Only Baseline widely available CSS: use `color-mix()`, not relative color syntax. The `@property` registration for the button light is allowed (`.claude/rules/pilot-scope.md`).
- Dialog height uses `calc(100svh - 64px)`, not the spec's `dvh`. Record the difference in `GAPS.md`.
- Stories are the component tests. No snapshot tests. Scripts get no tests of their own.
- Pre-production: no shims, no backward compatibility, delete instead of deprecate.
- The docs MCP server is unavailable. Verify library APIs against installed code.
- `.claude/` files may be blocked for this session. If an edit to one is refused, write the proposed change to `/Users/temp/Library/Application Support/Claude/side-session-notes/local_eabe4e72-1588-420a-a68d-5f23e7e314e7/sodium-rule-file-proposal.md` and carry on.
- Every gap the agent fills goes into `systems/sodium/GAPS.md`, one entry per gap: what was missing, what was chosen, and why. Use Lime's headings and entry style.

## Review Focus

1. **A dark brand color in dark mode.** The spec puts brand-colored text (`#ffd400`) on a dark brand tint. Navy text on a navy tint is unreadable, so the dark-mode label must be a derived rule the fixer can move, not the locked brand. → Task 3, `dark labels stay readable for every brand`.
2. **Text under the button light.** The white light under a primary or secondary label lowers contrast for a white label (navy, blue, violet). → Task 3, `every lit label pair lists its light layer`.
3. **The dark destructive label and dark descriptions** are Phase 5's misses (Lc 42.77–46.00 against 60, and 67.25–67.99 against 75). → Task 3, `lists the Phase 5 misses as pairs`, then `passes every pair for every listed brand color`.
4. **A component that references a token the generator never emits** renders transparent, with no error. → Task 4, `every referenced variable is declared`.
5. **A dialog opened in dark mode portals to `document.body`.** Its content must still get the dark tokens and the preferences, including on `::before` and `::after`. → Task 5, `PortalContainerCopiesScope` and the `::before` assertions; Task 10, `DarkOpenAccessibility`.

---

### Task 1: Sodium workspace package, color engine copy and pinned spec

**Files:**
- Create: `systems/sodium/package.json`, `systems/sodium/tsconfig.json`, `systems/sodium/spec.test.ts`
- Copy: every file in `systems/lime/color/engine/` → `systems/sodium/color/engine/` (`shades.ts`, `ramp.ts`, `oklch-format.ts`, `perceptual-grid.ts`, `perceptual-grid.json`, `measure.ts`, `types.ts`, `fix.ts`, `rules.ts`, `engine.test.ts`, `fix.test.ts`, `rules.test.ts`)
- Move: `recipes/SODIUM.md` → `systems/sodium/spec/SODIUM.md`; `recipes/sources/sodium/` → `systems/sodium/spec/sources/`
- Modify: `pnpm-workspace.yaml` (add `systems/sodium`), `vitest.config.ts` (unit `include` adds `systems/sodium/**/*.test.ts`), `.prettierignore` (add `systems/sodium/spec/` and `systems/sodium/styles/tokens.css`), root `package.json` (`typecheck` adds `pnpm --filter @nexus-next/sodium typecheck`; `lint` adds `systems/sodium`; `format` and `format:check` add `systems/sodium`; `lint-staged` glob adds `systems/sodium`), `eslint.config.js` (see Step 3)
- Modify so the old Sodium keeps building until Task 12: `packages/core/scripts/generate-sodium.mjs`, `packages/core/src/looks/sodium/ledger.test.ts`, `packages/react/src/looks/coverage.test.ts` (each spec path now points at `systems/sodium/spec/`)

**Interfaces:**
- The copy carries Lime's review fixes: `readable` returns the resolved color, `fixed` values are validated, rule cycles throw, label polarity is chosen by feasibility, and moved colors stay in sRGB.
- Produces: the same engine exports as `systems/lime/color/engine/`: `SHADES`, `type Shade`, `seedOklch`, `formatOklch`, `rampFromSeed`, `apcaLc`, `wcagRatio`, `compositeOver`, `toRgb`, `type Mode`, `type Tier`, `TIER_FLOORS`, `EDGE_RATIO`, `type TokenMap`, `type Pair`, `measure`, `passes`, `FixError`, `fixColors`, `type Rule`, `type RuleTable`, `evaluateRules`, `lockedTokens`.

- [ ] **Step 1: Write the failing spec pin test**

`systems/sodium/spec.test.ts` follows `systems/lime/spec.test.ts`:

```ts
/** sha256 of the reviewed `spec/SODIUM.md`. A spec change needs a new review first. */
const SPEC_SHA256 =
  '2824b741ee8ee39f48a067a499e23687968a0969bd76f0cecd98a0b438c23e2e';

it('SODIUM.md keeps its reviewed bytes', () => {
  expect(hashOf(new URL('./spec/SODIUM.md', import.meta.url))).toBe(SPEC_SHA256);
});
it.each(manifestEntries)('%s keeps the bytes its manifest records', (path, hash) => {
  expect(hashOf(new URL(path, sourcesUrl))).toBe(hash);
});
```

`manifestEntries` lists every snapshot and hash in `spec/sources/manifest.json`. Read that file first and match its actual shape. Drop Lime's font-manifest test if Sodium's manifest has no font pointer.

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm vitest run --project=unit systems/sodium/spec.test.ts`
Expected: FAIL, `spec/SODIUM.md` not found (or the file is not in the unit project yet).

- [ ] **Step 3: Create the package, copy the engine and move the spec**
  - **`package.json`:** copy `systems/lime/package.json`. Name `@nexus-next/sodium`. Keep the same dependency ranges. Keep only the `typecheck` script for now; Tasks 5 and 11 add the others.
  - **`tsconfig.json`:** copy Lime's.
  - **Engine:** copy each file byte for byte. In the three test files, change only test titles that name Lime (`'Lime color engine'` → `'color engine'`), so no Sodium identifier names another system.
  - **Spec:** `git mv` the spec and its sources. Update the path constants in the three shared files listed above.
  - **`eslint.config.js`:** replace each Lime-only glob and block with a per-system list, `const systems = ['lime', 'sodium']`, so both systems get the same component, scope, JSDoc and lab rules. The Tailwind-class block stays Lime-only here: Task 4 adds Sodium's once `systems/sodium/styles/index.css` exists. Extend the systems boundary block: a file in `systems/<a>/` may not import from `systems/<b>/`. Use one `no-restricted-imports` pattern per system with a regex such as `(?:^|/)lime/` for files under `systems/sodium/**`, and the reverse.
  - Add a lint fixture check: in a scratch file under `systems/sodium/`, `import '../lime/brand.config.ts'` must fail `pnpm lint`. Delete the scratch file after.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm install && pnpm vitest run --project=unit systems/sodium && pnpm sodium:check && pnpm lint && pnpm typecheck`
Expected: the spec pin and the copied engine tests PASS. The old `sodium:check` still exits 0 with the moved spec. Lint and typecheck exit 0.

- [ ] **Step 5: Commit**

```bash
git add systems/sodium/package.json systems/sodium/tsconfig.json systems/sodium/spec.test.ts systems/sodium/color/engine systems/sodium/spec \
  recipes/SODIUM.md recipes/sources/sodium pnpm-workspace.yaml pnpm-lock.yaml vitest.config.ts .prettierignore package.json eslint.config.js \
  packages/core/scripts/generate-sodium.mjs packages/core/src/looks/sodium/ledger.test.ts packages/react/src/looks/coverage.test.ts
git commit -m "feat(sodium): add Sodium workspace package with its own color engine"
```

---

### Task 2: Brand list and color rules

**Files:**
- Create: `systems/sodium/color/brands.ts`, `systems/sodium/color/rules.ts`, `systems/sodium/brand.config.ts`, `systems/sodium/GAPS.md`
- Test: `systems/sodium/color/rules.test.ts`

**Interfaces:**
- Consumes: `Rule`, `RuleTable`, `evaluateRules` (Task 1)
- Produces:
  - `brands: readonly { name: string; value: string }[]` (`as const`), `type BrandName`
  - `rules: RuleTable`, `type ColorToken = keyof typeof light`. The dark table is typed `Record<ColorToken, Rule>`, so it must set every token.
  - `chosenBrand: BrandName`

**Brand list (binding):** `yellow #ffd400` (the spec's own, first), `navy #1e3a8a`, `blue #2563eb`, `violet #7c3aed`. `chosenBrand = 'yellow'`. If a color fails Task 3's check, swap it for another that fits the design's constraints (one dark, one mid-tone, no red) and record the swap in `GAPS.md`.

**Color names (binding).** Each Appendix A source token the five components use maps to one token. Tokens marked **new** are not existing nxds names.

| Spec token | Token | Spec token | Token |
| --- | --- | --- | --- |
| `--page` | `background` | `--primary-bg` | `primary-background` (light: `{ brand: true }`) |
| `--panel` | `container` and `popover` (same rule) | `--primary-hover` | `primary-background-hover` |
| `--well` | `disabled` | `--primary-pressed` | `primary-background-active` |
| `--hover` | `background-hover` | `--primary-text` | `primary-foreground` |
| `--pressed` | `background-active` | `--primary-edge` | `primary-border` |
| `--scrim` | `overlay` | `--primary-edge-hover` | `primary-border-hover` **new** |
| `--text-1` | `foreground` | `--primary-light`, `-hover` | `primary-light`, `primary-light-hover` **new** |
| `--text-2` | `muted-foreground` | `--primary-ring` | `primary-ring` **new** |
| `--text-3` | `muted-foreground-subtle` | `--secondary-bg`, `-hover`, `-pressed` | `secondary-background`, `-hover`, `-active` |
| `--text-disabled` | `disabled-foreground` | `--secondary-edge`, `-edge-hover` | `secondary-border`, `secondary-border-hover` **new** |
| `--line` | `border-default` | `--secondary-light`, `-hover` | `secondary-light`, `secondary-light-hover` **new** |
| `--line-faint` | `border-hairline` | `--secondary-ring` | `secondary-ring` **new** |
| `--field-bg` | `control-background` | `--fail` | `error-border` |
| `--field-hover` | `control-background-hover` | `--fail-text` | `error-subtle-foreground` |
| `--field-focus-bg` | `control-background-focus` **new** | `--fail-tint` | `error-subtle` |
| `--field-edge` | `control-border` **new** | `--field-ring-hover` | `control-ring-hover` **new** |
| `--field-edge-hover` | `control-border-hover` **new** | `--field-ring-focus` | `control-ring-focus` **new** |
| `--field-focus-edge` | `control-border-focus` **new** | `--field-ring-fail` | `error-ring` **new** |
| `--focus` | `focus-default` | | |

Source tokens the five components never use are dropped (selected, check, accent, data, ok, warn, caret, dot, mark, scrollbar). List every dropped token in `GAPS.md`, as Lime's "Dropped tokens" section does. Before dropping one, grep today's Sodium recipes for it.

**Rule guidance (binding where stated):**
- Only light `primary-background` is `{ brand: true }`. Everywhere else the spec uses `#ffd400` (dark `primary-foreground`, `primary-border`, `primary-border-hover`, dark `focus-default`), use a derived rule that reproduces `#ffd400` for yellow but is not locked, so the fixer can move it for a dark brand.
- The light label is `{ readable: ['#161512', '#ffffff'], on: 'primary-background' }`.
- Write each brand-derived color as a rule relative to the brand: the dark tint `#3a3107` as a mix of the brand with the dark page, the light ring `#fff9df` as a mix toward white, the light focus `#7a5d00` as a mix toward black, and the dark light `rgb(255 212 0 / 0.22)` as `{ alpha: 0.22, of: 'brand' }`.
- Grays and status colors are `fixed` rules with Appendix A's values. The brand does not tint them, because the spec says nothing about tinting.
- The white light and ring values in light mode (`rgb(255 255 255 / …)`) stay fixed white sheen.

- [ ] **Step 1: Write the failing tests**

```ts
const appendix = parseAppendix('../spec/SODIUM.md'); // same regex as systems/lime/values.test.ts
const SPEC_NAMES: Record<string, ColorToken[]> = { '--page': ['background'], '--panel': ['container', 'popover'], /* every row of the binding table */ };
/** Tokens whose rule deliberately leaves the spec value. Each has a GAPS.md entry. */
const DEVIATIONS = new Set<string>([]);

it('reproduces the spec for its own yellow before the fixer runs', () => {
  for (const mode of ['light', 'dark'] as const) {
    const map = evaluateRules('#ffd400', rules, mode);
    for (const [source, tokens] of Object.entries(SPEC_NAMES))
      for (const token of tokens) {
        if (DEVIATIONS.has(`${mode} ${token}`)) continue;
        expect(deltaE(map[token], resolve(appendix[mode], source)), `${mode} ${token}`).toBeLessThan(0.03);
      }
  }
});
it('evaluates for every listed brand in both modes', () => {
  for (const { value } of brands)
    for (const mode of ['light', 'dark'] as const) expect(() => evaluateRules(value, rules, mode)).not.toThrow();
});
it('locks only the light brand fill', () => {
  expect([...lockedTokens(rules, 'light')]).toEqual(['primary-background']);
  expect([...lockedTokens(rules, 'dark')]).toEqual([]);
});
it('lists the spec yellow first and no red', () => {
  expect(brands[0].value).toBe('#ffd400');
  for (const { value } of brands) expect(isRed(value)).toBe(false);
});
```

`deltaE` is culori's `differenceEuclidean('oklab')`. For a translucent spec value, also expect the same alpha. `resolve` follows a `var(--x)` alias in Appendix A to its value in the same mode. 0.03 matches Lime's "hard to tell apart" bar. `isRed` is true when OKLCH chroma is above 0.05 and hue lies within 345°–30°, wrapping through 0°.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/sodium/color/rules.test.ts`
Expected: FAIL, cannot resolve `./rules.ts`.

- [ ] **Step 3: Write `brands.ts`, `brand.config.ts` and `rules.ts`, and start `GAPS.md`**

Shape `rules.ts` like `systems/lime/color/rules.ts`: named helper rules first, then `light`, then `dark`. `GAPS.md` opens with Lime's preamble and gets "Pinned spec", "Brand list" and "Color rules" sections. "Color rules" has one table row per token with mode, rule, spec value, rule output for `#ffd400`, and ΔE, like Lime's. Each `DEVIATIONS` entry gets its own bullet with the reason.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/sodium/color && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add systems/sodium/color/brands.ts systems/sodium/color/rules.ts systems/sodium/color/rules.test.ts systems/sodium/brand.config.ts systems/sodium/GAPS.md
git commit -m "feat(sodium): add Sodium's brand list and color rules"
```

---

### Task 3: Pairs, fixed values and generator

**Files:**
- Create: `systems/sodium/color/pairs.ts`, `systems/sodium/color/palette.ts`, `systems/sodium/values.ts`, `systems/sodium/generate.mjs`, `systems/sodium/styles/tokens.css` (generated)
- Modify: root `package.json`: add `"sodium-system:generate": "node systems/sodium/generate.mjs"` and `"sodium-system:check": "node systems/sodium/generate.mjs --check"`. Task 12 renames them to `sodium:*` once the old generator is gone. `systems/sodium/GAPS.md`.
- Test: `systems/sodium/color/palette.test.ts`, `systems/sodium/values.test.ts`

**Interfaces:**
- Consumes: `rules`, `ColorToken`, `brands`, `chosenBrand` (Task 2); `fixColors`, `measure`, `passes`, `Pair`, `Mode` (Task 1)
- Produces:
  - `pairs: Record<Mode, readonly Pair[]>`, built from helpers typed on `ColorToken`, as in `systems/lime/color/pairs.ts`
  - `type Values = Record<`--nx-${string}`, string>`, `values: Record<Mode, Values>`
  - `generateMode(brand: string, mode: Mode): TokenMap`, `generatePalette(brand: string): Record<Mode, TokenMap>`
  - `tokensCss(palette: Record<Mode, TokenMap>, values: Record<Mode, Values>): string`, writing `[data-nx-scope] { … }` and `[data-nx-scope].dark { … }`, the dark block holding only values that differ
  - `palette.ts` and `generate.mjs` are Lime's files with Sodium's imports. Keep them otherwise identical.

**Pairs (binding).** `SURFACES = ['background', 'container', 'popover']`. Tiers follow `docs/phase-5/CONTRAST.md` and Lime's "Tiers" entry: Button labels ui, body text and descriptions body, metadata and placeholders incidental.
- Primary label: `primary-foreground` on `primary-background`, `-hover` and `-active`, ui. Rest and hover are measured twice: bare, and with the light that reaches the label's top (`primary-light` at rest, `primary-light-hover` on hover) as a layer. Held has no light. Work out how much of each light gradient covers the label's top line, as Lime's "Which sheen covers the label" entry does, and record it. If the full light token is stricter than what covers the label, use a layer token at the covered alpha and list it in `GAPS.md`.
- Secondary label: `foreground` on `secondary-background`, `-hover`, `-active`, ui, with `secondary-light` and `secondary-light-hover` layers the same way.
- Ghost label: `muted-foreground` on each surface, ui. `foreground` on each surface with `background-hover`, then `background-active`, as a layer, ui.
- Destructive label: `error-subtle-foreground` on `error-subtle`, then with `background-hover`, then `background-active`, as a layer, ui.
- Text on surfaces: `foreground` (body), `muted-foreground` (body: descriptions), `muted-foreground-subtle` (incidental: metadata), `error-subtle-foreground` (body: error messages), each on every surface.
- Field: `foreground` on `control-background`, `-hover` and `-focus`, body. Placeholder and InputGroup addon text, `muted-foreground-subtle` on `control-background`, ui (Lime's "InputGroup addon text" entry).
- Edges: `control-border`, `control-border-hover`, `control-border-focus`, `error-border` and `focus-default` on every surface, then `error-border` on `control-background`.
- Disabled controls are exempt. A pending Button keeps its resting fill and label, so the resting pairs cover it.

**Fixed values.** `values.ts` follows `systems/lime/values.ts`. It holds every non-color value the five components read: fonts (`--font-sans`, `--font-mono`, `--mono-scale`), the type roles and tracking the recipes use, control heights (26, 32, 36px), header height (38px), field insets (7, 10, 11px), icon sizes, line width, focus width and offset, radius (0px), pending cell (3px), durations, easings, overlay widths (400, 480, 640px), `--measure-hint`, and `--z-overlay`. Reuse Lime's names for shared roles: `--nx-control-height-{sm,md,lg}`, `--nx-borderwidth-focus`, `--nx-focus-offset`, `--nx-overlay-width-{sm,md,lg}`, `--nx-z-index-modal`, `--nx-typography-family-font-sans`, `--nx-motion-ease-enter` (`--ease-out`), `--nx-motion-ease-exit` (`--ease-in`). Body type uses `var(--nx-ui-scale)` and code type `var(--nx-code-scale)`, which the scope defines.

- [ ] **Step 1: Write the failing tests**

`palette.test.ts` ports `systems/lime/color/palette.test.ts` and adds:

```ts
it('keeps the picked brand exact in light mode', () => {
  for (const { value } of brands) expect(generatePalette(value).light['primary-background']).toBe(value);
});
it('passes every pair for every listed brand color', () => {
  for (const { value } of brands) {
    const palette = generatePalette(value);
    for (const mode of ['light', 'dark'] as const)
      for (const pair of pairs[mode]) expect(passes(palette[mode], pair), `${value} ${mode} ${pair.fg}`).toBe(true);
  }
});
it('navy label flips to white', () => {
  expect(seedOklch(generatePalette('#1e3a8a').light['primary-foreground']).l).toBeGreaterThan(0.9);
});
it('dark labels stay readable for every brand', () => {
  for (const { value } of brands) {
    const dark = generatePalette(value).dark;
    for (const bg of ['primary-background', 'primary-background-hover', 'primary-background-active'] as const)
      expect(measure(dark, { kind: 'text', fg: 'primary-foreground', bg, tier: 'ui' })).toBeGreaterThanOrEqual(60);
  }
});
it('unreadable brand color throws', () => {
  expect(() => generatePalette('#14b8a6')).toThrow(/primary-foreground on primary-background/);
});
it('every lit label pair lists its light layer', () => {
  for (const mode of ['light', 'dark'] as const)
    for (const family of ['primary', 'secondary'] as const)
      expect(pairs[mode].some((p) => p.kind === 'text' && p.layers?.some((l) => l.startsWith(`${family}-light`)))).toBe(true);
});
it('lists the Phase 5 misses as pairs', () => {
  for (const layer of [undefined, 'background-hover', 'background-active'])
    expect(pairs.dark).toContainEqual(expect.objectContaining({ fg: 'error-subtle-foreground', bg: 'error-subtle', tier: 'ui', ...(layer && { layers: [layer] }) }));
  for (const bg of ['background', 'popover'])
    expect(pairs.dark).toContainEqual(expect.objectContaining({ fg: 'muted-foreground', bg, tier: 'body' }));
});
it('checks the resting field edge on every surface', () => {
  for (const bg of ['background', 'container', 'popover'])
    expect(pairs.light).toContainEqual({ kind: 'edge', fg: 'control-border', bg });
});
it('writes tokens without the system name', () => {
  const css = tokensCss(generatePalette('#ffd400'), values);
  expect(css).toContain('--nx-color-primary-background: #ffd400');
  expect(css).not.toMatch(/sodium|lime/i);
});
```

`values.test.ts` ports `systems/lime/values.test.ts` against `spec/SODIUM.md`. Its `counterparts` map covers every value with a fixed counterpart. For example `--radius` → `--nx-radius-default` is `0px`, `--control` → `--nx-control-height-md` is `32px`, and `--overlay-sm` → `--nx-overlay-width-sm` is `400px`.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/sodium/color/palette.test.ts systems/sodium/values.test.ts`
Expected: FAIL, missing modules.

- [ ] **Step 3: Write the pairs, values, palette and generator, then generate**

Copy `palette.ts` and `generate.mjs` from Lime and change their imports. Run the generator. Add `GAPS.md` sections "Token names", "Dropped tokens" and "Contrast pairs", as Lime's are. In "Contrast pairs", record the light-layer reasoning, each Phase 5 miss with its before and after Lc for yellow, and every color the fixer moved, with before and after values for yellow in both modes.

- [ ] **Step 4: Run the tests and the generator**

Run: `pnpm vitest run --project=unit systems/sodium && pnpm sodium-system:generate && pnpm sodium-system:check && pnpm lint && pnpm typecheck`
Expected: all PASS. `check` prints one line per brand color, each `light ok, dark ok`, and exits 0.

- [ ] **Step 5: Commit**

```bash
git add systems/sodium/color/pairs.ts systems/sodium/color/palette.ts systems/sodium/color/palette.test.ts systems/sodium/values.ts systems/sodium/values.test.ts \
  systems/sodium/generate.mjs systems/sodium/styles/tokens.css systems/sodium/GAPS.md package.json
git commit -m "feat(sodium): generate Sodium's palette from a fixed brand list"
```

---

### Task 4: Style blocks, fonts and class merging

**Files:**
- Create: `systems/sodium/styles/index.css`, `button.css`, `field.css`, `dialog.css`, `fonts.css`; `systems/sodium/lib/cn.ts`
- Copy: `apps/identity-lab/public/fonts/sodium/*` → `systems/sodium/fonts/` (both `.woff2` files and both OFL files). Add a `manifest.json` like Lime's, naming each file and its license. Task 12 deletes the originals with `apps/identity-lab`.
- Modify: `eslint.config.js` (add Sodium to the Tailwind-class block, with entry `systems/sodium/styles/index.css` and the `…Classes` selectors), `systems/sodium/GAPS.md`
- Test: `systems/sodium/styles/styles.test.ts`, `systems/sodium/styles/compiled-css.test.ts`

**Interfaces:**
- Consumes: the token names from Tasks 2–3 and `styles/tokens.css`
- Produces (names are binding; Tasks 6–10 use them):
  - **Utilities:** `button-base` (geometry, type, focus outline, cursors), `button-state` (every Button state, written once), `light` (the primary/secondary light image), `pending-mark` (four-cell pending indicator), `field` (the field box with every field state), `field-input` (the bare text control inside a field), `dialog-presence`, `scrim-presence`
  - **Keyframes:** `nx-pending`, `nx-dialog-presence`, plus any fade keyframes Dialog needs, all `nx-` prefixed
  - **Registered property:** `@property --nx-light { syntax: '<color>'; inherits: false; initial-value: transparent; }`
  - **Button slot variables**, set by variant classes and read only by `button-state`: `--nx-button-fill`, `--nx-button-fill-hover`, `--nx-button-fill-press`, `--nx-button-text`, `--nx-button-text-hover`, `--nx-button-edge`, `--nx-button-edge-hover`, `--nx-button-ring`, `--nx-button-light`, `--nx-button-light-hover`, `--nx-button-overlay-hover`, `--nx-button-overlay-press`
  - **Field slot variables**, set by size classes: `--nx-field-height`, `--nx-field-inset`
  - `cn(...inputs: ClassValue[]): string` in `lib/cn.ts`, with every utility above registered in tailwind-merge class groups

**How `button-state` writes each state once.** Rest paints the slot variables. One hover rule, one held rule, one disabled rule and one pending rule each swap them. Each guard (`:not(:disabled, [aria-disabled='true'], [aria-busy='true'])`) appears once. Implement Sodium's Button table from `spec/SODIUM.md` section 3 through these rules:
- hover: fill, text, edge and light take their `-hover` values, and the halo becomes `0 0 0 1px var(--nx-button-ring)`
- held: fill takes `-press`, edge stays at rest, light becomes transparent, the halo stays, and the transition is `80ms` with `--ease-out`
- disabled (not pending): fill `disabled`, text `disabled-foreground`, edge `border-default`, no light, no halo. Ghost stays transparent with no edge, so ghost sets its own disabled fill to transparent through a slot variable.
- pending: rest paint with the light off
- destructive hover and held lay `--nx-button-overlay-hover` or `-press` over the fill as a uniform gradient
- transitions: colors, edge and halo at `--dur-light` (240ms), `--nx-light` at `--dur-glow` (320ms), soft easing, no press scale

`field` follows the spec's state table (section 4): hover < focus < invalid < invalid+focus < disabled. Hover excludes read-only, invalid, disabled and focused. The resting and hovered edges use `control-border` and `control-border-hover`, the tokens Task 3's edge pairs protect.

- [ ] **Step 1: Write the failing tests**

`styles.test.ts` ports `systems/lime/styles/styles.test.ts`:

```ts
it('every referenced variable is declared', () => {
  const globs = ['styles/*.css', 'components/**/*.tsx', 'scope/**/*'];
  expect([...referencedVariables(globs)].filter((name) => !declaredVariables(globs).has(name))).toEqual([]);
});
it('no style, token, utility or keyframe name carries a system name', () => {
  expect(filesMatching(/sodium|lime/i, ['styles/**/*.css', 'components/**/*.tsx', 'scope/**/*', 'lib/**/*'])).toEqual([]);
});
it('registers every utility with cn', () => {
  for (const name of utilityNames('styles/*.css')) expect(cn(`nx:${name}`, `nx:${name}`)).toBe(`nx:${name}`);
});
it('keeps state guards in the style blocks', () => {
  expect(filesMatching(/data-force|:not\(:disabled/, ['components/**/*.tsx'])).toEqual([]);
});
```

`compiled-css.test.ts` copies `systems/lime/styles/compiled-css.test.ts` and allows `@property --nx-*` rules.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/sodium/styles`
Expected: FAIL.

- [ ] **Step 3: Write the style blocks, fonts and `cn`**
  - **Source material:** `packages/react/src/components/*/looks/sodium.{recipe.ts,css}`, `packages/react/src/looks/foundation-classes.ts` and `packages/tailwind/looks/sodium.css`. Rewrite them into the utilities above. Every `--nx-sodium-*` reference becomes the Task 2 or Task 3 name.
  - **`index.css`:** copy Lime's, without its `../scope/preferences.css` import. Task 5 adds that import when it creates the scope.
  - **`fonts.css`:** `@font-face` for Inter Display and Commit Mono at weight 400 with `font-display: swap`, pointing at `../fonts/`.
  - **`cn.ts`:** copy Lime's and register Sodium's utility names.
  - **`GAPS.md` "Styles":** every place the rewrite departs from today's recipe, including the field edge token and anything the spec's prose and its declarations disagree on.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/sodium/styles && pnpm lint`
Expected: PASS. The first test may still report scope and component variables until Tasks 5–10 add those files. If so, it must pass at the end of Task 5 for the scope and at the end of each component task for that component.

- [ ] **Step 5: Commit**

```bash
git add systems/sodium/styles systems/sodium/lib systems/sodium/fonts systems/sodium/GAPS.md eslint.config.js
git commit -m "feat(sodium): add Sodium style blocks with each state written once"
```

---

### Task 5: Scope, preferences and Storybook

**Files:**
- Copy: `systems/lime/scope/{scope.tsx,portal-context.ts,preferences.ts,preferences.css}` → `systems/sodium/scope/`; `systems/lime/.storybook/{main.ts,preview.tsx,preview.css,vitest.setup.ts}` → `systems/sodium/.storybook/`
- Modify: `systems/sodium/package.json` (add `storybook` on port 6008 and `build-storybook`, plus Lime's Storybook devDependencies), `vitest.config.ts` (add a `sodium` browser project mirroring `lime`), root `package.json` (add `"test:sodium": "vitest run --project=sodium"`)
- Test: `systems/sodium/scope/Scope.stories.tsx`

**Interfaces:**
- Produces: `SystemScope({ mode, preferences?, className?, children })`, `usePortalContainer(): HTMLElement | null | undefined`, `type Preferences`, `scopePreferences(raw)`. Same signatures as Lime's.

- [ ] **Step 1: Write the failing stories**

Port `systems/lime/scope/Scope.stories.tsx`. It already holds `PortalContainerCopiesScope` and the `::before` reduced-motion assertions that commit `9fc0da1a` added to `packages/react/src/looks/LookScope.stories.tsx`: `::before` `transitionDuration` is `0s` with `reduceMotion` on, and the Sodium motion value (`0.12s`, `--dur-state`) in a nested scope with it off. Keep both. Swap Lime's fixed-geometry expectations for Sodium's: control heights 26, 32 and 36px, and radius 0px.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=sodium`
Expected: FAIL, no `sodium` project or no `SystemScope`.

- [ ] **Step 3: Copy the scope and Storybook setup**

The scope's class carries Sodium's body text: `foreground` color and the body type role, as `activeLook.scopeClassName` does today. Add `@import '../scope/preferences.css';` as the last line of `styles/index.css`. `preview.css` imports `../styles/index.css`. `vitest.config.ts`: the `sodium` project uses `configDir: systems/sodium/.storybook`, `root: systems/sodium` and `storybookScript: 'pnpm --filter @nexus-next/sodium storybook --no-open'`. Add a "Scope" section to `GAPS.md` only for gaps that differ from Lime's.

- [ ] **Step 4: Run the stories and confirm they pass**

Run: `pnpm test:sodium && pnpm vitest run --project=unit systems/sodium/styles && pnpm lint && pnpm typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add systems/sodium/scope systems/sodium/.storybook systems/sodium/package.json systems/sodium/GAPS.md systems/sodium/styles/index.css pnpm-lock.yaml vitest.config.ts package.json
git commit -m "feat(sodium): add Sodium scope, preferences and Storybook"
```

---

### Task 6: Button

**Files:**
- Create: `systems/sodium/components/button/button.tsx`, `systems/sodium/components/button/Button.stories.tsx`
- Modify: `systems/sodium/GAPS.md`

**Interfaces:**
- Consumes: `cn` and the Button utilities and slot variables (Task 4), `SystemScope` (Task 5)
- Produces: `Button`, with props `React.ComponentProps<'button'> & { variant?: 'default' | 'secondary' | 'ghost' | 'destructive'; size?: 'sm' | 'default' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg'; asChild?: boolean; loading?: boolean; startIcon?: ReactNode; endIcon?: ReactNode }`. Same data attributes and anatomy as Lime's Button.

- [ ] **Step 1: Port the stories**

Start from `systems/lime/components/button/Button.stories.tsx`, which holds the reviewed behavior stories. Drop `Outline` and `Link` and remove both from `AllVariants`. Bring in Sodium's state stories from `packages/react/src/components/button/Button.stories.tsx` that check Sodium's look: no press scale, the pending mark's four cells, the trailing-icon end padding (8, 10 and 14px), and string labels that truncate. Drop anything that sets `data-force-*`. Keep `ReducedMotionStopsSpinner`, renamed `ReducedMotionStopsPendingMark`, asserting `animationPlayState` is `paused` on `[data-slot="button-loading-indicator"]`.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=sodium components/button`
Expected: FAIL, missing `./button`.

- [ ] **Step 3: Implement `Button` in one file**

Copy `systems/lime/components/button/button.tsx` for behavior and anatomy. Replace its classes with Sodium's: `button-base` and `button-state` on the root, `light` on default and secondary, and each variant's slot variables. Sizes are 26, 32 and 36px through `max(var(--nx-control-height-*), calc(1lh + 8px))`, with padding 10, 12 and 16px and the label type roles. The loading indicator uses `pending-mark`. Record icon sizes, dropped group-size behavior and the pending focus behavior in `GAPS.md`, as Lime's "Button" section does.

- [ ] **Step 4: Run the stories and confirm they pass**

Run: `pnpm vitest run --project=sodium components/button && pnpm vitest run --project=unit systems/sodium/styles && pnpm lint`
Expected: all Button stories PASS, including the axe scan.

- [ ] **Step 5: Commit**

```bash
git add systems/sodium/components/button systems/sodium/GAPS.md
git commit -m "feat(sodium): add Sodium Button"
```

---

### Task 7: Input

**Files:**
- Create: `systems/sodium/components/input/input.tsx`, `systems/sodium/components/input/Input.stories.tsx`
- Modify: `systems/sodium/GAPS.md`

**Interfaces:**
- Produces: `Input`, with props `React.ComponentProps<'input'> & { size?: 'sm' | 'default' | 'lg'; mono?: boolean }`. No `variant` prop. `mono` sets the spec's technical text (Commit Mono 12/16, 13/20, 13/20px).

- [ ] **Step 1: Port the stories** from `systems/lime/components/input/Input.stories.tsx`. Add a `Mono` story asserting the computed font family starts with `"Commit Mono"` and the value is not uppercased. Add the spec's states from `packages/react/src/components/input/Input.stories.tsx`: invalid and focused draws the inset fail edge, and read-only has no hover lift.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=sodium components/input`. Expected: FAIL.
- [ ] **Step 3: Implement `Input`** from Lime's file with the `field` and `field-input` utilities and Sodium's size classes. Record the size name, `mono`, read-only and file inputs in `GAPS.md`.
- [ ] **Step 4: Run the stories and confirm they pass.** Same command, plus `pnpm lint`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/sodium/components/input systems/sodium/GAPS.md
git commit -m "feat(sodium): add Sodium Input"
```

---

### Task 8: InputGroup

**Files:**
- Create: `systems/sodium/components/input-group/input-group.tsx`, `systems/sodium/components/input-group/InputGroup.stories.tsx`
- Modify: `systems/sodium/GAPS.md`

**Interfaces:**
- Consumes: `Button` (Task 6), `Input` (Task 7)
- Produces: the same named exports and parts as `systems/lime/components/input-group/input-group.tsx`, plus `mono?: boolean` on the group, passed to its `InputGroupInput`.

- [ ] **Step 1: Port the stories** from Lime's `InputGroup.stories.tsx`. Add Sodium's flush action cell: an `InputGroupButton` at the end reaches the field edge, and an icon action is `height token − 2px` wide.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=sodium components/input-group`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Lime's file. Style the group as a Sodium field with the spec's slot formulas (glyph inset `(control − glyph) / 2 − 1px`; keycap inset `(control − 20px) / 2 − 1px`). Import Sodium's `Button` and `Input`. Record the whole component and its parts in `GAPS.md`.
- [ ] **Step 4: Run the stories and confirm they pass.** Same command, plus `pnpm lint`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/sodium/components/input-group systems/sodium/GAPS.md
git commit -m "feat(sodium): add Sodium InputGroup"
```

---

### Task 9: Card

**Files:**
- Create: `systems/sodium/components/card/card.tsx`, `systems/sodium/components/card/Card.stories.tsx`
- Modify: `systems/sodium/GAPS.md`

**Interfaces:**
- Produces: the named exports of `systems/lime/components/card/card.tsx`, with `variant: 'frame' | 'panel'`, `padding: 'default' | 'none'`, and every part kept.

- [ ] **Step 1: Port every story** from Lime's `Card.stories.tsx`. Add Sodium's Frame checks from `packages/react/src/components/card/Card.stories.tsx`: header at least 38px, title in Commit Mono 13/20 as written, header actions as 26px ghost icon buttons with a −5px end margin, footer right-aligned with a top line, and no box shadow on either variant.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=sodium components/card`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Lime's file with Sodium's Frame classes (`spec/SODIUM.md` section 5). Record the parts and any spacing the spec lacks in `GAPS.md`.
- [ ] **Step 4: Run the stories and confirm they pass.** Same command, plus `pnpm lint`. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/sodium/components/card systems/sodium/GAPS.md
git commit -m "feat(sodium): add Sodium Card"
```

---

### Task 10: Dialog

**Files:**
- Create: `systems/sodium/components/dialog/dialog.tsx`, `overlay-layout.ts`, `close-icon.tsx`, `Dialog.stories.tsx`
- Modify: `systems/sodium/GAPS.md`

**Interfaces:**
- Consumes: `Button` (Task 6), `usePortalContainer` (Task 5)
- Produces: the named exports of `systems/lime/components/dialog/dialog.tsx`, with sizes `sm | default | lg` capped at 400, 480 and 640px.

- [ ] **Step 1: Port every story** from Lime's `Dialog.stories.tsx`, keeping `DarkOpenAccessibility`, `FocusTrapAndReturn`, `KeyboardInteraction` and `NestedOverlayStacking`. In `DarkOpenAccessibility`, assert the open content's `--nx-color-background` resolves to the dark value in `styles/tokens.css`. Add Sodium's checks: the close control is a 26px ghost icon Button inside the header row, the body scrolls while the header and footer stay, and the panel has no shadow.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=sodium components/dialog`. Expected: FAIL.
- [ ] **Step 3: Implement it** from Lime's three files with Sodium's classes. Keep the `calc(100svh - 64px)` cap. Motion: fade in 160ms with `--ease-out`, out 120ms with `--ease-in`, no scale. Copy `close-icon.tsx` from Lime. Record the height cap, the close placement and the nested-dialog dimming in `GAPS.md`.
- [ ] **Step 4: Run the stories and confirm they pass.** Same command, plus `pnpm test:sodium && pnpm vitest run --project=unit systems/sodium && pnpm lint`. Expected: PASS, including `every referenced variable is declared`.
- [ ] **Step 5: Commit**

```bash
git add systems/sodium/components/dialog systems/sodium/GAPS.md
git commit -m "feat(sodium): add Sodium Dialog"
```

---

### Task 11: Lab and layout check

**Files:**
- Copy: `systems/lime/lab/{index.html,main.tsx,lab.css,vite.config.ts,check-layout.mjs}` → `systems/sodium/lab/` (Vite on a port other than Lime's)
- Create: `systems/sodium/lab/gallery.tsx`
- Modify: `systems/sodium/package.json` (add `lab` and `lab:build`), root `package.json` (add `sodium-system:lab`, `sodium-system:lab:build`, `sodium-system:layout`). The root `.gitignore` already ignores `dist`.

**Interfaces:**
- Consumes: every component (Tasks 6–10), `SystemScope` (Task 5), `chosenBrand` (Task 2)

- [ ] **Step 1: Build the gallery**

Port `systems/lime/lab/gallery.tsx`. Replace its content with every Sodium component, variant, size and state, in `SystemScope` light and dark at `chosenBrand`, with Lime's text-size control for 100% and 200%. Use `apps/identity-lab/src/{button,field-card,dialog}-proof.tsx` as the list of states to show. The lab passes `@nxds/no-component-appearance-overrides`.

- [ ] **Step 2: Run the layout check**

Run: `pnpm sodium-system:lab:build && node systems/sodium/lab/check-layout.mjs`
Expected: prints 4 passing viewport runs (390×844 and 1280×800, each at 100% and 200% text) and exits 0.

- [ ] **Step 3: Commit**

```bash
git add systems/sodium/lab systems/sodium/package.json package.json
git commit -m "feat(sodium): add Sodium lab and layout check"
```

---

### Task 12: Leave the shared packages, finish tooling, rules and spec

**Files:**
- Restore to `06a8697d` content (`git checkout 06a8697d -- <path>`):
  - `packages/react/src/components/{button,card,dialog,input,input-group}/{button,card,dialog,input,input-group}.tsx` and `{Button,Card,Dialog,Input,InputGroup}.stories.tsx`
  - `packages/react/src/index.css`, `packages/react/.storybook/{main.ts,preview.css,preview.tsx}`, `packages/react/vite.config.ts`
  - `packages/core/src/lib/appearance-model.ts`, `packages/core/src/lib/generated-css-scope.test.ts`, `packages/core/src/lib/token-catalogue.test.ts`, `packages/core/scripts/audit-class-refs.js`, `packages/core/tsup.config.ts`
- Modify: `packages/{core,react,tailwind}/package.json` (remove the `./preferences`, `./looks` and `./looks/sodium.css` exports; keep `"private": true`)
- Delete:
  - `packages/react/src/components/*/{*-visual-context.ts,*.recipe.ts,looks/,*Bare.stories.tsx}`
  - `packages/react/src/looks/`, `packages/react/src/preferences/`, `packages/react/src/patterns/pipeline-settings/` (and `patterns/` if it is then empty)
  - `packages/core/src/looks/`, `packages/core/src/preferences.ts`, `packages/core/scripts/generate-sodium.mjs`, `packages/tailwind/looks/`
  - `apps/identity-lab/`
- Modify:
  - `pnpm-workspace.yaml`: drop `apps/identity-lab`
  - root `package.json`:
    - remove `dev`, `preview` and `test:components`, and the old `sodium:generate` and `sodium:check`
    - rename `sodium-system:*` to `sodium:generate`, `sodium:check`, `sodium:lab`, `sodium:lab:build`, `sodium:layout`
    - `build`: `pnpm lime:check && pnpm sodium:check && pnpm lime:lab:build && pnpm sodium:lab:build`
    - `typecheck`: Lime and Sodium
    - `test`: `pnpm test:unit && pnpm test:lime && pnpm test:sodium && pnpm lime:layout && pnpm sodium:layout`
    - `test:unit`: `pnpm lime:check && pnpm sodium:check && vitest run --project=unit`
    - `lint`: `eslint vitest.config.ts eslint.config.js --max-warnings 0 packages/eslint-plugin/src/rules/no-component-appearance-overrides.js packages/eslint-plugin/__tests__/no-component-appearance-overrides.test.js packages/eslint-plugin/src/index.js systems/lime systems/sodium`
    - `format`, `format:check` and `lint-staged`: drop `apps/identity-lab`
  - `eslint.config.js`: drop the `apps/identity-lab` and `pipeline-settings` entries
  - `vitest.config.ts`: drop anything that only served the deleted files
  - `README.md`, `CONTRIBUTING.md`, `AUTHORING.md`, `docs/plans/SODIUM-IMPLEMENTATION-PLAN.md`: replace the identity-lab, `sodium:check` and shared-look instructions with the two systems' commands
  - `AGENTS.md`, `.claude/rules/pilot-scope.md`, `.claude/rules/testing.md`, `.claude/rules/testing-react.md`: Sodium lives in `systems/sodium/`; active workspaces are `eslint-plugin`, `systems/lime` and `systems/sodium`, and `core`, `react` and `tailwind` are reference; the shared packages select no look; "Sodium's exact colors stay unchanged" is reversed; Sodium's evidence is `systems/sodium/GAPS.md`, `pnpm sodium:check`, `pnpm test:sodium` and `systems/sodium/lab/check-layout.mjs`; commands list `pnpm sodium:check`, `pnpm sodium:lab` and `pnpm test:sodium`, and drop `pnpm dev`. If a `.claude/` edit is refused, write it to the proposal file named in Global Constraints.
- Spec: restate Sodium's spec on `docs/recipe-template.md` (design section 5.2). `git mv systems/sodium/spec/SODIUM.md systems/sodium/spec/sources/SODIUM-source.md` and keep its pin in `spec.test.ts` under the new path. Write the template-form `systems/sodium/spec/SODIUM.md` with Appendix A copied unchanged, and pin its bytes too. `values.test.ts` and `rules.test.ts` keep reading Appendix A.

- [ ] **Step 1: Confirm nothing outside the deleted set imports it**

Run: `rg -n "looks/|look-scope|active-look|visual-context|\.recipe'|/preferences|pipeline-settings|identity-lab|generate-sodium|core/preferences" packages apps systems --glob '!**/node_modules/**' --glob '!**/dist/**'`
Expected: matches only in files this task restores or deletes, in `docs/`, or in the ESLint rule's own tests. Resolve any other match before Step 2.

- [ ] **Step 2: Restore, delete and modify** (the lists above).

- [ ] **Step 3: Check the restored shared components still run**

Run: `pnpm vitest run --project=storybook src/components/button/Button.stories.tsx src/components/input/Input.stories.tsx src/components/input-group/InputGroup.stories.tsx src/components/card/Card.stories.tsx src/components/dialog/Dialog.stories.tsx`
Expected: PASS. If a story fails, run the same story at `06a8697d` in a scratch worktree before changing anything. A failure that also happens there is recorded in the commit body, not fixed here.

- [ ] **Step 4: Run every check**

Run: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`
Expected: all exit 0. `sodium:check` and `lime:check` each print four brand lines with `light ok, dark ok`.

- [ ] **Step 5: Confirm Sodium is fully separate**

Run: `rg -n "nx-sodium|looks/sodium|active-look" packages apps systems --glob '!**/node_modules/**'; rg -n "from '(@nxds|[./]*(packages|apps)/|[./]*lime/)" systems/sodium; rg -il sodium systems/sodium/{styles,components,scope,lib,lab}`
Expected: no matches.

- [ ] **Step 6: Commit**

Stage the paths above by name, plus `systems/sodium/spec`, `systems/sodium/spec.test.ts` and any shared doc changed. Don't stage whole package folders.

```bash
git commit -m "feat(sodium): remove the look machinery from the shared packages"
```
