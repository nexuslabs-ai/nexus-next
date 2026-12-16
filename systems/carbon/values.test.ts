// @vitest-environment node
import { parse } from 'culori';
import { describe, expect, it } from 'vitest';

import { readRecipe } from './color/recipe.ts';
import { values } from './values.ts';

type Name = `--nx-${string}`;

const recipe = readRecipe();

/** The capture groups of `pattern` in the recipe. Throws naming the pattern when it does not match. */
function captures(pattern: RegExp): string[] {
  const found = pattern.exec(recipe);
  if (!found) throw new Error(`the recipe does not match ${pattern}`);
  return found.slice(1);
}

/** Each value of a table cell: "36 / 40 / 48px" is 36px, 40px and 48px; "20px each" is 20px. */
function cellValues(cell: string): string[] {
  const parts = cell.split(' / ');
  const unit = /^\d+(px|ms)\b/.exec(parts[parts.length - 1] ?? '')?.[1];
  if (unit === undefined) throw new Error(`no px or ms unit in '${cell}'`);
  return parts.map((part) => {
    const number = /^\d+/.exec(part)?.[0];
    if (number === undefined) throw new Error(`no number in '${part}'`);
    return `${number}${unit}`;
  });
}

/** The Geometry and motion table, as property → values. */
function geometryTable(): Record<string, string[]> {
  const section = recipe
    .split('### Geometry and motion')[1]
    ?.split(/^#{1,3} /m)[0];
  if (section === undefined)
    throw new Error('the recipe has no Geometry and motion table');
  const rows = [...section.matchAll(/^\| ([^|]+?) \| ([^|]+?) \|$/gm)]
    .map(([, property = '', cell = '']) => [property, cell] as const)
    .filter(([property]) => property !== 'Property' && property !== '---');
  return Object.fromEntries(
    rows.map(([property, cell]) => [property, cellValues(cell)])
  );
}

/** Geometry table property → the values that carry each of its values, in order. */
const GEOMETRY: Record<string, readonly Name[]> = {
  'Control heights': [
    '--nx-control-height-sm',
    '--nx-control-height-md',
    '--nx-control-height-lg',
  ],
  'Control horizontal padding': [
    '--nx-control-inset-sm',
    '--nx-control-inset-md',
    '--nx-control-inset-lg',
  ],
  'Control / Card / Dialog radius': [
    '--nx-radius-control',
    '--nx-radius-card',
    '--nx-radius-overlay',
  ],
  'Card padding / row gap': ['--nx-card-padding', '--nx-card-gap'],
  'Dialog widths': [
    '--nx-overlay-width-sm',
    '--nx-overlay-width-md',
    '--nx-overlay-width-lg',
  ],
  'Dialog header, body, footer padding': ['--nx-overlay-padding'],
  'State / Dialog duration': [
    '--nx-motion-duration-state',
    '--nx-motion-duration-overlay',
  ],
};

/** A recipe phrase and the px values that carry its numbers, in order. */
const PX_PHRASES: readonly (readonly [RegExp, readonly Name[]])[] = [
  [
    /Keep icon glyphs at (\d+)\/(\d+)\/(\d+)px/,
    ['--nx-icon-size-sm', '--nx-icon-size-md', '--nx-icon-size-lg'],
  ],
  [/icon-label gaps at (\d+)px/, ['--nx-control-gap']],
  [
    /a compact rectangle with a (\d+)px reserved edge/,
    ['--nx-borderwidth-default'],
  ],
  [
    /(\d+)px focus outline with (\d+)px offset/,
    ['--nx-borderwidth-focus', '--nx-focus-offset'],
  ],
  [/at least (\d+)px hit areas/, ['--nx-hit-area-min']],
  [/Internal buttons use ghost with (\d+)px inset/, ['--nx-input-group-inset']],
  [/a centered (\d+)px arc/, ['--nx-pending-size']],
  [
    /^\| link \| [^|\n]+ \| underline (\d+)px \| underline (\d+)px \|$/m,
    ['--nx-underline-width-hover', '--nx-underline-width-press'],
  ],
  [/with a (\d+)px underline offset/, ['--nx-underline-offset']],
  [/fit within (\d+)px side gutters/, ['--nx-overlay-gutter']],
  [
    /opacity\/translation \(at most (\d+)px\)/,
    ['--nx-motion-distance-overlay'],
  ],
];

/** A recipe phrase whose one capture is a value carried unchanged. */
const EXACT_PHRASES: readonly (readonly [RegExp, Name])[] = [
  [/Ease: (cubic-bezier\([^)]+\))/, '--nx-motion-ease-standard'],
  [/Cap height at `([^`]+)`/, '--nx-overlay-max-height'],
];

const SHADOW = /shadow is (.+?)\. No background blur/;

/** The Typography paragraph's families and roles. */
const TYPE = {
  sans: /^(Inter, [^:\n]+): body/m,
  mono: /(IBM Plex Mono, [^\n]+?) for identifiers and code only/,
  body: /body (\d+)\/(\d+)px at (\d{3})/,
  label: /labels\/buttons (\d+)\/(\d+)px at (\d{3})/,
  title: /card title (\d+)\/(\d+)px at (\d{3})/,
  heading: /page title (\d+)\/(\d+)px at (\d{3}), (-?[\d.]+em) tracking/,
  field: /Field values (\d+)\/(\d+)px/,
  caption: /Metadata (\d+)\/(\d+)px at (\d{3}), (-?[\d.]+em)/,
};

const TYPE_NAMES: readonly Name[] = [
  '--nx-typography-family-font-sans',
  '--nx-typography-family-font-mono',
  '--nx-typography-font-body',
  '--nx-typography-font-label',
  '--nx-typography-font-title',
  '--nx-typography-font-heading',
  '--nx-typography-letterspacing-heading',
  '--nx-typography-font-field',
  '--nx-typography-font-caption',
  '--nx-typography-letterspacing-caption',
];

/** Values the recipe does not give. Each has a GAPS.md entry. */
const GAP_VALUES: readonly Name[] = [
  '--nx-typography-font-field-mono',
  '--nx-typography-font-code',
  '--nx-underline-width',
  '--nx-layout-header-height',
  '--nx-motion-duration-pending',
  '--nx-z-index-modal',
  '--nx-overlay-top',
];

/** The `font` shorthand for recipe px sizes, in rem times a preference scale. */
function font(
  weight: string,
  size: string,
  lineHeight: string,
  family: 'sans' | 'mono',
  scale: 'ui' | 'code'
): string {
  const rem = (px: string) =>
    `calc(${Number(px) / 16}rem * var(--nx-${scale}-scale))`;
  return `${weight} ${rem(size)}/${rem(lineHeight)} var(--nx-typography-family-font-${family})`;
}

/** A field role: `font` at the ui scale, floored at its recipe size. */
function fieldFont(
  weight: string,
  size: string,
  lineHeight: string,
  family: 'sans' | 'mono'
): string {
  const floored = (px: string) =>
    `max(${Number(px) / 16}rem, calc(${Number(px) / 16}rem * var(--nx-ui-scale)))`;
  return `${weight} ${floored(size)}/${floored(lineHeight)} var(--nx-typography-family-font-${family})`;
}

/** Each mode's value for `name`. */
function both(name: Name): (string | undefined)[] {
  return [values.light[name], values.dark[name]];
}

describe('values', () => {
  it('maps every row of the Geometry and motion table', () => {
    const table = geometryTable();
    expect(Object.keys(table).length).toBeGreaterThan(0);
    expect(Object.keys(table).sort()).toEqual(Object.keys(GEOMETRY).sort());
  });

  it.each(Object.entries(GEOMETRY))('%s carries over', (property, names) => {
    const recipeValues = geometryTable()[property] ?? [];
    expect(recipeValues).toHaveLength(names.length);
    names.forEach((name, i) =>
      expect(both(name), name).toEqual([recipeValues[i], recipeValues[i]])
    );
  });

  it.each(
    PX_PHRASES.map(
      ([pattern, names]) => [String(pattern), pattern, names] as const
    )
  )('%s carries over', (_, pattern, names) => {
    const numbers = captures(pattern);
    expect(numbers).toHaveLength(names.length);
    names.forEach((name, i) =>
      expect(both(name), name).toEqual([`${numbers[i]}px`, `${numbers[i]}px`])
    );
  });

  it.each(EXACT_PHRASES.map(([pattern, name]) => [name, pattern] as const))(
    '%s carries over',
    (name, pattern) => {
      const [value] = captures(pattern);
      expect(both(name)).toEqual([value, value]);
    }
  );

  it('carries the Dialog shadow, its color compared after parsing', () => {
    const split = (shadow: string) => {
      const found = /^(.+?) (rgba?\(.+\))$/.exec(shadow);
      if (!found) throw new Error(`cannot split shadow '${shadow}'`);
      return { lengths: found[1], color: parse(found[2] ?? '') };
    };
    const [source = ''] = captures(SHADOW);
    for (const value of both('--nx-shadow-overlay')) {
      const emitted = split(value ?? '');
      expect(emitted.lengths).toBe(split(source).lengths);
      expect(emitted.color).toEqual(split(source).color);
      expect(emitted.color).toBeDefined();
    }
  });

  it('carries both font families', () => {
    const [sans] = captures(TYPE.sans);
    const [mono = ''] = captures(TYPE.mono);
    expect(both('--nx-typography-family-font-sans')).toEqual([sans, sans]);
    for (const value of both('--nx-typography-family-font-mono'))
      expect(value?.replace(/"/g, '')).toBe(mono);
  });

  it('carries every type role in rem at the ui scale', () => {
    const [bodySize = '', bodyLine = '', bodyWeight = ''] = captures(TYPE.body);
    const [labelSize = '', labelLine = '', labelWeight = ''] = captures(
      TYPE.label
    );
    const [titleSize = '', titleLine = '', titleWeight = ''] = captures(
      TYPE.title
    );
    const [headSize = '', headLine = '', headWeight = '', headTracking] =
      captures(TYPE.heading);
    const [fieldSize = '', fieldLine = ''] = captures(TYPE.field);
    const [capSize = '', capLine = '', capWeight = '', capTracking] = captures(
      TYPE.caption
    );
    const expected: [Name, string | undefined][] = [
      [
        '--nx-typography-font-body',
        font(bodyWeight, bodySize, bodyLine, 'sans', 'ui'),
      ],
      [
        '--nx-typography-font-label',
        font(labelWeight, labelSize, labelLine, 'sans', 'ui'),
      ],
      [
        '--nx-typography-font-title',
        font(titleWeight, titleSize, titleLine, 'sans', 'ui'),
      ],
      [
        '--nx-typography-font-heading',
        font(headWeight, headSize, headLine, 'sans', 'ui'),
      ],
      ['--nx-typography-letterspacing-heading', headTracking],
      // The recipe gives field values no weight, so they take body's.
      // "All field text is at least 16px in every size", so it never shrinks.
      [
        '--nx-typography-font-field',
        fieldFont(bodyWeight, fieldSize, fieldLine, 'sans'),
      ],
      [
        '--nx-typography-font-caption',
        font(capWeight, capSize, capLine, 'sans', 'ui'),
      ],
      ['--nx-typography-letterspacing-caption', capTracking],
    ];
    for (const [name, value] of expected)
      expect(both(name), name).toEqual([value, value]);
  });

  it('derives the gap values from recipe values', () => {
    const [bodySize = '', bodyLine = '', bodyWeight = ''] = captures(TYPE.body);
    const [fieldSize = '', fieldLine = ''] = captures(TYPE.field);
    const [, titleLine = ''] = captures(TYPE.title);
    const padding = Number.parseInt(values.light['--nx-card-padding'] ?? '');
    const derived: [Name, string][] = [
      [
        '--nx-typography-font-field-mono',
        fieldFont(bodyWeight, fieldSize, fieldLine, 'mono'),
      ],
      [
        '--nx-typography-font-code',
        font(bodyWeight, bodySize, bodyLine, 'mono', 'code'),
      ],
      // The Card header: padding, a title line, padding.
      [
        '--nx-layout-header-height',
        `${padding + Number(titleLine) + padding}px`,
      ],
    ];
    for (const [name, value] of derived)
      expect(both(name), name).toEqual([value, value]);
    expect(both('--nx-layout-header-height')).toEqual(['56px', '56px']);
  });

  it('holds only recipe values and the listed gap values', () => {
    const known = new Set<string>([
      ...Object.values(GEOMETRY).flat(),
      ...PX_PHRASES.flatMap(([, names]) => names),
      ...EXACT_PHRASES.map(([, name]) => name),
      '--nx-shadow-overlay',
      ...TYPE_NAMES,
      ...GAP_VALUES,
    ]);
    for (const mode of ['light', 'dark'] as const) {
      expect(Object.keys(values[mode]).length, mode).toBeGreaterThan(0);
      expect(
        Object.keys(values[mode]).filter((name) => !known.has(name)),
        mode
      ).toEqual([]);
      for (const name of known)
        expect(values[mode], `${mode} ${name}`).toHaveProperty([name]);
    }
  });
});
