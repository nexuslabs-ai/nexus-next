import type { Mode, Pair, Tier } from './engine/types.ts';
import type { ColorToken } from './rules.ts';

// Pairs name this system's own tokens, so a misspelled token fails typecheck.
type TextPair = {
  kind: 'text';
  fg: ColorToken;
  bg: ColorToken | readonly ColorToken[];
  tier: Tier;
  layers?: readonly ColorToken[];
};
type EdgePair = { kind: 'edge'; fg: ColorToken; bg: ColorToken };

const text = (
  fg: ColorToken,
  bg: ColorToken | readonly ColorToken[],
  tier: Tier
): TextPair => ({ kind: 'text', fg, bg, tier });
const edge = (fg: ColorToken, bg: ColorToken): EdgePair => ({
  kind: 'edge',
  fg,
  bg,
});
const under = (pair: TextPair, layer: ColorToken): TextPair => ({
  ...pair,
  layers: [layer],
});

/**
 * A lit Button label on its rest, hover and held fills. Rest and hover are
 * measured bare, then under the part of their light that reaches the label.
 * Held turns the light off.
 */
function litLabel(fg: ColorToken, family: 'primary' | 'secondary'): TextPair[] {
  const rest = text(fg, `${family}-background`, 'ui');
  const hover = text(fg, `${family}-background-hover`, 'ui');
  return [
    rest,
    under(rest, `${family}-light-label`),
    hover,
    under(hover, `${family}-light-label-hover`),
    text(fg, `${family}-background-active`, 'ui'),
  ];
}

/** A label under the hover wash, then under the pressed wash. */
const washed = (pair: TextPair): TextPair[] => [
  under(pair, 'background-hover'),
  under(pair, 'background-active'),
];

const destructiveLabel = text('error-subtle-foreground', 'error-subtle', 'ui');

/** The page, a Card and a Dialog. */
const SURFACES: readonly ColorToken[] = ['background', 'container', 'popover'];
/** A field at rest, on hover and while typed in. */
const FIELD_FILLS: readonly ColorToken[] = [
  'control-background',
  'control-background-hover',
  'control-background-focus',
];

const pairList: readonly (TextPair | EdgePair)[] = [
  ...litLabel('primary-foreground', 'primary'),
  ...litLabel('foreground', 'secondary'),
  // Ghost Button at rest, then on hover and held, on each surface, then as an
  // InputGroup button on each field fill.
  ...SURFACES.map((bg) => text('muted-foreground', bg, 'ui')),
  ...SURFACES.flatMap((bg) => washed(text('foreground', bg, 'ui'))),
  ...FIELD_FILLS.map((bg) => text('muted-foreground', bg, 'ui')),
  ...FIELD_FILLS.flatMap((bg) => washed(text('foreground', bg, 'ui'))),
  // Destructive Button at rest, then on hover and held.
  destructiveLabel,
  ...washed(destructiveLabel),
  // Body text and titles.
  ...SURFACES.map((bg) => text('foreground', bg, 'body')),
  // Card and Dialog descriptions.
  ...SURFACES.map((bg) => text('muted-foreground', bg, 'body')),
  // Card and Dialog metadata.
  ...SURFACES.map((bg) => text('muted-foreground-subtle', bg, 'incidental')),
  // Error messages, which take a field description's place.
  ...SURFACES.map((bg) => text('error-subtle-foreground', bg, 'body')),
  // Field value, then the placeholder and InputGroup addon text, which share
  // one color, on the field at rest, on hover and while typed in.
  ...FIELD_FILLS.map((bg) => text('foreground', bg, 'body')),
  ...FIELD_FILLS.map((bg) => text('muted-foreground-subtle', bg, 'ui')),
  // Resting, hovered, focused and invalid field edges and the focus outline on
  // each surface, then the invalid edge on the field's own fill.
  ...SURFACES.flatMap((bg) => [
    edge('control-border', bg),
    edge('control-border-hover', bg),
    edge('control-border-focus', bg),
    edge('error-border', bg),
    edge('focus-default', bg),
  ]),
  edge('error-border', 'control-background'),
];

/** Every text and edge pair the components render. Disabled controls are exempt. */
export const pairs: Record<Mode, readonly Pair[]> = {
  light: pairList,
  dark: pairList,
};
