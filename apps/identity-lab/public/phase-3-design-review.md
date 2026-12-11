# Input and Frame composition review

Reviewed 11 December 2026 by the implementing agent against the pinned Input,
Frame and theme declarations. Accepted for this local Phase 3 pilot. This is
implementation review, not user sign-off or upstream Sodium approval.

## Evidence inspected

[Light desktop](fields-light-1280.png), [dark desktop](fields-dark-1280.png),
[narrow fields](fields-dark-390.png), [narrow Cards](cards-dark-390.png),
[200% narrow Cards](cards-large-390.png), and actual
[dark browser autofill](autofill-dark-390.png). Production measurements cover
1,032 field cases: both modes, 1280/390, three sizes, sans/mono, nine standalone
states for three variants and eight composed states for two variants. Real
hover/focus, read-only, invalid-focus, disabled precedence, action keyboard order
and forced-color outlines are checked separately from pinned gallery states.

| Treatment | Comparison and decision |
| --- | --- |
| Bordered | Source field fill and edge, 240ms soft transition, normal-focus outer halo, invalid-focus inset fail edge plus outer halo. Accepted; the executable source does not double the normal-focus edge inward despite its prose comment. |
| Borderless (derived) | Keeps the inset field fill but removes the resting perimeter. Hover, focus, invalid and disabled recover the same visible edge/halo as bordered. Accepted: lower resting emphasis without weakening feedback. The transparent 1px border preserves geometry. |
| Ghost (derived) | Transparent fill and edge at rest/read-only; source hover/focus fills, fail edge/halo, and disabled well fill. Unfocused invalid retains transparency. Accepted for low-emphasis inline editing with an explicit label; compared beside bordered in all nine states. Autofill clips the browser background to text, preserving a transparent ghost surface and authored ink. |
| Group | Uses the identical field surface and state rules. Source 8px gaps, size-specific glyph inset and flush icon action width are measured. All four existing addon alignments and action size keys remain; xs/sm text cells and icon-xs/icon-sm pairs now share the field's flush height. This is a deliberate adaptation of the retained Nexus API. |
| Frame/panel | Page versus warm panel fill, square 1px edge, no shadow, 38px minimum header, 12px inset, source mono name/meta, divided bodies, faint flush-row rules, wrapping 8px footer actions. Accepted in data and form compositions with no component appearance overrides. |
| Narrow/enlarged headers | Title reserves a 12ch flex basis; metadata/actions wrap before crushing it to an unreadable fragment. Long titles still truncate with their full accessible name. Header minimum stays 38px and grows with its contents. Accepted responsive adaptation; the source header itself does not wrap. |

No hover/pressed state is fabricated for Card. Root overflow stays visible so
child focus rings remain visible. Default root is a div; the data region explicitly
opts into a section named by its h4. CardTitle's default h3 and heading substitution
are separately tested. CardMeta and CardRow are the small reviewed composition
extensions described in [CONTRACT-REVIEW.md](CONTRACT-REVIEW.md).

## Corrections made during review

- At 200% text a narrow title initially collapsed to a few characters beside meta.
  The minimum flex basis now allows meta to wrap. The final enlarged capture was
  inspected; the initial capture remains as evidence of the rejected layout.
- The new dialog demo supplied a split React text array. Button's plain-string
  truncation therefore did not apply. The call site now passes one string; Button
  was not modified. Both production scripts now show no document overflow.
- Browser autofill needs more than a background-color declaration. The recipe
  layers its inset fill behind state halos and uses authored text-fill/caret color.
  Background clipping handles the transparent ghost without faking transparency
  with the page color. Full Chrome autofill is exercised with fictional data.

This review is not a composited APCA audit, screen-reader study, real-phone check,
or completion of Dialog/integration. Those limits remain explicit in coverage.
