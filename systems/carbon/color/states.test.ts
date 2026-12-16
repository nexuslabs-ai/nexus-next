// @vitest-environment node
import { differenceEuclidean } from 'culori';
import { describe, expect, it } from 'vitest';

import { brands } from './brands.ts';
import { seedOklch } from './engine/ramp.ts';
import { generatePalette } from './palette.ts';
import { readRecipePalette, RECIPE_ROLES } from './recipe.ts';
import {
  checkStates,
  orderFailures,
  STATE_DISTANCE,
  states,
} from './states.ts';

const deltaE = differenceEuclidean('oklab');

describe('checkStates', () => {
  it("keeps every variant's states apart for every brand", () => {
    let checked = 0;
    for (const { name, value } of brands) {
      const result = checkStates(generatePalette(value));
      expect(result.failures, name).toEqual([]);
      checked += result.checked;
    }
    expect(checked).toBeGreaterThan(200);
  });

  it('takes each order from the recipe palette where the recipe changes the fill', () => {
    const recipe = readRecipePalette();
    const roleOf = (token: string) =>
      Object.entries(RECIPE_ROLES).find(([, tokens]) =>
        tokens.some((candidate) => candidate === token)
      )?.[0];
    let compared = 0;
    for (const row of states)
      for (const rest of row.rest) {
        const roles = Object.entries({
          rest,
          hover: row.hover,
          pressed: row.pressed,
        }).flatMap(([state, token]) =>
          token === undefined ? [] : ([[state, roleOf(token)]] as const)
        );
        if (roles.some(([, role]) => role === undefined)) continue;
        if (new Set(roles.map(([, role]) => role)).size !== roles.length)
          continue;
        for (const mode of ['light', 'dark'] as const) {
          const lightness = (state: string) => {
            const role = roles.find(([name]) => name === state)?.[1] ?? '';
            return seedOklch(recipe[mode][role] ?? '').l;
          };
          const sorted = roles
            .map(([state]) => state)
            .sort((a, b) => lightness(b) - lightness(a));
          expect(sorted, `${mode} ${row.control} on ${rest}`).toEqual([
            ...row.order[mode],
          ]);
        }
        compared++;
      }
    expect(compared).toBeGreaterThanOrEqual(6);
  });

  it('error and link variants change fill on hover and press for every brand', () => {
    for (const { value } of brands) {
      const palette = generatePalette(value);
      for (const mode of ['light', 'dark'] as const) {
        expect(
          deltaE(
            palette[mode]['error-subtle'] ?? '',
            palette[mode]['error-subtle-hover'] ?? ''
          )
        ).toBeGreaterThanOrEqual(STATE_DISTANCE);
        expect(
          deltaE(
            palette[mode]['error-subtle-hover'] ?? '',
            palette[mode]['error-subtle-active'] ?? ''
          )
        ).toBeGreaterThanOrEqual(STATE_DISTANCE);
      }
    }
    expect(states.find((row) => row.control === 'Button link')?.hover).toBe(
      'background-hover'
    );
  });

  it('reports a collapsed state', () => {
    const palette = generatePalette('#a7352a');
    palette.light['primary-background-hover'] =
      palette.light['primary-background'] ?? '';
    expect(checkStates(palette).failures).toContainEqual(
      expect.stringMatching(/^light Button default: rest–hover 0\.000 < 0\.02$/)
    );
  });

  it('reports an inverted order', () => {
    const palette = generatePalette('#a7352a');
    [palette.dark['background-hover'], palette.dark['background-active']] = [
      palette.dark['background-active'] ?? '',
      palette.dark['background-hover'] ?? '',
    ];
    expect(
      checkStates(palette).failures.some((line) =>
        /^dark Button secondary: .* is not (lighter|darker)/.test(line)
      )
    ).toBe(true);
  });

  it('names the surface of a transparent rest', () => {
    const palette = generatePalette('#a7352a');
    palette.light['background-hover'] = palette.light.container ?? '';
    expect(checkStates(palette).failures).toContainEqual(
      expect.stringMatching(/^light Button ghost on container: rest–hover /)
    );
  });

  it('refuses a translucent fill', () => {
    const palette = generatePalette('#a7352a');
    palette.dark['primary-background-hover'] = 'rgba(255,255,255,0.5)';
    expect(() => checkStates(palette)).toThrow(
      /states: dark Button default needs an opaque 'primary-background-hover', got 'rgba\(255,255,255,0\.5\)'/
    );
  });

  it('refuses an order that names a state with no fill', () => {
    const fills = new Map([
      ['rest', '#ffffff'],
      ['hover', '#eeeeee'],
    ] as const);
    expect(() =>
      orderFailures('light Input demo', ['rest', 'hover', 'pressed'], fills)
    ).toThrow('states: light Input demo has no pressed fill');
  });
});
