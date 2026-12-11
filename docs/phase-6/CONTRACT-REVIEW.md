# Lime contract review — 11 December 2026

Implementing-agent review. No required key, variant, part, public prop or renderer
anatomy was added. All eight Button variants, six Button sizes, three Input
variants/sizes, InputGroup parts and action sizes, two Card treatments and three
Dialog sizes have complete typed recipes. Five recipes are selected in source;
there is no runtime identity registry. The composition and scope/portal/preference
implementation are unchanged. Dialog's size comment is now identity-neutral.

The reference was read independently from Lime Markdown and registry declarations,
using AUTHORING.md and the existing contracts. Sodium's manifest was a provenance
lead only. Sodium's generator and coverage code were inspected as infrastructure,
not used as the visual specification. Sodium recipes were not copied into Lime.

- Pending: the existing indicator span supports a CSS arc, not upstream's
  spinner-plus-label stack. Keep centered replacement and native-disabled behavior,
  label opacity (not visibility) and the existing accessible name. Exact upstream
  pending anatomy/focus would need explicit component work. Do not claim it here.
- Close: the existing header child can be positioned at the panel corner. Keep
  its DOM order and accessible name, use the source 32px ghost control and 20px
  shared glyph. No anatomy extension is needed for this placement.
- Dialog body: the shared scrollport remains, with source 16px spacing and a
  visible header/footer. The source whole-panel scroll and dvh cap are deliberately
  not adopted. The reviewed cap remains svh minus 64px.
- Card: frame maps to source surface and panel to outline. The retained heading,
  section opt-in, metadata, action, row and content parts stay semantic. Raised,
  glow and interactive Card are unsupported; they are not hidden behind aliases.
- InputGroup: Lime has no matching component in this pinned scope. The complete
  existing group API is an explicit derived composition of source fields/actions.
  Native labels, read-only, invalid and disabled attributes remain unchanged.
- Error and dashed Button, borderless/ghost Input and mono/code styles are derived.
  Source solid Button is unsupported because the existing secondary key already
  matches Lime secondary; it is not silently repurposed.

Normal source geometry remains exact. Minimum control heights permit text growth,
with source 20/24px line boxes scaled by explicit preferences. Group control
heights subtract the outer 2px border so a default group and native field both
measure 40px. Compact groups with embedded 32px actions can grow to fit them.

No generic Base UI behavior, financial workflow, new renderer, runtime registry,
Carbon icon package, environment detection or synthetic look was introduced.
