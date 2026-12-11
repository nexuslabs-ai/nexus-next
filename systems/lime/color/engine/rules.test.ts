import { rgb } from 'culori';
import { describe, expect, it } from 'vitest';

import { seedOklch } from './ramp.ts';
import { evaluateRules, lockedTokens, type RuleTable } from './rules.ts';

const table: RuleTable = {
  light: {
    'primary-background': { brand: true },
    'primary-subtle': { step: '100' },
    'primary-glow-to': { mix: ['brand', '#ffffff'], amount: 60 },
    'primary-ring': { alpha: 0.4, of: 'primary-background' },
    background: { fixed: '#ffffff' },
    'primary-foreground': {
      readable: ['#0f0f0d', '#ffffff'],
      on: 'primary-background',
    },
  },
  dark: {},
};

describe('evaluateRules', () => {
  it('returns the brand exactly for brand rules', () => {
    expect(evaluateRules('#e4f222', table, 'light')['primary-background']).toBe(
      '#e4f222'
    );
  });

  it('picks the readable label for a dark brand', () => {
    expect(evaluateRules('#1e3a8a', table, 'light')['primary-foreground']).toBe(
      '#ffffff'
    );
  });

  it('returns an entry for every token in the mode, and only those', () => {
    expect(Object.keys(evaluateRules('#e4f222', table, 'light'))).toEqual(
      Object.keys(table.light)
    );
    expect(evaluateRules('#e4f222', table, 'dark')).toEqual({});
  });

  it('writes alpha as rgb(r g b / a) with integer channels', () => {
    expect(evaluateRules('#e4f222', table, 'light')['primary-ring']).toBe(
      'rgb(228 242 34 / 0.4)'
    );
  });

  it('mixes amount percent of the first operand, using literal operands', () => {
    const mixTable: RuleTable = {
      light: {
        mostly: { mix: ['#000000', '#ffffff'], amount: 90 },
        little: { mix: ['#000000', '#ffffff'], amount: 10 },
      },
      dark: {},
    };
    const map = evaluateRules('#e4f222', mixTable, 'light');
    expect(seedOklch(map.mostly ?? '').l).toBeLessThan(0.3);
    expect(seedOklch(map.little ?? '').l).toBeGreaterThan(0.7);
  });

  it('emits step and mix results inside sRGB', () => {
    const map = evaluateRules('#00e5ff', table, 'light');
    for (const name of ['primary-subtle', 'primary-glow-to']) {
      const { r, g, b } = rgb(map[name] ?? '') ?? { r: NaN, g: NaN, b: NaN };
      // Four-decimal OKLCH rounding may overshoot a channel by well under 1e-4.
      for (const channel of [r, g, b]) {
        expect(channel).toBeGreaterThanOrEqual(-1e-4);
        expect(channel).toBeLessThanOrEqual(1 + 1e-4);
      }
    }
  });

  it('rejects a reference that is neither a token, brand, nor a color', () => {
    const bad: RuleTable = {
      light: { a: { alpha: 0.5, of: 'nonsense' } },
      dark: {},
    };
    expect(() => evaluateRules('#e4f222', bad, 'light')).toThrow(
      /nonsense.*a/s
    );
  });

  it('rejects a rule that refers to itself', () => {
    expect(() =>
      evaluateRules(
        '#e4f222',
        { light: { a: { alpha: 0.5, of: 'a' } }, dark: {} },
        'light'
      )
    ).toThrow(/^cycle: a → a/);
  });

  it('rejects a two-token cycle and shows the path', () => {
    const loop: RuleTable = {
      light: {
        a: { alpha: 0.5, of: 'b' },
        b: { alpha: 0.5, of: 'a' },
      },
      dark: {},
    };
    expect(() => evaluateRules('#e4f222', loop, 'light')).toThrow(
      /^cycle: a → b → a/
    );
  });
});

describe('evaluateRules edge cases', () => {
  it('keeps the first readable candidate on a tie', () => {
    const tie: RuleTable = {
      light: {
        label: { readable: ['#ffffff', '#ffffff'], on: '#000000' },
      },
      dark: {},
    };
    expect(evaluateRules('#e4f222', tie, 'light').label).toBe('#ffffff');
  });

  it('returns the color of the token a readable rule picks, not its name', () => {
    const named: RuleTable = {
      light: {
        ink: { fixed: '#0f0f0d' },
        paper: { fixed: '#ffffff' },
        'primary-background': { brand: true },
        'primary-foreground': {
          readable: ['ink', 'paper'],
          on: 'primary-background',
        },
      },
      dark: {},
    };
    expect(evaluateRules('#e4f222', named, 'light')['primary-foreground']).toBe(
      '#0f0f0d'
    );
    expect(evaluateRules('#1e3a8a', named, 'light')['primary-foreground']).toBe(
      '#ffffff'
    );
  });

  it('returns the brand color when a readable rule picks brand', () => {
    const branded: RuleTable = {
      light: {
        background: { fixed: '#ffffff' },
        link: { readable: ['brand', '#ffffff'], on: 'background' },
      },
      dark: {},
    };
    expect(evaluateRules('#1e3a8a', branded, 'light').link).toBe('#1e3a8a');
  });

  it('rejects a fixed value that is not a color, naming the token', () => {
    const typo: RuleTable = {
      light: { 'border-default': { fixed: '#cfcdc' } },
      dark: {},
    };
    expect(() => evaluateRules('#e4f222', typo, 'light')).toThrow(
      /'border-default' is fixed to '#cfcdc'/
    );
  });

  it('lets a token name win over a color keyword', () => {
    const named: RuleTable = {
      light: {
        white: { fixed: '#000000' },
        ring: { alpha: 1, of: 'white' },
      },
      dark: {},
    };
    expect(evaluateRules('#e4f222', named, 'light').ring).toBe(
      'rgb(0 0 0 / 1)'
    );
  });

  it('treats prototype names as unknown references', () => {
    const proto: RuleTable = {
      light: { a: { alpha: 0.5, of: 'constructor' } },
      dark: {},
    };
    expect(() => evaluateRules('#e4f222', proto, 'light')).toThrow(
      /constructor/
    );
  });

  it('rejects a readable rule on a translucent color', () => {
    const translucent: RuleTable = {
      light: {
        glass: { alpha: 0.4, of: 'brand' },
        label: { readable: ['#0f0f0d', '#ffffff'], on: 'glass' },
      },
      dark: {},
    };
    expect(() => evaluateRules('#e4f222', translucent, 'light')).toThrow(
      /label.*opaque/
    );
  });
});

describe('lockedTokens', () => {
  it('locks only brand-rule tokens', () => {
    expect([...lockedTokens(table, 'light')]).toEqual(['primary-background']);
  });
});
