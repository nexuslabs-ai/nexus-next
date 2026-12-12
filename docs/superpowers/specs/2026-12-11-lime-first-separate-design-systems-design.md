# Separate design systems, Lime first: design

Status: approved 11 December 2026. This is a design only. Building it needs its
own go-ahead and a new chat (`.claude/rules/pilot-scope.md`).

## 1. Intent

nexus-next becomes a home for several separate design systems. Sodium and Lime
are the first two. Each system is a complete visual language with its own
components, tokens, colors, fonts and checks. A system's name is only a label.
Renaming a system must not change any token, class or utility name.

Each system can be recolored. A product picks one brand color from the system's
fixed list, and the system generates every color from it. Text stays readable for
every color on the list.

Why: look and feel is authored per system. It is not a set of blanks to fill.
Color is the one thing that varies inside a system.

This document covers the first step: rebuild Lime as a self-contained system with
generated colors. Sodium follows in its own round, using the same layout.

## 2. Goals, non-goals, anti-goals

**Goals**

- Lime lives in one folder that holds everything it needs. It imports nothing
  from another system or from the current shared packages.
- Lime's colors are generated from one brand color chosen from Lime's fixed list.
- Every color on the list is generated and passes the contrast checks.
- The layout and the process can be repeated for Sodium.

**Non-goals (this round)**

- Moving Sodium. That is the next round.
- Product screens and screen-level look and feel, including Pipeline settings.
- Recipes written by AI from a mood description or a screenshot.
- Brand colors that clash with error colors.
- Real-phone checks and visual (screenshot) checks.
- Publishing or packaging for outside use.
- Components beyond Button, Input, InputGroup, Card and Dialog.
- Pulling shared code out of systems. That happens later, and only from real
  duplication.

**Anti-goals (a failure even if everything else works)**

- Anything shared between systems, at runtime or at build time. The exception is
  the repo's own development tooling (lint, test runner, TypeScript and pnpm
  settings), which stays shared at the repo level (9.3).
- A system name inside a token, class, utility or keyframe name.
- Unreadable text for any brand color on the list.
- Colors hard-coded in components. Plain white or black sheen is the one exception.
- Screenshot-only copies of states (`data-force-*`) in component styles.
- Treating a reference's exact colors as a target.

## 3. Decisions made in conversation

| Topic | Decision |
| --- | --- |
| Systems | Several separate systems. Each owns its spec, tokens, components (behavior, anatomy and look), color engine, generator, preferences, fonts, stories and checks. Nothing is shared. Shared pieces are pulled out later, only from real duplication. |
| Behavior and anatomy | Each system has its own copy. Copies are kept the same by hand: a behavior or anatomy change is made in every system. |
| Spec | Markdown, in one standard template. A spec may give exact colors or rules. |
| Reading the spec | An agent reads it. It writes color rules when the spec gives only exact colors, fills gaps itself, and lists every gap it filled. There is no review step for now. |
| Token names | The nxds naming style (role, part, state), with a separate list per system. Per-component tokens are allowed when needed. Screens reuse spacing and surface names. Each state that changes a value has its own token. One token can follow different rules in light and dark. |
| Colors | Generated from one brand color. Grays and status colors are fixed per system. Rules are written as a table. A second (accent) color is added only if a spec needs one. nxds has no accent token, so that system adds its own accent family. The spec says whether the brand color tints the grays and which brand colors are allowed. If the spec is silent, the agent decides and lists it. |
| Brand colors | A fixed list per system. An app carries only the chosen color. Changing color means rebuilding. |
| Contrast | Text is always readable. The contrast fixer changes colors until text passes. Exact reference colors are not a goal. |
| Apps and labs | One system per app. One lab per system. |
| Checks | Every brand color on the list is generated and checked. Behavior stories, the accessibility scan on every story, exact values for non-color tokens, and visibility of edges and focus outlines. Runs at phone and desktop widths. |
| Out of scope | Real-phone check, visual check, screens, AI from a mood or screenshot, brand/error color clashes. |

## 4. Approaches considered

- **A. Lime first, all the way through, then Sodium. Chosen.**
- B. Both systems at the same time.
- C. A brand-new third system first, from a prebuilt-theme spec.

**Why A:** it is the smallest step that tests recoloring from start to finish.
Lime's styles are already written the target way. They take 20 KB against
Sodium's 46 KB, write each state once and contain no screenshot-only copies.
Doing Sodium second tests that the process repeats.

**Known downside:** Lime's spec states its colors as values, not as rules in words.
The agent has to infer the rules and lists them as gaps.

**Why not B:** it is twice the work before recoloring is proven, and Sodium also
needs a full rewrite into the Lime style. **Why not C:** it is the most new work, it
reuses nothing already proven, and it leaves both existing systems in the old layout.

## 5. Design: the Lime system

### 5.1 Folder layout

```text
systems/lime/
  package.json            private workspace package
  spec/
    LIME.md               moved from recipes/LIME.md
    sources/              moved from recipes/sources/lime (pinned evidence, licenses)
  GAPS.md                 every gap the agent filled
  color/
    engine/               Lime's own copy of the color engine
    rules.ts              rule table: token → rule, per mode
    brands.ts             fixed list of brand colors
    pairs.ts              text pairs, plus edge and focus pairs, to check
  values.ts               fixed values: radius, fonts, spacing, motion, shadows, effects
  generate.mjs            chosen brand color → tokens.css; --check runs every listed color
  styles/
    tokens.css            generated for the chosen brand color
    *.css                 system style blocks (from components/*/looks/lime.css)
  components/<name>/      <name>.tsx (behavior + anatomy + look) and <Name>.stories.tsx
  scope/                  light/dark scope, dialog placement, preferences
  fonts/                  Hanken Grotesk 400/500/600, with license
  lab/                    Lime's lab app
```

Every later system uses the same layout and file names. Then two systems can be
compared file by file when looking for pieces to share later.

### 5.2 Spec and gap list

- `LIME.md` stays the input and moves into the system folder.
- The standard spec template is drafted at the end of this round, from Lime's spec.
  Sodium's spec moves onto it in the Sodium round.
- `GAPS.md` has one entry per gap: what was missing, what the agent chose, and why.
  It covers inferred color rules, the brand list, new token names, and any part,
  state, size or variant the spec does not define.

### 5.3 Token names

- CSS variables keep the `--nx-` prefix. Tailwind classes keep the `nx:` prefix.
  This is safe because an app loads exactly one system.
- Colors use `--nx-color-<role>-<part>-<state>`, for example
  `--nx-color-primary-background-hover`. Use the existing nxds name where the
  meaning matches. `packages/core/src/lib/token-registry.ts` lists them. Otherwise,
  add a new name in the same style, for example `--nx-color-primary-glow-from`.
- Other families follow nxds: `--nx-radius-*`, `--nx-spacing-*`, `--nx-shadow-*`,
  `--nx-motion-*`, `--nx-borderwidth-*`, and the nxds font names.
- Per-component tokens are allowed when a component needs a value the system
  lacks. They follow the same style.
- No system name appears in any token, class, utility or keyframe name. Lime's
  utilities (`lime-button`, `lime-glow`, `lime-glow-state`, `lime-spinner`) and
  keyframes (`nx-lime-spin`) get names that describe their purpose.
- Lime's list contains only what Lime uses. It does not have to contain every
  nxds name. Each name that is not an existing nxds name is listed in `GAPS.md`.

### 5.4 Color

**Input:** one brand color from `brands.ts`.

**The generator, step by step:**

1. Build a shade ladder from the brand color, steps 50 to 950. It uses Lime's copy
   of `rampFromSeed`.
2. Apply `rules.ts` for each mode. A rule is one of:
   - the brand color itself
   - a step on the ladder
   - the brand color at some opacity
   - a mix of the brand color and another token
   - a fixed color
   - whichever of two colors is readable on a given background
3. Grays and status colors are fixed-color rules, taken from Lime's spec.
4. Run the contrast fixer over every pair in `pairs.ts`. It moves a color in a
   failing pair until the pair passes:
   - **What may move.** The text, edge or outline moves first. If that cannot pass,
     the color behind it moves. Fixed grays and status colors may move, because
     contrast wins over spec values. Colors derived from the brand color, such as
     gradient stops and hover shades, may move. **The picked brand color itself
     never moves** (9.2). If no text color can pass on it, generation fails and
     that color cannot be on the list.
   - **Text floors.** Text pairs use the existing APCA floors: body 75, ui 60,
     incidental 45 (`TIER_THRESHOLDS`). Each pair's tier comes from what the text
     is. A tier is never lowered to make a pair pass.
   - **Edges and outlines.** These use 3:1 against the surface next to them, the
     measure the phase 5 and phase 6 non-text scripts used. Only two kinds count:
     edges needed to identify a control (resting, hover and invalid field edges)
     and focus outlines. Decorative borders, dividers, Card borders and filled
     buttons against the page are not checked, because a button's label already
     identifies it. Lime already has a `--control` color (3.84:1) that the resting
     field edge can use.
   - **Text on gradients.** Text on a gradient is checked against the colors that
     actually appear on screen: each gradient stop with the sheen and lit layers
     laid over it. The generator calculates this with plain alpha blending, and
     the worst result at each stop counts. Phase 6 shows why the raw stops are
     not enough: dark destructive buttons measured 38–47 against a floor of 60
     once rendered.
5. If any pair cannot pass for a brand color, generation fails, and that color
   cannot be on the list.
6. Write `tokens.css` for the chosen color, with a light block and a dark block.

Lime's own fixed colors already fail some of these checks, whatever the brand
color. Examples: dark destructive buttons, dark-mode descriptions on surfaces, and
the resting field edge at 1.59:1. The fixer will change them. This is expected,
because exact reference colors are not a goal.

**Brand list for Lime.** The spec has none, so the agent chooses one and lists it as
a gap. Constraints:
- It includes Lime's own `#e4f222`.
- It includes at least one dark color, such as navy, because both reference systems
  put dark text on a bright fill.
- It includes at least one mid-tone.
- It includes no red.

Lime's spec gives a separate dark-mode accent, `#cad649`. That becomes a rule that
derives the dark-mode brand color from the light one.

**Engine copy.** Copy only what generation needs from `packages/core/src/lib`: the
shade ladder (`perceptual-ramp.ts`), APCA math (`apca.ts`), the contrast fixer
(`contrast.ts`), `oklch-format.ts`, and the helpers they import. Do not copy
`derive-theme.ts`, whose rules belong to the original nxds look. The copy reads
Lime's `pairs.ts`, not the nxds `APCA_PAIRS` list, which names nxds tokens.

**Check mode.** `generate --check` generates every color on the list, runs every
pair, and confirms `tokens.css` matches the chosen color.

**Chosen color.** It is one setting, read at build time. An app carries only that
color's CSS.

### 5.5 Fixed values

Radius, fonts, spacing, motion, shadows and effects come from Lime's spec exactly.
The white and black sheen values in glows stay as literal colors. A ledger test
checks these values against the spec. It no longer checks colors.

### 5.6 Components

- **One file per component, holding behavior, anatomy and look.** Start from
  today's shared files (`packages/react/src/components/<name>/<name>.tsx`). Move
  Lime's styles in from `looks/lime.recipe.ts` and `looks/lime.css`. Remove the
  switching machinery: `active-look.ts`, the `*-visual-context.ts` files, the
  `*.recipe.ts` contracts and `bare.ts`.
- **Behavior is unchanged from today.** Radix Dialog and Radix Slot stay as
  dependencies. Inside Lime, Dialog and InputGroup import Lime's own Button and Input.
- **Anatomy is unchanged from today:** the same parts. Lime's source loading layout
  (spinner plus label) is not adopted. The centered indicator stays, because an
  anatomy change would have to go into every system.
- **Styles are written the Lime way.** Each state is written once in system style
  blocks. Variants point at tokens. There are no `data-force-*` copies. Phase 6
  produced its 192 Button states without them.
- **Variants and sizes:** only what Lime's spec defines.
  - Button: default (primary), secondary, outline, ghost, destructive, link.
    Sizes sm, default and lg (32, 40 and 48px).
  - Input: bordered.
  - Card: frame (surface) and panel (outline).
  - Dialog: sm, default and lg (384, 480 and 640px).
  - **Removed** because they were invented: Button error and dashed; Input
    borderless, ghost and mono.
  - **Not added this round:** source variants that had no slot before (Button
    solid; Card raised, glow and interactive).
- **Components and parts the spec does not define** (decided in 9.1): kept,
  styled by the agent, and listed in `GAPS.md`. These are InputGroup as a whole,
  Card's metadata, actions, rows and flush parts, and any icon-only Button sizes.
- **InputGroup is rebuilt either way.** Today it styles its input through Input's
  `mono` variant and `InputVisualContext`, and this design removes both.

### 5.7 Scope, preferences, fonts

- Lime gets its own copy of the scope, which carries light/dark and provides a
  container for dialogs. It also gets its own copy of the portal context and the
  preferences (text size, reduced motion). These come from
  `packages/react/src/looks` and `packages/react/src/preferences`.
- Light/dark uses the `.dark` class on the scope element, as today. Reduced motion
  is an explicit preference with no OS query, as today.
- Hanken Grotesk 400, 500 and 600 move from `apps/identity-lab/public/fonts/lime`
  into Lime's folder. The builder confirms which license file covers the font.

### 5.8 Build and lab

- Lime is a private workspace package, added to `pnpm-workspace.yaml`.
- Lime has its own Tailwind build, with the `nx:` prefix, reading only Lime's folder.
- Lime has its own Storybook configuration and stories. Today's single Storybook is
  in `packages/react/.storybook`.
- Lime's lab is a small app that shows every component in every state, light and
  dark, at the chosen brand color. It replaces `apps/identity-lab/src/lime-proof.tsx`.

### 5.9 Checks

- `generate --check` passes for every brand color on the list. Every text pair meets
  its APCA floor. Edges and focus outlines reach 3:1. `tokens.css` is fresh.
- The ledger test passes: non-color values match the spec.
- Stories test behavior for each component: click, keyboard, disabled, loading,
  Escape, and focus return. The accessibility scan runs on every story. Its
  color-contrast rule stays off, as today.
- Layout is checked at 390px and 1280px, and at 200% text.
- `GAPS.md` exists and lists every gap.
- Not this round: real-phone check, visual or screenshot checks.

### 5.10 What leaves the shared packages

Once Lime works on its own:

- Remove Lime's files from the shared packages:
  - `packages/react/src/components/*/looks/lime.*`
  - `packages/core/src/looks/lime/`
  - `packages/tailwind/looks/lime.css`
  - `packages/core/scripts/generate-lime.mjs`
  - the `lime:*` scripts in the root `package.json`
  - the Lime imports in `packages/react/src/index.css`
- `active-look.ts` selects Sodium again, so Sodium keeps working in the old layout
  until its own round.
- Remove Lime's proof page from the identity lab. Lime's fonts move to Lime's folder.
- `docs/phase-6` stays as history.

## 6. Constraints that still apply

- React 19 only. Everything stays local, and nothing is published (`pilot-scope.md`).
- Pre-production: no backward compatibility and no shims (`project-stage.md`).
- No environment branching. The exceptions are `prefers-color-scheme` and
  `@media (hover: hover) and (pointer: fine)` around hover-only effects
  (`no-environment-branching.md`).
- Stories are the component tests. No snapshot tests (`testing.md`,
  `testing-react.md`).
- The code-quality rules: guard clauses, extract multi-line handlers, comments only
  for non-obvious logic.
- No global selectors that target component internals. Keyframe names start with
  `nx-`.

## 7. Written rules this design changes

Update these when building is authorized:

- `.claude/rules/pilot-scope.md`:
  - "exact colors stay unchanged"
  - "Derived styles need … a recorded design review"
  - "One look is selected in source"
  - the list of active workspaces
  - the recipe architecture section
- `AUTHORING.md`:
  - step 3: keep look-local roles; do not derive colors from a seed
  - steps 4, 6 and 8: recipe contracts, derived-style review, generation commands
- `docs/plans/SODIUM-IMPLEMENTATION-PLAN.md`:
  - brand-color derivation "replaced by authored look values"
  - the look scope excludes brand-color derivation
  - the palette-only preset row
- `.claude/rules/component-owned-styling.md`: utilities are named for what they do,
  and state lives in the component's class. Lime-style blocks keep state inside
  the block.
- `.claude/rules/testing.md`: the scope table needs per-system story locations.
- `AGENTS.md`: "Button, Input, InputGroup, Card and Dialog now select Lime in source".

## 8. Calls made without explicit approval

- The `systems/lime/` location and the same layout for every system.
- The `GAPS.md` entry format.
- Drafting the standard spec template at the end of this round.
- Keeping the `--nx-` and `nx:` prefixes.
- Removing the system name from utility and keyframe names, not only token names.
- Text pairs use APCA floors 75, 60 and 45, and tiers are never lowered to pass.
  Edges and focus outlines use 3:1.
- Only control-identifying edges and focus outlines are checked, not decorative
  borders or filled buttons.
- Text on gradients is checked against the colors actually on screen, with the
  sheen and lit layers blended in.
- When a pair fails, the text, edge or outline moves first, then the color behind
  it. Fixed grays and status colors may move.
- Generation fails, and the color leaves the list, when a pair cannot pass.
- Lime's lab follows the existing rule that screen code may not restyle components
  (`no-component-appearance-overrides`).
- The constraints on Lime's brand list: Lime's own color, one dark color, one
  mid-tone, no red.
- Removing invented variants, and not adding the source variants that had no slot.
- Keeping the current loading layout.

## 9. Questions decided after the builder review

**9.1 Parts a spec does not define: keep them.** InputGroup and Card's metadata,
actions, rows and flush parts stay in Lime. Anatomy stays the same in every
system. The agent styles these parts and lists them in `GAPS.md`. Variants are
different: they are look, not anatomy, so a system offers only the variants its
spec defines.

**9.2 The brand color appears exactly as picked.** The fixer never changes the
picked brand color. If no text color can pass on it, that color cannot go on the
list. Colors derived from the brand color, such as gradient stops and hover
shades, may still move.

**9.3 Repo tooling stays shared.** The root ESLint config, the
`@nxds/eslint-plugin` that enforces the code-quality rules, the root Vitest
config, `tsconfig.base.json` and the pnpm settings stay at the repo level. They
cover every system. Widen them to include `systems/lime`. Tooling carries no look
and no behavior, so sharing it does not break "nothing shared".

## 10. Left to the builder

- The package name and exact folder names, within the layout in 5.1.
- Exact token names. Each new one is listed in `GAPS.md`.
- The contents of the rule table. Inferred rules are listed in `GAPS.md`.
- The brand list, within the constraints in 5.4.
- How the chosen brand color is set.
- Storybook and Vite configuration details.
- The order of the work.

## 11. After Lime: Sodium

Sodium follows the same layout and steps. Its styles are rewritten the Lime way:
each state once and no screenshot-only copies. Sodium's spec already describes its
color behavior in words, which feeds the rules directly. After Sodium moves, the
look code left in the shared packages is removed.
