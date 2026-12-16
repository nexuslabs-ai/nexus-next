import type { Mode, Pair, Tier } from './engine/types.ts';
import type { ColorToken } from './rules.ts';

// Pairs name this system's own tokens, so a misspelled token fails typecheck.
type TextPair = Extract<Pair<ColorToken>, { kind: 'text' }>;

const text = (fg: ColorToken, bg: ColorToken, tier: Tier): TextPair => ({
  kind: 'text',
  fg,
  bg,
  tier,
});
const edge = (fg: ColorToken, bg: ColorToken): Pair<ColorToken> => ({
  kind: 'edge',
  fg,
  bg,
});

/** The page, a frame Card or Dialog, and a panel Card. */
const SURFACES: readonly ColorToken[] = ['background', 'container', 'muted'];
/**
 * A field at rest, on hover and invalid. A read-only field sits on `muted`, a
 * surface, so its text pairs are the body pairs on `muted`.
 */
const FIELD_FILLS: readonly ColorToken[] = [
  'control-background',
  'background-hover',
  'error-subtle',
];

const pairList: readonly Pair<ColorToken>[] = [
  // Body text, descriptions, hints and metadata, then error messages.
  ...SURFACES.flatMap((bg) => [
    text('foreground', bg, 'body'),
    text('muted-foreground', bg, 'body'),
    text('error-subtle-foreground', bg, 'body'),
  ]),
  // Field values at rest, on hover and invalid.
  ...FIELD_FILLS.map((bg) => text('foreground', bg, 'body')),

  // Default Button at rest, on hover and held.
  text('primary-foreground', 'primary-background', 'ui'),
  text('primary-foreground', 'primary-background-hover', 'ui'),
  text('primary-foreground', 'primary-background-active', 'ui'),
  // Secondary, outline, ghost and dashed Buttons on hover and held. Their rest
  // is the body text on each surface.
  text('foreground', 'background-hover', 'ui'),
  text('foreground', 'background-active', 'ui'),
  // Destructive Button at rest, on hover and held.
  text('error-foreground', 'error-background', 'ui'),
  text('error-foreground', 'error-background-hover', 'ui'),
  text('error-foreground', 'error-background-active', 'ui'),
  // Error Button at rest, on hover and held. Its rest is also the error status
  // label.
  text('error-subtle-foreground', 'error-subtle', 'ui'),
  text('error-subtle-foreground', 'error-subtle-hover', 'ui'),
  text('error-subtle-foreground', 'error-subtle-active', 'ui'),
  // Link Button at rest on each surface, then on hover and held.
  ...SURFACES.map((bg) => text('link-foreground', bg, 'ui')),
  text('link-foreground', 'background-hover', 'ui'),
  text('link-foreground', 'background-active', 'ui'),

  // Placeholder and InputGroup prefix text on each field fill.
  ...FIELD_FILLS.map((bg) => text('muted-foreground', bg, 'ui')),
  // Status labels in the proving screen.
  text('success-subtle-foreground', 'success-subtle', 'ui'),
  text('warning-subtle-foreground', 'warning-subtle', 'ui'),

  // The resting field edge, the focus outline and the invalid edge on each
  // surface.
  ...SURFACES.flatMap((bg) => [
    edge('control-border', bg),
    edge('focus-default', bg),
    edge('error-border', bg),
  ]),
  // An InputGroup button's outline inside the shell, which rests on the field
  // fill, turns to the hover fill on hover and to the invalid fill when invalid.
  // Then the invalid edge on the invalid field's own fill, and the pending arc
  // on the pending fill.
  edge('focus-default', 'control-background'),
  edge('focus-default', 'background-hover'),
  edge('focus-default', 'error-subtle'),
  edge('error-border', 'error-subtle'),
  edge('muted-foreground', 'muted'),
];

/** Every text and edge pair the components render. Disabled controls are exempt. */
export const pairs: Record<Mode, readonly Pair<ColorToken>[]> = {
  light: pairList,
  dark: pairList,
};
