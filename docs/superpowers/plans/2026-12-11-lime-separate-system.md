# Lime as a Separate Design System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Lime as a self-contained design system in `systems/lime/` whose colors are generated from one brand color picked from a fixed list, with text always readable.

**Architecture:** Lime's folder holds everything it needs: its own color engine copy, rule table, generator, components (behavior, anatomy and look in one file each), scope and preferences, fonts, Storybook and lab. It imports nothing from `packages/*`. Repo tooling (ESLint, Vitest, TypeScript base, pnpm) stays shared. The last task removes Lime from the shared packages and points them back at Sodium.

**Tech Stack:** React 19, Tailwind CSS 4.3 (`nx:` prefix), Radix Dialog and Slot, class-variance-authority, tailwind-merge, culori 4, apca-w3, Storybook 10 with Vitest 4 browser tests (Playwright), Vite 7, pnpm workspaces.

**Spec:** `docs/superpowers/specs/2026-12-11-lime-first-separate-design-systems-design.md`

## Global Constraints

- Building needs its own go-ahead and a new chat (`.claude/rules/pilot-scope.md`). Work on a branch, not `main`.
- **Before Task 1:** the working tree holds uncommitted Phase 1–6 work, including files this plan edits (`vitest.config.ts`, `active-look.ts`, `apps/identity-lab/public/`). With the user's OK, commit that work on its own first. Otherwise this plan's commits will sweep it in. After that, stage only the files each task names. Never `git add -A`.
- Nothing under `systems/lime/` imports from `packages/*` or `apps/*`. Repo tooling stays shared: root ESLint config, `@nxds/eslint-plugin`, root `vitest.config.ts`, `tsconfig.base.json`, pnpm settings.
- No system name in any token, class, utility or keyframe name. CSS variables use `--nx-`. Tailwind classes use `nx:`.
- Color token variables are `--nx-color-<role>-<part>-<state>`. Use the existing nxds name where the meaning matches. The names table in Task 4 is binding.
- Text floors (APCA Lc): body 75, ui 60, incidental 45. A tier is never lowered to make a pair pass.
- Control-identifying edges and focus outlines must reach a WCAG ratio of 3:1 against the surface next to them. Decorative borders, dividers, Card borders and filled buttons against the page are not checked.
- The picked brand color is never changed: the light-mode `primary-background` equals the brand exactly. Colors derived from the brand may move.
- Text on a gradient is measured against each stop with its sheen layers blended over it. The worst stop counts.
- No hard-coded colors in components or style blocks. Plain white or black sheen is the one exception.
- No `data-force-*` attributes or selectors anywhere in Lime.
- Variants: only what Lime's spec defines. Components and parts the spec does not define stay, and are listed in `systems/lime/GAPS.md`.
- Don't add the source variants that had no slot before: Button solid; Card raised, glow and interactive.
- No environment branching. `prefers-color-scheme` is the only allowed query. Reduced motion is an explicit preference. Only Baseline widely available CSS: use `color-mix()`, not relative color syntax.
- Stories are the component tests. No snapshot tests. Scripts get no tests of their own.
- Pre-production: no shims, no backward compatibility, delete instead of deprecate.
- The docs MCP server is unavailable. Verify library APIs against installed code. Already verified: `culori.wcagContrast('#cfcdc6', '#ffffff')` returns 1.591.
- Every gap the agent fills goes into `systems/lime/GAPS.md`, one entry per gap: what was missing, what was chosen, and why.

## Review Focus

1. **A dark brand color (navy `#1e3a8a`) needs white text.** The label must flip to white and pass 60. Black reaches only Lc 9.9 on navy. → Task 4, `navy label flips to white`.
2. **Text on the lit gradient fails once the sheen is blended in.** Lime's dark destructive buttons measured Lc 38–47 when rendered, against a floor of 60. → Task 2, `measures gradient text after blending sheen`; Task 4, `every glow label pair lists its stops and sheen`.
3. **A brand color nothing can be readable on** (teal `#14b8a6`: black 55.2, white 53.4) must fail with a message naming the pair, not ship. → Task 4, `unreadable brand color throws`.
4. **A component that references a token the generator never emits** renders transparent, with no error. → Task 5, `every referenced variable is declared`.
5. **A dialog opened in dark mode portals to `document.body`.** Its content must still get the dark tokens and the preferences. → Task 6, `portal container copies scope`; Task 11, `DarkOpenAccessibility`.

---

### Task 1: Lime workspace package and color engine copy

**Files:**
- Create: `systems/lime/package.json`, `systems/lime/tsconfig.json`
- Create: `systems/lime/color/engine/shades.ts`, `ramp.ts`, `oklch-format.ts`, `perceptual-grid.ts`, `perceptual-grid.json`, `measure.ts`
- Move: `recipes/LIME.md` → `systems/lime/spec/LIME.md`; `recipes/sources/lime/` → `systems/lime/spec/sources/`
- Modify: `pnpm-workspace.yaml` (add `systems/lime`), `vitest.config.ts` (unit project `include` adds `systems/lime/**/*.test.ts`)
- Test: `systems/lime/color/engine/engine.test.ts`

**Interfaces:**
- Produces:
  - `SHADES` (`'50'…'950'`, 11 entries) and `type Shade`
  - `seedOklch(input: string): Oklch`
  - `formatOklch(color: Oklch): string`
  - `rampFromSeed(seed: string): Record<Shade, string>`
  - `apcaLc(fg: string, bg: string): number` (absolute Lc, opaque inputs)
  - `wcagRatio(a: string, b: string): number`
  - `compositeOver(base: string, layers: readonly string[]): string` (opaque `#rrggbb` after painting each translucent layer over `base`, in order)

- [ ] **Step 1: Write the failing tests**

```ts
import { describe, expect, it } from 'vitest';
import { apcaLc, compositeOver, wcagRatio } from './measure';
import { rampFromSeed, seedOklch } from './ramp';

describe('Lime color engine', () => {
  it('builds an 11-step ladder from lightest to darkest', () => {
    const ramp = rampFromSeed('#e4f222');
    expect(Object.keys(ramp)).toHaveLength(11);
    expect(seedOklch(ramp['50']).l).toBeGreaterThan(seedOklch(ramp['950']).l);
  });
  it('measures APCA text contrast', () => {
    expect(apcaLc('#0f0f0d', '#ffffff')).toBeGreaterThan(100);
  });
  it('measures the WCAG ratio of Lime’s resting field edge', () => {
    expect(wcagRatio('#cfcdc6', '#ffffff')).toBeCloseTo(1.591, 3);
  });
  it('blends translucent layers over an opaque base', () => {
    expect(compositeOver('#000000', ['rgb(255 255 255 / 0.5)'])).toBe('#808080');
  });
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm vitest run --project=unit systems/lime/color/engine/engine.test.ts`
Expected: FAIL, cannot resolve `./measure`.

- [ ] **Step 3: Create the package and the engine copy**
  - **`package.json`:** name `@nexus-next/lime`, private, `"type": "module"`.
    - dependencies: `@radix-ui/react-dialog`, `@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge`, `culori`, `apca-w3`. Use the same ranges as `packages/react` and `packages/core`.
    - peerDependencies: `react`, `react-dom` `^19`.
  - **`tsconfig.json`:** extends `../../tsconfig.base.json` and includes `**/*.ts`, `**/*.tsx`.
  - **Copy the engine:** `shades.ts` (the `SHADES` list from `packages/core/src/lib/palette.ts`), `ramp.ts` (`packages/core/src/lib/perceptual-ramp.ts`), `oklch-format.ts`, and `perceptual-grid.ts`/`.json` (from `packages/core/src/token-source/`). Fix the imports to local paths.
  - **`measure.ts`:**
    - `apcaLc`: copy from `packages/core/src/lib/apca.ts`.
    - `wcagRatio`: wraps `culori.wcagContrast`.
    - `compositeOver`: parses each layer with culori and alpha-blends it in sRGB 0–255 ints, rounding per channel (same math as `blendAlphaOver`).
  - **Move the spec:** move the spec files. Update the path constants in `packages/core/scripts/generate-lime.mjs` and `packages/core/src/looks/lime/ledger.test.ts` so the old Lime keeps building until Task 12.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm install && pnpm vitest run --project=unit systems/lime/color/engine/engine.test.ts && pnpm lime:check`
Expected: 4 tests PASS, and `lime:check` exits 0.

- [ ] **Step 5: Commit**

```bash
git add systems/lime pnpm-workspace.yaml pnpm-lock.yaml vitest.config.ts recipes/LIME.md recipes/sources/lime packages/core/scripts/generate-lime.mjs packages/core/src/looks/lime/ledger.test.ts
git commit -m "feat(lime): add Lime workspace package with its own color engine"
```

---

### Task 2: Pair measurement and contrast fixer

**Files:**
- Create: `systems/lime/color/engine/types.ts`, `systems/lime/color/engine/fix.ts`
- Test: `systems/lime/color/engine/fix.test.ts`

**Interfaces:**
- Consumes: `apcaLc`, `wcagRatio`, `compositeOver`, `seedOklch`, `formatOklch` (Task 1)
- Produces (in `types.ts`):

```ts
export type Mode = 'light' | 'dark';
export type Tier = 'body' | 'ui' | 'incidental';
export const TIER_FLOORS = { body: 75, ui: 60, incidental: 45 } as const;
export const EDGE_RATIO = 3;
/** Bare color token name → CSS color. Emitted as --nx-color-<name>. */
export type TokenMap = Record<string, string>;
export type Pair =
  | { kind: 'text'; fg: string; bg: string | readonly string[]; tier: Tier; layers?: readonly string[] }
  | { kind: 'edge'; fg: string; bg: string };
```

- Produces (in `fix.ts`):
  - `measure(map: TokenMap, pair: Pair): number`. Text pairs give the worst APCA Lc across stops, each stop blended with `layers` (token names). Edge pairs give the WCAG ratio.
  - `passes(map: TokenMap, pair: Pair): boolean`
  - `class FixError extends Error { pair: Pair; measured: number; floor: number }`. The message is `"<fg> on <bg>: <measured> < <floor>"`, with `<bg>` listing every stop.
  - `fixColors(map: TokenMap, pairs: readonly Pair[], locked: ReadonlySet<string>): TokenMap`. Returns a new map and never mutates its input.

- [ ] **Step 1: Write the failing tests**

```ts
it('leaves a passing pair untouched', () => {
  const map = { foreground: '#0f0f0d', background: '#ffffff' };
  const pair = { kind: 'text', fg: 'foreground', bg: 'background', tier: 'body' } as const;
  expect(fixColors(map, [pair], new Set())).toEqual(map);
});
it('moves text, not the surface, to reach its floor', () => {
  const map = { 'muted-foreground': '#c9c7be', container: '#1a1a17' };
  const pair = { kind: 'text', fg: 'muted-foreground', bg: 'container', tier: 'body' } as const;
  const fixed = fixColors(map, [pair], new Set());
  expect(fixed.container).toBe('#1a1a17');
  expect(measure(fixed, pair)).toBeGreaterThanOrEqual(75);
});
it('measures gradient text after blending sheen', () => {
  const map = { 'error-foreground': '#0f0f0d', from: '#e45a5f', to: '#f98285', sheen: 'rgb(255 255 255 / 0.3)' };
  const pair = { kind: 'text', fg: 'error-foreground', bg: ['from', 'to'], tier: 'ui', layers: ['sheen'] } as const;
  expect(measure(map, pair)).toBeLessThan(60);
  expect(measure(fixColors(map, [pair], new Set()), pair)).toBeGreaterThanOrEqual(60);
});
it('raises a field edge to 3:1 without moving the page', () => {
  const map = { 'control-border': '#cfcdc6', background: '#ffffff' };
  const pair = { kind: 'edge', fg: 'control-border', bg: 'background' } as const;
  const fixed = fixColors(map, [pair], new Set());
  expect(fixed.background).toBe('#ffffff');
  expect(measure(fixed, pair)).toBeGreaterThanOrEqual(3);
});
it('throws when a locked fill leaves no readable text', () => {
  const map = { 'primary-foreground': '#0f0f0d', 'primary-background': '#14b8a6' };
  const pair = { kind: 'text', fg: 'primary-foreground', bg: 'primary-background', tier: 'ui' } as const;
  expect(() => fixColors(map, [pair], new Set(['primary-background']))).toThrow(/primary-foreground on primary-background/);
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm vitest run --project=unit systems/lime/color/engine/fix.test.ts`
Expected: FAIL, cannot resolve `./fix`.

- [ ] **Step 3: Implement `fixColors`**

Process pairs in order and solve each `fg` jointly against every pair that shares it.
- **Text pairs:** bisect the foreground's OKLCH lightness toward whichever of black or white scores higher against the worst stop. Use 12 steps, as `bisect` in `packages/core/src/lib/contrast.ts` does, and clamp chroma to P3.
- **When even that endpoint misses the floor:** move each unlocked stop's lightness away from the endpoint until the endpoint can pass, then solve the text again. If a stop that needs moving is locked, throw `FixError`.
- **Edge pairs:** move only the edge's lightness away from its surface until the ratio reaches 3. If that's impossible, throw `FixError`.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/lime/color/engine/fix.test.ts`
Expected: 5 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add systems/lime/color/engine/types.ts systems/lime/color/engine/fix.ts systems/lime/color/engine/fix.test.ts
git commit -m "feat(lime): add pair measurement and brand-locked contrast fixer"
```

---

### Task 3: Rule evaluation

**Files:**
- Create: `systems/lime/color/engine/rules.ts`
- Test: `systems/lime/color/engine/rules.test.ts`

**Interfaces:**
- Consumes: `rampFromSeed`, `Shade` (Task 1), `TokenMap`, `Mode`, `Tier`, `apcaLc` (Tasks 1–2)
- Produces:

```ts
export type Rule =
  | { brand: true }
  | { step: Shade }
  | { alpha: number; of: string }            // of: 'brand' | token name | literal color; output rgb(r g b / a)
  | { mix: [string, string]; amount: number } // each: 'brand' | token name | literal; amount = % of the first, mixed in oklab
  | { fixed: string }
  | { readable: [string, string]; on: string; tier: Tier };
export type RuleTable = Record<Mode, Record<string, Rule>>;
export function evaluateRules(brand: string, table: RuleTable, mode: Mode): TokenMap;
export function lockedTokens(table: RuleTable, mode: Mode): Set<string>; // names whose rule is { brand: true }
```

- [ ] **Step 1: Write the failing tests**

```ts
const table: RuleTable = {
  light: {
    'primary-background': { brand: true },
    'primary-subtle': { step: '100' },
    'primary-glow-to': { mix: ['brand', '#ffffff'], amount: 60 },
    'primary-ring': { alpha: 0.4, of: 'primary-background' },
    background: { fixed: '#ffffff' },
    'primary-foreground': { readable: ['#0f0f0d', '#ffffff'], on: 'primary-background', tier: 'ui' },
  },
  dark: {},
};
it('returns the brand exactly for brand rules', () => {
  expect(evaluateRules('#e4f222', table, 'light')['primary-background']).toBe('#e4f222');
});
it('picks the readable label for a dark brand', () => {
  expect(evaluateRules('#1e3a8a', table, 'light')['primary-foreground']).toBe('#ffffff');
});
it('locks only brand-rule tokens', () => {
  expect([...lockedTokens(table, 'light')]).toEqual(['primary-background']);
});
it('rejects a rule that refers to itself', () => {
  expect(() => evaluateRules('#e4f222', { light: { a: { alpha: 0.5, of: 'a' } }, dark: {} }, 'light')).toThrow(/cycle/);
});
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm vitest run --project=unit systems/lime/color/engine/rules.test.ts`
Expected: FAIL, cannot resolve `./rules`.

- [ ] **Step 3: Implement `evaluateRules` and `lockedTokens`**

Resolve token references with memoized recursion, and throw `cycle: a → a` when a reference loops back. Use culori's `interpolate([a, b], 'oklab')` for `mix`, verified against the installed culori. A `readable` rule picks the candidate with the higher `apcaLc` against the resolved `on`.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/lime/color/engine/rules.test.ts`
Expected: 4 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add systems/lime/color/engine/rules.ts systems/lime/color/engine/rules.test.ts
git commit -m "feat(lime): evaluate color rules from one brand color"
```

---

### Task 4: Lime's rule table, brand list, pairs, fixed values and generator

**Files:**
- Create: `systems/lime/color/rules.ts`, `systems/lime/color/brands.ts`, `systems/lime/color/pairs.ts`, `systems/lime/color/palette.ts`
- Create: `systems/lime/values.ts`, `systems/lime/brand.config.ts`, `systems/lime/generate.mjs`, `systems/lime/GAPS.md`, `systems/lime/styles/tokens.css` (generated)
- Modify: root `package.json`. Add `"lime-system:generate": "node systems/lime/generate.mjs"` and `"lime-system:check": "node systems/lime/generate.mjs --check"`. Task 12 renames them to `lime:*`.
- Test: `systems/lime/color/palette.test.ts`, `systems/lime/values.test.ts`

**Interfaces:**
- Consumes: `evaluateRules`, `lockedTokens`, `fixColors`, `measure`, `FixError`, `Pair`, `RuleTable` (Tasks 2–3)
- Produces:
  - `rules: RuleTable`
  - `brands: readonly { name: string; value: string }[]` and `type BrandName`
  - `pairs: Record<Mode, readonly Pair[]>`
  - `values: Record<Mode, Record<`--nx-${string}`, string>>`, holding the non-color variables
  - `chosenBrand: BrandName`
  - `generatePalette(brand: string): Record<Mode, TokenMap>`
  - `tokensCss(palette: Record<Mode, TokenMap>, values: typeof values): string`, which writes `[data-nx-scope] { … }` and `[data-nx-scope].dark { … }`

**Brand list (binding):** `chartreuse #e4f222` (Lime's own, listed first), `navy #1e3a8a`, `blue #2563eb`, `violet #7c3aed`. `chosenBrand = 'chartreuse'`. If a listed color fails `--check`, swap it for another color that fits the spec's constraints (one dark, one mid-tone, no red) and record the swap in `GAPS.md`.

**Color names (binding).** Each Lime source token maps to a Lime token name:

| Lime source token | Lime token | Lime source token | Lime token |
| --- | --- | --- | --- |
| `--page` | `background` | `--accent` | `primary-background` (light: `{ brand: true }`) |
| `--surface` | `container` | `--accent-line` | `primary-border` |
| `--surface-2` | `secondary-background` | `--ring` | `focus-default` |
| `--surface-3` | `secondary-background-hover` | `--glow-accent-fg` | `primary-foreground` (`readable`) |
| `--raised` | `popover` | `--glow-accent-{from,to,from-lit,to-lit,from-press,to-press}` | `primary-glow-{same}` |
| `--field` | `control-background` | `--glow-accent-{edge,edge-lit,bloom,bloom-lit}` | `primary-glow-{same}` (white sheen, fixed) |
| `--scrim` | `overlay` | `--glow-accent-cast` | `primary-glow-cast` (a color, not a triplet) |
| `--fg` | `foreground` | `--danger` | `error-background` |
| `--fg-2` | `muted-foreground` | `--danger-tint` | `error-subtle` |
| `--fg-3` | `muted-foreground-subtle` | `--danger-text` | `error-subtle-foreground` |
| `--fg-disabled` | `disabled-foreground` | `--on-danger` | `error-foreground` |
| `--line` | `border-hairline` | `--glow-danger-*` | `error-glow-*` (same suffixes as primary) |
| `--line-strong` | `border-default` | `--shadow-ink` | `shadow` (a color) |
| `--control` | `control-border` | | |

Non-color tokens move into `values` under nxds-style names, for example `--nx-radius-control`, `--nx-motion-duration-fast` and `--nx-glow-light-primary`. Shadows are written with `color-mix(in srgb, var(--nx-color-shadow) <a>%, transparent)` in place of `rgb(var(--shadow-ink) / a)`. Lime tokens the five components never use are dropped. Record every non-nxds name and every dropped token in `GAPS.md`.

- [ ] **Step 1: Write the failing tests**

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
  const light = generatePalette('#1e3a8a').light;
  expect(seedOklch(light['primary-foreground']).l).toBeGreaterThan(0.9);
});
it('unreadable brand color throws', () => {
  expect(() => generatePalette('#14b8a6')).toThrow(/primary-foreground on primary-background/);
});
it('every glow label pair lists its stops and sheen', () => {
  for (const mode of ['light', 'dark'] as const)
    for (const family of ['primary', 'error'])
      for (const state of ['', '-lit', '-press']) {
        const stops = [`${family}-glow-from${state}`, `${family}-glow-to${state}`];
        expect(pairs[mode]).toContainEqual(expect.objectContaining({ fg: `${family}-foreground`, bg: stops }));
      }
});
it('writes tokens without the system name', () => {
  const css = tokensCss(generatePalette('#e4f222'), values);
  expect(css).toContain('--nx-color-primary-background: #e4f222');
  expect(css).not.toMatch(/lime/i);
});
```

`values.test.ts` checks that each spec value with a fixed counterpart (radius, control heights, text sizes, durations, easings, scales, overlay widths, focus offset and line) equals the Appendix A value in `systems/lime/spec/LIME.md`. For example, `--nx-radius-control` is `999px` and the medium control height is `40px`.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/lime/color/palette.test.ts systems/lime/values.test.ts`
Expected: FAIL, missing modules.

- [ ] **Step 3: Write the rule table, pairs, values and generator**
  - **Rules:** infer each brand-derived rule from Lime's light and dark values relative to `#e4f222`. For example, the light `to` stop is a mix toward white, and the dark `primary-background` is derived from the brand, not locked. Neutrals and status colors use `fixed`. Record every inferred rule in `GAPS.md`.
  - **Pairs:**
    - text pairs for every text-on-color state the five components render, including glow rest, lit and press stops with their sheen `layers`
    - edge pairs: `control-border` on `background` and on `container`, the invalid edge `error-subtle-foreground` on `control-background`, and `focus-default` on `background` and `container`
    - Tiers follow what the text is. Phase 6's tiers in `docs/phase-6/CONTRAST.md` are the reference.
  - **Generator:** `generate.mjs` imports the `.ts` modules, as `packages/core/scripts/generate-lime.mjs` does today. It writes `styles/tokens.css` for `chosenBrand`. With `--check`, it generates every listed brand color, exits 1 with the `FixError` message on failure, and exits 1 if `tokens.css` is stale.

- [ ] **Step 4: Run the tests and the generator**

Run: `pnpm vitest run --project=unit systems/lime/color systems/lime/values.test.ts && pnpm lime-system:generate && pnpm lime-system:check`
Expected: all PASS. `check` prints one line per brand color and exits 0.

- [ ] **Step 5: Commit**

```bash
git add systems/lime/color systems/lime/values.ts systems/lime/values.test.ts systems/lime/brand.config.ts systems/lime/generate.mjs systems/lime/GAPS.md systems/lime/styles/tokens.css package.json
git commit -m "feat(lime): generate Lime's palette from a fixed brand list"
```

---

### Task 5: Lime style blocks, fonts and class merging

**Files:**
- Create: `systems/lime/styles/index.css`, `button.css`, `field.css`, `dialog.css`, `fonts.css`
- Create: `systems/lime/lib/cn.ts`
- Move: `apps/identity-lab/public/fonts/lime/*` → `systems/lime/fonts/` (keep `OFL.txt` and `manifest.json`)
- Test: `systems/lime/styles/styles.test.ts`

**Interfaces:**
- Consumes: the token names from Task 4 and `styles/tokens.css`
- Produces:
  - **Utilities** (renamed from `lime-*`): `button-base`, `spinner`, `glow`, `glow-before`, `glow-subtle`, `glow-subtle-before`, `glow-state`, `field`, `field-input`, `dialog-presence`, `scrim-presence`
  - **Keyframes:** `nx-spin`, `nx-panel-in`, `nx-panel-out`, `nx-fade-in`, `nx-fade-out`
  - **Local slot variables** (renamed from `--nx-lime-*`): `--nx-glow-from`, `--nx-glow-to`, `--nx-glow-from-lit`, `--nx-glow-to-lit`, `--nx-glow-press-from`, `--nx-glow-press-to`, `--nx-glow-edge`, `--nx-glow-edge-lit`, `--nx-glow-bloom`, `--nx-glow-bloom-lit`, `--nx-glow-cast`, `--nx-glow-light`, `--nx-field-edge`, `--nx-field-fill`, `--nx-control-height`
  - `cn(...inputs: ClassValue[]): string`, with every utility above registered in tailwind-merge class groups

- [ ] **Step 1: Write the failing tests**

```ts
it('every referenced variable is declared', () => {
  const declared = declaredVariables(['styles/*.css', 'components/**/*.tsx', 'scope/**/*']);
  const referenced = referencedVariables(['styles/*.css', 'components/**/*.tsx', 'scope/**/*']);
  expect([...referenced].filter((name) => !declared.has(name))).toEqual([]);
});
it('no style, token, utility or keyframe name carries the system name', () => {
  expect(filesMatching(/lime/i, ['styles/**/*.css', 'components/**/*.tsx', 'scope/**/*', 'lib/**/*'])).toEqual([]);
});
it('registers every Lime utility with cn', () => {
  for (const name of utilityNames('styles/*.css')) expect(cn(`nx:${name}`, `nx:${name}`)).toBe(`nx:${name}`);
});
```

The helpers are small file readers in the test file. A variable counts as declared if it appears as `--nx-x:` in CSS, as `[--nx-x:` in a class string, or in the scope's style object.

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=unit systems/lime/styles/styles.test.ts`
Expected: FAIL.

- [ ] **Step 3: Move and rename the style blocks**
  - **Move:** bring `packages/react/src/components/{button,input,dialog}/looks/lime.css` into `button.css`, `field.css` and `dialog.css`, renaming every utility, keyframe and variable as listed above.
  - **Remove** the error and dashed Button styles, and the borderless, ghost and mono field styles.
  - **`index.css`:**
    - imports the Tailwind theme and utilities with `prefix(nx)`, as `packages/react/src/index.css` does
    - adds `@source '../components'` and `@source '../scope'`
    - then imports `tokens.css`, `fonts.css`, the three style files and `../scope/preferences.css`
  - **`fonts.css`:** points `@font-face` at `../fonts/HankenGrotesk-{400,500,600}.ttf`.
  - **`cn.ts`:** copies `packages/react/src/lib/utils.ts`, keeping only the class groups Lime uses and registering the new utility names.

- [ ] **Step 4: Run the tests and confirm they pass**

Run: `pnpm vitest run --project=unit systems/lime/styles/styles.test.ts`
Expected: PASS. The first test may still report scope and component variables until Tasks 6–11 add those files. If so, run it again at the end of Task 6.

- [ ] **Step 5: Commit**

```bash
git add systems/lime/styles systems/lime/lib systems/lime/fonts apps/identity-lab/public/fonts/lime
git commit -m "feat(lime): add Lime style blocks without system-named identifiers"
```

---

### Task 6: Scope, preferences and Lime's Storybook

**Files:**
- Create: `systems/lime/scope/scope.tsx`, `portal-context.ts`, `preferences.ts`, `preferences.css`
- Create: `systems/lime/.storybook/main.ts`, `preview.tsx`, `preview.css`, `vitest.setup.ts`
- Modify: `systems/lime/package.json` (add `storybook` and `build-storybook` scripts, plus Storybook devDependencies matching `packages/react`), `vitest.config.ts` (add the `lime` browser project)
- Test: `systems/lime/scope/Scope.stories.tsx`

**Interfaces:**
- Produces:
  - `SystemScope({ mode, preferences?, className?, children }: { mode: 'light' | 'dark'; preferences?: Partial<Preferences>; className?: string; children: ReactNode })`. It renders a `div[data-nx-scope]`, adding the `dark` class in dark mode, and portals a matching `div[data-nx-scope][data-nx-portal]` into `document.body`.
  - `usePortalContainer(): HTMLElement | null`
  - `type Preferences = { uiFontSize: number; codeFontSize: number; reduceMotion: boolean; pointerCursors: boolean; fontSmoothing: boolean }`
  - `scopePreferences(raw: Partial<Preferences>)`, which returns the attributes and style object that `lookPreferences` returns today

- [ ] **Step 1: Write the failing stories**

Port `packages/react/src/looks/LimeScope.stories.tsx` and `LookScope.stories.tsx`, keeping their play functions and replacing `LookScope` with `SystemScope`. Add:

```ts
export const PortalContainerCopiesScope: Story = {
  args: { mode: 'dark', preferences: { reduceMotion: true, uiFontSize: 28 } },
  play: async () => {
    const portal = document.querySelector('[data-nx-portal]');
    await expect(portal).toHaveClass('dark');
    await expect(portal).toHaveAttribute('data-reduce-motion', 'true');
    await expect(getComputedStyle(portal as Element).getPropertyValue('--nx-ui-scale').trim()).toBe('2');
  },
};
```

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=lime`
Expected: FAIL, no Storybook config and no `SystemScope`.

- [ ] **Step 3: Implement the scope and the Storybook setup**
  - **Scope:** copy `look-scope.tsx`, `portal-context.ts`, `look-preferences.ts` and `preferences.css` from `packages/react/src`. Copy the types and sanitizer from `packages/core/src/preferences.ts` into `preferences.ts`. Swap `data-look` for `data-nx-scope`.
  - **`preview.css`:** imports `../styles/index.css`.
  - **`preview.tsx`:** adds a light/dark toolbar global that wraps each story in `SystemScope`. Keep axe's color-contrast rule off, as in today's preview.
  - **`vitest.config.ts`:** add a `lime` project mirroring `storybook`, with `configDir: systems/lime/.storybook`, `root: systems/lime` and `storybookScript: 'pnpm --filter @nexus-next/lime storybook --no-open'`.

- [ ] **Step 4: Run the stories and confirm they pass**

Run: `pnpm vitest run --project=lime && pnpm vitest run --project=unit systems/lime/styles/styles.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add systems/lime/scope systems/lime/.storybook systems/lime/package.json pnpm-lock.yaml vitest.config.ts
git commit -m "feat(lime): add Lime scope, preferences and Storybook"
```

---

### Task 7: Button

**Files:**
- Create: `systems/lime/components/button/button.tsx`, `systems/lime/components/button/Button.stories.tsx`

**Interfaces:**
- Consumes: `cn` (Task 5), the Button utilities (Task 5)
- Produces: `Button`, with props `React.ComponentProps<'button'> & { variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link'; size?: 'sm' | 'default' | 'lg' | 'icon-sm' | 'icon' | 'icon-lg'; asChild?: boolean; loading?: boolean; startIcon?: ReactNode; endIcon?: ReactNode }`. It keeps the `data-slot`, `data-variant`, `data-size` and `data-loading` attributes of today's Button.

- [ ] **Step 1: Port the stories**

Port `packages/react/src/components/button/Button.stories.tsx`. Drop `Error` and `Dashed`, and remove both from `AllVariants` and `LoadingWithVariants`. Remove any look-selection parameters. Add:

```ts
export const ReducedMotionStopsSpinner: Story = {
  args: { loading: true, children: 'Save changes' },
  decorators: [(Story) => <SystemScope mode="light" preferences={{ reduceMotion: true }}><Story /></SystemScope>],
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Save changes' });
    await expect(button).toHaveAttribute('aria-busy', 'true');
    const mark = button.querySelector('[data-slot="button-loading-indicator"]') as Element;
    await expect(getComputedStyle(mark).animationPlayState).toBe('paused');
  },
};
```

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm vitest run --project=lime src/components/button`
Expected: FAIL, missing `./button`.

- [ ] **Step 3: Implement `Button` in one file**

Start from `packages/react/src/components/button/button.tsx`. Put the Lime classes from `looks/lime.recipe.ts` straight into the `cva` call, with the renamed utilities and variables. Remove `activeLook`, `ButtonVisualContext`, `ButtonVisualRecipe` and the `ButtonGroupSizeContext` import, since Lime has no ButtonGroup. Record the icon sizes and the dropped group-size behavior in `GAPS.md`.

- [ ] **Step 4: Run the stories and confirm they pass**

Run: `pnpm vitest run --project=lime src/components/button`
Expected: all Button stories PASS, including the axe scan.

- [ ] **Step 5: Commit**

```bash
git add systems/lime/components/button systems/lime/GAPS.md
git commit -m "feat(lime): add Lime Button"
```

---

### Task 8: Input

**Files:**
- Create: `systems/lime/components/input/input.tsx`, `systems/lime/components/input/Input.stories.tsx`

**Interfaces:**
- Produces: `Input`, with props `React.ComponentProps<'input'> & { size?: 'sm' | 'default' | 'lg' }`. There's no `variant` or `mono` prop.

- [ ] **Step 1: Port the stories** from `packages/react/src/components/input/Input.stories.tsx`. Drop `BorderlessStates` and `GhostStates`. Keep the invalid, disabled, read-only, file and form stories.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=lime src/components/input`. Expected: FAIL.
- [ ] **Step 3: Implement `Input`** from `packages/react/src/components/input/input.tsx`, using the `field` and `field-input` utilities and removing `InputVisualContext` and `activeLook`.
- [ ] **Step 4: Run the stories and confirm they pass.** Same command. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/lime/components/input
git commit -m "feat(lime): add Lime Input"
```

---

### Task 9: InputGroup

**Files:**
- Create: `systems/lime/components/input-group/input-group.tsx`, `systems/lime/components/input-group/InputGroup.stories.tsx`

**Interfaces:**
- Consumes: `Button` (Task 7), `Input` (Task 8)
- Produces: the same named exports and parts as `packages/react/src/components/input-group/input-group.tsx`, with `variant` and `mono` removed.

- [ ] **Step 1: Port the stories** from `InputGroup.stories.tsx`. Drop `BorderlessStates`, and drop `mono` from `StateMatrix` and `AllVariants`.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=lime src/components/input-group`. Expected: FAIL.
- [ ] **Step 3: Implement it** from today's file. Style the group as a Lime field, and record the whole component as a gap in `GAPS.md`. Import Lime's `Button` and `Input`.
- [ ] **Step 4: Run the stories and confirm they pass.** Same command. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/lime/components/input-group systems/lime/GAPS.md
git commit -m "feat(lime): add Lime InputGroup"
```

---

### Task 10: Card

**Files:**
- Create: `systems/lime/components/card/card.tsx`, `systems/lime/components/card/Card.stories.tsx`

**Interfaces:**
- Produces: the named exports of `packages/react/src/components/card/card.tsx`, with `variant: 'frame' | 'panel'`, `padding: 'default' | 'none'`, and every part kept (root, header, title, description, action, content, footer, meta, row).

- [ ] **Step 1: Port every story** from `Card.stories.tsx`.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=lime src/components/card`. Expected: FAIL.
- [ ] **Step 3: Implement it** from today's file with Lime's card classes. Record the metadata, actions, rows and flush parts in `GAPS.md`.
- [ ] **Step 4: Run the stories and confirm they pass.** Same command. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/lime/components/card systems/lime/GAPS.md
git commit -m "feat(lime): add Lime Card"
```

---

### Task 11: Dialog

**Files:**
- Create: `systems/lime/components/dialog/dialog.tsx`, `systems/lime/components/dialog/overlay-layout.ts`, `systems/lime/components/dialog/close-icon.tsx`, `systems/lime/components/dialog/Dialog.stories.tsx`

**Interfaces:**
- Consumes: `Button` (Task 7), `usePortalContainer` (Task 6)
- Produces: the named exports of `packages/react/src/components/dialog/dialog.tsx`, with sizes `sm | default | lg` (384, 480 and 640px).

- [ ] **Step 1: Port every story** from `Dialog.stories.tsx`, keeping `DarkOpenAccessibility`, `FocusTrapAndReturn`, `KeyboardInteraction` and `NestedOverlayStacking`. Inside `DarkOpenAccessibility`, add a check that the open content's `--nx-color-background` resolves to the dark value from `tokens.css`.
- [ ] **Step 2: Run them and confirm they fail.** Run: `pnpm vitest run --project=lime src/components/dialog`. Expected: FAIL.
- [ ] **Step 3: Implement it** from today's file:
  - copy only the classes Dialog uses from `packages/react/src/components/overlay-layout/overlay-layout.ts` into `overlay-layout.ts`
  - copy the close glyph from `packages/react/src/lib/icons` into `close-icon.tsx`
  - portal into `usePortalContainer()`
  - keep the `calc(100svh - 64px)` cap
- [ ] **Step 4: Run the stories and confirm they pass.** Same command. Expected: PASS.
- [ ] **Step 5: Commit**

```bash
git add systems/lime/components/dialog
git commit -m "feat(lime): add Lime Dialog"
```

---

### Task 12: Lab, layout check, tooling and leaving the shared packages

**Files:**
- Create: `systems/lime/lab/index.html`, `systems/lime/lab/main.tsx`, `systems/lime/lab/gallery.tsx` (ported from `apps/identity-lab/src/lime-proof.tsx`), `systems/lime/lab/vite.config.ts`, `systems/lime/lab/check-layout.mjs`
- Create: `docs/recipe-template.md` (the standard spec template, drafted from `systems/lime/spec/LIME.md`)
- Modify:
  - root `package.json`:
    - rename `lime-system:*` to `lime:generate` and `lime:check`
    - add `lime:lab`, `lime:lab:build` and `test:lime`
    - `test` runs `test:lime` too
    - `build` runs `lime:check` and `lime:lab:build`
    - `lint` adds `systems/lime`
  - `eslint.config.js`: apply the component rules to `systems/lime/components/**`, apply `@nxds/no-component-appearance-overrides` to `systems/lime/lab/**` (extend the rule's import matching to Lime's component paths if it only recognizes `packages/react`), and point the Tailwind entry for `systems/lime/**` at `systems/lime/styles/index.css`
  - `packages/react/src/looks/active-look.ts`: select the Sodium recipes again
  - `packages/react/src/index.css` and `packages/react/.storybook/preview.css`: drop the Lime imports
  - `apps/identity-lab/src/styles.css` and `app.tsx`: drop the Lime CSS and the Lime proof
  - `packages/react/src/lib/utils.ts`: drop the `lime-*` class groups
  - `.claude/rules/pilot-scope.md`, `AUTHORING.md`, `docs/plans/SODIUM-IMPLEMENTATION-PLAN.md`, `.claude/rules/component-owned-styling.md`, `.claude/rules/testing.md`, `AGENTS.md`: apply the changes listed in spec section 7
- Delete:
  - `packages/react/src/components/*/looks/lime.*`
  - `packages/core/src/looks/lime/`
  - `packages/tailwind/looks/lime.css`
  - `packages/core/scripts/generate-lime.mjs`
  - `packages/react/src/looks/LimeScope.stories.tsx`
  - `apps/identity-lab/src/lime-proof.tsx`

- [ ] **Step 1: Build the lab and the layout check**
  - The gallery shows every component, variant, size and state in `SystemScope` light and dark at `chosenBrand`. It has a text-size control for 100% and 200%.
  - `check-layout.mjs` opens the built lab in Playwright at 390×844 and 1280×800, each at 100% and 200% text. It fails if the document scrolls horizontally, or if any `[data-slot]` control's text overflows its box. It follows the approach in `scripts/phase-6-contrast.mjs`.
- [ ] **Step 2: Run it before the cleanup**

Run: `pnpm lime:lab:build && node systems/lime/lab/check-layout.mjs`
Expected: prints 4 passing viewport runs and exits 0.

- [ ] **Step 3: Remove Lime from the shared packages and update the rules** (the Modify and Delete lists above).
- [ ] **Step 4: Run every check**

Run: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`
Expected: all exit 0.

Sodium is active again, so any shared story that Phase 6 changed for Lime must pass against Sodium. Fix those stories to Sodium's expectations. Phase 5's evidence in `docs/phase-5` records them.
- [ ] **Step 5: Confirm Lime is fully separate**

Run: `rg -n "nx-lime|lime-glow|looks/lime" packages apps systems/lime/components systems/lime/styles; rg -n "from '(@nxds|\.\./\.\./\.\./packages)" systems/lime`
Expected: no matches.
- [ ] **Step 6: Commit**

Stage the lab, the template, the modified files and the deleted paths listed above by name, plus any shared story fixed in Step 4. Don't stage whole package folders.

```bash
git add systems/lime/lab docs/recipe-template.md package.json eslint.config.js \
  packages/react/src/looks/active-look.ts packages/react/src/index.css packages/react/.storybook/preview.css packages/react/src/lib/utils.ts \
  packages/react/src/components/button/looks/lime.css packages/react/src/components/button/looks/lime.recipe.ts \
  packages/react/src/components/input/looks/lime.css packages/react/src/components/input/looks/lime.recipe.ts \
  packages/react/src/components/input-group/looks/lime.recipe.ts packages/react/src/components/card/looks/lime.recipe.ts \
  packages/react/src/components/dialog/looks/lime.css packages/react/src/components/dialog/looks/lime.recipe.ts \
  packages/react/src/looks/LimeScope.stories.tsx packages/core/src/looks/lime packages/core/scripts/generate-lime.mjs packages/tailwind/looks/lime.css \
  apps/identity-lab/src/styles.css apps/identity-lab/src/app.tsx apps/identity-lab/src/lime-proof.tsx \
  .claude/rules/pilot-scope.md .claude/rules/component-owned-styling.md .claude/rules/testing.md AUTHORING.md AGENTS.md docs/plans/SODIUM-IMPLEMENTATION-PLAN.md
git commit -m "feat(lime): add Lime lab and remove Lime from the shared packages"
```
