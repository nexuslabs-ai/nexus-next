# Phase 5 contract review

No Button, Input, InputGroup, Card, Dialog, recipe or scope contract changes.
The pipeline example composes those families without appearance overrides.

- `PipelineSettings` is a source-only composition with a required
  `onSave({ name, destination }): Promise<void>` callback. It starts with a local
  pipeline fixture and owns saved values, draft, validation, open state and save
  status. It is not exported as a generic application persistence controller.
- Save trims values, requires a name and schema.table destination, prevents
  ordinary repeat activation while pending, and leaves the fields read-only.
  Success updates the summary, closes and returns focus through Radix. Failure
  preserves edits and focuses its newly mounted alert; Tab reaches Cancel/Save.
- Cancel, Escape, close and backdrop remain ordinary dismissal paths while
  pending. A session counter ignores late resolution/rejection after dismissal,
  reopening or unmount. It cannot cancel external server side effects; the lab
  callback is local only. No global async lock or destructive semantics is added.
- Label/input associations are sibling htmlFor/id pairs. Errors share the same
  state that supplies aria-invalid and aria-describedby. Error text is descriptive
  rather than color-only. Pending has status copy outside the busy form and a stable Save accessible name,
  so the busy form does not suppress the sibling live status.
- The lab checkbox injects one failed save, then resets, so retry can succeed with
  the same edits. Production-browser checks and stories cover keyboard activation of Save;
  no source footer Enter policy is implemented.
- The appearance lint rule applies to identity-lab and this composition. It
  resolves direct named/namespace imports and aliases, checks direct asChild
  children, and allows explicit layout class strings. Inline styles, opaque
  dynamic classes and spread props on covered parts fail closed. This is a
  source-authoring guard, not a security sandbox or whole-program CSS analysis:
  external global styles, re-export wrappers and unreviewed new abstractions still
  require review. The existing source checks and production reuse proof complement it.

Original Nexus implications: native-disabled pending can remove focus. A real
form there needs its own failed-result focus recovery and stale-result policy.
Those observations are recorded here; original Nexus has not been edited.
