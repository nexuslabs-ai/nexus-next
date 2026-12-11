# Phase 4 coverage and deliberate differences

| Area | Implemented and checked | Limits / adaptation |
| --- | --- | --- |
| Panel | Both modes; 400/480/640px; width viewport minus 32px; height svh minus 64px; 1px line, square, panel fill, no shadow | Uses svh instead of source dvh per pilot policy. Centered with fixed inset + auto margins rather than transforms, preserving fixed-position descendant behavior |
| Header | 38px minimum, 12px inset/gap, 13/20 mono title, 12/16 mono meta, 26px ghost close and 16px glyph | Grid supports the retained header-description composition. Source-style examples place description first in body. Long title truncates but its accessible name remains complete |
| Body/description | 12px inset/gap, 14/20 sans, text-1/text-2, 60ch description measure, independent native scrolling, inset focus outline | Retained tabIndex=0 also applies to short bodies; no source scroll observer. 12px scroll-padding keeps focused controls clear of the scrollport edge |
| Footer | 12px inset, 8px gap, top rule, wrapping, leading 12/16 metadata; shared 26px Buttons in examples | Existing Button size choices are preserved; no footer Enter policy or default-action controller |
| Motion | 160ms entry/120ms exit, opacity only; panel house ease-out/in; scrim cubic-bezier(0,0,0.2,1) both ways | Radix Presence needs an inert exit animation alongside transitions. No Base UI markers, no modal scale, no global timer. Explicit reduced-motion duration becomes zero |
| Keyboard/lifetime | Tab/Shift+Tab wrap, Escape/close/backdrop, return focus, repeated lifetime, reopening during exit, no stale scrim/scroll lock/focus guards | Ordinary Radix behavior. No source pointer-aware autofocus, generic async lock, destructive confirmation or exact parent-dimming policy |
| Isolation | Existing stable portal host; matching mode/owner, nested opposite mode with independent standard text/reduced motion, no html writes | This is mode/preference isolation within one active identity, not simultaneous runtime identity switching |
| State fixtures | Invalid field, read-only/pending field + shared pending Button, alert failure, status success | Explicit examples only. Dismissal remains ordinary even while the fixture says pending. No source async/error-row controller or failed-save recovery claim |
| Recipe boundary | All parts selected in active-look, no renderer imports in recipes, required bare keys, static production discovery and recursive emitted-variable coverage | Bare behavior covers ten cases; overlay-pointer geometry, scrolling/motion and styled axe are separate gates. Foundation completeness alone is not visual fidelity |

The header close button initially measured 21px because Button's max-width:100%
combined with Grid's negative-margin track sizing. A recipe-owned 26px minimum
fixes the actual hit area without changing shared Button. Its final glyph inset
and hit area are measured in every production matrix case. Initial screenshots
and failed-run JSON are retained alongside the final evidence.

The initial harness also compared a field's in-progress hover shadow and queried
an aria-hidden background trigger during an interrupted exit. Final checks move
the pointer clear, await native scrolling, and retain the trigger node before
opening. These were proof corrections, not changes to primitive focus behavior.

No density, radius, shadow or border-width preference supplies the authored
geometry. Even zero margins/minima use explicit authored zero values. The
emitted-variable coverage test includes the Dialog recipe and its component-owned
presence keyframe. The authored dependency graph excludes the appearance engine.

Original Nexus is untouched. Its copied Dialog mixed presentation into the
renderer and floated the close action outside the header; those differences are
recorded here for any separately authorized original-project work. The 2,543-file
read-only audit retains the Phase 0 binary-index caveat and never restores state.

Phase 5 still owns the working settings/save flow, failed-save focus recovery,
real-iPhone zoom/focused-field proof, actual composited contrast, lab appearance
lint gate and authoring/packaging guidance. No screen-reader user study or
cross-browser certification is claimed. Phase 5 needs separate authorization.
