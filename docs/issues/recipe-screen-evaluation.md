# Evaluate recipe reliability through complete screens across design systems

## Problem

The project aims to create distinct design systems from recipes and use those systems to build cohesive product screens. Existing generators, component stories and contrast checks establish useful technical properties, but they do not establish screen quality or whether another implementation can reproduce a recipe without undocumented art direction.

Sodium has a settings-flow proof; Lime primarily has a component gallery. Carbon, Ledger and Current are recipe proposals rather than validated implementations. Distribution, registries and installation workflows are outside this task.

## Work

1. Define two realistic product-screen briefs with fixed content, data and functional requirements. Use the same briefs for each system, without forcing identical layouts. Include a primary task plus empty, loading, error and success states where relevant.
2. Agree on evaluation criteria before building: recognizable visual identity, information hierarchy, composition, density, consistency across screens, interaction clarity, responsive behavior and accessibility. Distinguish subjective visual review from automated correctness checks.
3. Start with Sodium and Lime. Separate two questions: whether a recipe can create a coherent system, and whether an implemented system can support new screens. For the first, use an isolated recipe-only implementation exercise without consulting the existing implementation or upstream code; record the recipe revision and all supplied context. Reuse existing components for the second exercise.
4. Build the first screen for both systems. Record missing instructions, inferred decisions, extra prompts, implementation time and manual corrections. Preserve the initial result for comparison with the corrected result.
5. Use the second screen to check transfer: can the same system produce a new composition with consistent identity and little additional direction? Keep its brief out of recipe tuning until this check.
6. Inspect rendered desktop and mobile screens with realistic and long content, enlarged text and keyboard interaction. Run applicable component, contrast, lint, typecheck and build checks. Passing automated checks does not substitute for visual review.
7. Explain each weakness as a recipe gap, implementation defect or missing screen-composition guidance. Revise only the relevant source of guidance. Do not add infrastructure to compensate for unclear design instructions.

## Acceptance

- [ ] Both systems complete the same two briefs with functional flows and relevant states.
- [ ] Side-by-side rendered evidence makes visual differences and within-system consistency reviewable.
- [ ] Evaluation uses criteria recorded before implementation; identity is assessed beyond palette changes.
- [ ] Recipe-only reproduction and screen composition results are reported separately.
- [ ] Initial outputs, corrections and additional art direction are recorded; claims of reliability reflect that intervention.
- [ ] The second screen's result shows whether guidance transfers beyond the first showcase.
- [ ] Recipe changes address observed failures; unresolved issues are explicit.
- [ ] Existing phone and contrast acceptance gates are not implicitly marked complete.

## Non-goals

Publishing packages, a JSON registry, installation tooling, recreating upstream source archives, or implementing every proposed design system. Keep evidence compact and attached to this issue or the implemented screens rather than adding another hierarchy of planning files.
