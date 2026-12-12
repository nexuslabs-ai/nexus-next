import { differenceEuclidean } from 'culori';

import { seedOklch } from './engine/ramp.ts';
import type { Mode, TokenMap } from './engine/types.ts';
import type { ColorToken } from './rules.ts';

/** OKLab distance under which two states of one control read as the same. */
export const STATE_DISTANCE = 0.02;

export type StateName = 'rest' | 'hover' | 'pressed';

export type StateRow = {
  control: string;
  /** One fill, or each surface a transparent fill shows. */
  rest: readonly ColorToken[];
  hover: ColorToken;
  pressed?: ColorToken;
  /** The states from lightest to darkest. */
  order: Record<Mode, readonly StateName[]>;
};

const SURFACES = ['background', 'container', 'muted'] as const;
const LIGHT_DOWN = ['rest', 'hover', 'pressed'] as const;
const DARK_UP = ['pressed', 'hover', 'rest'] as const;
const DARK_ACTION = ['hover', 'rest', 'pressed'] as const;

/** A Button variant that shows the neutral hover and pressed fills. */
function neutralButton(control: string, rest: readonly ColorToken[]): StateRow {
  return {
    control,
    rest,
    hover: 'background-hover',
    pressed: 'background-active',
    order: { light: LIGHT_DOWN, dark: DARK_UP },
  };
}

function input(control: string, rest: readonly ColorToken[]): StateRow {
  return {
    control,
    rest,
    hover: 'background-hover',
    order: { light: ['rest', 'hover'], dark: ['hover', 'rest'] },
  };
}

export const states: readonly StateRow[] = [
  {
    control: 'Button default',
    rest: ['primary-background'],
    hover: 'primary-background-hover',
    pressed: 'primary-background-active',
    order: { light: LIGHT_DOWN, dark: DARK_ACTION },
  },
  neutralButton('Button secondary', ['muted']),
  neutralButton('Button outline', SURFACES),
  neutralButton('Button ghost', SURFACES),
  neutralButton('Button dashed', SURFACES),
  neutralButton('Button link', SURFACES),
  {
    control: 'Button destructive',
    rest: ['error-background'],
    hover: 'error-background-hover',
    pressed: 'error-background-active',
    order: { light: LIGHT_DOWN, dark: DARK_ACTION },
  },
  {
    control: 'Button error',
    rest: ['error-subtle'],
    hover: 'error-subtle-hover',
    pressed: 'error-subtle-active',
    order: { light: LIGHT_DOWN, dark: DARK_UP },
  },
  input('Input bordered', ['control-background']),
  input('Input borderless', ['control-background']),
  input('Input mono', ['control-background']),
  input('Input ghost', SURFACES),
];

const distance = differenceEuclidean('oklab');

function color(map: TokenMap, token: string): string {
  const value = map[token];
  if (value === undefined) throw new Error(`states: missing token '${token}'`);
  return value;
}

/** The row's states on one rest fill, with their colors. */
function fillsOf(
  row: StateRow,
  rest: ColorToken,
  map: TokenMap
): [StateName, string][] {
  const fills: [StateName, string][] = [
    ['rest', color(map, rest)],
    ['hover', color(map, row.hover)],
  ];
  if (row.pressed !== undefined)
    fills.push(['pressed', color(map, row.pressed)]);
  return fills;
}

/**
 * Checks every Button and Input state pair: neighbours at least 0.02 apart in
 * OKLab, and OKLCH lightness in the row's order. Neighbours are rest–hover,
 * hover–pressed and rest–pressed. Throws when `states` is empty.
 */
export function checkStates(palette: Record<Mode, TokenMap>): {
  checked: number;
  failures: string[];
} {
  if (states.length === 0) throw new Error('states: the table is empty');
  let checked = 0;
  const failures: string[] = [];
  for (const mode of ['light', 'dark'] as const)
    for (const row of states)
      for (const rest of row.rest) {
        const name = `${mode} ${row.control}${row.rest.length > 1 ? ` on ${rest}` : ''}`;
        const fills = new Map(fillsOf(row, rest, palette[mode]));
        const names = [...fills.keys()];
        names.forEach((first, i) =>
          names.slice(i + 1).forEach((second) => {
            checked++;
            const apart = distance(
              fills.get(first) ?? '',
              fills.get(second) ?? ''
            );
            if (apart < STATE_DISTANCE)
              failures.push(
                `${name}: ${first}–${second} ${apart.toFixed(3)} < ${STATE_DISTANCE}`
              );
          })
        );
        row.order[mode].slice(1).forEach((later, i) => {
          const earlier = row.order[mode][i] as StateName;
          const lighter = seedOklch(fills.get(earlier) ?? '').l;
          const darker = seedOklch(fills.get(later) ?? '').l;
          if (lighter > darker) return;
          failures.push(`${name}: ${later} is not darker than ${earlier}`);
        });
      }
  return { checked, failures };
}
