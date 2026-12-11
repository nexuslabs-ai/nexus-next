# Phase 3 contract review — 11 December 2026

The authorized plan requires technical value roles, composed fields, metadata and
flush rows. These changes implement that anatomy rather than treating a new
recipe key as sufficient. This is implementing-agent review, not user sign-off.

- Input retains bordered/borderless/ghost and sm/default/lg, native props and refs.
  `mono` selects technical value typography without changing semantics. Its recipe
  retains root, variants and sizes and adds three mono role lists. The unused
  Phase 1 group/addon/action placeholders move into the InputGroup contract.
- InputGroup gets a complete contract for existing control, textarea, addon, text,
  action, alignments and sizes. Native child attributes drive shared box states;
  callers still disable both the control and any action. No custom password,
  copy, search controller or group focus forwarding is introduced. Existing
  block/textarea compositions stay supported but are not source-exact Input modes.
- Card retains all seven parts. As planned it gains frame/panel, root asChild and
  content padding. CardMeta (span) and CardRow (div) are explicit reusable parts
  for metadata and ruled flush rows; neither invents a landmark or interaction.
  CardTitle remains h3/asChild. A section must be explicitly named by the caller.
- Bare visuals implement every new list as empty. The single active source look
  implements every contract. Future identities must supply these presentation
  parts; new anatomy still requires component and behavior review.

Check native names/ref/form/keyboard behavior in stories under both visual sets;
check typography, state precedence, optical slots, content divisions, wrapping
and focus clearance in the production gallery. Preserve Button behavior, nested
scope/preferences and portal lifetime. No Dialog recipe work is authorized here.
