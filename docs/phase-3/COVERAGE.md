# Phase 3 coverage and limits

The specification, its hash and pinned source JSON are unchanged. Phase 1 values
remain authoritative. Recipes choose field and panel roles separately.

| Area | Implemented and checked | Boundary |
| --- | --- | --- |
| Standalone Input | bordered/borderless/ghost; sm/default/lg; native props/ref/editing/forms; sans and technical mono roles | Native text field anatomy retained. No password visibility, search/clear/pending, copy or shortcut controller |
| States | Empty/filled, real/pinned hover and focus, invalid, invalid+focus, disabled, read-only and long value; normal-focus outer halo and invalid-focus inset edge | Read-only suppresses hover but stays focusable. Native attributes own behavior; gallery state markers only pin appearance |
| Composed field | Same surface/state implementation; inherited two variants, all addon alignments, text/icon action sizes; exact leading glyph and flush trailing icon cell | Group does not programmatically focus the control on slot clicks. Native control and action must each receive disabled. Textarea/block compositions retained, not a claim of all Sodium Input modes |
| Typography/geometry | 26/32/36 through max(size, 1lh + 8px); 7/10/11px text insets; 14/16/16px glyphs; source sans/mono typography; explicit zeros and authored borders/radius | Native mono Input uses its own mono line height. Group box uses the source sans line height while its technical control uses mono. At enlarged text their minima may therefore differ; neither is fixed-height |
| Optical slots | Glyph inset (size - glyph)/2 - 1px inside edge; 8px gaps; keycap (size - 20)/2 - 1px; action width size - 2px | Source primary action covering the outer border is not added; representative ghost icon action is covered. Existing Button variants remain available, without claiming source inline-primary behavior |
| Autofill | Actual Chrome Autofill.trigger with a fictional address; standalone bordered/borderless/ghost and composed control retain authored ink and inset fill; transparent ghost clips UA paint | Chromium headless shell lacked Autofill.enable. Final proof uses isolated headless installed Chrome, no user's browser profile. Cross-browser autofill is not certified |
| Focus | Real keyboard order input → action → Shift+Tab back; native field and outer composed box have 2px outline at 2px offset under forced colors | Uses built-in outline-hidden, no authored forced-colors query. No complete accessibility certification |
| Card | frame/panel, div default, named section asChild, h3/asChild title, metadata, 38px header minimum, 12px inset, consecutive body rules, flush CardRows, wrapping actions | Narrow header wrapping and 12ch title flex basis are deliberate adaptations. No whole-card interaction; child controls own it. No column helper introduced |
| Isolation | Existing scope lifecycle stories, nested opposite modes with independent standard text, scoped field portal reuse, no observed html attribute writes | Dialog's visuals remain inherited for Phase 4; the probe is reuse proof only |
| Preferences | Source roles, text growth at 200%, zero-duration reduced motion, density/radius/stroke/shadow attributes do not change authored geometry | Phone text remains 13/14/15px. iOS Safari may zoom below 16px; actual phone zoom/focus proof is Phase 5 |
| Recipes | Component-owned complete presentation, active source binding, no recipe-to-renderer imports; required contracts and empty bare lists | Local --nx-field-* variables carry state/geometry across group parts. Coverage follows all local definitions and scope dependencies; rendered checks establish actual resolution |

## Fixed layer and deliberate extensions

No fixed presentation classes remain in Input, InputGroup or Card renderers.
Native tags, props/ref forwarding, data markers, role=group and explicit Slot
composition remain there. InputGroupButton reuses Button behavior and selected
material; its containing field recipe owns cell geometry. InputGroupInput renders
a native input using Input's shared typography and its group control recipe.
InputGroupTextarea now renders a native textarea with the group recipe rather
than importing unrelated inherited Textarea styling; standalone Textarea is
untouched. The selected Input/Group behavior stories also run with empty visuals.

The new `mono`, Card root `asChild`/variant, CardContent padding, CardMeta and
CardRow contracts are reviewed in CONTRACT-REVIEW. There is no runtime identity
switch, CSS patch on the document root, font-family preference override or
appearance-engine import in the authored component graph.

## Original-project findings — recorded, never edited

The copied Input/InputGroup used Card's container surface and duplicated state
logic. Read-only fields could still receive hover styling. Group controls had
legacy autofill/focus overrides tied to the inherited recipe. The new copy now
uses one shared field state implementation and source-specific slots. These are
pilot appearance adaptations, not authorization to change original Nexus.

The read-only original audit still checks 2,543 files/symlinks, HEAD, branch,
status, refs and other recorded Git metadata. It excludes the binary index
comparison per the Phase 0 caveat; it never restores or writes original state.

## Still required later

Phase 4: complete Dialog recipe/anatomy/size/motion and its bare behavior checks.
Phase 5: controlled save flow, failed-save focus recovery (Button still natively
disables while pending), real-iPhone focused-field/zoom check, actual composited
contrast, screen-override lint gate, authoring/package guide and final integration.
Do not treat inherited axe's disabled color-contrast rule or a passing token
coverage test as an authored Sodium contrast audit. Phases 4–5 require separate
user authorization and separate chats.
