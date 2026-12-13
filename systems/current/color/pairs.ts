import type { Mode, Pair, Tier } from './engine/types.ts';
import type { ColorToken } from './rules.ts';
import type { Direction, Ladder } from './states.ts';

// Pairs and ladders name this system's own tokens, so a misspelled token fails typecheck.
type TextPair = Extract<Pair<ColorToken>, { kind: 'text' }>;

const text = (fg: ColorToken, bg: ColorToken, tier: Tier): TextPair => ({
  kind: 'text',
  fg,
  bg,
  tier,
});
const on = (
  fg: ColorToken,
  bgs: readonly ColorToken[],
  tier: Tier
): TextPair[] => bgs.map((bg) => text(fg, bg, tier));
const edges = (
  fg: ColorToken,
  bgs: readonly ColorToken[]
): Pair<ColorToken>[] => bgs.map((bg) => ({ kind: 'edge', fg, bg }));

/** The page, a frame Card, a Dialog and a panel Card. */
const SURFACES = [
  'background',
  'container',
  'popover',
  'muted',
] as const satisfies readonly ColorToken[];
/** A field at rest and focused, on hover, read-only and invalid. */
const FIELD_FILLS = [
  'control-background',
  'background-hover',
  'muted',
  'error-subtle',
] as const satisfies readonly ColorToken[];
/** The link Button's ink at rest, on hover and pressed. */
const LINK_INKS = [
  'primary-subtle-foreground',
  'primary-subtle-foreground-hover',
  'primary-subtle-foreground-active',
] as const satisfies readonly ColorToken[];

/** Each pair once: `muted` is both a surface and the read-only field fill. */
const distinct = (list: readonly Pair<ColorToken>[]) => [
  ...new Map(list.map((pair) => [JSON.stringify(pair), pair])).values(),
];

const pairList = distinct([
  // Default Button label on its rest, hover and pressed fills.
  ...on(
    'primary-foreground',
    [
      'primary-background',
      'primary-background-hover',
      'primary-background-active',
    ],
    'ui'
  ),
  // Secondary, outline, ghost and dashed labels: on the secondary fill and
  // the hover and pressed fills, then on each surface the transparent ones
  // show, where the label is checked as body text.
  ...on(
    'foreground',
    ['secondary-background', 'background-hover', 'background-active'],
    'ui'
  ),
  ...on('foreground', SURFACES, 'body'),
  // The lab's lesson status text (Completed, Current) is body-weight caption
  // text inside a lesson control: on its pressed fill. A chosen lesson is
  // outlined on the card, and its rest and hover fills are already body pairs.
  ...on('foreground', ['background-active'], 'body'),
  // Destructive Button label on its rest, hover and pressed fills.
  ...on(
    'error-foreground',
    ['error-background', 'error-background-hover', 'error-background-active'],
    'ui'
  ),
  // Error Button label on its rest, hover and pressed fills.
  ...on(
    'error-subtle-foreground',
    ['error-subtle', 'error-subtle-hover', 'error-subtle-active'],
    'ui'
  ),
  // Link Button ink in each state, body-sized, on each surface.
  ...LINK_INKS.flatMap((ink) => on(ink, SURFACES, 'body')),
  // Descriptions and metadata.
  ...on('muted-foreground', SURFACES, 'body'),
  // Error messages, below a field or in a failed-save banner.
  ...on('error-subtle-foreground', [...SURFACES, 'error-subtle'], 'body'),
  // Status text on its wash.
  text('success-subtle-foreground', 'success-subtle', 'body'),
  text('warning-subtle-foreground', 'warning-subtle', 'body'),
  // Field value, placeholder and InputGroup addon text, on each fill. Addon
  // text names the field, as a label does, so it is ui.
  ...on('foreground', FIELD_FILLS, 'body'),
  ...on('muted-foreground', FIELD_FILLS, 'incidental'),
  ...on('muted-foreground', FIELD_FILLS, 'ui'),
  // The resting field edge, the focus outline (also over a field and an
  // invalid fill), the invalid edge and the pending arc.
  ...edges('control-border', SURFACES),
  ...edges('focus-default', [
    ...SURFACES,
    'control-background',
    'error-subtle',
  ]),
  ...edges('error-border', [...SURFACES, 'error-subtle']),
  ...edges('disabled-foreground', ['disabled']),
  // The lab's active lesson marker ring, on a frame Card, where a lesson
  // rests whether chosen or not, and on the lesson's hover and pressed fills.
  ...edges('primary-subtle-foreground', [
    'container',
    'background-hover',
    'background-active',
  ]),
]);

/** Every text and edge pair the components render. Disabled text is exempt. */
export const pairs: Record<Mode, readonly Pair<ColorToken>[]> = {
  light: pairList,
  dark: pairList,
};

const order = (
  light: readonly Direction[],
  dark: readonly Direction[]
): Record<Mode, readonly Direction[]> => ({ light, dark });
/** Hover and pressed neutral washes darken in light mode and lighten in dark. */
const NEUTRAL = order(['darker', 'darker'], ['lighter', 'lighter']);
/** A field or ghost field on hover. */
const FIELD_HOVER = order(['darker'], ['lighter']);

/**
 * Rest, hover and pressed paints of every Button and Input variant. The order
 * is the recipe's own; the error and link ladders have none in the recipe.
 */
export const ladders: readonly Ladder<ColorToken>[] = [
  {
    name: 'default',
    steps: [
      'primary-background',
      'primary-background-hover',
      'primary-background-active',
    ],
    order: order(['darker', 'darker'], ['lighter', 'darker']),
  },
  {
    name: 'secondary',
    steps: ['secondary-background', 'background-hover', 'background-active'],
    order: NEUTRAL,
  },
  // Outline, ghost and dashed rest on the surface they sit on.
  ...SURFACES.map((surface) => ({
    name: `neutral on ${surface}`,
    steps: [surface, 'background-hover', 'background-active'] as const,
    order: NEUTRAL,
  })),
  {
    name: 'destructive',
    steps: [
      'error-background',
      'error-background-hover',
      'error-background-active',
    ],
    order: order(['darker', 'darker'], ['lighter', 'darker']),
  },
  {
    name: 'error',
    steps: ['error-subtle', 'error-subtle-hover', 'error-subtle-active'],
  },
  { name: 'link', steps: LINK_INKS },
  // Bordered and borderless fields share the field fill.
  {
    name: 'field',
    steps: ['control-background', 'background-hover'],
    order: FIELD_HOVER,
  },
  ...SURFACES.map((surface) => ({
    name: `ghost field on ${surface}`,
    steps: [surface, 'background-hover'] as const,
    order: FIELD_HOVER,
  })),
];
