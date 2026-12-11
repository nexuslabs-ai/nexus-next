import type { Mode, Pair, Tier } from './engine/types.ts';
import type { ColorToken } from './rules.ts';

// Pairs name Lime's own tokens, so a misspelled token fails typecheck.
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

const GLOW_STATES = [
  { state: '', bloom: 'bloom' },
  { state: '-lit', bloom: 'bloom-lit' },
  { state: '-press', bloom: 'bloom' },
] as const;

/**
 * A glow Button label on its fill, then on each state's gradient twice: on the
 * bare stops, which sit behind the label's middle, and under the bloom, which
 * stands in for the white sheen over the label's top. The worse result counts.
 */
function glowLabel(family: 'primary' | 'error'): TextPair[] {
  const fg: ColorToken = `${family}-foreground`;
  return [
    text(fg, `${family}-background`, 'ui'),
    ...GLOW_STATES.flatMap(({ state, bloom }): TextPair[] => {
      const stops: ColorToken[] = [
        `${family}-glow-from${state}`,
        `${family}-glow-to${state}`,
      ];
      const sheen: ColorToken = `${family}-glow-${bloom}`;
      return [
        text(fg, stops, 'ui'),
        { ...text(fg, stops, 'ui'), layers: [sheen] },
      ];
    }),
  ];
}

/** The page, a Card and a Dialog. */
const SURFACES: readonly ColorToken[] = ['background', 'container', 'popover'];

const pairList: readonly (TextPair | EdgePair)[] = [
  ...glowLabel('primary'),
  ...glowLabel('error'),
  // Body text, titles, and ghost, outline and link labels.
  ...SURFACES.map((bg) => text('foreground', bg, 'body')),
  // Card and Dialog descriptions.
  ...SURFACES.map((bg) => text('muted-foreground', bg, 'body')),
  // Card and Dialog metadata.
  ...SURFACES.map((bg) => text('muted-foreground-subtle', bg, 'incidental')),
  // Error messages, which take a field description's place.
  ...SURFACES.map((bg) => text('error-subtle-foreground', bg, 'body')),
  // Secondary Button at rest and on hover; ghost Button on hover.
  text('foreground', 'secondary-background', 'ui'),
  text('foreground', 'secondary-background-hover', 'ui'),
  // Field value, then InputGroup addon text. The placeholder shares the addon
  // color, so the stricter ui pair covers it too.
  text('foreground', 'control-background', 'body'),
  text('muted-foreground-subtle', 'control-background', 'ui'),
  // Resting, hovered and invalid field edges and the focus outline on each
  // surface, then the invalid edge on the field's own fill.
  ...SURFACES.flatMap((bg) => [
    edge('control-border', bg),
    edge('control-border-hover', bg),
    edge('error-subtle-foreground', bg),
    edge('focus-default', bg),
  ]),
  edge('error-subtle-foreground', 'control-background'),
];

/** Every text and edge pair the components render. Disabled controls are exempt. */
export const pairs: Record<Mode, readonly Pair[]> = {
  light: pairList,
  dark: pairList,
};
