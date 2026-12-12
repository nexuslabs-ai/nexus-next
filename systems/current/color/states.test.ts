import { describe, expect, it } from 'vitest';

import {
  FloorError,
  ladderProblems,
  textRatio,
  textRatioProblems,
} from './states.ts';

const ladder = {
  name: 'default',
  steps: ['rest', 'hover', 'pressed'],
  order: { light: ['darker', 'darker'], dark: ['lighter', 'darker'] },
} as const;

describe('ladderProblems', () => {
  it('passes neighbours 0.02 apart in the recipe order', () => {
    expect(
      ladderProblems(
        { rest: '#66d8ee', hover: '#47c8e2', pressed: '#29b5d2' },
        [ladder],
        'light'
      )
    ).toEqual([]);
  });

  it('reports neighbours closer than 0.02', () => {
    expect(
      ladderProblems(
        { rest: '#66d8ee', hover: '#64d6ec', pressed: '#29b5d2' },
        [ladder],
        'light'
      )
    ).toEqual([
      expect.stringMatching(/^default light rest→hover 0\.0\d\d < 0\.02$/),
    ]);
  });

  it('reports a step in the wrong direction', () => {
    expect(
      ladderProblems(
        { rest: '#66d8ee', hover: '#95e8f5', pressed: '#29b5d2' },
        [ladder],
        'light'
      )
    ).toContainEqual('default light rest→hover should be darker');
  });

  it('checks only distance when the ladder has no order', () => {
    expect(
      ladderProblems(
        { a: '#fcecef', b: '#f6d5db' },
        [{ name: 'error', steps: ['a', 'b'] }],
        'dark'
      )
    ).toEqual([]);
  });

  it('throws on a translucent step or an empty ladder list', () => {
    expect(() =>
      ladderProblems(
        { a: 'rgb(0 0 0 / 0.5)', b: '#000000' },
        [{ name: 'x', steps: ['a', 'b'] }],
        'light'
      )
    ).toThrow(/opaque/);
    expect(() => ladderProblems({}, [], 'light')).toThrow(/no ladders/);
  });

  it('throws on an order that does not match the steps', () => {
    const map = { rest: '#66d8ee', hover: '#47c8e2', pressed: '#29b5d2' };
    const short = {
      ...ladder,
      order: { light: ['darker'], dark: ['darker'] },
    } as const;
    expect(() => ladderProblems(map, [short], 'light')).toThrow(
      /1 light directions for 3 steps/
    );
  });

  it('throws on a ladder with fewer than 2 steps', () => {
    expect(() =>
      ladderProblems(
        { a: '#000000' },
        [{ name: 'solo', steps: ['a'] }],
        'light'
      )
    ).toThrow(/at least 2 steps/);
  });
});

describe('textRatioProblems', () => {
  it('reports an incidental pair that passes APCA but not 4.5:1', () => {
    const pair = {
      kind: 'text',
      fg: 'hint',
      bg: 'field',
      tier: 'incidental',
    } as const;
    const map = { hint: '#8a8a8a', field: '#ffffff' };
    expect(textRatioProblems(map, [pair])).toEqual([
      expect.stringMatching(/^hint on field: ratio 3\.\d\d < 4\.5$/),
    ]);
  });

  it('passes a pair at or above 4.5:1 and throws on no pairs', () => {
    const pair = { kind: 'text', fg: 'fg', bg: 'bg', tier: 'body' } as const;
    expect(textRatioProblems({ fg: '#000000', bg: '#ffffff' }, [pair])).toEqual(
      []
    );
    expect(() => textRatioProblems({}, [])).toThrow(/no text pairs/);
  });
});

describe('textRatio', () => {
  it('composites layers before measuring the ratio', () => {
    const pair = {
      kind: 'text',
      fg: 'fg',
      bg: 'bg',
      tier: 'ui',
      layers: ['wash'],
    } as const;
    expect(
      textRatio(
        { fg: '#000000', bg: '#ffffff', wash: 'rgb(0 0 0 / 0.5)' },
        pair
      )
    ).toBeLessThan(10);
  });

  it('takes the worst ratio across stops', () => {
    const pair = {
      kind: 'text',
      fg: 'fg',
      bg: ['light', 'mid'],
      tier: 'ui',
    } as const;
    const map = { fg: '#000000', light: '#ffffff', mid: '#777777' };
    expect(textRatio(map, pair)).toBeLessThan(5);
  });
});

describe('FloorError', () => {
  it('keeps its problems and lists them in the message', () => {
    const error = new FloorError(['a', 'b']);
    expect(error.problems).toEqual(['a', 'b']);
    expect(error.message).toContain('a');
    expect(error.message).toContain('b');
  });
});
