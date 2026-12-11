# Phase 4 contract review — 11 December 2026

Implementing-agent review against the authorized Phase 4 plan and pinned Sodium
Dialog/overlay/portal sources. This is not user sign-off or upstream approval.

- Dialog keeps Radix 1.1.15 root, trigger and close; controlled/uncontrolled state,
  modal/nonmodal support, native props and refs, cancellation callbacks, naming,
  focus management and portal-container resolution stay with the primitives.
- DialogContent adds the planned `size` keys sm/default/lg (400/480/640px maxima).
  Existing title/description/body shorthand, Fragment slot detection,
  showCloseButton, className and part exports remain. A header is generated when
  the close action is requested without an explicit header, preserving a way out
  for directly composed titles. Consumers must still supply an accessible title.
- The close action moves into DialogHeader after its children and metadata. It
  uses DialogPrimitive.Close asChild with the completed ghost/icon-sm Button.
  `aria-label="Close"` supplies its name; the glyph is decorative. The recipe
  owns placement, glyph size and the grid minimum needed for its 26px hit area.
- Header and Footer gain optional ReactNode `meta` slots with required headerMeta
  and footerMeta recipe entries. This small source-backed extension expresses
  version/count context without a screen-specific typography override. Both Sodium
  and bare recipes supply every key. No new landmark or interaction is implied.
- Header descriptions remain supported below the title row. New source-style
  examples place the description first in DialogBody. A grid allows the retained
  description contract without moving content into a different React subtree.
- DialogBody retains its existing tabIndex=0, including short bodies. Sodium's
  conditional scroll-stop observer is not imported. Body scrolling and visual
  focus clearance belong to the recipe; the tab stop is the retained keyboard
  contract. Native browser scrollbars remain.
- Footer actions reuse Button with explicit size="sm" in source-style examples.
  DialogFooter does not silently resize existing consumers' buttons.
- All Dialog presentation, including layout and motion, is selected from
  active-look.ts. Renderers hold no fixed presentation classes. Bare tests use
  empty Dialog, Button and Input lists; they do not claim visual accessibility.

No async action API, dismissal lock, footer Enter policy, destructive confirmation,
parent-dimming policy, runtime identity switch or Phase 5 save flow was introduced.
