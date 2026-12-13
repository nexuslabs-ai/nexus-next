// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { GAP_VALUES, type Values, values } from './values.ts';

const recipe = readFileSync(
  new URL('./spec/CURRENT.md', import.meta.url),
  'utf8'
);
const gaps = readFileSync(new URL('./GAPS.md', import.meta.url), 'utf8');

/** A values map's entries, with their names typed. */
const entriesOf = (map: Values) =>
  Object.entries(map) as [keyof Values, string][];

/** The recipe's px at the default text size, as rem times a preference scale. */
const remTimes = (px: number, scale: string) =>
  `calc(${px / 16}rem * ${scale})`;

/**
 * A `font` shorthand from the recipe's px size and line height. Both are
 * emitted in rem and follow the family's preference scale. `lineHeight` may
 * name the variable that holds the line height instead.
 */
function font(
  weight: number,
  size: number,
  lineHeight: number | `var(--nx-${string})`,
  family: 'sans' | 'mono' = 'sans'
): string {
  const scale = `var(--nx-${family === 'sans' ? 'ui' : 'code'}-scale)`;
  const line =
    typeof lineHeight === 'number' ? remTimes(lineHeight, scale) : lineHeight;
  return `${weight} ${remTimes(size, scale)}/${line} var(--nx-typography-family-font-${family})`;
}

/** Recipe text (an exact substring of `spec/CURRENT.md`) → the values it pins. */
const ledger: [string, Values][] = [
  [
    '| Control heights | 40 / 48 / 56px |',
    {
      '--nx-control-height-sm': '40px',
      '--nx-control-height-md': '48px',
      '--nx-control-height-lg': '56px',
    },
  ],
  [
    '| Control horizontal padding | 14 / 20 / 24px |',
    {
      '--nx-control-inset-sm': '14px',
      '--nx-control-inset-md': '20px',
      '--nx-control-inset-lg': '24px',
    },
  ],
  [
    '| Control / Card / Dialog radius | 10 / 14 / 18px |',
    {
      '--nx-radius-control': '10px',
      '--nx-radius-panel': '14px',
      '--nx-radius-sheet': '18px',
    },
  ],
  [
    '| Card padding / row gap | 20 / 16px |',
    { '--nx-card-padding': '20px', '--nx-card-gap': '16px' },
  ],
  [
    '| Dialog widths | 400 / 560 / 720px |',
    {
      '--nx-overlay-width-sm': '400px',
      '--nx-overlay-width-md': '560px',
      '--nx-overlay-width-lg': '720px',
    },
  ],
  [
    '| Dialog header, body, footer padding | 24px each |',
    { '--nx-overlay-padding': '24px' },
  ],
  [
    '| State / Dialog duration | 160 / 200ms |',
    {
      '--nx-motion-duration-fast': '160ms',
      '--nx-motion-duration-default': '200ms',
    },
  ],
  [
    'Ease: cubic-bezier(0.2, 0, 0, 1)',
    { '--nx-motion-ease-default': 'cubic-bezier(0.2, 0, 0, 1)' },
  ],
  [
    'opacity/translation (at most 4px)',
    { '--nx-motion-distance-enter': '4px' },
  ],
  [
    'DM Sans, system-ui, sans-serif',
    { '--nx-typography-family-font-sans': '"DM Sans", system-ui, sans-serif' },
  ],
  [
    'Mono fields use ui-monospace, monospace',
    { '--nx-typography-family-font-mono': 'ui-monospace, monospace' },
  ],
  [
    'body and fields 16/24px at 400',
    {
      '--nx-typography-font-body': font(400, 16, 24),
      '--nx-typography-font-code': font(400, 16, 24, 'mono'),
    },
  ],
  [
    'All field text is at least 16px in every size',
    {
      '--nx-typography-font-field':
        '400 max(16px, calc(1rem * var(--nx-ui-scale)))/max(24px, calc(1.5rem * var(--nx-ui-scale))) var(--nx-typography-family-font-sans)',
      '--nx-typography-font-field-code':
        '400 max(16px, calc(1rem * var(--nx-code-scale)))/max(24px, calc(1.5rem * var(--nx-code-scale))) var(--nx-typography-family-font-mono)',
    },
  ],
  [
    'labels/buttons 16/24px at 600',
    { '--nx-typography-font-label': font(600, 16, 24) },
  ],
  [
    'metadata 14/20px at 400',
    { '--nx-typography-font-caption': font(400, 14, 20) },
  ],
  [
    'card title 20/26px at 600',
    {
      '--nx-typography-line-height-title': remTimes(26, 'var(--nx-ui-scale)'),
      '--nx-typography-font-title': font(
        600,
        20,
        'var(--nx-typography-line-height-title)'
      ),
    },
  ],
  [
    'page title 32/38px at 600 with -0.02em tracking',
    {
      '--nx-typography-font-heading': font(600, 32, 38),
      '--nx-typography-letterspacing-heading': '-0.02em',
    },
  ],
  [
    'Keep icon glyphs at 16/20/20px and icon-label gaps at 8px',
    {
      '--nx-icon-size-sm': '16px',
      '--nx-icon-size-md': '20px',
      '--nx-icon-size-lg': '20px',
      '--nx-control-gap': '8px',
    },
  ],
  [
    'Use 4/8/12/16/24/32/48/64px spacing',
    {
      '--nx-spacing-1': '4px',
      '--nx-spacing-2': '8px',
      '--nx-spacing-3': '12px',
      '--nx-spacing-4': '16px',
      '--nx-spacing-6': '24px',
      '--nx-spacing-8': '32px',
      '--nx-spacing-12': '48px',
      '--nx-spacing-16': '64px',
    },
  ],
  ['at least 44px hit areas', { '--nx-target-size-min': '44px' }],
  ['32px numbered markers', { '--nx-step-marker-size': '32px' }],
  ['a 16:9 media slot', { '--nx-media-ratio': '16 / 9' }],
  [
    'Cap height at `calc(100svh - 64px)`',
    { '--nx-overlay-max-height': 'calc(100svh - 64px)' },
  ],
  ['fit within 16px side gutters', { '--nx-overlay-gutter': '16px' }],
  [
    'shadow 0 20px 60px rgba(0,0,0,0.22)',
    { '--nx-shadow-overlay': '0 20px 60px rgba(0,0,0,0.22)' },
  ],
  [
    'Use a 2px focus outline with 2px offset',
    { '--nx-borderwidth-focus': '2px', '--nx-focus-offset': '2px' },
  ],
  ['a 1px bordered white/dark field', { '--nx-borderwidth-default': '1px' }],
  ['2px inset danger edge', { '--nx-borderwidth-strong': '2px' }],
  ['3px inset danger edge', { '--nx-borderwidth-heavy': '3px' }],
  ['3px underline offset', { '--nx-underline-offset': '3px' }],
  ['with a 4px inset', { '--nx-field-action-inset': '4px' }],
  ['a centered 16px arc', { '--nx-pending-size': '16px' }],
];

describe('values', () => {
  it.each(ledger)('%s', (text, pinned) => {
    expect(recipe).toContain(text);
    const entries = entriesOf(pinned);
    expect(entries.length, 'pinned values').toBeGreaterThan(0);
    for (const mode of ['light', 'dark'] as const)
      for (const [name, value] of entries)
        expect(values[mode][name], `${mode} ${name}`).toBe(value);
  });

  it('emits every text size and line height in rem', () => {
    expect(recipe).toContain('Emit text sizes in rem');
    const type = entriesOf(values.light).filter(([name]) =>
      /^--nx-typography-(?:font|line-height)-/.test(name)
    );
    expect(type.length, 'type values').toBeGreaterThanOrEqual(7);
    // A field role keeps the recipe's px as a floor under its rem size, for
    // "All field text is at least 16px".
    const floor = /max\((?:16|24)px, /g;
    for (const [name, value] of type) {
      const sizes = name.startsWith('--nx-typography-font-field')
        ? value.replace(floor, 'max(')
        : value;
      expect(sizes, name).toMatch(/rem/);
      expect(sizes, name).not.toMatch(/\dpx/);
    }
  });

  it('holds only ledger values and the gap values', () => {
    const known = new Set([
      ...ledger.flatMap(([, pinned]) => Object.keys(pinned)),
      ...Object.keys(GAP_VALUES),
    ]);
    expect(known.size, 'known values').toBeGreaterThan(50);
    for (const mode of ['light', 'dark'] as const) {
      expect(
        Object.keys(values[mode]).filter((name) => !known.has(name)),
        mode
      ).toEqual([]);
      for (const [name, value] of entriesOf(GAP_VALUES))
        expect(values[mode][name], `${mode} ${name}`).toBe(value);
    }
  });

  it('records every gap value in GAPS.md', () => {
    const names = Object.keys(GAP_VALUES);
    expect(names.length, 'gap values').toBeGreaterThanOrEqual(3);
    for (const name of names) expect(gaps).toContain(`\`${name}\``);
  });
});
