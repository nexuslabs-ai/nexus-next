# Authoring a design system

nexus-next holds separate design systems. Each one is built from a Markdown spec
that an agent reads. The Markdown is never parsed at runtime. Start with
AGENTS.md and the current phase authorization. Do not edit original Nexus,
configure a remote or publish.

| System | Where it lives    | How it works                                               |
| ------ | ----------------- | ---------------------------------------------------------- |
| Lime   | `systems/lime/`   | Self-contained. Colors are generated from one brand color. |
| Sodium | `systems/sodium/` | Self-contained. Colors are generated from one brand color. |

The shared packages in `packages/` are plain nxds reference code. They select no
look. New systems follow the Lime and Sodium layout and the
[spec template](docs/recipe-template.md).

## Follow the evidence

1. **Pin the source.** Read the entire visual specification and relevant retained
   source files. Keep licenses for reused code and fonts. Record conflicts
   between prose and executable declarations; do not silently invent missing
   values.
2. **List affected requirements.** Connect each prose rule, role, part, variant
   and state to its implementation and a check. Include mode, preferences,
   anatomy and behavior differences.
3. **Map roles.** Reuse semantic names where their meanings match. Fields and
   panels need different bindings. Keep roles that belong to one system local to
   that system. List every name that is not an existing nxds name in the system's
   `GAPS.md`. Write each color as a rule in `systems/<name>/color/rules.ts`. The
   generator derives every color from the brand color. Do not hand-pick colors
   per brand.
4. **Author the components.** Each component is one file in
   `systems/<name>/components/<component>/` that holds behavior, anatomy and look.
   Styles shared by states live in `systems/<name>/styles/`. Each state is
   written once. A variant points at tokens. Offer only the variants and sizes
   the spec defines. Foundations supply values and utilities, never component
   selectors.
5. **Exercise component cases.** Use story play functions for consumer behavior.
   Check CSS discovery, emitted variable dependencies, density independence and
   scoped portals.
6. **Fill gaps.** When the spec is silent, choose a value and record it in
   `systems/<name>/GAPS.md` with what was missing, what you chose and why. There
   is no review step. Parts the spec does not define stay, are styled by the
   agent and are listed in `GAPS.md`.
7. **Show every state.** There is no screen step. The system's lab in
   `systems/<name>/lab/` shows every component state. The appearance rule covers
   it: opaque class expressions, prop spreads and inline style are rejected on
   the covered components, including direct `asChild` children.
8. **Generate and check.** `pnpm <name>:generate` writes
   `systems/<name>/styles/tokens.css` for the brand color in
   `systems/<name>/brand.config.ts`. `pnpm <name>:check` generates every listed
   brand color and confirms each text pair meets its APCA floor (75, 60, 45),
   each field edge and focus outline reaches 3:1, and `tokens.css` is fresh. The
   picked brand color is never changed. If a brand color cannot pass, remove it
   from `systems/<name>/color/brands.ts`.

## Where things live

```text
docs/recipe-template.md                 Spec template for new systems
systems/<name>/spec/<NAME>.md           The system's spec
systems/<name>/GAPS.md                  Every gap the agent filled
systems/<name>/color/                   Brand list, rules, contrast pairs, color engine
systems/<name>/values.ts                Fixed non-color values
systems/<name>/generate.mjs             Generator for styles/tokens.css
systems/<name>/components/<component>/  Component file and stories
systems/<name>/styles/                  Style blocks, generated tokens and font faces
systems/<name>/fonts/                   Font files and their licenses
systems/<name>/scope/                   Light/dark scope, portal, preferences
systems/<name>/lab/                     The system's lab and layout check
docs/phase-5/                           Sodium's earlier integration and acceptance evidence
docs/phase-6/                           Lime reference proof (history)
```

## Use a system locally

Wrap components in the system's `SystemScope` from `systems/<name>/scope/`. It
sets light or dark mode and the explicit preferences. Overlays portal into a
matching element on `document.body`, so they keep both. The lab in
`systems/<name>/lab/` is the runnable example. Each system builds its own CSS and
fonts from `systems/<name>/styles/index.css`.

Systems are not published. A future distribution needs a separate name and API
decision.

## Verification and next identities

Run `pnpm build`, `pnpm typecheck`, `command pnpm run lint` and `pnpm test`.
`pnpm <name>:check` verifies generation for every brand color.
`pnpm test:<name>` runs the system's stories. `pnpm test:unit` runs its unit
tests, including fixed-value checks against its local spec. `pnpm <name>:layout`
builds the lab and checks it at 320px, phone and desktop widths and at 200%
text. Do not substitute emulation for an iPhone check or claim a screen-reader
study.
Phase 6 (`docs/phase-6`) is the history of the first Lime proof. Phases 0–5
(`docs/phase-0` to `docs/phase-5`) are the history of Sodium in the shared
packages. Sodium's real-iPhone check from Phase 5 is still open.

Keep unsupported source variants and gaps explicit. A component's behavior and
anatomy are copied into each system by hand, so make a change in every system.
Synthetic stress cases and rollout need separate authorization.
