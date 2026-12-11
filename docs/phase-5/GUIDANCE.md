# Phase 5 guidance

On 11 December 2026 the Docs MCP tools were not exposed. The offline query
`modern-web-guidance@latest search 'accessible dialog form validation asynchronous
save focus recovery' --skill-version 2026_09_04-7de96777` returned ENOTCACHED.
No dependency was installed or upgraded for research.

Read bundled `guides/accessibility/accessible-error-announcement.md` and
`guides/ui-behaviors/platform-controls-dismiss-dialog.md` under
`.agents/skills/modern-web-guidance/`. Apply error text and `aria-invalid` together
after submission; explicit sibling labels avoid the known nested-label lint
failure. Native Radix dismissal remains; the native-dialog guide does not justify
replacing the approved primitive or adding an environment fallback.

Official fallback: [React DOM refs](https://react.dev/learn/manipulating-the-dom-with-refs)
for focusing a newly committed failure message and
[Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) for
controlled state, naming, focus trapping and focus return. Current online versions
differ from installed versions; inspected installed React type declarations and
Radix's `node_modules/@radix-ui/react-dialog/dist/index.mjs` for refs, portal
container, trapFocus and onCloseAutoFocus. The actual browser stories establish
the behavior used here.

The form's event handler owns validation and async save. A stable callback ref
focuses the failure paragraph when it mounts, after the pending button has become
enabled. An unmount cleanup invalidates late results; close/reopen does the same
in its event handler. No effect mirrors React state. Dismissal ignores the local
callback result; it does not promise to cancel a real server operation.

Pinned Input, Frame, Button and Dialog sources were reread. Their generic promise
controller, pending dismissal lock, destructive confirmation, footer Enter policy
and parent dimming are separate contracts. This small form adds none of those
to shared components. Labels/helper/error copy inherit the region body role;
the uncovered Label/Field families are not presented as Sodium recipes.

No new authored environment query, dependency upgrade or shared visual value was
added. The exact 13/14/15px field sizes, explicit motion preference and svh Dialog
cap remain. Form focus/keyboard, 200% preference, native-disabled pending recovery,
forced-color outlines and source-shared reuse are checked in Phase 5 browser
evidence. Real-phone evidence is recorded separately in PHONE.md.
