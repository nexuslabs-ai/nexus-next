import { differenceEuclidean } from 'culori';

import { isOpaque } from './engine/measure.ts';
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

type Fills = ReadonlyMap<StateName, string>;

/** The token's color. Throws when it is missing or translucent: states are measured opaque. */
function color(map: TokenMap, token: string, where: string): string {
  const value = map[token];
  if (value === undefined)
    throw new Error(`states: ${where} is missing token '${token}'`);
  if (!isOpaque(value))
    throw new Error(
      `states: ${where} needs an opaque '${token}', got '${value}'`
    );
  return value;
}

/** The row's states on one rest fill, with their colors. */
function fillsOf(
  row: StateRow,
  rest: ColorToken,
  map: TokenMap,
  mode: Mode
): Fills {
  const where = `${mode} ${row.control}`;
  const fills = new Map<StateName, string>([
    ['rest', color(map, rest, where)],
    ['hover', color(map, row.hover, where)],
  ]);
  if (row.pressed !== undefined)
    fills.set('pressed', color(map, row.pressed, where));
  return fills;
}

function fillOf(fills: Fills, state: StateName, name: string): string {
  const fill = fills.get(state);
  if (fill === undefined)
    throw new Error(`states: ${name} has no ${state} fill`);
  return fill;
}

/** One failure line for each pair of states under `STATE_DISTANCE`, and how many pairs it measured. */
function distanceFailures(
  name: string,
  fills: Fills
): { checked: number; failures: string[] } {
  const names = [...fills.keys()];
  const pairs = names.flatMap((first, i) =>
    names.slice(i + 1).map((second) => [first, second] as const)
  );
  const failures = pairs.flatMap(([first, second]) => {
    const apart = distance(
      fillOf(fills, first, name),
      fillOf(fills, second, name)
    );
    if (apart >= STATE_DISTANCE) return [];
    return [
      `${name}: ${first}–${second} ${apart.toFixed(3)} < ${STATE_DISTANCE}`,
    ];
  });
  return { checked: pairs.length, failures };
}

/** One failure line for each adjacent pair of `order` whose lightness is not falling. Throws for a state with no fill. */
export function orderFailures(
  name: string,
  order: readonly StateName[],
  fills: Fills
): string[] {
  return order.slice(1).flatMap((later, i) => {
    const earlier = order[i] as StateName;
    const lighter = seedOklch(fillOf(fills, earlier, name)).l;
    const darker = seedOklch(fillOf(fills, later, name)).l;
    if (lighter > darker) return [];
    return [`${name}: ${later} is not darker than ${earlier}`];
  });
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
        const fills = fillsOf(row, rest, palette[mode], mode);
        const apart = distanceFailures(name, fills);
        checked += apart.checked;
        failures.push(
          ...apart.failures,
          ...orderFailures(name, row.order[mode], fills)
        );
      }
  return { checked, failures };
}
